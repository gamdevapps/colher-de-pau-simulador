// H3 · Validade das tabelas e data mínima (docs/tasks.md, H3; spec R3, seção 3 e ADR-4).
// relogio.hoje é trocado em cada teste; restaurado no fim do arquivo.
const relogioReal = relogio.hoje;
function fixarHoje(iso) { relogio.hoje = () => iso; }
function escolherDataEtapa1(iso) {
  state.step = 1;
  render();
  __el("input-date").__fire("change", { target: { value: iso } });
}
function htmlEtapa() { return __el("step-container").innerHTML; }

test("H3.1 hoje 2026-12-14: etapa 1 mostra a Promoção 2026, min do campo e resumo com as duas tabelas", () => {
  fixarHoje("2026-12-14");
  state.step = 1;
  render();
  ok(htmlEtapa().includes("Ainda em 2026 (Promoção Especial)"), "Promoção 2026 não listada");
  eq(__el("input-date").getAttribute("min"), "2026-12-14", "min do campo");
  state.step = 5;
  render();
  ok(htmlEtapa().includes("Valores oficiais atualizados (Promoção Especial 2026 e Tabela Oficial 2027)."), "texto de validade do resumo");
});

test("H3.2 hoje 2027-01-01: Promoção 2026 some, período 2026 vira 2027 e o resumo cita só a tabela 2027", () => {
  fixarHoje("2027-01-01");
  state.period = "2026";
  state.step = 1;
  render();
  eq(state.period, "2027", "período normalizado");
  ok(!htmlEtapa().includes("Ainda em 2026"), "Ainda em 2026 apareceu");
  ok(!htmlEtapa().includes("Promoção Especial"), "Promoção Especial apareceu");
  state.step = 5;
  render();
  ok(htmlEtapa().includes("Valores oficiais atualizados (Tabela Oficial 2027)."), "texto de validade do resumo");
});

test("H3.2b hoje 2027-01-01: total do casamento é o da tabela 2027 (9.050 com 60 adultos)", () => {
  fixarHoje("2027-01-01");
  state.categoryId = "casamento";
  state.modalityId = "casamento-completo";
  state.adults = 60; state.childrenHalf = 0; state.childrenFree = 0;
  render();
  eq(computeQuote().totalEstimated, 9050, "total");
});

test("H3.2c virada com a página aberta: o relógio é lido a cada render", () => {
  fixarHoje("2026-12-14");
  state.step = 1;
  render();
  ok(htmlEtapa().includes("Ainda em 2026"), "precondição: 2026 listada");
  fixarHoje("2027-01-01");
  render();
  ok(!htmlEtapa().includes("Ainda em 2026"), "2026 continuou listada após a virada");
});

test("H3.3 hoje 2026-12-14: data 2026-12-13 é recusada, com mensagem e período inalterado", () => {
  fixarHoje("2026-12-14");
  state.period = "2027";
  escolherDataEtapa1("2026-12-13");
  eq(state.eventDate, "", "eventDate");
  eq(state.period, "2027", "período");
  ok(htmlEtapa().includes("Escolha uma data a partir de hoje."), "mensagem não apareceu");
  ok(htmlEtapa().includes('role="alert"'), "mensagem sem role=alert");
});

test("H3.4 hoje 2026-12-14: 2026-12-14 aceita (limite) → 2026-semana; sábado 2026-12-19 → 2026-sabado; 2027-01-02 → 2027", () => {
  fixarHoje("2026-12-14");
  escolherDataEtapa1("2026-12-14");
  eq(state.period, "2026", "limite: período");
  eq(state.promo2026ModalityId, "2026-semana", "limite: modalidade");
  escolherDataEtapa1("2026-12-19");
  eq(state.period, "2026", "sábado: período");
  eq(state.promo2026ModalityId, "2026-sabado", "sábado: modalidade");
  escolherDataEtapa1("2027-01-02");
  eq(state.period, "2027", "2027: período");
});

test("H3.5 'Ainda estou definindo a data': nenhuma data exigida e o período escolhido à mão fica", () => {
  fixarHoje("2026-12-14");
  state.step = 1;
  state.period = "2026";
  state.dateUndefined = true;
  render();
  eq(state.period, "2026", "período mantido");
  eq(__el("btn-next").disabled, false, "botão de avançar bloqueado sem data");
  eq(__el("input-date").disabled, true, "campo de data habilitado com a opção marcada");
});

test("H3.6 periodosDisponiveis(): sem validaAte = sem vencimento; vencida sai", () => {
  fixarHoje("2026-12-14");
  eq(periodosDisponiveis().map(p => p.id).join(","), "2026,2027", "em 2026-12-14");
  fixarHoje("2027-01-01");
  eq(periodosDisponiveis().map(p => p.id).join(","), "2027", "em 2027-01-01");
});

test("H3.7 periodoDaData(): primeiro disponível com validaAte >= data; senão o sem validade", () => {
  fixarHoje("2026-12-14");
  eq(periodoDaData("2026-12-31"), "2026", "último dia da promoção");
  eq(periodoDaData("2027-01-01"), "2027", "primeiro dia de 2027");
});

// Restaura o relógio real para não vazar para outros arquivos.
relogio.hoje = relogioReal;
