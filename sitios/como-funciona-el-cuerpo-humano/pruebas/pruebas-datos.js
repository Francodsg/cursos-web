// Pruebas de integridad de los datos del curso. Ejecutar desde la carpeta del sitio: node pruebas/pruebas-datos.js
"use strict";
const { cargar } = require("./cargar.js");
const { ctx } = cargar();
const C = ctx.CURSO;
let fallos = 0, ok = 0;
function check(cond, msg) { if (cond) ok++; else { fallos++; console.log("✗ " + msg); } }

// Estructura del plan 11
check(C.modulos.length === 12, "Debe haber 12 módulos (hay " + C.modulos.length + ")");
check(C.niveles.length === 6, "Debe haber 6 niveles");
const lecs = []; C.modulos.forEach(m => m.lecciones.forEach(l => lecs.push({ l, m })));
check(lecs.length === 92, "Debe haber 92 lecciones (hay " + lecs.length + ")");
const esperado = { m0: [3, 50, 15], m1: [7, 245, 25], m2: [10, 375, 30], m3: [8, 295, 25], m4: [8, 300, 25], m5: [8, 300, 25], m6: [7, 255, 25], m7: [9, 335, 30], m8: [7, 250, 25], m9: [8, 295, 25], m10: [9, 320, 30], m11: [8, 280, 25] };
let total = 0;
C.modulos.forEach(m => {
  const e = esperado[m.id], min = m.lecciones.reduce((s, l) => s + l.min, 0);
  check(e && m.lecciones.length === e[0], m.id + ": número de lecciones");
  check(e && min === e[1], m.id + ": minutos de lecciones " + min + " (esperado " + (e && e[1]) + ")");
  check(e && m.quizMin === e[2], m.id + ": minutos de quiz");
  total += min + m.quizMin + (m.finalMin || 0);
  check(m.objetivo && m.evaluacion, m.id + ": objetivo y evaluación");
  check((m.vida || []).length > 0 && (m.actividades || []).length > 0, m.id + ": ejemplos de vida diaria y actividades");
  if (m.n === 0) check((m.diagnostico || []).length >= 10, "m0: quiz diagnóstico de 10 preguntas");
  else check(ctx.QUIZ.bancoModulo(m).length >= (m.quizN || 15), m.id + ": banco suficiente para el quiz de módulo");
});
check(total === 3665, "Duración total 61 h 05 min = 3665 min (hay " + total + ")");

// Lecciones
const ids = new Set();
const TIPOS = ["om", "vf", "mito", "ord", "rel", "diag"];
lecs.forEach(({ l, m }) => {
  const d = l.id;
  check(!ids.has(d), "Id repetido " + d); ids.add(d);
  check(d.split("-")[0] === String(m.n), d + ": el id corresponde al módulo");
  ["t", "d", "preg", "txt", "vida"].forEach(k => check(l[k] && String(l[k]).length > (k === "t" ? 3 : 10), d + ": falta " + k));
  check(l.txt.length > 900, d + ": texto completo (tiene " + l.txt.length + " caracteres)");
  check(Array.isArray(l.obj) && l.obj.length >= 2, d + ": 2 o más objetivos");
  check(l.idea && l.idea.t && ["solida", "probable", "estudio"].includes(l.idea.ev), d + ": idea clave con nivel de evidencia");
  check(l.act && Array.isArray(l.act.pasos) && l.act.pasos.length >= 2 && ["verde", "amarillo"].includes(l.act.seg || "verde"), d + ": actividad práctica segura");
  check(Array.isArray(l.res) && l.res.length === 5, d + ": resumen de 5 puntos");
  check(Array.isArray(l.ejer) && l.ejer.length >= 2, d + ": ejercicios con solución");
  check(Array.isArray(l.quiz) && l.quiz.length === 5, d + ": mini-quiz de 5 preguntas");
  (l.quiz || []).concat(m.extra || []).forEach((q, i) => {
    check(TIPOS.includes(q.t), d + " p" + i + ": tipo de pregunta válido");
    check(q.p && q.e, d + " p" + i + ": enunciado y explicación");
    if (q.t === "om") check(Array.isArray(q.o) && q.o.length >= 3 && q.c >= 0 && q.c < q.o.length, d + " p" + i + ": opciones y respuesta");
    if (q.t === "vf" || q.t === "mito") check(typeof q.c === "boolean", d + " p" + i + ": respuesta booleana");
    if (q.t === "ord") check(Array.isArray(q.o) && q.o.length >= 3, d + " p" + i + ": pasos para ordenar");
    if (q.t === "rel") check(Array.isArray(q.pares) && q.pares.length >= 3, d + " p" + i + ": pares para relacionar");
    if (q.t === "diag") check(ctx.CUERPO.ORG[q.c], d + " p" + i + ": zona del diagrama existe");
  });
  ["sim", "calc", "herr"].forEach(k => { const cat = k === "sim" ? C.sims : k === "calc" ? C.calcs : C.herrs; [].concat(l[k] || []).forEach(x => check(cat[x], d + ": " + k + " " + x + " existe")); });
});
// Temas de salud con «Cuándo consultar»
["0-3", "2-4", "3-3", "4-5", "4-6", "5-8", "6-4", "8-5", "9-2", "9-7", "10-4", "10-9"].forEach(id => check(lecs.find(x => x.l.id === id).l.consultar, id + ": recuadro «Cuándo consultar»"));
const conConsultar = lecs.filter(x => x.l.consultar).length;
check(conConsultar >= 60, "Al menos 60 lecciones con «Cuándo consultar» (hay " + conConsultar + ")");

