# Plan 11: curso web «Cómo funciona la inteligencia artificial»

> Documento de planificación. **Solo en español.**
> Estado: **aprobado** (sin cambios) el 28 de noviembre de 2026 y **construido**. El sitio está en `sitios/como-funciona-la-inteligencia-artificial/`.
> Nota de numeración: el plan se llamó «Plan 11»; al fusionar, `main` ya tenía los sitios 11 (importaciones) y 12 (ecosistema NVIDIA), por lo que el curso figura como **sitio 13** en `LEEME.md` y `README.md`.

---

## 0. Contexto y decisiones

| Tema | Decisión |
|---|---|
| Público | Hispanohablantes desde unos 14 años, sin saber programar; también dueños de negocios pequeños y adultos que usan chatbots. |
| Matemáticas | Aritmética, porcentajes, gráficas y promedios. Gradiente, atención y retropropagación con números pequeños a mano. |
| Código | No es requisito; pseudocódigo opcional. |
| Laboratorios | Todo corre en el navegador, sin internet ni API, con modelos pequeños en JavaScript, explicando que son versiones mínimas. |
| Datos de actualidad | Fechados «a 2026», con aviso de verificar. Se describen categorías de herramientas, no «la mejor marca». |
| Ética y seguridad | Recuadros de privacidad, verificación y ética; en salud, finanzas y leyes, «no sustituye a un profesional». |
| Negocio de ejemplo | «Abarrotes Doña Mary», presente en todo el curso y central en M19. Moneda genérica «$». |
| Terminología | Español con el inglés entre paréntesis la primera vez; el buscador reconoce ambos. |
| Texto | Texto completo en cada lección. |

## 1. Estructura general

| Nivel | Nombre | Módulos | Lecciones | Duración |
|---|---|---|---|---|
| 0 | Bienvenida | M0 | 3 | 1 h 05 min |
| 1 | Fundamentos | M1–M3 | 25 | 15 h 25 min |
| 2 | Cómo aprende una máquina | M4–M7 | 34 | 23 h 30 min |
| 3 | Modelos de lenguaje e IA generativa por dentro | M8–M11 | 34 | 23 h 50 min |
| 4 | La IA en acción | M12–M15 | 36 | 24 h 20 min |
| 5 | Sociedad | M16–M17 | 17 | 10 h 50 min |
| 6 | Práctica | M18–M20 | 24 | 16 h 55 min |
| **Total** | | **21 módulos** | **173 lecciones** | **115 h 55 min** |

### Plantilla de cada lección
Pregunta inicial · objetivos · explicación · idea clave · ejemplo resuelto · así funciona por dentro (laboratorio o detalle) · en la vida real · en el abarrotes · mitos y errores · actividad con guía · mini-quiz de 5 preguntas · resumen en 5 puntos.

### Rutas
Completa (M0–M20) · Exprés (lecciones ★, ≈ 35 h) · «Entender los chatbots» (M1, M8, M9, M10, M12) · «IA para mi negocio» (M1, M12, M13, M14, M15, M19) · «Ciudadano informado» (M1, M2, M15, M16, M17, M18) · «Técnica a fondo» (M3–M11, M13, M14) · modo libre.

## 2. Contenido por módulo

### NIVEL 0 · Bienvenida

#### M0. Bienvenida y cómo usar el curso (1 h 05 min)
**Objetivo:** Conocer el mapa del curso y las herramientas de la web, y revisar qué crees saber de la inteligencia artificial.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 0.1 ★ | Bienvenida: qué aprenderás | Mapa del curso, niveles, rutas y cómo se mide el progreso. | 15 |
| 0.2 | Cómo estudiar con esta web | Buscador, progreso, quizzes, laboratorios y modo oscuro. | 15 |
| 0.3 ★ | Mitos y miedos sobre la IA | «Piensa como humano», «sabe todo», «va a quitar todos los trabajos»: qué hay de cierto. | 20 |

- **Evaluación:** Diagnóstico de 10 preguntas sin calificación (15 min). También puedes practicar con el quiz del módulo.

### NIVEL 1 · Fundamentos: qué es la IA, su historia y los datos

