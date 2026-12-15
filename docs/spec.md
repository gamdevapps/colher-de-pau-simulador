# Simulador Colher de Pau · spec v0.6 (15/12/2026)

Autor: Theo (arquiteto). Status: **spec v0.6 (15/12/2026): H1–H5b e H6–H8 com gate PASS; H9 PASS no gate integrado H5b–H9; H7b PASS no gate visual (14/12 16:28); H7c (rolar até o aviso) aberta e não bloqueante; M1 especificada e desbloqueada (15/12: Gustavo criou o site no Umami Cloud; ver seção 5)**. Publicação do lote atual não está liberada: a aprovação de Gustavo cobre somente H1–H5b. O objetivo é medir o funil; a ferramenta foi escolhida, sem decisão de produto pendente. Ligar o Umami só na branch da M1; publicar só com ok do Gustavo. Mudança de contrato, regra de preço ou desta spec passa pelo Theo.

## 1. Contexto e objetivo da fase

Página estática (`index.html` único, ~88 KB, JS inline) que monta o orçamento de eventos fechados (até 120 pessoas) no espaço Colher de Pau, em Tubarão/SC, e termina num link `wa.me` com o resumo. Hospedagem provável: Netlify (o código detecta o selo; não confirmado). Base: commit `e4b3115` de `gamdevapps/colher-de-pau-simulador`.

Decisões do Gustavo (14/12/2026): começar já os hotfixes; objetivo desta fase é **medir o funil primeiro**. Medição escolhida às 09:51: Umami, sem cookies, plano grátis. A confraternização tem duração máxima de 6h; música não tem limite de horário, mas deve ficar na parte interna do salão. Publicar depende do ok dele. Nada de push, PR remoto ou deploy até ele autorizar.

## 2. Requisitos

Funcionais desta entrega:
- R1 (H1) Em Confraternização/Aniversário/Chá, a data do evento escolhe a modalidade: sábado → `confra-sabado`; outro dia → `confra-semana`.
- R2 (H2) Com mais de `rules.maxGuests` (120) pessoas, o usuário não chega às etapas 3, 4 e 5 por nenhum caminho (abas do topo, botão do rodapé, barra fixa do celular) e a página não contém link `wa.me`.
- R3 (H3) Cada período/tabela tem validade. A Promoção 2026 vale até 31/12/2026 (`validaAte: "2026-12-31"`); vencida, some da tela e do texto de validade. A data do evento não aceita dia anterior a hoje.

- R6 (H6) O garçom extra conta **só adultos**: bebês (até 5 anos) e crianças (6 a 10) não entram. Acima de `extraWaitersThreshold` (50) adultos, +1 garçom a cada `extraWaitersStep` (20) adultos, a `extraWaiterUnitPrice` (R$ 150). Textos da tela e do WhatsApp dizem "adultos", não "convidados" nem "pessoas".
- R7 (H7) A Tabela 2027 vale só para eventos em 2027 (`validaAte: "2027-12-31"`). Data do evento depois da última tabela é recusada sem calcular, com convite para falar com a Colher de Pau. Sem nenhuma tabela vigente, o simulador não calcula.
- R8 (H8) Música não tem limite de horário; a única regra é ficar na parte interna do salão. Sai "música até 02h00" da galeria.
- R9 (H9) Confraternização / Aniversário / Chá (`confra-social`) tem duração máxima de 6h. O resumo e a mensagem enviada pelo simulador no WhatsApp informam esse limite.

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

## 3.1 Contrato HTTP (OpenAPI 3.1.0)

Esta fase não cria API HTTP própria; a página permanece estática. O documento OpenAPI abaixo registra intencionalmente a ausência de endpoints first-party. A integração M1 usa o contrato de navegador descrito na seção 5 (`registrar(evento)`), sem criar um endpoint no simulador.

```yaml
openapi: 3.1.0
info:
  title: Simulador Colher de Pau
  version: 0.4.0
  description: Não há API HTTP própria nesta fase.
paths: {}
```

## 4. Estratégia de testes

- Regressão: `tests/calculo-regressao.test.js` (os 9 cenários de `diag/scripts/cenarios-calculo.js`) não pode mudar.
- Autor (Bia): TDD por tarefa, com RED registrado antes da implementação; executar `sh tests/run.sh` e registrar a saída no `PROGRESS.md`.
- Gate (Quinn): casos independentes derivados de `docs/tasks.md`; navegador em 375 px e 1440 px para H1–H5b, H7 e H7b; teclado e acessibilidade conforme os critérios. O que exige aparelho físico fica registrado, não aprovado.
- M1 só pode passar com configuração de teste Umami disponível: verificar rede, payload sem propriedades, ausência de cookies/storage e chegada dos eventos ao painel. Sem configuração, validar o caminho no-op.

