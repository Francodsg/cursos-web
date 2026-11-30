# Cómo funciona un carro

Curso web completo en español (Plan 7, sitio 11): 7 niveles, 25 módulos (M0–M24) y 213 lecciones con texto completo (139 h 40 min), 20 simulaciones más 12 escenarios «¿Qué harías?», 17 calculadoras con el paso a paso, 1 125 preguntas, quizzes por lección y por módulo, examen final de 50 preguntas, certificados por nivel y del curso, y 3 proyectos finales con rúbrica. Abre `index.html` con doble clic en cualquier navegador: no necesita servidor ni internet.

Cada lección incluye: pregunta inicial, objetivos, explicación (con diagramas interactivos), «Así se ve en tu carro», ejemplo real, práctica con semáforo de seguridad (🟢 hazlo tú, 🟡 con precaución, 🔴 taller), mitos, cuándo ir al taller, resumen y mini-quiz de 5 preguntas.

## Secciones extra

- **Mi garaje:** tus carros, kilometraje, bitácora y próximos mantenimientos (se guarda en el navegador).
- **Testigos del tablero** (40), **códigos OBD-II** (61) y **fallas resueltas** (40).
- **Listas imprimibles:** revisión semanal, kit de emergencia, carro usado (80 puntos) y pickup clásica (60 puntos).
- **Glosario** (308 términos con sinónimos regionales), **personajes** (15), **línea de tiempo**, **hoja de fórmulas**, **catálogo de prácticas** y **Hazlo tú / Taller**.
- **Buscador** con sinónimos y respuesta rápida, **rutas** (exprés, completa y por interés), **modo claro y oscuro**, diseño para PC y celular.

## Estructura

```
index.html          página única; carga los scripts en orden
estilos.css         tema claro/oscuro con variables, diseño adaptable, impresión
icono.svg           icono del sitio
js/app.js           rutas (#/...), páginas, lecciones, quizzes, examen, certificados
js/secciones.js     glosario, testigos, OBD, fallas, listas, personajes, línea de tiempo, fórmulas, prácticas, proyectos
js/progreso.js      progreso en localStorage (clave carro-progreso-v1)
js/garaje.js        «Mi garaje» y plan de mantenimiento (clave carro-garaje-v1)
js/buscador.js      índice, normalización sin acentos, sinónimos y respuesta rápida
js/quizzes.js       motor de preguntas y generadores con valores aleatorios
js/diagramas.js     diagramas SVG con piezas interactivas
js/calculadoras.js  17 calculadoras (funciones puras + interfaz)
js/sim-*.js         simulaciones S1–S20 y escenarios
datos/              interfaz, curso, módulos 00–24, testigos, OBD, fallas, glosario, personajes, listas
pruebas/            pruebas automáticas y actualizar-index.py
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

Si agregas o quitas archivos de datos o de simulaciones, actualiza la lista de scripts de `index.html` con:

```bash
python3 pruebas/actualizar-index.py
```

## Pendiente recomendado

Revisión técnica por un mecánico certificado.