#### M1. Qué es la inteligencia artificial (4 h 40 min)
**Objetivo:** Definir la IA, distinguir un programa de reglas de un modelo que aprende y reconocer los tipos y ramas de la IA.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 1.1 ★ | La IA en tu día | Celular, mapas, recomendaciones, filtros de spam y asistentes de voz. | 25 |
| 1.2 | ¿Qué es la inteligencia? | Inteligencia humana, animal y artificial; qué significa «aprender». | 30 |
| 1.3 ★ | Definición de IA | Sistemas que perciben, predicen, deciden o generan. Reglas frente a aprendizaje. | 35 |
| 1.4 ★ | IA estrecha, general y superinteligencia | Qué existe hoy y qué es todavía hipótesis. | 30 |
| 1.5 | Las grandes ramas de la IA | Aprendizaje automático, visión, lenguaje, voz, robótica, sistemas expertos y planificación. | 35 |
| 1.6 ★ | Programa tradicional frente a modelo entrenado | Recetas escritas a mano frente a patrones aprendidos de ejemplos. | 35 |
| 1.7 ★ | Qué puede y qué no puede hacer hoy | Fortalezas, límites y fallas típicas. | 35 |
| 1.8 | Vocabulario básico | Modelo, datos, entrenamiento, inferencia, parámetro y predicción. | 30 |

- **Laboratorios y herramientas:** L1 ¿Reglas o aprendizaje?.
- **Evaluación:** Quiz de 15 preguntas (25 min) sacadas al azar de un banco de 42. Se aprueba con el 70 %.

#### M2. Historia de la IA (4 h 50 min)
**Objetivo:** Ordenar los hitos de la historia de la IA y explicar por qué tuvo inviernos y regresos.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 2.1 | Sueños antiguos | Autómatas, Llull, Leibniz, Babbage y Ada Lovelace. | 30 |
| 2.2 ★ | Alan Turing y su prueba | La máquina de Turing y «¿pueden pensar las máquinas?» (1950). | 35 |
| 2.3 | Dartmouth 1956 y los primeros programas | McCarthy, Minsky, el Logic Theorist y ELIZA. | 30 |
| 2.4 ★ | El perceptrón y el primer invierno | Rosenblatt, el libro de Minsky y Papert y los recortes de fondos. | 35 |
| 2.5 | Sistemas expertos y segundo invierno | MYCIN, reglas «si… entonces» y por qué se estancaron. | 30 |
| 2.6 | Estadística, Deep Blue y el regreso | Aprendizaje automático estadístico, el ajedrez en 1997 e internet como fuente de datos. | 30 |
| 2.7 ★ | La revolución del aprendizaje profundo | ImageNet y AlexNet (2012), GPU y AlphaGo (2016). | 35 |
| 2.8 ★ | Transformers y la era de los chatbots | «Attention Is All You Need» (2017), GPT, ChatGPT (2022), multimodales y agentes (2023–2026). | 40 |

- **Evaluación:** quiz de 15 preguntas (25 min), 70 % para aprobar.

#### M3. Datos y matemáticas mínimas (5 h 55 min)
**Objetivo:** Explicar cómo todo se convierte en números para una máquina y por qué la calidad de los datos lo decide casi todo.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 3.1 ★ | Qué son los datos | Estructurados y no estructurados; filas, columnas y ejemplos. | 30 |
| 3.2 ★ | Todo se vuelve números | Texto, imágenes (píxeles RGB) y audio (ondas) como números. | 40 |
| 3.3 | Vectores y tablas | Listas de números como coordenadas de una cosa. | 35 |
| 3.4 ★ | Probabilidad básica | Probabilidad, eventos y qué tan seguro está el modelo. | 40 |
| 3.5 | Promedio, dispersión y correlación | Correlación frente a causalidad, con ejemplos. | 40 |
| 3.6 | Funciones y gráficas | Una entrada produce una salida; el modelo es una función. | 35 |
| 3.7 | La pendiente: idea de derivada | «Hacia dónde baja la colina», sin cálculo formal. | 40 |
| 3.8 ★ | Calidad y sesgo de los datos | «Basura entra, basura sale», datos faltantes y desbalance. | 35 |
| 3.9 | Recolección, etiquetado y privacidad | Quién etiqueta, consentimiento y datos personales. | 30 |

- **Laboratorios y herramientas:** L2 Una foto en números, L3 Correlación no es causalidad.
- **Evaluación:** quiz de 20 preguntas (30 min), 70 % para aprobar.

### NIVEL 2 · Cómo aprende una máquina