## 5. Medir o funil (decisão do Gustavo; M1 desbloqueada em 15/12/2026)

Objetivo: estabelecer a linha de base do funil com eventos sem propriedades. Lista final (10 eventos, 15/12/2026), cada um no máximo uma vez por carregamento:

| Evento | Marco |
|---|---|
| `simulador-abriu` | página carregada e primeira etapa renderizada (etapa 1) |
| `simulador-configurou` | categoria escolhida e (data escolhida ou “Ainda estou definindo a data” marcada) |
| `etapa-2` | primeira entrada na etapa 2 (convidados) |
| `etapa-3` | primeira entrada na etapa 3 |
| `etapa-4` | primeira entrada na etapa 4 |
| `simulador-resumo` | primeira entrada na etapa 5 (resumo) |
| `copiar-resumo` | só depois de a cópia funcionar |
| `whatsapp-orcamento` | clique no botão de orçamento (`wa.me`) |
| `whatsapp-visita` | clique no botão de visita (`wa.me`) |
| `data-sem-tabela` | o aviso “Ainda não temos tabela de preços para essa data” é exibido (mede demanda além da última tabela) |

Não enviar nome, data, telefone, quantidade de convidados, preços ou conteúdo digitado; o evento `data-sem-tabela` não leva a data recusada. A trava de 120 pessoas e o aviso de data no passado ficam fora do funil inicial. Entrar de novo numa etapa (Voltar/Avançar) não repete o evento.

Gustavo escolheu Umami, plano grátis e sem cookies, às 09:51. Configuração fornecida por ele em 15/12/2026 às 02:27 (valores públicos, não são segredo; podem ir no código): script `https://cloud.umami.is/script.js`, website ID `0996d61c-ed09-4ad3-869f-5e5193676f05`, domínio `colher-de-pau-simulador.netlify.app`.

Carregamento: uma constante de configuração no `index.html` (`ANALYTICS = { scriptUrl, websiteId }`). O simulador injeta o `<script defer>` só quando a URL é `https://cloud.umami.is/script.js` e o ID tem formato UUID; senão, nenhuma requisição é enviada e o orçamento segue normal. Atributos do script: `data-auto-track="false"` (sem pageview nem eventos automáticos por atributo), `data-do-not-track="true"` (respeita o DNT do navegador), `data-exclude-search="true"`, `data-exclude-hash="true"` e `data-domains="colher-de-pau-simulador.netlify.app"` (localhost e previews não poluem a linha de base). Sem `data-tag`, sem `data-before-send` e sem `identify`. O payload padrão do Umami (URL sem query/hash, título, idioma, tela, referrer) é inerente ao tracker e aceito; o que fica proibido é qualquer `data` extra.

Wrapper `registrar(evento: string): void`: aceita só os nomes da tabela; chama `window.umami.track(evento)` sem segundo argumento. Como o script é `defer` e o tracker pode chegar depois do primeiro evento, o wrapper guarda os eventos numa fila em memória (máx. 20), esvazia no `load` do script e descarta no `error` ou se o tracker não existir. Marca um evento como registrado ao enfileirar (estado em memória, nada em storage); novo carregamento inicia nova sessão. Falha, bloqueio por extensão ou exceção do tracker nunca interrompem orçamento, WhatsApp ou cópia (try/catch em volta de cada chamada).

Pontos verificados em 15/12/2026 no script real de `cloud.umami.is` (9,5 KB): ele só lê `localStorage["umami.disabled"]` (opt-out), não grava em `localStorage`, `sessionStorage` nem `document.cookie`; expõe `window.umami.track`; aceita `data-auto-track`, `data-do-not-track`, `data-exclude-search`, `data-exclude-hash` e `data-domains`. Não li a documentação linha a linha nem testei envio real: a chegada ao painel é conferida pela Quinn depois da publicação (critério abaixo). Gustavo ainda não autorizou publicar; o gate da Quinn vem antes.

Aviso no rodapé: “Usamos estatísticas de uso sem cookies para entender como o simulador é utilizado.” A frase não afirma que nenhum dado técnico é coletado. A integração limita-se aos eventos listados, sem propriedades ou identificadores próprios, e não cria cookies nem usa `localStorage`.

