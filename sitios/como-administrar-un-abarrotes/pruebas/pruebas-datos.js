// Integridad de los datos del curso: módulos, lecciones, preguntas, duraciones, enlaces, glosario, empresas y fuentes.
// Ejecutar: node pruebas/pruebas-datos.js
"use strict";
const fs = require("fs"), path = require("path");
const { cargar, RAIZ } = require("./cargar");
const { ctx } = cargar();
const C = ctx.CURSO;
let ok = 0, fallos = 0;
function check(c, m) { if (c) ok++; else { fallos++; console.log("FALLO: " + m); } }

// Lo que fija el plan: 32 módulos (M0–M31) y 227 lecciones
const LECC = [4, 8, 8, 8, 8, 8, 7, 7, 7, 8, 7, 7, 8, 8, 7, 8, 7, 8, 7, 8, 8, 6, 8, 8, 5, 7, 8, 8, 5, 6, 6, 4];
check(C.modulos.length === 32, "Hay " + C.modulos.length + " módulos; el plan dice 32");
const ids = new Set(), todas = [];
let minL = 0, minQ = 0;
C.modulos.forEach((m, i) => {
  check(m.n === i && m.id === "m" + i, "Módulo fuera de orden: " + m.id);
  check(m.lecciones.length === LECC[i], m.id + ": " + m.lecciones.length + " lecciones, el plan dice " + LECC[i]);
  check(m.nivel >= 0 && m.nivel <= 8 && C.niveles[m.nivel], m.id + ": nivel inválido");
  check(m.objetivo && m.evaluacion && m.titulo, m.id + ": falta objetivo, evaluación o título");
  check(m.quizMin >= 15 && m.quizMin <= 30, m.id + ": duración del quiz fuera de rango");
  minQ += m.quizMin;
  (m.sims || []).forEach(s => check(C.sims[s], m.id + ": simulador inexistente " + s));
  (m.herr || []).forEach(s => check(C.herr[s], m.id + ": calculadora inexistente " + s));
  (m.gen || []).forEach(g => check(ctx.QUIZ.GEN[g], m.id + ": generador inexistente " + g));
  const banco = ctx.QUIZ.bancoModulo(m);
  check(banco.length >= (m.quizN || 15), m.id + ": el banco tiene " + banco.length + " preguntas y el quiz pide " + (m.quizN || 15));
  if (m.criticas) check(banco.filter(q => q.crit).length >= 3, m.id + ": pocas preguntas críticas");
  const q = ctx.QUIZ.quizModulo(m); check(q.length === (m.quizN || 15), m.id + ": el quiz armado tiene " + q.length + " preguntas");
  m.lecciones.forEach((l, j) => {
    todas.push({ l, m }); minL += l.min;
    check(!ids.has(l.id), "Lección repetida " + l.id); ids.add(l.id);
    check(l.id === m.n + "-" + (j + 1), "Id de lección fuera de orden: " + l.id + " en " + m.id);
    ["t", "d", "preg", "txt"].forEach(k => check(typeof l[k] === "string" && l[k].trim().length > (k === "t" ? 2 : 5), l.id + ": falta «" + k + "»"));
    check(l.min >= 15 && l.min <= 45, l.id + ": duración fuera de rango");
    check(Array.isArray(l.obj) && l.obj.length >= 2, l.id + ": menos de 2 objetivos");
    const palabras = [l.txt, l.dentro || "", l.ej ? l.ej.txt : "", l.vida || ""].join(" ").split(/\s+/).length;
    check(l.txt.split(/\s+/).length >= 160, l.id + ": explicación corta (" + l.txt.split(/\s+/).length + " palabras)");
    check(palabras >= 260, l.id + ": texto total corto (" + palabras + " palabras)");
    check(l.ej && l.ej.tit && l.ej.txt, l.id + ": falta el ejemplo resuelto");
    check(l.dentro, l.id + ": falta «Así lo hacen las cadenas»");
    check(l.vida, l.id + ": falta «En tu tiendita»");
    check(Array.isArray(l.err) && l.err.length >= 2, l.id + ": menos de 2 errores frecuentes");
    check(Array.isArray(l.ejer) && l.ejer.length >= 1 && l.ejer.every(e => e.length === 2 && e[0] && e[1]), l.id + ": actividad incompleta");
    check(Array.isArray(l.res) && l.res.length >= 4, l.id + ": resumen corto");
    check(Array.isArray(l.quiz) && l.quiz.length === 5, l.id + ": el mini-quiz debe tener 5 preguntas");
    [].concat(l.sim || []).forEach(s => check(C.sims[s], l.id + ": simulador inexistente " + s));
    [].concat(l.herr || []).forEach(s => check(C.herr[s], l.id + ": calculadora inexistente " + s));
    (l.rubrica || []).forEach(r => check(r.length === 5, l.id + ": fila de rúbrica incompleta"));
    check(!/\bundefined\b|\bNaN\b/.test(JSON.stringify(l)), l.id + ": contiene undefined o NaN");
  });
});
check(todas.length === 227, "Hay " + todas.length + " lecciones; el plan dice 227");
const horas = (minL + minQ + 8 * C.examenes.min) / 60;
check(horas >= 130 && horas <= 155, "Duración total fuera de lo planeado: " + horas.toFixed(1) + " h");
console.log("Duración: " + (minL / 60).toFixed(1) + " h de lecciones + " + (minQ / 60).toFixed(1) + " h de quizzes + exámenes = " + horas.toFixed(1) + " h");
check(todas.filter(x => x.l.e).length >= 50, "Pocas lecciones esenciales para la ruta exprés");
check(todas.filter(x => x.l.rubrica).length >= 3, "El proyecto final debe tener rúbricas");

