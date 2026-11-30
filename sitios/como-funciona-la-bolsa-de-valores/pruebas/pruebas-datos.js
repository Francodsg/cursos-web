// Pruebas de datos del curso: estructura, conteos, plantilla de lecciones, bancos, exámenes y enlaces.
// Ejecutar: node pruebas/pruebas-datos.js
"use strict";
const fs = require("fs"), path = require("path");
const { cargar, RAIZ } = require("./cargar");
const { ctx } = cargar();
const B = ctx.BOLSA;
let fallos = 0, ok = 0;
function prueba(cond, msg) { if (cond) ok++; else { fallos++; console.log("✗ " + msg); } }

// ---------- Conteos generales ----------
prueba(B.modulos.length === 17, "Debe haber 17 módulos (hay " + B.modulos.length + ")");
prueba(B.niveles.length === 6, "Debe haber 6 niveles (hay " + B.niveles.length + ")");
const todas = [];
B.modulos.forEach(m => (B.lecciones[m.id] || []).forEach((l, i) => todas.push({ m, l, i })));
prueba(todas.length === 140, "Debe haber 140 lecciones (hay " + todas.length + ")");
const minLecciones = todas.reduce((a, x) => a + x.l.min, 0);
const minQuiz = B.modulos.reduce((a, m) => a + m.quizMin, 0);
const minEx = Object.keys(B.exMin).reduce((a, k) => a + B.exMin[k], 0);
prueba(minLecciones === 5625, "Las lecciones deben sumar 5,625 min (suman " + minLecciones + ")");
prueba(minLecciones + minQuiz + minEx === 6265, "La duración total debe ser 104 h 25 min = 6,265 min (es " + (minLecciones + minQuiz + minEx) + ")");

// Lecciones por módulo según el plan.
const LEC_MOD = { M0: 3, M1: 9, M2: 9, M3: 8, M4: 9, M5: 8, M6: 10, M7: 9, M8: 9, M9: 8, M10: 8, M11: 9, M12: 9, M13: 8, M14: 9, M15: 10, M16: 5 };
B.modulos.forEach(m => {
  const n = (B.lecciones[m.id] || []).length;
  if (LEC_MOD[m.id] != null) prueba(n === LEC_MOD[m.id], m.id + ": debe tener " + LEC_MOD[m.id] + " lecciones (tiene " + n + ")");
});

// ---------- Conjuntos de referencia ----------
const glos = new Set(B.glosario.map(g => g.id));
prueba(B.glosario.length >= 250, "El glosario debe tener al menos 250 términos (tiene " + B.glosario.length + ")");
prueba(glos.size === B.glosario.length, "Los ids del glosario deben ser únicos");
const fuentes = new Set(B.fuentes.map(f => f.id));
const herr = new Set(["perfil", "fraudes", "comparador", "plan", "diario"]);
for (let i = 1; i <= 16; i++) herr.add("C" + i);
for (let i = 1; i <= 10; i++) herr.add("S" + i);
prueba(ctx.CALCS.length === 16, "Debe haber 16 calculadoras (hay " + ctx.CALCS.length + ")");
prueba(ctx.SIMS.length === 10, "Debe haber 10 simuladores (hay " + ctx.SIMS.length + ")");
prueba(ctx.HERR.length === 5, "Debe haber 5 herramientas (hay " + ctx.HERR.length + ")");

