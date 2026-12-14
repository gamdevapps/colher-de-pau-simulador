# PROGRESS · Simulador Colher de Pau

Fonte da verdade do andamento. Status: `todo`, `doing`, `review` (aguardando gate da Quinn), `done` (PASS da Quinn), `blocked`.

```json
{
  "projeto": "colher-de-pau-simulador",
  "spec": "docs/spec.md v0.4",
  "base": "e4b3115",
  "atualizado": "2026-12-14T10:10-03:00",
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
      "id": "H5b",
      "titulo": "Ressalvas do gate H4/H5",
      "dono": "bia",
      "branch": "fix/H5b-ressalvas-gate",
      "status": "done",
      "commit": "d0d5788",
      "gate": "PASS Quinn (informado por Theo, 14/12 10:00)",
      "testes": "H5b 6/6; suíte no worktree reconstruído: 79 ok, 0 falhas"
    },
    {
      "id": "S1",
      "titulo": "Spec v0.3: regras confirmadas pelo Gustavo (P1-P5), H6-H8, ADR-8 e ADR-9",
      "dono": "theo",
      "branch": "docs/spec-v0.3",
      "status": "done",
      "commit": "4fde043",
      "testes": "só documentação; run.sh sem mudança de código"
    },
    {
      "id": "H6",
      "titulo": "Garçom extra conta só adultos",
      "dono": "bia",
      "branch": "rebuild/h5b-h9",
      "status": "review",
      "commit": "a307029",
      "gate": "PASS Quinn, 14/12 09:33",
      "testes": "RED: tests/h6-garcom-adultos.test.js 6 falhas de 8 (H6.1b e H6.6 já passavam); calculo-regressao E e G falharam (garçons 4 e 1, esperado 3 e 0). GREEN: run.sh saiu 0 (regressão 10/10, H1 6/6, H2 10/10, H3 9/9, H4 9/9, H5 3/3, H6 8/8); commits reaplicados na pilha integrada, suíte atual 79/79",
      "bloqueia_publicacao": true,
      "commit_red_or_tests": "32d476e",
      "gate_pendente": "Quinn: gate da pilha integrada H5b–H9"
    },
    {
      "id": "H7",
      "titulo": "Tabela 2027 só para 2027 (data posterior: consulte a Colher de Pau)",
      "dono": "bia",
      "branch": "rebuild/h5b-h9",
      "status": "review",
      "commit": "ca7be6d",
      "gate": "PASS Quinn, 14/12 09:33",
      "testes": "RED (commit c3a2793): 9 falhas de 9 (dataMaxima inexistente; dateError ainda booleano; 2028 calculava com período 2027). GREEN: run.sh saiu 0 com H7 9/9 e todos os anteriores verdes; commits reaplicados na pilha integrada, suíte atual 79/79",
      "bloqueia_publicacao": true,
      "commit_red_or_tests": "2db7f85",
      "gate_pendente": "Quinn: gate da pilha integrada H5b–H9"
    },
    {
      "id": "H8",
      "titulo": "Música sem limite de horário (galeria)",
      "dono": "bia",
      "branch": "rebuild/h5b-h9",
      "status": "review",
      "commit": "d717add",
      "gate": "PASS Quinn, 14/12 09:33",
      "testes": "RED (commit e22b3f0): 2 falhas de 2 ('02h00' e legenda antiga). GREEN: run.sh saiu 0 com H8 2/2; git diff do index.html de H8 muda uma linha; commits reaplicados na pilha integrada, suíte atual 79/79",
      "commit_red_or_tests": "13072cd",
      "gate_pendente": "Quinn: gate da pilha integrada H5b–H9"
    },
    {
      "id": "H7b",
      "titulo": "Aviso de data sem tabela visível e botão bloqueado com motivo",
      "dono": "bia",
      "branch": "rebuild/h5b-h9",
      "status": "review",
      "commit": "a043441",
      "origem": "observações do gate Quinn H6-H8; bloqueia publicação",
      "testes": "RED documentado: 3 falhas; GREEN: H7b 4/4; suíte integrada 79/79. Evidência original de RED no PROGRESS; não reexecutada nesta reconstrução.",
      "commit_red_or_tests": "bd61059",
      "gate_pendente": "Quinn: gate da pilha integrada H5b–H9"
    },
    {
      "id": "H9",
      "titulo": "Exibir limite de 6h para confraternização",
      "dono": "bia",
      "branch": "rebuild/h5b-h9",
      "status": "review",
      "origem": "Gustavo confirmou duração máxima de 6h às 09:51; ADR-10",
      "commit": "22ac9cd",
      "testes": "RED documentado contra base H7b: H9.1 e H9.2 falharam; GREEN: H9 3/3; suíte integrada 79/79. Evidência original mantida.",
      "commit_red_or_tests": "22ac9cd",
      "gate_pendente": "Quinn: gate da pilha integrada H5b–H9"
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
    "uso_nesta_rodada": "Reconstrução isolada H5b–H9: TDD e verification-before-completion; executei sh tests/run.sh no tip integrado (79 testes, 0 falhas).",
    "lacunas": "taste-skill não se aplica: H6 a H8 são regra de cálculo e texto, sem tela nova. Teste de navegador (critério 8 de H7, em 375 e 1440 px) é da Quinn."
  },
  "pilha_reconstruida": {
    "branch": "rebuild/h5b-h9",
    "base": "d0d5788 (H5b, PASS da Quinn)",
    "ordem": [
      "H5b d0d5788",
      "spec v0.3 4fde043",
      "spec v0.4  f0da7ff",
      "contrato Umami 3e40f2e",
      "H6 a307029",
      "H7 2db7f85 → ca7be6d",
      "H8 13072cd → d717add",
      "H7b a043441",
      "H9 22ac9cd"
    ],
    "integracao": "códigos e testes H6–H9 reaplicados após H5b; sem alteração de contrato; M1 segue bloqueada até URL do script e website ID Umami",
    "gate": "Quinn pendente para a pilha integrada; publicação depende do ok de Gustavo"
  },
  "verificacao_atual": {
    "comando": "sh tests/run.sh",
    "resultado": "exit 0; 79 testes, 0 falhas",
    "contagens": {
      "regressao": 10,
      "H1": 6,
      "H2": 10,
      "H3": 9,
      "H4": 9,
      "H5": 3,
      "H5b": 6,
      "H6": 8,
      "H7": 9,
      "H7b": 4,
      "H8": 2,
      "H9": 3
    },
    "git_diff_check": "passou após a atualização documental (sem whitespace inválido)"
  }
}
```


