// Prueba en navegador con Playwright (Chromium): todas las rutas sin errores, móvil y PC sin desplazamiento
// horizontal, tema claro/oscuro, progreso guardado, buscador, quizzes, calculadoras, simulaciones y herramientas.
// Ejecutar desde la carpeta del sitio: node pruebas/pruebas-navegador.js
"use strict";
const path = require("path");
const { chromium } = require("playwright");
const { cargar } = require("./cargar.js");
const URL_BASE = "file://" + path.join(__dirname, "..", "index.html");
const { ctx } = cargar();
const C = ctx.CURSO;
let ok = 0, fallos = 0;
function check(c, m) { if (c) ok++; else { fallos++; console.log("✗ " + m); } }
(async () => {
  const nav = await chromium.launch();
  for (const tam of [{ n: "móvil", w: 390, h: 844 }, { n: "PC", w: 1366, h: 768 }]) {
    const pag = await nav.newPage({ viewport: { width: tam.w, height: tam.h } });
    const errores = []; pag.on("pageerror", e => errores.push(e.message)); pag.on("console", m => { if (m.type() === "error") errores.push(m.text()); });
    await pag.goto(URL_BASE);
    await pag.waitForSelector(".hero");
    // Aviso médico de primera visita
    check(await pag.isVisible(".modal"), tam.n + ": aparece el aviso médico de primera visita");
    await pag.click("#aviso-ok");
    check(!(await pag.isVisible(".modal")), tam.n + ": el aviso se cierra");
    const rutas = ["", "curso", "progreso", "examenes", "examen-nivel/2", "examen-final", "certificado", "herramientas", "simulaciones", "calculadoras", "mis-herramientas", "glosario", "mitos", "cuando-consultar", "pedir-ayuda", "fuentes", "ajustes", "acerca", "buscar?q=cafeína", "buscar?q=gaseosa&tipo=leccion"];
    C.modulos.forEach(m => { rutas.push("modulo/" + m.id, "quiz/" + m.id); });
    const lecs = []; C.modulos.forEach(m => m.lecciones.forEach(l => lecs.push(l.id)));
    lecs.forEach(id => rutas.push("leccion/" + id));
    Object.keys(C.sims).forEach(k => rutas.push("simulacion/" + k));
    Object.keys(C.calcs).forEach(k => rutas.push("calculadora/" + k));
    Object.keys(C.herrs).forEach(k => rutas.push("herramienta/" + k));
    let anchas = 0;
    for (const r of rutas) {
      await pag.evaluate(h => { location.hash = h; }, "#/" + r);
      await pag.waitForTimeout(25);
      const t = await pag.textContent("#app");
      if (/Página no encontrada/.test(t)) { check(false, tam.n + ": ruta no encontrada #/" + r); }
      const ancho = await pag.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (ancho > 1) { anchas++; if (anchas < 6) console.log("  desplazamiento horizontal de " + ancho + " px en #/" + r + " (" + tam.n + ")"); }
    }
    check(anchas === 0, tam.n + ": sin desplazamiento horizontal en " + rutas.length + " rutas");
    check(errores.length === 0, tam.n + ": sin errores de JavaScript (" + errores.slice(0, 3).join(" | ") + ")");
    // Lección: aviso, partes y mini-quiz
    await pag.evaluate(() => { location.hash = "#/leccion/3-4"; }); await pag.waitForSelector(".quiz");
    check(await pag.isVisible(".franja-medica"), tam.n + ": franja de aviso médico en la lección");
    check((await pag.$$("section h2")).length >= 9, tam.n + ": la lección tiene sus secciones");
    for (let k = 0; k < 5; k++) {
      const q = await pag.$('.quiz-cont .q[data-k="' + k + '"]');
      const op = await q.$(".opcion"); if (op) { await op.click(); continue; }
      const btn = await q.$(".comprobar"); if (btn) { const sels = await q.$$("select"); for (const s of sels) { const v = await s.$$eval("option", o => o[1].value); await s.selectOption(v); } await btn.click(); continue; }
      const z = await q.$(".zona"); if (z) await z.click();
    }
    check(await pag.isVisible(".quiz-cont .resultado-quiz"), tam.n + ": el mini-quiz muestra el resultado");
    await pag.evaluate(() => document.getElementById("final-leccion").scrollIntoView()); await pag.waitForTimeout(150);
    check(/Completada/.test(await pag.textContent("#estado-l")), tam.n + ": la lección queda completada");
    // Progreso persiste tras recargar
    await pag.reload(); await pag.waitForSelector(".quiz");
    const prog = await pag.evaluate(() => JSON.parse(localStorage.getItem("cuerpo-humano-progreso-v1")));
    check(prog && prog.lecciones["3-4"] && prog.lecciones["3-4"].completada, tam.n + ": el progreso se guarda en localStorage");
    await pag.evaluate(() => { location.hash = "#/curso"; }); await pag.waitForTimeout(50);
    check((await pag.$$(".barra")).length >= 13, tam.n + ": barras de progreso por módulo y del curso");
    // Quiz de módulo
    await pag.evaluate(() => { location.hash = "#/quiz/m3"; }); await pag.waitForSelector("#qz .q");
    const n = (await pag.$$("#qz .q")).length;
    check(n === 15, tam.n + ": el quiz de M3 tiene 15 preguntas");
    for (let k = 0; k < n; k++) {
      const q = await pag.$('#qz .q[data-k="' + k + '"]');
      const op = await q.$(".opcion"); if (op) { await op.click(); continue; }
      const sels = await q.$$("select"); for (const s of sels) { const v = await s.$$eval("option", o => o[1].value); await s.selectOption(v); }
      const btn = await q.$(".comprobar"); if (btn) { await btn.click(); continue; }
      const z = await q.$(".zona"); if (z) await z.click();
    }
    await pag.click("#qz .calificar");
    check(await pag.isVisible("#qz .resultado-quiz"), tam.n + ": el quiz de módulo se califica");
    // Buscador en vivo
    await pag.evaluate(() => { location.hash = "#/"; });
    if (tam.w < 600) { /* el buscador está visible en la cabecera también en móvil */ }
    await pag.fill("#q", "zumo"); await pag.waitForTimeout(100);
    check(await pag.isVisible("#sugerencias a"), tam.n + ": sugerencias en vivo del buscador");
    // Calculadora y simulación
    await pag.evaluate(() => { location.hash = "#/calculadora/C1"; }); await pag.waitForSelector("#cont button");
    await pag.click("#cont button");
    check(/21:15/.test(await pag.textContent("#cont .salida")), tam.n + ": la calculadora de ciclos responde");
    await pag.evaluate(() => { location.hash = "#/simulacion/S7"; }); await pag.waitForSelector(".s7add");
    await pag.click(".s7add");
    check(/quedan unos/.test(await pag.textContent(".s7txt")), tam.n + ": la simulación de cafeína responde");
    await pag.evaluate(() => { location.hash = "#/herramienta/H5"; }); await pag.waitForSelector("#h5h0");
    await pag.fill("#h5h0", "Caminar 20 minutos"); await pag.check('input[data-k="0-0"]');
    check(/Casillas marcadas: 1/.test(await pag.textContent(".h5r")), tam.n + ": el plan de 30 días registra casillas");
    // Tema
    const antes = await pag.evaluate(() => getComputedStyle(document.body).backgroundColor);
    await pag.click("#tema"); await pag.waitForTimeout(50);
    const despues = await pag.evaluate(() => getComputedStyle(document.body).backgroundColor);
    check(antes !== despues, tam.n + ": cambia entre modo claro y oscuro");
    if (tam.n === "móvil") {
      await pag.evaluate(() => { location.hash = "#/leccion/6-5"; }); await pag.waitForTimeout(100);
      await pag.screenshot({ path: process.env.CAPTURA || path.join(require("os").tmpdir(), "captura-movil.png") }).catch(() => {});
    }
    await pag.close();
  }
  await nav.close();
  console.log("\nPruebas de navegador: " + ok + " correctas, " + fallos + " fallidas.");
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
