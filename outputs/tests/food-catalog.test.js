const test = require("node:test");
const assert = require("node:assert/strict");
const catalog = require("../nap-pwa/food-catalog.js");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const app = fs.readFileSync(path.join(__dirname, "../nap-pwa/app.js"), "utf8");

test("catálogo cobre os grupos de alimentos da introdução alimentar", () => {
  assert.deepEqual(catalog.categories.map(({ id }) => id),
    ["fruits", "vegetables", "greens", "grains", "beans", "proteins"]);
  assert.ok(catalog.foods.length >= 45);
  assert.ok(catalog.foods.every((food) => food.name && food.offer));
});

test("busca ignora acentos e filtra por grupo", () => {
  assert.equal(catalog.search("feijao")[0].name, "Feijão");
  assert.deepEqual(catalog.search("arroz", "fruits"), []);
  assert.equal(catalog.search("arroz", "grains")[0].name, "Arroz");
});

test("alimentos com formato de maior risco têm orientação específica", () => {
  assert.match(catalog.search("uva")[0].offer, /quatro partes/);
  assert.match(catalog.search("maçã")[0].offer, /não ofereça pedaços crus e duros/i);
  assert.match(catalog.search("peixe")[0].offer, /espinhas/);
});

test("abrir e fechar o catálogo preserva o formulário de registro", () => {
  const els = {
    mealFormCard: { hidden: false }, foodCatalogCard: { hidden: true },
    foodCatalogCategory: { innerHTML: "", value: "" },
    foodCatalogSearch: { value: "", focus() {} },
    foodCatalogCount: { textContent: "" },
    foodCatalogList: { innerHTML: "" },
    openFoodCatalog: { focus() {} },
    mealFood: { value: "Arroz e feijão" }
  };
  const client = vm.createContext({ els, FoodCatalog: catalog, escapeHtml: (value) => String(value) });
  vm.runInContext(app.slice(app.indexOf("function openFoodCatalog() {"), app.indexOf("function mealRulesControls() {")), client);
  client.openFoodCatalog();
  assert.equal(els.mealFormCard.hidden, true);
  assert.equal(els.foodCatalogCard.hidden, false);
  client.backToMeal();
  assert.equal(els.mealFormCard.hidden, false);
  assert.equal(els.mealFood.value, "Arroz e feijão");
});
