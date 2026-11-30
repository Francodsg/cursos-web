// Prueba en navegador real (Playwright): todas las rutas sin errores, celular y PC sin desplazamiento
// horizontal, tema claro/oscuro, progreso guardado, buscador, quizzes, laboratorios y calculadoras.
// Uso: node pruebas/pruebas-navegador.js (desde la carpeta del sitio o desde cualquier lugar).
"use strict";
const path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { console.log("Playwright no está instalado: se omite la prueba de navegador."); process.exit(0); }
const BASE = "file://" + path.join(__dirname, "..", "index.html");
let fallas = 0, ok = 0;
function check(c, msg) { if (c) ok++; else { fallas++; console.error("✗ " + msg); } }

(async () => {
  const b = await chromium.launch();
  for (const vp of [{ width: 390, height: 844, nombre: "celular" }, { width: 1366, height: 768, nombre: "PC" }]) {
    const p = await b.newPage({ viewport: { width: vp.width, height: vp.height } });
    const errores = [];
    p.on("pageerror", e => errores.push(e.message));
    p.on("console", m => { if (m.type() === "error") errores.push(m.text()); });
    await p.goto(BASE);
    const datos = await p.evaluate(() => ({ lecciones: window.CURSO.modulos.flatMap(m => m.lecciones.map(l => l.id)), modulos: window.CURSO.modulos.map(m => m.id), labs: Object.keys(window.CURSO.labs), calcs: Object.keys(window.CURSO.calcs), personajes: window.PERSONAJES.map(x => x.id) }));
    const rutas = ["", "curso", "diagnostico", "examen-final", "laboratorio", "calculadoras", "glosario", "glosario/token", "personajes", "linea-de-tiempo", "plantillas", "mitos", "fuentes", "progreso", "certificado", "certificado/curso", "proyecto", "ajustes", "acerca", "buscar?q=embeddings", "buscar?q=xyzxyz", "no-existe"]
      .concat(datos.modulos.map(m => "modulo/" + m), datos.modulos.map(m => "quiz/" + m), datos.lecciones.map(l => "leccion/" + l), datos.labs.map(l => "lab/" + l), datos.calcs.map(c => "calc/" + c), datos.personajes.map(x => "personajes/" + x));
    for (const r of rutas) {
      await p.evaluate(h => { location.hash = h; }, "#/" + r);
      await p.waitForTimeout(r.startsWith("lab/") ? 120 : 25);
      const info = await p.evaluate(() => ({ ancho: document.documentElement.scrollWidth, h1: (document.querySelector("#app h1") || {}).textContent || "" }));
      check(info.ancho <= vp.width + 1, `${vp.nombre}: desplazamiento horizontal en #/${r} (${info.ancho}px)`);
      check(info.h1.length > 0, `${vp.nombre}: la ruta #/${r} no tiene título`);
    }
    check(errores.length === 0, `${vp.nombre}: errores en consola: ${errores.slice(0, 3).join(" | ")}`);
    console.log(`${vp.nombre}: ${rutas.length} rutas revisadas.`);
    await p.close();
  }

  // Tema, progreso, quizzes y buscador
  const ctxB = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctxB.newPage();
  const errores = []; p.on("pageerror", e => errores.push(e.message));
  await p.goto(BASE + "#/leccion/1-1");
  await p.click("#tema");
  const tema = await p.evaluate(() => document.documentElement.getAttribute("data-theme"));
  check(tema === "dark" || tema === "light", "El botón de tema cambia data-theme");
  const bg1 = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await p.click("#tema");
  const bg2 = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  check(bg1 !== bg2, "El fondo cambia entre modo claro y oscuro");
  // Mini-quiz: responder las 5 preguntas
  for (let k = 0; k < 5; k++) {
    const q = p.locator('#miniquiz .q[data-k="' + k + '"]');
    if (await q.locator(".opcion").count()) await q.locator(".opcion").first().click();
    else if (await q.locator(".orden-lista").count()) await q.locator(".comprobar").click();
    else if (await q.locator("select").count()) { const sels = q.locator("select"); for (let i = 0; i < await sels.count(); i++) await sels.nth(i).selectOption({ index: 1 }); await q.locator(".comprobar").click(); }
  }
  check(await p.locator("#miniquiz .resultado-quiz").count() === 1, "El mini-quiz muestra el resultado");
  await p.reload();
  const completada = await p.evaluate(() => window.PROGRESO.completada("1-1"));
  check(completada, "La lección queda completada y el progreso se guarda tras recargar");
  const guardado = await p.evaluate(() => !!localStorage.getItem("ia-progreso-v1"));
  check(guardado, "El progreso se guarda en localStorage (ia-progreso-v1)");
  // Quiz de módulo en modo final
  await p.goto(BASE + "#/quiz/m1");
  const n = await p.locator(".q").count();
  check(n === 15, "El quiz del módulo 1 tiene 15 preguntas");
  for (let k = 0; k < n; k++) {
    const q = p.locator('.q[data-k="' + k + '"]');
    if (await q.locator(".opcion").count()) await q.locator(".opcion").first().click();
    else if (await q.locator(".orden-lista").count()) await q.locator(".comprobar").click();
    else if (await q.locator("select").count()) { const sels = q.locator("select"); for (let i = 0; i < await sels.count(); i++) await sels.nth(i).selectOption({ index: 1 }); await q.locator(".comprobar").click(); }
  }
  await p.click(".calificar");
  check(await p.locator(".resultado-quiz").count() === 1, "El quiz de módulo se califica");
  check(await p.evaluate(() => !!window.PROGRESO.quiz("m-m1")), "El resultado del quiz de módulo se guarda");
  // Examen final
  await p.goto(BASE + "#/examen-final");
  check(await p.locator(".q").count() === 50, "El examen final tiene 50 preguntas");
  // Buscador en vivo
  await p.goto(BASE + "#/");
  await p.fill("#q", "qué es un token");
  await p.waitForTimeout(150);
  check(await p.locator("#sugerencias a").count() > 1, "El buscador muestra sugerencias en vivo");
  check(/Respuesta rápida/.test(await p.locator("#sugerencias").innerText()), "El buscador ofrece respuesta rápida del glosario");
  // Laboratorios con interacción
  await p.goto(BASE + "#/lab/L4"); await p.click("#diez");
  check(/Paso 10/.test(await p.locator(".salida").innerText()), "L4 avanza 10 pasos");
  await p.goto(BASE + "#/lab/L24"); await p.click("#go");
  check(/\$15/.test(await p.locator("#resp").innerText()), "L24 responde con el manual");
  await p.goto(BASE + "#/lab/L25"); await p.click("#todo"); await p.click("#si");
  check(/enviado/i.test(await p.locator(".registro").innerText()), "L25 envía tras la aprobación");
  await p.goto(BASE + "#/calc/C7");
  check(/23,5/.test(await p.locator(".calc-res").innerText()), "C7 calcula el precio redondeado");
  // Exportar/importar
  const exp = await p.evaluate(() => window.PROGRESO.exportar());
  await p.evaluate(() => window.PROGRESO.reiniciar());
  check(!(await p.evaluate(() => window.PROGRESO.completada("1-1"))), "Reiniciar borra el progreso");
  await p.evaluate(t => window.PROGRESO.importar(t), exp);
  check(await p.evaluate(() => window.PROGRESO.completada("1-1")), "Importar recupera el progreso");
  check(errores.length === 0, "Sin errores en las pruebas de interacción: " + errores.join(" | "));
  await b.close();
  console.log(`Pruebas de navegador: ${ok} correctas, ${fallas} fallidas.`);
  process.exit(fallas ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