// Preguntas bien formadas
function revisarPregunta(q, donde) {
  check(q.p && q.e, donde + ": pregunta sin enunciado o explicación");
  if (q.t === "om") check(Array.isArray(q.o) && q.o.length >= 3 && q.c >= 0 && q.c < q.o.length && new Set(q.o).size === q.o.length, donde + ": opción múltiple mal formada («" + q.p.slice(0, 50) + "»)");
  else if (q.t === "vf") check(typeof q.c === "boolean", donde + ": verdadero/falso sin booleano");
  else if (q.t === "num") check(isFinite(q.r) && ctx.QUIZ.comprobarNum(q, String(q.r)) === true, donde + ": numérica sin respuesta válida («" + q.p.slice(0, 50) + "»)");
  else if (q.t === "ord") check(Array.isArray(q.o) && q.o.length >= 3, donde + ": ordenar con menos de 3 pasos");
  else if (q.t === "rel") check(Array.isArray(q.pares) && q.pares.length >= 3 && new Set(q.pares.map(p => p[1])).size === q.pares.length, donde + ": relacionar mal formada");
  else check(false, donde + ": tipo de pregunta desconocido " + q.t);
}
let npreg = 0;
C.modulos.forEach(m => { m.lecciones.forEach(l => (l.quiz || []).forEach(q => { npreg++; revisarPregunta(q, l.id); })); (m.extra || []).forEach(q => { npreg++; revisarPregunta(q, m.id + " extra"); }); });
console.log("Preguntas en los bancos: " + npreg);
// Generadores: su propia respuesta se acepta, con coma o punto
Object.keys(ctx.QUIZ.GEN).forEach(g => { for (let i = 0; i < 30; i++) { const q = ctx.QUIZ.GEN[g](); revisarPregunta(q, "generador " + g); check(ctx.QUIZ.comprobarNum(q, String(Math.round(q.r * 100) / 100).replace(".", ",")) === true, "generador " + g + ": su respuesta con coma no se acepta"); } });
// Exámenes
for (let n = 1; n <= 8; n++) { const e = ctx.QUIZ.examenNivel(n); check(e.length === C.examenes.n, "Examen del nivel " + n + " con " + e.length + " preguntas"); }
check(ctx.QUIZ.examenFinal().length === 50, "El examen final no tiene 50 preguntas");