#### M4. Aprendizaje automático (machine learning) (6 h 30 min)
**Objetivo:** Explicar los tres tipos de aprendizaje, el ciclo de entrenamiento y cómo se mide si un modelo es bueno.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 4.1 ★ | Aprender de ejemplos | Datos, patrón y generalización. | 35 |
| 4.2 ★ | Aprendizaje supervisado | Clasificación y regresión con etiquetas. | 40 |
| 4.3 | Aprendizaje no supervisado | Grupos y patrones sin etiquetas. | 35 |
| 4.4 | Aprendizaje por refuerzo | Agente, recompensa, prueba y error. | 40 |
| 4.5 ★ | Entrenamiento, validación y prueba | Por qué se separan los datos. | 40 |
| 4.6 ★ | La función de pérdida | Medir qué tanto se equivoca el modelo. | 40 |
| 4.7 ★ | Descenso del gradiente | Bajar la colina del error paso a paso; tasa de aprendizaje. | 45 |
| 4.8 ★ | Sobreajuste y subajuste | Memorizar frente a entender; regularización. | 40 |
| 4.9 | Métricas | Exactitud, precisión, exhaustividad, matriz de confusión y falsos positivos. | 45 |

- **Laboratorios y herramientas:** L4 Descenso del gradiente, L5 Sobreajuste, L6 Matriz de confusión.
- **Calculadoras:** C1 Métricas de un clasificador.
- **Evaluación:** quiz de 20 preguntas (30 min), 70 % para aprobar.

#### M5. Algoritmos clásicos (5 h 20 min)
**Objetivo:** Entender cómo deciden los algoritmos clásicos más usados y cuándo conviene cada uno.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 5.1 ★ | Regresión lineal | La recta que mejor ajusta; predecir ventas. | 45 |
| 5.2 | Regresión logística | Probabilidad de sí o no. | 40 |
| 5.3 ★ | k vecinos más cercanos | «Dime con quién andas». | 35 |
| 5.4 ★ | Árboles de decisión | Preguntas en cadena, explicables. | 40 |
| 5.5 | Bosques aleatorios y boosting | Muchos árboles votan. | 35 |
| 5.6 | k-medias | Agrupar clientes. | 35 |
| 5.7 | Naive Bayes: el filtro de spam | Probabilidades de palabras. | 35 |
| 5.8 | Cómo elegir algoritmo | Datos, tamaño, explicabilidad y costo. | 30 |

- **Laboratorios y herramientas:** L7 Regresión lineal, L8 k vecinos más cercanos, L9 Árbol de decisión, L10 k-medias.
- **Evaluación:** quiz de 15 preguntas (25 min), 70 % para aprobar.

#### M6. Redes neuronales (6 h 20 min)
**Objetivo:** Explicar la neurona artificial, las capas y cómo aprende una red con la retropropagación.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 6.1 | La neurona biológica como inspiración | Qué se copió del cerebro y qué no. | 30 |
| 6.2 ★ | La neurona artificial | Entradas × pesos + sesgo → activación. | 40 |
| 6.3 ★ | Pesos y sesgo | Ajustar «perillas»; cálculo a mano. | 35 |
| 6.4 | Funciones de activación | Escalón, sigmoide y ReLU. | 35 |
| 6.5 ★ | Capas y redes multicapa | Entrada, ocultas, salida; el problema XOR resuelto. | 40 |
| 6.6 ★ | Propagación hacia adelante | Seguir los números capa por capa. | 40 |
| 6.7 ★ | Retropropagación | Repartir la culpa del error hacia atrás. | 50 |
| 6.8 | Entrenar una red paso a paso | Épocas, lotes y curva de aprendizaje. | 45 |
| 6.9 | Por qué funcionan | Representaciones, aproximador universal y límites. | 35 |

- **Laboratorios y herramientas:** L11 Perceptrón, L12 Patio de redes neuronales.
- **Evaluación:** quiz de 20 preguntas (30 min), 70 % para aprobar.

#### M7. Aprendizaje profundo: visión, voz y secuencias (5 h 20 min)
**Objetivo:** Explicar cómo una red «ve» imágenes, reconoce voz y procesa secuencias, y qué hardware lo hace posible.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 7.1 | Qué hace «profunda» a una red | Muchas capas y características jerárquicas. | 30 |
| 7.2 ★ | Cómo ve una computadora | Píxeles, bordes y texturas. | 35 |
| 7.3 ★ | Redes convolucionales | Filtros que recorren la imagen. | 45 |
| 7.4 | Clasificar, detectar y segmentar | Del «es un gato» al «aquí está cada gato». | 40 |
| 7.5 | Reconocimiento de voz | Del sonido al espectrograma y al texto. | 35 |
| 7.6 | Secuencias y redes recurrentes | Memoria de corto plazo y sus límites. | 40 |
| 7.7 | Transferencia de aprendizaje | Reutilizar un modelo ya entrenado. | 35 |
| 7.8 ★ | El hardware de la IA | CPU, GPU, chips especializados y centros de datos. | 35 |

