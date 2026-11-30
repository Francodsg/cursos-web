// M0. Bienvenida y cómo usar el curso
registrarModulo({
  id: "m0", n: 0, nivel: 0, titulo: "Bienvenida y cómo usar el curso", quizMin: 15, quizN: 10, soloExtra: true,
  objetivo: "Conocer el curso, las herramientas de la web y las reglas de seguridad antes de tocar hardware.",
  clave: "bienvenida inicio seguridad estatica como usar",
  actividades: ["Hacer el inventario de las «computadoras» de tu casa: cuenta todos los aparatos que reciben datos, los procesan y muestran un resultado.", "Firmar (en papel o en tus notas) el compromiso de seguridad de la lección 0.3.", "Probar el buscador con la tecla «/» y buscar «memoria RAM»."],
  ejemplos: ["La descarga de electricidad estática que sientes al tocar una perilla puede superar los 3 000 voltios: no te hace daño, pero puede dañar un módulo de memoria RAM.", "Una casa típica tiene más de 10 computadoras: celulares, televisor, router, consola, microondas, lavadora, auto…"],
  sims: [], calcs: [],
  evaluacion: "Quiz diagnóstico de 10 preguntas (15 min) sobre todo el curso, sin calificación: sirve para saber por dónde empezar.",
  extra: [
    { t: "om", p: "¿Qué parte de la computadora hace los cálculos y ejecuta las instrucciones?", o: ["El procesador (CPU)", "El monitor", "El teclado", "La fuente de poder"], c: 0, e: "El procesador es el «cerebro» o, mejor dicho, el cocinero que sigue la receta (el programa). Lo verás en el módulo 4.", lec: "1-1" },
    { t: "vf", p: "La memoria RAM conserva su información aunque apagues la computadora.", c: false, e: "La RAM es volátil: se borra al apagar. Lo que permanece se guarda en el disco duro o en el SSD (módulos 5 y 6).", lec: "1-1" },
    { t: "om", p: "¿Cuántos bits tiene un byte?", o: ["2", "8", "10", "1000"], c: 1, e: "Un byte son 8 bits. Lo estudiarás en el módulo 2.", lec: "1-1" },
    { t: "om", p: "¿Qué es Windows?", o: ["Un sistema operativo", "Un procesador", "Un virus", "Un tipo de memoria"], c: 0, e: "Windows, Linux, macOS y Android son sistemas operativos: el software que administra la computadora (módulo 11).", lec: "1-3" },
    { t: "om", p: "¿Qué pieza conecta entre sí al procesador, la memoria y los discos?", o: ["La tarjeta madre", "El mouse", "El router", "La impresora"], c: 0, e: "La tarjeta madre (placa base) es la «ciudad» donde viven y se comunican todas las piezas (módulo 7).", lec: "1-1" },
    { t: "vf", p: "Un SSD no tiene partes que se muevan.", c: true, e: "El SSD guarda los datos en chips de memoria flash; el disco duro, en cambio, tiene platos que giran (módulo 6).", lec: "1-3" },
    { t: "om", p: "¿Qué hace la tarjeta gráfica?", o: ["Calcula y dibuja las imágenes que ves en la pantalla", "Guarda tus fotos para siempre", "Conecta a internet", "Enfría el procesador"], c: 0, e: "La GPU dibuja millones de píxeles por segundo (módulo 8).", lec: "1-1" },
    { t: "om", p: "¿Cuál es la contraseña más segura?", o: ["Una frase larga y única, como cafe-tortuga-lluvia-violin", "123456", "Tu fecha de nacimiento", "La misma contraseña para todo"], c: 0, e: "Las frases largas y únicas son difíciles de adivinar y fáciles de recordar (módulo 14).", lec: "0-3" },
    { t: "om", p: "Antes de abrir el gabinete de una computadora debes…", o: ["Apagarla, desenchufarla y descargarte de estática", "Dejarla encendida para ver si funciona", "Mojarte las manos para no hacer estática", "Abrir primero la fuente de poder"], c: 0, e: "Es la regla de oro del curso (lección 0.3).", lec: "0-3" },
    { t: "om", p: "¿Qué significa hacer un respaldo?", o: ["Guardar una copia de tus archivos en otro lugar", "Borrar los archivos viejos", "Instalar un antivirus", "Cambiar la contraseña"], c: 0, e: "Un respaldo es una copia de seguridad. La regla 3-2-1 se explica en la lección 14.7.", lec: "0-3" },
    { t: "vf", p: "El wifi usa ondas de radio para enviar datos.", c: true, e: "El wifi y el bluetooth transmiten datos con ondas de radio (módulo 13).", lec: "1-2" }
  ],
  lecciones: [
    {
      id: "0-1", t: "Bienvenida: qué aprenderás", d: "Mapa del curso, niveles, rutas, cómo se mide el progreso y el certificado.", min: 15,
      preg: "Usas una computadora o un celular todos los días… pero ¿sabes qué pasa dentro cuando tocas la pantalla o das un clic?",
      obj: ["Conocer los niveles, módulos y rutas del curso.", "Saber cómo se mide tu progreso y cómo obtener el certificado."],
      txt: `¡Bienvenida o bienvenido! Este curso está pensado para personas **sin ningún conocimiento previo**. No necesitas saber programar ni haber abierto nunca una computadora. Solo necesitas curiosidad y unas horas a la semana.

Una [[computadora]] parece una caja mágica, pero no lo es. Por dentro hay piezas que cumplen tareas muy concretas, y todas juntas siguen una idea sencilla: **recibir datos, procesarlos, guardarlos y mostrar un resultado**. Al terminar el curso podrás explicar con tus propias palabras qué hace cada pieza, elegir piezas compatibles, armar una PC paso a paso, mantenerla y resolver las fallas más comunes.

## Cómo está organizado
El curso tiene **19 módulos** (M0 a M18), **156 lecciones** y una duración total de **99 horas y 35 minutos**, repartidos en niveles:

| Nivel | Qué aprenderás |
|---|---|
| 0. Bienvenida | Cómo usar el curso y las reglas de seguridad. |
| 1. Fundamentos | Qué es una computadora, su historia, el sistema binario y la lógica. |
| 2. El hardware por dentro | Procesador, RAM, almacenamiento, tarjeta madre, tarjeta gráfica, fuente y periféricos. |
| 3. El software | El arranque, el sistema operativo y los programas. |
| 4. Conectados y seguros | Redes, internet, wifi, bluetooth y seguridad. |
| 5. Manos a la obra | Armar una PC, mantenimiento, fallas y otras computadoras. |
| Cierre | Proyecto final y examen final. |

## Cómo es cada lección
Todas las lecciones siguen la misma plantilla: una **pregunta inicial**, los **objetivos**, la **explicación** con ejemplos de la vida diaria, un **diagrama**, un **ejemplo paso a paso**, una actividad **«Pruébalo»** (en un simulador o en tu propio equipo), los **errores frecuentes**, las **palabras clave**, un **mini-quiz de 5 preguntas** y un **resumen**.

## Rutas
Puedes seguir la **ruta completa** (M0 a M18) o una ruta temática: «Quiero armar mi PC», «Quiero usar mejor mi computadora» o «Quiero entender a fondo». No hay bloqueos: puedes estudiar en el orden que quieras.

## Progreso y certificado
Una lección se marca como completada cuando llegas al final y respondes su mini-quiz. Cada módulo termina con un **quiz** que se aprueba con el 70 %. Al final hay un **proyecto** y un **examen final**. Tu nota final se calcula así: quizzes de módulo 40 %, examen final 40 % y proyecto 20 %.`,
      fig: "ipo", figTxt: "La idea central de todo el curso: entrada, proceso, salida y almacenamiento.",
      vida: "Piensa en tu celular: la pantalla táctil es **entrada**, el chip que hay dentro hace el **proceso**, la pantalla y la bocina son **salida**, y la memoria guarda tus fotos (**almacenamiento**). Al terminar el curso entenderás cada una de esas partes.",
      ej: { enun: "Quieres armar tu propia PC dentro de unos meses y no sabes por dónde empezar.", pasos: ["Haz el quiz diagnóstico de este módulo para saber qué sabes ya.", "Elige la ruta «Quiero armar mi PC» en el mapa del curso.", "Estudia primero los módulos de piezas (M4 a M10) y después el M15 (armado) y el M16 (mantenimiento)."], res: "Tendrás un plan claro: primero entender cada pieza y después armarla con seguridad." },
      act: "Abre el [mapa del curso](#/curso), elige una ruta y anota en una hoja cuántas horas a la semana le dedicarás.",
      err: ["Pensar que hace falta saber matemáticas avanzadas: solo usarás sumas, restas, multiplicaciones y divisiones.", "Saltarse la lección de seguridad (0.3) antes de abrir una computadora.", "Querer memorizar todo: es mejor entender las ideas y volver a consultar cuando lo necesites."],
      quiz: [
        { t: "om", p: "¿Cuántas lecciones tiene el curso?", o: ["156", "19", "50", "300"], c: 0, e: "Son 156 lecciones repartidas en 19 módulos." },
        { t: "om", p: "¿Qué porcentaje se necesita para aprobar un quiz de módulo?", o: ["70 %", "50 %", "100 %", "30 %"], c: 0, e: "Cada quiz de módulo se aprueba con el 70 %." },
        { t: "vf", p: "Para hacer este curso necesitas saber programar.", c: false, e: "El curso empieza desde cero; no necesitas conocimientos previos." },
        { t: "om", p: "¿Cuánto cuenta el examen final en la nota final?", o: ["40 %", "10 %", "100 %", "20 %"], c: 0, e: "Quizzes de módulo 40 %, examen final 40 % y proyecto 20 %." },
        { t: "om", p: "¿Cuándo se marca una lección como completada?", o: ["Al llegar al final y responder su mini-quiz", "Al abrirla", "Al cerrar el navegador", "Nunca"], c: 0, e: "Hay que llegar al final de la lección y hacer el mini-quiz (también puedes marcarla a mano)." }
      ],
      res: ["El curso tiene 19 módulos, 156 lecciones y unas 99 h 35 min de estudio.", "Está organizado en niveles: fundamentos, hardware, software, redes y seguridad, y manos a la obra.", "Cada lección sigue la misma plantilla y termina con un mini-quiz de 5 preguntas.", "Puedes elegir una ruta completa o temática, sin bloqueos.", "La nota final suma quizzes (40 %), examen final (40 %) y proyecto (20 %)."]
    },
    {
      id: "0-2", t: "Cómo estudiar con esta web", d: "Buscador, progreso, quizzes, modo oscuro, simuladores y glosario.", min: 15,
      preg: "Si dejas el curso a la mitad y vuelves en una semana, ¿cómo sabrás dónde te quedaste?",
      obj: ["Usar el buscador, el glosario y los simuladores.", "Entender dónde se guarda tu progreso y cómo hacer una copia."],
      txt: `Esta web funciona **sin internet** y **sin crear una cuenta**. Puedes abrirla con doble clic en el archivo index.html o desde su dirección en línea. Todo lo que haces se guarda **solo en tu navegador**: nadie más lo ve.

## El buscador
Arriba está el buscador. Pulsa la tecla **«/»** para ir directo a él. Entiende palabras con o sin acentos y también **sinónimos**: si escribes «ordenador», «placa base» o «ratón», encontrará «computadora», «tarjeta madre» y «mouse». Tolera un error de escritura y muestra resultados mientras escribes: lecciones, términos del glosario, simuladores y calculadoras.

## Tu progreso
El progreso se guarda automáticamente en el [[almacenamiento local]] del navegador. Si recargas la página o la cierras, sigue ahí. En la página **Mi progreso** verás cuántas lecciones llevas, tus notas en los quizzes y tus insignias.

?> Si borras los datos del navegador o usas el modo incógnito, el progreso se pierde. Por eso, en **Mi progreso** puedes **exportar** un archivo de respaldo e **importarlo** después en otro navegador o computadora. ¡Es tu primer respaldo del curso!

## Los quizzes
- **Mini-quiz** al final de cada lección: 5 preguntas con la explicación de cada respuesta.
- **Quiz de módulo**: 15 o 20 preguntas elegidas al azar; algunas cambian sus números en cada intento (por ejemplo, conversiones a binario).
- **Examen final** de 40 preguntas.

Hay preguntas de opción múltiple, de verdadero o falso, de escribir un número o una respuesta corta, de ordenar pasos y de señalar una zona en un diagrama.

## El laboratorio
El laboratorio reúne **18 simuladores** (una CPU de juguete, puertas lógicas, una terminal de Linux, un ensamblador de PC…) y **7 calculadoras**. Muchos aparecen dentro de las lecciones, en la sección «Pruébalo».

## Modo claro y oscuro
El botón de la luna o el sol, arriba a la derecha, cambia entre modo claro y oscuro. Por omisión se usa el mismo modo que tu sistema.

## Glosario y más
El [glosario](#/glosario) explica cada término técnico. En el texto de las lecciones, las palabras subrayadas llevan a su definición. También hay [personajes](#/personajes), una [línea de tiempo](#/linea-de-tiempo), una página de [mitos y verdades](#/mitos) y una [lista de compra](#/compra).`,
      fig: "capas", figTxt: "La web es una aplicación más: funciona sobre el navegador, que funciona sobre el sistema operativo y el hardware.",
      vida: "Igual que en un videojuego guardas la partida, aquí el navegador guarda tu avance. Y si cambias de consola, necesitas pasar la partida: eso es exportar e importar tu progreso.",
      ej: { enun: "Estudias en la computadora de la escuela y quieres seguir en la de tu casa.", pasos: ["En la escuela, abre Mi progreso y pulsa «Exportar progreso»: se descarga un archivo .json.", "Guarda el archivo en una memoria USB o envíatelo por correo.", "En casa, abre la web, ve a Mi progreso, pulsa «Importar progreso» y elige el archivo."], res: "Tu avance, tus quizzes y tus insignias aparecen en la computadora de tu casa." },
      act: "Pulsa la tecla «/», escribe «placa base» y comprueba que el buscador encuentra la tarjeta madre. Después cambia al modo oscuro y vuelve al claro.",
      err: ["Estudiar en modo incógnito: al cerrar la ventana se borra el progreso.", "Creer que el progreso se guarda «en internet»: se guarda solo en ese navegador de ese equipo.", "No leer la explicación de las respuestas del mini-quiz: ahí está buena parte del aprendizaje."],
      quiz: [
        { t: "om", p: "¿Qué tecla lleva directo al buscador?", o: ["/", "Enter", "F5", "Espacio"], c: 0, e: "La tecla «/» pone el cursor en el buscador." },
        { t: "vf", p: "El progreso del curso se guarda en un servidor de internet.", c: false, e: "Se guarda solo en el almacenamiento local de tu navegador." },
        { t: "om", p: "¿Cómo pasas tu progreso a otra computadora?", o: ["Exportándolo a un archivo e importándolo allá", "No se puede", "Tomando una foto de la pantalla", "Abriendo la web en modo incógnito"], c: 0, e: "Exportar crea un archivo de respaldo que puedes importar en otro navegador." },
        { t: "om", p: "Si buscas «ratón», el buscador encuentra…", o: ["Las lecciones sobre el mouse", "Nada", "Solo lecciones de animales", "Un error"], c: 0, e: "El buscador conoce sinónimos como ratón y mouse." },
        { t: "om", p: "¿Cuántos simuladores tiene el laboratorio?", o: ["18", "3", "100", "Ninguno"], c: 0, e: "Hay 18 simuladores y 7 calculadoras." }
      ],
      res: ["La web funciona sin internet y sin cuenta.", "El buscador entiende sinónimos, acentos y errores pequeños; se abre con «/».", "El progreso se guarda en el navegador y se puede exportar e importar.", "Hay mini-quizzes, quizzes de módulo y un examen final con varios tipos de preguntas.", "El laboratorio tiene 18 simuladores y 7 calculadoras."]
    },
    {
      id: "0-3", t: "Seguridad antes de abrir una computadora", d: "Desenchufar, electricidad estática, qué nunca se abre, cuidar tus datos antes de experimentar.", min: 20,
      preg: "¿Sabías que la pequeña chispa que sientes al tocar una perilla puede dañar para siempre una memoria RAM?",
      obj: ["Aplicar los pasos de seguridad antes de abrir un equipo.", "Reconocer las piezas que nunca deben abrirse.", "Proteger tus datos antes de experimentar con el software."],
      txt: `En varios módulos abrirás una computadora, la limpiarás o la armarás. Es una actividad segura **si sigues unas reglas sencillas**. Hay dos riesgos: que **tú** te lastimes y que **la computadora** se dañe.

## La regla de oro
!> Antes de abrir una computadora: **apágala, desenchúfala y descárgate de electricidad estática**. Nunca abras la **fuente de poder**, un **monitor** ni una **batería hinchada**.

## Paso a paso
1. Apaga el equipo desde el sistema operativo y espera a que se apague del todo.
2. **Desenchufa** el cable de la pared. En una laptop, desconecta el cargador.
3. Presiona el botón de encendido unos segundos: así se descargan los capacitores que guardan un poco de energía.
4. Trabaja sobre una **mesa**, no sobre una alfombra, con buena luz y un recipiente para los tornillos.
5. **Descárgate**: toca una parte metálica sin pintar del gabinete o usa una **pulsera antiestática**.
6. Sujeta las piezas por los **bordes**, sin tocar los contactos dorados ni los chips.

## ¿Qué es la electricidad estática?
Al caminar sobre una alfombra o quitarte un suéter, tu cuerpo acumula carga eléctrica. Cuando tocas algo metálico, esa carga salta en forma de chispa: es una [[descarga electrostática]]. Puede tener **miles de voltios**; no te hace daño porque dura una fracción de segundo, pero los chips de una computadora trabajan con voltajes de alrededor de 1 voltio y se pueden dañar aunque no veas ninguna chispa.

## Lo que nunca se abre
| Pieza | Por qué |
|---|---|
| Fuente de poder | Sus capacitores pueden guardar energía peligrosa incluso desenchufada. |
| Monitor o televisor | Tiene circuitos de alto voltaje. |
| Batería hinchada | Las baterías de litio dañadas pueden incendiarse; no la perfores ni la cargues: llévala a reciclar. |
| Disco duro | Abrirlo deja entrar polvo y lo destruye. |

## Cuida también tus datos
Antes de cambiar configuraciones, instalar un sistema operativo o probar programas, haz un **respaldo** de tus archivos importantes. Y si la computadora no es tuya, **pide permiso** antes de abrirla o cambiar algo.

+> Compromiso de seguridad: «Desenchufaré antes de abrir, me descargaré de estática, no abriré fuentes, monitores ni baterías, y respaldaré mis datos antes de experimentar».`,
      fig: "seguridad", figTxt: "Cinco pasos antes de abrir el gabinete.",
      vida: "Si alguna vez tu celular o tu laptop tiene la batería **inflada** (la carcasa se levanta o la pantalla se despega), deja de usarlo y de cargarlo, y llévalo a un servicio técnico o a un punto de reciclaje. Es una de las pocas situaciones peligrosas de verdad.",
      ej: { enun: "Vas a abrir tu PC de escritorio para limpiar el polvo.", pasos: ["Apagas desde el menú de inicio y desenchufas el cable de la pared.", "Presionas el botón de encendido 5 segundos para descargar los capacitores.", "Llevas la PC a una mesa sin alfombra y tocas el metal del gabinete antes de meter las manos.", "Limpias sin tocar los contactos y sujetando los ventiladores para que no giren."], res: "Terminas la limpieza sin riesgo para ti ni para el equipo." },
      act: "Revisa dónde trabajarías en tu casa para abrir una computadora: ¿hay una mesa sin alfombra, buena luz y un recipiente para tornillos? Escribe tu compromiso de seguridad.", seg: "verde",
      err: ["Abrir la computadora con el cable conectado «porque está apagada»: la fuente sigue recibiendo energía.", "Trabajar sobre una alfombra o con ropa de lana, que generan mucha estática.", "Pensar que si no ves la chispa no hay descarga: muchas descargas dañinas son invisibles."],
      quiz: [
        { t: "om", p: "¿Qué debes hacer primero antes de abrir el gabinete?", o: ["Apagar y desenchufar", "Quitar el procesador", "Abrir la fuente", "Mojar los ventiladores"], c: 0, e: "Primero se apaga y se desenchufa." },
        { t: "vf", p: "Una fuente de poder desenchufada es completamente segura de abrir.", c: false, e: "Sus capacitores pueden conservar energía peligrosa. Nunca la abras." },
        { t: "om", p: "¿Para qué sirve una pulsera antiestática?", o: ["Para descargar la electricidad estática de tu cuerpo", "Para medir el voltaje", "Para enfriar el procesador", "Para decorar"], c: 0, e: "Mantiene tu cuerpo al mismo potencial que el gabinete y evita descargas." },
        { t: "om", p: "Si la batería de tu laptop está hinchada, debes…", o: ["Dejar de usarla y llevarla a reciclar o a servicio", "Seguir cargándola", "Perforarla para que salga el aire", "Calentarla"], c: 0, e: "Una batería de litio hinchada puede incendiarse." },
        { t: "om", p: "¿Por qué hay que sujetar las piezas por los bordes?", o: ["Para no tocar contactos y chips con la estática de los dedos", "Porque pesan mucho", "Porque así se ven mejor", "No importa cómo se sujetan"], c: 0, e: "Así evitas descargas y grasa en los contactos." }
      ],
      res: ["Regla de oro: apagar, desenchufar y descargarse de estática.", "La descarga electrostática puede dañar chips aunque no la sientas.", "Nunca abras la fuente de poder, el monitor, un disco duro ni una batería hinchada.", "Trabaja en una mesa sin alfombra y sujeta las piezas por los bordes.", "Respalda tus datos y pide permiso antes de experimentar."]
    }
  ]
});
