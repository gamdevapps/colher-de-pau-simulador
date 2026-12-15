// M1 · Medir o funil com Umami (docs/spec.md seção 5; docs/tasks.md, M1).
const EVENTOS = ["simulador-abriu", "simulador-configurou", "etapa-2", "etapa-3", "etapa-4", "simulador-resumo", "copiar-resumo", "whatsapp-orcamento", "whatsapp-visita", "data-sem-tabela"];
function novoTracker() {
  const chamadas = [];
  window.umami = { track: function () { chamadas.push(Array.prototype.slice.call(arguments)); } };
  return chamadas;
}
function limpa() { delete window.umami; analytics.reiniciar(); __scriptsAnexados.length = 0; }

test("M1.1 sem configuração: nenhum script, registrar é no-op e o orçamento segue", () => {
  limpa();
  const guardada = analytics.config;
  analytics.config = null;
  analytics.iniciar();
  eq(__scriptsAnexados.length, 0, "scripts anexados");
  const c = novoTracker();
  registrar("simulador-abriu");
  eq(c.length, 0, "track chamado sem configuração");
  ok(computeQuote().totalEstimated > 0, "orçamento quebrou");
  analytics.config = guardada;
  limpa();
});

test("M1.2 configurado: um único script, defer, sem rastreio automático, com o website ID", () => {
  limpa();
  analytics.iniciar();
  eq(__scriptsAnexados.length, 1);
  const s = __scriptsAnexados[0];
  eq(s.getAttribute("src"), "https://cloud.umami.is/script.js");
  eq(s.getAttribute("data-website-id"), "0996d61c-ed09-4ad3-869f-5e5193676f05");
  eq(s.getAttribute("data-auto-track"), "false");
  eq(s.getAttribute("data-do-not-track"), "true");
  eq(s.getAttribute("data-exclude-search"), "true");
  eq(s.getAttribute("data-exclude-hash"), "true");
  eq(s.getAttribute("data-domains"), "colher-de-pau-simulador.netlify.app");
  ok(s.defer === true || s.getAttribute("defer") !== null, "sem defer");
  limpa();
});

test("M1.3 só aceita os 10 nomes da lista; cada um é enviado uma vez, sem propriedades", () => {
  limpa();
  analytics.iniciar();
  const c = novoTracker();
  __scriptsAnexados[0].onload();
  registrar("qualquer-coisa");
  registrar("nome do cliente");
  eq(c.length, 0, "nome fora da lista foi enviado");
  EVENTOS.forEach(e => { registrar(e); registrar(e); });
  eq(c.length, 10, "esperava 10 envios");
  c.forEach((args, i) => { eq(args.length, 1, "payload com propriedades"); eq(args[0], EVENTOS[i]); });
  limpa();
});

test("M1.4 evento pedido antes do tracker carregar espera o onload e sai uma vez", () => {
  limpa();
  analytics.iniciar();
  registrar("simulador-abriu");
  const c = novoTracker();
  eq(c.length, 0, "enviou antes de carregar");
  __scriptsAnexados[0].onload();
  eq(c.length, 1);
  eq(c[0][0], "simulador-abriu");
  limpa();
});

test("M1.5 tracker bloqueado (onerror) não quebra nada e não envia depois", () => {
  limpa();
  analytics.iniciar();
  registrar("simulador-abriu");
  __scriptsAnexados[0].onerror();
  const c = novoTracker();
  registrar("simulador-resumo");
  eq(c.length, 0);
  ok(computeQuote().totalEstimated > 0);
  limpa();
});

test("M1.6 tracker que lança erro não impede o fluxo", () => {
  limpa();
  analytics.iniciar();
  window.umami = { track() { throw new Error("boom"); } };
  __scriptsAnexados[0].onload();
  registrar("copiar-resumo");
  limpa();
});

test("M1.7 configurou: só com data escolhida ou 'ainda estou definindo'; abriu no carregamento", () => {
  limpa();
  analytics.iniciar();
  const c = novoTracker();
  __scriptsAnexados[0].onload();
  __reset();
  render();
  eq(c.length, 0, "configurou sem data");
  state.dateUndefined = true;
  render();
  eq(c.map(a => a[0]).join(), "simulador-configurou");
  render();
  eq(c.length, 1, "repetiu");
  limpa();
});

