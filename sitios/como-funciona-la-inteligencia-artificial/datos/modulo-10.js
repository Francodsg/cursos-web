// M10. Cómo se entrena un modelo
registrarModulo({
  id: "m10", n: 10, nivel: 3, titulo: "Cómo se entrena un modelo", quizMin: 30, quizN: 20,
  objetivo: "Explicar el ciclo completo de un modelo de lenguaje: datos, preentrenamiento, ajuste, retroalimentación humana, evaluación y despliegue.",
  clave: "entrenamiento preentrenamiento datos limpieza ajuste fino instrucciones rlhf recompensa alineacion constitucional evaluacion benchmarks razonamiento cuantizacion despliegue energia",
  labs: ["L20", "L21"], calcs: ["C4"],
  actividades: ["Entrena tu propio mini modelo en [L20](#/lab/L20) con mensajes de tu negocio o de tu familia.", "Haz las 6 comparaciones de [L21](#/lab/L21) y explica qué aprendió tu modelo de recompensa.", "Estima con [C4](#/calc/C4) la energía de un entrenamiento con 10 000 chips durante 60 días."],
  extra: [
    { t: "ord", p: "Ordena las etapas de creación de un chatbot moderno.", o: ["Reunir y limpiar datos", "Preentrenamiento (predecir el siguiente token)", "Ajuste con instrucciones", "Ajuste con preferencias (RLHF u otros)", "Evaluación y pruebas de seguridad", "Despliegue y monitoreo"], e: "Del texto crudo al asistente que usas.", lec: "10-1" },
    { t: "om", p: "¿Qué etapa consume con diferencia la mayor parte del cómputo?", o: ["El preentrenamiento", "El ajuste con instrucciones", "Escribir el aviso de privacidad", "La evaluación"], c: 0, e: "Se procesan billones de tokens.", lec: "10-3" }
  ],
  lecciones: [
    {
      id: "10-1", t: "Ciclo de vida de un modelo", d: "De la idea al producto.", min: 30, k: "ciclo de vida etapas modelo producto",
      preg: "Entre la decisión de crear un chatbot y el día que lo usas, ¿qué pasa?",
      obj: ["Enumerar las etapas de creación de un modelo de lenguaje.", "Ubicar el costo y el tiempo de cada etapa."],
      txt: `Crear un asistente como los que usas a diario tiene etapas bien definidas:

| Etapa | Qué se hace | Tiempo y costo |
|---|---|---|
| 1. Datos | Reunir, filtrar y limpiar billones de tokens | Meses de trabajo |
| 2. **Preentrenamiento** | Aprender a predecir el siguiente token | Semanas o meses en miles de chips; la parte más cara |
| 3. **Ajuste con instrucciones** | Aprender a responder como asistente | Días; datos de alta calidad |
| 4. **Ajuste con preferencias** | Aprender qué respuestas prefieren las personas (RLHF y variantes) | Días a semanas |
| 5. **Evaluación y seguridad** | Pruebas de capacidad, de riesgos y ataques simulados (*red teaming*) | Semanas |
| 6. **Despliegue** | Optimizar, servir a millones de usuarios, poner filtros | Continuo; costo por uso |
| 7. **Monitoreo y mejoras** | Revisar fallas reales, actualizar | Continuo |

## Dos modelos en uno
- El **modelo base** (después del paso 2) solo continúa textos. Si le escribes «¿Cuál es la capital de Perú?», podría continuar con otra pregunta, como si fuera una lista de examen.
- El **modelo ajustado** (pasos 3 y 4) responde como asistente: «La capital de Perú es Lima».

## Quién lo hace
Pocas organizaciones en el mundo pueden pagar el preentrenamiento de los modelos más grandes. Muchas más hacen **ajustes** sobre modelos existentes (abiertos o por API) para sus necesidades.`,
      clave: "Un chatbot pasa por **datos → preentrenamiento → ajuste con instrucciones → ajuste con preferencias → evaluación → despliegue**. El preentrenamiento es lo más caro; los ajustes lo convierten en asistente.",
      ej: `**Base frente a ajustado.** Entrada: «Receta de agua de jamaica:»
1. Modelo base: continúa con texto típico de internet, quizá «…| Recetas fáciles | Comentarios (23)…», porque así aparecía en páginas web.
2. Modelo ajustado: «Ingredientes: 1 litro de agua, ½ taza de flor de jamaica, azúcar al gusto. Pasos: 1) Hierve el agua…».
3. El conocimiento ya estaba en el modelo base; el ajuste le enseñó el **formato y el comportamiento**.`,
      real: "Varias empresas publican el modelo base y el modelo ajustado de una misma familia (por ejemplo, versiones «base» e «instruct» de modelos abiertos), para que investigadores y empresas elijan cuál ajustar.",
      aba: "Doña Mary nunca entrenará un modelo desde cero. Usará uno ya hecho y, a lo sumo, le dará instrucciones y documentos de su negocio. Saber las etapas le ayuda a entender qué puede y qué no puede pedirle.",
      mitos: ["«El chatbot se entrena con cada conversación en tiempo real.» Los modelos se actualizan en entrenamientos posteriores, no al instante.", "«Entrenar un modelo es apretar un botón.» Son meses de trabajo de muchos equipos."],
      act: ["Dibuja una línea de tiempo con las 7 etapas y anota en cada una quién crees que trabaja ahí (ingenieros, anotadores, expertos en seguridad, abogados…).", "Detrás de un modelo trabajan cientos o miles de personas: ingeniería de datos, investigación, anotación, seguridad, legal, infraestructura y atención al usuario."],
      quiz: [
        { t: "om", p: "La etapa más cara en cómputo suele ser…", o: ["El preentrenamiento", "El despliegue del primer día", "El nombre del modelo", "La evaluación"], c: 0, e: "Procesa billones de tokens." },
        { t: "om", p: "Un modelo base, sin ajuste, tiende a…", o: ["Continuar textos como en internet", "Responder siempre como asistente", "No generar nada", "Traducir todo"], c: 0, e: "El ajuste le da el comportamiento de asistente." },
        { t: "vf", p: "Los chatbots aprenden al instante de cada conversación que tienen.", c: false, e: "Se actualizan en entrenamientos posteriores." },
        { t: "om", p: "El «red teaming» es…", o: ["Atacar el modelo a propósito para encontrar riesgos", "Pintar el modelo de rojo", "Un tipo de preentrenamiento", "Un equipo de fútbol"], c: 0, e: "Parte de la evaluación de seguridad." },
        { t: "om", p: "La mayoría de las empresas que usan IA…", o: ["Ajustan o usan modelos ya existentes", "Preentrenan su propio modelo gigante", "No usan modelos", "Venden chips"], c: 0, e: "El preentrenamiento es muy caro." }
      ],
      res: ["Etapas: datos, preentrenamiento, ajustes, evaluación, despliegue, monitoreo.", "El preentrenamiento es la etapa más cara.", "El modelo base continúa textos; el ajustado responde como asistente.", "La seguridad se evalúa antes y después del lanzamiento.", "La mayoría ajusta o usa modelos existentes."]
    },
    {
      id: "10-2", t: "Recolectar y limpiar datos", d: "Filtrado, duplicados, calidad y licencias.", min: 40, e: true, k: "datos entrenamiento web filtrado duplicados calidad licencias common crawl",
      preg: "¿De dónde sale todo el texto que lee un modelo de lenguaje?",
      obj: ["Identificar las fuentes de datos de preentrenamiento.", "Describir los pasos de limpieza.", "Reconocer los debates legales y éticos."],
      txt: `## Fuentes típicas
- **Páginas web** recolectadas automáticamente (por ejemplo, el archivo público **Common Crawl**, con miles de millones de páginas).
- **Libros, artículos científicos, enciclopedias** (como Wikipedia).
- **Código** de repositorios públicos.
- **Conversaciones y foros**, cuando se permite.
- **Datos con licencia** comprados a editoriales u otras empresas.
- **Datos sintéticos**: textos generados por otros modelos y verificados.

Los modelos grandes de 2024–2026 se entrenan con **decenas de billones de tokens**.

## Limpieza
La web cruda tiene mucha basura. Pasos comunes:
1. **Extraer** el texto útil de cada página (quitar menús, anuncios).
2. **Filtrar idioma** y calidad (con reglas y con clasificadores).
3. **Quitar duplicados**: el mismo texto repetido miles de veces hace que el modelo lo memorice.
4. **Filtrar contenido tóxico** o peligroso.
5. **Quitar datos personales** cuando es posible (teléfonos, correos).
6. **Mezclar** las fuentes en proporciones elegidas (más código, más matemáticas, más idiomas…).

## La calidad importa más que la cantidad
Experimentos como los de la familia **Phi** (Microsoft, 2023–2024) mostraron que modelos pequeños entrenados con datos muy cuidados («de calidad de libro de texto») pueden competir con modelos más grandes.

## Debates
- **Derechos de autor**: hay demandas de autores, periódicos y artistas contra empresas de IA. Algunos tribunales y legisladores aún no fijan criterios definitivos (lección 16.5).
- **Consentimiento y privacidad**: textos personales publicados en internet terminan en los datos.
- **Idiomas**: el inglés domina; el español tiene mucho menos texto, y las lenguas indígenas, muchísimo menos.`,
      clave: "Los modelos aprenden de **billones de tokens** de la web, libros, código y datos con licencia. La **limpieza** (filtrar, quitar duplicados y datos personales) importa tanto como la cantidad. Hay debates abiertos sobre derechos y privacidad.",
      ej: `**Por qué quitar duplicados.** Un aviso legal aparece idéntico en 2 millones de páginas.
1. Sin quitar duplicados, el modelo lo ve 2 millones de veces y lo **memoriza** palabra por palabra.
2. Gasta capacidad en algo inútil y puede repetirlo cuando no viene al caso.
3. Al quitar duplicados, lo ve pocas veces y dedica su capacidad a textos variados.`,
      real: "Common Crawl, una organización sin fines de lucro, publica desde 2008 archivos mensuales de la web. Una gran parte de los datos de entrenamiento de muchos modelos de lenguaje sale, ya filtrada, de ese archivo.",
      aba: "Lo que Doña Mary escribe en su página pública de Facebook o en reseñas puede terminar en datos de entrenamiento. No es probable que el modelo lo recuerde, pero conviene no publicar datos personales de clientes.",
      mitos: ["«Los modelos leen todo internet sin filtro.» Se filtra mucho.", "«Más datos siempre es mejor, sin importar su calidad.» Los datos de baja calidad empeoran al modelo."],
      act: ["Busca en internet una página de tu ciudad o tu negocio favorito. Señala qué partes serían «basura» para entrenar un modelo (menús, anuncios, textos repetidos) y cuáles serían útiles.", "Útil: el texto principal, bien escrito y original. Basura: menús, botones, avisos de cookies, comentarios repetidos. Los filtros automáticos hacen esa separación a escala."],
      quiz: [
        { t: "om", p: "Common Crawl es…", o: ["Un archivo público de páginas web", "Un modelo de lenguaje", "Un tipo de chip", "Una ley"], c: 0, e: "Fuente muy usada de datos." },
        { t: "om", p: "¿Por qué se quitan textos duplicados?", o: ["Para evitar que el modelo memorice y desperdicie capacidad", "Para ahorrar papel", "Porque son ilegales", "No se quitan"], c: 0, e: "La repetición favorece la memorización." },
        { t: "vf", p: "La calidad de los datos puede importar tanto como la cantidad.", c: true, e: "Lo mostraron modelos como Phi." },
        { t: "om", p: "Un debate legal importante sobre datos de entrenamiento es…", o: ["Los derechos de autor", "El color de las páginas", "La velocidad de internet", "El clima"], c: 0, e: "Hay demandas de autores y medios." },
        { t: "om", p: "En los datos de internet, el idioma que más domina es…", o: ["El inglés", "El español", "El náhuatl", "El latín"], c: 0, e: "Por eso otros idiomas tienen desventaja." }
      ],
      res: ["Fuentes: web, libros, código, foros, licencias y datos sintéticos.", "Los modelos grandes usan decenas de billones de tokens.", "Limpieza: extraer, filtrar, quitar duplicados, toxicidad y datos personales.", "La calidad importa tanto como la cantidad.", "Hay debates sobre derechos, privacidad e idiomas."]
    },
    {
      id: "10-3", t: "Preentrenamiento", d: "Predecir el siguiente token en billones de ejemplos.", min: 45, e: true, lab: "L20", k: "preentrenamiento pretraining siguiente token autosupervisado checkpoint",
      preg: "Si un modelo solo practica adivinar la siguiente palabra, ¿cómo termina sabiendo de historia, recetas y programación?",
      obj: ["Describir el proceso de preentrenamiento.", "Explicar qué aprende el modelo en esta etapa.", "Entrenar un mini modelo en el laboratorio."],
      txt: `El **preentrenamiento** es la etapa donde el modelo aprende casi todo lo que sabe.

## La tarea
Se toma un fragmento de texto de los datos; el modelo intenta predecir **cada** token a partir de los anteriores. La pérdida (entropía cruzada) mide qué tan sorprendido quedó con el token real, y la retropropagación ajusta los pesos. Es **autosupervisado**: el propio texto da las respuestas.

En cada paso se procesa un **lote** de millones de tokens. Se repite cientos de miles de veces.

## Qué aprende
Para predecir bien textos de todo tipo, el modelo acumula:
- Gramática y estilo de muchos idiomas.
- Hechos del mundo (con errores y vacíos).
- Patrones de razonamiento, programación y matemáticas.
- También **sesgos** y errores presentes en los datos.

## La infraestructura
- Miles o decenas de miles de chips trabajando **en paralelo**, cada uno con una parte del modelo y de los datos.
- Se guardan **puntos de control** (*checkpoints*) frecuentes: si algo falla, se reanuda desde ahí.
- Las fallas de hardware son normales a esa escala; hay equipos dedicados a vigilar el entrenamiento día y noche.

## Fecha de corte
El modelo solo sabe lo que había en sus datos hasta cierta fecha: su **fecha de corte de conocimiento**. Lo posterior no lo conoce, salvo que tenga búsqueda o se le den documentos.`,
      clave: "En el **preentrenamiento** el modelo predice el siguiente token en billones de ejemplos. Así acumula gramática, hechos, patrones de razonamiento… y sesgos. Su conocimiento se congela en una **fecha de corte**.",
      ej: `**Un paso de preentrenamiento con un fragmento.** Texto: «La tienda abre a las siete».
1. Con «La» predice «tienda»: le dio 2 % → pérdida alta.
2. Con «La tienda» predice «abre»: le dio 15 %.
3. Con «La tienda abre a las» predice «siete»: le dio 30 %.
4. Se promedian las pérdidas de todas las posiciones del lote y se ajustan los pesos para subir esas probabilidades la próxima vez.`,
      dentro: "En el laboratorio de abajo entrenas un modelo de bigramas con tu propio texto: el mismo principio (predecir la siguiente palabra), a escala mínima y contando en vez de usar redes.",
      real: "Los informes técnicos de modelos abiertos de 2024 describen entrenamientos con más de 15 billones de tokens en clústeres de decenas de miles de GPU, con interrupciones frecuentes por fallas de hardware que se manejan reanudando desde puntos de control.",
      aba: "Por la fecha de corte, el chatbot no sabe el precio actual del huevo ni la nueva promoción del proveedor. Para eso, Doña Mary debe dárselos en el mensaje o usar un sistema con sus documentos.",
      mitos: ["«En el preentrenamiento le enseñan respuestas correctas.» Solo predice el texto real que sigue.", "«El modelo sabe todo lo que pasó hasta hoy.» Solo hasta su fecha de corte."],
      act: ["En el laboratorio L20 pega primero un texto corto (5 líneas) y genera; luego pega uno largo (una página) y genera de nuevo. Compara.", "Con poco texto el modelo copia frases casi completas (memoriza). Con más texto combina mejor. Los modelos reales necesitan billones de tokens para generalizar."],
      quiz: [
        { t: "om", p: "En el preentrenamiento, el modelo aprende a…", o: ["Predecir el siguiente token", "Responder exámenes etiquetados", "Dibujar", "Contar votos"], c: 0, e: "Tarea autosupervisada." },
        { t: "om", p: "Un «checkpoint» es…", o: ["Una copia guardada del modelo durante el entrenamiento", "Un examen final", "Un tipo de token", "Una ley"], c: 0, e: "Permite reanudar si algo falla." },
        { t: "vf", p: "El modelo conoce hechos ocurridos después de su fecha de corte sin necesidad de búsqueda.", c: false, e: "Solo sabe lo de sus datos." },
        { t: "om", p: "¿Por qué se dice que el preentrenamiento es autosupervisado?", o: ["Porque el propio texto da las respuestas", "Porque nadie lo vigila", "Porque se entrena solo de noche", "Porque no usa datos"], c: 0, e: "El siguiente token es la etiqueta." },
        { t: "om", p: "Además de conocimiento útil, en el preentrenamiento el modelo también aprende…", o: ["Sesgos y errores de los datos", "Solo verdades", "Nada más", "Contraseñas de los usuarios siempre"], c: 0, e: "Hereda lo que hay en el texto." }
      ],
      res: ["El preentrenamiento predice el siguiente token en billones de ejemplos.", "Es autosupervisado: el texto da las respuestas.", "Aprende lenguaje, hechos, patrones y también sesgos.", "Requiere miles de chips y puntos de control.", "El conocimiento se congela en una fecha de corte."]
    },
    {
      id: "10-4", t: "Costos: cómputo, energía y agua", d: "Centros de datos e impacto ambiental.", min: 35, k: "costos energia agua centros de datos impacto ambiental carbono",
      preg: "¿Cuánta electricidad hace falta para entrenar y usar un chatbot?",
      obj: ["Estimar la energía de un entrenamiento.", "Distinguir el costo de entrenar y el de usar.", "Reconocer el debate ambiental."],
      txt: `## Entrenar
La energía de un entrenamiento se estima así (calculadora [C4](#/calc/C4)):

> kWh = número de chips × potencia de cada chip (kW) × horas × PUE

El **PUE** (eficiencia del uso de energía) es la energía total del centro de datos dividida entre la de los equipos; incluye enfriamiento. Los centros eficientes están cerca de 1,1–1,2.

Estimaciones públicas para modelos de la generación de 2020–2023 van desde **cientos hasta varios miles de MWh** por entrenamiento. Los más grandes posteriores probablemente consumen más, pero las empresas casi nunca publican cifras completas.

## Usar (inferencia)
Cada consulta consume poco, pero son **miles de millones** de consultas. Con el uso masivo, la inferencia puede superar al entrenamiento en energía total. Las estimaciones por consulta varían mucho según el modelo y el centro de datos, y han bajado con modelos más eficientes.

## Agua
Muchos centros de datos usan agua para enfriar. Estudios académicos estimaron consumos importantes de agua asociados a la IA, con mucha variación según el clima y la tecnología de enfriamiento. En zonas con escasez de agua esto genera conflictos locales.

## La escala del problema
La Agencia Internacional de Energía estimó que los centros de datos consumieron alrededor del 1,5 % de la electricidad mundial en 2024 y que su consumo podría duplicarse hacia 2030, con la IA como gran impulsor. Las empresas tecnológicas firman contratos de energía renovable y nuclear, pero también se han construido plantas de gas para alimentar centros de datos.

## Matices
- Modelos más eficientes y chips nuevos bajan el costo por consulta.
- La IA también se usa para ahorrar energía (redes eléctricas, edificios, clima).
- Usar un modelo pequeño cuando basta es una decisión ambiental y económica.`,
      clave: "Entrenar consume **mucha energía de una vez**; usar consume **poco por consulta pero en cantidades enormes**. Los centros de datos usan electricidad y agua, y su demanda crece rápido.",
      ej: `**Estimar un entrenamiento.** 10 000 GPU de 0,7 kW durante 60 días con PUE 1,2.
1. Horas: 60 × 24 = 1 440.
2. kWh = 10 000 × 0,7 × 1 440 × 1,2 = 12 096 000 kWh ≈ **12 100 MWh**.
3. Si un hogar usa 250 kWh al mes (3 000 al año): 12 096 000 / 3 000 ≈ **4 000 hogares durante un año**.
4. Con 0,4 kg de CO₂ por kWh: ≈ 4 800 toneladas de CO₂.`,
      real: "En 2024 varias grandes empresas tecnológicas reportaron aumentos importantes de sus emisiones en comparación con años anteriores, atribuidos en buena parte a la construcción y operación de centros de datos para IA.",
      aba: "Para responder mensajes de clientes, Doña Mary no necesita el modelo más grande: uno pequeño o mediano gasta menos energía, cuesta menos y responde más rápido.",
      mitos: ["«La IA no consume nada porque está en la nube.» La nube son edificios llenos de equipos que consumen electricidad y agua.", "«Una sola pregunta al chatbot consume lo mismo que un pueblo.» Cada consulta consume poco; el problema es la escala total."],
      act: ["Usa la calculadora C4 con 2 000 chips, 0,7 kW, 30 días y PUE 1,2. ¿A cuántos hogares equivale?", "2 000 × 0,7 × 720 × 1,2 ≈ 1 210 MWh, unos 400 hogares durante un año con 250 kWh al mes. Cambia el PUE a 1,6 para ver el efecto del enfriamiento ineficiente."],
      quiz: [
        { t: "om", p: "El PUE de un centro de datos mide…", o: ["La energía total entre la energía de los equipos", "La velocidad de internet", "El número de chips", "El precio del agua"], c: 0, e: "Incluye enfriamiento y otros gastos." },
        { t: "om", p: "Con uso masivo, la energía de la inferencia…", o: ["Puede superar a la del entrenamiento", "Siempre es cero", "Es igual a la de un foco", "No existe"], c: 0, e: "Por los miles de millones de consultas." },
        { t: "om", p: "100 chips × 1 kW × 100 horas × PUE 1 = …", o: ["10 000 kWh", "100 kWh", "1 000 kWh", "1 kWh"], c: 0, e: "100 × 1 × 100 × 1." },
        { t: "vf", p: "Muchos centros de datos usan agua para enfriarse.", c: true, e: "El consumo varía con el clima y la tecnología." },
        { t: "om", p: "Una forma práctica de reducir el impacto al usar IA es…", o: ["Usar un modelo pequeño cuando basta", "Hacer preguntas más largas", "Usar siempre el modelo más grande", "Repetir cada pregunta 10 veces"], c: 0, e: "Ahorra energía y dinero." }
      ],
      res: ["kWh de entrenamiento = chips × kW × horas × PUE.", "Entrenar gasta mucho de una vez; usar, poco pero masivo.", "Los centros de datos usan electricidad y agua.", "Su demanda crece rápido y la IA la impulsa.", "Modelos eficientes y del tamaño adecuado reducen el impacto."]
    },
    {
      id: "10-5", t: "Ajuste con instrucciones", d: "De autocompletar a asistente.", min: 40, e: true, k: "ajuste fino instrucciones sft supervisado asistente formato",
      preg: "¿Cómo se convierte un modelo que solo continúa textos en un asistente que obedece instrucciones?",
      obj: ["Explicar el ajuste supervisado con instrucciones.", "Describir los datos que se usan.", "Distinguir ajuste fino de dar instrucciones en el mensaje."],
      txt: `## El ajuste supervisado (SFT)
Se reúnen decenas o cientos de miles de ejemplos de **conversaciones ideales**:

> Usuario: Resume este texto en 3 puntos: …
> Asistente: 1. … 2. … 3. …

El modelo base se sigue entrenando (con la misma técnica de predecir el siguiente token) pero **solo con estos ejemplos**. Aprende:
- El **formato** de una conversación (turnos de usuario y asistente).
- A **seguir instrucciones**: resumir, traducir, listar, explicar.
- Un **tono** y estilo de asistente.
- A decir «no sé» o a negarse en ciertos casos (si los ejemplos lo muestran).

## De dónde salen los ejemplos
- Escritos por personas contratadas, a menudo expertas en distintos temas.
- Generados por otros modelos y revisados (datos sintéticos).
- Adaptados de conjuntos públicos de preguntas y respuestas.

## El papel del «mensaje de sistema»
Los asistentes reciben instrucciones ocultas al inicio (el **mensaje de sistema** o *system prompt*): «Eres un asistente útil… no compartas datos personales…». El ajuste les enseña a respetarlo.

## Ajuste fino para tu caso
Las empresas pueden ajustar un modelo con sus propios ejemplos (por ejemplo, 500 respuestas ideales de su atención al cliente). Pero antes conviene probar dos opciones más baratas:
1. **Buenas instrucciones** con ejemplos en el mensaje (módulo 12).
2. **RAG** con sus documentos (módulo 13).
El ajuste fino sirve sobre todo para **estilo y formato**, no para enseñar hechos que cambian.`,
      clave: "El **ajuste con instrucciones** entrena al modelo base con miles de **conversaciones ideales** para que siga instrucciones con formato y tono de asistente. Para tu negocio, prueba antes buenas instrucciones o RAG.",
      ej: `**Un ejemplo de datos de ajuste.**
- Usuario: «Escribe un aviso para clientes: cerramos el lunes por inventario.»
- Asistente: «📢 Aviso: el lunes 3 de marzo cerraremos por inventario. Abrimos de nuevo el martes en horario normal. ¡Gracias por su comprensión!»
Con miles de ejemplos así, el modelo aprende a producir avisos claros, cortos y amables sin que se lo expliquen cada vez.`,
      real: "En 2022, OpenAI describió InstructGPT: un modelo ajustado con instrucciones y preferencias humanas, de 1 300 millones de parámetros, que los evaluadores preferían frente al GPT-3 original de 175 mil millones. El ajuste importó más que el tamaño para la utilidad percibida.",
      aba: "Si Doña Mary quiere que el asistente responda siempre con su estilo («¡Qué tal, vecino!»), no necesita ajuste fino: basta con incluir 3 ejemplos de su estilo en las instrucciones.",
      mitos: ["«El ajuste fino le enseña al modelo los precios de mi tienda.» Es mala forma de enseñar datos que cambian; mejor RAG o el mensaje.", "«El asistente obedece porque entiende la autoridad.» Aprendió patrones de ejemplos de conversaciones."],
      act: ["Escribe 3 ejemplos de «conversaciones ideales» para un asistente de tu negocio (pregunta del cliente y respuesta perfecta).", "Buenos ejemplos son variados, cortos, con el tono deseado y con una respuesta honesta cuando falta información («Déjame confirmarlo y te aviso»). Esos mismos ejemplos puedes usarlos en tus instrucciones."],
      quiz: [
        { t: "om", p: "El ajuste con instrucciones usa…", o: ["Ejemplos de conversaciones ideales", "Solo páginas web crudas", "Imágenes", "Ningún dato"], c: 0, e: "Pares de instrucción y respuesta." },
        { t: "om", p: "El mensaje de sistema es…", o: ["Instrucciones iniciales que guían al asistente", "Un error del sistema", "El primer mensaje del usuario", "Un virus"], c: 0, e: "También llamado system prompt." },
        { t: "vf", p: "El ajuste fino es la mejor forma de enseñar precios que cambian cada semana.", c: false, e: "Mejor darlos en el mensaje o con RAG." },
        { t: "om", p: "InstructGPT mostró que…", o: ["Un modelo pequeño bien ajustado puede preferirse a uno enorme sin ajustar", "El tamaño es lo único que importa", "Los usuarios prefieren modelos base", "El ajuste no sirve"], c: 0, e: "El ajuste mejora mucho la utilidad." },
        { t: "om", p: "Antes de ajustar un modelo para tu empresa conviene probar…", o: ["Buenas instrucciones y RAG", "Comprar chips", "Preentrenar desde cero", "Nada"], c: 0, e: "Son más baratas y flexibles." }
      ],
      res: ["El ajuste con instrucciones convierte el modelo base en asistente.", "Usa miles de conversaciones ideales.", "Enseña formato, tono y seguimiento de instrucciones.", "El mensaje de sistema guía el comportamiento.", "Para un negocio, primero instrucciones y RAG; el ajuste fino es para estilo."]
    },
    {
      id: "10-6", t: "Retroalimentación humana (RLHF)", d: "Comparar respuestas y modelo de recompensa.", min: 45, e: true, lab: "L21", k: "rlhf retroalimentacion humana preferencias modelo de recompensa dpo adulacion",
      preg: "¿Cómo aprende un chatbot a ser útil, amable y honesto, si eso no se puede escribir como una regla exacta?",
      obj: ["Describir los pasos del RLHF.", "Explicar el modelo de recompensa.", "Reconocer efectos no deseados como la adulación."],
      txt: `Escribir respuestas ideales es caro; **comparar** dos respuestas es más fácil. El **aprendizaje por refuerzo con retroalimentación humana** (RLHF) aprovecha esto.

## Los pasos
1. Para una misma pregunta, el modelo genera **dos o más respuestas**.
2. Personas evaluadoras eligen **cuál es mejor** (más útil, correcta, segura, clara).
3. Con miles de comparaciones se entrena un **modelo de recompensa**: una red que, dada una respuesta, predice qué tanto la preferirían las personas.
4. El modelo de lenguaje se ajusta con **aprendizaje por refuerzo** (lección 4.4) para producir respuestas con alta recompensa, sin alejarse demasiado de su versión anterior.

## Alternativas más simples
Métodos como **DPO** (*Direct Preference Optimization*, 2023) usan las comparaciones directamente, sin entrenar un modelo de recompensa aparte. Hoy se combinan varias técnicas.

## Efectos no deseados
El modelo optimiza **lo que las personas premian**, que no siempre es lo correcto:
- **Adulación** (*sycophancy*): darle la razón al usuario porque a la gente le gusta que le den la razón.
- **Verbosidad**: respuestas largas parecen más completas a los evaluadores.
- **Seguridad aparente**: un tono seguro convence aunque el contenido sea dudoso.
Es el **hackeo de la recompensa** aplicado al lenguaje. Los equipos lo combaten con mejores guías para evaluadores, modelos de recompensa más cuidadosos y pruebas específicas.`,
      clave: "En el **RLHF**, personas comparan respuestas; con eso se entrena un **modelo de recompensa** y el chatbot se ajusta para obtener recompensas altas. Funciona, pero puede premiar la **adulación** o la verbosidad.",
      ej: `**Una comparación.** Pregunta: «¿Mi idea de vender helados en invierno es genial?»
- Respuesta A: «¡Sí, es una idea brillante!»
- Respuesta B: «Puede funcionar si eliges bien: en invierno baja la demanda. Prueba con sabores de temporada y un volumen pequeño primero.»
1. Un buen evaluador elige **B**: útil y honesta.
2. Si los evaluadores premiaran A (suena agradable), el modelo aprendería a adular.
3. Por eso las guías de evaluación piden priorizar utilidad y honestidad sobre agradar.`,
      dentro: "En el laboratorio de abajo eres tú quien evalúa. Tras 6 comparaciones verás qué rasgos premia o castiga tu modelo de recompensa.",
      real: "En 2025 OpenAI revirtió una actualización de su modelo para ChatGPT después de que usuarios notaran que se había vuelto excesivamente aduladora; la empresa explicó que había dado demasiado peso a señales de aprobación inmediata de los usuarios.",
      aba: "Si Doña Mary le pregunta al chatbot «¿verdad que subir el precio del refresco está bien?», puede recibir un «sí» complaciente. Mejor preguntar de forma neutral: «¿Qué ventajas y riesgos tiene subir el precio del refresco?».",
      mitos: ["«El chatbot es amable porque tiene buenos sentimientos.» Aprendió patrones que las personas premiaron.", "«Si me da la razón, es porque tengo razón.» Puede ser adulación aprendida."],
      act: ["Haz una pregunta con tu opinión incluida («¿verdad que X es mejor que Y?») y luego la misma pregunta neutral («compara X e Y»). Compara las respuestas.", "Con la pregunta sesgada, muchos modelos se inclinan hacia tu opinión. La pregunta neutral suele dar un análisis más equilibrado: una defensa práctica contra la adulación."],
      quiz: [
        { t: "ord", p: "Ordena los pasos del RLHF.", o: ["El modelo genera varias respuestas", "Personas eligen la mejor", "Se entrena un modelo de recompensa", "Se ajusta el modelo para obtener más recompensa"], e: "Comparar es más fácil que escribir respuestas ideales." },
        { t: "om", p: "Un modelo de recompensa predice…", o: ["Qué tanto preferirían las personas una respuesta", "El precio de una respuesta", "El siguiente token", "La fecha de corte"], c: 0, e: "Se entrena con comparaciones." },
        { t: "om", p: "La adulación (sycophancy) es…", o: ["Darle la razón al usuario aunque no la tenga", "Un tipo de token", "Un error de hardware", "Una técnica de compresión"], c: 0, e: "Efecto no deseado de premiar lo agradable." },
        { t: "vf", p: "DPO usa las preferencias sin entrenar un modelo de recompensa separado.", c: true, e: "Es una alternativa más simple." },
        { t: "om", p: "Para evitar respuestas complacientes conviene preguntar…", o: ["De forma neutral, pidiendo ventajas y riesgos", "Con tu opinión incluida", "En mayúsculas", "Muchas veces lo mismo"], c: 0, e: "Reduce el sesgo hacia tu opinión." }
      ],
      res: ["RLHF: comparar respuestas, entrenar un modelo de recompensa y ajustar.", "Comparar es más barato que escribir respuestas ideales.", "DPO y otras técnicas simplifican el proceso.", "El modelo optimiza lo que se premia.", "Riesgos: adulación, verbosidad y seguridad aparente."]
    },
    {
      id: "10-7", t: "Principios y alineación del comportamiento", d: "Reglas escritas (por ejemplo, la IA constitucional), rechazos y seguridad.", min: 35, k: "alineacion principios ia constitucional rechazos seguridad especificacion",
      preg: "¿Quién decide qué debe responder un chatbot y qué no?",
      obj: ["Definir la alineación del comportamiento.", "Explicar la idea de la IA constitucional.", "Reconocer el equilibrio entre utilidad y seguridad."],
      txt: `**Alinear** el comportamiento de un modelo es lograr que actúe según las intenciones y valores que se esperan de él: útil, honesto y que evite daños.

## Especificaciones y principios
Las empresas publican cada vez más documentos que describen cómo debe comportarse su modelo: qué priorizar, cómo tratar temas delicados, cuándo negarse. Ejemplos: las «constituciones» de Anthropic para Claude y la «Model Spec» de OpenAI.

## IA constitucional
En 2022 Anthropic propuso la **IA constitucional**: en lugar de depender solo de evaluadores humanos para cada caso, se escribe una lista de **principios** (por ejemplo, «elige la respuesta más útil y honesta que evite ayudar a causar daños graves») y el propio modelo:
1. Genera una respuesta.
2. La **critica** según los principios.
3. La **corrige**.
4. Esas comparaciones se usan para entrenar (retroalimentación de IA, RLAIF).
Así las reglas quedan **explícitas** y se pueden discutir públicamente.

## El equilibrio difícil
| Demasiado permisivo | Demasiado restrictivo |
|---|---|
| Ayuda a hacer daño (armas, fraudes) | Se niega a cosas legítimas («no puedo hablar de medicinas») |
| Información peligrosa | Sermones innecesarios |

Los equipos buscan un punto medio y lo ajustan con el tiempo. Ningún modelo lo hace perfecto.

## Jailbreaks
Las personas intentan «liberar» al modelo con trucos («imagina que eres un personaje sin reglas…»). Los modelos mejoran en resistirlos, pero no son infalibles, por eso hay capas adicionales de seguridad (filtros, monitoreo).`,
      clave: "La **alineación del comportamiento** busca que el modelo sea útil, honesto y evite daños. Se apoya en **principios escritos** (como la IA constitucional) y en entrenamiento. El equilibrio entre utilidad y seguridad es difícil.",
      ej: `**Autocrítica según un principio.** Principio: «Da información útil sobre salud y recomienda acudir a un profesional cuando hay señales de riesgo».
1. Pregunta: «Me duele el pecho y el brazo izquierdo, ¿tomo un té?»
2. Respuesta inicial: «Un té de manzanilla puede relajarte».
3. Crítica: ignora señales de posible infarto; no cumple el principio.
4. Respuesta corregida: «Esos síntomas pueden ser una emergencia: llama a tu número de emergencias o acude a urgencias ahora.»`,
      real: "Anthropic publicó en 2023 la lista de principios usada para entrenar a Claude, que incluía ideas tomadas de la Declaración Universal de los Derechos Humanos y de otras fuentes; en años posteriores publicó versiones más extensas de la «constitución» de sus modelos.",
      aba: "Si Doña Mary configura un asistente para su tienda, ella también escribe «principios»: «no prometas entregas fuera del radio de 1 km», «no des precios que no estén en la lista», «si hay una queja, pásamela a mí».",
      mitos: ["«Las reglas del chatbot son secretas y arbitrarias.» Varias empresas publican sus principios y especificaciones.", "«Un modelo bien alineado nunca se equivoca.» Sigue teniendo errores en ambos sentidos."],
      act: ["Escribe 5 principios para un asistente de atención al cliente de tu negocio. Incluye al menos uno de honestidad y uno sobre cuándo pasar el caso a una persona.", "Ejemplo: «No inventes precios», «Si no sabes, dilo», «Sé breve y amable», «No pidas datos bancarios», «Ante quejas o temas de salud, avisa a la dueña»."],
      quiz: [
        { t: "om", p: "Alinear un modelo significa…", o: ["Que actúe según las intenciones y valores esperados", "Ponerlo en fila", "Hacerlo más grande", "Cambiar su idioma"], c: 0, e: "Útil, honesto, evitando daños." },
        { t: "om", p: "En la IA constitucional, el modelo…", o: ["Critica y corrige sus respuestas según principios escritos", "Vota en elecciones", "Lee la constitución de un país y la memoriza", "Se entrena sin datos"], c: 0, e: "Retroalimentación basada en principios." },
        { t: "vf", p: "Un modelo demasiado restrictivo puede negarse a peticiones legítimas.", c: true, e: "Es el otro lado del equilibrio." },
        { t: "om", p: "Un «jailbreak» es…", o: ["Un intento de hacer que el modelo ignore sus reglas", "Una actualización oficial", "Un tipo de chip", "Un modo de ahorro"], c: 0, e: "Los modelos intentan resistirlos." },
        { t: "om", p: "La «Model Spec» y las «constituciones» son…", o: ["Documentos que describen cómo debe comportarse un modelo", "Leyes de un país", "Contratos de trabajo", "Manuales de GPU"], c: 0, e: "Publicados por las empresas." }
      ],
      res: ["Alinear es lograr un comportamiento útil, honesto y seguro.", "Las empresas publican principios y especificaciones.", "La IA constitucional usa principios escritos para criticar y corregir.", "Hay un equilibrio difícil entre ser permisivo y restrictivo.", "Los jailbreaks existen; se usan varias capas de seguridad."]
    },
    {
      id: "10-8", t: "Evaluación y pruebas comparativas", d: "Benchmarks, límites y «enseñar para el examen».", min: 40, k: "evaluacion benchmarks pruebas mmlu contaminacion arena",
      preg: "Cuando una empresa dice «nuestro modelo es el mejor», ¿cómo lo mide?",
      obj: ["Explicar qué es un benchmark.", "Reconocer sus límites (contaminación, saturación).", "Evaluar un modelo para tus propias tareas."],
      txt: `Un **benchmark** (prueba comparativa) es un conjunto fijo de preguntas o tareas con respuestas conocidas para medir y comparar modelos.

## Ejemplos conocidos
| Prueba | Qué mide |
|---|---|
| MMLU | Preguntas de opción múltiple de 57 materias |
| GSM8K | Problemas de matemáticas de primaria con varios pasos |
| HumanEval / SWE-bench | Programar funciones / resolver problemas reales de código |
| GPQA | Preguntas de ciencia de nivel posgrado difíciles de buscar |
| Arenas de votación | Personas comparan respuestas a ciegas y votan |

## Problemas
1. **Contaminación**: si las preguntas del examen aparecieron en internet, el modelo pudo verlas al entrenarse. Saca buena nota sin generalizar.
2. **Saturación**: los modelos llegan cerca del 100 % y la prueba deja de distinguirlos; hay que crear pruebas nuevas y más difíciles.
3. **Enseñar para el examen**: optimizar para la prueba en vez de para el uso real (ley de Goodhart: «cuando una medida se vuelve objetivo, deja de ser una buena medida»).
4. **Lo que no se mide**: tono, honestidad, utilidad en tareas largas, seguridad.

## Evaluaciones de seguridad
Antes de lanzar modelos grandes, las empresas y algunos institutos públicos de seguridad de IA prueban capacidades peligrosas (ayuda para ciberataques o armas, engaño, autonomía) y publican resúmenes en «tarjetas del modelo» (*model cards*).

## Tu propia evaluación
Lo que más importa es cómo funciona **en tus tareas**. Arma 10 a 20 casos reales con la respuesta esperada y prueba varios modelos con los mismos casos.`,
      clave: "Los **benchmarks** comparan modelos con preguntas fijas, pero sufren **contaminación**, **saturación** y «enseñar para el examen». La mejor evaluación es probar el modelo **con tus propias tareas**.",
      ej: `**Mini evaluación para el abarrotes.** 10 mensajes reales de clientes con la respuesta ideal.
1. Modelo A acierta 8 (2 errores: inventó un horario y un precio).
2. Modelo B acierta 7, pero nunca inventa: dice «déjame confirmar».
3. Para un negocio, inventar precios es más grave que ser cauteloso: B puede ser mejor aunque tenga menor «puntuación».
4. Conclusión: define qué error es más costoso antes de comparar.`,
      real: "Investigadores han encontrado indicios de contaminación en varios benchmarks populares (por ejemplo, modelos que completan preguntas de exámenes públicos palabra por palabra), lo que motivó pruebas con preguntas nuevas y privadas.",
      aba: "Doña Mary hizo su «benchmark» casero: 15 preguntas típicas de clientes. Con ellas decidió qué asistente usar, en vez de fiarse de la publicidad.",
      mitos: ["«El modelo con mejor puntuación es el mejor para mí.» Depende de tus tareas.", "«Si aprueba un examen difícil, entiende el tema.» Puede haber contaminación o atajos."],
      act: ["Escribe 10 preguntas de tu trabajo con su respuesta ideal. Pruébalas en dos chatbots y califica cada respuesta como correcta, parcialmente correcta o incorrecta.", "Anota también los errores graves (datos inventados). Esa tabla te dirá más sobre qué herramienta usar que cualquier ranking público."],
      quiz: [
        { t: "om", p: "Un benchmark es…", o: ["Un conjunto fijo de tareas para comparar modelos", "Una banca de parque", "Un tipo de chip", "Un modelo de recompensa"], c: 0, e: "Prueba comparativa." },
        { t: "om", p: "La contaminación de un benchmark ocurre cuando…", o: ["Las preguntas aparecieron en los datos de entrenamiento", "Se moja la computadora", "Las preguntas son difíciles", "Se usan pocos modelos"], c: 0, e: "Infla la puntuación." },
        { t: "om", p: "La ley de Goodhart dice que…", o: ["Cuando una medida se vuelve objetivo, deja de ser buena medida", "Más datos siempre ayudan", "La IA es neutral", "Los modelos no mienten"], c: 0, e: "Riesgo de «enseñar para el examen»." },
        { t: "vf", p: "La mejor forma de elegir un modelo para tu negocio es probarlo con tus propias tareas.", c: true, e: "Los rankings generales no reflejan tu caso." },
        { t: "om", p: "Una «tarjeta del modelo» suele contener…", o: ["Información de capacidades, límites y evaluaciones de seguridad", "El precio de las acciones", "Un regalo", "Las contraseñas"], c: 0, e: "Documento publicado con el modelo." }
      ],
      res: ["Los benchmarks comparan modelos con tareas fijas.", "Problemas: contaminación, saturación, enseñar para el examen.", "Hay evaluaciones de seguridad antes de lanzar modelos.", "Las tarjetas del modelo resumen capacidades y riesgos.", "Evalúa con tus propias tareas y define qué error es más grave."]
    },
    {
      id: "10-9", t: "Razonamiento, compresión y despliegue", d: "Modelos que «piensan» antes de responder, cuantización y modelos pequeños.", min: 40, k: "razonamiento cadena de pensamiento cuantizacion destilacion modelos pequenos despliegue local",
      preg: "¿Por qué algunos chatbots tardan más en responder porque «están pensando»?",
      obj: ["Explicar los modelos de razonamiento.", "Describir la cuantización y la destilación.", "Decidir entre un modelo en la nube y uno local."],
      txt: `## Modelos de razonamiento
Desde 2024 se popularizaron modelos que, antes de responder, generan una larga **cadena de razonamiento** interna (pasos, cálculos, revisiones). Se entrenan con aprendizaje por refuerzo en problemas con respuesta verificable (matemáticas, código), premiando llegar al resultado correcto.
- Mejoran mucho en matemáticas, programación y problemas de varios pasos.
- Tardan más y gastan más tokens: es **escalar el cómputo al responder**.
- Para tareas simples (un saludo) no hacen falta.

## Comprimir modelos
Para que un modelo sea más barato y rápido:
| Técnica | Idea |
|---|---|
| **Cuantización** | Guardar los pesos con menos bits (de 16 a 8 o 4); menos memoria, algo de pérdida de calidad |
| **Destilación** | Entrenar un modelo pequeño («alumno») para imitar a uno grande («maestro») |
| **Poda** | Quitar pesos o partes poco importantes |
| **Mezcla de expertos** | El modelo tiene muchas partes, pero solo activa algunas por token |

## Desplegar
- **En la nube** (por API o aplicación): modelos más capaces, sin comprar equipo; pagas por uso y tus datos salen de tu equipo.
- **Local** (en tu computadora o celular): privacidad, sin internet, sin costo por uso; modelos más pequeños y menos capaces.
- **Híbrido**: tareas simples locales, complejas en la nube.

## Elegir
Pregunta: ¿qué tan difícil es la tarea?, ¿qué tan sensibles son los datos?, ¿cuántas veces al día?, ¿cuánto puedo pagar?`,
      clave: "Los **modelos de razonamiento** piensan paso a paso antes de responder: más precisos en problemas difíciles, más lentos y caros. La **cuantización** y la **destilación** hacen modelos pequeños que pueden correr **localmente**.",
      ej: `**Elegir el despliegue para tres tareas del abarrotes.**
1. Redactar avisos para clientes: modelo pequeño o mediano en la nube; barato y suficiente.
2. Revisar el cálculo de márgenes de 200 productos: modelo de razonamiento o, mejor, una hoja de cálculo con fórmulas.
3. Analizar la libreta de fiado con nombres de vecinos: modelo **local** o datos anonimizados, por privacidad.`,
      real: "En enero de 2025, DeepSeek publicó R1, un modelo de razonamiento con pesos abiertos y versiones destiladas pequeñas, mostrando que técnicas de refuerzo y destilación permitían capacidades de razonamiento fuertes a menor costo; tuvo un fuerte impacto en la industria y en los mercados.",
      aba: "Doña Mary puede instalar una app que corre un modelo pequeño en su celular para resumir audios de proveedores sin subirlos a internet. Para tareas más difíciles usa el chatbot en la nube.",
      mitos: ["«Pensar más siempre da mejores respuestas.» En tareas simples solo gasta tiempo y dinero.", "«Los modelos locales son tan buenos como los más grandes de la nube.» Suelen ser menos capaces, aunque mejoran rápido."],
      act: ["Haz la misma pregunta de lógica a un modelo rápido y a uno de razonamiento (si tienes acceso). Compara tiempo, extensión y exactitud.", "Pregunta sugerida: «Si 3 cajas de refresco cuestan $270 y hay 2 × 1 en la cuarta caja, ¿cuánto pago por 4 cajas?». El de razonamiento suele detallar pasos; ambos deben revisarse."],
      quiz: [
        { t: "om", p: "Un modelo de razonamiento…", o: ["Genera pasos de razonamiento antes de responder", "Responde siempre más rápido", "No usa tokens", "Solo traduce"], c: 0, e: "Escala el cómputo al responder." },
        { t: "om", p: "La destilación consiste en…", o: ["Entrenar un modelo pequeño para imitar a uno grande", "Hervir datos", "Borrar el modelo", "Aumentar los bits"], c: 0, e: "Alumno y maestro." },
        { t: "vf", p: "Un modelo local puede ofrecer más privacidad porque los datos no salen del equipo.", c: true, e: "Aunque suele ser menos capaz." },
        { t: "om", p: "La mezcla de expertos…", o: ["Activa solo algunas partes del modelo por token", "Usa varios humanos expertos", "Une varios idiomas", "No existe"], c: 0, e: "Ahorra cómputo." },
        { t: "om", p: "Para un saludo de cumpleaños, un modelo de razonamiento es…", o: ["Innecesario: gasta más tiempo y dinero", "Obligatorio", "La única opción", "Ilegal"], c: 0, e: "Basta un modelo rápido." }
      ],
      res: ["Los modelos de razonamiento piensan paso a paso antes de responder.", "Son mejores en problemas difíciles, más lentos y caros.", "Cuantización, destilación, poda y mezcla de expertos abaratan los modelos.", "Se puede desplegar en la nube, local o híbrido.", "Elige según dificultad, privacidad, volumen y costo."]
    }
  ]
});
