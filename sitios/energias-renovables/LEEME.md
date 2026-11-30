# Energías renovables y paneles solares

Curso web completo en español (Plan 8): 15 módulos en 7 niveles, 128 lecciones con texto completo (86 h 15 min), 14 simulaciones, 15 calculadoras con pasos e interpretación, 24 experimentos seguros (12 V o menos), mini-quiz en cada lección, quiz por módulo (M11 con preguntas críticas de seguridad), examen final de 40 preguntas, tres proyectos finales con rúbrica, certificado de avance, certificados de nivel y del curso, 25 insignias, glosario (168 términos), 12 personajes, línea de tiempo, 17 centrales de México, fuentes oficiales y vigencia, «Antes de contratar» con alertas de fraude y preguntas frecuentes. Abre `index.html` con doble clic en cualquier navegador: no necesita servidor ni internet.

**Aviso de vigencia:** costos, tarifas, trámites y leyes cambian. Los datos del curso se revisaron en noviembre de 2026; cada dato que cambia lleva fecha y la indicación de dónde verificarlo (CFE, SENER, CNE, CENACE, DOF, SAT, CONUEE, FIDE).

## Estructura

```
index.html          página única; carga los scripts en orden
estilos.css         tema claro/oscuro con variables, diseño adaptable, impresión
icono.svg           icono del sitio
js/app.js           rutas (#/...), páginas, lecciones, vigencia, certificados, páginas de México, tema, menú y buscador en vivo
js/progreso.js      progreso en localStorage (clave energias-renovables-progreso-v1), insignias, exportar/importar
js/buscador.js      índice, normalización sin acentos, sinónimos, tolerancia a un error
js/quizzes.js       motor de preguntas, diagramas para señalar, generadores con valores aleatorios, quiz de módulo y examen final
js/calculadoras.js  15 calculadoras (funciones puras + interfaz) y utilidades numéricas con coma decimal
js/sim-solar.js     utilidades de simulación y S3–S7, S12
js/sim-fuentes.js   S8–S11, S14
js/sim-red.js       S1, S2, S13
datos/              interfaz, curso, módulos 00–14, experimentos, glosario, personajes y línea de tiempo,
                    centrales, fuentes (oficiales, vigencia, lista de contratación, fraudes, preguntas), HSP por estado
pruebas/            pruebas automáticas
```

## Pruebas

Desde esta carpeta:

```bash
node pruebas/pruebas-calculos.js
```

```bash
node pruebas/pruebas-datos.js
```

```bash
node pruebas/revisar-idioma.js
```

```bash
node pruebas/pruebas-navegador.js
```

La última necesita Playwright con Chromium.

## Pendiente

Revisión del contenido por un instalador o ingeniero fotovoltaico certificado y revisión semestral de tarifas, trámites, límites legales y costos.
