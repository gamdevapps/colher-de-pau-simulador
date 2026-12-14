# PROGRESS · Simulador Colher de Pau

Fonte da verdade do andamento. Status: `todo`, `doing`, `review` (aguardando gate da Quinn), `done` (PASS da Quinn), `blocked`.

```json
{
  "projeto": "colher-de-pau-simulador",
  "spec": "docs/spec.md v0.4",
  "base": "e4b3115",
  "atualizado": "2026-12-14T10:36-03:00",
  "tarefas": [
    {
      "id": "S0",
      "titulo": "Setup da fábrica (AGENTS.md, spec, tasks, harness jsc, regressão)",
      "dono": "theo",
      "branch": "chore/setup-fabrica",
      "status": "done",
      "commit": null,
      "testes": "calculo-regressao 10/10"
    },
    {
      "id": "H1",
      "titulo": "Confraternização no sábado cobra sábado",
      "dono": "bia",
      "branch": "fix/H1-confra-sabado",
      "status": "review",
      "commit": "3741fcd",
      "gate": null,
      "testes": "RED: 1 falha (H1.1, modalidade veio confra-semana). GREEN: 6/6 nesta tarefa; calculo-regressao 10/10"
    },
    {
      "id": "H2",
      "titulo": "Travar acima de 120 pessoas",
      "dono": "bia",
      "branch": "fix/H2-trava-120",
      "status": "review",
      "commit": "ac40dc3",
      "gate": null,
      "testes": "RED: 9 de 10 falhas. GREEN: 10/10; calculo-regressao 10/10; H1 6/6"
    },
    {
      "id": "H3",
      "titulo": "Validade das tabelas e data mínima",
      "dono": "bia",
      "branch": "fix/H3-validade-tabelas",
      "status": "review",
      "commit": "4a2f6b9",
      "gate": null,
      "testes": "RED: arquivo falhou por ReferenceError (relogio ainda inexistente), sem teste por teste. GREEN: 9/9"
    },
    {
      "id": "H4",
      "titulo": "Trocar de categoria respeita a data já escolhida",
      "dono": "bia",
      "branch": "fix/H4-categoria-respeita-data",
      "status": "review",
      "commit": "d7323a0",
      "gate": null,
      "testes": "RED: H4.0 modalidadePelaData não existe; H4.1 veio confra-semana (esperado confra-sabado); H4.3 após mini-wedding veio mini-semana-dom. GREEN: 9/9 em H4; run.sh inteiro saiu 0 (regressão 10/10, H1 6/6, H2 10/10, H3 9/9, H4 9/9, H5 3/3)"
    },
    {
      "id": "H5",
      "titulo": "Motivo do bloqueio nas abas desabilitadas",
      "dono": "bia",
      "branch": "fix/H5-motivo-abas",
      "status": "review",
      "commit": "5fb81f0",
      "gate": null,
      "testes": "RED: H5.1 aba 3 sem title; H5.1b sem #aviso-lotacao. GREEN: 3/3 em H5; run.sh inteiro saiu 0. Sem alteração de CSS nem de texto visível (git diff)"
    },
    {
      "id": "S1",
      "titulo": "Spec v0.3: regras confirmadas pelo Gustavo (P1-P5), H6-H8, ADR-8 e ADR-9",
      "dono": "theo",
      "branch": "docs/spec-v0.3",
      "status": "done",
      "commit": null,
      "testes": "só documentação; run.sh sem mudança de código"
    },
    {
      "id": "H6",
      "titulo": "Garçom extra conta só adultos",
      "dono": "bia",
      "branch": "fix/H6-garcom-so-adultos",
      "status": "done",
      "commit": "32d476e",
      "gate": "PASS Quinn, 14/12 09:33",
      "testes": "RED: tests/h6-garcom-adultos.test.js 6 falhas de 8 (H6.1b e H6.6 já passavam); calculo-regressao E e G falharam (garçons 4 e 1, esperado 3 e 0). GREEN: run.sh saiu 0 (regressão 10/10, H1 6/6, H2 10/10, H3 9/9, H4 9/9, H5 3/3, H6 8/8)",
      "bloqueia_publicacao": true
    },
    {
      "id": "H7",
      "titulo": "Tabela 2027 só para 2027 (data posterior: consulte a Colher de Pau)",
      "dono": "bia",
      "branch": "fix/H7-tabela-2027",
      "status": "done",
      "commit": "d3b4d49",
      "gate": "PASS Quinn, 14/12 09:33",
      "testes": "RED (commit c3a2793): 9 falhas de 9 (dataMaxima inexistente; dateError ainda booleano; 2028 calculava com período 2027). GREEN: run.sh saiu 0 com H7 9/9 e todos os anteriores verdes",
      "bloqueia_publicacao": true
    },
    {
      "id": "H8",
      "titulo": "Música sem limite de horário (galeria)",
      "dono": "bia",
      "branch": "fix/H8-musica-salao",
      "status": "done",
      "commit": "a449a99",
      "gate": "PASS Quinn, 14/12 09:33",
      "testes": "RED (commit e22b3f0): 2 falhas de 2 ('02h00' e legenda antiga). GREEN: run.sh saiu 0 com H8 2/2; git diff do index.html de H8 muda uma linha"
    },
    {
      "id": "H7b",
      "titulo": "Aviso de data sem tabela visível e botão bloqueado com motivo",
      "dono": "bia",
      "branch": "fix/H7b-aviso-tabela",
      "status": "review",
      "commit": "fac4c20; testes refinados em f3d61d2",
      "origem": "observações do gate Quinn H6-H8; bloqueia publicação",
      "testes": "RED: H7b.1 aviso fora do início; H7b.2 botão não disabled/sem motivo; H7b.3 alerta posterior abaixo do campo (3 falhas, H7b.4 passa pela guarda H7). GREEN: H7b 4/4; suíte completa: regressão 10/10, H1 6/6, H2 10/10, H3 9/9, H4 9/9, H5 3/3, H6 8/8, H7 9/9, H7b 4/4, H8 2/2."
    },
    {
      "id": "H9",
      "titulo": "Exibir limite de 6h para confraternização",
      "dono": "bia",
      "branch": "fix/H9-limite-6h",
      "status": "review",
      "origem": "Gustavo confirmou duração máxima de 6h às 09:51; ADR-10",
      "commit": "922cc04",
      "testes": "RED contra base H7b: H9.1 falhou no resumo e H9.2 falhou no WhatsApp (1 ok, 2 falhas). GREEN: H9 3/3, H1 6/6; suíte completa: regressão 10/10, H1 6/6, H2 10/10, H3 9/9, H4 9/9, H5 3/3, H6 8/8, H7 9/9, H7b 3/3, H8 2/2, H9 3/3."
    },
    {
      "id": "M1",
      "titulo": "Medir o funil com Umami",
      "dono": null,
      "branch": null,
      "status": "blocked",
      "bloqueio": "Configurar site/conta Umami e obter URL do script e site ID; ferramenta decidida por Gustavo: plano grátis, sem cookies"
    }
  ],
  "pendencias_gustavo": [],
  "pendencias_operacionais": [
    "M1: configurar Umami e fornecer URL do script e site ID; não iniciar instrumentação até então"
  ],
  "regras_confirmadas": "P1-P5 respondidas às 09:25; P6 (limite de 6h para confraternização) e P7 (Umami grátis sem cookies) respondidas às 09:51; spec v0.4 seções 2, 5 e 7; ADR-10 e ADR-11",
  "skills_lidas_bia": {
    "data": "2026-12-14",
    "lidas_integralmente": [
      "~/fabrica/.tools/superpowers/skills/test-driven-development/SKILL.md (superpowers 522986d)",
      "~/fabrica/.tools/superpowers/skills/verification-before-completion/SKILL.md (superpowers 522986d)"
    ],
    "uso_nesta_rodada": "Revisão de H6, H7 e H8 já commitadas: conferi cada critério contra a suíte inteira (sh tests/run.sh, saída 0, 9 arquivos). Nenhuma mudança de código nesta rodada.",
    "lacunas": "taste-skill não se aplica: H6 a H8 são regra de cálculo e texto, sem tela nova. Teste de navegador (critério 8 de H7, em 375 e 1440 px) é da Quinn."
  }
}
```

