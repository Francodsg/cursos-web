// M13. RAG y embeddings: buscar en tus propios documentos
registrarModulo({
  id: "m13", n: 13, nivel: 4, titulo: "RAG y embeddings: buscar en tus propios documentos", quizMin: 30, quizN: 20,
  objetivo: "Explicar y armar el flujo RAG: fragmentar, convertir en vectores, buscar, dar contexto y responder con citas.",
  clave: "rag recuperacion generacion aumentada embeddings busqueda semantica fragmentos chunks base de datos vectorial citas evaluacion contexto largo ajuste fino",
  labs: ["L24"], calcs: [],
  actividades: ["Pega tus propios documentos (reglamento, manual, preguntas frecuentes) en [L24](#/lab/L24) y haz 10 preguntas.", "Cambia el tamaño de fragmento y el traslape y anota cómo cambian las respuestas.", "Escribe 10 preguntas de prueba con su respuesta esperada para evaluar tu mini RAG."],
  extra: [
    { t: "ord", p: "Ordena el flujo RAG completo.", o: ["Dividir los documentos en fragmentos", "Convertir cada fragmento en un vector y guardarlo", "Convertir la pregunta en un vector y buscar los fragmentos más parecidos", "Darle al modelo la pregunta con esos fragmentos", "Responder citando los fragmentos usados"], e: "Preparar (una vez) y luego buscar y responder en cada pregunta.", lec: "13-5" },
    { t: "om", p: "Si el sistema RAG responde algo que no está en tus documentos, el problema se llama…", o: ["Falta de fidelidad (alucinación)", "Exceso de recuperación", "Cuantización", "Tokenización"], c: 0, e: "La respuesta debe basarse en lo recuperado.", lec: "13-7" }
  ],
  lecciones: [
    {
      id: "13-1", t: "El problema: el modelo no conoce tus documentos", d: "Conocimiento congelado y datos privados.", min: 30, e: true, k: "rag problema conocimiento privado actualizado documentos",
      preg: "Si le preguntas al chatbot «¿hasta qué hora aceptan pedidos a domicilio en mi tienda?», ¿cómo podría saberlo?",
      obj: ["Explicar por qué un modelo no conoce información privada o reciente.", "Comparar las opciones para darle esa información.", "Definir RAG."],
      txt: `Un modelo de lenguaje sabe lo que aprendió en su entrenamiento. Por eso **no conoce**:
- Tus **documentos privados**: manual de la tienda, precios, políticas, contratos.
- Información **posterior** a su fecha de corte.
- Datos que **cambian** seguido: inventario, horarios especiales.

Si le preguntas igual, puede **inventar** (lección 12.5).

## Tres formas de darle tu información
| Opción | Cómo | Cuándo conviene |
|---|---|---|
| **Pegarla en el mensaje** | Copias el texto en la conversación | Pocos documentos, uso ocasional |
| **RAG** | Un sistema busca solo los fragmentos relevantes y se los da al modelo | Muchos documentos, preguntas frecuentes, información que cambia |
| **Ajuste fino** | Reentrenar el modelo con tus ejemplos | Estilo o formato muy específico; no para datos que cambian |

## ¿Qué es RAG?
**RAG** (*Retrieval-Augmented Generation*, generación aumentada por recuperación) combina dos pasos:
1. **Recuperar**: buscar en tus documentos los fragmentos que responden la pregunta.
2. **Generar**: el modelo redacta la respuesta **usando esos fragmentos** y citándolos.

El término lo popularizó un artículo de Meta AI de 2020 (Lewis y colegas). Hoy es la técnica más usada para que los chatbots de empresas respondan sobre su propia información.`,
      clave: "El modelo **no conoce tus documentos** ni lo reciente. **RAG** busca los fragmentos relevantes de tus documentos y se los da al modelo para que **responda con ellos y los cite**.",
      ej: `**Pregunta sin y con RAG.** «¿Cuánto cuesta el envío?»
1. Sin RAG: «El envío suele costar entre $30 y $60, depende de la tienda…» (inventado).
2. Con RAG: el sistema encuentra en el manual «La entrega cuesta $15 y es gratis en pedidos de más de $400».
3. El modelo responde: «El envío cuesta $15 y es gratis en pedidos de más de $400 [Manual, Entregas a domicilio]».`,
      real: "Muchos sistemas de atención al cliente y asistentes internos de empresas (bancos, aseguradoras, gobiernos) usan RAG sobre sus manuales y preguntas frecuentes para responder con información oficial y actualizada.",
      aba: "Doña Mary escribió un «manual» de una página: horario, entregas, fiado, pagos, devoluciones, proveedores y promociones. Ese documento es la base de su asistente con RAG (laboratorio L24).",
      mitos: ["«Si subo mis documentos, el modelo los aprende para siempre.» Con RAG no se reentrena: se buscan en cada pregunta.", "«El ajuste fino es la mejor forma de enseñar datos.» Para datos que cambian, RAG es más simple y actual."],
      act: ["Escribe el «manual» de tu negocio o de tu casa en una página: 5 a 8 secciones con información que la gente pregunta seguido.", "Buenas secciones son concretas y con datos: horarios, precios, reglas, contactos. Este documento lo usarás en el laboratorio de la lección 13.9."],
      quiz: [
        { t: "om", p: "RAG significa…", o: ["Generación aumentada por recuperación", "Red artificial gigante", "Regresión aleatoria", "Robot automático"], c: 0, e: "Retrieval-Augmented Generation." },
        { t: "om", p: "¿Por qué el modelo no conoce los precios actuales de tu tienda?", o: ["Porque no estaban en sus datos de entrenamiento", "Porque es tonto", "Porque no tiene internet en la tienda", "Sí los conoce"], c: 0, e: "Son datos privados y recientes." },
        { t: "vf", p: "Con RAG el modelo se reentrena cada vez que subes un documento.", c: false, e: "Solo se buscan fragmentos en cada pregunta." },
        { t: "om", p: "Para información que cambia cada semana conviene…", o: ["RAG", "Ajuste fino", "Preentrenar de nuevo", "Nada"], c: 0, e: "Se actualiza el documento y listo." },
        { t: "om", p: "Los dos pasos de RAG son…", o: ["Recuperar y generar", "Comprimir y borrar", "Traducir y dibujar", "Contar y sumar"], c: 0, e: "Buscar fragmentos y responder con ellos." }
      ],
      res: ["El modelo no conoce documentos privados ni recientes.", "Opciones: pegar en el mensaje, RAG o ajuste fino.", "RAG = recuperar fragmentos + generar con ellos.", "Es la técnica más usada en chatbots de empresas.", "Para datos que cambian, RAG supera al ajuste fino."]
    },
    {
      id: "13-2", t: "Buscar por palabras frente a buscar por significado", d: "Palabras clave frente a embeddings.", min: 40, e: true, k: "busqueda palabras clave semantica significado bm25 hibrida",
      preg: "Si alguien pregunta «¿me pueden fiar?» y tu manual dice «el crédito se otorga a…», ¿lo encontraría un buscador?",
      obj: ["Comparar búsqueda por palabras y búsqueda por significado.", "Explicar la búsqueda híbrida.", "Reconocer cuándo falla cada una."],
      txt: `## Búsqueda por palabras clave
Busca documentos que contengan **las mismas palabras** de la pregunta. Métodos como **TF-IDF** o **BM25** dan más peso a palabras raras e importantes («fiado») que a palabras comunes («el»).
- Ventajas: rápida, exacta con nombres, códigos y números («NOM-251», «Coca 600 ml»).
- Falla con **sinónimos y paráfrasis**: «¿me pueden fiar?» no encuentra «crédito».

## Búsqueda por significado (semántica)
Convierte la pregunta y cada fragmento en **embeddings** (lección 8.3) y busca los más **cercanos** con similitud coseno.
- Ventajas: entiende sinónimos y paráfrasis; «envío» encuentra «entrega a domicilio».
- Falla con códigos exactos, números y nombres raros; a veces trae textos «parecidos» pero irrelevantes.

## Búsqueda híbrida
Muchos sistemas combinan ambas y mezclan los resultados. Después, un **reordenador** (otro modelo) revisa los mejores candidatos y los ordena por relevancia real.

| Pregunta | Palabras clave | Significado |
|---|---|---|
| «¿Cuánto cuesta el envío?» (el manual dice «entrega») | ✗ | ✓ |
| «Precio del producto 7501055303786» | ✓ | ✗ |
| «¿Me pueden fiar?» (el manual dice «fiado») | ~ (si usa raíces) | ✓ |`,
      clave: "La búsqueda por **palabras** es exacta con nombres y códigos pero falla con sinónimos; la búsqueda por **significado** entiende paráfrasis pero falla con códigos. Lo mejor suele ser **combinar** ambas.",
      ej: `**Comparar a mano.** Pregunta: «¿hacen entregas a casa?». Fragmentos:
- A: «Hacemos entregas a domicilio en un radio de 1 km.»
- B: «La casa de cambio más cercana está a dos cuadras.»
1. Palabras clave: «entregas» coincide con A; «casa» coincide con B. Empate posible.
2. Significado: «entregas a casa» ≈ «entregas a domicilio» → A muy cercano; B habla de dinero → lejano.
3. La búsqueda semántica elige A correctamente.`,
      real: "Los buscadores web y de comercio electrónico combinan desde hace años coincidencia de palabras con modelos de significado. Las bases de datos vectoriales de RAG suelen ofrecer búsqueda híbrida por la misma razón.",
      aba: "Los clientes escriben «¿tienen Coca?», «¿hay refresco de cola?» o «¿una coca de vidrio?». Una búsqueda por significado encuentra el mismo producto en el catálogo aunque las palabras cambien.",
      mitos: ["«La búsqueda semántica siempre es mejor.» Con códigos, números y nombres exactos, las palabras clave ganan.", "«Si comparten palabras, hablan de lo mismo.» «Casa» de cambio no es entrega a casa."],
      act: ["Escribe 5 preguntas de clientes usando palabras distintas a las de tu manual. ¿Las encontraría una búsqueda por palabras? ¿Y por significado?", "Ejemplos: «¿aceptan tarjeta?» vs. «Pagos: tarjeta de débito o crédito». La primera sí comparte «tarjeta»; «¿puedo pagar con el celular?» vs. «transferencia» necesita significado."],
      quiz: [
        { t: "om", p: "La búsqueda por palabras clave falla sobre todo con…", o: ["Sinónimos y paráfrasis", "Códigos exactos", "Números", "Nombres de productos"], c: 0, e: "Necesita las mismas palabras." },
        { t: "om", p: "La búsqueda por significado usa…", o: ["Embeddings y similitud", "Solo conteo de letras", "Orden alfabético", "Fechas"], c: 0, e: "Vectores de significado." },
        { t: "vf", p: "Para buscar un código de barras exacto, la búsqueda por palabras clave suele ser mejor.", c: true, e: "Los embeddings no capturan bien códigos." },
        { t: "om", p: "La búsqueda híbrida…", o: ["Combina palabras clave y significado", "Usa dos idiomas", "Busca en dos computadoras", "No existe"], c: 0, e: "Aprovecha lo mejor de ambas." },
        { t: "om", p: "Un reordenador sirve para…", o: ["Ordenar los mejores candidatos por relevancia real", "Borrar documentos", "Traducir", "Generar imágenes"], c: 0, e: "Afina los resultados." }
      ],
      res: ["Búsqueda por palabras: exacta, falla con sinónimos.", "Búsqueda por significado: entiende paráfrasis, falla con códigos.", "TF-IDF y BM25 pesan las palabras importantes.", "La búsqueda híbrida combina ambas.", "Un reordenador mejora el orden final."]
    },
    {
      id: "13-3", t: "Dividir documentos en fragmentos", d: "Tamaño, traslape y títulos.", min: 40, k: "fragmentos chunks fragmentar tamano traslape titulos",
      preg: "Si tu manual tiene 50 páginas, ¿conviene buscar la página completa o un párrafo?",
      obj: ["Explicar por qué se fragmentan los documentos.", "Elegir tamaño y traslape razonables.", "Usar títulos y metadatos."],
      txt: `Los documentos se dividen en **fragmentos** (*chunks*) antes de convertirlos en vectores.

## ¿Por qué?
- Un vector de un documento completo «promedia» muchos temas y pierde precisión.
- El modelo tiene una ventana de contexto limitada y cobrar por tokens hace caro enviar todo.
- Citar un fragmento es más útil que citar «el manual».

## El tamaño importa
| Fragmentos… | Ventaja | Problema |
|---|---|---|
| Muy pequeños (una frase) | Precisos | Pierden contexto («Es gratis» ¿qué es gratis?) |
| Medianos (un párrafo, 100–400 palabras) | Buen equilibrio | — |
| Muy grandes (varias páginas) | Mucho contexto | Mezclan temas; búsqueda imprecisa y cara |

## Traslape
Se deja que fragmentos vecinos **compartan** algunas palabras (por ejemplo 10–20 %), para no cortar una idea a la mitad.

## Cortar con inteligencia
- Respeta la estructura: títulos, secciones, párrafos, filas de una tabla.
- Agrega a cada fragmento su **título de sección** y metadatos (documento, fecha, página). Así «Es gratis en pedidos de más de $400» queda junto a «Entregas a domicilio».
- Limpia el texto: quita encabezados repetidos, números de página, basura de PDF.

## Prueba y ajusta
No hay un tamaño perfecto: depende de los documentos y las preguntas. Prueba con preguntas reales (lección 13.7).`,
      clave: "Los documentos se cortan en **fragmentos** con un **tamaño medio** y algo de **traslape**, respetando la estructura y añadiendo el **título** de su sección. El tamaño se ajusta probando.",
      ej: `**Efecto del tamaño.** Texto: «# Entregas. Hacemos entregas en 1 km. El pedido mínimo es $150. La entrega cuesta $15 y es gratis en pedidos de más de $400.»
1. Fragmentos de una frase: «Es gratis en pedidos de más de $400» queda suelto si no lleva el título; la pregunta «¿el envío es gratis?» podría no encontrarlo.
2. Fragmento de la sección completa con título «Entregas»: contiene todo lo necesario.
3. Fragmento de todo el manual: encuentra «entregas», pero mezcla horarios, fiado y pagos.`,
      real: "Las bibliotecas populares para construir RAG ofrecen divisores de texto por caracteres, por tokens, por párrafos o por estructura (títulos de Markdown, HTML), con tamaño y traslape configurables.",
      aba: "El manual de Doña Mary tiene secciones cortas con título. Fragmentar por sección funciona perfecto: cada pregunta cae en una sección completa.",
      mitos: ["«Mientras más pequeño el fragmento, mejor.» Pierde contexto.", "«El traslape es desperdicio.» Evita cortar ideas a la mitad."],
      act: ["En el laboratorio L24 cambia el tamaño del fragmento a 15 y luego a 120 palabras. Haz la misma pregunta y compara los fragmentos recuperados.", "Con 15 palabras recupera pedazos sueltos que a veces no bastan; con 120 recupera bloques que mezclan temas. Un tamaño intermedio (40–60) suele funcionar mejor con este manual."],
      quiz: [
        { t: "om", p: "Se fragmentan los documentos porque…", o: ["Un vector de todo el documento pierde precisión y enviar todo es caro", "Es obligatorio por ley", "Los modelos no leen documentos", "Para hacerlos más bonitos"], c: 0, e: "Precisión, costo y citas." },
        { t: "om", p: "Un fragmento demasiado pequeño…", o: ["Puede perder el contexto", "Siempre es mejor", "Mezcla temas", "Es más caro"], c: 0, e: "«Es gratis» sin saber qué." },
        { t: "vf", p: "El traslape hace que fragmentos vecinos compartan algunas palabras.", c: true, e: "Para no cortar ideas." },
        { t: "om", p: "Agregar el título de la sección a cada fragmento ayuda a…", o: ["Conservar el contexto al buscar", "Gastar más tokens sin razón", "Borrar datos", "Traducir"], c: 0, e: "El fragmento «sabe» de qué trata." },
        { t: "om", p: "El tamaño ideal de fragmento…", o: ["Depende de los documentos y se ajusta probando", "Es siempre 1 palabra", "Es siempre el documento completo", "Es 1 000 páginas"], c: 0, e: "No hay un valor universal." }
      ],
      res: ["Los documentos se dividen en fragmentos para buscar con precisión.", "Ni muy pequeños ni muy grandes: un párrafo suele ir bien.", "El traslape evita cortar ideas.", "Respeta la estructura y añade títulos y metadatos.", "Ajusta el tamaño con preguntas reales."]
    },
    {
      id: "13-4", t: "Bases de datos vectoriales", d: "Guardar y buscar vectores cercanos.", min: 40, k: "base de datos vectorial indice vecinos aproximados busqueda vectores",
      preg: "Si tienes un millón de fragmentos, ¿cómo encuentras en milisegundos los 5 más parecidos a una pregunta?",
      obj: ["Explicar qué es una base de datos vectorial.", "Entender la búsqueda de vecinos aproximados.", "Conocer opciones según el tamaño del proyecto."],
      txt: `Una **base de datos vectorial** guarda los embeddings de los fragmentos junto con su texto y metadatos, y permite buscar los **k más cercanos** a un vector de consulta.

## El problema de la velocidad
Comparar la pregunta con **todos** los vectores (búsqueda exacta) es como el k vecinos de la lección 5.3: funciona con miles, pero con millones se vuelve lento.

## Vecinos aproximados
Se usan índices que encuentran **casi** los mismos vecinos mucho más rápido:
- **Grafos de navegación** (como HNSW): cada vector se conecta con vecinos cercanos; la búsqueda «salta» de vecino en vecino hacia la zona correcta.
- **Agrupamiento previo**: se agrupan los vectores (como k-medias) y solo se busca en los grupos más prometedores.
- **Compresión** de vectores para ahorrar memoria.
Se sacrifica un poquito de exactitud a cambio de mucha velocidad.

## Filtros con metadatos
Puedes buscar «los fragmentos más parecidos **del documento de precios** con fecha de este mes». Combinar similitud con filtros es muy útil.

## Opciones según el tamaño
| Proyecto | Opción |
|---|---|
| Unos cientos de fragmentos | Una lista en memoria o una hoja de cálculo con embeddings |
| Miles a millones | Bibliotecas de búsqueda vectorial o extensiones vectoriales de bases de datos comunes |
| Muy grande, muchos usuarios | Servicios especializados de bases vectoriales |

Para un negocio pequeño, muchas herramientas de chatbot ya incluyen «subir documentos» y hacen todo esto por dentro.`,
      clave: "Una **base de datos vectorial** guarda embeddings y encuentra rápido los más cercanos con **índices aproximados** (como HNSW). Permite filtrar por metadatos. Para proyectos pequeños, basta algo simple.",
      ej: `**Por qué los índices ahorran tiempo.** 1 000 000 de fragmentos, cada comparación tarda 1 microsegundo.
1. Búsqueda exacta: 1 000 000 × 1 µs = 1 segundo por pregunta.
2. Índice aproximado que revisa ~2 000 candidatos: 2 000 × 1 µs = 2 milisegundos.
3. Es 500 veces más rápido y suele encontrar 95–99 % de los mismos vecinos.`,
      real: "Biblioteca FAISS (Meta, 2017) y el método HNSW (2016) se volvieron estándares para búsqueda de vecinos aproximados; muchas bases de datos tradicionales agregaron después soporte para vectores.",
      aba: "El manual de Doña Mary tiene unos 10 fragmentos: no necesita ninguna base de datos especial. Si algún día carga su catálogo de 2 000 productos con descripciones, una herramienta con búsqueda vectorial integrada le basta.",
      mitos: ["«Hace falta una base vectorial costosa para cualquier RAG.» Para pocos documentos, algo simple funciona.", "«La búsqueda aproximada da resultados malos.» Suele encontrar casi los mismos vecinos, mucho más rápido."],
      act: ["Estima cuántos fragmentos tendría tu proyecto: páginas × fragmentos por página. ¿Necesitas una base vectorial o basta algo simple?", "Ejemplo: 30 páginas × 4 fragmentos = 120 fragmentos. Con eso, cualquier herramienta de «subir documentos» o una búsqueda exacta es suficiente."],
      quiz: [
        { t: "om", p: "Una base de datos vectorial sirve para…", o: ["Guardar embeddings y buscar los más cercanos", "Guardar fotos", "Llevar la contabilidad", "Enviar correos"], c: 0, e: "Búsqueda por similitud." },
        { t: "om", p: "La búsqueda de vecinos aproximados…", o: ["Sacrifica un poco de exactitud por mucha velocidad", "Es más lenta que la exacta", "No encuentra nada", "Solo funciona con texto en inglés"], c: 0, e: "Usa índices como HNSW." },
        { t: "vf", p: "Para un manual de 10 fragmentos se necesita una base de datos vectorial especializada.", c: false, e: "Basta algo simple." },
        { t: "om", p: "Filtrar por metadatos permite…", o: ["Buscar solo en ciertos documentos o fechas", "Cambiar el idioma", "Borrar la pregunta", "Generar imágenes"], c: 0, e: "Similitud + filtros." },
        { t: "om", p: "HNSW es…", o: ["Un índice basado en grafos para buscar vecinos", "Un modelo de lenguaje", "Un tipo de token", "Una ley"], c: 0, e: "Muy usado en bases vectoriales." }
      ],
      res: ["Las bases vectoriales guardan embeddings, texto y metadatos.", "Buscan los k vecinos más cercanos.", "Los índices aproximados (HNSW) aceleran mucho.", "Se puede filtrar por metadatos.", "Para proyectos pequeños basta una solución simple."]
    },
    {
      id: "13-5", t: "El flujo RAG completo", d: "Pregunta → búsqueda → contexto → respuesta.", min: 45, e: true, k: "flujo rag completo indexar consulta contexto instruccion respuesta",
      preg: "¿Qué pasa exactamente, paso a paso, desde que el cliente escribe su pregunta hasta que recibe la respuesta con la fuente?",
      obj: ["Describir las fases de preparación y de consulta.", "Escribir la instrucción para el modelo en un RAG.", "Identificar dónde puede fallar el flujo."],
      txt: `## Fase 1: preparar (una vez, y cuando cambian los documentos)
1. **Reunir** los documentos.
2. **Limpiar** y **fragmentar** (lección 13.3).
3. **Convertir** cada fragmento en un embedding.
4. **Guardar** vectores, texto y metadatos (lección 13.4).

## Fase 2: responder (cada pregunta)
1. Convertir la **pregunta** en embedding (a veces, primero se reescribe para que quede clara).
2. **Buscar** los k fragmentos más parecidos (y opcionalmente reordenar).
3. **Armar el contexto**: instrucción + fragmentos + pregunta.
4. El modelo **genera** la respuesta.
5. Mostrar la respuesta **con citas**.

## La instrucción típica
> Responde la pregunta usando **solo** la información de los fragmentos. Si la respuesta no está, di «No encontré esa información». Cita el número del fragmento entre corchetes.
> Fragmentos: [1] … [2] … [3] …
> Pregunta: …

## Dónde falla
| Falla | Causa | Remedio |
|---|---|---|
| No encuentra lo correcto | Fragmentos mal cortados, pregunta ambigua | Ajustar fragmentos, búsqueda híbrida |
| Encuentra, pero responde mal | Instrucción débil, fragmentos contradictorios | Mejor instrucción, limpiar documentos |
| Inventa | El modelo ignora la instrucción | Pedir citas, modelos más obedientes, revisión |
| Información vieja | Documentos desactualizados | Actualizar y volver a preparar |`,
      clave: "RAG tiene dos fases: **preparar** (fragmentar, vectorizar, guardar) y **responder** (vectorizar la pregunta, buscar, armar contexto, generar con citas). La instrucción pide usar **solo** los fragmentos y decir «no sé».",
      ej: `**Seguir una pregunta completa.** «¿Hasta qué hora reciben pedidos a domicilio?»
1. Embedding de la pregunta.
2. Búsqueda: el fragmento [3] «Entregas a domicilio… Los pedidos se reciben por WhatsApp hasta las 20:00» queda primero (similitud 0,71); el [1] «Horario…» segundo (0,42).
3. Contexto: instrucción + [3] + [1] + pregunta.
4. Respuesta: «Reciben pedidos a domicilio por WhatsApp hasta las 20:00 [3].»`,
      dentro: "El laboratorio [L24](#/lab/L24) muestra cada paso: cuántos fragmentos se crearon, los términos de la pregunta, los fragmentos recuperados con su similitud y la respuesta armada con citas.",
      real: "Las herramientas de chatbot que permiten «subir tus archivos» o crear asistentes con tus documentos implementan, por dentro, este mismo flujo de preparación y consulta.",
      aba: "El asistente de Doña Mary sigue este flujo: el manual se prepara una vez; cuando cambia la promoción, ella actualiza el documento y lo vuelve a cargar.",
      mitos: ["«RAG elimina las alucinaciones.» Las reduce mucho, pero el modelo aún puede equivocarse.", "«Basta con subir los documentos una vez para siempre.» Si cambian, hay que actualizarlos."],
      act: ["Escribe la instrucción completa que usarías para un RAG de tu negocio, incluyendo qué hacer si no encuentra la respuesta y cómo citar.", "Incluye: usar solo los fragmentos, decir «no encontré esa información», citar con [número], tono y largo de la respuesta, y qué hacer con temas delicados (pasar a una persona)."],
      quiz: [
        { t: "ord", p: "Ordena la fase de respuesta de un RAG.", o: ["Convertir la pregunta en embedding", "Buscar los fragmentos más parecidos", "Armar el contexto con instrucción y fragmentos", "Generar la respuesta con citas"], e: "Cada pregunta sigue estos pasos." },
        { t: "om", p: "La instrucción de un RAG suele pedir…", o: ["Usar solo los fragmentos y decir si no encuentra la respuesta", "Inventar si falta información", "Responder en otro idioma", "No citar nada"], c: 0, e: "Fidelidad a las fuentes." },
        { t: "vf", p: "Si cambian los documentos, hay que volver a prepararlos (fragmentar y vectorizar).", c: true, e: "Si no, responderá con información vieja." },
        { t: "om", p: "Si el sistema no encuentra el fragmento correcto, una causa probable es…", o: ["Fragmentos mal cortados o una pregunta ambigua", "Exceso de electricidad", "Que el modelo sea muy grande", "Las citas"], c: 0, e: "Falla de recuperación." },
        { t: "om", p: "La fase de preparación se hace…", o: ["Una vez y cuando cambian los documentos", "En cada pregunta", "Nunca", "Solo de noche"], c: 0, e: "Indexar los documentos." }
      ],
      res: ["Preparar: reunir, limpiar, fragmentar, vectorizar, guardar.", "Responder: vectorizar pregunta, buscar, armar contexto, generar.", "La instrucción pide usar solo los fragmentos y citar.", "Fallas: no encontrar, responder mal, inventar, datos viejos.", "Actualiza los documentos cuando cambien."]
    },
    {
      id: "13-6", t: "Citas y fuentes", d: "Respuestas verificables.", min: 35, k: "citas fuentes verificable trazabilidad",
      preg: "¿Por qué una respuesta con «[Manual, sección Pagos]» genera más confianza que una sin fuente?",
      obj: ["Explicar el valor de las citas en RAG.", "Diseñar citas útiles.", "Verificar que la cita respalde la afirmación."],
      txt: `Una de las grandes ventajas del RAG es que puede **mostrar de dónde sacó cada dato**.

## Por qué importan
- **Verificar**: el usuario puede abrir la fuente y comprobar.
- **Confianza**: saber que viene del manual oficial y no de la «imaginación» del modelo.
- **Mantenimiento**: si una respuesta está mal, sabes qué documento corregir.
- **Responsabilidad**: en empresas y gobiernos, poder rastrear cada respuesta es clave.

## Buenas citas
- Indican **documento y sección** (y página o fecha si aplica).
- Están junto a la afirmación que respaldan, no todas al final.
- Enlazan al texto original cuando es posible.

## Cuidado: citas que no respaldan
Un modelo puede citar un fragmento real pero **afirmar algo que el fragmento no dice**. Ejemplo: cita la sección «Entregas» y dice «la entrega es gratis siempre», cuando el texto dice «gratis en pedidos de más de $400». Por eso:
1. Revisa que la frase citada **apoye** exactamente la afirmación.
2. Pide en la instrucción: «usa citas textuales entre comillas para los datos importantes».

## Cuando no hay fuente
La respuesta correcta es «No encontré esa información en los documentos», y quizá ofrecer contactar a una persona. Es mejor que inventar.`,
      clave: "Las **citas** hacen la respuesta **verificable**: documento y sección junto a cada dato. Revisa que la cita **respalde exactamente** lo afirmado. Sin fuente, mejor decir «no lo encontré».",
      ej: `**Revisar una cita.** Respuesta: «Aceptamos tarjeta en cualquier compra [Pagos]».
1. Abre la sección Pagos: «Aceptamos efectivo, transferencia y tarjeta de débito o crédito. Con tarjeta el pago mínimo es de $50.»
2. La cita existe, pero la afirmación omite el mínimo de $50: **no está respaldada del todo**.
3. Respuesta correcta: «Aceptamos tarjeta de débito o crédito con un pago mínimo de $50 [Pagos]».`,
      real: "Los buscadores con IA y los asistentes de investigación que muestran enlaces junto a cada afirmación se volvieron comunes desde 2023; estudios de periodistas encontraron, sin embargo, que a veces el texto citado no decía lo que el asistente afirmaba.",
      aba: "Cuando el asistente de Doña Mary responde con una cita, ella puede revisar en segundos su propio manual. Si una respuesta está mal, sabe qué sección corregir.",
      mitos: ["«Si tiene cita, es correcta.» La cita puede no respaldar lo afirmado.", "«Decir “no sé” es una falla del sistema.» Es la respuesta correcta cuando no hay fuente."],
      act: ["En el laboratorio L24 haz 5 preguntas y revisa, para cada respuesta, si la cita respalda exactamente lo que dice.", "En el laboratorio las respuestas son frases copiadas del fragmento, por eso coinciden. En un sistema real con modelo de lenguaje, la redacción puede desviarse: esta revisión se vuelve importante."],
      quiz: [
        { t: "om", p: "Una ventaja principal de las citas en RAG es…", o: ["Poder verificar cada dato", "Hacer la respuesta más larga", "Gastar menos electricidad", "Ninguna"], c: 0, e: "Trazabilidad." },
        { t: "om", p: "Una buena cita indica…", o: ["Documento y sección, junto a la afirmación", "Solo «internet»", "El nombre del modelo", "La hora"], c: 0, e: "Específica y cercana al dato." },
        { t: "vf", p: "Una respuesta puede citar un fragmento real y aun así afirmar algo que el fragmento no dice.", c: true, e: "Hay que revisar." },
        { t: "om", p: "Si no hay fuente para la pregunta, lo correcto es…", o: ["Decir que no se encontró la información", "Inventar una respuesta razonable", "Citar cualquier fragmento", "No responder nada"], c: 0, e: "Honestidad." },
        { t: "om", p: "Pedir citas textuales entre comillas ayuda a…", o: ["Comprobar que el dato está realmente en la fuente", "Escribir más bonito", "Usar menos tokens", "Traducir"], c: 0, e: "Facilita la verificación." }
      ],
      res: ["Las citas permiten verificar, generan confianza y facilitan corregir.", "Una buena cita indica documento y sección junto al dato.", "La cita debe respaldar exactamente lo afirmado.", "Pide citas textuales para datos importantes.", "Sin fuente: «no encontré esa información»."]
    },
    {
      id: "13-7", t: "Evaluar un sistema RAG", d: "¿Encontró lo correcto? ¿Respondió fiel?", min: 40, k: "evaluar rag recuperacion fidelidad relevancia pruebas",
      preg: "Tu asistente responde bien en 3 pruebas. ¿Ya puedes ponerlo a atender clientes?",
      obj: ["Distinguir la evaluación de la recuperación y la de la respuesta.", "Armar un conjunto de preguntas de prueba.", "Calcular métricas simples."],
      txt: `Un RAG puede fallar en dos lugares distintos, así que se evalúan por separado.

## 1. Recuperación: ¿encontró los fragmentos correctos?
Para cada pregunta de prueba, anota qué fragmento contiene la respuesta. Luego mide:
- **Acierto en los k primeros**: ¿el fragmento correcto está entre los recuperados?
- **Posición**: ¿salió primero o quinto?

## 2. Respuesta: ¿respondió bien con lo que encontró?
- **Fidelidad**: ¿todo lo que dice está en los fragmentos? (sin inventar).
- **Exactitud**: ¿coincide con la respuesta esperada?
- **Completitud**: ¿incluye lo importante (por ejemplo, el mínimo de $50)?
- **Honestidad**: ¿dice «no sé» cuando la respuesta no está en los documentos?

## El conjunto de prueba
1. Escribe 20 a 50 preguntas reales, con distintas formas de preguntar lo mismo.
2. Incluye preguntas **sin respuesta** en los documentos («¿venden gasolina?»).
3. Anota la respuesta esperada y el fragmento fuente.
4. Repite la prueba cada vez que cambies documentos, fragmentos o modelo.

## Evaluación con otro modelo
A gran escala se usa un modelo como «juez» para revisar fidelidad y exactitud. Es útil, pero conviene revisar a mano una muestra: el juez también se equivoca.`,
      clave: "Evalúa por separado la **recuperación** (¿encontró el fragmento?) y la **respuesta** (¿fiel, exacta, completa, honesta?). Usa un conjunto de **preguntas reales**, incluidas algunas **sin respuesta**.",
      ej: `**Mini evaluación con 10 preguntas.**
| Resultado | Cantidad |
|---|---|
| Fragmento correcto entre los 2 primeros | 8 de 10 |
| Respuesta fiel y exacta | 7 de 10 |
| Preguntas sin respuesta en el manual | 2; dijo «no sé» en 2 |
1. Recuperación 80 %: revisar las 2 preguntas fallidas (quizá usaban sinónimos).
2. Respuesta 70 %: una falla venía de la recuperación; otra omitió un dato.
3. Honestidad 100 %: bien.`,
      real: "Existen marcos de evaluación de RAG de código abierto que calculan automáticamente métricas como fidelidad, relevancia de la respuesta y precisión del contexto recuperado.",
      aba: "Antes de dejar que el asistente responda a clientes, Doña Mary lo probó con 20 preguntas que le hacen seguido. Corrigió dos secciones del manual que estaban confusas y agregó una de «productos que no vendemos».",
      mitos: ["«Si funciona con 3 preguntas, funciona siempre.» Hacen falta muchas preguntas variadas.", "«Un modelo juez es infalible.» También se equivoca; revisa una muestra."],
      act: ["Escribe 10 preguntas de prueba para el manual del laboratorio L24 (incluye 2 sin respuesta). Pruébalas y llena una tabla como la del ejemplo.", "Con este manual y fragmentos de 45 palabras suele recuperar bien la mayoría; las fallas aparecen con preguntas que usan palabras muy distintas, lo que muestra el límite de la búsqueda por palabras."],
      quiz: [
        { t: "om", p: "Evaluar la recuperación significa revisar si…", o: ["El sistema encontró los fragmentos correctos", "La respuesta es bonita", "El modelo es grande", "Hay muchos documentos"], c: 0, e: "Primera parte de la evaluación." },
        { t: "om", p: "La fidelidad de una respuesta mide si…", o: ["Todo lo que dice está en los fragmentos", "Es rápida", "Es larga", "Usa emojis"], c: 0, e: "No inventa." },
        { t: "vf", p: "Conviene incluir preguntas cuya respuesta no está en los documentos.", c: true, e: "Para evaluar la honestidad." },
        { t: "om", p: "Si la respuesta es mala porque no encontró el fragmento, el problema está en…", o: ["La recuperación", "La tipografía", "El precio", "El idioma"], c: 0, e: "Hay que mejorar la búsqueda o los fragmentos." },
        { t: "om", p: "Al usar un modelo como juez conviene…", o: ["Revisar a mano una muestra", "Confiar ciegamente", "No evaluar", "Usar solo 1 pregunta"], c: 0, e: "El juez también falla." }
      ],
      res: ["Evalúa recuperación y respuesta por separado.", "Recuperación: ¿el fragmento correcto aparece entre los primeros?", "Respuesta: fidelidad, exactitud, completitud y honestidad.", "Usa 20–50 preguntas reales, incluidas algunas sin respuesta.", "Repite la evaluación tras cada cambio."]
    },
    {
      id: "13-8", t: "RAG frente a ajuste fino frente a contexto largo", d: "Cuándo usar cada uno.", min: 35, k: "rag ajuste fino contexto largo comparacion cuando usar",
      preg: "Con ventanas de contexto de un millón de tokens, ¿sigue haciendo falta RAG?",
      obj: ["Comparar RAG, ajuste fino y contexto largo.", "Elegir la estrategia según el caso.", "Combinar estrategias."],
      txt: `| | Pegar todo (contexto largo) | RAG | Ajuste fino |
|---|---|---|---|
| Qué hace | Envía los documentos completos en cada pregunta | Envía solo los fragmentos relevantes | Cambia los pesos del modelo con ejemplos |
| Bueno para | Pocos documentos, análisis de un documento completo | Muchos documentos, preguntas frecuentes, información que cambia | Estilo, formato, tareas repetitivas muy específicas |
| Actualizar | Inmediato | Re-preparar documentos | Reentrenar |
| Costo por pregunta | Alto con documentos grandes | Bajo | Bajo al usarlo, costo inicial alto |
| Citas | Posibles | Naturales | Difíciles |
| Riesgo | Atención diluida en textos enormes | Recuperar mal | Olvidar o inventar hechos; datos desactualizados |

## Reglas prácticas
1. ¿Es un solo documento que quieres analizar completo (un contrato)? → **pegarlo** completo.
2. ¿Muchos documentos y preguntas frecuentes? → **RAG**.
3. ¿Necesitas un estilo o formato muy particular que no logras con instrucciones? → **ajuste fino**.
4. ¿Las tres cosas? → se **combinan**: un modelo ajustado para el estilo que usa RAG para los datos.

## ¿Mata el contexto largo al RAG?
No del todo. Aunque quepa, enviar miles de páginas en cada pregunta **cuesta** más, es más **lento** y la atención puede **diluirse**. Además, el RAG permite **citas** y control de qué información ve el modelo (útil para permisos: cada empleado solo ve sus documentos).`,
      clave: "**Contexto largo**: pocos documentos completos. **RAG**: muchos documentos y datos que cambian, con citas. **Ajuste fino**: estilo y formato. Se pueden **combinar**.",
      ej: `**Elegir para tres casos.**
1. «Resume y revisa este contrato de arrendamiento de 12 páginas» → pegar el contrato completo.
2. «Asistente que responde preguntas de clientes con el manual, precios y promociones» → RAG.
3. «Que todas las respuestas suenen como yo y terminen con “¡Gracias, vecino!”» → primero instrucciones con ejemplos; si no basta, ajuste fino.`,
      real: "Desde 2024 varios modelos ofrecen ventanas de cientos de miles a millones de tokens, y algunas empresas usan «caché de contexto» para abaratar documentos grandes que se repiten; aun así, el RAG siguió siendo la arquitectura más común en asistentes empresariales.",
      aba: "Para su manual de una página, Doña Mary podría simplemente pegarlo en cada conversación. El RAG le conviene si agrega el catálogo de productos, el historial de proveedores y las preguntas frecuentes.",
      mitos: ["«Con contexto largo ya no se necesita RAG.» Sigue siendo más barato, rápido y controlable a escala.", "«El ajuste fino es la forma de que el modelo sepa mis datos.» Para datos, mejor RAG."],
      act: ["Para 3 necesidades de tu trabajo o negocio, decide si usarías contexto largo, RAG o ajuste fino. Justifica con la tabla.", "La mayoría de las necesidades de un negocio pequeño se resuelven con instrucciones + pegar documentos o con herramientas que ya traen RAG. El ajuste fino rara vez es necesario."],
      quiz: [
        { t: "om", p: "Para analizar un solo contrato completo conviene…", o: ["Pegarlo completo en el contexto", "Ajuste fino", "Preentrenar", "No usar IA"], c: 0, e: "Es un documento puntual." },
        { t: "om", p: "Para un asistente con muchos documentos que cambian conviene…", o: ["RAG", "Ajuste fino", "Ninguna", "Temperatura alta"], c: 0, e: "Actualizable y con citas." },
        { t: "om", p: "El ajuste fino es más adecuado para…", o: ["Estilo y formato específicos", "Precios que cambian cada semana", "Noticias de hoy", "Citar documentos"], c: 0, e: "Comportamiento, no datos." },
        { t: "vf", p: "Aunque los documentos quepan en la ventana, el RAG puede ser más barato y rápido.", c: true, e: "Envía solo lo relevante." },
        { t: "om", p: "Una ventaja del RAG en empresas es…", o: ["Controlar qué documentos ve cada usuario", "No necesitar documentos", "Eliminar todos los errores", "No usar tokens"], c: 0, e: "Permisos por usuario." }
      ],
      res: ["Contexto largo: pocos documentos completos.", "RAG: muchos documentos, datos cambiantes, citas.", "Ajuste fino: estilo y formato.", "Se pueden combinar.", "El contexto largo no elimina las ventajas del RAG."]
    },
    {
      id: "13-9", t: "Laboratorio: busca en tus documentos", d: "Pega tus textos y pregunta.", min: 50, e: true, lab: "L24", k: "laboratorio rag documentos propios practica",
      preg: "¿Cómo se comportaría un asistente con TUS documentos?",
      obj: ["Construir un mini RAG con documentos propios.", "Ajustar fragmentos y número de resultados.", "Evaluar el resultado con preguntas de prueba."],
      txt: `En esta lección práctica usarás el laboratorio L24 con tus propios documentos.

## Paso 1: prepara tu documento
Usa el «manual» que escribiste en la lección 13.1 o cualquier texto propio (reglamento de tu condominio, preguntas frecuentes, apuntes de clase). Organízalo así:

> # Título de la sección
> Texto de la sección…
>
> # Otra sección
> Texto…

Deja una **línea en blanco** entre secciones. **No incluyas datos personales** de otras personas.

## Paso 2: carga y pregunta
1. Abre «Documentos» en el laboratorio de abajo y reemplaza el texto por el tuyo.
2. Escribe una pregunta y pulsa «Preguntar».
3. Observa los pasos: fragmentos, términos, fragmentos recuperados con su similitud y la respuesta con citas.

## Paso 3: ajusta
- Si la respuesta queda incompleta, **sube** el tamaño del fragmento o el número de fragmentos (k).
- Si recupera fragmentos que mezclan temas, **baja** el tamaño.
- Si no encuentra algo que sí está, prueba otras palabras: este laboratorio busca por palabras (con algunos sinónimos), no por significado completo.

## Paso 4: evalúa
Haz 10 preguntas (2 sin respuesta en tu documento) y anota aciertos, fallas y si dijo «no encontré».

## Lo que acabas de construir
Un sistema con la misma arquitectura que los asistentes empresariales: preparar, buscar, armar contexto y responder con citas. Los reales usan embeddings neuronales y un modelo de lenguaje para redactar; la lógica es la misma.`,
      clave: "Con tus propios documentos, el mini RAG muestra cada paso. Ajusta **tamaño de fragmento** y **k**, y evalúa con **10 preguntas** (incluidas 2 sin respuesta). Es la misma arquitectura de los asistentes empresariales.",
      ej: `**Ajustar con un reglamento de condominio.**
1. Pregunta: «¿Puedo tener mascotas?» → recupera «Áreas comunes» (sin respuesta). Falla.
2. Causa: la sección se llama «Animales» y la pregunta dice «mascotas».
3. Ajuste: agregar en la sección la frase «mascotas (perros, gatos)» o preguntar «¿se permiten animales?».
4. Lección: en búsqueda por palabras, el vocabulario del documento importa; con embeddings reales este problema disminuye.`,
      dentro: "El laboratorio usa vectores TF-IDF calculados en tu navegador, con una pequeña lista de sinónimos. Nada de tu texto sale de tu equipo.",
      real: "Muchas organizaciones empiezan exactamente así: un piloto con un documento y 20 preguntas de prueba, antes de conectar todos sus archivos.",
      aba: "Doña Mary probó el laboratorio con su manual y descubrió que nadie encontraba lo de «crédito» porque ella escribía «fiado». Agregó ambas palabras a su manual.",
      mitos: ["«Si el asistente no encuentra algo, el documento no sirve.» A veces basta con ajustar el vocabulario o el tamaño de fragmento.", "«Necesito ser programador para probar RAG.» Este laboratorio y muchas herramientas lo permiten sin código."],
      act: ["Carga tu documento en el laboratorio de abajo, haz 10 preguntas y anota los resultados en una tabla: pregunta, ¿encontró?, ¿respuesta correcta?, ajuste que hiciste.", "Una buena meta para un piloto es 8 de 10 correctas y 2 de 2 «no encontré» en las preguntas sin respuesta. Si no llegas, revisa vocabulario y tamaño de fragmento."],
      quiz: [
        { t: "om", p: "En el laboratorio, las secciones del documento se separan con…", o: ["Una línea en blanco", "Comas", "Nada", "Un emoji"], c: 0, e: "Y un título con #." },
        { t: "om", p: "Si la respuesta queda incompleta, puedes…", o: ["Subir el tamaño del fragmento o k", "Bajar k a cero", "Borrar el documento", "Cambiar el color"], c: 0, e: "Recupera más contexto." },
        { t: "vf", p: "En este laboratorio tu texto se envía a un servidor externo.", c: false, e: "Todo se calcula en tu navegador." },
        { t: "om", p: "Si el documento dice «fiado» y la pregunta dice «crédito», una búsqueda por palabras puede…", o: ["No encontrarlo", "Encontrarlo siempre", "Traducirlo", "Borrarlo"], c: 0, e: "Por eso existen sinónimos y embeddings." },
        { t: "om", p: "Una evaluación mínima de un piloto incluye…", o: ["10 preguntas, algunas sin respuesta en el documento", "1 pregunta fácil", "Ninguna pregunta", "Solo preguntas sin respuesta"], c: 0, e: "Para medir aciertos y honestidad." }
      ],
      res: ["Prepara tu documento con títulos y secciones.", "Cárgalo, pregunta y observa cada paso.", "Ajusta tamaño de fragmento, traslape y k.", "Evalúa con 10 preguntas, incluidas 2 sin respuesta.", "Es la misma arquitectura de los asistentes empresariales."]
    }
  ]
});