test("M1.8 resumo ao entrar na etapa 5; WhatsApp e copiar pelos botões", () => {
  limpa();
  analytics.iniciar();
  const c = novoTracker();
  __scriptsAnexados[0].onload();
  __reset({ step: 5, dateUndefined: true });
  render();
  const nomes = () => c.map(a => a[0]);
  ok(nomes().includes("simulador-resumo"), "sem resumo");
  const links = __el("step-container").__children;
  eq(links.length >= 2, true, "links de WhatsApp sem data-evento");
  links.forEach(l => l.__click());
  ok(nomes().includes("whatsapp-orcamento"), "sem whatsapp-orcamento");
  ok(nomes().includes("whatsapp-visita"), "sem whatsapp-visita");
});

test("M1.9 copiar-resumo só depois da cópia funcionar", () => {
  limpa();
  analytics.iniciar();
  const c = novoTracker();
  __scriptsAnexados[0].onload();
  const antes = navigator.clipboard.writeText;
  navigator.clipboard.writeText = () => Promise.reject(new Error("negado"));
  __reset({ step: 5, dateUndefined: true });
  render();
  __el("btn-copy-summary").__click();
  navigator.clipboard.writeText = antes;
  eq(c.filter(a => a[0] === "copiar-resumo").length, 0, "enviou com cópia falha");
  limpa();
});

test("M1.10 regra de storage: o código do app não usa localStorage, sessionStorage nem document.cookie", () => {
  const app = globalThis.__APP_SOURCE.split("test(\"M1.10")[0];
  ["localStorage", "sessionStorage", "document.cookie"].forEach(t => ok(app.indexOf(t) === -1, "usa " + t));
  // única chave tolerada na página é a do selo do Netlify (script da borda, fora do nosso código)
  ok(analytics.config.scriptUrl.indexOf("https://") === 0);
});

test("M1.11 rodapé traz o aviso de estatísticas sem cookies", () => {
  ok(__STATIC_HTML.includes("Usamos estatísticas de uso sem cookies para entender como o simulador é utilizado."), "aviso ausente");
});

test("M1.12 não há credencial: só URL do script e website ID públicos", () => {
  const cfg = JSON.stringify(analytics.config);
  ok(!/key|token|secret|senha/i.test(cfg), "campo suspeito na config");
});

test("M1.13 URL diferente da esperada ou ID inválido: zero requisição", () => {
  limpa();
  const g = analytics.config;
  analytics.config = { scriptUrl: "https://example.com/script.js", websiteId: g.websiteId };
  analytics.iniciar();
  analytics.config = { scriptUrl: g.scriptUrl, websiteId: "nao-e-uuid" };
  analytics.iniciar();
  eq(__scriptsAnexados.length, 0);
  analytics.config = g;
  limpa();
});

test("M1.14 etapas 2, 3 e 4: primeira entrada envia; ida e volta não repete", () => {
  limpa();
  analytics.iniciar();
  const c = novoTracker();
  __scriptsAnexados[0].onload();
  __reset({ step: 2, dateUndefined: true });
  render();
  state.step = 3; render();
  state.step = 4; render();
  state.step = 3; render();
  state.step = 2; render();
  state.step = 4; render();
  const nomes = c.map(a => a[0]);
  ["etapa-2", "etapa-3", "etapa-4"].forEach(e => eq(nomes.filter(n => n === e).length, 1, e));
  limpa();
});

test("M1.15 data-sem-tabela sai quando o aviso aparece, uma vez e sem a data", () => {
  limpa();
  analytics.iniciar();
  const c = novoTracker();
  __scriptsAnexados[0].onload();
  __reset({ step: 1 });
  state.dateError = "sem-tabela"; state.dataSemTabela = "2030-05-05";
  render(); render();
  const evs = c.filter(a => a[0] === "data-sem-tabela");
  eq(evs.length, 1);
  eq(evs[0].length, 1, "enviou propriedades");
  limpa();
});

test("M1.16 fila em memória guarda no máximo 20 eventos antes do tracker", () => {
  limpa();
  analytics.iniciar();
  EVENTOS.forEach(registrar);
  ok(analytics.fila.length <= 20);
  limpa();
});
