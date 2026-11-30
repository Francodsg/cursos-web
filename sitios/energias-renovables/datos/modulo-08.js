// M8. Geotermia, bioenergía y energía del mar
registrarModulo({
  id: "m8", n: 8, nivel: 3, titulo: "Geotermia, bioenergía y energía del mar", quizMin: 25, quizN: 15, minEsperado: 305,
  objetivo: "Explicar cómo funciona una planta geotérmica y conocer las de México, describir la bioenergía y la energía del mar, y comparar todas las renovables con criterios objetivos como el costo nivelado.",
  clave: "geotermia vapor flash binario cerro prieto azufres biomasa biogas biodigestor biocombustibles mareas olas lcoe comparar",
  actividades: ["Explorar en [S10](#/simulacion/S10) cómo cambia la potencia con la temperatura del yacimiento.", "Hacer el experimento de [biogás en una botella](#/experimento/e-biogas) (al aire libre y sin flamas).", "Comparar con [C15](#/calculadora/C15) el costo nivelado de solar, eólica, geotermia y gas."],
  ejemplos: ["Con 150 kg/s de fluido a 250 °C, unos 18 % se convierten en vapor y la planta da cerca de 12 MW.", "Con inversión de 16 000 $/kW, O&M de 300 $/kW·año, factor de planta 25 % y 8 % de tasa, el LCOE solar ronda 0,8 $/kWh."],
  sims: ["S10"], calcs: ["C15"], gen: ["factorPlanta", "huella"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué renovable tiene el factor de planta más alto?", o: ["Geotérmica", "Solar", "Eólica", "Mareomotriz"], c: 0, e: "Produce día y noche todo el año.", lec: "8-8" },
    { t: "vf", p: "El biogás de un relleno sanitario evita que se escape metano a la atmósfera.", c: true, e: "Se captura y se quema para generar energía.", lec: "8-5" }
  ],
  lecciones: [
    {
      id: "8-1", t: "El calor de la Tierra", d: "Gradiente geotérmico, volcanes, acuíferos calientes.", min: 30,
      preg: "Si haces un pozo muy profundo, ¿el fondo estará frío como una cueva o caliente como un horno?",
      obj: ["Explicar de dónde viene el calor del interior de la Tierra y qué es el gradiente geotérmico.", "Identificar las condiciones de un yacimiento geotérmico."],
      txt: `## La Tierra es caliente por dentro
El centro de la Tierra está a unos **5 000 a 6 000 °C**, una temperatura parecida a la de la superficie del Sol. Ese calor viene de dos fuentes:
1. El calor que quedó de la **formación del planeta**, hace unos 4 500 millones de años.
2. La **desintegración radiactiva** natural de elementos como el uranio, el torio y el potasio en las rocas.
Ese calor sale lentamente hacia la superficie: es la energía **geotérmica** («calor de la Tierra»). Es prácticamente inagotable a escala humana.

## El gradiente geotérmico
En promedio, la temperatura del subsuelo aumenta unos **25 a 30 °C por cada kilómetro** de profundidad. Así, a 3 km puede haber unos 100 °C. Pero en algunas zonas el calor está mucho más cerca de la superficie:
- **Zonas volcánicas.**
- **Bordes de placas tectónicas**, donde la corteza es delgada o se separa.
- **Fallas** por donde sube magma o agua caliente.
Ahí se pueden encontrar 200 a 350 °C a solo 1 a 3 km de profundidad. Esa es la respuesta a la pregunta: el fondo está **caliente**, y en zonas volcánicas, muy caliente.

## Señales en la superficie
- **Aguas termales** y balnearios.
- **Géiseres** que lanzan chorros de agua y vapor.
- **Fumarolas** (salidas de vapor y gases).
- **Lodos hirvientes.**
- Volcanes activos o recientes.

## El yacimiento geotérmico
Para producir electricidad no basta el calor: hace falta un **yacimiento**, que tiene tres elementos:
1. **Fuente de calor:** una cámara de magma o roca muy caliente a pocos kilómetros.
2. **Roca permeable** (con fracturas o poros) llena de **agua**, que se calienta y se mueve.
3. **Capa sello:** una roca impermeable encima que atrapa el agua caliente y el vapor a presión, como la tapa de una olla.
Se perfora con pozos de 1 a 3 km para sacar el fluido caliente.

## Sistemas geotérmicos mejorados
Donde hay roca caliente pero sin agua o sin permeabilidad, se pueden crear fracturas e inyectar agua: son los **sistemas geotérmicos mejorados**, todavía en desarrollo, que podrían llevar la geotermia a muchos más lugares.

## Usos según la temperatura
| Temperatura | Uso típico |
|---|---|
| Más de 150 °C | Electricidad con vapor flash |
| 100 – 180 °C | Electricidad con ciclo binario |
| 30 – 100 °C | Calefacción, invernaderos, secado, balnearios, acuicultura |
| 10 – 25 °C (suelo poco profundo) | Bombas de calor geotérmicas |`,
      idea: "El interior de la Tierra está muy caliente por su formación y la radiactividad natural. La temperatura sube unos 25–30 °C por km, pero en zonas volcánicas hay 200–350 °C a pocos kilómetros: un yacimiento necesita fuente de calor, roca permeable con agua y una capa sello.",
      mx: "México está sobre el **Cinturón de Fuego del Pacífico** y el **Eje Neovolcánico**, y en Baja California pasa la falla que separa la placa del Pacífico de la de Norteamérica. Por eso tiene muchos balnearios de aguas termales y es uno de los mayores productores de electricidad geotérmica del mundo.",
      vida: "Busca en un mapa de México tres balnearios de aguas termales y tres volcanes. ¿Coinciden con los campos geotérmicos de la página [centrales de México](#/centrales)?",
      err: ["Pensar que la geotermia solo existe donde hay volcanes en erupción.", "Creer que el calor de la Tierra se agotará pronto.", "Confundir el calor geotérmico con la energía solar que calienta el suelo en la superficie."],
      ejer: [["¿Cuánto sube la temperatura del subsuelo por km en promedio?", "Unos 25 a 30 °C."], ["¿Qué tres elementos tiene un yacimiento geotérmico?", "Fuente de calor, roca permeable con agua y capa sello."], ["Nombra dos señales superficiales de calor geotérmico.", "Aguas termales, géiseres, fumarolas o lodos hirvientes."]],
      quiz: [
        { t: "om", p: "El calor del interior de la Tierra viene de…", o: ["Su formación y la radiactividad natural de las rocas", "El Sol", "Los incendios", "La Luna"], c: 0, e: "Por eso la geotermia no viene del Sol." },
        { t: "num", p: "Con un gradiente de 30 °C por km y 20 °C en la superficie, ¿qué temperatura hay a 3 km?", r: 110, u: "°C", e: "20 + 30 × 3 = 110 °C." },
        { t: "vf", p: "La capa sello atrapa el agua caliente y el vapor a presión.", c: true, e: "Como la tapa de una olla." },
        { t: "om", p: "¿Dónde es más fácil encontrar yacimientos geotérmicos?", o: ["En zonas volcánicas y bordes de placas", "En el centro de un desierto sin fallas", "En el mar abierto lejos de todo", "En cualquier ciudad"], c: 0, e: "El calor está más cerca de la superficie." },
        { t: "om", p: "Para generar electricidad con vapor flash se necesitan más de…", o: ["150 °C", "20 °C", "50 °C", "1 000 °C"], c: 0, e: "Por debajo se usa ciclo binario." }
      ],
      res: ["La Tierra es caliente por su formación y la radiactividad.", "La temperatura sube unos 25–30 °C por km.", "En zonas volcánicas hay 200–350 °C a pocos km.", "Un yacimiento tiene fuente de calor, roca permeable con agua y capa sello.", "Según la temperatura, se usa para electricidad o calor directo."]
    },
    {
      id: "8-2", t: "Cómo funciona una planta geotérmica", d: "Vapor seco, flash y ciclo binario; reinyección.", min: 45, e: true,
      preg: "Del pozo sale una mezcla de agua y vapor a más de 250 °C. ¿Cómo se convierte eso en electricidad sin quemar nada?",
      obj: ["Explicar cómo funcionan las plantas geotérmicas de vapor seco, flash y ciclo binario.", "Describir la reinyección y por qué es esencial."],
      txt: `Una planta geotérmica es una **central térmica sin combustible**: el calor lo pone la Tierra. Como en otras centrales, el vapor mueve una **turbina** unida a un **generador** (lección 1.4).

## 1. Plantas de vapor seco
En algunos yacimientos raros, del pozo sale **vapor casi puro**. Se limpia de partículas y va directo a la turbina. Es el sistema más sencillo. Ejemplos: Larderello (Italia), la primera del mundo gracias a [Piero Ginori Conti](#/personajes/conti), y el campo de Los Géiseres, en California (Estados Unidos).

## 2. Plantas de vapor flash (las más comunes)
La mayoría de los yacimientos tienen **agua muy caliente a presión** (200–350 °C). En el subsuelo no hierve porque la presión es alta.
1. El fluido sube por el **pozo productor**.
2. En el **separador**, la presión baja de golpe y parte del agua se convierte instantáneamente en vapor: es el **«flasheo»**. Con 250 °C, cerca de 15 a 25 % se vuelve vapor.
3. El **vapor** va a la **turbina** y la hace girar; la turbina mueve el **generador**.
4. El vapor que sale de la turbina se enfría en un **condensador** y se vuelve agua.
5. Una **torre de enfriamiento** disipa el calor sobrante (de ahí las columnas de vapor blanco que se ven en los campos geotérmicos).
6. El agua que no se convirtió en vapor (salmuera) y el agua condensada se **reinyectan** al yacimiento por **pozos de reinyección**.
En plantas de **doble flash**, el agua que queda se vuelve a flashear a menor presión para sacar más vapor.

## 3. Plantas de ciclo binario
Para yacimientos de **100 a 180 °C**, que no dan suficiente vapor:
1. El agua geotérmica pasa por un **intercambiador de calor** sin mezclarse con nada.
2. Calienta un **fluido orgánico** (como isobutano o isopentano) que **hierve a baja temperatura**.
3. El vapor de ese fluido mueve la turbina, se condensa y vuelve al intercambiador en un circuito cerrado.
4. El agua geotérmica, ya más fría, se reinyecta completa.
Casi no emiten gases y permiten aprovechar muchos más yacimientos.

## La reinyección: clave para que dure
Si se sacara el agua sin devolverla, el yacimiento perdería presión y se agotaría, el suelo podría hundirse y la salmuera con minerales contaminaría ríos. Por eso se **reinyecta**: el agua se vuelve a calentar en el subsuelo y el ciclo continúa. Con buena gestión, un campo geotérmico funciona durante muchas décadas.

## Emisiones y residuos
- Las plantas flash liberan algo de **CO₂** y **ácido sulfhídrico** (H₂S, con olor a huevo podrido) que venían disueltos en el fluido. Sus emisiones son de 10 a 40 g de CO₂ por kWh, mucho menos que una central fósil, y el H₂S se puede tratar.
- La salmuera tiene minerales (sílice, sales, a veces metales) que pueden incrustarse en tuberías; se manejan con tratamiento y reinyección.

## Respuesta a la pregunta
La mezcla se separa: el vapor mueve una turbina y un generador; el agua se reinyecta al subsuelo. No se quema nada: el calor viene de la Tierra.`,
      idea: "Una planta geotérmica es una central de vapor sin combustible. Vapor seco va directo a la turbina; en las flash, la presión baja en un separador y parte del agua se vuelve vapor; en las binarias, el agua calienta un fluido que hierve a baja temperatura. Reinyectar el agua mantiene vivo el yacimiento.",
      mx: "Cerro Prieto y Los Azufres usan principalmente vapor flash. CFE y la empresa privada del Domo San Pedro han explorado unidades binarias para aprovechar fluidos de menor temperatura.",
      sim: "S10", exp: "e-geiser",
      vida: "En la simulación [S10](#/simulacion/S10) baja la temperatura del yacimiento de 300 a 150 °C. ¿En qué momento cambia a ciclo binario? Dibuja el esquema de cada tipo de planta.",
      err: ["Pensar que una planta geotérmica quema algo.", "Creer que el vapor blanco de las torres es humo contaminante: es vapor de agua.", "Olvidar la reinyección: sin ella el yacimiento se agota."],
      ejer: [["¿Qué es el «flasheo»?", "La conversión instantánea de agua caliente en vapor al bajar la presión."], ["¿Para qué temperaturas se usa el ciclo binario?", "De unos 100 a 180 °C."], ["¿Por qué se reinyecta el agua?", "Para mantener la presión del yacimiento y no contaminar con la salmuera."]],
      quiz: [
        { t: "om", p: "En una planta flash, el vapor se obtiene…", o: ["Bajando la presión del agua caliente en un separador", "Quemando gas", "Con paneles solares", "Hirviendo agua con electricidad"], c: 0, e: "Es el flasheo." },
        { t: "om", p: "En una planta binaria, la turbina se mueve con…", o: ["El vapor de un fluido orgánico", "Vapor de agua del pozo directamente", "Viento", "Gas natural"], c: 0, e: "El agua geotérmica solo calienta ese fluido." },
        { t: "vf", p: "La reinyección ayuda a que el yacimiento no se agote.", c: true, e: "Mantiene la presión y recarga el agua." },
        { t: "ord", p: "Ordena el proceso en una planta flash.", o: ["Pozo productor", "Separador", "Turbina y generador", "Condensador", "Pozo de reinyección"], e: "Pozo → separador → turbina → condensador → reinyección." },
        { t: "om", p: "El gas con olor a huevo podrido que puede salir de una planta geotérmica es…", o: ["Ácido sulfhídrico (H₂S)", "Oxígeno", "Helio", "Nitrógeno"], c: 0, e: "Se puede tratar." }
      ],
      res: ["La geotérmica es una central de vapor sin combustible.", "Vapor seco: el vapor va directo a la turbina.", "Flash: el agua caliente se convierte en vapor al bajar la presión.", "Binaria: el agua calienta un fluido que hierve a baja temperatura.", "La reinyección mantiene vivo el yacimiento."]
    },
    {
      id: "8-3", t: "Geotermia en México", d: "Cerro Prieto, Los Azufres, Los Humeros, Las Tres Vírgenes, Domo San Pedro.", min: 35, e: true,
      preg: "¿Sabías que México está entre los primeros lugares del mundo en electricidad geotérmica? ¿Dónde están sus plantas?",
      obj: ["Describir los campos geotérmicos de México y sus características.", "Evaluar el potencial y los retos de la geotermia en el país."],
      txt: `México lleva más de 50 años generando electricidad con geotermia y ha estado entre los **primeros diez países** del mundo en capacidad instalada. Su capacidad ronda **950 a 1 000 MW** (verifica la cifra actual), casi toda de CFE.

## Los campos
| Campo | Estado | Capacidad aproximada | Características |
|---|---|---|---|
| [Cerro Prieto](#/centrales/cerroprieto) | Baja California | ≈ 570 MW | Desde 1973; uno de los mayores del mundo; sobre la falla de San Andrés–Golfo de California |
| [Los Azufres](#/centrales/azufres) | Michoacán | ≈ 250 MW | Desde 1982; en la sierra, entre bosques |
| [Los Humeros](#/centrales/humeros) | Puebla | ≈ 95 MW | Caldera volcánica con fluidos muy calientes |
| [Las Tres Vírgenes](#/centrales/tresvirgenes) | Baja California Sur | ≈ 10 MW | Abastece una zona aislada de la península |
| [Domo San Pedro](#/centrales/domosanpedro) | Nayarit | ≈ 35 MW | Primer campo de una empresa privada (2015) |

## Cerro Prieto: un gigante del desierto
Cerca de Mexicali, en el valle del río Colorado, la corteza terrestre se está separando (el Golfo de California se abre unos centímetros por año). El magma está cerca de la superficie y calienta el agua del subsuelo. Cerro Prieto tiene cientos de pozos y varias unidades de vapor flash. Ha llegado a más de 700 MW, pero su capacidad ha bajado por el envejecimiento de algunas unidades y la disminución de presión del yacimiento, lo que muestra la importancia de la reinyección y la gestión.

## Su papel en la red
La geotermia genera alrededor de **1,5 %** de la electricidad del país, pero con un **factor de planta** muy alto (más de 75 %): produce día y noche, sin depender del clima. Es energía **firme** y limpia.

## El potencial
Estudios de SENER, CFE y universidades señalan potencial en el **Eje Neovolcánico** (Jalisco, Michoacán, Nayarit, Puebla, Veracruz), en la península de **Baja California** y en otras zonas. Hay recursos de **media y baja temperatura** en muchos estados, útiles para ciclo binario y usos directos (lección 8.4).

## Retos
- **Exploración cara y riesgosa:** perforar un pozo cuesta mucho y no siempre se encuentra un buen yacimiento.
- **Inversión inicial alta**, aunque los costos de operación son bajos.
- **Concesiones** y permisos (la Ley de Energía Geotérmica regula la exploración y explotación; verifica la versión vigente).
- **Agua y salmueras**, y relación con las comunidades cercanas.
- **Mantener la presión** de los yacimientos existentes.

## La investigación mexicana
El Instituto Nacional de Electricidad y Energías Limpias (**INEEL**), universidades como la UNAM y el antiguo Centro Mexicano de Innovación en Energía Geotérmica han formado especialistas y desarrollado tecnología propia.`,
      idea: "México tiene cerca de 1 000 MW geotérmicos, sobre todo en Cerro Prieto (Baja California) y Los Azufres (Michoacán), y está entre los líderes mundiales. Genera ≈ 1,5 % de la electricidad con factor de planta muy alto; su reto es la exploración cara y la gestión de los yacimientos.",
      mx: "Consulta las fichas de los cinco campos en la página [centrales de México](#/centrales). La exploración y explotación geotérmica se regula con una ley específica: verifica la versión vigente y sus concesiones en el DOF y la SENER.",
      vig: "capacidad geotérmica y marco legal: verifica en CFE, SENER y el DOF",
      vida: "Investiga uno de los campos geotérmicos de México: dónde está, cuántas unidades tiene, desde cuándo opera y qué comunidades hay cerca. Presenta una ficha de una página.",
      err: ["Pensar que México no tiene geotermia porque no hay muchos géiseres visibles.", "Creer que un campo geotérmico produce igual para siempre sin gestión.", "Confundir la capacidad instalada con la generación."],
      ejer: [["¿Cuál es el mayor campo geotérmico de México?", "Cerro Prieto, en Baja California."], ["¿Qué porcentaje aproximado de la electricidad del país es geotérmico?", "Alrededor de 1,5 %."], ["¿Cuál es el primer campo geotérmico privado del país?", "Domo San Pedro, en Nayarit."]],
      quiz: [
        { t: "om", p: "¿En qué estado está Cerro Prieto?", o: ["Baja California", "Yucatán", "Coahuila", "Tabasco"], c: 0, e: "Cerca de Mexicali." },
        { t: "om", p: "¿Qué campo geotérmico está en Michoacán?", o: ["Los Azufres", "Los Humeros", "Las Tres Vírgenes", "Cerro Prieto"], c: 0, e: "Opera desde 1982." },
        { t: "vf", p: "La geotermia produce día y noche sin depender del clima.", c: true, e: "Por eso tiene un factor de planta alto." },
        { t: "om", p: "Un gran reto de la geotermia es…", o: ["La exploración cara y riesgosa", "Que no hay calor en México", "Que necesita viento", "Que solo funciona de día"], c: 0, e: "Perforar es costoso." },
        { t: "om", p: "¿Por qué hay geotermia en Baja California?", o: ["Por la separación de placas tectónicas en el Golfo de California", "Por el mar frío", "Por la nieve", "Por los ríos"], c: 0, e: "El magma está cerca de la superficie." }
      ],
      res: ["México tiene cerca de 1 000 MW geotérmicos.", "Cerro Prieto y Los Azufres son los mayores campos.", "La geotermia genera ≈ 1,5 % con factor de planta alto.", "Hay potencial en el Eje Neovolcánico y Baja California.", "Sus retos son la exploración, la inversión y la gestión del yacimiento."],
      fue: ["CFE, campos geotérmicos", "IRENA, Renewable Capacity Statistics"]
    },
    {
      id: "8-4", t: "Bombas de calor y usos directos", d: "Climatización, invernaderos, balnearios.", min: 30,
      preg: "A 3 metros bajo tierra la temperatura es casi igual en verano que en invierno. ¿Cómo se podría usar eso para enfriar o calentar una casa?",
      obj: ["Describir los usos directos del calor geotérmico.", "Explicar cómo funciona una bomba de calor geotérmica."],
      txt: `No todo el calor de la Tierra se usa para electricidad. Su **uso directo** es muy eficiente porque no hay que convertirlo: se aprovecha como calor.

## Usos directos (agua de 30 a 150 °C)
- **Balnearios y spas** de aguas termales: el uso más antiguo.
- **Calefacción de edificios** y redes de calefacción urbana (en Islandia, casi todas las casas de Reikiavik se calientan así).
- **Invernaderos:** cultivar flores, hortalizas o plantas en climas fríos.
- **Acuicultura:** criar peces o camarones en agua tibia.
- **Secado** de alimentos, madera o productos agrícolas.
- **Procesos industriales:** pasteurización, lavado, producción de papel.
- **Derretir nieve** en calles y banquetas (en países fríos).
Se pueden usar en **cascada**: el agua caliente pasa primero por un uso de alta temperatura, luego por uno de menor temperatura y así sucesivamente.

## Las bombas de calor geotérmicas
A solo 2 a 3 m de profundidad, el suelo tiene una temperatura **casi constante** todo el año, cercana al promedio anual del lugar (por ejemplo, 18 a 24 °C en gran parte de México). Es más fresca que el aire en verano y más tibia que el aire en invierno en zonas frías.

Una **bomba de calor geotérmica** aprovecha esa estabilidad:
1. Por tubos enterrados (horizontales en zanjas o verticales en perforaciones) circula agua con anticongelante.
2. En **verano**, la bomba saca el calor de la casa y lo **entrega al suelo**, que está más fresco que el aire: enfría con mucha menos electricidad que un aire acondicionado común.
3. En **invierno**, hace lo contrario: **toma calor del suelo** y lo lleva a la casa.

Funciona como un refrigerador: con un **compresor** mueve calor de un lugar a otro, en lugar de producirlo. Por cada kWh de electricidad mueve de **3 a 5 kWh** de calor (su coeficiente de rendimiento, COP, es de 3 a 5).

## Ventajas y retos
- ✅ Muy eficiente para climatizar, con poco mantenimiento y larga vida de los tubos (más de 50 años).
- ✅ Funciona en casi cualquier lugar, no necesita zona volcánica.
- ❌ Instalación inicial cara (zanjas o perforaciones).
- ❌ Requiere espacio o perforación y un diseño profesional.

## Respuesta a la pregunta
Se puede usar el suelo como un enorme depósito de calor: una bomba de calor geotérmica le entrega calor en verano y se lo toma en invierno, ahorrando mucha electricidad.`,
      idea: "El calor geotérmico de 30–150 °C se usa directamente en balnearios, calefacción, invernaderos, acuicultura y secado. Las bombas de calor geotérmicas aprovechan la temperatura estable del suelo a 2–3 m para climatizar con 3 a 5 veces menos electricidad.",
      mx: "México tiene cientos de balnearios termales (Hidalgo, Michoacán, Jalisco, Guanajuato, Aguascalientes, Querétaro…). Hay proyectos de uso directo para secado de alimentos e invernaderos cerca de campos geotérmicos, y las bombas de calor geotérmicas empiezan a usarse en edificios.",
      vida: "Busca el balneario de aguas termales más cercano a tu ciudad. Investiga la temperatura de su agua y qué otros usos se le podrían dar a ese calor.",
      err: ["Pensar que la geotermia solo sirve para electricidad.", "Creer que una bomba de calor geotérmica necesita estar cerca de un volcán.", "Confundir una bomba de calor con un calentador eléctrico de resistencia."],
      ejer: [["¿Qué temperatura tiene el suelo a 2–3 m de profundidad?", "Casi constante, cercana al promedio anual del lugar."], ["¿Qué significa un COP de 4?", "Que por cada kWh de electricidad mueve 4 kWh de calor."], ["Nombra tres usos directos del calor geotérmico.", "Balnearios, calefacción, invernaderos, acuicultura, secado o industria."]],
      quiz: [
        { t: "om", p: "Una bomba de calor geotérmica en verano…", o: ["Entrega el calor de la casa al suelo", "Quema gas", "Produce electricidad", "Calienta la casa"], c: 0, e: "El suelo está más fresco que el aire." },
        { t: "num", p: "Una bomba de calor con COP de 4 usa 2 kWh de electricidad. ¿Cuántos kWh de calor mueve?", r: 8, u: "kWh", e: "2 × 4 = 8 kWh." },
        { t: "vf", p: "Las bombas de calor geotérmicas solo funcionan en zonas volcánicas.", c: false, e: "Usan la temperatura estable del suelo, que existe en todas partes." },
        { t: "om", p: "Usar el agua caliente en varios procesos de mayor a menor temperatura se llama uso en…", o: ["Cascada", "Paralelo", "Serie eléctrica", "Bombeo"], c: 0, e: "Aprovecha mejor el calor." },
        { t: "om", p: "¿Qué país calienta casi todas las casas de su capital con geotermia?", o: ["Islandia", "Arabia Saudita", "Egipto", "Kuwait"], c: 0, e: "Reikiavik." }
      ],
      res: ["El calor geotérmico se usa directamente sin convertirlo en electricidad.", "Balnearios, calefacción, invernaderos, acuicultura y secado.", "El suelo a 2–3 m tiene temperatura casi constante.", "Las bombas de calor geotérmicas mueven 3–5 kWh de calor por kWh.", "Funcionan en casi cualquier lugar, pero su instalación es cara."]
    },
    {
      id: "8-5", t: "Biomasa, biogás y biodigestores", d: "Rellenos sanitarios, granjas, biodigestor rural.", min: 40, e: true,
      preg: "El estiércol de una granja de cerdos huele mal y contamina el agua. ¿Podría convertirse en gas para cocinar y en electricidad?",
      obj: ["Describir la biomasa como fuente de energía y sus formas de aprovecharla.", "Explicar cómo funciona un biodigestor y los beneficios del biogás."],
      txt: `## Qué es la biomasa
La **biomasa** es materia orgánica: madera, residuos de cosecha (bagazo de caña, rastrojo de maíz, cáscaras), estiércol, restos de comida, aguas residuales y cultivos energéticos. Guarda energía que las plantas captaron del Sol por **fotosíntesis**.

Se considera renovable porque el CO₂ que libera al usarse es el que la planta absorbió al crecer, **siempre que se vuelva a sembrar o regenerar** al mismo ritmo. Si se tala un bosque sin reponerlo, deja de ser renovable y sostenible.

## Formas de aprovecharla
1. **Combustión directa:** quemar leña, pellets o bagazo para calor o para producir vapor y electricidad. Los **ingenios azucareros** queman el bagazo de la caña para generar su propia energía y a veces venden excedentes.
2. **Gasificación:** calentar biomasa con poco oxígeno para producir un gas combustible.
3. **Digestión anaerobia:** bacterias descomponen la materia orgánica **sin oxígeno** y producen **biogás**.
4. **Biocombustibles líquidos:** etanol y biodiésel (lección 8.6).

## El biogás
Es una mezcla de **metano (CH₄, 50–70 %)** y **CO₂ (30–50 %)**, con trazas de otros gases. Se puede:
- Quemar para **cocinar** o **calentar**.
- Usar en un **motor-generador** para producir electricidad y calor (cogeneración).
- Purificar a **biometano**, equivalente al gas natural, para vehículos o la red de gas.

## El biodigestor
Es un tanque cerrado (de plástico, geomembrana, concreto o ladrillo) donde se meten residuos con agua. Las bacterias trabajan mejor a temperaturas tibias (30–40 °C).
1. Se **carga** el estiércol o los residuos mezclados con agua.
2. Durante 20 a 60 días, las bacterias producen **biogás**, que se acumula arriba y sale por un tubo.
3. Sale también un líquido llamado **biol** o **digestato**, un excelente **fertilizante**.

## Los beneficios
- Energía renovable a partir de **residuos**.
- **Evita que el metano escape** a la atmósfera (el estiércol al aire libre y los rellenos sanitarios emiten metano, que calienta unas 28 veces más que el CO₂).
- Reduce **olores**, moscas y contaminación de ríos y acuíferos.
- Produce **fertilizante** y ahorra leña o gas.

## Rellenos sanitarios
La basura enterrada se descompone y produce **biogás de relleno**. En lugar de dejarlo escapar, se capta con pozos y tuberías y se quema en motores para generar electricidad. Varias ciudades de México lo hacen.

## Respuesta a la pregunta
Sí: en un biodigestor, el estiércol produce biogás para cocinar o generar electricidad, y además fertilizante, con menos olores y contaminación.`,
      idea: "La biomasa es materia orgánica que guarda energía solar. Puede quemarse, gasificarse o digerirse sin oxígeno para producir biogás (metano + CO₂). Un biodigestor convierte estiércol y residuos en energía y fertilizante y evita emisiones de metano.",
      mx: "En México hay biodigestores en granjas porcinas y lecheras de Jalisco, Sonora, Yucatán y Guanajuato; los ingenios azucareros generan electricidad con bagazo; y en rellenos sanitarios como el de Monterrey (Salinas Victoria) se genera electricidad con biogás desde hace años.",
      exp: "e-biogas",
      vida: "Haz el experimento del [biogás en una botella](#/experimento/e-biogas) al aire libre y sin flamas. Anota cada día el tamaño del globo.",
      err: ["Pensar que toda biomasa es automáticamente sostenible.", "Acercar una flama a un experimento de biogás: el metano es inflamable.", "Creer que el biogás es lo mismo que el gas LP."],
      ejer: [["¿Qué gases forman el biogás?", "Sobre todo metano (50–70 %) y CO₂ (30–50 %)."], ["¿Qué sale de un biodigestor además del biogás?", "Biol o digestato, un fertilizante."], ["¿Por qué capturar el biogás de un relleno sanitario ayuda al clima?", "Porque evita que el metano escape a la atmósfera."]],
      quiz: [
        { t: "om", p: "La digestión anaerobia ocurre…", o: ["Sin oxígeno", "Con mucho oxígeno", "Con fuego", "Con electricidad"], c: 0, e: "Las bacterias trabajan sin aire." },
        { t: "om", p: "El principal gas combustible del biogás es…", o: ["Metano", "Oxígeno", "Hidrógeno", "Nitrógeno"], c: 0, e: "De 50 a 70 %." },
        { t: "vf", p: "Los ingenios azucareros pueden generar electricidad quemando bagazo de caña.", c: true, e: "Es biomasa." },
        { t: "om", p: "¿Qué beneficio NO da un biodigestor?", o: ["Producir petróleo", "Biogás", "Fertilizante", "Menos olores"], c: 0, e: "Produce biogás y fertilizante." },
        { t: "om", p: "La biomasa deja de ser sostenible cuando…", o: ["Se consume más rápido de lo que se regenera", "Se siembra de nuevo", "Se usa en un biodigestor", "Se recicla"], c: 0, e: "Por ejemplo, talar sin reforestar." }
      ],
      res: ["La biomasa guarda energía solar captada por fotosíntesis.", "Se aprovecha por combustión, gasificación, digestión o biocombustibles.", "El biogás es metano y CO₂; sirve para cocinar y generar electricidad.", "El biodigestor da energía y fertilizante a partir de residuos.", "Capturar biogás evita emisiones de metano."]
    },
    {
      id: "8-6", t: "Biocombustibles", d: "Etanol y biodiésel y su debate.", min: 30,
      preg: "Si se puede hacer combustible con maíz o caña, ¿por qué no reemplazamos toda la gasolina con biocombustibles?",
      obj: ["Describir cómo se producen el etanol y el biodiésel.", "Analizar sus ventajas y el debate sobre alimentos, suelo y emisiones."],
      txt: `Los **biocombustibles** son combustibles líquidos obtenidos de biomasa. Se usan sobre todo en el **transporte**, donde es difícil usar electricidad directamente (camiones, barcos, aviones).

## El etanol (bioetanol)
Es un alcohol que se obtiene **fermentando azúcares**:
- De **caña de azúcar** (Brasil es el gran productor).
- De **maíz** (Estados Unidos).
- De remolacha o sorgo.
Se mezcla con gasolina (por ejemplo, E10 = 10 % etanol) o se usa casi puro en autos «flex». Brasil usa etanol de caña desde los años setenta.

## El biodiésel
Se obtiene de **aceites vegetales** (soya, palma, colza, jatrofa) o de **grasas animales y aceite de cocina usado**, mediante una reacción química (transesterificación). Se mezcla con el diésel o se usa puro en algunos motores.

## Biocombustibles avanzados
- **Etanol celulósico:** de rastrojo, madera o pastos, sin usar partes comestibles.
- **Diésel renovable (HVO)** y **combustible sostenible de aviación (SAF)** a partir de residuos y aceites usados.
- **Biocombustibles de algas** (en investigación).

## Ventajas
- Se pueden usar en motores y redes de distribución existentes.
- Pueden reducir emisiones frente a los combustibles fósiles, sobre todo los hechos con **residuos**.
- Útiles para sectores difíciles de electrificar, como la aviación.

## El debate
1. **Alimentos contra combustible:** usar maíz, soya o caña para combustible compite con la producción de alimentos y puede subir sus precios. Este es un tema sensible en México, donde el maíz es base de la alimentación.
2. **Uso de suelo y deforestación:** la expansión de cultivos de palma o soya ha causado deforestación de selvas en algunos países, lo que libera mucho CO₂ y destruye biodiversidad.
3. **Balance de emisiones:** si se cuentan los fertilizantes, la maquinaria, el agua y el cambio de uso del suelo, algunos biocombustibles reducen poco las emisiones o incluso las aumentan. El etanol de caña en Brasil y el biodiésel de aceite usado tienen buenos balances; el etanol de maíz, menos.
4. **Agua:** algunos cultivos necesitan mucho riego.

## Respuesta a la pregunta
Porque no hay suficiente tierra para producir todo el combustible sin afectar los alimentos y los bosques, y porque no todos los biocombustibles reducen mucho las emisiones. Tienen sentido sobre todo los hechos con **residuos** y para usos difíciles de electrificar; para autos, la electricidad renovable suele ser más eficiente.

## Comparación de eficiencia
Un campo con paneles solares produce, por hectárea, decenas de veces más energía útil para mover un auto eléctrico que la misma hectárea sembrada de maíz para etanol.`,
      idea: "El etanol (de azúcares) y el biodiésel (de aceites) sustituyen parte de la gasolina y el diésel. Su debate: competencia con los alimentos, deforestación y balance de emisiones. Los mejores son los hechos con residuos y para usos difíciles de electrificar, como la aviación.",
      mx: "En México el maíz es la base de la alimentación, por eso el uso de maíz para etanol ha sido muy debatido y está restringido. Hay producción de biodiésel a partir de aceite de cocina usado y proyectos con caña, sorgo y jatrofa. Revisa la regulación vigente de bioenergéticos.",
      vida: "Investiga si en tu ciudad hay programas de recolección de aceite de cocina usado para hacer biodiésel. ¿Por qué es mejor reciclarlo que tirarlo al drenaje?",
      err: ["Pensar que todos los biocombustibles son igual de buenos para el clima.", "Olvidar el cambio de uso del suelo al calcular las emisiones.", "Tirar aceite de cocina al drenaje: contamina el agua; se puede reciclar."],
      ejer: [["¿De qué se obtiene el etanol?", "De fermentar azúcares de caña, maíz, remolacha o sorgo."], ["¿De qué se puede hacer biodiésel?", "De aceites vegetales, grasas animales o aceite de cocina usado."], ["¿Qué es el debate «alimentos contra combustible»?", "La competencia por la tierra y los cultivos entre producir comida y producir combustible."]],
      quiz: [
        { t: "om", p: "El etanol se produce…", o: ["Fermentando azúcares", "Quemando carbón", "Con paneles", "Con viento"], c: 0, e: "De caña, maíz, remolacha o sorgo." },
        { t: "om", p: "El biodiésel se puede hacer con…", o: ["Aceite de cocina usado", "Arena", "Agua de mar", "Silicio"], c: 0, e: "También con aceites vegetales y grasas." },
        { t: "vf", p: "Todos los biocombustibles reducen mucho las emisiones.", c: false, e: "Depende de cómo se producen y del cambio de uso del suelo." },
        { t: "om", p: "Un sector donde los biocombustibles son útiles es…", o: ["La aviación", "La iluminación de casas", "Los celulares", "Los refrigeradores"], c: 0, e: "Es difícil de electrificar." },
        { t: "om", p: "El principal país productor de etanol de caña es…", o: ["Brasil", "Islandia", "Noruega", "Japón"], c: 0, e: "Desde los años setenta." }
      ],
      res: ["Los biocombustibles son combustibles líquidos de biomasa.", "El etanol viene de azúcares; el biodiésel, de aceites y grasas.", "Hay biocombustibles avanzados de residuos y para aviación.", "El debate incluye alimentos, deforestación, agua y emisiones.", "Los mejores usan residuos y sirven donde no se puede electrificar."]
    },
    {
      id: "8-7", t: "Energía del mar", d: "Mareas, olas, corrientes y gradiente térmico; potencial en el Golfo de California.", min: 30,
      preg: "En el Golfo de California la marea sube y baja varios metros cada día. ¿Se podría aprovechar ese movimiento?",
      obj: ["Describir las formas de energía del mar: mareas, olas, corrientes y gradiente térmico.", "Evaluar su estado de desarrollo y su potencial en México."],
      txt: `Los océanos guardan enormes cantidades de energía en movimiento y en calor. Aunque su potencial es grande, la mayoría de estas tecnologías todavía están en **desarrollo o en etapa piloto**.

## 1. Energía mareomotriz (mareas)
Las **mareas** son subidas y bajadas del nivel del mar causadas por la atracción de la **Luna** (y en menor medida del Sol). Ocurren dos veces al día, de forma muy **predecible**.
- **Presa de marea:** una barrera en una bahía o estuario con turbinas; el agua pasa al subir y al bajar la marea. La central de **La Rance** (Francia, 1966, 240 MW) y la de **Sihwa** (Corea del Sur, 254 MW) son las más grandes.
- **Turbinas de corriente de marea:** como aerogeneradores submarinos, en estrechos donde la marea crea corrientes fuertes (Escocia, Canadá).
Ventaja: es predecible. Retos: pocos lugares con mareas grandes, impacto en estuarios y alto costo.

## 2. Energía undimotriz (olas)
Las **olas** las forma el viento al soplar sobre el mar. Dispositivos flotantes, columnas de agua oscilante o «serpientes» articuladas convierten su movimiento en electricidad. Hay muchos diseños en prueba, pero ninguno es todavía comercial a gran escala: el mar es un ambiente muy duro (tormentas, corrosión).

## 3. Corrientes oceánicas
Grandes corrientes como la **Corriente del Golfo** o la de **Yucatán** mueven agua de forma constante. Se estudian turbinas ancladas en el fondo para aprovecharlas.

## 4. Gradiente térmico oceánico (OTEC)
En mares tropicales, la superficie está a 25–29 °C y a 1 000 m de profundidad el agua está a unos 4–5 °C. Con esa diferencia de unos **20 °C** se puede hacer funcionar un ciclo térmico (parecido al binario de la geotermia). Además, el agua profunda fría sirve para aire acondicionado y acuicultura. Hay plantas piloto en Hawái y Japón.

## 5. Gradiente salino
Donde un río de agua dulce llega al mar, la diferencia de salinidad se puede aprovechar con membranas (ósmosis). Está en investigación.

## El potencial en México
- **Golfo de California:** en su parte norte (Alto Golfo, cerca de San Felipe y Puerto Peñasco) las mareas pueden superar 6 a 7 m, de las más grandes del mundo.
- **Canal de Cozumel y Caribe:** la Corriente de Yucatán es fuerte y constante.
- **Costas del Pacífico y del Golfo de México:** oleaje aprovechable.
- **Mares tropicales profundos** cerca de la costa para OTEC.
El **CEMIE-Océano** (Centro Mexicano de Innovación en Energía del Océano), con universidades mexicanas, ha estudiado este potencial y probado prototipos.

## Respuesta a la pregunta
Sí, las mareas del Alto Golfo de California tienen gran potencial, pero la tecnología aún es cara y hay que proteger ecosistemas muy valiosos, como el hábitat de la vaquita marina.`,
      idea: "El mar ofrece energía de mareas (predecible), olas, corrientes y diferencia de temperatura (OTEC). La mayoría de estas tecnologías siguen en desarrollo. México tiene potencial en las mareas del Alto Golfo de California y en la Corriente de Yucatán.",
      mx: "El Alto Golfo de California es una reserva de la biosfera y hábitat de la vaquita marina, en peligro crítico de extinción. Cualquier proyecto de energía del mar ahí requeriría estudios ambientales muy rigurosos.",
      vida: "Busca la tabla de mareas de San Felipe (Baja California) y la de un puerto del Golfo de México. Compara la diferencia entre la marea alta y la baja.",
      err: ["Pensar que la energía del mar ya es común y barata.", "Confundir la energía de las olas (viento) con la de las mareas (Luna).", "Ignorar los impactos en ecosistemas marinos y costeros."],
      ejer: [["¿Qué causa las mareas?", "Sobre todo la atracción de la Luna."], ["¿Qué es la OTEC?", "La conversión de la diferencia de temperatura entre el agua superficial y la profunda en electricidad."], ["¿Dónde tiene México mareas muy grandes?", "En el Alto Golfo de California."]],
      quiz: [
        { t: "om", p: "La energía de las mareas es muy…", o: ["Predecible", "Aleatoria", "Escasa en todos lados", "Contaminante"], c: 0, e: "Sigue los ciclos de la Luna." },
        { t: "om", p: "Las olas se forman principalmente por…", o: ["El viento", "La Luna", "Los volcanes", "Los peces"], c: 0, e: "El viento sopla sobre el mar." },
        { t: "vf", p: "La mayoría de las tecnologías de energía del mar están todavía en desarrollo.", c: true, e: "Solo algunas centrales de marea son comerciales." },
        { t: "num", p: "Si el agua de la superficie está a 27 °C y la profunda a 5 °C, ¿cuál es la diferencia de temperatura?", r: 22, u: "°C", e: "27 − 5 = 22 °C." },
        { t: "om", p: "¿Qué corriente marina fuerte pasa cerca de Cozumel?", o: ["La Corriente de Yucatán", "La Corriente de Humboldt", "El río Grijalva", "La Corriente de Alaska"], c: 0, e: "Es constante y fuerte." }
      ],
      res: ["El mar ofrece energía de mareas, olas, corrientes y temperatura.", "Las mareas son predecibles; hay pocas centrales comerciales.", "Olas, corrientes y OTEC están en desarrollo.", "México tiene potencial en el Golfo de California y el Caribe.", "Hay que proteger ecosistemas marinos muy valiosos."]
    },
    {
      id: "8-8", t: "Comparar las renovables", d: "Costo nivelado (LCOE), factor de planta, uso de suelo, empleo, emisiones de ciclo de vida.", min: 40, e: true,
      preg: "Si tuvieras que elegir con qué fuente abastecer una nueva ciudad, ¿cómo compararías la solar, la eólica, la geotérmica y el gas de forma justa?",
      obj: ["Calcular e interpretar el costo nivelado de la energía (LCOE).", "Comparar las fuentes con varios criterios: costo, factor de planta, emisiones, suelo, agua y firmeza."],
      txt: `No existe la fuente «perfecta». Para comparar hay que usar **varios criterios** a la vez.

## El costo nivelado de la energía (LCOE)
El **LCOE** es el costo promedio de cada kWh a lo largo de toda la vida de una central. Incluye:
- La **inversión** inicial (construcción).
- La **operación y mantenimiento** cada año.
- El **combustible** (cero en solar, eólica, hidro y geotermia).
- El **costo del dinero** (tasa de descuento) y la **vida útil**.
Y lo divide entre toda la energía que producirá.

Una forma simplificada:
> **LCOE ≈ (inversión × FRC + O&M anual) ÷ energía anual**

donde el **factor de recuperación de capital** FRC = r(1+r)ⁿ ÷ [(1+r)ⁿ − 1], con r = tasa de descuento y n = años de vida. La calculadora [C15](#/calculadora/C15) hace la cuenta.

## LCOE de referencia (mundo, orden de magnitud)
Según IRENA y Lazard, en años recientes y para proyectos nuevos de gran escala:
| Fuente | LCOE aproximado (USD por MWh) |
|---|---|
| Solar a gran escala | 30 – 60 |
| Eólica en tierra | 30 – 60 |
| Geotérmica | 60 – 100 |
| Hidroeléctrica | 40 – 100 (muy variable) |
| Ciclo combinado de gas | 45 – 100 (depende del precio del gas) |
| Carbón | 70 – 150 |
| Eólica marina | 70 – 130 |
| Nuclear nueva | 120 – 200 |
Estos valores cambian cada año y dependen mucho del país: úsalos solo como orden de magnitud.

## Lo que el LCOE no dice
- **Firmeza:** la solar y la eólica son variables; para cubrir la demanda todo el tiempo necesitan almacenamiento o respaldo, que tiene su costo.
- **Ubicación y red:** a veces el mejor sitio está lejos y hay que construir líneas.
- **Riesgo de precio:** el gas puede subir mucho; el sol y el viento no tienen ese riesgo.

## Otros criterios
| Criterio | Solar | Eólica | Geotérmica | Hidro (presa) | Gas |
|---|---|---|---|---|---|
| Emisiones de ciclo de vida (g CO₂/kWh) | 20 – 50 | 10 – 15 | 10 – 40 | 4 – 30 | 400 – 500 |
| Factor de planta | 20 – 30 % | 25 – 45 % | 75 – 90 % | 30 – 60 % | 50 – 70 % |
| Firme | No | No | Sí | Sí | Sí |
| Uso de agua | Muy bajo | Casi nulo | Medio | Evaporación | Alto (enfriamiento) |
| Uso de suelo | Medio | Bajo (compartido) | Bajo | Alto (embalse) | Bajo (más extracción) |
| Tiempo de construcción | Meses | 1–2 años | 3–7 años | 5–10 años | 2–4 años |

## La respuesta: una mezcla
La solución más común es una **mezcla**: mucha solar y eólica (baratas), con geotérmica, hidroeléctrica, almacenamiento y algo de respaldo para dar firmeza, más redes fuertes y gestión de la demanda.`,
      idea: "Para comparar fuentes se usa el LCOE (costo por kWh en toda la vida), junto con emisiones, factor de planta, firmeza, agua, suelo y tiempo de construcción. La solar y la eólica son las más baratas; la geotérmica y la hidro aportan firmeza: lo mejor es una mezcla.",
      mx: "En las subastas eléctricas de México de 2016–2017 se ofrecieron precios para solar y eólica de alrededor de 20 USD por MWh, entre los más bajos del mundo en su momento, gracias al excelente recurso del país. Las cifras actuales deben verificarse con SENER, IRENA o Lazard.",
      vig: "los costos nivelados cambian cada año; consulta IRENA o Lazard",
      form: [["FRC = r(1+r)ⁿ ÷ [(1+r)ⁿ − 1]", "Factor de recuperación de capital."], ["LCOE ≈ (inversión × FRC + O&M) ÷ energía anual", "Costo nivelado simplificado."]],
      ej: { enun: "Un parque cuesta 16 000 $ por kW, su O&M es de 300 $ por kW al año, su factor de planta es 25 %, dura 30 años y la tasa es 8 %. ¿Cuál es su LCOE?", pasos: ["FRC = 0,08 × 1,08³⁰ ÷ (1,08³⁰ − 1) ≈ 0,0888.", "Costo anual por kW = 16 000 × 0,0888 + 300 = 1 721 $.", "Energía por kW al año = 8 760 × 0,25 = 2 190 kWh.", "LCOE = 1 721 ÷ 2 190 ≈ 0,79 $/kWh."], res: "Unos 0,79 $ por kWh (≈ 40 a 45 USD por MWh, según el tipo de cambio)." },
      calc: "C15", sim: "S10",
      vida: "Usa [C15](#/calculadora/C15) para comparar la solar, la eólica y la geotérmica con los valores de referencia. Luego cambia la tasa de descuento de 8 a 12 %: ¿cuál se encarece más y por qué?",
      err: ["Comparar fuentes solo por su costo de construcción.", "Usar el LCOE como único criterio sin considerar la firmeza.", "Tomar valores de LCOE de otro país o de hace muchos años como exactos."],
      ejer: [["¿Qué incluye el LCOE?", "Inversión, operación y mantenimiento, combustible, costo del dinero y vida útil, dividido entre la energía producida."], ["¿Qué fuentes renovables son firmes?", "La geotérmica, la hidroeléctrica con embalse y la bioenergía."], ["¿Por qué se encarecen más las renovables con una tasa de descuento alta?", "Porque casi todo su costo es la inversión inicial."]],
      quiz: [
        { t: "om", p: "El LCOE mide…", o: ["El costo promedio de cada kWh en toda la vida de la central", "La potencia máxima", "Las emisiones", "El número de empleos"], c: 0, e: "Costo nivelado de la energía." },
        { t: "om", p: "¿Qué fuentes suelen tener el LCOE más bajo para proyectos nuevos?", o: ["Solar y eólica en tierra", "Nuclear nueva", "Eólica marina", "Carbón"], c: 0, e: "Según IRENA y Lazard." },
        { t: "vf", p: "El LCOE incluye el costo del almacenamiento necesario para que la solar cubra la noche.", c: false, e: "Es una de sus limitaciones." },
        { t: "om", p: "¿Qué fuente usa menos agua para generar?", o: ["Eólica", "Ciclo combinado de gas", "Carbón", "Nuclear"], c: 0, e: "Casi no usa agua." },
        { t: "om", p: "La mejor estrategia para una red limpia es…", o: ["Una mezcla de fuentes con almacenamiento y redes", "Una sola fuente", "Solo gas", "Solo carbón"], c: 0, e: "Cada fuente aporta algo distinto." }
      ],
      res: ["El LCOE es el costo por kWh en toda la vida de la central.", "Solar y eólica tienen hoy los LCOE más bajos.", "El LCOE no incluye la firmeza ni el respaldo.", "También hay que comparar emisiones, agua, suelo y tiempo de construcción.", "La mejor solución es una mezcla de fuentes."],
      fue: ["IRENA, Costos de generación de energía renovable (informe anual)", "Lazard, Levelized Cost of Energy+"]
    }
  ]
});
