// M3. Por qué y cómo dormimos
registrarModulo({
  id: "m3", n: 3, nivel: 2, titulo: "Por qué y cómo dormimos", quizMin: 25, quizN: 15,
  objetivo: "Explicar las funciones del sueño, el ritmo circadiano, la presión de sueño y las fases del sueño.",
  vida: ["Despertar en medio de un ciclo y sentirse peor que si hubieras dormido menos.", "Por qué el lunes cuesta tanto después de desvelarte el fin de semana («jet lag social»).", "Por qué los adolescentes no tienen sueño a las 9 de la noche."],
  actividades: ["Explorar el [Hipnograma de una noche](#/simulacion/S3) cambiando la hora de dormir.", "Mover los horarios en [Reloj circadiano y presión de sueño](#/simulacion/S4).", "Calcular tus horarios con la calculadora [Hora para dormir por ciclos](#/calculadora/C1)."],
  sims: ["S3", "S4"], calcs: ["C1"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena las fases de un ciclo típico al principio de la noche.", o: ["Vigilia", "N1 (adormecimiento)", "N2 (sueño ligero)", "N3 (sueño profundo)", "REM"], e: "Al empezar la noche se baja de N1 a N3 y luego aparece un periodo corto de REM.", lec: "3-4" },
    { t: "rel", p: "Relaciona cada sustancia con su papel en el sueño.", pares: [["Adenosina", "Presión de sueño"], ["Melatonina", "Señal de oscuridad"], ["Cortisol", "Ayuda a despertar"]], e: "La adenosina se acumula despierto, la melatonina sube de noche y el cortisol sube al amanecer.", lec: "3-3" },
    { t: "om", p: "Te duermes a la 1:00 y despiertas a las 7:00 entre semana, pero el fin de semana duermes de 3:00 a 12:00. ¿Qué te pasa el lunes?", o: ["Jet lag social: tu reloj se desfasó", "Nada: compensaste el sueño", "Exceso de melatonina por la mañana", "Falta de vitamina D"], c: 0, e: "Cambiar mucho el horario el fin de semana desplaza el reloj biológico, como un viaje a otra zona horaria.", lec: "3-8" }
  ],
  lecciones: [
    {
      id: "3-1", e: true, t: "¿Por qué dormimos?", d: "Resumir las funciones del sueño: restauración, memoria, limpieza cerebral, hormonas.", min: 35,
      preg: "Pasamos cerca de un tercio de la vida dormidos: unos 25 años. ¿Para qué tanto tiempo «sin hacer nada»?",
      obj: ["Enumerar las principales funciones del sueño.", "Explicar por qué el sueño es activo y no un apagado.", "Reconocer que todos los animales estudiados duermen o descansan."],
      txt: `Todos los animales estudiados duermen o tienen periodos parecidos al sueño, incluso las moscas y los peces. Si la evolución lo conservó pese a lo peligroso que es estar inconsciente, debe ser muy importante.

## Las funciones del sueño (lo que se sabe)
| Función | Qué pasa | Evidencia |
|---|---|---|
| Memoria y aprendizaje | El cerebro repasa y guarda lo aprendido del día | 🟢 sólida |
| Atención y ánimo | Restablece la capacidad de concentrarse y regular emociones | 🟢 sólida |
| Restauración del cuerpo | Se libera hormona del crecimiento, se reparan tejidos | 🟢 sólida |
| Hormonas y metabolismo | Regula el hambre (grelina y leptina) y la sensibilidad a la insulina | 🟢 sólida |
| Defensas | Mejora la respuesta inmunitaria y a las vacunas | 🟢 sólida |
| Limpieza del cerebro | El sistema glinfático retira desechos con más eficacia | 🟡 probable |

## El sueño es activo
Al dormir el cerebro no se apaga: cambia de modo. En algunas fases trabaja casi tanto como despierto. Ordena recuerdos, debilita conexiones inútiles y fortalece las importantes, como quien limpia y organiza un archivero.

## Dormir no es opcional
Nadie puede dejar de dormir a voluntad por mucho tiempo: la presión de sueño termina venciendo. Después de una noche en vela aparecen **microsueños**, episodios de segundos en que el cerebro se «apaga» aunque tengas los ojos abiertos. Son peligrosos al manejar.

## La regla de oro
La mayoría de los adolescentes necesitan **8 a 10 horas** y los adultos **7 a 9 horas** (lección 3.8). No se trata solo de cantidad: también importan la regularidad y la calidad.`,
      idea: { t: "El sueño es un estado activo y necesario que consolida la memoria, regula emociones y hormonas, repara el cuerpo y fortalece las defensas.", ev: "solida" },
      vida: "- Estudiar y luego dormir bien fija mejor lo aprendido que quedarse despierto repasando toda la noche.\n- Tras una mala noche, cualquier comentario te molesta más: la regulación emocional depende del sueño.",
      act: { t: "Tu línea base de sueño", seg: "verde", pasos: ["Anota a qué hora te acostaste y te levantaste las últimas 3 noches.", "Calcula cuántas horas dormiste cada noche.", "Califica del 1 al 5 cómo te sentiste al día siguiente.", "Guarda estos datos para el diario de sueño de la lección 4.8."], obs: "¿Coinciden tus peores días con las noches más cortas?" },
      mitos: [["El cuerpo se acostumbra a dormir 5 horas.", "Las personas que duermen poco se sienten «acostumbradas», pero las pruebas de atención y memoria siguen mostrando un rendimiento más bajo."]],
      err: ["Ver el sueño como tiempo perdido.", "Sacrificar sueño para estudiar más antes de un examen."],
      ejer: [["Nombra cuatro funciones del sueño.", "Memoria, regulación emocional, reparación del cuerpo, regulación hormonal, defensas, limpieza del cerebro."], ["¿Qué es un microsueño?", "Un episodio de pocos segundos en que el cerebro se duerme aunque la persona parezca despierta."]],
      quiz: [
        { t: "om", p: "¿Qué hormona se libera sobre todo durante el sueño profundo?", o: ["La hormona del crecimiento", "La adrenalina", "La insulina", "La grelina"], c: 0, e: "La hormona del crecimiento ayuda a reparar tejidos." },
        { t: "vf", p: "Durante el sueño el cerebro está inactivo.", c: false, e: "Está muy activo: ordena recuerdos y cambia de modo." },
        { t: "mito", p: "«El cuerpo se acostumbra a dormir 5 horas sin consecuencias.»", c: false, e: "El rendimiento sigue afectado aunque la persona no lo note." },
        { t: "om", p: "¿Qué pasa con lo aprendido si duermes bien después de estudiar?", o: ["Se consolida mejor en la memoria", "Se borra", "No cambia", "Se olvida más rápido"], c: 0, e: "El sueño consolida la memoria." },
        { t: "om", p: "¿Qué son los microsueños?", o: ["Episodios de segundos en que el cerebro se duerme", "Sueños muy cortos", "Siestas de 20 minutos", "Un tipo de pesadilla"], c: 0, e: "Son peligrosos, sobre todo al manejar." }
      ],
      res: ["Todos los animales estudiados duermen.", "El sueño consolida memoria y regula emociones.", "Repara tejidos, regula hormonas y fortalece defensas.", "El cerebro está activo mientras duermes.", "Los adolescentes necesitan 8–10 h y los adultos 7–9 h."]
    },
    {
      id: "3-2", e: true, t: "El reloj biológico: ritmo circadiano", d: "Explicar el núcleo supraquiasmático y el papel de la luz.", min: 40,
      preg: "Si vivieras en una cueva sin relojes ni ventanas, ¿seguirías durmiendo de noche?",
      obj: ["Definir ritmo circadiano.", "Explicar el papel del núcleo supraquiasmático y de la luz.", "Describir cómo cambian la temperatura, las hormonas y la alerta en 24 horas."],
      txt: `Un [[ritmo circadiano]] es un ciclo de unas 24 horas (del latín *circa diem*, «alrededor de un día»). En experimentos de aislamiento, las personas siguen durmiendo y despertando en ciclos de algo más de 24 horas: el reloj es interno.

## El reloj maestro
En el hipotálamo, justo encima del cruce de los nervios ópticos, está el **núcleo supraquiasmático**: unas 20 000 neuronas que funcionan como reloj maestro. Casi todas las células tienen su propio reloj, y el maestro los sincroniza.

## La luz es el ajuste principal
El reloj interno no mide exactamente 24 h, así que cada día se ajusta con señales externas. La más potente es la **luz**, que entra por los ojos (unas células especiales de la retina detectan sobre todo la luz azul). Otras señales: los horarios de comida, el ejercicio, la temperatura y la vida social.
- **Luz por la mañana:** adelanta el reloj (te dará sueño más temprano en la noche).
- **Luz brillante de noche:** lo retrasa y frena la [[melatonina]].

## Lo que cambia en 24 horas
| Momento | Qué pasa |
|---|---|
| Al despertar | Pico de cortisol; temperatura empieza a subir |
| Media mañana | Alta alerta |
| Primera hora de la tarde | Ligera bajada de alerta («modorra») |
| Tarde-noche | Temperatura máxima, buena coordinación |
| Noche | Sube la melatonina, baja la temperatura |
| Madrugada (3–5 h) | Temperatura mínima y alerta más baja |

## Cuando el reloj se desajusta
- **Jet lag:** viajar a otra zona horaria; el reloj tarda cerca de un día por cada hora de diferencia en ajustarse.
- **Trabajo por turnos nocturnos:** el reloj nunca se ajusta del todo.
- **Jet lag social:** acostarse y levantarse mucho más tarde el fin de semana.`,
      idea: { t: "Un reloj en el hipotálamo marca ciclos de unas 24 h; la luz de la mañana lo ajusta y la luz brillante de noche lo retrasa.", ev: "solida" },
      vida: "- Salir 10–20 minutos a la luz del día al despertar ayuda a tener sueño a una hora razonable.\n- La «modorra» de las 3 de la tarde es en parte normal: es una bajada del reloj, no solo la comida.",
      act: { t: "Experimento de luz matutina", seg: "verde", pasos: ["Durante 5 días, sal a la luz natural (o junto a una ventana grande) 15 minutos en la primera hora después de despertar.", "Anota cada noche a qué hora empiezas a sentir sueño.", "Compara con los días anteriores."], obs: "Muchas personas notan sueño un poco más temprano y despiertan mejor." },
      sim: "S4",
      mitos: [["El reloj biológico solo depende de tu fuerza de voluntad.", "Es un sistema biológico real que responde sobre todo a la luz."]],
      err: ["Pasar la mañana a oscuras y la noche con luz intensa.", "Cambiar el horario de sueño 3–4 horas el fin de semana."],
      ejer: [["¿Dónde está el reloj maestro?", "En el núcleo supraquiasmático del hipotálamo."], ["¿Por qué la luz brillante de noche quita el sueño?", "Porque frena la melatonina y retrasa el reloj biológico."]],
      quiz: [
        { t: "om", p: "¿Cuál es la señal más potente para ajustar el reloj biológico?", o: ["La luz", "El ruido", "El olor", "La sal"], c: 0, e: "La luz que entra por los ojos ajusta el reloj maestro." },
        { t: "om", p: "¿A qué hora suele estar más baja la temperatura del cuerpo?", o: ["De madrugada (3–5 h)", "A mediodía", "A las 18 h", "Al acostarse"], c: 0, e: "La temperatura mínima ocurre de madrugada." },
        { t: "vf", p: "La luz por la mañana ayuda a tener sueño más temprano en la noche.", c: true, e: "Adelanta el reloj biológico." },
        { t: "om", p: "¿Qué significa «circadiano»?", o: ["Alrededor de un día", "Una vez al año", "Cada hora", "Solo de noche"], c: 0, e: "Viene del latín *circa diem*." },
        { t: "om", p: "Dormir mucho más tarde el fin de semana provoca…", o: ["Jet lag social", "Más energía el lunes", "Menos melatonina siempre", "Fiebre"], c: 0, e: "Desfasa el reloj como un viaje en avión." }
      ],
      res: ["El ritmo circadiano dura unas 24 horas.", "El reloj maestro está en el hipotálamo.", "La luz es el ajuste principal del reloj.", "Temperatura, hormonas y alerta cambian a lo largo del día.", "Jet lag, turnos y jet lag social desajustan el reloj."]
    },
    {
      id: "3-3", e: true, t: "Adenosina y melatonina: los dos interruptores", d: "Explicar el modelo de dos procesos (presión de sueño + reloj).", min: 40,
      preg: "¿Por qué a veces, después de estar despierto toda la noche, a las 7 de la mañana te sientes menos cansado que a las 4?",
      obj: ["Explicar qué es la presión de sueño y el papel de la adenosina.", "Explicar el papel de la melatonina.", "Usar el modelo de dos procesos para explicar cuándo sentimos sueño."],
      txt: `## Proceso S: la presión de sueño
Mientras estás despierto, tus neuronas gastan [[ATP]] y como residuo se acumula **[[adenosina]]**. La adenosina se une a receptores que frenan la actividad cerebral y aumentan las ganas de dormir. Cuantas más horas despierto, más presión. Al dormir, la adenosina se elimina y la presión baja. Por eso una noche corta deja «presión residual» al día siguiente.

La [[cafeína]] bloquea los receptores de adenosina: no elimina la presión, solo la tapa (M8).

## Proceso C: el reloj
El reloj circadiano envía una señal de **alerta** que sube durante el día y es máxima al final de la tarde, justo cuando la presión de sueño ya es alta. Así puedes mantenerte despierto todo el día. De noche la señal de alerta cae.

## La melatonina: aviso de oscuridad
Cuando oscurece, la glándula pineal libera [[melatonina]]. No es un «somnífero»: es una señal que dice «es de noche» al resto del cuerpo. Sube unas 2 horas antes de tu hora habitual de dormir y baja al amanecer. La luz brillante, sobre todo la azul, la frena.

## El modelo de dos procesos
Sientes más sueño cuando la **presión es alta y la alerta del reloj es baja** (en la noche). Tras una noche en vela, a las 4 de la mañana coinciden presión altísima y reloj en su punto más bajo; a las 7 el reloj empieza a dar alerta otra vez y te sientes un poco mejor, aunque la presión siga ahí.

## Sobre los suplementos de melatonina
La melatonina se vende sin receta en algunos países, pero su uso habitual, especialmente en niños y adolescentes, debe consultarse con un profesional. Para la mayoría de las personas funciona mejor ajustar la luz y los horarios.`,
      idea: { t: "Sientes sueño cuando la presión de adenosina es alta y la señal de alerta del reloj baja; la melatonina avisa que es de noche.", ev: "solida" },
      vida: "- Una siesta larga en la tarde «gasta» presión de sueño y luego no tienes sueño de noche.\n- Si te mantienes despierto para estudiar y pasa la «ventana» de sueño, te puede costar dormirte después.",
      act: { t: "Juega con los dos procesos", seg: "verde", pasos: ["Abre [Reloj circadiano y presión de sueño](#/simulacion/S4).", "Pon despertar a las 7 y acostarte a las 23: observa las dos curvas.", "Cambia a acostarte a las 3 (27): ¿qué pasa con la presión al día siguiente?", "Activa el café a las 16:00 y observa la línea punteada."], obs: "La cafeína solo esconde la presión; cuando se va, la presión sigue ahí." },
      sim: "S4",
      mitos: [["La melatonina es una pastilla para dormir sin riesgos.", "Es una hormona: puede alterar el reloj si se toma a deshoras y su uso habitual debe consultarse."]],
      err: ["Tomar café al final de la tarde para «aguantar» y luego querer dormir temprano.", "Hacer siestas de más de 30 minutos tarde en el día."],
      consultar: "Consulta antes de usar melatonina u otros productos para dormir, sobre todo en menores de edad, embarazo o si tomas medicamentos.",
      ejer: [["¿Qué sustancia se acumula mientras estás despierto y produce presión de sueño?", "La adenosina."], ["¿Por qué la melatonina no es exactamente un somnífero?", "Porque es una señal de que es de noche; no apaga el cerebro."]],
      quiz: [
        { t: "om", p: "¿Qué sustancia se acumula durante la vigilia y causa presión de sueño?", o: ["Adenosina", "Melatonina", "Hemoglobina", "Glucagón"], c: 0, e: "La adenosina es un residuo del gasto de energía de las neuronas." },
        { t: "om", p: "¿Qué glándula produce la melatonina?", o: ["La pineal", "La tiroides", "El páncreas", "Las suprarrenales"], c: 0, e: "La glándula pineal la libera en la oscuridad." },
        { t: "vf", p: "La cafeína elimina la adenosina del cerebro.", c: false, e: "Solo bloquea sus receptores; la adenosina sigue ahí." },
        { t: "om", p: "Según el modelo de dos procesos, sientes más sueño cuando…", o: ["La presión es alta y la alerta del reloj es baja", "La presión es baja y la alerta alta", "Comes mucho azúcar", "Hace calor"], c: 0, e: "Ese es el momento ideal para dormir." },
        { t: "om", p: "¿Qué frena la producción de melatonina?", o: ["La luz brillante", "La oscuridad", "El silencio", "El frío"], c: 0, e: "La luz, sobre todo la azul, la frena." }
      ],
      res: ["La adenosina se acumula despierto y crea presión de sueño.", "El reloj circadiano da alerta de día y la quita de noche.", "La melatonina avisa que es de noche.", "El sueño llega cuando la presión es alta y la alerta baja.", "La cafeína tapa la presión pero no la elimina."]
    },
    {
      id: "3-4", e: true, t: "Las fases del sueño: N1, N2, N3 y REM", d: "Describir qué pasa en cerebro, músculos y respiración en cada fase.", min: 40,
      preg: "Si alguien te despierta y te sientes muy confundido, ¿en qué fase del sueño estabas?",
      obj: ["Nombrar las cuatro fases del sueño.", "Describir qué pasa en el cerebro y el cuerpo en cada fase.", "Distinguir el sueño profundo del sueño REM."],
      txt: `Los científicos estudian el sueño con la **polisomnografía**: miden las ondas del cerebro, los movimientos de los ojos, la tensión de los músculos, la respiración y el corazón. Así se distinguen dos grandes tipos de sueño: **no REM** (fases N1, N2 y N3) y **REM**.

## Las fases
| Fase | % de la noche (adulto) | Qué pasa |
|---|---|---|
| N1 · adormecimiento | ≈ 5 % | Transición; a veces sientes que caes y das un «brinco» |
| N2 · sueño ligero | ≈ 45–50 % | Baja la temperatura y el pulso; aparecen ráfagas de ondas llamadas husos, ligadas a la memoria |
| N3 · sueño profundo | ≈ 15–25 % | Ondas lentas y grandes; cuesta mucho despertar; hormona del crecimiento; reparación |
| REM | ≈ 20–25 % | Ojos que se mueven rápido, cerebro muy activo, sueños vívidos, músculos casi paralizados |

## Sueño profundo (N3)
Es el más reparador para el cuerpo. Si te despiertan aquí sientes **inercia del sueño**: confusión y torpeza que duran varios minutos. Es más abundante en niños y adolescentes y disminuye con la edad. El alcohol y la cafeína lo reducen.

## Sueño REM
REM viene de *rapid eye movement* (movimiento rápido de los ojos). El cerebro está casi tan activo como despierto y los sueños son más narrativos y emocionales. Los músculos del cuerpo se «desconectan» para que no actúes tus sueños. Se relaciona con el procesamiento de emociones y de algunos tipos de memoria y creatividad.

## La parálisis del sueño
A veces despiertas mientras la desconexión muscular de REM sigue activa: no puedes moverte unos segundos y puedes ver o sentir cosas extrañas. Asusta, pero no es peligrosa; es más frecuente con falta de sueño y horarios irregulares.`,
      idea: { t: "El sueño alterna fases no REM (N1, N2, N3) y REM; el profundo repara el cuerpo y el REM procesa emociones con el cerebro muy activo.", ev: "solida" },
      vida: "- Si suena la alarma durante el sueño profundo te levantas «zombi»; si suena en sueño ligero, mejor.\n- Después de una semana de desvelos, la primera noche larga tiene mucho sueño profundo: el cuerpo lo prioriza.",
      act: { t: "Lee un hipnograma", seg: "verde", pasos: ["Abre el [Hipnograma de una noche](#/simulacion/S3).", "Ubica los bloques de N3 y de REM.", "Anota en qué parte de la noche hay más de cada uno.", "Activa «alcohol» y mira qué pasa con el REM."], obs: "El N3 está al principio y el REM se alarga hacia la mañana; el alcohol reduce el REM temprano y fragmenta el final." },
      sim: "S3",
      mitos: [["Solo soñamos en la fase REM.", "También se sueña en las fases no REM, aunque los sueños suelen ser más cortos y menos vívidos."]],
      err: ["Pensar que el sueño ligero no sirve: la fase N2 es importante para la memoria.", "Tomar alcohol para «dormir mejor»: ayuda a quedarse dormido pero empeora la calidad."],
      consultar: "Consulta si la parálisis del sueño es muy frecuente, si te quedas dormido de golpe durante el día o si alguien nota que actúas tus sueños (golpes, gritos).",
      ejer: [["¿En qué fase es más difícil despertar?", "En la fase N3 (sueño profundo)."], ["¿Por qué los músculos están casi paralizados en REM?", "Para que no actúes físicamente lo que sueñas."]],
      quiz: [
        { t: "om", p: "¿En qué fase hay movimientos rápidos de los ojos?", o: ["REM", "N1", "N2", "N3"], c: 0, e: "REM significa movimiento rápido de los ojos." },
        { t: "om", p: "¿Qué fase ocupa cerca de la mitad de la noche?", o: ["N2", "N1", "N3", "Vigilia"], c: 0, e: "El sueño ligero N2 ocupa alrededor del 45–50 %." },
        { t: "om", p: "La inercia del sueño es más fuerte si despiertas en…", o: ["N3 (sueño profundo)", "N1", "Vigilia", "Al bostezar"], c: 0, e: "Despertar del sueño profundo produce más confusión." },
        { t: "vf", p: "La parálisis del sueño es peligrosa para la vida.", c: false, e: "Asusta pero no es peligrosa; dura segundos." },
        { t: "mito", p: "«Solo soñamos en la fase REM.»", c: false, e: "También hay sueños en las fases no REM." }
      ],
      res: ["El sueño tiene fases N1, N2, N3 y REM.", "N2 es la más abundante y ayuda a la memoria.", "N3 es el sueño profundo y reparador.", "En REM el cerebro está muy activo y los músculos, desconectados.", "El alcohol y la cafeína empeoran la estructura del sueño."]
    },
    {
      id: "3-5", t: "Ciclos de 90 minutos y el hipnograma", d: "Leer un hipnograma de una noche e identificar ciclos.", min: 35,
      preg: "Dormir 7,5 horas a veces se siente mejor que dormir 8. ¿Por qué?",
      obj: ["Explicar qué es un ciclo de sueño.", "Leer un hipnograma.", "Usar los ciclos para planear horarios, con sus límites."],
      txt: `## Un ciclo de sueño
Durante la noche las fases no van en línea recta: forman **ciclos** de unos **90 minutos** (entre 70 y 120 según la persona y la noche). En una noche de 7,5–9 horas hay de 4 a 6 ciclos.

## El [[hipnograma]]
Es la gráfica que muestra en qué fase estuviste a cada minuto. Parece una escalera que baja y sube:
- **Primeros ciclos:** mucho **N3** (sueño profundo) y REM corto.
- **Últimos ciclos:** casi sin N3, con mucho **N2 y REM** (periodos de REM de hasta 30–60 minutos).
- **Despertares breves:** es normal despertar unos segundos entre ciclos sin recordarlo.

## Consecuencias prácticas
- Si te **acuestas muy tarde** y te levantas a la misma hora, pierdes sobre todo **REM** (el que está al final).
- Si **despiertas al final de un ciclo** (en sueño ligero), te sientes más despejado.
- Las calculadoras de ciclos suman tiempos de 90 minutos más el tiempo para dormirte (unos 15 minutos). Son una **guía**, no una regla exacta: los ciclos varían.

## Ejemplo
Te despiertas a las 6:30 y tardas 15 minutos en dormirte. Para 5 ciclos (7,5 h) te acuestas a las 22:45; para 6 ciclos (9 h), a las 21:15. Si eres adolescente, la opción de 6 ciclos se acerca más a lo que necesitas.`,
      idea: { t: "El sueño ocurre en ciclos de unos 90 minutos: el profundo domina al principio y el REM al final, así que recortar la mañana quita sobre todo REM.", ev: "solida" },
      vida: "- Si sabes que te despiertas a las 6:00, acostarte a las 22:15 suele ser mejor que acostarte a medianoche «para aprovechar».\n- Posponer la alarma 5 veces fragmenta los últimos ciclos y no descansa.",
      act: { t: "Calcula tu horario", seg: "verde", pasos: ["Abre la calculadora [Hora para dormir por ciclos](#/calculadora/C1).", "Escribe la hora a la que tienes que despertar entre semana.", "Elige la opción que te deja las horas recomendadas para tu edad.", "Pruébala 5 noches y anota cómo te sientes."], obs: "Ajusta 15 minutos hacia arriba o abajo si notas que despiertas pesado." },
      calc: "C1", sim: "S3",
      mitos: [["Hay que despertar exactamente al final de un ciclo de 90 minutos o el sueño no sirve.", "Los ciclos varían; lo más importante es dormir suficientes horas y con horario regular."]],
      err: ["Usar la calculadora para justificar dormir solo 4,5 o 6 horas.", "Posponer la alarma muchas veces."],
      ejer: [["Si tienes que despertar a las 7:00 y tardas 15 minutos en dormirte, ¿a qué hora te acuestas para 6 ciclos?", "7:00 − 9 h − 15 min = 21:45."], ["¿Qué fase pierdes sobre todo si te acuestas tarde y despiertas temprano?", "El sueño REM, que se concentra al final de la noche."]],
      quiz: [
        { t: "om", p: "¿Cuánto dura en promedio un ciclo de sueño?", o: ["Unos 90 minutos", "10 minutos", "4 horas", "24 horas"], c: 0, e: "Entre 70 y 120 minutos, unos 90 en promedio." },
        { t: "om", p: "¿En qué parte de la noche hay más sueño profundo?", o: ["Al principio", "Al final", "Justo antes de despertar", "Igual en toda la noche"], c: 0, e: "El N3 domina los primeros ciclos." },
        { t: "om", p: "¿Cómo se llama la gráfica de las fases del sueño?", o: ["Hipnograma", "Electrocardiograma", "Termograma", "Radiografía"], c: 0, e: "El hipnograma muestra la fase a cada minuto." },
        { t: "vf", p: "Es normal despertar unos segundos entre ciclos sin recordarlo.", c: true, e: "Los microdespertares son normales." },
        { t: "om", p: "Para despertar a las 6:30 con 5 ciclos y 15 min para dormirte, te acuestas a las…", o: ["22:45", "00:30", "20:00", "23:45"], c: 0, e: "6:30 − 7,5 h − 15 min = 22:45." }
      ],
      res: ["El sueño se organiza en ciclos de unos 90 minutos.", "El sueño profundo predomina al inicio; el REM, al final.", "El hipnograma muestra las fases a lo largo de la noche.", "Acostarte tarde recorta sobre todo el REM.", "Las calculadoras de ciclos son una guía, no una regla exacta."]
    },
    {
      id: "3-6", e: true, t: "Qué hace el cuerpo mientras duermes", d: "Explicar hormona del crecimiento, sistema glinfático, reparación e inmunidad.", min: 40,
      preg: "Te acuestas cansado y despiertas con energía. ¿Qué trabajo hizo tu cuerpo durante la noche?",
      obj: ["Describir los cambios del cuerpo durante el sueño.", "Explicar el papel del sueño en la memoria.", "Explicar qué es el sistema glinfático."],
      txt: `## El turno de noche del cuerpo
| Sistema | Qué hace mientras duermes |
|---|---|
| Endocrino | Pico de hormona del crecimiento en el sueño profundo; baja el cortisol en la primera mitad de la noche y sube al amanecer |
| Circulatorio | Baja la presión arterial y el pulso (un descanso para el corazón) |
| Muscular | Reparación y crecimiento de fibras tras el ejercicio |
| Inmunitario | Se refuerzan las respuestas de defensa y la memoria inmunitaria |
| Metabólico | Se regula el apetito y la sensibilidad a la insulina |
| Temperatura | Baja cerca de 1 °C |
| Riñones | Menos producción de orina (por una hormona antidiurética) |

## La memoria
Durante el sueño el **hipocampo** «reproduce» lo vivido en el día y lo transfiere a la corteza para guardarlo a largo plazo. El sueño profundo y la fase N2 ayudan a fijar datos y hechos; el REM ayuda a integrar emociones y a encontrar relaciones nuevas. También se debilitan conexiones inútiles: es como guardar los archivos importantes y vaciar la papelera.

## El sistema glinfático
En 2013 se describió que, durante el sueño, el espacio entre las células del cerebro aumenta y el líquido cefalorraquídeo circula con más fuerza, arrastrando desechos (como la proteína beta-amiloide). A esta red de limpieza se le llama **[[sistema glinfático]]**. La idea está bien respaldada en animales y se sigue estudiando en personas.

## Una pausa para el corazón
La presión arterial baja de noche entre 10 y 20 %. Dormir poco de forma crónica impide esa pausa y se asocia con presión alta.`,
      idea: { t: "Mientras duermes, el cuerpo repara tejidos, regula hormonas, refuerza las defensas, fija la memoria y el cerebro elimina desechos.", ev: "solida" },
      vida: "- Si entrenas fuerte pero duermes poco, tus músculos se recuperan peor.\n- Dormir bien la noche antes y la noche después de aprender algo nuevo ayuda a recordarlo.",
      act: { t: "Prueba de memoria y sueño", seg: "verde", pasos: ["Por la tarde, memoriza una lista de 15 palabras durante 3 minutos.", "Anota cuántas recuerdas justo después.", "Duerme tu noche normal.", "Al día siguiente, sin repasar, escribe todas las que recuerdes."], obs: "Muchas personas recuerdan igual o más al día siguiente: el sueño consolidó la memoria." },
      mitos: [["Mientras duermes puedes aprender un idioma escuchando audios.", "No hay evidencia de que se aprenda información nueva compleja dormido; lo que sí funciona es estudiar despierto y luego dormir."]],
      err: ["Pensar que «dormir es perder tiempo de estudio».", "Entrenar mucho y dormir poco esperando mejorar."],
      ejer: [["¿Qué estructura del cerebro «reproduce» lo vivido durante el sueño?", "El hipocampo."], ["¿Qué es el sistema glinfático?", "La red de limpieza del cerebro que funciona con más intensidad durante el sueño."]],
      quiz: [
        { t: "om", p: "¿Qué le pasa a la presión arterial durante el sueño?", o: ["Baja entre 10 y 20 %", "Sube al doble", "No cambia", "Desaparece"], c: 0, e: "Es una pausa para el corazón y los vasos." },
        { t: "om", p: "¿Cómo se llama la red de limpieza del cerebro que actúa más al dormir?", o: ["Sistema glinfático", "Sistema óseo", "Sistema digestivo", "Sistema tegumentario"], c: 0, e: "Elimina desechos como la beta-amiloide." },
        { t: "vf", p: "Durante el sueño se debilitan conexiones inútiles del cerebro.", c: true, e: "Así se refuerzan las importantes y se ahorra espacio." },
        { t: "mito", p: "«Puedes aprender un idioma nuevo escuchando audios mientras duermes.»", c: false, e: "No hay evidencia de aprendizaje complejo durante el sueño." },
        { t: "om", p: "¿Qué hormona tiene su pico en el sueño profundo?", o: ["La hormona del crecimiento", "La adrenalina", "La grelina", "La tiroxina"], c: 0, e: "Ayuda a reparar y crecer." }
      ],
      res: ["Dormir es un turno de trabajo para el cuerpo.", "Se libera hormona del crecimiento y se reparan tejidos.", "El hipocampo transfiere recuerdos a la corteza.", "El sistema glinfático limpia el cerebro.", "La presión arterial baja: el corazón descansa."]
    },
    {
      id: "3-7", t: "Los sueños y el sueño REM", d: "Explicar qué se sabe (y qué no) de los sueños y las pesadillas.", min: 30,
      preg: "¿Por qué a veces sueñas con un examen que ya pasó hace años?",
      obj: ["Explicar cuándo y cómo soñamos.", "Distinguir las teorías sobre la función de los sueños.", "Saber qué hacer ante pesadillas frecuentes."],
      txt: `Todos soñamos varias veces cada noche, aunque muchas personas no lo recuerdan. Recordamos un sueño sobre todo si despertamos durante él o justo después.

## Qué sabemos
- Los sueños más vívidos y con historia ocurren en **REM**; en no REM son más breves y parecidos a pensamientos.
- En REM la amígdala (emociones) está muy activa y la corteza prefrontal (lógica) menos: por eso los sueños son emocionales y sin lógica.
- Los sueños mezclan recuerdos recientes con antiguos y preocupaciones actuales.

## Teorías sobre para qué sirven (⚪ en estudio)
1. **Procesar emociones:** el REM podría «suavizar» recuerdos emocionales.
2. **Ensayar amenazas:** soñar con peligros podría ser una práctica para la vida real.
3. **Integrar memorias:** combinar información nueva con la antigua.
4. **Subproducto:** el cerebro activo genera historias sin una función propia.
La ciencia aún no tiene una respuesta definitiva. Lo que **no** tiene base científica es que los sueños predigan el futuro o tengan significados fijos.

## Pesadillas
Son sueños que despiertan con miedo. Son comunes en la infancia y en épocas de estrés. Las favorecen dormir poco, el alcohol, algunos medicamentos y experiencias traumáticas. Ayudan: horarios regulares, bajar el estrés antes de dormir y, en casos frecuentes, técnicas como el **ensayo en imaginación** (reescribir despierto el final de la pesadilla y repasarlo).

## Sonambulismo y hablar dormido
Ocurren sobre todo en sueño profundo (no REM), más en niños. No es peligroso despertar a un sonámbulo, pero es mejor guiarlo con calma de regreso a la cama y quitar objetos peligrosos.`,
      idea: { t: "Soñamos todas las noches, sobre todo en REM; la función exacta de los sueños sigue en estudio y no predicen el futuro.", ev: "estudio" },
      vida: "- En semanas de exámenes o problemas familiares es normal tener más sueños de estrés.\n- Ver películas de terror antes de dormir puede favorecer pesadillas en algunas personas.",
      act: { t: "Diario de sueños de 5 días", seg: "verde", pasos: ["Deja un cuaderno junto a la cama.", "Al despertar, antes de mirar el celular, anota lo que recuerdes.", "Al lado anota qué te preocupó o qué hiciste el día anterior.", "Busca relaciones al cabo de 5 días."], obs: "Suelen aparecer personas, lugares o preocupaciones del día anterior mezclados." },
      mitos: [["Si sueñas con algo, va a pasar.", "No hay evidencia de que los sueños predigan el futuro."], ["Es peligroso despertar a un sonámbulo.", "No es peligroso; puede estar confundido. Lo mejor es guiarlo con calma a la cama."]],
      err: ["Buscar significados fijos en diccionarios de sueños.", "Usar el celular justo al despertar: borra el recuerdo del sueño."],
      consultar: "Consulta si tienes pesadillas casi todas las noches, si te impiden dormir o si se relacionan con un evento traumático.",
      ejer: [["¿Por qué los sueños de REM son tan emocionales y poco lógicos?", "Porque la amígdala está muy activa y la corteza prefrontal menos."], ["Menciona dos factores que favorecen las pesadillas.", "Estrés, falta de sueño, alcohol, algunos medicamentos, experiencias traumáticas."]],
      quiz: [
        { t: "om", p: "¿En qué fase son más vívidos los sueños?", o: ["REM", "N1", "N3", "Vigilia"], c: 0, e: "En REM los sueños tienen más historia y emoción." },
        { t: "mito", p: "«Los sueños predicen el futuro.»", c: false, e: "No hay evidencia científica de eso." },
        { t: "vf", p: "Todas las personas sueñan varias veces cada noche, aunque no lo recuerden.", c: true, e: "Se recuerdan sobre todo si despertamos durante el sueño." },
        { t: "om", p: "¿Qué técnica ayuda con pesadillas frecuentes?", o: ["Reescribir despierto el final y repasarlo", "Dormir menos", "Tomar alcohol", "Ver películas de terror"], c: 0, e: "El ensayo en imaginación tiene buena evidencia." },
        { t: "om", p: "El sonambulismo ocurre sobre todo en…", o: ["Sueño profundo no REM", "REM", "Vigilia", "La siesta"], c: 0, e: "Es más frecuente en N3 y en niños." }
      ],
      res: ["Todos soñamos cada noche, sobre todo en REM.", "Los sueños mezclan recuerdos y preocupaciones.", "Su función exacta sigue en estudio.", "Las pesadillas aumentan con estrés y falta de sueño.", "El sonambulismo ocurre en sueño profundo."]
    },
    {
      id: "3-8", e: true, t: "Cuánto dormir según la edad y cronotipos", d: "Usar las recomendaciones por edad; por qué los adolescentes se duermen tarde.", min: 35,
      preg: "Tu abuela se duerme a las 21:00 y despierta a las 5:00; tú no tienes sueño hasta la medianoche. ¿Quién tiene razón?",
      obj: ["Aplicar las recomendaciones de horas de sueño por edad.", "Explicar qué es un cronotipo.", "Explicar por qué los adolescentes tienden a dormirse más tarde."],
      txt: `## Recomendaciones por edad
| Edad | Horas recomendadas (incluye siestas en niños pequeños) |
|---|---|
| 4–12 meses | 12–16 |
| 1–2 años | 11–14 |
| 3–5 años | 10–13 |
| 6–12 años | 9–12 |
| 13–18 años | 8–10 |
| 18–64 años | 7–9 |
| 65 años o más | 7–8 |

Recomendaciones de sociedades de medicina del sueño. Hay personas que necesitan un poco más o menos, pero muy pocas funcionan bien con menos de 6 horas.

## Cronotipos
Tu **[[cronotipo]]** es tu tendencia natural a dormir y despertar más temprano («alondras») o más tarde («búhos»). Depende en parte de los genes. La mayoría está en medio.

## El cerebro adolescente se retrasa
En la pubertad, la melatonina empieza a subir **1–2 horas más tarde** y la presión de sueño se acumula más despacio. Por eso a muchos adolescentes les cuesta dormirse antes de las 23:00, aunque sigan necesitando 8–10 horas. Si la escuela empieza muy temprano, se acumula deuda de sueño. No es pereza: es biología. Con la edad adulta el reloj vuelve a adelantarse, y en la vejez es aún más temprano.

## Qué hacer si eres «búho»
- Luz natural intensa por la mañana y luz tenue de noche.
- Horario lo más regular posible, también el fin de semana (máximo 1 hora de diferencia).
- Pantallas fuera de la cama y café solo por la mañana.

## Cómo saber si duermes suficiente
Si despiertas sin alarma en vacaciones mucho más tarde, si te cuesta levantarte casi siempre o si te duermes en clase o en el transporte, probablemente te falta sueño.`,
      idea: { t: "Los adolescentes necesitan 8–10 h y los adultos 7–9 h; en la adolescencia el reloj se retrasa por biología, no por pereza.", ev: "solida" },
      vida: "- Si en vacaciones duermes 10 horas sin alarma, probablemente durante el curso te faltan horas.\n- Un adulto «búho» con un trabajo muy temprano necesita cuidar mucho la luz de la mañana.",
      act: { t: "Descubre tu cronotipo", seg: "verde", pasos: ["Piensa en un día libre, sin alarma ni compromisos.", "Anota a qué hora te dormirías y a qué hora despertarías solo.", "Calcula el punto medio de ese sueño (por ejemplo, de 0:00 a 8:00 → 4:00).", "Si el punto medio es antes de las 3:00 eres más «alondra»; después de las 5:00, más «búho»."], obs: "Compara tus horas libres con las de entre semana: la diferencia indica tu jet lag social." },
      calc: "C1",
      mitos: [["Los adolescentes se duermen tarde porque son flojos.", "Su reloj biológico se retrasa durante la pubertad."]],
      err: ["Compensar toda la semana durmiendo 12 horas el sábado.", "Comparar tu horario con el de otra persona con distinto cronotipo."],
      consultar: "Consulta si duermes las horas recomendadas y aun así tienes mucho sueño de día, o si no puedes dormirte antes de la madrugada aunque lo intentes durante semanas.",
      ejer: [["¿Cuántas horas se recomiendan para alguien de 15 años?", "Entre 8 y 10 horas."], ["¿Qué cambia en el reloj de los adolescentes?", "La melatonina sube 1–2 horas más tarde y la presión de sueño se acumula más despacio."]],
      quiz: [
        { t: "om", p: "¿Cuántas horas se recomiendan para un adulto de 30 años?", o: ["7–9", "5–6", "10–12", "4–5"], c: 0, e: "La recomendación para adultos es de 7 a 9 horas." },
        { t: "om", p: "¿Qué es un cronotipo?", o: ["Tu tendencia natural a dormir temprano o tarde", "Un tipo de reloj", "Una fase del sueño", "Una enfermedad"], c: 0, e: "Hay «alondras», «búhos» y personas intermedias." },
        { t: "vf", p: "En la adolescencia la melatonina sube más tarde que en la infancia.", c: true, e: "Por eso cuesta dormirse temprano." },
        { t: "om", p: "Un consejo para un «búho» que debe madrugar es…", o: ["Luz natural intensa por la mañana", "Más pantallas de noche", "Café a las 19:00", "Dormir 12 h los sábados"], c: 0, e: "La luz de la mañana adelanta el reloj." },
        { t: "om", p: "¿Cuántas horas necesita alguien de 13 a 18 años?", o: ["8–10", "6–7", "11–14", "5–6"], c: 0, e: "Los adolescentes necesitan de 8 a 10 horas." }
      ],
      res: ["Las horas de sueño recomendadas cambian con la edad.", "Adolescentes: 8–10 h; adultos: 7–9 h.", "El cronotipo es tu tendencia natural de horario.", "En la adolescencia el reloj se retrasa por biología.", "Luz por la mañana y horario regular ayudan a los «búhos»."]
    }
  ]
});
