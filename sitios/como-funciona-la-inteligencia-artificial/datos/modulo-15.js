// M15. Aplicaciones: negocios, salud, autos y vida diaria
registrarModulo({
  id: "m15", n: 15, nivel: 4, titulo: "Aplicaciones: negocios, salud, autos y vida diaria", quizMin: 30, quizN: 20,
  objetivo: "Describir aplicaciones reales de la IA por sector, con sus beneficios, límites y riesgos.",
  clave: "aplicaciones negocios atencion ventas marketing finanzas fraude credito salud diagnostico imagenes medicamentos alphafold autos autonomos sensores educacion hogar celular clima agricultura",
  labs: ["L27", "L28"], calcs: [],
  actividades: ["Prueba el [recomendador](#/lab/L28) con 5 productos y anota qué acomodo de anaqueles sugerirías.", "En [El auto que ve](#/lab/L27), encuentra la velocidad máxima segura con niebla y solo cámara, y luego con radar.", "Elige un sector y escribe una ficha: aplicación, beneficio, límite y riesgo."],
  evaluacion: "Quiz de 20 preguntas (30 min). Se aprueba con el 70 %. Al aprobar todos los quizzes de M12 a M15 obtienes el certificado del Nivel 4.",
  extra: [
    { t: "emp", p: "Relaciona cada sector con una aplicación típica de IA.", pares: [["Finanzas", "Detección de fraude con tarjeta"], ["Salud", "Apoyo en la lectura de radiografías"], ["Comercio", "Recomendaciones de productos"], ["Campo", "Detección de plagas con imágenes"]], e: "Cada sector usa la IA para su problema principal.", lec: "15-10" },
    { t: "om", p: "Un auto con asistente de carril y control de crucero adaptativo, donde el conductor debe vigilar siempre, es nivel…", o: ["2", "5", "0", "4"], c: 0, e: "Asistencia parcial: el humano es responsable.", lec: "15-6" }
  ],
  lecciones: [
    {
      id: "15-1", t: "Negocios: atención y ventas", d: "Chatbots, recomendaciones y pronósticos.", min: 40, e: true, lab: "L28", k: "negocios atencion al cliente ventas recomendaciones pronostico demanda",
      preg: "¿En qué parte de un negocio la IA da resultados más rápido: atender, vender o planear?",
      obj: ["Identificar usos de IA en atención, ventas y planeación.", "Explicar cómo funciona un recomendador simple.", "Reconocer límites en la atención automatizada."],
      txt: `## Atención al cliente
- **Chatbots y asistentes** que responden preguntas frecuentes las 24 horas, con RAG sobre los documentos del negocio.
- **Clasificar y priorizar** mensajes (pedido, queja, pregunta).
- **Ayudar al personal**: sugerir respuestas, resumir el historial del cliente.
Buena práctica: avisar que responde un asistente y permitir hablar con una persona.

## Ventas
- **Recomendaciones**: «quien compra esto también compra…». Se basan en canastas de compra y similitud entre clientes o productos.
- **Precios dinámicos**: ajustar precios según demanda (aerolíneas, transporte). Puede generar molestia si no es transparente.
- **Prospectos**: priorizar clientes con más probabilidad de compra.

## Planeación
- **Pronóstico de demanda**: cuánto pedir de cada producto (módulo 19).
- **Inventario**: alertas de reorden.
- **Análisis de ventas**: preguntar a los datos en lenguaje natural («¿qué vendí más en diciembre?»).

## Lo que muestran los estudios
Un estudio con más de 5 000 agentes de atención al cliente (Brynjolfsson y colegas, 2023) encontró que un asistente de IA aumentó en promedio 14 % los casos resueltos por hora, con mayor beneficio para los trabajadores con menos experiencia.

## Límites
Los clientes se frustran con bots que no entienden o no dejan hablar con una persona. Un error del bot (precio equivocado, promesa falsa) es responsabilidad del negocio.`,
      clave: "En negocios, la IA ayuda a **atender** (asistentes y clasificación), **vender** (recomendaciones) y **planear** (pronósticos). Funciona mejor apoyando a las personas; un error del bot es responsabilidad del negocio.",
      ej: `**Recomendación con canastas.** De 25 tickets, 6 llevan papas; de esos, 4 llevan también refresco.
1. Confianza: 4/6 ≈ 67 % de quienes llevan papas llevan refresco.
2. El refresco aparece en 4 de cada 25 tickets en general (16 %).
3. Elevación (lift) ≈ 0,67 / 0,16 ≈ 4,2: se compran juntos mucho más de lo esperado.
4. Acción: acomodar papas junto al refrigerador de refrescos o hacer un combo.`,
      dentro: "El laboratorio de abajo (L28) calcula confianza y elevación con los tickets del abarrotes. Toca distintos productos.",
      real: "En 2024 un tribunal de Canadá ordenó a Air Canada respetar una política de reembolso que su chatbot había inventado; el tribunal concluyó que la empresa era responsable de lo que decía su asistente.",
      aba: "Con las canastas, Doña Mary descubrió que café y pan dulce van juntos por la mañana. Puso el pan junto a la cafetera de 7 a 10 h y subieron las ventas de ambos.",
      mitos: ["«Un chatbot puede reemplazar toda la atención al cliente.» Funciona mejor con opción de hablar con una persona.", "«Si el bot se equivoca, no es culpa del negocio.» El negocio responde por lo que dice su bot."],
      act: ["Revisa 20 tickets reales (o inventados realistas) y calcula la confianza entre dos productos que sospeches que van juntos.", "Si la confianza es alta y el producto acompañante no es muy común en general (elevación > 1), vale la pena acomodarlos juntos o crear un combo."],
      quiz: [
        { t: "om", p: "Un recomendador de canastas calcula…", o: ["Qué productos se compran juntos", "El precio del dólar", "La temperatura", "La ruta del repartidor"], c: 0, e: "Reglas de asociación." },
        { t: "om", p: "Una elevación (lift) mayor que 1 significa que dos productos…", o: ["Se compran juntos más de lo esperado por azar", "Nunca se compran juntos", "Tienen el mismo precio", "Son iguales"], c: 0, e: "Hay asociación." },
        { t: "vf", p: "Un negocio puede ser responsable de lo que promete su chatbot.", c: true, e: "Caso Air Canada, 2024." },
        { t: "om", p: "Según el estudio de 2023 con agentes de atención, los más beneficiados por la IA fueron…", o: ["Los trabajadores con menos experiencia", "Los gerentes", "Nadie", "Los clientes que no compraron"], c: 0, e: "Ayudó más a los novatos." },
        { t: "om", p: "Una buena práctica con chatbots de atención es…", o: ["Avisar que es un asistente y permitir hablar con una persona", "Ocultar que es un bot", "Impedir el contacto humano", "Responder solo con emojis"], c: 0, e: "Transparencia y escalamiento." }
      ],
      res: ["La IA ayuda en atención, ventas y planeación.", "Los recomendadores usan canastas y similitud.", "Los asistentes aumentan la productividad, sobre todo de novatos.", "El negocio responde por lo que dice su bot.", "Siempre ofrecer la opción de hablar con una persona."]
    },
    {
      id: "15-2", t: "Marketing y contenido", d: "Textos, imágenes y segmentación.", min: 35, k: "marketing contenido redes sociales publicidad segmentacion",
      preg: "Si puedes generar 50 publicaciones en una hora, ¿se vuelve mejor tu marketing?",
      obj: ["Usar la IA para crear contenido de marketing.", "Entender la segmentación de clientes.", "Reconocer los riesgos de contenido genérico o engañoso."],
      txt: `## Crear contenido
- **Textos**: publicaciones, descripciones de productos, correos, guiones de video.
- **Imágenes y video**: carteles, fotos de producto mejoradas, animaciones cortas.
- **Variantes**: varias versiones para probar cuál funciona mejor (pruebas A/B).
- **Traducción y adaptación** a otros públicos.

## Segmentar
Agrupar clientes (lección 5.6) para enviar mensajes distintos: promoción de despensa a quienes compran en quincena, café a los madrugadores. Las plataformas publicitarias usan modelos para mostrar anuncios a quienes probablemente respondan.

## Lo que funciona
1. La IA hace el **borrador**; tú pones la **voz**, los datos reales y el toque local.
2. Menos pero mejor: 3 publicaciones útiles superan a 20 genéricas.
3. Mide: ¿qué publicación trajo clientes?

## Riesgos
- **Contenido genérico** que suena igual al de todos.
- **Errores**: precios o promociones inventadas.
- **Engaño**: imágenes que no corresponden al producto real, testimonios falsos.
- **Derechos**: usar estilos de artistas, logos o música sin licencia.
- **Privacidad**: segmentar con datos que los clientes no autorizaron.`,
      clave: "La IA acelera el marketing (textos, imágenes, variantes, segmentación), pero lo que funciona es **borrador de IA + voz y datos reales tuyos + medir resultados**. Evita contenido genérico, engañoso o sin derechos.",
      ej: `**Una prueba A/B sencilla.**
1. Versión A: «Despensa básica a $199 esta quincena.»
2. Versión B: «¡Vecino! Llévate arroz, frijol, aceite y azúcar por $199 esta quincena 🛒»
3. Se envía A a la mitad de los contactos y B a la otra mitad.
4. Resultado: A → 8 respuestas; B → 15 respuestas. Se usa el estilo de B en adelante.`,
      real: "Las grandes plataformas de publicidad digital incorporaron desde 2023 herramientas que generan automáticamente variantes de anuncios (textos e imágenes) y eligen a quién mostrarlas.",
      aba: "Doña Mary genera con IA 3 versiones del mensaje de la promoción, elige la que suena más a ella, y la manda a su lista de clientes que aceptaron recibir promociones.",
      mitos: ["«Más publicaciones siempre traen más clientes.» La calidad y la relevancia importan más.", "«Puedo usar cualquier imagen que genere.» Hay que revisar que no engañe ni copie marcas."],
      act: ["Pide a un chatbot 3 versiones de una publicación para tu negocio o un evento. Reescribe la mejor con tus palabras y un dato concreto (precio, horario, ubicación).", "La versión final debe sonar a ti y contener datos reales verificados. Si puedes, mide cuál versión genera más respuestas."],
      quiz: [
        { t: "om", p: "Una prueba A/B consiste en…", o: ["Comparar dos versiones con públicos distintos y medir", "Usar dos computadoras", "Escribir dos veces lo mismo", "Borrar la versión B"], c: 0, e: "Medir cuál funciona mejor." },
        { t: "om", p: "Segmentar clientes sirve para…", o: ["Enviar mensajes adecuados a cada grupo", "Cobrar más a todos", "Borrar clientes", "Nada"], c: 0, e: "Relevancia." },
        { t: "vf", p: "Usar imágenes generadas que no corresponden al producto real puede engañar al cliente.", c: true, e: "Riesgo ético y legal." },
        { t: "om", p: "La mejor forma de usar la IA en marketing es…", o: ["Borrador de IA + tu voz y datos reales + medir", "Publicar todo sin leer", "Copiar a la competencia", "Inventar testimonios"], c: 0, e: "La IA ayuda, tú decides." },
        { t: "om", p: "Un riesgo del contenido generado en masa es…", o: ["Que suene genérico, igual al de todos", "Que sea demasiado personal", "Que use pocos tokens", "Ninguno"], c: 0, e: "Pierde identidad." }
      ],
      res: ["La IA genera textos, imágenes y variantes de marketing.", "La segmentación envía mensajes relevantes a cada grupo.", "Funciona mejor con tu voz, datos reales y medición.", "Riesgos: genérico, errores, engaño, derechos, privacidad.", "Mide qué contenido trae clientes."]
    },
    {
      id: "15-3", t: "Finanzas: fraude y crédito", d: "Detección de anomalías y sesgos en el crédito.", min: 35, k: "finanzas fraude credito puntaje riesgo bancos sesgo",
      preg: "¿Cómo sabe tu banco que una compra con tu tarjeta en otro país «no fuiste tú»?",
      obj: ["Explicar la detección de fraude con IA.", "Describir el uso de IA en decisiones de crédito.", "Reconocer los riesgos de sesgo y la necesidad de explicación."],
      txt: `## Fraude
Los bancos analizan cada transacción en milisegundos con modelos que combinan:
- **Patrones de fraude conocidos** (supervisado): compras parecidas a fraudes confirmados.
- **Anomalías** (no supervisado): compras muy distintas a tu comportamiento normal (lugar, hora, monto, comercio).
Resultado: aprobar, pedir verificación (un mensaje al celular) o bloquear. El reto es equilibrar **falsos positivos** (bloquear compras legítimas) y **falsos negativos** (dejar pasar fraudes), como vimos en la lección 4.9.

## Crédito
Los modelos estiman la probabilidad de que una persona pague. Algunas financieras usan **datos alternativos** (pagos de servicios, uso del celular) para dar crédito a quien no tiene historial bancario. Esto puede **incluir** a más personas… o **discriminar** si los datos reflejan desigualdades.

## Requisitos de explicación
En muchos países, si te niegan un crédito tienes derecho a saber las razones principales. Por eso en crédito se prefieren modelos explicables o herramientas que expliquen qué factores pesaron.

## Otros usos
- Atención y asesoría básica con chatbots.
- Análisis de documentos (contratos, estados financieros).
- Cumplimiento: detectar lavado de dinero.
- Inversión automatizada (con riesgos de que muchos modelos reaccionen igual a la vez).`,
      clave: "En finanzas, la IA detecta **fraudes** (patrones y anomalías) y estima **riesgo de crédito**. Debe equilibrar falsas alarmas y fraudes, evitar **sesgos** y poder **explicar** decisiones que afectan a personas.",
      ej: `**Una transacción sospechosa.** Tu patrón: compras en tu ciudad, de día, entre $50 y $800.
1. Compra nueva: $9 500 a las 3:00 a. m. en otro país, en una tienda de electrónicos.
2. Anomalía alta en lugar, hora y monto.
3. El modelo da 92 % de probabilidad de fraude → el banco bloquea y te envía un mensaje.
4. Si fuiste tú (estás de viaje), confirmas y se aprueba. Por eso conviene avisar al banco antes de viajar.`,
      real: "Las redes de tarjetas usan modelos de aprendizaje automático para evaluar en tiempo real miles de millones de transacciones; reportan que estos sistemas evitan pérdidas por fraude de miles de millones de dólares al año.",
      aba: "La terminal de cobro de Doña Mary rechazó una tarjeta clonada gracias a la detección de fraude del banco del cliente. Para ella, la regla es simple: nunca cobrar «a mano» con el número de una tarjeta que le dictan por teléfono.",
      mitos: ["«Si el banco me bloqueó, el sistema está roto.» Es el costo de los falsos positivos para frenar fraudes.", "«Los algoritmos de crédito son objetivos.» Pueden heredar sesgos de los datos."],
      act: ["Revisa en la app de tu banco si tienes alertas de compras activadas y si puedes avisar de viajes. Activa las alertas si no lo están.", "Las alertas inmediatas te permiten detectar fraudes en minutos. Si una alerta te pide un código o contraseña por llamada, es estafa: el banco no lo pide así."],
      quiz: [
        { t: "om", p: "Una compra de madrugada en otro país por un monto inusual es para el modelo una…", o: ["Anomalía", "Compra normal", "Recomendación", "Regresión"], c: 0, e: "Se aleja de tu patrón." },
        { t: "om", p: "Bloquear una compra legítima es un…", o: ["Falso positivo", "Falso negativo", "Verdadero positivo", "Verdadero negativo"], c: 0, e: "Alarma sin fraude real." },
        { t: "vf", p: "Usar datos alternativos para el crédito puede incluir a más personas, pero también discriminar.", c: true, e: "Depende de los datos." },
        { t: "om", p: "En crédito se prefieren modelos explicables porque…", o: ["Las personas tienen derecho a conocer las razones de una negativa", "Son más bonitos", "No usan datos", "Son más caros"], c: 0, e: "Requisito en muchos países." },
        { t: "om", p: "Si alguien te llama del «banco» pidiendo tu código de verificación…", o: ["Es una estafa: cuelga", "Dáselo rápido", "Pídele que repita", "Mándalo por WhatsApp"], c: 0, e: "Los bancos no lo piden así." }
      ],
      res: ["La IA detecta fraudes combinando patrones y anomalías.", "Hay que equilibrar falsos positivos y negativos.", "En crédito, puede incluir o discriminar según los datos.", "Las decisiones de crédito deben poder explicarse.", "También se usa en atención, documentos y cumplimiento."]
    },
    {
      id: "15-4", t: "Salud: diagnóstico por imágenes", d: "Radiografías, retina y apoyo al médico.", min: 40, e: true, k: "salud medicina diagnostico imagenes radiografias retina mamografia apoyo medico",
      preg: "Si una IA detecta un problema en una radiografía tan bien como un especialista, ¿ya no hace falta el médico?",
      obj: ["Describir usos de IA en imágenes médicas.", "Explicar por qué la IA apoya y no reemplaza al médico.", "Usar con cuidado chatbots para dudas de salud."],
      txt: `## Imágenes médicas
Las redes de visión (módulo 7) se entrenan con miles de imágenes etiquetadas por especialistas:
- **Retina**: detección de retinopatía diabética, una causa de ceguera evitable. En 2018 la FDA de Estados Unidos autorizó un sistema autónomo para detectarla en atención primaria.
- **Mamografías**: estudios en Europa (por ejemplo, un ensayo en Suecia publicado en 2023) mostraron que la IA puede apoyar la lectura, detectando cánceres con menos carga de trabajo para los radiólogos.
- **Radiografías de tórax, piel, patología, tomografías**.
A 2026, cientos de dispositivos médicos con IA tienen autorización regulatoria, la mayoría en radiología.

## Apoyo, no reemplazo
- La IA ve **una imagen**; el médico integra historia clínica, síntomas, exploración y preferencias del paciente.
- Los modelos pueden fallar con **otras máquinas, otros hospitales u otras poblaciones** distintas a las de entrenamiento.
- La **responsabilidad** es del profesional y del sistema de salud.
El mejor resultado suele ser **médico + IA**.

## Chatbots y salud
Sirven para **entender** términos, preparar preguntas para tu consulta o resumir indicaciones. No sirven para **diagnosticar** ni cambiar tratamientos. Ante síntomas graves (dolor de pecho, dificultad para respirar, señales de derrame), **emergencias de inmediato**.

## Otros usos
Notas clínicas automáticas a partir de la conversación médico-paciente, triaje, predicción de riesgo en hospitales, descubrimiento de fármacos (lección 15.5).`,
      clave: "La IA ya ayuda a leer **retinas, mamografías y radiografías**, con autorizaciones oficiales. Funciona mejor **apoyando al médico**, que integra todo el caso y tiene la responsabilidad. Un chatbot **no diagnostica**.",
      ej: `**Usar un chatbot con responsabilidad.** Te dieron un estudio con la palabra «hipertrofia».
1. Bien: «Explícame en palabras sencillas qué significa “hipertrofia ventricular izquierda” y qué preguntas puedo hacerle a mi cardiólogo».
2. Mal: «¿Qué medicina tomo para eso y en qué dosis?».
3. Usa la explicación para entender, y lleva tus preguntas a la consulta.`,
      real: "En 2018 la FDA autorizó IDx-DR, el primer sistema de IA autorizado en Estados Unidos para dar un resultado de detección de retinopatía diabética sin que un especialista interprete la imagen; está pensado para consultorios de atención primaria.",
      aba: "Un cliente le preguntó a Doña Mary qué pastilla tomar para el dolor de pecho porque «lo vio en el chatbot». Ella le dijo que llamara a emergencias. La IA no sustituye una consulta.",
      mitos: ["«La IA ya es mejor que los médicos.» En tareas puntuales puede igualarlos; el diagnóstico completo es más que una imagen.", "«Si el chatbot lo dice, puedo cambiar mi tratamiento.» Nunca sin hablar con tu médico."],
      act: ["Escribe 3 preguntas que llevarías a una consulta médica sobre un tema de salud tuyo o de tu familia, con ayuda de un chatbot para entender los términos.", "Pide al chatbot «explícame en lenguaje sencillo» y «qué preguntas puedo hacer». No le pidas dosis ni diagnósticos. Lleva la lista impresa o en el celular a la consulta."],
      quiz: [
        { t: "om", p: "¿En qué área médica hay más dispositivos de IA autorizados?", o: ["Radiología e imágenes", "Cirugía de corazón robótica autónoma", "Psiquiatría", "Odontología únicamente"], c: 0, e: "La mayoría son de imágenes." },
        { t: "om", p: "El mejor resultado en diagnóstico suele ser…", o: ["Médico apoyado por IA", "Solo IA", "Solo chatbot", "Nadie"], c: 0, e: "Combinación." },
        { t: "vf", p: "Un modelo entrenado en un hospital puede funcionar peor en otro con otras máquinas o poblaciones.", c: true, e: "Cambio en la distribución de los datos." },
        { t: "om", p: "Un buen uso de un chatbot en salud es…", o: ["Entender términos y preparar preguntas para tu médico", "Elegir la dosis de un medicamento", "Diagnosticar un dolor de pecho", "Cambiar tu tratamiento"], c: 0, e: "Comprender, no decidir." },
        { t: "om", p: "Ante dolor de pecho intenso, lo correcto es…", o: ["Llamar a emergencias de inmediato", "Preguntar al chatbot", "Esperar a mañana", "Buscar un remedio en internet"], c: 0, e: "Puede ser una emergencia." }
      ],
      res: ["La IA apoya la lectura de retinas, mamografías y radiografías.", "Hay cientos de dispositivos médicos con IA autorizados.", "Funciona mejor como apoyo al médico.", "Puede fallar con otras máquinas u otras poblaciones.", "Los chatbots sirven para entender, no para diagnosticar."]
    },
    {
      id: "15-5", t: "Medicamentos y proteínas", d: "AlphaFold y el descubrimiento de fármacos.", min: 35, k: "alphafold proteinas medicamentos farmacos ciencia nobel",
      preg: "¿Cómo puede la IA acelerar el descubrimiento de un medicamento que antes tomaba más de 10 años?",
      obj: ["Explicar el problema del plegamiento de proteínas.", "Describir el impacto de AlphaFold.", "Reconocer el papel y los límites de la IA en fármacos."],
      txt: `## El problema de las proteínas
Las proteínas son las «máquinas» de las células. Están hechas de cadenas de aminoácidos que se **pliegan** en formas 3D; esa forma determina su función. Conocer la forma de una proteína ayuda a diseñar medicamentos que encajen en ella. Durante 50 años, averiguar la forma requería experimentos largos y caros.

## AlphaFold
**AlphaFold 2** (DeepMind, 2020) predijo la forma 3D de proteínas a partir de su secuencia con una precisión comparable a la experimental en muchos casos. DeepMind y el Instituto Europeo de Bioinformática publicaron predicciones para **más de 200 millones de proteínas**, gratis para la ciencia. En 2024, **Demis Hassabis y John Jumper** (por AlphaFold) y **David Baker** (por el diseño computacional de proteínas) recibieron el **Premio Nobel de Química**.

## Descubrimiento de fármacos
La IA ayuda a:
- Encontrar **moléculas candidatas** que se unan a una proteína.
- **Diseñar** proteínas o moléculas nuevas con modelos generativos.
- Predecir **toxicidad** y propiedades antes de sintetizarlas.
- Buscar nuevos usos a medicamentos existentes.

## Límites
Predecir una forma o una molécula no es tener un medicamento: siguen siendo necesarios experimentos de laboratorio, ensayos clínicos en personas y aprobación regulatoria, que toman años. La IA acelera las primeras etapas; varios fármacos descubiertos con ayuda de IA estaban en ensayos clínicos a mediados de los 2020.`,
      clave: "**AlphaFold** predijo la forma 3D de cientos de millones de proteínas y ganó el Nobel de Química 2024. La IA acelera la búsqueda de fármacos, pero los **ensayos clínicos** siguen siendo indispensables.",
      ej: `**Por qué importa la forma.** Piensa en una cerradura (proteína) y una llave (medicamento).
1. Sin conocer la forma de la cerradura, pruebas miles de llaves al azar en el laboratorio.
2. Con la forma predicha por IA, una computadora prueba millones de llaves virtuales y elige 100 prometedoras.
3. El laboratorio prueba esas 100 en vez de miles.
4. Las mejores siguen a pruebas en animales y luego ensayos en personas.`,
      real: "La base de datos AlphaFold Protein Structure Database, lanzada en 2021 por DeepMind y EMBL-EBI, es usada por investigadores de todo el mundo, incluidos estudios sobre enfermedades desatendidas como la malaria y el mal de Chagas.",
      aba: "Para Doña Mary esto queda lejos del mostrador, pero explica por qué las noticias de «medicamentos descubiertos por IA» no significan que estarán en la farmacia el mes próximo: faltan años de pruebas.",
      mitos: ["«La IA ya inventa medicamentos listos para vender.» Acelera etapas tempranas; los ensayos clínicos siguen.", "«AlphaFold resolvió toda la biología.» Resolvió en gran parte un problema clave; hay muchos otros."],
      act: ["Busca una noticia reciente sobre un medicamento o descubrimiento científico con IA. Identifica en qué etapa está (laboratorio, animales, ensayo clínico, aprobado).", "La mayoría están en etapas tempranas. Desconfía de titulares que digan «cura» si el medicamento no ha pasado ensayos clínicos."],
      quiz: [
        { t: "om", p: "AlphaFold predice…", o: ["La forma 3D de proteínas", "El clima", "Precios de acciones", "Palabras"], c: 0, e: "A partir de la secuencia de aminoácidos." },
        { t: "om", p: "¿Qué premio recibieron Hassabis y Jumper en 2024?", o: ["Nobel de Química", "Oscar", "Nobel de Literatura", "Premio Turing"], c: 0, e: "Junto con David Baker." },
        { t: "vf", p: "Un medicamento diseñado con IA ya no necesita ensayos clínicos.", c: false, e: "Siguen siendo indispensables." },
        { t: "om", p: "Conocer la forma de una proteína ayuda a…", o: ["Diseñar medicamentos que encajen en ella", "Cambiar su color", "Comerla", "Nada"], c: 0, e: "Como llave y cerradura." },
        { t: "om", p: "¿Aproximadamente cuántas estructuras de proteínas publicó la base de AlphaFold?", o: ["Más de 200 millones", "Unas 100", "Una sola", "Mil"], c: 0, e: "Abierta para la ciencia." }
      ],
      res: ["La forma 3D de las proteínas determina su función.", "AlphaFold predijo más de 200 millones de estructuras.", "Ganó el Nobel de Química 2024 (con Baker).", "La IA acelera la búsqueda y el diseño de fármacos.", "Los ensayos clínicos siguen siendo necesarios."]
    },
    {
      id: "15-6", t: "Autos autónomos: los niveles", d: "Niveles 0 a 5 y dónde estamos.", min: 40, e: true, k: "autos autonomos niveles sae conduccion asistida robotaxi",
      preg: "Si tu auto mantiene el carril y frena solo en la autopista, ¿ya es un auto autónomo?",
      obj: ["Describir los niveles de automatización SAE.", "Ubicar la tecnología disponible a 2026.", "Identificar quién es responsable en cada nivel."],
      txt: `La organización SAE International definió **6 niveles** de automatización de la conducción:

| Nivel | Nombre | Quién maneja | Ejemplo |
|---|---|---|---|
| 0 | Sin automatización | La persona (puede haber alertas) | Alerta de punto ciego |
| 1 | Asistencia | La persona, con ayuda en una función | Control de crucero adaptativo |
| 2 | Automatización parcial | El sistema dirige y frena, **la persona vigila siempre** | Mantener carril + crucero adaptativo |
| 3 | Automatización condicional | El sistema maneja en condiciones limitadas; la persona debe retomar si se le pide | Algunos sistemas en autopista a baja velocidad |
| 4 | Alta automatización | El sistema maneja solo en una zona o condición definida | Robotaxis en ciertas ciudades |
| 5 | Automatización total | El sistema maneja en cualquier lugar y condición | No existe |

## Dónde estamos (a 2026)
- La mayoría de los autos nuevos ofrecen **nivel 1 o 2**. En nivel 2 **la persona es responsable** y debe estar atenta todo el tiempo.
- Hay **robotaxis de nivel 4** en zonas delimitadas de algunas ciudades (por ejemplo, en Estados Unidos y China), con millones de viajes acumulados.
- El nivel 5 sigue siendo una meta.

## El gran riesgo del nivel 2
Las personas se confían y dejan de vigilar. Investigaciones de accidentes han señalado el exceso de confianza en sistemas de asistencia. Los nombres comerciales («piloto automático») pueden confundir.`,
      clave: "Hay **6 niveles** (0 a 5). La mayoría de los autos tienen **nivel 1–2**, donde **la persona maneja y es responsable**. Hay robotaxis **nivel 4** en zonas limitadas; el **nivel 5** no existe aún.",
      ej: `**Clasificar sistemas.**
1. El auto pita si te sales del carril → nivel 0 (solo alerta).
2. Mantiene la velocidad y la distancia con el auto de enfrente → nivel 1.
3. Mantiene carril y distancia; tú vigilas con las manos cerca del volante → nivel 2.
4. Un taxi sin conductor que solo opera dentro de cierta zona de la ciudad → nivel 4.`,
      real: "Waymo (de Alphabet) opera robotaxis sin conductor de nivel 4 en varias ciudades de Estados Unidos y reportó millones de viajes pagados; en China, empresas como Baidu operan servicios similares. Investigaciones de autoridades de transporte estadounidenses han examinado accidentes con sistemas de nivel 2.",
      aba: "El repartidor de Doña Mary tiene una camioneta con asistente de carril. Ella le recordó: «Ese sistema te ayuda, pero tú manejas. Nada de celular».",
      mitos: ["«Mi auto tiene “piloto automático”, así que maneja solo.» En nivel 2 tú eres responsable y debes vigilar.", "«Los autos 100 % autónomos ya están en todas partes.» Solo hay nivel 4 en zonas limitadas."],
      act: ["Revisa (o investiga) qué sistemas de asistencia tiene un auto que conozcas y clasifícalos por nivel. Lee qué dice el manual sobre la responsabilidad del conductor.", "Casi todos los manuales de sistemas de nivel 2 indican que el conductor debe mantener la atención y estar listo para tomar el control en todo momento."],
      quiz: [
        { t: "om", p: "¿Cuántos niveles de automatización define SAE?", o: ["6 (del 0 al 5)", "3", "10", "2"], c: 0, e: "Del 0 al 5." },
        { t: "om", p: "En el nivel 2, el responsable de vigilar es…", o: ["La persona conductora", "El auto", "El fabricante siempre", "Nadie"], c: 0, e: "Automatización parcial." },
        { t: "om", p: "Un robotaxi que opera sin conductor solo en ciertas zonas es nivel…", o: ["4", "1", "2", "5"], c: 0, e: "Alta automatización en un dominio definido." },
        { t: "vf", p: "A 2026 ya existen autos de nivel 5 que manejan en cualquier lugar y condición.", c: false, e: "Sigue siendo una meta." },
        { t: "om", p: "Un riesgo importante del nivel 2 es…", o: ["Que la persona se confíe y deje de vigilar", "Que sea muy caro", "Que no tenga cámaras", "Ninguno"], c: 0, e: "Exceso de confianza." }
      ],
      res: ["SAE define 6 niveles de automatización.", "La mayoría de los autos tienen nivel 1 o 2.", "En nivel 2 la persona maneja y es responsable.", "Hay robotaxis de nivel 4 en zonas limitadas.", "El nivel 5 no existe todavía."]
    },
    {
      id: "15-7", t: "Cómo «ve» un auto", d: "Cámaras, radar, lidar y fusión de sensores.", min: 40, lab: "L27", k: "sensores camara radar lidar fusion percepcion auto",
      preg: "Con niebla tú ves poco. ¿Y un auto autónomo?",
      obj: ["Comparar cámaras, radar y lidar.", "Explicar la fusión de sensores.", "Relacionar distancia de detección y distancia de frenado."],
      txt: `Un auto autónomo combina varios **sensores**:

| Sensor | Cómo funciona | Fortalezas | Debilidades |
|---|---|---|---|
| **Cámara** | Imágenes como el ojo | Colores, señales, semáforos, clasificar objetos; barata | Sufre con noche, niebla, lluvia, deslumbramiento |
| **Radar** | Ondas de radio que rebotan | Distancia y velocidad; funciona con niebla y lluvia | Poca resolución: no distingue bien qué es el objeto |
| **Lidar** | Pulsos láser que miden distancias en 3D | Mapa 3D preciso | Más caro; afectado por niebla densa y lluvia fuerte |
| **Ultrasonido** | Sonido de corto alcance | Estacionarse | Muy corto alcance |

## Fusión de sensores
El software **combina** todos los sensores para tener una imagen más confiable: el radar dice «hay algo a 80 m que se acerca», la cámara dice «es una persona». Si un sensor falla, otros compensan.

## Del sensor a la decisión
1. **Percepción**: detectar y clasificar objetos (redes de visión).
2. **Predicción**: estimar qué hará cada objeto (¿cruzará el peatón?).
3. **Planificación**: decidir trayectoria y velocidad.
4. **Control**: volante, acelerador y freno.

## La física manda
Un auto solo frena a tiempo si **detecta** el obstáculo más lejos que su **distancia de frenado**. A 100 km/h se necesitan unos 50–60 m en piso seco (incluido el tiempo de reacción), y bastante más en piso mojado.`,
      clave: "**Cámaras** clasifican, **radar** mide distancia y velocidad con mal clima, **lidar** da 3D preciso. La **fusión de sensores** los combina. Frenar a tiempo exige **detectar más lejos que la distancia de frenado**.",
      ej: `**Calcular la distancia de frenado** (aproximada): v en m/s, reacción 0,4 s, desaceleración 7 m/s² (seco).
1. 60 km/h = 16,7 m/s.
2. Reacción: 16,7 × 0,4 ≈ 6,7 m.
3. Frenado: v² / (2 × 7) = 278 / 14 ≈ 19,9 m.
4. Total ≈ 27 m. Si la cámara solo ve 38 m con niebla, alcanza a frenar a 60 km/h, pero a 100 km/h (≈ 66 m) no.`,
      dentro: "En el laboratorio de abajo combina sensores y condiciones (niebla, noche, lluvia) y cambia la velocidad para ver cuándo el auto frena a tiempo.",
      real: "Distintas empresas apuestan por estrategias diferentes: algunas usan solo cámaras y redes neuronales; otras combinan cámaras, radar y lidar. Los robotaxis de nivel 4 en operación suelen usar los tres tipos de sensores más mapas detallados.",
      aba: "La misma lógica aplica al repartidor de Doña Mary: con lluvia y de noche, ve menos y frena más largo. Reducir la velocidad es la «fusión de sensores» humana.",
      mitos: ["«Un sensor bueno basta.» Cada uno tiene puntos ciegos; la combinación es más segura.", "«Si el auto detecta el obstáculo, siempre frena a tiempo.» Depende de la distancia y la velocidad."],
      act: ["En el laboratorio L27, con niebla y solo cámara, encuentra la velocidad máxima a la que frena a tiempo. Luego agrega radar y repite.", "Con solo cámara y niebla la velocidad segura baja mucho (alrededor de 70 km/h en el modelo); con radar sube porque el radar casi no se afecta. Por eso se combinan sensores."],
      quiz: [
        { t: "om", p: "¿Qué sensor funciona mejor con niebla?", o: ["Radar", "Cámara", "Ninguno", "Ultrasonido de largo alcance"], c: 0, e: "Las ondas de radio atraviesan la niebla." },
        { t: "om", p: "El lidar mide…", o: ["Distancias en 3D con pulsos láser", "Colores de semáforos", "La temperatura del motor", "El sonido"], c: 0, e: "Crea un mapa 3D." },
        { t: "vf", p: "La fusión de sensores combina varios sensores para una percepción más confiable.", c: true, e: "Cada uno compensa debilidades de otros." },
        { t: "om", p: "Para frenar a tiempo, la distancia de detección debe ser…", o: ["Mayor que la distancia de frenado", "Menor que la de frenado", "Igual a cero", "Irrelevante"], c: 0, e: "Si no, no alcanza." },
        { t: "ord", p: "Ordena el proceso de un auto autónomo.", o: ["Percepción", "Predicción", "Planificación", "Control"], e: "De ver a mover el volante." }
      ],
      res: ["Cámaras clasifican; radar mide con mal clima; lidar da 3D.", "La fusión de sensores combina sus fortalezas.", "Proceso: percepción, predicción, planificación, control.", "Frenar a tiempo depende de detección y velocidad.", "El mal clima reduce lo que ven algunos sensores."]
    },
    {
      id: "15-8", t: "Educación", d: "Tutores y riesgos de copiar.", min: 30, k: "educacion tutores estudiantes maestros copiar aprendizaje",
      preg: "¿La IA ayuda a aprender o ayuda a no aprender?",
      obj: ["Describir usos de la IA en educación.", "Distinguir usar la IA como tutor o como sustituto.", "Proponer reglas de uso honesto."],
      txt: `## Usos que ayudan a aprender
- **Tutor paciente**: explica el mismo tema de varias formas, a cualquier hora.
- **Práctica**: genera ejercicios y te corrige con explicación.
- **Retroalimentación** a borradores: «¿qué le falta a mi ensayo?».
- **Accesibilidad**: lectura en voz alta, subtítulos, traducción, adaptar textos a distintos niveles.
- **Para docentes**: preparar materiales, rúbricas y ejercicios diferenciados.

## Usos que impiden aprender
- Pedir la tarea hecha y entregarla tal cual.
- Copiar respuestas sin entender.
El cerebro aprende cuando **hace el esfuerzo**: recordar, explicar, equivocarse y corregir. Si la IA hace todo, no hay aprendizaje.

## Lo que dice la evidencia
Estudios recientes encuentran resultados mixtos: un tutor de IA bien diseñado (que guía con preguntas en lugar de dar respuestas) puede mejorar el aprendizaje; el acceso libre a un chatbot que da respuestas puede mejorar las tareas pero **empeorar** los resultados en exámenes sin IA (por ejemplo, un estudio de 2024 con estudiantes de bachillerato en Turquía).

## Reglas de uso honesto
1. Sigue las reglas de tu escuela o trabajo.
2. **Di que usaste IA** y para qué.
3. Úsala para **entender**, no para **sustituir** tu trabajo.
4. Verifica datos y citas (lección 12.5).

## Detectores de texto con IA
Son poco confiables: dan falsos positivos (acusan a estudiantes honestos, sobre todo a quienes escriben en un segundo idioma). No deberían usarse como única prueba.`,
      clave: "La IA ayuda a aprender como **tutor** que guía, explica y corrige; perjudica cuando **sustituye** el esfuerzo. Di que la usaste, sigue las reglas y verifica. Los detectores de texto con IA no son confiables.",
      ej: `**Tutor frente a sustituto.** Tarea: resolver 2x + 6 = 14.
1. Sustituto: «Resuélvelo» → «x = 4». No aprendes nada.
2. Tutor: «No me des la respuesta. Guíame con preguntas para resolverlo yo.» → «¿Qué harías para dejar 2x solo?» → «Restar 6» → «¡Bien! ¿Y luego?»…
3. Al final llegas tú a x = 4 y entiendes el método.`,
      real: "Varias plataformas educativas lanzaron en 2023–2025 tutores de IA diseñados para guiar con preguntas en lugar de dar respuestas, y algunos sistemas escolares publicaron guías de uso de IA para estudiantes y docentes.",
      aba: "La nieta de Doña Mary usa la IA para que le explique fracciones con ejemplos de la tienda («si vendo ¾ de kilo de queso…»). Su regla en casa: la IA explica, ella resuelve.",
      mitos: ["«Usar IA en la escuela siempre es trampa.» Depende de cómo y de las reglas.", "«Un detector puede probar que alguien usó IA.» Se equivocan con frecuencia."],
      act: ["Pide a un chatbot que te enseñe un tema que no domines con esta instrucción: «Actúa como tutor. No me des la respuesta; hazme preguntas para que yo llegue a ella».", "Compara con pedir la respuesta directa. Con el modo tutor tardas más, pero recuerdas y entiendes mejor: eso es aprendizaje."],
      quiz: [
        { t: "om", p: "Un buen uso de la IA para aprender es…", o: ["Pedir que te guíe con preguntas", "Pedir la tarea hecha y entregarla", "Copiar respuestas sin leer", "No estudiar"], c: 0, e: "Tutor, no sustituto." },
        { t: "om", p: "¿Por qué la IA puede impedir el aprendizaje?", o: ["Si hace el esfuerzo por ti, tu cerebro no practica", "Porque es lenta", "Porque usa tokens", "No puede"], c: 0, e: "El esfuerzo es necesario." },
        { t: "vf", p: "Los detectores de texto generado por IA son pruebas confiables.", c: false, e: "Tienen muchos falsos positivos." },
        { t: "om", p: "Una regla de uso honesto es…", o: ["Decir que usaste IA y para qué", "Ocultarlo siempre", "Usarla en exámenes prohibidos", "Inventar fuentes"], c: 0, e: "Transparencia." },
        { t: "om", p: "Los estudios sobre IA en educación muestran que…", o: ["El diseño importa: un tutor que guía ayuda; dar respuestas puede perjudicar", "Siempre mejora todo", "Siempre empeora todo", "No hay estudios"], c: 0, e: "Resultados mixtos." }
      ],
      res: ["La IA puede ser un tutor paciente y accesible.", "Si sustituye el esfuerzo, impide aprender.", "Un tutor que guía con preguntas funciona mejor.", "Di que usaste IA, sigue las reglas y verifica.", "Los detectores de texto con IA no son confiables."]
    },
    {
      id: "15-9", t: "Tu celular y tu casa", d: "Recomendaciones, asistentes, fotos y traductores.", min: 35, e: true, k: "celular casa asistentes voz fotos traductor recomendaciones hogar",
      preg: "¿Cuántas funciones de IA tiene tu celular que nunca configuraste?",
      obj: ["Identificar la IA en el celular y el hogar.", "Aprovecharla para tareas útiles.", "Ajustar la privacidad de esas funciones."],
      txt: `## En el celular
| Función | Qué hace la IA |
|---|---|
| Cámara | Modo retrato, noche, mejora automática, borrar objetos |
| Galería | Reconoce caras, lugares y objetos; búsqueda («perro playa») |
| Teclado | Corrección, predicción, dictado |
| Asistente de voz | Entiende órdenes, pone alarmas, responde preguntas |
| Traductor | Texto, voz y cámara (traduce letreros en vivo) |
| Mapas | Tráfico, rutas, tiempo estimado |
| Redes y videos | Qué ves primero (recomendaciones) |
| Seguridad | Desbloqueo facial, filtro de llamadas de spam |
| Accesibilidad | Leer la pantalla, describir imágenes, subtítulos en vivo |

## En la casa
- Bocinas y pantallas inteligentes con asistentes de voz.
- Aspiradoras robot que mapean la casa.
- Termostatos y focos que aprenden horarios.
- Cámaras de seguridad que distinguen personas de mascotas.

## Aprovecharla
- Usa la **búsqueda en tu galería** para encontrar fotos de facturas o productos.
- Usa el **traductor con cámara** para instructivos en otro idioma.
- Usa **subtítulos en vivo** o lectura de pantalla si los necesitas.

## Privacidad
- Revisa qué apps tienen acceso al **micrófono**, la **cámara** y la **ubicación**.
- Muchas funciones ya corren **en el propio teléfono** (NPU), sin enviar datos; otras usan la nube.
- Las grabaciones de asistentes de voz pueden guardarse: busca la opción para revisarlas y borrarlas.
- Las **recomendaciones** pueden encerrarte en lo mismo («burbuja»): explora a propósito otras cosas.`,
      clave: "Tu celular usa IA en la cámara, la galería, el teclado, el traductor, los mapas y las recomendaciones. Aprovéchala (búsqueda de fotos, traducción con cámara, accesibilidad) y **revisa permisos y grabaciones**.",
      ej: `**Encontrar una factura en 10 segundos.**
1. Abre la galería y escribe en el buscador «factura» o «ticket».
2. La IA reconoce texto y documentos en tus fotos y muestra los resultados.
3. Si quieres, usa la función de copiar texto de la foto para pegar los datos en tu hoja de cálculo.`,
      real: "Desde 2024 los principales fabricantes de celulares integraron funciones de IA generativa en el propio teléfono (resumir notificaciones, editar fotos, transcribir llamadas), algunas procesadas localmente y otras en la nube, con opciones de privacidad distintas.",
      aba: "Doña Mary usa el traductor con cámara para leer las instrucciones de un refrigerador importado y la búsqueda de la galería para encontrar fotos de facturas de proveedores.",
      mitos: ["«Mi celular no tiene IA.» Casi todos los celulares recientes la usan en la cámara y el teclado.", "«Todo lo que hace la IA del celular se envía a internet.» Muchas funciones corren localmente."],
      act: ["Revisa en tu celular los permisos de micrófono, cámara y ubicación de tus apps. Quita los que no tengan sentido. Prueba la búsqueda de tu galería con 3 palabras.", "Es común encontrar apps de linterna o juegos con acceso al micrófono o la ubicación. Quitarlos reduce riesgos sin afectar su función."],
      quiz: [
        { t: "om", p: "La búsqueda de fotos por «perro playa» funciona gracias a…", o: ["Reconocimiento de imágenes", "Suerte", "El nombre del archivo siempre", "La batería"], c: 0, e: "La IA reconoce objetos y escenas." },
        { t: "om", p: "Traducir un letrero apuntando la cámara combina…", o: ["Visión y traducción", "Solo voz", "Solo mapas", "Nada"], c: 0, e: "Lee el texto y lo traduce." },
        { t: "vf", p: "Algunas funciones de IA del celular corren en el propio teléfono sin enviar datos.", c: true, e: "Gracias a las NPU." },
        { t: "om", p: "Para cuidar tu privacidad conviene…", o: ["Revisar permisos de micrófono, cámara y ubicación", "Dar todos los permisos", "Nunca actualizar", "Compartir tu contraseña"], c: 0, e: "Mínimo necesario." },
        { t: "om", p: "Una «burbuja» de recomendaciones es…", o: ["Ver siempre el mismo tipo de contenido", "Un tipo de foto", "Un error de la batería", "Un juego"], c: 0, e: "Explora otras cosas a propósito." }
      ],
      res: ["El celular usa IA en cámara, galería, teclado, traductor y mapas.", "En casa: asistentes, aspiradoras, termostatos y cámaras.", "Aprovecha búsqueda de fotos, traducción y accesibilidad.", "Revisa permisos y grabaciones de voz.", "Las recomendaciones pueden encerrarte en una burbuja."]
    },
    {
      id: "15-10", t: "Ciencia, clima y campo", d: "Pronóstico del tiempo y agricultura de precisión.", min: 35, k: "ciencia clima pronostico tiempo agricultura precision campo plagas",
      preg: "¿Puede la IA predecir el clima mejor que los superordenadores tradicionales?",
      obj: ["Describir aplicaciones de IA en clima y meteorología.", "Explicar la agricultura de precisión.", "Reconocer el papel de la IA en la ciencia."],
      txt: `## Pronóstico del tiempo
Los pronósticos tradicionales resuelven ecuaciones de la física de la atmósfera en superordenadores. Desde 2022–2023, modelos de IA entrenados con décadas de datos (como GraphCast de Google DeepMind, Pangu-Weather de Huawei y otros) igualan o superan a los mejores modelos tradicionales en muchas variables a mediano plazo, y generan un pronóstico en **minutos** en lugar de horas. Centros meteorológicos como el europeo (ECMWF) ya operan modelos con IA junto a los tradicionales.

## Clima y desastres
- Detectar incendios y deforestación en imágenes satelitales.
- Pronosticar inundaciones en ríos (Google ofrece alertas de inundación en decenas de países).
- Optimizar redes eléctricas con energías renovables.

## Agricultura de precisión
- **Imágenes** de drones o celulares para detectar plagas, enfermedades y falta de agua.
- **Riego** según sensores de humedad y pronóstico.
- **Rendimiento**: estimar cosechas.
- Apps que identifican plagas con una foto, útiles para pequeños productores.

## La IA en la ciencia
Además de AlphaFold: descubrimiento de materiales, análisis de datos de telescopios, control del plasma en reactores de fusión (DeepMind, 2022), matemáticas y asistentes de investigación que leen miles de artículos.

## Límites
Los modelos aprenden del pasado: eventos extremos sin precedentes (por el cambio climático) son difíciles. Los modelos físicos y la IA se complementan.`,
      clave: "La IA ya pronostica el tiempo con precisión comparable o mejor que los métodos tradicionales y en minutos; ayuda contra inundaciones e incendios, y en el campo detecta plagas y optimiza riego. Complementa, no reemplaza, a la física.",
      ej: `**Detectar una plaga con el celular.**
1. Un productor toma la foto de una hoja con manchas.
2. Una app con un modelo de visión (entrenado con miles de fotos etiquetadas por agrónomos) sugiere «roya, 85 %».
3. La app recomienda confirmar con un técnico y muestra tratamientos autorizados.
4. Detectarlo temprano evita perder parte de la cosecha.`,
      real: "En 2023 un artículo en la revista Science describió GraphCast, que en la mayoría de las variables evaluadas superó en precisión al pronóstico de alta resolución del centro europeo (ECMWF) a 10 días, generando cada pronóstico en menos de un minuto.",
      aba: "Doña Mary revisa el pronóstico para decidir cuánto hielo y refresco pedir. Pronósticos más precisos le ayudan a no quedarse corta en una ola de calor.",
      mitos: ["«La IA reemplazó a los meteorólogos.» Los apoya; los modelos físicos y la experiencia humana siguen siendo clave.", "«La IA solo sirve en oficinas.» Tiene usos muy prácticos en el campo."],
      act: ["Investiga si en tu país el servicio meteorológico o alguna app ofrece alertas de inundación, calor o incendios con IA. Activa las que apliquen a tu zona.", "Las alertas tempranas salvan vidas y bienes. Para un negocio, también ayudan a planear compras (hielo, agua, impermeables)."],
      quiz: [
        { t: "om", p: "GraphCast es un modelo de IA para…", o: ["Pronóstico del tiempo", "Traducción", "Música", "Ajedrez"], c: 0, e: "De Google DeepMind." },
        { t: "om", p: "Una ventaja de los pronósticos con IA es…", o: ["Se generan en minutos en lugar de horas", "No usan datos", "Funcionan sin computadoras", "Nunca fallan"], c: 0, e: "Mucho más rápidos." },
        { t: "vf", p: "La agricultura de precisión puede usar fotos para detectar plagas.", c: true, e: "Con modelos de visión." },
        { t: "om", p: "Un límite de la IA en clima es…", o: ["Eventos extremos sin precedentes en los datos", "Ser demasiado lenta", "No usar satélites", "Ninguno"], c: 0, e: "Aprende del pasado." },
        { t: "om", p: "Detectar deforestación con imágenes satelitales es un ejemplo de…", o: ["Visión por computadora aplicada al ambiente", "Síntesis de voz", "Recomendación", "Chatbot"], c: 0, e: "Análisis de imágenes." }
      ],
      res: ["Los modelos de IA pronostican el tiempo con gran precisión y rapidez.", "Ayudan con inundaciones, incendios y redes eléctricas.", "En el campo detectan plagas y optimizan riego.", "La IA acelera la ciencia en muchos campos.", "Complementa a los modelos físicos, no los reemplaza."]
    }
  ]
});
