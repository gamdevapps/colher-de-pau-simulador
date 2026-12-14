// H9 · Limite de 6h em Confraternização (docs/tasks.md, H9; spec R9/ADR-10).
function prepararH9(categoria) {
  state.step = 5;
  state.categoryId = categoria;
  state.modalityId = categoria === "confra-social" ? "confra-semana" : "casamento-completo";
  state.period = "2027";
  state.eventDate = "2027-06-12";
  state.dateUndefined = false;
  render();
}

test("H9.1 confra-social mostra duração máxima de 6h no resumo", () => {
  prepararH9("confra-social");
  ok(__el("step-container").innerHTML.includes("Duração máxima de 6h"), "resumo não informa o limite de 6h");
  eq(VENUE_CONFIG.rules.eventMaxHours, 6, "eventMaxHours");
});

test("H9.2 WhatsApp de confra-social informa o limite de 6h", () => {
  prepararH9("confra-social");
  ok(buildWhatsAppText("quote").includes("Duração máxima do evento:* 6h"), "WhatsApp não informa o limite de 6h");
});

test("H9.3 categorias não relacionadas não mostram limite e música segue sem horário", () => {
  prepararH9("casamento");
  ok(!__el("step-container").innerHTML.includes("Duração máxima de 6h"), "resumo de casamento recebeu limite de 6h");
  ok(!buildWhatsAppText("quote").includes("Duração máxima de 6h"), "WhatsApp de casamento recebeu limite de 6h");
  ok(!__el("step-container").innerHTML.includes("02h00"), "resumo sugere limite de música");
  ok(JSON.stringify(VENUE_CONFIG).includes("música sempre dentro do salão"), "legenda aprovada mudou");
});
