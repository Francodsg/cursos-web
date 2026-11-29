// Revisa que los textos visibles estén solo en español. Uso: node pruebas/revisar-idioma.js
const fs = require("fs"), path = require("path"), { RAIZ } = require("./cargar");
const PROHIBIDAS = ["the", "and", "with", "without", "from", "your", "you", "click", "here", "next", "previous", "back", "search", "loading", "settings", "home", "page", "lesson", "lessons", "module", "score", "submit", "cancel", "reset", "progress", "answer", "question", "level", "start", "finish", "done", "true", "false", "warning", "free", "learn", "engine", "brake", "brakes", "tire", "tires", "wheel", "oil", "car", "cars", "gear", "light", "battery", "fuel", "water", "speed"];
// Términos técnicos o nombres propios permitidos en contexto.
const PERMITIDOS = [/«BRAKE»/g, /«OFF»/g, /«ON»/g, /check engine/gi, /start-stop/gi, /run-flat/gi, /push-start/gi, /pro-touring/gi, /limp mode/gi, /freeze frame/gi, /lift kits?/gi, /off-road/gi, /power ?split/gi, /common rail/gi, /Android Auto/g, /CarPlay/g, /AdBlue/g, /Hot Rod/gi, /Muscle cars?/gi, /Ford Model T/g, /Car of the Century/g];
let errores = 0;
function revisarTexto(texto, donde) {
  let t = texto; PERMITIDOS.forEach(r => { t = t.replace(r, " "); });
  t = t.replace(/https?:\/\/\S+/g, " ").replace(/#\/[\w\/.-]*/g, " ");
  const palabras = t.toLowerCase().match(/[a-záéíóúñü]+/g) || [];
  const malas = [...new Set(palabras.filter(p => PROHIBIDAS.includes(p)))];
  if (malas.length) { errores++; console.log("✗ " + donde + ": " + malas.join(", ") + " → «" + texto.slice(0, 120).replace(/\s+/g, " ") + "»"); }
}
function cadenas(codigo) { // extrae literales de texto de un archivo JS
  const res = []; const re = /"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g; let m;
  while ((m = re.exec(codigo))) res.push(m[1] !== undefined ? m[1] : m[2]);
  return res;
}
const dirDatos = path.join(RAIZ, "datos");
fs.readdirSync(dirDatos).filter(f => f.endsWith(".js")).forEach(f => {
  const cod = fs.readFileSync(path.join(dirDatos, f), "utf8");
  cadenas(cod).forEach(s => { if (/[a-z]{3,}/i.test(s) && s.length > 3) revisarTexto(s, "datos/" + f); });
});
// En los archivos JS solo se revisan cadenas con espacios (texto para personas), no nombres internos.
fs.readdirSync(path.join(RAIZ, "js")).filter(f => f.endsWith(".js")).forEach(f => {
  const cod = fs.readFileSync(path.join(RAIZ, "js", f), "utf8");
  cadenas(cod).forEach(s => { const visible = s.replace(/<[^>]+>/g, " "); if (/\s/.test(visible) && /[áéíóúñ¿¡]|\b(el|la|de|que|los|las)\b/.test(visible)) revisarTexto(visible, "js/" + f); });
});
const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8").replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ");
revisarTexto(html.replace(/<[^>]+>/g, " ").replace(/\b(class|id|href|aria|data|type|src|rel|role|content|name|lang|charset|viewport)\b/g, " "), "index.html");
if (!/<html lang="es">/.test(fs.readFileSync(path.join(RAIZ, "index.html"), "utf8"))) { errores++; console.log("✗ index.html debe declarar lang=\"es\""); }
console.log(errores ? "\n" + errores + " problema(s) de idioma." : "✓ Todos los textos revisados están en español.");
process.exit(errores ? 1 : 0);
