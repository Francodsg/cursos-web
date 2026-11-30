// Integridad de los datos del curso: módulos, lecciones, quizzes, duraciones, enlaces y extras.
"use strict";
const { cargar } = require("./cargar");
const { ctx } = cargar();
const C = ctx.CURSO;
let fallas = 0, ok = 0;
function check(cond, msg) { if (cond) ok++; else { fallas++; console.error("✗ " + msg); } }

check(C.modulos.length === 21, "Debe haber 21 módulos (hay " + C.modulos.length + ")");
const ids = new Set(), lecciones = [];
let minutos = 0;
C.modulos.forEach((m, i) => {
  check(m.n === i, `Módulo ${m.id} fuera de orden`);
  check(C.niveles.some(n => n.n === m.nivel), `Nivel inválido en ${m.id}`);
  check(m.quizMin > 0 && m.quizN > 0, `Quiz sin duración en ${m.id}`);
  minutos += m.quizMin;
  const banco = m.lecciones.reduce((s, l) => s + l.quiz.length, 0) + (m.extra || []).length;
  check(banco >= m.quizN, `Banco de ${m.id} (${banco}) menor que el quiz (${m.quizN})`);
  (m.labs || []).forEach(k => check(C.labs[k], `Laboratorio ${k} inexistente en ${m.id}`));
  (m.calcs || []).forEach(k => check(C.calcs[k], `Calculadora ${k} inexistente en ${m.id}`));
  m.lecciones.forEach(l => {
    check(!ids.has(l.id), `Lección repetida ${l.id}`); ids.add(l.id); lecciones.push(l);
    check(l.id.split("-")[0] === String(m.n), `Lección ${l.id} no corresponde a ${m.id}`);
    minutos += l.min;
    check(typeof l.t === "string" && l.t.length >= 4, `Falta el título en ${l.id}`);
    check(typeof l.d === "string" && l.d.length >= 10, `Falta la descripción en ${l.id}`);
    ["preg", "txt", "clave", "ej", "real", "aba"].forEach(c => check(typeof l[c] === "string" && l[c].length > 30, `Falta «${c}» en ${l.id}`));
    check(Array.isArray(l.obj) && l.obj.length >= 2, `Objetivos insuficientes en ${l.id}`);
    check(Array.isArray(l.mitos) && l.mitos.length >= 2, `Mitos insuficientes en ${l.id}`);
    check(Array.isArray(l.act) && l.act.length === 2, `Actividad incompleta en ${l.id}`);
    check(l.quiz.length === 5, `El mini-quiz de ${l.id} debe tener 5 preguntas`);
    check(l.res.length === 5, `El resumen de ${l.id} debe tener 5 puntos`);
    check(l.txt.split(/\s+/).length >= 140, `Explicación corta en ${l.id}`);
    if (l.lab) check(C.labs[l.lab], `Laboratorio ${l.lab} inexistente en ${l.id}`);
  });
});
check(lecciones.length === 173, "Debe haber 173 lecciones (hay " + lecciones.length + ")");
check(minutos === 6955, "La duración total debe ser 6955 min = 115 h 55 min (es " + minutos + ")");
check(lecciones.filter(l => l.e).length >= 60, "Pocas lecciones esenciales para la ruta exprés");

// Preguntas válidas
function validar(q, donde) {
  if (q.t === "om") check(Array.isArray(q.o) && q.o.length >= 2 && Number.isInteger(q.c) && q.c >= 0 && q.c < q.o.length, `Opción múltiple inválida en ${donde}: ${q.p}`);
  else if (q.t === "vf") check(typeof q.c === "boolean", `Verdadero/falso inválido en ${donde}`);
  else if (q.t === "ord") check(Array.isArray(q.o) && q.o.length >= 3, `Ordenar inválido en ${donde}`);
  else if (q.t === "emp") check(Array.isArray(q.pares) && q.pares.length >= 3 && new Set(q.pares.map(p => p[1])).size === q.pares.length, `Emparejar inválido en ${donde}`);
  else check(false, `Tipo de pregunta desconocido en ${donde}`);
  check(typeof q.p === "string" && q.p.length > 5, `Enunciado vacío en ${donde}`);
  if (q.t === "om") check(new Set(q.o).size === q.o.length, `Opciones repetidas en ${donde}: ${q.p}`);
}
C.modulos.forEach(m => { m.lecciones.forEach(l => l.quiz.forEach(q => validar(q, l.id))); (m.extra || []).forEach(q => { validar(q, m.id + " extra"); if (q.lec) check(ids.has(q.lec), `Lección ${q.lec} inexistente en extra de ${m.id}`); }); });
check(ctx.DIAGNOSTICO.length === 10, "El diagnóstico debe tener 10 preguntas");
ctx.DIAGNOSTICO.forEach(q => validar(q, "diagnóstico"));
ctx.EXAMEN_EXTRA.forEach(q => validar(q, "examen"));
const examen = ctx.QUIZ.examenFinal();
check(examen.length === 50, "El examen final debe tener 50 preguntas (tiene " + examen.length + ")");

