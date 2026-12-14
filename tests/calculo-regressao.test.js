// Trava o comportamento do cálculo (commit e4b3115; E e G atualizados em H6 pela regra P2, ADR-8: garçom extra conta só adultos).
// Regras confirmadas pelo Gustavo (P1 a P5 em docs/spec.md). Mudar um valor daqui exige decisão registrada na spec.
const base = { period: "2027", categoryId: "casamento", modalityId: "casamento-completo", menuId: "menu-01", adults: 60, childrenHalf: 0, childrenFree: 0 };
function quote(patch) { Object.assign(state, base, patch || {}); return computeQuote(); }
const casos = [
  // nome, patch, total convidados, desconto, locação final, buffet, garçons extras, total, sinal, acima da lotação
  ["A 60 adultos, casamento 2027", {}, 60, null, 3500, 5400, 1, 9050, 1050, false],
  ["B 60 adultos + 1 criança 6-10 (60,5 sem desconto, P1)", { childrenHalf: 1 }, 61, null, 3500, 5445, 1, 9095, 1050, false],
  ["C 61 adultos sai mais barato que 60 (P1)", { adults: 61 }, 61, "5% (>60 buffets)", 3325, 5490, 1, 8965, 997.5, false],
  ["D 10 adultos cobra mínimo de 20 buffets", { adults: 10 }, 10, null, 3500, 1800, 0, 5300, 1050, false],
  ["E 100 adultos + 25 bebês: acima de 120 (H6: bebê não conta pro garçom, 4 → 3)", { adults: 100, childrenFree: 25 }, 125, "10% (>80 buffets)", 3150, 9000, 3, 12600, 945, true],
  ["F só locação, 100 adultos", { adults: 100, menuId: "somente-locacao" }, 100, null, 3500, 0, 3, 3950, 1050, false],
  ["G 50 adultos + 1 bebê não cobra garçom extra (H6, P2: só adultos)", { adults: 50, childrenFree: 1 }, 51, null, 3500, 4500, 0, 8000, 1050, false],
  ["H confra dia útil, 49,5 equivalentes", { categoryId: "confra-social", modalityId: "confra-semana", adults: 49, childrenHalf: 1 }, 50, null, 1500, 4455, 0, 5955, 450, false],
  ["I promoção 2026 sábado, 85 adultos", { period: "2026", promo2026ModalityId: "2026-sabado", adults: 85 }, 85, "20% (>80 buffets)", 1200, 7650, 2, 9150, 360, false]
];
casos.forEach(([nome, patch, conv, desc, loc, buffet, garcons, total, sinal, over]) => {
  test(nome, () => {
    const q = quote(patch);
    eq(q.totalGuests, conv, "convidados");
    eq(q.appliedDiscount ? q.appliedDiscount.label : null, desc, "desconto");
    eq(q.finalRental, loc, "locação final");
    eq(q.buffetSubtotal, buffet, "buffet");
    eq(q.extraWaitersCount, garcons, "garçons extras");
    eq(q.totalEstimated, total, "total");
    eq(q.depositAmount, sinal, "sinal (30% só da locação, P3)");
    eq(q.overCapacity, over, "acima da lotação");
  });
});
test("as 5 etapas renderizam sem erro", () => {
  for (let s = 1; s <= 5; s++) { state.step = s; render(); ok(__el("step-container").innerHTML.length > 500, "etapa " + s + " vazia"); }
});
