# Cómo funciona el internet y la nube

Curso web completo en español (sitio 19): 9 niveles, 28 módulos y 222 lecciones con texto completo (140 h 25 min, más 8 exámenes de nivel ≈ 144 h 25 min), 30 simulaciones, 13 herramientas, editor en vivo de HTML/CSS/JavaScript con 27 retos, quizzes por lección y por módulo, exámenes de nivel, examen final de 50 preguntas y certificados. Abre `index.html` con doble clic en cualquier navegador: no necesita servidor ni internet. Todo lo que parece «de red» (DNS, correos, servidores, phishing) es una simulación local.

## Estructura

```
index.html          página única; carga los scripts en orden
estilos.css         tema claro/oscuro con variables, diseño adaptable, impresión
icono.svg           icono del sitio
js/app.js           rutas (#/...), páginas, lecciones, tema, menú, buscador en vivo
js/progreso.js      progreso en localStorage (clave internet-progreso-v1), exportar/importar, insignias
js/buscador.js      índice, normalización sin acentos, sinónimos, tolerancia a errores
js/quizzes.js       motor de preguntas, generadores, quiz de módulo, exámenes de nivel y examen final
js/herramientas.js  13 herramientas (funciones puras + interfaz) y utilidades numéricas
js/diagramas.js     diagramas SVG de las lecciones
js/sims-base.js     utilidades comunes de las simulaciones
js/sim-redes.js     S1–S9 y S13 (paquetes, capas, DNS, router, celdas)
js/sim-infra.js     S10–S12, S14–S17 y S30 (fibra, cables, wifi, servidores, nube, órbitas)
js/sim-servicios.js S18–S21 y S23 (correo, feed, streaming, carga de página, dominio)
js/sim-seguridad.js S24–S29 (gusano, phishing, contraseñas, cifrado, casa inteligente, clasificador)
js/editor.js        S22: editor en vivo aislado (iframe con sandbox="allow-scripts")
datos/              interfaz, curso, módulos 00–27, glosario (273 términos), personajes,
                    línea de tiempo, mitos, mensajes ficticios de phishing, retos del editor, extras
pruebas/            pruebas automáticas
```

## Pruebas

Desde esta carpeta:

```bash
node pruebas/pruebas-herramientas.js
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

## Notas

- Seguridad 100 % defensiva: la regla del curso es «solo se prueba en lo tuyo y con permiso». Las empresas, dominios (`.ejemplo`) y números de las simulaciones son ficticios.
- Las cifras que cambian con el tiempo llevan año, fuente y la etiqueta «dato que cambia»; conviene revisarlas periódicamente.
- El plan del curso está en `planes/plan-19-como-funciona-el-internet.md`.
