// H10 · O nome digitado volta ao campo da etapa 4 sem quebrar o HTML (self-XSS do campo nome, backlog da spec seção 2).
function renderEtapa4ComNome(nome) {
  state.step = 4;
  state.clientName = nome;
  render();
  return __el("step-container").innerHTML;
}

test("H10.1 aspas no nome não escapam do atributo value", () => {
  const html = renderEtapa4ComNome('Ana" onfocus="alert(1)');
  ok(!html.includes('onfocus="alert(1)'), "nome injetou atributo no input");
  ok(html.includes('value="Ana&quot; onfocus=&quot;alert(1)"'), "aspas não foram escapadas no value");
});

test("H10.2 sinais de menor e e-comercial no nome são escapados", () => {
  const html = renderEtapa4ComNome('<img src=x onerror=alert(1)> & cia');
  ok(!html.includes("<img src=x"), "tag do nome entrou no HTML");
  ok(html.includes("&lt;img src=x onerror=alert(1)&gt; &amp; cia"), "nome não foi escapado");
});

test("H10.3 nome comum continua igual e o WhatsApp leva o nome sem escape", () => {
  const html = renderEtapa4ComNome("Maria Clara");
  ok(html.includes('value="Maria Clara"'), "nome comum mudou");
  state.clientName = 'Ana "Nina" & Cia';
  ok(buildWhatsAppText("quote").includes('*Nome:* Ana "Nina" & Cia'), "WhatsApp não deveria receber o nome escapado em HTML");
});
