# Cómo funciona una computadora por dentro

Curso web completo en español para principiantes (sitio 18): 19 módulos (M0–M18), 156 lecciones con texto completo (99 h 35 min), 18 simuladores, 7 calculadoras, mini-quiz de 5 preguntas en cada lección, quizzes de módulo, examen final de 40 preguntas, proyecto final con rúbrica, nota final, certificados y una Hoja de fórmulas imprimible con 54 cálculos del curso. Abre `index.html` con doble clic en cualquier navegador: no necesita servidor ni internet.

## Estructura

```
index.html        página única; carga los scripts en orden
estilos.css       tema claro/oscuro con variables, diseño adaptable, impresión
icono.svg         icono del sitio
js/app.js         rutas (#/...), páginas, lecciones, tema, menú, buscador en vivo
js/progreso.js    progreso en localStorage (clave computadora-progreso-v1), nota final, insignias, exportar/importar
js/buscador.js    índice, normalización sin acentos, sinónimos (ordenador, placa base, ratón…), tolerancia a errores
js/quizzes.js     motor de preguntas, generadores con valores aleatorios, quiz de módulo y examen final
js/calculadoras.js  7 calculadoras (funciones puras + interfaz) y utilidades numéricas
js/figuras.js     diagramas SVG «Así se ve» de las lecciones
js/sim-*.js       18 simuladores (datos, lógica, hardware, sistema, redes y seguridad)
datos/            textos de la interfaz, curso, módulos 00–18, glosario, personajes, línea de tiempo, mitos y lista de compra (las fórmulas viven en cada lección y se reúnen en la Hoja de fórmulas)
pruebas/          pruebas automáticas
```

## Pruebas

Desde esta carpeta:

```bash
node pruebas/pruebas-datos.js
```

```bash
node pruebas/pruebas-calculos.js
```

```bash
node pruebas/revisar-idioma.js
```

```bash
node pruebas/pruebas-navegador.js
```

La última necesita Playwright con Chromium.
