// Revisión de idioma: busca palabras en inglés en los textos visibles del sitio.
// Uso: node pruebas/revisar-idioma.js
"use strict";
const fs = require("fs"), path = require("path");
const RAIZ = path.join(__dirname, "..");
const INGLES = ("the and with click loading submit settings welcome lesson lessons course next previous score correct wrong answer question questions results finish close you your this that from back home search progress dark light mode level module true false yes show hide start page not found warning " +
  "calculate calculator glossary certificate exam print export import reset save saved share help about menu open test invoice packing list bill lading shipper consignee notify party freight forwarder broker customs duty duties tariff tariffs " +
  "shipping shipment tracking booking container sourcing supplier suppliers buyer seller payment deposit balance sample samples quality inspection warehouse delivery delivered place port cost insurance paid carriage carrier free board alongside ship unloaded " +
  "courier dropshipping marketplace marketplaces fulfillment trade agreement rules origin release telex seaway made deal deals prepaid collect").split(" ");
// Siglas y préstamos aceptados en español del comercio exterior.
const PERMITIDAS = new Set(["quiz", "quizzes", "Incoterm", "Incoterms", "wifi", "Bluetooth", "e", "firma", "Trade", "Law", "College"]);
const archivos = ["index.html"].concat(fs.readdirSync(path.join(RAIZ, "datos")).map(f => "datos/" + f), fs.readdirSync(path.join(RAIZ, "js")).filter(f => f !== "buscador.js").map(f => "js/" + f));
let hallazgos = 0, cadenas = 0;
function revisarTexto(txt, donde) {
  const limpio = txt.replace(/<[^>]*(>|$)/g, " ").replace(/^[^<]*>/, " ").replace(/&[a-z]+;/g, " ").replace(/#\/[^\s)"']*/g, " ").replace(/\b[a-z-]+="[^"]*"/g, " ").replace(/https?:\/\/\S+/g, " ").replace(/\[[^\]]*\]\(https?:[^)]*\)/g, " ");
  if (/prefers-color-scheme|prefers-reduced-motion|application\/json/.test(txt)) return;
  if (!/\s/.test(limpio.trim())) return;
  cadenas++;
  for (const w of limpio.match(/[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+/g) || []) {
    if (PERMITIDAS.has(w)) continue;
    if (w === w.toUpperCase() && w.length > 1) continue; // siglas (FOB, CIF, BL, NOM…)
    if (INGLES.includes(w.toLowerCase())) { hallazgos++; console.log("Posible inglés «" + w + "» en " + donde + ": " + limpio.trim().replace(/\s+/g, " ").slice(0, 120)); }
  }
}
for (const a of archivos) {
  const src = fs.readFileSync(path.join(RAIZ, a), "utf8");
  if (a.endsWith(".html")) { revisarTexto(src.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " "), a); continue; }
  const sinComent = src.replace(/^\s*\/\/.*$/gm, "");
  for (const m of sinComent.matchAll(/"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g)) revisarTexto(m[1] || m[2] || m[3] || "", a);
}
console.log("Cadenas revisadas: " + cadenas + " · Posibles textos en inglés: " + hallazgos);
process.exit(hallazgos ? 1 : 0);
