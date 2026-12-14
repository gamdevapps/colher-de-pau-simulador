// H5 · Motivo do bloqueio nas abas desabilitadas (docs/tasks.md, H5; spec ADR-7).
// Critérios 1 e 2 de docs/tasks.md; o 3 (sem mudança de CSS nem de texto visível) é conferido no git diff; o 4 é o run.sh.
// Obs.: o registry do stub não apaga ids que saíram do HTML, então para "não existe" olho o innerHTML atual.
function estadoComConvidados(adultos, criancasAteCinco) {
  state.step = 2;
  state.adults = adultos;
  state.childrenHalf = 0;
  state.childrenFree = criancasAteCinco;
  render();
}

function htmlAtual() {
  return ["stepper", "step-container", "mobile-sticky-bar"]
    .map(id => (document.getElementById(id) || { innerHTML: "" }).innerHTML)
    .join("\n");
}

test("H5.1 125 pessoas, etapa 2: abas 3 a 5 têm title com rules.maxGuests e aria-describedby=aviso-lotacao", () => {
  estadoComConvidados(100, 25);
  const abas = __tabs();
  [2, 3, 4].forEach(i => {
    const titulo = abas[i].getAttribute("title");
    ok(titulo, "aba " + (i + 1) + " sem title");
    ok(titulo.includes("Acima de " + VENUE_CONFIG.rules.maxGuests + " pessoas"), "aba " + (i + 1) + " title sem o limite: " + titulo);
    eq(abas[i].getAttribute("aria-describedby"), "aviso-lotacao", "aba " + (i + 1) + " aria-describedby");
  });
});

test("H5.1b 125 pessoas, etapa 2: existe #aviso-lotacao na página (o aviso de capacidade)", () => {
  estadoComConvidados(100, 25);
  ok(htmlAtual().includes('id="aviso-lotacao"'), "id aviso-lotacao ausente");
  ok(__el("aviso-lotacao") !== null, "getElementById não achou aviso-lotacao");
  ok(htmlAtual().includes("Capacidade máxima excedida"), "aviso de capacidade sumiu");
});

test("H5.2 120 pessoas: nenhuma aba tem aria-describedby nem title de lotação; #aviso-lotacao não existe", () => {
  estadoComConvidados(100, 20);
  __tabs().forEach((aba, i) => {
    eq(aba.getAttribute("aria-describedby"), null, "aba " + (i + 1) + " aria-describedby");
    eq(aba.getAttribute("title"), null, "aba " + (i + 1) + " title");
  });
  ok(!htmlAtual().includes('id="aviso-lotacao"'), "id aviso-lotacao apareceu com 120");
  ok(!htmlAtual().includes('aria-describedby="aviso-lotacao"'), "aria-describedby apontando para aviso com 120");
});
