// M15. Redes sociales y mensajería
registrarModulo({
  id: "m15", n: 15, nivel: 5, titulo: "Redes sociales y mensajería", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo funcionan por dentro las redes sociales y la mensajería, su modelo de negocio y sus efectos.",
  clave: "redes sociales grafo social algoritmo feed publicidad datos mensajeria cifrado extremo a extremo whatsapp moderacion desinformacion bienestar huella digital",
  actividades: ["**¿Por qué veo este anuncio?** En una red social que uses, toca los tres puntos de un anuncio y elige «¿Por qué veo este anuncio?». Anota qué datos usaron para mostrártelo.", "**Verifica 3 publicaciones virales** con la técnica de lectura lateral (lección [15.6](#/leccion/15-6)): sal de la publicación y busca qué dicen otras fuentes confiables.", "En la simulación [S19](#/simulacion/S19), cambia los pesos del algoritmo y observa cómo cambia tu feed."],
  sims: ["S19"], herr: [], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "En una app de mensajería con cifrado de extremo a extremo, ¿quién puede leer los mensajes?", o: ["Solo el remitente y el destinatario", "La empresa de la app", "Tu proveedor de internet", "Cualquiera en el wifi"], c: 0, e: "Las claves solo están en los aparatos de los participantes.", lec: "15-5" },
    { t: "vf", p: "El feed de una red social muestra las publicaciones en el orden exacto en que se publicaron.", c: false, e: "La mayoría ordena con un algoritmo de recomendación.", lec: "15-3" },
    { t: "om", p: "¿Cuál es la principal fuente de ingresos de muchas redes sociales gratuitas?", o: ["Publicidad dirigida", "Venta de celulares", "Cuotas a los usuarios", "Donaciones"], c: 0, e: "Por eso les interesa tu atención y tus datos.", lec: "15-4" },
    { t: "om", p: "¿Qué es la lectura lateral?", o: ["Salir de la publicación y buscar qué dicen otras fuentes sobre ella", "Leer de lado el celular", "Leer solo los comentarios", "Leer rápido"], c: 0, e: "Es como verifican los profesionales.", lec: "15-6" }
  ],
  lecciones: [
    {
      id: "15-1", e: true, t: "Una red social por dentro", d: "Perfiles, grafo social, servidores y bases de datos.", min: 35,
      preg: "Una red social sabe al instante quiénes son tus amigos, quiénes son amigos de tus amigos y qué les gusta. ¿Cómo guarda toda esa red de relaciones?",
      obj: ["Describir los componentes técnicos de una red social.", "Explicar qué es el grafo social.", "Dimensionar la escala de las grandes plataformas."],
      txt: `Desde fuera, una red social es una app con fotos, videos y comentarios. Por dentro, es uno de los sistemas informáticos **más grandes** del mundo.

## Las piezas
1. **Perfiles:** tus datos (nombre, foto, fecha de nacimiento, ciudad, intereses) en una **base de datos** (lección 10.5).
2. **Contenido:** publicaciones, fotos, videos, historias y comentarios. El texto va a bases de datos; las fotos y videos a **almacenamiento** de objetos y se entregan por **CDN** (lección 7.8).
3. **El grafo social:** la red de **relaciones** entre todo.
4. **Algoritmos** que deciden qué ver (lección 15.3).
5. **Sistemas de anuncios** (lección 15.4).
6. **Moderación** (lección 15.6).
7. **Notificaciones** en tiempo real.

## El grafo social
En matemáticas, un **grafo** es un conjunto de **nodos** unidos por **aristas** (como la red de la lección 1.2). En una red social:
- Los **nodos** son personas, páginas, publicaciones, lugares, grupos…
- Las **aristas** son relaciones: «es amigo de», «sigue a», «le gustó», «comentó», «aparece en esta foto», «estuvo en este lugar».

Con el grafo, la red puede responder preguntas como «¿qué amigos tienen en común Ana y Luis?» o «¿qué publicaciones les gustaron a personas parecidas a ti?». Por eso usan bases de datos especializadas en grafos y técnicas para repartirlos entre **miles de servidores**.

## La escala
Las mayores redes sociales tienen **miles de millones** de usuarios activos al mes {dato} (informes de las empresas, 2025). Eso implica:
- **Cientos de millones** de fotos y videos subidos al día.
- Centros de datos propios en varios continentes.
- Copias de los datos en varias regiones (lección 13.8).
- Equipos de miles de ingenieros.

## Lo que guarda de ti
Además de lo que publicas, una red social registra **cómo la usas**: qué miras, cuánto tiempo te detienes en cada video, a quién escribes, desde qué aparato y ubicación te conectas. Esa información alimenta el algoritmo y la publicidad. En muchos países puedes **descargar** una copia de todo lo que guardan de ti (búscalo en la configuración: «Descargar tu información»).`,
      ej: { tit: "Una pregunta al grafo", txt: `«Sugerir amigos a Ana»:
1. Busca los amigos de Ana (aristas «es amigo de»).
2. Busca los amigos de esos amigos.
3. Cuenta cuántos amigos en común tiene Ana con cada uno.
4. Suma otras señales (misma escuela, misma ciudad, contactos del celular si los compartió).
5. Muestra a los que tienen más puntos: «Personas que quizá conozcas».` },
      vida: "Busca en la configuración de una red social que uses la opción «Descargar tu información» y mira (sin compartir el archivo) cuántas categorías de datos guarda sobre ti.",
      err: ["Pensar que la red social solo guarda lo que publicas: también registra cómo la usas.", "Creer que las fotos están guardadas en un solo servidor: hay muchas copias y CDN.", "Pensar que «amigos sugeridos» es casualidad: es el análisis del grafo social."],
      ejer: [["¿Qué es el grafo social?", "La red de nodos (personas, publicaciones, páginas) y aristas (relaciones como amistad, «me gusta», comentarios) que guarda una red social."], ["Menciona tres componentes técnicos de una red social.", "Bases de datos de perfiles, almacenamiento y CDN de contenido, grafo social, algoritmos, publicidad, moderación y notificaciones."], ["¿Qué datos de uso puede registrar una red social?", "Qué miras, cuánto tiempo, a quién escribes, desde qué aparato y ubicación, entre otros."]],
      quiz: [
        { t: "om", p: "En el grafo social, ¿qué representan las aristas?", o: ["Las relaciones entre nodos", "Las fotos", "Los servidores", "Las contraseñas"], c: 0, e: "Amistad, «me gusta», comentarios, etiquetas…" },
        { t: "om", p: "¿Desde dónde se entregan normalmente las fotos y videos?", o: ["Desde una CDN", "Desde el celular del autor", "Desde el router", "Desde un satélite"], c: 0, e: "Copias cercanas al usuario." },
        { t: "vf", p: "Una red social registra solo lo que publicas.", c: false, e: "También cómo la usas: tiempo, interacciones, ubicación, aparato." },
        { t: "om", p: "¿Cómo se calculan las «personas que quizá conozcas»?", o: ["Analizando amigos en común y otras señales del grafo", "Al azar", "Por orden alfabético", "Por la edad"], c: 0, e: "Es un uso típico del grafo social." },
        { t: "om", p: "¿Qué puedes hacer para saber qué datos guarda una red social de ti?", o: ["Usar la opción para descargar tu información", "Nada", "Llamar a un amigo", "Reiniciar el celular"], c: 0, e: "Muchas plataformas la ofrecen." }
      ],
      res: ["Una red social combina perfiles, contenido, grafo, algoritmos, anuncios y moderación.", "El grafo social une nodos (personas, publicaciones) con relaciones.", "Las fotos y videos se guardan en almacenamiento y se entregan por CDN.", "Las grandes redes tienen miles de millones de usuarios y centros de datos propios.", "Registran también cómo usas la app; puedes descargar tus datos."]
    },
    {
      id: "15-2", e: true, t: "Qué pasa al publicar una foto", d: "Compresión, copias, CDN y notificaciones a tus seguidores.", min: 35,
      preg: "Tocas «Publicar» y en segundos tus amigos en otros países ven tu foto. ¿Qué le pasó a la foto en ese tiempo?",
      obj: ["Describir los pasos técnicos al publicar una foto.", "Explicar por qué las fotos se comprimen y se guardan en varios tamaños.", "Reconocer los metadatos y su relación con la privacidad."],
      txt: `Sigamos una foto desde tu celular hasta las pantallas de tus amigos.

## 1. En tu celular
- La app **reduce** la foto (por ejemplo, de 12 megapíxeles a unos 2) y la **comprime** (lección 3.4) para subir menos datos.
- Muchas apps **quitan los metadatos** sensibles antes de subirla. Los **metadatos EXIF** pueden incluir la fecha, el modelo del celular y ¡la **ubicación GPS** exacta donde se tomó!

## 2. La subida
- La foto viaja **cifrada** (HTTPS) hasta un servidor de la red social.
- Se guarda en el **almacenamiento** de objetos, con **varias copias** en distintos centros de datos.
- En la **base de datos** se crea un registro: quién la subió, cuándo, el texto, las etiquetas, la privacidad elegida.

## 3. Procesamiento automático
En segundos, programas en la nube:
- Crean **varias versiones**: miniatura, tamaño para celular, tamaño para computadora, formatos modernos más ligeros.
- La revisan con **inteligencia artificial**: ¿contiene contenido prohibido?, ¿hay caras?, ¿qué objetos aparecen («playa», «perro»)? Sirve para la moderación, la accesibilidad (descripciones automáticas) y la búsqueda.
- Muchos de estos pasos los hacen **funciones sin servidor** que se activan al llegar la foto (lección 13.6).

## 4. Distribución
- Las distintas versiones se copian a la **CDN**, cerca de tus seguidores.
- El sistema registra en el **grafo** quién puede verla.

## 5. Avisar a tus seguidores
- El **algoritmo** decide en qué posición del feed de cada seguidor aparecerá (lección 15.3).
- A algunos se les envía una **notificación** a través de los servicios de notificaciones del sistema operativo del celular.

## 6. Cuando alguien la ve
Su app pide la versión adecuada para su pantalla a la CDN más cercana. Si la foto se vuelve viral, la CDN la entrega millones de veces sin sobrecargar a los servidores de origen.

## Borrar no siempre es borrar
Al borrar una publicación, se quita de la vista, pero puede permanecer un tiempo en **copias de respaldo**, y otras personas pueden haber hecho **capturas de pantalla**. Piensa antes de publicar (lección 15.8).`,
      ej: { tit: "Una foto, muchas versiones", txt: `Tu foto original de 4 MB se convierte en:
| Versión | Tamaño aproximado |
|---|---|
| Miniatura (150 × 150) | 8 KB |
| Celular (1080 px de ancho) | 180 KB |
| Computadora (2048 px) | 450 KB |
| Formato moderno (más eficiente) | 120 KB |
Cada persona recibe solo la que necesita: así la app carga rápido y gasta menos datos.` },
      vida: "Revisa en la configuración de la cámara de tu celular si guarda la ubicación en las fotos. Si compartes fotos fuera de las redes (por ejemplo, por correo), esa ubicación puede ir incluida.",
      err: ["Pensar que la foto que ven tus amigos es exactamente la original: es una versión comprimida.", "Ignorar que las fotos pueden llevar la ubicación GPS en sus metadatos.", "Creer que borrar una publicación la elimina de todos lados al instante."],
      ejer: [["¿Qué son los metadatos EXIF?", "Información guardada dentro de la foto: fecha, modelo de cámara y a veces la ubicación GPS."], ["¿Por qué la red social guarda varias versiones de cada foto?", "Para entregar a cada pantalla el tamaño adecuado, más rápido y con menos datos."], ["¿Para qué usan inteligencia artificial al procesar una foto?", "Para moderar contenido, describirla automáticamente (accesibilidad) y permitir búsquedas."]],
      quiz: [
        { t: "om", p: "¿Qué información sensible pueden contener los metadatos de una foto?", o: ["La ubicación GPS donde se tomó", "Tu contraseña", "Tu saldo bancario", "Nada"], c: 0, e: "Por eso muchas apps los quitan." },
        { t: "om", p: "¿Desde dónde recibe tu amigo la foto cuando la ve?", o: ["Desde una CDN cercana", "Desde tu celular directamente", "Desde tu router", "Por correo"], c: 0, e: "La CDN reparte copias." },
        { t: "vf", p: "Al borrar una publicación, desaparece al instante de todos los respaldos y capturas.", c: false, e: "Puede quedar en respaldos un tiempo y en capturas de otras personas." },
        { t: "om", p: "¿Por qué se comprime la foto antes de subirla?", o: ["Para subir menos datos y cargar más rápido", "Para que se vea mejor", "Para cifrarla", "Por obligación legal"], c: 0, e: "La compresión reduce mucho el tamaño." },
        { t: "om", p: "¿Qué tipo de servicio de nube suele procesar automáticamente cada foto que llega?", o: ["Funciones sin servidor", "Un servidor casero", "Un router", "Un cable submarino"], c: 0, e: "Se activan con el evento de subida." }
      ],
      res: ["La foto se reduce, comprime y sube cifrada.", "Se guarda en varias copias y se registra en la base de datos.", "Se generan varias versiones y se analiza con IA.", "Se distribuye por CDN y el algoritmo decide su posición en cada feed.", "Ojo con los metadatos de ubicación y con que borrar no es instantáneo."]
    },
    {
      id: "15-3", e: true, t: "El algoritmo del feed", d: "Señales, predicción de interacción y burbujas.", min: 40,
      preg: "Tu feed y el de tu mejor amigo son totalmente distintos, aunque sigan a casi las mismas personas. ¿Quién decide lo que ve cada uno?",
      obj: ["Explicar cómo un algoritmo de recomendación ordena el feed.", "Identificar las señales que usa.", "Analizar efectos como las burbujas de filtro y cómo influir en tu propio feed."],
      txt: `Cada vez que abres una red social hay **miles** de publicaciones posibles para mostrarte: de amigos, de cuentas que sigues y de cuentas que no sigues. Solo verás unas decenas. Un **algoritmo de recomendación** decide **cuáles y en qué orden**.

## Cómo funciona (simplificado)
1. **Reunir candidatos:** publicaciones recientes de tus contactos, de temas que te interesan y contenido popular parecido a lo que te gusta.
2. **Predecir:** para cada candidato, un modelo de **aprendizaje automático** (lección 25.3) estima la **probabilidad** de que hagas algo: verlo completo, darle «me gusta», comentarlo, compartirlo, seguir a quien lo publicó… o pasarlo de largo.
3. **Puntuar:** combina esas predicciones en un puntaje, con **pesos** que decide la empresa (por ejemplo, un comentario puede valer más que un «me gusta»).
4. **Ordenar y filtrar:** de mayor a menor puntaje, quitando contenido que viola reglas, mezclando tipos (videos, fotos, anuncios).

## Las señales
- **Tus interacciones** pasadas: qué te gustó, qué comentaste, con quién hablas.
- **El tiempo** que te detienes en cada publicación (aunque no hagas nada). Es una de las señales más fuertes.
- **La relación** con quien publica.
- **La novedad** y popularidad de la publicación.
- **Tus datos:** edad, ubicación, idioma, aparato.

## Efectos
- **Optimizar la atención:** como el negocio depende de que pases tiempo en la app (lección 15.4), el algoritmo tiende a mostrar lo que **más te engancha**, que no siempre es lo que más te conviene.
- **Burbuja de filtro:** si solo ves lo que confirma tus gustos y opiniones, te puedes quedar sin ver otros puntos de vista. Los investigadores debaten cuánto influye, pero el riesgo existe.
- **Contenido extremo:** lo que provoca emociones fuertes (enojo, miedo, sorpresa) suele generar más interacción y puede verse favorecido.

## Cómo influir en tu feed
- Usa «No me interesa» u «Ocultar».
- **Deja de seguir** o silencia cuentas que te hacen sentir mal.
- Busca y sigue activamente temas y fuentes **diversas** y confiables.
- Algunas redes permiten un feed **cronológico** («Siguiendo» o «Más recientes»).
- Recuerda: **cada segundo que te detienes** le dice algo al algoritmo.`,
      ej: { tit: "Calcular el puntaje de dos publicaciones", txt: `Pesos (ejemplo): ver completo ×1, «me gusta» ×2, comentar ×5, compartir ×8.
- **Video de un amigo:** probabilidad de verlo completo 0,6; de «me gusta» 0,4; de comentar 0,1; de compartir 0,02 → 0,6 + 0,8 + 0,5 + 0,16 = **2,06**.
- **Video viral de un desconocido:** 0,8; 0,3; 0,05; 0,1 → 0,8 + 0,6 + 0,25 + 0,8 = **2,45**.
El video viral sale primero, aunque sea de alguien que no conoces. Juega con los pesos en la simulación.` },
      sim: "S19",
      vida: "Durante una semana, usa «No me interesa» y deja de seguir cuentas que no te aporten. Observa cómo cambia tu feed.",
      err: ["Creer que el feed es neutral u ordenado por fecha.", "Pensar que si no das «me gusta» el algoritmo no aprende: el tiempo que miras cuenta mucho.", "Creer que lo que ves en tu feed es lo que ve todo el mundo."],
      ejer: [["Menciona cuatro señales que usa el algoritmo.", "Tus interacciones pasadas, el tiempo que te detienes, tu relación con quien publica, la novedad y popularidad, y tus datos personales."], ["¿Qué es una burbuja de filtro?", "Cuando el algoritmo solo te muestra lo que confirma tus gustos u opiniones y dejas de ver otros puntos de vista."], ["Da dos formas de influir en tu feed.", "Usar «No me interesa», dejar de seguir o silenciar cuentas, seguir fuentes diversas, usar el feed cronológico."]],
      quiz: [
        { t: "om", p: "¿Qué decide el orden de tu feed en la mayoría de las redes?", o: ["Un algoritmo de recomendación", "El orden alfabético", "La hora exacta de publicación siempre", "El azar"], c: 0, e: "Predice con qué interactuarás." },
        { t: "vf", p: "El tiempo que te detienes viendo una publicación influye en lo que te recomiendan, aunque no des «me gusta».", c: true, e: "Es una de las señales más fuertes." },
        { t: "om", p: "¿Qué es una burbuja de filtro?", o: ["Ver solo lo que confirma tus gustos y opiniones", "Un filtro de fotos", "Un tipo de spam", "Una red social"], c: 0, e: "Reduce la diversidad de lo que ves." },
        { t: "om", p: "¿Por qué el contenido que provoca enojo puede verse favorecido?", o: ["Porque genera mucha interacción", "Porque es más verdadero", "Porque es más corto", "Por casualidad"], c: 0, e: "El algoritmo optimiza la interacción." },
        { t: "om", p: "¿Qué puedes hacer para diversificar tu feed?", o: ["Seguir fuentes variadas y usar «No me interesa»", "Dar «me gusta» a todo", "No hacer nada", "Cambiar de celular"], c: 0, e: "Tus acciones entrenan al algoritmo." }
      ],
      res: ["Un algoritmo elige y ordena lo que ves entre miles de candidatos.", "Predice tus interacciones y las combina con pesos.", "Señales: interacciones, tiempo de visualización, relaciones, novedad, tus datos.", "Optimiza la atención: puede crear burbujas y favorecer lo extremo.", "Puedes influir con «No me interesa», dejar de seguir y fuentes diversas."]
    },
    {
      id: "15-4", t: "El modelo de negocio", d: "Publicidad segmentada, datos y la frase «si es gratis…».", min: 35,
      preg: "Usar las redes sociales no te cuesta dinero, pero sus empresas ganan miles de millones. ¿De dónde sale ese dinero?",
      obj: ["Explicar el modelo de negocio basado en publicidad dirigida.", "Describir cómo se segmentan y venden los anuncios.", "Analizar críticamente la relación entre datos, atención y negocio."],
      txt: `La mayoría de las redes sociales son **gratuitas** para quien las usa. Su principal ingreso es la **publicidad**: en algunas de las empresas más grandes, la publicidad representa la **gran mayoría** de sus ingresos {dato} (informes anuales de las empresas, 2024).

## Cómo funciona la publicidad dirigida
1. Un anunciante (una tienda, una marca, un político en campaña) define **a quién** quiere llegar: edad, ubicación, intereses, comportamientos («personas de 18 a 25 años en Bogotá interesadas en videojuegos»).
2. La red social usa los **datos** que tiene de sus usuarios (perfil, interacciones, tiempo de visualización, a veces actividad en otros sitios y apps) para encontrar a esas personas.
3. Cada vez que hay un espacio para un anuncio en tu feed, ocurre una **subasta automática** en milisegundos: varios anunciantes compiten y gana quien ofrece más (combinado con la probabilidad de que interactúes).
4. El anunciante paga por **impresiones** (veces que se muestra) o por **clics**.

## Atención y datos: el producto
De ahí la frase popular: **«Si no pagas por el producto, el producto eres tú»**. Más precisamente: el negocio vende la **oportunidad de captar tu atención**, afinada con tus **datos**. Por eso a la plataforma le conviene que:
- Pases **más tiempo** en la app.
- Compartas **más información**.
- Interactúes más (para conocerte mejor).

## Seguimiento fuera de la red
Las redes y las empresas de publicidad colocan **píxeles de seguimiento** y **cookies** en muchos sitios web (lección 17.5). Así pueden saber qué productos miraste en una tienda y mostrarte ese producto después en otra app. Leyes como el **Reglamento General de Protección de Datos** de la Unión Europea y diversas leyes de datos personales en Latinoamérica limitan estas prácticas y exigen consentimiento.

## Otros modelos
- **Suscripción:** pagas y no ves anuncios (o ves menos).
- **Compras dentro de la app** y comisiones por ventas.
- **Creadores de contenido** que ganan una parte de la publicidad o reciben pagos de sus seguidores.

## Qué puedes hacer
- Revisa la configuración de **anuncios** y de **actividad fuera de la plataforma**; limita lo que se usa.
- Usa «¿Por qué veo este anuncio?».
- Rechaza cookies de seguimiento en los sitios que lo permitan.
- Piensa qué datos compartes en tu perfil.`,
      ej: { tit: "Una subasta en milisegundos", txt: `Abres la app. Hay un espacio de anuncio:
- Tienda de tenis: ofrece hasta 0,05 $ por mostrarte su anuncio (probabilidad de clic estimada: 2 %).
- App de idiomas: 0,03 $ (probabilidad 4 %).
- Restaurante local: 0,02 $ (probabilidad 1 %).
La plataforma combina oferta y probabilidad (0,05 × 0,02 = 0,001; 0,03 × 0,04 = 0,0012; 0,02 × 0,01 = 0,0002) y muestra el de la **app de idiomas**. Todo pasa antes de que el feed termine de cargar.` },
      sim: "S19",
      vida: "Entra a la configuración de anuncios de una red social que uses y revisa qué intereses te asignó. Elimina los que no quieras que se usen.",
      err: ["Pensar que una red social gratuita no gana nada contigo.", "Creer que los anuncios solo usan lo que publicas: también usan tu comportamiento, incluso fuera de la app.", "Pensar que no se puede hacer nada: hay configuraciones y leyes que te dan control."],
      ejer: [["¿De dónde obtienen sus ingresos la mayoría de las redes sociales gratuitas?", "De la publicidad dirigida."], ["¿Qué es un píxel de seguimiento?", "Un pequeño código en un sitio web que informa a una plataforma publicitaria lo que haces en ese sitio."], ["Explica la frase «si no pagas por el producto, el producto eres tú».", "Que el negocio está en vender la oportunidad de captar tu atención, usando tus datos, a los anunciantes."]],
      quiz: [
        { t: "om", p: "¿Qué venden principalmente las redes sociales gratuitas a los anunciantes?", o: ["La oportunidad de captar la atención de personas segmentadas", "Celulares", "Cables", "Antivirus"], c: 0, e: "Usando datos de los usuarios." },
        { t: "om", p: "¿Cómo se decide qué anuncio ves?", o: ["En una subasta automática en milisegundos", "Al azar", "Por orden de llegada", "Lo elige un empleado"], c: 0, e: "Combinando oferta y probabilidad de interacción." },
        { t: "vf", p: "Las plataformas pueden conocer lo que haces en otros sitios web mediante píxeles y cookies.", c: true, e: "Por eso existen leyes que piden consentimiento." },
        { t: "om", p: "¿Por qué a una red social le conviene que pases más tiempo en la app?", o: ["Porque puede mostrarte más anuncios y conocerte mejor", "Porque gasta menos luz", "Porque así funciona el wifi", "No le conviene"], c: 0, e: "La atención es su negocio." },
        { t: "om", p: "¿Qué herramienta te ayuda a entender un anuncio que ves?", o: ["«¿Por qué veo este anuncio?»", "El modo avión", "El brillo de la pantalla", "La calculadora"], c: 0, e: "Muestra los criterios usados." }
      ],
      res: ["Las redes gratuitas viven principalmente de la publicidad dirigida.", "Los anunciantes segmentan; una subasta decide cada anuncio.", "La atención y los datos son el centro del negocio.", "Píxeles y cookies siguen tu actividad fuera de la red; hay leyes que lo limitan.", "Revisa tu configuración de anuncios y de actividad externa."]
    },
    {
      id: "15-5", t: "Mensajería y cifrado de extremo a extremo", d: "Cómo viaja un mensaje; las palomitas de enviado, entregado y leído.", min: 35,
      preg: "Envías un mensaje por una app de mensajería. ¿La empresa de la app puede leerlo? ¿Y alguien conectado al mismo wifi?",
      obj: ["Describir cómo viaja un mensaje en una app de mensajería.", "Explicar qué es el cifrado de extremo a extremo y qué protege.", "Interpretar los indicadores de envío, entrega y lectura."],
      txt: `Las apps de mensajería (WhatsApp, Telegram, Signal, Messenger, iMessage y otras) parecen sencillas, pero por dentro combinan servidores, notificaciones y criptografía.

## Cómo viaja un mensaje
1. Escribes y envías: tu app **cifra** el mensaje y lo manda a un **servidor** de la empresa.
2. Si tu contacto está **conectado**, el servidor se lo entrega al instante. Si no, lo **guarda** temporalmente y le envía una **notificación** (a través de los servicios de Apple o Google).
3. Cuando el aparato del destinatario se conecta, descarga y **descifra** el mensaje.
4. Las apps envían **confirmaciones** de vuelta: entregado, leído.

En WhatsApp, por ejemplo: ✓ gris = llegó al servidor; ✓✓ grises = llegó al teléfono del destinatario; ✓✓ azules = lo leyó (si tiene activadas las confirmaciones de lectura).

## Cifrado de extremo a extremo
Con **cifrado de extremo a extremo** (E2EE), el mensaje se cifra en **tu aparato** y solo se descifra en el **aparato del destinatario**. Las claves para descifrar **solo existen en los aparatos** de los participantes:
- El **servidor** de la empresa solo ve datos cifrados: **no puede leer** el contenido.
- Tu proveedor de internet o el dueño del wifi **tampoco**.

Muchas apps usan el **protocolo Signal** (creado en 2013 por la organización detrás de la app Signal); WhatsApp lo adoptó para todos sus chats en **2016**. En **Telegram**, en cambio, los chats normales están cifrados entre tu app y sus servidores, pero **no** de extremo a extremo; solo los «chats secretos» lo son.

## Lo que el E2EE NO protege
- **Metadatos:** la empresa puede saber **con quién** hablas, **cuándo** y **desde dónde**, aunque no qué dices.
- **Tu aparato:** si alguien desbloquea tu celular o tiene malware espía, puede leer todo (lección 20.5).
- **Las capturas** y reenvíos que haga la otra persona.
- **Los respaldos** en la nube, si no están cifrados también (algunas apps ofrecen respaldos cifrados de extremo a extremo: actívalos).

## Verificar con quién hablas
Las apps con E2EE permiten comparar un **código de seguridad** (números o un código QR) con tu contacto en persona. Si cambia de repente, puede ser que tu contacto cambió de teléfono… o que alguien intenta interceptar.

?> Ninguna app seria te pedirá el **código de verificación** de 6 dígitos que te llega por SMS. Quien lo pide quiere **robar tu cuenta** (lección 21.3).`,
      ej: { tit: "Lo que ve cada quien", txt: `Ana envía «Nos vemos a las 6» a Luis por una app con E2EE:
| Quién | Qué ve |
|---|---|
| Ana y Luis | el mensaje |
| El servidor de la app | datos cifrados; que Ana escribió a Luis a las 17:02 |
| El dueño del wifi del café | que Ana usa esa app (no el contenido) |
| Alguien que roba el celular desbloqueado de Ana | **todo** |` },
      vida: "Activa en tu app de mensajería los respaldos cifrados (si existen) y la verificación en dos pasos de la cuenta (un PIN que se pide al registrar tu número en otro teléfono).",
      err: ["Pensar que el cifrado de extremo a extremo oculta con quién hablas: los metadatos siguen visibles.", "Creer que todos los chats de todas las apps son de extremo a extremo.", "Dar a alguien el código de verificación que te llegó por SMS."],
      ejer: [["¿Qué significa cifrado de extremo a extremo?", "Que el mensaje se cifra en el aparato de quien envía y solo se descifra en el de quien recibe; el servidor no puede leerlo."], ["¿Qué no protege el E2EE?", "Los metadatos, el aparato desbloqueado o con malware, las capturas del destinatario y los respaldos sin cifrar."], ["¿Qué significan dos palomitas grises en WhatsApp?", "Que el mensaje llegó al teléfono del destinatario."]],
      quiz: [
        { t: "om", p: "Con cifrado de extremo a extremo, ¿puede la empresa de la app leer tus mensajes?", o: ["No, solo ve datos cifrados", "Sí, siempre", "Solo los domingos", "Solo si son largos"], c: 0, e: "Las claves solo están en los aparatos." },
        { t: "om", p: "¿Qué sigue visible aunque haya cifrado de extremo a extremo?", o: ["Los metadatos: con quién y cuándo hablas", "El texto del mensaje", "Las fotos", "Los audios"], c: 0, e: "El contenido no, los metadatos sí." },
        { t: "vf", p: "En Telegram, todos los chats son de extremo a extremo por defecto.", c: false, e: "Solo los «chats secretos»." },
        { t: "om", p: "Alguien te pide por mensaje «el código de 6 dígitos que te acaba de llegar por SMS». ¿Qué haces?", o: ["No lo comparto nunca", "Se lo doy si dice ser de soporte", "Se lo doy si es un conocido", "Lo publico"], c: 0, e: "Con ese código pueden robar tu cuenta.", crit: true },
        { t: "om", p: "¿Qué protocolo de cifrado adoptó WhatsApp en 2016?", o: ["El protocolo Signal", "HTTP", "SMTP", "DHCP"], c: 0, e: "Creado por la organización de la app Signal." }
      ],
      res: ["Los mensajes pasan por servidores que los entregan o guardan temporalmente.", "Con E2EE, solo los participantes pueden leer el contenido.", "El protocolo Signal es muy usado (WhatsApp desde 2016).", "El E2EE no oculta metadatos ni protege un aparato comprometido.", "Nunca compartas el código de verificación por SMS."]
    },
    {
      id: "15-6", t: "Moderación y desinformación", d: "Cómo se revisa el contenido y cómo verificar antes de compartir.", min: 35,
      preg: "Te llega un video impactante que «nadie quiere que veas». Muchos lo comparten. ¿Cómo sabes si es verdad?",
      obj: ["Describir cómo moderan contenido las plataformas.", "Distinguir información errónea, desinformación y contenido manipulado.", "Aplicar la lectura lateral para verificar antes de compartir."],
      txt: `## La moderación
Cada plataforma tiene **reglas** (normas comunitarias) sobre lo que no se permite: violencia, acoso, estafas, contenido sexual de menores, discursos de odio, suplantación… Para aplicarlas combinan:
1. **Detección automática** con inteligencia artificial: revisa millones de publicaciones por minuto.
2. **Reportes** de usuarios.
3. **Moderadores humanos**, a menudo miles de personas en varios países, que revisan los casos difíciles (un trabajo emocionalmente muy duro).
4. **Verificadores de datos** independientes en algunas plataformas y países.

Las decisiones son difíciles: hay que equilibrar la **libertad de expresión** con la **protección** contra daños, en muchos idiomas y culturas. Se cometen errores en ambos sentidos.

## Tipos de información falsa
- **Información errónea:** falsa, pero compartida **sin intención** de engañar (alguien la creyó).
- **Desinformación:** falsa y creada **a propósito** para engañar (por dinero, política o daño).
- **Contenido sacado de contexto:** una foto real de otro año o lugar presentada como si fuera de hoy.
- **Contenido manipulado:** imágenes editadas o **deepfakes** (lección 21.6).

## Por qué se difunde tanto
- Lo falso suele ser **más sorprendente** y emocional, y eso se comparte más.
- Los algoritmos favorecen lo que genera interacción (lección 15.3).
- Compartimos rápido, sin verificar, sobre todo si confirma lo que ya pensamos.

## Cómo verificar: lectura lateral
Los verificadores profesionales no se quedan leyendo la publicación: **salen de ella** y buscan qué dicen otras fuentes. A eso se le llama **lectura lateral**.
1. **Detente** antes de compartir, sobre todo si sientes una emoción fuerte.
2. **¿Quién lo dice?** Busca a la fuente o cuenta en otro lado: ¿es confiable? ¿existe?
3. **Busca la noticia** en medios reconocidos o en **sitios de verificación** de tu país.
4. **Busca la imagen** con una búsqueda inversa de imágenes: ¿aparece antes, en otro contexto?
5. **Revisa la fecha** y el lugar.
6. Si no puedes confirmarlo, **no lo compartas**.

## Tu papel
Cada persona es un nodo de la red: lo que compartes llega a otros. Corregir con respeto a un familiar que compartió algo falso (con una fuente confiable) también ayuda.`,
      ej: { tit: "Una foto «de hoy»", txt: `Circula una foto de una inundación con el texto «¡Así está HOY la avenida principal!». Lectura lateral:
1. Búsqueda inversa de la imagen: aparece en una nota de **2017** sobre otra ciudad.
2. Sitio de verificación local: ya la desmintió.
3. Conclusión: **contenido sacado de contexto**. No se comparte; se responde con el enlace a la verificación.` },
      vida: "La próxima vez que te llegue algo muy impactante por un grupo de mensajería, aplica los pasos de la lectura lateral antes de reenviarlo.",
      err: ["Compartir algo porque «lo envió alguien de confianza».", "Creer que si algo tiene muchos «me gusta» es verdad.", "Pensar que la moderación automática atrapa todo: muchas cosas pasan y otras se eliminan por error."],
      ejer: [["¿Qué diferencia hay entre información errónea y desinformación?", "La errónea se comparte sin intención de engañar; la desinformación se crea a propósito para engañar."], ["Describe la lectura lateral.", "Salir de la publicación y buscar qué dicen otras fuentes confiables sobre ella, quién la publica y si la imagen aparece antes en otro contexto."], ["¿Qué combina la moderación de contenido de una plataforma?", "Detección automática, reportes de usuarios, moderadores humanos y, a veces, verificadores independientes."]],
      quiz: [
        { t: "om", p: "¿Qué es la desinformación?", o: ["Información falsa creada a propósito para engañar", "Cualquier error de ortografía", "Una noticia vieja", "Un anuncio"], c: 0, e: "Hay intención de engañar." },
        { t: "om", p: "¿Qué es la lectura lateral?", o: ["Salir de la publicación y buscar qué dicen otras fuentes", "Leer solo el título", "Leer los comentarios", "Leer con el celular de lado"], c: 0, e: "Es la técnica de los verificadores." },
        { t: "vf", p: "Si una publicación tiene muchos «me gusta», seguramente es verdadera.", c: false, e: "La popularidad no prueba la veracidad." },
        { t: "om", p: "¿Cómo descubres si una foto es vieja o de otro lugar?", o: ["Con una búsqueda inversa de imágenes", "Agrandándola", "Preguntándole a quien la compartió", "No se puede"], c: 0, e: "Muestra dónde apareció antes." },
        { t: "om", p: "¿Qué haces si no puedes confirmar una noticia impactante?", o: ["No compartirla", "Compartirla con «no sé si es cierto»", "Compartirla rápido antes que nadie", "Inventar una fuente"], c: 0, e: "Ante la duda, no compartas." }
      ],
      res: ["Las plataformas moderan con IA, reportes, personas y verificadores.", "Hay información errónea, desinformación, contenido fuera de contexto y manipulado.", "Lo falso se difunde por emoción, algoritmos y prisa.", "Verifica con lectura lateral y búsqueda inversa de imágenes.", "Si no puedes confirmarlo, no lo compartas."]
    },
    {
      id: "15-7", t: "Bienestar digital", d: "Diseño persuasivo, notificaciones y tiempo de pantalla.", min: 30,
      preg: "Abres la app «solo cinco minutos» y pasa una hora. ¿Es solo falta de voluntad o hay algo más?",
      obj: ["Reconocer técnicas de diseño persuasivo en las apps.", "Usar las herramientas de bienestar digital del celular.", "Construir hábitos digitales más sanos."],
      txt: `Muchas apps están diseñadas por equipos expertos para que las uses **lo más posible**: su negocio depende de tu atención (lección 15.4). No es solo cuestión de voluntad.

## Técnicas de diseño persuasivo
| Técnica | Cómo funciona |
|---|---|
| **Desplazamiento infinito** | el feed nunca termina: no hay un punto natural para parar |
| **Reproducción automática** | el siguiente video empieza solo |
| **Recompensas variables** | como en una máquina tragamonedas: a veces el contenido es genial, a veces no, y eso engancha |
| **Notificaciones** | puntos rojos y sonidos que reclaman tu atención |
| **Rachas y metas** | «¡no pierdas tu racha de 30 días!» |
| **Validación social** | contadores de «me gusta» y seguidores |
| **Miedo a perderse algo** | historias que desaparecen en 24 horas |

## Efectos posibles
El uso excesivo se ha relacionado con problemas de **sueño**, **atención**, comparación social y, en algunas personas, ansiedad. La investigación es compleja y los efectos varían mucho entre personas: no todo uso es dañino, y las redes también conectan, informan y entretienen. Lo importante es que **tú** decidas cómo usarlas.

## Herramientas que ya tienes
- **Tiempo de pantalla** (iPhone) y **Bienestar digital** (Android): muestran cuánto usas cada app y permiten **límites diarios**.
- **Modos de concentración** o «No molestar»: silencian notificaciones en horarios elegidos.
- **Modo de descanso nocturno**: pantalla en escala de grises y sin notificaciones a la hora de dormir.
- Recordatorios de descanso dentro de algunas apps.

## Hábitos que ayudan
1. **Desactiva las notificaciones** que no sean de personas (las de «te podría interesar»).
2. **Saca de la pantalla principal** las apps que más te atrapan.
3. **Cargador fuera del cuarto:** el celular no duerme contigo.
4. **Momentos sin pantalla:** comidas, la primera hora de la mañana, la última de la noche.
5. Antes de abrir una app, pregúntate: **¿para qué la abro?**
6. Prefiere usos **activos** (crear, aprender, conversar) a los pasivos (desplazarse sin fin).

?> Si sientes que el uso de redes te genera mucha ansiedad o tristeza, habla con alguien de confianza o con un profesional de la salud.`,
      ej: { tit: "Un experimento de una semana", txt: `Luis revisó su tiempo de pantalla: 5 h 40 min al día, 3 h en una app de videos cortos y 180 desbloqueos.
- Desactivó las notificaciones de esa app y la movió a una carpeta en la segunda pantalla.
- Puso un límite de 1 h diaria.
- Dejó el celular cargando en la sala por las noches.
Una semana después: 3 h 10 min al día, 90 desbloqueos y, según él, duerme mejor.` },
      vida: "Revisa hoy tu tiempo de pantalla de la última semana: ¿qué app usas más y cuántas veces desbloqueas el celular al día?",
      err: ["Pensar que pasar mucho tiempo en las apps es solo falta de voluntad.", "Creer que todo uso de redes es dañino.", "Dormir con el celular junto a la almohada y las notificaciones activadas."],
      ejer: [["Menciona tres técnicas de diseño persuasivo.", "Desplazamiento infinito, reproducción automática, recompensas variables, notificaciones, rachas, contadores de «me gusta»."], ["¿Qué herramientas del celular ayudan al bienestar digital?", "Tiempo de pantalla o Bienestar digital, límites de apps, modos de concentración y descanso nocturno."], ["Propón dos hábitos para usar menos el celular sin proponértelo.", "Desactivar notificaciones no esenciales, mover las apps más adictivas fuera de la pantalla principal, cargar el celular fuera del cuarto."]],
      quiz: [
        { t: "om", p: "¿Qué técnica hace que nunca llegues al final del feed?", o: ["Desplazamiento infinito", "Modo avión", "Cifrado", "DNS"], c: 0, e: "No hay un punto natural para parar." },
        { t: "om", p: "¿Por qué las recompensas variables enganchan?", o: ["Funcionan como una máquina tragamonedas: nunca sabes cuándo saldrá algo bueno", "Porque son aburridas", "Porque son iguales siempre", "No enganchan"], c: 0, e: "La incertidumbre motiva a seguir." },
        { t: "vf", p: "Los celulares tienen herramientas para ver tu tiempo de pantalla y poner límites.", c: true, e: "Tiempo de pantalla (iPhone) y Bienestar digital (Android)." },
        { t: "om", p: "¿Qué hábito ayuda a dormir mejor?", o: ["Cargar el celular fuera del cuarto", "Revisar notificaciones en la cama", "Ver videos hasta dormirse", "Subir el brillo"], c: 0, e: "Reduce la tentación y las interrupciones." },
        { t: "om", p: "¿Qué tipo de uso digital suele ser más positivo?", o: ["Activo: crear, aprender, conversar", "Desplazarse sin fin", "Ver lo que salga", "Ninguno"], c: 0, e: "Elegir con intención." }
      ],
      res: ["Muchas apps usan diseño persuasivo para captar tu atención.", "Desplazamiento infinito, autoplay, recompensas variables, notificaciones, rachas.", "Sus efectos varían; lo importante es decidir tú cómo usarlas.", "Usa tiempo de pantalla, límites y modos de concentración.", "Hábitos: menos notificaciones, celular fuera del cuarto, usos activos."]
    },
    {
      id: "15-8", t: "Tu huella digital", d: "Lo que queda de ti en internet; búscate a ti mismo.", min: 30,
      preg: "Si alguien escribe tu nombre en un buscador, ¿qué encontraría? ¿Te gustaría que lo viera quien te va a dar una beca o un trabajo?",
      obj: ["Definir huella digital activa y pasiva.", "Revisar tu propia huella en buscadores y redes.", "Gestionar lo que publicas pensando en el futuro."],
      txt: `Tu **huella digital** es el **rastro de datos** que dejas al usar internet. Tiene dos partes:
- **Activa:** lo que publicas **tú** a propósito: fotos, comentarios, videos, reseñas, perfiles.
- **Pasiva:** lo que se registra **sin que lo notes**: sitios que visitas, ubicaciones, búsquedas, compras, datos que recopilan apps y anunciantes (lecciones 15.4 y 17.5).

## Por qué importa
- **Es duradera:** lo que se publica puede copiarse, guardarse en capturas o archivos web y reaparecer años después.
- **Es pública** (a veces más de lo que crees): un perfil «privado» no impide que alguien con acceso haga capturas.
- **Se usa para decidir:** escuelas, becas y empleadores a veces revisan perfiles públicos.
- **Puede usarse en tu contra:** para estafas personalizadas, robo de identidad o acoso (lección 21.1).

## Búscate a ti mismo
1. Escribe tu **nombre completo** entre comillas en un buscador; también tu nombre de usuario más usado.
2. Revisa la pestaña de **imágenes**.
3. Revisa tus perfiles **como los ve un desconocido** (muchas redes tienen la opción «ver como público»).
4. Anota qué te gustaría cambiar.

## Cómo gestionarla
- **Piensa antes de publicar:** ¿me molestaría que esto lo viera mi familia, mi maestra o un futuro jefe dentro de 5 años?
- **Configura la privacidad** de tus redes (lección 23.5).
- **No compartas** datos que permitan ubicarte o suplantarte: dirección, escuela y horario, número de identificación, fotos de documentos, ubicación en tiempo real.
- **Borra** publicaciones viejas que ya no te representan y **cierra** cuentas que no uses.
- **Pide que retiren** contenido: puedes pedir a una plataforma que quite algo que viola tus derechos, y en varios países existe el derecho a solicitar que ciertos resultados no aparezcan en los buscadores (llamado a veces «derecho al olvido»).
- **Construye una huella positiva:** proyectos, logros, aportes, un perfil profesional cuidado.

## Las demás personas también cuentan
Antes de publicar fotos de otras personas (sobre todo de niños o de alguien en una situación vergonzosa), **pide permiso**. Su huella también importa.`,
      ej: { tit: "Una búsqueda reveladora", txt: `Mariana buscó su nombre y encontró:
- Su perfil de una red social con fotos públicas de su casa y el nombre de su calle visible.
- Un comentario agresivo que escribió a los 13 años en un foro de videojuegos.
- Una nota escolar sobre su premio de ciencias (¡bien!).
**Acciones:** puso su perfil en privado, quitó las fotos que mostraban su dirección, borró su cuenta del foro y pidió al foro eliminar el comentario. Ahora lo primero que aparece es su premio.` },
      vida: "Búscate hoy en un buscador con tu nombre entre comillas y revisa tus perfiles como «público». Haz al menos un cambio.",
      err: ["Pensar que lo que se publica se puede borrar por completo siempre.", "Creer que un perfil privado es completamente privado.", "Publicar fotos de otras personas sin su permiso."],
      ejer: [["¿Qué diferencia hay entre huella activa y pasiva?", "La activa es lo que publicas a propósito; la pasiva, lo que se registra sin que lo notes (navegación, ubicación, compras)."], ["Menciona tres datos que no conviene publicar.", "Dirección, escuela con horario, número de identificación, fotos de documentos, ubicación en tiempo real."], ["¿Qué pregunta te puedes hacer antes de publicar?", "¿Me molestaría que esto lo viera mi familia, mi escuela o un futuro jefe dentro de 5 años?"]],
      quiz: [
        { t: "om", p: "¿Qué es la huella digital pasiva?", o: ["Los datos que se registran sin que lo notes", "Lo que publicas a propósito", "Tu huella dactilar", "Un virus"], c: 0, e: "Navegación, ubicación, compras, datos de apps." },
        { t: "vf", p: "Lo que publicas en internet puede reaparecer años después aunque lo borres.", c: true, e: "Por capturas, copias y archivos web." },
        { t: "om", p: "¿Qué dato NO conviene publicar?", o: ["Tu dirección y el horario de tu escuela", "Un logro escolar", "Tu opinión sobre un libro", "Un dibujo que hiciste"], c: 0, e: "Permite ubicarte." },
        { t: "om", p: "¿Cómo puedes revisar tu huella?", o: ["Buscando tu nombre entre comillas y viendo tus perfiles como público", "Reiniciando el celular", "Cambiando de navegador", "No se puede"], c: 0, e: "Así ves lo que ven otros." },
        { t: "om", p: "Antes de publicar la foto de un amigo en una situación vergonzosa…", o: ["Le pido permiso", "La publico rápido", "La publico sin su nombre", "La reenvío a todos"], c: 0, e: "Su huella también importa." }
      ],
      res: ["La huella digital es el rastro de datos que dejas: activa y pasiva.", "Es duradera, a veces más pública de lo que crees, y la revisan otros.", "Búscate y revisa tus perfiles como público.", "Piensa antes de publicar, configura la privacidad y borra lo que no te representa.", "Pide permiso antes de publicar a otras personas."]
    }
  ]
});
