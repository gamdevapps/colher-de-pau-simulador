// Conversa · fluxo de perguntas da conversa.html (roda em cima dela, não do index.html).
// Os cliques reais ficam no e2e (tests/e2e/conversa-fluxo.js); aqui chamamos `acao`, que é o que os botões chamam.
const HOJE = "2027-03-10";
function zera(patch) {
  __reset();
  Object.assign(state, { period: "2027", categoryId: "casamento", modalityId: "casamento-completo", adults: 50, childrenHalf: 0, childrenFree: 0, menuId: "menu-01", selectedDrinks: [], clientName: "", eventDate: "", dateUndefined: false, dateError: "", dataSemTabela: "" }, patch || {});
  Object.assign(ui, { intro: false, etapa: "tipo", tipoOk: false, menuOk: false, sabado: null, carregando: false, folha: false });
  relogio.hoje = () => HOJE;
}
const tela = () => __el("palco").innerHTML;

test("C1 começa na apresentação, que tem botão de pular", () => {
  ok(__STATIC_HTML.includes('id="pular"'), "sem botão de pular");
  ok(__STATIC_HTML.includes("Pular apresentação"), "texto do botão");
  ok(CONVERSA.apresentacao.length >= 5, "apresentação curta demais");
  ok(CONVERSA.apresentacao[CONVERSA.apresentacao.length - 1].ultima, "última tela marcada");
});

test("C2 toda foto da configuração existe em CONVERSA.fotos", () => {
  CONVERSA.apresentacao.forEach(s => ok(CONVERSA.fotos[s.foto], "foto sem arquivo: " + s.foto));
  Object.keys(CONVERSA.fotoPorEtapa).forEach(e => ok(CONVERSA.fotos[CONVERSA.fotoPorEtapa[e]], "etapa sem foto: " + e));
});

test("C3 não mostra R$ nas perguntas (preço só na proposta)", () => {
  zera();
  ["tipo", "data", "convidados", "menu"].forEach(e => { ui.etapa = e; ui.tipoOk = true; render(); ok(!/R\$/.test(tela()), "R$ na etapa " + e); });
  ui.etapa = "menu"; ui.menuOk = true; render();
  ui.etapa = "molho"; render(); ok(!/R\$/.test(tela()), "R$ no molho");
  ui.etapa = "nome"; render(); ok(!/R\$/.test(tela()), "R$ no nome");
});

test("C4 escolher o tipo avança; formatura ganha a pergunta de formato", () => {
  zera();
  acao("tipo", "casamento");
  eq(ui.etapa, "data");
  zera();
  acao("tipo", "formatura");
  eq(ui.etapa, "formato");
  acao("formato", "formatura-completo");
  eq(state.modalityId, "formatura-completo");
  eq(ui.etapa, "data");
});

test("C5 data de sábado escolhe a modalidade de sábado; data passada e sem tabela são recusadas", () => {
  zera();
  acao("tipo", "mini-wedding");
  acao("data", "2027-04-10"); // sábado
  eq(state.modalityId, "mini-sabado");
  ok(podeAvancar());
  acao("data", "2027-04-11"); // domingo
  eq(state.modalityId, "mini-semana-dom");
  acao("data", "2027-03-01");
  eq(state.dateError, "passado"); ok(!podeAvancar(), "avançou com data passada");
  acao("data", "2028-02-02");
  eq(state.dateError, "sem-tabela"); ok(!podeAvancar(), "avançou sem tabela");
  ok(tela().includes("Consultar pelo WhatsApp"), "sem link de consulta");
});

test("C6 'ainda estou definindo' usa a tabela 2027 e pergunta sábado quando importa", () => {
  zera();
  acao("tipo", "confra-social");
  acao("indefinida", true);
  eq(state.period, "2027");
  ok(!podeAvancar(), "deveria pedir sábado ou outro dia");
  acao("sabado", "1");
  eq(state.modalityId, "confra-sabado"); ok(podeAvancar());
  acao("sabado", "0");
  eq(state.modalityId, "confra-semana");
  zera();
  acao("tipo", "casamento");
  acao("indefinida", true);
  ok(podeAvancar(), "casamento não precisa de sábado");
});

test("C7 convidados: mínimo 1 adulto, teto de 120 no total e medidor de desconto", () => {
  zera({ adults: 1 });
  ui.etapa = "convidados"; ui.tipoOk = true;
  acao("menos", "adults"); eq(state.adults, 1);
  state.adults = 118; state.childrenHalf = 2;
  acao("mais", "adults"); eq(state.adults, 118, "passou de 120");
  render();
  ok(tela().includes("comporta até 120"), "sem aviso de lotação");
  zera({ adults: 55 });
  ui.etapa = "convidados"; render();
  ok(/Com mais <b>6 pessoas<\/b>/.test(tela()), "medidor: faltam 6 para 5% em 61 buffets");
});