// Enlaces internos
const rutas = new Set(["", "curso", "progreso", "examenes", "examen-final", "certificado", "herramientas", "simulaciones", "calculadoras", "mis-herramientas", "glosario", "mitos", "cuando-consultar", "pedir-ayuda", "fuentes", "ajustes", "acerca", "buscar"]);
function revisarEnlaces(txt, donde) {
  for (const mm of String(txt).matchAll(/\]\(#\/([^)\s]*)\)/g)) {
    const [r, a] = mm[1].split("?")[0].split("/");
    let valido = rutas.has(r);
    if (r === "leccion") valido = ids.has(a);
    if (r === "modulo" || r === "quiz") valido = C.modulos.some(m => m.id === a);
    if (r === "simulacion") valido = !!C.sims[a];
    if (r === "calculadora") valido = !!C.calcs[a];
    if (r === "herramienta") valido = !!C.herrs[a];
    if (r === "examen-nivel") valido = +a >= 1 && +a <= 4;
    check(valido, donde + ": enlace roto #/" + mm[1]);
  }
}
lecs.forEach(({ l }) => revisarEnlaces([l.txt, l.vida, l.consultar, (l.act.pasos || []).join(" ")].join(" "), l.id));
C.modulos.forEach(m => revisarEnlaces((m.actividades || []).join(" ") + " " + m.evaluacion, m.id));
Object.keys(ctx.PAGINAS).forEach(k => revisarEnlaces(ctx.PAGINAS[k].txt, "página " + k));
// Términos del glosario enlazados con [[ ]]
const glos = new Set(); ctx.GLOSARIO.forEach(g => { glos.add(ctx.BUSCADOR.norm(g.t).trim()); (g.sin || []).forEach(s => glos.add(ctx.BUSCADOR.norm(s).trim())); });
lecs.forEach(({ l }) => { for (const mm of l.txt.matchAll(/\[\[([^\]|]+)/g)) check(glos.has(ctx.BUSCADOR.norm(mm[1]).trim()), l.id + ": término de glosario «" + mm[1] + "»"); });
check(ctx.GLOSARIO.length >= 130, "Glosario de 130 términos o más (hay " + ctx.GLOSARIO.length + ")");
check(ctx.MITOS.length >= 40, "40 mitos o más (hay " + ctx.MITOS.length + ")");
check(ctx.EXAMEN_FINAL.length >= 18, "Casos de la evaluación final");
// Generación de quizzes
const ctxQ = ctx.QUIZ;
C.modulos.forEach(m => { const q = ctxQ.quizModulo(m); check(q.length === (m.quizN || 15), m.id + ": el quiz de módulo tiene " + (m.quizN || 15) + " preguntas (generó " + q.length + ")"); });
for (let n = 1; n <= 4; n++) check(ctxQ.examenNivel(n).length === 20, "Examen del nivel " + n + " con 20 preguntas");
check(ctxQ.examenFinal().length === 40, "Evaluación final con 40 preguntas");
// Buscador
ctx.BUSCADOR.construir();
[["gaseosa", "6-5"], ["cafeina", "8-1"], ["melatonina", "3-3"], ["insomnio", "4-5"], ["zumo", null], ["estres", "10-1"], ["hipnograma", "3-5"]].forEach(([q, lec]) => {
  const r = ctx.BUSCADOR.buscar(q); check(r.length > 0, "El buscador encuentra «" + q + "»");
  if (lec) check(r.slice(0, 15).some(it => it.ruta === "#/leccion/" + lec), "«" + q + "» muestra la lección " + lec + " entre los primeros resultados");
});
check(ctx.BUSCADOR.buscar("cafeína suenno").length > 0, "Tolerancia a un error de escritura");
console.log("\nPruebas de datos: " + ok + " correctas, " + fallos + " fallidas. Lecciones: " + lecs.length + " · duración: " + Math.floor(total / 60) + " h " + (total % 60) + " min");
process.exit(fallos ? 1 : 0);
