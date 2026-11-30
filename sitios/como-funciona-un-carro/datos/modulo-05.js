// M5. Sistema de combustible y admisión
registrarModulo({
  id: "m5", n: 5, nivel: 2, t: "Sistema de combustible y admisión", quizMin: 25, quizN: 15, gen: ["rendimiento"],
  obj: "Explicar cómo llegan el combustible y el aire al motor, en sistemas antiguos y modernos, incluido el turbo.",
  acts: ["Localizar en tu carro el filtro de aire, el sensor MAF y el cuerpo de aceleración (lección 5.5).", "Inspeccionar el filtro de aire con el motor apagado (lección 5.5).", "Escuchar el cebado de la bomba de combustible al girar la llave (lección 5.1).", "Probar en la simulación [S6](#/simulacion/S6) qué pasa con una manguera del turbo rota."],
  sims: ["S5", "S6"], calcs: ["C6"],
  eval: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t:"ord", p:"Ordena el recorrido del combustible en un carro de inyección multipunto:", o:["Tanque", "Bomba eléctrica", "Filtro de combustible", "Riel de inyectores", "Inyector", "Múltiple de admisión"], e:"La bomba empuja el combustible desde el tanque, a través del filtro, hasta el riel y los inyectores.", lec:"5.1" },
    { t:"vf", p:"Un filtro de aire muy sucio puede aumentar el consumo y reducir la potencia.", c:true, e:"El motor recibe menos aire del que necesita.", lec:"5.5" }
  ],
  lecciones: [
    {
      id: "5.1", e: true, t: "Del tanque al motor", min: 35,
      d: "Tanque, bomba eléctrica sumergida, filtro, líneas, riel y regulador de presión.",
      preg: "Al girar la llave, antes de arrancar, a veces se oye un zumbido de dos segundos que viene de atrás. ¿Qué es?",
      obj: ["Describir los componentes del sistema de combustible.", "Explicar la función de la bomba, el filtro y el regulador.", "Reconocer síntomas de fallas del sistema."],
      txt: `El **sistema de combustible** guarda el combustible y lo entrega al motor **limpio** y a la **presión correcta**.

## El tanque
Suele ser de plástico de alta densidad (o de acero en carros antiguos y pickups) y está bajo el piso trasero, lejos del motor y protegido en caso de choque. Contiene:
- La **bomba de combustible** (en carros con inyección).
- El **aforador**: un flotador con un sensor que mueve la aguja del indicador de combustible.
- Conductos de **ventilación** conectados al sistema **EVAP**, que atrapa los vapores de gasolina para que no salgan a la atmósfera (lección [8.4](#/leccion/8.4)).

## La bomba de combustible
En los carros con inyección es **eléctrica** y va **sumergida dentro del tanque**: el propio combustible la enfría y la lubrica. Al girar la llave a ON, la ECU la enciende unos **2 segundos** para presurizar el sistema (**cebado**): ese es el zumbido que oyes. Luego se enciende de nuevo al arrancar.

> Por eso **no conviene manejar siempre en reserva**: con poco combustible, la bomba se calienta más y aspira sedimentos del fondo del tanque.

Los carros con carburador usan una **bomba mecánica** en el motor, movida por una leva, que envía el combustible a baja presión.

## El filtro de combustible
Atrapa partículas y óxido antes de que lleguen a los inyectores. En muchos carros modernos va **dentro del tanque** junto con la bomba y se cambia solo con ella; en otros va en la línea, bajo el carro o en el compartimento del motor, y se cambia cada cierto kilometraje. En los **diésel** el filtro además separa el **agua**, que es enemiga de los inyectores.

## Líneas y riel
Tubos de acero o plástico especial llevan el combustible al motor. Allí llega al **riel** (rampa) de inyectores, que lo reparte a cada inyector.

## El regulador de presión
Mantiene la presión del riel constante (unos **3–4 bar** en inyección indirecta). Algunos sistemas devuelven el sobrante al tanque por una línea de **retorno**; los modernos «sin retorno» regulan la presión dentro del módulo de la bomba.

## Síntomas de fallas
| Síntoma | Causa probable |
|---|---|
| No arranca y no se oye el cebado | Fusible o relevador de la bomba, bomba dañada |
| Pierde fuerza en subidas o a alta velocidad | Filtro tapado, bomba débil |
| Arranca y se apaga | Presión baja, regulador |
| Olor a gasolina | **Fuga: no arranques** 🔴 |
| La aguja no se mueve o marca mal | Aforador |`,
      asi: `Gira la llave a ON (sin arrancar) en un lugar silencioso, con las ventanas abiertas: escucharás el zumbido de la bomba que viene de atrás durante unos 2 segundos. En el manual, busca en la sección de fusibles el de la **bomba de combustible** (a veces rotulado con su nombre en inglés o como «bomba de combustible»), y en el plan de mantenimiento si tu filtro de combustible tiene un intervalo de cambio.`,
      ej: `**Un caso típico.** El carro de Carmen gira al arrancar pero no prende. Al girar la llave a ON no se oye el zumbido de siempre. Revisa la caja de fusibles con el diagrama de la tapa, encuentra el fusible de la bomba fundido y lo cambia por uno **del mismo amperaje**. El carro arranca. Pero el fusible se fundió por algo: si vuelve a fundirse, la bomba está consumiendo demasiada corriente (desgastada) o hay un corto, y hay que llevarlo al taller.`,
      prac: { s:"v", t:"Escucha el cebado de la bomba y localiza su fusible", tiempo:"10 min", h:"Manual del propietario.", pasos:["En un lugar silencioso, gira la llave a ON sin arrancar y escucha el zumbido de la bomba.", "Busca en el manual el fusible y el relevador de la bomba de combustible.", "Localízalos en la caja de fusibles sin quitarlos.", "Anota si tu filtro de combustible tiene intervalo de cambio en el plan de mantenimiento."], obs:"Oyes el cebado de unos 2 segundos y sabes dónde está el fusible.", alt:"Busca el diagrama de fusibles de un carro común en su manual en línea." },
      mitos: ["«Manejar siempre en reserva no importa.» La bomba se enfría con el combustible; con poco, se calienta y aspira sedimentos.", "«Si el carro tiene filtro de combustible dentro del tanque, nunca se tapa.» Dura mucho, pero con combustible sucio también puede taparse.", "«Golpear el tanque hace que la bomba arranque.» A veces funciona con una bomba al final de su vida, pero indica que hay que cambiarla pronto."],
      taller: `Cualquier **olor fuerte a gasolina**, goteo bajo el carro o mancha húmeda en las líneas es 🔴: no arranques el carro, no fumes cerca y llévalo (remolcado si hace falta) al taller. Cambiar la bomba de combustible implica trabajar con el tanque abierto: déjalo a un profesional.`,
      res: ["El sistema guarda el combustible y lo entrega limpio y a presión.", "La bomba eléctrica va dentro del tanque y se ceba 2 segundos al dar contacto.", "El filtro atrapa partículas; en el diésel también separa el agua.", "El regulador mantiene unos 3–4 bar en inyección indirecta.", "Olor a gasolina = no arrancar y llevar al taller."],
      q: [
        { t:"om", p:"¿Qué es el zumbido de 2 segundos al girar la llave a ON?", o:["El cebado de la bomba de combustible", "La batería cargándose", "El ventilador", "La alarma"], c:0, e:"La ECU presuriza el sistema antes de arrancar." },
        { t:"om", p:"¿Por qué no conviene manejar siempre en reserva?", o:["La bomba se calienta y puede aspirar sedimentos", "Se rompe el tanque", "Se descarga la batería", "Se apaga el radio"], c:0, e:"El combustible enfría y lubrica la bomba." },
        { t:"vf", p:"En un diésel, el filtro de combustible también separa el agua.", c:true, e:"El agua daña la bomba y los inyectores." },
        { t:"om", p:"Hueles gasolina fuerte junto al carro. ¿Qué haces?", o:["No arrancar, no fumar y llevarlo al taller", "Arrancar para que se evapore", "Echar agua", "Ignorarlo"], c:0, e:"Una fuga de combustible puede causar un incendio.", critica:true },
        { t:"om", p:"¿Qué pieza mueve la aguja del indicador de combustible?", o:["El aforador (flotador) del tanque", "El regulador de presión", "El inyector", "El MAF"], c:0, e:"Es un flotador con un sensor." }
      ]
    },
    {
      id: "5.2", t: "El carburador", min: 40,
      d: "Venturi, chiclés, flotador, ahogador; por qué importa para los clásicos.",
      preg: "Durante casi 80 años, los carros mezclaron aire y gasolina sin ninguna computadora. ¿Cómo lo lograban?",
      obj: ["Explicar el efecto Venturi.", "Describir las partes y circuitos de un carburador.", "Reconocer fallas típicas de un carburador."],
      txt: `El **carburador** mezcla el aire y la gasolina de forma **mecánica**, sin electrónica. Lo usaron casi todos los carros hasta los años ochenta y noventa, y lo siguen usando muchas **pickups clásicas**, motos antiguas y motores pequeños. Si piensas restaurar una clásica ([módulo 23](#/modulo/m23)), lo vas a encontrar.

## El principio: el efecto Venturi
Cuando el aire pasa por un tubo que se **estrecha** (el **venturi**), se acelera y su presión **baja**. Si en ese punto pones un tubito conectado a un depósito de gasolina, la baja presión **aspira** la gasolina y la pulveriza en el aire. Más aire = más velocidad = más succión = más gasolina. Así la mezcla se ajusta sola, más o menos, a lo que pide el motor.

## Las partes
- **Cuba y flotador:** un pequeño depósito con un flotador y una aguja que mantienen el nivel de gasolina constante, como el depósito de un excusado.
- **Venturi o difusor:** el estrechamiento donde se aspira la gasolina.
- **Chiclés (surtidores):** piezas con un orificio calibrado que dosifican la gasolina. Su tamaño define si la mezcla es rica o pobre.
- **Mariposa de aceleración:** la conecta el pedal; regula el aire.
- **Ahogador (estrangulador o choke):** una segunda mariposa **antes** del venturi. En frío se cierra para crear más vacío y enriquecer la mezcla. Puede ser manual (una perilla en el tablero) o automático (un resorte bimetálico que se calienta).
- **Bomba de aceleración:** al pisar de golpe, lanza un chorro extra de gasolina para evitar que el motor «tosa».

## Los circuitos
Un carburador tiene varios **circuitos** para distintas situaciones: **ralentí** (con un tornillo de ajuste de mezcla), **marcha normal**, **potencia** (enriquece a plena carga) y **arranque en frío** (ahogador). Los carburadores grandes de V8 tienen **4 bocas** (4 gargantas): dos que trabajan siempre y dos secundarias que se abren al acelerar a fondo.

## Ventajas y desventajas
- **Ventajas:** sencillo, barato, se repara con herramientas básicas, no necesita computadora.
- **Desventajas:** dosifica de forma aproximada; gasta más y contamina más que la inyección; le afectan la altitud y la temperatura; puede congelarse en clima húmedo y frío; se desajusta con el tiempo.

## Fallas típicas
| Síntoma | Causa probable |
|---|---|
| Cuesta arrancar en frío | Ahogador que no cierra |
| Se ahoga, huele a gasolina, humo negro | Ahogador que no abre, flotador pegado o nivel alto |
| «Tose» al acelerar | Bomba de aceleración, mezcla pobre |
| Ralentí inestable | Chiclé de ralentí tapado, toma de aire falsa |
| Pierde fuerza a fondo | Chiclé principal tapado, filtro tapado |`,
      asi: `En un carro con carburador, el **filtro de aire redondo** (la clásica «tapa de olla») va directo **encima** del carburador. Quitando la tapa (motor apagado y frío) verás la boca del carburador y, en frío, la placa del ahogador cerrada. En carros con inyección no hay carburador: el filtro de aire está en una caja aparte.`,
      ej: `**El carburador y la altitud.** Una pickup clásica afinada al nivel del mar sube a la sierra a 2500 m. Allí el aire es un 25 % menos denso, pero el carburador sigue aspirando más o menos la misma gasolina: la mezcla se vuelve **rica**. Resultado: humo negro, menos potencia y más consumo. En zonas altas, los mecánicos ponen **chiclés más pequeños**. Un carro con inyección corrige esto solo, porque el sensor de presión o de flujo de aire mide el aire real.`,
      prac: { s:"v", t:"Reconoce un carburador o una inyección", tiempo:"10 min", h:"Tu carro o uno clásico, lámpara.", seg:"Motor apagado y frío. No arranques el motor sin la tapa del filtro.", pasos:["Abre el cofre y busca el filtro de aire.", "Si es redondo y está encima del motor, quita la tapa (tuerca de mariposa) y observa el carburador y el ahogador.", "Si el filtro está en una caja aparte con un ducto hacia el cuerpo de aceleración, tu carro tiene inyección.", "Vuelve a colocar la tapa y el filtro en su posición."], obs:"Sabes si tu carro tiene carburador o inyección.", alt:"Busca fotos de un carburador de 4 bocas y señala venturi, ahogador y mariposas." },
      mitos: ["«Los carburadores ya no sirven para nada.» Siguen siendo la opción original y auténtica en clásicos; bien afinados funcionan muy bien.", "«Apretar el tornillo de la mezcla mejora el consumo.» Una mezcla demasiado pobre calienta el motor y puede dañar válvulas.", "«Echar gasolina por la boca del carburador ayuda a arrancar.» Es peligroso: puede haber un retroceso de llama 🔴."],
      taller: `Reconstruir y afinar un carburador requiere paciencia, juegos de reparación correctos y, para la afinación final, idealmente un **analizador de gases**. Un taller especializado en clásicos lo hace bien. Si hay un **retroceso de llama** (explosiones por la boca del carburador) o fuego, apaga el motor y usa el extintor.`,
      res: ["El carburador mezcla aire y gasolina de forma mecánica.", "El efecto Venturi: el aire se acelera, baja la presión y aspira la gasolina.", "El flotador mantiene el nivel; los chiclés dosifican; el ahogador enriquece en frío.", "Es sencillo y reparable, pero menos preciso y más contaminante.", "Con la altitud, la mezcla de un carburador se vuelve rica."],
      q: [
        { t:"om", p:"¿En qué principio físico se basa el carburador?", o:["El efecto Venturi", "La ley de Ohm", "El principio de Pascal", "La inducción"], c:0, e:"El aire acelerado en el estrechamiento baja su presión y aspira gasolina." },
        { t:"om", p:"¿Para qué sirve el ahogador?", o:["Para enriquecer la mezcla en frío", "Para apagar el motor", "Para medir la gasolina", "Para enfriar el carburador"], c:0, e:"Se cierra en frío para aspirar más gasolina." },
        { t:"vf", p:"Al subir a gran altitud, un carburador afinado a nivel del mar tiende a dar una mezcla rica.", c:true, e:"El aire es menos denso pero la gasolina aspirada es casi la misma." },
        { t:"om", p:"¿Qué pieza mantiene constante el nivel de gasolina en la cuba?", o:["El flotador y su aguja", "El chiclé", "La mariposa", "El venturi"], c:0, e:"Funciona como el depósito de un excusado." },
        { t:"om", p:"Si el motor «tose» al pisar el acelerador de golpe, puede fallar…", o:["La bomba de aceleración", "El flotador", "El tapón del tanque", "El radiador"], c:0, e:"Debe lanzar un chorro extra de gasolina al acelerar." }
      ]
    },
    {
      id: "5.3", e: true, t: "Inyección electrónica de gasolina", min: 45,
      d: "Monopunto, multipunto e inyección directa; cómo decide la ECU cuánto inyectar.",
      preg: "Un inyector abre y cierra unas 25 veces por segundo y dosifica centésimas de mililitro. ¿Cómo sabe cuánto rociar?",
      obj: ["Distinguir inyección monopunto, multipunto y directa.", "Explicar cómo funciona un inyector.", "Describir cómo calcula la ECU la cantidad de combustible."],
      txt: `La **inyección electrónica** reemplazó al carburador porque dosifica el combustible **con mucha más precisión**, gracias a una computadora (ECU) y a sensores. Resultado: menos consumo, menos emisiones, mejor arranque en frío y adaptación automática a la altitud.

## El inyector
Es una **válvula eléctrica** (un solenoide) con una boquilla finísima. Le llega combustible a presión; cuando la ECU le manda un pulso eléctrico, se abre y rocía el combustible pulverizado. **Cuánto** combustible sale depende de **cuánto tiempo** está abierto: el **tiempo de inyección** o «ancho de pulso», de 2 a 15 milisegundos.

## Tres tipos de inyección
| Tipo | Dónde inyecta | Época | Características |
|---|---|---|---|
| **Monopunto** (TBI) | Un inyector en el cuerpo de aceleración, como un carburador | Años 80–90 | Sencilla, poco precisa |
| **Multipunto** (MPI, indirecta) | Un inyector por cilindro, en el múltiple, justo antes de la válvula de admisión | Desde los 90 | Precisa, fiable, muy común |
| **Directa** (GDI) | Un inyector por cilindro, **dentro de la cámara** | Desde los 2000 | Más eficiente, alta presión (100–350 bar) |

Algunos motores modernos combinan **inyección directa e indirecta** para tener lo mejor de ambas: eficiencia y válvulas limpias.

## Cómo decide la ECU
1. **Mide el aire** que entra: con el sensor **MAF** (masa de aire) o calculándolo con el sensor **MAP** (presión del múltiple), las rpm y la temperatura del aire.
2. **Calcula** el combustible para tener una mezcla de unos 14,7 : 1 (λ = 1).
3. **Corrige** según la temperatura del motor (más en frío), la posición del acelerador (más al acelerar de golpe), el voltaje de la batería (el inyector abre más lento con poco voltaje) y otros datos.
4. **Comprueba** con el sensor de oxígeno del escape y corrige de nuevo (lazo cerrado, lección [6.8](#/leccion/6.8)).

## Inyección secuencial
En la mayoría de los motores multipunto actuales, cada inyector se abre **en el momento justo** de la admisión de su cilindro (secuencial), y no todos a la vez.

## El talón de Aquiles de la inyección directa
Como el combustible ya no pasa por las válvulas de admisión, estas no se «lavan», y los vapores de aceite del cárter (ventilación PCV) dejan **carbón** en ellas. Con los años puede haber tirones, ralentí inestable y pérdida de potencia. Se soluciona con una limpieza en el taller (por ejemplo, con chorro de cáscara de nuez) y se previene con buen aceite y algún viaje largo de vez en cuando.

## Inyectores sucios
Con combustible de mala calidad, los inyectores pueden taparse parcialmente o gotear: el chorro deja de ser un rocío fino. Los síntomas son ralentí inestable, fallos de encendido y más consumo. Las gasolinas con buenos aditivos ayudan a prevenirlo.`,
      asi: `En un motor multipunto verás el **riel de inyectores**: un tubo metálico o plástico sobre el múltiple de admisión con un conector eléctrico por cada inyector. En uno de inyección directa, los inyectores están en la cabeza, cerca de las bujías, y hay una **bomba de alta presión** movida por el árbol de levas. Con el motor encendido, si apoyas (con cuidado) el mango de un desarmador largo sobre un inyector y el otro extremo en tu oreja, oirás su «tic-tic-tic».`,
      ej: `**¿Cuánto rocía un inyector?** Un motor de 4 cilindros consume 6 L/h en carretera girando a 2500 rpm.
1. Cada cilindro inyecta una vez cada 2 vueltas: 2500 / 2 = 1250 inyecciones por minuto por cilindro.
2. Con 4 cilindros: 5000 inyecciones por minuto = 300 000 por hora.
3. Cada inyección: 6000 mL / 300 000 = **0,02 mL** (20 microlitros), menos que una gota de agua. Con esa precisión trabaja un inyector.`,
      prac: { s:"v", t:"Identifica tu tipo de inyección", tiempo:"15 min", h:"Ficha técnica, lámpara.", seg:"Motor apagado y frío para la inspección visual. Para escuchar los inyectores, mantén las manos lejos de la banda y del ventilador.", pasos:["Busca en la ficha técnica si tu motor tiene inyección multipunto, directa o ambas.", "Localiza el riel de inyectores o los inyectores en la cabeza.", "Cuenta los conectores de los inyectores: debe haber uno por cilindro.", "Opcional: con el motor en ralentí y con un ayudante, escucha el tic de un inyector con un desarmador largo apoyado en él (lejos de la banda)."], obs:"Sabes qué tipo de inyección tienes y dónde están los inyectores.", alt:"Observa en la simulación [S7](#/simulacion/S7) cómo cambia el tiempo de inyección con el acelerador.", sim:"S7" },
      mitos: ["«Los aditivos limpia-inyectores arreglan cualquier falla.» Pueden ayudar con suciedad leve; un inyector dañado hay que limpiarlo en un banco de pruebas o cambiarlo.", "«La inyección directa gasta más porque inyecta a alta presión.» Al contrario: es más eficiente.", "«Un carro con inyección no necesita calentar nada.» Basta con arrancar y manejar suave unos minutos; la ECU enriquece en frío automáticamente."],
      taller: `La limpieza de inyectores en banco de pruebas y la limpieza de válvulas de admisión en motores de inyección directa son trabajos de taller. Si hueles gasolina en el motor, puede haber una fuga en el riel o en un empaque de inyector: es 🔴, no arranques.`,
      res: ["El inyector es una válvula eléctrica; el tiempo de apertura dosifica el combustible.", "Monopunto: un inyector; multipunto: uno por cilindro en el múltiple; directa: dentro de la cámara.", "La ECU mide el aire, calcula el combustible, corrige y comprueba con el sensor de oxígeno.", "La inyección directa es más eficiente, pero acumula carbón en las válvulas.", "Los inyectores sucios causan ralentí inestable y más consumo."],
      q: [
        { t:"om", p:"¿Qué determina cuánto combustible entrega un inyector?", o:["El tiempo que permanece abierto", "El color del combustible", "La presión de las llantas", "La velocidad del ventilador"], c:0, e:"La ECU controla el ancho del pulso eléctrico." },
        { t:"om", p:"¿Dónde inyecta una inyección directa?", o:["Dentro de la cámara de combustión", "En el filtro de aire", "En el tanque", "En el escape"], c:0, e:"A presiones de 100 a 350 bar." },
        { t:"vf", p:"La inyección directa tiende a acumular carbón en las válvulas de admisión.", c:true, e:"El combustible ya no las lava." },
        { t:"om", p:"¿Qué sensor mide directamente la masa de aire que entra?", o:["El MAF", "El de temperatura del aceite", "El de velocidad", "El TPMS"], c:0, e:"MAF significa sensor de flujo de masa de aire." },
        { t:"om", p:"¿Qué ventaja tiene la inyección sobre el carburador?", o:["Dosifica con mucha más precisión", "No necesita combustible", "No necesita aire", "No usa electricidad"], c:0, e:"Menos consumo, menos emisiones y mejor arranque." }
      ]
    },
    {
      id: "5.4", t: "Inyección diésel", min: 40,
      d: "Bomba rotativa, inyector-bomba, common rail; presiones de más de 1500 bar; peligro de los chorros a alta presión.",
      preg: "Un chorro de diésel a 2000 bar puede atravesar la piel. ¿Por qué necesita un diésel presiones tan altas?",
      obj: ["Explicar por qué el diésel necesita alta presión de inyección.", "Comparar los sistemas de inyección diésel.", "Conocer los riesgos y cuidados del sistema."],
      txt: `En un diésel el combustible se inyecta **directamente en el aire caliente** de la cámara en el último instante, y debe mezclarse y quemarse en milésimas de segundo. Para lograrlo, hay que pulverizarlo en **gotas finísimas**: cuanto más pequeñas, mejor se queman y menos humo y hollín producen. Eso exige presiones enormes.

## La evolución
| Sistema | Presión típica | Época | Características |
|---|---|---|---|
| **Bomba en línea** | 200–600 bar | Camiones y pickups antiguas | Mecánica, muy robusta, ruidosa |
| **Bomba rotativa (distribuidora)** | 400–1000 bar | Años 80–2000 | Mecánica o con control electrónico parcial |
| **Inyector-bomba** | hasta 2000 bar | Años 90–2000 | Cada inyector tiene su propia bomba movida por el árbol de levas |
| **Common rail (riel común)** | 1600–2700 bar | Desde finales de los 90 | Una bomba llena un riel a altísima presión; inyectores electrónicos |

## El common rail
Es el sistema de casi todos los diésel modernos:
1. Una **bomba de baja presión** lleva el diésel desde el tanque, a través del **filtro con separador de agua**.
2. Una **bomba de alta presión**, movida por el motor, lo comprime y lo envía al **riel**, un tubo grueso de acero que sirve de acumulador.
3. Un **sensor de presión** del riel informa a la ECU, que regula la presión con una válvula.
4. Los **inyectores** (de solenoide o **piezoeléctricos**, muy rápidos) se abren cuando la ECU lo ordena.

Su gran ventaja es que la presión no depende de las rpm, y la ECU puede dar **varias inyecciones por ciclo**: una **preinyección** pequeña que hace más suave y silenciosa la combustión, la **inyección principal** y **postinyecciones** que ayudan a limpiar los gases y a regenerar el filtro de partículas.

## El enemigo número uno: el agua y la suciedad
Las tolerancias de la bomba y los inyectores son de **micras**. Una partícula o una gota de agua puede rayarlos y arruinarlos. Por eso:
- Hay que **purgar el agua** del filtro con la frecuencia del manual (muchos tienen un testigo).
- Cambiar el **filtro de combustible** a tiempo.
- Cargar en gasolineras confiables.
- **Nunca** cargar gasolina: no lubrica y destroza la bomba de alta presión.

## Peligro 🔴
- Un chorro de diésel a alta presión puede **perforar la piel** e inyectar combustible en el cuerpo: es una emergencia médica grave aunque la herida parezca pequeña.
- Con el motor encendido **nunca** aflojes una línea de alta presión ni acerques las manos a una posible fuga. Aun apagado, el riel puede conservar presión un tiempo.
- El trabajo en el sistema de alta presión es solo para talleres especializados en diésel.`,
      asi: `Si tienes un diésel, localiza el **filtro de combustible** (suele tener un tornillo o válvula de purga abajo y, a veces, un sensor de agua con cable) y busca en el manual cada cuánto se purga y se cambia. Verás también el **riel**: un tubo grueso de acero del que salen tubos delgados (de alta presión) hacia cada inyector. Míralo sin tocarlo con el motor encendido.`,
      ej: `**El costo de un descuido.** Una van de reparto diésel carga en una estación con combustible contaminado con agua. A los pocos días el motor tironea y se enciende el testigo de agua en el combustible. El conductor lo ignora. Una semana después la bomba de alta presión se daña y manda partículas metálicas a los inyectores: la reparación cuesta lo mismo que varios años de mantenimiento. Purgar el filtro cuando se encendió el testigo habría costado unos minutos.`,
      prac: { s:"v", t:"Revisa el filtro de un diésel (solo inspección)", tiempo:"10 min", h:"Manual del vehículo diésel, lámpara.", seg:"Motor apagado. No aflojes ningún tubo del sistema de alta presión.", pasos:["Localiza el filtro de combustible y su purgador de agua.", "Busca en el manual el intervalo de purga y de cambio del filtro.", "Comprueba si el tablero tiene testigo de agua en el combustible (gota en un filtro).", "Anota los intervalos en [Mi garaje](#/garaje)."], obs:"Sabes cada cuánto purgar y cambiar el filtro de tu diésel.", alt:"Busca el manual en línea de una pickup diésel común y anota esos intervalos." },
      mitos: ["«Los diésel antiguos aguantan cualquier combustible.» Son más tolerantes que los common rail, pero el agua y la suciedad también los dañan.", "«Se puede revisar una fuga del riel pasando la mano.» Jamás: el chorro puede perforar la piel.", "«Un aditivo arregla los inyectores dañados.» Un inyector desgastado se repara o se cambia en un taller especializado."],
      taller: `Lleva tu diésel al taller si: se enciende el testigo de agua en el combustible y no sabes purgar el filtro, el motor tironea o echa humo negro o blanco, cuesta arrancar o huele a diésel en el motor. Si alguna vez un chorro de combustible te golpea la piel, **acude a urgencias** aunque la herida parezca mínima.`,
      res: ["El diésel necesita presiones altísimas para pulverizar el combustible.", "Ha evolucionado de bombas en línea y rotativas al common rail.", "El common rail permite varias inyecciones por ciclo, con menos ruido y emisiones.", "El agua y la suciedad destruyen bomba e inyectores: purga y cambia el filtro.", "Los chorros a alta presión perforan la piel: el sistema es 🔴."],
      q: [
        { t:"om", p:"¿Por qué el diésel inyecta a presiones tan altas?", o:["Para pulverizar el combustible en gotas finísimas que se quemen rápido", "Para enfriar el motor", "Para cargar la batería", "Por seguridad"], c:0, e:"Gotas más finas = mejor combustión y menos humo." },
        { t:"om", p:"¿Qué es el common rail?", o:["Un riel común que acumula combustible a alta presión para todos los inyectores", "Una banda de distribución", "Un tipo de llanta", "Un filtro de aire"], c:0, e:"La presión no depende de las rpm." },
        { t:"vf", p:"Un chorro de diésel a alta presión puede perforar la piel y es una emergencia médica.", c:true, e:"Aunque la herida parezca pequeña, acude a urgencias.", critica:true },
        { t:"om", p:"¿Para qué sirve la preinyección?", o:["Para hacer la combustión más suave y silenciosa", "Para apagar el motor", "Para limpiar el parabrisas", "Para medir el aceite"], c:0, e:"Una pequeña inyección antes de la principal reduce el golpeteo." },
        { t:"om", p:"Se enciende el testigo de agua en el combustible de un diésel. ¿Qué haces?", o:["Purgar el filtro lo antes posible", "Ignorarlo", "Cargar gasolina", "Acelerar a fondo"], c:0, e:"El agua daña la bomba y los inyectores." }
      ]
    },
    {
      id: "5.5", t: "Admisión de aire", min: 35,
      d: "Filtro, ductos, sensor MAF, cuerpo de aceleración (mariposa) y múltiple de admisión.",
      preg: "Tu motor respira unos 12 000 litros de aire por cada litro de gasolina. ¿Qué pasa si ese aire viene con polvo?",
      obj: ["Describir el recorrido del aire hasta los cilindros.", "Explicar la importancia del filtro de aire.", "Reconocer fallas del sistema de admisión."],
      txt: `El sistema de **admisión** lleva el aire limpio y medido hasta cada cilindro. Su recorrido típico es:

> **Toma de aire → caja y filtro de aire → sensor MAF → ducto → (turbo e intercooler) → cuerpo de aceleración → múltiple de admisión → válvulas de admisión → cilindros**

## La toma de aire y el filtro
La toma suele estar detrás de la parrilla o en una salpicadera, buscando **aire fresco** (el aire frío es más denso y tiene más oxígeno). El **filtro de aire** es de papel plisado (a veces de algodón aceitado o espuma) y atrapa polvo, arena e insectos.

¿Por qué es tan importante? El polvo contiene **sílice**, que es abrasivo como una lija. Si entra al motor, raya los cilindros, los anillos y las válvulas: el motor empieza a quemar aceite y pierde compresión. Un filtro roto o mal colocado puede dañar un motor en pocos miles de kilómetros en caminos de tierra.

Un filtro **muy sucio** restringe el paso del aire: en los motores con inyección moderna, el efecto principal es **menos potencia** (la ECU mide el aire y ajusta el combustible); en los de carburador, además, la mezcla se enriquece y sube el consumo. Se revisa en cada servicio y se cambia según el manual (normalmente cada 15 000–30 000 km, mucho antes en caminos polvorientos).

## El sensor MAF
Justo después del filtro está, en muchos carros, el **sensor de flujo de masa de aire (MAF)**: un hilo o película caliente que se enfría con el aire que pasa; cuanto más aire, más corriente necesita para mantenerse caliente, y esa corriente es la señal. Es delicado: nunca lo toques y límpialo solo con limpiador específico para MAF. Otros carros no tienen MAF y calculan el aire con un sensor **MAP** de presión en el múltiple.

## El cuerpo de aceleración
Contiene la **mariposa**. En los carros modernos es **electrónica** (*drive by wire*): el pedal tiene un sensor y la ECU mueve la mariposa con un pequeño motor. Con los años se ensucia con hollín de los vapores de aceite y el ralentí se vuelve inestable; se limpia con un limpiador específico (con el motor apagado y siguiendo el manual).

## El múltiple de admisión
Reparte el aire a cada cilindro. Su forma y la longitud de sus conductos influyen en la potencia. Algunos tienen **conductos de longitud variable** o aletas que se mueven según las rpm. Una **toma de aire falsa** (un empaque del múltiple o una manguera de vacío rota) deja entrar aire que el MAF no mide: mezcla pobre, ralentí inestable, silbidos y el código [P0171](#/obd/P0171).`,
      asi: `Abre la caja del filtro de aire (normalmente con unos broches o tornillos), saca el filtro y míralo contra la luz: si casi no pasa luz o está negro, toca cambiarlo. Fíjate en la **flecha** o en la forma del filtro para volver a colocarlo en la posición correcta, y en que la caja cierre bien en todo su borde.`,
      ej: `**Polvo y kilómetros.** Un taxista que trabaja en calles de terracería cambia el filtro de aire «cuando le toca» según el plan normal: cada 30 000 km. A los 20 000 km el filtro está tan tapado que el motor pierde potencia en las subidas. Para su uso **severo**, el manual indica revisarlo cada 5 000 km y cambiarlo cuando haga falta. Un filtro cuesta poco; un motor con los cilindros rayados por el polvo, muchísimo.`,
      prac: { s:"v", t:"Revisa el filtro de aire", tiempo:"15 min", h:"Destornillador si la caja tiene tornillos, lámpara.", seg:"Motor apagado y frío. No arranques el motor sin el filtro.", pasos:["Localiza la caja del filtro y abre sus broches o tornillos.", "Saca el filtro fijándote en su posición.", "Míralo contra la luz y revisa si está roto o deformado.", "Limpia con un trapo húmedo el polvo de la caja (no soples hacia el ducto del motor).", "Coloca el filtro (o uno nuevo) en la misma posición y cierra la caja en todo su borde."], obs:"El filtro está bien asentado y la caja cerrada sin huecos.", alt:"Observa fotos de filtros nuevos y usados y compara." },
      mitos: ["«Sopletear el filtro de papel con aire lo deja como nuevo.» Puede abrir poros invisibles en el papel y dejar pasar polvo. Si está sucio, mejor cambiarlo.", "«Un filtro deportivo da muchos caballos.» En un motor de serie la ganancia suele ser mínima; si filtra peor, puede dañar el motor.", "«El sensor MAF se limpia con cualquier limpiador.» Solo con limpiador específico para MAF: otros lo dañan."],
      taller: `Si notas silbidos en ralentí, el motor se acelera solo o tiembla, o aparece P0171, puede haber una toma de aire falsa. Un taller la encuentra con una **prueba de humo**. Si la caja del filtro está rota o el filtro fuera de lugar, arréglalo antes de manejar por caminos de tierra.`,
      res: ["El aire pasa por el filtro, el MAF, el cuerpo de aceleración y el múltiple hasta los cilindros.", "El polvo es abrasivo: un filtro roto puede dañar el motor.", "El MAF mide la masa de aire y es delicado.", "La mariposa electrónica se ensucia y se limpia con limpiador específico.", "Una toma de aire falsa causa mezcla pobre y ralentí inestable."],
      q: [
        { t:"om", p:"¿Por qué el polvo es tan dañino para el motor?", o:["Contiene sílice abrasiva que raya cilindros y anillos", "Porque es inflamable", "Porque es eléctrico", "No es dañino"], c:0, e:"Actúa como una lija dentro del motor." },
        { t:"om", p:"¿Cómo se limpia el sensor MAF?", o:["Solo con limpiador específico para MAF, sin tocarlo", "Con un cepillo de alambre", "Con agua y jabón", "Con aire a presión fuerte"], c:0, e:"El hilo o película es muy delicado." },
        { t:"vf", p:"Una toma de aire falsa deja entrar aire que el MAF no mide y empobrece la mezcla.", c:true, e:"Puede dar el código P0171." },
        { t:"ord", p:"Ordena el recorrido del aire en un motor aspirado:", o:["Toma de aire", "Filtro de aire", "Sensor MAF", "Cuerpo de aceleración", "Múltiple de admisión", "Válvula de admisión"], e:"Así llega el aire limpio y medido a cada cilindro." },
        { t:"om", p:"Manejas en caminos de tierra. ¿Qué haces con el filtro de aire?", o:["Revisarlo con más frecuencia (uso severo)", "Quitarlo para que respire mejor", "Cambiarlo cada 100 000 km", "Nada"], c:0, e:"En polvo se tapa mucho antes." }
      ]
    },
    {
      id: "5.6", e: true, t: "El turbocompresor", min: 40,
      d: "Turbina y compresor movidos por los gases de escape, presión de soplado, válvula de alivio, lag, enfriamiento y cuidados.",
      preg: "El eje de un turbo gira a más de 150 000 rpm, al rojo vivo por un lado y con aire fresco por el otro. ¿Qué lo mantiene vivo?",
      obj: ["Explicar cómo funciona un turbocompresor.", "Describir la función de la válvula de alivio y el intercooler.", "Aplicar los cuidados que alargan la vida del turbo."],
      txt: `El **turbocompresor** aprovecha la energía de los gases de escape, que de otra forma se perdería, para meter más aire al motor.

## Sus dos mitades
- **Turbina (lado caliente):** los gases de escape, a 700–1000 °C, salen del múltiple y hacen girar una rueda de álabes, como el viento mueve un molino.
- **Compresor (lado frío):** en el otro extremo del mismo eje hay otra rueda que aspira aire del filtro y lo **comprime** hacia el motor.
- **Eje y cojinetes:** unen las dos ruedas y giran a **100 000–250 000 rpm**, apoyados en cojinetes lubricados por el **aceite del motor** (y, en muchos, enfriados también por el refrigerante).

{{dia:turbo|El aire pasa por el compresor y el intercooler; los gases de escape mueven la turbina.}}

## La presión de soplado
Se mide en bar por encima de la presión atmosférica. Un carro moderno suele soplar entre **0,5 y 1,5 bar**. Más presión = más aire = más combustible = más potencia… y más esfuerzo para el motor.

## La válvula de alivio (*wastegate*)
Si el turbo siguiera acelerando sin control, la presión subiría hasta romper el motor. La **válvula de alivio** abre un paso para que parte de los gases de escape **rodeen la turbina** cuando se alcanza la presión deseada. La controla la ECU con un actuador o un solenoide. Muchos turbos de diésel usan, en cambio, **geometría variable (VGT)**: unas aletas que cambian el ángulo con que los gases golpean la turbina.

## El intercooler
Al comprimirse, el aire se **calienta** (puede pasar de 100 °C), y el aire caliente es menos denso y favorece la detonación. El **intercooler** es un radiador (aire-aire, al frente del carro, o aire-agua) que enfría el aire comprimido antes de que entre al motor.

## La válvula de descarga (*blow-off*)
Cuando sueltas el acelerador de golpe, la mariposa se cierra, pero el turbo sigue soplando: el aire choca contra la mariposa. Una válvula de descarga libera esa presión (el famoso «pssst»).

## El retraso (*turbo lag*)
A bajas rpm hay pocos gases y el turbo tarda una fracción de segundo en acelerar. Los turbos modernos, más pequeños y ligeros, casi lo han eliminado.

## Cómo cuidar un turbo
1. **Aceite** de la especificación del fabricante y cambios **a tiempo**: el aceite viejo se carboniza en los cojinetes calientes.
2. **No exigirlo en frío**: espera a que el aceite se caliente (unos minutos de manejo suave).
3. **No apagarlo de golpe tras exigirlo** (subida fuerte, autopista, remolque): maneja suave el último minuto o déjalo 30–60 s en ralentí para que el aceite enfríe los cojinetes.
4. **Filtro de aire** en buen estado: una partícula que golpea el compresor a 150 000 rpm rompe los álabes.

Pruébalo todo en la simulación [S6](#/simulacion/S6).`,
      asi: `En un motor turbo, sigue el ducto desde el filtro de aire: llegarás al **turbo**, una carcasa con forma de caracol pegada al múltiple de escape (cubierta con un escudo térmico). De él sale una manguera gruesa hacia el **intercooler** (detrás de la defensa delantera) y de ahí otra hacia el cuerpo de aceleración. Con el motor frío, apriétalas suavemente: no deben estar flojas ni tener aceite por fuera.`,
      ej: `**Un síntoma clásico.** El carro turbo de Raúl de repente «no jala», hace un silbido raro al acelerar y se enciende el Check Engine con el código [P0299](#/obd/P0299) (presión del turbo baja). Con el motor frío revisa las mangueras: la que va del intercooler al motor se zafó de su abrazadera. La vuelve a colocar y aprieta la abrazadera. El carro recupera la fuerza. Antes de pensar que el turbo está roto, siempre conviene revisar las mangueras.`,
      prac: { s:"v", t:"Revisa mangueras del turbo y prueba la simulación", tiempo:"15 min", h:"Lámpara, la simulación S6.", seg:"Motor **frío**: el turbo y el escape pasan de 600 °C con el motor caliente.", pasos:["Si tu motor es turbo, localiza el turbo, el intercooler y las mangueras de presión.", "Con el motor frío, comprueba que las abrazaderas estén firmes y que no haya aceite fuera de las mangueras.", "En la simulación [S6](#/simulacion/S6), sube las rpm y el acelerador y observa la presión y la válvula de alivio.", "Marca «manguera de presión rota» y observa el síntoma."], obs:"Entiendes la relación entre gases, presión y potencia, y cómo se ve una fuga.", sim:"S6" },
      mitos: ["«Hay que esperar 5 minutos en ralentí antes de apagar un turbo.» Basta con manejar suave el último minuto o 30–60 s en ralentí tras exigirlo.", "«El humo azul siempre es el turbo.» También pueden ser los anillos o los sellos de válvulas; un taller lo distingue.", "«Subir la presión del turbo es gratis.» Aumenta los esfuerzos en pistones, bielas, junta de cabeza y transmisión."],
      taller: `Lleva el carro al taller si hay humo azul abundante, aceite dentro de las mangueras del intercooler, un silbido metálico agudo que crece con las rpm o pérdida de potencia que no se resuelve con las mangueras. Un turbo dañado puede soltar piezas dentro del motor.`,
      res: ["El turbo usa los gases de escape para mover un compresor que mete aire a presión.", "La válvula de alivio limita la presión; los diésel usan a menudo geometría variable.", "El intercooler enfría el aire comprimido.", "El turbo gira a más de 100 000 rpm lubricado por el aceite del motor.", "Cuídalo con buen aceite, sin exigirlo en frío ni apagarlo de golpe tras un esfuerzo."],
      q: [
        { t:"om", p:"¿Qué hace la válvula de alivio (wastegate)?", o:["Desvía gases de la turbina para limitar la presión", "Enfría el aceite", "Inyecta combustible", "Enciende la mezcla"], c:0, e:"Protege al motor de una presión excesiva." },
        { t:"om", p:"¿Para qué sirve el intercooler?", o:["Para enfriar el aire comprimido", "Para calentar el motor", "Para filtrar el aceite", "Para cargar la batería"], c:0, e:"El aire frío es más denso." },
        { t:"vf", p:"Conviene no exigir un motor turbo con el aceite todavía frío.", c:true, e:"El aceite frío lubrica peor los cojinetes del turbo." },
        { t:"om", p:"El carro turbo pierde fuerza y aparece P0299. ¿Qué revisas primero?", o:["Las mangueras y abrazaderas del sistema de presión", "La presión de las llantas", "El líquido de frenos", "Los limpiadores"], c:0, e:"Una manguera suelta deja escapar el aire a presión." },
        { t:"om", p:"¿Qué lubrica los cojinetes del turbo?", o:["El aceite del motor", "La gasolina", "El refrigerante solo", "La grasa de las ruedas"], c:0, e:"Por eso el aceite debe ser de calidad y cambiarse a tiempo." }
      ]
    },
    {
      id: "5.7", t: "Supercargador e intercooler", min: 30,
      d: "Compresor movido por banda; por qué enfriar el aire da más potencia.",
      preg: "Algunos muscle cars tienen una «caja» que sale del cofre y chilla al acelerar. ¿Qué es?",
      obj: ["Explicar cómo funciona un supercargador.", "Compararlo con el turbo.", "Calcular el efecto de enfriar el aire de admisión."],
      txt: `El **supercargador** (compresor mecánico, *supercharger*) también mete aire a presión al motor, pero en lugar de moverlo los gases de escape, lo mueve una **banda** (o engranes) conectada al **cigüeñal**. Por eso gira siempre en proporción a las rpm del motor.

## Tipos
- **De lóbulos (Roots):** dos rotores con forma de lóbulos que empujan el aire. Es el clásico que sobresale del cofre en los muscle cars y en los dragsters. Da presión desde muy bajas rpm.
- **De tornillo (doble tornillo):** dos rotores helicoidales que comprimen el aire dentro de la carcasa; más eficiente que el Roots.
- **Centrífugo:** se parece al compresor de un turbo, pero movido por banda. Su presión crece mucho con las rpm.
- **Eléctrico:** algunos motores modernos usan un pequeño compresor eléctrico (con sistema de 48 V) que ayuda mientras el turbo «despierta».

## Supercargador frente a turbo
| | Supercargador | Turbo |
|---|---|---|
| Lo mueve | El cigüeñal (banda) | Los gases de escape |
| Respuesta | **Inmediata**, sin retraso | Con un pequeño retraso a bajas rpm |
| Eficiencia | Menor: consume potencia del motor (10–20 % de lo que gana) | **Mayor**: aprovecha energía desperdiciada |
| Calor | Menos calor en el escape | Trabaja muy caliente |
| Sonido | Chillido característico | Silbido |
| Instalación como modificación | Más sencilla | Más compleja |

Algunos motores usan **los dos**: el supercargador para bajas rpm y el turbo para altas.

## Por qué enfriar el aire da más potencia
Los gases se expanden al calentarse: a mayor temperatura, menos **masa** de aire cabe en el mismo volumen. Y lo que importa para quemar combustible es la masa de oxígeno. La densidad del aire es inversamente proporcional a su temperatura **absoluta** (en kelvin = °C + 273).

Un supercargador o un turbo que sopla 0,8 bar puede calentar el aire a unos 110 °C. Si un **intercooler** lo baja a 45 °C:

> densidad a 45 °C / densidad a 110 °C = (110 + 273) / (45 + 273) = 383 / 318 ≈ **1,20**

Es decir, entra un **20 % más de aire** en cada cilindro, con la misma presión. Además, el aire frío reduce el riesgo de detonación.

## Otros trucos para enfriar el aire
- Tomas de aire frío lejos del motor.
- Intercoolers aire-agua con su propio pequeño radiador.
- En competencia, rociadores de agua o de metanol (no recomendados en la calle).`,
      asi: `Es poco común en carros de calle actuales, pero si ves un motor con un compresor encima del múltiple de admisión y una banda extra que lo mueve, es un supercargador. En muchos carros turbo, el intercooler se ve detrás de la parrilla inferior: un radiador más pequeño y delgado que el del refrigerante.`,
      ej: `**El costo de la potencia del supercargador.** Un V8 da 400 HP aspirado. Con un supercargador que sopla 0,6 bar con intercooler puede llegar a unos 560 HP: **+160 HP**. Pero el supercargador consume unos 40–60 HP para girar. Es decir, el motor produce en realidad unos 610 HP y entrega 560. En un turbo, esa energía viene de los gases de escape, que se iban a perder de todos modos.`,
      prac: { s:"v", t:"Calcula la ganancia del intercooler", tiempo:"10 min", h:"Papel y calculadora.", pasos:["Supón que el aire sale del compresor a 120 °C.", "Calcula cuánto más denso es si el intercooler lo enfría a 50 °C, a 40 °C y a 30 °C, con la fórmula (T1 + 273) / (T2 + 273).", "Convierte cada resultado en porcentaje de aire extra.", "Explica por qué los intercoolers grandes son populares en el tuning."], obs:"Enfriar de 120 a 40 °C da más o menos un 25 % más de aire.", alt:"Haz el cálculo con los valores del ejemplo." },
      mitos: ["«El supercargador es gratis porque no usa gases.» Consume potencia del motor para girar.", "«Un intercooler más grande siempre es mejor.» Ayuda a enfriar, pero alarga el recorrido del aire y puede aumentar el retraso.", "«El chillido del supercargador es una falla.» Es su sonido normal; un ruido metálico o de golpeteo sí indica un problema."],
      taller: `Un supercargador tiene su propio aceite o rodamientos sellados y una banda que se revisa como la de accesorios. Si chilla mucho más de lo normal o hace un ruido metálico, revisa la banda, el tensor y el estado del compresor.`,
      res: ["El supercargador mete aire a presión movido por una banda del cigüeñal.", "Responde al instante, pero consume potencia del motor.", "El turbo es más eficiente porque usa energía del escape.", "Enfriar el aire aumenta su densidad: más oxígeno en cada cilindro.", "Densidad relativa = (T1 + 273) / (T2 + 273)."],
      q: [
        { t:"om", p:"¿Qué mueve al supercargador?", o:["Una banda o engranes desde el cigüeñal", "Los gases de escape", "La batería siempre", "El viento"], c:0, e:"Por eso responde al instante." },
        { t:"om", p:"¿Qué desventaja tiene el supercargador frente al turbo?", o:["Consume potencia del motor para girar", "Tiene mucho retraso", "Necesita gasolina extra en el tanque", "No comprime el aire"], c:0, e:"Puede gastar 10–20 % de lo que gana." },
        { t:"vf", p:"El aire frío es más denso y contiene más oxígeno en el mismo volumen.", c:true, e:"Por eso se usa el intercooler." },
        { t:"num", p:"Si el aire pasa de 107 °C a 37 °C, ¿cuántas veces más denso queda? (usa T + 273)", r:1.226, tol:0.01, e:"(107 + 273) / (37 + 273) = 380 / 310 ≈ 1,23." },
        { t:"om", p:"¿Qué tipo de supercargador es el clásico que sobresale del cofre en los muscle cars?", o:["De lóbulos (Roots)", "Centrífugo", "Eléctrico", "De turbina"], c:0, e:"Sus dos rotores de lóbulos empujan el aire." }
      ]
    },
    {
      id: "5.8", t: "Fallas comunes del sistema de combustible", min: 35,
      d: "Bomba débil, filtro tapado, inyectores sucios, gasolina contaminada; síntomas.",
      preg: "El carro tironea en las subidas solo cuando el tanque está casi vacío. ¿Qué sospechas?",
      obj: ["Relacionar síntomas con fallas del sistema de combustible y admisión.", "Seguir un orden lógico de revisión.", "Saber qué hacer ante combustible contaminado."],
      txt: `Muchas fallas de motor que parecen complicadas vienen del sistema de combustible o de admisión. Este es un resumen de las más comunes, de la más fácil de revisar a la más complicada.

| Síntoma | Causas probables (en orden) | Qué revisar |
|---|---|---|
| **No arranca y no se oye el cebado de la bomba** | Fusible o relevador de la bomba; inmovilizador; bomba dañada | Fusibles (lección [14.5](#/leccion/14.5)), testigo del inmovilizador |
| **Gira pero no arranca, se oye el cebado** | Falta de chispa; presión de combustible baja; tanque vacío (aforador dañado) | ¿Hay combustible de verdad? Lee códigos |
| **Arranca y se apaga enseguida** | Presión baja; inmovilizador; toma de aire grande | Códigos OBD, mangueras de vacío |
| **Tironea o pierde fuerza en subidas o a alta velocidad** | Filtro de combustible tapado; bomba débil; filtro de aire muy sucio; turbo | Filtros; presión de combustible |
| **Tironea solo con poco combustible** | Bomba débil o sedimentos en el tanque | Cargar más combustible y observar |
| **Ralentí inestable, tirones leves** | Cuerpo de aceleración sucio; toma de aire falsa; inyector sucio | Limpieza, prueba de humo |
| **Consumo alto y humo negro** | Inyector que gotea; filtro de aire tapado; sensor (MAF, temperatura, O₂) | Códigos, ajustes de combustible |
| **Cascabeleo** | Octanaje bajo; carbón; mezcla pobre | Tipo de gasolina, códigos |
| **Olor a gasolina** | Fuga en líneas, riel, inyector o tanque; tapón | 🔴 **No arranques** |

## Combustible contaminado o equivocado
- **Agua en la gasolina:** el motor tironea, se apaga o no arranca después de cargar. Hay que vaciar el tanque y cambiar el filtro.
- **Gasolina en un diésel o diésel en un carro de gasolina:** si te das cuenta en la gasolinera, **no arranques**. Si ya arrancaste y el motor empieza a fallar, detente lo antes posible y apágalo. Pide remolque.
- **Combustible viejo:** la gasolina se degrada en unos meses: pierde volátiles y forma gomas. En un carro (o una pickup clásica) que estuvo parado mucho tiempo, conviene vaciar el combustible viejo antes de arrancarlo.

## Orden lógico de revisión
1. ¿Hay combustible? (no confíes ciegamente en la aguja).
2. ¿Se oye el cebado de la bomba?
3. ¿Hay códigos OBD-II?
4. ¿Están bien el filtro de aire y las mangueras?
5. Después, pruebas de taller: presión de combustible, prueba de inyectores, prueba de humo.

## Prevención
- Carga en gasolineras confiables.
- No circules siempre en reserva.
- Cambia los filtros de aire y combustible según el plan.
- Si el carro va a estar parado meses, usa estabilizador de combustible o deja el tanque casi lleno (menos condensación).`,
      asi: `Anota en tu bitácora de [Mi garaje](#/garaje) dónde cargas y si aparece algún síntoma después de cargar: es la mejor forma de detectar combustible de mala calidad. Si tu carro estuvo parado varios meses, mira y huele un poco del combustible al cambiar el filtro (en el taller): la gasolina vieja huele a barniz.`,
      ej: `**Diagnóstico en orden.** El carro de Iván se apaga en una subida y vuelve a arrancar después de un rato. Siguiendo el orden: el tanque marca un cuarto (y es real, lo comprobó al cargar), la bomba se oye al cebar, no hay códigos. El filtro de aire está bien. En el taller miden la **presión de combustible**: en ralentí es correcta, pero en la subida cae a la mitad. Diagnóstico: **filtro de combustible tapado** (su carro lo tiene en la línea y nunca lo habían cambiado en 120 000 km).`,
      prac: { s:"v", t:"Resuelve tres casos de combustible", tiempo:"15 min", h:"La tabla de la lección y la simulación S19.", pasos:["Caso 1: no arranca y no se oye el cebado. Escribe qué revisarías en orden.", "Caso 2: tironea solo con el tanque en reserva. ¿Qué sospechas?", "Caso 3: después de cargar en una gasolinera nueva, el motor falla. ¿Qué haces?", "Compara tus respuestas con la tabla y con la simulación [Diagnóstico por síntomas](#/simulacion/S19)."], obs:"Tus respuestas siguen el orden de lo más sencillo a lo más complicado.", sim:"S19" },
      mitos: ["«Si no arranca, es la batería.» Si el motor gira con fuerza, la batería está bien: busca combustible o chispa.", "«La aguja nunca miente.» El aforador puede fallar: si dudas, carga unos litros.", "«Un aditivo arregla el agua en la gasolina.» Con mucha agua, hay que vaciar el tanque."],
      taller: `Las pruebas de **presión de combustible** y de **inyectores** se hacen en el taller con manómetros y equipo especial, porque implican abrir el sistema presurizado (🔴). Pide siempre que te muestren el filtro viejo o la medición.`,
      res: ["Revisa primero lo sencillo: combustible, cebado de la bomba y códigos.", "Tirones en subidas suelen ser filtro de combustible, bomba o filtro de aire.", "Ralentí inestable apunta a cuerpo de aceleración sucio o toma de aire falsa.", "Con el combustible equivocado, no arranques el motor.", "Olor a gasolina = no arrancar y llevar al taller."],
      q: [
        { t:"om", p:"El motor gira con fuerza al dar marcha pero no arranca. ¿Qué descartas primero?", o:["Que la batería esté descargada", "Que falte combustible", "Que falte chispa", "Que el filtro esté tapado"], c:0, e:"Si gira con fuerza, la batería está bien." },
        { t:"om", p:"El carro tironea solo cuando el tanque está casi vacío. ¿Qué sospechas?", o:["Bomba débil o sedimentos en el tanque", "Llantas bajas", "Frenos gastados", "Batería nueva"], c:0, e:"Con poco combustible, la bomba trabaja peor." },
        { t:"vf", p:"Si cargaste el combustible equivocado y te das cuenta antes de arrancar, lo mejor es no arrancar.", c:true, e:"Así no circula por la bomba ni los inyectores.", critica:true },
        { t:"om", p:"¿Cuál es el primer paso lógico ante un carro que no arranca?", o:["Comprobar que realmente hay combustible", "Cambiar la bomba", "Cambiar los inyectores", "Reprogramar la ECU"], c:0, e:"Siempre de lo más sencillo a lo más complicado." },
        { t:"om", p:"¿Qué le pasa a la gasolina guardada muchos meses?", o:["Se degrada y forma gomas", "Mejora su octanaje", "Se convierte en diésel", "No le pasa nada"], c:0, e:"Por eso conviene usar estabilizador o vaciarla en carros parados." }
      ]
    }
  ]
});
