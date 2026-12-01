// Pruebas de punta a punta en Chromium (Playwright) abriendo el sitio desde file://:
// todas las rutas en celular y PC, modo claro y oscuro, errores de consola, desbordamiento,
// aviso visible, progreso persistente, exportar/importar, buscador, quizzes, exámenes,
// certificado, calculadoras, simuladores y herramientas.
// Ejecutar: node pruebas/pruebas-navegador.js [carpeta-de-capturas]
"use strict";
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs");
const { cargar } = require("./cargar");
const URL0 = "file://" + path.join(__dirname, "..", "index.html");
const CAPT = process.argv[2] || null;
const { ctx } = cargar();
const B = ctx.BOLSA;
const CLAVE = "bolsa-progreso-v1";
let ok = 0, fallos = 0;
function check(c, m) { if (c) ok++; else { fallos++; console.log("FALLO: " + m); } }

(async () => {
  const nav = await chromium.launch();
  const errores = [];
  async function nueva(opc, tema) {
    const cx = await nav.newContext(Object.assign({ deviceScaleFactor: 1 }, opc));
    const p = await cx.newPage();
    p.on("console", m => { if (m.type() === "error") errores.push("[consola] " + m.text()); });
    p.on("pageerror", e => errores.push("[página] " + e.message));
    p.on("requestfailed", r => errores.push("[recurso] " + r.url()));
    p.on("dialog", d => d.accept());
    await p.goto(URL0); await listo(p);
    if (tema) { await p.evaluate(t => localStorage.setItem("bolsa-tema", t), tema); await p.reload(); await listo(p); }
    return { cx, p };
  }
  // Espera a que la aplicación arranque y cierra el aviso de primera visita si aparece.
  async function listo(p) {
    await p.waitForFunction(() => window.APP && document.querySelector("main h1"));
    await p.waitForTimeout(50);
    const mok = await p.$("#mok"); if (mok) await mok.click();
  }
  async function ir(p, ruta) { await p.evaluate(r => { location.hash = r; }, ruta); await p.waitForTimeout(30); }
  async function sinDesborde(p, ruta) { const d = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); check(d <= 1, "Desbordamiento horizontal de " + d + " px en " + ruta); }

  // Rutas del sitio
  const rutas = ["#/", "#/curso", "#/rutas", "#/casos", "#/simuladores", "#/calculadoras", "#/herramientas", "#/glosario", "#/glosario/per", "#/formulas", "#/linea-de-tiempo", "#/personajes", "#/fuentes", "#/fuentes/cnbv", "#/buscar?q=p/u", "#/mi-progreso", "#/certificado", "#/aviso", "#/acerca", "#/proyecto", "#/examen-final", "#/ruta-que-no-existe"];
  B.niveles.forEach(n => { rutas.push("#/nivel/" + n.n); if (n.examen && n.examen !== "final") rutas.push("#/examen/" + n.examen); });
  B.modulos.forEach(m => { rutas.push("#/m/" + m.id, "#/m/" + m.id + "/quiz"); B.lecciones[m.id].forEach((l, i) => rutas.push("#/m/" + m.id + "/" + (i + 1))); });
  ctx.SIMS.forEach(s => rutas.push("#/simuladores/" + s.id));
  ctx.CALCS.forEach(c => rutas.push("#/calculadoras/" + c.id));
  ctx.HERR.forEach(h => rutas.push("#/herramientas/" + h.id));

  // 1. Todas las rutas en celular y PC, en modo claro y oscuro: título, aviso visible y sin desbordamiento
  for (const [nombre, vp, tema] of [["celular claro", { width: 390, height: 844 }, "light"], ["PC oscuro", { width: 1366, height: 768 }, "dark"], ["celular oscuro", { width: 390, height: 844 }, "dark"], ["PC claro", { width: 1366, height: 768 }, "light"]]) {
    const movil = nombre.startsWith("celular");
    const { cx, p } = await nueva({ viewport: vp, isMobile: movil, hasTouch: movil }, tema);
    check(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === tema, "No se aplica el tema " + tema + " (" + nombre + ")");
    const lista = nombre === "celular claro" || nombre === "PC oscuro" ? rutas : rutas.filter((r, k) => k % 7 === 0);
    for (const r of lista) {
      await ir(p, r);
      const h1 = await p.$eval("main h1", e => e.textContent).catch(() => "");
      check(h1.length > 0 && !/Ocurrió un error/.test(h1), "Sin título h1 o con error en " + r + " (" + nombre + "): " + h1);
      check(await p.isVisible("#aviso-franja"), "El aviso educativo no se ve en " + r + " (" + nombre + ")");
      await sinDesborde(p, r + " (" + nombre + ")");
    }
    if (CAPT) {
      fs.mkdirSync(CAPT, { recursive: true });
      for (const r of ["#/", "#/m/M7/5", "#/simuladores/S10", "#/calculadoras/C9"]) { await ir(p, r); await p.waitForTimeout(150); await p.screenshot({ path: path.join(CAPT, nombre.replace(" ", "-") + r.replace(/[#/?=]/g, "_") + ".png") }); }
    }
    await cx.close();
  }

  const { cx, p } = await nueva({ viewport: { width: 1280, height: 800 } }, "light");
  // 2. Aviso de primera visita y textos de «No es asesoría financiera»
  check((await p.textContent("#aviso-franja")).indexOf("No es asesoría financiera") >= 0, "La franja no dice «No es asesoría financiera»");
  await ir(p, "#/m/M1/1");
  check((await p.textContent("main")).indexOf("Verifica") >= 0 || (await p.$$(".verifica")).length > 0, "La lección no muestra etiquetas «Verifica»");

  // 3. Tema: el botón cambia los colores y se recuerda
  await ir(p, "#/");
  const fondo = () => p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const f1 = await fondo(); await p.click("#tema"); const f2 = await fondo();
  check(f1 !== f2, "El botón de tema no cambia los colores");
  check(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === "dark", "El botón no activa el modo oscuro");
  await p.reload(); await listo(p);
  check(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === "dark", "El tema no se recuerda al recargar");
  await p.click("#tema");

  // 4. Buscador con sinónimos y sin acentos
  await p.fill("#q", "precio utilidad"); await p.waitForTimeout(120);
  check(await p.isVisible("#sugerencias"), "No aparecen sugerencias al escribir");
  await p.keyboard.press("Escape");
  for (const q of ["p/u", "per", "trac", "casa de bolsa", "broker", "cetes", "inflacion", "comision", "velas japonesas", "aversion a la perdida", "enron", "rebalanceo", "dividendo"]) {
    const n = await p.evaluate(q => window.Buscador.buscar(q, 20).length, q); check(n > 0, "Sin resultados para «" + q + "»");
  }
  await ir(p, "#/buscar?q=zzzzqqq"); check(/Sin resultados/.test(await p.textContent("main")), "Falta el mensaje de búsqueda sin resultados");

  // 5. Mini-quiz de lección: retroalimentación y progreso persistente
  await p.evaluate(() => window.Progreso.reiniciar()); await p.reload();
  await p.waitForFunction(() => window.APP && document.querySelector("main h1")); await p.waitForTimeout(50);
  check(!!(await p.$("#mok")), "No aparece el aviso de primera visita");
  await listo(p);
  await ir(p, "#/m/M1/1");
  const lec = B.lecciones.M1[0];
  const prep = await p.$$("#miniquiz .preg");
  check(prep.length === 5, "El mini-quiz no tiene 5 preguntas");
  // Responder correctamente usando los datos de la lección (las opciones se barajan, se busca por texto).
  for (const el of prep) {
    const enun = (await el.$eval(".enun", e => e.textContent)).replace(/^\d+\.\s*/, "");
    const q = lec.q.find(x => (Array.isArray(x) ? x[0] : x.p) === enun);
    if (!q) continue;
    if (Array.isArray(q)) { const labels = await el.$$("label.op"); for (const lb of labels) if ((await lb.textContent()).trim() === q[1][q[2]]) await (await lb.$("input")).check(); }
    else if (q.t === "num") await (await el.$(".numresp")).fill(String(q.r));
  }
  await p.click("#miniquiz .comprobar");
  check((await p.$$("#miniquiz .fb:not([hidden])")).length === 5, "No se muestra la retroalimentación del mini-quiz");
  check((await p.textContent("#miniquiz .resultado")).indexOf("Resultado") >= 0, "No se muestra el resultado del mini-quiz");
  await p.reload(); await listo(p);
  const guardado = await p.evaluate(c => localStorage.getItem(c), CLAVE);
  check(!!guardado && guardado.length > 10, "El progreso no se guarda en localStorage con la clave " + CLAVE);
  check(await p.evaluate(() => window.Progreso.lecCompleta("M1/1") || Object.keys(window.Progreso.datos().lecciones || {}).length > 0), "La lección no queda registrada tras recargar");

  // 6. Quiz de módulo y examen de nivel
  await ir(p, "#/m/M2/quiz");
  const pq = await p.$$("#qz .preg");
  check(pq.length === B.modulo("M2").quizN, "El quiz de M2 no tiene " + B.modulo("M2").quizN + " preguntas (tiene " + pq.length + ")");
  await p.click("#qz .comprobar");
  check((await p.$$("#qz .fb:not([hidden])")).length === pq.length, "El quiz de módulo no muestra la retroalimentación");
  check(await p.evaluate(() => window.Progreso.mejorQuiz("M2") != null), "El resultado del quiz de módulo no se guarda");
  await ir(p, "#/examen/nivel-2"); check((await p.$$("#qz .preg")).length === 25, "El examen del nivel 2 no tiene 25 preguntas");
  await ir(p, "#/examen-final"); check((await p.$$("#qz .preg")).length === 40, "El examen final no tiene 40 preguntas");
  await ir(p, "#/m/M16/quiz"); check((await p.$$("#qz .preg")).length === 40, "El quiz de M16 no lleva al examen final");

  // 7. Certificado: bloqueado sin requisitos y disponible al cumplirlos
  await ir(p, "#/certificado");
  check((await p.$$("#cn")).length === 0, "El certificado no debería estar disponible sin cumplir los requisitos");
  const respaldo = await p.evaluate(() => window.Progreso.exportar());
  await p.evaluate(B2 => {
    B2.forEach(id => window.Progreso.quiz(id, 90));
    ["nivel-1", "nivel-2", "nivel-3", "nivel-4"].forEach(e => window.Progreso.examen(e, 90));
    window.Progreso.examen("final", 88); window.Progreso.poner("proyecto", { v: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3], pct: 100 });
  }, B.modulos.filter(m => m.n >= 1 && m.n <= 15).map(m => m.id));
  await ir(p, "#/"); await ir(p, "#/certificado");
  check((await p.$$("#cn")).length === 1, "El certificado no se habilita al cumplir los requisitos");
  await p.fill("#cn", "Persona de prueba");
  check((await p.textContent("#cert")).indexOf("Persona de prueba") >= 0, "El certificado no muestra el nombre");

  // 8. Exportar, reiniciar e importar progreso
  const exp = await p.evaluate(() => window.Progreso.exportar());
  await p.evaluate(() => window.Progreso.reiniciar());
  check(await p.evaluate(() => window.Progreso.mejorExamen("final") == null), "Reiniciar no borra el progreso");
  await p.evaluate(t => window.Progreso.importar(t), exp);
  check(await p.evaluate(() => window.Progreso.mejorExamen("final")) === 88, "Importar no recupera el progreso");
  await p.evaluate(t => window.Progreso.importar(t), respaldo);
  await ir(p, "#/mi-progreso"); check((await p.$$("#exp")).length === 1 && (await p.$$("#imp")).length === 1, "Mi progreso no ofrece exportar e importar");

  // 9. Calculadoras desde la interfaz
  for (const c of ctx.CALCS) {
    await ir(p, "#/calculadoras/" + c.id);
    const t = (await p.textContent("#calcr")).trim();
    check(t.length > 0 && !t.startsWith("⚠"), "La calculadora " + c.id + " no da resultado con sus valores iniciales: «" + t.slice(0, 80) + "»");
  }
  async function calc(id, valores, espera) {
    await ir(p, "#/calculadoras/" + id);
    for (const k of Object.keys(valores)) await p.fill("#calc [name=" + k + "]", valores[k]);
    await p.click("#calc button[type=submit]");
    const t = await p.textContent("#calcr"); check(t.indexOf(espera) >= 0, "Calculadora " + id + ": esperaba «" + espera + "» y salió «" + t.slice(0, 160) + "»");
  }
  await calc("C3", { a: "20000", b: "0.25", c: "0", d: "16" }, "58");
  await calc("C7", { a: "1600", b: "400", c: "50" }, "12.5");
  await calc("C13", { a: "100000", b: "1", c: "40", d: "36" }, "250");
  await calc("C16", { a: "8" }, "9");
  await calc("C5", { a: "12,5", b: "5" }, "7.14");
  await calc("C7", { a: "abc", b: "400", c: "50" }, "número");
  check((await p.textContent("#calcr")).trim().startsWith("⚠"), "C7 no muestra un aviso ante datos no numéricos");

  // 10. Simuladores y herramientas: se dibujan y responden
  for (const s of ctx.SIMS.concat(ctx.HERR)) {
    const tipo = /^S\d+$/.test(s.id) ? "simuladores" : "herramientas";
    await ir(p, "#/" + tipo + "/" + s.id); await p.waitForTimeout(60);
    const html = await p.$eval("#herr", e => e.innerHTML.length).catch(() => 0);
    check(html > 100, "El " + tipo + " " + s.id + " no muestra contenido");
    check((await p.textContent("#herr")).indexOf("No se pudo cargar") < 0, "El " + tipo + " " + s.id + " falló al cargar");
  }
  // S10: partida completa de 12 meses
  await ir(p, "#/simuladores/S10");
  const empezar = await p.$("#herr .btn"); if (empezar) await empezar.click();
  for (let m = 0; m < 12; m++) { const a = await p.$("#s10a"); if (!a) break; await a.click(); await p.waitForTimeout(20); }
  check((await p.textContent("#herr")).indexOf("Resultado final") >= 0, "S10: no se llega al resultado final de 12 meses");
  // Diario de inversión: guarda entradas
  await ir(p, "#/herramientas/diario");
  const campos = await p.$$("#herr input[type=text], #herr textarea");
  for (const c of campos.slice(0, 3)) await c.fill("Prueba de diario");
  const guardar = await p.$("#herr button"); if (guardar) await guardar.click();
  check(await p.evaluate(() => JSON.stringify(window.Progreso.datos()).indexOf("Prueba de diario") >= 0), "El diario no guarda la entrada");

  // 11. Menú en celular
  await cx.close();
  const m = await nueva({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, "light");
  await m.p.click("#menubtn"); check(await m.p.isVisible("#menu"), "El menú no se abre en el celular");
  await m.p.click("#menu a[href='#/glosario']"); await m.p.waitForTimeout(60);
  check(await m.p.isHidden("#menu"), "El menú no se cierra al navegar");
  check((await m.p.textContent("main h1")).indexOf("Glosario") >= 0, "El menú no lleva a la página elegida");
  check(await m.p.isVisible(".bottombar"), "No se ve la barra inferior en el celular");
  await m.cx.close();

  await nav.close();
  const unicos = [...new Set(errores)];
  unicos.forEach(e => console.log("ERROR DEL NAVEGADOR: " + e));
  check(unicos.length === 0, "Hubo " + unicos.length + " errores en la consola o recursos que no cargaron");
  console.log("\nRutas probadas: " + rutas.length + " · Comprobaciones correctas: " + ok + " · Fallos: " + fallos);
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
