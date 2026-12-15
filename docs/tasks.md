# Tarefas · Simulador Colher de Pau (spec: docs/spec.md v0.5)

Ordem obrigatória: H1 → H2 → H3, branches empilhadas (cada uma sai da anterior). Um commit por tarefa (pode ter commits de teste antes, mas a branch termina verde). Nada de push. Antes de declarar pronto: `sh tests/run.sh` com saída 0, colada no PROGRESS.md.

Restrições globais: não mudar `computeQuote()` nem valores de `VENUE_CONFIG` além do que cada tarefa pede (campos de H3, regra do garçom de H6, `validaAte` de H7); não mexer em cores, layout ou textos fora do que a tarefa pede; sem dependência nova; `tests/calculo-regressao.test.js` intocado e verde.

Foco de revisão (o que nenhum teste da tarefa cobre sozinho e mais pode morder): 1) trocar a data depois de mudar de categoria; 2) passar de 120 pelo botão "+" e voltar para 120; 3) virada do ano com a página aberta (o relógio é lido a cada render, não só no carregamento); 4) "Ainda estou definindo a data" marcado (sem data, o período não muda); 5) teclado nas abas desabilitadas.

---

## H1 · Confraternização no sábado cobra sábado

Branch `fix/H1-confra-sabado` (de `chore/setup-fabrica`). Arquivos: `index.html`, `tests/h1-confra-sabado.test.js`.

Mudança H1: no listener de `#input-date` em `bindEvents()`, a condição `state.categoryId === "confra-niver"` vira `"confra-social"`. O aviso de 6h é tratado separadamente em H9.

Critérios de aceite:
1. Categoria `confra-social`, data `2027-01-16` (sábado) → `state.modalityId === "confra-sabado"`, `computeQuote().baseRental === 2250`, e a etapa 5 mostra "Taxa de locação base" com `R$ 2.250,00`.
2. Mesma categoria, data `2027-01-18` (segunda) → `confra-semana` e `baseRental === 1500`.
3. Sem regressão: `mini-wedding` + `2027-01-16` → `mini-sabado`; `casamento` + `2027-01-16` mantém `casamento-completo`.
4. A confirmação do limite de 6h é implementada separadamente por H9; a etapa 5 em `confra-social` deve mostrar o aviso após H9.
5. `sh tests/run.sh` sai 0.

## H2 · Travar acima de 120 pessoas

Branch `fix/H2-trava-120` (de `fix/H1-confra-sabado`). Arquivos: `index.html`, `tests/h2-trava-120.test.js`.

Mudança: criar `podeIrParaEtapa(alvo)` e `normalizarEstado()` (contratos na spec, seção 3), chamar `normalizarEstado()` no início de `render()`; abas 3, 4 e 5 com `disabled aria-disabled="true"` quando acima da lotação; listener das abas, `btn-next` e `sticky-next` consultam `podeIrParaEtapa`; `sticky-next` desabilitado acima da lotação em qualquer etapa ≥ 2; trocar o texto fixo "Acima de 120 conv." por `rules.maxGuests`. Estilo mínimo da aba desabilitada (`.step-pill:disabled { opacity: .45; cursor: not-allowed; }`), sem outra mudança visual.

Critérios de aceite:
1. 100 adultos + 25 crianças até 5 (125), etapa 2: abas 3, 4 e 5 têm `disabled` e `aria-disabled="true"`; abas 1 e 2 não.
2. Mesmo estado, disparar o clique da aba 5 ignorando o `disabled` (`__tabs()[4].__fire("click")`) → `state.step` continua 2.
3. Mesmo estado, `state.step = 5; render()` → `state.step === 2` e `__html()` não contém `wa.me`.
4. 121 pessoas (100 + 21) → bloqueado igual ao 3. 120 pessoas (100 + 20) → aba 5 habilitada, clique leva à etapa 5 e `__html()` contém `wa.me` (orçamento e visita).
5. Passar para 125 e voltar para 120 reabilita as abas no render seguinte.
6. No navegador (Quinn, 375 e 1440 px): com 125 pessoas, as abas 3–5 aparecem desabilitadas, não recebem clique nem Enter/Espaço, e a barra fixa do celular não avança.
7. `sh tests/run.sh` sai 0.

