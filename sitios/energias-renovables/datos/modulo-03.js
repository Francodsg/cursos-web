// M3. Del Sol a la electricidad
registrarModulo({
  id: "m3", n: 3, nivel: 2, titulo: "Del Sol a la electricidad", quizMin: 30, quizN: 20, minEsperado: 380,
  objetivo: "Explicar paso a paso cómo la luz se convierte en corriente eléctrica, calcular el recurso solar de un lugar y entender el efecto de los ángulos, las sombras y la temperatura.",
  clave: "sol radiacion irradiancia horas solares pico efecto fotovoltaico celda silicio union pn curva iv sombras",
  actividades: ["Medir Voc e Isc de un minipanel con distintas condiciones de luz ([experimento](#/experimento/e-sombra-mano)).", "Comprobar el efecto de la inclinación ([experimento](#/experimento/e-inclinacion)) y compararlo con la simulación [S3](#/simulacion/S3).", "Ver en [S6](#/simulacion/S6) cómo una sola celda sombreada afecta a todo el panel."],
  ejemplos: ["En Hermosillo (≈ 6,2 HSP), cada kWp produce cerca de 1 800 kWh al año; en Villahermosa (≈ 4,8 HSP), cerca de 1 400.", "Un panel de 550 W a 65 °C con coeficiente −0,3 %/°C entrega unos 484 W."],
  sims: ["S3", "S4", "S5", "S6"], calcs: ["C5"], gen: ["produccion", "conversion"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min) con preguntas numéricas de producción y de señalar partes. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena lo que pasa dentro de una celda solar.", o: ["Un fotón llega a la celda", "El fotón libera un electrón y deja un hueco", "El campo de la unión PN separa el electrón y el hueco", "Los electrones salen por los contactos metálicos", "Circulan por el circuito externo y hacen trabajo"], e: "Luz → par electrón-hueco → separación en la unión PN → corriente.", lec: "3-7" },
    { t: "om", p: "Si la irradiancia baja a la mitad, la corriente de un panel…", o: ["Baja casi a la mitad", "Se duplica", "No cambia", "Se vuelve cero"], c: 0, e: "La corriente es casi proporcional a la luz; el voltaje cambia poco.", lec: "3-8" },
    { t: "vf", p: "En México conviene orientar los paneles hacia el sur.", c: true, e: "Porque el país está al norte del ecuador y el Sol pasa por el sur la mayor parte del año.", lec: "3-5" }
  ],
  lecciones: [
    {
      id: "3-1", t: "El Sol, una fábrica de energía", d: "Fusión nuclear y cuánta energía llega a la Tierra.", min: 30,
      preg: "La luz que ves en este momento salió del Sol hace unos 8 minutos. ¿Qué pasó en el Sol para producirla?",
      obj: ["Explicar cómo produce energía el Sol mediante la fusión nuclear.", "Comparar la energía solar que llega a la Tierra con la que consume la humanidad."],
      txt: `El Sol es una estrella mediana formada sobre todo por **hidrógeno** y **helio**. En su núcleo, la temperatura es de unos **15 millones de grados** y la presión es enorme. En esas condiciones, los núcleos de hidrógeno chocan con tanta fuerza que se **fusionan** y forman helio. En cada fusión, una pequeña parte de la masa desaparece y se convierte en energía, según la famosa fórmula de Einstein **E = m·c²**.

## Cuánta energía produce
El Sol convierte cada segundo unos **4 millones de toneladas** de masa en energía. Esa energía tarda miles de años en salir del interior hasta la superficie, y luego viaja por el espacio como **radiación electromagnética** (luz visible, infrarroja y ultravioleta) a 300 000 km por segundo. Llega a la Tierra en unos **8 minutos y 20 segundos**.

## Lo que llega a la Tierra
Fuera de la atmósfera, cada metro cuadrado perpendicular a los rayos del Sol recibe unos **1 361 W**: es la **constante solar**. Al atravesar la atmósfera, parte de esa luz se refleja, se absorbe o se dispersa, y al mediodía de un día despejado llegan al suelo cerca de **1 000 W por metro cuadrado**. Ese valor, 1 000 W/m², es el que se usa para probar los paneles.

## Una cantidad gigantesca
En **una hora**, la Tierra recibe del Sol aproximadamente la misma energía que toda la humanidad consume en **un año**. Incluso aprovechando solo una pequeñísima fracción, la energía solar podría cubrir todas nuestras necesidades. El reto no es la cantidad, sino captarla, guardarla y llevarla a donde se necesita.

## El Sol es el origen de casi todo
- La **luz** se aprovecha con paneles y calentadores.
- El calentamiento desigual del aire produce el **viento**.
- La evaporación y la lluvia alimentan los **ríos y presas**.
- Las plantas guardan la energía solar en la **biomasa**.
- Incluso el **petróleo, el gas y el carbón** son energía solar guardada hace millones de años.

## ¿Se acabará el Sol?
El Sol lleva unos 4 600 millones de años brillando y le quedan alrededor de 5 000 millones más. Para nosotros, es una fuente **inagotable**.

## Fusión en la Tierra
Los científicos intentan reproducir la fusión en reactores en la Tierra (por ejemplo, el proyecto internacional ITER). Sería una fuente enorme y limpia, pero todavía no produce electricidad de forma comercial (lección 13.6).`,
      idea: "El Sol produce energía fusionando hidrógeno en helio. Al suelo llegan unos 1 000 W/m² en un mediodía despejado, y en una hora la Tierra recibe la energía que la humanidad usa en un año.",
      mx: "México está en una franja privilegiada del planeta, entre unos 14° y 33° de latitud norte, con muchos días despejados. Por eso gran parte del país recibe más energía solar por metro cuadrado que Alemania, uno de los países con más paneles del mundo.",
      form: [["E = m · c²", "Energía equivalente a una masa (c = velocidad de la luz)."], ["Constante solar ≈ 1 361 W/m²", "Potencia solar fuera de la atmósfera."]],
      vida: "Calcula: si un techo de 50 m² recibe 1 000 W/m² al mediodía, ¿cuánta potencia solar le llega? (50 kW). Compara con la potencia que pide tu casa (2 a 5 kW).",
      err: ["Pensar que el Sol «quema» combustible como una fogata: su energía viene de la fusión nuclear.", "Creer que en la superficie llegan los 1 361 W/m² de la constante solar: la atmósfera reduce esa cifra.", "Pensar que la energía solar es escasa: el reto es captarla y almacenarla."],
      ejer: [["¿Cuánto tarda la luz del Sol en llegar a la Tierra?", "Unos 8 minutos y 20 segundos."], ["¿Qué potencia llega por m² al suelo en un mediodía despejado?", "Unos 1 000 W/m²."], ["¿Qué elementos se fusionan en el Sol?", "Hidrógeno, que forma helio."]],
      quiz: [
        { t: "om", p: "¿Cómo produce energía el Sol?", o: ["Por fusión nuclear de hidrógeno en helio", "Quemando carbón", "Por fisión de uranio", "Con reacciones químicas de oxígeno"], c: 0, e: "La fusión convierte una parte de la masa en energía." },
        { t: "om", p: "¿Cuánta potencia solar llega al suelo al mediodía despejado?", o: ["≈ 1 000 W/m²", "≈ 10 W/m²", "≈ 1 000 000 W/m²", "Nada"], c: 0, e: "Es el valor de referencia para probar paneles." },
        { t: "vf", p: "En una hora la Tierra recibe del Sol tanta energía como la humanidad usa en un año.", c: true, e: "El problema no es la cantidad, sino captarla." },
        { t: "num", p: "Si a un techo de 30 m² llegan 1 000 W/m², ¿cuántos kW de luz recibe?", r: 30, u: "kW", e: "30 × 1 000 = 30 000 W = 30 kW." },
        { t: "om", p: "¿Cuál de estas energías NO viene originalmente del Sol?", o: ["La geotérmica", "La eólica", "La hidráulica", "El petróleo"], c: 0, e: "La geotermia viene del calor interno de la Tierra." }
      ],
      res: ["El Sol produce energía por fusión de hidrógeno en helio.", "La luz tarda unos 8 minutos en llegar a la Tierra.", "Fuera de la atmósfera llegan 1 361 W/m²; al suelo, unos 1 000 W/m².", "En una hora llega la energía que usamos en un año.", "Casi todas las fuentes de energía vienen del Sol."]
    },
    {
      id: "3-2", t: "La radiación solar", d: "Espectro, fotones, radiación directa, difusa y reflejada (albedo).", min: 35, e: true,
      preg: "Si un día está totalmente nublado y no ves el Sol, ¿por qué de todos modos hay luz?",
      obj: ["Describir el espectro solar y la idea de fotón.", "Distinguir la radiación directa, la difusa y la reflejada, y su importancia para los paneles."],
      txt: `La luz del Sol es **radiación electromagnética**: ondas de energía que viajan por el espacio. Se clasifican por su **longitud de onda**.

## El espectro solar
| Tipo | Longitud de onda | % aproximado de la energía solar | Ejemplo |
|---|---|---|---|
| Ultravioleta | menos de 400 nm | ≈ 7 % | Broncea y quema la piel |
| Visible | 400 – 700 nm | ≈ 43 % | Los colores del arcoíris |
| Infrarroja | más de 700 nm | ≈ 50 % | El calor que sientes |

(Un nanómetro, nm, es una millonésima de milímetro.) Un panel de silicio aprovecha el visible y parte del infrarrojo cercano; los calentadores solares aprovechan también el infrarrojo.

## Los fotones
[Albert Einstein](#/personajes/einstein) explicó en 1905 que la luz también se comporta como **paquetes de energía**, los **fotones**. La energía de cada fotón depende de su color: un fotón azul (onda corta) tiene más energía que uno rojo (onda larga). Esta idea es la clave para entender la celda solar (lección 3.7): un fotón solo puede liberar un electrón del silicio si tiene energía suficiente.

## Tres formas en que llega la luz
1. **Radiación directa:** llega en línea recta desde el disco solar. Es la que proyecta sombras nítidas. En un día despejado puede ser 80 a 90 % del total.
2. **Radiación difusa:** la luz que se dispersa en el aire, el polvo y las nubes, y llega desde todo el cielo. Por eso hay luz en un día nublado o a la sombra. En días muy nublados, casi toda la luz es difusa.
3. **Radiación reflejada:** la que rebota en el suelo, los edificios o el agua. La fracción que refleja una superficie se llama **albedo**: la nieve refleja 80 a 90 %, el pasto 20 a 25 %, el asfalto 5 a 10 %.

La suma de las tres sobre una superficie es la **radiación global**.

## Qué significa para los paneles
- Con nubes ligeras, un panel produce de 50 a 80 % de lo normal; con nubes muy densas, de 10 a 30 %, gracias a la difusa.
- Los paneles **bifaciales** captan también la luz reflejada por detrás: rinden más sobre suelos claros.
- Los **concentradores solares** (lección 5.5) solo aprovechan la directa, por eso se construyen en desiertos muy despejados.

## La atmósfera filtra
Cuando el Sol está bajo (mañana y tarde), la luz atraviesa más aire y se debilita más: por eso al amanecer el Sol se ve rojizo y los paneles producen poco. Al mediodía la luz recorre el camino más corto.`,
      idea: "La luz solar es ultravioleta, visible e infrarroja, y viaja en fotones cuya energía depende del color. Llega como radiación directa, difusa y reflejada; gracias a la difusa, los paneles producen aunque esté nublado.",
      mx: "En la península de Yucatán y las costas del Golfo hay más humedad y nubes, así que la radiación difusa pesa más que en los desiertos de Sonora y Chihuahua, donde la directa domina casi todo el año.",
      sim: "S4",
      vida: "Mide la corriente de un minipanel al sol directo, a la sombra de un árbol y bajo un cielo nublado ([experimento](#/experimento/e-sombra-mano)). Calcula qué porcentaje produce en cada caso.",
      err: ["Pensar que sin sol directo no hay producción.", "Creer que el calor (infrarrojo) es lo que más usa un panel fotovoltaico: aprovecha sobre todo la luz visible.", "Olvidar la luz reflejada al elegir paneles bifaciales."],
      ejer: [["¿Qué porcentaje de la energía solar es luz visible?", "Alrededor de 43 %."], ["¿Qué tipo de radiación hay en un día totalmente nublado?", "Sobre todo difusa."], ["¿Qué tiene más energía: un fotón azul o uno rojo?", "El azul."]],
      quiz: [
        { t: "om", p: "La luz que llega desde todo el cielo, sin sombras nítidas, es la radiación…", o: ["Difusa", "Directa", "Reflejada", "Nuclear"], c: 0, e: "Se dispersa en el aire y las nubes." },
        { t: "om", p: "¿Qué superficie tiene mayor albedo?", o: ["Nieve", "Asfalto", "Pasto", "Agua oscura"], c: 0, e: "Refleja 80 a 90 % de la luz." },
        { t: "vf", p: "Un fotón azul tiene más energía que uno rojo.", c: true, e: "Su longitud de onda es más corta." },
        { t: "om", p: "Con nubes muy densas, un panel produce aproximadamente…", o: ["10 – 30 % de lo normal", "0 %", "100 %", "200 %"], c: 0, e: "Por la radiación difusa." },
        { t: "om", p: "¿Quién propuso que la luz viaja en fotones?", o: ["Albert Einstein", "Charles Brush", "Albert Betz", "Lester Pelton"], c: 0, e: "En 1905, al explicar el efecto fotoeléctrico." }
      ],
      res: ["La luz solar es ultravioleta, visible e infrarroja.", "La luz viaja en fotones; el azul tiene más energía que el rojo.", "La radiación global es directa + difusa + reflejada.", "Gracias a la difusa, los paneles producen aunque esté nublado.", "El albedo indica cuánta luz refleja una superficie."]
    },
    {
      id: "3-3", t: "Irradiancia e irradiación", d: "W/m² frente a kWh/m²·día; los 1 000 W/m² de referencia.", min: 40, e: true,
      preg: "Un medidor marca «850 W/m²» al mediodía y un atlas solar dice «5,6 kWh/m² al día». ¿Son la misma cosa?",
      obj: ["Distinguir irradiancia (potencia por m²) de irradiación (energía por m²).", "Calcular la energía solar que recibe una superficie en un día."],
      txt: `Igual que distinguimos potencia de energía (lección 2.1), con la luz del Sol hay dos magnitudes distintas.

## Irradiancia: la «potencia» del Sol
La **irradiancia** es la potencia solar que llega a cada metro cuadrado en un instante. Se mide en **W/m²**.
- Al mediodía despejado: unos 1 000 W/m².
- Con nubes ligeras: 300 a 700 W/m².
- Muy nublado: 50 a 200 W/m².
- De noche: 0.
Cambia todo el tiempo: con la hora, las nubes y la estación. Se mide con un **piranómetro**.

## Irradiación: la «energía» del Sol
La **irradiación** es la energía solar acumulada en un metro cuadrado durante un tiempo. Se mide en **kWh/m²** por día, por mes o por año. Es el «área bajo la curva» de la irradiancia a lo largo del día. En gran parte de México va de **4,5 a 6,5 kWh/m² al día** en promedio anual.

## Respuesta a la pregunta
No son lo mismo: los **850 W/m²** son la irradiancia de ese instante; los **5,6 kWh/m²·día** son la irradiación promedio que se acumula en un día completo.

## Las condiciones estándar de prueba
Para poder comparar paneles, todos se prueban en las mismas **condiciones estándar de prueba (STC)**:
- Irradiancia: **1 000 W/m²**.
- Temperatura de la celda: **25 °C**.
- Espectro de luz equivalente al que llega después de atravesar 1,5 veces la atmósfera (AM 1,5).
La potencia que se obtiene en esas condiciones es la **potencia pico (Wp)** del panel. Un panel de 550 Wp entrega 550 W solo si recibe 1 000 W/m² y la celda está a 25 °C.

## Del Sol al panel
Si un panel de 2,5 m² tiene 22 % de eficiencia y recibe 1 000 W/m²:
- Luz que recibe: 1 000 × 2,5 = 2 500 W.
- Potencia eléctrica: 2 500 × 0,22 = **550 W**.
Si la irradiancia baja a 500 W/m², la potencia baja a unos 275 W.

## La energía de un día
Si en un día la irradiación es de 5,5 kWh/m², ese mismo panel recibe 5,5 × 2,5 = 13,75 kWh de luz y entrega unos 13,75 × 0,22 ≈ **3 kWh** de electricidad (antes de otras pérdidas). Esa cuenta es la base para dimensionar un sistema.`,
      idea: "Irradiancia (W/m²) es la potencia solar en un instante; irradiación (kWh/m²) es la energía acumulada en un día o un año. Los paneles se prueban a 1 000 W/m² y 25 °C (STC), y su potencia en esas condiciones es la potencia pico.",
      mx: "Los atlas solares (AZEL de SENER, Global Solar Atlas) dan la irradiación promedio de cada punto de México. En el noroeste supera 6 kWh/m²·día; en el sureste húmedo ronda 4,5 a 5.",
      form: [["P panel = G × A × η", "Potencia de un panel: irradiancia × área × eficiencia."], ["E día = H × A × η", "Energía diaria: irradiación diaria × área × eficiencia."]],
      ej: { enun: "Un panel de 2,2 m² y 21 % de eficiencia recibe una irradiación de 6 kWh/m² en un día. ¿Cuánta energía produce (sin otras pérdidas)?", pasos: ["Luz recibida = 6 kWh/m² × 2,2 m² = 13,2 kWh.", "Electricidad = 13,2 × 0,21 = 2,77 kWh."], res: "Unos 2,8 kWh en el día, antes de pérdidas por calor, cables e inversor." },
      vida: "Busca en el Global Solar Atlas o en el atlas AZEL tu ciudad y anota su irradiación diaria promedio. ¿Cuánto produciría al día un panel de 2,5 m² y 22 % de eficiencia?",
      err: ["Confundir W/m² con kWh/m².", "Creer que un panel de 550 W siempre entrega 550 W: eso es en condiciones estándar de prueba.", "Olvidar que la irradiancia cambia en cada instante."],
      ejer: [["¿Qué mide un piranómetro?", "La irradiancia (W/m²)."], ["¿Cuáles son las condiciones estándar de prueba?", "1 000 W/m², 25 °C de celda y espectro AM 1,5."], ["Un panel de 2 m² y 20 % recibe 800 W/m². ¿Potencia?", "800 × 2 × 0,2 = 320 W."]],
      quiz: [
        { t: "om", p: "La irradiancia se mide en…", o: ["W/m²", "kWh/m²", "°C", "kg"], c: 0, e: "Es potencia por unidad de área." },
        { t: "om", p: "La irradiación diaria se mide en…", o: ["kWh/m² al día", "W/m²", "V", "Hz"], c: 0, e: "Es energía por unidad de área." },
        { t: "num", p: "Un panel de 2,5 m² con 20 % de eficiencia recibe 1 000 W/m². ¿Qué potencia entrega en W?", r: 500, u: "W", e: "1 000 × 2,5 × 0,2 = 500 W." },
        { t: "vf", p: "Las condiciones estándar de prueba usan 1 000 W/m² y 25 °C.", c: true, e: "Así se comparan todos los paneles." },
        { t: "num", p: "Si un panel da 550 W a 1 000 W/m², ¿cuánto da aproximadamente a 600 W/m²?", r: 330, u: "W", e: "550 × 0,6 = 330 W (la potencia es casi proporcional a la irradiancia)." }
      ],
      res: ["Irradiancia = potencia solar por m² (W/m²).", "Irradiación = energía solar por m² en un tiempo (kWh/m²).", "En México la irradiación va de 4,5 a 6,5 kWh/m² al día.", "Los paneles se prueban a 1 000 W/m² y 25 °C (STC).", "Potencia del panel = irradiancia × área × eficiencia."]
    },
    {
      id: "3-4", t: "Horas solares pico y el recurso en México", d: "Tabla por estado, de unas 4,5 a 6,5 HSP; atlas solares.", min: 40, e: true,
      preg: "¿Cuántas «horas de sol» tiene tu ciudad? ¿Y por qué un instalador habla de «5,5 horas» si el Sol está en el cielo 12 horas?",
      obj: ["Explicar qué son las horas solares pico y por qué equivalen a la irradiación diaria.", "Estimar la producción anual de un sistema con las HSP de cada estado."],
      txt: `Aunque el Sol esté en el cielo unas 12 horas, no brilla con la misma fuerza todo ese tiempo: en la mañana y en la tarde la irradiancia es baja. Para simplificar los cálculos, los instaladores usan las **horas solares pico (HSP)**.

## Qué son las HSP
Las HSP son el número de horas que tendría que brillar el Sol a **1 000 W/m²** para entregar la misma energía que se recibe en todo el día.

> **HSP = irradiación diaria (kWh/m²) ÷ 1 kW/m²**

Por eso, numéricamente, **las HSP son iguales a la irradiación en kWh/m²·día**. Un lugar con 5,5 kWh/m²·día tiene 5,5 HSP. Es como «comprimir» toda la luz del día en un bloque de horas a plena potencia.

## Para qué sirven
Como los paneles se clasifican a 1 000 W/m² (su potencia pico), la cuenta queda muy sencilla:
> **Energía diaria ≈ kWp × HSP × PR**

El **PR** (rendimiento del sistema, *performance ratio*) toma en cuenta las pérdidas por temperatura, polvo, cables, inversor y sombras ligeras. En un sistema bien instalado ronda **0,75 a 0,85**; en este curso usamos **0,8**.

Un sistema de 4 kWp en un lugar con 5,5 HSP produce cada día unos 4 × 5,5 × 0,8 = **17,6 kWh**, y al año unos 17,6 × 365 ≈ **6 424 kWh**.

## Las HSP de México por estado (orientativas)
Los valores de la calculadora [C5](#/calculadora/C5) son promedios anuales aproximados para cada estado:
| Región | HSP típicas |
|---|---|
| Noroeste (Sonora, Baja California, BCS, Chihuahua) | 5,9 – 6,2 |
| Altiplano y Bajío (Jalisco, Zacatecas, Aguascalientes, Guanajuato, Durango) | 5,7 – 5,9 |
| Centro (CDMX, Edomex, Puebla, Hidalgo, Tlaxcala) | 5,3 – 5,4 |
| Noreste (Nuevo León, Tamaulipas) | 5,1 – 5,2 |
| Golfo y sureste húmedo (Veracruz, Tabasco, Chiapas) | 4,8 – 5,0 |

Dentro de un estado hay diferencias: la sierra, la costa y el valle no reciben lo mismo. Para un proyecto real, usa un **atlas solar** con tu ubicación exacta.

## Varían con la estación
En México suele haber más HSP en primavera (marzo a mayo, cielos despejados) y menos en la temporada de lluvias o en invierno en algunas zonas. El promedio anual es lo que se usa para dimensionar.

## Respuesta a la pregunta
El instalador habla de 5,5 «horas solares pico», no de horas de luz: es la energía de todo el día expresada como si el Sol brillara 5,5 horas a plena potencia.`,
      idea: "Las horas solares pico (HSP) son las horas equivalentes a 1 000 W/m² que recibe un lugar al día, iguales a su irradiación en kWh/m²·día. Energía diaria ≈ kWp × HSP × PR (PR ≈ 0,8).",
      mx: "México tiene entre unas 4,8 y 6,2 HSP de promedio anual según el estado, más que Alemania (≈ 2,8–3,2). Con 5,5 HSP, cada kWp instalado produce unos 1 600 kWh al año.",
      vig: "las HSP por estado son orientativas: verifica tu ubicación en un atlas solar",
      form: [["HSP = H (kWh/m²·día) ÷ 1 kW/m²", "Horas solares pico."], ["E día ≈ kWp × HSP × PR", "Producción diaria de un sistema."], ["E año ≈ kWp × HSP × 365 × PR", "Producción anual."]],
      ej: { enun: "¿Cuánto produce al año un sistema de 3 kWp en Jalisco (5,8 HSP) con PR de 0,8?", pasos: ["E año = kWp × HSP × 365 × PR.", "E = 3 × 5,8 × 365 × 0,8.", "E = 5 080,8 kWh."], res: "Unos 5 080 kWh al año, cerca de 847 kWh por bimestre." },
      calc: "C5",
      vida: "Abre la calculadora [C5](#/calculadora/C5), elige tu estado y anota cuántos kWh produce cada kWp al año. Compara con un estado del noroeste y uno del sureste.",
      err: ["Confundir HSP con las horas que el Sol está en el cielo.", "Usar las HSP del mejor mes en vez del promedio anual.", "Olvidar el rendimiento del sistema (PR) y sobreestimar la producción."],
      ejer: [["Si un lugar recibe 6 kWh/m² al día, ¿cuántas HSP tiene?", "6 HSP."], ["¿Cuánto produce al día un sistema de 5 kWp con 5 HSP y PR 0,8?", "5 × 5 × 0,8 = 20 kWh."], ["¿Qué incluye el PR?", "Pérdidas por temperatura, polvo, cables, inversor y sombras ligeras."]],
      quiz: [
        { t: "om", p: "Un lugar con 5,5 kWh/m²·día tiene…", o: ["5,5 HSP", "12 HSP", "55 HSP", "0,55 HSP"], c: 0, e: "Numéricamente son iguales." },
        { t: "num", p: "¿Cuántos kWh al día produce un sistema de 4 kWp con 6 HSP y PR = 0,8?", r: 19.2, u: "kWh", e: "4 × 6 × 0,8 = 19,2 kWh." },
        { t: "om", p: "¿Qué región de México tiene más HSP?", o: ["El noroeste", "El sureste húmedo", "Todas igual", "El Golfo"], c: 0, e: "Sonora y Baja California superan 6 HSP." },
        { t: "vf", p: "Para dimensionar se usa el promedio anual de HSP.", c: true, e: "Así se consideran todos los meses." },
        { t: "om", p: "Un PR de 0,8 significa que…", o: ["Se aprovecha el 80 % de la energía teórica", "El panel tiene 80 % de eficiencia", "Hay 80 paneles", "Sobra el 80 %"], c: 0, e: "Considera todas las pérdidas del sistema." }
      ],
      res: ["Las HSP son horas equivalentes a 1 000 W/m².", "HSP = irradiación diaria en kWh/m².", "Energía diaria ≈ kWp × HSP × PR.", "México tiene entre 4,8 y 6,2 HSP según el estado.", "Para un proyecto real usa un atlas solar con tu ubicación."],
      fue: ["Global Solar Atlas (Banco Mundial)", "SENER, Atlas Nacional de Zonas con Alto Potencial de Energías Limpias"]
    },
    {
      id: "3-5", t: "Inclinación, orientación y sombras", d: "Latitud, orientación al sur, trayectoria del Sol en el año.", min: 45, e: true,
      preg: "Tu techo es plano. ¿Pones los paneles acostados, parados o inclinados? ¿Y hacia dónde los apuntas?",
      obj: ["Explicar cómo cambia la trayectoria del Sol durante el día y el año.", "Elegir la inclinación y orientación adecuadas para un panel en México y reconocer las sombras críticas."],
      txt: `Un panel produce más cuando la luz le llega **perpendicular** (de frente). Si llega de lado, la misma luz se reparte en más superficie y el panel recibe menos energía.

## El Sol se mueve
- **Durante el día:** sale por el este, sube hasta su punto más alto al **mediodía solar** y se pone por el oeste.
- **Durante el año:** por la inclinación del eje de la Tierra (23,45°), el Sol del mediodía está más alto en verano y más bajo en invierno. Ese ángulo se llama **declinación**.
- **Según la latitud:** cuanto más al norte estás, más bajo pasa el Sol en invierno.

México está al norte del ecuador (entre unos 14° y 33° N), así que la mayor parte del año el Sol del mediodía pasa **hacia el sur**. En el sur del país, en pleno verano, puede pasar casi encima o ligeramente al norte.

## La orientación: hacia el sur
En México, la orientación óptima es **hacia el sur geográfico** (azimut 180°). Orientaciones al sureste o suroeste pierden poco (2 a 5 %). Hacia el este u oeste se pierde más (10 a 20 %), y hacia el norte se pierde mucho, sobre todo con inclinaciones grandes.

## La inclinación: cerca de la latitud
Para producir el **máximo en el año**, la regla práctica es inclinar el panel un ángulo parecido a la **latitud del lugar**:
- Mérida (≈ 21° N): unos 20°.
- Ciudad de México (≈ 19° N): unos 19°.
- Hermosillo (≈ 29° N): unos 27–29°.
Inclinar más favorece el invierno; menos, el verano. En techos con poca inclinación se aceptan ángulos de 10 a 15° para que la lluvia limpie el polvo; **nunca se ponen totalmente planos**, porque se acumula agua y suciedad.

## Las sombras
Las sombras son el enemigo número uno. En una cadena de paneles, una sombra en una sola celda puede reducir mucho la producción (lección 3.9). Hay que vigilar:
- Tinacos, antenas, chimeneas, pretiles y tendederos.
- Árboles (que crecen) y edificios vecinos (que se pueden construir).
- La sombra de una fila de paneles sobre la siguiente en invierno, cuando el Sol está bajo.

La regla práctica es que el área de paneles no tenga sombra entre **las 9 y las 15 horas** durante todo el año.

## Seguidores solares
En los grandes parques se usan **seguidores**: estructuras con motor que giran los paneles para seguir al Sol de este a oeste. Producen de 15 a 25 % más, pero cuestan más y requieren mantenimiento; en casas casi no se usan.

## Respuesta a la pregunta
En un techo plano se colocan inclinados con estructuras, apuntando al **sur**, con un ángulo cercano a la latitud (o de 10 a 15° si se quiere reducir la carga de viento), sin sombras entre las 9 y las 15 h.`,
      idea: "En México los paneles se orientan al sur con una inclinación parecida a la latitud del lugar, nunca totalmente planos, y sin sombras entre las 9 y las 15 h todo el año.",
      mx: "Por la latitud, en Chiapas o Yucatán la inclinación óptima ronda 15–21°; en Sonora o Chihuahua, 27–30°. En techos de lámina o losa con poca pendiente, muchos instaladores usan 10–15° para equilibrar producción, viento y costo de la estructura.",
      sim: "S3", exp: "e-inclinacion",
      vida: "Usa la simulación [S3](#/simulacion/S3): pon tu latitud y compara la luz que recibe el panel a las 12:00 en junio y en diciembre con inclinaciones de 0°, tu latitud y 60°. Luego haz el experimento de inclinación con el minipanel.",
      err: ["Orientar los paneles hacia el norte por estética o porque «ahí hay espacio».", "Poner los paneles completamente planos: acumulan agua y polvo.", "Revisar las sombras solo en verano: en invierno el Sol está más bajo y las sombras son más largas."],
      ejer: [["¿Hacia dónde se orientan los paneles en México?", "Hacia el sur geográfico."], ["¿Qué inclinación aproximada conviene en Guadalajara (≈ 20,7° N)?", "Alrededor de 20°."], ["¿Por qué las sombras son más largas en invierno?", "Porque el Sol pasa más bajo en el cielo."]],
      quiz: [
        { t: "om", p: "En México, la orientación óptima de un panel es…", o: ["Sur", "Norte", "Este", "Oeste"], c: 0, e: "El Sol pasa por el sur la mayor parte del año." },
        { t: "om", p: "La regla práctica para la inclinación es…", o: ["Un ángulo parecido a la latitud", "Siempre 90°", "Siempre 0°", "El doble de la latitud"], c: 0, e: "Maximiza la producción anual." },
        { t: "vf", p: "Un panel totalmente plano se limpia mejor con la lluvia.", c: false, e: "Acumula agua y polvo; conviene una inclinación mínima de 10–15°." },
        { t: "om", p: "Los seguidores solares…", o: ["Giran los paneles para seguir al Sol", "Limpian los paneles", "Guardan energía", "Convierten CD en CA"], c: 0, e: "Producen 15 a 25 % más." },
        { t: "om", p: "¿En qué horario no debe haber sombras sobre los paneles?", o: ["De 9 a 15 h", "De 20 a 22 h", "De 0 a 5 h", "No importa"], c: 0, e: "Es cuando se produce la mayor parte de la energía." }
      ],
      res: ["El Sol sale por el este, pasa por el sur y se pone por el oeste.", "En México los paneles se orientan al sur.", "Inclinación cercana a la latitud; nunca totalmente planos.", "Sin sombras entre las 9 y las 15 h todo el año.", "Los seguidores producen más, pero cuestan más."]
    },
    {
      id: "3-6", t: "Semiconductores y silicio", d: "Del cuarzo a la oblea; dopaje N y P.", min: 35,
      preg: "La arena de la playa y el chip de tu celular están hechos casi del mismo elemento. ¿Cuál es y por qué es tan especial?",
      obj: ["Explicar qué es un semiconductor y por qué el silicio se usa en las celdas solares.", "Describir el dopaje tipo N y tipo P y el proceso de fabricación de una celda."],
      txt: `Los materiales se pueden clasificar por qué tan fácil dejan pasar la electricidad:
- **Conductores** (cobre, aluminio): tienen electrones libres que se mueven con facilidad.
- **Aislantes** (vidrio, plástico): sus electrones están muy sujetos.
- **Semiconductores** (silicio, germanio): están en medio. Sus electrones están sujetos, pero con un poco de energía —calor o **luz**— algunos se liberan.

## El silicio
El **silicio** es el segundo elemento más abundante de la corteza terrestre, después del oxígeno. Está en la arena y el cuarzo como **dióxido de silicio (SiO₂)**. Cada átomo de silicio tiene **4 electrones** en su capa externa y se une a otros 4 átomos vecinos formando un cristal muy ordenado. Para liberar uno de esos electrones hace falta una energía de unos **1,12 electronvoltios (eV)**: justo la energía de los fotones de la luz visible y del infrarrojo cercano. Por eso el silicio es ideal para las celdas solares.

## El dopaje
El silicio puro conduce poco. Para fabricar una celda se le agregan cantidades pequeñísimas de otros elementos; a esto se le llama **dopaje**:
- **Tipo N (negativo):** se agrega **fósforo**, que tiene 5 electrones externos. Cuatro se usan para unirse al silicio y uno queda **libre**. El material tiene electrones de sobra.
- **Tipo P (positivo):** se agrega **boro**, que tiene 3 electrones externos. Queda un «hueco» donde falta un electrón. Un **hueco** se comporta como una carga positiva que se puede mover.

Al juntar una capa N y una capa P se forma la **unión PN**, el corazón de la celda (lección 3.7).

## De la arena al panel
1. Se calienta cuarzo con carbón a unos 2 000 °C para obtener silicio metalúrgico (≈ 98 % puro).
2. Se purifica químicamente hasta **99,9999 %** o más (silicio de grado solar).
3. Se funde y se forma un lingote: **monocristalino** (un solo cristal) o **policristalino** (muchos cristales).
4. El lingote se corta en **obleas** de unas 0,15 a 0,18 mm de espesor.
5. Se dopa, se le da textura para que refleje menos luz y se le pone una capa **antirreflejante** (por eso se ven azul oscuro o negras).
6. Se imprimen los **contactos metálicos** (las líneas plateadas).
7. Se conectan decenas de celdas, se encapsulan entre vidrio y una lámina trasera, y se pone el marco de aluminio y la **caja de conexiones**.

## Otros materiales
Existen celdas de capa delgada de **teluro de cadmio (CdTe)** o **CIGS**, y celdas experimentales de **perovskita**. Pero más del 95 % de los paneles del mundo son de silicio cristalino.`,
      idea: "El silicio es un semiconductor abundante: la luz libera sus electrones con unos 1,12 eV. Dopado con fósforo (tipo N, electrones de sobra) y con boro (tipo P, huecos) forma la unión PN de la celda solar.",
      mx: "México no fabrica todavía obleas de silicio a gran escala; casi todos los paneles que se venden en el país se importan, sobre todo de Asia, aunque hay plantas que ensamblan paneles en el país. La fabricación nacional es una oportunidad de empleos verdes.",
      vida: "Observa un minipanel de cerca: identifica las celdas, las líneas plateadas (contactos) y la caja de conexiones. Cuenta cuántas celdas tiene y escribe su voltaje de la etiqueta.",
      err: ["Pensar que el silicio es escaso o caro como materia prima: es abundantísimo; lo caro es purificarlo.", "Confundir el silicio (elemento) con la silicona (material plástico).", "Creer que el dopaje es una contaminación dañina: es intencional y en cantidades mínimas."],
      ejer: [["¿Cuántos electrones externos tiene el silicio?", "Cuatro."], ["¿Qué elemento se usa para el dopaje tipo N? ¿Y para el tipo P?", "Fósforo para N; boro para P."], ["¿Qué es un hueco?", "El lugar donde falta un electrón; se comporta como una carga positiva."]],
      quiz: [
        { t: "om", p: "El silicio es…", o: ["Un semiconductor", "Un conductor como el cobre", "Un aislante perfecto", "Un gas"], c: 0, e: "Conduce más o menos según la energía que reciba." },
        { t: "om", p: "El dopaje tipo N se hace con…", o: ["Fósforo", "Boro", "Oro", "Plomo"], c: 0, e: "El fósforo aporta un electrón de sobra." },
        { t: "vf", p: "El silicio está en la arena como dióxido de silicio.", c: true, e: "Es el segundo elemento más abundante de la corteza." },
        { t: "om", p: "¿Cuánta energía hace falta para liberar un electrón del silicio?", o: ["≈ 1,12 eV", "≈ 100 eV", "≈ 0,001 eV", "≈ 1 000 eV"], c: 0, e: "Similar a la de los fotones de luz visible e infrarrojo cercano." },
        { t: "om", p: "La capa antirreflejante de una celda sirve para…", o: ["Que refleje menos luz", "Que no se moje", "Darle color rojo", "Guardar energía"], c: 0, e: "Así entra más luz a la celda." }
      ],
      res: ["Los semiconductores están entre los conductores y los aislantes.", "El silicio es abundante y la luz puede liberar sus electrones.", "Dopaje N (fósforo) da electrones de sobra; P (boro), huecos.", "Las celdas se hacen de obleas finísimas de silicio purificado.", "Más del 95 % de los paneles son de silicio cristalino."]
    },
    {
      id: "3-7", t: "El efecto fotovoltaico paso a paso", d: "Fotón → par electrón-hueco → unión PN → corriente.", min: 45, e: true,
      preg: "Si la luz libera electrones en el silicio, ¿por qué no se vuelven a juntar con los huecos y desaparecen? ¿Qué los obliga a salir por el cable?",
      obj: ["Explicar paso a paso cómo una celda convierte la luz en corriente eléctrica.", "Explicar el papel de la unión PN y por qué solo algunos fotones producen corriente."],
      txt: `El **efecto fotovoltaico** fue descubierto por [Edmond Becquerel](#/personajes/becquerel) en 1839, pero solo se entendió con la física del siglo XX. Vamos paso a paso dentro de una celda de silicio.

## Paso 1: la unión PN y su campo eléctrico
La celda tiene una capa delgada **tipo N** (arriba, con electrones de sobra) sobre una capa gruesa **tipo P** (abajo, con huecos). En la frontera, algunos electrones de la zona N pasan a llenar huecos de la zona P. Así, cerca de la unión, la zona N queda con carga positiva y la zona P con carga negativa. Se forma una **zona de agotamiento** con un **campo eléctrico interno**, como una pendiente que empuja a los electrones hacia N y a los huecos hacia P. Ese campo es la clave de todo.

## Paso 2: llega un fotón
Un fotón de luz entra a la celda. Si su energía es **mayor que 1,12 eV**, puede arrancar un electrón de su enlace. Se forma un **par electrón-hueco**: un electrón libre y el hueco que dejó.
- Si el fotón tiene **menos** de 1,12 eV (infrarrojo lejano), pasa de largo o solo calienta.
- Si tiene **mucha más** energía (azul, ultravioleta), libera el electrón, pero el sobrante se pierde como calor.

## Paso 3: el campo separa las cargas
Si el par se forma cerca de la unión, el campo eléctrico interno **separa** al electrón y al hueco antes de que vuelvan a juntarse: el electrón es empujado hacia la capa N (arriba) y el hueco hacia la capa P (abajo). Esa es la respuesta a la pregunta: sin la unión PN, el electrón y el hueco se recombinarían en una millonésima de segundo y solo producirían calor.

## Paso 4: aparece un voltaje
Al acumularse electrones arriba y huecos abajo, aparece un **voltaje** entre las dos caras de la celda: unos **0,6 a 0,7 V** en una celda de silicio sin carga.

## Paso 5: circula la corriente
Si conectamos un cable entre los **contactos metálicos** de arriba (las líneas plateadas) y el de abajo, los electrones salen por arriba, recorren el circuito haciendo trabajo (encienden un foco, cargan una batería) y vuelven a entrar por abajo para llenar los huecos. Mientras siga llegando luz, el ciclo se repite: es una **corriente continua**.

## Lo que determina la corriente y el voltaje
- **Más luz** → más fotones → más pares → **más corriente**. Por eso la corriente es casi proporcional a la irradiancia.
- El **voltaje** depende sobre todo del material y de la temperatura; cambia poco con la luz.
- Una celda tiene poco voltaje, por eso un panel conecta **60, 72, 120 o 144 celdas en serie** (o medias celdas) para llegar a unos 35–50 V.

## Por qué la eficiencia tiene un límite
Parte de la luz se refleja, los fotones de poca energía no sirven, el exceso de energía de los fotones azules se vuelve calor y algunos pares se recombinan. El límite teórico de una celda simple de silicio ronda **33 %**; las comerciales llegan a 22–24 %.`,
      idea: "En la celda, un fotón con más de 1,12 eV libera un par electrón-hueco; el campo eléctrico de la unión PN los separa, aparece un voltaje de 0,6–0,7 V y, al cerrar el circuito, circula corriente continua mientras haya luz.",
      mx: "Las celdas de un panel funcionan igual en un parque de Coahuila que en el techo de una casa en Mérida: lo que cambia es cuánta luz llega y qué tan caliente está el panel.",
      sim: "S4",
      vida: "En la simulación [S4](#/simulacion/S4) cambia el color de la luz a infrarrojo lejano y a azul, y la intensidad de 0 a 100 %. Escribe qué cambia y por qué.",
      err: ["Pensar que la celda «guarda» electricidad: solo la produce mientras hay luz.", "Creer que cualquier luz produce corriente: los fotones deben superar 1,12 eV.", "Pensar que más luz aumenta mucho el voltaje: aumenta sobre todo la corriente."],
      ejer: [["¿Qué voltaje da una celda de silicio sin carga?", "Unos 0,6 a 0,7 V."], ["¿Para qué sirve el campo de la unión PN?", "Para separar electrones y huecos antes de que se recombinen."], ["¿Por qué los paneles conectan muchas celdas en serie?", "Para sumar sus voltajes y llegar a unos 35–50 V."]],
      quiz: [
        { t: "om", p: "¿Quién descubrió el efecto fotovoltaico en 1839?", o: ["Edmond Becquerel", "Albert Einstein", "Charles Brush", "Michael Faraday"], c: 0, e: "Con apenas 19 años." },
        { t: "om", p: "Un fotón con menos de 1,12 eV en el silicio…", o: ["No libera electrones y solo calienta", "Produce el doble de corriente", "Rompe la celda", "Genera corriente alterna"], c: 0, e: "No tiene energía suficiente." },
        { t: "vf", p: "La celda solar produce corriente continua.", c: true, e: "Los electrones circulan siempre en el mismo sentido." },
        { t: "om", p: "Si llega el doble de luz, ¿qué aumenta casi al doble?", o: ["La corriente", "El voltaje", "La temperatura del Sol", "El tamaño de la celda"], c: 0, e: "Más fotones generan más pares." },
        { t: "num", p: "Si cada celda da 0,6 V, ¿cuántos voltios dan 72 celdas en serie?", r: 43.2, u: "V", e: "72 × 0,6 = 43,2 V." }
      ],
      res: ["La unión PN crea un campo eléctrico interno.", "Un fotón con más de 1,12 eV libera un par electrón-hueco.", "El campo separa las cargas y aparece un voltaje de 0,6–0,7 V.", "Al cerrar el circuito circula corriente continua mientras haya luz.", "Más luz da más corriente; el voltaje cambia poco."]
    },
    {
      id: "3-8", t: "La celda solar", d: "Partes, curva I–V, Voc, Isc, punto de máxima potencia.", min: 45, e: true,
      preg: "Un panel tiene 49,5 V «en vacío» y 13,9 A «en cortocircuito». ¿Por qué no entrega 49,5 × 13,9 = 688 W?",
      obj: ["Identificar las partes de una celda y de un panel.", "Interpretar la curva I–V: Voc, Isc, Vmp, Imp y el punto de máxima potencia."],
      txt: `## Las partes de una celda
1. **Contactos frontales:** finísimas líneas metálicas (los «dedos» y las barras colectoras o *busbars*) que recogen los electrones sin tapar mucha luz.
2. **Capa antirreflejante** y textura en forma de pequeñas pirámides para atrapar la luz.
3. **Capa tipo N** delgada.
4. **Unión PN.**
5. **Capa tipo P** (la base).
6. **Contacto trasero** de aluminio o plata.

En el panel, las celdas se protegen con **vidrio templado** al frente, una lámina de **encapsulante** (EVA) alrededor, una **lámina trasera** (o un segundo vidrio en los bifaciales), un **marco** de aluminio y una **caja de conexiones** con diodos de derivación y cables con conectores.

## La curva corriente–voltaje (I–V)
Si conectamos al panel cargas de distinta resistencia y medimos corriente y voltaje, obtenemos la **curva I–V**:
- **Isc (corriente de cortocircuito):** la corriente máxima, cuando las terminales se unen (voltaje 0). Potencia 0.
- **Voc (voltaje de circuito abierto):** el voltaje máximo, sin nada conectado (corriente 0). Potencia 0.
- Entre esos extremos, la corriente se mantiene casi constante hasta cerca de la «rodilla» de la curva y luego cae rápidamente.

## El punto de máxima potencia
La potencia es **P = V × I**. En los extremos es cero; en algún punto de la rodilla es máxima. Ese es el **punto de máxima potencia (MPP)**, con su voltaje **Vmp** y su corriente **Imp**. Para un panel típico de 550 W: Voc ≈ 49,5 V, Isc ≈ 13,9 A, Vmp ≈ 41,8 V, Imp ≈ 13,2 A, y Pmax = 41,8 × 13,2 ≈ **551 W**.

## Respuesta a la pregunta
Voc y Isc nunca ocurren al mismo tiempo: cuando el voltaje es máximo la corriente es cero, y viceversa. La potencia máxima está en un punto intermedio.

## El factor de forma
El **factor de forma (FF)** compara la potencia máxima real con el producto Voc × Isc: FF = Pmax ÷ (Voc × Isc). En el ejemplo, 551 ÷ 688 ≈ **0,80**. Un FF alto indica una celda de buena calidad.

## Quién busca el punto de máxima potencia
El MPP cambia con la luz y la temperatura. El **inversor** o el **controlador de carga** tiene un circuito de **seguimiento del punto de máxima potencia (MPPT)** que ajusta el voltaje de trabajo cientos de veces por segundo para quedarse siempre en la rodilla. Sin MPPT se perdería mucha energía.

## Celdas modernas
- **Medias celdas (half-cut):** se corta cada celda en dos para reducir pérdidas y mejorar el comportamiento con sombras.
- **Más barras colectoras (multi-busbar)** para recoger mejor la corriente.
- Tecnologías **PERC, TOPCon y heterounión (HJT)**, que reducen pérdidas internas (lección 4.2).`,
      idea: "La curva I–V va de Isc (voltaje 0) a Voc (corriente 0); la potencia máxima está en la «rodilla» (Vmp × Imp). El inversor, con su MPPT, mantiene el panel trabajando en ese punto.",
      mx: "Las fichas técnicas de los paneles que se venden en México traen Voc, Isc, Vmp, Imp y Pmax en condiciones estándar de prueba. Pídelas siempre en una cotización (lección 4.3).",
      form: [["P = V × I", "Potencia en cualquier punto de la curva."], ["Pmax = Vmp × Imp", "Potencia en el punto de máxima potencia."], ["FF = Pmax ÷ (Voc × Isc)", "Factor de forma."]],
      ej: { enun: "Un panel tiene Vmp = 34 V e Imp = 13 A, Voc = 41 V e Isc = 13,8 A. ¿Cuál es su potencia máxima y su factor de forma?", pasos: ["Pmax = 34 × 13 = 442 W.", "Voc × Isc = 41 × 13,8 = 565,8.", "FF = 442 ÷ 565,8 = 0,78."], res: "Pmax ≈ 442 W y factor de forma ≈ 0,78." },
      sim: "S5",
      vida: "En la simulación [S5](#/simulacion/S5) busca el punto MPP a 1 000 W/m² y 25 °C. Luego baja la irradiancia a 500 W/m² y anota cuánto cambian Isc y Voc.",
      err: ["Calcular la potencia como Voc × Isc.", "Pensar que el panel siempre trabaja a su Voc.", "Olvidar que el MPP cambia con la luz y la temperatura."],
      ejer: [["¿Qué potencia tiene un panel en cortocircuito?", "Cero, porque el voltaje es cero."], ["Un panel tiene Vmp = 40 V e Imp = 11 A. ¿Pmax?", "440 W."], ["¿Qué hace el MPPT?", "Ajusta el voltaje de trabajo para mantener el panel en su punto de máxima potencia."]],
      quiz: [
        { t: "om", p: "La corriente de cortocircuito (Isc) se mide cuando…", o: ["El voltaje es cero", "La corriente es cero", "Es de noche", "El panel está desconectado del Sol"], c: 0, e: "Las terminales están unidas." },
        { t: "num", p: "Vmp = 41,8 V e Imp = 13,2 A. ¿Cuál es Pmax en W?", r: 551.76, u: "W", e: "41,8 × 13,2 = 551,8 W." },
        { t: "vf", p: "Voc e Isc ocurren al mismo tiempo.", c: false, e: "Son los dos extremos opuestos de la curva." },
        { t: "om", p: "¿Qué dispositivo busca el punto de máxima potencia?", o: ["El MPPT del inversor o controlador", "El marco de aluminio", "El vidrio", "El medidor de CFE"], c: 0, e: "Seguimiento del punto de máxima potencia." },
        { t: "om", p: "¿Para qué sirven las líneas plateadas de la celda?", o: ["Recoger los electrones", "Decorar", "Reflejar la luz", "Enfriar la celda"], c: 0, e: "Son los contactos frontales." }
      ],
      res: ["Una celda tiene contactos, capa antirreflejante, capas N y P y contacto trasero.", "La curva I–V va de Isc a Voc.", "La potencia máxima está en la rodilla: Pmax = Vmp × Imp.", "El factor de forma indica la calidad de la celda.", "El MPPT mantiene el panel en su punto de máxima potencia."]
    },
    {
      id: "3-9", t: "Temperatura, sombra y eficiencia", d: "Por qué el calor baja el voltaje; diodos de derivación (bypass).", min: 35,
      preg: "¿Un panel produce más en un día soleado de mayo en Mexicali (45 °C) o en un día soleado y fresco de enero?",
      obj: ["Calcular la pérdida de potencia de un panel por temperatura.", "Explicar el efecto de las sombras parciales y la función de los diodos de derivación."],
      txt: `## El calor reduce el voltaje
En el silicio, al aumentar la temperatura, el voltaje de la celda **baja**. La corriente sube un poquito, pero el efecto neto es que la **potencia baja**. Las fichas técnicas lo indican con el **coeficiente de temperatura de la potencia**, típicamente entre **−0,29 y −0,40 % por °C**.

Ojo: la temperatura que importa es la de la **celda**, no la del aire. Al sol, la celda está de 20 a 35 °C por encima del aire. En un día de 35 °C, la celda puede llegar a 60–70 °C.

> **Potencia real ≈ Pmax × [1 + coef × (T celda − 25)]**

Un panel de 550 W con coeficiente −0,30 %/°C y la celda a 65 °C: 550 × [1 − 0,003 × 40] = 550 × 0,88 = **484 W**.

## Respuesta a la pregunta
Con la misma luz, el panel rinde mejor en el día **fresco** de enero. Aun así, en mayo hay más horas de sol y el Sol está más alto, así que la energía total del día puede ser mayor en mayo. Lo importante: el calor **resta** potencia.

## Cómo reducir el efecto del calor
- Dejar un espacio de ventilación debajo de los paneles (no pegarlos al techo).
- Elegir paneles con coeficiente de temperatura bajo (por ejemplo, de heterounión o TOPCon).
- En zonas muy calurosas, considerar estas pérdidas en el cálculo (el PR ya incluye una parte).

## Las sombras parciales
Las celdas de un panel están conectadas **en serie**, como los eslabones de una cadena: por todas pasa la **misma corriente**. Si una celda recibe sombra, produce menos corriente y **limita a toda la cadena**, como el tramo más estrecho de una manguera. Además, la celda sombreada puede comportarse como una resistencia y **calentarse**: se forma un **punto caliente** que con el tiempo daña el panel.

## Los diodos de derivación
Para evitarlo, los paneles dividen sus celdas en **tres grupos** (normalmente), cada uno con un **diodo de derivación** (*bypass*) en la caja de conexiones. Si un grupo está sombreado, su diodo deja que la corriente lo «salte»: se pierde ese tercio del panel, pero los otros dos siguen produciendo y no se forma el punto caliente.

## La sombra en la cadena de paneles
Los paneles también se conectan en serie formando **cadenas**. Un panel sombreado puede afectar a toda la cadena. Por eso, cuando hay sombras inevitables, se usan **microinversores** u **optimizadores** que permiten que cada panel trabaje por separado (lección 4.5).

## Otras pérdidas
- **Polvo y suciedad:** de 2 a 7 % o más en zonas secas sin lluvia.
- **Cables:** 1 a 2 %.
- **Inversor:** 2 a 4 %.
- **Degradación:** alrededor de 0,5 % por año (lección 4.9).
Todo eso entra en el rendimiento del sistema (PR ≈ 0,8).`,
      idea: "El calor reduce la potencia de un panel (≈ −0,3 %/°C sobre 25 °C de celda). Una sombra en una sola celda limita la corriente de todo el grupo; los diodos de derivación saltan el grupo sombreado y evitan puntos calientes.",
      mx: "En Mexicali, Hermosillo o Monterrey las celdas pueden pasar de 70 °C en verano: elige paneles con buen coeficiente de temperatura y deja ventilación debajo. En la sierra o el altiplano, el clima más fresco ayuda a la producción.",
      form: [["P(T) ≈ Pmax × [1 + γ × (Tc − 25)]", "Potencia corregida por temperatura (γ negativo, en fracción por °C)."]],
      ej: { enun: "Un panel de 450 W tiene un coeficiente de −0,35 %/°C. ¿Qué potencia entrega con la celda a 60 °C?", pasos: ["Diferencia de temperatura: 60 − 25 = 35 °C.", "Pérdida: 0,0035 × 35 = 0,1225 → 12,25 %.", "P = 450 × (1 − 0,1225) = 394,9 W."], res: "Unos 395 W, 55 W menos que en condiciones estándar." },
      sim: "S6", exp: ["e-sombra", "e-temperatura"],
      vida: "Haz el experimento de [una sombrita](#/experimento/e-sombra) y compáralo con la simulación [S6](#/simulacion/S6): ¿cuánto baja la potencia con 1, 2 y 3 celdas sombreadas con y sin diodos?",
      err: ["Creer que el calor ayuda a producir más.", "Pensar que una sombra pequeña solo afecta a la parte sombreada.", "Pegar los paneles al techo sin ventilación."],
      ejer: [["¿Qué potencia da un panel de 500 W (−0,3 %/°C) con la celda a 45 °C?", "500 × (1 − 0,003 × 20) = 470 W."], ["¿Qué es un punto caliente?", "Una celda sombreada o dañada que se calienta porque actúa como resistencia."], ["¿Cuántos diodos de derivación suele tener un panel?", "Tres, uno por cada grupo de celdas."]],
      quiz: [
        { t: "om", p: "Al subir la temperatura de la celda, la potencia del panel…", o: ["Baja", "Sube mucho", "No cambia", "Se duplica"], c: 0, e: "Porque baja el voltaje." },
        { t: "num", p: "Un panel de 400 W con −0,4 %/°C, celda a 50 °C. ¿Potencia en W?", r: 360, u: "W", e: "400 × (1 − 0,004 × 25) = 360 W." },
        { t: "om", p: "¿Para qué sirve un diodo de derivación?", o: ["Para que la corriente salte un grupo de celdas sombreadas", "Para convertir CD en CA", "Para medir la luz", "Para enfriar el panel"], c: 0, e: "Evita que un grupo sombreado limite al panel." },
        { t: "vf", p: "Una sola celda sombreada puede reducir mucho la potencia de todo su grupo.", c: true, e: "Porque las celdas están en serie." },
        { t: "om", p: "La temperatura de la celda al sol suele estar…", o: ["20 a 35 °C sobre la del aire", "Igual que la del aire", "Por debajo de la del aire", "A 0 °C"], c: 0, e: "Por eso en días calurosos llega a 60–70 °C." }
      ],
      res: ["El calor reduce la potencia del panel (≈ −0,3 %/°C).", "Importa la temperatura de la celda, no la del aire.", "Una sombra en una celda limita a todo su grupo.", "Los diodos de derivación saltan los grupos sombreados.", "Polvo, cables, inversor y degradación también restan producción."]
    }
  ]
});
