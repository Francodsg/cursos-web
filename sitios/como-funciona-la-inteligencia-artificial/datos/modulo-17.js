// M17. El futuro de la IA
registrarModulo({
  id: "m17", n: 17, nivel: 5, titulo: "El futuro de la IA", quizMin: 25, quizN: 15,
  objetivo: "Distinguir tendencias probables de especulación y preparar un plan personal de aprendizaje.",
  clave: "futuro tendencias ia general robots ia fisica trabajos habilidades educacion escenarios actualizarse hype",
  labs: [], calcs: [],
  actividades: ["Escribe tu «plan de habilidades» para los próximos 12 meses (lección 17.4).", "Elige 3 fuentes confiables para mantenerte al día y una regla para no caer en el hype (lección 17.7)."],
  evaluacion: "Quiz de 15 preguntas (25 min). Se aprueba con el 70 %. Al aprobar los quizzes de M16 y M17 obtienes el certificado del Nivel 5.",
  extra: [
    { t: "om", p: "¿Cuál es la actitud más razonable ante predicciones exactas sobre la IA en 2040?", o: ["Tomarlas como escenarios posibles, no como certezas", "Creerlas al pie de la letra", "Ignorar todo el tema", "Vender todo"], c: 0, e: "La incertidumbre es alta.", lec: "17-6" },
    { t: "om", p: "Una habilidad que gana valor con la IA es…", o: ["Hacer buenas preguntas y verificar", "Memorizar listas largas", "Copiar textos", "Escribir a máquina rápido"], c: 0, e: "Criterio y verificación.", lec: "17-4" }
  ],
  lecciones: [
    {
      id: "17-1", t: "Tendencias actuales (a 2026)", d: "Hacia dónde se mueve la IA.", min: 35, e: true, k: "tendencias agentes multimodal razonamiento modelos pequenos costos",
      preg: "Si la IA cambió tanto entre 2022 y 2026, ¿qué cambiará en los próximos años?",
      obj: ["Identificar las tendencias tecnológicas principales.", "Distinguir tendencias con evidencia de promesas.", "Relacionar tendencias con su vida o negocio."],
      txt: `Estas tendencias tienen evidencia clara a 2026 (verifica lo nuevo: cambia rápido).

## Tecnología
1. **Agentes**: modelos que usan herramientas y hacen tareas de varios pasos (módulo 14).
2. **Razonamiento**: más cómputo al responder para problemas difíciles (lección 10.9).
3. **Multimodalidad**: texto, imagen, voz y video en un mismo sistema; conversación por voz natural.
4. **Modelos pequeños y locales**: capaces y baratos, en celulares y computadoras.
5. **Costo por tarea que baja**: el precio de obtener una respuesta de cierta calidad cayó de forma muy marcada año tras año.
6. **IA en todas las herramientas**: oficina, diseño, programación, punto de venta.

## Economía y sociedad
- **Inversión masiva** en centros de datos y energía.
- **Regulación** en marcha (lección 16.10).
- **Adopción desigual**: entre países, sectores y personas.
- **Competencia** entre empresas de EE. UU., China y otros, y modelos de pesos abiertos cada vez más capaces.

## Señales de cautela
- Errores y alucinaciones persisten.
- Muchas empresas todavía no ven retorno claro de sus pilotos de IA.
- Costos energéticos y de chips.

## Para ti
La pregunta útil no es «¿qué hará la IA en 10 años?», sino «**¿qué puedo hacer mejor hoy con lo que ya existe?**».`,
      clave: "Tendencias con evidencia: **agentes, razonamiento, multimodalidad, modelos pequeños, costos a la baja e IA integrada en todo**, con inversión masiva y regulación. La pregunta práctica: ¿qué puedo hacer mejor **hoy**?",
      ej: `**Llevar una tendencia a la práctica.** Tendencia: modelos multimodales con voz.
1. Qué significa: hablar con la IA como por teléfono y que vea lo que le muestras.
2. Para Doña Mary: mostrar a la cámara un producto y preguntar «¿cuánto lo vendo con 25 % de margen si me costó $30?».
3. Precaución: verificar el cálculo y no mostrar documentos con datos personales.`,
      real: "Informes anuales como el AI Index de la Universidad de Stanford documentaron entre 2023 y 2025 caídas muy fuertes en el costo de la inferencia para un nivel de rendimiento dado, y un aumento acelerado de la inversión privada en IA.",
      aba: "Doña Mary no persigue cada novedad. Cada tres meses revisa si una herramienta nueva le ahorra tiempo en algo concreto (pedidos, mensajes, cuentas).",
      mitos: ["«Lo de hoy quedará obsoleto mañana, mejor espero.» Lo que aprendes ahora (cómo funciona) sigue sirviendo.", "«Toda novedad es una revolución.» Muchas son mejoras graduales."],
      act: ["Elige 2 tendencias de la lección y escribe cómo podrían afectar tu trabajo o tu vida en 2 años, con un beneficio y un riesgo cada una.", "Mantén las respuestas concretas: una tarea, un cambio, una precaución. Eso convierte las tendencias en decisiones."],
      quiz: [
        { t: "om", p: "Una tendencia con evidencia clara a 2026 es…", o: ["Agentes que usan herramientas", "Robots conscientes en cada casa", "Fin del uso de internet", "Desaparición de los chips"], c: 0, e: "Ya hay productos así." },
        { t: "om", p: "El costo de obtener respuestas de cierta calidad…", o: ["Ha bajado mucho año tras año", "Ha subido mucho", "Es igual que en 2020", "Es cero"], c: 0, e: "Según informes como el AI Index." },
        { t: "vf", p: "Muchas empresas todavía no ven un retorno claro de sus pilotos de IA.", c: true, e: "Señal de cautela." },
        { t: "om", p: "La pregunta más útil sobre la IA para tu vida es…", o: ["¿Qué puedo hacer mejor hoy con lo que ya existe?", "¿Qué hará en el año 3000?", "¿Quién ganará la carrera?", "Ninguna"], c: 0, e: "Práctica y actual." },
        { t: "om", p: "Los modelos pequeños y locales permiten…", o: ["Usar IA en el celular con más privacidad y menor costo", "Entrenar modelos gigantes", "Eliminar los centros de datos", "Nada"], c: 0, e: "Ejecución local." }
      ],
      res: ["Tendencias: agentes, razonamiento, multimodalidad, modelos pequeños.", "El costo por tarea baja rápido.", "Hay inversión masiva, regulación y competencia global.", "Persisten errores y dudas sobre el retorno.", "Enfócate en lo que puedes mejorar hoy."]
    },
    {
      id: "17-2", t: "IA general: el debate", d: "Qué es, cuándo podría llegar y por qué no hay acuerdo.", min: 40, k: "ia general agi debate predicciones definicion",
      preg: "Algunos directivos dicen que la IA general llegará en pocos años; otros científicos dicen que faltan décadas. ¿Cómo puede haber tanta diferencia?",
      obj: ["Explicar por qué es difícil definir la IA general.", "Presentar los argumentos de distintas posturas.", "Evaluar predicciones con escepticismo sano."],
      txt: `## ¿Qué sería la IA general?
No hay una definición única. Algunas propuestas:
- Un sistema que hace **la mayoría de las tareas cognitivas** que hace una persona, al menos al nivel de un profesional promedio.
- Un sistema que puede **aprender cualquier tarea nueva** con poca experiencia, como una persona.
- Un sistema capaz de hacer **la mayor parte del trabajo económicamente valioso**.
Cada definición lleva a respuestas distintas sobre si «ya llegó» o «falta mucho».

## Argumentos de quienes la ven cerca
- Las capacidades han crecido muy rápido y de forma predecible con la escala.
- Los modelos ya superan a la mayoría de las personas en muchos exámenes.
- Los agentes empiezan a hacer tareas largas de forma autónoma.

## Argumentos de quienes la ven lejos
- Los modelos siguen fallando en razonamiento robusto, sentido común y situaciones nuevas.
- Aprenden con muchos más datos que una persona.
- No actúan bien en el mundo físico.
- Los exámenes no miden lo mismo que el trabajo real.
- Puede faltar alguna idea fundamental nueva.

## Cómo leer predicciones
- ¿Quién la hace y qué gana con ella (inversión, atención)?
- ¿Qué definición usa?
- ¿Qué evidencia concreta presenta?
- Encuestas a investigadores muestran **gran dispersión** de fechas estimadas y cambios de un año a otro.`,
      clave: "No hay acuerdo sobre **qué es** la IA general ni **cuándo** llegaría. Hay argumentos serios a favor de que esté cerca y de que esté lejos. Pregunta siempre: ¿qué definición?, ¿qué evidencia?, ¿quién lo dice y por qué?",
      ej: `**Analizar un titular.** «CEO de empresa de IA: la IA general llegará en 2027».
1. ¿Quién? Alguien cuya empresa busca inversión: incentivo para el optimismo.
2. ¿Definición? No la menciona.
3. ¿Evidencia? Avances recientes en exámenes y agentes (reales).
4. ¿Contraste? Otros expertos dan fechas mucho más lejanas.
5. Conclusión: opinión informada, no certeza. Vale la pena seguir el tema sin tomar decisiones drásticas por un titular.`,
      real: "Encuestas a miles de investigadores publicadas en 2023 y 2024 (AI Impacts) mostraron que las fechas estimadas para que máquinas superen a humanos en todas las tareas se adelantaron respecto a encuestas anteriores, pero con enorme variación entre respuestas.",
      aba: "Doña Mary no necesita saber si la IA general llega en 2030 o en 2060. Le basta con seguir aprendiendo a usar lo que hay y cuidar a sus clientes.",
      mitos: ["«La IA general ya llegó y nadie lo dice.» Depende de la definición; ningún sistema hace todo lo que hace una persona.", "«La IA general es imposible.» No hay prueba de imposibilidad; hay incertidumbre."],
      act: ["Busca dos opiniones opuestas sobre cuándo llegará la IA general (de investigadores, no solo de empresas). Resume cada argumento en 3 líneas.", "Notarás que muchas veces discuten con definiciones distintas. Identificar eso aclara la mitad del desacuerdo."],
      quiz: [
        { t: "om", p: "¿Por qué hay tanto desacuerdo sobre la IA general?", o: ["No hay una definición única y la evidencia admite lecturas distintas", "Porque nadie investiga", "Porque ya llegó", "Porque es ilegal"], c: 0, e: "Definiciones y evidencia." },
        { t: "om", p: "Un argumento de quienes la ven lejos es…", o: ["Los modelos aún fallan en razonamiento robusto y mundo físico", "Los modelos son perfectos", "No hay inversión", "Los chips no existen"], c: 0, e: "Limitaciones actuales." },
        { t: "vf", p: "Las encuestas a investigadores muestran fechas muy dispersas para la IA general.", c: true, e: "Gran variación." },
        { t: "om", p: "Al leer una predicción conviene preguntar…", o: ["Quién la hace, qué definición usa y qué evidencia presenta", "Si el titular es largo", "De qué color es la página", "Nada"], c: 0, e: "Escepticismo sano." },
        { t: "om", p: "Un argumento de quienes la ven cerca es…", o: ["Crecimiento rápido y predecible de capacidades con la escala", "Los modelos no han mejorado", "La IA no tiene usos", "No hay datos"], c: 0, e: "Leyes de escala y agentes." }
      ],
      res: ["La IA general no tiene una definición única.", "Unos la ven cerca por el ritmo de avance.", "Otros la ven lejos por limitaciones persistentes.", "Las encuestas muestran gran dispersión.", "Evalúa quién predice, con qué definición y evidencia."]
    },
    {
      id: "17-3", t: "Robots e IA física", d: "Cuando la IA sale de la pantalla.", min: 35, k: "robots robotica humanoides ia fisica almacenes",
      preg: "¿Por qué una IA puede escribir un ensayo pero un robot todavía tiene problemas para doblar ropa?",
      obj: ["Explicar por qué el mundo físico es difícil para la IA.", "Conocer los avances en robótica con IA.", "Identificar usos actuales y cercanos."],
      txt: `## La paradoja de Moravec
En los años ochenta, Hans Moravec y otros notaron que lo que nos parece difícil (ajedrez, cálculo) es relativamente fácil para las computadoras, y lo que nos parece fácil (caminar, agarrar objetos, doblar ropa) es muy difícil. La evolución tardó millones de años en perfeccionar esas habilidades.

## Por qué es difícil
- **Pocos datos**: hay billones de palabras en internet, pero pocos datos de robots manipulando objetos.
- **El mundo no perdona**: un error físico rompe cosas o lastima.
- **Variedad infinita**: cada objeto pesa, se dobla y resbala distinto.
- **Tiempo real**: hay que reaccionar en milisegundos.

## Avances recientes
- **Modelos de visión-lenguaje-acción**: el mismo tipo de modelo que entiende texto e imágenes genera también acciones de robot («toma la taza roja y ponla en la charola»).
- **Entrenamiento en simulación** y transferencia al mundo real.
- **Aprender de videos** de personas.
- Inversión fuerte en **robots humanoides** desde 2023–2024; demostraciones llamativas, pero usos comerciales aún limitados.

## Dónde ya hay robots con IA
Almacenes y logística, fábricas, cirugía asistida (el cirujano controla), aspiradoras, agricultura, reparto en algunas ciudades, autos (lección 15.6).

## Para un negocio pequeño
A corto plazo, la IA física llegará más como **máquinas especializadas** (cajas de autocobro, básculas que reconocen fruta, refrigeradores con sensores) que como robots humanoides atendiendo.`,
      clave: "Lo fácil para nosotros (moverse, agarrar) es difícil para las máquinas (**paradoja de Moravec**). Hay avances con modelos visión-lenguaje-acción y simulación, pero la IA física avanza más lento que la de texto.",
      ej: `**Comparar dificultad.**
1. Escribir un aviso de promoción: millones de ejemplos de texto; un error se corrige borrando → fácil para la IA.
2. Acomodar huevos en un anaquel: cada huevo es frágil, distinto y cuesta romperlo; casi no hay datos → muy difícil para un robot.
3. Por eso veremos antes IA en el mostrador (mensajes, cuentas) que robots acomodando mercancía en una tienda de barrio.`,
      real: "Grandes empresas de comercio electrónico operan cientos de miles o más de robots móviles en sus almacenes; en 2024–2025 varias empresas de robots humanoides recaudaron grandes inversiones y realizaron pilotos en fábricas, aún a pequeña escala.",
      aba: "La «IA física» que Doña Mary podría ver pronto es una báscula que reconoce la fruta o un refrigerador que avisa cuando la temperatura sube, no un robot que atienda la tienda.",
      mitos: ["«Pronto habrá robots humanoides baratos en todas las casas.» Los usos comerciales aún son limitados.", "«Si la IA escribe tan bien, mover un brazo es fácil.» El mundo físico es mucho más difícil."],
      act: ["Piensa en 5 tareas físicas de tu casa o negocio. Ordénalas de la más fácil a la más difícil para un robot y explica por qué.", "Las más fáciles son repetitivas y con objetos iguales (mover cajas iguales); las más difíciles son variadas y delicadas (doblar ropa, acomodar fruta, atender a un cliente)."],
      quiz: [
        { t: "om", p: "La paradoja de Moravec dice que…", o: ["Lo fácil para humanos (moverse) es difícil para máquinas", "Las máquinas no calculan", "Los robots son baratos", "La IA no existe"], c: 0, e: "Y viceversa." },
        { t: "om", p: "Una razón por la que la robótica avanza más lento es…", o: ["Hay pocos datos de robots manipulando objetos", "No hay motores", "No hay electricidad", "Es ilegal"], c: 0, e: "Escasez de datos físicos." },
        { t: "vf", p: "Los modelos de visión-lenguaje-acción pueden traducir instrucciones en acciones de robot.", c: true, e: "Avance reciente." },
        { t: "om", p: "Hoy los robots con IA son más comunes en…", o: ["Almacenes y fábricas", "Todas las casas", "Las escuelas primarias", "Ningún lugar"], c: 0, e: "Entornos controlados." },
        { t: "om", p: "A corto plazo, en una tienda pequeña es más probable ver…", o: ["Máquinas especializadas como básculas que reconocen productos", "Robots humanoides atendiendo", "Drones en cada pasillo", "Nada"], c: 0, e: "IA física especializada." }
      ],
      res: ["Lo fácil para humanos es difícil para robots (Moravec).", "Faltan datos físicos y los errores cuestan.", "Avances: modelos visión-lenguaje-acción y simulación.", "Robots con IA ya trabajan en almacenes y fábricas.", "En negocios pequeños llegarán como máquinas especializadas."]
    },
    {
      id: "17-4", t: "Trabajos y habilidades del futuro", d: "Qué aprender para trabajar con la IA.", min: 35, e: true, k: "habilidades futuro trabajo aprender competencias plan",
      preg: "Si la IA hace cada vez más tareas, ¿qué conviene que aprendas tú?",
      obj: ["Identificar habilidades que ganan valor con la IA.", "Elaborar un plan personal de habilidades.", "Combinar habilidades técnicas y humanas."],
      txt: `## Habilidades que ganan valor
| Tipo | Ejemplos |
|---|---|
| **Usar bien la IA** | Dar buenas instrucciones, elegir herramientas, verificar resultados |
| **Criterio** | Decidir qué es correcto, útil y ético; detectar errores |
| **Conocimiento del dominio** | Saber de tu oficio, tus clientes, tu comunidad |
| **Trato humano** | Escuchar, negociar, cuidar, liderar, enseñar |
| **Pensamiento crítico** | Separar evidencia de opinión, desconfiar de lo demasiado bueno |
| **Datos básicos** | Hojas de cálculo, leer gráficas, medir resultados |
| **Aprender a aprender** | Adaptarte a herramientas nuevas cada año |

## La combinación ganadora
**Conocimiento de tu área + saber usar IA**. Una enfermera que usa IA bien, un mecánico que la usa para diagnósticos, una tendera que la usa para pedidos: la IA potencia a quien sabe del tema.

## Nuevos trabajos y tareas
Supervisar y evaluar sistemas de IA, preparar datos, integrar herramientas en negocios, capacitar a otros, auditar sesgos, crear contenido con IA, mantenimiento de equipos y centros de datos.

## Tu plan de 12 meses
1. **Mapa**: tus tareas actuales y cuáles puede apoyar la IA.
2. **Una habilidad de IA**: por ejemplo, instrucciones y verificación.
3. **Una habilidad humana**: por ejemplo, atención al cliente o negociación.
4. **Un proyecto real**: aplicar la IA a un problema tuyo.
5. **Revisión** cada 3 meses.`,
      clave: "Ganan valor: **usar bien la IA, criterio, conocimiento de tu área, trato humano, pensamiento crítico, datos básicos y aprender a aprender**. La combinación ganadora es **tu oficio + IA**. Haz un plan de 12 meses.",
      ej: `**Plan de habilidades de Doña Mary.**
1. Mapa: mensajes, pedidos, cuentas, atención, compras.
2. Habilidad de IA: plantillas de instrucciones y verificar cálculos (meses 1–3).
3. Habilidad de datos: llevar ventas en hoja de cálculo (meses 4–6).
4. Habilidad humana: atención a clientes nuevos de la colonia (todo el año).
5. Proyecto: asistente de WhatsApp con su manual (meses 7–9).
6. Revisión trimestral con su hija.`,
      real: "Informes de empleo recientes (como el del Foro Económico Mundial de 2025) señalan entre las habilidades de mayor crecimiento la alfabetización en IA y datos, junto con el pensamiento creativo, la resiliencia y la curiosidad para aprender.",
      aba: "Doña Mary dice que su ventaja no es la IA, sino conocer a cada vecino. La IA le libera tiempo para eso.",
      mitos: ["«Solo los programadores tendrán trabajo.» El conocimiento de cada oficio combinado con IA es muy valioso.", "«Ya soy muy grande para aprender esto.» Las herramientas actuales se usan escribiendo o hablando."],
      act: ["Escribe tu plan de 12 meses con los 5 pasos. Guárdalo en tus notas y pon un recordatorio para revisarlo en 3 meses.", "Un buen plan es pequeño y concreto: una habilidad de IA, una humana, un proyecto real. Lo importante es empezar y revisar."],
      quiz: [
        { t: "om", p: "La combinación que más valor gana es…", o: ["Conocimiento de tu área + saber usar IA", "Solo memorizar", "Evitar la IA", "Solo velocidad al teclear"], c: 0, e: "La IA potencia a quien sabe." },
        { t: "om", p: "Una habilidad humana que gana valor es…", o: ["Trato con personas y criterio", "Copiar textos", "Contar letras", "Repetir tareas"], c: 0, e: "Difícil de automatizar." },
        { t: "vf", p: "Aprender a aprender es importante porque las herramientas cambian cada año.", c: true, e: "Adaptación continua." },
        { t: "om", p: "Un nuevo tipo de tarea relacionada con la IA es…", o: ["Evaluar y supervisar sistemas de IA", "Arreglar máquinas de escribir", "Enviar telegramas", "Ninguna"], c: 0, e: "Supervisión humana." },
        { t: "om", p: "Un buen plan de habilidades incluye…", o: ["Un proyecto real y revisiones periódicas", "Solo leer noticias", "Comprar muchas apps", "Esperar"], c: 0, e: "Práctica y seguimiento." }
      ],
      res: ["Ganan valor: usar IA, criterio, dominio, trato humano, pensamiento crítico.", "Tu oficio + IA es la combinación más fuerte.", "Surgen tareas de supervisión, datos e integración.", "Haz un plan de 12 meses con un proyecto real.", "Revisa tu plan cada 3 meses."]
    },
    {
      id: "17-5", t: "Aprender y enseñar con IA", d: "La IA en el estudio, la casa y la escuela.", min: 30, k: "aprender ensenar educacion hijos estudio tutor",
      preg: "¿Cómo deberían usar la IA tus hijos, tus nietos o tus alumnos?",
      obj: ["Aplicar buenas prácticas de aprendizaje con IA.", "Acompañar a niños y jóvenes en su uso.", "Conocer recomendaciones de organismos educativos."],
      txt: `## Para quien aprende
1. **Primero intenta tú**, luego pide ayuda.
2. Pide que te **explique** y te **pregunte**, no que te dé la respuesta.
3. Pide **ejercicios** y que te corrija.
4. **Explica con tus palabras** lo aprendido (si puedes explicarlo, lo entendiste).
5. Verifica datos importantes.

## Para madres, padres y docentes
- **Edad**: muchos servicios de chatbot exigen edad mínima (por ejemplo, 13 años con permiso, o 18) según sus términos. Revísalos.
- **Acompañar**: usarla juntos al principio, hablar de qué es y qué no es.
- **Reglas claras**: cuándo se permite, para qué, y que se diga cuando se usa.
- **Hablar de riesgos**: información falsa, contenido inapropiado, privacidad, relaciones con «amigos» de IA.
- **Equilibrio**: la IA no reemplaza leer, jugar, hacer deporte ni convivir.

## Recomendaciones institucionales
La UNESCO publicó en 2023 una guía sobre IA generativa en educación e investigación que recomienda, entre otras cosas, regular la edad mínima de uso, proteger los datos de estudiantes y capacitar a docentes.

## Compañeros de IA
Existen apps de «amigos» o «parejas» virtuales. Pueden dar compañía, pero también generar dependencia y exponer datos íntimos. Ha habido casos graves con adolescentes que llevaron a demandas y a cambios en esas plataformas. Conviene vigilar su uso por menores.`,
      clave: "Para aprender: **intenta primero**, pide explicaciones y preguntas, practica y explica con tus palabras. Con niños y jóvenes: **edad mínima, acompañar, reglas claras, hablar de riesgos y equilibrio**.",
      ej: `**Reglas familiares de IA (ejemplo).**
1. La IA se usa para entender y practicar, no para hacer la tarea completa.
2. Siempre se dice en la escuela si se usó y para qué.
3. Nada de datos personales (nombre completo, escuela, dirección, fotos).
4. Si algo da miedo o incomoda, se le cuenta a un adulto.
5. Pantallas apagadas en la cena.`,
      real: "La «Guía para la IA generativa en la educación y la investigación» de la UNESCO (2023) recomendó, entre otras medidas, establecer una edad mínima de 13 años para el uso de herramientas de IA generativa en el aula y proteger la privacidad de los estudiantes.",
      aba: "La nieta de Doña Mary usa la IA para practicar inglés con el vocabulario de la tienda. La regla: primero escribe sus frases y luego le pide a la IA que las corrija y explique.",
      mitos: ["«Prohibir la IA a los jóvenes resuelve todo.» La usarán igual; mejor acompañar y enseñar.", "«Si la usan para estudiar, aprenden automáticamente.» Depende de cómo la usen."],
      act: ["Escribe 5 reglas de uso de IA para tu casa o tu salón, inspiradas en el ejemplo. Compártelas con tu familia o grupo.", "Las mejores reglas se acuerdan juntos y se explican. Incluye al menos una sobre privacidad y una sobre honestidad."],
      quiz: [
        { t: "om", p: "Un buen hábito al estudiar con IA es…", o: ["Intentar primero y luego pedir explicaciones", "Pedir la respuesta sin intentar", "Copiar sin leer", "No verificar nada"], c: 0, e: "El esfuerzo propio importa." },
        { t: "om", p: "La UNESCO recomendó en 2023 una edad mínima de…", o: ["13 años para usar IA generativa en el aula", "5 años", "30 años", "Ninguna"], c: 0, e: "En su guía de IA generativa." },
        { t: "vf", p: "Las apps de «amigos» de IA pueden generar dependencia y exponer datos íntimos.", c: true, e: "Conviene vigilar su uso por menores." },
        { t: "om", p: "Con niños, lo más recomendable es…", o: ["Acompañar y poner reglas claras", "Dejarlos solos sin hablar del tema", "Darles todas tus contraseñas", "Ignorar"], c: 0, e: "Acompañamiento." },
        { t: "om", p: "Explicar con tus palabras lo aprendido sirve para…", o: ["Comprobar que lo entendiste", "Perder el tiempo", "Gastar tokens", "Nada"], c: 0, e: "Si puedes explicarlo, lo entendiste." }
      ],
      res: ["Intenta primero, pide explicaciones y ejercicios.", "Explica con tus palabras y verifica.", "Con menores: edad mínima, acompañar, reglas y riesgos.", "La UNESCO publicó recomendaciones en 2023.", "Cuidado con los «compañeros» de IA."]
    },
    {
      id: "17-6", t: "Escenarios 2030–2040", d: "Futuros posibles, no profecías.", min: 35, k: "escenarios futuro 2030 2040 prospectiva",
      preg: "¿Cómo será tu trabajo, tu ciudad y tu negocio en 2035 con la IA? ¿Hay una sola respuesta?",
      obj: ["Usar escenarios para pensar el futuro.", "Describir escenarios posibles para la IA.", "Identificar acciones útiles en cualquier escenario."],
      txt: `Los **escenarios** no son predicciones: son historias plausibles que ayudan a prepararse para varios futuros. Estos cuatro combinan dos incertidumbres: **qué tan rápido mejora la IA** y **qué tan bien la gobernamos y distribuimos sus beneficios**.

| | Gobernanza y reparto **buenos** | Gobernanza y reparto **malos** |
|---|---|---|
| **Avance rápido** | **Abundancia compartida**: la IA acelera la ciencia, la salud y la productividad; hay transición laboral con apoyo; servicios más baratos | **Concentración**: grandes beneficios para pocos; desempleo en algunos sectores; vigilancia; desinformación |
| **Avance gradual** | **Herramienta útil**: la IA mejora oficios y servicios poco a poco; adaptación tranquila | **Desencanto**: inversiones que no rinden, promesas incumplidas, brechas entre países |

## Señales para saber hacia dónde vamos
- Capacidades de agentes en tareas largas reales.
- Datos de empleo y salarios por sector.
- Precio de la IA y acceso en países de ingresos bajos y medios.
- Leyes y cooperación internacional.
- Incidentes graves de seguridad o mal uso.

## Acciones que sirven en cualquier escenario («sin arrepentimiento»)
1. Aprender a usar la IA con criterio.
2. Fortalecer habilidades humanas y conocimiento de tu oficio.
3. Cuidar tus datos y tu seguridad digital.
4. Diversificar ingresos o clientes.
5. Participar: informarte y opinar sobre cómo se regula la IA en tu comunidad.`,
      clave: "Los **escenarios** combinan incertidumbres (velocidad del avance y calidad de la gobernanza) para imaginar futuros posibles. Lo inteligente son las **acciones «sin arrepentimiento»** que sirven en cualquiera de ellos.",
      ej: `**El abarrotes en dos escenarios (2035).**
1. «Herramienta útil»: Doña Mary usa asistentes para pedidos y mensajes; su tienda sigue siendo el punto de encuentro del barrio.
2. «Concentración»: grandes plataformas de reparto con IA compiten con precios muy bajos; las tiendas de barrio que sobreviven son las que ofrecen trato cercano, fiado y servicios locales.
Acción sin arrepentimiento en ambos: reforzar la relación con los vecinos y usar IA para ahorrar tiempo y dinero.`,
      real: "Organismos como la OCDE y centros de prospectiva de varios gobiernos usan escenarios para planear políticas de IA, precisamente porque las predicciones puntuales han fallado muchas veces en la historia de la tecnología.",
      aba: "Doña Mary decidió dos acciones que le sirven pase lo que pase: tener sus ventas en una hoja de cálculo y ampliar su servicio de pedidos por WhatsApp para los vecinos mayores.",
      mitos: ["«El futuro ya está escrito por las empresas tecnológicas.» Depende también de leyes, sociedad y decisiones de personas.", "«Si no sé qué pasará, no puedo prepararme.» Las acciones sin arrepentimiento sirven en cualquier futuro."],
      act: ["Escribe cómo sería tu trabajo o tu negocio en 2035 en dos escenarios opuestos de la tabla. Luego anota 3 acciones que te sirvan en ambos.", "Las acciones que aparecen en ambos escenarios son tus prioridades. Suelen ser: aprender, fortalecer relaciones y cuidar tu información."],
      quiz: [
        { t: "om", p: "Un escenario es…", o: ["Una historia plausible para prepararse, no una predicción", "Un hecho seguro", "Un teatro", "Una ley"], c: 0, e: "Herramienta de prospectiva." },
        { t: "om", p: "Las dos incertidumbres de la tabla son…", o: ["Velocidad del avance y calidad de la gobernanza", "Color y tamaño", "Precio del pan y clima", "Ninguna"], c: 0, e: "Ejes del análisis." },
        { t: "vf", p: "Las acciones «sin arrepentimiento» sirven en cualquier escenario.", c: true, e: "Por eso son prioritarias." },
        { t: "om", p: "Una señal para saber hacia dónde vamos es…", o: ["Datos de empleo y salarios por sector", "El color de los logos", "El número de memes", "La hora del día"], c: 0, e: "Evidencia observable." },
        { t: "om", p: "Una acción sin arrepentimiento es…", o: ["Cuidar tus datos y tu seguridad digital", "Vender todo por miedo", "Ignorar la IA", "Apostar todo a una predicción"], c: 0, e: "Útil en cualquier futuro." }
      ],
      res: ["Los escenarios no son predicciones.", "Combinan la velocidad del avance y la calidad de la gobernanza.", "Hay futuros de abundancia, concentración, herramienta útil o desencanto.", "Observa señales: capacidades, empleo, precios, leyes, incidentes.", "Prioriza acciones sin arrepentimiento."]
    },
    {
      id: "17-7", t: "Cómo mantenerte actualizado sin caer en el «hype»", d: "Fuentes, hábitos y filtros.", min: 25, e: true, k: "actualizado fuentes hype noticias aprender continuo",
      preg: "Cada semana sale «la IA que lo cambia todo». ¿Cómo distingues lo importante del ruido?",
      obj: ["Elegir fuentes confiables.", "Aplicar filtros contra el hype.", "Crear un hábito sostenible de actualización."],
      txt: `## El problema
La IA genera muchísimo ruido: anuncios, influencers, titulares exagerados y miedo. Seguir todo es imposible y agotador.

## Fuentes confiables (tipos)
- **Documentación oficial** de las herramientas que usas.
- **Informes anuales** independientes (por ejemplo, el AI Index de Stanford, informes de la OCDE).
- **Periodismo especializado** con fuentes y correcciones.
- **Investigadores y docentes** que explican con evidencia y reconocen incertidumbre.
- **Comunidades de tu oficio** que comparten usos reales.
Ver [Fuentes recomendadas](#/fuentes).

## Filtros contra el hype
1. **¿Me sirve en algo concreto?** Si no cambia nada de lo que hago, puedo ignorarlo.
2. **¿Quién gana con que lo crea?**
3. **¿Hay demostración real o solo un video editado?**
4. **¿Lo puedo probar yo con mis tareas?**
5. **Espera unas semanas**: lo realmente importante sigue en las noticias.

## Un hábito sostenible
- 20 minutos a la semana para leer novedades seleccionadas.
- Una vez al mes, probar **una** herramienta o función nueva con una tarea real.
- Cada 3 meses, revisar tu plan de habilidades (lección 17.4).

## Lo que no cambia
Lo que aprendiste en este curso (datos, entrenamiento, probabilidades, tokens, atención, RAG, agentes, riesgos) es la base para entender cualquier novedad. Las herramientas cambian; las ideas de fondo duran mucho más.`,
      clave: "Elige **pocas fuentes confiables**, aplica **filtros** (¿me sirve?, ¿quién gana?, ¿lo puedo probar?) y mantén un **hábito pequeño**: 20 minutos semanales y una prueba al mes. Las ideas de fondo de este curso duran.",
      ej: `**Filtrar una novedad.** Titular: «Nueva IA reemplaza a los contadores».
1. ¿Me sirve? Quizá para entender mis cuentas.
2. ¿Quién gana? Una empresa que vende el producto.
3. ¿Demostración real? Un video promocional.
4. ¿Puedo probarlo? Sí, con una tarea pequeña (clasificar gastos de un mes) sin datos sensibles.
5. Resultado: ayuda a clasificar, pero no reemplaza a su contador para impuestos. Lo usa como apoyo.`,
      real: "El ciclo de expectativas («hype cycle») de la consultora Gartner describe cómo muchas tecnologías pasan por un pico de expectativas exageradas, una caída de desencanto y luego una adopción productiva más realista; la IA generativa siguió un patrón parecido entre 2023 y 2025.",
      aba: "Doña Mary sigue una sola fuente de noticias de tecnología y un grupo de comerciantes de su colonia que comparten qué les funciona. No le hace caso a anuncios de «IA mágica».",
      mitos: ["«Hay que seguir todas las novedades para no quedarse atrás.» Pocas fuentes y práctica real son suficientes.", "«Lo que aprendí hoy será inútil en un año.» Las ideas de fondo duran mucho más que las herramientas."],
      act: ["Elige 3 fuentes confiables (puedes partir de la sección Fuentes), escribe tu regla anti-hype en una frase y agenda 20 minutos semanales para actualizarte.", "Ejemplo de regla: «Solo pruebo una herramienta nueva si resuelve un problema que ya tengo y la puedo probar gratis con datos no sensibles»."],
      quiz: [
        { t: "om", p: "Un buen filtro contra el hype es preguntar…", o: ["¿Me sirve en algo concreto y lo puedo probar?", "¿Tiene muchos likes?", "¿Es nuevo?", "¿Es caro?"], c: 0, e: "Utilidad y prueba." },
        { t: "om", p: "Una fuente confiable suele…", o: ["Citar evidencia y reconocer incertidumbre", "Prometer milagros", "Ocultar sus fuentes", "Vender cursos de riqueza rápida"], c: 0, e: "Evidencia y honestidad." },
        { t: "vf", p: "Esperar unas semanas ayuda a ver si una novedad era realmente importante.", c: true, e: "Lo importante permanece." },
        { t: "om", p: "Un hábito sostenible es…", o: ["20 minutos semanales y una prueba al mes", "Leer todo el día", "Nunca informarse", "Comprar cada app nueva"], c: 0, e: "Pequeño y constante." },
        { t: "om", p: "Lo que más dura de este curso es…", o: ["Las ideas de fondo: datos, tokens, atención, RAG, riesgos", "Los nombres de las apps", "Los precios", "Los logos"], c: 0, e: "Base para entender novedades." }
      ],
      res: ["La IA produce mucho ruido y hype.", "Elige pocas fuentes confiables.", "Filtra: utilidad, intereses, demostración, prueba propia, esperar.", "Mantén un hábito pequeño y constante.", "Las ideas de fondo duran más que las herramientas."]
    }
  ]
});
