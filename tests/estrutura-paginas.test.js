// Estrutura · o cálculo existe num lugar só (nucleo.js). index.html (conversa) e completo.html só o carregam.
["__INDEX_HTML", "__COMPLETO_HTML"].forEach(chave => {
  const nome = chave === "__INDEX_HTML" ? "index.html" : "completo.html";
  test("E1 " + nome + " carrega nucleo.js e não tem cópia do cálculo", () => {
    const html = globalThis[chave];
    ok(html.includes('<script src="nucleo.js"></script>'), "não carrega nucleo.js");
    ["const VENUE_CONFIG", "function computeQuote", "function buildWhatsAppText", "const analytics"].forEach(t => ok(!html.includes(t), nome + " tem cópia de: " + t));
  });
});
test("E2 nucleo.js tem as regras e os 10 eventos do Umami", () => {
  ["const VENUE_CONFIG", "function computeQuote", "function buildWhatsAppText", "const analytics"].forEach(t => ok(__NUCLEO_JS.includes(t), "falta " + t));
  eq(analytics.eventos.length, 10);
});
test("E3 a página principal é a conversa e a versão completa continua acessível", () => {
  ok(__INDEX_HTML.includes('id="pular"'), "index.html sem apresentação");
  ok(__INDEX_HTML.includes('href="completo.html"'), "sem link para a versão completa");
  ok(__COMPLETO_HTML.includes('id="step-container"'), "completo.html sem as etapas");
});
