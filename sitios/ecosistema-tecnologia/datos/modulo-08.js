registrarModulo({
  id: 8, nivel: 2, quizMin: 25,
  titulo: "Ray tracing, Tensor Cores y cómputo especializado",
  desc: "Las GPU modernas tienen unidades especiales para trazar rayos de luz y para multiplicar matrices. Aquí entiendes cómo funcionan, qué formatos numéricos usan, cómo leer (y desconfiar de) los TFLOPS y cómo se unen muchas GPU en un solo sistema.",
  objetivos: ["Comparar rasterización y trazado de rayos.", "Explicar qué hacen los RT Cores y los Tensor Cores.", "Diferenciar los formatos numéricos FP32, FP16, BF16, FP8, FP4 e INT8.", "Interpretar críticamente las cifras de TFLOPS y TOPS.", "Describir NVLink y los superchips Grace."],
  actividad: { min: 45, titulo: "Simulador de rayos de luz en 2D", herramienta: "rayos",
    texto: "Abre la herramienta «Rayos 2D». Coloca la luz en distintos lugares, cambia el número de rayos y los rebotes, y observa cuántos cálculos de intersección se necesitan.",
    pasos: ["Con 90 rayos y 0 rebotes, anota el número de cálculos.", "Sube a 1, 2 y 4 rebotes y anota cada vez.", "Sube a 720 rayos con 4 rebotes.", "Explica por qué el número de cálculos crece y relaciónalo con los RT Cores y con DLSS."],
    solucion: "Con 0 rebotes, cada rayo hace 1 prueba (90 cálculos). Con rebotes, los rayos que tocan espejos hacen pruebas adicionales: el total crece con cada rebote. Con 720 rayos y 4 rebotes, el número se multiplica. En un juego real hay millones de rayos por fotograma: por eso existen los RT Cores (que hacen las pruebas de intersección por hardware) y por eso se usa DLSS (que permite calcular menos rayos y reconstruir la imagen con IA)." },
  lecciones: [
["8.1", "Rasterización contra trazado de rayos", 45, true, `
? ¿Por qué los reflejos en los charcos de un juego de 2015 se veían «falsos» y los de un juego de 2025 parecen reales?
> Explicar cómo funcionan la rasterización y el trazado de rayos.
> Comparar sus ventajas, desventajas y costos.
> Describir el renderizado híbrido que usan los juegos actuales.
## Rasterización: proyectar triángulos
La **rasterización**, que vimos en el Módulo 6, toma cada triángulo de la escena y lo **proyecta** sobre la pantalla para saber qué píxeles cubre. Es rapidísima y las GPU llevan 30 años perfeccionándola. Pero tiene un problema de fondo: cada triángulo se dibuja casi sin saber qué hay alrededor. Para simular sombras, reflejos o luz que rebota, los programadores usan **trucos**: mapas de sombras, reflejos calculados solo con lo que se ve en pantalla (*screen-space reflections*), iluminación precalculada («horneada») en texturas. Funcionan, pero fallan en ciertos casos: un reflejo desaparece cuando el objeto sale de la pantalla, las sombras se ven duras o pixeladas, la luz no rebota de forma natural.
## Trazado de rayos: seguir la luz
El **trazado de rayos** (*ray tracing*) imita cómo funciona la luz real, pero al revés: desde la cámara se lanza un **rayo** por cada píxel. Se busca el primer objeto con el que choca; desde ese punto se lanzan nuevos rayos hacia las luces (para saber si hay sombra), en la dirección del reflejo o a través de materiales transparentes. Así, sombras, reflejos y refracciones salen de forma natural y correcta.
[[rayos]]
## El precio: muchísimos cálculos
Para cada rayo hay que averiguar con qué triángulo choca primero entre millones. Hacerlo «a lo bruto» sería imposible; se usan estructuras de aceleración (BVH, lección 8.2), pero aun así cada píxel puede necesitar varios rayos y cada rayo varias pruebas. El cine usa trazado de rayos desde hace décadas, con horas por fotograma. Para hacerlo en tiempo real, NVIDIA introdujo en 2018 los **RT Cores** con la arquitectura Turing (RTX 20). Microsoft añadió el trazado de rayos a DirectX 12 con **DXR** ese mismo año.
## Renderizado híbrido
Los juegos actuales usan **renderizado híbrido**: rasterización para la imagen base (rápida) y trazado de rayos para ciertos efectos (reflejos, sombras, iluminación global, oclusión ambiental). Además usan pocos rayos por píxel y un **quitarruido** (*denoiser*) que limpia la imagen, y escalado con IA (DLSS, FSR, XeSS) para recuperar FPS.
Algunos juegos ya ofrecen **trazado de trayectorias completo** (*path tracing*), donde toda la iluminación se calcula con rayos: por ejemplo, el modo «Overdrive» de *Cyberpunk 2077* (2023) o *Alan Wake 2*. Es tan exigente que solo es jugable en tarjetas de gama alta con DLSS y generación de fotogramas.
## ¿Vale la pena?
Depende del juego y de la tarjeta. En algunos títulos el trazado de rayos cambia mucho la imagen; en otros, apenas se nota y cuesta la mitad de los FPS. Las reseñas suelen probar las tarjetas con y sin trazado de rayos, y ahí es donde NVIDIA ha mantenido su mayor ventaja frente a AMD e Intel, aunque la distancia se redujo con las Radeon RX 9000 (2025).
! Rasterización y trazado de rayos | La rasterización proyecta triángulos sobre la pantalla (muy rápida, pero necesita trucos para luces y reflejos). El trazado de rayos sigue rayos de luz desde la cámara (realista, pero muy costoso). Los juegos actuales combinan ambos (renderizado híbrido) con quitarruido y escalado con IA.
@ La «RTX Ejemplo» tendrá RT Cores de nueva generación; con DLSS, sus diseñadores esperan que mueva trazado de rayos a 1440p por encima de 60 FPS en juegos exigentes.
# El primer GPU con trazado de rayos en tiempo real | En agosto de 2018, en la conferencia SIGGRAPH, NVIDIA presentó la arquitectura Turing y la llamó «la mayor innovación desde la invención de la GPU CUDA en 2006», por sus RT Cores capaces de calcular trazado de rayos en tiempo real. Las GeForce RTX 2080 y 2080 Ti salieron a la venta en septiembre de 2018. | Comunicado de NVIDIA, 13 de agosto de 2018.
% Rasterización frente a trazado de rayos | 2025 | Comparación general basada en documentación de DirectX y NVIDIA
| Aspecto | Rasterización | Trazado de rayos |
| Velocidad | Muy alta | Baja sin hardware especial |
| Sombras y reflejos | Con trucos aproximados | Naturales y correctos |
| Hardware dedicado | Rasterizador, ROP | RT Cores |
| Uso típico | Imagen base de todo juego | Efectos o iluminación completa |
~ «Con trazado de rayos el juego siempre se ve mucho mejor.» Depende de cómo se use; a veces la diferencia es pequeña.
~ «El trazado de rayos lo inventó NVIDIA.» Es una técnica de los años sesenta y setenta; NVIDIA lo aceleró en tiempo real.
~ «Los juegos con ray tracing ya no usan rasterización.» Casi todos usan renderizado híbrido.
* Juega o mira un video comparativo de un juego con trazado de rayos activado y desactivado. Anota tres diferencias visuales y cuánto cambian los FPS. | Diferencias típicas: reflejos que muestran objetos fuera de la pantalla, sombras suaves y con bordes realistas, luz que rebota y tiñe superficies cercanas. Los FPS suelen bajar entre un 30 y un 60 % sin escalado con IA.
Q: ¿Qué hace la rasterización? | Sigue rayos de luz | *Proyecta triángulos sobre la pantalla para saber qué píxeles cubren | Comprime video | Multiplica matrices | Es la técnica base de los juegos.
Q: ¿En qué año llegaron los RT Cores con la arquitectura Turing? | 2012 | 2016 | *2018 | 2022 | Con las RTX 20.
VF: La mayoría de los juegos actuales combinan rasterización y trazado de rayos. | V | Es el renderizado híbrido.
Q: ¿Qué es un denoiser en trazado de rayos? | Un ventilador silencioso | *Un filtro que limpia el ruido de una imagen hecha con pocos rayos | Un tipo de monitor | Un códec | Permite usar pocos rayos por píxel.
Q: ¿Qué técnica calcula toda la iluminación con rayos y se usa en el modo Overdrive de Cyberpunk 2077? | Rasterización | *Path tracing (trazado de trayectorias) | Mapa de sombras | Teselación | Es la forma más completa y exigente.
= La rasterización proyecta triángulos: rápida, pero con trucos para la luz.
= El trazado de rayos sigue la luz: realista, pero muy costoso.
= Los RT Cores (2018) lo hicieron posible en tiempo real.
= Los juegos usan renderizado híbrido, quitarruido y escalado con IA.
= El path tracing completo exige tarjetas de gama alta.
& rasterización, ray tracing, RT Core, path tracing, denoiser, DXR, renderizado híbrido
`],
["8.2", "RT Cores: estructuras BVH e intersecciones", 45, false, `
? ¿Cómo encuentra la GPU, entre millones de triángulos, el único con el que choca un rayo?
> Explicar qué es una estructura BVH y para qué sirve.
> Describir qué calculan los RT Cores.
> Conocer las mejoras de los RT Cores en Ada Lovelace y Blackwell.
## El problema de la búsqueda
Una escena puede tener **millones de triángulos**. Si para cada rayo hubiera que probar uno por uno con qué triángulo choca, serían billones de pruebas por fotograma. La solución es organizar la escena en una estructura que permita descartar rápido grandes regiones vacías.
## La BVH: cajas dentro de cajas
La **jerarquía de volúmenes envolventes** (BVH, *Bounding Volume Hierarchy*) es como un sistema de cajas de mudanza. Toda la escena cabe en una caja grande. Dentro hay cajas más pequeñas (una para cada edificio), dentro de esas, otras (una por piso), y así hasta llegar a cajas con unos pocos triángulos. Para trazar un rayo:
- Se prueba si el rayo atraviesa la caja grande. Si no, se descarta todo.
- Si sí, se prueban sus cajas hijas, y solo se baja por las que el rayo atraviesa.
- Al llegar al fondo, se prueban los pocos triángulos que quedan.
Así, en lugar de millones de pruebas, cada rayo necesita unas pocas decenas. La BVH la construye la GPU (o el controlador) cada vez que la escena cambia; para objetos que se mueven, se actualiza parcialmente en cada fotograma.
## Lo que hace el RT Core
El **RT Core** es una unidad dentro de cada SM que hace por hardware las dos pruebas más repetitivas:
- **Rayo contra caja** (¿el rayo atraviesa este volumen?).
- **Rayo contra triángulo** (¿el rayo choca con este triángulo, y dónde?).
y además **recorre la BVH** por sí solo. Mientras tanto, los núcleos CUDA quedan libres para calcular el color (el *shading*) del punto donde chocó el rayo. Sin RT Cores, las mismas pruebas se pueden hacer con núcleos normales, pero varias veces más lento.
## Las mejoras por generación
- **Turing (2018):** primera generación.
- **Ampere (2020):** el doble de velocidad en pruebas de triángulos y soporte para desenfoque de movimiento con rayos.
- **Ada Lovelace (2022):** **Opacity Micromaps** (acelera objetos con transparencias, como hojas de árboles), **Displaced Micro-Meshes** y **SER** (*Shader Execution Reordering*), que reordena los rayos para que los hilos de un warp que chocan con materiales parecidos se ejecuten juntos y haya menos divergencia (lección 6.2).
- **Blackwell (2025):** RT Cores de 4.ª generación con más velocidad de intersección y **RTX Mega Geometry**, para trazar rayos en escenas con muchísima más geometría, como las de Unreal Engine 5.
## Rayos y caos
Los rayos, a diferencia de los píxeles de la rasterización, rebotan en direcciones impredecibles: dos rayos vecinos pueden terminar en zonas muy distintas de la escena. Eso causa **divergencia** en los warps y accesos dispersos a la memoria, dos enemigos del rendimiento de una GPU. Gran parte de la ingeniería del trazado de rayos consiste en ordenar ese caos.
! BVH y RT Core | La BVH es una jerarquía de cajas que permite descartar rápido las partes de la escena que un rayo no toca. El RT Core recorre la BVH y calcula por hardware las intersecciones rayo-caja y rayo-triángulo, liberando a los núcleos CUDA.
@ El chip EX104 de la «RTX Ejemplo» tiene un RT Core por SM: 46 en la versión de venta. Cada uno hace miles de millones de pruebas de intersección por segundo.
# Shader Execution Reordering | En el documento técnico de Ada Lovelace (2022), NVIDIA describió SER como una técnica para reorganizar sobre la marcha el trabajo de sombreado de los rayos, y estimó mejoras de hasta 2 veces en cargas de trazado de rayos que lo usan, como el modo Overdrive de Cyberpunk 2077. | NVIDIA, «NVIDIA Ada GPU Architecture», documento técnico (2022).
% Generaciones de RT Cores | 2025 | Documentos técnicos de NVIDIA
| Generación | Arquitectura | Novedad |
| 1.ª | Turing (2018) | Intersecciones y recorrido de BVH por hardware |
| 2.ª | Ampere (2020) | El doble de pruebas de triángulos |
| 3.ª | Ada Lovelace (2022) | Opacity Micromaps, SER |
| 4.ª | Blackwell (2025) | RTX Mega Geometry, más velocidad |
~ «El RT Core calcula toda la imagen.» Solo calcula intersecciones y recorre la BVH; el color lo calculan los núcleos CUDA.
~ «Sin RT Cores no se puede trazar rayos.» Se puede, pero mucho más lento.
~ «La BVH es una textura.» Es una estructura de datos de cajas anidadas.
* Imagina una biblioteca con 1.000.000 de libros organizada en 10 pisos, 10 salas por piso, 10 estantes por sala, 10 repisas por estante y 1.000 libros por repisa. ¿Cuántos «pasos» necesitas para encontrar un libro si sabes la ubicación, frente a revisar libro por libro? Relaciónalo con la BVH. | Con la jerarquía: 1 piso + 1 sala + 1 estante + 1 repisa, y luego buscar entre 1.000 libros (o muchos menos si las repisas están ordenadas): unos pocos pasos más una búsqueda corta. Sin jerarquía, hasta 1.000.000 de revisiones. La BVH hace lo mismo con los triángulos.
Q: ¿Qué es una BVH? | Un tipo de memoria | *Una jerarquía de cajas que permite descartar rápido partes de la escena | Un ventilador | Un códec de video | Bounding Volume Hierarchy.
Q: ¿Qué calcula el RT Core? | El color de cada píxel | *Las intersecciones rayo-caja y rayo-triángulo y el recorrido de la BVH | Las texturas | El sonido | El color lo calculan los núcleos CUDA.
VF: SER (Shader Execution Reordering) reordena el trabajo para reducir la divergencia en los warps. | V | Lo introdujo Ada Lovelace.
Q: ¿Por qué los rayos causan problemas de rendimiento en una GPU? | Porque son de colores | *Porque rebotan en direcciones impredecibles y causan divergencia y accesos dispersos a la memoria | Porque no usan memoria | Porque son muy pocos | Rayos vecinos pueden ir a zonas muy distintas.
Q: ¿Qué tecnología de Blackwell ayuda a trazar rayos en escenas con muchísima geometría? | Optimus | *RTX Mega Geometry | GDDR6X | PhysX | Está pensada para escenas como las de Unreal Engine 5.
= Probar cada triángulo contra cada rayo sería imposible.
= La BVH organiza la escena en cajas anidadas para descartar rápido.
= El RT Core recorre la BVH y calcula intersecciones por hardware.
= Cada generación mejoró la velocidad y añadió técnicas como SER.
= El caos de los rayos (divergencia) es el gran reto del trazado de rayos.
& BVH, RT Core, intersección, SER, Opacity Micromap, RTX Mega Geometry, divergencia
`],
["8.3", "Tensor Cores: máquinas de multiplicar matrices", 45, true, `
? Si un núcleo CUDA ya multiplica números, ¿para qué crear una unidad que solo multiplica matrices?
> Explicar qué es una multiplicación de matrices y por qué domina la IA.
> Describir qué hace un Tensor Core y por qué es tan eficiente.
> Conocer la evolución de los Tensor Cores desde Volta hasta Blackwell.
## La operación de la IA
Una **matriz** es una tabla de números. Multiplicar dos matrices consiste en combinar filas de la primera con columnas de la segunda: cada número del resultado es una suma de productos. Para multiplicar dos matrices de 4 × 4 hacen falta 64 multiplicaciones y 48 sumas. En una red neuronal, cada capa multiplica la matriz de datos de entrada por la matriz de **pesos**. Un modelo de lenguaje grande hace **billones** de estas operaciones para generar cada palabra. Más del 90 % del trabajo de la IA moderna es multiplicar matrices.
## Qué hace un Tensor Core
Un **Tensor Core** es una unidad especializada que, en cada ciclo, hace una **multiplicación y suma de matrices pequeñas completas** (por ejemplo, D = A × B + C con bloques de 4 × 4 o más grandes), en lugar de una multiplicación a la vez como un núcleo CUDA. Al estar diseñado solo para eso:
- reutiliza los datos internamente sin ir y venir a los registros,
- usa formatos numéricos pequeños (FP16, BF16, FP8, FP4), que ocupan menos circuito,
- y hace **muchas más operaciones por ciclo y por watt**.
Una H100 hace unos 67 TFLOPS en FP32 con sus núcleos normales, pero unos 990 TFLOPS en FP16/BF16 densos con sus Tensor Cores: unas 15 veces más.
## La evolución
- **Volta (2017, V100):** primera generación; FP16 con acumulación en FP32.
- **Turing (2018):** llegan a GeForce; añaden INT8 e INT4 para inferencia. Permitieron **DLSS**.
- **Ampere (2020, A100):** **TF32** (un formato intermedio que acelera cálculos FP32 sin cambiar el programa), BF16 y **dispersión estructurada 2:4**: si la mitad de los pesos son cero en un patrón regular, se saltan y el rendimiento se duplica.
- **Hopper (2022, H100):** **FP8** y el **Transformer Engine**, que elige automáticamente entre FP8 y FP16 capa por capa para acelerar los modelos tipo *transformer*, base de los modelos de lenguaje.
- **Blackwell (2024–2025):** **FP4** (NVFP4) y FP6, con segunda generación del Transformer Engine. Duplica de nuevo el rendimiento de inferencia por chip.
## Tensor Cores en juegos
En las GeForce RTX, los Tensor Cores ejecutan las redes neuronales de **DLSS** (escalado, generación de fotogramas, reconstrucción de rayos), los efectos de NVIDIA Broadcast y modelos de IA locales. Las RTX 50 añaden **shaders neuronales**: pequeñas redes de IA dentro del pipeline gráfico para comprimir texturas o simular materiales.
## La competencia
AMD tiene unidades equivalentes llamadas **Matrix Cores** en sus GPU Instinct y aceleradores de IA en RDNA 3 y 4; Intel tiene **XMX**; Google construyó sus **TPU** casi enteras alrededor de una gran unidad de multiplicación de matrices (un *arreglo sistólico*). La idea es la misma: especializarse en la operación que más importa.
! Tensor Core | Unidad especializada que multiplica y suma matrices pequeñas completas en cada ciclo, usando formatos numéricos reducidos. Hace muchas más operaciones por ciclo y por watt que los núcleos CUDA, y es la base del rendimiento de NVIDIA en IA y de DLSS.
@ El chip EX104 de la «RTX Ejemplo» tiene 4 Tensor Cores por SM (184 en total). En juegos ejecutan DLSS; en manos de un estudiante, entrenan pequeñas redes neuronales.
# Los Tensor Cores de la V100 | En mayo de 2017, NVIDIA presentó la V100 (Volta) con 640 Tensor Cores y anunció 125 TFLOPS para aprendizaje profundo, frente a unos 15 TFLOPS FP32 de sus núcleos CUDA: más de 8 veces más para la operación que domina la IA. | Comunicado y documento técnico de NVIDIA Volta (2017).
% Rendimiento en IA por generación (densos, sin dispersión) | 2025 | Especificaciones de NVIDIA; cifras aproximadas por GPU
| GPU | Formato más rápido | TFLOPS aproximados |
| V100 (2017) | FP16 | 125 |
| A100 (2020) | FP16/BF16 | 312 |
| H100 SXM (2022) | FP8 | unos 1.980 |
| B200 (2024–2025) | FP4 | unos 9.000 |
~ «Los Tensor Cores solo sirven en centros de datos.» En las GeForce RTX ejecutan DLSS y modelos de IA locales.
~ «Un Tensor Core es un núcleo CUDA más rápido.» Es una unidad distinta, especializada en matrices.
~ «Comparar TFLOPS de IA entre generaciones es directo.» Cada generación anuncia su formato más pequeño; hay que comparar el mismo formato.
* Multiplica a mano estas matrices de 2 × 2: A = [[1, 2], [3, 4]] y B = [[5, 6], [7, 8]]. ¿Cuántas multiplicaciones hiciste? ¿Cuántas serían para matrices de 4 × 4? | Resultado: [[1×5+2×7, 1×6+2×8], [3×5+4×7, 3×6+4×8]] = [[19, 22], [43, 50]]. Se hicieron 8 multiplicaciones (n³ = 2³). Para 4 × 4: 4³ = 64 multiplicaciones. Un Tensor Core hace bloques así en un ciclo.
Q: ¿Qué operación hacen principalmente los Tensor Cores? | Filtrar texturas | *Multiplicar y sumar matrices | Codificar video | Trazar rayos | D = A × B + C con matrices pequeñas.
Q: ¿En qué arquitectura aparecieron los Tensor Cores? | Pascal | *Volta | Turing | Ampere | Volta, con la V100 en 2017.
VF: Más del 90 % del trabajo de la IA moderna consiste en multiplicar matrices. | V | Por eso existen unidades especializadas.
Q: ¿Qué formato numérico añadió Hopper con el Transformer Engine? | FP64 | FP32 | *FP8 | INT32 | Hopper introdujo FP8.
N: ¿Cuántas multiplicaciones hacen falta para multiplicar dos matrices de 4 × 4? | 64 | 0 | multiplicaciones | n³ = 4 × 4 × 4 = 64.
= La IA moderna es sobre todo multiplicación de matrices.
= Un Tensor Core multiplica matrices pequeñas completas por ciclo.
= Usa formatos pequeños y es mucho más eficiente que los núcleos CUDA.
= Evolución: FP16 (Volta), TF32 y dispersión (Ampere), FP8 (Hopper), FP4 (Blackwell).
= En juegos ejecutan DLSS; AMD, Intel y Google tienen unidades equivalentes.
& Tensor Core, matriz, multiplicación de matrices, Transformer Engine, FP8, FP4, dispersión, TPU
`],
["8.4", "Formatos numéricos: FP32, FP16, BF16, FP8, FP4, INT8", 45, false, `
? ¿Por qué la IA puede funcionar bien con números de solo 4 bits, si la ciencia necesita 64?
> Explicar la estructura de un número de punto flotante (signo, exponente, mantisa).
> Comparar los formatos FP64, FP32, FP16, BF16, FP8, FP4 e INT8.
> Relacionar el formato con la precisión, la memoria y la velocidad.
## Tres partes de un número flotante
Un número de **punto flotante** se guarda en tres partes, como la notación científica:
- **Signo** (1 bit): positivo o negativo.
- **Exponente**: la «escala» del número; define qué tan grande o pequeño puede ser (el **rango**).
- **Mantisa**: los dígitos significativos; define cuántos decimales confiables tiene (la **precisión**).
Más bits de exponente = más rango; más bits de mantisa = más precisión. Menos bits en total = menos memoria y circuitos más pequeños y rápidos.
## Los formatos
- **FP64** (doble precisión, 64 bits: 11 de exponente, 52 de mantisa): unos 15–16 dígitos decimales. Para simulaciones científicas donde los errores se acumulan.
- **FP32** (simple, 32 bits: 8 y 23): unos 7 dígitos. Estándar en gráficos y en el entrenamiento clásico.
- **FP16** (media, 16 bits: 5 y 10): unos 3 dígitos y rango pequeño (hasta 65.504). Útil en gráficos y en IA, pero los números muy grandes o muy pequeños se salen del rango.
- **BF16** (*brain float*, 16 bits: 8 y 7): inventado por Google Brain. Tiene el **mismo rango que FP32** pero menos precisión. Muy popular para entrenar, porque evita desbordamientos.
- **TF32** (19 bits efectivos: 8 y 10): formato interno de los Tensor Cores desde Ampere.
- **FP8** (8 bits, en dos variantes: E4M3 y E5M2): introducido en Hopper para entrenar e inferir modelos de lenguaje.
- **FP4** (4 bits: 1 de signo, 2 de exponente, 1 de mantisa): ¡solo 16 valores posibles! NVIDIA lo usa en Blackwell con un **factor de escala** compartido por cada bloque de valores (NVFP4), para inferencia.
- **INT8 / INT4** (enteros de 8 y 4 bits): sin exponente; se usan con factores de escala para inferencia cuantizada.
## ¿Por qué la IA tolera tan poca precisión?
Una red neuronal tiene millones o miles de millones de pesos y sus resultados dependen de **muchísimas** sumas. Los errores pequeños de cada peso tienden a compensarse, y la red es **robusta al ruido**: no necesita que cada número sea exacto, igual que una foto pixelada se sigue reconociendo. Además, las técnicas de **cuantización** y los factores de escala por bloque mantienen la mayor parte de la calidad. Eso sí: el entrenamiento suele necesitar más precisión que la inferencia, y algunas partes (como las sumas acumuladas) se hacen en formatos más grandes.
## La ganancia
Cada vez que se reduce el formato a la mitad:
- el modelo ocupa la **mitad de memoria** y de ancho de banda;
- los Tensor Cores pueden hacer aproximadamente el **doble de operaciones** por ciclo.
Por eso NVIDIA anuncia saltos enormes de rendimiento en IA en cada generación: parte viene de mejores chips y parte de usar formatos más pequeños. Al comparar, hay que ver **qué formato** se está usando.
! Formato numérico | Manera de representar números con un número fijo de bits. Más bits (FP64, FP32) dan precisión y rango; menos bits (FP16, BF16, FP8, FP4, INT8) ahorran memoria y multiplican la velocidad. La IA tolera formatos pequeños; la ciencia suele necesitar FP64.
@ Cuando la «RTX Ejemplo» ejecuta DLSS, sus Tensor Cores trabajan con FP8 y FP4; cuando dibuja el juego, sus núcleos usan FP32 y FP16. La misma tarjeta usa formatos distintos para cada trabajo.
# El formato BF16 | El formato bfloat16 fue creado por el equipo Google Brain y se usó en las TPU de Google desde 2018; después lo adoptaron Intel, NVIDIA (desde Ampere) y AMD. Conserva los 8 bits de exponente de FP32, lo que evita los desbordamientos típicos de FP16 al entrenar redes neuronales. | Documentación de Google Cloud TPU y especificaciones de NVIDIA Ampere (2020).
% Formatos de punto flotante | 2025 | IEEE 754, documentación de NVIDIA y Google
| Formato | Bits totales | Exponente | Mantisa | Uso típico |
| FP64 | 64 | 11 | 52 | Ciencia |
| FP32 | 32 | 8 | 23 | Gráficos, entrenamiento clásico |
| FP16 | 16 | 5 | 10 | Gráficos, IA |
| BF16 | 16 | 8 | 7 | Entrenamiento de IA |
| FP8 (E4M3) | 8 | 4 | 3 | Entrenamiento e inferencia |
| FP4 (E2M1) | 4 | 2 | 1 | Inferencia |
~ «Menos bits siempre arruina el resultado.» En IA, con buenas técnicas, la pérdida suele ser pequeña.
~ «FP16 y BF16 son iguales porque ambos tienen 16 bits.» Reparten los bits distinto: BF16 tiene más rango, FP16 más precisión.
~ «Las cifras de IA de cada generación se comparan directamente.» Hay que comparar el mismo formato.
* Un modelo tiene 70 mil millones de parámetros. Calcula cuánta memoria ocupan sus pesos en FP32, FP16, FP8 y FP4. | FP32: 70 × 4 = 280 GB. FP16: 140 GB. FP8: 70 GB. FP4: 35 GB. Cada reducción a la mitad del formato reduce a la mitad la memoria.
Q: ¿Qué parte de un número flotante define su rango (qué tan grande o pequeño puede ser)? | El signo | *El exponente | La mantisa | El color | Más bits de exponente, más rango.
Q: ¿Qué ventaja tiene BF16 frente a FP16? | Más precisión | *El mismo rango que FP32, lo que evita desbordamientos | Ocupa menos bits | Es más antiguo | BF16 tiene 8 bits de exponente.
VF: Un número FP4 solo puede representar 16 valores distintos. | V | 4 bits = 2⁴ = 16 combinaciones; por eso se usa con factores de escala.
N: ¿Cuántos GB ocupan los pesos de un modelo de 70 mil millones de parámetros en FP8 (1 byte)? | 70 | 1 | GB | 70 × 1 = 70 GB.
Q: ¿Por qué la IA tolera formatos de poca precisión? | Porque no usa números | *Porque sus resultados dependen de muchísimas sumas y los errores pequeños tienden a compensarse | Porque siempre usa FP64 | Porque lo exige la ley | Las redes son robustas al ruido.
= Un flotante tiene signo, exponente (rango) y mantisa (precisión).
= FP64 para ciencia, FP32 y FP16 para gráficos, BF16 y FP8 para entrenar, FP4 e INT para inferir.
= La IA tolera poca precisión gracias a la cantidad de operaciones y a la cuantización.
= Reducir el formato a la mitad ahorra memoria y duplica la velocidad en Tensor Cores.
= Al comparar cifras de IA, hay que mirar el formato.
& punto flotante, exponente, mantisa, FP64, FP32, FP16, BF16, FP8, FP4, INT8, cuantización
`],
["8.5", "TFLOPS y TOPS: cómo leer (y desconfiar de) las cifras", 40, false, `
? Si una GPU anuncia «3.352 TOPS de IA», ¿qué significa ese número y cuándo lo vas a ver en la práctica?
> Definir FLOPS, TFLOPS y TOPS.
> Identificar las condiciones en que se calculan las cifras de los fabricantes.
> Usar fuentes y pruebas independientes para comparar.
## Qué miden
- **FLOPS:** operaciones de punto flotante por segundo. Un **TFLOPS** es un billón (10¹²) de operaciones por segundo; un **PFLOPS**, mil billones (10¹⁵); un **EFLOPS**, un trillón (10¹⁸).
- **TOPS:** billones de operaciones por segundo, normalmente con **enteros** (INT8) o formatos de IA pequeños. Se usa mucho para las unidades de IA (NPU) de celulares y PC.
Son cifras **teóricas máximas**: lo que haría el chip si todas sus unidades trabajaran sin parar, a su frecuencia máxima, con datos perfectamente disponibles.
## Cómo se calculan
Para los núcleos CUDA: núcleos × 2 × frecuencia. Para los Tensor Cores, el fabricante multiplica por las operaciones que hace cada Tensor Core por ciclo en un formato dado. Y aquí empiezan los matices:
- **El formato.** Una cifra en FP4 es aproximadamente el doble que en FP8 y el cuádruple que en FP16. Las presentaciones suelen destacar el formato más pequeño.
- **La dispersión (*sparsity*).** Desde Ampere, si los datos tienen el patrón de ceros 2:4, el rendimiento se duplica. Muchas cifras anunciadas incluyen esa duplicación, aunque la mayoría de los programas no la aprovechan.
- **Por chip, por sistema o por rack.** Un «exaflop de IA» puede referirse a un rack entero con 72 GPU en FP4 con dispersión.
- **Frecuencia de impulso.** Se calcula con la frecuencia máxima, que no siempre se sostiene.
Ejemplo: NVIDIA anunció la RTX 5090 con **3.352 «AI TOPS»**: esa cifra corresponde a FP4 con dispersión. En FP32 con los núcleos CUDA, la misma tarjeta hace unos 105 TFLOPS: 32 veces menos. Ambas cifras son «ciertas», pero miden cosas distintas.
## Por qué el rendimiento real es menor
- **Límites de memoria:** si el programa necesita más datos de los que la memoria entrega, los núcleos esperan (lección 7.4).
- **Límites de comunicación:** en sistemas con muchas GPU, el tiempo de enviar datos entre ellas.
- **Eficiencia del software:** qué tan bien aprovechan las bibliotecas el hardware.
- **Consumo y calor:** la GPU baja su frecuencia si llega a su límite.
En entrenamiento de modelos grandes, se considera bueno usar entre el 40 y el 60 % de los FLOPS teóricos; a esa proporción se le llama **MFU** (*Model FLOPs Utilization*).
## Cómo comparar con seriedad
- Para juegos: **reseñas independientes** con FPS en juegos reales (lección 18.3).
- Para IA: pruebas estandarizadas como **MLPerf**, del consorcio MLCommons, donde los fabricantes envían resultados de entrenamiento e inferencia en tareas definidas y verificadas. NVIDIA, AMD, Google e Intel participan.
- Siempre comparar **el mismo formato, con o sin dispersión**, y por chip o por sistema según corresponda.
! TFLOPS y TOPS teóricos | Medidas del máximo número de operaciones por segundo (billones) que un chip puede hacer en condiciones ideales. Dependen del formato, de si incluyen dispersión y de si son por chip o por sistema. El rendimiento real es menor y se mide con pruebas independientes como MLPerf.
@ El equipo de marketing de la «RTX Ejemplo» quiere anunciar «más de 900 AI TOPS». El equipo técnico pide aclarar en letra visible: «FP4 con dispersión». Esa nota evita confusiones… y quejas.
# MLPerf | MLCommons publica varias veces al año los resultados de MLPerf Training y MLPerf Inference, pruebas estandarizadas que comparan sistemas de IA en tareas como entrenar modelos de lenguaje o generar imágenes. Los resultados se revisan entre los participantes antes de publicarse. | MLCommons, mlcommons.org (resultados 2023–2025).
% Una tarjeta, muchas cifras (RTX 5090) | 2025 | Especificaciones de NVIDIA; FP32 calculado con 21.760 núcleos × 2 × 2,41 GHz
| Cifra | Valor aproximado | Qué mide |
| FP32 (núcleos CUDA) | 105 TFLOPS | Cálculo general |
| AI TOPS (FP4 con dispersión) | 3.352 | Máximo de los Tensor Cores |
| RT TFLOPS | 318 | Rendimiento de trazado de rayos (métrica de NVIDIA) |
~ «Más TFLOPS siempre es más rápido en todo.» Depende del formato, la memoria y el software.
~ «Las cifras de los fabricantes son mentira.» Son ciertas en condiciones ideales; el problema es compararlas mal.
~ «Un exaflop de IA es lo mismo que un exaflop científico.» El de IA suele ser en formatos pequeños; el científico, en FP64.
* Una GPU anuncia 2.000 TFLOPS en FP8 con dispersión. Estima cuántos TFLOPS tendría en FP8 sin dispersión y en FP16 sin dispersión. | Sin dispersión: 2.000 ÷ 2 = 1.000 TFLOPS en FP8. En FP16 (mitad que FP8): unos 500 TFLOPS. Son estimaciones; cada arquitectura tiene sus proporciones exactas.
Q: ¿Qué es un TFLOPS? | Un billón de bytes | *Un billón de operaciones de punto flotante por segundo | Un tipo de memoria | Un fotograma | 10¹² operaciones por segundo.
Q: ¿Qué hace la «dispersión» (sparsity) a las cifras anunciadas? | Las reduce a la mitad | *Las duplica si los datos tienen un patrón de ceros 2:4 | No cambia nada | Las convierte en FP64 | Muchos programas no la aprovechan.
VF: Los 3.352 AI TOPS de la RTX 5090 corresponden a FP4 con dispersión. | V | En FP32 tiene unos 105 TFLOPS.
Q: ¿Qué es MLPerf? | Un videojuego | *Un conjunto de pruebas estandarizadas para comparar sistemas de IA | Una marca de GPU | Un tipo de memoria | Lo publica MLCommons.
N: Una GPU tiene 10.000 núcleos CUDA a 2,5 GHz. ¿Cuántos TFLOPS FP32 teóricos tiene? (núcleos × 2 × GHz ÷ 1.000) | 50 | 1 | TFLOPS | 10.000 × 2 × 2,5 ÷ 1.000 = 50.
= TFLOPS y TOPS miden el máximo teórico de operaciones por segundo.
= Dependen del formato, de la dispersión y de si son por chip o por sistema.
= El rendimiento real es menor: memoria, comunicación, software y calor.
= En entrenamiento grande se considera bueno un 40–60 % de uso (MFU).
= Para comparar, usa pruebas independientes como MLPerf y reseñas.
& TFLOPS, TOPS, dispersión, MLPerf, MFU, PFLOPS, rendimiento teórico
`],
["8.6", "Del chip al sistema: NVLink, varias GPU y superchips Grace", 45, false, `
? Si un modelo de IA no cabe en una GPU, ¿cómo se hace para que cientos de ellas trabajen como si fueran una sola?
> Explicar por qué los modelos grandes necesitan muchas GPU conectadas.
> Describir NVLink, NVSwitch y los sistemas NVL72.
> Explicar qué son los superchips Grace Hopper y Grace Blackwell.
## Una GPU no alcanza
Los modelos de IA más grandes tienen cientos de miles de millones de parámetros y se entrenan con billones de datos. Ninguna GPU tiene suficiente memoria ni cálculo. La solución es **repartir el trabajo** entre muchas GPU: cada una procesa una parte de los datos (paralelismo de datos), una parte del modelo (paralelismo de tensores o de etapas) o ambas cosas. Pero repartir exige **comunicarse**: las GPU deben intercambiar resultados constantemente. Si la comunicación es lenta, las GPU pasan más tiempo esperando que calculando.
## PCIe no basta
PCIe 5.0 x16 da unos 64 GB/s por dirección: muy poco frente a los terabytes por segundo de la HBM. Por eso NVIDIA creó **NVLink**, una conexión directa entre GPU mucho más rápida:
- **NVLink 1** (2016, P100): 160 GB/s por GPU.
- **NVLink 4** (2022, H100): 900 GB/s por GPU.
- **NVLink 5** (2024, Blackwell): **1,8 TB/s** por GPU.
## NVSwitch y los racks NVL72
Conectar GPU de dos en dos no basta; hace falta que todas hablen con todas a máxima velocidad. Para eso existe el **NVSwitch**, un chip conmutador. En el sistema **GB200 NVL72**, 72 GPU Blackwell y 36 CPU Grace están conectadas por NVLink a través de NVSwitch en un solo rack, con unos **130 TB/s** de ancho de banda total entre GPU. Para el software, el rack funciona casi como **una sola GPU gigante** con unos 13,5 TB de memoria HBM. El rack pesa más de una tonelada, consume unos 120 kW y se enfría con líquido (lección 9.5).
## Más allá del rack: redes
Para unir decenas de miles de GPU en varios racks se usan redes de alta velocidad: **InfiniBand** (tecnología de Mellanox, comprada por NVIDIA en 2020) y **Spectrum-X** (Ethernet optimizada para IA de NVIDIA). Cada servidor tiene tarjetas de red de 400 u 800 Gbps por GPU. NVIDIA vende hoy tanto las GPU como la red, los cables y el software, lo que le da ventaja: vende el sistema completo (lección 23.5).
## Superchips: CPU y GPU juntas
NVIDIA creó su propia CPU, **Grace**, con 72 núcleos Arm Neoverse V2, memoria LPDDR5X de bajo consumo y una conexión **NVLink-C2C** de 900 GB/s con la GPU. Unidos forman los «superchips»:
- **GH200 Grace Hopper** (2023): una CPU Grace + una GPU H100/H200.
- **GB200 Grace Blackwell** (2024–2025): una CPU Grace + dos GPU B200.
- **Vera Rubin** (2026): la CPU **Vera** con GPU Rubin.
La ventaja: la GPU puede acceder a la memoria de la CPU a alta velocidad, y se eliminan cuellos de botella de PCIe.
## ¿Y en las PC para juegos?
En PC, unir dos tarjetas (SLI) dejó de tener sentido: los juegos no lo aprovechaban bien. NVIDIA quitó el conector NVLink de las GeForce desde la RTX 40. Hoy, varias GPU en una PC solo se usan para IA o render, y se comunican por PCIe.
! NVLink y NVSwitch | NVLink es la conexión directa de alta velocidad entre GPU de NVIDIA (1,8 TB/s por GPU en Blackwell); NVSwitch es el chip que conecta muchas GPU entre sí. Juntos permiten que 72 GPU de un rack NVL72 trabajen casi como una sola.
@ La «RTX Ejemplo» no tiene NVLink: es una tarjeta de juegos. Pero en el mismo año, en un centro de datos de Texas, 72 GPU de su «hermana mayor» están unidas por NVLink en un rack enfriado con líquido.
# El GB200 NVL72 | NVIDIA presentó el GB200 NVL72 en marzo de 2024: 36 superchips GB200 (36 CPU Grace y 72 GPU Blackwell) en un rack enfriado por líquido, con NVLink de quinta generación y 130 TB/s de ancho de banda entre GPU. Anunció que el rack se comporta como una sola GPU para inferencia de modelos de billones de parámetros. | Comunicado de NVIDIA, GTC, 18 de marzo de 2024.
% Generaciones de NVLink | 2025 | Especificaciones de NVIDIA
| Generación | Año | GPU | Ancho de banda por GPU |
| NVLink 1 | 2016 | P100 | 160 GB/s |
| NVLink 2 | 2017 | V100 | 300 GB/s |
| NVLink 3 | 2020 | A100 | 600 GB/s |
| NVLink 4 | 2022 | H100 | 900 GB/s |
| NVLink 5 | 2024 | B200 | 1.800 GB/s |
~ «Para entrenar IA basta con poner muchas GPU juntas.» Sin conexiones rápidas, pasarían el tiempo esperando datos.
~ «NVIDIA solo vende chips.» Vende también redes, sistemas completos y software.
~ «Dos tarjetas GeForce con SLI duplican los FPS.» SLI dejó de ser útil; las GeForce recientes ni siquiera tienen el conector.
* Calcula cuántas veces más rápido es NVLink 5 (1.800 GB/s) que PCIe 5.0 x16 (64 GB/s por dirección, unos 128 GB/s en ambas). Explica por qué esto importa al entrenar un modelo repartido en muchas GPU. | 1.800 ÷ 128 ≈ 14 veces (o unas 28 frente a una sola dirección). Al entrenar, las GPU intercambian gradientes y activaciones en cada paso; con una conexión lenta, pasarían la mayor parte del tiempo esperando.
Q: ¿Para qué sirve NVLink? | Para conectar el monitor | *Para conectar GPU entre sí a muy alta velocidad | Para cargar el celular | Para enfriar | Es mucho más rápido que PCIe.
Q: ¿Cuántas GPU tiene un rack GB200 NVL72? | 8 | 36 | *72 | 144 | 72 GPU Blackwell y 36 CPU Grace.
VF: Grace es una CPU diseñada por NVIDIA con núcleos Arm. | V | Tiene 72 núcleos Arm Neoverse V2.
Q: ¿Qué empresa compró NVIDIA en 2020 que le dio la tecnología InfiniBand? | Arm | *Mellanox | 3dfx | Icera | Mellanox era líder en redes para supercomputadoras.
Q: ¿Por qué un modelo grande necesita conexiones rápidas entre GPU? | Para verse mejor | *Porque las GPU deben intercambiar resultados constantemente y si la conexión es lenta pasan el tiempo esperando | Porque lo pide Windows | Porque las GPU no tienen memoria | La comunicación limita el entrenamiento.
= Los modelos grandes se reparten entre muchas GPU.
= PCIe es lento; NVLink conecta GPU hasta 1,8 TB/s.
= NVSwitch une 72 GPU en un rack NVL72 que funciona casi como una sola.
= InfiniBand y Spectrum-X unen miles de GPU entre racks.
= Grace + GPU forman superchips con conexión rápida CPU-GPU.
& NVLink, NVSwitch, GB200 NVL72, InfiniBand, Spectrum-X, Grace, superchip, paralelismo de datos
`]
  ],
  extra: ``
});
