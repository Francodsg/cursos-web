registrarModulo({
  id: 15, nivel: 4, quizMin: 25,
  titulo: "Del chip a la tarjeta: las marcas socias",
  desc: "NVIDIA diseña el chip, pero casi todas las tarjetas que se venden las fabrican otras empresas: ASUS, MSI, Gigabyte, Zotac, PNY, Palit y muchas más. Aquí aprendes cómo funciona esa relación, por qué EVGA se fue, cómo se ensambla una tarjeta, quién gana cuánto y quiénes son los socios de AMD e Intel.",
  objetivos: ["Diferenciar diseño de referencia, Founders Edition y modelos personalizados.", "Reconocer a las principales marcas socias y sus líneas.", "Explicar el caso EVGA y lo que revela del negocio.", "Describir el proceso de ensamblaje de una tarjeta.", "Estimar los márgenes de cada eslabón."],
  actividad: { min: 40, titulo: "Comparar 3 versiones de un mismo chip",
    texto: "Elige un modelo actual, por ejemplo la GeForce RTX 5070, y busca en la página de los fabricantes o en una tienda tres versiones: la Founders Edition de NVIDIA (si existe), una versión económica de una marca socia y una versión de gama alta de otra marca. Llena una tabla con: frecuencia de impulso, largo, número de ranuras, número de ventiladores, conectores de energía, garantía y precio en pesos mexicanos o euros.",
    pasos: ["Llena la tabla de las tres versiones.", "Calcula la diferencia de precio entre la más barata y la más cara en porcentaje.", "Busca una reseña que compare temperaturas y ruido.", "Decide cuál comprarías y justifica en tres líneas."],
    solucion: "Lo típico es encontrar frecuencias de impulso que varían solo entre un 1 y un 5 %, diferencias grandes de tamaño (de 2 a 3,5 ranuras), de ruido y de temperatura, y una diferencia de precio del 15 al 40 % entre la versión más barata y la más cara. El rendimiento en juegos suele variar muy poco (1–4 %). Una buena justificación considera el tamaño del gabinete, el ruido, la garantía en tu país y el precio real, no solo la frecuencia anunciada." },
  lecciones: [
["15.1", "Diseño de referencia, Founders Edition y modelos personalizados", 40, true, `
? Si compras una «RTX 5070», ¿quién fabricó realmente tu tarjeta?
> Explicar qué es un diseño de referencia.
> Diferenciar la Founders Edition de NVIDIA de los modelos de las marcas socias.
> Reconocer en qué se diferencian los modelos personalizados.
## Quién hace qué
NVIDIA diseña y vende el **chip GPU**. Para cada chip publica un **diseño de referencia**: un plano de la placa (PCB), con las etapas de energía, la memoria, los conectores y las especificaciones mínimas (frecuencias, consumo, temperaturas). Las **marcas socias** (en inglés *AIB partners* o *AIC partners*, de *add-in board* o *add-in card*) compran los chips (casi siempre junto con la memoria) y fabrican tarjetas con su propia marca. Pueden usar el diseño de referencia o crear el suyo.
## La Founders Edition
Además, NVIDIA vende algunas tarjetas con su propia marca: la **Founders Edition** (FE). Existe desde la GTX 1080 (2016); antes, las tarjetas de NVIDIA se llamaban simplemente «de referencia». La FE la diseña NVIDIA de principio a fin, incluido el disipador (por ejemplo, el de doble flujo pasante de la RTX 5090, lección 9.4), y la fabrican para NVIDIA empresas por contrato. Se vende en la tienda de NVIDIA y en algunos comercios, en una lista limitada de países, normalmente a su **precio de lista** (MSRP). En muchos países de Latinoamérica la FE no se vende oficialmente, así que casi todas las tarjetas son de marcas socias.
## Modelos personalizados
Las marcas socias diferencian sus modelos con:
- **Disipadores** más grandes o silenciosos (más ventiladores, más aletas, cámaras de vapor).
- **PCB propio** con más fases de energía o componentes de mejor calidad.
- **Frecuencias de fábrica** un poco más altas (modelos «OC»).
- **Límites de potencia** mayores.
- **BIOS doble** (modo silencioso y modo rendimiento).
- **Diseño**: luces RGB, colores (blanco, negro), pantallas pequeñas, materiales.
- **Garantía** y soporte local.
- **Tamaño**: modelos compactos para gabinetes pequeños.
## Escalones de precio
Cada marca suele tener varias líneas para el mismo chip:
- **De entrada** (cerca del precio de lista): disipador sencillo, sin overclock.
- **Media**: mejor disipador y algo de overclock.
- **Premium**: disipador enorme, PCB reforzado, luces y precio mucho mayor.
La diferencia de rendimiento entre la más barata y la más cara del mismo chip suele ser **pequeña** (del 1 al 5 %); lo que cambia más es el **ruido**, la **temperatura**, el **tamaño** y la **estética**.
! Founders Edition y modelos de marcas socias | NVIDIA diseña el chip y un diseño de referencia; vende su propia tarjeta, la Founders Edition, en algunos países. Las marcas socias compran el chip y fabrican modelos personalizados con disipadores, placas, frecuencias y diseños propios; con el mismo chip, el rendimiento cambia poco.
@ La «RTX Ejemplo» tendrá una Founders Edition vendida solo en EE. UU. y algunos países de Europa. En México y en España se venderá sobre todo en versiones de marcas socias, desde un modelo sencillo de dos ventiladores hasta uno premium de tres.
# El nombre Founders Edition | NVIDIA presentó la «Founders Edition» en mayo de 2016 con la GeForce GTX 1080, como nombre para su tarjeta de diseño propio, que antes se llamaba «de referencia», y la ofreció a un precio superior al precio de lista de las marcas socias en esa generación. En generaciones posteriores, la FE se vendió al precio de lista. | Presentación de la GTX 1080 de NVIDIA (mayo de 2016) y anuncios posteriores.
% Qué cambia entre versiones del mismo chip | 2025 | Comparaciones típicas de reseñas especializadas
| Característica | Cambia mucho | Cambia poco |
| Ruido y temperatura | ✓ | |
| Tamaño y número de ranuras | ✓ | |
| Precio | ✓ | |
| Rendimiento en juegos | | ✓ (1–5 %) |
| Cantidad de memoria | | ✓ (casi siempre igual) |
~ «NVIDIA fabrica todas las tarjetas GeForce.» La mayoría las fabrican marcas socias.
~ «La versión más cara del mismo chip es mucho más rápida.» Suele ser solo un poco más rápida; cambia más el ruido y el tamaño.
~ «La Founders Edition se vende en todos los países.» Solo en algunos; en muchos lugares no está disponible oficialmente.
* Busca la Founders Edition y dos modelos de marcas socias del mismo chip. Escribe tres diferencias y tres cosas que son iguales. | Diferencias típicas: tamaño, número de ventiladores, frecuencia de impulso, luces, precio, garantía. Iguales: el chip, la cantidad y tipo de memoria, las funciones (DLSS, trazado de rayos, NVENC), los drivers.
Q: ¿Qué es la Founders Edition? | Una versión de AMD | *La tarjeta diseñada y vendida con la marca de NVIDIA | Un tipo de memoria | Un juego | Existe desde la GTX 1080 (2016).
Q: ¿Qué compran las marcas socias a NVIDIA? | La placa terminada | *El chip GPU, casi siempre junto con la memoria | Los ventiladores | La caja | Con eso fabrican sus tarjetas.
VF: Con el mismo chip, la diferencia de rendimiento entre la versión más barata y la más cara suele ser pequeña. | V | Del 1 al 5 % en general.
Q: ¿Qué es un diseño de referencia? | Un dibujo artístico | *El plano de la placa y especificaciones que publica NVIDIA para cada chip | Un manual de usuario | Un tipo de monitor | Las marcas pueden usarlo o crear el suyo.
Q: ¿Cuál de estas cosas suele cambiar MÁS entre modelos del mismo chip? | La cantidad de núcleos | *El ruido y la temperatura | Las funciones de DLSS | El driver | El disipador hace la diferencia.
= NVIDIA vende chips y publica un diseño de referencia.
= Las marcas socias fabrican la mayoría de las tarjetas.
= La Founders Edition es la tarjeta propia de NVIDIA, en algunos países.
= Los modelos personalizados cambian disipador, placa, frecuencia, diseño y garantía.
= Con el mismo chip, el rendimiento varía poco; cambian ruido, tamaño y precio.
& Founders Edition, diseño de referencia, AIB, marca socia, overclock de fábrica, MSRP
`],
["15.2", "Las marcas socias (AIC): ASUS (ROG, TUF), MSI, Gigabyte (AORUS), Zotac, PNY, Palit, Inno3D, Gainward, Galax, Colorful", 50, true, `
? ¿Por qué hay tantas marcas vendiendo «la misma» tarjeta gráfica?
> Identificar a las principales marcas socias de NVIDIA y su origen.
> Reconocer sus líneas de productos por nivel de precio.
> Explicar por qué tantas empresas participan en este negocio.
## Un ecosistema de socios
NVIDIA trabaja con decenas de marcas en todo el mundo. La mayoría son de **Taiwán, Hong Kong y China**, y fabrican también placas base, laptops y otros componentes. Las principales:
- **ASUS** (Taiwán): una de las más grandes. Líneas **ROG** (*Republic of Gamers*: Astral, Strix), **TUF** (robusta, de gama media-alta), **Prime** y **Dual**. También fabrica placas base, laptops y monitores.
- **MSI** (Micro-Star International, Taiwán): líneas **Suprim** (premium), **Gaming Trio**, **Ventus** (económica) e **Inspire**. Muy fuerte en laptops gamer.
- **Gigabyte** (Taiwán): líneas **AORUS** (Master, Elite), **Gaming OC**, **Aero** (blanca), **Eagle** y **Windforce**. Gigabyte también fabrica servidores de IA.
- **Zotac** (Hong Kong, parte del grupo PC Partner): líneas **AMP Extreme**, **AMP**, **Trinity**, **Twin Edge** y **Solid**. Conocida por modelos compactos.
- **PNY** (EE. UU.): vende GeForce y es uno de los distribuidores principales de las tarjetas **profesionales** de NVIDIA en América y Europa.
- **Palit** (Taiwán): uno de los mayores fabricantes por volumen, muy fuerte en Europa y Asia; es dueña de **Gainward**. Líneas GameRock, GamingPro, Infinity.
- **Inno3D** (Hong Kong, grupo PC Partner): líneas iChill, X3, Twin X2.
- **Galax** (Hong Kong; llamada **KFA2** en Europa): línea HOF (*Hall of Fame*), famosa entre los aficionados al overclock.
- **Colorful** (China): línea **iGame**, muy popular en China.
- Otras: **Manli**, **Leadtek**, **Emtek**, **Maxsun**, **Biostar**…
Además, los fabricantes de computadoras armadas (**OEM**), como Dell (Alienware), HP (Omen), Lenovo (Legion) o Acer (Predator), compran chips o tarjetas para sus equipos.
## ¿Por qué tantas?
- **Distribución:** cada marca tiene fuerza en distintos países y canales (tiendas, armadores de PC, comercio en línea).
- **Diferenciación:** compiten en diseño, ruido, garantía y precio.
- **Economías de escala compartidas:** muchas usan las mismas fábricas o componentes, lo que baja costos.
- Para NVIDIA, tener muchos socios significa llegar a más mercados sin invertir en fábricas ni logística.
## Una relación desigual
La relación no es entre iguales: NVIDIA controla el chip, el precio al que lo vende, las fechas de lanzamiento y las reglas de marca. Las marcas socias dependen de que NVIDIA les asigne suficientes chips, especialmente en épocas de escasez. Esto genera tensiones, como veremos en el caso EVGA (lección 15.3) y en los márgenes (lección 15.5).
! Marcas socias (AIC) | Empresas que fabrican y venden tarjetas con chips de NVIDIA: ASUS, MSI, Gigabyte, Zotac, PNY, Palit, Gainward, Inno3D, Galax, Colorful y otras. Cada una tiene líneas de distintos precios; compiten en diseño, ruido, garantía y distribución, y dependen de los chips que les asigna NVIDIA.
@ La «RTX Ejemplo» se vende en 12 marcas distintas. En una tienda de Monterrey hay cinco versiones; en una de Madrid, siete. Todas llevan el mismo chip EX104.
# PNY y las tarjetas profesionales | PNY Technologies, con sede en Nueva Jersey, es desde hace años un socio principal de NVIDIA para distribuir tarjetas profesionales (antes Quadro, hoy RTX PRO) en América y Europa, además de vender GeForce. | Sitio corporativo de PNY y programa de socios de NVIDIA.
% Líneas de algunas marcas | 2025 | Sitios de los fabricantes (las líneas cambian con cada generación)
| Marca | Premium | Media | Económica |
| ASUS | ROG Astral / Strix | TUF | Prime / Dual |
| MSI | Suprim | Gaming Trio | Ventus |
| Gigabyte | AORUS Master | Gaming OC | Windforce / Eagle |
| Zotac | AMP Extreme | Trinity | Twin Edge / Solid |
~ «Las marcas socias fabrican el chip.» Lo compran a NVIDIA; ellas hacen la placa, el disipador y el ensamblaje.
~ «Una marca es siempre mejor que otra.» Cada marca tiene modelos buenos y malos; hay que ver reseñas del modelo concreto.
~ «Todas las marcas venden en todos los países.» La disponibilidad y la garantía cambian por país.
* Visita la página de dos tiendas de tu país y anota cuántas marcas distintas venden el mismo modelo de tarjeta. ¿Qué marcas aparecen más? ¿Cambia la garantía? | Respuesta según tu país. En México suelen aparecer ASUS, MSI, Gigabyte, Zotac y PNY; en España también Palit, Gainward, Inno3D y KFA2. La garantía suele ser de 2 o 3 años, con diferencias en cómo se gestiona (con la tienda o con el fabricante).
Q: ¿De qué país son ASUS, MSI y Gigabyte? | Japón | *Taiwán | Corea del Sur | EE. UU. | Las tres son taiwanesas.
Q: ¿Qué línea de ASUS es su gama premium para jugadores? | TUF | Dual | *ROG | Ventus | Republic of Gamers.
VF: Palit es dueña de la marca Gainward. | V | Ambas son fuertes en Europa y Asia.
Q: ¿Qué marca es socia principal de NVIDIA para distribuir tarjetas profesionales en América y Europa? | Zotac | Colorful | *PNY | Galax | PNY tiene sede en EE. UU.
Q: ¿Por qué a NVIDIA le conviene tener muchos socios? | Porque fabrica más chips | *Porque llega a más mercados sin invertir en fábricas ni logística | Porque así gana menos | Porque lo exige la ley | Los socios distribuyen en muchos países.
= NVIDIA tiene decenas de marcas socias, sobre todo de Taiwán, Hong Kong y China.
= ASUS, MSI, Gigabyte, Zotac, PNY, Palit, Inno3D, Galax y Colorful son de las principales.
= Cada marca tiene líneas premium, medias y económicas.
= Los OEM (Dell, HP, Lenovo) también compran chips o tarjetas.
= La relación es desigual: NVIDIA controla chips, precios y fechas.
& marca socia, ASUS, MSI, Gigabyte, Zotac, PNY, Palit, OEM
`],
["15.3", "El caso EVGA: por qué dejó las tarjetas gráficas en 2022", 40, false, `
? ¿Por qué una de las marcas favoritas de los gamers abandonaría el negocio que le daba la mayoría de sus ingresos?
> Narrar la historia de EVGA y su salida del negocio de tarjetas.
> Analizar las razones que dio su director.
> Extraer lecciones sobre la relación entre NVIDIA y sus socios.
## Quién era EVGA
**EVGA** se fundó en 1999 en California y se convirtió en una de las marcas más respetadas de tarjetas GeForce en EE. UU. y Europa. Vendía **solo tarjetas NVIDIA** (nunca de AMD), y era famosa por su **servicio al cliente**, garantías largas y transferibles, un programa para cambiar de tarjeta a los 90 días (*Step-Up*) y su cercanía con los aficionados al overclock. Las tarjetas gráficas representaban, según dijo la propia empresa, la gran mayoría de sus ingresos.
## El anuncio
En **septiembre de 2022**, justo antes del lanzamiento de las RTX 40, EVGA anunció que **dejaría de fabricar tarjetas gráficas**. No fabricaría la nueva generación y solo seguiría dando soporte a las que ya había vendido. Fue una sorpresa enorme en la comunidad.
## Las razones
Su director, Andrew Han, explicó en entrevistas con medios como Gamers Nexus y JayzTwoCents que la relación con NVIDIA se había vuelto insostenible. Entre las razones mencionadas:
- **Márgenes muy bajos:** según EVGA, en los modelos de gama alta perdía dinero por cada tarjeta, en parte porque NVIDIA fijaba precios de lista bajos para sus Founders Edition con los que las marcas no podían competir.
- **Falta de información:** NVIDIA comunicaba los precios y detalles de los lanzamientos muy tarde, a veces al mismo tiempo que al público.
- **Competencia del propio proveedor:** NVIDIA vendía sus Founders Edition directamente, compitiendo con sus socios.
- **Control:** las marcas tenían poco margen para decidir.
EVGA dijo que prefería salir antes que seguir así. NVIDIA no hizo comentarios detallados en público sobre esas acusaciones.
## Después
EVGA siguió vendiendo fuentes de poder, placas base y accesorios, y redujo su tamaño. Otras marcas ocuparon su espacio. Para muchos analistas, el caso fue una señal de que el negocio de las tarjetas para marcas socias tiene **márgenes muy estrechos** y una **gran dependencia** de NVIDIA.
## Lecciones
- Un proveedor dominante puede definir las condiciones de toda la cadena.
- Vender un solo tipo de producto de un solo proveedor es arriesgado.
- La lealtad de los clientes no basta si el negocio no deja ganancias.
- Para NVIDIA, la salida de EVGA tuvo poco efecto en sus ventas, pero generó críticas sobre cómo trata a sus socios.
^ ¿Fue justa la relación entre NVIDIA y EVGA? | No: NVIDIA usó su poder para fijar precios y competir con sus propios socios. ; Sí: NVIDIA tiene derecho a fijar sus precios y vender sus tarjetas; EVGA debía adaptarse o diversificarse. ; Intermedia: es un mercado con un proveedor muy poderoso y los socios aceptan reglas que no controlan.
! Dependencia de un proveedor dominante | Cuando una empresa depende de un solo proveedor que además puede competir con ella, sus márgenes y decisiones quedan en manos de ese proveedor. EVGA salió del negocio de tarjetas en 2022 alegando márgenes muy bajos y una mala relación con NVIDIA.
@ En nuestra historia, una de las marcas socias de la «RTX Ejemplo» analiza el caso EVGA y decide diversificarse: venderá también tarjetas de AMD e Intel, fuentes de poder y monitores, para no depender de un solo proveedor.
# El anuncio de EVGA | El 16 de septiembre de 2022, en entrevistas publicadas por Gamers Nexus y JayzTwoCents, el director de EVGA, Andrew Han, anunció que la empresa no fabricaría la siguiente generación de tarjetas de NVIDIA y que dejaría el negocio de las tarjetas gráficas, citando problemas en la relación con NVIDIA y márgenes insostenibles. | Entrevistas de Gamers Nexus y JayzTwoCents con EVGA (16 de septiembre de 2022).
% EVGA en datos | 2025 | Información pública de EVGA y prensa especializada
| Dato | Valor |
| Fundación | 1999, California |
| Socio de | Solo NVIDIA (en tarjetas gráficas) |
| Conocida por | Servicio al cliente, garantías, programa Step-Up |
| Salida de las tarjetas | Septiembre de 2022 |
| Siguió con | Fuentes de poder, placas base, accesorios |
~ «EVGA cerró por completo.» Dejó las tarjetas gráficas, pero siguió con otros productos.
~ «EVGA se fue porque vendía poco.» Según su director, el problema eran los márgenes y la relación con NVIDIA.
~ «La salida de EVGA afectó mucho las ventas de NVIDIA.» Otras marcas ocuparon su lugar.
* Escribe una carta breve (8 líneas) como si fueras el director de una marca socia pidiendo a NVIDIA tres cambios en la relación. Luego escribe la respuesta de NVIDIA en 4 líneas. | Ejemplo de pedidos: conocer los precios de lanzamiento con más anticipación; precios de chips que dejen un margen mínimo; reglas claras para que la Founders Edition no compita en precio de forma desleal. Respuesta posible: NVIDIA explica que los plazos se deben a la confidencialidad, que los precios dependen del mercado y que la Founders Edition se vende en pocos países y cantidades.
Q: ¿En qué año dejó EVGA el negocio de tarjetas gráficas? | 2018 | 2020 | *2022 | 2024 | Lo anunció en septiembre de 2022.
Q: ¿Qué vendía EVGA en tarjetas gráficas? | Solo AMD | *Solo NVIDIA | NVIDIA e Intel | Solo Intel | Nunca vendió tarjetas de AMD.
VF: Una de las razones que dio EVGA fue que NVIDIA competía con sus socios al vender sus Founders Edition. | V | Junto con márgenes bajos y falta de información.
Q: ¿Por qué era famosa EVGA? | Por sus luces | *Por su servicio al cliente y garantías | Por fabricar chips | Por sus celulares | También por su programa Step-Up.
Q: ¿Qué lección deja el caso EVGA? | Que NVIDIA quebró | *Que depender de un solo proveedor dominante es arriesgado | Que las tarjetas no se venden | Que hay que fabricar chips propios | Los márgenes quedan en manos del proveedor.
= EVGA (1999) fue una marca muy respetada que solo vendía tarjetas NVIDIA.
= En septiembre de 2022 dejó el negocio de tarjetas gráficas.
= Alegó márgenes bajos, poca información y competencia de la Founders Edition.
= Siguió con otros productos; otras marcas ocuparon su lugar.
= El caso muestra el poder de NVIDIA sobre sus socios.
& EVGA, marca socia, margen, Founders Edition, dependencia, Step-Up
`],
["15.4", "Cómo se ensambla: PCB, montaje SMT, pruebas y empaque", 45, false, `
? ¿Cómo se convierte un chip encapsulado en una tarjeta lista para vender?
> Describir el proceso de fabricación de una tarjeta gráfica.
> Explicar el montaje superficial (SMT) y las pruebas de calidad.
> Ubicar dónde se ensamblan las tarjetas y por qué.
## 1. La placa de circuito impreso
Todo empieza con el **PCB**: una placa de fibra de vidrio y resina con **10 a 14 capas** de pistas de cobre, que conectan el chip, la memoria, la energía y los conectores. Se fabrica en plantas especializadas (muchas en China y Taiwán): se graban las pistas de cada capa, se prensan juntas, se perforan miles de agujeros (vías) y se recubren. Las placas de tarjetas de gama alta deben soportar corrientes enormes y señales de memoria de decenas de gigabits por segundo, así que su diseño es muy exigente.
## 2. Montaje superficial (SMT)
La mayoría de los componentes se colocan con **tecnología de montaje superficial** (SMT):
- Una plantilla de metal deposita **pasta de soldadura** en los puntos exactos de la placa.
- Máquinas **pick-and-place** («toma y coloca») ponen miles de componentes por hora: condensadores, resistencias, etapas de potencia, bobinas, chips de memoria y el chip GPU.
- La placa pasa por un **horno de reflujo** que derrite la pasta y suelda todo a la vez. El chip GPU se suelda por sus cientos o miles de bolas (BGA).
- Algunos conectores grandes (PCIe, energía) se sueldan por otras técnicas.
## 3. Inspección
- **AOI** (inspección óptica automática): cámaras revisan que cada componente esté en su lugar y bien soldado.
- **Rayos X**: para ver las soldaduras debajo del chip GPU y de la memoria, que no se ven desde afuera.
## 4. Montaje del disipador
Se aplica pasta térmica (o metal líquido) y almohadillas térmicas, y se atornilla el disipador, la placa trasera y la carcasa. Se conectan los ventiladores y las luces.
## 5. Pruebas funcionales
Cada tarjeta se enciende y se somete a pruebas: arranque, detección de la memoria, cargas de estrés durante un tiempo (*burn-in*), salidas de video, consumo y temperaturas. Se carga el BIOS. Las que fallan se reparan o se descartan.
## 6. Empaque y envío
Se empaca con accesorios (adaptador de energía, soporte para evitar que la tarjeta se doble, manuales) y se envía a distribuidores en todo el mundo.
## Dónde se hace
Muchas marcas tienen fábricas propias en **China** (por ejemplo, en Kunshan, Shenzhen o Dongguan) y **Taiwán**, y algunas en **Vietnam**, **Indonesia** u otros países. Desde 2019, EE. UU. aplicó **aranceles** a tarjetas gráficas hechas en China (con algunas exclusiones temporales), lo que impulsó a varias marcas a mover parte de su ensamblaje a Taiwán y al sudeste asiático. Los servidores de IA, en cambio, se integran en plantas de Foxconn, Quanta, Wistron y otras en Taiwán, México, EE. UU. y otros países.
! Montaje superficial (SMT) | Proceso en el que se deposita pasta de soldadura en la placa, máquinas automáticas colocan los componentes y un horno de reflujo los suelda todos a la vez. Va seguido de inspección óptica y con rayos X, montaje del disipador y pruebas funcionales de cada tarjeta.
@ En una fábrica de Vietnam, una línea SMT monta en un minuto el chip EX104, los 8 chips de memoria y cientos de componentes en la placa de la «RTX Ejemplo». Después de una hora de pruebas, la tarjeta entra en su caja.
# Aranceles a las tarjetas gráficas | A partir de 2019, EE. UU. aplicó aranceles del 25 % (sección 301) a varios productos electrónicos hechos en China, incluidas tarjetas gráficas y placas base; durante años hubo exclusiones temporales que se prorrogaron varias veces. Varias marcas trasladaron parte de su producción a Taiwán y al sudeste asiático. | Oficina del Representante Comercial de EE. UU. (USTR), listas de la sección 301 y sus exclusiones (2019–2025).
% Pasos del ensamblaje | 2025 | Descripción general de la industria electrónica
| Paso | Qué se hace |
| PCB | Fabricar la placa de 10–14 capas |
| SMT | Pasta de soldadura, colocación automática, horno de reflujo |
| Inspección | Óptica automática y rayos X |
| Disipador | Pasta térmica, almohadillas, disipador y carcasa |
| Pruebas | Arranque, estrés, video, consumo, temperatura |
| Empaque | Caja, accesorios, envío |
~ «Las tarjetas se arman a mano.» La mayor parte del montaje es automático; las personas supervisan, prueban y empacan.
~ «Todas las tarjetas se prueban igual de poco.» Cada tarjeta pasa pruebas funcionales antes de empacarse.
~ «Las tarjetas se hacen donde se diseñan.» Se ensamblan sobre todo en China, Taiwán y el sudeste asiático.
* Ordena los pasos del ensamblaje y explica para qué sirve la inspección con rayos X. | PCB → pasta de soldadura → colocación automática → horno de reflujo → inspección óptica y rayos X → disipador → pruebas → empaque. Los rayos X sirven para revisar las soldaduras de las bolas BGA bajo el chip y la memoria, que no se ven desde afuera.
O: Ordena el montaje superficial (SMT). | Depositar pasta de soldadura ; Colocar componentes con máquinas pick-and-place ; Soldar en el horno de reflujo ; Inspeccionar con AOI y rayos X | Así se montan los componentes.
Q: ¿Cuántas capas suele tener el PCB de una tarjeta gráfica moderna? | 1 | 2 | *10 a 14 | 100 | Para llevar energía y señales de alta velocidad.
VF: Los rayos X permiten revisar las soldaduras que quedan debajo del chip GPU. | V | Las bolas BGA no se ven desde afuera.
Q: ¿Qué hace el horno de reflujo? | Enfría la tarjeta | *Derrite la pasta de soldadura para soldar todos los componentes a la vez | Pinta la carcasa | Prueba los juegos | Es el paso central del SMT.
Q: ¿Por qué varias marcas movieron ensamblaje fuera de China desde 2019? | Por el clima | *Por los aranceles de EE. UU. a tarjetas gráficas hechas en China | Porque cerraron las fábricas de chips | Porque NVIDIA lo prohibió | Se trasladaron a Taiwán y al sudeste asiático.
= El PCB tiene 10–14 capas de cobre.
= El montaje SMT usa pasta de soldadura, máquinas automáticas y horno de reflujo.
= Se inspecciona con cámaras y rayos X.
= Cada tarjeta recibe su disipador y pasa pruebas funcionales.
= Se ensamblan sobre todo en China, Taiwán y el sudeste asiático; los aranceles cambian dónde.
& PCB, SMT, pick-and-place, horno de reflujo, AOI, BGA, arancel, burn-in
`],
["15.5", "Márgenes: quién gana cuánto en una tarjeta", 40, true, `
? De cada 100 pesos o euros que pagas por una tarjeta gráfica, ¿cuántos se queda cada empresa?
> Definir margen bruto y diferenciarlo de ganancia neta.
> Estimar los márgenes de NVIDIA, la marca socia, el distribuidor y la tienda.
> Explicar por qué la mayor parte de la ganancia se concentra en el chip.
## Margen bruto
El **margen bruto** es la diferencia entre el precio de venta y el costo directo del producto, como porcentaje del precio. Si vendes algo en 100 y te costó 60, tu margen bruto es 40 %. No es la ganancia final: de ahí hay que pagar sueldos, investigación, publicidad, oficinas e impuestos. La ganancia que queda después de todo es la **ganancia neta**.
## Los márgenes en la cadena (aproximados)
- **NVIDIA:** su margen bruto total rondó el **75 %** en el año fiscal 2025, impulsado sobre todo por los centros de datos. En GeForce es menor, pero sigue siendo alto: vende el chip (y a veces la memoria) muy por encima de su costo de fabricación. Ese margen paga miles de ingenieros, CUDA, los drivers y la investigación.
- **Marcas socias:** sus márgenes en tarjetas gráficas son **bajos**, a menudo de un solo dígito (5–10 %), según declaraciones de la industria y el caso EVGA. Ganan más en modelos premium y en épocas de escasez.
- **Distribuidores mayoristas:** márgenes pequeños, del 2 al 5 %, compensados con volumen.
- **Tiendas:** del 5 al 15 %, según el país, la competencia y si es una tienda física o en línea.
- **Gobierno:** impuestos al consumo (IVA del 16 % en México, 21 % en España) y aranceles de importación según el país.
## Un ejemplo
Con la herramienta «Desglose de costo» (lección 14.5) puedes ver que, en una tarjeta de alrededor de 1.000 dólares con impuestos, el chip cuesta fabricar menos del 20 % del precio, pero la **ganancia bruta de NVIDIA** sobre ese chip es una de las partes más grandes. La marca socia, que pone la placa, el disipador, el ensamblaje y la garantía, se queda con una ganancia mucho menor.
## ¿Por qué tanto poder?
- NVIDIA tiene la tecnología más demandada, con poca competencia en gama alta.
- Las marcas socias son muchas y compiten entre ellas.
- El software (drivers, DLSS, CUDA) también lo controla NVIDIA.
- En épocas de escasez, quien tiene los chips decide.
## Cuando hay escasez o exceso
- En **escasez** (2020–2021), las tiendas y revendedores subieron precios y las marcas lanzaron modelos más caros: los márgenes de todos subieron.
- En **exceso** (2022), hubo que bajar precios: los márgenes de las marcas y tiendas se hundieron, y NVIDIA ofreció apoyos para limpiar inventario.
! Margen bruto | (Precio de venta − costo directo) ÷ precio de venta. NVIDIA tiene márgenes brutos muy altos (alrededor del 75 % en el año fiscal 2025); las marcas socias, distribuidores y tiendas trabajan con márgenes pequeños. La mayor parte de la ganancia de una tarjeta está en el chip.
@ Si un cliente de Valencia paga 870 € por una «RTX Ejemplo», con los valores de la herramienta: unos 120 € son impuestos; unos 160 €, los márgenes de la tienda y la marca y la logística; unos 205 €, la memoria, la placa, el disipador y el ensamblaje; NVIDIA se lleva unos 230 € de ganancia bruta, y la fabricación del chip costó unos 155 €.
# El margen de NVIDIA | En su informe anual del año fiscal 2025, NVIDIA informó un margen bruto (según los principios contables de EE. UU.) del 75,0 %, frente al 72,7 % del año anterior y el 56,9 % del año fiscal 2023, cuando sus ventas dependían más de los videojuegos y sufría cargos por inventario. | NVIDIA, informe anual 10-K del año fiscal 2025.
% Márgenes aproximados en la cadena de una tarjeta | 2025 | NVIDIA 10-K (margen total); resto: estimaciones de la industria
| Eslabón | Margen bruto aproximado |
| NVIDIA (total de la empresa) | 75 % |
| Marca socia | 5–10 % |
| Distribuidor mayorista | 2–5 % |
| Tienda | 5–15 % |
~ «La tienda se queda con la mayor parte del precio.» Su margen suele ser pequeño.
~ «Margen bruto y ganancia son lo mismo.» Del margen bruto hay que restar gastos e impuestos.
~ «NVIDIA gana lo mismo en una GeForce que en una GPU de centro de datos.» En centros de datos sus márgenes son mucho mayores.
* Una marca compra el chip y la memoria en 450 dólares, gasta 120 en placa, disipador y ensamblaje, y vende la tarjeta en 620. ¿Cuál es su margen bruto en dólares y en porcentaje? | Costo: 450 + 120 = 570. Ganancia bruta: 620 − 570 = 50 dólares. Margen: 50 ÷ 620 × 100 ≈ 8,1 %.
N: Una tienda compra una tarjeta en 600 y la vende en 660 (sin impuestos). ¿Cuál es su margen bruto en %? (redondea a un decimal) | 9,1 | 2 | % | 60 ÷ 660 × 100 ≈ 9,1 %.
Q: ¿Qué es el margen bruto? | El precio con impuestos | *(Precio − costo directo) ÷ precio | La ganancia después de todos los gastos | El costo de la caja | No incluye gastos como sueldos o investigación.
VF: Según su informe anual, el margen bruto de NVIDIA en el año fiscal 2025 fue del 75 %. | V | Frente al 56,9 % del año fiscal 2023.
Q: ¿Quién suele tener márgenes más bajos en la cadena de una tarjeta? | NVIDIA | *Las marcas socias y los distribuidores | TSMC | Nadie | Compiten entre muchos y dependen del chip.
Q: ¿Por qué NVIDIA puede tener márgenes tan altos? | Porque fabrica barato | *Porque tiene la tecnología más demandada, poca competencia en gama alta y controla el software | Porque no paga impuestos | Porque vende pocas tarjetas | Su posición le da poder de precio.
= El margen bruto es (precio − costo directo) ÷ precio.
= NVIDIA tuvo un margen bruto del 75 % en el año fiscal 2025.
= Marcas socias, distribuidores y tiendas tienen márgenes pequeños.
= La mayor parte de la ganancia de una tarjeta está en el chip.
= La escasez sube los márgenes de todos; el exceso los hunde.
& margen bruto, ganancia neta, distribuidor, IVA, poder de mercado, inventario
`],
["15.6", "Socios de AMD e Intel: Sapphire, PowerColor, XFX, ASRock y otros", 30, false, `
? Si quieres una tarjeta Radeon o Intel Arc, ¿qué marcas la fabrican?
> Identificar a los principales socios de AMD y de Intel.
> Comparar el modelo de socios de AMD e Intel con el de NVIDIA.
> Reconocer marcas que trabajan con varios fabricantes de chips.
## Socios de AMD
AMD también vende sus chips **Radeon** a marcas socias, y vende algunas tarjetas con su propia marca (*Made by AMD*, el equivalente de la Founders Edition). Sus socios principales:
- **Sapphire** (Hong Kong, grupo PC Partner): trabaja **solo con AMD**; líneas **Nitro+** (premium) y **Pulse**. Es considerado su socio más cercano.
- **PowerColor** (Taiwán, del grupo TUL): también exclusivo de AMD; líneas **Red Devil**, **Hellhound** y **Red Dragon**.
- **XFX** (marca de Pine Technology, Hong Kong): antes vendía NVIDIA, hoy solo AMD; línea **Speedster** (Merc, Swft, Qick).
- **ASRock** (Taiwán): líneas **Taichi**, **Steel Legend** y **Challenger**; también hace tarjetas Intel Arc.
- **ASUS**, **MSI** y **Gigabyte** venden tanto NVIDIA como AMD, aunque MSI redujo mucho su oferta de Radeon en la serie RX 9000.
## Socios de Intel
Intel vende sus GPU **Arc** con su propia marca (*Limited Edition*) y con socios como **ASRock**, **Sparkle**, **Acer** (Predator, Nitro), **Gunnir**, **MaxSun** y **Onix**. Al ser un negocio nuevo (desde 2022), su red de socios es más pequeña.
## ¿Cambia algo frente a NVIDIA?
La lógica es la misma: el fabricante del chip diseña y fija precios; las marcas fabrican, distribuyen y dan garantía. Las diferencias:
- Algunos socios de AMD son **exclusivos** (Sapphire, PowerColor, XFX), lo que crea relaciones de largo plazo.
- AMD e Intel, con menos cuota de mercado, suelen ofrecer **mejores condiciones** a sus socios para conservarlos, y precios más agresivos para ganar clientes.
- Para las marcas grandes, vender varias marcas de chips es una forma de **reducir el riesgo** (lección 15.3).
## Para el comprador
Tener varias marcas de chips es bueno para el consumidor: hay más competencia en precio y más opciones. En gama media, AMD e Intel suelen dar más VRAM o más rendimiento por peso o euro; NVIDIA suele ganar en trazado de rayos, DLSS y software (lecciones 18.1 y 25.3).
! Socios de AMD e Intel | AMD vende chips Radeon a socios como Sapphire, PowerColor y XFX (exclusivos de AMD), ASRock y marcas que también venden NVIDIA (ASUS, Gigabyte). Intel vende Arc con su marca y con ASRock, Sparkle, Acer y otros. La lógica es la misma que con NVIDIA.
@ En nuestra historia, la tienda que vende la «RTX Ejemplo» también ofrece una Radeon de Sapphire y una Arc de ASRock en el mismo rango de precio. Comparar las tres es parte de la actividad del Módulo 18.
# Sapphire, socio exclusivo de AMD | Sapphire Technology, con sede en Hong Kong y parte del grupo PC Partner, fabrica tarjetas Radeon desde la época de ATI (2001) y no vende tarjetas GeForce. Sus líneas Nitro+ y Pulse están entre las más reconocidas de AMD. | Sitio corporativo de Sapphire Technology.
% Marcas y fabricantes de chips | 2025 | Sitios de los fabricantes (la oferta cambia por generación y país)
| Marca | NVIDIA | AMD | Intel |
| ASUS | ✓ | ✓ | |
| Gigabyte | ✓ | ✓ | |
| MSI | ✓ | limitado | |
| Sapphire | | ✓ | |
| PowerColor | | ✓ | |
| XFX | | ✓ | |
| ASRock | | ✓ | ✓ |
| Sparkle | | | ✓ |
~ «Solo NVIDIA trabaja con marcas socias.» AMD e Intel también.
~ «Sapphire hace tarjetas NVIDIA.» Es exclusiva de AMD.
~ «Más fabricantes de chips no beneficia al comprador.» La competencia baja precios y da más opciones.
* Busca en una tienda tres tarjetas del mismo rango de precio: una NVIDIA, una AMD y una Intel. Anota su marca socia, su VRAM y su precio. | Respuesta según el mercado. Ejemplo de rango medio en 2025: una RTX 5060 Ti de 16 GB de MSI, una RX 9060 XT de 16 GB de Sapphire y una Arc B580 de 12 GB de ASRock; la Arc suele ser la más barata y la NVIDIA la más cara.
Q: ¿Qué marca es socia exclusiva de AMD? | ASUS | MSI | *Sapphire | Zotac | Sapphire no vende GeForce.
Q: ¿Qué marca fabrica tarjetas tanto de AMD como de Intel Arc? | Sapphire | *ASRock | PNY | Zotac | ASRock tiene modelos Radeon y Arc.
VF: Intel vende algunas tarjetas Arc con su propia marca, llamadas Limited Edition. | V | Además de las de sus socios.
Q: ¿Qué línea es la gama alta de PowerColor? | Suprim | *Red Devil | ROG | AORUS | PowerColor también tiene Hellhound y Red Dragon.
Q: ¿Por qué AMD e Intel suelen ofrecer mejores condiciones a sus socios? | Porque son más grandes | *Porque tienen menos cuota de mercado y necesitan conservar socios y ganar clientes | Porque no tienen marcas propias | Porque no venden en tiendas | Compiten contra el líder.
= AMD vende Radeon con socios como Sapphire, PowerColor, XFX y ASRock.
= Intel vende Arc con su marca y con ASRock, Sparkle, Acer y otros.
= Algunos socios de AMD son exclusivos.
= Las grandes marcas reducen riesgos vendiendo varias marcas de chips.
= Más competencia beneficia al comprador.
& Sapphire, PowerColor, XFX, ASRock, Radeon, Intel Arc, Made by AMD
`]
  ],
  extra: ``
});
