const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const baseUrl = process.env.H7B_URL || "http://localhost:4178";
const evidenceDir = process.env.H7B_EVIDENCE_DIR || "evidence/h7b";
const stage = process.env.H7B_STAGE || "capture";
const fs = require("node:fs");
const path = require("node:path");
fs.mkdirSync(evidenceDir, { recursive: true });

async function pageWithDate(browser, width, isoDate) {
  const page = await browser.newPage({ viewport: { width, height: width < 640 ? 667 : 900 }, deviceScaleFactor: 1 });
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

async function setUnavailableDate(page) {
  await page.locator("#input-date").evaluate(input => {
    input.value = "2028-01-01";
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await page.waitForTimeout(50);
  return page.getByText("Ainda não temos tabela de preços para essa data", { exact: false });
}

(async () => {
  const failures = [];
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [375, 1440]) {
      const page = await pageWithDate(browser, width, "2026-12-14");
      const notice = await setUnavailableDate(page);
      assert.equal(await notice.count(), 1, `${width}px: aviso da data recusada deve aparecer`);

      if (width === 375) {
        await page.evaluate(() => { document.body.style.paddingBottom = "200px"; });
        if (stage === "red") {
          await page.addStyleTag({ content: "#aviso-data-sem-tabela { margin-top: 0 !important; }" });
          await notice.evaluate(el => {
            const alert = el.closest(".notice-danger");
            window.scrollTo(0, window.scrollY + alert.getBoundingClientRect().top - 54.6);
          });
        }
      }
      await page.waitForTimeout(50);
      const bounds = await page.evaluate(() => {
        const noticeRect = document.querySelector(".notice-danger").getBoundingClientRect();
        const navRect = document.querySelector("#simulador-inicio").getBoundingClientRect();
        return { noticeTop: noticeRect.top, noticeBottom: noticeRect.bottom, navBottom: navRect.bottom, viewportHeight: innerHeight, scrollY };
      });
      console.log(`${width}px ${stage}: ${JSON.stringify(bounds)}`);
      await page.screenshot({ path: path.join(evidenceDir, `date-warning-${width}-${stage}.png`) });
      if (bounds.noticeTop < bounds.navBottom) failures.push(`${width}px: aviso começa em y=${bounds.noticeTop.toFixed(1)} atrás da navegação que termina em y=${bounds.navBottom.toFixed(1)}`);
      if (bounds.noticeBottom > bounds.viewportHeight) failures.push(`${width}px: aviso passa da área visível`);
      if (stage !== "red" && bounds.scrollY !== 0) failures.push(`${width}px: validação GREEN exige scrollY=0, observado ${bounds.scrollY}`);
      await page.close();
    }

    for (const width of [375, 1440]) {
      const page = await pageWithDate(browser, width, "2028-01-02");
      await page.waitForSelector("#aviso-tabela-indisponivel");
      for (const id of ["btn-next", "sticky-next"]) {
        const button = page.locator(`#${id}`);
        assert.equal(await button.isDisabled(), true, `${width}px: #${id} deve permanecer desabilitado`);
        assert.equal(await button.getAttribute("aria-disabled"), "true", `${width}px: #${id} deve expor aria-disabled`);
        assert.equal(await button.getAttribute("aria-describedby"), "aviso-tabela-indisponivel", `${width}px: #${id} deve apontar o motivo acessível`);
        await button.evaluate(el => el.focus());
        await page.keyboard.press("Enter");
        await page.keyboard.press("Space");
        await button.evaluate(el => el.click());
        assert.match(await page.locator(".stepper-mobile-top").innerText(), /Passo 1 de 5/ , `${width}px: teclado/clique não pode avançar`);
      }
      await page.screenshot({ path: path.join(evidenceDir, `no-table-${width}-${stage}.png`) });
      await page.close();
    }
  } finally {
    await browser.close();
  }
  if (failures.length) throw new Error(failures.join("\\n"));
  console.log("H7b navegador: todos os estados verificados");
})().catch(error => {
  console.error(error);
  process.exit(1);
});