## H3 · Validade das tabelas e data mínima

Branch `fix/H3-validade-tabelas` (de `fix/H2-trava-120`). Arquivos: `index.html`, `tests/h3-validade.test.js`.

Mudança: `validaAte` e `rotuloValidade` nos períodos; `relogio`, `periodosDisponiveis()`, `periodoDaData()` (spec, seção 3); etapa 1 lista só os períodos disponíveis; `normalizarEstado()` troca período vencido; `#input-date` com `min` = `relogio.hoje()`; data anterior a hoje é recusada (fica `state.eventDate = ""`, mensagem "Escolha uma data a partir de hoje." com `role="alert"` perto do campo, período não muda); o listener de data usa `periodoDaData(val)` em vez de `y <= 2026`; texto de validade do resumo montado pelos rótulos.

Critérios de aceite (todos com `relogio.hoje` fixado no teste):
1. Hoje `2026-12-14`: etapa 1 mostra "Ainda em 2026 (Promoção Especial)"; `#input-date` tem `min="2026-12-14"`; o resumo mostra exatamente "Valores oficiais atualizados (Promoção Especial 2026 e Tabela Oficial 2027)."
2. Hoje `2027-01-01`: etapa 1 não contém "Ainda em 2026" nem "Promoção Especial"; com `state.period = "2026"`, depois de `render()` fica `"2027"`; o resumo mostra "Valores oficiais atualizados (Tabela Oficial 2027)."; o total é o da tabela 2027.
3. Hoje `2026-12-14`, data `2026-12-13` → recusada: `state.eventDate === ""`, mensagem visível, `state.period` inalterado.
4. Hoje `2026-12-14`: data `2026-12-14` aceita (limite) → período `2026`, modalidade `2026-semana`; `2026-12-19` (sábado) → `2026-sabado`; `2027-01-02` → período `2027`.
5. "Ainda estou definindo a data" marcado: nenhuma data é exigida e o período escolhido à mão é mantido (se disponível).
6. No navegador (Quinn): o seletor de data não deixa escolher dia anterior a hoje; digitar um dia passado mostra a mensagem.
7. `sh tests/run.sh` sai 0, com H1 e H2 ainda verdes.

---

## H4 · Trocar de categoria respeita a data já escolhida (bloqueia publicação)

Origem: gate da Quinn (14/12, 09:01). Com data de sábado já escolhida, clicar em Confraternização (ou Mini Wedding) zera a modalidade para a primeira da lista (dia útil). Bug anterior aos hotfixes, mas H1 só fica correto nos dois sentidos com esta tarefa.

Branch `fix/H4-categoria-respeita-data` (de `chore/run-sh-espacos`, que tem o `run.sh` corrigido e esta tarefa). Arquivos: `index.html`, `tests/h4-categoria-data.test.js`.

Mudança: extrair `modalidadePelaData(categoryId, iso)` (contrato na spec, seção 3) com a regra que hoje está no listener de `#input-date` (mini-wedding e confra-social; outras categorias → `null`). O listener de data passa a usá-la. O listener de `[data-cat]` faz `state.modalityId = modalidadePelaData(cat.id, dataValida) || cat.modalities[0].id`, em que `dataValida` é `state.eventDate` só se houver data e "Ainda estou definindo a data" estiver desmarcado. Escolha manual de modalidade (`[data-mod]`) continua valendo até a próxima troca de data ou de categoria (comportamento atual).

