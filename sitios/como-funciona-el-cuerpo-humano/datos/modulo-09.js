// M9. Ejercicio
registrarModulo({
  id: "m9", n: 9, nivel: 4, titulo: "Ejercicio", quizMin: 25, quizN: 15,
  objetivo: "Explicar qué hace el ejercicio en el corazón, los músculos, los huesos, el cerebro y el sueño, y empezar a moverse de forma segura.",
  vida: ["Subir escaleras en lugar del elevador.", "Ir caminando o en bicicleta a la escuela o al trabajo.", "Bailar en una fiesta o jugar fútbol con amigos.", "Pausas activas en la oficina."],
  actividades: ["Calcular tus [Zonas de frecuencia cardiaca](#/calculadora/C7).", "🟡 Prueba de la conversación al caminar rápido (lección 9.2).", "Generar tu [Rutina de inicio de 4 semanas](#/herramienta/H3)."],
  calcs: ["C7"], herrs: ["H3"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "Una persona de 40 años con pulso en reposo de 70 quiere ejercitarse en la zona del 60–70 % de su reserva (Karvonen). ¿En qué rango debería estar su pulso aproximadamente?", o: ["Entre 136 y 147", "Entre 70 y 80", "Entre 180 y 200", "Entre 40 y 60"], c: 0, e: "Máxima ≈ 208 − 0,7 × 40 = 180; reserva = 180 − 70 = 110; 70 + 0,6 × 110 = 136 y 70 + 0,7 × 110 = 147.", lec: "9-2" },
    { t: "ord", p: "Ordena las partes de una sesión segura.", o: ["Calentamiento de 5 minutos", "Parte principal", "Vuelta a la calma", "Estiramientos suaves", "Agua y descanso"], e: "Calentar prepara el cuerpo y la vuelta a la calma ayuda a recuperar.", lec: "9-7" },
    { t: "mito", p: "«Si no duele, no sirve» (*no pain, no gain*).", c: false, e: "El dolor agudo es una señal de alarma; la molestia leve de esfuerzo es normal, pero no hace falta sufrir para mejorar.", lec: "9-7" }
  ],
  lecciones: [
    {
      id: "9-1", e: true, t: "Qué le pasa al cuerpo cuando te mueves", d: "Describir los cambios inmediatos: pulso, respiración, temperatura, energía.", min: 35,
      preg: "En los primeros 5 minutos de una caminata rápida, ¿qué cambia dentro de ti?",
      obj: ["Describir los cambios inmediatos del ejercicio.", "Distinguir efectos agudos de adaptaciones a largo plazo.", "Relacionar el ejercicio con varios sistemas del cuerpo."],
      txt: `## Los primeros minutos
| Sistema | Qué cambia |
|---|---|
| Nervioso | Se activa el simpático; mejora la atención |
| Circulatorio | El pulso sube; el corazón bombea hasta 4–5 veces más sangre por minuto en esfuerzos intensos; la sangre se desvía a los músculos |
| Respiratorio | Respiras más rápido y profundo |
| Muscular | Se usan fosfocreatina y glucógeno; luego más grasa y glucosa con oxígeno |
| Endocrino | Suben la adrenalina y el cortisol; baja la insulina; el músculo capta glucosa |
| Piel | Sudor para enfriar |
| Cerebro | Más flujo de sangre; liberación de endorfinas y otras sustancias del bienestar |

## Después de una sesión
- La glucosa en sangre se controla mejor durante horas.
- La presión arterial puede bajar por unas horas.
- El ánimo suele mejorar y el estrés baja.
- Los músculos empiezan a repararse y a adaptarse.

## Adaptaciones a largo plazo (semanas y meses)
- Corazón más eficiente: pulso en reposo más bajo.
- Más mitocondrias y capilares en el músculo.
- Más fuerza y masa muscular, huesos más densos.
- Mejor sensibilidad a la insulina.
- Mejor sueño, memoria y ánimo.

## Cualquier movimiento cuenta
No solo el deporte: caminar, subir escaleras, bailar, hacer quehaceres o jugar cuentan como **actividad física**. Según la OMS, la inactividad física es uno de los principales factores de riesgo de muerte en el mundo, y **algo es mejor que nada**.`,
      idea: { t: "El ejercicio activa casi todos los sistemas a la vez; repetido durante semanas, produce adaptaciones en el corazón, los músculos, los huesos, el metabolismo y el cerebro.", ev: "solida" },
      vida: "- Después de una caminata de 15 minutos muchas personas se sienten de mejor humor.\n- Quien empieza a caminar a diario nota en unas semanas que se cansa menos al subir escaleras.",
      act: { t: "Antes y después", seg: "amarillo", pasos: ["Anota tu pulso, tu respiración por minuto y tu ánimo (1–5) en reposo.", "Camina rápido 10 minutos.", "Vuelve a medir justo al terminar y 10 minutos después.", "Anota qué sistemas notaste trabajando."], obs: "El ánimo suele mejorar y el pulso regresa poco a poco al reposo." },
      mitos: [["Solo cuenta como ejercicio ir al gimnasio.", "Caminar, bailar, jugar y subir escaleras también cuentan."]],
      err: ["Pensar que si no puedes hacer una hora, no vale la pena.", "Esperar resultados en una semana."],
      consultar: "Si tienes una enfermedad del corazón, de los pulmones, diabetes con complicaciones, o sientes dolor de pecho o falta de aire desproporcionada con el esfuerzo, consulta antes de aumentar tu actividad.",
      ejer: [["¿Qué le pasa al pulso en reposo con semanas de ejercicio aeróbico?", "Baja, porque el corazón bombea más sangre en cada latido."], ["¿Por qué la glucosa se controla mejor después del ejercicio?", "Porque los músculos activos captan glucosa, incluso con poca insulina, durante horas."]],
      quiz: [
        { t: "om", p: "Durante el ejercicio, la sangre se desvía hacia…", o: ["Los músculos", "El intestino", "La vejiga", "El cabello"], c: 0, e: "Los músculos necesitan más oxígeno." },
        { t: "vf", p: "Caminar, bailar y hacer quehaceres cuentan como actividad física.", c: true, e: "Todo movimiento cuenta." },
        { t: "om", p: "Una adaptación a largo plazo del ejercicio es…", o: ["Más mitocondrias en el músculo", "Más grasa en el hígado", "Peor sueño", "Huesos más frágiles"], c: 0, e: "Mejora la resistencia." },
        { t: "om", p: "Después de una sesión de ejercicio, el ánimo suele…", o: ["Mejorar", "Empeorar siempre", "No cambiar nunca", "Desaparecer"], c: 0, e: "Por las endorfinas y otras sustancias." },
        { t: "mito", p: "«Si no puedes hacer una hora de ejercicio, no sirve hacer menos.»", c: false, e: "Algo es mejor que nada." }
      ],
      res: ["El ejercicio activa casi todos los sistemas.", "Sube el pulso, la respiración y la temperatura.", "Después mejora la glucosa, la presión y el ánimo.", "Con semanas, el cuerpo se adapta y se fortalece.", "Cualquier movimiento cuenta."]
    },
    {
      id: "9-2", e: true, t: "Corazón y pulmones: ejercicio aeróbico", d: "Explicar cómo se adapta el corazón; zonas de frecuencia cardiaca.", min: 40,
      preg: "¿Cómo sabes si estás caminando «suficientemente rápido» para que cuente como ejercicio?",
      obj: ["Explicar qué es el ejercicio aeróbico y su efecto en el corazón.", "Estimar la intensidad con la prueba de la conversación y las zonas de frecuencia cardiaca.", "Elegir actividades aeróbicas adecuadas."],
      txt: `El **ejercicio aeróbico** usa grandes grupos musculares de forma continua durante varios minutos: caminar rápido, trotar, nadar, bailar, andar en bicicleta, saltar la cuerda.

## Qué hace en el corazón
- El ventrículo izquierdo se vuelve más eficiente: bombea más sangre por latido.
- Baja el pulso en reposo y la presión arterial.
- Mejora el colesterol (sube el HDL) y la elasticidad de las arterias.
- Reduce el riesgo de infarto, accidente cerebrovascular y diabetes tipo 2.

## Medir la intensidad
### Prueba de la conversación
| Intensidad | Cómo te sientes |
|---|---|
| Ligera | Puedes cantar |
| **Moderada** | Puedes hablar en frases, pero no cantar |
| **Vigorosa** | Solo dices unas pocas palabras sin pausar para respirar |

### Frecuencia cardiaca
- **Máxima estimada:** 208 − 0,7 × edad (fórmula de Tanaka). Por ejemplo, a los 20 años ≈ 194.
- **Método de Karvonen:** zona = reposo + porcentaje × (máxima − reposo).
- **Moderada:** ≈ 50–70 % de la reserva. **Vigorosa:** ≈ 70–85 %.
Prueba la calculadora [Zonas de frecuencia cardiaca](#/calculadora/C7). Las fórmulas pueden equivocarse por 10 latidos o más; la prueba de la conversación es igual de útil.

## Pulmones
El ejercicio no hace crecer los pulmones, pero fortalece los músculos de la respiración y mejora el aprovechamiento del oxígeno por el músculo: te falta menos el aire con el mismo esfuerzo.

## Intervalos
Alternar periodos cortos intensos con periodos suaves (por ejemplo, 1 minuto rápido y 2 suaves) es eficaz y ahorra tiempo, pero conviene llegar a ellos después de unas semanas de base.`,
      idea: { t: "El ejercicio aeróbico fortalece el corazón y baja la presión; la intensidad moderada es aquella en la que puedes hablar pero no cantar.", ev: "solida" },
      vida: "- Caminar a paso de «llego tarde» suele ser intensidad moderada.\n- Bailar dos canciones seguidas puede ser intensidad vigorosa.",
      act: { t: "Prueba de la conversación", seg: "amarillo", pasos: ["Sal a caminar con alguien o habla en voz baja contigo mismo.", "Acelera hasta que puedas hablar en frases pero no cantar: esa es tu intensidad moderada.", "Mantén ese ritmo 10 minutos.", "Tómate el pulso y compáralo con tus [zonas](#/calculadora/C7)."], obs: "Si no puedes hablar nada, baja el ritmo." },
      calc: "C7",
      mitos: [["Para que el ejercicio aeróbico sirva hay que sufrir y terminar agotado.", "La intensidad moderada tiene grandes beneficios y es más fácil de mantener."]],
      err: ["Empezar siempre a intensidad máxima.", "Confiar ciegamente en las fórmulas de frecuencia cardiaca."],
      consultar: "Detente y busca atención si sientes dolor u opresión en el pecho, mareo, falta de aire muy fuerte o palpitaciones irregulares durante el ejercicio.",
      ejer: [["¿Cuál es la frecuencia máxima estimada a los 30 años con la fórmula de Tanaka?", "208 − 0,7 × 30 = 187 latidos por minuto."], ["¿Cómo sabes con la prueba de la conversación que vas a intensidad moderada?", "Puedes hablar en frases pero no cantar."]],
      quiz: [
        { t: "om", p: "¿Cuál es un ejercicio aeróbico?", o: ["Caminar rápido", "Levantar una pesa una vez", "Estar sentado", "Dormir"], c: 0, e: "Usa grandes músculos de forma continua." },
        { t: "om", p: "En intensidad moderada puedes…", o: ["Hablar en frases pero no cantar", "Cantar sin esfuerzo", "Solo decir una palabra", "No respirar"], c: 0, e: "Es la prueba de la conversación." },
        { t: "om", p: "Frecuencia máxima estimada (Tanaka) a los 20 años:", o: ["≈ 194", "≈ 100", "≈ 250", "≈ 60"], c: 0, e: "208 − 0,7 × 20 = 194." },
        { t: "vf", p: "El ejercicio aeróbico regular ayuda a bajar la presión arterial.", c: true, e: "Es uno de sus beneficios más claros." },
        { t: "om", p: "¿Qué hacer si sientes dolor de pecho al hacer ejercicio?", o: ["Detenerte y buscar atención", "Acelerar", "Ignorarlo", "Tomar una energética"], c: 0, e: "Es una señal de alarma." }
      ],
      res: ["El ejercicio aeróbico usa grandes músculos de forma continua.", "Fortalece el corazón, baja la presión y mejora el colesterol.", "La prueba de la conversación mide bien la intensidad.", "Las zonas de frecuencia cardiaca son una guía aproximada.", "El dolor de pecho al ejercitarse es una señal de alarma."]
    },
    {
      id: "9-3", e: true, t: "Músculos y huesos: fuerza", d: "Explicar hipertrofia, recuperación y salud ósea.", min: 40,
      preg: "¿Por qué los médicos recomiendan hacer ejercicios de fuerza también a las abuelas y los abuelos?",
      obj: ["Explicar cómo crece el músculo con el entrenamiento de fuerza.", "Explicar la importancia de la recuperación.", "Relacionar la fuerza con los huesos, el metabolismo y la autonomía."],
      txt: `El **entrenamiento de fuerza** (o de resistencia) hace que los músculos trabajen contra una carga: el propio peso, ligas, botellas de agua, mancuernas o máquinas.

## Cómo crece el músculo
1. El esfuerzo produce **microdaños** y señales químicas en las fibras.
2. Durante el descanso, el cuerpo **repara y agrega proteína** a las fibras: se vuelven más gruesas (**hipertrofia**).
3. El sistema nervioso aprende a activar más fibras: al principio la fuerza mejora sobre todo por esto.
Para que ocurra se necesitan **estímulo + proteína + descanso + sueño**.

## Recuperación
- Los mismos grupos musculares necesitan **48 horas** de descanso entre sesiones intensas.
- Las **agujetas** (dolor 24–72 horas después) son normales al empezar o al cambiar de ejercicio.
- Dormir poco empeora la recuperación (lección 3.6).

## Huesos
Los huesos responden a la carga y al impacto: la fuerza y los saltos estimulan a los osteoblastos. En la adolescencia se construye la reserva ósea para toda la vida; en la adultez, la fuerza frena la pérdida de hueso y previene la **osteoporosis**.

## Más beneficios
- El músculo es el principal «consumidor» de glucosa: más músculo, mejor control del azúcar.
- Protege las articulaciones y mejora la postura y el dolor de espalda.
- En personas mayores previene caídas y mantiene la autonomía (levantarse de una silla, cargar bolsas).

## Para adolescentes
El entrenamiento de fuerza bien supervisado, con buena técnica y cargas adecuadas, es **seguro y beneficioso** en adolescentes; no frena el crecimiento.

## Ejercicios básicos sin equipo
Sentadillas (a una silla), lagartijas (en la pared, en una mesa o en el suelo), puentes de glúteo, zancadas, planchas y remo con una mochila.`,
      idea: { t: "El músculo crece con estímulo, proteína, descanso y sueño; la fuerza protege los huesos, mejora la glucosa y mantiene la autonomía a cualquier edad.", ev: "solida" },
      vida: "- Cargar las bolsas del mercado o subir escaleras con una mochila son pequeños ejercicios de fuerza.\n- Las personas mayores que entrenan fuerza tienen menos caídas.",
      act: { t: "Circuito básico sin equipo", seg: "amarillo", pasos: ["Calienta 3–5 minutos marchando en el lugar.", "Haz 8–10 sentadillas a una silla.", "Haz 8–10 lagartijas en la pared o en una mesa firme.", "Haz 10 puentes de glúteo acostado.", "Descansa 1 minuto y repite todo 2 veces.", "Anota cómo te sientes al día siguiente."], obs: "Si sientes dolor agudo en una articulación, detente. Las agujetas leves al día siguiente son normales." },
      mitos: [["El entrenamiento de fuerza frena el crecimiento de los adolescentes.", "Bien supervisado y con técnica adecuada, es seguro y no frena el crecimiento."], ["Las mujeres que hacen pesas se ponen «demasiado musculosas».", "Ganar mucha masa muscular requiere años de entrenamiento muy específico; la fuerza da beneficios a todas las personas."]],
      err: ["Entrenar el mismo grupo muscular intensamente todos los días.", "Sacrificar la técnica para levantar más peso."],
      consultar: "Consulta si un dolor articular dura más de una o dos semanas, si hay hinchazón o si un dolor aparece de golpe durante un ejercicio.",
      ejer: [["¿Qué cuatro cosas necesita el músculo para crecer?", "Estímulo (entrenamiento), proteína, descanso y sueño."], ["¿Cuánto descanso necesita un grupo muscular tras una sesión intensa?", "Unas 48 horas."]],
      quiz: [
        { t: "om", p: "¿Cómo se llama el aumento de tamaño de las fibras musculares?", o: ["Hipertrofia", "Hipotermia", "Hipoglucemia", "Homeostasis"], c: 0, e: "Ocurre durante la recuperación." },
        { t: "om", p: "¿Cuándo crece realmente el músculo?", o: ["Durante el descanso y el sueño", "Solo mientras levantas pesas", "Al comer azúcar", "Nunca"], c: 0, e: "El entrenamiento es el estímulo; el crecimiento ocurre al recuperar." },
        { t: "vf", p: "El entrenamiento de fuerza bien supervisado es seguro en adolescentes.", c: true, e: "No frena el crecimiento." },
        { t: "om", p: "Un beneficio de la fuerza para la salud es…", o: ["Mejor control de la glucosa", "Más caries", "Peor sueño", "Huesos más débiles"], c: 0, e: "El músculo consume mucha glucosa." },
        { t: "mito", p: "«Hacer pesas frena el crecimiento de los adolescentes.»", c: false, e: "Bien hecho es seguro y beneficioso." }
      ],
      res: ["El entrenamiento de fuerza trabaja contra una carga.", "El músculo crece con estímulo, proteína, descanso y sueño.", "Los huesos se fortalecen con la carga y el impacto.", "La fuerza mejora la glucosa, la postura y la autonomía.", "Es seguro en adolescentes con buena técnica."]
    },
    {
      id: "9-4", t: "Ejercicio y cerebro", d: "Explicar endorfinas, BDNF, ánimo, memoria y concentración.", min: 35,
      preg: "¿Por qué después de jugar un partido te sientes mejor aunque estés cansado?",
      obj: ["Explicar los efectos del ejercicio en el cerebro.", "Relacionar el ejercicio con el ánimo, la ansiedad y la memoria.", "Usar el movimiento para estudiar y trabajar mejor."],
      txt: `## Sustancias que libera el ejercicio
- **Endorfinas** y **endocannabinoides:** reducen el dolor y dan sensación de bienestar.
- **Dopamina, serotonina y noradrenalina:** motivación, ánimo y atención.
- **[[BDNF]]** (factor neurotrófico derivado del cerebro): una proteína que funciona como «fertilizante» para las neuronas; favorece nuevas conexiones y, en el hipocampo, nuevas neuronas.

## Efectos comprobados
| Efecto | Evidencia |
|---|---|
| Mejora el ánimo y reduce síntomas de depresión leve a moderada | 🟢 sólida |
| Reduce la ansiedad | 🟢 sólida |
| Mejora la atención y la función ejecutiva justo después de 10–20 minutos | 🟢 sólida |
| Mejora la memoria y el aprendizaje a largo plazo | 🟡 probable |
| Se asocia con menor riesgo de demencia | 🟡 probable |

## Ejercicio y estrés
El ejercicio es un estrés breve y controlado: el cuerpo aprende a regresar a la calma más rápido. Con el tiempo, las personas activas reaccionan menos al estrés de la vida diaria (M10).

## Aplicaciones
- **Antes de estudiar:** 10 minutos de caminata o saltos mejoran la atención.
- **Pausas activas:** cada 30–60 minutos sentado, levántate 2–3 minutos.
- **Para el ánimo:** el ejercicio regular es parte del tratamiento de la depresión y la ansiedad, junto con la ayuda profesional cuando hace falta (no la sustituye).
- **En grupo y al aire libre:** suma beneficios sociales y de la naturaleza (lección 10.8).`,
      idea: { t: "El ejercicio libera sustancias que mejoran el ánimo, reducen la ansiedad y favorecen las conexiones cerebrales; 10–20 minutos ya mejoran la atención.", ev: "solida" },
      vida: "- Una caminata antes de un examen puede ayudarte más que repasar nervioso.\n- En el trabajo, una pausa activa evita el cansancio mental de la tarde.",
      act: { t: "Experimento de atención", seg: "verde", pasos: ["Un día, antes de estudiar, haz 10 minutos de caminata rápida o baile.", "Otro día, empieza a estudiar sin moverte antes.", "Anota cuántos minutos mantuviste la concentración cada día.", "Compara."], obs: "Muchas personas se concentran mejor después de moverse." },
      mitos: [["El ejercicio solo sirve para el cuerpo, no para la mente.", "Tiene efectos claros en el ánimo, la ansiedad y la atención."]],
      err: ["Dejar de moverse en épocas de estrés o exámenes.", "Usar el ejercicio como única herramienta ante una depresión grave."],
      consultar: "Si tienes tristeza o ansiedad que duran semanas, el ejercicio ayuda, pero también conviene consultar a un profesional de la salud mental.",
      ejer: [["¿Qué es el BDNF?", "Una proteína que favorece el crecimiento y las conexiones de las neuronas; el ejercicio la aumenta."], ["¿Cuánto ejercicio basta para mejorar la atención a corto plazo?", "Unos 10–20 minutos."]],
      quiz: [
        { t: "om", p: "¿Qué proteína funciona como «fertilizante» de las neuronas?", o: ["BDNF", "Insulina", "Hemoglobina", "Queratina"], c: 0, e: "El ejercicio aumenta el BDNF." },
        { t: "vf", p: "El ejercicio regular reduce los síntomas de la depresión leve a moderada.", c: true, e: "Es parte del tratamiento, junto con la ayuda profesional." },
        { t: "om", p: "Antes de estudiar, ¿qué puede mejorar la atención?", o: ["10 minutos de caminata", "Una energética", "Ver videos", "Comer dulces"], c: 0, e: "El movimiento mejora la función ejecutiva." },
        { t: "om", p: "Las endorfinas…", o: ["Reducen el dolor y dan bienestar", "Suben el azúcar", "Causan sueño REM", "Debilitan el músculo"], c: 0, e: "Se liberan con el ejercicio." },
        { t: "mito", p: "«El ejercicio sustituye siempre a la ayuda profesional en la depresión.»", c: false, e: "Ayuda, pero no la sustituye cuando hace falta." }
      ],
      res: ["El ejercicio libera endorfinas, dopamina, serotonina y BDNF.", "Mejora el ánimo y reduce la ansiedad.", "10–20 minutos mejoran la atención.", "Se asocia con mejor memoria y menor riesgo de demencia.", "Ayuda en la salud mental, sin sustituir la ayuda profesional."]
    },
    {
      id: "9-5", t: "Ejercicio y sueño", d: "Relacionar actividad, horario y calidad del sueño.", min: 30,
      preg: "¿Hacer ejercicio en la noche te quita el sueño?",
      obj: ["Explicar cómo el ejercicio mejora el sueño.", "Elegir el mejor horario para ti.", "Relacionar el sueño con el rendimiento deportivo."],
      txt: `## El ejercicio mejora el sueño
- Aumenta la **presión de sueño** (más adenosina).
- Aumenta el **sueño profundo** (N3).
- Ayuda a regular el reloj, sobre todo si es al aire libre con luz natural.
- Reduce la ansiedad y el estrés que quitan el sueño.
- En personas con insomnio, el ejercicio regular mejora la calidad del sueño en semanas.

## ¿Y en la noche?
Para la mayoría de las personas, el ejercicio **moderado** en la noche no empeora el sueño. El ejercicio **muy intenso** en la última hora antes de dormir sí puede retrasarlo en algunas personas, porque sube la temperatura, el pulso y la adrenalina. Regla práctica: terminar el ejercicio intenso **al menos 1–2 horas** antes de dormir. Si te funciona hacer ejercicio de noche y duermes bien, no hay problema.

## Mañana vs tarde
- **Mañana:** la luz natural ayuda al reloj, sobre todo a los «búhos».
- **Tarde:** la temperatura corporal y la fuerza están en su punto alto; buen rendimiento.
Lo mejor es el horario que puedas mantener.

## El sueño mejora el rendimiento
- Deportistas que dormían más (por ejemplo, 10 horas en estudios con basquetbolistas universitarios) mejoraron su velocidad y precisión.
- Dormir poco aumenta el riesgo de lesiones en adolescentes deportistas.
- La recuperación muscular depende de la hormona del crecimiento del sueño profundo.

## Un círculo virtuoso
Moverte → dormir mejor → más energía → más ganas de moverte.`,
      idea: { t: "El ejercicio regular mejora la cantidad de sueño profundo y el sueño mejora el rendimiento; solo el ejercicio muy intenso justo antes de dormir puede retrasarlo.", ev: "solida" },
      vida: "- Los días que juegas fútbol en la tarde suelen ser los que mejor duermes.\n- Un adolescente deportista que duerme 6 horas tiene más riesgo de lesionarse.",
      act: { t: "Movimiento y sueño", seg: "verde", pasos: ["Durante 2 semanas, anota en el [diario de sueño](#/herramienta/H1) los días que hiciste al menos 30 minutos de actividad.", "Compara la calidad del sueño de los días activos y de los inactivos.", "Anota a qué hora terminaste el ejercicio."], obs: "Busca tu mejor horario personal." },
      herr: "H1",
      mitos: [["Cualquier ejercicio en la noche arruina el sueño.", "El moderado no suele afectar; el muy intenso justo antes de dormir puede retrasarlo en algunas personas."]],
      err: ["Entrenar intensamente justo antes de acostarte si notas que te desvela.", "Dormir poco antes de una competencia."],
      ejer: [["¿Qué fase del sueño aumenta con el ejercicio regular?", "El sueño profundo (N3)."], ["¿Cuánto antes de dormir conviene terminar un ejercicio muy intenso?", "Al menos 1–2 horas antes."]],
      quiz: [
        { t: "om", p: "El ejercicio regular aumenta…", o: ["El sueño profundo", "El insomnio", "La cafeína", "La melatonina de día"], c: 0, e: "Aumenta la presión de sueño y el N3." },
        { t: "vf", p: "Para la mayoría de las personas, el ejercicio moderado de noche no empeora el sueño.", c: true, e: "El muy intenso justo antes de dormir puede afectar a algunas personas." },
        { t: "om", p: "Dormir poco en deportistas adolescentes se asocia con…", o: ["Más lesiones", "Menos lesiones", "Más velocidad", "Más fuerza inmediata"], c: 0, e: "La recuperación depende del sueño." },
        { t: "om", p: "¿Qué horario de ejercicio es mejor?", o: ["El que puedas mantener", "Solo a las 3 de la mañana", "Solo en ayunas", "Ninguno"], c: 0, e: "La constancia es lo más importante." },
        { t: "om", p: "El ejercicio al aire libre por la mañana ayuda especialmente a…", o: ["Ajustar el reloj biológico", "Subir el azúcar", "Retrasar el sueño", "Nada"], c: 0, e: "Por la luz natural." }
      ],
      res: ["El ejercicio aumenta la presión de sueño y el sueño profundo.", "Ayuda a regular el reloj y a reducir el estrés.", "Solo el ejercicio muy intenso justo antes de dormir puede retrasar el sueño.", "Dormir bien mejora el rendimiento y reduce lesiones.", "Movimiento y sueño forman un círculo virtuoso."]
    },
    {
      id: "9-6", e: true, t: "Cuánto ejercicio se recomienda", d: "Aplicar las recomendaciones de la OMS por edad.", min: 35,
      preg: "¿Cuánto tienes que moverte para que cuente para tu salud?",
      obj: ["Aplicar las recomendaciones de actividad física de la OMS por edad.", "Distinguir actividad aeróbica, de fuerza y equilibrio.", "Reducir el tiempo sentado."],
      txt: `## Recomendaciones de la OMS (2020)
| Edad | Aeróbica | Fuerza | Otros |
|---|---|---|---|
| 5–17 años | Promedio de **60 minutos al día** de actividad moderada a vigorosa | Actividades vigorosas y de fortalecimiento de músculos y huesos **3 días por semana** | Limitar el tiempo sentado y frente a pantallas recreativas |
| 18–64 años | **150–300 minutos por semana** de actividad moderada, o **75–150** de vigorosa, o una combinación | Fortalecimiento de los grandes grupos musculares **2 o más días por semana** | Reducir el tiempo sentado |
| 65 años o más | Igual que los adultos | Igual, más ejercicios de **equilibrio** 3 o más días por semana para prevenir caídas | Adaptar a la capacidad |
| Embarazo y posparto (sin contraindicaciones) | 150 minutos por semana de actividad moderada | Fortalecimiento suave | Consultar con el equipo de salud |

## Ejemplos para cumplirlo
- **Adulto:** 30 minutos de caminata rápida 5 días + 2 sesiones de 20 minutos de fuerza en casa.
- **Adolescente:** educación física + ir caminando a la escuela + un deporte o baile por la tarde.

## Sumar en bloques
No hace falta hacerlo de corrido: **10 minutos aquí y 10 allá también cuentan**. Lo importante es el total.

## Tiempo sentado
Pasar muchas horas sentado se asocia con peor salud, incluso en personas que hacen ejercicio. Romper el tiempo sentado cada 30–60 minutos con 2–3 minutos de movimiento ayuda.

## Si estás lejos de la meta
La mayor ganancia de salud ocurre al pasar de **nada a algo**. Empieza con lo que puedas (aunque sean 10 minutos al día) y sube poco a poco (lección 9.7).`,
      idea: { t: "La OMS recomienda 60 min diarios en promedio de 5 a 17 años y 150–300 min semanales de actividad moderada en adultos, más fuerza; la mayor ganancia es pasar de nada a algo.", ev: "solida" },
      vida: "- Ir caminando a la escuela 15 minutos de ida y 15 de vuelta suma media hora diaria.\n- En la oficina, levantarse cada hora a llenar la botella de agua rompe el tiempo sentado.",
      act: { t: "Tu semana de movimiento", seg: "verde", pasos: ["Anota durante 7 días los minutos de actividad moderada o vigorosa de cada día.", "Suma el total de la semana.", "Compara con la recomendación para tu edad.", "Anota también cuántas horas pasas sentado al día."], obs: "Muchas personas descubren que están más cerca (o más lejos) de lo que creían." },
      mitos: [["Si haces ejercicio una hora, no importa estar sentado el resto del día.", "El tiempo sentado prolongado tiene efectos propios; conviene interrumpirlo."]],
      err: ["Pensar que solo cuentan los bloques largos.", "Hacer todo el fin de semana y nada entre semana (mejor repartirlo)."],
      ejer: [["¿Cuántos minutos semanales de actividad moderada recomienda la OMS para adultos?", "Entre 150 y 300 minutos."], ["¿Cuántos días de fuerza se recomiendan a adolescentes?", "Al menos 3 días por semana."]],
      quiz: [
        { t: "om", p: "¿Cuánta actividad se recomienda de 5 a 17 años?", o: ["60 minutos diarios en promedio", "10 minutos por semana", "5 horas diarias", "Ninguna"], c: 0, e: "De intensidad moderada a vigorosa." },
        { t: "om", p: "Para adultos, la OMS recomienda por semana…", o: ["150–300 min de actividad moderada", "10 min", "1 000 min de vigorosa", "Solo fuerza"], c: 0, e: "O 75–150 de vigorosa." },
        { t: "vf", p: "Bloques de 10 minutos también cuentan para la recomendación.", c: true, e: "Lo importante es el total." },
        { t: "om", p: "¿Qué tipo de ejercicio se agrega para mayores de 65 años?", o: ["Equilibrio", "Solo correr", "Natación obligatoria", "Ninguno"], c: 0, e: "Ayuda a prevenir caídas." },
        { t: "om", p: "¿Cuándo ocurre la mayor ganancia de salud?", o: ["Al pasar de nada a algo de actividad", "Al correr maratones", "Al entrenar 4 horas diarias", "Nunca"], c: 0, e: "Algo es mucho mejor que nada." }
      ],
      res: ["5–17 años: 60 min diarios en promedio y fuerza 3 días.", "Adultos: 150–300 min semanales moderados y fuerza 2 días.", "Mayores: además, equilibrio.", "Bloques cortos cuentan.", "Reducir el tiempo sentado también importa."]
    },
    {
      id: "9-7", e: true, t: "Empezar sin lesionarse", d: "Aplicar calentamiento, progresión del 10 %, técnica, descanso; dolor vs molestia.", min: 40,
      preg: "Te emocionas, sales a correr 5 km el primer día y al siguiente no puedes ni caminar. ¿Qué falló?",
      obj: ["Aplicar los principios de una progresión segura.", "Distinguir molestia normal de dolor de alarma.", "Estructurar una sesión segura."],
      txt: `## Las 7 reglas para empezar
1. **Empieza por debajo de lo que crees que puedes.** Es mejor terminar con ganas de más.
2. **Progresión del 10 %:** aumenta el tiempo o la distancia semanal como máximo un 10 % por semana (guía orientativa).
3. **Calienta 5–10 minutos:** marcha, movimientos articulares, versión suave del ejercicio. Sube la temperatura del músculo y prepara las articulaciones.
4. **Técnica antes que carga:** aprende el movimiento con poco peso; si se rompe la técnica, para.
5. **Días de descanso:** alterna días intensos y suaves; duerme suficiente.
6. **Equipo adecuado:** calzado cómodo, ropa fresca, agua; casco en bicicleta.
7. **Escucha a tu cuerpo** (ver tabla).

## Molestia vs dolor
| Molestia normal | Dolor de alarma (detente) |
|---|---|
| Ardor muscular durante el esfuerzo | Dolor agudo, punzante o repentino |
| Agujetas 24–72 h después, simétricas | Dolor en una articulación o en un punto del hueso |
| Cansancio general | Hinchazón, moretón, chasquido con dolor |
| Mejora al moverte suavemente | Empeora al moverte o no te deja apoyar |
| | Dolor de pecho, mareo, falta de aire desproporcionada |

## Estructura de una sesión
Calentamiento (5–10 min) → parte principal → vuelta a la calma (5 min de intensidad suave) → estiramientos suaves → agua.

## Lesiones frecuentes al empezar
- **Dolor en la espinilla** por aumentar de golpe la carrera.
- **Esguince de tobillo** en terrenos irregulares.
- **Dolor lumbar** por mala técnica al levantar peso.
Ante una torcedura leve: reposo relativo, hielo envuelto en un trapo 15–20 minutos, elevar la zona y volver al movimiento suave según tolerancia. Si no puedes apoyar, hay deformidad o el dolor es intenso, consulta.

## Calor
Con calor intenso, entrena en horas frescas, toma agua y baja la intensidad. Mareo, confusión o piel caliente y seca sin sudor pueden ser golpe de calor: emergencia.`,
      idea: { t: "Para empezar sin lesionarse: comenzar suave, aumentar poco a poco (≈ 10 % semanal), calentar, cuidar la técnica, descansar y distinguir la molestia normal del dolor de alarma.", ev: "probable" },
      vida: "- Quien empieza a correr conviene que alterne caminar y trotar las primeras semanas.\n- Un esguince mal cuidado se repite: volver poco a poco es clave.",
      act: { t: "Tu calentamiento de 5 minutos", seg: "amarillo", pasos: ["1 minuto de marcha en el lugar.", "1 minuto de círculos de hombros, cadera y tobillos.", "1 minuto de sentadillas suaves a media altura.", "1 minuto de zancadas cortas o pasos laterales.", "1 minuto de trote suave o saltos suaves."], obs: "Al terminar deberías sentir calor y el cuerpo más suelto, sin cansancio." },
      herr: "H3",
      mitos: [["Estirar antes del ejercicio previene todas las lesiones.", "El calentamiento activo es más útil antes; los estiramientos largos y estáticos se pueden dejar para después."], ["Si no duele, no sirve.", "El dolor agudo es una señal de alarma."]],
      err: ["Hacer demasiado el primer día.", "Seguir entrenando con un dolor agudo.", "Saltarse el calentamiento."],
      consultar: "Consulta si un dolor dura más de 1–2 semanas, si hay hinchazón, deformidad o no puedes apoyar. Detente y busca atención urgente ante dolor de pecho, desmayo o síntomas de golpe de calor.",
      ejer: [["Si esta semana caminaste 100 minutos, ¿cuánto podrías caminar la próxima según la regla del 10 %?", "Unos 110 minutos."], ["Menciona dos señales de dolor de alarma.", "Dolor agudo o repentino, dolor en una articulación o un punto del hueso, hinchazón, no poder apoyar, dolor de pecho."]],
      quiz: [
        { t: "om", p: "La regla del 10 % sugiere…", o: ["Aumentar como máximo un 10 % semanal", "Entrenar un 10 % del día", "Descansar el 10 % de las veces", "Correr 10 km el primer día"], c: 0, e: "Es una guía para progresar sin lesionarse." },
        { t: "om", p: "¿Qué es una molestia normal?", o: ["Agujetas 24–72 h después", "Dolor agudo en la rodilla", "Hinchazón del tobillo", "Dolor de pecho"], c: 0, e: "Las agujetas son normales al empezar." },
        { t: "vf", p: "El calentamiento sube la temperatura del músculo y prepara las articulaciones.", c: true, e: "Por eso reduce el riesgo de lesión." },
        { t: "om", p: "Ante dolor agudo durante un ejercicio, lo correcto es…", o: ["Detenerte", "Seguir más fuerte", "Ignorarlo", "Tomar una energética"], c: 0, e: "El dolor agudo es una señal de alarma." },
        { t: "ord", p: "Ordena la sesión segura.", o: ["Calentamiento", "Parte principal", "Vuelta a la calma", "Estiramientos suaves"], e: "Así se prepara y se recupera el cuerpo." }
      ],
      res: ["Empieza por debajo de lo que crees que puedes.", "Aumenta poco a poco (≈ 10 % semanal).", "Calienta y cuida la técnica.", "Distingue la molestia normal del dolor de alarma.", "Descansa y duerme para recuperar."]
    },
    {
      id: "9-8", e: true, t: "Taller: tu rutina de inicio de 4 semanas", d: "Diseñar una rutina realista sin gimnasio.", min: 40,
      preg: "Si tuvieras solo 20 minutos, tres veces por semana y sin gimnasio, ¿qué harías?",
      obj: ["Diseñar una rutina de 4 semanas adaptada a tu nivel.", "Combinar actividad aeróbica y de fuerza.", "Registrar y ajustar tu progreso."],
      txt: `## Principios de tu rutina
- **Frecuencia:** 3 sesiones de fuerza a la semana (con un día de descanso entre ellas) + caminata la mayoría de los días.
- **Duración:** 20–30 minutos por sesión.
- **Progresión:** cada semana sube un poco (repeticiones, tiempo o series).
- **Disfrute:** elige actividades que te gusten; la mejor rutina es la que haces.

## Ejemplo (nivel inicial)
| Semana | Sesión de fuerza (×3) | Aeróbico |
|---|---|---|
| 1 | Sentadillas a una silla 2×6 · lagartijas en la pared 2×6 · puente de glúteo 2×6 · plancha con rodillas 2×15 s | Caminar 15 min, 4 días |
| 2 | Las mismas, 2×8 | Caminar 20 min, 5 días |
| 3 | 2×10, plancha 2×20 s | Caminar 25 min, 5 días, con 3 minutos más rápidos |
| 4 | 3×10, plancha 2×25 s | Caminar 30 min, 5 días (¡150 minutos semanales!) |

Genera tu versión con la herramienta [Rutina de inicio de 4 semanas](#/herramienta/H3), que también tiene un temporizador.

## Hazla fácil de cumplir
- **Hora fija** («después de la escuela», «antes de cenar»).
- **Prepara** la ropa y el espacio desde antes.
- **Acompañante:** amigos, familia o un video de baile.
- **Regla de los 2 minutos:** si no tienes ganas, comprométete solo con 2 minutos; casi siempre sigues.

## Registro y ajuste
Marca cada sesión. Si una semana fue muy difícil, repítela. Si fue muy fácil, avanza. Al terminar las 4 semanas, llévala a tu plan de 30 días (M11).`,
      idea: { t: "Una rutina corta, progresiva y que disfrutes, combinando caminata y fuerza básica, te lleva en 4 semanas a cumplir la recomendación de los adultos.", ev: "probable" },
      vida: "- Con 3 sesiones de 20 minutos por semana y caminatas diarias se llega en un mes a los 150 minutos recomendados.\n- Hacer la rutina con un familiar ayuda a no faltar.",
      act: { t: "Genera y empieza tu rutina", seg: "amarillo", pasos: ["Abre la herramienta [Rutina de inicio de 4 semanas](#/herramienta/H3).", "Elige tu nivel y revisa la semana 1.", "Escribe en tu calendario 3 días y una hora fija.", "Haz la primera sesión hoy o mañana y márcala.", "Usa el temporizador para la plancha."], obs: "Si algo duele de forma aguda, cambia el ejercicio o detente." },
      herr: "H3",
      err: ["Diseñar una rutina demasiado ambiciosa.", "Abandonar por faltar un día: retómala al siguiente."],
      consultar: "Si tienes alguna condición de salud, embarazo o dolor persistente, adapta la rutina con un profesional.",
      ejer: [["¿Cuántos minutos de caminata semanal suma la semana 4 del ejemplo?", "30 × 5 = 150 minutos."], ["¿Qué es la regla de los 2 minutos?", "Comprometerte solo con 2 minutos cuando no tienes ganas; normalmente sigues."]],
      quiz: [
        { t: "om", p: "¿Cuántas sesiones de fuerza semanales propone la rutina?", o: ["3, con un día de descanso entre ellas", "7 seguidas", "1 al mes", "Ninguna"], c: 0, e: "El descanso permite la recuperación." },
        { t: "om", p: "Si una semana te resultó muy difícil, conviene…", o: ["Repetirla", "Saltarte dos semanas", "Abandonar", "Duplicar el esfuerzo"], c: 0, e: "Se progresa según tu respuesta." },
        { t: "vf", p: "La mejor rutina es la que realmente haces.", c: true, e: "El disfrute y la constancia son claves." },
        { t: "om", p: "Una estrategia para no faltar es…", o: ["Hora fija y acompañante", "Esperar a tener muchas ganas", "Hacerla solo cuando llueva", "No planear nada"], c: 0, e: "Los hábitos se apoyan en señales fijas." },
        { t: "om", p: "¿Qué hacer si faltas un día?", o: ["Retomar al siguiente", "Abandonar todo", "Hacer el triple", "Empezar de cero el próximo año"], c: 0, e: "Nunca dos días seguidos." }
      ],
      res: ["Combina fuerza 3 veces por semana y caminata casi diaria.", "Sesiones cortas de 20–30 minutos bastan para empezar.", "Progresa cada semana según cómo te sientas.", "Hora fija, preparación y compañía ayudan.", "Registra y ajusta; si faltas, retoma."]
    }
  ]
});
