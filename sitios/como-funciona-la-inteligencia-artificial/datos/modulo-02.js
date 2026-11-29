// M2. Historia de la IA
registrarModulo({
  id: "m2", n: 2, nivel: 1, titulo: "Historia de la IA", quizMin: 25, quizN: 15,
  objetivo: "Ordenar los hitos de la historia de la IA y explicar por qué tuvo inviernos y regresos.",
  clave: "historia turing dartmouth perceptron invierno sistemas expertos deep blue alexnet alphago transformer chatgpt",
  labs: [], calcs: [],
  actividades: ["Recorre la [línea de tiempo](#/linea-de-tiempo) y elige los 5 hitos que te parezcan más importantes. Explica por qué.", "Lee las fichas de [personajes](#/personajes) de Turing, Rosenblatt, Hinton y Fei-Fei Li."],
  extra: [
    { t: "ord", p: "Ordena estos hitos del más antiguo al más reciente.", o: ["Prueba de Turing (1950)", "Conferencia de Dartmouth (1956)", "Deep Blue vence a Kaspárov (1997)", "AlexNet gana ImageNet (2012)", "Artículo del transformer (2017)"], e: "1950 → 1956 → 1997 → 2012 → 2017.", lec: "2-8" },
    { t: "om", p: "¿Qué tres ingredientes explican el auge de la IA desde 2012?", o: ["Datos, cómputo (GPU) y mejores algoritmos", "Robots, petróleo y satélites", "Solo internet", "Solo más programadores"], c: 0, e: "Grandes datos, GPU y redes profundas mejor entrenadas.", lec: "2-7" }
  ],
  lecciones: [
    {
      id: "2-1", t: "Sueños antiguos", d: "Autómatas, Llull, Leibniz, Babbage y Ada Lovelace.", min: 30, k: "automatas lovelace babbage leibniz llull",
      preg: "¿Desde cuándo sueñan las personas con máquinas que piensan?",
      obj: ["Reconocer antecedentes de la IA antes de las computadoras.", "Explicar la aportación de Ada Lovelace."],
      txt: `La idea de crear seres o máquinas inteligentes es antiquísima.

## Mitos y autómatas
En la mitología griega, el dios Hefesto fabricaba sirvientes de metal, y el gigante de bronce Talos vigilaba Creta. En el mundo islámico medieval, **Al-Jazarí** (siglo XIII) describió autómatas con mecanismos de agua. En el siglo XVIII se hicieron famosos autómatas que escribían o tocaban música, como los de los Jaquet-Droz.

## Razonar con símbolos
- **Ramon Llull** (siglo XIII, Mallorca) imaginó ruedas de papel que combinaban conceptos para generar argumentos.
- **Gottfried Leibniz** (siglo XVII) soñó con un «cálculo del razonamiento»: resolver discusiones calculando. También perfeccionó el sistema binario, base de las computadoras.
- **George Boole** (1854) convirtió la lógica en álgebra (verdadero/falso, Y, O, NO).

## La máquina analítica
**Charles Babbage** diseñó en el siglo XIX la máquina analítica, una computadora mecánica programable que nunca se terminó. **Ada Lovelace** escribió en 1843 notas con lo que se considera el primer programa de computadora y anticipó que esas máquinas podrían manejar símbolos, no solo números, e incluso componer música.

Lovelace también escribió que la máquina «no tiene pretensiones de originar nada»: solo hace lo que se le ordena. Un siglo después, Alan Turing llamó a esto la «objeción de Lady Lovelace» y la discutió.

## El Turco: una advertencia
En 1770 se presentó «El Turco», un autómata que jugaba ajedrez y venció a personajes famosos. Era un truco: dentro se escondía un jugador humano. Hoy se recuerda como advertencia: no todo lo que parece IA lo es.`,
      clave: "El sueño de máquinas que razonan es antiguo. Boole, Babbage y **Ada Lovelace** pusieron bases clave: lógica como cálculo, máquinas programables y la idea de procesar símbolos.",
      ej: `**Ubicar ideas en el tiempo.**
1. Siglo XIII: Llull combina conceptos con ruedas → razonar mecánicamente.
2. 1679: Leibniz describe el binario → base de la computación.
3. 1843: Lovelace publica el primer programa → máquinas que procesan símbolos.
4. 1854: Boole publica su álgebra lógica → circuitos digitales.`,
      real: "El nombre del lenguaje de programación Ada (1980) honra a Ada Lovelace. Cada segundo martes de octubre se celebra el Día de Ada Lovelace para visibilizar a las mujeres en ciencia y tecnología.",
      aba: "Así como El Turco escondía a una persona, hoy algunas empresas venden «IA» que en realidad son personas atendiendo. Si un servicio para tu negocio promete demasiado por muy poco, pregunta cómo funciona.",
      mitos: ["«La IA es una idea del siglo XX.» Sus raíces tienen siglos.", "«Ada Lovelace fue solo traductora.» Sus notas contienen ideas originales y un algoritmo completo."],
      act: ["Investiga un autómata histórico (de Al-Jazarí, los Jaquet-Droz o El Turco) y escribe en 5 líneas cómo funcionaba y si era «inteligente».", "La clave: casi todos seguían mecanismos fijos (levas, engranes). No aprendían. El Turco ni siquiera era una máquina: era una persona escondida."],
      quiz: [
        { t: "om", p: "¿A quién se atribuye el primer programa de computadora publicado?", o: ["Ada Lovelace", "Alan Turing", "George Boole", "Leibniz"], c: 0, e: "Lovelace lo publicó en 1843 en sus notas sobre la máquina analítica." },
        { t: "om", p: "George Boole es conocido por…", o: ["El álgebra de la lógica", "La primera computadora electrónica", "Inventar internet", "El perceptrón"], c: 0, e: "Su álgebra (verdadero/falso) es base de los circuitos digitales." },
        { t: "vf", p: "«El Turco» era una máquina que jugaba ajedrez sola.", c: false, e: "Escondía a un jugador humano." },
        { t: "om", p: "La máquina analítica fue diseñada por…", o: ["Charles Babbage", "Blaise Pascal", "Alan Turing", "John McCarthy"], c: 0, e: "Babbage la diseñó; nunca se terminó." },
        { t: "om", p: "Leibniz impulsó un sistema numérico clave para la computación:", o: ["Decimal", "Romano", "Binario", "Hexadecimal"], c: 2, e: "El binario usa solo 0 y 1." }
      ],
      res: ["El sueño de máquinas inteligentes aparece en mitos y autómatas antiguos.", "Llull, Leibniz y Boole imaginaron el razonamiento como cálculo.", "Babbage diseñó una computadora mecánica programable.", "Ada Lovelace escribió el primer programa y pensó en procesar símbolos.", "El Turco recuerda que no todo lo que parece IA lo es."]
    },
    {
      id: "2-2", t: "Alan Turing y su prueba", d: "La máquina de Turing y «¿pueden pensar las máquinas?» (1950).", min: 35, e: true, k: "turing prueba juego de la imitacion",
      preg: "Si conversaras por chat sin saber si del otro lado hay una persona o una máquina, ¿cómo lo descubrirías?",
      obj: ["Explicar la máquina de Turing en términos simples.", "Describir la prueba de Turing y sus críticas.", "Valorar la aportación de Turing a la computación."],
      txt: `**Alan Turing** (1912–1954), matemático británico, es considerado uno de los padres de la computación y de la IA.

## La máquina de Turing (1936)
Turing imaginó una máquina abstracta: una cinta infinita con símbolos, un cabezal que lee y escribe, y una tabla de reglas. Demostró que una máquina así puede hacer **cualquier cálculo que se pueda describir paso a paso**. Toda computadora moderna es, en esencia, una máquina de Turing práctica.

## Descifrar Enigma
Durante la Segunda Guerra Mundial trabajó en Bletchley Park, donde su equipo construyó máquinas (las «bombas») para descifrar los mensajes alemanes de la máquina Enigma. Se estima que ese trabajo acortó la guerra.

## «¿Pueden pensar las máquinas?» (1950)
En su artículo «Computing Machinery and Intelligence», Turing propuso cambiar esa pregunta difícil por otra práctica: el **juego de la imitación**, hoy llamado **prueba de Turing**.
1. Una persona (el juez) conversa por escrito con dos interlocutores ocultos.
2. Uno es humano y el otro una máquina.
3. Si el juez no logra distinguirlos de forma confiable, la máquina «pasa» la prueba.

## Críticas
- **Imitar no es entender.** El filósofo John Searle (1980) propuso la «habitación china»: alguien que sigue reglas para responder en chino sin entender chino.
- **Engañar es fácil a veces.** Programas simples han engañado a jueces con trucos (fingir ser un niño, cambiar de tema).
- Con los chatbots modernos, en varios estudios de 2024–2025 muchas personas ya no distinguen al modelo del humano en conversaciones cortas. Eso muestra lo bien que imitan el lenguaje, pero **no resuelve** si piensan o entienden.

## Un final triste
En 1952 Turing fue condenado por su homosexualidad, entonces ilegal en el Reino Unido. Murió en 1954. En 2013 recibió un perdón real póstumo, y desde 2021 aparece en el billete de 50 libras.`,
      clave: "Turing definió qué es computar (máquina de Turing, 1936) y propuso medir la inteligencia por la conducta: si en una conversación no la distingues de un humano, **pasa la prueba**. Imitar, sin embargo, no prueba entender.",
      ej: `**Aplicar la prueba de Turing en clase.**
1. Un estudiante responde preguntas por chat; en otra ventana responde un chatbot.
2. El juez hace 5 preguntas a cada uno durante 5 minutos.
3. El juez decide cuál es humano.
4. Si con 10 jueces la mitad o más se equivoca, el chatbot «pasa» en esas condiciones. Ojo: el resultado depende de la duración, las preguntas y la experiencia del juez.`,
      real: "El premio Loebner (1991–2019) organizó cada año competencias tipo prueba de Turing. Los ganadores solían ser programas con trucos de conversación, no sistemas que entendieran el lenguaje.",
      aba: "Si Doña Mary pone un chatbot a contestar su WhatsApp, algunos clientes no notarán que no es ella. Por honestidad conviene avisar: «Te responde nuestro asistente automático».",
      mitos: ["«Pasar la prueba de Turing demuestra conciencia.» Solo demuestra que imita bien una conversación.", "«Turing creó la primera computadora.» Creó la teoría y contribuyó a máquinas tempranas; muchas personas participaron."],
      act: ["Escribe 5 preguntas que harías para descubrir si hablas con una máquina. Luego pruébalas con un chatbot.", "Preguntas útiles: sobre algo que ocurre ahora mismo a tu alrededor, juegos de palabras locales, contar letras, contradicciones sutiles. Notarás que algunas lo delatan y otras ya no."],
      quiz: [
        { t: "om", p: "La prueba de Turing evalúa si una máquina…", o: ["Calcula rápido", "Puede pasar por humana en una conversación escrita", "Tiene emociones", "Juega ajedrez"], c: 1, e: "Es el juego de la imitación." },
        { t: "om", p: "¿En qué año publicó Turing «Computing Machinery and Intelligence»?", o: ["1936", "1950", "1956", "1997"], c: 1, e: "En 1950." },
        { t: "om", p: "La «habitación china» de Searle critica que…", o: ["Las máquinas son lentas", "Seguir reglas para responder no implica entender", "El chino es difícil", "Turing se equivocó en matemáticas"], c: 1, e: "Imitar no es comprender." },
        { t: "vf", p: "Una máquina de Turing es un modelo abstracto de lo que puede calcular una computadora.", c: true, e: "Es la base teórica de la computación." },
        { t: "om", p: "En la Segunda Guerra Mundial, Turing ayudó a…", o: ["Construir la bomba atómica", "Descifrar los mensajes de Enigma", "Diseñar aviones", "Inventar el radar"], c: 1, e: "Trabajó en Bletchley Park descifrando Enigma." }
      ],
      res: ["Turing definió la computación con su máquina abstracta (1936).", "Ayudó a descifrar Enigma en la Segunda Guerra Mundial.", "En 1950 propuso el juego de la imitación (prueba de Turing).", "Críticas: imitar no es entender (habitación china).", "Los chatbots actuales imitan muy bien, pero eso no resuelve si piensan."]
    },
    {
      id: "2-3", t: "Dartmouth 1956 y los primeros programas", d: "McCarthy, Minsky, el Logic Theorist y ELIZA.", min: 30, k: "dartmouth mccarthy minsky eliza logic theorist",
      preg: "¿En qué momento nació oficialmente el nombre «inteligencia artificial»?",
      obj: ["Describir la conferencia de Dartmouth y su importancia.", "Conocer los primeros programas de IA y sus límites."],
      txt: `## El nacimiento del nombre
En 1955, **John McCarthy**, **Marvin Minsky**, **Nathaniel Rochester** y **Claude Shannon** propusieron un taller de verano en el Dartmouth College (Estados Unidos). En la propuesta apareció por primera vez el término **«inteligencia artificial»**. Decían, con mucho optimismo, que cada aspecto del aprendizaje podría describirse con tanta precisión que una máquina podría simularlo, y esperaban avances importantes en un solo verano de 1956.

## Los primeros programas
- **Logic Theorist** (1956), de Allen Newell, Herbert Simon y Cliff Shaw: demostró teoremas de lógica de un libro de matemáticas famoso. Se considera el primer programa de IA.
- **General Problem Solver** (1957): intentó resolver problemas generales dividiéndolos en metas más pequeñas.
- El programa de **damas de Arthur Samuel** (desde 1952) aprendía jugando contra sí mismo. Samuel popularizó el término **machine learning** (aprendizaje automático) en 1959.
- **LISP** (1958), lenguaje creado por McCarthy, fue el idioma de la IA durante décadas.

## ELIZA (1966)
**Joseph Weizenbaum** creó ELIZA, un programa que imitaba a una psicoterapeuta. Funcionaba con reglas simples: buscaba palabras clave y devolvía la frase como pregunta («Me siento triste» → «¿Por qué te sientes triste?»). Sorprendentemente, muchas personas se encariñaron con ella y le contaban intimidades. Weizenbaum se alarmó y escribió críticas sobre confiar demasiado en las máquinas. Hoy se llama **efecto ELIZA** a la tendencia a atribuir comprensión a programas que no la tienen.

## Optimismo desbordado
Herbert Simon predijo en 1965 que «en veinte años las máquinas podrán hacer cualquier trabajo que haga un humano». No ocurrió. Ese exceso de promesas sería una de las causas de los «inviernos» de la IA.`,
      clave: "El término «inteligencia artificial» nació en la propuesta de **Dartmouth (1955–1956)**. Los primeros programas razonaban con símbolos y reglas; **ELIZA** mostró lo fácil que es atribuirle comprensión a una máquina.",
      ej: `**Simular ELIZA a mano.** Regla: si el usuario dice «Me siento X», responder «¿Por qué te sientes X?».
1. Usuario: «Me siento cansada». → «¿Por qué te sientes cansada?»
2. Usuario: «Por el trabajo». (sin palabra clave) → respuesta comodín: «Cuéntame más».
3. No hay comprensión: solo búsqueda de patrones y reemplazos. Aun así, parece que «escucha».`,
      real: "Arthur Samuel, en IBM, logró que su programa de damas jugara mejor que él mismo. Fue de las primeras demostraciones de que una máquina puede superar a su programador aprendiendo de la experiencia.",
      aba: "Un bot de WhatsApp con respuestas fijas («Escribe 1 para horarios») funciona como ELIZA: reglas y palabras clave. Sirve para preguntas frecuentes, pero no entiende mensajes fuera del guion.",
      mitos: ["«ELIZA entendía a las personas.» Solo reemplazaba palabras.", "«Los pioneros sabían que tardaría décadas.» Esperaban resultados en meses o pocos años."],
      act: ["Escribe 5 reglas tipo ELIZA para un bot de tu negocio (palabra clave → respuesta). Pruébalas con 5 mensajes de clientes inventados.", "Notarás que funcionan con mensajes previsibles («horario», «precio») y fallan con mensajes libres («¿tienen lo de siempre para mi mamá?»). Esa es la diferencia con un modelo de lenguaje."],
      quiz: [
        { t: "om", p: "¿Dónde se acuñó el término «inteligencia artificial»?", o: ["En la propuesta de la conferencia de Dartmouth", "En un libro de Asimov", "En Bletchley Park", "En Silicon Valley en 2010"], c: 0, e: "En la propuesta de 1955 para el taller de 1956." },
        { t: "om", p: "ELIZA funcionaba con…", o: ["Redes neuronales profundas", "Palabras clave y reglas de reemplazo", "Internet", "Conciencia artificial"], c: 1, e: "Reglas simples de patrones." },
        { t: "om", p: "El «efecto ELIZA» es la tendencia a…", o: ["Olvidar contraseñas", "Atribuir comprensión a programas que no la tienen", "Usar mucho el celular", "Programar en LISP"], c: 1, e: "Proyectamos entendimiento en la máquina." },
        { t: "vf", p: "Arthur Samuel popularizó el término «machine learning» en 1959.", c: true, e: "Con su programa de damas que aprendía." },
        { t: "om", p: "El Logic Theorist…", o: ["Jugaba fútbol", "Demostraba teoremas de lógica", "Traducía ruso", "Reconocía caras"], c: 1, e: "Se considera el primer programa de IA." }
      ],
      res: ["El nombre «inteligencia artificial» nació con Dartmouth (1955–1956).", "Los primeros programas razonaban con símbolos: Logic Theorist, GPS.", "Samuel creó un programa de damas que aprendía y popularizó «machine learning».", "ELIZA imitaba a una terapeuta con reglas simples.", "El optimismo excesivo preparó los «inviernos» de la IA."]
    },
    {
      id: "2-4", t: "El perceptrón y el primer invierno", d: "Rosenblatt, el libro de Minsky y Papert y los recortes de fondos.", min: 35, e: true, k: "perceptron rosenblatt invierno minsky papert",
      preg: "¿Por qué una idea prometedora puede quedar abandonada durante décadas?",
      obj: ["Explicar qué era el perceptrón de Rosenblatt.", "Describir las causas del primer invierno de la IA."],
      txt: `## El perceptrón (1958)
**Frank Rosenblatt**, psicólogo de Cornell, creó el **perceptrón**, una neurona artificial que aprendía a clasificar ejemplos ajustando sus pesos cuando se equivocaba (lo programarás en el laboratorio [L11](#/lab/L11)). Construyó incluso una máquina, el Mark I, con 400 fotocélulas como «retina». La prensa se emocionó: un artículo de 1958 dijo que la Marina esperaba que algún día pudiera caminar, hablar, ver y ser consciente de su existencia.

## El golpe: «Perceptrons» (1969)
**Marvin Minsky** y **Seymour Papert** publicaron un libro que demostró matemáticamente los límites del perceptrón de una sola capa: por ejemplo, **no puede aprender la función XOR** («uno u otro, pero no ambos»), porque no se puede separar con una sola línea recta. Aunque se sabía que las redes de varias capas podían superar ese límite, nadie sabía cómo entrenarlas bien. El libro desanimó la investigación en redes neuronales durante años.

## El primer invierno (≈1974–1980)
Al mismo tiempo, las grandes promesas de la IA simbólica no se cumplían:
- La **traducción automática** del ruso al inglés fracasó; el informe ALPAC (1966) en Estados Unidos recortó fondos.
- El **informe Lighthill** (1973) en el Reino Unido concluyó que la IA no había cumplido sus metas y llevó a recortes drásticos.
- Los problemas reales tenían una **explosión combinatoria**: demasiadas posibilidades para las computadoras de la época.

A esa época de poco dinero y poco interés se le llama **invierno de la IA**.

## La lección
Cuando las expectativas superan por mucho a los resultados, viene la decepción. Es una advertencia útil también hoy.`,
      clave: "El **perceptrón** (1958) fue la primera neurona artificial que aprendía. Sus límites (no puede con XOR) y las promesas incumplidas causaron el **primer invierno de la IA** en los años setenta.",
      ej: `**¿Por qué el perceptrón no puede con XOR?**
1. XOR da 1 si las entradas son (0,1) o (1,0), y 0 si son (0,0) o (1,1).
2. Dibuja los cuatro puntos en un plano: los «1» quedan en esquinas opuestas.
3. Un perceptrón solo puede trazar **una línea recta** para separar.
4. No existe una recta que deje (0,1) y (1,0) de un lado y (0,0) y (1,1) del otro. Necesitas dos líneas → dos capas de neuronas.`,
      dentro: "Pruébalo tú: en el laboratorio [L11](#/lab/L11) entrena el perceptrón con AND y OR (aprende rápido) y luego con XOR (nunca termina de aprender).",
      real: "Rosenblatt murió en 1971 en un accidente, sin ver el regreso de las redes neuronales. En 2004 el IEEE creó un premio con su nombre para investigación en redes neuronales.",
      aba: "La lección de los inviernos sirve para un negocio: si alguien promete que una IA «triplicará tus ventas en un mes», desconfía. Las mejoras reales suelen ser graduales y medibles.",
      mitos: ["«Minsky demostró que las redes neuronales no sirven.» Demostró límites de una sola capa.", "«El invierno fue porque la IA era mala idea.» Faltaban datos, cómputo y métodos de entrenamiento."],
      act: ["Abre el laboratorio L11. Entrena AND, OR y XOR. Anota cuántas épocas tarda cada uno y qué pasa con XOR.", "AND y OR suelen aprenderse en 2 a 5 épocas. XOR nunca: siempre queda al menos un punto mal clasificado. Esa es exactamente la demostración de Minsky y Papert."],
      quiz: [
        { t: "om", p: "¿Quién creó el perceptrón?", o: ["Frank Rosenblatt", "Alan Turing", "Geoffrey Hinton", "John McCarthy"], c: 0, e: "Rosenblatt, en 1958." },
        { t: "om", p: "¿Qué función no puede aprender un perceptrón de una capa?", o: ["AND", "OR", "XOR", "NOT"], c: 2, e: "XOR no es linealmente separable." },
        { t: "om", p: "Un «invierno de la IA» es…", o: ["Una época de poco interés y pocos fondos para la IA", "Una falla de las computadoras con el frío", "Una competencia", "Una estación del año"], c: 0, e: "Periodo de recortes tras promesas incumplidas." },
        { t: "vf", p: "El informe Lighthill (1973) impulsó grandes aumentos de fondos para la IA en el Reino Unido.", c: false, e: "Llevó a recortes." },
        { t: "om", p: "Una causa del primer invierno fue…", o: ["Exceso de datos", "Promesas incumplidas y explosión combinatoria", "Demasiadas GPU", "La invención de internet"], c: 1, e: "Los problemas reales eran demasiado grandes para la época." }
      ],
      res: ["El perceptrón (1958) fue la primera neurona artificial que aprendía.", "«Perceptrons» (1969) mostró que una capa no puede aprender XOR.", "La traducción automática y otras promesas fracasaron.", "Informes como ALPAC y Lighthill llevaron a recortes: el primer invierno.", "Expectativas excesivas traen decepción."]
    },
    {
      id: "2-5", t: "Sistemas expertos y segundo invierno", d: "MYCIN, reglas «si… entonces» y por qué se estancaron.", min: 30, k: "sistemas expertos mycin xcon segundo invierno",
      preg: "Si juntaras todo lo que sabe un médico experto en miles de reglas, ¿tendrías un médico artificial?",
      obj: ["Explicar qué es un sistema experto.", "Identificar por qué los sistemas expertos se estancaron."],
      txt: `## La era de los expertos (1980s)
En los años ochenta la IA volvió con fuerza gracias a los **sistemas expertos**: programas que guardan el conocimiento de especialistas en forma de **reglas «si… entonces»** y un **motor de inferencia** que las encadena.

- **MYCIN** (Stanford, años setenta) diagnosticaba infecciones de la sangre y recomendaba antibióticos con unas 600 reglas. En pruebas, sus recomendaciones fueron comparables a las de especialistas, aunque nunca se usó en hospitales (por temas legales y de integración).
- **XCON** (Digital Equipment Corporation, 1980) configuraba pedidos de computadoras y, según la empresa, le ahorraba decenas de millones de dólares al año.

Empresas y gobiernos invirtieron mucho. Japón lanzó en 1982 el proyecto de la **Quinta Generación** de computadoras para la IA.

## Por qué se estancaron
1. **Cuello de botella del conocimiento**: sacar reglas de la cabeza de los expertos era lento y caro; muchos expertos no saben explicar cómo deciden.
2. **Fragilidad**: fuera de su pequeño dominio, fallaban de forma absurda. No tenían sentido común.
3. **Mantenimiento**: con miles de reglas, cambiar una rompía otras.
4. **No aprendían**: cada mejora requería que una persona escribiera reglas nuevas.
5. Las computadoras especializadas (máquinas LISP) quedaron obsoletas frente a las PC baratas.

## El segundo invierno (≈1987–1993)
El mercado de máquinas LISP se desplomó en 1987, la Quinta Generación no cumplió sus metas y la palabra «IA» volvió a sonar a promesa vacía. Muchos investigadores empezaron a llamar a su trabajo «aprendizaje automático» o «sistemas inteligentes» para evitar la etiqueta.

## Lo que quedó
Las reglas no desaparecieron: hoy se usan en motores de reglas de negocio, en configuradores y combinadas con modelos que aprenden.`,
      clave: "Los **sistemas expertos** guardaban conocimiento en reglas. Funcionaron en dominios pequeños, pero eran **frágiles, caros de mantener y no aprendían**. Su estancamiento trajo el segundo invierno.",
      ej: `**Un mini sistema experto para el fiado.**
1. Regla 1: SI el cliente lleva más de 6 meses Y no tiene atrasos ENTONCES puede fiar hasta $500.
2. Regla 2: SI tiene un atraso ENTONCES fiar solo hasta $200.
3. Regla 3: SI tiene dos atrasos ENTONCES no fiar.
4. Problema: ¿y si es una vecina de 20 años que se atrasó porque estuvo en el hospital? Las reglas no lo contemplan: **fragilidad**.`,
      real: "MYCIN introdujo los «factores de certeza» para manejar la incertidumbre de los diagnósticos, una idea que influyó en métodos posteriores de razonamiento probabilístico.",
      aba: "Las reglas del fiado de Doña Mary (límite de $500, pago cada quincena) son un pequeño «sistema experto» escrito en su libreta. Para casos especiales, ella decide con criterio humano.",
      mitos: ["«Los sistemas expertos eran inútiles.» Fueron muy útiles en tareas acotadas.", "«Las reglas ya no se usan.» Siguen en muchos sistemas, combinadas con aprendizaje."],
      act: ["Escribe 5 reglas «si… entonces» que uses en tu trabajo o tu casa. Busca un caso real donde alguna falle.", "Siempre aparece una excepción. Eso muestra la fragilidad de los sistemas basados solo en reglas y por qué el aprendizaje a partir de ejemplos ganó terreno."],
      quiz: [
        { t: "om", p: "Un sistema experto guarda el conocimiento como…", o: ["Reglas «si… entonces»", "Fotos", "Redes neuronales profundas", "Videos"], c: 0, e: "Reglas y un motor de inferencia." },
        { t: "om", p: "MYCIN se especializaba en…", o: ["Ajedrez", "Infecciones de la sangre y antibióticos", "Traducción", "Configurar computadoras"], c: 1, e: "Diagnóstico y tratamiento de infecciones." },
        { t: "om", p: "El «cuello de botella del conocimiento» se refiere a…", o: ["La lentitud de internet", "Lo difícil de extraer reglas de los expertos", "La falta de memoria RAM", "El precio de las GPU"], c: 1, e: "Los expertos no siempre saben explicar cómo deciden." },
        { t: "vf", p: "Los sistemas expertos aprendían solos de los datos.", c: false, e: "Las reglas las escribían personas." },
        { t: "om", p: "¿Qué ocurrió en 1987?", o: ["Se inventó el transformer", "Se desplomó el mercado de máquinas LISP", "Nació ChatGPT", "Deep Blue ganó"], c: 1, e: "Marcó el inicio del segundo invierno." }
      ],
      res: ["Los sistemas expertos codificaban reglas de especialistas.", "MYCIN y XCON tuvieron éxito en dominios acotados.", "Eran frágiles, caros de mantener y no aprendían.", "El segundo invierno llegó a finales de los ochenta.", "Las reglas siguen vivas combinadas con aprendizaje."]
    },
    {
      id: "2-6", t: "Estadística, Deep Blue y el regreso", d: "Aprendizaje automático estadístico, el ajedrez en 1997 e internet como fuente de datos.", min: 30, k: "deep blue estadistica internet svm retropropagacion",
      preg: "¿Qué cambió en los años noventa para que la IA volviera a funcionar?",
      obj: ["Explicar el giro hacia los métodos estadísticos.", "Describir el logro de Deep Blue y sus límites.", "Relacionar internet con la abundancia de datos."],
      txt: `## La retropropagación (1986)
En 1986, **David Rumelhart, Geoffrey Hinton y Ronald Williams** publicaron cómo entrenar redes neuronales de varias capas con la **retropropagación** (lección 6.7). La idea ya había aparecido antes (por ejemplo, en la tesis de Paul Werbos, 1974), pero este artículo la hizo famosa. Así se resolvió el problema de XOR. En 1989, **Yann LeCun** usó redes convolucionales para leer códigos postales escritos a mano, y en los noventa bancos de EE. UU. usaron sistemas similares para leer cheques.

## El giro estadístico
En los noventa, el enfoque dominante cambió: en vez de escribir reglas, se usaron **probabilidades y estadística** para aprender de datos. Surgieron métodos como las **máquinas de vectores de soporte**, los **bosques aleatorios** y los modelos ocultos de Markov para reconocer voz. Una frase atribuida a Frederick Jelinek, investigador de reconocimiento de voz en IBM, lo resume con humor: «cada vez que despido a un lingüista, el sistema mejora».

## Deep Blue (1997)
**Deep Blue**, de IBM, venció al campeón mundial **Garri Kaspárov** en una partida a seis juegos. No aprendía como las redes actuales: era fuerza bruta muy optimizada (unos 200 millones de posiciones por segundo) más conocimiento de ajedrez programado por expertos. Fue un hito simbólico, pero era IA estrecha pura.

## Internet: la mina de datos
Con la web llegaron cantidades enormes de texto, imágenes y clics. Las empresas de búsqueda, comercio y publicidad descubrieron que **más datos con métodos simples** a menudo vencían a métodos sofisticados con pocos datos. En 2009 investigadores de Google publicaron un ensayo titulado «La irrazonable eficacia de los datos».

## IBM Watson (2011)
Watson venció a campeones humanos en el concurso de preguntas *Jeopardy!*, combinando búsqueda en grandes textos y estadística. Después, sus aplicaciones en medicina no cumplieron las expectativas comerciales: otro recordatorio de que ganar un juego no es resolver un problema real.`,
      clave: "En los noventa la IA regresó con **estadística y datos**: la retropropagación, nuevos algoritmos e internet como fuente masiva de ejemplos. **Deep Blue (1997)** fue un hito simbólico de IA estrecha.",
      ej: `**Reglas frente a datos en voz.**
1. Enfoque de reglas: lingüistas describen cómo suena cada fonema y escriben reglas. Resultado: frágil con acentos.
2. Enfoque estadístico: se graban miles de horas de voz con su transcripción y el modelo calcula probabilidades de qué palabra corresponde a cada sonido.
3. Con más horas de datos, el error baja.
4. Conclusión de la época: los datos y la estadística ganaron.`,
      real: "El sistema de LeCun para leer cheques (con NCR y AT&T) llegó a procesar una parte importante de los cheques de Estados Unidos a finales de los noventa: una de las primeras redes neuronales con uso comercial masivo.",
      aba: "La lección de «más datos» aplica al abarrotes: un pronóstico con un año de ventas diarias es mucho mejor que uno con dos semanas. Guardar tickets y registros es la base de cualquier IA útil.",
      mitos: ["«Deep Blue pensaba como un ajedrecista.» Calculaba millones de posiciones por segundo.", "«Las redes neuronales nacieron en 2012.» Existían desde 1958 y se usaban en los noventa."],
      act: ["Compara Deep Blue (1997) con AlphaZero (2017): ¿cómo aprendió cada uno a jugar? Escribe 5 líneas.", "Deep Blue: reglas y evaluación diseñadas por expertos más búsqueda masiva. AlphaZero: aprendió solo jugando contra sí mismo con redes neuronales y aprendizaje por refuerzo, sin conocimiento humano de estrategia."],
      quiz: [
        { t: "om", p: "La retropropagación se popularizó en 1986 gracias a…", o: ["Rumelhart, Hinton y Williams", "Turing", "Kaspárov", "Lovelace"], c: 0, e: "Su artículo mostró cómo entrenar redes de varias capas." },
        { t: "om", p: "Deep Blue ganó principalmente gracias a…", o: ["Aprender jugando millones de partidas", "Búsqueda masiva de posiciones y conocimiento programado", "Un jugador escondido", "Internet"], c: 1, e: "Fuerza bruta optimizada más reglas de expertos." },
        { t: "vf", p: "En los noventa la IA se volvió más estadística y basada en datos.", c: true, e: "Fue el gran giro de la época." },
        { t: "om", p: "¿Qué hizo Yann LeCun a finales de los ochenta?", o: ["Leyó códigos postales con redes convolucionales", "Inventó el ajedrez por computadora", "Creó ELIZA", "Fundó Dartmouth"], c: 0, e: "Sus redes leían dígitos escritos a mano." },
        { t: "om", p: "Internet impulsó la IA porque…", o: ["Hizo las computadoras más lentas", "Generó enormes cantidades de datos", "Prohibió los algoritmos", "Eliminó la estadística"], c: 1, e: "Más datos permitieron mejores modelos." }
      ],
      res: ["La retropropagación (1986) permitió entrenar redes de varias capas.", "La IA giró hacia la estadística y el aprendizaje a partir de datos.", "Deep Blue venció a Kaspárov en 1997 con búsqueda masiva.", "Internet trajo datos en abundancia.", "Watson ganó Jeopardy! en 2011, pero sus usos médicos decepcionaron."]
    },
    {
      id: "2-7", t: "La revolución del aprendizaje profundo", d: "ImageNet y AlexNet (2012), GPU y AlphaGo (2016).", min: 35, e: true, k: "imagenet alexnet gpu alphago deep learning hinton",
      preg: "¿Qué pasó en 2012 para que de pronto las computadoras empezaran a «ver»?",
      obj: ["Explicar el papel de ImageNet, las GPU y AlexNet.", "Describir el logro de AlphaGo.", "Identificar los tres ingredientes del auge."],
      txt: `## ImageNet: los datos
**Fei-Fei Li** y su equipo crearon **ImageNet** (presentado en 2009): más de 14 millones de imágenes etiquetadas a mano en miles de categorías, con ayuda de trabajadores en línea. Desde 2010 se organizó una competencia anual: ¿qué programa clasifica mejor las imágenes?

## AlexNet: el golpe de 2012
En 2012, **Alex Krizhevsky, Ilya Sutskever y Geoffrey Hinton** (Universidad de Toronto) presentaron **AlexNet**, una red neuronal convolucional profunda entrenada en dos tarjetas gráficas (**GPU**). Bajó el error top-5 a cerca de 15 %, frente a cerca de 26 % del segundo lugar. La diferencia fue tan grande que, en pocos años, casi toda la visión por computadora se pasó a redes profundas.

## Las GPU: el cómputo
Las tarjetas gráficas se diseñaron para videojuegos: hacen miles de multiplicaciones en paralelo. Resultó que entrenar una red neuronal es, sobre todo, **multiplicar matrices**. Las GPU aceleraron el entrenamiento decenas de veces. Desde entonces, la empresa NVIDIA se volvió una pieza central de la IA.

## Los tres ingredientes
1. **Datos** masivos (ImageNet, internet).
2. **Cómputo** barato y paralelo (GPU).
3. **Mejores algoritmos y trucos** (activación ReLU, *dropout*, mejores inicializaciones).

## Más hitos
- **2014**: las redes generativas adversarias (GAN) de Ian Goodfellow empiezan a crear imágenes.
- **2015**: un modelo de Microsoft (ResNet) supera el error humano estimado en ImageNet.
- **2016**: **AlphaGo** (DeepMind) vence a **Lee Sedol**, uno de los mejores jugadores de go. El go tiene más posiciones posibles que átomos en el universo observable; no se podía ganar por fuerza bruta. AlphaGo combinó redes neuronales, búsqueda y aprendizaje por refuerzo. Su «jugada 37» en la segunda partida sorprendió a los expertos por su creatividad.
- **2018**: Hinton, LeCun y Yoshua Bengio reciben el premio Turing por el aprendizaje profundo. En 2024, Hinton y John Hopfield recibieron el Nobel de Física por sus bases en redes neuronales.`,
      clave: "En 2012, **AlexNet** demostró que las redes profundas entrenadas en **GPU** con **muchos datos** (ImageNet) superaban a todo lo anterior. Datos + cómputo + algoritmos desataron la revolución del aprendizaje profundo.",
      ej: `**Entender la mejora de AlexNet.**
1. Error top-5 = porcentaje de imágenes donde la respuesta correcta no está entre las 5 primeras opciones del modelo.
2. Segundo lugar en 2012: ≈26 de cada 100 imágenes mal.
3. AlexNet: ≈15 de cada 100.
4. Reducción relativa: (26 − 15) / 26 ≈ 42 % menos errores de un solo golpe, algo inédito en esa competencia.`,
      real: "Las empresas tecnológicas contrataron rápidamente a los investigadores del aprendizaje profundo: en 2013 Google adquirió la pequeña empresa de Hinton y sus estudiantes, y en 2014 compró DeepMind.",
      aba: "Gracias a esta revolución, hoy una app gratuita reconoce productos por foto o lee el texto de una factura de proveedor. Hace 15 años eso requería equipos caros y especialistas.",
      mitos: ["«AlexNet inventó las redes neuronales.» Usó ideas de décadas; su aporte fue combinarlas a gran escala con GPU.", "«AlphaGo solo memorizó partidas.» También aprendió jugando contra sí misma y descubrió jugadas nuevas."],
      act: ["Explica a alguien, en 5 líneas, por qué una tarjeta de videojuegos ayudó a crear la IA moderna.", "Clave: una red neuronal hace millones de multiplicaciones independientes; la GPU tiene miles de núcleos pequeños que las hacen al mismo tiempo, mientras que un procesador común tiene pocos núcleos grandes."],
      quiz: [
        { t: "om", p: "¿Qué era ImageNet?", o: ["Una red social", "Una gran base de imágenes etiquetadas", "Un procesador", "Un chatbot"], c: 1, e: "Más de 14 millones de imágenes etiquetadas." },
        { t: "om", p: "AlexNet se entrenó en…", o: ["Una calculadora", "GPU (tarjetas gráficas)", "Una máquina LISP", "Un teléfono"], c: 1, e: "Dos GPU de videojuegos." },
        { t: "om", p: "¿Qué venció AlphaGo en 2016?", o: ["Al campeón de ajedrez Kaspárov", "Al jugador de go Lee Sedol", "Al concurso Jeopardy!", "A ImageNet"], c: 1, e: "Venció 4 a 1 a Lee Sedol." },
        { t: "om", p: "Los tres ingredientes del auge del aprendizaje profundo son…", o: ["Datos, cómputo y algoritmos", "Robots, satélites y petróleo", "Leyes, bancos y escuelas", "Ninguno"], c: 0, e: "Datos masivos, GPU y mejores técnicas." },
        { t: "vf", p: "Las GPU son útiles porque hacen muchas multiplicaciones en paralelo.", c: true, e: "Entrenar redes es sobre todo multiplicar matrices." }
      ],
      res: ["ImageNet aportó datos masivos etiquetados.", "AlexNet (2012) redujo drásticamente el error con redes profundas en GPU.", "Datos + cómputo + algoritmos impulsaron la revolución.", "AlphaGo (2016) venció en go combinando redes y aprendizaje por refuerzo.", "Hinton, LeCun y Bengio ganaron el premio Turing (2018)."]
    },
    {
      id: "2-8", t: "Transformers y la era de los chatbots", d: "«Attention Is All You Need» (2017), GPT, ChatGPT (2022), multimodales y agentes (2023–2026).", min: 40, e: true, k: "transformer gpt chatgpt bert llm agentes multimodal",
      preg: "¿Por qué de repente, en 2022, todo el mundo empezó a hablar de IA?",
      obj: ["Describir la importancia del transformer.", "Ordenar los hitos de los modelos de lenguaje hasta 2026.", "Explicar qué hizo diferente a ChatGPT."],
      txt: `## El transformer (2017)
Ocho investigadores de Google publicaron **«Attention Is All You Need»**, que presentó el **transformer**, una arquitectura basada en el mecanismo de **atención** (módulo 9). A diferencia de las redes recurrentes, procesa todas las palabras en paralelo y relaciona cada palabra con todas las demás. Eso permitió entrenar modelos mucho más grandes, mucho más rápido.

## La carrera de los modelos de lenguaje
| Año | Hito |
|---|---|
| 2018 | **BERT** (Google) mejora la comprensión de texto; **GPT-1** (OpenAI) muestra el preentrenamiento generativo |
| 2019 | **GPT-2**: genera textos tan fluidos que OpenAI al principio no publicó la versión completa |
| 2020 | **GPT-3** (175 mil millones de parámetros) hace tareas solo con instrucciones y ejemplos |
| 2022 | Generadores de imágenes por texto (DALL·E 2, Midjourney, Stable Diffusion) |
| nov. 2022 | **ChatGPT**: un modelo ajustado para conversar; según estimaciones de la época, alcanzó 100 millones de usuarios en unos dos meses |
| 2023 | GPT-4, Claude, Llama, Gemini y muchos más; modelos que ven imágenes (multimodales) |
| 2024 | Modelos de «razonamiento» que piensan paso a paso antes de responder; voz en tiempo real; video generado |
| 2025–2026 | **Agentes** que usan herramientas, navegan, programan y ejecutan tareas de varios pasos; modelos abiertos cada vez más capaces |

## ¿Qué hizo diferente a ChatGPT?
La tecnología base existía desde 2020. Lo nuevo fue:
1. **Ajuste para conversar** con instrucciones y retroalimentación humana (RLHF, módulo 10).
2. **Una interfaz gratuita y sencilla**: cualquiera podía probarlo en el navegador.
3. **Utilidad inmediata**: redactar, explicar, programar.

## Escalar funcionó… con costos
Más datos, más parámetros y más cómputo dieron modelos cada vez más capaces. Pero también crecieron el consumo de energía, los centros de datos, las preguntas sobre derechos de autor y los riesgos. Todo eso lo veremos en los módulos 10 y 16.

> Aviso: este panorama está escrito a 2026. Los nombres de modelos cambian cada pocos meses; lo importante es entender las ideas que no cambian.`,
      clave: "El **transformer (2017)** permitió entrenar modelos de lenguaje enormes. **ChatGPT (2022)** combinó un buen modelo, ajuste para conversar y una interfaz sencilla, y llevó la IA a cientos de millones de personas.",
      ej: `**Por qué el transformer aceleró todo.**
1. Una red recurrente lee una frase de 100 palabras **en orden**: 100 pasos uno tras otro.
2. Un transformer procesa las 100 palabras **a la vez** y calcula cómo se relaciona cada una con las demás.
3. En una GPU, hacer todo a la vez es muchísimo más rápido.
4. Resultado: con el mismo tiempo se pueden entrenar modelos mucho más grandes con mucho más texto.`,
      real: "El artículo del transformer es uno de los más citados de la historia de la computación. Varios de sus autores fundaron después empresas de IA. Las letras «GPT» significan *Generative Pre-trained Transformer*: transformer generativo preentrenado.",
      aba: "Doña Mary usa un chatbot desde 2023. Lo que le cambió la vida no fue la tecnología, sino que fuera fácil: escribe como en WhatsApp y obtiene un letrero, un mensaje o una lista de pedidos.",
      mitos: ["«ChatGPT fue el primer modelo de lenguaje.» Hubo muchos antes; fue el primero masivo.", "«Los chatbots buscan en internet cada respuesta.» Muchos responden con lo aprendido; algunos pueden además buscar."],
      act: ["Haz una mini línea de tiempo personal: ¿cuándo usaste por primera vez un chatbot, un traductor automático y un asistente de voz? Compárala con la tabla de la lección.", "Muchas personas usaron traductores y asistentes de voz años antes de 2022 sin saber que eran IA. Los chatbots solo hicieron visible algo que ya estaba."],
      quiz: [
        { t: "om", p: "¿Cómo se llamó el artículo de 2017 que presentó el transformer?", o: ["Attention Is All You Need", "Computing Machinery and Intelligence", "Perceptrons", "A Plan for Spam"], c: 0, e: "Publicado por investigadores de Google." },
        { t: "om", p: "La ventaja clave del transformer es…", o: ["Procesa las palabras en paralelo y relaciona cada una con todas", "No necesita datos", "Funciona sin electricidad", "Solo sirve para imágenes"], c: 0, e: "La atención en paralelo permitió escalar." },
        { t: "om", p: "¿En qué año se lanzó ChatGPT?", o: ["2012", "2017", "2022", "2025"], c: 2, e: "En noviembre de 2022." },
        { t: "om", p: "¿Qué significan las letras GPT?", o: ["Gran Programa de Texto", "Generative Pre-trained Transformer", "General Purpose Tool", "Gobierno Para Todos"], c: 1, e: "Transformer generativo preentrenado." },
        { t: "vf", p: "Un agente de IA puede usar herramientas y ejecutar tareas de varios pasos.", c: true, e: "Es la tendencia fuerte de 2025–2026." }
      ],
      res: ["El transformer (2017) usa atención y procesa en paralelo.", "BERT y GPT (2018) abrieron la era de los modelos de lenguaje.", "ChatGPT (2022) hizo masiva la IA gracias al ajuste para conversar y una interfaz simple.", "Después llegaron modelos multimodales, de razonamiento y agentes.", "Escalar trajo capacidades y también costos y riesgos."]
    }
  ]
});
