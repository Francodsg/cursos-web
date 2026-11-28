registrarModulo({
  id: 1, nivel: 1, quizMin: 25,
  titulo: "Qué es una tarjeta gráfica",
  desc: "Antes de hablar de fábricas, empresas y dinero, necesitamos saber qué es exactamente una tarjeta gráfica, en qué se diferencia de una GPU y de una CPU, cómo se forma una imagen y qué piezas tiene.",
  objetivos: ["Ubicar la tarjeta gráfica dentro de una computadora.", "Distinguir GPU, tarjeta gráfica y CPU.", "Explicar píxeles, resolución, fotogramas y FPS.", "Nombrar las partes físicas de una tarjeta y su función."],
  actividad: { min: 45, titulo: "Desarma una tarjeta", herramienta: "desarma",
    texto: "Abre la herramienta «Desarma una tarjeta». Primero, en modo **Explorar**, toca cada una de las ocho piezas y escribe en tu cuaderno, con tus palabras, qué hace cada una. Después pasa al modo **Ponme a prueba** y consigue al menos 8 aciertos seguidos.",
    pasos: ["Explora las 8 piezas y anota su función en una frase.", "Ordena las piezas de la que más energía consume a la que menos (justifica).", "Modo «Ponme a prueba»: logra 8 aciertos.", "Si tienes una computadora de escritorio, busca en internet el modelo de tu tarjeta y localiza en una foto las mismas piezas."],
    solucion: "Orden aproximado de consumo: chip GPU (la mayor parte), memoria VRAM, etapas de energía (pierden algo de energía como calor al convertir el voltaje), ventiladores; el PCB, el conector PCIe y las salidas de video casi no consumen. El conector de energía no consume: transporta la energía." },
  lecciones: [
["1.1", "Bienvenida y mapa del ecosistema: de la arena a tu pantalla", 30, true, `
? ¿Cuántas empresas y países crees que participan para que una tarjeta gráfica llegue a tu computadora: 3, 30 o más de 300?
> Describir en cinco etapas el recorrido de una tarjeta gráfica, desde la materia prima hasta el usuario.
> Reconocer el papel de NVIDIA dentro de un ecosistema mucho más grande.
> Conocer cómo está organizado este curso y cómo usar sus herramientas.
## Bienvenida
Una tarjeta gráfica parece un objeto sencillo: una caja alargada con ventiladores que se conecta dentro de la computadora. Pero detrás de ella hay una de las cadenas industriales más complejas que ha construido la humanidad. Su chip principal tiene decenas de miles de millones de **transistores**, cada uno más pequeño que un virus, y para fabricarlo se usan máquinas que disparan láseres contra gotas de estaño fundido. Ningún país del mundo puede hacer todo el proceso por sí solo.
Este curso te explica ese mundo desde cero. No necesitas saber de electrónica, de programación ni de finanzas: cada concepto se explica la primera vez que aparece, con ejemplos cotidianos. Al final entenderás qué hay dentro de una tarjeta, cómo se diseña y se fabrica su chip, quién la ensambla y la vende, qué programas la hacen funcionar, cómo gana dinero NVIDIA y cómo funcionan las grandes empresas de tecnología que la rodean: Apple, Microsoft, Google, Amazon, AMD, Intel, Samsung, TSMC, Meta y Tesla.
## El mapa del ecosistema en cinco etapas
Piensa en el viaje de una tarjeta como en el de un platillo de restaurante: alguien inventa la receta, otros cultivan los ingredientes, alguien cocina, alguien sirve y alguien cobra. En la tecnología pasa lo mismo, pero a escala mundial.
- **Diseño.** Una empresa como NVIDIA diseña el chip: decide cuántos núcleos tendrá, cómo se conectan y qué puede hacer. Lo hace con programas especiales y equipos de miles de ingenieros. NVIDIA **no tiene fábricas de chips**: es una empresa «sin fábrica» (en inglés, *fabless*).
- **Fabricación.** El diseño se envía a una fundición, casi siempre **TSMC** en Taiwán, que lo «imprime» sobre discos de silicio llamados **obleas**. Para eso usa máquinas de la empresa neerlandesa **ASML**, químicos japoneses y obleas de Japón o Taiwán.
- **Memoria y empaque.** La memoria de la tarjeta la fabrican otras empresas (SK hynix, Samsung o Micron). El chip se corta, se prueba y se encapsula.
- **Ensamblaje.** Marcas como ASUS, MSI, Gigabyte o Zotac compran el chip a NVIDIA, lo montan en una placa con la memoria, le ponen un disipador y venden la tarjeta con su propia marca. NVIDIA también vende una versión propia llamada *Founders Edition*.
- **Software y venta.** Para que funcione hacen falta controladores (*drivers*), sistemas operativos, motores de videojuegos y bibliotecas de inteligencia artificial. Finalmente, tiendas y distribuidores la llevan hasta ti, o hasta un centro de datos donde miles de tarjetas entrenan modelos de IA.
[[cadena]]
## ¿Por qué importa entender todo esto?
Porque las GPU se convirtieron en una pieza central de la economía. En los años noventa servían casi solo para videojuegos; hoy entrenan los modelos de inteligencia artificial, ayudan a predecir el clima, a diseñar medicamentos y a manejar autos. Por eso NVIDIA pasó de ser una empresa conocida por los gamers a ser, durante 2024 y 2025, una de las empresas más valiosas del mundo en la bolsa. Y por eso los gobiernos discuten sobre chips, Taiwán y controles de exportación.
Entender el ecosistema también te sirve si quieres comprar una tarjeta sin que te engañen, si te interesa estudiar ingeniería o negocios, o si simplemente quieres leer las noticias de tecnología sabiendo qué hay detrás.
## Cómo está organizado el curso
El curso tiene **7 niveles, 33 módulos y 199 lecciones**. Cada lección sigue siempre el mismo orden: una pregunta inicial, objetivos, la explicación, un concepto clave, el recuadro «El viaje de una GPU», un caso real con su fuente, datos con fecha, mitos frecuentes, una actividad práctica con solución, un mini-quiz de 5 preguntas y un resumen. Al final de cada módulo hay una actividad más larga y un quiz; al final de cada nivel, un examen; y al final del curso, un proyecto y un examen final que dan derecho al certificado.
Tu progreso se guarda solo en este navegador; puedes exportarlo desde la página «Progreso». Hay 14 herramientas interactivas (calculadoras, simuladores y mapas) y un buscador en la parte superior: pulsa la tecla «/» para usarlo.
! Ecosistema tecnológico | Conjunto de empresas, países, tecnologías y personas que dependen unos de otros para crear un producto. En las tarjetas gráficas incluye a quien diseña (NVIDIA), quien fabrica (TSMC), quien hace las máquinas (ASML), quien hace la memoria (SK hynix, Samsung, Micron), quien ensambla (ASUS, MSI…), quien programa el software y quien la compra.
@ Hoy conoces a la «RTX Ejemplo», una tarjeta ficticia que nos acompañará en todo el curso. Por ahora es solo una idea en la cabeza de unos ingenieros en California. En el Nivel 2 la diseñaremos, en el Nivel 3 la fabricaremos en Taiwán, en el Nivel 4 la ensamblaremos y la venderemos, en el Nivel 5 le instalaremos software, y en los Niveles 6 y 7 veremos quién gana dinero con ella.
# Una cadena que cruza el planeta | La Asociación de la Industria de Semiconductores de EE. UU. (SIA) y la consultora BCG estimaron en 2021 que un chip puede cruzar fronteras internacionales más de 70 veces antes de llegar al producto final, y que en la cadena de semiconductores participan miles de empresas especializadas. Ningún país controla todas las etapas. | SIA y BCG, «Strengthening the Global Semiconductor Supply Chain in an Uncertain Era», abril de 2021.
% Quién hace qué en una tarjeta gráfica típica | 2025 | Informes anuales de las empresas y reportes de la SIA
| Etapa | Ejemplos de empresas | País principal |
| Diseño del chip | NVIDIA | EE. UU. |
| Máquinas de litografía EUV | ASML | Países Bajos |
| Fabricación del chip | TSMC | Taiwán |
| Memoria | SK hynix, Samsung, Micron | Corea del Sur, EE. UU. |
| Ensamblaje de la tarjeta | ASUS, MSI, Gigabyte, Zotac, PNY | Taiwán, China, Vietnam |
~ «NVIDIA fabrica sus propios chips.» Falso: NVIDIA diseña; los fabrica TSMC (y en el pasado también Samsung).
~ «Una tarjeta gráfica solo sirve para jugar.» Hoy se usa también en inteligencia artificial, ciencia, video y diseño.
~ «Un solo país podría hacer todo el proceso si quisiera.» Ningún país domina hoy todas las etapas; construir las que faltan tomaría años y cientos de miles de millones de dólares.
* Dibuja en una hoja las cinco etapas del ecosistema (diseño, fabricación, memoria y empaque, ensamblaje, software y venta) y escribe junto a cada una al menos una empresa y un país. | Diseño: NVIDIA (EE. UU.). Fabricación: TSMC (Taiwán), con máquinas de ASML (Países Bajos). Memoria y empaque: SK hynix (Corea del Sur), Micron (EE. UU.), ASE (Taiwán). Ensamblaje: ASUS o MSI (Taiwán), con fábricas en China o Vietnam. Software y venta: NVIDIA (drivers, CUDA), Microsoft (Windows, DirectX), tiendas en tu país.
Q: ¿Qué hace NVIDIA en la cadena de una tarjeta gráfica? | *Diseña el chip y el software, pero no tiene fábricas de chips | Fabrica los chips en sus propias fábricas en Taiwán | Solo vende tarjetas que diseñan otras empresas | Fabrica las máquinas de litografía | NVIDIA es una empresa «fabless»: diseña y vende, y encarga la fabricación a TSMC.
Q: ¿Qué empresa fabrica la mayoría de los chips de NVIDIA? | Intel | *TSMC | ASUS | ASML | TSMC, en Taiwán, es la fundición que fabrica las GPU actuales de NVIDIA.
VF: Marcas como ASUS, MSI y Gigabyte compran chips a NVIDIA y fabrican tarjetas con su propia marca. | V | Son las «marcas socias»: montan el chip en sus propias placas y le ponen su disipador.
O: Ordena las etapas del viaje de una tarjeta gráfica. | Diseño del chip ; Fabricación en una fundición ; Empaque y prueba ; Ensamblaje de la tarjeta ; Venta al usuario | Primero se diseña, luego se fabrica, se encapsula, se monta en la placa y finalmente se vende.
Q: ¿Qué empresa neerlandesa fabrica las máquinas de litografía EUV? | TSMC | Samsung | *ASML | Micron | ASML, de los Países Bajos, es la única empresa que fabrica máquinas EUV.
= Una tarjeta gráfica es el resultado de un ecosistema mundial de miles de empresas.
= NVIDIA diseña chips y software; no fabrica chips.
= TSMC fabrica, ASML hace las máquinas, SK hynix, Samsung y Micron hacen la memoria.
= Marcas socias como ASUS o MSI ensamblan y venden las tarjetas.
= El curso sigue a la «RTX Ejemplo», una tarjeta ficticia, por todo ese viaje.
& ecosistema, fabless, GPU, oblea, TSMC, ASML
`],
["1.2", "La computadora por dentro: CPU, RAM, almacenamiento, placa base", 40, true, `
? Si una computadora fuera una cocina, ¿quién sería el chef, dónde estaría el refrigerador y qué sería la mesa de trabajo?
> Nombrar las piezas principales de una computadora y su función.
> Explicar cómo viajan los datos entre CPU, RAM, almacenamiento y tarjeta gráfica.
> Ubicar la tarjeta gráfica dentro del conjunto.
## La analogía de la cocina
Una computadora es un equipo de piezas que trabajan juntas. La analogía de una cocina ayuda mucho:
- La **CPU** (unidad central de procesamiento, o procesador) es el **chef principal**: decide qué se hace, en qué orden, y resuelve las tareas difíciles una tras otra muy rápido.
- La **RAM** (memoria de acceso aleatorio) es la **mesa de trabajo**: ahí se pone lo que se está usando en este momento. Es rapidísima, pero se vacía cuando apagas la computadora.
- El **almacenamiento** (un SSD o un disco duro) es el **refrigerador y la alacena**: guarda todo a largo plazo, aunque apagues el equipo, pero sacar cosas de ahí es más lento que tomarlas de la mesa.
- La **placa base** (o tarjeta madre) es la **cocina misma**: el espacio, los pasillos y las conexiones que unen todo.
- La **fuente de poder** es la **instalación de gas y electricidad**: convierte la corriente del enchufe en los voltajes que necesita cada pieza.
- La **tarjeta gráfica** es una **brigada de cientos de cocineros ayudantes**: cada uno es menos listo que el chef, pero juntos pueden picar miles de verduras a la vez. Además, tiene su propia mesa de trabajo, la **VRAM**.
[[pc]]
## Cómo viajan los datos
Imagina que abres un videojuego. El programa está guardado en el SSD. Al abrirlo, la CPU copia las partes que necesita a la RAM. Luego la CPU prepara las instrucciones de cada fotograma: dónde está cada personaje, qué se mueve, qué hay que dibujar. Esas instrucciones, junto con las texturas y modelos 3D, viajan por un camino llamado **PCI Express** (PCIe) hasta la tarjeta gráfica, que las guarda en su VRAM. La GPU hace los millones de cálculos necesarios para convertir esos datos en una imagen y la envía al monitor por un cable HDMI o DisplayPort.
Todo esto pasa decenas de veces por segundo. Si una pieza es lenta, frena a las demás: a eso se le llama **cuello de botella**. Por ejemplo, una tarjeta gráfica muy potente con una CPU muy vieja puede quedarse esperando instrucciones.
## Las conexiones: buses y PCIe
Los caminos por los que viajan los datos se llaman **buses**. El más importante para nosotros es **PCIe**: un conector largo en la placa base donde se inserta la tarjeta gráfica. Cada generación de PCIe duplica la velocidad de la anterior. Una ranura PCIe 4.0 de 16 líneas (x16) mueve unos 32 GB/s en cada dirección; PCIe 5.0, unos 64 GB/s. Parece mucho, pero es poco comparado con la velocidad entre la GPU y su propia VRAM, que en una tarjeta moderna supera los 1.000 GB/s. Por eso la tarjeta necesita su propia memoria: ir a buscar datos a la RAM del sistema sería como si los cocineros tuvieran que ir al supermercado por cada cebolla.
## ¿Dónde está la GPU en una laptop o en un celular?
En una computadora de escritorio la tarjeta gráfica es una pieza separada que puedes cambiar. En muchas laptops, el chip gráfico está soldado a la placa. Y en celulares, consolas y muchas computadoras sencillas, la GPU vive **dentro del mismo chip** que la CPU (se llama GPU integrada). Lo veremos en la lección 1.7.
! Cuello de botella | Situación en la que una pieza más lenta limita el rendimiento de todo el sistema. Ejemplo: una GPU muy potente con una CPU antigua no rinde lo que podría, porque la CPU no le prepara el trabajo a tiempo.
@ La «RTX Ejemplo» todavía no existe, pero sus diseñadores ya saben dónde vivirá: en una ranura PCIe 5.0 x16 de una placa base, recibiendo instrucciones de la CPU y guardando sus datos en 16 GB de VRAM propios.
# El salto de PCIe | El grupo PCI-SIG, que define el estándar, publicó PCIe 4.0 en 2017, PCIe 5.0 en 2019 y PCIe 6.0 en 2022; cada versión duplica la velocidad por línea. Las tarjetas GeForce RTX 50, lanzadas en 2025, fueron las primeras GeForce en usar PCIe 5.0. | PCI-SIG, especificaciones públicas; anuncio de la serie RTX 50 de NVIDIA (enero de 2025).
% Velocidad aproximada de cada camino | 2025 | PCI-SIG y especificaciones de NVIDIA
| Camino | Velocidad aproximada |
| SSD NVMe (PCIe 4.0) | 7 GB/s |
| RAM DDR5 de doble canal | 60–90 GB/s |
| PCIe 5.0 x16 (una dirección) | 64 GB/s |
| VRAM de una RTX 5090 | 1.792 GB/s |
~ «Más RAM hace que los juegos se vean mejor.» La RAM ayuda a que no haya tirones, pero la calidad de imagen depende sobre todo de la GPU y su VRAM.
~ «La CPU ya no importa si tienes buena tarjeta.» Una CPU lenta puede ser un cuello de botella, sobre todo en juegos con muchos objetos o a resoluciones bajas.
~ «La VRAM y la RAM son lo mismo.» Son memorias distintas: la VRAM está en la tarjeta y es mucho más rápida para la GPU.
* Abre el administrador de tareas de tu computadora (Ctrl + Mayús + Esc en Windows, pestaña «Rendimiento») o el Monitor de actividad en macOS. Anota el modelo de tu CPU, cuánta RAM tienes y qué GPU aparece. ¿Es integrada o dedicada? | Respuesta según tu equipo. Pista: si la GPU aparece con el mismo nombre de marca que la CPU (por ejemplo, «Intel UHD Graphics» o «Radeon Graphics» junto a un procesador AMD) suele ser integrada; si dice GeForce RTX o Radeon RX con su propia memoria dedicada, es una tarjeta o chip dedicado.
Q: En la analogía de la cocina, ¿qué pieza es la «mesa de trabajo»? | La CPU | *La RAM | El SSD | La fuente de poder | La RAM guarda lo que se está usando ahora; se vacía al apagar.
Q: ¿Por qué la tarjeta gráfica necesita su propia memoria (VRAM)? | Porque la RAM del sistema no puede guardar imágenes | *Porque traer datos por PCIe desde la RAM sería demasiado lento | Porque Windows lo exige | Porque la VRAM es más barata | La VRAM está junto al chip y es decenas de veces más rápida que el camino PCIe.
VF: Un cuello de botella es una pieza lenta que limita el rendimiento de todo el sistema. | V | Por ejemplo, una CPU vieja con una GPU nueva.
Q: ¿Por qué conector se une la tarjeta gráfica a la placa base? | USB | SATA | *PCI Express (PCIe) | HDMI | PCIe es el bus de alta velocidad para tarjetas; HDMI sale de la tarjeta al monitor.
O: Ordena el camino de los datos al abrir un juego. | El juego está guardado en el SSD ; La CPU lo copia a la RAM ; La CPU prepara instrucciones y las envía por PCIe ; La GPU calcula la imagen con su VRAM ; La imagen sale al monitor | Del almacenamiento a la RAM, de ahí a la GPU y finalmente a la pantalla.
= La CPU dirige y resuelve tareas complejas una tras otra.
= La RAM es la memoria de trabajo; el almacenamiento guarda a largo plazo.
= La tarjeta gráfica hace miles de cálculos sencillos a la vez y tiene su propia VRAM.
= Los datos viajan por buses; la tarjeta se conecta por PCIe.
= Una pieza lenta puede ser un cuello de botella para todo el equipo.
& CPU, RAM, VRAM, PCIe, placa base, cuello de botella, SSD
`],
["1.3", "GPU frente a tarjeta gráfica: no son lo mismo", 40, true, `
? Cuando alguien dice «compré una GPU», ¿compró un chip o una tarjeta completa?
> Diferenciar el chip GPU de la tarjeta gráfica completa.
> Explicar qué aporta cada empresa a la tarjeta final.
> Reconocer nombres de chips (como AD102 o GB202) y de productos (como RTX 4090 o RTX 5090).
## La GPU es el chip
**GPU** significa *unidad de procesamiento gráfico* (en inglés, *Graphics Processing Unit*). Es un **chip**: un pedazo de silicio de unos pocos centímetros cuadrados, encapsulado, con miles de millones de transistores. NVIDIA dio a conocer el término en 1999, con la GeForce 256, a la que presentó como «la primera GPU del mundo».
Cada chip tiene un nombre interno que casi nadie ve en la tienda. Por ejemplo, **AD102** es el chip de la arquitectura Ada Lovelace que usa la GeForce RTX 4090, y **GB202** es el chip de la arquitectura Blackwell que usa la RTX 5090. La primera letra indica la arquitectura (A de Ada, GB de *GeForce Blackwell*) y el número indica el tamaño: 102 es el más grande de la familia; 104, 106 y 107 son versiones más pequeñas y baratas.
## La tarjeta gráfica es el producto completo
La **tarjeta gráfica** (también llamada tarjeta de video o placa de video) es el producto que compras: el chip GPU montado sobre una **placa de circuito impreso** junto con:
- la **memoria VRAM**,
- las **etapas de energía** que alimentan al chip,
- el **disipador** y los ventiladores,
- los **conectores**: PCIe para la placa base, el de energía y las salidas de video,
- una carcasa, una placa trasera de metal y, a veces, luces.
Por eso dos tarjetas con el **mismo chip** pueden ser distintas: una puede tener mejor refrigeración, ser más silenciosa, venir un poco acelerada de fábrica (*overclock*) o costar más. Lo veremos en el Nivel 4.
[[tarjeta]]
## ¿Y cuando no hay tarjeta?
La GPU no siempre vive en una tarjeta. En una laptop, el chip GPU suele ir soldado a la placa base, con su memoria al lado, pero sin tarjeta separada. En un celular o una consola, la GPU es una parte de un chip más grande que también contiene la CPU (se llama **sistema en un chip**, o SoC). Y en un centro de datos, las GPU como la H100 o la B200 vienen en módulos especiales que se montan en placas de servidores, no en tarjetas para PC.
## ¿Por qué esta diferencia importa en el negocio?
Porque **NVIDIA vende principalmente chips** (y, cada vez más, sistemas completos para centros de datos). Las marcas socias compran esos chips, casi siempre en paquete con la memoria, y fabrican la tarjeta. Así, en una tienda puedes encontrar una «ASUS ROG Astral RTX 5090» y una «MSI Gaming Trio RTX 5090»: distinta marca, mismo chip GB202 diseñado por NVIDIA y fabricado por TSMC.
En el habla diaria, la gente usa «GPU» y «tarjeta gráfica» como sinónimos, y no está mal en una conversación. En este curso las distinguimos cuando importa.
! GPU frente a tarjeta gráfica | La GPU es el chip que hace los cálculos gráficos y paralelos. La tarjeta gráfica es el producto completo: GPU + memoria VRAM + placa + energía + refrigeración + conectores.
@ La «RTX Ejemplo» usará un chip ficticio llamado «EX104». En los próximos niveles NVIDIA (en nuestra historia) diseñará el EX104, TSMC lo fabricará y una marca socia lo montará en la tarjeta «RTX Ejemplo».
# La GeForce 256 | En agosto de 1999 NVIDIA anunció la GeForce 256 y la llamó «la primera GPU del mundo», definiéndola como un procesador en un solo chip que hacía transformación, iluminación, preparación de triángulos y dibujo, capaz de procesar al menos 10 millones de polígonos por segundo. | Comunicado de prensa de NVIDIA, 31 de agosto de 1999.
% Mismo producto, distintos chips | 2025 | Especificaciones públicas de NVIDIA
| Producto | Chip GPU | Arquitectura |
| GeForce RTX 3090 | GA102 | Ampere (2020) |
| GeForce RTX 4090 | AD102 | Ada Lovelace (2022) |
| GeForce RTX 4060 | AD107 | Ada Lovelace (2023) |
| GeForce RTX 5090 | GB202 | Blackwell (2025) |
| GeForce RTX 5070 | GB205 | Blackwell (2025) |
~ «GPU y tarjeta gráfica son exactamente lo mismo.» La GPU es el chip; la tarjeta es el producto completo.
~ «Dos tarjetas con el mismo nombre rinden siempre igual.» Con el mismo chip pueden variar en refrigeración, ruido, frecuencia y consumo.
~ «Las laptops no tienen GPU.» Casi todas tienen al menos una integrada; las gamer tienen una dedicada soldada a la placa.
* Busca en la página de una tienda dos modelos de tarjeta con el mismo chip de distintas marcas (por ejemplo, dos RTX 5060). Anota tres diferencias entre ellas. | Diferencias habituales: tamaño y número de ventiladores (dos o tres), frecuencia de fábrica (por ejemplo, 2.497 contra 2.535 MHz), largo de la tarjeta en milímetros, luces, garantía y precio. El chip y la cantidad de memoria suelen ser iguales.
Q: ¿Qué es la GPU? | La tarjeta completa con ventiladores | *El chip que hace los cálculos gráficos | El cable que va al monitor | La memoria de la tarjeta | La GPU es el chip; la tarjeta incluye además memoria, placa y refrigeración.
Q: ¿Cuál de estas piezas NO forma parte del chip GPU, sino de la tarjeta? | Los núcleos de cálculo | *Los ventiladores | Los transistores | La caché interna | Los ventiladores son parte del disipador de la tarjeta.
VF: Dos tarjetas de marcas distintas pueden usar exactamente el mismo chip GPU. | V | Por ejemplo, una RTX 5090 de ASUS y una de MSI usan el mismo chip GB202.
Q: ¿Qué empresa llamó a la GeForce 256 «la primera GPU del mundo» en 1999? | ATI | 3dfx | *NVIDIA | Intel | NVIDIA popularizó el término GPU con la GeForce 256.
Q: En un celular, ¿dónde suele estar la GPU? | En una tarjeta separada | *Dentro del mismo chip que la CPU (SoC) | En la batería | No tiene GPU | Los celulares usan un sistema en un chip con CPU y GPU juntas.
= GPU es el chip; tarjeta gráfica es el producto completo.
= Los chips tienen nombres internos como AD102 o GB202.
= La tarjeta suma memoria, energía, refrigeración y conectores.
= En laptops, consolas y celulares la GPU puede estar soldada o integrada.
= NVIDIA vende chips; las marcas socias venden tarjetas.
& GPU, tarjeta gráfica, SoC, Founders Edition, overclock
`],
["1.4", "CPU frente a GPU: pocos núcleos listos contra miles de núcleos simples", 45, true, `
? ¿Qué es más rápido para pintar una barda de 10.000 ladrillos: un pintor experto o mil pintores principiantes?
> Explicar la diferencia de diseño entre una CPU y una GPU.
> Identificar qué tareas son paralelas y cuáles son secuenciales.
> Justificar por qué las computadoras necesitan ambos procesadores.
## Dos filosofías de diseño
La CPU y la GPU están hechas de los mismos materiales —silicio y transistores— pero se diseñaron para trabajos opuestos.
La **CPU** está pensada para hacer **una tarea tras otra lo más rápido posible**. Tiene pocos núcleos (de 4 a 24 en una PC típica de 2025, más en servidores), pero cada núcleo es muy complejo: predice qué instrucciones vienen después, reordena el trabajo para no perder tiempo y tiene grandes memorias caché para no esperar datos. Es como un chef experto que puede cocinar cualquier platillo complicado.
La **GPU** está pensada para hacer **la misma operación sobre muchísimos datos a la vez**. Tiene miles de núcleos sencillos: la GeForce RTX 5090 tiene 21.760 núcleos CUDA. Cada núcleo, por separado, es mucho más simple y lento que uno de CPU, pero todos trabajan en paralelo. Es como una brigada de mil ayudantes que pelan papas al mismo tiempo.
[[cpu-gpu]]
## Paralelo contra secuencial
La clave está en el tipo de trabajo:
- Una tarea es **paralela** cuando se puede dividir en muchas partes independientes. Calcular el color de cada uno de los 8,3 millones de píxeles de una pantalla 4K es paralelo: el píxel de la esquina no necesita esperar al del centro. Multiplicar matrices gigantes para una red neuronal también es paralelo.
- Una tarea es **secuencial** cuando cada paso depende del anterior. Abrir un archivo, decidir qué hace un personaje según lo que hizo antes o ejecutar la lógica de un programa con muchas decisiones del tipo «si pasa esto, haz aquello» son tareas secuenciales.
La GPU brilla en lo paralelo y sufre en lo secuencial; la CPU es al revés. Por eso **las computadoras necesitan las dos**: la CPU dirige, la GPU ejecuta el trabajo masivo.
## Un ejemplo con números
Supongamos que hay que sumar dos listas de 1 millón de números cada una. Una CPU de 8 núcleos, suponiendo que cada núcleo hace 4.000 millones de sumas por segundo, terminaría en unos 31 microsegundos si reparte perfectamente el trabajo. Una GPU con 10.000 núcleos a 2.000 millones de sumas por segundo cada uno terminaría en unos 0,05 microsegundos de cálculo puro… pero antes hay que **enviarle los datos por PCIe**, y eso tarda más que la suma. Lección importante: la GPU solo gana cuando el trabajo es grande y los datos ya están en su memoria. Por eso en IA los datos se quedan en la VRAM durante todo el entrenamiento.
## ¿Por qué no hacer una CPU con miles de núcleos complejos?
Porque no cabrían. El espacio en el chip (y la energía) es limitado. Un núcleo de CPU moderno ocupa el espacio de decenas de núcleos de GPU. Los diseñadores eligen: muchos núcleos simples (GPU) o pocos complejos (CPU). Hoy también existen chips que mezclan ambas cosas, como los de Apple (serie M) o los superchips Grace Hopper y Grace Blackwell de NVIDIA, que unen una CPU y una GPU con una conexión muy rápida.
! Paralelismo | Capacidad de dividir un trabajo en muchas partes independientes que se ejecutan al mismo tiempo. Las GPU están diseñadas para el paralelismo masivo: miles de núcleos aplicando la misma operación a datos distintos.
@ Los ingenieros que diseñarán el chip de la «RTX Ejemplo» deben decidir cuánto espacio del silicio dedican a núcleos de cálculo, cuánto a memoria caché y cuánto a unidades especiales. Cada milímetro cuadrado cuesta dinero, como veremos en el Nivel 3.
# AlexNet y las GPU | En 2012, Alex Krizhevsky, Ilya Sutskever y Geoffrey Hinton entrenaron la red neuronal AlexNet con dos tarjetas GeForce GTX 580 y ganaron por amplio margen el concurso de reconocimiento de imágenes ImageNet. Fue la demostración de que las GPU aceleraban enormemente el aprendizaje profundo, una tarea muy paralela. | Krizhevsky, Sutskever y Hinton, «ImageNet Classification with Deep Convolutional Neural Networks», NeurIPS 2012.
% CPU y GPU de escritorio de 2025, comparadas | 2025 | Especificaciones de AMD y NVIDIA
| Característica | CPU AMD Ryzen 9 9950X | GPU GeForce RTX 5090 |
| Núcleos | 16 | 21.760 núcleos CUDA |
| Frecuencia máxima | 5,7 GHz | unos 2,4 GHz |
| Consumo típico máximo | 170 W | 575 W |
| Tipo de trabajo ideal | Secuencial y variado | Paralelo y repetitivo |
~ «La GPU es simplemente una CPU más rápida.» Es un procesador distinto, muy bueno solo en trabajo paralelo.
~ «Más núcleos siempre significa más rápido.» Solo si el trabajo se puede repartir; en tareas secuenciales sobran núcleos.
~ «Un núcleo CUDA equivale a un núcleo de CPU.» Un núcleo CUDA es una unidad de cálculo mucho más simple.
* Clasifica estas tareas como paralelas (P) o secuenciales (S): aplicar un filtro a una foto, calcular la ruta más corta paso a paso con decisiones, entrenar una red neuronal, revisar la ortografía de una carta palabra por palabra en orden, calcular la física de 50.000 partículas de humo, ejecutar el instalador de un programa. | Paralelas: filtro de foto, red neuronal, partículas de humo. Secuenciales: ruta con decisiones paso a paso, revisión ordenada (aunque podría paralelizarse en parte) e instalador. Muchas tareas reales mezclan ambas partes.
Q: ¿Qué describe mejor a una GPU? | Pocos núcleos muy complejos | *Miles de núcleos sencillos que trabajan en paralelo | Un solo núcleo muy rápido | Núcleos que solo guardan datos | La GPU sacrifica complejidad por cantidad de núcleos.
Q: ¿Cuál de estas tareas es más adecuada para una GPU? | Ejecutar un instalador | *Calcular el color de millones de píxeles | Escribir un documento | Decidir paso a paso una ruta con muchas condiciones | Los píxeles son independientes: trabajo paralelo ideal.
VF: Si una GPU tiene 10.000 núcleos, cualquier programa correrá 10.000 veces más rápido. | F | Solo el trabajo paralelo se reparte; además hay que mover los datos a la GPU.
N: Una pantalla 4K mide 3.840 × 2.160 píxeles. ¿Cuántos millones de píxeles tiene? (redondea a un decimal) | 8,3 | 2 | millones | 3.840 × 2.160 = 8.294.400 píxeles ≈ 8,3 millones.
Q: ¿Por qué las computadoras siguen necesitando CPU aunque tengan GPU potentes? | Porque la GPU no se puede conectar sin CPU por ley | *Porque las tareas secuenciales y de control las hace mejor la CPU | Porque la CPU tiene más núcleos | Porque la GPU no tiene memoria | La CPU dirige el programa y resuelve la parte secuencial; la GPU, la parte masiva.
= La CPU tiene pocos núcleos complejos; la GPU, miles de núcleos simples.
= Las GPU ganan en trabajo paralelo; las CPU, en trabajo secuencial.
= Mover datos a la GPU cuesta tiempo: conviene cuando el trabajo es grande.
= Por eso las computadoras usan ambas: la CPU dirige y la GPU ejecuta en masa.
= AlexNet (2012) demostró el poder de las GPU para la IA.
& CPU, GPU, paralelismo, núcleo CUDA, AlexNet, frecuencia
`],
["1.5", "Cómo se forma una imagen: píxeles, resolución, fotogramas y FPS", 45, false, `
? Si un juego va a «60 FPS», ¿cuántas imágenes completas dibuja tu tarjeta en un minuto?
> Definir píxel, resolución, fotograma, FPS y frecuencia de actualización.
> Calcular cuántos píxeles por segundo debe producir una GPU.
> Explicar por qué subir la resolución o los FPS exige más potencia.
## Todo es una cuadrícula de puntos
La pantalla de tu computadora o celular es una cuadrícula de puntos diminutos llamados **píxeles** (de *picture element*, «elemento de imagen»). Cada píxel tiene tres subpíxeles: rojo, verde y azul. Al combinar sus intensidades se forman millones de colores. Con 8 bits por color (256 niveles cada uno) se obtienen 256 × 256 × 256 = 16,7 millones de colores; las pantallas HDR usan 10 bits o más.
La **resolución** es cuántos píxeles tiene la imagen a lo ancho y a lo alto:
- 1080p o Full HD: 1.920 × 1.080 = 2,07 millones de píxeles.
- 1440p o QHD (a veces llamada «2K»): 2.560 × 1.440 = 3,69 millones.
- 4K o UHD: 3.840 × 2.160 = 8,29 millones, cuatro veces más que 1080p.
## Fotogramas y FPS
El movimiento en una pantalla es una ilusión: se muestran imágenes fijas una tras otra, muy rápido, y el cerebro las une. Cada imagen es un **fotograma** (*frame*). Los **FPS** (fotogramas por segundo) indican cuántas imágenes completas genera la GPU cada segundo. El cine tradicional usa 24 FPS; las consolas suelen apuntar a 30 o 60; los jugadores competitivos buscan 144, 240 o más.
Para la GPU, cada fotograma es un trabajo completo: calcular la geometría de la escena, decidir qué se ve, darle color a cada píxel con luces y sombras, y entregar la imagen. A 60 FPS tiene 16,7 milisegundos por fotograma; a 144 FPS, solo 6,9 milisegundos.
## La cuenta que explica por qué piden tarjetas caras
Multiplica: píxeles × fotogramas por segundo = píxeles por segundo.
- 1080p a 60 FPS: 2,07 millones × 60 = unos 124 millones de píxeles por segundo.
- 4K a 120 FPS: 8,29 millones × 120 = unos 995 millones de píxeles por segundo.
Es casi **8 veces** más trabajo. Y cada píxel puede requerir cientos o miles de operaciones (iluminación, texturas, sombras, reflejos). Por eso jugar en 4K a muchos FPS exige tarjetas de gama alta, y por eso existen técnicas como **DLSS**, que dibujan menos píxeles y usan inteligencia artificial para completar la imagen (lección 22.4).
## Frecuencia del monitor y sincronización
El monitor también tiene un ritmo: su **frecuencia de actualización**, medida en hercios (Hz). Un monitor de 60 Hz muestra 60 imágenes por segundo; uno de 144 Hz, 144. Si la GPU produce más FPS que los Hz del monitor, sobran imágenes; si produce menos, o a un ritmo desigual, puede verse un «desgarro» horizontal (*tearing*) o tirones. Las tecnologías **G-SYNC** (NVIDIA) y **FreeSync** (AMD) hacen que el monitor espere a la GPU y se adapte a su ritmo. Lo veremos en la lección 18.4.
## El tiempo por fotograma importa más que el promedio
Dos juegos pueden promediar 60 FPS y sentirse distintos: si uno entrega cada fotograma cada 16,7 ms y el otro alterna 5 ms y 40 ms, el segundo se siente entrecortado. Por eso las reseñas serias miden también el «1 % más bajo» de FPS o el **tiempo por fotograma** (*frametime*).
! FPS (fotogramas por segundo) | Número de imágenes completas que la GPU genera cada segundo. Más FPS se ven más fluidos, pero exigen más cálculo: píxeles × FPS = píxeles por segundo que hay que producir.
@ El equipo de la «RTX Ejemplo» fija una meta de diseño: jugar a 1440p a más de 100 FPS en juegos modernos. Esa meta decidirá cuántos núcleos, cuánta memoria y cuánto consumo tendrá el chip.
# El estándar 4K en las consolas | La PlayStation 5 y la Xbox Series X, lanzadas en noviembre de 2020, anunciaron juegos a resolución 4K y hasta 120 FPS, aunque muchos juegos usan resolución dinámica o escalado para lograrlo. | Especificaciones públicas de Sony y Microsoft (2020).
% Píxeles por segundo según resolución y FPS | Cálculo propio | Fórmula: ancho × alto × FPS
| Resolución | 60 FPS | 144 FPS |
| 1080p (2,07 M píxeles) | 124 millones/s | 299 millones/s |
| 1440p (3,69 M píxeles) | 221 millones/s | 531 millones/s |
| 4K (8,29 M píxeles) | 498 millones/s | 1.194 millones/s |
~ «El ojo humano no ve más de 30 FPS.» Mucha gente nota claramente la diferencia entre 60 y 144 FPS, sobre todo en movimientos rápidos.
~ «Si tengo 200 FPS en un monitor de 60 Hz los veo todos.» Solo ves 60 imágenes por segundo; el resto se descarta (aunque puede bajar un poco la latencia).
~ «2K significa el doble de 1080p.» Comercialmente «2K» suele referirse a 1440p, que tiene 1,78 veces los píxeles de 1080p.
* Calcula cuántos píxeles por segundo genera una GPU a 1440p y 165 FPS. ¿Cuántas veces más es que 1080p a 60 FPS? | 2.560 × 1.440 = 3.686.400 píxeles. × 165 = 608.256.000 píxeles por segundo (unos 608 millones). 1080p a 60 FPS = 124.416.000. 608 ÷ 124,4 ≈ 4,9 veces más.
N: ¿Cuántos milisegundos tiene la GPU para cada fotograma a 60 FPS? (1.000 ms ÷ FPS) | 16,7 | 2 | ms | 1.000 ÷ 60 = 16,67 ms.
Q: ¿Cuántas veces más píxeles tiene 4K que 1080p? | 2 | 3 | *4 | 8 | 3.840 × 2.160 es exactamente el doble a lo ancho y el doble a lo alto: 4 veces.
Q: ¿Qué hacen G-SYNC y FreeSync? | Aumentan la resolución | *Sincronizan el monitor con el ritmo de la GPU para evitar desgarros | Enfrían la tarjeta | Comprimen el video | Adaptan la frecuencia del monitor a los fotogramas que entrega la GPU.
VF: Dos juegos con el mismo promedio de FPS pueden sentirse distintos si los tiempos por fotograma son irregulares. | V | Por eso se mide también el «1 % más bajo» y el tiempo por fotograma.
Q: Un píxel normal se forma combinando subpíxeles de qué colores | Cian, magenta y amarillo | *Rojo, verde y azul | Blanco y negro | Rojo, amarillo y azul | Las pantallas usan el modelo RGB (rojo, verde, azul).
= La imagen es una cuadrícula de píxeles; la resolución es su tamaño.
= Un fotograma es una imagen completa; los FPS miden cuántas se generan por segundo.
= Píxeles × FPS indica el trabajo que debe hacer la GPU.
= 4K tiene 4 veces más píxeles que 1080p.
= La fluidez depende también de la regularidad del tiempo por fotograma.
& píxel, resolución, FPS, fotograma, frecuencia de actualización, G-SYNC, FreeSync, DLSS
`],
["1.6", "Partes de una tarjeta: PCB, chip, VRAM, VRM, disipador, salidas de video", 45, true, `
? Si quitas el disipador de una tarjeta gráfica, ¿qué crees que vas a encontrar debajo?
> Identificar las partes físicas de una tarjeta gráfica.
> Explicar la función de cada una y cómo se relacionan.
> Relacionar las piezas con el consumo y el calor.
## Un recorrido por la tarjeta
Si desarmamos una tarjeta gráfica moderna encontramos, de afuera hacia adentro:
- **Carcasa y ventiladores.** La cubierta de plástico o metal y de uno a tres ventiladores que empujan aire a través del disipador.
- **Disipador.** Un bloque de aletas metálicas (aluminio, a veces cobre) conectado a una base que toca el chip. Entre ambos hay una pasta o almohadilla térmica. Muchos disipadores usan **tubos de calor** (*heatpipes*) o una **cámara de vapor**, que mueven el calor con un líquido que se evapora y se condensa (lección 9.4).
- **Placa trasera** (*backplate*). Una lámina de metal que protege y da rigidez, y a veces ayuda a disipar calor.
- **PCB** (placa de circuito impreso). La placa verde o negra con 10 a 14 capas de pistas de cobre que conectan todo.
## Las piezas sobre la placa
- **El chip GPU.** En el centro. Es la pieza más cara y la que más energía consume.
- **La memoria VRAM.** Chips rectangulares alrededor del chip GPU (por ejemplo, 8 chips de 2 GB para 16 GB en total). Cada chip se conecta al GPU por un canal de 32 bits; por eso el número de chips define el **ancho del bus** (8 × 32 = 256 bits) (lección 7.4).
- **Las etapas de energía (VRM).** Un conjunto de componentes —transistores de potencia, bobinas (los cuadritos con la letra «R»), condensadores y un controlador— que convierten los 12 voltios que llegan de la fuente en el voltaje bajo que necesita el chip (cerca de 1 voltio), entregando cientos de amperes.
- **El conector PCIe.** La «peineta» dorada inferior que entra en la placa base. Además de datos, la ranura entrega hasta 75 W.
- **El conector de energía.** Una tarjeta potente necesita mucho más que 75 W, así que recibe energía directa de la fuente por cables: conectores de 8 pines (150 W cada uno) o el conector **12V-2x6** (hasta 600 W) en los modelos de NVIDIA más recientes.
- **Las salidas de video.** Normalmente tres DisplayPort y un HDMI, en una placa de metal atornillada al gabinete.
- **El BIOS de la tarjeta.** Un pequeño chip de memoria con el programa básico que arranca la tarjeta y define sus frecuencias y límites de energía. Algunas tarjetas traen dos (modo silencioso y modo rendimiento).
[[tarjeta]]
## Energía que entra, calor que sale
Casi toda la energía eléctrica que entra a la tarjeta termina convertida en **calor**. Una RTX 5090 puede consumir 575 W, más que un horno eléctrico pequeño, concentrados en un chip de 7,5 cm². Por eso el disipador es tan grande: a veces ocupa tres o cuatro ranuras del gabinete y la tarjeta pesa más de 2 kilos. Si el calor no se saca, el chip baja su velocidad para protegerse (*thermal throttling*).
## ¿Quién fabrica cada pieza?
El chip GPU lo diseña NVIDIA y lo fabrica TSMC. La VRAM la fabrican Samsung, SK hynix o Micron. Los componentes de energía vienen de empresas como Infineon, Monolithic Power Systems, Vishay o fabricantes asiáticos. El PCB, el disipador y el ensamblaje los decide la marca socia (ASUS, MSI, etc.) o NVIDIA en sus Founders Edition. Es un buen ejemplo del ecosistema: una sola tarjeta junta productos de una docena de empresas de varios países.
! Partes de la tarjeta | PCB (la placa que conecta todo), chip GPU (calcula), VRAM (memoria propia), VRM (convierte y entrega energía al chip), disipador y ventiladores (sacan el calor), conector PCIe (datos con la placa base), conector de energía (energía de la fuente) y salidas de video (imagen al monitor).
@ La «RTX Ejemplo» tendrá un chip EX104, 16 GB de VRAM en 8 chips de 2 GB (bus de 256 bits), unas 10 etapas de energía, un disipador de dos ventiladores y un conector 12V-2x6. Con estos datos calcularemos más adelante su ancho de banda y su fuente recomendada.
# El conector 12VHPWR | En 2022, algunos usuarios de la RTX 4090 reportaron conectores de energía 12VHPWR derretidos. Las investigaciones apuntaron sobre todo a conectores mal insertados. El estándar se revisó y se reemplazó por el 12V-2x6, con contactos de detección más cortos para que la tarjeta no reciba toda la potencia si el conector no está bien metido. | Comunicados de NVIDIA (noviembre de 2022) y especificación PCIe CEM 5.1 de PCI-SIG (2023).
% Energía que puede llegar a una tarjeta por cada vía | 2025 | Especificaciones de PCI-SIG
| Vía | Potencia máxima |
| Ranura PCIe x16 | 75 W |
| Conector de 6 pines | 75 W |
| Conector de 8 pines | 150 W |
| Conector 12V-2x6 | 600 W |
~ «Los ventiladores son lo que más consume.» Consumen unos pocos watts; el chip y la memoria consumen casi todo.
~ «Más ventiladores siempre significa mejor tarjeta.» Importa el tamaño del disipador y el diseño, no solo el número de ventiladores.
~ «La placa trasera es solo decorativa.» Da rigidez, protege y en algunos modelos ayuda a enfriar la memoria.
* Usa la herramienta «Desarma una tarjeta» y luego escribe qué pasaría con la tarjeta si fallara cada una de estas piezas: ventilador, VRM, una de las memorias, conector de energía. | Ventilador: el chip se calienta, baja su velocidad y podría apagarse. VRM: la tarjeta no enciende o se reinicia bajo carga. Memoria: aparecen artefactos (puntos o figuras raras) o errores. Conector de energía: la tarjeta no arranca o, si está mal insertado, puede sobrecalentarse.
Z: Señala el chip GPU en el diagrama de la tarjeta. | tarjeta | chip | El chip GPU va en el centro, rodeado por la memoria.
Q: ¿Qué hacen las etapas de energía (VRM)? | Guardan las texturas | *Convierten los 12 V de la fuente en el voltaje bajo que necesita el chip | Envían la imagen al monitor | Enfrían el chip | Los VRM reducen el voltaje y entregan corrientes muy altas al chip.
N: Una tarjeta tiene 8 chips de memoria y cada uno se conecta con un canal de 32 bits. ¿De cuántos bits es el bus de memoria? | 256 | 0 | bits | 8 × 32 = 256 bits.
Q: ¿Cuánta potencia puede entregar como máximo la ranura PCIe x16? | 25 W | *75 W | 150 W | 600 W | La ranura entrega hasta 75 W; el resto llega por cables.
VF: Casi toda la energía que consume la tarjeta termina convertida en calor. | V | Por eso el disipador es tan grande.
= El PCB une el chip GPU, la VRAM, los VRM y los conectores.
= La VRAM rodea al chip; cada chip aporta 32 bits al bus.
= Los VRM convierten 12 V en cerca de 1 V con cientos de amperes.
= La energía llega por la ranura (75 W) y por conectores (8 pines o 12V-2x6).
= Casi toda la energía se vuelve calor: por eso el disipador es enorme.
& PCB, VRAM, VRM, disipador, heatpipe, 12V-2x6, BIOS, thermal throttling
`],
["1.7", "GPU integrada y dedicada; en portátiles, consolas y celulares", 35, false, `
? ¿Tu celular tiene GPU? ¿Y la computadora del trabajo o de la escuela?
> Distinguir GPU integrada y GPU dedicada.
> Explicar las ventajas y limitaciones de cada una.
> Reconocer qué empresas hacen GPU para celulares, consolas y portátiles.
## Integrada contra dedicada
Una **GPU dedicada** (o discreta) es un chip separado, con su propia memoria VRAM, ya sea en una tarjeta o soldado en la placa de una laptop. Una **GPU integrada** vive dentro del mismo chip que la CPU y **comparte la memoria RAM** del sistema.
Ventajas de la integrada: es barata, consume poca energía, genera poco calor y ocupa poco espacio. Por eso casi todas las laptops de oficina, los celulares y muchas computadoras de escritorio sencillas la usan. Su limitación es la potencia: tiene menos núcleos y depende del ancho de banda de la RAM, que es mucho menor que el de una VRAM dedicada.
Ventajas de la dedicada: mucha más potencia y memoria rápida propia. Su costo es mayor consumo, más calor, más precio y más tamaño.
## Las integradas mejoraron muchísimo
Las GPU integradas de hoy permiten jugar a muchos juegos en 1080p con ajustes bajos o medios. Intel integra gráficos Iris Xe y Arc en sus procesadores; AMD integra gráficos Radeon en sus Ryzen; y Apple, desde 2020, usa en sus Mac chips propios (M1, M2, M3, M4…) con una GPU integrada potente y **memoria unificada**: la CPU y la GPU comparten una memoria muy rápida dentro del mismo encapsulado.
## Celulares: GPU dentro del SoC
Un celular usa un **sistema en un chip** (SoC) que junta CPU, GPU, procesador de IA (NPU), módem y más. Las GPU de celulares las diseñan:
- **Apple** (GPU propias en sus chips A, para el iPhone).
- **Qualcomm** (GPU Adreno, en los chips Snapdragon de muchos Android).
- **Arm** (GPU Mali e Immortalis, que licencia a empresas como MediaTek o Samsung).
- **AMD** colaboró con Samsung en las GPU Xclipse de algunos Exynos.
NVIDIA intentó entrar al mercado de celulares con sus chips Tegra entre 2010 y 2014, pero se retiró (lección 4.7). Sin embargo, un Tegra terminó en la consola Nintendo Switch.
## Consolas
Las consolas usan chips hechos a la medida:
- **PlayStation 5** y **Xbox Series X y S**: chips diseñados por **AMD** que juntan CPU Zen 2 y GPU Radeon RDNA 2, con memoria GDDR6 compartida.
- **Nintendo Switch** (2017): chip **NVIDIA Tegra X1**. **Nintendo Switch 2** (2025): un chip a la medida de NVIDIA con GPU de arquitectura Ampere y soporte para DLSS (lección 16.7).
## Laptops gamer
Las laptops para juegos llevan una GPU dedicada soldada (por ejemplo, una «GeForce RTX 5070 Laptop GPU»), además de la integrada del procesador. Un sistema llamado Optimus (en NVIDIA) o de conmutación decide cuál usar: la integrada para navegar y ahorrar batería, la dedicada para jugar. Ojo: una GPU de laptop con el mismo nombre que una de escritorio **rinde menos**, porque tiene un límite de energía mucho menor (lección 16.3).
! GPU integrada | GPU que está dentro del mismo chip que la CPU y comparte la memoria del sistema. Es eficiente y barata, pero menos potente que una GPU dedicada con VRAM propia.
@ La «RTX Ejemplo» será una tarjeta dedicada para escritorio. Pero NVIDIA (en nuestra historia) también venderá una versión para laptops del mismo chip EX104, con menos energía, y la ofrecerá a fabricantes de computadoras como ASUS, Lenovo o Dell.
# El chip de la Switch 2 | Nintendo lanzó la Switch 2 el 5 de junio de 2025. NVIDIA confirmó que su procesador es un chip personalizado con GPU de arquitectura Ampere, núcleos RT y Tensor Cores, y que permite usar DLSS y trazado de rayos. | Comunicados de Nintendo y blog de NVIDIA (abril–junio de 2025).
% Quién hace la GPU de cada dispositivo | 2025 | Especificaciones públicas de cada fabricante
| Dispositivo | Chip | GPU diseñada por |
| iPhone 16 | A18 | Apple |
| Celular con Snapdragon 8 Elite | Snapdragon | Qualcomm (Adreno) |
| PlayStation 5 | Chip a la medida | AMD (RDNA 2) |
| Nintendo Switch 2 | Chip a la medida | NVIDIA (Ampere) |
| MacBook Air M4 | M4 | Apple |
~ «Las GPU integradas no sirven para jugar.» Las actuales mueven muchos juegos en 1080p con ajustes moderados.
~ «Una RTX de laptop rinde igual que la de escritorio con el mismo nombre.» Tiene menos energía y casi siempre rinde menos.
~ «Las consolas usan tarjetas gráficas como las de PC.» Usan chips a la medida que juntan CPU y GPU.
* Investiga qué GPU tiene tu celular (busca el nombre del modelo y la palabra «chip» o «SoC»). ¿Qué empresa diseñó la GPU y qué empresa fabricó el chip? | Ejemplo: un Samsung Galaxy S25 usa Snapdragon 8 Elite: GPU Adreno diseñada por Qualcomm, chip fabricado por TSMC en 3 nm. Un iPhone 16: chip A18 con GPU de Apple, fabricado por TSMC.
Q: ¿Qué caracteriza a una GPU integrada? | Tiene su propia VRAM rápida | *Está dentro del chip de la CPU y comparte la memoria del sistema | Solo existe en servidores | Siempre es más potente que una dedicada | La integrada comparte chip y memoria con la CPU.
Q: ¿Qué empresa diseñó el chip de la PlayStation 5? | NVIDIA | *AMD | Intel | Qualcomm | Sony usa un chip de AMD con CPU Zen 2 y GPU RDNA 2.
VF: La Nintendo Switch original usa un chip Tegra de NVIDIA. | V | Usa el Tegra X1; la Switch 2 también usa un chip de NVIDIA.
Q: ¿Qué es la «memoria unificada» de los chips M de Apple? | Una memoria solo para la GPU | *Una memoria rápida compartida por CPU y GPU en el mismo encapsulado | Un disco duro externo | Memoria en la nube | CPU y GPU acceden a la misma memoria rápida.
Q: ¿Por qué una RTX de laptop suele rendir menos que la de escritorio del mismo nombre? | Porque usa otro idioma | *Porque tiene un límite de energía mucho menor | Porque no tiene núcleos CUDA | Porque no usa drivers | La energía (y el calor que se puede sacar) limita la velocidad.
= La GPU dedicada tiene chip y memoria propios; la integrada comparte chip y RAM con la CPU.
= Las integradas son eficientes y baratas; las dedicadas, mucho más potentes.
= Los celulares usan SoC con GPU de Apple, Qualcomm o Arm.
= PS5 y Xbox usan chips de AMD; las Switch usan chips de NVIDIA.
= Las GPU de laptop rinden menos por su límite de energía.
& GPU integrada, GPU dedicada, SoC, memoria unificada, Tegra, TGP
`]
  ],
  extra: `
Z: Señala la memoria VRAM en el diagrama. | tarjeta | vram | Los chips de VRAM rodean al chip GPU.
Z: Señala el conector que une la tarjeta con la placa base. | tarjeta | pcie | El conector PCIe x16 va en el borde inferior.
Z: Señala las etapas de energía (VRM). | tarjeta | vrm | Los VRM suelen ir a un lado del chip, cerca del conector de energía.
Z: En el diagrama de la computadora, señala la RAM. | pc | ram | La RAM es la memoria de trabajo del sistema, junto a la CPU.
`
});
