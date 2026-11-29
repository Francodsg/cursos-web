# Cómo se hacen las importaciones a México (sitio 11)

Curso web en español, estático (HTML, CSS y JavaScript sin dependencias). Abre `index.html` con doble clic: funciona sin servidor ni internet.

- Plan aprobado: `planes/plan-7-importaciones-mexico.md`.
- Estructura: `datos/curso.js` (niveles, módulos y lecciones), `datos/modulo-XX.js` (texto de las lecciones con secciones `@sit`, `@obj`, `@exp`, `@legal`, `@verif`, `@ej`, `@prac`, `@err`, `@act`, `@sol`, `@quiz`, `@res`, `@glos`), `datos/tasas.js` (todas las cifras que cambian, con fuente, estado y fecha de revisión).
- Para actualizar una tasa (por ejemplo, la prevalidación o el DTA de cuota fija), cambia solo `datos/tasas.js`.

## Pruebas (desde esta carpeta)
```
node pruebas/pruebas-calculos.js
node pruebas/pruebas-datos.js
node pruebas/revisar-idioma.js
node pruebas/pruebas-navegador.js
```

## Contenido
- 6 niveles, 28 módulos (M0–M27) y 243 lecciones con texto completo; 173 h 40 min de estudio estimado.
- Mini-quiz de 5 preguntas por lección, quiz por módulo, 5 exámenes de nivel y examen final (`datos/examenes.js` agrega preguntas integradoras).
- Simuladores S1 (costos) y S2 (despacho), calculadoras C2–C16 y 18 diagramas SVG originales (D1–D18).
- 10 casos con cálculos (`datos/casos.js` resume sus cifras y las pruebas comprueban que aparezcan en el texto) y proyecto final con rúbrica.
- Glosario (642 términos), 45 preguntas frecuentes, «Qué cambió en 2025–2026», fuentes oficiales y tabla de datos que debes verificar.

## Resultado de las últimas pruebas
- Cálculos: 77 correctas. Datos: correctos (243 lecciones con texto). Idioma: 0 textos en inglés. Navegador: 2,259 comprobaciones, 0 fallos (371 rutas × 2 tamaños).

## Pendiente
- Revisión por un agente aduanal o especialista en comercio exterior.
- Verificar periódicamente las cifras marcadas como «secundaria» en `datos/tasas.js` (fechas de la MVE y la VUTCE, cuotas del DTA, prevalidación, tasa global de paquetería, situación del T-MEC).
- Las explicaciones promedian unas 520 palabras por lección; el plan pedía de 800 a 1,500. Se pueden ampliar sin cambiar la estructura.
