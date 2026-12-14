# Simulador Colher de Pau · spec v0.2 (14/12/2026)

Autor: Theo (arquiteto). Status: **H1–H3 com gate PASS da Quinn (09:01); H4 e H5 liberados (v0.2, 09:20)**, publicação só depois de H4; fase "medir o funil" **aguardando decisão do Gustavo** (ferramenta e custo). Mudança de contrato, de regra de preço ou desta spec passa pelo Theo.

## 1. Contexto e objetivo da fase

Página estática (`index.html` único, ~88 KB, JS inline) que monta o orçamento de eventos fechados (até 120 pessoas) no espaço Colher de Pau, em Tubarão/SC, e termina num link `wa.me` com o resumo. Hospedagem provável: Netlify (o código detecta o selo; não confirmado). Base: commit `e4b3115` de `gamdevapps/colher-de-pau-simulador`.

Decisões do Gustavo (14/12/2026, 08:42): começar já os hotfixes; objetivo desta fase é **medir o funil primeiro** (quantos abrem, quantos chegam ao resumo, quantos clicam no WhatsApp). Publicar depende do ok dele. Nada de push, PR remoto ou deploy até ele autorizar.

## 2. Requisitos

Funcionais desta entrega:
- R1 (H1) Em Confraternização/Aniversário/Chá, a data do evento escolhe a modalidade: sábado → `confra-sabado`; outro dia → `confra-semana`.
- R2 (H2) Com mais de `rules.maxGuests` (120) pessoas, o usuário não chega às etapas 3, 4 e 5 por nenhum caminho (abas do topo, botão do rodapé, barra fixa do celular) e a página não contém link `wa.me`.
- R3 (H3) Cada período/tabela tem validade. A Promoção 2026 vale até 31/12/2026 (`validaAte: "2026-12-31"`); vencida, some da tela e do texto de validade. A data do evento não aceita dia anterior a hoje.

Não funcionais:
- Continua estático, sem build, sem dependência nova, sem framework.
- O cálculo (`computeQuote`) não muda: os 9 cenários de `tests/calculo-regressao.test.js` continuam passando com os mesmos valores.
- Testes rodam no Mac do Gustavo sem Node: `sh tests/run.sh` (JavaScriptCore do macOS). Saída 0 = verde.

Fora desta entrega (backlog do diagnóstico, cada um vira tarefa com spec própria): separar `precos.json`/`calculo.js`, data manda na modalidade em todas as categorias, SEO/Open Graph, acessibilidade (contraste, foco, `aria-*`), performance (28 arquivos não usados), self-XSS do campo nome.

## 3. Arquitetura (sem mudança estrutural nesta fase)

O `index.html` continua com `VENUE_CONFIG` (dados), `state` (estado), `computeQuote()` (cálculo puro), `renderStepN()` (HTML) e `bindEvents()`. Os hotfixes adicionam funções pequenas e nomeadas, para serem testáveis no jsc:

| Nome (exato) | Tarefa | Contrato |
|---|---|---|
| `podeIrParaEtapa(alvo: number): boolean` | H2 | `false` se `computeQuote().overCapacity` e `alvo >= 3`; senão `true`. Toda troca de etapa (abas, `btn-next`, `sticky-next`) passa por ela. |
| `normalizarEstado(): void` | H2, H3 | Chamada no início de `render()`. Se acima da lotação e `state.step >= 3`, volta para 2. Se `state.period` não está em `periodosDisponiveis()`, troca pelo primeiro disponível. |
| `relogio.hoje(): string` | H3 | Data local `"AAAA-MM-DD"`. Objeto `const relogio = { hoje: () => ... }` para os testes trocarem (`relogio.hoje = () => "2027-01-01"`). |
| `periodosDisponiveis(): Period[]` | H3 | `VENUE_CONFIG.periods` sem os que têm `validaAte < relogio.hoje()`. Sem `validaAte` = sem vencimento. |
| `periodoDaData(iso: string): string` | H3 | Id do primeiro período disponível com `validaAte >= iso`; se nenhum, o primeiro disponível sem `validaAte`. |
| `modalidadePelaData(categoryId: string, iso: string): string \| null` | H4 | Sábado (`getDay() === 6` na data local) → `mini-sabado` / `confra-sabado`; outro dia → `mini-semana-dom` / `confra-semana`; outra categoria, `iso` vazio ou inválido → `null`. Usada pelo listener de data e pelo de categoria. Não decide o período 2026 (isso continua em `promo2026ModalityId`). |

Dados novos em `VENUE_CONFIG.periods`: na 2026, `validaAte: "2026-12-31"` e `rotuloValidade: "Promoção Especial 2026"`; na 2027, `rotuloValidade: "Tabela Oficial 2027"` e **sem** `validaAte` (ver P4). O texto de validade do resumo passa a ser montado: `"Valores oficiais atualizados (" + rótulos dos disponíveis unidos por " e " + ")."` Hoje ele sai idêntico ao atual.

Testes: `tests/jsc/dom-stub.js` é um DOM mínimo (getElementById, innerHTML, listeners, `__click()` que respeita `disabled`), `tests/jsc/lib.js` dá `test/eq/ok/__reset`, e `tests/run.sh` junta stub + `<script>` do `index.html` + teste e roda no jsc. Ajudas: `__el(id)`, `__html()` (stepper + etapa + barra fixa), `__tabs()` (abas do último render, com os listeners reais).

## 4. Estratégia de testes

