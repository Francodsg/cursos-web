// Carga los archivos de datos y de lógica del sitio en node (sin navegador) para las pruebas.
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const RAIZ = path.join(__dirname, "..");
function cargar() {
  const ctx = { console, Math, JSON, Date, Object, Array, String, Number, RegExp, Error, isNaN, isFinite, parseFloat, parseInt, Infinity, NaN, URLSearchParams };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
  const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]).filter(s => !/app\.js$/.test(s));
  for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(RAIZ, s), "utf8"), ctx, { filename: s });
  return { ctx, scripts };
}
module.exports = { cargar, RAIZ };
