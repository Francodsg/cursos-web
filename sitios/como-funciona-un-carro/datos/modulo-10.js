// M10. Transmisión automática, CVT, diferencial y tracción
registrarModulo({
  id: "m10", n: 10, nivel: 3, t: "Transmisión automática, CVT, diferencial y tracción", quizMin: 30, quizN: 20,
  obj: "Explicar las transmisiones automáticas, el diferencial y los sistemas de tracción, y usarlos correctamente.",
  acts: ["Revisar el aceite ATF si tu carro tiene bayoneta para él, siguiendo el manual (lección 10.10).", "Identificar el tipo de tracción de tu carro (lección 10.9).", "Inspeccionar los cubrepolvos de las homocinéticas con el carro sobre rampas o torres (lección 10.8).", "Obtener reducción, sobremarcha y reversa en la simulación [S10](#/simulacion/S10)."],
  sims: ["S10", "S11"], calcs: ["C4"],
  eval: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %.",
  extra: [
    { t:"rel", p:"Relaciona cada posición de la palanca automática con su uso:", pares:[["P", "Estacionar: bloquea la transmisión"], ["R", "Reversa"], ["N", "Neutral: motor desconectado"], ["D", "Avance con cambios automáticos"]], e:"Muchas tienen además L, S, B o modo manual.", lec:"10.6" },
    { t:"om", p:"¿Qué tipo de tracción tiene normalmente una pickup con caja de transferencia y posiciones 4H y 4L?", o:["4x4 conectable", "Tracción delantera", "Solo tracción trasera", "AWD permanente sin modos"], c:0, e:"La caja de transferencia conecta el eje delantero.", lec:"10.9" }
  ],
  lecciones: [
    {
      id: "10.1", e: true, t: "El convertidor de par", min: 40,
      d: "Bomba, turbina, estator; acoplamiento hidráulico; embrague de bloqueo.",
      preg: "En una automática puedes estar detenido en D con el motor encendido y el carro no se apaga. ¿Qué reemplaza al embrague?",
      obj: ["Explicar cómo funciona el acoplamiento hidráulico.", "Describir la función del estator y del embrague de bloqueo.", "Relacionar el convertidor con el consumo y el arrastre."],
      txt: `En una transmisión automática clásica, el embrague se reemplaza por un **convertidor de par**: una «dona» metálica llena de aceite (ATF), atornillada al volante del motor.

## La idea: dos ventiladores
Imagina dos ventiladores frente a frente: enciendes uno y el aire que empuja hace girar al otro, aunque no estén conectados. El convertidor hace lo mismo con **aceite**, que transmite mucha más fuerza.

## Sus tres partes
1. **Bomba (impulsor):** unida a la carcasa y, por tanto, al motor. Al girar, lanza el aceite hacia afuera y hacia adelante.
2. **Turbina:** frente a la bomba, unida a la flecha de entrada de la caja. El aceite que lanza la bomba golpea sus álabes y la hace girar.
3. **Estator (reactor):** una rueda de álabes en el centro, montada sobre un **embrague de una sola vía**. Redirige el aceite que sale de la turbina para que vuelva a la bomba en la dirección que ayuda. Gracias a él, el convertidor **multiplica el par** hasta unas **2 o 2,5 veces** cuando la turbina gira mucho más despacio que la bomba (al arrancar).

## Cómo se comporta
- **Detenido en D con el freno pisado:** la bomba gira en ralentí, la turbina está quieta. Hay un pequeño **arrastre** (el carro «quiere avanzar»): por eso en una automática el carro avanza solo al soltar el freno (*creep*). El motor no se apaga porque el aceite «patina».
- **Arrancando:** al acelerar, la bomba gira más rápido, el aceite empuja con fuerza y el estator multiplica el par: arranques suaves y con fuerza.
- **En crucero:** la turbina alcanza casi la velocidad de la bomba; ya no hay multiplicación (el estator gira libre), pero sigue habiendo un pequeño **deslizamiento** (2–5 %) que desperdicia energía y calienta el aceite.

## El embrague de bloqueo (*lock-up*)
Para eliminar ese deslizamiento, los convertidores modernos tienen un **embrague de bloqueo** que, en marchas altas y velocidad estable, une mecánicamente la bomba y la turbina, como si fuera un embrague normal. Ahorra combustible y reduce el calor. Lo controla la computadora de la transmisión (TCM). Cuando falla, aparecen vibraciones, más consumo o códigos como [P0740](#/obd/P0740).

## Calor: el enemigo
El deslizamiento del convertidor calienta el ATF. Por eso muchas automáticas tienen un **enfriador** del aceite (dentro del radiador o aparte), y remolcar en marchas altas o «patinar» mucho el convertidor (por ejemplo, intentar salir del lodo acelerando) puede sobrecalentar la transmisión.`,
      asi: `Con el carro detenido en D y el freno pisado, observa: el motor está en ralentí y el carro «empuja» ligeramente hacia adelante. Si sueltas el freno en plano, avanza solo despacio. Eso es el convertidor transmitiendo un poco de par en ralentí. En carretera a velocidad estable, a veces verás que las rpm bajan unas 100–200 de golpe sin cambiar de marcha: es el embrague de bloqueo cerrándose.`,
      ej: `**¿Por qué el convertidor multiplica el par?** Una automática sale desde parado con el motor a 2000 rpm dando 180 N·m. La turbina, al principio, está casi quieta. Con una multiplicación de 2,2 en el convertidor y una primera de 4,7 y un diferencial de 3,3, el par en las ruedas sería de unos 180 × 2,2 × 4,7 × 3,3 ≈ **6 100 N·m**: muchísimo más que en una manual con primera parecida. Por eso las automáticas arrancan con tanta suavidad y fuerza, incluso cargadas.`,
      prac: { s:"v", t:"Siente el convertidor en acción", tiempo:"10 min", h:"Un carro automático, un lugar plano y seguro.", seg:"Freno pisado en todo momento; nadie delante ni detrás del carro.", pasos:["Con el motor en ralentí, el freno pisado y en P, mete D y siente el pequeño empuje.", "Suelta el freno con cuidado en un lugar plano y vacío: el carro avanza despacio solo.", "En carretera (como pasajero), observa si las rpm bajan un poco sin cambiar de marcha a velocidad estable.", "Explica qué pieza causa cada efecto."], obs:"Notas el arrastre en ralentí y, en carretera, el bloqueo del convertidor.", alt:"Haz un dibujo de la bomba, la turbina y el estator con el recorrido del aceite." },
      mitos: ["«En los semáforos conviene poner N para no gastar el convertidor.» En semáforos cortos no hace falta; en esperas largas no hace daño, pero no ahorra gran cosa.", "«El convertidor es un embrague normal.» Es un acoplamiento hidráulico; el embrague de bloqueo es una pieza aparte dentro de él.", "«Las automáticas siempre gastan más.» Las modernas, con muchas marchas y bloqueo del convertidor, gastan igual o menos que una manual."],
      taller: `Si notas vibración a velocidad estable en carretera (como pasar sobre una banda de tierra), aumento del consumo, sobrecalentamiento de la transmisión o un patinaje al arrancar, pide revisar el convertidor y el estado del ATF.`,
      res: ["El convertidor de par reemplaza al embrague en las automáticas clásicas.", "La bomba lanza aceite que hace girar la turbina; el estator multiplica el par al arrancar.", "Permite estar detenido en D sin que el motor se apague.", "El embrague de bloqueo elimina el deslizamiento en crucero y ahorra combustible.", "El deslizamiento calienta el aceite: el calor es el enemigo de la automática."],
      q: [
        { t:"om", p:"¿Qué pieza del convertidor multiplica el par al arrancar?", o:["El estator", "La bomba", "La turbina", "El volante"], c:0, e:"Redirige el aceite de regreso a la bomba." },
        { t:"om", p:"¿Para qué sirve el embrague de bloqueo del convertidor?", o:["Para eliminar el deslizamiento en crucero y ahorrar combustible", "Para estacionar", "Para dar reversa", "Para enfriar el motor"], c:0, e:"Une mecánicamente bomba y turbina." },
        { t:"vf", p:"En una automática, el carro tiende a avanzar solo al soltar el freno en D.", c:true, e:"El convertidor transmite un poco de par en ralentí." },
        { t:"om", p:"¿Qué es el mayor enemigo de una transmisión automática?", o:["El calor", "El frío", "La lluvia", "El polvo del camino"], c:0, e:"El deslizamiento y la carga calientan el ATF." },
        { t:"om", p:"¿Con qué está unida la turbina?", o:["Con la flecha de entrada de la caja", "Con el cigüeñal directamente", "Con el diferencial", "Con las ruedas delanteras"], c:0, e:"La bomba va con el motor; la turbina, con la caja." }
      ]
    },
    {
      id: "10.2", e: true, t: "Engranes planetarios", min: 40,
      d: "Sol, satélites, portasatélites, corona; cómo se obtienen varias relaciones; embragues y bandas.",
      preg: "En una caja automática no hay una palanca que mueva engranes. ¿Cómo logra 6, 8 o 10 marchas distintas?",
      obj: ["Describir un conjunto de engranes planetarios.", "Explicar cómo se obtienen distintas relaciones.", "Entender el papel de los embragues y frenos internos."],
      txt: `El corazón mecánico de una automática clásica son los **engranes planetarios** (epicicloidales), llamados así porque recuerdan a planetas girando alrededor del Sol.

## Las tres piezas
- **Sol (planeta):** el engrane del centro.
- **Satélites:** 3 o 4 engranes pequeños que engranan con el sol y giran a su alrededor.
- **Portasatélites:** el soporte que une los ejes de los satélites.
- **Corona:** un anillo con dientes **por dentro** que rodea a los satélites.

Todo está siempre engranado y en un espacio muy compacto.

## Cómo da relaciones distintas
La regla es: **fija una pieza, mete el giro por otra y sácalo por la tercera**. Según cuál fijes, obtienes un resultado distinto:

| Fija | Entrada | Salida | Resultado |
|---|---|---|---|
| Corona | Sol | Portasatélites | **Reducción grande** (marcha corta) |
| Sol | Corona | Portasatélites | Reducción pequeña |
| Sol | Portasatélites | Corona | **Sobremarcha** |
| Portasatélites | Sol | Corona | **Reversa** |
| Dos piezas unidas | — | — | **Directa 1:1** |

Pruébalo en la simulación [S10](#/simulacion/S10).

La relación se calcula con el número de dientes (sol, corona). Con un sol de 30 dientes y una corona de 78, fijando la corona: relación = 1 + 78/30 = **3,6 : 1**.

## Embragues y frenos internos
Para «fijar» o «unir» las piezas, la caja tiene:
- **Embragues multidisco** (paquetes de discos de fricción y de acero) que unen dos piezas entre sí.
- **Frenos** (embragues que unen una pieza a la carcasa) o **bandas** que se aprietan alrededor de un tambor.
- **Embragues de una vía**.

Los acciona la **presión del ATF**, dirigida por el **cuerpo de válvulas** (lección [10.3](#/leccion/10.3)). Un cambio de marcha consiste en soltar un embrague y apretar otro en el momento justo, sin cortar la fuerza: por eso los cambios son suaves.

## Muchas marchas con pocos conjuntos
Combinando **dos, tres o cuatro** conjuntos planetarios (por ejemplo, el arreglo Ravigneaux o el Lepelletier) y 5 o 6 embragues, se logran 6, 8, 9 o 10 marchas. Las automáticas modernas de 8 o 10 marchas usan solo 4 conjuntos planetarios.

## También en los híbridos
Muchos híbridos usan un conjunto planetario como **divisor de potencia** (lección [16.5](#/leccion/16.5)), uniendo el motor de gasolina, un generador y el motor eléctrico.`,
      asi: `Los engranes planetarios están dentro de la caja automática y no se ven sin desarmarla. Pero puedes «sentir» los cambios: en un arranque suave, nota el pequeño cambio de rpm en cada marcha. En el manual o la ficha técnica, busca cuántas marchas tiene tu automática y sus relaciones.`,
      ej: `**Calcular relaciones.** Conjunto con sol de 32 dientes y corona de 80.
1. **Corona fija, entrada sol, salida portasatélites:** 1 + 80/32 = **3,5 : 1** (reducción).
2. **Sol fijo, entrada corona, salida portasatélites:** 1 + 32/80 = **1,4 : 1** (reducción pequeña).
3. **Sol fijo, entrada portasatélites, salida corona:** 1 / 1,4 = **0,71 : 1** (sobremarcha).
4. **Portasatélites fijo, entrada sol, salida corona:** −80/32 = **−2,5 : 1** (reversa: el signo menos indica giro invertido).`,
      prac: { s:"v", t:"Obtén las cuatro combinaciones en la simulación", tiempo:"15 min", h:"La simulación S10.", pasos:["Abre la simulación [S10](#/simulacion/S10).", "Fija la corona y mete el giro por el sol: anota la relación.", "Encuentra la combinación que da sobremarcha y la que da reversa.", "Elige «ninguna» para ver la directa 1:1.", "Compara con la tabla de la lección."], obs:"Encontraste reducción, sobremarcha, reversa y directa.", sim:"S10" },
      mitos: ["«En una automática los engranes se mueven para engranar.» Están siempre engranados; los embragues fijan o unen piezas.", "«Más marchas significa más conjuntos de engranes.» Con pocos conjuntos y varios embragues se logran muchas marchas.", "«Los engranes planetarios solo están en automáticas.» También en híbridos, en cajas de transferencia y en reductores."],
      taller: `Las fallas internas de la automática (embragues gastados, bandas, conjuntos planetarios) requieren desarmar la caja en un taller especializado. Si sientes cambios que patinan o golpes, revisa primero el nivel y el estado del ATF (lección [10.10](#/leccion/10.10)).`,
      res: ["Un conjunto planetario tiene sol, satélites, portasatélites y corona.", "Fijando una pieza y usando otra como entrada se obtienen distintas relaciones.", "Se logran reducción, sobremarcha, reversa y directa.", "Embragues multidisco y frenos accionados por ATF fijan o unen las piezas.", "Con pocos conjuntos se logran muchas marchas."],
      q: [
        { t:"om", p:"¿Qué pieza del conjunto planetario tiene los dientes por dentro?", o:["La corona", "El sol", "Los satélites", "El portasatélites"], c:0, e:"Es el anillo exterior." },
        { t:"om", p:"Si fijas el portasatélites y metes el giro por el sol, la corona…", o:["Gira al revés: reversa", "Se detiene", "Gira igual: directa", "Gira más rápido: sobremarcha"], c:0, e:"Es la combinación de la reversa." },
        { t:"num", p:"Sol de 30 dientes y corona de 90, con la corona fija y salida por el portasatélites. ¿Relación (x : 1)?", r:4, tol:0.01, e:"1 + 90/30 = 4 : 1." },
        { t:"vf", p:"Uniendo dos piezas del conjunto planetario, todo gira junto con relación 1:1.", c:true, e:"Es la marcha directa." },
        { t:"om", p:"¿Qué acciona los embragues internos de una automática?", o:["La presión del ATF", "El pedal del embrague", "El volante de dirección", "El freno de mano"], c:0, e:"El cuerpo de válvulas dirige la presión." }
      ]
    },
    {
      id: "10.3", t: "Control hidráulico y electrónico", min: 35,
      d: "Cuerpo de válvulas, solenoides, módulo TCM; aprendizaje adaptativo.",
      preg: "¿Quién decide cuándo cambia de marcha una automática?",
      obj: ["Describir el cuerpo de válvulas y los solenoides.", "Explicar cómo decide la TCM los cambios.", "Entender el aprendizaje adaptativo y el modo de emergencia."],
      txt: `## La bomba y el cuerpo de válvulas
Dentro de la automática hay una **bomba** de aceite, movida por el motor a través del convertidor, que genera la presión del sistema. Esa presión llega al **cuerpo de válvulas**: un bloque de aluminio lleno de **canales** y **válvulas** de carrete, como un laberinto, que dirige el aceite hacia el embrague o freno que corresponde a cada marcha.

En las automáticas antiguas, las válvulas se movían solo por la presión del aceite: una presión según la **velocidad** (gobernador) y otra según el **acelerador** (por un cable). Hoy casi todas son **electrónicas**.

## Los solenoides
Son válvulas eléctricas atornilladas al cuerpo de válvulas. La computadora las abre y cierra (a menudo con PWM) para:
- **Elegir la marcha** (solenoides de cambio).
- **Regular la presión** de cada embrague (para que los cambios sean suaves o firmes).
- **Controlar el embrague de bloqueo** del convertidor.

## La TCM: el cerebro de la transmisión
La **TCM** (módulo de control de la transmisión) puede ser un módulo aparte o estar dentro de la ECU (entonces se llama PCM). Para decidir cuándo cambiar usa:
- La **velocidad** del carro (sensor de salida).
- La velocidad de entrada (turbina) para saber si un embrague patina.
- La **posición del acelerador** y la carga del motor.
- La **temperatura del ATF**.
- El modo elegido (normal, deportivo, nieve, remolque).
- En muchos carros, la pendiente, el estilo de manejo y hasta el GPS.

Con eso consulta sus **mapas de cambio**: si aceleras suave, cambia pronto (a pocas rpm, para ahorrar); si pisas a fondo, retrasa los cambios y puede **bajar marchas** (*kick-down*) para darte potencia.

## El aprendizaje adaptativo
Con el desgaste, los embragues tardan un poco más en apretar. La TCM **mide** cuánto tarda cada cambio y ajusta la presión y el momento para mantenerlos suaves. Por eso, después de desconectar la batería o cambiar el aceite, la caja puede hacer cambios un poco raros unos días, hasta que vuelve a aprender. Algunos modelos necesitan un **reaprendizaje** con escáner.

## El modo de emergencia
Si la TCM detecta una falla grave (sensor, solenoide, sobrecalentamiento, patinaje), entra en **modo de emergencia**: suele dejar la caja en una sola marcha fija (a menudo **tercera** o cuarta) y enciende un testigo. Puedes llegar al taller despacio, pero no es para seguir el viaje.`,
      asi: `Fíjate en cómo cambia tu automática según cómo aceleres: con el pedal suave, cambia a unas 2000 rpm; con el pedal a fondo, sube hasta cerca de la zona roja. Si tiene modos (Sport, Eco, Nieve), prueba cada uno en un lugar seguro y nota la diferencia. Busca en el manual si tiene modo manual (+/−) o levas en el volante.`,
      ej: `**Cambios bruscos después del servicio.** Después de cambiar la batería, la automática de Javier hace los cambios de 1.ª a 2.ª con un pequeño golpe. A los tres días, los cambios vuelven a ser suaves. La TCM había perdido los valores aprendidos y los recuperó manejando. Si los golpes hubieran seguido, el taller habría hecho un reaprendizaje con escáner o revisado el nivel del ATF.`,
      prac: { s:"v", t:"Observa la lógica de cambios de tu automática", tiempo:"15 min", h:"Un carro automático, un acompañante que anote.", seg:"Solo en un camino tranquilo; quien maneja se concentra en manejar.", pasos:["Como pasajero, anota a qué rpm cambia la caja con aceleración suave.", "Anota a qué rpm cambia con aceleración fuerte (en un lugar seguro).", "Si tiene modos, compara normal y deportivo.", "Busca en el manual qué hacer si se enciende el testigo de la transmisión."], obs:"Ves que la TCM adapta los cambios al acelerador y al modo.", alt:"Describe con tus palabras qué datos usa la TCM para decidir." },
      mitos: ["«Una automática cambia siempre a las mismas rpm.» Depende del acelerador, la carga, la temperatura y el modo.", "«Si la automática hace un golpe, está rota.» Puede ser ATF bajo o un aprendizaje en curso; se revisa en ese orden.", "«Desconectar la batería arregla la transmisión.» Solo borra lo aprendido."],
      taller: `Si se enciende el testigo de la transmisión o la caja se queda en una sola marcha, lleva el carro despacio al taller. Pide que lean los códigos del **módulo de la transmisión** (no todos los escáneres básicos lo hacen).`,
      res: ["Una bomba genera presión y el cuerpo de válvulas la dirige a cada embrague.", "Los solenoides, controlados por la TCM, eligen la marcha y la presión.", "La TCM decide los cambios según velocidad, acelerador, temperatura y modo.", "El aprendizaje adaptativo compensa el desgaste.", "En modo de emergencia la caja queda en una marcha fija."],
      q: [
        { t:"om", p:"¿Qué es el cuerpo de válvulas?", o:["Un bloque con canales y válvulas que dirige el ATF a los embragues", "Una pieza del motor", "El tanque del aceite", "Un sensor de velocidad"], c:0, e:"Es el «laberinto» hidráulico de la caja." },
        { t:"om", p:"¿Qué hace la TCM si pisas el acelerador a fondo?", o:["Retrasa los cambios y puede bajar de marcha", "Cambia a la marcha más alta", "Apaga el motor", "No hace nada"], c:0, e:"Es el kick-down." },
        { t:"vf", p:"Después de desconectar la batería, una automática puede hacer cambios raros unos días mientras reaprende.", c:true, e:"Pierde los valores adaptativos." },
        { t:"om", p:"En modo de emergencia, una automática suele…", o:["Quedarse en una marcha fija", "Cambiar más rápido", "Dar más potencia", "Ir solo en reversa"], c:0, e:"Así puedes llegar al taller." },
        { t:"om", p:"¿Qué componentes eléctricos eligen la marcha en una automática moderna?", o:["Los solenoides", "Las bujías", "Los inyectores", "Los fusibles"], c:0, e:"La TCM los controla." }
      ]
    },
    {
      id: "10.4", e: true, t: "La CVT", min: 35,
      d: "Poleas variables y banda o cadena; ventajas, límites y cuidados.",
      preg: "Aceleras y el motor se queda a 3000 rpm mientras el carro gana velocidad, sin cambios. ¿Cómo es posible?",
      obj: ["Explicar cómo funciona una CVT de poleas.", "Comparar la CVT con una automática de marchas.", "Aplicar los cuidados que alargan su vida."],
      txt: `La **CVT** (transmisión continuamente variable) no tiene marchas fijas: puede tomar **cualquier relación** entre una mínima y una máxima, de forma continua.

## Cómo funciona
Tiene dos **poleas** de forma especial, cada una formada por **dos conos** enfrentados:
- **Polea primaria (de entrada):** recibe el giro del motor.
- **Polea secundaria (de salida):** lleva el giro a las ruedas.
- Una **banda de acero** (de eslabones empujados) o una **cadena** une las dos poleas.

Los conos de cada polea pueden **acercarse o separarse** con presión hidráulica:
- Si los conos se **acercan**, la banda sube y trabaja en un **diámetro mayor**.
- Si se **separan**, la banda baja y trabaja en un **diámetro menor**.

Cuando la polea de entrada es pequeña y la de salida grande, hay una **relación corta** (como una primera). A medida que el carro gana velocidad, la de entrada crece y la de salida se achica, hasta una **relación larga** (sobremarcha). Todo de forma suave y continua, como el cambio de una bicicleta pero sin saltos.

## Cómo arranca
Una CVT necesita algo para arrancar desde parado: casi todas usan un **convertidor de par** (con embrague de bloqueo) o un **embrague** multidisco. Algunas tienen además un **engrane de arranque** para primera.

## Ventajas
- El motor puede mantenerse **en su punto más eficiente**: menos consumo, sobre todo en ciudad.
- Aceleración **sin tirones**.
- Compacta y ligera.

## Inconvenientes
- La sensación de «**efecto banda elástica**»: el motor sube de rpm y se queda ahí mientras la velocidad sube, con un zumbido que a muchas personas no les gusta. Muchos fabricantes simulan «marchas» para que se sienta más natural.
- Soporta **menos par** que una automática de engranes: casi no se usa en pickups o motores muy potentes.
- Es **sensible al calor y al aceite**: usa un **líquido CVT** específico, distinto del ATF normal. El líquido equivocado puede destruirla.
- Reparaciones costosas si falla la banda o las poleas.

## Cuidados
1. Cambia el **líquido CVT** con la especificación exacta y en el intervalo del manual (a menudo cada 40 000–80 000 km, aunque algunos digan «de por vida»; en uso severo, antes).
2. Evita **remolcar** más de lo que permite el manual.
3. Evita patinar las ruedas o arrancar a fondo de forma repetida (calor).
4. Si hay un zumbido metálico nuevo, tirones o patinaje, revísala pronto.`,
      asi: `Si tu carro es CVT, en la ficha técnica verás «CVT», «transmisión continuamente variable» o un nombre comercial. Al acelerar a fondo, las rpm subirán y se quedarán casi fijas mientras el carro acelera. En el manual busca la especificación del líquido (suele decir «solo use líquido CVT de la marca X tipo Y»).`,
      ej: `**El líquido equivocado.** Mateo lleva su carro CVT a un taller rápido para «cambiar el aceite de la caja». Le ponen ATF normal porque «es lo mismo». A las pocas semanas, la caja patina y hace un zumbido. La banda de una CVT depende de un líquido con propiedades de fricción muy específicas: con ATF común, la banda resbala sobre las poleas y se dañan. La reparación costó varias veces lo que un cambio correcto.`,
      prac: { s:"v", t:"Averigua qué transmisión tienes y qué líquido usa", tiempo:"10 min", h:"Manual del propietario.", pasos:["Busca en el manual o la ficha técnica qué tipo de transmisión tiene tu carro.", "Si es CVT o automática, anota la especificación exacta del líquido.", "Anota el intervalo de cambio para uso normal y severo en [Mi garaje](#/garaje).", "Escribe dos hábitos que la cuidan."], obs:"Sabes qué líquido necesita tu transmisión y cuándo cambiarlo.", alt:"Busca la especificación del líquido de una CVT común en línea." },
      mitos: ["«El líquido CVT y el ATF son lo mismo.» Son distintos; el equivocado puede destruir la CVT.", "«La CVT patina siempre: ese zumbido es una falla.» El sonido constante es normal en una CVT; un zumbido metálico nuevo o tirones no.", "«Las CVT no sirven.» Funcionan muy bien en carros compactos y medianos si se cuidan."],
      taller: `Lleva la CVT al taller si patina, da tirones, hace un zumbido metálico que antes no hacía o se enciende el testigo de la transmisión. Asegúrate de que el taller use el líquido de la especificación exacta y siga el procedimiento de nivel del fabricante (a menudo requiere escáner y temperatura exacta).`,
      res: ["La CVT tiene dos poleas de conos y una banda o cadena.", "Al cambiar el diámetro de las poleas, la relación varía de forma continua.", "Mantiene el motor en su punto eficiente y no tiene tirones.", "Soporta menos par y es sensible al calor y al líquido.", "Usa un líquido CVT específico: nunca ATF común."],
      q: [
        { t:"om", p:"¿Cómo cambia la relación una CVT?", o:["Cambiando el diámetro de trabajo de sus poleas", "Moviendo engranes", "Con un embrague por marcha", "Con el freno de mano"], c:0, e:"Los conos se acercan o se separan." },
        { t:"om", p:"¿Qué líquido usa una CVT?", o:["Un líquido CVT específico", "ATF común", "Aceite de motor", "Líquido de frenos"], c:0, e:"La banda necesita una fricción muy concreta." },
        { t:"vf", p:"Es normal que en una CVT las rpm se queden casi fijas mientras el carro acelera.", c:true, e:"El motor se mantiene en su punto eficiente." },
        { t:"om", p:"¿Por qué casi no se usan CVT en pickups potentes?", o:["Soportan menos par", "No caben", "Son ilegales", "Gastan mucho más"], c:0, e:"La banda tiene un límite de par." },
        { t:"om", p:"¿Qué hábito daña una CVT?", o:["Remolcar más de lo permitido y arrancar a fondo repetidamente", "Manejar suave", "Cambiar el líquido a tiempo", "Revisar el nivel"], c:0, e:"El calor y el exceso de par la dañan." }
      ]
    },
    {
      id: "10.5", t: "Doble embrague y manual automatizada", min: 35,
      d: "DCT en seco y en aceite; comportamiento en tráfico.",
      preg: "Algunas cajas cambian de marcha en menos tiempo del que tardas en parpadear. ¿Cómo lo logran?",
      obj: ["Explicar cómo funciona una caja de doble embrague.", "Distinguirla de una manual automatizada.", "Manejarlas correctamente en el tráfico."],
      txt: `## La caja de doble embrague (DCT)
Una **DCT** es, en esencia, **dos cajas manuales en una**, cada una con su **propio embrague**, controladas por una computadora:
- Un eje y un embrague para las marchas **impares** (1, 3, 5, 7).
- Otro eje (hueco, alrededor del primero) y otro embrague para las marchas **pares** (2, 4, 6) y a menudo la reversa.

El truco: mientras vas en una marcha, la **siguiente ya está preseleccionada** en el otro eje. Por ejemplo, en 3.ª (embrague impar cerrado), la caja ya metió la 4.ª en el eje par (con su embrague abierto). Para cambiar, simplemente **abre un embrague y cierra el otro al mismo tiempo**: el cambio dura unas **centésimas de segundo** y no hay corte de fuerza.

### En seco o en aceite
- **Embragues en seco:** como los de una manual. Más eficientes y ligeros, para motores de par moderado. Más sensibles al calor en el tráfico.
- **Embragues en aceite (multidisco húmedos):** soportan más par y calor; un poco menos eficientes. Usan un aceite especial que hay que cambiar.

### Ventajas
- Cambios rapidísimos y suaves.
- Eficiencia parecida a una manual (sin convertidor).

### Inconvenientes
- En el **tráfico lento** y al estacionar, los embragues patinan mucho para arrancar suave: se calientan y se desgastan. Puede haber pequeños tirones al arrancar o al ir muy despacio.
- Las reparaciones (mecatrónica, embragues) son costosas.

### Cómo manejarla en el tráfico
- No la uses «como automática con convertidor» dejando que avance sola a vuelta de rueda durante mucho tiempo: es mejor **detenerte del todo** y luego avanzar decidido.
- En pendientes, **no la sostengas con el acelerador**: usa el freno (o el asistente de pendiente).
- Si avisa de **sobrecalentamiento** del embrague, detente un momento en P.

## La manual automatizada (AMT)
Es una **caja manual normal** con un solo embrague, a la que se le añaden **actuadores** (hidráulicos o eléctricos) que pisan el embrague y mueven las marchas por ti. Es barata, pero los cambios son **lentos** y con un notable **corte de fuerza** (el carro «cabecea» en cada cambio). Se usa en algunos carros económicos y camiones. Truco: soltar un poco el acelerador al momento del cambio lo hace más suave.

## Resumen de transmisiones automáticas
| | Convertidor | CVT | DCT | AMT |
|---|---|---|---|---|
| Suavidad en tráfico | **Excelente** | Muy buena | Regular | Regular |
| Rapidez de cambio | Buena | — (sin cambios) | **Excelente** | Lenta |
| Eficiencia | Buena | **Muy buena** | **Muy buena** | **Muy buena** |
| Soporta par alto | **Sí** | Limitado | Sí (en aceite) | Sí |
| Costo de reparación | Alto | Alto | Alto | Moderado |`,
      asi: `En la ficha técnica, una DCT aparece como «doble embrague», «DCT», «DSG» u otros nombres comerciales; una manual automatizada como «AMT» o «manual robotizada». Si tu carro tiene DCT, notarás cambios muy rápidos al acelerar y, a veces, un leve titubeo al arrancar.`,
      ej: `**Tráfico de vuelta de rueda.** Leticia maneja una DCT en seco en un tráfico pesado de 40 minutos, dejando que el carro avance solo a 3–5 km/h todo el tiempo. Aparece un aviso de «embrague sobrecalentado». Los embragues estaban patinando sin parar para mover el carro tan despacio. Desde entonces, en el tráfico se detiene por completo y avanza solo cuando hay espacio: el aviso no ha vuelto.`,
      prac: { s:"v", t:"Compara tipos de transmisión", tiempo:"15 min", h:"La tabla de la lección, fichas técnicas.", pasos:["Busca qué transmisión tienen tres carros distintos (el tuyo, el de un familiar y uno que te guste).", "Clasifícalos en convertidor, CVT, DCT o AMT.", "Para cada uno, escribe un consejo de uso en el tráfico.", "Si alguno es DCT, busca en su manual qué hacer ante un aviso de sobrecalentamiento."], obs:"Sabes reconocer cada tipo y cómo manejarlo.", alt:"Usa la tabla de la lección con modelos comunes de tu país." },
      mitos: ["«Una DCT es igual a una automática normal.» No tiene convertidor: en el tráfico lento sus embragues sufren.", "«La AMT es una automática de lujo.» Es una manual con actuadores: barata y con cambios lentos.", "«Sostener la DCT en pendiente con el acelerador no daña.» Hace patinar el embrague y lo calienta."],
      taller: `Si una DCT da tirones fuertes al arrancar, hace ruidos o muestra avisos de falla, llévala a un taller especializado: la **mecatrónica** (el módulo con las válvulas y la electrónica) es una falla conocida en algunos modelos. Cambia el aceite de las DCT húmedas según el manual.`,
      res: ["La DCT son dos cajas manuales con un embrague cada una.", "La siguiente marcha está preseleccionada: el cambio dura centésimas de segundo.", "En el tráfico lento sus embragues patinan y se calientan.", "La AMT es una manual con actuadores: barata y con cambios lentos.", "Cada tipo de automática tiene ventajas e inconvenientes."],
      q: [
        { t:"om", p:"¿Por qué una DCT cambia tan rápido?", o:["Porque la siguiente marcha ya está preseleccionada en el otro eje", "Porque no tiene marchas", "Porque usa un convertidor grande", "Porque la cambia el conductor"], c:0, e:"Solo abre un embrague y cierra el otro." },
        { t:"om", p:"¿Qué es una manual automatizada (AMT)?", o:["Una caja manual con actuadores que pisan el embrague y cambian las marchas", "Una CVT", "Una automática con convertidor", "Una caja de doble embrague"], c:0, e:"Es barata pero lenta." },
        { t:"vf", p:"En una DCT conviene sostener el carro en pendiente con el acelerador.", c:false, e:"Hace patinar el embrague; usa el freno." },
        { t:"om", p:"¿En qué situación sufre más una DCT en seco?", o:["En el tráfico lento a vuelta de rueda", "En carretera", "Estacionada en P", "Bajando una pendiente suave"], c:0, e:"Los embragues patinan sin parar." },
        { t:"om", p:"¿Qué ventaja tiene una DCT sobre una automática con convertidor?", o:["Mayor rapidez de cambio y eficiencia", "Mayor suavidad en el tráfico", "Reparaciones más baratas", "No necesita aceite"], c:0, e:"No tiene el deslizamiento del convertidor." }
      ]
    },
    {
      id: "10.6", e: true, t: "Usar bien una automática", min: 30,
      d: "P, R, N, D y modo manual; no poner P en movimiento; uso en bajadas y remolque.",
      preg: "¿Es malo poner P antes de que el carro se detenga del todo? ¿Y dejar el carro en D en los semáforos?",
      obj: ["Usar correctamente cada posición de la palanca.", "Aprovechar el modo manual o las marchas bajas en bajadas.", "Evitar los hábitos que dañan una automática."],
      txt: `## Las posiciones
| Posición | Qué hace | Cuándo usarla |
|---|---|---|
| **P (estacionar)** | Un **trinquete** (pasador) bloquea la salida de la caja | Solo con el carro **detenido por completo**, para estacionar |
| **R (reversa)** | Marcha atrás | Con el carro detenido |
| **N (neutral)** | Motor desconectado de las ruedas, sin bloqueo | Para empujar o remolcar distancias cortas (según el manual), en un lavado automático |
| **D (avance)** | Cambios automáticos | Manejo normal |
| **L, 1, 2, 3 o S** | Limita las marchas altas o modo deportivo | Bajadas, remolque, nieve, lodo |
| **B** (en híbridos y eléctricos) | Más frenado regenerativo | Bajadas |
| **M o +/−** | Modo manual | Cuando quieres elegir la marcha |

## Reglas de oro
1. **Detente por completo** antes de cambiar entre D, R y P. Meter R o P con el carro moviéndose fuerza el trinquete o los embragues (muchas cajas modernas lo impiden, pero no todas).
2. **Freno pisado** al mover la palanca desde P (casi todos los carros lo exigen).
3. Para **estacionar en pendiente**: detente, pon el **freno de mano** primero, suelta el freno de pie para que el peso descanse en el freno de mano, y **después** pon P. Así el trinquete no queda cargado con todo el peso del carro (y no cuesta sacarlo de P).
4. **No aceleres en N o P y luego metas D** («sacar en neutral»): el golpe daña los embragues y las flechas.
5. **No uses los dos pies** (uno en el freno y otro en el acelerador): frenas y aceleras a la vez, desgastas frenos y calientas la transmisión. En una automática se maneja con el **pie derecho**.
6. En los **semáforos** puedes quedarte en D con el freno pisado; en esperas muy largas, N o P con el freno de mano no hacen daño.

## Bajadas largas
En una bajada larga en D, el carro se embala y tienes que frenar mucho: los frenos se calientan. Usa **una marcha más baja** (L, 2, 3, el modo manual o B en un híbrido) para aprovechar el **freno de motor** (lección [11.7](#/leccion/11.7)). La caja no te dejará bajar a una marcha que lleve el motor a la zona roja.

## Remolcar
- Revisa en el manual la **capacidad de remolque** y si se recomienda un **enfriador de transmisión** adicional.
- Usa el modo de remolque (*Tow/Haul*) si lo tiene o evita la marcha más alta (sobremarcha) en subidas: la caja cambia de marcha sin parar y se calienta.

## Remolcar el propio carro
Muchas automáticas **no deben remolcarse con las ruedas motrices en el piso** (la bomba de aceite no funciona con el motor apagado y la caja se queda sin lubricación). Lo correcto suele ser una **grúa de plataforma** o levantar las ruedas motrices. Mira el manual.`,
      asi: `Revisa en tu carro las posiciones de la palanca o los botones del selector y busca en el manual: si tiene modo manual o levas, si tiene modo de remolque o de nieve, la capacidad de remolque y cómo debe remolcarse el carro en caso de avería.`,
      ej: `**Estacionar en una calle empinada.** Daniel estaciona en una cuesta pronunciada, pone P y luego el freno de mano. Al volver, la palanca **cuesta mucho** salir de P y hace un «clonc» fuerte: todo el peso del carro estaba sobre el pequeño trinquete. La forma correcta: detenerse, poner **primero el freno de mano**, soltar el pedal del freno para que el carro se asiente en él y después poner P. Al salir, pisa el freno, quita P y luego suelta el freno de mano.`,
      prac: { s:"v", t:"Estaciona en pendiente correctamente", tiempo:"10 min", h:"Un carro automático, una pendiente suave y segura.", seg:"Sin peatones alrededor. Gira las ruedas hacia la banqueta según la pendiente.", pasos:["Detente en la pendiente con el freno pisado.", "Pon el freno de mano firme.", "Suelta el freno de pie un momento para que el carro descanse en el freno de mano.", "Pon P y apaga el motor.", "Al salir: pisa el freno, arranca, quita P y luego suelta el freno de mano."], obs:"La palanca sale de P sin esfuerzo ni golpes.", alt:"Escribe los pasos en una tarjeta y repásalos." },
      mitos: ["«Hay que poner N en cada semáforo para cuidar la caja.» No hace falta; en D con el freno pisado está bien.", "«Una automática se puede empujar para arrancar.» Casi ninguna: sin el motor girando no hay presión de aceite.", "«Manejar con dos pies es más seguro.» Puedes pisar ambos a la vez y desgastar frenos y transmisión."],
      taller: `Si la palanca no sale de P (con el freno pisado), revisa primero el **interruptor de las luces de freno** y su fusible: muchos carros no dejan quitar P si no detectan el pedal. Si la caja golpea al meter D o R, revisa el nivel del ATF y los soportes del motor y la caja.`,
      res: ["P y R solo con el carro detenido por completo.", "En pendiente, primero el freno de mano y luego P.", "No aceleres en N para luego meter D.", "Usa marchas bajas en bajadas largas y el modo de remolque si remolcas.", "Muchas automáticas no deben remolcarse con las ruedas motrices en el piso."],
      q: [
        { t:"om", p:"¿Cuándo se debe poner P?", o:["Solo con el carro detenido por completo", "A 10 km/h para frenar", "En bajadas", "Al rebasar"], c:0, e:"El trinquete no está hecho para frenar el carro." },
        { t:"ord", p:"Ordena cómo estacionar una automática en pendiente:", o:["Detenerse con el freno pisado", "Poner el freno de mano", "Soltar el freno de pie para que el carro descanse en el freno de mano", "Poner P y apagar el motor"], e:"Así el trinquete no carga el peso del carro." },
        { t:"vf", p:"En una bajada larga conviene usar una marcha baja para aprovechar el freno de motor.", c:true, e:"Evita sobrecalentar los frenos.", critica:true },
        { t:"om", p:"¿Por qué no conviene acelerar en N y meter D de golpe?", o:["Porque el golpe daña embragues y flechas", "Porque se apaga el radio", "Porque ahorra gasolina", "Porque es lo recomendado"], c:0, e:"Es un esfuerzo brusco innecesario." },
        { t:"om", p:"La palanca no sale de P aunque pisas el freno. ¿Qué revisas primero?", o:["El interruptor de las luces de freno y su fusible", "La presión de las llantas", "El aceite del motor", "El filtro de aire"], c:0, e:"Muchos carros exigen detectar el pedal del freno." }
      ]
    },
    {
      id: "10.7", e: true, t: "El diferencial", min: 40,
      d: "Por qué las ruedas giran distinto en curva; diferencial abierto, autoblocante (LSD) y bloqueable.",
      preg: "En una curva, la rueda de afuera recorre más distancia que la de adentro en el mismo tiempo. Si estuvieran unidas por un eje rígido, ¿qué pasaría?",
      obj: ["Explicar por qué un carro necesita diferencial.", "Describir cómo funciona un diferencial abierto.", "Distinguir diferenciales abiertos, autoblocantes y bloqueables."],
      txt: `## El problema
En una curva, la rueda **exterior** describe un círculo más grande que la **interior**: tiene que girar **más rápido**. Si las dos ruedas motrices estuvieran unidas por un eje rígido, una de ellas tendría que **patinar** en cada curva: desgaste de llantas, esfuerzo enorme en el eje y un carro que no quiere girar. Pruébalo en la simulación [S11](#/simulacion/S11).

## La solución: el diferencial
El **diferencial** está entre las dos ruedas motrices (en el eje trasero, en una caja redonda, «la calabaza», o integrado en la caja en tracción delantera). Hace dos cosas:
1. **Reducción final:** un **piñón** (que viene de la caja o de la flecha cardán) mueve una **corona** grande, con una relación de unos 3 a 4,5 : 1, y cambia la dirección del giro 90° en tracción trasera.
2. **Reparto:** la corona lleva una **caja de satélites** con unos pequeños engranes cónicos (**satélites**) que engranan con los **planetarios**, uno unido a cada semieje.
   - En **recta**, los satélites no giran sobre sí mismos: todo gira como un bloque y las dos ruedas van igual.
   - En **curva**, la rueda interior frena un poco, los satélites giran sobre su eje y dejan que la exterior gire más rápido. La suma de velocidades de las dos ruedas es siempre el doble de la velocidad de la corona.

## El inconveniente del diferencial abierto
El diferencial abierto reparte el **par por igual** a las dos ruedas, y ese par lo limita la rueda **con menos agarre**. Si una rueda está en **hielo, lodo o en el aire**, gira loca al doble de velocidad y la otra, la que tiene agarre, se queda quieta: el carro no avanza.

## Soluciones
- **Autoblocante (LSD, deslizamiento limitado):** con embragues, engranes especiales (tipo Torsen) o un acoplamiento viscoso, limita la diferencia de giro y manda más par a la rueda con agarre. Común en deportivos y algunas pickups.
- **Bloqueable (*locker*):** un mecanismo (manual, neumático o eléctrico) que **une** las dos ruedas como un eje rígido. Ideal en terreno muy difícil (off-road), pero **solo** a baja velocidad y en terreno suelto: en asfalto hace que el carro empuje de frente y fuerza el eje.
- **Control de tracción electrónico:** usa los **frenos** para frenar la rueda que patina, lo que obliga al diferencial abierto a mandar par a la otra. La mayoría de los carros modernos lo tienen.

## El aceite del diferencial
Los diferenciales de tracción trasera tienen su **propio aceite** (a menudo 75W-90 o 80W-90, y algunos autoblocantes necesitan un **aditivo** especial). Su nivel se revisa por el tapón de llenado; tras sumergir el diferencial en agua (cruzar un río), conviene revisar que no tenga agua.`,
      asi: `En una pickup o carro de tracción trasera, el diferencial es la caja redonda en el centro del eje trasero, con la flecha cardán llegando de frente. Tiene un tapón de llenado y, a veces, una tapa atornillada atrás. En tracción delantera está dentro de la caja de cambios, entre las dos flechas.`,
      ej: `**Atascado con una rueda en el lodo.** Una pickup 4x2 con diferencial abierto mete la rueda trasera derecha en el lodo. Al acelerar, esa rueda gira a toda velocidad y la izquierda, en piso firme, ni se mueve. Soluciones: 1) poner algo de agarre bajo la rueda que patina (tablas, piedras, ramas); 2) **frenar un poco con el freno de mano** mientras aceleras suave (si actúa en las ruedas traseras): así el diferencial manda algo de par a la rueda con agarre; 3) si la pickup tiene control de tracción, dejarlo actuar con aceleración suave. Con un diferencial bloqueable, simplemente se bloquea y sale.`,
      prac: { s:"v", t:"Experimenta con el diferencial en la simulación", tiempo:"15 min", h:"La simulación S11.", pasos:["En [S11](#/simulacion/S11), gira el volante y anota las rpm de cada rueda.", "Activa «una rueda en hielo» con el diferencial abierto y lee lo que pasa.", "Cambia a «bloqueado» con y sin hielo.", "Escribe cuándo conviene bloquear y cuándo no."], obs:"Entiendes por qué el diferencial abierto falla en hielo y por qué no se bloquea en asfalto.", sim:"S11" },
      mitos: ["«El diferencial manda la fuerza a la rueda con más agarre.» El abierto hace lo contrario: la limita la rueda con menos agarre.", "«Bloquear el diferencial en carretera da más seguridad.» En asfalto el carro empuja de frente en las curvas y fuerza el eje.", "«El diferencial no necesita aceite.» Tiene su propio aceite que se revisa y se cambia."],
      taller: `Un **zumbido o aullido** que crece con la velocidad (y cambia al acelerar o soltar el acelerador) puede ser el piñón y la corona o los baleros del diferencial. Un **clac** al acelerar o soltar puede ser juego excesivo. Revisa también fugas de aceite por el retén del piñón o por los semiejes.`,
      res: ["En una curva, la rueda exterior debe girar más rápido que la interior.", "El diferencial da la reducción final y reparte el giro con satélites y planetarios.", "El diferencial abierto limita el par a lo que aguanta la rueda con menos agarre.", "Autoblocantes, bloqueables y el control de tracción resuelven ese problema.", "El diferencial tiene su propio aceite."],
      q: [
        { t:"om", p:"¿Por qué un carro necesita diferencial?", o:["Porque en curva las ruedas deben girar a velocidades distintas", "Para enfriar el motor", "Para frenar", "Para cambiar de marcha"], c:0, e:"La exterior recorre más distancia." },
        { t:"om", p:"Con diferencial abierto y una rueda en el hielo…", o:["Esa rueda gira loca y la otra casi no empuja", "Las dos empujan igual", "El carro sale sin problema", "Se bloquea solo"], c:0, e:"El par lo limita la rueda con menos agarre." },
        { t:"vf", p:"Un diferencial bloqueado debe usarse solo a baja velocidad en terreno suelto.", c:true, e:"En asfalto fuerza el eje y empeora el manejo." },
        { t:"om", p:"¿Cómo ayuda el control de tracción con un diferencial abierto?", o:["Frena la rueda que patina para que el par vaya a la otra", "Bloquea el diferencial con un pasador", "Infla las llantas", "Apaga el motor"], c:0, e:"Usa los frenos del ABS." },
        { t:"om", p:"Un zumbido que crece con la velocidad y cambia al acelerar o soltar puede indicar…", o:["Desgaste del piñón y la corona del diferencial", "Una bujía", "Un faro", "Un filtro de aire"], c:0, e:"También pueden ser sus baleros." }
      ]
    },
    {
      id: "10.8", t: "Flechas, homocinéticas y cardán", min: 35,
      d: "Juntas homocinéticas (CV) y sus cubrepolvos; crucetas; el clic al dar vuelta.",
      preg: "Al dar vuelta en un estacionamiento oyes un «clic-clic-clic» que viene de una rueda delantera. ¿Qué pieza es?",
      obj: ["Describir cómo llega el giro del diferencial a las ruedas.", "Explicar la función de las juntas homocinéticas y las crucetas.", "Inspeccionar los cubrepolvos."],
      txt: `El giro tiene que viajar desde la caja o el diferencial hasta las ruedas, que **suben y bajan** con la suspensión y, adelante, también **giran** con la dirección. Para eso hacen falta ejes con **juntas** que se doblen sin dejar de transmitir el giro.

## Flecha cardán (tracción trasera y 4x4)
Un tubo de acero que va de la caja (o de la caja de transferencia) al diferencial trasero. Tiene:
- **Crucetas** (juntas universales): una cruz con cuatro rodamientos de agujas que permite que la flecha cambie de ángulo. Necesitan, en algunos modelos, **engrase** periódico.
- Un **yugo deslizante** con estrías que permite que la flecha se alargue y acorte cuando el eje trasero sube y baja.
- En flechas largas, un **soporte central** (chumacera) con un rodamiento.

Fallas: crucetas gastadas dan un **«clonc»** al meter marcha o al acelerar y soltar, y **vibraciones** a cierta velocidad. Una flecha desbalanceada también vibra.

## Flechas de tracción delantera (semiejes)
Cada rueda delantera recibe una **flecha** con dos juntas:
- **Junta homocinética exterior** (junto a la rueda): de **bolas**, permite ángulos grandes (cuando giras la dirección) transmitiendo el giro a **velocidad constante** («homocinética» = misma velocidad). Una cruceta normal no puede hacerlo a ángulos grandes sin vibrar.
- **Junta interior** (junto a la caja): tipo trípode, permite que la flecha se alargue y acorte con la suspensión.

## Los cubrepolvos: la clave
Cada junta homocinética está llena de **grasa** especial y cubierta por un **cubrepolvo** (bota) de goma en forma de acordeón. Si el cubrepolvo **se rompe**:
1. La grasa sale disparada (verás grasa negra salpicada en el interior de la rueda y la suspensión).
2. Entran agua, arena y polvo.
3. En pocos miles de kilómetros la junta se **desgasta** y empieza el **clic-clic-clic** al acelerar en curvas cerradas.

Cambiar solo un cubrepolvo roto (y re-engrasar la junta) es **barato**; cambiar la flecha completa porque la junta ya se dañó cuesta mucho más. Por eso conviene **revisarlos en cada servicio**.

## Síntomas
| Síntoma | Pieza |
|---|---|
| **Clic-clic** al acelerar dando vuelta cerrada | Junta homocinética exterior gastada |
| **Vibración** al acelerar en recta | Junta interior gastada |
| **Clonc** al meter marcha o al acelerar y soltar | Cruceta, junta interior o juego en el diferencial |
| Grasa salpicada dentro de la rueda | Cubrepolvo roto |
| Vibración a cierta velocidad en tracción trasera | Cardán desbalanceado o crucetas |`,
      asi: `Con el carro estacionado y el volante girado a tope hacia un lado, mira detrás de la rueda delantera (sin meterte debajo): verás el **cubrepolvo de la homocinética exterior**, un fuelle de goma negra con pliegues. Revisa que no tenga grietas ni grasa alrededor. En tracción trasera, agachado a un lado, verás la flecha cardán y sus crucetas.`,
      ej: `**Un cubrepolvo a tiempo.** En el servicio de 60 000 km, el mecánico de Rosa ve un cubrepolvo exterior con una grieta y algo de grasa salpicada. Todavía no hay ruido. Cambia el cubrepolvo y re-engrasa la junta: cuesta unas pocas horas de mano de obra y una pieza barata. Su vecino ignoró el mismo problema: a los 8 000 km empezó el clic-clic al dar vuelta y tuvo que cambiar la flecha completa, cuatro veces más cara.`,
      prac: { s:"a", t:"Inspecciona los cubrepolvos de las homocinéticas", tiempo:"20 min", h:"Lámpara, guantes, rampas o gato y torres.", seg:"Si necesitas levantar el carro, usa rampas o torres en piso firme, con freno de mano y calzas; nunca te metas bajo un carro sostenido solo por el gato.", pasos:["Con el carro en el piso, gira el volante a tope hacia la derecha y revisa con la lámpara el cubrepolvo exterior de la rueda izquierda; luego al revés.", "Busca grietas entre los pliegues, abrazaderas sueltas y grasa salpicada en la rueda o la suspensión.", "Para ver los cubrepolvos interiores, sube el carro en rampas o sobre torres y revisa desde abajo con el motor apagado.", "Anota lo que encuentres."], obs:"Los cubrepolvos están enteros, sin grasa alrededor.", alt:"Busca fotos de un cubrepolvo sano y uno roto y compáralos." },
      mitos: ["«El clic al dar vuelta es normal en carros viejos.» Es una junta homocinética gastada; con el tiempo puede romperse.", "«Si el cubrepolvo está roto pero no suena, no importa.» Es justo el momento de cambiarlo barato.", "«Las crucetas no necesitan mantenimiento.» Algunas tienen grasera y se engrasan periódicamente."],
      taller: `Si escuchas el clic-clic o sientes un clonc, revísalo pronto: una junta muy gastada puede romperse y dejarte sin tracción. Cambiar flechas, juntas y crucetas es trabajo de taller.`,
      res: ["La flecha cardán lleva el giro al diferencial trasero con crucetas.", "Las flechas delanteras usan juntas homocinéticas para girar y subir sin vibrar.", "Los cubrepolvos protegen la grasa de las juntas.", "Un cubrepolvo roto se cambia barato; una junta dañada, no.", "Clic-clic al girar = homocinética exterior gastada."],
      q: [
        { t:"om", p:"Un clic-clic al acelerar dando vuelta cerrada indica…", o:["Junta homocinética exterior gastada", "Frenos gastados", "Batería baja", "Filtro de aire sucio"], c:0, e:"Es el síntoma más típico." },
        { t:"om", p:"¿Qué protege el cubrepolvo?", o:["La grasa de la junta homocinética contra agua y polvo", "El motor", "El radiador", "La batería"], c:0, e:"Si se rompe, la junta se desgasta rápido." },
        { t:"vf", p:"Cambiar un cubrepolvo roto a tiempo es mucho más barato que cambiar la flecha completa.", c:true, e:"Por eso conviene revisarlos en cada servicio." },
        { t:"om", p:"¿Qué pieza permite que la flecha cardán cambie de ángulo?", o:["La cruceta", "El termostato", "La bujía", "El filtro"], c:0, e:"Es una junta universal." },
        { t:"om", p:"Ves grasa negra salpicada dentro de la rueda delantera. ¿Qué sospechas?", o:["Cubrepolvo roto", "Llanta ponchada", "Fuga de gasolina", "Aceite de motor viejo"], c:0, e:"La grasa sale por la rotura al girar." }
      ]
    },
    {
      id: "10.9", e: true, t: "Tracción delantera, trasera, 4x4 y AWD", min: 45,
      d: "Caja de transferencia, 4H/4L, hubs, diferencial central; cuándo usar cada modo.",
      preg: "¿Por qué no conviene manejar una 4x4 en «4H» sobre asfalto seco, pero un AWD sí puede ir siempre así?",
      obj: ["Comparar los tipos de tracción.", "Explicar la caja de transferencia y sus modos.", "Usar correctamente cada modo según el terreno."],
      txt: `## Tracción delantera (FWD)
El motor mueve las **ruedas delanteras**. Es lo más común en carros compactos y medianos.
- **Ventajas:** compacta y barata; más espacio interior (no hay túnel de la flecha cardán); buen agarre en lluvia y nieve porque el peso del motor está sobre las ruedas que traccionan; tiende a ser estable.
- **Inconvenientes:** las ruedas delanteras hacen dos trabajos (empujar y dirigir); al acelerar fuerte en curva el carro tiende a irse de frente (**subviraje**).

## Tracción trasera (RWD)
El motor (adelante, longitudinal) mueve las **ruedas traseras** con una flecha cardán.
- **Ventajas:** mejor reparto de peso, la dirección no recibe tirones, muy buena tracción al acelerar fuerte (el peso se va atrás), soporta mucho par: pickups, camiones, deportivos y carros de lujo.
- **Inconvenientes:** en lluvia o nieve, una pickup **vacía** tiene poco peso atrás y patina; puede irse de cola (**sobreviraje**) si aceleras mucho en curva.

## 4x4 conectable (parcial, *part-time*)
Típico de pickups y SUV todoterreno. Normalmente es tracción **trasera**, y una **caja de transferencia** permite **conectar** también el eje delantero:
- **2H:** solo trasera. **Para asfalto y uso normal.**
- **4H (4x4 alta):** las dos flechas (delantera y trasera) quedan **unidas rígidamente**. Para terracería, lodo, nieve o arena, **a velocidad normal**.
- **4L (4x4 baja, reductora):** como 4H, pero con una **reducción** extra de unas 2,5 a 4 veces: mucho par y poca velocidad. Para subidas y bajadas muy empinadas, piedras, sacar un carro atascado, remolcar en terreno difícil. Se mete con el carro **detenido** (o casi) y en neutral, según el manual.
- **Hubs (mazas) delanteros:** en algunas 4x4 hay que «cerrarlos» a mano o se cierran solos, para conectar las ruedas delanteras al eje.

¿Por qué **no** usar 4H en asfalto seco? Las flechas delantera y trasera quedan unidas, pero en las curvas las ruedas de adelante recorren **más distancia** que las de atrás (como en el diferencial). Sin un diferencial central, una de las dos tiene que patinar: en tierra o nieve las llantas patinan un poco sin problema, pero en asfalto seco se genera una **tensión enorme** en la transmisión (*wind-up*): dirección dura, saltos, desgaste de llantas y posibles roturas.

## AWD y 4x4 permanente
Tienen un **diferencial central** (o un acoplamiento controlado) que permite que el eje delantero y el trasero giren a velocidades distintas. Por eso **pueden ir siempre** en las cuatro ruedas, también en asfalto. Muchos AWD de crossovers son de tracción delantera y conectan el eje trasero automáticamente cuando detectan patinaje. Algunos 4x4 permanentes permiten **bloquear el diferencial central** para el terreno difícil (y entonces se aplican las mismas reglas que a 4H).

## Cuándo usar cada modo
| Situación | Modo |
|---|---|
| Asfalto seco o mojado | 2H (o AWD) |
| Terracería suelta, nieve, lodo ligero | 4H |
| Lodo profundo, piedras, pendientes muy fuertes, rescate | 4L (y bloqueos si los tiene) |
| Arena | 4H con llantas algo desinfladas (lección [22.11](#/leccion/22.11)) |

> Recuerda: la 4x4 ayuda a **avanzar**, no a **frenar** ni a **girar**. En hielo, una 4x4 frena igual que cualquier carro.`,
      asi: `Busca en tu carro: una segunda palanca pequeña junto a la de cambios o un selector giratorio con «2H, 4H, 4L» (4x4 conectable); un botón de «4WD Lock» o «bloqueo central» (AWD con bloqueo); o nada (tracción delantera o trasera, o AWD automático). En el manual verás también si hay que cerrar los hubs y a qué velocidad máxima se puede usar 4H.`,
      ej: `**El error de dejar 4H.** Ricardo usó 4H para salir de un camino de tierra y olvidó volver a 2H al llegar a la carretera. En la primera rotonda, la pickup «salta» y la dirección se pone dura; las llantas rechinan. Es el *wind-up*: las flechas delantera y trasera no pueden girar a velocidades distintas. Vuelve a 2H (a veces hay que avanzar unos metros en línea recta o en reversa para que se libere la tensión) y todo vuelve a la normalidad.`,
      prac: { s:"v", t:"Identifica la tracción de tu carro y sus modos", tiempo:"15 min", h:"Manual del propietario.", pasos:["Identifica si tu carro es FWD, RWD, 4x4 conectable o AWD (ficha técnica o mirando si hay flecha cardán hacia atrás).", "Si es 4x4, busca en el manual cómo se cambia de 2H a 4H y a 4L, y a qué velocidad.", "Averigua si tiene hubs manuales o automáticos.", "Escribe en una tarjeta qué modo usar en asfalto, terracería, lodo y pendientes."], obs:"Sabes qué tracción tienes y cómo usar cada modo.", alt:"Busca el manual en línea de una pickup 4x4 común." },
      mitos: ["«La 4x4 frena mejor.» Ayuda a avanzar; frenar depende de los frenos y las llantas.", "«Se puede dejar 4H siempre por seguridad.» En una 4x4 conectable, en asfalto seco tensiona la transmisión.", "«AWD y 4x4 son lo mismo.» El AWD tiene diferencial central y puede ir siempre en las cuatro ruedas; muchas 4x4 no."],
      taller: `Si la 4x4 no entra o no sale de 4H o 4L, el testigo de 4x4 parpadea o hay ruidos en la caja de transferencia, llévala a revisar. La caja de transferencia y los diferenciales delantero y trasero tienen su propio aceite, que se revisa en los servicios.`,
      res: ["FWD: barata y estable; RWD: buena para carga y potencia.", "La 4x4 conectable une rígidamente los ejes en 4H y 4L.", "4L es una reductora para terreno muy difícil, se mete detenido.", "No se usa 4H en asfalto seco: tensiona la transmisión.", "El AWD tiene diferencial central y puede ir siempre en las cuatro ruedas."],
      q: [
        { t:"om", p:"¿Qué modo de una 4x4 conectable se usa en asfalto seco?", o:["2H", "4H", "4L", "4L con bloqueos"], c:0, e:"En asfalto seco la 4H tensiona la transmisión." },
        { t:"om", p:"¿Para qué sirve la 4L?", o:["Para mucho par y poca velocidad en terreno muy difícil", "Para ir más rápido en carretera", "Para ahorrar gasolina", "Para estacionar"], c:0, e:"Es una reducción extra." },
        { t:"vf", p:"Un AWD con diferencial central puede usar las cuatro ruedas en asfalto.", c:true, e:"El diferencial central permite velocidades distintas entre ejes." },
        { t:"om", p:"¿Qué ventaja tiene la tracción delantera en lluvia?", o:["El peso del motor está sobre las ruedas que traccionan", "Las ruedas delanteras no giran", "No necesita llantas", "Frena con el motor"], c:0, e:"Mejora el agarre." },
        { t:"om", p:"¿Qué es el «wind-up» en una 4x4?", o:["La tensión en la transmisión al usar 4H en asfalto seco", "Un tipo de llanta", "Un sistema de freno", "La reductora"], c:0, e:"Dirección dura, saltos y riesgo de roturas." }
      ]
    },
    {
      id: "10.10", t: "Fallas de la automática y aceite ATF", min: 35,
      d: "Patina, golpea, tarda en entrar; revisar y cambiar el ATF; cuándo es la computadora y cuándo la mecánica.",
      preg: "La automática tarda dos segundos en «agarrar» al meter D en las mañanas frías. ¿Es grave?",
      obj: ["Relacionar síntomas con fallas de la automática.", "Revisar el ATF cuando el carro lo permite.", "Saber qué revisar antes de pensar en una reparación mayor."],
      txt: `## El ATF: la sangre de la automática
El **ATF** (líquido de transmisión automática) hace muchas cosas a la vez: transmite la fuerza en el convertidor, acciona los embragues por presión, lubrica, enfría y protege. Se degrada con el **calor**: un ATF oscuro y con **olor a quemado** ha perdido sus propiedades.

Cada fabricante especifica un **tipo de ATF** concreto (por ejemplo, Dexron VI, Mercon LV, ATF+4, o uno propio). Usar el equivocado puede causar cambios bruscos, patinaje y daños.

## Revisar el nivel (si tu carro lo permite)
Muchas automáticas modernas **no tienen bayoneta** (son «selladas» y el nivel se revisa en el taller por un tapón, con el motor encendido y a una temperatura exacta). Si la tuya tiene bayoneta:
1. Motor **encendido** y a **temperatura de trabajo**, en **piso plano**.
2. Freno pisado, pasa la palanca por todas las posiciones y vuelve a **P** (o N, según el manual).
3. Saca la bayoneta (suele tener un mango rojo o naranja), límpiala, métela y sácala.
4. Lee el nivel en la zona **«HOT»** (caliente).
5. Observa el color: **rojo o rosado y transparente** está bien; **café oscuro y con olor a quemado**, no.

## Fallas comunes
| Síntoma | Posibles causas |
|---|---|
| **Tarda en agarrar** al meter D o R (sobre todo en frío) | ATF bajo, filtro de la caja tapado, embragues o sellos endurecidos |
| **Patina:** suben las rpm sin que el carro acelere al cambiar | ATF bajo o quemado, embragues gastados, presión baja |
| **Golpes** al cambiar | ATF viejo, solenoide de presión, aprendizaje adaptativo, soportes rotos |
| **No cambia** o se queda en una marcha | Modo de emergencia (sensor, solenoide, temperatura), códigos de la TCM |
| **Sobrecalentamiento** (testigo) | Remolque, ATF bajo, enfriador tapado |
| **Vibración** en carretera a velocidad estable | Embrague de bloqueo del convertidor |
| **Goteo rojizo** bajo el carro | Fuga de ATF (retenes, cárter, líneas del enfriador) |

## Primero lo sencillo
Antes de pensar en «reparar la caja», revisa en orden:
1. **Nivel y estado del ATF.**
2. **Códigos** del módulo de la transmisión (escáner que lea la TCM).
3. **Conectores**, voltaje de la batería y tierras.
4. **Soportes** del motor y de la caja (si hay golpes).
5. Software: algunas fallas se corrigen con una **actualización** del fabricante o un reaprendizaje.

## ¿Cambiar el ATF?
- Algunos fabricantes dicen «de por vida», pero en uso severo (calor, tráfico, remolque) muchos expertos recomiendan cambiarlo cada **60 000–100 000 km**.
- En una caja con muchos kilómetros y ATF nunca cambiado, un cambio completo de golpe a veces provoca problemas (el ATF viejo tenía partículas que «ayudaban» a embragues ya gastados): un taller especializado decide cómo hacerlo (cambios parciales sucesivos).
- Suele cambiarse también el **filtro** y el empaque del cárter de la caja.`,
      asi: `Busca en el manual si tu automática tiene bayoneta y cómo se revisa su nivel, el tipo de ATF y el intervalo de cambio. Mira bajo el carro, donde se estaciona normalmente: un goteo **rojizo** bajo el centro o el frente suele ser ATF (el aceite de motor es ámbar o negro).`,
      ej: `**Tarda en agarrar.** La camioneta de Clara tarda casi 3 segundos en avanzar al meter D en las mañanas, y luego funciona normal. En el taller miden el ATF: le falta casi 1 litro por una fuga en el retén de una flecha. Además el ATF está oscuro. Cambian el retén, el filtro y el ATF. El retraso desaparece. Si se hubiera ignorado, el nivel bajo habría sobrecalentado y desgastado los embragues.`,
      prac: { s:"v", t:"Revisa el ATF (si tu carro tiene bayoneta)", tiempo:"15 min", h:"Trapo blanco sin pelusa, manual.", seg:"Motor encendido: cabello recogido, manos lejos de la banda y del ventilador; freno de mano puesto.", pasos:["Calienta el motor manejando unos 15 minutos y estaciona en piso plano.", "Con el freno pisado, pasa la palanca por todas las posiciones y vuelve a P.", "Con el motor encendido, saca la bayoneta del ATF, límpiala y vuelve a medir.", "Lee el nivel en la zona caliente y observa el color y el olor en el trapo blanco."], obs:"El nivel está en la zona caliente y el ATF es rojizo y sin olor a quemado.", alt:"Si tu caja es sellada, busca en el manual cómo se revisa en el taller." },
      mitos: ["«El ATF es de por vida.» En uso severo conviene cambiarlo; el calor lo degrada.", "«Si la caja falla, hay que repararla completa.» Muchas fallas son nivel, sensores, solenoides o software.", "«Cualquier ATF sirve.» Cada caja necesita su especificación."],
      taller: `Lleva la transmisión a un taller especializado si patina, se queda en una marcha, se calienta o gotea. Pide que lean los códigos de la TCM y que revisen el ATF antes de presupuestar una reparación mayor. Si se calienta, detente y deja que se enfríe con el motor en P.`,
      res: ["El ATF transmite, acciona, lubrica y enfría: el calor lo degrada.", "Cada caja usa un tipo de ATF específico.", "Si tiene bayoneta, el nivel se revisa caliente, con el motor encendido y en P.", "Revisa primero nivel, códigos, conectores y soportes.", "En uso severo, cambiar el ATF alarga la vida de la caja."],
      q: [
        { t:"om", p:"¿Cómo se revisa normalmente el ATF con bayoneta?", o:["Con el motor encendido, caliente y en piso plano", "Con el motor frío y apagado", "Con el carro en reversa avanzando", "Sin motor y con el carro levantado"], c:0, e:"Así lo indica la mayoría de los manuales." },
        { t:"om", p:"ATF oscuro con olor a quemado indica…", o:["Que se degradó por el calor", "Que es nuevo", "Que es sintético", "Que está perfecto"], c:0, e:"Hay que cambiarlo y averiguar la causa." },
        { t:"vf", p:"Un goteo rojizo bajo el carro suele ser ATF o líquido de dirección.", c:true, e:"El aceite de motor es ámbar o negro." },
        { t:"om", p:"La automática tarda en agarrar al meter D. ¿Qué revisas primero?", o:["El nivel del ATF", "La presión de llantas", "El filtro de cabina", "Las bujías"], c:0, e:"Un nivel bajo es la causa más común." },
        { t:"om", p:"¿Qué significa que una automática sea «sellada»?", o:["Que no tiene bayoneta y el nivel se revisa en el taller por un tapón", "Que no tiene aceite", "Que no se puede reparar", "Que es manual"], c:0, e:"Se revisa a una temperatura exacta, a menudo con escáner." }
      ]
    }
  ]
});
