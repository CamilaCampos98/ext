const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const base = path.join(__dirname, '..', 'nap-pwa');
const html = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(base, 'app.js'), 'utf8');
const theme = fs.readFileSync(path.join(base, 'theme-lilac.css'), 'utf8');

test('assistente e estoque têm ícones e painéis próprios no topo', () => {
  for (const id of ['assistantTopButton', 'assistantPopover', 'stockAlertButton', 'stockAlertPopover', 'stockExpiredAmount', 'stockQuickDiscard']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(theme, /\.top-action-button\.is-expired/);
  assert.match(app, /stockQuickDiscard\?\.addEventListener\("click", discardExpiredStock\)/);
});

test('abrir um painel fecha o outro e mantém aria-expanded sincronizado', () => {
  const makeButton = () => ({ attributes: {}, setAttribute(key, value) { this.attributes[key] = value; } });
  const els = {
    assistantPopover: { hidden: true }, stockAlertPopover: { hidden: true },
    assistantTopButton: makeButton(), stockAlertButton: makeButton()
  };
  const start = app.indexOf('function toggleTopPopover(');
  const end = app.indexOf('\nfunction updateProfile(', start);
  assert.ok(start > 0 && end > start);
  const context = vm.createContext({ els });
  vm.runInContext(app.slice(start, end), context);
  context.toggleTopPopover('assistant');
  assert.equal(els.assistantPopover.hidden, false);
  assert.equal(els.stockAlertPopover.hidden, true);
  assert.equal(els.assistantTopButton.attributes['aria-expanded'], 'true');
  context.toggleTopPopover('stock');
  assert.equal(els.assistantPopover.hidden, true);
  assert.equal(els.stockAlertPopover.hidden, false);
  context.toggleTopPopover('stock');
  assert.equal(els.stockAlertPopover.hidden, true);
  assert.equal(els.stockAlertButton.attributes['aria-expanded'], 'false');
});

test('versão fica no rodapé principal e fechar assistente permanece acima do conteúdo', () => {
  const assistantStart = html.indexOf('id="assistantPopover"');
  const assistantEnd = html.indexOf('<header class="topbar">', assistantStart);
  const mainStart = html.indexOf('<main>');
  const mainEnd = html.indexOf('</main>', mainStart);
  const version = html.indexOf('id="appVersion"');
  assert.ok(assistantStart >= 0 && assistantEnd > assistantStart);
  assert.doesNotMatch(html.slice(assistantStart, assistantEnd), /id="appVersion"/);
  assert.ok(version > mainStart && version < mainEnd);
  assert.match(theme, /\.top-popover-close\s*\{[^}]*z-index:\s*3/s);
  assert.match(theme, /\.assistant-popover \.home-assistant-card\s*\{[^}]*backdrop-filter:\s*none/s);
});

test('ícones do topo ficam ocultos enquanto qualquer aba está aberta', () => {
  assert.match(theme, /body\.sheet-open \.top-action-buttons,\s*body\.sheet-open \.top-popover\s*\{[^}]*visibility:\s*hidden;[^}]*pointer-events:\s*none/s);
  assert.match(app, /function setSheetOpen\(sheet, open\)\s*\{[^}]*if \(open\)\s*\{\s*toggleTopPopover\(null\)/s);
});
