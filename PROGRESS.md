# PROGRESS · Simulador Colher de Pau

Fonte da verdade do andamento. Status: `todo`, `doing`, `review` (aguardando gate da Quinn), `done` (PASS da Quinn), `blocked`.

```json
{
  "projeto": "colher-de-pau-simulador",
  "spec": "docs/spec.md v0.5",
  "base": "e4b3115",
  "atualizado": "2026-12-14T16:35-03:00",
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
      "branch": "fix/H7b-aviso-tabela",
      "status": "done",
      "commit": "fac4c20; testes refinados em f3d61d2; correção de espaçamento validada no commit 7807549 (árvore limpa)",
      "origem": "observações do gate Quinn H6-H8; bloqueava publicação",
      "gate": "PASS Quinn, 14/12/2026 16:28, Chromium com emulação de celular em 375 px e 320 px (1440 px legível); suíte completa saiu 0. Evidência: ~/qa-h7b-quinn/ (run.js, run2.js, run3.js e shots/). Não conferido em Safari nem em iPhone real; seletor nativo de data não exercitado (campo preenchido por script). Gate anterior FAIL (aviso coberto pela barra em 375 px) superado por esta correção",
      "testes": "Aviso inteiro e a pelo menos 226 px da barra (começa em y=568) em 375 px; inteiro em 320 px; sem rolagem horizontal; botão 'Definir convidados' desabilitado com aria-disabled=true e aria-describedby=aviso-tabela-indisponivel; Enter e Espaço não avançam. Suíte: 10, 6, 10, 9, 9, 3, 8, 9, 4, 2 e 3 ok, sem falhas"
    },
    {
      "id": "H7c",
      "titulo": "Rolar até o aviso (ou focá-lo) ao recusar data sem tabela",
      "dono": "bia",
      "branch": null,
      "status": "review",
      "commit": "0fd7efb (Bia; commit local, ainda sem gate da Quinn)",
      "origem": "observação da Quinn no gate H7b (14/12 16:28): ao recusar a data a tela não rola até o aviso; ele aparece cerca de 290 px acima do campo e, com o campo no terço superior da tela (30% da altura), fica atrás da barra de etapas ou fora da tela; a data digitada é limpa e a pessoa pode achar que nada aconteceu",
      "aceite": "Com o campo a 30% da altura da tela, em 375 px e 320 px, o aviso fica inteiro visível após recusar a data, com teste de regressão (a Quinn indicou ~/qa-h7b-quinn/run*.js como base). Manter aria-describedby e o botão desabilitado da H7b. Suíte completa sai 0 e a Quinn confirma no navegador",
      "bloqueia_publicacao": false,
      "nota": "Não trava o lote H1–H9. Só commit local, sem push nem deploy"
    },
    {
      "id": "H9",
      "titulo": "Exibir limite de 6h para confraternização",
      "dono": "bia",
      "branch": "fix/H9-limite-6h",
      "status": "done",
      "origem": "Gustavo confirmou duração máxima de 6h às 09:51; ADR-10",
      "commit": "18809f1",
      "gate": "PASS integrado H5b–H9, 14/12/2026",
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
  "autorizacao_publicacao": "Gustavo aprovou somente H1–H5b; a implementação do lote em 4982477 e o lote H5b–H9 não estão liberados",
  "pendencias_operacionais": [
    "M1: URL do script e website ID do Umami pendentes; não configurar nem publicar Umami nesta rodada, nem iniciar instrumentação até receber os parâmetros"
  ],
  "regras_confirmadas": "P1-P5 respondidas às 09:25; P6 (limite de 6h para confraternização) e P7 (Umami grátis sem cookies) respondidas às 09:51; legenda aprovada; spec v0.5 seções 2, 5 e 7; ADR-10 e ADR-11",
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


## M1 · Umami (15/12/2026) · branch feat/m1-umami (base docs/m1-selo-netlify 7779734)
Estado: em review, aguardando gate da Quinn. Sem push e sem deploy.
- `analytics` + `registrar(evento)` no index.html; script do Umami injetado só com configuração válida (`data-auto-track="false"`); 6 eventos da spec, sem propriedades, uma vez por carregamento; evento anterior ao onload espera na fila; onerror descarta.
- Marcos: abriu (carregamento), configurou (data escolhida ou "ainda estou definindo"), resumo (etapa 5), whatsapp-orcamento/visita (clique via `data-evento`), copiar-resumo (após writeText funcionar).
- Rodapé com o aviso da spec. Nenhum localStorage/sessionStorage/cookie no nosso código (teste M1.10).
- `sh tests/run.sh`: verde, 85 testes (73 + 12 novos em tests/m1-umami.test.js). RED registrado antes da implementação (12 falhas).
- Não conferido: eventos chegando ao painel Umami (só em produção; não enviei eventos reais para não sujar as estatísticas), selo do Netlify/storage no navegador real, Safari/iPhone.

## C1 · Simulador conversacional (22/12/2026) · branch feat/simulador-conversacional (base 705db27)
Estado: PR em rascunho, aguardando ok do Gustavo para o merge (o merge publica no Netlify). Gustavo autorizou push e PR em 22/12 ("pode fazer no mesmo": a conversa fica no endereço atual).
- `index.html` agora é a conversa: apresentação do espaço em tela cheia com "Pular apresentação", depois uma pergunta por tela, sem rolagem, só avançar/voltar. Sem R$ nas perguntas; o valor aparece na proposta final (total, ≈ por convidado, economia, "como chegamos nesse valor", WhatsApp de orçamento e de visita). Escolha do molho da massa incluída (vai no WhatsApp). Rolha de bebida/chopp tem tela própria.
- `completo.html` é a página antiga inteira (todas as etapas numa página), linkada na primeira tela da conversa como alternativa. Os testes antigos rodam nela.
- `nucleo.js`: única cópia de VENUE_CONFIG, state, computeQuote, buildWhatsAppText, datas e analytics, carregada pelas duas páginas. Mudou preço, tabela ou regra (ex.: 2028)? Mude em `nucleo.js` (antes estava inline no index.html).
- Preservado: URL do site, texto do WhatsApp (idêntico), os 10 eventos do Umami (o caminho `/` agora mede a conversa e `/completo.html` a versão antiga), aviso de estatísticas, espaço para o selo do Netlify.
- Fotos, nome da marca e textos da apresentação ficam em `CONVERSA` no topo do script do `index.html`; imagens em `assets/conversa/`. Marca: "Colher de Pau · Espaço de Eventos". Fotos do casamento do Gustavo mantêm a marca do fotógrafo (liberadas por ele em 22/12).
- Testes: `tests/conversa-fluxo.test.js` (14) e `tests/estrutura-paginas.test.js` (4). `tests/run.sh` monta cada página como nucleo.js + script inline; `conversa-*.test.js` roda no index.html, os demais no completo.html. O stub ganhou `document.addEventListener`. Os e2e em `tests/e2e` apontam para completo.html.
- Verificação: suíte completa verde no JavaScriptCore emulado por Node (sem macOS aqui); única falha, M1.9 (`navigator.clipboard` do Node), é do emulador. Conferido em Chromium 375x667 e 1280x800: sem rolagem da página, sem erro de script. Falta rodar `sh tests/run.sh` no Mac e abrir no iPhone/Safari.
- Não conferido: eventos no painel Umami; direitos de uso das fotos do estúdio além da liberação do Gustavo.
