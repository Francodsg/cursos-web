// Genera datos/mitos.js reuniendo los mitos de todas las lecciones (y el nivel de evidencia de su idea clave).
// Ejecutar desde la carpeta del sitio: node pruebas/generar-mitos.js
"use strict";
const fs = require("fs"), path = require("path");
const { cargar, RAIZ } = require("./cargar.js");
const { ctx } = cargar();
const TEMA = { 0: "El curso y la información de salud", 1: "El cuerpo por dentro", 2: "El cuerpo por dentro", 3: "El sueño", 4: "El sueño", 5: "Energía y metabolismo", 6: "Azúcar y carbohidratos", 7: "Nutrientes e hidratación", 8: "Cafeína y estimulantes", 9: "Ejercicio", 10: "Estrés y salud mental", 11: "Hábitos" };
const lista = [];
ctx.CURSO.modulos.forEach(m => m.lecciones.forEach(l => (l.mitos || []).forEach(x => lista.push({ m: x[0], r: x[1], tema: TEMA[m.n], lec: l.id, ev: l.idea ? l.idea.ev : "probable" }))));
const salida = "// Generado por pruebas/generar-mitos.js a partir de los mitos de las lecciones. No editar a mano.\nwindow.MITOS = " + JSON.stringify(lista, null, 1) + ";\n";
fs.writeFileSync(path.join(RAIZ, "datos", "mitos.js"), salida);
console.log("Mitos generados: " + lista.length);
