// H7 · Tabela 2027 só para 2027 (docs/tasks.md, H7; spec R7, seção 3 e ADR-9).
// Critérios 1 a 7 de docs/tasks.md; o 8 é o gate da Quinn no navegador; o 9 é o run.sh.
const relogioH7Real = relogio.hoje;
function fixarHoje7(iso) { relogio.hoje = () => iso; }
function escolherData7(iso) {
  state.step = 1;
  render();
  __el("input-date").__fire("change", { target: { value: iso } });
}
function htmlEtapa7() { return __el("step-container").innerHTML; }
function linkWhatsApp7() {
  const m = htmlEtapa7().match(/href="(https:\/\/wa\.me\/[^"]*)"/);
  return m ? decodeURIComponent(m[1]) : "";
}
function preparar7(hoje) {
  fixarHoje7(hoje);
  state.categoryId = "casamento";
  state.modalityId = "casamento-completo";
  state.period = "2027";
}

test("H7.1 hoje 2026-12-14: dataMaxima() é 2027-12-31 e o campo tem max igual", () => {
  fixarHoje7("2026-12-14");
  eq(dataMaxima(), "2027-12-31", "dataMaxima");
  state.step = 1;
  render();
  eq(__el("input-date").getAttribute("max"), "2027-12-31", "max do campo");
});

test("H7.2 data 2027-12-31 é aceita: período 2027, dateError vazio", () => {
  fixarHoje7("2026-12-14");
  escolherData7("2027-12-31");
  eq(state.period, "2027", "período");
  eq(state.dateError, "", "dateError");
  eq(state.eventDate, "2027-12-31", "eventDate");
});

test("H7.3 data 2028-01-01 é recusada sem calcular: período e modalidade iguais; aviso com valores até 31/12/2027 e link com 01/01/2028", () => {
  preparar7("2026-12-14");
  const modalidadeAntes = state.modalityId;
  escolherData7("2028-01-01");
  eq(state.eventDate, "", "eventDate");
  eq(state.dateError, "sem-tabela", "dateError");
  eq(state.period, "2027", "período");
  eq(state.modalityId, modalidadeAntes, "modalityId");
  const html = htmlEtapa7();
  ok(html.includes("valores até 31/12/2027"), "aviso sem 'valores até 31/12/2027'");
  ok(html.includes('role="alert"'), "aviso sem role=alert");
  ok(linkWhatsApp7().includes("01/01/2028"), "link sem 01/01/2028: " + linkWhatsApp7());
});

test("H7.4 depois de 2028-01-01, escolher 2027-06-12 aceita e limpa aviso, link e dataSemTabela", () => {
  preparar7("2026-12-14");
  escolherData7("2028-01-01");
  escolherData7("2027-06-12");
  eq(state.dateError, "", "dateError");
  eq(state.dataSemTabela || "", "", "dataSemTabela");
  eq(state.period, "2027", "período");
  ok(!htmlEtapa7().includes("Ainda não temos tabela"), "aviso ainda aparece");
  ok(!htmlEtapa7().includes("wa.me"), "link ainda aparece");
});

test("H7.4b marcar 'Ainda estou definindo a data' depois do aviso zera dateError e dataSemTabela", () => {
  preparar7("2026-12-14");
  escolherData7("2028-01-01");
  __el("chk-date-undef").__fire("change", { target: { checked: true } });
  eq(state.dateError, "", "dateError");
  eq(state.dataSemTabela || "", "", "dataSemTabela");
});

test("H7.5 data passada 2026-12-13 segue com dateError 'passado' e a mensagem de H3", () => {
  preparar7("2026-12-14");
  escolherData7("2026-12-13");
  eq(state.dateError, "passado", "dateError");
  ok(htmlEtapa7().includes("Escolha uma data a partir de hoje."), "mensagem de passado sumiu");
});

test("H7.6 hoje 2028-01-02, sem tabela vigente: render na etapa 1 não quebra, mostra 'em atualização' e não calcula", () => {
  preparar7("2028-01-02");
  eq(dataMaxima(), "", "dataMaxima");
  state.step = 1;
  render();
  ok(htmlEtapa7().includes("Tabela de preços em atualização"), "sem aviso de tabela em atualização");
  ok(!htmlEtapa7().includes('max="'), "campo com max vazio");
  eq(podeIrParaEtapa(2), false, "podeIrParaEtapa(2)");
  state.step = 5;
  render();
  eq(state.step, 1, "step depois de render com step 5");
  ok(!__html().includes("Total Estimado"), "resumo com total mesmo sem tabela");
});

test("H7.7 hoje 2027-01-01: 2026 sai, 2027 fica, dataMaxima 2027-12-31 e resumo cita só a Tabela 2027", () => {
  preparar7("2027-01-01");
  eq(dataMaxima(), "2027-12-31", "dataMaxima");
  state.step = 5;
  render();
  ok(__html().includes("Valores oficiais atualizados (Tabela Oficial 2027)."), "texto de validade");
});

test("H7.9 periodoDaData devolve null quando nenhum período cobre a data", () => {
  fixarHoje7("2026-12-14");
  eq(periodoDaData("2028-01-01"), null, "2028");
  eq(periodoDaData("2027-12-31"), "2027", "último dia da tabela");
});

relogio.hoje = relogioH7Real;