test("C8 molho da massa só aparece com menu que tem massa e vai para o WhatsApp", () => {
  zera();
  ui.etapa = "menu"; ui.tipoOk = true;
  ok(!etapas().includes("molho"), "molho antes de escolher menu");
  acao("menu", "menu-02");
  eq(ui.etapa, "molho");
  ok(tela().includes("Molho pomodoro") && tela().includes("Molho branco"), "faltam as opções de molho");
  acao("molho", "Molho branco");
  eq(state.pastaSauce, "Molho branco");
  eq(ui.etapa, "bebidas");
  ok(buildWhatsAppText("quote").includes("Molho branco"), "molho fora do WhatsApp");
  zera();
  ui.etapa = "menu"; ui.tipoOk = true;
  acao("menu", "somente-locacao");
  eq(ui.etapa, "bebidas", "só locação não pergunta molho");
});

test("C9 bebidas: marcar, todas, sem álcool, limpar", () => {
  zera();
  acao("bebida", "agua"); acao("bebida", "suco");
  eq(state.selectedDrinks.join(), "agua,suco");
  acao("bebida", "agua"); eq(state.selectedDrinks.join(), "suco");
  acao("bebidas-todas"); eq(state.selectedDrinks.length, VENUE_CONFIG.drinks.length);
  acao("bebidas-sem-alcool"); ok(state.selectedDrinks.every(id => !VENUE_CONFIG.drinks.find(d => d.id === id).alcoholic));
  acao("bebidas-limpar"); eq(state.selectedDrinks.length, 0);
});

test("C10 proposta: total igual ao cálculo, economia, detalhes e links do WhatsApp", () => {
  zera({ adults: 70, clientName: "Ana" });
  Object.assign(ui, { tipoOk: true, menuOk: true, etapa: "proposta" });
  acao("data", "2027-06-12");
  state.clientName = "Ana";
  render();
  const q = computeQuote();
  ok(tela().includes(brl(q.totalEstimated)), "total não aparece");
  ok(q.appliedDiscount, "esperava desconto com 70 buffets");
  ok(tela().includes("Você economizou " + brl(q.discountAmount)), "economia ausente");
  ok(tela().includes('data-evento="whatsapp-orcamento"') && tela().includes('data-evento="whatsapp-visita"'), "links de WhatsApp");
  ok(tela().includes("Ana, a sua proposta"), "nome na proposta");
  acao("detalhes");
  ok(tela().includes("Como chegamos nesse valor") && tela().includes("Molho pomodoro"), "detalhes");
  acao("fechar");
  ok(!tela().includes("Como chegamos nesse valor"), "detalhes não fecharam");
});

test("C11 nome com HTML é escapado na tela", () => {
  zera();
  Object.assign(ui, { tipoOk: true, menuOk: true, etapa: "nome" });
  acao("nome", '<img src=x onerror=alert(1)>');
  render();
  ok(!tela().includes("<img src=x"), "nome entrou como HTML");
  ui.etapa = "proposta"; render();
  ok(!tela().includes("<img src=x"), "nome entrou como HTML na proposta");
});

test("C12 só dispara os eventos do Umami que já existem", () => {
  const permitidos = ["simulador-abriu", "simulador-configurou", "etapa-2", "etapa-3", "etapa-4", "simulador-resumo", "copiar-resumo", "whatsapp-orcamento", "whatsapp-visita", "data-sem-tabela"];
  eq(analytics.eventos.join(), permitidos.join());
  const usados = (__APP_SOURCE.match(/registrar\("([a-z0-9-]+)"\)/g) || []).map(s => s.slice(11, -2));
  usados.forEach(e => ok(permitidos.includes(e), "evento novo: " + e));
});

test("C13 voltar não passa da primeira pergunta e a proposta volta para o nome", () => {
  zera();
  acao("voltar"); eq(ui.etapa, "tipo");
  Object.assign(ui, { tipoOk: true, menuOk: true, etapa: "proposta" });
  acao("voltar"); eq(ui.etapa, "nome");
});

test("C14 rolha tem tela própria (bebidas cabe sem rolagem) e vai para o WhatsApp", () => {
  zera();
  Object.assign(ui, { tipoOk: true, menuOk: true, etapa: "bebidas" });
  ok(!tela().includes("rolha") && !tela().includes("checkbox"), "rolha ainda na tela de bebidas");
  acao("avancar");
  eq(ui.etapa, "rolha");
  acao("rolha-garrafa"); acao("rolha-chopp");
  ok(state.corkageBottles && state.corkageChopp);
  ok(buildWhatsAppText("quote").includes("rolha R$ 30/un"), "rolha fora do WhatsApp");
  acao("avancar");
  eq(ui.etapa, "nome");
});
