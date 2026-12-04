// Revisión de idioma: busca palabras en inglés en los textos visibles del sitio.
// Los términos técnicos que se usan en español (router, streaming, phishing…) están permitidos.
// Ejecutar: node pruebas/revisar-idioma.js
"use strict";
const fs = require("fs"), path = require("path");
const RAIZ = path.join(__dirname, "..");
const INGLES = ["the", "and", "with", "click", "loading", "submit", "settings", "welcome", "lesson", "lessons", "course", "next", "previous", "score", "correct", "wrong", "answer", "question", "questions", "results", "finish", "close", "your", "this", "that", "from", "back", "home", "search", "progress", "dark", "light", "mode", "level", "module", "true", "false", "yes", "show", "hide", "start", "page", "not", "found", "warning", "calculate", "calculator", "simulation", "glossary", "timeline", "certificate", "exam", "print", "export", "import", "reset", "save", "saved", "share", "help", "about", "menu", "open", "download", "upload", "password", "email", "cloud", "network", "speed", "bandwidth", "website", "browser", "user", "users", "account", "security", "attack", "data", "file", "files", "server", "servers"];
// Términos técnicos y nombres propios aceptados (préstamos habituales, siglas, comandos y código).
const PERMITIDAS = new Set(["markup", "keystone", "hard", "discount", "layout", "stock", "payback", "ticket", "tickets", "dashboard", "fifo", "kpi", "click", "submit", "dark", "mode", "router", "routers", "streaming", "phishing", "hosting", "hacker", "hackers", "wifi", "spam", "malware", "ransomware", "spyware", "adware", "stalkerware", "software", "hardware", "online", "quiz", "quizzes", "feed", "likes", "like", "smishing", "vishing", "deepfake", "deepfakes", "firmware", "backup", "blog", "chat", "app", "apps", "web", "byte", "bytes", "bit", "bits", "ping", "jitter", "lag", "peering", "rack", "racks", "cookie", "cookies", "token", "hash", "passkeys", "serverless", "edge", "mesh", "smartphone", "influencer", "podcast", "emoji", "selfie", "login", "loopback", "multicast", "broadcast", "buffer", "front", "end", "back-end", "front-end", "script", "scripts", "bots", "bot", "botnet", "botnets", "gamer", "pixel", "pixeles", "data", "center", "cloud", "email", "password"]);
// Nombres propios que coinciden con palabras inglesas (se aceptan solo con mayúscula inicial).
const NOMBRES = new Set(["The", "Point", "Now", "Business", "Express", "Club", "Market", "Final", "Smart", "Advisor", "World", "News", "Page", "Home", "Light", "Start", "Mode", "Server", "Cloud", "Web", "Services", "Data", "Open", "Search", "Network"]);
const archivos = ["index.html"].concat(fs.readdirSync(path.join(RAIZ, "datos")).map(f => "datos/" + f), fs.readdirSync(path.join(RAIZ, "js")).map(f => "js/" + f));
let hallazgos = 0, cadenas = 0;
function revisarTexto(txt, donde) {
  let limpio = txt.replace(/\b(back|front)-end\b/gi, " ").replace(/```[\s\S]*?```/g, " ").replace(/`[^`]*`/g, " ").replace(/<[^>]*(>|$)/g, " ").replace(/^[^<]*>/, " ").replace(/&[a-z]+;/g, " ").replace(/#\/[^\s)"']*/g, " ").replace(/\b[a-z-]+="[^"]*"/g, " ").replace(/\b[\w.-]+\.(com|org|net|mx|es|ar|co|cl|io|xyz|ly|gov|edu)\b[^\s]*/gi, " ").replace(/«[^»]*»/g, " ").replace(/\*\*/g, "").replace(/\*[^*\n]+\*/g, " ");
  if (/prefers-color-scheme|prefers-reduced-motion/.test(txt)) return;
  if (!/\s/.test(limpio.trim())) return;
  cadenas++;
  const palabras = limpio.match(/[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+/g) || [];
  for (const w of palabras) {
    if (PERMITIDAS.has(w.toLowerCase()) || NOMBRES.has(w)) continue;
    if (w === w.toUpperCase() && w.length > 1) continue;
    if (INGLES.includes(w.toLowerCase())) { hallazgos++; console.log("Posible inglés «" + w + "» en " + donde + ": " + limpio.trim().slice(0, 110)); }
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
