// H6 · Garçom extra conta só adultos (docs/tasks.md, H6; spec R6 e ADR-8).
// Critérios 1 a 3 e 5 de docs/tasks.md; o 4 (regressão E e G) está em calculo-regressao.test.js; o 6 e o 7 são do gate e do run.sh.
const base6 = { period: "2027", categoryId: "casamento", modalityId: "casamento-completo", menuId: "menu-01", adults: 60, childrenHalf: 0, childrenFree: 0 };
function quote6(patch) { Object.assign(state, base6, patch || {}); return computeQuote(); }

// Critério 1: os quatro casos da tabela de docs/tasks.md (valores conferidos pelo Theo no jsc).
test("H6.1a 50 adultos + 1 bebê + 1 criança 6–10: 52 convidados, 0 garçons extras, total R$ 8.045", () => {
  const q = quote6({ adults: 50, childrenHalf: 1, childrenFree: 1 });
  eq(q.totalGuests, 52, "convidados");
  eq(q.extraWaitersCount, 0, "garçons extras");
  eq(q.extraWaitersSubtotal, 0, "subtotal garçons");
  eq(q.totalEstimated, 8045, "total");
});

test("H6.1b 51 adultos: 1 garçom extra, subtotal R$ 150, total R$ 8.240", () => {
  const q = quote6({ adults: 51 });
  eq(q.extraWaitersCount, 1, "garçons extras");
  eq(q.extraWaitersSubtotal, 150, "subtotal garçons");
  eq(q.totalEstimated, 8240, "total");
});

test("H6.1c 70 adultos + 30 crianças 6–10: 100 convidados, 1 garçom extra, total R$ 10.950", () => {
  const q = quote6({ adults: 70, childrenHalf: 30 });
  eq(q.totalGuests, 100, "convidados");
  eq(q.extraWaitersCount, 1, "garçons extras");
  eq(q.totalEstimated, 10950, "total");
});

test("H6.1d 50 adultos + 20 bebês: 70 convidados, 0 garçons extras, total R$ 8.000", () => {
  const q = quote6({ adults: 50, childrenFree: 20 });
  eq(q.totalGuests, 70, "convidados");
  eq(q.extraWaitersCount, 0, "garçons extras");
  eq(q.totalEstimated, 8000, "total");
});

// Critério 2: etapa 5 e texto do WhatsApp sem garçom extra quando há só 50 adultos.
test("H6.2 50 adultos + 1 bebê + 1 criança: etapa 5 diz 'Não necessário (2 inclusos)' e o WhatsApp não tem 'Garçons extras'", () => {
  quote6({ adults: 50, childrenHalf: 1, childrenFree: 1 });
  state.step = 5;
  render();
  ok(__html().includes("Não necessário (2 inclusos)"), "etapa 5 sem 'Não necessário (2 inclusos)'");
  ok(!buildWhatsAppText("quote").includes("Garçons extras"), "WhatsApp traz 'Garçons extras'");
});

// Critério 3: 51 adultos → aviso da etapa 2 usa "adultos".
test("H6.3 51 adultos, etapa 2: aviso mostra '+1 para 51 adultos'", () => {
  quote6({ adults: 51 });
  state.step = 2;
  render();
  ok(__html().includes("+1 para 51 adultos"), "aviso sem '+1 para 51 adultos'");
});

// Critério 5: textos de garçom não falam mais em convidados ou pessoas.
test("H6.5 'acima de 50 convidados' e 'acima de 50 pessoas' saem do HTML e da configuração", () => {
  const texto = JSON.stringify(VENUE_CONFIG) + __STATIC_HTML;
  ok(!/acima de 50 convidados/i.test(texto), "ainda existe 'acima de 50 convidados'");
  ok(!/acima de 50 pessoas/i.test(texto), "ainda existe 'acima de 50 pessoas'");
});

// Critério 6: locação, desconto, buffet e sinal não mudam; 61 adultos segue mais barato que 60 (P1).
test("H6.6 61 adultos continua mais barato que 60 e o sinal segue só sobre a locação", () => {
  const q60 = quote6({ adults: 60 });
  const q61 = quote6({ adults: 61 });
  ok(q61.totalEstimated < q60.totalEstimated, "61 não ficou mais barato que 60");
  eq(q61.depositAmount, 997.5, "sinal de 61 adultos");
  eq(q61.finalRental, 3325, "locação de 61 adultos");
});
