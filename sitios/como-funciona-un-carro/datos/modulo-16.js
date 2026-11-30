// M16. Híbridos y eléctricos
registrarModulo({
  id: "m16", n: 16, nivel: 4, t: "Híbridos y eléctricos", quizMin: 25, quizN: 15,
  obj: "Explicar los tipos de electrificación, sus componentes, la carga y las reglas de seguridad con alto voltaje.",
  acts: ["Identificar en un diagrama o en un carro real los cables naranjas de alto voltaje, sin tocarlos (lección 16.7).", "Comparar el costo por km entre gasolina y eléctrico con la [calculadora C6](#/calculadora/C6) (lección 16.8).", "Calcular el tiempo y el costo de carga con la [calculadora C17](#/calculadora/C17) (lección 16.6)."],
  sims: [], calcs: ["C6", "C17"],
  eval: "Quiz de módulo de 15 preguntas (25 min), con preguntas críticas sobre el alto voltaje. Se aprueba con el 70 %. Al aprobar M14 a M16 obtienes el **certificado del Nivel 4**.",
  extra: [
    { t:"rel", p:"Relaciona cada tipo de vehículo con su característica:", pares:[["HEV", "Se recarga solo, no se enchufa"], ["PHEV", "Se enchufa y recorre 40–100 km en eléctrico"], ["BEV", "Solo batería y motor eléctrico"], ["FCEV", "Produce electricidad con hidrógeno"]], e:"Cada tipo combina de forma distinta el motor eléctrico, la batería y el combustible.", lec:"16.1" },
    { t:"om", p:"¿Qué diferencia hay entre kWh y kW?", o:["kWh es energía (el tamaño del tanque); kW es potencia (qué tan rápido se usa o se carga)", "Son lo mismo", "kW es energía y kWh potencia", "kWh mide la velocidad"], c:0, e:"Una batería de 60 kWh cargada a 7 kW tarda unas 8,5 horas desde vacía.", lec:"16.3" }
  ],
  lecciones: [
    {
      id: "16.1", e: true, t: "Tipos de electrificación", min: 35,
      d: "Microhíbrido (MHEV), híbrido (HEV), híbrido enchufable (PHEV), eléctrico de batería (BEV) y de celda de combustible (FCEV).",
      preg: "«Híbrido», «enchufable», «eléctrico», «48 V»… Las agencias usan muchas palabras. ¿Qué tiene de verdad cada carro?",
      obj: ["Distinguir los tipos de vehículos electrificados.", "Comparar sus ventajas e inconvenientes.", "Elegir el tipo adecuado según el uso."],
      txt: `Ya viste la idea general en la lección [4.10](#/leccion/4.10). Ahora, con más detalle:

## Microhíbrido (MHEV, «híbrido ligero», 48 V)
- Un **motor-generador** pequeño (a menudo integrado en lugar del alternador, movido por la banda) y una batería de **48 V** (o 12 V mejorada).
- Hace **start-stop** muy suave, recupera algo de energía al frenar y **ayuda** al motor al acelerar.
- **No** mueve el carro solo con electricidad.
- Ahorro: un **5–15 %**. Barato y sencillo. No se enchufa.

## Híbrido completo (HEV)
- Un motor de combustión, **uno o dos motores eléctricos** y una batería de **alto voltaje** pequeña (1–2 kWh, 200–300 V).
- Puede moverse **solo en eléctrico** distancias cortas y a poca velocidad (estacionamientos, tráfico lento).
- Recarga la batería con el **frenado regenerativo** y con el motor de combustión. **No se enchufa.**
- Ahorro muy notable en **ciudad** (consumos de 20–25 km/L en carros medianos); en carretera, la ventaja es menor.
- Muy fiable: hay híbridos con más de 300 000 km con su batería original.

## Híbrido enchufable (PHEV)
- Como el híbrido, pero con una batería **mucho más grande** (8–25 kWh) que se **carga enchufándola**.
- Recorre **40–100 km en eléctrico** y, cuando se agota, funciona como un híbrido normal.
- Ideal si tus trayectos diarios caben en su autonomía eléctrica y **puedes cargar en casa**: casi no gastas gasolina en el día a día y tienes motor para viajes largos.
- Si **no lo cargas**, llevas una batería pesada que no aprovechas y puede gastar **más** que un híbrido normal.

## Eléctrico de batería (BEV)
- Solo **motor(es) eléctrico(s)** y una batería grande (40–100 kWh o más).
- Autonomía de **250–600 km** según el modelo, la velocidad, el clima y el uso del clima.
- Muy eficiente, silencioso, con mucho par desde cero y **muy poco mantenimiento**.
- Necesita **infraestructura de carga**: lo ideal es cargar en casa o en el trabajo.

## Eléctrico de autonomía extendida (EREV)
- Lo mueve siempre el motor eléctrico, pero lleva un **motor de combustión pequeño que solo funciona como generador** para recargar la batería.

## De celda de combustible (FCEV)
- Lleva **hidrógeno** a alta presión (700 bar) y una **celda de combustible** que lo combina con el oxígeno del aire para producir **electricidad** (y agua). Un motor eléctrico mueve el carro.
- Se carga en pocos minutos, pero hay muy pocas estaciones de hidrógeno y el hidrógeno es caro.

## ¿Cuál conviene?
| Tu situación | Opción probable |
|---|---|
| Mucha ciudad, no puedes cargar en casa | **HEV** |
| Trayectos diarios cortos, puedes cargar en casa, viajes largos ocasionales | **PHEV** o **BEV** |
| Puedes cargar en casa y casi siempre recorres menos de 300 km al día | **BEV** |
| Mucha carretera y lugares sin carga | Híbrido o un buen motor de combustión |
| Presupuesto ajustado y quieres algo de ahorro | **MHEV** o HEV |`,
      asi: `Busca en la parte trasera o en los costados de carros en la calle los emblemas «Hybrid», «Plug-in», «e-», «EV» o «48V». En un híbrido verás un indicador de flujo de energía en el tablero; en un enchufable, una tapa de carga además de la de gasolina; en un eléctrico, solo la tapa de carga.`,
      ej: `**Elegir según el uso.** Lucía maneja 30 km al día en ciudad y puede cargar en la cochera; dos veces al año viaja 600 km. Un **PHEV** con 60 km de autonomía eléctrica cubre su día a día casi sin gasolina, y en los viajes usa el motor de combustión. Su hermano Raúl vive en un edificio sin cargador y maneja 80 km diarios en el tráfico: un **HEV** le da un gran ahorro sin depender de cargar.`,
      prac: { s:"v", t:"Decide qué tipo de electrificado te conviene", tiempo:"15 min", h:"Tus datos de manejo.", pasos:["Anota cuántos km manejas al día y cuántos viajes largos haces al año.", "Indica si puedes cargar en casa o en el trabajo.", "Usa la tabla de la lección para elegir el tipo más adecuado.", "Compara el costo por km con la [calculadora C6](#/calculadora/C6) en modo gasolina y eléctrico."], obs:"Sabes qué tipo de vehículo encaja con tu uso.", calc:"C6" },
      mitos: ["«Todos los híbridos se enchufan.» Solo los enchufables (PHEV).", "«Un PHEV siempre ahorra.» Si no se carga, puede gastar más que un híbrido.", "«Los microhíbridos se mueven en eléctrico.» Solo ayudan al motor."],
      taller: `Al comprar un electrificado usado, pide un informe del estado de la batería de alto voltaje (lección [16.8](#/leccion/16.8)). El servicio de sus sistemas de alto voltaje debe hacerlo un taller capacitado.`,
      res: ["MHEV: ayuda eléctrica y start-stop, no se mueve en eléctrico.", "HEV: se mueve en eléctrico distancias cortas y se recarga solo.", "PHEV: batería grande que se enchufa, 40–100 km en eléctrico.", "BEV: solo eléctrico, 250–600 km de autonomía.", "Elige según tus trayectos y si puedes cargar en casa."],
      q: [
        { t:"om", p:"¿Qué tipo de vehículo NO puede moverse solo con electricidad?", o:["Microhíbrido (MHEV)", "Híbrido (HEV)", "Enchufable (PHEV)", "Eléctrico (BEV)"], c:0, e:"Solo ayuda al motor de combustión." },
        { t:"om", p:"Un PHEV que nunca se carga…", o:["Puede gastar más que un híbrido normal", "Gasta cero gasolina", "No funciona", "Se carga solo al 100 %"], c:0, e:"Lleva una batería pesada sin aprovecharla." },
        { t:"vf", p:"Un híbrido normal (HEV) no necesita enchufarse.", c:true, e:"Se recarga con el frenado y el motor." },
        { t:"om", p:"¿Qué produce una celda de combustible a partir del hidrógeno?", o:["Electricidad y agua", "Gasolina", "Humo negro", "Aceite"], c:0, e:"La electricidad mueve el motor eléctrico." },
        { t:"om", p:"No puedes cargar en casa y manejas mucho en ciudad. ¿Qué tipo conviene más?", o:["Híbrido (HEV)", "Eléctrico de batería", "Celda de combustible", "Ninguno"], c:0, e:"Ahorra mucho en ciudad sin depender de cargar." }
      ]
    },
    {
      id: "16.2", e: true, t: "Motor eléctrico e inversor", min: 40,
      d: "Motor síncrono y de inducción, inversor de CD a CA, par instantáneo, una sola marcha.",
      preg: "Un motor eléctrico de carro tiene unas pocas piezas que giran y puede durar más de un millón de kilómetros. ¿Cómo funciona?",
      obj: ["Explicar cómo funciona un motor eléctrico de tracción.", "Describir la función del inversor.", "Comparar su comportamiento con el de un motor de combustión."],
      txt: `## El principio
Un motor eléctrico convierte electricidad en giro usando **campos magnéticos**: imanes o electroimanes que se atraen y se repelen. Tiene dos partes:
- **Estator:** la parte fija, con **bobinas** de cobre alrededor.
- **Rotor:** la parte que gira, en el centro.

Si por las bobinas del estator circula **corriente alterna trifásica**, se crea un **campo magnético giratorio** que «arrastra» al rotor. Cuanto más rápido gira el campo (más **frecuencia**), más rápido gira el rotor; cuanta más corriente, más **par**.

## Los dos tipos principales
| Tipo | Rotor | Características |
|---|---|---|
| **Síncrono de imanes permanentes (PMSM)** | Con **imanes** (de tierras raras) | Muy **eficiente** (95 % o más), compacto. El más usado |
| **De inducción (asíncrono)** | Barras de cobre o aluminio, sin imanes | Robusto, sin tierras raras, un poco menos eficiente a baja carga. Se usa en algunos carros, a veces en un eje |
| **Síncrono de rotor bobinado** | Con electroimanes | Sin imanes, buena eficiencia |

## El inversor: el «cerebro» de potencia
La batería entrega **corriente directa** (CD). El motor necesita **corriente alterna trifásica** con frecuencia y potencia variables. El **inversor** (electrónica de potencia) la convierte, conmutando miles de veces por segundo con transistores de potencia (IGBT o de carburo de silicio).
- Controla la **velocidad** y el **par** del motor según el pedal del acelerador.
- Al frenar o levantar el pie, hace funcionar el motor como **generador** y devuelve energía a la batería (lección [16.4](#/leccion/16.4)).
- Se **calienta**: tiene su propio circuito de refrigeración por líquido.
- Trabaja con cientos de voltios: es parte del sistema de **alto voltaje** 🔴.

## Por qué se siente tan distinto
- **Par máximo desde 0 rpm:** el motor eléctrico da toda su fuerza al instante. Por eso los eléctricos aceleran con tanta fuerza al salir de un semáforo.
- **Gira muy alto:** 12 000–20 000 rpm, así que basta con una **sola relación** de reducción (unos 8–10 : 1) y un diferencial: **no hay caja de cambios** de varias marchas ni embrague.
- **Eficiencia** de 90–97 %, frente al 25–40 % de un motor de combustión (lección [1.4](#/leccion/1.4)).
- **Pocas piezas móviles:** el rotor y sus rodamientos. No hay aceite de motor, bujías, válvulas, banda de tiempo ni escape.
- **Silencio:** por eso muchos países obligan a los eléctricos a emitir un **sonido** a baja velocidad para avisar a los peatones.

## Uno, dos o tres motores
- **Un motor:** tracción delantera o trasera.
- **Dos motores** (uno por eje): tracción **integral** controlada electrónicamente.
- **Tres o cuatro motores:** control independiente de cada rueda en modelos de alto desempeño.`,
      asi: `Si tienes acceso a un eléctrico, nota la aceleración desde parado: inmediata y sin cambios de marcha. Bajo el cofre o en la parte trasera verás cables **naranjas** gruesos que van del inversor al motor (no los toques). En la ficha técnica, compara su potencia y par con los de un carro de combustión: el par suele ser altísimo.`,
      ej: `**¿Por qué una sola marcha?** Un motor eléctrico gira hasta 16 000 rpm. Con una reducción de 9 : 1 y llantas de 0,68 m de diámetro, a 16 000 rpm el carro iría a 16 000 / 9 × π × 0,68 × 0,06 ≈ **228 km/h**, y desde 0 rpm ya tiene todo su par. Un motor de combustión, en cambio, solo tiene un rango útil de 1500 a 6500 rpm, por eso necesita varias marchas (lección [9.1](#/leccion/9.1)).`,
      prac: { s:"v", t:"Compara un motor eléctrico con uno de combustión", tiempo:"15 min", h:"Fichas técnicas de un eléctrico y de un carro de combustión parecido.", pasos:["Anota potencia, par y rpm máximas de ambos.", "Calcula con la [calculadora C3](#/calculadora/C3) la potencia de cada uno a 2000 rpm usando su par.", "Cuenta cuántas marchas tiene cada transmisión.", "Escribe tres diferencias en el mantenimiento."], obs:"Ves que el eléctrico tiene más par a bajas rpm y menos mantenimiento.", calc:"C3" },
      mitos: ["«Los motores eléctricos se queman fácilmente.» Están refrigerados y controlados; duran muchísimo.", "«Los eléctricos tienen caja de cambios.» Casi todos usan una sola relación.", "«El inversor es un cargador.» Convierte la CD de la batería en CA para el motor (y al revés al regenerar)."],
      taller: `El motor eléctrico, el inversor y sus cables son sistemas de **alto voltaje** 🔴: solo personal capacitado, con guantes dieléctricos y procedimientos de desconexión, puede trabajar en ellos.`,
      res: ["El motor eléctrico gira por un campo magnético giratorio en el estator.", "Los más comunes son síncronos de imanes permanentes.", "El inversor convierte la CD de la batería en CA trifásica y controla el par.", "Par máximo desde 0 rpm y una sola relación de reducción.", "Eficiencia de 90–97 % y muy pocas piezas móviles."],
      q: [
        { t:"om", p:"¿Qué hace el inversor de un carro eléctrico?", o:["Convierte la corriente directa de la batería en alterna para el motor", "Carga la batería de 12 V solamente", "Enfría el motor", "Cambia las marchas"], c:0, e:"También controla la velocidad y el par." },
        { t:"om", p:"¿Por qué los eléctricos aceleran con tanta fuerza al salir?", o:["Porque tienen el par máximo desde 0 rpm", "Porque son más ligeros siempre", "Porque tienen 10 marchas", "Porque usan gasolina especial"], c:0, e:"No necesitan subir de rpm." },
        { t:"vf", p:"La mayoría de los carros eléctricos tienen una sola relación de reducción.", c:true, e:"El motor gira muy alto y tiene par desde cero." },
        { t:"om", p:"¿Qué tipo de motor eléctrico es el más usado en carros?", o:["Síncrono de imanes permanentes", "De vapor", "De dos tiempos", "Rotativo Wankel"], c:0, e:"Es muy eficiente y compacto." },
        { t:"om", p:"¿Qué mantenimiento NO necesita un motor eléctrico?", o:["Cambio de aceite de motor y bujías", "Revisión del refrigerante del inversor", "Revisión de llantas", "Revisión de frenos"], c:0, e:"No tiene combustión." }
      ]
    },
    {
      id: "16.3", e: true, t: "Baterías de alto voltaje", min: 40,
      d: "Celdas de litio, kWh frente a kW, autonomía, gestión térmica, degradación y garantía.",
      preg: "¿Cuánto dura la batería de un carro eléctrico y cómo puedes hacer que dure más?",
      obj: ["Describir cómo está formada una batería de alto voltaje.", "Distinguir kWh y kW y calcular la autonomía.", "Aplicar los hábitos que reducen la degradación."],
      txt: `## Cómo es por dentro
La batería de un eléctrico (o de un híbrido) está formada por miles de **celdas** de **iones de litio** agrupadas en **módulos**, que forman el **paquete** (*pack*). Cada celda tiene unos 3,6–3,7 V; conectadas en serie y en paralelo dan **300–800 V** y la capacidad deseada.
- Hay varias **químicas**: **NMC/NCA** (níquel, más energía por kilo y más autonomía) y **LFP** (litio-hierro-fosfato: menos densidad, pero más barata, más durable y más segura; se puede cargar al 100 % a diario sin problema).
- Un **sistema de gestión de la batería (BMS)** vigila el voltaje y la temperatura de cada celda, equilibra la carga y protege la batería.
- Un sistema de **gestión térmica** (líquido refrigerante y, a veces, bomba de calor) la mantiene en su temperatura ideal: más o menos entre **15 y 35 °C**.
- El paquete va en el **piso** del carro: centro de gravedad bajo y más espacio.

## kWh y kW
- **kWh (kilowatt-hora):** **energía**. Es el «tamaño del tanque». Una batería de **60 kWh** guarda 60 kWh.
- **kW (kilowatt):** **potencia**. Es qué tan rápido se usa o se carga la energía. Un motor de 150 kW, un cargador de 7 kW.

**Autonomía aproximada = kWh útiles / consumo por km.** Un carro que gasta **16 kWh/100 km** con una batería de **60 kWh** útiles recorre unos 60 / 16 × 100 ≈ **375 km**.

## Qué reduce la autonomía
- **Velocidad alta** en carretera (la resistencia del aire crece con el cuadrado de la velocidad).
- **Frío:** la química es más lenta y la calefacción gasta mucho. En invierno la autonomía puede bajar un **20–40 %**. La **bomba de calor** y precalentar el carro **mientras está enchufado** ayudan mucho.
- **Calor extremo** con mucho aire acondicionado.
- Carga pesada, remolque, llantas bajas o anchas, aceleraciones fuertes.

## La degradación
Con los años y los ciclos de carga, la batería pierde algo de capacidad. Los datos de muchos carros muestran pérdidas típicas de **1–3 % por año** al principio, que luego se estabilizan. Muchos fabricantes dan **garantía de 8 años o 160 000 km** (o más) con al menos un **70 %** de capacidad.

**Hábitos que la cuidan** (especialmente en químicas NMC):
1. En el día a día, carga hasta **80–90 %** (salvo que sea LFP o el fabricante diga otra cosa) y no la dejes por debajo de **10–20 %** mucho tiempo.
2. Usa la **carga rápida** cuando la necesites (viajes), no como forma habitual de cargar.
3. Evita dejarla **al 100 % o casi vacía** varios días, sobre todo con calor.
4. Si vas a dejar el carro parado semanas, déjala alrededor del **50 %**.
5. Estaciona a la sombra en climas muy calurosos.

## La batería de 12 V
Los eléctricos y los híbridos **también** tienen una pequeña batería de **12 V** para la electrónica, las luces y para «despertar» el sistema de alto voltaje. Si se descarga, el carro **no enciende** aunque la batería grande esté llena. Se puede pasar corriente a esa batería de 12 V siguiendo el manual.`,
      asi: `En un eléctrico, la pantalla muestra el estado de carga (%) y la autonomía estimada. Observa cómo cambia la autonomía con el clima encendido o en carretera. En el manual busca la química de la batería, su capacidad útil (kWh), la garantía y la recomendación de límite de carga diaria.`,
      ej: `**Autonomía en invierno.** Un eléctrico con 64 kWh útiles gasta 15 kWh/100 km en primavera: 64 / 15 × 100 ≈ **427 km**. En una mañana de −5 °C, entre la calefacción y la química fría, gasta 21 kWh/100 km: 64 / 21 × 100 ≈ **305 km**, casi un 30 % menos. Si lo precalienta mientras está enchufado, la energía de la calefacción inicial sale de la red y no de la batería, y recupera parte de esa autonomía.`,
      prac: { s:"v", t:"Calcula la autonomía y la degradación", tiempo:"15 min", h:"Ficha técnica de un eléctrico, la calculadora C17.", pasos:["Anota la capacidad útil de la batería y el consumo homologado.", "Calcula la autonomía teórica.", "Recalcula con un consumo un 30 % mayor (invierno o autopista rápida).", "Calcula cuánta capacidad tendría tras 8 años perdiendo 2 % al año."], obs:"Sabes cuánto cambia la autonomía según el uso y con los años.", alt:"Usa 60 kWh y 16 kWh/100 km como datos de ejemplo." },
      mitos: ["«La batería de un eléctrico hay que cambiarla a los 3 años.» Suele durar mucho más; la garantía típica es de 8 años.", "«Cargar al 100 % siempre es lo mejor.» En químicas NMC conviene 80–90 % en el día a día; las LFP sí toleran el 100 %.", "«En invierno los eléctricos no sirven.» Pierden autonomía, pero funcionan; precalentar enchufado ayuda mucho."],
      taller: `La batería de alto voltaje se diagnostica en un taller especializado con escáner (estado de salud, equilibrio de celdas). **Nunca** abras una batería de alto voltaje ni intentes reparar módulos 🔴: además del voltaje, puede incendiarse.`,
      res: ["La batería está formada por miles de celdas de litio en módulos.", "kWh es energía (tanque); kW es potencia (velocidad de uso o carga).", "Autonomía = kWh útiles / consumo por km.", "El frío y la velocidad reducen la autonomía.", "Carga diaria al 80–90 % (salvo LFP) y carga rápida solo cuando haga falta."],
      q: [
        { t:"num", p:"Una batería de 50 kWh útiles y un consumo de 16 kWh/100 km. ¿Autonomía en km? (redondea)", r:312.5, tol:0.02, u:"km", e:"50 / 16 × 100 = 312,5 km." },
        { t:"om", p:"¿Qué mide el kWh?", o:["La energía que guarda la batería", "La potencia del motor", "La velocidad del carro", "El voltaje"], c:0, e:"Es el tamaño del «tanque»." },
        { t:"vf", p:"En invierno la autonomía de un eléctrico puede bajar un 20–40 %.", c:true, e:"Por la química fría y la calefacción." },
        { t:"om", p:"¿Qué hábito cuida más una batería NMC en el día a día?", o:["Cargar hasta 80–90 % y usar la carga rápida solo cuando haga falta", "Cargar siempre al 100 % con carga rápida", "Dejarla en 0 % varios días", "No cargarla nunca"], c:0, e:"Reduce la degradación." },
        { t:"om", p:"Un eléctrico con la batería grande llena no enciende. ¿Qué puede estar descargado?", o:["La batería de 12 V", "El tanque de gasolina", "El aceite", "Las bujías"], c:0, e:"La batería de 12 V «despierta» el sistema." }
      ]
    },
    {
      id: "16.4", t: "Frenado regenerativo", min: 30,
      d: "Recuperar energía al frenar; conducción con un solo pedal; por qué duran más las pastillas.",
      preg: "En un carro de gasolina, cada frenada convierte en calor energía que pagaste. ¿Qué hace distinto un eléctrico?",
      obj: ["Explicar cómo funciona el frenado regenerativo.", "Usar la conducción con un solo pedal.", "Entender por qué los frenos duran más y qué cuidado necesitan."],
      txt: `## La idea
Un motor eléctrico es **reversible**: si lo haces girar, funciona como **generador**. Cuando sueltas el acelerador o pisas el freno en un híbrido o eléctrico, el inversor hace que el motor **genere electricidad** a partir del movimiento del carro. Esa energía vuelve a la **batería**, y la resistencia del generador **frena** el carro. Es el **frenado regenerativo**.

Así se recupera una parte de la energía cinética (lección [2.1](#/leccion/2.1)) que en un carro normal se convertiría en calor en los frenos. En ciudad, con muchas frenadas, puede devolver un **15–30 %** de la energía y aumentar mucho la autonomía. En bajadas largas, el carro **se recarga** mientras baja.

## Freno combinado
Cuando pisas el pedal del freno, una computadora reparte el frenado entre:
- El **regenerativo** (primero, siempre que pueda).
- Los **frenos de fricción** normales (discos y pastillas), cuando hace falta más fuerza, a muy baja velocidad, con la batería llena o en una frenada de emergencia.
El paso de uno a otro está diseñado para que **no se note**.

Limitaciones del regenerativo:
- Con la batería **llena** (por ejemplo, al salir de casa cargado al 100 %) o muy **fría**, casi no puede regenerar: el carro frena menos al soltar el acelerador y usa más los frenos normales.
- La potencia de regeneración es limitada: en una frenada fuerte, la mayor parte la hacen los frenos de fricción.

## Manejar con un solo pedal
Muchos eléctricos permiten elegir **cuánto** regenerar al soltar el acelerador (con levas, un selector o la posición **B**). En el nivel máximo, el carro frena con fuerza al levantar el pie e incluso **se detiene** por completo: es la conducción con **un solo pedal**.
- Se maneja dosificando el acelerador: lo sueltas poco a poco para frenar.
- Con práctica es muy cómodo en ciudad y maximiza la recuperación de energía.
- El pedal del freno sigue ahí para frenadas fuertes o de emergencia: **ten el pie listo**.
- Las luces de freno se encienden cuando la regeneración desacelera fuerte.

## Los frenos de fricción duran más… pero se oxidan
Como los frenos normales trabajan mucho menos, las **pastillas** de un eléctrico pueden durar **más de 100 000 km**. Pero los **discos** se usan tan poco que pueden **oxidarse** y las **guías** del caliper **trabarse**, sobre todo en climas húmedos o con sal. Por eso:
- De vez en cuando, haz algunas **frenadas firmes** con el pedal (en un lugar seguro) para limpiar los discos.
- Revisa los frenos y lubrica las guías en los servicios, aunque las pastillas estén casi nuevas.
- El **líquido de frenos** se sigue cambiando cada 2 años (absorbe humedad igual).`,
      asi: `En un híbrido o eléctrico, observa el indicador de energía en el tablero: al soltar el acelerador o frenar suave, la aguja o la barra se va a la zona de «carga» o «regeneración». En una bajada larga, verás que el porcentaje de batería **sube**. Busca en el manual cómo se ajusta el nivel de regeneración.`,
      ej: `**Bajar la montaña recargando.** Un eléctrico sale de un pueblo en la sierra con el 60 % de batería y baja 25 km hasta la ciudad. Usando el máximo de regeneración, llega con el **66 %**: recuperó energía en la bajada y casi no usó los frenos de fricción, que llegaron fríos. Un carro de combustión, en la misma bajada, habría convertido toda esa energía en calor en los frenos (o en el freno de motor) y consumido algo de combustible.`,
      prac: { s:"v", t:"Explora la regeneración (si tienes acceso a un híbrido o eléctrico)", tiempo:"15 min", h:"Un híbrido o eléctrico, una calle tranquila.", seg:"Calle sin tráfico detrás; pie listo para el freno.", pasos:["Observa el indicador de energía al acelerar, al soltar el acelerador y al frenar suave.", "Si el carro permite elegir el nivel de regeneración, prueba los niveles a baja velocidad.", "Prueba la conducción con un solo pedal en un estacionamiento vacío.", "Anota cuánta batería recuperas en una bajada."], obs:"Ves cómo el carro recupera energía al desacelerar.", alt:"Calcula cuánta energía cinética tiene un carro de 1800 kg a 60 km/h (lección 2.1) y cuánta se recuperaría con un 60 % de eficiencia." },
      mitos: ["«El frenado regenerativo frena tanto como los frenos normales.» En frenadas fuertes, la mayor parte la hacen los frenos de fricción.", "«Los frenos de un eléctrico no necesitan mantenimiento.» Los discos se oxidan y las guías se traban por falta de uso.", "«Con un solo pedal no hace falta el freno.» Para emergencias, siempre se usa el pedal del freno."],
      taller: `Revisa los frenos de un eléctrico o híbrido en cada servicio, aunque las pastillas estén bien: busca discos oxidados y guías trabadas. Algunos carros necesitan poner los frenos en **modo de servicio** con escáner antes de trabajar en ellos (el sistema puede activarlos solo).`,
      res: ["El motor eléctrico funciona como generador al desacelerar y recarga la batería.", "Puede recuperar un 15–30 % de la energía en ciudad.", "Con la batería llena o fría, regenera poco.", "La conducción con un solo pedal maximiza la recuperación.", "Las pastillas duran más, pero los discos pueden oxidarse por falta de uso."],
      q: [
        { t:"om", p:"¿Qué hace el motor eléctrico durante el frenado regenerativo?", o:["Funciona como generador y recarga la batería", "Gira más rápido", "Se apaga", "Calienta los frenos"], c:0, e:"Convierte el movimiento en electricidad." },
        { t:"om", p:"¿Cuándo regenera menos un eléctrico?", o:["Con la batería llena o muy fría", "En bajadas", "En ciudad", "Con la batería a la mitad"], c:0, e:"La batería no puede aceptar más energía." },
        { t:"vf", p:"En un eléctrico, los discos de freno pueden oxidarse por usarse poco.", c:true, e:"Conviene hacer frenadas firmes de vez en cuando." },
        { t:"om", p:"En la conducción con un solo pedal, ¿cómo frenas normalmente?", o:["Soltando el acelerador poco a poco", "Con el freno de mano", "Apagando el carro", "Poniendo neutral"], c:0, e:"Para emergencias se usa el pedal del freno." },
        { t:"om", p:"¿Qué sigue siendo necesario cambiar cada 2 años en un eléctrico?", o:["El líquido de frenos", "El aceite de motor", "Las bujías", "La banda de tiempo"], c:0, e:"Absorbe humedad igual que en cualquier carro." }
      ]
    },
    {
      id: "16.5", t: "Cómo funciona un híbrido", min: 40,
      d: "En serie, en paralelo y con divisor de potencia (planetario); modos de manejo.",
      preg: "En un híbrido, a veces el motor de gasolina se enciende con el carro detenido y otras veces se apaga a 60 km/h. ¿Quién decide y por qué?",
      obj: ["Distinguir las arquitecturas híbridas.", "Explicar el divisor de potencia con engranes planetarios.", "Entender los modos de funcionamiento de un híbrido."],
      txt: `Un híbrido combina un **motor de combustión** y uno o más **motores eléctricos**. La computadora decide en cada momento cuál usar, buscando el menor consumo. Hay tres arquitecturas principales.

## 1. Híbrido en serie
El motor de combustión **no mueve las ruedas**: solo mueve un **generador** que produce electricidad para la batería y el motor eléctrico, que es el único que mueve el carro. El motor de combustión puede trabajar siempre en su punto más eficiente. Es el principio de los eléctricos de autonomía extendida (EREV) y de algunos híbridos actuales, que en carretera a velocidad constante pueden además conectar el motor directamente a las ruedas con un embrague.

## 2. Híbrido en paralelo
El motor de combustión y el eléctrico pueden mover las ruedas **juntos o por separado**, a través de una transmisión (a menudo automática o de doble embrague) con el motor eléctrico entre el motor y la caja. Es sencillo de añadir a un tren motriz convencional; muchos microhíbridos y algunos híbridos completos son así.

## 3. Híbrido serie-paralelo con divisor de potencia
Es el sistema de los híbridos más vendidos del mundo. Usa un **conjunto de engranes planetarios** (lección [10.2](#/leccion/10.2)) llamado **divisor de potencia**:
- El **motor de gasolina** está unido al **portasatélites**.
- Un **motor-generador pequeño (MG1)** está unido al **sol**.
- Un **motor-generador grande (MG2)** y las **ruedas** están unidos a la **corona**.

Controlando la velocidad del MG1, la computadora puede hacer que el motor de gasolina gire a las rpm más eficientes **sin importar la velocidad del carro**: funciona como una **transmisión continuamente variable electrónica** (e-CVT), sin bandas ni embragues. Parte de la potencia del motor va directo a las ruedas por los engranes, y otra parte se convierte en electricidad en el MG1 y vuelve a las ruedas a través del MG2, o carga la batería.

## Los modos de funcionamiento
| Situación | Qué hace el híbrido |
|---|---|
| **Arranque y velocidad baja** | Solo eléctrico (si la batería tiene carga) |
| **Aceleración fuerte** | Motor de gasolina **y** eléctrico juntos: máxima potencia |
| **Crucero** | Motor de gasolina en su punto eficiente; el sobrante carga la batería |
| **Desaceleración y frenado** | Regeneración: carga la batería, motor de gasolina apagado |
| **Detenido** | Motor apagado (salvo que la batería necesite carga, el motor esté frío o el clima lo pida) |
| **Batería baja** | El motor de gasolina se enciende para cargarla, aunque el carro esté detenido |

Por eso el motor de gasolina **se enciende y se apaga solo** todo el tiempo: es normal.

## Ciclo Atkinson
Muchos híbridos usan motores de gasolina con **ciclo Atkinson**: cierran la válvula de admisión tarde, de modo que la carrera de expansión es mayor que la de compresión. Son **más eficientes** pero tienen **menos potencia**; el motor eléctrico compensa esa falta de fuerza.

## Mantenimiento de un híbrido
- El motor de gasolina sigue necesitando **aceite** (a menudo muy delgado, como 0W-16 o 0W-20), filtros y bujías, aunque se desgasta menos porque trabaja menos.
- La **batería híbrida** tiene un **ventilador** y una **toma de aire** (a menudo en la cabina, junto a un asiento trasero) que debe estar **limpia**: si se tapa, la batería se calienta y se degrada ([P0A80](#/obd/P0A80)).
- El **inversor** tiene su propio circuito de refrigerante.`,
      asi: `Si tienes acceso a un híbrido, observa en la pantalla el diagrama de flujo de energía: motor → ruedas, batería → ruedas, ruedas → batería. Al detenerte, el motor de gasolina se apaga; al acelerar fuerte, se enciende. Busca la toma de aire de la batería híbrida (rejilla junto a un asiento trasero o en la cajuela).`,
      ej: `**El motor que se enciende detenido.** Una mañana fría, Pedro arranca su híbrido y, aunque está detenido, el motor de gasolina se enciende y se queda funcionando. ¿Falla? No: con el motor frío, el híbrido lo mantiene encendido para calentar el catalizador (reducir emisiones) y dar calefacción. También lo hace si la batería está baja. Después de unos minutos, ya caliente, el motor vuelve a apagarse en los semáforos.`,
      prac: { s:"v", t:"Explica los modos de un híbrido", tiempo:"15 min", h:"La simulación S10 (engranes planetarios).", pasos:["En la simulación [S10](#/simulacion/S10), recuerda cómo funciona un conjunto planetario.", "Dibuja el divisor de potencia: motor de gasolina, MG1 y MG2 en cada pieza del planetario.", "Completa la tabla de modos con lo que harías tú en cada situación si fueras la computadora.", "Si tienes acceso a un híbrido, observa en qué situaciones se enciende el motor de gasolina."], obs:"Entiendes por qué el motor de gasolina se enciende y se apaga solo.", sim:"S10" },
      mitos: ["«Si el motor de un híbrido se enciende detenido, es una falla.» Puede estar cargando la batería, calentando el catalizador o dando calefacción.", "«Los híbridos no necesitan cambio de aceite.» El motor de gasolina lo necesita.", "«El divisor de potencia es una CVT de banda.» Es un conjunto de engranes planetarios controlado eléctricamente."],
      taller: `Lleva el híbrido a un taller capacitado en alto voltaje para el diagnóstico de la batería híbrida y del inversor. Limpia (o pide limpiar) la toma de aire y el filtro del ventilador de la batería según el manual.`,
      res: ["En serie, el motor de gasolina solo genera electricidad.", "En paralelo, ambos motores pueden mover las ruedas.", "El divisor de potencia planetario funciona como una e-CVT.", "El híbrido usa eléctrico a baja velocidad, ambos al acelerar fuerte y regenera al frenar.", "Mantén limpia la toma de aire de la batería híbrida."],
      q: [
        { t:"om", p:"En un híbrido en serie, ¿qué mueve las ruedas?", o:["Solo el motor eléctrico", "Solo el motor de gasolina", "Los dos siempre", "Ninguno"], c:0, e:"El motor de gasolina solo genera electricidad." },
        { t:"om", p:"¿Qué pieza usa el divisor de potencia de muchos híbridos?", o:["Un conjunto de engranes planetarios", "Una banda de CVT", "Un embrague de doble disco", "Una caja manual"], c:0, e:"Funciona como una e-CVT." },
        { t:"vf", p:"En un híbrido, el motor de gasolina puede encenderse con el carro detenido para cargar la batería.", c:true, e:"También para calentar el catalizador o dar calefacción." },
        { t:"om", p:"¿Por qué usan muchos híbridos motores de ciclo Atkinson?", o:["Porque son más eficientes, y el motor eléctrico compensa su menor potencia", "Porque son más potentes", "Porque no necesitan aceite", "Porque son de dos tiempos"], c:0, e:"Priorizan el consumo." },
        { t:"om", p:"¿Qué debe mantenerse limpio para cuidar la batería de un híbrido?", o:["Su toma de aire y el ventilador", "El tapón de la gasolina", "El filtro de aceite", "Los limpiaparabrisas"], c:0, e:"Si se tapa, la batería se calienta." }
      ]
    },
    {
      id: "16.6", t: "La carga", min: 35,
      d: "Niveles 1, 2 y carga rápida en CD; conectores; tiempo y costo.",
      preg: "Con el mismo carro, cargar puede tardar 30 minutos o 30 horas. ¿De qué depende?",
      obj: ["Distinguir los niveles de carga.", "Conocer los conectores más comunes.", "Calcular el tiempo y el costo de una carga."],
      txt: `## Corriente alterna y directa
La red eléctrica de tu casa da **corriente alterna (CA)**; la batería solo se carga con **corriente directa (CD)**. Hay dos formas de cargar:
- **En CA:** el carro tiene un **cargador a bordo** que convierte la CA en CD. Su potencia máxima (por ejemplo, 7,4 u 11 kW) limita la velocidad de carga, aunque la estación pueda dar más.
- **En CD (carga rápida):** la conversión la hace la **estación**, que manda CD directamente a la batería con mucha más potencia.

## Los niveles de carga
| Nivel | Fuente | Potencia típica | Km de autonomía por hora (aprox.) | Uso |
|---|---|---|---|---|
| **Nivel 1** | Contacto doméstico con el cable que trae el carro | 1,4–2,3 kW | 8–15 km | Emergencia o PHEV con batería pequeña |
| **Nivel 2** | Cargador de pared (*wallbox*) o estación pública en CA | 3,7–22 kW (normalmente 7,4–11) | 35–70 km | **Casa**, trabajo, estacionamientos |
| **Carga rápida en CD** | Estación de carga rápida | 50–350 kW | 300–1000 km | **Viajes** |

## La curva de carga rápida
En carga rápida, la potencia **no** es constante: es alta cuando la batería está baja y **baja mucho a partir del 80 %**, para proteger las celdas. Por eso en un viaje conviene cargar **del 10–20 % al 80 %**: es lo más rápido. Pasar del 80 al 100 % puede tardar casi lo mismo que del 10 al 80 %. La batería también carga más lento si está **fría**: muchos carros la **precalientan** al navegar hacia un cargador rápido.

## Conectores
| Conector | Dónde |
|---|---|
| **Tipo 1 (J1772)** | CA en Norteamérica, Japón y algunos países de Latinoamérica |
| **Tipo 2 (Mennekes)** | CA en Europa y cada vez más países |
| **CCS1 / CCS2** | Carga rápida en CD (Tipo 1 o 2 con dos pines extra) |
| **NACS** | Norteamérica, CA y CD en el mismo conector |
| **CHAdeMO** | CD, en algunos modelos japoneses |
| **GB/T** | China |
Revisa qué conector usa tu carro y si hay adaptadores homologados.

## Calcular el tiempo y el costo
> **Tiempo ≈ energía a cargar / (potencia de carga × eficiencia)**
> **Costo = energía tomada de la red × tarifa**

La eficiencia de carga en CA es de un **85–90 %** (parte se pierde en calor). Usa la [calculadora C17](#/calculadora/C17).

## Cargar en casa
- Lo ideal: un **cargador de pared de nivel 2**, instalado por un **electricista certificado** con su propio circuito, protecciones (interruptor diferencial adecuado) y calibre de cable correcto. Revisa el sitio [«Cómo funciona la electricidad»](../como-funciona-la-electricidad/index.html) para entender la instalación.
- El cable de nivel 1 en un contacto común funciona, pero el contacto y el cable deben estar en buen estado: una carga de horas a 10–12 A calienta las conexiones viejas. **Nunca uses extensiones** comunes ni multicontactos 🔴.
- Si tu tarifa eléctrica tiene horario **nocturno** más barato, programa la carga.`,
      asi: `Si tienes acceso a un eléctrico o PHEV, mira su puerto de carga: identifica el conector (Tipo 1, Tipo 2, CCS…) y busca en la ficha técnica la potencia máxima de su cargador a bordo (kW en CA) y de carga rápida (kW en CD). Busca en un mapa de cargadores cuáles hay cerca de ti.`,
      ej: `**¿Cuánto tarda y cuánto cuesta?** Batería de 60 kWh, del 20 % al 80 % (36 kWh):
- **Nivel 2 de 7,4 kW** (eficiencia 88 %): 36 / (7,4 × 0,88) ≈ **5,5 h**. Energía de la red: 36 / 0,88 ≈ 40,9 kWh. Con una tarifa de 3 por kWh: unos **123**.
- **Carga rápida de 150 kW** (el carro acepta en promedio unos 90 kW en ese tramo): 36 / 90 ≈ **24 minutos**. Con una tarifa de 9 por kWh: unos **350**.
La carga en casa es más lenta pero mucho más barata.`,
      prac: { s:"v", t:"Calcula tiempos y costos de carga", tiempo:"15 min", h:"La calculadora C17, tarifas de tu país.", pasos:["Elige un eléctrico de ejemplo (capacidad de su batería).", "Calcula con la [calculadora C17](#/calculadora/C17) el tiempo del 20 al 80 % en nivel 1, nivel 2 y carga rápida.", "Calcula el costo con la tarifa de tu casa y con una tarifa pública de carga rápida.", "Calcula cuánto te costaría al mes cargar para tus km diarios."], obs:"Sabes cuánto tiempo y dinero te costaría cargar en cada caso.", calc:"C17" },
      mitos: ["«Cargar en un cargador de 150 kW siempre es a 150 kW.» El carro y su batería limitan la potencia, y baja mucho después del 80 %.", "«Se puede cargar con una extensión cualquiera.» Las extensiones comunes se sobrecalientan: es un riesgo de incendio.", "«Cargar en casa es igual de caro que la gasolina.» Suele ser mucho más barato por km."],
      taller: `La instalación de un cargador de pared debe hacerla un **electricista certificado** con un circuito dedicado y las protecciones que indica la normativa. Si un conector o un contacto se calientan, huelen a quemado o tienen marcas oscuras, deja de cargar y llama a un electricista.`,
      res: ["En CA carga el cargador a bordo; en CD, la estación.", "Nivel 1 es lento; nivel 2, para casa; carga rápida, para viajes.", "La carga rápida baja mucho después del 80 %.", "Tiempo ≈ energía / (potencia × eficiencia); costo = energía de la red × tarifa.", "Instala el cargador con un electricista y nunca uses extensiones comunes."],
      q: [
        { t:"om", p:"¿Por qué en un viaje conviene cargar solo hasta el 80 % en carga rápida?", o:["Porque después del 80 % la potencia baja mucho", "Porque es ilegal pasar del 80 %", "Porque la batería explota", "Porque el cargador se apaga"], c:0, e:"Del 80 al 100 % tarda casi tanto como del 10 al 80 %." },
        { t:"om", p:"¿Qué nivel de carga es el ideal para cargar en casa?", o:["Nivel 2 con un cargador de pared", "Carga rápida de 350 kW", "Nivel 1 con una extensión", "Ninguno"], c:0, e:"Es rápido y barato para cargar de noche." },
        { t:"vf", p:"Se puede cargar un eléctrico con una extensión eléctrica común.", c:false, e:"Se sobrecalienta: es un riesgo de incendio.", critica:true },
        { t:"num", p:"Cargas 30 kWh en la batería con una eficiencia del 90 %. ¿Cuántos kWh toma de la red? (redondea a un decimal)", r:33.3, tol:0.01, u:"kWh", e:"30 / 0,9 ≈ 33,3 kWh." },
        { t:"om", p:"¿Qué convierte la CA en CD al cargar en un cargador de pared?", o:["El cargador a bordo del carro", "La batería de 12 V", "El motor eléctrico", "El inversor de la casa"], c:0, e:"Su potencia limita la velocidad de carga en CA." }
      ]
    },
    {
      id: "16.7", e: true, t: "Seguridad con alto voltaje", min: 30,
      d: "Cables naranjas de 200–800 V: nunca tocar; qué sí puede hacer el dueño; vehículos accidentados.",
      preg: "La batería de 12 V de tu carro no puede electrocutarte. La de un eléctrico, sí. ¿Qué es lo que nunca debes tocar?",
      obj: ["Reconocer los componentes de alto voltaje.", "Saber qué tareas puede hacer el dueño y cuáles no.", "Actuar con seguridad ante un vehículo electrificado accidentado o incendiado."],
      txt: `Los híbridos y eléctricos trabajan con **alto voltaje**: de unos **200 V** en híbridos pequeños hasta **800 V** en algunos eléctricos. A diferencia de los 12 V de la batería convencional, **este voltaje puede matar** al atravesar el cuerpo, y además puede producir **arcos eléctricos** y quemaduras graves.

## Cómo reconocer el alto voltaje
- Todos los **cables de alto voltaje son NARANJAS** (por norma internacional). Son gruesos y suelen ir bajo el carro, del paquete de baterías al inversor, al motor, al compresor eléctrico del A/C y al cargador.
- Los componentes tienen **etiquetas de advertencia** con un rayo amarillo.
- La **batería de alto voltaje** (en el piso o bajo los asientos traseros), el **inversor**, el **motor**, el **cargador a bordo**, el **convertidor de CD-CD** (que carga la batería de 12 V) y el **compresor eléctrico** del aire acondicionado.

## Lo que el dueño SÍ puede hacer 🟢🟡
- Revisar la **presión de las llantas**, cambiar una llanta (con la herramienta del carro y los puntos de apoyo correctos; en algunos eléctricos el gato no debe apoyarse bajo la batería).
- Revisar y rellenar el **líquido limpiaparabrisas**.
- Cambiar las **plumas** y el **filtro de cabina**.
- Revisar visualmente los niveles de **líquido de frenos** y de **refrigerante** (sin abrir circuitos del sistema de alto voltaje).
- Cuidar la **batería de 12 V** (pasar corriente siguiendo el manual).
- Lavar el carro (están preparados para ello; no apuntes una hidrolavadora a presión directamente a conectores).

## Lo que NUNCA debe hacer 🔴
- **Tocar, cortar, desconectar o perforar** cualquier cable naranja o componente con la etiqueta de alto voltaje.
- Abrir la **batería de alto voltaje**, el inversor o el motor.
- Quitar el **conector de servicio** (*service plug*) de la batería: es un procedimiento para técnicos con equipo.
- Trabajar en el **compresor del A/C** o en el sistema de refrigeración de la batería.
- Usar el carro si una luz de advertencia del **sistema de alto voltaje** está encendida sin consultar el manual.

Los técnicos capacitados usan **guantes dieléctricos** certificados, herramientas aisladas, desconectan el sistema siguiendo un procedimiento, **esperan** a que se descarguen los capacitores y **comprueban la ausencia de voltaje** antes de tocar nada.

## Si el carro está encendido… o parece apagado
Un eléctrico o un híbrido puede estar **«encendido» en silencio**: el motor no hace ruido. Antes de trabajar en él, asegúrate de que está **apagado** (indicador «READY» apagado), con la llave lejos del carro (las llaves inteligentes cerca pueden encenderlo).

## Vehículo accidentado
- Si estás en un choque con un electrificado: si es seguro, **apágalo** (botón de encendido) y sal. Llama a emergencias e **indica que es eléctrico o híbrido**.
- No toques el carro si hay cables naranjas expuestos, olor a químicos, chispas o humo.
- Un vehículo con la batería **dañada** puede **incendiarse horas o días después** del choque: debe guardarse **lejos de edificios** y otros carros (a unos 15 m).

## Incendio de batería
Las baterías de litio pueden entrar en **descontrol térmico** (*thermal runaway*): se calientan solas, liberan gases tóxicos e inflamables y arden con mucha intensidad, a veces con reignición.
- **Aléjate** y aleja a los demás (por los gases tóxicos).
- **Llama al 911 / 112** y avisa que es un vehículo eléctrico.
- **No intentes apagarlo** tú: un extintor de mano no apaga una batería de litio; los bomberos usan **enormes cantidades de agua** durante mucho tiempo.
Los incendios de eléctricos son **menos frecuentes** por kilómetro que los de carros de combustión, pero son distintos y más difíciles de apagar.`,
      asi: `Si tienes acceso a un híbrido o eléctrico, abre el cofre (o la tapa frontal) y localiza **sin tocar** los cables naranjas y las etiquetas de alto voltaje. Busca en el manual la sección de seguridad del sistema de alto voltaje y la ubicación de la batería de 12 V. Nota cómo se ve el indicador «READY» cuando el carro está encendido y en silencio.`,
      ej: `**El mecánico de confianza que no sabía de alto voltaje.** Andrés lleva su híbrido a un taller de siempre por un ruido bajo el carro. El mecánico, que nunca ha trabajado con híbridos, ve un cable naranja rozando el escape e intenta reacomodarlo con unas pinzas sin desconectar el sistema. Por suerte el aislamiento estaba intacto. Lo correcto: un taller capacitado en alto voltaje desconecta el sistema siguiendo el procedimiento, comprueba la ausencia de voltaje y entonces reacomoda o cambia el cable.`,
      prac: { s:"v", t:"Identifica el alto voltaje sin tocar", tiempo:"15 min", h:"Un híbrido o eléctrico, o su manual o fotos.", seg:"**No toques ningún cable naranja ni componente con etiqueta de alto voltaje.** Solo observa.", pasos:["Abre el cofre o la tapa frontal con el carro apagado y la llave lejos.", "Señala con el dedo, sin tocar, los cables naranjas y las etiquetas de alto voltaje.", "Localiza la batería de 12 V en el manual.", "Escribe qué tareas puedes hacer tú y cuáles son solo del taller."], obs:"Reconoces el alto voltaje y sabes qué no tocar.", alt:"Busca fotos del compartimento de un eléctrico y marca los cables naranjas." },
      mitos: ["«Si el carro está apagado, el alto voltaje no es peligroso.» La batería sigue cargada; los capacitores pueden tardar en descargarse.", "«Un extintor de casa apaga un incendio de batería de litio.» Hace falta muchísima agua; aléjate y llama a los bomberos.", "«Cualquier mecánico puede reparar un híbrido.» El sistema de alto voltaje requiere capacitación y equipo especial."],
      taller: `Todo trabajo en el sistema de alto voltaje es 🔴: solo talleres con técnicos capacitados y equipo de protección. Si tu carro electrificado tuvo un choque, aunque parezca leve, pide una revisión del paquete de baterías y de sus cables.`,
      res: ["Los cables naranjas son de alto voltaje (200–800 V): nunca se tocan.", "El dueño puede hacer el mantenimiento básico; el alto voltaje es solo para técnicos.", "Un eléctrico puede estar encendido en silencio: revisa el indicador READY.", "Tras un choque, una batería dañada puede incendiarse más tarde.", "Ante un incendio de batería: aléjate, llama al 911/112 y avisa que es eléctrico."],
      q: [
        { t:"om", p:"¿De qué color son los cables de alto voltaje?", o:["Naranja", "Negro", "Azul", "Verde"], c:0, e:"Es una norma internacional.", critica:true },
        { t:"om", p:"Un eléctrico se incendia tras un choque. ¿Qué haces?", o:["Alejarte, alejar a los demás y llamar a emergencias avisando que es eléctrico", "Apagarlo con el extintor de casa", "Echar tierra encima", "Abrir el cofre"], c:0, e:"Los gases son tóxicos y el fuego es difícil de apagar.", critica:true },
        { t:"vf", p:"El dueño puede revisar la presión de las llantas y cambiar el filtro de cabina de un eléctrico.", c:true, e:"Son tareas sin riesgo de alto voltaje." },
        { t:"om", p:"¿Qué voltaje puede tener el sistema de un eléctrico?", o:["200–800 V", "12 V", "1,5 V", "50 000 V"], c:0, e:"Puede ser mortal." },
        { t:"om", p:"¿Cómo sabes si un eléctrico está encendido aunque no haga ruido?", o:["Por el indicador READY en el tablero", "Por el ruido del motor", "Por el humo del escape", "No se puede saber"], c:0, e:"El motor eléctrico es silencioso." }
      ]
    },
    {
      id: "16.8", t: "Mantenimiento y compra de un eléctrico usado", min: 35,
      d: "Qué cambia (menos aceite, más llantas), revisar el estado de salud de la batería (SOH).",
      preg: "Un eléctrico usado de 5 años parece una ganga. ¿Qué revisas antes de comprarlo?",
      obj: ["Describir el plan de mantenimiento de un eléctrico.", "Revisar el estado de salud de la batería.", "Evaluar un eléctrico o híbrido usado."],
      txt: `## El mantenimiento de un eléctrico
| Lo que **ya no** necesita | Lo que **sí** necesita |
|---|---|
| Aceite de motor y filtro | **Llantas**: se gastan más (más peso y par instantáneo); rotación frecuente |
| Bujías, cables y bobinas | **Frenos**: revisión, limpieza y lubricación de guías (lección [16.4](#/leccion/16.4)) |
| Banda de tiempo | **Líquido de frenos** cada 2 años |
| Filtros de combustible | **Refrigerante** de la batería y del inversor (intervalos largos, según el fabricante) |
| Escape, catalizador, sensores de oxígeno | **Filtro de cabina** |
| Embrague y la mayoría de las cajas de cambios | **Suspensión y dirección** (más peso: revisa bujes y amortiguadores) |
| Afinaciones | **Batería de 12 V** (cada 3–6 años) |
| | **Aceite de la reducción** (en algunos modelos, cada muchos km) |
| | **Actualizaciones de software** |

En total, un eléctrico suele costar entre un **30 y un 50 % menos** en mantenimiento que un carro de combustión equivalente. Los **híbridos** mantienen el mantenimiento del motor de gasolina (aceite, filtros, bujías), pero con frenos que duran más y sin embrague ni motor de arranque convencional.

## El estado de salud de la batería (SOH)
El **SOH** (*state of health*) es el porcentaje de capacidad que conserva la batería respecto a cuando era nueva. Una batería con **90 % de SOH** guarda el 90 % de la energía original.
- Muchos carros lo muestran en un menú de servicio o en la aplicación; si no, un **escáner** o adaptador con la aplicación adecuada lo lee.
- Los concesionarios y talleres especializados pueden emitir un **informe** o **certificado** de batería.
- Una prueba práctica: cargar al 100 % y comparar la **autonomía estimada** con la que tenía nuevo (en condiciones parecidas). Es menos precisa.

**Referencia:** tras 5 años y 80 000–100 000 km, un SOH de **85–95 %** es normal en muchos modelos.

## Al revisar un eléctrico o híbrido usado
1. **SOH** de la batería y **garantía** restante de la batería (años y km, y si se transfiere al nuevo dueño).
2. **Historial de carga:** muchos carros registran cuánta carga rápida se usó; un uso casi exclusivo de carga rápida puede haber acelerado la degradación.
3. **Prueba de manejo:** aceleración, frenado regenerativo, ruidos del motor o de la reducción (zumbidos), calefacción y A/C (fundamentales para la autonomía), y que **no haya advertencias** del sistema de alto voltaje.
4. **Carga:** prueba que cargue en CA y, si es posible, en carga rápida; revisa el **puerto** de carga (pines quemados o dañados) y que venga el **cable** de carga.
5. **Daños bajo el carro:** golpes o raspones en la carcasa de la batería (en el piso). Un golpe fuerte puede dañar celdas.
6. **Inundación:** desconfía de un eléctrico que estuvo bajo el agua (lección [21.9](#/leccion/21.9)).
7. **Software y aplicaciones:** que esté actualizado y que el dueño anterior lo **desvincule** de su cuenta.
8. **Llanta de refacción:** muchos eléctricos no traen; revisa si tiene kit de reparación.
9. Para **híbridos**: revisa además el motor de gasolina como en cualquier carro usado y la toma de aire de la batería.

## Al final de su vida
Las baterías con poco SOH pueden tener una **segunda vida** (almacenamiento de energía para casas o redes) y luego se **reciclan**, recuperando litio, níquel, cobalto y cobre. Muchos países ya tienen programas de reciclaje.`,
      asi: `Si tienes acceso a un eléctrico, busca en el menú o la aplicación el estado de la batería, el kilometraje y el historial de carga. Revisa el puerto de carga con una lámpara (sin meter los dedos ni objetos metálicos). Busca en el manual el plan de mantenimiento: verás muchos menos puntos que en un carro de gasolina.`,
      ej: `**Comparar dos eléctricos usados.** Dos eléctricos iguales de 2020 al mismo precio. El A tiene 70 000 km y un SOH de 91 %, con garantía de batería hasta 2028. El B tiene 55 000 km pero un SOH de 82 %; casi siempre se cargó en carga rápida y el informe muestra un golpe en la carcasa de la batería. Aunque el B tiene menos km, el **A** es mejor compra: la batería es la pieza más cara del carro.`,
      prac: { s:"v", t:"Haz la lista de revisión de un eléctrico usado", tiempo:"15 min", h:"La lista de la lección, la [lista imprimible de carro usado](#/listas/usado).", pasos:["Copia los 9 puntos de revisión de un eléctrico usado.", "Añádelos a la lista general de carro usado.", "Busca en línea cómo se consulta el SOH en un modelo eléctrico común.", "Calcula cuánto te ahorrarías en mantenimiento al año frente a un carro de gasolina."], obs:"Tienes una lista completa para revisar un eléctrico usado.", alt:"Hazlo para un híbrido usado." },
      mitos: ["«Un eléctrico no necesita mantenimiento.» Necesita menos, pero llantas, frenos, líquidos, filtro y suspensión siguen ahí.", "«Un eléctrico usado siempre tiene la batería arruinada.» Muchas conservan más del 85–90 % tras varios años.", "«El kilometraje es lo único que importa al comprar un eléctrico.» El SOH y la garantía de la batería importan más."],
      taller: `Pide un **informe del estado de la batería** antes de comprar un eléctrico o híbrido usado, preferiblemente en un taller especializado o en el concesionario. Revisa si la garantía de la batería se transfiere al nuevo dueño.`,
      res: ["Un eléctrico no necesita aceite de motor, bujías, banda ni escape.", "Sí necesita llantas, frenos, líquidos, filtro de cabina, suspensión y batería de 12 V.", "El SOH indica cuánta capacidad conserva la batería.", "Al comprar usado: SOH, garantía, historial de carga, puerto, golpes e inundación.", "Las baterías tienen segunda vida y se reciclan."],
      q: [
        { t:"om", p:"¿Qué es el SOH de una batería?", o:["El porcentaje de capacidad que conserva respecto a nueva", "Su voltaje", "Su temperatura", "Su peso"], c:0, e:"90 % de SOH guarda el 90 % de la energía original." },
        { t:"om", p:"¿Qué se desgasta más en un eléctrico que en un carro de combustión?", o:["Las llantas", "Las bujías", "El aceite de motor", "El embrague"], c:0, e:"Por el peso y el par instantáneo." },
        { t:"vf", p:"Un eléctrico usado con menos km siempre es mejor compra que uno con más km.", c:false, e:"El SOH, la garantía y los daños de la batería importan más." },
        { t:"om", p:"¿Qué conviene revisar bajo un eléctrico usado?", o:["Golpes en la carcasa de la batería", "El escape", "El cárter de aceite del motor", "La banda de tiempo"], c:0, e:"Un golpe fuerte puede dañar celdas." },
        { t:"om", p:"¿Qué pasa con las baterías al final de su vida en el carro?", o:["Pueden tener segunda vida como almacenamiento y luego se reciclan", "Se tiran a la basura", "Se queman", "Nada"], c:0, e:"Se recuperan materiales valiosos." }
      ]
    }
  ]
});
