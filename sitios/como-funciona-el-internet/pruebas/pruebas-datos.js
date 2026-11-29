// Integridad de los datos del curso: módulos, lecciones, preguntas, duraciones y enlaces internos.
// Ejecutar: node pruebas/pruebas-datos.js
"use strict";
const fs = require("fs"), path = require("path");
const { cargar, RAIZ } = require("./cargar");
const { ctx } = cargar();
const C = ctx.CURSO;
let ok = 0, fallos = 0;
function check(c, m) { if (c) ok++; else { fallos++; console.log("FALLO: " + m); } }

// Lo que fija el plan: [lecciones, minutos de lecciones, minutos de quiz]
const PLAN = { m0: [3, 50, 15], m1: [8, 260, 25], m2: [9, 310, 25], m3: [8, 290, 25], m4: [9, 320, 30], m5: [9, 320, 30], m6: [7, 240, 25], m7: [9, 310, 30], m8: [9, 305, 30], m9: [8, 265, 25], m10: [8, 275, 25], m11: [8, 270, 25], m12: [8, 275, 25], m13: [9, 310, 30], m14: [8, 265, 25], m15: [8, 275, 25], m16: [8, 265, 25], m17: [8, 280, 25], m18: [10, 400, 30], m19: [8, 270, 25], m20: [8, 270, 25], m21: [8, 275, 30], m22: [8, 280, 25], m23: [8, 265, 30], m24: [7, 230, 25], m25: [7, 230, 25], m26: [8, 265, 25], m27: [6, 290, 60] };
const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
const completo = C.modulos.length === 28;

const ids = new Set(), todas = [];
C.modulos.forEach(m => {
  const p = PLAN[m.id];
  check(p, "Módulo desconocido " + m.id);
  if (!p) return;
  const minL = m.lecciones.reduce((s, l) => s + l.min, 0);
  check(m.lecciones.length === p[0], m.id + ": " + m.lecciones.length + " lecciones, el plan dice " + p[0]);
  check(minL === p[1], m.id + ": " + minL + " min de lecciones, el plan dice " + p[1]);
  check(m.quizMin === p[2], m.id + ": quiz de " + m.quizMin + " min, el plan dice " + p[2]);
  check(m.nivel >= 0 && m.nivel <= 8 && C.niveles[m.nivel], m.id + ": nivel inválido");
  check(m.objetivo && m.evaluacion, m.id + ": falta objetivo o evaluación");
  (m.sims || []).forEach(s => check(C.sims[s], m.id + ": simulación inexistente " + s));
  (m.herr || []).forEach(s => check(C.herr[s], m.id + ": herramienta inexistente " + s));
  (m.gen || []).forEach(g => check(ctx.QUIZ.GEN[g], m.id + ": generador inexistente " + g));
  const banco = ctx.QUIZ.bancoModulo(m);
  check(banco.length >= (m.quizN || 15), m.id + ": el banco tiene " + banco.length + " preguntas y el quiz pide " + (m.quizN || 15));
  if (m.criticas) check(banco.filter(q => q.crit).length >= 3, m.id + ": pocas preguntas críticas");
  m.lecciones.forEach((l, j) => {
    todas.push({ l, m });
    check(!ids.has(l.id), "Lección repetida " + l.id); ids.add(l.id);
    check(l.id === m.n + "-" + (j + 1), "Id de lección fuera de orden: " + l.id + " en " + m.id);
    ["t", "d", "preg", "txt"].forEach(k => check(typeof l[k] === "string" && l[k].trim().length > 5, l.id + ": falta «" + k + "»"));
    check(Array.isArray(l.obj) && l.obj.length >= 2, l.id + ": menos de 2 objetivos");
    check(l.txt.split(/\s+/).length >= (m.n === 27 ? 200 : 260), l.id + ": texto corto (" + l.txt.split(/\s+/).length + " palabras)");
    check(l.ej && l.ej.tit && l.ej.txt, l.id + ": falta el ejemplo");
    check(l.vida, l.id + ": falta «En tu vida diaria»");
    check(Array.isArray(l.err) && l.err.length >= 2, l.id + ": menos de 2 errores frecuentes");
    check(Array.isArray(l.ejer) && l.ejer.length >= 2 && l.ejer.every(e => e.length === 2 && e[0] && e[1]), l.id + ": ejercicios incompletos");
    check(Array.isArray(l.res) && l.res.length >= 4, l.id + ": resumen corto");
    check(Array.isArray(l.quiz) && l.quiz.length === 5, l.id + ": el mini-quiz debe tener 5 preguntas");
    [].concat(l.sim || []).forEach(s => check(C.sims[s], l.id + ": simulación inexistente " + s));
    [].concat(l.herr || []).forEach(s => check(C.herr[s], l.id + ": herramienta inexistente " + s));
    (l.rubrica || []).forEach(r => check(r.length === 5, l.id + ": fila de rúbrica incompleta"));
  });
});

