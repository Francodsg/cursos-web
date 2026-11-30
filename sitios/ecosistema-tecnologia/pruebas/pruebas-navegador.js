// Pruebas en navegador (Playwright + Chromium): rutas, errores, desbordes, tema, progreso, buscador, quiz y herramientas.
// Ejecutar: node pruebas/pruebas-navegador.js
"use strict";
const path = require("path");
const { chromium } = require("playwright");
const BASE = "file://" + path.join(__dirname, "..", "index.html");
let ok = 0, mal = 0;
function revisa(c, msg) { if (c) ok++; else { mal++; console.log("FALLA: " + msg); } }

(async () => {
  const nav = await chromium.launch();
  const errores = [];
  async function pagina(ancho, alto) {
    const ctx = await nav.newContext({ viewport: { width: ancho, height: alto } });
    const p = await ctx.newPage();
    p.on("pageerror", e => errores.push(ancho + " " + p.url().split("#")[1] + " → " + e.message));
    p.on("console", m => { if (m.type() === "error") errores.push(ancho + " " + p.url().split("#")[1] + " → consola: " + m.text()); });
    return p;
  }
  const p = await pagina(390, 844);
  await p.goto(BASE + "#/");
  const datos = await p.evaluate(() => ({
    lecciones: window.CURSO_DATOS.orden.slice(), modulos: window.CURSO_DATOS.modulos.map(m => m.id),
    herramientas: window.CURSO.herramientas.map(h => h.id), empresas: window.EMPRESAS.map(e => e.id), glosario: window.GLOSARIO.map(t => t.id)
  }));
  revisa(datos.lecciones.length === 199 && datos.modulos.length === 33, "el navegador debe cargar 199 lecciones y 33 módulos");
  revisa(await p.evaluate(() => document.documentElement.lang === "es"), "la página debe declarar lang=es");
  revisa(/187 h 35 min/.test(await p.innerText("main")), "la portada debe mostrar 187 h 35 min");

  // Todas las rutas en celular y escritorio, sin errores ni desborde horizontal.
  const rutas = ["", "curso", "rutas", "progreso", "proyecto", "certificado", "glosario", "empresas", "linea-de-tiempo", "arquitecturas", "personas", "fuentes", "herramientas", "mas", "buscar?q=memoria", "examen/final", "ruta-que-no-existe"]
    .concat([1, 2, 3, 4, 5, 6, 7].map(n => "nivel/" + n), [1, 2, 3, 4, 5, 6, 7].map(n => "examen/" + n), datos.modulos.map(m => "m/" + m), datos.modulos.map(m => "quiz/" + m),
      datos.lecciones.map(l => "l/" + l), datos.herramientas.map(h => "h/" + h), datos.empresas.map(e => "empresa/" + e), ["glosario/" + datos.glosario[10], "personas/2"]);
  for (const [ancho, alto] of [[390, 844], [1366, 768]]) {
    const q = ancho === 390 ? p : await pagina(ancho, alto);
    let desbordes = [], sinTitulo = [];
    for (const r of rutas) {
      await q.goto(BASE + "#/" + r);
      await q.waitForTimeout(r.startsWith("h/") ? 120 : 25);
      const info = await q.evaluate(() => ({ sw: document.documentElement.scrollWidth, w: window.innerWidth, h1: (document.querySelector("main h1") || {}).textContent || "" }));
      if (info.sw > info.w + 1) desbordes.push(r + " (" + info.sw + ")");
      if (!info.h1.trim()) sinTitulo.push(r);
    }
    revisa(!desbordes.length, ancho + " px: desborde horizontal en " + desbordes.slice(0, 10).join(", "));
    revisa(!sinTitulo.length, ancho + " px: páginas sin título h1: " + sinTitulo.slice(0, 10).join(", "));
    if (q !== p) await q.context().close();
  }
  // Página de lección: contenido completo.
  await p.goto(BASE + "#/l/14.6");
  const txt = await p.innerText("main");
  revisa(txt.split(/\s+/).length > 700, "la lección 14.6 debe mostrar texto extenso");
  revisa(await p.locator("main .caja").count() >= 3, "la lección debe mostrar sus cajas (pregunta, clave, viaje…)");
  revisa(await p.locator("main table").count() >= 1, "la lección debe mostrar al menos una tabla");
  revisa(await p.locator("main fieldset.preg").count() === 5, "la lección debe tener un mini-quiz de 5 preguntas");

  // Tema claro/oscuro con persistencia.
  await p.goto(BASE + "#/");
  const t0 = await p.evaluate(() => document.documentElement.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  await p.click("#tema");
  const t1 = await p.evaluate(() => document.documentElement.getAttribute("data-theme"));
  revisa(t1 && t1 !== t0, "el botón de tema debe cambiar el tema");
  const fondo1 = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await p.reload();
  revisa(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === t1, "el tema debe guardarse al recargar");
  await p.click("#tema");
  revisa(await p.evaluate(() => getComputedStyle(document.body).backgroundColor) !== fondo1, "el fondo debe cambiar con el tema");

  // Progreso: marcar lección, recargar y verla marcada.
  await p.goto(BASE + "#/l/1.1");
  await p.click("#marcar");
  await p.reload();
  revisa(await p.evaluate(() => window.PROGRESO.hecha("1.1")), "la lección marcada debe seguir marcada al recargar");
  const guardado = await p.evaluate(() => localStorage.getItem("ecosistema-progreso-v1"));
  revisa(guardado && JSON.parse(guardado), "el progreso debe guardarse en localStorage con la clave ecosistema-progreso-v1");
  await p.goto(BASE + "#/");
  revisa(/Continuar/i.test(await p.innerText("main")), "la portada debe ofrecer «Continuar»");
  await p.goto(BASE + "#/progreso");
  revisa(/1\.1|1 de 199|1\/199/.test(await p.innerText("main")), "Mi progreso debe reflejar la lección hecha");

  // Buscador: sugerencias en vivo, sin acentos, con un error de tecleo y sinónimos.
  await p.goto(BASE + "#/");
  await p.fill("#q", "litografia");
  await p.waitForTimeout(250);
  revisa(await p.locator("#sugerencias a").count() > 1, "el buscador debe sugerir resultados para «litografia» sin acento");
  for (const [consulta, espera] of [["oblea", /oblea/i], ["memorja", /memoria/i], ["tarjeta de video", /tarjeta|GPU/i], ["wafer", /oblea/i], ["driver", /controlador/i], ["coopetencia", /coopetencia/i]]) {
    await p.goto(BASE + "#/buscar?q=" + encodeURIComponent(consulta));
    await p.waitForTimeout(80);
    const res = await p.innerText("main");
    revisa(espera.test(res) && !/Sin resultados|No se encontr/i.test(res), "búsqueda «" + consulta + "» sin resultados esperados");
  }
  await p.goto(BASE + "#/");
  await p.keyboard.press("/");
  revisa(await p.evaluate(() => document.activeElement && document.activeElement.id === "q"), "la tecla / debe enfocar el buscador");

  // Quiz de módulo: responder todo bien y aprobar; responder mal y no aprobar.
  async function hacerQuiz(ruta, bien) {
    await p.goto(BASE + "#/");
    await p.evaluate(() => { const orig = window.QUIZ.elegir; window.QUIZ.elegir = function (b, n) { const r = orig(b, n); window.__preguntas = r; return r; }; });
    await p.goto(BASE + "#/" + ruta);
    if (await p.locator("#arranque").count()) await p.click("#arranque button, #arranque");
    await p.waitForSelector("fieldset.preg");
    if (ruta.startsWith("l/")) await p.evaluate(id => { window.__preguntas = window.CURSO_DATOS.lecciones[id].quiz; }, ruta.slice(2));
    await p.evaluate(bien => {
      document.querySelectorAll("fieldset.preg").forEach(fs => {
        const q = window.__preguntas[+fs.getAttribute("data-i")];
        if (q.tipo === "mc" || q.tipo === "vf") { const v = bien ? q.c : (q.c + 1) % q.o.length; fs.querySelector('input[value="' + v + '"]').checked = true; }
        else if (q.tipo === "num") fs.querySelector("input").value = bien ? String(q.r).replace(".", ",") : "999999";
        else if (q.tipo === "orden") { const ol = fs.querySelector("ol"); const lis = [...ol.children].sort((a, b) => a.dataset.k - b.dataset.k); if (!bien) lis.reverse(); lis.forEach(li => ol.appendChild(li)); }
        else if (q.tipo === "zona") { const z = fs.querySelector('.zona-diag [data-zona="' + (bien ? q.z : "__no") + '"]'); if (z) z.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
      });
    }, bien);
    await p.click("form.quiz button[type=submit]");
    await p.waitForTimeout(100);
    return p.innerText(".quiz-res");
  }
  const resBien = await hacerQuiz("quiz/33", true);
  revisa(/100\s*%/.test(resBien), "el quiz respondido bien debe dar 100 %: " + resBien.slice(0, 80));
  revisa(await p.evaluate(() => { const q = window.PROGRESO.datos().quizzes[33]; return q && q.aprobado; }), "el quiz aprobado debe guardarse en el progreso");
  revisa(await p.locator("fieldset.preg .retro:not([hidden])").count() > 0, "el quiz debe mostrar retroalimentación");
  const resMal = await hacerQuiz("quiz/5", false);
  revisa(!/100\s*%/.test(resMal), "el quiz respondido mal no debe dar 100 %");
  revisa(await p.evaluate(() => { const q = window.PROGRESO.datos().quizzes[5]; return q && !q.aprobado; }), "el quiz reprobado debe guardarse como no aprobado");
  const resEx = await hacerQuiz("examen/7", true);
  revisa(/100\s*%/.test(resEx), "el examen del nivel 7 respondido bien debe dar 100 %");
  // Mini-quiz de una lección con una pregunta de zona.
  const resMini = await hacerQuiz("l/33.1", true);
  revisa(/100\s*%|5\s*\/\s*5|5 de 5/.test(resMini), "el mini-quiz de 33.1 respondido bien debe salir perfecto: " + resMini.slice(0, 80));

  // Exportar, importar y reiniciar progreso.
  const exportado = await p.evaluate(() => window.PROGRESO.exportar());
  await p.evaluate(() => window.PROGRESO.reiniciar());
  revisa(await p.evaluate(() => !window.PROGRESO.hecha("1.1")), "reiniciar debe borrar el progreso");
  await p.evaluate(t => window.PROGRESO.importar(t), exportado);
  revisa(await p.evaluate(() => window.PROGRESO.hecha("1.1")), "importar debe restaurar el progreso");

  // Herramientas: cada una debe reaccionar a sus controles.
  for (const id of datos.herramientas) {
    await p.goto(BASE + "#/h/" + id);
    await p.waitForTimeout(150);
    const antes = await p.evaluate(() => document.getElementById("herr").innerText + "|" + [...document.querySelectorAll("#herr canvas")].map(c => { try { return c.toDataURL().length; } catch (e) { return 0; } }).join(","));
    const controles = await p.evaluate(() => document.querySelectorAll("#herr input, #herr select, #herr button, #herr textarea, #herr [data-zona], #herr [tabindex]").length);
    revisa(controles > 0, "la herramienta " + id + " no tiene controles");
    await p.evaluate(() => {
      const el = document.getElementById("herr");
      const inp = el.querySelector('input[type="range"], input[type="number"], input[type="text"]:not([readonly]), input:not([type]):not([readonly])');
      if (inp) { inp.value = inp.type === "range" ? String((+inp.max || 100) * 0.9) : String((+inp.value || 1) * 2 + 1); inp.dispatchEvent(new Event("input", { bubbles: true })); inp.dispatchEvent(new Event("change", { bubbles: true })); }
      const sel = el.querySelector("select"); if (sel && sel.options.length > 1) { sel.selectedIndex = sel.options.length - 1; sel.dispatchEvent(new Event("change", { bubbles: true })); }
      const z = el.querySelector("[data-zona]"); if (z) z.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      const bs = el.querySelectorAll("button:not([disabled])"); const b = bs[1] || bs[0]; if (b) b.click();
    });
    await p.waitForTimeout(400);
    const despues = await p.evaluate(() => document.getElementById("herr").innerText + "|" + [...document.querySelectorAll("#herr canvas")].map(c => { try { return c.toDataURL().length; } catch (e) { return 0; } }).join(","));
    revisa(despues !== antes, "la herramienta " + id + " no cambió al usar sus controles");
  }
  // Calculadora de costo: valor por defecto ≈ 1.001 USD.
  await p.goto(BASE + "#/h/costo");
  await p.waitForTimeout(150);
  revisa(/1\.00[01]/.test(await p.innerText("#herr")), "el desglose de costo por defecto debe dar unos 1.001 USD");

  revisa(!errores.length, "errores en la página:\n  " + errores.slice(0, 15).join("\n  "));
  await nav.close();
  console.log("Pruebas de navegador: " + ok + " correctas, " + mal + " con fallas.");
  process.exit(mal ? 1 : 0);
})().catch(e => { console.log("FALLA inesperada: " + e.stack); process.exit(1); });
