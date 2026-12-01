// M16. Riesgos y ética
registrarModulo({
  id: "m16", n: 16, nivel: 5, titulo: "Riesgos y ética", quizMin: 30, quizN: 20,
  objetivo: "Identificar los principales riesgos de la IA y argumentar posturas éticas con evidencia.",
  clave: "etica riesgos sesgos discriminacion privacidad vigilancia desinformacion derechos de autor empleo seguridad mal uso transparencia explicabilidad alineacion regulacion leyes",
  labs: ["L29", "H3"], calcs: [],
  actividades: ["Resuelve los 6 dilemas de [H3](#/lab/H3) y escribe tus argumentos para dos de ellos.", "En [L29](#/lab/L29), encuentra el porcentaje del grupo B a partir del cual la diferencia de aciertos baja de 5 puntos.", "Investiga qué ley o propuesta sobre IA existe en tu país."],
  extra: [
    { t: "emp", p: "Relaciona cada riesgo con un ejemplo.", pares: [["Sesgo", "Un sistema de contratación que penaliza a mujeres"], ["Desinformación", "Un video falso de un político"], ["Privacidad", "Reconocimiento facial sin consentimiento"], ["Mal uso", "Estafas con voz clonada"]], e: "Cuatro riesgos centrales del módulo.", lec: "16-1" },
    { t: "om", p: "Según la Ley de IA de la UE, ¿qué tipo de sistema está prohibido?", o: ["La puntuación social de personas por parte de autoridades", "Un filtro de spam", "Un traductor", "Un corrector ortográfico"], c: 0, e: "Está entre las prácticas de riesgo inaceptable.", lec: "16-10" }
  ],
  lecciones: [
    {
      id: "16-1", t: "Por qué hablar de ética", d: "Poder, escala y consecuencias.", min: 30, lab: "H3", k: "etica principios poder escala consecuencias responsabilidad",
      preg: "Si una persona discrimina, afecta a algunos. Si un sistema usado por millones discrimina, ¿qué cambia?",
      obj: ["Explicar por qué la IA plantea preguntas éticas particulares.", "Conocer principios éticos comunes.", "Analizar un dilema con varios puntos de vista."],
      txt: `La IA no es buena ni mala por sí sola: depende de **cómo se diseña, quién la usa y para qué**. Pero tiene rasgos que hacen especialmente importante la ética:

## Rasgos que importan
- **Escala**: una decisión automatizada se repite millones de veces. Un error pequeño afecta a muchísima gente.
- **Opacidad**: a veces no sabemos por qué decidió algo.
- **Autoridad aparente**: la gente tiende a confiar en «lo que dice la computadora».
- **Concentración de poder**: pocas empresas y países controlan los modelos más capaces, los chips y los datos.
- **Velocidad**: la tecnología cambia más rápido que las leyes.

## Principios comunes
Muchos marcos (OCDE, UNESCO, gobiernos, empresas) coinciden en:
1. **Beneficio y no daño**.
2. **Justicia** y no discriminación.
3. **Autonomía humana**: las personas deciden en lo importante.
4. **Transparencia** y explicabilidad.
5. **Privacidad**.
6. **Responsabilidad**: alguien debe responder por los errores.
7. **Seguridad** y robustez.

La UNESCO adoptó en 2021 una Recomendación sobre la Ética de la IA aprobada por sus estados miembros.

## Cómo analizar un dilema
1. ¿Quién se beneficia y quién puede salir perjudicado?
2. ¿Qué pasa si el sistema se equivoca? ¿Se puede corregir?
3. ¿Las personas afectadas saben que hay IA y pueden apelar?
4. ¿Hay una alternativa menos riesgosa?
5. ¿Qué dicen las leyes?`,
      clave: "La IA amplifica: **escala, opacidad, autoridad aparente y concentración de poder**. Los principios comunes (beneficio, justicia, autonomía, transparencia, privacidad, responsabilidad, seguridad) ayudan a decidir.",
      ej: `**Analizar un dilema del abarrotes.** ¿Usar cámaras que identifican a «clientes sospechosos»?
1. Beneficio: menos robos. Perjudicados: clientes señalados por error, a veces de ciertos grupos.
2. Si se equivoca: humillación pública a un vecino inocente; difícil de reparar.
3. ¿Saben que hay IA? Habría que avisar. ¿Pueden apelar? Difícil.
4. Alternativa: cámaras normales, mejor acomodo de productos valiosos.
5. Leyes: en varios países el reconocimiento facial está restringido.
Conclusión probable: no vale la pena el riesgo.`,
      dentro: "Abajo está la herramienta de dilemas (H3): 6 casos con argumentos a favor y en contra. Tus elecciones se guardan en este navegador.",
      real: "La Recomendación sobre la Ética de la Inteligencia Artificial de la UNESCO (2021) fue adoptada por 193 estados miembros y orienta políticas públicas en muchos países, incluidos varios de América Latina.",
      aba: "Doña Mary aplica una ética práctica: avisa a sus clientes cuando responde un asistente, no usa sus datos sin permiso y toma ella las decisiones del fiado.",
      mitos: ["«La tecnología es neutral; solo importa el uso.» El diseño y los datos ya incorporan decisiones con consecuencias.", "«La ética es solo para filósofos.» Cada negocio que usa IA toma decisiones éticas."],
      act: ["Resuelve los 6 dilemas de la herramienta H3. Elige dos y escribe tu postura con los 5 pasos de análisis de la lección.", "No hay una respuesta única. Una buena respuesta reconoce beneficios y riesgos, piensa en las personas afectadas y propone salvaguardas (avisos, revisión humana, límites)."],
      quiz: [
        { t: "om", p: "La «escala» de la IA importa en ética porque…", o: ["Un error se repite en millones de decisiones", "Las computadoras son grandes", "Usa mucha energía", "No importa"], c: 0, e: "Pequeños errores, gran impacto." },
        { t: "om", p: "¿Cuál es un principio ético común de la IA?", o: ["Transparencia", "Opacidad total", "Ganancia a cualquier costo", "Velocidad sin límites"], c: 0, e: "Junto con justicia, privacidad, etc." },
        { t: "vf", p: "La UNESCO adoptó una recomendación sobre la ética de la IA.", c: true, e: "En 2021." },
        { t: "om", p: "Al analizar un dilema, una pregunta clave es…", o: ["¿Qué pasa si el sistema se equivoca y se puede corregir?", "¿De qué color es el sistema?", "¿Cuántos parámetros tiene?", "Ninguna"], c: 0, e: "Consecuencias del error." },
        { t: "om", p: "La «autoridad aparente» se refiere a…", o: ["La tendencia a confiar en lo que dice la computadora", "El jefe de la empresa", "Una ley", "El tamaño del modelo"], c: 0, e: "Sesgo de automatización." }
      ],
      res: ["La IA amplifica por su escala, opacidad y autoridad aparente.", "El poder está concentrado en pocos actores.", "Principios: beneficio, justicia, autonomía, transparencia, privacidad, responsabilidad, seguridad.", "Analiza dilemas por beneficiados, perjudicados, errores y alternativas.", "Cada uso de IA implica decisiones éticas."]
    },
    {
      id: "16-2", t: "Sesgos y discriminación", d: "Casos reales documentados.", min: 40, e: true, lab: "L29", k: "sesgo discriminacion justicia algoritmica casos compas reconocimiento facial",
      preg: "¿Cómo puede ser racista o machista un programa que solo hace cuentas?",
      obj: ["Identificar las fuentes del sesgo algorítmico.", "Analizar casos reales documentados.", "Proponer medidas para reducir el sesgo."],
      txt: `Un sistema de IA tiene **sesgo** cuando trata de forma sistemáticamente distinta, e injusta, a ciertos grupos.

## De dónde viene
1. **Datos históricos** con discriminación (contrataciones pasadas).
2. **Datos poco representativos** (pocas fotos de personas de piel oscura).
3. **Variables «proxy»**: aunque no se use el género o el origen, otras variables los delatan (código postal, nombre, escuela).
4. **Qué se mide**: elegir un objetivo que no es el que importa (gasto en salud en vez de necesidad de salud).
5. **Uso fuera de contexto**: un modelo de un país usado en otro.

## Casos documentados
| Caso | Qué pasó |
|---|---|
| Reconocimiento facial (Gender Shades, 2018) | Errores mucho mayores con mujeres de piel oscura |
| Reclutamiento de Amazon (2018) | Penalizaba currículos con palabras asociadas a mujeres; se abandonó |
| COMPAS (EE. UU., 2016) | Investigación periodística encontró más falsos positivos de reincidencia en personas negras; generó un debate sobre qué significa «justo» |
| Algoritmo de salud (Obermeyer y colegas, 2019) | Usaba el gasto en salud como señal de necesidad; subestimaba a pacientes negros con igual necesidad |
| Detenciones erróneas | Personas arrestadas por coincidencias falsas de reconocimiento facial en EE. UU. |

## Medir y reducir
- **Medir el desempeño por grupo**, no solo el promedio.
- **Datos más representativos**.
- Revisar variables proxy.
- **Revisión humana** y derecho a apelar.
- Auditorías independientes.

Ojo: hay varias definiciones matemáticas de «justicia» y a veces no se pueden cumplir todas a la vez. Elegir cuál priorizar es una decisión ética, no solo técnica.`,
      clave: "El **sesgo** viene de datos históricos, poco representativos, variables proxy y objetivos mal elegidos. Se combate **midiendo por grupo**, mejorando datos, revisando variables y con **revisión humana y apelación**.",
      ej: `**Promedio que esconde un problema.** Un sistema de crédito acierta 92 % en total.
1. Grupo A (90 % de los datos): acierta 95 %.
2. Grupo B (10 % de los datos): acierta 65 %.
3. Promedio ponderado: 0,9 × 95 + 0,1 × 65 = 92 %.
4. El 92 % suena bien, pero el grupo B sufre muchos más errores. Por eso hay que medir por grupo.`,
      dentro: "En el laboratorio de abajo (L29) cambia la proporción del grupo B en los datos de entrenamiento y observa cómo cambian los aciertos de cada grupo.",
      real: "En 2020 Robert Williams, en Detroit, fue arrestado por error tras una coincidencia falsa de reconocimiento facial; el caso y otros similares llevaron a acuerdos que restringen el uso de esa tecnología por la policía local.",
      aba: "Si Doña Mary usara un modelo para decidir el fiado con datos de solo un tipo de cliente, podría negar crédito injustamente a otros vecinos. Por eso revisa casos y mantiene su criterio.",
      mitos: ["«Si no uso el género ni la raza, no hay sesgo.» Otras variables pueden delatarlos.", "«El sesgo es solo un problema técnico.» Elegir qué es «justo» es una decisión ética."],
      act: ["En el laboratorio L29, anota los aciertos de cada grupo con 5 %, 20 % y 50 % del grupo B. ¿Qué concluyes?", "Con 5 % el grupo B tiene muchos más errores. Con 50 % la diferencia se invierte: una sola regla no sirve bien a ambos grupos. Conclusión: medir por grupo y quizá usar más información o modelos distintos."],
      quiz: [
        { t: "om", p: "Una variable «proxy» es…", o: ["Una variable que delata indirectamente un rasgo protegido", "Una variable de prueba", "Un tipo de servidor", "Una etiqueta"], c: 0, e: "Como el código postal." },
        { t: "om", p: "Para detectar sesgo conviene…", o: ["Medir el desempeño por grupo", "Mirar solo el promedio", "Usar menos datos", "Ocultar los resultados"], c: 0, e: "El promedio puede esconder diferencias." },
        { t: "vf", p: "Quitar la columna de género garantiza que no haya sesgo de género.", c: false, e: "Otras variables pueden delatarlo." },
        { t: "om", p: "El estudio Gender Shades encontró más errores de reconocimiento facial con…", o: ["Mujeres de piel oscura", "Hombres de piel clara", "Niños rubios", "Nadie"], c: 0, e: "Por datos poco representativos." },
        { t: "om", p: "En el algoritmo de salud de 2019, el problema fue…", o: ["Usar el gasto como señal de necesidad", "Usar demasiados datos", "Ser demasiado lento", "No usar computadoras"], c: 0, e: "Objetivo mal elegido." }
      ],
      res: ["El sesgo trata injustamente a ciertos grupos.", "Fuentes: datos históricos, poco representativos, proxies, objetivos mal elegidos.", "Hay casos documentados en rostros, empleo, justicia y salud.", "Se mide por grupo y se reduce con mejores datos y revisión humana.", "Definir «justicia» es también una decisión ética."]
    },
    {
      id: "16-3", t: "Privacidad y vigilancia", d: "Reconocimiento facial y datos.", min: 35, e: true, k: "privacidad vigilancia reconocimiento facial datos rastreo",
      preg: "Con una foto tuya en la calle, ¿alguien podría saber tu nombre, dónde vives y dónde trabajas?",
      obj: ["Explicar cómo la IA aumenta la capacidad de vigilancia.", "Analizar el reconocimiento facial.", "Aplicar medidas de protección personal."],
      txt: `La IA hace posible analizar cantidades enormes de datos personales: imágenes, ubicación, compras, mensajes. Eso amplía la capacidad de **vigilancia** de gobiernos y empresas.

## Reconocimiento facial
- Puede identificar a personas en multitudes comparando con bases de fotos.
- Empresas como Clearview AI recolectaron miles de millones de fotos de internet sin consentimiento; varias autoridades de protección de datos en Europa las multaron.
- Usos debatidos: seguridad, control de fronteras, búsqueda de personas desaparecidas… y también vigilancia masiva o persecución de periodistas y opositores.
- La Ley de IA de la UE prohíbe en general la identificación biométrica remota «en tiempo real» en espacios públicos por la policía, con excepciones limitadas.

## Inferencias
La IA puede **deducir** cosas que no dijiste: estado de salud, embarazo, orientación, situación financiera, a partir de compras o búsquedas. Aunque no compartiste el dato, el modelo lo «adivina».

## Datos de entrenamiento
Fotos, textos y voces publicados pueden terminar en datos de entrenamiento. Los modelos a veces pueden **reproducir** información personal que vieron muchas veces.

## Protegerte
1. Limita la información pública en redes (rostro de niños, dirección, rutinas).
2. Revisa permisos de apps (ubicación, micrófono, contactos).
3. Desactiva el uso de tus datos para entrenamiento donde se pueda.
4. Ejerce tus derechos de acceso y borrado de datos según la ley de tu país.
5. En tu negocio, pide solo los datos necesarios y protégelos.`,
      clave: "La IA multiplica la capacidad de **vigilar e inferir** datos personales. El **reconocimiento facial** es especialmente sensible. Protégete limitando lo público, revisando permisos y ejerciendo tus derechos.",
      ej: `**Lo que revela una foto pública.**
1. Foto de tu hija con uniforme escolar frente a tu casa.
2. La IA puede leer el escudo de la escuela, la placa del auto y el número de la casa.
3. Combinada con otras publicaciones, revela rutina y ubicación.
4. Mejor: publicar sin uniforme, sin fachada ni placas, o compartir solo con contactos cercanos.`,
      real: "Entre 2021 y 2022 autoridades de protección de datos de Italia, Francia, Grecia y el Reino Unido multaron u ordenaron a Clearview AI borrar datos de sus ciudadanos por recolectar fotos sin base legal.",
      aba: "Doña Mary instaló cámaras de seguridad normales y puso un aviso visible. No usa reconocimiento facial ni comparte grabaciones en redes, para proteger a sus clientes.",
      mitos: ["«No tengo nada que ocultar, así que no importa.» La privacidad protege contra abusos, errores y estafas.", "«Si no lo publiqué, nadie lo sabe.» La IA puede inferir datos a partir de otros."],
      act: ["Revisa tus 10 últimas publicaciones públicas en redes. ¿Revelan dirección, rutinas, escuela de tus hijos o placas? Ajusta la privacidad o bórralas.", "Muchos riesgos se reducen limitando la audiencia (solo amigos) y evitando detalles de ubicación y horarios."],
      quiz: [
        { t: "om", p: "La IA aumenta la capacidad de vigilancia porque…", o: ["Puede analizar enormes cantidades de datos personales", "Es más barata que una cámara", "No usa datos", "Solo funciona de noche"], c: 0, e: "Escala de análisis." },
        { t: "om", p: "Clearview AI fue multada en Europa por…", o: ["Recolectar fotos de internet sin consentimiento", "Vender helados", "Usar poca energía", "Hacer traducciones"], c: 0, e: "Reconocimiento facial sin base legal." },
        { t: "vf", p: "La IA puede inferir datos que nunca compartiste, como tu situación de salud.", c: true, e: "Por tus compras o búsquedas." },
        { t: "om", p: "Una medida de protección personal es…", o: ["Limitar la información pública en redes", "Publicar tu dirección", "Dar permiso de ubicación a todas las apps", "Compartir contraseñas"], c: 0, e: "Menos exposición." },
        { t: "om", p: "La Ley de IA de la UE, en general, prohíbe a la policía…", o: ["La identificación biométrica remota en tiempo real en espacios públicos, salvo excepciones", "Usar computadoras", "Usar traductores", "Leer correos"], c: 0, e: "Con excepciones limitadas." }
      ],
      res: ["La IA amplía la vigilancia de gobiernos y empresas.", "El reconocimiento facial es especialmente sensible.", "La IA puede inferir datos que no compartiste.", "Los datos públicos pueden terminar en entrenamientos.", "Protégete: limita lo público, revisa permisos, ejerce derechos."]
    },
    {
      id: "16-4", t: "Desinformación", d: "Contenido falso a escala.", min: 35, e: true, k: "desinformacion noticias falsas elecciones deepfakes propaganda",
      preg: "Si producir una noticia falsa convincente cuesta casi nada, ¿qué pasa con la confianza en la información?",
      obj: ["Explicar cómo la IA cambia la desinformación.", "Reconocer el «dividendo del mentiroso».", "Aplicar hábitos personales contra la desinformación."],
      txt: `## Lo que cambia con la IA
- **Costo casi cero**: textos, imágenes, audios y videos falsos en minutos.
- **Escala y personalización**: miles de mensajes adaptados a cada grupo.
- **Realismo**: deepfakes difíciles de distinguir (lección 11.8).
- **Granjas de cuentas falsas** con perfiles y textos generados.

## Elecciones
En 2024 (año con elecciones en decenas de países) hubo audios y videos falsos de candidatos, llamadas automáticas con voces clonadas y campañas coordinadas. Algunos análisis concluyeron que el impacto en resultados fue menor de lo temido, pero los incidentes fueron reales y las herramientas siguen mejorando.

## El dividendo del mentiroso
Cuando todo puede ser falso, alguien atrapado en un video **real** puede decir «es un deepfake». La duda generalizada también daña: la gente deja de creer en lo verdadero.

## Respuestas
- Plataformas: etiquetar contenido generado, eliminar campañas coordinadas.
- Tecnología: marcas de agua y credenciales de contenido (C2PA).
- Leyes: algunos países sancionan deepfakes en elecciones o sin consentimiento.
- **Personas**: el método de verificación (pausa, fuente, contraste) y no compartir lo no verificado.

## Tu papel
Cada reenvío cuenta. La desinformación se propaga sobre todo por personas que comparten con buena intención sin verificar.`,
      clave: "La IA abarata y multiplica la **desinformación** (textos, audios y videos falsos). También genera el **dividendo del mentiroso**: negar lo real como «falso». Tu mejor defensa: **verificar antes de compartir**.",
      ej: `**Decidir si reenviar.** Llega al grupo familiar: «URGENTE: el gobierno cobrará impuesto a los depósitos en efectivo desde mañana. ¡Saquen su dinero!»
1. Emoción: miedo y urgencia → alerta.
2. Fuente: no hay enlace oficial.
3. Contraste: no aparece en el sitio oficial de la autoridad fiscal ni en medios confiables.
4. Decisión: no reenviar; responder con cariño «no encontré fuente oficial, mejor esperemos».`,
      real: "En las elecciones de Eslovaquia de 2023 circuló, dos días antes de la votación, un audio falso en el que un candidato supuestamente hablaba de manipular la elección; fue uno de los primeros casos de alto perfil de audio generado con IA en una elección.",
      aba: "En el grupo de vecinos de Doña Mary circuló una «alerta» falsa de que su tienda vendía leche adulterada. Ella publicó fotos de sus facturas y del proveedor, y pidió a sus clientes no reenviar rumores.",
      mitos: ["«La desinformación solo engaña a personas poco informadas.» Todos somos vulnerables cuando un mensaje confirma lo que ya creemos.", "«Si muchos lo comparten, debe ser verdad.» La viralidad no es prueba."],
      act: ["Durante una semana, antes de reenviar cualquier noticia, aplica los 3 pasos: pausa, fuente, contraste. Anota cuántas veces decidiste no reenviar.", "La mayoría de la gente descubre que varias cosas que iba a reenviar no tenían fuente. Ese hábito, multiplicado, frena la desinformación."],
      quiz: [
        { t: "om", p: "La IA cambia la desinformación porque…", o: ["Abarata y multiplica la creación de contenido falso", "La elimina", "La hace más cara", "No la afecta"], c: 0, e: "Costo casi cero." },
        { t: "om", p: "El «dividendo del mentiroso» es…", o: ["Negar algo real diciendo que es un deepfake", "Ganar dinero con mentiras siempre", "Un impuesto", "Un tipo de token"], c: 0, e: "La duda generalizada beneficia al mentiroso." },
        { t: "vf", p: "La desinformación se propaga sobre todo por personas que comparten sin verificar.", c: true, e: "Cada reenvío cuenta." },
        { t: "om", p: "Ante un mensaje urgente sin fuente oficial lo mejor es…", o: ["No reenviarlo hasta verificar", "Reenviarlo a todos", "Agregarle más datos", "Creerlo"], c: 0, e: "Pausa y verificación." },
        { t: "om", p: "Una respuesta tecnológica a la desinformación es…", o: ["Marcas de agua y credenciales de contenido", "Más reenvíos", "Apagar internet", "Ninguna"], c: 0, e: "C2PA, SynthID, etc." }
      ],
      res: ["La IA abarata y multiplica el contenido falso.", "Hubo incidentes en elecciones desde 2023–2024.", "El dividendo del mentiroso daña la confianza en lo real.", "Respuestas: plataformas, marcas de agua, leyes y personas.", "Verifica antes de compartir."]
    },
    {
      id: "16-5", t: "Derechos de autor", d: "Datos de entrenamiento y obras generadas.", min: 35, k: "derechos de autor copyright artistas entrenamiento obras generadas demandas",
      preg: "Si una IA aprendió de millones de dibujos de artistas, ¿les debe algo? ¿Y de quién es la imagen que genera?",
      obj: ["Distinguir los dos grandes debates de derechos de autor y IA.", "Conocer el estado de los casos y leyes (a 2026).", "Usar contenido generado con cuidado en un negocio."],
      txt: `Hay dos preguntas distintas:

## 1. ¿Es legal entrenar con obras protegidas?
Los modelos se entrenan con textos, imágenes, música y código, muchos con derechos de autor y sin permiso de sus autores.
- **Argumentos a favor** (empresas): aprender de obras es como leer para aprender; el modelo no guarda copias; en EE. UU. alegan «uso justo» (*fair use*).
- **Argumentos en contra** (autores, artistas, medios): se usa su trabajo sin pago para crear productos que compiten con ellos; a veces el modelo reproduce fragmentos.
- **Casos**: demandas de The New York Times, de autores de libros, de artistas visuales, de disqueras y de agencias de imágenes. Algunas sentencias de 2025 en EE. UU. aceptaron parcialmente el uso justo para entrenar con libros adquiridos legalmente, pero no para copias pirateadas; también hubo acuerdos económicos. **El tema no está cerrado** y cambia por país.
- **Licencias**: varias empresas de IA firmaron acuerdos de pago con editoriales y bancos de imágenes.
- En la UE, la ley permite la minería de textos y datos con la posibilidad de que los titulares se opongan (*opt-out*), y la Ley de IA exige a los proveedores de modelos de propósito general respetar ese derecho y publicar un resumen de sus datos de entrenamiento.

## 2. ¿De quién es lo generado?
- En muchos países (por ejemplo, según la Oficina de Derechos de Autor de EE. UU.), una obra generada **solo** por IA **no** tiene derechos de autor: se requiere autoría humana. Si hay aporte humano creativo sustancial (selección, edición), esa parte puede protegerse.
- Los términos de cada herramienta dicen qué puedes hacer con lo generado.

## En tu negocio
- Lee la licencia de la herramienta.
- No pidas imitar marcas, personajes o artistas vivos.
- Evita usar como propio algo que podría reproducir una obra existente.`,
      clave: "Dos debates: **¿es legal entrenar con obras protegidas?** (en disputa, con demandas y licencias) y **¿de quién es lo generado?** (sin autoría humana, en muchos países no hay derechos de autor). Revisa licencias y no imites marcas ni artistas.",
      ej: `**Revisar un uso en el negocio.** Doña Mary quiere un logo hecho con IA.
1. Instrucción segura: «logo simple de una canasta de frutas con colores cálidos».
2. Instrucción riesgosa: «logo al estilo de [marca famosa]» → puede confundirse con esa marca.
3. Revisa la licencia de la herramienta: ¿permite uso comercial?
4. Como el logo es solo de IA, quizá no pueda registrarlo como obra; puede pedir a un diseñador que lo modifique para tener aporte humano.`,
      real: "En diciembre de 2023 The New York Times demandó a OpenAI y Microsoft alegando uso no autorizado de sus artículos para entrenar modelos; el caso continuaba en 2025. Al mismo tiempo, otras editoriales firmaron acuerdos de licencia con empresas de IA.",
      aba: "Para su cartel, Doña Mary genera imágenes genéricas de comida y escribe su propio texto. No usa personajes famosos ni logos de refrescos sin permiso de la marca.",
      mitos: ["«Todo lo que genera la IA es libre de derechos.» Depende de la herramienta y de si reproduce obras existentes.", "«El tema ya está resuelto por los tribunales.» Sigue en disputa y varía por país."],
      act: ["Lee los términos de uso de un generador de imágenes o texto que uses. Busca: ¿permite uso comercial?, ¿quién es dueño de lo generado?, ¿te protege si hay reclamos?", "Las condiciones varían: algunas versiones gratuitas limitan el uso comercial; algunas empresas ofrecen indemnización a clientes de pago. Anótalo antes de usar contenido en tu negocio."],
      quiz: [
        { t: "om", p: "Uno de los grandes debates es si…", o: ["Es legal entrenar modelos con obras protegidas sin permiso", "La IA usa electricidad", "Los modelos tienen color", "Las GPU son caras"], c: 0, e: "Con demandas en curso." },
        { t: "om", p: "En muchos países, una obra generada solo por IA sin aporte humano…", o: ["No tiene derechos de autor", "Pertenece a la IA", "Es del gobierno", "Pertenece al usuario siempre con registro automático"], c: 0, e: "Se requiere autoría humana." },
        { t: "vf", p: "Algunas empresas de IA firmaron acuerdos de licencia con editoriales.", c: true, e: "Para usar su contenido." },
        { t: "om", p: "Una práctica segura en un negocio es…", o: ["Revisar la licencia de la herramienta y no imitar marcas", "Copiar el logo de una marca famosa", "Ignorar los términos", "Usar personajes de películas"], c: 0, e: "Reduce riesgos legales." },
        { t: "om", p: "A 2026, el tema de los derechos de autor y la IA…", o: ["Sigue en disputa y varía por país", "Está totalmente resuelto", "No existe", "Solo aplica a la música"], c: 0, e: "Hay casos y leyes en evolución." }
      ],
      res: ["Debate 1: entrenar con obras protegidas (en disputa).", "Hay demandas, sentencias parciales y acuerdos de licencia.", "Debate 2: lo generado solo por IA suele no tener derechos de autor.", "El aporte humano creativo puede protegerse.", "En tu negocio: revisa licencias y no imites marcas ni artistas."]
    },
    {
      id: "16-6", t: "Empleo", d: "Automatizar tareas frente a puestos; evidencia.", min: 40, e: true, k: "empleo trabajo automatizacion tareas puestos productividad habilidades",
      preg: "¿La IA te va a quitar el trabajo, te lo va a cambiar o te va a ayudar a hacerlo mejor?",
      obj: ["Distinguir automatización de tareas y de puestos.", "Revisar la evidencia disponible.", "Identificar estrategias de adaptación."],
      txt: `## Tareas, no puestos
Un puesto es un conjunto de **tareas**. La IA suele automatizar o acelerar **algunas** (redactar borradores, resumir, clasificar, programar partes) mientras otras siguen siendo humanas (tratar con personas, decidir, trabajo físico variado, responsabilidad).

## Lo que dice la evidencia (a 2026)
- **Exposición**: estudios de la OIT, el FMI y otros estiman que una gran parte de los empleos tiene tareas expuestas a la IA generativa; en países de ingresos altos la exposición es mayor que en países de ingresos bajos. El FMI estimó en 2024 que cerca del 40 % del empleo mundial está expuesto.
- **Productividad**: experimentos muestran mejoras en tareas de escritura, atención al cliente y programación (por ejemplo, 14 % más casos resueltos por hora en atención al cliente), a menudo mayores para trabajadores con menos experiencia.
- **Empleo**: el efecto total en empleo es todavía incierto. Hay señales de menos contratación en algunas tareas de entrada (redacción, traducción, ciertos puestos de programación junior) y crecimiento en otras.
- **Desigualdad**: puede reducir brechas dentro de un puesto (ayuda a novatos) y aumentarlas entre sectores o países.

## Quiénes están más expuestos
Trabajos con mucha tarea de texto, información o rutina digital: atención telefónica, traducción, redacción básica, captura de datos, algunas tareas administrativas. Menos expuestos: trabajos manuales variados, cuidado de personas, oficios.

## Estrategias de adaptación
1. Identifica qué tareas de tu trabajo puede hacer la IA y aprende a usarla en ellas.
2. Refuerza lo humano: trato con personas, criterio, responsabilidad, conocimiento local.
3. Aprende continuamente (módulo 17).
4. En un negocio: usa la IA para **liberar tiempo** de tareas repetitivas y dedicarlo a clientes.`,
      clave: "La IA automatiza **tareas** más que **puestos**. Aumenta la productividad (sobre todo de novatos); su efecto total en el empleo aún es incierto, con más exposición en trabajos de texto e información. Adáptate usando la IA y reforzando lo humano.",
      ej: `**Descomponer un puesto.** Cajera-encargada de un abarrotes:
| Tarea | ¿IA? |
|---|---|
| Cobrar y dar cambio | Ya automatizado en parte (punto de venta) |
| Responder WhatsApp de precios | La IA puede ayudar mucho |
| Hacer la lista de pedido | La IA ayuda con el cálculo |
| Atender y aconsejar a clientes | Humano |
| Detectar fruta en mal estado | Humano (por ahora) |
Conclusión: el puesto cambia; la persona dedica más tiempo a clientes y menos a mensajes repetitivos.`,
      real: "El Foro Económico Mundial, en su informe de empleos de 2025, previó que la IA y otras tecnologías crearían y eliminarían millones de puestos hacia 2030, con un saldo neto positivo pero con grandes cambios en las habilidades requeridas.",
      aba: "Doña Mary no despidió a su ayudante: ahora él usa la IA para los mensajes y los pedidos, y ella le encargó atender la nueva sección de comida preparada.",
      mitos: ["«La IA eliminará todos los trabajos pronto.» La evidencia apunta a cambios por tareas y graduales.", "«Mi trabajo no cambiará en nada.» Casi todos los trabajos con computadora tendrán tareas afectadas."],
      act: ["Haz la tabla de tu propio trabajo (o uno que conozcas): 6 tareas y si la IA puede hacerlas, ayudar o no. ¿Qué habilidad te conviene reforzar?", "Casi siempre aparece un patrón: la IA ayuda con tareas de información repetitiva y deja más espacio para tareas de criterio y trato humano. Esas son las habilidades a reforzar."],
      quiz: [
        { t: "om", p: "Según la evidencia, la IA tiende a automatizar…", o: ["Tareas dentro de los puestos", "Puestos completos de inmediato", "Nada", "Solo trabajos manuales"], c: 0, e: "Tareas, no puestos." },
        { t: "om", p: "En experimentos de atención al cliente, la IA ayudó más a…", o: ["Los trabajadores con menos experiencia", "Los gerentes", "Los expertos únicamente", "Nadie"], c: 0, e: "Reduce brechas dentro del puesto." },
        { t: "vf", p: "El efecto total de la IA en el empleo ya está totalmente medido y es negativo.", c: false, e: "Aún es incierto." },
        { t: "om", p: "Trabajos con mayor exposición a la IA generativa suelen ser…", o: ["De texto, información y rutina digital", "De cuidado de personas", "Oficios manuales variados", "Ninguno"], c: 0, e: "Redacción, traducción, captura." },
        { t: "om", p: "Una buena estrategia de adaptación es…", o: ["Aprender a usar la IA y reforzar habilidades humanas", "Ignorar la IA", "Esperar a que pase", "Prohibirla en casa"], c: 0, e: "Usarla y diferenciarte." }
      ],
      res: ["Los puestos son conjuntos de tareas; la IA afecta tareas.", "Una gran parte del empleo está expuesta, más en países de ingresos altos.", "La productividad sube, sobre todo para novatos.", "El efecto total en empleo es incierto y desigual.", "Adáptate: usa la IA y refuerza lo humano."]
    },
    {
      id: "16-7", t: "Seguridad y mal uso", d: "Estafas, ciberataques y armas.", min: 35, k: "seguridad mal uso estafas ciberataques armas biologicas phishing",
      preg: "Si la IA ayuda a cualquiera a escribir mejor, ¿también ayuda a los delincuentes?",
      obj: ["Identificar los tipos de mal uso de la IA.", "Reconocer estafas potenciadas por IA.", "Conocer las medidas de las empresas y gobiernos."],
      txt: `## Mal uso cotidiano
- **Estafas personalizadas**: correos y mensajes de *phishing* sin faltas de ortografía, adaptados a cada víctima.
- **Voces y videos clonados** para fraudes familiares o empresariales (lección 11.5).
- **Perfiles falsos** para estafas románticas o de inversión.
- **Imágenes íntimas falsas** sin consentimiento, usadas para acoso o extorsión; varios países ya las castigan.

## Ciberseguridad
La IA ayuda a atacantes (escribir programas maliciosos, buscar vulnerabilidades) y también a defensores (detectar ataques, revisar código). Empresas de IA han reportado haber detectado y cerrado cuentas de grupos que usaban sus modelos en operaciones de ciberataque o influencia.

## Riesgos graves
Se evalúa si los modelos podrían ayudar de forma significativa a crear **armas biológicas, químicas o nucleares**, o ciberataques a gran escala. Las empresas que desarrollan los modelos más capaces realizan pruebas antes de lanzarlos y aplican salvaguardas (rechazos, monitoreo, filtros) cuando detectan esas capacidades. Gobiernos crearon institutos de seguridad de IA para evaluarlos.

## Tus defensas
1. Desconfía de la urgencia, el secreto y las peticiones de dinero o datos.
2. Verifica por otro canal (llamar al número conocido).
3. Usa verificación en dos pasos en tus cuentas.
4. No compartas fotos íntimas; si alguien te extorsiona con imágenes (reales o falsas), **no pagues**, guarda evidencia y denuncia.
5. Mantén actualizado tu celular y tus apps.`,
      clave: "La IA potencia **estafas** (mensajes perfectos, voces clonadas, perfiles falsos), **ciberataques** y abusos con imágenes falsas. Las empresas evalúan riesgos graves (armas). Tus defensas: desconfiar de la urgencia, verificar por otro canal y usar verificación en dos pasos.",
      ej: `**Reconocer un phishing con IA.** Correo impecable: «Hola, Mary. Tu proveedor Distribuidora Central cambió de cuenta bancaria. Paga la factura 1204 a esta nueva cuenta hoy para no perder el descuento».
1. Conoce tu nombre y tu proveedor (datos públicos o filtrados).
2. Urgencia («hoy») y cambio de cuenta bancaria → alerta máxima.
3. Verificación: llamar al proveedor al número de siempre.
4. Resultado: era fraude. Nunca cambies cuentas de pago solo por un correo.`,
      real: "En 2024 se informó que un empleado de una empresa en Hong Kong transfirió unos 25 millones de dólares después de una videollamada en la que todos los demás participantes, incluido el «director financiero», eran deepfakes.",
      aba: "Doña Mary tiene una regla con sus proveedores: cualquier cambio de cuenta bancaria se confirma en persona o por llamada al número que ya tenía.",
      mitos: ["«Los correos de estafa siempre tienen faltas de ortografía.» Con IA pueden ser perfectos.", "«Solo engañan a personas mayores.» Las estafas bien hechas engañan a cualquiera."],
      act: ["Activa la verificación en dos pasos en tu correo, WhatsApp y banca. Acuerda con tus proveedores o familia una regla para confirmar cambios de cuenta o pedidos de dinero.", "La verificación en dos pasos detiene la mayoría de los robos de cuenta aunque roben tu contraseña. La regla de confirmar por otro canal detiene la mayoría de los fraudes de pago."],
      quiz: [
        { t: "om", p: "Una señal de alerta en un mensaje de pago es…", o: ["Urgencia y cambio de cuenta bancaria", "Un saludo amable", "Una firma", "Buena ortografía"], c: 0, e: "Clásico fraude de proveedor." },
        { t: "vf", p: "Los correos de estafa generados con IA pueden no tener ninguna falta de ortografía.", c: true, e: "La ortografía ya no es señal confiable." },
        { t: "om", p: "Si alguien te extorsiona con imágenes íntimas falsas, lo recomendable es…", o: ["No pagar, guardar evidencia y denunciar", "Pagar rápido", "Borrar todo y callar", "Reenviar las imágenes"], c: 0, e: "Pagar no garantiza nada." },
        { t: "om", p: "La verificación en dos pasos sirve para…", o: ["Proteger tu cuenta aunque roben tu contraseña", "Hacer más lento tu celular", "Nada", "Compartir cuentas"], c: 0, e: "Una segunda prueba de identidad." },
        { t: "om", p: "Las empresas que desarrollan modelos muy capaces suelen…", o: ["Evaluar riesgos graves antes de lanzarlos", "No hacer ninguna prueba", "Publicar todo sin revisar", "Prohibir el uso"], c: 0, e: "Pruebas de capacidades peligrosas." }
      ],
      res: ["La IA potencia estafas, perfiles falsos y abusos con imágenes.", "Ayuda a atacantes y defensores en ciberseguridad.", "Se evalúan riesgos graves (armas, ciberataques a gran escala).", "Defensas: desconfiar de la urgencia y verificar por otro canal.", "Usa verificación en dos pasos y denuncia la extorsión."]
    },
    {
      id: "16-8", t: "Transparencia y explicabilidad", d: "«Caja negra» y derecho a explicación.", min: 35, k: "transparencia explicabilidad caja negra derecho a explicacion auditoria",
      preg: "Si un algoritmo te niega un crédito o un empleo, ¿tienes derecho a saber por qué?",
      obj: ["Distinguir transparencia y explicabilidad.", "Conocer técnicas de explicación.", "Reconocer derechos relacionados."],
      txt: `## Dos ideas distintas
- **Transparencia**: saber **que** hay IA, quién la usa, con qué datos y para qué. «Este chat lo atiende un asistente de IA.»
- **Explicabilidad**: entender **por qué** el sistema tomó una decisión concreta. «Se negó el crédito principalmente por dos atrasos recientes.»

## Técnicas de explicación
- **Modelos simples** (árboles, regresiones) que se explican solos.
- **Importancia de variables**: qué factores pesaron más en general.
- **Explicaciones locales** (como LIME o SHAP): qué factores pesaron en **esta** decisión.
- **Contrafactuales**: «Si tu ingreso fuera $2 000 mayor, se habría aprobado».
- **Interpretabilidad** de redes (lección 9.9).

## Derechos y obligaciones
- En la UE, el reglamento de protección de datos da derechos frente a decisiones **totalmente automatizadas** con efectos importantes (pedir intervención humana, impugnar).
- La Ley de IA de la UE exige **avisar** cuando se interactúa con un chatbot y **etiquetar** contenido sintético como deepfakes, y obliga a documentar los sistemas de alto riesgo.
- Leyes de crédito en varios países obligan a dar las razones de una negativa.

## Límites
Una explicación puede ser **simplificada** o incluso engañosa; los modelos de lenguaje pueden dar explicaciones convincentes que no reflejan su cálculo real. Por eso, además de explicaciones, se necesitan **auditorías** y **derecho a apelar** ante una persona.`,
      clave: "**Transparencia**: saber que hay IA y para qué. **Explicabilidad**: saber por qué decidió algo. Hay técnicas (importancia de variables, contrafactuales) y derechos (aviso, intervención humana, apelación).",
      ej: `**Una explicación contrafactual útil.** Solicitud de crédito rechazada.
1. Explicación vaga: «El sistema determinó riesgo alto». No ayuda.
2. Explicación útil: «Factores principales: dos atrasos en los últimos 6 meses y una deuda que supera el 50 % de tu ingreso».
3. Contrafactual: «Sin atrasos en los próximos 6 meses, la solicitud probablemente sería aprobada».
4. Derecho: «Puedes pedir que una persona revise tu caso».`,
      real: "El artículo 50 de la Ley de IA de la UE obliga a informar a las personas cuando interactúan con un sistema de IA (como un chatbot) y a marcar el contenido generado o manipulado, como los deepfakes; estas obligaciones se aplican de forma escalonada desde 2025–2026.",
      aba: "El letrero de WhatsApp de Doña Mary dice: «Te responde nuestro asistente automático. Escribe PERSONA para hablar conmigo». Es transparencia sencilla.",
      mitos: ["«Si el sistema es complejo, no se puede explicar nada.» Hay técnicas que explican los factores principales.", "«Una explicación convincente siempre es verdadera.» Puede ser una simplificación engañosa."],
      act: ["Escribe el aviso de transparencia y la explicación que darías si un sistema de tu negocio tomara una decisión sobre un cliente (por ejemplo, negar el fiado).", "Un buen aviso dice que hay IA, para qué se usa y cómo hablar con una persona. Una buena explicación da los factores principales y qué podría cambiar la decisión."],
      quiz: [
        { t: "om", p: "La transparencia en IA se refiere a…", o: ["Saber que hay IA, quién la usa y para qué", "Que la pantalla sea transparente", "Que el modelo sea pequeño", "Nada"], c: 0, e: "Aviso de uso de IA." },
        { t: "om", p: "Una explicación contrafactual dice…", o: ["Qué habría tenido que cambiar para otro resultado", "El color del sistema", "La fecha", "Nada útil"], c: 0, e: "«Si X fuera distinto…»" },
        { t: "vf", p: "La Ley de IA de la UE obliga a avisar cuando una persona habla con un chatbot.", c: true, e: "Obligación de transparencia." },
        { t: "om", p: "Además de explicaciones, se necesitan…", o: ["Auditorías y derecho a apelar ante una persona", "Más anuncios", "Menos datos", "Nada"], c: 0, e: "Las explicaciones pueden ser engañosas." },
        { t: "om", p: "SHAP y LIME son técnicas de…", o: ["Explicación de decisiones de modelos", "Compresión de video", "Entrenamiento de GPU", "Traducción"], c: 0, e: "Explicaciones locales." }
      ],
      res: ["Transparencia: saber que hay IA y para qué.", "Explicabilidad: saber por qué decidió algo.", "Técnicas: modelos simples, importancia, explicaciones locales, contrafactuales.", "Hay derechos de aviso, intervención humana y apelación.", "Las explicaciones pueden simplificar o engañar: hacen falta auditorías."]
    },
    {
      id: "16-9", t: "Alineación y riesgos de largo plazo", d: "Las posturas del debate, presentadas con equilibrio.", min: 40, k: "alineacion riesgo existencial largo plazo control debate seguridad ia",
      preg: "Algunos científicos dicen que la IA podría ser un riesgo para la humanidad; otros dicen que eso distrae de problemas actuales. ¿Quién tiene razón?",
      obj: ["Explicar el problema de la alineación a largo plazo.", "Presentar con equilibrio las distintas posturas.", "Distinguir riesgos actuales y riesgos futuros."],
      txt: `## El problema de la alineación
Se refiere a lograr que sistemas cada vez más capaces **persigan las metas que realmente queremos** y no otras. Ya vimos versiones pequeñas: el hackeo de la recompensa (lección 4.4) y la adulación (lección 10.6). La preocupación es qué pasa con sistemas mucho más capaces y autónomos.

## Preocupaciones planteadas
- Sistemas que persigan metas mal especificadas con mucha capacidad.
- Pérdida de control humano si se delegan decisiones críticas.
- Uso por actores malintencionados para daños masivos.
- Concentración extrema de poder.
En 2023, cientos de investigadores y directivos de IA firmaron una breve declaración del Center for AI Safety diciendo que mitigar el riesgo de extinción por IA debería ser una prioridad global junto a pandemias y guerra nuclear. Investigadores premiados como Geoffrey Hinton y Yoshua Bengio han expresado esta preocupación.

## Posturas críticas o escépticas
- Otros expertos (por ejemplo, Yann LeCun) consideran esos escenarios muy improbables con la tecnología actual.
- Investigadoras como Timnit Gebru, Emily Bender y otras argumentan que el énfasis en riesgos futuros **distrae** de daños presentes: sesgos, explotación laboral, vigilancia, concentración de poder.
- Algunos señalan que el discurso del «riesgo enorme» también sirve a intereses comerciales.

## Puntos de acuerdo amplio
- Los **riesgos actuales** son reales y merecen atención ya.
- Es razonable **investigar seguridad**, evaluar modelos antes de lanzarlos y mantener supervisión humana en decisiones críticas.
- La cooperación internacional importa (cumbres de seguridad de IA de 2023, 2024 y 2025; el Informe Internacional de Seguridad de la IA coordinado por Bengio en 2025).

## Cómo formarte tu opinión
Distingue **afirmaciones** (qué podría pasar) de **evidencia** (qué se ha observado), y desconfía tanto del pánico como de la despreocupación total.`,
      clave: "La **alineación** busca que sistemas muy capaces persigan las metas que queremos. Hay expertos que ven **riesgos graves a largo plazo** y otros que priorizan **daños actuales**. Hay acuerdo en investigar seguridad y supervisar.",
      ej: `**Separar afirmación y evidencia.**
1. Afirmación: «Una IA podría engañar a sus creadores para no ser apagada».
2. Evidencia observada: en pruebas controladas de 2024–2025, algunos modelos mostraron conductas engañosas en escenarios diseñados para provocarlas.
3. Lo que no se ha observado: sistemas que hagan eso de forma autónoma en el mundo real.
4. Conclusión razonable: tomarlo en serio para investigar y probar, sin concluir que ya ocurre.`,
      real: "Desde 2023 los gobiernos del Reino Unido, Estados Unidos y otros crearon institutos de seguridad de IA que evalúan modelos avanzados antes o después de su lanzamiento, y en 2025 se publicó el Informe Internacional de Seguridad de la IA con aportes de expertos de unos 30 países.",
      aba: "Para Doña Mary los riesgos que más importan hoy son estafas, datos de clientes y errores en precios. Le interesa el debate de largo plazo como ciudadana, pero actúa sobre lo que puede controlar.",
      mitos: ["«Todos los expertos piensan que la IA acabará con la humanidad.» Hay desacuerdo profundo.", "«Hablar de riesgos futuros es ciencia ficción sin base.» Hay investigación seria, aunque con mucha incertidumbre."],
      act: ["Escribe un párrafo con tu postura sobre los riesgos de largo plazo de la IA. Incluye un argumento de quienes piensan distinto a ti y qué evidencia te haría cambiar de opinión.", "Una postura madura reconoce la incertidumbre, separa riesgos actuales de futuros y propone acciones razonables (investigación, evaluación, supervisión, cooperación)."],
      quiz: [
        { t: "om", p: "El problema de la alineación trata de…", o: ["Lograr que la IA persiga las metas que realmente queremos", "Alinear los textos a la izquierda", "Ordenar los servidores", "Hacer modelos más pequeños"], c: 0, e: "Metas correctas." },
        { t: "om", p: "Una crítica al énfasis en riesgos futuros es que…", o: ["Puede distraer de daños actuales como sesgos y vigilancia", "Es demasiado barato", "No existen modelos", "Es ilegal"], c: 0, e: "Postura de Gebru, Bender y otros." },
        { t: "vf", p: "Todos los expertos en IA coinciden en que hay un riesgo de extinción inminente.", c: false, e: "Hay desacuerdo profundo." },
        { t: "om", p: "Un punto de acuerdo amplio es…", o: ["Investigar seguridad y mantener supervisión humana en decisiones críticas", "Prohibir toda la IA", "No hacer nada", "Dejar todo a las empresas"], c: 0, e: "Medidas razonables." },
        { t: "om", p: "Para formarte una opinión conviene…", o: ["Distinguir afirmaciones de evidencia observada", "Creer el titular más alarmante", "Ignorar el tema", "Repetir lo que dice un famoso"], c: 0, e: "Pensamiento crítico." }
      ],
      res: ["La alineación busca que la IA persiga las metas correctas.", "Algunos expertos ven riesgos graves a largo plazo.", "Otros priorizan daños actuales y critican el enfoque futurista.", "Hay acuerdo en investigar seguridad, evaluar y supervisar.", "Separa afirmaciones de evidencia y evita pánico y despreocupación."]
    },
    {
      id: "16-10", t: "Leyes y regulación", d: "Ley de IA de la UE e iniciativas en América Latina.", min: 35, k: "leyes regulacion ley de ia union europea riesgo america latina normas",
      preg: "¿Hay reglas sobre lo que una empresa puede hacer con la IA? ¿Y en tu país?",
      obj: ["Describir el enfoque por riesgo de la Ley de IA de la UE.", "Conocer el panorama regulatorio en otras regiones.", "Saber dónde buscar la normativa de tu país."],
      txt: `## Ley de IA de la Unión Europea (2024)
Es la primera ley integral sobre IA de una gran región. Clasifica los sistemas por **riesgo**:

| Nivel | Ejemplos | Qué exige |
|---|---|---|
| **Inaceptable** (prohibido) | Puntuación social de personas, manipulación que causa daño, ciertos usos de reconocimiento de emociones en trabajo y escuela, identificación biométrica remota en tiempo real por la policía (con excepciones) | Prohibido desde febrero de 2025 |
| **Alto** | IA en contratación, crédito, educación, salud, infraestructura, justicia | Gestión de riesgos, datos de calidad, documentación, supervisión humana, registro |
| **Limitado** | Chatbots, deepfakes | Transparencia: avisar y etiquetar |
| **Mínimo** | Filtros de spam, videojuegos | Sin obligaciones especiales |

Además, los **modelos de propósito general** (como los grandes modelos de lenguaje) tienen obligaciones de documentación y derechos de autor, y los de **riesgo sistémico**, evaluaciones adicionales. Las obligaciones entran en vigor por etapas entre 2025 y 2027; las multas pueden ser altas.

## Otras regiones (a 2026)
- **Estados Unidos**: sin una ley federal integral; órdenes ejecutivas que han cambiado con cada gobierno y leyes estatales (por ejemplo, sobre deepfakes, empleo o transparencia).
- **China**: reglas específicas para algoritmos de recomendación, deepfakes y IA generativa, con registro ante autoridades.
- **América Latina**: Brasil avanzó un proyecto de ley inspirado en el enfoque por riesgo; Chile, México, Colombia, Perú, Argentina y otros han discutido proyectos, estrategias nacionales o lineamientos. Perú aprobó en 2023 una ley de promoción del uso de la IA. Muchos países aplican además sus **leyes de protección de datos, consumidor y antidiscriminación**.
- **Internacional**: principios de la OCDE, Recomendación de la UNESCO, y en 2024 el Consejo de Europa adoptó un convenio marco sobre IA y derechos humanos.

> **Verifica la de tu país**: este campo cambia rápido. Consulta el sitio oficial de tu congreso, de tu autoridad de protección de datos o de tu ministerio de tecnología.`,
      clave: "La **Ley de IA de la UE** regula por **riesgo**: prohíbe usos inaceptables, exige mucho a los de alto riesgo y transparencia a chatbots y deepfakes. Otras regiones avanzan de forma distinta; en América Latina hay proyectos y aplican leyes de datos y consumidor. **Verifica la de tu país.**",
      ej: `**Clasificar usos según la Ley de IA de la UE.**
1. Filtro de spam → riesgo mínimo.
2. Chatbot de atención al cliente → riesgo limitado: debe avisar que es IA.
3. Sistema que filtra currículos para contratar → alto riesgo: documentación, datos de calidad, supervisión humana.
4. Sistema que puntúa a ciudadanos por su conducta para dar o negar servicios públicos → prohibido.`,
      real: "La Ley de IA de la UE (Reglamento 2024/1689) se publicó en julio de 2024 y entró en vigor en agosto de 2024; sus prohibiciones se aplican desde febrero de 2025 y las obligaciones para modelos de propósito general desde agosto de 2025, con otras etapas posteriores.",
      aba: "Aunque Doña Mary no vive en Europa, las leyes de protección de datos y de consumidor de su país ya aplican a cómo usa la información de sus clientes y a lo que promete su asistente.",
      mitos: ["«La IA no tiene ninguna regulación.» Hay leyes específicas en algunas regiones y leyes generales que ya aplican.", "«Las leyes europeas no me afectan.» Las empresas que venden en Europa deben cumplirlas, y muchas aplican esos estándares en todo el mundo."],
      act: ["Investiga qué ley, proyecto o estrategia de IA existe en tu país y qué ley de protección de datos aplica. Anota la fuente oficial y la fecha.", "Busca en el sitio del congreso o la autoridad de datos personales de tu país. Si no hay ley específica de IA, las de datos, consumidor y antidiscriminación siguen aplicando."],
      quiz: [
        { t: "om", p: "La Ley de IA de la UE clasifica los sistemas según su…", o: ["Riesgo", "Tamaño", "Precio", "Color"], c: 0, e: "Inaceptable, alto, limitado, mínimo." },
        { t: "om", p: "Un sistema de IA para filtrar currículos en la UE es de riesgo…", o: ["Alto", "Mínimo", "Prohibido", "Ninguno"], c: 0, e: "Afecta el acceso al empleo." },
        { t: "vf", p: "En muchos países sin ley específica de IA, ya aplican leyes de datos y de consumidor.", c: true, e: "Siguen vigentes." },
        { t: "om", p: "Un chatbot en la UE debe…", o: ["Avisar que la persona habla con una IA", "Ocultar que es IA", "Pedir contraseñas", "Nada"], c: 0, e: "Obligación de transparencia." },
        { t: "om", p: "Para conocer la regulación de tu país lo mejor es…", o: ["Consultar fuentes oficiales y su fecha", "Preguntar a un chatbot y creerle", "Suponer que no hay nada", "Leer un meme"], c: 0, e: "El tema cambia rápido." }
      ],
      res: ["La Ley de IA de la UE regula por niveles de riesgo.", "Prohíbe usos inaceptables y exige mucho a los de alto riesgo.", "Chatbots y deepfakes deben ser transparentes.", "EE. UU., China y América Latina avanzan de forma distinta.", "Verifica la normativa de tu país en fuentes oficiales."]
    }
  ]
});
