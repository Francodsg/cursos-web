// Pruebas de los datos del curso: estructura, conteos, minutos, preguntas, tablas, enlaces y glosario.
// Ejecutar: node pruebas/pruebas-datos.js
"use strict";
const fs = require("fs"), path = require("path");
const { cargar, RAIZ } = require("./cargar.js");
const { ctx } = cargar();
const D = ctx.CURSO_DATOS, CU = ctx.CURSO, CALC = ctx.CALC, DG = ctx.DIAGRAMAS;
let ok = 0, mal = 0;
function revisa(cond, msg) { if (cond) ok++; else { mal++; console.log("FALLA: " + msg); } }

revisa(D.errores.length === 0, "errores de lectura del marcado: " + JSON.stringify(D.errores.slice(0, 5)));
revisa(D.modulos.length === 33, "debe haber 33 módulos, hay " + D.modulos.length);
revisa(D.orden.length === 199, "debe haber 199 lecciones, hay " + D.orden.length);
revisa(CU.niveles.length === 7, "debe haber 7 niveles");
const enNiveles = [].concat.apply([], CU.niveles.map(n => n.modulos));
revisa(enNiveles.length === 33 && new Set(enNiveles).size === 33, "los niveles deben cubrir los 33 módulos una sola vez");
D.modulos.forEach(m => revisa(CU.niveles.some(n => n.id === m.nivel && n.modulos.indexOf(m.id) >= 0), "M" + m.id + " no está en su nivel " + m.nivel));

