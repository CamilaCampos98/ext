const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const base = path.join(__dirname, '..', 'nap-pwa');
const html = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(base, 'manifest.webmanifest'), 'utf8'));
const serviceWorker = fs.readFileSync(path.join(base, 'sw.js'), 'utf8');
const theme = fs.readFileSync(path.join(base, 'theme-lilac.css'), 'utf8');
const app = fs.readFileSync(path.join(base, 'app.js'), 'utf8');

function pngSize(filename) {
  const bytes = fs.readFileSync(path.join(base, filename));
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

test('atalho do iPhone usa PNG próprio do Soneca', () => {
  assert.match(html, /rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon\.png\?v=/);
  assert.deepEqual(pngSize('apple-touch-icon.png'), [180, 180]);
  assert.match(serviceWorker, /apple-touch-icon\.png/);
});

test('manifesto oferece ícones PNG e tela inicial usa a área segura', () => {
  for (const size of [192, 512]) {
    const icon = manifest.icons.find((item) => item.src === `icon-${size}.png`);
    assert.equal(icon?.type, 'image/png');
    assert.equal(icon?.sizes, `${size}x${size}`);
    assert.deepEqual(pngSize(icon.src), [size, size]);
  }
  assert.match(html, /apple-mobile-web-app-status-bar-style" content="black-translucent"/);
  assert.match(html, /viewport-fit=cover/);
  assert.match(theme, /html,\s*body\s*\{[^}]*min-height:\s*100dvh;[^}]*background:/s);
  assert.match(theme, /html,\s*body\s*\{[^}]*background-color:\s*#1b1830;/s);
  assert.match(theme, /linear-gradient\(180deg, transparent 82%, #1b1830 100%\)/);
  assert.match(theme, /body::after\s*\{[^}]*transparent 100%/s);
  assert.equal(manifest.background_color, '#1b1830');
  assert.match(theme, /@media \(max-width: 560px\)\s*\{\s*\.app-shell\s*\{[^}]*position:\s*relative;[^}]*height:\s*auto;[^}]*overflow:\s*visible;/s);
  assert.match(theme, /\.app-shell > main\s*\{[^}]*overflow-y:\s*visible;/s);
  assert.match(theme, /\.bottom-nav\s*\{[^}]*position:\s*fixed;[^}]*background:\s*rgba\(57, 43, 77, \.48\)/s);
});

test('previsão adaptativa compacta abre detalhes sem empurrar o resumo de hoje', () => {
  const popoverStart = html.indexOf('id="adaptiveSleepPopover"');
  const details = html.indexOf('id="adaptiveSleepSummary"');
  const headerStart = html.indexOf('<header class="topbar">', popoverStart);
  const trigger = html.indexOf('id="adaptiveSleepTrigger"');
  const summary = html.indexOf('id="todaySleepSummaryTitle"');
  assert.ok(popoverStart >= 0 && details > popoverStart && details < headerStart);
  assert.ok(trigger > headerStart && trigger < summary);
  assert.match(theme, /\.adaptive-sleep-trigger\s*\{[^}]*order:\s*3;[^}]*width:\s*min\(520px, calc\(100vw - 34px\)\)/s);
  assert.match(theme, /\.adaptive-sleep-popover\s*\{[^}]*transform:\s*translate\(-50%, -50%\)/s);
  assert.match(app, /function renderInsights\(prediction\)\s*\{[\s\S]*?renderAdaptiveSleepSummary\(prediction\);/);
  assert.match(app, /els\.adaptiveSleepTrigger\.hidden = Boolean\(els\.napForecastCard && !els\.napForecastCard\.hidden\);/);
});

test('faixa da próxima soneca abre o pop-up e mantém acesso sem previsão', () => {
  assert.match(html, /<button class="nap-forecast-compact" id="napForecastCard"[^>]*aria-controls="adaptiveSleepPopover"/);
  assert.match(app, /els\.napForecastCard\?\.addEventListener\("click", \(\) => toggleTopPopover\("adaptiveSleep"\)\)/);
  const forecast = { hidden: false, setAttribute(name, value) { this[name] = value; } };
  const trigger = { hidden: true, dataset: {}, setAttribute(name, value) { this[name] = value; } };
  const context = vm.createContext({
    els: {
      napForecastCard: forecast,
      adaptiveSleepTrigger: trigger,
      adaptiveSleepTriggerTitle: { textContent: '' },
      adaptiveSleepTriggerHint: { textContent: '' },
      adaptiveSleepSummary: { hidden: true, innerHTML: '' },
      adaptiveSleepPopover: { hidden: true }
    },
    state: { activeNapStart: '2026-12-30T09:53:00', activeNightStart: null }
  });
  vm.runInContext(app.slice(app.indexOf('function toggleTopPopover('), app.indexOf('\nasync function fetchSheetJson(', app.indexOf('function toggleTopPopover('))), context);
  vm.runInContext(app.slice(app.indexOf('function renderAdaptiveSleepSummary('), app.indexOf('\nfunction saveSleepSignals(', app.indexOf('function renderAdaptiveSleepSummary('))), context);
  context.renderAdaptiveSleepSummary(null);
  assert.equal(trigger.hidden, true);
  context.toggleTopPopover('adaptiveSleep');
  assert.equal(context.els.adaptiveSleepPopover.hidden, false);
  assert.equal(forecast['aria-expanded'], 'true');
  context.state.activeNapStart = null;
  forecast.hidden = true;
  context.renderAdaptiveSleepSummary(null);
  assert.equal(trigger.hidden, false);
  assert.match(context.els.adaptiveSleepSummary.innerHTML, /previsão aparecerá/);
});

test('faixa da soneca mostra vigília, fase colorida e indicação de abertura', () => {
  const forecast = { hidden: true, dataset: {}, setAttribute(name, value) { this[name] = value; } };
  const els = {
    napForecastCard: forecast,
    napForecastLabel: { textContent: '' },
    napForecastTime: { textContent: '' },
    napForecastNote: { textContent: '' }
  };
  const context = vm.createContext({
    els,
    state: { activeNapStart: null },
    ordinalFeminine: (number) => `${number}ª`,
    minutesToTime: (minutes) => `${minutes}`,
    formatDuration: (minutes) => `${minutes}min`,
    nowMinutes: () => 771
  });
  const start = app.indexOf('function renderNapForecast(');
  vm.runInContext(app.slice(start, app.indexOf('\nfunction renderNightRingCenter(', start)), context);
  context.renderNapForecast([{ start: 843, end: 881 }], 1, {
    lastWakeMinutes: 677,
    adaptive: { awakeNow: 94, stage: 'possible' }
  });
  assert.equal(forecast.hidden, false);
  assert.equal(els.napForecastNote.textContent, 'Acordada há 94min');
  assert.equal(forecast.dataset.sleepStage, 'possible');
  assert.match(forecast['aria-label'], /Toque para ver os detalhes/);
  assert.match(theme, /\.nap-forecast-compact-note::after\s*\{[^}]*content:\s*"›"/);
  for (const stage of ['possible', 'probable', 'prolonged']) {
    assert.match(theme, new RegExp(`\\.nap-forecast-compact\\[data-sleep-stage="${stage}"\\] \\.nap-forecast-compact-note::before`));
  }
  assert.match(theme, /\.nap-forecast-compact-note::before\s*\{[^}]*background:\s*#71dda7/s);
  assert.match(theme, /\[data-sleep-stage="possible"\] \.nap-forecast-compact-note::before\s*\{[^}]*background:\s*#f2cc6e/s);
  assert.match(theme, /\[data-sleep-stage="prolonged"\] \.nap-forecast-compact-note::before\s*\{[^}]*background:\s*#f07581/s);
  assert.match(app, /class="adaptive-sleep-stage" data-sleep-stage="\$\{escapeHtml\(adaptive\.stage\)\}"/);
  context.state.activeNapStart = '2026-12-30T09:53:00';
  context.renderNapForecast([{ start: 843, end: 881 }], 1, { adaptive: { awakeNow: 94, stage: 'possible' } });
  assert.equal(forecast.dataset.sleepStage, 'sleeping');
  assert.equal(els.napForecastNote.textContent, 'Após acordar, recalcula');
});
