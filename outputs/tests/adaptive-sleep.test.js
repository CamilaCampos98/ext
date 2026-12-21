const test = require("node:test");
const assert = require("node:assert/strict");
const AdaptiveSleep = require("../nap-pwa/adaptive-sleep.js");

const at = (date, time) => new Date(`${date}T${time}:00-03:00`);
const base = { start: 12 * 60 + 59, end: 14 * 60 + 18, lastWakeMinutes: 10 * 60 + 4 };
const night = { start: at("2026-12-19", "20:02"), end: at("2026-12-20", "07:04"),
  awakenings: [{ start: at("2026-12-20", "02:00"), end: at("2026-12-20", "02:30") }] };
const nap = { id: "first", start: at("2026-12-20", "09:31"), end: at("2026-12-20", "10:04"),
  dayStart: "07:04", mood: "neutral" };

test("cenário real: soneca de 33 min antecipa observação sem tornar a janela uma obrigação", () => {
  const result = AdaptiveSleep.assess({ now: at("2026-12-20", "12:15"), base,
    naps: [nap], nights: [night], nextIndex: 2, diary: { first: { wakeMood: "neutral" } } });
  assert.equal(result.nightMinutes, 632);
  assert.equal(result.lastNapMinutes, 33);
  assert.equal(result.napClass, "short");
  assert.ok(result.observeStart < 12 * 60 + 59);
  assert.equal(result.windowStart, base.start);
  assert.equal(result.windowEnd, base.end);
  assert.equal(result.stage, "possible");
  assert.equal(result.confidence, "baixa");
});

test("microcochilo conta como sono, mas recebe observação distinta de soneca longa", () => {
  const micro = AdaptiveSleep.assess({ now: at("2026-12-20", "11:30"), base,
    naps: [{ ...nap, end: at("2026-12-20", "09:43") }], nights: [night], nextIndex: 2 });
  const long = AdaptiveSleep.assess({ now: at("2026-12-20", "11:30"), base,
    naps: [{ ...nap, end: at("2026-12-20", "10:51") }], nights: [night], nextIndex: 2 });
  assert.equal(micro.napClass, "micro");
  assert.equal(long.napClass, "long");
  assert.ok(micro.observeStart < long.observeStart);
});

test("sinal registrado antes da janela reavalia o estágio sem alterar a vigília", () => {
  const now = at("2026-12-20", "11:30");
  const ordinary = AdaptiveSleep.assess({ now, base, naps: [nap], nights: [night], nextIndex: 2 });
  const signaled = AdaptiveSleep.assess({ now, base, naps: [nap], nights: [night], nextIndex: 2,
    signals: [{ at: at("2026-12-20", "11:28"), signals: ["yawn"] }] });
  assert.equal(ordinary.stage, "before");
  assert.equal(signaled.stage, "possible");
  assert.equal(signaled.awakeNow, ordinary.awakeNow);
  const redAlone = AdaptiveSleep.assess({ now, base, naps: [nap], nights: [night], nextIndex: 2,
    signals: [{ at: at("2026-12-20", "11:28"), signals: ["redEyes"] }] });
  assert.equal(redAlone.stage, "before");
});

test("histórico personalizado usa posição, duração anterior e confiança gradual", () => {
  const historicalNaps = [];
  for (let days = 1; days <= 8; days += 1) {
    const date = `2026-12-${String(20 - days).padStart(2, "0")}`;
    historicalNaps.push({ id: `a${days}`, start: at(date, "09:30"), end: at(date, "10:03"), dayStart: "07:00" });
    historicalNaps.push({ id: `b${days}`, start: at(date, "12:20"), end: at(date, "13:10"), dayStart: "07:00" });
  }
  const result = AdaptiveSleep.assess({ now: at("2026-12-20", "11:30"), base,
    naps: [...historicalNaps, nap], nights: [night], nextIndex: 2 });
  assert.equal(result.confidence, "moderada");
  assert.equal(result.sampleCount, 8);
  assert.ok(result.windowStart < base.start);
});

test("classifica as seis faixas operacionais sem ignorar microcochilo", () => {
  assert.deepEqual([15, 16, 30, 31, 45, 46, 60, 61, 90, 91].map(AdaptiveSleep.napClass),
    ["micro", "veryShort", "veryShort", "short", "short", "intermediate", "intermediate", "long", "long", "prolonged"]);
});

test("noite bem menor que o habitual antecipa observação, não a janela", () => {
  const previousNights = [1, 2, 3, 4, 5].map((days) => ({
    start: at(`2026-12-${String(19 - days).padStart(2, "0")}`, "20:00"),
    end: at(`2026-12-${String(20 - days).padStart(2, "0")}`, "07:00")
  }));
  const shortNight = { start: at("2026-12-19", "23:00"), end: at("2026-12-20", "07:04") };
  const result = AdaptiveSleep.assess({ now: at("2026-12-20", "12:15"), base,
    naps: [nap], nights: [...previousNights, shortNight], nextIndex: 2 });
  assert.ok(result.nightDeficit >= 75);
  assert.ok(result.observeStart < base.start - 45);
  assert.equal(result.windowStart, base.start);
});

test("registro recente incompleto reduz confiança e impede deslocamento da janela", () => {
  const historicalNaps = [];
  for (let days = 1; days <= 7; days += 1) {
    const date = `2026-12-${String(20 - days).padStart(2, "0")}`;
    historicalNaps.push({ id: `a${days}`, start: at(date, "09:30"), end: at(date, "10:03"), dayStart: "07:00" });
    historicalNaps.push({ id: `b${days}`, start: at(date, "12:20"), end: at(date, "13:10"), dayStart: "07:00" });
  }
  const result = AdaptiveSleep.assess({ now: at("2026-12-20", "11:30"), base,
    naps: [...historicalNaps, nap, { id: "unfinished", start: at("2026-12-20", "08:00") }],
    nights: [night], nextIndex: 2 });
  assert.equal(result.confidence, "baixa");
  assert.equal(result.windowStart, base.start);
  assert.equal(result.incompleteRecent, 1);
});