- **Laboratorios y herramientas:** L13 Filtros de convolución, L14 Reconocedor de dígitos.
- **Evaluación:** Quiz de 15 preguntas (25 min). Se aprueba con el 70 %. Al aprobar todos los quizzes de M4 a M7 obtienes el certificado del Nivel 2.

### NIVEL 3 · Modelos de lenguaje e IA generativa por dentro

#### M8. El lenguaje convertido en números (5 h 30 min)
**Objetivo:** Explicar tokens, embeddings y cómo un modelo de lenguaje predice la siguiente palabra.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 8.1 | Por qué el lenguaje es difícil | Ambigüedad, contexto e ironía. | 30 |
| 8.2 ★ | Tokens y tokenización | Palabras, pedazos y por qué «cuentan» los tokens. | 40 |
| 8.3 ★ | Embeddings: palabras como puntos | El significado como posición en un mapa. | 45 |
| 8.4 | Similitud y analogías | Coseno; «rey − hombre + mujer». | 40 |
| 8.5 ★ | Un modelo de lenguaje predice la siguiente palabra | Probabilidades sobre el vocabulario. | 40 |
| 8.6 | De los n-gramas a las redes | Contar frente a aprender. | 35 |
| 8.7 ★ | Temperatura y muestreo | Creativo frente a predecible. | 40 |
| 8.8 | La ventana de contexto | Cuánto «recuerda» en una conversación. | 35 |

- **Laboratorios y herramientas:** L15 Tokenizador, L16 Mapa de embeddings, L17 Bigramas y temperatura.
- **Calculadoras:** C2 Tokens y costo.
- **Evaluación:** quiz de 15 preguntas (25 min), 70 % para aprobar.

#### M9. El transformer por dentro (6 h 40 min)
**Objetivo:** Describir la atención y el bloque transformer, y cómo se genera texto token por token.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 9.1 | El problema que resolvió | Redes recurrentes lentas y olvidadizas. | 35 |
| 9.2 ★ | La atención: idea intuitiva | ¿A qué palabras «mira» cada palabra? | 45 |
| 9.3 ★ | Consultas, claves y valores | Ejemplo numérico de 3 palabras. | 50 |
| 9.4 | Atención multicabeza | Varias miradas a la vez. | 40 |
| 9.5 | Saber el orden: posiciones | Codificación posicional. | 35 |
| 9.6 ★ | El bloque completo | Atención, red, normalización, conexiones residuales y capas apiladas. | 45 |
| 9.7 ★ | Generar texto token por token | El bucle de generación. | 40 |
| 9.8 | Escalar | Parámetros, datos, cómputo y leyes de escala. | 40 |
| 9.9 | ¿Qué pasa dentro? Interpretabilidad | Neuronas, características, circuitos y lo que aún no se sabe. | 40 |

- **Laboratorios y herramientas:** L18 Mapa de atención, L19 Arma una frase paso a paso.
- **Calculadoras:** C3 Parámetros y memoria.
- **Evaluación:** quiz de 20 preguntas (30 min), 70 % para aprobar.

#### M10. Cómo se entrena un modelo (6 h 20 min)
**Objetivo:** Explicar el ciclo completo de un modelo de lenguaje: datos, preentrenamiento, ajuste, retroalimentación humana, evaluación y despliegue.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 10.1 | Ciclo de vida de un modelo | De la idea al producto. | 30 |
| 10.2 ★ | Recolectar y limpiar datos | Filtrado, duplicados, calidad y licencias. | 40 |
| 10.3 ★ | Preentrenamiento | Predecir el siguiente token en billones de ejemplos. | 45 |
| 10.4 | Costos: cómputo, energía y agua | Centros de datos e impacto ambiental. | 35 |
| 10.5 ★ | Ajuste con instrucciones | De autocompletar a asistente. | 40 |
| 10.6 ★ | Retroalimentación humana (RLHF) | Comparar respuestas y modelo de recompensa. | 45 |
| 10.7 | Principios y alineación del comportamiento | Reglas escritas (por ejemplo, la IA constitucional), rechazos y seguridad. | 35 |
| 10.8 | Evaluación y pruebas comparativas | Benchmarks, límites y «enseñar para el examen». | 40 |
| 10.9 | Razonamiento, compresión y despliegue | Modelos que «piensan» antes de responder, cuantización y modelos pequeños. | 40 |

