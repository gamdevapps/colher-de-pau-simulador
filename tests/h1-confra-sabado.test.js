// H1 · Confraternização no sábado cobra sábado (docs/tasks.md, H1; spec R1).
// Critérios 1 a 5 de docs/tasks.md.
function escolherData(categoryId, iso) {
  state.step = 1;
  state.categoryId = categoryId;
  const modalityIdDaCategoria = (VENUE_CONFIG.eventCategories.find(c => c.id === categoryId) || {}).modalities;
  state.modalityId = modalityIdDaCategoria ? modalityIdDaCategoria[0].id : state.modalityId;
  render();
  __el("input-date").__fire("change", { target: { value: iso } });
}

test("H1.1 confra-social + sábado 2027-01-16 → confra-sabado, locação 2.250 e aparece no resumo", () => {
  escolherData("confra-social", "2027-01-16");
  eq(state.modalityId, "confra-sabado", "modalidade");
  eq(computeQuote().baseRental, 2250, "locação base");
  state.step = 5;
  render();
  ok(__el("step-container").innerHTML.includes("2.250,00"), "etapa 5 sem R$ 2.250,00");
  ok(__el("step-container").innerHTML.includes("Taxa de locação base"), "etapa 5 sem a linha de locação base");
});

test("H1.2 confra-social + segunda 2027-01-18 → confra-semana, locação 1.500", () => {
  escolherData("confra-social", "2027-01-18");
  eq(state.modalityId, "confra-semana", "modalidade");
  eq(computeQuote().baseRental, 1500, "locação base");
});

test("H1.2b confra-social: trocar a data de sábado para segunda muda a modalidade", () => {
  escolherData("confra-social", "2027-01-16");
  __el("input-date").__fire("change", { target: { value: "2027-01-18" } });
  eq(state.modalityId, "confra-semana", "modalidade depois da troca");
});

test("H1.3 regressão: mini-wedding + sábado → mini-sabado", () => {
  escolherData("mini-wedding", "2027-01-16");
  eq(state.modalityId, "mini-sabado", "modalidade");
});

test("H1.3 regressão: casamento + sábado mantém casamento-completo", () => {
  escolherData("casamento", "2027-01-16");
  eq(state.modalityId, "casamento-completo", "modalidade");
});

test("H1.4 confra-social na etapa 5 não mostra 'Duração máxima de 6h' (P6)", () => {
  escolherData("confra-social", "2027-01-16");
  state.step = 5;
  render();
  ok(!__el("step-container").innerHTML.includes("Duração máxima de 6h"), "aviso de 6h apareceu");
});
