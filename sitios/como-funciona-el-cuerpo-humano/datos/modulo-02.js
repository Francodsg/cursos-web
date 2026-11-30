// M2. Los sistemas en acción y cómo trabajan juntos
registrarModulo({
  id: "m2", n: 2, nivel: 1, titulo: "Los sistemas en acción y cómo trabajan juntos", quizMin: 30, quizN: 20,
  objetivo: "Explicar la función de los sistemas nervioso, endocrino, circulatorio, respiratorio, digestivo, excretor, inmunitario y reproductor, y cómo cooperan.",
  vida: ["Por qué te late fuerte el corazón antes de un examen.", "Qué pasa en tu cuerpo cuando te resfrías.", "Por qué después de una comida abundante te da sueño."],
  actividades: ["🟢 Tomarte el pulso en reposo y después de 20 sentadillas.", "🟢 Contar tus respiraciones por minuto sentado y después de subir escaleras.", "Explorar todos los sistemas en el [Mapa interactivo del cuerpo](#/simulacion/S1)."],
  sims: ["S1"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %. Al terminar el Nivel 1 puedes hacer el examen opcional del nivel.",
  extra: [
    { t: "rel", p: "Relaciona cada órgano con su sistema.", pares: [["Pulmones", "Respiratorio"], ["Riñones", "Urinario"], ["Tiroides", "Endocrino"], ["Ganglios linfáticos", "Inmunitario"]], e: "Cada órgano tiene un papel dentro de un sistema.", lec: "2-10" },
    { t: "diag", p: "Señala el órgano que filtra la sangre y produce la orina.", c: "rinones", e: "Los riñones filtran unos 180 litros de sangre al día.", lec: "2-8" },
    { t: "diag", p: "Señala la glándula del cuello que regula la velocidad del metabolismo.", c: "tiroides", e: "La tiroides produce hormonas que regulan el metabolismo.", lec: "2-3" },
    { t: "ord", p: "Ordena el recorrido de la comida.", o: ["Boca", "Esófago", "Estómago", "Intestino delgado", "Intestino grueso"], e: "Boca → esófago → estómago → intestino delgado (absorción) → intestino grueso (agua y microbiota).", lec: "2-7" },
    { t: "om", p: "Estás en un examen y sientes manos sudorosas, corazón rápido y «nudo» en el estómago. ¿Qué sistemas participan?", o: ["Nervioso, endocrino, circulatorio y digestivo", "Solo el óseo", "Solo el digestivo", "Ninguno: es imaginación"], c: 0, e: "El cerebro activa la respuesta de estrés, las suprarrenales liberan adrenalina, el corazón se acelera y la digestión se frena.", lec: "2-10" }
  ],
  lecciones: [
    {
      id: "2-1", e: true, t: "Sistema nervioso: neuronas y señales", d: "Describir neurona, sinapsis y neurotransmisor; reflejo vs acción voluntaria.", min: 40,
      preg: "Si tocas una olla caliente, retiras la mano antes de sentir el dolor. ¿Cómo es posible?",
      obj: ["Describir las partes de una neurona.", "Explicar qué es una sinapsis y un neurotransmisor.", "Distinguir un reflejo de una acción voluntaria."],
      txt: `El sistema nervioso se divide en **central** (cerebro y médula espinal) y **periférico** (los nervios que llegan a todo el cuerpo).

## La neurona
La [[neurona]] es la célula que envía mensajes. Tiene:
- **Dendritas:** ramas que reciben señales.
- **Cuerpo:** con el núcleo.
- **Axón:** un cable largo (¡hasta 1 metro en la pierna!) cubierto de mielina, que acelera la señal hasta unos 100 m/s.
- **Terminales:** donde la señal pasa a la siguiente célula.

El cerebro tiene unos **86 mil millones** de neuronas.

## La señal: eléctrica y química
Dentro de la neurona la señal es **eléctrica** (un impulso nervioso). Entre dos neuronas hay un espacio diminuto, la **[[sinapsis]]**. Ahí la señal se vuelve **química**: se liberan [[neurotransmisor|neurotransmisores]] que cruzan y activan a la siguiente célula.

| Neurotransmisor | Papel principal |
|---|---|
| Dopamina | Motivación, recompensa, movimiento |
| Serotonina | Ánimo, sueño, apetito |
| Acetilcolina | Contracción muscular, memoria |
| GABA | Frena la actividad (calma) |
| Glutamato | Acelera la actividad (aprendizaje) |
| Noradrenalina | Alerta y atención |

## Reflejo vs acción voluntaria
En un **reflejo**, la señal va del receptor a la médula espinal y regresa al músculo sin pasar por el cerebro: es rapidísimo. Luego la información llega al cerebro y entonces sientes el dolor. En una **acción voluntaria** (escribir, patear un balón) el cerebro decide primero.

## Dos «modos» automáticos
El **sistema nervioso autónomo** controla lo que no piensas: el **simpático** te activa (lucha o huida) y el **parasimpático** te calma (descanso y digestión). Los verás en el M10.`,
      idea: { t: "Las neuronas envían señales eléctricas que se vuelven químicas en la sinapsis; los reflejos pasan por la médula espinal y son más rápidos que las decisiones.", ev: "solida" },
      vida: "- El café, el alcohol, algunas drogas y muchos medicamentos actúan sobre los neurotransmisores: por eso cambian el ánimo y el sueño.\n- Cuando aprendes algo nuevo, se refuerzan las sinapsis; dormir ayuda a fijarlas.",
      act: { t: "Mide tu tiempo de reacción", seg: "verde", pasos: ["Pide a alguien que sostenga una regla de 30 cm por el extremo superior.", "Coloca tus dedos abiertos en el cero, sin tocarla.", "Cuando la suelte sin avisar, atrápala.", "Anota en qué centímetro la atrapaste. Repite 5 veces.", "Compara después de dormir bien y después de dormir mal."], obs: "Unos 15 cm equivalen a unos 0,17 segundos. Con sueño, el tiempo empeora." },
      mitos: [["Las neuronas no se regeneran nunca.", "En algunas zonas, como el hipocampo, se forman neuronas nuevas, y las conexiones cambian toda la vida."]],
      err: ["Confundir nervio con neurona: un nervio es un haz de muchos axones.", "Pensar que un reflejo lo decide el cerebro."],
      consultar: "Busca atención urgente ante debilidad o adormecimiento repentino de un lado del cuerpo, cara caída o dificultad para hablar (posible accidente cerebrovascular).",
      ejer: [["¿Por qué la señal es química en la sinapsis?", "Porque las neuronas no se tocan: la señal eléctrica libera neurotransmisores que cruzan el espacio."], ["¿Qué hace la mielina?", "Aísla el axón y acelera el impulso nervioso."]],
      quiz: [
        { t: "om", p: "¿Cómo se llama el espacio entre dos neuronas?", o: ["Sinapsis", "Axón", "Dendrita", "Mielina"], c: 0, e: "En la sinapsis se liberan neurotransmisores." },
        { t: "om", p: "En un reflejo, la señal pasa por…", o: ["La médula espinal", "El estómago", "La corteza visual", "El hígado"], c: 0, e: "La médula espinal responde sin esperar al cerebro." },
        { t: "rel", p: "Relaciona cada neurotransmisor con su papel.", pares: [["Dopamina", "Motivación y recompensa"], ["Serotonina", "Ánimo y sueño"], ["GABA", "Calma"]], e: "Cada neurotransmisor tiene funciones principales." },
        { t: "vf", p: "Dentro de una neurona la señal es eléctrica.", c: true, e: "El impulso nervioso es eléctrico; entre neuronas es químico." },
        { t: "om", p: "¿Qué parte del sistema autónomo te calma?", o: ["El parasimpático", "El simpático", "La médula ósea", "El cerebelo"], c: 0, e: "El parasimpático favorece el descanso y la digestión." }
      ],
      res: ["El sistema nervioso tiene una parte central y otra periférica.", "La neurona recibe por las dendritas y envía por el axón.", "En la sinapsis la señal se vuelve química.", "Los reflejos pasan por la médula y son muy rápidos.", "El sistema autónomo tiene un modo de alerta y otro de calma."]
    },
    {
      id: "2-2", e: true, t: "El cerebro: regiones y funciones", d: "Ubicar corteza, hipotálamo, tronco y cerebelo y sus tareas.", min: 40,
      preg: "El cerebro pesa como un melón (1,4 kg) pero gasta una quinta parte de tu energía. ¿Qué hace con tanta?",
      obj: ["Ubicar las principales regiones del cerebro.", "Relacionar cada región con sus funciones.", "Explicar por qué el cerebro consume tanta energía."],
      txt: `## Las regiones principales
| Región | Funciones |
|---|---|
| Corteza cerebral | Pensar, planear, lenguaje, sentidos, movimiento voluntario |
| Lóbulo frontal | Decisiones, autocontrol, planeación (madura hasta los 25 años) |
| Lóbulo temporal | Oído y memoria |
| Lóbulo parietal | Tacto y ubicación del cuerpo en el espacio |
| Lóbulo occipital | Vista |
| Hipocampo | Formar recuerdos nuevos |
| Amígdala | Detectar amenazas, miedo, emociones |
| Hipotálamo | Termostato, hambre, sed, sueño, hormonas |
| Cerebelo | Equilibrio y coordinación |
| Tronco encefálico | Respiración, latido, vigilia |

## Un órgano muy caro
El cerebro es el 2 % del peso pero gasta cerca del **20 % de la energía** en reposo, sobre todo glucosa. Mantener las neuronas listas para disparar cuesta mucho [[ATP]]. Por eso, tras un ayuno largo o con el azúcar bajo, cuesta concentrarse.

## El cerebro adolescente
El sistema de recompensa y la amígdala maduran antes que la corteza prefrontal (el «freno»). Por eso en la adolescencia la búsqueda de emociones es más fuerte. Dormir bien es clave para esa maduración.

## Plasticidad
El cerebro cambia con lo que haces: practicar un instrumento agranda las zonas de las manos; aprender un idioma crea conexiones nuevas. A esto se le llama **neuroplasticidad**.

## Protección
El cráneo, tres membranas (meninges) y el líquido cefalorraquídeo lo protegen. Un casco al andar en bicicleta reduce mucho el riesgo de lesión grave.`,
      idea: { t: "Cada región del cerebro tiene funciones principales, pero todas trabajan en red; el cerebro gasta cerca del 20 % de la energía del cuerpo.", ev: "solida" },
      vida: "- El hipotálamo te da hambre a la hora de siempre y sueño de noche.\n- Después de una noche sin dormir, la amígdala reacciona más y la corteza frena menos: te enojas con más facilidad.",
      act: { t: "Prueba al cerebelo", seg: "amarillo", pasos: ["Junto a una pared o una silla para apoyarte, párate en un pie con los ojos abiertos 30 segundos.", "Repite con los ojos cerrados.", "Toca tu nariz con el dedo índice con los ojos cerrados, alternando manos."], obs: "Sin la vista, el cerebelo y el oído interno trabajan más para mantener el equilibrio." },
      mitos: [["Hay personas de «cerebro izquierdo» (lógicas) y de «cerebro derecho» (creativas).", "Ambos hemisferios trabajan juntos en casi todas las tareas; no hay tipos de personas según el hemisferio."]],
      err: ["Pensar que el cerebro deja de cambiar en la adultez.", "Andar en bici o patineta sin casco."],
      consultar: "Tras un golpe en la cabeza, busca atención urgente si hay pérdida de conocimiento, vómitos repetidos, confusión, somnolencia intensa o dolor de cabeza que empeora.",
      ejer: [["¿Qué región coordina el equilibrio?", "El cerebelo."], ["¿Por qué cuesta concentrarse con hambre intensa?", "Porque el cerebro depende de un aporte constante de glucosa y gasta mucha energía."]],
      quiz: [
        { t: "om", p: "¿Qué región forma recuerdos nuevos?", o: ["El hipocampo", "El cerebelo", "El tronco", "La médula espinal"], c: 0, e: "El hipocampo es clave para la memoria nueva." },
        { t: "om", p: "¿Qué porcentaje aproximado de la energía en reposo gasta el cerebro?", o: ["20 %", "2 %", "60 %", "90 %"], c: 0, e: "Cerca del 20 %, aunque pesa solo el 2 % del cuerpo." },
        { t: "om", p: "¿Qué región regula el hambre, la sed y la temperatura?", o: ["El hipotálamo", "El lóbulo occipital", "El cerebelo", "La amígdala"], c: 0, e: "El hipotálamo es un centro de homeostasis." },
        { t: "mito", p: "«Las personas creativas usan el cerebro derecho y las lógicas el izquierdo.»", c: false, e: "Es un mito: ambos hemisferios cooperan." },
        { t: "diag", p: "Señala el cerebro en el diagrama.", c: "cerebro", e: "El cerebro está protegido por el cráneo." }
      ],
      res: ["La corteza piensa, planea y procesa los sentidos.", "El hipocampo guarda recuerdos; la amígdala detecta amenazas.", "El hipotálamo regula hambre, sed, temperatura y sueño.", "El cerebelo coordina y el tronco mantiene la respiración y el latido.", "El cerebro gasta mucha energía y cambia con la práctica."]
    },
    {
      id: "2-3", e: true, t: "Sistema endocrino: hormonas mensajeras", d: "Explicar qué es una hormona y las glándulas principales (incluye sistema reproductor y pubertad).", min: 40,
      preg: "¿Cómo sabe tu cuerpo que es hora de crecer, de tener hambre o de despertarte?",
      obj: ["Definir qué es una hormona.", "Relacionar glándulas con sus hormonas y funciones.", "Explicar el papel de las hormonas en la pubertad y el sistema reproductor."],
      txt: `Una [[hormona]] es un mensajero químico que una glándula libera a la sangre y que actúa en células lejanas que tienen el «receptor» adecuado, como una llave en su cerradura. Las hormonas son más lentas que los nervios, pero sus efectos duran más.

## Glándulas y hormonas principales
| Glándula | Hormona | Qué hace |
|---|---|---|
| Hipotálamo e hipófisis | Varias «hormonas jefe» | Dirigen a las demás glándulas |
| Hipófisis | Hormona del crecimiento | Crecimiento y reparación (sobre todo de noche) |
| Glándula pineal | [[Melatonina]] | Avisa que es de noche |
| Tiroides | Tiroxina (T4) y T3 | Velocidad del metabolismo |
| Páncreas | [[Insulina]] y [[glucagón]] | Control de la glucosa |
| Suprarrenales | [[Adrenalina]] y [[cortisol]] | Respuesta al estrés y energía |
| Ovarios | Estrógenos y progesterona | Ciclo menstrual, desarrollo |
| Testículos | Testosterona | Desarrollo, músculo, producción de espermatozoides |
| Estómago y grasa | Grelina y leptina | Hambre y saciedad |

## Pubertad y sistema reproductor
Entre los 8 y los 14 años, el hipotálamo empieza a enviar pulsos de una hormona que despierta a la hipófisis, y esta activa ovarios o testículos. Así comienzan los cambios de la pubertad: estirón, vello, cambios de voz, menstruación o producción de espermatozoides. El **sistema reproductor** permite la reproducción y produce hormonas que influyen en los huesos, el músculo, el ánimo y el sueño.

## Hormonas con horario
Muchas hormonas siguen un ritmo de 24 horas: el cortisol sube al despertar, la melatonina sube de noche y la hormona del crecimiento se libera sobre todo en el sueño profundo. Por eso dormir mal desordena el sistema endocrino.`,
      idea: { t: "Las hormonas son mensajes químicos que viajan por la sangre; muchas siguen un horario de 24 h y dependen del sueño.", ev: "solida" },
      vida: "- Si duermes poco, sube la grelina (hambre) y baja la leptina (saciedad): al día siguiente se te antojan más cosas dulces.\n- Los cambios de ánimo en la pubertad tienen una parte hormonal, pero también influyen el sueño y el estrés.",
      act: { t: "Tu reloj hormonal", seg: "verde", pasos: ["Durante un día, anota a qué hora sientes más hambre, más energía y más sueño.", "Compara con la tabla: ¿coinciden con el cortisol al despertar y la melatonina de noche?", "Repite un día en que hayas dormido mal y compara."], obs: "Las sensaciones siguen patrones bastante regulares cuando tus horarios son regulares." },
      mitos: [["Los cambios de humor en la adolescencia son «solo hormonas».", "Las hormonas influyen, pero también el sueño, el estrés, las relaciones y la maduración del cerebro."]],
      err: ["Tomar «suplementos hormonales» o esteroides sin indicación médica: pueden causar daños serios.", "Pensar que las hormonas solo tienen que ver con la reproducción."],
      consultar: "Consulta si la pubertad empieza muy temprano o no ha empezado a los 14–15 años, si hay sed y orina excesivas, cansancio extremo o cambios de peso sin explicación.",
      ejer: [["¿Por qué una hormona solo actúa en ciertas células?", "Porque solo esas células tienen el receptor que encaja con la hormona."], ["¿Qué glándula produce la melatonina?", "La glándula pineal."]],
      quiz: [
        { t: "om", p: "¿Qué es una hormona?", o: ["Un mensajero químico que viaja por la sangre", "Un tipo de músculo", "Una vitamina", "Un hueso pequeño"], c: 0, e: "Las glándulas liberan hormonas a la sangre." },
        { t: "rel", p: "Relaciona la hormona con su glándula.", pares: [["Insulina", "Páncreas"], ["Melatonina", "Glándula pineal"], ["Cortisol", "Suprarrenales"]], e: "Cada glándula produce hormonas específicas." },
        { t: "om", p: "¿Qué hormona regula la velocidad del metabolismo?", o: ["La hormona tiroidea", "La melatonina", "La grelina", "La adrenalina"], c: 0, e: "La tiroides produce T4 y T3." },
        { t: "vf", p: "La hormona del crecimiento se libera sobre todo durante el sueño profundo.", c: true, e: "Por eso dormir bien es importante para crecer y reparar tejidos." },
        { t: "om", p: "¿Qué hormona aumenta el hambre?", o: ["La grelina", "La leptina", "La melatonina", "La tiroxina"], c: 0, e: "La grelina se produce en el estómago y aumenta el hambre." }
      ],
      res: ["Las hormonas son mensajeros químicos que viajan por la sangre.", "El hipotálamo y la hipófisis dirigen a otras glándulas.", "La insulina y el glucagón controlan la glucosa; el cortisol y la adrenalina, el estrés.", "La pubertad empieza con señales del hipotálamo.", "Muchas hormonas siguen un horario de 24 horas."]
    },
    {
      id: "2-4", e: true, t: "Sistema circulatorio: corazón y vasos", d: "Seguir el recorrido de la sangre; pulso y presión arterial.", min: 40,
      preg: "Tu corazón late unas 100 000 veces al día sin descansar. ¿Cómo hace para repartir la sangre por todo el cuerpo en un minuto?",
      obj: ["Describir las cuatro cavidades del corazón.", "Seguir el recorrido de la sangre en la circulación doble.", "Explicar qué miden el pulso y la presión arterial."],
      txt: `## El corazón: dos bombas en una
El corazón es un músculo del tamaño de tu puño con **cuatro cavidades**: dos aurículas (arriba) que reciben sangre y dos ventrículos (abajo) que la expulsan. Unas válvulas impiden que la sangre se regrese; su cierre es el «pum-pum» que oyes.

## La circulación doble
1. **Circulación pulmonar:** el ventrículo derecho manda sangre pobre en oxígeno a los pulmones; allí suelta CO₂ y toma oxígeno, y vuelve a la aurícula izquierda.
2. **Circulación general:** el ventrículo izquierdo (el más fuerte) empuja la sangre oxigenada por la arteria aorta hacia todo el cuerpo; regresa por las venas a la aurícula derecha.

Toda la sangre (unos 5 litros) da la vuelta completa en aproximadamente **un minuto** en reposo.

## Los vasos
| Vaso | Lleva | Característica |
|---|---|---|
| Arterias | Sangre que sale del corazón | Paredes gruesas y elásticas; aquí se toma el pulso |
| Capilares | Intercambio con las células | Tan finos que los glóbulos pasan de uno en uno |
| Venas | Sangre que regresa | Tienen válvulas; los músculos de las piernas ayudan a subirla |

Si unieras todos tus vasos medirían unos 100 000 km: más de dos vueltas a la Tierra.

## Pulso y presión
- **Pulso:** latidos por minuto. En reposo, en adultos, suele estar entre 60 y 100. Con buena condición física puede ser más bajo.
- **Presión arterial:** la fuerza de la sangre sobre las arterias. Se dan dos números: la máxima (sistólica, al latir) y la mínima (diastólica, entre latidos). Una presión normal en adultos es menor de 120/80 mmHg.

La [[hipertensión]] (presión alta) casi no da síntomas, pero daña arterias, corazón, riñones y cerebro con los años. Se previene con movimiento, poca sal, buen sueño y manejo del estrés.`,
      idea: { t: "El corazón son dos bombas: la derecha envía sangre a los pulmones y la izquierda al cuerpo; la presión alta no duele pero daña con los años.", ev: "solida" },
      vida: "- Estar muchas horas de pie o sentado sin moverte hincha los tobillos: los músculos de la pantorrilla ayudan a regresar la sangre.\n- El pulso en reposo baja cuando mejoras tu condición física.",
      act: { t: "Tu pulso en reposo y en movimiento", seg: "amarillo", pasos: ["Siéntate 5 minutos tranquilo.", "Pon dos dedos (no el pulgar) en la muñeca, del lado del pulgar, o en el cuello junto a la tráquea.", "Cuenta los latidos durante 30 segundos y multiplica por 2.", "Haz 20 sentadillas a tu ritmo y vuelve a medir.", "Mide cada minuto hasta que vuelva a tu pulso de reposo."], obs: "Cuanto más rápido vuelve al reposo, mejor es tu condición cardiovascular." },
      mitos: [["Las venas tienen sangre azul.", "La sangre siempre es roja; en las venas es rojo oscuro. Se ven azules por cómo la piel deja pasar la luz."]],
      err: ["Pensar que la presión alta solo afecta a los mayores.", "Tomar el pulso con el pulgar: tiene su propio pulso y confunde."],
      consultar: "Llama a emergencias ante dolor u opresión en el pecho, falta de aire o desmayo. Consulta si tu pulso en reposo está siempre por arriba de 100 o por debajo de 50 con mareos, o si sientes palpitaciones frecuentes.",
      ejer: [["¿Qué ventrículo tiene la pared más gruesa y por qué?", "El izquierdo, porque debe empujar la sangre a todo el cuerpo."], ["Si cuentas 38 latidos en 30 segundos, ¿cuál es tu pulso?", "76 latidos por minuto."]],
      quiz: [
        { t: "om", p: "¿Cuántas cavidades tiene el corazón?", o: ["Cuatro", "Dos", "Seis", "Una"], c: 0, e: "Dos aurículas y dos ventrículos." },
        { t: "om", p: "¿A dónde envía la sangre el ventrículo derecho?", o: ["A los pulmones", "Al cerebro", "A las piernas", "Al estómago"], c: 0, e: "La circulación pulmonar oxigena la sangre." },
        { t: "om", p: "¿Dónde ocurre el intercambio de oxígeno con las células?", o: ["En los capilares", "En la aorta", "En las válvulas", "En las venas grandes"], c: 0, e: "Los capilares son tan finos que permiten el intercambio." },
        { t: "vf", p: "La presión alta casi siempre causa dolor, por eso es fácil detectarla.", c: false, e: "Casi no da síntomas: hay que medirla." },
        { t: "diag", p: "Señala el corazón.", c: "corazon", e: "Está en el centro del pecho, un poco hacia la izquierda." }
      ],
      res: ["El corazón tiene dos aurículas y dos ventrículos.", "Hay circulación pulmonar y circulación general.", "Arterias salen, venas regresan y capilares intercambian.", "El pulso normal en reposo de un adulto suele ser de 60 a 100.", "La presión alta no duele pero daña; se previene con hábitos."]
    },
    {
      id: "2-5", t: "La sangre", d: "Distinguir glóbulos rojos, blancos, plaquetas y plasma; anemia como idea.", min: 30,
      preg: "Si dejas reposar sangre en un tubo, se separa en dos partes: una roja abajo y una amarilla arriba. ¿Qué es cada una?",
      obj: ["Nombrar los componentes de la sangre y su función.", "Explicar qué es la hemoglobina y para qué sirve el hierro.", "Describir qué es la anemia y cómo se relaciona con el cansancio."],
      txt: `Un adulto tiene unos **5 litros** de sangre (cerca del 7–8 % del peso).

## Componentes
| Componente | Porcentaje | Función |
|---|---|---|
| Plasma | ≈ 55 % | Agua con sales, proteínas, glucosa, hormonas y desechos |
| Glóbulos rojos | ≈ 44 % | Llevan oxígeno gracias a la [[hemoglobina]] |
| Glóbulos blancos | < 1 % | Defensa contra infecciones |
| Plaquetas | < 1 % | Coagulación: tapan heridas |

## Hemoglobina y hierro
Cada glóbulo rojo tiene unos 270 millones de moléculas de hemoglobina, una proteína con **hierro** que atrapa el oxígeno en los pulmones y lo suelta en los tejidos. Por eso el hierro de la dieta (carnes, frijoles, lentejas, espinacas) es importante.

## Anemia
La [[anemia]] es tener poca hemoglobina. Como llega menos oxígeno a los tejidos, aparecen cansancio, palidez, falta de aire al subir escaleras, mareo y frío. La causa más común en el mundo es la falta de hierro, frecuente en adolescentes, en personas que menstrúan con sangrado abundante y en el embarazo. Solo un análisis de sangre puede confirmarla.

## Coagulación
Cuando te cortas, las plaquetas se pegan en la herida y activan una cascada de proteínas que forman una red de fibrina: el coágulo. Es un ejemplo de retroalimentación positiva que termina cuando la herida se cierra.

## Grupos sanguíneos
Los grupos A, B, AB y O (positivos o negativos) dependen de moléculas en la superficie de los glóbulos rojos. Importan en las transfusiones. Donar sangre es seguro para adultos sanos y salva vidas.`,
      idea: { t: "La sangre transporta oxígeno (hemoglobina con hierro), defensas y nutrientes; la falta de hierro causa anemia y cansancio.", ev: "solida" },
      vida: "- Si te cansas al subir escaleras y estás pálido, una causa posible es la anemia: no la adivines, pide un análisis.\n- Combinar frijoles o lentejas con un alimento con vitamina C (limón, naranja, jitomate) mejora la absorción del hierro.",
      act: { t: "Revisa tus fuentes de hierro", seg: "verde", pasos: ["Anota lo que comiste ayer.", "Marca los alimentos con hierro: carnes, hígado, pescado, frijoles, lentejas, garbanzos, espinacas, cereales fortificados.", "Marca los que tienen vitamina C.", "Piensa en una comida que combine ambos."], obs: "El hierro de origen vegetal se absorbe mejor con vitamina C; el té y el café en la comida lo absorben peor." },
      mitos: [["Si estás cansado, toma suplementos de hierro por si acaso.", "El exceso de hierro también daña. Solo se toman suplementos con indicación tras un análisis."]],
      err: ["Pensar que todo cansancio es anemia.", "Tomar té o café junto con la comida principal si tienes poco hierro."],
      consultar: "Consulta si tienes cansancio persistente con palidez, sangrados menstruales muy abundantes, sangrado de encías o moretones sin golpes.",
      ejer: [["¿Qué componente de la sangre se encarga de la coagulación?", "Las plaquetas."], ["¿Por qué la anemia causa cansancio?", "Porque hay menos hemoglobina y llega menos oxígeno a los tejidos para producir energía."]],
      quiz: [
        { t: "om", p: "¿Qué proteína de los glóbulos rojos transporta oxígeno?", o: ["Hemoglobina", "Insulina", "Queratina", "Colágeno"], c: 0, e: "La hemoglobina contiene hierro y atrapa el oxígeno." },
        { t: "om", p: "¿Qué mineral necesita la hemoglobina?", o: ["Hierro", "Sodio", "Yodo", "Flúor"], c: 0, e: "Cada molécula de hemoglobina tiene hierro." },
        { t: "om", p: "¿Qué parte de la sangre es mayoritariamente agua?", o: ["El plasma", "Las plaquetas", "Los glóbulos blancos", "Los glóbulos rojos"], c: 0, e: "El plasma es cerca del 55 % de la sangre." },
        { t: "vf", p: "Tomar suplementos de hierro sin análisis es siempre seguro.", c: false, e: "El exceso de hierro puede ser dañino." },
        { t: "om", p: "¿Qué mejora la absorción del hierro de los frijoles?", o: ["Acompañarlos con vitamina C", "Tomar café con ellos", "Comerlos fríos", "Agregarles azúcar"], c: 0, e: "La vitamina C ayuda a absorber el hierro vegetal." }
      ],
      res: ["La sangre tiene plasma, glóbulos rojos, blancos y plaquetas.", "La hemoglobina lleva oxígeno y necesita hierro.", "La anemia causa cansancio y palidez; se confirma con un análisis.", "Las plaquetas forman coágulos.", "Los grupos sanguíneos importan en las transfusiones."]
    },
    {
      id: "2-6", e: true, t: "Sistema respiratorio", d: "Explicar el intercambio de oxígeno y CO₂ en los alvéolos.", min: 35,
      preg: "Respiras unas 20 000 veces al día sin pensarlo. ¿Qué pasa con el aire que entra?",
      obj: ["Seguir el recorrido del aire.", "Explicar el intercambio de gases en los alvéolos.", "Describir cómo el cerebro controla la respiración."],
      txt: `## El recorrido del aire
Nariz (filtra, calienta y humedece) → faringe → laringe (cuerdas vocales) → tráquea → bronquios → bronquiolos → **[[alvéolo|alvéolos]]**.

Tienes unos **480 millones de alvéolos**. Extendidos, cubrirían media cancha de tenis. Cada uno está rodeado de capilares.

## El intercambio
En el alvéolo, el **oxígeno** pasa a la sangre y el **dióxido de carbono** (CO₂), un desecho de la respiración celular, pasa al aire para salir. Esto ocurre por difusión: los gases van de donde hay más a donde hay menos.

## Cómo respiras
El músculo principal es el **diafragma**, debajo de los pulmones. Al contraerse baja, el pecho se agranda y entra aire. Al relajarse sube y el aire sale. Los músculos entre las costillas ayudan.

## Quién da la orden
El tronco encefálico mide sobre todo el **CO₂** de la sangre: si sube (por ejemplo, al correr), respiras más rápido y profundo. Puedes respirar a voluntad un rato, pero el control automático siempre gana: no puedes aguantar la respiración hasta desmayarte en tierra porque antes el cerebro te obliga a respirar.

## Respiración y calma
Respirar lento, con la exhalación más larga que la inhalación, activa el sistema parasimpático y baja el pulso. Es una de las técnicas antiestrés del M10.

## Lo que daña los pulmones
Humo de tabaco y de vapeadores, contaminación y humo de leña. Los pulmones tienen pelitos (cilios) que barren el moco; el humo los paraliza.`,
      idea: { t: "En los alvéolos el oxígeno pasa a la sangre y el CO₂ sale; el cerebro ajusta la respiración según el CO₂, y respirar lento calma el cuerpo.", ev: "solida" },
      vida: "- Al subir escaleras rápido te falta el aire porque tus músculos producen más CO₂ y el cerebro acelera la respiración.\n- En la altura (por ejemplo, en ciudades a más de 2 000 m) hay menos oxígeno por respiración y al principio te cansas más.",
      act: { t: "Cuenta tus respiraciones", seg: "verde", pasos: ["Sentado y tranquilo, cuenta cuántas veces respiras en un minuto (inhalar + exhalar = 1).", "Sube escaleras o camina rápido 2 minutos y vuelve a contar.", "Ahora respira 1 minuto en modo lento: 4 segundos inhalando, 6 exhalando.", "Tómate el pulso antes y después de la respiración lenta."], obs: "En reposo un adulto respira unas 12–20 veces por minuto. La respiración lenta suele bajar el pulso." },
      mitos: [["Vapear es solo vapor de agua.", "El aerosol contiene nicotina y otras sustancias que irritan las vías respiratorias."]],
      err: ["Respirar por la boca de forma habitual: la nariz filtra y humedece mejor el aire.", "Pensar que el CO₂ no importa: es lo que más controla la respiración."],
      consultar: "Llama a emergencias ante falta de aire intensa, labios azulados o dificultad para hablar. Consulta por tos de más de 3 semanas, silbidos al respirar o ronquidos con pausas en la respiración.",
      ejer: [["¿Qué músculo es el principal en la respiración?", "El diafragma."], ["¿Qué gas mide principalmente el cerebro para controlar la respiración?", "El dióxido de carbono (CO₂)."]],
      quiz: [
        { t: "om", p: "¿Dónde ocurre el intercambio de gases?", o: ["En los alvéolos", "En la tráquea", "En la nariz", "En la laringe"], c: 0, e: "Los alvéolos están rodeados de capilares." },
        { t: "ord", p: "Ordena el recorrido del aire.", o: ["Nariz", "Laringe", "Tráquea", "Bronquios", "Alvéolos"], e: "Nariz → laringe → tráquea → bronquios → alvéolos." },
        { t: "om", p: "¿Qué gas sale del cuerpo al exhalar como desecho?", o: ["Dióxido de carbono", "Oxígeno puro", "Nitrógeno nuevo", "Helio"], c: 0, e: "El CO₂ se produce en la respiración celular." },
        { t: "vf", p: "Exhalar más largo que inhalar ayuda a calmar el cuerpo.", c: true, e: "Activa el parasimpático y baja el pulso." },
        { t: "diag", p: "Señala los pulmones.", c: "pulmones", e: "Ocupan gran parte del pecho, protegidos por las costillas." }
      ],
      res: ["El aire va de la nariz a los alvéolos.", "En los alvéolos entra oxígeno y sale CO₂.", "El diafragma es el músculo principal de la respiración.", "El cerebro ajusta la respiración según el CO₂.", "Respirar lento calma; el humo daña los pulmones."]
    },
    {
      id: "2-7", e: true, t: "Sistema digestivo: del bocado a la célula", d: "Seguir la comida de la boca al intestino; enzimas y absorción.", min: 40,
      preg: "Te comes una torta. Horas después, sus moléculas están dentro de tus músculos. ¿Qué viaje hicieron?",
      obj: ["Seguir el recorrido de la comida por el tubo digestivo.", "Explicar qué hacen las enzimas.", "Describir dónde se absorben los nutrientes."],
      txt: `El tubo digestivo mide unos **8 metros** en un adulto. Su tarea: romper la comida en piezas tan pequeñas que puedan pasar a la sangre.

## El recorrido
| Parte | Qué pasa | Tiempo aproximado |
|---|---|---|
| Boca | Los dientes trituran; la saliva empieza a romper el almidón | Segundos |
| Esófago | Movimientos ondulantes (peristalsis) bajan el bocado | 5–10 s |
| Estómago | Ácido y enzimas rompen proteínas; mezcla la comida | 2–4 h |
| Intestino delgado | Enzimas del páncreas y bilis del hígado terminan la digestión; **aquí se absorbe casi todo** | 3–6 h |
| Intestino grueso | Absorbe agua; las bacterias fermentan la fibra | 10–40 h |

## Las enzimas: tijeras químicas
| Nutriente | Se rompe en… | Enzima principal |
|---|---|---|
| Almidón | Glucosa | Amilasa |
| Proteínas | [[Aminoácido|Aminoácidos]] | Pepsina, tripsina |
| Grasas | Ácidos grasos y glicerol | Lipasa (con ayuda de la bilis) |

## Absorción
El intestino delgado tiene pliegues, vellosidades y microvellosidades que multiplican su superficie (unos 30 m²). La glucosa y los aminoácidos pasan a la sangre y van primero al **hígado**; las grasas pasan a la linfa.

## La microbiota
En el intestino grueso viven billones de bacterias, la [[microbiota]], que fermentan la fibra, producen vitaminas (como la K) y ácidos grasos que nutren el intestino, y entrenan al sistema inmunitario. Lo verás en la lección 7.3.

## El sueño después de comer
Tras una comida grande, se activa el parasimpático («descanso y digestión»), cambian algunas hormonas y además, después del mediodía, el reloj biológico tiene una pequeña bajada natural. Comidas con mucho azúcar rápido lo acentúan (M6).`,
      idea: { t: "La digestión rompe la comida con enzimas en piezas pequeñas que se absorben sobre todo en el intestino delgado; las bacterias del intestino grueso fermentan la fibra.", ev: "solida" },
      vida: "- Comer muy rápido hace que llegues lleno de más: las señales de saciedad tardan unos 20 minutos.\n- Comer mucho justo antes de dormir puede causar acidez porque al acostarte el ácido sube más fácil.",
      act: { t: "Experimento de la saliva", seg: "verde", pasos: ["Mastica un trozo de pan o tortilla sin tragarlo durante 1–2 minutos.", "Pon atención al sabor.", "Anota qué notas."], obs: "Empieza a saber dulce: la amilasa de la saliva rompe el almidón en azúcares." },
      mitos: [["Si tragas un chicle se queda 7 años en el estómago.", "No se digiere, pero sale con las heces en pocos días."]],
      err: ["Comer de prisa y frente a pantallas: comes más sin darte cuenta.", "Ignorar la necesidad de ir al baño: favorece el estreñimiento."],
      consultar: "Consulta por dolor abdominal intenso o que no cede, sangre en las heces o heces negras, vómitos persistentes, dificultad para tragar o diarrea que dura más de unos días.",
      ejer: [["¿Dónde se absorben la mayoría de los nutrientes?", "En el intestino delgado."], ["¿Qué enzima rompe el almidón?", "La amilasa (en la saliva y del páncreas)."]],
      quiz: [
        { t: "om", p: "¿Qué hace la bilis?", o: ["Ayuda a digerir las grasas", "Rompe el almidón", "Absorbe agua", "Produce insulina"], c: 0, e: "La bilis, fabricada por el hígado, emulsiona las grasas." },
        { t: "om", p: "¿En qué se rompen las proteínas?", o: ["En aminoácidos", "En glucosa", "En agua", "En vitaminas"], c: 0, e: "Las proteínas se digieren hasta aminoácidos." },
        { t: "ord", p: "Ordena el recorrido de la comida.", o: ["Boca", "Esófago", "Estómago", "Intestino delgado", "Intestino grueso"], e: "Así avanza la comida por el tubo digestivo." },
        { t: "vf", p: "Las bacterias del intestino grueso fermentan la fibra.", c: true, e: "La microbiota fermenta la fibra y produce sustancias útiles." },
        { t: "diag", p: "Señala el estómago.", c: "estomago", e: "Está en la parte superior izquierda del abdomen." }
      ],
      res: ["El tubo digestivo mide unos 8 metros.", "Las enzimas rompen almidón, proteínas y grasas.", "Casi todo se absorbe en el intestino delgado.", "El intestino grueso absorbe agua y alberga la microbiota.", "Las señales de saciedad tardan unos 20 minutos."]
    },
    {
      id: "2-8", t: "Los filtros: riñones, hígado y sistema urinario", d: "Explicar cómo se limpian la sangre y se eliminan desechos («desintoxicación» real vs mito).", min: 35,
      preg: "Hay jugos y tés que prometen «desintoxicar» el cuerpo. ¿Quién hace realmente la limpieza?",
      obj: ["Explicar cómo filtran la sangre los riñones.", "Describir las funciones de limpieza del hígado.", "Evaluar críticamente los productos «desintoxicantes»."],
      txt: `## Los riñones
Son dos órganos del tamaño de un puño, debajo de las costillas, en la espalda. Cada uno tiene alrededor de un millón de [[nefrona|nefronas]], filtros microscópicos.

- Filtran unos **180 litros de sangre al día**.
- Recuperan casi todo: agua, glucosa, sales útiles.
- Eliminan en 1–2 litros de orina los desechos (como la urea, que viene de las proteínas), el exceso de sal y de agua.
- Regulan la presión arterial y fabrican una hormona que ordena producir glóbulos rojos.

El color de la orina es una buena guía de hidratación: amarillo claro = bien; oscuro = falta agua (salvo vitaminas o alimentos que la colorean).

## El hígado
Pesa 1,5 kg y hace más de 500 tareas:
- Guarda glucosa como glucógeno y la suelta cuando hace falta.
- Fabrica bilis, proteínas de la sangre y colesterol.
- **Transforma** sustancias (alcohol, medicamentos, desechos) en formas que se pueden eliminar por la orina o la bilis.

## Vejiga
Guarda la orina; cuando tiene unos 300–400 mL sientes ganas de orinar.

## El mito de la «desintoxicación»
Tu hígado y tus riñones ya desintoxican el cuerpo las 24 horas. No hay evidencia de que jugos, tés, parches o ayunos «limpien» órganos. Lo que sí ayuda a tus filtros: tomar agua, no abusar del alcohol, no automedicarse (algunos analgésicos en exceso dañan riñón e hígado), comer con poca sal y controlar la presión y la glucosa.`,
      idea: { t: "Los riñones y el hígado limpian la sangre sin descanso; los productos «desintoxicantes» no han demostrado hacerlo mejor.", ev: "solida" },
      vida: "- Después de una fiesta con alcohol, el hígado trabaja horas para eliminarlo: ningún remedio lo acelera mucho.\n- Tomar paracetamol de más (por ejemplo, combinando varios antigripales que lo contienen) puede dañar el hígado.",
      act: { t: "Revisa un producto «desintoxicante»", seg: "verde", pasos: ["Busca un anuncio o empaque de un producto «desintoxicante».", "Anota qué promete eliminar y de dónde.", "Busca si menciona estudios en personas.", "Compáralo con lo que hacen tus riñones e hígado."], obs: "Suelen hablar de «toxinas» sin decir cuáles ni medirlas." },
      mitos: [["Los jugos «desintoxicantes» limpian el hígado.", "El hígado se limpia solo; los jugos aportan sobre todo azúcar y algo de vitaminas."], ["La orina debe ser transparente como el agua.", "Amarillo claro es lo normal; totalmente transparente puede significar que bebes más de lo necesario."]],
      err: ["Aguantarse las ganas de orinar muchas horas con frecuencia.", "Mezclar varios medicamentos para el resfriado sin revisar que tengan el mismo ingrediente."],
      consultar: "Consulta si hay dolor o ardor al orinar, sangre en la orina, dolor fuerte en la espalda baja de un lado, piel u ojos amarillos, o hinchazón de piernas y cara.",
      ejer: [["¿Cuánta sangre filtran los riñones al día?", "Unos 180 litros."], ["¿Por qué la orina oscura puede indicar deshidratación?", "Porque los riñones ahorran agua y concentran los desechos en menos líquido."]],
      quiz: [
        { t: "om", p: "¿Cómo se llaman los filtros microscópicos del riñón?", o: ["Nefronas", "Alvéolos", "Neuronas", "Vellosidades"], c: 0, e: "Cada riñón tiene cerca de un millón de nefronas." },
        { t: "om", p: "¿Qué órgano transforma el alcohol y muchos medicamentos?", o: ["El hígado", "El pulmón", "El corazón", "El estómago"], c: 0, e: "El hígado transforma sustancias para que se eliminen." },
        { t: "mito", p: "«Los tés «desintoxicantes» limpian los órganos de toxinas.»", c: false, e: "No hay evidencia; el hígado y los riñones ya lo hacen." },
        { t: "om", p: "Una orina amarillo claro suele indicar…", o: ["Buena hidratación", "Deshidratación grave", "Infección segura", "Exceso de proteínas"], c: 0, e: "Amarillo claro es lo esperado con buena hidratación." },
        { t: "diag", p: "Señala la vejiga.", c: "vejiga", e: "Guarda la orina hasta que la eliminas." }
      ],
      res: ["Los riñones filtran unos 180 litros de sangre al día.", "Producen orina con desechos, sal y agua sobrante.", "El hígado guarda glucosa y transforma sustancias.", "El color de la orina orienta sobre la hidratación.", "Los productos «desintoxicantes» no tienen evidencia; tus órganos ya limpian."]
    },
    {
      id: "2-9", e: true, t: "Sistema inmunitario y linfático", d: "Distinguir defensa innata y adaptativa; vacunas, fiebre e inflamación.", min: 40,
      preg: "Cada día entras en contacto con millones de microbios. ¿Por qué casi nunca te enfermas?",
      obj: ["Distinguir la defensa innata de la adaptativa.", "Explicar para qué sirven la fiebre y la inflamación.", "Describir cómo funcionan las vacunas y la memoria inmunitaria."],
      txt: `## Tres líneas de defensa
1. **Barreras:** piel, mocos, lágrimas, ácido del estómago, bacterias buenas.
2. **Defensa innata (rápida):** glóbulos blancos que «comen» microbios (fagocitos), inflamación y fiebre. Actúa en horas, igual contra todos.
3. **Defensa adaptativa (específica):** linfocitos B (fabrican [[anticuerpo|anticuerpos]]) y T (destruyen células infectadas). Tarda días la primera vez, pero **recuerda**.

## Inflamación y fiebre
La **inflamación** (calor, enrojecimiento, hinchazón, dolor) lleva más sangre y defensas a la zona dañada. La **fiebre** dificulta que los microbios se multipliquen y acelera las defensas. Son útiles cuando duran poco; la inflamación que dura meses (crónica) daña tejidos y se relaciona con el estrés crónico, el sedentarismo y el mal sueño.

## Memoria y vacunas
Después de una infección quedan **linfocitos de memoria**: si el microbio vuelve, responden tan rápido que a veces ni te enteras. Las **vacunas** enseñan esa memoria con una versión inofensiva (o una pieza) del microbio, sin pasar por la enfermedad. Son una de las medidas que más vidas han salvado.

## El sistema linfático
Una red de vasos que recoge el líquido sobrante de los tejidos y lo devuelve a la sangre, pasando por los **ganglios linfáticos**, donde los linfocitos revisan si hay intrusos. Por eso se inflaman los ganglios del cuello cuando tienes una infección de garganta. El **bazo** y el **timo** también forman parte.

## Lo que fortalece o debilita las defensas
- **Sueño:** dormir menos de 6 horas se asocia con más resfriados y peor respuesta a las vacunas (lección 4.3).
- **Estrés crónico:** el cortisol alto frena algunas defensas (M10).
- **Ejercicio moderado, buena alimentación, vacunas e higiene** ayudan.
- No hay alimentos ni suplementos que «disparen» las defensas en personas sanas y bien alimentadas.`,
      idea: { t: "El sistema inmunitario tiene barreras, una defensa rápida e inespecífica y otra específica con memoria; las vacunas entrenan esa memoria.", ev: "solida" },
      vida: "- Lavarte las manos antes de comer evita muchas infecciones digestivas y respiratorias.\n- Dormir bien la noche después de una vacuna puede mejorar la respuesta.",
      act: { t: "Ruta de un microbio", seg: "verde", pasos: ["Imagina que un virus de resfriado llega a tu nariz.", "Escribe qué barrera intenta frenarlo primero.", "Escribe qué pasa si pasa la barrera (defensa innata, fiebre).", "Escribe qué hace la defensa adaptativa y qué queda después."], obs: "Así repasas las tres líneas de defensa." },
      mitos: [["Los antibióticos curan los resfriados.", "Los resfriados los causan virus; los antibióticos solo funcionan contra bacterias y usarlos mal crea resistencias."]],
      err: ["Bajar cualquier fiebre leve de inmediato aunque te sientas bien (a veces conviene, pero consulta).", "Exigir antibióticos para una infección viral."],
      consultar: "Busca atención por fiebre muy alta (más de 39,5 °C) o que dura más de 3 días, rigidez de cuello, manchas en la piel que no desaparecen al presionar, dificultad para respirar o infecciones muy frecuentes.",
      ejer: [["¿Qué diferencia hay entre la defensa innata y la adaptativa?", "La innata es rápida e igual para todos los microbios; la adaptativa es específica, tarda más la primera vez y tiene memoria."], ["¿Por qué se inflaman los ganglios del cuello con una infección de garganta?", "Porque allí los linfocitos se multiplican para combatir los microbios."]],
      quiz: [
        { t: "om", p: "¿Qué células fabrican anticuerpos?", o: ["Linfocitos B", "Glóbulos rojos", "Plaquetas", "Neuronas"], c: 0, e: "Los linfocitos B producen anticuerpos específicos." },
        { t: "om", p: "¿Cómo funcionan las vacunas?", o: ["Enseñan la memoria inmunitaria sin pasar la enfermedad", "Matan a todos los virus del cuerpo", "Sustituyen a los glóbulos blancos", "Son antibióticos"], c: 0, e: "Crean memoria con una versión inofensiva o una pieza del microbio." },
        { t: "vf", p: "Los antibióticos sirven contra los virus del resfriado.", c: false, e: "Solo actúan contra bacterias." },
        { t: "om", p: "¿Para qué sirve la fiebre?", o: ["Dificulta que los microbios se multipliquen", "Es solo un error del cuerpo", "Elimina grasa", "Da energía"], c: 0, e: "La fiebre acelera las defensas y frena a muchos microbios." },
        { t: "om", p: "Dormir menos de 6 horas se asocia con…", o: ["Más resfriados", "Defensas más fuertes", "Nada", "Menos infecciones"], c: 0, e: "El sueño corto se asocia con más infecciones." }
      ],
      res: ["Barreras, defensa innata y defensa adaptativa protegen el cuerpo.", "La inflamación y la fiebre son útiles si duran poco.", "La defensa adaptativa tiene memoria; las vacunas la entrenan.", "El sistema linfático recoge líquido y vigila con los ganglios.", "Sueño, estrés y hábitos influyen en las defensas."]
    },
    {
      id: "2-10", e: true, t: "Todo junto: un día en la vida de tu cuerpo", d: "Integrar los sistemas en una escena: correr para alcanzar el autobús.", min: 35,
      preg: "Ves que tu autobús arranca y corres 100 metros para alcanzarlo. ¿Cuántos sistemas de tu cuerpo se activaron en esos 20 segundos?",
      obj: ["Integrar la acción de varios sistemas en una situación real.", "Explicar cómo se comunican los sistemas (nervios y hormonas).", "Relacionar un día típico con el trabajo de los sistemas."],
      txt: `## Los 20 segundos de la carrera
1. **Nervioso:** los ojos ven el autobús; la corteza decide «¡corre!»; las neuronas motoras activan las piernas; el cerebelo coordina.
2. **Endocrino:** las suprarrenales liberan adrenalina.
3. **Circulatorio:** el corazón pasa de 70 a 150 latidos por minuto; los vasos de los músculos se abren y los del intestino se cierran.
4. **Respiratorio:** respiras más rápido y profundo; los bronquios se abren.
5. **Muscular y óseo:** las fibras rápidas jalan de los huesos; se usa la fosfocreatina y la glucosa del músculo (M5).
6. **Digestivo y hígado:** la digestión se frena; el hígado suelta glucosa.
7. **Tegumentario:** empiezas a sudar para enfriarte.
8. **Excretor:** después, los riñones ajustan agua y sales.

Al subir al autobús, el parasimpático va regresando todo a la calma: homeostasis.

## Un día completo
| Hora | Qué pasa dentro de ti |
|---|---|
| 06:30 | El cortisol sube y te ayuda a despertar; la melatonina baja con la luz |
| 07:00 | Desayunas: digestión, insulina, glucosa a las células |
| 11:00 | Máxima alerta para muchas personas; el cerebro usa glucosa |
| 14:00 | Pequeña bajada del reloj biológico: algo de sueño tras comer |
| 18:00 | Buena hora para el ejercicio: temperatura corporal alta |
| 22:00 | La melatonina sube; la temperatura empieza a bajar |
| 23:00–07:00 | Sueño: hormona del crecimiento, reparación, memoria, limpieza del cerebro |

## Los dos sistemas de mensajes
Los sistemas se coordinan con **nervios** (rápidos, en milisegundos) y **hormonas** (más lentas, efectos que duran). Por eso un susto se siente al instante, pero el corazón tarda unos minutos en calmarse: la adrenalina sigue en la sangre.

Con esto terminas el Nivel 1. En el Nivel 2 verás uno de los procesos que más sistemas coordina: el sueño.`,
      idea: { t: "Ningún sistema trabaja solo: nervios y hormonas coordinan a todos para responder a cada situación y volver al equilibrio.", ev: "solida" },
      vida: "- Antes de un examen tu cuerpo reacciona como si fueras a correr: corazón rápido, manos sudorosas, estómago cerrado.\n- Después de comer mucho, la sangre y la energía se dirigen a la digestión y te cuesta concentrarte.",
      act: { t: "Tu cuerpo en una carrera corta", seg: "amarillo", pasos: ["Tómate el pulso y cuenta tus respiraciones en reposo.", "Si puedes, corre o sube escaleras rápido durante 20–30 segundos.", "Anota todo lo que notas: pulso, respiración, calor, sudor, sensación en el estómago.", "Al lado de cada sensación, escribe el sistema responsable."], obs: "Deberías encontrar al menos 5 sistemas distintos." },
      sim: "S1",
      err: ["Pensar en el cuerpo como piezas sueltas.", "Creer que la respuesta de estrés es siempre mala: es útil si dura poco."],
      ejer: [["¿Por qué tarda unos minutos en calmarse el corazón después de un susto?", "Porque la adrenalina liberada sigue circulando en la sangre un tiempo."], ["¿Por qué se frena la digestión al correr?", "Porque el sistema simpático dirige la sangre a los músculos y cierra los vasos del intestino."]],
      quiz: [
        { t: "om", p: "Al correr, ¿qué hormona liberan las suprarrenales?", o: ["Adrenalina", "Melatonina", "Insulina", "Hormona del crecimiento"], c: 0, e: "La adrenalina prepara al cuerpo para el esfuerzo." },
        { t: "om", p: "¿Qué sistema de mensajes es más rápido?", o: ["El nervioso", "El endocrino", "El digestivo", "El óseo"], c: 0, e: "Los nervios actúan en milisegundos; las hormonas tardan más." },
        { t: "vf", p: "Durante una carrera la digestión se acelera.", c: false, e: "Se frena: la sangre va a los músculos." },
        { t: "om", p: "¿Qué hormona sube por la mañana y ayuda a despertar?", o: ["El cortisol", "La melatonina", "La leptina", "La insulina"], c: 0, e: "El cortisol tiene un pico al despertar." },
        { t: "om", p: "¿Qué sistema te enfría con el sudor al correr?", o: ["El tegumentario (piel)", "El óseo", "El reproductor", "El linfático"], c: 0, e: "Las glándulas del sudor están en la piel." }
      ],
      res: ["Una sola acción activa muchos sistemas a la vez.", "Los nervios coordinan rápido; las hormonas, de forma más duradera.", "Cada hora del día tiene un patrón hormonal distinto.", "Después del esfuerzo el cuerpo vuelve a la calma (homeostasis).", "El sueño es el siguiente gran proceso que estudiarás."]
    }
  ]
});
