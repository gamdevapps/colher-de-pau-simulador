# Simulador Colher de Pau · instruções para agentes

Projeto da fábrica (prioridade nº 1 desde 14/12/2026). Regras gerais em `~/fabrica/AGENTS.md`: leia as receitas da sua função antes da primeira decisão e registre o uso.

- O que é: página estática (`index.html`, JS inline, sem build) que monta orçamento de eventos fechados até 120 pessoas e termina num link `wa.me`.
- Spec: `docs/spec.md`. Tarefas e critérios de aceite: `docs/tasks.md`. Estado: `PROGRESS.md`. Mudança de contrato, de regra de preço ou de escopo passa pelo Theo.
- Testes: `sh tests/run.sh` (JavaScriptCore do macOS, sem Node). Tem de sair 0 antes de qualquer "pronto". `tests/calculo-regressao.test.js` trava o cálculo atual: não altere sem decisão registrada na spec.
- Git: uma branch e um commit por tarefa, só local. **Nada de push, PR remoto ou deploy** sem ok do Gustavo. Não apague arquivos de `assets/`.
- Regras de preço ainda não confirmadas (spec, seção 7): não mude o comportamento delas.
- Sem dados pessoais em logs, medições ou testes.
- Ao terminar uma tarefa: atualize `PROGRESS.md` (status, branch, hash, saída do `tests/run.sh`) e peça o gate da Quinn.
