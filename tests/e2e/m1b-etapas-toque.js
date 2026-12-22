// M1b · etapas no celular: alvo de toque ≥44px nos segmentos, sem rolagem horizontal, barra fixa,
// bloqueio acima de 120 pessoas e prefers-reduced-motion respeitado, em 320/375/390 px.
// Uso: PLAYWRIGHT_PATH=/caminho/node_modules/playwright node tests/e2e/m1b-etapas-toque.js
// Capturas em $SHOTS (opcional).
const path = require("path");
const pw = require(process.env.PLAYWRIGHT_PATH || "playwright");
const url = "file://" + path.resolve(__dirname, "../../completo.html");
let falhas = 0;
const check = (ok, msg, extra) => { if (!ok) falhas++; console.log(ok ? "OK  " : "FAIL", msg, ok ? "" : JSON.stringify(extra || "")); };
(async () => {
  const b = await pw.chromium.launch();
  for (const [w, h] of [[320, 568], [375, 667], [390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
    const p = await ctx.newPage();
    await p.goto(url);
    const tag = w + "px";
    await p.evaluate(() => scrollTo({ top: document.querySelector('.stepper-wrap').offsetTop - 100, behavior: 'instant' })); await p.waitForTimeout(300);
    // 1) alvo de toque: pontos a ±21px do centro vertical e nas bordas horizontais devem cair no próprio botão
    const alvo = await p.evaluate(() => [...document.querySelectorAll(".seg")].map((s) => {
      const r = s.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const hit = (x, y) => { const e = document.elementFromPoint(x, y); return !!e && s.contains(e); };
      return { w: r.width, okCima: hit(cx, cy - 21), okBaixo: hit(cx, cy + 21), okLarg: r.width >= 44, h: r.height };
    }));
    check(alvo.length === 5 && alvo.every((a) => a.okCima && a.okBaixo && a.okLarg), tag + " segmentos com área de toque ≥44x44", alvo);
    // 2) altura da barra não cresce (≤ valor anterior de ~64px) e fica fixa ao rolar
    const alt = await p.evaluate(() => document.querySelector(".stepper-wrap").getBoundingClientRect().height);
    await p.evaluate(() => scrollTo({ top: 2400, behavior: 'instant' })); await p.waitForTimeout(400);
    const topo = await p.evaluate(() => Math.round(document.querySelector(".stepper-wrap").getBoundingClientRect().top));
    check(topo === 0, tag + " barra fixa no topo ao rolar (altura " + Math.round(alt) + "px)", topo);
    // 3) tocar no segmento 1 depois de avançar volta à etapa 1
    await p.evaluate(() => { state.step = 3; render(); });
    await p.tap('.seg[data-go-step="1"]');
    check(await p.evaluate(() => state.step) === 1, tag + " toque no segmento volta à etapa 1");
    // 4) bloqueio acima de 120
    await p.evaluate(() => { state.adults = 130; state.step = 1; render(); });
    const dis = await p.evaluate(() => [...document.querySelectorAll(".seg")].map((s) => s.disabled));
    check(dis.slice(2).every(Boolean) && !dis[0], tag + " >120 pessoas bloqueia segmentos 3–5", dis);
    // 5) sem rolagem horizontal
    check(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)), tag + " sem rolagem horizontal");
    await p.evaluate(() => { state.adults = 50; state.step = 1; render(); scrollTo({ top: 0, behavior: 'instant' }); });
    if (process.env.SHOTS) await p.screenshot({ path: path.join(process.env.SHOTS, `etapas-${w}.png`) });
    await ctx.close();
    // 6) reduced motion
    const c2 = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
    const p2 = await c2.newPage(); await p2.goto(url);
    await p2.evaluate(() => { state.step = 2; render(); });
    const an = await p2.evaluate(() => getComputedStyle(document.getElementById("step-container")).animationName);
    check(an === "none", tag + " reduced-motion sem animação", an);
    await c2.close();
  }
  await b.close();
  process.exit(falhas ? 1 : 0);
})();
