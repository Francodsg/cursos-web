// M1. Qué es la inteligencia artificial
registrarModulo({
  id: "m1", n: 1, nivel: 1, titulo: "Qué es la inteligencia artificial", quizMin: 25, quizN: 15,
  objetivo: "Definir la IA, distinguir un programa de reglas de un modelo que aprende y reconocer los tipos y ramas de la IA.",
  clave: "definicion inteligencia artificial ramas tipos estrecha general reglas modelo",
  labs: ["L1"], calcs: [],
  actividades: ["Haz un inventario de 10 usos de IA en tu día (celular, banco, mapas, redes, tienda).", "En el laboratorio [L1](#/lab/L1), compara tu regla escrita a mano con el modelo que aprende de ejemplos."],
  evaluacion: "Quiz de 15 preguntas (25 min) sacadas al azar de un banco de 42. Se aprueba con el 70 %.",
  extra: [
    { t: "emp", p: "Relaciona cada sistema con su rama de la IA.", pares: [["Reconocer caras en fotos", "Visión por computadora"], ["Traducir un texto", "Procesamiento del lenguaje"], ["Convertir voz en texto", "Reconocimiento de voz"], ["Un brazo que arma autos", "Robótica"]], e: "Cada rama se especializa en un tipo de dato o tarea.", lec: "1-5" },
    { t: "om", p: "¿Cuál de estas NO es necesariamente IA?", o: ["Una calculadora que suma", "Un filtro de spam que aprende", "Un traductor automático", "Un asistente de voz"], c: 0, e: "Una calculadora sigue reglas fijas exactas; no percibe, predice ni aprende.", lec: "1-3" }
  ],
  lecciones: [
    {
      id: "1-1", t: "La IA en tu día", d: "Celular, mapas, recomendaciones, filtros de spam y asistentes de voz.", min: 25, e: true, k: "usos cotidianos ejemplos",
      preg: "Desde que despertaste hoy, ¿cuántas veces usaste inteligencia artificial? Probablemente más de diez.",
      obj: ["Reconocer al menos 10 usos de IA en la vida diaria.", "Distinguir qué tarea hace la IA en cada caso: reconocer, predecir, recomendar o generar."],
      txt: `La IA no está solo en los chatbots. Está escondida en muchas cosas que usas sin pensar.

## Un día cualquiera
| Momento | Dónde hay IA | Qué hace |
|---|---|---|
| Desbloqueas el celular | Reconocimiento facial o de huella | **Reconoce** tu cara |
| Revisas el correo | Filtro de spam | **Clasifica** correos |
| Escribes un mensaje | Teclado predictivo y corrector | **Predice** la siguiente palabra |
| Buscas una ruta | Aplicación de mapas | **Predice** el tráfico y elige el camino |
| Ves videos o música | Recomendaciones | **Recomienda** lo que quizá te guste |
| Pagas con tarjeta | Detector de fraude del banco | Detecta **anomalías** |
| Tomas una foto | Modo retrato, mejora nocturna | **Reconoce** la escena y la mejora |
| Hablas con un asistente | Voz a texto y respuesta | **Entiende** y **genera** lenguaje |
| Le pides un texto a un chatbot | Modelo de lenguaje | **Genera** contenido nuevo |

## Cuatro verbos que resumen casi todo
1. **Reconocer**: ¿qué hay en esta foto, qué dijo esta voz?
2. **Predecir**: ¿cuánto tráfico habrá?, ¿se venderá este producto?
3. **Recomendar**: ¿qué video o producto te puede interesar?
4. **Generar**: escribir un texto, crear una imagen o una voz.

Las tres primeras existen desde hace años. La cuarta, la **IA generativa**, explotó a partir de 2022 y es la que hizo famosa a la IA.`,
      clave: "La IA ya está en tu celular, tu banco y tus apps. Casi todo lo que hace cabe en cuatro verbos: **reconocer, predecir, recomendar y generar**.",
      ej: `**Clasificar usos.** Doña Mary anota tres cosas que hizo hoy:
1. «El banco me mandó un mensaje porque detectó una compra rara» → **detectar anomalías** (un tipo de predicción).
2. «Mi teléfono separó las fotos de mi nieta» → **reconocer** caras.
3. «Le pedí al chatbot un letrero de promoción» → **generar** texto.`,
      real: "Los bancos usan modelos de detección de fraude desde los años noventa. Las grandes plataformas de video atribuyen buena parte de lo que se ve a su sistema de recomendaciones: es una de las aplicaciones de IA con más impacto económico, aunque menos visible que los chatbots.",
      aba: "En el abarrotes ya hay IA sin que Doña Mary lo note: la terminal de cobro con tarjeta tiene detección de fraude y el teclado del celular le corrige los mensajes a sus clientes.",
      mitos: ["«La IA empezó con los chatbots.» Lleva décadas en filtros, bancos y mapas.", "«Si no hablo con un robot, no uso IA.» La mayoría de la IA es invisible."],
      act: ["Durante un día, anota cada vez que uses algo con IA. Clasifica cada uso con uno de los cuatro verbos: reconocer, predecir, recomendar o generar.", "Ejemplos esperados: desbloqueo facial (reconocer), autocorrector (predecir), sugerencias de compra (recomendar), filtro de fotos o chatbot (generar). Si llegas a 10, vas bien."],
      quiz: [
        { t: "om", p: "El filtro de spam de tu correo sobre todo…", o: ["Genera correos", "Clasifica correos", "Traduce correos", "Borra todo"], c: 1, e: "Clasifica cada correo como spam o no spam." },
        { t: "om", p: "¿Qué hace la IA de una app de mapas?", o: ["Recomienda videos", "Predice el tráfico y elige rutas", "Reconoce caras", "Escribe poemas"], c: 1, e: "Predice tiempos de viaje con datos de tráfico." },
        { t: "vf", p: "La IA generativa se popularizó masivamente a partir de 2022.", c: true, e: "Con la llegada de chatbots públicos en 2022 se volvió masiva." },
        { t: "om", p: "Un sistema que te sugiere qué serie ver está…", o: ["Recomendando", "Generando", "Traduciendo", "Detectando fraude"], c: 0, e: "Es un sistema de recomendación." },
        { t: "om", p: "La detección de fraude con tarjeta es un ejemplo de…", o: ["Generar imágenes", "Detectar anomalías", "Traducción", "Robótica"], c: 1, e: "Busca compras que no se parecen a tu comportamiento normal." }
      ],
      res: ["La IA está en el celular, el correo, los mapas, el banco y las redes.", "Reconocer, predecir, recomendar y generar resumen sus tareas.", "La IA generativa se popularizó desde 2022.", "Mucha IA es invisible para el usuario.", "Un negocio pequeño ya usa IA sin saberlo (cobro con tarjeta, teclado)."]
    },
    {
      id: "1-2", t: "¿Qué es la inteligencia?", d: "Inteligencia humana, animal y artificial; qué significa «aprender».", min: 30, k: "inteligencia aprender definicion",
      preg: "¿Es inteligente un perro que abre una puerta? ¿Y una calculadora que multiplica más rápido que tú?",
      obj: ["Describir varios componentes de la inteligencia.", "Explicar qué significa aprender en términos simples.", "Comparar inteligencia humana y artificial."],
      txt: `Antes de hablar de inteligencia *artificial*, conviene preguntarnos qué es la inteligencia. No existe una definición única, pero casi todas incluyen estas capacidades:

- **Percibir**: captar información del entorno (ver, oír).
- **Aprender**: mejorar con la experiencia.
- **Razonar**: sacar conclusiones, resolver problemas.
- **Planear**: elegir acciones para lograr una meta.
- **Comunicar**: usar lenguaje.
- **Adaptarse**: actuar bien en situaciones nuevas.

## Aprender es cambiar con la experiencia
Un niño que se quema con la estufa aprende a no tocarla. No le escribieron la regla: la sacó de una experiencia. **Aprender = cambiar tu comportamiento futuro gracias a la experiencia pasada.** Esta definición también sirve para las máquinas: un programa «aprende» si mejora en una tarea al ver más datos.

## Inteligencia general frente a habilidades específicas
Una calculadora multiplica mejor que cualquier persona, pero no decimos que sea inteligente: solo hace una cosa, con reglas fijas, y no aprende. Un humano, en cambio, puede aprender a cocinar, a manejar y a consolar a un amigo. A esa capacidad amplia se le llama **inteligencia general**.

## Inteligencia en animales
Los cuervos usan herramientas, los pulpos resuelven acertijos y las abejas comunican dónde hay flores. La inteligencia no es exclusiva de los humanos; tiene muchas formas.

## ¿Y la artificial?
La IA actual destaca en algunas capacidades (percibir imágenes, manejar lenguaje, encontrar patrones en datos) y es débil en otras (sentido común robusto, aprender con pocos ejemplos como un niño, actuar en el mundo físico).`,
      clave: "**Aprender** es mejorar en una tarea gracias a la experiencia. Una máquina «aprende» si su desempeño mejora al ver más datos, aunque nadie le escriba la regla.",
      ej: `**¿Aprende o no aprende?**
1. Un termostato que enciende la calefacción bajo 18 °C → **no aprende**: sigue una regla fija.
2. Un termostato que nota que llegas a casa a las 7 p. m. y empieza a calentar antes → **aprende** de tu rutina.
3. El teclado que, tras semanas, sugiere «Doña Mary» al escribir «Doña» → **aprende** de tus mensajes.`,
      real: "Los termostatos inteligentes que aprenden horarios se venden desde 2011. Es un ejemplo simple de aprendizaje: patrón de uso → predicción de cuándo calentar.",
      aba: "Doña Mary «aprendió» que los viernes de quincena se vende el doble de refresco. Nadie le dio la regla: la sacó de la experiencia. Un modelo de IA puede sacar la misma regla de sus tickets de venta.",
      mitos: ["«Inteligencia es solo hacer cálculos rápido.» Incluye percibir, aprender, adaptarse y más.", "«Si una máquina hace algo difícil, es inteligente en general.» Puede ser experta en una tarea y torpe en todo lo demás."],
      act: ["Elige un aparato de tu casa y decide si «aprende» o solo sigue reglas. Justifica con la definición: ¿cambia su comportamiento con la experiencia?", "Ejemplo: un foco con temporizador sigue reglas; una aspiradora robot que crea un mapa de tu casa y mejora su ruta sí aprende algo."],
      quiz: [
        { t: "om", p: "Aprender, en términos simples, es…", o: ["Memorizar todo", "Mejorar el comportamiento gracias a la experiencia", "Calcular rápido", "Tener mucha memoria"], c: 1, e: "Cambiar el comportamiento futuro gracias a experiencias pasadas." },
        { t: "vf", p: "Una calculadora aprende cada vez que la usas.", c: false, e: "Sigue reglas fijas; no mejora con la experiencia." },
        { t: "om", p: "La capacidad de aprender muchas tareas distintas se llama…", o: ["Inteligencia general", "Memoria RAM", "Velocidad de cálculo", "Programación"], c: 0, e: "Es la inteligencia general, típica de los humanos." },
        { t: "om", p: "¿En qué es todavía débil la IA actual?", o: ["Reconocer imágenes", "Manejar lenguaje", "Sentido común robusto y aprender con muy pocos ejemplos", "Encontrar patrones en datos"], c: 2, e: "El sentido común y el aprendizaje con pocos ejemplos siguen siendo difíciles." },
        { t: "vf", p: "La inteligencia solo existe en los humanos.", c: false, e: "Muchos animales muestran formas de inteligencia." }
      ],
      res: ["La inteligencia incluye percibir, aprender, razonar, planear, comunicar y adaptarse.", "Aprender es mejorar gracias a la experiencia.", "Una máquina aprende si mejora al ver más datos.", "Hacer una tarea muy bien no es lo mismo que inteligencia general.", "La IA actual tiene fortalezas y debilidades distintas a las humanas."]
    },
    {
      id: "1-3", t: "Definición de IA", d: "Sistemas que perciben, predicen, deciden o generan. Reglas frente a aprendizaje.", min: 35, e: true, k: "definicion sistema",
      preg: "Si tuvieras que explicar qué es la IA en una sola frase, ¿qué dirías?",
      obj: ["Dar una definición clara de inteligencia artificial.", "Reconocer las entradas y salidas de un sistema de IA.", "Distinguir los dos grandes enfoques: reglas y aprendizaje."],
      txt: `Una definición práctica y muy usada es la de la OCDE (actualizada en 2023), que adoptaron muchas leyes:

> Un sistema de IA es un sistema basado en máquinas que, a partir de las entradas que recibe, **infiere** cómo generar salidas como **predicciones, contenido, recomendaciones o decisiones** que pueden influir en entornos físicos o virtuales.

En palabras simples: **la IA son programas que, a partir de datos, producen predicciones, recomendaciones, decisiones o contenido**, en tareas que asociamos con la inteligencia.

## Entradas → modelo → salidas
| Entrada | Modelo | Salida |
|---|---|---|
| Foto | Reconocedor de imágenes | «Es un gato (95 %)» |
| Historial de ventas | Pronóstico | «Mañana venderás 120 refrescos» |
| Pregunta escrita | Modelo de lenguaje | Una respuesta en texto |
| Datos de una compra | Detector de fraude | «Sospechosa» o «normal» |

## Dos grandes enfoques
1. **IA basada en reglas** (o simbólica): personas expertas escriben reglas «si… entonces…». Ejemplo: «Si la temperatura es mayor a 38 °C y hay tos, sospechar infección». Fue dominante de los años cincuenta a los ochenta.
2. **IA basada en aprendizaje** (aprendizaje automático): el sistema descubre las reglas a partir de muchos ejemplos. Es la que domina hoy.

Casi todo lo que hoy llamamos IA (chatbots, reconocimiento de voz, recomendaciones) pertenece al segundo grupo.

## ¿Por qué «artificial»?
Porque la construimos nosotros. No significa «falsa»: los resultados son reales, aunque el mecanismo sea muy distinto al de un cerebro.`,
      clave: "La IA son **sistemas que infieren, a partir de entradas, cómo producir predicciones, contenido, recomendaciones o decisiones**. Hoy casi toda la IA **aprende de datos** en lugar de seguir reglas escritas a mano.",
      ej: `**Describir un sistema con entradas y salidas.** El detector de billetes falsos de una tienda:
1. Entrada: imagen del billete bajo luz ultravioleta.
2. Modelo: compara patrones aprendidos de miles de billetes verdaderos y falsos.
3. Salida: «verdadero» o «sospechoso».
4. Enfoque: si lo programaron con reglas fijas («si no brilla la tira, es falso») es IA basada en reglas; si aprendió de ejemplos, es aprendizaje automático.`,
      real: "La definición de la OCDE se usa en la Ley de IA de la Unión Europea (2024) y como referencia en propuestas de varios países de América Latina.",
      aba: "Una báscula que calcula el precio por kilo no es IA: aplica una fórmula fija. Una cámara que reconoce qué fruta pusiste en la báscula y sugiere el precio sí lo es: reconoce a partir de una imagen.",
      mitos: ["«Todo programa de computadora es IA.» Solo los que infieren salidas como predicciones o decisiones a partir de datos.", "«Artificial significa falsa.» Significa hecha por personas."],
      act: ["Describe tres sistemas de IA de tu vida con el formato entrada → modelo → salida.", "Ejemplo: audio de mi voz → reconocedor de voz → texto del mensaje. Foto de mi cara → reconocimiento facial → «desbloquear» o «no»."],
      quiz: [
        { t: "om", p: "Según la definición de la OCDE, un sistema de IA produce…", o: ["Solo imágenes", "Predicciones, contenido, recomendaciones o decisiones", "Únicamente texto", "Electricidad"], c: 1, e: "Esas son las salidas que menciona la definición." },
        { t: "om", p: "La IA basada en reglas funciona con…", o: ["Reglas «si… entonces» escritas por expertos", "Millones de ejemplos", "Azar", "Internet"], c: 0, e: "Las reglas las escriben personas." },
        { t: "vf", p: "La mayoría de la IA actual aprende de datos.", c: true, e: "El aprendizaje automático domina desde los años 2010." },
        { t: "ord", p: "Ordena el flujo de un sistema de IA.", o: ["Entrada (por ejemplo, una foto)", "Modelo que procesa", "Salida (por ejemplo, «es un gato»)"], e: "Entrada → modelo → salida." },
        { t: "om", p: "¿Qué ley usa una definición basada en la de la OCDE?", o: ["La Ley de IA de la Unión Europea", "La ley de la gravedad", "Ninguna", "La Constitución de 1917"], c: 0, e: "La Ley de IA europea de 2024 la adopta." }
      ],
      res: ["La IA infiere salidas (predicciones, contenido, recomendaciones, decisiones) a partir de entradas.", "Todo sistema de IA se describe como entrada → modelo → salida.", "Hay IA basada en reglas y basada en aprendizaje.", "Hoy domina la IA que aprende de datos.", "«Artificial» significa hecha por personas, no falsa."]
    },
    {
      id: "1-4", t: "IA estrecha, general y superinteligencia", d: "Qué existe hoy y qué es todavía hipótesis.", min: 30, e: true, k: "agi asi estrecha general superinteligencia",
      preg: "¿El chatbot que usas es «una IA general» como las de las películas?",
      obj: ["Distinguir IA estrecha, IA general y superinteligencia.", "Ubicar los modelos actuales en esa escala con matices.", "Reconocer que las definiciones de IA general están en debate."],
      txt: `Se suelen distinguir tres tipos de IA según su alcance:

| Tipo | Qué significa | ¿Existe? |
|---|---|---|
| **IA estrecha** (o débil) | Muy buena en una tarea o un conjunto limitado de tareas | Sí, por todas partes |
| **IA general** (IAG, en inglés AGI) | Capaz de aprender y hacer la mayoría de las tareas intelectuales humanas | En debate |
| **Superinteligencia** | Supera ampliamente a los humanos en casi todo | No; es hipotética |

## ¿Dónde están los modelos de hoy?
Los grandes modelos de lenguaje de 2024–2026 complican la tabla. No son «estrechos» en el sentido clásico: el mismo modelo traduce, programa, resume, explica química y resuelve problemas de matemáticas. Pero siguen teniendo fallas que un humano no tendría: inventan datos, se confunden con problemas sencillos fuera de lo común y dependen de lo que vieron al entrenarse.

Por eso muchos investigadores los describen como **sistemas de propósito general, pero no IA general plena**. Algunas empresas afirman que la IA general podría llegar en pocos años; otros expertos creen que faltan décadas o nuevas ideas. **No hay consenso**, ni siquiera sobre cómo medirla.

## Por qué importa la distinción
- Para no sobrestimar: confiar ciegamente en un modelo porque «es inteligente».
- Para no subestimar: los sistemas actuales ya cambian trabajos y tienen riesgos reales.
- Para discutir políticas: muchas leyes regulan usos concretos, no «inteligencias generales».`,
      clave: "Toda la IA que existe hoy es **estrecha o de propósito general con límites claros**. La IA general es un objetivo en debate y la superinteligencia es una hipótesis.",
      ej: `**Clasificar sistemas.**
1. Un programa que juega ajedrez mejor que cualquier humano, pero no sabe hacer nada más → **IA estrecha**.
2. Un chatbot que redacta, traduce y programa, pero inventa citas → **propósito general con límites**.
3. Un sistema que aprende cualquier oficio humano, investiga por su cuenta y mejora a sí mismo → **IA general o más**; hoy no existe.`,
      real: "En 1997 Deep Blue venció al campeón mundial de ajedrez Garri Kaspárov y no podía hacer ninguna otra cosa: IA estrecha pura. En 2016 AlphaGo venció en go a Lee Sedol; en 2017 AlphaZero aprendió ajedrez, go y shogi con el mismo método, un paso hacia lo más general.",
      aba: "Para Doña Mary la distinción es práctica: el chatbot le sirve para escribir y hacer cuentas, pero no conoce sus clientes ni su inventario salvo que ella se los dé, y no puede atender el mostrador.",
      mitos: ["«Ya existe una IA que lo sabe todo.» Ninguna; todas tienen límites y errores.", "«La IA general llegará seguro en 2027» (o «nunca llegará»). Nadie lo sabe con certeza."],
      act: ["Busca una noticia que diga que una IA «piensa como humano» o «alcanzó la IA general». Analiza: ¿quién lo dice?, ¿qué prueba da?, ¿qué tarea concreta hizo?", "Casi siempre verás que la prueba es una tarea concreta (aprobar un examen, ganar un juego). Es un logro real, pero no demuestra inteligencia general."],
      quiz: [
        { t: "om", p: "Un programa que solo juega ajedrez, pero lo hace mejor que cualquier humano, es…", o: ["IA estrecha", "IA general", "Superinteligencia", "No es IA"], c: 0, e: "Es experto en una sola tarea." },
        { t: "vf", p: "Hay consenso científico sobre cuándo llegará la IA general.", c: false, e: "No hay consenso ni sobre la fecha ni sobre cómo medirla." },
        { t: "om", p: "La superinteligencia es…", o: ["Un producto que ya se vende", "Una hipótesis de una IA que supera ampliamente a los humanos", "Un tipo de computadora", "Otro nombre del chatbot"], c: 1, e: "Es hipotética." },
        { t: "om", p: "¿Cómo describen muchos expertos a los grandes modelos de lenguaje actuales?", o: ["IA general plena", "Propósito general con límites claros", "Calculadoras", "Robots conscientes"], c: 1, e: "Hacen muchas tareas, pero con fallas importantes." },
        { t: "om", p: "¿Qué sistema venció al campeón mundial de ajedrez en 1997?", o: ["AlphaGo", "Deep Blue", "ELIZA", "Watson"], c: 1, e: "Deep Blue, de IBM, venció a Kaspárov." }
      ],
      res: ["IA estrecha: buena en tareas concretas; existe por todas partes.", "IA general: capaz de casi cualquier tarea intelectual humana; en debate.", "Superinteligencia: hipotética.", "Los modelos de lenguaje actuales son de propósito general con límites.", "No hay consenso sobre cuándo ni cómo llegaría la IA general."]
    },
    {
      id: "1-5", t: "Las grandes ramas de la IA", d: "Aprendizaje automático, visión, lenguaje, voz, robótica, sistemas expertos y planificación.", min: 35, k: "ramas vision lenguaje robotica",
      preg: "¿Qué tienen en común el reconocimiento de caras, un traductor y un robot aspiradora?",
      obj: ["Nombrar las principales ramas de la IA.", "Asociar aplicaciones con la rama que las hace posibles."],
      txt: `La IA es un campo enorme. Estas son sus ramas principales; muchas aplicaciones combinan varias.

| Rama | Qué estudia | Ejemplos |
|---|---|---|
| **Aprendizaje automático** (machine learning) | Cómo aprender patrones a partir de datos | Pronóstico de ventas, detección de fraude |
| **Aprendizaje profundo** (deep learning) | Aprendizaje con redes neuronales de muchas capas | Casi toda la IA moderna |
| **Visión por computadora** | Entender imágenes y video | Reconocer caras, leer placas, autos autónomos |
| **Procesamiento del lenguaje natural** | Entender y generar texto | Traductores, chatbots, resúmenes |
| **Reconocimiento y síntesis de voz** | Pasar de voz a texto y de texto a voz | Asistentes de voz, dictado |
| **Robótica** | Máquinas que perciben y actúan en el mundo físico | Brazos industriales, robots de almacén |
| **Sistemas expertos** | Conocimiento de expertos en forma de reglas | Diagnóstico antiguo, configuradores |
| **Planificación y búsqueda** | Encontrar secuencias de acciones | Rutas de reparto, juegos |
| **Sistemas de recomendación** | Sugerir elementos relevantes | Tiendas en línea, música |

## Cómo se relacionan
El **aprendizaje automático** es la base de casi todas las demás hoy: la visión, el lenguaje y la voz modernos usan **aprendizaje profundo**, que es un tipo de aprendizaje automático. Imagina círculos uno dentro de otro:

> IA ⊃ aprendizaje automático ⊃ aprendizaje profundo ⊃ IA generativa (modelos que crean contenido)

## Sistemas que combinan ramas
Un auto autónomo usa visión (ver la calle), planificación (elegir la ruta), aprendizaje (predecir qué hará un peatón) y robótica (mover el volante). Un asistente de voz combina voz, lenguaje y búsqueda.`,
      clave: "La IA tiene muchas ramas (visión, lenguaje, voz, robótica, recomendación…). Hoy casi todas se apoyan en el **aprendizaje automático**, y en especial en el **aprendizaje profundo**.",
      ej: `**Descomponer un sistema.** Una app que traduce un menú al apuntarle con la cámara:
1. Visión por computadora: detecta dónde hay texto en la imagen.
2. Reconocimiento de caracteres: convierte la imagen del texto en letras.
3. Procesamiento del lenguaje: traduce el texto.
4. Visión de nuevo: dibuja la traducción encima de la foto.`,
      real: "Los robots de los grandes almacenes de comercio electrónico combinan visión, planificación de rutas y aprendizaje para mover estantes completos hacia los trabajadores.",
      aba: "Un lector de códigos de barras en el abarrotes no es IA (sigue un estándar fijo). Una cámara que reconoce productos sin código, como fruta suelta, sí usa visión por computadora.",
      mitos: ["«IA y aprendizaje automático son lo mismo.» El aprendizaje automático es una parte de la IA.", "«La robótica es lo mismo que la IA.» Muchos robots siguen programas fijos sin IA."],
      act: ["Elige una aplicación que uses (traductor, mapas, asistente de voz) y lista qué ramas de la IA combina.", "Por ejemplo, un asistente de voz: reconocimiento de voz → lenguaje natural → búsqueda o acción → síntesis de voz."],
      quiz: [
        { t: "om", p: "Leer las placas de los autos en una caseta es…", o: ["Visión por computadora", "Síntesis de voz", "Sistema experto", "Robótica"], c: 0, e: "Se analiza una imagen." },
        { t: "om", p: "¿Cuál es la relación correcta?", o: ["El aprendizaje profundo contiene a toda la IA", "La IA contiene al aprendizaje automático, que contiene al aprendizaje profundo", "Son ramas sin relación", "La robótica contiene a la IA"], c: 1, e: "Son círculos uno dentro del otro." },
        { t: "vf", p: "Todos los robots usan inteligencia artificial.", c: false, e: "Muchos robots industriales repiten movimientos programados sin IA." },
        { t: "om", p: "Un chatbot pertenece sobre todo a…", o: ["Procesamiento del lenguaje natural", "Visión", "Planificación de rutas", "Sistemas expertos"], c: 0, e: "Entiende y genera texto." },
        { t: "om", p: "¿Qué rama sugiere productos en una tienda en línea?", o: ["Robótica", "Sistemas de recomendación", "Reconocimiento de voz", "Planificación"], c: 1, e: "Los recomendadores sugieren elementos relevantes." }
      ],
      res: ["Ramas principales: aprendizaje automático, visión, lenguaje, voz, robótica, sistemas expertos, planificación y recomendación.", "El aprendizaje automático es la base de casi todas hoy.", "IA ⊃ aprendizaje automático ⊃ aprendizaje profundo ⊃ IA generativa.", "Muchas aplicaciones combinan varias ramas.", "No todo robot ni todo programa es IA."]
    },
    {
      id: "1-6", t: "Programa tradicional frente a modelo entrenado", d: "Recetas escritas a mano frente a patrones aprendidos de ejemplos.", min: 35, e: true, lab: "L1", k: "programacion tradicional reglas modelo entrenado",
      preg: "¿Podrías escribir las reglas exactas para reconocer un gato en una foto? ¿Cuántas reglas necesitarías?",
      obj: ["Explicar la diferencia entre programar reglas y entrenar un modelo.", "Identificar cuándo conviene cada enfoque.", "Comparar ambos enfoques en el laboratorio L1."],
      txt: `## Programación tradicional
Un programador escribe **reglas exactas**. La computadora recibe datos y reglas y produce respuestas.

> Datos + reglas → respuestas

Ejemplo: «Si el total es mayor a $500, aplica 10 % de descuento». Funciona perfecto cuando las reglas se pueden escribir.

## Aprendizaje automático
Hay problemas donde nadie sabe escribir las reglas: reconocer una cara, entender una frase, saber si un correo es spam. Ahí se invierte la idea: le damos a la computadora **datos y respuestas correctas** (ejemplos) y ella descubre las reglas.

> Datos + respuestas → reglas (el **modelo**)

Después usamos ese modelo con datos nuevos para obtener respuestas. A esa fase se le llama **inferencia**.

## Comparación
| | Programa tradicional | Modelo entrenado |
|---|---|---|
| ¿Quién crea las reglas? | Una persona | El algoritmo, a partir de ejemplos |
| ¿Qué necesita? | Conocer el problema a detalle | Muchos datos de buena calidad |
| ¿Se equivoca? | Solo si la regla está mal | Siempre tiene un porcentaje de error |
| ¿Se puede explicar? | Sí, la regla está escrita | A veces es difícil |
| Ejemplo | Calcular impuestos | Reconocer voz |

## ¿Cuándo usar cada uno?
- Si la regla es clara y estable (precios, impuestos, horarios) → **programa tradicional**. Es más barato, exacto y explicable.
- Si el patrón es complejo, cambia o nadie sabe describirlo (imágenes, lenguaje, fraude) → **modelo entrenado**.

Muchos sistemas reales combinan ambos: un modelo detecta un posible fraude y una regla fija decide bloquear la tarjeta si la probabilidad pasa de 90 %.`,
      clave: "Programar es escribir las reglas. Entrenar es **darle ejemplos con respuesta para que el modelo descubra las reglas solo**. Si la regla es clara, no hace falta IA.",
      ej: `**Clasificar limones y naranjas (laboratorio L1).**
1. Con reglas: «Si el color es mayor a 0,5 es naranja». Acierta mucho, pero falla con naranjas verdosas.
2. Con aprendizaje: le damos 40 frutas ya etiquetadas. El modelo calcula el «centro» de cada grupo (tamaño y color promedio).
3. Para una fruta nueva, elige el grupo cuyo centro esté más cerca.
4. En el laboratorio verás que el modelo aprendido usa **tamaño y color a la vez**, algo que tu regla quizá no consideró.`,
      dentro: "En el laboratorio, el modelo usa el método del **centroide más cercano**: promedia los ejemplos de cada clase y clasifica cada fruta nueva según el promedio más cercano. Es uno de los modelos más sencillos que existen, pero ya muestra la idea central: **la regla sale de los datos**.",
      real: "Los primeros filtros de spam de los años noventa usaban reglas escritas a mano («si dice GRATIS en mayúsculas…»). Los spammers aprendían a esquivarlas. Desde 2002, con el artículo «A Plan for Spam» de Paul Graham, se popularizaron los filtros que aprenden de ejemplos, mucho más eficaces.",
      aba: "Para calcular el cambio o el IVA, Doña Mary no necesita IA: es una regla. Para pronosticar cuánto pan pedir el sábado, sí conviene aprender de sus ventas pasadas.",
      mitos: ["«La IA siempre es mejor que un programa normal.» Si la regla es clara, un programa normal es más barato y exacto.", "«Un modelo entrenado nunca se equivoca.» Siempre tiene un margen de error."],
      act: ["Abre el laboratorio L1. Escribe tu mejor regla con los controles y anota su porcentaje de aciertos. Luego pulsa «Aprender de ejemplos» y compara.", "Normalmente el modelo empata o supera a la regla escrita a mano porque combina tamaño y color. Si tu regla gana, ¡bien! Significa que entendiste el patrón; en problemas reales con cientos de variables eso es imposible a mano."],
      quiz: [
        { t: "om", p: "En la programación tradicional, ¿quién escribe las reglas?", o: ["El algoritmo", "Una persona", "Los datos", "Nadie"], c: 1, e: "Una persona programa las reglas." },
        { t: "om", p: "En el aprendizaje automático le damos a la computadora…", o: ["Solo reglas", "Datos y respuestas correctas para que descubra las reglas", "Nada", "Solo respuestas"], c: 1, e: "Aprende las reglas a partir de ejemplos." },
        { t: "om", p: "¿Qué problema conviene resolver con un programa tradicional?", o: ["Reconocer voz", "Calcular un descuento fijo", "Detectar caras", "Traducir poesía"], c: 1, e: "Es una regla clara y estable." },
        { t: "vf", p: "Usar un modelo ya entrenado con datos nuevos se llama inferencia.", c: true, e: "Entrenamiento: aprender. Inferencia: usar lo aprendido." },
        { t: "vf", p: "Un modelo entrenado siempre acierta el 100 % de las veces.", c: false, e: "Siempre tiene un porcentaje de error." }
      ],
      res: ["Programa tradicional: datos + reglas → respuestas.", "Aprendizaje automático: datos + respuestas → reglas (el modelo).", "Usar el modelo con datos nuevos se llama inferencia.", "Si la regla es clara, no hace falta IA.", "Muchos sistemas reales combinan modelos y reglas."]
    },
    {
      id: "1-7", t: "Qué puede y qué no puede hacer hoy", d: "Fortalezas, límites y fallas típicas.", min: 35, e: true, k: "limites capacidades fallas",
      preg: "Un chatbot puede aprobar exámenes difíciles. ¿Por qué entonces se equivoca contando letras de una palabra?",
      obj: ["Enumerar fortalezas y límites de la IA actual.", "Explicar por qué fallas «tontas» conviven con logros impresionantes.", "Decidir en qué tareas conviene apoyarse en la IA y en cuáles no."],
      txt: `## Lo que la IA hace muy bien (a 2026)
- **Lenguaje**: redactar, resumir, traducir, cambiar el tono, explicar.
- **Programación**: escribir y revisar código, sobre todo tareas comunes.
- **Reconocer patrones** en imágenes, voz y datos (por ejemplo, en radiografías, con supervisión médica).
- **Generar** imágenes, voz, música y video cada vez más realistas.
- **Velocidad y escala**: procesa en segundos lo que a una persona le tomaría días.

## Sus límites y fallas típicas
| Falla | Por qué ocurre |
|---|---|
| **Inventa datos** (alucinaciones) | Genera lo que suena probable, no lo que verificó |
| Errores en tareas «fáciles» (contar letras, aritmética larga) | Ve el texto en pedazos (tokens), no letra por letra |
| Conocimiento desactualizado | Aprendió hasta una fecha de corte |
| Sesgos | Los aprendió de los datos |
| Se confunde con situaciones raras | Funciona mejor con lo parecido a lo que vio al entrenarse |
| No sabe tu contexto | No conoce tu negocio, tu familia ni tus documentos salvo que se los des |
| Responsabilidad | No responde legalmente por sus errores; tú sí |

## El «borde irregular»
Las capacidades de la IA no crecen parejo: puede ser excelente en una tarea y fallar en otra que parece más sencilla. A esto algunos investigadores le llaman la **frontera irregular** (*jagged frontier*). Por eso no basta con «confiar» o «desconfiar» de la IA en general: hay que conocerla **tarea por tarea**.

## Regla práctica
Usa la IA como un **asistente rápido que necesita revisión**: excelente para borradores, ideas y primeras versiones; tú verificas datos, cifras y decisiones importantes.`,
      clave: "La IA actual es **muy capaz y muy irregular**: brilla en lenguaje y patrones, pero inventa datos y falla en cosas que parecen fáciles. Evalúala tarea por tarea y **verifica lo importante**.",
      ej: `**Decidir si delegar.** Doña Mary quiere usar IA para tres tareas:
1. Escribir el aviso de horario del domingo → bajo riesgo, fácil de revisar: **delegar y revisar**.
2. Calcular cuánto le debe cada cliente del fiado → cifras exactas: **usar una hoja de cálculo**; la IA puede ayudar a armar las fórmulas.
3. Decidir si un cliente merece crédito → afecta a una persona: **ella decide**; la IA solo puede ayudar a ordenar la información.`,
      real: "Un estudio de 2023 con consultores de una gran firma (Harvard y Boston Consulting Group) encontró que con IA terminaban tareas de redacción e ideas más rápido y con mejor calidad, pero en una tarea fuera de la «frontera» de la IA se equivocaban más que quienes no la usaban.",
      aba: "Doña Mary pidió al chatbot «suma estos 40 precios» y obtuvo un total con un error de $12. Desde entonces usa la IA para redactar y organizar, y la calculadora o la hoja de cálculo para las cuentas.",
      mitos: ["«Si aprueba exámenes de medicina, puede diagnosticarme.» Aprobar un examen no es atender pacientes reales con responsabilidad.", "«Si falla en algo fácil, no sirve para nada.» Sus fallas son irregulares: sirve mucho en otras tareas."],
      act: ["Haz una tabla con 6 tareas de tu trabajo o tu casa. Para cada una decide: «la IA la hace bien», «la IA ayuda y yo reviso» o «mejor no usar IA». Justifica.", "Criterios: ¿es fácil revisar el resultado?, ¿qué pasa si hay un error?, ¿involucra datos personales o decisiones sobre personas? Cuanto más grave el error, más revisión humana."],
      quiz: [
        { t: "om", p: "¿Por qué un chatbot puede equivocarse contando letras?", o: ["Porque es tonto", "Porque ve el texto en pedazos llamados tokens", "Porque no tiene teclado", "Porque está apagado"], c: 1, e: "Procesa tokens, no letras sueltas." },
        { t: "om", p: "La «frontera irregular» significa que…", o: ["La IA mejora igual en todo", "Puede ser excelente en una tarea y fallar en otra aparentemente más fácil", "La IA no sirve", "La IA solo sirve en el extranjero"], c: 1, e: "Sus capacidades no son parejas." },
        { t: "vf", p: "El chatbot conoce automáticamente el inventario de tu tienda.", c: false, e: "Solo sabe lo que le des o lo que aprendió en general." },
        { t: "om", p: "¿Qué tarea conviene revisar con más cuidado?", o: ["Un saludo de cumpleaños", "Una cifra para un trámite fiscal", "Ideas de nombres para un gato", "Un chiste"], c: 1, e: "Los datos exactos y con consecuencias requieren verificación." },
        { t: "om", p: "La mejor forma de usar la IA hoy es como…", o: ["Juez infalible", "Asistente rápido que necesita revisión", "Sustituto de cualquier profesional", "Juguete sin utilidad"], c: 1, e: "Ayuda mucho, pero hay que revisar." }
      ],
      res: ["La IA brilla en lenguaje, programación, patrones y generación.", "Falla inventando datos, en aritmética larga, con información nueva y en casos raros.", "Sus capacidades son irregulares: hay que evaluarla tarea por tarea.", "No conoce tu contexto salvo que se lo des.", "Úsala como asistente rápido y verifica lo importante."]
    },
    {
      id: "1-8", t: "Vocabulario básico", d: "Modelo, datos, entrenamiento, inferencia, parámetro y predicción.", min: 30, k: "vocabulario glosario terminos",
      preg: "Cuando alguien dice «el modelo tiene 70 mil millones de parámetros», ¿entiendes qué significa?",
      obj: ["Definir los términos básicos del curso.", "Usar correctamente «entrenamiento» e «inferencia»."],
      txt: `Estas palabras aparecerán en todo el curso. Vale la pena dominarlas desde ahora.

| Término | Significado simple | Ejemplo |
|---|---|---|
| **Datos** | La información de la que se aprende | Tickets de venta, fotos, textos |
| **Ejemplo** (o muestra) | Un caso individual de los datos | Un ticket |
| **Característica** (o variable) | Un rasgo medido de cada ejemplo | Día de la semana, temperatura |
| **Etiqueta** | La respuesta correcta de un ejemplo | «spam» / «no spam» |
| **Modelo** | La «fórmula» aprendida que transforma entradas en salidas | Un predictor de ventas |
| **Parámetros** (o pesos) | Los números internos del modelo que se ajustan al aprender | Los 7 000 millones de números de un modelo mediano |
| **Algoritmo** | La receta para entrenar | Descenso del gradiente |
| **Entrenamiento** | El proceso de ajustar los parámetros con datos | Semanas en un centro de datos |
| **Inferencia** | Usar el modelo ya entrenado | Hacerle una pregunta al chatbot |
| **Predicción** | La salida del modelo | «Mañana venderás 120» |
| **Precisión / exactitud** | Qué tan seguido acierta | 95 % de aciertos |

## Una analogía: aprender a cocinar
- Los **datos** son las recetas que pruebas.
- El **entrenamiento** es practicar y corregir: «le faltó sal», «se pasó de cocción».
- Los **parámetros** son tus ajustes internos: cuánta sal, cuánto tiempo.
- La **inferencia** es cocinar para invitados con lo aprendido.

## ¿Qué significa «70 mil millones de parámetros»?
Que el modelo tiene 70 000 000 000 de números ajustables. Más parámetros permiten aprender patrones más complejos, pero requieren más datos, más cómputo y más memoria (calculadora [C3](#/calc/C3)).`,
      clave: "Un **modelo** es una función con muchos **parámetros**. **Entrenar** es ajustar esos parámetros con **datos**; **inferir** es usar el modelo ya entrenado para obtener **predicciones**.",
      ej: `**Identificar las piezas.** Un modelo que predice si un cliente pagará su fiado:
1. Datos: 500 clientes del pasado.
2. Características: meses como cliente, pagos tardíos, monto promedio.
3. Etiqueta: pagó o no pagó.
4. Entrenamiento: el algoritmo ajusta los parámetros para acertar con esos 500.
5. Inferencia: llega un cliente nuevo y el modelo predice «probablemente paga (80 %)».`,
      real: "Los modelos de lenguaje de 2024–2026 van de unos pocos miles de millones de parámetros (caben en un celular) a cientos de miles de millones o más (requieren centros de datos). Muchas empresas no publican el tamaño exacto de sus modelos más grandes.",
      aba: "En el abarrotes, los «datos» son los tickets; una «característica» puede ser si es quincena; la «etiqueta», cuántas piezas se vendieron; la «predicción», cuántas pedir.",
      mitos: ["«Más parámetros siempre es mejor.» También importan los datos, el entrenamiento y el uso.", "«Entrenar y usar son lo mismo.» El entrenamiento es caro y ocurre antes; la inferencia es cada uso."],
      act: ["Elige un problema de tu vida (por ejemplo, predecir si lloverá) y descríbelo con el vocabulario: datos, características, etiqueta, modelo, entrenamiento, inferencia y predicción.", "Ejemplo: datos = registros del clima; características = humedad, nubes, presión; etiqueta = llovió o no; inferencia = predecir mañana con los datos de hoy."],
      quiz: [
        { t: "emp", p: "Relaciona cada término con su significado.", pares: [["Entrenamiento", "Ajustar los parámetros con datos"], ["Inferencia", "Usar el modelo ya entrenado"], ["Etiqueta", "La respuesta correcta de un ejemplo"], ["Parámetros", "Números internos que se ajustan"]], e: "Son los cuatro términos más usados del curso." },
        { t: "om", p: "Cuando le haces una pregunta a un chatbot, ocurre…", o: ["Entrenamiento", "Inferencia", "Etiquetado", "Recolección"], c: 1, e: "Usas el modelo ya entrenado." },
        { t: "om", p: "En un modelo que predice ventas, «día de la semana» es…", o: ["Una característica", "Una etiqueta", "Un parámetro", "Un algoritmo"], c: 0, e: "Es un rasgo medido de cada ejemplo." },
        { t: "vf", p: "Más parámetros siempre garantizan un mejor modelo.", c: false, e: "Influyen también los datos y el entrenamiento." },
        { t: "om", p: "Los parámetros de un modelo son…", o: ["Los datos de entrenamiento", "Números internos que se ajustan al aprender", "Las preguntas del usuario", "El precio del modelo"], c: 1, e: "También se llaman pesos." }
      ],
      res: ["Datos, ejemplos, características y etiquetas describen la información.", "El modelo es una función con parámetros ajustables.", "Entrenar es ajustar parámetros; inferir es usar el modelo.", "Más parámetros dan más capacidad, pero exigen más datos y cómputo.", "Este vocabulario se usa en todo el curso."]
    }
  ]
});
