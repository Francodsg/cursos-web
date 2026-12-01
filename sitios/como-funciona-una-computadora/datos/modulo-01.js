// M1. Qué es una computadora y su historia
registrarModulo({
  id: "m1", n: 1, nivel: 1, titulo: "Qué es una computadora y su historia", quizMin: 25, quizN: 15,
  objetivo: "Definir una computadora por sus cuatro funciones, distinguir hardware y software y recorrer su historia desde el ábaco hasta el teléfono inteligente.",
  clave: "computadora historia hardware software entrada salida proceso almacenamiento babbage turing eniac",
  actividades: ["Clasificar 15 aparatos de tu casa según las cuatro funciones: ¿cuál es su entrada, su proceso, su salida y dónde guardan datos?", "Ordenar los hitos de la [línea de tiempo](#/linea-de-tiempo) y elegir el invento que te parezca más importante, explicando por qué.", "Hacer una lista de las computadoras embebidas que usas en un día normal."],
  ejemplos: ["El ENIAC (1945) pesaba unas 27 toneladas, ocupaba un salón entero y hacía unas 5 000 sumas por segundo; un celular actual hace miles de millones.", "Un cajero automático: la tarjeta y el teclado son entrada, su computadora procesa, la pantalla y el dinero son salida y el banco guarda tu saldo."],
  sims: [], calcs: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min) elegidas al azar de las lecciones. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena estos inventos del más antiguo al más reciente.", o: ["Ábaco", "Máquina analítica de Babbage", "ENIAC", "Microprocesador", "Teléfono inteligente"], e: "Ábaco (≈ 2500 a. C.), máquina analítica (1837), ENIAC (1945), microprocesador (1971) y teléfono inteligente (2007).", lec: "1-8" },
    { t: "om", p: "¿Qué tienen en común un microondas, un auto moderno y un cajero automático?", o: ["Todos tienen computadoras embebidas", "Todos usan Windows", "Todos tienen tarjeta gráfica", "Ninguno procesa datos"], c: 0, e: "Todos llevan computadoras pequeñas dentro que reciben datos, los procesan y producen una salida.", lec: "1-2" },
    { t: "vf", p: "Ada Lovelace escribió un programa para una máquina que nunca llegó a construirse.", c: true, e: "Su algoritmo para la máquina analítica de Babbage se publicó en 1843; la máquina nunca se terminó.", lec: "1-5" },
    { t: "om", p: "¿Qué pieza sustituyó a las válvulas de vacío en la segunda generación de computadoras?", o: ["El transistor", "El disco duro", "El mouse", "La tarjeta perforada"], c: 0, e: "El transistor (1947) era más pequeño, frío y confiable que las válvulas.", lec: "1-7" }
  ],
  lecciones: [
    {
      id: "1-1", t: "¿Qué es una computadora?", d: "Entrada, proceso, almacenamiento y salida; una receta de cocina como programa.", min: 30,
      preg: "Una calculadora, un celular y una laptop… ¿son todas computadoras? ¿Qué las hace iguales?",
      obj: ["Definir qué es una computadora con sus cuatro funciones.", "Identificar la entrada, el proceso, la salida y el almacenamiento en un aparato real.", "Explicar qué es un programa usando el ejemplo de una receta."],
      txt: `Una [[computadora]] es una máquina que **recibe datos, los procesa siguiendo instrucciones, los guarda y entrega resultados**. Esa definición sirve para una supercomputadora del tamaño de un estadio y para el chip de tu lavadora. Lo que cambia es la velocidad y el tamaño, no la idea.

## Las cuatro funciones
| Función | Qué hace | Ejemplos |
|---|---|---|
| **[[Entrada]]** | Recibe datos del exterior | teclado, mouse, micrófono, cámara, pantalla táctil, red |
| **Proceso** | Transforma los datos siguiendo instrucciones | el procesador ([[CPU]]) |
| **Salida** | Muestra o envía el resultado | pantalla, bocinas, impresora, vibración |
| **[[Almacenamiento]]** | Guarda datos e instrucciones | [[memoria RAM]], disco, SSD |

Piensa en escribir un mensaje en tu celular: las letras que tocas son **entrada**; el procesador decide qué letra tocaste, la agrega al texto y la acomoda en la pantalla (**proceso**); la pantalla te muestra el mensaje (**salida**) y el texto queda guardado aunque cierres la aplicación (**almacenamiento**).

## La receta de cocina
Una computadora por sí sola no «sabe» hacer nada. Necesita un [[programa]]: una lista de instrucciones precisas. Es como una receta:

- Los **ingredientes** son los datos de entrada.
- Los **pasos de la receta** son el programa.
- El **cocinero** que sigue los pasos es el procesador.
- La **mesa de trabajo** donde pones lo que estás usando es la memoria RAM.
- La **alacena** donde guardas todo para otro día es el almacenamiento.
- El **platillo terminado** es la salida.

Esta comparación nos acompañará todo el curso.

## ¿Qué la hace especial?
Una licuadora también recibe algo, lo transforma y entrega un resultado, pero hace **siempre lo mismo**. Una computadora es **programable**: con otro programa, la misma máquina deja de ser una calculadora y se convierte en reproductor de música, máquina de escribir o consola de videojuegos. Además es **rapidísima** (miles de millones de operaciones por segundo) y **no se cansa ni se equivoca** si el programa es correcto.

?> Una computadora hace exactamente lo que el programa le dice, ni más ni menos. Si el programa tiene un error, la computadora repetirá ese error a toda velocidad.

## La información es digital
Por dentro, todo —letras, fotos, música— se guarda como números, y esos números se escriben solo con ceros y unos. Lo verás en el módulo 2.`,
      fig: "ipo", figTxt: "Las cuatro funciones de cualquier computadora.",
      vida: "Cuando pagas con tarjeta en una tienda, la terminal recibe los datos de tu tarjeta (entrada), los envía y procesa, guarda el registro de la venta (almacenamiento) e imprime el ticket (salida). Es una computadora completa.",
      ej: { enun: "Analiza una consola de videojuegos con las cuatro funciones.", pasos: ["Entrada: el control (botones y palancas) y la conexión a internet.", "Proceso: su procesador y su tarjeta gráfica calculan el juego.", "Salida: el televisor muestra la imagen y las bocinas el sonido; el control vibra.", "Almacenamiento: el SSD guarda los juegos y la RAM lo que se usa en este momento."], res: "La consola es una computadora especializada en juegos." },
      act: "Elige tres aparatos de tu casa (por ejemplo, el control remoto de la tele, el refrigerador y el celular) y escribe una tabla con su entrada, proceso, salida y almacenamiento. ¿Alguno no guarda nada?",
      err: ["Creer que la computadora «piensa» o «entiende»: solo sigue instrucciones muy rápido.", "Confundir memoria RAM con almacenamiento: la RAM es la mesa de trabajo y se borra al apagar; el almacenamiento es la alacena.", "Pensar que solo son computadoras las laptops y las de escritorio."],
      quiz: [
        { t: "om", p: "¿Cuáles son las cuatro funciones de una computadora?", o: ["Entrada, proceso, salida y almacenamiento", "Encender, apagar, reiniciar y suspender", "Teclado, mouse, pantalla e impresora", "Leer, escribir, borrar y copiar"], c: 0, e: "Toda computadora recibe, procesa, guarda y entrega datos." },
        { t: "om", p: "En la comparación con la cocina, el procesador es…", o: ["El cocinero", "La alacena", "La receta", "El platillo"], c: 0, e: "El procesador sigue los pasos de la receta (el programa)." },
        { t: "om", p: "¿Cuál de estos es un dispositivo de salida?", o: ["La impresora", "El micrófono", "El teclado", "La cámara"], c: 0, e: "La impresora entrega el resultado al exterior." },
        { t: "vf", p: "Una computadora puede hacer tareas muy distintas cambiando de programa.", c: true, e: "Ser programable es lo que la distingue de una máquina de una sola función." },
        { t: "om", p: "¿Qué es un programa?", o: ["Una lista de instrucciones precisas", "Una pieza de metal", "Un tipo de pantalla", "Un cable"], c: 0, e: "Como una receta, dice paso a paso qué hacer." }
      ],
      res: ["Una computadora recibe datos, los procesa, los guarda y entrega resultados.", "Sus cuatro funciones son entrada, proceso, salida y almacenamiento.", "Un programa es una lista de instrucciones, como una receta.", "Es programable: con otro programa hace otra tarea.", "Por dentro, toda la información se guarda como números de ceros y unos."]
    },
    {
      id: "1-2", t: "Computadoras escondidas a tu alrededor", d: "Microondas, auto, cajero, lavadora, celular, consola.", min: 25,
      preg: "¿Cuántas computadoras crees que hay en tu casa? Cuenta otra vez… seguramente son muchas más.",
      obj: ["Reconocer computadoras embebidas en aparatos cotidianos.", "Diferenciar una computadora de uso general de una embebida."],
      txt: `Cuando decimos «computadora» pensamos en una laptop o una PC de escritorio. Pero la mayoría de las computadoras del mundo **no tienen teclado ni pantalla grande**: están escondidas dentro de otros aparatos. Se llaman computadoras **[[embebida|embebidas]]**.

## Un recorrido por tu casa
| Aparato | Qué hace su computadora |
|---|---|
| Microondas | Lee los botones, cuenta el tiempo, controla la potencia y hace sonar la alarma. |
| Lavadora | Elige el programa de lavado, mide el agua y controla el motor. |
| Televisor inteligente | Decodifica el video, ejecuta aplicaciones y se conecta a internet. |
| Router | Dirige los datos de internet a cada aparato de la casa. |
| Control remoto | Convierte cada botón en un código de luz infrarroja. |
| Refrigerador moderno | Mide la temperatura y enciende el compresor cuando hace falta. |
| Juguetes y relojes | Cuentan pasos, muestran la hora, reproducen sonidos. |

## Fuera de casa
- Un **auto** moderno tiene decenas de pequeñas computadoras: controlan el motor, los frenos antibloqueo, las bolsas de aire, el tablero y la radio.
- Un **cajero automático**, un **semáforo inteligente**, una **caja registradora**, una **máquina expendedora** y un **elevador** también tienen la suya.
- Los **aviones** y los **trenes** llevan muchas, y muy confiables.

## Uso general frente a uso específico
Tu laptop o tu celular son computadoras de **uso general**: puedes instalarles miles de programas distintos. Una computadora embebida es de **uso específico**: hace una sola tarea, casi siempre con un programa grabado de fábrica en un chip (el [[firmware]]). Por eso suelen ser pequeñas, baratas y gastar muy poca energía.

Muchas usan un [[microcontrolador]]: una computadora completa (procesador, memoria y entradas y salidas) en un solo chip del tamaño de una uña.

## Todas siguen la misma idea
Aunque no lo parezca, cada una tiene entrada (botones, sensores), proceso (su chip), salida (motores, luces, sonidos) y almacenamiento (su memoria). Tu microondas es, en el fondo, primo lejano de tu laptop.

+> Una casa típica puede tener más de 20 computadoras si contamos todos los aparatos con chips: celulares, televisores, consolas, router, electrodomésticos, juguetes y focos inteligentes.

## ¿Por qué importa saberlo?
Porque muchas fallas, actualizaciones y riesgos de seguridad también afectan a estos aparatos. Un televisor o una cámara conectados a internet son computadoras y deben actualizarse y protegerse igual que tu laptop (módulo 14).`,
      fig: "ipo", figTxt: "Un microondas también tiene entrada (botones), proceso (chip), salida (luz, motor, timbre) y almacenamiento (su memoria).",
      vida: "Las «actualizaciones de software» que recibe tu televisor o tu auto son nuevas versiones del programa de su computadora embebida. Igual que en el celular, corrigen errores o fallas de seguridad.",
      ej: { enun: "Analiza un semáforo inteligente con las cuatro funciones.", pasos: ["Entrada: sensores en el pavimento o cámaras que detectan autos, y el botón de peatones.", "Proceso: un microcontrolador decide cuándo cambiar de color.", "Salida: las luces roja, amarilla y verde, y el sonido para personas ciegas.", "Almacenamiento: el programa con los tiempos de cada fase."], res: "El semáforo es una computadora embebida de uso específico." },
      act: "Haz un inventario: recorre tu casa y anota todos los aparatos que creas que tienen una computadora dentro. ¿Llegaste a 10? ¿A 20?",
      err: ["Creer que un aparato sin pantalla no tiene computadora.", "Pensar que las computadoras embebidas no necesitan actualizaciones ni seguridad.", "Confundir un aparato eléctrico simple (como un foco común o una plancha antigua) con uno que sí tiene chip."],
      quiz: [
        { t: "om", p: "¿Cómo se llama una computadora escondida dentro de otro aparato?", o: ["Embebida", "Portátil", "Servidor", "Supercomputadora"], c: 0, e: "Se llama computadora embebida." },
        { t: "om", p: "¿Qué es un microcontrolador?", o: ["Una computadora completa en un solo chip", "Un control remoto", "Un tipo de monitor", "Un programa de oficina"], c: 0, e: "Reúne procesador, memoria y entradas y salidas en un chip." },
        { t: "vf", p: "Un auto moderno puede tener decenas de computadoras.", c: true, e: "Controlan motor, frenos, bolsas de aire, tablero y más." },
        { t: "om", p: "Una computadora de uso general se distingue porque…", o: ["Puede ejecutar muchos programas distintos", "Solo sirve para una tarea", "No tiene procesador", "No necesita energía"], c: 0, e: "Laptops y celulares son de uso general." },
        { t: "om", p: "En un microondas, ¿qué es la salida?", o: ["La luz, el motor del plato y la alarma", "Los botones", "El reloj interno", "El cable"], c: 0, e: "La salida es lo que el aparato produce hacia el exterior." }
      ],
      res: ["La mayoría de las computadoras están escondidas dentro de otros aparatos.", "Se llaman computadoras embebidas y suelen usar un microcontrolador.", "Son de uso específico: hacen una sola tarea con un programa de fábrica.", "Laptops y celulares son de uso general: aceptan muchos programas.", "Los aparatos conectados también necesitan actualizaciones y seguridad."]
    },
    {
      id: "1-3", t: "Hardware y software", d: "El cuerpo y las ideas; el firmware como algo intermedio.", min: 25,
      preg: "Si se te cae el celular y se rompe la pantalla, ¿se rompieron también tus fotos?",
      obj: ["Distinguir hardware, software y firmware con ejemplos.", "Explicar cómo dependen uno del otro."],
      txt: `Una computadora tiene dos mitades que no pueden vivir separadas: el **[[hardware]]** y el **[[software]]**.

## Hardware: lo que puedes tocar
El hardware son las **partes físicas**: el procesador, la memoria, el disco, la tarjeta madre, la pantalla, el teclado, los cables. Se puede ver, tocar, pesar… y romper. Si se te cae el celular y se estrella la pantalla, falló el hardware.

## Software: las instrucciones
El software son los **programas y los datos**: el sistema operativo, el navegador, los juegos, tus fotos y documentos. No se puede tocar; es información guardada como ceros y unos. Si una aplicación se traba o tiene un virus, el problema es de software.

Una comparación útil: el hardware es como un **piano** y el software es la **partitura**. El piano sin partitura no toca música por sí solo; la partitura sin piano no suena. Necesitas los dos.

## Firmware: en medio de los dos
El **[[firmware]]** es un software especial grabado en un chip del propio hardware para controlarlo desde lo más básico. Ejemplos:
- La [[UEFI]] (antes BIOS) de la tarjeta madre, que despierta a la computadora al encenderla.
- El programa interno de un SSD, de un router o de un control de videojuegos.

Casi nunca lo ves, pero a veces se actualiza para corregir errores.

## Las capas
Podemos imaginar la computadora como un edificio de capas:

1. **Hardware** en la base.
2. **Firmware**, que lo pone en marcha.
3. **[[Sistema operativo]]** (Windows, Linux, Android…), que administra todo.
4. **Aplicaciones**: navegador, editor, juegos.
5. **Tú**, el usuario.

Cada capa usa los servicios de la de abajo. Tu juego no habla directamente con la tarjeta gráfica: le pide al sistema operativo, que usa un [[controlador]], que le da órdenes al hardware.

## ¿Y tus fotos?
Volviendo a la pregunta inicial: si se rompe la pantalla (hardware), tus fotos (software, datos) probablemente siguen guardadas en la memoria del celular. Pero si se daña el chip donde están guardadas, sí podrías perderlas. Por eso existen los **respaldos** (lección 14.7).

?> ¿Hardware o software? Pregúntate: «¿lo puedo tocar?». Si sí, es hardware. Si es algo que se instala, se descarga o se borra, es software.`,
      fig: "capas", figTxt: "Las capas de una computadora: cada una usa los servicios de la de abajo.",
      vida: "Cuando llevas tu computadora a reparar, el técnico primero averigua si el problema es de hardware (una pieza dañada) o de software (un programa o el sistema). Formatear arregla problemas de software, pero nunca un disco roto.",
      ej: { enun: "Clasifica: teclado, Windows, una foto, la memoria RAM, la UEFI, un videojuego.", pasos: ["Teclado y memoria RAM: se pueden tocar → hardware.", "Windows, la foto y el videojuego: se instalan o se guardan → software (la foto es un dato).", "La UEFI: programa grabado en un chip de la placa → firmware."], res: "Dos piezas de hardware, tres de software y una de firmware." },
      act: "Escribe dos columnas, «hardware» y «software», y acomoda en ellas 10 cosas de tu computadora o celular. Después busca en la configuración de tu celular la versión de su sistema y de su firmware.",
      err: ["Decir que un programa lento «es culpa de la computadora» sin distinguir si es hardware o software.", "Creer que formatear repara piezas dañadas.", "Pensar que el firmware no se puede actualizar."],
      quiz: [
        { t: "om", p: "¿Cuál de estos es hardware?", o: ["El disco duro", "El navegador", "Una canción en MP3", "Linux"], c: 0, e: "El disco duro es una pieza física." },
        { t: "om", p: "¿Cuál de estos es software?", o: ["El sistema operativo", "La fuente de poder", "El monitor", "El mouse"], c: 0, e: "El sistema operativo es un programa." },
        { t: "om", p: "¿Qué es el firmware?", o: ["Software grabado en un chip que controla el hardware", "Una pieza de plástico", "Un antivirus", "Una red wifi"], c: 0, e: "Como la UEFI de la placa." },
        { t: "vf", p: "Una aplicación habla directamente con la tarjeta gráfica, sin pasar por el sistema operativo.", c: false, e: "Normalmente pide los servicios al sistema operativo y a los controladores." },
        { t: "om", p: "En la comparación del piano, el software es…", o: ["La partitura", "El piano", "El pianista cansado", "La silla"], c: 0, e: "El hardware es el piano; el software, la partitura." }
      ],
      res: ["El hardware son las partes físicas; el software, los programas y los datos.", "Se necesitan mutuamente, como el piano y la partitura.", "El firmware es software grabado en un chip que controla el hardware.", "La computadora funciona por capas: hardware, firmware, sistema operativo, aplicaciones y usuario.", "Formatear arregla software, no piezas dañadas."]
    },
    {
      id: "1-4", t: "Antes de la electricidad", d: "Ábaco, Pascalina, Leibniz y el telar de Jacquard.", min: 30,
      preg: "¿Cómo hacían las cuentas los comerciantes hace 2 000 años, sin calculadora ni electricidad?",
      obj: ["Describir las primeras herramientas de cálculo.", "Explicar por qué el telar de Jacquard es antepasado de los programas."],
      txt: `La historia de la computadora empieza mucho antes de la electricidad, con una necesidad muy humana: **contar y hacer cuentas sin equivocarse**.

## El ábaco
Hace unos 4 500 años, en Mesopotamia, se hacían cuentas moviendo piedritas sobre tablas con líneas. De ahí viene la palabra «cálculo», que en latín significa piedrita. Después aparecieron los [[ábaco|ábacos]] de cuentas en varillas, usados en China, Japón, Roma y también en América (la *yupana* de los incas o los sistemas mayas). Un ábaco no calcula solo: **guarda** los números mientras la persona hace las operaciones. Es una especie de memoria externa.

## La Pascalina (1642)
El francés Blaise Pascal, con 19 años, construyó una caja con engranes para ayudar a su padre, que era recaudador de impuestos. Cada rueda tenía los dígitos del 0 al 9; al pasar del 9 al 0, la rueda empujaba a la siguiente un diente, como el cuentakilómetros de un auto. ¡Era el [[acarreo]] automático! Podía sumar y restar.

## Leibniz y el binario
El alemán Gottfried Leibniz mejoró la idea en 1673 con una máquina que también multiplicaba y dividía. Años después estudió y describió el **[[sistema binario]]**, que usa solo 0 y 1. No imaginaba que, casi 300 años después, todas las computadoras usarían ese sistema.

## El telar de Jacquard (1804)
En Francia, Joseph Marie Jacquard inventó un telar que tejía dibujos complicados de forma automática. ¿Cómo sabía qué hilos levantar? Leía **tarjetas perforadas**: donde había un agujero, una aguja pasaba y levantaba un hilo; donde no, no. Cambiando las tarjetas, el mismo telar tejía otro dibujo.

Fíjate en las dos ideas que aparecen aquí:
1. **Agujero o no agujero**: dos estados, como el 1 y el 0.
2. **Cambiar las tarjetas cambia lo que hace la máquina**: eso es, en el fondo, un **programa**.

| Herramienta | Año | Qué aportó |
|---|---|---|
| Ábaco | ≈ 2500 a. C. | Guardar números mientras se calcula |
| Pascalina | 1642 | Sumar con engranes y acarreo automático |
| Máquina de Leibniz | 1673 | Multiplicar; estudio del binario |
| Telar de Jacquard | 1804 | Instrucciones intercambiables en tarjetas |

## Las tarjetas perforadas siguieron vivas
Más de un siglo después, en 1890, Herman Hollerith procesó el censo de Estados Unidos con tarjetas perforadas y máquinas eléctricas; su empresa daría origen a IBM. Hasta los años setenta, muchos programadores todavía escribían sus programas en tarjetas perforadas.`,
      fig: "historia", figTxt: "Algunos hitos de la historia de la computación.",
      vida: "Cuando ves los números de un cuentakilómetros mecánico girar y «llevarse uno» al pasar de 9 a 0, estás viendo la misma idea de la Pascalina de 1642.",
      ej: { enun: "Suma 58 + 7 como lo haría la Pascalina.", pasos: ["La rueda de las unidades está en 8; giras 7 dientes: 9, 0 (y empuja un diente a la rueda de las decenas), 1, 2, 3, 4, 5.", "La rueda de las decenas estaba en 5 y recibió el empujón: ahora marca 6.", "Lees las ruedas: decenas 6, unidades 5."], res: "58 + 7 = 65: el acarreo lo hizo la propia máquina." },
      act: "Construye un «ábaco» con 3 vasos (unidades, decenas, centenas) y frijoles: cuando un vaso llega a 10 frijoles, los quitas y pones 1 en el vaso siguiente. Suma así 47 + 38.",
      err: ["Creer que la historia de la computadora empieza con la electricidad.", "Pensar que el ábaco calcula solo: guarda los números, pero la persona hace las operaciones.", "Confundir el telar de Jacquard con una computadora: tenía programa, pero no calculaba."],
      quiz: [
        { t: "om", p: "¿Qué invento usaba tarjetas perforadas para tejer dibujos?", o: ["El telar de Jacquard", "La Pascalina", "El ábaco", "La ENIAC"], c: 0, e: "Cambiando las tarjetas, el telar tejía otro dibujo." },
        { t: "om", p: "¿Qué hacía la Pascalina?", o: ["Sumar y restar con engranes", "Tejer telas", "Escribir cartas", "Mostrar imágenes"], c: 0, e: "Pascal la construyó en 1642 para ayudar a su padre." },
        { t: "om", p: "¿Quién describió el sistema binario en el siglo XVII?", o: ["Leibniz", "Jacquard", "Pascal", "Hollerith"], c: 0, e: "Gottfried Leibniz estudió el sistema de 0 y 1." },
        { t: "vf", p: "Un ábaco hace las cuentas por sí solo.", c: false, e: "Guarda los números; la persona hace las operaciones." },
        { t: "om", p: "¿Qué idea moderna anticipa el telar de Jacquard?", o: ["Un programa intercambiable", "La pantalla táctil", "El internet", "El wifi"], c: 0, e: "Las tarjetas eran instrucciones que se podían cambiar." }
      ],
      res: ["Las primeras herramientas de cálculo fueron piedritas y ábacos.", "La Pascalina (1642) sumaba con engranes y acarreo automático.", "Leibniz construyó una máquina que multiplicaba y estudió el sistema binario.", "El telar de Jacquard (1804) usaba tarjetas perforadas como instrucciones intercambiables.", "Las tarjetas perforadas se usaron para datos y programas hasta los años setenta."]
    },
    {
      id: "1-5", t: "Babbage y Ada Lovelace", d: "La máquina analítica y el primer programa de la historia.", min: 30,
      preg: "¿Es posible escribir un programa para una computadora que todavía no existe?",
      obj: ["Explicar por qué la máquina analítica fue la primera computadora diseñada.", "Reconocer el aporte de Ada Lovelace como primera programadora."],
      txt: `A principios del siglo XIX, las tablas de números que usaban marinos, ingenieros y banqueros se calculaban **a mano** y tenían muchos errores. Un error en una tabla de navegación podía hundir un barco.

## La máquina diferencial
El matemático inglés [Charles Babbage](#/personajes/babbage) se propuso construir una máquina de engranes que calculara e **imprimiera** esas tablas sin errores. La llamó **máquina diferencial**. Construyó una parte, pero el proyecto era tan caro y las piezas tan difíciles de fabricar que nunca la terminó. (En 1991 un museo de Londres la construyó con sus planos… ¡y funcionó!)

## La máquina analítica (1837)
Mientras tanto, Babbage tuvo una idea todavía más grande: una máquina que pudiera hacer **cualquier cálculo**, no solo tablas. La **máquina analítica** tenía, sobre el papel, las mismas partes que una computadora moderna:

| Parte de la máquina analítica | Equivalente actual |
|---|---|
| El «molino», que hacía las operaciones | El procesador (CPU) |
| El «almacén», con 1 000 números de 50 cifras | La memoria |
| Lector de tarjetas perforadas | La entrada (el programa y los datos) |
| Impresora y perforadora de tarjetas | La salida |

Y algo crucial: podía **tomar decisiones** («si este número es negativo, salta a otra parte del programa») y **repetir** pasos. Tomó las tarjetas perforadas del telar de Jacquard para darle las instrucciones. Funcionaría con vapor y tendría miles de engranes. Nunca se construyó.

## Ada Lovelace, la primera programadora
[Ada Lovelace](#/personajes/lovelace), matemática e hija del poeta Lord Byron, tradujo en 1843 un artículo sobre la máquina analítica y le agregó **notas tres veces más largas** que el texto original. En la «nota G» escribió, paso a paso, cómo la máquina podría calcular una serie de números llamados de Bernoulli. Es el primer [[algoritmo]] escrito para una computadora: por eso se la considera **la primera programadora de la historia**.

Ada fue más allá que el propio Babbage. Escribió que la máquina podría trabajar no solo con números, sino con **cualquier símbolo**: si se le daban las reglas de la armonía, podría componer música. Es exactamente lo que hacen hoy las computadoras con texto, imágenes y sonido.

?> Sí se puede programar una máquina que no existe: Ada lo hizo, porque un programa es una idea —una lista precisa de pasos— y la máquina solo la ejecuta.

## Un legado tardío
Babbage murió sin ver su máquina. Sus ideas quedaron casi olvidadas durante un siglo, hasta que los pioneros de las computadoras electrónicas las redescubrieron. Hoy existe un lenguaje de programación llamado **Ada** en su honor.`,
      fig: "ipo", figTxt: "La máquina analítica ya tenía entrada (tarjetas), proceso (el molino), almacenamiento (el almacén) y salida (impresora).",
      vida: "Cada vez que una app de música te recomienda canciones o un programa genera una imagen, se cumple la intuición de Ada Lovelace: las computadoras no solo calculan números, también manejan símbolos, sonidos e imágenes.",
      ej: { enun: "Escribe, como Ada, un «programa» para calcular la suma de 1 + 2 + 3 + … + 5.", pasos: ["Guarda 0 en una casilla llamada «total» y 1 en una casilla llamada «número».", "Suma «número» a «total».", "Aumenta «número» en 1.", "Si «número» es menor o igual que 5, vuelve al paso 2; si no, imprime «total»."], res: "El programa imprime 15. Usa una repetición y una decisión, igual que proponía la máquina analítica." },
      act: "Escribe en una hoja los pasos exactos para preparar un sándwich, como si se los dieras a una máquina que no entiende nada que no esté escrito. Pídele a alguien que los siga al pie de la letra y observa qué falla.",
      err: ["Pensar que la máquina analítica se construyó: nunca se terminó.", "Creer que Ada Lovelace solo tradujo el artículo: sus notas fueron mucho más largas y originales.", "Confundir la máquina diferencial (solo tablas) con la analítica (cualquier cálculo)."],
      quiz: [
        { t: "om", p: "¿Qué parte de la máquina analítica equivale al procesador?", o: ["El molino", "El almacén", "La impresora", "Las tarjetas"], c: 0, e: "El molino hacía las operaciones." },
        { t: "om", p: "¿Por qué se considera a Ada Lovelace la primera programadora?", o: ["Escribió un algoritmo para la máquina analítica", "Inventó el transistor", "Fabricó la máquina", "Creó internet"], c: 0, e: "Su nota G describe un programa paso a paso." },
        { t: "vf", p: "La máquina analítica podía tomar decisiones y repetir pasos.", c: true, e: "Podía saltar a otra parte del programa según un resultado." },
        { t: "om", p: "¿De dónde tomó Babbage la idea de las tarjetas perforadas?", o: ["Del telar de Jacquard", "De la Pascalina", "Del ábaco", "Del telégrafo"], c: 0, e: "Jacquard las usaba para controlar los telares." },
        { t: "om", p: "Ada Lovelace intuyó que una máquina así podría…", o: ["Trabajar con símbolos y hasta componer música", "Solo sumar", "Volar", "Funcionar sin instrucciones"], c: 0, e: "Vio que los números podían representar cualquier cosa." }
      ],
      res: ["Babbage quería calcular tablas sin errores con una máquina de engranes.", "La máquina analítica (1837) tenía molino, almacén, entrada y salida, como una computadora.", "Usaba tarjetas perforadas y podía decidir y repetir pasos.", "Ada Lovelace escribió el primer algoritmo para una computadora.", "Ada intuyó que las máquinas podían manejar cualquier símbolo, no solo números."]
    },
    {
      id: "1-6", t: "Turing, Zuse y la guerra", d: "La máquina de Turing, Z3, Colossus, ENIAC y la arquitectura de von Neumann.", min: 35,
      preg: "¿Qué tiene que ver una guerra mundial con la computadora que llevas en el bolsillo?",
      obj: ["Explicar la idea de la máquina de Turing.", "Describir las primeras computadoras electrónicas.", "Explicar qué es la arquitectura de von Neumann."],
      txt: `Entre 1936 y 1950 la computadora pasó de ser una idea a ser una realidad. La Segunda Guerra Mundial aceleró todo: había que descifrar mensajes secretos y calcular trayectorias de proyectiles más rápido que nunca.

## Alan Turing y la máquina imaginaria (1936)
El matemático inglés [Alan Turing](#/personajes/turing) se preguntó: ¿qué significa exactamente «calcular»? Imaginó una máquina muy simple con una cinta infinita dividida en casillas, un cabezal que lee y escribe un símbolo y una tabla de reglas («si lees un 1, escribe 0 y muévete a la derecha»). Demostró que esa máquina puede hacer **cualquier cálculo que se pueda describir paso a paso**, y que existe una **máquina universal** capaz de imitar a cualquier otra si se le da su descripción como programa. Esa es la idea de la computadora moderna: una sola máquina, muchos programas.

Durante la guerra, Turing trabajó en Bletchley Park descifrando los mensajes de la máquina alemana Enigma.

## Konrad Zuse y la Z3 (1941)
En Alemania, [Konrad Zuse](#/personajes/zuse) construyó en la sala de sus padres la **Z3**, la primera computadora programable y automática que funcionó. Usaba unos 2 600 relés (interruptores electromecánicos), el sistema binario y leía el programa desde película perforada.

## Colossus (1943)
En Inglaterra, Colossus ayudó a descifrar mensajes alemanes. Era **electrónica**: usaba [[válvula de vacío|válvulas de vacío]], tubos de vidrio que funcionan como interruptores sin partes móviles, mucho más rápidos que los relés.

## ENIAC (1945)
En Estados Unidos, la [[ENIAC]] calculaba tablas de tiro para la artillería. Tenía unas **18 000 válvulas**, pesaba unas **27 toneladas**, ocupaba un salón de 160 m² y consumía tanta electricidad como un barrio pequeño. Hacía unas 5 000 sumas por segundo. Las válvulas se fundían a menudo, como focos, y había que cambiarlas. Para programarla, un equipo —en buena parte formado por mujeres matemáticas— tenía que **reconectar cables** a mano durante días.

## La arquitectura de von Neumann
En 1945 [John von Neumann](#/personajes/vonneumann) describió una mejora decisiva: guardar **el programa en la misma memoria que los datos**. Así, cambiar de programa ya no era reconectar cables, sino cargar otros números en la memoria. Su diseño tiene:

1. Una unidad de cálculo.
2. Una unidad de control.
3. Una memoria con programa y datos.
4. Entrada y salida.

Casi todas las computadoras actuales —incluido tu celular— siguen esta **arquitectura de von Neumann**.

| Máquina | Año | Tecnología |
|---|---|---|
| Z3 | 1941 | Relés |
| Colossus | 1943 | Válvulas |
| ENIAC | 1945 | Válvulas |
| Manchester Baby | 1948 | Primera con programa guardado en memoria |`,
      fig: "cpu", figTxt: "La arquitectura de von Neumann sigue viva: control, cálculo, memoria y comunicación con el exterior.",
      vida: "Cuando instalas una app nueva no cambias ni un cable de tu celular: solo se guardan nuevas instrucciones en su memoria. Eso es posible gracias a la idea de programa almacenado de 1945.",
      ej: { enun: "Compara la ENIAC con un celular actual.", pasos: ["Tamaño: un salón de 160 m² frente a la palma de tu mano.", "Peso: unas 27 toneladas frente a unos 200 gramos.", "Velocidad: unas 5 000 sumas por segundo frente a miles de millones.", "Programación: días reconectando cables frente a instalar una app en segundos."], res: "En 80 años la computadora se volvió millones de veces más pequeña, ligera y rápida." },
      act: "Juega a ser una máquina de Turing: en una tira de papel escribe 1 1 1 _ y aplica la regla «mientras leas 1, avanza a la derecha; cuando leas un espacio, escribe 1 y detente». ¿Qué número representa la cinta al final?",
      err: ["Pensar que la máquina de Turing era una máquina física: era una idea matemática.", "Creer que la ENIAC fue la única ni la primera: hubo varias máquinas casi al mismo tiempo en distintos países.", "Ignorar el papel de las programadoras de la ENIAC."],
      quiz: [
        { t: "om", p: "¿Qué demostró Turing con su máquina imaginaria?", o: ["Que una máquina universal puede hacer cualquier cálculo descrito paso a paso", "Que las computadoras pueden pensar", "Que el binario no sirve", "Cómo fabricar chips"], c: 0, e: "Es la base teórica de la computadora programable." },
        { t: "om", p: "¿Qué usaba la ENIAC como interruptores?", o: ["Válvulas de vacío", "Transistores", "Engranes", "Chips"], c: 0, e: "Tenía unas 18 000 válvulas." },
        { t: "om", p: "La arquitectura de von Neumann guarda…", o: ["El programa y los datos en la misma memoria", "Solo los datos en memoria", "El programa en cables", "Nada en memoria"], c: 0, e: "Así cambiar de programa es solo cargar otros datos." },
        { t: "vf", p: "La Z3 de Konrad Zuse usaba relés y el sistema binario.", c: true, e: "Fue la primera computadora programable y automática que funcionó (1941)." },
        { t: "om", p: "¿Cómo se programaba la ENIAC al principio?", o: ["Reconectando cables a mano", "Con un teclado", "Por internet", "Con la voz"], c: 0, e: "Cambiar de programa tomaba días." }
      ],
      res: ["Turing definió en 1936 qué es calcular e imaginó una máquina universal.", "Zuse construyó la Z3 (1941) con relés y binario.", "Colossus y ENIAC fueron computadoras electrónicas con válvulas.", "La ENIAC pesaba unas 27 toneladas y se programaba reconectando cables.", "Von Neumann propuso guardar programa y datos en la misma memoria; lo usamos hasta hoy."]
    },
    {
      id: "1-7", t: "Del transistor al chip", d: "Las generaciones: válvulas, transistores, circuitos integrados y microprocesador. Ley de Moore.", min: 35,
      preg: "La ENIAC tenía 18 000 válvulas. El chip de tu celular tiene miles de millones de transistores. ¿Cómo cupieron?",
      obj: ["Describir las generaciones de computadoras.", "Explicar qué es un chip y qué dice la ley de Moore."],
      txt: `Las válvulas de vacío eran grandes, se calentaban, consumían mucha energía y se fundían. Para que las computadoras fueran más pequeñas y confiables hacía falta un interruptor mejor.

## El transistor (1947)
En los Laboratorios Bell, [Bardeen, Brattain y Shockley](#/personajes/transistor) inventaron el **[[transistor]]**: un interruptor diminuto, sin partes móviles y sin vacío, hecho de un material [[semiconductor]]. Hacía lo mismo que una válvula, pero era mucho más pequeño, rápido, frío y duradero. En el módulo 3 verás cómo funciona.

## El circuito integrado (1958)
Al principio, los transistores se soldaban uno por uno. Jack Kilby y Robert Noyce [tuvieron la idea](#/personajes/kilby) de fabricar **muchos transistores y sus conexiones juntos**, sobre una sola pieza de [[silicio]]: el **circuito integrado** o **[[chip]]**. En lugar de armar un circuito pieza por pieza, se «imprime» completo.

## El microprocesador (1971)
Intel presentó el **4004**: un procesador entero dentro de un solo chip, con unos 2 300 transistores. Había nacido el **microprocesador**, que hizo posibles las calculadoras de bolsillo, las computadoras personales y, más tarde, los celulares.

## Las generaciones
| Generación | Años | Tecnología | Ejemplo |
|---|---|---|---|
| Primera | 1940–1956 | Válvulas de vacío | ENIAC |
| Segunda | 1956–1963 | Transistores sueltos | IBM 1401 |
| Tercera | 1964–1971 | Circuitos integrados | IBM System/360 |
| Cuarta | 1971–hoy | Microprocesadores | Tu PC y tu celular |

Algunos hablan de una «quinta generación» con inteligencia artificial y procesamiento en paralelo, pero la base sigue siendo el microprocesador.

## La ley de Moore
En 1965, [Gordon Moore](#/personajes/moore) observó que la cantidad de transistores que cabía en un chip se **duplicaba aproximadamente cada dos años**. Esa observación, la **[[ley de Moore]]**, se cumplió durante más de 50 años:

| Año | Chip | Transistores aproximados |
|---|---|---|
| 1971 | Intel 4004 | 2 300 |
| 1993 | Pentium | 3 millones |
| 2010 | Procesadores de varios núcleos | 1 000 millones |
| 2020s | Chips de celular y de PC | decenas de miles de millones |

Los transistores se hicieron tan pequeños que hoy se miden en **nanómetros** (milmillonésimas de metro): miles de veces más delgados que un cabello. Por eso caben miles de millones en un chip del tamaño de una uña.

?> Hoy la ley de Moore avanza más despacio: los transistores están llegando al tamaño de unos pocos átomos. La industria busca otros caminos, como apilar chips o especializarlos (lección 17.7).`,
      form: [["Transistores futuros ≈ transistores actuales × 2^(años ÷ 2)", "Ley de Moore: el número de transistores se duplica cada dos años, aproximadamente."]],
      fig: "transistor", figTxt: "El transistor es un interruptor controlado por una señal eléctrica.",
      vida: "El celular que llevas tiene más transistores que todas las computadoras que existían en el mundo en 1970 juntas. Y cuesta mucho menos que una sola de ellas.",
      ej: { enun: "Si un chip tiene 1 000 millones de transistores y se cumple la ley de Moore, ¿cuántos tendrá un chip equivalente 6 años después?", pasos: ["Cada 2 años se duplica: en 6 años hay 3 duplicaciones.", "1 000 millones × 2 = 2 000 millones (2 años).", "× 2 = 4 000 millones (4 años); × 2 = 8 000 millones (6 años)."], res: "Unos 8 000 millones de transistores: 8 veces más en 6 años." },
      act: "Busca el modelo del procesador de tu computadora o celular (en Configuración → Información) y averigua en internet cuántos transistores tiene y de cuántos nanómetros es su fabricación.",
      err: ["Creer que un chip es una sola pieza que hace una cosa: dentro hay miles de millones de transistores.", "Pensar que la ley de Moore es una ley de la física: es una observación de la industria.", "Confundir el transistor con el chip: el chip contiene muchísimos transistores."],
      quiz: [
        { t: "om", p: "¿Qué sustituyó el transistor?", o: ["La válvula de vacío", "El disco duro", "La tarjeta perforada", "El teclado"], c: 0, e: "Era más pequeño, frío, rápido y duradero." },
        { t: "om", p: "¿Qué es un circuito integrado?", o: ["Muchos transistores fabricados juntos en un chip", "Un cable largo", "Un tipo de pantalla", "Un programa"], c: 0, e: "Kilby y Noyce lo inventaron en 1958–1959." },
        { t: "om", p: "¿Qué dice la ley de Moore?", o: ["Los transistores por chip se duplican cada dos años aproximadamente", "Las computadoras se vuelven más lentas", "Los chips duran dos años", "La memoria se borra al apagar"], c: 0, e: "Es una observación que se cumplió por décadas." },
        { t: "om", p: "¿Qué fue el Intel 4004 (1971)?", o: ["El primer microprocesador comercial", "El primer disco duro", "La primera red", "Un videojuego"], c: 0, e: "Un procesador completo en un chip." },
        { t: "vf", p: "Las computadoras actuales pertenecen a la generación de las válvulas.", c: false, e: "Pertenecen a la de los microprocesadores." }
      ],
      res: ["El transistor (1947) reemplazó a las válvulas por ser pequeño, rápido y confiable.", "El circuito integrado reúne muchos transistores en un chip de silicio.", "El microprocesador (1971) puso un procesador entero en un chip.", "Hay cuatro generaciones: válvulas, transistores, circuitos integrados y microprocesadores.", "La ley de Moore: los transistores por chip se duplicaban cada dos años."]
    },
    {
      id: "1-8", t: "La computadora personal e internet", d: "Altair, Apple II, IBM PC, Windows, la web y el teléfono inteligente.", min: 35,
      preg: "En 1975 casi nadie tenía computadora en su casa. ¿Qué cambió para que hoy casi todos llevemos una en el bolsillo?",
      obj: ["Describir los hitos de la computadora personal.", "Explicar cómo nacieron internet y la web.", "Reconocer el teléfono inteligente como computadora personal."],
      txt: `Hasta los años setenta, las computadoras eran máquinas enormes de gobiernos, universidades y grandes empresas. El microprocesador las hizo tan baratas que, por primera vez, una persona podía tener la suya.

## Las primeras computadoras personales
- **Altair 8800 (1975):** se vendía como kit para armar. No tenía teclado ni pantalla: se programaba con interruptores y respondía con lucecitas. Para ella, [Bill Gates y Paul Allen](#/personajes/gates) escribieron un intérprete del lenguaje BASIC y fundaron Microsoft.
- **Apple II (1977):** [Wozniak y Jobs](#/personajes/wozniak) vendieron una computadora lista para usar, con teclado, color y juegos.
- **IBM PC (1981):** IBM lanzó su computadora personal con el sistema MS-DOS de Microsoft. Como sus piezas eran estándar, otras empresas fabricaron «compatibles». De ahí viene la palabra **PC**.
- **Macintosh (1984):** popularizó las **ventanas, los íconos y el [[mouse]]**, ideas que venían del laboratorio Xerox PARC.
- **Windows (1985 en adelante):** llevó las ventanas a las PC y se volvió el [[sistema operativo]] más usado en computadoras de escritorio.

## Internet
En 1969 se envió el primer mensaje por **ARPANET**, una red de computadoras universitarias en Estados Unidos. En 1983 adoptó el [[protocolo]] **TCP/IP**, las reglas que todavía usa [[internet]]: la red de redes que conecta a todo el mundo.

## La World Wide Web (1991)
Internet ya existía, pero era difícil de usar. [Tim Berners-Lee](#/personajes/bernerslee), en el CERN, inventó la **web**: páginas con enlaces que se abren con un navegador. Decidió no patentarla para que fuera libre. A mediados de los noventa llegaron los navegadores gráficos, los buscadores y el correo electrónico para todos.

## Linux y el software libre (1991)
Ese mismo año, [Linus Torvalds](#/personajes/torvalds) publicó el núcleo **[[Linux]]** e invitó a cualquiera a mejorarlo. Hoy funciona en casi todos los servidores de internet y en los teléfonos Android.

## El teléfono inteligente (2007)
El iPhone (2007) y luego Android (2008) pusieron una computadora completa —con pantalla táctil, internet, cámara y GPS— en el bolsillo. Hoy hay más teléfonos inteligentes que personas adultas en muchos países. Es la computadora personal más usada de la historia.

| Año | Hito |
|---|---|
| 1975 | Altair 8800 |
| 1977 | Apple II |
| 1981 | IBM PC |
| 1984 | Macintosh |
| 1991 | La web y Linux |
| 2007 | Teléfono inteligente |`,
      fig: "historia", figTxt: "De la ENIAC al teléfono inteligente en poco más de 60 años.",
      vida: "Cada vez que escribes una dirección web, estás usando tres inventos de esta lección: internet (1969–1983), la web (1991) y un navegador gráfico. Y si lo haces desde un celular Android, también usas Linux.",
      ej: { enun: "Ordena cómo habría hecho una tarea escolar una persona en 1980, 1995 y hoy.", pasos: ["1980: biblioteca, enciclopedia de papel y máquina de escribir.", "1995: una PC con Windows, enciclopedia en CD y una impresora; internet apenas empezaba.", "Hoy: celular o laptop, buscador web, documento en la nube compartido con el equipo."], res: "La computadora personal e internet cambiaron por completo cómo estudiamos y trabajamos." },
      act: "Pregunta a una persona mayor de tu familia cuál fue la primera computadora o el primer celular que usó y en qué año. Ubícalo en la [línea de tiempo](#/linea-de-tiempo).",
      err: ["Confundir internet con la web: internet es la red; la web es un servicio que funciona sobre ella (como el correo o los videojuegos en línea).", "Pensar que «PC» significa solo computadoras con Windows: significa computadora personal.", "Creer que el teléfono no es una computadora."],
      quiz: [
        { t: "om", p: "¿Quién inventó la World Wide Web?", o: ["Tim Berners-Lee", "Bill Gates", "Alan Turing", "Steve Jobs"], c: 0, e: "La creó en el CERN entre 1989 y 1991." },
        { t: "om", p: "¿Qué computadora de 1981 dio origen al término «PC»?", o: ["IBM PC", "ENIAC", "Altair 8800", "Z3"], c: 0, e: "Sus piezas estándar permitieron fabricar «compatibles»." },
        { t: "vf", p: "Internet y la web son exactamente lo mismo.", c: false, e: "Internet es la red; la web es uno de los servicios que funcionan sobre ella." },
        { t: "om", p: "¿Qué popularizó la Macintosh en 1984?", o: ["Las ventanas, los íconos y el mouse", "El disco duro", "El wifi", "La impresora 3D"], c: 0, e: "Era una interfaz gráfica fácil de usar." },
        { t: "om", p: "¿En qué año se presentó el primer iPhone?", o: ["2007", "1981", "1995", "2015"], c: 0, e: "En 2008 llegó el primer teléfono con Android." }
      ],
      res: ["El microprocesador hizo posible la computadora personal en los años setenta.", "Altair, Apple II, IBM PC y Macintosh marcaron el camino.", "Internet nació de ARPANET y usa TCP/IP desde 1983.", "La web (1991) llevó internet a todo el mundo con páginas y enlaces.", "El teléfono inteligente (2007) es hoy la computadora personal más usada."]
    },
    {
      id: "1-9", t: "Tipos de computadoras hoy", d: "De escritorio, laptop, tablet, celular, servidor, supercomputadora y embebidas.", min: 30,
      preg: "¿Por qué una supercomputadora y un reloj inteligente se llaman los dos «computadora»?",
      obj: ["Clasificar las computadoras actuales por su tamaño y uso.", "Elegir el tipo de computadora adecuado para una necesidad."],
      txt: `Todas las computadoras siguen la misma idea (entrada, proceso, salida y almacenamiento), pero se fabrican en tamaños muy distintos según su uso.

## Computadora de escritorio
Una torre o [[gabinete]] con monitor, teclado y mouse separados. Ventajas: más potencia por el mismo precio, mejor enfriamiento y **piezas que se pueden cambiar y mejorar**. Desventaja: no se puede llevar. Una variante es la «todo en uno», con las piezas detrás de la pantalla.

## Laptop (portátil)
Todo integrado: pantalla, teclado, panel táctil y batería. Se puede llevar a todas partes, pero cuesta más por la misma potencia, se calienta más y casi no se puede mejorar (muchas piezas vienen soldadas).

## Tablet
Una pantalla táctil grande con todo dentro. Ideal para leer, ver video y dibujar. Usa procesadores de celular (arquitectura [[ARM]]).

## Teléfono inteligente
Una computadora completa en tu bolsillo, con sensores (GPS, acelerómetro, cámara) y conexión permanente. Su chip principal es un [[SoC]]: procesador, gráficos y más en una sola pieza.

## Servidor
Una computadora que **ofrece servicios a otras por la red**: guarda las páginas web, el correo, tus fotos en la nube o las partidas de un juego en línea. Los [[servidor|servidores]] viven en **centros de datos** con miles de ellos en filas de armarios, funcionando día y noche.

## Supercomputadora
Miles de procesadores trabajando juntos para problemas gigantes: predecir el clima, simular medicamentos, estudiar el universo o entrenar inteligencia artificial. Las más grandes ocupan edificios y consumen tanta energía como una pequeña ciudad.

## Embebidas
Como viste en la lección 1.2: dentro de autos, electrodomésticos, juguetes y máquinas. Son las más numerosas del mundo.

| Tipo | Ventaja principal | Uso típico |
|---|---|---|
| Escritorio | Potencia y mejoras | Trabajo, juegos, diseño |
| Laptop | Portabilidad | Estudio, oficina, viajes |
| Tablet | Pantalla táctil ligera | Lectura, video, dibujo |
| Celular | Siempre contigo | Comunicación, fotos |
| Servidor | Funciona 24 horas | Páginas web, nube |
| Supercomputadora | Potencia extrema | Ciencia, clima, IA |
| Embebida | Pequeña y barata | Una tarea específica |

## ¿Cuál me conviene?
Depende de lo que hagas: para estudiar en distintos lugares, una laptop; para jugar o editar video con un presupuesto ajustado, una de escritorio; para leer y ver series, una tablet. En el módulo 15 aprenderás a elegir y armar una PC.`,
      fig: "nube", figTxt: "Los servidores de los centros de datos son computadoras que trabajan para muchas otras.",
      vida: "Cuando ves un video en línea, participan al menos tres tipos de computadora: tu celular (que lo muestra), un servidor en un centro de datos (que lo envía) y las computadoras embebidas de los routers que lo transportan.",
      ej: { enun: "Una estudiante de diseño gráfico necesita computadora y estudia en la escuela y en casa. ¿Qué le conviene?", pasos: ["Necesita portabilidad: descarta la computadora de escritorio como única opción.", "El diseño necesita buena pantalla, RAM suficiente y un procesador capaz.", "Una tablet sola se queda corta para programas profesionales."], res: "Una laptop con buena pantalla y al menos 16 GB de RAM; si el presupuesto lo permite, una de escritorio en casa para trabajos pesados." },
      act: "Haz una tabla con todas las computadoras que usas en una semana (incluye las de la escuela o el trabajo) y clasifícalas por tipo.",
      err: ["Pensar que una laptop siempre es menos potente: hay laptops muy potentes, aunque más caras.", "Creer que los servidores son computadoras especiales y misteriosas: son computadoras, a menudo con Linux, pensadas para funcionar sin parar.", "Elegir una computadora solo por su precio sin pensar en el uso."],
      quiz: [
        { t: "om", p: "¿Qué tipo de computadora ofrece servicios a otras por la red?", o: ["Servidor", "Tablet", "Embebida", "Calculadora"], c: 0, e: "Los servidores viven en centros de datos." },
        { t: "om", p: "¿Cuál es la principal ventaja de una PC de escritorio?", o: ["Más potencia por el precio y piezas que se pueden mejorar", "Se lleva en el bolsillo", "Tiene batería", "No necesita energía"], c: 0, e: "Además tiene mejor enfriamiento." },
        { t: "om", p: "¿Para qué se usan las supercomputadoras?", o: ["Problemas gigantes como el clima o la ciencia", "Solo para jugar", "Para imprimir", "Para cargar celulares"], c: 0, e: "Reúnen miles de procesadores." },
        { t: "vf", p: "Las computadoras embebidas son las más numerosas del mundo.", c: true, e: "Están en casi todos los aparatos electrónicos." },
        { t: "om", p: "¿Qué es un SoC?", o: ["Un sistema en un chip, típico de celulares", "Un tipo de monitor", "Un cable de red", "Una impresora"], c: 0, e: "Reúne procesador, gráficos y más en un solo chip." }
      ],
      res: ["Hay computadoras de escritorio, laptops, tablets, celulares, servidores, supercomputadoras y embebidas.", "Las de escritorio ofrecen potencia y mejoras; las laptops, portabilidad.", "Los servidores trabajan para otras computadoras desde centros de datos.", "Las supercomputadoras resuelven problemas científicos gigantes.", "La mejor computadora es la que se ajusta a tu uso y presupuesto."]
    }
  ]
});
