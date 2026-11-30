# Cómo funciona el cuerpo humano: sueño, energía y salud

Curso web completo en español (Plan 11): 6 niveles, 12 módulos y 92 lecciones con texto completo (61 h 05 min), 9 simulaciones, 8 calculadoras, 6 herramientas personales, mini-quiz de 5 preguntas por lección, quiz por módulo, exámenes de nivel, evaluación final de 40 preguntas y certificado. Abre `index.html` con doble clic en cualquier navegador: no necesita servidor ni internet.

> **Aviso:** este curso es educación general y no sustituye el consejo médico. Ante cualquier problema de salud, consulta a un profesional de la salud.

## Estructura

```
index.html          página única; carga los scripts en orden
estilos.css         tema claro/oscuro con variables, diseño adaptable, impresión
icono.svg           icono del sitio
js/app.js           rutas (#/...), páginas, lecciones, aviso médico, tema, menú, buscador en vivo
js/progreso.js      progreso en localStorage (clave cuerpo-humano-progreso-v1), insignias, exportar/importar
js/buscador.js      índice, normalización sin acentos, sinónimos regionales, tolerancia a errores
js/quizzes.js       preguntas de opción múltiple, verdadero/falso, mito o realidad, ordenar, relacionar y señalar en el cuerpo
js/calculadoras.js  8 calculadoras (funciones puras + interfaz)
js/herramientas.js  punto de partida, diario de sueño, plato, rutina de 4 semanas, estrés y ánimo, plan de 30 días
js/sim-*.js         9 simulaciones en SVG (cuerpo, sueño, energía)
datos/              textos de la interfaz, curso, módulos 00–11, glosario, mitos, páginas de ayuda, evaluación final
pruebas/            pruebas automáticas y generador de mitos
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

La última necesita Playwright con Chromium. Si cambias los mitos de las lecciones, regenera `datos/mitos.js` con `node pruebas/generar-mitos.js`.

## Pendiente

Revisión del contenido por un profesional de la salud.
