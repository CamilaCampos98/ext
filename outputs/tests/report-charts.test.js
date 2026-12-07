const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

test("relatório mostra sono, sonecas e fraldas em linhas legíveis, sem diário e despertares", () => {
  const source = fs.readFileSync(path.join(__dirname, "../nap-pwa/app.js"), "utf8");
  const start = source.indexOf("function renderSleepReportChart(days)");
  const end = source.indexOf("function napIdentity(nap)", start);
  assert.ok(start >= 0 && end > start);
  const context = { els: { reportCharts: { innerHTML: "" } },
    formatDuration: (minutes) => `${minutes}min` };
  vm.runInNewContext(source.slice(start, end), context);
  context.renderSleepReportChart([{ key: "2026-12-07", label: "Seg", totalSleep: 600,
    nightSleep: 480, daySleep: 120, napCount: 2, diaperCount: 3,
    peeOnlyCount: 1, poopOnlyCount: 1, bothDiaperCount: 1, poopBombCount: 0 }]);
  const html = context.els.reportCharts.innerHTML;
  assert.match(html, /Sono por dia/);
  assert.match(html, /Sonecas/);
  assert.match(html, /Fraldas/);
  assert.match(html, /<strong>3<\/strong>/);
  assert.doesNotMatch(html, /Diário do sono|Despertares|<svg/);
});
