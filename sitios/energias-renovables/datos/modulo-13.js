// M13. El futuro de la energía limpia
registrarModulo({
  id: "m13", n: 13, nivel: 6, titulo: "El futuro de la energía limpia", quizMin: 25, quizN: 15, minEsperado: 345,
  objetivo: "Describir las tendencias de la energía limpia, entender el hidrógeno verde, las redes inteligentes y la movilidad eléctrica, conocer las tecnologías nuevas y la economía circular, e identificar rutas de empleo verde y acciones personales.",
  clave: "futuro tendencias hidrogeno verde redes inteligentes autos electricos v2g comunidades energeticas electrificacion rural perovskita tandem agrovoltaica flotante fusion reciclaje empleos verdes transicion justa",
  actividades: ["Explorar el electrolizador en [S14](#/simulacion/S14) y hacer el experimento de [electrólisis con una pila de 9 V](#/experimento/e-electrolisis).", "Ver en [S13](#/simulacion/S13) cómo las baterías y la gestión de la demanda aplanan la curva del pato.", "Investigar dos carreras o certificaciones verdes que te interesen."],
  ejemplos: ["Un electrolizador de 10 MW con 65 % de eficiencia produce unos 195 kg de hidrógeno por hora.", "Un auto eléctrico que recorre 12 000 km al año necesita unos 2 000 kWh: cerca de 1,3 kWp de paneles en México."],
  sims: ["S13", "S14"], calcs: ["C1", "C15"], gen: ["hidrogeno", "conversion"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "El hidrógeno es «verde» cuando…", o: ["Se produce por electrólisis con electricidad renovable", "Se pinta de verde", "Se obtiene del gas natural sin capturar CO₂", "Se quema con carbón"], c: 0, e: "Depende del origen de la electricidad.", lec: "13-2" },
    { t: "vf", p: "Un auto eléctrico cargado con electricidad solar casi no emite CO₂ al circular.", c: true, e: "Y tampoco emite contaminantes por escape.", lec: "13-4" }
  ],
  lecciones: [
    {
      id: "13-1", t: "Tendencias", d: "Caída de costos, récords de instalación, proyecciones (con fecha).", min: 35, e: true,
      preg: "Hace 15 años, ¿cuánto crees que costaba un panel solar comparado con hoy? ¿Y qué pasará en los próximos 15 años?",
      obj: ["Describir las principales tendencias recientes de la energía limpia en el mundo y en México.", "Interpretar proyecciones con espíritu crítico, considerando su fecha y sus supuestos."],
      txt: `> ⚠ Las cifras de esta lección cambian cada año; se dan como órdenes de magnitud con revisión en {{FECHA}}. Consulta los informes más recientes de la IEA, IRENA y Ember.

## 1. Los costos se desplomaron
- El precio de los módulos fotovoltaicos cayó alrededor de **90 %** entre 2010 y 2023, y el de las **baterías de litio**, cerca de **80–90 %** en el mismo periodo.
- Hoy, en la mayor parte del mundo, construir solar o eólica nueva es más barato que construir centrales nuevas de carbón o gas.
- Cada vez que se duplica la capacidad instalada acumulada, el costo de los paneles ha bajado alrededor de 20 % («curva de aprendizaje»).

## 2. Récords de instalación
- La **solar** es la fuente de electricidad que más crece: cada año se instalan cientos de gigawatts, más que todas las demás fuentes juntas.
- La **eólica** sigue creciendo en tierra y en el mar.
- El **almacenamiento con baterías** crece todavía más rápido en porcentaje.
- **China** concentra más de la mitad de la instalación y la mayor parte de la fabricación mundial.

## 3. Electrificación
Cada vez más usos pasan a la electricidad: **autos eléctricos**, **bombas de calor**, estufas de inducción, procesos industriales. Si la electricidad es limpia, electrificar reduce emisiones. Esto hace crecer la demanda eléctrica, junto con los **centros de datos** y el aire acondicionado.

## 4. Las emisiones
Las emisiones mundiales de CO₂ del sector energético siguen cerca de máximos históricos, aunque en varios países ya bajan. El crecimiento de las renovables está empezando a frenar el uso de fósiles en la electricidad. Para cumplir el Acuerdo de París, el ritmo todavía no es suficiente: en la COP28 (2023) los países acordaron **triplicar** la capacidad renovable mundial y **duplicar** la mejora de la eficiencia hacia 2030.

## 5. En México
- La generación distribuida en techos crece cada año.
- Se planean nuevos parques solares y eólicos con participación de CFE y privados, y almacenamiento.
- El país tiene metas de energía limpia y compromisos de reducción de emisiones; su cumplimiento depende de la ejecución de los planes (verifica el PRODESEN y los programas sectoriales vigentes).

## Cómo leer una proyección
Las proyecciones («en 2050 la solar será X %») dependen de **supuestos**: políticas, precios, tecnología. Distintas organizaciones publican **escenarios** (políticas actuales, compromisos anunciados, cero emisiones netas). Pregunta siempre:
1. ¿Quién la hizo y cuándo?
2. ¿Qué escenario es?
3. ¿Qué supuestos usa?
Muchas proyecciones de hace 15 años **subestimaron** cuánto crecería la solar.

## Respuesta a la pregunta
Hace 15 años un panel costaba varias veces más por watt que hoy. En los próximos 15 años se espera que la solar, la eólica y las baterías sigan creciendo y abaratándose, pero el ritmo dependerá de las políticas, las redes y la inversión.`,
      idea: "Los paneles y las baterías bajaron 80–90 % en costo desde 2010; la solar es la fuente que más crece y la electrificación aumenta la demanda. Las emisiones aún no bajan lo suficiente. Lee cualquier proyección revisando quién la hizo, cuándo, con qué escenario y supuestos.",
      mx: "México tiene una de las mejores combinaciones de sol y viento del mundo y está junto al mayor mercado de energía de América del Norte. Su avance en renovables depende de la planeación de la red, las reglas de inversión y la ejecución de los proyectos.",
      vig: "las cifras de tendencias cambian cada año; consulta IEA, IRENA y Ember",
      vida: "Busca el informe más reciente de Ember o de la IEA sobre electricidad y anota tres cifras con su año: participación solar mundial, capacidad instalada en el último año y participación renovable de México.",
      err: ["Tomar una proyección como si fuera un hecho.", "Usar cifras de hace varios años como actuales.", "Pensar que la transición ya está resuelta solo porque bajaron los costos."],
      ejer: [["¿Cuánto bajó aproximadamente el precio de los módulos solares de 2010 a 2023?", "Alrededor de 90 %."], ["¿Qué acordaron los países en la COP28 sobre renovables?", "Triplicar la capacidad renovable mundial hacia 2030."], ["Nombra tres preguntas para evaluar una proyección.", "¿Quién y cuándo? ¿Qué escenario? ¿Qué supuestos?"]],
      quiz: [
        { t: "om", p: "¿Qué fuente de electricidad crece más rápido en el mundo?", o: ["Solar", "Carbón", "Petróleo", "Leña"], c: 0, e: "Cientos de GW al año." },
        { t: "om", p: "La electrificación consiste en…", o: ["Pasar usos como transporte y calefacción a la electricidad", "Quitar la electricidad", "Usar solo gas", "Subir las tarifas"], c: 0, e: "Reduce emisiones si la electricidad es limpia." },
        { t: "vf", p: "Muchas proyecciones de hace 15 años subestimaron el crecimiento de la solar.", c: true, e: "Los costos bajaron más rápido de lo esperado." },
        { t: "om", p: "Antes de citar una proyección conviene revisar…", o: ["Quién la hizo, cuándo, qué escenario y qué supuestos", "Solo el título", "El color de la gráfica", "Nada"], c: 0, e: "Las proyecciones dependen de supuestos." },
        { t: "om", p: "En la COP28 se acordó, sobre la eficiencia energética,…", o: ["Duplicar su ritmo de mejora hacia 2030", "Eliminarla", "Reducirla a la mitad", "Nada"], c: 0, e: "Junto con triplicar las renovables." }
      ],
      res: ["Paneles y baterías bajaron 80–90 % desde 2010.", "La solar es la fuente que más crece.", "La electrificación aumenta la demanda de electricidad limpia.", "Las emisiones aún no bajan al ritmo necesario.", "Lee las proyecciones con fecha, escenario y supuestos."],
      fue: ["IEA, World Energy Outlook (edición más reciente)", "IRENA, Costos de generación de energía renovable (informe anual)", "Ember, Global Electricity Review"]
    },
    {
      id: "13-2", t: "Hidrógeno verde", d: "Electrólisis, usos (acero, fertilizantes, transporte pesado), retos.", min: 40, e: true,
      preg: "Si el hidrógeno no emite CO₂ al quemarse, ¿por qué no lo usamos para todo, incluso para los autos?",
      obj: ["Explicar cómo se produce el hidrógeno y qué lo hace «verde».", "Identificar los usos donde el hidrógeno tiene más sentido y sus retos."],
      txt: `## Qué es el hidrógeno
El **hidrógeno (H₂)** es el elemento más ligero y abundante del universo, pero en la Tierra casi no existe libre: está combinado en el **agua (H₂O)** y en los **hidrocarburos** (como el metano, CH₄). Para usarlo hay que **separarlo**, y eso cuesta energía. Por eso el hidrógeno no es una fuente de energía, sino un **portador** de energía, como una batería química.

Al usarlo en una **celda de combustible** o al quemarlo, el hidrógeno se combina con oxígeno y produce **agua** y energía, sin CO₂.

## Los «colores» del hidrógeno
| Color | Cómo se produce | Emisiones |
|---|---|---|
| **Gris** | Del gas natural (reformado con vapor), sin capturar el CO₂ | Altas (hoy es la mayor parte) |
| **Azul** | Del gas natural, capturando y guardando parte del CO₂ | Menores (depende de la captura y las fugas de metano) |
| **Verde** | **Electrólisis del agua** con electricidad **renovable** | Casi nulas |
| **Rosa** | Electrólisis con electricidad nuclear | Casi nulas |

## La electrólisis
En un **electrolizador**, la corriente eléctrica separa el agua: **2 H₂O → 2 H₂ + O₂**. El hidrógeno sale en un electrodo (cátodo) y el oxígeno en el otro (ánodo). Hay electrolizadores **alcalinos**, de **membrana de intercambio de protones (PEM)** y de **óxido sólido**.
- Se necesitan unos **50 a 55 kWh** de electricidad por kg de hidrógeno (que guarda unos 33,3 kWh de energía).
- También se necesita **agua** pura: unos 9 litros por kg (más si se desaliniza o se trata).

## Dónde tiene sentido
El hidrógeno verde es caro y pierde mucha energía en cada conversión, así que conviene usarlo donde **no hay alternativa eléctrica directa**:
1. **Fertilizantes:** el amoníaco se fabrica con hidrógeno (hoy gris); cambiarlo a verde reduce muchas emisiones.
2. **Acero:** el hidrógeno puede sustituir al carbón para reducir el mineral de hierro.
3. **Refinerías y química.**
4. **Transporte pesado de larga distancia**, barcos (como amoníaco o metanol verdes) y quizá aviación (combustibles sintéticos).
5. **Almacenamiento estacional** de electricidad (lección 9.10), aunque con baja eficiencia.

## Por qué no para todo
- Un auto eléctrico de batería usa unas **3 veces menos** electricidad por kilómetro que un auto de hidrógeno, porque producir, comprimir, transportar y volver a convertir el hidrógeno pierde mucha energía.
- Es difícil de **almacenar y transportar**: es muy ligero, se escapa fácilmente y debe comprimirse a alta presión o licuarse a −253 °C.
- La infraestructura (electrolizadores, ductos, estaciones) es cara y casi no existe.

## Respuesta a la pregunta
Porque para la mayoría de los usos (autos, calefacción de casas) es mucho más eficiente usar la electricidad directamente. El hidrógeno verde tiene sentido en la industria pesada y el transporte de larga distancia.`,
      idea: "El hidrógeno es un portador de energía: el verde se produce por electrólisis del agua con electricidad renovable (≈ 50–55 kWh por kg). Conviene en fertilizantes, acero, química y transporte pesado; para autos y casas es más eficiente usar la electricidad directamente.",
      mx: "México tiene excelentes recursos solares y eólicos para producir hidrógeno verde, por ejemplo en el norte y el Istmo de Tehuantepec, y una industria de fertilizantes, refinación y acero que podría usarlo. Hay estudios y anuncios de proyectos; verifica su avance real antes de citarlos.",
      sim: "S14", exp: "e-electrolisis",
      vida: "Haz el experimento de [electrólisis con una pila de 9 V](#/experimento/e-electrolisis) con un adulto y sin flamas. En la simulación [S14](#/simulacion/S14), calcula cuánta electricidad se necesita para 1 tonelada de hidrógeno.",
      err: ["Pensar que el hidrógeno es una fuente de energía como el Sol.", "Llamar «verde» a cualquier hidrógeno.", "Acercar fuego al experimento de electrólisis: el hidrógeno es inflamable."],
      ejer: [["¿Cómo se produce el hidrógeno verde?", "Por electrólisis del agua con electricidad renovable."], ["¿Cuántos kWh se necesitan aproximadamente por kg de hidrógeno?", "Unos 50 a 55 kWh."], ["Nombra dos usos donde el hidrógeno verde tiene sentido.", "Fertilizantes, acero, química, transporte pesado de larga distancia, barcos."]],
      quiz: [
        { t: "om", p: "El hidrógeno producido con gas natural sin capturar CO₂ se llama…", o: ["Gris", "Verde", "Rosa", "Azul celeste"], c: 0, e: "Es la mayor parte del hidrógeno actual." },
        { t: "om", p: "La reacción de la electrólisis del agua es…", o: ["2 H₂O → 2 H₂ + O₂", "CH₄ + O₂ → H₂", "H₂ + C → CH₄", "O₂ → H₂"], c: 0, e: "La electricidad separa el agua." },
        { t: "num", p: "Si se necesitan 55 kWh por kg, ¿cuántos kWh hacen falta para 100 kg de hidrógeno?", r: 5500, u: "kWh", e: "100 × 55 = 5 500 kWh." },
        { t: "vf", p: "Un auto eléctrico de batería es más eficiente que uno de hidrógeno.", c: true, e: "Usa unas 3 veces menos electricidad por km." },
        { t: "om", p: "¿Dónde tiene más sentido el hidrógeno verde?", o: ["Fertilizantes y acero", "Calentar agua en casa", "Cargar celulares", "Encender focos"], c: 0, e: "Donde no hay alternativa eléctrica directa." }
      ],
      res: ["El hidrógeno es un portador de energía, no una fuente.", "El verde se produce por electrólisis con electricidad renovable.", "Se necesitan unos 50–55 kWh por kg.", "Conviene en fertilizantes, acero, química y transporte pesado.", "Para autos y casas es más eficiente la electricidad directa."]
    },
    {
      id: "13-3", t: "Redes inteligentes", d: "Medidores inteligentes, respuesta a la demanda, plantas virtuales.", min: 40, e: true,
      preg: "¿Y si tu refrigerador, tu calentador y tu auto eléctrico pudieran «platicar» con la red para usar energía cuando sobra sol y es más barata?",
      obj: ["Explicar qué es una red inteligente y sus componentes.", "Describir la respuesta a la demanda y las plantas virtuales de energía."],
      txt: `## De la red de un solo sentido a la red inteligente
La red eléctrica tradicional fue diseñada para que la energía fluyera en **un solo sentido**: de grandes centrales a los usuarios. Con millones de paneles en techos, baterías y autos eléctricos, la energía ahora va y viene. Para manejar eso se necesita una **red inteligente**: una red con **sensores, comunicación digital y control automático**.

## Los componentes
1. **Medidores inteligentes:** registran el consumo cada 15 minutos o cada hora, se leen a distancia y permiten tarifas por horario. El usuario puede ver su consumo en una aplicación.
2. **Sensores y automatización** en líneas y subestaciones: detectan fallas, aíslan el tramo dañado y restablecen el servicio en segundos.
3. **Pronósticos** del clima y de la demanda con modelos e inteligencia artificial, para saber cuánta solar y eólica habrá.
4. **Inversores inteligentes:** los inversores de los paneles ayudan a controlar el voltaje y la frecuencia de la red.
5. **Almacenamiento** distribuido y en red (lección 9.10).
6. **Ciberseguridad:** proteger la red contra ataques informáticos es fundamental.

## La respuesta a la demanda
En lugar de ajustar solo la generación, la red inteligente también ajusta el **consumo**:
- **Tarifas por horario:** la electricidad cuesta menos cuando sobra (por ejemplo, al mediodía soleado) y más en la punta. Los usuarios mueven su consumo.
- **Control directo:** con permiso del usuario, se pueden ajustar por unos minutos aires acondicionados, calentadores, bombas o cargadores de autos.
- **Industria:** grandes consumidores reducen su carga en emergencias a cambio de un pago.
Así se aplana la curva del pato sin construir tantas centrales.

## Plantas virtuales de energía
Una **planta virtual** une miles de recursos pequeños (paneles, baterías domésticas, autos eléctricos, cargas controlables) con software, para que actúen como si fueran **una sola central**. Puede entregar energía en la punta o absorberla cuando sobra. Ya funcionan en Australia, Alemania y Estados Unidos.

## Microrredes
Una **microrred** es una red local (un pueblo, una universidad, un hospital, un parque industrial) con su propia generación y almacenamiento, que puede funcionar **conectada** a la red principal o **aislada** en caso de apagón. Aumentan la resiliencia ante huracanes y desastres.

## Respuesta a la pregunta
Eso es justamente una red inteligente con respuesta a la demanda: tus aparatos usarían energía cuando sobra y es barata, ayudando a equilibrar la red y bajando tu recibo.`,
      idea: "Una red inteligente usa medidores digitales, sensores, pronósticos, inversores inteligentes, almacenamiento y ciberseguridad para manejar energía que va y viene. La respuesta a la demanda mueve el consumo a cuando sobra energía, las plantas virtuales unen miles de recursos pequeños y las microrredes aumentan la resiliencia.",
      mx: "CFE ha instalado medidores con lectura a distancia en varias ciudades y el CENACE usa pronósticos de generación renovable. En México, las microrredes pueden ser muy útiles en comunidades rurales y en zonas de huracanes.",
      sim: "S13",
      vida: "Haz una lista de tres aparatos de tu casa cuyo uso podrías mover a las horas de sol sin afectar tu vida diaria. ¿Cuántos kWh moverías al día?",
      err: ["Pensar que la red solo puede equilibrarse ajustando la generación.", "Ignorar la ciberseguridad de la red digital.", "Creer que un medidor inteligente siempre sube el recibo."],
      ejer: [["¿Qué hace un medidor inteligente?", "Registra el consumo por intervalos, se lee a distancia y permite tarifas por horario."], ["¿Qué es una planta virtual de energía?", "Miles de recursos pequeños coordinados por software para actuar como una central."], ["¿Qué es una microrred?", "Una red local con generación y almacenamiento propios que puede funcionar aislada."]],
      quiz: [
        { t: "om", p: "La respuesta a la demanda consiste en…", o: ["Ajustar el consumo según la situación de la red", "Construir más centrales de carbón", "Apagar los paneles", "Subir siempre la tarifa"], c: 0, e: "Mueve el consumo a cuando sobra energía." },
        { t: "om", p: "Una planta virtual de energía está formada por…", o: ["Muchos recursos pequeños coordinados por software", "Una sola presa", "Un parque eólico marino", "Una mina"], c: 0, e: "Paneles, baterías, autos y cargas controlables." },
        { t: "vf", p: "Una microrred puede seguir funcionando durante un apagón de la red principal.", c: true, e: "Opera en modo aislado." },
        { t: "om", p: "¿Por qué es importante la ciberseguridad en una red inteligente?", o: ["Porque una red digital puede ser atacada", "Porque baja la producción solar", "Porque lo pide el SAT", "No es importante"], c: 0, e: "Protege el suministro." },
        { t: "om", p: "Una tarifa por horario más barata al mediodía soleado busca…", o: ["Mover el consumo a cuando sobra energía solar", "Que nadie use electricidad", "Subir la punta", "Eliminar los paneles"], c: 0, e: "Aplana la curva del pato." }
      ],
      res: ["La red inteligente maneja energía que va y viene.", "Usa medidores, sensores, pronósticos, inversores y almacenamiento.", "La respuesta a la demanda mueve el consumo.", "Las plantas virtuales coordinan miles de recursos pequeños.", "Las microrredes aumentan la resiliencia."]
    },
    {
      id: "13-4", t: "Autos eléctricos y carga solar", d: "Cargar con el sol, vehículo a la red (V2G).", min: 35,
      preg: "Si tienes paneles en tu casa y compras un auto eléctrico, ¿cuántos paneles más necesitas para «cargarlo con el Sol»?",
      obj: ["Calcular la energía que consume un auto eléctrico y los paneles necesarios para cargarlo.", "Explicar la carga inteligente y la tecnología de vehículo a la red (V2G)."],
      txt: `## Cuánto consume un auto eléctrico
Un auto eléctrico compacto consume alrededor de **15 a 18 kWh por cada 100 km** (0,15 a 0,18 kWh/km). Un auto de gasolina equivalente gasta unos 7 a 9 litros por 100 km.

> **kWh al año = km al año × kWh por km**

Si recorres **12 000 km al año** con 0,16 kWh/km: 12 000 × 0,16 = **1 920 kWh al año**, unos 320 kWh por bimestre.

## Cuántos paneles
Con 5,5 HSP y PR 0,8, cada kWp produce ≈ 1 606 kWh al año:
1 920 ÷ 1 606 ≈ **1,2 kWp** → unos **3 paneles de 550 W**.
Respuesta a la pregunta: unos **2 o 3 paneles** más.

## ¿Cuándo cargar?
- **De día con sol**, si el auto está en casa: autoconsumo directo.
- **De noche**, si trabajas fuera de día: con medición neta, la energía que tus paneles entregaron de día se compensa con la que tomas de noche.
- En el trabajo, si hay **estacionamiento solar** con cargadores.

## Los tipos de carga
| Tipo | Potencia | Tiempo para cargar 50 kWh |
|---|---|---|
| Contacto doméstico (nivel 1) | 1,4 – 2 kW | 25 – 35 h |
| Cargador de pared (nivel 2) | 3,7 – 11 kW | 5 – 14 h |
| Carga rápida en carretera (CD) | 50 – 350 kW | 10 – 60 min |
En casa, un cargador de nivel 2 de 7 kW basta para la mayoría. Su instalación requiere un **circuito dedicado** hecho por un electricista y, a veces, revisar la capacidad del servicio de CFE.

## Carga inteligente
Los cargadores inteligentes pueden:
- Cargar **solo con los excedentes solares**.
- Programar la carga en las horas más baratas o de menor demanda de la red.
- Responder a señales de la red (respuesta a la demanda, lección 13.3).

## Del auto a la casa y a la red (V2H y V2G)
Un auto eléctrico tiene una batería de 40 a 80 kWh: **¡varias veces más que una batería doméstica!** Con equipos bidireccionales:
- **V2H (del vehículo a la casa):** el auto alimenta la casa en un apagón.
- **V2G (del vehículo a la red):** el auto devuelve energía a la red en la punta, como parte de una planta virtual.
Ya existe en algunos países y modelos; requiere autos, cargadores y reglas que lo permitan.

## Emisiones
Un auto eléctrico cargado con la red mexicana emite, por km, alrededor de **la mitad** del CO₂ de uno de gasolina; cargado con paneles solares, casi **cero** al circular. Además no emite contaminantes por escape en la ciudad.

## Más allá del auto particular
El transporte público eléctrico (trolebuses, autobuses y trenes eléctricos), las motocicletas y bicicletas eléctricas y los camiones de reparto son igual o más importantes para limpiar el transporte.`,
      idea: "Un auto eléctrico consume ≈ 0,15–0,18 kWh/km: 12 000 km al año son ≈ 1 900 kWh, que en México cubren unos 1,2 kWp (2–3 paneles). La carga inteligente usa excedentes solares y el V2G permite que la batería del auto apoye a la casa o a la red.",
      mx: "La venta de autos eléctricos e híbridos crece en México, y algunas ciudades tienen trolebuses, metro y autobuses eléctricos. CFE tiene información sobre la instalación de cargadores y tarifas; un cargador de casa requiere un circuito dedicado hecho por un electricista.",
      vig: "tarifas y requisitos para cargadores pueden cambiar; verifica con CFE",
      form: [["kWh/año = km/año × kWh/km", "Consumo de un auto eléctrico."], ["kWp ≈ kWh/año ÷ (HSP × 365 × PR)", "Paneles para cargarlo."]],
      ej: { enun: "Un auto eléctrico recorre 18 000 km al año con 0,17 kWh/km en Sonora (6,2 HSP). ¿Cuántos kWp necesita?", pasos: ["kWh/año = 18 000 × 0,17 = 3 060 kWh.", "kWp = 3 060 ÷ (6,2 × 365 × 0,8) = 3 060 ÷ 1 810 ≈ 1,7 kWp."], res: "Unos 1,7 kWp, es decir, 4 paneles de 450–550 W." },
      calc: "C1",
      vida: "Calcula cuántos kWh al año y cuántos kWp necesitaría el auto de tu familia si fuera eléctrico (usa los km que recorre al año y 0,16 kWh/km).",
      err: ["Conectar un cargador de auto a un contacto común sin revisar la instalación.", "Pensar que un auto eléctrico siempre emite cero, sin importar de dónde viene la electricidad.", "Olvidar el transporte público al hablar de movilidad limpia."],
      ejer: [["¿Cuántos kWh al año consume un auto que recorre 10 000 km con 0,15 kWh/km?", "1 500 kWh."], ["¿Qué es V2H?", "Que el auto alimente la casa, por ejemplo en un apagón."], ["¿Cuánto tarda en cargar 50 kWh un cargador de 7 kW?", "Unas 7 horas (más algo de pérdidas)."]],
      quiz: [
        { t: "num", p: "Un auto recorre 15 000 km al año con 0,16 kWh/km. ¿Cuántos kWh al año consume?", r: 2400, u: "kWh", e: "15 000 × 0,16 = 2 400 kWh." },
        { t: "om", p: "V2G (del vehículo a la red) significa que el auto…", o: ["Devuelve energía a la red", "Usa gasolina", "No se puede cargar", "Funciona sin batería"], c: 0, e: "En inglés, las siglas significan «del vehículo a la red»." },
        { t: "vf", p: "Un cargador de pared para auto eléctrico necesita un circuito dedicado.", c: true, e: "Lo instala un electricista." },
        { t: "om", p: "Un auto eléctrico cargado con paneles solares, al circular…", o: ["Casi no emite CO₂", "Emite más que uno de gasolina", "Emite humo negro", "No se mueve"], c: 0, e: "La energía viene del Sol." },
        { t: "om", p: "La carga inteligente permite…", o: ["Cargar con excedentes solares o en horas baratas", "Cargar más rápido que la carga rápida", "No pagar la luz", "Eliminar la batería"], c: 0, e: "Se adapta a la red y a los paneles." }
      ],
      res: ["Un auto eléctrico consume ≈ 0,15–0,18 kWh por km.", "12 000 km al año ≈ 1 900 kWh ≈ 1,2 kWp en México.", "Los cargadores de casa requieren circuito dedicado.", "La carga inteligente aprovecha excedentes solares.", "V2H y V2G permiten usar la batería del auto para la casa o la red."]
    },
    {
      id: "13-5", t: "Comunidades energéticas y electrificación rural", d: "Casos en México y en América Latina.", min: 35,
      preg: "¿Y si en lugar de que una empresa lejana sea dueña de un parque solar, lo fueran los vecinos del pueblo?",
      obj: ["Explicar qué es una comunidad energética y sus beneficios.", "Describir soluciones de electrificación rural con energías renovables."],
      txt: `## Qué es una comunidad energética
Una **comunidad energética** es un grupo de personas, familias, pequeños negocios, escuelas, cooperativas o gobiernos locales que se organizan para **producir, administrar y beneficiarse** de su propia energía renovable. Puede ser:
- Una **cooperativa** dueña de un parque solar o eólico.
- Vecinos que comparten un sistema solar en un **condominio** o en el techo de una escuela.
- Un **pueblo** con una microhidráulica o una microrred.

## Beneficios
1. Los **ahorros y ganancias** se quedan en la comunidad.
2. Más **aceptación social**: la gente participa en las decisiones.
3. **Empleos locales** y capacitación.
4. Mayor **resiliencia** ante apagones y desastres.
5. **Democratización** de la energía: no solo las grandes empresas se benefician.
En Alemania y Dinamarca, una parte importante de la capacidad eólica y solar ha sido de ciudadanos y cooperativas.

## La electrificación rural
En el mundo, cientos de millones de personas todavía no tienen electricidad, sobre todo en zonas rurales de África y Asia. En México, la cobertura eléctrica es muy alta (alrededor de 99 % de la población), pero aún hay **comunidades pequeñas y dispersas** sin red, especialmente en zonas serranas de Chiapas, Oaxaca, Guerrero, Nayarit, Chihuahua y Durango. Llevar la red a esos lugares puede costar mucho por cada casa.

Las soluciones renovables:
| Solución | Para qué |
|---|---|
| **Sistemas solares domiciliarios** (100 – 500 W con batería) | Luz, celular, radio, TV pequeña en casas aisladas |
| **Microrredes solares** con baterías (o híbridas) | Un pueblo entero, con escuela, clínica y negocios |
| **Microhidráulicas** | Donde hay arroyos con caída (lección 7.6) |
| **Bombeo solar** | Agua potable y riego |
| **Refrigeración solar** | Vacunas en clínicas, conservación de alimentos |

## Lo que hace exitoso un proyecto rural
- **Participación** de la comunidad desde el diseño.
- **Capacitación** de técnicos locales para el mantenimiento.
- Un **modelo de pago** claro y justo (cuotas pequeñas, fondo para reemplazar baterías).
- Equipos **robustos** y repuestos disponibles.
- Respeto a los **usos y costumbres** y a la organización comunitaria.
Muchos proyectos fracasaron porque se instalaron equipos sin plan de mantenimiento: a los pocos años, con las baterías gastadas, dejaron de funcionar.

## Ejemplos
- En México, programas públicos y organizaciones han instalado sistemas solares en comunidades sin red, y existen cooperativas que trabajan con energía solar y microhidráulica.
- En América Latina, Perú, Bolivia y Brasil han tenido programas grandes de electrificación rural con paneles.

## Respuesta a la pregunta
Sería una **comunidad energética**: los vecinos invierten, deciden y reparten los beneficios, y el proyecto tiene más aceptación.`,
      idea: "Una comunidad energética es un grupo de personas o una cooperativa que produce y administra su propia energía renovable y se queda con los beneficios. Para comunidades sin red, los sistemas solares domiciliarios, las microrredes y las microhidráulicas funcionan si hay participación, capacitación y un fondo para mantenimiento.",
      mx: "En México la cobertura eléctrica ronda 99 %, pero miles de pequeñas comunidades dispersas siguen sin red. Organizaciones civiles, universidades y programas públicos han desarrollado proyectos solares y microhidráulicos comunitarios; las reglas de generación distribuida colectiva también abren opciones en ciudades.",
      vida: "Diseña en una página una comunidad energética para tu colonia o escuela: qué sistema instalarían, quién aportaría, cómo se repartirían los beneficios y quién daría mantenimiento.",
      err: ["Instalar equipos sin plan de mantenimiento ni fondo para baterías.", "Diseñar un proyecto sin consultar a la comunidad.", "Pensar que la energía comunitaria solo es para zonas rurales."],
      ejer: [["¿Qué es una comunidad energética?", "Un grupo que produce, administra y se beneficia de su propia energía renovable."], ["¿Por qué fracasaron algunos proyectos rurales?", "Por falta de mantenimiento, capacitación y fondo para reemplazar baterías."], ["Nombra dos soluciones de electrificación rural.", "Sistemas solares domiciliarios, microrredes, microhidráulicas, bombeo solar."]],
      quiz: [
        { t: "om", p: "En una comunidad energética, los beneficios…", o: ["Se quedan en la comunidad", "Se van a una empresa lejana", "No existen", "Los recibe el SAT"], c: 0, e: "Es parte de su propósito." },
        { t: "vf", p: "En México todavía hay pequeñas comunidades dispersas sin red eléctrica.", c: true, e: "Aunque la cobertura ronda 99 %." },
        { t: "om", p: "Un factor clave para que un proyecto rural dure es…", o: ["Capacitar técnicos locales y tener fondo para mantenimiento", "Usar los equipos más baratos sin repuestos", "No consultar a la comunidad", "Instalar y no volver"], c: 0, e: "Las baterías se reemplazan con el tiempo." },
        { t: "om", p: "Para conservar vacunas en una clínica sin red sirve…", o: ["Refrigeración solar", "Un aerogenerador marino", "Una central de gas", "Nada"], c: 0, e: "Hay refrigeradores solares para vacunas." },
        { t: "om", p: "En Alemania y Dinamarca, buena parte de la eólica y solar ha sido…", o: ["De ciudadanos y cooperativas", "Solo del gobierno", "De empresas petroleras", "De nadie"], c: 0, e: "Es un ejemplo de energía comunitaria." }
      ],
      res: ["Una comunidad energética produce y administra su propia energía.", "Los beneficios se quedan en la comunidad y aumenta la aceptación.", "En México aún hay comunidades dispersas sin red.", "Soluciones: sistemas domiciliarios, microrredes, microhidráulicas y bombeo.", "El éxito depende de participación, capacitación y mantenimiento."]
    },
    {
      id: "13-6", t: "Tecnologías nuevas", d: "Perovskitas, celdas tándem, agrovoltaica, paneles flotantes, fusión (contexto).", min: 35,
      preg: "¿Habrá paneles solares en las ventanas de los edificios, flotando en las presas o entre los cultivos? ¿Cuáles ya existen?",
      obj: ["Describir tecnologías solares emergentes y su grado de madurez.", "Evaluar con realismo tecnologías anunciadas como la fusión nuclear."],
      txt: `## Celdas de perovskita
Las **perovskitas** son materiales cristalinos que se pueden fabricar a baja temperatura, como una «tinta», sobre vidrio, plástico o incluso telas. En laboratorio superaron el **25 %** de eficiencia en poco más de una década.
- ✅ Potencialmente muy baratas, ligeras y flexibles.
- ❌ Su **estabilidad** (cuánto duran al sol, la humedad y el calor) todavía es menor que la del silicio, y algunas contienen plomo. Ya hay primeros productos comerciales, pero falta demostrar que duran 25 años.

## Celdas tándem
Una celda **tándem** pone una capa de perovskita **encima** de una de silicio: la perovskita aprovecha mejor la luz azul y el silicio la roja. Así se supera el límite de una celda simple de silicio (≈ 33 %). En laboratorio ya pasaron de **33 %**. Podrían llegar al mercado en los próximos años si se resuelve la durabilidad.

## Paneles bifaciales y seguidores
Ya son **comerciales** y muy usados en parques solares: bifaciales sobre suelos claros con seguidores de un eje producen 20 a 35 % más que paneles fijos simples.

## Agrovoltaica
Paneles elevados sobre **cultivos** o praderas. La sombra parcial reduce la evaporación y protege algunas plantas del calor extremo, mientras se produce electricidad. Funciona bien con hortalizas, frutos rojos, viñedos o pastoreo de ovejas. Ya hay proyectos en Europa, Asia y algunos en México.

## Fotovoltaica flotante
Paneles sobre **plataformas flotantes** en presas, lagos o estanques. El agua los enfría (más eficiencia), no ocupan tierra y reducen la evaporación del embalse. En presas hidroeléctricas pueden aprovechar la conexión eléctrica existente. China, India y otros países ya tienen grandes instalaciones.

## Fotovoltaica integrada en edificios
Tejas solares, fachadas, ventanas semitransparentes y toldos que producen electricidad. Son más caras por watt, pero sustituyen materiales de construcción.

## Otras ideas en desarrollo
- **Celdas orgánicas** y de **puntos cuánticos**.
- **Energía solar espacial** (paneles en órbita que envían energía a la Tierra): conceptual y muy cara.
- **Geotermia mejorada** con técnicas de perforación avanzadas (lección 8.1).
- **Baterías de sodio, de estado sólido y de hierro-aire.**

## La fusión nuclear: contexto
La **fusión** busca reproducir en la Tierra lo que hace el Sol (lección 3.1). Proyectos como **ITER** (internacional, en Francia) y empresas privadas han logrado avances importantes, como experimentos que liberaron más energía de la que recibió el combustible en el instante del experimento (2022). Pero todavía no existe una planta que produzca electricidad de forma continua y comercial, y no se espera que contribuya de manera importante antes de la segunda mitad del siglo. Por eso la transición de las próximas décadas se basa en las tecnologías que **ya existen**: solar, eólica, almacenamiento, redes y eficiencia.

## Cómo distinguir una promesa de una realidad
Pregunta: ¿está en **laboratorio**, en **piloto** o en **venta**? ¿Cuánto **dura**? ¿Cuánto **cuesta** por watt? ¿Quién la **fabrica** a gran escala?`,
      idea: "Bifaciales, seguidores, agrovoltaica y fotovoltaica flotante ya son comerciales. Perovskitas y celdas tándem (más de 33 % en laboratorio) prometen mucho pero deben demostrar durabilidad. La fusión aún no produce electricidad comercial: la transición de estas décadas se basa en tecnologías que ya existen.",
      mx: "México tiene muchas presas y bordos donde la fotovoltaica flotante podría producir energía y reducir la evaporación, y una gran agricultura en zonas soleadas apta para agrovoltaica. Hay proyectos piloto y estudios; verifica su avance.",
      vida: "Elige una de las tecnologías de la lección e investiga si ya está en laboratorio, en piloto o en venta. Escribe un párrafo con su ventaja principal y su mayor reto.",
      err: ["Esperar a que llegue «la tecnología perfecta» en lugar de usar la que ya funciona.", "Creer que la fusión resolverá la transición en esta década.", "Pensar que la perovskita ya dura tanto como el silicio."],
      ejer: [["¿Qué es una celda tándem?", "Una celda con capas de distintos materiales (como perovskita sobre silicio) que aprovechan distintos colores de la luz."], ["Nombra dos ventajas de la fotovoltaica flotante.", "El agua enfría los paneles, no ocupa tierra y reduce la evaporación."], ["¿Qué falta demostrar a las perovskitas?", "Su durabilidad a largo plazo."]],
      quiz: [
        { t: "om", p: "¿Qué tecnología ya es comercial y muy usada en parques solares?", o: ["Bifaciales con seguidores", "Fusión nuclear", "Energía solar espacial", "Celdas de puntos cuánticos masivas"], c: 0, e: "Producen 20–35 % más." },
        { t: "om", p: "El principal reto de las celdas de perovskita es…", o: ["Su durabilidad", "Que no captan luz", "Que pesan toneladas", "Que solo funcionan de noche"], c: 0, e: "Deben durar 25 años." },
        { t: "vf", p: "La fusión nuclear ya produce electricidad comercial en muchas ciudades.", c: false, e: "Todavía está en experimentación." },
        { t: "om", p: "La agrovoltaica combina…", o: ["Cultivos o pastoreo con paneles elevados", "Paneles y petróleo", "Presas y carbón", "Autos y gasolina"], c: 0, e: "La sombra parcial ayuda a algunos cultivos." },
        { t: "om", p: "Para distinguir una promesa de una realidad hay que preguntar…", o: ["Si está en laboratorio, piloto o venta, cuánto dura y cuánto cuesta", "Solo su nombre", "El color", "Nada"], c: 0, e: "Así se evalúa su madurez." }
      ],
      res: ["Bifaciales, seguidores, agrovoltaica y flotante ya son comerciales.", "Perovskitas y tándem prometen más eficiencia, falta durabilidad.", "La fotovoltaica integrada sustituye materiales de construcción.", "La fusión aún no produce electricidad comercial.", "La transición se basa hoy en tecnologías que ya existen."]
    },
    {
      id: "13-7", t: "Economía circular", d: "Reciclaje de paneles, baterías y aspas.", min: 30,
      preg: "En 2050 podría haber decenas de millones de toneladas de paneles viejos en el mundo. ¿Basura o mina de materiales?",
      obj: ["Explicar la economía circular aplicada a las tecnologías renovables.", "Describir las opciones de reúso y reciclaje de paneles, baterías y aspas."],
      txt: `## De lineal a circular
La economía **lineal** sigue el camino «extraer → fabricar → usar → tirar». La **economía circular** busca cerrar el ciclo: **diseñar** para durar y reciclar, **reparar**, **reutilizar**, **remanufacturar** y **reciclar** los materiales para volver a fabricar.

Las renovables usan muchos materiales: silicio, vidrio, aluminio, cobre, plata, litio, níquel, cobalto, tierras raras y fibras. Recuperarlos reduce la minería, los residuos y la dependencia de importaciones.

## Paneles solares
- Composición aproximada: 70–75 % vidrio, 10–15 % aluminio, plásticos, 3–4 % silicio, cobre y algo de plata (lección 4.9).
- **Reúso:** paneles que producen 80–90 % pueden venderse para sistemas más pequeños o bombeo.
- **Reciclaje:** separar el marco de aluminio y la caja de conexiones (fácil), recuperar el vidrio (fácil) y separar las celdas del encapsulante para obtener silicio, plata y cobre (más complejo, con procesos térmicos, mecánicos o químicos).
- Se espera que el volumen de paneles al final de su vida crezca mucho después de 2030. En la Unión Europea la ley obliga a los fabricantes a hacerse cargo de su recolección y reciclaje.

## Baterías de litio
- Contienen litio, níquel, cobalto, manganeso, hierro, cobre, aluminio y grafito.
- **Segunda vida:** las baterías de autos eléctricos con 70–80 % de capacidad pueden usarse varios años más como almacenamiento estacionario para casas o negocios.
- **Reciclaje:** procesos **pirometalúrgicos** (fundición) e **hidrometalúrgicos** (químicos) recuperan más de 90 % de algunos metales. La industria crece rápido.
- Nunca deben tirarse a la basura: pueden incendiarse en camiones y rellenos.

## Aspas de aerogeneradores
- Hechas de fibra de vidrio o de carbono con resinas: difíciles de separar.
- Hoy se **trituran** para usarlas como materia prima en la fabricación de **cemento** (aportan minerales y energía) o se reutilizan en puentes peatonales, bancas, techos o barreras.
- Los fabricantes desarrollan **aspas 100 % reciclables** con nuevas resinas.
- La torre de acero, la góndola y el cobre del generador se reciclan casi por completo.

## Diseñar para durar
- Paneles con 30 años de garantía y degradación baja.
- Inversores reparables y con piezas de repuesto.
- Baterías con BMS que alarguen su vida.
- Evitar comprar equipos de baja calidad que fallan pronto: el residuo más fácil de manejar es el que no se genera.

## Responsabilidad extendida del productor
En varios países, los fabricantes o importadores deben **recibir y reciclar** sus productos al final de su vida. En México, los paneles y baterías se clasifican como residuos de manejo especial o peligrosos según su tipo, y se están desarrollando planes de manejo; pregunta al proveedor qué hará con el equipo al final.

## Respuesta a la pregunta
Pueden ser una **mina urbana**: el vidrio, el aluminio, el cobre, el silicio y la plata de los paneles viejos se pueden recuperar para fabricar nuevos.`,
      idea: "La economía circular busca diseñar para durar, reutilizar y reciclar. Los paneles viejos son una «mina» de vidrio, aluminio, cobre, silicio y plata; las baterías tienen segunda vida y se reciclan más de 90 % de algunos metales; las aspas se trituran para cemento y ya hay aspas reciclables.",
      mx: "En México el reciclaje de paneles y baterías de litio todavía es incipiente, pero hay empresas de reciclaje de residuos electrónicos y de baterías. Las baterías de plomo de los autos se reciclan casi en su totalidad. Pregunta al proveedor por su plan de manejo al final de la vida útil.",
      vida: "Investiga dónde se pueden llevar en tu ciudad las pilas, las baterías de auto y los residuos electrónicos. Haz un pequeño mapa o lista para tu familia.",
      err: ["Tirar paneles o baterías a la basura común.", "Pensar que el reciclaje resuelve todo: primero hay que diseñar para durar.", "Creer que las aspas no tienen ninguna salida al final de su vida."],
      ejer: [["¿Qué significa economía circular?", "Diseñar, reparar, reutilizar y reciclar para cerrar el ciclo de los materiales."], ["¿Qué es la segunda vida de una batería?", "Usar una batería de auto con 70–80 % de capacidad como almacenamiento estacionario."], ["¿Cómo se aprovechan hoy las aspas trituradas?", "Como materia prima en la fabricación de cemento, entre otros usos."]],
      quiz: [
        { t: "om", p: "El material más abundante en un panel solar es…", o: ["Vidrio", "Plata", "Litio", "Petróleo"], c: 0, e: "70–75 % de su peso." },
        { t: "om", p: "Una batería de auto eléctrico con 75 % de capacidad puede…", o: ["Tener una segunda vida como almacenamiento estacionario", "Tirarse a la basura", "Usarse como combustible", "Explotar siempre"], c: 0, e: "Sigue siendo útil." },
        { t: "vf", p: "Las aspas de aerogeneradores pueden triturarse y usarse en la fabricación de cemento.", c: true, e: "Es una de las rutas de reciclaje actuales." },
        { t: "om", p: "La responsabilidad extendida del productor obliga a…", o: ["Que fabricantes o importadores reciban y reciclen sus productos", "Que el cliente pague más IVA", "Que CFE instale paneles", "Nada"], c: 0, e: "Existe en varios países." },
        { t: "om", p: "El residuo más fácil de manejar es…", o: ["El que no se genera, gracias a equipos que duran", "El que se entierra", "El que se quema", "El que se tira al río"], c: 0, e: "Diseñar para durar es el primer paso." }
      ],
      res: ["La economía circular diseña para durar, reutilizar y reciclar.", "Los paneles viejos son una mina de vidrio, aluminio, cobre, silicio y plata.", "Las baterías tienen segunda vida y se reciclan sus metales.", "Las aspas se trituran para cemento y ya hay aspas reciclables.", "Nunca tires paneles ni baterías a la basura."]
    },
    {
      id: "13-8", t: "Empleos verdes", d: "Profesiones, certificaciones (CONOCER), carreras técnicas y universitarias, cómo empezar.", min: 40, e: true,
      preg: "Si te gusta este curso, ¿en qué podrías trabajar? ¿Necesitas ir a la universidad o hay caminos más cortos?",
      obj: ["Identificar profesiones y oficios del sector de las energías renovables.", "Trazar una ruta de formación y certificación para empezar."],
      txt: `Las energías renovables emplean a más de **15 millones de personas** en el mundo (según IRENA), y el número crece cada año. La solar fotovoltaica es la que más empleos genera.

## Oficios y profesiones
| Área | Ejemplos de trabajos | Formación típica |
|---|---|---|
| **Instalación** | Instalador fotovoltaico, técnico de calentadores solares, electricista | Curso técnico + certificación (EC0586) + práctica |
| **Operación y mantenimiento** | Técnico de parques solares o eólicos, técnico de aerogeneradores (en altura) | Carrera técnica (electricidad, electromecánica) + capacitación especializada |
| **Diseño e ingeniería** | Ingeniero de proyectos fotovoltaicos, eléctrico, civil-estructural, de redes | Ingeniería (eléctrica, mecánica, en energías renovables) |
| **Ventas y asesoría** | Asesor de proyectos solares, auditor energético | Bachillerato o licenciatura + capacitación técnica |
| **Finanzas y derecho** | Analista de proyectos, financiamiento verde, regulación energética | Economía, finanzas, derecho |
| **Investigación** | Materiales, baterías, hidrógeno, redes | Posgrado en ciencias o ingeniería |
| **Política y planeación** | Planeación energética, gobiernos, organismos | Ingeniería, economía, políticas públicas |
| **Comunidades** | Gestión social de proyectos, consulta, desarrollo comunitario | Sociología, antropología, trabajo social |
| **Datos y software** | Monitoreo, pronósticos, redes inteligentes | Programación, ciencia de datos |

## Caminos de formación en México
1. **Cursos técnicos** en centros de capacitación, escuelas técnicas (por ejemplo, CECATI, CONALEP, CETIS, CBTIS y universidades tecnológicas) y empresas del sector.
2. **Certificaciones del CONOCER:** el **EC0586** (instalación de sistemas fotovoltaicos en residencia, comercio e industria) y otros estándares relacionados con calentadores solares o eficiencia energética. Certifican lo que sabes hacer, aunque lo hayas aprendido trabajando.
3. **Carreras técnicas superiores** (TSU) y **licenciaturas e ingenierías** en energías renovables, eléctrica, mecatrónica, electromecánica o ambiental en universidades públicas y privadas.
4. **Posgrados** e investigación en universidades e institutos (UNAM, IPN, INEEL y otros).
5. **Capacitación de fabricantes** de paneles, inversores y baterías.

## Habilidades que se valoran
- **Seguridad** (trabajo en alturas, eléctrica): es lo primero.
- Lectura de **diagramas** y fichas técnicas.
- Uso del **multímetro** y herramientas.
- **Matemáticas** básicas para dimensionar (¡las de este curso!).
- **Comunicación** con clientes y comunidades.
- Herramientas digitales: hojas de cálculo, software de diseño y monitoreo.

## Cómo empezar desde hoy
1. Termina este curso y su proyecto final.
2. Haz los experimentos seguros y documenta tu aprendizaje (portafolio).
3. Busca un curso técnico presencial con prácticas supervisadas.
4. Cuando tengas experiencia, certifícate (por ejemplo, en el EC0586).
5. Busca prácticas o empleo con instaladores establecidos, que te enseñen en campo con seguridad.

## Respuesta a la pregunta
Hay caminos cortos (cursos técnicos y certificación como instalador) y largos (ingeniería e investigación). Todos son valiosos y la demanda de personas capacitadas crece.`,
      idea: "Las renovables emplean a más de 15 millones de personas en el mundo. Hay empleos en instalación, mantenimiento, ingeniería, ventas, finanzas, investigación, política, comunidades y datos. En México se puede empezar con cursos técnicos y la certificación EC0586 del CONOCER, o con carreras técnicas e ingenierías.",
      mx: "En México hay carreras técnicas y universitarias en energías renovables en universidades tecnológicas, politécnicas e institutos tecnológicos, además de los estándares de competencia del CONOCER. Revisa la oferta vigente en tu estado.",
      vida: "Elige dos trabajos de la tabla que te interesen y escribe para cada uno: qué haría en un día normal, qué formación necesita y dónde podrías estudiarla en tu estado.",
      err: ["Pensar que solo los ingenieros trabajan en renovables.", "Empezar a instalar sistemas reales sin capacitación ni supervisión.", "Ignorar la seguridad como habilidad principal."],
      ejer: [["¿Qué estándar de CONOCER certifica a instaladores fotovoltaicos?", "El EC0586."], ["Nombra tres áreas de empleo en renovables distintas de la instalación.", "Ingeniería, ventas, finanzas, investigación, política, comunidades, datos."], ["¿Cuál es la habilidad más importante en campo?", "La seguridad."]],
      quiz: [
        { t: "om", p: "¿Qué tecnología renovable genera más empleos en el mundo?", o: ["Solar fotovoltaica", "Energía de las olas", "Fusión", "Ninguna"], c: 0, e: "Según IRENA." },
        { t: "vf", p: "Una certificación del CONOCER reconoce lo que sabes hacer aunque lo hayas aprendido trabajando.", c: true, e: "Evalúa la competencia." },
        { t: "om", p: "Para trabajar instalando paneles, lo primero que se debe dominar es…", o: ["La seguridad en alturas y eléctrica", "Las ventas", "La contabilidad", "El diseño gráfico"], c: 0, e: "Protege tu vida y la de otros." },
        { t: "om", p: "Un sociólogo puede trabajar en renovables en…", o: ["Gestión social y consulta con comunidades", "Soldadura de estructuras", "Fabricación de celdas", "Ninguna área"], c: 0, e: "Es clave en grandes proyectos." },
        { t: "om", p: "Un buen primer paso para trabajar en el sector es…", o: ["Un curso técnico con prácticas supervisadas", "Instalar sistemas reales sin capacitación", "Abrir el inversor de un vecino", "Nada"], c: 0, e: "Aprender con seguridad." }
      ],
      res: ["Las renovables emplean a más de 15 millones de personas.", "Hay trabajos técnicos, de ingeniería, ventas, finanzas, sociales y de datos.", "En México: cursos técnicos, certificación EC0586, TSU e ingenierías.", "La seguridad es la habilidad más importante en campo.", "Empieza con el curso, experimentos, capacitación práctica y certificación."],
      fue: ["IRENA y OIT, Energía renovable y empleos (informe anual)", "CONOCER, estándar EC0586"]
    },
    {
      id: "13-9", t: "Transición justa y qué puedes hacer tú", d: "Acciones personales, en la escuela y en la comunidad.", min: 30,
      preg: "Si una central de carbón cierra porque llegaron las renovables, ¿qué pasa con las personas que trabajaban ahí? ¿Y qué puedes hacer tú para la transición?",
      obj: ["Explicar el concepto de transición justa.", "Planear acciones personales y comunitarias para la transición energética."],
      txt: `## La transición justa
La **transición energética** cambia industrias completas: cierran minas de carbón y centrales fósiles, y nacen parques solares, eólicos y fábricas de baterías. Una **transición justa** busca que ese cambio:
1. **No deje atrás** a los trabajadores y regiones que dependen de los fósiles: recapacitación, nuevos empleos, apoyo económico y diversificación de la economía local.
2. **Reparta los beneficios**: que las comunidades donde se instalan los proyectos participen y ganen (lecciones 6.8 y 13.5).
3. **Proteja a las personas vulnerables**: que la energía limpia sea accesible y no aumente la **pobreza energética** (hogares que no pueden pagar la energía que necesitan para vivir bien, por ejemplo para refrigerar alimentos o enfriarse en olas de calor).
4. **Respete derechos**: consulta indígena, derechos laborales, cuidado del ambiente en la minería de los materiales.

En México, por ejemplo, la región carbonífera de Coahuila depende de la minería y las centrales de carbón; su futuro requiere planeación y nuevas oportunidades.

## Qué puedes hacer tú
### En tu casa
- Aplica las medidas de **ahorro** (lección 2.8): focos LED, desconectar, aire a 24–25 °C.
- Calcula la **huella** eléctrica de tu casa (lección 1.6).
- Si es posible, considera un **calentador solar** o **paneles** con la ruta del nivel 5.
- Prefiere aparatos **eficientes** (etiqueta de eficiencia) al reemplazarlos.
- Recicla **pilas, baterías y electrónicos**.

### En tu escuela
- Haz una **auditoría energética** de la escuela (proyecto C de M14).
- Propón paneles o calentadores solares, y campañas de ahorro.
- Organiza un club de ciencia o de energía con los experimentos seguros del curso.

### En tu comunidad
- Comparte lo que aprendiste: muchas personas no saben leer su recibo o caen en fraudes de paneles.
- Participa en consultas y decisiones sobre proyectos de energía en tu región con información.
- Apoya o crea iniciativas de **comunidades energéticas**.
- Usa y defiende el **transporte público**, la bicicleta y la caminata.

### Como ciudadano
- Infórmate con **fuentes oficiales y científicas** (lección 1.10).
- Pregunta a tus representantes por sus propuestas de energía y clima.
- Valora el **empleo verde** como opción profesional (lección 13.8).

## Un último mensaje
La transición energética no depende solo de grandes centrales y gobiernos: también de millones de decisiones pequeñas en casas, escuelas, negocios y comunidades. Con lo que aprendiste en este curso ya puedes **entender**, **calcular**, **decidir** y **explicar**. Ese es tu primer aporte.

## Respuesta a la pregunta
En una transición justa, esos trabajadores reciben recapacitación, apoyo y nuevas oportunidades en su región. Y tú puedes empezar hoy con ahorro, información y participación.`,
      idea: "Una transición justa no deja atrás a trabajadores ni regiones fósiles, reparte los beneficios, evita la pobreza energética y respeta derechos. Tú puedes aportar con ahorro, huella, calentadores o paneles, auditorías en tu escuela, compartir información, comunidades energéticas, transporte público y participación ciudadana.",
      mx: "La región carbonífera de Coahuila y las zonas petroleras de Tabasco y Campeche son ejemplos de regiones que necesitarán planes de transición justa. En el país también hay hogares en pobreza energética, sobre todo en zonas calurosas con recibos altos.",
      vida: "Escribe tu plan personal de transición energética con tres acciones en casa, dos en la escuela y una en tu comunidad, con fecha para cada una.",
      err: ["Pensar que la transición solo depende de los gobiernos.", "Ignorar a los trabajadores y regiones que dependen de los fósiles.", "Creer que la energía limpia es solo para quienes pueden pagar paneles."],
      ejer: [["¿Qué es una transición justa?", "Una transición que no deja atrás a trabajadores y regiones, reparte beneficios y respeta derechos."], ["¿Qué es la pobreza energética?", "Cuando un hogar no puede pagar la energía que necesita para vivir bien."], ["Nombra tres acciones personales para la transición.", "Ahorrar energía, calcular la huella, reciclar baterías, usar transporte público, informarse, participar."]],
      quiz: [
        { t: "om", p: "Una transición justa busca…", o: ["Que nadie quede atrás y los beneficios se repartan", "Cerrar centrales sin apoyar a nadie", "Subir las tarifas a los pobres", "Detener las renovables"], c: 0, e: "Incluye a trabajadores y comunidades." },
        { t: "om", p: "La pobreza energética es…", o: ["No poder pagar la energía necesaria para vivir bien", "Tener demasiados paneles", "Vivir sin internet", "Usar focos LED"], c: 0, e: "Afecta salud y bienestar." },
        { t: "vf", p: "Compartir lo que aprendiste sobre recibos y fraudes ayuda a tu comunidad.", c: true, e: "La información protege." },
        { t: "om", p: "¿Qué región de México depende del carbón y necesitará una transición justa?", o: ["La región carbonífera de Coahuila", "La península de Yucatán", "Baja California Sur", "Quintana Roo"], c: 0, e: "Minas y centrales de carbón." },
        { t: "om", p: "Una acción en la escuela puede ser…", o: ["Hacer una auditoría energética", "Dejar las luces encendidas", "Tirar pilas a la basura", "Ignorar el recibo"], c: 0, e: "Es el proyecto C del curso." }
      ],
      res: ["La transición justa no deja atrás a trabajadores ni regiones.", "Busca repartir beneficios y evitar la pobreza energética.", "En casa: ahorro, huella, calentador o paneles, reciclaje.", "En la escuela y comunidad: auditorías, información y participación.", "Con este curso ya puedes entender, calcular, decidir y explicar."]
    }
  ]
});
