// Carga los archivos del sitio en un contexto aislado (sin navegador) para las pruebas.
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const RAIZ = path.join(__dirname, "..");
function cargar() {
  const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(s => !/js\/app\.js$/.test(s));
  const ctx = { setTimeout, console, Math, Date, JSON, Number, String, Object, Array, isFinite, parseFloat, parseInt, RegExp, Error, Intl };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(RAIZ, s), "utf8"), ctx, { filename: s });
  return ctx;
}
module.exports = { cargar, RAIZ };
