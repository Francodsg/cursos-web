// M25. Inteligencia artificial e internet
registrarModulo({
  id: "m25", n: 25, nivel: 8, titulo: "Inteligencia artificial e internet", quizMin: 25, quizN: 15,
  objetivo: "Explicar qué es la inteligencia artificial, dónde ya la usas, cómo depende del internet y la nube, y cómo usarla con criterio.",
  clave: "inteligencia artificial ia aprendizaje automatico datos entrenamiento modelo red neuronal ia generativa asistente chatbot modelo de lenguaje alucinacion sesgo desinformacion privacidad derechos de autor gpu centro de datos verificar",
  actividades: ["**Compara una respuesta de IA con dos fuentes confiables** (una enciclopedia y un sitio oficial) sobre un tema que estudies. Anota en qué coincide, en qué difiere y si inventó algo.", "Entrena el clasificador de S29 con ejemplos buenos y luego con ejemplos sesgados, y explica qué cambió.", "Haz una lista de 5 lugares donde ya usas IA sin pensarlo (lección 25.2)."],
  sims: ["S29"], herr: [], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "Un asistente de IA te da una cita textual de un libro con número de página. ¿Qué haces antes de usarla en tu tarea?", o: ["Verificarla en el libro o en una fuente confiable", "Copiarla tal cual", "Inventar otra", "Nada: la IA nunca se equivoca"], c: 0, e: "Los modelos pueden inventar citas que suenan reales (alucinaciones).", lec: "25-6" },
    { t: "vf", p: "Si los datos de entrenamiento tienen sesgos, el modelo puede repetirlos.", c: true, e: "La IA aprende de lo que le muestran.", lec: "25-3" },
    { t: "om", p: "¿Qué dato NO conviene escribir en un asistente de IA en línea?", o: ["Tu contraseña o datos de salud de otra persona", "Una pregunta sobre fotosíntesis", "Una idea para un cuento", "Una duda de matemáticas"], c: 0, e: "Lo que escribes puede guardarse y usarse para mejorar el servicio.", lec: "25-7" },
    { t: "ord", p: "Ordena las etapas para crear un sistema de aprendizaje automático.", o: ["Reunir y etiquetar datos", "Entrenar el modelo", "Probarlo con datos nuevos", "Usarlo y vigilar sus errores"], e: "Datos → entrenamiento → prueba → uso.", lec: "25-3" },
    { t: "om", p: "¿Por qué los asistentes de IA más grandes funcionan en centros de datos y no en tu celular?", o: ["Necesitan muchísima memoria y chips especializados", "Porque es más barato para ti", "Porque el celular no tiene internet", "No es cierto"], c: 0, e: "Aunque hay modelos pequeños que sí corren en el aparato.", lec: "25-5" }
  ],
  lecciones: [
    {
      id: "25-1", e: true, t: "Qué es la inteligencia artificial", d: "Reglas frente a aprendizaje; tipos de IA.", min: 35,
      preg: "¿Una calculadora es inteligente? ¿Y un filtro que aprende solo a separar el spam? ¿Dónde empieza la «inteligencia» artificial?",
      obj: ["Definir la inteligencia artificial y el aprendizaje automático.", "Distinguir programas por reglas de programas que aprenden de datos.", "Reconocer los tipos y límites de la IA actual."],
      txt: `La **inteligencia artificial** (IA) es el campo que busca que las computadoras hagan tareas que, en personas, asociamos con la inteligencia: reconocer imágenes y voces, entender y producir lenguaje, tomar decisiones, jugar, traducir. El término nació en una reunión en Dartmouth en **1956**; antes, **Alan Turing** (1950) había propuesto su famosa prueba: ¿puede una máquina conversar sin que notemos que es una máquina?

## Dos formas de hacer que una computadora «decida»
| Por **reglas** | Por **aprendizaje** (aprendizaje automático) |
|---|---|
| una persona escribe las reglas: «si el asunto dice GANASTE y hay un enlace, es spam» | se le dan **miles de ejemplos** ya clasificados y el programa **encuentra los patrones** solo |
| predecible y fácil de explicar | se adapta a casos que nadie previó |
| difícil cubrir todos los casos | necesita muchos datos y puede aprender errores |

La IA moderna es casi toda **aprendizaje automático** (*machine learning*), y en particular **aprendizaje profundo** con **redes neuronales artificiales**: millones o miles de millones de números (**parámetros**) que se ajustan durante el entrenamiento. Se inspiran vagamente en las neuronas, pero funcionan muy distinto a un cerebro.

## Tipos según lo que hacen
- **Clasificar:** ¿spam o no?, ¿gato o perro?, ¿transacción sospechosa?
- **Predecir:** cuánto tráfico habrá, qué video verás después.
- **Recomendar:** series, música, productos (lección 15.3).
- **Reconocer:** voz a texto, caras, objetos, texto en fotos.
- **Generar:** texto, imágenes, audio, video y código (IA generativa, lección 25.4).

## IA estrecha y general
Toda la IA actual es **estrecha** o especializada, aunque algunas sean muy versátiles: hacen muy bien ciertas tareas pero no «entienden» el mundo como una persona, no tienen intenciones ni conciencia. La **IA general** (capaz de cualquier tarea intelectual humana) es un objetivo y un debate, no algo que exista hoy {dato}.

## Por qué ahora
Tres ingredientes coincidieron en la última década:
1. **Datos:** internet produce cantidades enormes de texto, imágenes y registros.
2. **Cómputo:** chips gráficos (GPU) y especializados en centros de datos (lección 25.5).
3. **Algoritmos:** mejoras en redes neuronales (como la arquitectura *transformer*, de 2017).
Los tres dependen del **internet y la nube**.`,
      ej: { tit: "Reglas contra aprendizaje: detectar spam", txt: `**Con reglas:** «Si contiene "GRATIS" o "ganaste", es spam».
- Falla con «Tu entrada GRATIS al museo escolar» (falso positivo).
- Falla con «G-a-n-a-s-t-e un premio» (los estafadores cambian las palabras).
**Con aprendizaje:** se entrena con 100 000 correos marcados por personas como spam o no spam. El modelo aprende combinaciones de cientos de señales (remitente, enlaces, horario, palabras). Se adapta cuando le dan nuevos ejemplos. Pruébalo en S29.` },
      sim: "S29",
      vida: "Cada vez que marcas un correo como spam o «no es spam», estás dando un ejemplo de entrenamiento al filtro.",
      err: ["Creer que la IA actual piensa o siente como una persona.", "Pensar que toda la IA son robots humanoides.", "Creer que la IA aprende sola sin datos."],
      ejer: [["¿Qué diferencia a un programa por reglas de uno con aprendizaje automático?", "En el primero una persona escribe las reglas; en el segundo el programa encuentra patrones a partir de ejemplos."], ["¿Qué tres ingredientes impulsaron la IA moderna?", "Datos, capacidad de cómputo y mejores algoritmos."], ["Menciona tres tipos de tareas de la IA.", "Clasificar, predecir, recomendar, reconocer y generar."]],
      quiz: [
        { t: "om", p: "¿Qué es el aprendizaje automático?", o: ["Que un programa encuentre patrones a partir de ejemplos", "Que una persona escriba todas las reglas", "Un tipo de cable", "Un virus"], c: 0, e: "Aprende de datos." },
        { t: "om", p: "¿En qué año se acuñó el término «inteligencia artificial»?", o: ["1956", "1990", "2017", "1837"], c: 0, e: "Reunión de Dartmouth." },
        { t: "vf", p: "La IA actual tiene conciencia y sentimientos.", c: false, e: "Es IA estrecha, sin conciencia." },
        { t: "om", p: "¿Qué tipo de tarea es separar fotos de gatos y perros?", o: ["Clasificar", "Generar", "Comprimir", "Cifrar"], c: 0, e: "Asignar una categoría." },
        { t: "vf", p: "La IA moderna depende de datos, cómputo en la nube y mejores algoritmos.", c: true, e: "Los tres ingredientes." }
      ],
      res: ["IA: computadoras haciendo tareas que asociamos con inteligencia.", "Reglas escritas por personas vs aprendizaje a partir de ejemplos.", "La IA moderna usa redes neuronales con muchísimos parámetros.", "Toda la IA actual es especializada y sin conciencia.", "Datos, cómputo y algoritmos la impulsaron; dependen de internet y la nube."]
    },
    {
      id: "25-2", e: true, t: "La IA que ya usas", d: "Recomendaciones, filtros de spam, traductores, mapas y cámaras.", min: 30,
      preg: "Hoy, antes de comer, ¿cuántas veces usaste inteligencia artificial? Probablemente más de diez.",
      obj: ["Identificar la IA en servicios cotidianos.", "Explicar brevemente cómo funciona en cada caso.", "Reconocer cuándo una decisión importante la toma una IA."],
      txt: `La IA está escondida en casi todo lo que haces en línea:

| Dónde | Qué hace la IA |
|---|---|
| **Filtro de spam** del correo | clasifica millones de mensajes por segundo (lección 14.5) |
| **Feed** de redes y videos | predice qué contenido te mantendrá viendo (lección 15.3) |
| **Recomendaciones** de series, música y compras | encuentra parecidos entre tus gustos y los de millones de personas |
| **Buscadores** | entienden tu pregunta aunque esté mal escrita y ordenan resultados |
| **Traductores** | traducen frases completas con redes neuronales |
| **Teclado** del celular | predice la siguiente palabra y corrige errores |
| **Mapas** | estiman el tráfico con datos de millones de teléfonos y calculan rutas |
| **Cámara** del celular | detecta caras, mejora la foto, separa fondo, lee texto (OCR) |
| **Galería de fotos** | busca «playa» o «perro» en tus fotos sin etiquetas |
| **Asistentes de voz** | convierten voz en texto y texto en voz (lección 24.3) |
| **Subtítulos automáticos** | transcriben videos y videollamadas |
| **Banco** | detecta compras sospechosas con tu tarjeta |
| **Desbloqueo facial** | reconoce tu cara |
| **Streaming** | elige la calidad de video y comprime mejor (lección 16.3) |

## Decisiones importantes
La IA también participa en decisiones que afectan vidas: aprobar créditos, filtrar currículums, priorizar pacientes, moderar contenido, vigilancia con cámaras. En estos casos importa:
- **Transparencia:** saber que una IA participó.
- **Explicación:** poder entender por qué.
- **Supervisión humana** y posibilidad de **reclamar**.
Varias leyes (como la ley de IA de la Unión Europea, aprobada en 2024) establecen obligaciones según el riesgo de cada uso {dato}.

## La IA y tus datos
Muchos de estos servicios mejoran porque **aprenden de lo que hacen millones de personas**: tus clics, búsquedas, correcciones del teclado, fotos etiquetadas. Revisa en la configuración qué datos usan y si puedes desactivar el uso para entrenamiento (lección 23.5).`,
      ej: { tit: "Un día con IA", txt: `- 6:45 El celular se desbloquea con tu cara (IA de visión).
- 7:10 El mapa te sugiere otra ruta por tráfico (predicción).
- 7:30 El filtro mandó a spam 3 correos de phishing (clasificación).
- 13:00 Traduces un texto de inglés para una tarea (traducción neuronal).
- 18:00 La plataforma te recomienda un video (recomendación).
- 21:00 Buscas «perro» en tu galería y aparecen tus fotos de Firulais (reconocimiento de imágenes).` },
      sim: "S29",
      vida: "Busca en la galería de tu celular una palabra como «comida» o «playa». Fíjate cómo encuentra fotos que nunca etiquetaste.",
      err: ["Pensar que la IA es solo los chatbots.", "No notar cuándo una decisión importante la toma un sistema automático.", "Olvidar que tus datos entrenan muchos de estos sistemas."],
      ejer: [["Menciona cinco servicios cotidianos que usan IA.", "Filtro de spam, feed, recomendaciones, buscadores, traductores, teclado, mapas, cámara, asistentes, banco."], ["¿Cómo estiman los mapas el tráfico?", "Con datos de ubicación y velocidad de millones de teléfonos y modelos de predicción."], ["¿Qué debería poder hacer una persona si una IA le niega un crédito?", "Saber que participó una IA, recibir una explicación y poder reclamar ante una persona."]],
      quiz: [
        { t: "om", p: "¿Qué hace la IA en el filtro de spam?", o: ["Clasifica mensajes", "Genera correos", "Cifra contraseñas", "Nada"], c: 0, e: "Spam o no spam." },
        { t: "om", p: "¿Cómo encuentra la galería tus fotos de «playa» sin etiquetas?", o: ["Con reconocimiento de imágenes", "Por casualidad", "Por el nombre del archivo", "Por el DNS"], c: 0, e: "Visión por computadora." },
        { t: "vf", p: "El teclado del celular usa IA para predecir la siguiente palabra.", c: true, e: "Modelos de lenguaje pequeños." },
        { t: "vf", p: "La IA solo está en los chatbots.", c: false, e: "Está en muchísimos servicios." },
        { t: "om", p: "¿Qué es importante cuando una IA participa en una decisión sobre una persona?", o: ["Transparencia, explicación y supervisión humana", "Que sea secreta", "Que no se pueda reclamar", "Nada"], c: 0, e: "Para proteger derechos." }
      ],
      res: ["La IA está en spam, feeds, recomendaciones, buscadores, mapas, cámara y más.", "Clasifica, predice, recomienda, reconoce y genera.", "En decisiones importantes se necesita transparencia y supervisión humana.", "Muchas IA aprenden de los datos de millones de personas.", "Revisa la configuración de uso de tus datos."]
    },
    {
      id: "25-3", t: "Cómo aprende una IA", d: "Datos, entrenamiento y ejemplos; de dónde salen los datos.", min: 35,
      preg: "Para enseñarle a un niño qué es un perro, le muestras perros. ¿Cómo se le enseña a una computadora?",
      obj: ["Describir las etapas de datos, entrenamiento y prueba.", "Explicar qué es un modelo y sus parámetros.", "Reconocer el origen de los datos y el problema del sesgo."],
      txt: `## 1. Datos
Todo empieza con **ejemplos**. Para un clasificador de spam: miles de correos, cada uno con su **etiqueta** («spam» o «normal»). Para reconocer perros: millones de fotos etiquetadas. Muchas etiquetas las ponen **personas** (a veces trabajadores mal pagados en otros países); otras salen de lo que hacen los usuarios (marcar spam, hacer clic).

## 2. Entrenamiento
El **modelo** empieza con parámetros al azar y hace predicciones malas. En cada ejemplo:
1. Predice («creo que es normal»).
2. Compara con la etiqueta real («era spam»): calcula el **error**.
3. **Ajusta** un poquito sus parámetros para equivocarse menos.
Repetido millones de veces, el modelo va acertando más. Entrenar los modelos más grandes requiere semanas en miles de chips y mucha electricidad (lección 25.5).

## 3. Prueba
Se guarda una parte de los datos que el modelo **nunca vio** para comprobar si **generaliza**. Un modelo que memoriza los ejemplos pero falla con casos nuevos está **sobreajustado**, como quien memoriza las respuestas del examen sin entender.

## 4. Uso y vigilancia
Ya entrenado, el modelo se usa (esto se llama **inferencia**). Hay que vigilar sus errores porque el mundo cambia: los estafadores inventan nuevos trucos y el filtro debe reentrenarse.

## Tipos de aprendizaje
- **Supervisado:** con ejemplos etiquetados (spam/no spam).
- **No supervisado:** encuentra grupos sin etiquetas (clientes con gustos parecidos).
- **Por refuerzo:** aprende por prueba y error con recompensas (juegos, robots).
- Los **modelos de lenguaje** aprenden prediciendo la siguiente palabra en enormes cantidades de texto (lección 25.4).

## De dónde salen los datos
- **Internet público:** sitios web, libros digitalizados, foros, código, imágenes.
- **Datos de usuarios** de los servicios.
- Bases creadas a propósito y datos comprados.
Esto abre debates sobre **derechos de autor**, **consentimiento** y **privacidad** (lección 25.6).

## Basura entra, basura sale
El modelo solo aprende lo que hay en los datos:
- Si casi todas las fotos de «doctor» muestran hombres, el modelo puede asociar «doctor» con hombre: **sesgo**.
- Si las etiquetas están mal, aprende mal.
- Si faltan ejemplos de un grupo (acentos, tonos de piel, idiomas), funciona peor para ese grupo.`,
      ej: { tit: "Un sesgo de datos", txt: `Un sistema de reconocimiento de voz se entrena casi solo con grabaciones de personas de una región.
- Con esos acentos acierta el 95 %.
- Con acentos de otras regiones del mundo hispanohablante, solo el 75 %.
No es «mala intención» del programa: **le faltaron ejemplos**. La solución es reunir datos más diversos y medir el desempeño por grupo.
(Números ilustrativos.)` },
      sim: "S29",
      vida: "Cuando una app te pide «¿Esta sugerencia fue útil?», está reuniendo etiquetas para entrenar su modelo.",
      err: ["Creer que la IA es objetiva por ser una máquina.", "Pensar que más datos siempre significa mejores datos.", "Confundir memorizar ejemplos con aprender a generalizar."],
      ejer: [["¿Qué es una etiqueta en los datos de entrenamiento?", "La respuesta correcta asociada a cada ejemplo (por ejemplo, spam o normal)."], ["¿Para qué se guardan datos que el modelo nunca vio?", "Para probar si generaliza a casos nuevos."], ["¿Cómo puede un modelo volverse sesgado?", "Si los datos de entrenamiento representan mal a algunos grupos o reflejan prejuicios."]],
      quiz: [
        { t: "om", p: "¿Qué hace el modelo en cada paso del entrenamiento?", o: ["Predice, mide su error y ajusta sus parámetros", "Borra los datos", "Pide ayuda a internet", "Nada"], c: 0, e: "Repetido millones de veces." },
        { t: "om", p: "¿Qué es el sobreajuste?", o: ["Memorizar los ejemplos y fallar con casos nuevos", "Entrenar demasiado rápido", "Un virus", "Tener pocos parámetros"], c: 0, e: "Como memorizar sin entender." },
        { t: "vf", p: "Un modelo puede heredar los sesgos de sus datos de entrenamiento.", c: true, e: "Basura entra, basura sale." },
        { t: "om", p: "¿Qué tipo de aprendizaje usa ejemplos con su respuesta correcta?", o: ["Supervisado", "No supervisado", "Por refuerzo", "Ninguno"], c: 0, e: "Ejemplos etiquetados." },
        { t: "vf", p: "Una IA es objetiva por ser una máquina.", c: false, e: "Refleja sus datos y sus diseñadores." }
      ],
      res: ["La IA aprende de ejemplos (datos) con etiquetas.", "Entrenar: predecir, medir el error y ajustar, millones de veces.", "Se prueba con datos nuevos para ver si generaliza.", "Tipos: supervisado, no supervisado y por refuerzo.", "Los datos pueden traer sesgos; la IA no es neutral por ser máquina."]
    },
    {
      id: "25-4", t: "IA generativa y asistentes", d: "Texto, imagen y voz; cómo responde un asistente.", min: 35,
      preg: "Le pides a un asistente que te explique la fotosíntesis como si tuvieras 10 años, y lo hace en segundos. ¿Cómo «sabe» qué escribir?",
      obj: ["Explicar cómo funciona un modelo de lenguaje.", "Describir la IA generativa de imágenes, audio y video.", "Reconocer qué hace bien y qué no un asistente."],
      txt: `La **IA generativa** **crea** contenido nuevo: texto, imágenes, audio, video, código. Se popularizó desde finales de **2022** con asistentes conversacionales disponibles para el público.

## Cómo funciona un modelo de lenguaje
Un **modelo de lenguaje grande** se entrena con cantidades enormes de texto para una tarea aparentemente simple: **predecir el siguiente fragmento de texto** (*token*: una palabra o parte de una palabra).
- «El cielo es de color…» → muy probable «azul».
- Al hacerlo con billones de ejemplos, el modelo aprende gramática, datos del mundo, estilos y formas de razonar paso a paso.
- Para responderte, genera **un fragmento a la vez**, eligiendo cada vez uno probable según todo lo anterior.
- Después del entrenamiento inicial, se **afina** con ejemplos de conversaciones y con valoraciones de personas para que siga instrucciones, sea útil y evite respuestas dañinas.

Por eso puede escribir con mucha fluidez… y también **inventar** cosas con total seguridad (lección 25.6): genera lo que **suena** probable, no lo que verificó.

## Asistentes con herramientas
Muchos asistentes actuales pueden además **buscar en la web**, leer documentos que les das, ejecutar código o usar otras aplicaciones. Eso ayuda a dar información más actual, pero no elimina los errores: hay que revisar las **fuentes** que citan.

## Imágenes, audio y video
- **Imágenes:** modelos que parten de «ruido» al azar y lo van refinando paso a paso hasta formar una imagen que coincide con la descripción.
- **Voz:** convierten texto en voz natural y pueden imitar voces (lección 21.6).
- **Música y video:** generan clips a partir de descripciones.

## Para qué sirve bien
- Explicar un tema de varias formas, resumir, dar ejemplos y ejercicios.
- Lluvia de ideas, primeros borradores, revisar redacción y ortografía.
- Traducir y adaptar textos.
- Ayudar a programar y a encontrar errores (como en el editor del módulo 18).

## Para qué no confiar a ciegas
- **Datos precisos:** fechas, cifras, citas, leyes, medicinas.
- **Hechos recientes** (si no consulta fuentes).
- **Decisiones importantes** de salud, dinero o legales: consulta a un profesional.
- **Tu tarea completa:** aprender requiere que tú pienses; además, muchas escuelas tienen reglas sobre el uso de IA (lección 25.7).`,
      ej: { tit: "La misma pregunta, mejor planteada", txt: `**Pregunta vaga:** «háblame del internet».
**Pregunta clara:** «Explícame en 5 puntos, para un estudiante de secundaria, qué pasa desde que escribo una dirección web hasta que veo la página. Incluye un ejemplo y señala qué parte es DNS».
La segunda da una respuesta más útil. Luego, **comprueba** los puntos con la lección 17.1 de este curso.` },
      sim: "S29",
      vida: "Si usas un asistente para estudiar, pídele que te haga preguntas sobre un tema en lugar de darte las respuestas: es una forma muy efectiva de repasar.",
      err: ["Creer que el asistente «busca la verdad» en cada respuesta.", "Usar el texto generado sin revisarlo ni entenderlo.", "Pensar que si suena seguro, es correcto."],
      ejer: [["¿Qué aprende a hacer un modelo de lenguaje durante su entrenamiento?", "A predecir el siguiente fragmento de texto a partir de lo anterior."], ["¿Por qué un asistente puede inventar datos?", "Porque genera lo que suena probable, no lo que verificó."], ["Menciona dos usos buenos y dos usos riesgosos de un asistente.", "Buenos: explicar, resumir, ideas, revisar redacción. Riesgosos: cifras y citas exactas, salud, dinero, leyes, hacer tu tarea por ti."]],
      quiz: [
        { t: "om", p: "¿Qué hace un modelo de lenguaje para generar texto?", o: ["Predice el siguiente fragmento una y otra vez", "Copia una página web completa", "Busca la respuesta en un libro físico", "Pregunta a una persona"], c: 0, e: "Fragmento a fragmento." },
        { t: "vf", p: "Una respuesta escrita con mucha seguridad por una IA siempre es correcta.", c: false, e: "Puede inventar con total fluidez." },
        { t: "om", p: "¿Para qué es más adecuado un asistente de IA?", o: ["Explicar un tema de varias formas y dar ideas", "Diagnosticar una enfermedad", "Decidir una inversión importante sin revisar", "Inventar citas para una tarea"], c: 0, e: "Ayuda a aprender; no sustituye a profesionales." },
        { t: "om", p: "¿Desde cuándo se popularizaron los asistentes conversacionales de IA generativa entre el público?", o: ["Finales de 2022", "1956", "1995", "2007"], c: 0, e: "Dato que cambia rápido." },
        { t: "vf", p: "Pedir respuestas claras y con contexto mejora lo que responde un asistente.", c: true, e: "Una buena pregunta da una mejor respuesta." }
      ],
      res: ["La IA generativa crea texto, imágenes, audio, video y código.", "Los modelos de lenguaje predicen el siguiente fragmento de texto.", "Se afinan para seguir instrucciones, pero pueden inventar.", "Muy útiles para explicar, resumir e idear.", "No confíes a ciegas en datos, citas, salud, dinero o leyes."]
    },
    {
      id: "25-5", t: "Dónde corre la IA", d: "Centros de datos, chips especializados y energía; IA en el celular.", min: 30,
      preg: "Cuando le preguntas algo a un asistente, ¿dónde se hace el cálculo? ¿En tu celular o a miles de kilómetros?",
      obj: ["Explicar por qué la IA grande corre en centros de datos.", "Describir los chips especializados y su consumo de energía.", "Comparar la IA en la nube con la IA en el aparato."],
      txt: `## En la nube
Los modelos más grandes tienen **cientos de miles de millones** de parámetros: necesitan cientos de gigabytes de memoria y muchísimas operaciones por cada fragmento de texto. Por eso corren en **centros de datos** (módulo 11):
1. Tu pregunta viaja por internet (con HTTPS) hasta el centro de datos del proveedor.
2. Un balanceador la envía a un servidor con chips especializados (lección 10.7).
3. El modelo genera la respuesta fragmento a fragmento y te la envía mientras la produce (por eso a veces ves aparecer el texto poco a poco).

## Chips especializados
- **GPU** (procesadores gráficos): diseñados para videojuegos, resultaron ideales para las multiplicaciones masivas de las redes neuronales.
- **Chips específicos para IA** (como las TPU y otros aceleradores), diseñados solo para estas operaciones.
- Se conectan miles de ellos con redes internas muy rápidas para entrenar un solo modelo.

## Energía y agua
- **Entrenar** un modelo grande puede consumir tanta electricidad como miles de hogares en un año, y **usarlo** (millones de consultas al día) también suma mucho.
- La demanda de centros de datos para IA está creciendo rápidamente y presiona las redes eléctricas y el consumo de agua para enfriamiento (lecciones 11.3, 11.4 y 11.8) {dato}.
- Las empresas responden con energías renovables, chips más eficientes y modelos más pequeños, pero el balance es un debate abierto.

## En tu aparato
Modelos **pequeños** ya corren dentro del celular o la computadora, con chips de IA integrados (a veces llamados NPU):
| | IA en la nube | IA en el aparato |
|---|---|---|
| Potencia | muy alta | limitada |
| Necesita internet | sí | no |
| Rapidez | depende de la latencia | inmediata |
| Privacidad | tus datos viajan al proveedor | se quedan en tu aparato |
| Ejemplos | asistentes grandes, generación de video | teclado predictivo, mejora de fotos, transcripción, traducción sin conexión |

Muchos sistemas combinan ambos: lo sencillo en el aparato y lo difícil en la nube.

## La IA usa internet… y el internet usa IA
Las redes usan IA para predecir el tráfico, detectar ataques y optimizar rutas; los centros de datos, para ahorrar energía en el enfriamiento; el streaming, para comprimir mejor.`,
      ej: { tit: "El viaje de una pregunta", txt: `1. Escribes la pregunta en la app (tu celular).
2. Viaja cifrada por wifi, fibra y quizá un cable submarino (módulos 7–8).
3. Llega a un centro de datos; un balanceador la asigna a un servidor con aceleradores de IA.
4. El modelo genera 300 fragmentos de texto, uno tras otro, en unos segundos.
5. La respuesta vuelve por el mismo camino y aparece en tu pantalla.
Todo lo que aprendiste en este curso trabaja junto en una sola pregunta.` },
      sim: "S29",
      vida: "Activa el modo avión y prueba qué funciones de IA de tu celular siguen funcionando (por ejemplo, el teclado predictivo o buscar en la galería): esas corren en el aparato.",
      err: ["Pensar que la IA es «inmaterial» y no consume energía.", "Creer que todo lo que escribes en un asistente se queda en tu celular.", "Pensar que solo existen modelos gigantes."],
      ejer: [["¿Por qué los modelos grandes corren en centros de datos?", "Porque necesitan muchísima memoria y cálculo con chips especializados."], ["¿Qué ventaja de privacidad tiene la IA en el aparato?", "Los datos no salen de tu aparato."], ["¿Qué chips se usan para entrenar IA?", "GPU y aceleradores específicos para IA."]],
      quiz: [
        { t: "om", p: "¿Dónde corren los asistentes de IA más grandes?", o: ["En centros de datos", "En el router de tu casa", "En el cable submarino", "En la tarjeta SIM"], c: 0, e: "Por su tamaño." },
        { t: "om", p: "¿Qué chips, diseñados para videojuegos, resultaron ideales para la IA?", o: ["GPU", "Discos duros", "Módems", "Fuentes de poder"], c: 0, e: "Multiplicaciones masivas." },
        { t: "vf", p: "Entrenar y usar IA consume mucha electricidad.", c: true, e: "Y agua para enfriar." },
        { t: "om", p: "¿Qué ventaja tiene la IA en el aparato?", o: ["Funciona sin internet y protege la privacidad", "Es más potente que la nube", "No consume batería", "Ninguna"], c: 0, e: "Aunque con menos potencia." },
        { t: "vf", p: "Todo lo que escribes en cualquier asistente de IA se procesa solo en tu celular.", c: false, e: "Los grandes envían tus datos a la nube." }
      ],
      res: ["Los modelos grandes corren en centros de datos con GPU y aceleradores.", "Tu pregunta viaja por todo el internet que estudiaste.", "La IA consume mucha energía y agua: un debate abierto.", "Modelos pequeños corren en el aparato: rápidos y privados.", "Muchos sistemas combinan nube y aparato."]
    },
    {
      id: "25-6", e: true, t: "Riesgos", d: "Alucinaciones, sesgos, desinformación, privacidad y derechos de autor.", min: 35,
      preg: "Un abogado presentó ante un juez casos citados por una IA… que nunca existieron. ¿Cómo pudo pasar?",
      obj: ["Explicar las alucinaciones y por qué ocurren.", "Reconocer sesgos, desinformación y riesgos de privacidad.", "Conocer los debates sobre derechos de autor y empleo."],
      txt: `## Alucinaciones
Una **alucinación** es cuando la IA genera información **falsa pero convincente**: datos, fechas, citas, libros, enlaces o casos legales que no existen. Ocurre porque el modelo genera lo que **suena probable**, no lo que comprobó (lección 25.4).
- En 2023, en Estados Unidos, unos abogados presentaron ante un tribunal citas de casos **inventados** por un asistente y fueron sancionados {dato}.
- Las alucinaciones son más probables en temas poco comunes, datos muy específicos y preguntas con premisas falsas («¿por qué Cervantes ganó el Nobel?»).
- **Defensa:** verificar en fuentes confiables, pedir las fuentes y comprobarlas.

## Sesgos
La IA puede **reproducir y amplificar** prejuicios de sus datos (lección 25.3): en contratación, créditos, reconocimiento facial o descripciones de personas. Ha habido sistemas que funcionaban peor con mujeres, personas de piel oscura o ciertos acentos.

## Desinformación
- Textos, imágenes y videos falsos se generan en segundos y en cantidad: noticias falsas, reseñas falsas, perfiles falsos.
- **Deepfakes** para estafas o para dañar reputaciones (lección 21.6).
- Granjas de contenido de baja calidad que llenan los buscadores.
- **Defensa:** lectura lateral (lección 15.6), desconfiar de lo que provoca emociones fuertes, buscar la fuente original.

## Privacidad
- Lo que escribes en un asistente puede **guardarse** y, según la configuración, usarse para entrenar.
- No compartas datos personales, contraseñas, información de salud o documentos confidenciales (de tu escuela o trabajo).
- La IA facilita **perfiles** detallados combinando datos públicos.

## Derechos de autor
Muchos modelos se entrenaron con textos, imágenes y música de internet **sin permiso** de sus autores. Hay demandas y debates abiertos: ¿es uso legítimo?, ¿deben pagar a los creadores?, ¿de quién es una obra generada por IA? Las respuestas cambian según el país y están en evolución {dato}.

## Otros debates
- **Empleo:** automatiza tareas; algunos trabajos cambian, otros desaparecen y otros nacen.
- **Dependencia:** usarla para todo puede debilitar habilidades como escribir o razonar.
- **Energía** (lección 25.5).
- **Concentración de poder** en pocas empresas con los recursos para crear modelos grandes.
- **Seguridad:** uso para fraudes, ataques o armas; las empresas y gobiernos trabajan en reglas y salvaguardas.`,
      ej: { tit: "Detectar una alucinación", txt: `Pregunta: «Dame tres libros sobre la historia del internet en Latinoamérica con su autor y año».
Respuesta de un asistente (ficticia): tres títulos con autores y años, muy convincentes.
**Verificación:** buscas cada título en el catálogo de una biblioteca: uno existe, otro tiene otro autor y el tercero **no existe**.
**Lección:** las referencias bibliográficas son una de las cosas que más se inventan. Siempre comprueba.` },
      sim: "S29",
      vida: "La próxima vez que una IA te dé un dato que vas a usar, búscalo en dos fuentes independientes. Anota cuántas veces coincidió.",
      err: ["Usar citas, datos o referencias de una IA sin verificarlos.", "Compartir información confidencial con un asistente en línea.", "Creer que una imagen o video «se ve real», así que es real."],
      ejer: [["¿Qué es una alucinación de IA?", "Información falsa pero convincente generada por el modelo."], ["¿Por qué ocurren?", "Porque el modelo genera lo que suena probable, no lo que verificó."], ["Menciona dos debates sobre la IA además de las alucinaciones.", "Sesgos, desinformación, privacidad, derechos de autor, empleo, dependencia, energía, concentración de poder."]],
      quiz: [
        { t: "om", p: "¿Qué es una alucinación de IA?", o: ["Información falsa pero convincente", "Una imagen muy bonita", "Un error de la conexión", "Un virus"], c: 0, e: "Hay que verificar." },
        { t: "om", p: "¿Qué tipo de información suele inventar más una IA?", o: ["Citas, referencias y datos muy específicos", "La suma 2 + 2", "El color del cielo", "Nada"], c: 0, e: "Siempre comprueba." },
        { t: "vf", p: "Una IA puede amplificar sesgos presentes en sus datos.", c: true, e: "En contratación, créditos, caras." },
        { t: "om", p: "¿Qué no conviene escribir en un asistente de IA en línea?", o: ["Contraseñas y datos confidenciales", "Una pregunta de historia", "Una receta", "Una duda de ortografía"], c: 0, e: "Puede guardarse." },
        { t: "vf", p: "Los debates sobre derechos de autor y IA ya están resueltos en todos los países.", c: false, e: "Están en evolución." }
      ],
      res: ["Alucinaciones: datos falsos convincentes; verifica siempre.", "La IA puede reproducir y amplificar sesgos.", "Facilita la desinformación y los deepfakes.", "Cuida tu privacidad: no compartas datos sensibles.", "Debates abiertos: derechos de autor, empleo, energía y poder."]
    },
    {
      id: "25-7", t: "Usar la IA con criterio", d: "Verificar, no compartir datos sensibles y citar.", min: 30,
      preg: "La IA no es buena ni mala: es una herramienta poderosa. ¿Cuáles son tus reglas para usarla bien?",
      obj: ["Aplicar un método para usar la IA como apoyo al aprendizaje.", "Verificar y citar el uso de IA.", "Respetar las reglas de la escuela y la ética."],
      txt: `## Las 7 reglas del uso con criterio
1. **Tú piensas primero.** Intenta el problema antes de pedir ayuda; usa la IA para entender, no para saltarte el aprendizaje.
2. **Verifica** datos, cifras, citas y referencias en fuentes confiables (lección 25.6).
3. **No compartas** datos personales, contraseñas, información de salud ni documentos confidenciales.
4. **Revisa y reescribe:** lo que entregues debe ser tuyo, con tus palabras y tu criterio.
5. **Di cuándo la usaste** y para qué, según las reglas de tu escuela o trabajo.
6. **Respeta a las personas:** nada de deepfakes, imágenes íntimas falsas, acoso o suplantación.
7. **Recuerda que se equivoca:** para salud, dinero o asuntos legales, consulta a un profesional.

## La IA como tutor
Formas de usarla que **ayudan a aprender**:
- «Explícame este concepto con una analogía y luego hazme 3 preguntas para comprobar si entendí».
- «Revisa mi texto y dime qué partes no son claras, pero no lo reescribas».
- «Dame un ejemplo resuelto distinto al de mi tarea».
- «¿Qué errores comunes se cometen en este tema?».
- «Hazme de jurado: ¿qué preguntas me harían sobre mi proyecto?».

Formas que **no** ayudan: copiar la respuesta completa de la tarea, pedirle que escriba tu ensayo, usarla en un examen sin permiso.

## Citar el uso de IA
Cuando la escuela lo permita, indica:
- Qué herramienta usaste y la fecha.
- Para qué (ideas, revisión de redacción, explicación de un concepto).
- Qué verificaste y qué cambiaste.
Ejemplo: «Usé un asistente de IA (fecha) para pedir ejemplos de compresión con pérdida; verifiqué los datos en la lección 3.4 y redacté el texto yo».

## Reconocer contenido generado
No siempre es posible. Algunas plataformas **etiquetan** el contenido generado con IA y existen estándares de **credenciales de contenido** y marcas de agua para indicar el origen de imágenes y videos. Ante la duda, busca la fuente original y aplica la lectura lateral.

## Tu postura
Usar IA con criterio es una **habilidad** para el estudio y el trabajo. Las personas que mejor la aprovechan son las que **saben del tema**: pueden pedir bien, detectar errores y mejorar el resultado. Por eso este curso sigue siendo importante aunque existan asistentes.`,
      ej: { tit: "Compara: IA y dos fuentes", txt: `Tema: «¿Cuántos cables submarinos hay?»
| Fuente | Dice | Fecha |
|---|---|---|
| Asistente de IA | «unos 400» | sin fecha clara |
| Lección 7.3 de este curso | «alrededor de 600 sistemas de cables activos o en construcción» (con fuente) | 2025 |
| Sitio de un mapa de cables reconocido | número actualizado | mes actual |
**Conclusión:** el dato de la IA estaba **desactualizado**. Las cifras que cambian deben consultarse en la fuente original con fecha.` },
      sim: "S29",
      vida: "Escribe tus 3 reglas personales para usar la IA y pégalas cerca de donde estudias.",
      err: ["Entregar texto generado como propio sin revisarlo ni declararlo.", "Usar la IA en lugar de aprender, no para aprender.", "Crear imágenes o audios falsos de personas reales."],
      ejer: [["Escribe una petición a un asistente que te ayude a aprender sin hacer tu tarea.", "«Explícame el DNS con una analogía y hazme 3 preguntas para comprobar si entendí»."], ["¿Qué debe incluir una cita del uso de IA?", "Qué herramienta, fecha, para qué se usó y qué se verificó o cambió."], ["¿Por qué saber del tema ayuda a usar mejor la IA?", "Porque permite pedir mejor, detectar errores y mejorar el resultado."]],
      quiz: [
        { t: "om", p: "¿Cuál es un buen uso de la IA para estudiar?", o: ["Pedirle que me haga preguntas para comprobar lo que entendí", "Copiar la tarea completa", "Usarla en un examen sin permiso", "Pedirle que invente fuentes"], c: 0, e: "Como tutor." },
        { t: "vf", p: "Si la escuela lo permite, conviene indicar cuándo y para qué usaste IA.", c: true, e: "Es honestidad académica." },
        { t: "om", p: "¿Qué debes hacer con los datos que te da una IA antes de usarlos?", o: ["Verificarlos en fuentes confiables", "Usarlos tal cual", "Compartirlos de inmediato", "Ignorarlos"], c: 0, e: "Pueden estar mal o desactualizados." },
        { t: "vf", p: "Crear un audio falso de un compañero diciendo algo que no dijo es una broma inofensiva.", c: false, e: "Daña a personas reales y puede ser delito." },
        { t: "om", p: "¿Quién aprovecha mejor la IA?", o: ["Quien sabe del tema y puede detectar errores", "Quien no sabe nada", "Quien nunca verifica", "Nadie"], c: 0, e: "El conocimiento sigue importando." }
      ],
      res: ["Piensa primero y usa la IA para entender.", "Verifica, no compartas datos sensibles y revisa lo que entregas.", "Declara el uso de IA según las reglas.", "Respeta a las personas: nada de deepfakes.", "Saber del tema es lo que permite usar bien la IA."]
    }
  ]
});
