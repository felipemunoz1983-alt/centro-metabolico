// Exporta las 7 láminas a png/. Necesita Playwright y Edge (ver LEEME.md).
const { chromium } = require("playwright");
const { pathToFileURL } = require("url");
const path = require("path");

(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto(pathToFileURL(path.join(__dirname, "carrusel.html")).href, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const info = await p.evaluate(() =>
    [...document.querySelectorAll(".l")].map((l) => ({
      finTexto: Math.round(l.querySelector(".txt").getBoundingClientRect().bottom - l.getBoundingClientRect().top),
      ancho: l.scrollWidth,
      fotosOk: [...l.querySelectorAll("img")].every((i) => i.naturalWidth > 0),
    })),
  );
  console.table(info);
  const laminas = await p.$$(".l");
  for (let i = 0; i < laminas.length; i++)
    await laminas[i].screenshot({ path: path.join(__dirname, "png", `${i + 1}.png`) });
  await b.close();
})();
