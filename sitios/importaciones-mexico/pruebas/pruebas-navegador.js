// Pruebas en Chromium (Playwright): todas las rutas sin errores ni desbordamiento horizontal (celular y PC),
// tema, progreso, buscador, quizzes, simulador S1, S2, calculadoras y diagramas interactivos.
// Uso: node pruebas/pruebas-navegador.js [carpeta-de-capturas]
"use strict";
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs");
const { cargar } = require("./cargar.js");
const URL0 = "file://" + path.join(__dirname, "..", "index.html");
const CAPT = process.argv[2] || null;
const W = cargar(), C = W.CURSO;
let ok = 0, fallos = 0;
function check(c, m) { if (c) ok++; else { fallos++; console.log("FALLO: " + m); } }
(async () => {
  const nav = await chromium.launch();
  const errores = [];
  async function nueva(opc) {
    const cx = await nav.newContext(Object.assign({ deviceScaleFactor: 1 }, opc || {}));
    const p = await cx.newPage();
    p.on("console", m => { if (m.type() === "error") errores.push("[consola] " + m.text()); });
    p.on("pageerror", e => errores.push("[página] " + e.message));
    p.on("requestfailed", r => errores.push("[recurso] " + r.url()));
    p.on("dialog", d => d.accept());
    await p.goto(URL0); await p.waitForSelector("main h1");
    return { cx, p };
  }
  async function ir(p, r) { await p.evaluate(x => { location.hash = x; }, r); await p.waitForTimeout(25); }
  const rutas = ["#/", "#/curso", "#/rutas", "#/herramientas", "#/diagramas", "#/cambios", "#/verificar", "#/fuentes", "#/glosario", "#/glosario/IVA", "#/preguntas", "#/preguntas/0", "#/plantillas", "#/proyecto", "#/progreso", "#/acerca", "#/buscar", "#/buscar/padron", "#/buscar/conocimiento%20de%20embarque", "#/examen/final", "#/certificado/final", "#/ruta-inexistente"];
  C.niveles.forEach(n => { rutas.push("#/nivel/" + n.id); if (n.examen && !n.examen.final) rutas.push("#/examen/" + n.id, "#/certificado/" + n.id); });
  C.modulos.forEach(m => { rutas.push("#/m/" + m.id); if (m.quizN) rutas.push("#/quiz/" + m.id); m.lecciones.forEach(l => rutas.push("#/l/" + l.id)); });
  Object.keys(W.HERRAMIENTAS).forEach(k => rutas.push("#/herramienta/" + k));
  Object.keys(W.DIAGRAMAS).forEach(k => rutas.push("#/diagrama/" + k));
  for (const [nombre, vp] of [["celular", { width: 390, height: 844 }], ["PC", { width: 1366, height: 768 }]]) {
    const { cx, p } = await nueva({ viewport: vp, isMobile: nombre === "celular", hasTouch: nombre === "celular" });
    for (const r of rutas) {
      const antes = errores.length;
      await ir(p, r);
      const h1 = await p.$("main h1, main .cert h1, main figure");
      check(!!h1, nombre + ": sin título en " + r);
      const d = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      check(d <= 1, nombre + ": desbordamiento horizontal de " + d + " px en " + r);
      check(errores.length === antes, nombre + ": errores en " + r + ": " + errores.slice(antes).join(" | "));
    }
    if (CAPT) { fs.mkdirSync(CAPT, { recursive: true }); for (const r of ["#/", "#/l/8.11", "#/herramienta/S1", "#/diagrama/D7"]) { await ir(p, r); await p.waitForTimeout(100); await p.screenshot({ path: path.join(CAPT, nombre + "-" + r.replace(/[#/]+/g, "_") + ".png"), fullPage: false }); } }
    await cx.close();
  }
  // Funciones
  const { cx, p } = await nueva({ viewport: { width: 1366, height: 768 } });
  // Tema
  const t0 = await p.evaluate(() => document.documentElement.getAttribute("data-theme"));
  await p.click("#tema");
  const t1 = await p.evaluate(() => document.documentElement.getAttribute("data-theme"));
  check(t1 && t1 !== t0, "El botón de tema no cambia el tema");
  await p.reload(); await p.waitForSelector("main h1");
  check(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === t1, "El tema no se conserva al recargar");
  // Mini-quiz: responder todo bien completa la lección
  await ir(p, "#/l/0.1");
  await p.waitForSelector("[data-miniquiz] form");
  const preg = W.FORMATO.leccion("0.1").quiz;
  for (let i = 0; i < preg.length; i++) { await p.check('[data-miniquiz] [data-i="' + i + '"] input[value="' + preg[i].ok + '"]'); }
  await p.click("[data-miniquiz] button[type=submit]");
  const txt = await p.textContent("[data-miniquiz] .resultado");
  check(/5 de 5/.test(txt), "El mini-quiz no califica 5 de 5: " + txt);
  const comp = await p.evaluate(() => window.PROGRESO.completada("0.1"));
  check(comp, "La lección 0.1 no quedó completada tras el mini-quiz");
  await p.reload(); await p.waitForSelector("main h1");
  check(await p.evaluate(() => window.PROGRESO.completada("0.1")), "El progreso no persiste al recargar");
  // Quiz de módulo
  await ir(p, "#/quiz/0"); await p.waitForSelector("[data-q] form");
  await p.click("[data-q] button[type=submit]");
  check(!!(await p.$("[data-q] .resultado:not([hidden])")), "El quiz de módulo no muestra resultado");
  // Buscador
  await p.fill("#q", "padron");
  await p.waitForTimeout(80);
  check(await p.$$eval("#sugerencias a", a => a.length) > 1, "El buscador no muestra sugerencias para «padron»");
  await p.fill("#q", "conocimento de embarque"); await p.waitForTimeout(80);
  check(await p.$$eval("#sugerencias a", a => a.length) > 1, "El buscador no tolera un error de escritura");
  await p.press("#q", "Enter"); await p.waitForTimeout(80);
  check(/#\/(buscar|l|glosario|herramienta|diagrama)/.test(await p.evaluate(() => location.hash)), "Enter en el buscador no navega");
  // Simulador S1 con el caso 26.1
  await ir(p, "#/herramienta/S1"); await p.waitForSelector("[data-sim]");
  await p.click('[data-caso="c261"]'); await p.waitForTimeout(60);
  const res = await p.textContent("[data-res]");
  check(/287,019\.11/.test(res), "El simulador no da el total de contribuciones del caso 26.1");
  await p.click("[data-guardar]"); await p.waitForTimeout(40);
  check(await p.$$eval("[data-esc] .tarjeta", a => a.length) >= 1, "No se guardó el escenario");
  // Calculadoras: todas calculan sin error
  for (const k of Object.keys(W.HERRAMIENTAS).filter(x => /^C/.test(x))) {
    const antes = errores.length; await ir(p, "#/herramienta/" + k); await p.waitForTimeout(30);
    const b = await p.$("[data-go]"); if (b) await b.click();
    check(errores.length === antes, "Errores en " + k + ": " + errores.slice(antes).join(" | "));
  }
  await ir(p, "#/herramienta/C10"); await p.click("[data-o='0']"); await p.click("[data-o='0']");
  check(/85\.09/.test(await p.textContent("[data-h]")), "El clasificador no llega a la partida 85.09");
  // S2
  await ir(p, "#/herramienta/S2"); await p.click("[data-ver1]");
  check(!!(await p.$("[data-p2]:not([hidden])")), "El simulador S2 no avanza al paso 2");
  // Diagrama interactivo
  await ir(p, "#/diagrama/D7"); await p.click("#app .hot >> nth=0");
  check(/15 dígitos/.test(await p.textContent("#app .diag-info")), "El diagrama D7 no muestra la explicación del campo");
  await ir(p, "#/diagrama/D3"); await p.click("[data-modular]");
  check(/Verde|Rojo/.test(await p.textContent("#app .diag-info")), "El semáforo no simula");
  // Exportar progreso
  const exp = await p.evaluate(() => JSON.parse(window.PROGRESO.exportar()));
  check(exp && exp.lecciones && exp.version === 1, "La exportación del progreso no es válida");
  await cx.close();
  // Almacenamiento bloqueado: modo en memoria
  const cx2 = await nav.newContext(); await cx2.addInitScript(() => { Object.defineProperty(window, "localStorage", { get() { throw new Error("bloqueado"); } }); });
  const p2 = await cx2.newPage(); const err2 = []; p2.on("pageerror", e => err2.push(e.message));
  await p2.goto(URL0); await p2.waitForSelector("main h1");
  check(!(await p2.$eval("#aviso-almacen", e => e.hidden)), "No aparece el aviso de almacenamiento bloqueado");
  check(err2.length === 0, "Errores con almacenamiento bloqueado: " + err2.join(" | "));
  await cx2.close();
  await nav.close();
  console.log((fallos ? "✘ " : "✔ ") + ok + " comprobaciones correctas, " + fallos + " fallos (" + rutas.length + " rutas × 2 tamaños).");
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