- **Laboratorios y herramientas:** L20 Entrena tu mini modelo, L21 Sé el evaluador humano.
- **Calculadoras:** C4 Energía de un entrenamiento.
- **Evaluación:** quiz de 20 preguntas (30 min), 70 % para aprobar.

#### M11. IA generativa: imágenes, voz, música y video (5 h 20 min)
**Objetivo:** Explicar cómo se generan imágenes, audio y video, y reconocer contenido falso o manipulado.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 11.1 | Qué es la IA generativa | Generar frente a clasificar. | 30 |
| 11.2 | Redes generativas adversarias (GAN) | Falsificador contra detective. | 35 |
| 11.3 ★ | Modelos de difusión | Añadir ruido y aprender a quitarlo. | 45 |
| 11.4 ★ | De texto a imagen | Cómo guía el texto a la imagen. | 40 |
| 11.5 | Voz sintética y música | Clonación de voz y sus riesgos. | 35 |
| 11.6 | Video | Coherencia en el tiempo. | 35 |
| 11.7 | Modelos multimodales | Ver, oír y leer a la vez. | 35 |
| 11.8 ★ | Deepfakes: cómo detectarlos | Señales, verificación y marcas de agua. | 40 |

- **Laboratorios y herramientas:** L22 Difusión paso a paso, L23 ¿Real o generado?.
- **Evaluación:** Quiz de 15 preguntas (25 min). Se aprueba con el 70 %. Al aprobar todos los quizzes de M8 a M11 obtienes el certificado del Nivel 3.

### NIVEL 4 · La IA en acción: prompts, RAG, agentes y aplicaciones

#### M12. Usar bien la IA: instrucciones (prompts) (5 h 05 min)
**Objetivo:** Escribir buenas instrucciones, verificar las respuestas y proteger tu privacidad al usar la IA.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 12.1 | Cómo hablar con un chatbot | Conversación, contexto y roles. | 30 |
| 12.2 ★ | Anatomía de una buena instrucción | Tarea, contexto, ejemplos, formato y restricciones. | 40 |
| 12.3 | Ejemplos y formato de salida | Tablas, listas y tono. | 35 |
| 12.4 | Pedir que razone paso a paso | Problemas largos y dividir tareas. | 35 |
| 12.5 ★ | Alucinaciones y cómo verificar | Por qué inventa, pedir fuentes y comprobar. | 40 |
| 12.6 ★ | Privacidad: qué nunca compartir | Datos personales, contraseñas y datos de clientes. | 30 |
| 12.7 | Elegir la herramienta adecuada | Tipos de herramientas, gratis frente a pago y criterios. | 35 |
| 12.8 | Biblioteca de plantillas | 30 plantillas de instrucciones para copiar. | 35 |

- **Laboratorios y herramientas:** H1 Constructor de instrucciones, H2 Detecta la alucinación.
- **Evaluación:** quiz de 15 preguntas (25 min), 70 % para aprobar.

#### M13. RAG y embeddings: buscar en tus propios documentos (6 h 25 min)
**Objetivo:** Explicar y armar el flujo RAG: fragmentar, convertir en vectores, buscar, dar contexto y responder con citas.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 13.1 ★ | El problema: el modelo no conoce tus documentos | Conocimiento congelado y datos privados. | 30 |
| 13.2 ★ | Buscar por palabras frente a buscar por significado | Palabras clave frente a embeddings. | 40 |
| 13.3 | Dividir documentos en fragmentos | Tamaño, traslape y títulos. | 40 |
| 13.4 | Bases de datos vectoriales | Guardar y buscar vectores cercanos. | 40 |
| 13.5 ★ | El flujo RAG completo | Pregunta → búsqueda → contexto → respuesta. | 45 |
| 13.6 | Citas y fuentes | Respuestas verificables. | 35 |
| 13.7 | Evaluar un sistema RAG | ¿Encontró lo correcto? ¿Respondió fiel? | 40 |
| 13.8 | RAG frente a ajuste fino frente a contexto largo | Cuándo usar cada uno. | 35 |
| 13.9 ★ | Laboratorio: busca en tus documentos | Pega tus textos y pregunta. | 50 |

- **Laboratorios y herramientas:** L24 Mini RAG.
- **Evaluación:** quiz de 20 preguntas (30 min), 70 % para aprobar.

