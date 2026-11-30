// M15. Luces, confort y electrónica de seguridad
registrarModulo({
  id: "m15", n: 15, nivel: 4, t: "Luces, confort y electrónica de seguridad", quizMin: 25, quizN: 15,
  obj: "Explicar la iluminación, los accesorios eléctricos, la red CAN y los sistemas de seguridad activa y pasiva.",
  acts: ["Revisar todas las luces con ayuda de otra persona (lección 15.1).", "Verificar que el testigo de la bolsa de aire se encienda y se apague al arrancar (lección 15.4).", "Ajustar bien la cabecera y el cinturón de cada ocupante (lección 15.4)."],
  sims: [], calcs: [],
  eval: "Quiz de módulo de 15 preguntas (25 min), con preguntas críticas sobre bolsas de aire y sillas infantiles. Se aprueba con el 70 %.",
  extra: [
    { t:"om", p:"¿Dónde debe ir una silla infantil orientada hacia atrás?", o:["Nunca frente a una bolsa de aire frontal activada", "Siempre en el asiento del copiloto", "En la cajuela", "En las piernas de un adulto"], c:0, e:"La bolsa de aire puede herir gravemente al bebé.", lec:"15.4", critica:true },
    { t:"vf", p:"Los sistemas de asistencia (ADAS) permiten manejar sin prestar atención.", c:false, e:"Son ayudas; la responsabilidad es del conductor.", lec:"15.5" }
  ],
  lecciones: [
    {
      id: "15.1", t: "Iluminación", min: 35,
      d: "Halógeno, xenón (HID) y LED; legalidad; alinear los faros contra una pared; faros opacos.",
      preg: "De noche, unos faros opacos o mal alineados pueden reducir a la mitad la distancia que ves. ¿Cómo están los tuyos?",
      obj: ["Distinguir las tecnologías de iluminación.", "Conocer las luces que debe tener un carro.", "Revisar y alinear los faros de forma básica."],
      txt: `## Las luces del carro
| Luz | Función |
|---|---|
| **Bajas (de cruce)** | Iluminar sin deslumbrar: con un corte horizontal que baja del lado del tráfico contrario |
| **Altas (de carretera)** | Máximo alcance; solo sin tráfico de frente ni carro delante cerca |
| **De posición (cuartos)** | Que te vean, no para ver |
| **Diurnas (DRL)** | Que te vean de día; no iluminan detrás ni sirven de noche |
| **Direccionales e intermitentes** | Indicar maniobras o una emergencia |
| **De freno y tercera luz de freno** | Avisar que frenas |
| **De reversa** | Avisar e iluminar al retroceder |
| **Antiniebla delanteras y trasera** | Solo con niebla o lluvia intensa (la trasera deslumbra si se usa sin niebla) |
| **De placa e interiores** | Obligatoria la de placa; las interiores para la cabina |

## Las tecnologías
- **Halógenas:** un filamento de tungsteno dentro de una ampolleta con gas halógeno. Baratas y fáciles de cambiar; luz amarillenta; duran unas 500–1000 horas. Consumen 55–65 W cada una.
- **Xenón (HID):** un arco eléctrico entre dos electrodos en una ampolleta con gas. Mucha más luz y más blanca, consumen menos. Necesitan un **balastro** de alto voltaje (más de 20 000 V al encender 🔴: no se manipulan con la luz encendida) y, por ley en muchos países, **lavafaros** y **nivelación automática**.
- **LED:** diodos que dan mucha luz con poco consumo y duran muchísimo (a menudo toda la vida del carro). Los faros LED de fábrica están diseñados como un conjunto: cuando fallan, a veces se cambia el módulo completo. Los **LED matriciales o adaptativos** apagan zonas del haz para no deslumbrar a los demás.

> **Kits de LED o xenón «universales» en faros halógenos:** el reflector del faro halógeno está diseñado para la posición exacta de un filamento. Una fuente distinta dispersa la luz, **deslumbra** a los demás y puede iluminar peor el camino. En muchos países es **ilegal** y no pasa la inspección técnica. Si quieres mejorar, usa ampolletas halógenas homologadas de mayor rendimiento o faros completos homologados.

## Faros opacos
El plástico (policarbonato) de los faros se pone **amarillento y opaco** con el sol. Puede reducir la luz útil más de un 50 %. Se puede **pulir** con kits de restauración (lijado al agua fino, pulido y, muy importante, una **capa protectora UV**: sin ella se vuelven a opacar en meses) o cambiar el faro.

## Alinear los faros
Unos faros mal alineados deslumbran o iluminan demasiado cerca. Prueba básica:
1. Carro en piso plano, con las llantas a la presión correcta y el tanque a la mitad, a unos **7,5 m** de una pared plana (o la distancia del manual).
2. Enciende las bajas: el **corte** de la luz (la línea entre luz y oscuridad) debe quedar un poco **por debajo de la altura** del centro del faro (normalmente unos 5–10 cm a esa distancia, según el manual) y nivelado.
3. Muchos faros tienen **tornillos de ajuste**; otros tienen una **ruedita de nivelación** en el tablero que se ajusta según la carga.
La alineación fina se hace en el taller o en la inspección técnica con un regloscopio.

## Cambiar un foco
Muchos focos se cambian desde atrás del faro o en la calavera, sin herramientas (lección [18.7](#/leccion/18.7)). **No toques el vidrio de un foco halógeno con los dedos**: la grasa de la piel crea un punto caliente y el foco se funde antes.`,
      asi: `De noche, estaciona frente a una pared o una puerta de garaje y enciende las bajas: observa el corte de la luz, si es parejo en los dos faros y si los faros están opacos. Con alguien afuera, prueba todas las luces: bajas, altas, posición, direccionales, intermitentes, freno, reversa, antiniebla y placa.`,
      ej: `**Faros restaurados.** Los faros de un carro de 9 años están amarillos y opacos; de noche, su dueño apenas ve las líneas del camino. Con un kit de restauración (lija al agua 800, 1500 y 3000, pulidor y laca UV) recupera la transparencia en una hora por faro. La diferencia de noche es enorme. Sin la laca UV, en 6 meses habrían vuelto a opacarse.`,
      prac: { s:"v", t:"Revisa todas las luces y el corte de las bajas", tiempo:"15 min", h:"Un ayudante, una pared plana para la prueba nocturna.", seg:"Carro estacionado con freno de mano; el ayudante fuera del paso del carro.", pasos:["Con el ayudante afuera, enciende cada luz y anota las que no funcionen.", "Pisa el freno y mete reversa (con el motor apagado y en contacto, o con el freno pisado) para revisar esas luces.", "De noche, frente a una pared, observa si el corte de las bajas es parejo y no apunta hacia arriba.", "Revisa si los faros están opacos o amarillos."], obs:"Todas las luces funcionan y el corte de las bajas es parejo.", alt:"Usa el reflejo en la ventana de un negocio de noche para ver las luces traseras." },
      mitos: ["«Un kit de LED en el faro halógeno ilumina más.» Puede dispersar la luz, deslumbrar y ser ilegal.", "«Las luces diurnas sirven para manejar de noche.» No iluminan bien y a menudo no encienden las traseras.", "«Las antiniebla traseras ayudan siempre.» Sin niebla deslumbran al de atrás."],
      taller: `Lleva el carro a alinear los faros después de cambiarlos, de un golpe al frente o si te hacen cambios de luces otros conductores. Los faros de xenón y LED con fallas requieren un taller: el xenón trabaja con alto voltaje 🔴.`,
      res: ["Las bajas iluminan sin deslumbrar; las altas solo sin tráfico de frente.", "Halógeno, xenón y LED son las tecnologías principales.", "Los kits de LED o xenón en faros halógenos suelen deslumbrar y ser ilegales.", "Los faros opacos se restauran con pulido y laca UV.", "No toques el vidrio de los focos halógenos con los dedos."],
      q: [
        { t:"om", p:"¿Cuándo se usan las luces altas?", o:["Sin tráfico de frente ni un carro cerca adelante", "Siempre de noche", "En la ciudad", "Con niebla"], c:0, e:"Deslumbran a los demás." },
        { t:"om", p:"¿Por qué un kit LED en un faro halógeno puede ser peligroso?", o:["Porque el reflector no está diseñado para esa fuente y deslumbra", "Porque consume mucho", "Porque es muy caro", "No es peligroso"], c:0, e:"Además suele ser ilegal." },
        { t:"vf", p:"Unos faros opacos pueden reducir mucho la luz útil.", c:true, e:"Se restauran con pulido y laca UV." },
        { t:"om", p:"¿Por qué no se toca el vidrio de un foco halógeno con los dedos?", o:["La grasa crea un punto caliente y se funde antes", "Porque quema siempre", "Porque da descargas", "Porque se ensucia el faro"], c:0, e:"Manipúlalo por la base o con un guante limpio." },
        { t:"om", p:"¿Qué luz trasera se usa solo con niebla?", o:["La antiniebla trasera", "La de freno", "La de placa", "La de reversa"], c:0, e:"Sin niebla deslumbra al de atrás." }
      ]
    },
    {
      id: "15.2", t: "Accesorios eléctricos", min: 30,
      d: "Limpiaparabrisas, vidrios eléctricos, seguros, claxon, espejos.",
      preg: "El limpiaparabrisas lo inventó una mujer en 1903 que vio a un conductor de tranvía sacar la cabeza para limpiar el vidrio. ¿Cómo funciona el de tu carro?",
      obj: ["Describir cómo funcionan los accesorios eléctricos principales.", "Reconocer sus fallas comunes.", "Saber qué revisar antes de llevarlos al taller."],
      txt: `## Limpiaparabrisas
[Mary Anderson](#/personajes/anderson) patentó en **1903** un brazo con una escobilla de goma accionado con una manivela desde dentro. Hoy:
- Un **motor eléctrico** con un reductor mueve un **varillaje** (mecanismo de bielas) que lleva los brazos de un lado a otro.
- Un interruptor de **intermitencia**, y en muchos carros un **sensor de lluvia** en el parabrisas que ajusta la velocidad solo.
- La bomba del **lavaparabrisas** lanza agua con limpiador desde un depósito.

**Fallas:** plumas que dejan rayas o «saltan» (goma endurecida, cámbialas cada 6–12 meses), brazos que no regresan a su lugar (motor o su interruptor de posición), un solo brazo que no se mueve (tuerca del brazo floja o varillaje suelto), chorro débil (surtidores tapados con cera o polvo: se destapan con un alfiler).

> Usa líquido limpiador, no solo agua: limpia mejor y, en climas fríos, no se congela. Nunca uses el limpiaparabrisas en seco sobre un vidrio con polvo: raya el parabrisas.

## Vidrios eléctricos
Un **motor** con un **elevador** (de cables o de tijera) dentro de la puerta. Muchos tienen función **automática** y **antipellizco** (se detienen y bajan si encuentran un obstáculo).
**Fallas:** se mueve lento o se atora (guías secas o sucias, motor gastado), hace ruido pero no se mueve (cable del elevador roto), no funciona ninguno (fusible o relevador común), solo funciona desde un interruptor (interruptor dañado), deja de funcionar la función automática tras desconectar la batería (hay que **reinicializar**: subir y bajar el vidrio por completo manteniendo el botón unos segundos, según el manual).

## Seguros eléctricos y llave remota
**Actuadores** (pequeños motores o solenoides) en cada cerradura, controlados por el módulo de carrocería (BCM). Si un seguro no funciona, suele ser su actuador. Si el **control remoto** no abre, prueba primero cambiarle la **pila** (y lee el manual: casi todas las llaves tienen una **llave metálica** escondida).

## Claxon (bocina)
Un electroimán que hace vibrar una membrana. Si no suena: fusible, relevador, el contacto del volante (cinta del reloj) o el claxon. Es un elemento de **seguridad obligatorio**.

## Espejos
Eléctricos (con motores), calefactables, abatibles y, en algunos, con alerta de punto ciego. Un espejo que vibra mucho puede tener su soporte suelto.

## Cables que se rompen
Los cables que pasan entre la carrocería y la **puerta** o la **cajuela** se doblan cada vez que abres: con los años se **rompen** dentro de su funda de goma (*grommet*). Síntomas: los vidrios, seguros o espejos de **una puerta** fallan de forma intermitente al abrirla o cerrarla. Se revisan abriendo la funda de goma entre la puerta y el poste.`,
      asi: `Prueba ahora: limpiaparabrisas en todas las velocidades y el lavador (con el motor encendido), cada vidrio desde su interruptor y desde el del conductor, los seguros con el botón y con el control remoto, el claxon y los espejos. Mira las plumas: la goma debe estar flexible, sin grietas ni bordes rotos.`,
      ej: `**El vidrio que bajó y no subió.** Lluvia y un vidrio que bajó y ya no sube: el motor hace ruido pero el vidrio no se mueve. Es el **cable del elevador** roto. Solución de emergencia: con la puerta abierta, sube el vidrio con las palmas de las manos (presionando con fuerza hacia arriba) mientras alguien pulsa el botón de subir, y sujétalo con cinta. Luego, en el taller, cambian el elevador.`,
      prac: { s:"v", t:"Prueba los accesorios y revisa las plumas", tiempo:"15 min", h:"Tu carro.", seg:"No dejes los dedos en el recorrido de los vidrios.", pasos:["Prueba el limpiaparabrisas en todas sus velocidades y el lavaparabrisas.", "Revisa la goma de las plumas: debe estar flexible y sin grietas.", "Prueba cada vidrio, cada seguro, el claxon y los espejos.", "Anota lo que no funcione y busca en la lección la causa más probable."], obs:"Todo funciona y las plumas limpian sin rayas.", alt:"Cambia la pila del control remoto siguiendo el manual." },
      mitos: ["«Las plumas del limpiaparabrisas duran años.» La goma se endurece con el sol: cámbialas cada 6–12 meses.", "«Si el control remoto no abre, se descompuso la llave.» Lo más común es la pila.", "«El lavaparabrisas solo necesita agua.» El líquido limpiador limpia mejor y no se congela."],
      taller: `Lleva el carro al taller si un motor (de limpiadores o de vidrios) se calienta o huele a quemado, si fallan accesorios de una puerta de forma intermitente (cables rotos en la bisagra) o si el claxon no funciona (es obligatorio).`,
      res: ["El limpiaparabrisas usa un motor y un varillaje; las plumas se cambian cada 6–12 meses.", "Los vidrios eléctricos pueden necesitar reinicializarse tras desconectar la batería.", "Si el control remoto no funciona, prueba primero la pila.", "Los cables entre la carrocería y las puertas se rompen con los años.", "El claxon es un elemento de seguridad obligatorio."],
      q: [
        { t:"om", p:"¿Quién inventó el limpiaparabrisas?", o:["Mary Anderson", "Henry Ford", "Karl Benz", "Rudolf Diesel"], c:0, e:"Lo patentó en 1903." },
        { t:"om", p:"Un vidrio eléctrico hace ruido pero no se mueve. ¿Qué es lo más probable?", o:["El cable del elevador roto", "El fusible", "La batería", "El radio"], c:0, e:"El motor gira pero no mueve el vidrio." },
        { t:"vf", p:"Usar el limpiaparabrisas en seco sobre polvo puede rayar el parabrisas.", c:true, e:"Usa siempre el lavaparabrisas." },
        { t:"om", p:"El control remoto ya no abre el carro. ¿Qué pruebas primero?", o:["Cambiar la pila", "Cambiar la cerradura", "Desconectar la batería", "Comprar otro carro"], c:0, e:"Es la causa más común." },
        { t:"om", p:"Los accesorios de una sola puerta fallan al abrirla y cerrarla. ¿Qué sospechas?", o:["Cables rotos entre la carrocería y la puerta", "La batería", "El motor", "Las llantas"], c:0, e:"Se doblan cada vez que abres." }
      ]
    },
    {
      id: "15.3", t: "Las redes del carro", min: 35,
      d: "Bus CAN, módulos (ECU, TCM, BCM, ABS), por qué un fallo «raro» puede venir de una red.",
      preg: "Al girar el volante, el carro sabe a qué velocidad vas, enciende la direccional, prende un foco de esquina y ajusta el control de estabilidad. ¿Cómo se ponen de acuerdo tantas computadoras?",
      obj: ["Explicar por qué los carros usan redes de comunicación.", "Describir la red CAN y los módulos principales.", "Reconocer fallas relacionadas con la red."],
      txt: `Hace 40 años, cada función del carro tenía sus propios cables: si el tablero necesitaba la velocidad, había un cable del sensor al velocímetro; si la radio la necesitaba para subir el volumen, otro cable. Con decenas de funciones, los arneses se volvieron enormes, pesados y llenos de fallas.

## La solución: una red
Hoy los módulos electrónicos se comunican por **redes**, como las computadoras de una oficina. La más usada es la **red CAN** (*Controller Area Network*), desarrollada en los años ochenta:
- Solo **dos cables** trenzados (CAN alto y CAN bajo) unen a muchos módulos.
- Cada módulo «publica» mensajes (por ejemplo, «velocidad = 87 km/h», «puerta del conductor abierta») y los demás toman los que necesitan.
- Los mensajes tienen **prioridad**: los de seguridad (frenos, motor) pasan primero.
- Al final de la red hay dos **resistencias de terminación** de 120 Ω.

Hay varias redes en un carro: una **CAN rápida** para motor, transmisión, ABS y dirección; una más lenta para confort; y otras como **LIN** (sencilla y barata, para espejos, ventanas o sensores de lluvia), **FlexRay** o **Ethernet automotriz** (para cámaras y sistemas avanzados). Una **puerta de enlace** (*gateway*) las conecta.

## Los módulos principales
| Módulo | Qué controla |
|---|---|
| **ECM/PCM** | Motor (y a veces la transmisión) |
| **TCM** | Transmisión automática |
| **ABS/ESC** | Frenos, control de tracción y estabilidad |
| **BCM** (carrocería) | Luces, seguros, vidrios, limpiadores, alarma |
| **SRS** | Bolsas de aire y pretensores |
| **Tablero (IPC)** | Instrumentos y testigos |
| **EPS** | Dirección eléctrica |
| **HVAC** | Climatización |
| **Infoentretenimiento** | Pantalla, audio, conectividad |
| **ADAS** | Cámara, radar, asistentes |

Un carro moderno puede tener entre **20 y más de 100** módulos.

## Qué significa para el diagnóstico
- El **escáner** se conecta al puerto OBD-II, que está unido a la red: un escáner completo puede leer **todos** los módulos, no solo el del motor.
- Los códigos que empiezan por **U** son de **comunicación**: por ejemplo, [U0100](#/obd/U0100) significa que un módulo dejó de recibir mensajes del motor.
- Un problema de la red puede causar fallas **en varios sistemas a la vez** que parecen no tener relación: testigos de ABS, de bolsa de aire y de transmisión juntos, un tablero que se apaga, un carro que no arranca.

## Causas comunes de fallas de red
1. **Batería baja** o voltaje inestable: la causa número uno. Los módulos se reinician o dejan de comunicarse.
2. **Tierras** malas.
3. **Conectores** sulfatados por humedad (en carros que se inundaron, ¡cuidado al comprar usados!).
4. Un **módulo dañado** que «ensucia» la red.
5. **Accesorios** mal instalados conectados a la red (alarmas, rastreadores, radios).
6. Cables de la red dañados (roídos, rozados).`,
      asi: `En el conector OBD-II de tu carro, los pines **6 y 14** suelen ser la red CAN. Si tienes un escáner o adaptador, prueba si puede leer otros módulos además del motor (ABS, carrocería, bolsas de aire): algunos baratos solo leen el motor.`,
      ej: `**Muchos testigos a la vez.** Un día frío, al arrancar, el carro de Iris enciende los testigos de ABS, control de estabilidad, dirección asistida y Check Engine, y el tablero parpadea. El escáner muestra varios códigos **U** de pérdida de comunicación en varios módulos. No es que fallaran cuatro sistemas: la **batería** estaba débil y durante el arranque el voltaje cayó tanto que los módulos se reiniciaron. Batería nueva, códigos borrados: todo normal.`,
      prac: { s:"v", t:"Explora los módulos de tu carro", tiempo:"10 min", h:"Escáner o adaptador OBD-II (opcional), manual.", pasos:["Localiza el conector OBD-II.", "Si tienes un escáner que lo permita, busca la lista de módulos de tu carro.", "Lee los códigos de cada módulo (no solo del motor) y anota los de tipo U.", "Si no tienes escáner, haz una lista de las funciones electrónicas de tu carro y a qué módulo pertenece cada una según la tabla."], obs:"Sabes cuántos módulos tiene tu carro o, al menos, qué controla cada uno.", alt:"Lee la ficha [U0100](#/obd/U0100) y explica qué la causaría." },
      mitos: ["«Si fallan varios sistemas a la vez, hay muchas averías.» A menudo es una sola causa: batería, tierra o red.", "«Cualquier escáner lee todo el carro.» Los básicos solo leen el motor y las emisiones.", "«Los accesorios no afectan la red.» Un accesorio mal conectado puede causar fallas en muchos módulos."],
      taller: `El diagnóstico de redes requiere un escáner completo, el diagrama del fabricante y a veces un osciloscopio: es trabajo de un electricista automotriz o del concesionario. Revisa siempre primero la batería y las tierras.`,
      res: ["Los módulos del carro se comunican por redes, sobre todo CAN.", "La red CAN usa dos cables para muchos módulos.", "Un carro moderno tiene de 20 a más de 100 módulos.", "Los códigos U son fallas de comunicación.", "La batería baja es la causa número uno de fallas de red."],
      q: [
        { t:"om", p:"¿Cuántos cables usa una red CAN?", o:["Dos trenzados", "Uno por cada módulo", "Veinte", "Ninguno: es inalámbrica"], c:0, e:"CAN alto y CAN bajo." },
        { t:"om", p:"¿Qué tipo de código indica una falla de comunicación entre módulos?", o:["Los que empiezan por U", "Los que empiezan por P0", "Los que empiezan por C", "Los que empiezan por B"], c:0, e:"Por ejemplo, U0100." },
        { t:"vf", p:"Una batería débil puede encender varios testigos a la vez por fallas de comunicación.", c:true, e:"Los módulos se reinician con el voltaje bajo." },
        { t:"om", p:"¿Qué módulo controla luces, seguros y vidrios?", o:["El BCM (carrocería)", "El TCM", "El SRS", "El ABS"], c:0, e:"Es el módulo de carrocería." },
        { t:"om", p:"¿Por qué los carros modernos usan redes en lugar de cables individuales?", o:["Para reducir cables, peso y fallas, y compartir información", "Para que sean más caros", "Para que no se puedan reparar", "Por estética"], c:0, e:"Un solo par de cables lleva muchos mensajes." }
      ]
    },
    {
      id: "15.4", e: true, t: "Seguridad pasiva", min: 40,
      d: "Jaula de seguridad, zonas de deformación, cinturón de 3 puntos, bolsas de aire y pretensores, cabeceras, sillas infantiles.",
      preg: "En un choque, un carro moderno se deforma muchísimo por delante… y eso es exactamente lo que se busca. ¿Por qué?",
      obj: ["Explicar cómo protegen la estructura del carro, el cinturón y las bolsas de aire.", "Usar correctamente el cinturón, la cabecera y las sillas infantiles.", "Conocer las reglas de seguridad con las bolsas de aire."],
      txt: `La **seguridad pasiva** son los sistemas que **reducen las lesiones** cuando el choque ya es inevitable. Su principio básico viene de la física (lección [2.1](#/leccion/2.1)): en un choque hay que disipar mucha energía, y cuanto **más tiempo y distancia** tarde el cuerpo en detenerse, **menores son las fuerzas** sobre él.

## La estructura: zonas de deformación y jaula
- **Zonas de deformación** (adelante y atrás): están diseñadas para **aplastarse** de forma controlada y absorber energía, alargando el tiempo del choque.
- **Jaula de seguridad** (la cabina): muy **rígida**, con aceros de alta resistencia en los postes, el techo y el piso, para que el espacio de los ocupantes no se deforme.
- **Barras en las puertas** y refuerzos contra choques laterales y volcaduras.
Por eso un carro moderno queda «destrozado» por delante tras un choque fuerte mientras la cabina queda intacta: es un éxito, no un fracaso.

## El cinturón de seguridad de 3 puntos
Inventado por [Nils Bohlin](#/personajes/bohlin) en 1959 y liberado para que todos los fabricantes lo usaran, es el invento de seguridad que **más vidas ha salvado**. Reparte la fuerza del choque sobre las partes más fuertes del cuerpo: la **pelvis** y el **pecho** (esternón y clavícula).
- **Pretensor:** en un choque, una pequeña carga pirotécnica **tensa** el cinturón en milisegundos para eliminar la holgura.
- **Limitador de fuerza:** deja salir un poco de cinta para no dañar el pecho.

**Uso correcto:**
- La banda de la **cadera**, baja, sobre los huesos de la pelvis (nunca sobre el abdomen).
- La banda **diagonal** sobre la clavícula y el centro del pecho, nunca bajo el brazo ni contra el cuello (ajusta la altura del anclaje si tu carro lo permite).
- **Sin holgura** y sin torceduras. Abrigos gruesos reducen su eficacia.
- **Todos** los ocupantes, también atrás: un pasajero trasero sin cinturón puede matar a quien va adelante en un choque.

## Las bolsas de aire (airbags)
Son un **complemento** del cinturón, no un reemplazo. Sensores de choque detectan una desaceleración brusca y, en **unos 30 milisegundos**, un generador de gas infla la bolsa, que luego se desinfla por orificios para amortiguar.
- Hay **frontales** (volante y tablero), **laterales** (en los asientos), de **cortina** (en el techo), de **rodilla** y otras.
- Se inflan a más de **200 km/h**: son peligrosas si estás demasiado cerca o mal sentado.

**Reglas de oro:**
- Siéntate a **más de 25 cm** del volante (mide del esternón al centro del volante).
- Manos en el volante a las **9 y 3** (no cruzadas sobre el centro).
- **No** pongas los pies sobre el tablero ni objetos sobre la tapa de la bolsa.
- **Nunca** una silla infantil **orientada hacia atrás** frente a una bolsa de aire frontal **activada**. Los niños de menos de 12 años (o según la ley de tu país y su altura), **atrás**.
- El testigo **SRS** o de la bolsa debe encenderse unos segundos al dar contacto y apagarse; si se queda encendido, el sistema puede **no funcionar** en un choque.
- Las bolsas y los pretensores son **pirotécnicos**: se manipulan solo en un taller con el procedimiento del fabricante 🔴. Los conectores **amarillos** son del sistema de bolsas.

## Cabeceras y sillas infantiles
- **Cabecera:** su parte superior a la altura de la parte superior de la cabeza, y lo más cerca posible de la nuca: evita el «latigazo» cervical en choques por detrás.
- **Sillas infantiles:** según la edad, el peso y la estatura (orientadas hacia atrás para bebés, el mayor tiempo posible; luego hacia adelante; luego elevador), bien sujetas con el cinturón o con **ISOFIX**/LATCH. Una silla floja protege muy poco.`,
      asi: `Siéntate al volante y mide la distancia de tu esternón al centro del volante (más de 25 cm). Ajusta la cabecera a la altura de tu cabeza. Comprueba la posición del cinturón. Busca en los asientos traseros los anclajes **ISOFIX** (dos argollas metálicas entre el respaldo y el asiento) y la etiqueta o el interruptor para desactivar la bolsa del copiloto, si tu carro lo tiene.`,
      ej: `**Por qué el cinturón y no los brazos.** A 50 km/h, en un choque frontal, una persona de 70 kg que va sin cinturón sigue a 50 km/h cuando el carro ya se detuvo, y golpea el volante o el parabrisas en unos 5–10 cm: fuerzas de **varias toneladas**. Con el cinturón, el cuerpo se detiene junto con la cabina a lo largo de los 50–70 cm que se deforma el frente, más lo que se estira el cinturón: la fuerza baja muchísimo. Es como la diferencia entre caer sobre concreto o sobre un colchón.`,
      prac: { s:"v", t:"Ajusta la posición, el cinturón y la cabecera", tiempo:"15 min", h:"Cinta métrica.", pasos:["Ajusta el asiento para alcanzar los pedales con la rodilla un poco flexionada y mide la distancia del esternón al volante (más de 25 cm).", "Coloca el cinturón: cadera baja sobre la pelvis y diagonal sobre la clavícula, sin holgura.", "Ajusta la cabecera de cada ocupante a la altura de la parte superior de la cabeza.", "Da contacto y comprueba que el testigo de la bolsa de aire se enciende y se apaga."], obs:"Todos los ocupantes quedan bien sentados y el testigo de la bolsa funciona.", alt:"Revisa la posición de un familiar con la lista de la lección." },
      mitos: ["«Con bolsas de aire no hace falta el cinturón.» La bolsa es un complemento; sin cinturón puede causar lesiones graves.", "«Atrás no hace falta el cinturón.» Un pasajero trasero suelto puede matar a quien va adelante.", "«Un niño va seguro en brazos de un adulto.» En un choque es imposible sujetarlo."],
      taller: `Si el testigo de la bolsa de aire se queda encendido, llévalo al taller pronto: el sistema podría no funcionar. Después de un choque en el que se activaron las bolsas o los pretensores, deben reemplazarse junto con el módulo o sensores que indique el fabricante (🔴 solo taller). Desconfía de un carro usado con el testigo apagado siempre o con la tapa del volante mal ajustada.`,
      res: ["Las zonas de deformación absorben energía; la jaula protege a los ocupantes.", "El cinturón de 3 puntos es el invento de seguridad que más vidas ha salvado.", "La bolsa de aire es un complemento del cinturón: más de 25 cm del volante.", "Nunca una silla infantil hacia atrás frente a una bolsa activada.", "Cabecera a la altura de la cabeza y testigo de la bolsa que se apaga al arrancar."],
      q: [
        { t:"om", p:"¿Por qué el frente de un carro moderno se deforma tanto en un choque?", o:["Para absorber energía y alargar el tiempo del choque", "Porque es de mala calidad", "Para ahorrar peso", "Para que sea más barato repararlo"], c:0, e:"Así las fuerzas sobre los ocupantes son menores." },
        { t:"om", p:"¿Dónde debe ir la banda de la cadera del cinturón?", o:["Baja, sobre los huesos de la pelvis", "Sobre el abdomen", "Bajo el brazo", "Sobre el cuello"], c:0, e:"Sobre el abdomen puede causar lesiones internas.", critica:true },
        { t:"vf", p:"Se puede poner una silla de bebé orientada hacia atrás frente a una bolsa de aire frontal activada.", c:false, e:"La bolsa puede herir gravemente al bebé.", critica:true },
        { t:"om", p:"¿A qué distancia mínima del volante conviene sentarse?", o:["Más de 25 cm del esternón al centro del volante", "5 cm", "1 metro", "No importa"], c:0, e:"La bolsa se infla a más de 200 km/h." },
        { t:"om", p:"¿Quién inventó el cinturón de seguridad de tres puntos?", o:["Nils Bohlin", "Henry Ford", "Mary Anderson", "Felix Wankel"], c:0, e:"Lo hizo en 1959." }
      ]
    },
    {
      id: "15.5", e: true, t: "Seguridad activa y ADAS", min: 40,
      d: "Frenado autónomo, alerta y mantenimiento de carril, crucero adaptativo, punto ciego, cámaras; sus límites y la calibración.",
      preg: "Tu carro puede frenar solo si detecta un peatón. ¿Significa eso que puedes distraerte un momento?",
      obj: ["Describir los sistemas de asistencia al conductor más comunes.", "Conocer sus límites.", "Saber cuándo necesitan calibración."],
      txt: `La **seguridad activa** son los sistemas que ayudan a **evitar** el choque: los frenos, el ABS y el control de estabilidad (lección [11.6](#/leccion/11.6)), las llantas, la suspensión y la iluminación. Los **ADAS** (sistemas avanzados de asistencia al conductor) dan un paso más: **vigilan** el entorno con sensores y **avisan** o **intervienen**.

## Los sensores
- **Cámara** frontal (normalmente detrás del parabrisas, junto al espejo): ve carriles, señales, peatones y carros.
- **Radar** (detrás del emblema o de la defensa): mide la distancia y la velocidad de los objetos, funciona de noche y con lluvia ligera.
- **Sensores ultrasónicos** (los «botones» redondos en las defensas): distancias cortas para estacionar.
- **Cámaras** de reversa y de 360°.
- **Lidar** en algunos modelos avanzados.

## Los sistemas más comunes
| Sistema | Qué hace |
|---|---|
| **Frenado autónomo de emergencia (AEB)** | Si detecta un choque inminente con un carro, peatón o ciclista, avisa y, si no reaccionas, **frena solo** |
| **Alerta de colisión frontal** | Avisa con sonido y luz |
| **Alerta de salida de carril** | Avisa si te sales del carril sin poner la direccional |
| **Mantenimiento de carril (LKA)** | Corrige suavemente la dirección para mantenerte en el carril |
| **Control de crucero adaptativo (ACC)** | Mantiene la velocidad elegida y la **distancia** con el carro de adelante; algunos frenan hasta detenerse en el tráfico |
| **Monitor de punto ciego (BSM)** | Una luz en el espejo indica un vehículo en el punto ciego |
| **Alerta de tráfico cruzado trasero** | Avisa de carros que se acercan al salir en reversa |
| **Reconocimiento de señales** | Muestra el límite de velocidad |
| **Luces altas automáticas** | Cambian a bajas al detectar otros carros |
| **Detector de fatiga** | Sugiere un descanso si detecta un manejo errático |

Muchos países ya exigen algunos de estos sistemas en los carros nuevos.

## Sus límites: el conductor sigue al mando
Ningún carro de venta al público **se maneja solo**. Estos sistemas son **niveles 1 y 2** de automatización: **ayudan**, pero la responsabilidad es tuya.
- Pueden fallar o no ver con **lluvia intensa, niebla, nieve, sol de frente**, de noche, con líneas del carril borradas o con los sensores **sucios**.
- El frenado autónomo **reduce** la velocidad del choque, pero **no siempre** lo evita, sobre todo a velocidades altas.
- Pueden dar **falsas alarmas** o frenar de forma inesperada.
- El mantenimiento de carril no es un piloto automático: las manos deben estar en el volante.

> Usarlos como excusa para mirar el celular es exactamente lo que provoca los accidentes que pretenden evitar.

## Calibración
Las cámaras y los radares deben apuntar **exactamente** donde el fabricante indica. Hay que **calibrarlos** (en un taller con equipo especial y objetivos) después de:
- Cambiar el **parabrisas** (si la cámara está en él).
- Una **alineación** o cambios en la suspensión.
- Un golpe en la **defensa** o el cambio de la defensa o de la parrilla (radar).
- Algunos cambios de llantas o de altura del carro.
Un sensor descalibrado puede **frenar sin motivo** o **no frenar** cuando debe.

## Mantenlos limpios
Limpia la zona del parabrisas frente a la cámara, el emblema del radar y los sensores de las defensas. No pongas calcomanías, porta-placas gruesos ni accesorios delante de ellos.`,
      asi: `Busca en tu carro: la cámara frontal (detrás del parabrisas, junto al espejo), el radar (detrás del emblema delantero o en la defensa) y los sensores redondos de las defensas. En el menú del tablero o de la pantalla, mira qué asistentes tiene tu carro y cómo se activan o ajustan. Si tu carro no tiene ninguno, identifica los de un carro reciente.`,
      ej: `**El parabrisas nuevo.** A Marta le cambian el parabrisas por una piedra. Desde entonces, el carro da alertas de salida de carril raras y una vez frenó un poco sin motivo en una curva. La cámara del parabrisas nuevo no se **calibró**: apuntaba unos grados distinto. En un taller con equipo de calibración la ajustan y todo vuelve a la normalidad. Al cambiar el parabrisas, pregunta siempre si incluye la calibración de los ADAS.`,
      prac: { s:"v", t:"Conoce los asistentes de tu carro", tiempo:"15 min", h:"Manual del propietario.", pasos:["Busca en el manual qué sistemas de asistencia tiene tu carro.", "Localiza sus sensores (cámara, radar, ultrasónicos) y comprueba que estén limpios.", "Lee en el manual las condiciones en las que no funcionan bien.", "Escribe tres situaciones en las que no confiarías en ellos."], obs:"Sabes qué asistentes tienes y cuáles son sus límites.", alt:"Busca el manual en línea de un carro reciente." },
      mitos: ["«Mi carro frena solo, así que puedo distraerme.» El frenado autónomo no siempre evita el choque.", "«El mantenimiento de carril es un piloto automático.» Solo corrige suavemente; tus manos deben ir en el volante.", "«Cambiar el parabrisas no afecta a nada.» Si la cámara está en él, hay que calibrarla."],
      taller: `Pide la **calibración** de los ADAS al cambiar el parabrisas, la defensa o tras una alineación, si el fabricante lo exige. Si aparece un mensaje de «sistema no disponible» o «sensor bloqueado» que no desaparece al limpiar, llévalo al taller.`,
      res: ["La seguridad activa ayuda a evitar el choque.", "Los ADAS usan cámaras, radares y sensores ultrasónicos.", "Frenado autónomo, mantenimiento de carril y crucero adaptativo son los más comunes.", "Son ayudas: el conductor sigue siendo responsable.", "Hay que calibrarlos tras cambiar el parabrisas, la defensa o la suspensión."],
      q: [
        { t:"om", p:"¿Qué hace el frenado autónomo de emergencia?", o:["Frena solo si detecta un choque inminente y no reaccionas", "Maneja el carro por ti", "Apaga el motor", "Cambia las luces"], c:0, e:"Reduce o evita el choque, pero no siempre." },
        { t:"om", p:"¿Cuándo hay que calibrar la cámara frontal?", o:["Al cambiar el parabrisas en el que va montada", "Cada vez que cargas gasolina", "Nunca", "Al cambiar el aceite"], c:0, e:"También tras algunas alineaciones." },
        { t:"vf", p:"Con lluvia intensa o niebla, los ADAS pueden no funcionar bien.", c:true, e:"Los sensores tienen límites." },
        { t:"om", p:"¿Qué hace el control de crucero adaptativo?", o:["Mantiene la velocidad y la distancia con el carro de adelante", "Maneja solo en la ciudad", "Infla las llantas", "Mide el aceite"], c:0, e:"Algunos frenan hasta detenerse." },
        { t:"om", p:"¿Quién es responsable al manejar un carro con asistentes de nivel 2?", o:["El conductor", "El carro", "El fabricante siempre", "Nadie"], c:0, e:"Son ayudas, no autonomía." }
      ]
    },
    {
      id: "15.6", t: "Inmovilizador, llaves y alarmas", min: 30,
      d: "Llaves con transpondedor, llave inteligente, robo por relevo y cómo protegerse.",
      preg: "Hiciste una copia de tu llave en una cerrajería y abre las puertas, pero el carro no arranca. ¿Por qué?",
      obj: ["Explicar cómo funciona el inmovilizador.", "Distinguir tipos de llaves.", "Proteger el carro contra robos electrónicos."],
      txt: `## El inmovilizador
Desde finales de los años noventa, casi todos los carros tienen un **inmovilizador**: aunque la llave gire en el switch (o pulses el botón), el motor **no arranca** si el carro no reconoce **electrónicamente** la llave.
- La llave tiene un pequeño chip, el **transpondedor**, que no necesita pila.
- Alrededor del switch hay una **antena** que, al dar contacto, «interroga» al chip.
- El chip responde con un **código** (a menudo cambiante y cifrado).
- Si el código es correcto, el módulo del inmovilizador autoriza a la ECU a inyectar y dar chispa. Si no, el motor gira y se apaga, o ni siquiera da marcha.
- Un **testigo** (una llave o un candado) parpadea si no reconoce la llave.

Por eso una **copia** solo mecánica abre las puertas pero no arranca el motor: hace falta **programar** el chip de la nueva llave en el carro (con equipo de cerrajería automotriz o del concesionario).

## Tipos de llaves
- **Llave metálica con transpondedor:** el chip va dentro de la cabeza de plástico.
- **Llave con control remoto:** además abre y cierra a distancia (el control usa una **pila**; el transpondedor sigue funcionando aunque la pila esté muerta).
- **Llave inteligente (*keyless*):** basta con llevarla en el bolsillo para abrir y arrancar con un botón. Si su pila se agota, casi siempre puedes acercar la llave al botón de encendido o a un lugar marcado de la columna para que arranque (revisa el manual) y tiene una **llave metálica** escondida para abrir la puerta.
- **Teléfono como llave:** en algunos carros recientes.

**Consejo:** ten **siempre una llave de repuesto** programada. Perder todas las llaves de un carro moderno puede ser muy caro, porque a veces hay que reprogramar o cambiar módulos.

## Robo por relevo
Las llaves inteligentes tienen una debilidad: unos ladrones con dos aparatos pueden **amplificar** la señal de tu llave (que está, por ejemplo, junto a la puerta de tu casa) y **retransmitirla** hasta el carro, que «cree» que la llave está cerca, se abre y arranca.
**Cómo protegerte:**
- Guarda la llave **lejos** de puertas y ventanas.
- Usa una **bolsa o caja de Faraday** (que bloquea la señal) o una lata metálica.
- Algunos carros permiten **desactivar** la función sin llave o la llave tiene un modo de reposo (revisa el manual).
- Protecciones mecánicas (bastón para el volante, bloqueo de pedales) y un buen estacionamiento.

## Alarmas
- **De fábrica:** integradas con el BCM, con sensores de puertas, cofre, cajuela y a veces volumétricos (movimiento interior) e inclinación.
- **De accesorio:** pueden funcionar bien si están **bien instaladas**; mal instaladas causan consumos parásitos y fallas (lección [14.8](#/leccion/14.8)).
- **Rastreadores GPS:** ayudan a recuperar el carro; muchos seguros los piden o hacen descuento.

## Si el carro no reconoce la llave
1. Prueba con la **llave de repuesto**: si con ella arranca, el problema es la llave (chip dañado o, en llaves inteligentes, la pila).
2. Quita otros llaveros con chips o tarjetas cerca de la llave (pueden interferir).
3. Revisa la batería del carro (con voltaje bajo, el inmovilizador puede fallar).
4. Si nada funciona: cerrajero automotriz o concesionario.`,
      asi: `Busca en el tablero el testigo del inmovilizador (una llave o un carro con un candado) que se enciende un momento al dar contacto. Comprueba si tienes llave de repuesto y si funciona. Si tu llave es inteligente, busca en el manual cómo arrancar con la pila agotada y dónde está la llave metálica escondida.`,
      ej: `**La llave de repuesto salvadora.** Una mañana, el carro de Diego da marcha pero se apaga al segundo y parpadea el testigo de la llave. Prueba con la llave de repuesto: arranca normal. La llave de todos los días se había golpeado y su chip se dañó. Gracias a tener repuesto, solo tiene que mandar a copiar y programar una llave nueva; sin repuesto, habría necesitado una grúa y más costos en el concesionario.`,
      prac: { s:"v", t:"Revisa tus llaves y protege el carro", tiempo:"10 min", h:"Tus llaves, el manual.", pasos:["Comprueba que tu llave de repuesto arranca el carro (no solo abre las puertas).", "Localiza el testigo del inmovilizador en el tablero.", "Si tu llave es inteligente, busca cómo arrancar con la pila agotada y dónde está la llave metálica.", "Decide dónde guardarás la llave en casa para protegerla del robo por relevo."], obs:"Tu llave de repuesto funciona y sabes qué hacer si falla la principal.", alt:"Lee la sección de llaves del manual en línea de tu modelo." },
      mitos: ["«Una copia de la llave en la ferretería arranca el carro.» Abre las puertas, pero sin programar el chip no arranca.", "«Si la pila del control se acaba, el carro no arranca.» El transpondedor no necesita pila; en llaves inteligentes hay un método alternativo.", "«Las llaves inteligentes son imposibles de robar.» El robo por relevo es una debilidad conocida."],
      taller: `La programación de llaves y la reparación del inmovilizador las hace un **cerrajero automotriz** o el concesionario. Si pierdes todas las llaves, pide que reprogramen el sistema para que las perdidas dejen de funcionar.`,
      res: ["El inmovilizador solo deja arrancar si reconoce el chip de la llave.", "Una copia mecánica abre pero no arranca sin programar.", "Ten siempre una llave de repuesto programada.", "El robo por relevo se evita guardando la llave lejos o en una bolsa de Faraday.", "Si el carro no reconoce la llave, prueba primero con la de repuesto."],
      q: [
        { t:"om", p:"¿Por qué una copia solo mecánica de la llave no arranca el carro?", o:["Porque falta programar el chip transpondedor", "Porque la llave está mal cortada", "Porque falta gasolina", "Porque la batería está baja"], c:0, e:"El inmovilizador no la reconoce." },
        { t:"om", p:"¿Qué es el robo por relevo?", o:["Amplificar y retransmitir la señal de la llave inteligente para abrir y arrancar el carro", "Robar las llantas", "Cambiar la placa", "Copiar la llave en una ferretería"], c:0, e:"Se previene guardando la llave lejos o en una bolsa de Faraday." },
        { t:"vf", p:"El transpondedor de la llave no necesita pila para funcionar.", c:true, e:"Se alimenta de la señal de la antena del switch." },
        { t:"om", p:"El carro gira pero se apaga y parpadea el testigo de la llave. ¿Qué pruebas primero?", o:["La llave de repuesto", "Cambiar la marcha", "Cambiar las bujías", "Inflar las llantas"], c:0, e:"Si arranca con ella, la llave principal está dañada." },
        { t:"om", p:"¿Por qué conviene tener siempre una llave de repuesto?", o:["Porque perder todas las llaves puede ser muy caro", "Por estética", "Porque lo exige la ley", "No sirve de nada"], c:0, e:"A veces hay que reprogramar módulos." }
      ]
    },
    {
      id: "15.7", t: "Infoentretenimiento y conectividad", min: 25,
      d: "Pantallas, proyección del teléfono, actualizaciones a distancia y privacidad de datos.",
      preg: "Tu carro sabe dónde estuviste, a qué velocidad ibas y a quién llamaste. ¿Sabías que podías controlar esos datos?",
      obj: ["Describir los sistemas de infoentretenimiento y conectividad.", "Usarlos sin distraerse.", "Conocer las actualizaciones y la privacidad de los datos del carro."],
      txt: `## El sistema de infoentretenimiento
La pantalla central de los carros modernos reúne: **radio y audio**, **navegación**, **teléfono** por Bluetooth, **cámara de reversa**, ajustes del carro, climatización (en muchos) e información del consumo. Muchos permiten **proyectar el teléfono** (Android Auto, CarPlay y sistemas parecidos), lo que trae los mapas, la música y los mensajes del teléfono a la pantalla del carro, con comandos de **voz**.

## Úsalo sin distraerte
Una distracción de **2 segundos** a 100 km/h son **56 metros** «a ciegas» (lección [11.9](#/leccion/11.9)).
- Programa la **navegación** y la música **antes** de arrancar.
- Usa los **comandos de voz** y los botones del volante.
- **No escribas** ni leas mensajes manejando, aunque sea en la pantalla del carro.
- Si necesitas hacer algo complicado en la pantalla, **detente** en un lugar seguro.
- Muchos sistemas bloquean ciertas funciones en movimiento: no intentes «saltarte» esos bloqueos.

## El carro conectado
Muchos carros tienen una **conexión celular** propia (un módulo de telemática) que permite:
- **Llamada de emergencia automática** (eCall en Europa y sistemas parecidos): si se activan las bolsas de aire, el carro llama a emergencias y envía su ubicación.
- Abrir, cerrar, localizar el carro o encender el clima desde una **aplicación**.
- Avisos de mantenimiento y de fallas.
- **Actualizaciones a distancia (OTA):** el fabricante puede actualizar el software de la pantalla e incluso de módulos del motor, la batería o los asistentes, sin ir al concesionario.

### Actualizaciones
- Instálalas: corrigen fallas y, a veces, problemas de seguridad.
- Hazlo con el carro **estacionado**, en un lugar seguro, con **buena batería** (algunas tardan media hora y el carro no se puede usar). Sigue las instrucciones de la pantalla.
- No apagues el carro ni abras puertas si el sistema pide no hacerlo durante la actualización.

## Privacidad de los datos
Un carro moderno puede registrar: **ubicaciones**, velocidades, estilo de manejo, contactos y llamadas del teléfono vinculado, voz de los comandos y más. Esos datos pueden compartirse con el fabricante, aseguradoras o terceros, según los términos que aceptes.
- Revisa en los ajustes del carro y en la aplicación qué datos se comparten y desactiva lo que no quieras.
- Al **vender** el carro o devolver uno rentado: **borra** tus datos (restablecimiento de fábrica), desvincula tu teléfono y elimina el carro de tu cuenta en la aplicación del fabricante.
- Al **comprar** uno usado: haz lo mismo con los datos del dueño anterior y asegúrate de que ya no pueda controlar el carro desde su aplicación (lección [21.10](#/leccion/21.10)).

## Ciberseguridad
Los carros conectados pueden ser blanco de ataques informáticos. Lo básico: instala las actualizaciones oficiales, no conectes al puerto OBD-II aparatos desconocidos, y desconfía de memorias USB o aplicaciones de origen dudoso.`,
      asi: `En la pantalla de tu carro (si tiene), busca el menú de ajustes de privacidad, de conectividad y de actualizaciones de software. Revisa qué teléfonos están vinculados por Bluetooth y borra los que ya no uses. Si tu carro tiene aplicación del fabricante, revisa qué permisos tiene.`,
      ej: `**El carro vendido que seguía conectado.** Ernesto vende su carro y se olvida de borrar sus datos. Semanas después, el nuevo dueño ve en la pantalla los contactos y los destinos frecuentes de Ernesto (incluida su casa), y Ernesto todavía puede ver en su aplicación dónde está el carro. Ambos tienen un problema de privacidad. Debió hacer un restablecimiento de fábrica, desvincular su teléfono y quitar el carro de su cuenta antes de entregarlo.`,
      prac: { s:"v", t:"Revisa la privacidad y las actualizaciones de tu carro", tiempo:"15 min", h:"Tu carro y su manual o aplicación.", pasos:["Revisa los teléfonos vinculados por Bluetooth y borra los que no uses.", "Busca los ajustes de privacidad y de datos compartidos.", "Comprueba si hay actualizaciones de software pendientes y cómo se instalan.", "Escribe los pasos para borrar tus datos si algún día vendes el carro."], obs:"Sabes qué datos comparte tu carro y cómo borrarlos.", alt:"Lee la sección de conectividad del manual en línea de un carro reciente." },
      mitos: ["«Si uso la pantalla del carro, no me distraigo.» Cualquier tarea que te quite la vista del camino es una distracción.", "«Las actualizaciones del carro no sirven.» Corrigen fallas y problemas de seguridad.", "«Al vender el carro, mis datos se borran solos.» Hay que borrarlos manualmente."],
      taller: `Si la pantalla se reinicia sola, la cámara de reversa falla o una actualización se interrumpió, contacta al concesionario: algunas fallas se resuelven con una actualización oficial. Evita «desbloqueos» de software no oficiales.`,
      res: ["El infoentretenimiento reúne audio, navegación, teléfono y ajustes.", "Prográmalo antes de arrancar y usa la voz: 2 s distraído a 100 km/h son 56 m.", "La llamada de emergencia automática avisa si se activan las bolsas.", "Instala las actualizaciones con el carro estacionado y buena batería.", "Borra tus datos al vender el carro."],
      q: [
        { t:"om", p:"¿Cuántos metros recorres a 100 km/h si miras la pantalla 2 segundos?", o:["Unos 56 m", "Unos 5 m", "Unos 200 m", "Ninguno"], c:0, e:"27,8 m/s × 2 s ≈ 56 m." },
        { t:"om", p:"¿Qué haces antes de vender tu carro conectado?", o:["Borrar tus datos, desvincular el teléfono y quitarlo de tu cuenta", "Nada", "Desconectar la batería", "Cambiar las llantas"], c:0, e:"Protege tu privacidad." },
        { t:"vf", p:"Las actualizaciones a distancia (OTA) pueden instalarse mientras manejas en carretera.", c:false, e:"Se instalan con el carro estacionado y siguiendo las instrucciones." },
        { t:"om", p:"¿Qué hace la llamada de emergencia automática?", o:["Llama a emergencias y envía la ubicación si se activan las bolsas", "Pide una pizza", "Cambia la música", "Abre las puertas"], c:0, e:"Ahorra minutos valiosos tras un choque." },
        { t:"om", p:"¿Cuál es la forma más segura de usar la navegación?", o:["Programarla antes de arrancar y usar la voz", "Escribir la dirección mientras manejas", "Mirar el teléfono en la mano", "No usarla nunca"], c:0, e:"Si hace falta cambiarla, detente en un lugar seguro." }
      ]
    }
  ]
});