## Saída do run.sh (H6–H8, branch fix/H8-musica-salao, commit a449a99)

`sh tests/run.sh` saiu 0:

```text
== calculo-regressao.test.js
RESULTADO: OK (10 ok, 0 falhas)
== h1-confra-sabado.test.js
RESULTADO: OK (6 ok, 0 falhas)
== h2-trava-120.test.js
RESULTADO: OK (10 ok, 0 falhas)
== h3-validade.test.js
RESULTADO: OK (9 ok, 0 falhas)
== h4-categoria-data.test.js
RESULTADO: OK (9 ok, 0 falhas)
== h5-motivo-abas.test.js
RESULTADO: OK (3 ok, 0 falhas)
== h6-garcom-adultos.test.js
RESULTADO: OK (8 ok, 0 falhas)
== h7-tabela-2027.test.js
RESULTADO: OK (9 ok, 0 falhas)
== h8-musica.test.js
RESULTADO: OK (2 ok, 0 falhas)
```

## H7b · saída da verificação (código fac4c20; testes refinados f3d61d2)

RED: `sh tests/run.sh tests/h7b-aviso-tabela.test.js` contra `f3d6279`: 3 falhas (aviso de atualização fora do início, botões sem disabled/motivo e aviso de data posterior abaixo do campo); o teste de clique passava pela guarda H7.
GREEN após implementação: H7b 4/4 e suíte completa saiu 0.
Suíte completa `sh tests/run.sh`, saída 0:
```text
== calculo-regressao.test.js: RESULTADO: OK (10 ok, 0 falhas)
== h1-confra-sabado.test.js: RESULTADO: OK (6 ok, 0 falhas)
== h2-trava-120.test.js: RESULTADO: OK (10 ok, 0 falhas)
== h3-validade.test.js: RESULTADO: OK (9 ok, 0 falhas)
== h4-categoria-data.test.js: RESULTADO: OK (9 ok, 0 falhas)
== h5-motivo-abas.test.js: RESULTADO: OK (3 ok, 0 falhas)
== h6-garcom-adultos.test.js: RESULTADO: OK (8 ok, 0 falhas)
== h7-tabela-2027.test.js: RESULTADO: OK (9 ok, 0 falhas)
== h7b-aviso-tabela.test.js: RESULTADO: OK (4 ok, 0 falhas)
== h8-musica.test.js: RESULTADO: OK (2 ok, 0 falhas)
```

