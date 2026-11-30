// Revisión de idioma: busca palabras en inglés en los textos visibles del sitio.
// Ejecutar: node pruebas/revisar-idioma.js
"use strict";
const fs = require("fs"), path = require("path");
const RAIZ = path.join(__dirname, "..");
// Palabras inglesas que no deberían aparecer en textos para el usuario.
const INGLES = ["the", "and", "with", "click", "loading", "submit", "settings", "welcome", "lesson", "lessons", "course", "next", "previous", "score", "correct", "wrong", "answer", "question", "questions", "results", "finish", "close", "you", "your", "this", "that", "from", "back", "home", "search", "progress", "dark", "light", "mode", "level", "module", "true", "false", "yes", "show", "hide", "start", "page", "not", "found", "warning", "calculate", "calculator", "simulation", "glossary", "timeline", "certificate", "exam", "print", "export", "import", "reset", "save", "saved", "share", "help", "about", "menu", "open", "stock", "stocks", "bond", "bonds", "market", "price", "buy", "sell", "order", "orders", "broker", "portfolio", "risk", "return", "returns", "fund", "funds", "earnings", "dividend", "investor", "investors", "trading", "trade", "money", "cash", "profit", "loss", "fee", "fees", "tax", "taxes", "bubble", "crash", "chart", "trend", "support", "resistance", "volume", "rate", "yield", "growth", "value"];
// Excepciones técnicas aceptadas en español (siglas y préstamos habituales).
const PERMITIDAS = new Set(["Bloomberg", "Aggregate", "Bond", "Index", "Hartford", "Funds", "Yardeni", "Research", "Stock", "Exchange", "crash", "Full", "Text", "Search", "Investment", "Returns", "On", "Balance", "Volume", "Granville", "Joseph", "InvierteYa", "Global", "Trade", "Pro", "Elroy", "Dimson", "Marsh", "Mike", "Staunton", "UBS", "Yearbook", "ETF", "ETFs", "IPC", "BMV", "BIVA", "CNBV", "SAT", "SIC", "CETES", "NYSE", "NASDAQ", "SEC", "EDGAR", "FOMO", "PER", "PEG", "UPA", "ROE", "ROA", "ROIC", "EBITDA", "DCF", "RSI", "MACD", "OBV", "TER", "IVA", "ISR", "AWS", "DAX", "quiz", "quizzes", "broker", "brokers", "trading", "split", "spread", "stop", "short", "squeeze", "Prime", "Repo", "online", "Mark", "market", "mark-to-market", "Dow", "Jones", "Wall", "Street", "Buffett", "Bogle", "Graham", "Munger", "Lynch", "Kahneman", "Thaler", "Tversky", "Odean", "Barber", "Bezos", "Jobs", "Apple", "Amazon", "GameStop", "Wirecard", "Lehman", "Brothers", "Enron", "Cisco", "Pets", "com", "Reddit", "WallStreetBets", "Fortune", "Financial", "Times", "New", "York", "Journal", "of", "Finance", "Investor", "Investors", "Trading", "Is", "Hazardous", "to", "Your", "Wealth", "Are", "Reluctant", "Realize", "Their", "Losses", "Do", "Stocks", "Outperform", "Treasury", "Bills", "Overpriced", "Spotlight", "on", "Staff", "Report", "Equity", "and", "Options", "Structure", "Conditions", "in", "Early", "Beginners", "Guide", "Asset", "Allocation", "Diversification", "Rebalancing", "Best", "practices", "for", "portfolio", "rebalancing", "Survey", "Adult", "Literacy", "International", "Security", "Analysis", "Notes", "Records", "Royal", "Society", "misadventures", "the", "South", "Sea", "Bubble", "Newton", "s", "financial", "Quantitative", "Behavior", "A", "Surgical", "Safety", "Checklist", "Reduce", "Morbidity", "Mortality", "Global", "Population", "England", "Medicine", "Economics", "Scorecards", "Indices", "Composite", "Holdings", "Inc", "Crisis", "Inquiry", "Commission", "Hathaway", "Berkshire", "Vanguard", "Fidelity", "Magellan", "Microsoft", "Heineken", "Coca", "Cola", "Walmart", "Club", "Sam", "Store", "iPhone", "iPod", "iPad", "iMac", "iTunes", "Mac", "Macintosh", "II", "NeXT", "Andersen", "Arthur", "Lay", "Skilling", "KPMG", "EY", "BaFin", "Commerzbank", "Bear", "Stearns", "JPMorgan", "Fed", "Reserve", "Federal", "Valukas", "Anton", "Brokerage", "Odlyzko", "Haynes", "Bessembinder", "Gawande", "Atul", "Klein", "Gary", "McLean", "Bethany", "Greenspan", "Alan", "Samuelson", "Paul", "Shefrin", "Statman", "Hersh", "Meir", "Terrance", "Brad", "Hendrik", "Steve", "Wozniak", "Ronald", "Wayne", "Jeff", "Warren", "John", "Peter", "Charlie", "Daniel", "Richard", "Amos", "Benjamin", "Mr", "Market", "Shiller", "Irrational", "Exuberance", "Robert", "Yale", "Dalbar", "QAIB", "INFE", "OCDE", "Valley", "Silicon", "nudges", "subprime", "Big", "Short", "First", "Kodak", "Nokia", "BlackBerry", "General", "Electric", "Smith", "Adam", "Charles", "Dow", "Henry", "Hetty", "Green", "Jesse", "Livermore", "Bill", "Ackman", "Ray", "Dalio", "Cathie", "Wood", "Ark", "Elon", "Musk", "Tesla", "Google", "Facebook", "Meta", "Netflix", "Nvidia", "Microsoft", "Berkshire", "S", "P", "standard", "poor", "s", "Poor", "Standard", "Global", "Ratings", "Moody", "Fitch", "VOC", "Ámsterdam"]);
// buscador.js se excluye porque incluye a propósito sinónimos en inglés que el usuario podría escribir (por ejemplo, «stop loss»).
const archivos = ["index.html"].concat(fs.readdirSync(path.join(RAIZ, "datos")).map(f => "datos/" + f), fs.readdirSync(path.join(RAIZ, "js")).filter(f => f !== "buscador.js").map(f => "js/" + f));
let hallazgos = 0, cadenas = 0;
function revisarTexto(txt, donde) {
  if (donde === "datos/glosario.js" && txt.length < 60 && !/\./.test(txt)) return; // sinónimos de búsqueda del glosario (incluyen términos en inglés a propósito)
  txt = txt.replace(/\{\{[^}]*\}\}/g, " "); // etiquetas «Verifica»
  if (/function\s*\(|\bvalue=|=>/.test(txt)) return; // fragmentos de código
  txt = txt.replace(/«[^»]*»/g, " ").replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1 "); // títulos citados y términos extranjeros en cursiva (*así*), que se explican en español // títulos citados de libros, artículos y fuentes (pueden estar en su idioma original)
  if (/\(\d{4}\)\.|\d+\(\d+\)|, The Journal|Journal of/.test(txt)) return; // referencias bibliográficas
  const limpio = txt.replace(/<[^>]*(>|$)/g, " ").replace(/^[^<]*>/, " ").replace(/&[a-z]+;/g, " ").replace(/#\/[^\s)"']*/g, " ").replace(/\b[a-z-]+="[^"]*"/g, " ");
  if (/prefers-color-scheme|prefers-reduced-motion/.test(txt)) return; // consultas de medios del navegador
  if (!/\s/.test(limpio.trim())) return; // una sola palabra: probablemente un identificador de código
  cadenas++;
  const palabras = limpio.match(/[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+/g) || [];
  for (const w of palabras) {
    if (PERMITIDAS.has(w) || PERMITIDAS.has(w.toLowerCase())) continue;
    if (w === w.toUpperCase() && w.length > 1) continue; // siglas
    if (INGLES.includes(w.toLowerCase())) { hallazgos++; console.log("Posible inglés «" + w + "» en " + donde + ": " + limpio.trim().slice(0, 110)); }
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
