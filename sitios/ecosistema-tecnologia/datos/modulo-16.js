registrarModulo({
  id: 16, nivel: 4, quizMin: 25,
  titulo: "Familias y gamas de producto",
  desc: "RTX 5070 Ti, RTX PRO 6000, H200, GB200, Jetson, Switch 2… NVIDIA vende muchísimos productos con nombres que confunden. Aquí aprendes a leerlos, a ubicar cada gama de GeForce, las GPU de laptops, las profesionales, las de centros de datos, los sistemas embebidos y los chips de consolas.",
  objetivos: ["Leer correctamente el nombre de una tarjeta de NVIDIA, AMD o Intel.", "Ubicar los modelos GeForce por gama y precio.", "Explicar por qué las GPU de laptop rinden distinto.", "Diferenciar las líneas profesionales, de centros de datos y embebidas.", "Describir el papel de NVIDIA en las consolas de Nintendo."],
  actividad: { min: 45, titulo: "Decodificador de nombres",
    texto: "Para cada nombre de la lista, escribe: marca, generación, gama, sufijo y para qué tipo de usuario es. Después ordénalos de menor a mayor rendimiento aproximado dentro de cada marca.",
    pasos: ["GeForce RTX 5070 Ti", "GeForce RTX 4060 Laptop GPU", "Radeon RX 9070 XT", "Intel Arc B580", "RTX PRO 6000 Blackwell", "H200 NVL", "GeForce RTX 3080 Ti", "Jetson AGX Orin"],
    solucion: "RTX 5070 Ti: NVIDIA, serie 50 (Blackwell), gama alta (70), versión mejorada (Ti), jugadores en 1440p–4K. RTX 4060 Laptop GPU: NVIDIA, serie 40 (Ada), gama media de laptop, potencia según el TGP del fabricante. RX 9070 XT: AMD, serie 9000 (RDNA 4), gama alta de AMD, XT es la versión más potente. Arc B580: Intel, generación B (Battlemage), gama media-baja. RTX PRO 6000 Blackwell: NVIDIA profesional, 96 GB, diseño, IA y estaciones de trabajo. H200 NVL: NVIDIA centro de datos (Hopper con HBM3E), versión PCIe para servidores. RTX 3080 Ti: NVIDIA serie 30 (Ampere, de 2021), gama alta de su generación. Jetson AGX Orin: módulo embebido para robots y máquinas. Dentro de NVIDIA (juegos): 4060 Laptop < 3080 Ti ≈ 5070 Ti (según el juego) — la 5070 Ti suele superar a la 3080 Ti." },
  lecciones: [
["16.1", "Cómo leer un nombre: RTX 5070 Ti, sufijos y generaciones", 40, true, `
? ¿Una «RTX 4080» es mejor o peor que una «RTX 5070»?
> Descomponer el nombre de una tarjeta de NVIDIA en sus partes.
> Interpretar los sufijos y prefijos más comunes.
> Leer los nombres de AMD e Intel.
## Las partes de un nombre de NVIDIA
Tomemos **GeForce RTX 5070 Ti**:
- **GeForce:** la marca para consumo (juegos y creadores).
- **RTX:** indica que tiene **RT Cores** (trazado de rayos) y **Tensor Cores** (IA). Las anteriores sin esas unidades se llamaban **GTX** (por ejemplo, GTX 1660), y las muy básicas, **GT**.
- **50:** la **generación** o serie (RTX 50 = arquitectura Blackwell, 2025). La anterior es la serie 40 (Ada Lovelace), y antes la 30 (Ampere) y la 20 (Turing).
- **70:** la **gama** dentro de la generación: 50 (entrada), 60 (media), 70 (media-alta), 80 (alta) y 90 (tope).
- **Ti:** versión **mejorada** del mismo número (más unidades activas, más memoria o más frecuencia). También existió el sufijo **SUPER** (por ejemplo, RTX 4070 SUPER), con un significado parecido.
## Generación contra gama
Cada generación nueva suele mejorar alrededor de un **20–50 %** a la misma gama de la anterior, aunque varía mucho. Por eso una **gama alta vieja** puede rendir igual o más que una **gama media nueva**. Una RTX 4080 suele rendir más que una RTX 5070 en juegos sin generación de fotogramas; la 5070 puede igualarla usando DLSS 4 con generación múltiple de fotogramas, pero es una comparación con matices. Siempre hay que mirar **pruebas reales**.
## Otros indicadores
- **Laptop GPU:** versión para laptops, con menos energía (lección 16.3).
- **Founders Edition:** la versión de NVIDIA.
- **OC**, **Gaming**, **Ultra**, **Master**: nombres de la marca socia, no de NVIDIA.
- **8 GB / 16 GB:** algunas tarjetas se venden con dos cantidades de memoria; conviene fijarse.
## AMD
**Radeon RX 9070 XT**: Radeon (marca), RX (gama de juegos), **9000** (generación, RDNA 4, 2025), **070** (gama), **XT** (versión más potente; también hubo XTX). Las generaciones anteriores fueron 7000 (RDNA 3) y 6000 (RDNA 2). AMD cambió su numeración en 2025 para parecerse más a la de NVIDIA (la 9070 compite con la 5070).
## Intel
**Arc B580**: Arc (marca), **B** (generación Battlemage; la anterior era **A**, Alchemist; las siguientes se llamarán C y D, de Celestial y Druid), **5** (gama) y **80** (versión).
## Cuidado con los nombres «engañosos»
A veces dos productos con nombre parecido tienen chips distintos, o uno con el mismo nombre rinde distinto. Ejemplos: la RTX 4080 de 12 GB que NVIDIA anunció en 2022 y retiró tras las críticas (se relanzó como RTX 4070 Ti), o versiones de 8 y 16 GB de la misma tarjeta. Lee siempre las especificaciones y las reseñas.
! Nombre de una GeForce | GeForce (marca) + RTX (trazado de rayos e IA) + generación (50) + gama (50 a 90) + sufijo (Ti, SUPER). Una gama alta antigua puede rendir más que una gama media nueva: hay que comparar con pruebas reales.
@ En nuestra historia, el nombre comercial de la «RTX Ejemplo» sería algo como «GeForce RTX X070»: generación nueva y gama media-alta, para jugar en 1440p.
# La RTX 4080 de 12 GB | En septiembre de 2022, NVIDIA anunció dos RTX 4080, de 16 y 12 GB, con chips distintos y una diferencia de rendimiento grande. Tras las críticas de que el nombre confundía a los compradores, NVIDIA canceló la versión de 12 GB en octubre de 2022 y la lanzó en 2023 como RTX 4070 Ti. | Blog de NVIDIA (14 de octubre de 2022) y anuncios de CES 2023.
% Cómo leer los nombres | 2025 | Nomenclatura de NVIDIA, AMD e Intel
| Nombre | Marca | Generación | Gama | Sufijo |
| GeForce RTX 5070 Ti | NVIDIA | 50 (Blackwell) | 70 | Ti |
| GeForce RTX 4060 | NVIDIA | 40 (Ada) | 60 | — |
| Radeon RX 9070 XT | AMD | 9000 (RDNA 4) | 070 | XT |
| Arc B580 | Intel | B (Battlemage) | 5 | 80 |
~ «Un número más grande siempre es mejor.» Depende: una 4080 puede superar a una 5070.
~ «Ti y SUPER son marcas de otras empresas.» Son sufijos de NVIDIA para versiones mejoradas.
~ «OC significa una tarjeta mucho más rápida.» Es un pequeño overclock de fábrica de la marca socia.
* Ordena de la generación más antigua a la más reciente: RTX 3060, GTX 1080, RTX 5060, RTX 2070, RTX 4090. Luego subraya cuáles son de gama alta. | GTX 1080 (2016) → RTX 2070 (2018) → RTX 3060 (2021) → RTX 4090 (2022) → RTX 5060 (2025). Gama alta: GTX 1080 y RTX 4090 (la 2070 es media-alta).
Q: En «RTX 5070 Ti», ¿qué indica el «50»? | La gama | *La generación | La memoria | El precio | RTX 50 es la serie Blackwell.
Q: ¿Qué indicaba el prefijo GTX? | Que tenía RT Cores | *Que era de una generación sin RT Cores ni Tensor Cores | Que era para laptops | Que era profesional | Las RTX añadieron esas unidades desde 2018.
VF: Una tarjeta de gama alta de una generación anterior puede rendir más que una de gama media de la generación nueva. | V | Por eso hay que mirar pruebas reales.
Q: En «Radeon RX 9070 XT», ¿qué significa XT? | Que es para laptops | *Que es la versión más potente de ese modelo | Que es de Intel | Que no tiene memoria | XT es la variante superior.
Q: ¿Qué generación de Intel Arc es la serie B? | Alchemist | *Battlemage | Celestial | Druid | La A fue Alchemist.
= GeForce + RTX + generación + gama + sufijo.
= Las gamas van de 50 (entrada) a 90 (tope).
= Ti y SUPER son versiones mejoradas.
= AMD (RX 9070 XT) e Intel (Arc B580) tienen sus propias reglas.
= Gama alta antigua puede superar a gama media nueva: compara con pruebas.
& GeForce, RTX, GTX, Ti, SUPER, Radeon, Intel Arc, generación, gama
`],
["16.2", "GeForce: gama de entrada, media, alta y entusiasta", 40, true, `
? ¿Cuánto hay que gastar para jugar bien en 1080p, 1440p o 4K?
> Ubicar los modelos GeForce RTX 50 por gama y precio de lista.
> Relacionar cada gama con una resolución y un tipo de usuario.
> Comparar con las alternativas de AMD e Intel.
## La serie RTX 50 (2025)
NVIDIA lanzó la serie RTX 50 a partir de enero de 2025. Precios de lista en EE. UU. (sin impuestos) en su lanzamiento:
- **RTX 5050** (julio de 2025): unos 249 dólares. Entrada.
- **RTX 5060** (mayo de 2025): 299 dólares, 8 GB. Entrada-media, para 1080p.
- **RTX 5060 Ti** (abril de 2025): 379 dólares con 8 GB y 429 con 16 GB. Media.
- **RTX 5070** (marzo de 2025): 549 dólares, 12 GB. Media-alta, para 1440p.
- **RTX 5070 Ti** (febrero de 2025): 749 dólares, 16 GB. Alta, 1440p alto y 4K.
- **RTX 5080** (enero de 2025): 999 dólares, 16 GB. Alta, para 4K.
- **RTX 5090** (enero de 2025): 1.999 dólares, 32 GB. Entusiasta: 4K con trazado de rayos, creadores e IA.
En la práctica, los **precios reales** en tiendas fueron a menudo más altos, sobre todo en los primeros meses y en los modelos más buscados (lección 17.2). En México y España hay que sumar impuestos, importación y márgenes locales.
## Qué esperar de cada gama
- **Entrada (50–60):** juegos en 1080p con ajustes medios-altos; juegos competitivos con muchos FPS; DLSS ayuda mucho.
- **Media (60 Ti–70):** 1440p con buenos ajustes; trazado de rayos moderado con DLSS.
- **Alta (70 Ti–80):** 1440p con todo al máximo o 4K con DLSS.
- **Entusiasta (90):** 4K con trazado de rayos y path tracing, y trabajo profesional o IA local con mucha memoria.
## Y la competencia
- **AMD Radeon RX 9000** (2025): la RX 9070 XT (599 dólares) y la RX 9070 (549) compiten con la 5070 Ti y la 5070; la RX 9060 XT (8 y 16 GB, 299 y 349 dólares) con la 5060 y la 5060 Ti. Suelen ofrecer buen rendimiento por precio en rasterización.
- **Intel Arc B580** (diciembre de 2024, 249 dólares, 12 GB) y **B570**: buena relación precio-rendimiento en gama de entrada.
NVIDIA suele ganar en trazado de rayos, DLSS, eficiencia y software; AMD e Intel suelen dar más memoria o más rendimiento por dinero en ciertos rangos.
## La generación anterior
Cuando sale una generación nueva, la anterior (RTX 40) suele bajar de precio o desaparecer de las tiendas. Comprar una tarjeta de la generación anterior en oferta puede ser buena idea, si tiene suficiente memoria y soporte de software.
! Gamas GeForce RTX 50 | 5050/5060 (entrada, 1080p), 5060 Ti/5070 (media, 1080p–1440p), 5070 Ti/5080 (alta, 1440p–4K), 5090 (entusiasta, 4K, creadores e IA). Precios de lista de lanzamiento en EE. UU. de 249 a 1.999 dólares; los precios reales y locales suelen ser mayores.
@ La «RTX Ejemplo» (ficticia) se ubica en la gama media-alta, como una 5070: 1440p con buenos ajustes, con un precio de lista pensado alrededor de 549 dólares.
# Los precios de la serie RTX 50 | NVIDIA anunció en CES (6 de enero de 2025) los precios de lista de la RTX 5090 (1.999 dólares), 5080 (999), 5070 Ti (749) y 5070 (549); después anunció la 5060 Ti (379 y 429 dólares, abril), la 5060 (299, mayo) y la 5050 (249, julio). | Comunicados y presentaciones de NVIDIA (enero a julio de 2025).
% GeForce RTX 50 en su lanzamiento | 2025 | Especificaciones y precios de lista de NVIDIA en EE. UU. (sin impuestos)
| Modelo | VRAM | Precio de lista (USD) | Uso típico |
| RTX 5060 | 8 GB | 299 | 1080p |
| RTX 5060 Ti | 8 / 16 GB | 379 / 429 | 1080p–1440p |
| RTX 5070 | 12 GB | 549 | 1440p |
| RTX 5070 Ti | 16 GB | 749 | 1440p–4K |
| RTX 5080 | 16 GB | 999 | 4K |
| RTX 5090 | 32 GB | 1.999 | 4K, creadores, IA |
~ «El precio de lista es lo que pagarás.» Los precios reales suelen ser mayores, sobre todo al inicio.
~ «Necesitas una 5090 para jugar bien.» Una tarjeta de gama media basta para 1080p y 1440p.
~ «AMD e Intel no compiten.» Compiten bien en precio, sobre todo en gama media y de entrada.
* Con un presupuesto de 8.000 pesos mexicanos o 450 euros (solo para la tarjeta), ¿qué gamas están a tu alcance? Usa los precios de una tienda de tu país. | Respuesta según el mercado. Con ese presupuesto suelen estar al alcance una RTX 5060 o 5060 Ti de 8 GB, una Radeon RX 9060 XT o una Arc B580; con suerte en ofertas, una 5060 Ti de 16 GB.
Q: ¿Qué tarjeta de la serie RTX 50 es de gama entusiasta? | RTX 5060 | RTX 5070 | RTX 5080 | *RTX 5090 | Tiene 32 GB y cuesta 1.999 dólares de lista.
N: ¿Cuál fue el precio de lista en dólares de la RTX 5070 en su lanzamiento? | 549 | 0 | USD | Se anunció en CES 2025.
VF: Los precios reales de las RTX 50 en tiendas fueron a menudo más altos que su precio de lista. | V | Sobre todo al inicio.
Q: ¿Con qué tarjeta de NVIDIA compite la Radeon RX 9070 XT? | RTX 5060 | *RTX 5070 Ti | RTX 5090 | GTX 1660 | Ambas son de gama alta.
Q: ¿Para qué resolución es típica una RTX 5060? | 8K | 4K | *1080p | 720p | Es de gama de entrada-media.
= La serie RTX 50 va de la 5050 a la 5090.
= Precios de lista en EE. UU.: de 249 a 1.999 dólares.
= Entrada para 1080p, media para 1440p, alta para 4K, entusiasta para todo.
= AMD (RX 9000) e Intel (Arc B) compiten bien en precio.
= Los precios reales y locales suelen ser mayores que el de lista.
& GeForce RTX 50, gama, precio de lista, Radeon RX 9070 XT, Intel Arc B580, 1440p
`],
["16.3", "GPU para portátiles y el límite de potencia (TGP)", 35, false, `
? ¿Por qué dos laptops con la misma «RTX 5070» pueden rendir muy distinto?
> Explicar las diferencias entre las GPU de laptop y las de escritorio.
> Interpretar el TGP de una GPU de laptop.
> Reconocer tecnologías como Max-Q, MUX y Dynamic Boost.
## El mismo nombre, otro chip y otra energía
Una «GeForce RTX 5070 Laptop GPU» **no es** la misma que una RTX 5070 de escritorio. Suele usar un **chip distinto** o con otra configuración, a veces otra cantidad de memoria, y sobre todo mucha **menos energía**: una laptop no puede disipar los 250 W de una tarjeta de escritorio. Por ejemplo, la «RTX 5090 Laptop GPU» usa un chip de la familia GB203 (el de la 5080 de escritorio) con 24 GB, no el GB202 de la 5090 de escritorio.
## El TGP de la laptop
Cada fabricante de laptops decide el **TGP** (potencia máxima de la GPU) dentro de un rango que permite NVIDIA. Por ejemplo, una GPU de gama alta para laptop puede configurarse entre unos 95 y 175 W. Una laptop delgada usará la parte baja; una gruesa con buena refrigeración, la alta. Con el mismo nombre de GPU, la diferencia de rendimiento entre una configuración de bajo TGP y una de alto TGP puede ser del **20–40 %** o más. Por eso hay que revisar el TGP en las especificaciones o en las reseñas.
## Tecnologías para laptops
- **Max-Q:** conjunto de técnicas de NVIDIA para que las GPU funcionen eficientemente en laptops delgadas (ajustes de voltaje, frecuencia y software).
- **Dynamic Boost:** reparte la energía entre CPU y GPU según lo que necesite el juego.
- **Interruptor MUX y Advanced Optimus:** permiten que la GPU dedicada envíe la imagen directamente a la pantalla, sin pasar por la GPU integrada, lo que mejora el rendimiento. Sin MUX, la imagen pasa por la integrada y se pierde algo de rendimiento.
- **Optimus:** apaga la GPU dedicada cuando no se necesita para ahorrar batería.
## Otras limitaciones
- **Temperatura y ruido:** las laptops gamer pueden calentarse y ser ruidosas bajo carga.
- **Batería:** jugando con la GPU dedicada, la batería dura poco (a menudo 1–2 horas); casi siempre se juega conectado.
- **No se puede actualizar:** la GPU está soldada a la placa.
## ¿Laptop o escritorio?
Una laptop gamer ofrece **portabilidad**; una PC de escritorio, **más rendimiento por dinero**, mejor refrigeración y la posibilidad de cambiar piezas. Para un estudiante que se mueve mucho, la laptop puede valer la pena; para quien juega o trabaja siempre en el mismo lugar, el escritorio suele convenir más.
! GPU de laptop y TGP | Las GPU de laptop usan chips o configuraciones distintas y mucha menos energía que las de escritorio con el mismo nombre. El fabricante elige el TGP dentro de un rango, y con el mismo nombre el rendimiento puede variar 20–40 % o más. Conviene revisar el TGP y si tiene interruptor MUX.
@ La versión para laptops del chip EX104 de la «RTX Ejemplo» tendrá un TGP configurable entre 60 y 115 W. Una laptop delgada de 1,8 kg usará 80 W; una gamer gruesa, 115 W.
# La RTX 5090 Laptop GPU | NVIDIA anunció en enero de 2025 que la GeForce RTX 5090 Laptop GPU tiene 10.496 núcleos CUDA y 24 GB de GDDR7, frente a 21.760 núcleos y 32 GB de la RTX 5090 de escritorio, con un TGP mucho menor configurado por cada fabricante. | Especificaciones de NVIDIA para GPU de laptop RTX 50 (CES 2025).
% Escritorio frente a laptop con el mismo nombre | 2025 | Especificaciones de NVIDIA
| Característica | RTX 5090 de escritorio | RTX 5090 Laptop GPU |
| Núcleos CUDA | 21.760 | 10.496 |
| Memoria | 32 GB | 24 GB |
| Potencia | 575 W | rango configurable, muy menor (del orden de 95–175 W) |
~ «La GPU de laptop rinde igual que la de escritorio del mismo nombre.» Rinde bastante menos.
~ «Todas las laptops con la misma GPU rinden igual.» El TGP y la refrigeración cambian mucho el rendimiento.
~ «Se puede cambiar la GPU de una laptop.» Casi siempre está soldada.
* Busca dos laptops con la misma GPU y anota su TGP, su peso y su precio. ¿Cuál esperarías que rinda más y por qué? | Respuesta según los modelos. En general, la laptop con mayor TGP (y normalmente más gruesa y pesada) rendirá más; la más delgada, con menor TGP, rendirá menos pero será más portátil.
Q: ¿Qué es el TGP de una GPU de laptop? | Su tamaño | *La potencia máxima configurada por el fabricante | El precio | La resolución | Cambia mucho el rendimiento.
Q: ¿Para qué sirve un interruptor MUX? | Para cargar la batería | *Para que la GPU dedicada envíe la imagen directamente a la pantalla | Para enfriar | Para conectar el mouse | Mejora el rendimiento en juegos.
VF: Dos laptops con la misma GPU pueden tener diferencias de rendimiento del 20–40 % por su TGP. | V | Por eso hay que revisar especificaciones.
Q: ¿Qué hace Optimus? | Sube la frecuencia | *Apaga la GPU dedicada cuando no se necesita para ahorrar batería | Instala juegos | Mide la temperatura del cuarto | Usa la GPU integrada en tareas ligeras.
Q: ¿Cuál es una ventaja de una PC de escritorio frente a una laptop gamer? | Portabilidad | *Más rendimiento por dinero y posibilidad de cambiar piezas | Menos peso | Batería | La laptop gana en portabilidad.
= Las GPU de laptop rinden menos que las de escritorio con el mismo nombre.
= El fabricante elige el TGP dentro de un rango.
= Max-Q, Dynamic Boost, MUX y Optimus ayudan a la eficiencia y al rendimiento.
= Las laptops se calientan, gastan batería y no se actualizan.
= Escritorio: más rendimiento por dinero; laptop: portabilidad.
& GPU de laptop, TGP, Max-Q, Dynamic Boost, MUX, Optimus
`],
["16.4", "Profesionales: de Quadro a RTX PRO", 40, false, `
? ¿Por qué una tarjeta profesional puede costar cuatro veces más que una GeForce con un chip parecido?
> Describir la historia de las tarjetas profesionales de NVIDIA.
> Explicar qué ofrecen frente a las GeForce.
> Identificar a sus usuarios típicos.
## Una línea para el trabajo
Desde 1999–2000, NVIDIA vende tarjetas para **estaciones de trabajo**: computadoras de ingenieros, arquitectos, animadores, científicos y médicos. Su marca fue **Quadro** durante unos 20 años. En 2020, con Ampere, NVIDIA dejó de usar el nombre Quadro y pasó a llamarlas «NVIDIA RTX» (por ejemplo, RTX A6000); con Ada, **RTX 6000 Ada**; y en 2025, con Blackwell, adoptó la marca **RTX PRO** (por ejemplo, **RTX PRO 6000 Blackwell**, con **96 GB** de GDDR7).
## Qué ofrecen frente a una GeForce
Usan chips de la misma arquitectura (a veces el mismo chip), pero con:
- **Mucha más memoria:** 24, 48 o 96 GB, para escenas 3D gigantes, simulaciones e IA.
- **Memoria con corrección de errores (ECC):** detecta y corrige errores en la memoria, importante en cálculos que no pueden fallar.
- **Drivers certificados:** los fabricantes de software profesional (Autodesk, Dassault, Siemens, Adobe, PTC y otros, llamados ISV) prueban y certifican sus programas con estas tarjetas. Si algo falla, el soporte es oficial.
- **Diseños para estaciones de trabajo:** tarjetas de doble ranura con turbina que expulsa el aire (para meter varias en un equipo) o versiones para servidores.
- **Funciones profesionales:** sincronización de varias pantallas, virtualización (vGPU, para compartir una GPU entre varios usuarios remotos) y soporte de largo plazo.
- **Garantía y soporte** empresarial.
## El precio
Por todo eso, y porque los clientes son empresas que facturan con esas herramientas, los precios son mucho mayores: una RTX 6000 Ada se lanzó en unos 6.800 dólares, y la RTX PRO 6000 Blackwell se ofreció en torno a 8.000–9.000 dólares según el canal. Para NVIDIA, el segmento **Professional Visualization** aportó unos 1.900 millones de dólares en el año fiscal 2025 (lección 23.2): pequeño frente a los centros de datos, pero muy rentable.
## ¿GeForce o profesional?
Muchos creadores independientes usan GeForce con drivers **Studio** (lección 19.3), que dan buena estabilidad en programas creativos a menor precio. La tarjeta profesional tiene sentido cuando:
- se necesita **más memoria** de la que tienen las GeForce;
- el software exige **certificación** o la empresa necesita **soporte oficial**;
- se requieren **ECC**, **virtualización** o varias GPU en un mismo equipo.
! Tarjetas profesionales (RTX PRO, antes Quadro) | Tarjetas para estaciones de trabajo con chips similares a las GeForce, pero con mucha más memoria, ECC, drivers certificados por los fabricantes de software, funciones de virtualización y soporte empresarial. Cuestan mucho más porque sus clientes son empresas.
@ Una arquitecta de Bogotá que diseña con la «RTX Ejemplo» se queda sin memoria al renderizar un edificio entero. Su empresa le compra una tarjeta profesional con 48 GB y drivers certificados para su programa de diseño.
# El fin de la marca Quadro | En octubre de 2020, NVIDIA presentó la RTX A6000 (Ampere) con 48 GB de memoria y dejó de usar la marca Quadro en su nueva generación de tarjetas profesionales. En 2025, con Blackwell, presentó la familia RTX PRO, con la RTX PRO 6000 Blackwell de 96 GB. | Comunicados de NVIDIA (octubre de 2020 y marzo de 2025).
% Tarjetas profesionales de gama alta | 2025 | Especificaciones de NVIDIA; precios aproximados de lanzamiento
| Tarjeta | Arquitectura | Memoria | Precio aproximado |
| Quadro RTX 8000 | Turing (2018) | 48 GB | unos 5.500 USD |
| RTX A6000 | Ampere (2020) | 48 GB | unos 4.650 USD |
| RTX 6000 Ada | Ada (2022) | 48 GB | unos 6.800 USD |
| RTX PRO 6000 Blackwell | Blackwell (2025) | 96 GB | unos 8.000–9.000 USD |
~ «Las tarjetas profesionales son mucho más rápidas en juegos.» No están pensadas para juegos y a veces rinden igual o menos.
~ «Son GeForce con otro nombre.» Tienen más memoria, ECC, drivers certificados y soporte.
~ «Todo creador necesita una tarjeta profesional.» Muchos trabajan bien con GeForce y drivers Studio.
* Una empresa de arquitectura tiene 10 diseñadores. Compara el costo de comprar 10 GeForce de gama alta frente a 10 tarjetas profesionales, y escribe dos razones para cada opción. | Ejemplo: 10 × 1.000 USD = 10.000 USD con GeForce frente a 10 × 6.800 = 68.000 USD con profesionales. A favor de GeForce: mucho más baratas, rinden bien. A favor de profesionales: más memoria para proyectos grandes, drivers certificados y soporte oficial si algo falla en un proyecto con fecha de entrega.
Q: ¿Cómo se llamaban las tarjetas profesionales de NVIDIA durante unos 20 años? | Titan | *Quadro | Tesla | Jetson | En 2020 se dejó de usar ese nombre.
Q: ¿Qué es la memoria ECC? | Memoria más barata | *Memoria con corrección de errores | Un tipo de ventilador | Memoria para juegos | Detecta y corrige errores.
VF: La RTX PRO 6000 Blackwell tiene 96 GB de memoria. | V | Usa GDDR7.
Q: ¿Qué significa que un driver esté «certificado»? | Que es gratis | *Que el fabricante de software lo probó y lo garantiza con sus programas | Que tiene más FPS | Que lo hizo AMD | Los ISV certifican sus programas.
Q: ¿Cuándo conviene una tarjeta profesional en lugar de una GeForce? | Para jugar en 1080p | *Cuando se necesita más memoria, certificación o soporte oficial | Siempre | Nunca | Por ejemplo, en empresas de diseño.
= Las tarjetas profesionales se llamaron Quadro hasta 2020; hoy son RTX PRO.
= Ofrecen más memoria, ECC, drivers certificados, virtualización y soporte.
= Cuestan varias veces más que una GeForce.
= El segmento Professional Visualization es pequeño pero rentable.
= Muchos creadores usan GeForce con drivers Studio.
& Quadro, RTX PRO, estación de trabajo, ECC, driver certificado, ISV, vGPU
`],
["16.5", "Centros de datos: A100, H100, H200, B200, GB200 NVL72 y Rubin", 50, true, `
? ¿Qué compra exactamente una empresa como Microsoft o Meta cuando dice que compró «cientos de miles de GPU»?
> Describir los principales productos de NVIDIA para centros de datos.
> Diferenciar GPU, placas HGX, sistemas DGX y racks NVL.
> Conocer la hoja de ruta de NVIDIA hasta Rubin.
## De la tarjeta al rack
En los centros de datos, NVIDIA vende varios niveles de producto:
- **La GPU** en módulo **SXM** (que se monta directamente en una placa de servidor, con más energía y NVLink) o en tarjeta **PCIe** para servidores normales.
- **HGX:** una placa con **8 GPU** conectadas por NVLink, que los fabricantes de servidores (Dell, HPE, Supermicro, Lenovo, Foxconn y otros) integran en sus equipos.
- **DGX:** el servidor completo de NVIDIA con 8 GPU, CPU, redes y software. Para muchos clientes es la «unidad» de compra.
- **Racks NVL:** como el **GB200 NVL72**, un rack con 72 GPU y 36 CPU Grace que funciona casi como una sola GPU (lección 8.6).
- **SuperPOD:** muchos racks conectados, listos para ser una supercomputadora de IA.
## Las generaciones recientes
- **A100** (2020, Ampere): 40 u 80 GB de HBM2E. La GPU que entrenó los primeros grandes modelos de lenguaje.
- **H100** (2022, Hopper): 80 GB de HBM3, FP8 y el Transformer Engine. Se volvió el emblema del auge de la IA; su precio por unidad se estimaba en unos **25.000–40.000 dólares** según el volumen y el momento.
- **H200** (2024): misma base que la H100 con 141 GB de HBM3E.
- **B200** y **GB200** (2024–2025, Blackwell): dos chips unidos, hasta 192 GB de HBM3E, FP4. El rack GB200 NVL72 se estimaba en unos **3 millones de dólares**.
- **B300 / GB300** (Blackwell Ultra, 2025): más memoria (288 GB de HBM3E) y más rendimiento en inferencia.
- **Rubin** (Vera Rubin, 2026): HBM4 y la CPU Vera; NVIDIA anunció después **Rubin Ultra** (2027) y **Feynman** (2028).
## Otros productos
- **L40S** y **L4**: GPU con memoria GDDR, para inferencia, video y gráficos en la nube, más baratas.
- **Grace**: la CPU de NVIDIA, también vendida sola.
- **Redes**: tarjetas ConnectX y BlueField, conmutadores InfiniBand (Quantum) y Ethernet (Spectrum-X).
## Por qué cuestan tanto
Una GPU de centro de datos no compite en un mercado de consumo: los clientes la usan para generar ingresos (venden servicios de IA o en la nube) y la comparan con el costo total de alternativas. Además, en 2023–2024 la demanda superaba con mucho la oferta. Eso permite a NVIDIA vender con márgenes brutos muy superiores a los de GeForce.
! Productos de centros de datos | NVIDIA vende GPU (SXM o PCIe), placas HGX de 8 GPU, servidores DGX, racks NVL72 y SuperPOD, más CPU Grace y redes. Las generaciones recientes son A100, H100, H200, B200/GB200, B300/GB300 y Rubin; cada una se vende por decenas de miles de dólares por GPU.
@ En un centro de datos de Querétaro o de Madrid, una nube instala 20 racks GB200 NVL72: 1.440 GPU Blackwell. Cada GPU cuesta lo mismo que decenas de «RTX Ejemplo».
# El GB300 NVL72 | En marzo de 2025, en GTC, NVIDIA presentó Blackwell Ultra (GB300 NVL72), con 288 GB de HBM3E por GPU, y confirmó su hoja de ruta: Vera Rubin en 2026, Rubin Ultra en 2027 y la arquitectura Feynman en 2028. | Presentación de NVIDIA en GTC (18 de marzo de 2025).
% GPU de centros de datos de NVIDIA | 2025 | Especificaciones de NVIDIA; precios no oficiales, estimados por analistas
| GPU | Año | Memoria | Precio estimado por GPU |
| A100 | 2020 | 40–80 GB HBM2E | unos 10.000–15.000 USD |
| H100 | 2022 | 80 GB HBM3 | unos 25.000–40.000 USD |
| H200 | 2024 | 141 GB HBM3E | similar o mayor que la H100 |
| B200 | 2024–2025 | hasta 192 GB HBM3E | unos 30.000–40.000 USD o más |
| B300 | 2025 | 288 GB HBM3E | no publicado |
~ «Las GPU de centros de datos son GeForce muy grandes.» Tienen otros chips, memoria HBM, NVLink y otro software.
~ «NVIDIA publica los precios de sus GPU de IA.» Se negocian con cada cliente; las cifras son estimaciones.
~ «Una empresa compra GPU sueltas.» Suele comprar servidores HGX/DGX o racks completos.
* Un cliente compra 10 racks GB200 NVL72 a unos 3 millones de dólares cada uno. ¿Cuánto gasta y cuántas GPU recibe? ¿Cuánto cuesta en promedio cada GPU (incluyendo CPU, red y rack)? | 10 × 3 = 30 millones de dólares. GPU: 10 × 72 = 720. Costo promedio: 30.000.000 ÷ 720 ≈ 41.700 dólares por GPU, con todo incluido.
Q: ¿Qué es una placa HGX? | Una tarjeta para juegos | *Una placa con 8 GPU conectadas por NVLink para servidores | Un monitor | Una fuente de poder | Los fabricantes de servidores la integran.
Q: ¿Qué GPU fue el emblema del auge de la IA en 2023? | A100 | *H100 | L4 | RTX 4090 | De arquitectura Hopper.
VF: El GB300 tiene 288 GB de memoria HBM3E por GPU. | V | Es Blackwell Ultra (2025).
N: Un rack NVL72 tiene 72 GPU. ¿Cuántas GPU hay en 5 racks? | 360 | 0 | GPU | 5 × 72 = 360.
Q: ¿Qué arquitectura de centros de datos sigue a Blackwell en 2026? | Hopper | Ampere | *Rubin | Turing | Vera Rubin, con HBM4.
= NVIDIA vende GPU, placas HGX, servidores DGX, racks NVL72 y SuperPOD.
= A100 → H100 → H200 → B200/GB200 → B300/GB300 → Rubin.
= Las GPU de IA cuestan decenas de miles de dólares cada una.
= También vende CPU Grace y redes.
= Los precios se negocian y los márgenes son muy altos.
& HGX, DGX, SXM, GB200 NVL72, H100, B200, Rubin, SuperPOD
`],
["16.6", "Sistemas embebidos y de escritorio para IA: Jetson, DRIVE, DGX Spark", 35, false, `
? ¿Qué computadora lleva un robot de almacén o un auto con asistencia de manejo?
> Describir la línea Jetson para robots y máquinas.
> Explicar la plataforma DRIVE para autos.
> Conocer las computadoras personales de IA de NVIDIA, como DGX Spark.
## Computación embebida
Un **sistema embebido** es una computadora dentro de otro aparato: un robot, un dron, una cámara inteligente, una máquina industrial. Necesita ser pequeño, consumir poco y funcionar sin parar. NVIDIA ofrece para eso los módulos **Jetson**: computadoras del tamaño de una tarjeta de crédito con CPU Arm, GPU con núcleos CUDA y Tensor Cores, memoria y entradas para cámaras y sensores.
- **Jetson Nano** (2019): kit de iniciación de unos 99 dólares, popular en escuelas y aficionados.
- **Jetson Orin** (2022–2023): familia de gama media y alta; el **Orin Nano Super** (diciembre de 2024) se ofreció en unos 249 dólares como kit de desarrollo.
- **Jetson AGX Thor** (2025): basado en Blackwell, pensado para robots humanoides.
Se programan con el mismo software que las GPU grandes (CUDA, TensorRT), lo que permite entrenar en la nube y ejecutar en el robot.
## DRIVE: la computadora del auto
**DRIVE** es la plataforma de NVIDIA para autos: chips **Orin** (2022, unos 254 billones de operaciones por segundo en INT8) y **Thor** (2025), y software para percepción, planeación y simulación. Fabricantes como Mercedes-Benz, Volvo, Jaguar Land Rover, BYD, Xiaomi, Li Auto y otros usan chips DRIVE en algunos modelos. El segmento **Automotive** de NVIDIA (que incluye esto) aportó unos 1.700 millones de dólares en el año fiscal 2025.
## Computadoras personales de IA
NVIDIA también lanzó equipos de escritorio para desarrolladores de IA:
- **DGX Spark** (anunciada como Project DIGITS en 2025, entregas desde octubre de 2025): una computadora pequeña con el superchip **GB10** (CPU Arm + GPU Blackwell) y **128 GB de memoria unificada**, por unos 3.999 dólares, capaz de ejecutar modelos de IA grandes en un escritorio.
- **DGX Station**: una estación de trabajo mucho más potente, con un superchip Grace Blackwell Ultra.
Estos productos compiten con equipos como los Mac con chips M de mucha memoria unificada o PC con AMD Ryzen AI Max.
## ¿Por qué le interesan a NVIDIA?
Son mercados pequeños frente a los centros de datos, pero estratégicos: llevan el ecosistema CUDA a la **robótica**, los **autos** y los **desarrolladores**, que más tarde comprarán o rentarán GPU grandes. Jensen Huang presenta la robótica como la «siguiente ola» de la IA (lección 26.2).
! Jetson, DRIVE y DGX Spark | Jetson son módulos embebidos con GPU para robots y máquinas; DRIVE es la plataforma de chips (Orin, Thor) y software para autos; DGX Spark es una computadora de escritorio para IA con 128 GB de memoria unificada. Llevan el ecosistema CUDA fuera de los centros de datos.
@ Un estudiante de robótica de Lima prueba en su «RTX Ejemplo» un modelo de visión, y luego lo instala en un Jetson Orin Nano montado en su robot. El mismo código funciona en ambos.
# El Jetson Orin Nano Super | En diciembre de 2024, NVIDIA presentó el kit de desarrollo Jetson Orin Nano Super a 249 dólares, con una mejora de rendimiento en IA generativa frente al modelo anterior, dirigido a estudiantes, aficionados y empresas pequeñas de robótica. | Blog y comunicado de NVIDIA (17 de diciembre de 2024).
% Productos de NVIDIA fuera de los centros de datos y los juegos | 2025 | Sitio y comunicados de NVIDIA
| Producto | Para qué | Precio aproximado |
| Jetson Orin Nano Super (kit) | Robots, aprendizaje | 249 USD |
| Jetson AGX Thor | Robots humanoides | varios miles de USD |
| DRIVE Orin / Thor | Autos | se vende a fabricantes |
| DGX Spark | Escritorio de IA | 3.999 USD |
~ «Los robots usan GPU de juegos.» Usan módulos embebidos como Jetson, más pequeños y eficientes.
~ «Solo Tesla usa chips para conducción autónoma.» Muchos fabricantes usan DRIVE de NVIDIA u otras plataformas.
~ «Para usar IA en casa hace falta un centro de datos.» Equipos como DGX Spark o PC con buenas GPU ejecutan modelos grandes.
* Elige un producto de esta lección y explica qué problema resuelve, quién lo compra y cómo se relaciona con CUDA. | Ejemplo: Jetson Orin Nano: permite que un robot o dron ejecute visión por computadora sin conexión; lo compran estudiantes, laboratorios y empresas de robótica; usa CUDA y TensorRT, así que el código desarrollado en una GPU de PC funciona en el robot.
Q: ¿Para qué sirven los módulos Jetson? | Para jugar | *Para dar IA a robots, drones y máquinas | Para enfriar servidores | Para minar | Son computadoras embebidas con GPU.
Q: ¿Qué plataforma de NVIDIA se usa en autos? | Jetson | *DRIVE | GeForce NOW | Quadro | Chips Orin y Thor.
VF: DGX Spark tiene 128 GB de memoria unificada y se vende por unos 3.999 dólares. | V | Usa el superchip GB10.
Q: ¿Qué es un sistema embebido? | Un videojuego | *Una computadora dentro de otro aparato | Una nube | Un monitor | Por ejemplo, la de un robot o una cámara.
Q: ¿Por qué estos productos son estratégicos para NVIDIA? | Porque dan la mayoría de sus ingresos | *Porque llevan el ecosistema CUDA a robótica, autos y desarrolladores | Porque son baratos de hacer | Porque compiten con Apple en celulares | Son mercados pequeños pero de futuro.
= Jetson lleva GPU e IA a robots y máquinas.
= DRIVE (Orin, Thor) es la plataforma de NVIDIA para autos.
= DGX Spark y DGX Station son computadoras personales de IA.
= Todos usan CUDA y el mismo software que las GPU grandes.
= Son mercados pequeños pero estratégicos.
& Jetson, DRIVE, Orin, Thor, DGX Spark, sistema embebido, robótica
`],
["16.7", "Consolas: Nintendo Switch y Switch 2", 30, false, `
? ¿Por qué Nintendo, que no compite en potencia con PlayStation, eligió a NVIDIA para sus consolas?
> Describir el chip de la Nintendo Switch y de la Switch 2.
> Explicar qué gana NVIDIA y qué gana Nintendo con esta relación.
> Comparar con los chips de AMD en PlayStation y Xbox.
## La Switch original
La **Nintendo Switch** (marzo de 2017) es una consola híbrida: se juega en el televisor o como portátil. Necesitaba un chip potente para su tamaño pero de **bajo consumo**. Nintendo eligió una versión personalizada del **Tegra X1** de NVIDIA, un SoC con CPU Arm y GPU de arquitectura **Maxwell**, el mismo tipo de chip que NVIDIA había desarrollado para tabletas y su consola Shield (lección 4.7). NVIDIA también aportó software: herramientas de desarrollo, controladores y bibliotecas gráficas.
La Switch fue un enorme éxito: Nintendo informó que superó los **150 millones** de unidades vendidas, entre las consolas más vendidas de la historia. Para NVIDIA fue un ingreso estable durante años (dentro de su segmento de OEM y otros) y una prueba de que su tecnología móvil tenía valor.
## La Switch 2
La **Nintendo Switch 2** salió a la venta el **5 de junio de 2025**. Usa un chip **personalizado de NVIDIA** con:
- CPU Arm;
- GPU de arquitectura **Ampere** con núcleos RT y **Tensor Cores**;
- soporte para **trazado de rayos** y **DLSS**, que permite generar imágenes a mayor resolución con IA, clave para que una consola portátil muestre juegos en 4K en el televisor.
Nintendo informó que vendió más de **3,5 millones** de unidades en sus primeros cuatro días, el mejor lanzamiento de una consola de su historia, y más de 10 millones en sus primeros meses.
## ¿Por qué NVIDIA y no AMD?
- Nintendo necesitaba un chip **eficiente** para portátil, una de las fortalezas de los chips Tegra.
- **Compatibilidad**: seguir con NVIDIA facilitaba que la Switch 2 ejecute juegos de la primera Switch.
- **DLSS** y el software de NVIDIA dan más calidad de imagen con poca potencia.
## Las demás consolas
- **PlayStation 4 y 5** y **Xbox One y Series**: chips de **AMD** (APU con CPU Zen y GPU Radeon). AMD domina las consolas de sobremesa.
- Las consolas portátiles para PC (Steam Deck de Valve, ROG Ally de ASUS, Legion Go de Lenovo) usan sobre todo chips de **AMD**; algunas, de Intel.
Para NVIDIA, las consolas son un negocio pequeño frente a los centros de datos, pero le dan millones de usuarios de su tecnología y presencia en el mundo de los videojuegos.
! NVIDIA en las consolas Nintendo | La Switch (2017) usa un Tegra X1 personalizado con GPU Maxwell; la Switch 2 (2025) usa un chip personalizado con GPU Ampere, núcleos RT, Tensor Cores y DLSS. Nintendo eligió a NVIDIA por eficiencia, compatibilidad y DLSS; PlayStation y Xbox usan chips de AMD.
@ El chip de la Switch 2 y la «RTX Ejemplo» comparten ideas: Tensor Cores para DLSS y RT Cores. Uno funciona con unos 10–20 W en tus manos; el otro, con 250 W en tu escritorio.
# El lanzamiento de la Switch 2 | Nintendo informó que la Switch 2 vendió más de 3,5 millones de unidades en sus primeros cuatro días tras su lanzamiento del 5 de junio de 2025, la cifra más alta de un hardware de Nintendo en ese plazo. NVIDIA confirmó que el procesador es un chip personalizado con GPU de arquitectura Ampere, RT Cores y Tensor Cores. | Comunicados de Nintendo (junio de 2025) y blog de NVIDIA.
% Quién hace el chip de cada consola | 2025 | Especificaciones de Nintendo, Sony, Microsoft y Valve
| Consola | Año | Chip de |
| Nintendo Switch | 2017 | NVIDIA (Tegra X1, Maxwell) |
| PlayStation 5 | 2020 | AMD (Zen 2 + RDNA 2) |
| Xbox Series X y S | 2020 | AMD (Zen 2 + RDNA 2) |
| Steam Deck | 2022 | AMD |
| Nintendo Switch 2 | 2025 | NVIDIA (chip personalizado, Ampere) |
~ «La Switch usa una GeForce.» Usa un SoC de la familia Tegra, con CPU y GPU juntas.
~ «NVIDIA hace los chips de todas las consolas.» PlayStation y Xbox usan chips de AMD.
~ «Las consolas portátiles no pueden usar IA para la imagen.» La Switch 2 usa DLSS.
* Compara la Switch 2 con una PS5 en tres aspectos: quién hizo el chip, para qué se diseñó (portátil o sobremesa) y qué tecnologías destacan. | Switch 2: chip de NVIDIA (Ampere, Arm), diseñada como híbrida portátil con bajo consumo, destaca DLSS y trazado de rayos. PS5: chip de AMD (Zen 2 + RDNA 2), consola de sobremesa con más potencia y consumo, destaca su SSD rápido y trazado de rayos.
Q: ¿Qué chip usa la Nintendo Switch original? | AMD Zen | *NVIDIA Tegra X1 | Apple A12 | Intel Core | Con GPU Maxwell.
Q: ¿En qué fecha salió la Switch 2? | 2017 | 2020 | *5 de junio de 2025 | 2026 | Vendió más de 3,5 millones en cuatro días.
VF: La Switch 2 usa DLSS gracias a sus Tensor Cores. | V | Es un chip personalizado de NVIDIA.
Q: ¿Qué empresa hace los chips de PS5 y Xbox Series? | NVIDIA | *AMD | Intel | Qualcomm | APU con Zen 2 y RDNA 2.
Q: ¿Por qué Nintendo eligió a NVIDIA? | Porque era la más barata del mundo | *Por eficiencia en portátil, compatibilidad con la primera Switch y DLSS | Porque AMD no existe | Porque NVIDIA fabrica las consolas | Tres razones principales.
= La Switch (2017) usa un Tegra X1 de NVIDIA y vendió más de 150 millones.
= La Switch 2 (2025) usa un chip personalizado con GPU Ampere y DLSS.
= Nintendo eligió a NVIDIA por eficiencia, compatibilidad y DLSS.
= PlayStation, Xbox y la mayoría de las portátiles de PC usan AMD.
= Las consolas son un negocio pequeño pero visible para NVIDIA.
& Nintendo Switch, Switch 2, Tegra X1, DLSS, SoC, APU, consola
`]
  ],
  extra: ``
});
