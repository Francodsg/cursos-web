# Cómo funciona la bolsa de valores

Curso web completo en español, con México como referencia (BMV, BIVA, CNBV, CONDUSEF, Banxico, SAT y Cetesdirecto): 6 niveles, 17 módulos y 140 lecciones (104 h 25 min), cerca de 1,200 preguntas, 10 simuladores, 16 calculadoras, 5 herramientas, casos reales, exámenes de nivel, examen final, proyecto con rúbrica y certificado. Abre `index.html` con doble clic en cualquier navegador: no necesita servidor ni internet.

> **Aviso:** es un curso de educación financiera. **No es asesoría financiera** ni una recomendación para comprar o vender valores. Las cifras, tasas, comisiones, reglas fiscales y montos cambian: verifícalos siempre con fuentes oficiales y actuales. El aviso aparece en todas las páginas.

## Estructura

```
index.html            página única; carga los scripts en orden y muestra el aviso educativo
estilos.css           tema claro/oscuro con variables, diseño adaptable (celular y PC), impresión
icono.svg             icono del sitio
js/app.js             rutas (#/...), páginas, lecciones, exámenes, proyecto, certificado, insignias, tema y menú
js/progreso.js        progreso en localStorage (clave bolsa-progreso-v1), exportar, importar y reiniciar
js/buscador.js        índice, búsqueda sin acentos, sinónimos (P/U = PER, TRAC = ETF…) y tolerancia a errores
js/quizzes.js         motor de preguntas (opción múltiple, verdadero/falso, numéricas, ordenar, relacionar, generadas)
js/calculadoras.js    16 calculadoras (funciones puras CALC + interfaz CALCS)
js/graficas.js        gráficas SVG, velas japonesas, figuras e indicadores (SMA, EMA, RSI, MACD, Bollinger, OBV)
js/bolsa-escuela.js   «Bolsa Escuela» ficticia: series de precios, libro de órdenes, evaluación de órdenes, simulador de 12 meses
js/simuladores.js     10 simuladores (S1–S10) y 5 herramientas (perfil, fraudes, comparador, plan, diario)
datos/interfaz.js     textos de la interfaz
datos/curso.js        niveles, módulos y registro de lecciones
datos/modulo-00.js … modulo-16.js   lecciones y bancos de preguntas
datos/glosario.js     255 términos con sinónimos
datos/empresas-ficticias.js, personajes.js, linea-tiempo.js, fuentes.js, examenes.js
pruebas/              pruebas automáticas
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

```bash
for f in $(find . -name "*.js"); do node --check "$f"; done
```

La prueba de navegador necesita Playwright con Chromium. Acepta una carpeta opcional para guardar capturas: `node pruebas/pruebas-navegador.js capturas`.

## Mantenimiento

- Las etiquetas `{{v:AÑO|fuente}}` en los textos se muestran como «⚠ Verifica: dato de AÑO» y enlazan a la fuente oficial. Revisa esos datos al menos una vez al año.
- Las empresas de la «Bolsa Escuela» y los personajes como Diego son ficticios.
