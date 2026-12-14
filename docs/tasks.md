# Tarefas · Simulador Colher de Pau (spec: docs/spec.md v0.1)

Ordem obrigatória: H1 → H2 → H3, branches empilhadas (cada uma sai da anterior). Um commit por tarefa (pode ter commits de teste antes, mas a branch termina verde). Nada de push. Antes de declarar pronto: `sh tests/run.sh` com saída 0, colada no PROGRESS.md.

Restrições globais: não mudar `computeQuote()` nem valores de `VENUE_CONFIG` além dos campos novos de H3; não mexer em cores, layout ou textos fora do que a tarefa pede; sem dependência nova; `tests/calculo-regressao.test.js` intocado e verde.

Foco de revisão (o que nenhum teste da tarefa cobre sozinho e mais pode morder): 1) trocar a data depois de mudar de categoria; 2) passar de 120 pelo botão "+" e voltar para 120; 3) virada do ano com a página aberta (o relógio é lido a cada render, não só no carregamento); 4) "Ainda estou definindo a data" marcado (sem data, o período não muda); 5) teclado nas abas desabilitadas.

---

## H1 · Confraternização no sábado cobra sábado

Branch `fix/H1-confra-sabado` (de `chore/setup-fabrica`). Arquivos: `index.html`, `tests/h1-confra-sabado.test.js`.

Mudança: no listener de `#input-date` em `bindEvents()`, a condição `state.categoryId === "confra-niver"` vira `"confra-social"`. **Não** mexer na linha do resumo que também cita `confra-niver` (aviso de 6h, pendência P6).

Critérios de aceite:
1. Categoria `confra-social`, data `2027-01-16` (sábado) → `state.modalityId === "confra-sabado"`, `computeQuote().baseRental === 2250`, e a etapa 5 mostra "Taxa de locação base" com `R$ 2.250,00`.
2. Mesma categoria, data `2027-01-18` (segunda) → `confra-semana` e `baseRental === 1500`.
3. Sem regressão: `mini-wedding` + `2027-01-16` → `mini-sabado`; `casamento` + `2027-01-16` mantém `casamento-completo`.
4. Etapa 5 em `confra-social` **não** mostra "Duração máxima de 6h" (comportamento atual, P6).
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

## M1 · Medir o funil (bloqueada: aguarda P7)

Só depois de o Gustavo escolher a ferramenta. Esboço: `registrar(evento)` no-op sem configuração; eventos da spec, seção 5; nenhum dado digitado pelo usuário vai junto; linha de privacidade no rodapé. Critérios de aceite serão fechados com a ferramenta escolhida.

## H5b · Ressalvas do gate H4/H5

Origem: gate da Quinn de H4 e H5 (14/12, 09:29). Branch `fix/H5b-ressalvas-gate`, worktree `~/fabrica/.worktrees/cdp-h5b`, de `fix/H5-motivo-abas` (52a6134). Arquivos: `index.html`, `tests/h5b-ressalvas.test.js`, `PROGRESS.md`.

Mudança: (a) as abas desabilitadas por lotação ganham `aria-describedby="aviso-lotacao"` só na etapa 2, onde `#aviso-lotacao` existe; `title` e `disabled`/`aria-disabled` continuam em todas as etapas. (b) `modalidadePelaData` confere ano, mês e dia depois de montar o `Date`; data que não existe devolve `null`.

Critérios de aceite:
1. 125 pessoas, etapa 1: abas 3–5 com `disabled` e `title`, sem `aria-describedby`; nenhum `aria-describedby` da página aponta para id inexistente.
2. 125 pessoas, etapa 2: abas 3–5 com `aria-describedby="aviso-lotacao"`; `#aviso-lotacao` existe.
3. `modalidadePelaData("confra-social", "2027-02-30")`, `"2027-13-01"`, `"abc"` e `""` devolvem `null`; `"2027-01-16"` é `confra-sabado`; `"2028-02-29"` (terça) é `confra-semana`.
4. `sh tests/run.sh` sai 0, com regressão, H1–H5 e H5b verdes; `tests/calculo-regressao.test.js` idêntico à base.
