const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const MealMenu = require("../nap-pwa/meal-menu.js");

test("marcar compra adiciona a fonte ao grupo e salva; item restrito não entra", () => {
  const source = fs.readFileSync(path.join(__dirname, "../nap-pwa/app.js"), "utf8");
  const start = source.indexOf("function handleWeeklyShoppingClick(event)");
  const end = source.indexOf("function ingredientEffectsFromForm()", start);
  assert.ok(start >= 0 && end > start);
  const fields = Object.fromEntries(["weeklyFruits", "weeklyProteins", "weeklyGrains", "weeklyBeans",
    "weeklyVegetables", "weeklyGreens"].map((key) => [key, { value: "" }]));
  fields.weeklyFruits.value = "Laranja";
  let saved = 0;
  const context = vm.createContext({ MealMenu, els: { ...fields, weeklyIngredientsStatus: { textContent: "" } },
    weeklyIngredientsEditing: false, renderWeeklyIngredientEffects() {},
    saveWeeklyIngredientsFromForm() { saved += 1; },
    weeklyIngredientsFromForm() { return { fruits: MealMenu.ingredients(fields.weeklyFruits.value) }; },
    currentMealRules() { return { restrictedFoods: ["peixe"] }; } });
  vm.runInContext(source.slice(start, end), context);
  const click = (name, group) => ({ target: { closest: () => ({ dataset: { shoppingName: name, shoppingGroup: group } }) } });
  context.handleWeeklyShoppingClick(click("Goiaba", "fruits"));
  assert.equal(fields.weeklyFruits.value, "Laranja, Goiaba");
  assert.equal(saved, 1);
  context.handleWeeklyShoppingClick(click("Sardinha", "proteins"));
  assert.equal(fields.weeklyProteins.value, "");
  assert.equal(saved, 1);
});
