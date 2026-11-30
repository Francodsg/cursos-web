// M8. Cafeína y estimulantes
registrarModulo({
  id: "m8", n: 8, nivel: 3, titulo: "Cafeína y estimulantes", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo actúa la cafeína, por qué da energía y luego cansancio, y usar los estimulantes con criterio.",
  vida: ["El café de las 17:00 y el insomnio de la noche.", "La lata de bebida energética antes del examen.", "El dolor de cabeza del fin de semana cuando no tomas tu café de siempre."],
  actividades: ["Simular tu día en [Cafeína en sangre a lo largo del día](#/simulacion/S7).", "Sumar tu cafeína con el [Contador de cafeína del día](#/calculadora/C4).", "🟢 Experimento personal: sin cafeína después de las 14:00 durante 5 días, anotando el sueño."],
  sims: ["S7"], calcs: ["C4"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %. Al terminar el Nivel 3 puedes hacer el examen opcional del nivel.",
  extra: [
    { t: "om", p: "Si la vida media de la cafeína es de 5 h y tomas 200 mg a las 15:00, ¿cuánto queda a las 20:00?", o: ["Unos 100 mg", "0 mg", "200 mg", "400 mg"], c: 0, e: "Tras una vida media queda la mitad: 100 mg. A las 01:00 todavía quedarían unos 50 mg.", lec: "8-3" },
    { t: "rel", p: "Relaciona cada bebida con su cafeína aproximada.", pares: [["Café de filtro (240 mL)", "≈ 95 mg"], ["Té verde (240 mL)", "≈ 28 mg"], ["Lata de cola (355 mL)", "≈ 34 mg"], ["Bebida energética grande (473 mL)", "≈ 160 mg"]], e: "Las cantidades varían por marca y preparación.", lec: "8-4" },
    { t: "vf", p: "Mezclar bebidas energéticas con alcohol es más seguro que tomar solo alcohol.", c: false, e: "La cafeína tapa la sensación de embriaguez y lleva a beber más y a tomar más riesgos.", lec: "8-5" }
  ],
  lecciones: [
    {
      id: "8-1", t: "Qué es la cafeína y dónde está", d: "Identificar fuentes: café, té, mate, cola, chocolate, bebidas energéticas, medicamentos.", min: 30,
      preg: "La cafeína es la sustancia psicoactiva más consumida del mundo. ¿Sabes en cuántos productos de tu casa está?",
      obj: ["Definir la cafeína.", "Identificar las principales fuentes de cafeína.", "Reconocer fuentes escondidas."],
      txt: `La **[[cafeína]]** es una sustancia natural que producen algunas plantas (café, té, cacao, guaraná, yerba mate, cola) para defenderse de los insectos. En las personas es un **estimulante** del sistema nervioso central. Cerca del 80–90 % de los adultos del mundo la consume a diario de alguna forma.

## Dónde está
| Fuente | Cafeína aproximada |
|---|---|
| Café de filtro o de olla (240 mL) | 80–120 mg |
| Espresso (30 mL) | 60–65 mg |
| Café soluble (240 mL) | 60 mg |
| Té negro (240 mL) | 40–50 mg |
| Té verde (240 mL) | 25–30 mg |
| Mate (un termo cebado, ~500 mL) | 80–180 mg |
| Refresco de cola (355 mL) | 30–40 mg |
| Bebida energética (250 mL) | 75–80 mg |
| Bebida energética grande (473–500 mL) | 150–200 mg |
| Chocolate oscuro (30 g) | 20–25 mg |
| Algunos analgésicos y antigripales | 30–65 mg por tableta |
| «Preentrenos» y pastillas de cafeína | 150–300 mg o más |

## Fuentes escondidas
Bebidas de café embotelladas, tés fríos, algunos helados de café, productos con **guaraná** (que contiene cafeína) y suplementos «quemagrasa». Lee las etiquetas: en varios países existe el sello «CONTIENE CAFEÍNA – EVITAR EN NIÑOS».

## ¿El descafeinado tiene cafeína?
Un poco: 2–15 mg por taza.`,
      idea: { t: "La cafeína es un estimulante natural presente en café, té, mate, cola, chocolate, bebidas energéticas y algunos medicamentos; las cantidades varían mucho.", ev: "solida" },
      vida: "- Un estudiante que toma un café en la mañana, una cola en la comida y una energética en la tarde suma más de 300 mg.\n- Un antigripal con cafeína tomado de noche puede quitarte el sueño.",
      act: { t: "Inventario de cafeína", seg: "verde", pasos: ["Busca en tu casa todos los productos que puedan tener cafeína.", "Revisa la etiqueta de cada uno.", "Haz una lista con los mg por porción.", "Suma lo que tomaste ayer con el [Contador de cafeína](#/calculadora/C4)."], obs: "Fíjate si algún medicamento contiene cafeína." },
      calc: "C4",
      mitos: [["El té no tiene cafeína.", "El té negro y el verde tienen cafeína, aunque menos que el café; las infusiones de hierbas (manzanilla, menta) no."]],
      err: ["Olvidar contar los refrescos de cola y los medicamentos.", "Pensar que el descafeinado no tiene nada."],
      ejer: [["¿Por qué las plantas producen cafeína?", "Como defensa natural contra los insectos."], ["Un café de 95 mg y dos colas de 34 mg, ¿cuánto suman?", "95 + 68 = 163 mg."]],
      quiz: [
        { t: "om", p: "¿Qué bebida suele tener más cafeína por porción?", o: ["Bebida energética grande", "Té verde", "Chocolate caliente", "Agua"], c: 0, e: "Puede tener 150–200 mg." },
        { t: "vf", p: "Algunos medicamentos para el resfriado contienen cafeína.", c: true, e: "Revisa la etiqueta de los analgésicos y antigripales." },
        { t: "om", p: "El guaraná contiene…", o: ["Cafeína", "Vitamina C pura", "Melatonina", "Hierro"], c: 0, e: "Es una fuente natural de cafeína." },
        { t: "om", p: "¿Cuánta cafeína tiene aproximadamente un café de filtro de 240 mL?", o: ["≈ 95 mg", "≈ 5 mg", "≈ 500 mg", "0 mg"], c: 0, e: "Entre 80 y 120 mg según la preparación." },
        { t: "mito", p: "«El café descafeinado no tiene nada de cafeína.»", c: false, e: "Tiene una pequeña cantidad: 2–15 mg." }
      ],
      res: ["La cafeína es un estimulante natural de algunas plantas.", "Está en café, té, mate, cola, chocolate y bebidas energéticas.", "También en algunos medicamentos y suplementos.", "Las cantidades varían mucho; lee las etiquetas.", "El descafeinado tiene un poco."]
    },
    {
      id: "8-2", e: true, t: "Cómo funciona: bloquear la adenosina", d: "Explicar el mecanismo con el «modelo de la cerradura».", min: 40,
      preg: "La cafeína no te da energía como la comida. Entonces, ¿por qué te sientes más despierto?",
      obj: ["Explicar cómo la cafeína bloquea los receptores de adenosina.", "Describir sus efectos en el cerebro y el cuerpo.", "Explicar por qué no sustituye al sueño."],
      txt: `## El modelo de la cerradura
Recuerda (lección 3.3): mientras estás despierto se acumula **[[adenosina]]**, que se une a sus receptores como una **llave en su cerradura** y frena la actividad del cerebro, aumentando la presión de sueño.

La **cafeína tiene una forma muy parecida** a la adenosina. Entra en la cerradura, pero **no la abre**: solo la tapa. Así la adenosina no puede actuar y el cerebro no recibe la señal de cansancio. La adenosina **sigue ahí**, esperando.

## Efectos en el cerebro
- Más alerta y menos sensación de cansancio.
- Mejor tiempo de reacción y atención en tareas sencillas (en dosis moderadas).
- Aumento indirecto de dopamina y adrenalina: mejor ánimo y motivación.
- En dosis altas: nerviosismo, ansiedad, temblor, dificultad para concentrarse.

## Efectos en el cuerpo
- Sube un poco el pulso y la presión arterial (más en quien no la consume habitualmente).
- Estimula el intestino (por eso algunas personas van al baño después del café).
- Aumenta ligeramente la producción de orina.
- Mejora el rendimiento en algunos deportes de resistencia.

## Cuánto tarda
- Empieza a actuar en **15–45 minutos**.
- Su efecto máximo llega en **30–60 minutos**.
- Su **vida media** es de unas **5 horas** (entre 3 y 9 o más según la persona): la mitad sigue en tu cuerpo 5 horas después (lección 8.3).

## No sustituye al sueño
La cafeína esconde el cansancio pero no cumple ninguna de las funciones del sueño: no consolida la memoria, no repara tejidos ni limpia el cerebro. Usarla para compensar dormir poco crea un ciclo: duermes mal → más café → duermes peor.`,
      idea: { t: "La cafeína tapa los receptores de adenosina: esconde el cansancio pero no lo elimina ni sustituye al sueño.", ev: "solida" },
      vida: "- Un café por la mañana puede ayudar a concentrarte; cinco cafés pueden ponerte nervioso y dificultar la concentración.\n- Después de varias noches cortas, el café ya «no hace efecto»: hay demasiada adenosina acumulada.",
      act: { t: "Dibuja la cerradura", seg: "verde", pasos: ["Dibuja un receptor como una cerradura en una neurona.", "Dibuja la adenosina como una llave que abre y «apaga» la neurona.", "Dibuja la cafeína como una llave parecida que tapa la cerradura sin abrirla.", "Explica a alguien por qué la adenosina sigue acumulándose."], obs: "Explicarlo a otra persona es una excelente forma de aprender." },
      mitos: [["El café te da energía como la comida.", "No aporta calorías (solo, sin azúcar); tapa la señal de cansancio."]],
      err: ["Usar cafeína para compensar el sueño de forma habitual.", "Tomar más cafeína cuando ya estás nervioso."],
      consultar: "Si con poca cafeína tienes palpitaciones, ansiedad intensa o dolor de pecho, evítala y consulta.",
      ejer: [["¿Por qué decimos que la cafeína «tapa» la cerradura?", "Porque ocupa el receptor de adenosina sin activarlo, impidiendo que la adenosina actúe."], ["¿Cuánto tarda en actuar la cafeína?", "Entre 15 y 45 minutos; el efecto máximo llega en 30–60 minutos."]],
      quiz: [
        { t: "om", p: "¿Qué hace la cafeína en el cerebro?", o: ["Bloquea los receptores de adenosina", "Elimina la adenosina", "Produce melatonina", "Aporta calorías al cerebro"], c: 0, e: "Ocupa la cerradura sin abrirla." },
        { t: "vf", p: "La cafeína cumple las funciones del sueño.", c: false, e: "Solo esconde el cansancio." },
        { t: "om", p: "¿Cuánto tiempo tarda en llegar al efecto máximo?", o: ["30–60 minutos", "5 segundos", "8 horas", "2 días"], c: 0, e: "Por eso el «café-siesta» funciona: actúa al despertar." },
        { t: "om", p: "En dosis altas, la cafeína puede causar…", o: ["Nerviosismo y temblor", "Sueño profundo", "Más calma", "Frío"], c: 0, e: "Hay un punto en que deja de ayudar." },
        { t: "om", p: "¿Qué pasa con la adenosina mientras actúa la cafeína?", o: ["Sigue acumulándose", "Desaparece", "Se convierte en ATP", "Sale por la piel"], c: 0, e: "Cuando la cafeína se va, el cansancio regresa." }
      ],
      res: ["La cafeína tiene forma parecida a la adenosina.", "Tapa sus receptores y esconde el cansancio.", "Mejora la alerta en dosis moderadas; en dosis altas, nerviosismo.", "Actúa en 15–45 minutos y dura horas.", "No sustituye al sueño."]
    },
    {
      id: "8-3", e: true, t: "Energía y luego cansancio", d: "Explicar vida media (~5 h), rebote de adenosina y efecto en el sueño.", min: 40,
      preg: "Te tomaste un café a las 16:00 y a las 23:00 no te puedes dormir, aunque «ya no lo sientes». ¿Por qué?",
      obj: ["Calcular cuánta cafeína queda con la vida media.", "Explicar el «choque» de cansancio al pasar el efecto.", "Describir el efecto de la cafeína en el sueño."],
      txt: `## Vida media
La **vida media** es el tiempo que tarda el cuerpo en eliminar la mitad de una sustancia. Para la cafeína es de unas **5 horas** en un adulto sano, aunque varía mucho:
- **Más larga:** embarazo (hasta 15 h al final), anticonceptivos hormonales, enfermedades del hígado, algunos medicamentos, genética.
- **Más corta:** fumar tabaco.

### Ejemplo
Café de 100 mg a las 16:00 → 50 mg a las 21:00 → 25 mg a las 2:00. A la hora de dormir sigue habiendo la cafeína de **medio café**.

## El «choque»
Cuando la cafeína se va, toda la adenosina acumulada puede actuar de golpe: llega un cansancio más fuerte. Si además la bebida tenía mucho azúcar (refresco, energética), se suma el **bajón de glucosa** (lección 6.4). Muchas personas responden con otra dosis y se forma un ciclo.

## Cafeína y sueño
Aunque te duermas, la cafeína:
- Retrasa el momento de dormirte.
- Reduce el **sueño profundo** (N3) aunque no lo notes.
- Aumenta los despertares.
En un estudio, 400 mg tomados incluso **6 horas antes de dormir** redujeron el sueño en más de una hora.

## La regla práctica
Para la mayoría de las personas: **cafeína solo en la mañana o hasta las 14:00**, y nunca en las 8 horas antes de dormir. Si eres sensible, aún más temprano.

## Sensibilidad individual
Por genética, algunas personas eliminan la cafeína rápido y otras lento. Si un café te quita el sueño aunque lo tomes al mediodía, probablemente eres de eliminación lenta.`,
      idea: { t: "La cafeína tiene una vida media de unas 5 horas: un café por la tarde sigue en tu cuerpo a la hora de dormir y reduce el sueño profundo.", ev: "solida" },
      vida: "- El café «para la sobremesa» de la cena puede estar detrás de un insomnio.\n- Una energética a las 18:00 para estudiar puede arruinar la noche y el examen del día siguiente.",
      act: { t: "Experimento de 5 días", seg: "verde", pasos: ["Abre la simulación [Cafeína en sangre](#/simulacion/S7) y pon tus bebidas habituales.", "Mira cuánta cafeína queda a tu hora de dormir.", "Durante 5 días, no tomes cafeína después de las 14:00.", "Anota en el [diario de sueño](#/herramienta/H1) cómo dormiste y compara con la semana anterior."], obs: "Muchas personas se duermen antes y despiertan más descansadas." },
      sim: "S7",
      mitos: [["Si puedo dormirme después de un café, no me afecta.", "Aunque te duermas, la cafeína reduce el sueño profundo y aumenta los despertares."]],
      err: ["Tomar café o energéticas después de las 16:00.", "Combatir el choque de cansancio con más cafeína."],
      consultar: "Si estás embarazada o tomas medicamentos, pregunta a un profesional cuánta cafeína es adecuada para ti.",
      ejer: [["Tomas 160 mg a las 18:00. ¿Cuánto queda a las 23:00 y a las 4:00?", "A las 23:00 unos 80 mg; a las 4:00 unos 40 mg."], ["¿Por qué después del efecto de la cafeína llega un cansancio fuerte?", "Porque la adenosina acumulada actúa de golpe cuando la cafeína deja los receptores."]],
      quiz: [
        { t: "om", p: "¿Cuál es la vida media aproximada de la cafeína en un adulto?", o: ["5 horas", "5 minutos", "5 días", "50 horas"], c: 0, e: "Varía entre unas 3 y 9 horas o más." },
        { t: "om", p: "¿Qué alarga la vida media de la cafeína?", o: ["El embarazo", "Fumar", "Hacer ejercicio", "Tomar agua"], c: 0, e: "Al final del embarazo puede llegar a 15 h." },
        { t: "vf", p: "La cafeína puede reducir el sueño profundo aunque te duermas.", c: true, e: "Afecta la calidad del sueño." },
        { t: "om", p: "Una regla práctica para la mayoría es…", o: ["Cafeína solo hasta las 14:00", "Cafeína antes de dormir", "Una energética de noche", "Café cada hora"], c: 0, e: "Así queda poca a la hora de dormir." },
        { t: "om", p: "200 mg a las 12:00, con vida media de 5 h, a las 22:00 quedan…", o: ["50 mg", "200 mg", "0 mg", "100 mg"], c: 0, e: "Pasaron dos vidas medias: 200 → 100 → 50." }
      ],
      res: ["La vida media de la cafeína es de unas 5 horas.", "Un café de la tarde sigue en tu cuerpo de noche.", "Al pasar el efecto llega un choque de cansancio.", "La cafeína reduce el sueño profundo.", "Regla práctica: cafeína solo hasta las 14:00."]
    },
    {
      id: "8-4", t: "Café, té y mate", d: "Comparar contenido de cafeína y otras sustancias (L-teanina, antioxidantes).", min: 30,
      preg: "¿Por qué algunas personas dicen que el té las despierta «más suave» que el café?",
      obj: ["Comparar café, té y mate.", "Describir otras sustancias que contienen.", "Elegir y preparar estas bebidas de forma saludable."],
      txt: `## Café
Además de cafeína tiene **polifenoles** (antioxidantes). En adultos, tomar de 2 a 4 tazas al día se asocia en estudios de población con algunos beneficios (menor riesgo de diabetes tipo 2 y de enfermedades del hígado), aunque esto no prueba que el café sea la causa. El problema suele estar en lo que se le agrega: azúcar, crema, jarabes. Un café frappé grande puede tener más de 50 g de azúcar.

## Té
El té verde, negro y oolong vienen de la misma planta (*Camellia sinensis*). Tienen menos cafeína que el café y contienen **L-teanina**, un aminoácido que se asocia con una sensación de alerta más tranquila (⚪ en estudio). También tienen catequinas (antioxidantes). Las **infusiones** de hierbas (manzanilla, menta, tila, hibisco) no tienen cafeína.

## Mate
La yerba mate, muy popular en Argentina, Uruguay, Paraguay y el sur de Brasil, contiene cafeína (también llamada «mateína», que es la misma molécula) y polifenoles. Un termo cebado durante la mañana puede sumar tanta cafeína como 2 cafés o más. Se recomienda no tomarlo **muy caliente**: las bebidas a más de 65 °C de forma habitual se asocian con mayor riesgo de cáncer de esófago.

## Comparación
| | Café (240 mL) | Té negro (240 mL) | Té verde (240 mL) | Mate (termo) |
|---|---|---|---|---|
| Cafeína | ≈ 95 mg | ≈ 47 mg | ≈ 28 mg | ≈ 80–180 mg |
| Extras | Polifenoles | Teaflavinas, L-teanina | Catequinas, L-teanina | Polifenoles |

## Consejos
- Mejor sin azúcar o con poca, y reducir poco a poco.
- Dejar enfriar un poco las bebidas muy calientes.
- Tomarlas por la mañana.
- No tomarlas justo con la comida si tienes poco hierro (lección 2.5).`,
      idea: { t: "Café, té y mate aportan cafeína y antioxidantes; en adultos, con moderación y sin mucha azúcar, pueden ser parte de una dieta saludable.", ev: "probable" },
      vida: "- Cambiar un frappé con jarabe por un café con leche sin azúcar ahorra varias cucharaditas de azúcar.\n- Una manzanilla en la noche es una bebida caliente sin cafeína.",
      act: { t: "Compara tu bebida favorita", seg: "verde", pasos: ["Elige tu bebida caliente favorita.", "Calcula su cafeína con el [Contador de cafeína](#/calculadora/C4).", "Calcula el azúcar que le agregas (cucharaditas × 4 g).", "Piensa una versión con menos azúcar o sin cafeína para la tarde."], obs: "El azúcar agregada suele ser el mayor problema." },
      mitos: [["La mateína es distinta de la cafeína.", "Es la misma molécula con otro nombre."], ["El té verde quema grasa.", "Su efecto en el peso es mínimo y no sustituye a los hábitos."]],
      err: ["Tomar bebidas muy calientes a diario.", "Agregar mucha azúcar o jarabes."],
      ejer: [["¿Qué aminoácido del té se asocia con una alerta más tranquila?", "La L-teanina."], ["¿Las infusiones de manzanilla tienen cafeína?", "No."]],
      quiz: [
        { t: "om", p: "¿Qué tiene menos cafeína por taza?", o: ["Té verde", "Café de filtro", "Espresso doble", "Mate en termo"], c: 0, e: "El té verde tiene unos 28 mg por taza." },
        { t: "mito", p: "«La mateína es una sustancia diferente de la cafeína.»", c: false, e: "Es la misma molécula." },
        { t: "vf", p: "Tomar bebidas muy calientes (más de 65 °C) de forma habitual se asocia con mayor riesgo de cáncer de esófago.", c: true, e: "Conviene dejarlas enfriar un poco." },
        { t: "om", p: "¿Cuál suele ser el mayor problema de las bebidas de café de cafetería?", o: ["El azúcar y los jarabes", "El agua", "La taza", "El vapor"], c: 0, e: "Pueden tener más de 50 g de azúcar." },
        { t: "om", p: "¿Qué bebida caliente no tiene cafeína?", o: ["Manzanilla", "Té negro", "Café", "Mate"], c: 0, e: "Las infusiones de hierbas no tienen cafeína." }
      ],
      res: ["El café tiene cafeína y polifenoles.", "El té tiene menos cafeína y L-teanina.", "El mate tiene cafeína (mateína) y polifenoles.", "Conviene tomarlas sin mucha azúcar ni muy calientes.", "Las infusiones de hierbas no tienen cafeína."]
    },
    {
      id: "8-5", e: true, t: "Bebidas energéticas", d: "Analizar su contenido (cafeína + azúcar) y riesgos, especialmente en adolescentes y con alcohol.", min: 35,
      preg: "Las bebidas energéticas prometen «alas» y energía extrema. ¿Qué hay realmente dentro de la lata?",
      obj: ["Analizar los ingredientes de una bebida energética.", "Explicar sus riesgos, sobre todo en adolescentes.", "Explicar por qué no deben mezclarse con alcohol."],
      txt: `## Qué contienen
| Ingrediente | Cantidad típica (lata de 473–500 mL) | Comentario |
|---|---|---|
| Cafeína | 150–200 mg (algunas más de 300) | Como 2 cafés o más |
| Azúcar | 50–60 g (≈ 13–15 cucharaditas) | Más que el límite diario recomendado |
| Taurina | 1–2 g | Aminoácido; no se ha demostrado que dé energía |
| Guaraná | Variable | Fuente extra de cafeína, a veces no se suma en la etiqueta |
| Vitaminas B | Altas | No dan energía si no tienes deficiencia |
| Versiones «sin azúcar» | Edulcorantes | Mantienen la cafeína |

## Riesgos
- **Exceso de cafeína:** palpitaciones, ansiedad, temblor, insomnio, dolor de cabeza, náuseas. En casos raros, arritmias graves, sobre todo con varias latas, ejercicio intenso, problemas cardíacos no conocidos o combinadas con otros estimulantes.
- **Azúcar:** caries, picos y bajones de glucosa, aumento de peso.
- **Sueño:** son una causa frecuente de insomnio en adolescentes.

## Adolescentes
Las sociedades de pediatría recomiendan que niños y adolescentes **no consuman bebidas energéticas**. Su cuerpo es más pequeño y su cerebro está en desarrollo; además, ya tienen el reloj retrasado (lección 3.8). Para adolescentes se suele sugerir no pasar de unos **2,5 mg de cafeína por kg de peso al día** (unos 100 mg para alguien de 40 kg), y lo ideal es menos.

## Con alcohol: no
!> Mezclar bebidas energéticas con alcohol es peligroso: la cafeína tapa la sensación de embriaguez («borracho despierto»), las personas beben más, manejan o se arriesgan más, y el corazón recibe dos estímulos opuestos.

## Alternativas para la energía
Dormir bien, agua, una colación equilibrada, una caminata de 10 minutos, luz natural o, para adultos, una taza de café por la mañana.`,
      idea: { t: "Una bebida energética grande tiene cafeína de dos cafés y más azúcar que el límite diario; no se recomiendan para menores de edad ni mezcladas con alcohol.", ev: "solida" },
      vida: "- Tomar dos latas para estudiar de noche puede dar palpitaciones, insomnio y peor rendimiento al día siguiente.\n- En fiestas, mezclar energéticas con alcohol lleva a beber de más.",
      act: { t: "Análisis de una lata", seg: "verde", pasos: ["Busca la etiqueta de una bebida energética (en tienda o en internet).", "Anota cafeína, azúcar y tamaño de la lata.", "Calcula las cucharaditas de azúcar con la [calculadora](#/calculadora/C5).", "Compara la cafeína con el límite para tu edad en el [Contador de cafeína](#/calculadora/C4)."], obs: "Muchas latas superan por sí solas el límite de azúcar y, en adolescentes, el de cafeína." },
      calc: "C4",
      mitos: [["La taurina es lo que da energía.", "La energía percibida viene de la cafeína y del azúcar."], ["Las versiones sin azúcar son seguras en cualquier cantidad.", "Mantienen la cafeína."]],
      err: ["Usar energéticas para estudiar de noche.", "Mezclarlas con alcohol.", "Tomarlas antes de un ejercicio muy intenso sin conocer tu corazón."],
      consultar: "Busca atención urgente si después de una bebida energética hay dolor de pecho, palpitaciones fuertes, desmayo o dificultad para respirar.",
      ejer: [["Una lata tiene 160 mg de cafeína. ¿Es adecuada para un adolescente de 50 kg?", "El límite orientativo sería 2,5 × 50 = 125 mg; la lata lo supera. Además, se recomienda que los adolescentes no las consuman."], ["¿Por qué es peligroso mezclar energéticas con alcohol?", "Porque la cafeína esconde la sensación de embriaguez y lleva a beber más y a tomar más riesgos."]],
      quiz: [
        { t: "om", p: "¿Cuánta azúcar puede tener una lata grande de energética?", o: ["50–60 g", "2 g", "0,5 g", "200 g"], c: 0, e: "Unas 13–15 cucharaditas." },
        { t: "vf", p: "Las sociedades de pediatría recomiendan que los adolescentes no consuman bebidas energéticas.", c: true, e: "Por la cafeína, el azúcar y su efecto en el sueño." },
        { t: "om", p: "Mezclar energéticas con alcohol…", o: ["Esconde la embriaguez y lleva a beber más", "Es más seguro", "Elimina el alcohol", "Evita la resaca"], c: 0, e: "Es una combinación peligrosa." },
        { t: "mito", p: "«La taurina es lo que da energía en estas bebidas.»", c: false, e: "La energía percibida viene de la cafeína y el azúcar." },
        { t: "om", p: "Una alternativa saludable para tener energía es…", o: ["Dormir bien y caminar 10 minutos", "Dos energéticas", "Pastillas de cafeína", "Saltarse comidas"], c: 0, e: "Los hábitos dan energía sostenida." }
      ],
      res: ["Una energética grande tiene la cafeína de dos cafés.", "Suele superar el límite diario de azúcar.", "No se recomiendan para menores de edad.", "Nunca deben mezclarse con alcohol.", "Dormir, agua, comida y movimiento dan mejor energía."]
    },
    {
      id: "8-6", e: true, t: "Tolerancia, dependencia y abstinencia", d: "Reconocer dolor de cabeza y cansancio por abstinencia; cómo reducir poco a poco.", min: 35,
      preg: "El sábado no tomaste tu café de siempre y a mediodía tenías un dolor de cabeza terrible. ¿Coincidencia?",
      obj: ["Explicar la tolerancia a la cafeína.", "Reconocer los síntomas de abstinencia.", "Planear una reducción gradual."],
      txt: `## Tolerancia
Cuando tomas cafeína a diario, el cerebro se adapta **fabricando más receptores de adenosina**. Con más cerraduras, la misma dosis tapa una proporción menor: necesitas más café para sentir el mismo efecto. Esto pasa en una o dos semanas de consumo diario.

## Dependencia física
Con tantos receptores, cuando no hay cafeína la adenosina actúa con más fuerza de lo normal. Aparece la **abstinencia**:
- Dolor de cabeza (el síntoma más común).
- Cansancio y somnolencia.
- Dificultad para concentrarse.
- Irritabilidad o ánimo bajo.
- A veces náuseas o dolores musculares.

Empieza entre **12 y 24 horas** después de la última dosis, es máxima a los **1–2 días** y dura de **2 a 9 días**. Puede aparecer incluso con solo 100 mg diarios.

## ¿Es una adicción?
La mayoría de las personas que toman café tienen dependencia física leve, no una adicción grave. Pero algunas sienten que no pueden controlar su consumo, lo usan a pesar de que les hace daño (insomnio, ansiedad, palpitaciones) o necesitan cantidades muy altas.

## Cómo reducir sin sufrir
1. Calcula tu consumo actual con el [Contador de cafeína](#/calculadora/C4).
2. Reduce un **25 % cada 4–7 días** (por ejemplo, de 4 tazas a 3, luego a 2…).
3. Mezcla café normal con descafeinado.
4. Cambia la bebida de la tarde por una sin cafeína.
5. Duerme suficiente y toma agua: el dolor de cabeza es menor.
6. Muévete y busca luz natural para tener energía.

## ¿Hay que dejar la cafeína?
No necesariamente. Para muchos adultos sanos, hasta unos 400 mg al día por la mañana es razonable. La meta es que sea una elección y no una necesidad, y que no afecte tu sueño.`,
      idea: { t: "Con el consumo diario el cerebro crea más receptores de adenosina (tolerancia); al dejarla aparecen dolor de cabeza y cansancio, que se evitan reduciendo poco a poco.", ev: "solida" },
      vida: "- El dolor de cabeza del fin de semana o de las vacaciones suele ser abstinencia de cafeína.\n- Si «necesitas» tres cafés para funcionar, probablemente tengas tolerancia y falta de sueño.",
      act: { t: "Plan de reducción (opcional)", seg: "verde", pasos: ["Calcula tu cafeína diaria.", "Si quieres reducirla, escribe un plan bajando un 25 % cada semana.", "Anota los síntomas cada día (dolor de cabeza, energía) del 1 al 5.", "Compara tu sueño al final del plan."], obs: "Los síntomas suelen ser leves si se reduce poco a poco." },
      mitos: [["La cafeína no genera dependencia.", "Genera dependencia física: por eso aparece la abstinencia."]],
      err: ["Dejar de golpe mucha cafeína antes de un día importante.", "Interpretar el dolor de abstinencia como que «necesitas» cafeína para vivir."],
      consultar: "Consulta si tienes dolores de cabeza frecuentes o intensos que no se relacionan con la cafeína, o si no logras controlar tu consumo y te causa problemas.",
      ejer: [["¿Por qué aparece la tolerancia?", "Porque el cerebro fabrica más receptores de adenosina."], ["¿Cuándo empieza la abstinencia?", "Entre 12 y 24 horas después de la última dosis."]],
      quiz: [
        { t: "om", p: "¿Cuál es el síntoma más común de abstinencia de cafeína?", o: ["Dolor de cabeza", "Fiebre", "Tos", "Hambre de sal"], c: 0, e: "Puede durar de 2 a 9 días." },
        { t: "om", p: "La tolerancia se produce porque el cerebro…", o: ["Fabrica más receptores de adenosina", "Elimina la adenosina", "Deja de producir melatonina", "Se queda sin glucosa"], c: 0, e: "Con más cerraduras, la misma dosis rinde menos." },
        { t: "vf", p: "La abstinencia puede aparecer con solo 100 mg diarios.", c: true, e: "Incluso dosis moderadas generan dependencia física." },
        { t: "om", p: "La mejor forma de reducir la cafeína es…", o: ["Poco a poco, un 25 % cada 4–7 días", "Dejarla de golpe el día del examen", "Cambiarla por bebidas energéticas", "No dormir"], c: 0, e: "Así los síntomas son leves." },
        { t: "mito", p: "«La cafeína no genera ningún tipo de dependencia.»", c: false, e: "Genera dependencia física." }
      ],
      res: ["El consumo diario crea tolerancia.", "La dependencia física causa abstinencia.", "Dolor de cabeza y cansancio son los síntomas principales.", "Reducir poco a poco evita la mayoría de los síntomas.", "La cafeína debe ser una elección, no una necesidad."]
    },
    {
      id: "8-7", t: "Otros estimulantes y límites", d: "Explicar nicotina y estimulantes sin receta (por qué no); límites orientativos.", min: 40,
      preg: "Un compañero te ofrece una «pastilla para estudiar» que le dio su primo. ¿Qué sabes de eso?",
      obj: ["Conocer los límites orientativos de cafeína.", "Explicar los efectos de la nicotina.", "Explicar los riesgos de los estimulantes sin receta."],
      txt: `## Límites orientativos de cafeína
| Grupo | Límite orientativo |
|---|---|
| Adultos sanos | Hasta **400 mg al día** (unos 4 cafés), y no más de 200 mg de una vez |
| Embarazo y lactancia | Hasta **200 mg al día** |
| Adolescentes | Unos **2,5 mg por kg al día** como máximo (unos 100 mg); lo ideal es menos y sin bebidas energéticas |
| Niños | Se recomienda evitarla |
| Personas con ansiedad, arritmias, presión alta o insomnio | Menos, según indicación profesional |

Fuentes: autoridades de seguridad alimentaria y sociedades de pediatría. Las **pastillas o polvos de cafeína pura** son peligrosos: una cucharadita de polvo puede contener una dosis tóxica.

## Nicotina
Está en el tabaco y en los vapeadores. Es un estimulante: sube el pulso y la presión y da una sensación breve de alerta y calma, seguida de deseo de otra dosis. Es **muy adictiva**, sobre todo en el cerebro adolescente. El tabaco causa cáncer, enfermedades del corazón y de los pulmones; los vapeadores también exponen a nicotina y otras sustancias que irritan los pulmones. Dejarla es difícil pero posible, y hay apoyo profesional.

## Estimulantes con receta y «pastillas para estudiar»
Medicamentos como el metilfenidato o las anfetaminas se recetan para el trastorno por déficit de atención con hiperactividad (TDAH) o la narcolepsia, con control médico. Tomarlos **sin receta**:
- No mejora el aprendizaje de forma importante en personas sin TDAH.
- Puede causar insomnio, ansiedad, falta de apetito, presión alta, arritmias y dependencia.
- Es ilegal en muchos países compartirlos o venderlos.

## Otros
- **Azúcar:** no es un estimulante como tal, pero produce un pico de energía y un bajón (M6).
- **Pantallas y redes:** no son sustancias, pero sus recompensas rápidas activan la dopamina y pueden quitar sueño (M11).

## La mejor energía
Ninguna sustancia sustituye al sueño, la comida equilibrada, el agua, el movimiento y el manejo del estrés.`,
      idea: { t: "Para adultos sanos el límite orientativo de cafeína es de 400 mg al día (200 mg en el embarazo, mucho menos en adolescentes); la nicotina y los estimulantes sin receta no son una forma segura de tener energía.", ev: "solida" },
      vida: "- Cuatro cafés de olla grandes pueden superar los 400 mg.\n- Un vapeador «de sabores» también tiene nicotina en la mayoría de los casos.",
      act: { t: "Tu tabla de límites", seg: "verde", pasos: ["Busca tu grupo en la tabla de límites.", "Calcula tu consumo diario en el [Contador de cafeína](#/calculadora/C4) con el grupo correcto.", "Si estás por encima, elige una bebida para cambiar.", "Escribe qué harías si te ofrecen una «pastilla para estudiar»."], obs: "Ten una respuesta preparada facilita decir que no." },
      calc: "C4",
      mitos: [["Los vapeadores son solo vapor de agua sin riesgos.", "Suelen contener nicotina y otras sustancias que dañan los pulmones."], ["Las pastillas para estudiar te hacen más inteligente.", "En personas sin TDAH no mejoran el aprendizaje de forma importante y tienen riesgos."]],
      err: ["Usar polvos de cafeína pura.", "Tomar medicamentos estimulantes de otra persona."],
      consultar: "Si quieres dejar el tabaco o el vapeador, o si crees que tienes dificultades de atención, busca apoyo profesional. Ante palpitaciones o dolor de pecho tras un estimulante, busca atención urgente.",
      ejer: [["¿Cuál es el límite orientativo de cafeína para un adulto sano?", "Hasta 400 mg al día."], ["¿Por qué es peligroso tomar estimulantes con receta sin indicación?", "Porque pueden causar insomnio, ansiedad, presión alta, arritmias y dependencia, y no mejoran mucho el aprendizaje en personas sin TDAH."]],
      quiz: [
        { t: "om", p: "¿Cuál es el límite orientativo de cafeína en el embarazo?", o: ["200 mg al día", "800 mg al día", "1 000 mg al día", "Sin límite"], c: 0, e: "La vida media se alarga mucho en el embarazo." },
        { t: "om", p: "La nicotina es…", o: ["Un estimulante muy adictivo", "Una vitamina", "Un relajante sin riesgos", "Un nutriente"], c: 0, e: "Es especialmente adictiva en adolescentes." },
        { t: "vf", p: "Las pastillas o polvos de cafeína pura pueden contener dosis tóxicas.", c: true, e: "Una cucharadita de polvo puede ser peligrosa." },
        { t: "mito", p: "«Las pastillas para estudiar te hacen más inteligente.»", c: false, e: "No mejoran mucho el aprendizaje y tienen riesgos." },
        { t: "om", p: "¿Cuál es la mejor fuente de energía sostenida?", o: ["Sueño, comida, agua, movimiento y manejo del estrés", "Bebidas energéticas", "Nicotina", "Polvos de cafeína"], c: 0, e: "Ninguna sustancia sustituye a los hábitos." }
      ],
      res: ["Adultos sanos: hasta 400 mg de cafeína al día.", "Embarazo: hasta 200 mg; adolescentes: mucho menos.", "La nicotina es muy adictiva y daña la salud.", "Los estimulantes sin receta son peligrosos.", "Los hábitos son la mejor energía."]
    }
  ]
});
