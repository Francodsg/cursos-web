// M4. Falta de sueño y cómo dormir mejor
registrarModulo({
  id: "m4", n: 4, nivel: 2, titulo: "Falta de sueño y cómo dormir mejor", quizMin: 25, quizN: 15,
  objetivo: "Describir los efectos de dormir poco, reconocer trastornos que requieren consulta y aplicar la higiene del sueño.",
  vida: ["El maratón de series hasta las 3 de la mañana.", "Estudiar de madrugada antes de un examen.", "El bebé que despierta a toda la familia.", "El trabajador de turno nocturno que duerme de día."],
  actividades: ["Llenar el [Diario de sueño de 7 días](#/herramienta/H1) y analizarlo en la lección 4.8.", "Calcular tu [Deuda de sueño semanal](#/calculadora/C8).", "Revisar tu dormitorio con la lista de la lección 4.6."],
  calcs: ["C8"], herrs: ["H1"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %. Al terminar el Nivel 2 puedes hacer el examen opcional del nivel.",
  extra: [
    { t: "om", p: "Llevas 3 semanas tardando más de una hora en dormirte casi todas las noches y estás agotado de día. ¿Qué es lo más adecuado?", o: ["Aplicar higiene del sueño y consultar a un profesional", "Tomar pastillas para dormir de un amigo", "Tomar más café", "Dormir con la televisión encendida"], c: 0, e: "Un insomnio que dura semanas merece consulta; la terapia cognitivo-conductual para el insomnio es el tratamiento de primera línea.", lec: "4-5" },
    { t: "rel", p: "Relaciona cada hábito con su efecto en el sueño.", pares: [["Luz natural por la mañana", "Adelanta el reloj"], ["Pantalla en la cama", "Retrasa el sueño"], ["Siesta de 20 minutos", "Recupera alerta sin quitar sueño nocturno"]], e: "Pequeños hábitos cambian mucho el sueño.", lec: "4-6" },
    { t: "vf", p: "Manejar después de dormir menos de 5 horas aumenta mucho el riesgo de accidente.", c: true, e: "La somnolencia al volante es tan peligrosa como manejar con alcohol.", lec: "4-1" }
  ],
  lecciones: [
    {
      id: "4-1", e: true, t: "Qué pasa si no duermes", d: "Describir efectos tras 1 noche, 1 semana y la deuda de sueño.", min: 40,
      preg: "¿Te ha pasado leer la misma línea cinco veces sin entenderla después de una noche corta?",
      obj: ["Describir los efectos de una noche sin dormir.", "Explicar qué es la deuda de sueño.", "Reconocer los riesgos de la somnolencia."],
      txt: `## Después de 1 noche sin dormir
- La atención y el tiempo de reacción empeoran: estar despierto 24 horas se parece, en algunas pruebas, a tener alcohol en la sangre por encima del límite legal para manejar en muchos países.
- Aparecen **microsueños**.
- Sube la irritabilidad y baja la paciencia.
- Aumentan el hambre y los antojos de dulce y grasa.

## Después de una semana durmiendo 5–6 horas
En estudios de laboratorio, personas que durmieron 6 horas durante dos semanas tuvieron fallas de atención parecidas a las de quienes no durmieron una o dos noches seguidas, **pero creían estar bien**. Ese es el peligro: el sueño corto daña también la capacidad de darte cuenta de que estás afectado.

## La [[deuda de sueño]]
Es la diferencia acumulada entre lo que necesitas dormir y lo que duermes. Si necesitas 8 horas y duermes 6 de lunes a viernes, acumulas 10 horas de deuda. Un fin de semana largo recupera parte del cansancio, pero:
- No borra todos los efectos en la atención y el metabolismo.
- Dormir hasta muy tarde produce **jet lag social** y te cuesta dormir el domingo.
Lo que mejor funciona es **acostarte un poco antes de forma constante**.

## A largo plazo
Dormir menos de 6 horas de forma habitual se asocia con más riesgo de obesidad, diabetes tipo 2, presión alta, problemas del corazón, depresión, ansiedad e infecciones. No todo está demostrado como causa directa, pero las pruebas son consistentes.

## Al volante
!> La somnolencia es una causa importante de accidentes. Bostezar mucho, parpadear lento o no recordar los últimos kilómetros son señales para detenerse. Abrir la ventana o subir el volumen no funcionan.`,
      idea: { t: "Dormir poco afecta la atención, el ánimo y el apetito, y quien duerme poco suele no darse cuenta de cuánto le afecta.", ev: "solida" },
      vida: "- Tras desvelarte, comes más dulces al día siguiente: sube la grelina y baja el autocontrol.\n- Un repartidor en moto que duerme 5 horas tiene más riesgo de accidente.",
      act: { t: "Calcula tu deuda de sueño", seg: "verde", pasos: ["Abre la calculadora [Deuda de sueño semanal](#/calculadora/C8).", "Escribe tu edad y las horas que dormiste cada día de la última semana.", "Lee el resultado y la recomendación.", "Piensa en cuánto podrías adelantar tu hora de acostarte entre semana."], obs: "Adelantar 30 minutos cada noche equivale a 2,5 horas más por semana." },
      calc: "C8",
      mitos: [["El fin de semana se recupera todo el sueño perdido.", "Se recupera parte del cansancio, pero no todos los efectos, y dormir muy tarde desajusta el reloj."]],
      err: ["Manejar con sueño confiando en el café.", "Creer que si no te sientes mal, dormir poco no te afecta."],
      consultar: "Consulta si te quedas dormido sin querer en clase, en el trabajo o al manejar, aunque creas que duermes suficiente.",
      ejer: [["Necesitas 8 h y duermes 6,5 h de lunes a viernes. ¿Cuánta deuda acumulas?", "1,5 h × 5 = 7,5 horas."], ["¿Por qué es peligroso que las personas con sueño corto «se sientan bien»?", "Porque no perciben sus fallas de atención y toman riesgos, como manejar."]],
      quiz: [
        { t: "om", p: "¿Qué es la deuda de sueño?", o: ["La diferencia acumulada entre lo que necesitas y lo que duermes", "Dormir de más", "Una fase del sueño", "Una enfermedad del corazón"], c: 0, e: "Se acumula noche tras noche." },
        { t: "vf", p: "Después de 2 semanas durmiendo 6 h, las personas suelen darse cuenta de cuánto les afecta.", c: false, e: "Suelen creer que están bien, aunque su rendimiento esté muy afectado." },
        { t: "om", p: "Una noche sin dormir aumenta…", o: ["El hambre y los antojos", "La atención", "La paciencia", "La memoria"], c: 0, e: "Sube la grelina y baja el autocontrol." },
        { t: "om", p: "¿Qué funciona mejor contra la deuda de sueño?", o: ["Acostarse un poco antes de forma constante", "Dormir 14 h el domingo", "Tomar más café", "Hacer ejercicio de noche"], c: 0, e: "La constancia funciona mejor que los atracones de sueño." },
        { t: "om", p: "¿Qué hacer si sientes mucho sueño al manejar?", o: ["Detenerte en un lugar seguro y descansar", "Abrir la ventana", "Subir el volumen", "Acelerar para llegar antes"], c: 0, e: "Los trucos no funcionan; solo dormir resuelve el sueño." }
      ],
      res: ["Una noche sin dormir afecta la atención como el alcohol.", "Dormir 5–6 h por días acumula deuda de sueño.", "Quien duerme poco suele no notar cuánto le afecta.", "El fin de semana no borra toda la deuda.", "La somnolencia al volante es muy peligrosa."]
    },
    {
      id: "4-2", e: true, t: "Sueño, memoria, atención y emociones", d: "Explicar por qué desvelarse antes de un examen es contraproducente.", min: 35,
      preg: "Antes de un examen, ¿es mejor estudiar hasta las 3 de la mañana o dormir 8 horas?",
      obj: ["Explicar el papel del sueño antes y después de aprender.", "Relacionar la falta de sueño con la atención y las emociones.", "Diseñar un plan de estudio que respete el sueño."],
      txt: `## Antes de aprender: preparar el cerebro
Una noche de buen sueño deja al **hipocampo** listo para guardar información nueva. En estudios, quienes no durmieron la noche anterior memorizaron cerca de 40 % menos que quienes durmieron.

## Después de aprender: guardar
Esa misma noche, el sueño profundo y la fase N2 fijan lo aprendido (lección 3.6). Desvelarse después de estudiar **quita justo el momento en que se guarda**.

## Atención
Con sueño, el cerebro tiene «lapsos»: segundos en los que no procesa nada. En un examen eso se traduce en leer mal preguntas o cometer errores tontos.

## Emociones
Sin dormir, la **amígdala** reacciona hasta un 60 % más ante imágenes negativas y la corteza prefrontal la controla menos. Resultado: más irritabilidad, ansiedad y peleas. El sueño REM ayuda a «quitar filo» a los recuerdos emocionales.

## El plan inteligente para exámenes
1. Estudia en bloques de 25–50 minutos con pausas, varios días antes (**repaso espaciado**).
2. Ponte a prueba (preguntas, tarjetas) en lugar de solo releer.
3. Duerme tus horas completas, sobre todo la noche anterior.
4. Una siesta corta de 20 minutos después de estudiar en la tarde también ayuda.

!> Las «pastillas para estudiar» (estimulantes sin receta) son peligrosas y no mejoran el aprendizaje en personas sin diagnóstico (lección 8.7).`,
      idea: { t: "Dormir antes de aprender prepara al cerebro y dormir después guarda lo aprendido; desvelarse antes de un examen suele empeorar el resultado.", ev: "solida" },
      vida: "- Discutes más con tu familia después de noches cortas: no siempre es el tema, es el sueño.\n- Un conductor o un médico con turnos largos sin dormir comete más errores.",
      act: { t: "Plan de estudio de 4 días", seg: "verde", pasos: ["Elige un examen próximo.", "Divide el temario en 4 partes.", "Asigna una parte por día en bloques de 25–50 minutos y repasa la anterior.", "Fija una hora límite para dejar de estudiar que te permita dormir 8–10 horas.", "Después del examen anota cómo te fue comparado con exámenes en los que te desvelaste."], obs: "Repartir el estudio y dormir suele dar mejores resultados con menos estrés." },
      mitos: [["Estudiar toda la noche antes del examen es la mejor forma de recordar.", "Se recuerda menos y se rinde peor; repartir el estudio y dormir funciona mejor."]],
      err: ["Releer los apuntes muchas veces en vez de hacer preguntas de prueba.", "Tomar bebidas energéticas para estudiar de madrugada."],
      ejer: [["¿Por qué desvelarse después de estudiar es mala idea?", "Porque el sueño de esa noche es cuando se consolida lo aprendido."], ["¿Qué estructura del cerebro reacciona más sin dormir?", "La amígdala."]],
      quiz: [
        { t: "om", p: "La noche antes de un examen conviene…", o: ["Dormir las horas completas", "Estudiar hasta la madrugada", "Tomar bebidas energéticas", "No dormir"], c: 0, e: "El sueño mejora la memoria y la atención." },
        { t: "om", p: "Sin dormir, ¿qué región reacciona más ante lo negativo?", o: ["La amígdala", "El cerebelo", "El estómago", "La tiroides"], c: 0, e: "Por eso aumenta la irritabilidad." },
        { t: "vf", p: "Dormir antes de aprender ayuda a memorizar mejor.", c: true, e: "Prepara al hipocampo para guardar información nueva." },
        { t: "om", p: "¿Qué técnica de estudio tiene mejor evidencia?", o: ["Repaso espaciado y ponerse a prueba", "Releer todo una noche", "Subrayar todo", "Estudiar con sueño"], c: 0, e: "Repartir el estudio y practicar preguntas funciona mejor." },
        { t: "mito", p: "«Desvelarse estudiando garantiza mejores notas.»", c: false, e: "Suele empeorar la memoria y la atención." }
      ],
      res: ["Dormir antes de aprender prepara la memoria.", "Dormir después de aprender la consolida.", "La falta de sueño causa lapsos de atención.", "Sin sueño, las emociones se descontrolan más.", "Repartir el estudio y dormir es la mejor estrategia."]
    },
    {
      id: "4-3", t: "Sueño, apetito, corazón e inmunidad", d: "Relacionar dormir poco con grelina/leptina, presión arterial y resfriados.", min: 35,
      preg: "¿Por qué después de una noche corta todo se te antoja y terminas comiendo papas fritas y pan dulce?",
      obj: ["Explicar cómo el sueño corto altera el apetito.", "Relacionar el sueño con la presión arterial y el corazón.", "Explicar la relación entre sueño y defensas."],
      txt: `## Apetito
Con sueño corto:
- Sube la **grelina** (hormona del hambre) y baja la **leptina** (saciedad).
- Aumenta la actividad de las zonas de recompensa ante comida muy apetitosa.
- Baja el autocontrol de la corteza prefrontal.
- Estás más tiempo despierto (más oportunidades de comer) y más cansado para moverte.
En estudios de laboratorio, las personas con sueño restringido comen cientos de calorías más al día, sobre todo en la noche y en forma de botanas.

## Glucosa
Tras pocas noches de 4–5 horas, las células responden peor a la [[insulina]] (resistencia a la insulina temporal). A largo plazo, el sueño corto se asocia con más riesgo de diabetes tipo 2.

## Corazón
Al dormir la presión baja (lección 3.6). Con sueño corto o interrumpido esa pausa se pierde, el sistema simpático queda más activo y aumenta el riesgo de presión alta. La apnea del sueño (lección 4.5) es una causa importante de hipertensión.

## Defensas
- En un estudio en el que se puso a voluntarios en contacto con un virus del resfriado, quienes dormían menos de 6 horas tuvieron más de 4 veces más probabilidad de resfriarse que quienes dormían más de 7.
- Dormir poco la noche de una vacuna puede reducir la cantidad de anticuerpos.

## La buena noticia
Mejorar el sueño mejora estas señales: dormir más ayuda a controlar el apetito y la presión. Por eso el sueño es uno de los tres pilares de la salud junto con la alimentación y el movimiento.`,
      idea: { t: "Dormir poco aumenta el hambre, empeora el control de la glucosa, sube la presión y debilita las defensas.", ev: "solida" },
      vida: "- Las botanas nocturnas mientras ves series suman el efecto de dormir menos y comer más.\n- Si te enfermas seguido en época de exámenes, revisa cuánto duermes.",
      act: { t: "Antojos y sueño", seg: "verde", pasos: ["Durante una semana, anota cada mañana cuántas horas dormiste.", "Anota también si tuviste antojos fuertes de dulce o comida rápida ese día.", "Al final, compara los días de menos de 7 horas con los de más."], obs: "Muchas personas notan más antojos después de noches cortas." },
      mitos: [["El peso solo depende de lo que comes y del ejercicio.", "El sueño también influye a través de las hormonas del apetito y del metabolismo."]],
      err: ["Intentar comer mejor sin cuidar el sueño.", "Pensar que la presión alta solo depende de la sal."],
      consultar: "Consulta si roncas fuerte, te despiertas ahogándote o tu presión arterial está alta: pueden relacionarse con apnea del sueño.",
      ejer: [["¿Qué pasa con la grelina y la leptina cuando duermes poco?", "La grelina (hambre) sube y la leptina (saciedad) baja."], ["¿Por qué dormir poco puede subir la presión?", "Porque se pierde la bajada nocturna y el sistema simpático queda más activo."]],
      quiz: [
        { t: "om", p: "Con sueño corto, la hormona del hambre (grelina)…", o: ["Sube", "Baja", "Desaparece", "No cambia"], c: 0, e: "Sube y aumenta el hambre." },
        { t: "om", p: "Dormir menos de 6 h se asocia con…", o: ["Más resfriados", "Menos infecciones", "Mejor respuesta a vacunas", "Nada"], c: 0, e: "Las defensas funcionan peor." },
        { t: "vf", p: "Pocas noches de sueño corto pueden empeorar la respuesta a la insulina.", c: true, e: "Aparece una resistencia a la insulina temporal." },
        { t: "om", p: "¿Qué trastorno del sueño es una causa importante de presión alta?", o: ["La apnea del sueño", "Los sueños vívidos", "Hablar dormido", "La siesta corta"], c: 0, e: "Las pausas respiratorias activan el sistema simpático." },
        { t: "om", p: "¿Cuáles son tres pilares de la salud?", o: ["Sueño, alimentación y movimiento", "Café, azúcar y pantallas", "Suplementos, dietas y ayuno", "Solo el ejercicio"], c: 0, e: "Los tres se influyen entre sí." }
      ],
      res: ["Dormir poco aumenta el hambre y los antojos.", "Empeora la respuesta a la insulina.", "Quita la pausa nocturna del corazón y sube la presión.", "Debilita las defensas y la respuesta a vacunas.", "Mejorar el sueño mejora estas señales."]
    },
    {
      id: "4-4", e: true, t: "Pantallas, luz y sueño", d: "Explicar luz, estimulación y notificaciones; qué funciona de verdad.", min: 35,
      preg: "«Solo voy a ver un video antes de dormir»… y de pronto son las 2 de la mañana. ¿Qué pasó?",
      obj: ["Explicar los tres efectos de las pantallas en el sueño.", "Distinguir lo que funciona de lo que ayuda poco.", "Crear reglas personales para las pantallas en la noche."],
      txt: `## Tres formas en que las pantallas quitan sueño
1. **Tiempo desplazado:** el efecto más grande. Cada video «uno más» retrasa la hora de dormir. Las aplicaciones están diseñadas para que sigas (reproducción automática, desplazamiento infinito).
2. **Estimulación:** juegos, mensajes, discusiones o contenido emocionante activan el cerebro y suben la alerta justo cuando debería bajar.
3. **Luz:** la luz de las pantallas, sobre todo la azul, frena un poco la [[melatonina]] y retrasa el reloj. A distancia normal y con brillo bajo el efecto es menor que el de los dos puntos anteriores, pero existe.

Además, las **notificaciones** de noche interrumpen el sueño ligero de la madrugada.

## Qué funciona de verdad
| Medida | Efecto |
|---|---|
| Dejar las pantallas 30–60 minutos antes de dormir | Grande |
| Celular fuera del cuarto o lejos de la cama | Grande |
| Modo «no molestar» automático en la noche | Medio |
| Quitar la reproducción automática | Medio |
| Modo nocturno / filtro de luz cálida y brillo bajo | Pequeño |
| Lentes que filtran luz azul | Pequeño o dudoso |

## ¿Y si uso el celular como despertador?
Compra un despertador sencillo o deja el celular cargando lejos de la cama: así también tienes que levantarte para apagarlo.

## Alternativas antes de dormir
Leer en papel, música tranquila, estiramientos suaves, una ducha tibia, escribir pendientes para mañana o la respiración lenta (lección 10.6).`,
      idea: { t: "Las pantallas quitan sueño sobre todo porque desplazan la hora de dormir y estimulan el cerebro; la luz influye, pero menos.", ev: "probable" },
      vida: "- El «solo un capítulo más» de la noche es tiempo de sueño que no recuperas.\n- Discutir por mensajes antes de dormir activa el estrés y retrasa el sueño.",
      act: { t: "Reto de 3 noches sin pantalla en la cama", seg: "verde", pasos: ["Elige una hora: 45 minutos antes de dormir dejas el celular cargando fuera del cuarto o lejos de la cama.", "Activa el modo «no molestar» automático.", "Haz una actividad tranquila en su lugar.", "Anota a qué hora te dormiste y cómo despertaste."], obs: "Compara con tus noches habituales en el diario de sueño." },
      herr: "H1",
      mitos: [["El modo nocturno del celular resuelve el problema de las pantallas.", "Ayuda poco; lo más importante es el tiempo y la estimulación."]],
      err: ["Dormir con el celular bajo la almohada.", "Usar el celular para «relajarte» si en realidad te activa."],
      ejer: [["¿Cuál es el efecto más grande de las pantallas en el sueño?", "Que desplazan la hora de dormir (el tiempo)."], ["Menciona dos medidas de efecto grande.", "Dejar las pantallas 30–60 minutos antes de dormir y tener el celular fuera del cuarto."]],
      quiz: [
        { t: "om", p: "¿Cuál es el efecto principal de las pantallas en el sueño?", o: ["Retrasan la hora de dormir", "Dan sueño profundo", "Suben la melatonina", "Bajan la temperatura"], c: 0, e: "El tiempo desplazado es el efecto más grande." },
        { t: "vf", p: "Los filtros de luz azul eliminan por completo el efecto de las pantallas.", c: false, e: "Ayudan poco; la estimulación y el tiempo pesan más." },
        { t: "om", p: "¿Qué medida tiene un efecto grande?", o: ["Celular fuera del cuarto", "Lentes de colores", "Subir el brillo", "Activar la reproducción automática"], c: 0, e: "Alejar el celular evita la tentación y las notificaciones." },
        { t: "om", p: "La luz de las pantallas de noche…", o: ["Frena un poco la melatonina", "Aumenta la melatonina", "No tiene ningún efecto", "Cura el insomnio"], c: 0, e: "La luz, sobre todo azul, frena la melatonina." },
        { t: "om", p: "Una buena alternativa a la pantalla antes de dormir es…", o: ["Leer en papel", "Jugar videojuegos competitivos", "Discutir por mensajes", "Ver noticias alarmantes"], c: 0, e: "Actividades tranquilas ayudan a bajar la alerta." }
      ],
      res: ["Las pantallas desplazan la hora de dormir.", "El contenido estimulante sube la alerta.", "La luz frena un poco la melatonina.", "Lo que más funciona: dejar la pantalla antes y sacar el celular del cuarto.", "El modo nocturno ayuda poco."]
    },
    {
      id: "4-5", e: true, t: "Trastornos frecuentes y cuándo consultar", d: "Reconocer señales de insomnio, apnea, piernas inquietas y somnolencia excesiva.", min: 40,
      preg: "Tu papá ronca tan fuerte que se oye en toda la casa y a veces parece que deja de respirar. ¿Es solo una molestia?",
      obj: ["Reconocer las señales de los trastornos del sueño más frecuentes.", "Saber qué trastornos requieren consulta.", "Conocer los tratamientos con mejor evidencia en términos generales."],
      txt: `Este recuadro es educativo: **solo un profesional puede diagnosticar** un trastorno del sueño.

## Insomnio
Dificultad para dormirse, mantenerse dormido o despertar demasiado temprano, al menos 3 noches por semana durante 3 meses, con cansancio o malestar de día. Es muy frecuente (hasta 1 de cada 10 adultos de forma crónica). El tratamiento de primera línea es la **terapia cognitivo-conductual para el insomnio** (TCC-I), que enseña a reorganizar horarios, la relación con la cama y los pensamientos sobre el sueño. Funciona mejor a largo plazo que las pastillas.

## Apnea obstructiva del sueño
La garganta se cierra una y otra vez durante el sueño: hay **ronquidos fuertes, pausas en la respiración, despertares ahogado**, dolor de cabeza al despertar y mucho sueño de día. Aumenta el riesgo de presión alta, problemas del corazón y accidentes. Es más común con sobrepeso, en hombres y con la edad, pero puede darse en niños (amígdalas grandes). Se diagnostica con un estudio de sueño y tiene tratamientos eficaces.

## Síndrome de piernas inquietas
Necesidad urgente de mover las piernas por sensaciones molestas, que empeora en reposo y de noche y mejora al moverse. A veces se relaciona con falta de hierro.

## Narcolepsia
Ataques de sueño de día que no se pueden resistir, a veces con pérdida brusca de fuerza al reír o emocionarse. Es poco frecuente y se diagnostica con estudios especiales.

## Trastorno del ritmo (fase retrasada)
Dormirse y despertar mucho más tarde de lo socialmente necesario, frecuente en adolescentes. Se trata con luz por la mañana y horarios.

## Bruxismo
Apretar o rechinar los dientes de noche; causa dolor de mandíbula y desgaste dental. Lo revisa el dentista.`,
      idea: { t: "El insomnio crónico y la apnea del sueño son frecuentes y tratables; ronquidos con pausas o insomnio de semanas merecen consulta.", ev: "solida" },
      vida: "- Un compañero que se duerme en todas las clases aunque dice dormir 9 horas podría tener un trastorno del sueño.\n- Un niño que ronca y respira por la boca puede tener amígdalas grandes.",
      act: { t: "Lista de señales", seg: "verde", pasos: ["Lee la lista de señales de esta lección.", "Marca las que te ocurren a ti o a alguien de tu casa.", "Si marcaste ronquidos con pausas, sueño excesivo de día o insomnio de más de 3 semanas, anota pedir una cita.", "Lleva tu diario de sueño a la consulta."], obs: "El diario de sueño es muy útil para el profesional." },
      mitos: [["Roncar es normal y no tiene importancia.", "Roncar fuerte con pausas respiratorias puede ser apnea del sueño, que afecta al corazón y a la presión."], ["Las pastillas para dormir son la mejor solución para el insomnio.", "La terapia cognitivo-conductual para el insomnio es el tratamiento de primera línea; los medicamentos se usan con indicación y por poco tiempo."]],
      err: ["Tomar pastillas para dormir de otra persona.", "Ignorar los ronquidos con pausas.", "Pasar horas despierto en la cama intentando dormir."],
      consultar: "Pide cita si tienes insomnio la mayoría de las noches por más de 3 semanas, ronquidos con pausas o despertares ahogado, sueño excesivo de día, ataques de sueño, piernas inquietas que no te dejan dormir, o si actúas tus sueños.",
      ejer: [["¿Cuál es el tratamiento de primera línea del insomnio crónico?", "La terapia cognitivo-conductual para el insomnio (TCC-I)."], ["Menciona tres señales de apnea del sueño.", "Ronquidos fuertes, pausas respiratorias, despertarse ahogado, sueño excesivo de día, dolor de cabeza al despertar."]],
      quiz: [
        { t: "om", p: "Ronquidos fuertes con pausas en la respiración pueden indicar…", o: ["Apnea del sueño", "Buen descanso", "Exceso de vitamina C", "Sueño REM normal"], c: 0, e: "Es motivo para consultar." },
        { t: "om", p: "¿Qué tratamiento del insomnio crónico funciona mejor a largo plazo?", o: ["Terapia cognitivo-conductual para el insomnio", "Más café", "Pastillas de otra persona", "Ver televisión en la cama"], c: 0, e: "La TCC-I es el tratamiento de primera línea." },
        { t: "om", p: "Necesidad urgente de mover las piernas de noche que mejora al moverte es…", o: ["Síndrome de piernas inquietas", "Apnea", "Narcolepsia", "Bruxismo"], c: 0, e: "A veces se relaciona con falta de hierro." },
        { t: "vf", p: "Solo un profesional puede diagnosticar un trastorno del sueño.", c: true, e: "Este curso solo ayuda a reconocer señales." },
        { t: "mito", p: "«Roncar nunca tiene importancia.»", c: false, e: "Con pausas respiratorias puede ser apnea del sueño." }
      ],
      res: ["El insomnio crónico es frecuente y se trata con TCC-I.", "La apnea causa ronquidos con pausas y sueño de día.", "Las piernas inquietas empeoran en reposo y de noche.", "La narcolepsia causa ataques de sueño.", "Ante señales que duran semanas, consulta."]
    },
    {
      id: "4-6", e: true, t: "Higiene del sueño: ambiente y rutina", d: "Aplicar horario regular, oscuridad, temperatura y un ritual de 30 minutos.", min: 40,
      preg: "Si pudieras cambiar solo una cosa para dormir mejor desde esta noche, ¿cuál sería?",
      obj: ["Aplicar las reglas principales de la higiene del sueño.", "Revisar el dormitorio con una lista.", "Diseñar un ritual de 30 minutos antes de dormir."],
      txt: `La **higiene del sueño** es el conjunto de hábitos y condiciones que facilitan dormir bien. Sola no cura un insomnio crónico, pero es la base.

## Las 10 reglas
1. **Mismo horario** para acostarte y levantarte todos los días (±1 hora el fin de semana). Es la regla más poderosa.
2. **Luz natural por la mañana** y luz tenue de noche.
3. **Cafeína solo por la mañana** (antes de las 14:00 para la mayoría).
4. **Sin alcohol** para dormir: fragmenta el sueño.
5. **Ejercicio** regular, de preferencia no intenso en las 2 horas antes de dormir.
6. **Cena ligera** 2–3 horas antes de acostarte.
7. **Dormitorio oscuro, silencioso y fresco** (alrededor de 18–20 °C).
8. **La cama es para dormir**, no para trabajar, estudiar o ver series.
9. **Ritual de 30 minutos** sin pantallas.
10. **Si no te duermes en unos 20 minutos, levántate** y haz algo tranquilo con luz tenue hasta tener sueño. Así la cama no se asocia con estar despierto.

## Lista de revisión del dormitorio
| Aspecto | ¿Está bien? |
|---|---|
| ¿Se puede oscurecer por completo? (cortinas o antifaz) | |
| ¿Hay ruido? (tapones u otro sonido constante suave) | |
| ¿Está fresco y ventilado? | |
| ¿El colchón y la almohada son cómodos? | |
| ¿El celular está lejos de la cama? | |
| ¿Hay un reloj visible que te haga mirar la hora? | |

## Ejemplo de ritual
22:15 bajar luces · 22:20 ducha tibia (al salir, la temperatura del cuerpo baja y eso favorece el sueño) · 22:30 preparar la mochila y escribir pendientes · 22:40 leer en papel o estirarse · 22:45 respiración lenta · 22:50 a la cama.`,
      idea: { t: "El horario regular es la regla más poderosa; junto con luz por la mañana, cuarto oscuro y fresco y un ritual sin pantallas, facilita el sueño.", ev: "solida" },
      vida: "- En una casa con ruido, un ventilador o sonido suave constante tapa los ruidos que despiertan.\n- Dar vueltas en la cama preocupado empeora el insomnio: levántate y escribe tus preocupaciones.",
      act: { t: "Revisa tu dormitorio y diseña tu ritual", seg: "verde", pasos: ["Revisa tu cuarto con la lista de esta lección y anota qué puedes mejorar hoy.", "Elige una hora fija para acostarte y otra para levantarte.", "Escribe tu ritual de 30 minutos con horarios.", "Pruébalo 7 noches y regístralo en el [diario de sueño](#/herramienta/H1)."], obs: "Los cambios suelen notarse después de una o dos semanas de constancia." },
      herr: "H1",
      mitos: [["Un vaso de alcohol ayuda a dormir mejor.", "Ayuda a dormirse, pero reduce el REM y causa despertares en la segunda mitad de la noche."]],
      err: ["Quedarse en la cama dando vueltas por horas.", "Cambiar de horario cada día.", "Hacer tarea en la cama."],
      consultar: "Si aplicas estas reglas durante 3–4 semanas y sigues durmiendo mal, consulta: puede haber un trastorno del sueño o un problema de ánimo o ansiedad.",
      ejer: [["¿Cuál es la regla más poderosa de la higiene del sueño?", "Mantener el mismo horario para acostarse y levantarse todos los días."], ["¿Qué hacer si no te duermes en unos 20 minutos?", "Levantarte, hacer algo tranquilo con luz tenue y volver a la cama cuando tengas sueño."]],
      quiz: [
        { t: "om", p: "¿Cuál es la regla más poderosa para dormir bien?", o: ["Mantener un horario regular", "Dormir con la televisión", "Tomar café de noche", "Hacer ejercicio intenso antes de acostarte"], c: 0, e: "El horario regular sincroniza el reloj." },
        { t: "om", p: "¿Qué temperatura del dormitorio favorece el sueño?", o: ["Fresca, alrededor de 18–20 °C", "Muy caliente, 28 °C", "Helada, 5 °C", "Da igual"], c: 0, e: "El cuerpo baja su temperatura para dormir." },
        { t: "vf", p: "Si no te duermes en unos 20 minutos, conviene levantarte un rato.", c: true, e: "Evita que la cama se asocie con estar despierto." },
        { t: "om", p: "La cama debería usarse principalmente para…", o: ["Dormir", "Hacer tarea", "Ver series", "Comer"], c: 0, e: "Así el cerebro asocia cama con sueño." },
        { t: "mito", p: "«El alcohol mejora la calidad del sueño.»", c: false, e: "Ayuda a dormirse pero empeora la calidad." }
      ],
      res: ["El horario regular es la regla más poderosa.", "Luz por la mañana y oscuridad de noche.", "Cafeína temprano y sin alcohol para dormir.", "Dormitorio oscuro, silencioso y fresco.", "Ritual de 30 minutos y levantarse si no llega el sueño."]
    },
    {
      id: "4-7", t: "Siestas, turnos, viajes y desvelos", d: "Usar siestas cortas y estrategias para turnos nocturnos y jet lag.", min: 35,
      preg: "¿Es buena idea dormir una siesta de 2 horas después de la escuela o del trabajo?",
      obj: ["Planear una siesta útil.", "Aplicar estrategias para turnos nocturnos.", "Reducir el jet lag al viajar."],
      txt: `## La siesta útil
- **Duración:** 10–20 minutos («siesta energética»). Recupera alerta sin entrar en sueño profundo.
- **Hora:** primera mitad de la tarde (13:00–15:00), cuando el reloj tiene su bajada natural.
- **Evita:** siestas de más de 30–40 minutos o después de las 16:00: te despiertas con inercia y te quitan sueño de noche.
- **Truco del «café-siesta»:** tomar un café justo antes de una siesta de 20 minutos; la cafeína empieza a actuar al despertar. Solo por la mañana o mediodía, y no para adolescentes con bebidas energéticas.
- Si tienes insomnio, mejor **sin siestas**.

## Trabajo por turnos nocturnos
Afecta a enfermeras, policías, conductores, personal de fábricas y muchos más. Recomendaciones generales:
1. Siesta antes del turno nocturno.
2. Luz brillante durante el turno; lentes oscuros al volver a casa en la mañana.
3. Dormir en un cuarto muy oscuro (cortinas opacas), silencioso, con el celular en silencio.
4. Mantener el horario lo más estable posible y pedir a la familia que respete las horas de sueño.
5. No manejar con sueño después del turno.

## Jet lag
El reloj se ajusta cerca de **una hora por día**. Al viajar:
- **Hacia el este** (se adelanta el reloj): busca luz por la mañana del destino; es más difícil.
- **Hacia el oeste:** busca luz por la tarde.
- Adáptate desde el primer día a los horarios de comida y sueño del destino.
- Evita alcohol en el vuelo y toma agua.

## Una noche de desvelo inevitable
Si un día no hay más remedio (una emergencia, un viaje): siesta corta antes, sin manejar, y al día siguiente vuelve a tu horario normal en lugar de dormir todo el día.`,
      idea: { t: "Una siesta de 10–20 minutos a primera hora de la tarde recupera alerta; para turnos y viajes, la luz y los horarios son las mejores herramientas.", ev: "solida" },
      vida: "- Después de la escuela, 20 minutos de siesta rinden más que 2 horas que te dejan sin sueño de noche.\n- Si tu mamá o papá trabaja de noche, en casa pueden ayudar con silencio y cortinas oscuras.",
      act: { t: "Prueba la siesta de 20 minutos", seg: "verde", pasos: ["Un día de tarde con sueño, pon una alarma de 20 minutos.", "Acuéstate en un lugar tranquilo y oscuro.", "Aunque no te duermas del todo, descansa con los ojos cerrados.", "Anota tu alerta antes y 30 minutos después (1–5)."], obs: "Incluso sin dormir del todo, el descanso corto ayuda." },
      mitos: [["Las siestas siempre son malas.", "Las siestas cortas a primera hora de la tarde son útiles para muchas personas; las largas y tardías sí pueden quitar sueño nocturno."]],
      err: ["Siestas de 2 horas a las 18:00.", "Manejar después de un turno nocturno con mucho sueño."],
      consultar: "Si trabajas de noche y tienes insomnio o sueño excesivo que no mejoran, existe un «trastorno por trabajo en turnos» que se puede tratar: consulta.",
      ejer: [["¿Cuánto debe durar una siesta energética?", "Entre 10 y 20 minutos."], ["¿Cuántos días tarda en ajustarse el reloj tras un vuelo con 6 horas de diferencia?", "Alrededor de 6 días (cerca de una hora por día)."]],
      quiz: [
        { t: "om", p: "¿Cuál es la mejor duración para una siesta energética?", o: ["10–20 minutos", "2 horas", "5 horas", "1 minuto"], c: 0, e: "Recupera alerta sin causar inercia del sueño." },
        { t: "om", p: "¿Cuál es la mejor hora para una siesta?", o: ["Primera mitad de la tarde", "A las 20:00", "Justo antes de acostarse", "A medianoche"], c: 0, e: "Coincide con la bajada natural del reloj." },
        { t: "vf", p: "El reloj biológico se ajusta cerca de una hora por día tras un viaje.", c: true, e: "Por eso el jet lag dura varios días." },
        { t: "om", p: "Al volver de un turno nocturno conviene…", o: ["Usar lentes oscuros y dormir en un cuarto muy oscuro", "Tomar el sol una hora", "Tomar café al llegar", "Hacer ejercicio intenso"], c: 0, e: "Evitar luz en la mañana ayuda a dormir de día." },
        { t: "om", p: "Si tienes insomnio, las siestas…", o: ["Conviene evitarlas", "Deben ser de 3 horas", "Son obligatorias", "Curan el insomnio"], c: 0, e: "Reducen la presión de sueño nocturna." }
      ],
      res: ["Siesta ideal: 10–20 minutos a primera hora de la tarde.", "Las siestas largas y tardías quitan sueño nocturno.", "En turnos nocturnos: luz durante el turno y oscuridad para dormir.", "El jet lag se ajusta cerca de una hora por día.", "Tras un desvelo, vuelve pronto a tu horario."]
    },
    {
      id: "4-8", e: true, t: "Taller: diario de sueño de 7 días", d: "Registrar, analizar y crear un plan de sueño personal.", min: 40,
      preg: "Si fueras detective de tu propio sueño, ¿qué pistas buscarías?",
      obj: ["Registrar tu sueño durante 7 días.", "Analizar patrones entre hábitos y calidad del sueño.", "Diseñar un plan personal de sueño con metas concretas."],
      txt: `Un **diario de sueño** es la herramienta que usan los especialistas para entender cómo duerme alguien. Tú puedes hacer el tuyo con la herramienta [Diario de sueño](#/herramienta/H1).

## Qué registrar cada mañana
- Hora de acostarte y de levantarte.
- Cuánto tardaste en dormirte (aproximado) y si despertaste en la noche.
- Calidad del sueño (1–5) y energía del día anterior.
- Pistas: cafeína después de las 14:00, pantallas en la cama, ejercicio, cena tarde, estrés, siesta.

## Cómo analizarlo
1. **Promedio de horas:** ¿llegas a lo recomendado para tu edad?
2. **Regularidad:** ¿cuánto varía tu hora de acostarte? Más de 1,5 horas es irregular.
3. **Jet lag social:** compara entre semana y fin de semana.
4. **Pistas:** compara la calidad las noches con y sin cafeína tarde o pantallas.

## Tu plan de sueño (formato SMART)
Las metas deben ser **específicas, medibles, alcanzables, relevantes y con tiempo**:
- ❌ «Voy a dormir mejor.»
- ✅ «Durante 2 semanas me acostaré a las 22:45 de domingo a jueves y dejaré el celular fuera del cuarto a las 22:15.»

Elige **una o dos** metas, no diez. Cuando se vuelvan automáticas, agrega otra (lo verás en el M11).

## Ejemplo de análisis
Ana registró: promedio 6,8 h; hora de acostarse entre 23:30 y 2:00; las 3 noches con pantalla en la cama tuvo calidad 2, las otras 4 tuvo calidad 4. Su plan: celular fuera del cuarto y hora fija de 23:00.`,
      idea: { t: "Registrar tu sueño una semana revela patrones; un plan con una o dos metas concretas funciona mejor que muchos propósitos vagos.", ev: "probable" },
      vida: "- El diario puede mostrar que el café de la tarde o los mensajes de la noche son tus «ladrones» de sueño.\n- Llevar el diario a una consulta ayuda mucho al profesional.",
      act: { t: "Tu diario y tu plan", seg: "verde", pasos: ["Llena el [Diario de sueño](#/herramienta/H1) durante 7 mañanas seguidas.", "Lee el análisis automático: promedio, regularidad y cafeína.", "Escribe dos metas SMART para las próximas 2 semanas.", "Pásalas a tu plan de 30 días cuando llegues al M11."], obs: "Sé honesto: el diario sirve para ti, nadie más lo ve." },
      herr: "H1",
      err: ["Ponerse 10 metas a la vez.", "Dejar el diario después de 2 días: el patrón se ve con al menos 7."],
      consultar: "Si tu diario muestra insomnio casi todas las noches durante semanas o sueño excesivo pese a dormir suficiente, llévalo a una consulta.",
      ejer: [["Convierte en meta SMART: «quiero dormir más».", "Por ejemplo: «Durante 14 días me acostaré a las 22:30 de domingo a jueves para dormir al menos 8 horas»."], ["¿Qué diferencia de horario indica irregularidad?", "Más de 1,5 horas entre la hora de acostarse más temprana y la más tardía."]],
      quiz: [
        { t: "om", p: "¿Cuántos días conviene registrar como mínimo para ver patrones?", o: ["7", "1", "2", "365"], c: 0, e: "Con una semana ya se ven patrones." },
        { t: "om", p: "¿Cuál es una meta SMART?", o: ["Acostarme a las 22:45 de domingo a jueves durante 2 semanas", "Dormir mejor", "Ser más sano", "Dejar todo lo malo"], c: 0, e: "Es específica, medible y con tiempo." },
        { t: "vf", p: "Conviene empezar con una o dos metas en lugar de diez.", c: true, e: "Pocas metas son más fáciles de cumplir." },
        { t: "om", p: "Si la hora de acostarte varía más de 1,5 h, tu horario es…", o: ["Irregular", "Perfecto", "Obligatorio", "Indiferente"], c: 0, e: "La irregularidad desajusta el reloj." },
        { t: "om", p: "¿Qué pista conviene anotar en el diario?", o: ["Cafeína después de las 14:00", "El color de tus calcetines", "El clima de otro país", "Nada"], c: 0, e: "La cafeína tarde es un ladrón frecuente de sueño." }
      ],
      res: ["El diario de sueño es una herramienta profesional.", "Registra horarios, calidad y pistas cada mañana.", "Analiza promedio, regularidad y relación con hábitos.", "Usa metas SMART, una o dos a la vez.", "Llévalo a consulta si hay problemas persistentes."]
    }
  ]
});
