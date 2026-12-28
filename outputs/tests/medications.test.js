const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Medications = require('../nap-pwa/medications.js');

test('ferro em horário fixo só aparece dentro do período cadastrado', () => {
  const plan = { id: 'iron', name: 'Ferro', scheduleType: 'fixed', time: '10:00', startDate: '2026-12-22', endDate: '2026-12-26', active: true };
  assert.equal(Medications.scheduledAt(plan, '2026-12-21', 18 * 60), null);
  assert.equal(Medications.scheduledAt(plan, '2026-12-22', 18 * 60), '2026-12-22T10:00:00');
  assert.equal(Medications.scheduledAt(plan, '2026-12-26', 18 * 60), '2026-12-26T10:00:00');
  assert.equal(Medications.scheduledAt(plan, '2026-12-27', 18 * 60), null);
});

test('vitamina D acompanha o início da rotina e não tem horário rígido', () => {
  const plan = { id: 'd', scheduleType: 'routine', startDate: '2026-12-22', active: true };
  assert.equal(Medications.scheduledAt(plan, '2026-12-22', 18 * 60 + 20), '2026-12-22T18:20:00');
  assert.equal(Medications.scheduledAt(plan, '2026-12-22', 19 * 60), '2026-12-22T19:00:00');
});

test('pausa impede lembrete e uma dose diária mantém ID estável', () => {
  const plan = { scheduleType: 'fixed', time: '10:00', startDate: '2026-12-22', active: false };
  assert.equal(Medications.scheduledAt(plan, '2026-12-22', 0), null);
  assert.equal(Medications.doseId('iron', '2026-12-22'), Medications.doseId('iron', '2026-12-22'));
  assert.notEqual(Medications.doseId('iron', '2026-12-22'), Medications.doseId('iron', '2026-12-23'));
});

test('tela e Apps Script preservam os fluxos de cadastro e registro', () => {
  const base = path.join(__dirname, '..', 'nap-pwa');
  const html = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
  const script = fs.readFileSync(path.join(base, 'google-apps-script.gs'), 'utf8');
  assert.match(html, /id="medicationSheet"/);
  assert.match(html, /id="medicationToday"/);
  assert.match(script, /payload\.action === 'saveMedications'/);
  assert.match(script, /LockService\.getScriptLock\(\)/);
  assert.match(script, /getExistingIds\(doseSheet\)/);
});

test('Apps Script não duplica dose e atualiza plano sem criar outra linha', () => {
  const script = fs.readFileSync(path.join(__dirname, '..', 'nap-pwa', 'google-apps-script.gs'), 'utf8');
  const context = vm.createContext({
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    Utilities: { formatDate: (date) => date.toISOString().slice(0, 19) },
    Session: { getScriptTimeZone: () => 'America/Sao_Paulo' }
  });
  vm.runInContext(script, context);
  const sheet = () => {
    const rows = [['header']];
    return {
      rows,
      getLastRow: () => rows.length,
      appendRow: (row) => rows.push(row),
      getRange(row, col, count = 1) {
        return {
          getValues: () => rows.slice(row - 1, row - 1 + count).map((entry) => entry.slice(col - 1)),
          getValue: () => rows[row - 1][col - 1],
          setValues: (values) => { values.forEach((value, index) => { rows[row - 1 + index] = value; }); }
        };
      }
    };
  };
  const plans = sheet();
  const doses = sheet();
  const plan = { id: 'iron', name: 'Ferro', scheduleType: 'fixed', time: '10:00', startDate: '2026-12-22', active: true, updatedAt: '2026-12-22T09:00:00.000Z' };
  const dose = { id: Medications.doseId('iron', '2026-12-22'), planId: 'iron', name: 'Ferro', at: '2026-12-22T10:00:00' };
  assert.equal(context.saveMedications(plans, doses, { plans: [plan], doses: [dose] }).ok, true);
  assert.equal(context.saveMedications(plans, doses, { plans: [plan], doses: [dose] }).ok, true);
  assert.equal(plans.rows.length, 2);
  assert.equal(doses.rows.length, 2);
  context.saveMedications(plans, doses, { plans: [{ ...plan, time: '11:00', updatedAt: '2026-12-22T10:00:00.000Z' }], doses: [] });
  assert.equal(plans.rows.length, 2);
  assert.equal(plans.rows[1][6], '11:00');
});
