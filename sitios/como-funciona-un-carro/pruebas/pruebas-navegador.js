// Pruebas en navegador con Playwright. Uso: node pruebas/pruebas-navegador.js [--rapido]
const { chromium } = require("playwright");
const path = require("path"), { cargar } = require("./cargar");
const URL = "file://" + path.join(__dirname, "..", "index.html");
const w = cargar(), C = w.CURSO, rapido = process.argv.includes("--rapido");
let errores = 0; function mal(m) { errores++; console.log("✗ " + m); }
async function responderTodo(p, sel) {
  for (const q of await p.$$(sel + " .preg-q")) {
    if (await q.$(".opc")) await (await q.$(".opc")).click();
    else if (await q.$("input[type=text]")) { await (await q.$("input[type=text]")).fill("5"); await (await q.$(".comp")).click(); }
    else if (await q.$("select")) { for (const s of await q.$$("select")) await s.selectOption({ index: 1 }); await (await q.$(".comp")).click(); }
    else if (await q.$(".comp")) await (await q.$(".comp")).click();
    else if (await q.$(".hot")) await q.$eval(".hot", e => e.dispatchEvent(new MouseEvent("click", { bubbles: true })));
  }
}
(async () => {
  const nav = await chromium.launch();
  const rutas = ["#/", "#/curso", "#/curso#nivel-3", "#/rutas", "#/progreso", "#/ajustes", "#/acerca", "#/herramientas", "#/simulaciones", "#/calculadoras", "#/garaje", "#/buscar", "#/buscar/balatas", "#/buscar/P0300", "#/glosario", "#/testigos", "#/obd", "#/fallas", "#/listas", "#/personajes", "#/linea-de-tiempo", "#/formulas", "#/practicas", "#/practicas/a", "#/hazlo-tu", "#/proyectos", "#/examen", "#/certificado/n1"];
  C.modulos.forEach(m => { rutas.push("#/modulo/" + m.id); if (m.n !== 24) rutas.push("#/quiz/" + m.id); m.lecciones.forEach(l => rutas.push("#/leccion/" + l.id)); });
  Object.keys(C.sims).forEach(k => rutas.push("#/simulacion/" + k)); Object.keys(C.calcs).forEach(k => rutas.push("#/calculadora/" + k));
  (w.TESTIGOS || []).slice(0, 5).forEach(t => rutas.push("#/testigos/" + t.id)); (w.OBD || []).slice(0, 5).forEach(o => rutas.push("#/obd/" + o.c)); (w.FALLAS || []).slice(0, 5).forEach(f => rutas.push("#/fallas/" + f.id)); (w.LISTAS || []).forEach(l => rutas.push("#/listas/" + l.id)); (w.PERSONAJES || []).slice(0, 3).forEach(p => rutas.push("#/personajes/" + p.id)); (w.PROYECTOS || []).forEach(p => rutas.push("#/proyectos/" + p.id));
  (w.GLOSARIO || []).slice(0, 3).forEach(g => rutas.push("#/glosario/" + w.Buscador.norm(g.t).replace(/ /g, "-")));
  for (const [nombre, vp] of [["móvil", { width: 390, height: 844 }], ["PC", { width: 1366, height: 768 }]]) {
    const ctx = await nav.newContext({ viewport: vp }), p = await ctx.newPage(), errs = [];
    p.on("pageerror", e => errs.push(e.message)); p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
    await p.goto(URL); await p.waitForSelector("#app h1");
    const lista = rapido ? rutas.filter((r, i) => i % 5 === 0 || !r.includes("leccion")) : nombre === "PC" ? rutas.filter((r, i) => i % 3 === 0 || !r.includes("leccion")) : rutas;
    for (const r of lista) {
      errs.length = 0;
      await p.evaluate(h => { location.hash = h; }, r); await p.waitForTimeout(r.includes("simulacion") ? 300 : 40);
      const info = await p.evaluate(() => ({ h1: !!document.querySelector("#app h1"), ancho: document.documentElement.scrollWidth, vista: window.innerWidth, noEnc: /Página no encontrada|Algo salió mal/.test(document.getElementById("app").textContent) }));
      if (!info.h1 || info.noEnc) mal(nombre + " " + r + ": la página no se mostró bien");
      if (info.ancho > info.vista + 1) mal(nombre + " " + r + ": desplazamiento horizontal (" + info.ancho + " > " + info.vista + ")");
      if (errs.length) mal(nombre + " " + r + ": " + errs.join(" | "));
    }
    console.log("✓ " + nombre + ": " + lista.length + " rutas revisadas");
    await ctx.close();
  }
  // Funciones: tema, progreso, buscador, quizzes, calculadoras, simulaciones, garaje.
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage(), errs = [];
  p.on("pageerror", e => errs.push(e.message));
  await p.goto(URL + "#/"); await p.waitForSelector("#app h1");
  const fondo = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await p.click("#tema"); const t1 = await p.evaluate(() => document.documentElement.getAttribute("data-theme"));
  const fondo2 = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  if (fondo === fondo2) mal("El cambio de tema no cambia los colores");
  await p.reload(); await p.waitForSelector("#app h1"); const t2 = await p.evaluate(() => document.documentElement.getAttribute("data-theme"));
  if (!t1 || t1 !== t2) mal("El tema no se guarda (" + t1 + " / " + t2 + ")");
  await p.evaluate(() => { location.hash = "#/leccion/0.1"; }); await p.waitForSelector("#mini .preg-q");
  const nq = await p.$$eval("#mini .preg-q", a => a.length); if (nq !== 5) mal("El mini-quiz no tiene 5 preguntas");
  await responderTodo(p, "#mini"); await p.waitForSelector("#mini .resultado");
  await p.reload(); await p.waitForSelector("#app h1");
  if (!(await p.evaluate(() => window.Progreso.leccionHecha("0.1")))) mal("La lección no queda guardada como completada tras recargar");
  await p.fill("#q", "pastillas"); await p.waitForTimeout(150);
  if ((await p.$$eval("#sugerencias a", a => a.length)) < 2) mal("El buscador en vivo no muestra sugerencias");
  if (w.OBD && w.OBD.length) { await p.fill("#q", "P0300"); await p.waitForTimeout(150); if (!/Respuesta rápida/.test(await p.$eval("#sugerencias", e => e.textContent))) mal("El buscador no da respuesta rápida para P0300"); }
  await p.fill("#q", "");
  const mq = C.modulos.length > 1 ? "m1" : "m0";
  await p.evaluate(h => { location.hash = h; }, "#/quiz/" + mq); await p.waitForSelector("#qz .preg-q");
  await responderTodo(p, "#qz"); await p.waitForSelector("#qres .resultado", { timeout: 5000 }).catch(() => mal("El quiz de módulo no muestra resultado"));
  if (!(await p.evaluate(m => window.Progreso.quiz(m), mq))) mal("El quiz de módulo no se guarda");
  await p.evaluate(() => { location.hash = "#/calculadora/C5"; }); await p.waitForSelector(".salida");
  const sal = await p.$eval(".salida", e => e.textContent); if (!/631,9/.test(sal)) mal("La calculadora C5 no muestra 631,9 mm: " + sal.slice(0, 80));
  await p.fill("[data-id=a1]", "215"); await p.waitForTimeout(50); if ((await p.$eval(".salida", e => e.textContent)) === sal) mal("La calculadora no se actualiza al escribir");
  await p.evaluate(() => { location.hash = "#/simulacion/S2"; }); await p.waitForTimeout(600);
  const l1 = await p.$eval("#s2l", e => e.textContent); await p.click("#s2s"); const l2 = await p.$eval("#s2l", e => e.textContent); if (l1 === l2) mal("La simulación S2 no avanza");
  await p.evaluate(() => { location.hash = "#/garaje"; }); await p.waitForSelector("#fcarro");
  await p.fill("#fcarro [name=alias]", "Prueba"); await p.fill("#fcarro [name=km]", "45000"); await p.click("#fcarro button");
  await p.waitForSelector("#fserv"); await p.check("#fserv input[value=aceite]"); await p.click("#fserv button"); await p.waitForTimeout(150);
  await p.reload(); await p.waitForSelector("#app h1");
  if (!(await p.evaluate(() => window.Garaje.carros().length && window.Garaje.carros()[0].servicios.length))) mal("Mi garaje no guarda el carro y el servicio");
  const exp = await p.evaluate(() => JSON.parse(window.Progreso.exportar())); if (!exp.progreso || !exp.garaje) mal("La exportación no incluye progreso y garaje");
  if (errs.length) mal("Errores durante las pruebas de funciones: " + errs.join(" | "));
  await nav.close();
  console.log(errores ? "\n" + errores + " error(es) en el navegador." : "✓ Navegador: todo funciona sin errores.");
  process.exit(errores ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
