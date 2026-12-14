// H8 · Música sem limite de horário, só dentro do salão (docs/tasks.md, H8; spec R8).
// Critérios 1 e 2 de docs/tasks.md; o 3 (diff de uma linha) é conferido no git diff; o 4 é o run.sh.
test("H8.1 nem a configuração nem o HTML estático citam limite de horário da música", () => {
  const texto = JSON.stringify(VENUE_CONFIG) + __STATIC_HTML;
  ok(!texto.includes("02h00"), "ainda existe '02h00'");
  ok(!texto.includes("02:00"), "ainda existe '02:00'");
  ok(!texto.includes("até 02"), "ainda existe 'até 02'");
});

test("H8.2 a legenda da galeria diz que a música fica sempre dentro do salão", () => {
  ok(JSON.stringify(VENUE_CONFIG).includes("música sempre dentro do salão"), "legenda sem 'música sempre dentro do salão'");
});
