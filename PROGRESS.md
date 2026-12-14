# PROGRESS · Simulador Colher de Pau

Fonte da verdade do andamento. Status: `todo`, `doing`, `review` (aguardando gate da Quinn), `done` (PASS da Quinn), `blocked`.

```json
{
  "projeto": "colher-de-pau-simulador",
  "spec": "docs/spec.md v0.6",
  "base": "e4b3115",
  "atualizado": "2026-12-14T15:15-03:00",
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
      "status": "done",
      "commit": "3741fcd",
      "gate": "PASS Quinn, 14/12/2026 09:50; publicação aprovada por Gustavo somente para H1–H5b",
      "testes": "RED: 1 falha (H1.1, modalidade veio confra-semana). GREEN: 6/6 nesta tarefa; calculo-regressao 10/10"
    },
    {
      "id": "H2",
      "titulo": "Travar acima de 120 pessoas",
      "dono": "bia",
      "branch": "fix/H2-trava-120",
      "status": "done",
      "commit": "ac40dc3",
      "gate": "PASS Quinn, 14/12/2026 09:50; publicação aprovada por Gustavo somente para H1–H5b",
      "testes": "RED: 9 de 10 falhas. GREEN: 10/10; calculo-regressao 10/10; H1 6/6"
    },
    {
      "id": "H3",
      "titulo": "Validade das tabelas e data mínima",
      "dono": "bia",
      "branch": "fix/H3-validade-tabelas",
      "status": "done",
      "commit": "4a2f6b9",
      "gate": "PASS Quinn, 14/12/2026 09:50; publicação aprovada por Gustavo somente para H1–H5b",
      "testes": "RED: arquivo falhou por ReferenceError (relogio ainda inexistente), sem teste por teste. GREEN: 9/9"
    },
    {
      "id": "H4",
      "titulo": "Trocar de categoria respeita a data já escolhida",
      "dono": "bia",
      "branch": "fix/H4-categoria-respeita-data",
      "status": "done",
      "commit": "d7323a0",
      "gate": "PASS Quinn, 14/12/2026 09:50; publicação aprovada por Gustavo somente para H1–H5b",
      "testes": "RED: H4.0 modalidadePelaData não existe; H4.1 veio confra-semana (esperado confra-sabado); H4.3 após mini-wedding veio mini-semana-dom. GREEN: 9/9 em H4; run.sh inteiro saiu 0 (regressão 10/10, H1 6/6, H2 10/10, H3 9/9, H4 9/9, H5 3/3)"
    },
    {
      "id": "H5",
      "titulo": "Motivo do bloqueio nas abas desabilitadas",
      "dono": "bia",
      "branch": "fix/H5-motivo-abas",
      "status": "done",
      "commit": "5fb81f0",
      "gate": "PASS Quinn, 14/12/2026 09:50; publicação aprovada por Gustavo somente para H1–H5b",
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
      "id": "H5b",
      "titulo": "Correções de ressalvas do gate H4/H5",
      "dono": "bia",
      "branch": "fix/H5b-ressalvas-gate",
      "status": "done",
      "commit": "d0d5788",
      "gate": "PASS Quinn, 14/12 09:50; H1–H5b aprovadas para o ok de publicação de Gustavo",
      "testes": "RED reproduzido; GREEN: suíte completa 53 testes, saída 0; sem diferença em calculo-regressao"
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
      "branch": "fix/H7b-mobile-visibility-20261214",
      "status": "done",
      "commit": "7ac188d (código final; correção por JS em eb5cf32; fdbbdd7 reprovado; base fac4c20/f3d61d2)",
      "origem": "observações do gate Quinn H6-H8; bloqueia publicação",
      "gate": "PASS Quinn, 14/12/2026 15:03, em 7ac188d: 16 de 16 combinações (320/375/390/1440 px × campo a 110/250/400/520 px), critérios 1–5 ok. Antes: FAIL em fdbbdd7 (margin-top fixo não cobria). Correção por JS conta como sem CSS novo (ADR-12)",
      "testes": "tests/browser-h7b.cjs sai 0 (16 combinações); sh tests/run.sh sai 0 com 12 arquivos, 79 verificações, 0 falhas (relatado pelo Quinn em 7ac188d). dom-stub ganhou getBoundingClientRect e offsetHeight; nenhum teste removido ou enfraquecido."
    },
    {
      "id": "H9",
      "titulo": "Exibir limite de 6h para confraternização",
      "dono": "bia",
      "branch": "fix/H9-limite-6h",
      "status": "done",
      "origem": "Gustavo confirmou duração máxima de 6h às 09:51; ADR-10",
      "commit": "18809f1",
      "gate": "PASS integrado H5b–H9, 14/12/2026; reconfirmado pelo Quinn em 7ac188d (15:03)",
      "testes": "RED contra base H7b: H9.1 falhou no resumo e H9.2 falhou no WhatsApp (1 ok, 2 falhas). GREEN: H9 3/3, H1 6/6; suíte completa: regressão 10/10, H1 6/6, H2 10/10, H3 9/9, H4 9/9, H5 3/3, H6 8/8, H7 9/9, H7b 3/3, H8 2/2, H9 3/3."
    },
    {
      "id": "M1",
      "titulo": "Medir o funil com Umami",
      "dono": null,
      "branch": null,
      "status": "blocked",
      "bloqueio": "URL do script e website ID do Umami ainda não fornecidos; ferramenta decidida por Gustavo: plano grátis, sem cookies. Não configurar nem publicar nesta rodada"
    }
  ],
  "pendencias_gustavo": [],
  "autorizacao_publicacao": "Gustavo aprovou H1–H5b (09:50) e, em 14/12 às 15:12, o lote H5b–H9 no commit de código 7ac188dce7b0f88e7f7c1bb6a5b3413a05028a75 (PASS Quinn). Push com o Rafa; sem Umami. Qualquer commit de código novo depois de 7ac188d não está liberado",
  "pendencias_operacionais": [
    "M1: URL do script e website ID do Umami pendentes; não configurar nem publicar Umami nesta rodada, nem iniciar instrumentação até receber os parâmetros"
  ],
  "regras_confirmadas": "P1-P5 respondidas às 09:25; P6 (limite de 6h para confraternização) e P7 (Umami grátis sem cookies) respondidas às 09:51; legenda aprovada; spec v0.6 seções 2, 5 e 7; ADR-10, ADR-11 e ADR-12",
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

## H9 · saída da verificação (commit de código 18809f1)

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
