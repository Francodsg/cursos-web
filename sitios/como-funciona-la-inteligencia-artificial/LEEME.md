# Cómo funciona la inteligencia artificial

Curso web completo, **solo en español**, sobre cómo funciona la IA: desde qué es y su historia hasta cómo aprende una máquina, cómo funcionan por dentro los modelos de lenguaje, cómo se entrenan, qué son los agentes y el RAG, sus aplicaciones, riesgos, ética y futuro, y cómo usarla en la vida diaria y en un negocio como un abarrotes.

Abre `index.html` con doble clic: funciona sin servidor y sin internet.

## Contenido

| Nivel | Módulos | Lecciones | Duración |
|---|---|---|---|
| 0. Bienvenida | M0 | 3 | 1 h 05 min |
| 1. Fundamentos | M1–M3 | 25 | 15 h 25 min |
| 2. Cómo aprende una máquina | M4–M7 | 34 | 23 h 30 min |
| 3. Modelos de lenguaje e IA generativa por dentro | M8–M11 | 34 | 23 h 50 min |
| 4. La IA en acción | M12–M15 | 36 | 24 h 20 min |
| 5. Sociedad | M16–M17 | 17 | 10 h 50 min |
| 6. Práctica | M18–M20 | 24 | 16 h 55 min |
| **Total** | **21 módulos** | **173 lecciones** | **115 h 55 min** |

Cada lección tiene: pregunta inicial, objetivos, explicación, idea clave, ejemplo resuelto, «Así funciona por dentro», caso real, «En el abarrotes», mitos y errores, actividad con guía, mini-quiz de 5 preguntas y resumen.

## Funciones

- **30 laboratorios y 3 herramientas** que corren en el navegador con modelos pequeños hechos en JavaScript: reglas frente a aprendizaje, píxeles, correlación, descenso del gradiente, sobreajuste, matriz de confusión, regresión, k vecinos, árbol de decisión, k-medias, perceptrón, patio de redes neuronales, convolución, reconocedor de dígitos, tokenizador, embeddings, bigramas y temperatura, atención, generación paso a paso, mini modelo propio, evaluador humano (RLHF), difusión, ¿real o generado?, mini RAG, agente del abarrotes, inyección de instrucciones, auto autónomo, recomendador, sesgo en los datos y simulador del abarrotes; constructor de instrucciones, detector de alucinaciones y dilemas éticos.
- **9 calculadoras** con pasos: métricas, tokens y costo, memoria de un modelo, energía de un entrenamiento, punto de reorden, pronóstico con promedio móvil, margen y precio, retorno de inversión y tiempo ahorrado.
- **Quizzes**: mini-quiz por lección (865 preguntas), quiz por módulo al azar del banco del módulo (70 % para aprobar), diagnóstico inicial y examen final de 50 preguntas (75 %).
- **Certificados** por nivel y del curso, **proyecto final** con rúbrica de 5 criterios y 17 insignias.
- **Glosario** (216 términos), **personajes** (21), **línea de tiempo** (51 hitos), **30 plantillas** de instrucciones, **25 mitos** y fuentes recomendadas.
- **Buscador** con sinónimos español/inglés, tolerancia a errores de escritura y respuesta rápida del glosario (tecla `/`).
- **Progreso** guardado en el navegador (`localStorage`, clave `ia-progreso-v1`), con exportar, importar y reiniciar.
- Diseño para **celular y PC**, **modo claro y oscuro**, accesible con teclado.

## Pruebas

Desde la carpeta del sitio:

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

La última usa Playwright: revisa las 300 rutas en celular (390×844) y PC (1366×768), sin errores ni desplazamiento horizontal, y prueba tema, progreso, quizzes, buscador, laboratorios y calculadoras.

## Avisos

- Los datos de actualidad (modelos, leyes, cifras) están fechados **a 2026** y cambian rápido: verifícalos en fuentes oficiales.
- La IA no sustituye a médicos, abogados ni contadores.
- Pendiente: revisión por un especialista en IA y actualización periódica de los datos de actualidad.
