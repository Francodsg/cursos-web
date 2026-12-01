registrarModulo({
  id: 9, nivel: 2, quizMin: 25,
  titulo: "Consumo, energía y refrigeración",
  desc: "Una GPU convierte cientos de watts en calor en unos pocos centímetros cuadrados. Aquí aprendes qué significan TDP y TGP, cómo llega la energía al chip, qué fuente de poder necesitas, cómo se enfría una tarjeta (con aire o líquido) y cómo mejorar la eficiencia.",
  objetivos: ["Explicar de dónde sale el calor de un chip y qué son el TDP y el TGP.", "Describir las etapas de energía y las fuentes de poder.", "Comparar soluciones de refrigeración por aire y por líquido.", "Ajustar el consumo con undervolting y límites de potencia."],
  actividad: { min: 45, titulo: "Calculadora de fuente de poder y costo eléctrico", herramienta: "fuente",
    texto: "Con la herramienta «Fuente y costo eléctrico», calcula la fuente recomendada y el costo mensual de tres equipos: uno con una tarjeta de 145 W, otro de 250 W y otro de 575 W (con un procesador de 120 W y 75 W para el resto). Usa 4 horas de juego al día y la tarifa de tu país (en pesos mexicanos o euros).",
    pasos: ["Calcula la fuente recomendada para los tres equipos.", "Calcula el costo mensual y anual de cada uno.", "Repite con un 80 % de uso y con un 60 % (como si hicieras undervolting).", "Concluye: ¿cuánto ahorras al año al bajar el consumo un 20 %?"],
    solucion: "Con 30 % de margen: 145 W → 340 W totales → fuente de 450 W; 250 W → 445 W → 600 W; 575 W → 770 W → 1.050 W. Con 80 % de uso, 4 h al día y 3 MXN/kWh: 340 × 0,8 × 4 × 30 / 1.000 = 32,6 kWh → unos 98 MXN al mes; 445 W → 42,7 kWh → 128 MXN; 770 W → 73,9 kWh → 222 MXN. Bajar el consumo de 80 % a 60 % ahorra un 25 % del costo: en el equipo de 575 W, unos 55 MXN al mes (unos 670 MXN al año). En euros, con 0,25 €/kWh: 8,2 €, 10,7 € y 18,5 € al mes." },
  lecciones: [
["9.1", "TDP/TGP: de dónde sale el calor", 40, true, `
? Si tu tarjeta dice «575 W», ¿los consume siempre?
> Explicar de dónde sale el calor en un chip.
> Diferenciar TDP, TGP y consumo real.
> Relacionar voltaje, frecuencia y consumo.
## El calor viene de cambiar de estado
Un chip CMOS consume energía principalmente cuando sus transistores **cambian** de 0 a 1 o de 1 a 0: en cada cambio se carga o descarga una pequeña capacitancia y esa energía se convierte en calor. Es el **consumo dinámico**, que sigue aproximadamente la relación:
- **Potencia dinámica ∝ capacitancia × voltaje² × frecuencia × actividad**
Es decir: depende del número de transistores que cambian (actividad), de la frecuencia (cuántas veces por segundo) y, sobre todo, del **cuadrado del voltaje**. Además hay un **consumo estático** o de **fugas**: corriente que se escapa por los transistores aunque no cambien, mayor en los nodos pequeños y a altas temperaturas.
## TDP y TGP
- **TDP** (*Thermal Design Power*, potencia de diseño térmico): cuánto calor debe poder disipar el sistema de refrigeración en uso intenso sostenido. Se usa sobre todo en CPU.
- **TGP** (*Total Graphics Power*): término de NVIDIA para la **potencia total de la tarjeta**: chip, memoria, etapas de energía, ventiladores y demás. La RTX 5090 tiene un TGP de 575 W; la RTX 5070, 250 W.
- En laptops se habla de **TGP de la GPU móvil**, configurable por el fabricante (lección 16.3).
Estas cifras son **límites**, no el consumo constante: jugando a un juego ligero o con los FPS limitados, la tarjeta puede consumir mucho menos. Pero en cargas pesadas (4K con trazado de rayos, render, IA) llega al límite, y puede tener **picos transitorios** de milisegundos por encima de él, que la fuente de poder debe aguantar (lección 9.3).
## Voltaje y frecuencia van juntos
Para que un chip funcione a más frecuencia, necesita más voltaje (los transistores deben cambiar más rápido). Como el consumo crece con el cuadrado del voltaje y con la frecuencia, subir un 10 % la frecuencia puede costar un 20–30 % más de consumo. Por eso las tarjetas tope de gama trabajan cerca de su límite y las versiones de laptop, con mucha menos energía, rinden menos (y son más eficientes). La relación entre voltaje y frecuencia se llama **curva V/F** y la GPU la recorre automáticamente con **GPU Boost**.
## El calor tiene que salir
Si el calor no se saca, la temperatura sube. Los chips de NVIDIA tienen límites de temperatura (alrededor de 83–90 °C según el modelo) y, si los alcanzan, bajan la frecuencia para protegerse (*thermal throttling*). Además, el calor aumenta las fugas y acorta la vida de los componentes. Por eso la refrigeración es parte central del diseño de la tarjeta.
! TGP (Total Graphics Power) | Potencia máxima que la tarjeta completa puede consumir según su configuración (chip, memoria, etapas de energía, ventiladores). No es el consumo constante: varía con la carga. El consumo crece con la frecuencia y con el cuadrado del voltaje.
@ La «RTX Ejemplo» tiene un TGP de 250 W. Jugando a 1440p con los FPS limitados a 144, consumirá unos 180 W; en un render pesado, llegará a los 250 W.
# El aumento del TGP | El TGP de la tarjeta tope de gama de NVIDIA pasó de 250 W en la GTX 1080 Ti (2017) a 350 W en la RTX 3090 (2020), 450 W en la RTX 4090 (2022) y 575 W en la RTX 5090 (2025). En centros de datos, la B200 llega a unos 1.000 W y la B300 a unos 1.400 W por GPU. | Especificaciones de NVIDIA (2017–2025).
% TGP de tarjetas GeForce RTX 50 | 2025 | Especificaciones de NVIDIA
| Tarjeta | TGP |
| RTX 5060 | 145 W |
| RTX 5060 Ti | 180 W |
| RTX 5070 | 250 W |
| RTX 5070 Ti | 300 W |
| RTX 5080 | 360 W |
| RTX 5090 | 575 W |
~ «La tarjeta consume siempre su TGP.» Es un límite; el consumo real depende de la carga.
~ «Subir la frecuencia cuesta lo mismo en consumo.» El consumo crece más rápido que la frecuencia porque también sube el voltaje.
~ «Una temperatura de 80 °C significa que la tarjeta está dañada.» Es normal en muchas tarjetas bajo carga, dentro de sus límites.
* Si el consumo dinámico es proporcional a V² × f, calcula cuánto cambia al pasar de 1,0 V y 2,5 GHz a 1,1 V y 2,75 GHz (ambos un 10 % más). | Proporción: (1,1² × 2,75) ÷ (1,0² × 2,5) = (1,21 × 2,75) ÷ 2,5 = 3,3275 ÷ 2,5 ≈ 1,33. El consumo sube un 33 % para ganar un 10 % de frecuencia.
Q: ¿De qué depende más el consumo dinámico de un chip? | Del color del chip | *Del cuadrado del voltaje, la frecuencia y la actividad | Del tamaño de la caja | De la marca del monitor | P ∝ C × V² × f × actividad.
Q: ¿Qué es el TGP? | La temperatura máxima | *La potencia total de la tarjeta según su configuración | La velocidad de la memoria | El número de núcleos | Total Graphics Power.
VF: Una tarjeta con un TGP de 575 W consume siempre 575 W mientras está encendida. | F | Es un límite; con cargas ligeras consume mucho menos.
Q: ¿Qué hace la GPU si llega a su límite de temperatura? | Se apaga para siempre | *Baja la frecuencia para protegerse (thermal throttling) | Sube el voltaje | Se pone en modo 4K | Es una protección automática.
N: Si un chip sube un 10 % su voltaje y un 10 % su frecuencia, ¿cuánto aumenta aproximadamente su consumo dinámico? (en %, redondea a entero) | 33 | 5 | % | 1,1² × 1,1 = 1,331 → unos 33 % más.
= El calor viene de los transistores al cambiar de estado y de las fugas.
= El consumo dinámico crece con el voltaje al cuadrado y con la frecuencia.
= TGP es la potencia máxima de la tarjeta, no su consumo constante.
= Más frecuencia exige más voltaje y mucho más consumo.
= Si el calor no sale, la GPU baja la frecuencia.
& TDP, TGP, consumo dinámico, fugas, curva V/F, GPU Boost, thermal throttling
`],
["9.2", "Etapas de energía (VRM) en la tarjeta", 40, false, `
? ¿Cómo se convierten los 12 voltios que llegan de la fuente en el 1 voltio con cientos de amperes que necesita el chip?
> Explicar qué es un regulador de voltaje (VRM) y por qué hacen falta varias fases.
> Identificar sus componentes en una tarjeta.
> Relacionar la calidad del VRM con la estabilidad y el overclocking.
## De 12 V a 1 V
La fuente de poder entrega **12 voltios** a la tarjeta (por la ranura PCIe y los conectores). El chip GPU necesita alrededor de **1 V** y una corriente enorme (lección 5.1). La memoria necesita otros voltajes. La conversión la hacen los **módulos reguladores de voltaje** (VRM), que usan un circuito llamado **convertidor reductor** (*buck converter*): un transistor de potencia se enciende y apaga cientos de miles de veces por segundo y, junto con una **bobina** (inductor) y **condensadores**, «recorta» los 12 V a un voltaje menor y suaviza el resultado.
## Muchas fases
Un solo convertidor no puede entregar 500 amperes. Por eso se usan **varias fases** en paralelo: cada una aporta, por ejemplo, 50 o 70 A, y se activan de forma escalonada para que la corriente total sea más estable. Una tarjeta de gama alta puede tener de 16 a más de 20 fases para el chip, más algunas para la memoria. Más fases significan menos carga y menos calor en cada una, y un voltaje más limpio.
## Las piezas
En una placa se reconocen:
- **Etapas de potencia** (*power stages* o DrMOS): pequeños chips que integran los transistores de conmutación y su control.
- **Bobinas**: los cuadritos metálicos, a menudo marcados con números como «R22».
- **Condensadores**: cilíndricos o planos, filtran el voltaje. Cerca del chip se colocan condensadores especiales (MLCC o POSCAP) para responder a cambios rapidísimos de consumo.
- **Controlador PWM**: el chip que decide cuándo enciende cada fase y ajusta el voltaje según lo que pide la GPU.
Los fabricantes de estos componentes incluyen empresas como Monolithic Power Systems (MPS), Infineon, onsemi, Alpha & Omega Semiconductor, Vishay y Texas Instruments.
## Eficiencia y calor
Ningún convertidor es perfecto: los buenos VRM tienen una eficiencia de alrededor del **90 %**. Eso significa que, en una tarjeta de 500 W, unos 40–50 W se pierden como calor en el propio VRM. Por eso las etapas de energía tienen almohadillas térmicas que las unen al disipador.
## Diseño de referencia y diseños personalizados
NVIDIA define un **diseño de referencia** con un número de fases y componentes. Las marcas socias pueden reforzarlo en sus modelos de gama alta (más fases, mejores componentes) para permitir más overclocking y diferenciarse, o simplificarlo en modelos económicos. Para un uso normal, un VRM de referencia es suficiente; para overclocking extremo, un VRM robusto marca la diferencia (lección 15.1).
! VRM (módulo regulador de voltaje) | Conjunto de convertidores reductores en paralelo (fases) que transforma los 12 V de la fuente en el voltaje bajo y la corriente enorme que necesita el chip. Usa etapas de potencia, bobinas, condensadores y un controlador; su eficiencia ronda el 90 %.
@ La placa de la «RTX Ejemplo» tiene 10 fases para el chip EX104 (unos 25 A cada una a plena carga) y 3 para la memoria. La marca socia de gama alta subirá a 14 fases en su versión «OC».
# Los condensadores de la RTX 3080 | En septiembre de 2020, algunos usuarios de RTX 3080 reportaron cierres a frecuencias muy altas. Se discutió el tipo de condensadores detrás del chip (POSCAP frente a MLCC). NVIDIA indicó que los ajustes en el controlador resolvían el problema y que la elección de condensadores no era, por sí sola, la causa. El caso mostró lo sensible que es la entrega de energía a frecuencias extremas. | Comunicados de NVIDIA y de marcas socias (septiembre–octubre de 2020).
% Corriente por fase según el número de fases | Cálculo propio | Supuesto: chip de 400 W a 1 V (400 A)
| Fases | Corriente por fase |
| 8 | 50 A |
| 12 | 33 A |
| 16 | 25 A |
| 20 | 20 A |
~ «Más fases siempre significa más FPS.» Solo mejora la estabilidad y el margen de overclocking.
~ «El VRM no se calienta.» Pierde alrededor de un 10 % como calor y necesita enfriamiento.
~ «Las bobinas que zumban indican una tarjeta defectuosa.» El «zumbido de bobina» es común con FPS muy altos y no suele dañar la tarjeta.
* Una GPU de 300 W funciona a 1 V. ¿Cuánta corriente necesita? Si el VRM tiene 12 fases, ¿cuánta lleva cada una? Si la eficiencia es del 90 %, ¿cuánta potencia debe entregar la fuente al VRM? | Corriente: 300 ÷ 1 = 300 A. Por fase: 300 ÷ 12 = 25 A. Entrada al VRM: 300 ÷ 0,9 ≈ 333 W (unos 33 W se pierden como calor).
Q: ¿Qué hace el VRM de la tarjeta? | Guarda texturas | *Convierte los 12 V de la fuente en el voltaje bajo que necesita el chip | Envía la imagen al monitor | Mide la temperatura del cuarto | Usa convertidores reductores.
Q: ¿Por qué el VRM usa varias fases? | Para que se vea bonito | *Porque una sola no puede entregar cientos de amperes y varias reparten la carga y el calor | Porque lo exige el monitor | Para usar menos cobre | Cada fase aporta una parte de la corriente.
VF: Un VRM típico tiene una eficiencia de alrededor del 90 %. | V | El resto se pierde como calor.
N: Una GPU necesita 360 A y el VRM tiene 12 fases. ¿Cuántos amperes lleva cada fase? | 30 | 1 | A | 360 ÷ 12 = 30 A.
Q: ¿Qué componente del VRM decide cuándo se enciende cada fase? | La bobina | *El controlador PWM | El ventilador | El conector HDMI | Ajusta el voltaje según lo que pide la GPU.
= El VRM convierte 12 V en cerca de 1 V con convertidores reductores.
= Usa varias fases en paralelo para entregar cientos de amperes.
= Sus piezas: etapas de potencia, bobinas, condensadores y controlador PWM.
= Su eficiencia ronda el 90 %; el resto es calor.
= Las marcas socias refuerzan el VRM en modelos de gama alta.
& VRM, convertidor reductor, fase, etapa de potencia, bobina, condensador, PWM, zumbido de bobina
`],
["9.3", "Fuentes de poder y conectores (8 pines, 12V-2x6)", 40, true, `
? ¿Qué fuente de poder necesitas para una tarjeta gráfica nueva, y qué pasa si eliges mal?
> Calcular la potencia de fuente recomendada para un equipo.
> Explicar las certificaciones 80 PLUS y el estándar ATX 3.
> Conectar correctamente los cables de energía de una tarjeta.
## La fuente de poder
La **fuente de poder** (PSU) convierte la corriente alterna del enchufe (120/127 V o 220/230 V) en corriente continua de 12 V, 5 V y 3,3 V para la computadora. Casi toda la energía de la tarjeta gráfica sale de la línea de **12 V**. Una fuente insuficiente o de mala calidad puede provocar **reinicios o apagones** bajo carga, y en casos graves dañar componentes.
## ¿Cuántos watts?
La regla práctica es sumar el consumo máximo de las piezas y añadir un **margen** (del 20 al 40 %):
- Tarjeta gráfica (su TGP) + procesador (su potencia máxima) + resto (placa, RAM, discos, ventiladores: unos 50–100 W).
- Multiplicar por 1,3 y redondear a un tamaño comercial.
Ejemplo: RTX 5070 (250 W) + CPU de 120 W + 75 W = 445 W × 1,3 ≈ 580 W → fuente de **600–650 W**. NVIDIA recomienda, por ejemplo, 650 W para la RTX 5070 y **1.000 W** para la RTX 5090. Calcúlalo con la herramienta «Fuente y costo eléctrico».
El margen existe por tres razones: los **picos transitorios** de las GPU (pueden duplicar por milisegundos el consumo promedio), la **eficiencia** (las fuentes son más eficientes cerca del 50 % de su carga) y el **envejecimiento** de la fuente.
## Calidad: 80 PLUS y ATX 3
- La certificación **80 PLUS** (Bronce, Plata, Oro, Platino, Titanio) indica la **eficiencia**: una fuente 80 PLUS Gold desperdicia menos energía como calor que una Bronze. Hay otras certificaciones, como Cybenetics.
- El estándar **ATX 3.0** (2022) y **3.1** (2023) de Intel exige que la fuente soporte picos de la GPU de hasta 2 o 3 veces su potencia nominal por instantes, e incluye el conector **12V-2x6** nativo.
## Los conectores
- **Ranura PCIe:** hasta 75 W.
- **6 pines:** 75 W. **8 pines:** 150 W. Una tarjeta de 300 W con dos conectores de 8 pines: 75 + 150 + 150 = 375 W disponibles.
- **12VHPWR / 12V-2x6:** un solo conector de 16 pines (12 de energía + 4 de señal) que entrega hasta **600 W**. Lo usan las RTX 40 y 50 de NVIDIA. Los 4 pines de señal le indican a la tarjeta cuánta potencia puede pedir según el cable.
## Conectar bien
- Inserta el conector **hasta el fondo**, hasta escuchar el clic, y sin doblar el cable justo a la salida (deja unos 3–4 cm rectos). Un conector mal insertado puede calentarse y derretirse (lección 1.6).
- Usa los cables de la fuente o el adaptador incluido con la tarjeta; evita extensiones baratas.
- Si usas conectores de 8 pines, preferible un cable **por conector** en lugar de uno con dos salidas en cadena, sobre todo en tarjetas de alto consumo.
! Fuente recomendada | Potencia de la fuente ≈ (TGP de la tarjeta + procesador + resto) × 1,3, redondeada a un tamaño comercial. Debe ser de buena calidad (80 PLUS Gold o mejor, ATX 3.x para GPU modernas) y tener los conectores que pide la tarjeta.
@ Para la «RTX Ejemplo» (250 W), el manual recomienda una fuente de 650 W con un conector 12V-2x6 o, con el adaptador incluido, dos conectores de 8 pines.
# El estándar ATX 3.0 | Intel publicó la especificación ATX 3.0 en 2022, que exige a las fuentes tolerar picos de energía de las tarjetas gráficas de hasta el 200 % de su potencia nominal durante 100 microsegundos, e incorporó el conector 12VHPWR. La versión ATX 3.1 adoptó el conector revisado 12V-2x6. | Intel, ATX Version 3 Multi Rail Desktop Platform Power Supply Design Guide (2022–2023).
% Potencia de fuente recomendada por NVIDIA | 2025 | Especificaciones oficiales de las GeForce RTX 50
| Tarjeta | TGP | Fuente recomendada |
| RTX 5060 | 145 W | 550 W |
| RTX 5070 | 250 W | 650 W |
| RTX 5070 Ti | 300 W | 750 W |
| RTX 5080 | 360 W | 850 W |
| RTX 5090 | 575 W | 1.000 W |
~ «Cualquier fuente con suficientes watts sirve.» La calidad importa: una fuente barata puede no entregar lo que dice ni soportar picos.
~ «Una fuente más grande consume más electricidad.» Consume según lo que pide el equipo; una fuente grande no gasta más por sí sola.
~ «El conector 12V-2x6 es peligroso.» Es seguro si se inserta completo y no se dobla el cable en la salida.
* Calcula la fuente recomendada para: RTX 5080 (360 W) + procesador de 170 W + 90 W de resto, con 30 % de margen. ¿Coincide con la recomendación de NVIDIA? | 360 + 170 + 90 = 620 W × 1,3 = 806 W → fuente de 850 W. Coincide con la recomendación de NVIDIA (850 W).
N: Una tarjeta tiene dos conectores de 8 pines. ¿Cuántos watts puede recibir en total contando la ranura PCIe? | 375 | 0 | W | 75 + 150 + 150 = 375 W.
Q: ¿Qué indica la certificación 80 PLUS de una fuente? | Su tamaño | *Su eficiencia energética | Su color | Su marca | Bronce, Plata, Oro, Platino y Titanio.
VF: Los picos transitorios de una GPU pueden superar por instantes su consumo promedio. | V | Por eso se recomienda un margen y fuentes ATX 3.
Q: ¿Cuánta potencia puede entregar un conector 12V-2x6? | 75 W | 150 W | 300 W | *600 W | Es el conector de 16 pines de las RTX 40 y 50.
N: Calcula la fuente recomendada (en W, antes de redondear) para un equipo con GPU de 250 W, CPU de 120 W y 75 W de resto, con 30 % de margen. | 578,5 | 1 | W | (250 + 120 + 75) × 1,3 = 578,5 W → fuente de 600–650 W.
= La fuente convierte la corriente del enchufe en 12 V para la GPU.
= Recomendada ≈ (GPU + CPU + resto) × 1,3.
= Importan la calidad (80 PLUS, ATX 3) y los picos transitorios.
= Conectores: 6 pines (75 W), 8 pines (150 W), 12V-2x6 (600 W).
= Inserta los conectores hasta el fondo y no dobles el cable en la salida.
& fuente de poder, PSU, 80 PLUS, ATX 3.0, 12V-2x6, conector de 8 pines, pico transitorio
`],
["9.4", "Disipadores, heatpipes, cámara de vapor y ventiladores", 40, false, `
? ¿Cómo se saca el calor de 500 watts de un chip del tamaño de una estampilla?
> Describir el camino del calor desde el chip hasta el aire.
> Explicar cómo funcionan la pasta térmica, los tubos de calor y la cámara de vapor.
> Comparar diseños de refrigeración por aire.
## El camino del calor
El calor debe recorrer una cadena: **chip → material de interfaz térmica → base metálica → tubos de calor o cámara de vapor → aletas → aire → fuera del gabinete**. Cada eslabón tiene una resistencia al paso del calor; el diseño busca que todas sean lo más bajas posible.
## Materiales de interfaz
Las superficies del chip y del disipador parecen lisas, pero tienen irregularidades microscópicas con aire atrapado, que aísla. La **pasta térmica** rellena esos huecos. Algunas tarjetas usan **almohadillas de cambio de fase** (se derriten un poco con el calor) o incluso **metal líquido**, mucho más conductor; la RTX 5090 Founders Edition usa metal líquido. Las memorias y el VRM suelen usar **almohadillas térmicas**.
## Tubos de calor (heatpipes)
Un **tubo de calor** es un tubo de cobre sellado, con un poco de líquido (normalmente agua) a baja presión y una estructura interior porosa. En el extremo caliente, el líquido se **evapora** absorbiendo mucho calor; el vapor viaja al extremo frío, se **condensa** y suelta el calor en las aletas; el líquido regresa por capilaridad. Así se mueve calor muchísimo mejor que con cobre macizo.
## Cámara de vapor
Una **cámara de vapor** funciona igual, pero es plana y ancha: una «caja» de cobre que se pone directamente sobre el chip y reparte el calor por toda su superficie. Se usa en tarjetas de gama alta y en las GPU de centros de datos enfriadas por aire.
## Aletas y ventiladores
El calor pasa a un bloque de **aletas** delgadas (de aluminio o cobre) con mucha superficie. Los **ventiladores** empujan aire entre ellas. Más superficie y más flujo de aire = más calor removido. Diseños comunes:
- **Ventiladores axiales** (2 o 3): el aire entra de frente y sale por los lados, quedándose en el gabinete. Son los más comunes en tarjetas de marcas socias.
- **Diseño de flujo pasante** (*flow-through*): el PCB es corto y una parte del aire atraviesa la tarjeta por completo. La RTX 5090 Founders Edition usa un diseño de **doble flujo pasante** que le permite ocupar solo dos ranuras.
- **Turbina** (*blower*): un solo ventilador que expulsa el aire por la parte trasera del gabinete. Más ruidoso, pero útil en servidores o equipos con varias tarjetas.
## Ruido, tamaño y el gabinete
Un disipador grande enfría con ventiladores más lentos y silenciosos. Por eso las tarjetas de gama alta miden más de 30 cm y ocupan 3 o 4 ranuras. Muchas tarjetas detienen sus ventiladores cuando la temperatura es baja (modo **0 dB**). Y la tarjeta necesita un **gabinete con buena ventilación**: sin entrada de aire fresco y salida del caliente, cualquier disipador rinde peor.
! Tubo de calor y cámara de vapor | Dispositivos sellados con un líquido que se evapora en la zona caliente y se condensa en la fría, transportando calor mucho mejor que el metal macizo. El tubo es alargado; la cámara de vapor es plana y se coloca sobre el chip.
@ El disipador de la «RTX Ejemplo» usa una cámara de vapor, 5 tubos de calor y dos ventiladores de 95 mm. Mide 285 mm de largo y ocupa 2,5 ranuras: cabe en casi cualquier gabinete mediano.
# La RTX 5090 Founders Edition | NVIDIA presentó en enero de 2025 la RTX 5090 Founders Edition con un diseño de dos ranuras, pese a sus 575 W, gracias a un PCB central compacto, un diseño de doble flujo pasante, una cámara de vapor de 3D y metal líquido como interfaz térmica entre el chip y el disipador. | Presentación de NVIDIA en CES 2025 y documentación de la Founders Edition.
% Diseños de refrigeración por aire | 2025 | Comparación general basada en diseños comerciales
| Diseño | Ventaja | Desventaja |
| 2–3 ventiladores axiales | Silencioso y eficaz | Calienta el interior del gabinete |
| Flujo pasante | Compacto y eficaz | Más complejo de diseñar |
| Turbina (blower) | Expulsa el aire fuera del gabinete | Ruidoso |
~ «Más pasta térmica enfría mejor.» Basta una capa fina; el exceso no ayuda.
~ «Los tubos de calor tienen ventiladores dentro.» Mueven calor por evaporación y condensación, sin partes móviles.
~ «El gabinete no importa si la tarjeta tiene buen disipador.» Sin flujo de aire, la tarjeta se calienta más.
* Mide el espacio disponible en tu gabinete (o búscalo en el manual) y compáralo con el largo y el número de ranuras de dos tarjetas que te interesen. ¿Caben? | Respuesta según tu equipo. Ejemplo: un gabinete que admite tarjetas de hasta 330 mm acepta una tarjeta de 304 mm, pero no una de 357 mm. Revisa también el ancho en ranuras y la altura del conector de energía.
O: Ordena el camino del calor desde el chip hasta el aire. | Chip ; Pasta térmica ; Base o cámara de vapor ; Tubos de calor ; Aletas ; Aire impulsado por los ventiladores | Cada eslabón debe conducir bien el calor.
Q: ¿Cómo funciona un tubo de calor? | Con un ventilador interior | *Un líquido se evapora en la zona caliente y se condensa en la fría | Con hielo | Con una bomba eléctrica | Evaporación y condensación sin partes móviles.
VF: La pasta térmica sirve para rellenar huecos microscópicos con aire entre el chip y el disipador. | V | El aire atrapado aísla.
Q: ¿Qué tiene de especial el diseño de la RTX 5090 Founders Edition? | Usa agua | *Un diseño de doble flujo pasante que permite ocupar solo dos ranuras | No tiene ventiladores | Es de madera | Además usa metal líquido.
Q: ¿Qué ventaja tiene un disipador de turbina (blower)? | Es más silencioso | *Expulsa el aire caliente fuera del gabinete | Es más barato de hacer | Enfría sin electricidad | Útil en servidores o con varias tarjetas.
= El calor viaja del chip al aire por una cadena de materiales.
= La pasta térmica o el metal líquido eliminan el aire entre chip y disipador.
= Tubos de calor y cámaras de vapor mueven calor por evaporación y condensación.
= Aletas y ventiladores pasan el calor al aire; hay diseños axiales, de flujo pasante y de turbina.
= Un buen gabinete con flujo de aire es parte de la refrigeración.
& disipador, heatpipe, cámara de vapor, pasta térmica, metal líquido, flujo pasante, ventilador
`],
["9.5", "Refrigeración líquida y en centros de datos", 40, false, `
? ¿Por qué los nuevos centros de datos de IA se enfrían con líquido, como un auto?
> Describir la refrigeración líquida en PC (AIO y circuitos personalizados).
> Explicar por qué los centros de datos de IA pasaron al enfriamiento líquido.
> Conocer conceptos como PUE, refrigeración directa al chip e inmersión.
## El agua saca más calor
El agua puede absorber unas **cuatro veces más calor** que el mismo peso de aire y lo transporta mucho mejor. Un **sistema de refrigeración líquida** pone un **bloque de agua** sobre el chip; una **bomba** hace circular el líquido hasta un **radiador**, donde ventiladores lo enfrían, y el líquido regresa.
## En la PC
- **AIO** (*all-in-one*): sistemas cerrados y listos para instalar. Algunas tarjetas de marcas socias vienen con un AIO de fábrica (por ejemplo, modelos «Liquid» o «Waterforce»).
- **Circuitos personalizados**: el usuario monta bloques, tubos, depósito y radiadores. Permiten enfriar CPU y GPU en silencio, pero son caros, laboriosos y con riesgo de fugas.
Para la mayoría de los usuarios, un buen disipador de aire basta. El líquido tiene sentido para silencio extremo, gabinetes pequeños con radiador o overclocking.
## En los centros de datos: un problema de densidad
Un rack de servidores tradicional consumía unos 5–15 kW. Un rack de IA moderno con GPU Blackwell, como el **GB200 NVL72**, consume unos **120–132 kW**: tanto como decenas de casas juntas, en el espacio de un refrigerador. El aire no puede sacar tanto calor de un volumen tan pequeño. Por eso estos racks usan **refrigeración líquida directa al chip** (*direct-to-chip*): placas frías por las que circula líquido, montadas sobre cada GPU y CPU, conectadas a unidades que intercambian el calor con el sistema de agua del edificio.
Otras técnicas:
- **Puertas traseras con intercambiador**: radiadores en la parte trasera del rack.
- **Inmersión**: sumergir los servidores en un líquido dieléctrico (que no conduce electricidad). Muy eficaz, pero menos común.
## Eficiencia del centro de datos
La métrica **PUE** (*Power Usage Effectiveness*) compara la energía total del edificio con la que usan los equipos de cómputo. Un PUE de 1,5 significa que por cada watt de cómputo se gasta medio watt extra en refrigeración y otros servicios; los mejores centros de datos están cerca de **1,1**. El enfriamiento líquido ayuda a bajar el PUE y permite reutilizar el calor (por ejemplo, para calefacción de edificios en países fríos).
## El agua como recurso
Muchos centros de datos usan **torres de enfriamiento** que evaporan agua. En zonas con sequía, esto genera debate con las comunidades locales. Por eso se diseñan sistemas de circuito cerrado que consumen poca agua, a cambio de más electricidad. La energía y el agua son hoy límites reales del crecimiento de la IA (lección 26.3).
! Refrigeración líquida directa al chip | Sistema en el que un líquido circula por placas frías montadas sobre cada GPU y CPU y lleva el calor a intercambiadores. Es necesario en racks de IA de más de 100 kW, donde el aire ya no alcanza.
@ La «RTX Ejemplo» se enfría con aire. Pero sus «hermanas» de centro de datos viven en racks enfriados por líquido, donde cada GPU tiene su propia placa fría y tuberías de colores.
# Racks de 120 kW | NVIDIA indicó al presentar el GB200 NVL72 que el sistema está diseñado para refrigeración líquida, y diversos fabricantes de servidores y operadores de centros de datos han reportado consumos por rack del orden de 120–132 kW, frente a los 10–20 kW típicos de racks tradicionales. | Documentación de NVIDIA GB200 NVL72 (2024) y comunicados de fabricantes de servidores (Supermicro, Dell, HPE).
% Consumo aproximado por rack | 2025 | Estimaciones de la industria (Uptime Institute y fabricantes)
| Tipo de rack | Consumo típico | Refrigeración |
| Servidores tradicionales | 5–15 kW | Aire |
| Servidores con 8 GPU H100 | 40–50 kW | Aire o líquido |
| GB200 NVL72 | unos 120–132 kW | Líquido directo al chip |
~ «La refrigeración líquida siempre es mejor en una PC.» Un buen disipador de aire suele bastar y no tiene riesgo de fugas.
~ «Los centros de datos solo gastan electricidad en los chips.» También en refrigeración, redes y pérdidas eléctricas (PUE).
~ «Un líquido y la electrónica nunca se mezclan.» Los líquidos dieléctricos permiten sumergir servidores enteros.
* Un centro de datos tiene 10 MW de equipos de cómputo y un PUE de 1,3. ¿Cuánta energía consume en total? ¿Y si mejora su PUE a 1,1? | Con PUE 1,3: 10 × 1,3 = 13 MW. Con PUE 1,1: 11 MW. Ahorra 2 MW, el consumo de unas 1.500–2.000 casas.
Q: ¿Por qué el agua enfría mejor que el aire? | Porque es más fría | *Porque absorbe y transporta mucho más calor | Porque es azul | Porque no pesa | Absorbe unas 4 veces más calor por kilo.
Q: ¿Qué es un AIO? | Un tipo de memoria | *Un sistema de refrigeración líquida cerrado y listo para instalar | Un monitor | Un conector | All-in-one.
VF: Un rack GB200 NVL72 consume del orden de 120 kW y se enfría con líquido. | V | El aire ya no alcanza.
N: Un centro de datos tiene 20 MW de cómputo y un PUE de 1,2. ¿Cuántos MW consume en total? | 24 | 1 | MW | 20 × 1,2 = 24 MW.
Q: ¿Qué mide el PUE? | La velocidad de las GPU | *La relación entre la energía total del edificio y la usada por los equipos de cómputo | El ruido | El agua de lluvia | Cuanto más cerca de 1, mejor.
= El agua saca mucho más calor que el aire.
= En PC hay AIO y circuitos personalizados; el aire suele bastar.
= Los racks de IA de más de 100 kW necesitan refrigeración líquida directa al chip.
= El PUE mide la eficiencia del centro de datos.
= El agua y la energía son límites reales del crecimiento de la IA.
& refrigeración líquida, AIO, direct-to-chip, inmersión, PUE, rack, centro de datos
`],
["9.6", "Rendimiento por watt, undervolting y overclocking", 45, false, `
? ¿Se puede hacer que una tarjeta consuma menos y casi no pierda rendimiento?
> Definir la eficiencia (rendimiento por watt).
> Explicar qué son el undervolting, el overclocking y los límites de potencia.
> Aplicar ajustes seguros para ahorrar energía.
## Rendimiento por watt
La **eficiencia** de una GPU se mide como **rendimiento por watt**: cuántos FPS (o cuántos cálculos) obtienes por cada watt consumido. Es crucial en laptops (batería y calor), en centros de datos (la factura eléctrica y el límite de energía del edificio) y también en casa (ruido y recibo de luz). Cada nueva arquitectura busca mejorar esta cifra; el salto de Maxwell (2014) o de Ada Lovelace (2022) fue enorme en eficiencia.
## La curva voltaje-frecuencia
Como vimos en la lección 9.1, más frecuencia exige más voltaje y el consumo crece con el voltaje al cuadrado. Las tarjetas de fábrica suelen trabajar en la parte **alta e ineficiente** de la curva: los últimos 5 % de rendimiento cuestan un 20–30 % más de energía. Por eso hay margen para ajustar.
## Tres ajustes
- **Limitar la potencia** (*power limit*): con programas como MSI Afterburner o la NVIDIA App puedes bajar el límite, por ejemplo, al 80 %. La tarjeta pierde poco rendimiento (a menudo un 5 %) y consume y calienta bastante menos.
- **Undervolting**: hacer que la tarjeta funcione a cada frecuencia con **menos voltaje** del que usa de fábrica (cada chip tiene algo de margen por la variación de fabricación). Bien hecho, mantiene el rendimiento y reduce el consumo y la temperatura. Requiere pruebas de estabilidad, porque si el voltaje es demasiado bajo, el juego se cierra.
- **Overclocking**: lo contrario: subir frecuencia (y a veces voltaje) para ganar rendimiento. Las ganancias en GPU modernas suelen ser pequeñas (3–10 %) a cambio de más consumo, calor y ruido. Las tarjetas «OC» de fábrica ya vienen con un poco de overclocking.
## Otras formas de ahorrar
- **Limitar los FPS** al número de Hz de tu monitor (o usar G-SYNC/FreeSync): no tiene sentido dibujar 300 FPS en un monitor de 144 Hz.
- **Usar DLSS o FSR**: calcular menos píxeles y reconstruir con IA reduce mucho el trabajo de la GPU.
- **Ajustes gráficos razonables**: algunos efectos cuestan mucho y se notan poco.
## ¿Es peligroso?
Los ajustes de potencia y el undervolting son **seguros**: la tarjeta tiene protecciones de voltaje, corriente y temperatura. El overclocking moderado también lo es dentro de los límites que permiten las herramientas. Lo que no se recomienda es modificar el BIOS de la tarjeta para saltarse sus límites: puede anular la garantía y dañar componentes. Si un ajuste provoca inestabilidad, basta con volver a los valores de fábrica.
! Undervolting | Ajuste que hace funcionar la GPU a la misma frecuencia con menos voltaje que el de fábrica. Reduce el consumo, la temperatura y el ruido casi sin perder rendimiento, porque el consumo depende del cuadrado del voltaje.
@ Un usuario de la «RTX Ejemplo» baja el límite de potencia al 80 % (200 W): pierde un 4 % de FPS, la tarjeta queda 7 °C más fría y sus ventiladores giran más lento. En un año ahorra varios cientos de pesos de luz.
# La RTX 4090 al 70 % | Varias pruebas independientes publicadas en 2022 y 2023 (por ejemplo, de Der8auer y TechPowerUp) mostraron que limitar la potencia de la RTX 4090 a alrededor del 70 % reducía su consumo en más de 100 W con una pérdida de rendimiento en juegos de apenas un pequeño porcentaje. | Pruebas publicadas por Der8auer (octubre de 2022) y TechPowerUp.
% Efecto típico de limitar la potencia en una tarjeta de gama alta | 2025 | Promedios aproximados de pruebas independientes; varían por tarjeta y juego
| Límite de potencia | Rendimiento | Consumo |
| 100 % (fábrica) | 100 % | 100 % |
| 90 % | unos 98–99 % | 90 % |
| 80 % | unos 95–97 % | 80 % |
| 70 % | unos 90–94 % | 70 % |
~ «El undervolting daña la tarjeta.» Al contrario: reduce voltaje y temperatura; si es inestable, solo se cierra el programa.
~ «El overclocking siempre vale la pena.» En GPU modernas da poco a cambio de mucho consumo y calor.
~ «Más FPS que los Hz del monitor siempre ayudan.» Gastan energía; limitar los FPS suele ser mejor (salvo en juegos muy competitivos por la latencia).
* Si un equipo consume 450 W jugando 4 horas al día y limitas la potencia de la GPU para que el equipo consuma 380 W, ¿cuántos kWh ahorras al mes? ¿Cuánto dinero, con 3 MXN/kWh o con 0,25 €/kWh? | Ahorro: 70 W × 4 h × 30 días = 8.400 Wh = 8,4 kWh al mes. En pesos: 8,4 × 3 = 25,2 MXN al mes (unos 302 al año). En euros: 8,4 × 0,25 = 2,1 € al mes (unos 25 € al año).
Q: ¿Qué es el undervolting? | Subir la frecuencia | *Hacer funcionar la GPU a la misma frecuencia con menos voltaje | Cambiar la memoria | Quitar el disipador | Ahorra energía casi sin perder rendimiento.
Q: ¿Por qué limitar la potencia al 80 % suele costar poco rendimiento? | Porque la tarjeta se apaga | *Porque los últimos porcentajes de rendimiento cuestan mucha energía en la parte alta de la curva | Porque los juegos no usan la GPU | Porque se activa el 4K | La curva V/F es ineficiente arriba.
VF: Limitar los FPS al número de Hz del monitor puede ahorrar energía sin empeorar mucho la experiencia. | V | Dibujar más de lo que el monitor muestra suele ser desperdicio.
Q: ¿Qué mide la eficiencia de una GPU? | Su tamaño | *Su rendimiento por watt | Su número de ventiladores | Su precio | FPS o cálculos por cada watt.
N: Un equipo baja su consumo de 450 W a 380 W y se usa 4 horas al día. ¿Cuántos kWh ahorra en 30 días? | 8,4 | 2 | kWh | 70 × 4 × 30 ÷ 1.000 = 8,4 kWh.
= La eficiencia se mide en rendimiento por watt.
= Las tarjetas de fábrica trabajan en la parte ineficiente de la curva V/F.
= Limitar la potencia y el undervolting ahorran mucho perdiendo poco.
= El overclocking da poco en GPU modernas.
= Limitar FPS y usar DLSS también ahorran energía.
& rendimiento por watt, undervolting, overclocking, power limit, curva V/F, MSI Afterburner, eficiencia
`]
  ],
  extra: ``
});