## Verificação da pilha reconstruída (14/12/2026, 10:10)

`sh tests/run.sh` no tip `rebuild/h5b-h9` saiu 0: regressão 10/10, H1 6/6, H2 10/10, H3 9/9, H4 9/9, H5 3/3, H5b 6/6, H6 8/8, H7 9/9, H7b 4/4, H8 2/2 e H9 3/3 (79 testes). `git diff --check` será registrado depois desta atualização. REDs de H6–H9 permanecem registrados acima e nos commits/documentos originais; a Quinn ainda deve revisar a pilha integrada.

## H7b · correção do bloqueio de visibilidade móvel (14/12/2026)

- Tarefa isolada na branch `fix/H7b-mobile-visibility-20261214`, worktree `~/fabrica/.worktrees/cdp-h5b-h9`, base `ff69167ce89533b89cd29949cc61fb42d835ec1d`. Sem mudança do contrato funcional. A correção acrescenta `margin-top: 44px` ao aviso de data sem tabela até 639 px; teste H7b exige âncora própria do aviso.
- Testes executados nesta rodada: `sh tests/run.sh tests/h7b-aviso-tabela.test.js` → 4/4; `sh tests/run.sh` → 79/79; `git diff --check` → exit 0. O hash RED registrado anteriormente para H7b é `bd6105938110ea2b180c2b7027a99a19439301e7`. A verificação RED/GREEN específica do deslocamento CSS não foi reexecutada; este harness roda somente no JavaScriptCore e não mede layout.
- Playwright está ausente (`require.resolve("playwright")` → `MODULE_NOT_FOUND`); Maya orientou não instalar. A tentativa de abrir a página pelo navegador do Tucano permitiu leitura e captura da página, mas não reproduziu o estado com data sem tabela para medir as caixas do aviso e da navegação. O script `tests/browser-h7b.cjs` foi corrigido para exigir `scrollY=0` no estágio GREEN, mas não pôde ser executado.
- PNGs encontrados em `evidence/h7b/{red,green}` são capturas reais da rodada anterior, porém anteriores ao CSS (13:45; `index.html` alterado às 13:46). A captura `green/date-warning-375-green.png` ainda mostra o aviso parcialmente encoberto; portanto nenhuma dessas imagens comprova GREEN e nenhuma captura pós-correção foi feita. Hashes SHA-256:
  - `red/date-warning-375-red.png`: `2d10557e3feba5a7a506b2060b319533820a25af3e129e30319869a58b7eaaf6`
  - `red/date-warning-1440-red.png`: `f470c14f2d6bc5e7fdecf0be824301df90b00eb4a4681a077fe734519dc74a72`
  - `red/no-table-375-red.png`: `1307b45a4e8aa0b232ec4d2fc56cd978e0753d00c1c818b85ca789308803ebe6`
  - `red/no-table-1440-red.png`: `d19ea9adc8f514f3d445f2a52355c5243e73ec97a80e5ad02a5dacc04824d88f`
  - `green/date-warning-375-green.png`: `734e73127b9dc1bc90c9417c8a9777ab734671f7f686bcc3d86c8390a8aed6a6`
  - `green/date-warning-1440-green.png`: `f470c14f2d6bc5e7fdecf0be824301df90b00eb4a4681a077fe734519dc74a72`
  - `green/no-table-375-green.png`: `2224484d046c091c27dfc846ec5c8cd83441bc5668aba06499dd6d52c49ff2bd`
  - `green/no-table-1440-green.png`: `9c5a6061b637b36ffe805869ed85b227dfaef8a347b96650e71b7ac61f44ffe1`
- Skills lidas: `~/fabrica/.tools/superpowers/skills/systematic-debugging/SKILL.md`, `~/fabrica/.tools/superpowers/skills/test-driven-development/SKILL.md`, `~/fabrica/.tools/superpowers/skills/verification-before-completion/SKILL.md` e `~/fabrica/.tools/taste-skill/skills/taste-skill/SKILL.md`. `~/fabrica/.tools` não contém `revisao-visual-da-fabrica`; ela não foi usada por ser uma correção de posição/fluxo, conforme orientação de Maya. A taste-skill foi lida; não houve decisão de direção visual.
- Estado: aguardando gate independente da Quinn; validação de layout, teclado/clique no navegador e capturas novas continuam bloqueadas por falta de Playwright. O hash GREEN será o commit local desta tarefa.