## H9 · saída da verificação (commit de código 922cc04)

RED reproduzido contra a base H7b: `sh tests/run.sh tests/h9-limite-confra.test.js` → H9.1 falhou porque o resumo omitia o limite e H9.2 falhou porque o WhatsApp também o omitia; H9.3 passou.
GREEN focado: H9 3/3 e H1 6/6.
Suíte completa `sh tests/run.sh`, saída 0:
```text
== calculo-regressao.test.js: RESULTADO: OK (10 ok, 0 falhas)
== h1-confra-sabado.test.js: RESULTADO: OK (6 ok, 0 falhas)
== h2-trava-120.test.js: RESULTADO: OK (10 ok, 0 falhas)
== h3-validade.test.js: RESULTADO: OK (9 ok, 0 falhas)
== h4-categoria-data.test.js: RESULTADO: OK (9 ok, 0 falhas)
== h5-motivo-abas.test.js: RESULTADO: OK (3 ok, 0 falhas)
== h6-garcom-adultos.test.js: RESULTADO: OK (8 ok, 0 falhas)
== h7-tabela-2027.test.js: RESULTADO: OK (9 ok, 0 falhas)
== h7b-aviso-tabela.test.js: RESULTADO: OK (3 ok, 0 falhas)
== h8-musica.test.js: RESULTADO: OK (2 ok, 0 falhas)
== h9-limite-confra.test.js: RESULTADO: OK (3 ok, 0 falhas)
```
