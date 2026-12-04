# Cómo administrar un abarrotes, un minisúper, una franquicia o un mercado

Curso web completo en español (sitio 20): 9 niveles (0–8), 32 módulos (M0–M31) y 227 lecciones con texto completo (125 h 50 min de lecciones, más quizzes de módulo y 8 exámenes de nivel ≈ 142 h 45 min), 16 simuladores, 17 calculadoras con pasos, mini-quiz por lección, quizzes de módulo (preguntas críticas en seguridad e impuestos), exámenes de nivel, examen final de 50 preguntas, proyecto final con rúbricas y certificados. Abre `index.html` con doble clic en cualquier navegador: no necesita servidor ni internet.

Todo el curso sigue a «Abarrotes Doña Lupe», una tienda **ficticia**. Las empresas reales (OXXO, 7-Eleven, Circle K, Extra, Modelorama, Tiendas Neto, Soriana, Chedraui, Costco, Smart & Final y la tiendita de la esquina) aparecen como ejemplos con su fuente y una etiqueta de estado: **oficial**, **secundaria** o **dato no verificado**.

## Estructura

```
index.html            página única; carga los scripts en orden
estilos.css           tema claro/oscuro con variables, diseño adaptable, impresión
icono.svg             icono del sitio
js/app.js             rutas (#/...), páginas, lecciones, tema, menú, buscador en vivo
js/progreso.js        progreso en localStorage (clave abarrotes-progreso-v1), exportar/importar, insignias
js/buscador.js        índice, normalización sin acentos, sinónimos, tolerancia a errores
js/quizzes.js         motor de preguntas, generadores con valores al azar, quizzes y exámenes
js/calculadoras.js    C1–C17 (funciones puras + interfaz) y formato de números de México
js/diagramas.js       diagramas SVG (portada, ciclo del dinero, PEPS, ABC, punto de reorden, recorrido)
js/sims-base.js       utilidades comunes de los simuladores
js/sim-caja.js        S1 un día en la tienda, S2 arqueo, S3 flujo de efectivo, S8 punto de venta
js/sim-inventario.js  S4 PEPS, S5 punto de reorden, S6 clasificación ABC, S16 diferencias de inventario
js/sim-ventas.js      S7 acomodo, S9 precios, S10 promociones, S13 factura global
js/sim-gestion.js     S11 casos, S12 turnos, S14 franquicia vs. independiente, S15 gerente por 12 semanas
datos/                interfaz, curso, módulos 00–31, glosario (296 términos), empresas (13 fichas),
                      fuentes (59 datos con estado), extras (40 preguntas, 25 mitos, 13 formatos)
pruebas/              pruebas automáticas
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

## Notas

- Educación general: las lecciones de impuestos (RESICO, CFDI, factura global, IVA, IEPS), leyes laborales (IMSS, salario mínimo, vacaciones, jornada) y franquicias no sustituyen la asesoría de un contador o un abogado.
- Cifras revisadas en diciembre de 2026. Las que cambian cada año (salario mínimo, tablas del RESICO, cifras de tiendas de las cadenas) llevan fuente y fecha en la página «Datos y fuentes»; la página «Qué cambia en 2027» resume qué revisar.
- Las cifras de inversión, comisiones y regalías de franquicias provienen de notas de prensa o de las marcas y se marcan como secundarias o no verificadas: confírmalas siempre por escrito con la empresa.
- El plan del curso está en `planes/plan-9-administracion-abarrotes.md`.