// ---------- Validación de preguntas ----------
const GENS = new Set(Object.keys(ctx.QZ.GEN || {}));
function validarPregunta(q, donde) {
  if (Array.isArray(q)) {
    prueba(typeof q[0] === "string" && q[0].length > 5, donde + ": enunciado vacío");
    prueba(Array.isArray(q[1]) && q[1].length >= 2, donde + ": faltan opciones");
    prueba(Number.isInteger(q[2]) && q[2] >= 0 && q[2] < q[1].length, donde + ": índice de respuesta inválido");
    prueba(new Set(q[1]).size === q[1].length, donde + ": opciones duplicadas");
    prueba(typeof q[3] === "string" && q[3].length > 0, donde + ": falta la explicación");
    if (q[4]) prueba(!!ctx.Graficas.figura(q[4]), donde + ": figura inexistente " + q[4]);
    return;
  }
  prueba(q && typeof q === "object", donde + ": pregunta inválida");
  if (q.t === "num") { prueba(typeof q.r === "number" && isFinite(q.r), donde + ": respuesta numérica inválida"); prueba(typeof q.tol === "number", donde + ": falta tolerancia"); prueba(!!q.e, donde + ": falta explicación"); }
  else if (q.t === "ord") prueba(Array.isArray(q.o) && q.o.length >= 3, donde + ": ordenamiento con pocas opciones");
  else if (q.t === "par") prueba(Array.isArray(q.o) && q.o.length >= 3 && q.o.every(p => p.length === 2), donde + ": relación inválida");
  else if (q.t === "gen") prueba(GENS.has(q.g), donde + ": generador inexistente " + q.g);
  else prueba(false, donde + ": tipo de pregunta desconocido " + q.t);
}
// Texto que identifica una pregunta (las generadas al azar no cuentan como repetidas).
function texto(q) { return Array.isArray(q) ? q[0] + "|" + (q[4] || "") : q.t === "gen" ? null : q.p; }
function unicas(lista) { const t = lista.map(texto).filter(x => x != null); return new Set(t).size === t.length; }