Critérios de aceite (com `relogio.hoje` fixado em `2026-12-14`):
1. Data `2027-01-16` (sábado) com categoria `casamento`; depois clicar em `confra-social` → `state.modalityId === "confra-sabado"` e `computeQuote().baseRental === 2250`.
2. Mesma ordem com `2027-01-18` (segunda) → `confra-semana`, `baseRental === 1500`.
3. Data `2027-01-16`, clicar em `mini-wedding` → `mini-sabado`; depois em `casamento` → `casamento-completo`; depois em `confra-social` → `confra-sabado`.
4. "Ainda estou definindo a data" marcado (com ou sem data digitada antes) e clicar em `confra-social` → `confra-semana` (primeira da lista, comportamento atual).
5. Data passada recusada (H3) e clicar em `confra-social` → `confra-semana`.
6. Período 2026 (data `2026-12-19`): clicar em `confra-social` não muda `promo2026ModalityId` (`2026-sabado`).
7. No navegador (Quinn, 375 e 1440 px): data de sábado primeiro, categoria depois → etapa 5 mostra "Taxa de locação base" `R$ 2.250,00`.
8. `sh tests/run.sh` sai 0, com regressão, H1, H2 e H3 verdes.

## H5 · Motivo do bloqueio nas abas desabilitadas (acessibilidade, sem mudança visual)

Origem: gate da Quinn. Em 1440 px, com mais de 120 pessoas, as abas 3–5 ficam apagadas sem dizer por quê. Decisão do Theo: **nenhum texto visível novo** (o aviso "Capacidade máxima excedida" já aparece na etapa 2, que é onde a pessoa fica presa); só o motivo programático.

Branch `fix/H5-motivo-abas` (de `fix/H4-categoria-respeita-data`). Arquivos: `index.html`, `tests/h5-motivo-abas.test.js`.

Mudança: o aviso de lotação da etapa 2 ganha `id="aviso-lotacao"`; abas desabilitadas por lotação ganham `title="Acima de ${rules.maxGuests} pessoas: reduza a lista na etapa 2"` e `aria-describedby="aviso-lotacao"`. Habilitadas não têm nenhum dos dois.

Critérios de aceite:
1. 125 pessoas, etapa 2: abas 3–5 têm `title` com o número vindo de `rules.maxGuests` e `aria-describedby="aviso-lotacao"`; existe elemento `#aviso-lotacao` na página.
2. 120 pessoas: nenhuma aba tem `aria-describedby` nem `title` de lotação; `#aviso-lotacao` não existe.
3. Sem mudança de CSS nem de texto visível (`git diff` de H5 sem alteração em `<style>`).
4. `sh tests/run.sh` sai 0.

---

## H6 · Garçom extra conta só adultos (bloqueia publicação: cobra R$ 150 a mais)

Origem: Gustavo, 14/12 09:25 (P2): bebês e crianças não contam para garçom extra. Hoje `computeQuote()` usa `totalGuests` (adultos + crianças 6–10 + bebês). ADR-8.

Branch `fix/H6-garcom-so-adultos` (de `docs/spec-v0.3`). Arquivos: `index.html`, `tests/calculo-regressao.test.js` (só os cenários E e G e os comentários de P1–P3), `tests/h6-garcom-adultos.test.js`.

Mudança: em `computeQuote()`, a base do garçom extra passa a ser `state.adults` (threshold, step e preço continuam vindo de `rules`); o retorno ganha `extraWaitersBase` (= `state.adults`). Textos: aviso da etapa 2 vira "Garçons adicionais (+N para X adultos)" usando `extraWaitersBase`; `extraWaitersNote` passa a "Acima de 50 adultos, é obrigatório contratar +1 garçom a cada 20 adultos a mais (51–70 = +1, 71–90 = +2, 91–110 = +3, 111–120 = +4), no valor de R$ 150,00 cada. Bebês e crianças até 10 anos não contam."; item de "incluso" vira "(acima de 50 adultos: +1 garçom a cada 20 adultos a mais, R$ 150,00/cada)"; linha do resumo vira "Garçons extras (acima de 50 adultos)". Nada além disso.

Valores (conferidos pelo Theo no jsc com a regra nova; base: casamento 2027, `menu-01`):

