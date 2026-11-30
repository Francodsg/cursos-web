// Pruebas de punta a punta en Chromium (Playwright): rutas, errores, diseño adaptable, tema,
// progreso, exportar/importar, buscador, quizzes, herramientas, simulaciones y editor aislado.
// Ejecutar: node pruebas/pruebas-navegador.js [carpeta-de-capturas]
"use strict";
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs");
const { cargar } = require("./cargar");
const URL0 = "file://" + path.join(__dirname, "..", "index.html");
const CAPT = process.argv[2] || null;
const { ctx } = cargar();
const C = ctx.CURSO;
let ok = 0, fallos = 0;
function check(c, m) { if (c) ok++; else { fallos++; console.log("FALLO: " + m); } }

(async () => {
  const nav = await chromium.launch();
  const errores = [];
  async function nueva(opc) {
    const cx = await nav.newContext(Object.assign({ deviceScaleFactor: 1, acceptDownloads: true }, opc));
    const p = await cx.newPage();
    p.on("console", m => { if (m.type() === "error") errores.push("[consola] " + m.text()); });
    p.on("pageerror", e => errores.push("[página] " + e.message));
    p.on("requestfailed", r => errores.push("[recurso] " + r.url()));
    p.on("dialog", d => d.accept());
    await p.goto(URL0); await p.waitForSelector("main h1");
    return { cx, p };
  }
  async function ir(p, ruta) { await p.evaluate(r => { location.hash = r; }, ruta); await p.waitForTimeout(30); }
  async function sinDesborde(p, ruta) { const d = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); check(d <= 1, "Desbordamiento horizontal de " + d + " px en " + ruta); }
  const simsHechas = await (async () => { const { cx, p } = await nueva({}); const s = await p.evaluate(() => Object.keys(window.SIMS).filter(k => /^S\d+$/.test(k))); await cx.close(); return s; })();

  const rutas = ["#/", "#/curso", "#/curso?ruta=expres", "#/curso?ruta=seguro", "#/laboratorio", "#/simulaciones", "#/herramientas", "#/glosario", "#/personajes", "#/linea-de-tiempo", "#/mitos", "#/viaje-de-un-clic", "#/si-te-estafaron", "#/plan-seguridad", "#/progreso", "#/ajustes", "#/acerca", "#/buscar?q=dns", "#/buscar?q=contrasena", "#/examenes", "#/examen-final", "#/certificado", "#/certificado/nivel-1", "#/ruta-que-no-existe"];
  C.niveles.forEach(n => { if (n.n && C.modulos.some(m => m.nivel === n.n)) rutas.push("#/examen/" + n.n); });
  C.modulos.forEach(m => { rutas.push("#/modulo/" + m.id, "#/quiz/" + m.id); m.lecciones.forEach(l => rutas.push("#/leccion/" + l.id)); });
  simsHechas.forEach(s => rutas.push("#/simulacion/" + s));
  Object.keys(C.herr).forEach(s => rutas.push("#/herramienta/" + s));

  // 1. Todas las rutas en celular y en PC, sin errores ni desbordamiento
  for (const [nombre, vp] of [["celular", { width: 390, height: 844 }], ["PC", { width: 1366, height: 768 }]]) {
    const { cx, p } = await nueva({ viewport: vp, isMobile: nombre === "celular", hasTouch: nombre === "celular" });
    for (const r of rutas) {
      await ir(p, r);
      const h1 = await p.$eval("main h1", e => e.textContent).catch(() => "");
      check(h1.length > 0, "Sin título h1 en " + r + " (" + nombre + ")");
      await sinDesborde(p, r + " (" + nombre + ")");
    }
    if (CAPT) { fs.mkdirSync(CAPT, { recursive: true }); for (const r of ["#/", "#/leccion/" + C.modulos[C.modulos.length - 1].lecciones[0].id, "#/herramienta/H10"].concat(simsHechas.slice(0, 3).map(s => "#/simulacion/" + s))) { await ir(p, r); await p.waitForTimeout(200); await p.screenshot({ path: path.join(CAPT, nombre + "-" + r.replace(/[#/?=]/g, "_") + ".png") }); } }
    await cx.close();
  }

  const { cx, p } = await nueva({ viewport: { width: 1280, height: 800 } });
  // 2. Tema claro y oscuro
  const fondo = () => p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await p.evaluate(() => window.ponerTema("light")); const f1 = await fondo();
  await p.click("#tema"); const f2 = await fondo();
  check(f1 !== f2, "El botón de tema no cambia los colores");
  await p.reload(); await p.waitForSelector("main h1");
  check(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === "dark", "El tema no se recuerda al recargar");
  if (CAPT) { await ir(p, "#/leccion/0-1"); await p.screenshot({ path: path.join(CAPT, "oscuro-leccion.png") }); }
  await p.evaluate(() => window.ponerTema("light"));

  // 3. Mini-quiz completa la lección y el progreso sobrevive a la recarga
  await ir(p, "#/leccion/0-1");
  await p.evaluate(() => document.getElementById("final-leccion").scrollIntoView()); await p.waitForTimeout(150);
  for (let k = 0; k < 5; k++) { const q = await p.$('.quiz-cont .q[data-k="' + k + '"]'); const b = await q.$(".opcion"); await b.click(); }
  check(await p.evaluate(() => window.PROGRESO.completada("0-1")), "La lección 0.1 no quedó completada tras el mini-quiz");
  await p.reload(); await p.waitForSelector("main h1");
  check(await p.evaluate(() => window.PROGRESO.completada("0-1")), "El progreso no sobrevive a la recarga");
  // Exportar e importar
  const exportado = await p.evaluate(() => window.PROGRESO.exportar());
  await p.evaluate(() => window.PROGRESO.reiniciar());
  check(!(await p.evaluate(() => window.PROGRESO.completada("0-1"))), "Reiniciar no borra el progreso");
  await p.evaluate(t => window.PROGRESO.importar(t), exportado);
  check(await p.evaluate(() => window.PROGRESO.completada("0-1")), "Importar no recupera el progreso");
  check(await p.evaluate(() => { try { window.PROGRESO.importar('{"x":1}'); return false; } catch (e) { return true; } }), "Importar acepta un archivo inválido");

  // 4. Quiz de módulo: calificar
  await ir(p, "#/quiz/m0");
  const nq = await p.$$eval("#qz .q", x => x.length);
  check(nq === 10, "El quiz diagnóstico no tiene 10 preguntas");
  for (let k = 0; k < nq; k++) { const q = await p.$('#qz .q[data-k="' + k + '"]'); const b = await q.$(".opcion"); if (b) await b.click(); else { const i = await q.$("input"); if (i) { await i.fill("1"); await (await q.$(".comprobar")).click(); } } }
  await p.click("#qz .calificar"); check(await p.$("#qz .resultado-quiz"), "El quiz de módulo no muestra el resultado");

  // 5. Buscador: acentos, errores, sinónimos y respuesta rápida
  for (const [q, esperado] of [["contrasena", "contraseña"], ["wi-fi", "wifi"], ["que es el dns", "DNS"], ["fibra optica", "fibra"]]) {
    await ir(p, "#/buscar?q=" + encodeURIComponent(q));
    const txt = await p.$eval("main", e => e.textContent.toLowerCase());
    check(txt.indexOf(esperado.toLowerCase()) >= 0 && !/no encontré resultados/.test(txt), "La búsqueda «" + q + "» no encuentra «" + esperado + "»");
  }
  await ir(p, "#/buscar?q=" + encodeURIComponent("qué es el DNS")); check(await p.$(".respuesta-rapida"), "No aparece la respuesta rápida del glosario");
  await p.fill("#q", "rauter"); await p.waitForTimeout(80); check(!(await p.$eval("#sugerencias", e => e.hidden)), "No aparecen sugerencias en vivo");

  // 6. Herramientas: todas calculan sin error con sus valores de ejemplo
  for (const h of Object.keys(C.herr)) { await ir(p, "#/herramienta/" + h); const s = await p.$eval(".salida", e => e.className + " " + e.textContent).catch(() => "sin salida"); check(!/error-campo|sin salida/.test(s) && s.trim().length > 8, h + " no calcula: " + s); }
  await ir(p, "#/herramienta/H4"); await p.fill("#h4-ip", "300.1.1.1"); await p.click("#herr-cont .btn[type=submit]"); check(/error-campo/.test(await p.$eval(".salida", e => e.className)), "H4 acepta una IP inválida");
  // H12 guarda en el progreso
  await ir(p, "#/plan-seguridad"); await p.check('input[data-r="2fa"]'); check((await p.evaluate(() => window.PROGRESO.revision()))["2fa"] === true, "El plan de seguridad no se guarda");

  // 7. Simulaciones: cada una se monta e interactúa sin errores
  for (const s of simsHechas) { await ir(p, "#/simulacion/" + s); const err = await p.$(".sim .error-campo"); check(!err, "La simulación " + s + " no carga"); const b = await p.$(".sim-cuerpo button:not([disabled])"); if (b) { await b.click().catch(() => {}); await p.waitForTimeout(60); } }
  if (simsHechas.length < 30) console.log("(Simulaciones hechas: " + simsHechas.length + " de 30.)");
  // 8. Editor aislado (cuando exista)
  if (simsHechas.indexOf("S22") >= 0) {
    await ir(p, "#/simulacion/S22"); await p.waitForTimeout(200);
    const sandbox = await p.$eval(".editor iframe", f => f.getAttribute("sandbox"));
    check(sandbox === "allow-scripts", "El editor no está aislado con sandbox");
    // Un reto se comprueba dentro de la vista previa y se guarda en el progreso
    await ir(p, "#/leccion/18-1"); await p.waitForTimeout(200);
    await p.selectOption("#ed-reto", "r1a"); await p.fill("#ed-codigo", "<h1>Zoe</h1>");
    await p.click(".editor-retos .acciones .btn"); await p.waitForSelector(".editor-retos > .estado.bien, .editor-retos > .estado.mal", { timeout: 6000 }).catch(() => {});
    check(await p.evaluate(() => window.PROGRESO.reto("r1a")), "El reto r1a del editor no se superó ni se guardó");
    // El código del estudiante no puede leer el almacenamiento del curso
    await p.fill("#ed-codigo", "<p id=x></p><script>try{localStorage.getItem('a');document.getElementById('x').textContent='abierto'}catch(e){console.log('bloqueado')}</scr" + "ipt>");
    await p.waitForTimeout(900);
    check(/bloqueado/.test(await p.$eval(".editor .sim-lectura", e => e.textContent)), "La vista previa del editor puede usar el almacenamiento del curso");
  }
  await cx.close();
  errores.forEach(e => { fallos++; console.log("ERROR: " + e); });
  await nav.close();
  console.log("Navegador: " + ok + " comprobaciones correctas, " + fallos + " fallos.");
  process.exit(fallos ? 1 : 0);
})();
