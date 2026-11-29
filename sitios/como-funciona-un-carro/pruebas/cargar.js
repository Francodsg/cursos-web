// Carga los datos del sitio en un contexto de Node (sin navegador) para las pruebas.
const fs = require("fs"), path = require("path"), vm = require("vm");
const RAIZ = path.join(__dirname, "..");
function scriptsDeIndex() {
  const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
  return [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
}
function cargar(opciones) {
  opciones = opciones || {};
  const almacen = {};
  const ventana = {
    localStorage: { getItem: k => (k in almacen ? almacen[k] : null), setItem: (k, v) => { almacen[k] = String(v); }, removeItem: k => { delete almacen[k]; } },
    matchMedia: () => ({ matches: false }), console
  };
  ventana.window = ventana;
  const ctx = vm.createContext(ventana);
  const scripts = scriptsDeIndex().filter(s => s.startsWith("datos/") || ["js/diagramas.js", "js/garaje.js", "js/quizzes.js", "js/calculadoras.js", "js/buscador.js", "js/progreso.js"].includes(s));
  for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(RAIZ, s), "utf8"), ctx, { filename: s });
  return ventana;
}
module.exports = { cargar, RAIZ, scriptsDeIndex };