// Minutos: cada módulo contra el plan aprobado, y el total del curso.
const plan = fs.readFileSync(path.join(RAIZ, "..", "..", "planes", "plan-8-ecosistema-tecnologia.md"), "utf8");
const filasPlan = {};
for (const r of plan.matchAll(/^\| M(\d+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \|/gm)) filasPlan[+r[1]] = { lecc: +r[2], min: +r[3], act: +r[4], quiz: +r[5] };
let total = 0;
D.modulos.forEach(m => {
  const min = m.lecciones.reduce((a, l) => a + l.min, 0), p = filasPlan[m.id];
  revisa(p, "M" + m.id + " no aparece en el resumen del plan");
  if (p) {
    revisa(p.lecc === m.lecciones.length, "M" + m.id + ": " + m.lecciones.length + " lecciones, el plan dice " + p.lecc);
    revisa(p.min === min, "M" + m.id + ": " + min + " min de lecciones, el plan dice " + p.min);
    revisa(p.act === m.actividad.min, "M" + m.id + ": actividad de " + m.actividad.min + " min, el plan dice " + p.act);
    revisa(p.quiz === m.quizMin, "M" + m.id + ": quiz de " + m.quizMin + " min, el plan dice " + p.quiz);
  }
  total += min + m.actividad.min + m.quizMin;
});
total += 7 * CU.examenNivelMin + CU.proyectoMin + CU.examenFinalMin;
revisa(total === 11255 && CU.totalEsperadoMin === 11255, "duración total " + total + " min (se esperan 11255 = 187 h 35 min)");

// Lecciones.
const ids = new Set();
let palabrasTot = 0, textoMin = Infinity;
function textoLeccion(l) {
  const t = [l.pregunta].concat(l.objetivos, l.clave ? [l.clave.t, l.clave.d] : [], l.viaje || [], l.casos.map(c => c.t + " " + c.p), l.mitos, l.resumen,
    l.actividad ? [l.actividad.e, l.actividad.s] : [], l.tablas.map(t => t.filas.map(f => f.join(" ")).join(" ")), l.debates.map(d => JSON.stringify(d)), JSON.stringify(l.secciones));
  return t.join(" ");
}
D.orden.forEach(id => {
  const l = D.lecciones[id], donde = "Lección " + id;
  revisa(!ids.has(id), donde + " duplicada"); ids.add(id);
  revisa(/^\d+\.\d+$/.test(id) && +id.split(".")[0] === l.modulo, donde + ": id no coincide con su módulo");
  revisa(l.pregunta && l.pregunta.length > 10, donde + ": falta la pregunta inicial");
  revisa(l.objetivos.length >= 2, donde + ": faltan objetivos");
  revisa(l.secciones.length >= 3, donde + ": tiene menos de 3 secciones");
  revisa(l.clave && l.clave.t && l.clave.d, donde + ": falta el concepto clave");
  revisa(l.viaje && l.viaje.length, donde + ": falta el viaje de la RTX Ejemplo");
  revisa(l.casos.length >= 1 && l.casos.every(c => c.fuente), donde + ": falta un caso real con fuente");
  revisa(l.tablas.length >= 1, donde + ": falta una tabla");
  revisa(l.mitos.length >= 2, donde + ": faltan mitos");
  revisa(l.actividad && l.actividad.e && l.actividad.s, donde + ": falta la actividad con solución");
  revisa(l.quiz.length === 5, donde + ": el mini-quiz tiene " + l.quiz.length + " preguntas (deben ser 5)");
  revisa(l.resumen.length === 5, donde + ": el resumen tiene " + l.resumen.length + " puntos (deben ser 5)");
  revisa(l.terminos.length >= 4, donde + ": faltan términos del glosario");
  revisa(l.palabras >= 250, donde + ": la explicación tiene solo " + l.palabras + " palabras");
  const tot = ctx.contarPalabras ? ctx.contarPalabras(textoLeccion(l)) : textoLeccion(l).split(/\s+/).length;
  palabrasTot += tot; textoMin = Math.min(textoMin, tot);
  revisa(tot >= 600, donde + ": el texto completo tiene solo " + tot + " palabras");
  l.tablas.forEach(t => {
    revisa(t.fecha && t.fuente, donde + ": la tabla «" + t.t + "» no tiene fecha y fuente");
    const n = t.filas[0].length;
    revisa(n >= 2 && t.filas.length >= 3, donde + ": la tabla «" + t.t + "» es demasiado pequeña");
    revisa(t.filas.every(f => f.length === n), donde + ": la tabla «" + t.t + "» tiene filas de distinto largo");
  });
});

// Preguntas: lecciones y bancos de módulo.
function revisaPregunta(q, donde) {
  revisa(q.p && q.p.length > 5, donde + ": pregunta sin enunciado");
  revisa(q.e && q.e.length > 2, donde + ": pregunta sin explicación: " + q.p);
  revisa(q.lec === null ? donde.indexOf("Banco") === 0 : D.lecciones[q.lec], donde + ": la pregunta no apunta a una lección: " + q.p);
  if (q.tipo === "mc") {
    revisa(q.o.length >= 3 && q.c >= 0 && q.c < q.o.length, donde + ": opción múltiple mal formada: " + q.p);
    revisa(new Set(q.o).size === q.o.length, donde + ": opciones repetidas: " + q.p);
  } else if (q.tipo === "vf") revisa(q.o.length === 2 && (q.c === 0 || q.c === 1), donde + ": verdadero/falso sin respuesta: " + q.p);
  else if (q.tipo === "num") revisa(typeof q.r === "number" && !isNaN(q.r) && CALC.dentro(String(q.r).replace(".", ","), q.r, q.tol), donde + ": numérica sin valor válido: " + q.p);
  else if (q.tipo === "orden") revisa(q.o.length >= 3 && new Set(q.o).size === q.o.length, donde + ": ordenar con menos de 3 pasos: " + q.p);
  else if (q.tipo === "zona") revisa(DG[q.d] && DG[q.d].zonas && DG[q.d].zonas[q.z], donde + ": zona «" + q.z + "» inexistente en el diagrama «" + q.d + "»");
  else revisa(false, donde + ": tipo de pregunta desconocido " + q.tipo);
}
D.orden.forEach(id => D.lecciones[id].quiz.forEach(q => revisaPregunta(q, "Lección " + id)));
D.modulos.forEach(m => {
  revisa(m.banco.length >= 30, "M" + m.id + ": el banco tiene " + m.banco.length + " preguntas (mínimo 30)");
  m.banco.forEach(q => revisaPregunta(q, "Banco M" + m.id));
  revisa(m.objetivos.length >= 3 && m.desc, "M" + m.id + ": faltan descripción u objetivos");
  revisa(m.actividad && m.actividad.titulo && m.actividad.solucion && m.actividad.pasos.length >= 3, "M" + m.id + ": actividad del módulo incompleta");
  if (m.actividad.herramienta) revisa(CU.herramientas.some(h => h.id === m.actividad.herramienta), "M" + m.id + ": herramienta inexistente " + m.actividad.herramienta);
});
for (let n = 1; n <= 7; n++) {
  const banco = [].concat.apply([], D.modulos.filter(m => m.nivel === n).map(m => m.banco));
  revisa(banco.length >= CU.examenNivelPreguntas, "Nivel " + n + ": banco insuficiente para el examen");
}

// Enlaces internos y referencias a lecciones.
const todo = D.modulos.map(m => JSON.stringify(m)).join(" ");
for (const r of todo.matchAll(/\(#\/l\/([\d.]+)\)/g)) revisa(D.lecciones[r[1]], "enlace a lección inexistente #/l/" + r[1]);
for (const r of todo.matchAll(/\(#\/m\/(\d+)\)/g)) revisa(D.porId[r[1]], "enlace a módulo inexistente #/m/" + r[1]);
for (const r of todo.matchAll(/lecci[oó]n(?:es)? (\d+\.\d+)/g)) revisa(D.lecciones[r[1]], "se cita la lección " + r[1] + ", que no existe");

// Diagramas usados en las lecciones.
D.orden.forEach(id => JSON.stringify(D.lecciones[id].secciones).replace(/"diagrama":"([a-z0-9-]+)"/g, (s, d) => { revisa(DG[d], "Lección " + id + ": diagrama inexistente " + d); return s; }));

// Glosario.
const G = ctx.GLOSARIO, gids = G.map(t => t.id);
revisa(G.length >= 200, "el glosario tiene " + G.length + " términos (mínimo 200)");
revisa(new Set(gids).size === gids.length, "ids repetidos en el glosario");
G.forEach(t => revisa(t.id && t.t && t.d && t.d.length > 15 && t.m >= 1 && t.m <= 33, "término de glosario incompleto: " + t.t));
const nombres = new Set(); G.forEach(t => { nombres.add(ctx.BUSCADOR.norm(t.t)); t.a.forEach(a => nombres.add(ctx.BUSCADOR.norm(a))); });
let usados = 0; G.forEach(t => { if (D.orden.some(id => D.lecciones[id].terminos.some(x => ctx.BUSCADOR.norm(x) === ctx.BUSCADOR.norm(t.t) || t.a.some(a => ctx.BUSCADOR.norm(a) === ctx.BUSCADOR.norm(x))))) usados++; });
revisa(usados >= 180, "solo " + usados + " términos del glosario aparecen en las lecciones");
D.orden.forEach(id => revisa(D.lecciones[id].terminos.some(x => nombres.has(ctx.BUSCADOR.norm(x))), "Lección " + id + ": ninguno de sus términos está en el glosario"));

// Empresas, línea de tiempo, personas, fuentes y herramientas.
revisa(ctx.EMPRESAS.length === 11, "deben ser 11 fichas de empresa");
ctx.EMPRESAS.forEach(e => {
  revisa(e.id && e.nombre && e.fundacion && e.sede && e.personas && e.resumen && e.modelo && e.organizacion && e.relacion && e.productos.length >= 3, "ficha incompleta: " + e.nombre);
  revisa(e.ingresos && e.ingresos.fecha && e.ingresos.fuente && e.ingresos.filas.every(f => f.length === e.ingresos.filas[0].length), "ingresos sin fecha, fuente o con filas desiguales: " + e.nombre);
  (e.modulos || []).forEach(m => revisa(D.porId[m], "ficha " + e.nombre + " apunta a un módulo inexistente"));
});
["nvidia", "amd", "intel", "samsung", "tsmc", "apple", "microsoft", "google", "amazon", "meta", "tesla"].forEach(id => revisa(ctx.EMPRESAS.some(e => e.id === id), "falta la ficha " + id));
revisa(ctx.LINEA.length >= 50, "la línea de tiempo tiene pocos hitos");
revisa(ctx.LINEA.every((x, i, a) => i === 0 || a[i - 1].a <= x.a), "la línea de tiempo no está en orden");
revisa(ctx.LINEA[0].a === 1968 && ctx.LINEA[ctx.LINEA.length - 1].a === 2026, "la línea de tiempo debe ir de 1968 a 2026");
revisa(ctx.LINEA.every(x => ["gpu", "empresa", "fabricacion", "ia", "mercado"].indexOf(x.cat) >= 0), "categoría inválida en la línea de tiempo");
revisa(ctx.ARQUITECTURAS.length >= 12, "faltan arquitecturas");
revisa(ctx.PERSONAS.length >= 16, "faltan personas clave");
revisa(ctx.FUENTES.length >= 3, "faltan grupos de fuentes");
revisa(CU.herramientas.length === 14 && new Set(CU.herramientas.map(h => h.id)).size === 14, "deben ser 14 herramientas distintas");
CU.herramientas.forEach(h => revisa(D.porId[h.modulo], "herramienta " + h.id + " apunta a un módulo inexistente"));
revisa(CU.proyecto.opciones.length === 3 && CU.proyecto.rubrica.reduce((a, r) => a + Math.max.apply(null, r.puntos), 0) === 20, "proyecto: 3 opciones y rúbrica de 20 puntos");

// Archivos de módulos.
for (let i = 1; i <= 33; i++) revisa(fs.existsSync(path.join(RAIZ, "datos", "modulo-" + String(i).padStart(2, "0") + ".js")), "falta datos/modulo-" + i);

console.log("Palabras por lección (texto completo sin el quiz): promedio " + Math.round(palabrasTot / 199) + ", mínimo " + textoMin + ". Total: " + palabrasTot + ".");
console.log("Pruebas de datos: " + ok + " correctas, " + mal + " con fallas.");
process.exit(mal ? 1 : 0);