- Autor (Bia): TDD no jsc. Primeiro o teste vermelho reproduzindo o bug, depois o código, depois `sh tests/run.sh` inteiro verde. Um arquivo por tarefa: `tests/h1-confra-sabado.test.js`, `tests/h2-trava-120.test.js`, `tests/h3-validade.test.js`.
- Regressão: `tests/calculo-regressao.test.js` (os 9 cenários de `diag/scripts/cenarios-calculo.js`) não pode mudar.
- Gate (Quinn): testes próprios derivados dos critérios de aceite em `docs/tasks.md`, mais conferência no navegador real em 375 px e 1440 px (abas desabilitadas, teclado, seletor de data com `min`). O que exige aparelho físico fica registrado, não aprovado.

## 5. Fase seguinte: medir o funil (decisão do Gustavo)

Funil a medir, sem dados pessoais (nada de nome, data do evento, telefone ou valores): `abriu` (visita à página) → `etapa-2` … `etapa-5` (chegou ao resumo) → `whatsapp-orcamento`, `whatsapp-visita`, `copiar-resumo`. Opcional: `trava-120` (tentou passar de 120). Implementação prevista: uma função `registrar(evento)` que não faz nada se a ferramenta não estiver configurada; sem cookies e sem localStorage.

| Opção | Custo/mês | Mede o funil inteiro? | Cookies / dados pessoais | Observação |
|---|---|---|---|---|
| **GoatCounter** (hospedado) | Grátis para "uso público razoável"; doação opcional | Sim: visitas + eventos (`data-goatcounter-click` ou `count({event:true})`) | Sem cookies; não guarda dado pessoal de forma persistente (diz o site) | Código aberto, dá para hospedar depois se crescer. Sem SLA. |
| **Plausible** Starter | US$ 9 (até 10 mil pageviews) | Sim: visitas + metas e eventos personalizados (funil visual só no plano Business) | Sem cookies | Pago, com suporte e painel mais polido. |
| **Netlify Web Analytics** | Incluído nos planos novos ou US$ 9/site no add-on antigo (fontes divergem; não confirmei na conta) | **Não**: só páginas vistas e origem, lido do servidor; não vê troca de etapa nem clique no WhatsApp | Sem script no navegador | Serve só para "abriu". |

Recomendação: **GoatCounter**, porque mede as três pontas do funil, custa zero e não usa cookies. Plausible é o plano B se o Gustavo preferir pagar por suporte e painel. Netlify sozinho não atende o objetivo. Descartados: Google Analytics 4 (cookies e banner de consentimento) e contador próprio com Netlify Functions (mais código para manter sem ganho agora).

LGPD (leitura técnica, não parecer jurídico): sem cookies, sem identificador persistente e sem dado pessoal nos eventos, o que se coleta é estatística agregada. Mesmo assim, recomendo uma linha no rodapé ("Usamos estatísticas anônimas de visita, sem cookies") e não enviar nada digitado pelo usuário. A ferramenta escolhida processa o IP na coleta; vale o Gustavo ler a política dela antes de ativar.

Fontes: [plausible.io (preços)](https://plausible.io/#pricing), [goatcounter.com](https://www.goatcounter.com/), [GoatCounter, eventos](https://www.goatcounter.com/help/events), [Netlify Web Analytics (docs)](https://docs.netlify.com/monitor-sites/site-analytics/), [comparação Netlify, out/2026](https://temps.sh/compare/vs-netlify).

## 6. Decisões (ADRs curtos)

- ADR-1 Hotfix no `index.html`, sem refatorar agora. Alternativa descartada: separar `precos.json`/`calculo.js` antes dos hotfixes (atrasaria a correção com a promoção vencendo em 31/12).
- ADR-2 Testes no JavaScriptCore com DOM mínimo próprio. Descartados: Node/jsdom (não há Node no Mac e não instalamos nada) e só teste manual (não dá regressão).
- ADR-3 Trava de lotação em dois níveis: UI desabilitada **e** guarda no estado (`podeIrParaEtapa` + `normalizarEstado`). Descartado: só desabilitar as abas (qualquer caminho novo reabriria o bug).
- ADR-4 `validaAte` por período, comparado como texto ISO na data local. Descartado: comparar `Date` com fuso (erro de um dia perto da meia-noite).
- ADR-6 (14/12, v0.2) Modalidade derivada da data numa função só, `modalidadePelaData(categoryId, iso) → string | null`, usada ao trocar a data **e** ao trocar a categoria (H4). Descartado: recalcular a modalidade dentro de `normalizarEstado()` a cada render (apagaria a escolha manual de modalidade) e só remendar o listener de categoria (duas cópias da regra de sábado).
- ADR-7 (14/12, v0.2) Motivo do bloqueio das abas só por `title` + `aria-describedby` apontando o aviso existente (H5). Descartado: texto visível novo no desktop (mudança visual sem protótipo aprovado; o aviso da etapa 2 já explica).
- ADR-5 Branches locais empilhadas `fix/H1…` → `fix/H2…` → `fix/H3…` sobre `chore/setup-fabrica`, porque as três mexem no mesmo arquivo. Merge em `main` e push só com ok do Gustavo.

## 7. Pendências (perguntas abertas, comportamento atual mantido)

- P1 61 convidados sai mais barato que 60 (R$ 8.965 × R$ 9.050) porque o desconto entra de uma vez. 60 adultos + 1 criança (60,5) não ganha desconto. É proposital?
- P2 Bebê até 5 anos conta para o garçom extra (50 adultos + 1 bebê = +R$ 150)?
- P3 O sinal de 30% é só sobre a locação?
- P4 A Tabela 2027 vale para 2028 em diante? (Hoje sim: a 2027 não tem `validaAte`.)
- P5 A galeria diz "música até 02h00", mas o commit `e4b3115` tirou o limite de horário. Qual vale?
- P6 Confraternização tem duração máxima de 6h? O aviso existe no código mas nunca aparece (procura `confra-niver`). H1 **não** muda isso; continua sem aparecer até a resposta.
- P7 Ferramenta de medição e custo (seção 5).
