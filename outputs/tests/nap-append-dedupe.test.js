const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const script = fs.readFileSync(path.join(__dirname, "../nap-pwa/google-apps-script.gs"), "utf8");

function makeContext(rows, events) {
  const sheet = {
    getLastRow: () => rows.length,
    getRange: (row, column, count, width) => ({
      getValues: () => {
        events.push("read IDs");
        return rows.slice(row - 1, row - 1 + count)
          .map((cells) => cells.slice(column - 1, column - 1 + width));
      },
      setValues: (values) => {
        events.push("write rows");
        values.forEach((cells, index) => { rows[row - 1 + index] = cells; });
      }
    })
  };
  const context = vm.createContext({
    LockService: { getScriptLock: () => ({
      waitLock: () => events.push("lock"),
      releaseLock: () => events.push("unlock")
    }) },
    SpreadsheetApp: { flush: () => events.push("flush") }
  });
  vm.runInContext(script, context);
  context.toSheetRow = (record) => ["received", record.id, record.start];
  return { sheet, context };
}

test("gravação de soneca bloqueia leitura e escrita e sincroniza antes de liberar", () => {
  const events = [];
  const rows = [["Recebido em", "ID", "Início"], ["received", "older-nap", "2026-12-21T09:31:00"]];
  const { sheet, context } = makeContext(rows, events);
  const record = { id: "nap-1", start: "2026-12-22T14:23:00" };

  const first = context.appendMissingRows(sheet, [record, record]);
  assert.deepEqual(Array.from(first.inserted), ["nap-1"]);
  assert.deepEqual(Array.from(first.skipped), ["nap-1"]);
  assert.deepEqual(events, ["lock", "read IDs", "write rows", "flush", "unlock"]);
  assert.equal(rows.length, 3);

  events.length = 0;
  const retry = context.appendMissingRows(sheet, [record]);
  assert.deepEqual(Array.from(retry.skipped), ["nap-1"]);
  assert.deepEqual(events, ["lock", "read IDs", "unlock"]);
  assert.equal(rows.length, 3);
});

test("falha ao gravar libera o bloqueio sem confirmar a soneca", () => {
  const events = [];
  const rows = [["Recebido em", "ID", "Início"], ["received", "older-nap", "2026-12-21T09:31:00"]];
  const { sheet, context } = makeContext(rows, events);
  sheet.getRange = () => ({ getValues: () => { throw new Error("read failed"); } });
  assert.throws(() => context.appendMissingRows(sheet, [{ id: "nap-1" }]), /read failed/);
  assert.deepEqual(events, ["lock", "unlock"]);
});