Exceção conhecida (15/12/2026, achado da Quinn na produção): o site está no plano grátis do Netlify, que injeta na borda o script `/.netlify/scripts/hud` (selo "Powered by Netlify"). Esse script grava `localStorage["nl-hud:public:v1"]` (`mini` ou `hidden:<epoch>`) quando o visitante interage com o selo. Não é código do simulador, não carrega dado do visitante e não cria cookies, então a frase do rodapé continua verdadeira. A regra "sem `localStorage`" vale para o código do simulador e do Umami, e o teste ignora exatamente essa chave. Qualquer outra chave de `localStorage`, `sessionStorage` ou cookie reprova. Não tentar esconder o selo por CSS/JS: o termo do plano grátis o inclui. Remover o selo exige plano pago, que é decisão do Gustavo e fica fora da M1.

Critérios verificáveis de M1: (1) com `ANALYTICS` vazio ou inválido, nenhum pedido de analytics e o orçamento funciona; (2) configurado, cada um dos 10 eventos sai uma vez, no marco da tabela, na ordem do funil, mesmo percorrendo as etapas de ida e volta; (3) a chamada é `umami.track(nome)` sem `data`, e nenhuma data, nome, telefone, preço, quantidade ou texto digitado aparece em qualquer requisição ao Umami (inspecionar corpo das requisições); (4) a integração não cria cookies nem `localStorage`/`sessionStorage`, com a única exceção de `nl-hud:public:v1`, do selo do Netlify (testar o selo sem interagir e depois minimizando-o: só essa chave pode aparecer); (5) o aviso do rodapé aparece; (6) com o script bloqueado ou com `window.umami.track` lançando erro, orçamento, WhatsApp e cópia continuam funcionando; (7) `sh tests/run.sh` verde, incluindo teste de regra de storage e de lista fechada de eventos. Pré-publicação, a Quinn confere (1)–(7) com o tracker simulado ou interceptado na rede. Pós-publicação (com ok do Gustavo), a Quinn confirma no painel do Umami, no site real, que os eventos chegam; testes locais não contam, porque `data-domains` os bloqueia.

