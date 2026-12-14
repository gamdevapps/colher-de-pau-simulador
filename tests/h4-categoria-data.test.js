// H4 · Trocar de categoria respeita a data já escolhida (docs/tasks.md, H4; spec ADR-6 e seção 3).
// Critérios 1 a 6 de docs/tasks.md; o 7 é conferência no navegador (Quinn); o 8 é o run.sh.
relogio.hoje = () => "2026-12-14";

// Guarda, por seletor, a lista do último querySelectorAll do step-container:
// são os mesmos objetos com os listeners que o app ligou no render.
function espiarStepContainer() {
  const sc = __el("step-container");
  if (sc.__espiado) return sc;
  const orig = sc.querySelectorAll.bind(sc);
  sc.querySelectorAll = function (sel) {
    const r = orig(sel);
    (this.__porSel = this.__porSel || {})[sel] = r;
    return r;
  };
  sc.__espiado = true;
  return sc;
}

function botoesDeCategoria() {
  return espiarStepContainer().__porSel["[data-cat]"] || [];
}

function clicarCategoria(id) {
  const btn = botoesDeCategoria().find(b => b.getAttribute("data-cat") === id);
  ok(btn, "botão da categoria " + id + " não está no render");
  btn.__click();
}

function etapa1(categoria, iso) {
  state.step = 1;
  state.categoryId = categoria;
  espiarStepContainer();
  render();
  if (iso !== undefined) __el("input-date").__fire("change", { target: { value: iso } });
}

test("H4.0 modalidadePelaData existe e devolve a regra da data (contrato da spec, seção 3)", () => {
  ok(typeof modalidadePelaData === "function", "modalidadePelaData não existe");
  eq(modalidadePelaData("confra-social", "2027-01-16"), "confra-sabado", "confra sábado");
  eq(modalidadePelaData("confra-social", "2027-01-18"), "confra-semana", "confra segunda");
  eq(modalidadePelaData("mini-wedding", "2027-01-16"), "mini-sabado", "mini sábado");
  eq(modalidadePelaData("mini-wedding", "2027-01-17"), "mini-semana-dom", "mini domingo");
  eq(modalidadePelaData("casamento", "2027-01-16"), null, "outra categoria");
  eq(modalidadePelaData("confra-social", ""), null, "data vazia");
  eq(modalidadePelaData("confra-social", "data-ruim"), null, "data inválida");
});

test("H4.1 casamento + sábado 2027-01-16, depois confra-social → confra-sabado e locação 2.250", () => {
  etapa1("casamento", "2027-01-16");
  clicarCategoria("confra-social");
  eq(state.modalityId, "confra-sabado", "modalidade");
  eq(computeQuote().baseRental, 2250, "locação base");
});

test("H4.2 casamento + segunda 2027-01-18, depois confra-social → confra-semana e locação 1.500", () => {
  etapa1("casamento", "2027-01-18");
  clicarCategoria("confra-social");
  eq(state.modalityId, "confra-semana", "modalidade");
  eq(computeQuote().baseRental, 1500, "locação base");
});

test("H4.3 sábado: mini-wedding → mini-sabado; casamento → casamento-completo; confra-social → confra-sabado", () => {
  etapa1("casamento", "2027-01-16");
  clicarCategoria("mini-wedding");
  eq(state.modalityId, "mini-sabado", "após mini-wedding");
  clicarCategoria("casamento");
  eq(state.modalityId, "casamento-completo", "após casamento");
  clicarCategoria("confra-social");
  eq(state.modalityId, "confra-sabado", "após confra-social");
});

test("H4.4 'Ainda estou definindo a data' marcado, com data digitada antes → confra-social dá confra-semana", () => {
  etapa1("casamento", "2027-01-16");
  __el("chk-date-undef").__fire("change", { target: { checked: true } });
  eq(state.dateUndefined, true, "flag de data indefinida");
  clicarCategoria("confra-social");
  eq(state.modalityId, "confra-semana", "modalidade");
});

test("H4.4b 'Ainda estou definindo a data' marcado, sem data → confra-social dá confra-semana", () => {
  etapa1("casamento");
  __el("chk-date-undef").__fire("change", { target: { checked: true } });
  clicarCategoria("confra-social");
  eq(state.modalityId, "confra-semana", "modalidade");
});

test("H4.5 data passada recusada (2026-12-13) e confra-social → confra-semana", () => {
  etapa1("casamento", "2026-12-13");
  eq(state.eventDate, "", "data passada não fica guardada");
  clicarCategoria("confra-social");
  eq(state.modalityId, "confra-semana", "modalidade");
});

test("H4.6 período 2026 (2026-12-21, segunda): confra-social não muda promo2026ModalityId", () => {
  etapa1("casamento", "2026-12-21");
  eq(state.period, "2026", "período");
  eq(state.promo2026ModalityId, "2026-semana", "promo após data");
  clicarCategoria("confra-social");
  eq(state.promo2026ModalityId, "2026-semana", "promo depois da categoria");
});

test("H4.6b escolha manual de modalidade (data-mod) continua valendo até trocar a categoria", () => {
  etapa1("casamento", "2027-01-16");
  const mod = espiarStepContainer().querySelectorAll("[data-mod]").find(b => b.getAttribute("data-mod") === "casamento-completo");
  ok(mod, "botão de modalidade casamento-completo não está no render");
  mod.__click();
  eq(state.modalityId, "casamento-completo", "escolha manual");
});
