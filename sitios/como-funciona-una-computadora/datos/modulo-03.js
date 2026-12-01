// M3. De la electricidad a la lógica
registrarModulo({
  id: "m3", n: 3, nivel: 1, titulo: "De la electricidad a la lógica", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo los transistores forman puertas lógicas capaces de sumar y de recordar, y cómo se fabrica un chip.",
  clave: "transistor puerta logica y o no nand nor xor tabla de verdad sumador biestable reloj chip silicio litografia",
  actividades: ["Probar las seis puertas en el simulador [Puertas lógicas](#/simulacion/S4) y completar a mano su tabla de verdad.", "Sumar 5 + 6 en el [sumador binario](#/simulacion/S5) y seguir los acarreos columna por columna.", "Describir con tus palabras qué puerta lógica es el interruptor de escalera de tu casa."],
  ejemplos: ["El interruptor de escalera (dos apagadores para el mismo foco) funciona como una puerta XOR.", "La alarma de un auto suena si se abre una puerta O se rompe un vidrio (OR), pero solo si la alarma está activada (AND)."],
  sims: ["S4", "S5"], calcs: [], gen: ["and"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con preguntas de puertas lógicas con entradas al azar. Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué puerta tiene salida 1 solo cuando sus dos entradas son distintas?", o: ["XOR", "AND", "NOR", "NOT"], c: 0, e: "XOR = «o exclusivo».", lec: "3-4" },
    { t: "vf", p: "Con puertas NAND se puede construir cualquier otra puerta lógica.", c: true, e: "Por eso se dice que NAND es una puerta universal.", lec: "3-4" },
    { t: "om", p: "En un medio sumador, ¿qué puerta calcula el acarreo?", o: ["AND", "XOR", "NOT", "OR"], c: 0, e: "Solo hay acarreo si ambos bits son 1.", lec: "3-5" },
    { t: "ord", p: "Ordena los pasos para fabricar un chip.", o: ["Purificar el silicio y formar un lingote", "Cortar el lingote en obleas", "Dibujar los circuitos con luz (litografía) capa por capa", "Probar y cortar los chips de la oblea", "Encapsular el chip"], e: "Del silicio puro a la oblea, la litografía, la prueba y el encapsulado.", lec: "3-7" }
  ],
  lecciones: [
    {
      id: "3-1", t: "Electricidad mínima para entender una computadora", d: "Voltaje y corriente; «hay voltaje» = 1 y «no hay» = 0.", min: 30,
      preg: "Tu computadora se conecta a 120 o 230 voltios, pero su procesador trabaja con alrededor de 1 voltio. ¿Qué pasa en medio?",
      obj: ["Explicar voltaje y corriente con la analogía del agua.", "Relacionar niveles de voltaje con los bits 0 y 1."],
      txt: `No necesitas ser electricista para entender una computadora, pero sí unas pocas ideas básicas de electricidad.

## Voltaje y corriente con agua
Imagina una tubería con agua:
- El **voltaje** (se mide en voltios, V) es como la **presión** que empuja el agua.
- La **corriente** (se mide en amperios, A) es como la **cantidad de agua** que pasa cada segundo.
- Un **interruptor** es como una **llave de paso**: abierta, el agua circula; cerrada, no.

Para que haya corriente hace falta un **circuito cerrado**: un camino completo que sale de la fuente, pasa por los componentes y regresa.

## Los voltajes dentro de la computadora
| Lugar | Voltaje aproximado |
|---|---|
| Contacto de la pared | 120 V o 230 V (corriente alterna, peligrosa) |
| Salida de la [[fuente de poder]] | 12 V, 5 V y 3,3 V (corriente directa) |
| Puerto USB | 5 V |
| Memoria RAM | ≈ 1,1 a 1,35 V |
| Núcleo del procesador | ≈ 0,7 a 1,4 V |

La fuente de poder convierte la electricidad de la pared en voltajes bajos y estables (módulo 9), y unos reguladores en la tarjeta madre la bajan todavía más para el procesador.

## De voltaje a bit
Dentro de un chip, cada cable puede estar en uno de dos niveles:
- **Voltaje bajo** (cerca de 0 V) → bit **0**.
- **Voltaje alto** (cerca del voltaje de trabajo, por ejemplo 1 V) → bit **1**.

Entre los dos niveles hay una **zona de seguridad**: si la señal llega un poco deformada, por ejemplo 0,8 V en lugar de 1 V, todavía se entiende como 1. Esa tolerancia es la gran ventaja de los sistemas digitales que viste en la lección 2.1.

## ¿Por qué voltajes tan bajos?
Cada vez que un transistor cambia de estado gasta un poquito de energía, que se convierte en **calor**. Un procesador cambia miles de millones de transistores miles de millones de veces por segundo. Bajar el voltaje reduce mucho el consumo y el calor (lección 4.9). Por eso los chips modernos usan voltajes cada vez más bajos.

## Electricidad y seguridad
Los voltajes de dentro de la computadora (12 V o menos) no son peligrosos al tacto. El peligro está en la **corriente de la pared** y dentro de la **fuente de poder**, que nunca se abre (lección 0.3). Y el peligro para los chips es la **[[descarga electrostática]]**: miles de voltios durante un instante.

?> Si quieres profundizar en electricidad, este proyecto tiene un curso completo: «Cómo funciona la electricidad».`,
      fig: "transistor", figTxt: "Hay voltaje → 1; no hay voltaje → 0.",
      vida: "El cargador de tu celular hace lo mismo que la fuente de una PC: convierte los 120 o 230 V de la pared en unos 5 a 20 V de corriente directa que el teléfono puede usar.",
      ej: { enun: "Un procesador trabaja a 1,0 V. Llega una señal de 0,85 V. ¿Es un 0 o un 1?", pasos: ["Supongamos que se considera 1 todo lo que está por encima de 0,7 V y 0 todo lo que está por debajo de 0,3 V.", "0,85 V está por encima de 0,7 V.", "Está en la zona del 1, aunque no sea exactamente 1,0 V."], res: "Es un 1: la zona de tolerancia absorbe pequeñas variaciones." },
      act: "Busca la etiqueta de tu cargador de laptop o celular y anota el voltaje de entrada (INPUT) y de salida (OUTPUT). ¿Cuánto baja el voltaje?",
      err: ["Pensar que dentro de la computadora hay 120 o 230 V en todas partes: solo llegan hasta la fuente.", "Creer que el 0 significa «apagado» por completo: es un voltaje bajo dentro de un margen.", "Abrir la fuente de poder para «ver» los voltajes: nunca se hace."],
      quiz: [
        { t: "om", p: "En la analogía del agua, el voltaje es…", o: ["La presión que empuja", "La cantidad de agua", "La tubería", "El grifo"], c: 0, e: "La corriente sería la cantidad de agua por segundo." },
        { t: "om", p: "¿Qué voltaje aproximado usa el núcleo de un procesador moderno?", o: ["Alrededor de 1 V", "230 V", "120 V", "50 V"], c: 0, e: "Entre 0,7 y 1,4 V aproximadamente." },
        { t: "om", p: "¿Qué pieza convierte la corriente de la pared en 12, 5 y 3,3 V?", o: ["La fuente de poder", "La memoria RAM", "El monitor", "El procesador"], c: 0, e: "La fuente transforma, rectifica y regula." },
        { t: "vf", p: "Una señal digital tolera pequeñas variaciones de voltaje.", c: true, e: "Existe una zona de seguridad entre el 0 y el 1." },
        { t: "om", p: "¿Por qué los chips usan voltajes bajos?", o: ["Para gastar menos energía y producir menos calor", "Porque es más barato el cable", "Para que brillen", "Por estética"], c: 0, e: "Cada cambio de estado consume energía que se vuelve calor." }
      ],
      res: ["El voltaje es como la presión y la corriente como el caudal.", "La fuente convierte 120/230 V en 12, 5 y 3,3 V de corriente directa.", "El procesador trabaja con alrededor de 1 V.", "Voltaje alto representa 1 y voltaje bajo representa 0, con una zona de tolerancia.", "Voltajes bajos significan menos consumo y menos calor."]
    },
    {
      id: "3-2", t: "El transistor", d: "Un interruptor sin partes móviles; miles de millones en un chip.", min: 35,
      preg: "Un apagador necesita tu dedo para cambiar de posición. ¿Quién «aprieta» los miles de millones de interruptores de un procesador?",
      obj: ["Explicar cómo funciona un transistor como interruptor.", "Describir por qué el silicio es un semiconductor útil.", "Explicar por qué los transistores pequeños son mejores."],
      txt: `El **[[transistor]]** es la pieza más importante de la electrónica moderna. Dentro de un chip funciona como un **interruptor controlado por electricidad**: en lugar de un dedo, lo que lo enciende o apaga es un voltaje.

## Las tres patas
El tipo de transistor que usan los chips (llamado MOSFET) tiene tres terminales:
- **Fuente** y **drenador**: por donde podría pasar la corriente, como los dos extremos de una tubería.
- **Compuerta**: el «grifo» que controla si pasa o no.

Si en la compuerta hay **voltaje alto**, se abre un canal y la corriente pasa entre fuente y drenador (interruptor **cerrado**, conduce). Si en la compuerta hay **voltaje bajo**, el canal desaparece y no pasa corriente (interruptor **abierto**). Así, **la salida de un transistor puede controlar la compuerta de otro**: los interruptores se encienden unos a otros. Esa es la clave de todo.

## El silicio, un semiconductor
Los transistores se fabrican de **[[silicio]]**, el elemento principal de la arena. El silicio puro conduce muy mal la electricidad, pero si se le agregan cantidades diminutas de otros elementos (a esto se le llama **dopar**), se puede controlar con precisión dónde conduce y dónde no. Por eso es un **[[semiconductor]]**: a veces conduce y a veces no, según cómo lo controles.

## Ventajas frente a las válvulas y los relés
| Interruptor | Cómo cambia | Velocidad | Tamaño |
|---|---|---|---|
| Relé | Un imán mueve un contacto | cientos de veces por segundo | centímetros |
| Válvula de vacío | Electrones en un tubo de vidrio caliente | miles de veces | como un dedo |
| Transistor en un chip | Un campo eléctrico abre o cierra un canal | miles de millones de veces | nanómetros |

El transistor no tiene partes que se muevan ni que se desgasten, casi no se calienta por sí solo y puede cambiar de estado **miles de millones de veces por segundo**.

## Más pequeño es mejor
Cuanto más pequeño es un transistor:
- **Más caben** en el mismo chip (más núcleos, más caché).
- **Cambia más rápido**, porque las cargas recorren distancias más cortas.
- **Gasta menos energía** en cada cambio.

Los transistores actuales miden decenas de nanómetros: en el ancho de un cabello cabrían más de mil en fila. Un procesador de computadora o celular tiene **decenas de miles de millones**.

?> Cuando se habla de chips «de 3 nanómetros» o «de 5 nanómetros», ese número es un nombre comercial de la generación de fabricación; no mide exactamente ninguna parte del transistor, pero sí indica que es más avanzada cuanto más pequeño.`,
      fig: "transistor", figTxt: "Un voltaje en la compuerta decide si la corriente pasa.",
      vida: "Los transistores no solo están en la computadora: en un cargador, en el control del ventilador o en el amplificador de una bocina también regulan y amplifican corrientes.",
      ej: { enun: "Encadena dos transistores para formar un «inversor» (puerta NOT): cuando la entrada es 1, la salida debe ser 0.", pasos: ["Conecta la salida a un voltaje alto a través de un camino que siempre la jala hacia 1.", "Pon un transistor entre la salida y tierra (0 V), con su compuerta en la entrada.", "Si la entrada es 1, el transistor conduce y lleva la salida a 0 V.", "Si la entrada es 0, el transistor no conduce y la salida queda en 1."], res: "La salida es siempre lo contrario de la entrada: es una puerta NOT." },
      act: "Mira con una lupa (o con la cámara de tu celular con zoom) los chips de alguna tarjeta electrónica vieja, como un router o un control remoto descompuesto, sin conectarlo a la corriente. Dentro de cada chip hay miles o millones de transistores.", seg: "amarillo",
      err: ["Imaginar el transistor como un interruptor mecánico pequeñito: no tiene partes que se muevan.", "Creer que el número de nanómetros es exactamente el tamaño del transistor: es un nombre de generación.", "Pensar que más transistores siempre significa más rápido: depende también del diseño."],
      quiz: [
        { t: "om", p: "¿Qué controla si un transistor deja pasar corriente?", o: ["El voltaje en su compuerta", "Un dedo", "Un imán que se mueve", "La temperatura del cuarto"], c: 0, e: "Es un interruptor controlado por electricidad." },
        { t: "om", p: "¿De qué material se fabrican los transistores de los chips?", o: ["Silicio", "Cobre puro", "Plástico", "Vidrio"], c: 0, e: "El silicio es un semiconductor." },
        { t: "vf", p: "La salida de un transistor puede controlar la compuerta de otro transistor.", c: true, e: "Así se encadenan para formar puertas lógicas." },
        { t: "om", p: "¿Qué ventaja tiene un transistor más pequeño?", o: ["Es más rápido y gasta menos energía", "Es más fácil de ver", "Dura menos", "Necesita más voltaje"], c: 0, e: "Además caben más en un chip." },
        { t: "om", p: "¿Qué significa «dopar» el silicio?", o: ["Agregarle cantidades diminutas de otros elementos para controlar cómo conduce", "Pintarlo", "Calentarlo hasta derretirlo", "Mojarlo"], c: 0, e: "Así se crean las zonas que forman el transistor." }
      ],
      res: ["El transistor es un interruptor controlado por un voltaje en su compuerta.", "La salida de un transistor puede controlar a otro: así se encadenan.", "Se fabrica de silicio, un semiconductor que se «dopa» para controlar su conducción.", "Es mucho más rápido, pequeño y confiable que los relés y las válvulas.", "Un procesador moderno tiene decenas de miles de millones de transistores."]
    },
    {
      id: "3-3", t: "Puertas NOT, AND y OR", d: "Con ejemplos: la alarma de la casa y la puerta con dos llaves.", min: 40,
      preg: "¿Cómo puede una máquina «decidir» si algo es verdadero o falso usando solo interruptores?",
      obj: ["Describir el funcionamiento de las puertas NOT, AND y OR.", "Construir su tabla de verdad.", "Reconocer estas puertas en situaciones cotidianas."],
      txt: `Con unos cuantos transistores se arman **[[puerta lógica|puertas lógicas]]**: circuitos que reciben uno o dos bits y producen un bit de salida según una regla. Son las «palabras» más básicas del idioma de la computadora. Su base matemática es la **[[lógica booleana]]** de [George Boole](#/personajes/boole), y [Claude Shannon](#/personajes/shannon) demostró en 1937 que se podía construir con interruptores.

## NOT (NO): el que lleva la contraria
Tiene una entrada y **invierte** su valor.

| A | NOT A |
|---|---|
| 0 | 1 |
| 1 | 0 |

Ejemplo: una lámpara de noche con sensor: si **NO** hay luz, se enciende.

## AND (Y): todos deben estar de acuerdo
Da 1 **solo si todas** sus entradas son 1.

| A | B | A AND B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

Ejemplo: una caja fuerte con **dos llaves** que deben girarse a la vez. O una licuadora que solo arranca si el vaso está bien puesto **y** presionas el botón. Con interruptores, AND son **dos interruptores en serie**: la corriente pasa solo si ambos están cerrados.

## OR (O): basta con uno
Da 1 si **al menos una** entrada es 1.

| A | B | A OR B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

Ejemplo: un timbre que suena si tocan la puerta del frente **o** la de atrás. Con interruptores, OR son **dos interruptores en paralelo**.

## Combinarlas
Las puertas se conectan entre sí para expresar reglas más complejas. Una **alarma de casa** podría seguir esta regla:

> La sirena suena si la alarma está **activada** Y (se abre una puerta O se abre una ventana).

Sirena = Activada AND (Puerta OR Ventana)

Con eso tienes un pequeño circuito de «decisión». Los procesadores contienen miles de millones de puertas conectadas de esta forma para comparar números, elegir caminos y hacer cuentas.

## La [[tabla de verdad]]
Una tabla de verdad enumera **todas las combinaciones** de entradas y la salida de cada una. Con 2 entradas hay 4 filas; con 3 entradas, 8 filas (2ⁿ, como viste en el módulo 2).

?> En las tablas se usa 1 para «verdadero» y 0 para «falso». Para el circuito, 1 es voltaje alto y 0 es voltaje bajo.`,
      form: [["Filas de una tabla de verdad = 2^(número de entradas)", "2 entradas → 4 filas; 3 entradas → 8 filas."]],
      fig: "puertas", figTxt: "Símbolos de las puertas AND, OR y NOT.",
      vida: "Los cinturones de seguridad de un auto usan esta lógica: suena el aviso si el auto está en marcha AND (el cinturón del conductor NO está abrochado OR el del copiloto NO está abrochado y hay alguien sentado).",
      ej: { enun: "Escribe la tabla de verdad de la alarma: Sirena = Activada AND (Puerta OR Ventana), cuando la alarma está activada (1).", pasos: ["Con Activada = 1, la salida es igual a (Puerta OR Ventana).", "Puerta 0, Ventana 0 → OR = 0 → Sirena 0.", "Puerta 0, Ventana 1 → 1; Puerta 1, Ventana 0 → 1; Puerta 1, Ventana 1 → 1.", "Si Activada = 0, la sirena siempre es 0."], res: "Con la alarma activada, suena si se abre cualquier acceso; desactivada, nunca suena." },
      act: "En el simulador, elige AND y prueba las cuatro combinaciones de A y B. Después haz lo mismo con OR y NOT, y compara con las tablas de esta lección.", sim: "S4",
      err: ["Confundir OR con «o uno o el otro, pero no los dos»: OR también da 1 cuando ambas son 1 (eso es XOR).", "Pensar que AND da 1 si alguna entrada es 1.", "Olvidar filas en la tabla de verdad: con 2 entradas siempre son 4."],
      quiz: [
        { t: "om", p: "¿Cuándo da 1 una puerta AND de dos entradas?", o: ["Solo cuando ambas entradas son 1", "Cuando alguna entrada es 1", "Cuando ambas son 0", "Siempre"], c: 0, e: "AND = todas deben ser 1." },
        { t: "om", p: "¿Qué hace una puerta NOT?", o: ["Invierte la entrada", "Suma dos bits", "Guarda un bit", "Nada"], c: 0, e: "0 → 1 y 1 → 0." },
        { t: "num", p: "¿Cuánto vale 1 OR 0?", r: 1, tol: 0, e: "Basta con que una entrada sea 1." },
        { t: "om", p: "Dos interruptores en serie forman una puerta…", o: ["AND", "OR", "NOT", "XOR"], c: 0, e: "La corriente pasa solo si ambos están cerrados." },
        { t: "num", p: "¿Cuántas filas tiene la tabla de verdad de una puerta de 3 entradas?", r: 8, tol: 0, e: "2³ = 8 combinaciones." }
      ],
      res: ["Las puertas lógicas combinan bits según una regla.", "NOT invierte; AND da 1 solo si todas son 1; OR da 1 si alguna es 1.", "AND equivale a interruptores en serie y OR a interruptores en paralelo.", "Combinando puertas se expresan reglas como las de una alarma.", "Una tabla de verdad muestra la salida para todas las combinaciones."]
    },
    {
      id: "3-4", t: "NAND, NOR, XOR y tablas de verdad", d: "Más puertas; cómo leer y llenar una tabla de verdad.", min: 35,
      preg: "En la escalera de tu casa hay dos apagadores para el mismo foco. ¿Qué regla lógica siguen?",
      obj: ["Describir las puertas NAND, NOR y XOR.", "Explicar por qué NAND es una puerta universal.", "Resolver una tabla de verdad de un circuito combinado."],
      txt: `Además de NOT, AND y OR, hay tres [[puerta lógica|puertas lógicas]] muy usadas. Para estudiarlas usaremos de nuevo la [[tabla de verdad]].

## NAND y NOR: las invertidas
- **NAND** = NOT AND: hace un AND y luego lo invierte. Da 0 **solo** cuando ambas entradas son 1.
- **NOR** = NOT OR: hace un OR y luego lo invierte. Da 1 **solo** cuando ambas entradas son 0.

| A | B | NAND | NOR |
|---|---|---|---|
| 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |

## NAND, la puerta universal
NAND tiene una propiedad sorprendente: **con puertas NAND solamente se puede construir cualquier otra puerta**.
- NOT A = A NAND A (si conectas las dos entradas juntas).
- A AND B = NOT (A NAND B), es decir, un NAND seguido de otro NAND usado como NOT.
- A OR B = (NOT A) NAND (NOT B).

Por eso a NAND (y también a NOR) se les llama puertas **universales**. A los fabricantes les conviene: muchas veces es más fácil hacer un chip repitiendo un mismo bloque. Además, en la tecnología de los chips actuales, NAND y NOR se construyen con menos transistores que AND y OR.

## XOR: «o uno o el otro, pero no los dos»
**XOR** (o exclusivo) da 1 cuando las entradas son **distintas**.

| A | B | A XOR B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

El **interruptor de escalera** es un XOR: si cambias cualquiera de los dos apagadores, el foco cambia de estado. Con los dos «iguales» está apagado y con los dos «distintos», encendido (o al revés, según cómo se instaló).

XOR también sirve para **comparar**: si A XOR B = 0, los bits son iguales. Y es la pieza clave para **sumar** (lección siguiente).

## Cómo resolver un circuito combinado
Para obtener la tabla de verdad de un circuito con varias puertas:
1. Escribe todas las combinaciones de entradas (4 para dos entradas).
2. Agrega una columna para cada resultado intermedio.
3. Calcula columna por columna, de izquierda a derecha.

Por ejemplo, para S = (A AND B) OR (NOT A):

| A | B | A AND B | NOT A | S |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 1 |

?> Las memorias de los SSD y las USB se llaman **memoria flash NAND** porque sus celdas están organizadas de forma parecida a una puerta NAND.`,
      fig: "puertas", figTxt: "NAND, NOR y XOR se construyen a partir de las puertas básicas.",
      vida: "Además del interruptor de escalera, verás XOR en los juegos de «encender todas las luces», donde tocar una casilla invierte su estado y el de sus vecinas.",
      ej: { enun: "Demuestra que A NAND A es lo mismo que NOT A.", pasos: ["Si A = 0: 0 NAND 0 = NOT (0 AND 0) = NOT 0 = 1.", "Si A = 1: 1 NAND 1 = NOT (1 AND 1) = NOT 1 = 0.", "Compara con NOT A: para 0 da 1 y para 1 da 0."], res: "Son iguales: una NAND con las entradas unidas funciona como NOT." },
      act: "En el simulador, prueba XOR con las cuatro combinaciones y compáralo con OR: ¿en qué fila son distintos? Después prueba NAND y NOR.", sim: "S4",
      err: ["Confundir XOR con OR: solo difieren cuando ambas entradas son 1.", "Pensar que NAND es «AND y NOT por separado»: es la inversión del resultado del AND.", "Calcular la salida final sin escribir las columnas intermedias, lo que provoca errores."],
      quiz: [
        { t: "num", p: "¿Cuánto vale 1 XOR 1?", r: 0, tol: 0, e: "Las entradas son iguales: XOR da 0." },
        { t: "num", p: "¿Cuánto vale 1 NAND 1?", r: 0, tol: 0, e: "NAND da 0 solo cuando ambas son 1." },
        { t: "om", p: "¿Por qué NAND se llama puerta universal?", o: ["Con ella se puede construir cualquier otra puerta", "Funciona en todos los países", "Es la más grande", "No necesita energía"], c: 0, e: "Por ejemplo, NOT A = A NAND A." },
        { t: "om", p: "El interruptor de escalera funciona como…", o: ["XOR", "AND", "NOT", "NOR"], c: 0, e: "Cambiar cualquier apagador cambia el foco." },
        { t: "num", p: "¿Cuánto vale 0 NOR 0?", r: 1, tol: 0, e: "NOR da 1 solo cuando ambas entradas son 0." }
      ],
      res: ["NAND es un AND invertido y NOR es un OR invertido.", "NAND y NOR son universales: con ellas se construye cualquier puerta.", "XOR da 1 cuando las entradas son distintas.", "El interruptor de escalera es un ejemplo de XOR.", "Para resolver un circuito, calcula columna por columna en la tabla de verdad."]
    },
    {
      id: "3-5", t: "Sumar con puertas", d: "Medio sumador y sumador completo, sumando 3 + 2 en binario.", min: 45,
      preg: "Las puertas lógicas solo dicen sí o no. ¿Cómo es posible que con ellas la computadora sume?",
      obj: ["Sumar números binarios a mano con acarreo.", "Explicar cómo un medio sumador usa XOR y AND.", "Describir cómo se encadenan sumadores completos."],
      txt: `Sumar en binario es como sumar en decimal, pero con solo dos dígitos. Y resulta que las reglas de la suma de un bit son **exactamente** las de dos puertas lógicas.

## Sumar dos bits
| A | B | Suma | Acarreo |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

La última fila es la clave: **1 + 1 = 2**, que en binario es **10**: se escribe 0 y se «lleva» 1, igual que 9 + 1 = 10 en decimal.

Mira las columnas con atención:
- La **suma** vale 1 cuando A y B son distintos: ¡es un **XOR**!
- El **[[acarreo]]** vale 1 solo cuando ambos son 1: ¡es un **AND**!

Un XOR y un AND juntos forman un **medio sumador**.

## El sumador completo
Al sumar números de varios bits, cada columna (salvo la primera) puede recibir un acarreo de la columna anterior. Necesitamos sumar **tres** bits: A, B y el acarreo de entrada. Eso lo hace un **sumador completo**, formado por dos medios sumadores y una puerta OR:
1. Un medio sumador suma A + B.
2. Otro medio sumador suma ese resultado + el acarreo de entrada.
3. Un OR junta los dos posibles acarreos.

## Sumar números de 4 bits
Se colocan **4 sumadores completos en fila**: el acarreo de cada uno entra al siguiente, como cuando sumas a mano de derecha a izquierda. Sumemos **3 + 2** (0011 + 0010):

| Columna (derecha a izquierda) | A | B | Acarreo que entra | Escribe | Lleva |
|---|---|---|---|---|---|
| 1 (valor 1) | 1 | 0 | 0 | 1 | 0 |
| 2 (valor 2) | 1 | 1 | 0 | 0 | 1 |
| 3 (valor 4) | 0 | 0 | 1 | 1 | 0 |
| 4 (valor 8) | 0 | 0 | 0 | 0 | 0 |

Resultado: **0101 = 5**. ✓

## Y todo lo demás
- **Restar**: se suma el «complemento» del número (un truco que convierte la resta en suma).
- **Multiplicar**: son sumas repetidas y desplazamientos.
- **Comparar**: restar y ver si el resultado es cero o negativo.

Todo eso lo hace la **[[ALU]]** del procesador (lección 4.2), que está hecha de miles de sumadores y otras puertas. Un procesador de 64 bits suma números de 64 bits encadenando circuitos como estos, en una fracción de nanosegundo.

?> El sumador en fila es sencillo pero lento, porque cada acarreo espera al anterior. Los procesadores reales usan diseños que calculan los acarreos por adelantado.`,
      form: [["Suma = A XOR B · Acarreo = A AND B", "Medio sumador. En binario: 1 + 1 = 10 (se escribe 0 y se lleva 1)."], ["Sumador completo: suma = A XOR B XOR Cent", "Acarreo de salida = (A AND B) OR (Cent AND (A XOR B))."]],
      fig: "sumador", figTxt: "Medio sumador: XOR da la suma y AND da el acarreo.",
      vida: "Cada vez que tu hoja de cálculo suma una columna, millones de puertas XOR y AND se encienden y apagan dentro del procesador siguiendo exactamente la tabla de esta lección.",
      ej: { enun: "Suma 0110 + 0111 (6 + 7) en binario.", pasos: ["Columna 1: 0 + 1 = 1, lleva 0.", "Columna 2: 1 + 1 = 10 → escribe 0, lleva 1.", "Columna 3: 1 + 1 + 1 (acarreo) = 11 → escribe 1, lleva 1.", "Columna 4: 0 + 0 + 1 = 1, lleva 0.", "Resultado: 1101 → 8 + 4 + 1 = 13."], res: "6 + 7 = 13 = 1101." },
      act: "En el simulador del sumador, forma 5 + 6 y sigue los acarreos. Después busca dos números de 4 bits cuya suma necesite 5 bits (por ejemplo, 9 + 8).", sim: "S5",
      err: ["Olvidar sumar el acarreo de la columna anterior.", "Escribir «2» en una suma binaria: 1 + 1 se escribe 10.", "Empezar a sumar por la izquierda: se empieza por la derecha."],
      quiz: [
        { t: "txt", p: "¿Cuánto es 1 + 1 en binario?", r: "10", e: "Se escribe 0 y se lleva 1." },
        { t: "om", p: "En un medio sumador, la suma se calcula con…", o: ["XOR", "AND", "NOT", "NOR"], c: 0, e: "Vale 1 cuando los bits son distintos." },
        { t: "om", p: "¿Cuántos bits suma un sumador completo?", o: ["Tres: A, B y el acarreo de entrada", "Uno", "Dos", "Ocho"], c: 0, e: "Por eso puede encadenarse." },
        { t: "txt", p: "Suma en binario 0011 + 0001.", r: "0100", alt: ["100"], e: "3 + 1 = 4 = 0100." },
        { t: "vf", p: "La ALU del procesador está hecha de puertas lógicas como los sumadores.", c: true, e: "Suma, resta y compara con miles de puertas." }
      ],
      res: ["En binario, 1 + 1 = 10: se escribe 0 y se lleva 1.", "La suma de dos bits es un XOR y el acarreo es un AND: un medio sumador.", "Un sumador completo suma dos bits más el acarreo de entrada.", "Encadenando sumadores completos se suman números de muchos bits.", "Resta, multiplicación y comparación se construyen a partir de la suma."]
    },
    {
      id: "3-6", t: "Recordar con puertas", d: "El biestable (flip-flop) y el reloj del sistema.", min: 40,
      preg: "Una puerta lógica olvida su resultado en cuanto cambian sus entradas. ¿Cómo hace entonces la computadora para recordar un número?",
      obj: ["Explicar cómo un biestable guarda un bit.", "Describir la función del reloj.", "Distinguir circuitos que calculan de circuitos que recuerdan."],
      txt: `Las puertas que has visto son **combinacionales**: su salida depende solo de las entradas de este instante. Si cambian las entradas, el resultado anterior se pierde. Para que la computadora **recuerde**, hace falta otro truco: la **retroalimentación**.

## El biestable: un circuito que se «sostiene» solo
Si conectas la salida de una puerta a la entrada de otra, y la salida de esa segunda puerta de vuelta a la primera, se forma un lazo. Con dos puertas NOR (o dos NAND) cruzadas así se obtiene un **[[biestable]]** (en inglés, *flip-flop*): un circuito con **dos estados estables**, que se queda en el último en que lo pusiste.

Tiene dos entradas:
- **Poner** (S, del inglés *set*): lo lleva a 1.
- **Borrar** (R, de *reset*): lo lleva a 0.

Si no tocas ninguna de las dos, **la salida se mantiene** porque cada puerta «sostiene» a la otra. Es como un apagador con resorte que se queda trabado: lo presionas una vez y queda encendido hasta que presionas el de apagar. Así se guarda **un bit**.

## De un bit a muchos
- Juntando 8 biestables se guarda un byte.
- Juntando 64, un número de 64 bits: eso es un **[[registro]]** del procesador (lección 4.2).
- La **[[caché]]** del procesador está hecha de celdas parecidas (de 6 transistores cada una): muy rápidas, pero grandes y caras.
- La memoria RAM usa un método más barato: guardar cada bit como carga en un capacitor diminuto (lección 5.3).

## El reloj: el director de orquesta
Un procesador tiene miles de millones de puertas trabajando a la vez. Las señales tardan un poquito en atravesar cada puerta, y no todas llegan al mismo tiempo. Si los biestables guardaran los valores en cualquier momento, guardarían resultados a medio calcular.

La solución es el **[[reloj]]**: una señal que sube y baja de forma regular, como un metrónomo. Los biestables del procesador solo **guardan el nuevo valor en el instante en que el reloj sube** (se les llama «sincronizados»). Entre dos «tics», las puertas calculan; en cada tic, los resultados se guardan y se empieza el siguiente paso.

| Tiempo | Qué pasa |
|---|---|
| Entre tics | Las puertas calculan con los valores guardados |
| En cada tic | Los biestables guardan los resultados |

Un reloj de 3 GHz da **3 000 millones de tics por segundo** (lección 4.5).

?> Calcular (puertas) + recordar (biestables) + un ritmo común (reloj): con estas tres ideas se construye un procesador completo.`,
      fig: "puertas", figTxt: "Dos puertas conectadas en lazo pueden «sostener» un bit.",
      vida: "Un contador de personas en la entrada de una tienda funciona como estos circuitos: cada vez que alguien cruza (un tic), suma 1 y guarda el nuevo total hasta el siguiente cruce.",
      ej: { enun: "Sigue un biestable: empieza en 0. Presionas «Poner», sueltas, presionas «Borrar» y sueltas.", pasos: ["Al presionar «Poner», la salida pasa a 1.", "Al soltar, ninguna entrada está activa: la salida se mantiene en 1 (recuerda).", "Al presionar «Borrar», la salida pasa a 0.", "Al soltar, se mantiene en 0."], res: "El biestable recuerda el último valor que recibió: guarda un bit." },
      act: "Juega a ser un biestable con una moneda sobre la mesa: «Poner» es dejarla cara arriba y «Borrar», cruz arriba. Si nadie la toca, ¿cambia? Observa también en el simulador de puertas qué entradas producen cada salida.", sim: "S4",
      err: ["Pensar que las puertas solas guardan información: necesitan retroalimentación.", "Creer que el reloj del procesador marca la hora del día: marca el ritmo de trabajo (la hora la lleva otro circuito con su propia pila).", "Confundir el biestable de la caché con la celda de la RAM, que usa capacitores."],
      quiz: [
        { t: "om", p: "¿Qué es un biestable?", o: ["Un circuito que guarda un bit", "Un tipo de pantalla", "Una puerta que suma", "Un cable doble"], c: 0, e: "Tiene dos estados estables y recuerda el último." },
        { t: "om", p: "¿Qué permite que un biestable recuerde?", o: ["La retroalimentación entre sus puertas", "Una pila", "Un imán", "Un disco"], c: 0, e: "Cada puerta sostiene a la otra." },
        { t: "om", p: "¿Para qué sirve el reloj del procesador?", o: ["Para que todos los circuitos guarden resultados al mismo ritmo", "Para mostrar la hora", "Para enfriar", "Para conectarse a internet"], c: 0, e: "Es como un director de orquesta." },
        { t: "vf", p: "Un registro del procesador está formado por muchos biestables.", c: true, e: "Por ejemplo, 64 biestables guardan un número de 64 bits." },
        { t: "om", p: "Las puertas cuya salida depende solo de las entradas actuales se llaman…", o: ["Combinacionales", "Secuenciales", "Volátiles", "Analógicas"], c: 0, e: "Los circuitos con memoria se llaman secuenciales." }
      ],
      res: ["Las puertas combinacionales no recuerdan; su salida depende de las entradas actuales.", "Un biestable usa retroalimentación para guardar un bit.", "Muchos biestables forman registros, y celdas parecidas forman la caché.", "El reloj sincroniza cuándo se guardan los resultados.", "Calcular, recordar y un ritmo común son la base del procesador."]
    },
    {
      id: "3-7", t: "Cómo se fabrica un chip", d: "De la arena al silicio: obleas, litografía y nanómetros.", min: 35,
      preg: "¿Cómo se pueden «dibujar» miles de millones de transistores en un pedacito de silicio del tamaño de una uña?",
      obj: ["Describir los pasos para fabricar un chip.", "Explicar qué es la litografía.", "Explicar por qué las fábricas de chips son tan costosas y limpias."],
      txt: `Fabricar un chip es uno de los procesos más complejos que hace la humanidad. Se parece a revelar fotografías, pero con una precisión de **nanómetros** y repetido decenas de veces, capa sobre capa.

## 1. Del silicio al lingote
Se parte de arena de cuarzo, que es óxido de [[silicio]]. Se purifica hasta lograr un silicio con **99,9999999 % de pureza** (nueve nueves). Se funde y, metiendo una pequeña semilla de cristal y subiéndola mientras gira lentamente, se forma un **lingote** cilíndrico de un solo cristal, de unos 30 cm de diámetro y más de 1 metro de largo.

## 2. Las obleas
El lingote se corta en discos delgadísimos, menos de 1 mm de grosor: las **obleas**. Se pulen hasta quedar como un espejo perfecto.

## 3. La litografía, capa por capa
Aquí se «dibujan» los circuitos con la **[[litografía]]**:
1. Se cubre la oblea con una capa de material sensible a la luz.
2. Se proyecta luz a través de una **máscara** con el dibujo de una capa del circuito, reducido muchísimo con lentes.
3. Se revela: las partes iluminadas se quitan.
4. Se graban con químicos o gases las zonas descubiertas, o se les agregan átomos de otros elementos (el «dopaje»).
5. Se limpia y se repite con la siguiente capa.

Un chip moderno tiene **decenas de capas**: primero los transistores y, encima, hasta 15 niveles de «cables» de cobre que los conectan. Para los detalles más finos se usa luz **ultravioleta extrema**, de longitud de onda tan corta que las máquinas que la producen cuestan cientos de millones de dólares.

## 4. Probar, cortar y encapsular
En una oblea caben cientos de chips. Se prueban uno por uno con agujas diminutas, se cortan y los que funcionan se **encapsulan**: se montan en una base con contactos y se cubren con una tapa metálica que ayuda a sacar el calor. Eso es lo que ves cuando miras un procesador.

## Las salas limpias
Una sola partícula de polvo es enorme comparada con un transistor y puede arruinar un chip. Por eso las fábricas tienen **salas limpias** con miles de veces menos polvo que un quirófano, y el personal usa trajes que cubren todo el cuerpo. Una fábrica moderna cuesta **decenas de miles de millones de dólares** y muy pocas empresas en el mundo pueden construirlas.

## Por qué hay chips «mejores» del mismo modelo
No todos los chips de una oblea salen iguales. Los que alcanzan más velocidad se venden como modelos superiores y los que tienen alguna parte defectuosa a veces se venden con esa parte desactivada, como modelos más económicos.

?> Del lingote al chip terminado pueden pasar más de tres meses y cientos de pasos.`,
      fig: "transistor", figTxt: "Los transistores se «imprimen» con luz sobre el silicio, capa por capa.",
      vida: "La escasez mundial de chips de 2020 a 2022 retrasó la producción de autos, consolas y computadoras: como hay pocas fábricas y tardan meses en producir, no pudieron responder rápido cuando aumentó la demanda.",
      ej: { enun: "Una oblea tiene 600 chips y el 85 % funcionan. ¿Cuántos chips buenos se obtienen?", pasos: ["Calcula el 85 % de 600.", "600 × 0,85 = 510."], res: "510 chips buenos; los 90 restantes se descartan o se venden con partes desactivadas." },
      act: "Busca una fotografía de una oblea de silicio y cuenta aproximadamente cuántos chips tiene. Después busca qué empresas en el mundo fabrican los chips más avanzados.",
      err: ["Pensar que un chip se arma pieza por pieza: se fabrica completo, como una fotografía.", "Creer que el silicio es un metal: es un semimetal o metaloide, y semiconductor.", "Suponer que todos los chips de una oblea salen idénticos."],
      quiz: [
        { t: "om", p: "¿De qué se obtiene el silicio de los chips?", o: ["De la arena", "Del petróleo", "Del cobre", "Del plástico"], c: 0, e: "La arena de cuarzo es óxido de silicio." },
        { t: "om", p: "¿Qué es una oblea?", o: ["Un disco delgado de silicio donde se fabrican los chips", "Un tipo de galleta electrónica", "Un cable", "Una memoria USB"], c: 0, e: "Se corta del lingote y se pule." },
        { t: "om", p: "¿Qué es la litografía?", o: ["Dibujar los circuitos con luz a través de una máscara", "Pintar los chips a mano", "Soldar transistores", "Probar los chips"], c: 0, e: "Se repite capa por capa." },
        { t: "vf", p: "Las fábricas de chips necesitan salas mucho más limpias que un quirófano.", c: true, e: "Una partícula de polvo puede arruinar un chip." },
        { t: "om", p: "¿Para qué sirve el encapsulado?", o: ["Proteger el chip y darle contactos para conectarlo", "Hacerlo más rápido", "Borrar sus datos", "Pintarlo"], c: 0, e: "También ayuda a sacar el calor." }
      ],
      res: ["El silicio se purifica a partir de arena y se forma un lingote de un solo cristal.", "El lingote se corta en obleas pulidas.", "La litografía dibuja los circuitos con luz, capa por capa.", "Los chips se prueban, se cortan y se encapsulan.", "Las fábricas necesitan salas limpias y cuestan miles de millones de dólares."]
    }
  ]
});
