// M8. Escape y emisiones
registrarModulo({
  id: "m8", n: 8, nivel: 2, t: "Escape y emisiones", quizMin: 25, quizN: 15,
  obj: "Explicar el recorrido de los gases, los sistemas anticontaminantes y lo que dicen el humo y el sonido del escape.",
  acts: ["Observar el humo del escape en un arranque en frío (lección 8.7).", "Revisar que el tapón de gasolina cierre con clic (lección 8.4).", "Calcular el CO₂ que emite tu carro al año con la [calculadora C6](#/calculadora/C6)."],
  sims: ["S7"], calcs: ["C6"],
  eval: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %. Al aprobar M5 a M8 obtienes el **certificado del Nivel 2**.",
  extra: [
    { t:"rel", p:"Relaciona cada sistema con lo que controla:", pares:[["Catalizador de tres vías", "CO, HC y NOx"], ["Filtro de partículas", "Hollín del diésel"], ["EVAP", "Vapores de gasolina del tanque"], ["SCR con urea", "NOx del diésel"]], e:"Cada sistema ataca un contaminante distinto.", lec:"8.6" },
    { t:"om", p:"¿Qué color de humo indica que el motor quema aceite?", o:["Azulado", "Negro", "Blanco que desaparece al calentar", "Transparente"], c:0, e:"El aceite quemado da un humo azul grisáceo.", lec:"8.7" }
  ],
  lecciones: [
    {
      id: "8.1", e: true, t: "Recorrido del escape", min: 35,
      d: "Múltiple, tubos, resonador, silenciador (mofle), soportes y empaques.",
      preg: "Sin silenciador, un motor sonaría como una ametralladora. ¿Cómo se apaga ese ruido sin frenar los gases?",
      obj: ["Describir las partes del sistema de escape.", "Explicar cómo funciona un silenciador.", "Reconocer fugas y piezas sueltas."],
      txt: `El **sistema de escape** tiene cuatro trabajos: **sacar** los gases del motor, **limpiarlos**, **silenciarlos** y **expulsarlos lejos de la cabina**.

## El recorrido
> **Válvulas de escape → múltiple (colector) → (turbo) → convertidor catalítico → tubo intermedio → resonador → silenciador (mofle) → tubo de salida**

- **Múltiple de escape:** de hierro fundido o tubos de acero, recoge los gases de cada cilindro. Es la parte más caliente: puede ponerse al rojo. Lleva un **escudo térmico**. En los motores modernos, a menudo el catalizador está integrado en él para calentarse rápido.
- **Sensores de oxígeno:** antes y después del catalizador.
- **Convertidor catalítico:** limpia los gases (lección [8.2](#/leccion/8.2)).
- **Juntas flexibles:** una malla trenzada que absorbe los movimientos del motor.
- **Resonador:** un tubo con cámaras que elimina ciertas frecuencias molestas (el zumbido en carretera).
- **Silenciador (mofle):** reduce el ruido.
- **Soportes de goma (colgadores):** sostienen el escape bajo el carro y absorben la vibración.
- **Empaques y abrazaderas:** sellan las uniones.

## Cómo funciona un silenciador
Los gases salen en **pulsos** de presión (cada vez que se abre una válvula de escape), y esos pulsos son el ruido. El silenciador los «apaga» de dos formas:
- **Por reflexión:** cámaras y tubos perforados que hacen que las ondas de sonido reboten y se **cancelen** entre sí.
- **Por absorción:** fibra de vidrio o lana de roca alrededor de un tubo perforado, que absorbe el sonido (silenciadores rectos, deportivos).

Un buen silenciador reduce el ruido sin crear demasiada **contrapresión** (resistencia al paso de los gases).

## Por qué el escape se oxida
Los gases contienen **vapor de agua** y algo de azufre. En viajes cortos, el escape no se calienta lo suficiente para evaporar el agua, que se condensa dentro y, con los ácidos, **oxida el silenciador de adentro hacia afuera**. Por eso el silenciador suele tener un pequeño orificio de drenaje y suele durar menos en carros que solo hacen trayectos cortos.

## Un peligro invisible: el monóxido de carbono
Una **fuga de escape** antes del silenciador, o un tubo roto bajo la cabina, puede meter gases dentro del carro. Contienen **monóxido de carbono (CO)**, un gas sin olor que causa dolor de cabeza, mareo, sueño y puede matar. Señales: ruido de escape más fuerte, olor a gases dentro del carro, dolor de cabeza al manejar. **Repara de inmediato** cualquier fuga, y nunca dejes el motor encendido en un lugar cerrado ni con el escape tapado (por ejemplo, con nieve).`,
      asi: `Agachado a un lado del carro (sin meterte debajo y con el motor frío), sigue con la vista el escape desde el frente hasta la salida: identifica el catalizador (un ensanchamiento con escudo térmico), el resonador y el silenciador (el más grande, atrás), y los **colgadores de goma**. Con el carro estacionado y frío, mueve con la mano el tubo de salida: debe moverse un poco (por la goma) pero no golpear nada.`,
      ej: `**Un traqueteo bajo el carro.** El carro de Iris hace un traqueteo metálico al pasar por topes y en ralentí. En frío, revisa desde un lado: el **escudo térmico** del catalizador tiene una abrazadera oxidada y suelta, y vibra contra el tubo. Una abrazadera de acero inoxidable lo resuelve. Si en cambio el ruido fuera un **soplido** fuerte al acelerar, sería una fuga de gases (empaque o tubo roto), que hay que reparar pronto por el riesgo de monóxido de carbono.`,
      prac: { s:"v", t:"Inspecciona el escape desde un lado", tiempo:"15 min", h:"Lámpara, guantes.", seg:"Escape **frío** (puede quemar mucho tiempo después de apagar el motor). No te metas bajo el carro sin torres.", pasos:["Con el motor frío, agáchate a un lado y localiza el catalizador, el resonador y el silenciador.", "Revisa que los colgadores de goma estén enteros.", "Busca manchas negras de hollín en uniones (indican fugas) y óxido con agujeros.", "Con el motor encendido, escucha la salida y las uniones: un soplido o tic-tic rítmico indica fuga."], obs:"No hay hollín en las uniones, los colgadores están enteros y el escape no golpea.", alt:"Estudia el recorrido en el diagrama de la lección 1.2." },
      mitos: ["«Quitar el silenciador da mucha más potencia.» En un motor de serie la ganancia es mínima y suele ser ilegal por el ruido.", "«Una fuga de escape solo hace ruido.» Puede meter monóxido de carbono a la cabina y engañar a los sensores de oxígeno.", "«Un escape oxidado es solo estética.» Si se rompe, puede colgar, golpear o dejar pasar gases."],
      taller: `Lleva el carro a revisar si el escape suena más fuerte, si hueles gases dentro de la cabina, si te da dolor de cabeza al manejar o si algo cuelga bajo el carro. Las reparaciones del escape requieren levantar el carro (rampas o elevador) y a menudo soldar: son trabajo de taller.`,
      res: ["El escape saca, limpia, silencia y aleja los gases de la cabina.", "Recorrido: múltiple, catalizador, resonador, silenciador y salida.", "El silenciador cancela y absorbe los pulsos de presión.", "Los viajes cortos oxidan el escape por dentro.", "Una fuga de escape puede meter monóxido de carbono a la cabina."],
      q: [
        { t:"ord", p:"Ordena el recorrido de los gases de escape:", o:["Válvula de escape", "Múltiple de escape", "Convertidor catalítico", "Resonador", "Silenciador", "Tubo de salida"], e:"En los motores turbo, el turbo va entre el múltiple y el catalizador." },
        { t:"om", p:"¿Por qué los viajes cortos oxidan el silenciador?", o:["El agua de la combustión se condensa dentro y no se evapora", "Porque el escape se calienta demasiado", "Por el aceite", "Por la lluvia"], c:0, e:"El agua y los ácidos lo oxidan de adentro hacia afuera." },
        { t:"vf", p:"El monóxido de carbono tiene un olor fuerte que siempre avisa.", c:false, e:"No tiene olor: por eso es tan peligroso.", critica:true },
        { t:"om", p:"Sientes dolor de cabeza y olor a gases al manejar. ¿Qué puede ser?", o:["Una fuga de escape que entra a la cabina", "Llantas bajas", "Aceite nuevo", "Frenos gastados"], c:0, e:"Ventila, detente y repara la fuga cuanto antes." },
        { t:"om", p:"¿Qué hace el resonador?", o:["Elimina ciertas frecuencias molestas del ruido", "Filtra el aire", "Enfría el motor", "Mide el oxígeno"], c:0, e:"Complementa al silenciador." }
      ]
    },
    {
      id: "8.2", e: true, t: "El convertidor catalítico", min: 35,
      d: "Catalizador de tres vías, temperatura de trabajo, por qué se roba y por qué no se debe quitar.",
      preg: "Dentro del catalizador hay metales más caros que el oro. ¿Qué hacen ahí?",
      obj: ["Explicar cómo funciona un catalizador de tres vías.", "Conocer qué lo daña.", "Entender por qué no se debe quitar."],
      txt: `El **convertidor catalítico** (catalizador) es la pieza que más ha reducido la contaminación de los carros. Desde que se generalizó (años setenta y ochenta en Estados Unidos, noventa en gran parte de Latinoamérica y Europa), las emisiones de CO, HC y NOx por kilómetro bajaron más de un 90 %.

## Cómo es por dentro
Una carcasa de acero que contiene un **panal de cerámica** (o metal) con miles de canales finísimos. Las paredes de los canales están recubiertas con una capa porosa y una película de **metales preciosos**: **platino, paladio y rodio**. Estos metales son **catalizadores**: aceleran reacciones químicas sin gastarse.

## Las tres vías
Un catalizador de **tres vías** limpia tres contaminantes al mismo tiempo:
1. **Oxida el monóxido de carbono:** CO + oxígeno → **CO₂**.
2. **Oxida los hidrocarburos sin quemar:** HC + oxígeno → **CO₂ + agua**.
3. **Reduce los óxidos de nitrógeno:** NOx → **nitrógeno (N₂)** + oxígeno.

Para hacer las tres cosas a la vez, la mezcla debe estar muy cerca de **λ = 1**: si es rica, falta oxígeno para oxidar el CO y los HC; si es pobre, sobra oxígeno y no se reducen los NOx. Por eso la ECU controla la mezcla con tanta precisión (lección [3.7](#/leccion/3.7)). El catalizador también **almacena oxígeno** (gracias al óxido de cerio) para compensar las pequeñas oscilaciones; el sensor de oxígeno de después vigila esa capacidad ([P0420](#/obd/P0420)).

## La temperatura
Funciona a partir de unos **250–300 °C** y trabaja mejor a 400–800 °C. Por eso en frío casi no limpia, y los primeros minutos después de arrancar producen la mayor parte de las emisiones. Por eso los fabricantes lo ponen cerca del motor.

## Qué lo daña
- **Fallos de encendido:** el combustible sin quemar se quema **dentro del catalizador** y lo sobrecalienta por encima de 1000 °C: la cerámica se funde y se tapa. (Si el Check Engine parpadea, detente.)
- **Consumo de aceite o fugas de refrigerante:** sus cenizas cubren los metales.
- **Mezcla rica prolongada.**
- **Golpes** contra topes o piedras.
- Combustible con plomo (ya casi no existe).

Un catalizador **tapado** frena los gases: el carro pierde potencia, el escape se pone muy caliente y puede oler a huevo podrido (azufre).

## Por qué no se debe quitar
- Es **ilegal** en casi todos los países quitarlo o vaciarlo: el carro no pasa la verificación vehicular.
- El carro contaminará muchísimo más (CO, HC y NOx).
- La ECU encenderá el Check Engine y puede limitar el rendimiento.
- Las «ganancias» de potencia son mínimas en un catalizador en buen estado.

## El robo de catalizadores
Por los metales preciosos, en muchas ciudades se roban catalizadores cortando el tubo en pocos minutos, sobre todo en carros altos (pickups, SUV) e híbridos. Si de pronto tu carro suena como una moto al arrancarlo, mira debajo. Ayudan: estacionar en lugares iluminados o cerrados, protecciones metálicas y marcar el catalizador con el VIN.`,
      asi: `Agachado a un lado, con el motor frío, localiza el catalizador: es un ensanchamiento del tubo, normalmente con un escudo térmico, cerca del motor o un poco más atrás, con un sensor de oxígeno antes y otro después. En muchos carros modernos está pegado al múltiple de escape y se ve desde arriba, al abrir el cofre.`,
      ej: `**Por qué se dañó el catalizador nuevo.** A Pedro le cambiaron el catalizador por un código P0420. Seis meses después, el código vuelve y el nuevo también está dañado. La causa nunca se corrigió: una bobina débil producía fallos de encendido ocasionales ([P0302](#/obd/P0302)) y el motor consumía aceite. Antes de cambiar un catalizador hay que **eliminar lo que lo destruyó**: fallos de encendido, consumo de aceite o refrigerante, y mezcla rica.`,
      prac: { s:"v", t:"Localiza tu catalizador y piensa cómo protegerlo", tiempo:"10 min", h:"Lámpara.", seg:"Escape frío. No te metas bajo el carro.", pasos:["Localiza el catalizador y sus dos sensores de oxígeno.", "Revisa que el escudo térmico esté bien sujeto.", "Escribe tres hábitos que protegen el catalizador (por ejemplo, no ignorar un Check Engine parpadeante).", "Si tu carro es alto o híbrido, piensa dónde estacionarlo para evitar robos."], obs:"Sabes dónde está tu catalizador y qué lo daña.", alt:"Busca un diagrama del escape de tu modelo." },
      mitos: ["«Quitar el catalizador da muchos caballos.» En un catalizador sano la ganancia es mínima; además es ilegal.", "«Un catalizador dura para siempre.» Puede durar toda la vida del carro, pero los fallos de encendido y el aceite lo destruyen.", "«Los aditivos limpian un catalizador tapado.» Un catalizador fundido o tapado no se recupera con aditivos."],
      taller: `Si el carro pierde mucha potencia, el escape se pone al rojo bajo el carro, huele a huevo podrido o aparece P0420, llévalo al taller. Pide que comprueben la **contrapresión** del escape y que descarten fallos de encendido y consumo de aceite antes de cambiar el catalizador. Usa siempre un catalizador homologado.`,
      res: ["El catalizador de tres vías convierte CO, HC y NOx en CO₂, agua y nitrógeno.", "Usa platino, paladio y rodio, y necesita λ ≈ 1.", "Funciona a partir de unos 250–300 °C.", "Los fallos de encendido y el aceite quemado lo destruyen.", "Quitarlo es ilegal y aumenta muchísimo la contaminación."],
      q: [
        { t:"om", p:"¿Qué metales lleva un catalizador?", o:["Platino, paladio y rodio", "Plomo y estaño", "Cobre y zinc", "Hierro y aluminio solamente"], c:0, e:"Son metales preciosos que catalizan las reacciones." },
        { t:"om", p:"¿Qué convierte el catalizador a partir de los NOx?", o:["Nitrógeno y oxígeno", "Monóxido de carbono", "Gasolina", "Hollín"], c:0, e:"Es la «reducción», la tercera vía." },
        { t:"vf", p:"Los fallos de encendido pueden sobrecalentar y fundir el catalizador.", c:true, e:"El combustible sin quemar arde dentro del catalizador." },
        { t:"om", p:"¿A partir de qué temperatura empieza a funcionar un catalizador?", o:["Unos 250–300 °C", "20 °C", "1500 °C", "−10 °C"], c:0, e:"Por eso en frío casi no limpia." },
        { t:"om", p:"Antes de cambiar un catalizador dañado conviene…", o:["Corregir lo que lo dañó (fallos de encendido, aceite)", "Poner gasolina premium", "Inflar las llantas", "Cambiar el aceite de la caja"], c:0, e:"Si no, el nuevo también se dañará." }
      ]
    },
    {
      id: "8.3", t: "Sensores de oxígeno", min: 30,
      d: "Sensor antes y después del catalizador; señal en vivo; cómo controlan la mezcla.",
      preg: "Un sensor del tamaño de una bujía «huele» el escape varias veces por segundo. ¿Cómo lo hace?",
      obj: ["Explicar cómo funciona un sensor de oxígeno.", "Distinguir los sensores de banda estrecha y de banda ancha.", "Interpretar sus señales básicas."],
      txt: `El **sensor de oxígeno** (sonda lambda) mide cuánto **oxígeno sobra** en los gases de escape. Con ese dato, la ECU sabe si la mezcla que quemó fue rica (casi sin oxígeno sobrante) o pobre (con oxígeno de sobra), y corrige la inyección.

## Cómo funciona
Su elemento sensor es una cerámica de **óxido de circonio** que, al estar **caliente** (más de unos 300–350 °C), deja pasar iones de oxígeno. Por un lado toca el escape y por el otro, aire del exterior. La diferencia de oxígeno entre ambos lados genera un **voltaje**:
- **Mezcla rica** (poco oxígeno en el escape): unos **0,8–0,9 V**.
- **Mezcla pobre** (mucho oxígeno): unos **0,1–0,2 V**.

Como el cambio es muy brusco alrededor de λ = 1, la ECU hace oscilar ligeramente la mezcla y el sensor **salta** varias veces por segundo entre los dos valores: así la mezcla promedio queda en λ ≈ 1.

## El calentador
Como el sensor solo funciona caliente, tiene una **resistencia interna** que lo calienta en pocos segundos después de arrancar. Si se funde, aparecen los códigos [P0135](#/obd/P0135) o [P0141](#/obd/P0141). Por eso casi todos tienen 4 cables (dos de señal y dos del calentador).

## Banda estrecha y banda ancha
- **Banda estrecha:** el clásico, de 0,1 a 0,9 V, que solo dice «rico» o «pobre».
- **Banda ancha (sensor A/F):** usado como sensor 1 en muchos carros modernos. Mide la mezcla con precisión en un rango amplio (por ejemplo, de λ 0,7 a λ 1,5 y más), con una señal de corriente. Permite controlar mezclas pobres o ricas con exactitud.

## Sensor 1 y sensor 2
- **Sensor 1 (antes del catalizador):** controla la mezcla.
- **Sensor 2 (después):** vigila el catalizador. Como el catalizador almacena oxígeno, su señal debe ser **estable**; si empieza a copiar al sensor 1, el catalizador está agotado.
- En motores en V hay sensores para **cada banco** (banco 1 y banco 2).

## Qué los daña
Con el tiempo los sensores se vuelven **lentos** ([P0133](#/obd/P0133)): la ECU corrige tarde y el consumo sube. Los aceleran: el aceite quemado, el refrigerante quemado (junta de cabeza), los selladores de silicón no aptos para sensores y los combustibles de mala calidad. Suelen durar entre **100 000 y 160 000 km**.`,
      asi: `Los sensores de oxígeno parecen **bujías con cable**: se atornillan al tubo de escape o al múltiple. Sigue su cable hasta el conector (normalmente sujeto lejos del escape caliente). Si tienes un escáner, en datos en vivo con el motor caliente verás el sensor 1 subir y bajar rápido y el sensor 2 casi quieto.`,
      ej: `**Un consumo que sube poco a poco.** El carro de Luis tiene 170 000 km y nunca se cambiaron los sensores de oxígeno. No hay códigos, pero el consumo subió un 12 % en dos años. En datos en vivo, el sensor 1 tarda casi un segundo en pasar de rico a pobre (uno nuevo lo hace en décimas). La ECU corrige siempre tarde y el motor pasa más tiempo en mezcla rica. Al cambiar el sensor 1, el consumo baja de nuevo.`,
      prac: { s:"v", t:"Localiza los sensores de oxígeno", tiempo:"10 min", h:"Lámpara; escáner opcional.", seg:"Escape frío para mirarlos; no desconectes sensores con el motor encendido.", pasos:["Localiza el sensor 1 (antes del catalizador) y el sensor 2 (después).", "Sigue sus cables hasta los conectores y revisa que no estén quemados ni rozando el escape.", "Si tienes escáner, observa sus señales en vivo con el motor caliente.", "Anota sus kilómetros probables de cambio en [Mi garaje](#/garaje)."], obs:"El sensor 1 oscila rápido; el 2 está estable.", alt:"Observa la lectura del O₂ en la simulación [S7](#/simulacion/S7).", sim:"S7" },
      mitos: ["«Si no hay código, el sensor está bien.» Puede estar lento y aumentar el consumo sin llegar al código.", "«Un sensor de oxígeno se limpia con gasolina.» Se daña; si está mal, se cambia.", "«Los dos sensores hacen lo mismo.» El 1 controla la mezcla; el 2 vigila el catalizador."],
      taller: `Cambiar un sensor de oxígeno suele requerir una llave especial con ranura para el cable y, a menudo, levantar el carro. Si el sensor está trabado por el óxido, en caliente sale mejor, pero el escape quema: déjalo al taller si no tienes experiencia.`,
      res: ["El sensor de oxígeno mide el oxígeno sobrante en el escape.", "Rico ≈ 0,9 V; pobre ≈ 0,1 V (banda estrecha).", "Tiene un calentador para funcionar pronto.", "El sensor 1 controla la mezcla; el sensor 2 vigila el catalizador.", "Se vuelven lentos con el tiempo y aumentan el consumo."],
      q: [
        { t:"om", p:"¿Qué voltaje da un sensor de oxígeno de banda estrecha con mezcla rica?", o:["Unos 0,8–0,9 V", "Unos 0,1 V", "12 V", "5 V fijo"], c:0, e:"Poco oxígeno en el escape = voltaje alto." },
        { t:"om", p:"¿Para qué tiene un calentador el sensor de oxígeno?", o:["Para alcanzar pronto su temperatura de trabajo", "Para calentar el escape", "Para quemar el hollín del catalizador", "Para encender la mezcla"], c:0, e:"Solo funciona por encima de unos 300 °C." },
        { t:"vf", p:"La señal del sensor de después del catalizador debe ser estable si el catalizador está sano.", c:true, e:"El catalizador amortigua las oscilaciones de oxígeno." },
        { t:"om", p:"Un sensor de oxígeno lento provoca…", o:["Más consumo de combustible", "Más potencia", "Menos ruido", "Frenos más fuertes"], c:0, e:"La ECU corrige tarde la mezcla." },
        { t:"om", p:"¿Qué sensor mide la mezcla con precisión en un rango amplio?", o:["El de banda ancha (A/F)", "El de banda estrecha", "El de detonación", "El MAP"], c:0, e:"Se usa como sensor 1 en muchos carros modernos." }
      ]
    },
    {
      id: "8.4", t: "EGR, PCV y sistema EVAP", min: 40,
      d: "Recirculación de gases, ventilación del cárter y control de vapores.",
      preg: "¿Por qué un motor moderno vuelve a meter parte de sus propios gases de escape a los cilindros?",
      obj: ["Explicar la función de la válvula EGR.", "Describir la ventilación positiva del cárter (PCV).", "Explicar el sistema EVAP y la importancia del tapón de gasolina."],
      txt: `Además del catalizador, el motor tiene otros tres sistemas que reducen las emisiones antes de que salgan.

## EGR: recirculación de gases de escape
Los **NOx** se forman cuando la combustión está **muy caliente**. La **válvula EGR** devuelve una pequeña parte de los **gases de escape** (que ya no tienen oxígeno y no se queman) a la admisión. Esos gases inertes «diluyen» la mezcla y **bajan la temperatura máxima** de la combustión, con lo que se forman muchos menos NOx.
- Trabaja a carga parcial (en ralentí y a plena carga suele estar cerrada).
- Puede ser de vacío o electrónica; en diésel suele tener un **enfriador de EGR**.
- Con el tiempo, el **hollín** la tapa o la deja pegada:
  - **Pegada abierta:** ralentí inestable, tirones, el motor se apaga.
  - **Pegada cerrada o tapada:** más NOx, cascabeleo, código [P0401](#/obd/P0401).
- Anularla es **ilegal** y aumenta la contaminación.

## PCV: ventilación positiva del cárter
Una pequeña parte de los gases de la combustión se escapa por los anillos hacia el cárter (*blow-by*). Si se quedaran ahí, presurizarían el cárter (fugas de aceite por los sellos) y formarían ácidos y lodo. Antiguamente salían a la atmósfera por un tubo. Hoy, la **válvula PCV** y sus mangueras los aspiran hacia la **admisión** para quemarlos.
- Una PCV **tapada** causa presión en el cárter, **fugas de aceite** por empaques y sellos, y lodo.
- Una PCV **abierta** o una manguera rota deja una **toma de aire falsa** (mezcla pobre, [P0171](#/obd/P0171), silbidos).
- Sus vapores con aceite son los que ensucian el cuerpo de aceleración y las válvulas de inyección directa.

## EVAP: control de vapores de combustible
La gasolina se evapora todo el tiempo, sobre todo con calor. Esos vapores son **hidrocarburos** que contaminan. El sistema **EVAP** los atrapa:
1. El tanque está **sellado** por el tapón.
2. Los vapores van a un **canister**: un recipiente con **carbón activado** que los absorbe como una esponja.
3. Con el motor en marcha y caliente, la ECU abre la **válvula de purga** y el vacío del motor aspira los vapores del canister para quemarlos.
4. La ECU hace **pruebas de fuga** periódicas del sistema.

Por eso un **tapón de gasolina flojo** o con el empaque roto enciende el Check Engine ([P0455](#/obd/P0455), [P0442](#/obd/P0442)). Y por eso **no conviene seguir cargando** después de que la pistola se dispara: el combustible líquido puede llegar al canister y dañarlo.`,
      asi: `Busca la **válvula EGR** (una pieza metálica redonda, a menudo con un conector eléctrico, unida al múltiple de admisión y conectada al escape con un tubo metálico), la **válvula PCV** o el separador de aceite (en la tapa de punterías, con una manguera hacia la admisión) y, cerca del tanque o en el compartimento del motor, la **válvula de purga** del EVAP con sus mangueras delgadas.`,
      ej: `**Fugas de aceite por todos lados.** Un carro de 12 años empieza a gotear aceite por la junta de la tapa de punterías, por el sello del cigüeñal y por la bayoneta, que incluso se levanta un poco. El taller descubre que la **válvula PCV está tapada** con lodo: los gases del cárter no tienen salida y empujan el aceite por los sellos. Cambiar una pieza barata detiene las fugas; si se hubiera ignorado, los sellos habrían terminado dañados.`,
      prac: { s:"v", t:"Revisa el tapón de gasolina y localiza EGR y PCV", tiempo:"15 min", h:"Lámpara.", seg:"Motor frío.", pasos:["Quita el tapón de gasolina y revisa su empaque de goma: no debe estar agrietado ni deformado.", "Vuelve a colocarlo y apriétalo hasta oír el clic.", "Abre el cofre y localiza la válvula EGR y la manguera de la PCV.", "Revisa que las mangueras delgadas del EVAP y de la PCV no estén agrietadas ni sueltas."], obs:"El tapón cierra con clic y las mangueras están en buen estado.", alt:"Lee las fichas [P0455](#/obd/P0455) y [P0401](#/obd/P0401)." },
      mitos: ["«La EGR solo ensucia el motor; mejor anularla.» Reduce mucho los NOx; anularla es ilegal y puede causar detonación.", "«Rellenar el tanque hasta el tope rinde más.» Puede mandar combustible líquido al canister y dañarlo.", "«Una gota de aceite en la manguera de la PCV es una falla.» Es normal que haya un poco de vapor de aceite."],
      taller: `Las limpiezas de EGR y de su enfriador (sobre todo en diésel) son trabajos de taller. Si el carro tiene ralentí inestable, silbidos de vacío o fugas de aceite múltiples, pide revisar la PCV. Las pruebas de fuga del EVAP se hacen con una **máquina de humo**.`,
      res: ["La EGR baja la temperatura de combustión y reduce los NOx.", "La PCV aspira los gases del cárter para quemarlos.", "Una PCV tapada causa fugas de aceite; una rota, una toma de aire falsa.", "El EVAP atrapa los vapores de gasolina en un canister de carbón.", "Un tapón flojo enciende el Check Engine; no sigas cargando tras el disparo de la pistola."],
      q: [
        { t:"om", p:"¿Para qué sirve la válvula EGR?", o:["Para reducir los NOx bajando la temperatura de combustión", "Para aumentar la potencia", "Para enfriar el aceite", "Para medir la gasolina"], c:0, e:"Recircula gases inertes a la admisión." },
        { t:"om", p:"Una válvula PCV tapada puede causar…", o:["Fugas de aceite por los sellos", "Llantas bajas", "Batería descargada", "Frenos esponjosos"], c:0, e:"La presión del cárter empuja el aceite." },
        { t:"vf", p:"El canister del sistema EVAP contiene carbón activado que absorbe los vapores de gasolina.", c:true, e:"Luego el motor los aspira y los quema." },
        { t:"om", p:"¿Por qué no conviene seguir cargando después de que la pistola se dispara?", o:["Puede llegar combustible líquido al canister y dañarlo", "Porque se acaba la gasolina de la estación", "Porque se cobra doble", "No pasa nada"], c:0, e:"El sistema EVAP está hecho para vapores, no para líquido." },
        { t:"om", p:"¿Qué código suele dar un tapón de gasolina flojo?", o:["P0455", "P0300", "P0420", "P0171"], c:0, e:"Fuga grande en el sistema EVAP." }
      ]
    },
    {
      id: "8.5", t: "Emisiones del diésel", min: 40,
      d: "Filtro de partículas (DPF) y regeneración, SCR y urea (AdBlue/DEF).",
      preg: "Un diésel moderno echa menos humo que un carro de gasolina viejo. ¿Qué tiene en el escape?",
      obj: ["Explicar cómo funciona el filtro de partículas y su regeneración.", "Describir el sistema SCR con urea.", "Aplicar los hábitos que cuidan estos sistemas."],
      txt: `El diésel produce menos CO₂ que la gasolina, pero emite dos contaminantes difíciles: **partículas** (hollín) y **NOx**. Como su mezcla es pobre (con oxígeno de sobra), un catalizador de tres vías no puede reducir los NOx. Por eso los diésel modernos tienen un escape mucho más complejo:

> **Catalizador de oxidación (DOC) → filtro de partículas (DPF) → inyección de urea → catalizador SCR**

## Catalizador de oxidación (DOC)
Oxida el CO y los HC, y ayuda a calentar el filtro de partículas durante la regeneración.

## Filtro de partículas (DPF o FAP)
Un panal de cerámica con canales **cerrados alternadamente**: los gases tienen que atravesar las paredes porosas, que **atrapan el hollín** (más del 95 %). El filtro se va llenando, y un **sensor de presión diferencial** mide la diferencia de presión antes y después para saber cuánto hollín tiene.

### La regeneración
Para vaciarlo, el hollín se **quema** convirtiéndolo en CO₂ a unos **600 °C**:
- **Pasiva:** en viajes por carretera, el escape se calienta solo y va quemando el hollín.
- **Activa:** cuando el filtro está bastante lleno, la ECU aumenta la temperatura con **postinyecciones** de combustible que se queman en el DOC. Dura unos 10–20 minutos de manejo constante. Durante ella puedes notar: el ventilador funcionando con el motor apagado, ralentí un poco más alto, olor a caliente y más consumo.
- **Forzada:** si la activa no se completa varias veces, hay que hacerla en el taller con escáner.

Con muchos **viajes cortos** en ciudad, la regeneración se interrumpe una y otra vez, el filtro se llena y se enciende el testigo del DPF. Si esto ocurre, el manual suele pedir manejar unos 15–20 minutos en carretera a velocidad constante (por ejemplo, a más de 60–80 km/h en una marcha intermedia). La **ceniza** (de los aditivos del aceite) no se quema: por eso hay que usar aceite de **bajas cenizas** y, tras muchos kilómetros, el filtro se limpia o se cambia ([P242F](#/obd/P242F)).

## SCR y urea (AdBlue o DEF)
Para los NOx, se inyecta en el escape una solución de **urea al 32,5 %** en agua desmineralizada (llamada **AdBlue** en Europa y Latinoamérica, **DEF** en Estados Unidos). Con el calor, la urea se convierte en **amoníaco**, que en el catalizador **SCR** reacciona con los NOx y los convierte en **nitrógeno y agua**.
- Tiene su propio **tanque** (tapón azul) que se rellena cada pocos miles de kilómetros.
- **Si se acaba**, el carro avisa con anticipación y, al final, **no deja arrancar** o limita la potencia, por ley.
- Usa solo urea certificada (norma ISO 22241): el agua de la llave o la urea agrícola dañan el sistema.
- **Nunca la confundas con el diésel**: la urea en el tanque de combustible destruye la bomba y los inyectores.

## Lo que no debe hacerse
Quitar o anular el DPF, la EGR o el SCR («*delete*») es **ilegal** en casi todos los países, multiplica la contaminación por hollín y NOx, y el carro no pasará la verificación.`,
      asi: `En un diésel moderno, busca un **segundo tapón azul** (junto al de combustible o en la cajuela): es el del AdBlue. En el tablero, busca los testigos del filtro de partículas (un rectángulo con puntos) y del AdBlue (un depósito con gotas). En el manual encontrarás cómo forzar una regeneración en carretera si se enciende el testigo.`,
      ej: `**Un diésel de ciudad.** Mónica compró un SUV diésel para llevar a sus hijos a la escuela, a 4 km de casa. A los cuatro meses se enciende el testigo del DPF. Su manual dice: «maneje 20 minutos a más de 60 km/h». Lo hace en la autopista y el testigo se apaga. Pero como su uso no cambia, el problema volverá. Para su caso, un carro de gasolina o un híbrido habría sido una mejor elección (lección [4.5](#/leccion/4.5)).`,
      prac: { s:"v", t:"Revisa los sistemas de emisiones de un diésel", tiempo:"10 min", h:"Manual de un vehículo diésel.", pasos:["Busca en el manual qué hacer si se enciende el testigo del filtro de partículas.", "Localiza el tapón del AdBlue (si tiene) y anota cada cuántos km se rellena.", "Comprueba qué especificación de aceite pide (bajas cenizas).", "Escribe tres hábitos que alargan la vida del filtro de partículas."], obs:"Sabes cómo cuidar el DPF y el SCR de ese vehículo.", alt:"Busca el manual en línea de una pickup diésel moderna." },
      mitos: ["«El AdBlue es un aditivo que se pone en el diésel.» Va en su propio tanque; en el tanque de combustible destruye el sistema.", "«Una regeneración significa que el carro tiene una falla.» Es un proceso normal y automático.", "«Quitar el filtro de partículas mejora el motor.» Es ilegal y multiplica el hollín que respiras."],
      taller: `Si el testigo del DPF no se apaga después de manejar en carretera, si se enciende el Check Engine con él o si el carro entra en modo de emergencia, llévalo al taller para una regeneración forzada o una limpieza. Si pusiste AdBlue en el tanque de diésel (o al revés), **no arranques**.`,
      res: ["El diésel moderno tiene DOC, filtro de partículas y SCR con urea.", "El filtro de partículas atrapa el hollín y lo quema en la regeneración.", "Los viajes cortos impiden la regeneración y llenan el filtro.", "La urea (AdBlue) convierte los NOx en nitrógeno y agua en el SCR.", "Anular estos sistemas es ilegal y muy contaminante."],
      q: [
        { t:"om", p:"¿Qué atrapa el filtro de partículas?", o:["El hollín", "El agua", "Los NOx", "El aceite"], c:0, e:"Más del 95 % de las partículas." },
        { t:"om", p:"¿Cómo se vacía el filtro de partículas?", o:["Quemando el hollín a unos 600 °C (regeneración)", "Lavándolo con agua cada semana", "Cambiándolo cada mes", "No se vacía nunca"], c:0, e:"La regeneración puede ser pasiva, activa o forzada." },
        { t:"vf", p:"El AdBlue se mezcla con el diésel en el tanque de combustible.", c:false, e:"Va en su propio tanque; en el de combustible lo destruye todo.", critica:true },
        { t:"om", p:"¿Qué hábito daña el filtro de partículas?", o:["Hacer solo viajes muy cortos en ciudad", "Viajar en carretera", "Usar aceite de bajas cenizas", "Revisar el nivel de AdBlue"], c:0, e:"La regeneración no alcanza a completarse." },
        { t:"om", p:"¿Qué hace el sistema SCR?", o:["Reduce los NOx con urea", "Atrapa el hollín", "Enfría el motor", "Controla la presión de llantas"], c:0, e:"La urea se convierte en amoníaco que reacciona con los NOx." }
      ]
    },
    {
      id: "8.6", e: true, t: "Contaminantes y normas", min: 35,
      d: "CO, HC, NOx, partículas y CO₂; normas Euro y EPA; verificación vehicular, ITV y RTV.",
      preg: "Tu carro puede pasar la verificación y aun así emitir varias toneladas de CO₂ al año. ¿Cómo es posible?",
      obj: ["Distinguir los contaminantes del escape y sus efectos.", "Conocer las normas de emisiones más usadas.", "Prepararte para una verificación o inspección técnica."],
      txt: `## Los contaminantes
| Contaminante | De dónde viene | Efecto |
|---|---|---|
| **CO** (monóxido de carbono) | Combustión incompleta (mezcla rica, frío) | **Tóxico**: impide que la sangre lleve oxígeno |
| **HC** (hidrocarburos sin quemar) | Combustible que no se quemó, vapores | Forma **esmog** fotoquímico (ozono); algunos son cancerígenos |
| **NOx** (óxidos de nitrógeno) | Combustión muy caliente | Irrita los pulmones, forma esmog y lluvia ácida |
| **Partículas (PM)** | Hollín, sobre todo del diésel y de la inyección directa | Penetran en los pulmones; asociadas a enfermedades cardíacas y respiratorias |
| **CO₂** (dióxido de carbono) | Producto **normal** de quemar cualquier combustible con carbono | No es tóxico al respirarlo en el aire, pero es el principal gas de **efecto invernadero** |

Los catalizadores y filtros reducen muchísimo los cuatro primeros, pero **no el CO₂**: el CO₂ depende solo de **cuánto combustible quemas**. Cada litro de gasolina produce unos **2,3 kg de CO₂**, y cada litro de diésel unos **2,7 kg**. La única forma de emitir menos es **gastar menos**.

## Las normas
Los gobiernos fijan límites de emisiones para los carros nuevos, cada vez más estrictos:
- **Europa (Euro):** desde Euro 1 (1992) hasta **Euro 6** (2014) y sus versiones; se prepara Euro 7. Muchos países de Latinoamérica adoptan normas equivalentes a Euro con algunos años de diferencia.
- **Estados Unidos (EPA, Tier):** Tier 2, Tier 3…; California tiene normas propias más estrictas.
- **México:** normas oficiales que fijan límites para vehículos nuevos y en circulación.

Por ejemplo, un carro de gasolina Euro 6 puede emitir como máximo 1 g/km de CO y 0,06 g/km de NOx: unas **20 veces menos CO** que un carro de los años setenta sin catalizador.

## La verificación o inspección técnica
En muchas ciudades y países, los carros en circulación deben pasar una revisión periódica: **verificación vehicular** (México), **ITV** (España), **RTV** o **RTO** (varios países de Sudamérica). Según el lugar, se revisan:
- **Emisiones:** con un analizador de gases en el escape o leyendo el **OBD-II** (códigos y monitores).
- **Seguridad:** frenos, luces, llantas, suspensión, dirección, cinturones, vidrios.

## Cómo prepararte
1. Que **no haya códigos** ni Check Engine encendido, y que los **monitores estén listos** (no borres códigos días antes).
2. Motor **caliente**: llega después de manejar unos 15–20 minutos.
3. Mantenimiento al día: aceite, filtro de aire, bujías.
4. Tapón de gasolina con su empaque en buen estado.
5. Luces, llantas y limpiadores en orden (si se revisa seguridad).
Consulta las reglas de **tu** país o ciudad: cambian según el lugar y el año.`,
      asi: `Busca en tu tarjeta de circulación, en el comprobante de la última verificación o en la etiqueta del poste de la puerta o del cofre, qué **norma de emisiones** cumple tu carro y cuándo te toca la próxima revisión. Calcula con la [calculadora C6](#/calculadora/C6) cuánto CO₂ emites por kilómetro.`,
      ej: `**CO₂ de un año.** Recorres 15 000 km al año con un carro de gasolina que rinde 12 km/L: 15 000 / 12 = **1250 L**. CO₂: 1250 × 2,31 ≈ **2,9 toneladas** al año. Con un carro que rinde 18 km/L (un híbrido, por ejemplo): 833 L × 2,31 ≈ **1,9 t**. El catalizador no cambia estas cifras: solo consumir menos lo hace. Manejar suave, con las llantas bien infladas, puede ahorrar entre un 5 y un 15 %.`,
      prac: { s:"v", t:"Prepara tu carro para la verificación", tiempo:"15 min", h:"Escáner (opcional), la calculadora C6, el comprobante de tu última revisión.", pasos:["Averigua cuándo te toca la próxima verificación o inspección y qué revisan en tu ciudad.", "Comprueba que el Check Engine no esté encendido; si tienes escáner, revisa los monitores.", "Calcula tu CO₂ anual con la [calculadora C6](#/calculadora/C6).", "Anota la fecha de la próxima revisión en [Mi garaje](#/garaje) (en notas)."], obs:"Sabes qué te revisarán y si tu carro está listo.", calc:"C6" },
      mitos: ["«El catalizador elimina el CO₂.» El CO₂ es el producto normal de la combustión; solo se reduce consumiendo menos.", "«Un carro nuevo no contamina.» Contamina mucho menos que uno viejo, pero sigue emitiendo CO₂ y algo de los demás.", "«Borrar los códigos antes de la verificación ayuda.» Los monitores quedan «no listos» y el carro puede ser rechazado."],
      taller: `Si tu carro no pasa la verificación por emisiones, pide al taller el reporte con los valores medidos (CO, HC, NOx, lambda) o los códigos OBD. Con ellos se diagnostica: mezcla rica, fallos de encendido, catalizador, EGR o una fuga de escape.`,
      res: ["CO, HC, NOx y partículas son contaminantes tóxicos que los catalizadores reducen.", "El CO₂ depende solo del combustible quemado: 2,3 kg por litro de gasolina.", "Las normas Euro y EPA limitan las emisiones de los carros nuevos.", "La verificación revisa emisiones (gases u OBD) y a veces seguridad.", "Llega con el motor caliente, sin códigos y con los monitores listos."],
      q: [
        { t:"om", p:"¿Qué contaminante NO reduce el catalizador?", o:["El CO₂", "El CO", "Los HC", "Los NOx"], c:0, e:"El CO₂ depende del combustible quemado." },
        { t:"num", p:"Si gastas 1000 L de gasolina al año, ¿cuántos kg de CO₂ emites? (2,31 kg/L)", r:2310, tol:0.01, u:"kg", e:"1000 × 2,31 = 2310 kg." },
        { t:"vf", p:"Borrar los códigos justo antes de la verificación ayuda a aprobarla.", c:false, e:"Los monitores quedan no listos y el carro puede ser rechazado." },
        { t:"om", p:"¿Qué contaminante se forma con la combustión muy caliente?", o:["NOx", "CO", "Hollín", "Agua"], c:0, e:"El nitrógeno del aire reacciona con el oxígeno." },
        { t:"om", p:"¿Cómo conviene llegar a una verificación de emisiones?", o:["Con el motor caliente tras manejar 15–20 minutos", "Con el motor frío", "Con el tanque vacío", "Después de borrar los códigos"], c:0, e:"El catalizador funciona mejor caliente." }
      ]
    },
    {
      id: "8.7", t: "Leer el humo y el sonido", min: 30,
      d: "Humo blanco, azul y negro; fugas de escape; ruidos metálicos. Se profundiza en M19.",
      preg: "Por el color del humo de un carro que pasa a tu lado puedes adivinar qué le falla. ¿Sabes cómo?",
      obj: ["Interpretar el color del humo del escape.", "Reconocer sonidos anormales del escape.", "Decidir la urgencia de cada síntoma."],
      txt: `El escape es una **ventana** a lo que pasa dentro del motor. Con un poco de práctica puedes leerlo.

## El color del humo
| Humo | Cuándo | Causa probable | Urgencia |
|---|---|---|---|
| **Vapor blanco fino** | En frío o con humedad; desaparece en unos minutos | Agua de la combustión condensada | Normal ✓ |
| **Blanco espeso y persistente**, olor dulce | Siempre, también en caliente | **Refrigerante quemándose**: junta de cabeza, cabeza rajada | 🔴 Alta: no sigas manejando |
| **Azul o gris azulado**, olor a aceite quemado | Al arrancar, al acelerar o al soltar el acelerador en bajadas | **Aceite quemándose**: anillos, sellos de válvula, turbo, PCV | 🟡 Media; alta si es mucho |
| **Negro** | Al acelerar | **Mezcla rica**: filtro de aire tapado, inyector, sensor; en diésel, inyectores, turbo o exceso de combustible | 🟡 Media |
| **Negro un instante** en un diésel antiguo al acelerar fuerte | — | Algo normal en diésel sin filtro de partículas | Baja |
| **Gris claro** en un diésel con DPF | Durante una regeneración | Puede ser normal | Baja |

Algunas pistas extra:
- Humo azul **solo al arrancar** tras estar estacionado: suelen ser los **sellos de válvula** (el aceite gotea por ellos al cilindro mientras el motor está parado).
- Humo azul **al acelerar** fuerte: más bien **anillos** o **turbo**.
- Si el refrigerante baja y sale humo blanco dulce, revisa también el aceite (lechoso).

## Los sonidos del escape
| Sonido | Causa probable |
|---|---|
| **Soplido o tic-tic rítmico** que sube con las rpm, más fuerte en frío | Fuga en el múltiple o en un empaque (a menudo un perno roto del múltiple) |
| **Rugido** más fuerte de lo normal | Silenciador o tubo roto u oxidado |
| **Traqueteo metálico** en ralentí o en topes | Escudo térmico suelto, interior del silenciador o del catalizador roto |
| **Golpes contra el piso** al pasar baches | Colgadores rotos |
| **Explosiones** en el escape al soltar el acelerador | Fuga de escape que deja entrar aire, mezcla muy rica, encendido incorrecto |
| **Suena como moto de repente** | Te robaron el catalizador o se rompió un tubo |

## Olores
- **Huevo podrido:** azufre; catalizador trabajando de más (mezcla rica) o al final de su vida.
- **Gasolina cruda:** mezcla muy rica o fuga de combustible (🔴 revisa).
- **Dulce:** refrigerante.
- **Aceite quemado:** aceite en el escape o goteando sobre él.

Para un diagnóstico guiado de todos los síntomas, ve al [módulo 19](#/modulo/m19) y a la simulación [S19](#/simulacion/S19).`,
      asi: `Mañana, al arrancar tu carro en frío, mira el escape durante el primer minuto (con alguien más arrancando o usando un espejo): verás vapor blanco que desaparece al calentarse. Luego, con el motor caliente, pide que alguien acelere suavemente y mira si sale humo de color. Pasa la mano (sin tocar) cerca de la salida: el chorro debe ser parejo, sin «tosidos».`,
      ej: `**Dos carros, dos humos.** El carro A, con 220 000 km, echa una nube azul al arrancar por la mañana y luego casi nada: probablemente los **sellos de válvula** están endurecidos. Gasta medio litro de aceite cada 3 000 km. El carro B echa humo blanco espeso todo el tiempo, con olor dulce, y su depósito de refrigerante baja: **junta de cabeza**. El A puede seguir funcionando vigilando el aceite mientras se planea la reparación; el B debe dejar de usarse de inmediato.`,
      prac: { s:"v", t:"Lee el escape de tu carro", tiempo:"10 min", h:"Un ayudante.", seg:"Al aire libre. No te pongas detrás del escape respirando los gases ni con el carro en marcha.", pasos:["Arranca en frío y observa el humo del primer minuto.", "Con el motor caliente, pide a alguien que acelere suave y observa desde un lado.", "Escucha la salida y la parte delantera del escape buscando soplidos o traqueteos.", "Clasifica lo que viste con las tablas de la lección."], obs:"Solo ves vapor blanco en frío y el sonido es parejo.", alt:"Clasifica el humo de los carros que veas en la calle durante un día." },
      mitos: ["«Todo humo blanco es grave.» El vapor en frío es normal; preocupa si es espeso, persistente y dulce.", "«Si el carro humea azul hay que cambiar el motor.» A menudo son sellos de válvula o la PCV, reparaciones más pequeñas.", "«El humo negro en un diésel es normal siempre.» En un diésel moderno con DPF no debería verse humo negro."],
      taller: `Detente y lleva el carro al taller si ves humo blanco espeso persistente, humo de cualquier color abundante con pérdida de potencia, o hueles gasolina cruda. Para humo azul leve o negro ocasional, agenda una revisión pronto y vigila el nivel de aceite.`,
      res: ["Vapor blanco que desaparece = normal.", "Blanco espeso y dulce = refrigerante (junta de cabeza): grave.", "Azul = aceite quemándose.", "Negro = mezcla rica.", "Soplidos, traqueteos y rugidos revelan fugas y piezas sueltas."],
      q: [
        { t:"om", p:"Humo blanco espeso, persistente y con olor dulce indica…", o:["Refrigerante quemándose", "Mezcla rica", "Aceite quemándose", "Todo normal"], c:0, e:"Suele ser la junta de cabeza: no sigas manejando." },
        { t:"om", p:"Humo azul solo al arrancar por la mañana suele deberse a…", o:["Sellos de válvula endurecidos", "Filtro de aire tapado", "Llantas bajas", "Batería débil"], c:0, e:"El aceite gotea al cilindro mientras el motor está parado." },
        { t:"vf", p:"El humo negro al acelerar indica una mezcla rica.", c:true, e:"Sobra combustible que se convierte en hollín." },
        { t:"om", p:"Un tic-tic rítmico en el escape, más fuerte en frío, suele ser…", o:["Una fuga en el múltiple de escape", "Un inyector perfecto", "El ventilador", "La dirección"], c:0, e:"Al calentarse, el metal se dilata y la fuga se cierra un poco." },
        { t:"om", p:"Tu carro de repente suena como una moto al arrancar. ¿Qué revisas?", o:["Si te robaron el catalizador o se rompió un tubo", "El aceite", "Las llantas", "El radio"], c:0, e:"Sin catalizador ni tubo, los gases salen sin silenciar." }
      ]
    }
  ]
});