| Caso | Convidados | Garçons extras | Total |
|---|---|---|---|
| 50 adultos + 1 bebê + 1 criança 6–10 | 52 | 0 | R$ 8.045 |
| 51 adultos | 51 | 1 | R$ 8.240 |
| 70 adultos + 30 crianças 6–10 | 100 | 1 | R$ 10.950 |
| 50 adultos + 20 bebês | 70 | 0 | R$ 8.000 |
| Regressão E: 100 adultos + 25 bebês | 125 | 4 → **3** | R$ 12.750 → **R$ 12.600** |
| Regressão G: 50 adultos + 1 bebê | 51 | 1 → **0** | R$ 8.150 → **R$ 8.000** |

Critérios de aceite:
1. Os quatro primeiros casos da tabela dão exatamente esses `extraWaitersCount` e `totalEstimated`; `extraWaitersSubtotal` = garçons × 150.
2. 50 adultos + 1 bebê + 1 criança: etapa 5 mostra "Não necessário (2 inclusos)" e o texto do WhatsApp (`buildWhatsAppText("quote")`) não contém "Garçons extras".
3. 51 adultos: etapa 2 mostra "+1 para 51 adultos".
4. Regressão: E e G com os valores novos da tabela; os outros 7 cenários sem nenhuma mudança. `git diff` em `tests/calculo-regressao.test.js` só toca as linhas de E e G e comentários.
5. `grep -i` no `index.html` não acha "acima de 50 convidados" nem "acima de 50 pessoas".
6. Locação, desconto, buffet e sinal não mudam em nenhum caso (o desconto continua pelos buffets: 61 adultos segue mais barato que 60, P1).
7. `sh tests/run.sh` sai 0.

## H7 · Tabela 2027 só para 2027 (bloqueia publicação)

Origem: Gustavo, 14/12 09:25 (P4). Hoje uma data de 2028 é calculada com a Tabela 2027. ADR-9.

Branch `fix/H7-tabela-2027` (de `fix/H6-garcom-so-adultos`). Arquivos: `index.html`, `tests/h7-tabela-2027.test.js`.

Mudança: período 2027 ganha `validaAte: "2027-12-31"`. Criar `dataMaxima()` (spec, seção 3); `#input-date` ganha `max="${dataMaxima()}"` (sem o atributo quando vazio). `periodoDaData()` devolve `null` quando nenhum período cobre a data. `state.dateError` vira `"" | "passado" | "sem-tabela"` (o caso de H3 passa a gravar `"passado"`, com a mesma mensagem). No listener de data, depois da checagem de passado: se `periodoDaData(val) === null`, recusa (`state.eventDate = ""`, `state.dateError = "sem-tabela"`, `state.dataSemTabela = val`, período e modalidade não mudam) e mostra, perto do campo, com `role="alert"`: "Ainda não temos tabela de preços para essa data (valores até DD/MM/AAAA)." + link "Consultar pelo WhatsApp" (`wa.me/${brand.whatsappNumber}`, texto "Olá! Gostaria de saber os valores para um evento em DD/MM/AAAA."). Data aceita ou "Ainda estou definindo a data" marcado zeram `dateError` e `dataSemTabela`. Sem nenhum período disponível: etapa 1 mostra "Tabela de preços em atualização. Fale com a Colher de Pau pelo WhatsApp." com o mesmo tipo de link; `podeIrParaEtapa(alvo)` devolve `false` para `alvo >= 2`; `normalizarEstado()` volta `state.step` para 1. Mesmo estilo de aviso que já existe (`notice notice-danger`), sem CSS novo.