#### M14. Agentes de IA (6 h 15 min)
**Objetivo:** Explicar qué es un agente, cómo usa herramientas y qué riesgos tiene, y diseñar uno simple.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 14.1 ★ | Del chatbot al agente | Responder frente a actuar. | 35 |
| 14.2 ★ | Herramientas y llamadas a funciones | Calculadora, búsqueda, correo y bases de datos. | 40 |
| 14.3 ★ | El ciclo pensar, actuar, observar | El bucle del agente. | 40 |
| 14.4 | Planificación y memoria | Dividir metas y recordar entre sesiones. | 40 |
| 14.5 | Agentes que programan y usan la computadora | Lo que ya hacen y dónde fallan. | 35 |
| 14.6 | Conectar herramientas: protocolos | MCP y otros estándares, explicados simple. | 35 |
| 14.7 | Varios agentes trabajando juntos | Roles y coordinación. | 35 |
| 14.8 ★ | Riesgos: inyección de instrucciones y permisos | Mínimo privilegio y confirmación humana. | 40 |
| 14.9 | Diseña un agente simple | Ficha de diseño: meta, herramientas y límites. | 45 |

- **Laboratorios y herramientas:** L25 Agente del abarrotes, L26 Encuentra la inyección.
- **Evaluación:** quiz de 20 preguntas (30 min), 70 % para aprobar.

#### M15. Aplicaciones: negocios, salud, autos y vida diaria (6 h 35 min)
**Objetivo:** Describir aplicaciones reales de la IA por sector, con sus beneficios, límites y riesgos.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 15.1 ★ | Negocios: atención y ventas | Chatbots, recomendaciones y pronósticos. | 40 |
| 15.2 | Marketing y contenido | Textos, imágenes y segmentación. | 35 |
| 15.3 | Finanzas: fraude y crédito | Detección de anomalías y sesgos en el crédito. | 35 |
| 15.4 ★ | Salud: diagnóstico por imágenes | Radiografías, retina y apoyo al médico. | 40 |
| 15.5 | Medicamentos y proteínas | AlphaFold y el descubrimiento de fármacos. | 35 |
| 15.6 ★ | Autos autónomos: los niveles | Niveles 0 a 5 y dónde estamos. | 40 |
| 15.7 | Cómo «ve» un auto | Cámaras, radar, lidar y fusión de sensores. | 40 |
| 15.8 | Educación | Tutores y riesgos de copiar. | 30 |
| 15.9 ★ | Tu celular y tu casa | Recomendaciones, asistentes, fotos y traductores. | 35 |
| 15.10 | Ciencia, clima y campo | Pronóstico del tiempo y agricultura de precisión. | 35 |

- **Laboratorios y herramientas:** L27 El auto que ve, L28 Recomendador de productos.
- **Evaluación:** Quiz de 20 preguntas (30 min). Se aprueba con el 70 %. Al aprobar todos los quizzes de M12 a M15 obtienes el certificado del Nivel 4.

### NIVEL 5 · Sociedad: riesgos, ética y futuro

#### M16. Riesgos y ética (6 h 30 min)
**Objetivo:** Identificar los principales riesgos de la IA y argumentar posturas éticas con evidencia.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 16.1 | Por qué hablar de ética | Poder, escala y consecuencias. | 30 |
| 16.2 ★ | Sesgos y discriminación | Casos reales documentados. | 40 |
| 16.3 ★ | Privacidad y vigilancia | Reconocimiento facial y datos. | 35 |
| 16.4 ★ | Desinformación | Contenido falso a escala. | 35 |
| 16.5 | Derechos de autor | Datos de entrenamiento y obras generadas. | 35 |
| 16.6 ★ | Empleo | Automatizar tareas frente a puestos; evidencia. | 40 |
| 16.7 | Seguridad y mal uso | Estafas, ciberataques y armas. | 35 |
| 16.8 | Transparencia y explicabilidad | «Caja negra» y derecho a explicación. | 35 |
| 16.9 | Alineación y riesgos de largo plazo | Las posturas del debate, presentadas con equilibrio. | 40 |
| 16.10 | Leyes y regulación | Ley de IA de la UE e iniciativas en América Latina. | 35 |

- **Laboratorios y herramientas:** L29 Sesgo en los datos, H3 Dilemas: ¿qué harías?.
- **Evaluación:** quiz de 20 preguntas (30 min), 70 % para aprobar.

