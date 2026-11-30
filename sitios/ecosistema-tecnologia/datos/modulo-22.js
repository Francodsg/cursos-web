registrarModulo({
  id: 22, nivel: 5, quizMin: 25,
  titulo: "IA en la GPU y tecnologías RTX",
  desc: "La inteligencia artificial corre en las GPU, y las GPU usan inteligencia artificial para dibujar. Aquí entiendes las redes neuronales, la diferencia entre entrenar e inferir, cómo funcionan los modelos de lenguaje en las GPU, DLSS, Reflex, la competencia de AMD e Intel, y cómo usar IA en tu propia PC.",
  objetivos: ["Explicar cómo funciona una red neuronal sencilla.", "Comparar el costo de entrenar y de inferir.", "Describir qué necesitan los modelos de lenguaje grandes en memoria y cómputo.", "Explicar DLSS, la generación de fotogramas, Reflex y sus alternativas.", "Calcular si un modelo de IA cabe en una tarjeta para ejecutarlo localmente."],
  actividad: { min: 45, titulo: "Calculadora de VRAM para modelos de IA", herramienta: "vram-ia",
    texto: "Con la primera parte de la herramienta «VRAM para IA y mapa del ecosistema», calcula la memoria necesaria para cinco modelos y decide en qué tarjetas cabría cada uno.",
    pasos: ["Modelo de 3 mil millones de parámetros en FP16.", "Modelo de 8 mil millones en FP16 y en INT4.", "Modelo de 14 mil millones en INT8.", "Modelo de 32 mil millones en INT4.", "Modelo de 70 mil millones en INT4 y en FP8.", "Escribe qué tarjeta de consumo recomendarías para cada uno."],
    solucion: "Con 20 % de extra: 3 mil millones FP16 → 6 GB → 7,2 GB (cabe en 8 GB). 8 mil millones FP16 → 16 → 19,2 GB (24 GB o más); en INT4 → 4 → 4,8 GB (cabe en 8 GB). 14 mil millones INT8 → 14 → 16,8 GB (24 GB). 32 mil millones INT4 → 16 → 19,2 GB (24 GB o la RTX 5090 de 32 GB). 70 mil millones INT4 → 35 → 42 GB (no cabe en una tarjeta de consumo: dos de 24 GB o una profesional de 48 GB o más); FP8 → 70 → 84 GB (centro de datos o varias GPU)." },
  lecciones: [
["22.1", "Redes neuronales en una lección", 50, true, `
? ¿Cómo «aprende» un programa a reconocer un gato si nadie le explica qué es un gato?
> Describir la estructura de una red neuronal: neuronas, capas, pesos y activación.
> Explicar el entrenamiento con error y retropropagación.
> Relacionar las redes neuronales con la multiplicación de matrices y las GPU.
## Una neurona artificial
Una **neurona artificial** es una operación matemática muy simple:
- recibe varios números de entrada;
- multiplica cada uno por un **peso** (que indica su importancia);
- suma todo y añade un número llamado **sesgo**;
- aplica una **función de activación** (por ejemplo, «si es negativo, conviértelo en 0»), que permite a la red aprender relaciones no lineales.
Ejemplo: para decidir si conviene llevar paraguas, las entradas pueden ser «nubes», «humedad» y «pronóstico»; los pesos dicen cuánto importa cada una.
## Capas
Una **red neuronal** conecta miles o millones de neuronas en **capas**: una capa de entrada (por ejemplo, los píxeles de una foto), varias capas ocultas y una capa de salida (por ejemplo, «gato: 92 %»). Cuantas más capas, más «profunda» es la red: de ahí el nombre **aprendizaje profundo**. Cada capa aprende patrones más complejos: las primeras detectan bordes, las siguientes formas, después orejas o bigotes, y al final «gato».
Calcular una capa completa equivale a **multiplicar una matriz** (las entradas) por otra (los pesos): exactamente lo que hacen rapidísimo los Tensor Cores (lección 8.3).
## Aprender: ajustar los pesos
Al principio los pesos son aleatorios y la red se equivoca. El **entrenamiento** consiste en:
- mostrarle un ejemplo con su respuesta correcta;
- medir cuánto se equivocó con una **función de pérdida**;
- calcular, con la **retropropagación** (*backpropagation*), cuánto contribuyó cada peso al error;
- ajustar cada peso un poquito en la dirección que reduce el error (**descenso del gradiente**).
Repetido millones o miles de millones de veces, la red aprende. Ese proceso requiere enormes cantidades de cálculo: por eso las GPU son esenciales.
## Tipos de redes
- **Redes convolucionales** (CNN): muy buenas con imágenes (AlexNet, 2012).
- **Redes recurrentes**: procesaban secuencias, como texto o audio, una pieza a la vez.
- **Transformers** (2017): usan un mecanismo de **atención** que mira todas las partes de una secuencia a la vez. Son la base de los modelos de lenguaje como los que usan los chatbots, y también de modelos de imágenes y video. Se popularizaron con el artículo de Google titulado en español «La atención es todo lo que necesitas».
- **Modelos de difusión:** generan imágenes quitando «ruido» paso a paso.
## Parámetros
Los **parámetros** son todos los pesos y sesgos de la red. AlexNet tenía unos 60 millones; los modelos de lenguaje actuales, miles de millones o más. Más parámetros permiten aprender más, pero exigen más memoria y cálculo (lecciones 7.5 y 22.3).
! Red neuronal | Conjunto de neuronas artificiales organizadas en capas; cada neurona multiplica sus entradas por pesos, suma y aplica una activación. Se entrena ajustando los pesos con retropropagación para reducir el error. Su cálculo es, sobre todo, multiplicación de matrices: ideal para GPU.
@ En la «RTX Ejemplo», la red de DLSS tiene millones de parámetros. Cada fotograma, los Tensor Cores multiplican matrices para decidir cómo reconstruir la imagen en mayor resolución.
# «La atención es todo lo que necesitas» | En junio de 2017, ocho investigadores de Google publicaron el artículo que presentó la arquitectura Transformer, basada en el mecanismo de atención. Se convirtió en la base de los modelos de lenguaje grandes, incluida la familia GPT de OpenAI. | Vaswani y otros, artículo presentado en la conferencia NeurIPS (2017); título original en inglés.
% Tipos de redes neuronales | 2025 | Literatura de aprendizaje profundo
| Tipo | Bueno para | Ejemplo |
| Convolucional (CNN) | Imágenes | AlexNet (2012), ResNet |
| Recurrente | Secuencias (antes de 2017) | Traducción automática antigua |
| Transformer | Texto, imágenes, audio, video | Modelos de lenguaje (GPT, Llama, Gemini, Claude) |
| Difusión | Generar imágenes | Stable Diffusion |
~ «Una red neuronal entiende como una persona.» Encuentra patrones estadísticos en los datos.
~ «Más capas siempre es mejor.» Más capas necesitan más datos y cálculo, y pueden sobreajustarse.
~ «Los pesos los programa una persona.» Se aprenden automáticamente con el entrenamiento.
* Una neurona tiene tres entradas (2, 1, 3), pesos (0,5; −1; 0,2) y sesgo 0,1. Calcula la suma y aplica la activación «si es negativo, 0». | Suma: 2 × 0,5 + 1 × (−1) + 3 × 0,2 + 0,1 = 1 − 1 + 0,6 + 0,1 = 0,7. Como es positivo, la salida es 0,7.
N: Una neurona tiene entradas (1, 2), pesos (3, 0,5) y sesgo 1. ¿Cuál es la suma antes de la activación? | 5 | 0 | | 1 × 3 + 2 × 0,5 + 1 = 5.
Q: ¿Qué hace la retropropagación? | Copia datos | *Calcula cuánto contribuyó cada peso al error para ajustarlo | Dibuja la red | Comprime imágenes | Es la base del entrenamiento.
VF: Calcular una capa de una red neuronal equivale principalmente a multiplicar matrices. | V | Por eso los Tensor Cores la aceleran.
Q: ¿Qué arquitectura es la base de los modelos de lenguaje actuales? | Convolucional | Recurrente | *Transformer | Difusión | Se presentó en 2017.
Q: ¿Qué son los parámetros de una red? | Sus entradas | *Todos sus pesos y sesgos | Su número de capas | Su velocidad | Se aprenden con el entrenamiento.
= Una neurona multiplica entradas por pesos, suma y aplica una activación.
= Las redes tienen capas; las profundas aprenden patrones complejos.
= Se entrenan con pérdida, retropropagación y descenso del gradiente.
= Los Transformers son la base de los modelos de lenguaje.
= Su cálculo es multiplicación de matrices: ideal para GPU.
& red neuronal, neurona artificial, peso, retropropagación, descenso del gradiente, Transformer, atención, parámetro
`],
["22.2", "Entrenamiento frente a inferencia", 45, true, `
? ¿Qué gasta más energía en total: entrenar un modelo de IA o que millones de personas lo usen todos los días?
> Comparar el entrenamiento y la inferencia en costo, hardware y frecuencia.
> Explicar qué se necesita para entrenar un modelo grande.
> Describir por qué la inferencia crece tanto.
## Dos fases distintas
- **Entrenamiento:** se ajustan los pesos con enormes cantidades de datos (lección 22.1). Se hace **pocas veces** por modelo, pero cada vez es gigantesco: miles o decenas de miles de GPU trabajando juntas durante semanas o meses.
- **Inferencia:** se usa el modelo ya entrenado para responder: clasificar, traducir, generar texto o imágenes. Cada consulta es **pequeña**, pero ocurre **millones o miles de millones de veces**.
## Lo que pide el entrenamiento
- **Muchísimo cálculo:** los modelos de frontera se entrenan con del orden de 10²⁵ operaciones o más.
- **Memoria:** además de los pesos, hay que guardar gradientes y estados del optimizador (lección 7.5), por eso se reparten entre muchas GPU.
- **Comunicación rápida:** las GPU intercambian datos en cada paso (NVLink, InfiniBand; lección 8.6).
- **Formatos:** BF16 y FP8, con algunas partes en FP32.
- **Confiabilidad:** en un clúster de decenas de miles de GPU, algún componente falla casi cada día; el software debe guardar avances (*checkpoints*) y continuar.
## Lo que pide la inferencia
- **Baja latencia:** que la respuesta empiece rápido.
- **Mucho volumen:** atender a millones de usuarios al mismo tiempo de forma económica.
- **Memoria y ancho de banda:** para generar cada palabra hay que leer los pesos del modelo (lección 7.4); por eso la HBM y la capacidad de memoria importan tanto.
- **Formatos más pequeños:** FP8, FP4 e INT8 abaratan cada respuesta.
- **Hardware variado:** GPU de centros de datos, GPU más baratas, chips propios (TPU, Inferentia), y también celulares y PC.
## Por qué la inferencia crece tanto
- Cada vez más personas y empresas usan IA a diario.
- Los modelos de **razonamiento** (desde 2024) «piensan» generando muchos pasos intermedios antes de responder, lo que multiplica el cálculo de cada consulta.
- Los **agentes** de IA hacen muchas consultas encadenadas para completar una tarea.
- La IA se integra en buscadores, oficinas, programación, video e imágenes.
Jensen Huang ha dicho que la inferencia será un negocio mucho más grande que el entrenamiento, y NVIDIA diseñó Blackwell y Rubin con fuerte énfasis en inferencia (por ejemplo, el formato FP4). Muchos competidores apuestan por chips especializados en inferencia, donde el foso de CUDA es más pequeño.
! Entrenamiento e inferencia | Entrenar es ajustar los pesos con enormes datos, en clústeres de miles de GPU durante semanas: muy caro pero poco frecuente. Inferir es usar el modelo para responder: barato por consulta pero repetido miles de millones de veces. La inferencia crece con más usuarios, modelos de razonamiento y agentes.
@ Una empresa entrena su modelo una vez en un clúster de 2.000 GPU durante un mes. Después, millones de estudiantes lo usan todos los días desde sus celulares y sus «RTX Ejemplo»: en un año, la inferencia consume más cálculo que el entrenamiento.
# Clústeres de entrenamiento | Meta informó en 2024 que entrenó su modelo Llama 3.1 de 405 mil millones de parámetros con más de 16.000 GPU H100, y describió clústeres de unas 24.000 GPU. En 2024 xAI anunció un clúster llamado Colossus con 100.000 GPU H100 en Memphis (EE. UU.), luego ampliado. | Publicaciones técnicas de Meta (julio de 2024) y anuncios de xAI (2024).
% Entrenamiento frente a inferencia | 2025 | Resumen general de la industria
| Aspecto | Entrenamiento | Inferencia |
| Frecuencia | Pocas veces por modelo | Millones o miles de millones de veces al día |
| Hardware | Clústeres de miles de GPU con NVLink e InfiniBand | GPU de centros de datos, chips propios, PC y celulares |
| Formatos | BF16, FP8 (con partes en FP32) | FP8, FP4, INT8 |
| Prioridad | Cálculo total y comunicación | Latencia, volumen y costo por respuesta |
~ «El entrenamiento es lo único caro.» A gran escala, la inferencia puede costar más en total.
~ «Para inferir siempre se necesitan GPU de centro de datos.» Modelos pequeños corren en PC y celulares.
~ «Los modelos aprenden mientras los usas.» Normalmente los pesos no cambian durante la inferencia.
* Supón que entrenar un modelo cuesta 50 millones de dólares y que cada consulta cuesta 0,002 dólares. ¿Cuántas consultas igualan el costo del entrenamiento? Si hay 100 millones de consultas al día, ¿en cuántos días se iguala? | 50.000.000 ÷ 0,002 = 25.000 millones de consultas. A 100 millones diarias: 250 días. En menos de un año, la inferencia cuesta lo mismo que el entrenamiento.
Q: ¿Qué es la inferencia? | Ajustar los pesos | *Usar el modelo ya entrenado para responder | Comprar GPU | Limpiar los datos | Es barata por consulta, pero masiva.
Q: ¿Por qué un clúster de entrenamiento necesita guardar avances (checkpoints)? | Para presumir | *Porque con miles de GPU algún componente falla con frecuencia | Para ahorrar memoria | Por ley | Así se puede continuar sin empezar de cero.
VF: Los modelos de razonamiento aumentan el cálculo de cada consulta al generar muchos pasos intermedios. | V | Por eso crece la demanda de inferencia.
N: Si entrenar cuesta 10 millones de dólares y cada consulta 0,001 dólares, ¿cuántos miles de millones de consultas igualan ese costo? | 10 | 1 | miles de millones | 10.000.000 ÷ 0,001 = 10.000 millones.
Q: ¿Qué formato numérico impulsó Blackwell especialmente para la inferencia? | FP64 | FP32 | *FP4 | INT32 | Abarata cada respuesta.
= Entrenar es caro y poco frecuente; inferir es barato por consulta y masivo.
= El entrenamiento necesita cálculo, memoria, comunicación y confiabilidad.
= La inferencia necesita baja latencia, volumen y ancho de banda de memoria.
= Los modelos de razonamiento y los agentes multiplican la inferencia.
= La inferencia es un campo de fuerte competencia para NVIDIA.
& entrenamiento, inferencia, checkpoint, clúster, latencia, modelo de razonamiento, agente de IA
`],
["22.3", "Modelos de lenguaje grandes y GPU: memoria, tokens y clústeres", 50, true, `
? Cuando un chatbot te responde palabra por palabra, ¿qué está haciendo la GPU en cada paso?
> Explicar qué son los tokens y cómo genera texto un modelo de lenguaje.
> Calcular la memoria que necesita un modelo y su caché de contexto.
> Describir cómo se reparte un modelo entre varias GPU.
## Tokens
Un **modelo de lenguaje grande** (LLM) no lee letras ni palabras completas, sino **tokens**: pedazos de texto (una palabra corta, parte de una palabra o un signo). En promedio, en español, un token equivale a unas 0,6–0,8 palabras. Un modelo **genera** texto así:
- lee la pregunta (todos sus tokens a la vez: la fase de **prellenado**);
- calcula qué token es más probable que siga;
- lo añade y repite, **un token a la vez** (fase de **decodificación**), hasta terminar.
## Qué hace la GPU en cada token
Para producir cada token, el modelo hace pasar los datos por todas sus capas, lo que implica **leer prácticamente todos sus pesos** de la memoria. Por eso:
- la velocidad de generación depende mucho del **ancho de banda** de la memoria (lección 7.4);
- con muchos usuarios a la vez, la GPU agrupa sus peticiones (*batching*) para reutilizar cada lectura de pesos y aprovechar mejor el cálculo.
## La memoria: pesos y caché KV
- **Pesos:** parámetros × bytes por parámetro. Un modelo de 70 mil millones en FP8 ocupa unos 70 GB.
- **Caché KV:** para no recalcular todo en cada token, el modelo guarda resultados intermedios de cada token anterior (claves y valores de la atención). Esta caché **crece con la longitud del contexto** y con el número de usuarios. Con contextos largos (cientos de miles de tokens) puede ocupar tanto como los pesos.
Por eso NVIDIA y AMD compiten por poner **más HBM** en cada GPU (141, 192, 288 GB…).
## Cuando no cabe en una GPU
Los modelos grandes se reparten:
- **Paralelismo de tensores:** cada capa se divide entre varias GPU que calculan su parte a la vez; exige comunicación muy rápida (NVLink).
- **Paralelismo de etapas:** cada GPU tiene un grupo de capas, como una línea de producción.
- **Paralelismo de expertos:** en modelos de **mezcla de expertos** (MoE), cada token solo usa algunos «expertos» del modelo; los expertos se reparten entre GPU.
- **Paralelismo de datos:** en entrenamiento, cada grupo de GPU procesa datos distintos con una copia del modelo.
Sistemas como el **GB200 NVL72** permiten que 72 GPU con unos 13,5 TB de HBM sirvan modelos de billones de parámetros casi como si fueran una sola GPU.
## Velocidad y costo
Dos medidas importantes para los usuarios y las empresas:
- **Tiempo hasta el primer token:** cuánto tarda en empezar la respuesta.
- **Tokens por segundo:** qué tan rápido sale el texto.
Para la empresa, lo clave es el **costo por millón de tokens**: cuántos tokens produce cada GPU por hora y por watt. Cada generación de GPU, cada formato más pequeño y cada mejora de software (como TensorRT-LLM o vLLM) baja ese costo.
! Tokens y caché KV | Un modelo de lenguaje genera texto un token a la vez, leyendo casi todos sus pesos para cada uno, por lo que depende del ancho de banda de la memoria. Además de los pesos, guarda una caché KV que crece con el contexto. Los modelos grandes se reparten entre GPU con paralelismo de tensores, etapas, expertos y datos.
@ Un estudiante ejecuta en su «RTX Ejemplo» (16 GB, 896 GB/s) un modelo de 8 mil millones en INT4 (unos 4 GB): como máximo teórico podría generar unos 200 tokens por segundo (896 ÷ 4,5), y en la práctica obtiene unos 70–100.
# Modelos de mezcla de expertos | Varios modelos abiertos recientes usan la arquitectura de mezcla de expertos (MoE): por ejemplo, Mixtral 8x7B de Mistral (diciembre de 2023) y DeepSeek-V3 (diciembre de 2024), con 671 mil millones de parámetros totales pero unos 37 mil millones activos por token, lo que reduce el cálculo por token. | Publicaciones técnicas de Mistral AI (2023) y DeepSeek (2024).
% Memoria aproximada de los pesos de un modelo | Cálculo propio | Parámetros × bytes por parámetro (sin caché KV)
| Modelo | FP16 | FP8 / INT8 | INT4 |
| 8 mil millones | 16 GB | 8 GB | 4 GB |
| 70 mil millones | 140 GB | 70 GB | 35 GB |
| 405 mil millones | 810 GB | 405 GB | 203 GB |
~ «El modelo lee palabras completas.» Lee tokens, que pueden ser partes de palabras.
~ «Solo los pesos ocupan memoria.» La caché KV puede ocupar tanto como los pesos con contextos largos.
~ «Más parámetros siempre significan respuestas más lentas.» Con mezcla de expertos solo se usa una parte por token.
* Un modelo de 70 mil millones en FP8 (70 GB) corre en una GPU con 4,8 TB/s. ¿Cuántos tokens por segundo podría generar como máximo para un usuario (ancho de banda ÷ tamaño de los pesos)? | 4.800 GB/s ÷ 70 GB ≈ 69 tokens por segundo como máximo teórico para un usuario; con muchos usuarios agrupados, la GPU produce muchos más tokens en total.
N: Un modelo ocupa 8 GB y la GPU tiene 800 GB/s de ancho de banda. ¿Cuántos tokens por segundo podría generar como máximo teórico para un usuario? | 100 | 1 | tokens/s | 800 ÷ 8 = 100.
Q: ¿Qué es un token? | Una moneda | *Un pedazo de texto (palabra, parte de palabra o signo) que procesa el modelo | Una GPU | Un tipo de memoria | Un modelo genera un token a la vez.
VF: La caché KV crece con la longitud del contexto y el número de usuarios. | V | Puede ocupar tanto como los pesos.
Q: ¿Por qué la velocidad de generación depende tanto del ancho de banda? | Porque los tokens son grandes | *Porque para cada token hay que leer casi todos los pesos del modelo | Porque la GPU no calcula | Porque usa el disco | La tarea está limitada por la memoria.
Q: ¿Qué es un modelo de mezcla de expertos (MoE)? | Un modelo hecho por expertos | *Un modelo donde cada token solo usa algunos «expertos» del total | Un grupo de GPU | Un tipo de memoria | Reduce el cálculo por token.
= Los modelos de lenguaje procesan y generan tokens, uno a la vez.
= Cada token exige leer casi todos los pesos: manda el ancho de banda.
= La memoria incluye pesos y caché KV.
= Los modelos grandes se reparten con paralelismo de tensores, etapas, expertos y datos.
= Lo clave para las empresas es el costo por millón de tokens.
& token, modelo de lenguaje, caché KV, prellenado, decodificación, mezcla de expertos, paralelismo de tensores, batching
`],
["22.4", "DLSS: superresolución y generación de fotogramas", 45, true, `
? ¿Cómo puede un juego verse en 4K si la tarjeta solo dibujó una imagen mucho más pequeña?
> Explicar qué es la superresolución con IA y cómo evolucionó DLSS.
> Describir la generación de fotogramas y la generación múltiple.
> Valorar las ventajas y desventajas de estas técnicas.
## La idea
Dibujar cada píxel en 4K con trazado de rayos es carísimo (lección 1.5). **DLSS** (*Deep Learning Super Sampling*) propone otra cosa: dibujar el juego a una **resolución menor** (por ejemplo, 1080p o 1440p) y usar una **red neuronal** que corre en los Tensor Cores para **reconstruir** una imagen de mayor resolución, usando información de los fotogramas anteriores y de cómo se movió cada píxel (vectores de movimiento). El resultado puede verse muy parecido, o incluso mejor que la resolución nativa con algunos métodos de suavizado, con muchos más FPS.
## La evolución
- **DLSS 1** (febrero de 2019, RTX 20): resultados irregulares; necesitaba entrenar la red para cada juego.
- **DLSS 2** (marzo de 2020): una red general que usa datos de varios fotogramas (técnica temporal); gran mejora de calidad. Modos **Calidad, Equilibrado, Rendimiento y Ultra rendimiento**, según cuánto se reduce la resolución interna.
- **DLSS 3** (octubre de 2022, RTX 40): añadió la **generación de fotogramas**: entre dos fotogramas dibujados, la IA crea uno intermedio. Usa el acelerador de flujo óptico de Ada.
- **DLSS 3.5** (2023): **reconstrucción de rayos**, una red que reemplaza a los quitarruido tradicionales del trazado de rayos y mejora la calidad de reflejos e iluminación.
- **DLSS 4** (enero de 2025, RTX 50): nuevos modelos basados en **Transformers** para la superresolución (también disponibles en tarjetas RTX anteriores) y **generación múltiple de fotogramas**: hasta **3 fotogramas generados** por cada uno dibujado, solo en las RTX 50.
## Las ventajas
- Muchos más FPS, sobre todo con trazado de rayos o en resoluciones altas.
- Menos consumo para el mismo FPS.
- Permite que tarjetas de gama media usen trazado de rayos o 4K.
- Cientos de juegos lo soportan, y la NVIDIA App permite actualizar el modelo en muchos de ellos (DLSS Override).
## Las limitaciones
- **Artefactos:** a veces aparecen imágenes borrosas, rastros en objetos en movimiento o detalles inventados.
- **Latencia de la generación de fotogramas:** los fotogramas generados se ven más fluidos, pero el juego **no responde más rápido** a tus acciones, porque el juego sigue calculando al ritmo de los fotogramas reales; incluso se añade un poco de retraso. Por eso se combina con **Reflex** (lección 22.5). Funciona mejor cuando los FPS base ya son razonables (por ejemplo, 50–60 o más).
- **Comparaciones engañosas:** comparar FPS con generación de fotogramas contra FPS nativos de otra tarjeta no es justo (lección 18.3).
- Solo funciona en tarjetas **RTX** de NVIDIA (las versiones más nuevas, en las series más recientes).
! DLSS | Tecnología de NVIDIA que dibuja el juego a menor resolución y reconstruye la imagen con una red neuronal en los Tensor Cores (superresolución), y que puede generar fotogramas intermedios con IA (generación de fotogramas; hasta 3 por cada uno dibujado en DLSS 4 con RTX 50). Da muchos más FPS, pero puede tener artefactos y no reduce la latencia por sí sola.
@ En la «RTX Ejemplo», un juego con trazado de rayos en 1440p da 45 FPS nativos. Con DLSS en modo Calidad sube a 75; con generación de fotogramas, la pantalla muestra unos 130, aunque el juego responde como a 75.
# El anuncio de DLSS 4 | En CES 2025 (6 de enero), NVIDIA presentó DLSS 4 con generación múltiple de fotogramas para las GeForce RTX 50, capaz de generar hasta tres fotogramas adicionales por cada fotograma dibujado, y nuevos modelos de superresolución y reconstrucción de rayos basados en Transformers, disponibles también para tarjetas RTX anteriores. | Comunicado de NVIDIA (CES 2025).
% Modos de superresolución de DLSS (aproximado) | 2025 | Documentación de NVIDIA; para salida en 4K (3.840 × 2.160)
| Modo | Resolución interna aproximada | Porcentaje de píxeles dibujados |
| Calidad | 2.560 × 1.440 | 44 % |
| Equilibrado | 2.227 × 1.253 | 34 % |
| Rendimiento | 1.920 × 1.080 | 25 % |
| Ultra rendimiento | 1.280 × 720 | 11 % |
~ «DLSS es solo bajar la resolución.» Reconstruye la imagen con IA y datos de varios fotogramas.
~ «Con generación de fotogramas el juego responde más rápido.» Se ve más fluido, pero la respuesta depende de los fotogramas reales.
~ «DLSS funciona en cualquier tarjeta.» Solo en tarjetas RTX de NVIDIA.
* En 4K, el modo Rendimiento de DLSS dibuja internamente en 1080p. ¿Qué porcentaje de los píxeles de 4K se dibujan realmente? Si además se generan 3 fotogramas por cada uno dibujado, ¿qué fracción de los píxeles mostrados calculó la GPU de forma tradicional? | 1080p tiene 2,07 millones de píxeles y 4K 8,29 millones: 25 %. Con 3 fotogramas generados por cada uno dibujado, solo 1 de cada 4 fotogramas se dibuja: 25 % × 25 % = 6,25 % de los píxeles mostrados (1 de cada 16).
Q: ¿Qué hace la superresolución de DLSS? | Sube la frecuencia del monitor | *Reconstruye con IA una imagen de mayor resolución a partir de una más pequeña | Enfría la GPU | Comprime el juego | Usa los Tensor Cores.
Q: ¿Qué añadió DLSS 3 en 2022? | Trazado de rayos | *La generación de fotogramas | El modo Calidad | Los Tensor Cores | Crea fotogramas intermedios con IA.
VF: La generación de fotogramas hace que el juego se vea más fluido, pero no reduce por sí sola el tiempo de respuesta a tus acciones. | V | Por eso se combina con Reflex.
Q: ¿Cuántos fotogramas generados por cada fotograma dibujado permite DLSS 4 en las RTX 50? | 1 | 2 | *3 | 10 | Es la generación múltiple de fotogramas.
N: En 4K, el modo Calidad de DLSS dibuja internamente en 1440p. ¿Qué porcentaje de los píxeles de 4K dibuja? (redondea a entero) | 44 | 2 | % | 3,69 ÷ 8,29 × 100 ≈ 44 %.
= DLSS dibuja a menor resolución y reconstruye con una red neuronal.
= DLSS 2 (2020) mejoró mucho la calidad con datos temporales.
= DLSS 3 añadió generación de fotogramas; DLSS 3.5, reconstrucción de rayos.
= DLSS 4 (2025) usa Transformers y genera hasta 3 fotogramas por cada uno dibujado.
= Da muchos FPS, pero puede tener artefactos y no reduce la latencia por sí solo.
& DLSS, superresolución, generación de fotogramas, reconstrucción de rayos, vectores de movimiento, Tensor Core, artefacto
`],
["22.5", "Reflex, latencia y NVIDIA Broadcast", 35, false, `
? ¿Cuánto tarda en aparecer en pantalla el disparo que hiciste con el mouse, y se puede acortar?
> Explicar qué es la latencia del sistema en juegos.
> Describir cómo funciona NVIDIA Reflex y Reflex 2.
> Conocer otras funciones de IA de NVIDIA como Broadcast y RTX Video.
## La latencia del sistema
La **latencia del sistema** (o de clic a píxel) es el tiempo entre una acción (mover el mouse, hacer clic) y su efecto en la pantalla. Incluye:
- lo que tarda el mouse o el control en enviar la acción;
- el tiempo de la **CPU** para procesar la lógica del juego;
- una **cola de renderizado**, donde los fotogramas preparados por la CPU esperan a que la GPU los dibuje;
- el tiempo de la **GPU** para dibujar;
- lo que tarda el **monitor** en mostrar la imagen.
En una PC típica puede estar entre unos 20 y más de 60 milisegundos. Para juegos competitivos, cada milisegundo importa.
## NVIDIA Reflex
**Reflex** (2020) es una tecnología que los juegos integran para **eliminar la cola de renderizado**: sincroniza la CPU y la GPU para que la CPU prepare cada fotograma «justo a tiempo», en lugar de adelantarse y dejar fotogramas esperando. Así, la imagen que ves corresponde a una acción más reciente. Según NVIDIA y pruebas independientes, puede reducir la latencia de forma notable cuando la GPU está muy cargada (por ejemplo, de 20 a 50 %), sin cambiar los FPS. Se combina con la **generación de fotogramas** de DLSS para compensar la latencia que esta añade.
**Reflex 2** (2025) añade **Frame Warp**: justo antes de mostrar un fotograma, lo «desplaza» según el último movimiento del mouse, para que la cámara responda aún más rápido.
También existe el **Reflex Analyzer**: monitores y mouse compatibles que miden la latencia real del sistema.
## Funciones de IA para creadores y usuarios
- **NVIDIA Broadcast** (2020): usa los Tensor Cores para quitar el **ruido de fondo** del micrófono (ventiladores, teclado, calle), **cambiar o desenfocar el fondo** de la cámara sin pantalla verde y mantener la mirada hacia la cámara. Útil para transmisiones y videollamadas.
- **RTX Video Super Resolution y RTX Video HDR** (2023): mejoran con IA los videos de baja resolución en el navegador y convierten videos normales a HDR.
- **Filtros de juego** con IA en la NVIDIA App.
## La competencia
AMD ofrece **Anti-Lag** y **Anti-Lag 2** (equivalentes a Reflex) y funciones de cancelación de ruido; Intel tiene **XeLL** (baja latencia). Windows y las aplicaciones de videollamada también incluyen supresión de ruido por IA.
! Latencia del sistema y Reflex | La latencia es el tiempo desde una acción hasta su efecto en pantalla. NVIDIA Reflex reduce la latencia eliminando la cola de fotogramas entre la CPU y la GPU; Reflex 2 añade Frame Warp. Broadcast usa IA para limpiar audio y video.
@ Ana juega un shooter competitivo con la «RTX Ejemplo». Activa Reflex y su latencia baja de 38 a 24 milisegundos; cuando transmite, NVIDIA Broadcast elimina el ruido de la calle de su micrófono.
# Reflex en 2020 | NVIDIA presentó Reflex en septiembre de 2020, junto con las RTX 30, y monitores con Reflex Latency Analyzer; dijo que podía reducir la latencia del sistema hasta en un 50 % en escenarios limitados por la GPU, en juegos compatibles como Fortnite y Valorant. | Comunicado de NVIDIA (1 de septiembre de 2020).
% Partes de la latencia del sistema (ejemplo) | Ejemplo del curso | Valores típicos aproximados para un juego a 100 FPS
| Componente | Sin Reflex | Con Reflex |
| Mouse y USB | 1–2 ms | 1–2 ms |
| CPU (lógica del juego) | 8 ms | 8 ms |
| Cola de renderizado | 10 ms | casi 0 ms |
| GPU (dibujar) | 10 ms | 10 ms |
| Monitor | 5 ms | 5 ms |
~ «Más FPS siempre significa menos latencia.» Ayudan, pero la cola de renderizado puede añadir mucha latencia.
~ «Reflex aumenta los FPS.» Reduce la latencia; los FPS casi no cambian.
~ «Broadcast necesita una pantalla verde.» Usa IA para quitar el fondo sin ella.
* Con la tabla de ejemplo, suma la latencia total sin Reflex y con Reflex. ¿Qué porcentaje se reduce? | Sin Reflex: 1,5 + 8 + 10 + 10 + 5 ≈ 34,5 ms. Con Reflex: 1,5 + 8 + 0 + 10 + 5 ≈ 24,5 ms. Reducción: 10 ÷ 34,5 ≈ 29 %.
Q: ¿Qué es la latencia del sistema en juegos? | El tiempo de carga del juego | *El tiempo entre una acción y su efecto en pantalla | El ping de internet | La duración de una partida | También se llama latencia de clic a píxel.
Q: ¿Cómo reduce la latencia NVIDIA Reflex? | Subiendo los FPS | *Eliminando la cola de fotogramas entre la CPU y la GPU | Bajando la resolución | Cambiando el monitor | Sincroniza CPU y GPU.
VF: Reflex se usa junto con la generación de fotogramas de DLSS para compensar la latencia que esta añade. | V | Son tecnologías complementarias.
Q: ¿Qué hace NVIDIA Broadcast? | Transmite partidas por sí solo | *Quita el ruido del micrófono y cambia o desenfoca el fondo de la cámara con IA | Instala drivers | Mide FPS | Usa los Tensor Cores.
Q: ¿Cuál es el equivalente de Reflex en AMD? | FSR | *Anti-Lag | FreeSync | ROCm | Anti-Lag 2 también reduce la latencia.
= La latencia del sistema suma mouse, CPU, cola de renderizado, GPU y monitor.
= Reflex elimina la cola de renderizado y reduce la latencia.
= Reflex 2 añade Frame Warp para una respuesta aún más rápida.
= Broadcast y RTX Video usan IA para audio, cámara y video.
= AMD e Intel tienen tecnologías equivalentes.
& latencia del sistema, NVIDIA Reflex, Frame Warp, cola de renderizado, NVIDIA Broadcast, RTX Video, Anti-Lag
`],
["22.6", "La competencia: FSR (AMD) y XeSS (Intel)", 35, false, `
? Si no tienes una tarjeta NVIDIA, ¿puedes usar algo parecido a DLSS?
> Describir la evolución de FSR de AMD y de XeSS de Intel.
> Comparar las tecnologías de escalado de las tres marcas.
> Valorar el papel de los estándares abiertos en esta competencia.
## FSR de AMD
**FidelityFX Super Resolution** (FSR) es la respuesta de AMD a DLSS:
- **FSR 1** (2021): escalado **espacial** (usa solo el fotograma actual), sin IA; funcionaba en casi cualquier GPU, pero con menos calidad que DLSS 2.
- **FSR 2** (2022): escalado **temporal** (usa datos de varios fotogramas y vectores de movimiento), sin IA; mucho mejor calidad. **De código abierto** y compatible con tarjetas de NVIDIA, AMD e Intel, e incluso consolas.
- **FSR 3** (2023): añadió **generación de fotogramas**, también para varias marcas.
- **FSR 4** (2025, con las Radeon RX 9000): usa por primera vez **aprendizaje automático** acelerado por hardware, con una calidad mucho más cercana a DLSS; en su lanzamiento, solo funcionaba en las RX 9000 (RDNA 4). AMD anunció después nuevas mejoras con el nombre **FSR Redstone**, incluida generación de fotogramas y reconstrucción de rayos con IA.
## XeSS de Intel
**Xe Super Sampling** (XeSS, 2022) usa **IA**: en las GPU Intel Arc corre en sus unidades de matrices **XMX**; en otras tarjetas usa una versión compatible (con instrucciones DP4a) de menor calidad o rendimiento. **XeSS 2** (2024) añadió generación de fotogramas y baja latencia (XeLL).
## Otras
- **MetalFX** (Apple) para juegos en Mac y iPhone.
- **PSSR** de Sony en la PlayStation 5 Pro (2024).
- **TSR** de Unreal Engine (escalado temporal del propio motor).
- Microsoft creó **DirectSR**, una interfaz para que los juegos integren cualquier escalador con una sola implementación.
## Comparación general
En las pruebas de medios como Digital Foundry y Hardware Unboxed (2023–2025):
- **DLSS** suele tener la mejor calidad de imagen, sobre todo en modos agresivos.
- **FSR 4** mejoró mucho y se acercó a DLSS en las tarjetas compatibles; FSR 2 y 3 se quedan atrás en calidad, pero funcionan en casi todo.
- **XeSS** en tarjetas Arc tiene buena calidad; en otras, depende.
Además de la calidad, importa **cuántos juegos** soportan cada tecnología: DLSS tiene la mayor cantidad de juegos compatibles.
## Abierto frente a cerrado
- DLSS es **propietario** y solo funciona en tarjetas RTX: refuerza el ecosistema de NVIDIA.
- FSR 1–3 fue **abierto** y funcionaba en todas las marcas, una estrategia de AMD para ganar adopción.
- Con FSR 4, AMD también pasó a una solución con IA ligada a su hardware más nuevo.
Para el jugador, esta competencia es buena: hoy casi todos los juegos nuevos traen alguna tecnología de escalado.
! FSR y XeSS | FSR de AMD empezó como escalado abierto sin IA para todas las marcas (FSR 1–3) y pasó a IA con FSR 4 en las Radeon RX 9000. XeSS de Intel usa IA, mejor en tarjetas Arc. DLSS suele tener la mejor calidad y más juegos compatibles; la competencia beneficia a los jugadores.
@ El amigo de Ana tiene una Radeon RX 9070. En el mismo juego que ella juega con DLSS en la «RTX Ejemplo», él usa FSR 4: los dos obtienen más FPS y una imagen parecida.
# FSR 4 con aprendizaje automático | AMD presentó FSR 4 en 2025 junto con las Radeon RX 9070 y 9070 XT (arquitectura RDNA 4), como su primera tecnología de escalado basada en aprendizaje automático, acelerada por el hardware de IA de esas tarjetas. Las reseñas destacaron una mejora clara de calidad frente a FSR 3. | Comunicados de AMD (marzo de 2025) y análisis de Digital Foundry y Hardware Unboxed.
% Tecnologías de escalado | 2025 | Documentación de NVIDIA, AMD e Intel
| Tecnología | Empresa | Usa IA | Funciona en |
| DLSS 4 | NVIDIA | Sí | Tarjetas RTX (algunas funciones solo en RTX 50) |
| FSR 2 y 3 | AMD | No | Casi todas las GPU y consolas |
| FSR 4 | AMD | Sí | Radeon RX 9000 (en su lanzamiento) |
| XeSS 2 | Intel | Sí | Mejor en Intel Arc; versión compatible en otras |
| MetalFX | Apple | Sí (en parte) | Dispositivos de Apple |
~ «Solo NVIDIA tiene escalado con IA.» AMD (FSR 4), Intel (XeSS) y Apple también.
~ «FSR solo funciona en tarjetas AMD.» FSR 1–3 funcionan en casi todas las GPU.
~ «Todas las tecnologías se ven igual.» La calidad varía, sobre todo en modos agresivos.
* Haz una tabla con DLSS, FSR y XeSS: quién la creó, si usa IA, en qué tarjetas funciona y una ventaja de cada una. | DLSS: NVIDIA; IA; RTX; mejor calidad y más juegos. FSR (1–3): AMD; sin IA; casi todas; funciona en casi cualquier hardware, incluidas consolas. FSR 4: AMD; IA; RX 9000; calidad mucho mayor que FSR 3. XeSS: Intel; IA; mejor en Arc; buena calidad en sus tarjetas y compatible con otras.
Q: ¿Qué empresa creó FSR? | NVIDIA | *AMD | Intel | Apple | FidelityFX Super Resolution.
Q: ¿Qué cambió con FSR 4? | Dejó de funcionar | *Empezó a usar aprendizaje automático acelerado por hardware | Se volvió exclusivo de NVIDIA | Eliminó la generación de fotogramas | Llegó con las RX 9000.
VF: FSR 2 y 3 funcionan en tarjetas de NVIDIA, AMD e Intel. | V | Eran soluciones abiertas.
Q: ¿Qué unidades usa XeSS en las GPU Intel Arc? | RT Cores | *XMX (unidades de matrices) | NVENC | ROP | En otras tarjetas usa una versión compatible.
Q: ¿Qué creó Microsoft para facilitar la integración de escaladores en los juegos? | DLSS | *DirectSR | FreeSync | Metal | Una interfaz común para todos.
= FSR (AMD) pasó de escalado abierto sin IA (1–3) a IA (4).
= XeSS (Intel) usa IA y funciona mejor en Arc.
= DLSS suele tener la mejor calidad y más juegos compatibles.
= Apple, Sony y los motores tienen sus propias soluciones.
= La competencia beneficia a los jugadores.
& FSR, XeSS, DLSS, escalado temporal, DirectSR, MetalFX, PSSR
`],
["22.7", "IA local: ejecutar modelos en tu propia PC", 40, false, `
? ¿Se puede tener un asistente de IA que funcione sin internet en tu computadora?
> Explicar las ventajas y límites de ejecutar IA localmente.
> Identificar herramientas para usar modelos de lenguaje e imágenes en la PC.
> Elegir el hardware adecuado según el modelo.
## Qué es la IA local
**IA local** significa ejecutar el modelo en **tu propio equipo** (PC, laptop o celular) en lugar de en un centro de datos. Hoy existen modelos **abiertos** (cuyos pesos se pueden descargar) de empresas y organizaciones como Meta (Llama), Mistral, Alibaba (Qwen), Google (Gemma), Microsoft (Phi), DeepSeek y otras, además de modelos de imágenes como Stable Diffusion y Flux.
## Ventajas
- **Privacidad:** tus datos no salen de tu equipo.
- **Sin conexión:** funciona sin internet.
- **Sin costo por uso:** solo pagas el hardware y la electricidad.
- **Control:** puedes elegir, modificar o ajustar el modelo.
## Límites
- Los modelos que caben en una PC suelen ser **más pequeños** y menos capaces que los modelos de frontera en la nube.
- Necesitas **memoria** suficiente (lección 7.5) y una GPU razonable para que sea rápido.
- Consume electricidad y calienta el equipo.
- Hay que respetar las **licencias** de cada modelo y usarlo de forma responsable.
## Herramientas populares
- **Ollama** y **LM Studio:** programas sencillos para descargar y chatear con modelos de lenguaje.
- **llama.cpp:** motor de inferencia de código abierto muy eficiente, que funciona en CPU y GPU de varias marcas, con modelos cuantizados (formato GGUF).
- **ComfyUI** y otras interfaces para generar imágenes con modelos de difusión.
- **ChatRTX** de NVIDIA: demostración para chatear con tus propios documentos usando una GPU RTX.
- **NVIDIA NIM** y bibliotecas como **TensorRT-LLM**, para desarrolladores.
## ¿Qué hardware necesito?
La regla principal es la **VRAM** (o la memoria unificada en Mac y algunos equipos AMD):
- **8 GB:** modelos de 7–8 mil millones de parámetros en 4 bits; generación de imágenes sencilla.
- **12–16 GB:** modelos de hasta unos 14 mil millones en 4–8 bits; imágenes con modelos grandes.
- **24–32 GB:** modelos de 30–32 mil millones en 4 bits; trabajo serio de imágenes y video.
- **48 GB o más** (tarjetas profesionales, varias GPU o equipos con mucha memoria unificada como DGX Spark o Mac con chips Max/Ultra): modelos de 70 mil millones o más.
NVIDIA tiene ventaja por CUDA y el soporte de software, aunque AMD (con ROCm y Vulkan) y Apple (con Metal) funcionan con muchas de estas herramientas. Las PC con **NPU** (unidades de IA en el procesador) ejecutan modelos pequeños con muy poco consumo.
## Uso responsable
Los modelos locales pueden equivocarse («alucinar»), reflejar sesgos o usarse mal. Verifica la información importante, respeta los derechos de autor y la privacidad de otras personas, y lee las condiciones de uso de cada modelo.
! IA local | Ejecutar modelos de IA abiertos en tu propio equipo, con herramientas como Ollama, LM Studio, llama.cpp o ComfyUI. Da privacidad, uso sin conexión y sin costo por consulta, pero los modelos son más pequeños y la VRAM decide qué cabe. Úsala de forma responsable.
@ Ana instala Ollama en su PC con la «RTX Ejemplo» (16 GB). Ejecuta un modelo de 8 mil millones de parámetros en 4 bits para resumir sus apuntes sin enviarlos a internet, y comprueba con sus libros los datos importantes.
# ChatRTX | NVIDIA publicó en 2024 ChatRTX (antes «Chat with RTX»), una aplicación de demostración gratuita que permite usar un modelo de lenguaje localmente en una GPU GeForce RTX para buscar y resumir información en los documentos, notas o videos del propio usuario, sin enviarlos a la nube. | Blog de NVIDIA (febrero de 2024).
% Qué cabe en cada tarjeta (orientativo) | 2025 | Cálculo con la regla de la lección 7.5 (4 bits, con margen para el contexto)
| VRAM | Modelos de lenguaje que caben (4 bits) |
| 8 GB | hasta unos 8 mil millones de parámetros |
| 12 GB | hasta unos 14 mil millones |
| 16 GB | hasta unos 20–24 mil millones |
| 24 GB | hasta unos 32 mil millones |
| 32 GB | hasta unos 40–45 mil millones |
~ «La IA local es igual de capaz que la mejor IA en la nube.» Los modelos locales suelen ser más pequeños.
~ «Solo funciona con NVIDIA.» Funciona también en AMD, Apple y CPU, con distinto rendimiento.
~ «Lo que dice el modelo siempre es cierto.» Puede equivocarse; verifica lo importante.
* Con la herramienta «VRAM para IA», elige un modelo que quepa en una tarjeta de 12 GB y otro que necesite 24 GB. Escribe para qué usarías cada uno y una precaución de uso responsable. | Ejemplo: 12 GB → modelo de 8 mil millones en INT8 (unos 9,6 GB con extra) para resumir apuntes y practicar idiomas. 24 GB → modelo de 32 mil millones en INT4 (unos 19,2 GB) para ayudar a programar. Precaución: verificar datos con fuentes confiables y no subir información privada de otras personas.
Q: ¿Qué es la IA local? | IA que solo funciona en tu ciudad | *Ejecutar modelos de IA en tu propio equipo | IA de un solo país | Un tipo de GPU | No necesita enviar datos a la nube.
Q: ¿Qué ventaja tiene ejecutar un modelo localmente? | Siempre es más capaz | *Privacidad y funcionamiento sin conexión | No necesita memoria | No consume energía | También sin costo por consulta.
VF: La cantidad de VRAM es el factor principal para saber qué modelo cabe en una tarjeta. | V | Junto con el formato numérico.
Q: ¿Qué herramienta de código abierto ejecuta modelos cuantizados en CPU y GPU de varias marcas? | DirectX | *llama.cpp | NVENC | Reflex | Usa el formato GGUF.
Q: ¿Qué es una «alucinación» de un modelo de IA? | Un error de la GPU | *Una respuesta inventada o incorrecta presentada como cierta | Un efecto visual | Un tipo de memoria | Hay que verificar la información importante.
= La IA local ejecuta modelos abiertos en tu equipo.
= Ventajas: privacidad, sin conexión, sin costo por consulta y control.
= Límites: modelos más pequeños, memoria y consumo.
= Ollama, LM Studio, llama.cpp y ComfyUI son herramientas populares.
= La VRAM decide qué cabe; úsala de forma responsable.
& IA local, modelo abierto, Ollama, llama.cpp, cuantización, GGUF, NPU, alucinación
`]
  ],
  extra: ``
});
