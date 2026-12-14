// H5b · Ressalvas do gate H4/H5 (docs/tasks.md, seção H5b).
// Critério 1: 125 pessoas na etapa 1 — abas 3 a 5 com disabled e title, sem aria-describedby, e nenhum aria-describedby aponta para id inexistente.
// Critério 2: 125 pessoas na etapa 2 — abas 3 a 5 com aria-describedby="aviso-lotacao" e #aviso-lotacao existe (igual ao H5).
// Critério 3: modalidadePelaData devolve null para data inválida (spec §3).
function estadoComConvidadosNaEtapa(etapa, adultos, criancasAteCinco) {
  state.step = etapa;
  state.adults = adultos;
  state.childrenHalf = 0;
  state.childrenFree = criancasAteCinco;
  render();
}

function htmlAtualH5b() {
  return ["stepper", "step-container", "mobile-sticky-bar"]
    .map(id => (document.getElementById(id) || { innerHTML: "" }).innerHTML)
    .join("\n");
}

test("H5b.1 125 pessoas, etapa 1: abas 3 a 5 com disabled e title, sem aria-describedby", () => {
  estadoComConvidadosNaEtapa(1, 100, 25);
  const abas = __tabs();
  [2, 3, 4].forEach(i => {
    const aba = abas[i];
    ok(aba.getAttribute("disabled") !== null, "aba " + (i + 1) + " sem disabled");
    ok((aba.getAttribute("title") || "").includes("Acima de " + VENUE_CONFIG.rules.maxGuests + " pessoas"), "aba " + (i + 1) + " sem title com o limite");
    eq(aba.getAttribute("aria-describedby"), null, "aba " + (i + 1) + " aria-describedby na etapa 1");
  });
});

test("H5b.1b 125 pessoas, etapa 1: nenhum aria-describedby da página aponta para id inexistente", () => {
  estadoComConvidadosNaEtapa(1, 100, 25);
  const html = htmlAtualH5b();
  ok(!html.includes('aria-describedby="aviso-lotacao"'), "aria-describedby aviso-lotacao pendurado na etapa 1");
  ok(!html.includes('id="aviso-lotacao"'), "aviso-lotacao apareceu na etapa 1");
});

test("H5b.2 125 pessoas, etapa 2: abas 3 a 5 com aria-describedby=aviso-lotacao e #aviso-lotacao existe", () => {
  estadoComConvidadosNaEtapa(2, 100, 25);
  const abas = __tabs();
  [2, 3, 4].forEach(i => {
    eq(abas[i].getAttribute("aria-describedby"), "aviso-lotacao", "aba " + (i + 1) + " aria-describedby");
  });
  ok(__el("aviso-lotacao") !== null, "#aviso-lotacao não existe na etapa 2");
});

test("H5b.2b 120 pessoas, etapa 2: nenhuma aba com aria-describedby nem title de lotação", () => {
  estadoComConvidadosNaEtapa(2, 100, 20);
  __tabs().forEach((aba, i) => {
    eq(aba.getAttribute("aria-describedby"), null, "aba " + (i + 1) + " aria-describedby");
    eq(aba.getAttribute("title"), null, "aba " + (i + 1) + " title");
  });
});

test("H5b.3 modalidadePelaData: data inválida devolve null (2027-02-30, 2027-13-01, abc, vazio)", () => {
  eq(modalidadePelaData("confra-social", "2027-02-30"), null, "2027-02-30");
  eq(modalidadePelaData("confra-social", "2027-13-01"), null, "2027-13-01");
  eq(modalidadePelaData("confra-social", "abc"), null, "abc");
  eq(modalidadePelaData("confra-social", ""), null, "vazio");
  eq(modalidadePelaData("mini-wedding", "2027-02-30"), null, "mini 2027-02-30");
});

test("H5b.3b modalidadePelaData: datas válidas continuam certas (2027-01-16 sábado; 2028-02-29 terça)", () => {
  eq(modalidadePelaData("confra-social", "2027-01-16"), "confra-sabado", "2027-01-16");
  eq(modalidadePelaData("confra-social", "2028-02-29"), "confra-semana", "2028-02-29");
});
