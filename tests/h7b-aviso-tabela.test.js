// H7b · Aviso sem tabela visível e navegação bloqueada com motivo (docs/tasks.md).
function prepararSemTabela() {
  relogio.hoje = () => "2028-01-02";
  state.step = 1;
  render();
}

test("H7b.1 sem tabela vigente, aviso aparece no início do conteúdo", () => {
  prepararSemTabela();
  const conteudo = __el("step-container").innerHTML;
  const aviso = conteudo.indexOf('id="aviso-tabela-indisponivel"');
  const data = conteudo.indexOf('id="input-date"');
  ok(aviso >= 0 && aviso < data, "aviso precisa ficar antes do campo, visível no início do conteúdo sem rolar");
});

test("H7b.2 sem tabela vigente, os dois botões estão disabled e associados ao motivo", () => {
  prepararSemTabela();
  const btnDesktop = __el("btn-next");
  const btnMobile = __el("sticky-next");
  [btnDesktop, btnMobile].forEach((btn, i) => {
    ok(btn && btn.disabled, "botão " + i + " não está desabilitado");
    eq(btn.getAttribute("aria-disabled"), "true", "aria-disabled do botão " + i);
    eq(btn.getAttribute("aria-describedby"), "aviso-tabela-indisponivel", "motivo do botão " + i);
  });
});

test("H7b.3 aviso de data posterior aparece antes do campo de data", () => {
  relogio.hoje = () => "2026-12-14";
  state.step = 1;
  render();
  __el("input-date").__fire("change", { target: { value: "2028-01-01" } });
  const conteudo = __el("step-container").innerHTML;
  const aviso = conteudo.indexOf('id="aviso-data-sem-tabela"');
  const textoAviso = conteudo.indexOf("Ainda não temos tabela de preços para essa data");
  const data = conteudo.indexOf('id="input-date"');
  ok(aviso >= 0 && textoAviso > aviso && aviso < data, "aviso da data recusada precisa ter âncora própria antes do campo de data");
});

test("H7b.4 clique no botão desabilitado não avança e tabela vigente conserva navegação", () => {
  prepararSemTabela();
  __el("btn-next").__click();
  __el("sticky-next").__click();
  eq(state.step, 1, "etapa após clique sem tabela");

  relogio.hoje = () => "2026-12-14";
  state.dateError = "";
  render();
  ok(!__el("btn-next").disabled, "botão desktop desabilitado com tabela vigente");
  ok(!__el("sticky-next").disabled, "botão mobile desabilitado com tabela vigente");
  __el("btn-next").__click();
  eq(state.step, 2, "navegação com tabela vigente");
});
