// M10. Periféricos, puertos y controladores
registrarModulo({
  id: "m10", n: 10, nivel: 2, titulo: "Periféricos, puertos y controladores", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo funcionan los aparatos de entrada y salida, cómo se conectan por sus puertos y para qué sirven los controladores.",
  clave: "periferico entrada salida teclado mouse raton pantalla tactil sonido microfono bocinas camara escaner impresora usb thunderbolt puertos controlador driver",
  actividades: ["Identificar todos los puertos de tu computadora con la guía visual de la lección 10.7 y anotar qué conectas en cada uno.", "Abrir el Administrador de dispositivos (clic derecho en Inicio) y revisar si algún aparato tiene un signo de advertencia.", "Probar el teclado en un sitio de prueba de teclas o en un editor de texto: ¿responden todas?"],
  ejemplos: ["Una impresora nueva «no funciona» hasta que el sistema instala su controlador.", "Copiar una película de 4 GB tarda unos 100 segundos por USB 2.0 y menos de 10 segundos por USB 3.2 con un SSD externo."],
  sims: ["S10"], calcs: [], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con preguntas para señalar puertos. Se aprueba con el 70 %.",
  extra: [
    { t: "diag", p: "Señala el puerto USB-C.", dia: "puertos", c: "usbc", cTexto: "el puerto USB-C", e: "Es el óvalo pequeño y simétrico: entra de cualquier lado.", lec: "10-7" },
    { t: "diag", p: "Señala el puerto de red por cable.", dia: "puertos", c: "rj45", cTexto: "el puerto RJ45", e: "Es el cuadrado con una muesca abajo.", lec: "10-7" },
    { t: "diag", p: "Señala la entrada de audio de 3,5 mm.", dia: "puertos", c: "jack", cTexto: "el conector de audio", e: "Es el círculo pequeño.", lec: "10-4" },
    { t: "diag", p: "Señala el puerto USB-A.", dia: "puertos", c: "usba", cTexto: "el puerto USB-A", e: "Es el rectángulo con una lengüeta dentro.", lec: "10-7" }
  ],
  lecciones: [
    {
      id: "10-1", t: "Entrada y salida", d: "Cómo habla la computadora con el mundo.", min: 25,
      preg: "Sin teclado, mouse ni pantalla, ¿podrías usar una computadora?",
      obj: ["Clasificar periféricos de entrada, salida y mixtos.", "Explicar cómo se comunican con la computadora."],
      txt: `Un **[[periférico]]** es cualquier aparato que se conecta a la computadora para que reciba información del mundo o la devuelva. Son las «puertas» de la computadora.

## Entrada, salida y ambos
| Tipo | Ejemplos |
|---|---|
| **[[Entrada]]** | [[teclado]], [[mouse]], micrófono, cámara web, escáner, lector de huellas, control de videojuegos, tableta de dibujo |
| **Salida** | [[monitor]], bocinas, audífonos, impresora, proyector |
| **Entrada y salida** | pantalla táctil, audífonos con micrófono, memoria USB, impresora multifuncional, disco externo |
| **Comunicación** | módem, adaptador wifi o bluetooth, tarjeta de red |

## Cómo se comunican
Todo periférico sigue la misma idea:
1. **Convierte** algo del mundo físico en señales eléctricas (o al revés): el teclado convierte la pulsación en un código; la bocina convierte una señal eléctrica en vibración.
2. **Envía o recibe** bits por un **[[puerto]]** o por radio (USB, bluetooth, wifi, HDMI).
3. El **[[controlador]]** (*driver*) del sistema operativo traduce esos bits para que los programas los entiendan (lección 10.8).
4. Muchos periféricos avisan al procesador con una **[[interrupción]]** cuando tienen algo nuevo, como viste en el viaje del clic.

## Analógico y digital
El mundo es **analógico** (el sonido, la luz, el movimiento varían de forma continua) y la computadora es **digital** (números). Por eso muchos periféricos tienen **convertidores**:
- Analógico a digital (ADC): micrófono, cámara, escáner.
- Digital a analógico (DAC): bocinas y audífonos.

## Con cable o inalámbricos
- **Con cable** (USB): más rápidos, sin baterías y con menos retraso.
- **Inalámbricos** (bluetooth o un receptor USB de radio): más cómodos, pero necesitan pilas o carga y pueden tener interferencias.

## Accesibilidad
Los periféricos también permiten que más personas usen la computadora: teclados adaptados, mouse de bola, control por voz, lectores de pantalla con audífonos, pantallas braille o control con la mirada.

?> «Conectar y usar» (*plug and play*): la mayoría de los periféricos USB funcionan solos al conectarlos, porque el sistema operativo ya trae controladores genéricos para ellos.`,
      fig: "ipo", figTxt: "Los periféricos son la entrada y la salida de la computadora.",
      vida: "Tu celular está lleno de periféricos integrados: pantalla táctil (entrada y salida), micrófono, bocina, cámaras, sensor de huella, GPS, acelerómetro y vibrador.",
      ej: { enun: "Clasifica: audífonos con micrófono, cámara web, impresora multifuncional, proyector.", pasos: ["Audífonos con micrófono: salida (audio) y entrada (voz).", "Cámara web: entrada.", "Multifuncional: salida (imprime) y entrada (escanea).", "Proyector: salida."], res: "Dos mixtos, una de entrada y una de salida." },
      act: "Haz una tabla con todos los periféricos que usas con tu computadora o celular y clasifícalos como entrada, salida o ambos.",
      err: ["Pensar que una memoria USB es solo de entrada: lees y escribes en ella.", "Creer que un periférico inalámbrico no necesita controlador.", "Olvidar que la pantalla táctil es entrada y salida."],
      quiz: [
        { t: "om", p: "¿Cuál es un periférico de entrada?", o: ["El micrófono", "Las bocinas", "La impresora", "El proyector"], c: 0, e: "Envía datos a la computadora." },
        { t: "om", p: "¿Qué tipo de periférico es una pantalla táctil?", o: ["De entrada y salida", "Solo de salida", "Solo de entrada", "Ninguno"], c: 0, e: "Muestra imágenes y recibe toques." },
        { t: "om", p: "¿Qué convierte el sonido del micrófono en números?", o: ["Un convertidor analógico a digital", "Un monitor", "La pila CMOS", "El ventilador"], c: 0, e: "Se llama ADC: convertidor analógico a digital." },
        { t: "vf", p: "Muchos periféricos USB funcionan solos porque el sistema trae controladores genéricos.", c: true, e: "Es el «conectar y usar»." },
        { t: "om", p: "¿Qué traduce los bits del periférico para los programas?", o: ["El controlador", "La fuente", "El gabinete", "La pasta térmica"], c: 0, e: "Driver, en inglés." }
      ],
      res: ["Los periféricos conectan la computadora con el mundo.", "Hay de entrada, de salida y mixtos.", "Convierten señales físicas en bits (o al revés) y usan puertos o radio.", "Los controladores los traducen para el sistema.", "Muchos funcionan solos al conectarlos."]
    },
    {
      id: "10-2", t: "El teclado", d: "La matriz de teclas, mecánico frente a membrana.", min: 35,
      preg: "Un teclado tiene más de 100 teclas pero un cable con muy pocos hilos. ¿Cómo sabe cuál presionaste?",
      obj: ["Explicar cómo detecta un teclado la tecla presionada.", "Comparar teclados de membrana y mecánicos.", "Usar atajos de teclado básicos."],
      txt: `## La matriz
Dentro del **[[teclado]]**, las teclas no tienen un cable cada una. Están organizadas en una **cuadrícula de filas y columnas**, como un tablero de batalla naval. Cada tecla conecta una fila con una columna al presionarse.

El pequeño **microcontrolador** del teclado revisa la matriz cientos de veces por segundo: activa una fila a la vez y mira qué columnas responden. Si al activar la fila 3 responde la columna 5, sabe que se presionó la tecla de la posición (3, 5). Así, con unas 8 filas y 18 columnas (26 cables) se leen más de 100 teclas.

## El código de tecla
El teclado no envía la letra «a», sino un **código de tecla** («se presionó la tecla de esta posición» y luego «se soltó»). Es el **sistema operativo** el que, según la **distribución** que elegiste (español de España, latinoamericano, inglés…), decide qué letra es. Por eso, si la distribución está mal configurada, al presionar «ñ» puede salir «;».

## Membrana o mecánico
| | Membrana | Mecánico |
|---|---|---|
| Cómo funciona | Una lámina de goma con contactos debajo de todas las teclas | Un interruptor independiente con resorte bajo cada tecla |
| Sensación | Suave, silencioso | Preciso, con distintos tipos de «clic» |
| Durabilidad | Buena | Muy alta (decenas de millones de pulsaciones) |
| Precio | Bajo | Mayor |
| Reparación | Difícil | Se pueden cambiar teclas e interruptores |

Las laptops usan teclados de tijera, una variante delgada de membrana.

## Otras ideas
- **Antighosting y n-key rollover:** capacidad de detectar varias teclas a la vez (útil en juegos).
- **Inalámbricos:** por bluetooth o con receptor USB.
- **Teclado en pantalla:** Windows y los celulares tienen uno; útil si el físico falla.

## Atajos útiles
| Atajo | Acción |
|---|---|
| Ctrl + C / Ctrl + V | Copiar / pegar |
| Ctrl + Z | Deshacer |
| Ctrl + S | Guardar |
| Alt + Tab | Cambiar de ventana |
| Windows + L | Bloquear la computadora |
| Ctrl + Mayús + Esc | Administrador de tareas |

?> Para limpiar un teclado, desconéctalo o apaga la laptop, voltéalo para que caiga lo suelto y usa aire comprimido y un paño apenas húmedo (lección 16.2).`,
      fig: "casilleros", figTxt: "Las teclas forman una cuadrícula de filas y columnas.",
      vida: "Si tu teclado escribe símbolos raros en lugar de «ñ», acentos o «@», casi siempre es la distribución del teclado configurada en el sistema, no una falla del teclado.",
      ej: { enun: "Al presionar la tecla «ñ» sale «;». ¿Qué pasa y cómo se arregla?", pasos: ["El teclado envía el código de la posición de la tecla, no la letra.", "El sistema está usando la distribución inglesa, donde esa posición es «;».", "Ve a Configuración → Hora e idioma → Idioma → Teclado y elige «Español» (o «Latinoamericano», según tu teclado)."], res: "Con la distribución correcta, la tecla escribe «ñ»." },
      act: "Revisa la distribución de teclado configurada en tu equipo y prueba los seis atajos de la tabla.",
      err: ["Creer que el teclado está roto cuando solo está mal la distribución.", "Limpiar el teclado conectado o mojarlo.", "Comer sobre el teclado: las migajas atascan teclas."],
      quiz: [
        { t: "om", p: "¿Cómo detecta el teclado la tecla presionada?", o: ["Revisando una matriz de filas y columnas", "Con un cable por tecla", "Con una cámara", "Con el micrófono"], c: 0, e: "Su microcontrolador recorre la cuadrícula." },
        { t: "om", p: "¿Quién decide qué letra corresponde a cada tecla?", o: ["El sistema operativo, según la distribución configurada", "El cable USB", "El monitor", "La tarjeta gráfica"], c: 0, e: "El teclado envía códigos de posición." },
        { t: "om", p: "¿Qué tiene un teclado mecánico bajo cada tecla?", o: ["Un interruptor con resorte", "Una lámina de goma compartida", "Un imán grande", "Nada"], c: 0, e: "Por eso dura y se siente preciso." },
        { t: "vf", p: "Ctrl + Z deshace la última acción.", c: true, e: "Muy útil para recuperar un error." },
        { t: "om", p: "¿Qué atajo abre el Administrador de tareas en Windows?", o: ["Ctrl + Mayús + Esc", "Ctrl + C", "Alt + F4", "Windows + P"], c: 0, e: "También con Ctrl + Alt + Supr." }
      ],
      res: ["Las teclas forman una matriz de filas y columnas.", "El teclado envía códigos de posición; el sistema decide la letra.", "Una distribución mal configurada cambia las letras.", "Los teclados mecánicos tienen un interruptor por tecla; los de membrana, una lámina.", "Los atajos de teclado ahorran mucho tiempo."]
    },
    {
      id: "10-3", t: "Mouse y pantallas táctiles", d: "Sensor óptico, DPI; pantalla capacitiva.", min: 30,
      preg: "Un mouse moderno no tiene bolita. ¿Cómo sabe hacia dónde lo mueves?",
      obj: ["Explicar cómo funciona un mouse óptico.", "Interpretar los DPI.", "Explicar cómo detecta el toque una pantalla capacitiva."],
      txt: `## El mouse óptico
Debajo del **[[mouse]]** hay una luz (LED o láser) que ilumina la superficie y un **sensor**: una cámara diminuta que toma **miles de fotos por segundo** de la superficie de la mesa. Un pequeño procesador compara cada foto con la anterior: si las rugosidades de la mesa se desplazaron hacia la izquierda, el mouse se movió a la derecha, y calcula cuánto.

Por eso un mouse óptico funciona mal sobre vidrio o superficies muy brillantes y lisas: no hay detalles que fotografiar. Un tapete ayuda.

## Los DPI
Los **[[DPI]]** (puntos por pulgada; a veces CPI) indican cuántos «pasos» detecta el sensor por cada pulgada (2,54 cm) de movimiento. Con más DPI, el puntero recorre más pantalla con el mismo movimiento de la mano.
- 800–1 600 DPI: uso normal.
- Más DPI: pantallas muy grandes o preferencia personal.
Más DPI **no** es «mejor» por sí mismo: lo importante es que te sientas cómodo y preciso. La velocidad del puntero también se ajusta en el sistema.

## Otras partes del mouse
- **Botones** (interruptores pequeños) y **rueda** con un sensor que cuenta los «clics» de giro.
- **Frecuencia de sondeo:** cuántas veces por segundo informa a la computadora (125 a 1 000 Hz o más).
- **Inalámbrico:** por receptor USB (menos retraso) o bluetooth (sin receptor).

## El panel táctil (touchpad)
En las laptops, una superficie que detecta tu dedo por **capacidad eléctrica**, igual que una pantalla táctil. Admite **gestos**: dos dedos para desplazarse, pellizcar para hacer zoom, tres dedos para cambiar de ventana.

## Pantallas táctiles capacitivas
Las pantallas de celulares y tablets tienen una rejilla transparente de conductores. Tu dedo, que conduce un poco la electricidad, **cambia la carga eléctrica** en el punto que tocas, y un controlador calcula la posición. Detectan **varios dedos** a la vez (multitáctil).
- Por eso no funcionan con guantes comunes ni con un lápiz de plástico: no conducen. Existen guantes y lápices especiales que sí.
- El agua sobre la pantalla puede confundir al sensor.

Algunas pantallas antiguas (en cajeros o terminales) eran **resistivas**: dos capas que se tocan al presionar; funcionan con cualquier objeto, pero son menos precisas.

?> Los lápices activos para tablets (para dibujar) tienen su propia electrónica: detectan la presión y la inclinación.`,
      form: [["Pasos del sensor = DPI × distancia en pulgadas (1 pulgada = 2,54 cm)", "5 cm a 1 600 DPI ≈ 3 150 pasos."]],
      fig: "clic", figTxt: "El movimiento y el clic del mouse viajan hasta la pantalla en milisegundos.",
      vida: "Si el puntero «salta» o se queda quieto, limpia la ventanita del sensor del mouse y prueba sobre un tapete o una hoja de papel en lugar de una mesa de vidrio.",
      ej: { enun: "Con un mouse de 1 600 DPI, ¿cuántos «pasos» detecta el sensor si lo mueves 5 cm?", pasos: ["5 cm ÷ 2,54 cm por pulgada ≈ 1,97 pulgadas.", "1,97 × 1 600 ≈ 3 150 pasos."], res: "Unos 3 150 pasos (que el sistema convierte en píxeles según la velocidad configurada)." },
      act: "Observa la luz debajo de tu mouse y pruébalo sobre distintas superficies (madera, papel, vidrio). En la configuración del mouse ajusta la velocidad del puntero a tu gusto.",
      err: ["Creer que más DPI siempre es mejor.", "Usar un mouse óptico sobre vidrio y pensar que está roto.", "Intentar usar la pantalla táctil con guantes comunes."],
      quiz: [
        { t: "om", p: "¿Cómo detecta el movimiento un mouse óptico?", o: ["Comparando miles de fotos por segundo de la superficie", "Con una bolita", "Con GPS", "Con el micrófono"], c: 0, e: "Su sensor es una cámara diminuta." },
        { t: "om", p: "¿Qué indican los DPI de un mouse?", o: ["Cuántos pasos detecta por pulgada de movimiento", "Su peso", "Su precio", "Su duración"], c: 0, e: "Más DPI, más recorrido del puntero." },
        { t: "om", p: "¿Por qué una pantalla capacitiva no funciona con guantes comunes?", o: ["Porque el guante no conduce la electricidad", "Porque el guante es caliente", "Porque la pantalla ve el color", "Porque pesa poco"], c: 0, e: "Detecta el cambio de carga del dedo." },
        { t: "vf", p: "Un mouse óptico funciona perfecto sobre vidrio transparente.", c: false, e: "No hay detalles que fotografiar." },
        { t: "om", p: "¿Qué gesto suele servir para desplazarte en un panel táctil?", o: ["Deslizar dos dedos", "Golpear con el puño", "Soplar", "Tocar con la uña cinco veces"], c: 0, e: "Pellizcar sirve para el zoom." }
      ],
      res: ["El mouse óptico toma miles de fotos por segundo de la superficie.", "Los DPI indican cuántos pasos detecta por pulgada.", "El panel táctil y las pantallas capacitivas detectan cambios de carga del dedo.", "Las pantallas capacitivas son multitáctiles.", "Las superficies brillantes y los guantes comunes causan problemas."]
    },
    {
      id: "10-4", t: "Sonido", d: "Convertidor digital-analógico, micrófono, bocinas y audífonos.", min: 35,
      preg: "Tu música está guardada como números. ¿Cómo se convierten esos números en una vibración que tus oídos escuchan?",
      obj: ["Explicar el camino del sonido de la computadora a la bocina y del micrófono a la computadora.", "Conectar correctamente bocinas, audífonos y micrófono.", "Resolver problemas comunes de audio."],
      txt: `Como viste en la lección 2.8, el sonido digital es una serie de **muestras**: números que describen la forma de la onda miles de veces por segundo.

## De los números a tus oídos
1. El reproductor lee el archivo (por ejemplo, MP3) y lo **descomprime** en muestras.
2. La **tarjeta de sonido** (integrada en la placa, o en el celular, o en un adaptador USB) tiene un **convertidor digital-analógico** (DAC) que transforma cada número en un voltaje.
3. Un **amplificador** aumenta esa señal.
4. La **bocina** o el audífono tiene un imán y una bobina pegada a una membrana: la corriente que sube y baja mueve la membrana, que empuja el aire y crea la onda de sonido.

## De tu voz a la computadora
1. El **micrófono** tiene una membrana que vibra con tu voz y produce un voltaje que sube y baja.
2. Un preamplificador lo aumenta.
3. El **convertidor analógico-digital** (ADC) toma miles de [[muestreo|muestras]] por segundo y las guarda como números.

## Los conectores
| Conector | Uso |
|---|---|
| Jack de 3,5 mm verde | Salida a bocinas o audífonos |
| Jack de 3,5 mm rosa | Entrada de micrófono |
| Jack de 3,5 mm de 4 contactos | Audífonos con micrófono en un solo conector (celulares, laptops) |
| USB y USB-C | Audífonos, micrófonos e interfaces con su propio convertidor |
| HDMI y DisplayPort | Llevan sonido al monitor o televisor |
| Bluetooth | Audífonos y bocinas inalámbricos |

## Calidad
- Los audífonos **USB o bluetooth** tienen su propio convertidor: no dependen de la tarjeta de sonido de la PC.
- El bluetooth **comprime** el audio y agrega un pequeño retraso; en videojuegos o al grabar música se nota.
- Para grabar con buena calidad se usan **interfaces de audio** externas y micrófonos de estudio.

## Problemas comunes
- **No hay sonido:** revisa el volumen, que la salida elegida sea la correcta (bocinas, audífonos, HDMI) y que el conector esté en el verde.
- **El micrófono no funciona:** revisa los **permisos de privacidad** del sistema y que esté elegido el micrófono correcto.
- **Eco en videollamadas:** usa audífonos para que el micrófono no capte las bocinas.

?> Con el ícono de volumen de la barra de tareas puedes elegir rápidamente por dónde sale el sonido.`,
      fig: "muestreo", figTxt: "El sonido digital es una serie de muestras de la onda.",
      vida: "Si en una videollamada no te escuchan, revisa primero tres cosas: que no estés silenciado en la app, que el micrófono correcto esté elegido y que la app tenga permiso de usar el micrófono.",
      ej: { enun: "Conectas tu laptop al televisor por HDMI y el sonido sigue saliendo por la laptop. ¿Qué haces?", pasos: ["Haz clic en el ícono de volumen de la barra de tareas.", "Abre la lista de dispositivos de salida.", "Elige la salida del televisor (aparece con su nombre o como HDMI)."], res: "El sonido sale por el televisor junto con la imagen." },
      act: "Revisa en la configuración de sonido qué dispositivos de salida y entrada reconoce tu equipo. Graba una nota de voz y escúchala.",
      err: ["Conectar las bocinas en el conector rosa (micrófono).", "Olvidar los permisos de micrófono del sistema.", "Usar audífonos bluetooth para grabar música y sincronizar con video: tienen retraso."],
      quiz: [
        { t: "om", p: "¿Qué convierte los números del audio en un voltaje para la bocina?", o: ["El convertidor digital-analógico (DAC)", "El micrófono", "La pila", "El disco duro"], c: 0, e: "Se llama DAC: convertidor digital a analógico." },
        { t: "om", p: "¿De qué color suele ser el conector de micrófono?", o: ["Rosa", "Verde", "Azul", "Negro"], c: 0, e: "El verde es la salida." },
        { t: "vf", p: "El bluetooth comprime el audio y puede agregar un pequeño retraso.", c: true, e: "Se nota en juegos o al grabar." },
        { t: "om", p: "¿Cómo crea sonido una bocina?", o: ["Una bobina e imán mueven una membrana que empuja el aire", "Con luz", "Con calor", "Con una pantalla"], c: 0, e: "La membrana crea la onda." },
        { t: "om", p: "¿Qué ayuda a evitar el eco en videollamadas?", o: ["Usar audífonos", "Subir el volumen de las bocinas", "Apagar la cámara", "Cerrar el navegador"], c: 0, e: "Así el micrófono no capta las bocinas." }
      ],
      res: ["El DAC convierte números en voltaje; la bocina lo convierte en vibración.", "El micrófono y el ADC hacen el camino inverso.", "Verde es la salida y rosa el micrófono.", "USB y bluetooth traen su propio convertidor; el bluetooth comprime.", "Revisa la salida elegida y los permisos del micrófono."]
    },
    {
      id: "10-5", t: "Cámaras y escáneres", d: "El sensor como una cuadrícula de píxeles.", min: 25,
      preg: "¿Qué tienen en común la cámara de tu celular, una cámara web y un escáner?",
      obj: ["Explicar cómo un sensor de imagen convierte la luz en píxeles.", "Comparar cámaras y escáneres.", "Proteger tu privacidad con la cámara."],
      txt: `## El sensor de imagen
Una cámara digital tiene un **sensor**: una cuadrícula de millones de **fotodetectores** diminutos. Cada uno mide cuánta **luz** le llega y produce una pequeña carga eléctrica proporcional. Un convertidor la transforma en un número. Cada fotodetector da un [[píxel]].

Para captar **color**, sobre el sensor hay un mosaico de filtros rojos, verdes y azules (patrón de Bayer, con el doble de verdes porque el ojo es más sensible al verde). El procesador de la cámara combina los vecinos para calcular el color completo de cada píxel.

## ¿Megapíxeles o tamaño del sensor?
Los **megapíxeles** dicen cuántos fotodetectores tiene. Pero la calidad depende mucho del **tamaño del sensor**: en un sensor más grande, cada fotodetector es más grande, capta más luz y produce menos ruido, sobre todo de noche. Por eso una cámara profesional de 24 megapíxeles puede dar mejores fotos que un celular de 108. También importan la **lente** y el **procesamiento** (los celulares combinan varias fotos y usan inteligencia artificial).

## Cámaras web
Las de las laptops suelen ser pequeñas y sencillas (720p o 1080p). Para videollamadas, la **luz** importa más que la cámara: una ventana o una lámpara frente a ti mejora mucho la imagen.

## Escáneres
Un escáner de cama plana tiene una **barra** con una fila de sensores que **recorre** el documento iluminándolo, línea por línea. Su resolución se mide en **DPI**: 300 DPI basta para documentos; 600 o más para fotos o imprimir en grande.

Con el programa adecuado, el escáner puede hacer **reconocimiento de texto** (OCR): convertir la imagen de una página en texto editable. Hoy los celulares también escanean documentos con aplicaciones.

## Privacidad
- Tapa la cámara cuando no la uses (muchas laptops traen una tapa).
- La luz junto a la cámara indica que está activa: si se enciende sin razón, revisa qué programa la usa.
- Revisa en la configuración de privacidad qué aplicaciones tienen permiso de usar la cámara (lección 14.9).`,
      form: [["Píxeles escaneados = (ancho en pulgadas × DPI) × (alto en pulgadas × DPI)", "Hoja carta a 300 DPI: 2 550 × 3 300 ≈ 8,4 megapíxeles."]],
      fig: "pixeles", figTxt: "El sensor es una cuadrícula: cada fotodetector da un píxel.",
      vida: "Para escanear un documento oficial con el celular, ponlo sobre una superficie oscura, con buena luz y sin sombras, y usa el modo «documento» o una app de escaneo: recorta y endereza la imagen sola.",
      ej: { enun: "¿Cuántos píxeles tiene una página carta (8,5 × 11 pulgadas) escaneada a 300 DPI?", pasos: ["Ancho: 8,5 × 300 = 2 550 píxeles.", "Alto: 11 × 300 = 3 300 píxeles.", "Total: 2 550 × 3 300 = 8 415 000 píxeles."], res: "Unos 8,4 megapíxeles." },
      act: "Revisa en la configuración de privacidad de tu sistema qué aplicaciones pueden usar la cámara y el micrófono. Desactiva las que no lo necesiten.",
      err: ["Elegir una cámara solo por los megapíxeles.", "Escanear documentos a resoluciones altísimas: los archivos pesan muchísimo sin ganar legibilidad.", "Dejar la cámara destapada y sin revisar permisos."],
      quiz: [
        { t: "om", p: "¿Qué hace cada fotodetector del sensor?", o: ["Mide cuánta luz le llega", "Emite luz", "Guarda archivos", "Mide el sonido"], c: 0, e: "Cada uno da un píxel." },
        { t: "om", p: "¿Qué influye mucho en la calidad además de los megapíxeles?", o: ["El tamaño del sensor y la lente", "El color de la cámara", "El cable USB", "El nombre del modelo"], c: 0, e: "Un sensor grande capta más luz." },
        { t: "om", p: "¿Qué es el OCR de un escáner?", o: ["Convertir la imagen de una página en texto editable", "Imprimir a color", "Borrar documentos", "Comprimir audio"], c: 0, e: "Reconocimiento de texto." },
        { t: "vf", p: "Para videollamadas, la luz frente a ti mejora mucho la imagen.", c: true, e: "Importa más que la cámara." },
        { t: "om", p: "¿Qué resolución basta para escanear documentos de texto?", o: ["300 DPI", "10 DPI", "10 000 DPI", "1 DPI"], c: 0, e: "600 o más para fotos." }
      ],
      res: ["Un sensor de imagen es una cuadrícula de fotodetectores.", "Los filtros de colores permiten calcular el color de cada píxel.", "El tamaño del sensor, la lente y el procesamiento importan tanto como los megapíxeles.", "El escáner recorre la página línea por línea; 300 DPI basta para documentos.", "Cuida la privacidad de tu cámara."]
    },
    {
      id: "10-6", t: "Impresoras", d: "Inyección de tinta, láser y 3D.", min: 35,
      preg: "¿Por qué hay impresoras baratas con tinta carísima y otras caras que imprimen barato?",
      obj: ["Explicar cómo imprimen las impresoras de tinta, láser y 3D.", "Elegir una impresora según el uso.", "Resolver problemas comunes de impresión."],
      txt: `## Inyección de tinta
Un cabezal con **cientos de boquillas** microscópicas se mueve de un lado a otro sobre el papel y lanza **gotitas de tinta** de cuatro colores: cian, magenta, amarillo y negro (**CMYK**). En el papel los colores se forman **restando** luz (al revés que en la pantalla, que usa RGB). Hay dos métodos: calentar la tinta para que una burbuja la empuje, o usar un cristal que vibra.

- **Ventajas:** buena calidad en fotos, impresoras baratas.
- **Desventajas:** los cartuchos pueden ser caros por página; si no se usa, la tinta se seca y tapa las boquillas.
- Las impresoras de **tanque de tinta** (se rellenan con botellas) cuestan más al comprarlas pero imprimen muchísimo más barato.

## Láser
Usa **electricidad estática** (la misma de la [[descarga electrostática]]) y polvo:
1. Un **tambor** se carga eléctricamente.
2. Un **láser** «dibuja» la página sobre el tambor, descargando las zonas donde habrá texto.
3. El **tóner** (polvo finísimo) se pega solo en esas zonas.
4. El tóner pasa al papel.
5. Un **fusor** caliente (unos 200 °C) lo derrite y lo fija.

- **Ventajas:** muy rápida, costo bajo por página, el tóner no se seca. Ideal para documentos en blanco y negro.
- **Desventajas:** las de color son caras; menos aptas para fotos. Al encender consumen mucha energía (por eso no se conectan al no-break).

## Impresión 3D
Una impresora 3D fabrica **objetos** capa por capa. La más común derrite un **filamento de plástico** y lo deposita en líneas finas, capa sobre capa, siguiendo un modelo 3D dividido en rebanadas por un programa. Otras usan resina líquida que endurece con luz. Se usan para prototipos, piezas de repuesto, maquetas y educación.

## ¿Cuál elegir?
| Uso | Recomendación |
|---|---|
| Pocas páginas, alguna foto | Inyección de tinta (mejor de tanque) |
| Muchos documentos en blanco y negro | Láser monocromática |
| Oficina con escaneo | Multifuncional |
| Prototipos y piezas | Impresora 3D |

## Problemas comunes
- **No imprime:** revisa que esté encendida, con papel, conectada (USB o wifi) y elegida como impresora en el programa. Mira la **cola de impresión** y cancela trabajos atorados.
- **Rayas o colores faltantes:** usa la función de limpieza de cabezales.
- **Atasco de papel:** apágala y saca el papel con cuidado en el sentido en que avanza.
- **No la reconoce:** instala su **controlador** desde la página oficial del fabricante (lección 10.8).`,
      fig: "pixeles", figTxt: "La impresora reproduce los píxeles con puntos de tinta o tóner.",
      vida: "Si casi nunca imprimes, una impresora de tinta puede secarse entre usos. Imprimir una página de prueba de color cada semana o dos ayuda a mantener las boquillas limpias.",
      ej: { enun: "Una escuela imprime 2 000 páginas de texto al mes. ¿Inyección de tinta de cartucho o láser monocromática?", pasos: ["Volumen alto y en blanco y negro.", "La láser tiene un costo por página mucho menor y no se seca.", "Es más rápida para muchas copias."], res: "Láser monocromática (o una de tanque si también necesitan color)." },
      act: "Si tienes impresora, abre su cola de impresión y su página de configuración. Imprime una página de prueba y revisa si todos los colores salen bien.",
      err: ["Elegir la impresora solo por su precio sin calcular el costo por página.", "Jalar el papel atascado con la impresora encendida o hacia atrás.", "Descargar controladores de sitios que no son del fabricante."],
      quiz: [
        { t: "om", p: "¿Cómo imprime una impresora de inyección?", o: ["Lanzando gotitas de tinta con boquillas microscópicas", "Con un láser y tóner", "Derritiendo plástico", "Con una cámara"], c: 0, e: "Usa colores CMYK." },
        { t: "om", p: "¿Qué fija el tóner al papel en una impresora láser?", o: ["El fusor caliente", "Una gota de agua", "Un imán", "La pantalla"], c: 0, e: "Lo derrite a unos 200 °C." },
        { t: "om", p: "¿Qué impresora conviene para muchos documentos en blanco y negro?", o: ["Láser monocromática", "Impresora 3D", "Inyección de cartucho", "Ninguna"], c: 0, e: "Bajo costo por página." },
        { t: "vf", p: "Una impresora 3D fabrica objetos capa por capa.", c: true, e: "A partir de un modelo dividido en rebanadas." },
        { t: "om", p: "¿Qué colores usa la impresión en papel?", o: ["Cian, magenta, amarillo y negro", "Rojo, verde y azul", "Solo negro", "Blanco y gris"], c: 0, e: "Son los colores CMYK, que restan luz." }
      ],
      res: ["La inyección lanza gotitas de tinta CMYK.", "La láser usa un tambor, tóner y un fusor caliente.", "La impresión 3D fabrica objetos capa por capa.", "Elige según el volumen, el color y el costo por página.", "Para problemas: revisa conexión, cola de impresión y controlador."]
    },
    {
      id: "10-7", t: "Puertos y cables", d: "USB (A, C y versiones), Thunderbolt y jack; por qué no todo USB-C es igual.", min: 40,
      preg: "Dos cables USB-C idénticos por fuera: uno carga tu laptop y transfiere a 1 000 MB/s; el otro apenas carga el celular. ¿Por qué?",
      obj: ["Distinguir el conector de la versión del USB.", "Reconocer los puertos más comunes.", "Elegir el cable y el puerto adecuados."],
      txt: `## USB: el conector universal
El **[[USB]]** (bus serie universal) se creó en 1996 para reemplazar la maraña de conectores distintos. Hoy conecta casi todo. Pero hay que separar dos cosas: la **forma del conector** y la **versión** (la velocidad y las funciones).

## Los conectores
| Conector | Cómo es | Dónde |
|---|---|---|
| USB-A | Rectangular, entra de un solo lado | Computadoras, cargadores, memorias |
| USB-C | Ovalado y simétrico, entra de cualquier lado | Celulares, laptops, tablets actuales |
| Micro-USB | Pequeño y trapezoidal | Celulares y accesorios antiguos |
| USB-B | Casi cuadrado | Impresoras |

## Las versiones (velocidad)
| Versión | Velocidad máxima teórica | Real aproximada |
|---|---|---|
| USB 2.0 | 480 Mbps | ≈ 40 MB/s |
| USB 3.2 Gen 1 (antes USB 3.0) | 5 Gbps | ≈ 450 MB/s |
| USB 3.2 Gen 2 | 10 Gbps | ≈ 1 000 MB/s |
| USB4 / Thunderbolt 4 | 40 Gbps | ≈ 3 000 MB/s |
| USB4 v2 / Thunderbolt 5 | 80 Gbps o más | más todavía |

La conexión va a la velocidad del **más lento** de los tres: el puerto, el cable y el aparato.

## Por qué no todo USB-C es igual
**USB-C es solo la forma.** Un puerto o cable USB-C puede ser USB 2.0 (lento) o USB4. Además puede o no llevar **video** (modo DisplayPort) y distinta **potencia de carga** (de 15 W a 240 W con USB Power Delivery). Por eso:
- Los cables de carga baratos suelen ser USB 2.0: cargan, pero transfieren lento.
- Para cargar una laptop hace falta un cargador y un cable que soporten esa potencia.
- Busca los símbolos junto al puerto: un **rayo** (Thunderbolt), una **D** (DisplayPort), «SS 10» (10 Gbps) o un enchufe (carga).

## Otros puertos
- **Thunderbolt:** creado por Intel y Apple; usa el conector USB-C, muy rápido, permite monitores y estaciones de acoplamiento.
- **Red RJ45 ([[Ethernet]]):** cable de internet (módulo 13).
- **Jack de audio de 3,5 mm** (lección 10.4).
- **HDMI y DisplayPort** (lección 8.7).
- **Lector de tarjetas SD.**

## Cuidados
- No fuerces un conector: si no entra, gíralo (USB-A) o revisa que sea el correcto.
- Quita los cables jalando del conector, no del cable.
- Un puerto USB flojo o con polvo puede causar desconexiones: límpialo con aire, nunca con objetos metálicos.

?> Los «concentradores» (hubs) USB multiplican puertos, pero comparten la velocidad y la energía de un solo puerto.`,
      form: [["Tiempo de transferencia (s) = tamaño (MB) ÷ velocidad (MB/s)", "20 GB por USB 2.0 (40 MB/s): 20 000 ÷ 40 = 500 s."]],
      fig: "puertos", figTxt: "La forma del conector no dice su velocidad: mira la versión.",
      vida: "Si tu disco externo copia lento, revisa que esté en un puerto USB 3 (a menudo azul o con «SS») y no en uno USB 2.0, y que el cable sea el original.",
      ej: { enun: "¿Cuánto tarda copiar 20 GB por USB 2.0 (40 MB/s) y por USB 3.2 Gen 2 (1 000 MB/s)?", pasos: ["20 GB = 20 000 MB.", "USB 2.0: 20 000 ÷ 40 = 500 s (más de 8 minutos).", "USB 3.2 Gen 2: 20 000 ÷ 1 000 = 20 s."], res: "Más de 8 minutos frente a 20 segundos." },
      act: "Revisa los puertos de tu computadora y busca los símbolos o colores que indican su versión. Anota cuáles son USB-A, cuáles USB-C y si alguno tiene el símbolo de Thunderbolt o DisplayPort.",
      err: ["Pensar que todo USB-C es rápido y saca video.", "Usar un cable de carga barato para transferir archivos grandes.", "Limpiar un puerto con una aguja o un clip."],
      quiz: [
        { t: "om", p: "¿Qué indica «USB-C»?", o: ["La forma del conector", "La velocidad", "La marca", "El color"], c: 0, e: "La velocidad depende de la versión." },
        { t: "om", p: "¿Qué velocidad real aproximada tiene USB 2.0?", o: ["40 MB/s", "1 000 MB/s", "3 000 MB/s", "1 MB/s"], c: 0, e: "480 Mbps teóricos." },
        { t: "vf", p: "La conexión va a la velocidad del más lento entre puerto, cable y aparato.", c: true, e: "Revisa los tres." },
        { t: "om", p: "¿Qué símbolo indica Thunderbolt junto a un puerto?", o: ["Un rayo", "Una nota musical", "Una casa", "Un candado"], c: 0, e: "Usa el conector USB-C." },
        { t: "om", p: "¿Cuál es la ventaja física del conector USB-C?", o: ["Entra de cualquier lado", "Es el más grande", "Solo sirve para audio", "No necesita cable"], c: 0, e: "Es simétrico." }
      ],
      res: ["USB es el conector universal; la forma y la versión son cosas distintas.", "Los conectores comunes son USB-A, USB-C, Micro-USB y USB-B.", "Las versiones van de USB 2.0 (≈ 40 MB/s) a USB4 y Thunderbolt.", "No todo USB-C es rápido, carga mucho ni saca video.", "La velocidad la marca el más lento: puerto, cable o aparato."]
    },
    {
      id: "10-8", t: "Controladores (drivers)", d: "El traductor entre el aparato y el sistema.", min: 30,
      preg: "Conectas una impresora nueva y la computadora dice «dispositivo desconocido». ¿Qué le falta?",
      obj: ["Explicar qué es un controlador.", "Instalar y actualizar controladores de forma segura.", "Usar el Administrador de dispositivos."],
      txt: `## El traductor
Cada aparato habla «su propio idioma»: una impresora de una marca no se maneja igual que la de otra. El sistema operativo no puede conocerlos todos. La solución es el **[[controlador]]** (*driver*): un pequeño programa que actúa como **traductor** entre el sistema operativo y un aparato concreto.

Cuando un programa quiere imprimir, le dice al sistema «imprime esta página». El sistema se lo pasa al controlador de **tu** impresora, que lo traduce a las órdenes exactas que ese modelo entiende.

## Dónde están los controladores
- **Incluidos en el sistema:** Windows, macOS y Linux traen miles de controladores genéricos. Por eso teclados, mouse, memorias USB y muchos audífonos funcionan solos al conectarlos.
- **De Windows Update:** muchos se descargan solos la primera vez que conectas el aparato.
- **Del fabricante:** para tarjetas gráficas, impresoras, algunas tarjetas de sonido o de red, conviene instalar el controlador desde la **página oficial** del fabricante. A veces incluyen programas extra útiles.

## El Administrador de dispositivos
En Windows (clic derecho en Inicio → Administrador de dispositivos) verás todos los aparatos agrupados. Un **triángulo amarillo** indica un problema con el controlador; «dispositivo desconocido» significa que no tiene controlador. Desde ahí puedes actualizar, desinstalar o volver a la versión anterior de un controlador.

## Cuándo actualizar
- **Tarjeta gráfica:** conviene actualizar, sobre todo si juegas: las versiones nuevas mejoran el rendimiento y corrigen errores.
- **Después de instalar el sistema** desde cero: instala los controladores de la placa (chipset, red, audio).
- **Si algo falla** después de una actualización: usa «Revertir al controlador anterior».
- Si todo funciona bien, no hace falta perseguir cada versión nueva del resto de controladores.

## Cuidado con los «actualizadores de drivers»
Hay programas que prometen actualizar todos tus controladores automáticamente. Muchos instalan versiones equivocadas, publicidad o incluso programas maliciosos. Usa **Windows Update** y las **páginas oficiales**.

## Controladores y seguridad
Un controlador tiene **mucho poder** dentro del sistema, porque habla directo con el hardware. Por eso Windows exige que estén **firmados** digitalmente, y nunca debes instalar controladores de origen desconocido.

?> En Linux, la mayoría de los controladores vienen incluidos en el núcleo; los de algunas tarjetas gráficas y de wifi se instalan aparte.`,
      fig: "so", figTxt: "Los controladores conectan el sistema operativo con cada aparato.",
      vida: "Si tu laptop no tiene sonido o wifi después de reinstalar Windows, casi siempre faltan los controladores: descárgalos de la página de soporte del modelo de tu laptop.",
      ej: { enun: "Conectas una impresora y aparece «dispositivo desconocido». ¿Qué haces?", pasos: ["Abre Configuración → Windows Update y busca actualizaciones (a veces la instala sola).", "Si no aparece, entra a la página oficial del fabricante, sección Soporte o Descargas.", "Busca el modelo exacto de la impresora y tu sistema operativo.", "Descarga e instala el controlador y vuelve a conectarla."], res: "La impresora aparece con su nombre y se puede usar." },
      act: "Abre el Administrador de dispositivos y revisa si hay algún aparato con triángulo amarillo. Busca la versión del controlador de tu tarjeta gráfica o de tus gráficos integrados.",
      err: ["Usar programas «actualizadores» de dudosa procedencia.", "Descargar controladores de páginas que no son del fabricante.", "Instalar el controlador de otro modelo parecido."],
      quiz: [
        { t: "om", p: "¿Qué es un controlador?", o: ["Un programa que traduce entre el sistema y un aparato", "Un control de videojuegos", "Una pieza de la fuente", "Un tipo de cable"], c: 0, e: "Driver, en inglés." },
        { t: "om", p: "¿Dónde conviene descargar el controlador de una impresora?", o: ["En la página oficial del fabricante", "En cualquier sitio de descargas", "En un correo desconocido", "En una red social"], c: 0, e: "O desde Windows Update." },
        { t: "om", p: "¿Qué indica un triángulo amarillo en el Administrador de dispositivos?", o: ["Un problema con el controlador de ese aparato", "Que está nuevo", "Que es rápido", "Que está apagado"], c: 0, e: "Revisa o instala su controlador." },
        { t: "vf", p: "Conviene actualizar los controladores de la tarjeta gráfica si juegas.", c: true, e: "Mejoran rendimiento y corrigen errores." },
        { t: "om", p: "¿Por qué Windows exige controladores firmados?", o: ["Porque tienen mucho poder dentro del sistema", "Por estética", "Para que ocupen menos", "Para que sean más baratos"], c: 0, e: "Evita controladores maliciosos." }
      ],
      res: ["Un controlador traduce entre el sistema operativo y un aparato.", "El sistema trae muchos genéricos; otros vienen de Windows Update o del fabricante.", "El Administrador de dispositivos muestra problemas y permite actualizar o revertir.", "Actualiza la gráfica; el resto, si algo falla o tras reinstalar.", "Evita «actualizadores» dudosos y controladores de origen desconocido."]
    }
  ]
});
