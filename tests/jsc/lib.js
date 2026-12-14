// Mini framework de teste para o jsc. Uso: test("nome", () => { eq(a, b); ok(cond, "msg"); });
(function () {
  const initial = JSON.parse(JSON.stringify(state));
  let passed = 0, failed = 0;
  globalThis.__reset = function (patch) {
    Object.keys(state).forEach(k => delete state[k]);
    Object.assign(state, JSON.parse(JSON.stringify(initial)), patch || {});
  };
  globalThis.eq = function (actual, expected, msg) {
    if (actual !== expected) throw new Error((msg ? msg + ": " : "") + "esperado " + JSON.stringify(expected) + ", veio " + JSON.stringify(actual));
  };
  globalThis.ok = function (cond, msg) { if (!cond) throw new Error(msg || "condição falsa"); };
  globalThis.test = function (name, fn) {
    __reset();
    try { fn(); passed++; print("  ok    " + name); }
    catch (e) { failed++; print("  FALHOU " + name + "\n         " + e.message); }
  };
  globalThis.__summary = function () {
    print((failed ? "RESULTADO: FALHOU" : "RESULTADO: OK") + " (" + passed + " ok, " + failed + " falhas)");
  };
})();
