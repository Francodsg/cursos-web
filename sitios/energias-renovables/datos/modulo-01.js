// M1. Qué son las energías renovables y por qué importan
registrarModulo({
  id: "m1", n: 1, nivel: 1, titulo: "Qué son las energías renovables y por qué importan", quizMin: 25, quizN: 15, minEsperado: 380,
  objetivo: "Distinguir las fuentes renovables de las no renovables, explicar el cambio climático y su relación con la electricidad, y describir la matriz energética de México y del mundo.",
  clave: "renovables no renovables clima matriz energetica mexico mundo emisiones",
  actividades: ["Comparar en la simulación [S1](#/simulacion/S1) la matriz eléctrica de México y la del mundo en 2010 y en 2024.", "Calcular la huella de carbono de la electricidad de tu casa con [C4](#/calculadora/C4) y el experimento [Mi huella de carbono](#/experimento/e-huella).", "Hacer el experimento del [efecto invernadero en un frasco](#/experimento/e-invernadero)."],
  ejemplos: ["Una casa que consume 3 000 kWh al año emite unos 1,3 t de CO₂ por su electricidad con un factor de 0,44 kg/kWh.", "Un auto que recorre 15 000 km al año emite unas 2,5 t de CO₂: comparable a la electricidad de dos casas."],
  sims: ["S1", "S2"], calcs: ["C1", "C4"], gen: ["huella", "conversion"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min) sacadas de las lecciones, con preguntas numéricas de huella de carbono. Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué tienen en común el viento, la lluvia que llena las presas y la luz solar?", o: ["Todas vienen, directa o indirectamente, del Sol", "Todas son combustibles fósiles", "Todas emiten mucho CO₂", "Ninguna se puede usar para electricidad"], c: 0, e: "El Sol calienta el aire (viento) y evapora el agua (lluvia); casi todas las renovables vienen del Sol, excepto la geotermia y las mareas.", lec: "1-3" },
    { t: "vf", p: "La energía nuclear es renovable.", c: false, e: "Usa uranio, un recurso limitado. La ley mexicana la clasifica como «limpia» porque casi no emite CO₂, pero no es renovable.", lec: "1-2" },
    { t: "om", p: "¿Cuál es hoy la principal fuente de electricidad en México?", o: ["Gas natural", "Solar", "Carbón", "Geotermia"], c: 0, e: "Las centrales de ciclo combinado con gas natural generan más de la mitad de la electricidad del país.", lec: "1-9" },
    { t: "ord", p: "Ordena el camino de la energía en una central térmica de gas.", o: ["Se quema el combustible", "El calor produce vapor o gases calientes a presión", "Los gases o el vapor mueven una turbina", "La turbina hace girar el generador", "La electricidad sale a la red"], e: "Combustible → calor → turbina → generador → red.", lec: "1-4" }
  ],
  lecciones: [
    {
      id: "1-1", t: "La energía en tu vida diaria", d: "De dónde viene la luz, el gas y la gasolina.", min: 25,
      preg: "Hoy, desde que despertaste, ¿cuántas veces usaste energía? ¿Y de dónde crees que vino cada una?",
      obj: ["Reconocer las formas de energía que usas en un día.", "Identificar de dónde viene la electricidad, el gas y la gasolina que llegan a tu casa."],
      txt: `La **energía** es la capacidad de producir un cambio: mover algo, calentarlo, iluminarlo o hacerlo funcionar. No se crea ni se destruye; solo se **transforma** de una forma en otra. Cada vez que prendes un foco, calientas agua o te subes a un camión, estás usando energía que alguien transformó antes para ti.

## Un día cualquiera
| Momento | Qué usas | Forma de energía | De dónde viene |
|---|---|---|---|
| Despiertas con la alarma | Celular | Eléctrica (batería) | La red eléctrica que lo cargó |
| Te bañas con agua caliente | Calentador | Térmica | Gas LP o natural, o un calentador solar |
| Desayunas | Estufa, refrigerador | Térmica y eléctrica | Gas y electricidad |
| Vas a la escuela | Camión o auto | Química (combustible) | Gasolina o diésel del petróleo |
| Estudias de noche | Focos y computadora | Eléctrica | La red de CFE |
| Comes | Alimentos | Química | Plantas que captaron la luz del Sol |

Fíjate en la última fila: incluso la energía de tu cuerpo viene del Sol, porque las plantas la guardaron por fotosíntesis.

## Tres grandes usos de la energía
1. **Electricidad:** luz, aparatos, motores, refrigeración, internet.
2. **Calor:** cocinar, calentar agua, procesos industriales como hacer cemento o acero.
3. **Transporte:** autos, camiones, aviones y barcos, que hoy usan sobre todo derivados del petróleo.

Cuando se habla de energías renovables mucha gente piensa solo en la electricidad, pero la **transición energética** abarca los tres usos. Por ejemplo, un calentador solar reemplaza gas para calentar agua, y un auto eléctrico cargado con paneles reemplaza gasolina.

## De dónde viene tu electricidad
La electricidad que llega a tu casa no se produce ahí. Viaja desde **centrales** que pueden estar a cientos de kilómetros: una central de gas natural en Tamaulipas, una presa en Chiapas, un parque solar en Coahuila o un parque eólico en Oaxaca. Todas están unidas por la **red eléctrica**, un enorme sistema de líneas, subestaciones y transformadores. En cada instante, la red tiene que producir exactamente la electricidad que todos consumimos.

## Energía primaria y energía final
- **Energía primaria:** la que está en la naturaleza antes de transformarla: petróleo crudo, gas natural, carbón, viento, luz solar, agua en una presa.
- **Energía final:** la que llega al usuario: electricidad en el contacto, gasolina en la estación, gas en el tanque.

En cada transformación se pierde algo de energía en forma de calor. Por eso importa tanto de dónde viene y cómo se transforma.`,
      idea: "La energía no se crea ni se destruye: se transforma. Casi toda la que usamos viene, directa o indirectamente, del Sol, y llega a nosotros como electricidad, calor o combustible para transporte.",
      mx: "En México, la mayor parte de la energía que se consume en total (no solo la electricidad) se usa en el **transporte** y viene del petróleo. Por eso la transición energética no termina en los paneles solares: también incluye el transporte público, los autos eléctricos y la eficiencia.",
      vida: "Haz una tabla como la de la lección con todo lo que usaste ayer. Marca con color qué energías podrían venir de una fuente renovable (por ejemplo, el agua caliente con un calentador solar).",
      err: ["Pensar que la electricidad «se produce» en el contacto: solo llega ahí desde una central.", "Creer que la transición energética es solo electricidad: también incluye calor y transporte.", "Decir que la energía «se gasta» y desaparece: en realidad se transforma, casi siempre en calor."],
      ejer: [["¿De dónde viene la energía de los alimentos?", "Del Sol: las plantas la guardan por fotosíntesis."], ["Da un ejemplo de energía primaria y uno de energía final.", "Primaria: gas natural en un yacimiento; final: electricidad en el contacto de tu casa."], ["¿Cuáles son los tres grandes usos de la energía?", "Electricidad, calor y transporte."]],
      quiz: [
        { t: "om", p: "La energía…", o: ["Se transforma de una forma en otra", "Se crea en las centrales", "Desaparece al usarla", "Solo existe como electricidad"], c: 0, e: "Es el principio de conservación de la energía." },
        { t: "om", p: "¿Qué uso de la energía depende sobre todo del petróleo hoy?", o: ["El transporte", "La iluminación", "Los refrigeradores", "El internet"], c: 0, e: "Autos, camiones y aviones usan derivados del petróleo." },
        { t: "vf", p: "La electricidad de tu casa puede venir de centrales a cientos de kilómetros.", c: true, e: "La red eléctrica une centrales de todo el país." },
        { t: "om", p: "¿Cuál es un ejemplo de energía primaria?", o: ["El viento", "La electricidad del contacto", "La gasolina en el tanque del auto", "La luz de un foco"], c: 0, e: "El viento está en la naturaleza antes de transformarlo." },
        { t: "om", p: "Un calentador solar sustituye sobre todo…", o: ["Gas para calentar agua", "Gasolina", "Electricidad para la televisión", "Carbón para acero"], c: 0, e: "Calienta el agua con el Sol en lugar de quemar gas." }
      ],
      res: ["La energía es la capacidad de producir un cambio y solo se transforma.", "Usamos energía para electricidad, calor y transporte.", "La electricidad viaja por la red desde centrales lejanas.", "La energía primaria está en la naturaleza; la final llega al usuario.", "Casi toda la energía viene, directa o indirectamente, del Sol."]
    },
    {
      id: "1-2", t: "Renovables y no renovables", d: "Qué significa «renovable»; fósiles, nuclear y «energía limpia» según la ley mexicana.", min: 35, e: true,
      preg: "Si el petróleo también viene de seres vivos que captaron la luz del Sol, ¿por qué no es renovable?",
      obj: ["Definir energía renovable y no renovable con ejemplos.", "Distinguir entre energía renovable y energía limpia según la ley mexicana."],
      txt: `Una fuente de energía es **renovable** cuando se repone de forma natural al mismo ritmo (o más rápido) que la usamos, a escala de una vida humana. El Sol saldrá mañana, el viento seguirá soplando y la lluvia volverá a llenar las presas. Una fuente es **no renovable** cuando existe en cantidades limitadas y tardó millones de años en formarse: si la gastamos, no vuelve a tiempo para nosotros.

## Las no renovables
- **Petróleo:** restos de plancton y algas enterrados hace millones de años y transformados por el calor y la presión. De él salen la gasolina, el diésel, la turbosina y el combustóleo.
- **Gas natural:** sobre todo metano; se forma de manera parecida y suele acompañar al petróleo. Es la principal fuente de electricidad de México.
- **Carbón:** restos de bosques antiguos convertidos en roca combustible.
- **Uranio:** el combustible de las centrales nucleares; es un mineral limitado.

A los tres primeros se les llama **combustibles fósiles**. El petróleo sí viene del Sol, como pregunta la lección, pero se formó en millones de años y lo estamos gastando en unos pocos siglos: por eso no es renovable.

## Las renovables
- **Solar:** la luz y el calor del Sol.
- **Eólica:** el viento.
- **Hidráulica:** el agua que corre o cae.
- **Geotérmica:** el calor del interior de la Tierra.
- **Bioenergía:** la biomasa (leña, residuos agrícolas, estiércol, biogás).
- **Energía del mar:** mareas, olas y corrientes.

Ojo: que una fuente sea renovable no significa que su uso sea siempre sostenible. Talar un bosque para leña más rápido de lo que crece la convierte en no renovable en la práctica.

## ¿Renovable o limpia?
La ley mexicana usa la expresión **energías limpias** para las fuentes que emiten muy pocos contaminantes al generar electricidad. Incluye todas las renovables y también otras que no son renovables:
| Fuente | ¿Renovable? | ¿Limpia según la ley? |
|---|---|---|
| Solar, eólica, hidráulica, geotérmica | Sí | Sí |
| Bioenergía (con ciertos requisitos) | Sí | Sí |
| Nuclear | No | Sí |
| Cogeneración eficiente con gas | No | Sí (con condiciones) |
| Carbón, combustóleo, gas en ciclo combinado | No | No |

Por eso, cuando escuches que «México genera cierto porcentaje de energía limpia», revisa si esa cifra incluye la nuclear y la cogeneración, o solo las renovables.

## Por qué importa la diferencia
Las fuentes fósiles tienen dos problemas: **se acaban** y, al quemarse, **emiten CO₂**, el principal gas que causa el cambio climático. Las renovables no se agotan y casi no emiten al generar, aunque fabricarlas sí tiene un impacto (minerales, energía para producir paneles y aspas), que se estudia en la lección 1.7.`,
      idea: "Renovable = se repone a escala humana (Sol, viento, agua, calor de la Tierra, biomasa). No renovable = limitada y formada en millones de años (petróleo, gas, carbón, uranio). En México, «limpia» incluye a las renovables y también a la nuclear.",
      mx: "La central nucleoeléctrica [Laguna Verde](#/centrales/laguna-verde), en Veracruz, es la única de México. Se cuenta como energía **limpia**, pero no como renovable. Revisa siempre qué incluye una cifra de «energía limpia».",
      vida: "Revisa una noticia sobre energía en México y busca si usa «limpia» o «renovable». ¿Incluye la nuclear? Escribe en tu cuaderno la diferencia con tus palabras.",
      err: ["Usar «limpia» y «renovable» como si fueran lo mismo.", "Pensar que el gas natural es renovable porque contamina menos que el carbón: sigue siendo fósil y emite CO₂.", "Creer que una renovable siempre es sostenible: depende de cómo se use."],
      ejer: [["Clasifica: viento, carbón, uranio, biogás, gas natural, calor de la Tierra.", "Renovables: viento, biogás, calor de la Tierra. No renovables: carbón, uranio, gas natural."], ["¿Por qué el petróleo no es renovable si viene de seres vivos?", "Porque tardó millones de años en formarse y lo consumimos mucho más rápido de lo que se forma."], ["Da un ejemplo de energía limpia que no sea renovable.", "La nuclear (o la cogeneración eficiente)."]],
      quiz: [
        { t: "om", p: "Una fuente es renovable cuando…", o: ["Se repone de forma natural a escala humana", "Es barata", "Se puede quemar", "Viene de una mina"], c: 0, e: "Lo que define a una renovable es que se repone." },
        { t: "om", p: "¿Cuál NO es un combustible fósil?", o: ["Uranio", "Carbón", "Petróleo", "Gas natural"], c: 0, e: "El uranio es un mineral no renovable, pero no es fósil." },
        { t: "vf", p: "En la ley mexicana, la energía nuclear se considera limpia.", c: true, e: "Se clasifica como limpia porque casi no emite CO₂ al generar." },
        { t: "vf", p: "El gas natural es una energía renovable porque contamina menos que el carbón.", c: false, e: "Es un combustible fósil limitado que emite CO₂." },
        { t: "om", p: "Talar un bosque para leña más rápido de lo que crece…", o: ["Hace que la biomasa deje de ser sostenible", "La vuelve más renovable", "No tiene efecto", "La convierte en energía solar"], c: 0, e: "Una renovable mal usada puede agotarse." }
      ],
      res: ["Renovable: se repone a escala humana; no renovable: limitada.", "Los combustibles fósiles son petróleo, gas natural y carbón.", "Las renovables son solar, eólica, hidráulica, geotérmica, bioenergía y del mar.", "En México, «limpia» incluye renovables, nuclear y cogeneración eficiente.", "Las fósiles se agotan y emiten CO₂; las renovables no se agotan."]
    },
    {
      id: "1-3", t: "Los tipos de energías renovables", d: "Solar, eólica, hidráulica, geotérmica, biomasa y marina: un mapa.", min: 35, e: true,
      preg: "Si tuvieras que llevar electricidad limpia a un pueblo en la sierra, a una isla y a una ciudad del desierto, ¿usarías la misma fuente?",
      obj: ["Describir de dónde viene cada tipo de energía renovable y cómo se aprovecha.", "Relacionar cada fuente con los lugares donde conviene."],
      txt: `Las energías renovables se parecen en que no se agotan, pero cada una tiene su propio origen, su tecnología y sus lugares ideales. Este es el mapa general; cada una tiene su módulo más adelante.

## El origen de casi todas: el Sol
- La **luz solar** se aprovecha directamente con paneles.
- El Sol calienta el aire de forma desigual y crea el **viento**.
- El Sol evapora el agua de los mares; la lluvia llena ríos y presas: **energía hidráulica**.
- Las plantas guardan la energía solar: **biomasa**.

Solo dos fuentes no vienen del Sol: la **geotermia** (calor del interior de la Tierra) y las **mareas** (atracción de la Luna).

## Las seis familias
| Fuente | Qué se aprovecha | Tecnología principal | Funciona… |
|---|---|---|---|
| Solar fotovoltaica | Luz | Paneles | De día; menos con nubes |
| Solar térmica | Calor del Sol | Calentadores, espejos | De día |
| Eólica | Viento | Aerogeneradores | Cuando sopla el viento |
| Hidráulica | Agua que cae o corre | Turbinas en presas o ríos | Casi siempre, si hay agua |
| Geotérmica | Calor de la Tierra | Pozos y turbinas de vapor | Día y noche, todo el año |
| Bioenergía | Biomasa, biogás | Calderas, motores, biodigestores | Cuando se alimenta |
| Del mar | Mareas, olas, corrientes | Turbinas marinas (en desarrollo) | Según la marea |

## Variables y firmes
Una diferencia clave para la red eléctrica:
- **Variables** (o intermitentes): solar y eólica. Producen cuando hay sol o viento, no cuando las encendemos. Se complementan con almacenamiento, con otras fuentes y con buenas previsiones del clima.
- **Firmes** (o gestionables): geotermia, hidráulica con presa y bioenergía. Pueden producir cuando se necesita.

## ¿Cuál conviene en cada lugar?
- **Desierto soleado** (Sonora, Chihuahua, Coahuila): solar.
- **Zona con viento fuerte y constante** (Istmo de Tehuantepec, Tamaulipas): eólica.
- **Región con ríos caudalosos y montañas** (Chiapas, Nayarit): hidráulica.
- **Zona volcánica** (Baja California, Michoacán, Puebla): geotérmica.
- **Granja o ingenio azucarero**: biogás y biomasa.
- **Pueblo aislado en la sierra:** paneles con baterías o una pequeña turbina en un arroyo.

En la pregunta inicial, el pueblo de la sierra podría usar microhidráulica o paneles con baterías; la isla, paneles y viento con baterías; la ciudad del desierto, paneles solares.

## Las renovables a distintas escalas
Hay sistemas de todos los tamaños: una lámpara solar de jardín (1 W), los paneles de una casa (3–6 kW), los de una fábrica (cientos de kW), un parque solar (cientos de MW) o una gran presa (más de 2 000 MW). Un mismo principio físico funciona desde un juguete hasta una central.`,
      idea: "Casi todas las renovables vienen del Sol (luz, viento, agua, biomasa); la geotermia y las mareas no. Solar y eólica son variables; geotermia, hidráulica con presa y bioenergía son firmes.",
      mx: "México tiene casi todas: sol excelente en el norte y el altiplano, viento en el Istmo de Tehuantepec, grandes ríos en Chiapas, volcanes en el Eje Neovolcánico y Baja California, y mucha biomasa agrícola. Consulta las [centrales de México](#/centrales).",
      vida: "Dibuja un mapa sencillo de México y marca dónde pondrías cada tipo de renovable. Compáralo con la página de [centrales de México](#/centrales).",
      err: ["Pensar que todas las renovables son intermitentes: la geotermia y la hidráulica con presa son firmes.", "Creer que la energía solar solo sirve para electricidad: también calienta agua.", "Pensar que una sola fuente sirve para todo el país."],
      ejer: [["¿Qué dos fuentes renovables no vienen del Sol?", "La geotérmica y la de las mareas."], ["¿Qué fuentes son variables?", "La solar y la eólica."], ["¿Qué fuente usarías en una zona volcánica?", "La geotérmica."]],
      quiz: [
        { t: "om", p: "El viento existe porque…", o: ["El Sol calienta el aire de forma desigual", "La Luna lo atrae", "Los árboles lo producen", "Sale del interior de la Tierra"], c: 0, e: "Las diferencias de temperatura crean diferencias de presión que mueven el aire." },
        { t: "om", p: "¿Cuál es una fuente renovable firme?", o: ["La geotermia", "La solar", "La eólica", "Ninguna"], c: 0, e: "Produce día y noche todo el año." },
        { t: "vf", p: "Las mareas se deben principalmente a la atracción de la Luna.", c: true, e: "Por eso no vienen del Sol." },
        { t: "om", p: "¿Qué región de México es famosa por su viento?", o: ["El Istmo de Tehuantepec", "La Ciudad de México", "La península de Yucatán", "El Bajío"], c: 0, e: "Ahí está la mayor concentración de parques eólicos del país." },
        { t: "om", p: "Para un pueblo aislado con un arroyo con buena caída conviene…", o: ["Una microhidráulica", "Una central nuclear", "Un gran parque eólico marino", "Una central de carbón"], c: 0, e: "Una pequeña turbina en el arroyo puede dar electricidad todo el año." }
      ],
      res: ["Hay seis familias: solar, eólica, hidráulica, geotérmica, bioenergía y del mar.", "Casi todas vienen del Sol; la geotermia y las mareas no.", "Solar y eólica son variables; geotermia, hidro y bio son firmes.", "Cada lugar conviene a una fuente distinta.", "Las renovables funcionan desde 1 W hasta miles de MW."]
    },
    {
      id: "1-4", t: "Cómo se genera la electricidad", d: "Turbina + generador frente al panel solar, que no tiene piezas móviles.", min: 35, e: true,
      preg: "Una central de gas, una presa, un aerogenerador y una geotérmica parecen muy distintas. ¿Qué pieza tienen en común las cuatro… y cuál es la única que no la tiene?",
      obj: ["Explicar cómo un generador convierte movimiento en electricidad.", "Comparar las centrales con turbina y generador con los paneles fotovoltaicos."],
      txt: `Casi toda la electricidad del mundo se produce con la misma idea, descubierta por Michael Faraday en 1831: **si mueves un imán cerca de una bobina de cobre (o una bobina cerca de un imán), se produce corriente eléctrica.** Ese aparato se llama **generador**.

## El generador: el corazón de casi todas las centrales
Un generador tiene una parte que gira (el **rotor**, con imanes o electroimanes) y una parte fija (el **estator**, con bobinas de cobre). Al girar el rotor, el campo magnético que atraviesa las bobinas cambia y empuja a los electrones: sale corriente alterna. Cuanto más rápido y con más fuerza gira, más electricidad produce. Lo difícil es **hacerlo girar**, y ahí está la diferencia entre centrales.

## Lo que hace girar al generador
| Central | Qué mueve la turbina |
|---|---|
| Gas natural (ciclo combinado) | Gases calientes de la combustión y luego vapor |
| Carbón o combustóleo | Vapor de agua calentada al quemar el combustible |
| Nuclear | Vapor calentado por la fisión del uranio |
| Geotérmica | Vapor que sale del subsuelo |
| Termosolar | Vapor calentado con luz concentrada |
| Hidroeléctrica | Agua que cae |
| Eólica | Viento que empuja las aspas |

Una **turbina** es una rueda con paletas o aspas que gira cuando la empuja un fluido (vapor, gas, agua o aire). La turbina está unida al generador por un eje. Por eso a las cuatro centrales de la pregunta las une el **conjunto turbina–generador**.

## Las centrales térmicas
En las centrales térmicas (gas, carbón, combustóleo, nuclear, geotérmica) se calienta agua hasta hacerla vapor a presión. El vapor mueve la turbina, luego se enfría y se condensa para volver a empezar. En este proceso se pierde mucho calor: una central de vapor convierte en electricidad solo un 33 a 40 % de la energía del combustible, y un ciclo combinado moderno, cerca de 55 a 60 %. El resto sale como calor por las torres de enfriamiento o el agua.

## La excepción: el panel solar
El panel fotovoltaico **no tiene turbina ni generador ni piezas móviles**. La luz libera electrones directamente dentro del silicio (efecto fotovoltaico, módulo 3). Por eso:
- No hace ruido ni necesita combustible ni agua para funcionar.
- Casi no requiere mantenimiento.
- Produce **corriente continua**, no alterna; por eso necesita un inversor (módulo 4).

## Corriente alterna en la red
Los generadores de las centrales producen **corriente alterna** de 60 Hz en México: la corriente cambia de sentido 120 veces por segundo. Todos los generadores conectados a la red giran sincronizados. Los paneles y las baterías, que dan corriente continua, se conectan a través de inversores que imitan esa onda.`,
      idea: "Casi todas las centrales usan una turbina que hace girar un generador; lo que cambia es qué empuja la turbina (vapor, gas, agua o viento). El panel solar es la excepción: convierte luz en electricidad sin piezas móviles.",
      mx: "Más de la mitad de la electricidad de México sale de centrales de **ciclo combinado** con gas natural, muchas en el norte y el noreste. Las presas del Grijalva, los aerogeneradores de Oaxaca y los campos geotérmicos de Cerro Prieto y Los Azufres también usan turbina y generador.",
      vida: "Con un motor de juguete y una hélice (experimento del módulo 6) puedes ver que girar el eje produce voltaje. Por ahora, haz un dibujo de cada central de la tabla y marca con color la turbina y el generador.",
      err: ["Pensar que un panel solar tiene un pequeño generador dentro.", "Creer que las centrales térmicas convierten casi toda la energía del combustible en electricidad.", "Pensar que el vapor de las torres de enfriamiento es humo contaminante: es vapor de agua (aunque la central sí emite CO₂ por la chimenea)."],
      ejer: [["¿Qué descubrió Faraday en 1831?", "Que mover un imán cerca de una bobina produce corriente eléctrica (inducción electromagnética)."], ["¿Qué tienen en común una central de gas y un aerogenerador?", "Ambos usan una turbina que hace girar un generador."], ["¿Por qué un panel solar necesita inversor?", "Porque produce corriente continua y la casa y la red usan corriente alterna."]],
      quiz: [
        { t: "om", p: "¿Qué hace un generador?", o: ["Convierte movimiento en electricidad", "Convierte luz en electricidad", "Guarda electricidad", "Convierte CD en CA"], c: 0, e: "Usa imanes y bobinas para convertir el giro en corriente." },
        { t: "om", p: "¿Cuál de estas NO usa turbina?", o: ["Un panel fotovoltaico", "Una presa", "Un aerogenerador", "Una geotérmica"], c: 0, e: "El panel convierte la luz directamente en electricidad." },
        { t: "vf", p: "Una central de vapor convierte en electricidad cerca del 95 % de la energía del combustible.", c: false, e: "Solo un 33 a 40 %; un ciclo combinado, cerca de 55 a 60 %." },
        { t: "om", p: "¿Qué frecuencia tiene la red eléctrica de México?", o: ["60 Hz", "50 Hz", "12 Hz", "1 000 Hz"], c: 0, e: "México usa 60 Hz." },
        { t: "om", p: "En una geotérmica, ¿qué mueve la turbina?", o: ["Vapor del subsuelo", "Viento", "Agua que cae", "Luz concentrada"], c: 0, e: "El vapor sale de pozos profundos." }
      ],
      res: ["El generador convierte giro en electricidad con imanes y bobinas.", "Una turbina empujada por vapor, gas, agua o viento hace girar al generador.", "Las centrales térmicas pierden gran parte del calor del combustible.", "El panel solar no tiene piezas móviles y produce corriente continua.", "La red de México usa corriente alterna de 60 Hz."]
    },
    {
      id: "1-5", t: "Efecto invernadero y cambio climático", d: "Gases, ppm de CO₂, evidencias, Acuerdo de París.", min: 40, e: true,
      preg: "Sin efecto invernadero la Tierra estaría a unos −18 °C. Entonces, si es bueno, ¿por qué se dice que es un problema?",
      obj: ["Explicar el efecto invernadero natural y el aumentado por los humanos.", "Describir las evidencias y consecuencias del cambio climático y el papel del sector eléctrico."],
      txt: `## El efecto invernadero natural
La Tierra recibe luz del Sol. Parte se refleja al espacio y el resto calienta el suelo y los océanos. La superficie caliente emite **calor infrarrojo** hacia arriba. Algunos gases de la atmósfera —vapor de agua, **dióxido de carbono (CO₂)**, metano (CH₄) y óxido nitroso (N₂O)— absorben ese calor y devuelven una parte hacia la superficie. Gracias a eso, la temperatura promedio del planeta es de unos 15 °C en vez de −18 °C. Ese efecto natural hizo posible la vida.

## El efecto invernadero aumentado
El problema es que desde la Revolución Industrial hemos agregado muchos de esos gases, sobre todo al **quemar carbón, petróleo y gas**, y al talar bosques. La concentración de CO₂ pasó de unas **280 partes por millón (ppm)** antes de 1800 a más de **420 ppm** hoy, la más alta en al menos 800 000 años según los registros del hielo antártico. Más gases = más calor atrapado = el planeta se calienta.

## Las evidencias
- La temperatura promedio global ya subió alrededor de **1,2 a 1,3 °C** respecto a la era preindustrial; los últimos años han sido los más calurosos registrados.
- Los glaciares retroceden y el hielo del Ártico disminuye.
- El nivel del mar sube porque el agua se expande al calentarse y se derrite el hielo terrestre.
- Las olas de calor, las sequías intensas y las lluvias extremas son más frecuentes.
- Los océanos absorben CO₂ y se vuelven más ácidos, lo que daña a corales y moluscos.

El **IPCC**, el panel científico de las Naciones Unidas, concluye que es inequívoco que la actividad humana ha calentado la atmósfera, los océanos y la tierra.

## ¿Qué tiene que ver la electricidad?
A nivel mundial, la generación de electricidad y calor es una de las mayores fuentes de CO₂, porque buena parte se produce con carbón y gas. Por eso cambiar la forma de generar electricidad es una de las palancas más rápidas: la tecnología solar y eólica ya existe y es barata. Además, si la electricidad es limpia, electrificar el transporte y la calefacción también reduce emisiones.

## El Acuerdo de París (2015)
Casi todos los países se comprometieron a mantener el calentamiento **muy por debajo de 2 °C** y a esforzarse por limitarlo a **1,5 °C**. Cada país presenta sus metas (llamadas contribuciones determinadas a nivel nacional). Para lograrlo, el mundo tendría que reducir sus emisiones a casi la mitad hacia 2030 y llegar a **cero emisiones netas** a mediados de siglo.

## Mitigación y adaptación
- **Mitigación:** reducir emisiones (renovables, eficiencia, transporte limpio, cuidar bosques).
- **Adaptación:** prepararse para los cambios que ya vienen (agua, agricultura, ciudades, salud).`,
      idea: "El efecto invernadero natural mantiene la Tierra habitable; quemar combustibles fósiles lo intensificó al subir el CO₂ de 280 a más de 420 ppm, y el planeta ya se calentó más de 1 °C. Generar electricidad limpia es una de las formas más rápidas de reducir emisiones.",
      mx: "México es vulnerable al cambio climático: sequías en el norte, huracanes más intensos en ambas costas y olas de calor que disparan el uso de aire acondicionado y el consumo eléctrico. El país ha presentado metas de reducción de emisiones ante la ONU; consulta las metas vigentes en la página de SEMARNAT.",
      sim: "S2", exp: "e-invernadero",
      vida: "Usa la simulación [S2](#/simulacion/S2): pon el CO₂ en 280, 420 y 560 ppm y anota el calentamiento estimado. Luego haz el experimento del frasco.",
      err: ["Pensar que todo efecto invernadero es malo: sin él la Tierra estaría congelada.", "Confundir el cambio climático con el agujero de la capa de ozono: son problemas distintos.", "Creer que un invierno frío demuestra que no hay calentamiento: el clima es el promedio de muchos años."],
      ejer: [["¿Cuánto CO₂ había antes de la industria y cuánto hay hoy?", "Unas 280 ppm antes y más de 420 ppm hoy."], ["¿Qué diferencia hay entre mitigación y adaptación?", "Mitigar es reducir emisiones; adaptarse es prepararse para los efectos que ya ocurren."], ["¿Cuál es la meta más ambiciosa del Acuerdo de París?", "Limitar el calentamiento a 1,5 °C."]],
      quiz: [
        { t: "om", p: "¿Qué hacen los gases de efecto invernadero?", o: ["Absorben calor infrarrojo y devuelven una parte a la superficie", "Bloquean toda la luz del Sol", "Producen ozono", "Enfrían el planeta"], c: 0, e: "Dejan pasar la luz pero atrapan parte del calor que la Tierra emite." },
        { t: "num", p: "Si el CO₂ subió de 280 a 420 ppm, ¿en qué porcentaje aumentó?", r: 50, u: "%", e: "(420 − 280) ÷ 280 × 100 = 50 %." },
        { t: "vf", p: "La temperatura global ya subió más de 1 °C respecto a la era preindustrial.", c: true, e: "Alrededor de 1,2 a 1,3 °C." },
        { t: "om", p: "¿Cuál es la principal causa humana del aumento de CO₂?", o: ["Quemar combustibles fósiles", "Los volcanes", "La respiración humana", "Los paneles solares"], c: 0, e: "El carbón, el petróleo y el gas liberan carbono que estuvo enterrado millones de años." },
        { t: "om", p: "Reducir emisiones con renovables y eficiencia es…", o: ["Mitigación", "Adaptación", "Fotosíntesis", "Geotermia"], c: 0, e: "Mitigar es atacar la causa." }
      ],
      res: ["El efecto invernadero natural mantiene la Tierra a unos 15 °C.", "Quemar combustibles fósiles subió el CO₂ de 280 a más de 420 ppm.", "El planeta ya se calentó más de 1 °C, con efectos visibles.", "La generación de electricidad es una gran fuente de CO₂ y una de las más fáciles de limpiar.", "El Acuerdo de París busca limitar el calentamiento a 1,5–2 °C."],
      fue: ["IPCC, Sexto Informe de Evaluación (2021–2023)", "NOAA, registros de CO₂ de Mauna Loa"]
    },
    {
      id: "1-6", t: "Huella de carbono de la electricidad", d: "g de CO₂ por kWh según la fuente y factor de emisión de México.", min: 35,
      preg: "Dos casas consumen exactamente 300 kWh al bimestre. ¿Pueden tener huellas de carbono muy distintas?",
      obj: ["Calcular las emisiones de CO₂ de un consumo eléctrico con el factor de emisión.", "Comparar las emisiones de ciclo de vida de distintas fuentes."],
      txt: `La **huella de carbono** es la cantidad de gases de efecto invernadero que se emiten por una actividad, expresada en kilogramos o toneladas de **CO₂ equivalente** (CO₂e). Para la electricidad, se calcula multiplicando la energía consumida por el **factor de emisión** de la red.

## El factor de emisión
Es el promedio de CO₂ que se emite por cada kWh generado en una red, según su mezcla de centrales. Una red con mucho carbón tiene un factor alto; una con mucha hidráulica o nuclear, uno bajo.
| Red (valores aproximados) | kg CO₂ por kWh |
|---|---|
| Red con mucho carbón | 0,7 – 0,9 |
| Promedio mundial | ≈ 0,45 |
| México | ≈ 0,44 |
| Red con mucha hidráulica o nuclear | 0,02 – 0,1 |

El factor de México se publica cada año y cambia según cuánta energía renovable entre a la red; usa siempre el más reciente.

## Emisiones por fuente: el ciclo de vida
Las renovables no emiten al producir, pero fabricarlas, transportarlas, instalarlas y desmantelarlas sí. Por eso se comparan las **emisiones de ciclo de vida** (de la mina al reciclaje). Valores medios aproximados de estudios del IPCC y del NREL:
| Fuente | g CO₂e por kWh (ciclo de vida) |
|---|---|
| Carbón | 800 – 1 000 |
| Gas natural (ciclo combinado) | 400 – 500 |
| Solar fotovoltaica | 20 – 50 |
| Hidráulica | 4 – 30 (con mucha variación) |
| Eólica | 10 – 15 |
| Geotérmica | 10 – 40 |
| Nuclear | 10 – 15 |

Un panel solar «paga» la energía que se usó para fabricarlo en 1 a 3 años de operación, y después produce limpio de 20 a 30 años más.

## Respuesta a la pregunta inicial
Sí, dos casas con el mismo consumo pueden tener huellas distintas: si una cubre su consumo con paneles solares en su techo, su huella eléctrica es casi cero; la otra depende de la mezcla de la red.

## Otros gases y el CO₂ equivalente
El metano (CH₄) calienta unas 28 veces más que el CO₂ en un siglo, y se escapa en fugas de gas natural, rellenos sanitarios y ganadería. Para sumarlos, se convierten a CO₂ equivalente. Por eso el biogás que se captura y se quema en un relleno sanitario ayuda doblemente: produce energía y evita que el metano escape.`,
      idea: "Huella de la electricidad = kWh × factor de emisión. En México el factor ronda 0,44 kg CO₂/kWh. Las renovables emiten 10 a 50 g/kWh en su ciclo de vida, contra 400 a 1 000 de los fósiles.",
      mx: "Con un factor de ≈ 0,44 kg/kWh, una casa mexicana que consume 3 000 kWh al año emite unos 1,3 t de CO₂ por su electricidad. El factor oficial se publica cada año: verifica el vigente antes de reportarlo.",
      vig: "el factor de emisión del sistema eléctrico mexicano se actualiza cada año",
      form: [["CO₂ (kg) = energía (kWh) × factor (kg/kWh)", "Emisiones de un consumo eléctrico."], ["t = kg ÷ 1 000", "De kilogramos a toneladas."]],
      ej: { enun: "Una casa consume 450 kWh por bimestre. Con un factor de 0,44 kg CO₂/kWh, ¿cuántas toneladas emite al año?", pasos: ["Consumo anual = 450 × 6 = 2 700 kWh.", "CO₂ = 2 700 × 0,44 = 1 188 kg.", "En toneladas: 1 188 ÷ 1 000 = 1,19 t."], res: "Unas 1,19 toneladas de CO₂ al año, que se evitarían casi por completo con paneles solares." },
      calc: "C4", exp: "e-huella",
      vida: "Calcula tu huella eléctrica con la calculadora [C4](#/calculadora/C4) usando el historial de tu recibo. Luego calcula cuánto bajaría si cambiaras tus focos a LED (ahorro típico de 5 a 10 %).",
      err: ["Decir que los paneles solares «contaminan más de lo que ahorran»: recuperan su energía de fabricación en 1 a 3 años.", "Usar un factor de emisión de otro país o de hace muchos años.", "Olvidar que el metano también es un gas de efecto invernadero muy potente."],
      ejer: [["Una oficina consume 12 000 kWh al año. ¿Cuántas toneladas de CO₂ emite con un factor de 0,44?", "12 000 × 0,44 = 5 280 kg = 5,28 t."], ["¿Por qué la solar tiene emisiones de ciclo de vida aunque no queme nada?", "Porque fabricar, transportar e instalar los paneles usa energía y materiales."], ["¿Cuántas veces más calienta el metano que el CO₂ en 100 años?", "Unas 28 veces."]],
      quiz: [
        { t: "num", p: "¿Cuántos kg de CO₂ emiten 1 000 kWh con un factor de 0,44 kg/kWh?", r: 440, u: "kg", e: "1 000 × 0,44 = 440 kg." },
        { t: "om", p: "¿Qué fuente tiene mayores emisiones de ciclo de vida?", o: ["Carbón", "Eólica", "Solar", "Nuclear"], c: 0, e: "De 800 a 1 000 g CO₂e/kWh." },
        { t: "vf", p: "Un panel solar recupera la energía usada en su fabricación en 1 a 3 años.", c: true, e: "Y después produce de 20 a 30 años más." },
        { t: "om", p: "El factor de emisión depende de…", o: ["La mezcla de centrales de la red", "El color del medidor", "La marca del refrigerador", "La hora del recibo"], c: 0, e: "Más fósiles = factor más alto." },
        { t: "om", p: "Capturar el biogás de un relleno sanitario…", o: ["Produce energía y evita que escape metano", "Aumenta las emisiones", "No sirve", "Solo produce CO₂"], c: 0, e: "Beneficio doble." }
      ],
      res: ["Huella = kWh × factor de emisión.", "El factor de México ronda 0,44 kg CO₂/kWh y cambia cada año.", "Los fósiles emiten 400–1 000 g/kWh en su ciclo de vida; las renovables, 10–50.", "Un panel recupera su energía de fabricación en 1–3 años.", "El metano calienta unas 28 veces más que el CO₂."],
      fue: ["IPCC, AR5 Anexo III (emisiones de ciclo de vida)", "NREL, Life Cycle Assessment Harmonization"]
    },
    {
      id: "1-7", t: "Ventajas y desventajas reales", d: "Intermitencia, uso de suelo, minerales, reciclaje, comunidades.", min: 40, e: true,
      preg: "Si las renovables son tan buenas, ¿por qué no se cambió todo a solar y eólica hace diez años?",
      obj: ["Enumerar las ventajas de las energías renovables con datos.", "Analizar con honestidad sus retos: intermitencia, uso de suelo, minerales, reciclaje e impactos sociales."],
      txt: `Las renovables no son mágicas: tienen ventajas enormes y retos reales. Entender ambos te ayuda a evaluar noticias y proyectos con criterio.

## Las ventajas
1. **Casi no emiten CO₂ ni contaminantes del aire** al generar. El aire más limpio también reduce enfermedades respiratorias.
2. **No se agotan** y no hay que comprar combustible: el Sol y el viento no mandan factura.
3. **Son baratas:** el costo de la solar bajó alrededor de 90 % entre 2010 y 2023, y hoy la solar y la eólica son de las formas más baratas de generar electricidad nueva en gran parte del mundo.
4. **Precio estable:** al no depender de combustibles, no sufren los saltos de precio del gas o del petróleo.
5. **Independencia energética:** un país con mucho sol depende menos de importar gas.
6. **Escalables:** desde un techo hasta un parque de cientos de MW; se instalan en meses.
7. **Empleos locales** en instalación, operación y mantenimiento.
8. **Poco uso de agua:** la solar y la eólica casi no usan agua, mientras que las centrales térmicas necesitan mucha para enfriarse.

## Los retos
1. **Intermitencia:** la solar no produce de noche y la eólica depende del viento. Se resuelve combinando fuentes, con almacenamiento, redes más fuertes y buenas previsiones (módulos 2, 9 y 13).
2. **Uso de suelo:** un parque solar de 100 MW ocupa unas 200 hectáreas. Se puede reducir usando techos, estacionamientos, terrenos degradados o combinándolo con cultivos (agrovoltaica).
3. **Minerales:** paneles, aerogeneradores y baterías usan silicio, cobre, aluminio, litio, cobalto, níquel y tierras raras. Su minería tiene impactos ambientales y sociales que hay que vigilar.
4. **Reciclaje:** en 25–30 años habrá millones de toneladas de paneles y aspas al final de su vida. El reciclaje existe pero debe crecer (lección 13.7).
5. **Red eléctrica:** los mejores lugares de sol o viento a veces están lejos de las ciudades; hacen falta nuevas líneas de transmisión.
6. **Comunidades:** grandes proyectos en territorios indígenas o ejidos necesitan consulta previa, acuerdos justos y beneficios locales; si no, generan conflicto (lección 6.8).
7. **Fauna:** los aerogeneradores pueden afectar aves y murciélagos, y las presas, a los peces y ríos.
8. **Inversión inicial:** aunque no tengan combustible, requieren mucho dinero al inicio.

## Entonces, ¿por qué no se cambió todo antes?
Porque hace diez años la solar costaba varias veces más, las baterías eran caras, las redes no estaban preparadas y las centrales fósiles ya construidas siguen funcionando durante décadas. La transición avanza, pero toma tiempo y requiere planeación.

## La comparación justa
Ninguna fuente es perfecta. La pregunta correcta no es «¿tiene impacto?», sino «¿qué impacto tiene **comparado** con las alternativas?». Con esa comparación, las renovables bien planeadas salen muy por delante de los combustibles fósiles.`,
      idea: "Ventajas: casi sin emisiones, sin combustible, baratas y rápidas de instalar. Retos: intermitencia, uso de suelo, minerales, reciclaje, red y comunidades. Se evalúan comparándolas con las alternativas.",
      mx: "En el Istmo de Tehuantepec, los parques eólicos trajeron inversión y energía limpia, pero también conflictos por la renta de tierras y la falta de consulta a comunidades zapotecas e ikoots. Es un ejemplo de que la tecnología no basta: también importa cómo se hace el proyecto.",
      vida: "Haz una tabla de dos columnas (ventajas y retos) para un parque solar imaginario cerca de tu ciudad. Propón una solución para cada reto.",
      err: ["Decir que las renovables «no tienen ningún impacto».", "Decir que «no sirven porque de noche no hay sol»: se combinan con otras fuentes y almacenamiento.", "Comparar el impacto de una renovable con «nada» en lugar de compararlo con la central fósil que sustituye."],
      ejer: [["Nombra tres ventajas de las renovables.", "Por ejemplo: casi no emiten, no necesitan combustible, son baratas, usan poca agua, crean empleos."], ["¿Cómo se puede reducir el uso de suelo de la energía solar?", "Usando techos, estacionamientos, terrenos degradados o agrovoltaica."], ["¿Por qué las renovables dan precios más estables?", "Porque no dependen de combustibles cuyo precio sube y baja."]],
      quiz: [
        { t: "om", p: "¿Cuánto bajó aproximadamente el costo de la solar entre 2010 y 2023?", o: ["Alrededor de 90 %", "5 %", "Subió", "No cambió"], c: 0, e: "Según IRENA, el costo nivelado de la solar a gran escala cayó cerca de 90 %." },
        { t: "om", p: "¿Cuál es un reto real de la energía solar?", o: ["No produce de noche", "Emite mucho CO₂ al generar", "Necesita gasolina", "Hace mucho ruido"], c: 0, e: "Se resuelve con almacenamiento y otras fuentes." },
        { t: "vf", p: "Las centrales solares fotovoltaicas usan mucha más agua que las térmicas.", c: false, e: "Casi no usan agua; las térmicas la necesitan para enfriarse." },
        { t: "om", p: "La agrovoltaica consiste en…", o: ["Combinar cultivos y paneles en el mismo terreno", "Quemar cultivos para electricidad", "Poner paneles en el mar", "Regar paneles"], c: 0, e: "Reduce el uso de suelo y protege cultivos del sol excesivo." },
        { t: "om", p: "Para evaluar el impacto de una renovable lo correcto es…", o: ["Compararlo con la alternativa que sustituye", "Compararlo con no hacer nada", "Ignorarlo", "Solo ver su precio"], c: 0, e: "Toda generación tiene algún impacto." }
      ],
      res: ["Las renovables casi no emiten, no usan combustible y son baratas.", "Retos: intermitencia, suelo, minerales, reciclaje, red y comunidades.", "La intermitencia se maneja con mezcla de fuentes y almacenamiento.", "Los proyectos necesitan consulta y beneficios para las comunidades.", "Se evalúan comparándolas con las alternativas fósiles."],
      fue: ["IRENA, Costos de generación de energía renovable (informe anual) (informe anual)"]
    },
    {
      id: "1-8", t: "La matriz energética del mundo", d: "Generación por fuente, países líderes, crecimiento solar y eólico (IEA, IRENA, Ember).", min: 35,
      preg: "¿Qué país crees que instala más paneles solares cada año: Alemania, Estados Unidos, China o México?",
      obj: ["Leer la matriz eléctrica mundial por fuente.", "Describir las tendencias recientes: crecimiento de solar y eólica y países líderes."],
      txt: `La **matriz energética** es la proporción de cada fuente en la energía de un país o del mundo. Hay dos matrices que conviene no confundir:
- La **matriz de energía primaria** incluye todo: electricidad, transporte, calor industrial. Ahí los fósiles dominan con más de 75 % a nivel mundial, sobre todo por el petróleo del transporte.
- La **matriz eléctrica** solo considera cómo se genera la electricidad. Es donde las renovables avanzan más rápido.

## La electricidad del mundo (valores aproximados, 2024)
| Fuente | % de la generación |
|---|---|
| Carbón | ≈ 34 |
| Gas natural | ≈ 22 |
| Hidroeléctrica | ≈ 14 |
| Nuclear | ≈ 9 |
| Eólica | ≈ 8 |
| Solar | ≈ 7 |
| Bioenergía, geotermia y otras | ≈ 3 |
| Petróleo | ≈ 3 |

Las renovables (hidro, eólica, solar, bio y geotermia) generan ya cerca de **un tercio** de la electricidad mundial; si se suma la nuclear, las fuentes bajas en carbono superan el 40 %. Las cifras exactas cambian cada año: consulta los informes de Ember, la IEA o IRENA.

## Las tendencias
1. **La solar es la fuente que más crece.** Cada año se instala más capacidad solar que de todas las demás fuentes juntas. Su participación pasó de casi 0 % en 2010 a cerca de 7 % en 2024.
2. **La eólica también crece**, en tierra y en el mar.
3. **El carbón sigue siendo la primera fuente**, sobre todo en Asia, aunque su porcentaje baja lentamente.
4. **La demanda de electricidad crece** por el aire acondicionado, los centros de datos, los autos eléctricos y la industria.

## Los países
- **China** instala más de la mitad de los paneles y aerogeneradores del mundo cada año y fabrica la gran mayoría de los paneles. A la vez, sigue usando mucho carbón.
- **Estados Unidos** y **la Unión Europea** crecen en solar, eólica y baterías.
- **Noruega, Paraguay, Brasil, Costa Rica y Uruguay** generan la mayor parte de su electricidad con renovables, gracias a la hidroeléctrica y, en Uruguay, a la eólica.
- **India** tiene metas muy ambiciosas de solar.

La respuesta a la pregunta inicial: **China**, por mucho.

## Capacidad no es lo mismo que generación
Un país puede tener mucha **capacidad instalada** (MW) solar y que eso represente menos de **generación** (MWh) de lo que parece, porque el sol solo brilla parte del día. Esto se explica con el **factor de planta** (lección 2.6). Por eso hay que leer con cuidado las noticias: «la solar ya es el 20 % de la capacidad» no significa que genere el 20 % de la electricidad.`,
      idea: "En la electricidad mundial, el carbón aún es la primera fuente, pero las renovables ya generan cerca de un tercio y la solar es la que más crece; China domina la instalación y la fabricación.",
      mx: "Comparado con el promedio mundial, México usa mucho más gas natural y mucho menos carbón; su participación renovable en electricidad es menor que la de países como Brasil o Costa Rica. Lo verás con detalle en la lección 1.9.",
      vig: "los porcentajes de la matriz eléctrica cambian cada año",
      sim: "S1",
      vida: "En la simulación [S1](#/simulacion/S1) elige «Mundo» y compara 2010 con 2024. Anota cuánto cambió la solar y cuánto el carbón.",
      err: ["Confundir la matriz eléctrica con la matriz de energía primaria.", "Confundir capacidad instalada (MW) con generación (MWh).", "Pensar que un país que instala mucha solar ya no usa carbón."],
      ejer: [["¿Qué fuente genera más electricidad en el mundo?", "El carbón (≈ 34 %)."], ["¿Qué fuente renovable crece más rápido?", "La solar."], ["¿Por qué la matriz de energía primaria tiene más fósiles que la eléctrica?", "Porque incluye el transporte, que depende sobre todo del petróleo."]],
      quiz: [
        { t: "om", p: "¿Qué país instala más energía solar cada año?", o: ["China", "México", "Noruega", "Uruguay"], c: 0, e: "Instala más de la mitad del total mundial." },
        { t: "om", p: "Aproximadamente, ¿qué parte de la electricidad mundial viene de renovables?", o: ["Un tercio", "Una centésima", "Toda", "Ninguna"], c: 0, e: "Cerca de 30–33 % en 2024." },
        { t: "vf", p: "La capacidad instalada en MW es lo mismo que la energía generada en MWh.", c: false, e: "Dependen del factor de planta." },
        { t: "om", p: "¿Qué país genera casi toda su electricidad con hidroeléctricas?", o: ["Paraguay", "Arabia Saudita", "Polonia", "Kuwait"], c: 0, e: "Gracias a la presa de Itaipú, entre otras." },
        { t: "om", p: "La matriz de energía primaria mundial depende sobre todo de…", o: ["Combustibles fósiles", "Solar", "Eólica", "Geotermia"], c: 0, e: "Más de 75 %." }
      ],
      res: ["Hay matriz de energía primaria (todo) y matriz eléctrica.", "El carbón sigue siendo la primera fuente de electricidad mundial.", "Las renovables generan cerca de un tercio y la solar es la que más crece.", "China domina la instalación y fabricación de renovables.", "Capacidad instalada no es igual a generación."],
      fue: ["Ember, Global Electricity Review (anual)", "IEA, Electricity (anual)", "IRENA, Renewable Capacity Statistics"]
    },
    {
      id: "1-9", t: "La matriz energética de México", d: "Generación por fuente, papel de CFE y privados, PRODESEN, metas de energía limpia (con fecha).", min: 45, e: true,
      preg: "México tiene uno de los mejores soles del mundo. ¿Qué porcentaje de su electricidad crees que viene de la energía solar?",
      obj: ["Describir la generación eléctrica de México por fuente y su evolución reciente.", "Explicar quién genera, quién opera la red y dónde consultar los datos y metas oficiales."],
      txt: `## Cómo se genera la electricidad en México (valores aproximados, 2024)
| Fuente | % de la generación |
|---|---|
| Gas natural (ciclo combinado y otras) | ≈ 60 |
| Combustóleo, diésel y otras fósiles | ≈ 9 |
| Hidroeléctrica | ≈ 6 – 7 |
| Solar | ≈ 6 |
| Eólica | ≈ 5 – 6 |
| Carbón | ≈ 4 |
| Nuclear | ≈ 3,5 |
| Geotermia, bioenergía, cogeneración eficiente y otras | ≈ 5 |

Las cifras exactas varían cada año (por ejemplo, la hidroeléctrica baja mucho en años de sequía). Consulta los datos actuales en SENER (PRODESEN) y CENACE. Con estos valores, las **renovables** suman cerca de **20 %** y las **limpias** (renovables + nuclear + cogeneración eficiente) alrededor de **25 %**.

## Cómo llegamos aquí
- **Siglo XX:** CFE construyó grandes presas (Chiapas, Nayarit, Sinaloa), centrales de combustóleo y carbón, y la nucleoeléctrica Laguna Verde.
- **2000–2015:** el gas natural barato de Estados Unidos, traído por gasoductos, reemplazó al combustóleo en centrales de ciclo combinado.
- **2016–2019:** las **subastas de largo plazo** atrajeron inversión privada con precios récord para solar y eólica; se construyeron parques como Villanueva (Coahuila).
- **Desde 2019:** cambios de política dieron más peso a CFE y frenaron nuevos permisos privados; la generación distribuida (paneles en techos) siguió creciendo.
- **2025:** nueva **Ley del Sector Eléctrico**, creación de la **Comisión Nacional de Energía (CNE)** y planes de expansión con proyectos de CFE y esquemas mixtos con privados.

## Quién hace qué
- **CFE** genera una gran parte de la electricidad, es dueña de la transmisión y la distribución y suministra a casi todas las casas.
- **Generadores privados** producen otra parte importante, sobre todo ciclos combinados, solar y eólica.
- **CENACE** opera la red: decide en cada momento qué centrales generan.
- **SENER** planea el sistema (el **PRODESEN** es el programa de desarrollo del sistema eléctrico).
- **CNE** regula.

## La generación distribuida
Además de las grandes centrales, cientos de miles de casas y negocios tienen paneles en sus techos. Esta **generación distribuida** ya supera varios gigawatts de capacidad y crece cada año. No siempre aparece completa en las estadísticas de generación, porque buena parte se consume en el mismo lugar.

## Las metas
México tiene metas legales y compromisos internacionales de energía limpia; por ejemplo, la Ley de Transición Energética estableció metas de participación de energías limpias (35 % para 2024), que no se alcanzaron. Las metas vigentes se actualizan en los programas de SENER: consúltalas antes de citarlas.

## La respuesta a la pregunta
Solo alrededor de 6 % viene de la solar, aunque el país tiene un recurso solar excepcional. Ese hueco entre potencial y realidad es una oportunidad enorme.`,
      idea: "México genera cerca de 60 % de su electricidad con gas natural; las renovables suman alrededor de 20 % y las limpias cerca de 25 %. Las cifras y metas cambian: verifica en SENER, CENACE y la CNE.",
      mx: "Estados con más solar: Coahuila, Sonora, Chihuahua, Aguascalientes, Guanajuato y Jalisco. Más eólica: Oaxaca, Tamaulipas, Nuevo León y Coahuila. Más hidroeléctrica: Chiapas y Nayarit. Más geotermia: Baja California y Michoacán.",
      vig: "porcentajes, leyes, metas y planes de expansión cambian; consulta PRODESEN y CENACE",
      sim: "S1",
      vida: "En la simulación [S1](#/simulacion/S1) compara México en 2010 y 2024. Luego busca el PRODESEN más reciente en la página de SENER y anota el porcentaje de energía limpia del último año y la fecha del documento.",
      err: ["Decir que México «ya es renovable» por tener grandes parques solares: siguen siendo una parte pequeña.", "Confundir el porcentaje de capacidad instalada con el de generación.", "Citar metas o porcentajes sin decir de qué año son."],
      ejer: [["¿Cuál es la principal fuente de electricidad de México?", "El gas natural (≈ 60 %)."], ["¿Qué hace el CENACE?", "Opera la red: decide qué centrales generan en cada momento."], ["¿Qué es la generación distribuida?", "La electricidad producida en techos de casas y negocios, cerca de donde se consume."]],
      quiz: [
        { t: "om", p: "¿Qué porcentaje aproximado de la electricidad de México viene del gas natural?", o: ["Alrededor de 60 %", "5 %", "100 %", "20 %"], c: 0, e: "Sobre todo en centrales de ciclo combinado." },
        { t: "om", p: "¿Quién opera la red eléctrica nacional?", o: ["CENACE", "SAT", "CONUEE", "Pemex"], c: 0, e: "El Centro Nacional de Control de Energía." },
        { t: "vf", p: "Las subastas de largo plazo de 2016 a 2018 atrajeron muchos proyectos solares y eólicos.", c: true, e: "Con precios entre los más bajos del mundo en su momento." },
        { t: "om", p: "¿Qué documento de SENER contiene la planeación del sistema eléctrico?", o: ["El PRODESEN", "El CFDI", "La NOM-001", "El recibo"], c: 0, e: "Programa de Desarrollo del Sistema Eléctrico Nacional." },
        { t: "om", p: "¿Qué estado concentra la energía eólica del Istmo?", o: ["Oaxaca", "Yucatán", "Sonora", "Zacatecas"], c: 0, e: "El Istmo de Tehuantepec está en Oaxaca." }
      ],
      res: ["México genera cerca de 60 % de su electricidad con gas natural.", "Las renovables suman alrededor de 20 % y las limpias cerca de 25 %.", "CFE, privados, CENACE, SENER y CNE tienen papeles distintos.", "La generación distribuida en techos crece cada año.", "Las cifras y metas cambian: consulta PRODESEN, CENACE y la CNE con fecha."],
      fue: ["SENER, PRODESEN (edición más reciente)", "CENACE, reportes de generación"]
    },
    {
      id: "1-10", t: "Mitos y verdades", d: "«Los paneles no sirven nublado», «contaminan más de lo que ahorran», etc.", min: 30,
      preg: "¿Has escuchado alguna frase sobre los paneles solares que te parezca dudosa? ¿Cómo sabrías si es verdad?",
      obj: ["Analizar con datos los mitos más comunes sobre las energías renovables.", "Aplicar un método sencillo para evaluar afirmaciones sobre energía."],
      txt: `Sobre las renovables circulan muchas frases que mezclan verdades, exageraciones y errores. Aquí revisamos las más comunes con lo que sabemos.

## Mito 1: «Los paneles no funcionan nublado»
**Falso a medias.** Con nubes ligeras producen de 50 a 80 %; con nubes muy densas, de 10 a 30 %. No producen nada de noche. Los cálculos de producción anual ya incluyen los días nublados porque usan promedios de irradiación (lección 3.4). Alemania, mucho más nublada que México, es uno de los países con más paneles del mundo.

## Mito 2: «Contaminan más de lo que ahorran»
**Falso.** Un panel recupera la energía usada en su fabricación en 1 a 3 años y produce de 25 a 30 años. Sus emisiones de ciclo de vida son de 20 a 50 g de CO₂ por kWh, contra más de 400 del gas y 800 del carbón (lección 1.6).

## Mito 3: «Con paneles ya no pagas luz nunca»
**Exagerado.** Con un sistema bien dimensionado y medición neta, puedes pagar solo el mínimo y el IVA, pero siempre hay cargos y la producción varía. Además, si tu consumo aumenta, el recibo sube. Desconfía de quien promete «cero para siempre» (página [Antes de contratar](#/antes-de-contratar)).

## Mito 4: «Si se va la luz, los paneles me dan electricidad»
**Falso en la mayoría de los casos.** Un sistema interconectado sin baterías se apaga en un apagón por seguridad, para no electrocutar a los trabajadores que reparan la red. Para tener respaldo se necesita un sistema híbrido con baterías (lección 4.6).

## Mito 5: «Las renovables no pueden sostener una red»
**Falso, pero requiere planeación.** Varios países y regiones ya generan más de la mitad de su electricidad con renovables combinando fuentes, interconexiones, hidroeléctricas, baterías y gestión de la demanda.

## Mito 6: «Los paneles se calientan, así que mientras más calor, más producen»
**Falso.** Producen con la **luz**, no con el calor. El calor reduce su eficiencia: un panel a 65 °C produce cerca de 10 % menos que a 25 °C (lección 3.9).

## Mito 7: «Los aerogeneradores matan a todas las aves»
**Exagerado.** Sí causan mortalidad, que se reduce eligiendo bien la ubicación y deteniendo las turbinas en épocas de migración. Por comparación, edificios con vidrio, gatos domésticos y el cambio climático causan muchísimas más muertes de aves.

## Mito 8: «Las renovables son caras»
**Ya no.** La solar y la eólica a gran escala son de las fuentes más baratas para construir hoy. Lo que sí es caro es la inversión inicial de un sistema pequeño, aunque se recupera con el ahorro.

## Un método para evaluar cualquier frase
1. ¿Quién lo dice y qué interés tiene?
2. ¿Da números y fuentes con fecha?
3. ¿Compara con la alternativa?
4. ¿Coincide con fuentes oficiales o científicas?`,
      idea: "Muchas frases sobre renovables mezclan verdad y exageración: los paneles sí producen nublado (menos), no contaminan más de lo que ahorran, no dan luz en un apagón sin baterías y producen menos con calor. Evalúa con datos, fuentes y fechas.",
      mx: "En redes sociales circulan anuncios de «paneles gratis del gobierno» o «programa CFE de paneles». Antes de dar datos personales, verifica directamente en los canales oficiales de CFE y del gobierno.",
      vida: "Busca un anuncio o publicación sobre paneles solares y evalúalo con el método de cuatro preguntas. Escribe qué afirmaciones son verdaderas, cuáles exageradas y cuáles falsas.",
      err: ["Creer cualquier dato sin fuente ni fecha.", "Descartar las renovables por un solo problema sin compararlas con las alternativas.", "Pensar que el calor mejora la producción de los paneles."],
      ejer: [["¿Cuánto produce un panel con nubes muy densas?", "De 10 a 30 % de lo normal."], ["¿Por qué un sistema interconectado se apaga en un apagón?", "Por seguridad: para no energizar la red mientras la reparan."], ["¿Los paneles producen más con calor o con luz?", "Con luz; el calor reduce su eficiencia."]],
      quiz: [
        { t: "vf", p: "Un panel solar produce algo de electricidad en un día nublado.", c: true, e: "Aprovecha la luz difusa, aunque produce menos." },
        { t: "vf", p: "Un sistema interconectado sin baterías te da luz durante un apagón.", c: false, e: "Se apaga por seguridad." },
        { t: "om", p: "A 65 °C un panel produce, respecto a 25 °C…", o: ["Cerca de 10 % menos", "El doble", "Lo mismo", "Nada"], c: 0, e: "Por el coeficiente de temperatura, alrededor de −0,3 %/°C." },
        { t: "om", p: "La frase «con paneles nunca vuelves a pagar luz» es…", o: ["Una exageración", "Siempre cierta", "Una ley de CFE", "Un dato oficial"], c: 0, e: "Siempre hay cargos mínimos y la producción varía." },
        { t: "om", p: "¿Cuál es una buena pregunta para evaluar una afirmación?", o: ["¿Da números y fuentes con fecha?", "¿Tiene muchos «me gusta»?", "¿Está en mayúsculas?", "¿Es corta?"], c: 0, e: "Los datos verificables son la clave." }
      ],
      res: ["Los paneles producen nublado, aunque menos, y nada de noche.", "No contaminan más de lo que ahorran: recuperan su energía en 1–3 años.", "Sin baterías no dan luz en un apagón.", "El calor reduce su eficiencia.", "Evalúa cada afirmación con fuente, fecha, números y comparación."]
    }
  ]
});
