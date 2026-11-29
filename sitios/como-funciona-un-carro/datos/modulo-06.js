// M6. Encendido y computadora del motor
registrarModulo({
  id: "m6", n: 6, nivel: 2, t: "Encendido y computadora del motor", quizMin: 25, quizN: 15,
  obj: "Explicar el encendido, la computadora del motor, los sensores y actuadores, y leer códigos OBD-II.",
  acts: ["Localizar el conector OBD-II de tu carro (lección 6.6).", "Leer los códigos con un escáner económico o con el [escáner virtual](#/simulacion/S17) (lección 6.7).", "Revisar una bujía con el motor frío (lección 6.1).", "Mover sensores en la simulación [S7](#/simulacion/S7) y observar cómo responde la ECU."],
  sims: ["S7", "S17"], calcs: [],
  eval: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %. Consulta también las [fichas de códigos OBD-II](#/obd).",
  extra: [
    { t:"rel", p:"Relaciona cada sensor con lo que mide:", pares:[["MAF", "Masa de aire que entra"], ["CKP", "Posición y rpm del cigüeñal"], ["ECT", "Temperatura del refrigerante"], ["TPS", "Posición de la mariposa"], ["O₂", "Oxígeno en el escape"]], e:"Cada sensor da a la ECU un dato para calcular la inyección y el encendido.", lec:"6.4" },
    { t:"om", p:"¿Qué letra inicial tienen los códigos OBD-II del tren motriz (motor y transmisión)?", o:["P", "B", "C", "U"], c:0, e:"P = tren motriz; B = carrocería; C = chasis; U = red.", lec:"6.7" }
  ],
  lecciones: [
    {
      id: "6.1", e: true, t: "La bujía y la chispa", min: 35,
      d: "Partes de la bujía, grado térmico, calibración y lectura de bujías usadas.",
      preg: "Una bujía produce entre 20 y 40 millones de chispas en su vida. ¿Qué pasa cuando se gasta?",
      obj: ["Identificar las partes de una bujía.", "Explicar el grado térmico y la calibración.", "Interpretar el aspecto de una bujía usada."],
      txt: `La **bujía** hace saltar una chispa entre dos electrodos dentro de la cámara de combustión. Para que salte esa chispa a través de la mezcla comprimida hacen falta entre **20 000 y 40 000 voltios**: los genera la bobina (lección [6.2](#/leccion/6.2)).

## Partes de una bujía
- **Terminal:** donde se conecta el cable o la bobina.
- **Aislador de cerámica:** blanco, separa el voltaje del cuerpo metálico. Sus «costillas» evitan que la chispa salte por fuera.
- **Cuerpo metálico con rosca:** se atornilla en la cabeza y lleva el **hexágono** para la llave de bujías.
- **Electrodo central:** por donde llega el alto voltaje.
- **Electrodo de masa (lateral):** el «gancho» metálico unido al cuerpo.
- **Calibración (*gap*):** la separación entre los electrodos, normalmente de **0,7 a 1,1 mm**. Si es muy pequeña, la chispa es débil; si es muy grande, al motor le cuesta hacerla saltar y puede fallar.

## Materiales
- **Cobre/níquel:** baratas, duran 20 000–40 000 km.
- **Platino e iridio:** electrodos finos y muy resistentes al desgaste, duran **60 000–120 000 km** o más. Son las que llevan casi todos los carros modernos.

## El grado térmico
Indica qué tan rápido la bujía **disipa el calor** de su punta hacia la cabeza. Una bujía **caliente** (aislador largo) se mantiene más caliente y se autolimpia en motores que trabajan fríos; una **fría** (aislador corto) evacúa el calor rápido y se usa en motores de alto rendimiento o turbo. Usar un grado equivocado puede ensuciar la bujía o provocar preencendido. **Usa siempre la bujía que indica el manual.**

## Leer una bujía usada
| Aspecto | Significa |
|---|---|
| Aislador gris claro o café claro, sin depósitos | Combustión normal ✓ |
| Hollín negro y seco | Mezcla rica, filtro de aire tapado, mucho ralentí |
| Negra y aceitosa | El cilindro quema aceite (anillos, sellos de válvula) |
| Blanca, con ampollas o electrodos derretidos | Demasiado calor: mezcla pobre, detonación, grado térmico incorrecto 🔴 grave |
| Electrodos muy redondeados, calibración grande | Desgaste normal: toca cambiarla |
| Depósitos blancos o verdosos | Aditivos o refrigerante quemándose |

## Bujías y fallos de encendido
Una bujía gastada, sucia o rota produce **fallos de encendido** (*misfire*): el cilindro no quema la mezcla, el motor tiembla, pierde potencia, gasta más y el combustible sin quemar llega al catalizador, donde se quema y lo **sobrecalienta**. Si el Check Engine **parpadea**, es eso: maneja lo mínimo.`,
      asi: `En un motor moderno, las bujías están **debajo de las bobinas** (una sobre cada cilindro, encima de la cabeza o en el centro de la tapa de punterías). En motores antiguos, salen **cables** gruesos del distribuidor hacia cada bujía. En el manual, busca el intervalo de cambio y el tipo exacto de bujía (marca y número de referencia o equivalente).`,
      ej: `**Leer las bujías de un cilindro problemático.** En el motor de Rosa, el cilindro 3 tiene fallos de encendido ([P0303](#/obd/P0303)). Las bujías 1, 2 y 4 están gris claro; la 3 está **negra y aceitosa**. No es la bobina ni la bujía: ese cilindro está quemando aceite (anillos o sellos de válvula). Cambiar la bujía solo aliviará un tiempo. El taller hará una prueba de compresión de ese cilindro.`,
      prac: { s:"a", t:"Revisa una bujía (motor frío)", tiempo:"30 min", h:"Llave de bujías del tamaño correcto (con goma interior), matraca, extensión, calibrador de bujías, torquímetro, guantes y lentes.", seg:"Motor **completamente frío** (al menos 2 horas apagado): una cabeza de aluminio caliente puede dañar la rosca. Llave fuera, batería no necesaria desconectarla para esta tarea salvo que el manual lo indique.", pasos:["Quita la cubierta del motor si la tiene y localiza la bobina del cilindro 1.", "Desconecta el conector de la bobina (presiona la pestaña, no jales del cable) y sácala girándola un poco.", "Sopla o aspira la suciedad del pozo de la bujía antes de aflojarla, para que no caiga al cilindro.", "Afloja la bujía con la llave de bujías y sácala con la mano.", "Compara su aspecto con la tabla de la lección y mide la calibración.", "Vuelve a colocarla **a mano** (o con la goma de la llave) las primeras vueltas para no cruzar la rosca y aprieta con el torquímetro al par del manual.", "Coloca la bobina y su conector hasta oír el clic."], obs:"La bujía vuelve a su sitio sin forzar la rosca y el motor arranca normal, sin temblar.", residuos:"Las bujías viejas son metal y cerámica: llévalas a reciclaje de metales.", alt:"Usa la tabla con fotos de bujías de un manual en línea y clasifícalas." },
      mitos: ["«Hay que limpiar las bujías con cepillo de alambre.» Las de iridio y platino se dañan; si están mal, se cambian.", "«Las bujías más caras dan más potencia.» Una bujía de la especificación correcta es lo mejor; las de iridio duran más, no dan caballos extra.", "«Apretar más la bujía evita que se afloje.» Un exceso de par puede romperla o dañar la rosca de la cabeza (una reparación muy cara)."],
      taller: `Deja el cambio de bujías al taller si están bajo el múltiple de admisión (en algunos V6 hay que desmontarlo), si una bujía se resiste mucho a salir (podría romperse dentro) o si no tienes torquímetro. Si ves electrodos derretidos, el motor tiene un problema de calor grave que hay que diagnosticar.`,
      res: ["La bujía hace saltar una chispa de 20 000–40 000 V entre sus electrodos.", "La calibración típica es de 0,7–1,1 mm.", "Las de iridio y platino duran 60 000–120 000 km.", "El aspecto de una bujía usada revela cómo quema el cilindro.", "Una bujía gastada causa fallos de encendido y puede dañar el catalizador."],
      q: [
        { t:"om", p:"¿Qué voltaje aproximado necesita una bujía para hacer saltar la chispa?", o:["20 000–40 000 V", "12 V", "120 V", "1 000 000 V"], c:0, e:"La bobina eleva los 12 V de la batería." },
        { t:"om", p:"Una bujía negra y aceitosa indica que el cilindro…", o:["Quema aceite", "Funciona perfecto", "Tiene mezcla pobre", "No recibe chispa nunca"], c:0, e:"Anillos o sellos de válvula dejan pasar aceite." },
        { t:"vf", p:"Las bujías se deben cambiar con el motor caliente para que salgan más fácil.", c:false, e:"Con la cabeza de aluminio caliente la rosca puede dañarse: siempre en frío." },
        { t:"om", p:"¿Por qué se colocan las bujías a mano las primeras vueltas?", o:["Para no cruzar la rosca", "Para que se calienten", "Para medir la chispa", "Por costumbre"], c:0, e:"Una rosca cruzada en la cabeza es una reparación cara." },
        { t:"om", p:"Si el Check Engine parpadea por fallos de encendido, ¿qué riesgo hay?", o:["Dañar el catalizador por sobrecalentamiento", "Que se ponche una llanta", "Que se descargue el aire acondicionado", "Ninguno"], c:0, e:"El combustible sin quemar se quema en el catalizador." }
      ]
    },
    {
      id: "6.2", t: "Del distribuidor a la bobina por cilindro", min: 35,
      d: "Platinos, distribuidor, encendido electrónico y bobinas individuales; tiempo de encendido y avance.",
      preg: "En una pickup de los años setenta, cada cierto tiempo había que «afinar los platinos». ¿Qué eran?",
      obj: ["Explicar cómo una bobina eleva el voltaje.", "Describir la evolución de los sistemas de encendido.", "Explicar el avance del encendido."],
      txt: `## La bobina: de 12 a 30 000 voltios
La **bobina de encendido** es un transformador con dos devanados de alambre alrededor de un núcleo de hierro: el **primario** (pocas vueltas de alambre grueso) y el **secundario** (miles de vueltas de alambre finísimo). Funciona así:
1. Por el primario circula corriente de la batería y se crea un **campo magnético**.
2. En el instante exacto de la chispa, esa corriente se **corta** de golpe.
3. El campo magnético colapsa e **induce** en el secundario un voltaje altísimo (20 000–40 000 V), que salta en la bujía.

El momento del corte lo decide el sistema de encendido. Así evolucionó:

## 1. Platinos y distribuidor (hasta los 80)
El **distribuidor** es una pieza giratoria movida por el árbol de levas. Dentro tiene:
- Los **platinos** (ruptor): un contacto que una leva abre y cierra; al abrirse, corta la corriente de la bobina. Se desgastaban y había que **ajustarlos y cambiarlos** cada 10 000–20 000 km, junto con el **condensador**.
- El **rotor** y la **tapa**: el rotor gira y reparte el alto voltaje a los cables de cada bujía en el orden de encendido.
- Un **avance centrífugo** (contrapesos) y un **avance por vacío** (una cápsula) que adelantaban la chispa según las rpm y la carga.

## 2. Encendido electrónico con distribuidor (80–90)
Un **sensor** magnético o de efecto Hall reemplazó a los platinos, y un módulo electrónico cortaba la corriente: sin desgaste ni ajustes. Es la mejora más común al restaurar una pickup clásica (lección [23.9](#/leccion/23.9)).

## 3. Encendido sin distribuidor (DIS)
La ECU, con el sensor del cigüeñal, controla bobinas dobles que disparan dos bujías a la vez (una en compresión y otra en escape: «chispa perdida»).

## 4. Bobina por cilindro (COP, actual)
Cada bujía tiene su **propia bobina encima**, sin cables. La ECU controla cada una por separado con precisión total. Si una bobina falla, solo falla ese cilindro: fácil de diagnosticar intercambiando bobinas.

## El tiempo y el avance del encendido
La combustión tarda unos 2 milisegundos en desarrollarse. Para que la presión máxima llegue **justo después del PMS**, la chispa debe saltar **antes**:
- En **ralentí**: unos 5–15° antes del PMS.
- A **altas rpm**: hasta 30–40° antes, porque en el mismo tiempo el cigüeñal gira más grados.
- Con **mucha carga** y riesgo de detonación: la ECU retrasa la chispa.

En los carros con distribuidor, el tiempo base se ajustaba con una **lámpara estroboscópica** apuntada a unas marcas en la polea del cigüeñal. En los modernos lo controla la ECU y no se ajusta.`,
      asi: `Mira encima de tu motor: si ves **bobinas individuales** (unos «tapones» alargados con un conector cada uno, uno por cilindro), tienes encendido COP. Si ves un **distribuidor** (una pieza redonda con una tapa de la que salen varios cables gruesos), es un sistema antiguo. Si hay una bobina en bloque con cables a las bujías, es DIS.`,
      ej: `**Diagnóstico por intercambio.** El escáner da [P0302](#/obd/P0302): fallo de encendido en el cilindro 2. En un motor COP, Javier intercambia las bobinas de los cilindros 2 y 3 (motor frío), borra los códigos y maneja. Si ahora aparece **P0303**, la falla viajó con la bobina: la bobina está mala. Si sigue en **P0302**, intercambia las bujías; si sigue, el problema es el inyector o la compresión de ese cilindro. Esta prueba no cuesta nada y evita cambiar piezas a ciegas.`,
      prac: { s:"v", t:"Identifica tu sistema de encendido", tiempo:"10 min", h:"Lámpara.", seg:"Motor apagado. Nunca toques bobinas ni cables de bujía con el motor encendido: dan descargas fuertes.", pasos:["Abre el cofre y busca las bobinas, los cables de bujía o el distribuidor.", "Decide si tu sistema es de distribuidor, DIS o bobina por cilindro.", "Cuenta las bobinas y compáralas con el número de cilindros.", "Lee en la lección 6.7 cómo usarías el intercambio de bobinas para diagnosticar."], obs:"Sabes qué sistema de encendido tienes.", alt:"Busca fotos de los tres sistemas y descríbelos." },
      mitos: ["«Las bobinas no fallan.» Las COP fallan con el calor y la humedad; son una causa muy común de fallos de encendido.", "«Con encendido electrónico ya no hay que afinar nada.» No hay platinos, pero las bujías se siguen cambiando.", "«Más avance siempre da más potencia.» Demasiado avance provoca detonación."],
      taller: `Las bobinas manejan **decenas de miles de voltios**: nunca las toques con el motor encendido, y menos si tienes un marcapasos o problemas del corazón. El ajuste del tiempo en motores con distribuidor necesita lámpara estroboscópica y el dato del fabricante: si no los tienes, déjalo al taller.`,
      res: ["La bobina eleva 12 V a 20 000–40 000 V cortando de golpe la corriente del primario.", "Los platinos y el distribuidor necesitaban ajustes frecuentes.", "Hoy casi todos los motores tienen una bobina por cilindro controlada por la ECU.", "La chispa se adelanta más a altas rpm y se retrasa si hay detonación.", "Intercambiar bobinas es una forma sencilla de diagnosticar un fallo de encendido."],
      q: [
        { t:"om", p:"¿Qué hace la bobina de encendido?", o:["Eleva el voltaje de 12 V a decenas de miles de voltios", "Mide la gasolina", "Enfría el motor", "Carga la batería"], c:0, e:"Al cortar la corriente del primario se induce alto voltaje en el secundario." },
        { t:"om", p:"¿Qué eran los platinos?", o:["Un contacto mecánico que cortaba la corriente de la bobina", "Un tipo de bujía", "Un filtro", "Una llanta"], c:0, e:"Se desgastaban y había que ajustarlos." },
        { t:"vf", p:"A altas rpm la chispa debe saltar con más grados de anticipación que en ralentí.", c:true, e:"En el mismo tiempo de combustión el cigüeñal gira más grados." },
        { t:"om", p:"Intercambias las bobinas 2 y 3 y el fallo pasa del cilindro 2 al 3. ¿Qué está mal?", o:["La bobina", "La bujía del cilindro 2", "El inyector del 2", "La compresión del 2"], c:0, e:"La falla viajó con la bobina." },
        { t:"om", p:"¿Qué sistema es el más común en los carros actuales?", o:["Bobina por cilindro (COP)", "Platinos", "Magneto", "Distribuidor con platinos"], c:0, e:"Cada bujía tiene su bobina controlada por la ECU." }
      ]
    },
    {
      id: "6.3", e: true, t: "La computadora del motor (ECU)", min: 40,
      d: "Entradas, procesamiento, salidas; mapas; el carro moderno como red de computadoras.",
      preg: "La computadora de tu motor toma cientos de decisiones por segundo. ¿Con qué información y para qué?",
      obj: ["Explicar el esquema entradas–procesamiento–salidas.", "Describir qué controla la ECU.", "Entender qué son los mapas y la memoria de fallas."],
      txt: `La **ECU** (unidad de control del motor; también ECM o PCM si controla motor y transmisión) es una computadora resistente al calor y a las vibraciones, normalmente en el compartimento del motor o bajo el tablero. Su trabajo es que el motor dé la potencia que pides con el **mínimo consumo y las mínimas emisiones**, y protegerlo.

## Entradas, procesamiento y salidas
Funciona como cualquier computadora:
1. **Entradas (sensores):** le dicen cómo está el motor: cuánto aire entra, a qué rpm gira, a qué temperatura está, cuánto acelerador pides, cuánto oxígeno hay en el escape, si hay detonación… (lección [6.4](#/leccion/6.4)).
2. **Procesamiento:** compara los datos con sus **mapas** y calcula.
3. **Salidas (actuadores):** ordena cuánto y cuándo inyectar, cuándo dar la chispa, cuánto abrir la mariposa, cuándo encender el ventilador… (lección [6.5](#/leccion/6.5)).

Todo esto se repite **cientos de veces por segundo**.

## Los mapas
Un **mapa** es una tabla guardada en la memoria de la ECU. Por ejemplo, el mapa de encendido dice: «a 3000 rpm y 50 % de carga, avance de 28°». Hay mapas de inyección, de encendido, de presión del turbo, de distribución variable, etc. El fabricante los calibra durante años de pruebas buscando un equilibrio entre potencia, consumo, emisiones, durabilidad y calidad de los combustibles de cada mercado.

La **reprogramación** (*remap*) consiste en cambiar esos mapas para obtener más potencia: puede funcionar, pero reduce los márgenes de seguridad (lección [22.3](#/leccion/22.3)).

## Lo que controla la ECU del motor
- Inyección (cantidad, momento y número de inyecciones).
- Encendido (avance y bobinas).
- Mariposa electrónica y ralentí.
- Distribución variable.
- Presión del turbo.
- Ventilador del radiador.
- Bomba de combustible.
- Sistemas de emisiones: EGR, EVAP, calentadores de los sensores de oxígeno, regeneración del filtro de partículas.
- El testigo **Check Engine** y la memoria de fallas.

## Autodiagnóstico y memoria de fallas
La ECU vigila constantemente que cada sensor dé valores lógicos y que cada sistema funcione. Si detecta algo raro, **guarda un código de falla** (DTC), registra las condiciones del momento (*freeze frame*) y, si la falla afecta las emisiones o la seguridad, enciende el Check Engine. Si un sensor importante falla, puede usar un **valor de reemplazo** y entrar en **modo de emergencia** (*limp mode*) para que puedas llegar al taller (lección [6.8](#/leccion/6.8)).

## Un carro, muchas computadoras
Un carro moderno tiene entre **20 y más de 100** módulos electrónicos: motor, transmisión (TCM), frenos ABS, bolsas de aire, carrocería (BCM: luces, seguros, vidrios), tablero, climatización, dirección eléctrica… Se comunican por una red, normalmente **CAN** (lección [15.3](#/leccion/15.3)).`,
      asi: `Busca en el manual o en internet dónde está la ECU de tu carro: suele ser una caja metálica con uno o dos conectores grandes, en el compartimento del motor (cerca de la batería o del filtro de aire) o detrás del tablero. No hace falta tocarla: lo importante es saber que existe y que la batería y sus tierras deben estar en buen estado, porque la ECU es sensible a los voltajes bajos.`,
      ej: `**La ECU protegiendo el motor.** Una tarde de calor, Lucía sube un puerto con el carro cargado. La temperatura del refrigerante sube a 108 °C. La ECU, al ver ese dato: enciende el ventilador al máximo, **apaga el compresor del aire acondicionado** para quitarle carga al motor, enriquece un poco la mezcla para enfriar los cilindros y retrasa el encendido para evitar la detonación. Lucía nota el aire acondicionado menos frío y algo menos de fuerza, pero el motor queda protegido.`,
      prac: { s:"v", t:"Ubica la ECU y piensa en sus entradas y salidas", tiempo:"15 min", h:"Manual o información en línea, la simulación S7.", pasos:["Busca dónde está la ECU de tu carro.", "Abre la simulación [S7](#/simulacion/S7) y mueve el acelerador, las rpm y la temperatura.", "Anota cómo cambian el tiempo de inyección y el avance del encendido.", "Haz una tabla de tres columnas: entradas, lo que decide la ECU y salidas."], obs:"Tu tabla muestra al menos cinco entradas y cinco salidas.", sim:"S7" },
      mitos: ["«Desconectar la batería reinicia la ECU y arregla las fallas.» Borra algunos datos aprendidos, pero no repara nada; además puede borrar códigos que el taller necesita.", "«La ECU de cualquier carro igual sirve.» Cada ECU está programada para un motor, una transmisión y un inmovilizador concretos.", "«Una reprogramación siempre es segura porque la ECU se protege sola.» Reduce los márgenes que dejó el fabricante."],
      taller: `Si varios testigos se encienden a la vez, el carro entra en modo de emergencia o hay fallas eléctricas raras, revisa primero la **batería** y las **tierras** (lección [14.8](#/leccion/14.8)): un voltaje bajo confunde a las computadoras. El diagnóstico de una ECU dañada y su reemplazo (con programación del inmovilizador) es trabajo de taller especializado.`,
      res: ["La ECU lee sensores, consulta sus mapas y manda a los actuadores.", "Repite el cálculo cientos de veces por segundo.", "Controla inyección, encendido, mariposa, turbo, ventilador y emisiones.", "Guarda códigos de falla y puede entrar en modo de emergencia.", "Un carro moderno tiene decenas de módulos conectados en red."],
      q: [
        { t:"om", p:"¿Qué son las entradas de la ECU?", o:["Los sensores", "Los inyectores", "Las bujías", "Las llantas"], c:0, e:"Los sensores informan; los actuadores obedecen." },
        { t:"om", p:"¿Qué es un mapa de la ECU?", o:["Una tabla con valores según rpm y carga", "Un GPS", "El diagrama de fusibles", "El manual del propietario"], c:0, e:"Por ejemplo, el avance del encendido para cada combinación." },
        { t:"vf", p:"Si un sensor importante falla, la ECU puede entrar en modo de emergencia para que llegues al taller.", c:true, e:"Usa valores de reemplazo y limita la potencia." },
        { t:"om", p:"¿Qué controla la ECU del motor?", o:["Inyección, encendido, mariposa y ventilador, entre otros", "Solo el radio", "Solo las luces", "La presión de las llantas"], c:0, e:"También el turbo, la distribución variable y las emisiones." },
        { t:"om", p:"¿Qué conviene revisar primero ante fallas electrónicas raras y varios testigos encendidos?", o:["La batería y las tierras", "El color de la pintura", "El aire acondicionado", "El limpiaparabrisas"], c:0, e:"Un voltaje bajo confunde a las computadoras." }
      ]
    },
    {
      id: "6.4", e: true, t: "Sensores principales", min: 50,
      d: "MAF, MAP, TPS, CKP, CMP, sensor de O₂, ECT, IAT y sensor de detonación: qué miden y qué pasa cuando fallan.",
      preg: "Si el sensor de temperatura le dice a la ECU que el motor está a −40 °C en pleno verano, ¿qué crees que pasará?",
      obj: ["Describir qué mide cada sensor principal.", "Relacionar fallas de sensores con síntomas.", "Ubicar los sensores en el motor."],
      txt: `Los **sensores** convierten una magnitud física (presión, temperatura, posición, velocidad) en una **señal eléctrica** que la ECU entiende, normalmente un voltaje entre 0 y 5 V o una serie de pulsos.

| Sensor | Qué mide | Dónde está | Si falla… |
|---|---|---|---|
| **MAF** (flujo de masa de aire) | La masa de aire que entra | Entre el filtro de aire y el cuerpo de aceleración | Tirones, poca potencia, mezcla incorrecta, P0101 |
| **MAP** (presión absoluta del múltiple) | La presión (o vacío) en el múltiple | En el múltiple de admisión | Mezcla incorrecta, ralentí irregular |
| **IAT** (temperatura del aire) | La temperatura del aire de admisión | A menudo integrado en el MAF | Ajustes de mezcla incorrectos |
| **TPS** (posición de la mariposa) | Cuánto está abierta la mariposa | En el cuerpo de aceleración | Tirones, ralentí alto, modo de emergencia |
| **APP** (posición del pedal) | Cuánto pisas el acelerador | En el pedal | Modo de emergencia con poca potencia |
| **CKP** (posición del cigüeñal) | La posición exacta y las rpm del cigüeñal | Junto a la polea o al volante motor | **El motor no arranca** o se apaga; P0335 |
| **CMP** (posición del árbol de levas) | En qué tiempo está cada cilindro | En la cabeza | Arranque largo, fallas de distribución variable |
| **ECT** (temperatura del refrigerante) | La temperatura del motor | En la cabeza o junto al termostato | Arranque difícil, consumo alto, ventilador siempre encendido |
| **O₂ o lambda** | Oxígeno en el escape | En el escape, antes y después del catalizador | Consumo alto, P0130–P0141, catalizador |
| **De detonación** | Vibraciones del cascabeleo | Atornillado al bloque | Encendido retrasado, menos potencia; P0325 |
| **De presión de aceite** | La presión del aceite | En el bloque | Testigo de aceite (¡revisa el nivel!) |
| **De velocidad del vehículo** | La velocidad | Transmisión o ruedas | Velocímetro, cambios de la automática |

## El CKP: el más importante
Sin la señal del cigüeñal, la ECU no sabe dónde están los pistones y **no dispara ni inyectores ni bujías**: el motor gira pero no arranca. Una pista: si al dar marcha el **tacómetro no se mueve nada**, sospecha del CKP. A veces falla solo en caliente: el motor se apaga después de un rato y vuelve a arrancar cuando se enfría.

## El ECT: un sensor que engaña
Si el sensor de temperatura se desconecta, marca una temperatura imposible (−40 °C). La ECU cree que el motor está congelado: **enriquece muchísimo** la mezcla (humo negro, consumo enorme) y enciende el ventilador por seguridad. Por eso un sensor de pocos pesos puede disparar el consumo.

## Los sensores de oxígeno
- El de **antes del catalizador** (sensor 1) le dice a la ECU si la mezcla salió rica o pobre, y su señal **oscila** rápidamente entre 0,1 y 0,9 V cuando todo está bien (en sensores de banda ancha, la señal es distinta).
- El de **después** (sensor 2) vigila el catalizador: su señal debe ser **estable**. Si copia al primero, el catalizador no funciona ([P0420](#/obd/P0420)).

## No cambies sensores a ciegas
Un código que dice «sensor de oxígeno» no siempre significa que el sensor esté mal: puede ser su cableado, su conector o una fuga de escape que lo engaña. Revisa siempre el conector y los datos en vivo antes de comprar.`,
      asi: `Con el motor apagado, busca: el **MAF** (en el ducto después de la caja del filtro, con un conector), el **TPS** o el motor de la mariposa (en el cuerpo de aceleración), el **ECT** (cerca de la toma de agua o del termostato, con un conector de 2 o 3 cables) y, bajo el carro desde un lado, los **sensores de oxígeno** atornillados al tubo de escape con su cable.`,
      ej: `**Un sensor barato, un consumo caro.** El carro de Ernesto empezó a gastar un 40 % más, echa humo negro y el ventilador no se apaga nunca. El escáner muestra **P0118** y la temperatura del refrigerante en datos en vivo: **−40 °C** con el motor caliente. El conector del sensor ECT estaba sulfatado. Al limpiarlo y cambiar el sensor, la lectura vuelve a 90 °C, el ventilador se apaga y el consumo vuelve a la normalidad.`,
      prac: { s:"v", t:"Encuentra cinco sensores y simula sus fallas", tiempo:"20 min", h:"Lámpara, manual, la simulación S7.", seg:"Motor apagado y frío. No desconectes sensores con el motor encendido.", pasos:["Localiza en tu motor el MAF (o el MAP), el cuerpo de aceleración, el sensor de temperatura y al menos un sensor de oxígeno.", "En la simulación [S7](#/simulacion/S7), elige «sensor de temperatura desconectado» y observa lo que hace la ECU.", "Prueba también «MAF sucio» y «toma de aire falsa».", "Anota el código probable de cada falla y búscalo en las [fichas OBD](#/obd)."], obs:"Relacionas cada falla con su síntoma y su código.", sim:"S7" },
      mitos: ["«Si el código dice sensor, hay que cambiar el sensor.» Revisa antes el cableado, el conector y las condiciones que pueden engañarlo.", "«Los sensores de oxígeno duran para siempre.» Envejecen y se vuelven lentos; suelen cambiarse entre 100 000 y 160 000 km.", "«Un sensor genérico barato es igual.» Algunos funcionan bien, pero en sensores como el MAF o el de oxígeno las diferencias de calidad se notan."],
      taller: `Para diagnosticar sensores se usan el **escáner** (datos en vivo) y el **multímetro** o el osciloscopio. Si no sabes interpretar las lecturas, pide al taller que te muestre los datos en vivo antes y después de la reparación.`,
      res: ["Los sensores convierten magnitudes físicas en señales eléctricas.", "El CKP es imprescindible: sin él, el motor no arranca.", "Un ECT desconectado hace que la ECU crea que el motor está congelado.", "El sensor de oxígeno 1 controla la mezcla; el 2 vigila el catalizador.", "Revisa conectores y datos en vivo antes de cambiar un sensor."],
      q: [
        { t:"om", p:"Si al dar marcha el tacómetro no se mueve y el motor no arranca, ¿qué sensor sospechas?", o:["El de posición del cigüeñal (CKP)", "El de temperatura del aire", "El de lluvia", "El TPMS"], c:0, e:"Sin la señal del CKP, la ECU no dispara inyectores ni bujías." },
        { t:"om", p:"¿Qué hace la ECU si el sensor de temperatura marca −40 °C con el motor caliente?", o:["Enriquece mucho la mezcla y enciende el ventilador", "Apaga el motor", "Nada", "Baja el ralentí"], c:0, e:"Cree que el motor está congelado." },
        { t:"vf", p:"La señal del sensor de oxígeno después del catalizador debe ser más estable que la del sensor de antes.", c:true, e:"Si las dos oscilan igual, el catalizador no funciona." },
        { t:"om", p:"¿Dónde está normalmente el sensor de detonación?", o:["Atornillado al bloque del motor", "En el tanque", "En el volante", "En la llanta"], c:0, e:"Funciona como un micrófono que escucha el cascabeleo." },
        { t:"rel", p:"Relaciona cada sensor con su falla típica:", pares:[["CKP", "El motor no arranca"], ["MAF sucio", "Tirones y poca potencia"], ["ECT desconectado", "Consumo alto y ventilador siempre encendido"], ["Detonación", "Encendido retrasado y menos fuerza"]], e:"Conocer estas relaciones acelera el diagnóstico." }
      ]
    },
    {
      id: "6.5", t: "Actuadores", min: 35,
      d: "Inyectores, bobinas, mariposa electrónica, válvula IAC, distribución variable y ventiladores.",
      preg: "La ECU no tiene manos. ¿Cómo hace para mover la mariposa, abrir los inyectores o encender el ventilador?",
      obj: ["Definir qué es un actuador.", "Describir los actuadores principales del motor.", "Reconocer síntomas de actuadores fallando."],
      txt: `Un **actuador** convierte una orden eléctrica de la ECU en una **acción física**: abrir, cerrar, mover, girar o calentar. Si los sensores son los sentidos, los actuadores son los músculos.

## Cómo los controla la ECU
La mayoría de los actuadores son **solenoides** (bobinas que mueven un núcleo de hierro) o **pequeños motores eléctricos**. La ECU los controla:
- **Encendiendo y apagando** (por ejemplo, un relevador del ventilador).
- Con **pulsos** cuya duración controla la cantidad (inyectores).
- Con **modulación por ancho de pulso (PWM)**: enciende y apaga muy rápido; cuanto más tiempo encendido en cada ciclo, más fuerza o más apertura (solenoides de distribución variable, válvula del turbo).

## Los actuadores principales
| Actuador | Qué hace | Síntomas si falla |
|---|---|---|
| **Inyectores** | Rocían el combustible | Fallos de encendido, consumo, olor a gasolina |
| **Bobinas** | Generan la chispa | Fallos de encendido en un cilindro |
| **Mariposa electrónica** | Regula el aire según el pedal | Modo de emergencia, ralentí inestable, P2135 |
| **Válvula de control de ralentí (IAC)** | En carros sin mariposa electrónica, deja pasar aire en ralentí | Ralentí alto, bajo o se apaga, P0505 |
| **Solenoides de distribución variable** | Mueven los árboles de levas con presión de aceite | Ralentí irregular, poca fuerza, P0010–P0011 |
| **Relevador de la bomba de combustible** | Enciende la bomba | No arranca |
| **Ventilador del radiador** | Enfría el radiador | Sobrecalentamiento en tráfico |
| **Válvula EGR** | Recircula gases de escape | Tirones, ralentí inestable, P0401 |
| **Válvula de purga EVAP** | Manda los vapores del tanque al motor | Cuesta arrancar tras cargar, P0496 |
| **Actuador del turbo** | Controla la válvula de alivio o la geometría variable | Poca o demasiada presión, P0299, P0234 |
| **Calentadores de los sensores de oxígeno** | Calientan el sensor para que trabaje pronto | P0135, P0141 |

## La mariposa electrónica
En casi todos los carros modernos el pedal no mueve un cable, sino un **sensor** (APP). La ECU lee cuánto pisas y decide cuánto abrir la mariposa con un motor eléctrico, comprobando su posición con el TPS. Así puede suavizar los acelerones, controlar la tracción y el crucero, y proteger el motor. Por seguridad, tanto el pedal como la mariposa tienen **dos sensores** que deben coincidir; si no, la ECU limita la potencia.

## Pruebas básicas
- Muchos escáneres permiten **activar** actuadores (encender el ventilador, la bomba, mover la EGR) para comprobar que responden.
- Con un multímetro se puede medir la **resistencia** de un inyector o de un solenoide y compararla con la especificación o con sus hermanos.`,
      asi: `Con el motor caliente en ralentí, observa (a distancia segura, cabello recogido) el **ventilador** del radiador: debe encenderse solo cuando la temperatura sube. Escucha el **tic-tic** de los inyectores. Con el motor apagado y la llave en ON, si tu mariposa es electrónica, a veces se oye un pequeño zumbido: es la autoprueba de la mariposa.`,
      ej: `**Ralentí que sube y baja.** El carro de Paola, de 2008, tiene un ralentí que sube a 1500 rpm y baja a 600, y a veces se apaga al detenerse. El código es [P0505](#/obd/P0505). Su carro tiene válvula IAC. En el taller la desmontan: está llena de carbón. La limpian con limpiador de cuerpo de aceleración, la vuelven a montar y el ralentí queda estable en 750 rpm. Si la limpieza no funcionara, se cambiaría la válvula.`,
      prac: { s:"v", t:"Observa los actuadores en funcionamiento", tiempo:"15 min", h:"Tu carro, un ayudante.", seg:"Al aire libre. Cabello recogido, nada de ropa suelta, manos lejos del ventilador y de la banda.", pasos:["Con el motor frío, arranca y deja en ralentí. Observa el tacómetro: en frío el ralentí es un poco más alto (actuador de ralentí o mariposa).", "Espera a que la aguja de temperatura llegue a la mitad y observa desde lejos cuándo se enciende el ventilador.", "Enciende el aire acondicionado y observa cómo el ralentí se ajusta para compensar la carga.", "Anota qué actuador hizo cada cosa."], obs:"El ralentí se ajusta solo en frío y con el aire acondicionado, y el ventilador se enciende con el motor caliente.", alt:"Usa la simulación [S7](#/simulacion/S7) y la [S8](#/simulacion/S8).", sim:"S8" },
      mitos: ["«Si el pedal se pisa a fondo, la mariposa siempre abre a fondo.» Con mariposa electrónica, la ECU decide; puede limitarla por tracción o seguridad.", "«El ventilador debe girar siempre que el motor esté encendido.» El eléctrico se enciende solo cuando hace falta.", "«Una válvula EGR tapada no afecta.» Puede causar tirones, detonación y más NOx."],
      taller: `Si el carro entra en modo de emergencia con poca potencia y testigos de motor o de mariposa, llévalo al taller con calma: limita la velocidad. Si el **ventilador no se enciende** y el motor se calienta en el tráfico, no sigas manejando hasta revisarlo (fusible, relevador, motor del ventilador o sensor).`,
      res: ["Los actuadores convierten órdenes eléctricas en acciones físicas.", "La ECU los controla con encendido, pulsos o PWM.", "La mariposa electrónica tiene dos sensores que deben coincidir.", "Inyectores, bobinas, ventilador, EGR, EVAP y turbo son actuadores.", "Muchos escáneres permiten activar actuadores para probarlos."],
      q: [
        { t:"om", p:"¿Qué es un actuador?", o:["Un dispositivo que convierte una orden eléctrica en una acción física", "Un sensor de temperatura", "Un fusible", "Un tipo de aceite"], c:0, e:"Son los «músculos» de la ECU." },
        { t:"om", p:"¿Qué controla la válvula IAC?", o:["El aire en ralentí", "La presión de llantas", "El nivel de aceite", "Las luces"], c:0, e:"Mantiene el ralentí en carros sin mariposa electrónica." },
        { t:"vf", p:"En una mariposa electrónica, el pedal no mueve un cable sino un sensor.", c:true, e:"La ECU decide cuánto abrir la mariposa." },
        { t:"om", p:"Si el ventilador del radiador no se enciende, el motor puede…", o:["Sobrecalentarse en el tráfico", "Gastar menos", "Frenar mejor", "Cargar más la batería"], c:0, e:"Detenido o despacio, no pasa suficiente aire por el radiador." },
        { t:"om", p:"¿Cómo se llama el control por encendido y apagado muy rápido con duración variable?", o:["Modulación por ancho de pulso (PWM)", "Corriente alterna", "Inducción", "Efecto Venturi"], c:0, e:"Se usa en solenoides y motores pequeños." }
      ]
    },
    {
      id: "6.6", e: true, t: "OBD-II y el testigo «Check Engine»", min: 40,
      d: "Qué es OBD-II, el conector de 16 pines, testigo fijo o parpadeante.",
      preg: "Se enciende la luz de un motorcito amarillo en el tablero. ¿Puedes seguir tu viaje o debes detenerte?",
      obj: ["Explicar qué es el sistema OBD-II.", "Localizar el conector de diagnóstico.", "Decidir qué hacer según el comportamiento del testigo."],
      txt: `**OBD** significa *diagnóstico a bordo*. Es el sistema con el que la computadora del carro vigila sus propios sistemas, sobre todo los que afectan las **emisiones**. La versión **OBD-II** se volvió obligatoria en Estados Unidos en **1996**; versiones equivalentes (EOBD en Europa desde 2001 en gasolina y 2004 en diésel) y adaptaciones nacionales llegaron a muchos países de Latinoamérica entre los años 2000 y 2010. Hoy casi todos los carros de gasolina y diésel lo tienen.

## Lo que aportó OBD-II
- Un **conector estándar** de 16 pines, igual en todas las marcas.
- **Códigos de falla estandarizados** (por ejemplo, P0300 significa lo mismo en cualquier carro).
- **Datos en vivo** estándar: rpm, temperatura, velocidad, ajustes de combustible, sensores de oxígeno…
- **Monitores de preparación**: pruebas que la ECU hace periódicamente para comprobar catalizador, EVAP, sensores de oxígeno, EGR, etc.
- El testigo **MIL** (*malfunction indicator lamp*), el famoso **Check Engine**: el dibujo de un motor en color ámbar.

## El conector
Es un conector trapezoidal de **16 pines**, casi siempre **debajo del tablero, del lado del conductor**, a menudo cerca de la columna de dirección o detrás de una tapita. Por ley debe estar al alcance sin herramientas. Ahí se conecta el escáner.

## Qué hacer según el testigo
| El Check Engine… | Significa | Qué hacer |
|---|---|---|
| Se enciende al dar contacto y se apaga al arrancar | Autoprueba normal | Nada ✓ |
| Se queda **encendido fijo** | La ECU detectó una falla | Puedes seguir con precaución; lee el código pronto (días, no semanas) |
| **Parpadea** | Fallos de encendido graves: el combustible sin quemar puede **destruir el catalizador** | Reduce la velocidad, evita acelerar fuerte y detente en cuanto puedas; maneja lo mínimo hasta repararlo |
| Se enciende junto con pérdida de potencia, ruidos o temperatura alta | Falla seria | Detente con seguridad y revisa |
| **Nunca** se enciende en la autoprueba | Foco fundido o quitado | Desconfía, sobre todo al comprar un usado |

## Fallas que no encienden el Check Engine
El OBD-II vigila sobre todo el motor y las emisiones. **No** te avisa de pastillas gastadas, llantas bajas (eso lo hace el TPMS, si tiene), suspensión rota o niveles bajos (salvo algunos sensores). Por eso la revisión semanal sigue siendo necesaria (lección [18.2](#/leccion/18.2)).

## El famoso tapón de gasolina
Una de las causas más comunes del Check Engine es el **tapón de gasolina mal cerrado**: el sistema EVAP detecta una fuga de vapores ([P0455](#/obd/P0455)). Si el testigo se encendió justo después de cargar gasolina, revisa el tapón: apriétalo hasta el clic. El testigo puede tardar unos días de manejo en apagarse solo.`,
      asi: `Busca el conector OBD-II de tu carro: agáchate en el asiento del conductor y mira bajo el tablero, cerca de las rodillas o de la columna de dirección. Es un conector trapezoidal con 16 contactos (dos filas de 8). Si no lo encuentras, el manual indica dónde está (sección de diagnóstico o de mantenimiento).`,
      ej: `**Fijo o parpadeante.** En carretera, a Raquel se le enciende el Check Engine **fijo**. El carro anda normal. Termina su viaje con calma y al día siguiente lee el código: [P0455](#/obd/P0455), fuga grande en el EVAP. El tapón estaba sin el clic. Tres meses después, el testigo empieza a **parpadear** y el motor tiembla en las subidas: reduce la velocidad, sale de la carretera y llama a asistencia. El código es [P0304](#/obd/P0304): una bobina rota. Si hubiera seguido manejando a fondo, el catalizador se habría dañado.`,
      prac: { s:"v", t:"Localiza el conector OBD-II", tiempo:"10 min", h:"Lámpara, manual.", pasos:["Siéntate en el asiento del conductor y busca el conector bajo el tablero.", "Cuenta sus pines: deben ser 16.", "Gira la llave a ON y comprueba que el Check Engine se enciende en la autoprueba y se apaga al arrancar.", "Revisa que el tapón de gasolina cierre con clic."], obs:"Sabes dónde conectar un escáner y tu Check Engine hace la autoprueba.", alt:"Usa el [escáner virtual](#/simulacion/S17), que te indica dónde está el conector.", sim:"S17" },
      mitos: ["«Si el Check Engine está fijo y el carro anda bien, no pasa nada.» Puede ser algo menor, pero también una falla que empeora; lee el código pronto.", "«Quitar la batería apaga el testigo y arregla el problema.» Solo borra la memoria; la falla sigue y el testigo volverá.", "«El Check Engine avisa de todo.» No avisa de frenos, llantas ni suspensión."],
      taller: `Detente en cuanto sea seguro si el Check Engine **parpadea**, si se enciende con temperatura alta, pérdida de potencia fuerte, ruidos o humo. Si está fijo y el carro anda bien, lee el código en los próximos días (muchas refaccionarias lo hacen gratis o un escáner básico cuesta poco).`,
      res: ["OBD-II es el autodiagnóstico estandarizado de los carros modernos.", "El conector de 16 pines está bajo el tablero, del lado del conductor.", "Check Engine fijo: falla, revisa pronto. Parpadeante: detente pronto, puede dañar el catalizador.", "El OBD-II no vigila frenos, llantas ni suspensión.", "Un tapón de gasolina flojo es una causa muy común del testigo."],
      q: [
        { t:"om", p:"¿Cuántos pines tiene el conector OBD-II?", o:["16", "4", "32", "8"], c:0, e:"Es un conector trapezoidal estándar de 16 pines." },
        { t:"om", p:"El Check Engine parpadea y el motor tiembla. ¿Qué haces?", o:["Reducir la velocidad y detenerte en cuanto sea seguro", "Acelerar para llegar antes", "Ignorarlo", "Apagar las luces"], c:0, e:"Los fallos de encendido graves pueden dañar el catalizador.", critica:true },
        { t:"vf", p:"El sistema OBD-II avisa cuando las pastillas de freno están gastadas.", c:false, e:"Vigila motor y emisiones; los frenos se revisan aparte." },
        { t:"om", p:"Se encendió el Check Engine justo después de cargar gasolina. ¿Qué revisas primero?", o:["Que el tapón esté bien cerrado", "La presión de las llantas", "El aceite de la caja", "Los limpiadores"], c:0, e:"Una fuga en el EVAP es muy común por el tapón." },
        { t:"om", p:"¿Dónde está normalmente el conector OBD-II?", o:["Bajo el tablero, del lado del conductor", "En la cajuela", "Bajo el carro", "Junto al tanque de gasolina"], c:0, e:"Debe estar al alcance sin herramientas." }
      ]
    },
    {
      id: "6.7", t: "Leer códigos con un escáner", min: 40,
      d: "Estructura P0xxx, B, C y U; datos en vivo; freeze frame; borrar códigos no es reparar.",
      preg: "El escáner dice «P0171». ¿Qué significa cada letra y número?",
      obj: ["Interpretar la estructura de un código OBD-II.", "Usar los datos en vivo y el freeze frame.", "Seguir un procedimiento correcto de diagnóstico con escáner."],
      txt: `## Tipos de escáner
- **Lector básico de códigos:** lee y borra códigos y muestra los monitores. Económico.
- **Adaptador inalámbrico** que se conecta al puerto OBD-II y a una aplicación del teléfono: lee códigos y muchos datos en vivo.
- **Escáner profesional:** además lee los módulos de transmisión, ABS, bolsas de aire y carrocería, activa actuadores y programa piezas.

## La estructura del código
Ejemplo: **P0171**

| Posición | Valor | Significado |
|---|---|---|
| 1.ª letra | **P** | Sistema: **P** tren motriz (motor y transmisión), **B** carrocería (bolsas de aire, confort), **C** chasis (ABS, suspensión), **U** red de comunicación |
| 2.º dígito | **0** | **0** = código genérico (igual en todas las marcas); **1** = específico del fabricante |
| 3.º dígito | **1** | Subsistema: 1–2 mezcla y aire/combustible, 3 encendido, 4 emisiones, 5 velocidad y ralentí, 6 computadora, 7–9 transmisión |
| 4.º y 5.º | **71** | Falla concreta |

**P0171** = tren motriz, genérico, mezcla/combustible, «sistema demasiado pobre, banco 1». En un motor en V, el **banco 1** es el lado del cilindro 1.

## Más allá del código
1. **Freeze frame:** las condiciones cuando se guardó la falla (rpm, temperatura, velocidad, carga). Te dice si pasó en frío, en ralentí, en carretera…
2. **Datos en vivo:** los valores de los sensores en tiempo real. Los más útiles para empezar:
   - Temperatura del refrigerante (debe llegar a unos 85–105 °C).
   - Ajustes de combustible de corto y largo plazo (**STFT** y **LTFT**): deben estar cerca de 0 %, entre −10 y +10 %. Valores positivos altos = la ECU agrega combustible (mezcla pobre); negativos = quita (rica).
   - Sensores de oxígeno.
   - Fallos de encendido por cilindro (en muchos carros).
3. **Códigos pendientes:** fallas detectadas una vez que todavía no encienden el testigo.
4. **Monitores de preparación:** si están «no listos», la ECU todavía no terminó sus pruebas (por ejemplo, tras borrar códigos o desconectar la batería). En muchas verificaciones vehiculares el carro no pasa con monitores «no listos».

## Procedimiento recomendado
1. Lee **todos** los códigos (activos y pendientes) y **anótalos** con su freeze frame **antes de borrar nada**.
2. Busca el significado (en las [fichas del curso](#/obd) y en información específica de tu modelo).
3. Empieza por lo más sencillo y probable: conectores, mangueras, fusibles, niveles.
4. Repara la causa.
5. Borra los códigos y **comprueba**: maneja en las mismas condiciones del freeze frame y vuelve a leer.

> **Borrar el código no es reparar.** Si la causa sigue, el código volverá. Y borrar antes de vender un carro para ocultar una falla es un engaño que se detecta porque los monitores quedan «no listos».

Practica todo esto con el [escáner virtual](#/simulacion/S17).`,
      asi: `Si tienes un escáner o un adaptador para el teléfono, conéctalo con la llave en OFF, luego gira a ON (o arranca el motor), abre la aplicación y lee los códigos y los monitores. Mira los datos en vivo con el motor caliente: temperatura del refrigerante, rpm y ajustes de combustible. Anótalos como «valores normales» de tu carro para compararlos en el futuro.`,
      ej: `**Usar el freeze frame.** El carro de Hugo tiene [P0171](#/obd/P0171). El freeze frame dice: «ralentí, 89 °C, carga 20 %». Los datos en vivo en ralentí: LTFT +18 %. Pero a 2500 rpm el LTFT baja a +4 %. Una falla que es grave en ralentí y casi desaparece a más rpm apunta a una **toma de aire falsa**: en ralentí, el aire que se cuela es mucho comparado con el poco aire que entra por la mariposa; a más rpm, es poco en proporción. El taller hace una prueba de humo y encuentra una manguera de la ventilación del cárter agrietada.`,
      prac: { s:"v", t:"Diagnostica cinco carros con el escáner virtual", tiempo:"25 min", h:"La simulación S17 (y tu escáner real si tienes).", pasos:["Abre el [escáner virtual](#/simulacion/S17).", "Para cada carro: lee los códigos, mira los datos en vivo y el freeze frame.", "Escribe tu diagnóstico antes de pulsar «Ver diagnóstico».", "Pulsa «Borrar códigos» y lee la advertencia.", "Si tienes un escáner real, lee los monitores de preparación de tu carro."], obs:"Aciertas al menos 3 de 5 diagnósticos antes de ver la solución.", sim:"S17" },
      mitos: ["«El código dice exactamente qué pieza cambiar.» Dice qué sistema o condición falló; hay que diagnosticar la causa.", "«Si borro el código y no vuelve en un día, ya está arreglado.» Algunas fallas tardan días en volver a detectarse.", "«Los adaptadores baratos dañan la computadora.» Los de calidad razonable son seguros; desconéctalos si vas a dejar el carro parado mucho tiempo para no descargar la batería."],
      taller: `Lleva el carro al taller con la lista de códigos y el freeze frame anotados: ahorrarás tiempo de diagnóstico. Desconfía de un taller que «borra el código» y te dice que ya quedó, sin explicar la causa.`,
      res: ["La primera letra indica el sistema: P, B, C o U.", "El segundo dígito: 0 genérico, 1 del fabricante.", "El freeze frame y los datos en vivo explican las condiciones de la falla.", "Ajustes de combustible altos y positivos indican mezcla pobre.", "Anota antes de borrar: borrar no es reparar."],
      q: [
        { t:"om", p:"¿Qué sistema indica un código que empieza con C?", o:["Chasis (ABS, suspensión)", "Carrocería", "Combustible", "Computadora del motor"], c:0, e:"P tren motriz, B carrocería, C chasis, U red." },
        { t:"om", p:"En P0302, ¿qué indica el «0» de la segunda posición?", o:["Que es un código genérico", "Que no hay falla", "Que es del fabricante", "El número de cilindro"], c:0, e:"Genérico: significa lo mismo en todas las marcas." },
        { t:"vf", p:"Antes de borrar un código conviene anotarlo junto con su freeze frame.", c:true, e:"Esa información es clave para el diagnóstico." },
        { t:"om", p:"Un LTFT de +20 % indica que la ECU…", o:["Está agregando combustible porque la mezcla sale pobre", "Está quitando combustible", "Funciona perfecto", "Está apagada"], c:0, e:"Valores positivos altos = mezcla pobre." },
        { t:"om", p:"¿Qué pasa con los monitores de preparación tras borrar códigos?", o:["Quedan «no listos» hasta que la ECU repite sus pruebas", "Se ponen todos en «listo»", "Desaparecen", "Nada"], c:0, e:"Por eso se nota si alguien borró códigos recientemente." }
      ]
    },
    {
      id: "6.8", t: "Ciclo cerrado, ajustes de combustible y modo de emergencia", min: 35,
      d: "Ajustes de corto y largo plazo, monitores de preparación, modo de emergencia.",
      preg: "Tu motor «aprende» cómo es. ¿Qué significa eso y por qué a veces anda raro después de desconectar la batería?",
      obj: ["Explicar el lazo abierto y el lazo cerrado.", "Interpretar los ajustes de combustible de corto y largo plazo.", "Describir el modo de emergencia."],
      txt: `## Lazo abierto y lazo cerrado
- **Lazo abierto:** la ECU calcula la inyección **solo con sus mapas** y los sensores de aire, sin comprobar el resultado. Ocurre al arrancar en frío (el sensor de oxígeno todavía no está caliente) y al acelerar a fondo (cuando se busca una mezcla rica a propósito).
- **Lazo cerrado:** la ECU **comprueba** el resultado con el sensor de oxígeno y **corrige** continuamente para mantener λ = 1. Es como manejar mirando el camino y corrigiendo el volante. Ocurre casi todo el tiempo con el motor caliente y carga moderada.

## Los ajustes de combustible
Son las correcciones que hace la ECU sobre su cálculo base, en porcentaje:
- **STFT (corto plazo):** cambia muchas veces por segundo según el sensor de oxígeno. Oscila alrededor de 0.
- **LTFT (largo plazo):** es el **aprendizaje**. Si el STFT tiene que corregir siempre en la misma dirección, la ECU traslada esa corrección al LTFT y la guarda en memoria. Así compensa el envejecimiento normal del motor, de los inyectores o del MAF.

| Ajuste total (STFT + LTFT) | Interpretación |
|---|---|
| Entre −10 % y +10 % | Normal |
| Más de +10 % a +25 % | La ECU agrega mucho combustible: **mezcla pobre** de origen (toma de aire falsa, MAF sucio, presión de combustible baja) |
| Menos de −10 % | La ECU quita combustible: **mezcla rica** de origen (inyector que gotea, regulador, sensor de temperatura) |
| Al límite (±25 % aprox.) | La ECU ya no puede compensar: código P0171/P0172 |

## Después de desconectar la batería
Al quitar la batería (o borrar la memoria), la ECU pierde los **valores aprendidos**: los ajustes de largo plazo, la posición aprendida de la mariposa y, en automáticas, la adaptación de los cambios. Durante algunos kilómetros el motor puede tener un ralentí algo inestable o la caja hacer cambios menos suaves, hasta que vuelve a aprender. Algunos carros necesitan un **procedimiento de reaprendizaje** (por ejemplo, de la mariposa o de las ventanas eléctricas): consulta el manual.

## El modo de emergencia (*limp mode*)
Cuando la ECU detecta una falla que podría dañar el motor o la transmisión, o pierde un sensor esencial, entra en modo de emergencia:
- **Limita las rpm y la potencia.**
- La automática puede quedarse en una sola marcha (a menudo tercera).
- Enciende el ventilador por seguridad, apaga el aire acondicionado, etc.
El objetivo es que puedas **llegar al taller** despacio y sin dañar más. No es para seguir el viaje normalmente.

## Los monitores de preparación
La ECU no prueba todos los sistemas todo el tiempo. Hay pruebas que solo se hacen en condiciones concretas: el catalizador se evalúa en carretera a velocidad estable; el EVAP, con el motor frío y el tanque entre un cuarto y tres cuartos. Un **ciclo de manejo** con arranque en frío, ciudad y carretera suele completar casi todos los monitores en uno o dos días.`,
      asi: `Si tienes un escáner, mira los ajustes de combustible con el motor caliente en ralentí y a 2500 rpm: anota tus valores normales. Después de un servicio en el que desconectaron la batería, observa si el ralentí está un poco raro los primeros kilómetros: es la ECU reaprendiendo.`,
      ej: `**El aprendizaje que se agota.** Un carro tiene un MAF que poco a poco se ensucia y mide menos aire del real. Al principio, la ECU corrige: LTFT +5 %, luego +12 %, luego +20 %. El conductor no nota nada porque la ECU compensa. Cuando el ajuste llega al límite (+25 %), ya no puede compensar más: aparece [P0171](#/obd/P0171) y el carro empieza a tironear. Mirar los ajustes en cada servicio habría mostrado el problema meses antes.`,
      prac: { s:"v", t:"Observa el lazo cerrado y los ajustes en la simulación", tiempo:"15 min", h:"La simulación S7.", pasos:["En la simulación [S7](#/simulacion/S7), pon la temperatura en 10 °C y luego en 90 °C: observa el enriquecimiento en frío.", "Con el motor a 90 °C, elige «MAF sucio» y observa el ajuste de corto plazo.", "Elige «toma de aire falsa» y compara.", "Explica qué haría el ajuste de largo plazo si la falla durara semanas."], obs:"Ves que la ECU agrega combustible para compensar el aire que no mide.", sim:"S7" },
      mitos: ["«El modo de emergencia es para seguir manejando normal.» Es solo para llegar al taller sin dañar más.", "«Desconectar la batería mejora el rendimiento porque la ECU aprende de nuevo.» Solo vuelve a aprender lo mismo; no mejora nada.", "«Los ajustes de combustible no importan si no hay código.» Muestran problemas antes de que aparezca el código."],
      taller: `Si el carro entra en modo de emergencia, maneja despacio y con las luces de emergencia si vas muy lento, y llévalo al taller lo antes posible. Si la automática se quedó en una sola marcha, evita autopistas.`,
      res: ["En lazo abierto la ECU usa solo sus mapas; en lazo cerrado corrige con el sensor de oxígeno.", "El STFT corrige al instante; el LTFT guarda lo aprendido.", "Ajustes totales mayores a ±10 % indican un problema de mezcla.", "Desconectar la batería borra lo aprendido.", "El modo de emergencia limita la potencia para que llegues al taller."],
      q: [
        { t:"om", p:"¿Cuándo trabaja la ECU en lazo abierto?", o:["Al arrancar en frío y a plena carga", "Siempre en carretera", "Nunca", "Solo con el motor apagado"], c:0, e:"El sensor de oxígeno aún no está listo o se busca mezcla rica." },
        { t:"om", p:"¿Qué es el LTFT?", o:["El ajuste de combustible aprendido a largo plazo", "La temperatura del aceite", "La presión del turbo", "El nivel del tanque"], c:0, e:"Guarda las correcciones que el STFT repite." },
        { t:"vf", p:"Un ajuste de combustible total de +3 % es normal.", c:true, e:"Entre −10 y +10 % se considera normal." },
        { t:"om", p:"¿Para qué sirve el modo de emergencia?", o:["Para llegar al taller sin dañar más el motor", "Para ir más rápido", "Para ahorrar gasolina en viajes", "Para limpiar el motor"], c:0, e:"Limita rpm y potencia." },
        { t:"om", p:"Después de desconectar la batería, el ralentí está un poco irregular los primeros km porque…", o:["La ECU perdió los valores aprendidos y está reaprendiendo", "Se dañó el motor", "Se acabó la gasolina", "Las llantas se desinflaron"], c:0, e:"Es normal y se corrige solo, salvo que el manual pida un reaprendizaje." }
      ]
    }
  ]
});
