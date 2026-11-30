// Pruebas de integridad de los datos del curso. Uso: node pruebas/pruebas-datos.js (desde la carpeta del sitio).
const { cargar } = require("./cargar");
const w = cargar(), C = w.CURSO;
let errores = 0, avisos = 0;
function mal(m) { errores++; console.log("✗ " + m); }
function aviso(m) { avisos++; console.log("! " + m); }
// [lecciones, minutos de lecciones, minutos de quiz] según el plan aprobado.
const PLAN = { 0:[3,50,15], 1:[8,270,25], 2:[8,280,25], 3:[9,360,30], 4:[10,355,30], 5:[8,300,25], 6:[8,310,25], 7:[8,295,25], 8:[7,245,25], 9:[8,295,25], 10:[10,370,30], 11:[9,320,30], 12:[9,330,30], 13:[9,315,30], 14:[8,315,25], 15:[7,235,25], 16:[8,285,25], 17:[7,230,25], 18:[12,430,30], 19:[10,340,30], 20:[10,325,30], 21:[10,360,30], 22:[11,370,30], 23:[12,465,30], 24:[4,220,60] };
const NIVEL = { 0:0, 1:1, 2:1, 3:1, 4:1, 5:2, 6:2, 7:2, 8:2, 9:3, 10:3, 11:3, 12:3, 13:3, 14:4, 15:4, 16:4, 17:5, 18:5, 19:5, 20:5, 21:6, 22:6, 23:6, 24:6 };
const ids = new Set(), todas = [];
C.modulos.forEach(m => {
  const p = PLAN[m.n]; if (!p) { mal("Módulo desconocido M" + m.n); return; }
  if (m.id !== "m" + m.n) mal("M" + m.n + ": id debe ser m" + m.n);
  if (m.nivel !== NIVEL[m.n]) mal("M" + m.n + ": nivel " + m.nivel + ", el plan dice " + NIVEL[m.n]);
  if (m.lecciones.length !== p[0]) mal("M" + m.n + ": " + m.lecciones.length + " lecciones, el plan dice " + p[0]);
  const min = m.lecciones.reduce((s, l) => s + l.min, 0);
  if (min !== p[1]) mal("M" + m.n + ": " + min + " min de lecciones, el plan dice " + p[1]);
  if (m.quizMin !== p[2]) mal("M" + m.n + ": quiz de " + m.quizMin + " min, el plan dice " + p[2]);
  ["t", "obj", "eval"].forEach(k => { if (!m[k]) mal("M" + m.n + ": falta " + k); });
  if (!m.acts || !m.acts.length) mal("M" + m.n + ": faltan actividades");
  (m.sims || []).forEach(s => { if (!C.sims[s]) mal("M" + m.n + ": simulación inexistente " + s); });
  (m.calcs || []).forEach(s => { if (!C.calcs[s]) mal("M" + m.n + ": calculadora inexistente " + s); });
  (m.gen || []).forEach(g => { if (!w.Quizzes.GEN[g]) mal("M" + m.n + ": generador inexistente " + g); });
  m.lecciones.forEach((l, i) => {
    const pre = "Lección " + l.id + ": ";
    if (l.id !== m.n + "." + (i + 1)) mal(pre + "id esperado " + m.n + "." + (i + 1));
    if (ids.has(l.id)) mal(pre + "id repetido"); ids.add(l.id); todas.push(l);
    ["t", "d", "preg", "txt", "asi", "ej", "taller"].forEach(k => { if (!l[k] || typeof l[k] !== "string") mal(pre + "falta " + k); });
    if (!Array.isArray(l.obj) || l.obj.length < 2 || l.obj.length > 4) mal(pre + "debe tener 2 a 4 objetivos");
    if (!Array.isArray(l.mitos) || l.mitos.length < 2) mal(pre + "debe tener al menos 2 mitos o errores");
    if (!Array.isArray(l.res) || l.res.length !== 5) mal(pre + "el resumen debe tener 5 puntos");
    if (typeof l.min !== "number" || l.min < 10) mal(pre + "duración inválida");
    const largo = (l.txt || "").length + (l.asi || "").length + (l.ej || "").length;
    if (largo < 2200) mal(pre + "texto demasiado corto (" + largo + " caracteres)");
    const pr = l.prac;
    if (!pr) mal(pre + "falta la práctica");
    else {
      if (!["v", "a", "r"].includes(pr.s)) mal(pre + "semáforo inválido");
      if (!pr.t) mal(pre + "la práctica no tiene título");
      if (pr.s === "r" && pr.pasos && pr.pasos.length) mal(pre + "una práctica 🔴 no debe tener pasos para hacerla en casa");
      if (pr.s !== "r" && (!pr.pasos || !pr.pasos.length)) mal(pre + "la práctica no tiene pasos");
      const todo = JSON.stringify(pr).toLowerCase();
      if (pr.s === "a" && /levant[ae]/.test(todo) && !/torre|rampa/.test(todo)) mal(pre + "práctica 🟡 que levanta el carro sin mencionar torres o rampas");
      if (pr.sim && !C.sims[pr.sim]) mal(pre + "simulación inexistente " + pr.sim);
      if (pr.calc && !C.calcs[pr.calc]) mal(pre + "calculadora inexistente " + pr.calc);
    }
    if (!Array.isArray(l.q) || l.q.length !== 5) mal(pre + "el mini-quiz debe tener 5 preguntas (tiene " + (l.q || []).length + ")");
    (l.q || []).concat([]).forEach((q, k) => validarPregunta(q, pre + "pregunta " + (k + 1)));
  });
  (m.extra || []).forEach((q, k) => validarPregunta(q, "M" + m.n + " extra " + (k + 1)));
});
function validarPregunta(q, pre) {
  if (!q.p) mal(pre + ": sin enunciado");
  if (!q.e) mal(pre + ": sin explicación");
  if (q.t === "om") { if (!Array.isArray(q.o) || q.o.length < 3) mal(pre + ": pocas opciones"); if (!(q.c >= 0 && q.c < q.o.length)) mal(pre + ": respuesta fuera de rango"); if (new Set(q.o).size !== q.o.length) mal(pre + ": opciones repetidas"); }
  else if (q.t === "vf") { if (typeof q.c !== "boolean") mal(pre + ": la respuesta de V/F debe ser booleana"); }
  else if (q.t === "num") { if (typeof q.r !== "number" || !isFinite(q.r)) mal(pre + ": respuesta numérica inválida"); }
  else if (q.t === "ord") { if (!Array.isArray(q.o) || q.o.length < 3) mal(pre + ": ordenar necesita 3 o más pasos"); }
  else if (q.t === "rel") { if (!Array.isArray(q.pares) || q.pares.length < 3) mal(pre + ": relacionar necesita 3 o más pares"); else if (new Set(q.pares.map(p => p[1])).size !== q.pares.length) mal(pre + ": respuestas repetidas al relacionar"); }
  else if (q.t === "sen") { if (!w.Diagramas[q.dia]) mal(pre + ": diagrama inexistente " + q.dia); else if (w.Diagramas[q.dia]({ hot: true }).indexOf('data-p="' + q.c + '"') < 0) mal(pre + ": la pieza " + q.c + " no está en " + q.dia); }
  else mal(pre + ": tipo de pregunta desconocido " + q.t);
  if (q.lec && !ids.has(q.lec) && completo()) aviso(pre + ": lección de repaso inexistente " + q.lec);
}
function completo() { return C.modulos.length === 25; }
// Enlaces internos, diagramas y glosario.
const textoDe = l => [l.preg, l.txt, l.asi, l.form, l.ej, l.taller, JSON.stringify(l.prac), (l.mitos || []).join(" "), (l.res || []).join(" "), (l.obj || []).join(" ")].join("\n");
const glo = new Set((w.GLOSARIO || []).map(g => w.Buscador.norm(g.t).replace(/ /g, "-")));
todas.forEach(l => {
  const t = textoDe(l);
  for (const m of t.matchAll(/\(#\/leccion\/([\d.]+)\)/g)) if (!ids.has(m[1])) (completo() ? mal : aviso)("Lección " + l.id + ": enlace a una lección inexistente " + m[1]);
  for (const m of t.matchAll(/\(#\/simulacion\/(\w+)\)/g)) if (!C.sims[m[1]]) mal("Lección " + l.id + ": enlace a simulación inexistente " + m[1]);
  for (const m of t.matchAll(/\(#\/calculadora\/(\w+)\)/g)) if (!C.calcs[m[1]]) mal("Lección " + l.id + ": enlace a calculadora inexistente " + m[1]);
  for (const m of t.matchAll(/\{\{dia:([a-z0-9-]+)/g)) if (!w.Diagramas[m[1]]) mal("Lección " + l.id + ": diagrama inexistente " + m[1]);
  for (const m of t.matchAll(/\[\[([^\]|]+)/g)) { const s = w.Buscador.norm(m[1]).replace(/ /g, "-"); if (w.GLOSARIO && !glo.has(s)) mal("Lección " + l.id + ": término de glosario inexistente «" + m[1] + "»"); }
});
// Totales.
const lec = todas.length, min = C.modulos.reduce((s, m) => s + m.lecciones.reduce((a, l) => a + l.min, 0) + m.quizMin, 0);
console.log("Módulos: " + C.modulos.length + " · Lecciones: " + lec + " · Duración: " + Math.floor(min / 60) + " h " + (min % 60) + " min · Esenciales: " + todas.filter(l => l.e).length);
if (completo()) {
  if (lec !== 213) mal("El curso debe tener 213 lecciones (tiene " + lec + ")");
  if (min !== 8380) mal("El curso debe durar 139 h 40 min = 8380 min (dura " + min + ")");
  const esMin = todas.filter(l => l.e).reduce((s, l) => s + l.min, 0); console.log("Ruta exprés: " + Math.round(esMin / 60) + " h");
  if (esMin < 40 * 60 || esMin > 50 * 60) mal("La ruta exprés debe durar unas 45 h (dura " + Math.round(esMin / 60) + " h)");
  const preguntas = todas.reduce((s, l) => s + l.q.length, 0) + C.modulos.reduce((s, m) => s + (m.extra || []).length, 0);
  console.log("Preguntas en total: " + preguntas);
  if (Object.keys(C.sims).length !== 21) mal("Deben existir 20 simulaciones más los escenarios");
  if (Object.keys(C.calcs).length !== 17) mal("Deben existir 17 calculadoras");
  [["GLOSARIO", 240], ["TESTIGOS", 40], ["OBD", 60], ["FALLAS", 40], ["PERSONAJES", 15], ["LISTAS", 4], ["FORMULAS", 15], ["LINEA", 25], ["HAZLO", 20], ["PROYECTOS", 3]].forEach(([k, n]) => { const a = w[k] || []; if (a.length < n) mal(k + ": " + a.length + " elementos, se esperaban al menos " + n); });
  const usado = (w.LISTAS || []).find(l => l.id === "usado"), pick = (w.LISTAS || []).find(l => l.id === "pickup");
  if (!usado || usado.grupos.reduce((s, g) => s + g.items.length, 0) !== 80) mal("La lista de carro usado debe tener 80 puntos");
  if (!pick || pick.grupos.reduce((s, g) => s + g.items.length, 0) !== 60) mal("La lista de pickup clásica debe tener 60 puntos");
  (w.OBD || []).forEach(o => { if (!/^[PBCU][0-3][0-9A-F]{3}$/.test(o.c)) mal("Código OBD mal escrito: " + o.c); });
  (w.TESTIGOS || []).forEach(t => { if (t.lec && !ids.has(t.lec)) mal("Testigo " + t.id + ": lección inexistente"); });
  (w.FALLAS || []).forEach(f => { if (f.lec && !ids.has(f.lec)) mal("Falla " + f.id + ": lección inexistente"); });
  (w.GLOSARIO || []).forEach(g => { if (g.lec && !ids.has(g.lec)) mal("Glosario «" + g.t + "»: lección inexistente " + g.lec); });
}
console.log(errores ? "\n" + errores + " error(es), " + avisos + " aviso(s)." : "\n✓ Datos correctos (" + avisos + " aviso(s)).");
process.exit(errores ? 1 : 0);
