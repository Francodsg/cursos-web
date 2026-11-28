// Pruebas de integridad de los datos. Uso: node pruebas/pruebas-datos.js [--parcial]
"use strict";
const { cargar } = require("./cargar.js");
const W = cargar(), C = W.CURSO, F = W.FORMATO, T = W.TASAS;
const parcial = process.argv.includes("--parcial");
let err = [], avisos = [];
const e = m => err.push(m), a = m => avisos.push(m);
// Estructura
if (C.modulos.length !== 28) e("Se esperaban 28 módulos y hay " + C.modulos.length);
if (C.lecciones.length !== 243) e("Se esperaban 243 lecciones y hay " + C.lecciones.length);
const minLec = C.lecciones.reduce((s, l) => s + l.min, 0), minQuiz = C.modulos.reduce((s, m) => s + m.quizMin, 0);
const minEx = C.niveles.reduce((s, n) => s + (n.examen ? n.examen.min : 0), 0), total = minLec + minQuiz + minEx;
if (minLec !== 9425) e("Minutos de lecciones: " + minLec + " (se esperaban 9,425)");
if (minQuiz !== 680) e("Minutos de quizzes de módulo: " + minQuiz + " (se esperaban 680)");
if (total !== 10420) e("Duración total: " + total + " min (se esperaban 10,420 = 173 h 40 min)");
const esperadoNivel = { 0: 70, 1: 1340, 2: 1955, 3: 1700, 4: 1930, 5: 1735, 6: 1690 };
C.niveles.forEach(n => { const t = C.modulos.filter(m => m.nivel === n.id).reduce((s, m) => s + m.lecciones.reduce((x, l) => x + l.min, 0) + m.quizMin, 0) + (n.examen ? n.examen.min : 0); if (t !== esperadoNivel[n.id]) e("Nivel " + n.id + ": " + t + " min, se esperaban " + esperadoNivel[n.id]); });
// Diagramas y herramientas
const D = Object.keys(W.DIAGRAMAS), H = Object.keys(W.HERRAMIENTAS);
for (let i = 1; i <= 18; i++) if (!W.DIAGRAMAS["D" + i]) e("Falta el diagrama D" + i);
["S1", "S2"].concat(Array.from({ length: 15 }, (_, i) => "C" + (i + 2))).forEach(k => { if (!W.HERRAMIENTAS[k]) e("Falta la herramienta " + k); });
// Tasas
Object.keys(T).forEach(k => { const t = T[k]; if (!t.fuente || !t.estado || !t.texto || !t.revisado) e("Tasa incompleta: " + k); if (["oficial", "secundaria", "ejemplo"].indexOf(t.estado) < 0) e("Estado no válido en " + k); });
// Glosario
const G = W.GLOSARIO || [], nombres = new Set();
G.forEach(g => { const n = g[0].toLowerCase(); if (nombres.has(n)) e("Término repetido en el glosario: " + g[0]); nombres.add(n); if (!g[1] || g[1].length < 20) e("Definición muy corta: " + g[0]); if (g[2] && !C.leccion(g[2])) e("Glosario «" + g[0] + "» apunta a una lección inexistente: " + g[2]); });
// Lecciones
const SENSIBLES = /(16 %|8 al millar|33\.5 %|\$350|461\.61|(?<![\d,])500 (USD|dólares)|1,463 fracciones|tasa global)/;
let conTexto = 0, palabras = [], preguntas = 0, faltan = [];
C.lecciones.forEach(l => {
  const d = F.leccion(l.id);
  if (!d) { faltan.push(l.id); return; }
  conTexto++;
  ["sit", "obj", "exp", "ej", "err", "act", "sol", "quiz", "res", "glos"].forEach(s => { if (!d[s] || (Array.isArray(d[s]) && !d[s].length)) e(l.id + ": falta la sección @" + s); });
  if (d.obj && (d.obj.length < 2 || d.obj.length > 4)) e(l.id + ": objetivos fuera de rango (" + d.obj.length + ")");
  if (d.err && (d.err.length < 3 || d.err.length > 6)) e(l.id + ": errores frecuentes fuera de rango (" + d.err.length + ")");
  if (d.res && d.res.length !== 5) e(l.id + ": el resumen debe tener 5 puntos y tiene " + d.res.length);
  if (d.quiz && d.quiz.length !== 5) e(l.id + ": el mini-quiz debe tener 5 preguntas y tiene " + d.quiz.length);
  (d.quiz || []).forEach((p, i) => {
    preguntas++;
    if (p.tipo === "m" && (p.op.length < 2 || p.ok >= p.op.length)) e(l.id + " pregunta " + (i + 1) + ": opciones mal formadas");
    if (p.tipo === "n" && !isFinite(p.resp)) e(l.id + " pregunta " + (i + 1) + ": respuesta numérica no válida");
    if (p.tipo === "o" && p.pasos.length < 3) e(l.id + " pregunta " + (i + 1) + ": ordenar necesita 3 pasos o más");
    if (!p.exp) e(l.id + " pregunta " + (i + 1) + ": falta la explicación");
  });
  const texto = [d.sit, d.exp, d.ej, d.prac, d.act, d.sol, d.legal].join("\n");
  const n = F.textoPlano([texto, (d.obj || []).join(" "), (d.err || []).join(" "), (d.res || []).join(" ")].join(" ")).split(" ").length;
  palabras.push([l.id, n]);
  if (SENSIBLES.test(texto) && !(d.verif && d.verif.length)) e(l.id + ": menciona cifras que cambian y no tiene @verif");
  (d.verif || []).forEach(k => { if (!T[k]) e(l.id + ": clave @verif desconocida «" + k + "»"); });
  (d.diag || []).forEach(k => { if (!W.DIAGRAMAS[k]) e(l.id + ": diagrama desconocido " + k); });
  (d.herr || []).forEach(k => { if (!W.HERRAMIENTAS[k]) e(l.id + ": herramienta desconocida " + k); });
  (texto.match(/\[\[([A-Z]\d+)\]\]/g) || []).forEach(x => { const k = x.slice(2, -2); if (!W.DIAGRAMAS[k] && !W.HERRAMIENTAS[k]) e(l.id + ": incrustado desconocido " + k); });
  (texto.match(/#\/l\/[\d.]+/g) || []).forEach(x => { if (!C.leccion(x.slice(4))) e(l.id + ": enlace a lección inexistente " + x); });
  (texto.match(/#\/herramienta\/\w+/g) || []).forEach(x => { if (!W.HERRAMIENTAS[x.split("/")[2]]) e(l.id + ": enlace a herramienta inexistente " + x); });
  (texto.match(/#\/diagrama\/\w+/g) || []).forEach(x => { if (!W.DIAGRAMAS[x.split("/")[2]]) e(l.id + ": enlace a diagrama inexistente " + x); });
  (texto.match(/\{\{tasa:(\w+)\}\}/g) || []).forEach(x => { const k = x.slice(7, -2); if (!T[k]) e(l.id + ": {{tasa}} desconocida " + k); });
  if (!parcial) (d.glos || []).forEach(g => { if (!nombres.has(g.toLowerCase())) e(l.id + ": término «" + g + "» no está en el glosario"); });
  if (d.titulo) e(l.id + ": no se usa @titulo");
});
if (faltan.length && !parcial) e("Lecciones sin texto: " + faltan.length + " (" + faltan.slice(0, 15).join(", ") + (faltan.length > 15 ? "…" : "") + ")");
// Bancos de quizzes y exámenes
const QZ = W.QUIZ;
C.modulos.forEach(m => {
  if (!m.quizN) return;
  if (faltan.some(id => id.split(".")[0] === String(m.id)) && parcial) return;
  const b = QZ.bancoModulo(m.id);
  if (b.length < Math.max(m.quizN, 25)) e("M" + m.id + ": banco del quiz con " + b.length + " preguntas (mínimo " + Math.max(m.quizN, 25) + ")");
  if (!(W.EXTRAS_QUIZ || {})["M" + m.id]) e("M" + m.id + ": faltan las preguntas integradoras del módulo (Q)");
});
if (!parcial) {
  C.niveles.forEach(n => { if (!n.examen) return; const b = QZ.bancoNivel(n.examen.final ? "final" : n.id); if (b.length < n.examen.n * 2) e("Examen del nivel " + n.id + ": banco insuficiente (" + b.length + ")"); });
  if (G.length < 250) e("El glosario tiene " + G.length + " términos (mínimo 250)");
  if ((W.PREGUNTAS_FRECUENTES || []).length < 40) e("Hay " + (W.PREGUNTAS_FRECUENTES || []).length + " preguntas frecuentes (mínimo 40)");
}
// Resumen
const extras = Object.keys(W.EXTRAS_QUIZ || {}).reduce((s, k) => s + F.preguntas(W.EXTRAS_QUIZ[k]).length, 0);
palabras.sort((x, y) => x[1] - y[1]);
const prom = palabras.length ? Math.round(palabras.reduce((s, p) => s + p[1], 0) / palabras.length) : 0;
console.log("Módulos: " + C.modulos.length + " · Lecciones: " + C.lecciones.length + " (con texto: " + conTexto + ") · Duración: " + Math.floor(total / 60) + " h " + total % 60 + " min");
console.log("Preguntas: " + preguntas + " de mini-quizzes + " + extras + " de módulos y exámenes = " + (preguntas + extras) + " · Glosario: " + G.length + " · Preguntas frecuentes: " + (W.PREGUNTAS_FRECUENTES || []).length + " · Diagramas: " + D.length + " · Herramientas: " + H.length);
if (palabras.length) console.log("Palabras por lección: promedio " + prom + ", mínimo " + palabras[0][1] + " (" + palabras[0][0] + "), máximo " + palabras[palabras.length - 1][1] + " (" + palabras[palabras.length - 1][0] + ")");
avisos.forEach(x => console.log("Aviso: " + x));
if (err.length) { err.forEach(x => console.log("✘ " + x)); console.log("✘ " + err.length + " errores."); process.exit(1); }
console.log("✔ Datos correctos" + (parcial ? " (modo parcial)" : "") + ".");