// Preguntas bien formadas
function revisarPregunta(q, donde) {
  check(q.p && q.e, donde + ": pregunta sin enunciado o explicación");
  if (q.t === "om") check(Array.isArray(q.o) && q.o.length >= 3 && q.c >= 0 && q.c < q.o.length && new Set(q.o).size === q.o.length, donde + ": opción múltiple mal formada («" + q.p.slice(0, 50) + "»)");
  else if (q.t === "vf") check(typeof q.c === "boolean", donde + ": verdadero/falso sin booleano");
  else if (q.t === "num") check(isFinite(q.r), donde + ": numérica sin respuesta");
  else if (q.t === "ord") check(Array.isArray(q.o) && q.o.length >= 3, donde + ": ordenar con menos de 3 pasos");
  else if (q.t === "rel") check(Array.isArray(q.pares) && q.pares.length >= 3 && new Set(q.pares.map(p => p[1])).size === q.pares.length, donde + ": relacionar mal formada");
  else check(false, donde + ": tipo de pregunta desconocido " + q.t);
}
C.modulos.forEach(m => { m.lecciones.forEach(l => (l.quiz || []).forEach(q => revisarPregunta(q, l.id))); (m.extra || []).forEach(q => { revisarPregunta(q, m.id + " extra"); if (q.lec) check(ids.has(q.lec), m.id + ": extra apunta a lección inexistente " + q.lec); }); });
// Generadores
Object.keys(ctx.QUIZ.GEN).forEach(g => { for (let i = 0; i < 20; i++) { const q = ctx.QUIZ.GEN[g](); revisarPregunta(q, "generador " + g); check(ctx.QUIZ.comprobarNum(q, String(q.r).replace(".", ",")) === true, "generador " + g + ": su propia respuesta no se acepta"); } });
// Respuestas correctas no siempre en la misma posición
const pos = [0, 0, 0, 0]; todas.forEach(x => x.l.quiz.forEach(q => { if (q.t === "om" && q.c < 4) pos[q.c]++; }));
const totOM = pos.reduce((a, b) => a + b, 0); if (totOM > 40) check(Math.max(...pos) / totOM < 0.5, "Las respuestas correctas se concentran en una posición: " + pos.join(", "));

