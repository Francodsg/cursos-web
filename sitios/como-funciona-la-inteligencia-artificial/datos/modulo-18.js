// M18. La IA en tu día a día
registrarModulo({
  id: "m18", n: 18, nivel: 6, titulo: "La IA en tu día a día", quizMin: 25, quizN: 15,
  objetivo: "Usar la IA con seguridad para tareas personales: organizar, escribir, aprender, cuidar tu dinero y tu salud con precaución, y protegerte de estafas.",
  clave: "dia a dia organizar escribir aprender salud dinero fotos voz traduccion estafas ninos adultos mayores kit personal",
  labs: [], calcs: ["C9"],
  actividades: ["Completa los 7 retos de la semana (uno por lección 18.1 a 18.7).", "Calcula con [C9](#/calc/C9) cuánto tiempo te ahorró la IA en la semana.", "Arma tu kit personal de IA (lección 18.8)."],
  extra: [
    { t: "om", p: "¿Cuál es el uso MÁS seguro de la IA para tu dinero?", o: ["Pedirle que te explique cómo hacer un presupuesto", "Darle tu contraseña del banco para que pague", "Invertir donde te diga un anuncio de IA", "Pasarle tu número de tarjeta"], c: 0, e: "Entender y organizar, no entregar accesos.", lec: "18-4" },
    { t: "ord", p: "Ordena lo que harías ante un audio de un familiar pidiendo dinero urgente.", o: ["Hacer una pausa y no depositar", "Colgar o no responder al número desconocido", "Llamar al familiar a su número de siempre", "Pedir la palabra clave familiar"], e: "Verificar por otro canal antes de cualquier pago.", lec: "18-6" }
  ],
  lecciones: [
    {
      id: "18-1", t: "Organizar tu semana", d: "Agenda, listas y planes realistas.", min: 30, e: true, k: "organizar semana agenda listas planificar tiempo",
      preg: "Tienes 30 pendientes y poco tiempo. ¿Te puede ayudar la IA a decidir por dónde empezar?",
      obj: ["Usar la IA para ordenar pendientes y planear la semana.", "Pedir planes realistas con tus restricciones.", "Medir el tiempo ahorrado."],
      txt: `## Lo que la IA hace bien aquí
- Convertir una lista desordenada en un **plan por días**.
- **Priorizar** con un criterio (urgente/importante).
- Dividir un proyecto grande en **pasos pequeños**.
- Sugerir **menús semanales** y la lista de compras.
- Preparar **recordatorios** y mensajes.

## Cómo pedirlo
Dale tus **restricciones**: horarios fijos, energía, presupuesto, quién te ayuda.
> «Estos son mis pendientes: … Trabajo de 8 a 17 h, los martes llevo a mi mamá al doctor y los sábados atiendo la tienda. Haz un plan realista de lunes a domingo con máximo 3 tareas por día y deja tiempo libre.»

## Revisa el resultado
La IA no conoce imprevistos ni cuánto tardas realmente. Ajusta el plan y vuelve a pedir cambios.

## Mide
Usa la calculadora [C9](#/calc/C9): ¿cuánto tiempo te tomaba antes planear la semana o hacer la lista de compras y cuánto ahora?`,
      clave: "La IA ordena pendientes, prioriza y arma planes por día si le das tus **restricciones** reales. Revisa y ajusta: no conoce tus imprevistos. Mide el tiempo ahorrado.",
      ej: `**Plan de comidas y compras.**
1. Instrucción: «Menú de cena para 5 días, familia de 4, presupuesto de $800, sin cerdo, platillos de 30 minutos. Al final, lista de compras agrupada por sección.»
2. Respuesta: 5 cenas y la lista (frutas y verduras, abarrotes, lácteos…).
3. Revisión: cambias una cena que no le gusta a tu hijo y pides recalcular la lista.
4. Ahorro: antes 40 minutos planeando; ahora 10.`,
      real: "Encuestas de uso de chatbots en 2024–2025 mostraron que una parte importante de las conversaciones personales trata de organización, planes, consejos prácticos y escritura, más que de programación o temas técnicos.",
      aba: "Doña Mary planea su semana con IA: pedidos el lunes y miércoles, banco el jueves, y la tarde del domingo libre. El plan le ayudó a dejar de olvidar el pago del proveedor.",
      mitos: ["«La IA sabe cuánto tiempo me toma cada cosa.» Solo si se lo dices.", "«Un plan perfecto en papel se cumple solo.» Hay que ajustarlo a la realidad."],
      act: ["Reto 1: escribe tus pendientes de esta semana y pide un plan realista con tus restricciones. Al final de la semana anota qué funcionó.", "Si el plan falló, casi siempre fue por exceso de tareas por día o por no incluir imprevistos. Pide la próxima vez «máximo 3 tareas y 1 hora libre diaria»."],
      quiz: [
        { t: "om", p: "Para que la IA haga un plan realista hay que darle…", o: ["Tus restricciones: horarios, energía, presupuesto", "Solo un saludo", "Tu contraseña", "Nada"], c: 0, e: "Sin restricciones, el plan es genérico." },
        { t: "om", p: "Pedir un menú semanal con lista de compras agrupada por sección es…", o: ["Un buen uso de la IA para organizar", "Peligroso", "Ilegal", "Imposible"], c: 0, e: "Ahorra tiempo." },
        { t: "vf", p: "La IA conoce tus imprevistos y cuánto tardas en cada tarea sin que se lo digas.", c: false, e: "Debes darle esa información." },
        { t: "om", p: "La calculadora C9 sirve para…", o: ["Medir el tiempo que te ahorra la IA", "Calcular impuestos", "Medir la temperatura", "Contar tokens"], c: 0, e: "Antes vs. después." },
        { t: "om", p: "Si el plan falló, conviene…", o: ["Ajustarlo con menos tareas por día", "Rendirse", "Hacer el doble", "Culpar a la IA sin cambiar nada"], c: 0, e: "Iterar." }
      ],
      res: ["La IA ordena, prioriza y divide pendientes.", "Dale tus restricciones reales.", "Revisa y ajusta el plan.", "Útil para menús, compras y recordatorios.", "Mide el tiempo ahorrado."]
    },
    {
      id: "18-2", t: "Escribir y corregir mensajes y documentos", d: "Cartas, correos, quejas y trámites.", min: 35, e: true, k: "escribir corregir mensajes correos cartas tono ortografia",
      preg: "¿Te ha pasado que no sabes cómo escribir un mensaje delicado? ¿Puede ayudarte la IA sin que suene a robot?",
      obj: ["Usar la IA para redactar y corregir textos.", "Mantener tu voz y revisar el contenido.", "Elegir el tono adecuado."],
      txt: `## Usos frecuentes
- **Corregir** ortografía y claridad de un texto tuyo.
- **Cambiar el tono**: más formal, más amable, más firme.
- **Redactar** correos, cartas de queja, solicitudes, mensajes difíciles.
- **Resumir** documentos largos (contratos, reglamentos) para entender lo principal.
- **Llenar** formatos: la IA te explica qué va en cada campo.

## Técnicas
1. **Escribe tú el borrador** con tus ideas y pide «corrige sin cambiar el sentido».
2. Indica **destinatario y objetivo**: «para mi casero, quiero que arregle la fuga esta semana».
3. Pide **varias versiones** y elige.
4. Pide que **suene a ti**: «tono sencillo y cálido, como hablo yo; nada de palabras rebuscadas».

## Revisa siempre
- Que los **datos** sean correctos (fechas, montos, nombres).
- Que no invente compromisos que no quieres hacer.
- Que no incluya información personal innecesaria.

## Documentos legales
La IA puede ayudarte a **entender** un contrato o preparar preguntas, pero para firmar algo importante consulta a un profesional.`,
      clave: "La IA corrige, cambia el tono y redacta. Lo mejor: **escribe tu borrador** y pide mejorarlo **sin cambiar el sentido**; indica destinatario y objetivo; **revisa datos y compromisos**.",
      ej: `**Mensaje delicado al casero.**
1. Tu borrador: «oiga ya van 3 semanas con la fuga y no viene nadie y yo pago puntual».
2. Instrucción: «Mejora este mensaje para mi casero. Quiero que lo arregle esta semana. Firme pero respetuoso, máximo 5 líneas, sin amenazas.»
3. Resultado: «Buen día, Sr. López. Le escribo porque la fuga del baño sigue desde hace tres semanas. Siempre he pagado puntual y le pido que envíe a alguien esta semana para repararla. Quedo pendiente de su respuesta. Gracias.»
4. Revisas el nombre y lo envías.`,
      real: "Herramientas de corrección y reescritura con IA están integradas desde 2023–2024 en procesadores de texto, correo y teclados de celular, y son de los usos más extendidos de la IA generativa.",
      aba: "Doña Mary escribe sus mensajes a proveedores con prisa y faltas. Ahora los pega en el chatbot con «corrige sin cambiar lo que digo» y los envía más claros.",
      mitos: ["«Si lo escribió la IA, está bien escrito y es correcto.» Puede tener datos equivocados o compromisos que no quieres.", "«Usar IA para escribir es hacer trampa.» En la vida diaria es una herramienta, como el corrector ortográfico."],
      act: ["Reto 2: toma un mensaje que tengas pendiente (una queja, una solicitud, un agradecimiento) y mejóralo con IA usando tu borrador. Revisa los datos y envíalo.", "Compara el antes y el después: debe sonar a ti, ser más claro y mantener exactamente lo que querías decir."],
      quiz: [
        { t: "om", p: "La mejor forma de mantener tu voz es…", o: ["Escribir tu borrador y pedir que lo mejore sin cambiar el sentido", "Pedir que escriba todo desde cero", "Copiar textos de internet", "No revisar"], c: 0, e: "Parte de tus ideas." },
        { t: "om", p: "Al revisar un texto generado debes confirmar…", o: ["Datos, montos, fechas y compromisos", "Solo los emojis", "El tipo de letra", "Nada"], c: 0, e: "Puede inventar o comprometerte." },
        { t: "vf", p: "Para firmar un contrato importante basta con el resumen de la IA.", c: false, e: "Consulta a un profesional." },
        { t: "om", p: "Indicar destinatario y objetivo ayuda a…", o: ["Que el mensaje tenga el tono y contenido adecuados", "Gastar más", "Que tarde más", "Nada"], c: 0, e: "Contexto." },
        { t: "om", p: "Un buen uso con documentos largos es…", o: ["Pedir un resumen de lo principal para entenderlo", "Firmar sin leer", "Pedir que lo memorice", "Borrarlo"], c: 0, e: "Comprensión." }
      ],
      res: ["La IA corrige, cambia tono, redacta y resume.", "Escribe tu borrador y pide mejorarlo sin cambiar el sentido.", "Indica destinatario y objetivo.", "Revisa datos y compromisos.", "Para documentos legales importantes, consulta a un profesional."]
    },
    {
      id: "18-3", t: "Aprender cualquier tema con un tutor de IA", d: "Explicaciones a tu medida.", min: 35, e: true, k: "aprender tutor explicar ejemplos practicar",
      preg: "¿Siempre quisiste entender algo (impuestos, fracciones, inglés, cómo funciona el motor del coche) y nadie te lo explicaba bien?",
      obj: ["Usar la IA como tutor personal.", "Aplicar técnicas de aprendizaje efectivo.", "Verificar lo aprendido."],
      txt: `## La IA como tutor
- Explica **a tu nivel**: «como si tuviera 12 años», «con ejemplos de una tienda».
- **Repite** sin cansarse, de otra forma.
- Hace **preguntas** para comprobar que entendiste.
- Crea **ejercicios** y te corrige.
- Practica **idiomas** conversando, por texto o por voz.

## Técnicas que funcionan (con evidencia)
1. **Recuperación**: que te pregunte, en lugar de releer.
2. **Espaciado**: repasar en días distintos.
3. **Ejemplos concretos** de tu vida.
4. **Explicar con tus palabras** (técnica Feynman): si puedes explicarlo, lo entendiste.

## Instrucción modelo
> Quiero aprender [tema]. Mi nivel es [nivel]. Explícame lo básico en 5 puntos con ejemplos de [tu vida o trabajo]. Después hazme 3 preguntas, una por una, y corrígeme. No me des las respuestas antes de que intente.

## Verificar
La IA puede equivocarse. En temas importantes, contrasta con un libro, un curso confiable o una persona experta. Y desconfía si te da números o fechas muy precisos sin fuente.`,
      clave: "La IA es un **tutor paciente** que explica a tu nivel, pregunta y corrige. Aprovecha la **recuperación**, el **espaciado**, los **ejemplos propios** y **explicar con tus palabras**. Verifica en temas importantes.",
      ej: `**Aprender porcentajes con ejemplos de la tienda.**
1. «Explícame los porcentajes con ejemplos de una tienda de abarrotes. Nivel secundaria.»
2. Explicación: «20 % de $50 = 50 × 0,20 = $10. Si un producto de $50 tiene 20 % de descuento, cuesta $40».
3. Pregunta del tutor: «Un refresco cuesta $18 y sube 10 %. ¿Cuánto cuesta ahora?»
4. Tu respuesta: $19,80. Tutor: «¡Correcto! 18 × 1,10 = 19,80».`,
      real: "Aplicaciones de idiomas y plataformas educativas integraron desde 2023 conversación con IA para practicar, y estudios controlados encontraron que tutores de IA bien diseñados pueden mejorar el aprendizaje cuando guían con preguntas y no solo dan respuestas.",
      aba: "Doña Mary aprendió a usar fórmulas de hoja de cálculo con un tutor de IA: pidió explicaciones con su lista de productos y practicó con preguntas cada noche durante una semana.",
      mitos: ["«Releer muchas veces es la mejor forma de aprender.» Responder preguntas funciona mejor.", "«Ya estoy muy grande para aprender algo nuevo.» Se aprende a cualquier edad, a tu ritmo."],
      act: ["Reto 3: elige un tema que siempre quisiste entender y usa la instrucción modelo. Haz 15 minutos hoy y 15 minutos en 3 días más.", "Al final, explícale el tema a otra persona en 2 minutos. Si puedes, lo aprendiste."],
      quiz: [
        { t: "om", p: "La técnica de «recuperación» consiste en…", o: ["Responder preguntas en lugar de releer", "Recuperar archivos borrados", "Dormir más", "Copiar apuntes"], c: 0, e: "Recordar activamente." },
        { t: "om", p: "Pedir explicaciones con ejemplos de tu vida ayuda porque…", o: ["Lo concreto se entiende y recuerda mejor", "Es más caro", "Confunde", "No ayuda"], c: 0, e: "Conexión con lo conocido." },
        { t: "vf", p: "Si puedes explicar un tema con tus palabras, probablemente lo entendiste.", c: true, e: "Técnica Feynman." },
        { t: "om", p: "Un buen tutor de IA…", o: ["Te pregunta y espera tu respuesta antes de corregir", "Te da todas las respuestas al inicio", "Te regaña", "Nunca te corrige"], c: 0, e: "Guía con preguntas." },
        { t: "om", p: "En temas importantes conviene…", o: ["Contrastar con fuentes confiables o expertos", "Creer todo lo que dice la IA", "No aprender", "Inventar"], c: 0, e: "La IA puede equivocarse." }
      ],
      res: ["La IA explica a tu nivel y con tus ejemplos.", "Pide que te pregunte y te corrija.", "Usa recuperación, espaciado y explicar con tus palabras.", "Practica idiomas conversando.", "Verifica lo importante."]
    },
    {
      id: "18-4", t: "Salud y dinero personal: usos con precaución", d: "Entender, no decidir por ti.", min: 35, k: "salud dinero finanzas personales presupuesto deudas precaucion",
      preg: "¿Debería un chatbot decirte qué medicina tomar o en qué invertir tus ahorros?",
      obj: ["Distinguir usos seguros y riesgosos en salud y finanzas.", "Usar la IA para entender y preparar decisiones.", "Reconocer señales de fraude en «inversiones con IA»."],
      txt: `## Salud: usos seguros
- Entender **términos** de un diagnóstico o estudio.
- Preparar **preguntas** para tu consulta.
- Organizar **horarios de medicamentos** que ya te recetaron.
- Ideas de **menús** saludables o de actividad física suave.

## Salud: lo que no
- Diagnosticarte o cambiar dosis.
- Sustituir una consulta ante síntomas que preocupan.
- Ante una emergencia: llama a tu número de emergencias.

## Dinero: usos seguros
- Hacer un **presupuesto** y clasificar gastos (sin datos bancarios).
- Entender conceptos: interés, CAT, inflación, ahorro para el retiro.
- Comparar **opciones** que ya tienes («¿qué me conviene pagar primero, la tarjeta o el préstamo?», con tus números).
- Preparar preguntas para tu banco o asesor.

## Dinero: lo que no
- Darle contraseñas, números de tarjeta o acceso a tu banca.
- Invertir porque «una IA lo recomienda».
- Confiar en apps o anuncios de «trading con IA que garantiza ganancias»: es una estafa muy común. **Ninguna inversión legal garantiza ganancias altas.**

## Regla general
La IA te ayuda a **entender** y **preparar** decisiones; las decisiones de salud y dinero importantes las tomas tú, con profesionales.`,
      clave: "En **salud** y **dinero**, la IA sirve para **entender, organizar y preparar preguntas**, no para diagnosticar, cambiar dosis ni invertir por ti. «Inversión con IA que garantiza ganancias» = **estafa**.",
      ej: `**Presupuesto sin riesgos.**
1. Escribe tus ingresos y gastos aproximados por categoría (sin datos bancarios): ingreso $12 000; renta $3 500; comida $4 000; transporte $1 200; deudas $1 500; otros $1 800.
2. Pide: «Hazme una tabla de presupuesto, dime qué porcentaje es cada gasto y dame 3 ideas para ahorrar $500 al mes».
3. Resultado: comida 33 %, renta 29 %… e ideas concretas.
4. Decides tú qué aplicar.`,
      real: "Autoridades financieras de varios países han emitido alertas sobre plataformas fraudulentas que prometen ganancias garantizadas con «trading automático con inteligencia artificial», a menudo promocionadas con videos falsos de celebridades.",
      aba: "A Doña Mary le llegó un anuncio con un supuesto famoso recomendando «un robot de IA que duplica tu dinero». Reconoció el patrón: promesa imposible + presión + celebridad. No dio clic.",
      mitos: ["«La IA sabe más que mi médico porque leyó todo internet.» No te examina ni conoce tu historia clínica.", "«Si la IA dice que una inversión es buena, lo es.» Puede equivocarse y no conoce tu situación completa."],
      act: ["Reto 4: haz tu presupuesto mensual con ayuda de la IA, usando solo categorías y montos aproximados. Elige una idea de ahorro y aplícala.", "No incluyas números de cuenta ni nombres del banco. El objetivo es ver en qué se va el dinero y decidir un cambio pequeño."],
      quiz: [
        { t: "om", p: "Un uso seguro de la IA en salud es…", o: ["Preparar preguntas para tu consulta", "Cambiar la dosis de tu medicamento", "Diagnosticar un dolor fuerte", "Sustituir al médico"], c: 0, e: "Entender y preparar." },
        { t: "om", p: "Un uso seguro de la IA con tu dinero es…", o: ["Hacer un presupuesto con categorías", "Darle tu contraseña del banco", "Invertir lo que te recomiende un anuncio", "Pasarle tu número de tarjeta"], c: 0, e: "Sin accesos ni datos bancarios." },
        { t: "vf", p: "Una plataforma de «trading con IA» que garantiza ganancias altas es probablemente una estafa.", c: true, e: "Ninguna inversión legal garantiza eso." },
        { t: "om", p: "Ante síntomas de emergencia lo correcto es…", o: ["Llamar a emergencias", "Preguntar al chatbot", "Esperar", "Buscar memes"], c: 0, e: "Atención inmediata." },
        { t: "om", p: "La regla general en salud y dinero es…", o: ["La IA ayuda a entender; decides tú con profesionales", "La IA decide por ti", "No usar nunca la IA", "Seguir anuncios"], c: 0, e: "Apoyo, no decisión." }
      ],
      res: ["En salud: entender términos y preparar preguntas.", "No diagnosticar ni cambiar dosis.", "En dinero: presupuestos y conceptos, sin datos bancarios.", "«Inversión con IA garantizada» es estafa.", "Las decisiones importantes son tuyas, con profesionales."]
    },
    {
      id: "18-5", t: "Fotos, voz y traducción", d: "Herramientas prácticas del celular.", min: 30, k: "fotos edicion voz dictado traduccion subtitulos accesibilidad",
      preg: "¿Sabías que puedes traducir un menú con la cámara, dictar mensajes largos y quitar un objeto de una foto en segundos?",
      obj: ["Usar funciones de foto, voz y traducción con IA.", "Aprovechar funciones de accesibilidad.", "Usar la edición de fotos con honestidad."],
      txt: `## Fotos
- **Mejorar** fotos oscuras o borrosas.
- **Borrar** objetos o personas del fondo.
- **Buscar** en tu galería por contenido («recibo de luz»).
- **Copiar texto** de una foto (útil para tickets y documentos).
- **Fotos de producto** para vender: fondo limpio, buena luz.

## Voz
- **Dictar** mensajes y notas: más rápido que escribir.
- **Transcribir** audios largos para leerlos.
- **Leer en voz alta** textos (útil si te cansa leer o tienes baja visión).
- **Subtítulos en vivo** en videos y llamadas.

## Traducción
- **Texto** y **conversación** en tiempo real.
- **Cámara**: letreros, menús, instructivos.
- Útil para clientes o proveedores que hablan otro idioma. Para documentos oficiales, usa traducción profesional.

## Honestidad
Editar una foto para mejorarla está bien; **engañar** no (mostrar un producto distinto al real, un local más grande, una persona que no estuvo). Si vendes, la foto debe representar lo que entregas.`,
      clave: "Con IA puedes **mejorar fotos, copiar texto de imágenes, dictar, transcribir, leer en voz alta, poner subtítulos y traducir** con la cámara. Edita para mejorar, **no para engañar**.",
      ej: `**Vender un mueble usado.**
1. Toma la foto con buena luz.
2. Usa la función de la galería para quitar del fondo la ropa colgada.
3. Pide a un chatbot: «Escribe una descripción breve para vender una cómoda de madera de 4 cajones, buen estado, $1 500, entrega en la colonia».
4. No borres el raspón de la esquina: menciónalo («pequeño raspón en una esquina»). Honestidad = menos reclamos.`,
      real: "Desde 2023 los principales celulares incluyen funciones de borrado de objetos, copia de texto en imágenes, transcripción y traducción en tiempo real, muchas procesadas en el propio teléfono.",
      aba: "Un proveedor nuevo solo habla portugués. Doña Mary usa la traducción de conversación en su celular para negociar, y luego pide el acuerdo por escrito para revisarlo con calma.",
      mitos: ["«Las funciones de IA del celular son difíciles de usar.» Muchas están a un botón en la cámara o la galería.", "«Si edito una foto, puedo mostrar lo que quiera.» Si engaña al comprador, es deshonesto y puede ser ilegal."],
      act: ["Reto 5: prueba tres funciones hoy: copiar el texto de un ticket, dictar un mensaje largo y traducir un texto con la cámara. Anota cuál te ahorró más tiempo.", "Muchas personas descubren que copiar texto de fotos y dictar mensajes les ahorra varios minutos al día."],
      quiz: [
        { t: "om", p: "Para traducir un letrero en otro idioma puedes usar…", o: ["El traductor con la cámara", "La calculadora", "El reloj", "La linterna"], c: 0, e: "Traducción visual." },
        { t: "om", p: "Copiar el texto de un ticket fotografiado sirve para…", o: ["Pasar datos a una hoja o mensaje sin escribirlos", "Borrar el ticket", "Imprimir", "Nada"], c: 0, e: "Ahorra tiempo." },
        { t: "vf", p: "Editar una foto de un producto para que parezca distinto al real es aceptable.", c: false, e: "Engaña al comprador." },
        { t: "om", p: "Los subtítulos en vivo ayudan especialmente a…", o: ["Personas con dificultad auditiva", "Nadie", "Solo a programadores", "A los robots"], c: 0, e: "Accesibilidad." },
        { t: "om", p: "Para documentos oficiales en otro idioma conviene…", o: ["Traducción profesional", "Solo el traductor del celular", "No traducir", "Inventar"], c: 0, e: "Exactitud legal." }
      ],
      res: ["Mejorar fotos, borrar objetos y copiar texto de imágenes.", "Dictar, transcribir y leer en voz alta.", "Subtítulos en vivo para accesibilidad.", "Traducir texto, voz y cámara.", "Editar para mejorar, nunca para engañar."]
    },
    {
      id: "18-6", t: "Estafas con IA: voces clonadas y mensajes falsos", d: "Protegerte a ti y a tu familia.", min: 35, e: true, k: "estafas fraude voz clonada mensajes falsos phishing proteccion familia",
      preg: "Si recibes un audio con la voz exacta de tu hijo pidiendo ayuda, ¿cómo sabes si es él?",
      obj: ["Reconocer los tipos de estafa potenciados por IA.", "Aplicar un protocolo personal y familiar.", "Saber qué hacer si ya caíste."],
      txt: `## Estafas comunes con IA
| Estafa | Cómo funciona |
|---|---|
| **Familiar en apuros** | Voz clonada de un hijo o nieto pidiendo dinero urgente |
| **Falso banco o empresa** | Mensajes perfectos pidiendo «confirmar» datos o códigos |
| **Falso proveedor o jefe** | Pide cambiar la cuenta de pago o hacer una transferencia urgente |
| **Inversión con celebridad falsa** | Video deepfake de un famoso recomendando una plataforma |
| **Romance o amistad** | Perfiles falsos con fotos generadas que piden dinero después de semanas |
| **Extorsión con imágenes** | Fotos íntimas falsas para chantajear |

## El patrón común
**Urgencia + secreto + dinero o datos + un canal que no puedes verificar.**

## Protocolo personal
1. **Pausa**. La urgencia es el arma del estafador.
2. **Verifica por otro canal**: llama al número que ya conoces.
3. **Palabra clave familiar** para emergencias.
4. **Nunca compartas** códigos de verificación, NIP o contraseñas.
5. **Verificación en dos pasos** en WhatsApp, correo y banco.
6. Revisa la **privacidad** de tus redes: menos audios y videos públicos.

## Si ya caíste
1. Llama de inmediato a tu banco para bloquear y reportar.
2. Cambia contraseñas y activa la verificación en dos pasos.
3. Guarda evidencias (capturas, números, cuentas).
4. Denuncia ante la autoridad correspondiente de tu país (policía cibernética, fiscalía, protección al consumidor).
5. Avisa a tus contactos si usaron tu cuenta.
No te culpes: estas estafas están diseñadas por profesionales.`,
      clave: "Las estafas con IA combinan **urgencia + secreto + dinero o datos**. Protocolo: **pausa, verifica por otro canal, palabra clave familiar, nunca compartas códigos, verificación en dos pasos**. Si caíste: banco, contraseñas, evidencia y denuncia.",
      ej: `**Caso: «nieto» detenido.**
1. Llamada: voz idéntica a tu nieto, llorando: «¡Abuela, me detuvieron! No le digas a mi mamá, deposita $15 000 al abogado».
2. Señales: urgencia, secreto, dinero, número desconocido.
3. Acción: «Mi amor, dime la palabra clave». Silencio o excusa.
4. Cuelgas y llamas a tu nieto a su número: estaba en la escuela.
5. Reportas el número y avisas a la familia.`,
      real: "Autoridades de protección al consumidor en varios países, incluida la FTC de Estados Unidos, han reportado aumentos en estafas por suplantación, y han advertido específicamente sobre el uso de voces clonadas con IA en estafas familiares.",
      aba: "Doña Mary pegó en la caja un letrero para sus clientes mayores: «¿Te llamaron pidiendo dinero urgente? Cuelga y llama tú a tu familiar. Si quieres, te ayudamos a llamar».",
      mitos: ["«A mí no me pasaría, reconocería la voz.» Las voces clonadas pueden ser idénticas.", "«Si caí, es porque soy tonto.» Son estafas profesionales; lo importante es actuar rápido."],
      act: ["Reto 6: acuerda hoy la palabra clave con tu familia, activa la verificación en dos pasos en WhatsApp y revisa quién puede ver tus audios y videos en redes.", "Son tres acciones de 10 minutos que bloquean la mayoría de estas estafas. Explica el protocolo a los adultos mayores de tu familia."],
      quiz: [
        { t: "om", p: "El patrón común de las estafas con IA es…", o: ["Urgencia, secreto y petición de dinero o datos", "Calma y paciencia", "Regalos sin condiciones", "Información pública"], c: 0, e: "Presión para no verificar." },
        { t: "om", p: "La mejor forma de verificar una llamada sospechosa de un familiar es…", o: ["Colgar y llamar a su número conocido", "Depositar y luego preguntar", "Mandar tus datos", "Reenviar el audio"], c: 0, e: "Otro canal." },
        { t: "vf", p: "Nunca debes compartir tu código de verificación, aunque te lo pida alguien que dice ser del banco.", c: true, e: "Es la llave de tu cuenta." },
        { t: "om", p: "Si ya caíste en una estafa, lo primero es…", o: ["Llamar a tu banco para bloquear", "Esperar", "Borrar todo", "Pagar más"], c: 0, e: "Actuar rápido." },
        { t: "om", p: "Una palabra clave familiar sirve para…", o: ["Verificar la identidad en una emergencia", "Entrar al banco", "Desbloquear el celular", "Nada"], c: 0, e: "Algo que un clon no sabe." }
      ],
      res: ["Estafas: familiar en apuros, falso banco, falso proveedor, inversión, romance, extorsión.", "Patrón: urgencia + secreto + dinero o datos.", "Protocolo: pausa, verificar, palabra clave, no compartir códigos, dos pasos.", "Si caíste: banco, contraseñas, evidencia, denuncia.", "No te culpes: actúa rápido."]
    },
    {
      id: "18-7", t: "Niños, adolescentes y adultos mayores", d: "Acompañar a quienes más lo necesitan.", min: 30, k: "ninos adolescentes adultos mayores acompanar familia seguridad",
      preg: "Tu hijo usa la IA para la tarea y tu mamá le pregunta todo al asistente de voz. ¿Qué deberías explicarles?",
      obj: ["Adaptar consejos de IA a distintas edades.", "Acompañar el uso sin prohibir todo.", "Proteger a personas vulnerables."],
      txt: `## Niños (menores de 13)
- Muchos servicios **no están permitidos** para su edad: revisa los términos.
- Si la usan, que sea **acompañados**, en herramientas educativas pensadas para ellos.
- Explicar: «la IA puede equivocarse», «no es una persona», «no se dan datos personales».

## Adolescentes
- Usarla como **tutor**, no para copiar (lección 15.8).
- Hablar de **deepfakes**, acoso con imágenes falsas y presión en redes.
- Cuidado con apps de **«amigos» o «parejas» de IA**: pueden crear dependencia y pedir datos íntimos.
- Confianza: que sepan que pueden contarte si algo les incomoda, sin castigo automático.

## Adultos mayores
- Son blanco frecuente de **estafas** con voz clonada y falsos bancos (lección 18.6).
- La IA puede **ayudarles** mucho: leer en voz alta, recordar medicamentos, hacer videollamadas, preguntar dudas sin pena.
- Enséñales **paso a paso**, con paciencia, y deja instrucciones escritas.
- Configura juntos la verificación en dos pasos y los contactos de emergencia.

## Para todos
- Privacidad: no compartir datos de otros.
- Verificar antes de creer o compartir.
- La IA no reemplaza la compañía, el juego ni la conversación con personas.`,
      clave: "Con **niños**: edad mínima y acompañamiento. Con **adolescentes**: tutor no sustituto, deepfakes y apps de compañía. Con **adultos mayores**: protección contra estafas y aprovechar la IA para leer, recordar y comunicarse.",
      ej: `**Enseñar a tu mamá a usar el asistente de voz con seguridad.**
1. Configuran juntos: «recuérdame la pastilla a las 8 a. m.».
2. Le muestras cómo pedir «léeme este mensaje» en voz alta.
3. Le explicas: «si alguien llama pidiendo dinero, aunque suene como yo, me llamas tú a mí».
4. Dejas una hoja pegada junto al teléfono con los pasos y la palabra clave.`,
      real: "Organizaciones de protección a la infancia y de personas mayores han publicado guías sobre IA para familias, y en 2024–2025 varias plataformas de «compañía con IA» enfrentaron demandas y críticas por su efecto en adolescentes, lo que llevó a nuevos controles de edad y supervisión parental.",
      aba: "Varios clientes mayores de Doña Mary le piden ayuda con el celular. Ella les explica la regla de oro: «nadie del banco te pide códigos; si dudas, ven y llamamos juntos».",
      mitos: ["«Los niños saben de tecnología más que nadie, no necesitan guía.» Saben usarla, pero no siempre detectar riesgos.", "«Los adultos mayores no pueden aprender a usar la IA.» Con paciencia y pasos claros, la aprovechan mucho."],
      act: ["Reto 7: elige a una persona de tu familia (niño, adolescente o adulto mayor) y enséñale una función útil de IA y una regla de seguridad. Déjalo por escrito.", "Lo más valioso es la regla de seguridad. Para adultos mayores: «nadie pide códigos; ante la duda, cuelga y llama». Para adolescentes: «no compartas fotos íntimas; cuéntame si alguien te presiona»."],
      quiz: [
        { t: "om", p: "Con niños pequeños, lo recomendable es…", o: ["Revisar la edad mínima y acompañarlos", "Dejarlos solos con cualquier chatbot", "Darles tu contraseña", "Nada"], c: 0, e: "Acompañamiento." },
        { t: "om", p: "Un riesgo de las apps de «parejas» de IA para adolescentes es…", o: ["Dependencia y solicitud de datos íntimos", "Que aprendan matemáticas", "Que se cansen", "Ninguno"], c: 0, e: "Vigilar su uso." },
        { t: "vf", p: "La IA puede ayudar a adultos mayores a leer textos en voz alta y recordar medicamentos.", c: true, e: "Usos muy valiosos." },
        { t: "om", p: "Al enseñar a un adulto mayor conviene…", o: ["Ir paso a paso y dejar instrucciones escritas", "Explicar rápido una sola vez", "Hacerlo por él siempre", "No enseñar"], c: 0, e: "Paciencia y apoyo." },
        { t: "om", p: "Para que un adolescente te cuente si algo le incomoda conviene…", o: ["Generar confianza sin castigo automático", "Prohibir todo", "Revisar su celular a escondidas", "Ignorar"], c: 0, e: "Confianza." }
      ],
      res: ["Niños: edad mínima y acompañamiento.", "Adolescentes: tutor, deepfakes, apps de compañía.", "Adultos mayores: protección contra estafas y usos útiles.", "Enseña paso a paso y por escrito.", "La IA no reemplaza la compañía humana."]
    },
    {
      id: "18-8", t: "Tu kit personal de IA", d: "Herramientas, plantillas y reglas propias.", min: 30, k: "kit personal herramientas plantillas reglas rutina",
      preg: "Después de todo lo aprendido, ¿cuáles son TUS herramientas y reglas para usar la IA cada día?",
      obj: ["Armar un kit personal de IA.", "Definir reglas propias de uso.", "Evaluar la semana de retos."],
      txt: `Un **kit personal de IA** es tu conjunto pequeño y probado de herramientas, plantillas y reglas.

## 1. Herramientas (máximo 3–4)
| Para qué | Mi herramienta |
|---|---|
| Escribir, aprender, organizar | Un chatbot general |
| Información actual con fuentes | Un chatbot con búsqueda o un buscador |
| Fotos, voz y traducción | Las funciones de tu celular |
| (Opcional) Algo específico de tu trabajo | … |

## 2. Plantillas (5 a 8)
Las que más usas, guardadas en una nota: «mejorar mensaje», «plan semanal», «explícame como tutor», «presupuesto», «resumen de documento». Ver [Plantillas](#/plantillas).

## 3. Reglas personales
1. No comparto contraseñas, tarjetas ni datos de otros.
2. Verifico cifras, citas y datos importantes.
3. En salud, dinero y leyes, la IA me ayuda a entender; decido con profesionales.
4. Ante urgencia + dinero, pauso y verifico por otro canal.
5. Digo cuando usé IA si importa (escuela, trabajo).
6. Reviso mi privacidad cada 3 meses.

## 4. Evaluación de tu semana
Con la calculadora [C9](#/calc/C9), suma el tiempo ahorrado en los retos. Anota qué te sirvió y qué no.`,
      clave: "Tu **kit personal**: 3–4 herramientas, 5–8 plantillas guardadas y **reglas propias** (privacidad, verificación, decisiones importantes con profesionales, protocolo antiestafa). Evalúa y ajusta cada 3 meses.",
      ej: `**Kit de Doña Mary.**
- Herramientas: chatbot general, funciones de la cámara (copiar texto y traducir), hoja de cálculo.
- Plantillas: aviso a clientes, pedido a proveedor, cobranza amable, plan semanal, «explícame».
- Reglas: nada de la libreta del fiado al chatbot; cifras siempre con calculadora; cambios de cuenta de proveedores se confirman por teléfono.
- Resultado de su semana de retos: unas 4 horas ahorradas.`,
      real: "Guías de alfabetización digital de organismos públicos y bibliotecas recomiendan precisamente empezar con pocas herramientas, crear hábitos seguros y revisar periódicamente la configuración de privacidad.",
      aba: "Doña Mary tiene su kit en una nota del celular y una copia impresa pegada junto a la caja para su ayudante.",
      mitos: ["«Entre más herramientas, mejor.» Pocas y bien usadas rinden más.", "«Las reglas son para principiantes.» Las personas expertas también tienen reglas de seguridad."],
      act: ["Arma tu kit: escribe tus 3–4 herramientas, 5 plantillas y 6 reglas. Calcula con C9 el tiempo ahorrado en la semana de retos.", "Guárdalo en una nota y comparte las reglas de seguridad con tu familia. Revisa el kit en 3 meses."],
      quiz: [
        { t: "om", p: "Un buen kit personal de IA tiene…", o: ["Pocas herramientas, plantillas y reglas propias", "Todas las apps que existen", "Solo una contraseña", "Nada"], c: 0, e: "Pequeño y probado." },
        { t: "om", p: "Una regla personal clave es…", o: ["No compartir contraseñas ni datos de otros", "Compartir todo", "Creer todo", "No revisar nunca"], c: 0, e: "Privacidad." },
        { t: "vf", p: "Conviene revisar el kit y la privacidad cada cierto tiempo.", c: true, e: "Por ejemplo, cada 3 meses." },
        { t: "om", p: "Ante una petición urgente de dinero, tu regla debería ser…", o: ["Pausar y verificar por otro canal", "Pagar rápido", "Reenviar", "Ignorar la regla"], c: 0, e: "Protocolo antiestafa." },
        { t: "om", p: "Las plantillas del kit sirven para…", o: ["Obtener buenos resultados rápido en tareas frecuentes", "Ocupar memoria", "Nada", "Pagar menos impuestos"], c: 0, e: "Reutilizar lo que funciona." }
      ],
      res: ["Un kit personal: herramientas, plantillas y reglas.", "Máximo 3–4 herramientas.", "5–8 plantillas guardadas.", "Reglas de privacidad, verificación y antiestafa.", "Evalúa el ahorro y revisa cada 3 meses."]
    }
  ]
});
