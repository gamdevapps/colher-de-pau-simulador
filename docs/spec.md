# Simulador Colher de Pau · spec v0.3 (14/12/2026)

Autor: Theo (arquiteto). Status: **H1–H3 com gate PASS da Quinn (09:01); H4 e H5 em gate; H6, H7 e H8 liberados (v0.3, 09:40) com as regras que o Gustavo confirmou às 09:25**. Publicação em lote (H1–H8) só com ok do Gustavo; fase "medir o funil" **aguardando decisão do Gustavo** (ferramenta e custo). Mudança de contrato, de regra de preço ou desta spec passa pelo Theo.

## 1. Contexto e objetivo da fase

Página estática (`index.html` único, ~88 KB, JS inline) que monta o orçamento de eventos fechados (até 120 pessoas) no espaço Colher de Pau, em Tubarão/SC, e termina num link `wa.me` com o resumo. Hospedagem provável: Netlify (o código detecta o selo; não confirmado). Base: commit `e4b3115` de `gamdevapps/colher-de-pau-simulador`.

Decisões do Gustavo (14/12/2026, 08:42): começar já os hotfixes; objetivo desta fase é **medir o funil primeiro** (quantos abrem, quantos chegam ao resumo, quantos clicam no WhatsApp). Publicar depende do ok dele. Nada de push, PR remoto ou deploy até ele autorizar.

## 2. Requisitos

Funcionais desta entrega:
- R1 (H1) Em Confraternização/Aniversário/Chá, a data do evento escolhe a modalidade: sábado → `confra-sabado`; outro dia → `confra-semana`.
- R2 (H2) Com mais de `rules.maxGuests` (120) pessoas, o usuário não chega às etapas 3, 4 e 5 por nenhum caminho (abas do topo, botão do rodapé, barra fixa do celular) e a página não contém link `wa.me`.
- R3 (H3) Cada período/tabela tem validade. A Promoção 2026 vale até 31/12/2026 (`validaAte: "2026-12-31"`); vencida, some da tela e do texto de validade. A data do evento não aceita dia anterior a hoje.

- R6 (H6) O garçom extra conta **só adultos**: bebês (até 5 anos) e crianças (6 a 10) não entram. Acima de `extraWaitersThreshold` (50) adultos, +1 garçom a cada `extraWaitersStep` (20) adultos, a `extraWaiterUnitPrice` (R$ 150). Textos da tela e do WhatsApp dizem "adultos", não "convidados" nem "pessoas".
- R7 (H7) A Tabela 2027 vale só para eventos em 2027 (`validaAte: "2027-12-31"`). Data do evento depois da última tabela é recusada sem calcular, com convite para falar com a Colher de Pau. Sem nenhuma tabela vigente, o simulador não calcula.
- R8 (H8) Música não tem limite de horário; a única regra é ficar na parte interna do salão. Sai "música até 02h00" da galeria.

Regras confirmadas e mantidas (Gustavo, 14/12 09:25; travadas em `tests/calculo-regressao.test.js`):
- 61 convidados sai mais barato que 60 de propósito: o desconto na locação vem por faixa de buffets (`minBuffets` 61 e 81). 60 adultos + 1 criança = 60,5 buffets, abaixo de 61, sem desconto (cenário B).
- Sinal de 30% só sobre a locação, com o desconto já aplicado (`depositAmount = finalRental × 30%`).

Não funcionais:
- Continua estático, sem build, sem dependência nova, sem framework.
- O cálculo (`computeQuote`) só muda na regra do garçom (H6, ADR-8). Os 9 cenários de `tests/calculo-regressao.test.js` continuam com os mesmos valores, **exceto E e G**, que caem R$ 150 cada (tabela em `docs/tasks.md`, H6). Qualquer outra mudança de valor ali exige decisão nova na spec.
- Testes rodam no Mac do Gustavo sem Node: `sh tests/run.sh` (JavaScriptCore do macOS). Saída 0 = verde.

Fora desta entrega (backlog do diagnóstico, cada um vira tarefa com spec própria): separar `precos.json`/`calculo.js`, data manda na modalidade em todas as categorias, SEO/Open Graph, acessibilidade (contraste, foco, `aria-*`), performance (28 arquivos não usados), self-XSS do campo nome.

## 3. Arquitetura (sem mudança estrutural nesta fase)

O `index.html` continua com `VENUE_CONFIG` (dados), `state` (estado), `computeQuote()` (cálculo puro), `renderStepN()` (HTML) e `bindEvents()`. Os hotfixes adicionam funções pequenas e nomeadas, para serem testáveis no jsc:

