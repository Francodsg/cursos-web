// M0. Bienvenida y cómo usar el curso
registrarModulo({
  id: "m0", n: 0, nivel: 0, titulo: "Bienvenida y cómo usar el curso", quizMin: 15, quizN: 10,
  objetivo: "Conocer el mapa del curso y las herramientas de la web, y revisar qué crees saber de la inteligencia artificial.",
  clave: "bienvenida rutas progreso mitos miedos diagnostico",
  labs: [], calcs: [],
  actividades: ["Elige tu ruta en el [mapa del curso](#/curso) y escribe tus tres preguntas sobre la IA en [Mi progreso](#/progreso).", "Haz el [diagnóstico inicial](#/diagnostico): no cuenta para tu calificación, solo te muestra de dónde partes."],
  evaluacion: "Diagnóstico de 10 preguntas sin calificación (15 min). También puedes practicar con el quiz del módulo.",
  extra: [],
  lecciones: [
    {
      id: "0-1", t: "Bienvenida: qué aprenderás", d: "Mapa del curso, niveles, rutas y cómo se mide el progreso.", min: 15, e: true, k: "mapa niveles rutas",
      preg: "Usas inteligencia artificial varias veces al día sin darte cuenta. ¿Podrías explicarle a alguien cómo funciona por dentro?",
      obj: ["Describir los 7 niveles del curso y lo que se aprende en cada uno.", "Elegir la ruta de estudio que mejor se ajusta a tu meta.", "Escribir tres preguntas propias sobre la IA para responderlas al final."],
      txt: `Bienvenido. Este curso explica **cómo funciona la inteligencia artificial (IA)**, desde cero y en español claro. No necesitas saber programar ni matemáticas avanzadas: cuando aparece un cálculo lo hacemos con números pequeños y paso a paso.

## El recorrido
| Nivel | Qué aprenderás |
|---|---|
| 0. Bienvenida | Cómo usar la web y qué mitos traes contigo. |
| 1. Fundamentos | Qué es la IA, su historia y cómo se convierten en números los datos. |
| 2. Cómo aprende una máquina | Aprendizaje automático, algoritmos clásicos, redes neuronales y aprendizaje profundo. |
| 3. Por dentro de los modelos | Tokens, embeddings, el transformer, cómo se entrena un modelo e IA que genera imágenes y voz. |
| 4. La IA en acción | Buenas instrucciones, RAG (buscar en tus documentos), agentes y aplicaciones por sector. |
| 5. Sociedad | Riesgos, ética, leyes y el futuro. |
| 6. Práctica | La IA en tu día a día, en un abarrotes y tu proyecto final. |

## Un personaje que te acompañará
A lo largo del curso visitaremos a **Doña Mary**, dueña de un abarrotes de barrio. Cada lección termina con un recuadro «En el abarrotes» que muestra cómo se aplica la idea en un negocio pequeño real: inventario, fiado, WhatsApp, precios. Si tienes otro tipo de negocio, la lógica es la misma.

## Rutas
Puedes seguir la **ruta completa** (unas 116 horas) o elegir una más corta: la **exprés** (solo las lecciones marcadas con ★, unas 35 h), «Entender los chatbots», «IA para mi negocio», «Ciudadano informado» o «Técnica a fondo». El modo es libre: nada está bloqueado.

## Cómo se mide tu avance
- Una lección se marca **completada** al terminar su mini-quiz (o a mano).
- Cada módulo tiene un **quiz** que se aprueba con 70 %.
- Al aprobar todos los quizzes de un nivel obtienes su **certificado**; con el examen final (75 %) obtienes el del curso.`,
      clave: "La IA no es magia: son **programas que aprenden patrones a partir de datos**. Al final del curso podrás explicar con tus palabras cómo pasa eso, paso a paso.",
      ej: `**Elegir una ruta.** Lucía es dueña de una papelería y tiene 3 horas a la semana. Su meta: usar la IA para atender clientes y hacer su inventario.
1. Meta práctica, no técnica → ruta «IA para mi negocio».
2. Esa ruta tiene 6 módulos (M1, M12, M13, M14, M15 y M19), unas 37 horas.
3. A 3 h por semana: unas 12 semanas.
4. Si después le da curiosidad cómo funciona por dentro, sigue con «Entender los chatbots».`,
      dentro: "La web guarda tu avance **solo en este navegador** (en algo llamado *localStorage*). No hay cuentas ni servidores. Si cambias de equipo, usa «Exportar progreso» en [Mi progreso](#/progreso).",
      real: "Según encuestas de 2024 a 2026, más de la mitad de los adultos con internet en muchos países de América Latina y España ya usó algún chatbot de IA, pero pocos saben cómo funciona o cuándo se equivoca. Ese hueco es el que llena este curso.",
      aba: "Doña Mary empezó usando un chatbot para escribir el letrero de «Hay tamales». Hoy lleva su inventario en una hoja de cálculo y pide ayuda a la IA para calcular sus pedidos. No es experta: aprendió paso a paso, como harás tú.",
      mitos: ["«Para entender la IA hay que ser ingeniero.» Los conceptos centrales se entienden con ejemplos cotidianos.", "«Este curso me dirá qué app es la mejor.» Las herramientas cambian cada mes; aquí aprendes cómo funcionan todas por dentro, para elegir con criterio."],
      act: ["Elige tu ruta en el [mapa del curso](#/curso). Luego ve a [Mi progreso](#/progreso) y escribe **tres preguntas** que tengas sobre la IA (por ejemplo: «¿Cómo sabe el chatbot lo que va a decir?»).", "Buenas preguntas son concretas. En vez de «¿Qué es la IA?», mejor «¿Por qué a veces el chatbot inventa datos?» o «¿Me puede ayudar a llevar el fiado?». Al terminar el curso vuelve a ellas y respóndelas con tus palabras."],
      quiz: [
        { t: "om", p: "¿Cuántos niveles tiene el curso, contando la bienvenida?", o: ["7", "3", "10", "21"], c: 0, e: "Son 7 niveles (del 0 al 6) con 21 módulos en total." },
        { t: "om", p: "¿Qué ruta conviene a quien solo quiere aplicar la IA en su negocio?", o: ["Técnica a fondo", "IA para mi negocio", "Ruta completa obligatoria", "Ninguna"], c: 1, e: "La ruta «IA para mi negocio» reúne los módulos más prácticos para un negocio." },
        { t: "vf", p: "Para estudiar este curso es necesario saber programar.", c: false, e: "No hace falta. Los laboratorios funcionan con botones y controles." },
        { t: "om", p: "¿Cuándo se marca como completada una lección?", o: ["Al abrirla", "Al terminar su mini-quiz o marcarla a mano", "Solo al aprobar el examen final", "Nunca se marca"], c: 1, e: "Terminar el mini-quiz la marca como completada; también puedes marcarla con el botón." },
        { t: "om", p: "¿Dónde se guarda tu progreso?", o: ["En un servidor de la escuela", "En este navegador", "En la nube de un chatbot", "No se guarda"], c: 1, e: "Se guarda en el almacenamiento local de tu navegador. Puedes exportarlo a un archivo." }
      ],
      res: ["El curso tiene 7 niveles, 21 módulos y 173 lecciones.", "Doña Mary y su abarrotes sirven de ejemplo práctico en todo el curso.", "Puedes elegir entre seis rutas; el modo es libre.", "Las lecciones se completan con su mini-quiz; los módulos, con un quiz al 70 %.", "Tu progreso se guarda en tu navegador y se puede exportar."]
    },
    {
      id: "0-2", t: "Cómo estudiar con esta web", d: "Buscador, progreso, quizzes, laboratorios y modo oscuro.", min: 15, k: "buscador laboratorio modo oscuro",
      preg: "Si tuvieras que encontrar en 10 segundos qué es un «embedding», ¿dónde lo buscarías?",
      obj: ["Usar el buscador y la respuesta rápida del glosario.", "Reconocer las partes fijas de cada lección.", "Abrir laboratorios, calculadoras y cambiar entre modo claro y oscuro."],
      txt: `Esta web está pensada para estudiar tanto en computadora como en el celular, incluso sin internet una vez abierta.

## El buscador
Arriba está el buscador (en PC también se abre con la tecla **/**). Entiende palabras sin acentos y sinónimos en inglés: puedes escribir «machine learning» o «aprendizaje automático» y encontrarás lo mismo. Si escribes «qué es token», aparece una **respuesta rápida** del glosario.

## Las partes de cada lección
Todas las lecciones siguen el mismo orden:
1. **Pregunta inicial**: un caso de la vida diaria.
2. **Objetivos**: lo que podrás hacer al terminar.
3. **Explicación** con tablas y ejemplos.
4. **Idea clave**: lo que debes recordar.
5. **Ejemplo resuelto** paso a paso.
6. **Así funciona por dentro**: un laboratorio o un detalle técnico explicado simple.
7. **En la vida real**: un caso o empresa real.
8. **En el abarrotes**: la idea aplicada a un negocio chico.
9. **Mitos y errores frecuentes.**
10. **Actividad práctica** con guía.
11. **Mini-quiz** de 5 preguntas.
12. **Resumen** en 5 puntos.

## Laboratorios y calculadoras
Los **laboratorios** son pequeños modelos de IA que corren en tu navegador: una red neuronal que aprende en vivo, un buscador por significado, un agente que hace pedidos. No mandan tus datos a ningún lado. Las **calculadoras** resuelven cuentas útiles (costo de tokens, punto de reorden, retorno de inversión) y muestran los pasos.

## Modo claro y oscuro
El botón ☾/☀ cambia el tema. Por defecto se usa el de tu sistema.`,
      clave: "Usa el **buscador** para dudas rápidas, el **glosario** para palabras nuevas y los **laboratorios** para ver la idea funcionando.",
      ej: `**Buscar «sobreajuste».**
1. Escribe «sobreajuste» (o «overfitting») en el buscador.
2. Aparecen la lección 4.8, el laboratorio L5 y la entrada del glosario.
3. Abre la lección, lee la idea clave y prueba el laboratorio moviendo el grado de la curva.
4. Haz el mini-quiz para fijarlo.`,
      dentro: "El buscador construye un **índice en memoria** con todos los títulos, textos y términos. Quita acentos, ignora palabras vacías como «el» o «de», reconoce sinónimos y tolera un error de escritura en palabras largas. Es una versión simple de la búsqueda por palabras clave que verás en el módulo 13.",
      real: "Los sistemas de aprendizaje con práctica frecuente y retroalimentación inmediata (como los mini-quizzes) tienen buena evidencia: recordar activamente lo aprendido fija mejor la memoria que releer. Por eso cada lección termina con preguntas.",
      aba: "Doña Mary estudia 20 minutos en el celular mientras no hay clientes. Le basta una lección por día y usa el modo oscuro en la noche.",
      mitos: ["«Releer muchas veces es la mejor forma de aprender.» Es más eficaz responder preguntas y explicar con tus palabras.", "«Los laboratorios usan una IA de internet.» Todos corren en tu navegador, sin conexión."],
      act: ["Busca tres palabras que no conozcas (por ejemplo «token», «RAG» y «agente») y lee su entrada del glosario. Abre después cualquier laboratorio y cambia algún control.", "Fíjate en que el buscador acepta sinónimos: «chatbot» encuentra también «asistente». Si no encuentras algo, prueba con otra palabra o revisa las sugerencias."],
      quiz: [
        { t: "om", p: "¿Qué tecla abre el buscador en una computadora?", o: ["/", "Enter", "F1", "Ctrl"], c: 0, e: "La tecla / lleva el cursor al buscador." },
        { t: "vf", p: "Los laboratorios envían tus datos a una IA en internet.", c: false, e: "Corren completos en tu navegador." },
        { t: "om", p: "¿Qué parte de la lección aplica la idea a un negocio pequeño?", o: ["Mitos", "En el abarrotes", "Resumen", "Objetivos"], c: 1, e: "El recuadro «En el abarrotes» muestra la aplicación práctica." },
        { t: "om", p: "Si escribes «machine learning» en el buscador…", o: ["No encuentra nada porque está en inglés", "Encuentra lo mismo que «aprendizaje automático»", "Abre una página en inglés", "Da error"], c: 1, e: "El buscador conoce sinónimos español-inglés." },
        { t: "om", p: "¿Qué hábito de estudio tiene mejor evidencia?", o: ["Releer muchas veces", "Subrayar todo", "Responder preguntas sobre lo aprendido", "Estudiar todo en un solo día"], c: 2, e: "Recordar activamente (responder preguntas) fija mejor el aprendizaje." }
      ],
      res: ["El buscador entiende sinónimos, quita acentos y ofrece respuestas rápidas.", "Cada lección tiene 12 partes fijas.", "Los laboratorios son modelos pequeños que corren en tu navegador.", "Las calculadoras muestran los pasos y una interpretación.", "Estudiar con preguntas frecuentes funciona mejor que releer."]
    },
    {
      id: "0-3", t: "Mitos y miedos sobre la IA", d: "«Piensa como humano», «sabe todo», «va a quitar todos los trabajos»: qué hay de cierto.", min: 20, e: true, k: "mitos miedos conciencia empleo",
      preg: "¿La IA piensa? ¿Tiene sentimientos? ¿Te va a quitar el trabajo? ¿Qué responderías hoy?",
      obj: ["Distinguir afirmaciones exageradas de afirmaciones razonables sobre la IA.", "Explicar por qué un chatbot puede sonar seguro y estar equivocado.", "Reconocer qué miedos tienen fundamento y cuáles se basan en películas."],
      txt: `Mucho de lo que creemos de la IA viene de películas y titulares. Revisemos los mitos más comunes con lo que sabemos a 2026.

## «La IA piensa como una persona»
Los sistemas actuales, como los chatbots, son modelos matemáticos que aprendieron patrones de enormes cantidades de texto, imágenes o sonido. Producen respuestas muy útiles, pero **no está demostrado que tengan conciencia, emociones o intenciones propias**. Es un debate abierto entre científicos y filósofos; lo que sí sabemos es que funcionan de forma muy distinta a un cerebro.

## «La IA sabe todo»
Un chatbot no consulta una enciclopedia perfecta: genera texto que *suena* probable según lo que aprendió. Por eso a veces **inventa** datos con total seguridad (se llaman **alucinaciones**). Además, su conocimiento tiene una fecha de corte, salvo que pueda buscar en internet.

## «La IA es neutral y objetiva»
Aprende de datos hechos por personas, con sus errores y prejuicios. Si los datos tienen sesgos, el modelo puede repetirlos o amplificarlos.

## «La IA va a quitar todos los trabajos»
La evidencia apunta a algo más matizado: la IA **automatiza tareas**, no puestos completos. Algunos trabajos cambian mucho, algunos desaparecen y aparecen otros. Quien aprende a usarla suele ganar productividad.

## «La IA es una sola cosa»
«IA» es un paraguas: el filtro de spam, el GPS, el reconocimiento de caras y un chatbot son tecnologías distintas.

## Miedos con fundamento
Algunos riesgos sí son reales y los estudiaremos en el módulo 16: estafas con voces clonadas, desinformación, vigilancia, sesgos y mal uso. Entender cómo funciona la IA es la mejor defensa.`,
      clave: "La IA actual es **muy capaz en tareas concretas** pero **no es infalible ni neutral**, y no hay evidencia de que piense o sienta como una persona. Úsala con entusiasmo y con verificación.",
      ej: `**Revisar una afirmación.** Un video dice: «Esta IA se volvió consciente y pidió no ser apagada».
1. ¿Quién lo afirma y con qué prueba? Un video sin fuente.
2. ¿Qué sabemos? Un modelo de lenguaje puede *escribir* frases así porque leyó millones de textos de ciencia ficción.
3. Escribir «tengo miedo» no prueba sentir miedo, igual que un loro no entiende lo que repite.
4. Conclusión: afirmación extraordinaria sin evidencia. Tratarla con escepticismo.`,
      dentro: "Un chatbot elige cada palabra calculando probabilidades sobre miles de opciones posibles (lo verás en el módulo 8). Por eso puede escribir con fluidez sobre cualquier tema… y equivocarse con la misma fluidez.",
      real: "En 2023 un abogado en Nueva York presentó ante un juez un escrito con casos legales inventados por un chatbot; fue sancionado. El caso (Mata contra Avianca) se volvió el ejemplo clásico de por qué hay que verificar.",
      aba: "Doña Mary le preguntó a un chatbot «¿cuánto cuesta el kilo de tortilla en mi colonia?» y le dio un precio inventado. Aprendió que la IA no sabe precios locales actuales: para eso hay que preguntar o revisar fuentes reales.",
      mitos: ["«Si lo dice con seguridad, debe ser verdad.» La seguridad del tono no indica exactitud.", "«Las máquinas son objetivas.» Aprenden de datos humanos, con sesgos incluidos.", "«Todo es como en Terminator.» Los riesgos reales son más cotidianos: estafas, errores, desinformación."],
      act: ["Escribe 5 cosas que creías de la IA antes de este curso. Marca cada una como «mito», «cierta» o «no sé todavía».", "Guarda la lista en tus notas. Al final del curso (lección 20.6) revisa cuáles cambiaste. Lo normal es que varias pasen de «no sé» a una respuesta matizada."],
      quiz: [
        { t: "vf", p: "Está demostrado científicamente que los chatbots actuales tienen conciencia.", c: false, e: "No hay evidencia de eso; es un debate abierto." },
        { t: "om", p: "¿Qué es una «alucinación» de un chatbot?", o: ["Un error de la pantalla", "Una respuesta inventada dicha con seguridad", "Un virus", "Un sueño de la computadora"], c: 1, e: "Es cuando genera información falsa que suena convincente." },
        { t: "om", p: "Según la evidencia actual, la IA tiende a…", o: ["Eliminar todos los trabajos de inmediato", "Automatizar tareas y cambiar trabajos", "No tener efecto en el trabajo", "Solo afectar a los robots"], c: 1, e: "Automatiza tareas; el impacto en empleos es desigual y gradual." },
        { t: "vf", p: "Una IA puede repetir prejuicios presentes en sus datos de entrenamiento.", c: true, e: "Si los datos tienen sesgos, el modelo puede aprenderlos." },
        { t: "om", p: "¿Cuál es un riesgo real y actual de la IA?", o: ["Robots asesinos en todas las calles", "Estafas con voces clonadas", "Que las computadoras se derritan", "Ninguno"], c: 1, e: "Las estafas con voz clonada ya ocurren y son un riesgo cotidiano." }
      ],
      res: ["No hay evidencia de que la IA actual piense o sienta como una persona.", "Los chatbots pueden inventar datos con seguridad (alucinaciones).", "La IA aprende de datos humanos y puede heredar sus sesgos.", "Automatiza tareas más que puestos completos.", "Los riesgos reales son cotidianos: estafas, desinformación, sesgos, vigilancia."]
    }
  ]
});
