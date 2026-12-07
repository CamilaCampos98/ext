(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SonecaMealMenu = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const groups = ["proteins", "grains", "beans", "vegetables", "greens", "fruits"];
  const mealTypes = ["morningSnack", "lunch", "afternoonSnack", "dinner"];
  const defaultRules = {
    activeTypes: { morningSnack: true, lunch: true, afternoonSnack: true, dinner: true },
    counts: { vegetables: 1, proteins: 1, greens: 1, grains: 1, beans: 1, fruits: 1 },
    rotateEffects: true,
    mondayEffect: "loosen"
  };

  function normalizeRules(value = {}) {
    const source = value || {};
    const activeTypes = {};
    mealTypes.forEach((type) => { activeTypes[type] = source.activeTypes?.[type] === undefined
      ? defaultRules.activeTypes[type] : Boolean(source.activeTypes[type]); });
    const counts = {};
    Object.keys(defaultRules.counts).forEach((group) => {
      const number = Number(source.counts?.[group]);
      counts[group] = source.counts?.[group] === undefined || !Number.isFinite(number)
        ? defaultRules.counts[group] : Math.max(0, Math.min(5, Math.floor(number)));
    });
    ["proteins", "grains", "beans", "fruits"].forEach((group) => {
      counts[group] = Math.max(1, counts[group]);
    });
    if (!counts.vegetables && !counts.greens) counts.vegetables = 1;
    return {
      activeTypes, counts,
      restrictedFoods: ingredients(source.restrictedFoods).map(ingredientKey),
      rotateEffects: source.rotateEffects !== false,
      mondayEffect: source.mondayEffect === "bind" ? "bind" : "loosen"
    };
  }

  function ingredientKey(value) {
    return String(value || "").trim().toLocaleLowerCase("pt-BR");
  }

  function foodKey(value) {
    return ingredientKey(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }

  const foodGroups = {
    grains: ["arroz", "batata", "batata doce", "inhame", "mandioquinha", "mandioca", "macarrao", "polenta", "aveia", "cuscuz", "quinoa"],
    beans: ["feijao", "lentilha", "ervilha", "grao de bico"],
    proteins: ["frango", "carne", "peixe", "ovo", "figado", "sardinha", "salmao"],
    vegetables: ["abobora", "cenoura", "chuchu", "abobrinha", "beterraba", "brocolis", "couve flor", "tomate"],
    greens: ["couve", "espinafre", "acelga", "almeirao", "repolho"],
    fruits: ["banana", "mamao", "abacate", "manga", "pera", "maca", "melao", "melancia", "laranja", "tangerina", "goiaba", "pessego", "morango", "uva", "acerola", "abacaxi", "caju", "limao"]
  };
  const nutrientFoods = {
    "Vitamina A": ["abobora", "cenoura", "couve", "espinafre", "mamao", "manga", "ovo"],
    "Vitamina C": ["acerola", "laranja", "tangerina", "goiaba", "manga", "mamao", "abacaxi", "caju", "limao", "morango", "brocolis"],
    "Vitamina D": ["peixe", "sardinha", "salmao", "ovo"],
    "Vitamina K": ["couve", "espinafre", "brocolis", "repolho"],
    "Complexo B": ["feijao", "lentilha", "grao de bico", "carne", "frango", "peixe", "ovo", "aveia"],
    "Ferro": ["feijao", "lentilha", "grao de bico", "carne", "frango", "peixe", "ovo", "couve", "espinafre"],
    "Zinco": ["carne", "frango", "peixe", "ovo", "feijao", "lentilha", "grao de bico"],
    "Cálcio": ["couve", "brocolis", "feijao", "sardinha"],
    "Ômega 3": ["peixe", "sardinha", "salmao"],
    "Fibras": ["feijao", "lentilha", "grao de bico", "aveia", "pera", "maca", "mamao", "banana", "abobora", "brocolis"]
  };
  const shoppingOptions = {
    "Vitamina A": ["Abóbora", "Cenoura", "Couve", "Mamão", "Manga"],
    "Vitamina C": ["Laranja", "Goiaba", "Acerola", "Mamão", "Manga", "Brócolis"],
    "Vitamina D": ["Ovo", "Sardinha", "Salmão"],
    "Vitamina K": ["Couve", "Brócolis", "Espinafre"],
    "Complexo B": ["Feijão", "Lentilha", "Frango", "Ovo", "Aveia"],
    "Ferro": ["Carne", "Feijão", "Lentilha", "Frango", "Ovo"],
    "Zinco": ["Carne", "Frango", "Ovo", "Feijão", "Lentilha"],
    "Cálcio": ["Couve", "Brócolis", "Feijão", "Sardinha"],
    "Ômega 3": ["Sardinha", "Salmão"],
    "Fibras": ["Pera", "Mamão", "Aveia", "Feijão", "Abóbora"]
  };
  const unsafeFoods = ["acucar", "mel", "melado", "rapadura", "biscoito", "bolacha", "salgadinho", "refrigerante", "achocolatado", "nugget", "salsicha", "presunto", "suco de caixinha", "chocolate", "sorvete", "cereal matinal", "macarrao instantaneo"];

  function hasFood(name, term) {
    const key = " " + foodKey(name) + " ";
    return key.includes(" " + foodKey(term) + " ");
  }

  function groupFor(name, fallback = "") {
    return Object.keys(foodGroups).find((group) => foodGroups[group].some((term) => hasFood(name, term))) || fallback;
  }

  function allowed(name, restrictedFoods = []) {
    const fish = ["peixe", "sardinha", "salmao", "tilapia", "atum"];
    return !unsafeFoods.some((term) => hasFood(name, term)) &&
      !restrictedFoods.some((term) => hasFood(name, term) ||
        (fish.some((item) => hasFood(term, item)) && fish.some((item) => hasFood(name, item))));
  }

  function ageGuidance(months) {
    const age = Number(months);
    if (!Number.isFinite(age) || age < 6) return { band: "before6", meals: [], note: "Antes de 6 meses, apenas leite materno, salvo orientação profissional." };
    if (age < 7) return { band: "6", meals: ["morningSnack", "lunch", "afternoonSnack"], note: "Aos 6 meses, frutas nos lanches e almoço com os quatro grupos; leite materno em livre demanda." };
    if (age < 9) return { band: "7-8", meals: mealTypes, note: "Entre 7 e 8 meses, frutas nos lanches e os quatro grupos no almoço e jantar; leite materno em livre demanda." };
    if (age < 12) return { band: "9-11", meals: mealTypes, note: "Entre 9 e 11 meses, mantenha variedade, textura progressiva e leite materno em livre demanda." };
    return { band: "12+", meals: mealTypes, note: "A partir de 1 ano, adapte gradualmente à comida da família, sem açúcar ou ultraprocessados; amamentação pode continuar." };
  }

  function weekStart(value = new Date()) {
    const date = new Date(value);
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (date.getDay() + 6) % 7);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function ingredients(value) {
    const entries = Array.isArray(value) ? value : String(value || "").split(/[,;\n]+/);
    const seen = new Set();
    return entries.map((entry) => String(entry).trim().replace(/\s+/g, " "))
      .filter((entry) => {
        const key = entry.toLocaleLowerCase("pt-BR");
        if (!entry || entry.length > 50 || seen.has(key)) return false;
        seen.add(key);
        return true;
      }).slice(0, 20);
  }

  function normalize(plan = {}) {
    plan = plan || {};
    const normalized = { weekStart: String(plan.weekStart || ""), updatedAt: String(plan.updatedAt || "") };
    groups.forEach((group) => { normalized[group] = ingredients(plan[group]); });
    normalized.effects = {};
    const effects = plan.effects && typeof plan.effects === "object" ? plan.effects : {};
    groups.forEach((group) => normalized[group].forEach((item) => {
      const effect = effects[ingredientKey(item)];
      normalized.effects[ingredientKey(item)] = ["bind", "loosen"].includes(effect) ? effect : "neutral";
    }));
    return normalized;
  }

  function shoppingCoverage(plan, rawRules = defaultRules) {
    const normalized = normalize(plan);
    const restricted = normalizeRules(rawRules).restrictedFoods;
    const available = groups.flatMap((group) => normalized[group])
      .filter((name) => allowed(name, restricted))
      .filter((name, index, list) => list.findIndex((item) => foodKey(item) === foodKey(name)) === index);
    return Object.entries(shoppingOptions).map(([nutrient, options]) => {
      const sources = available.filter((name) => nutrientFoods[nutrient]
        .some((term) => hasFood(name, term)));
      const suggestions = options.filter((name) => allowed(name, restricted) &&
        !available.some((item) => foodKey(item) === foodKey(name)))
        .map((name) => ({ name, group: groupFor(name) }))
        .filter((item) => item.group).slice(0, 3);
      return { nutrient, sources, suggestions, needsVariety: sources.length < 2 };
    });
  }

  function preferredEffect(day = new Date(), rules = defaultRules) {
    const date = new Date(day);
    const start = new Date(`${weekStart(date)}T00:00:00`);
    const dayNumber = (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) / 86400000;
    const first = normalizeRules(rules).mondayEffect;
    return dayNumber % 2 === 0 ? first : first === "loosen" ? "bind" : "loosen";
  }

  function combinations(items, count) {
    if (count === 0) return [[]];
    if (count > items.length) return [];
    const output = [];
    function add(start, selected) {
      if (selected.length === count) { output.push(selected.slice()); return; }
      for (let index = start; index <= items.length - (count - selected.length); index += 1) {
        selected.push(items[index]);
        add(index + 1, selected);
        selected.pop();
      }
    }
    add(0, []);
    return output;
  }

  function greatestCommonDivisor(first, second) {
    while (second) [first, second] = [second, first % second];
    return first;
  }

  function suggestions(plan, day = new Date(), mealType = "lunch", rawRules = defaultRules, context = {}) {
    const normalized = normalize(plan);
    if (normalized.weekStart !== weekStart(day)) return [];
    if (!mealTypes.includes(mealType)) return [];
    const rules = normalizeRules(rawRules);
    const age = context.ageMonths === undefined ? null : ageGuidance(context.ageMonths);
    if (!rules.activeTypes[mealType] || age && !age.meals.includes(mealType)) return [];
    const snack = mealType === "morningSnack" || mealType === "afternoonSnack";
    const available = Object.fromEntries(groups.map((group) => [group, []]));
    groups.forEach((group) => normalized[group].forEach((name) => {
      const actual = groupFor(name, group);
      if (allowed(name, rules.restrictedFoods) && !available[actual].some((item) => foodKey(item) === foodKey(name)))
        available[actual].push(name);
    }));
    const vegetables = [...available.vegetables, ...available.greens];
    if (snack && !available.fruits.length || !snack &&
      (!available.grains.length || !available.beans.length || !available.proteins.length || !vegetables.length)) return [];
    const vegetableCount = available.vegetables.length ? Math.min(available.vegetables.length,
      Math.max(1, rules.counts.vegetables)) : 0;
    const greenCount = available.greens.length ? Math.min(available.greens.length,
      Math.max(vegetableCount ? 0 : 1, rules.counts.greens)) : 0;
    const choices = snack
      ? [[available.fruits, Math.min(available.fruits.length, Math.max(1, rules.counts.fruits))]]
      : [[available.grains, 1], [available.beans, 1], [available.proteins, 1],
        [available.vegetables, vegetableCount], [available.greens, greenCount]];
    const selections = choices.map(([items, count]) => combinations(items, count));
    if (!selections.length || selections.some((choices) => !choices.length)) return [];
    const count = selections.reduce((total, choices) => total * BigInt(choices.length), 1n);
    const mealDay = new Date(day);
    const [year, month, date] = normalized.weekStart.split("-").map(Number);
    const dayIndex = Math.round((Date.UTC(mealDay.getFullYear(), mealDay.getMonth(), mealDay.getDate()) - Date.UTC(year, month - 1, date)) / 86400000);
    const preferred = context.bowelPreference === "loosen" ? "loosen" : preferredEffect(day, rules);
    const recent = (context.history || []).filter((record) => {
      const at = new Date(record.at);
      return !Number.isNaN(at.getTime()) && at <= mealDay && mealDay - at <= 7 * 86400000;
    });
    const vitaminCFruits = available.fruits.filter((name) => nutrientFoods["Vitamina C"].some((term) => hasFood(name, term)));
    vitaminCFruits.sort((a, b) => recent.filter((record) => hasFood(record.food, a)).length -
      recent.filter((record) => hasFood(record.food, b)).length);
    const ranked = [];
    const start = BigInt(Math.abs(dayIndex * 7 + (mealType === "afternoonSnack" || mealType === "dinner" ? 3 : 0))) % count;
    let step = count > 5000n ? count / 4999n + 1n : 1n;
    while (greatestCommonDivisor(step, count) !== 1n) step += 1n;
    const limit = Number(count < 5000n ? count : 5000n);
    for (let offset = 0; offset < limit; offset += 1) {
      let position = (start + BigInt(offset) * step) % count;
      const choice = [];
      selections.forEach((options) => {
        const width = BigInt(options.length);
        choice.push(...options[Number(position % width)]);
        position /= width;
      });
      if (new Set(choice.map(ingredientKey)).size !== choice.length) continue;
      const balance = choice.reduce((total, item) => total + (normalized.effects[ingredientKey(item)] === "loosen" ? 1
        : normalized.effects[ingredientKey(item)] === "bind" ? -1 : 0), 0);
      const effect = balance > 0 ? "loosen" : balance < 0 ? "bind" : "neutral";
      const repetition = choice.reduce((total, name) => total + recent.filter((record) =>
        hasFood(record.food, name)).length, 0);
      const protein = choice.find((name) => groupFor(name) === "proteins") || "";
      const ironZinc = /carne|peixe|sardinha|figado/.test(foodKey(protein)) ? 3 : protein ? 1 : 0;
      const score = ironZinc - repetition * 4 +
        (rules.rotateEffects && effect === preferred ? 2 : 0);
      const text = choice.join(" + ");
      if (text.length <= 160) ranked.push({ text, score, order: offset });
    }
    return ranked.sort((a, b) => b.score - a.score || a.order - b.order)
      .map((item) => item.text).filter((item, index, list) => list.indexOf(item) === index).slice(0, 3)
      .map((text, index) => {
        if (snack || index === 0 || index > vitaminCFruits.length) return text;
        const fruit = vitaminCFruits[(Math.abs(dayIndex) + index - 1 + (mealType === "dinner" ? 1 : 0)) % vitaminCFruits.length];
        return `${text} + ${fruit}`;
      });
  }

  function nutritionSummary(records, day = new Date(), period = "day", plan = null, rawRules = defaultRules) {
    const reference = new Date(day);
    const start = period === "week" ? new Date(weekStart(reference) + "T00:00:00")
      : new Date(reference.getFullYear(), reference.getMonth(), reference.getDate());
    const end = period === "week" ? new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7)
      : new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
    const logged = (records || []).filter((record) => {
      const at = new Date(record.at);
      return !Number.isNaN(at.getTime()) && at >= start && at < end;
    });
    const rules = normalizeRules(rawRules);
    const normalizedPlan = normalize(plan);
    const knownFoods = [...new Set([...groups.flatMap((group) => normalizedPlan[group]),
      ...Object.values(foodGroups).flat()].map(foodKey))].filter(Boolean);
    const offered = new Set();
    const sources = Object.fromEntries(Object.keys(nutrientFoods).map((nutrient) => [nutrient, []]));
    const found = new Set();
    logged.forEach((record) => knownFoods.forEach((name) => {
      if (!hasFood(record.food, name) || found.has(name)) return;
      found.add(name);
      const group = groupFor(name, groups.find((entry) => normalizedPlan[entry].some((item) => foodKey(item) === name)) || "");
      if (group) offered.add(group === "greens" ? "vegetables" : group);
      Object.entries(nutrientFoods).forEach(([nutrient, foods]) => {
        if (foods.some((term) => hasFood(name, term))) sources[nutrient].push(name);
      });
    }));
    const required = ["grains", "beans", "vegetables", "proteins", "fruits"];
    const missing = required.filter((group) => !offered.has(group));
    const available = groups.flatMap((group) => normalizedPlan[group])
      .filter((name) => allowed(name, rules.restrictedFoods));
    const next = missing.map((group) => available.find((name) => {
      const actual = groupFor(name, groups.find((entry) => normalizedPlan[entry].includes(name)));
      return (actual === "greens" ? "vegetables" : actual) === group;
    })).filter(Boolean).slice(0, 3);
    if (sources.Ferro.length && !sources["Vitamina C"].length) {
      const fruit = available.find((name) => nutrientFoods["Vitamina C"].some((term) => hasFood(name, term)));
      if (fruit && !next.includes(fruit)) next.push(fruit);
    }
    return { offered: [...offered], missing, sources, suggestions: next.slice(0, 3),
      records: logged.length, consumedQuantityKnown: false };
  }

  return { weekStart, ingredients, normalize, suggestions, nutritionSummary, shoppingCoverage, ageGuidance,
    ingredientKey, foodKey, groupFor, mealTypes, preferredEffect, normalizeRules, defaultRules };
});
