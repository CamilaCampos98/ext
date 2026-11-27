(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SonecaFoodCatalog = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const categories = [
    { id: "fruits", label: "Frutas", foods: [
      ["Banana", "Madura, amassada com garfo ou em pedaços macios."],
      ["Mamão", "Maduro, sem sementes, amassado ou em pedaços macios."],
      ["Abacate", "Maduro, amassado com garfo, sem açúcar."],
      ["Manga", "Madura, sem caroço, amassada ou em pedaços macios."],
      ["Pera", "Madura e macia, raspada ou amassada; se estiver firme, cozinhe antes."],
      ["Maçã", "Raspada ou cozida e amassada. Não ofereça pedaços crus e duros."],
      ["Melão", "Maduro, sem sementes, amassado ou em pedaços macios."],
      ["Melancia", "Sem sementes, amassada ou em pedaços macios."],
      ["Laranja", "Retire sementes e partes duras; ofereça a polpa, não como suco."],
      ["Tangerina", "Retire sementes e partes duras; ofereça a polpa, não como suco."],
      ["Goiaba", "Madura, sem sementes duras, raspada ou amassada."],
      ["Pêssego", "Maduro, sem caroço, amassado ou em pedaços macios."],
      ["Morango", "Bem lavado, amassado ou cortado em pedaços pequenos; não inteiro."],
      ["Uva", "Sem sementes, cortada em quatro partes no sentido do comprimento; nunca inteira."]
    ] },
    { id: "vegetables", label: "Legumes e tubérculos", foods: [
      ["Abóbora", "Cozinhe até ficar bem macia e amasse com garfo."],
      ["Cenoura", "Cozinhe até ficar bem macia e amasse; não ofereça crua e dura."],
      ["Abobrinha", "Cozinhe até ficar macia e amasse com garfo."],
      ["Chuchu", "Cozinhe até ficar macio e amasse com garfo."],
      ["Beterraba", "Cozinhe até ficar bem macia e amasse com garfo."],
      ["Batata", "Cozinhe e amasse; se ficar seca, umedeça com caldo do cozimento."],
      ["Batata-doce", "Cozinhe até ficar macia e amasse com garfo."],
      ["Mandioquinha", "Cozinhe até ficar macia e amasse com garfo."],
      ["Mandioca", "Cozinhe bem, retire o fio central e amasse."],
      ["Inhame", "Cozinhe até ficar macio e amasse com garfo."],
      ["Brócolis", "Cozinhe até ficar bem macio; amasse ou pique bem."],
      ["Couve-flor", "Cozinhe até ficar bem macia; amasse ou pique bem."]
    ] },
    { id: "greens", label: "Verduras", foods: [
      ["Couve", "Lave, cozinhe e pique bem fino."],
      ["Espinafre", "Lave, cozinhe e pique bem fino."],
      ["Acelga", "Lave, cozinhe até ficar macia e pique bem fino."],
      ["Repolho", "Cozinhe até ficar macio e pique bem fino."],
      ["Almeirão", "Lave, cozinhe e pique bem fino."]
    ] },
    { id: "grains", label: "Cereais", foods: [
      ["Arroz", "Cozinhe bem e ofereça macio; amasse se necessário."],
      ["Aveia", "Cozinhe em preparo úmido, sem açúcar."],
      ["Macarrão", "Cozinhe bem, deixe macio e corte em pedaços adequados."],
      ["Cuscuz de milho", "Prepare macio e úmido, sem açúcar."],
      ["Polenta", "Prepare bem cozida e macia, sem açúcar."],
      ["Quinoa", "Cozinhe bem e ofereça em preparo úmido."]
    ] },
    { id: "beans", label: "Feijões e leguminosas", foods: [
      ["Feijão", "Cozinhe bem e amasse os grãos com garfo; ofereça também o caldo espesso."],
      ["Lentilha", "Cozinhe até ficar macia e amasse com garfo."],
      ["Ervilha", "Cozinhe e amasse; não ofereça grãos inteiros e firmes."],
      ["Grão-de-bico", "Cozinhe bem e amasse, sem deixar grãos inteiros."],
      ["Feijão-fradinho", "Cozinhe bem e amasse os grãos com garfo."]
    ] },
    { id: "proteins", label: "Carnes, peixe e ovo", foods: [
      ["Frango", "Cozinhe completamente, retire ossos e pele e ofereça bem desfiado."],
      ["Carne bovina", "Cozinhe completamente e ofereça moída, picada bem pequena ou desfiada."],
      ["Carne suína", "Cozinhe completamente e ofereça picada bem pequena ou desfiada."],
      ["Peixe", "Cozinhe completamente, retire todas as espinhas e ofereça desfiado."],
      ["Ovo", "Cozinhe completamente e ofereça amassado ou picado."],
      ["Fígado", "Cozinhe completamente e ofereça bem picado ou amassado."]
    ] }
  ];

  const foods = categories.flatMap((category) => category.foods.map(([name, offer]) => ({ name, offer, category: category.id })));
  function normalizeText(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").trim();
  }
  function search(query = "", category = "all") {
    const needle = normalizeText(query);
    return foods.filter((food) => (category === "all" || food.category === category) && normalizeText(food.name).includes(needle));
  }
  return { categories: categories.map(({ id, label }) => ({ id, label })), foods, search };
});
