// H2 · Travar acima de 120 pessoas (docs/tasks.md, H2; spec R2 e seção 3).
// Critérios 1 a 5 de docs/tasks.md; o 6 é conferência no navegador (Quinn).
function estadoComConvidados(adultos, criancasAteCinco) {
  state.step = 2;
  state.adults = adultos;
  state.childrenHalf = 0;
  state.childrenFree = criancasAteCinco;
  render();
}

test("H2.1 125 pessoas na etapa 2: abas 3, 4 e 5 desabilitadas; 1 e 2 não", () => {
  estadoComConvidados(100, 25);
  const abas = __tabs();
  eq(abas.length, 5, "número de abas");
  eq(abas[0].disabled, false, "aba 1");
  eq(abas[1].disabled, false, "aba 2");
  [2, 3, 4].forEach(i => {
    eq(abas[i].disabled, true, "aba " + (i + 1) + " disabled");
    eq(abas[i].getAttribute("aria-disabled"), "true", "aba " + (i + 1) + " aria-disabled");
  });
});

test("H2.2 125 pessoas: clique na aba 5 ignorando disabled mantém etapa 2", () => {
  estadoComConvidados(100, 25);
  __tabs()[4].__fire("click");
  eq(state.step, 2, "etapa após o clique forçado");
});

test("H2.2b 125 pessoas: clique real (respeitando disabled) na aba 5 não muda nada", () => {
  estadoComConvidados(100, 25);
  eq(__tabs()[4].__click(), false, "__click devolveu que foi bloqueado");
  eq(state.step, 2, "etapa");
});

test("H2.3 125 pessoas com state.step = 5 e render(): volta para 2 e sem wa.me", () => {
  estadoComConvidados(100, 25);
  state.step = 5;
  render();
  eq(state.step, 2, "etapa normalizada");
  ok(!__html().includes("wa.me"), "wa.me apareceu na página");
});

test("H2.3b 125 pessoas: botão do rodapé e barra fixa não avançam", () => {
  estadoComConvidados(100, 25);
  __el("btn-next") && __el("btn-next").__fire("click");
  __el("sticky-next") && __el("sticky-next").__fire("click");
  eq(state.step, 2, "etapa depois de clicar nos botões de avançar");
});

test("H2.4 121 pessoas: bloqueado igual ao 3", () => {
  estadoComConvidados(100, 21);
  eq(__tabs()[4].disabled, true, "aba 5 com 121");
  __tabs()[4].__fire("click");
  eq(state.step, 2, "etapa com 121");
});

test("H2.4b 120 pessoas: aba 5 habilitada, clique leva à etapa 5 com wa.me (orçamento e visita)", () => {
  estadoComConvidados(100, 20);
  eq(__tabs()[4].disabled, false, "aba 5 com 120");
  eq(__tabs()[4].__click(), true, "clique aceito");
  eq(state.step, 5, "etapa após o clique");
  const html = __html();
  ok(html.includes("wa.me"), "sem wa.me com 120 pessoas");
});

test("H2.5 125 → 120 reabilita as abas no render seguinte", () => {
  estadoComConvidados(100, 25);
  eq(__tabs()[4].disabled, true, "antes: aba 5 com 125");
  state.childrenFree = 20;
  render();
  eq(__tabs()[4].disabled, false, "depois: aba 5 com 120");
  eq(__tabs()[4].__click(), true, "clique com 120");
  eq(state.step, 5, "etapa");
});

test("H2.5b 120 → 125 pelo '+' de convidados: a etapa 5 é desfeita no render seguinte", () => {
  estadoComConvidados(100, 20);
  __tabs()[4].__click();
  eq(state.step, 5, "precondição: etapa 5");
  state.childrenFree = 25;
  render();
  eq(state.step, 2, "etapa normalizada");
  ok(!__html().includes("wa.me"), "wa.me ficou na página");
});

test("H2.6 texto da barra fixa usa rules.maxGuests (não o número fixo 120)", () => {
  const original = VENUE_CONFIG.rules.maxGuests;
  try {
    VENUE_CONFIG.rules.maxGuests = 80;
    estadoComConvidados(85, 0);
    ok(__el("mobile-sticky-bar").innerHTML.includes("Acima de 80 conv."), "barra fixa não usou maxGuests");
  } finally {
    VENUE_CONFIG.rules.maxGuests = original;
  }
});
