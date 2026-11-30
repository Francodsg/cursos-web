// Pruebas de punta a punta en Chromium (Playwright): rutas, errores, diseño adaptable,
// tema, progreso, buscador, quizzes, calculadoras y simuladores.
// Ejecutar: node pruebas/pruebas-navegador.js [carpeta-de-capturas]
"use strict";
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs");
const { cargar } = require("./cargar");
const URL0 = "file://" + path.join(__dirname, "..", "index.html");
const CAPT = process.argv[2] || null;
const { ctx } = cargar();
const C = ctx.CURSO, CLAVE = "computadora-progreso-v1";
let ok = 0, fallos = 0;
function check(c, m) { if (c) ok++; else { fallos++; console.log("FALLO: " + m); } }

(async () => {
  const nav = await chromium.launch();
  const errores = [];
  async function nueva(opc) {
    const cx = await nav.newContext(Object.assign({ deviceScaleFactor: 1 }, opc));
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
  async function responder(cont) {
    const qs = await cont.$$(".q");
    for (const q of qs) {
      const op = await q.$(".opcion"); if (op) { await op.click(); continue; }
      const z = await q.$(".zona"); if (z) { await z.click(); continue; }
      const inp = await q.$("input"); if (inp) { await inp.fill("1"); await (await q.$(".comprobar")).click(); continue; }
      const c = await q.$(".comprobar"); if (c) await c.click();
    }
    return qs.length;
  }

  const rutas = ["#/", "#/curso", "#/curso?ruta=armar", "#/laboratorio", "#/simulaciones", "#/calculadoras", "#/glosario", "#/formulas", "#/personajes", "#/linea-de-tiempo", "#/mitos", "#/compra", "#/progreso", "#/ajustes", "#/acerca", "#/buscar?q=memoria", "#/examen-final", "#/certificado", "#/certificado/nivel-1", "#/ruta-que-no-existe"];
  C.modulos.forEach(m => { rutas.push("#/modulo/" + m.id, "#/quiz/" + m.id); m.lecciones.forEach(l => rutas.push("#/leccion/" + l.id)); });
  Object.keys(C.sims).forEach(s => rutas.push("#/simulacion/" + s));
  Object.keys(C.calcs).forEach(s => rutas.push("#/calculadora/" + s));

  // 1. Todas las rutas en celular y en PC, sin errores ni desbordamiento
  for (const [nombre, vp] of [["celular", { width: 390, height: 844 }], ["PC", { width: 1366, height: 768 }]]) {
    const { cx, p } = await nueva({ viewport: vp, isMobile: nombre === "celular", hasTouch: nombre === "celular" });
    for (const r of rutas) {
      await ir(p, r);
      const h1 = await p.$eval("main h1", e => e.textContent).catch(() => "");
      check(h1.length > 0, "Sin título h1 en " + r + " (" + nombre + ")");
      await sinDesborde(p, r + " (" + nombre + ")");
    }
    if (CAPT) { fs.mkdirSync(CAPT, { recursive: true }); for (const r of ["#/", "#/leccion/0-3", "#/formulas", "#/simulacion/S6", "#/simulacion/S9", "#/calculadora/C3"]) { await ir(p, r); await p.waitForTimeout(200); await p.screenshot({ path: path.join(CAPT, nombre + "-" + r.replace(/[#/?=]/g, "_") + ".png") }); } }
    await cx.close();
  }

  const { cx, p } = await nueva({ viewport: { width: 1280, height: 800 } });
  // 2. Tema claro y oscuro
  await ir(p, "#/");
  const fondo = () => p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await p.evaluate(() => window.ponerTema("light")); const f1 = await fondo();
  await p.click("#tema"); const f2 = await fondo();
  check(f1 !== f2, "El botón de tema no cambia los colores");
  check(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === "dark", "El tema oscuro no se aplica");
  await p.reload(); await p.waitForSelector("main h1");
  check(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === "dark", "El tema no se recuerda al recargar");
  if (CAPT) { await ir(p, "#/leccion/0-3"); await p.screenshot({ path: path.join(CAPT, "oscuro-leccion.png") }); }
  await p.evaluate(() => window.ponerTema("light"));

  // 3. Buscador en vivo, sinónimos y página de resultados
  await ir(p, "#/");
  await p.fill("#q", "seguridad"); await p.waitForTimeout(80);
  check(await p.isVisible("#sugerencias"), "No aparecen sugerencias al escribir");
  await p.keyboard.press("Escape");
  const busquedas = ["seguridad", "buscador", "estatica", "segurdad"].concat(C.modulos.length > 5 ? ["placa base", "ordenador", "raton", "memoria ram", "contrasena", "binario"] : []);
  for (const q of busquedas) { const n = await p.evaluate(q => window.BUSCADOR.buscar(q).length, q); check(n > 0, "Sin resultados para «" + q + "»"); }
  await ir(p, "#/buscar?q=zzzzqqq"); check((await p.textContent("main")).indexOf("No encontré") >= 0, "Falta el mensaje de búsqueda vacía");
  await ir(p, "#/"); await p.keyboard.press("/"); check(await p.evaluate(() => document.activeElement.id) === "q", "La tecla / no enfoca el buscador");
  await p.keyboard.press("Escape"); await p.click("main");

  // 4. Lección: mini-quiz con retroalimentación y progreso que persiste al recargar
  const lec = C.modulos[0].lecciones[0].id;
  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForSelector("main h1");
  await ir(p, "#/leccion/" + lec);
  for (const s of ["objetivos", "explicacion", "figura", "vida", "ejemplo", "practica", "errores", "claves", "miniquiz", "resumen"]) check(!!(await p.$("section#" + s)), "La lección no tiene la sección «" + s + "»");
  const n = await responder(await p.$(".quiz-cont"));
  check((await p.$$(".quiz-cont .retro:not([hidden])")).length === n, "No se muestra la retroalimentación de cada pregunta del mini-quiz");
  check((await p.textContent(".quiz-cont .pie-quiz")).indexOf("Resultado") >= 0, "No se muestra el resultado del mini-quiz");
  await p.evaluate(() => document.getElementById("final-leccion").scrollIntoView()); await p.waitForTimeout(300);
  await p.reload(); await p.waitForSelector("main h1");
  const prog = await p.evaluate(k => JSON.parse(localStorage.getItem(k)), CLAVE);
  check(prog && prog.quizzes["l-" + lec] && prog.lecciones[lec] && prog.lecciones[lec].completada, "La lección no queda completada y guardada tras recargar");
  await ir(p, "#/progreso"); check((await p.textContent("main")).indexOf("1 de") >= 0, "Mi progreso no refleja la lección completada");

  // 5. Quiz de módulo con calificación
  const mq = C.modulos.filter(m => m.id !== "m18").slice(-1)[0];
  await ir(p, "#/quiz/" + mq.id);
  const nq = await responder(await p.$("#qz"));
  check(nq === (mq.quizN || 15), "El quiz del módulo tiene " + nq + " preguntas");
  await p.click("#qz .calificar");
  check((await p.$$("#qz .retro:not([hidden])")).length === nq, "El quiz de módulo no muestra la retroalimentación al calificar");
  check(await p.evaluate(a => !!JSON.parse(localStorage.getItem(a[0])).quizzes["m-" + a[1]], [CLAVE, mq.id]), "El resultado del quiz de módulo no se guarda");
  await p.click("#qz .reintentar"); check((await p.$$("#qz .q")).length > 0, "El botón «Volver a intentar» no genera un quiz nuevo");

  // 5 bis. Examen final, nota final y certificado
  if (C.modulos.length === 19) {
    await ir(p, "#/examen-final"); check((await p.$$("#qz .q")).length === 40, "El examen final no tiene 40 preguntas");
    await ir(p, "#/quiz/m18"); check((await p.$$("#qz .q")).length === 40, "El quiz de M18 debe llevar al examen final");
  }
  await ir(p, "#/certificado");
  check((await p.$$("#nombre-cert")).length === 0, "El certificado no debería estar disponible sin aprobar");
  const respaldo = await p.evaluate(() => window.PROGRESO.exportar());
  await p.evaluate(() => { C = window.CURSO; C.modulos.forEach(m => { if (m.n >= 1 && m.n <= 17) window.PROGRESO.registrarQuiz("m-" + m.id, 90); }); window.PROGRESO.registrarQuiz("examen-final", 85); window.PROGRESO.proyecto("18-3", { c0: 4, c1: 3, c2: 3, c3: 4, c4: 3 }); var C; });
  await ir(p, "#/"); await ir(p, "#/certificado");
  if (C.modulos.length === 19) {
    check((await p.textContent("main")).indexOf("Nota final: 87 / 100") >= 0, "La nota final no se calcula bien (esperaba 87)");
    await p.fill("#nombre-cert", "Persona de prueba");
    check((await p.textContent("#cert-nombre")) === "Persona de prueba", "El certificado no muestra el nombre");
  }
  await ir(p, "#/progreso"); check((await p.textContent("main")).indexOf("Examen final aprobado") >= 0, "Falta la insignia del examen final");
  await p.evaluate(t => window.PROGRESO.importar(t), respaldo);

  // 6. Exportar, reiniciar e importar
  const exp = await p.evaluate(() => window.PROGRESO.exportar());
  await p.evaluate(() => window.PROGRESO.reiniciar()); check(await p.evaluate(() => window.PROGRESO.avanceTotal().hechas) === 0, "Reiniciar no borra el progreso");
  await p.evaluate(t => window.PROGRESO.importar(t), exp); check(await p.evaluate(() => window.PROGRESO.avanceTotal().hechas) === 1, "Importar no recupera el progreso");

  // 7. Calculadoras desde la interfaz
  async function calc(id, valores, espera) {
    await ir(p, "#/calculadora/" + id);
    for (const k of Object.keys(valores)) { const sel = "#calc-cont [name=" + k + "]"; const tag = await p.$eval(sel, e => e.tagName); if (tag === "SELECT") await p.selectOption(sel, valores[k]); else await p.fill(sel, valores[k]); }
    await p.click("#calc-cont button[type=submit]");
    const t = await p.textContent("#calc-cont .salida"); check(t.indexOf(espera) >= 0, "Calculadora " + id + ": esperaba «" + espera + "» y salió «" + t + "»");
  }
  for (const id of Object.keys(C.calcs)) { await ir(p, "#/calculadora/" + id); const t = await p.textContent("#calc-cont .salida"); check(t.trim().length > 0 && !/error-campo/.test(await p.getAttribute("#calc-cont .salida", "class")), "La calculadora " + id + " no da resultado con sus valores iniciales: «" + t + "»"); }
  await calc("C1", { c: "1", u: "TB" }, "931,3 GiB");
  await calc("C2", { g: "1", m: "8", e: "100" }, "1 MB/s");
  await calc("C3", { cpu: "105", gpu: "200" }, "650 W");
  await calc("C4", { w: "150", h: "6", d: "30", t: "1,5" }, "27 kWh");
  await calc("C5", { tipo: "imagen", a: "4000", b: "3000" }, "36 MB");
  await calc("C7", { p: "10000", u: "juegos" }, "3700");
  await calc("C1", { c: "abc" }, "No entiendo");

  // 7 bis. Hoja de fórmulas: se llega desde el menú y el pie, reúne las fórmulas y la lección muestra su recuadro
  await ir(p, "#/formulas");
  const filasF = await p.$$eval("main .tabla-formulas tbody tr", t => t.length);
  check(filasF >= 50, "La hoja de fórmulas muestra solo " + filasF + " fórmulas");
  const txtF = await p.textContent("main");
  for (const t of ["MB/s = Mbps ÷ 8", "1 byte = 8 bits", "Píxeles = ancho × alto", "kWh = watts × horas × días ÷ 1 000"]) check(txtF.indexOf(t) >= 0, "La hoja de fórmulas no muestra «" + t + "»");
  check(await p.$$eval("main .tabla-formulas a[href^='#/leccion/']", a => a.length) === filasF, "Cada fórmula debe enlazar a su lección");
  check((await p.$$("footer a[href='#/formulas']")).length === 1, "Falta el enlace a fórmulas en el pie");
  check((await p.$$("#menu a[href='#/formulas']")).length === 1, "Falta el enlace a fórmulas en el menú");
  check(await p.evaluate(() => window.BUSCADOR.buscar("formulas").some(r => r.ruta === "#/formulas")), "El buscador no encuentra la hoja de fórmulas");
  check(await p.evaluate(() => window.BUSCADOR.buscar("Mbps").length > 0), "El buscador no encuentra fórmulas por su contenido");
  await ir(p, "#/leccion/13-10"); check(!!(await p.$("section#formulas .formula-linea")), "La lección 13.10 no muestra su recuadro de fórmulas");
  await ir(p, "#/leccion/0-1"); check(!(await p.$("section#formulas")), "Una lección sin fórmulas no debe mostrar el recuadro");

  // 8. Simuladores: se dibujan y responden a sus controles
  for (const id of Object.keys(C.sims)) {
    await ir(p, "#/simulacion/" + id); await p.waitForTimeout(100);
    const cont = await p.$("#sim-cont .sim-cuerpo");
    check(cont && (await cont.evaluate(e => e.innerHTML.length)) > 100, "El simulador " + id + " no dibuja nada");
    const antes = await p.$eval("#sim-cont .sim-cuerpo", e => e.textContent);
    const r = await p.$("#sim-cont input[type=range]"), bs = await p.$$("#sim-cont .bit, #sim-cont .chip:not(.on), #sim-cont .opcion, #sim-cont .rejilla-pix button, #sim-cont .fila-pix button, #sim-cont .zona, #sim-cont button.btn");
    let despues = antes;
    if (r) { await r.evaluate(e => { e.value = e.max; e.dispatchEvent(new Event("input", { bubbles: true })); }); await p.waitForTimeout(150); despues = await p.$eval("#sim-cont .sim-cuerpo", e => e.textContent); }
    for (let i = 0; i < Math.min(4, bs.length) && despues === antes; i++) { await bs[i].click(); await p.waitForTimeout(400); despues = await p.$eval("#sim-cont .sim-cuerpo", e => e.textContent); }
    check(despues !== antes || !(r || bs.length), "El simulador " + id + " no responde a sus controles");
  }
  // Interacciones concretas
  await ir(p, "#/simulacion/S1"); await p.fill("#sim-cont input[type=text]", "200"); await p.click("#sim-cont .entrada-num button"); check((await p.textContent("#sim-cont .sim-lectura")).indexOf("11001000") >= 0, "S1: 200 debería ser 11001000");
  await ir(p, "#/simulacion/S6"); for (let i = 0; i < 15; i++) await p.click("#sim-cont .btn:not(.sec)"); check((await p.textContent("#sim-cont .sim-lectura")).indexOf("resultado 8") >= 0, "S6: el programa de suma no termina con 8");
  await ir(p, "#/simulacion/S17"); await p.fill("#sim-cont input", "ls"); await p.press("#sim-cont input", "Enter"); check((await p.textContent("#sim-cont .terminal")).indexOf("Documentos/") >= 0, "S17: ls no lista la carpeta");
  await ir(p, "#/simulacion/S11"); await p.selectOption("#sim-cont select >> nth=0", "lga"); check((await p.textContent("#sim-cont .sim-lectura")).indexOf("zócalo") >= 0, "S11: no detecta el zócalo incompatible");
  await ir(p, "#/simulacion/S16"); await p.click("#sim-cont .opcion >> nth=4"); await p.click("#sim-cont .opcion >> nth=0"); check((await p.textContent("#sim-cont")).indexOf("Causa probable") >= 0, "S16: el asistente no llega a una solución");
  await ir(p, "#/simulacion/S15"); await p.click("#sim-cont .btn >> nth=0"); check((await p.textContent("#sim-cont .sim-lectura")).indexOf("ENGAÑO") >= 0, "S15: el primer mensaje es un engaño");

  // 9. Navegación por menú en celular
  await cx.close();
  const m = await nueva({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await m.p.click("#menubtn"); check(await m.p.isVisible("#menu"), "El menú no se abre en el celular");
  await m.p.click("#menu a[href='#/glosario']"); await m.p.waitForTimeout(60); check(await m.p.isHidden("#menu"), "El menú no se cierra al navegar");
  check((await m.p.textContent("main h1")).indexOf("Glosario") >= 0, "El menú no lleva a la página elegida");
  check(await m.p.isVisible(".bottombar"), "No se ve la barra inferior en el celular");
  await m.cx.close();

  await nav.close();
  const unicos = [...new Set(errores)];
  unicos.forEach(e => console.log("ERROR DEL NAVEGADOR: " + e));
  check(unicos.length === 0, "Hubo " + unicos.length + " errores en la consola o recursos que no cargaron");
  console.log("\nRutas probadas: " + rutas.length + " × 2 tamaños · Comprobaciones correctas: " + ok + " · Fallos: " + fallos);
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
