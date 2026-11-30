// M19. Diagnóstico por síntomas
registrarModulo({
  id: "m19", n: 19, nivel: 5, t: "Diagnóstico por síntomas", quizMin: 30, quizN: 20,
  obj: "Seguir un método para diagnosticar fallas por testigos, ruidos, olores, humo, fugas y vibraciones, y hablar con el mecánico con datos.",
  acts: ["Hacer la prueba del cartón durante una noche (lección 19.6).", "Grabar un ruido del carro y describirlo con la plantilla de la lección 19.3.", "Resolver casos en el [diagnóstico por síntomas](#/simulacion/S19).", "Leer e interpretar códigos en el [escáner OBD-II virtual](#/simulacion/S17).", "Consultar las [fichas de fallas](#/fallas) y los [testigos del tablero](#/testigos)."],
  sims: ["S19", "S17"], calcs: [],
  eval: "Quiz de módulo de 20 preguntas basado en casos (30 min). Se aprueba con el 70 %.",
  extra: [
    { t:"rel", p:"Relaciona el color del humo con su causa más probable:", pares:[["Blanco espeso y dulce, que no se va", "Refrigerante quemándose"], ["Azul", "Aceite quemándose"], ["Negro", "Mezcla demasiado rica"], ["Blanco ligero en una mañana fría", "Vapor de agua normal"]], e:"El color del humo es una pista muy útil.", lec:"19.5" },
    { t:"om", p:"Un carro hace clic-clic-clic al girar la llave y no gira el motor; las luces bajan. ¿Qué es lo más probable?", o:["Batería descargada o bornes flojos", "Falta de gasolina", "Bujías gastadas", "Filtro de aire sucio"], c:0, e:"El motor de arranque no recibe suficiente corriente.", lec:"19.8" },
    { t:"om", p:"Un zumbido que aumenta con la velocidad y cambia al girar es típico de…", o:["Un balero de rueda", "Una bujía", "El filtro de aire", "El termostato"], c:0, e:"Al cargar el peso hacia un lado, el balero dañado suena distinto.", lec:"19.3" }
  ],
  lecciones: [
    {
      id: "19.1", t: "El método de diagnóstico", min: 35,
      d: "Observar, preguntar (cuándo, cómo, desde cuándo), aislar, probar, confirmar; no cambiar piezas «a ver si es eso».",
      preg: "Cambiar piezas hasta que la falla desaparezca es la forma más cara de reparar un carro. ¿Cuál es la forma barata?",
      obj: ["Aplicar un método ordenado para diagnosticar una falla.", "Hacer las preguntas correctas sobre un síntoma.", "Evitar el diagnóstico por «cambio de piezas»."],
      txt: `Un buen mecánico no adivina: **sigue un método**. Tú puedes aplicar el mismo método para entender qué tiene tu carro, aunque la reparación la haga un taller.

## Los cinco pasos
1. **Observar.** ¿Qué notas exactamente? Un ruido, un olor, un testigo, humo, una fuga, una vibración, un cambio en el manejo. Usa todos los sentidos (con cuidado: nada de tocar piezas calientes o en movimiento).
2. **Preguntar.** Las preguntas clave sobre cualquier síntoma:
   - **¿Cuándo** ocurre? En frío o en caliente, al arrancar, al acelerar, al frenar, al girar, en baches, a cierta velocidad.
   - **¿Cómo** es? Describe el ruido, el olor, el color, la intensidad.
   - **¿Desde cuándo?** ¿Apareció de golpe o fue empeorando? ¿Coincide con algo (un servicio, un golpe, una carga de combustible, un bache fuerte)?
   - **¿Siempre o a veces?** Las fallas intermitentes son las más difíciles: anota las condiciones cada vez que ocurren.
3. **Aislar.** Reduce las posibilidades cambiando **una condición a la vez**: ¿el ruido cambia con la velocidad del carro o con las rpm del motor? (Prueba en neutral o con el clutch pisado.) ¿Cambia al girar a un lado o al otro? ¿Desaparece al frenar? Así sabes si viene del motor, de la transmisión, de las ruedas o de los frenos.
4. **Probar.** Haz una prueba que confirme o descarte cada causa probable, **empezando por la más común y la más barata de revisar**: el nivel de un líquido, un fusible, un borne flojo, un código OBD-II (lección [6.6](#/leccion/6.6)), la presión de una llanta.
5. **Confirmar.** Después de la reparación, verifica que el síntoma **desapareció** en las mismas condiciones en las que ocurría. Si no, vuelve al paso 3.

## La trampa del «a ver si es eso»
Cambiar piezas sin diagnóstico («cámbiale las bujías a ver si se quita») gasta dinero y a veces **esconde** la causa real. Un código OBD-II, por ejemplo, **no dice qué pieza cambiar**: dice qué circuito o qué condición detectó la ECU. Un código de mezcla pobre ([P0171](#/obd/P0171)) casi nunca se resuelve cambiando el sensor de oxígeno: suele ser una toma de aire falsa o un sensor MAF sucio.

## Lo común es lo común
Ante varias causas posibles, piensa primero en las **más frecuentes**: si un carro no arranca y hace clic, lo más probable es la batería, no el motor de arranque. Las [fichas de fallas](#/fallas) ordenan las causas de la más a la menos común.

## Anota todo
Lleva una nota (en el teléfono o en la bitácora de [Mi garaje](#/garaje)) con la fecha, el kilometraje, el síntoma y las condiciones. Para un ruido, **grábalo** en video. Esta información vale oro para el taller (lección [19.10](#/leccion/19.10)).

Practica el método en el [diagnóstico por síntomas](#/simulacion/S19).`,
      asi: `Piensa en el último problema que tuvo tu carro (o el de alguien cercano). Escríbelo con las preguntas del paso 2: cuándo, cómo, desde cuándo y si era siempre o a veces. ¿Cómo se resolvió? ¿Se cambiaron piezas que no hacían falta?`,
      ej: `**Tres piezas que no eran.** El carro de Héctor jalonea al acelerar. En un taller le cambian las bujías: sigue igual. Luego los cables: igual. Después la bobina: igual. En otro taller preguntan: ¿cuándo pasa? «Solo en caliente y subiendo, a partir de media carga.» Miden la presión de combustible a carga: se cae. El filtro de combustible estaba tapado. Una pregunta bien hecha y una prueba ahorraron el resto de la lista.`,
      prac: { s:"v", t:"Describe un síntoma con el método", tiempo:"15 min", h:"Libreta o teléfono, [Mi garaje](#/garaje).", pasos:["Elige un síntoma real o uno de las [fichas de fallas](#/fallas).", "Responde: qué, cuándo, cómo, desde cuándo, siempre o a veces.", "Propón cómo aislarlo cambiando una condición a la vez.", "Lista tres causas probables de la más a la menos común y una prueba para cada una."], obs:"Tienes una descripción completa del síntoma y un plan de pruebas.", sim:"S19" },
      mitos: ["«El escáner dice qué pieza cambiar.» Dice qué circuito o condición falló; hay que diagnosticar.", "«Cambiar piezas es más rápido que diagnosticar.» Suele ser más caro y a veces no resuelve nada.", "«Las fallas intermitentes no se pueden diagnosticar.» Se diagnostican anotando las condiciones en que ocurren."],
      taller: `Lleva al taller tu descripción con las respuestas a las preguntas clave y un video del síntoma. Pide que te expliquen la prueba que confirmó la causa antes de autorizar la reparación.`,
      res: ["Observar, preguntar, aislar, probar y confirmar.", "Pregunta cuándo, cómo, desde cuándo y si es siempre o a veces.", "Cambia una condición a la vez para aislar el origen.", "Empieza por las causas más comunes y baratas de revisar.", "No cambies piezas «a ver si es eso»."],
      q: [
        { t:"ord", p:"Ordena los pasos del método de diagnóstico:", o:["Observar", "Preguntar", "Aislar", "Probar", "Confirmar"], e:"Y si no se confirma, se vuelve a aislar." },
        { t:"om", p:"Un ruido cambia con las rpm del motor pero no con la velocidad del carro. ¿De dónde viene probablemente?", o:["Del motor o sus accesorios", "De las ruedas", "De los frenos", "De la suspensión"], c:0, e:"Prueba en neutral acelerando." },
        { t:"vf", p:"Un código OBD-II indica exactamente qué pieza hay que cambiar.", c:false, e:"Indica un circuito o una condición." },
        { t:"om", p:"¿Por dónde conviene empezar a probar?", o:["Por las causas más comunes y baratas de revisar", "Por la pieza más cara", "Por desarmar el motor", "Por cambiar todo"], c:0, e:"Lo común es lo común." },
        { t:"om", p:"¿Qué ayuda más con una falla intermitente?", o:["Anotar las condiciones cada vez que ocurre", "Ignorarla", "Cambiar la batería", "Lavar el carro"], c:0, e:"Las condiciones revelan la causa." }
      ]
    },
    {
      id: "19.2", t: "Testigos del tablero", min: 35,
      d: "Rojo = detente; amarillo = revisa pronto; verde o azul = informativo; los 40 testigos más comunes.",
      preg: "Se enciende una luz en el tablero que nunca habías visto. ¿Te detienes o sigues? El color te lo dice.",
      obj: ["Interpretar el color de los testigos.", "Reconocer los testigos más importantes.", "Actuar correctamente ante cada uno."],
      txt: `Los testigos son el primer aviso de la ECU y de los demás módulos (lección [1.7](#/leccion/1.7)). Su **color** sigue un código parecido al de un semáforo.

## El código de colores
| Color | Significado | Qué hacer |
|---|---|---|
| 🔴 **Rojo** | Peligro o falla grave | **Detente** en cuanto sea seguro y revisa. No sigas manejando sin saber qué es. |
| 🟡 **Amarillo o ámbar** | Advertencia o falla no inmediata | **Revisa pronto**; maneja con precaución. |
| 🟢 **Verde** | Un sistema está funcionando | Informativo. |
| 🔵 **Azul** | Luces altas (y en algunos carros, motor frío) | Informativo. |

## La autoprueba
Al dar contacto, casi todos los testigos se **encienden un momento** para comprobar que funcionan, y se **apagan** al arrancar. Si uno **no se enciende** en la autoprueba (por ejemplo, el de bolsas de aire), alguien pudo haberlo desconectado para ocultar una falla: muy importante al comprar un carro usado (lección [21.6](#/leccion/21.6)).

## Los rojos que no admiten espera
- **Presión de aceite** 🛢: detente y apaga el motor **de inmediato**. Sin presión, el motor se destruye en minutos.
- **Temperatura** 🌡: sobrecalentamiento; sigue los pasos de la lección [20.3](#/leccion/20.3).
- **Frenos (!)**: freno de mano puesto, nivel bajo o falla del sistema.
- **Batería** (+ −): el alternador no carga; tienes el tiempo que dure la batería, y si se rompió la banda, puede subir la temperatura.
- **Bolsas de aire (SRS)**: podrían no funcionar en un choque.
- **Alto voltaje** en híbridos y eléctricos.

## El Check Engine
El testigo amarillo con forma de motor indica que la ECU guardó un **código de falla** (lección [6.6](#/leccion/6.6)).
- **Fijo:** revisa pronto; lee el código con un escáner. Empieza por el **tapón de gasolina** (un tapón flojo provoca códigos de fuga de vapores).
- **Parpadeando:** fallos de encendido graves que pueden **dañar el catalizador** en poco tiempo: reduce la velocidad, evita acelerar fuerte y llévalo al taller lo antes posible.

## Parpadear también comunica
- **Control de estabilidad** parpadeando: el sistema está actuando (estás en el límite del agarre).
- **TPMS** parpadeando al arrancar y luego fijo: falla del sistema, no necesariamente de la presión.
- **Direccionales** parpadeando rápido: un foco fundido.

Consulta las **40 fichas** en la página de [testigos del tablero](#/testigos), con su dibujo, color y qué hacer. Si un testigo no está en la lista, el **manual** de tu carro tiene la tabla completa.`,
      asi: `Da contacto sin arrancar y cuenta cuántos testigos se encienden en la autoprueba. Identifica cada uno con la página de [testigos](#/testigos) o el manual. Arranca y comprueba que se apaguen todos los rojos y amarillos.`,
      ej: `**El testigo que «parpadeaba un poquito».** En la carretera, el Check Engine de la camioneta de Martha empieza a **parpadear** y el motor tiembla al subir. Ella sigue a 110 km/h porque «el carro todavía camina». A los 30 km huele a quemado y el motor pierde fuerza: el combustible sin quemar sobrecalentó el **catalizador**, que se derritió por dentro. Una bobina dañada (barata) terminó en una reparación cara. Con el testigo parpadeando, había que reducir la velocidad y llegar al taller cuanto antes.`,
      prac: { s:"v", t:"Haz la autoprueba de testigos", tiempo:"10 min", h:"Tu carro, el manual, la página de [testigos](#/testigos).", seg:"Carro estacionado, freno de mano puesto.", pasos:["Da contacto sin arrancar y observa los testigos que se encienden.", "Identifica cada uno con la página de testigos.", "Arranca y comprueba que se apagan.", "Anota si alguno queda encendido o si alguno no se encendió en la autoprueba."], obs:"Todos los testigos de advertencia se encienden en la autoprueba y se apagan al arrancar.", alt:"Repasa las 40 fichas de la página de testigos." },
      mitos: ["«Si el carro camina, el testigo rojo puede esperar.» Un testigo rojo exige detenerse.", "«El Check Engine parpadeando es igual que fijo.» Parpadeando puede dañar el catalizador.", "«Si el testigo se apaga solo, la falla se arregló.» El código queda guardado: conviene leerlo."],
      taller: `Ante un testigo rojo, detente y revisa; si no puedes resolverlo (nivel de aceite, freno de mano), pide una grúa. Un Check Engine fijo merece una lectura de código pronto; parpadeando, lleva el carro al taller cuanto antes.`,
      res: ["Rojo: detente; amarillo: revisa pronto; verde y azul: informativo.", "En la autoprueba los testigos se encienden y se apagan al arrancar.", "El testigo de presión de aceite exige apagar el motor de inmediato.", "Check Engine fijo: lee el código; parpadeando: reduce la velocidad y ve al taller.", "Consulta las fichas de testigos y el manual."],
      q: [
        { t:"om", p:"Se enciende el testigo rojo de presión de aceite en marcha. ¿Qué haces?", o:["Detenerme en cuanto sea seguro y apagar el motor", "Seguir hasta casa", "Acelerar", "Esperar que se apague"], c:0, e:"Sin presión de aceite el motor se destruye.", critica:true },
        { t:"om", p:"El Check Engine parpadea. ¿Qué significa?", o:["Fallos de encendido que pueden dañar el catalizador", "Que hay que cargar gasolina", "Que todo está bien", "Que es de noche"], c:0, e:"Reduce la velocidad y ve al taller." },
        { t:"vf", p:"Un testigo amarillo significa revisar pronto.", c:true, e:"No exige detenerse de inmediato." },
        { t:"om", p:"El testigo de bolsas de aire no se enciende en la autoprueba. ¿Qué podría indicar?", o:["Que lo desconectaron para ocultar una falla", "Que todo está perfecto", "Que la batería está nueva", "Que el carro es eléctrico"], c:0, e:"Clave al revisar un usado." },
        { t:"om", p:"Las direccionales parpadean más rápido de lo normal. ¿Qué indica?", o:["Un foco fundido", "Exceso de velocidad", "Batería nueva", "Nada"], c:0, e:"El relevador detecta menos consumo." }
      ]
    },
    {
      id: "19.3", t: "Ruidos", min: 40,
      d: "Chillido (banda), rechinido (frenos), golpeteo (suspensión), zumbido que crece con la velocidad (balero), clic al girar (homocinética), cascabeleo.",
      preg: "Los carros «hablan» con ruidos. ¿Sabes qué está diciendo cada uno?",
      obj: ["Reconocer los ruidos más comunes y su origen probable.", "Aislar el origen de un ruido cambiando las condiciones.", "Describir un ruido con precisión."],
      txt: `## Diccionario de ruidos
| Ruido | Cuándo | Causa más probable | Urgencia |
|---|---|---|---|
| **Chillido agudo** | Al arrancar, con el A/C o al girar el volante | Banda de accesorios que patina (lección [18.10](#/leccion/18.10)) | Media |
| **Chillido metálico** | Al frenar | Indicador de desgaste de las pastillas | Revisa pronto |
| **Rechinido o raspado metal con metal** | Al frenar | Pastillas terminadas: el metal toca el disco | **Alta** |
| **Golpeteo seco (clonc)** | En baches o topes | Bujes, rótulas, tornillos de estabilizadora o amortiguadores (lección [12.9](#/leccion/12.9)) | Media a alta |
| **Zumbido o rumor** que **crece con la velocidad** | En marcha, cambia al girar | **Balero de rueda** (lección [12.9](#/leccion/12.9)) o llantas con desgaste irregular | Media |
| **Clic-clic al girar** con el volante muy girado | Al acelerar en curvas cerradas | **Junta homocinética** exterior (lección [10.8](#/leccion/10.8)) | Media |
| **Cascabeleo (pinging)** | Al acelerar fuerte o subir | Detonación: octanaje bajo, carbón, sensor de detonación (lección [3.8](#/leccion/3.8)) | Media |
| **Golpeteo del motor (tac-tac grave)** | Aumenta con las rpm | Metales (cojinetes) desgastados, falta de aceite | **Alta: detente** |
| **Tic-tic rápido del motor** | Con el motor frío o siempre | Levantaválvulas, inyectores (normal en algunos), fuga en el múltiple de escape | Baja a media |
| **Silbido** | Con el motor encendido | Toma de aire de vacío, turbo, fuga de escape | Baja a media |
| **Rugido del escape** | Al acelerar | Escape roto o silenciador perforado (riesgo de monóxido) | Media |
| **Zumbido al cambiar de marcha** | En la caja | Baleros de la transmisión, aceite bajo | Media |
| **Golpe al meter D o R** | Al seleccionar | Soportes del motor, aceite de la automática | Media |

## Cómo aislar un ruido
- **¿Cambia con la velocidad del carro o con las rpm?** Acelera en neutral (detenido): si el ruido aparece, es del motor. Si aparece solo al moverse y no cambia al soltar el acelerador o al poner neutral (rodando), es de ruedas, frenos, suspensión o transmisión.
- **¿Cambia al girar?** Un balero suena más cuando el peso se carga sobre él (en una curva a la izquierda se carga la rueda derecha).
- **¿Desaparece al frenar?** Indica frenos (o un balero).
- **¿Solo en frío?** Muchos ruidos de banda o de levantaválvulas desaparecen al calentarse.
- **¿Solo en baches?** Suspensión y dirección.

## Describir el ruido: la plantilla
1. **Qué suena:** chillido, golpe, zumbido, clic, raspado, silbido.
2. **De dónde parece venir:** adelante o atrás, izquierda o derecha, motor, debajo.
3. **Cuándo:** frío o caliente, al arrancar, al acelerar, al frenar, al girar, en baches, a qué velocidad.
4. **Cambia con:** rpm, velocidad, giro, carga.
5. **Desde cuándo** y si empeora.
Y **grábalo** en video con el teléfono, mejor si un acompañante graba cerca de la zona (sin meterse bajo el carro ni acercarse a piezas que giran).`,
      asi: `Maneja con el radio apagado y las ventanas cerradas en una calle tranquila. Escucha al arrancar, al acelerar, al frenar, al girar y al pasar un tope. Si oyes algo, descríbelo con la plantilla y grábalo.`,
      ej: `**El zumbido que no eran las llantas.** Raúl escucha un rumor que crece desde 60 km/h. Cambió las llantas pensando que eran ellas, pero el ruido siguió. Al describirlo con la plantilla nota que **aumenta en las curvas hacia la izquierda** y casi desaparece hacia la derecha. En una curva a la izquierda se carga la rueda derecha: el **balero delantero derecho** estaba dañado. Con la plantilla desde el principio, se habría ahorrado las llantas.`,
      prac: { s:"v", t:"Graba un ruido y descríbelo con la plantilla", tiempo:"20 min", h:"Teléfono, libreta, un acompañante.", seg:"Graba en una calle tranquila y a baja velocidad; el conductor solo maneja. Nadie se acerca a piezas que giran.", pasos:["Maneja en una calle tranquila con el radio apagado.", "Cuando oigas el ruido, que el acompañante lo grabe y anote las condiciones.", "Prueba si cambia con las rpm (neutral), al girar y al frenar.", "Completa la plantilla de cinco puntos.", "Compara con la tabla de ruidos y anota la causa probable."], obs:"Tienes un video y una descripción completa del ruido.", alt:"Describe con la plantilla uno de los casos del [diagnóstico por síntomas](#/simulacion/S19).", sim:"S19" },
      mitos: ["«Subir el volumen del radio resuelve los ruidos.» El ruido avisa de un desgaste que empeora.", "«Si rechina al frenar, es normal.» Puede ser el indicador de desgaste o metal contra metal.", "«El clic al girar es de la dirección.» Casi siempre es una junta homocinética."],
      taller: `Un golpeteo grave del motor exige detenerse: puede ser falta de aceite o metales dañados. Un raspado metálico al frenar es urgente. Lleva el video y la plantilla al taller.`,
      res: ["Cada ruido tiene causas típicas según cuándo y cómo suena.", "Prueba si cambia con las rpm, la velocidad, el giro o el frenado.", "Un zumbido que crece con la velocidad y cambia al girar suele ser un balero.", "Un clic al girar acelerando suele ser una homocinética.", "Describe el ruido con la plantilla y grábalo."],
      q: [
        { t:"om", p:"Un ruido de clic-clic al girar con el volante muy girado y acelerando suele ser…", o:["La junta homocinética exterior", "El alternador", "El radiador", "El escape"], c:0, e:"El cubrepolvo roto deja entrar tierra." },
        { t:"om", p:"Un raspado metálico fuerte al frenar indica…", o:["Pastillas terminadas, metal contra metal", "Llantas nuevas", "Aceite nuevo", "Nada grave"], c:0, e:"Es urgente: daña los discos y frena peor.", critica:true },
        { t:"om", p:"¿Cómo compruebas si un ruido viene del motor?", o:["Acelerando en neutral con el carro detenido", "Frenando fuerte", "Girando el volante", "Abriendo una ventana"], c:0, e:"Si suena así, depende de las rpm." },
        { t:"vf", p:"Un golpeteo grave del motor que aumenta con las rpm puede indicar falta de aceite o metales dañados.", c:true, e:"Detente y revisa el nivel." },
        { t:"om", p:"Un chillido agudo al arrancar en frío que desaparece en unos segundos suele ser…", o:["La banda de accesorios patinando", "Los frenos", "Las llantas", "El escape"], c:0, e:"Revisa la banda y el tensor." }
      ]
    },
    {
      id: "19.4", t: "Olores", min: 30,
      d: "Quemado (aceite, clutch, frenos), dulce (refrigerante), gasolina (fuga 🔴), huevo podrido (catalizador), plástico quemado (corto circuito).",
      preg: "Tu nariz es una herramienta de diagnóstico. ¿Qué olor exige detener el carro de inmediato?",
      obj: ["Reconocer los olores típicos de cada falla.", "Saber qué olores son urgentes.", "Actuar con seguridad ante un olor peligroso."],
      txt: `## Tabla de olores
| Olor | Causa probable | Qué hacer |
|---|---|---|
| **Gasolina cruda** | Fuga en mangueras, inyectores, tanque o tapón; carro recién cargado y derramado | 🔴 Si el olor es fuerte o hay goteo: **apaga el motor**, no fumes, sin chispas, aléjate y pide revisión. Si es leve tras cargar, revisa el tapón. |
| **Dulce, como jarabe** | **Refrigerante** fugando (manguera, radiador, calefactor) o quemándose | Revisa el nivel en frío; si huele dentro de la cabina y se empañan los vidrios, puede ser el núcleo del calefactor. |
| **Aceite quemado** | Aceite goteando sobre el escape (empaque de la tapa de punterías, filtro mal puesto, derrame al rellenar) | Busca fugas; un derrame reciente se quema en unos minutos. |
| **Clutch quemado** (como papel o cartón quemado) | Embrague patinando o usado a medio pedal (en subidas, arrancando con carga) | Deja de usar el pedal a medias; si es constante, el clutch está gastado (lección [9.7](#/leccion/9.7)). |
| **Frenos calientes** (olor acre, metálico) | Bajada larga frenando sin usar el motor, freno de mano olvidado, caliper pegado | Detente con seguridad y deja enfriar; si es de una sola rueda y está muy caliente, caliper pegado. |
| **Huevo podrido (azufre)** | **Catalizador** sobrecargado: mezcla rica o catalizador dañado; batería sobrecargándose | Revisa el Check Engine; si la batería está hinchada o huele, 🔴 no la toques. |
| **Plástico o cable quemado** | **Corto circuito**, un motor eléctrico trabado, algo tocando el escape | 🔴 Detente, apaga el motor y revisa si hay humo; ten el extintor a mano (lección [20.8](#/leccion/20.8)). |
| **Humedad o moho** | Filtro de cabina sucio, evaporador del A/C, agua en la alfombra | Cambia el filtro de cabina y revisa drenajes (lección [18.11](#/leccion/18.11)). |
| **Gases del escape dentro de la cabina** | Escape roto, sellos de la cajuela, ventanas traseras abiertas en marcha | 🔴 Abre las ventanas y llévalo a revisar: el **monóxido de carbono** no huele y acompaña a los gases. |
| **Goma quemada** | Llanta rozando con algo, banda patinando fuerte | Detente y revisa las llantas y las bandas. |

## Los olores que exigen detenerse
- **Gasolina fuerte** con el motor encendido.
- **Plástico o cable quemado**, sobre todo con humo.
- **Gases de escape** dentro de la cabina (dolor de cabeza, mareo, sueño: abre ventanas, detente y sal del carro).
- **Refrigerante** acompañado de temperatura alta o humo blanco.

## Dónde huele
- **Fuera del carro, al caminar alrededor:** fugas de líquidos sobre el escape o el piso.
- **Dentro de la cabina por la ventilación:** algo en el compartimento del motor (la toma de aire está frente al parabrisas) o en el calefactor.
- **Al detenerte después de manejar:** fugas que gotean sobre piezas calientes; frenos.`,
      asi: `Después de un trayecto, camina alrededor de tu carro y huele cerca del cofre (sin tocar nada caliente), las ruedas y el escape. Con el tiempo aprenderás el olor «normal» de tu carro, y cualquier cambio te llamará la atención.`,
      ej: `**El olor dulce en la cabina.** Desde hace dos semanas, en el carro de Fernando huele a jarabe cuando enciende la calefacción y el parabrisas se empaña con una película grasosa. El nivel de refrigerante baja un poco cada semana. El diagnóstico: el **núcleo del calefactor** (un pequeño radiador detrás del tablero) tiene una fuga. No es una avería que deje tirado de inmediato, pero el vapor de refrigerante no es sano y el nivel bajo puede sobrecalentar el motor.`,
      prac: { s:"v", t:"Aprende el olor normal de tu carro", tiempo:"10 min", h:"Tu carro después de un trayecto.", seg:"No toques el escape, el motor ni los frenos: queman.", pasos:["Después de manejar, camina alrededor del carro.", "Huele cerca del cofre, de cada rueda y del escape, sin tocar nada.", "Dentro, enciende la ventilación y la calefacción y huele.", "Anota cualquier olor extraño y compáralo con la tabla."], obs:"Sabes cómo huele tu carro normalmente y reconoces un cambio.", alt:"Repasa la tabla y relaciona cada olor con su causa." },
      mitos: ["«Un poco de olor a gasolina es normal.» Solo tras cargar y de forma leve; con el motor encendido, revisa.", "«El olor a huevo podrido es de la gasolina.» Suele ser el catalizador o la batería.", "«Si no huele a escape, no hay monóxido.» El monóxido no huele."],
      taller: `Un olor fuerte a gasolina, a plástico quemado o a gases de escape dentro de la cabina exige detenerse y revisar antes de seguir. Si notas mareo o dolor de cabeza al manejar, abre las ventanas y busca ayuda.`,
      res: ["Gasolina fuerte: apaga el motor, sin chispas y aléjate.", "Dulce: refrigerante; aceite quemado: fuga sobre el escape.", "Clutch o frenos quemados: uso incorrecto o pieza pegada.", "Huevo podrido: catalizador o batería.", "Plástico quemado o gases en la cabina: detente de inmediato."],
      q: [
        { t:"om", p:"Un olor dulce como jarabe suele indicar…", o:["Una fuga de refrigerante", "Una fuga de gasolina", "Frenos calientes", "Una llanta baja"], c:0, e:"Revisa el nivel en frío." },
        { t:"om", p:"Hay un fuerte olor a gasolina con el motor encendido. ¿Qué haces?", o:["Apagar el motor, evitar chispas y alejarme", "Fumar para tranquilizarme", "Acelerar para llegar rápido", "Ignorarlo"], c:0, e:"Riesgo de incendio.", critica:true },
        { t:"rel", p:"Relaciona el olor con su causa probable:", pares:[["Huevo podrido", "Catalizador"], ["Papel quemado al arrancar en subida", "Clutch patinando"], ["Plástico quemado", "Corto circuito"]], e:"Cada olor es una pista." },
        { t:"vf", p:"El monóxido de carbono tiene un olor fuerte que siempre se nota.", c:false, e:"No huele; acompaña a los gases de escape." },
        { t:"om", p:"Al detenerte tras una bajada larga, huele a quemado cerca de una rueda. ¿Qué es probable?", o:["Frenos sobrecalentados", "Refrigerante", "Aire acondicionado", "Aceite nuevo"], c:0, e:"Baja con el freno de motor." }
      ]
    },
    {
      id: "19.5", t: "El humo del escape", min: 30,
      d: "Blanco (vapor normal o refrigerante), azul (aceite), negro (mezcla rica); diésel.",
      preg: "Por el escape solo debería salir un gas casi invisible. Cuando sale humo, su color dice qué se está quemando.",
      obj: ["Interpretar el color del humo del escape.", "Distinguir el vapor normal del humo de una falla.", "Conocer las particularidades del diésel."],
      txt: `Un motor sano emite gases casi **invisibles** (sobre todo vapor de agua y CO₂, lección [3.1](#/leccion/3.1)). El humo visible tiene tres colores principales.

## Blanco
- **Vapor normal:** en las **mañanas frías** o húmedas, sale vapor blanco y **delgado** que **desaparece** en el aire en pocos segundos y se **quita** cuando el motor se calienta. Puede gotear algo de agua por el escape. Es normal.
- **Refrigerante quemándose:** humo blanco **espeso**, que **persiste** con el motor caliente, con olor **dulce**, y el nivel de refrigerante **baja** sin fugas visibles. Causa típica: **junta de cabeza** dañada (a menudo después de un sobrecalentamiento) o cabeza agrietada. Señales extra: burbujas en el depósito del refrigerante, aceite con aspecto de **café con leche** (lección [7.7](#/leccion/7.7)). Es **grave**: si sigues manejando, el motor se puede dañar del todo.

## Azul o gris azulado
Indica que se está **quemando aceite**.
- **Al arrancar**, una bocanada que desaparece: **sellos de válvulas** gastados (el aceite se filtra por las guías cuando el motor está parado).
- **Al desacelerar** y luego acelerar: también sellos de válvulas.
- **Constante al acelerar**: **anillos** gastados (el aceite pasa desde el cárter a la cámara), o un **turbo** con sellos dañados.
- También por **exceso de aceite** en el cárter o un **PCV** tapado.
Va acompañado de **consumo de aceite** (lección [19.9](#/leccion/19.9)) y bujías con depósitos negros aceitosos.

## Negro
Indica **mezcla rica**: sobra combustible y falta aire, y se forma hollín.
- En **gasolina**: inyectores goteando, sensor (MAF, de temperatura, de oxígeno) dando una lectura falsa, regulador de presión dañado, filtro de aire muy tapado. Suele venir con mayor consumo, olor a gasolina y, a menudo, Check Engine.
- En **diésel**: una pequeña bocanada al acelerar fuerte puede ser normal en motores viejos, pero humo negro **constante** indica inyectores sucios, filtro de aire tapado, falla del turbo o del EGR, o un motor **reprogramado** mal ajustado. En diésel modernos con **filtro de partículas** (DPF, lección [8.5](#/leccion/8.5)) no debería verse humo negro: si se ve, el DPF puede estar dañado o retirado (ilegal en muchos países).

## Cómo observarlo
1. Con el motor **caliente** (al menos 15 minutos de manejo), en un lugar ventilado.
2. Que alguien mire el escape mientras aceleras moderadamente en neutral, o observa por el espejo al acelerar en marcha.
3. Mira también **al arrancar en frío** después de una noche parado.
4. Pasa un **papel blanco** o un trapo cerca de la salida (sin tocarla): hollín negro seco = mezcla rica; residuo aceitoso = aceite.`,
      asi: `Mañana por la mañana, arranca tu carro en frío y observa el escape: ¿vapor blanco que se disipa? ¿Una bocanada azul? Repite después de 15 minutos de manejo. Anota lo que veas en tu bitácora.`,
      ej: `**El humo blanco que no era frío.** Tras un sobrecalentamiento en el tráfico, el carro de Isabel echa humo blanco espeso aún en la tarde calurosa, huele dulce, y el depósito de refrigerante tiene burbujas. Ella rellena refrigerante cada dos días. El taller hace una **prueba de compresión** y una prueba química de gases en el refrigerante: la **junta de cabeza** se quemó. Reparada a tiempo, el motor se salvó; si hubiera seguido rellenando, el refrigerante en el aceite habría destruido los metales.`,
      prac: { s:"v", t:"Observa el escape en frío y en caliente", tiempo:"10 min", h:"Un acompañante, papel blanco.", seg:"Lugar ventilado, nunca en un garaje cerrado. No toques la salida del escape: quema.", pasos:["Arranca en frío y que alguien observe el escape.", "Maneja 15 minutos y vuelve a observar al acelerar moderadamente.", "Pasa un papel blanco cerca de la salida sin tocarla.", "Anota el color del humo y el residuo, y compáralos con la lección."], obs:"Sabes si el escape de tu carro es normal o si hay humo de algún color.", alt:"Relaciona colores y causas con la pregunta de relación del módulo." },
      mitos: ["«Todo humo blanco es junta de cabeza.» El vapor en frío es normal y se disipa.", "«El humo negro es normal en los diésel.» Solo una bocanada ligera al acelerar en motores viejos.", "«Si sale humo azul, basta con rellenar aceite.» Hay un desgaste o una falla que diagnosticar."],
      taller: `Humo blanco espeso y dulce con pérdida de refrigerante es urgente: pide una prueba de compresión y de gases en el refrigerante. Humo azul constante o negro abundante merecen un diagnóstico pronto.`,
      res: ["Vapor blanco delgado en frío que se disipa: normal.", "Blanco espeso, dulce y persistente: refrigerante (junta de cabeza).", "Azul: aceite (sellos de válvulas, anillos o turbo).", "Negro: mezcla rica (inyectores, sensores, filtro de aire).", "Observa el humo con el motor caliente y en frío."],
      q: [
        { t:"om", p:"Una bocanada azul solo al arrancar en frío suele indicar…", o:["Sellos de válvulas gastados", "Junta de cabeza", "Mezcla rica", "Nada"], c:0, e:"El aceite se filtra con el motor parado." },
        { t:"om", p:"Humo blanco espeso, olor dulce y nivel de refrigerante que baja indican…", o:["Refrigerante quemándose, posible junta de cabeza", "Vapor normal", "Aceite nuevo", "Gasolina de buena calidad"], c:0, e:"Es grave." },
        { t:"vf", p:"El vapor blanco delgado que desaparece al calentarse el motor en una mañana fría es normal.", c:true, e:"Es agua de la combustión." },
        { t:"om", p:"Humo negro en un motor de gasolina indica…", o:["Mezcla rica", "Mezcla pobre", "Aceite quemándose", "Refrigerante"], c:0, e:"Sobra combustible." },
        { t:"om", p:"Un diésel moderno con DPF echa humo negro. ¿Qué puede indicar?", o:["DPF dañado o retirado", "Que es normal", "Que tiene poco aceite", "Que las llantas están bajas"], c:0, e:"Con DPF sano no debería verse humo negro." }
      ]
    },
    {
      id: "19.6", t: "Fugas", min: 30,
      d: "Identificar el líquido por color, olor, textura y lugar; prueba del cartón bajo el carro.",
      preg: "Una mancha bajo el carro puede ser agua del aire acondicionado… o líquido de frenos. ¿Cómo distinguirlas?",
      obj: ["Identificar un líquido por su color, olor, textura y posición.", "Hacer la prueba del cartón.", "Saber qué fugas son urgentes."],
      txt: `## La prueba del cartón
1. Por la noche, después de manejar, coloca un **cartón grande** o papel blanco bajo el carro, cubriendo desde la defensa delantera hasta debajo de los asientos delanteros (y otro atrás si hace falta), en piso plano.
2. Marca en el cartón dónde quedan las **ruedas delanteras** y la defensa.
3. Por la mañana, observa las **manchas**: su **posición** indica el origen, y su **color** el líquido.

## Identificar el líquido
| Líquido | Color | Textura y olor | Posición típica | Urgencia |
|---|---|---|---|---|
| **Agua del A/C** | Transparente | Agua, sin olor | Bajo el lado del pasajero, atrás del motor | Normal |
| **Aceite de motor** | Café a negro (ámbar si es nuevo) | Resbaloso, olor a aceite | Bajo el motor | Media (alta si gotea mucho) |
| **Refrigerante** | Verde, naranja, rosa, azul o amarillo | Un poco viscoso, **dulce** | Adelante (radiador), bajo el motor, mangueras | Media a alta; **tóxico** para mascotas y niños |
| **ATF** | Rojo o rosa (café si es viejo) | Aceitoso, ligero | Bajo la transmisión, centro del carro | Media a alta |
| **Líquido de frenos** | Transparente a amarillento (café si viejo) | **Resbaloso, muy fino**, poco olor | Cerca de una **rueda** o bajo el cilindro maestro | 🔴 **Alta: no manejes** |
| **Dirección hidráulica** | Rojo, ámbar o transparente | Aceitoso | Adelante, cerca de la cremallera | Media |
| **Aceite de la caja o diferencial** | Café oscuro | Espeso, olor fuerte a azufre | Bajo la caja o el eje trasero | Media |
| **Gasolina** | Transparente | Muy fluida, se evapora, olor fuerte | Tanque, líneas, motor | 🔴 **Alta** |
| **Diésel** | Ámbar claro | Aceitoso, olor característico | Tanque, líneas, motor | Alta |
| **Limpiaparabrisas** | Azul o transparente | Como agua, olor a limpiador | Adelante, en un costado | Baja |
| **Electrolito de batería** | Transparente | Corrosivo, deja manchas | Bajo la batería | Alta (🔴 ácido) |

Toca el líquido con una **toalla de papel** (no con los dedos si sospechas de frenos, batería o combustible): el color se ve mejor sobre blanco.

## Una gota o un charco
- Unas **gotas** de aceite en semanas: vigila y revisa el nivel; pide que revisen empaques en el próximo servicio.
- **Un charco** o un nivel que baja rápido: revisa pronto.
- Cualquier fuga de **frenos** o de **combustible**: no manejes; llama a un taller o pide grúa.

## Encontrar el origen
Las fugas viajan: el aire en marcha arrastra el aceite hacia atrás y gotea **lejos** de donde sale. Para encontrar el origen, el taller **lava el motor**, maneja un poco y busca el punto húmedo más **alto**; o usa un **tinte UV** que se agrega al líquido y brilla con una lámpara especial.`,
      asi: `Haz la prueba del cartón esta noche. Mañana, fotografía las manchas (si las hay) con una regla al lado y compáralas con la tabla. Anota el resultado en tu bitácora de [Mi garaje](#/garaje).`,
      ej: `**La mancha roja.** En el cartón de Cristina aparece una mancha **roja** del tamaño de una moneda bajo el centro del carro, justo donde termina el motor. Huele a aceite ligero. Es **ATF**: el sello del eje de la transmisión automática gotea. Revisa el nivel (bajo, pero no crítico) y lo lleva al taller. Cambiar un sello es mucho más barato que una transmisión dañada por falta de aceite.`,
      prac: { s:"v", t:"La prueba del cartón durante una noche", tiempo:"10 min (más la noche)", h:"Cartón grande o papel blanco, marcador, toalla de papel, lámpara, teléfono para fotos.", seg:"Motor apagado y frío al revisar. No toques con los dedos líquidos de frenos, batería o combustible.", pasos:["Después de manejar, coloca el cartón bajo el carro en piso plano.", "Marca dónde quedan las ruedas delanteras.", "Por la mañana, retira el cartón y fotografía las manchas.", "Identifica cada líquido por color, textura, olor y posición con la tabla.", "Anota el resultado y la urgencia."], obs:"El cartón queda limpio o identificaste el líquido y su origen probable.", residuos:"Si el cartón tiene aceite o refrigerante, deséchalo cerrado en una bolsa.", alt:"Clasifica fotos de manchas con la tabla." },
      mitos: ["«El agua bajo el carro siempre es del A/C.» El refrigerante diluido o el líquido de frenos pueden parecer agua.", "«Una fuga pequeña no importa.» Puede vaciar un sistema o anunciar una falla mayor.", "«La fuga está justo donde cae la gota.» El aire la arrastra hacia atrás."],
      taller: `Una fuga de líquido de frenos o de combustible exige no manejar. Las demás, según la cantidad: lleva al taller tus fotos del cartón y el nivel de cada líquido.`,
      res: ["La prueba del cartón muestra posición y color de las fugas.", "Agua transparente bajo el pasajero: A/C, normal.", "Rojo: ATF o dirección; dulce de color: refrigerante; café: aceite.", "Fino y resbaloso cerca de una rueda: frenos, no manejes.", "Las fugas viajan con el aire: el origen está más adelante y más arriba."],
      q: [
        { t:"om", p:"Una mancha transparente como agua bajo el lado del pasajero tras usar el A/C es…", o:["Agua de condensación, normal", "Líquido de frenos", "Gasolina", "Aceite"], c:0, e:"Sin olor ni textura." },
        { t:"om", p:"Una mancha roja bajo el centro del carro suele ser…", o:["ATF de la transmisión automática", "Agua", "Gasolina", "Refrigerante azul"], c:0, e:"O dirección hidráulica si está adelante." },
        { t:"om", p:"Un líquido fino y resbaloso cerca de una rueda puede ser líquido de frenos. ¿Qué haces?", o:["No manejar y pedir revisión", "Seguir manejando", "Rellenar con agua", "Ignorarlo"], c:0, e:"Puedes perder los frenos.", critica:true },
        { t:"vf", p:"El refrigerante es tóxico para mascotas por su sabor dulce.", c:true, e:"Limpia los charcos." },
        { t:"om", p:"¿Por qué una fuga puede gotear lejos de su origen?", o:["El aire en marcha la arrastra hacia atrás", "Por magia", "Porque el líquido sube", "No pasa"], c:0, e:"El origen suele estar más adelante y más arriba." }
      ]
    },
    {
      id: "19.7", t: "Vibraciones y jaloneos", min: 35,
      d: "En el volante, en el asiento, al frenar, al acelerar, en ralentí; fallo de encendido (misfire).",
      preg: "El volante tiembla a 100 km/h pero no a 80. ¿Por qué una vibración aparece solo a cierta velocidad?",
      obj: ["Clasificar una vibración por dónde y cuándo se siente.", "Relacionarla con su causa probable.", "Reconocer los fallos de encendido."],
      txt: `## Dónde se siente
- **En el volante:** viene de las **ruedas delanteras**, la dirección o los frenos delanteros.
- **En el asiento y el piso:** de las **ruedas traseras**, la flecha cardán, el escape o los soportes del motor.
- **En el pedal del freno:** de los **discos**.
- **En todo el carro, detenido:** del **motor** (ralentí) o sus soportes.

## Cuándo se siente
| Situación | Causa más probable |
|---|---|
| Entre **80 y 110 km/h**, desaparece arriba o abajo | Llanta **desbalanceada** (lección [13.6](#/leccion/13.6)); se corrige con un balanceo |
| A cualquier velocidad, aumenta con ella | Llanta deformada (chichón, banda separada), rin doblado, balero |
| **Al frenar**, volante y pedal pulsan | Discos **alabeados** o con espesor desigual (lección [11.3](#/leccion/11.3)) |
| **Al acelerar** y desaparece al soltar | Junta homocinética interior, soportes del motor rotos, flecha cardán |
| **En ralentí**, el carro tiembla | Fallo de encendido, soportes del motor, ralentí bajo por suciedad o toma de aire |
| **En curvas** | Balero o junta homocinética |
| **Después de un golpe** en un bache | Rin doblado, llanta dañada, alineación o pieza de suspensión doblada |

## El fallo de encendido (misfire)
Cuando un cilindro **no quema** bien su mezcla, el motor pierde un «golpe» de cada ciclo: se siente como **temblor** en ralentí y **jaloneo** al acelerar, sobre todo subiendo o con carga.
- La ECU lo detecta por variaciones en la velocidad del cigüeñal y guarda códigos **P0300** (aleatorio) o **P0301–P0308** (el número indica el cilindro) ([códigos](#/obd/P0300)).
- Causas comunes: **bujía** gastada, **bobina** dañada, **inyector** sucio, toma de aire, compresión baja en un cilindro.
- Prueba típica del taller: **intercambiar** la bobina del cilindro con fallo con la de otro cilindro; si el código «se mueve» (P0302 pasa a P0303), la bobina es la culpable.
- Si el Check Engine **parpadea**, el fallo es grave y el **catalizador** corre peligro (lección [19.2](#/leccion/19.2)).

## Jaloneos que no son del motor
- **Transmisión automática** que cambia con golpes o patina (lección [10.3](#/leccion/10.3)).
- **Clutch** que tiembla al soltarlo (disco contaminado o volante dañado).
- **Combustible**: filtro tapado o bomba débil (el jaloneo aparece a carga alta, subiendo).
- **Acelerador electrónico** sucio.

## Antes de ir al taller
Revisa la presión de las llantas y busca chichones o daños; recuerda si la vibración empezó después de un bache, de cambiar llantas o de un servicio de frenos. Esa información ahorra mucho tiempo.`,
      asi: `En tu próximo trayecto, presta atención a vibraciones en el volante, el asiento y el pedal del freno a distintas velocidades. Si notas algo, anota a qué velocidad aparece y desaparece y si cambia al frenar, al acelerar o al soltar el acelerador.`,
      ej: `**La vibración de los 100.** Después de cambiar llantas, el volante del carro de Gloria vibra entre 95 y 110 km/h; a 80 y a 120 casi no se nota. Es el síntoma clásico de una llanta desbalanceada. En la llantera encuentran que una de las pesas se cayó. Rebalancean las dos delanteras y la vibración desaparece. Si la vibración hubiera aumentado siempre con la velocidad, habrían buscado una llanta deformada o un rin doblado.`,
      prac: { s:"v", t:"Clasifica una vibración", tiempo:"15 min", h:"Libreta, un acompañante que anote.", seg:"Solo en una vía segura y respetando los límites; el acompañante anota, el conductor maneja.", pasos:["Maneja a varias velocidades en una vía segura.", "Anota si hay vibración en el volante, el asiento o el pedal.", "Prueba al acelerar, al soltar el acelerador y al frenar suavemente.", "Compara con la tabla y anota la causa probable."], obs:"Sabes si tu carro vibra y, si lo hace, tienes una causa probable.", alt:"Resuelve los casos de vibración del [diagnóstico por síntomas](#/simulacion/S19).", sim:"S19" },
      mitos: ["«Toda vibración se arregla con alineación.» La alineación corrige el desvío; la vibración suele ser balanceo.", "«Los discos se alabean por lavar el carro con los frenos calientes.» Lo más común es un espesor desigual por depósitos de pastilla o apriete desigual de las tuercas.", "«Un fallo de encendido se va solo.» Empeora y puede dañar el catalizador."],
      taller: `Una vibración que aumenta siempre con la velocidad, aparece tras un golpe o se siente al frenar debe revisarse pronto. Un fallo de encendido con el Check Engine parpadeando es urgente.`,
      res: ["Volante: ruedas delanteras; asiento: traseras o tren motriz; pedal: discos.", "Entre 80 y 110 km/h y luego desaparece: desbalanceo.", "Al frenar: discos alabeados.", "Al acelerar: homocinética interior, soportes o cardán.", "Temblor en ralentí y jaloneo: fallo de encendido (P0300–P0308)."],
      q: [
        { t:"om", p:"El volante vibra solo entre 90 y 110 km/h. ¿Causa más probable?", o:["Llanta desbalanceada", "Aceite viejo", "Batería débil", "Filtro de aire"], c:0, e:"Se corrige con un balanceo." },
        { t:"om", p:"El volante y el pedal pulsan al frenar. ¿Qué es probable?", o:["Discos alabeados o con espesor desigual", "Llantas nuevas", "Alineación", "Bujías"], c:0, e:"Hay que rectificar o cambiar los discos." },
        { t:"om", p:"El código P0302 indica…", o:["Fallo de encendido en el cilindro 2", "Fallo aleatorio", "Mezcla pobre", "Fuga de vapores"], c:0, e:"El último dígito es el cilindro." },
        { t:"vf", p:"Intercambiar bobinas entre cilindros ayuda a saber si la bobina causa el fallo de encendido.", c:true, e:"Si el código se mueve, es la bobina." },
        { t:"om", p:"Una vibración en el asiento y el piso suele venir de…", o:["Las ruedas traseras o el tren motriz", "Las ruedas delanteras", "El radio", "Los espejos"], c:0, e:"El volante refleja las delanteras." }
      ]
    },
    {
      id: "19.8", e: true, t: "El carro no arranca", min: 40,
      d: "Árbol de diagnóstico: no hace nada / hace clic / gira y no prende / prende y se apaga.",
      preg: "«No arranca» puede significar cuatro cosas muy distintas. ¿Cuál es la tuya?",
      obj: ["Clasificar una falla de arranque en una de cuatro ramas.", "Revisar las causas más comunes de cada rama.", "Saber qué puedes hacer tú y cuándo pedir ayuda."],
      txt: `Lo primero es describir **exactamente** qué pasa al girar la llave o presionar el botón. Cada respuesta abre una rama distinta del árbol.

## Rama 1: no pasa nada (ni clic, tablero apagado o muy débil)
- **Batería** totalmente descargada (luces olvidadas, batería muerta) o **bornes** flojos o sulfatados (lección [18.8](#/leccion/18.8)).
- Revisa: ¿encienden las luces interiores y del tablero? Mueve con la mano los bornes (motor apagado): si giran, están flojos.
- **Solución:** apretar o limpiar bornes; **pasar corriente** o arrancador portátil (lección [14.7](#/leccion/14.7)).

## Rama 2: el tablero enciende pero no gira; hace clic o nada
- Un **clic-clic-clic rápido** con luces que bajan: **batería débil**; el motor de arranque no recibe suficiente corriente.
- **Un solo clic fuerte** y nada, con buena batería: **motor de arranque** dañado, o su conexión.
- Ni clic con buena batería:
  - En automáticos, la palanca no está bien en **P o N** (prueba en N o mueve la palanca).
  - En estándar, el **clutch** no está pisado a fondo (interruptor del pedal).
  - **Inmovilizador** que no reconoce la llave (testigo de llave o candado parpadeando): prueba la llave de repuesto o cambia la pila de la llave (lección [15.6](#/leccion/15.6)).
  - **Fusible** o relevador de arranque.

## Rama 3: gira normal pero no prende
El motor de arranque funciona; falta **combustible**, **chispa** o **compresión** (lección [3.1](#/leccion/3.1)).
- **Combustible:** ¿hay gasolina? (los indicadores fallan). Al dar contacto, ¿se oye un **zumbido** de 2 segundos de la bomba bajo el asiento trasero? Si no, revisa su fusible y relevador. ¿Cargaste justo antes (combustible equivocado, agua)?
- **Chispa:** sensor de **posición del cigüeñal** dañado (sin su señal la ECU no da chispa ni inyecta), bobina o módulo.
- **Inmovilizador:** en algunos carros deja girar el motor pero corta la inyección.
- **Motor ahogado** (olor a gasolina tras varios intentos): en carros con inyección, pisa el acelerador a fondo mientras das marcha unos segundos (modo de desahogo; revisa tu manual).
- **Banda de tiempo rota:** el motor gira **más rápido y con un sonido distinto** (sin compresión). 🔴 No insistas: llama a una grúa.
- En **diésel con frío**: espera a que se apague el testigo de las bujías incandescentes.
No des marcha más de **10 segundos** seguidos; espera 30 segundos entre intentos para no sobrecalentar el motor de arranque.

## Rama 4: prende y se apaga
- **Inmovilizador** (prende 1–2 segundos y se apaga).
- **Toma de aire** grande, **cuerpo de aceleración** muy sucio, sensor (MAF, temperatura) dando lecturas falsas.
- **Bomba de combustible** débil o filtro tapado.
- Lee los **códigos OBD-II**.

Recorre el árbol completo de forma interactiva en el [diagnóstico por síntomas](#/simulacion/S19) y consulta las [fichas de fallas](#/fallas).`,
      asi: `Practica el árbol en tu cabeza: con tu carro funcionando bien, da contacto y escucha la bomba de combustible (el zumbido de 2 segundos), observa los testigos y fíjate en el sonido normal del motor de arranque. Conocer lo normal te ayudará a reconocer lo anormal.`,
      ej: `**Cuatro carros que «no arrancan».** En un estacionamiento, cuatro personas tienen el mismo problema, o eso creen. El primero no hace nada: dejó las luces encendidas (batería muerta). El segundo hace clic-clic-clic: batería débil por el frío. El tercero gira normal pero no prende: se quedó sin gasolina porque el indicador falla. El cuarto prende y se apaga: usó una llave copiada sin el chip del inmovilizador. Cuatro soluciones distintas para «no arranca».`,
      prac: { s:"v", t:"Recorre el árbol de arranque", tiempo:"20 min", h:"Tu carro, el [diagnóstico por síntomas](#/simulacion/S19).", seg:"Carro en P o N con freno de mano. No des marcha más de 10 segundos seguidos.", pasos:["Da contacto sin arrancar y escucha el zumbido de la bomba de combustible.", "Observa los testigos, en especial el del inmovilizador.", "Arranca y escucha el sonido normal del motor de arranque.", "Recorre en la simulación los casos de «no arranca» de las cuatro ramas."], obs:"Puedes clasificar cualquier falla de arranque en una de las cuatro ramas.", sim:"S19" },
      mitos: ["«Si no arranca, es la batería.» Solo en las ramas 1 y 2; si gira normal, es otra cosa.", "«Hay que dar marcha hasta que prenda.» Sobrecalienta el motor de arranque y vacía la batería.", "«Bombear el acelerador ayuda en un carro con inyección.» Puede ahogarlo; cada carro tiene su procedimiento."],
      taller: `Si el motor gira con un sonido distinto y más rápido, puede haberse roto la banda de tiempo: no insistas y pide una grúa. Si no hay bomba ni chispa, o el inmovilizador no reconoce ninguna llave, el diagnóstico requiere un taller.`,
      res: ["Rama 1, nada: batería muerta o bornes.", "Rama 2, clic: batería débil, motor de arranque, palanca, clutch o inmovilizador.", "Rama 3, gira y no prende: combustible, chispa o compresión.", "Rama 4, prende y se apaga: inmovilizador, aire o combustible.", "No des marcha más de 10 segundos seguidos."],
      q: [
        { t:"om", p:"Al girar la llave se oye clic-clic-clic rápido y las luces bajan. ¿Qué es lo más probable?", o:["Batería débil", "Banda de tiempo", "Falta de gasolina", "Bujías"], c:0, e:"Rama 2." },
        { t:"om", p:"El motor gira normal pero no prende. ¿Qué falta?", o:["Combustible, chispa o compresión", "Batería", "Aire acondicionado", "Líquido de frenos"], c:0, e:"Rama 3." },
        { t:"om", p:"El motor prende 2 segundos y se apaga con una llave recién copiada. ¿Qué es probable?", o:["El inmovilizador no reconoce la llave", "Falta de aceite", "Llantas bajas", "El radio"], c:0, e:"La llave necesita un chip programado." },
        { t:"vf", p:"Conviene dar marcha durante un minuto seguido hasta que prenda.", c:false, e:"Máximo unos 10 segundos y esperar entre intentos." },
        { t:"om", p:"El motor gira más rápido y suena distinto, sin prender. ¿Qué haces?", o:["No insistir y pedir una grúa: puede ser la banda de tiempo", "Seguir dando marcha", "Pasar corriente", "Agregar aceite"], c:0, e:"Insistir puede dañar más el motor.", critica:true }
      ]
    },
    {
      id: "19.9", t: "Consumo excesivo", min: 35,
      d: "De combustible (presión de llantas, sensores, hábitos) y de aceite (anillos, sellos, fugas).",
      preg: "Tu carro gasta más gasolina que antes, o te pide aceite entre servicios. ¿Dónde se está yendo?",
      obj: ["Medir el consumo de combustible y de aceite.", "Identificar las causas de un consumo excesivo.", "Saber cuándo un consumo es anormal."],
      txt: `## Primero, mide
### Combustible
1. Llena el tanque y pon el odómetro parcial en cero.
2. Maneja normal hasta usar al menos medio tanque.
3. Vuelve a llenar y anota los litros. **km recorridos ÷ litros = km/L** (o L/100 km).
4. Repite varias veces: un solo tanque engaña. Usa la [calculadora C6](#/calculadora/C6).
Compara con tu propio historial (no con la publicidad): un aumento de más del **10–15 %** sin cambio de hábitos ni de recorrido merece revisión.

### Aceite
Revisa el nivel cada semana en las mismas condiciones y anota cuánto agregas. Muchos fabricantes consideran aceptable hasta **1 L cada 1 000–2 000 km** en ciertos motores, pero un motor sano típico consume mucho menos. Si agregas más de **1 L cada 2 000–3 000 km**, investiga.

## Causas de alto consumo de combustible
**Lo que no es falla:**
- **Hábitos**: aceleraciones y frenadas bruscas, alta velocidad (a 120 km/h se gasta bastante más que a 90), ralentí largo (lección [20.10](#/leccion/20.10)).
- **Viajes cortos** con el motor frío, tráfico, A/C al máximo, carga en el techo, invierno (mezclas de invierno, motor tarda en calentar).
**Lo que sí puede ser falla:**
- **Llantas bajas** (más resistencia al rodar).
- **Frenos que rozan** (un caliper pegado: una rueda más caliente que las otras).
- **Termostato abierto** (el motor nunca se calienta y la ECU enriquece la mezcla; la aguja de temperatura queda baja, lección [7.4](#/leccion/7.4)).
- **Sensores**: oxígeno, MAF, temperatura del refrigerante con lecturas falsas.
- **Inyectores** goteando, **filtro de aire** muy tapado, **bujías** gastadas, fallos de encendido.
- **Alineación** incorrecta.
- **Clutch** que patina (las rpm suben sin que el carro acelere).

## Causas de consumo de aceite
- **Fugas** externas: empaques (tapa de punterías, cárter), retenes, filtro mal puesto. Manchas en el piso y aceite en el motor.
- **Quemarlo** (humo azul, lección [19.5](#/leccion/19.5)):
  - **Sellos de válvulas** gastados (bocanada al arrancar).
  - **Anillos** del pistón gastados o pegados (humo al acelerar, baja compresión).
  - **Turbo** con sellos dañados.
  - **PCV** tapado (aumenta la presión en el cárter).
- **Aceite de viscosidad equivocada** (demasiado delgado para el motor).
- **Desgaste normal** de un motor con muchos km.

## Pruebas del taller
Prueba de **compresión** y de **fugas de cilindro** (anillos y válvulas), revisión del PCV, inspección de fugas con tinte UV, lectura de los ajustes de combustible con escáner.`,
      asi: `Empieza hoy tu registro de consumo: anota el kilometraje y los litros en cada carga en la bitácora de [Mi garaje](#/garaje). Revisa el nivel de aceite cada semana y anota cuánto agregas. En un mes tendrás tu línea base.`,
      ej: `**El termostato perezoso.** El rendimiento del carro de Pablo bajó de 13 a 10,5 km/L en invierno, y la calefacción calienta poco. La aguja de temperatura nunca llega a la mitad. El termostato está **trabado abierto**: el motor trabaja frío y la ECU enriquece la mezcla para compensar. Cambiar el termostato (una pieza económica) devuelve el rendimiento y la calefacción.`,
      prac: { s:"v", t:"Mide tu consumo real", tiempo:"5 min por carga, durante un mes", h:"Libreta o [Mi garaje](#/garaje), la [calculadora C6](#/calculadora/C6).", pasos:["Llena el tanque y pon el odómetro parcial en cero.", "Al volver a cargar, anota los km y los litros.", "Calcula los km/L con la calculadora C6.", "Repite al menos tres veces y saca el promedio.", "Anota también el aceite que agregas cada semana."], obs:"Tienes tu consumo promedio de combustible y de aceite.", calc:"C6" },
      mitos: ["«El rendimiento de la publicidad es el real.» Compara con tu propio historial.", "«Todo consumo de aceite es malo.» Un consumo pequeño puede ser normal; hay que medirlo.", "«Gastar más gasolina siempre es falla del motor.» A menudo son los hábitos, las llantas o el clima."],
      taller: `Si tu consumo de combustible sube más del 10–15 % sin explicación, o agregas más de 1 L de aceite cada 2 000–3 000 km, pide un diagnóstico con lectura de códigos, prueba de compresión y revisión de fugas.`,
      res: ["Mide el consumo con varios tanques y compáralo con tu historial.", "Hábitos, viajes cortos y clima aumentan el consumo sin falla.", "Llantas bajas, frenos que rozan, termostato abierto y sensores son causas de falla.", "El aceite se pierde por fugas o se quema (sellos, anillos, turbo, PCV).", "Más de 1 L de aceite cada 2 000–3 000 km merece revisión."],
      q: [
        { t:"num", p:"Recorres 420 km y cargas 35 litros. ¿Cuántos km/L rinde tu carro?", r:12, tol:0.1, u:"km/L", e:"420 ÷ 35 = 12 km/L." },
        { t:"om", p:"La aguja de temperatura nunca llega a la mitad y el consumo subió. ¿Qué es probable?", o:["Termostato trabado abierto", "Llantas nuevas", "Aceite nuevo", "Batería cargada"], c:0, e:"El motor trabaja frío y la mezcla se enriquece." },
        { t:"vf", p:"Las llantas bajas aumentan el consumo de combustible.", c:true, e:"Aumentan la resistencia al rodar." },
        { t:"om", p:"Humo azul al acelerar y consumo de aceite alto suelen indicar…", o:["Anillos gastados", "Junta de cabeza", "Mezcla rica", "Filtro de cabina sucio"], c:0, e:"El aceite pasa a la cámara." },
        { t:"om", p:"¿Con qué comparas tu consumo para saber si es excesivo?", o:["Con tu propio historial medido", "Con la publicidad", "Con el carro del vecino", "Con nada"], c:0, e:"Tu línea base es la referencia." }
      ]
    },
    {
      id: "19.10", t: "Cómo hablar con el mecánico", min: 30,
      d: "Describir síntomas, pedir el presupuesto por escrito, pedir las piezas viejas, segundas opiniones, señales de abuso.",
      preg: "No necesitas saber reparar un carro para que no te engañen. Necesitas saber hablar con quien lo repara.",
      obj: ["Describir un síntoma de forma útil para el mecánico.", "Pedir presupuestos, piezas y garantías.", "Reconocer señales de abuso."],
      txt: `## Describe síntomas, no diagnósticos
Di **qué notas**, no **qué crees que es**. «Necesito cambiar el alternador» puede llevar a cambiar un alternador que estaba bien; «el testigo de batería se enciende en las mañanas frías desde hace una semana» deja que el mecánico diagnostique. Usa el método de la lección [19.1](#/leccion/19.1):
- **Qué** notas (ruido, olor, testigo, humo, fuga, vibración).
- **Cuándo** (frío o caliente, velocidad, al frenar, al girar, en baches).
- **Desde cuándo** y si empeora.
- Qué **se hizo** recientemente (servicio, llantas, golpe).
- **Video** del ruido y fotos del cartón o del testigo.
- Los **códigos OBD-II** si los leíste (sin exigir que cambien la pieza «del código»).

## Antes de autorizar
- Pide un **presupuesto por escrito** con piezas, mano de obra e impuestos. Pide que te **llamen** antes de hacer cualquier trabajo adicional.
- Pregunta **qué prueba** confirmó la falla.
- Pregunta qué es **urgente** (seguridad), qué es **pronto** y qué puede **esperar**.
- Pregunta el tipo de pieza: **original**, **equivalente** de buena marca o **reconstruida**, y su **garantía**.
- Pide el **plazo** de entrega.

## Al recoger el carro
- Pide las **piezas viejas** (tienes derecho en muchos países). Si no las quieres, al menos que te las **muestren**.
- Revisa la **factura**: debe coincidir con el presupuesto, con fecha, kilometraje y detalle.
- **Prueba** el carro en las condiciones en que ocurría el síntoma antes de irte, si se puede.
- Anota todo en [Mi garaje](#/garaje).

## Segundas opiniones
Para reparaciones **caras** (motor, transmisión, «hay que cambiar todo el sistema»), pide una **segunda opinión** en otro taller. Un buen mecánico no se ofende.

## Señales de abuso
- Presión para decidir **ya**: «si no lo arregla hoy, se va a matar».
- Lista larga de trabajos «urgentes» que **no explican** ni muestran.
- **Se niegan** a dar presupuesto por escrito o a mostrar piezas viejas.
- Aparecen **fallas nuevas** en piezas que no tenían relación con lo que llevaste.
- Paquetes de «afinación» o «limpieza de inyectores» en cada visita sin motivo.
- **Precios muy bajos** al principio que crecen al desarmar el carro.
- Facturas vagas: «servicio general», «material diverso».

## Tus derechos
Infórmate de la **oficina de protección al consumidor** de tu país: muchas obligan a dar presupuesto, a entregar las piezas sustituidas y a garantizar las reparaciones por un tiempo mínimo.

## El otro lado
Sé un buen cliente: describe con claridad, autoriza a tiempo, paga lo acordado, no lleves piezas de dudosa calidad exigiendo garantía, y reconoce el buen trabajo. Un **mecánico de confianza** es un tesoro: cuídalo.`,
      asi: `Prepara una «ficha de visita» para la próxima vez que vayas al taller: datos de tu carro (modelo, año, km, VIN), síntoma con la plantilla, cuándo empezó, qué se hizo recientemente y espacio para el presupuesto. Guárdala en el teléfono.`,
      ej: `**Dos talleres, dos presupuestos.** A Sofía le dicen en un taller que «hay que cambiar toda la suspensión delantera» por un ruido en los topes: amortiguadores, bujes, rótulas y terminales. Pide el presupuesto por escrito y una segunda opinión. En el otro taller, con el carro en el elevador, le muestran que solo están flojos y gastados los **tornillos de la barra estabilizadora**. El arreglo cuesta una fracción y el ruido desaparece. El primer taller no mintió del todo (las piezas tenían uso), pero nada de eso era urgente.`,
      prac: { s:"v", t:"Prepara tu ficha de visita al taller", tiempo:"15 min", h:"Teléfono o libreta, [Mi garaje](#/garaje).", pasos:["Anota los datos de tu carro: modelo, año, kilometraje y VIN.", "Describe un síntoma real o de ejemplo con la plantilla.", "Escribe las preguntas que harás antes de autorizar.", "Añade la lista de lo que revisarás al recoger el carro."], obs:"Tienes una ficha lista para tu próxima visita al taller." },
      mitos: ["«Pedir las piezas viejas ofende al mecánico.» Es un derecho y una práctica normal.", "«El taller más caro es siempre el mejor.» El mejor es el que diagnostica, explica y garantiza.", "«Si no sé de mecánica, no puedo opinar.» Puedes describir, preguntar y comparar."],
      taller: `Si sospechas de un abuso, no autorices el trabajo, pide el presupuesto por escrito y busca una segunda opinión. Ante un cobro indebido, acude a la oficina de protección al consumidor de tu país.`,
      res: ["Describe síntomas, no diagnósticos.", "Pide presupuesto por escrito y que te llamen antes de trabajos adicionales.", "Pide las piezas viejas y revisa la factura.", "Busca segunda opinión en reparaciones caras.", "La presión, la falta de explicaciones y las facturas vagas son señales de abuso."],
      q: [
        { t:"om", p:"¿Qué es mejor decirle al mecánico?", o:["«El testigo de batería se enciende en las mañanas frías desde hace una semana»", "«Cámbieme el alternador»", "«Hágale de todo»", "«No sé, revíselo»"], c:0, e:"Describe síntomas, no diagnósticos." },
        { t:"om", p:"¿Cuál es una señal de abuso?", o:["Presionarte para decidir ya sin explicar", "Darte un presupuesto por escrito", "Mostrarte las piezas viejas", "Explicar la prueba que hizo"], c:0, e:"Desconfía de la presión." },
        { t:"vf", p:"En reparaciones caras conviene pedir una segunda opinión.", c:true, e:"Un buen mecánico no se ofende." },
        { t:"om", p:"¿Qué pides antes de autorizar una reparación?", o:["Presupuesto por escrito y qué prueba confirmó la falla", "Nada", "Solo el precio total de palabra", "Que lo hagan rápido"], c:0, e:"Y qué es urgente y qué puede esperar." },
        { t:"om", p:"¿Qué haces al recoger el carro?", o:["Revisar la factura, ver las piezas viejas y probar el carro", "Pagar sin mirar", "Irte sin factura", "Nada"], c:0, e:"Y anotar todo en tu bitácora." }
      ]
    }
  ]
});
