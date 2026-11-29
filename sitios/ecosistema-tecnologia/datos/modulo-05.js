registrarModulo({
  id: 5, nivel: 2, quizMin: 25,
  titulo: "Electrónica mínima para entender un chip",
  desc: "Para entender cómo se diseña una GPU necesitas cinco ideas: voltaje y corriente, el transistor, las puertas lógicas, el circuito integrado y qué significan los «nanómetros». Aquí las aprendes desde cero, sin fórmulas difíciles.",
  objetivos: ["Explicar voltaje, corriente y potencia con analogías.", "Describir cómo funciona un transistor como interruptor.", "Construir operaciones sencillas con puertas lógicas y números binarios.", "Interpretar los nombres de los nodos de fabricación y la Ley de Moore."],
  actividad: { min: 40, titulo: "Densidad de transistores de 4 chips reales", herramienta: "densidad",
    texto: "Con la herramienta «Densidad de transistores», calcula la densidad (millones de transistores por mm²) de cuatro chips: TU102 (Turing), GA102 (Ampere), AD102 (Ada Lovelace) y GB202 (Blackwell). Ordénalos y responde: ¿cuánto aumentó la densidad entre 2018 y 2025? ¿Por qué GB202 tiene casi la misma densidad que AD102 a pesar de ser más nuevo?",
    pasos: ["Calcula las cuatro densidades.", "Calcula cuántas veces más denso es AD102 que TU102.", "Compara AD102 y GB202: ¿qué proceso usa cada uno?", "Escribe una conclusión sobre la relación entre nodo y densidad."],
    solucion: "TU102: 18,6 mil millones ÷ 754 mm² ≈ 24,7 MTr/mm². GA102: 28,3 ÷ 628 ≈ 45,1. AD102: 76,3 ÷ 608,5 ≈ 125,4. GB202: 92,2 ÷ 750 ≈ 122,9. AD102 es unas 5,1 veces más denso que TU102. GB202 casi no es más denso porque usa un proceso de la misma familia (TSMC 4N contra 4NP, ambos de clase 5 nm): el aumento de transistores vino de hacer el chip más grande, no de encogerlos. La densidad depende sobre todo del nodo." },
  lecciones: [
["5.1", "Voltaje, corriente y potencia en 35 minutos", 35, false, `
? Si tu GPU funciona con apenas 1 voltio, ¿cómo puede consumir más de 500 watts?
> Definir voltaje, corriente, resistencia y potencia con una analogía.
> Aplicar la fórmula potencia = voltaje × corriente.
> Explicar por qué una GPU necesita corrientes enormes.
## La analogía del agua
La electricidad es un flujo de **electrones** por un material conductor, como el cobre. Para entenderla, piensa en agua que corre por una tubería:
- El **voltaje** (V, se mide en voltios) es como la **presión** del agua: la «fuerza» que empuja a los electrones.
- La **corriente** (I, en amperes o amperios, A) es como el **caudal**: cuántos electrones pasan por segundo.
- La **resistencia** (R, en ohmios, Ω) es como lo **angosta** que es la tubería: cuánto se opone el material al paso.
Se relacionan con la **ley de Ohm**: V = I × R. Con más presión (voltaje) pasa más agua (corriente); con una tubería más angosta (más resistencia), pasa menos.
## La potencia
La **potencia** (P, en watts o vatios, W) es la cantidad de energía que se usa por segundo: **P = V × I**. Un foco de 10 W conectado a 127 V consume unos 0,08 A. Pero una GPU funciona al revés: su chip trabaja a un voltaje muy bajo (cerca de **1 V**) y consume mucha potencia. Si una GPU consume 500 W a 1 V, la corriente es 500 ÷ 1 = **500 amperes**: cientos de veces más que la que pasa por el cable de un electrodoméstico. Por eso la tarjeta necesita etapas de energía muy robustas (lección 9.2), pistas de cobre gruesas y muchos pines de alimentación en el chip.
## ¿Por qué voltajes tan bajos?
Los transistores modernos son diminutos y se dañan con voltajes altos. Además, la energía que gasta un chip al cambiar sus transistores crece con el **cuadrado** del voltaje: bajar de 1,2 a 1,0 V reduce esa parte del consumo en cerca de un 30 %. Por eso los diseñadores buscan el voltaje más bajo posible que mantenga al chip estable a la frecuencia deseada.
## La energía se convierte en calor
Casi toda la energía eléctrica que consume un chip termina como **calor**, porque los electrones chocan con los átomos del material (efecto Joule) y porque cargar y descargar millones de pequeñas «capacitancias» en cada ciclo disipa energía. Una GPU de 500 W genera tanto calor como cinco focos incandescentes antiguos de 100 W, pero concentrado en unos pocos centímetros cuadrados. Esa es la razón de los disipadores gigantes (Módulo 9).
## Energía frente a potencia
No confundas **potencia** (watts) con **energía** (watts × tiempo, por ejemplo kilowatt-hora, kWh). Una tarjeta de 300 W usada 4 horas al día consume 300 × 4 = 1.200 Wh = 1,2 kWh diarios, unos 36 kWh al mes. Eso es lo que pagas en el recibo de luz (herramienta «Fuente y costo eléctrico»).
! Potencia = voltaje × corriente | La potencia eléctrica (watts) es el producto del voltaje (voltios) por la corriente (amperes). Como las GPU trabajan cerca de 1 V, consumir 500 W significa conducir unos 500 A hacia el chip.
@ Los ingenieros fijan el «presupuesto de energía» de la «RTX Ejemplo» en 250 W. A cerca de 1 V, eso implica unos 250 A hacia el chip EX104: un dato que el equipo de la placa usará para diseñar las etapas de energía.
# El consumo de las GPU para juegos | La GeForce GTX 1080 (2016) tenía una potencia de tarjeta de 180 W; la RTX 3090 (2020), 350 W; la RTX 4090 (2022), 450 W; y la RTX 5090 (2025), 575 W. En nueve años, el consumo máximo de la tarjeta tope de gama de NVIDIA se multiplicó por más de tres. | Especificaciones oficiales de NVIDIA.
% Ejemplos de potencia | 2025 | Especificaciones de fabricantes; valores típicos
| Aparato | Potencia típica |
| Foco LED | 9–10 W |
| Laptop de oficina | 30–65 W |
| Consola PS5 jugando | unos 200 W |
| GeForce RTX 5090 | hasta 575 W |
| GPU B200 de centro de datos | hasta 1.000 W |
~ «Más voltaje siempre es más potencia útil.» En un chip, más voltaje permite más frecuencia, pero también mucho más calor y desgaste.
~ «Los watts de la tarjeta se miden en el recibo.» El recibo mide energía (kWh), es decir, watts por horas de uso.
~ «Una GPU con bajo voltaje consume poca corriente.» Al contrario: con voltaje bajo, la misma potencia necesita más corriente.
* Calcula la corriente que necesita una GPU de 360 W que funciona a 0,9 V. Luego calcula cuántos kWh consume al mes si se usa 3 horas al día a plena carga. | I = P ÷ V = 360 ÷ 0,9 = 400 A. Energía: 360 W × 3 h × 30 días = 32.400 Wh = 32,4 kWh al mes.
N: Una GPU consume 450 W a 1 V. ¿Cuántos amperes de corriente necesita? | 450 | 1 | A | I = P ÷ V = 450 ÷ 1 = 450 A.
Q: En la analogía del agua, ¿qué representa el voltaje? | El caudal | *La presión | El tamaño del tanque | La temperatura | El voltaje es la «presión» que empuja a los electrones.
Q: ¿Cuál es la fórmula de la potencia eléctrica? | P = V ÷ I | *P = V × I | P = I − V | P = V + R | Potencia = voltaje × corriente.
VF: Casi toda la energía eléctrica que consume un chip termina convertida en calor. | V | Por eso los chips necesitan refrigeración.
N: Una tarjeta de 200 W se usa 5 horas al día durante 30 días. ¿Cuántos kWh consume? | 30 | 1 | kWh | 200 × 5 × 30 = 30.000 Wh = 30 kWh.
= Voltaje es la presión; corriente, el caudal; resistencia, lo angosto del camino.
= Potencia = voltaje × corriente.
= Las GPU trabajan a cerca de 1 V, así que necesitan cientos de amperes.
= Casi toda la energía se convierte en calor.
= El recibo de luz mide energía (kWh), no potencia.
& voltaje, corriente, potencia, resistencia, ley de Ohm, watt, kWh, efecto Joule
`],
["5.2", "El transistor: un interruptor diminuto", 40, true, `
? ¿Qué tienen en común un apagador de luz y los 92 mil millones de piezas de una GPU moderna?
> Explicar qué es un transistor y cómo funciona como interruptor.
> Describir las partes de un MOSFET.
> Narrar brevemente la invención del transistor y su importancia.
## Un interruptor sin partes móviles
Un **transistor** es un dispositivo que controla el paso de corriente con una señal eléctrica: como un **interruptor** que se abre o se cierra sin que nadie lo toque. Si aplicas un voltaje en su terminal de control, deja pasar corriente (encendido, 1); si lo quitas, la bloquea (apagado, 0). Con miles de millones de estos interruptores conectados de forma inteligente se construye cualquier computadora.
## El MOSFET
El tipo de transistor que se usa en los chips es el **MOSFET** (transistor de efecto de campo de metal-óxido-semiconductor). Tiene tres partes principales:
- **Fuente** (*source*): por donde entran los electrones.
- **Drenador** (*drain*): por donde salen.
- **Compuerta** (*gate*): el «control», separada del silicio por una capa aislante muy delgada.
Cuando se aplica voltaje a la compuerta, se forma un **canal** conductor en el silicio entre fuente y drenador, y la corriente pasa. Sin voltaje, el canal desaparece.
[[transistor]]
## El silicio y el dopaje
El silicio puro conduce mal la electricidad: es un **semiconductor**. Si se le añaden cantidades diminutas de otros elementos (proceso llamado **dopaje**), cambia su comportamiento: con fósforo o arsénico sobran electrones (tipo **n**); con boro faltan electrones, o sea, sobran «huecos» (tipo **p**). Combinando zonas n y p se construyen los transistores. Hay MOSFET tipo n (NMOS) y tipo p (PMOS); los chips modernos usan parejas de ambos, una técnica llamada **CMOS**, porque así casi no gastan energía cuando no cambian de estado.
## Historia corta
- En **1947**, John Bardeen, Walter Brattain y William Shockley, en los Laboratorios Bell (EE. UU.), crearon el primer transistor. Recibieron el Premio Nobel de Física en 1956. Reemplazó a los tubos de vacío, grandes, frágiles y que consumían mucha energía.
- En **1959**, Mohamed Atalla y Dawon Kahng, también en Bell Labs, inventaron el MOSFET, el tipo que se podía fabricar en masa y miniaturizar.
- Desde entonces se han fabricado más transistores que cualquier otro objeto en la historia humana: billones de chips con miles de millones de transistores cada uno.
## Cada vez más pequeños
Un transistor moderno mide unas decenas de nanómetros (un nanómetro es la millonésima parte de un milímetro). Para comparar: un cabello humano mide unos 70.000–100.000 nm de grosor; un virus de la gripe, unos 100 nm. Como los transistores son tan pequeños, la capa aislante de la compuerta tiene apenas unos pocos átomos de espesor, y los ingenieros han tenido que inventar nuevas formas tridimensionales (FinFET, GAA) para que sigan funcionando (lección 11.6).
! Transistor | Interruptor electrónico sin partes móviles: un voltaje en la compuerta permite o bloquea el paso de corriente entre fuente y drenador. Los chips modernos tienen miles de millones de transistores MOSFET organizados en circuitos CMOS.
@ El chip EX104 de la «RTX Ejemplo» tendrá unos 45 mil millones de transistores. Si contaras uno por segundo sin parar, tardarías más de 1.400 años.
# El transistor de 1947 | El 16 de diciembre de 1947, Bardeen y Brattain, del grupo de Shockley en los Laboratorios Bell, demostraron el primer transistor de contacto puntual, hecho de germanio. Bell Labs lo anunció públicamente en junio de 1948. | Archivo histórico de Nokia Bell Labs; Premio Nobel de Física 1956.
% Transistores en chips de distintas épocas | 2025 | Documentación de Intel y NVIDIA
| Chip | Año | Transistores |
| Intel 4004 | 1971 | 2.300 |
| Intel Pentium | 1993 | 3,1 millones |
| GeForce 256 | 1999 | unos 23 millones |
| GA102 (RTX 3090) | 2020 | 28.300 millones |
| GB202 (RTX 5090) | 2025 | 92.200 millones |
~ «Los transistores son piezas que se sueldan una por una.» Se fabrican todos a la vez sobre la oblea, con litografía.
~ «Un transistor solo amplifica sonido.» También funciona como interruptor, que es su uso en los chips digitales.
~ «El silicio conduce muy bien la electricidad.» Es un semiconductor: su conducción se controla con dopaje y voltaje.
* Si un chip tiene 92.200 millones de transistores en 750 mm², ¿cuántos transistores hay en promedio en un milímetro cuadrado? ¿Y en la cabeza de un alfiler (unos 2 mm²)? | 92.200.000.000 ÷ 750 ≈ 123 millones por mm². En 2 mm²: unos 246 millones de transistores.
Q: ¿Cómo funciona un transistor en un chip digital? | Como un ventilador | *Como un interruptor controlado por voltaje | Como una batería | Como un cable | Encendido (1) o apagado (0) según la compuerta.
Z: Señala la compuerta del transistor. | transistor | compuerta | La compuerta controla el canal.
VF: El primer transistor se creó en los Laboratorios Bell en 1947. | V | Por Bardeen, Brattain y Shockley.
Q: ¿Qué es el dopaje? | Limpiar el silicio | *Añadir pequeñas cantidades de otros elementos para cambiar cómo conduce el silicio | Enfriar el chip | Pintar el chip | Así se crean zonas tipo n y tipo p.
Q: ¿Por qué se usa la técnica CMOS? | Porque es más barata de pintar | *Porque los pares NMOS y PMOS casi no gastan energía cuando no cambian de estado | Porque funciona sin silicio | Porque no necesita voltaje | CMOS reduce mucho el consumo en reposo.
= Un transistor es un interruptor controlado por voltaje.
= El MOSFET tiene fuente, drenador y compuerta.
= El silicio dopado (n y p) permite construir transistores.
= Se inventó en 1947; el MOSFET, en 1959.
= Hoy miden decenas de nanómetros y hay miles de millones por chip.
& transistor, MOSFET, compuerta, semiconductor, dopaje, CMOS, silicio, nanómetro
`],
["5.3", "De transistores a puertas lógicas y al sistema binario", 45, false, `
? ¿Cómo puede un montón de interruptores sumar dos números?
> Explicar el sistema binario y por qué lo usan las computadoras.
> Describir las puertas lógicas básicas (NOT, AND, OR, NAND).
> Mostrar cómo se suman números con puertas lógicas.
## Todo con unos y ceros
Un transistor tiene dos estados: conduce o no conduce. Por eso las computadoras usan el **sistema binario**, que solo tiene dos dígitos: **0 y 1**. Cada dígito es un **bit**; 8 bits forman un **byte**. Igual que en el sistema decimal cada posición vale 10 veces más que la anterior (unidades, decenas, centenas), en binario cada posición vale el **doble**: 1, 2, 4, 8, 16, 32…
Ejemplo: el número binario 1011 vale 8 + 0 + 2 + 1 = **11** en decimal. Con 8 bits se representan números del 0 al 255; con 32 bits, más de 4.000 millones de valores.
## Las puertas lógicas
Conectando pocos transistores se forman **puertas lógicas**, que reciben bits y entregan un bit según una regla:
- **NOT** (NO): invierte. Entra 1, sale 0; entra 0, sale 1. Se hace con 2 transistores en CMOS.
- **AND** (Y): sale 1 solo si **ambas** entradas son 1.
- **OR** (O): sale 1 si **al menos una** entrada es 1.
- **XOR** (O exclusiva): sale 1 si las entradas son **distintas**.
- **NAND** (NO-Y): lo contrario de AND. Se hace con 4 transistores y es «universal»: combinando solo puertas NAND se puede construir cualquier otra.
## Sumar con puertas
Para sumar dos bits A y B:
- El **resultado** es A XOR B (0+0=0, 0+1=1, 1+0=1, 1+1=0 y «me llevo» 1).
- El **acarreo** («me llevo») es A AND B.
Este circuito se llama **semisumador**. Encadenando sumadores completos (que también aceptan el acarreo anterior) se suman números de 32 o 64 bits. Con sumadores se construyen multiplicadores, y con ellos las **unidades de cálculo** de una GPU. Un núcleo CUDA es, en esencia, un circuito que hace una suma y una multiplicación de números de 32 bits en cada ciclo.
## Números con decimales: el punto flotante
Para representar números como 3,14 o 0,00001 se usa el formato de **punto flotante**: un bit de signo, un exponente (la «escala») y una mantisa (los dígitos significativos), parecido a la notación científica (3,14 × 10⁰). El estándar **IEEE 754** define formatos de 32 bits (FP32), 64 bits (FP64) y 16 bits (FP16). La IA usa formatos aún más pequeños, de 8 y 4 bits, para hacer más cálculos con menos energía (lección 8.4).
## Memoria y reloj
Además de calcular, los circuitos necesitan **recordar** bits. Con puertas conectadas en bucle se forman **biestables** (*flip-flops*), que guardan un bit mientras haya energía; con ellos se construyen los **registros**. Y todo el chip avanza al ritmo de un **reloj**: una señal que oscila miles de millones de veces por segundo (GHz). En cada «tic» los datos avanzan un paso por los circuitos.
! Bit, puerta lógica y punto flotante | Un bit es un 0 o un 1. Las puertas lógicas (NOT, AND, OR, XOR, NAND) combinan bits con reglas simples. Con ellas se construyen sumadores y multiplicadores; los números con decimales se representan en punto flotante (FP32, FP16, FP8…).
@ Cada uno de los núcleos del chip EX104 de la «RTX Ejemplo» contiene sumadores y multiplicadores de punto flotante hechos con decenas de miles de transistores, organizados en puertas lógicas.
# El estándar IEEE 754 | El Instituto de Ingenieros Eléctricos y Electrónicos (IEEE) publicó en 1985 el estándar IEEE 754 para la aritmética de punto flotante, impulsado en gran parte por el matemático William Kahan, que recibió el Premio Turing en 1989. Gracias a él, un cálculo da el mismo resultado en chips de distintas marcas. | IEEE 754-1985 y su revisión de 2008; ACM, Premio Turing 1989.
% Tablas de verdad de las puertas básicas | — | Definiciones estándar de la lógica digital
| A | B | AND | OR | XOR | NAND |
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 |
~ «Las computadoras entienden números decimales directamente.» Todo se representa en binario por dentro.
~ «Un bit y un byte son lo mismo.» Un byte son 8 bits.
~ «El punto flotante es exacto.» Tiene precisión limitada; por eso a veces 0,1 + 0,2 no da exactamente 0,3 en una computadora.
* Convierte a decimal los binarios 1101 y 10000000. Luego suma en binario 0110 + 0011 y comprueba en decimal. | 1101 = 8 + 4 + 0 + 1 = 13. 10000000 = 128. 0110 (6) + 0011 (3) = 1001 (9). Comprobación: 6 + 3 = 9.
N: ¿Cuánto vale en decimal el número binario 1011? | 11 | 0 | | 8 + 0 + 2 + 1 = 11.
Q: ¿Qué hace una puerta AND? | Invierte la entrada | *Da 1 solo si ambas entradas son 1 | Da 1 si alguna entrada es 1 | Siempre da 0 | AND es «y».
Q: ¿Qué puerta calcula el resultado de sumar dos bits (sin el acarreo)? | AND | OR | *XOR | NOT | 1 + 1 da 0 con acarreo; eso es XOR.
VF: Con solo puertas NAND se puede construir cualquier circuito lógico. | V | NAND es una puerta universal.
Q: ¿Cuántos bits tiene un byte? | 4 | *8 | 16 | 32 | Un byte son 8 bits.
= Las computadoras usan binario porque los transistores tienen dos estados.
= Las puertas lógicas combinan bits con reglas simples.
= Con XOR y AND se construye un sumador.
= El punto flotante representa números con decimales (FP32, FP16, FP8…).
= Los biestables guardan bits y el reloj marca el ritmo del chip.
& binario, bit, byte, puerta lógica, NAND, punto flotante, FP32, IEEE 754, reloj
`],
["5.4", "Circuito integrado, die y encapsulado", 40, false, `
? Cuando ves un chip negro en una placa, ¿estás viendo el silicio o algo más?
> Explicar qué es un circuito integrado y quiénes lo inventaron.
> Distinguir oblea, *die* y encapsulado.
> Describir cómo se conecta un chip moderno con la placa.
## Todo en una sola pieza
Antes de 1958, los circuitos se armaban uniendo transistores, resistencias y condensadores sueltos con cables. Era caro, lento y poco confiable. El **circuito integrado** (IC) resolvió eso: fabricar todos los componentes y sus conexiones **en una misma pieza de material semiconductor**.
Lo inventaron casi al mismo tiempo dos personas:
- **Jack Kilby**, de Texas Instruments, que en 1958 hizo el primer circuito integrado de germanio. Recibió el Premio Nobel de Física en 2000.
- **Robert Noyce**, de Fairchild Semiconductor, que en 1959 diseñó un circuito integrado de silicio con conexiones planas de metal, el método que permitió fabricarlos en masa. Noyce cofundó Intel en 1968.
## Oblea, die y chip
- La **oblea** es el disco de silicio (hoy de 300 mm) donde se fabrican a la vez decenas o cientos de circuitos.
- Cada circuito individual, una vez cortado de la oblea, se llama **die** (en español a veces «dado» o «pastilla»). El die de una RTX 5090 mide unos 750 mm², casi el tamaño de una estampilla grande.
- El die desnudo es frágil. Se monta en un **encapsulado** (*package*): una base que lo protege, reparte la energía y conecta sus miles de puntos de contacto con la placa.
Lo que ves en una tarjeta gráfica (un cuadro con una superficie brillante en el centro) es el encapsulado; la parte brillante suele ser la parte trasera del die, que toca el disipador.
## Cómo se conecta el die
En los chips modernos se usa la técnica **flip-chip**: el die se voltea boca abajo y se une al sustrato del encapsulado mediante miles de pequeñas esferas de soldadura (*bumps*). El **sustrato** es una placa de varias capas (de materiales como la resina ABF, fabricada sobre todo por la japonesa Ajinomoto) que reparte las conexiones a una red más grande de bolas (BGA) que se sueldan a la placa de la tarjeta. Un chip grande puede tener miles de conexiones; muchas son solo para llevar energía (recuerda los cientos de amperes de la lección 5.1).
## Chips de varias piezas
Cuando un chip es tan grande que sería muy caro o imposible fabricarlo de una sola pieza, se divide en varios dies unidos dentro del encapsulado: los **chiplets** (lección 12.5). AMD usa chiplets en sus Ryzen desde 2019; NVIDIA une dos dies en la B200 de Blackwell. En las GPU de centros de datos, además, las pilas de memoria **HBM** se colocan junto al die sobre una pieza de silicio llamada **interposer**.
## El chip también tiene memoria propia y relojes
Dentro del die no solo hay núcleos: hay memoria caché, controladores de memoria, interfaces (PCIe, NVLink, salidas de video), circuitos de reloj, sensores de temperatura y voltaje, y bloques de seguridad. El diseño de todo eso, ordenado en un plano físico, es el trabajo de los ingenieros que veremos en la lección 6.8.
! Die y encapsulado | El die es el pedazo de silicio con el circuito, cortado de la oblea. El encapsulado lo protege y conecta sus miles de contactos con la placa (por ejemplo, con flip-chip, sustrato y bolas BGA).
@ El die EX104 de la «RTX Ejemplo» medirá unos 380 mm². Después de fabricarse en Taiwán, se encapsulará en un sustrato con miles de bolas de soldadura y así llegará a la fábrica de la marca socia.
# Kilby y Noyce | En septiembre de 1958, Jack Kilby demostró en Texas Instruments un circuito integrado de germanio. En 1959, Robert Noyce, en Fairchild, patentó un circuito integrado de silicio con conexiones planas, basado en el proceso «planar» de Jean Hoerni. Kilby recibió el Nobel de Física en 2000; Noyce había muerto en 1990. | Archivo de Texas Instruments; Fundación Nobel (2000); Computer History Museum.
% Tamaño aproximado de algunos dies | 2025 | Especificaciones públicas de NVIDIA y Apple
| Chip | Tamaño del die |
| AD107 (RTX 4060) | unos 159 mm² |
| GB205 (RTX 5070) | unos 263 mm² |
| AD102 (RTX 4090) | 608,5 mm² |
| GB202 (RTX 5090) | unos 750 mm² |
| GH100 (H100) | 814 mm² |
~ «El chip negro que se ve en la placa es todo silicio.» Es el encapsulado; el silicio (die) está dentro o en el centro.
~ «Un chip más grande siempre es mejor.» Es más potente, pero más caro y con peor rendimiento de fabricación.
~ «El circuito integrado lo inventó una sola persona.» Kilby y Noyce lo desarrollaron casi al mismo tiempo.
* Si una oblea de 300 mm de diámetro tiene una superficie de unos 70.700 mm², ¿cuántos dies de 750 mm² cabrían como máximo si no hubiera desperdicio? ¿Y de 160 mm²? (Luego usa la herramienta «Chips por oblea» para ver el número real.) | 70.700 ÷ 750 ≈ 94 dies; 70.700 ÷ 160 ≈ 441 dies. En la realidad salen menos porque los bordes redondos desperdician espacio: unos 70 y unos 390 respectivamente.
Q: ¿Qué es un die? | El ventilador de la tarjeta | *El pedazo de silicio con el circuito, cortado de la oblea | La caja del producto | Un tipo de memoria | Después se monta en un encapsulado.
Q: ¿Quién cofundó Intel y diseñó el circuito integrado de silicio con conexiones planas? | Jack Kilby | *Robert Noyce | Jensen Huang | Morris Chang | Noyce lo hizo en Fairchild en 1959.
VF: En la técnica flip-chip el die se voltea y se une al sustrato con miles de pequeñas esferas de soldadura. | V | Son los *bumps*.
Q: ¿Para qué sirve el encapsulado? | Para pintar el chip | *Para proteger el die y conectar sus contactos con la placa | Para enfriar con agua | Para guardar datos | Reparte energía y señales.
Q: ¿Qué son los chiplets? | Chips para niños | *Varios dies pequeños unidos en un mismo encapsulado | Un tipo de memoria RAM | Etiquetas de precio | Permiten armar chips grandes con piezas más pequeñas.
= Un circuito integrado reúne todos los componentes en una sola pieza de semiconductor.
= Lo inventaron Kilby (1958) y Noyce (1959).
= Oblea → die → encapsulado → placa.
= Los chips modernos usan flip-chip, sustrato y bolas BGA.
= Los chips muy grandes se dividen en chiplets.
& circuito integrado, die, oblea, encapsulado, flip-chip, sustrato, chiplet, interposer
`],
["5.5", "Nanómetros y «nodos»: qué significa (y qué no) un chip de 3 nm", 45, true, `
? Si un chip es «de 3 nanómetros», ¿hay algo en él que mida exactamente 3 nanómetros?
> Explicar qué es un nodo de fabricación.
> Entender por qué los nombres de nodos ya no son medidas reales.
> Comparar nodos con métricas más útiles, como la densidad.
## ¿Qué es un nodo?
Un **nodo** (o proceso de fabricación) es una generación de tecnología para fabricar chips: un conjunto de reglas, materiales, máquinas y diseños de transistor. Cada nodo nuevo permite hacer transistores más pequeños o más eficientes. Los nodos se nombran con un número en nanómetros: 28 nm, 16 nm, 7 nm, 5 nm, 3 nm, 2 nm…
## Antes era una medida; hoy es una etiqueta
Hasta los años noventa, el nombre del nodo coincidía aproximadamente con una medida física del transistor, como la **longitud de la compuerta**. Pero desde finales de los noventa, y sobre todo con los transistores 3D (FinFET, desde 2011), los nombres se separaron de cualquier medida real. Hoy el nombre es una **etiqueta comercial** que indica «una generación más avanzada». En un chip de «3 nm» de TSMC, la distancia entre compuertas contiguas ronda los 45–50 nm y la separación mínima entre pistas de metal, unos 20–25 nm. Nada mide 3 nm.
Por eso comparar nombres entre empresas confunde: el «10 nm» de Intel tenía una densidad parecida al «7 nm» de TSMC. En 2021 Intel renombró sus nodos (su «10 nm mejorado» pasó a llamarse **Intel 7**) para que se pudieran comparar mejor con los de la competencia.
## Métricas más útiles
Para comparar de verdad, los ingenieros usan:
- **Densidad de transistores:** millones de transistores por milímetro cuadrado (MTr/mm²). Depende también del tipo de circuito: la lógica, la memoria SRAM y los circuitos analógicos se encogen distinto.
- **Paso de compuerta** (*contacted gate pitch*) y **paso de metal** (*metal pitch*): distancias reales entre estructuras.
- **Rendimiento y consumo:** cuánto más rápido o eficiente es un chip en el nodo nuevo frente al anterior, con el mismo diseño. Por ejemplo, TSMC anunció que su N3E ofrece, frente a N5, hasta un 18 % más de velocidad con el mismo consumo, o hasta un 34 % menos de consumo con la misma velocidad.
## Variantes de un mismo nodo
Cada fundición ofrece variantes: TSMC tiene **N5, N4, N4P**, y **4N** (una versión a la medida para NVIDIA, usada en Hopper y Ada) y **4NP** (Blackwell). Todas pertenecen a la familia «de 5 nm». Luego vienen **N3** (3 nm, usado por Apple desde 2023) y **N2** (2 nm, con transistores GAA, en producción desde finales de 2025).
## ¿Por qué NVIDIA no siempre usa el nodo más nuevo?
Un nodo recién estrenado es carísimo, tiene poca capacidad y más defectos, que afectan más a chips grandes. Apple suele usar primero los nodos nuevos porque sus chips de celular son pequeños y vende cientos de millones. NVIDIA, con chips enormes, suele esperar a que el nodo madure. Por eso la RTX 5090 (2025) usa un proceso de clase 5 nm, igual que la RTX 4090 (2022), en lugar de 3 nm.
! Nodo de fabricación | Generación de tecnología para fabricar chips, nombrada con un número en nanómetros que hoy es una etiqueta comercial y no una medida física. Para comparar nodos se usan la densidad de transistores, los pasos de compuerta y metal, y las mejoras de velocidad y consumo.
@ La «RTX Ejemplo» se fabricará en un proceso de clase 4 nm de TSMC, ya maduro: menos defectos y menor costo que 3 nm, aunque con algo menos de densidad. Es lo que haría NVIDIA con un chip de gama media.
# El cambio de nombres de Intel | En julio de 2021, Intel renombró sus procesos: el «10 nm Enhanced SuperFin» pasó a llamarse «Intel 7», y los siguientes, «Intel 4», «Intel 3», «Intel 20A» e «Intel 18A», para alinearlos con las densidades de la competencia. Intel reconoció que los nombres basados en nanómetros ya no correspondían a ninguna medida real. | Presentación «Intel Accelerated», 26 de julio de 2021.
% Nodos de TSMC | 2025 | TSMC, sitio de tecnología y presentaciones a inversionistas
| Nodo | Producción en volumen | Ejemplo de cliente |
| N7 | 2018 | AMD (Ryzen 3000), Apple A12 |
| N5 | 2020 | Apple A14 y M1 |
| 4N (para NVIDIA) | 2022 | H100, RTX 40 |
| N3 | 2022–2023 | Apple A17 Pro y M3 |
| N2 | finales de 2025 | Primeros clientes en 2026 |
~ «Un chip de 3 nm tiene transistores de 3 nm.» Ninguna parte mide exactamente eso; es una etiqueta.
~ «El nodo de 7 nm de una empresa es igual al de otra.» Las densidades varían mucho entre fabricantes.
~ «Siempre conviene el nodo más nuevo.» Es más caro y tiene más defectos; para chips grandes a veces conviene esperar.
* Usando la herramienta «Densidad de transistores», compara Apple M1 (TSMC N5) con AD102 (TSMC 4N). ¿Por qué el M1 tiene mayor densidad si ambos son de la familia de 5 nm? | M1: unos 134 MTr/mm²; AD102: unos 125 MTr/mm². La densidad depende del tipo de circuito y de cómo se diseña: un chip de celular optimizado para eficiencia y con mucha SRAM y lógica densa puede empaquetar más que una GPU que necesita circuitos más grandes para altas frecuencias y mucha potencia.
Q: ¿Qué es hoy el nombre de un nodo, como «3 nm»? | La medida exacta del transistor | *Una etiqueta comercial de una generación de fabricación | El tamaño del chip | La velocidad del chip | Ya no corresponde a una medida física.
Q: ¿Qué métrica es más útil para comparar nodos de distintas empresas? | El nombre del nodo | *La densidad de transistores | El color del chip | El precio de la caja | La densidad (MTr/mm²) es más comparable.
VF: La RTX 5090 usa un proceso de clase 5 nm, igual que la RTX 4090, en lugar de 3 nm. | V | TSMC 4NP frente a 4N.
Q: ¿Por qué Apple suele estrenar los nodos nuevos antes que NVIDIA? | Porque Apple tiene fábricas | *Porque sus chips son pequeños y vende enormes volúmenes, lo que tolera mejor los defectos iniciales | Porque NVIDIA no tiene dinero | Porque los nodos nuevos son más baratos | Los chips pequeños sufren menos por los defectos.
Q: ¿Cómo se llama ahora el antiguo «10 nm» mejorado de Intel? | Intel 3 | *Intel 7 | Intel 18A | Intel 20A | Intel lo renombró en 2021.
= Un nodo es una generación de tecnología de fabricación.
= Los nombres en nanómetros ya no son medidas reales.
= Para comparar se usan densidad, pasos de compuerta y metal, velocidad y consumo.
= Cada nodo tiene variantes (N4, 4N, 4NP…).
= NVIDIA suele esperar a nodos maduros para sus chips grandes.
& nodo, nanómetro, densidad de transistores, TSMC, FinFET, GAA, N3, N2
`],
["5.6", "Leyes de Moore y de Dennard: por qué cada avance cuesta más", 40, false, `
? Si los chips siguen mejorando, ¿por qué cada nueva tarjeta gráfica tope de gama cuesta más que la anterior?
> Explicar la Ley de Moore y su historia.
> Describir el escalado de Dennard y por qué terminó.
> Relacionar el fin de esas tendencias con el aumento de costos y la importancia de la arquitectura.
## La Ley de Moore
En 1965, **Gordon Moore**, entonces en Fairchild y después cofundador de Intel, publicó un artículo en la revista *Electronics* en el que observó que el número de componentes en un circuito integrado se duplicaba aproximadamente **cada año**, y predijo que seguiría así. En 1975 corrigió el ritmo a una duplicación **cada dos años**. No es una ley de la naturaleza, sino una **observación** y, con el tiempo, una **meta** que la industria se impuso: fabricantes de chips, de máquinas y de materiales coordinaron sus planes para cumplirla.
Durante unos 50 años se cumplió con bastante precisión. Gracias a eso, un celular actual es millones de veces más potente que las computadoras de los años setenta.
## El escalado de Dennard
En 1974, **Robert Dennard** (IBM, también inventor de la memoria DRAM) describió otra regla: al encoger los transistores, se podía bajar el voltaje en la misma proporción, de modo que la **potencia por unidad de área se mantenía constante**. Es decir: transistores más pequeños, más rápidos y que no calentaban más el chip. Fue la «comida gratis» de la industria: cada nodo traía chips más rápidos sin problemas de calor.
Hacia **2005–2006**, el escalado de Dennard se rompió. Los transistores eran tan pequeños que el voltaje ya no podía bajar más sin que se perdiera corriente por «fugas», y el calor empezó a crecer. Consecuencias:
- La frecuencia de las CPU dejó de subir: se quedó en torno a 3–5 GHz.
- Los fabricantes pasaron a poner **más núcleos** en lugar de núcleos más rápidos.
- El **paralelismo** (y por tanto las GPU) se volvió la forma principal de ganar rendimiento.
## Cada avance cuesta más
La Ley de Moore se ha frenado y, sobre todo, se ha encarecido:
- Una fábrica de punta cuesta hoy **20.000 millones de dólares o más**.
- Una máquina de litografía EUV cuesta unos 150–200 millones de dólares; la nueva High-NA, más de 350 millones (lección 11.5).
- Diseñar un chip complejo en 3 nm puede costar cientos de millones de dólares entre ingenieros, herramientas y máscaras.
- El costo por transistor, que bajaba en cada nodo, ha dejado de bajar tanto, e incluso en algunos casos ha subido.
Esto explica en parte por qué las GPU tope de gama son cada vez más caras y por qué NVIDIA busca mejoras por otras vías.
## Más allá de Moore
Si encoger transistores ya no basta, el rendimiento sale de:
- **Arquitectura:** unidades especializadas (Tensor Cores, RT Cores) que hacen una tarea mucho mejor que un núcleo general.
- **Formatos numéricos más pequeños:** pasar de FP32 a FP8 o FP4 multiplica los cálculos de IA por watt.
- **Empaquetado avanzado:** unir varios dies y memoria HBM (chiplets, CoWoS).
- **Software:** algoritmos como DLSS, que generan píxeles con IA en lugar de calcularlos todos.
- **Escala:** conectar miles de GPU como si fueran una sola (NVLink, redes).
Jensen Huang ha dicho que la «Ley de Moore está muerta» en el sentido de que ya no da mejoras gratuitas, y que la **computación acelerada** (CPU + GPU + software especializado) es el nuevo camino. Otros, como Intel, sostienen que la Ley de Moore sigue viva con nuevas técnicas. Ambos coinciden en que avanzar cuesta más.
! Ley de Moore y escalado de Dennard | Moore (1965, revisada en 1975): el número de transistores por chip se duplica cada dos años. Dennard (1974): al encogerlos, el consumo por área se mantenía. Dennard terminó hacia 2005; Moore se ha frenado y encarecido, así que el rendimiento sale cada vez más de la arquitectura, el software y el empaquetado.
@ El equipo de la «RTX Ejemplo» no puede esperar que el nodo nuevo duplique el rendimiento. Su plan: más Tensor Cores, DLSS mejorado y más caché, para dar un salto notable sin aumentar demasiado el tamaño del chip.
# El artículo de Moore | El 19 de abril de 1965, la revista Electronics publicó el artículo de Gordon Moore «Cramming more components onto integrated circuits», donde predijo que hacia 1975 un chip podría tener unos 65.000 componentes, duplicándose cada año. En 1975 ajustó la predicción a cada dos años. | Moore, Electronics, vol. 38, n.º 8 (1965); IEDM 1975.
% Una duplicación cada dos años (aproximada) | 2025 | Cálculo con datos de Intel y NVIDIA
| Año | Transistores en un chip destacado |
| 1971 | 2.300 (Intel 4004) |
| 1993 | 3,1 millones (Pentium) |
| 2006 | 681 millones (G80, GeForce 8800) |
| 2016 | 15.300 millones (GP100, Pascal) |
| 2025 | 92.200 millones (GB202); 208.000 millones en la B200 de dos chips |
~ «La Ley de Moore es una ley física.» Es una observación y una meta de la industria.
~ «Los chips siguen subiendo de frecuencia cada año.» La frecuencia se estancó hacia 2005 por el calor.
~ «Los avances ahora son gratis.» Cada nodo nuevo es más caro de desarrollar y fabricar.
^ ¿Murió la Ley de Moore? | Sí: ya no se duplican los transistores al mismo costo cada dos años (postura de NVIDIA). ; No: con transistores GAA, alimentación trasera y empaquetado 3D sigue avanzando (postura de Intel y TSMC). ; Depende de la definición: la densidad sigue subiendo, pero el costo por transistor ya no baja como antes.
* Si un chip tenía 2.300 transistores en 1971 y se duplicara cada dos años, ¿cuántos tendría en 2021 (25 duplicaciones)? Compáralo con los chips reales de ese año (decenas de miles de millones). | 2.300 × 2²⁵ = 2.300 × 33.554.432 ≈ 77.200 millones. Los chips grandes de 2020–2021 tenían entre 28.000 y 54.000 millones (GA102, A100): la Ley de Moore se cumplió de forma aproximada durante 50 años.
Q: ¿Qué observó Gordon Moore en 1965? | Que los chips se calientan | *Que el número de componentes en un chip se duplicaba a un ritmo regular | Que el silicio es un semiconductor | Que las GPU superarían a las CPU | En 1975 ajustó el ritmo a cada dos años.
Q: ¿Qué decía el escalado de Dennard? | Que los chips serían gratis | *Que al encoger transistores la potencia por área se mantenía constante | Que la frecuencia baja cada año | Que solo habría dos fabricantes | Se rompió hacia 2005.
VF: Cuando terminó el escalado de Dennard, la frecuencia de las CPU dejó de subir y la industria pasó a usar más núcleos. | V | Eso favoreció el paralelismo y las GPU.
Q: ¿Cuál de estas NO es una forma de ganar rendimiento «más allá de Moore»? | Unidades especializadas como Tensor Cores | Formatos numéricos más pequeños | Empaquetado avanzado | *Pintar el disipador de negro | Arquitectura, formatos, empaquetado, software y escala.
N: Si el número de transistores se duplica cada 2 años, ¿cuántas veces se multiplica en 10 años? | 32 | 0 | veces | 10 ÷ 2 = 5 duplicaciones; 2⁵ = 32.
= La Ley de Moore: duplicación de transistores cada dos años (observación y meta).
= El escalado de Dennard terminó hacia 2005: más núcleos, no más GHz.
= Cada nodo nuevo cuesta más: fábricas, máquinas y diseños carísimos.
= El rendimiento sale ahora de arquitectura, formatos numéricos, empaquetado, software y escala.
= Hay debate sobre si la Ley de Moore «murió».
& Ley de Moore, escalado de Dennard, Gordon Moore, frecuencia, computación acelerada, costo por transistor
`]
  ],
  extra: ``
});
