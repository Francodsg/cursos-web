registrarModulo({
  id: 6, nivel: 2, quizMin: 30,
  titulo: "Arquitectura de una GPU",
  desc: "Abrimos el chip: cómo recorre una imagen el pipeline gráfico, cómo se organizan miles de hilos en warps, qué hay dentro de un Streaming Multiprocessor, por qué el número de núcleos CUDA engaña y cómo se diseña un chip desde la idea hasta el tape-out.",
  objetivos: ["Describir las etapas del pipeline gráfico.", "Explicar el modelo SIMT con hilos y warps.", "Identificar las partes de un SM y de un diagrama de bloques real.", "Narrar el proceso de diseño de un chip y el papel de las herramientas EDA."],
  actividad: { min: 50, titulo: "Simulador «CPU contra GPU pintando una imagen»", herramienta: "cpu-gpu",
    texto: "Ejecuta el simulador dos veces: primero con píxeles independientes y luego con la tarea secuencial. Anota los pasos de cada procesador. Después responde las preguntas pensando en un chip real.",
    pasos: ["Con píxeles independientes, ¿cuántas veces más rápida fue la GPU?", "Con la tarea secuencial, ¿quién ganó y por qué?", "Si la GPU tuviera el doble de núcleos, ¿qué cambiaría en cada caso?", "Nombra dos tareas reales de cada tipo."],
    solucion: "Con píxeles independientes la GPU termina en 5 pasos y la CPU en 72: unas 14 veces más rápida. En la tarea secuencial gana la CPU (576 pasos contra 9.216), porque la GPU no puede repartir el trabajo y cada núcleo suyo es más lento. Con el doble de núcleos, la GPU sería el doble de rápida en lo paralelo, pero igual de lenta en lo secuencial (ley de Amdahl: la parte secuencial limita). Tareas paralelas: render de píxeles, entrenamiento de redes. Secuenciales: la lógica de un programa con muchas decisiones, comprimir un archivo con dependencias." },
  lecciones: [
["6.1", "El pipeline gráfico: vértices, rasterización, píxeles", 50, true, `
? ¿Qué pasos sigue una GPU para convertir una lista de triángulos en la imagen que ves?
> Describir las etapas del pipeline gráfico en orden.
> Explicar qué hacen el shader de vértices, el rasterizador y el shader de píxeles.
> Relacionar cada etapa con unidades del chip.
## Una línea de producción de imágenes
El **pipeline gráfico** es la secuencia de pasos que sigue la GPU para dibujar cada fotograma. Se llama así (en inglés *pipeline*, tubería o línea de producción) porque los datos entran por un lado y salen como píxeles por el otro, pasando por estaciones especializadas. Muchas etapas trabajan a la vez sobre distintos datos, como en una fábrica de autos.
[[pipeline]]
## 1. Entrada de geometría
El juego le pasa a la GPU, mediante una **API** como DirectX o Vulkan, una lista de **vértices** (puntos en el espacio 3D con posición, color, coordenadas de textura y normales) y cómo se unen en triángulos. Cada orden de dibujo se llama **llamada de dibujo** (*draw call*).
## 2. Shader de vértices
Para cada vértice, la GPU ejecuta un **shader de vértices**: un pequeño programa que multiplica su posición por matrices para llevarlo del «espacio del objeto» al «espacio de la pantalla» según la cámara, y calcula datos que necesitarán los píxeles. Hay etapas opcionales: **teselación** (subdividir triángulos para añadir detalle) y **shaders de geometría**. Las GPU modernas también admiten **mesh shaders**, que reemplazan esas etapas con un modelo más flexible.
## 3. Recorte y rasterización
Se descartan los triángulos que quedan fuera de la vista (**recorte**) o que están de espaldas a la cámara. Luego el **rasterizador**, una unidad de función fija, decide qué píxeles de la pantalla cubre cada triángulo y genera un **fragmento** por cada uno, interpolando los datos de sus vértices (color, coordenadas de textura…).
## 4. Shader de píxeles
Para cada fragmento se ejecuta un **shader de píxeles** (o de fragmentos): calcula el color final combinando **texturas** (imágenes que se «pegan» a la superficie, leídas por las unidades de textura), luces, sombras y materiales. Esta etapa suele ser la más costosa: hay millones de píxeles por fotograma y cada uno puede requerir cientos de instrucciones.
## 5. Pruebas y mezcla (ROP)
Las unidades **ROP** (*Render Output Units*) hacen las pruebas finales: la **prueba de profundidad** con el **búfer Z** (si ya hay algo más cerca de la cámara en ese píxel, el nuevo fragmento se descarta), la mezcla de transparencias y la escritura del color en el búfer de imagen de la VRAM.
## 6. Postproceso y presentación
Finalmente se aplican efectos sobre la imagen completa (brillo, desenfoque de movimiento, corrección de color, antialiasing, escalado con DLSS) y la imagen se **presenta** en pantalla mientras la GPU empieza el siguiente fotograma.
## En el chip
Los shaders (vértices, píxeles, cómputo) se ejecutan en los **núcleos programables** de los SM. El rasterizador, las unidades de textura y las ROP son **unidades fijas**, especializadas en una sola tarea y muy eficientes (lección 6.6). El trazado de rayos añade otro camino, que veremos en el Módulo 8.
! Pipeline gráfico | Secuencia de etapas para dibujar un fotograma: entrada de geometría → shader de vértices → recorte y rasterización → shader de píxeles → pruebas y mezcla (ROP) → postproceso y presentación. Las etapas programables corren en los núcleos; otras son unidades fijas.
@ En la «RTX Ejemplo», cada fotograma de un juego a 1440p pasa por este pipeline más de 100 veces por segundo: millones de vértices y 3,7 millones de píxeles cada 10 milisegundos.
# El búfer Z | La técnica del búfer de profundidad (Z-buffer) fue descrita por Edwin Catmull en su tesis doctoral de 1974 en la Universidad de Utah. Catmull cofundó después Pixar y recibió el Premio Turing en 2019 junto con Pat Hanrahan por sus aportes a los gráficos por computadora. | Catmull, tesis doctoral, Universidad de Utah (1974); ACM, Premio Turing 2019.
% Qué etapas son programables | 2025 | Especificaciones de DirectX 12 y Vulkan
| Etapa | Programable o fija |
| Shader de vértices / mesh shader | Programable |
| Teselación | Parcialmente programable |
| Rasterización | Fija |
| Shader de píxeles | Programable |
| Prueba de profundidad y mezcla (ROP) | Fija (configurable) |
~ «La GPU dibuja los objetos uno por uno, completos.» Procesa miles de vértices y píxeles a la vez en distintas etapas.
~ «Rasterizar es lo mismo que trazar rayos.» Rasterizar proyecta triángulos sobre la pantalla; trazar rayos sigue la luz.
~ «Los shaders solo sirven para sombras.» Calculan cualquier cosa: color, iluminación, efectos o física.
* Ordena las etapas del pipeline para dibujar un árbol en un juego, y escribe qué pasa en cada una con ese árbol. | Entrada: el juego envía la malla del árbol (vértices y triángulos). Vértices: se calculan sus posiciones según la cámara y se mueven las hojas con el viento. Rasterización: se decide qué píxeles cubre cada triángulo del árbol. Píxeles: se aplica la textura de corteza y hojas con la luz del sol. ROP: se compara con lo que ya está más cerca y se mezcla la transparencia de las hojas. Postproceso: se aplica el brillo y el desenfoque.
O: Ordena las etapas del pipeline gráfico. | Shader de vértices ; Rasterización ; Shader de píxeles ; Pruebas y mezcla (ROP) ; Postproceso y presentación | Primero la geometría, después los píxeles y al final la mezcla y los efectos.
Z: En el diagrama del pipeline, señala la etapa donde se decide qué píxeles cubre cada triángulo. | pipeline | raster | Es la rasterización.
Q: ¿Para qué sirve el búfer Z? | Para guardar el sonido | *Para saber qué está más cerca de la cámara en cada píxel | Para comprimir video | Para medir la temperatura | La prueba de profundidad evita dibujar lo que está oculto.
VF: El shader de píxeles suele ser una de las etapas más costosas porque se ejecuta para millones de fragmentos. | V | Cada píxel puede requerir cientos de instrucciones.
Q: ¿Qué son las unidades ROP? | Unidades de memoria | *Unidades que hacen las pruebas finales y escriben el color en el búfer | Ventiladores | Núcleos de IA | Render Output Units.
= El pipeline convierte geometría en píxeles en una serie de etapas.
= El shader de vértices transforma la geometría según la cámara.
= El rasterizador decide qué píxeles cubre cada triángulo.
= El shader de píxeles calcula el color con texturas y luces.
= Las ROP hacen la prueba de profundidad, la mezcla y la escritura final.
& pipeline gráfico, shader de vértices, rasterización, shader de píxeles, ROP, búfer Z, textura, draw call
`],
["6.2", "Paralelismo: hilos, warps y el modelo SIMT", 45, true, `
? ¿Cómo organiza una GPU decenas de miles de tareas al mismo tiempo sin hacerse un lío?
> Definir hilo, warp y el modelo SIMT.
> Explicar qué es la divergencia y por qué afecta al rendimiento.
> Describir cómo la GPU «esconde» la espera de la memoria.
## Hilos
En una GPU, cada pequeña tarea independiente —calcular un píxel, un vértice o un elemento de una suma— la ejecuta un **hilo** (*thread*). Un fotograma o un cálculo de IA lanza **millones de hilos**. Todos ejecutan el mismo programa (el shader o *kernel*), pero cada uno sobre datos distintos.
## Warps: grupos de 32
La GPU no controla cada hilo por separado. En NVIDIA, los hilos se agrupan de 32 en 32 en un **warp** (la palabra viene del tejido: la urdimbre de hilos paralelos en un telar). Los 32 hilos de un warp ejecutan **la misma instrucción al mismo tiempo**, cada uno con sus datos. Este modelo se llama **SIMT** (*Single Instruction, Multiple Threads*: una instrucción, muchos hilos). En AMD el grupo equivalente se llama *wavefront* y tiene 32 o 64 hilos.
Ventaja: un solo «decodificador de instrucciones» controla 32 unidades de cálculo, lo que ahorra espacio y energía. Así caben miles de unidades en el chip.
## La divergencia
¿Qué pasa si el programa tiene un «si… entonces…» y algunos hilos del warp van por un camino y otros por otro? La GPU debe ejecutar **ambos caminos**, uno después del otro, desactivando los hilos que no corresponden en cada uno. A esto se le llama **divergencia**, y desperdicia rendimiento. Por eso los programas para GPU intentan que los hilos vecinos hagan lo mismo. Las GPU modernas (desde Volta) manejan mejor la divergencia, pero sigue costando.
## Esconder la espera
Leer datos de la VRAM tarda cientos de ciclos de reloj. Una CPU combate esa espera con cachés enormes y adivinando qué datos necesitará. La GPU usa otra estrategia: tiene **muchos warps listos** en cada SM. Cuando un warp se queda esperando datos, el **planificador de warps** cambia instantáneamente a otro que esté listo, sin perder tiempo. Mientras haya suficientes warps, los núcleos nunca se quedan quietos. A la proporción de warps activos frente al máximo posible se le llama **ocupación**.
Para que esto funcione, cada hilo tiene sus propios **registros** (pequeñas memorias ultrarrápidas) en el chip, de modo que cambiar de warp no requiere guardar nada. Por eso una GPU tiene muchísimos registros: decenas de megabytes en total.
## Una analogía
Imagina un salón con 32 estudiantes (un warp) que resuelven el mismo ejercicio en voz alta, cada uno con números distintos, mientras el maestro dicta paso a paso. Si algunos necesitan buscar un dato en la biblioteca (memoria), el maestro no espera: pasa a dictarle a otro salón que está listo. Si en un paso la mitad del salón debe hacer una cosa y la otra mitad otra (divergencia), el maestro dicta primero a unos y luego a otros, y se tarda el doble.
! Warp y SIMT | Un warp es un grupo de 32 hilos que ejecutan la misma instrucción a la vez sobre datos distintos (modelo SIMT). Si los hilos de un warp toman caminos distintos (divergencia), se ejecutan por turnos y se pierde rendimiento.
@ El chip EX104 de la «RTX Ejemplo» podrá tener más de 70.000 hilos activos a la vez, organizados en miles de warps, para mantener ocupados a sus núcleos mientras esperan datos de la memoria.
# El modelo SIMT de NVIDIA | NVIDIA describió el modelo SIMT al presentar la arquitectura Tesla (GeForce 8800, 2006) y CUDA. En el documento técnico de Volta (2017) presentó la «planificación independiente de hilos», que permite a los hilos de un warp divergir y volver a sincronizarse con más flexibilidad. | NVIDIA, «CUDA C++ Programming Guide»; documento técnico de la arquitectura Volta (2017).
% Hilos activos posibles por SM | 2025 | NVIDIA, guía de programación de CUDA (capacidades por arquitectura)
| Arquitectura | Hilos residentes máximos por SM | Warps residentes máximos por SM |
| Volta (V100) | 2.048 | 64 |
| Ampere (A100) | 2.048 | 64 |
| Ada Lovelace (RTX 40) | 1.536 | 48 |
| Hopper (H100) | 2.048 | 64 |
~ «Cada núcleo CUDA ejecuta un programa distinto.» Los 32 hilos de un warp ejecutan la misma instrucción.
~ «Los «si…entonces…» no afectan a la GPU.» La divergencia puede reducir mucho el rendimiento.
~ «La GPU espera a la memoria igual que la CPU.» Esconde la espera cambiando de warp.
* Un warp de 32 hilos ejecuta un «si x > 0 entonces A, si no B», y 8 hilos cumplen la condición. A tarda 10 ciclos y B tarda 10 ciclos. ¿Cuántos ciclos tarda el warp? ¿Y si todos cumplieran la condición? | Con divergencia, se ejecutan A (con 8 hilos activos) y luego B (con 24): 10 + 10 = 20 ciclos. Si todos cumplen la condición, solo A: 10 ciclos. La divergencia duplicó el tiempo.
N: ¿Cuántos hilos tiene un warp en las GPU de NVIDIA? | 32 | 0 | hilos | Un warp son 32 hilos.
Q: ¿Qué significa SIMT? | Un solo hilo, muchas instrucciones | *Una instrucción, muchos hilos | Simulación de memoria temporal | Sistema de imágenes en tiempo real | Single Instruction, Multiple Threads.
Q: ¿Qué es la divergencia en un warp? | Que el warp se apaga | *Que los hilos toman caminos distintos y deben ejecutarse por turnos | Que el chip se calienta | Que la memoria se llena | Se pierde rendimiento.
VF: La GPU esconde la espera de la memoria cambiando a otro warp que esté listo. | V | Por eso necesita muchos warps activos.
Q: ¿Para qué tiene la GPU tantos registros? | Para guardar fotos | *Para que cada hilo tenga los suyos y cambiar de warp sea instantáneo | Para enfriar el chip | Para conectar el monitor | Los registros guardan el estado de cada hilo.
= Cada tarea pequeña la ejecuta un hilo; se lanzan millones.
= Los hilos se agrupan en warps de 32 que ejecutan la misma instrucción (SIMT).
= La divergencia hace que los caminos se ejecuten por turnos.
= La GPU esconde la espera de memoria cambiando de warp.
= Muchos registros permiten cambiar de warp sin costo.
& hilo, warp, SIMT, divergencia, ocupación, planificador de warps, registro, kernel
`],
["6.3", "Streaming Multiprocessors (SM) y GPC", 45, true, `
? Si una GPU tiene más de 20.000 núcleos, ¿cómo están organizados dentro del chip?
> Describir qué es un Streaming Multiprocessor (SM) y qué contiene.
> Explicar la jerarquía GPC → TPC → SM.
> Calcular núcleos totales a partir del número de SM.
## El SM: la unidad básica
Una GPU de NVIDIA está hecha de muchos bloques iguales llamados **Streaming Multiprocessors** (SM). Cada SM es como una pequeña fábrica completa que puede ejecutar warps por su cuenta. En las arquitecturas recientes para juegos (Ada Lovelace y Blackwell), un SM tiene aproximadamente:
- **128 núcleos CUDA** para cálculos FP32 y enteros, divididos en 4 bloques de procesamiento.
- **4 Tensor Cores** (uno por bloque) para multiplicar matrices.
- **1 RT Core** para trazado de rayos.
- **4 planificadores de warps** y sus unidades de envío de instrucciones.
- Un **archivo de registros** de 256 KB (64.000 registros de 32 bits).
- **Caché L1 / memoria compartida** de 128 KB, que los hilos de un mismo bloque pueden usar para compartir datos.
- **4 unidades de textura** (TMU) y unidades de carga y almacenamiento.
[[sm]]
## La jerarquía
Los SM se agrupan en niveles:
- 2 SM forman un **TPC** (*Texture Processing Cluster*), que comparte una unidad de geometría.
- Varios TPC forman un **GPC** (*Graphics Processing Cluster*), que tiene su propio rasterizador y es casi una GPU pequeña.
- Varios GPC, la **caché L2** compartida, los controladores de memoria, el motor de video, la interfaz PCIe y las salidas de pantalla forman el chip completo.
Así, el diseño es **modular**: para hacer un chip más pequeño y barato, NVIDIA usa menos GPC; para uno más grande, más. Por eso de una misma arquitectura salen chips como GB202, GB203, GB205, GB206 y GB207.
## Calcular los núcleos
Como cada SM tiene 128 núcleos CUDA, el total es simplemente **SM × 128**. La RTX 5090 tiene 170 SM activos: 170 × 128 = **21.760 núcleos CUDA**. La RTX 4090 tiene 128 SM: 128 × 128 = **16.384 núcleos**.
## ¿Por qué no se activan todos los SM?
El chip GB202 completo tiene **192 SM**, pero la RTX 5090 solo usa 170. ¿Por qué? Porque en un chip tan grande es muy probable que algún SM tenga un defecto de fabricación. Si cada chip tuviera que funcionar al 100 %, se desecharían muchísimos. Desactivando algunos SM, se aprovechan chips con pequeños defectos. Los chips con más defectos se venden como modelos menores. A esto se le llama **binning** o clasificación (lección 10.5).
## Los SM de centros de datos
Los SM de la H100 o la B200 son distintos: tienen Tensor Cores más grandes, más unidades de doble precisión (FP64), más memoria compartida (hasta 228 KB por SM en la H100) y no tienen RT Cores ni tantas unidades gráficas. Es la divergencia entre chips de juegos y de IA que vimos en la lección 4.6.
! Streaming Multiprocessor (SM) | Bloque básico de una GPU de NVIDIA que contiene núcleos CUDA, Tensor Cores, un RT Core, planificadores de warps, registros, caché L1 y unidades de textura. Los SM se agrupan en TPC y GPC; el total de núcleos es SM × 128 en las arquitecturas recientes para juegos.
@ El chip EX104 de la «RTX Ejemplo» tendrá 6 GPC con 8 SM cada uno: 48 SM en total. En la versión de venta se activarán 46 (para aprovechar chips con algún defecto): 46 × 128 = 5.888 núcleos CUDA.
# El chip GB202 | Según el documento técnico de la arquitectura Blackwell para GeForce (2025), el GB202 completo tiene 12 GPC, 96 TPC y 192 SM, con 24.576 núcleos CUDA posibles. La GeForce RTX 5090 activa 170 SM (21.760 núcleos CUDA) y 96 MB de caché L2. | NVIDIA, «NVIDIA RTX Blackwell GPU Architecture», documento técnico (2025).
% SM y núcleos de tarjetas GeForce | 2025 | Especificaciones de NVIDIA
| Tarjeta | SM activos | Núcleos CUDA (SM × 128) |
| RTX 4060 | 24 | 3.072 |
| RTX 4090 | 128 | 16.384 |
| RTX 5070 | 48 | 6.144 |
| RTX 5080 | 84 | 10.752 |
| RTX 5090 | 170 | 21.760 |
~ «Un chip con menos SM activos está defectuoso y es malo.» Es una práctica normal y el chip funciona perfectamente con esos SM.
~ «Todos los SM de todas las GPU son iguales.» Cambian entre arquitecturas y entre chips de juegos y de centros de datos.
~ «Más SM siempre es mejor en cualquier tarjeta.» También importan la frecuencia, la memoria y la arquitectura.
* Una tarjeta tiene 60 SM activos de 128 núcleos y funciona a 2,5 GHz. Calcula sus núcleos CUDA y sus TFLOPS FP32 (núcleos × 2 × GHz ÷ 1.000). | Núcleos: 60 × 128 = 7.680. TFLOPS: 7.680 × 2 × 2,5 ÷ 1.000 = 38,4 TFLOPS.
N: La RTX 4090 tiene 128 SM con 128 núcleos CUDA cada uno. ¿Cuántos núcleos CUDA tiene? | 16384 | 0 | núcleos | 128 × 128 = 16.384.
Z: En el diagrama del SM, señala los Tensor Cores. | sm | tensor | Hay un Tensor Core en cada uno de los 4 bloques de procesamiento.
Q: ¿Qué es un GPC? | Un tipo de memoria | *Un grupo de TPC con su propio rasterizador, casi una GPU pequeña | Una fuente de poder | Un conector | Graphics Processing Cluster.
VF: La RTX 5090 activa todos los SM del chip GB202. | F | Activa 170 de 192 para aprovechar chips con pequeños defectos.
Q: ¿Por qué el diseño en SM y GPC es útil para NVIDIA? | Porque es más bonito | *Porque es modular: con más o menos GPC se hacen chips de distintos tamaños | Porque no necesita memoria | Porque evita usar TSMC | De una arquitectura salen varios chips.
= El SM es el bloque básico: núcleos CUDA, Tensor Cores, RT Core, registros, L1 y texturas.
= 2 SM forman un TPC; varios TPC, un GPC; varios GPC, el chip.
= Núcleos CUDA = SM × 128 en las arquitecturas recientes de juegos.
= No se activan todos los SM para aprovechar chips con defectos.
= Los SM de centros de datos priorizan IA y FP64.
& SM, Streaming Multiprocessor, GPC, TPC, núcleo CUDA, caché L1, memoria compartida, binning
`],
["6.4", "Núcleos CUDA: qué son y por qué su número engaña", 40, true, `
? Si una tarjeta tiene el doble de núcleos CUDA que otra, ¿será el doble de rápida?
> Definir qué es un núcleo CUDA.
> Explicar por qué el número de núcleos no basta para comparar tarjetas.
> Calcular los TFLOPS teóricos y entender sus límites.
## Qué es un «núcleo CUDA»
Un **núcleo CUDA** es, en realidad, una **unidad de cálculo** (ALU) capaz de hacer una operación de punto flotante de 32 bits por ciclo, normalmente una **multiplicación y suma combinadas** (FMA: a × b + c). No es un «núcleo» completo como el de una CPU: no tiene su propio control de instrucciones ni su caché; pertenece a un bloque del SM que lo controla junto con otros 31 o más. El nombre es en parte una decisión de **marketing**: «núcleo» suena más impresionante que «unidad aritmética».
## TFLOPS teóricos
Con el número de núcleos y la frecuencia se calcula el rendimiento máximo teórico en FP32:
- TFLOPS = núcleos × 2 (la FMA cuenta como 2 operaciones) × frecuencia en GHz ÷ 1.000.
- RTX 5090: 21.760 × 2 × 2,41 ÷ 1.000 ≈ **104,8 TFLOPS**.
- RTX 4090: 16.384 × 2 × 2,52 ÷ 1.000 ≈ **82,6 TFLOPS**.
Pero en juegos la 5090 no es un 27 % más rápida en todos los casos, ni la 4090 es el doble de rápida que tarjetas con la mitad de TFLOPS. ¿Por qué?
## Por qué el número engaña
- **Cambios de arquitectura.** En Ampere (RTX 30), NVIDIA permitió que la mitad de las unidades hiciera FP32 **o** cálculos con enteros. Así pudo anunciar el doble de núcleos CUDA (la RTX 3080 tiene 8.704 frente a 4.352 de la RTX 2080 Ti), pero en juegos la ganancia fue de alrededor de un 30 %, porque los juegos también usan muchas operaciones con enteros.
- **Memoria.** Si los núcleos no reciben datos a tiempo, se quedan quietos. El **ancho de banda** y la caché pesan mucho (Módulo 7).
- **Otras unidades.** El rendimiento depende también de ROP, unidades de textura, RT Cores, Tensor Cores y el rasterizador.
- **La CPU y el software.** Un cuello de botella en la CPU o un juego mal optimizado limitan cualquier GPU.
- **Frecuencia real.** La GPU sube y baja su frecuencia según la temperatura y el consumo (GPU Boost).
## Entre marcas, todavía menos
AMD llama a sus unidades **procesadores de flujo** (*stream processors*) y en RDNA 3 algunas pueden ejecutar dos instrucciones a la vez; Intel habla de **núcleos Xe** que contienen motores vectoriales. Comparar «núcleos» entre NVIDIA, AMD e Intel no tiene sentido: cada uno cuenta distinto.
## ¿Cómo comparar entonces?
Con **pruebas reales** (*benchmarks*) en los programas y juegos que vas a usar, a la resolución que vas a usar, medidas por reseñas independientes (lección 18.3). Los TFLOPS sirven para comparar dentro de una misma arquitectura o para estimar límites, no para predecir FPS.
! Núcleo CUDA | Unidad aritmética que hace una operación FP32 (normalmente una FMA) por ciclo, controlada en grupos dentro de un SM. Su número multiplicado por 2 y por la frecuencia da los TFLOPS teóricos, pero no predice el rendimiento real en juegos ni sirve para comparar marcas.
@ En la caja de la «RTX Ejemplo» dirá «5.888 núcleos CUDA» y «unos 29 TFLOPS». Su equipo de marketing quiere poner esos números grandes; su equipo técnico insiste en publicar también pruebas reales en juegos.
# La «duplicación» de Ampere | En septiembre de 2020, NVIDIA presentó la RTX 3080 con 8.704 núcleos CUDA, el doble que la RTX 2080 Ti, gracias a que el nuevo SM podía hacer dos operaciones FP32 por ciclo en uno de sus caminos de datos. Las reseñas independientes midieron en juegos una mejora típica de entre 25 y 35 % sobre la 2080 Ti en 4K, lejos del doble. | Documento técnico de NVIDIA Ampere GA102 (2020) y reseñas de Digital Foundry, TechPowerUp y Gamers Nexus (septiembre de 2020).
% Núcleos, frecuencia y TFLOPS | 2025 | Especificaciones de NVIDIA; cálculo: núcleos × 2 × GHz de impulso ÷ 1.000
| Tarjeta | Núcleos CUDA | GHz de impulso | TFLOPS FP32 |
| RTX 2080 Ti | 4.352 | 1,545 | 13,4 |
| RTX 3080 | 8.704 | 1,71 | 29,8 |
| RTX 4090 | 16.384 | 2,52 | 82,6 |
| RTX 5090 | 21.760 | 2,41 | 104,8 |
~ «El doble de núcleos es el doble de FPS.» Influyen la memoria, otras unidades, la CPU y la arquitectura.
~ «Un núcleo CUDA es como un núcleo de CPU.» Es una unidad aritmética mucho más simple.
~ «Se pueden comparar núcleos entre NVIDIA y AMD.» Cada fabricante cuenta sus unidades distinto.
* Calcula los TFLOPS FP32 de una tarjeta con 10.752 núcleos a 2,62 GHz (RTX 5080). Compara con la RTX 5090 (104,8 TFLOPS). ¿Esperarías que la 5090 sea exactamente un 86 % más rápida en juegos? | 10.752 × 2 × 2,62 ÷ 1.000 ≈ 56,3 TFLOPS. La 5090 tiene un 86 % más de TFLOPS, pero en juegos suele ser alrededor de 40–60 % más rápida, según el juego y la resolución, por límites de CPU, memoria y otras unidades.
N: Calcula los TFLOPS FP32 de una GPU con 8.000 núcleos CUDA a 2,0 GHz (núcleos × 2 × GHz ÷ 1.000). | 32 | 1 | TFLOPS | 8.000 × 2 × 2 ÷ 1.000 = 32 TFLOPS.
Q: ¿Qué es en realidad un núcleo CUDA? | Un núcleo completo como el de una CPU | *Una unidad aritmética que hace una operación FP32 por ciclo | Un ventilador | Un tipo de memoria | Pertenece a un bloque del SM.
VF: En Ampere el número de núcleos CUDA se duplicó, pero el rendimiento en juegos aumentó mucho menos que el doble. | V | Alrededor de un 30 % frente a la generación anterior.
Q: ¿Cuál es la mejor forma de comparar dos tarjetas para juegos? | Contar núcleos | Comparar TFLOPS | *Ver pruebas reales en los juegos y resoluciones que usarás | Comparar el tamaño de la caja | Los benchmarks independientes reflejan el rendimiento real.
Q: ¿Por qué no tiene sentido comparar «núcleos» de NVIDIA con los de AMD? | Porque AMD no tiene núcleos | *Porque cada fabricante define y cuenta sus unidades de forma distinta | Porque son ilegales | Porque AMD usa otra electricidad | Procesadores de flujo, núcleos CUDA y núcleos Xe no son equivalentes.
= Un núcleo CUDA es una unidad aritmética FP32, no un núcleo completo.
= TFLOPS = núcleos × 2 × GHz ÷ 1.000 (teórico).
= El número de núcleos no predice los FPS: influyen memoria, otras unidades y CPU.
= No se pueden comparar núcleos entre marcas.
= Para comparar, usa pruebas reales e independientes.
& núcleo CUDA, FMA, TFLOPS, procesador de flujo, GPU Boost, benchmark, frecuencia
`],
["6.5", "Registros, caché L1/L2 y jerarquía de memoria", 40, false, `
? ¿Por qué una GPU tiene varias memorias distintas dentro del chip si ya tiene VRAM?
> Describir la jerarquía de memoria de una GPU.
> Explicar qué es una caché y por qué acelera el trabajo.
> Relacionar el tamaño de la caché L2 con el rendimiento y el costo del chip.
## El problema: la memoria es lenta comparada con el cálculo
Un núcleo puede hacer una operación por ciclo, pero traer un dato de la VRAM tarda **cientos de ciclos** y consume mucha más energía que el cálculo mismo. Si cada operación tuviera que esperar a la VRAM, la GPU pasaría casi todo el tiempo quieta. La solución es una **jerarquía de memoria**: memorias pequeñas y rapidísimas cerca de los núcleos, y memorias grandes y más lentas lejos.
[[memoria]]
## Los niveles
- **Registros.** Dentro de cada SM. Cada hilo tiene los suyos. Acceso en ~1 ciclo. Un SM moderno tiene 256 KB de registros; una GPU grande, decenas de MB en total.
- **Caché L1 y memoria compartida.** También dentro de cada SM (128 KB en Ada; hasta 256 KB combinados en Hopper). La **memoria compartida** la controla el programador: los hilos de un bloque la usan para compartir datos y no ir a la VRAM. La **L1** la administra el hardware automáticamente.
- **Caché L2.** Compartida por todo el chip. Es mucho más grande: la RTX 4090 tiene 72 MB y la RTX 5090, 96 MB; la H100, 50 MB. Acceso en cientos de ciclos menos que la VRAM.
- **VRAM.** GDDR o HBM, fuera del die, con gigabytes de capacidad (Módulo 7).
- **RAM del sistema.** Al otro lado del PCIe, mucho más lenta para la GPU.
## Cómo funciona una caché
Una **caché** guarda copias de los datos usados recientemente o que están cerca de ellos. Los programas suelen reutilizar datos (**localidad temporal**) y usar datos vecinos (**localidad espacial**). Si el dato buscado está en la caché (un **acierto**), se obtiene rápido; si no (un **fallo**), hay que ir al nivel siguiente. Una buena tasa de aciertos multiplica el rendimiento efectivo y reduce el consumo.
## La caché grande como estrategia
En 2020, AMD introdujo en sus Radeon RX 6000 la **Infinity Cache**, una caché de 128 MB que le permitió usar un bus de memoria más estrecho (y más barato). NVIDIA siguió una estrategia parecida en Ada Lovelace (2022): aumentó la L2 de 6 MB en la RTX 3090 a 72 MB en la RTX 4090. Así, muchos accesos se resuelven dentro del chip. El problema: la memoria SRAM de la caché ocupa mucho espacio y casi no se encoge con los nodos nuevos, así que una caché grande **encarece el chip**.
## La SRAM ya no se encoge
La **SRAM** (memoria estática con la que se hacen registros y cachés) usa 6 transistores por bit. En los nodos más recientes, la lógica sigue encogiéndose, pero la SRAM casi no: TSMC N3E tiene prácticamente la misma densidad de SRAM que N5. Por eso las empresas exploran apilar caché encima del chip (como hace AMD con su 3D V-Cache en procesadores) o ponerla en chiplets separados.
! Jerarquía de memoria | Organización en niveles: registros → caché L1/memoria compartida → caché L2 → VRAM → RAM del sistema. Cuanto más cerca del núcleo, más rápida, pequeña y cara. Las cachés aprovechan que los programas reutilizan datos para evitar viajes lentos a la VRAM.
@ El chip EX104 de la «RTX Ejemplo» tendrá 48 MB de caché L2. Los ingenieros discutieron mucho: más caché mejoraría el rendimiento en 1440p, pero cada megabyte extra agranda el chip y lo encarece.
# El salto de la L2 en Ada Lovelace | El documento técnico de Ada Lovelace (2022) indica que el chip AD102 tiene hasta 96 MB de caché L2, frente a 6 MB del GA102 de la generación anterior. La RTX 4090 activa 72 MB. NVIDIA explicó que esto reduce el tráfico hacia la memoria y mejora la eficiencia. | NVIDIA, «NVIDIA Ada GPU Architecture», documento técnico (2022).
% Caché L2 en GPU recientes | 2025 | Especificaciones de NVIDIA y AMD
| GPU | Caché L2 (o última caché) |
| RTX 3090 | 6 MB |
| Radeon RX 6900 XT | 128 MB (Infinity Cache) |
| RTX 4090 | 72 MB |
| H100 | 50 MB |
| RTX 5090 | 96 MB |
~ «La caché es lo mismo que la VRAM.» La caché está dentro del chip y es mucho más pequeña y rápida.
~ «Más caché siempre compensa menos ancho de banda.» Ayuda mucho, pero si los datos no caben, se vuelve a la VRAM.
~ «Todo se encoge igual en un nodo nuevo.» La SRAM se encoge mucho menos que la lógica.
* Si un acceso a la L2 tarda 200 ciclos y uno a la VRAM 600, calcula el tiempo promedio de acceso con una tasa de aciertos en L2 del 50 % y del 80 %. | 50 %: 0,5 × 200 + 0,5 × (200 + 600) = 100 + 400 = 500 ciclos. 80 %: 0,8 × 200 + 0,2 × 800 = 160 + 160 = 320 ciclos. Subir la tasa de aciertos reduce el tiempo promedio en un 36 %.
O: Ordena las memorias de la más rápida a la más lenta para la GPU. | Registros ; Caché L1 ; Caché L2 ; VRAM ; RAM del sistema | Cuanto más cerca del núcleo, más rápida.
Q: ¿Qué es una caché? | Un ventilador | *Una memoria pequeña y rápida que guarda copias de datos usados recientemente | Un tipo de monitor | Un programa antivirus | Aprovecha la localidad de los datos.
VF: La memoria compartida de un SM la controla el programador para que los hilos de un bloque compartan datos. | V | Es distinta de la L1, que la administra el hardware.
Q: ¿Por qué una caché grande encarece el chip? | Porque usa oro | *Porque la SRAM ocupa mucho espacio y casi no se encoge en los nodos nuevos | Porque necesita otro ventilador | Porque se compra aparte | La SRAM usa 6 transistores por bit.
Q: ¿Qué empresa introdujo la Infinity Cache en sus GPU Radeon en 2020? | NVIDIA | Intel | *AMD | Apple | AMD la usó en las RX 6000.
= La memoria es lenta frente al cálculo; por eso hay una jerarquía.
= Registros, L1/compartida, L2, VRAM y RAM del sistema, de más rápida a más lenta.
= Las cachés aprovechan la localidad de los datos.
= AMD y NVIDIA aumentaron mucho la caché desde 2020.
= La SRAM casi no se encoge: la caché grande encarece el chip.
& caché, registro, memoria compartida, caché L2, SRAM, Infinity Cache, jerarquía de memoria, latencia
`],
["6.6", "Unidades fijas: texturas (TMU), ROP, codificadores de video", 35, false, `
? ¿Por qué no hacer todo con núcleos programables, si son tan flexibles?
> Explicar qué son las unidades de función fija y por qué existen.
> Describir el trabajo de las TMU, las ROP y el motor de video.
> Reconocer otras unidades fijas de las GPU modernas.
## Flexibles contra especializadas
Los núcleos programables pueden hacer cualquier cálculo, pero eso tiene un costo: necesitan leer instrucciones, registros y control. Una **unidad de función fija** está diseñada para una sola tarea, con circuitos a la medida; hace esa tarea con **muchos menos transistores y mucha menos energía**. Las GPU combinan ambos tipos: núcleos para lo variable y unidades fijas para lo que siempre se hace igual y en enormes cantidades.
## Unidades de textura (TMU)
Una **textura** es una imagen que se «pega» sobre una superficie 3D. Pero los píxeles de la pantalla casi nunca coinciden exactamente con los de la textura: un muro lejano cubre pocos píxeles con una textura enorme, y uno cercano, muchos píxeles con pocos texeles (píxeles de textura). Las **TMU** (*Texture Mapping Units*) leen la textura y la **filtran**: mezclan varios texeles vecinos (filtrado bilineal o trilineal) y, para superficies inclinadas, toman muchas muestras (**filtrado anisotrópico**) para que no se vean borrosas ni con parpadeos. También descomprimen texturas comprimidas. Cada SM moderno tiene 4 TMU.
## ROP
Las **ROP** hacen el último paso del pipeline: prueba de profundidad, mezcla de transparencias y escritura del píxel en la memoria, además del **antialiasing por multimuestreo** (MSAA). La RTX 4090 tiene 176 ROP. El número de ROP limita cuántos píxeles por segundo puede escribir la GPU (la «tasa de relleno»).
## Motor de video
Como vimos en la lección 2.4, el **NVENC** (codificador) y el **NVDEC** (decodificador) comprimen y descomprimen video con circuitos dedicados. Ocupan poco espacio y liberan a los núcleos. Las GPU de centros de datos como la H100 incluyen varios decodificadores para procesar videos e imágenes que alimentan a la IA.
## Otras unidades fijas
- **Motor de pantalla:** genera las señales para HDMI y DisplayPort, maneja varios monitores, frecuencias altas y HDR.
- **Rasterizador** y unidades de geometría (en cada GPC).
- **Acelerador de flujo óptico** (*optical flow*), en Ada Lovelace: calcula el movimiento entre fotogramas para la generación de fotogramas de DLSS 3.
- **RT Cores y Tensor Cores:** técnicamente son unidades especializadas, aunque más flexibles; las veremos en el Módulo 8.
- **Motores de copia:** mueven datos entre la memoria del sistema y la VRAM sin ocupar a los núcleos.
## La tendencia
Con el fin del escalado de Dennard (lección 5.6), la especialización se volvió clave: cada watt cuenta. Por eso las GPU modernas añaden unidades dedicadas para trazado de rayos, IA, video y compresión. A esta idea se le conoce a veces como **silicio oscuro**: no todo el chip se usa al mismo tiempo, pero cada parte hace su tarea con máxima eficiencia cuando se necesita.
! Unidad de función fija | Circuito diseñado para una sola tarea (filtrar texturas, escribir píxeles, codificar video), mucho más eficiente en espacio y energía que hacerla con núcleos programables. Las GPU combinan núcleos flexibles con unidades fijas.
@ El plano del chip EX104 de la «RTX Ejemplo» incluye 184 TMU, 96 ROP, un NVENC con AV1, dos NVDEC y un motor de pantalla con cuatro salidas. Ocupan poco espacio, pero sin ellas la tarjeta no serviría para jugar ni para transmitir.
# El acelerador de flujo óptico | En el documento técnico de Ada Lovelace (2022), NVIDIA explicó que DLSS 3 usa un acelerador de flujo óptico de función fija para estimar el movimiento de los píxeles entre dos fotogramas y generar uno intermedio con IA. En DLSS 4 (RTX 50, 2025), parte de ese trabajo pasó a un modelo de IA ejecutado en los Tensor Cores. | NVIDIA, documento técnico de Ada (2022) y anuncio de DLSS 4 (enero de 2025).
% Unidades fijas de dos tarjetas | 2025 | Especificaciones de NVIDIA
| Unidad | RTX 4090 | RTX 5090 |
| TMU | 512 | 680 |
| ROP | 176 | 176 |
| Codificadores NVENC | 2 | 3 |
| Decodificadores NVDEC | 1 | 2 |
~ «Todo lo que hace una GPU es programable.» Muchas tareas usan unidades fijas muy eficientes.
~ «Las unidades fijas son tecnología vieja.» Las GPU modernas añaden cada vez más unidades especializadas.
~ «Las texturas se pegan tal cual, sin cálculos.» Hay que filtrarlas para que no se vean borrosas o con parpadeos.
* Explica con un ejemplo de la vida diaria la diferencia entre una herramienta general y una especializada, y relaciónalo con los núcleos CUDA y las TMU. | Ejemplo: una navaja multiusos sirve para todo, pero para pelar mil papas es mejor un pelapapas. Los núcleos CUDA son la navaja (hacen cualquier cálculo); las TMU son el pelapapas (solo filtran texturas, pero lo hacen rapidísimo y gastando poco).
Q: ¿Qué hacen las TMU? | Codifican video | *Leen y filtran texturas | Enfrían el chip | Conectan el monitor | Texture Mapping Units.
Q: ¿Por qué existen las unidades de función fija? | Porque son más bonitas | *Porque hacen una tarea con menos transistores y energía que los núcleos programables | Porque los núcleos no funcionan | Porque lo exige Windows | Son muy eficientes para tareas repetitivas.
VF: El filtrado anisotrópico ayuda a que las superficies inclinadas no se vean borrosas. | V | Toma varias muestras de la textura.
Q: ¿Qué unidad fija introdujo Ada Lovelace para la generación de fotogramas de DLSS 3? | ROP | *Acelerador de flujo óptico | NVENC | TMU | Calcula el movimiento entre fotogramas.
Q: ¿Qué limita principalmente el número de ROP? | El sonido | *Cuántos píxeles por segundo puede escribir la GPU (tasa de relleno) | La temperatura | El tamaño de la caja | Las ROP escriben los píxeles finales.
= Las unidades fijas hacen una tarea con máxima eficiencia.
= Las TMU leen y filtran texturas.
= Las ROP hacen las pruebas finales y escriben los píxeles.
= NVENC, NVDEC y el motor de pantalla manejan el video.
= La especialización es clave tras el fin del escalado de Dennard.
& unidad de función fija, TMU, ROP, textura, filtrado anisotrópico, NVENC, flujo óptico, tasa de relleno
`],
["6.7", "Leer un diagrama de bloques real (AD102 y GB202)", 45, false, `
? ¿Qué puedes aprender de un chip solo mirando su diagrama de bloques?
> Interpretar el diagrama de bloques de una GPU real.
> Comparar los chips AD102 y GB202 con sus cifras principales.
> Relacionar las partes del diagrama con el rendimiento y el costo.
## Qué es un diagrama de bloques
Los fabricantes publican **diagramas de bloques**: dibujos simplificados que muestran cómo se organiza el chip. No muestran transistores, sino las grandes piezas: GPC, SM, caché L2, controladores de memoria, motor de video, interfaz PCIe. NVIDIA los incluye en sus **documentos técnicos** (*whitepapers*) de cada arquitectura. Aprender a leerlos te permite entender una GPU mejor que cualquier anuncio.
## El AD102 (Ada Lovelace, 2022)
Según su documento técnico, el AD102 completo tiene:
- **12 GPC**, cada uno con 6 TPC (12 SM): **144 SM** en total.
- **18.432 núcleos CUDA** (144 × 128), 576 Tensor Cores y 144 RT Cores.
- **96 MB de caché L2** en el centro del chip.
- **12 controladores de memoria de 32 bits** = bus de **384 bits** para GDDR6X.
- 76.300 millones de transistores en **608,5 mm²**, fabricado en TSMC 4N.
La RTX 4090 usa una versión recortada: 128 SM y 72 MB de L2.
## El GB202 (Blackwell, 2025)
El GB202 completo tiene:
- **12 GPC** con 16 SM cada uno: **192 SM**.
- **24.576 núcleos CUDA**, 768 Tensor Cores de 5.ª generación y 192 RT Cores de 4.ª generación.
- **128 MB de L2**.
- **16 controladores de 32 bits** = bus de **512 bits** para **GDDR7**.
- 92.200 millones de transistores en unos **750 mm²**, en TSMC 4NP.
La RTX 5090 activa 170 SM y 96 MB de L2.
## Cómo leer la comparación
- El GB202 es **un 23 % más grande** en área (750 frente a 608,5 mm²) y tiene un **21 % más de transistores**: casi la misma densidad. El aumento vino de un **chip más grande**, no de un nodo más denso (ambos son de clase 5 nm).
- El bus pasa de 384 a **512 bits** y de GDDR6X a **GDDR7**: el ancho de banda de la RTX 5090 (1.792 GB/s) es un 78 % mayor que el de la 4090 (1.008 GB/s).
- La L2 crece, pero la proporción de caché por SM es parecida.
- Las mejoras por SM (Tensor Cores con FP4, RT Cores nuevos, mejor generación de fotogramas) no se ven en los números, sino en las descripciones del documento técnico.
## El plano físico
Además del diagrama lógico, a veces se publican **fotografías del die** (*die shots*) o reconstrucciones. Ahí se ve que los SM ocupan la mayor parte del área, que la L2 está en el centro y que los controladores de memoria y las interfaces están en los bordes, porque deben conectarse con el exterior del chip. Los bordes del chip son un recurso limitado: un bus de memoria más ancho exige más perímetro, y eso es una razón por la que los chips con bus de 512 bits son enormes.
! Diagrama de bloques | Dibujo simplificado de la organización de un chip (GPC, SM, caché, controladores de memoria, interfaces). Junto con las cifras de área, transistores y nodo, permite comparar generaciones y entender de dónde viene cada mejora.
@ El diagrama del EX104 de la «RTX Ejemplo» muestra 6 GPC, 48 SM, 48 MB de L2 en el centro y 8 controladores de memoria de 32 bits (bus de 256 bits) en los bordes. Con 380 mm², es la mitad de un GB202.
# Los documentos técnicos de NVIDIA | Con cada arquitectura, NVIDIA publica un documento técnico gratuito con diagramas de bloques, descripciones de los SM y especificaciones de cada chip, por ejemplo «NVIDIA Ada GPU Architecture» (2022) y «NVIDIA RTX Blackwell GPU Architecture» (2025). Son la fuente principal de las cifras de esta lección. | NVIDIA, documentos técnicos de Ada (2022) y Blackwell para GeForce (2025).
% AD102 frente a GB202 (chips completos) | 2025 | Documentos técnicos de NVIDIA
| Característica | AD102 | GB202 | Cambio |
| SM | 144 | 192 | +33 % |
| Núcleos CUDA | 18.432 | 24.576 | +33 % |
| Caché L2 | 96 MB | 128 MB | +33 % |
| Bus de memoria | 384 bits GDDR6X | 512 bits GDDR7 | +33 % de bus |
| Transistores | 76.300 millones | 92.200 millones | +21 % |
| Área | 608,5 mm² | unos 750 mm² | +23 % |
~ «Un chip más nuevo siempre es más denso.» GB202 tiene casi la misma densidad que AD102.
~ «El diagrama de bloques muestra los transistores.» Muestra los grandes bloques, no los transistores.
~ «La RTX 5090 usa el chip completo.» Usa 170 de 192 SM y 96 de 128 MB de L2.
* Con la tabla, calcula la densidad de AD102 y GB202 (millones de transistores ÷ mm²). ¿Qué conclusión sacas sobre de dónde vino la mejora de Blackwell para juegos? | AD102: 76.300 ÷ 608,5 ≈ 125 MTr/mm². GB202: 92.200 ÷ 750 ≈ 123 MTr/mm². La densidad es prácticamente igual: la mejora vino de un chip más grande, memoria GDDR7 con bus más ancho y mejoras de arquitectura (Tensor Cores, DLSS 4), no de un nodo más avanzado.
N: El GB202 tiene 16 controladores de memoria de 32 bits. ¿De cuántos bits es su bus? | 512 | 0 | bits | 16 × 32 = 512 bits.
Q: ¿Dónde suelen estar los controladores de memoria en el plano físico del chip? | En el centro | *En los bordes, para conectarse con el exterior | Debajo del disipador | Fuera del chip | Necesitan perímetro para conectarse con la VRAM.
VF: El GB202 es mucho más denso que el AD102 porque usa un nodo de 3 nm. | F | Ambos son de clase 5 nm y tienen casi la misma densidad.
Q: ¿Qué tipo de memoria usa el GB202? | GDDR6X | HBM3 | *GDDR7 | DDR5 | La RTX 5090 usa GDDR7 con bus de 512 bits.
Q: ¿Qué documento publica NVIDIA con los diagramas de bloques de cada arquitectura? | Su informe anual | *Un documento técnico (whitepaper) | Un manual de usuario de la tarjeta | Un comunicado de bolsa | Los whitepapers detallan la arquitectura.
= Un diagrama de bloques muestra la organización del chip.
= AD102: 144 SM, 96 MB de L2, bus de 384 bits, 608,5 mm².
= GB202: 192 SM, 128 MB de L2, bus de 512 bits GDDR7, unos 750 mm².
= Blackwell para juegos mejoró con un chip más grande, GDDR7 y arquitectura, no con densidad.
= Los controladores de memoria van en los bordes: un bus ancho exige un chip grande.
& diagrama de bloques, AD102, GB202, whitepaper, die shot, bus de memoria, GDDR7
`],
["6.8", "Cómo se diseña un chip: equipos, herramientas EDA (Synopsys, Cadence), verificación y tape-out", 50, true, `
? ¿Cuánto tiempo y cuántas personas hacen falta para diseñar una GPU nueva?
> Describir las etapas del diseño de un chip, de la especificación al tape-out.
> Explicar qué son las herramientas EDA y quién las fabrica.
> Valorar la importancia de la verificación y los costos del diseño.
## Un proyecto de años y miles de personas
Diseñar una GPU de alta gama toma **de 2 a 4 años** y participan **miles de ingenieros**: arquitectos, diseñadores de lógica, ingenieros de verificación, de diseño físico, de software y de pruebas. NVIDIA tenía unos 36.000 empleados al inicio de 2025, y la gran mayoría trabaja en investigación y desarrollo. Mientras una generación sale a la venta, la siguiente ya está casi terminada y la que sigue está en planos.
## Las etapas
- **1. Especificación y arquitectura.** Se define qué debe lograr el chip: rendimiento, consumo, tamaño, costo, funciones nuevas. Los arquitectos crean **modelos de rendimiento** en software y simulan juegos y cargas de IA para decidir cuántos SM, cuánta caché, qué memoria.
- **2. Diseño lógico (RTL).** Los ingenieros describen el circuito en un **lenguaje de descripción de hardware** como Verilog o SystemVerilog. Es como escribir código, pero lo que se describe son registros, sumadores y conexiones. A esto se le llama nivel de transferencia de registros (RTL).
- **3. Verificación.** Se comprueba que el RTL hace exactamente lo que debe, con millones de pruebas en **simuladores** y en **emuladores**: enormes máquinas que reproducen el chip en hardware reconfigurable para ejecutar programas reales (incluso arrancar Windows o un juego) antes de que exista el chip. La verificación consume a menudo **más de la mitad** del esfuerzo del proyecto.
- **4. Síntesis.** Un programa traduce el RTL a una red de puertas lógicas de la biblioteca de celdas del nodo elegido (por ejemplo, TSMC 4NP).
- **5. Diseño físico.** Se colocan millones de celdas en el plano del chip (*placement*) y se trazan las conexiones por más de 15 capas de metal (*routing*). Se verifica que las señales lleguen a tiempo (**cierre de tiempos**), que el consumo y el calor sean aceptables y que se cumplan las reglas de fabricación de la fundición.
- **6. Tape-out.** El diseño final se envía a la fundición en un archivo (formato GDSII u OASIS). El nombre viene de la época en que se mandaba en cintas magnéticas. Es un momento de celebración… y de nervios.
- **7. Primer silicio y puesta en marcha.** Semanas o meses después llegan los primeros chips. Los equipos los prueban en laboratorio (*bring-up*), buscan errores y, si hace falta, corrigen y hacen otro tape-out parcial (un *respin*), lo que cuesta millones y meses. Después vienen la validación, los drivers y la producción en volumen.
## Las herramientas EDA
Nadie diseña 90 mil millones de transistores a mano. Se usan programas de **automatización del diseño electrónico (EDA)**. El mercado lo dominan tres empresas: **Synopsys** y **Cadence** (EE. UU.) y **Siemens EDA** (antes Mentor Graphics, de Alemania). Sus licencias cuestan millones de dólares al año y son tan estratégicas que EE. UU. ha incluido estas herramientas en sus controles de exportación. Además, las fundiciones dan a sus clientes un **PDK** (kit de diseño del proceso) con las reglas y celdas de cada nodo.
## Cuánto cuesta
Diseñar un chip complejo en un nodo avanzado puede costar **cientos de millones de dólares** entre ingenieros, licencias, emuladores, prototipos y el juego de **máscaras** para la litografía (que en nodos de 5 o 3 nm cuesta decenas de millones por sí solo). Por eso solo unas pocas empresas pueden diseñar GPU de gama alta, y por eso es crucial que el primer silicio funcione. NVIDIA, por cierto, usa sus propias GPU y modelos de IA para acelerar partes de su proceso de diseño.
! Tape-out | Momento en que el diseño final de un chip se envía a la fundición para fabricar las máscaras y los primeros chips. Antes hay años de arquitectura, diseño RTL, verificación, síntesis y diseño físico con herramientas EDA (Synopsys, Cadence, Siemens EDA).
@ Hoy es el tape-out del chip EX104 de la «RTX Ejemplo». Después de tres años de trabajo, el archivo con el diseño viaja de California a Taiwán. En el Nivel 3 veremos qué hace TSMC con él.
# Emuladores para verificar | NVIDIA ha descrito públicamente que verifica sus GPU con emuladores de hardware de Cadence (familia Palladium) y que ejecuta software real, como drivers y juegos, sobre el diseño emulado meses antes del primer silicio. Cadence y Synopsys son, junto con Siemens EDA, los principales proveedores de herramientas EDA del mundo. | Comunicados de Cadence y NVIDIA; informes anuales de Synopsys y Cadence.
% Etapas del diseño de un chip y su duración aproximada | 2025 | Estimaciones de la industria (pueden traslaparse)
| Etapa | Duración aproximada |
| Arquitectura y especificación | 6–12 meses |
| Diseño RTL y verificación | 12–24 meses |
| Síntesis y diseño físico | 6–12 meses |
| Fabricación del primer silicio | 2–4 meses |
| Puesta en marcha y validación | 3–9 meses |
~ «Un chip se dibuja transistor por transistor.» Se describe en lenguajes de hardware y se genera con herramientas EDA.
~ «Si el chip tiene un error se arregla con una actualización.» Algunos errores sí; los de hardware pueden requerir un nuevo tape-out.
~ «La fundición diseña el chip.» La fundición fabrica; el diseño es del cliente (NVIDIA), con el PDK de la fundición.
* Ordena las etapas del diseño de un chip y escribe qué pasaría si se omitiera la verificación. | Orden: especificación → RTL → verificación → síntesis → diseño físico → tape-out → primer silicio. Sin verificación, el primer silicio probablemente tendría errores; habría que hacer otro tape-out (millones de dólares y meses de retraso), y la competencia podría adelantarse.
O: Ordena las etapas del diseño de un chip. | Especificación y arquitectura ; Diseño lógico RTL ; Verificación ; Síntesis y diseño físico ; Tape-out ; Primer silicio y puesta en marcha | Del concepto al chip real.
Q: ¿Qué es el tape-out? | El empaque del chip | *El envío del diseño final a la fundición | La venta en tienda | La prueba de un juego | Después se fabrican las máscaras y los primeros chips.
Q: ¿Cuál de estas empresas NO es un gran proveedor de herramientas EDA? | Synopsys | Cadence | Siemens EDA | *ASML | ASML fabrica máquinas de litografía.
VF: La verificación suele consumir más de la mitad del esfuerzo de diseño de un chip. | V | Encontrar errores antes de fabricar es crucial.
Q: ¿En qué lenguaje se describe la lógica de un chip? | HTML | *Verilog o SystemVerilog | Python | Excel | Son lenguajes de descripción de hardware.
= Diseñar una GPU toma 2–4 años y miles de ingenieros.
= Etapas: arquitectura, RTL, verificación, síntesis, diseño físico, tape-out y primer silicio.
= La verificación con simuladores y emuladores es la parte más costosa.
= Synopsys, Cadence y Siemens EDA dominan las herramientas de diseño.
= El diseño de un chip avanzado cuesta cientos de millones de dólares.
& tape-out, RTL, Verilog, verificación, emulador, EDA, Synopsys, Cadence, PDK, máscara
`]
  ],
  extra: ``
});
