(function exposeAdaptiveSleep(root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.SonecaAdaptiveSleep = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function createAdaptiveSleep() {
  const DAY = 86400000;
  const DEFAULT_LEAD = Object.freeze({ micro: 60, veryShort: 50, short: 45, intermediate: 25, long: 15, prolonged: 15 });
  const SIGNALS = Object.freeze({ rubEyes: "Esfregando os olhos", yawn: "Bocejando", distant: "Olhar parado ou distante",
    lostInterest: "Perdendo o interesse nas brincadeiras", wantsLap: "Procurando colo", headDown: "Encostando a cabeça",
    irritable: "Irritabilidade", slow: "Movimentos mais lentos", agitated: "Agitação diferente do habitual",
    redEyes: "Vermelhidão ao redor dos olhos", other: "Outro sinal" });

  function clamp(value, low, high) { return Math.max(low, Math.min(high, value)); }
  function validDate(value) { const date = new Date(value); return Number.isFinite(date.getTime()) ? date : null; }
  function minutes(start, end) { return Math.round((end - start) / 60000); }
  function median(values) { return percentile(values, 0.5); }
  function percentile(values, p) {
    if (!values.length) return null;
    const sorted = values.slice().sort((a, b) => a - b);
    const position = (sorted.length - 1) * p;
    const left = Math.floor(position);
    return sorted[left] + (sorted[Math.ceil(position)] - sorted[left]) * (position - left);
  }
  function weightedPercentile(samples, p) {
    if (!samples.length) return null;
    const sorted = samples.slice().sort((a, b) => a.minutes - b.minutes);
    const total = sorted.reduce((sum, item) => sum + item.weight, 0);
    let accumulated = 0;
    for (const item of sorted) {
      accumulated += item.weight;
      if (accumulated >= total * p) return item.minutes;
    }
    return sorted[sorted.length - 1].minutes;
  }
  function napClass(duration) {
    if (duration <= 15) return "micro";
    if (duration <= 30) return "veryShort";
    if (duration <= 45) return "short";
    if (duration <= 60) return "intermediate";
    if (duration <= 90) return "long";
    return "prolonged";
  }
  function napLength(nap) {
    const start = validDate(nap?.start);
    const end = validDate(nap?.end);
    if (!start || !end || end <= start) return 0;
    const elapsed = minutes(start, end);
    const recorded = Number(nap.duration);
    return Number.isFinite(recorded) && recorded > 0 && recorded <= elapsed ? recorded : elapsed;
  }
  function nightLength(night) {
    const start = validDate(night?.start);
    const end = validDate(night?.end);
    if (!start || !end || end <= start || end - start > 18 * 3600000) return 0;
    const elapsed = minutes(start, end);
    const recorded = Number(night.duration);
    if (Number.isFinite(recorded) && recorded > 0 && recorded < elapsed) return recorded;
    const interruptions = normalizedInterruptions(night.awakenings || [], start, end);
    const interrupted = interruptions.reduce((sum, item) => sum + minutes(item.start, item.end), 0);
    const explicit = Number(night.awakeDuration);
    return clamp(elapsed - Math.max(interrupted, Number.isFinite(explicit) ? explicit : 0), 0, elapsed);
  }
  function normalizedInterruptions(items, start, end) {
    const sorted = items.map((item) => ({ start: validDate(item.start), end: validDate(item.end) }))
      .filter((item) => item.start && item.end && item.end > item.start)
      .map((item) => ({ start: new Date(Math.max(start, item.start)), end: new Date(Math.min(end, item.end)) }))
      .filter((item) => item.end > item.start).sort((a, b) => a.start - b.start);
    const result = [];
    for (const item of sorted) {
      const previous = result[result.length - 1];
      if (previous && item.start <= previous.end) previous.end = new Date(Math.max(previous.end, item.end));
      else result.push(item);
    }
    return result;
  }
  function sleepInHours(naps, nights, now, hours) {
    const since = new Date(now.getTime() - hours * 3600000);
    const napSleep = naps.reduce((total, nap) => {
      const start = validDate(nap.start); const end = validDate(nap.end);
      if (!start || !end || end <= start) return total;
      const overlap = Math.max(0, minutes(new Date(Math.max(start, since)), new Date(Math.min(end, now))));
      return total + Math.min(overlap, napLength(nap));
    }, 0);
    const nightSleep = nights.reduce((total, night) => {
      const start = validDate(night.start); const end = validDate(night.end);
      if (!start || !end || end <= start) return total;
      const overlap = Math.max(0, minutes(new Date(Math.max(start, since)), new Date(Math.min(end, now))));
      if (!overlap) return total;
      const effective = nightLength(night);
      return total + Math.round(overlap * effective / minutes(start, end));
    }, 0);
    return napSleep + nightSleep;
  }
  function localClock(date) { return date.getHours() * 60 + date.getMinutes(); }
  function localDayKey(date) { return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`; }
  function dayStartFor(nap, nights, start) {
    const preceding = nights.filter((night) => {
      const end = validDate(night.end);
      return end && end <= start && start - end <= 12 * 3600000;
    }).sort((a, b) => new Date(b.end) - new Date(a.end))[0];
    if (preceding) return validDate(preceding.end);
    const match = /^(\d{1,2}):(\d{2})$/.exec(nap.dayStart || "");
    if (!match) return null;
    const day = new Date(start);
    day.setHours(Number(match[1]), Number(match[2]), 0, 0);
    return day < start ? day : null;
  }
  function recentWeight(at, now) {
    const days = (now - at) / DAY;
    return days <= 7 ? 3 : days <= 14 ? 2 : 1;
  }
  function samplesFromHistory(input, now) {
    const naps = (input.naps || []).filter((nap) => napLength(nap) > 0 && validDate(nap.end) <= now)
      .sort((a, b) => new Date(a.start) - new Date(b.start));
    const nights = (input.nights || []).filter((night) => nightLength(night) > 0);
    const diary = input.diary || {};
    const groups = new Map();
    naps.forEach((nap) => {
      const date = validDate(nap.start);
      const key = localDayKey(date);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(nap);
    });
    const samples = [];
    for (const ordered of groups.values()) {
      ordered.forEach((nap, index) => {
        const start = validDate(nap.start);
        const prior = index ? validDate(ordered[index - 1].end) : dayStartFor(nap, nights, start);
        const awake = prior ? minutes(prior, start) : 0;
        if (now - start > 30 * DAY || awake < 35 || awake > 480) return;
        const previous = index ? ordered[index - 1] : null;
        const entry = diary[nap.id] || {};
        const mood = String(entry.wakeMood || nap.mood || "").toLowerCase();
        const latency = Number(entry.sleepLatency);
        const outcome = napLength(nap);
        // These are soft ranking signals, never evidence that a longer nap is inherently better.
        const quality = clamp(1 + (outcome >= 30 ? 0.07 : -0.07) +
          (["upset", "crying"].includes(mood) ? -0.12 : ["happy", "calm"].includes(mood) ? 0.08 : 0) +
          (Number.isFinite(latency) && latency > 0 ? (latency <= 20 ? 0.05 : -0.05) : 0), 0.7, 1.2);
        const lastFeed = (input.feedings || []).map((feeding) => validDate(feeding.at))
          .filter((at) => at && at <= start && start - at < 4 * 3600000).sort((a, b) => b - a)[0];
        const lastMeal = (input.meals || []).map((meal) => validDate(meal.at))
          .filter((at) => at && at <= start && start - at < 4 * 3600000).sort((a, b) => b - a)[0];
        samples.push({ minutes: awake, index: index + 1, priorClass: previous ? napClass(napLength(previous)) : "morning",
          at: start, weight: recentWeight(start, now) * quality, outcome, mood, latency,
          priorNight: nights.filter((night) => validDate(night.end) <= start).sort((a, b) => new Date(b.end) - new Date(a.end))[0],
          feedingGap: lastFeed ? minutes(lastFeed, start) : null,
          mealGap: lastMeal ? minutes(lastMeal, start) : null });
      });
    }
    nights.forEach((night) => {
      const start = validDate(night.start);
      const last = naps.filter((nap) => validDate(nap.end) < start && start - validDate(nap.end) <= 12 * 3600000)
        .sort((a, b) => new Date(b.end) - new Date(a.end))[0];
      if (!last || now - start > 30 * DAY) return;
      const awake = minutes(validDate(last.end), start);
      if (awake >= 35 && awake <= 480) samples.push({ minutes: awake, index: "last", priorClass: napClass(napLength(last)),
        at: start, weight: recentWeight(start, now), outcome: nightLength(night), mood: "", latency: null });
    });
    return samples;
  }
  function cohortFor(samples, index, priorClass) {
    const position = samples.filter((sample) => sample.index === index);
    const similar = position.filter((sample) => sample.priorClass === priorClass);
    if (similar.length >= 5) return { samples: similar, kind: "posição e duração" };
    if (position.length >= 5) return { samples: position, kind: "posição no dia" };
    const duration = samples.filter((sample) => sample.priorClass === priorClass);
    if (duration.length >= 5) return { samples: duration, kind: "duração anterior" };
    return { samples: position.length ? position : duration, kind: "amostra pequena" };
  }
  function signalLag(signals, naps, now) {
    const outcomes = [];
    for (const signal of signals || []) {
      const at = validDate(signal.at);
      if (!at || now - at > 30 * DAY || signal.signals?.length === 1 && signal.signals[0] === "redEyes") continue;
      const next = (naps || []).filter((nap) => {
        const start = validDate(nap.start);
        return start && start >= at;
      }).sort((a, b) => new Date(a.start) - new Date(b.start))[0];
      if (next && validDate(next.start) - at <= 120 * 60000) {
        outcomes.push({ lag: minutes(at, validDate(next.start)), napMinutes: napLength(next) || null });
      }
    }
    return outcomes;
  }
  function assess(input) {
    const now = validDate(input.now) || new Date();
    const base = input.base;
    const latestNap = (input.naps || []).filter((nap) => input.nextIndex > 1 && napLength(nap) > 0 && validDate(nap.end) <= now && now - validDate(nap.end) < 12 * 3600000)
      .sort((a, b) => new Date(b.end) - new Date(a.end))[0];
    const duration = latestNap ? napLength(latestNap) : null;
    const kind = duration === null ? "morning" : napClass(duration);
    const lastNight = (input.nights || []).filter((night) => nightLength(night) > 0 && validDate(night.end) <= now)
      .sort((a, b) => new Date(b.end) - new Date(a.end))[0];
    const nightMinutes = lastNight ? nightLength(lastNight) : null;
    const nightHistory = (input.nights || []).filter((night) => nightLength(night) > 0 &&
      now - validDate(night.end) <= 30 * DAY && validDate(night.end) <= now).map(nightLength);
    const typicalNight = median(nightHistory);
    const nightDeficit = nightMinutes !== null && typicalNight !== null ? typicalNight - nightMinutes : 0;
    const sleep24 = sleepInHours(input.naps || [], input.nights || [], now, 24);
    const sleep48 = sleepInHours(input.naps || [], input.nights || [], now, 48);
    const historicalSleep24 = [];
    const historicalSleep48 = [];
    for (let day = 1; day <= 30; day += 1) {
      const reference = new Date(now.getTime() - day * DAY);
      const completeNight = (input.nights || []).some((night) => {
        const end = validDate(night.end);
        return end && end <= reference && reference - end <= 24 * 3600000 && nightLength(night) > 0;
      });
      if (completeNight) {
        historicalSleep24.push(sleepInHours(input.naps || [], input.nights || [], reference, 24));
        historicalSleep48.push(sleepInHours(input.naps || [], input.nights || [], reference, 48));
      }
    }
    const typicalSleep24 = historicalSleep24.length >= 5 ? median(historicalSleep24) : null;
    const typicalSleep48 = historicalSleep48.length >= 5 ? median(historicalSleep48) : null;
    const samples = samplesFromHistory(input, now);
    const lastWakeSamples = samples.filter((sample) => sample.index === "last");
    const lastWakeMedian = weightedPercentile(lastWakeSamples, 0.5);
    const index = input.nextIndex || 1;
    const cohort = cohortFor(samples.filter((sample) => sample.index !== "last"), index, kind);
    const p25 = weightedPercentile(cohort.samples, 0.25);
    const p50 = weightedPercentile(cohort.samples, 0.5);
    const p75 = weightedPercentile(cohort.samples, 0.75);
    const incompleteRecent = [...(input.naps || []), ...(input.nights || [])].filter((record) => {
      const start = validDate(record.start);
      return start && start <= now && now - start <= 48 * 3600000 && !validDate(record.end);
    }).length;
    const confidence = incompleteRecent ? "baixa" : cohort.samples.length >= 10 ? "alta" : cohort.samples.length >= 5 ? "moderada" : "baixa";
    const leadSettings = { ...DEFAULT_LEAD, ...(input.leadSettings || {}) };
    let lead = clamp(Number(leadSettings[kind]) || DEFAULT_LEAD[kind] || 30, 10, 90);
    if (nightDeficit >= 75) lead += 15;
    if ((typicalSleep24 !== null && typicalSleep24 - sleep24 >= 90) ||
      (typicalSleep48 !== null && typicalSleep48 - sleep48 >= 120)) lead += 10;
    const signalOutcomes = signalLag(input.signals, input.naps, now);
    if (signalOutcomes.length >= 5) lead = Math.max(lead, Math.round(percentile(signalOutcomes.map((item) => item.lag), 0.75)));
    const wake = Number(base.lastWakeMinutes);
    let windowStart = Number(base.start);
    let windowEnd = Number(base.end);
    if (confidence !== "baixa" && Number.isFinite(p25) && Number.isFinite(p75)) {
      // Preserve the existing window as a safety anchor; history may move it, never make it a rigid deadline.
      windowStart += clamp(Math.round((wake + p25 - windowStart) * 0.55), -30, 30);
      windowEnd += clamp(Math.round((wake + p75 - windowEnd) * 0.55), -30, 30);
      windowEnd = Math.max(windowStart + 30, windowEnd);
    }
    const observeStart = Math.min(windowStart - 10, Math.max(wake + 20, windowStart - lead));
    const nowClock = localClock(now);
    const recentSignal = (input.signals || []).filter((signal) => {
      const at = validDate(signal.at);
      return at && now - at <= 2 * 3600000 && at <= now && localClock(at) >= wake &&
        !(signal.signals?.length === 1 && signal.signals[0] === "redEyes" && !signal.other);
    }).sort((a, b) => new Date(b.at) - new Date(a.at))[0] || null;
    const credibleSignal = Boolean(recentSignal);
    const prolonged = cohort.samples.length >= 5 && Number.isFinite(p75)
      ? Math.max(windowEnd + 10, wake + Math.round(p75) + 15) : windowEnd + 20;
    const stage = nowClock >= prolonged ? "prolonged" : nowClock >= windowStart && nowClock <= windowEnd
      ? "probable" : nowClock >= observeStart && nowClock < windowStart || credibleSignal ? "possible" : "before";
    const interruptions = lastNight ? normalizedInterruptions(lastNight.awakenings || [], validDate(lastNight.start), validDate(lastNight.end)) : [];
    const latestFeeding = (input.feedings || []).map((feeding) => validDate(feeding.at)).filter((at) => at && at <= now)
      .sort((a, b) => b - a)[0];
    const latestMeal = (input.meals || []).map((meal) => validDate(meal.at)).filter((at) => at && at <= now)
      .sort((a, b) => b - a)[0];
    return { stage, observeStart, windowStart, windowEnd, prolonged, confidence, sampleCount: cohort.samples.length,
      sampleKind: cohort.kind, medianWake: p50, p25, p75, lastNapMinutes: duration, napClass: kind,
      nightMinutes, typicalNight, nightDeficit, nightInterruptions: interruptions.length,
      nightInterruptedMinutes: interruptions.reduce((sum, item) => sum + minutes(item.start, item.end), 0),
      sleep24, sleep48, typicalSleep24, typicalSleep48, recentSignal, signalsLearned: signalOutcomes.length,
      signalNapMedian: median(signalOutcomes.map((item) => item.napMinutes).filter((value) => value !== null)),
      latestFeedingGap: latestFeeding ? minutes(latestFeeding, now) : null,
      latestMealGap: latestMeal ? minutes(latestMeal, now) : null,
      historicalFeedingGap: median(cohort.samples.map((sample) => sample.feedingGap).filter((value) => value !== null)),
      historicalMealGap: median(cohort.samples.map((sample) => sample.mealGap).filter((value) => value !== null)),
      lastWakeMedian, lastWakeSampleCount: lastWakeSamples.length,
      samples7: cohort.samples.filter((sample) => now - sample.at <= 7 * DAY).length,
      samples14: cohort.samples.filter((sample) => now - sample.at <= 14 * DAY).length,
      samples30: cohort.samples.length, incompleteRecent,
      awakeNow: Math.max(0, nowClock - wake) };
  }
  return { DEFAULT_LEAD, SIGNALS, napClass, nightLength, samplesFromHistory, assess };
});
