// Revisión de idioma: busca palabras comunes del inglés en todos los textos que ve el usuario.
// Se omiten los campos «fuente» (citas de documentos originales) y el texto entre comillas «…».
// Ejecutar: node pruebas/revisar-idioma.js
"use strict";
const fs = require("fs"), path = require("path");
const { cargar, RAIZ } = require("./cargar.js");
const INGLES = new Set(("the and with of is are for your you this that from have which what when how not click search home loading submit settings welcome lesson lessons course next previous score " +
  "correct wrong answer question questions results finish close back progress dark light level module true false yes show hide start page found warning glossary timeline certificate " +
  "exam print export import reset save saved share help about menu open buy price free new more read learn our we they will can should").split(" "));
// Nombres propios y términos técnicos en inglés aceptados (marcas, productos y nombres de segmentos).
const PERMITIDAS = new Set(["Open", "Compute", "Data", "Center", "Gaming", "Professional", "Visualization", "Automotive", "Networking", "Ready", "Studio", "Founders", "Edition", "Search", "Other", "Bets", "Home", "Page", "Buy", "More"]);
// Nombres propios oficiales (empresas, leyes, medios, segmentos) y préstamos técnicos de uso común en español.
const PROPIOS = ["Alliance for Open Media", "Folding@home", "CHIPS and Science Act", "Data Center and AI", "Network and Edge", "Productivity and Business Processes", "More Personal Computing",
  "The Verge", "The Last of Us", "Republic of Gamers", "Hall of Fame", "Activision Blizzard", "pick-and-place", "back-end", "back end", "front-end", "front end", "Best Buy",
  "Outsourced Semiconductor Assembly and Test", "Manufacturer's Suggested Retail Price", "High-Level Shading Language", "Meta Training and Inference Accelerator", "Larry Page", "The Quartz Corp", "Call of Duty", "World of Warcraft"];
const { ctx } = cargar();
let hallazgos = 0, cadenas = 0;
function revisar(txt, donde) {
  if (!txt) return;
  let limpio = String(txt).replace(/\*\*/g, "");
  for (const p of PROPIOS) limpio = limpio.split(p).join(" ");
  limpio = limpio.replace(/«[^»]*»/g, " ").replace(/\*\*/g, "").replace(/\*[^*\n]+\*/g, " ").replace(/<[^>]*>/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/#\/\S*/g, " ");
  cadenas++;
  for (const w of limpio.match(/[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+/g) || []) {
    if (PERMITIDAS.has(w)) continue;
    if (INGLES.has(w.toLowerCase()) && !(w.length <= 3 && w === w.toUpperCase())) { hallazgos++; console.log("Posible inglés «" + w + "» en " + donde + ": " + limpio.trim().slice(0, 120)); }
  }
}
function recorrer(o, donde) {
  if (typeof o === "string") return revisar(o, donde);
  if (Array.isArray(o)) return o.forEach((x, i) => recorrer(x, donde));
  if (o && typeof o === "object") for (const k of Object.keys(o)) { if (k === "fuente" || k === "url" || k === "id" || k === "cat" || k === "herramienta" || k === "zona" || k === "diagrama") continue; recorrer(o[k], donde + "." + k); }
}
const D = ctx.CURSO_DATOS;
for (const m of D.modulos) recorrer(m, "M" + m.id);
["INTERFAZ", "CURSO", "GLOSARIO", "EMPRESAS", "LINEA", "ARQUITECTURAS", "PERSONAS"].forEach(n => recorrer(ctx[n], n));
(ctx.FUENTES || []).forEach(gr => { revisar(gr.grupo, "FUENTES"); gr.items.forEach(f => revisar(f.d, "FUENTES")); });
// Textos del HTML (sin scripts ni estilos).
const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8").replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]*>/g, " ");
revisar(html, "index.html");
console.log("Cadenas revisadas: " + cadenas + " · Posibles textos en inglés: " + hallazgos);
process.exit(hallazgos ? 1 : 0);