// Enlaces internos en textos
const rutasValidas = /^#\/(|curso|modulo\/m\d+|leccion\/\d+-\d+|quiz\/m\d+|diagnostico|examen-final|laboratorio|lab\/[LH]\d+|calculadoras|calc\/C\d+|glosario(\/[a-z0-9ñ-]+)?|personajes(\/[a-z]+)?|linea-de-tiempo|plantillas(\/\w+)?|mitos|fuentes|progreso|certificado(\/\w+)?|proyecto|ajustes|acerca)$/;
function enlaces(txt, donde) {
  for (const m of String(txt || "").matchAll(/\]\((#[^)\s]+)\)/g)) {
    const r = m[1]; check(rutasValidas.test(r), `Ruta inválida ${r} en ${donde}`);
    let mm;
    if ((mm = /^#\/leccion\/(.+)$/.exec(r))) check(ids.has(mm[1]), `Lección enlazada inexistente ${r} en ${donde}`);
    if ((mm = /^#\/lab\/(.+)$/.exec(r))) check(C.labs[mm[1]], `Laboratorio enlazado inexistente ${r} en ${donde}`);
    if ((mm = /^#\/calc\/(.+)$/.exec(r))) check(C.calcs[mm[1]], `Calculadora enlazada inexistente ${r} en ${donde}`);
  }
}
lecciones.forEach(l => ["txt", "clave", "ej", "dentro", "real", "aba"].concat([]).forEach(c => enlaces(l[c], l.id + "." + c)));
lecciones.forEach(l => l.act.forEach(a => enlaces(a, l.id + ".act")));
C.modulos.forEach(m => (m.actividades || []).forEach(a => enlaces(a, m.id)));
enlaces(ctx.FUENTES, "fuentes");

// Extras
check(ctx.GLOSARIO.length >= 180, "El glosario debe tener al menos 180 términos (tiene " + ctx.GLOSARIO.length + ")");
const nombres = new Set();
ctx.GLOSARIO.forEach(g => { const n = ctx.BUSCADOR.slug(g.t); check(!nombres.has(n), "Término repetido: " + g.t); nombres.add(n); if (g.lec) check(ids.has(g.lec), `Lección ${g.lec} inexistente en glosario (${g.t})`); });
check(ctx.PERSONAJES.length >= 20, "Debe haber al menos 20 personajes");
ctx.PERSONAJES.forEach(p => { if (p.lec) check(ids.has(p.lec), `Lección ${p.lec} inexistente en personaje ${p.id}`); });
check(ctx.LINEA.length >= 50, "La línea de tiempo debe tener al menos 50 hitos");
ctx.LINEA.forEach(h => { if (h.lec) check(ids.has(h.lec), `Lección ${h.lec} inexistente en hito ${h.a}`); });
check(ctx.PLANTILLAS.length === 30, "Debe haber 30 plantillas");
check(new Set(ctx.PLANTILLAS.map(p => p.id)).size === 30, "Identificadores de plantillas repetidos");
check(ctx.MITOS.length === 25, "Debe haber 25 mitos");
ctx.MITOS.forEach(m => { if (m.lec) check(ids.has(m.lec), `Lección ${m.lec} inexistente en mitos`); });
check(Object.keys(C.labs).length === 33, "Debe haber 30 laboratorios y 3 herramientas");
Object.keys(C.labs).forEach(k => check(ctx.LABS[k] && typeof ctx.LABS[k].montar === "function", `Laboratorio ${k} sin implementación`));
Object.keys(C.calcs).forEach(k => check(ctx.CALCS[k] && typeof ctx.CALCS[k].montar === "function", `Calculadora ${k} sin implementación`));
check(ctx.RUBRICA.criterios.length === 5 && ctx.RUBRICA.criterios.every(c => c.d.length === 4), "Rúbrica: 5 criterios × 4 niveles");

// Buscador
const B = ctx.BUSCADOR; B.construir();
[["machine learning", "4-1"], ["tokens", "8-2"], ["rag", "13-1"], ["sobreajuste", "4-8"], ["abarrotes", "19-1"], ["alucinaciones", "12-5"]].forEach(([q, lec]) => {
  const r = B.buscar(q).slice(0, 15).map(x => x.ruta);
  check(r.includes("#/leccion/" + lec), `La búsqueda «${q}» debería encontrar la lección ${lec}`);
});
check(B.respuestaRapida("qué es un token") && B.respuestaRapida("qué es un token").t === "Token", "Respuesta rápida de «token»");
check(B.buscar("sobreajsute").length > 0, "Tolerancia a un error de escritura");

console.log(`Pruebas de datos: ${ok} correctas, ${fallas} fallidas.`);
process.exit(fallas ? 1 : 0);
