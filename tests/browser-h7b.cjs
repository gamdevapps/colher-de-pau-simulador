const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const baseUrl = process.env.H7B_URL || "http://localhost:4178";
const evidenceDir = process.env.H7B_EVIDENCE_DIR || "evidence/h7b";
fs.mkdirSync(evidenceDir, { recursive: true });

async function pageWithDate(browser, vp, isoDate) {
  const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 1 });
  await page.addInitScript(date => {
    const NativeDate = Date;
    class FixedDate extends NativeDate {
      constructor(...args) { super(...(args.length ? args : [date + "T12:00:00Z"])); }
      static now() { return new NativeDate(date + "T12:00:00Z").getTime(); }
    }
    window.Date = FixedDate;
  }, isoDate);
  await page.goto(baseUrl);
  await page.locator("#btn-start-sim").click();
  await page.waitForTimeout(500);
  return page;
}

(async () => {
  const failures = [];
  const browser = await chromium.launch({ headless: true });
  try {
    const viewports = [{ width: 320, height: 568 }, { width: 375, height: 667 }, { width: 390, height: 844 }, { width: 1440, height: 900 }];
    for (const vp of viewports) {
      for (const pos of [110, 250, 400, 520]) {
        const page = await pageWithDate(browser, vp, "2026-12-14");
        await page.evaluate(p => {
          document.body.style.paddingBottom = "1200px";
          const r = document.querySelector("#input-date").getBoundingClientRect();
          window.scrollTo(0, scrollY + r.top - p);
        }, pos);
        await page.waitForTimeout(100);
        await page.locator("#input-date").evaluate(input => {
          input.value = "2028-01-01";
          input.dispatchEvent(new Event("change", { bubbles: true }));
        });
        await page.waitForTimeout(250);
        const b = await page.evaluate(() => {
          const n = document.querySelector("#aviso-data-sem-tabela");
          if (!n) return { sem: true };
          const r = n.getBoundingClientRect();
          const nav = document.querySelector("#simulador-inicio").getBoundingClientRect();
          const bar = document.querySelector(".mobile-sticky-bar");
          const barVisible = bar && getComputedStyle(bar).display !== "none";
          return { top: r.top, bottom: r.bottom, navBottom: nav.bottom, barTop: barVisible ? bar.getBoundingClientRect().top : innerHeight };
        });
        const tag = `${vp.width}x${vp.height}@${pos}`;
        console.log(tag, JSON.stringify(b));
        if (b.sem) failures.push(`${tag}: aviso ausente`);
        else {
          if (b.top < b.navBottom - 0.5) failures.push(`${tag}: aviso (top ${b.top.toFixed(1)}) sob a barra de etapas (bottom ${b.navBottom.toFixed(1)})`);
          if (b.bottom > b.barTop + 0.5) failures.push(`${tag}: aviso (bottom ${b.bottom.toFixed(1)}) sob a barra inferior (top ${b.barTop.toFixed(1)})`);
        }
        if (pos === 250 && vp.width === 375) await page.screenshot({ path: path.join(evidenceDir, "aviso-375-pos250.png") });
        await page.close();
      }
    }

    for (const width of [375, 1440]) {
      const page = await pageWithDate(browser, { width, height: width < 640 ? 667 : 900 }, "2028-01-02");
      await page.waitForSelector("#aviso-tabela-indisponivel");
      for (const id of ["btn-next", "sticky-next"]) {
        const button = page.locator(`#${id}`);
        assert.equal(await button.isDisabled(), true, `${width}px: #${id} deve permanecer desabilitado`);
        assert.equal(await button.getAttribute("aria-disabled"), "true");
        assert.equal(await button.getAttribute("aria-describedby"), "aviso-tabela-indisponivel");
        await button.evaluate(el => el.focus());
        await page.keyboard.press("Enter");
        await page.keyboard.press("Space");
        await button.evaluate(el => el.click());
        assert.match(await page.locator(".stepper-mobile-top").innerText(), /Passo 1 de 5/);
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
  if (failures.length) throw new Error(failures.join("\n"));
  console.log("H7b navegador: todos os estados verificados");
})().catch(error => { console.error(error); process.exit(1); });
