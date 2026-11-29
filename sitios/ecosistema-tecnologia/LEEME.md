# Cómo funciona todo el ecosistema de la tecnología para hacer las tarjetas gráficas de NVIDIA

Curso web en español. Explica desde cero qué es una tarjeta gráfica, cómo se diseña, se fabrica, se ensambla y se vende, qué software la hace funcionar, cómo gana dinero NVIDIA y cómo funcionan las empresas que la rodean: AMD, Intel, Samsung, TSMC, Apple, Microsoft, Google, Amazon, Meta y Tesla.

## Cómo abrirlo
Haz doble clic en `index.html`. No necesita servidor, internet, bibliotecas externas ni CDN. También funciona en GitHub Pages.

## Contenido
- **7 niveles, 33 módulos y 199 lecciones** con texto completo: pregunta inicial, objetivos, explicación por secciones, diagramas, concepto clave, «El viaje de la RTX Ejemplo» (una tarjeta ficticia que acompaña todo el curso), casos reales con fuente, tablas con fecha y fuente, debates, mitos, actividad con solución, resumen en 5 puntos, términos del glosario y mini-quiz de 5 preguntas.
- **Duración total: 187 h 35 min** (lecciones, actividades, quizzes, 7 exámenes de nivel, proyecto final y examen final).
- **Evaluación:** 199 mini-quizzes, 33 quizzes de módulo (15 a 20 preguntas al azar de bancos de al menos 30, aprueba con 70 %), 7 exámenes de nivel (30 preguntas, 45 min, 70 %), examen final (50 preguntas, 90 min, 75 %), proyecto final con 3 opciones y rúbrica de 20 puntos (aprueba con 12), certificado imprimible y 12 insignias. Tipos de pregunta: opción múltiple, verdadero o falso, numérica (con coma o punto, ±2 %), ordenar pasos y señalar en un diagrama.
- **14 herramientas interactivas:** desarma una tarjeta, CPU contra GPU, densidad de transistores, ancho de banda, rayos 2D, fuente y costo eléctrico, chips por oblea y rendimiento, litografía animada, dirige una fab, cadena de suministro, desglose de costo (en dólares, pesos mexicanos y euros), asistente de elección, editor de shaders con simulador de hilos CUDA, y VRAM para IA con mapa del ecosistema.
- **Secciones extra:** glosario (290 términos), fichas de las 11 empresas con ingresos por segmento, línea de tiempo 1968–2026, tabla de arquitecturas de NVIDIA, personas clave, rutas de estudio y «Fuentes y fechas de los datos».
- **Funciones:** buscador (sin acentos, con un error de tecleo, inicio de palabra y sinónimos; tecla `/`), progreso guardado en el navegador (`localStorage`, clave `ecosistema-progreso-v1`) con exportar, importar y reiniciar, modo claro y oscuro, diseño adaptable a celular y escritorio, e impresión de lecciones y certificado.

## Estructura
```
index.html · estilos.css · icono.svg
js/        marcado.js (lee las lecciones) · calculos.js · progreso.js · buscador.js · quizzes.js · diagramas.js
           herramientas.js · simuladores.js · mapa.js · app.js
datos/     interfaz.js · curso.js · modulo-01.js … modulo-33.js · glosario.js · empresas.js
           linea-tiempo.js · personas.js · fuentes.js
pruebas/   cargar.js · pruebas-calculos.js · pruebas-datos.js · revisar-idioma.js · pruebas-navegador.js
```

## Pruebas
Desde esta carpeta:
```
node pruebas/pruebas-calculos.js
node pruebas/pruebas-datos.js
node pruebas/revisar-idioma.js
node pruebas/pruebas-navegador.js
```
La última usa Playwright con Chromium. Recorre todas las páginas a 390 px y a 1366 px y revisa que no haya errores ni desborde horizontal. También prueba el tema, el progreso, el buscador, quizzes y exámenes, y las 14 herramientas.

## Aviso
Es un curso educativo. Las cifras de empresas vienen de informes anuales públicos, redondeadas y con su fecha. Pueden cambiar con el tiempo. La «RTX Ejemplo» es ficticia. Los precios en pesos y euros usan tipos de cambio de referencia.