A integração deve seguir a documentação oficial de [configuração do tracker](https://docs.umami.is/docs/tracker-configuration) e [eventos customizados](https://docs.umami.is/docs/track-events). A documentação atual identifica eventos customizados desde Umami 2.0; não fixar versão de script hospedado.

## 6. Decisões (ADRs curtos)

- ADR-1 Hotfix no `index.html`, sem refatorar agora. Alternativa descartada: separar `precos.json`/`calculo.js` antes dos hotfixes (atrasaria a correção com a promoção vencendo em 31/12).
- ADR-2 Testes no JavaScriptCore com DOM mínimo próprio. Descartados: Node/jsdom (não há Node no Mac e não instalamos nada) e só teste manual (não dá regressão).
- ADR-3 Trava de lotação em dois níveis: UI desabilitada **e** guarda no estado (`podeIrParaEtapa` + `normalizarEstado`). Descartado: só desabilitar as abas (qualquer caminho novo reabriria o bug).
- ADR-4 `validaAte` por período, comparado como texto ISO na data local. Descartado: comparar `Date` com fuso (erro de um dia perto da meia-noite).
- ADR-6 (14/12, v0.2) Modalidade derivada da data numa função só, `modalidadePelaData(categoryId, iso) → string | null`, usada ao trocar a data **e** ao trocar a categoria (H4). Descartado: recalcular a modalidade dentro de `normalizarEstado()` a cada render (apagaria a escolha manual de modalidade) e só remendar o listener de categoria (duas cópias da regra de sábado).
- ADR-7 (14/12, v0.2) Motivo do bloqueio das abas só por `title` + `aria-describedby` apontando o aviso existente (H5). Descartado: texto visível novo no desktop (mudança visual sem protótipo aprovado; o aviso da etapa 2 já explica).
- ADR-8 (14/12, v0.3) Garçom extra conta só `state.adults`, decisão do Gustavo. Alternativas descartadas: contar adultos + crianças 6–10 (ele disse que crianças não contam) e usar o equivalente em buffets (60,5) (mistura regra de comida com regra de serviço e daria meio garçom). Muda os cenários E (4 → 3 garçons, total R$ 12.750 → R$ 12.600) e G (1 → 0, R$ 8.150 → R$ 8.000) da regressão.
- ADR-9 (14/12, v0.3) Tabela 2027 só para 2027: `validaAte: "2027-12-31"` na própria tabela, `max` do campo de data vindo de `dataMaxima()`, e data posterior recusada com "consulte a Colher de Pau" e link de WhatsApp, sem calcular. Descartados: só pôr `max="2027-12-31"` fixo no HTML (o teto ficaria fora dos dados e não acompanharia uma Tabela 2028), e calcular 2028 com preço de 2027 e aviso "sujeito a reajuste" (o Gustavo disse que a tabela não vale para 2028; orçamento com preço errado é o que estamos corrigindo). Consequência: a partir de 01/01/2028 sem tabela nova, o simulador não calcula nada (mostra "tabela em atualização"). Risco R-1.
- ADR-10 (14/12, v0.4) Duração máxima de 6h permanece para `confra-social`, conforme confirmação do Gustavo às 09:51; a música segue sem limite de horário, desde que dentro do salão. Corrigir o seletor de categoria que deixou o aviso de 6h inativo. Alternativa descartada: remover o aviso por interpretar a regra de música como limite do evento; Gustavo confirmou que são regras distintas.
- ADR-11 (14/12, v0.4) Usar Umami (grátis e sem cookies) para medir o funil, conforme Gustavo às 09:51. Manter M1 bloqueada até configuração do site/conta e definição dos parâmetros operacionais; não comitar segredos nem dados pessoais. Alternativas descartadas: GoatCounter e Plausible, pois a ferramenta foi escolhida pelo Gustavo; Netlify Analytics, por não medir eventos de etapa e conversão.
- ADR-12 (15/12, v0.6) Eventos da M1: 10 nomes fixos (etapas 2–4 como `etapa-N`, mais `data-sem-tabela`), fila em memória até o tracker carregar, `data-domains` restrito ao domínio de produção, `data-do-not-track` ligado. Alternativas descartadas: pageview automático (envia navegação desnecessária e duplica `simulador-abriu`); eventos com propriedades como categoria ou faixa de convidados (aumenta risco de dado pessoal e não é preciso para a linha de base; reavaliar depois com decisão do Gustavo); chamar `umami.track` sem fila (perde `simulador-abriu` porque o script é `defer`).
- ADR-5 Branches locais empilhadas `fix/H1…` → `fix/H2…` → `fix/H3…` sobre `chore/setup-fabrica`, porque as três mexem no mesmo arquivo. Merge em `main` e push só com ok do Gustavo.

## 7. Pendências e riscos

Confirmadas pelo Gustavo: P1–P5 em 14/12 às 09:25; às 09:51, P6: confraternização tem duração máxima de 6h (H9, ADR-10); P7: usar Umami grátis e sem cookies (ADR-11); legenda "com música sempre dentro do salão" aprovada. Limite de duração do evento e regra de música são independentes.

Gate integrado H5b–H9: o único FAIL era H7b em 375 px (aviso coberto pela barra fixa); a correção passou no gate visual da Quinn em 14/12 às 16:28 (375 px e 320 px, Chromium emulado; Safari e iPhone real não conferidos). H9 passou no gate integrado. Pendência nova, não bloqueante: H7c, rolar até o aviso ao recusar a data. O ok de publicação já concedido por Gustavo abrange apenas H1–H5b; o lote H1–H9 não tem mais bloqueio técnico, mas a ponta atual não está liberada sem novo ok dele.

Pendência operacional:
- Selo do Netlify (plano grátis) grava `localStorage` próprio; tratado como exceção na M1, sem decisão pendente. Remover o selo é plano pago, só com decisão do Gustavo.
- M1 desbloqueada em 15/12/2026 (site criado no Umami Cloud). Falta implementar (Bia), passar no gate pré-publicação (Quinn) e, só com ok do Gustavo, publicar e conferir no painel.

Riscos:
- R-1 A Tabela 2028 precisa entrar em `VENUE_CONFIG.periods` antes de 01/01/2028; sem ela o simulador para de calcular (ADR-9). Na prática bem antes: quem planeja um casamento de 2028 em meados de 2027 já cai em "consulte". Sugestão: lembrete para o Gustavo em 01/09/2027 pedir a tabela à Colher de Pau.
- R-2 Valores escritos à mão em textos (taxa de rolha, "R$ 150,00", "50") continuam fora dos dados até a tarefa de separar `precos.json`. H6 troca só a palavra ("adultos"); os números seguem fixos.
