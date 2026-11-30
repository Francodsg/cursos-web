// M11. Frenos
registrarModulo({
  id: "m11", n: 11, nivel: 3, t: "Frenos", quizMin: 30, quizN: 20, gen: ["frenado"],
  obj: "Explicar cómo funcionan los frenos hidráulicos, de disco y de tambor, el ABS y el ESC, y reconocer el desgaste y las fallas.",
  acts: ["Revisar el nivel y el color del líquido de frenos (lección 11.5).", "Ver el grosor de las pastillas a través del rin (lección 11.8).", "Comparar frenadas con y sin ABS en la simulación [S12](#/simulacion/S12).", "Calcular tu distancia de frenado en seco y en mojado con la [calculadora C7](#/calculadora/C7)."],
  sims: ["S12"], calcs: ["C7"],
  eval: "Quiz de módulo de 20 preguntas (30 min) con **preguntas críticas de seguridad** que hay que acertar todas, y un cálculo de distancia de frenado con valores aleatorios. Se aprueba con el 70 %.",
  extra: [
    { t:"sen", p:"Señala el caliper en el freno de disco.", dia:"freno-disco", c:"caliper", cn:"el caliper", e:"El caliper abraza el disco y aprieta las pastillas.", lec:"11.3" },
    { t:"sen", p:"Señala las pastillas (balatas).", dia:"freno-disco", c:"pastillas", cn:"las pastillas", e:"Van dentro del caliper, a cada lado del disco.", lec:"11.3" },
    { t:"om", p:"El pedal del freno se va al piso. ¿Qué haces?", o:["Bombear el pedal, bajar marchas y usar el freno de mano poco a poco", "Apagar el motor de inmediato", "Acelerar", "Soltar el volante"], c:0, e:"Es una emergencia: lección 20.4.", lec:"11.8", critica:true }
  ],
  lecciones: [
    {
      id: "11.1", e: true, t: "Cómo se detiene un carro", min: 30,
      d: "Energía cinética convertida en calor; por qué los frenos se calientan y se cristalizan.",
      preg: "Los frenos de tu carro son más potentes que el motor: pueden «quitar» en 3 segundos la velocidad que el motor tardó 10 en dar. ¿Cómo?",
      obj: ["Explicar los frenos como convertidores de energía en calor.", "Comparar la potencia de frenado con la del motor.", "Reconocer los efectos del calor en los frenos."],
      txt: `Para detener un carro hay que **quitarle su energía cinética** (½·m·v², lección [2.1](#/leccion/2.1)). Los frenos convencionales lo hacen por **fricción**: aprietan una pieza que gira con la rueda (disco o tambor) con otra fija (pastillas o zapatas), y la energía del movimiento se convierte en **calor**.

## Los frenos son más potentes que el motor
Un carro de 1300 kg a 100 km/h tiene unos **500 kJ** de energía. Si frena hasta detenerse en **3 segundos**, los frenos disipan 500 / 3 ≈ **167 kW**, más o menos **225 HP**: más que el motor de muchos carros. Y en una frenada de emergencia, todavía más rápido. Por eso los frenos no son un accesorio: son uno de los sistemas más importantes y más exigidos del carro.

## El calor
Toda esa energía se convierte en calor en una fracción de segundo. En una frenada fuerte, los discos pueden pasar de **300–500 °C**, y en una bajada de montaña frenando todo el tiempo, todavía más. El calor es el gran problema:
- **Desvanecimiento (*fading*):** cuando las pastillas se calientan demasiado, su coeficiente de fricción **baja**: pisas igual y el carro frena menos. Se siente un pedal duro que no frena.
- **Ebullición del líquido:** el calor pasa al líquido de frenos; si tiene humedad (lección [11.5](#/leccion/11.5)), **hierve**, se forman burbujas de vapor y el pedal se va **hasta el fondo**. Es la falla más peligrosa en bajadas largas.
- **Cristalización:** pastillas sobrecalentadas forman una capa brillante y dura que frena menos y rechina.
- **Alabeo y vibración:** un disco muy caliente puede quedar con zonas de distinto espesor (depósitos de material de las pastillas), y el pedal vibra al frenar.

## Cómo se combate el calor
- **Discos ventilados:** dos caras unidas por aletas por donde circula aire.
- **Discos más grandes** en el eje delantero, que hace la mayor parte del trabajo.
- **Rines** abiertos que dejan pasar aire.
- **Freno de motor** en bajadas (lección [11.7](#/leccion/11.7)).
- **Líquido de frenos** en buen estado.

## Otros frenos
- **Freno de motor**, **freno de escape** y **retardadores** en camiones.
- **Frenado regenerativo** en híbridos y eléctricos: el motor eléctrico funciona como generador y convierte parte de la energía en electricidad que vuelve a la batería (lección [16.4](#/leccion/16.4)).`,
      asi: `Después de manejar un rato en ciudad, acerca la mano (sin tocar) a un rin delantero y a uno trasero: el delantero estará más caliente, porque hace la mayor parte del frenado. Mira a través de los rayos del rin: verás el **disco** (un plato metálico brillante) y el **caliper** (la pieza que lo abraza).`,
      ej: `**Calcular la potencia de frenado.** Una pickup de 2200 kg a 90 km/h (25 m/s) frena hasta detenerse en 4 s.
1. Energía: ½ × 2200 × 25² = **687 500 J**.
2. Potencia media: 687 500 / 4 ≈ **172 kW** (unos 230 HP).
3. Si va cargada con 800 kg más (3000 kg), la energía sube a 937 500 J: un **36 % más** de calor para los mismos frenos. Por eso una pickup cargada necesita más distancia y más cuidado en las bajadas.`,
      prac: { s:"v", t:"Compara la temperatura de los frenos", tiempo:"10 min", h:"Tu carro tras un recorrido.", seg:"No toques los discos ni los rines: pueden quemar. Acerca la mano a unos centímetros.", pasos:["Después de 15 minutos de manejo en ciudad, estaciona en un lugar seguro.", "Acerca la mano a cada rin sin tocarlo y compara cuál está más caliente.", "Mira por los rayos del rin y localiza el disco y el caliper.", "Calcula con la fórmula de la energía cuánto calor generan tus frenos al detenerte desde 60 km/h."], obs:"Los delanteros están más calientes que los traseros.", alt:"Haz solo el cálculo con un carro de 1300 kg." },
      mitos: ["«Los frenos solo dependen de pisar fuerte.» Dependen también de la temperatura, del líquido y de las llantas.", "«Si los frenos se calientan, hay que echarles agua.» Un choque térmico puede rajar los discos.", "«Los frenos traseros frenan igual que los delanteros.» Los delanteros hacen hasta el 70 % del trabajo."],
      taller: `Si después de una bajada sientes el pedal más largo o esponjoso, el carro frena menos o hueles a quemado, detente en un lugar seguro y deja enfriar los frenos al menos 15–30 minutos. Luego revisa el líquido y las pastillas en el taller.`,
      res: ["Los frenos convierten la energía cinética en calor por fricción.", "Su potencia supera la del motor: más de 200 HP en una frenada normal.", "El calor provoca desvanecimiento, ebullición del líquido y vibraciones.", "Los discos ventilados y el freno de motor combaten el calor.", "Los frenos delanteros hacen la mayor parte del trabajo."],
      q: [
        { t:"om", p:"¿En qué convierten los frenos la energía del movimiento?", o:["En calor", "En electricidad siempre", "En gasolina", "En presión de aceite"], c:0, e:"Salvo el frenado regenerativo de los híbridos." },
        { t:"om", p:"¿Qué es el desvanecimiento (fading)?", o:["Pérdida de fricción de las pastillas por sobrecalentamiento", "Una llanta que se desinfla", "Un faro fundido", "Un ruido del motor"], c:0, e:"Pisas igual y el carro frena menos." },
        { t:"vf", p:"Si el líquido de frenos hierve, el pedal puede irse hasta el fondo.", c:true, e:"El vapor se comprime como el aire.", critica:true },
        { t:"num", p:"Un carro de 1000 kg a 20 m/s se detiene en 4 s. ¿Qué potencia media disipan los frenos en kW?", r:50, tol:0.02, u:"kW", e:"½ × 1000 × 400 = 200 000 J; 200 000 / 4 = 50 000 W = 50 kW." },
        { t:"om", p:"¿Por qué los discos ventilados frenan mejor de forma repetida?", o:["Porque disipan mejor el calor", "Porque pesan más", "Porque giran más lento", "Porque usan otro líquido"], c:0, e:"El aire pasa entre sus dos caras." }
      ]
    },
    {
      id: "11.2", e: true, t: "El sistema hidráulico", min: 40,
      d: "Pedal, servofreno, cilindro maestro, líneas, circuito en diagonal; principio de Pascal.",
      preg: "Con el motor apagado, el pedal del freno se pone durísimo después de pisarlo un par de veces. ¿Por qué?",
      obj: ["Describir el recorrido de la fuerza desde el pedal hasta las ruedas.", "Explicar la función del servofreno.", "Entender por qué hay dos circuitos de freno."],
      txt: `El freno de servicio (el del pedal) es **hidráulico**: usa un líquido para transmitir y multiplicar tu fuerza hasta las cuatro ruedas (principio de Pascal, lección [2.5](#/leccion/2.5)).

## El recorrido
1. **Pedal:** una palanca que multiplica tu fuerza unas **3 a 5 veces**.
2. **Servofreno (booster):** un tambor redondo y grande detrás del cilindro maestro, en el muro entre el motor y la cabina. Usa el **vacío** del motor (o una bomba de vacío en diésel, o un sistema eléctrico o hidráulico en otros carros) para **ayudar** a empujar: multiplica otra vez la fuerza, entre 2 y 4 veces.
3. **Cilindro maestro (bomba de frenos):** un cilindro con pistones que convierte la fuerza en **presión** del líquido. Encima tiene el **depósito** del líquido.
4. **Líneas de freno:** tubos de acero (y mangueras flexibles cerca de las ruedas) que llevan la presión a cada rueda.
5. **Calipers** (discos) o **cilindros de rueda** (tambores): reciben la presión y aprietan las pastillas o las zapatas.

La presión en las líneas puede llegar a **80–120 bar** en una frenada de emergencia.

## Dos circuitos por seguridad
El cilindro maestro es **tándem**: tiene dos pistones y alimenta **dos circuitos independientes**. Si uno pierde líquido por una fuga, el otro sigue frenando (aunque con menos fuerza y el pedal más largo). La distribución más común es **en diagonal (en X)**: un circuito para la rueda delantera izquierda y la trasera derecha, y otro para la delantera derecha y la trasera izquierda. Así, si falla uno, siempre queda una rueda delantera frenando. Las pickups suelen usar división **delantera/trasera**.

## El servofreno y el motor apagado
El servofreno guarda vacío para una o dos pisadas. Con el **motor apagado**, después de pisar el pedal un par de veces, el vacío se acaba y el pedal se pone **muy duro**: los frenos siguen funcionando, pero necesitas mucha más fuerza. Por eso, si el motor se apaga en marcha, **pisa fuerte y sostenido**, no a pisadas cortas.

**Prueba del servofreno:** con el motor apagado, pisa el pedal varias veces hasta que esté duro; mantenlo pisado y arranca el motor: el pedal debe **bajar un poco** (el servofreno empieza a ayudar). Si no baja, el servofreno o su manguera de vacío pueden estar fallando.

## Distribución de la fuerza
Al frenar, el peso pasa al frente. Si las traseras frenaran igual que las delanteras, se **bloquearían** primero y el carro se iría de cola. Por eso hay una **válvula dosificadora** (en carros antiguos) o, hoy, la **distribución electrónica de frenado (EBD)** del ABS, que reduce la presión atrás según la carga.`,
      asi: `Abre el cofre y, frente al volante, pegado al muro del compartimento, verás el **servofreno** (un tambor negro grande) y, delante de él, el **cilindro maestro** con su depósito de líquido. De este salen los tubos metálicos de las líneas de freno. En las ruedas, verás la **manguera flexible** de goma que llega al caliper.`,
      ej: `**El motor se apagó bajando una pendiente.** Al carro de Inés se le apaga el motor en una bajada. Ella pisa el freno a pisadas cortas, como siempre, y a la tercera el pedal está durísimo: se asusta pensando que no tiene frenos. En realidad, el servofreno perdió su reserva de vacío. Pisando **fuerte y sostenido** el carro se detiene. La dirección también se pone dura (si es hidráulica). Lo correcto: pisar fuerte y sostenido, poner las intermitentes y orillarse.`,
      prac: { s:"v", t:"Prueba el servofreno", tiempo:"5 min", h:"Tu carro estacionado.", seg:"Carro estacionado en P o en primera con freno de mano.", pasos:["Con el motor apagado, pisa el pedal del freno 4 o 5 veces hasta que quede duro.", "Mantén el pedal pisado con fuerza moderada y arranca el motor.", "Observa si el pedal baja un poco al arrancar.", "Suelta el pedal y apaga el motor."], obs:"El pedal baja un poco al arrancar: el servofreno funciona.", alt:"Observa en la simulación [S12](#/simulacion/S12) la diferencia con y sin servofreno.", sim:"S12" },
      mitos: ["«Si el motor se apaga, el carro se queda sin frenos.» Siguen funcionando, pero hay que pisar mucho más fuerte.", "«Un pedal duro siempre es bueno.» Con el motor encendido, un pedal muy duro puede indicar un servofreno que falla.", "«Con una fuga en un circuito no se puede frenar.» El otro circuito sigue frenando, aunque menos: llévalo al taller de inmediato."],
      taller: `Lleva el carro al taller **de inmediato** si el pedal está muy duro con el motor encendido, se hunde lentamente al mantenerlo pisado, se siente esponjoso, o si se enciende el testigo rojo de frenos. Oír un silbido al pisar el pedal puede indicar una fuga de vacío en el servofreno.`,
      res: ["El pedal y el servofreno multiplican tu fuerza.", "El cilindro maestro convierte la fuerza en presión hidráulica.", "Hay dos circuitos independientes, a menudo en diagonal.", "Con el motor apagado, el pedal se endurece: hay que pisar más fuerte.", "La distribución electrónica (EBD) evita que las traseras se bloqueen."],
      q: [
        { t:"om", p:"¿Qué hace el servofreno?", o:["Ayuda a empujar el cilindro maestro usando vacío u otra fuente", "Enfría los frenos", "Mide el desgaste", "Bloquea las ruedas"], c:0, e:"Multiplica la fuerza de tu pie." },
        { t:"om", p:"¿Por qué hay dos circuitos de freno?", o:["Para que si uno falla, el otro siga frenando", "Para frenar el doble", "Para usar dos líquidos", "Por estética"], c:0, e:"Es una medida de seguridad." },
        { t:"vf", p:"Si el motor se apaga en marcha, los frenos dejan de funcionar por completo.", c:false, e:"Funcionan, pero el pedal se endurece al acabarse el vacío del servofreno.", critica:true },
        { t:"om", p:"En un circuito en diagonal, un circuito frena…", o:["La delantera izquierda y la trasera derecha", "Las dos delanteras", "Las dos traseras", "Solo una rueda"], c:0, e:"Así siempre queda una delantera frenando." },
        { t:"om", p:"El pedal se hunde poco a poco al mantenerlo pisado. ¿Qué indica?", o:["Una fuga interna o externa en el sistema hidráulico", "Que está perfecto", "Que la llanta está baja", "Que el motor está frío"], c:0, e:"Es urgente revisarlo." }
      ]
    },
    {
      id: "11.3", e: true, t: "Frenos de disco", min: 40,
      d: "Caliper flotante y fijo, pastillas (balatas), discos ventilados; materiales.",
      preg: "Las pastillas de freno se gastan y se cambian, pero los discos también tienen un espesor mínimo. ¿Lo sabías?",
      obj: ["Identificar las partes de un freno de disco.", "Distinguir caliper flotante y fijo.", "Conocer los tipos de pastillas y el espesor mínimo del disco."],
      txt: `El **freno de disco** es el más común en las ruedas delanteras de todos los carros y, cada vez más, también en las traseras.

{{dia:freno-disco|Freno de disco: el caliper aprieta las pastillas contra el disco que gira con la rueda.}}

## Las partes
- **Disco (rotor):** un plato de hierro fundido atornillado al cubo de la rueda; gira con ella. Puede ser **sólido** (traseras de carros ligeros) o **ventilado** (dos caras con aletas internas, en las delanteras). Algunos son perforados o ranurados (deportivos).
- **Caliper (pinza o mordaza):** la pieza que abraza el disco. Tiene uno o varios **pistones** que empujan las pastillas con la presión del líquido.
- **Pastillas (balatas):** placas de acero con **material de fricción** pegado o remachado. Una a cada lado del disco.
- **Soporte del caliper:** atornillado a la mangueta; sujeta el caliper y las pastillas.
- **Pernos o guías:** en los calipers flotantes, el caliper se desliza sobre ellos; deben estar **lubricados** con grasa especial.
- **Testigo de desgaste:** una pequeña lámina metálica que **chilla** contra el disco cuando la pastilla está gastada, o un sensor eléctrico que enciende un testigo en el tablero.

## Caliper flotante y fijo
- **Flotante (deslizante):** tiene pistones **solo de un lado**. Al frenar, el pistón empuja la pastilla interior contra el disco y la reacción hace que el caliper se **deslice** y jale la pastilla exterior. Barato y compacto: el de la mayoría de los carros. Si las guías se oxidan, una pastilla se gasta mucho más que la otra.
- **Fijo:** tiene pistones **en ambos lados** (2, 4, 6 u 8 pistones). Más potente y preciso; en deportivos y frenos de alto desempeño.

## Las pastillas
| Tipo | Características |
|---|---|
| **Orgánicas (NAO)** | Silenciosas, suaves con el disco, poco polvo; se desgastan más rápido y aguantan menos calor |
| **Semimetálicas** | Más resistentes al calor y duraderas; más polvo y algo de ruido; desgastan más el disco |
| **Cerámicas** | Poco polvo y ruido, buena duración y resistencia; más caras |

Las pastillas nuevas tienen unos **10–12 mm** de material; se cambian cuando les quedan unos **3 mm**.

## El disco también se gasta
Cada disco tiene grabado un **espesor mínimo** («MIN TH 22 mm», por ejemplo). Si está más delgado, absorbe menos calor y puede rajarse: se cambia. Si tiene **surcos** profundos, **escalón** en el borde o está alabeado, se **rectifica** (si queda por encima del mínimo) o se cambia. Normalmente los discos duran lo de **dos juegos de pastillas**.

## El asentamiento
Pastillas y discos nuevos necesitan un **asentamiento** (*bedding*): unos 200–300 km de frenadas moderadas, evitando frenazos fuertes y prolongados, para que las superficies se acoplen y el material de la pastilla forme una capa pareja en el disco.`,
      asi: `Mira por los rayos del rin delantero con una lámpara: verás el disco y, en el caliper, el **borde de la pastilla exterior** apoyado contra el disco. Si puedes ver el material de fricción (la parte oscura entre la placa metálica y el disco), estima su espesor. Pasa el dedo (con el disco **frío**) por el borde exterior del disco: si notas un **escalón** marcado, está gastado.`,
      ej: `**Una pastilla gastada de un lado.** Al cambiar las pastillas delanteras de un carro, el mecánico encuentra que la pastilla **interior** izquierda está gastada hasta el metal mientras la exterior tiene 5 mm. Causa: los **pernos guía** del caliper flotante estaban oxidados y el caliper ya no se deslizaba, así que el pistón seguía apretando solo la interior. Además del juego de pastillas, limpia y lubrica las guías con grasa para frenos (o las cambia). Si solo hubiera cambiado las pastillas, el problema se habría repetido.`,
      prac: { s:"v", t:"Observa el disco y las pastillas por el rin", tiempo:"10 min", h:"Lámpara, regla pequeña o calibrador (opcional).", seg:"Frenos fríos. No metas los dedos con el carro encendido.", pasos:["Gira el volante para ver mejor la rueda delantera.", "Con la lámpara, localiza el caliper y el borde de la pastilla exterior.", "Estima el espesor del material de fricción (más de 3 mm está bien).", "Con el disco frío, pasa el dedo por su borde y busca un escalón o surcos profundos."], obs:"Las pastillas tienen más de 3 mm y el disco no tiene un escalón marcado.", alt:"Señala las piezas en el diagrama de la lección." },
      mitos: ["«Las pastillas se cambian y los discos duran para siempre.» Tienen un espesor mínimo grabado.", "«Unas pastillas de competencia frenan mejor en la calle.» Necesitan temperatura alta para funcionar bien; en frío pueden frenar peor.", "«El polvo negro en los rines es una falla.» Es el desgaste normal de las pastillas, sobre todo las semimetálicas."],
      taller: `El cambio de pastillas puede ser una práctica 🟡 para personas con experiencia, herramientas y carro sobre torres, pero **siempre con revisión final** de un profesional: un error en los frenos es muy peligroso. Lleva el carro al taller si rechina, vibra al frenar, jala hacia un lado o si el testigo de desgaste se enciende.`,
      res: ["El freno de disco tiene disco, caliper, pastillas, soporte y guías.", "El caliper flotante tiene pistones de un lado y se desliza; el fijo, en ambos lados.", "Las pastillas pueden ser orgánicas, semimetálicas o cerámicas; se cambian con unos 3 mm.", "El disco tiene un espesor mínimo grabado.", "Pastillas y discos nuevos necesitan un asentamiento suave."],
      q: [
        { t:"om", p:"¿Qué pieza del freno de disco contiene los pistones?", o:["El caliper", "El disco", "La pastilla", "La manguera"], c:0, e:"Los pistones empujan las pastillas contra el disco." },
        { t:"om", p:"¿Cuándo se cambian normalmente las pastillas?", o:["Cuando les quedan unos 3 mm de material", "Cada 1 000 km", "Nunca", "Cuando ya no tienen material"], c:0, e:"Sin material, el metal raya el disco." },
        { t:"vf", p:"Los discos de freno tienen un espesor mínimo por debajo del cual hay que cambiarlos.", c:true, e:"Viene grabado en el disco." },
        { t:"om", p:"Una pastilla interior gastada mucho más que la exterior en un caliper flotante indica…", o:["Guías del caliper oxidadas que no lo dejan deslizar", "Llantas bajas", "Aceite de motor viejo", "Batería débil"], c:0, e:"Hay que limpiar y lubricar las guías." },
        { t:"om", p:"¿Qué pastillas producen poco polvo y ruido y duran bastante?", o:["Cerámicas", "De competencia", "De madera", "Semimetálicas"], c:0, e:"Son más caras." }
      ]
    },
    {
      id: "11.4", t: "Frenos de tambor", min: 35,
      d: "Zapatas, cilindro de rueda, resortes, autoajuste; dónde se siguen usando.",
      preg: "Muchos carros nuevos todavía llevan frenos de tambor atrás. ¿Por qué no usar discos en todas las ruedas?",
      obj: ["Describir cómo funciona un freno de tambor.", "Comparar tambores y discos.", "Reconocer las fallas típicas de los tambores."],
      txt: `El **freno de tambor** es el diseño más antiguo y todavía se usa en las **ruedas traseras** de muchos carros económicos y de muchas pickups y camiones.

## Las partes
- **Tambor:** una «olla» de hierro fundido que gira con la rueda.
- **Plato de anclaje:** fijo, sostiene todas las piezas.
- **Zapatas (balatas de tambor):** dos piezas curvas con material de fricción.
- **Cilindro de rueda:** un pequeño cilindro hidráulico con dos pistones que, con la presión del líquido, **empujan las zapatas hacia afuera** contra el interior del tambor.
- **Resortes de retorno:** regresan las zapatas cuando sueltas el pedal.
- **Autoajustador:** un mecanismo (de rosca o de trinquete) que, a medida que se gasta el material, acerca las zapatas al tambor para que el pedal no se alargue.
- **Mecanismo del freno de mano:** una palanca y un cable que separan las zapatas mecánicamente.

## Cómo funciona
Al pisar el freno, el cilindro de rueda abre las zapatas y estas rozan el interior del tambor. Muchos tambores tienen un efecto de **autoenergización**: la zapata delantera, al rozar, es «arrastrada» por el giro del tambor y aprieta todavía más. Por eso frenan con fuerza con poca presión.

## Tambor frente a disco
| | Tambor | Disco |
|---|---|---|
| Disipación del calor | **Mala**: el calor queda encerrado | **Buena** |
| Desvanecimiento | Más propenso | Menos |
| Comportamiento con agua | Tarda en secarse | Se seca rápido |
| Freno de mano | **Sencillo y eficaz** | Más complejo (a menudo un mini tambor dentro del disco o caliper especial) |
| Duración de las zapatas | **Larga** (las traseras frenan poco) | Normal |
| Costo | **Bajo** | Mayor |
| Mantenimiento | Ajuste, polvo encerrado, más laborioso | Sencillo |

Como las ruedas traseras hacen solo el **30–40 %** del frenado, los tambores traseros funcionan bien en carros ligeros y duran muchísimo.

## Fallas típicas
- **Pedal largo** o freno de mano que sube mucho: zapatas desajustadas (autoajustador trabado).
- **Ruido de raspado:** zapatas gastadas hasta el metal o polvo acumulado.
- **Fuga del cilindro de rueda:** líquido en el interior del tambor (y manchas en el interior de la llanta): contamina las zapatas y el freno se vuelve débil o **jala hacia un lado**. Es urgente.
- **Tambor ovalado:** pulsación en el pedal al frenar despacio.
- **Freno de mano trabado:** cables oxidados que no regresan; la rueda se calienta.

El tambor también tiene un **diámetro máximo** grabado: si se rectifica por encima de él, se cambia.`,
      asi: `Mira las ruedas traseras de tu carro por los rayos del rin: si ves un **disco** con caliper, tienes discos atrás; si ves una «olla» cerrada (el tambor), tienes tambores. En pickups clásicas, muchas veces los cuatro frenos son de tambor (lección [23.10](#/leccion/23.10)).`,
      ej: `**Un freno que jala.** El carro de Óscar jala hacia la derecha al frenar suave y huele a líquido de frenos en la rueda trasera izquierda. Al quitar el tambor, el **cilindro de rueda** gotea y las zapatas están empapadas: ya no frenan esa rueda, y el carro jala hacia el lado que sí frena. Se cambian el cilindro de rueda y las zapatas (de los **dos** lados del eje, para que frenen parejo), se purga el sistema y se revisa el tambor.`,
      prac: { s:"v", t:"Identifica tus frenos traseros", tiempo:"10 min", h:"Lámpara.", seg:"Frenos fríos.", pasos:["Mira por el rin trasero si tienes disco o tambor.", "Si es tambor, revisa el interior de la llanta: no debe haber manchas húmedas.", "Tira del freno de mano y cuenta los clics: anota cuántos son (en el manual suele venir el rango normal).", "Anota en [Mi garaje](#/garaje) qué frenos tiene tu carro atrás."], obs:"Sabes qué tipo de freno trasero tienes y si el freno de mano está en su rango.", alt:"Busca fotos de un tambor desarmado y señala sus partes." },
      mitos: ["«Los frenos de tambor son peligrosos.» Funcionan bien atrás en carros ligeros; su punto débil es el calor en uso intenso.", "«Las zapatas traseras se cambian con las pastillas delanteras.» Duran mucho más: se revisan, pero se cambian con menos frecuencia.", "«El polvo del tambor se limpia soplando con aire.» Puede contener fibras nocivas: se limpia con limpiador de frenos y sin soplarlo a la cara."],
      taller: `Revisar y cambiar las zapatas, los resortes y los cilindros de rueda requiere desarmar el tambor y ajustar bien el mecanismo: es trabajo para personas con experiencia o para el taller. Cualquier fuga de líquido dentro del tambor es urgente.`,
      res: ["El tambor gira con la rueda; las zapatas se abren y rozan su interior.", "El cilindro de rueda empuja las zapatas con la presión hidráulica.", "Disipa peor el calor que el disco, pero es barato y útil para el freno de mano.", "Una fuga del cilindro de rueda contamina las zapatas y hace que el carro jale.", "El autoajustador mantiene las zapatas cerca del tambor."],
      q: [
        { t:"om", p:"¿Qué empuja las zapatas contra el tambor?", o:["El cilindro de rueda", "El caliper", "El servofreno directamente", "La flecha cardán"], c:0, e:"Tiene dos pistones que abren las zapatas." },
        { t:"om", p:"¿Por qué los tambores se usan sobre todo atrás?", o:["Porque las traseras frenan menos y el tambor es barato y útil para el freno de mano", "Porque frenan más que los discos", "Porque no se calientan", "Por estética"], c:0, e:"Las delanteras hacen la mayor parte del trabajo." },
        { t:"vf", p:"Una fuga del cilindro de rueda puede hacer que el carro jale hacia un lado al frenar.", c:true, e:"Las zapatas empapadas de líquido no frenan." },
        { t:"om", p:"¿Cuál es la principal desventaja del freno de tambor?", o:["Disipa mal el calor", "Es caro", "No funciona con lluvia nunca", "No se puede ajustar"], c:0, e:"El calor queda encerrado." },
        { t:"om", p:"Si el freno de mano sube muchos más clics de lo normal, puede indicar…", o:["Zapatas desajustadas o cable estirado", "Llantas nuevas", "Aceite nuevo", "Batería cargada"], c:0, e:"El autoajustador puede estar trabado." }
      ]
    },
    {
      id: "11.5", e: true, t: "Líquido de frenos", min: 30,
      d: "DOT 3, 4, 5.1 y 5 (no se mezcla con los demás); absorbe humedad; cambio cada 2 años como referencia.",
      preg: "El líquido de frenos de tu carro probablemente tiene agua, aunque nunca le hayas echado. ¿Cómo llegó ahí?",
      obj: ["Distinguir los tipos de líquido de frenos.", "Explicar por qué absorbe humedad y por qué importa.", "Revisar el nivel y el estado del líquido."],
      txt: `El **líquido de frenos** transmite la presión del pedal a las ruedas. Tiene que cumplir tres condiciones difíciles: **no comprimirse**, soportar **temperaturas muy altas** sin hervir y no congelarse ni espesarse con el frío.

## Los tipos (norma DOT)
| Tipo | Base | Punto de ebullición seco / húmedo (mínimos de la norma) | Comentario |
|---|---|---|---|
| **DOT 3** | Glicol | 205 °C / 140 °C | Carros más antiguos y algunos actuales |
| **DOT 4** | Glicol con boratos | 230 °C / 155 °C | El más común hoy |
| **DOT 5.1** | Glicol con boratos | 260 °C / 180 °C | Alto desempeño; compatible con DOT 3 y 4 |
| **DOT 5** | **Silicona** | 260 °C / 180 °C | **No se mezcla** con los otros; algunos clásicos y militares |

El punto de ebullición «**húmedo**» se mide con un **3,7 % de agua**: es lo que un líquido de glicol puede llegar a absorber en unos dos años.

- DOT 3, 4 y 5.1 (todos de glicol) son **compatibles entre sí**, aunque conviene usar el que pide el manual (o uno superior). **Nunca** mezcles DOT 5 (silicona) con los demás: forman una mezcla que no funciona.
- Usa siempre líquido de un envase **nuevo y cerrado**.

## El problema: absorbe humedad
Los líquidos de glicol son **higroscópicos**: absorben la humedad del aire a través de las mangueras, los sellos y el respiradero del depósito. Con los años, el líquido acumula agua y:
- Su **punto de ebullición baja** muchísimo (de 230 °C a 155 °C o menos).
- En una bajada larga, el líquido **hierve** en los calipers, se forman burbujas de vapor y el **pedal se va al piso** (lección [11.1](#/leccion/11.1)).
- El agua **oxida** por dentro los calipers, las líneas y el módulo del ABS.

Por eso la mayoría de los fabricantes indican **cambiar el líquido cada 2 años** (o 40 000 km), aunque el nivel esté bien.

## Revisar el nivel y el estado
- El depósito está sobre el cilindro maestro (frente al conductor), con marcas **MIN y MAX** y un tapón con el símbolo del freno.
- **El nivel baja poco a poco** a medida que se gastan las pastillas (los pistones salen más y el líquido ocupa ese espacio). Un nivel **un poco** bajo con pastillas gastadas es normal; un nivel que **baja rápido** indica una **fuga**. No rellenes sin preguntarte por qué bajó.
- **Color:** nuevo es casi transparente o ámbar claro; viejo es **café oscuro**. En el taller miden la humedad con un probador.

## Cuidados con el líquido
- **Es corrosivo con la pintura:** si cae en la carrocería, lávalo de inmediato con mucha agua.
- Es **tóxico**: guantes y lentes; lejos de niños.
- No lo tires al drenaje: entrégalo en un centro de acopio.`,
      asi: `Abre el cofre y localiza el depósito del líquido de frenos (frente al conductor). Lee en su tapón qué tipo de líquido usa (DOT 3, DOT 4…). Mira el nivel entre MIN y MAX y el color a través del plástico. Busca en el manual o en tu bitácora cuándo se cambió por última vez.`,
      ej: `**La bajada de la sierra.** Ana baja una sierra larga con su carro cargado, frenando todo el tiempo. Su líquido de frenos tiene 5 años sin cambiar. A mitad de la bajada, el pedal se siente esponjoso y se hunde más de lo normal: el líquido, con mucha agua, está hirviendo en los calipers. Ella baja de marcha (freno de motor), usa el freno con pisadas firmes y se detiene en un mirador a esperar 30 minutos. Al enfriarse, el pedal vuelve a la normalidad. Al llegar, cambia el líquido: el probador del taller marcaba más de un 4 % de humedad.`,
      prac: { s:"v", t:"Revisa el líquido de frenos", tiempo:"5 min", h:"Lámpara, manual.", seg:"No abras el depósito si no vas a agregar líquido; si lo abres, límpialo antes para que no caiga suciedad.", pasos:["Localiza el depósito y lee el tipo de líquido en el tapón.", "Revisa que el nivel esté entre MIN y MAX.", "Observa el color: ámbar claro está bien; café oscuro indica que toca cambiarlo.", "Anota en [Mi garaje](#/garaje) la fecha del último cambio o pide que lo revisen."], obs:"El nivel es correcto y el líquido no está oscuro.", alt:"Observa fotos de líquido de frenos nuevo y viejo." },
      mitos: ["«El líquido de frenos dura para siempre si el nivel está bien.» Absorbe humedad: se cambia cada 2 años como referencia.", "«Si el nivel baja, basta con rellenar.» Si baja mucho o rápido, hay una fuga.", "«DOT 5 es mejor que DOT 4 porque el número es mayor.» Es de silicona y no se mezcla con los otros."],
      taller: `Cambiar el líquido de frenos implica **purgar** cada rueda en un orden concreto, sin dejar que el depósito se vacíe; en carros con ABS a veces se necesita un **escáner** para purgar el módulo. Es trabajo de taller 🔴 si no tienes experiencia. Si el nivel baja rápido o hay manchas de líquido en las ruedas, llévalo **de inmediato**.`,
      res: ["El líquido de frenos debe ser incompresible y soportar mucho calor.", "DOT 3, 4 y 5.1 son de glicol y compatibles; DOT 5 es de silicona y no se mezcla.", "El glicol absorbe humedad y baja su punto de ebullición.", "Se cambia cada 2 años como referencia.", "Un nivel que baja rápido indica una fuga."],
      q: [
        { t:"om", p:"¿Por qué hay que cambiar el líquido de frenos periódicamente?", o:["Porque absorbe humedad y baja su punto de ebullición", "Porque se evapora", "Porque cambia de color sin razón", "Porque se vuelve inflamable"], c:0, e:"Es higroscópico." },
        { t:"om", p:"¿Qué líquido NO debe mezclarse con DOT 4?", o:["DOT 5 (silicona)", "DOT 3", "DOT 5.1", "Otro DOT 4"], c:0, e:"Los de glicol son compatibles entre sí; el de silicona no." },
        { t:"vf", p:"Un nivel de líquido de frenos que baja rápido indica una fuga.", c:true, e:"Es una falla grave.", critica:true },
        { t:"om", p:"Cae líquido de frenos sobre la pintura. ¿Qué haces?", o:["Lavarlo de inmediato con mucha agua", "Dejarlo secar", "Limpiarlo con gasolina", "Nada"], c:0, e:"Daña la pintura." },
        { t:"om", p:"¿Cada cuánto se recomienda cambiar el líquido de frenos como referencia?", o:["Cada 2 años", "Cada 10 años", "Cada mes", "Nunca"], c:0, e:"Consulta el manual de tu carro." }
      ]
    },
    {
      id: "11.6", e: true, t: "ABS, control de tracción y ESC", min: 40,
      d: "Cómo funcionan, cómo se sienten al actuar (pedal que vibra), cómo frenar con ABS.",
      preg: "En una frenada de emergencia el pedal empieza a vibrar y a hacer ruido. ¿Lo sueltas o lo pisas más?",
      obj: ["Explicar cómo funciona el ABS.", "Describir el control de tracción y el control de estabilidad.", "Saber frenar correctamente con ABS."],
      txt: `## El ABS (sistema antibloqueo de frenos)
Cuando una rueda se **bloquea**, la llanta se arrastra: frena **menos** (fricción dinámica, lección [2.3](#/leccion/2.3)) y, sobre todo, **ya no se puede dirigir**: el carro sigue de frente aunque gires el volante.

El **ABS** evita el bloqueo:
1. Un **sensor de velocidad** en cada rueda (un sensor magnético frente a un anillo dentado) informa al módulo ABS.
2. Si una rueda **desacelera demasiado rápido** (está a punto de bloquearse), el módulo, con unas **válvulas**, **reduce la presión** de esa rueda un instante.
3. Cuando la rueda vuelve a girar, **devuelve la presión**.
4. Repite el ciclo hasta **15–20 veces por segundo**, manteniendo cada rueda justo en el límite del agarre.

### Cómo se siente y qué hacer
- El pedal **vibra** o «empuja» hacia arriba y se oye un **ruido** (zumbido, traqueteo). Es **normal**: el ABS está trabajando.
- **No sueltes el pedal ni lo bombees.** Con ABS: **pisa fuerte, mantén pisado y dirige** el carro para esquivar. («Pisar, mantener y esquivar»).
- Bombear el pedal era la técnica para carros **sin ABS**.
- El ABS **no siempre acorta** la distancia de frenado (en grava suelta o nieve puede alargarla un poco), pero te permite **seguir dirigiendo**, que es lo que evita muchos choques. Pruébalo en la simulación [S12](#/simulacion/S12).

## EBD (distribución electrónica de frenado)
Usa el ABS para repartir la fuerza entre adelante y atrás según la carga: evita que las traseras se bloqueen primero.

## Asistente de frenado (BA)
Detecta una pisada de pánico (rápida pero no lo bastante fuerte) y aplica la **presión máxima** por ti.

## Control de tracción (TCS o ASR)
Hace lo contrario que el ABS: evita que las ruedas **patinen al acelerar**. Si una rueda gira más rápido que las demás, el sistema **frena esa rueda** y/o **reduce la potencia** del motor. Muy útil en lluvia, nieve y lodo. Se puede desactivar con un botón para salir de la nieve o del lodo profundo (a veces conviene que las ruedas patinen un poco), y se **reactiva** después.

## Control de estabilidad (ESC, ESP, VSC…)
Es el sistema que más vidas ha salvado después del cinturón y la bolsa de aire. Con un **sensor de giro** (velocidad de rotación del carro), un **sensor de aceleración lateral** y el **ángulo del volante**, compara hacia dónde quieres ir con hacia dónde va el carro:
- Si el carro **se va de frente** en una curva (subviraje), frena la **rueda trasera interior**.
- Si el carro **se va de cola** (sobreviraje), frena la **rueda delantera exterior**.
Así lo endereza en fracciones de segundo, a menudo sin que lo notes. Un testigo de un carro con rayas en zigzag **parpadea** cuando actúa.

## Los testigos
- **ABS** encendido fijo: el ABS está desactivado por una falla (los frenos normales **sí** funcionan); revisa pronto. Las causas más comunes son un sensor de rueda sucio o su cable roto ([C0035](#/obd/C0035)).
- **ABS + testigo rojo de frenos** juntos: posible falla de la distribución de frenado; **revisa de inmediato**.`,
      asi: `Gira la llave a ON: el testigo **ABS** y el del **control de estabilidad** deben encenderse unos segundos y apagarse. Busca el botón para desactivar el control de tracción (un carro con rayas y la palabra OFF). En la rueda, detrás del disco, verás el cable delgado del **sensor del ABS** que llega a la mangueta.`,
      ej: `**Esquivar con ABS.** Un niño sale corriendo detrás de un camión estacionado. Patricia pisa el freno a fondo: el pedal vibra y suena. Ella **mantiene el pie firme** y gira el volante para esquivar por el carril vacío. Sin ABS, las ruedas delanteras se habrían bloqueado y el carro habría seguido de frente sin responder al volante. Con ABS, frena y esquiva a la vez.`,
      prac: { s:"v", t:"Compara frenadas con y sin ABS", tiempo:"10 min", h:"La simulación S12.", pasos:["En la simulación [S12](#/simulacion/S12), elige piso seco y frena sin ABS y con ABS.", "Repite en mojado y en nieve o grava suelta.", "Anota las distancias y si el carro se puede dirigir.", "Escribe en una frase cómo se frena con ABS."], obs:"Con ABS siempre puedes dirigir; la distancia cambia según el piso.", sim:"S12" },
      mitos: ["«Con ABS hay que bombear el pedal.» Se pisa fuerte y se mantiene; bombear desactiva su ventaja.", "«El ABS siempre frena en menos distancia.» Su ventaja principal es que puedes seguir dirigiendo.", "«Si se enciende el testigo del ABS, no hay frenos.» Los frenos normales funcionan; se pierde solo el antibloqueo."],
      taller: `Lleva el carro a revisar si el testigo del ABS o del control de estabilidad se queda encendido. Si se encienden a la vez el testigo del ABS y el rojo de frenos, maneja con mucha precaución directo al taller. La purga del módulo ABS y su diagnóstico requieren escáner.`,
      res: ["El ABS evita que las ruedas se bloqueen para que puedas seguir dirigiendo.", "Con ABS: pisa fuerte, mantén y esquiva; la vibración es normal.", "El control de tracción evita que las ruedas patinen al acelerar.", "El control de estabilidad frena ruedas individuales para enderezar el carro.", "Con el testigo del ABS encendido, los frenos normales siguen funcionando."],
      q: [
        { t:"om", p:"¿Qué haces si el pedal vibra en una frenada de emergencia con ABS?", o:["Mantener el pedal pisado con fuerza y esquivar", "Soltar el pedal", "Bombear el pedal", "Apagar el motor"], c:0, e:"La vibración es el ABS trabajando.", critica:true },
        { t:"om", p:"¿Cuál es la principal ventaja del ABS?", o:["Poder seguir dirigiendo el carro mientras frenas al máximo", "Frenar sin pisar el pedal", "Ahorrar gasolina", "Que las pastillas duren más"], c:0, e:"Una rueda bloqueada no se puede dirigir." },
        { t:"vf", p:"El control de estabilidad puede frenar una sola rueda para enderezar el carro.", c:true, e:"Así corrige subvirajes y sobrevirajes." },
        { t:"om", p:"¿Qué hace el control de tracción?", o:["Evita que las ruedas patinen al acelerar", "Evita que se bloqueen al frenar", "Mide la presión de las llantas", "Controla la temperatura"], c:0, e:"Frena la rueda que patina o reduce la potencia." },
        { t:"om", p:"El testigo del ABS está encendido fijo. ¿Qué significa?", o:["El antibloqueo está desactivado por una falla, pero los frenos normales funcionan", "No hay frenos", "Todo está perfecto", "Hay que cambiar el aceite"], c:0, e:"Revísalo pronto; a menudo es un sensor de rueda." }
      ]
    },
    {
      id: "11.7", t: "Freno de mano y freno de motor", min: 30,
      d: "Mecánico y eléctrico; freno de motor en bajadas.",
      preg: "En una bajada de 10 km, ¿qué frena más: los frenos o el motor? La respuesta correcta te puede salvar la vida.",
      obj: ["Explicar cómo funcionan el freno de mano mecánico y el eléctrico.", "Usar el freno de motor en bajadas.", "Saber usar el freno de mano en una emergencia."],
      txt: `## El freno de mano (de estacionamiento)
Es un sistema de frenado **independiente del hidráulico**, normalmente en las ruedas **traseras**. Su función principal es **mantener el carro estacionado**, pero también es un freno de **emergencia** si falla el sistema hidráulico.

### Mecánico
Una **palanca** (o un pedal en algunos carros y pickups) jala unos **cables** que accionan:
- Las zapatas de los tambores traseros, o
- Un pequeño **tambor dentro del disco** trasero (*drum in hat*), o
- Un mecanismo de rosca dentro del caliper trasero.

Tiene un **trinquete** que lo mantiene puesto y un botón para soltarlo. Con el tiempo los cables se estiran y hay que **ajustarlo** (si la palanca sube muchos clics). En carros que se usan poco, los cables pueden **oxidarse y trabarse**.

### Eléctrico (EPB)
Un **botón** acciona pequeños motores en los calipers traseros. Ventajas: se aplica solo al apagar el carro (en muchos modelos), se libera solo al acelerar, y se combina con el **asistente de arranque en pendiente** y la función *auto hold*. Al cambiar las pastillas traseras, hay que **retraer** los pistones con un escáner o un procedimiento especial (no a la fuerza).

### Freno de mano en una emergencia
Si fallan los frenos (lección [20.4](#/leccion/20.4)), puedes usar el freno de mano **de forma gradual**, apretando el botón de liberación para dosificarlo y **sin jalarlo de golpe** (las ruedas traseras se bloquearían y el carro podría girar). En los eléctricos, **mantener presionado** el botón en marcha suele activar un frenado de emergencia controlado con ABS.

## El freno de motor
Cuando sueltas el acelerador con una **marcha puesta**, el motor **frena** el carro: la mariposa casi cerrada crea vacío que el motor tiene que «vencer» (pérdidas de bombeo), además de la fricción interna. Cuanto **más corta** la marcha (más rpm), más frena.

¿Por qué es tan importante en las bajadas largas? Porque los frenos **solo pueden disipar calor hasta cierto punto**: en una bajada de varios kilómetros, frenar todo el tiempo los calienta hasta el **desvanecimiento** o la **ebullición del líquido**. El freno de motor no se calienta así.

**Cómo usarlo:**
- Antes de empezar la bajada, **baja de marcha**: una regla práctica es usar la **misma marcha con la que subirías** esa pendiente.
- Usa los frenos solo para **ajustar** la velocidad, con pisadas firmes y cortas, en lugar de frenar suave y constante.
- En automáticas: modo manual, L, 2 o 3; en híbridos y eléctricos, la posición **B** o el regenerativo alto.
- **Nunca** bajes en neutral: pierdes el freno de motor y el control.
- No pases de la zona roja: si el motor se revoluciona demasiado, frena un poco y, si hace falta, usa una marcha más.

Los camiones tienen además **frenos de escape** o **de compresión** y **retardadores**. Las **rampas de emergencia** de las carreteras de montaña (con grava) están para los vehículos que se quedan sin frenos: si algún día te pasa, úsalas.`,
      asi: `Tira del freno de mano de tu carro y **cuenta los clics** hasta que quede firme: el manual suele indicar el rango normal (por ejemplo, 5 a 8 clics). Si es eléctrico, busca en el manual cómo funciona la función automática y el frenado de emergencia. En una bajada suave, prueba soltar el acelerador en una marcha más baja y nota cómo frena el motor.`,
      ej: `**Frenos al rojo.** Un conductor baja 15 km de montaña en una camioneta cargada, en D y frenando todo el tiempo. A la mitad, huele a quemado y el pedal se siente largo. Se detiene en un mirador: los rines están tan calientes que el agua de lluvia que cae sobre ellos chisporrotea. Después de enfriar 40 minutos, baja el resto en **L (o 2)**, frenando solo de vez en cuando: la camioneta baja a la misma velocidad con los frenos casi fríos.`,
      prac: { s:"v", t:"Revisa el freno de mano y practica el freno de motor", tiempo:"15 min", h:"Tu carro, una pendiente suave y segura.", seg:"Sin tráfico; usa la técnica solo a velocidades bajas para practicar.", pasos:["Cuenta los clics del freno de mano y compáralos con el manual.", "En una pendiente suave, comprueba que el freno de mano sostiene el carro con el motor en neutral y el pie listo en el freno.", "En una bajada suave, suelta el acelerador en una marcha más corta y observa cómo baja la velocidad.", "Anota qué marcha usarías para la bajada más fuerte que conozcas."], obs:"El freno de mano sostiene el carro y sientes el efecto del freno de motor.", alt:"Lee las secciones del manual sobre el freno de estacionamiento y el manejo en pendientes." },
      mitos: ["«El freno de motor daña el motor.» Mientras no pases de la zona roja, no le hace daño.", "«En las bajadas se ahorra gasolina en neutral.» Con una marcha puesta y sin acelerar, la inyección se corta; en neutral gasta y pierdes el freno de motor.", "«El freno de mano solo es para estacionar.» También es un freno de emergencia."],
      taller: `Ajusta o repara el freno de mano si sube demasiados clics, no sostiene el carro en una pendiente o no se suelta del todo (la rueda trasera se calienta). Los frenos de mano eléctricos con fallas muestran un testigo: llévalos al taller.`,
      res: ["El freno de mano es independiente del hidráulico y actúa en las traseras.", "Puede ser mecánico (cables) o eléctrico (motores en los calipers).", "En una emergencia se usa de forma gradual, sin jalarlo de golpe.", "El freno de motor evita sobrecalentar los frenos en bajadas largas.", "Regla: baja con la misma marcha con la que subirías."],
      q: [
        { t:"om", p:"¿Qué marcha conviene usar en una bajada larga?", o:["Más o menos la misma con la que subirías", "Neutral", "La más alta", "Reversa"], c:0, e:"Así el freno de motor hace la mayor parte del trabajo.", critica:true },
        { t:"om", p:"¿Por qué no se debe jalar el freno de mano de golpe a alta velocidad?", o:["Las ruedas traseras se bloquean y el carro puede girar", "Se apaga el motor", "Se rompe el volante", "No pasa nada"], c:0, e:"Se usa de forma gradual." },
        { t:"vf", p:"El freno de mano funciona aunque falle el sistema hidráulico.", c:true, e:"Es mecánico o eléctrico, independiente." },
        { t:"om", p:"¿Qué pasa si bajas una pendiente larga en neutral frenando todo el tiempo?", o:["Los frenos pueden sobrecalentarse y perder eficacia", "Ahorras frenos", "El motor se enfría", "Nada"], c:0, e:"Pierdes el freno de motor." },
        { t:"om", p:"¿Para qué sirven las rampas de emergencia con grava en las carreteras de montaña?", o:["Para detener vehículos que se quedaron sin frenos", "Para estacionar", "Para rebasar", "Para cambiar llantas"], c:0, e:"Úsalas si te quedas sin frenos." }
      ]
    },
    {
      id: "11.8", e: true, t: "Señales de desgaste y fallas", min: 40,
      d: "Rechinido, vibración, pedal esponjoso o que se va al fondo, jala hacia un lado; cuándo es urgente.",
      preg: "Tus frenos te «hablan» antes de fallar. ¿Sabes qué significa cada sonido y cada sensación?",
      obj: ["Relacionar síntomas con fallas de los frenos.", "Clasificar la urgencia de cada síntoma.", "Revisar el grosor de las pastillas."],
      txt: `Los frenos casi nunca fallan de golpe: avisan con ruidos, vibraciones y cambios en el pedal. Aprender a escucharlos es una de las cosas más útiles de este curso.

## Ruidos
| Ruido | Causa probable | Urgencia |
|---|---|---|
| **Chillido agudo** al frenar suave, que desaparece al frenar fuerte | **Testigo de desgaste** de las pastillas tocando el disco | 🟡 Cambia las pastillas **pronto** (días o pocas semanas) |
| **Chillido** al frenar en frío o con humedad, que desaparece | Óxido superficial o polvo; vibración de pastillas | Baja |
| **Raspado metálico** fuerte, rechinido grave | Pastilla **gastada hasta el metal**: el metal raya el disco | 🔴 **No manejes**: frenas mucho menos y destruyes el disco |
| **Clac** al empezar a frenar o al cambiar de avance a reversa | Pastillas sueltas en el soporte, caliper flojo | 🟡 |
| **Ruido de roce** constante que no depende del pedal | Pastilla o caliper que no se suelta, escudo doblado, una piedrita | 🟡 |

## Sensaciones en el pedal y el volante
| Síntoma | Causa probable | Urgencia |
|---|---|---|
| **Pedal esponjoso** o largo | Aire o humedad en el líquido, fuga, pastillas muy gastadas | 🔴 |
| **Pedal que se va al fondo** o se hunde al mantenerlo pisado | Fuga, falla del cilindro maestro | 🔴 **Emergencia** |
| **Pedal muy duro** con el motor encendido | Servofreno o su manguera de vacío | 🔴 |
| **Vibración** en el pedal o el volante al frenar a alta velocidad | Discos con espesor irregular («alabeados») | 🟡 |
| **El carro jala** hacia un lado al frenar | Caliper trabado, pastillas contaminadas, manguera flexible colapsada, llantas desiguales | 🔴 |
| **El carro frena solo** o una rueda se calienta mucho | Caliper o freno de mano que no se suelta | 🔴 |
| **Pulsación suave** en el pedal al frenar despacio (sin ABS actuando) | Tambor ovalado o disco irregular | 🟡 |

## Olores y otros
- **Olor a quemado** (como a material de fricción) después de una bajada o de manejar con el freno de mano puesto: frenos sobrecalentados.
- **Líquido** en el interior de una llanta o bajo el carro cerca de una rueda: fuga en un caliper, un cilindro de rueda o una manguera. 🔴
- **Testigo rojo de frenos** encendido con el freno de mano quitado: nivel bajo de líquido o falla del sistema. 🔴

## Revisar las pastillas por el rin
En muchos carros puedes ver la pastilla exterior a través de los rayos del rin. Con una lámpara, mira el material oscuro entre la placa metálica y el disco:
- **Más de 6 mm:** bien.
- **3 a 6 mm:** planea el cambio.
- **Menos de 3 mm:** cámbialas ya.
Revisa también que **las dos ruedas del mismo eje** estén parecidas.`,
      asi: `Haz ahora la revisión por el rin de las dos ruedas delanteras (y las traseras si tienen disco). Escucha tus frenos con la ventana abierta en una calle tranquila: frena suave, luego más fuerte. Anota cualquier ruido, vibración o tendencia a irse hacia un lado.`,
      ej: `**El chillido que se ignoró.** Daniela escucha un chillido agudo al frenar suave desde hace dos semanas. Es el testigo de desgaste. Lo ignora porque «frena bien». Un mes después el chillido se convierte en un **raspado metálico**: la pastilla se gastó hasta la placa de acero, que raya el disco. Ahora hay que cambiar pastillas **y discos** (que con el chillido inicial habrían podido conservarse), y durante ese mes su carro frenaba bastante peor.`,
      prac: { s:"v", t:"Revisa el grosor de las pastillas y escucha tus frenos", tiempo:"15 min", h:"Lámpara, la tabla de la lección.", seg:"Frenos fríos; carro estacionado con freno de mano. Para la prueba de manejo, una calle tranquila sin tráfico detrás.", pasos:["Con la lámpara, mira por el rin cada pastilla exterior visible y estima su grosor.", "Compara las dos ruedas del mismo eje.", "En una calle tranquila, frena suave y luego más firme, escuchando con la ventana abierta.", "Anota cualquier síntoma y su urgencia según las tablas."], obs:"Pastillas de más de 3 mm, iguales en ambos lados, sin ruidos ni tirones.", alt:"Resuelve los casos de las tablas indicando su urgencia." },
      mitos: ["«Mientras el carro frene, todo está bien.» El chillido del testigo avisa antes de que deje de frenar bien.", "«La vibración al frenar es por la llanta.» Suele ser el disco; también puede ser la suspensión o la llanta.", "«Si jala un poco al frenar, no importa.» Un freno que jala puede hacerte perder el control en una frenada fuerte."],
      taller: `**No manejes** (pide grúa o lleva el carro muy despacio por calles tranquilas) si oyes un raspado metálico, el pedal se va al fondo o se hunde, el carro jala fuerte al frenar o hay una fuga de líquido. Los frenos son el sistema de seguridad más importante: ante la duda, revísalos.`,
      res: ["Chillido al frenar suave = testigo de desgaste: cambia pronto.", "Raspado metálico = pastilla gastada hasta el metal: no manejes.", "Pedal esponjoso, largo o que se hunde = aire, humedad o fuga: urgente.", "Vibración al frenar = discos irregulares; jala hacia un lado = caliper o pastillas contaminadas.", "Pastillas con menos de 3 mm se cambian ya."],
      q: [
        { t:"om", p:"Un chillido agudo al frenar suave que desaparece al frenar fuerte suele ser…", o:["El testigo de desgaste de las pastillas", "La llanta", "El motor", "El escape"], c:0, e:"Avisa que toca cambiar las pastillas pronto." },
        { t:"om", p:"Oyes un raspado metálico fuerte al frenar. ¿Qué haces?", o:["No manejar y llevarlo al taller (en grúa si hace falta)", "Subir el volumen del radio", "Seguir unas semanas", "Frenar menos"], c:0, e:"La pastilla está gastada hasta el metal.", critica:true },
        { t:"vf", p:"Un carro que jala hacia un lado al frenar puede tener un caliper trabado.", c:true, e:"También pastillas contaminadas o una manguera colapsada." },
        { t:"om", p:"¿Qué indica un pedal que se va al fondo?", o:["Una emergencia: fuga o falla del cilindro maestro", "Que las pastillas son nuevas", "Que el líquido es nuevo", "Que todo está bien"], c:0, e:"Usa la técnica de la lección 20.4 y llévalo al taller.", critica:true },
        { t:"om", p:"Ves que una pastilla tiene unos 2 mm de material. ¿Qué haces?", o:["Cambiar las pastillas ya", "Esperar 20 000 km", "Nada", "Inflar la llanta"], c:0, e:"Por debajo de 3 mm hay que cambiarlas." }
      ]
    },
    {
      id: "11.9", t: "Distancia de frenado", min: 35,
      d: "Distancia de reacción más distancia de frenado (v²/2μg); efecto de la velocidad, la lluvia y las llantas.",
      preg: "A 120 km/h, ¿cuántos metros recorres desde que ves un peligro hasta que tu carro se detiene? (Probablemente más que una cancha de fútbol).",
      obj: ["Calcular la distancia de reacción y la de frenado.", "Explicar el efecto de la velocidad, el piso y las llantas.", "Aplicar la distancia de seguimiento segura."],
      txt: `La **distancia de detención** total tiene dos partes:

## 1. Distancia de reacción
Es lo que recorres **antes de pisar el freno**: ves el peligro, lo entiendes, decides y mueves el pie. Una persona atenta tarda entre **0,7 y 1,5 segundos**. Con distracciones (el celular), cansancio o alcohol, puede tardar **2 o 3 segundos** o más.

> **Distancia de reacción = velocidad (m/s) × tiempo de reacción (s)**

A 100 km/h (27,8 m/s) con 1 s de reacción: **28 m sin frenar nada**. Si estás mirando el celular 2 segundos: **56 m**.

## 2. Distancia de frenado
Es lo que recorres **frenando** hasta detenerte. Depende del **cuadrado de la velocidad** y del **agarre** (coeficiente μ entre llanta y piso):

> **Distancia de frenado = v² / (2 × μ × g)**, con v en m/s y g = 9,81 m/s².

| Velocidad | Reacción (1 s) | Frenado seco (μ = 0,8) | Total seco | Frenado mojado (μ = 0,5) | Total mojado |
|---|---|---|---|---|---|
| 50 km/h | 14 m | 12 m | **26 m** | 20 m | **34 m** |
| 80 km/h | 22 m | 31 m | **53 m** | 50 m | **72 m** |
| 100 km/h | 28 m | 49 m | **77 m** | 79 m | **107 m** |
| 120 km/h | 33 m | 71 m | **104 m** | 113 m | **146 m** |

Calcula tus propios casos con la [calculadora C7](#/calculadora/C7).

## Lo que la aumenta
- **Velocidad:** al **duplicarla**, la distancia de frenado se **cuadruplica**.
- **Piso:** mojado, grava, hojas, aceite, nieve o hielo.
- **Llantas gastadas** o con presión incorrecta: en mojado la diferencia es enorme.
- **Peso:** más carga, más energía que disipar (y frenos que se calientan más).
- **Frenos en mal estado:** pastillas gastadas, líquido con humedad, discos sobrecalentados.
- **Bajadas.**
- **Reacción lenta:** distracción, cansancio, alcohol, medicamentos.

## La distancia de seguimiento: la regla de los 3 segundos
Como no puedes calcular metros mientras manejas, usa el **tiempo**:
1. Fíjate cuándo el carro de adelante pasa junto a un punto fijo (un poste, una sombra).
2. Cuenta «mil uno, mil dos, mil tres».
3. Si llegas al punto **antes** de terminar de contar, vas demasiado cerca.

- **3 segundos** en condiciones normales.
- **4–6 segundos** o más en lluvia, de noche, con niebla, con carga, detrás de motos o camiones.
- En hielo o nieve, mucho más.`,
      asi: `En tu próximo viaje (como pasajero o manejando con calma), practica la regla de los 3 segundos con el carro de adelante. Verás que, en ciudad, mucha gente va a 1 segundo o menos: a 60 km/h eso es apenas la distancia de reacción, sin margen para frenar.`,
      form: `- **Reacción = v × t** (v en m/s = km/h ÷ 3,6).
- **Frenado = v² / (2 μ g)**, g = 9,81 m/s².
- **Total = reacción + frenado**.
- Doble velocidad → frenado × 4.`,
      ej: `**A 90 km/h en lluvia, distraído.** v = 90 / 3,6 = 25 m/s. Tiempo de reacción con distracción: 2 s. Piso mojado: μ = 0,5.
1. Reacción: 25 × 2 = **50 m**.
2. Frenado: 25² / (2 × 0,5 × 9,81) = 625 / 9,81 ≈ **64 m**.
3. Total: **114 m**, más de una cancha de fútbol. Si el carro de adelante iba a 30 m, el choque es inevitable. Con atención (1 s) y en seco (μ = 0,8): 25 + 40 = **65 m**.`,
      prac: { s:"v", t:"Calcula tus distancias de detención", tiempo:"15 min", h:"La calculadora C7.", pasos:["Calcula la distancia total a 60, 90 y 120 km/h en seco con 1 s de reacción.", "Repite en mojado y con llantas gastadas.", "Repite con 2 s de reacción (distracción).", "Escribe qué distancia de seguimiento usarías en cada caso."], obs:"Ves cuánto crecen las distancias con la velocidad, la lluvia y la distracción.", calc:"C7" },
      mitos: ["«Con buenos frenos puedo ir pegado al de adelante.» La distancia de reacción no depende de los frenos.", "«A 120 frenas casi igual que a 100.» La distancia de frenado aumenta un 44 %.", "«El ABS siempre acorta la distancia.» Su ventaja principal es que puedes dirigir; en algunos pisos la alarga un poco."],
      taller: `Si sientes que tu carro necesita **más distancia** que antes para detenerse, revisa pastillas, discos, líquido de frenos y llantas (profundidad y presión). Es una señal de desgaste que no debe ignorarse.`,
      res: ["Distancia total = reacción + frenado.", "La reacción depende de tu atención: el celular la duplica.", "El frenado depende del cuadrado de la velocidad y del agarre.", "En mojado la distancia puede aumentar un 40–60 %.", "Usa la regla de los 3 segundos, y más en malas condiciones."],
      q: [
        { t:"num", p:"A 72 km/h (20 m/s) con 1,5 s de reacción, ¿cuántos metros recorres antes de empezar a frenar?", r:30, tol:0.01, u:"m", e:"20 × 1,5 = 30 m." },
        { t:"om", p:"Si duplicas la velocidad, la distancia de frenado…", o:["Se multiplica por 4", "Se duplica", "No cambia", "Se reduce a la mitad"], c:0, e:"Depende del cuadrado de la velocidad." },
        { t:"vf", p:"La regla de los 3 segundos debe aumentarse en lluvia, de noche o con niebla.", c:true, e:"Usa 4–6 segundos o más." },
        { t:"om", p:"¿Qué aumenta más la distancia de reacción?", o:["Mirar el celular", "Tener llantas nuevas", "Ir con las luces encendidas", "Usar el cinturón"], c:0, e:"Puede duplicarla o triplicarla.", critica:true },
        { t:"num", p:"A 20 m/s con μ = 0,8 y g = 9,81, ¿cuál es la distancia de frenado en metros? (redondea)", r:25.5, tol:0.03, u:"m", e:"400 / (2 × 0,8 × 9,81) ≈ 25,5 m." }
      ]
    }
  ]
});
