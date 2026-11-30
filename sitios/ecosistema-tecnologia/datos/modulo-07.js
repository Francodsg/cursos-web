registrarModulo({
  id: 7, nivel: 2, quizMin: 25,
  titulo: "Memoria VRAM y ancho de banda",
  desc: "La memoria es tan importante como los núcleos: sin datos a tiempo, la GPU se queda quieta. Aprende qué es la VRAM, cómo se diferencian GDDR6, GDDR7 y HBM, cómo se calcula el ancho de banda, cuánta memoria necesitas y quién la fabrica.",
  objetivos: ["Explicar qué es la VRAM y qué guarda.", "Comparar GDDR6, GDDR6X, GDDR7 y HBM.", "Calcular el ancho de banda con la fórmula bus × velocidad ÷ 8.", "Identificar a los tres grandes fabricantes de memoria y su papel en el ecosistema."],
  actividad: { min: 40, titulo: "Calculadora de ancho de banda con 6 tarjetas", herramienta: "ancho-banda",
    texto: "Usa la herramienta «Ancho de banda» para calcular el ancho de banda de las seis tarjetas de la lista y de la H100. Después ordénalas y responde las preguntas.",
    pasos: ["Calcula y anota el ancho de banda de cada tarjeta.", "¿Cuántas veces más ancho de banda tiene la RTX 5090 que la RTX 4060?", "¿Por qué la H100 tiene mucho más ancho de banda con una velocidad por pin mucho menor?", "Calcula el ancho de banda de la «RTX Ejemplo»: bus de 256 bits con GDDR7 a 28 Gbps."],
    solucion: "RTX 5090: 1.792 GB/s; RTX 5080: 960; RTX 4090: 1.008; RTX 3060: 360; RTX 4060: 272; RX 7900 XTX: 960; H100: unos 3.350. La 5090 tiene 6,6 veces el ancho de banda de la 4060. La H100 usa HBM con un bus de 5.120 bits (5 pilas de 1.024): muchísimos más «carriles», aunque cada uno vaya más lento. RTX Ejemplo: 256 × 28 ÷ 8 = 896 GB/s." },
  lecciones: [
["7.1", "Qué es la VRAM y por qué la GPU necesita la suya", 35, true, `
? ¿Qué pasa cuando un juego necesita más memoria de video de la que tiene tu tarjeta?
> Explicar qué es la VRAM y de qué está hecha.
> Enumerar qué datos guarda la VRAM en juegos y en IA.
> Describir qué ocurre cuando la VRAM se llena.
## La memoria de trabajo de la GPU
La **VRAM** (*Video RAM*, memoria de video) es la memoria propia de la tarjeta gráfica. Físicamente son chips de **DRAM** (memoria dinámica de acceso aleatorio) soldados junto al chip GPU o, en las GPU de centros de datos, pilas de memoria HBM dentro del mismo encapsulado. Cada bit de DRAM se guarda como una pequeña **carga eléctrica en un condensador** controlado por un transistor; como la carga se escapa poco a poco, la memoria debe «refrescarse» miles de veces por segundo. Por eso se llama dinámica, y por eso se borra al apagar el equipo.
## ¿Qué guarda?
En un videojuego, la VRAM contiene:
- **Texturas**: las imágenes de superficies (paredes, ropa, terreno). Son lo que más ocupa: un juego moderno puede usar varios gigabytes de texturas en alta calidad.
- **Geometría**: los vértices y triángulos de los modelos.
- **Búferes de imagen**: el fotograma que se está dibujando, el que se muestra, el búfer de profundidad y otros intermedios para efectos.
- **Estructuras de trazado de rayos** (BVH) y datos de DLSS.
En inteligencia artificial, la VRAM guarda los **pesos del modelo** (sus parámetros), los datos de entrada, los resultados intermedios (activaciones) y, en los modelos de lenguaje, la **caché KV** del contexto de la conversación. Por eso en IA la cantidad de VRAM es tan decisiva (lección 22.3).
## ¿Por qué no usar la RAM del sistema?
Como vimos en la lección 1.2, la conexión PCIe entre la GPU y la RAM es decenas de veces más lenta que la conexión de la GPU con su VRAM. La VRAM está a centímetros del chip, con cientos de conexiones dedicadas, y está diseñada para entregar enormes cantidades de datos por segundo. La RAM del sistema está optimizada para la CPU, con menos ancho de banda pero menor latencia.
## Cuando la VRAM se llena
Si un juego necesita más VRAM de la que hay, el controlador empieza a guardar datos en la RAM del sistema y a traerlos por PCIe cuando se necesitan. El resultado: **tirones** (caídas bruscas de FPS), texturas que tardan en cargar o se ven borrosas, y a veces cierres del juego. En IA, si el modelo no cabe, directamente no se puede cargar en una sola GPU, o hay que repartirlo entre varias, o usar formatos más pequeños (cuantización).
Por eso las reseñas a veces encuentran que una tarjeta con menos VRAM rinde bien en la mayoría de los juegos, pero se desploma en algunos títulos recientes con texturas en alta calidad. El debate de «8 GB ya no alcanzan» fue intenso entre 2023 y 2025.
## Memoria unificada: otra estrategia
Los chips de Apple (M1, M2, M3, M4…) y algunos de AMD (como Ryzen AI Max) usan **memoria unificada**: CPU y GPU comparten una memoria rápida en el mismo encapsulado. Así la GPU puede usar, por ejemplo, 64 o 128 GB, algo útil para modelos de IA grandes, aunque con menos ancho de banda que las GPU dedicadas más potentes.
! VRAM | Memoria propia de la tarjeta gráfica (chips de DRAM tipo GDDR o HBM) que guarda texturas, geometría, búferes de imagen o pesos de modelos de IA. Si se llena, la GPU debe usar la RAM del sistema por PCIe y el rendimiento cae bruscamente.
@ La «RTX Ejemplo» tendrá 16 GB de VRAM: los ingenieros revisaron que los juegos de 2025 a 1440p con texturas altas usan entre 9 y 14 GB, y que los estudiantes de IA puedan cargar modelos medianos.
# El debate de los 8 GB | En 2023, varias pruebas de medios como Hardware Unboxed y Digital Foundry mostraron que algunos juegos nuevos, como The Last of Us Part I o Hogwarts Legacy en ajustes altos, sufrían tirones o texturas borrosas en tarjetas con 8 GB de VRAM, mientras que modelos con más memoria y potencia similar funcionaban bien. NVIDIA y AMD lanzaron después versiones de 16 GB de algunos modelos de gama media. | Pruebas publicadas por Hardware Unboxed y Digital Foundry (2023); especificaciones de RTX 4060 Ti 16 GB y RX 7600 XT.
% Cuánta VRAM traen las GPU | 2025 | Especificaciones de NVIDIA
| Tarjeta | VRAM |
| RTX 4060 / 5060 | 8 GB |
| RTX 5070 | 12 GB |
| RTX 5060 Ti (versión alta) / 5070 Ti / 5080 | 16 GB |
| RTX 5090 | 32 GB |
| H100 / H200 / B200 | 80 GB / 141 GB / hasta 192 GB |
~ «Más VRAM hace que la tarjeta sea más rápida.» Solo ayuda si se necesita; una tarjeta lenta con mucha VRAM sigue siendo lenta.
~ «La VRAM y la RAM del sistema son intercambiables.» Son memorias distintas y la conexión entre ellas es mucho más lenta.
~ «Si un juego dice que usa 10 GB, los necesita todos.» Muchos juegos reservan más de lo que usan de verdad.
* Abre un juego o programa exigente y usa el administrador de tareas de Windows (pestaña Rendimiento → GPU) para ver cuánta «memoria de GPU dedicada» usa. Prueba con ajustes bajos y altos de texturas y anota la diferencia. | Respuesta según tu equipo. Lo normal es que al subir la calidad de texturas la memoria dedicada aumente varios gigabytes, mientras que los FPS cambian poco si la VRAM no se llena.
Q: ¿Qué es lo que más ocupa la VRAM en un juego moderno? | El sonido | *Las texturas | El código del juego | Los menús | Las texturas de alta calidad ocupan varios gigabytes.
Q: ¿Qué pasa si la VRAM se llena? | La tarjeta se apaga para siempre | *La GPU usa la RAM del sistema por PCIe y aparecen tirones | El juego se ve en 4K | Nada | El rendimiento cae bruscamente.
VF: La DRAM guarda cada bit como una carga en un condensador que debe refrescarse constantemente. | V | Por eso se llama memoria dinámica.
Q: En IA, ¿qué guarda principalmente la VRAM? | Los drivers | *Los pesos del modelo, las activaciones y la caché del contexto | El sistema operativo | Los ventiladores | Por eso la cantidad de VRAM es decisiva en IA.
Q: ¿Qué es la memoria unificada de Apple? | Una VRAM externa | *Una memoria rápida compartida por CPU y GPU en el mismo encapsulado | Un disco duro | Una memoria en la nube | Permite a la GPU usar mucha memoria.
= La VRAM es la memoria propia de la GPU, hecha de DRAM (GDDR o HBM).
= Guarda texturas, geometría, búferes y, en IA, los pesos del modelo.
= Está junto al chip para entregar datos muy rápido.
= Si se llena, aparecen tirones o el modelo no cabe.
= La memoria unificada es una alternativa en chips de Apple y otros.
& VRAM, DRAM, textura, caché KV, memoria unificada, cuantización
`],
["7.2", "GDDR6, GDDR6X y GDDR7", 40, false, `
? ¿Qué cambia de una generación de memoria a otra, si todas guardan bits?
> Describir las características de GDDR6, GDDR6X y GDDR7.
> Explicar qué es la señalización PAM y por qué aumenta la velocidad.
> Relacionar el tipo de memoria con el costo y el consumo de la tarjeta.
## GDDR: memoria gráfica
**GDDR** significa *Graphics Double Data Rate*: memoria de doble tasa de datos para gráficos. Comparte la tecnología base de la DRAM de las computadoras (DDR), pero está optimizada para **ancho de banda**: cada chip tiene una interfaz de 32 bits y funciona a velocidades por pin mucho más altas, a cambio de más consumo y menor capacidad por chip. Las especificaciones las define el organismo de estándares **JEDEC**, en el que participan los fabricantes.
## GDDR6 (2018)
Llegó con las RTX 20 y las Radeon RX 5000. Alcanza de 14 a 20 Gbps por pin. Usa la señalización tradicional **NRZ**: cada pulso eléctrico representa 1 bit (dos niveles de voltaje, 0 o 1). Hoy sigue usándose en tarjetas de gama media y de entrada, y en consolas como PlayStation 5 y Xbox Series X.
## GDDR6X (2020)
Desarrollada por **Micron** junto con NVIDIA y usada en exclusiva por NVIDIA (RTX 3080, 3090, 4080, 4090). Su truco es la señalización **PAM4**: cada pulso puede tener **cuatro niveles** de voltaje, así que transmite **2 bits** por pulso. Con la misma frecuencia se envía el doble de datos. Llegó a 19–24 Gbps. Desventajas: más complejidad, consumo y calor; las tarjetas RTX 30 con GDDR6X tenían memorias muy calientes.
## GDDR7 (2024–2025)
JEDEC publicó el estándar en marzo de 2024 y las primeras tarjetas en usarla fueron las **GeForce RTX 50** (2025). Usa **PAM3**: tres niveles de voltaje, que transmiten 3 bits cada 2 pulsos. Es un punto medio: más velocidad que NRZ y más fácil de manejar que PAM4. La RTX 5090 la usa a 28 Gbps y la RTX 5080 a 30 Gbps; los fabricantes anuncian chips de 32 Gbps y más. Además, GDDR7 permite chips de **3 GB** (24 gigabits) además de los de 2 GB, lo que deja tener, por ejemplo, 24 GB con un bus de 256 bits, o 96 GB en la tarjeta profesional RTX PRO 6000 Blackwell.
## Capacidad: cuántos chips
La capacidad de una tarjeta depende del **número de chips** y de su tamaño. Con un bus de 256 bits hay 8 chips de 32 bits: con chips de 2 GB son 16 GB. Algunas tarjetas usan el modo **clamshell** (chips por ambos lados de la placa, compartiendo canales), que duplica la capacidad sin cambiar el bus: así se hizo la RTX 4060 Ti de 16 GB y la RTX 5060 Ti de 16 GB.
## Costo y consumo
La memoria representa una parte importante del costo de una tarjeta: según la cantidad y el tipo, decenas o más de cien dólares. Los precios cambian con el ciclo del mercado de memoria (lección 7.6). Más velocidad por pin implica también más consumo: en una tarjeta de gama alta, la memoria puede consumir de 30 a más de 60 W.
! GDDR y señalización PAM | GDDR es la memoria gráfica de alta velocidad de las tarjetas para juegos. GDDR6 transmite 1 bit por pulso (NRZ), GDDR6X 2 bits por pulso (PAM4) y GDDR7 3 bits cada 2 pulsos (PAM3), lo que permite velocidades por pin cada vez mayores.
@ La «RTX Ejemplo» usará 8 chips de GDDR7 de 2 GB a 28 Gbps comprados a SK hynix y Samsung: 16 GB en un bus de 256 bits. En el Nivel 3 veremos cómo llegan esos chips desde Corea del Sur.
# El estándar GDDR7 | El 5 de marzo de 2024, JEDEC anunció la publicación del estándar JESD239 GDDR7, con señalización PAM3 y velocidades iniciales anunciadas por los fabricantes de 32 Gbps por pin y más. Samsung, SK hynix y Micron anunciaron chips GDDR7 ese mismo año. | Comunicado de JEDEC, 5 de marzo de 2024; anuncios de Samsung, SK hynix y Micron.
% Generaciones de memoria gráfica | 2025 | JEDEC, Micron y especificaciones de NVIDIA
| Tipo | Año | Bits por pulso | Velocidad típica por pin | Ejemplo |
| GDDR6 | 2018 | 1 (NRZ) | 14–20 Gbps | RTX 4060 |
| GDDR6X | 2020 | 2 (PAM4) | 19–24 Gbps | RTX 4090 |
| GDDR7 | 2024 | 1,5 (PAM3) | 28–32+ Gbps | RTX 5090 |
~ «GDDR7 es siempre mejor que más memoria GDDR6.» Depende del uso: en IA local, más capacidad puede importar más que la velocidad.
~ «GDDR6X la usan todas las marcas.» Fue exclusiva de NVIDIA.
~ «La velocidad en Gbps es el ancho de banda total.» Es la velocidad por pin; el total depende del ancho del bus.
* Una tarjeta tiene un bus de 128 bits con chips de 2 GB. ¿Cuántos chips y cuánta memoria tiene? ¿Y si usa el modo clamshell? | 128 ÷ 32 = 4 chips × 2 GB = 8 GB. En clamshell se ponen 8 chips (4 por lado) compartiendo los 4 canales: 16 GB con el mismo bus de 128 bits.
Q: ¿Cuántos bits transmite cada pulso con señalización PAM4? | 1 | *2 | 3 | 4 | PAM4 tiene cuatro niveles: 2 bits por pulso.
Q: ¿Qué tarjetas fueron las primeras en usar GDDR7? | RTX 20 | RTX 30 | RTX 40 | *RTX 50 | Las GeForce RTX 50 de 2025.
VF: GDDR6X fue desarrollada por Micron y usada en exclusiva por NVIDIA. | V | Apareció en las RTX 3080 y 3090.
N: Una tarjeta tiene un bus de 256 bits y chips de 2 GB, cada uno con interfaz de 32 bits. ¿Cuántos GB de VRAM tiene? | 16 | 0 | GB | 256 ÷ 32 = 8 chips × 2 GB = 16 GB.
Q: ¿Qué organismo define los estándares de memoria GDDR? | IEEE | *JEDEC | ISO | Khronos | JEDEC agrupa a los fabricantes de memoria.
= GDDR es memoria optimizada para ancho de banda.
= GDDR6 usa NRZ, GDDR6X usa PAM4 y GDDR7 usa PAM3.
= GDDR7 llegó en 2025 con las RTX 50 y permite chips de 3 GB.
= La capacidad depende del número de chips y del modo clamshell.
= La memoria es una parte importante del costo y del consumo.
& GDDR6, GDDR6X, GDDR7, PAM4, PAM3, JEDEC, clamshell, Gbps
`],
["7.3", "HBM: memoria apilada para IA (HBM3, HBM3E, HBM4)", 45, true, `
? ¿Por qué las GPU para IA usan una memoria apilada como un edificio, junto al chip?
> Explicar qué es la HBM y cómo se construye.
> Comparar HBM con GDDR en ancho de banda, capacidad, costo y consumo.
> Describir la evolución HBM3, HBM3E y HBM4 y su papel en la IA.
## Un edificio de memoria
**HBM** significa *High Bandwidth Memory*: memoria de gran ancho de banda. En lugar de chips sueltos sobre la placa, la HBM son **varios dies de DRAM apilados** uno encima de otro (8, 12 o 16 capas), conectados verticalmente por miles de perforaciones rellenas de cobre llamadas **TSV** (*through-silicon vias*, vías a través del silicio). En la base de la pila hay un die lógico que controla la comunicación.
Las pilas se colocan **junto al chip GPU**, sobre una pieza de silicio llamada **interposer**, dentro del mismo encapsulado. La técnica de TSMC para hacerlo se llama **CoWoS** (lección 12.5).
[[hbm]]
## Muchos carriles lentos en lugar de pocos rápidos
Cada pila de HBM3 tiene una interfaz de **1.024 bits** (frente a 32 bits por chip GDDR). Cada pin va más lento (6–9 Gbps), pero hay muchísimos. Es como una autopista de 1.024 carriles a velocidad moderada contra una carretera de 32 carriles a toda velocidad. Resultado:
- **Mucho más ancho de banda:** una pila de HBM3E entrega más de 1 TB/s; una GPU con 8 pilas, unos 8 TB/s.
- **Menos energía por bit** transferido, porque las distancias son milimétricas.
- **Más capacidad** en poco espacio: 24 o 36 GB por pila.
Desventajas: es **mucho más cara**, más difícil de fabricar (apilar y perforar dies reduce el rendimiento de fabricación) y exige el empaquetado avanzado CoWoS, que fue uno de los grandes cuellos de botella de la IA en 2023–2024 (lección 13.5).
## Por qué la IA la necesita
Los modelos de IA mueven cantidades enormes de datos: para generar cada token, un modelo de lenguaje debe leer casi todos sus pesos de la memoria. Con frecuencia el límite no es la velocidad de cálculo, sino la de la memoria (se dice que la tarea está **limitada por la memoria**). Por eso, de una generación a otra, NVIDIA aumenta sobre todo la HBM: la H200 es básicamente una H100 con más y mejor memoria (141 GB de HBM3E y 4,8 TB/s), y rinde mucho mejor en inferencia.
## Las generaciones
- **HBM** (2015): debutó en la Radeon R9 Fury X de AMD, desarrollada junto con SK hynix.
- **HBM2/HBM2E**: P100, V100 y A100 de NVIDIA.
- **HBM3** (2022): H100.
- **HBM3E** (2024): H200, B200, B300, AMD Instinct MI300X/MI325X/MI350.
- **HBM4** (2026): interfaz de **2.048 bits** por pila; NVIDIA la usa en Rubin. JEDEC publicó el estándar en abril de 2025.
## Quién la fabrica
Solo tres empresas fabrican HBM: **SK hynix** (Corea del Sur), líder en 2023–2025 y principal proveedor de NVIDIA; **Samsung** (Corea del Sur), que tuvo dificultades para calificar sus productos más recientes con NVIDIA; y **Micron** (EE. UU.), que entró con HBM3E en 2024. La HBM se volvió el producto más rentable de la industria de la memoria (lección 7.6).
! HBM | Memoria de gran ancho de banda formada por dies de DRAM apilados y conectados con TSV, colocada junto a la GPU sobre un interposer. Tiene buses de 1.024 bits (2.048 en HBM4) por pila: mucho más ancho de banda y capacidad que GDDR, a un costo mucho mayor.
@ La «RTX Ejemplo» no usa HBM: sería demasiado cara para una tarjeta de juegos. Pero en la misma fábrica de TSMC, al lado, se empaquetan GPU de centros de datos con 8 pilas de HBM3E cada una.
# La H200 | En noviembre de 2023, NVIDIA anunció la H200, la primera GPU con HBM3E: 141 GB de memoria y 4,8 TB/s, frente a 80 GB y 3,35 TB/s de la H100 SXM, con el mismo chip de cálculo. NVIDIA indicó mejoras de hasta casi el doble en la inferencia de algunos modelos de lenguaje grandes. | Comunicado de NVIDIA, 13 de noviembre de 2023.
% GPU para centros de datos y su memoria | 2025 | Especificaciones de NVIDIA y AMD
| GPU | Memoria | Capacidad | Ancho de banda |
| A100 (80 GB) | HBM2E | 80 GB | unos 2 TB/s |
| H100 SXM | HBM3 | 80 GB | 3,35 TB/s |
| H200 | HBM3E | 141 GB | 4,8 TB/s |
| B200 | HBM3E | hasta 192 GB | hasta 8 TB/s |
| AMD MI300X | HBM3 | 192 GB | 5,3 TB/s |
~ «HBM es más rápida porque cada pin es más veloz.» Al contrario: cada pin es más lento, pero hay muchísimos.
~ «Las tarjetas para juegos deberían usar HBM.» Algunas lo hicieron (AMD Fury, Vega), pero su costo no compensa en juegos.
~ «Cualquier fabricante de memoria puede hacer HBM.» Solo SK hynix, Samsung y Micron la producen.
* Una GPU tiene 8 pilas de HBM3E con interfaz de 1.024 bits a 8 Gbps por pin. Calcula su ancho de banda con la fórmula bus × velocidad ÷ 8. | Bus total: 8 × 1.024 = 8.192 bits. 8.192 × 8 ÷ 8 = 8.192 GB/s ≈ 8,2 TB/s, como la B200.
Q: ¿Cómo se construye la HBM? | Con chips sueltos en la placa | *Apilando dies de DRAM conectados por TSV | Con discos magnéticos | Con memoria flash | Las pilas se colocan junto a la GPU.
Q: ¿Cuál es el ancho de la interfaz de una pila HBM3? | 32 bits | 256 bits | *1.024 bits | 2.048 bits | HBM4 la duplica a 2.048 bits.
VF: La H200 tiene el mismo chip de cálculo que la H100, pero con más y mejor memoria. | V | 141 GB de HBM3E y 4,8 TB/s.
Q: ¿Qué empresa fue la principal proveedora de HBM para NVIDIA en 2023–2025? | Intel | *SK hynix | TSMC | Kioxia | SK hynix lideró el mercado de HBM.
N: Una GPU tiene 5 pilas HBM de 1.024 bits a 5,2 Gbps. ¿Cuál es su ancho de banda en GB/s? (bus × velocidad ÷ 8) | 3328 | 2 | GB/s | 5.120 × 5,2 ÷ 8 = 3.328 GB/s, cerca de la H100.
= La HBM son dies de DRAM apilados con TSV, junto a la GPU.
= Usa buses muy anchos (1.024 bits por pila; 2.048 en HBM4).
= Da mucho más ancho de banda y capacidad, pero es cara y difícil de fabricar.
= La IA está a menudo limitada por la memoria: por eso la HBM es clave.
= Solo SK hynix, Samsung y Micron la fabrican.
& HBM, TSV, interposer, CoWoS, HBM3E, HBM4, limitado por memoria, SK hynix
`],
["7.4", "Ancho de banda: bus × velocidad ÷ 8", 45, true, `
? ¿Cuántos datos por segundo puede leer una GPU de su memoria, y cómo se calcula?
> Calcular el ancho de banda de memoria de cualquier tarjeta.
> Explicar por qué se divide entre 8.
> Relacionar el ancho de banda con el rendimiento real y con la caché.
## La fórmula
El **ancho de banda de memoria** es la cantidad máxima de datos que la GPU puede leer o escribir en su VRAM cada segundo. Se calcula así:
- **Ancho de banda (GB/s) = ancho del bus (bits) × velocidad por pin (Gbps) ÷ 8**
El **ancho del bus** es cuántos bits viajan en paralelo (32 por cada chip GDDR; 1.024 por cada pila HBM3). La **velocidad por pin** es cuántos gigabits por segundo transmite cada conexión. Se divide entre **8** porque el resultado se quiere en **bytes**, y un byte tiene 8 bits.
## Ejemplos paso a paso
- **RTX 5090:** 512 bits × 28 Gbps = 14.336 gigabits por segundo ÷ 8 = **1.792 GB/s**.
- **RTX 4090:** 384 × 21 ÷ 8 = **1.008 GB/s**.
- **RTX 4060:** 128 × 17 ÷ 8 = **272 GB/s**.
- **H100 SXM:** 5.120 × unos 5,23 ÷ 8 ≈ **3.350 GB/s**.
Puedes comprobarlos con la herramienta «Ancho de banda».
## ¿Para qué alcanza?
Imagina la RTX 5090 a 1.792 GB/s jugando a 120 FPS: en cada fotograma (8,3 ms) puede mover unos 15 GB de datos. Parece muchísimo, pero un fotograma puede leer la misma textura muchas veces, los búferes de imagen se leen y escriben varias veces por efectos, y el trazado de rayos salta por toda la memoria. En IA, un modelo de 70 mil millones de parámetros en FP8 (70 GB) necesita leer casi todos sus pesos para generar **cada token**: con 3,35 TB/s se podrían generar, como máximo teórico, unos 48 tokens por segundo por usuario. Por eso el ancho de banda limita la velocidad de los chatbots.
## La caché cambia la cuenta
Como vimos en la lección 6.5, una caché L2 grande hace que muchos accesos no lleguen a la VRAM. Por eso NVIDIA puede usar buses más estrechos en algunos modelos (como 128 bits en las RTX 4060), compensando con caché. Al comparar tarjetas de distintas generaciones, el ancho de banda «nominal» no lo dice todo: una tarjeta con menos ancho de banda pero mucha más caché puede rendir igual o mejor en juegos a resoluciones bajas, y peor a resoluciones altas, donde los datos ya no caben en la caché.
## Bytes por operación
Los ingenieros miran la relación entre **cálculo** y **ancho de banda**: cuántas operaciones puede hacer la GPU por cada byte que lee. La RTX 5090 tiene unos 105 TFLOPS FP32 y 1,8 TB/s: unas 58 operaciones por byte. Si un programa hace menos operaciones por byte leído, estará **limitado por la memoria**; si hace más, estará **limitado por el cálculo**. Este análisis se llama **modelo roofline** (techo) y es muy usado para optimizar programas.
! Ancho de banda de memoria | Datos por segundo entre la GPU y su VRAM: bus (bits) × velocidad por pin (Gbps) ÷ 8 = GB/s. Se divide entre 8 para pasar de bits a bytes. Limita el rendimiento en resoluciones altas, en trazado de rayos y, sobre todo, en IA.
@ La «RTX Ejemplo» tiene un bus de 256 bits con GDDR7 a 28 Gbps: 256 × 28 ÷ 8 = 896 GB/s. Junto con su caché de 48 MB, debería bastar para 1440p.
# La RTX 4060 y su bus de 128 bits | La RTX 4060 (2023) bajó el bus a 128 bits (272 GB/s) frente a los 192 bits de la RTX 3060 (360 GB/s). NVIDIA argumentó que su caché L2 de 24 MB (frente a 3 MB) compensaba la diferencia; las reseñas mostraron que rendía mejor en 1080p, pero que la ventaja se reducía a resoluciones más altas. | Especificaciones de NVIDIA (2023) y reseñas de TechPowerUp y Hardware Unboxed.
% Ancho de banda calculado | 2025 | Especificaciones de NVIDIA y AMD; cálculo: bus × Gbps ÷ 8
| Tarjeta | Bus | Gbps | GB/s |
| RTX 4060 | 128 | 17 | 272 |
| RTX 3060 | 192 | 15 | 360 |
| RTX 5080 | 256 | 30 | 960 |
| RTX 4090 | 384 | 21 | 1.008 |
| RTX 5090 | 512 | 28 | 1.792 |
~ «Gbps y GB/s son lo mismo.» Gbps son gigabits por segundo (por pin); GB/s son gigabytes por segundo (total).
~ «Un bus más ancho siempre gana.» Importa también la velocidad por pin y la caché.
~ «El ancho de banda solo importa en 4K.» También limita mucho la IA y el trazado de rayos.
* Calcula el ancho de banda de: a) un bus de 192 bits a 21 Gbps; b) un bus de 256 bits a 20 Gbps; c) un bus de 128 bits a 28 Gbps. Ordénalos. | a) 192 × 21 ÷ 8 = 504 GB/s. b) 256 × 20 ÷ 8 = 640 GB/s. c) 128 × 28 ÷ 8 = 448 GB/s. Orden: b > a > c.
N: Calcula el ancho de banda de una tarjeta con bus de 256 bits y memoria a 28 Gbps. | 896 | 1 | GB/s | 256 × 28 ÷ 8 = 896 GB/s.
N: Calcula el ancho de banda de una tarjeta con bus de 384 bits a 21 Gbps. | 1008 | 1 | GB/s | 384 × 21 ÷ 8 = 1.008 GB/s.
Q: ¿Por qué se divide entre 8 en la fórmula del ancho de banda? | Porque hay 8 chips | *Para pasar de bits a bytes | Porque hay 8 núcleos | Por costumbre | Un byte son 8 bits.
VF: Una caché L2 grande puede compensar parcialmente un bus de memoria más estrecho. | V | Muchos accesos se resuelven dentro del chip.
Q: ¿Qué significa que una tarea está «limitada por la memoria»? | Que no cabe en el disco | *Que la GPU espera datos de la memoria más de lo que tarda en calcular | Que la memoria está rota | Que usa poca VRAM | Ocurre mucho en IA.
= Ancho de banda (GB/s) = bus (bits) × velocidad por pin (Gbps) ÷ 8.
= RTX 5090: 1.792 GB/s; RTX 4090: 1.008 GB/s; H100: unos 3.350 GB/s.
= Limita la generación de tokens en IA y el rendimiento a resoluciones altas.
= La caché puede compensar parte de un bus estrecho.
= El modelo roofline compara cálculo y ancho de banda.
& ancho de banda, bus de memoria, Gbps, GB/s, roofline, limitado por memoria, token
`],
["7.5", "¿Cuánta VRAM necesitas? Juegos, IA y video", 40, false, `
? ¿Vale la pena pagar más por una tarjeta con 16 GB en lugar de 8 GB?
> Estimar cuánta VRAM se necesita según el uso.
> Calcular la memoria que necesita un modelo de IA.
> Tomar decisiones de compra equilibrando VRAM y potencia.
## No hay una respuesta única
La VRAM necesaria depende de **qué haces** y **a qué resolución**. Tener más de la que usas no acelera nada; tener menos provoca tirones o impide trabajar. La clave es equilibrar memoria y potencia: una tarjeta lenta con mucha VRAM no rinde mejor en juegos, y una tarjeta rápida con poca VRAM se queda corta en juegos nuevos o en IA.
## Juegos (orientación de 2025)
- **1080p:** 8 GB alcanzan para la mayoría de los juegos con ajustes medios-altos; algunos títulos recientes con texturas al máximo ya piden más.
- **1440p:** 12 GB es un buen mínimo; 16 GB dan margen para varios años.
- **4K con trazado de rayos:** 16 GB o más.
El trazado de rayos, la generación de fotogramas y las texturas de alta resolución aumentan el uso de VRAM. Además, los juegos tienden a pedir más cada año: comprar con algo de margen alarga la vida útil de la tarjeta.
## Edición de video y 3D
- Edición de video 4K: 8–12 GB para proyectos sencillos; 16 GB o más para efectos, corrección de color y 8K.
- Render 3D: depende de la escena; la escena completa debe caber en la VRAM. Estudiantes: 12–16 GB; profesionales: 24–48 GB o más (tarjetas RTX PRO).
## Inteligencia artificial: la cuenta
Para **usar** (inferir) un modelo de IA, la regla aproximada es:
- **Memoria ≈ parámetros × bytes por parámetro + un extra** (20–30 %) para el contexto (caché KV) y el programa.
Bytes por parámetro según el formato: FP16 = 2; FP8 o INT8 = 1; INT4 = 0,5. Ejemplos:
- Modelo de **8 mil millones** de parámetros en FP16: 8 × 2 = 16 GB + extra ≈ 19 GB → no cabe en 16 GB; en INT4: 8 × 0,5 = 4 GB + extra ≈ 5 GB → cabe en 8 GB.
- Modelo de **70 mil millones** en INT4: 35 GB + extra ≈ 42 GB → necesita una GPU de 48 GB o más, o dos de 24 GB.
**Entrenar** necesita mucho más: además de los pesos se guardan gradientes y estados del optimizador, de 4 a 8 veces o más la memoria de inferencia. Por eso el entrenamiento grande se hace en centros de datos. Practica con la herramienta «VRAM para IA».
## Cuantización: hacer que quepa
La **cuantización** convierte los pesos de un modelo a formatos más pequeños (de FP16 a INT8 o INT4). Ahorra mucha memoria y acelera la inferencia, con una pérdida de calidad que suele ser pequeña en formatos de 8 bits y algo mayor en 4 bits. Es lo que permite ejecutar modelos grandes en tarjetas de consumo (lección 22.7).
! Regla de la VRAM para IA | Memoria necesaria ≈ número de parámetros × bytes por parámetro (FP16 = 2, INT8 = 1, INT4 = 0,5) más un 20–30 % extra para el contexto. Entrenar requiere varias veces más que inferir.
@ Los ingenieros eligieron 16 GB para la «RTX Ejemplo»: alcanzan para 1440p con margen, para editar video 4K y para ejecutar modelos de IA de hasta unos 13 mil millones de parámetros en INT8.
# La RTX 5060 Ti de 8 y 16 GB | En abril de 2025, NVIDIA lanzó la RTX 5060 Ti en dos versiones, con 8 GB y 16 GB de GDDR7 y el mismo chip, a precios de lista de 379 y 429 dólares. Varias reseñas recomendaron la versión de 16 GB por su mayor vida útil en juegos recientes y por su utilidad en IA local. | Comunicado de NVIDIA (abril de 2025) y reseñas de Hardware Unboxed y TechPowerUp.
% Orientación de VRAM por uso | 2025 | Recomendaciones de reseñas especializadas; varían por juego y programa
| Uso | VRAM recomendada |
| Oficina, estudio y video en línea | Integrada |
| Juegos en 1080p | 8–12 GB |
| Juegos en 1440p | 12–16 GB |
| Juegos en 4K con trazado de rayos | 16 GB o más |
| IA local con modelos de 7–8 mil millones (INT4–INT8) | 8–12 GB |
| IA local con modelos de 30–70 mil millones (INT4) | 24–48 GB |
~ «Más VRAM siempre da más FPS.» Solo evita problemas cuando la memoria se llena.
~ «Un modelo de 8 mil millones de parámetros necesita 8 GB.» Depende del formato: en FP16 necesita unos 16 GB más el extra.
~ «Si un modelo no cabe, no hay nada que hacer.» Se puede cuantizar, repartir entre GPU o usar parte de la RAM (más lento).
* Usa la herramienta «VRAM para IA» para calcular cuánta memoria necesitan: a) un modelo de 13 mil millones en FP16; b) el mismo en INT4; c) un modelo de 32 mil millones en INT8. ¿Cuáles caben en una tarjeta de 16 GB? | Con 20 % de extra: a) 13 × 2 = 26 GB → 31,2 GB: no cabe. b) 13 × 0,5 = 6,5 GB → 7,8 GB: cabe. c) 32 × 1 = 32 GB → 38,4 GB: no cabe.
N: ¿Cuántos GB ocupan solo los pesos de un modelo de 8 mil millones de parámetros en FP16 (2 bytes por parámetro)? | 16 | 1 | GB | 8 × 2 = 16 GB.
N: ¿Cuántos GB ocupan los pesos de un modelo de 70 mil millones de parámetros en INT4 (0,5 bytes)? | 35 | 1 | GB | 70 × 0,5 = 35 GB.
Q: ¿Qué es la cuantización? | Comprar más VRAM | *Convertir los pesos de un modelo a formatos más pequeños para ahorrar memoria | Enfriar la GPU | Comprimir video | Por ejemplo, de FP16 a INT4.
VF: Entrenar un modelo necesita más memoria que solo usarlo para inferir. | V | Se guardan gradientes y estados del optimizador.
Q: Para jugar en 1440p en 2025, ¿cuánta VRAM es un buen mínimo según las reseñas? | 4 GB | 6 GB | *12 GB | 48 GB | 12 GB, con 16 GB para más margen.
= La VRAM necesaria depende del uso y la resolución.
= Juegos: 8 GB en 1080p, 12–16 GB en 1440p, 16 GB o más en 4K.
= IA: parámetros × bytes por parámetro + 20–30 % extra.
= Entrenar requiere varias veces más memoria que inferir.
= La cuantización permite usar modelos grandes en tarjetas de consumo.
& VRAM, cuantización, parámetro, INT4, FP16, caché KV, inferencia
`],
["7.6", "Quién fabrica la memoria: Samsung, SK hynix, Micron", 35, false, `
? Si NVIDIA no fabrica memoria, ¿de dónde salen los gigabytes de tu tarjeta?
> Identificar a los tres grandes fabricantes de DRAM y su peso en el mercado.
> Explicar los ciclos de precios de la memoria.
> Describir cómo la HBM cambió la industria de la memoria.
## Tres empresas para casi todo el mundo
La memoria DRAM —la de computadoras, celulares, servidores y tarjetas gráficas— la fabrican principalmente tres empresas, que juntas tienen más del 90 % del mercado:
- **Samsung Electronics** (Corea del Sur): durante décadas la mayor fabricante de memoria del mundo. Sus grandes fábricas están en Hwaseong y Pyeongtaek.
- **SK hynix** (Corea del Sur): parte del grupo SK. Sus fábricas principales están en Icheon y Cheongju, con una planta en Wuxi (China). Líder en HBM.
- **Micron Technology** (EE. UU., con sede en Boise, Idaho): fábricas en Taiwán, Japón, Singapur y EE. UU., y nuevas plantas en construcción en Idaho y Nueva York con apoyo de la ley CHIPS.
También crece **CXMT** (ChangXin Memory, China), apoyada por el gobierno chino. Y hay fabricantes de memoria **flash** (la de los SSD), como Kioxia, Western Digital/SanDisk y YMTC, que es otro mercado.
## Un negocio de ciclos
La memoria es en gran parte un **producto básico** (*commodity*): un chip de 16 gigabits de una marca es casi intercambiable con el de otra. Por eso su precio sube y baja con la oferta y la demanda, en **ciclos** muy marcados:
- Cuando hay escasez, los precios suben, las empresas ganan mucho y construyen más fábricas.
- Las fábricas nuevas tardan dos o tres años en producir; cuando llegan, suele haber exceso de oferta y los precios se desploman.
En 2022–2023 hubo una de las peores caídas: tras la pandemia bajó la demanda de PC y celulares, y Samsung, SK hynix y Micron registraron pérdidas de miles de millones. En 2024–2025 la demanda de IA las rescató.
## La HBM cambió el negocio
La **HBM** no es un producto básico: es difícil de fabricar, requiere colaboración estrecha con NVIDIA o AMD y se vende con contratos anticipados. Se volvió el producto más rentable de la memoria. **SK hynix**, que apostó temprano por la HBM (la desarrolló con AMD desde 2013), se convirtió en el principal proveedor de NVIDIA y en 2025 llegó a superar a Samsung en ingresos por DRAM en algunos trimestres, algo inédito. Samsung, en cambio, tuvo dificultades para que NVIDIA aprobara su HBM3E y perdió terreno. Micron entró con HBM3E para la H200 y Blackwell.
La HBM además consume mucha capacidad de fábrica: producir un gigabyte de HBM ocupa varias veces más superficie de oblea que un gigabyte de memoria normal. Por eso, cuando la IA demanda HBM, puede subir el precio de la memoria para PC y celulares.
## Relación con NVIDIA
NVIDIA compra la memoria a estos proveedores y, en las tarjetas GeForce, suele vendérsela a las marcas socias **junto con el chip GPU** (un «paquete» de GPU más memoria), para asegurar compatibilidad y calidad. En las GPU de centros de datos, la HBM llega a TSMC para el empaquetado CoWoS. Que solo existan tres proveedores es un **riesgo** para la cadena de suministro.
! Oligopolio de la memoria | Tres empresas (Samsung, SK hynix y Micron) fabrican más del 90 % de la DRAM del mundo. La memoria común sigue ciclos de precios muy marcados; la HBM, por su dificultad, se volvió el producto más rentable y convirtió a SK hynix en socio clave de NVIDIA.
@ Los 16 GB de GDDR7 de la «RTX Ejemplo» salen de fábricas de SK hynix en Icheon y de Samsung en Pyeongtaek, en Corea del Sur. NVIDIA (en nuestra historia) los compra y los envía, junto con los chips EX104, a las marcas socias.
# SK hynix y la HBM | SK hynix desarrolló en 2013, junto con AMD, la primera memoria HBM, y desde 2022 fue el principal proveedor de HBM3 para la H100 de NVIDIA. Firmas de análisis como TrendForce estimaron que en 2024 SK hynix tuvo alrededor de la mitad del mercado mundial de HBM. | Comunicados de SK hynix; estimaciones de TrendForce (2024).
% Fabricantes de DRAM | 2025 | Informes de las empresas y estimaciones de TrendForce; participaciones aproximadas y variables por trimestre
| Empresa | País | Participación aproximada en DRAM | Fortaleza |
| Samsung | Corea del Sur | alrededor de 35–40 % | Volumen y variedad |
| SK hynix | Corea del Sur | alrededor de 30–35 % | Líder en HBM |
| Micron | EE. UU. | alrededor de 20–25 % | Fábricas en EE. UU., Japón y Taiwán |
| CXMT | China | alrededor de 5 % | Apoyo estatal |
~ «NVIDIA fabrica la memoria de sus tarjetas.» La compran a Samsung, SK hynix o Micron.
~ «El precio de la memoria siempre baja.» Sube y baja en ciclos; puede encarecer las tarjetas.
~ «Toda la DRAM es igual.» La HBM es mucho más compleja y valiosa que la DRAM común.
* Busca en internet la etiqueta de los chips de memoria de una tarjeta gráfica (aparecen en fotos de reseñas desarmadas) y averigua de qué fabricante son. ¿Por qué crees que una marca usa memoria de dos proveedores distintos en el mismo modelo? | Las etiquetas suelen empezar con «K4» (Samsung), «H5» o «H56» (SK hynix) o un código de Micron con el logo. Se usan dos proveedores para asegurar el suministro y negociar precios; también por disponibilidad en cada momento.
Q: ¿Qué tres empresas fabrican la mayor parte de la DRAM del mundo? | Intel, AMD y NVIDIA | *Samsung, SK hynix y Micron | TSMC, ASML y Zeiss | Apple, Google y Amazon | Juntas tienen más del 90 %.
Q: ¿Por qué el precio de la memoria sube y baja en ciclos? | Por la temperatura | *Porque es casi un producto básico y las fábricas nuevas tardan años, lo que causa escasez y exceso alternados | Porque lo decide NVIDIA | Porque cambia de color | Oferta y demanda con desfase.
VF: SK hynix desarrolló la primera memoria HBM junto con AMD. | V | En 2013.
Q: ¿Por qué la demanda de HBM puede encarecer la memoria de PC y celulares? | Porque usan el mismo ventilador | *Porque la HBM consume varias veces más capacidad de oblea por gigabyte | Porque es ilegal | Porque la fabrica Apple | Se desvía capacidad de fábrica hacia la HBM.
Q: ¿Dónde tiene su sede Micron Technology? | Seúl | Taipéi | *Boise, Idaho (EE. UU.) | Tokio | Micron es la principal fabricante estadounidense de DRAM.
= Samsung, SK hynix y Micron fabrican más del 90 % de la DRAM.
= La memoria común es casi un producto básico y tiene ciclos de precios.
= La HBM es difícil, rentable y cambió el negocio.
= SK hynix se volvió proveedor clave de NVIDIA gracias a la HBM.
= Tener solo tres proveedores es un riesgo para la cadena.
& DRAM, Samsung, SK hynix, Micron, ciclo de la memoria, commodity, HBM, CXMT
`]
  ],
  extra: ``
});
