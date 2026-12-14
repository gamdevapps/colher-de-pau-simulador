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

## M1 · Medir o funil (bloqueada: aguarda P7)

Só depois de o Gustavo escolher a ferramenta. Esboço: `registrar(evento)` no-op sem configuração; eventos da spec, seção 5; nenhum dado digitado pelo usuário vai junto; linha de privacidade no rodapé. Critérios de aceite serão fechados com a ferramenta escolhida.