// Enlaces internos y términos del glosario
const rutasValidas = /^#\/(|curso.*|laboratorio|simulaciones|herramientas|examenes|examen-final|certificado.*|progreso|ajustes|acerca|glosario.*|personajes.*|linea-de-tiempo.*|mitos.*|viaje-de-un-clic.*|si-te-estafaron|plan-seguridad|buscar.*)$/;
function revisarEnlaces(txt, donde) {
  for (const mm of String(txt || "").matchAll(/\]\((#[^)\s]+)\)/g)) {
    const r = mm[1]; let bien = rutasValidas.test(r);
    let x;
    if ((x = r.match(/^#\/leccion\/([\d-]+)/))) bien = !completo || ids.has(x[1]) || !C.modulos.some(m => m.n === +x[1].split("-")[0]);
    if ((x = r.match(/^#\/modulo\/(m\d+)/))) bien = !completo || C.modulos.some(m => m.id === x[1]);
    if ((x = r.match(/^#\/quiz\/(m\d+)/))) bien = !completo || C.modulos.some(m => m.id === x[1]);
    if ((x = r.match(/^#\/simulacion\/(S\d+)/))) bien = !!C.sims[x[1]];
    if ((x = r.match(/^#\/herramienta\/(H\d+)/))) bien = !!C.herr[x[1]];
    if ((x = r.match(/^#\/examen\/(\d)/))) bien = true;
    check(bien, donde + ": enlace roto " + r);
  }
}
todas.forEach(({ l }) => [l.txt, l.dentro, l.vida, l.ej && l.ej.txt].concat(l.err || [], l.res || [], (l.ejer || []).flat()).forEach(t => revisarEnlaces(t, l.id)));
C.modulos.forEach(m => (m.actividades || []).forEach(a => revisarEnlaces(a, m.id)));
revisarEnlaces(ctx.AYUDA, "ayuda"); (ctx.VIAJE.pasos || []).forEach(p => { revisarEnlaces(p.d, "viaje"); if (completo) (p.lec || []).forEach(x => check(ids.has(x), "viaje: lección inexistente " + x)); });
// Lecciones citadas por el glosario, personajes, mitos y línea de tiempo
if (completo) {
  (ctx.GLOSARIO || []).forEach(g => check(!g.lec || ids.has(g.lec), "glosario «" + g.t + "»: lección inexistente " + g.lec));
  (ctx.PERSONAJES || []).forEach(p => (p.lec || []).forEach(x => check(ids.has(x), "personaje " + p.id + ": lección inexistente " + x)));
  (ctx.MITOS || []).forEach(p => check(!p.lec || ids.has(p.lec), "mito: lección inexistente " + p.lec));
  (ctx.LINEA || []).forEach(p => check(!p.lec || ids.has(p.lec), "línea de tiempo: lección inexistente " + p.lec));
}
// Glosario sin repetidos
const gl = new Set(); (ctx.GLOSARIO || []).forEach(g => { const k = g.t.toLowerCase(); check(!gl.has(k), "glosario repetido: " + g.t); gl.add(k); check(g.d && g.d.length > 20, "glosario «" + g.t + "» sin definición"); });

// Archivos cargados por index.html
for (const mm of html.matchAll(/<script src="([^"]+)"><\/script>/g)) check(fs.existsSync(path.join(RAIZ, mm[1])), "index.html carga un archivo que no existe: " + mm[1]);
C.modulos.forEach(m => check(html.indexOf('datos/modulo-' + String(m.n).padStart(2, "0") + ".js") >= 0, "index.html no carga el módulo " + m.id));

// Totales
const minLec = C.modulos.reduce((s, m) => s + m.lecciones.reduce((a, l) => a + l.min, 0), 0), minQ = C.modulos.reduce((s, m) => s + m.quizMin, 0);
console.log("Módulos: " + C.modulos.length + " · lecciones: " + todas.length + " · minutos de lecciones: " + minLec + " · quizzes: " + minQ + " · total: " + Math.floor((minLec + minQ) / 60) + " h " + (minLec + minQ) % 60 + " min");
console.log("Preguntas: " + todas.reduce((s, x) => s + x.l.quiz.length, 0) + " de mini-quiz + " + C.modulos.reduce((s, m) => s + (m.extra || []).length, 0) + " extra · glosario: " + (ctx.GLOSARIO || []).length + " · simulaciones: " + Object.keys(C.sims).length + " · herramientas: " + Object.keys(C.herr).length);
if (completo) { check(todas.length === 222, "El plan pide 222 lecciones"); check(minLec === 7660 && minQ === 765, "Duración distinta del plan (140 h 25 min)"); check(Object.keys(C.sims).length === 30, "Deben ser 30 simulaciones"); check(Object.keys(C.herr).length === 13, "Deben ser 13 herramientas"); }
else console.log("(Curso incompleto: los totales del plan se revisan cuando estén los 28 módulos.)");
console.log("Datos: " + ok + " comprobaciones correctas, " + fallos + " fallos.");
process.exit(fallos ? 1 : 0);
