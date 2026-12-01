// M26. Satélites, 6G y el internet de mañana
registrarModulo({
  id: "m26", n: 26, nivel: 8, titulo: "Satélites, 6G y el internet de mañana", quizMin: 25, quizN: 15,
  objetivo: "Explicar el internet por satélite, las tendencias que vienen (6G, computación en el borde, cuántica) y los debates sobre un internet abierto y sostenible.",
  clave: "satelite geoestacionario geo orbita baja leo constelacion latencia basura espacial satelite al celular redes comunitarias 6g terahercios computacion en el borde edge cuantica criptografia poscuantica neutralidad de la red censura apagon fragmentacion huella de carbono basura electronica",
  actividades: ["**Ensayo corto «El internet en 2040»** (una página): describe un día de tu vida usando al menos tres tecnologías de este módulo y menciona un riesgo de cada una.", "Calcula con [H13](#/herramienta/H13) tu huella de carbono digital aproximada de una semana y propón dos cambios.", "Compara en S30 la latencia de un satélite geoestacionario y de uno en órbita baja, y comprueba el resultado con [H5](#/herramienta/H5)."],
  sims: ["S30"], herr: ["H5", "H13"], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "num", p: "Un satélite geoestacionario está a unos 36 000 km. Si la señal viaja a 300 000 km/s, ¿cuántos milisegundos tarda solo en subir (una vez)?", r: 120, tol: 0.05, e: "36 000 ÷ 300 000 = 0,12 s = 120 ms. Ida y vuelta pasando por el satélite son 4 tramos: ~480 ms.", lec: "26-1" },
    { t: "om", p: "¿Por qué una constelación en órbita baja necesita miles de satélites?", o: ["Porque cada satélite cubre una zona pequeña y se mueve rápido", "Porque son más baratos que uno solo siempre", "Para que se vean de noche", "No los necesita"], c: 0, e: "Siempre debe haber uno sobre ti.", lec: "26-2" },
    { t: "vf", p: "La neutralidad de la red es el principio de que los proveedores traten igual todo el tráfico, sin favorecer ni bloquear servicios.", c: true, e: "Lección 26.7.", lec: "26-7" },
    { t: "om", p: "¿Qué es la criptografía poscuántica?", o: ["Algoritmos de cifrado diseñados para resistir computadoras cuánticas", "Un virus cuántico", "Cifrado César mejorado", "Un tipo de cable"], c: 0, e: "Ya se están adoptando estándares.", lec: "26-6" },
    { t: "ord", p: "Ordena por altura de su órbita, de la más baja a la más alta.", o: ["Estación Espacial Internacional (~400 km)", "Constelaciones de internet en órbita baja (~550 km)", "Satélites de navegación GPS (~20 000 km)", "Satélites geoestacionarios (~36 000 km)"], e: "LEO, MEO y GEO.", lec: "26-2" }
  ],
  lecciones: [
    {
      id: "26-1", e: true, t: "Internet por satélite geoestacionario", d: "36 000 km de altura, latencia alta y antenas parabólicas.", min: 35,
      preg: "Un satélite que siempre está en el mismo punto del cielo parece perfecto para dar internet. ¿Por qué entonces las videollamadas por satélite se sentían tan lentas?",
      obj: ["Explicar qué es una órbita geoestacionaria.", "Calcular la latencia mínima de un enlace por satélite GEO.", "Describir usos y límites del internet satelital tradicional."],
      txt: `Un satélite **geoestacionario** (GEO) gira a unos **35 786 km** sobre el ecuador, exactamente a la misma velocidad que gira la Tierra. Desde el suelo parece **quieto** en el cielo. La idea la popularizó el escritor de ciencia ficción **Arthur C. Clarke** en 1945.

## Ventajas
- **Antena fija:** una parabólica apuntada una sola vez.
- **Gran cobertura:** tres satélites bien ubicados cubren casi toda la Tierra (salvo los polos).
- Por eso se usan para **televisión satelital**, comunicaciones de barcos y aviones, y para llevar internet a lugares remotos.

## El problema: la distancia
La señal viaja a la velocidad de la luz (unos 300 000 km/s), pero la distancia es enorme:
\`\`\`
Tu antena → satélite → estación en tierra (y la respuesta de regreso)
4 tramos × ~36 000 km = ~144 000 km  →  144 000 ÷ 300 000 = 0,48 s
\`\`\`
Solo por física, el **ping** mínimo es de casi **medio segundo**; en la práctica, **600 ms o más**. Con fibra, la misma consulta a un servidor del país puede tardar 20 ms (lección 3.6).

| Uso | ¿Funciona bien por satélite GEO? |
|---|---|
| Ver video (con búfer) | sí |
| Navegar y correo | sí, un poco lento al abrir páginas |
| Videollamadas | con retraso molesto |
| Juegos en línea | no |

Además, el ancho de banda de un satélite se **reparte** entre muchas personas en su zona, el servicio solía ser caro con límites de datos, y la **lluvia intensa** puede debilitar la señal.

## Cómo es la instalación
- **Antena parabólica** con un emisor-receptor, apuntada con precisión al satélite.
- **Módem satelital** en la casa.
- En la Tierra, **estaciones** con antenas grandes conectan el satélite con la fibra del internet.

## Hoy
Los satélites GEO modernos (de **alto rendimiento**) usan haces de señal más pequeños para reutilizar frecuencias y dan más velocidad. Pero la latencia no se puede reducir: es la distancia. Esa es la gran razón de las **constelaciones en órbita baja** (siguiente lección).`,
      ej: { tit: "Calcula la latencia con H5", txt: `En [H5](#/herramienta/H5) elige «satélite geoestacionario»:
- Distancia por tramo: ~35 786 km (más si no estás bajo el satélite).
- Tramos en una consulta de ida y vuelta: 4.
- Tiempo mínimo: ≈ 0,48 s solo de propagación.
Compara con un servidor a 1 000 km por fibra: ≈ 10 ms de ida y vuelta. ¡Casi 50 veces menos!` },
      sim: "S30", herr: "H5",
      vida: "Si alguna vez viste una entrevista por satélite en la televisión, fíjate en la pausa antes de que la persona responda: es la latencia del satélite.",
      err: ["Creer que el satélite es lento porque la señal viaja despacio (viaja a la velocidad de la luz; el problema es la distancia).", "Pensar que más ancho de banda elimina la latencia.", "Creer que el internet satelital solo existe en el espacio sin estaciones en tierra."],
      ejer: [["¿A qué altura está un satélite geoestacionario?", "A unos 35 786 km sobre el ecuador."], ["¿Por qué la latencia mínima es de casi medio segundo?", "Porque la señal recorre unos 144 000 km (4 tramos) a la velocidad de la luz."], ["¿Para qué uso funciona bien y para cuál no?", "Bien para video con búfer y navegar; mal para juegos en línea y videollamadas fluidas."]],
      quiz: [
        { t: "om", p: "¿Por qué un satélite geoestacionario parece quieto en el cielo?", o: ["Gira a la misma velocidad que la Tierra", "Está detenido", "Está muy cerca", "Usa motores todo el tiempo"], c: 0, e: "Una vuelta por día." },
        { t: "num", p: "¿Cuántos ms tarda la luz en recorrer 144 000 km a 300 000 km/s?", r: 480, tol: 0.03, e: "0,48 s = 480 ms." },
        { t: "vf", p: "La latencia alta del satélite GEO se debe a la gran distancia.", c: true, e: "No a la velocidad de la señal." },
        { t: "om", p: "¿Qué uso funciona peor por satélite geoestacionario?", o: ["Juegos en línea", "Ver una película", "Leer correo", "Descargar una actualización"], c: 0, e: "Necesitan baja latencia." },
        { t: "om", p: "¿Quién popularizó la idea del satélite geoestacionario en 1945?", o: ["Arthur C. Clarke", "Tim Berners-Lee", "Hedy Lamarr", "Vint Cerf"], c: 0, e: "Escritor de ciencia ficción." }
      ],
      res: ["Los satélites GEO están a ~36 000 km y parecen quietos.", "Una antena fija y gran cobertura: ideales para TV y zonas remotas.", "Latencia mínima ~0,5 s por la distancia.", "Buenos para video, malos para juegos y videollamadas.", "La latencia impulsó las constelaciones en órbita baja."]
    },
    {
      id: "26-2", e: true, t: "Constelaciones en órbita baja", d: "Miles de satélites a unos 550 km; latencia, cobertura y basura espacial.", min: 35,
      preg: "En vez de un satélite enorme muy lejos, ¿y si pusiéramos miles de satélites pequeños muy cerca?",
      obj: ["Explicar cómo funciona una constelación en órbita baja (LEO).", "Comparar LEO con GEO en latencia, cobertura y costo.", "Analizar los problemas de basura espacial y astronomía."],
      txt: `Las **constelaciones en órbita baja** (LEO, *low Earth orbit*) usan **miles** de satélites pequeños a unos **500–1 200 km** de altura. La más conocida, Starlink, tenía en 2025 **más de 7 000 satélites** en órbita {dato}; otras empresas y países lanzan las suyas.

## Por qué la latencia baja
A 550 km, la señal recorre muy poco: la latencia ronda **25–60 ms**, parecida a la de una conexión terrestre. Sirve para videollamadas y juegos.

## Por qué hacen falta tantos
- Un satélite bajo **no está quieto**: da una vuelta a la Tierra en unos **95 minutos**. Pasa sobre ti en pocos minutos.
- Cada uno **cubre una zona pequeña**.
- Para que siempre haya alguno sobre ti, se necesitan **cientos o miles** repartidos en varios planos orbitales.
- La conexión **salta** de un satélite a otro (como el traspaso entre antenas celulares, lección 9.1).

## La antena
No puede ser una parabólica fija: el satélite se mueve. Se usa una **antena de fase** plana que **dirige el haz electrónicamente** sin moverse, siguiendo a cada satélite que pasa.

## Enlaces láser
Los satélites nuevos se comunican **entre sí con láser** en el espacio, formando una red que puede llevar datos sobre el océano sin pasar por estaciones en tierra; en el vacío, la luz va más rápido que en la fibra.

## Comparación
| | GEO | LEO |
|---|---|---|
| Altura | ~36 000 km | ~550 km |
| Latencia | ~600 ms | ~25–60 ms |
| Satélites para cubrir la Tierra | 3 | miles |
| Vida útil | ~15 años | ~5 años (luego se desorbitan) |
| Antena | parabólica fija | de fase, plana |
| Uso | TV, zonas remotas | internet rural, barcos, aviones, emergencias |

## Problemas y debates
- **Basura espacial:** miles de satélites aumentan el riesgo de choques; un choque genera fragmentos que causan más choques. Los LEO bajos se desintegran al reentrar en la atmósfera en pocos años si fallan, pero el tráfico orbital preocupa.
- **Astronomía:** los satélites reflejan la luz del Sol y dejan rayas en las fotos de telescopios; las empresas trabajan en hacerlos más oscuros.
- **Costo y capacidad:** en ciudades con muchos usuarios, la capacidad se satura; es más útil donde no hay fibra.
- **Soberanía:** pocas empresas controlan infraestructura que usan gobiernos y servicios de emergencia.
- **Reentradas:** el efecto en la atmósfera de miles de satélites quemándose se está estudiando.`,
      ej: { tit: "Un barco a mitad del océano", txt: `- **Antes (GEO):** 2 Mbps compartidos, ping de 700 ms, caro por MB. Correo sí; videollamadas, casi imposibles.
- **Con LEO:** decenas o cientos de Mbps y ping de ~50 ms. La tripulación hace videollamadas con su familia.
(Valores aproximados.)` },
      sim: "S30", herr: "H5",
      vida: "En una noche despejada, busca en una app de astronomía cuándo pasa un «tren» de satélites recién lanzados: se ven como una fila de puntos de luz.",
      err: ["Creer que los satélites LEO están quietos como los GEO.", "Pensar que el internet satelital reemplaza a la fibra en las ciudades.", "Ignorar el problema de la basura espacial."],
      ejer: [["¿Por qué un satélite LEO tiene menos latencia que uno GEO?", "Porque está unas 65 veces más cerca de la Tierra."], ["¿Por qué se necesitan miles de satélites LEO?", "Porque cada uno cubre una zona pequeña y se mueve rápido; siempre debe haber uno sobre ti."], ["Menciona dos problemas de las constelaciones LEO.", "Basura espacial, rayas en fotos astronómicas, saturación en ciudades, concentración en pocas empresas."]],
      quiz: [
        { t: "om", p: "¿A qué altura aproximada orbitan las constelaciones de internet LEO?", o: ["~550 km", "~36 000 km", "~20 km", "~384 000 km"], c: 0, e: "Órbita baja." },
        { t: "om", p: "¿Qué latencia típica ofrece una constelación LEO?", o: ["~25–60 ms", "~600 ms", "~5 segundos", "~0 ms"], c: 0, e: "Parecida a una conexión terrestre." },
        { t: "vf", p: "Un satélite LEO da una vuelta a la Tierra en unos 95 minutos.", c: true, e: "Por eso se mueve rápido en el cielo." },
        { t: "om", p: "¿Qué tipo de antena usan los usuarios de LEO?", o: ["Antena de fase que dirige el haz electrónicamente", "Parabólica fija", "Antena de radio AM", "No usan antena"], c: 0, e: "Sigue a cada satélite." },
        { t: "vf", p: "Las constelaciones LEO no generan preocupación por la basura espacial.", c: false, e: "El tráfico orbital es un debate importante." }
      ],
      res: ["LEO: miles de satélites a ~550 km.", "Latencia de ~25–60 ms: sirve para videollamadas y juegos.", "Se mueven rápido: hace falta una constelación y antenas de fase.", "Se comunican entre sí con láser.", "Debates: basura espacial, astronomía, capacidad y soberanía."]
    },
    {
      id: "26-3", t: "Conectar lugares remotos", d: "Satélite directo al celular, globos, drones y redes comunitarias.", min: 30,
      preg: "Casi un tercio de la humanidad no usa internet. ¿Qué haría falta para conectar una comunidad en la sierra o una isla?",
      obj: ["Describir tecnologías para conectar zonas remotas.", "Explicar qué son las redes comunitarias.", "Relacionar la conectividad con la brecha digital."],
      txt: `Según la UIT, en 2024 alrededor de **2 600 millones de personas** seguían sin usar internet, la mayoría en zonas rurales y países de ingresos bajos {dato} (UIT, 2024). El problema no es solo técnico: también es de **costo**, **energía** y **habilidades** (lección 1.7).

## Por qué es difícil
- Llevar **fibra** a pueblos lejanos cuesta mucho y hay pocos clientes para pagarla.
- Las **antenas celulares** necesitan energía, una conexión de respaldo (*backhaul*) y mantenimiento.
- Montañas, selvas e islas complican todo.

## Tecnologías
| Tecnología | Cómo funciona |
|---|---|
| **Satélite LEO y GEO** | antena en el pueblo o la escuela, conectada a un punto de wifi (lecciones 26.1–26.2) |
| **Satélite directo al celular** | satélites con antenas enormes que hablan con teléfonos normales; primero para mensajes de emergencia y textos, luego datos básicos {dato} |
| **Radioenlaces** | antenas de microondas que saltan de cerro en cerro por decenas de kilómetros |
| **Antenas celulares pequeñas** con paneles solares | para comunidades de pocos cientos de personas |
| **Plataformas a gran altura** | globos o drones solares en la estratosfera (proyectos experimentales; varios se cancelaron) |
| **Espectro de TV sin usar** | frecuencias libres de televisión con gran alcance |
| **Cables submarinos** hacia islas (lección 7.3) | la opción de más capacidad |

## Redes comunitarias
Una **red comunitaria** es construida, operada y **administrada por la propia comunidad**, a veces con apoyo de organizaciones y universidades.
- En México, por ejemplo, comunidades indígenas de Oaxaca han operado su **propia red celular** con licencias especiales para uso social, a precios muy bajos.
- En distintos países de Latinoamérica, África y Europa hay redes wifi comunitarias que comparten una conexión satelital o de fibra entre muchas casas.
- Ventajas: precios bajos, decisiones locales, empleo local y contenidos en lenguas propias.

## No basta con la señal
- **Dispositivos** asequibles.
- **Energía** eléctrica.
- **Habilidades digitales** y contenidos útiles en el idioma local.
- **Precio**: la meta internacional es que 1 GB de datos móviles cueste menos del 2 % del ingreso mensual promedio.

## Conectividad para emergencias
Tras huracanes y sismos, las antenas pueden caerse. Equipos portátiles satelitales y celulares en camiones o drones restablecen las comunicaciones para rescates.`,
      ej: { tit: "Una escuela en la sierra", txt: `1. Una antena satelital en el techo (LEO) con un panel solar y batería.
2. Un router con wifi para la escuela y la plaza.
3. Un comité de la comunidad decide horarios, reglas y cuota.
4. Docentes reciben capacitación; se descargan contenidos educativos para usarlos sin conexión.
**Resultado:** tareas, telemedicina básica y trámites sin viajar horas a la ciudad.` },
      sim: "S30",
      vida: "Investiga si en tu estado o país existen programas de conectividad rural o redes comunitarias. ¿Qué tecnología usan?",
      err: ["Creer que conectar es solo poner una antena.", "Pensar que la brecha digital ya está resuelta.", "Olvidar el costo, la energía y las habilidades."],
      ejer: [["¿Qué es una red comunitaria?", "Una red construida y administrada por la propia comunidad."], ["Menciona tres tecnologías para conectar zonas remotas.", "Satélite, satélite directo al celular, radioenlaces, antenas solares pequeñas, espectro de TV libre, cables a islas."], ["Además de la señal, ¿qué hace falta para cerrar la brecha?", "Dispositivos, energía, habilidades digitales, contenidos útiles y precios asequibles."]],
      quiz: [
        { t: "om", p: "¿Aproximadamente cuántas personas no usaban internet en 2024 según la UIT?", o: ["~2 600 millones", "~10 millones", "Nadie", "~7 000 millones"], c: 0, e: "Dato que cambia." },
        { t: "om", p: "¿Qué es un radioenlace?", o: ["Antenas de microondas que se conectan a distancia, por ejemplo de cerro en cerro", "Un cable submarino", "Un virus", "Una app de radio"], c: 0, e: "Útil en zonas montañosas." },
        { t: "vf", p: "Una red comunitaria es administrada por la propia comunidad.", c: true, e: "Con decisiones locales." },
        { t: "vf", p: "Para cerrar la brecha digital basta con instalar antenas.", c: false, e: "También costo, energía y habilidades." },
        { t: "om", p: "¿Qué ofrece primero el satélite directo al celular?", o: ["Mensajes de texto y de emergencia", "Video 8K", "Juegos en línea", "Nada"], c: 0, e: "Luego datos básicos." }
      ],
      res: ["Miles de millones de personas aún no usan internet.", "Conectar zonas remotas es caro y difícil.", "Tecnologías: satélites, radioenlaces, antenas solares, satélite al celular.", "Las redes comunitarias son administradas por la comunidad.", "Además de señal: dispositivos, energía, habilidades y precio."]
    },
    {
      id: "26-4", e: true, t: "6G: qué se espera", d: "Hacia 2030: terahercios, IA en la red y sensores.", min: 35,
      preg: "Apenas te acostumbraste al 5G y ya se habla de 6G. ¿Qué cambiaría realmente?",
      obj: ["Describir las metas y el calendario del 6G.", "Explicar las tecnologías que se investigan.", "Distinguir expectativas fundadas de exageraciones."],
      txt: `Cada generación celular llega aproximadamente **cada 10 años** (lección 9.2): 4G en ~2010, 5G en ~2020. El **6G** se espera hacia **2030**. Hoy está en **investigación y estandarización**: la UIT definió en 2023 su marco («IMT-2030») y los organismos de estándares trabajan en las especificaciones {dato}.

!> Todo lo que sigue son **metas e investigación**, no promesas. Las cifras y fechas pueden cambiar.

## Metas que se mencionan
| | 5G | 6G (metas) |
|---|---|---|
| Velocidad máxima | ~10–20 Gbps | ~100 Gbps a 1 Tbps |
| Latencia | ~1–10 ms | menos de 1 ms |
| Aparatos por km² | ~1 millón | ~10 millones |
| Cobertura | terrestre | terrestre + satélites integrados |

## Tecnologías que se investigan
- **Bandas más altas:** de **sub-terahercios** (100–300 GHz). Muchísimo ancho de banda, pero alcance de metros y muy sensibles a obstáculos (lección 9.5).
- **IA en la red:** que la red se configure, repare y optimice sola.
- **Redes que «sienten»:** usar las mismas señales de radio para **detectar** movimiento, objetos o personas (como un radar), por ejemplo para autos o la casa.
- **Integración con satélites** (lección 26.2): un solo sistema con cobertura en todo el planeta.
- **Superficies inteligentes:** paredes o paneles que reflejan y dirigen las señales.
- **Eficiencia energética** como objetivo central.

## Usos imaginados
- Gemelos digitales de ciudades y fábricas en tiempo real (lección 24.4).
- Realidad extendida (holografías, telepresencia) sin cables.
- Cirugía y control remoto de máquinas con retrasos mínimos.
- Cobertura en zonas rurales, mares y aviones.

## Una mirada crítica
- Algunas promesas del 5G (cirugías remotas masivas, autos totalmente conectados) aún no se cumplen a gran escala: la tecnología avanza, pero la **adopción** es más lenta que los anuncios.
- Más antenas y aparatos implican más **energía**, más **basura electrónica** y nuevas preguntas de **privacidad** (una red que «siente»).
- Sobre la salud: como el 5G, usa radiación **no ionizante**; los organismos internacionales siguen revisando la evidencia (lección 9.7).`,
      ej: { tit: "Separar promesa de realidad", txt: `| Afirmación | Evaluación |
|---|---|
| «Con 6G descargarás una película en milisegundos» | posible en condiciones de laboratorio, a metros de la antena; no será la experiencia normal |
| «6G llegará hacia 2030» | meta de la industria y la UIT; fechas reales por país pueden variar |
| «6G reemplazará el wifi y la fibra» | improbable: convivirán; la fibra seguirá llevando el tráfico |
| «La red podrá detectar movimiento» | se investiga; plantea preguntas de privacidad |` },
      sim: "S30",
      vida: "Cuando veas un anuncio que promete maravillas de una nueva tecnología, aplica la tabla del ejemplo: ¿es laboratorio, meta o realidad cotidiana?",
      err: ["Creer que el 6G ya existe comercialmente.", "Tomar las cifras de laboratorio como la experiencia normal.", "Pensar que una nueva generación celular reemplaza a la fibra."],
      ejer: [["¿Hacia qué año se espera el 6G?", "Hacia 2030."], ["¿Qué desventaja tienen las bandas de sub-terahercios?", "Alcance muy corto y gran sensibilidad a obstáculos."], ["Menciona dos tecnologías que se investigan para 6G.", "Bandas de sub-terahercios, IA en la red, redes que detectan, integración con satélites, superficies inteligentes."]],
      quiz: [
        { t: "om", p: "¿Hacia qué año se espera el 6G?", o: ["~2030", "~2010", "~2020", "~2050"], c: 0, e: "Cada ~10 años una generación." },
        { t: "om", p: "¿Qué latencia se plantea como meta del 6G?", o: ["Menos de 1 ms", "~600 ms", "~1 segundo", "~100 ms"], c: 0, e: "Es una meta, no una promesa." },
        { t: "vf", p: "El 6G ya está disponible comercialmente en todo el mundo.", c: false, e: "Está en investigación y estandarización." },
        { t: "om", p: "¿Qué significa que la red 6G pueda «sentir»?", o: ["Usar las señales de radio para detectar movimiento u objetos", "Que tenga emociones", "Que cambie de color", "Nada"], c: 0, e: "Como un radar." },
        { t: "vf", p: "Las frecuencias muy altas tienen mucho ancho de banda pero poco alcance.", c: true, e: "Lección 9.5." }
      ],
      res: ["6G se espera hacia 2030; hoy es investigación.", "Metas: 100 Gbps–1 Tbps, menos de 1 ms, más aparatos.", "Se investigan sub-terahercios, IA, redes que detectan y satélites integrados.", "Separa metas de laboratorio de la realidad cotidiana.", "Debates: energía, basura electrónica y privacidad."]
    },
    {
      id: "26-5", t: "Computación en el borde (edge)", d: "Procesar cerca del usuario: autos y fábricas.", min: 30,
      preg: "Un auto que frena ante un peatón no puede esperar a que un centro de datos a 1 000 km responda. ¿Dónde debe hacerse el cálculo?",
      obj: ["Explicar la computación en el borde.", "Comparar nube central, borde y aparato.", "Identificar casos donde el borde es necesario."],
      txt: `La **computación en el borde** (*edge computing*) procesa los datos **cerca de donde se generan**: en el aparato, en una antena celular, en un pequeño centro de datos de la ciudad o en la propia fábrica, en lugar de enviarlos a un gran centro de datos lejano.

## Por qué
- **Latencia:** la luz en fibra tarda ~5 ms por cada 1 000 km (ida); sumando equipos, una nube lejana puede tardar 50–100 ms. Un auto a 100 km/h avanza casi **3 metros** en 100 ms.
- **Ancho de banda:** una fábrica con cientos de cámaras generaría muchísimos datos; es mejor analizarlos ahí y enviar solo los resultados.
- **Privacidad:** los datos sensibles (video de una casa, datos médicos) pueden quedarse en el lugar.
- **Funcionar sin conexión:** si se cae internet, el sistema local sigue trabajando.

## Los niveles
\`\`\`
Aparato (celular, auto, cámara)  →  Borde (antena, local, fábrica)  →  Nube central (centro de datos)
     latencia ~0 ms                       ~1–10 ms                           ~30–100 ms
     poca potencia                        potencia media                     potencia enorme
\`\`\`
Cada tarea va donde conviene: lo urgente cerca, lo pesado o lo que necesita ver «todo» en la nube.

## Ejemplos
| Caso | Qué se hace en el borde |
|---|---|
| **Autos** | detectar peatones y frenar (en el propio auto); mapas y actualizaciones vienen de la nube |
| **Fábricas** | detectar defectos con cámaras y detener la línea en milisegundos |
| **Ciudades** | semáforos que analizan el tráfico en el cruce |
| **Juegos y realidad virtual** | servidores cerca del jugador para menos lag (lección 16.7) |
| **CDN** | ya es una forma de borde: el contenido se sirve desde cerca (lección 7.8) |
| **Celulares** | IA en el aparato: fotos, traducción, voz (lección 25.5) |
| **Comercio** | cámaras que cuentan el aforo de una tienda sin enviar el video |

## Desafíos
- **Muchos lugares que administrar:** miles de pequeños servidores repartidos en lugar de unos pocos centros de datos.
- **Seguridad física:** equipos en postes, sótanos o fábricas.
- **Actualizaciones** y monitoreo a distancia.
- Decidir **qué** va al borde y qué a la nube.

## Relación con 5G y 6G
Las redes 5G y 6G se diseñan para alojar cómputo **dentro de la red del operador**, cerca de las antenas, para ofrecer latencias de pocos milisegundos.`,
      ej: { tit: "Calcula la distancia recorrida", txt: `Un auto va a 100 km/h ≈ 27,8 m/s.
- Si la decisión tarda **100 ms** (nube lejana): avanza 27,8 × 0,1 ≈ **2,8 m** antes de reaccionar.
- Si tarda **5 ms** (en el propio auto): avanza ≈ **0,14 m**.
Por eso las decisiones críticas de seguridad se toman en el aparato.` },
      sim: "S30", herr: "H5",
      vida: "Fíjate en qué apps de tu celular siguen funcionando sin internet (cámara, traductor descargado, mapas sin conexión): procesan en el «borde» de tu aparato.",
      err: ["Pensar que el borde reemplaza a la nube (se complementan).", "Creer que toda la IA debe ir a la nube.", "Olvidar la seguridad física de los equipos distribuidos."],
      ejer: [["¿Qué es la computación en el borde?", "Procesar los datos cerca de donde se generan en lugar de en un centro de datos lejano."], ["Menciona tres ventajas del borde.", "Menor latencia, menos ancho de banda, más privacidad y funcionar sin conexión."], ["¿Por qué la CDN es una forma de borde?", "Porque sirve el contenido desde servidores cercanos al usuario."]],
      quiz: [
        { t: "om", p: "¿Qué busca la computación en el borde?", o: ["Procesar datos cerca de donde se generan", "Enviar todo a la nube lejana", "Borrar datos", "Cifrar contraseñas"], c: 0, e: "Menos latencia." },
        { t: "num", p: "Un auto a 27,8 m/s, ¿cuántos metros avanza en 0,1 s?", r: 2.78, tol: 0.05, e: "27,8 × 0,1 ≈ 2,8 m." },
        { t: "vf", p: "La computación en el borde reemplaza por completo a la nube.", c: false, e: "Se complementan." },
        { t: "om", p: "¿Dónde conviene detectar un peatón para frenar un auto?", o: ["En el propio auto", "En un centro de datos en otro continente", "En el correo", "En el DNS"], c: 0, e: "Decisión crítica e inmediata." },
        { t: "vf", p: "Analizar video en una fábrica y enviar solo resultados ahorra ancho de banda.", c: true, e: "Y protege la privacidad." }
      ],
      res: ["Edge: procesar cerca de donde se generan los datos.", "Ventajas: latencia, ancho de banda, privacidad y funcionar sin conexión.", "Niveles: aparato, borde y nube central; cada tarea donde conviene.", "Usos: autos, fábricas, ciudades, juegos, CDN, celulares.", "Desafío: administrar y asegurar miles de equipos repartidos."]
    },
    {
      id: "26-6", t: "Computación cuántica y criptografía", d: "Por qué podría romper cifrados actuales; criptografía poscuántica.", min: 35,
      preg: "Se dice que las computadoras cuánticas podrían romper el candado de HTTPS. ¿Debemos preocuparnos ya?",
      obj: ["Explicar en términos sencillos qué es una computadora cuántica.", "Describir qué cifrados estarían en riesgo y por qué.", "Explicar la criptografía poscuántica y la transición."],
      txt: `## Qué es una computadora cuántica
Una computadora normal usa **bits** (0 o 1). Una **computadora cuántica** usa **cúbits**, que aprovechan fenómenos de la física cuántica (**superposición** y **entrelazamiento**) para explorar muchas posibilidades de forma combinada. **No** es simplemente «una computadora más rápida para todo»: solo es mucho mejor en **ciertos problemas** específicos (simular moléculas, ciertos problemas de optimización y… factorizar números).

Hoy existen máquinas con cientos o pocos miles de cúbits, pero **ruidosos**: cometen muchos errores. Para romper cifrados se necesitarían máquinas mucho más grandes y con corrección de errores. Cuándo llegarán es **incierto**: las estimaciones van de una década a varias {dato}.

## Qué cifrados estarían en riesgo
En 1994, **Peter Shor** demostró un algoritmo con el que una computadora cuántica grande podría **factorizar números enormes** rápidamente. Eso rompería:
- **RSA** y la criptografía de clave pública basada en problemas parecidos (curvas elípticas), que protegen HTTPS, firmas digitales, actualizaciones y mensajería (lección 22.7).

En cambio, el **cifrado simétrico** (AES, lección 22.6) y los **hashes** (lección 22.8) se ven mucho menos afectados: basta con usar claves más largas (AES-256).

## «Guardar ahora, descifrar después»
Un atacante podría **guardar hoy** comunicaciones cifradas y **descifrarlas en el futuro** cuando existan computadoras cuánticas capaces. Para información que debe seguir secreta muchos años (secretos de Estado, datos médicos), el riesgo ya empieza hoy.

## Criptografía poscuántica
Son nuevos algoritmos de clave pública basados en problemas matemáticos que **ni las computadoras cuánticas** saben resolver eficientemente (por ejemplo, problemas sobre retículas). Tras un concurso público de varios años, el NIST de Estados Unidos publicó en **2024** los primeros estándares poscuánticos {dato}.
- Navegadores, sistemas y apps de mensajería ya empezaron a usar **esquemas híbridos** (clásico + poscuántico) para el intercambio de claves.
- La transición tomará años: hay que actualizar servidores, aparatos, tarjetas y certificados de todo el mundo.

## ¿Qué debes hacer tú?
Prácticamente nada especial: **mantener tus aparatos y apps actualizados** (lección 23.1). Las actualizaciones traerán los nuevos algoritmos. Una vez más, actualizar es la mejor defensa.

## Otra idea: distribución cuántica de claves
Usa partículas de luz para compartir claves de forma que cualquier espionaje se note. Existe en experimentos y algunas redes especiales, pero requiere equipo y enlaces dedicados; no reemplaza a la criptografía poscuántica en internet.`,
      ej: { tit: "Qué cambia y qué no", txt: `| Herramienta | ¿Afectada por una computadora cuántica grande? | Solución |
|---|---|---|
| RSA / curvas elípticas (HTTPS, firmas) | **sí, gravemente** | algoritmos poscuánticos |
| AES-128 | parcialmente | usar AES-256 |
| AES-256 | muy poco | — |
| Hash de contraseñas | poco | hashes con salida más larga |
| Tu contraseña larga y única | poco | — |` },
      sim: "S27",
      vida: "Cuando tu navegador o tu app de mensajería se actualicen y mencionen «protección poscuántica» o «resistente a computadoras cuánticas», ya sabrás qué significa.",
      err: ["Creer que las computadoras cuánticas son más rápidas para todo.", "Pensar que ya pueden romper HTTPS hoy.", "Creer que no hay nada que hacer: la criptografía poscuántica ya se está adoptando."],
      ejer: [["¿Qué algoritmo cuántico pondría en riesgo a RSA?", "El algoritmo de Shor (1994), que factoriza números grandes."], ["¿Qué significa «guardar ahora, descifrar después»?", "Guardar hoy datos cifrados para descifrarlos en el futuro con computadoras cuánticas."], ["¿Qué debes hacer tú ante este riesgo?", "Mantener aparatos y apps actualizados para recibir los nuevos algoritmos."]],
      quiz: [
        { t: "om", p: "¿Qué usa una computadora cuántica en lugar de bits?", o: ["Cúbits", "Bytes", "Píxeles", "Paquetes"], c: 0, e: "Superposición y entrelazamiento." },
        { t: "om", p: "¿Qué cifrado estaría más en riesgo con computadoras cuánticas grandes?", o: ["RSA y curvas elípticas", "AES-256", "Una contraseña larga", "Ninguno"], c: 0, e: "Por el algoritmo de Shor." },
        { t: "vf", p: "Las computadoras cuánticas actuales ya pueden romper HTTPS.", c: false, e: "Aún son pequeñas y ruidosas." },
        { t: "om", p: "¿Qué es la criptografía poscuántica?", o: ["Algoritmos que resisten computadoras cuánticas", "Cifrado César", "Un virus", "Un satélite"], c: 0, e: "NIST publicó estándares en 2024." },
        { t: "vf", p: "Mantener tus aparatos actualizados te ayudará a recibir la protección poscuántica.", c: true, e: "Llegará en las actualizaciones." }
      ],
      res: ["Las computadoras cuánticas usan cúbits y son mejores en ciertos problemas.", "El algoritmo de Shor rompería RSA y curvas elípticas.", "AES y los hashes se protegen con claves más largas.", "Riesgo de «guardar ahora, descifrar después».", "La criptografía poscuántica ya se adopta; actualiza tus aparatos."]
    },
    {
      id: "26-7", t: "Un internet abierto", d: "Neutralidad de la red, censura, apagones y fragmentación.", min: 35,
      preg: "¿Debería tu proveedor de internet poder hacer que un servicio cargue rápido porque le pagó, y otro lento porque no?",
      obj: ["Explicar la neutralidad de la red y su debate.", "Describir la censura, los apagones de internet y la fragmentación.", "Valorar el internet abierto como bien común."],
      txt: `El internet se diseñó **abierto**: cualquiera puede conectar una red, publicar un sitio o crear una aplicación sin pedir permiso, usando estándares abiertos (lección 5.9). Ese diseño permitió que surgieran la web, las redes sociales y miles de servicios. Hoy ese carácter abierto enfrenta tensiones.

## Neutralidad de la red
Es el principio de que los proveedores de internet deben **tratar igual todo el tráfico**: sin bloquear, ralentizar ni dar prioridad pagada a ciertos sitios o apps.
- **A favor:** protege la competencia (una empresa nueva puede competir con una gigante), la libertad de expresión y la innovación.
- **En contra (argumentos de algunos proveedores):** permitiría cobrar más a quienes generan mucho tráfico (como el video) para financiar redes, y ofrecer servicios especiales.
- **Zona gris:** los planes con **«redes sociales ilimitadas»** (*zero rating*) no ralentizan a nadie, pero favorecen a ciertas apps sobre otras.
Cada país regula distinto y las reglas han cambiado con el tiempo {dato}.

## Censura y filtrado
Algunos gobiernos **bloquean** sitios, redes sociales o aplicaciones (por DNS, por IP o inspeccionando el tráfico, lecciones 6.7 y 5.6). A veces por razones legales debatibles (contenidos ilegales), y a veces para silenciar críticas o información.

## Apagones de internet
Un **apagón** es cuando se corta deliberadamente internet en una región o país, a menudo durante protestas, elecciones o exámenes. Organizaciones de derechos digitales registran **cientos de apagones al año** en el mundo {dato}. Afectan pagos, trabajo, salud, educación y la capacidad de pedir ayuda.

## Fragmentación (*splinternet*)
El riesgo de que el internet único se divida en **varios internets** separados por países o bloques, con reglas, aplicaciones y hasta infraestructuras diferentes. Causas: censura, leyes que obligan a guardar datos dentro del país (**soberanía de datos**), sanciones y competencia tecnológica entre potencias.

## Concentración
Unas pocas empresas controlan buscadores, nubes, tiendas de apps y redes sociales. Eso da eficiencia, pero también un poder enorme sobre qué se ve, qué se publica y qué puede competir. Hay debates y leyes sobre competencia y moderación.

## Quién decide
La gobernanza del internet es **multiactor** (lección 1.6): gobiernos, empresas, comunidad técnica, sociedad civil y usuarios participan en foros como el Foro de Gobernanza de Internet de la ONU. Tú también: con lo que usas, lo que exiges y cómo votas.`,
      ej: { tit: "Analizar una política", txt: `Un proveedor ofrece: «Plan 5 GB + una app de música sin consumir datos».
- **¿Bloquea algo?** No.
- **¿Favorece algo?** Sí: la app incluida resulta más «barata» que otras apps de música.
- **¿Consecuencia posible?** Las personas prefieren la app incluida; a una app nueva le cuesta competir.
- **Debate:** ¿es un beneficio para el usuario o una ventaja injusta? Distintos países han respondido distinto.` },
      sim: "S30",
      vida: "Revisa tu plan de celular: ¿incluye apps «sin consumo de datos»? Piensa a quién beneficia y a quién perjudica.",
      err: ["Pensar que el internet abierto está garantizado para siempre.", "Creer que la censura solo existe en otros países lejanos.", "Confundir neutralidad de la red con que el internet sea gratis."],
      ejer: [["¿Qué es la neutralidad de la red?", "El principio de que los proveedores traten igual todo el tráfico, sin bloquear, ralentizar ni priorizar pagado."], ["¿Qué es un apagón de internet?", "Un corte deliberado de internet en una región o país."], ["¿Qué es la fragmentación del internet?", "La división del internet único en varios internets separados por países o bloques."]],
      quiz: [
        { t: "om", p: "¿Qué defiende la neutralidad de la red?", o: ["Tratar igual todo el tráfico", "Que el internet sea gratis", "Que solo haya un proveedor", "Prohibir el video"], c: 0, e: "Sin bloqueos ni prioridades pagadas." },
        { t: "om", p: "¿Qué es el zero rating?", o: ["Apps que no consumen datos del plan", "Un virus", "Un tipo de satélite", "Un apagón"], c: 0, e: "Una zona gris de la neutralidad." },
        { t: "vf", p: "Los apagones de internet afectan pagos, salud, educación y la capacidad de pedir ayuda.", c: true, e: "Por eso preocupan." },
        { t: "om", p: "¿Cómo se llama el riesgo de que el internet se divida por países o bloques?", o: ["Fragmentación", "Compresión", "Latencia", "Encapsulamiento"], c: 0, e: "También llamado splinternet." },
        { t: "vf", p: "La gobernanza del internet la decide una sola empresa.", c: false, e: "Es multiactor." }
      ],
      res: ["El internet se diseñó abierto: conectar y publicar sin pedir permiso.", "Neutralidad de la red: tratar igual todo el tráfico; es un debate.", "Censura y apagones afectan derechos y servicios esenciales.", "Riesgo de fragmentación y de concentración en pocas empresas.", "La gobernanza es multiactor y también depende de ti."]
    },
    {
      id: "26-8", t: "Internet sostenible", d: "Huella de carbono digital, basura electrónica, reparar y reutilizar.", min: 30,
      preg: "Ver una película en línea no echa humo. ¿Entonces el internet no contamina?",
      obj: ["Estimar la huella de carbono de actividades digitales.", "Describir el problema de la basura electrónica.", "Aplicar hábitos digitales sostenibles."],
      txt: `El internet es **físico** (lección 7.1): centros de datos, redes, antenas y, sobre todo, **miles de millones de aparatos**. Todo consume energía y materiales. Se estima que el sector digital produce alrededor del **2–4 % de las emisiones mundiales** de gases de efecto invernadero, parecido a la aviación {dato} (estimaciones de diversos estudios).

## Dónde está la huella
1. **Fabricar los aparatos:** en un celular, la mayor parte de su huella de carbono total ocurre **al fabricarlo** (minería, chips, ensamblaje, transporte), no al usarlo.
2. **Centros de datos:** electricidad y agua (lecciones 11.3–11.8); crecen con la nube y la IA (lección 25.5).
3. **Redes:** antenas y equipos de telecomunicaciones.
4. **Uso:** cargar y encender pantallas, televisores y consolas.

Calcula una estimación con [H13](#/herramienta/H13). Las cifras exactas varían mucho según el estudio y la fuente de electricidad de cada país.

## Basura electrónica
- El mundo genera más de **60 millones de toneladas** de residuos electrónicos al año, y solo una parte pequeña (alrededor de una quinta parte) se recicla formalmente {dato} (ONU, Global E-waste Monitor 2024).
- Contienen metales valiosos (oro, cobre, cobalto) y sustancias **tóxicas** (plomo, mercurio).
- Mucha basura electrónica termina en países con poca protección para quienes la desarman.

## Lo que más ayuda
1. **Usar los aparatos más tiempo:** pasar de 2 a 4 años de uso de un celular reduce mucho su huella anual. Elige aparatos con **años de actualizaciones** (lección 23.1).
2. **Reparar:** cambiar la batería o la pantalla en lugar de reemplazar el aparato. En varios países se aprueban leyes de **derecho a reparar** {dato}.
3. **Reutilizar:** vender, regalar o donar lo que funciona (tras borrarlo, lección 23.4).
4. **Reciclar** en puntos autorizados, nunca en la basura común (sobre todo baterías).
5. **Comprar reacondicionado** cuando sea posible.

## Hábitos digitales
- Bajar la **calidad de video** cuando no la necesitas (por ejemplo, música con video de fondo) (lección 16.8).
- Preferir **wifi** a datos móviles cuando sea posible (suele ser más eficiente).
- Apagar aparatos en lugar de dejarlos encendidos en espera.
- Borrar archivos inútiles de la nube (el efecto individual es pequeño, pero ordena tu vida digital, lección 12.8).
Estos hábitos ayudan, pero el mayor impacto está en **los aparatos** (fabricar menos) y en que centros de datos y redes usen **energía limpia**.

## También lo bueno
El internet también **reduce** emisiones: videollamadas en lugar de viajes, trámites en línea, redes eléctricas inteligentes, agricultura de precisión (lección 24.4). La clave es usarlo con conciencia.`,
      ej: { tit: "Dos celulares", txt: `| | Ana | Beto |
|---|---|---|
| Cambia de celular cada | 2 años | 5 años (cambió la batería al año 3) |
| Celulares en 10 años | 5 | 2 |
| Huella de fabricación aproximada | 5 veces la de un celular | 2 veces |
Beto reduce más de la mitad de la huella de sus celulares solo por **usarlos más tiempo** y repararlos. (Ejemplo ilustrativo.)` },
      sim: "S30", herr: "H13",
      vida: "Revisa en tu casa si hay celulares, cargadores o computadoras viejas guardados. Busca un punto de reciclaje electrónico o alguien que pueda reutilizarlos.",
      err: ["Creer que lo digital no contamina.", "Pensar que borrar correos es la medida más importante (lo es usar más tiempo los aparatos).", "Tirar baterías y aparatos a la basura común."],
      ejer: [["¿En qué etapa ocurre la mayor parte de la huella de un celular?", "En su fabricación."], ["Menciona tres formas de reducir la basura electrónica.", "Usar los aparatos más tiempo, reparar, reutilizar, reciclar en puntos autorizados, comprar reacondicionado."], ["¿Cómo puede el internet reducir emisiones?", "Reemplazando viajes con videollamadas, trámites en línea, redes eléctricas inteligentes, agricultura de precisión."]],
      quiz: [
        { t: "om", p: "¿Qué parte del ciclo de vida de un celular suele tener la mayor huella de carbono?", o: ["La fabricación", "Cargarlo", "Enviar mensajes", "Apagarlo"], c: 0, e: "Minería, chips y ensamblaje." },
        { t: "om", p: "¿Qué acción reduce más la huella de tus aparatos?", o: ["Usarlos más tiempo y repararlos", "Cambiarlos cada año", "Borrar un correo", "Usar fondo oscuro"], c: 0, e: "Fabricar menos." },
        { t: "vf", p: "La mayor parte de la basura electrónica del mundo se recicla formalmente.", c: false, e: "Solo alrededor de una quinta parte." },
        { t: "om", p: "¿Dónde debes desechar una batería vieja?", o: ["En un punto de reciclaje autorizado", "En la basura común", "En el drenaje", "Enterrarla"], c: 0, e: "Contiene sustancias tóxicas." },
        { t: "vf", p: "El internet también puede ayudar a reducir emisiones.", c: true, e: "Videollamadas, trámites, redes inteligentes." }
      ],
      res: ["El sector digital produce una parte relevante de las emisiones.", "La mayor huella de un aparato está en su fabricación.", "La basura electrónica crece y se recicla poco.", "Usar más tiempo, reparar, reutilizar y reciclar es lo que más ayuda.", "El internet también puede reducir emisiones si se usa con conciencia."]
    }
  ]
});
