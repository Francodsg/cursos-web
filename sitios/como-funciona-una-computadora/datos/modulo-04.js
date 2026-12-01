// M4. El procesador (CPU): cómo piensa
registrarModulo({
  id: "m4", n: 4, nivel: 2, titulo: "El procesador (CPU): cómo piensa", quizMin: 30, quizN: 20,
  objetivo: "Explicar las partes de la CPU, su ciclo de trabajo, qué significan los GHz, los núcleos y la caché, y cómo comparar procesadores.",
  clave: "procesador cpu alu registros unidad de control ciclo instruccion ghz reloj nucleos hilos cache x86 arm 64 bits turbo throttling intel amd",
  actividades: ["Ejecutar los tres programas de la [CPU de juguete](#/simulacion/S6) paso a paso y anotar cuántos ciclos necesita cada uno.", "Ver los núcleos, los hilos y la velocidad de tu procesador en el Administrador de tareas (Windows: pestaña Rendimiento) o con el comando lscpu (Linux).", "Comparar dos procesadores reales en una página de pruebas de rendimiento y explicar por qué uno es más rápido."],
  ejemplos: ["Sumar dos números en la CPU de juguete toma 4 instrucciones: cargar A, cargar B, sumar y guardar.", "Un procesador de 8 núcleos no hace todo 8 veces más rápido: un programa que solo usa un núcleo va igual de rápido que en uno de 4 núcleos con la misma velocidad por núcleo."],
  sims: ["S6", "S7"], calcs: [], gen: ["ghz"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min), con preguntas sobre el ciclo de instrucción y los GHz. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena las fases del ciclo de instrucción.", o: ["Buscar la instrucción en la memoria", "Decodificar qué significa", "Ejecutarla en la ALU u otra unidad", "Guardar el resultado"], e: "Buscar, decodificar, ejecutar y guardar; luego se repite.", lec: "4-3" },
    { t: "diag", p: "Señala en el diagrama la ranura donde va el procesador.", dia: "placa", c: "cpu", cTexto: "el zócalo del procesador", e: "El zócalo (socket) es el cuadro grande cerca del centro-izquierda de la placa.", lec: "4-1" },
    { t: "om", p: "¿Qué arquitectura usan casi todos los celulares?", o: ["ARM", "x86", "Válvulas", "Ninguna"], c: 0, e: "ARM es de bajo consumo.", lec: "4-8" },
    { t: "vf", p: "La caché L1 es más grande y más lenta que la L3.", c: false, e: "Es al revés: L1 es la más pequeña y rápida.", lec: "4-7" }
  ],
  lecciones: [
    {
      id: "4-1", t: "¿Qué es el procesador?", d: "El cocinero de la computadora. Dónde está y cómo se ve.", min: 30,
      preg: "Dicen que el procesador es «el cerebro» de la computadora. ¿Es una buena comparación?",
      obj: ["Explicar qué hace el procesador.", "Ubicarlo físicamente en una computadora.", "Usar la comparación del cocinero para describir su trabajo."],
      txt: `El **procesador** o **[[CPU]]** (unidad central de proceso) es el chip que **ejecuta las instrucciones** de los programas. Todo lo que hace tu computadora —abrir una ventana, calcular una hoja, mover un personaje en un juego— termina siendo una larga lista de instrucciones que el procesador ejecuta una tras otra a una velocidad enorme.

## ¿Cerebro o cocinero?
A menudo se le llama «el cerebro», pero la comparación engaña: el procesador **no piensa, no entiende y no decide por su cuenta**. Una mejor comparación es un **cocinero muy rápido y muy obediente**:
- Lee la **receta** (el programa) paso por paso.
- Toma los **ingredientes** (los datos) de la mesa de trabajo (la RAM).
- Hace exactamente lo que dice cada paso: mezclar, cortar, calentar (sumar, comparar, mover).
- Nunca se salta un paso ni improvisa. Si la receta tiene un error, lo repite fielmente.

Lo impresionante es su velocidad: miles de millones de pasos por segundo.

## ¿Qué tipo de instrucciones ejecuta?
Instrucciones muy simples:
- **Mover datos**: traer un número de la memoria, guardarlo en otro lugar.
- **Calcular**: sumar, restar, multiplicar, comparar.
- **Decidir**: «si este número es cero, salta a otra parte del programa».

Con millones de estas instrucciones simples se construyen programas complejos, igual que con letras se escriben novelas.

## ¿Dónde está y cómo se ve?
En una PC de escritorio, el procesador es un cuadrado de unos 4 cm de lado, metido en el **[[zócalo]]** de la [[tarjeta madre]] y cubierto por un **disipador** con ventilador, porque se calienta. Lo que ves es la tapa metálica; el chip de silicio está debajo. Por el otro lado tiene cientos de contactos o patitas doradas.

En una laptop, el procesador suele ir **soldado** a la placa. En un celular, forma parte del **SoC** (lección 17.2).

## Fabricantes y familias
En las PC dominan **Intel** (familia Core) y **AMD** (familia Ryzen). Apple diseña sus propios chips (serie M) y en los celulares destacan Qualcomm (Snapdragon), MediaTek, Samsung y Apple. Aprenderás a leer sus nombres en la lección 4.10.

?> Un procesador nunca está solo: necesita la memoria para leer las instrucciones y los datos, y la tarjeta madre para comunicarse con todo lo demás.`,
      fig: "cpu", figTxt: "El procesador y sus partes principales, conectado con la memoria.",
      vida: "Cuando tu computadora «se pone lenta» al abrir muchos programas, muchas veces el procesador está trabajando al 100 %: es un solo cocinero (o unos pocos) con demasiados pedidos a la vez.",
      ej: { enun: "Describe con la comparación del cocinero qué pasa al aplicar un filtro a una foto.", pasos: ["La receta es el programa de edición con las instrucciones del filtro.", "Los ingredientes son los millones de píxeles de la foto, puestos en la mesa (RAM).", "El cocinero (CPU) toma cada píxel, calcula su nuevo color y lo vuelve a dejar en la mesa.", "El platillo terminado es la foto con filtro que ves en la pantalla."], res: "El procesador repite millones de veces una receta sencilla, a gran velocidad." },
      act: "Abre el Administrador de tareas (Ctrl + Mayús + Esc en Windows) o el Monitor de actividad (Mac) y mira qué porcentaje del procesador se usa. Abre un video y vuelve a mirar.",
      err: ["Creer que el procesador «piensa» o «entiende»: solo ejecuta instrucciones.", "Llamar «CPU» a la torre o gabinete completo: la CPU es solo el chip del procesador.", "Pensar que el procesador guarda tus archivos: los guarda el almacenamiento."],
      quiz: [
        { t: "om", p: "¿Qué hace el procesador?", o: ["Ejecuta las instrucciones de los programas", "Guarda los archivos para siempre", "Muestra la imagen", "Conecta a internet"], c: 0, e: "Ejecuta instrucciones muy simples a gran velocidad." },
        { t: "om", p: "¿Dónde se coloca el procesador en una PC de escritorio?", o: ["En el zócalo de la tarjeta madre", "Dentro de la fuente", "En el monitor", "En la memoria USB"], c: 0, e: "Encima lleva un disipador." },
        { t: "vf", p: "Llamar «CPU» a toda la torre es técnicamente correcto.", c: false, e: "La CPU es solo el chip del procesador." },
        { t: "om", p: "¿Cuál NO es un tipo de instrucción del procesador?", o: ["Imaginar una solución nueva", "Sumar", "Comparar", "Mover datos"], c: 0, e: "El procesador no imagina: sigue instrucciones." },
        { t: "om", p: "¿Por qué el procesador lleva un disipador?", o: ["Porque se calienta al trabajar", "Para verse mejor", "Para guardar datos", "Para conectarse al monitor"], c: 0, e: "Su trabajo produce calor que hay que retirar." }
      ],
      res: ["El procesador (CPU) ejecuta las instrucciones de los programas.", "Es como un cocinero rápido y obediente que sigue la receta al pie de la letra.", "Sus instrucciones son simples: mover datos, calcular y decidir.", "Va en el zócalo de la tarjeta madre, cubierto por un disipador.", "Intel, AMD y Apple fabrican los procesadores de PC más comunes."]
    },
    {
      id: "4-2", t: "Por dentro: control, ALU y registros", d: "Quién dirige, quién calcula y dónde anota.", min: 40,
      preg: "Si el procesador es un cocinero, ¿tiene ayudantes dentro de la cocina?",
      obj: ["Nombrar y describir las partes internas del procesador.", "Explicar la función de los registros y el contador de programa."],
      txt: `Dentro del chip del procesador hay varias partes especializadas que trabajan en equipo. Siguen la [arquitectura de von Neumann](#/personajes/vonneumann) que viste en la lección 1.6.

## La unidad de control: el jefe de cocina
La **[[unidad de control]]** lee cada instrucción, la interpreta y **da órdenes** a las demás partes: «tú, trae este dato de la memoria»; «tú, súmalos»; «guarda el resultado aquí». No calcula nada por sí misma: dirige.

## La ALU: la que hace las cuentas
La **[[ALU]]** (unidad aritmético-lógica) hace las **operaciones**: sumar, restar, comparar, operaciones lógicas (AND, OR, XOR) y desplazar bits. Está construida con sumadores y puertas como las del módulo 3. Los procesadores modernos tienen varias ALU y unidades especiales para números con decimales y para operar con muchos datos a la vez.

## Los registros: las notas en la mano
Los **[[registro|registros]]** son memorias diminutas **dentro** del procesador, las más rápidas que existen. Guardan los datos con los que se está trabajando en este instante. Un procesador de 64 bits tiene registros de 64 bits. Hay unos cuantos de uso general y algunos especiales:

| Registro | Para qué sirve |
|---|---|
| Contador de programa (PC) | Guarda la dirección de la **siguiente** instrucción |
| Registro de instrucción (IR) | Guarda la instrucción que se está ejecutando |
| Registros de uso general (A, B…) | Guardan los números con los que se calcula |
| Registro de estado | Anota resultados especiales: «dio cero», «dio negativo», «hubo acarreo» |

El registro de estado es el que permite **decidir**: después de una resta, la unidad de control mira si el resultado fue cero para saber si debe saltar a otra parte del programa.

## La caché: la alacena junto a la estufa
La **[[caché]]** es una memoria rápida dentro del procesador que guarda copias de lo que se usó hace poco, para no ir a la RAM cada vez (lección 4.7).

## Los buses: los pasillos
Las partes se comunican por **[[bus|buses]]**: conjuntos de líneas por donde viajan los datos, las direcciones de memoria y las señales de control. Hacia afuera, el procesador se conecta con la memoria RAM y con el resto de la tarjeta madre.

## Todo junto
| Parte | En la cocina | Función |
|---|---|---|
| Unidad de control | Jefe de cocina | Lee la receta y da órdenes |
| ALU | Ayudante que corta y mezcla | Hace las operaciones |
| Registros | Lo que tienes en las manos | Datos de este instante |
| Caché | Alacena junto a la estufa | Copias de lo usado hace poco |
| RAM | Mesa de trabajo (fuera del procesador) | Programas y datos en uso |`,
      fig: "cpu", figTxt: "Unidad de control, ALU, registros y caché dentro del procesador.",
      vida: "Cuando un programa dice «64 bits», significa que el procesador trabaja con registros de 64 bits: puede manejar números enormes y direcciones de memoria de más de 4 GB.",
      ej: { enun: "¿Qué parte del procesador actúa en cada momento al calcular 7 − 7 y decidir si el resultado es cero?", pasos: ["La unidad de control lee la instrucción «restar».", "Los registros A y B tienen los números 7 y 7.", "La ALU calcula 7 − 7 = 0 y lo guarda en un registro.", "El registro de estado anota «el resultado fue cero».", "La unidad de control consulta ese registro y salta a otra parte del programa."], res: "Control dirige, ALU calcula, registros guardan y el registro de estado permite decidir." },
      act: "En la CPU de juguete, observa los registros A, B, PC e IR mientras avanzas paso por paso con el programa «Sumar 5 + 3».", sim: "S6",
      err: ["Pensar que la unidad de control hace las cuentas: las hace la ALU.", "Confundir los registros con la RAM: los registros están dentro del procesador y son poquísimos.", "Creer que el contador de programa cuenta el tiempo: indica qué instrucción sigue."],
      quiz: [
        { t: "om", p: "¿Qué parte del procesador hace las sumas y comparaciones?", o: ["La ALU", "La unidad de control", "El contador de programa", "La fuente"], c: 0, e: "ALU = unidad aritmético-lógica." },
        { t: "om", p: "¿Qué guarda el contador de programa?", o: ["La dirección de la siguiente instrucción", "La hora", "La temperatura", "La cantidad de RAM"], c: 0, e: "Así el procesador sabe qué sigue." },
        { t: "om", p: "¿Cuál es la memoria más rápida de la computadora?", o: ["Los registros", "La RAM", "El SSD", "El disco duro"], c: 0, e: "Están dentro del procesador." },
        { t: "vf", p: "El registro de estado permite al procesador tomar decisiones.", c: true, e: "Anota si un resultado fue cero, negativo, etcétera." },
        { t: "om", p: "La unidad de control es como…", o: ["El jefe de cocina que da órdenes", "La alacena", "El horno", "El plato"], c: 0, e: "Lee la receta y dirige a los demás." }
      ],
      res: ["La unidad de control lee las instrucciones y da órdenes.", "La ALU hace operaciones aritméticas y lógicas.", "Los registros son memorias diminutas y rapidísimas dentro del procesador.", "El contador de programa indica cuál es la siguiente instrucción.", "Las partes se comunican por buses."]
    },
    {
      id: "4-3", t: "Buscar, decodificar, ejecutar", d: "El ciclo de instrucción, comparado con leer una receta.", min: 40,
      preg: "¿Qué hace exactamente el procesador, una y otra vez, miles de millones de veces por segundo?",
      obj: ["Describir las fases del ciclo de instrucción.", "Seguir el ciclo paso a paso en un ejemplo.", "Explicar la idea de la segmentación."],
      txt: `Todo lo que hace un procesador se reduce a repetir el mismo ciclo, sin parar, desde que enciendes la computadora hasta que la apagas: el **[[ciclo de instrucción]]**.

## Las fases
1. **Buscar.** La unidad de control mira el **contador de programa** para saber dónde está la siguiente instrucción, la trae de la memoria (o de la caché) y la copia en el registro de instrucción. Luego aumenta el contador para apuntar a la siguiente.
2. **Decodificar.** Interpreta los bits de la instrucción: ¿qué operación es? ¿con qué datos? ¿dónde se guarda el resultado?
3. **Ejecutar.** La ALU u otra unidad hace la operación: suma, compara, mueve un dato o cambia el contador de programa si es un salto.
4. **Guardar.** El resultado se escribe en un registro o en la memoria.

Y vuelta a empezar.

## Como leer una receta
| Fase | En la cocina |
|---|---|
| Buscar | Lees el siguiente paso de la receta y pones el dedo en el que sigue |
| Decodificar | Entiendes qué pide: «batir dos huevos» |
| Ejecutar | Los bates |
| Guardar | Dejas el tazón con los huevos batidos en la mesa |

## Los saltos
Normalmente el contador de programa avanza de uno en uno. Pero algunas instrucciones lo **cambian**: «salta a la instrucción 10» o «si A es cero, salta a la 20». Así se hacen las **repeticiones** («repite mientras…») y las **decisiones** («si pasa esto, haz aquello»). Sin saltos, un programa solo podría ir en línea recta.

## La segmentación: la línea de montaje
Si cada instrucción esperara a que la anterior terminara sus cuatro fases, se perdería mucho tiempo. Los procesadores modernos usan **segmentación** (en inglés, *pipeline*): mientras una instrucción se ejecuta, la siguiente ya se está decodificando y otra más se está buscando, como en una lavandería donde mientras una carga se seca, otra se lava.

| Tic del reloj | Buscar | Decodificar | Ejecutar |
|---|---|---|---|
| 1 | instrucción 1 | | |
| 2 | instrucción 2 | instrucción 1 | |
| 3 | instrucción 3 | instrucción 2 | instrucción 1 |
| 4 | instrucción 4 | instrucción 3 | instrucción 2 |

Así termina casi una instrucción por tic. Los procesadores actuales tienen líneas de 15 a 20 etapas y además ejecutan **varias instrucciones a la vez** cuando no dependen unas de otras. Incluso **adivinan** hacia dónde irá un salto para no detener la línea; si se equivocan, descartan el trabajo y siguen.`,
      fig: "ciclo", figTxt: "El ciclo que el procesador repite sin parar.",
      vida: "Cuando un videojuego «se traba» un instante, a veces el procesador tuvo que esperar datos que no estaban en la caché: la línea de montaje se detuvo hasta que llegaron de la RAM.",
      ej: { enun: "Sigue el ciclo para la instrucción «SUMAR» (A ← A + B) con A = 5 y B = 3.", pasos: ["Buscar: el contador de programa vale 2; se trae la instrucción 2 («SUMAR») y el contador pasa a 3.", "Decodificar: la unidad de control entiende «suma A y B y guarda en A».", "Ejecutar: la ALU calcula 5 + 3 = 8.", "Guardar: el registro A queda con 8."], res: "Después del ciclo, A = 8 y el procesador está listo para la instrucción 3." },
      act: "En la CPU de juguete, pulsa «Siguiente fase» y observa cómo cambian el contador de programa y el registro de instrucción en cada fase. Cuenta cuántas fases necesita el programa de suma.", sim: "S6",
      err: ["Pensar que el procesador lee todo el programa de una vez: lo lee instrucción por instrucción.", "Olvidar que el contador de programa aumenta antes de ejecutar.", "Creer que la segmentación hace que cada instrucción tarde menos: hace que terminen más instrucciones por segundo."],
      quiz: [
        { t: "om", p: "¿Cuál es la primera fase del ciclo de instrucción?", o: ["Buscar", "Ejecutar", "Guardar", "Decodificar"], c: 0, e: "Primero se trae la instrucción de la memoria." },
        { t: "om", p: "¿Qué permite que un programa repita pasos o tome decisiones?", o: ["Las instrucciones de salto", "La fuente de poder", "El monitor", "La caché L3"], c: 0, e: "Cambian el contador de programa." },
        { t: "om", p: "¿Qué es la segmentación (pipeline)?", o: ["Procesar varias instrucciones en fases distintas al mismo tiempo", "Cortar el chip", "Borrar la memoria", "Apagar núcleos"], c: 0, e: "Como una línea de montaje o una lavandería." },
        { t: "vf", p: "En la fase de decodificar se averigua qué operación pide la instrucción.", c: true, e: "Se interpretan sus bits." },
        { t: "ord", p: "Ordena las fases.", o: ["Buscar", "Decodificar", "Ejecutar", "Guardar"], e: "Es el ciclo de instrucción." }
      ],
      res: ["El procesador repite el ciclo: buscar, decodificar, ejecutar y guardar.", "El contador de programa indica qué instrucción sigue.", "Los saltos permiten repeticiones y decisiones.", "La segmentación procesa varias instrucciones a la vez en distintas fases.", "Los procesadores modernos ejecutan varias instrucciones a la vez y adivinan los saltos."]
    },
    {
      id: "4-4", t: "Lenguaje máquina", d: "Un programa de juguete ejecutado paso a paso en la CPU simulada.", min: 45,
      preg: "Si el procesador solo entiende ceros y unos, ¿cómo se ve un programa por dentro?",
      obj: ["Explicar qué es el lenguaje máquina.", "Leer y seguir un programa sencillo de instrucciones.", "Escribir un programa corto para la CPU de juguete."],
      txt: `Cada instrucción que entiende el procesador tiene un **código numérico**. La lista de instrucciones que entiende un procesador es su **juego de instrucciones**, y los programas escritos con esos códigos en binario son el **[[lenguaje máquina]]**.

## Una instrucción en binario
En una CPU sencilla de 8 bits, una instrucción podría ocupar un byte: los primeros 4 bits dicen **qué hacer** (el código de operación) y los últimos 4, **con qué dato o dirección**.

| Bits | Significado |
|---|---|
| 0001 0000 | CARGAR_A desde la dirección 0 |
| 0010 0001 | CARGAR_B desde la dirección 1 |
| 0011 0000 | SUMAR |
| 0100 0010 | GUARDAR A en la dirección 2 |
| 1111 0000 | PARAR |

Escribir así es muy difícil. Por eso se inventó el **ensamblador**: el mismo lenguaje, pero con palabras cortas (mnemónicos) como «CARGAR_A 0» en lugar de 0001 0000. Un programa traduce cada palabra a su código.

## La CPU de juguete de este curso
El simulador tiene dos registros (A y B), un contador de programa, una memoria de 8 casillas y 8 instrucciones:

| Instrucción | Qué hace |
|---|---|
| CARGAR_A x | A ← memoria[x] |
| CARGAR_B x | B ← memoria[x] |
| SUMAR | A ← A + B |
| RESTAR | A ← A − B |
| GUARDAR x | memoria[x] ← A |
| SALTAR x | ir a la instrucción x |
| SALTAR_SI_CERO x | si A = 0, ir a la instrucción x |
| PARAR | terminar |

## Programa 1: sumar 5 + 3
Memoria: [5, 3, 0, …]
0. CARGAR_A 0 → A = 5
1. CARGAR_B 1 → B = 3
2. SUMAR → A = 8
3. GUARDAR 2 → memoria[2] = 8
4. PARAR

## Programa 2: multiplicar 4 × 3 sumando
El procesador de juguete no sabe multiplicar, ¡pero sí sumar y repetir! La memoria guarda 4 (el número), 3 (las veces), 0 (el resultado) y 1. El programa suma 4 al resultado, resta 1 a las veces y, si todavía no llega a cero, salta al principio. Tras tres vueltas, el resultado es 12.

Así trabajan los procesadores reales: con instrucciones muy simples, repeticiones y decisiones se construyen operaciones complejas.

## Del lenguaje máquina a los lenguajes modernos
Casi nadie escribe hoy en lenguaje máquina. Se escribe en lenguajes como Python o JavaScript, y un compilador o intérprete los traduce (lección 12.2). Pero al final, lo que el procesador ejecuta siempre son instrucciones como estas.

?> Un procesador real (x86 o ARM) tiene cientos o miles de instrucciones distintas, pero la idea es la misma que en la CPU de juguete.`,
      fig: "compilar", figTxt: "Todo programa termina convertido en lenguaje máquina.",
      vida: "Los programas para Windows en PC y para un celular Android no son intercambiables directamente en parte porque sus procesadores tienen juegos de instrucciones distintos (x86 y ARM, lección 4.8).",
      ej: { enun: "Escribe un programa para la CPU de juguete que calcule 9 − 4 y guarde el resultado en la dirección 2 (memoria: [9, 4, 0…]).", pasos: ["0. CARGAR_A 0 → A = 9.", "1. CARGAR_B 1 → B = 4.", "2. RESTAR → A = 5.", "3. GUARDAR 2 → memoria[2] = 5.", "4. PARAR."], res: "La memoria[2] queda con 5." },
      act: "Ejecuta los tres programas del simulador. En el de multiplicación, cuenta cuántas veces pasa por la instrucción SUMAR y explica por qué.", sim: "S6",
      err: ["Pensar que el procesador entiende Python o palabras: solo entiende su lenguaje máquina.", "Confundir el contador de programa con la dirección de los datos.", "Olvidar la instrucción PARAR: el procesador seguiría leyendo lo que haya en memoria."],
      quiz: [
        { t: "om", p: "¿Qué es el lenguaje máquina?", o: ["Instrucciones en binario que el procesador entiende directamente", "Un idioma para hablar con robots", "Un lenguaje de programación moderno", "El idioma de los manuales"], c: 0, e: "Cada instrucción es un código numérico." },
        { t: "om", p: "¿Qué es el ensamblador?", o: ["El lenguaje máquina escrito con palabras cortas", "Una herramienta para armar PC", "Un tipo de RAM", "Un virus"], c: 0, e: "Usa mnemónicos como CARGAR o SUMAR." },
        { t: "num", p: "En la CPU de juguete, con memoria [5, 3, …], tras CARGAR_A 0, CARGAR_B 1 y SUMAR, ¿cuánto vale A?", r: 8, tol: 0, e: "5 + 3 = 8." },
        { t: "vf", p: "La CPU de juguete puede multiplicar repitiendo sumas.", c: true, e: "Con un bucle de sumas y un contador." },
        { t: "om", p: "¿Qué instrucción permite repetir un bloque hasta que un número llegue a cero?", o: ["SALTAR_SI_CERO", "PARAR", "GUARDAR", "CARGAR_B"], c: 0, e: "Decide si salta según el valor de A." }
      ],
      res: ["El lenguaje máquina son instrucciones en binario.", "El ensamblador las escribe con palabras cortas.", "Una instrucción tiene un código de operación y un dato o dirección.", "Con instrucciones simples, repeticiones y decisiones se construye cualquier programa.", "Los lenguajes modernos se traducen a lenguaje máquina."]
    },
    {
      id: "4-5", t: "El reloj y los GHz", d: "Qué significa 3,5 GHz; por qué los GHz no lo son todo.", min: 30,
      preg: "Un procesador de 4 GHz contra uno de 3 GHz: ¿el primero siempre es más rápido?",
      obj: ["Explicar qué significa la frecuencia del reloj.", "Calcular ciclos por segundo a partir de los GHz.", "Explicar por qué los GHz no bastan para comparar."],
      txt: `Como viste en la lección 3.6, el procesador trabaja al ritmo de un **[[reloj]]**: una señal que da «tics» regulares. En cada tic, la línea de montaje avanza un paso.

## Hercios y gigahercios
La **[[frecuencia]]** del reloj se mide en **hercios (Hz)**: tics por segundo.
- 1 MHz (megahercio) = 1 millón de tics por segundo.
- 1 GHz (gigahercio) = **1 000 millones** de tics por segundo.

Un procesador de **3,5 GHz** da 3 500 millones de tics cada segundo. Cada tic dura apenas 0,29 nanosegundos: en ese tiempo, la luz solo avanza unos 9 centímetros.

| Procesador | Año | Frecuencia |
|---|---|---|
| Intel 4004 | 1971 | 0,74 MHz |
| Intel 8088 (IBM PC) | 1981 | 4,77 MHz |
| Pentium | 1993 | 60 MHz |
| Pentium 4 | 2000 | 1,5 GHz |
| Procesadores actuales | 2020s | 3 a 6 GHz en turbo |

## ¿Por qué no siguió subiendo?
De 1980 a 2004 la frecuencia subió sin parar. Luego se estancó cerca de 4 GHz: a frecuencias más altas, el chip consume y se **calienta** demasiado (lección 4.9). Desde entonces, los fabricantes mejoraron la velocidad de otras formas: **más núcleos**, más caché y hacer **más trabajo por cada tic**.

## Los GHz no lo son todo
La velocidad real depende de dos cosas:

**Velocidad ≈ tics por segundo × trabajo hecho en cada tic**

Ese «trabajo por tic» se llama **IPC** (instrucciones por ciclo) y depende del diseño: cuántas instrucciones puede ejecutar a la vez, qué tan bien adivina los saltos, cuánta caché tiene. Un procesador moderno a 3 GHz puede hacer **mucho más** que uno de hace diez años a 4 GHz, porque hace más trabajo en cada tic.

Es como comparar dos cocineros: uno mueve las manos más rápido (más GHz), pero el otro corta tres verduras a la vez (más IPC).

## Frecuencia base y turbo
Los procesadores no trabajan siempre a la misma velocidad. Tienen una **frecuencia base** (la que garantizan siempre) y una **frecuencia turbo** (más alta, por ratos, si la temperatura y la energía lo permiten). En reposo, bajan mucho la frecuencia para ahorrar energía.

?> Para comparar procesadores, mira pruebas de rendimiento con programas reales (lección 4.10), no solo los GHz.`,
      form: [["Ciclos por segundo = frecuencia (GHz) × 1 000 000 000", "3,5 GHz = 3 500 millones de ciclos por segundo."], ["Duración de un ciclo = 1 ÷ frecuencia", "A 3,5 GHz: 1 ÷ 3 500 000 000 s ≈ 0,29 ns."], ["Instrucciones por segundo ≈ frecuencia × instrucciones por ciclo (IPC)", "Por eso los GHz solos no bastan para comparar procesadores."]],
      fig: "ciclo", figTxt: "En cada tic del reloj el ciclo avanza un paso.",
      vida: "En el Administrador de tareas verás que la velocidad del procesador cambia segundo a segundo: baja cuando no haces nada y sube cuando abres un programa o un juego.",
      ej: { enun: "Un procesador de 3 GHz ejecuta en promedio 4 instrucciones por ciclo. ¿Cuántas instrucciones hace por segundo?", pasos: ["3 GHz = 3 000 millones de ciclos por segundo.", "Instrucciones por segundo = ciclos × instrucciones por ciclo.", "3 000 millones × 4 = 12 000 millones."], res: "Unos 12 000 millones de instrucciones por segundo, en un solo núcleo." },
      act: "Abre el Administrador de tareas → Rendimiento → CPU y anota la velocidad base y la velocidad actual. Abre un programa pesado y observa cómo sube.",
      err: ["Comparar procesadores de distintas generaciones solo por los GHz.", "Creer que la frecuencia turbo se mantiene siempre: depende de la temperatura y la energía.", "Pensar que un procesador defectuoso por estar a baja velocidad en reposo: es un ahorro normal de energía."],
      quiz: [
        { t: "om", p: "¿Qué significa 1 GHz?", o: ["1 000 millones de tics por segundo", "1 000 tics por segundo", "1 gigabyte", "1 núcleo"], c: 0, e: "Giga = mil millones." },
        { t: "num", p: "¿Cuántos millones de ciclos por segundo da un procesador de 2,5 GHz?", r: 2500, tol: 0, e: "2,5 × 1000 = 2500 millones." },
        { t: "om", p: "¿Por qué la frecuencia dejó de subir rápido cerca de 4 GHz?", o: ["Por el exceso de calor y consumo", "Porque nadie lo quería", "Por falta de silicio", "Por una ley"], c: 0, e: "A más frecuencia, mucho más calor." },
        { t: "vf", p: "Un procesador moderno a 3 GHz puede ser más rápido que uno antiguo a 4 GHz.", c: true, e: "Hace más trabajo por ciclo (IPC)." },
        { t: "om", p: "¿Qué es la frecuencia turbo?", o: ["Una frecuencia más alta que el procesador alcanza por ratos", "La velocidad del ventilador", "La velocidad de internet", "Un tipo de memoria"], c: 0, e: "Depende de la temperatura y la energía disponibles." }
      ],
      res: ["El reloj marca el ritmo del procesador en hercios.", "1 GHz son 1 000 millones de tics por segundo.", "La frecuencia se estancó cerca de 4 GHz por el calor.", "La velocidad real depende de los GHz y del trabajo por ciclo (IPC).", "Los procesadores tienen frecuencia base y turbo, y bajan en reposo."]
    },
    {
      id: "4-6", t: "Núcleos e hilos", d: "Varios cocineros en la cocina; qué tareas se pueden repartir.", min: 35,
      preg: "Si un cocinero no basta, contratas más. ¿Así funciona un procesador de 8 núcleos?",
      obj: ["Explicar qué es un núcleo y qué es un hilo.", "Explicar por qué más núcleos no siempre significa más velocidad.", "Elegir cuántos núcleos conviene según el uso."],
      txt: `Como la frecuencia ya no podía subir mucho, los fabricantes empezaron a poner **varios procesadores completos dentro del mismo chip**. Cada uno se llama **[[núcleo]]**.

## Núcleos: varios cocineros
Un procesador de 8 núcleos es como una cocina con **8 cocineros**, cada uno con su propia estufa (su ALU, sus registros y su caché L1 y L2), que comparten la despensa grande (la caché L3) y la mesa (la RAM).

| Procesador | Núcleos |
|---|---|
| Básico de oficina | 4 a 6 |
| Gama media | 6 a 8 |
| Gama alta para juegos o creación | 8 a 16 |
| Estaciones de trabajo y servidores | 32 a más de 100 |

## Hilos
Un **[[hilo]]** es una secuencia de instrucciones que un núcleo ejecuta. Muchos núcleos pueden manejar **dos hilos a la vez** (Intel lo llama *Hyper-Threading* y AMD, SMT). Es como un cocinero que, mientras espera que hierva el agua de un platillo, avanza con otro. No es el doble de rápido —el cocinero sigue siendo uno—, pero aprovecha los tiempos muertos: suele ganar entre un 15 y un 30 %.

Por eso verás especificaciones como «8 núcleos y 16 hilos».

## ¿8 núcleos = 8 veces más rápido?
**No necesariamente.** Depende de si la tarea se puede **repartir**:
- **Se reparte bien:** editar video, renderizar 3D, comprimir archivos, compilar programas. Cada núcleo procesa una parte.
- **Se reparte poco:** muchos juegos y programas sencillos dependen sobre todo de uno o dos núcleos muy rápidos.

Es como pelar 100 papas (se reparte fácil entre 8 cocineros) frente a hornear un pastel (no sale más rápido con 8 cocineros mirando el horno). Además, coordinar a muchos cocineros tiene un costo.

## Núcleos de dos tipos
Muchos procesadores recientes mezclan **núcleos de rendimiento** (grandes y rápidos) y **núcleos de eficiencia** (pequeños y de bajo consumo). Las tareas pesadas van a los primeros y las de fondo (revisar el correo, música) a los segundos. Los celulares lo hacen desde hace años para ahorrar batería.

## La multitarea
Aun con un solo núcleo, la computadora parece hacer muchas cosas a la vez porque el [[sistema operativo]] reparte turnos rapidísimos (lección 11.4). Con varios núcleos, varias tareas avanzan **realmente** al mismo tiempo.`,
      form: [["Tiempo con más núcleos ≈ tiempo original ÷ (núcleos nuevos ÷ núcleos originales) × (1 + pérdida por coordinación)", "Solo en tareas que se pueden repartir; nunca se gana el doble exacto."]],
      fig: "nucleos", figTxt: "Un procesador de cuatro núcleos que comparten la caché L3.",
      vida: "Si solo navegas, escribes y ves videos, 4 a 6 núcleos bastan. Si editas video o haces transmisiones en vivo mientras juegas, notarás la diferencia con 8 núcleos o más.",
      ej: { enun: "Un video tarda 40 minutos en exportarse con 4 núcleos. ¿Cuánto tardará con 8, si la tarea se reparte bien pero se pierde un 20 % en coordinación?", pasos: ["Con el doble de núcleos, el tiempo ideal sería 40 ÷ 2 = 20 minutos.", "Con un 20 % de pérdida, el beneficio real es menor: 20 × 1,2 = 24 minutos.", "Mejora: de 40 a 24 minutos."], res: "Unos 24 minutos: más rápido, pero no el doble." },
      act: "En el Administrador de tareas → Rendimiento → CPU, haz clic derecho en la gráfica y elige ver los procesadores lógicos: verás una gráfica por cada hilo. ¿Cuántos núcleos e hilos tiene tu equipo?",
      err: ["Creer que más núcleos siempre es más rápido en todo.", "Confundir hilos con núcleos: un hilo no es un núcleo extra completo.", "Elegir un procesador de muchos núcleos lentos para juegos que dependen de uno o dos núcleos rápidos."],
      quiz: [
        { t: "om", p: "¿Qué es un núcleo?", o: ["Un procesador completo dentro del chip", "Un cable", "Una parte de la RAM", "Un programa"], c: 0, e: "Cada núcleo tiene su ALU, registros y cachés propias." },
        { t: "om", p: "Un núcleo con dos hilos…", o: ["Aprovecha tiempos muertos para avanzar dos tareas", "Es exactamente el doble de rápido", "Tiene dos ALU idénticas", "No existe"], c: 0, e: "Suele ganar un 15 a 30 %." },
        { t: "om", p: "¿Qué tarea aprovecha mejor muchos núcleos?", o: ["Exportar un video", "Escribir un documento", "Leer el correo", "Mover el mouse"], c: 0, e: "Se puede repartir en muchas partes." },
        { t: "vf", p: "Un procesador de 8 núcleos siempre es el doble de rápido que uno de 4.", c: false, e: "Depende de si la tarea se puede repartir." },
        { t: "om", p: "¿Para qué sirven los núcleos de eficiencia?", o: ["Hacer tareas ligeras gastando poca energía", "Enfriar el chip", "Guardar archivos", "Mostrar video"], c: 0, e: "Las tareas pesadas van a los núcleos de rendimiento." }
      ],
      res: ["Un núcleo es un procesador completo dentro del chip.", "Un hilo es una secuencia de instrucciones; muchos núcleos manejan dos.", "Más núcleos ayudan solo en tareas que se pueden repartir.", "Algunos procesadores combinan núcleos de rendimiento y de eficiencia.", "Elige los núcleos según tu uso: 4 a 6 para lo básico y 8 o más para creación."]
    },
    {
      id: "4-7", t: "La caché", d: "La alacena junto a la estufa: L1, L2 y L3.", min: 35,
      preg: "Si la memoria RAM es tan rápida, ¿por qué el procesador necesita otra memoria más dentro de sí mismo?",
      obj: ["Explicar para qué sirve la caché.", "Distinguir los niveles L1, L2 y L3.", "Explicar los aciertos y fallos de caché."],
      txt: `El procesador es muchísimo más rápido que la memoria RAM. Ir a buscar un dato a la RAM tarda unos **80 nanosegundos**, y en ese tiempo el procesador podría haber hecho **cientos de operaciones**. Si tuviera que esperar a la RAM cada vez, pasaría casi todo el tiempo esperando.

## La alacena junto a la estufa
La solución es la **[[caché]]**: una memoria pequeña y rapidísima dentro del procesador que guarda **copias** de los datos e instrucciones que se usaron hace poco o que probablemente se usarán pronto. Si el cocinero tuviera que ir al supermercado (la RAM) por cada pizca de sal, nunca terminaría. Así que tiene una pequeña alacena junto a la estufa con lo que más usa.

## Los niveles
| Nivel | Tamaño típico | Tiempo de acceso | Dónde |
|---|---|---|---|
| L1 | 32–64 KB por núcleo | ≈ 1 ns | Pegada a cada núcleo |
| L2 | 0,5–2 MB por núcleo | ≈ 4 ns | En cada núcleo |
| L3 | 8–96 MB | ≈ 15 ns | Compartida por todos los núcleos |
| RAM | 8–64 GB | ≈ 80 ns | Fuera del procesador |

La L1 es la más pequeña y rápida; la L3, la más grande y lenta de las tres, pero aun así mucho más rápida que la RAM.

## Aciertos y fallos
Cuando el procesador necesita un dato:
1. Busca primero en la L1. Si está, es un **acierto**: perfecto.
2. Si no, busca en la L2, luego en la L3.
3. Si no está en ninguna (un **fallo de caché**), lo trae de la RAM, y de paso guarda una copia en la caché.

En los programas normales, más del **95 %** de los accesos se resuelven en la caché. ¿Por qué funciona tan bien? Porque los programas suelen:
- **Volver a usar** lo que acaban de usar (por ejemplo, las instrucciones de un bucle).
- **Usar lo que está al lado** de lo que acaban de usar (por ejemplo, el siguiente elemento de una lista). Por eso la caché no trae un solo byte, sino un bloque de 64 bytes vecinos.

## ¿Por qué no hacer toda la memoria de caché?
La caché está hecha de celdas de 6 transistores (parecidas al biestable de la lección 3.6): es rápida, pero **ocupa mucho espacio en el chip y es cara**. La RAM usa una celda de un transistor y un capacitor: es lenta en comparación, pero barata y densa. Por eso las computadoras combinan memorias rápidas y pequeñas con memorias lentas y grandes: la **jerarquía de memoria** (lección 5.4).

?> Algunos procesadores para juegos tienen una caché L3 extra grande apilada sobre el chip, porque los juegos aprovechan mucho tener más datos cerca.`,
      form: [["Tiempo promedio de acceso = % aciertos × tiempo de caché + % fallos × tiempo de RAM", "95 % × 2 ns + 5 % × 80 ns = 5,9 ns."]],
      fig: "jerarquia", figTxt: "Cuanto más cerca del procesador, más rápida y más pequeña es la memoria.",
      vida: "La segunda vez que abres un programa suele abrir más rápido: parte de él quedó en las cachés y en la RAM. La idea de guardar copias cerca está en todas partes: tu navegador también tiene una «caché» con las imágenes de las páginas que ya visitaste.",
      ej: { enun: "Si el 95 % de los accesos tardan 2 ns (caché) y el 5 % tarda 80 ns (RAM), ¿cuál es el tiempo promedio?", pasos: ["Parte de la caché: 0,95 × 2 = 1,9 ns.", "Parte de la RAM: 0,05 × 80 = 4 ns.", "Promedio: 1,9 + 4 = 5,9 ns."], res: "Unos 5,9 ns en promedio, frente a 80 ns sin caché: más de 13 veces más rápido." },
      act: "En el simulador de jerarquía de memoria, compara cuánto «tardaría» la caché L1 frente a la RAM si un ciclo durara un segundo.", sim: "S7",
      err: ["Confundir la caché del procesador con la caché del navegador: comparten la idea, pero son cosas distintas.", "Pensar que la caché guarda los datos de forma permanente: es volátil y cambia constantemente.", "Creer que más caché siempre se nota mucho: depende del tipo de programa."],
      quiz: [
        { t: "om", p: "¿Para qué sirve la caché del procesador?", o: ["Guardar copias de lo que se usa seguido para no esperar a la RAM", "Guardar archivos para siempre", "Enfriar el procesador", "Conectar a internet"], c: 0, e: "Es como una alacena junto a la estufa." },
        { t: "om", p: "¿Qué nivel de caché es el más rápido?", o: ["L1", "L2", "L3", "La RAM"], c: 0, e: "La L1 está pegada a cada núcleo." },
        { t: "om", p: "¿Qué es un fallo de caché?", o: ["Cuando el dato no está en la caché y hay que traerlo de la RAM", "Cuando el procesador se rompe", "Cuando se va la luz", "Un virus"], c: 0, e: "Es lento comparado con un acierto." },
        { t: "vf", p: "La caché L3 suele estar compartida por todos los núcleos.", c: true, e: "L1 y L2 suelen ser propias de cada núcleo." },
        { t: "om", p: "¿Por qué no se hace toda la memoria con celdas de caché?", o: ["Ocupan mucho espacio y son caras", "Son lentas", "No guardan datos", "Están prohibidas"], c: 0, e: "La RAM es más lenta, pero barata y densa." }
      ],
      res: ["El procesador es mucho más rápido que la RAM.", "La caché guarda copias de lo que se usa seguido, dentro del procesador.", "Hay tres niveles: L1 (rápida y pequeña), L2 y L3 (compartida).", "Más del 95 % de los accesos se resuelven en la caché.", "Funciona porque los programas reusan datos y usan datos vecinos."]
    },
    {
      id: "4-8", t: "Arquitecturas: x86 y ARM; 32 y 64 bits", d: "Por qué un celular y una PC usan chips distintos.", min: 35,
      preg: "¿Por qué no puedes instalar directamente un programa de Windows en tu celular Android?",
      obj: ["Explicar qué es una arquitectura de procesador.", "Comparar x86 y ARM.", "Explicar la diferencia entre 32 y 64 bits."],
      txt: `Cada familia de procesadores entiende su propio **juego de instrucciones**: su propio lenguaje máquina. Ese «idioma» y sus reglas forman la **[[arquitectura]]** del procesador. Un programa compilado para una arquitectura no funciona directamente en otra, igual que un libro en japonés no lo puede leer quien solo habla español.

## x86: la de las PC
La arquitectura **[[x86]]** nació con el Intel 8086 en 1978 y la usan los procesadores **Intel y AMD** de casi todas las PC de escritorio y laptops con Windows o Linux. Ha crecido durante décadas manteniendo la **compatibilidad**: un programa de hace 30 años puede funcionar todavía. Su versión actual de 64 bits se llama x86-64 o x64.

Tiene instrucciones muy variadas y potentes, y sus procesadores destacan en rendimiento, aunque tradicionalmente consumen más energía.

## ARM: la de los celulares
La arquitectura **[[ARM]]** se diseñó desde el principio para **gastar poca energía**. La usan casi todos los **celulares y tablets**, muchos aparatos embebidos, las computadoras Apple con chips M y cada vez más laptops con Windows y servidores. La empresa ARM no fabrica chips: vende el diseño y otras empresas (Apple, Qualcomm, Samsung, MediaTek…) hacen los suyos.

| | x86 | ARM |
|---|---|---|
| Dónde | PC de escritorio y laptops tradicionales | Celulares, tablets, Mac recientes, embebidos |
| Fortaleza | Rendimiento y compatibilidad con programas antiguos | Eficiencia energética |
| Fabricantes | Intel, AMD | Apple, Qualcomm, Samsung, MediaTek y otros |

Hoy las diferencias se han acortado: hay chips ARM muy potentes y chips x86 muy eficientes. Para usar programas de otra arquitectura existen **emuladores** o traductores (lección 12.9).

## 32 y 64 bits
El número de bits indica el tamaño de los **registros** y de las direcciones de memoria con que trabaja el procesador.
- Con **32 bits** se pueden numerar 2³² direcciones: unos **4 GB de memoria**. Por eso las computadoras de 32 bits no podían usar más de 4 GB de RAM.
- Con **64 bits** el límite teórico es de unos **16 millones de terabytes**: más de lo que cualquier computadora tendrá en mucho tiempo.

Además, los registros de 64 bits manejan números más grandes de una sola vez. Hoy prácticamente todos los procesadores, sistemas y programas son de 64 bits; Windows 11 ya solo existe en 64 bits.

?> Al descargar un programa, a veces debes elegir «x64» (PC con Intel o AMD) o «ARM64» (equipos con procesador ARM). Si eliges la versión equivocada, no se instalará o funcionará más lento.`,
      form: [["Direcciones de memoria = 2^(bits de dirección)", "Con 32 bits: 2³² ≈ 4 300 millones de direcciones ≈ 4 GiB de memoria."]],
      fig: "soc", figTxt: "Los chips ARM de los celulares reúnen muchas funciones en un solo SoC.",
      vida: "Cuando Apple cambió sus Mac de procesadores Intel (x86) a sus chips M (ARM) en 2020, usó un traductor llamado Rosetta para que los programas antiguos siguieran funcionando mientras los desarrolladores los adaptaban.",
      ej: { enun: "¿Cuántas direcciones de memoria se pueden numerar con 32 bits y cuánta RAM es eso?", pasos: ["Con 32 bits hay 2³² combinaciones.", "2³² = 4 294 967 296 direcciones.", "Si cada dirección es un byte: 4 294 967 296 bytes = 4 GiB."], res: "Unos 4 GB: el límite de RAM de los sistemas de 32 bits." },
      act: "En Windows ve a Configuración → Sistema → Información y busca «Tipo de sistema»: dirá si es de 64 bits y si el procesador es x64 o ARM. En tu celular busca el modelo de su chip.",
      err: ["Pensar que ARM es «peor»: es otra arquitectura, y hay chips ARM muy potentes.", "Instalar la versión de 32 bits de un programa en un sistema de 64 bits sin necesidad.", "Creer que 64 bits es el doble de rápido que 32: amplía la memoria y el tamaño de los números, no duplica la velocidad."],
      quiz: [
        { t: "om", p: "¿Qué arquitectura usan casi todas las PC con Windows de Intel y AMD?", o: ["x86", "ARM", "Z3", "Ninguna"], c: 0, e: "Su versión de 64 bits es x86-64." },
        { t: "om", p: "¿Cuál es la principal fortaleza de ARM?", o: ["La eficiencia energética", "Ser la más antigua", "No necesitar memoria", "Usar válvulas"], c: 0, e: "Por eso domina en celulares." },
        { t: "om", p: "¿Cuánta RAM puede usar como máximo un sistema de 32 bits?", o: ["Unos 4 GB", "Unos 16 GB", "Ilimitada", "1 MB"], c: 0, e: "2³² direcciones ≈ 4 GB." },
        { t: "vf", p: "Un programa compilado para x86 funciona directamente en un procesador ARM.", c: false, e: "Necesita recompilarse o un traductor/emulador." },
        { t: "om", p: "La arquitectura de un procesador es…", o: ["Su juego de instrucciones y reglas", "El tamaño de su ventilador", "Su color", "Su precio"], c: 0, e: "Es el «idioma» que entiende." }
      ],
      res: ["La arquitectura es el juego de instrucciones que entiende un procesador.", "x86 (Intel y AMD) domina en PC y destaca por compatibilidad.", "ARM domina en celulares y destaca por eficiencia.", "Con 32 bits el límite de memoria es de unos 4 GB; con 64 bits es enorme.", "Hoy casi todo es de 64 bits."]
    },
    {
      id: "4-9", t: "Calor, consumo y turbo", d: "Por qué se calienta y qué es el «throttling».", min: 30,
      preg: "¿Por qué tu laptop se calienta y suena el ventilador cuando juegas o editas video?",
      obj: ["Explicar por qué el procesador produce calor.", "Explicar qué es el throttling y el turbo.", "Reconocer temperaturas normales y peligrosas."],
      txt: `Cada vez que un transistor cambia de estado, mueve un poquito de carga eléctrica y parte de esa energía se convierte en **calor**. Multiplica eso por miles de millones de transistores cambiando miles de millones de veces por segundo, y el procesador se vuelve una pequeña estufa.

## ¿Cuánto consume?
| Procesador | Consumo típico a plena carga |
|---|---|
| Celular | 3–10 W |
| Laptop delgada | 15–30 W |
| PC de escritorio de gama media | 65–125 W |
| PC de gama alta | 150–250 W |

Todo ese consumo termina convertido en calor, concentrado en un chip del tamaño de una uña. Por eso hace falta un sistema de [[refrigeración]]: disipador, [[ventilador]] y [[pasta térmica]] (lección 9.6). Los fabricantes indican el **[[TDP]]**, una guía del calor que debe poder retirar el sistema de enfriamiento.

## El consumo crece rápido con la velocidad
Para subir la frecuencia, el procesador necesita **más voltaje**, y el consumo crece aproximadamente con el **cuadrado** del voltaje. Por eso, subir de 4 a 5 GHz puede aumentar el consumo mucho más de un 25 %. Esa es la razón por la que la frecuencia se estancó (lección 4.5).

## Turbo: correr cuando se puede
Un procesador moderno ajusta su velocidad cientos de veces por segundo:
- Sin carga, **baja** la frecuencia y el voltaje para ahorrar energía.
- Con una tarea pesada, sube al **turbo** mientras la temperatura y la energía lo permitan.

## Throttling: frenar para no quemarse
Si la temperatura sube demasiado (por lo general, unos **95–100 °C**), el procesador **reduce su velocidad** automáticamente para protegerse. A esto se le llama **[[throttling]]** (estrangulamiento térmico). Si aun así sigue subiendo, el equipo **se apaga** de golpe para evitar daños.

| Temperatura del procesador | Situación |
|---|---|
| 30–50 °C | En reposo: normal |
| 60–85 °C | Con carga pesada: normal |
| 90–100 °C | Muy caliente: probablemente esté frenando |
| Se apaga solo | Protección extrema: revisa el enfriamiento |

## Por qué importa en la práctica
Un procesador potente con mal enfriamiento puede rendir **menos** que uno modesto bien enfriado, porque pasa el tiempo frenado. El polvo, los ventiladores tapados o la pasta térmica seca son causas muy comunes de lentitud en computadoras de varios años (módulo 16).

?> Las laptops delgadas tienen poco espacio para enfriar: por eso un mismo procesador rinde menos en una laptop delgada que en una más gruesa o en una PC de escritorio.`,
      fig: "aire", figTxt: "El calor del procesador pasa al disipador y el aire lo saca del gabinete.",
      vida: "No uses la laptop sobre la cama o una almohada: tapas las rejillas de ventilación, sube la temperatura, el procesador frena y todo va más lento (y la batería sufre).",
      ej: { enun: "Tu laptop va rápida los primeros 5 minutos de un juego y luego baja mucho. ¿Qué pasa?", pasos: ["Al principio el procesador está frío y trabaja en turbo.", "La temperatura sube hasta el límite (por ejemplo, 95 °C).", "El procesador reduce su frecuencia para no pasar el límite: throttling.", "Solución: limpiar rejillas y ventiladores, usarla sobre una superficie dura o con base enfriadora."], res: "Es throttling por calor: mejorar el enfriamiento recupera el rendimiento." },
      act: "Instala un programa de monitoreo de temperatura (o usa el que trae tu sistema) y anota la temperatura del procesador en reposo y después de 5 minutos con un video o un juego.",
      err: ["Pensar que el procesador está roto porque se calienta: es normal que llegue a 80 °C con carga.", "Ignorar que el equipo se apague solo: es una protección y hay que revisar el enfriamiento.", "Tapar las rejillas de ventilación de una laptop."],
      quiz: [
        { t: "om", p: "¿Por qué se calienta el procesador?", o: ["Porque la energía que usan los transistores al cambiar se convierte en calor", "Porque el monitor lo calienta", "Por los virus", "Por la luz del cuarto"], c: 0, e: "Todo su consumo termina en calor." },
        { t: "om", p: "¿Qué es el throttling?", o: ["Reducir la velocidad para no sobrecalentarse", "Aumentar la velocidad", "Un tipo de RAM", "Un programa"], c: 0, e: "Es una protección automática." },
        { t: "om", p: "¿Qué temperatura del procesador es normal con carga pesada?", o: ["60–85 °C", "150 °C", "0 °C", "300 °C"], c: 0, e: "Por encima de 90 °C probablemente esté frenando." },
        { t: "vf", p: "Un procesador potente mal enfriado puede rendir menos que uno modesto bien enfriado.", c: true, e: "Porque pasa el tiempo frenado." },
        { t: "om", p: "¿Qué hace el procesador cuando no tiene carga?", o: ["Baja la frecuencia y el voltaje para ahorrar energía", "Se apaga", "Sube al turbo", "Borra la memoria"], c: 0, e: "Ajusta su velocidad constantemente." }
      ],
      res: ["El trabajo de los transistores produce calor.", "Un procesador de PC puede consumir de 65 a más de 200 W.", "El turbo sube la velocidad mientras la temperatura lo permite.", "El throttling reduce la velocidad para no sobrecalentarse.", "El polvo y la pasta seca causan lentitud por calor."]
    },
    {
      id: "4-10", t: "Cómo leer y comparar procesadores", d: "Nombres de modelos, generaciones y pruebas de rendimiento.", min: 40,
      preg: "«Core i5-14400», «Ryzen 7 7700X», «M3»… ¿qué significan esos nombres?",
      obj: ["Interpretar los nombres comerciales de los procesadores.", "Comparar procesadores con criterios correctos.", "Elegir un procesador adecuado para un uso."],
      txt: `Los nombres de los procesadores parecen códigos secretos, pero siguen un patrón. Los fabricantes cambian sus nombres de vez en cuando, así que aquí verás la **lógica general**; antes de comprar, revisa siempre la ficha oficial del modelo.

## Intel Core
Ejemplo: **Core i5-14400F**
- **i3, i5, i7, i9** (o Core 3, 5, 7, 9 en nombres recientes): la **gama**. A mayor número, más núcleos, caché y velocidad.
- **14**: la **generación**. Una generación más nueva suele ser más eficiente.
- **400**: el modelo dentro de la generación.
- **Letras finales**: K (se puede acelerar), F (sin gráficos integrados), H o U (para laptops: H más potente, U de bajo consumo).

## AMD Ryzen
Ejemplo: **Ryzen 7 7700X**
- **3, 5, 7, 9**: la gama.
- **7**: la generación (el primer dígito del número).
- **700**: el modelo.
- **X** (más frecuencia), **G** (con gráficos integrados potentes), **X3D** (caché extra, ideal para juegos).

## Apple y celulares
Apple usa nombres como **M1, M2, M3** (más alto, más nuevo) con variantes **Pro, Max y Ultra** (más núcleos y gráficos). En celulares verás Snapdragon, Dimensity, Exynos o la serie A de Apple.

## Qué mirar para comparar
1. **Generación:** entre dos gamas iguales, la más nueva suele ganar.
2. **Núcleos e hilos:** importan para edición, video y multitarea pesada.
3. **Frecuencia turbo:** importa para juegos y programas que usan pocos núcleos.
4. **Caché L3:** ayuda especialmente en juegos.
5. **Gráficos integrados:** si no tendrás tarjeta gráfica, el procesador **debe** tenerlos (en Intel, evita los terminados en F).
6. **Consumo (TDP):** define el enfriamiento y la fuente que necesitas.
7. **Plataforma:** el procesador debe ser compatible con la [[tarjeta madre]] y su [[zócalo]] (lección 7.8).

## Pruebas de rendimiento
La mejor forma de comparar es mirar **pruebas de rendimiento** (en inglés, *benchmarks*) en reseñas independientes: miden cuánto tardan procesadores distintos en tareas reales (exportar un video, comprimir archivos, cuadros por segundo en juegos). Compara siempre la **misma prueba**.

| Uso | Recomendación orientativa |
|---|---|
| Oficina, estudio, internet | Gama básica o media reciente (i3/i5, Ryzen 3/5) con gráficos integrados |
| Juegos | Gama media o alta con buena frecuencia; la tarjeta gráfica importa más |
| Edición de video y 3D | Gama alta con muchos núcleos |

?> Un procesador de gama media reciente suele superar a uno de gama alta de hace varias generaciones, y cuesta menos.`,
      fig: "nucleos", figTxt: "Núcleos, caché y frecuencia son las cifras clave de un procesador.",
      vida: "Si ves una laptop barata con un procesador «i7», revisa la generación: un i7 de hace 8 años puede ser más lento que un i5 actual, y mucho menos eficiente.",
      ej: { enun: "Para una PC de estudio sin tarjeta gráfica, ¿cuál conviene: un Core i5 de generación reciente terminado en F o uno igual sin F?", pasos: ["La letra F indica que no tiene gráficos integrados.", "Sin tarjeta gráfica, la PC no podría mostrar imagen.", "El modelo sin F incluye gráficos integrados."], res: "Conviene el modelo sin F: sin gráficos integrados ni tarjeta gráfica no hay imagen." },
      act: "Busca el nombre exacto de tu procesador (Configuración → Sistema → Información) y descifra su gama, generación y letras. Después busca una reseña con pruebas de rendimiento.",
      err: ["Comparar solo los GHz o solo los núcleos.", "Comprar un procesador terminado en F sin tener tarjeta gráfica.", "Comparar un modelo de laptop (U) con uno de escritorio sin saber que consume y rinde distinto."],
      quiz: [
        { t: "om", p: "En «Core i5-14400», ¿qué indica el 14?", o: ["La generación", "Los núcleos", "Los GHz", "El precio"], c: 0, e: "Los primeros dígitos indican la generación." },
        { t: "om", p: "En Intel, un modelo terminado en F…", o: ["No tiene gráficos integrados", "Es para laptops", "Tiene más caché", "Es más antiguo"], c: 0, e: "Necesita tarjeta gráfica para dar imagen." },
        { t: "om", p: "¿Cuál es la mejor forma de comparar dos procesadores?", o: ["Pruebas de rendimiento independientes en tareas reales", "El color de la caja", "Solo los GHz", "El nombre más largo"], c: 0, e: "Comparando la misma prueba." },
        { t: "vf", p: "Un procesador de gama media reciente puede superar a uno de gama alta antiguo.", c: true, e: "Las generaciones nuevas mejoran el trabajo por ciclo y la eficiencia." },
        { t: "om", p: "Para juegos, ¿qué pieza suele importar más que el procesador?", o: ["La tarjeta gráfica", "El teclado", "La impresora", "La pila de la placa"], c: 0, e: "La GPU dibuja el juego (módulo 8)." }
      ],
      res: ["Los nombres indican gama, generación, modelo y variantes.", "En Intel, F significa sin gráficos integrados; en AMD, G significa con gráficos potentes.", "Compara generación, núcleos, turbo, caché, gráficos y consumo.", "Usa pruebas de rendimiento independientes.", "Elige según tu uso y la compatibilidad con la placa."]
    }
  ]
});