Critérios de aceite (com `relogio.hoje` fixado):
1. Hoje `2026-12-14`: `dataMaxima() === "2027-12-31"` e `#input-date` tem `max="2027-12-31"`.
2. Data `2027-12-31` aceita → período `2027`, `dateError === ""`.
3. Data `2028-01-01` → `state.eventDate === ""`, `dateError === "sem-tabela"`, período e `modalityId` iguais aos de antes; a página mostra "valores até 31/12/2027" com `role="alert"` e um link `wa.me` cujo texto decodificado contém "01/01/2028".
4. Depois do 3, escolher `2027-06-12` → aceita, mensagem e link somem, `dataSemTabela === ""`.
5. Data passada (`2026-12-13`) continua com `dateError === "passado"` e "Escolha uma data a partir de hoje." (H3 verde).
6. Hoje `2028-01-02` (sem tabela vigente): `render()` na etapa 1 não lança erro; mostra "Tabela de preços em atualização"; `dataMaxima() === ""`; `podeIrParaEtapa(2) === false`; `state.step = 5; render()` → `state.step === 1`; `__html()` não contém "Total Estimado".
7. Hoje `2027-01-01`: a 2026 sai e a 2027 continua (H3.2 verde); resumo "Valores oficiais atualizados (Tabela Oficial 2027)."
8. No navegador (Quinn, 375 e 1440 px): o seletor não passa de 31/12/2027; digitar 01/01/2028 mostra a mensagem, e o link abre o WhatsApp com a data.
9. `sh tests/run.sh` sai 0.

## H8 · Música sem limite de horário (texto da galeria)

Origem: Gustavo, 14/12 09:25 (P5): sem limite de horário, a única regra é a música ficar na parte interna do salão.

Branch `fix/H8-musica-salao` (de `fix/H7-tabela-2027`). Arquivos: `index.html`, `tests/h8-musica.test.js`.

Mudança: legenda da galeria "Salão Climatizado & Balada" passa a "Ambiente interno preparado para festa, DJ e pista, com música sempre dentro do salão." Nenhuma outra linha.

Critérios de aceite:
1. `JSON.stringify(VENUE_CONFIG)` e `__STATIC_HTML` não contêm "02h00", "02:00" nem "até 02".
2. A legenda contém "música sempre dentro do salão".
3. `git diff` de H8 no `index.html` muda uma linha só.
4. `sh tests/run.sh` sai 0.

Publicação: H1–H8, H7b e H9 vão juntas num lote quando o Gustavo der o ok. H6 e H7 bloqueiam por orçamento incorreto; H7b bloqueava porque o aviso ficava parcialmente oculto e passou no gate em 14/12 às 16:28; H8 e H9 também entram no lote. H7c não trava o lote.

---

## H7b · Tornar o aviso de data sem tabela visível (PASS)

Origem: observação do gate da Quinn (14/12, 09:33): em 375 px, a barra fixa cobre parte do aviso para datas sem tabela; quando não há tabela vigente, o botão "Definir convidados" fica ativo, mas não avança e não explica o bloqueio.

Arquivos: `index.html`, testes H7b.

Mudança: garantir que o aviso de data sem tabela seja visível acima da barra fixa em 375 px sem CSS novo; quando não há período disponível, desabilitar "Definir convidados" com motivo programático no padrão de H5, sem permitir avanço por teclado ou clique.

Critérios de aceite:
1. Em 375 px, o aviso de data sem tabela fica inteiramente visível, sem rolagem, acima da barra fixa; em 1440 px continua legível.
2. Quando não há tabela vigente, "Definir convidados" está desabilitado com `aria-disabled="true"` e motivo associado; clique, Enter e Espaço não avançam.
3. Com tabela vigente, botão e navegação continuam funcionando.
4. Sem CSS novo ou mudança de cor/layout além do necessário para revelar o aviso usando estilos existentes.
5. `sh tests/run.sh` sai 0 e Quinn confirma os dois tamanhos no navegador.

Estado: PASS da Quinn em 14/12/2026 às 16:28 (commit 7807549, árvore limpa): em 375 px e 320 px o aviso aparece inteiro acima da barra fixa, em 1440 px fica legível, botão desabilitado com motivo e sem avanço por Enter/Espaço; suíte completa sai 0. Evidência em `~/qa-h7b-quinn/` (`run.js`, `run2.js`, `run3.js`, `shots/`). Limites: só Chromium emulado; Safari e iPhone real não conferidos; seletor nativo de data não exercitado. O gate anterior (FAIL em 375 px) fica superado.

