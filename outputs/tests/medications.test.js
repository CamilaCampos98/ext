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

test('ciclo mostra só medicamentos pendentes no intervalo do dia', () => {
  const app = fs.readFileSync(path.join(__dirname, '..', 'nap-pwa', 'app.js'), 'utf8');
  const start = app.indexOf('function pendingMedicationRingMarkers(');
  const end = app.indexOf('\nfunction renderMedications()', start);
  assert.ok(start > 0 && end > start);
  const day = '2026-12-22';
  const plans = [
    { id: 'iron', name: 'Ferro', scheduleType: 'fixed', time: '14:00', startDate: day, active: true },
    { id: 'd', name: 'Vitamina D', scheduleType: 'routine', startDate: day, active: true },
    { id: 'taken', name: 'Já tomado', scheduleType: 'fixed', time: '10:00', startDate: day, active: true },
    { id: 'paused', name: 'Pausado', scheduleType: 'fixed', time: '11:00', startDate: day, active: false },
    { id: 'late', name: 'Fora do ciclo', scheduleType: 'fixed', time: '23:00', startDate: day, active: true }
  ];
  const context = vm.createContext({
    state: { medicationPlans: plans, medicationDoses: [{ id: Medications.doseId('taken', day) }] },
    Medications,
    currentRingStartMinutes: 7 * 60,
    currentRingEndMinutes: 18 * 60,
    minutesBetweenClock: (from, to) => (to - from + 1440) % 1440
  });
  vm.runInContext(app.slice(start, end), context);
  const markers = context.pendingMedicationRingMarkers(day, 18 * 60);
  assert.deepEqual(Array.from(markers, (marker) => `${marker.name}:${marker.time}`), ['Ferro:14:00', 'Vitamina D:18:00']);
  assert.match(app, /showMedicationDetailCard\(plan, medicationMarker\.dataset\.medicationTime\)/);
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