// ---------- Plantilla de cada lección ----------
const CAMPOS = ["n", "t", "min", "sit", "obj", "exp", "clave", "mx", "ej", "real", "err", "act", "q", "res", "g", "h"];
const enlaces = [];
todas.forEach(({ m, l, i }) => {
  const d = m.id + " lección " + (l.n || i + 1);
  CAMPOS.forEach(c => prueba(l[c] != null && l[c] !== "", d + ": falta el campo «" + c + "»"));
  prueba(l.n === m.n + "." + (i + 1), d + ": numeración esperada " + m.n + "." + (i + 1));
  prueba(Number.isInteger(l.min) && l.min > 0, d + ": minutos inválidos");
  const palabras = (l.exp || "").split(/\s+/).filter(Boolean).length;
  prueba(palabras >= 800, d + ": la explicación tiene " + palabras + " palabras (mínimo 800)");
  prueba(Array.isArray(l.obj) && l.obj.length >= 2, d + ": pocos objetivos");
  prueba(l.ej && l.ej.p && Array.isArray(l.ej.pasos) && l.ej.pasos.length >= 2 && l.ej.r, d + ": ejemplo resuelto incompleto");
  prueba(l.real && l.real.t && l.real.f && l.real.v, d + ": caso real sin texto, fuente o fecha de verificación");
  if (l.real && l.real.u) prueba(/^https?:\/\/[^\s]+$/.test(l.real.u), d + ": URL del caso real inválida");
  prueba(Array.isArray(l.err) && l.err.length >= 3, d + ": pocos errores comunes");
  prueba(l.act && l.act.p && l.act.s, d + ": actividad sin enunciado o solución");
  prueba(Array.isArray(l.q) && l.q.length === 5, d + ": el mini-quiz debe tener 5 preguntas");
  (l.q || []).forEach((q, j) => validarPregunta(q, d + " pregunta " + (j + 1)));
  prueba(Array.isArray(l.res) && l.res.length === 5, d + ": el resumen debe tener 5 puntos");
  (l.g || []).forEach(g => prueba(glos.has(g), d + ": término de glosario inexistente «" + g + "»"));
  (l.h || []).forEach(h => prueba(herr.has(h), d + ": herramienta inexistente «" + h + "»"));
  const txt = [l.sit, l.exp, l.clave, l.mx, l.act && l.act.p, l.act && l.act.s].join("\n");
  for (const v of txt.matchAll(/\{\{v:(\d{4})\|([a-z0-9-]+)\}\}/g)) prueba(fuentes.has(v[2]), d + ": fuente de verificación inexistente «" + v[2] + "»");
  prueba(!/\{\{(?!v:\d{4}(\|[a-z0-9-]+)?\}\})/.test(txt), d + ": etiqueta {{…}} mal formada");
  for (const e of txt.matchAll(/\]\((#\/[^)]+)\)/g)) enlaces.push({ d, u: e[1] });
});

// ---------- Bancos de preguntas ----------
B.modulos.forEach(m => {
  const banco = B.bancos[m.id] || [];
  prueba(banco.length >= m.banco, m.id + ": el banco debe tener al menos " + m.banco + " preguntas (tiene " + banco.length + ")");
  banco.forEach((q, j) => validarPregunta(q, m.id + " banco " + (j + 1)));
  prueba(unicas(banco), m.id + ": preguntas repetidas en el banco");
  if (!m.final && !m.diagnostico) prueba((B.lecciones[m.id] || []).length * 5 + banco.length >= m.quizN, m.id + ": no alcanzan las preguntas para el quiz");
});

// ---------- Exámenes ----------
["nivel-1", "nivel-2", "nivel-3", "nivel-4"].forEach(k => {
  const ex = B.examenes[k] || [];
  prueba(ex.length === 25, "El examen " + k + " debe tener 25 preguntas (tiene " + ex.length + ")");
  ex.forEach((q, j) => validarPregunta(q, k + " pregunta " + (j + 1)));
  prueba(unicas(ex), k + ": preguntas repetidas");
});
const fin = B.examenes.final || [];
prueba(fin.length === 40, "El examen final debe tener 40 preguntas (tiene " + fin.length + ")");
fin.forEach((q, j) => validarPregunta(q, "final pregunta " + (j + 1)));
prueba(unicas(fin), "final: preguntas repetidas");
B.niveles.forEach(n => { if (n.examen) prueba(!!B.examenes[n.examen], "Nivel " + n.n + ": examen inexistente " + n.examen); });

// ---------- Enlaces internos ----------
const RUTAS = /^#\/(curso|rutas|glosario|formulas|linea-de-tiempo|personajes|fuentes|buscar|mi-progreso|certificado|aviso|acerca|casos|proyecto|examen-final|simuladores|calculadoras|herramientas|nivel\/\d|m\/M\d+(\/(\d+|quiz))?|examen\/nivel-\d|simuladores\/S\d+|calculadoras\/C\d+|herramientas\/[a-z]+|glosario\/[a-z0-9-]+|fuentes\/[a-z0-9-]+)?([?#].*)?$/;
enlaces.forEach(e => prueba(RUTAS.test(e.u), e.d + ": enlace interno desconocido " + e.u));
// También los enlaces de las actividades de los módulos y de las herramientas.
B.modulos.forEach(m => (m.actividades || []).forEach(a => { for (const e of a.matchAll(/\]\((#\/[^)]+)\)/g)) prueba(RUTAS.test(e[1]), m.id + ": enlace de actividad desconocido " + e[1]); }));
enlaces.filter(e => /^#\/(simuladores|calculadoras|herramientas)\//.test(e.u)).forEach(e => prueba(herr.has(e.u.split("/")[2]), e.d + ": herramienta enlazada inexistente " + e.u));
enlaces.filter(e => /^#\/glosario\//.test(e.u)).forEach(e => prueba(glos.has(e.u.split("/")[2]), e.d + ": término enlazado inexistente " + e.u));
enlaces.filter(e => /^#\/m\/M\d+\/\d+/.test(e.u)).forEach(e => {
  const [, mid, n] = e.u.match(/^#\/m\/(M\d+)\/(\d+)/);
  prueba((B.lecciones[mid] || []).length >= +n, e.d + ": enlace a lección inexistente " + e.u);
});

// ---------- Avisos y archivos ----------
const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
prueba(/No es asesoría financiera/i.test(html), "index.html debe mostrar el aviso «No es asesoría financiera»");
prueba(/lang="es"/.test(html), "index.html debe declarar lang=\"es\"");
for (let i = 0; i <= 16; i++) prueba(fs.existsSync(path.join(RAIZ, "datos", "modulo-" + String(i).padStart(2, "0") + ".js")), "Falta datos/modulo-" + String(i).padStart(2, "0") + ".js");
prueba(B.empresas && B.empresas.length === 12, "Debe haber 12 empresas ficticias");
prueba(B.fuentes.length >= 15, "Debe haber al menos 15 fuentes oficiales");

console.log("\nPruebas de datos: " + ok + " correctas, " + fallos + " con error.");
console.log("Lecciones: " + todas.length + " · Minutos de lecciones: " + minLecciones + " · Total con quizzes y exámenes: " + (minLecciones + minQuiz + minEx) + " min");
process.exit(fallos ? 1 : 0);
