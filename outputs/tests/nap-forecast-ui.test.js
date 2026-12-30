const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const app = fs.readFileSync(path.join(__dirname, '../nap-pwa/app.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, '../nap-pwa/index.html'), 'utf8');
const theme = fs.readFileSync(path.join(__dirname, '../nap-pwa/theme-lilac.css'), 'utf8');

test('marcadores do ciclo usam o tema lilás e distinguem previsões por pontilhado', () => {
  for (const type of ['nap', 'feed', 'meal', 'pumping', 'tummy', 'medication-recorded', 'day-start', 'day-end']) {
    assert.match(theme, new RegExp(`\\.day-marker-group\\.${type} \\.marker-orb`));
  }
  assert.match(theme, /\.day-marker-group\.next \.marker-orb,\s*\.day-marker-group\.medication \.marker-orb\s*\{[^}]*stroke-dasharray:/s);
});

test('perfil não duplica sono diurno e última noite da tela inicial', () => {
  for (const id of ['sleep24h', 'nightSleep', 'daySleepGoal', 'nightSleepGoal'])
    assert.doesNotMatch(html, new RegExp(`id="${id}"`));
  assert.match(html, /id="todayDaySleep"/);
  assert.match(html, /id="todayNightSleep"/);
});

test('faixa compacta mostra só a próxima janela e desaparece sem previsão', () => {
  const context = {
    els: { napForecastCard: { hidden: true, dataset: {}, setAttribute() {} }, napForecastLabel: { textContent: '' },
      napForecastTime: { textContent: '' },
      napForecastNote: { textContent: '' } },
    state: { activeNapStart: null },
    minutesToTime: (minutes) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`,
    ordinalFeminine: (number) => `${number}ª`,
    formatDuration: (minutes) => `${minutes}min`,
    nowMinutes: () => 711,
    escapeHtml: (value) => String(value)
  };
  vm.createContext(context);
  vm.runInContext(app.slice(app.indexOf('function renderNapForecast('),
    app.indexOf('function renderNightRingCenter(')), context);

  context.renderNapForecast([
    { start: 715, end: 745, target: 730 },
    { start: 809, end: 839, target: 824 }
  ], 0, { lastWakeMinutes: 651, adaptive: { awakeNow: 60, stage: 'possible' } });
  assert.equal(context.els.napForecastCard.hidden, false);
  assert.equal(context.els.napForecastLabel.textContent, '1ª soneca');
  assert.equal(context.els.napForecastTime.textContent, '11:55–12:25');
  assert.equal(context.els.napForecastNote.textContent, 'Acordada há 60min');
  assert.equal(context.els.napForecastCard.dataset.sleepStage, 'possible');

  context.renderNapForecast([], 0);
  assert.equal(context.els.napForecastCard.hidden, true);
});

test('anel mantém os marcadores mas não espalha início e fim da previsão', () => {
  const context = {
    pointOnCircle: () => ({ x: 100, y: 30 }),
    markerIconFa: () => '\uf0c2',
    markerTimeText: () => { throw new Error('horário solto não deve ser renderizado'); }
  };
  vm.createContext(context);
  vm.runInContext(app.slice(app.indexOf('function markerSvg('),
    app.indexOf('function markerAttributes(')), context);
  const svg = context.markerSvg({ type: 'next', at: 730, index: 1,
    startLabel: '11:55', endLabel: '12:25' });
  assert.match(svg, /next-marker-number/);
  assert.match(svg, /11:55–12:25/);
  assert.doesNotMatch(svg, /marker-time next/);
});

test('dias da semana selecionam um ciclo histórico com registros reais, sem previsões', () => {
  assert.match(html, /id="cycleDaySelector"/);
  assert.match(app, /plannedNaps\.slice\(0, 2\)\.map/);
  const day = '2026-12-21';
  const start = app.indexOf('function renderHistoricalDayPlanner(');
  const end = app.indexOf('\nfunction renderNightPlanner()', start);
  assert.ok(start > 0 && end > start);
  const label = { textContent: '' };
  const endLabel = { textContent: '' };
  const els = {
    daySegments: { innerHTML: '' }, dayMarkers: { innerHTML: '' },
    dayNowHand: { style: {} }, dayCenterLabel: { textContent: '' },
    dayCenterTime: { textContent: '' }, dayCenterHint: { textContent: '' },
    ringDayStart: { querySelector: () => label },
    ringDayEnd: { querySelector: () => endLabel, removeAttribute() {} },
    napForecastCard: { hidden: false }, ringCaptions: { innerHTML: '' }
  };
  const state = {
    nights: [
      { start: '2026-12-20T19:00:00', end: '2026-12-21T07:00:00' },
      { start: '2026-12-21T19:00:00', end: '2026-12-22T07:00:00' }
    ],
    naps: [{ id: 'nap-1', start: '2026-12-21T09:30:00', end: '2026-12-21T10:00:00' }],
    feedings: [{ id: 'feed-1', at: '2026-12-21T08:00:00' }],
    meals: [{ id: 'meal-1', at: '2026-12-21T12:00:00' }],
    pumpings: [], tummyTimes: [], medicationDoses: []
  };
  const context = vm.createContext({
    state, els,
    parseDateInputValue: (value) => new Date(`${value}T00:00:00`),
    dateToDayMinutes: (value) => value.getHours() * 60 + value.getMinutes(),
    napIdentity: (nap) => nap.id,
    feedingIdentity: (feeding) => feeding.id,
    tummyTimeIdentity: (item) => item.id,
    pumpingIdentity: (item) => item.id,
    timeLabel: (value) => `${String(value.getHours()).padStart(2, '0')}:${String(value.getMinutes()).padStart(2, '0')}`,
    minutesToTime: (value) => `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`,
    safeDuration: () => 30,
    formatDuration: (value) => `${value}min`,
    arcPath: () => '<path class="nap">',
    layoutRingMarkers: (markers) => markers,
    markerSvg: (marker) => `<g data-type="${marker.type}">`
  });
  vm.runInContext(app.slice(start, end), context);
  context.renderHistoricalDayPlanner(day);
  assert.match(els.dayMarkers.innerHTML, /data-type="nap"/);
  assert.match(els.dayMarkers.innerHTML, /data-type="feed"/);
  assert.match(els.dayMarkers.innerHTML, /data-type="meal"/);
  assert.doesNotMatch(els.dayMarkers.innerHTML, /data-type="next"/);
  assert.equal(els.dayCenterTime.textContent, '1 soneca');
  assert.equal(label.textContent, '07:00');
  assert.equal(endLabel.textContent, '19:00');
  assert.equal(els.napForecastCard.hidden, true);
});

test('faixa do ciclo oferece sete dias e destaca o dia atual', () => {
  const selector = { innerHTML: '' };
  const context = vm.createContext({
    els: { cycleDaySelector: selector }, selectedCycleDay: null,
    dateInputValue: (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  });
  vm.runInContext(app.slice(app.indexOf('function renderCycleDaySelector('),
    app.indexOf('function renderHistoricalDayPlanner(')), context);
  context.renderCycleDaySelector();
  assert.equal((selector.innerHTML.match(/data-cycle-day=/g) || []).length, 7);
  assert.equal((selector.innerHTML.match(/aria-pressed="true"/g) || []).length, 1);
});
