// Pruebas de integridad del contenido. Ejecutar: node pruebas/pruebas-datos.js
"use strict";
const { cargar } = require("./cargar");
const { ctx } = cargar();
const C = ctx.CURSO, Q = ctx.QUIZ, SIMS = ctx.SIMS, CALC = ctx.CALC, FIG = ctx.FIG;
let fallos = 0, ok = 0;
function check(cond, msg) { if (cond) ok++; else { fallos++; console.log("FALLO: " + msg); } }
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ\s]/g, " ").trim().replace(/\s+/g, "-");

// Plan aprobado: [lecciones, minutos de lecciones, minutos del quiz, preguntas del quiz]
const PLAN = { 0: [3, 50, 15, 10], 1: [9, 275, 25, 15], 2: [9, 325, 30, 20], 3: [7, 260, 25, 15], 4: [10, 360, 30, 20], 5: [8, 270, 25, 15], 6: [9, 300, 25, 15], 7: [9, 315, 25, 15], 8: [8, 275, 25, 15], 9: [7, 240, 25, 15], 10: [8, 255, 25, 15], 11: [10, 375, 30, 20], 12: [9, 295, 25, 15], 13: [10, 355, 30, 20], 14: [9, 300, 30, 20], 15: [10, 365, 30, 20], 16: [10, 370, 30, 20], 17: [7, 235, 25, 15], 18: [4, 220, 60, 40] };
const mods = C.modulos, lecIds = new Set(), modIds = new Set(mods.map(m => m.id));
const todasLec = new Set(); mods.forEach(m => m.lecciones.forEach(l => todasLec.add(l.id)));
const glos = new Set(); (ctx.GLOSARIO || []).forEach(g => { glos.add(norm(g.t)); (g.sin || []).forEach(s => glos.add(norm(s))); });
const pers = new Set((ctx.PERSONAJES || []).map(p => p.id));
check(new Set(mods.map(m => m.n)).size === mods.length, "números de módulo repetidos");

