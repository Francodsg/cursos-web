// M10. Estrés y salud mental
registrarModulo({
  id: "m10", n: 10, nivel: 4, titulo: "Estrés y salud mental", quizMin: 30, quizN: 20,
  objetivo: "Explicar qué es el estrés y qué hace en el cuerpo, distinguir la ansiedad normal de la que requiere ayuda y practicar técnicas sencillas para manejarlo.",
  vida: ["La semana de exámenes.", "Problemas familiares o con amistades.", "La presión de las redes sociales.", "La presión del trabajo o del dinero."],
  actividades: ["Practicar con la [Respiración guiada](#/simulacion/S8).", "Ver los cambios del cuerpo en [Lucha o huida](#/simulacion/S9).", "Llevar el [Registro de estrés y ánimo](#/herramienta/H4) durante 2 semanas (no es un diagnóstico)."],
  sims: ["S8", "S9"], herrs: ["H4"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %. Al terminar el Nivel 4 puedes hacer el examen opcional del nivel.",
  extra: [
    { t: "ord", p: "Ordena la respuesta de estrés.", o: ["Percibes una amenaza", "La amígdala da la alarma", "El hipotálamo activa el sistema simpático", "Las suprarrenales liberan adrenalina", "Corazón rápido y energía disponible"], e: "Así se activa la respuesta de lucha o huida en segundos.", lec: "10-2" },
    { t: "om", p: "Una amiga te dice que lleva semanas sin ganas de nada y que a veces piensa que sería mejor no existir. ¿Qué haces?", o: ["La escuchas, le dices que no está sola y la ayudas a buscar ayuda profesional o de emergencia ya", "Le dices que se le va a pasar", "Cambias de tema", "Lo publicas en redes"], c: 0, e: "Hablar de esos pensamientos y buscar ayuda inmediata salva vidas. Si hay riesgo inmediato, llamen a emergencias.", lec: "10-9" },
    { t: "diag", p: "Señala las glándulas que liberan adrenalina y cortisol.", c: "suprarrenales", e: "Las glándulas suprarrenales están encima de los riñones.", lec: "10-2" }
  ],
  lecciones: [
    {
      id: "10-1", e: true, t: "Qué es el estrés", d: "Distinguir estrés agudo útil del crónico.", min: 30,
      preg: "Antes de una presentación sientes nervios y un poco de energía extra. ¿Es eso malo?",
      obj: ["Definir estrés y estresor.", "Distinguir estrés agudo, crónico y positivo.", "Identificar tus estresores principales."],
      txt: `El **[[estrés]]** es la respuesta del cuerpo y la mente ante algo que percibimos como una exigencia o una amenaza: un **estresor**. Puede ser físico (frío, una lesión), mental (un examen) o social (una discusión).

## Tres tipos
| Tipo | Duración | Ejemplo | Efecto |
|---|---|---|---|
| Agudo | Minutos u horas | Una presentación, un partido | Útil: más energía, atención y rendimiento |
| Episódico | Días o semanas | Semana de exámenes | Manejable si hay descanso después |
| Crónico | Meses | Problemas familiares, pobreza, acoso, exceso de trabajo | Dañino si no hay recuperación |

## El estrés no es el enemigo
Un poco de estrés mejora el rendimiento (**curva de Yerkes-Dodson**): con poca activación te aburres; con la justa rindes mejor; con demasiada te bloqueas. El problema es cuando la activación es demasiado alta o **no se apaga**.

## La valoración importa
El estrés depende de cómo interpretas la situación: «Esto es una amenaza que no puedo manejar» produce más estrés que «Es un reto difícil, pero tengo recursos». En estudios, ver la activación del cuerpo como **preparación** («mi corazón late fuerte para darme energía») mejora el rendimiento.

## Señales de estrés
- **Cuerpo:** tensión, dolor de cabeza, estómago revuelto, cansancio, cambios en el sueño o el apetito.
- **Mente:** preocupación constante, dificultad para concentrarse, olvidos.
- **Emociones:** irritabilidad, ganas de llorar, sentirse abrumado.
- **Conducta:** aislarse, comer de más o de menos, más pantallas, más cafeína o alcohol.`,
      idea: { t: "El estrés agudo es útil y nos prepara; el problema es el estrés crónico que no se apaga, y cómo interpretamos la situación influye en su intensidad.", ev: "solida" },
      vida: "- Los nervios antes de un partido pueden ayudarte a jugar mejor.\n- Varios meses de discusiones en casa pueden causar dolor de cabeza, mal sueño y cansancio.",
      act: { t: "Mapa de estresores", seg: "verde", pasos: ["Escribe los 5 estresores más importantes de tu vida ahora.", "Clasifica cada uno: agudo, episódico o crónico.", "Al lado, anota si puedes cambiarlo, influir en él o solo aceptarlo.", "Marca las señales de estrés que notas en ti."], obs: "Separar lo que puedes cambiar de lo que no reduce la sensación de estar abrumado." },
      herr: "H4",
      mitos: [["Todo estrés es malo.", "El estrés agudo mejora el rendimiento; el problema es el crónico sin recuperación."]],
      err: ["Ignorar las señales del cuerpo durante meses.", "Pensar que pedir ayuda es de débiles."],
      consultar: "Si el estrés no te deja dormir, comer, estudiar o trabajar durante semanas, o te lleva a consumir alcohol u otras sustancias, busca apoyo profesional.",
      ejer: [["¿Qué es un estresor?", "Cualquier situación que percibimos como una exigencia o amenaza y que activa la respuesta de estrés."], ["¿Qué dice la curva de Yerkes-Dodson?", "Que el rendimiento mejora con una activación moderada y empeora con muy poca o demasiada."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de estrés es más dañino?", o: ["El crónico sin recuperación", "El agudo de una presentación", "Ninguno", "El de un partido"], c: 0, e: "El crónico mantiene el cuerpo en alerta." },
        { t: "vf", p: "Un poco de estrés puede mejorar el rendimiento.", c: true, e: "Es la curva de Yerkes-Dodson." },
        { t: "om", p: "Una señal física de estrés es…", o: ["Tensión muscular y dolor de cabeza", "Más sueño profundo", "Mejor digestión", "Menos pulso"], c: 0, e: "El cuerpo se tensa." },
        { t: "om", p: "Interpretar la activación como preparación…", o: ["Puede mejorar el rendimiento", "Siempre empeora", "No tiene efecto", "Causa insomnio"], c: 0, e: "La valoración influye en la respuesta." },
        { t: "mito", p: "«Todo estrés es malo para la salud.»", c: false, e: "El agudo es útil; el crónico es el problema." }
      ],
      res: ["El estrés es la respuesta ante una exigencia o amenaza.", "Hay estrés agudo, episódico y crónico.", "El agudo es útil; el crónico daña.", "La interpretación de la situación influye.", "Reconocer las señales es el primer paso."]
    },
    {
      id: "10-2", e: true, t: "Lucha o huida: adrenalina y cortisol", d: "Explicar el eje hipotálamo–hipófisis–suprarrenal y los síntomas físicos.", min: 40,
      preg: "Un perro te ladra de repente: en un segundo tu corazón se acelera y tus piernas están listas para correr. ¿Quién dio la orden?",
      obj: ["Describir la respuesta rápida (adrenalina) y la lenta (cortisol).", "Explicar el eje hipotálamo–hipófisis–suprarrenal.", "Relacionar los síntomas físicos con la respuesta de estrés."],
      txt: `## La respuesta rápida: segundos
1. Los sentidos detectan algo y la **amígdala** da la alarma (a veces antes de que lo pienses).
2. El **hipotálamo** activa el **sistema nervioso simpático**.
3. Las glándulas **suprarrenales** liberan **[[adrenalina]]** y noradrenalina.
4. Efectos: corazón rápido, respiración rápida, pupilas dilatadas, músculos tensos, glucosa disponible, digestión frenada, sudor.

## La respuesta lenta: minutos u horas — el eje HHS
1. El **hipotálamo** libera una hormona (CRH).
2. La **hipófisis** libera otra (ACTH) a la sangre.
3. Las **suprarrenales** liberan **[[cortisol]]**.
4. El cortisol mantiene la energía disponible (glucosa y grasas), frena la inflamación y funciones «no urgentes» (digestión, reproducción, algunas defensas).
5. Cuando el cortisol sube, avisa al hipotálamo para que pare (retroalimentación negativa).

## Por qué sientes lo que sientes
| Sensación | Qué la produce |
|---|---|
| Corazón acelerado | Adrenalina |
| «Nudo» o «mariposas» en el estómago | Menos sangre en el intestino, cambios en sus movimientos |
| Manos frías y sudorosas | Vasos de la piel cerrados y sudor |
| Temblor | Músculos tensos y adrenalina |
| Boca seca | Menos saliva |
| Ganas de orinar | Activación de la vejiga |
| Mente en blanco | Mucha activación; la corteza prefrontal funciona peor |

## Apagar la alarma
El **sistema parasimpático**, sobre todo el **nervio vago**, frena el corazón y reactiva la digestión. Respirar lento con la exhalación larga, el contacto con personas de confianza y el movimiento ayudan a activarlo (lección 10.6).`,
      idea: { t: "Ante una amenaza, el simpático libera adrenalina en segundos y el eje HHS libera cortisol en minutos; el parasimpático apaga la alarma.", ev: "solida" },
      vida: "- La «mente en blanco» en un examen es el efecto de una activación demasiado alta en la corteza prefrontal.\n- Después de un susto el corazón tarda unos minutos en calmarse porque la adrenalina sigue en la sangre.",
      act: { t: "Simula la alarma", seg: "verde", pasos: ["Abre [Lucha o huida](#/simulacion/S9).", "Activa la alarma y lee qué pasa en cada órgano.", "Activa la calma y compara.", "Recuerda una situación de estrés reciente y anota qué sensaciones tuviste y qué órgano las producía."], obs: "Entender las sensaciones les quita parte del miedo." },
      sim: "S9",
      mitos: [["El cortisol es la «hormona mala».", "Es necesaria para despertar, tener energía y regular la inflamación; el problema es que esté alto de forma crónica."]],
      err: ["Asustarse de las sensaciones de estrés y aumentar así la alarma.", "Pensar que la respuesta de estrés se puede eliminar: se puede regular."],
      consultar: "Si sientes con frecuencia el corazón muy acelerado sin motivo, mareo o dolor de pecho, consulta para descartar causas médicas.",
      ejer: [["¿Qué glándulas liberan adrenalina y cortisol?", "Las glándulas suprarrenales."], ["¿Qué nervio ayuda a apagar la respuesta de estrés?", "El nervio vago (sistema parasimpático)."]],
      quiz: [
        { t: "om", p: "¿Qué estructura del cerebro da la alarma ante una amenaza?", o: ["La amígdala", "El cerebelo", "La médula ósea", "El estómago"], c: 0, e: "La amígdala detecta amenazas." },
        { t: "om", p: "¿Qué hormona actúa en segundos en la respuesta de estrés?", o: ["Adrenalina", "Melatonina", "Insulina", "Hormona del crecimiento"], c: 0, e: "El cortisol tarda minutos." },
        { t: "ord", p: "Ordena el eje HHS.", o: ["Hipotálamo", "Hipófisis", "Suprarrenales", "Cortisol en la sangre"], e: "Hipotálamo → hipófisis → suprarrenales." },
        { t: "vf", p: "El «nudo en el estómago» se relaciona con menos sangre en el intestino durante el estrés.", c: true, e: "La digestión se frena." },
        { t: "om", p: "¿Qué ayuda a activar el sistema parasimpático?", o: ["Respirar lento con exhalación larga", "Una bebida energética", "Gritar", "Contener el aire mucho tiempo"], c: 0, e: "Estimula el nervio vago." }
      ],
      res: ["La amígdala da la alarma y el simpático libera adrenalina.", "El eje HHS libera cortisol en minutos.", "Las sensaciones de estrés tienen causas físicas claras.", "El cortisol es necesario; el problema es que esté alto siempre.", "El parasimpático y el nervio vago apagan la alarma."]
    },
    {
      id: "10-3", e: true, t: "Estrés crónico y el cuerpo", d: "Relacionar el estrés con sueño, digestión, inmunidad y corazón.", min: 40,
      preg: "En temporadas de mucho estrés, ¿te enfermas más, duermes peor o te duele más el estómago?",
      obj: ["Describir los efectos del estrés crónico en varios sistemas.", "Explicar la relación entre estrés y sueño.", "Identificar factores de protección."],
      txt: `Cuando la alarma no se apaga durante semanas o meses, el cortisol y el simpático se quedan activos y el cuerpo paga un precio (los científicos lo llaman **carga alostática**).

## Efectos por sistema
| Sistema | Efecto del estrés crónico |
|---|---|
| Sueño | Más dificultad para dormirse, despertares, menos sueño profundo |
| Digestivo | Acidez, colitis, cambios en el apetito, intestino irritable |
| Inmunitario | Más resfriados, heridas que tardan más en sanar, más inflamación crónica |
| Circulatorio | Presión alta, más riesgo de problemas del corazón |
| Metabolismo | Más grasa abdominal, resistencia a la insulina, antojos de dulce y grasa |
| Muscular | Tensión en cuello, hombros y mandíbula; dolores de cabeza |
| Cerebro | Peor memoria y concentración; más riesgo de ansiedad y depresión |
| Piel | Empeoran el acné, la dermatitis y la caída del cabello |

## El círculo estrés–sueño
Estrés → cortisol alto de noche → duermes mal → la amígdala reacciona más al día siguiente → más estrés. Por eso cuidar el sueño es una de las mejores herramientas contra el estrés (y al revés).

## No todo depende de ti
Muchos estresores crónicos son sociales: pobreza, violencia, discriminación, acoso escolar, cuidar a un familiar enfermo. Las técnicas personales ayudan, pero también hace falta **apoyo de otras personas e instituciones**. Pedir ayuda es una respuesta inteligente.

## Factores de protección
- Relaciones de apoyo (familia, amistades, comunidad).
- Sueño suficiente.
- Actividad física regular.
- Tiempo de descanso y ocio de verdad.
- Sentido de propósito.
- Habilidades para resolver problemas y regular emociones (lecciones 10.6 y 10.7).
- Acceso a ayuda profesional cuando hace falta.`,
      idea: { t: "El estrés crónico afecta al sueño, la digestión, las defensas, el corazón y el metabolismo; las relaciones, el sueño y el movimiento protegen.", ev: "solida" },
      vida: "- En épocas de exámenes es común tener más acné, gastritis o resfriados.\n- Cuidar a un familiar enfermo durante meses agota: también los cuidadores necesitan ayuda.",
      act: { t: "Tus factores de protección", seg: "verde", pasos: ["Escribe la lista de factores de protección de esta lección.", "Califica del 1 al 5 cómo estás en cada uno.", "Elige el más bajo y anota una acción pequeña para esta semana.", "Registra tu estrés diario en el [Registro de estrés y ánimo](#/herramienta/H4)."], obs: "Fortalecer un factor de protección suele mejorar otros." },
      herr: "H4",
      mitos: [["El estrés solo está en la mente.", "Tiene efectos físicos medibles en el corazón, las defensas, la digestión y el metabolismo."]],
      err: ["Esperar a «tener tiempo» para descansar.", "Aislarse cuando más se necesita apoyo."],
      consultar: "Consulta si el estrés crónico se acompaña de insomnio persistente, dolores frecuentes, problemas digestivos, tristeza o ansiedad que interfieren con tu vida.",
      ejer: [["Menciona tres efectos del estrés crónico en el cuerpo.", "Mal sueño, más infecciones, presión alta, grasa abdominal, problemas digestivos, tensión muscular."], ["¿Por qué el estrés y el mal sueño forman un círculo?", "Porque el estrés quita sueño y la falta de sueño hace que reacciones con más estrés."]],
      quiz: [
        { t: "om", p: "El estrés crónico se asocia con…", o: ["Más resfriados", "Mejores defensas", "Menos presión arterial", "Mejor sueño"], c: 0, e: "El cortisol alto frena algunas defensas." },
        { t: "vf", p: "El estrés y el mal sueño se alimentan mutuamente.", c: true, e: "Es un círculo que se puede romper cuidando ambos." },
        { t: "om", p: "Un factor de protección contra el estrés es…", o: ["Relaciones de apoyo", "Aislarse", "Más cafeína", "Dormir menos"], c: 0, e: "El apoyo social es uno de los más potentes." },
        { t: "om", p: "La carga alostática es…", o: ["El desgaste del cuerpo por el estrés crónico", "Una pesa del gimnasio", "Un tipo de sueño", "Una vitamina"], c: 0, e: "Es el precio de una alarma que no se apaga." },
        { t: "mito", p: "«El estrés solo está en la mente y no afecta al cuerpo.»", c: false, e: "Tiene efectos físicos claros." }
      ],
      res: ["El estrés crónico mantiene la alarma encendida.", "Afecta al sueño, la digestión, las defensas, el corazón y el metabolismo.", "Estrés y mal sueño forman un círculo.", "Muchos estresores son sociales y requieren apoyo.", "Relaciones, sueño y movimiento protegen."]
    },
    {
      id: "10-4", e: true, t: "Ansiedad: normal y cuándo pedir ayuda", d: "Reconocer señales de ansiedad que interfieren con la vida y ataques de pánico.", min: 40,
      preg: "Todos sentimos ansiedad a veces. ¿Cuándo deja de ser normal?",
      obj: ["Distinguir ansiedad normal de un trastorno de ansiedad.", "Describir qué es un ataque de pánico y qué hacer.", "Saber cuándo y dónde pedir ayuda."],
      txt: `## Ansiedad normal
La **[[ansiedad]]** es la anticipación de una amenaza futura: preocupación, tensión y activación del cuerpo. Es normal antes de un examen, una entrevista o una cita médica, y suele ayudar a prepararse.

## Cuándo puede ser un problema
Sospecha de un **trastorno de ansiedad** (que solo un profesional diagnostica) si:
- La preocupación es **desproporcionada** a la situación.
- Dura **semanas o meses**, casi todos los días.
- Es **difícil de controlar**.
- **Interfiere** con la escuela, el trabajo, las relaciones o el sueño.
- Te lleva a **evitar** muchas situaciones.

Los trastornos de ansiedad son de los problemas de salud mental más frecuentes y **tienen tratamiento eficaz**: psicoterapia (sobre todo la terapia cognitivo-conductual), y en algunos casos medicamentos indicados por un profesional.

## Ataque de pánico
Es una oleada repentina de miedo intenso que llega al máximo en minutos, con varios de estos síntomas: corazón muy acelerado, falta de aire, sensación de ahogo, dolor o presión en el pecho, mareo, temblor, sudor, hormigueo, sensación de irrealidad, miedo a perder el control o a morir.
- **No es peligroso** por sí mismo y pasa en 10–30 minutos, aunque se siente terrible.
- **Qué hacer:** recordar que es un pánico y que pasará; respirar lento con la exhalación larga; anclarte con los sentidos (5-4-3-2-1, lección 10.6); no huir de inmediato si es seguro quedarte.
- **Importante:** si es la primera vez o hay dudas (dolor de pecho, falta de aire), **busca atención médica** para descartar otras causas.

## Ansiedad y hábitos
Empeoran la ansiedad: falta de sueño, exceso de cafeína y bebidas energéticas, alcohol, evitar todo lo que da miedo, revisar constantemente redes y noticias. Ayudan: sueño, ejercicio, respiración, rutinas, hablar con alguien y exponerse poco a poco a lo que se teme.`,
      idea: { t: "La ansiedad es normal ante retos; si es desproporcionada, dura semanas e interfiere con tu vida, es motivo de consulta y tiene tratamiento eficaz.", ev: "solida" },
      vida: "- Un compañero que deja de ir a la escuela por miedo intenso a hablar en clase podría necesitar ayuda profesional.\n- Tres bebidas energéticas al día pueden empeorar la ansiedad y causar palpitaciones.",
      act: { t: "Termómetro de ansiedad", seg: "verde", pasos: ["Durante una semana, anota cada noche tu nivel de ansiedad del 0 al 10 en el [Registro de estrés y ánimo](#/herramienta/H4).", "Anota qué situaciones la subieron y qué la bajó.", "Revisa la lista de señales de cuándo pedir ayuda.", "Si marcas varias, habla con un adulto de confianza o un profesional."], obs: "Registrar ayuda a ver patrones y a explicar lo que te pasa." },
      herr: "H4",
      mitos: [["Un ataque de pánico puede matarte.", "Se siente muy mal, pero no es peligroso por sí mismo; aun así, la primera vez conviene descartar otras causas médicas."], ["La ansiedad se quita con fuerza de voluntad.", "Es una condición de salud que mejora con estrategias y, cuando hace falta, tratamiento profesional."]],
      err: ["Evitar todo lo que da ansiedad: la evitación la hace crecer.", "Usar alcohol para calmar la ansiedad."],
      consultar: "Pide ayuda si la ansiedad dura semanas, es difícil de controlar, interfiere con tu vida, tienes ataques de pánico frecuentes o evitas muchas situaciones. Ante dolor de pecho o falta de aire, busca atención médica.",
      ejer: [["Menciona tres señales de que la ansiedad puede ser un trastorno.", "Desproporcionada, dura semanas, difícil de controlar, interfiere con la vida, lleva a evitar situaciones."], ["¿Cuánto suele durar un ataque de pánico?", "Entre 10 y 30 minutos; llega al máximo en pocos minutos."]],
      quiz: [
        { t: "om", p: "¿Qué distingue un trastorno de ansiedad de la ansiedad normal?", o: ["Es desproporcionado, dura semanas e interfiere con la vida", "Ocurre antes de un examen", "Dura 5 minutos", "Ayuda a prepararse"], c: 0, e: "Solo un profesional puede diagnosticarlo." },
        { t: "vf", p: "Los trastornos de ansiedad tienen tratamiento eficaz.", c: true, e: "La terapia cognitivo-conductual tiene muy buena evidencia." },
        { t: "om", p: "Durante un ataque de pánico ayuda…", o: ["Respirar lento y anclarse con los sentidos", "Tomar una energética", "Contener la respiración", "Correr sin rumbo"], c: 0, e: "Ayuda a activar la calma." },
        { t: "mito", p: "«La ansiedad se quita solo con fuerza de voluntad.»", c: false, e: "Mejora con estrategias y, si hace falta, tratamiento." },
        { t: "om", p: "¿Qué suele empeorar la ansiedad?", o: ["Mucha cafeína y poco sueño", "Hacer ejercicio", "Respirar lento", "Hablar con alguien"], c: 0, e: "La cafeína y la falta de sueño aumentan la activación." }
      ],
      res: ["La ansiedad normal ayuda a prepararse.", "Un trastorno es desproporcionado, persistente e interfiere con la vida.", "Los ataques de pánico asustan pero pasan en minutos.", "Hay tratamientos eficaces.", "Sueño, ejercicio y menos cafeína ayudan; la evitación empeora."]
    },
    {
      id: "10-5", t: "Emociones: qué son y para qué sirven", d: "Nombrar emociones y su función; el cuerpo en cada emoción.", min: 35,
      preg: "¿Para qué sirve sentir enojo, miedo o tristeza? ¿No sería mejor sentir solo alegría?",
      obj: ["Explicar qué es una emoción y para qué sirve.", "Reconocer cómo se sienten las emociones en el cuerpo.", "Ampliar el vocabulario emocional."],
      txt: `Una **emoción** es una respuesta rápida del cerebro y del cuerpo ante algo importante para ti. Tiene tres partes: lo que **sientes**, lo que pasa en tu **cuerpo** y lo que te **impulsa a hacer**.

## Todas sirven
| Emoción | Función | En el cuerpo | Impulso |
|---|---|---|---|
| Miedo | Protegerte del peligro | Corazón rápido, tensión, frío | Huir o paralizarse |
| Enojo | Defender límites y lo que es injusto | Calor, mandíbula y puños tensos | Atacar o protestar |
| Tristeza | Procesar una pérdida, pedir apoyo | Pesadez, lágrimas, poca energía | Retirarse, buscar consuelo |
| Alegría | Repetir lo que nos hace bien, unirnos | Ligereza, sonrisa | Acercarse, compartir |
| Asco | Evitar lo dañino | Náusea, gesto de rechazo | Alejarse |
| Sorpresa | Prestar atención a lo nuevo | Ojos abiertos | Explorar |

Ninguna emoción es «mala». Lo que puede causar problemas es cómo las **expresamos** o si una emoción se queda muchísimo tiempo.

## Ponerle nombre ayuda
Estudios de imágenes del cerebro muestran que **nombrar la emoción** («estoy frustrado», no solo «estoy mal») reduce la actividad de la amígdala. Tener un vocabulario amplio (frustrado, decepcionado, nervioso, avergonzado, orgulloso, aliviado…) ayuda a regularlas.

## Regular, no reprimir
- **Reprimir** (fingir que no sientes) suele aumentar la tensión.
- **Regular** es reconocer la emoción, entender qué te dice y elegir qué hacer: respirar, hablar, moverte, posponer una respuesta, resolver el problema.

## El cuerpo influye en las emociones
Con hambre, sueño o dolor las emociones son más intensas. Antes de una conversación difícil: come, duerme y respira.`,
      idea: { t: "Todas las emociones tienen una función; nombrarlas con precisión y regularlas (no reprimirlas) ayuda a manejarlas.", ev: "probable" },
      vida: "- Muchas peleas ocurren cuando alguien tiene hambre o sueño.\n- Decir «me siento frustrado porque no entendí la tarea» abre más soluciones que «todo me sale mal».",
      act: { t: "Escáner emocional", seg: "verde", pasos: ["Tres veces al día, detente 1 minuto.", "Pregúntate: ¿qué siento? Ponle un nombre preciso.", "¿Dónde lo siento en el cuerpo?", "¿Qué me impulsa a hacer y qué quiero hacer?"], obs: "Con la práctica, se vuelve más fácil reconocer emociones antes de que sean muy intensas." },
      mitos: [["Hay emociones buenas y malas.", "Todas tienen una función; importa cómo las expresamos."], ["Llorar es de débiles.", "Llorar es una forma natural de procesar emociones y pedir apoyo."]],
      err: ["Tomar decisiones importantes en el pico de una emoción.", "Reprimir siempre lo que sientes."],
      consultar: "Consulta si una emoción como la tristeza, el enojo o el miedo es muy intensa casi todos los días, durante semanas, o te lleva a hacerte daño o a dañar a otros.",
      ejer: [["¿Cuál es la función del miedo?", "Protegernos del peligro."], ["¿Por qué ayuda nombrar la emoción con precisión?", "Porque reduce la actividad de la amígdala y facilita elegir qué hacer."]],
      quiz: [
        { t: "rel", p: "Relaciona cada emoción con su función.", pares: [["Miedo", "Protegerte del peligro"], ["Tristeza", "Procesar una pérdida"], ["Enojo", "Defender límites"]], e: "Todas las emociones tienen una función." },
        { t: "vf", p: "Nombrar la emoción puede reducir la actividad de la amígdala.", c: true, e: "Poner palabras ayuda a regular." },
        { t: "om", p: "Regular una emoción significa…", o: ["Reconocerla y elegir qué hacer", "Fingir que no existe", "Explotar siempre", "Ignorar el cuerpo"], c: 0, e: "No es reprimir." },
        { t: "mito", p: "«Hay emociones buenas y emociones malas.»", c: false, e: "Todas cumplen una función." },
        { t: "om", p: "Las emociones suelen ser más intensas cuando…", o: ["Tienes hambre o sueño", "Acabas de dormir bien", "Estás tranquilo", "Respiras lento"], c: 0, e: "El cuerpo influye en las emociones." }
      ],
      res: ["Una emoción tiene parte sentida, corporal y un impulso.", "Todas las emociones tienen función.", "Nombrarlas con precisión ayuda a regularlas.", "Regular no es reprimir.", "El hambre, el sueño y el dolor intensifican las emociones."]
    },
    {
      id: "10-6", e: true, t: "Respiración y relajación", d: "Practicar respiración lenta, relajación muscular progresiva y anclaje 5-4-3-2-1.", min: 40,
      preg: "¿Puedes calmar tu corazón solo cambiando cómo respiras?",
      obj: ["Practicar tres técnicas de respiración.", "Aplicar la relajación muscular progresiva.", "Usar el anclaje 5-4-3-2-1 ante ansiedad intensa."],
      txt: `## Por qué funciona
Al **exhalar**, el nervio vago frena un poco el corazón; al inhalar, el corazón se acelera un poco. Si haces la exhalación **más larga** que la inhalación y respiras lento (unas 5–6 respiraciones por minuto), predomina el freno: baja el pulso y la sensación de alarma.

## Técnicas de respiración
1. **Respiración lenta 4-6:** inhala por la nariz 4 segundos, exhala por la boca o la nariz 6 segundos. 2–5 minutos.
2. **Suspiro doble:** dos inhalaciones seguidas por la nariz (una larga y otra corta para «llenar») y una exhalación larga por la boca. Repite 3–5 veces. Útil para calmarse rápido.
3. **Respiración en caja 4-4-4-4:** inhala 4, sostén 4, exhala 4, sostén 4. Útil para concentrarse.
4. **Respiración abdominal:** una mano en el pecho y otra en el abdomen; al inhalar, que se mueva más la del abdomen.

Practícalas con la [Respiración guiada](#/simulacion/S8). Si te mareas, vuelve a respirar normal.

## Relajación muscular progresiva
Tensa un grupo muscular 5 segundos y suéltalo 15 segundos, notando la diferencia: manos, brazos, hombros, cara, abdomen, piernas y pies. Ayuda a notar y soltar la tensión que el estrés acumula. Muy útil antes de dormir.

## Anclaje 5-4-3-2-1
Para la ansiedad intensa o el pánico, trae la atención al presente nombrando:
- **5** cosas que ves,
- **4** que puedes tocar,
- **3** que oyes,
- **2** que hueles,
- **1** que saboreas.

## Practicar en calma
Estas técnicas funcionan mejor si las practicas cuando estás tranquilo, para que en un momento de estrés salgan casi solas. 5 minutos al día bastan.`,
      idea: { t: "Respirar lento con la exhalación más larga activa el freno del corazón; la relajación muscular y el anclaje 5-4-3-2-1 ayudan a bajar la alarma.", ev: "solida" },
      vida: "- Antes de entrar a un examen, un minuto de respiración 4-6 puede bajar los nervios.\n- La relajación muscular en la cama ayuda a dormir cuando estás tenso.",
      act: { t: "Práctica guiada de 5 minutos", seg: "verde", pasos: ["Abre la [Respiración guiada](#/simulacion/S8).", "Tómate el pulso antes.", "Haz 2 minutos de respiración lenta 4-6.", "Haz 3 suspiros dobles.", "Tómate el pulso después y anota cómo te sientes."], obs: "Muchas personas notan el pulso más bajo y los hombros más sueltos." },
      sim: "S8",
      mitos: [["Respirar hondo muy rápido calma la ansiedad.", "Respirar rápido y profundo puede causar mareo y hormigueo; lo que calma es respirar lento con exhalación larga."]],
      err: ["Intentar la técnica por primera vez en medio de un ataque de pánico.", "Forzar la respiración hasta marearse."],
      consultar: "Si tienes ansiedad intensa o frecuente, estas técnicas ayudan pero no sustituyen la atención profesional.",
      ejer: [["¿Qué parte de la respiración frena el corazón?", "La exhalación."], ["Describe el anclaje 5-4-3-2-1.", "Nombrar 5 cosas que ves, 4 que tocas, 3 que oyes, 2 que hueles y 1 que saboreas."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de respiración calma más?", o: ["Lenta con exhalación larga", "Rápida y profunda", "Contener el aire mucho tiempo", "Respirar solo por la boca muy rápido"], c: 0, e: "Activa el nervio vago." },
        { t: "om", p: "En la relajación muscular progresiva…", o: ["Tensas y sueltas grupos musculares", "Corres rápido", "Contienes la respiración", "Tomas café"], c: 0, e: "Ayuda a notar y soltar la tensión." },
        { t: "vf", p: "Conviene practicar las técnicas en calma para usarlas en momentos de estrés.", c: true, e: "Así salen casi solas." },
        { t: "ord", p: "Ordena el anclaje 5-4-3-2-1.", o: ["5 cosas que ves", "4 que tocas", "3 que oyes", "2 que hueles", "1 que saboreas"], e: "Trae la atención al presente." },
        { t: "mito", p: "«Respirar hondo y rápido es lo mejor para calmarse.»", c: false, e: "Puede causar mareo; lo que calma es respirar lento." }
      ],
      res: ["La exhalación larga activa el freno del corazón.", "Técnicas: 4-6, suspiro doble, caja y abdominal.", "La relajación muscular progresiva suelta la tensión.", "El anclaje 5-4-3-2-1 ayuda en la ansiedad intensa.", "Practicar en calma hace que funcionen en el estrés."]
    },
    {
      id: "10-7", t: "Pensamientos y preocupaciones", d: "Aplicar la técnica de preguntar al pensamiento y resolución de problemas en 5 pasos.", min: 35,
      preg: "«Voy a reprobar y todo va a salir mal». ¿Ese pensamiento es un hecho o una predicción?",
      obj: ["Reconocer trampas frecuentes del pensamiento.", "Cuestionar un pensamiento con preguntas.", "Aplicar la resolución de problemas en 5 pasos."],
      txt: `Los pensamientos influyen en las emociones y en el cuerpo. Un mismo evento («el profesor no me saludó») produce emociones distintas según lo que pienses («le caigo mal» vs «estaba distraído»).

## Trampas frecuentes del pensamiento
| Trampa | Ejemplo |
|---|---|
| Catastrofizar | «Si repruebo, mi vida está arruinada» |
| Todo o nada | «Si no es perfecto, es un fracaso» |
| Leer la mente | «Seguro piensan que soy tonto» |
| Adivinar el futuro | «Me va a salir mal» |
| Generalizar | «Siempre me pasa lo mismo» |
| Filtrar | Ver solo lo negativo y olvidar lo positivo |

## Preguntar al pensamiento
1. ¿Qué evidencia tengo a favor y en contra?
2. ¿Hay otra forma de verlo?
3. ¿Qué le diría a un amigo que pensara esto?
4. Si pasara lo peor, ¿qué podría hacer?
5. ¿Cuál es el resultado más probable?
El objetivo no es pensar «todo es maravilloso», sino un pensamiento **más realista y útil**.

## Resolución de problemas en 5 pasos
1. **Define el problema** con precisión («tengo 3 exámenes la próxima semana y no he empezado»).
2. **Lista opciones** sin juzgarlas.
3. **Evalúa** pros y contras de cada una.
4. **Elige y planea** el primer paso concreto.
5. **Revisa** cómo salió y ajusta.

## Tiempo para preocuparse
Si las preocupaciones te invaden todo el día, prueba agendar **15 minutos de preocupación** a la misma hora (no antes de dormir): anota todo y busca soluciones. Fuera de ese horario, cuando aparezca una preocupación, apúntala para «su hora».`,
      idea: { t: "Los pensamientos influyen en las emociones; cuestionarlos con preguntas y resolver problemas paso a paso reduce la preocupación.", ev: "solida" },
      vida: "- Pensar «todos me están viendo» antes de hablar en clase aumenta los nervios; «algunos están atentos, otros en sus cosas» los baja.\n- Dividir «tengo demasiada tarea» en pasos concretos reduce el agobio.",
      act: { t: "Registro de un pensamiento", seg: "verde", pasos: ["Recuerda una situación reciente que te preocupó.", "Escribe el pensamiento automático que tuviste.", "Identifica la trampa (catastrofizar, leer la mente…).", "Responde las 5 preguntas.", "Escribe un pensamiento más realista y nota cómo cambia la emoción (0–10)."], obs: "La emoción suele bajar varios puntos." },
      mitos: [["Pensar positivo resuelve todo.", "Lo útil es pensar de forma realista y actuar; el pensamiento positivo forzado no funciona."]],
      err: ["Discutir con tus pensamientos todo el día: mejor anotarlos y revisarlos en un momento fijo.", "Quedarse en la preocupación sin pasar a un primer paso."],
      consultar: "Si las preocupaciones o los pensamientos negativos son constantes y no te dejan funcionar, la terapia cognitivo-conductual enseña estas herramientas con apoyo profesional.",
      ejer: [["¿Qué trampa es «si no saco 10, soy un fracaso»?", "Todo o nada."], ["Menciona los 5 pasos de la resolución de problemas.", "Definir el problema, listar opciones, evaluarlas, elegir y planear, revisar."]],
      quiz: [
        { t: "om", p: "«Seguro todos piensan que soy aburrido» es un ejemplo de…", o: ["Leer la mente", "Resolver problemas", "Pensamiento realista", "Respiración"], c: 0, e: "Supones lo que piensan otros sin evidencia." },
        { t: "om", p: "El primer paso para resolver un problema es…", o: ["Definirlo con precisión", "Preocuparse más", "Ignorarlo", "Pedir que otro lo resuelva"], c: 0, e: "Un problema bien definido es más fácil de resolver." },
        { t: "vf", p: "El objetivo de cuestionar un pensamiento es tener uno más realista y útil.", c: true, e: "No se trata de pensar que todo es maravilloso." },
        { t: "om", p: "Una pregunta útil para cuestionar un pensamiento es…", o: ["¿Qué le diría a un amigo?", "¿Por qué soy así?", "¿Por qué siempre me pasa?", "¿Quién tiene la culpa?"], c: 0, e: "Solemos ser más amables con otros." },
        { t: "mito", p: "«Pensar positivo resuelve cualquier problema.»", c: false, e: "Lo útil es pensar de forma realista y actuar." }
      ],
      res: ["Los pensamientos influyen en las emociones y el cuerpo.", "Hay trampas frecuentes como catastrofizar o leer la mente.", "Cuestiona los pensamientos con preguntas.", "Resuelve problemas en 5 pasos.", "Agenda un tiempo para las preocupaciones."]
    },
    {
      id: "10-8", t: "Conexión social, naturaleza y descanso mental", d: "Explicar por qué las relaciones y el tiempo al aire libre protegen.", min: 30,
      preg: "¿Por qué una plática con un buen amigo puede hacerte sentir mejor que cualquier técnica?",
      obj: ["Explicar el efecto protector de las relaciones.", "Describir los beneficios del contacto con la naturaleza.", "Planear descansos mentales reales."],
      txt: `## Relaciones: el factor más potente
Un estudio de Harvard que siguió a cientos de personas durante más de 80 años encontró que la **calidad de las relaciones** fue uno de los mejores predictores de salud y felicidad en la vejez. La soledad crónica se asocia con más riesgo de enfermedades del corazón, depresión y peor sueño.
- El contacto con personas de confianza activa el parasimpático y libera **oxitocina**, que reduce la respuesta de estrés.
- No se trata de tener muchos amigos, sino **algunas relaciones de calidad**.
- Ayudar a otros (voluntariado, apoyar a un amigo) también mejora el ánimo.

## Naturaleza
Pasar tiempo en parques, jardines, playas o montañas se asocia con menos estrés y mejor ánimo. Además combina luz natural (reloj), movimiento y descanso de pantallas. Incluso **20 minutos** en un parque o ver árboles por la ventana ayudan.

## Descanso mental de verdad
No todo «descanso» descansa. Revisar redes sociales mantiene al cerebro procesando información y comparándose.
| Descansa más | Descansa menos |
|---|---|
| Caminar sin el celular | Desplazarse sin fin en redes |
| Conversar cara a cara | Leer comentarios y discusiones |
| Música, arte, manualidades | Noticias alarmantes una y otra vez |
| Jugar, hacer deporte | Revisar notificaciones cada minuto |
| No hacer nada unos minutos | Multitarea constante |

## Redes sociales
Pueden conectar, pero también aumentan la comparación, el miedo a perderse algo y la exposición a acoso. Señales de alerta: te sientes peor después de usarlas, pierdes sueño, te comparas mucho. Ajusta: silencia cuentas que te hacen sentir mal, pon horarios, desactiva notificaciones (M11).`,
      idea: { t: "Las relaciones de calidad, el contacto con la naturaleza y el descanso sin pantallas protegen la salud mental y reducen el estrés.", ev: "solida" },
      vida: "- Una caminata con un amigo en un parque combina tres protectores: relación, naturaleza y movimiento.\n- Desplazarte en redes antes de dormir no es descanso: tu cerebro sigue activo.",
      act: { t: "Plan de conexión semanal", seg: "verde", pasos: ["Escribe 3 personas con las que te sientes bien.", "Planea un contacto cara a cara (o una llamada) con una de ellas esta semana.", "Planea 20 minutos al aire libre, sin celular.", "Anota cómo te sentiste antes y después."], obs: "Pequeños contactos frecuentes suman mucho." },
      mitos: [["Estar en redes sociales es lo mismo que convivir.", "El contacto cara a cara tiene efectos más fuertes en el estrés y el ánimo."]],
      err: ["Aislarse en épocas difíciles.", "Confundir el desplazamiento en redes con descanso."],
      consultar: "Si te sientes solo la mayor parte del tiempo, o si sufres acoso en línea o en persona, habla con alguien de confianza y busca apoyo profesional o institucional.",
      ejer: [["¿Qué hormona liberada en el contacto social reduce el estrés?", "La oxitocina."], ["Menciona dos formas de descanso mental real.", "Caminar sin celular, conversar cara a cara, música, arte, deporte, no hacer nada unos minutos."]],
      quiz: [
        { t: "om", p: "Según estudios de largo plazo, un gran predictor de salud y felicidad es…", o: ["La calidad de las relaciones", "Tener muchos seguidores", "El celular más nuevo", "Comer solo"], c: 0, e: "Las relaciones de calidad protegen." },
        { t: "vf", p: "Unos 20 minutos en un parque pueden reducir el estrés.", c: true, e: "La naturaleza suma luz, movimiento y descanso de pantallas." },
        { t: "om", p: "¿Qué actividad descansa más la mente?", o: ["Caminar sin el celular", "Leer discusiones en redes", "Revisar notificaciones cada minuto", "Ver noticias alarmantes"], c: 0, e: "Reduce la estimulación." },
        { t: "om", p: "Una señal de alerta en el uso de redes es…", o: ["Sentirte peor después de usarlas", "Usarlas 5 minutos al día", "Hablar con amigos", "Aprender algo nuevo"], c: 0, e: "Ajusta tu uso si te pasa." },
        { t: "mito", p: "«Chatear en redes tiene el mismo efecto que convivir cara a cara.»", c: false, e: "El contacto cara a cara tiene efectos más fuertes." }
      ],
      res: ["Las relaciones de calidad protegen la salud.", "La soledad crónica es un factor de riesgo.", "La naturaleza reduce el estrés.", "No todo descanso descansa: las redes no suelen hacerlo.", "Ajusta las redes si te hacen sentir peor."]
    },
    {
      id: "10-9", e: true, t: "Pedir ayuda", d: "Saber con quién hablar, cómo pedir ayuda y qué hacer en una crisis.", min: 30,
      preg: "Si un día te sientes tan mal que no sabes qué hacer, ¿a quién llamarías?",
      obj: ["Identificar a quién pedir ayuda en distintas situaciones.", "Saber cómo pedir ayuda con palabras concretas.", "Saber qué hacer ante una crisis o pensamientos de hacerse daño."],
      txt: `Pedir ayuda es una **habilidad**, no una debilidad. Las personas que piden ayuda a tiempo se recuperan mejor.

## Tu red de ayuda
| Nivel | Quién | Cuándo |
|---|---|---|
| 1 | Personas de confianza: familia, amistades, pareja, docentes, orientadores, líderes de tu comunidad | Cuando algo te preocupa o te sientes mal |
| 2 | Profesionales: médico general, psicólogo, psiquiatra, trabajador social, servicios de la escuela o del trabajo | Cuando el malestar dura semanas o interfiere con tu vida |
| 3 | Líneas de ayuda en crisis (la mayoría de los países tiene una línea gratuita de salud mental o prevención del suicidio) | Cuando sientes que no puedes más |
| 4 | Emergencias: **911** (gran parte de América) o **112** (Europa), o urgencias de un hospital | Riesgo inmediato para ti o para otra persona |

Busca y guarda **hoy** el número de la línea de salud mental de tu país (ve a [Pedir ayuda](#/pedir-ayuda)).

## Cómo pedir ayuda
No hace falta tener las palabras perfectas:
- «Últimamente no me siento bien y quería hablar con alguien.»
- «Llevo semanas durmiendo mal y estoy muy ansioso. ¿Me puedes ayudar a buscar a un profesional?»
- «Estoy pasando por algo difícil y no sé qué hacer.»

## Si alguien te pide ayuda
1. **Escucha** sin juzgar ni minimizar («no es para tanto»).
2. **Pregunta** directamente si piensa en hacerse daño: preguntar **no** pone la idea en su cabeza y puede salvar una vida.
3. **No guardes el secreto** si hay riesgo: busca a un adulto o profesional.
4. **Acompaña** a buscar ayuda.
5. Si hay riesgo inmediato, **llama a emergencias** y no la dejes sola.

## Señales de alerta de riesgo
Hablar de querer morir o de no tener razones para vivir, despedirse, regalar sus cosas, buscar formas de hacerse daño, aislarse mucho, cambios bruscos de conducta, consumo de alcohol o drogas para escapar.

!> Si tienes pensamientos de hacerte daño o de quitarte la vida, no estás solo: habla ahora con alguien de confianza, llama a la línea de ayuda de tu país o al 911 / 112, o acude a urgencias.`,
      idea: { t: "Pedir ayuda es una habilidad; ten identificadas a tus personas de confianza, a profesionales, la línea de ayuda de tu país y el número de emergencias.", ev: "solida" },
      vida: "- Un orientador escolar puede ayudarte a encontrar atención psicológica gratuita o de bajo costo.\n- Muchos trabajos tienen programas de apoyo emocional para sus empleados.",
      act: { t: "Tu tarjeta de ayuda", seg: "verde", pasos: ["Escribe 3 personas de confianza con su teléfono.", "Busca un profesional o servicio de salud mental cercano.", "Busca la línea de ayuda en salud mental de tu país.", "Anota el número de emergencias (911 o 112).", "Guarda todo en tu celular y en un papel."], obs: "Ojalá nunca la necesites, pero tenerla lista es cuidarte." },
      mitos: [["Preguntar a alguien si piensa en suicidarse le da la idea.", "Preguntar directamente no aumenta el riesgo y puede abrir la puerta a la ayuda."], ["Ir al psicólogo es solo para personas «locas».", "Es para cualquier persona que quiera sentirse mejor o atraviesa una situación difícil."]],
      err: ["Esperar a estar muy mal para pedir ayuda.", "Guardar el secreto de un amigo en riesgo."],
      consultar: "Busca ayuda profesional si la tristeza, la ansiedad o el estrés duran semanas o te impiden funcionar. Ante pensamientos de hacerte daño, pide ayuda ahora mismo.",
      ejer: [["¿Qué número de emergencias se usa en gran parte de América? ¿Y en Europa?", "911 en gran parte de América y 112 en Europa."], ["¿Preguntar a alguien si piensa en hacerse daño le da la idea?", "No; preguntar directamente puede ayudar a que pida ayuda."]],
      quiz: [
        { t: "om", p: "Si un amigo te dice que piensa en hacerse daño, lo correcto es…", o: ["Escucharlo y buscar ayuda, sin guardar el secreto", "Cambiar de tema", "Guardar el secreto siempre", "Decirle que exagera"], c: 0, e: "Si hay riesgo, busca a un adulto o profesional." },
        { t: "vf", p: "Preguntar directamente a alguien si piensa en suicidarse aumenta el riesgo.", c: false, e: "No lo aumenta y puede salvar una vida." },
        { t: "om", p: "Ante un riesgo inmediato para la vida…", o: ["Llamar a emergencias (911 o 112)", "Esperar al día siguiente", "Publicarlo en redes", "No hacer nada"], c: 0, e: "Es una emergencia." },
        { t: "mito", p: "«Pedir ayuda es de personas débiles.»", c: false, e: "Es una habilidad que mejora la recuperación." },
        { t: "om", p: "Una forma sencilla de pedir ayuda es decir…", o: ["«No me siento bien y quería hablar con alguien»", "Nada, para no molestar", "«Estoy bien» aunque no sea cierto", "Gritar"], c: 0, e: "No hacen falta palabras perfectas." }
      ],
      res: ["Pedir ayuda es una habilidad.", "Tu red: personas de confianza, profesionales, líneas de ayuda y emergencias.", "No hacen falta palabras perfectas para pedir ayuda.", "Si alguien está en riesgo, escucha, pregunta y no guardes el secreto.", "Ante riesgo inmediato: 911 / 112 o urgencias."]
    }
  ]
});