| Nome (exato) | Tarefa | Contrato |
|---|---|---|
| `podeIrParaEtapa(alvo: number): boolean` | H2, H7 | `false` se `computeQuote().overCapacity` e `alvo >= 3`; `false` se não há período disponível e `alvo >= 2` (H7); senão `true`. Toda troca de etapa (abas, `btn-next`, `sticky-next`) passa por ela. |
| `normalizarEstado(): void` | H2, H3, H7 | Chamada no início de `render()`. Se acima da lotação e `state.step >= 3`, volta para 2. Se `state.period` não está em `periodosDisponiveis()`, troca pelo primeiro disponível. Sem nenhum disponível, não mexe no período e volta `state.step` para 1 (H7). |
| `relogio.hoje(): string` | H3 | Data local `"AAAA-MM-DD"`. Objeto `const relogio = { hoje: () => ... }` para os testes trocarem (`relogio.hoje = () => "2027-01-01"`). |
| `periodosDisponiveis(): Period[]` | H3 | `VENUE_CONFIG.periods` sem os que têm `validaAte < relogio.hoje()`. Sem `validaAte` = sem vencimento. |
| `periodoDaData(iso: string): string \| null` | H3, H7 | Id do primeiro período disponível com `validaAte >= iso`; se nenhum, o primeiro disponível sem `validaAte`; se nenhum dos dois, `null` (a partir de H7). |
| `dataMaxima(): string` | H7 | Maior `validaAte` entre os períodos disponíveis, `"AAAA-MM-DD"`. `""` se algum disponível não tem `validaAte` (sem teto) ou se não há período disponível. Vai no `max` de `#input-date`. |
| `modalidadePelaData(categoryId: string, iso: string): string \| null` | H4 | Sábado (`getDay() === 6` na data local) → `mini-sabado` / `confra-sabado`; outro dia → `mini-semana-dom` / `confra-semana`; outra categoria, `iso` vazio ou inválido → `null`. Usada pelo listener de data e pelo de categoria. Não decide o período 2026 (isso continua em `promo2026ModalityId`). |

Dados em `VENUE_CONFIG.periods`: na 2026, `validaAte: "2026-12-31"` e `rotuloValidade: "Promoção Especial 2026"`; na 2027, `rotuloValidade: "Tabela Oficial 2027"` e, a partir de H7, `validaAte: "2027-12-31"` (ADR-9). O texto de validade do resumo passa a ser montado: `"Valores oficiais atualizados (" + rótulos dos disponíveis unidos por " e " + ")."` Hoje ele sai idêntico ao atual.

Estado: `state.dateError` passa de booleano a `"" | "passado" | "sem-tabela"` (H7). `"passado"` mostra a mensagem de H3; `"sem-tabela"` mostra a de H7. `state.dataSemTabela` guarda a data recusada por falta de tabela, só para montar o link do WhatsApp; zera ao escolher outra data ou marcar "Ainda estou definindo a data".

`computeQuote()` ganha o campo `extraWaitersBase` (= `state.adults`), que os textos usam no lugar de `totalGuests` quando falam de garçom (H6).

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
- ADR-8 (14/12, v0.3) Garçom extra conta só `state.adults`, decisão do Gustavo. Alternativas descartadas: contar adultos + crianças 6–10 (ele disse que crianças não contam) e usar o equivalente em buffets (60,5) (mistura regra de comida com regra de serviço e daria meio garçom). Muda os cenários E (4 → 3 garçons, total R$ 12.750 → R$ 12.600) e G (1 → 0, R$ 8.150 → R$ 8.000) da regressão.
- ADR-9 (14/12, v0.3) Tabela 2027 só para 2027: `validaAte: "2027-12-31"` na própria tabela, `max` do campo de data vindo de `dataMaxima()`, e data posterior recusada com "consulte a Colher de Pau" e link de WhatsApp, sem calcular. Descartados: só pôr `max="2027-12-31"` fixo no HTML (o teto ficaria fora dos dados e não acompanharia uma Tabela 2028), e calcular 2028 com preço de 2027 e aviso "sujeito a reajuste" (o Gustavo disse que a tabela não vale para 2028; orçamento com preço errado é o que estamos corrigindo). Consequência: a partir de 01/01/2028 sem tabela nova, o simulador não calcula nada (mostra "tabela em atualização"). Risco R-1.
- ADR-5 Branches locais empilhadas `fix/H1…` → `fix/H2…` → `fix/H3…` sobre `chore/setup-fabrica`, porque as três mexem no mesmo arquivo. Merge em `main` e push só com ok do Gustavo.

## 7. Pendências e riscos

Respondidas pelo Gustavo em 14/12, 09:25: P1 (proposital, mantido), P2 (bebês e crianças não contam: H6), P3 (sinal só sobre a locação, mantido), P4 (2027 só 2027: H7, ADR-9), P5 (sem limite de horário, música só dentro do salão: H8).

Abertas (comportamento atual mantido):
- P6 Confraternização tem duração máxima de 6h? O aviso existe no código mas nunca aparece (procura `confra-niver`). O Gustavo tirou o limite da **música**, não respondeu sobre a duração do evento. Até a resposta, continua sem aparecer.
- P7 Ferramenta de medição e custo (seção 5). Bloqueia M1.

Riscos:
- R-1 A Tabela 2028 precisa entrar em `VENUE_CONFIG.periods` antes de 01/01/2028; sem ela o simulador para de calcular (ADR-9). Na prática bem antes: quem planeja um casamento de 2028 em meados de 2027 já cai em "consulte". Sugestão: lembrete para o Gustavo em 01/09/2027 pedir a tabela à Colher de Pau.
- R-2 Valores escritos à mão em textos (taxa de rolha, "R$ 150,00", "50") continuam fora dos dados até a tarefa de separar `precos.json`. H6 troca só a palavra ("adultos"); os números seguem fixos.
