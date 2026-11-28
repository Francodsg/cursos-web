// Carga los datos y la lógica pura del sitio en node (sin navegador) para las pruebas.
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const RAIZ = path.join(__dirname, "..");
const SOLO_DATOS = /^(datos\/|js\/marcado\.js|js\/calculos\.js|js\/buscador\.js|js\/diagramas\.js)/;
function cargar() {
  const ctx = { console, Math, JSON, Date, Object, Array, String, Number, RegExp, Error, Set, Map, isNaN, isFinite, parseFloat, parseInt, Infinity, NaN };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
  const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
  for (const s of scripts) {
    if (!SOLO_DATOS.test(s)) continue;
    const ruta = path.join(RAIZ, s);
    if (!fs.existsSync(ruta)) continue;
    vm.runInContext(fs.readFileSync(ruta, "utf8"), ctx, { filename: s });
  }
  return { ctx, scripts };
}
module.exports = { cargar, RAIZ };