function textos(obj, out) { if (typeof obj === "string") out.push(obj); else if (Array.isArray(obj)) obj.forEach(x => textos(x, out)); else if (obj && typeof obj === "object") Object.keys(obj).forEach(k => textos(obj[k], out)); return out; }
function revisarEnlaces(txt, donde) {
  for (const m of txt.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) check(glos.has(norm(m[1])), donde + ": término de glosario inexistente [[" + m[1] + "]]");
  for (const m of txt.matchAll(/\]\((#[^)\s]+)\)/g)) {
    const r = m[1].replace(/^#\//, "").split("?")[0].split("/");
    const ok2 = r[0] === "leccion" ? todasLec.has(r[1]) : r[0] === "modulo" || r[0] === "quiz" ? modIds.has(r[1]) : r[0] === "calculadora" ? !!C.calcs[r[1]] : r[0] === "simulacion" ? !!C.sims[r[1]] : r[0] === "personajes" ? !r[1] || pers.has(r[1]) : ["", "curso", "laboratorio", "calculadoras", "simulaciones", "glosario", "formulas", "personajes", "linea-de-tiempo", "mitos", "compra", "progreso", "ajustes", "acerca", "buscar", "examen-final", "certificado"].includes(r[0]);
    check(ok2, donde + ": enlace interno roto " + m[1]);
  }
}
function revisarPregunta(q, donde) {
  check(typeof q.p === "string" && q.p.length > 5, donde + ": enunciado vacío");
  check(typeof q.e === "string" && q.e.length > 5, donde + ": falta retroalimentación (e)");
  if (q.t === "om") { check(Array.isArray(q.o) && q.o.length >= 2, donde + ": pocas opciones"); check(Number.isInteger(q.c) && q.c >= 0 && q.c < q.o.length, donde + ": índice de respuesta correcta fuera de rango"); check(new Set(q.o).size === q.o.length, donde + ": opciones repetidas"); }
  else if (q.t === "vf") check(typeof q.c === "boolean", donde + ": vf sin booleano");
  else if (q.t === "num") { check(typeof q.r === "number" && isFinite(q.r), donde + ": respuesta numérica no válida"); check(Q.comprobarNum(q, String(q.r).replace(".", ",")) === true, donde + ": la respuesta correcta no se acepta"); }
  else if (q.t === "txt") { check(typeof q.r === "string" && q.r.length > 0, donde + ": respuesta de texto vacía"); check(Q.comprobarTxt(q, q.r) === true, donde + ": la respuesta de texto no se acepta"); }
  else if (q.t === "ord") check(Array.isArray(q.o) && q.o.length >= 3, donde + ": ordenar con menos de 3 pasos");
  else if (q.t === "diag") { check(!!Q.DIAGRAMAS[q.dia], donde + ": diagrama inexistente " + q.dia); if (Q.DIAGRAMAS[q.dia]) check(Q.DIAGRAMAS[q.dia]().indexOf('data-z="' + q.c + '"') >= 0, donde + ": zona correcta inexistente " + q.c); }
  else check(false, donde + ": tipo de pregunta desconocido " + q.t);
}

let minTotal = 0, nLec = 0, nPreg = 0, palabras = 0, nForm = 0;
mods.forEach(m => {
  const d = "M" + m.n, plan = PLAN[m.n];
  ["titulo", "objetivo", "evaluacion"].forEach(k => check(typeof m[k] === "string" && m[k].length > 5, d + ": falta " + k));
  check(Array.isArray(m.actividades) && m.actividades.length >= 2, d + ": faltan actividades prácticas");
  check(Array.isArray(m.ejemplos) && m.ejemplos.length >= 2, d + ": faltan ejemplos");
  check(!!plan, d + ": no está en el plan");
  if (plan) { check(m.lecciones.length === plan[0], d + ": tiene " + m.lecciones.length + " lecciones y el plan dice " + plan[0]); check(m.quizMin === plan[2], d + ": quiz de " + m.quizMin + " min, el plan dice " + plan[2]); check((m.quizN || 15) === plan[3], d + ": quiz de " + m.quizN + " preguntas, el plan dice " + plan[3]); }
  (m.sims || []).forEach(s => { check(!!C.sims[s], d + ": simulador inexistente " + s); check(typeof SIMS[s] === "function", d + ": simulador sin implementar " + s); });
  (m.calcs || []).forEach(s => check(!!C.calcs[s] && !!CALC.DEF[s], d + ": calculadora inexistente " + s));
  (m.gen || []).forEach(g => check(typeof Q.GEN[g] === "function", d + ": generador inexistente " + g));
  (m.extra || []).forEach((q, k) => { revisarPregunta(q, d + " extra " + (k + 1)); nPreg++; });
  let minMod = 0;
  m.lecciones.forEach((l, j) => {
    const dl = "Lección " + l.id; nLec++;
    check(!lecIds.has(l.id), dl + ": id repetido"); lecIds.add(l.id);
    check(l.id === m.n + "-" + (j + 1), dl + ": id no coincide con su posición");
    ["t", "d", "preg", "txt", "vida", "act"].forEach(k => check(typeof l[k] === "string" && l[k].length > (k === "t" ? 3 : 10), dl + ": falta " + k));
    check(l.min > 0, dl + ": falta duración");
    check(Array.isArray(l.obj) && l.obj.length >= 2 && l.obj.length <= 3, dl + ": debe tener 2 o 3 objetivos");
    check(Array.isArray(l.res) && l.res.length === 5, dl + ": el resumen no tiene 5 puntos");
    check(Array.isArray(l.quiz) && l.quiz.length === 5, dl + ": el mini-quiz no tiene 5 preguntas");
    check(Array.isArray(l.err) && l.err.length >= 2, dl + ": menos de 2 errores frecuentes");
    check(l.fig && typeof FIG[l.fig] === "function", dl + ": falta el diagrama «Así se ve» (" + l.fig + ")");
    if (l.fig && FIG[l.fig]) check(/^<svg/.test(FIG[l.fig]()), dl + ": el diagrama no es SVG");
    check(l.ej && l.ej.enun && Array.isArray(l.ej.pasos) && l.ej.pasos.length >= 2 && l.ej.res, dl + ": ejemplo paso a paso incompleto");
    if (l.seg) check(["verde", "amarillo", "rojo"].includes(l.seg), dl + ": seguridad no válida");
    const pal = (l.txt.match(/\S+/g) || []).length; palabras += pal; check(pal >= (m.n === 0 ? 250 : 300), dl + ": explicación corta (" + pal + " palabras)");
    check(/\[\[/.test(l.txt + (l.vida || "")), dl + ": no enlaza ninguna palabra clave del glosario");
    (l.quiz || []).forEach((q, k) => { revisarPregunta(q, dl + " pregunta " + (k + 1)); nPreg++; });
    [].concat(l.sim || []).forEach(s => { check(!!C.sims[s], dl + ": simulador inexistente " + s); check(typeof SIMS[s] === "function", dl + ": simulador sin implementar " + s); });
    [].concat(l.calc || []).forEach(s => check(!!C.calcs[s], dl + ": calculadora inexistente " + s));
    if (l.form !== undefined) { check(Array.isArray(l.form) && l.form.length > 0, dl + ": form vacío"); (l.form || []).forEach((f, k) => check(Array.isArray(f) && f.length === 2 && typeof f[0] === "string" && f[0].length > 3 && typeof f[1] === "string" && f[1].length > 10, dl + ": fórmula " + (k + 1) + " mal formada")); nForm += (l.form || []).length; }
    if (l.rubrica) check(l.rubrica.length === 5, dl + ": la rúbrica debe tener 5 criterios");
    revisarEnlaces(textos(l, []).join("\n"), dl);
    minMod += l.min;
  });
  revisarEnlaces(textos([m.actividades, m.ejemplos, m.objetivo, m.evaluacion], []).join("\n"), d);
  if (plan) check(minMod === plan[1], d + ": lecciones suman " + minMod + " min, el plan dice " + plan[1]);
  minTotal += minMod + m.quizMin;
});

Object.keys(C.sims).forEach(s => check(typeof SIMS[s] === "function", "Simulador sin implementar: " + s));
Object.keys(C.calcs).forEach(s => check(!!CALC.DEF[s], "Calculadora sin implementar: " + s));
check(Object.keys(C.sims).length === 18, "Deben existir 18 simuladores");
check(Object.keys(C.calcs).length === 7, "Deben existir 7 calculadoras");
// Cada simulador se usa en al menos una lección
const usados = new Set(); mods.forEach(m => m.lecciones.forEach(l => [].concat(l.sim || []).forEach(s => usados.add(s))));

const gt = (ctx.GLOSARIO || []).map(g => norm(g.t)); check(new Set(gt).size === gt.length, "términos de glosario repetidos");
(ctx.GLOSARIO || []).forEach(g => revisarEnlaces(g.d, "Glosario " + g.t));
(ctx.PERSONAJES || []).forEach(p => revisarEnlaces(p.txt, "Personaje " + p.id));
(ctx.MITOS || []).forEach(x => { if (x.lec) check(todasLec.has(x.lec) || mods.length < 19, "Mito: lección inexistente " + x.lec); });
(ctx.COMPRA || []).forEach(g => revisarEnlaces(g.items.join("\n"), "Lista de compra"));

const completo = mods.length === 19;
if (completo) {
  check(nLec === 156, "El curso debe tener 156 lecciones (tiene " + nLec + ")");
  check(minTotal === 5975, "La duración total debe ser 5 975 min = 99 h 35 min (es " + minTotal + ")");
  check((ctx.GLOSARIO || []).length >= 195, "El glosario debe tener unos 200 términos");
  check((ctx.PERSONAJES || []).length >= 16, "Deben existir al menos 16 personajes");
  check((ctx.LINEA || []).length >= 40, "La línea de tiempo debe tener al menos 40 hitos");
  (ctx.PERSONAJES || []).forEach(p => (p.lec || []).forEach(l => check(lecIds.has(l), "Personaje " + p.id + ": lección inexistente " + l)));
  Object.keys(C.sims).forEach(s => check(usados.has(s), "El simulador " + s + " no se usa en ninguna lección"));
  for (let i = 0; i < 20; i++) check(Q.examenFinal().length === 40, "El examen final debe tener 40 preguntas");
  const m18 = mods.filter(m => m.id === "m18")[0]; check(m18 && m18.lecciones.some(l => l.rubrica), "M18 debe tener la rúbrica del proyecto");
  check(nForm >= 50, "La hoja de fórmulas debe reunir al menos 50 fórmulas (tiene " + nForm + ")");
  ["2-1", "2-4", "2-5", "2-7", "8-1", "9-3", "9-4", "13-10"].forEach(id => { const l = [].concat(...mods.map(m => m.lecciones)).filter(x => x.id === id)[0]; check(l && l.form && l.form.length, "La lección " + id + " debe tener sus fórmulas clave"); });
  const textoForm = [].concat(...mods.map(m => m.lecciones)).map(l => (l.form || []).map(f => f[0]).join(" ")).join(" ");
  ["2ⁿ", "8 bits", "GiB", "× 16", "ancho × alto", "× 1,4", "÷ eficiencia", "Mbps ÷ 8", "kWh", "log₂"].forEach(t => check(textoForm.indexOf(t) >= 0, "Falta en la hoja de fórmulas: " + t));
  const m14 = mods.filter(m => m.id === "m14")[0]; check(m14 && m14.criticas && Q.bancoModulo(m14).filter(q => q.crit).length >= 5, "M14 debe tener preguntas críticas");
}
mods.filter(m => m.id !== "m18").forEach(m => { for (let i = 0; i < 5; i++) { const q = Q.quizModulo(m); check(q.length === (m.quizN || 15), "M" + m.n + ": el quiz de módulo tiene " + q.length + " preguntas, se esperaban " + (m.quizN || 15)); } });
// Los generadores dan preguntas válidas
Object.keys(Q.GEN).forEach(g => { for (let i = 0; i < 30; i++) revisarPregunta(Q.GEN[g](), "Generador " + g); });

console.log("\nMódulos: " + mods.length + " · Lecciones: " + nLec + " · Minutos: " + minTotal + " (" + Math.floor(minTotal / 60) + " h " + minTotal % 60 + " min) · Preguntas escritas: " + nPreg + " · Palabras de explicación: " + palabras + " · Glosario: " + (ctx.GLOSARIO || []).length + " · Fórmulas: " + nForm);
console.log("Comprobaciones correctas: " + ok + " · Fallos: " + fallos);
process.exit(fallos ? 1 : 0);