#### M17. El futuro de la IA (4 h 20 min)
**Objetivo:** Distinguir tendencias probables de especulación y preparar un plan personal de aprendizaje.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 17.1 ★ | Tendencias actuales (a 2026) | Hacia dónde se mueve la IA. | 35 |
| 17.2 | IA general: el debate | Qué es, cuándo podría llegar y por qué no hay acuerdo. | 40 |
| 17.3 | Robots e IA física | Cuando la IA sale de la pantalla. | 35 |
| 17.4 ★ | Trabajos y habilidades del futuro | Qué aprender para trabajar con la IA. | 35 |
| 17.5 | Aprender y enseñar con IA | La IA en el estudio, la casa y la escuela. | 30 |
| 17.6 | Escenarios 2030–2040 | Futuros posibles, no profecías. | 35 |
| 17.7 ★ | Cómo mantenerte actualizado sin caer en el «hype» | Fuentes, hábitos y filtros. | 25 |

- **Evaluación:** Quiz de 15 preguntas (25 min). Se aprueba con el 70 %. Al aprobar los quizzes de M16 y M17 obtienes el certificado del Nivel 5.

### NIVEL 6 · Práctica: tu vida, tu negocio y el proyecto final

#### M18. La IA en tu día a día (4 h 45 min)
**Objetivo:** Usar la IA con seguridad para tareas personales: organizar, escribir, aprender, cuidar tu dinero y tu salud con precaución, y protegerte de estafas.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 18.1 ★ | Organizar tu semana | Agenda, listas y planes realistas. | 30 |
| 18.2 ★ | Escribir y corregir mensajes y documentos | Cartas, correos, quejas y trámites. | 35 |
| 18.3 ★ | Aprender cualquier tema con un tutor de IA | Explicaciones a tu medida. | 35 |
| 18.4 | Salud y dinero personal: usos con precaución | Entender, no decidir por ti. | 35 |
| 18.5 | Fotos, voz y traducción | Herramientas prácticas del celular. | 30 |
| 18.6 ★ | Estafas con IA: voces clonadas y mensajes falsos | Protegerte a ti y a tu familia. | 35 |
| 18.7 | Niños, adolescentes y adultos mayores | Acompañar a quienes más lo necesitan. | 30 |
| 18.8 | Tu kit personal de IA | Herramientas, plantillas y reglas propias. | 30 |

- **Calculadoras:** C9 Tiempo ahorrado.
- **Evaluación:** quiz de 15 preguntas (25 min), 70 % para aprobar.

#### M19. IA en un negocio: el caso del abarrotes (7 h 05 min)
**Objetivo:** Diagnosticar un negocio pequeño y aplicar la IA a inventario, ventas, atención, precios y cobranza con un plan de costos.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 19.1 ★ | Diagnóstico: ¿dónde duele el negocio? | Tiempo perdido, faltantes y mermas. | 35 |
| 19.2 ★ | Inventario y pedidos | Hoja de cálculo más IA; punto de reorden. | 45 |
| 19.3 ★ | Pronóstico de ventas simple | Promedio móvil, días de la semana y quincenas. | 45 |
| 19.4 | Precios y márgenes | Margen, competencia y redondeo. | 40 |
| 19.5 ★ | WhatsApp y atención al cliente | Respuestas, pedidos y catálogo. | 40 |
| 19.6 | Promociones y redes sociales | Textos e imágenes con IA. | 35 |
| 19.7 | Fiado y cobranza respetuosa | Registro y recordatorios. | 35 |
| 19.8 | Proveedores y compras | Comparar, negociar y redactar. | 35 |
| 19.9 | Un asistente con los datos del negocio (RAG) | Manual, precios y políticas. | 45 |
| 19.10 ★ | Plan de implementación y costos | Por fases, presupuesto y qué medir. | 40 |

- **Laboratorios y herramientas:** L30 Simulador del abarrotes, L24 Mini RAG.
- **Calculadoras:** C5 Punto de reorden, C6 Pronóstico con promedio móvil, C7 Margen y precio, C8 Retorno de inversión de la IA.
- **Evaluación:** quiz de 20 preguntas (30 min), 70 % para aprobar.