// Enlaces internos
const rutasValidas = /^#\/(|curso.*|laboratorio|simulaciones|herramientas|examenes|examen-final|certificado.*|progreso|ajustes|acerca|glosario.*|empresas.*|datos|mitos.*|preguntas.*|formatos.*|cambios-2027|buscar.*)$/;
function revisarEnlaces(txt, donde) {
  for (const mm of String(txt || "").matchAll(/\]\((#[^)\s]+)\)/g)) {
    const r = mm[1]; let bien = rutasValidas.test(r), x;
    if ((x = r.match(/^#\/leccion\/([\d-]+)/))) bien = ids.has(x[1]);
    if ((x = r.match(/^#\/(modulo|quiz)\/(m\d+)/))) bien = C.modulos.some(m => m.id === x[2]);
    if ((x = r.match(/^#\/simulacion\/(S\d+)/))) bien = !!C.sims[x[1]];
    if ((x = r.match(/^#\/herramienta\/(C\d+)/))) bien = !!C.herr[x[1]];
    if ((x = r.match(/^#\/formatos\/([\w-]+)/))) bien = ctx.FORMATOS.some(f => f.id === x[1]);
    if ((x = r.match(/^#\/empresas\/([\w-]+)/))) bien = ctx.EMPRESAS.some(f => f.id === x[1]);
    if ((x = r.match(/^#\/examen\/(\d)/))) bien = +x[1] >= 1 && +x[1] <= 8;
    check(bien, donde + ": enlace roto " + r);
  }
  for (const mm of String(txt || "").matchAll(/\]\((https?:[^)\s]+)\)/g)) check(/^https:\/\//.test(mm[1]), donde + ": enlace externo sin https " + mm[1]);
}
todas.forEach(({ l }) => { revisarEnlaces(l.txt, l.id); revisarEnlaces(l.dentro, l.id); revisarEnlaces(l.vida, l.id); if (l.ej) revisarEnlaces(l.ej.txt, l.id); });
C.modulos.forEach(m => (m.actividades || []).forEach(a => revisarEnlaces(a, m.id)));
revisarEnlaces(ctx.CAMBIOS, "cambios-2027");
ctx.FORMATOS.forEach(f => { revisarEnlaces(f.md, "formato " + f.id); check(f.lec ? ids.has(f.lec) : true, "formato " + f.id + ": lección inexistente"); });
// Diagramas citados
todas.forEach(({ l }) => { for (const mm of l.txt.matchAll(/!!dia (\S+)/g)) check(fs.readFileSync(path.join(RAIZ, "js/diagramas.js"), "utf8").indexOf("DIAG." + mm[1] + " =") >= 0, l.id + ": diagrama inexistente " + mm[1]); });

// Glosario
const G = ctx.GLOSARIO, nombres = new Set();
check(G.length >= 240, "El glosario tiene " + G.length + " términos (meta ≈ 250)");
G.forEach(g => { check(g.t && g.d && g.d.length > 15, "Término incompleto: " + g.t); check(!nombres.has(g.t.toLowerCase()), "Término repetido: " + g.t); nombres.add(g.t.toLowerCase()); check(!g.lec || ids.has(g.lec), "Glosario: «" + g.t + "» apunta a lección inexistente " + g.lec); });
console.log("Términos del glosario: " + G.length);
// Empresas, fuentes, FAQ, mitos y formatos
check(ctx.EMPRESAS.length >= 12, "Faltan fichas de empresas");
ctx.EMPRESAS.forEach(e => { check(e.id && e.n && e.res && e.txt, "Empresa incompleta " + e.id); (e.datos || []).forEach(d => check(["O", "S", "NV"].indexOf(d[2]) >= 0 && (!d[4] || /^https:\/\//.test(d[4])), "Empresa " + e.id + ": dato mal etiquetado «" + d[0] + "»")); (e.lec || []).forEach(l => check(ids.has(l), "Empresa " + e.id + ": lección inexistente " + l)); });
ctx.FUENTES.forEach(d => { check(["O", "S", "NV"].indexOf(d.e) >= 0, "Fuente sin estado: " + d.dato); check(!d.url || /^https:\/\//.test(d.url), "Fuente con URL inválida: " + d.dato); check(!d.lec || ids.has(d.lec), "Fuente con lección inexistente: " + d.dato); });
console.log("Datos en la tabla de fuentes: " + ctx.FUENTES.length + " (oficial " + ctx.FUENTES.filter(d => d.e === "O").length + ", secundaria " + ctx.FUENTES.filter(d => d.e === "S").length + ", no verificado " + ctx.FUENTES.filter(d => d.e === "NV").length + ")");
check(ctx.FAQ.length >= 35, "Faltan preguntas frecuentes"); ctx.FAQ.forEach(x => check(x.p && x.r && (!x.lec || ids.has(x.lec)), "FAQ incompleta: " + x.p));
check(ctx.MITOS.length >= 20, "Faltan mitos"); ctx.MITOS.forEach(x => check(x.m && x.v && (!x.lec || ids.has(x.lec)), "Mito incompleto: " + x.m));
check(ctx.FORMATOS.length >= 12, "Faltan formatos imprimibles");
// Simuladores y calculadoras declarados existen en los archivos
const sims = ["sim-caja", "sim-inventario", "sim-ventas", "sim-gestion"].map(f => fs.readFileSync(path.join(RAIZ, "js", f + ".js"), "utf8")).join("\n");
Object.keys(C.sims).forEach(s => check(sims.indexOf("S." + s + " = function") >= 0, "Simulador sin implementar: " + s));
Object.keys(C.herr).forEach(h => check(ctx.HERR.DEF[h], "Calculadora sin implementar: " + h));
check(Object.keys(C.sims).length === 16 && Object.keys(C.herr).length === 17, "Deben ser 16 simuladores y 17 calculadoras");
// El índice HTML carga los 32 módulos
const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
for (let i = 0; i < 32; i++) check(html.indexOf("datos/modulo-" + String(i).padStart(2, "0") + ".js") >= 0, "index.html no carga el módulo " + i);
console.log((fallos ? "✗ " : "✓ ") + ok + " comprobaciones correctas, " + fallos + " fallos.");
process.exit(fallos ? 1 : 0);
