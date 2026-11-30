// Revisa que todo el texto visible esté en español: busca palabras típicas del inglés fuera de una lista
// de nombres propios, títulos de obras y términos técnicos permitidos.
"use strict";
const fs = require("fs"), path = require("path");
const { cargar, RAIZ } = require("./cargar");
const { ctx } = cargar();
const PERMITIDOS = ["Attention Is All You Need", "Computing Machinery and Intelligence", "A Plan for Spam", "Gender Shades", "Lost in the Middle", "On the Dangers of Stochastic Parrots",
  "Language Models are Few-Shot Learners", "Why do tree-based models still outperform deep learning on tabular data?", "Spurious Correlations", "This Person Does Not Exist", "You Only Look Once",
  "Segment Anything", "Golden Gate Claude", "Golden Gate", "Model Spec", "Model Context Protocol", "Generative Pre-trained Transformer", "Retrieval-Augmented Generation", "Direct Preference Optimization",
  "Be My Eyes", "Computer Power and Human Reason", "Teachable Machine", "Man is to Computer Programmer as Woman is to Homemaker?", "The Unreasonable Effectiveness of Data", "Center for AI Safety",
  "byte pair encoding", "Common Crawl", "garbage in, garbage out", "jagged frontier", "chain of thought", "function calling", "tool use", "early stopping", "Air Canada", "The New York Times", "Time",
  "Bletchley Park", "Deep Blue", "Machine Learning", "machine learning", "deep learning", "fair use", "opt-out", "prompt injection", "red teaming", "hype cycle", "streaming", "prefill", "decode",
  "Spam Assassin", "SpamAssassin", "Stable Diffusion", "Teachable", "Arena", "AI Index", "AI Impacts", "Future of Jobs", "Be My", "Model card", "model cards", "Mark I Perceptron", "Mark I", "Logic Theorist",
  "General Problem Solver", "Perceptrons", "Watson", "Jeopardy!", "Sora", "Veo", "Whisper", "Claude", "Llama", "Gemini", "GraphCast", "Pangu-Weather", "AlphaFold", "AlphaGo", "AlphaZero", "SynthID",
  "Google", "Meta AI", "Microsoft", "Amazon", "Clearview AI", "BertViz", "LeNet", "ResNet", "AlexNet", "ImageNet", "word2vec", "ChatGPT", "InstructGPT", "DeepSeek", "Waymo", "Baidu", "NVIDIA", "OpenAI", "Anthropic", "DeepMind",
  "Phi", "Kaggle", "XGBoost", "LightGBM", "CatBoost", "PyTorch", "TensorFlow", "FAISS", "HNSW", "LIME", "SHAP", "MMLU", "GSM8K", "HumanEval", "SWE-bench", "GPQA", "Spurious", "sycophancy", "Golden", "Gate"];
const INGLES = /(?<![\p{L}\d])(the|and|with|your|you|this|that|from|will|what|which|have|been|would|should|about|there|their|they|into|is|are|of|for|to|in|on|by|an|not|all|be|can|how|why|do|does)(?![\p{L}\d])/u;
const CLAVES_OMITIR = new Set(["en", "id", "lec", "c", "t_", "k", "clave_", "m"]);
const hallazgos = [];
function revisar(txt, donde) {
  let s = String(txt);
  PERMITIDOS.forEach(p => { s = s.split(p).join(" "); });
  s = s.replace(/\[\[[^\]]*\]\]/g, " ").replace(/\]\([^)]*\)/g, "] ").replace(/https?:\/\/\S+/g, " ");
  s = s.replace(/\*[^*\n]+\*/g, m => /[a-z]/.test(m) && INGLES.test(m) ? m : m); // las cursivas se revisan igual
  const m = INGLES.exec(s);
  if (m) {
    // descarta coincidencias que son español: «a», «no», «es» no están en la lista; «de», «en» tampoco.
    hallazgos.push(`${donde}: «…${s.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, " ")}…»`);
  }
}
function recorrer(o, ruta) {
  if (typeof o === "string") return revisar(o, ruta);
  if (Array.isArray(o)) return o.forEach((x, i) => recorrer(x, ruta + "[" + i + "]"));
  if (o && typeof o === "object") Object.keys(o).forEach(k => { if (!CLAVES_OMITIR.has(k)) recorrer(o[k], ruta + "." + k); });
}
recorrer(ctx.T, "interfaz");
recorrer(ctx.CURSO, "curso");
["GLOSARIO", "PERSONAJES", "LINEA", "PLANTILLAS", "MITOS", "DIAGNOSTICO", "EXAMEN_EXTRA", "RUBRICA", "FUENTES"].forEach(k => recorrer(ctx[k], k));
// Textos visibles escritos en el código de los laboratorios, calculadoras y la app.
["js/app.js", "js/calculadoras.js", "js/lab-aprendizaje.js", "js/lab-redes.js", "js/lab-lenguaje.js", "js/lab-aplicaciones.js", "index.html"].forEach(f => {
  const src = fs.readFileSync(path.join(RAIZ, f), "utf8");
  for (const m of src.matchAll(/>([^<>{}();=]{4,})</g)) revisar(m[1], f);
});
if (hallazgos.length) { console.error(hallazgos.slice(0, 60).join("\n")); console.error(`Revisión de idioma: ${hallazgos.length} posibles textos en inglés.`); process.exit(1); }
console.log("Revisión de idioma: sin textos en inglés fuera de la lista permitida.");