#### M20. Proyecto final (5 h 05 min)
**Objetivo:** Aplicar todo el curso en un proyecto evaluado con rúbrica y cerrar con el examen final.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 20.1 | Elegir tu proyecto | Proyecto A (asistente para un abarrotes) o B (clasificador). | 25 |
| 20.2 | Planear: objetivo, datos y medición | Antes de construir, definir el éxito. | 30 |
| 20.3 ★ | Proyecto A: asistente de IA para un abarrotes | Instrucciones, RAG con su manual, agente con permisos y plan de costos. | 60 |
| 20.4 ★ | Proyecto B: entrenar y evaluar un clasificador | Datos, entrenamiento, métricas y sesgos en el laboratorio. | 60 |
| 20.5 | Evaluar y mejorar | Revisar con la rúbrica e iterar. | 40 |
| 20.6 | Presentar tu proyecto | Comunicar resultados con honestidad. | 30 |

- **Laboratorios y herramientas:** L24 Mini RAG, L25 Agente del abarrotes, L9 Árbol de decisión, L12 Patio de redes neuronales.
- **Calculadoras:** C1 Métricas de un clasificador, C8 Retorno de inversión de la IA.
- **Evaluación:** Examen final de 50 preguntas de todo el curso (60 min, se aprueba con 75 %) y autoevaluación del proyecto con una rúbrica de 5 criterios y 4 niveles. También puedes practicar con el quiz de 15 preguntas de este módulo.

## 3. Laboratorios, herramientas, calculadoras y extras
- **Laboratorios L1–L30** y **herramientas H1–H3** en `js/lab-*.js` (modelos en JavaScript, sin internet).
- **Calculadoras C1–C9** en `js/calculadoras.js`, con pasos e interpretación.
- **Extras:** glosario (216 términos), personajes (21), línea de tiempo (51 hitos), 30 plantillas, 25 mitos, fuentes recomendadas, diagnóstico (10 preguntas), examen final (50 preguntas, 75 %), rúbrica del proyecto (5 criterios × 4 niveles), certificados por nivel y del curso, 17 insignias.

## 4. Funciones de la web
- HTML, CSS y JavaScript sin frameworks ni CDN; rutas con `#`; datos en `.js`.
- **Buscador:** índice en memoria, sin acentos, sinónimos español/inglés, tolerancia a un error (incluye letras intercambiadas), puntuación por campo, filtros y respuesta rápida del glosario; tecla `/`.
- **Progreso:** `localStorage` clave `ia-progreso-v1`, modo en memoria si se bloquea, completar al terminar el mini-quiz, panel con insignias y días de estudio, exportar/importar/reiniciar.
- **Quizzes:** opción múltiple, verdadero/falso, ordenar y emparejar; retroalimentación y enlace a la lección.
- **Diseño:** móvil primero (cortes 600/960 px), barra inferior, objetivos ≥ 44 px, modo claro/oscuro sin destello, impresión de certificados, accesibilidad.

## 5. Estructura de archivos
```
sitios/como-funciona-la-inteligencia-artificial/
├── index.html · estilos.css · LEEME.md · icono.svg
├── js/ app.js · progreso.js · buscador.js · quizzes.js · calculadoras.js
│       lab-aprendizaje.js · lab-redes.js · lab-lenguaje.js · lab-aplicaciones.js
├── datos/ interfaz.js · curso.js · modulo-00.js … modulo-20.js
│          glosario.js · personajes.js · linea-tiempo.js · plantillas.js · mitos.js · examen-final.js
└── pruebas/ cargar.js · pruebas-datos.js · pruebas-calculos.js · revisar-idioma.js · pruebas-navegador.js
```

## 6. Pruebas
1. `node pruebas/pruebas-datos.js`: 21 módulos, 173 lecciones, 6 955 min, 5 preguntas por mini-quiz, bancos suficientes, enlaces internos, extras y buscador.
2. `node pruebas/pruebas-calculos.js`: calculadoras y modelos de los laboratorios con casos de control.
3. `node pruebas/revisar-idioma.js`: sin textos en inglés fuera de nombres y títulos permitidos.
4. `node pruebas/pruebas-navegador.js`: 300 rutas en celular y PC sin errores ni desbordes; tema, progreso, quizzes, buscador, laboratorios, calculadoras, exportar/importar.

## 7. Fases (cumplidas)
1. Base de la web y M0. 2. Nivel 1. 3. Nivel 2 y L1–L14. 4. Nivel 3 y L15–L23. 5. Nivel 4 y L24–L28. 6. Niveles 5 y 6, L29–L30, calculadoras, examen, certificados y extras. 7. Pruebas, `LEEME.md`, `README.md` y este plan. 8. Rama `inteligencia-artificial`, pull request y fusión a `main`.
