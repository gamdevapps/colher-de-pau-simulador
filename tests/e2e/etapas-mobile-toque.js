// Etapas no celular: alvo de toque >= 44x44, sem rolagem horizontal, barra fixa,
// bloqueio acima de 120 pessoas, prefers-reduced-motion. Também grava capturas.
// Uso: PLAYWRIGHT_PATH=... node tests/e2e/etapas-mobile-toque.js [pastaDeCapturas]
const path = require("path");
const pw = require(process.env.PLAYWRIGHT_PATH || "playwright");
const url = "file://" + path.resolve(__dirname, "../../completo.html");
const outDir = process.argv[2];
let falhas = 0;
const check = (ok, msg, extra) => { if (!ok) falhas++; console.log(ok ? "OK  " : "FAIL", msg, extra === undefined ? "" : JSON.stringify(extra)); };
(async () => {
  const b = await pw.chromium.launch();
  for (const [w, h] of [[320, 568], [375, 667], [390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
    const p = await ctx.newPage();
    await p.goto(url);
    const medir = () => p.evaluate(() => {
      const segs = [...document.querySelectorAll(".seg")].map(s => { const r = s.getBoundingClientRect(); return { w: r.width, h: r.height }; });
      const row = document.querySelector(".seg-row").getBoundingClientRect();
      return { segs, rowH: row.height, hscroll: document.documentElement.scrollWidth > innerWidth,
        wrapTop: document.querySelector(".stepper-wrap").getBoundingClientRect().top };
    });
    let m = await medir();
    check(m.segs.length === 5 && m.segs.every(s => s.w >= 44 && s.h >= 44), `${w}px alvo de toque >= 44x44`, m.segs.map(s => [Math.round(s.w), Math.round(s.h)]));
    check(m.rowH <= 32.5, `${w}px linha dos segmentos não cresceu (rolagem igual)`, m.rowH);
    check(!m.hscroll, `${w}px sem rolagem horizontal`);
    // toque no ponto 6px abaixo e acima da barra visual ainda acerta o segmento
    await p.evaluate(() => { const r = document.querySelector(".stepper-wrap").getBoundingClientRect(); scrollTo(0, scrollY + r.top - 100); });
    await p.waitForTimeout(100);
    const alvo = await p.evaluate(() => { const r = document.querySelectorAll(".seg")[2].getBoundingClientRect(); return { x: r.left + r.width / 2, yTop: r.top + 2, yBot: r.bottom - 2 }; });
    const acerta = await p.evaluate(a => [a.yTop, a.yBot].map(y => document.elementFromPoint(a.x, y).closest(".seg") === document.querySelectorAll(".seg")[2]), alvo);
    check(acerta.every(Boolean), `${w}px toque nas bordas da área acerta o segmento`, acerta);
    // barra fixa após rolar
    await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(100);
    const topo = await p.evaluate(() => document.querySelector(".stepper-wrap").getBoundingClientRect().top);
    check(Math.abs(topo) <= 1, `${w}px barra de etapas fixa no topo ao rolar`, topo);
    // navegação por toque: etapa 1 -> 3 -> 2
    await p.tap(".seg[data-go-step='3']"); await p.waitForTimeout(300);
    check(await p.evaluate(() => state.step) === 3, `${w}px toque no segmento 3 vai à etapa 3`);
    if (outDir) await p.screenshot({ path: path.join(outDir, `etapa3-${w}.png`) });
    // bloqueio > 120
    await p.evaluate(() => { state.step = 2; state.adults = 100; state.childrenHalf = 0; state.childrenFree = 25; render(); });
    await p.waitForTimeout(300);
    const bl = await p.evaluate(() => [...document.querySelectorAll(".seg")].map(s => s.disabled));
    check(JSON.stringify(bl) === JSON.stringify([false, false, true, true, true]), `${w}px >120 pessoas bloqueia segmentos 3-5`, bl);
    if (outDir) await p.screenshot({ path: path.join(outDir, `bloqueio120-${w}.png`) });
    await p.evaluate(() => { state.step = 1; state.adults = 60; state.childrenFree = 3; render(); });
    await p.waitForTimeout(300);
    if (outDir) await p.screenshot({ path: path.join(outDir, `etapa1-${w}.png`) });
    await ctx.close();
  }
  // reduced motion
  const ctx = await b.newContext({ viewport: { width: 375, height: 667 }, isMobile: true, reducedMotion: "reduce" });
  const p = await ctx.newPage(); await p.goto(url);
  await p.evaluate(() => { state.step = 2; render(); });
  const an = await p.evaluate(() => getComputedStyle(document.getElementById("step-container")).animationName);
  check(an === "none", "prefers-reduced-motion desliga o fade", an);
  await b.close();
  process.exit(falhas ? 1 : 0);
})();