## H7c · Rolar até o aviso ao recusar data sem tabela (não bloqueia o lote)

Origem: observação da Quinn no gate H7b (14/12, 16:28). Ao recusar uma data sem tabela, a tela não rola até o aviso. O aviso aparece cerca de 290 px acima do campo; com o campo no terço superior da tela (30% da altura) ele fica atrás da barra de etapas ou fora da tela. A data digitada é limpa e a pessoa pode achar que nada aconteceu. O critério 1 da H7b ("sem rolagem") não cobre esse caso.

Arquivos: `index.html`, teste H7c.

Mudança: ao recusar a data, rolar até o aviso com margem para a barra de etapas (ou focá-lo). Manter `aria-describedby`, `aria-disabled` e o botão desabilitado da H7b. Sem CSS novo além de uma margem de rolagem, se preciso.

Critérios de aceite:
1. Com o campo a 30% da altura da tela, em 375 px e 320 px, o aviso fica inteiro visível após a recusa da data.
2. Com o campo a 50% e 70% da altura, o aviso continua inteiro visível.
3. Acessibilidade da H7b intacta: `aria-describedby="aviso-tabela-indisponivel"`, `aria-disabled="true"`, Enter e Espaço não avançam.
4. Teste de regressão automatizado cobrindo o item 1 (base: scripts da Quinn em `~/qa-h7b-quinn/`).
5. `sh tests/run.sh` sai 0 e a Quinn confirma no navegador.

Dono: Bia. Estado: commit 0fd7efb da Bia (local), aguardando gate da Quinn; não conferi o código nem rodei a suíte. Não trava o lote H1–H9.

## H9 · Exibir o limite de 6h para confraternização

Origem: Gustavo, 14/12 às 09:51: confraternização tem duração máxima de 6h. Música sem limite de horário, desde que fique na parte interna do salão. ADR-10.

Arquivos: `index.html`, teste H9.

Mudança: corrigir a condição do aviso na etapa 5 de `confra-niver` para a categoria real `confra-social`; conservar o texto e o valor configurado `eventMaxHours` (6h). Não alterar regra de música.

Critérios de aceite:
1. `confra-social` na etapa 5 mostra "Duração máxima de 6h".
2. A mensagem de `buildWhatsAppText("quote")` informa o mesmo limite para `confra-social`.
3. Categorias não relacionadas não mostram o aviso.
4. A legenda continua "música sempre dentro do salão", sem limite de horário.
5. `sh tests/run.sh` sai 0.

Estado: PASS no gate integrado H5b–H9 (14/12/2026). Com H7b em PASS, o lote H1–H9 não tem mais bloqueio técnico; a publicação segue dependendo do ok do Gustavo.

## M1 · Medir o funil (desbloqueada em 15/12/2026)

Ferramenta decidida por Gustavo: Umami, plano grátis e sem cookies. Configuração fornecida por ele: script `https://cloud.umami.is/script.js`, website ID `0996d61c-ed09-4ad3-869f-5e5193676f05` (públicos; podem ir no código), domínio `colher-de-pau-simulador.netlify.app`. Implementar conforme spec seção 5 (v0.6): constante `ANALYTICS`, injeção do script com os atributos listados, `registrar(evento)` com fila em memória e os 10 eventos da tabela, aviso no rodapé. Sem push na main e sem deploy: Quinn faz o gate; publicar só com ok do Gustavo.

Critérios de aceite (verificáveis): os sete da spec seção 5 (config vazia sem requisição; 10 eventos uma vez cada no marco certo; só o nome do evento, sem `data`; nenhum cookie/storage além de `nl-hud:public:v1`; aviso no rodapé; falha do tracker não quebra o orçamento; `sh tests/run.sh` verde com testes de storage e da lista fechada). Pós-publicação: Quinn confirma os eventos no painel do Umami no site real.
