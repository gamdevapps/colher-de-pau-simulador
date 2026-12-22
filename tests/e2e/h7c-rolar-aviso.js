// H7c · regressão visual: ao recusar uma data sem tabela, o aviso fica inteiro visível
// (abaixo da barra de etapas, acima da barra fixa), com o campo a 30%/50%/70% da tela.
// Uso: node tests/e2e/h7c-rolar-aviso.js   (precisa do playwright; PLAYWRIGHT_PATH opcional)
const path = require("path");
const pw = require(process.env.PLAYWRIGHT_PATH || "playwright");
const url = "file://" + path.resolve(__dirname, "../../completo.html");
let falhas = 0;
(async () => {
  const b = await pw.chromium.launch();
  for (const [w, h] of [[375, 667], [320, 568]]) {
    for (const frac of [0.3, 0.5, 0.7]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
      const p = await ctx.newPage();
      await p.goto(url);
      await p.evaluate((f) => { const r = document.getElementById("input-date").getBoundingClientRect(); scrollTo(0, scrollY + r.top - innerHeight * f); }, frac);
      await p.fill("#input-date", "2028-01-01");
      await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const a = document.getElementById("aviso-data-sem-tabela");
        const ra = a.getBoundingClientRect();
        const top = document.querySelector(".stepper-wrap").getBoundingClientRect().bottom;
        const bar = document.getElementById("mobile-sticky-bar").getBoundingClientRect().top;
        const hit = (x, y) => a.contains(document.elementFromPoint(x, y));
        return { t: ra.top, b: ra.bottom, topBar: top, botBar: bar, foco: document.activeElement === a,
          livre: hit(ra.left + 10, ra.top + 3) && hit(ra.left + 10, ra.bottom - 3), hscroll: document.documentElement.scrollWidth > innerWidth };
      });
      const ok = r.t >= r.topBar && r.b <= r.botBar && r.livre && r.foco && !r.hscroll;
      if (!ok) falhas++;
      console.log(ok ? "OK  " : "FAIL", w + "px campo a " + frac * 100 + "%", JSON.stringify(r));
      await ctx.close();
    }
  }
  await b.close();
  process.exit(falhas ? 1 : 0);
})();
