// Revisión de idioma: busca palabras en inglés en los textos visibles del sitio.
// Ejecutar: node pruebas/revisar-idioma.js
"use strict";
const fs = require("fs"), path = require("path");
const RAIZ = path.join(__dirname, "..");
const INGLES = ["the", "and", "with", "click", "loading", "submit", "settings", "welcome", "lesson", "lessons", "course", "next", "previous", "score", "correct", "wrong", "answer", "question", "questions", "results", "finish", "close", "you", "your", "this", "that", "from", "back", "home", "search", "progress", "dark", "light", "mode", "level", "module", "true", "false", "yes", "show", "hide", "start", "page", "not", "found", "warning", "computer", "memory", "storage", "hard", "drive", "motherboard", "graphics", "card", "power", "supply", "screen", "keyboard", "mouse pad", "network", "password", "backup", "update", "software update", "calculate", "calculator", "simulation", "simulator", "glossary", "timeline", "certificate", "exam", "print", "export", "import", "save", "saved", "share", "help", "about", "menu", "open", "file", "folder", "download", "upload", "user", "boot", "cooler", "core", "thread"];
// Términos técnicos aceptados en español (siglas, marcas y préstamos de uso corriente).
const PERMITIDAS = new Set(["wifi", "bluetooth", "router", "switch", "software", "hardware", "firmware", "malware", "ransomware", "spyware", "adware", "phishing", "quiz", "quizzes", "mouse", "chip", "chips", "chipset", "byte", "bytes", "bit", "bits", "pixel", "kernel", "throttling", "driver", "drivers", "cookie", "cookies", "smartphone", "app", "apps", "online", "email", "bug", "flash", "ubuntu", "linux", "windows", "android", "macos", "ios", "chromeos", "intel", "amd", "nvidia", "apple", "microsoft", "google", "core", "ryzen", "geforce", "thunderbolt", "displayport", "ethernet", "firewall", "flip", "flop", "plus", "mint", "fedora", "enigma", "bletchley", "park", "mark", "colossus", "univac", "ferranti", "altair", "macintosh", "iphone", "bell", "labs", "texas", "instruments", "fairchild", "xerox", "parc", "world", "wide", "web", "git", "cobol", "basic", "plankalkül", "bernoulli", "byron", "antheil", "hollerith", "ramac", "help"]);
const archivos = ["index.html"].concat(fs.readdirSync(path.join(RAIZ, "datos")).map(f => "datos/" + f), fs.readdirSync(path.join(RAIZ, "js")).map(f => "js/" + f));
let hallazgos = 0, cadenas = 0;
function revisarTexto(txt, donde) {
  const limpio = txt.replace(/<[^>]*(>|$)/g, " ").replace(/^[^<]*>/, " ").replace(/&[a-z]+;/g, " ").replace(/#\/[^\s)"']*/g, " ").replace(/\b[a-z-]+="[^"]*"/g, " ").replace(/\*([^*]+)\*/g, " ").replace(/Windows Update/g, " ").replace(/\/home\/\S*/g, " ").replace(/`[^`]*`/g, " ");
  if (/prefers-color-scheme|prefers-reduced-motion/.test(txt)) return;
  if (!/\s/.test(limpio.trim())) return;
  if (/function \(|=>|\)\s*\{|\.map\(|insertAdjacentHTML|document\./.test(txt)) return; // fragmento de código, no texto
  cadenas++;
  const palabras = limpio.match(/[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+/g) || [];
  for (let i = 0; i < palabras.length; i++) {
    const w = palabras[i], wl = w.toLowerCase(), par = i + 1 < palabras.length ? wl + " " + palabras[i + 1].toLowerCase() : "";
    if (PERMITIDAS.has(wl)) continue;
    if (w === w.toUpperCase() && w.length > 1) continue;
    if (INGLES.includes(wl) || (par && INGLES.includes(par))) { hallazgos++; console.log("Posible inglés «" + w + "» en " + donde + ": " + limpio.trim().slice(0, 110)); }
  }
}
for (const a of archivos) {
  const src = fs.readFileSync(path.join(RAIZ, a), "utf8");
  if (a.endsWith(".html")) { revisarTexto(src.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " "), a); continue; }
  const sinComent = src.replace(/^\s*\/\/.*$/gm, "");
  for (const m of sinComent.matchAll(/"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g)) revisarTexto(m[1] || m[2] || m[3] || "", a);
}
console.log("\nCadenas revisadas: " + cadenas + " · Posibles textos en inglés: " + hallazgos);
process.exit(hallazgos ? 1 : 0);
