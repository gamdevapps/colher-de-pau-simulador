# PROGRESS · Simulador Colher de Pau

Fonte da verdade do andamento. Status: `todo`, `doing`, `review` (aguardando gate da Quinn), `done` (PASS da Quinn), `blocked`.

```json
{
  "projeto": "colher-de-pau-simulador",
  "spec": "docs/spec.md v0.3",
  "base": "e4b3115",
  "atualizado": "2026-12-14T09:45-03:00",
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
      "titulo": "Ressalvas do gate H4/H5 (aria-describedby pendurado; data inválida em modalidadePelaData)",
      "dono": "bia",
      "branch": "fix/H5b-ressalvas-gate",
      "status": "review",
      "commit": "ver git log (um commit sobre 52a6134, no worktree ~/fabrica/.worktrees/cdp-h5b)",
      "gate": null,
      "testes": "RED: H5b.1 aba 3 com aria-describedby na etapa 1; H5b.1b aria-describedby pendurado na etapa 1; H5b.3 modalidadePelaData('confra-social','2027-02-30') veio confra-semana (esperado null). GREEN: 6/6 em H5b; run.sh inteiro saiu 0 (regressão 10/10, H1 6/6, H2 10/10, H3 9/9, H4 9/9, H5 3/3, H5b 6/6)"
      "id": "S1",
      "titulo": "Spec v0.3: regras confirmadas pelo Gustavo (P1-P5), H6-H8, ADR-8 e ADR-9",
      "dono": "theo",
      "branch": "docs/spec-v0.3",
      "status": "done",
      "commit": null,
      "testes": "só documentação; run.sh sem mudança de código"
    },
    {
      "id": "H6",
      "titulo": "Garçom extra conta só adultos",
      "dono": "bia",
      "branch": "fix/H6-garcom-so-adultos",
      "status": "todo",
      "commit": null,
      "gate": null,
      "testes": null,
      "bloqueia_publicacao": true
    },
    {
      "id": "H7",
      "titulo": "Tabela 2027 só para 2027 (data posterior: consulte a Colher de Pau)",
      "dono": "bia",
      "branch": "fix/H7-tabela-2027",
      "status": "todo",
      "commit": null,
      "gate": null,
      "testes": null,
      "bloqueia_publicacao": true
    },
    {
      "id": "H8",
      "titulo": "Música sem limite de horário (galeria)",
      "dono": "bia",
      "branch": "fix/H8-musica-salao",
      "status": "todo",
      "commit": null,
      "gate": null,
      "testes": null
    },
    {
      "id": "M1",
      "titulo": "Medir o funil",
      "dono": null,
      "branch": null,
      "status": "blocked",
      "bloqueio": "Gustavo escolher ferramenta e custo (spec P7)"
    }
  ],
  "pendencias_gustavo": [
    "P6",
    "P7"
  ],
  "regras_confirmadas": "P1-P5 respondidas pelo Gustavo em 14/12 09:25 (spec seção 7)"
}
```
