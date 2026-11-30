// M12. Usar bien la IA: instrucciones (prompts)
registrarModulo({
  id: "m12", n: 12, nivel: 4, titulo: "Usar bien la IA: instrucciones (prompts)", quizMin: 25, quizN: 15,
  objetivo: "Escribir buenas instrucciones, verificar las respuestas y proteger tu privacidad al usar la IA.",
  clave: "prompt instrucciones chatbot contexto ejemplos formato paso a paso alucinaciones verificar privacidad herramientas plantillas",
  labs: ["H1", "H2"], calcs: [],
  actividades: ["Construye en [H1](#/lab/H1) una instrucción completa para tu negocio y logra 6 de 6.", "Marca en [H2](#/lab/H2) las frases que deberías verificar.", "Elige 3 [plantillas](#/plantillas) y adáptalas a tu vida."],
  extra: [
    { t: "ord", p: "Ordena las partes de una buena instrucción, de lo más importante a lo complementario.", o: ["La tarea clara", "El contexto", "El formato de la respuesta", "Ejemplos y restricciones"], e: "Sin tarea clara, lo demás no ayuda.", lec: "12-2" },
    { t: "om", p: "¿Cuál de estos datos NUNCA deberías pegar en un chatbot público?", o: ["El número completo de tu tarjeta y su código", "El horario de tu tienda", "Una receta", "El nombre de un producto"], c: 0, e: "Datos financieros y contraseñas, nunca.", lec: "12-6" }
  ],
  lecciones: [
    {
      id: "12-1", t: "Cómo hablar con un chatbot", d: "Conversación, contexto y roles.", min: 30, k: "chatbot conversacion contexto rol usar",
      preg: "¿Por qué a una persona el chatbot le da respuestas excelentes y a otra respuestas vagas, con el mismo modelo?",
      obj: ["Entender qué ve el modelo cuando le escribes.", "Usar la conversación para mejorar las respuestas.", "Asignar un rol útil."],
      txt: `El modelo solo sabe lo que hay en su **contexto**: el mensaje de sistema de la aplicación, la conversación y lo que tú escribes. No te ve, no conoce tu negocio ni tu intención si no se lo dices.

## Tres principios
1. **Escribe como si le explicaras a una persona capaz que no te conoce.** Un asistente nuevo y muy listo, pero recién llegado.
2. **Itera.** La primera respuesta es un borrador. Pide cambios: «más corto», «más formal», «agrega precios», «quita los emojis».
3. **Da contexto.** Para quién es, para qué sirve, qué ya intentaste.

## Roles
Pedirle que adopte un **rol** orienta el estilo y el nivel: «Actúa como un contador que explica a dueños de tiendas pequeñas», «Eres un maestro de primaria». No le da conocimientos nuevos, pero ayuda a enfocar.

## La conversación como herramienta
- Puedes pedirle que **te haga preguntas** antes de responder: «Antes de escribir el plan, pregúntame lo que necesites saber».
- Puedes pedir **varias opciones** y elegir.
- Si se desvía, **empieza una conversación nueva** con un mejor mensaje inicial.

## Lo que no hace
No recuerda entre conversaciones (salvo memorias de la app), no conoce tus datos privados y no sabe lo que pasó después de su fecha de corte, a menos que tenga búsqueda.`,
      clave: "El modelo solo sabe lo que hay en su contexto. Escribe como para **una persona capaz que no te conoce**, da contexto, asigna un rol útil e **itera**: la primera respuesta es un borrador.",
      ej: `**De vago a útil.**
1. Vago: «Dame ideas de promociones».
2. Respuesta: ideas genéricas («2 × 1», «descuento del 10 %»).
3. Con contexto: «Tengo un abarrotes de barrio; mis clientes son familias y adultos mayores; quiero vender más en la segunda mitad de la quincena, cuando bajan las ventas. Dame 5 ideas baratas de aplicar, con costo estimado».
4. Respuesta: ideas específicas (paquete de despensa económica, vale para la próxima compra…) que sí sirven.`,
      real: "Las guías oficiales de las empresas que hacen modelos de lenguaje recomiendan lo mismo: dar contexto, ser específico e iterar. Los estudios con trabajadores que usan IA muestran grandes diferencias de resultados entre personas con la misma herramienta.",
      aba: "Doña Mary tiene una nota guardada con su «presentación»: «Tengo un abarrotes de barrio en una colonia popular, abro de 7 a 22 h, mis clientes son vecinos…». La pega al inicio de cada conversación importante.",
      mitos: ["«Hay palabras mágicas que hacen que responda mejor.» Lo que funciona es claridad y contexto.", "«Si la primera respuesta es mala, la IA no sirve para eso.» Casi siempre mejora al iterar."],
      act: ["Escribe tu propia «presentación» de 4–5 líneas (quién eres, tu negocio o trabajo, tu público, tu objetivo). Úsala al inicio de una conversación y compara con una pregunta sin ella.", "La diferencia suele ser enorme: respuestas adaptadas a tu realidad en vez de genéricas. Guarda esa presentación en una nota del celular."],
      quiz: [
        { t: "om", p: "El modelo sabe sobre tu negocio…", o: ["Solo lo que le digas en el contexto", "Todo, porque está en internet", "Lo que piensas", "Nada nunca"], c: 0, e: "Depende de lo que le des." },
        { t: "om", p: "Si la primera respuesta no sirve, lo mejor es…", o: ["Pedir cambios concretos o dar más contexto", "Rendirse", "Escribir en mayúsculas", "Repetir la misma pregunta exacta"], c: 0, e: "Iterar." },
        { t: "vf", p: "Asignar un rol («actúa como contador») le da al modelo conocimientos que no tenía.", c: false, e: "Solo orienta el estilo y el enfoque." },
        { t: "om", p: "Una buena técnica antes de una tarea compleja es…", o: ["Pedirle que te haga preguntas primero", "No dar contexto", "Usar una sola palabra", "Insultarlo"], c: 0, e: "Así completa lo que falta." },
        { t: "om", p: "Escribir para el modelo es como explicarle a…", o: ["Una persona capaz que no te conoce", "Alguien que lee tu mente", "Una calculadora", "Un perro"], c: 0, e: "Capaz pero sin contexto." }
      ],
      res: ["El modelo solo sabe lo que está en su contexto.", "Escribe como para una persona capaz que no te conoce.", "Da contexto, asigna un rol útil e itera.", "Puedes pedirle que te pregunte lo que necesita.", "Si se desvía, empieza una conversación nueva."]
    },
    {
      id: "12-2", t: "Anatomía de una buena instrucción", d: "Tarea, contexto, ejemplos, formato y restricciones.", min: 40, e: true, lab: "H1", k: "anatomia prompt tarea contexto ejemplos formato restricciones",
      preg: "¿Qué tiene una instrucción que obtiene justo lo que necesitas a la primera?",
      obj: ["Identificar las partes de una buena instrucción.", "Escribir instrucciones completas.", "Evaluar una instrucción con una lista de cotejo."],
      txt: `Una buena instrucción suele tener estas partes (no siempre todas):

| Parte | Pregunta | Ejemplo |
|---|---|---|
| **Rol** (opcional) | ¿Desde qué perspectiva? | «Eres un asistente para una tienda de barrio» |
| **Tarea** | ¿Qué quiero exactamente? | «Escribe un mensaje de WhatsApp…» |
| **Contexto** | ¿Para quién, para qué, qué datos? | «…para avisar la promoción de despensa a $199; mis clientes son vecinos y adultos mayores» |
| **Ejemplos** | ¿Cómo se ve algo bueno? | «Estilo parecido a: ¡Hola, vecino! …» |
| **Formato** | ¿Cómo lo quiero? | «Máximo 4 líneas, un emoji» |
| **Restricciones** | ¿Qué evitar? | «No inventes precios; si falta un dato, pregúntame» |

## Consejos
- **Un verbo claro** al inicio de la tarea: escribe, resume, compara, clasifica, extrae, corrige.
- **Separa** datos e instrucciones (por ejemplo, pon el texto a resumir entre comillas o después de «Texto:»).
- **Di lo que sí quieres**, no solo lo que no: «usa frases cortas» funciona mejor que «no seas confuso».
- **Pide honestidad**: «si no sabes, dilo».
- **Divide** tareas grandes en pasos (lección 12.4).

## Lista de cotejo
¿Tiene tarea clara? ¿Contexto? ¿Formato? ¿Ejemplo? ¿Restricciones? ¿Está libre de datos sensibles? Es exactamente lo que revisa la herramienta [H1](#/lab/H1).`,
      clave: "Una buena instrucción tiene **tarea clara** (con verbo), **contexto**, **formato**, y cuando conviene **ejemplos**, **restricciones** y **rol**. Separa los datos de las instrucciones y pide honestidad.",
      ej: `**Construir una instrucción completa.**
- Rol: «Eres un asistente que ayuda a la dueña de un abarrotes.»
- Tarea: «Escribe 3 versiones de un aviso de horario especial.»
- Contexto: «El 16 de septiembre abriremos de 9:00 a 14:00. Mis clientes son vecinos.»
- Formato: «Cada versión de máximo 3 líneas, tono cálido.»
- Restricciones: «No cambies el horario ni la fecha. Sin hashtags.»
Resultado: tres avisos listos para elegir, sin datos inventados.`,
      dentro: "Abajo está el constructor de instrucciones (H1). Cambia los campos y mira cómo sube o baja la calificación de 6 puntos. Prueba escribir una contraseña en el contexto: te avisará.",
      real: "Las guías oficiales de uso de modelos de lenguaje de las principales empresas coinciden en los mismos principios: claridad, contexto, ejemplos, formato explícito y dividir tareas complejas.",
      aba: "Doña Mary guarda sus mejores instrucciones como plantillas: «aviso de horario», «promoción», «mensaje de cobranza amable». Solo cambia los datos cada vez.",
      mitos: ["«Una instrucción larga siempre es mejor.» Mejor completa y clara; la paja no ayuda.", "«Hay que escribir en inglés para que funcione bien.» Los modelos actuales funcionan muy bien en español."],
      act: ["Usa la herramienta H1 para crear una instrucción real de tu vida o negocio hasta lograr 6 de 6. Cópiala y pruébala en un chatbot.", "Si la respuesta no es lo que querías, casi siempre falta contexto o el formato no estaba claro. Ajusta esa parte y vuelve a probar."],
      quiz: [
        { t: "om", p: "La parte más importante de una instrucción es…", o: ["Una tarea clara", "Los emojis", "La extensión", "Escribir en inglés"], c: 0, e: "Sin tarea clara nada funciona." },
        { t: "om", p: "«Máximo 4 líneas y tono cálido» corresponde a…", o: ["Formato", "Rol", "Tarea", "Datos sensibles"], c: 0, e: "Describe cómo debe verse la respuesta." },
        { t: "vf", p: "Conviene separar claramente los datos (por ejemplo, un texto a resumir) de las instrucciones.", c: true, e: "Evita confusiones." },
        { t: "om", p: "¿Qué restricción ayuda a reducir datos inventados?", o: ["«Si falta un dato, pregúntame en vez de inventarlo»", "«Sé creativo con los precios»", "«Responde rápido»", "«Usa muchos emojis»"], c: 0, e: "Pide honestidad explícita." },
        { t: "om", p: "Es mejor decir…", o: ["«Usa frases cortas»", "«No seas confuso»", "Nada", "«Haz lo que quieras»"], c: 0, e: "Di lo que sí quieres." }
      ],
      res: ["Partes: rol, tarea, contexto, ejemplos, formato, restricciones.", "Empieza la tarea con un verbo claro.", "Separa datos de instrucciones.", "Di lo que quieres y pide honestidad.", "Revisa con una lista de cotejo y evita datos sensibles."]
    },
    {
      id: "12-3", t: "Ejemplos y formato de salida", d: "Tablas, listas y tono.", min: 35, k: "ejemplos few-shot formato tabla lista json tono",
      preg: "Si quieres que el chatbot te devuelva una tabla exacta para pegar en tu hoja de cálculo, ¿cómo se lo pides?",
      obj: ["Usar ejemplos dentro de la instrucción (pocos ejemplos).", "Pedir formatos precisos: tablas, listas, campos.", "Controlar el tono y la extensión."],
      txt: `## Pocos ejemplos (few-shot)
Mostrar 2 o 3 ejemplos de entrada y salida suele funcionar mejor que describir con palabras. El modelo detecta el patrón (gracias a la atención, lección 9.4).

> Clasifica cada mensaje como PEDIDO, PREGUNTA u OTRO.
> «Me apartas 2 kilos de tortilla» → PEDIDO
> «¿A qué hora cierran?» → PREGUNTA
> «Gracias, vecina» → OTRO
> «¿Tienes leche deslactosada?» →

## Formatos útiles
| Formato | Cuándo |
|---|---|
| **Tabla** | Comparar, listas de productos, datos para hoja de cálculo |
| **Lista numerada** | Pasos, prioridades |
| **Campos fijos** («Producto: … / Cantidad: …») | Extraer datos |
| **CSV o JSON** | Pegar en programas |
| **Texto corrido** | Mensajes, cartas |

Sé específico: «Tabla con columnas Producto, Cantidad, Precio; sin texto antes ni después».

## Tono y extensión
- Tono: formal, cálido, divertido, directo.
- Extensión: «máximo 50 palabras», «3 viñetas».
- Lector: «para un niño de 10 años», «para mi contador».

## Cuidado con los ejemplos
El modelo copia **todo** de tus ejemplos, incluidos sus defectos. Si tus 3 ejemplos tienen precios inventados o el mismo largo, imitará eso. Usa ejemplos variados y correctos.`,
      clave: "Mostrar **2–3 ejemplos** enseña el patrón mejor que explicarlo. Pide el **formato exacto** (tabla con columnas, lista, CSV) y el **tono y largo**. El modelo imita también los defectos de tus ejemplos.",
      ej: `**Pedir una tabla para la hoja de cálculo.**
Instrucción: «Convierte esta lista en una tabla CSV con columnas producto,cantidad,unidad. Solo el CSV.
Lista: 3 kilos de frijol, dos paquetes de tortillas, 1 litro de aceite».
Respuesta esperada:
producto,cantidad,unidad
frijol,3,kg
tortillas,2,paquete
aceite,1,litro
Se pega directamente en la hoja de cálculo.`,
      real: "El artículo de GPT-3 (2020), titulado «Language Models are Few-Shot Learners», mostró que dar unos pocos ejemplos en el mensaje permitía al modelo hacer tareas nuevas sin reentrenarlo.",
      aba: "Con la instrucción de ejemplos PEDIDO/PREGUNTA/OTRO, Doña Mary clasifica los 40 mensajes de la mañana en segundos y atiende primero los pedidos.",
      mitos: ["«Más ejemplos siempre es mejor.» Pocos, variados y correctos suelen bastar.", "«El modelo siempre respeta el formato.» A veces agrega texto extra; pide explícitamente «solo la tabla»."],
      act: ["Escribe una instrucción con 3 ejemplos para clasificar 10 gastos de tu casa en categorías (comida, transporte, servicios, otros). Pruébala.", "Revisa los casos dudosos. Si se equivoca en uno, agrega un ejemplo parecido a ese caso: es la forma más rápida de corregir."],
      quiz: [
        { t: "om", p: "Dar 2 o 3 ejemplos en la instrucción se llama…", o: ["Pocos ejemplos (few-shot)", "Preentrenamiento", "Ajuste fino", "Cuantización"], c: 0, e: "El modelo imita el patrón." },
        { t: "om", p: "Para pegar datos en una hoja de cálculo conviene pedir…", o: ["Tabla o CSV con columnas definidas", "Un poema", "Texto corrido", "Una imagen"], c: 0, e: "Formato estructurado." },
        { t: "vf", p: "El modelo puede copiar los defectos de tus ejemplos.", c: true, e: "Usa ejemplos correctos y variados." },
        { t: "om", p: "«Explícalo para un niño de 10 años» controla…", o: ["El nivel y el lector", "El precio", "La temperatura", "La ventana de contexto"], c: 0, e: "Ajusta el lenguaje." },
        { t: "om", p: "Si el modelo agrega texto extra a tu tabla, puedes pedir…", o: ["«Solo la tabla, sin texto antes ni después»", "Más emojis", "Que sea más largo", "Nada"], c: 0, e: "Formato explícito." }
      ],
      res: ["Pocos ejemplos enseñan el patrón.", "Pide formatos exactos: tabla, lista, campos, CSV.", "Indica tono, largo y lector.", "Los ejemplos deben ser correctos y variados.", "Pide «solo» el formato si no quieres texto extra."]
    },
    {
      id: "12-4", t: "Pedir que razone paso a paso", d: "Problemas largos y dividir tareas.", min: 35, k: "paso a paso cadena de pensamiento dividir tareas razonamiento",
      preg: "¿Por qué a veces el chatbot acierta más si le pides que «piense paso a paso»?",
      obj: ["Explicar por qué razonar paso a paso ayuda.", "Dividir tareas complejas en partes.", "Pedir que verifique su propio trabajo."],
      txt: `## Por qué ayuda
El modelo genera un token a la vez (lección 9.7). Si responde de inmediato con un número, tiene que «calcularlo» en un solo paso. Si primero escribe los pasos intermedios, **cada paso queda en el contexto** y el siguiente se apoya en él. Se le llamó **cadena de pensamiento** (*chain of thought*, 2022).

Los modelos de razonamiento (lección 10.9) ya hacen esto internamente; con ellos no hace falta pedirlo, aunque sí ayuda explicar bien el problema.

## Dividir tareas grandes
En vez de «hazme un plan de negocio completo», divide:
1. «Hazme preguntas sobre mi negocio para un plan.»
2. «Con mis respuestas, propón 3 objetivos para este año.»
3. «Para el objetivo 1, dame acciones mes a mes.»
4. «Revisa el plan y señala riesgos.»
Cada paso es más fácil de revisar y corregir.

## Pedir verificación
- «Revisa tu respuesta y corrige errores de cálculo.»
- «Antes de responder, lista los supuestos que estás haciendo.»
- «Señala qué partes de tu respuesta son menos seguras.»

## Ojo
- Pensar paso a paso **no garantiza** el resultado: puede haber errores en un paso.
- Para cuentas exactas, usa una calculadora o hoja de cálculo.
- La explicación escrita no siempre refleja el cálculo interno real (lección 9.9), pero sí te permite **revisar** cada paso.`,
      clave: "Pedir pasos intermedios da al modelo «espacio para pensar» y a ti **puntos para revisar**. Divide tareas grandes y pide que verifique. Para cuentas exactas, usa la calculadora.",
      ej: `**Un problema de márgenes.** «Compro una caja de 24 refrescos a $264. Los vendo a $18. ¿Cuál es mi margen por pieza y por caja? Razona paso a paso.»
1. Costo por pieza: 264 / 24 = $11.
2. Ganancia por pieza: 18 − 11 = $7.
3. Margen sobre el precio: 7 / 18 ≈ 38,9 %.
4. Ganancia por caja: 7 × 24 = $168.
Cada paso se puede revisar. Si el modelo se equivocara en el paso 1, lo verías de inmediato.`,
      real: "En 2022, investigadores de Google mostraron que pedir ejemplos con razonamiento paso a paso mejoraba mucho la precisión de modelos grandes en problemas de matemáticas escolares (benchmark GSM8K).",
      aba: "Cuando Doña Mary pide cálculos al chatbot, siempre añade «paso a paso» y luego comprueba el resultado final con la calculadora del celular.",
      mitos: ["«Si muestra los pasos, el resultado es correcto.» Puede equivocarse en un paso; revísalos.", "«Siempre hay que pedir pasos.» Para tareas simples solo alarga la respuesta."],
      act: ["Haz a un chatbot este problema dos veces, sin y con «paso a paso»: «Una tienda vende 35 panes diarios de lunes a viernes y 60 sábado y domingo. ¿Cuántos vende en 4 semanas?».", "Respuesta: (35 × 5 + 60 × 2) × 4 = (175 + 120) × 4 = 1 180. Con pasos es más fácil detectar si sumó mal un día."],
      quiz: [
        { t: "om", p: "Pedir que razone paso a paso ayuda porque…", o: ["Los pasos intermedios quedan en el contexto y apoyan el siguiente", "El modelo se vuelve más grande", "Gasta menos tokens", "Elimina todas las alucinaciones"], c: 0, e: "Cadena de pensamiento." },
        { t: "om", p: "Para un plan de negocio complejo conviene…", o: ["Dividirlo en pasos y revisar cada uno", "Pedirlo todo en una frase", "No usar IA", "Copiar uno de internet"], c: 0, e: "Es más fácil corregir." },
        { t: "vf", p: "Si el modelo muestra sus pasos, el resultado siempre es correcto.", c: false, e: "Puede fallar en un paso." },
        { t: "om", p: "Para cuentas exactas lo más confiable es…", o: ["Verificar con calculadora u hoja de cálculo", "Confiar en el chatbot", "Adivinar", "Preguntar dos veces"], c: 0, e: "Herramienta exacta." },
        { t: "om", p: "Con modelos de razonamiento, pedir «paso a paso»…", o: ["Es menos necesario porque ya razonan internamente", "Es obligatorio", "Los rompe", "Los hace más baratos"], c: 0, e: "Ya generan razonamiento antes de responder." }
      ],
      res: ["Pedir pasos da espacio para «pensar» y puntos para revisar.", "Divide tareas grandes en pasos.", "Pide que liste supuestos y verifique.", "Los modelos de razonamiento ya lo hacen internamente.", "Para cuentas exactas, usa calculadora."]
    },
    {
      id: "12-5", t: "Alucinaciones y cómo verificar", d: "Por qué inventa, pedir fuentes y comprobar.", min: 40, e: true, lab: "H2", k: "alucinaciones verificar fuentes citas inventa errores",
      preg: "El chatbot te cita un estudio con autores, año y revista. ¿Cómo sabes que existe?",
      obj: ["Explicar por qué los modelos alucinan.", "Reconocer los tipos de afirmaciones más riesgosas.", "Aplicar un método de verificación."],
      txt: `Una **alucinación** es una respuesta falsa o inventada presentada con seguridad.

## Por qué ocurre
- El modelo genera lo **probable**, no lo **verificado** (lección 8.5).
- Durante el entrenamiento se premió dar respuestas; decir «no sé» fue menos frecuente en los datos.
- Si el dato fue raro en los datos, el modelo «rellena» con algo que suena plausible.
- La fecha de corte deja fuera lo reciente.

## Lo más riesgoso
| Tipo de afirmación | Riesgo |
|---|---|
| Citas, estudios, libros, enlaces | Muy alto: suelen inventarse con nombres creíbles |
| Leyes, normas, artículos | Alto: números de norma inventados |
| Cifras exactas y estadísticas | Alto |
| Datos de personas reales poco conocidas | Alto |
| Precios, horarios, datos locales actuales | Alto |
| Explicaciones generales de temas comunes | Menor |

## Cómo reducirlo
- Pide que diga «no sé» si no está seguro.
- Dale los documentos o datos (módulo 13) y pide que **responda solo con ellos**, citando la parte.
- Usa herramientas con búsqueda y **abre las fuentes** que cita.

## Método de verificación
1. Identifica las afirmaciones que importan (cifras, nombres, leyes, citas).
2. Busca cada una en una fuente confiable (sitio oficial, medio reconocido, el documento original).
3. Si no encuentras la fuente, **no la uses**.
4. Para temas de salud, dinero o leyes: consulta a un profesional.`,
      clave: "El modelo **alucina** porque genera lo probable, no lo verificado. Lo más riesgoso: **citas, leyes, cifras, personas y datos locales**. Verifica en la fuente original; si no la encuentras, no lo uses.",
      ej: `**Verificar una respuesta.** El chatbot dice: «Según la norma NOM-251, los abarrotes deben tirar la leche a los 3 días».
1. Afirmación importante: nombre de norma + regla concreta.
2. Busca la norma en el sitio oficial de normas de tu país.
3. La NOM-251 (México) existe y trata de prácticas de higiene, pero no dice «tirar la leche a los 3 días».
4. Conclusión: mezcla un dato real con uno inventado. Se descarta la regla.`,
      dentro: "En la herramienta de abajo (H2), marca las frases que deberías verificar en una respuesta de chatbot y revisa tu resultado.",
      real: "En 2023 el abogado del caso Mata contra Avianca presentó citas de casos inexistentes generadas por un chatbot y fue sancionado; desde entonces se han documentado cientos de casos similares en tribunales de distintos países.",
      aba: "Doña Mary pidió al chatbot «la ley que regula el fiado en mi estado» y obtuvo un artículo inventado. Ahora, para temas legales, pregunta en la oficina municipal o a su contador.",
      mitos: ["«Si da la fuente, es verdad.» La fuente también puede ser inventada.", "«Los modelos nuevos ya no alucinan.» Alucinan menos, pero siguen haciéndolo."],
      act: ["Pide a un chatbot «3 estudios científicos sobre el efecto de la música en las ventas de tiendas, con autores y año». Busca cada uno en internet.", "Es común que alguno no exista o tenga datos mezclados. Si el chatbot tiene búsqueda y muestra enlaces, ábrelos: a veces el enlace existe pero no dice lo que el modelo afirma."],
      quiz: [
        { t: "om", p: "Una alucinación es…", o: ["Una respuesta inventada dicha con seguridad", "Un error de la pantalla", "Una imagen generada", "Un virus"], c: 0, e: "Suena plausible pero es falsa." },
        { t: "om", p: "¿Qué tipo de afirmación tiene mayor riesgo de ser inventada?", o: ["Citas de estudios con autores y año", "Una explicación general de qué es la fotosíntesis", "Un saludo", "Una lista de colores"], c: 0, e: "Se inventan con nombres creíbles." },
        { t: "vf", p: "Si el chatbot incluye una cita con autores y revista, el estudio seguramente existe.", c: false, e: "Hay que verificarlo." },
        { t: "om", p: "Una forma de reducir alucinaciones es…", o: ["Darle los documentos y pedir que responda solo con ellos", "Usar mayúsculas", "Pedir que sea más creativo", "Hacer preguntas más cortas"], c: 0, e: "Base del RAG." },
        { t: "om", p: "Si no encuentras la fuente de un dato importante…", o: ["No lo uses", "Úsalo igual", "Inventa otra fuente", "Compártelo para que otros verifiquen"], c: 0, e: "Sin fuente, no se usa." }
      ],
      res: ["Alucinar es inventar con seguridad.", "Ocurre porque el modelo genera lo probable.", "Riesgo alto: citas, leyes, cifras, personas, datos locales.", "Reduce con documentos propios, búsqueda y pedir «no sé».", "Verifica en la fuente original; si no hay fuente, no lo uses."]
    },
    {
      id: "12-6", t: "Privacidad: qué nunca compartir", d: "Datos personales, contraseñas y datos de clientes.", min: 30, e: true, k: "privacidad datos personales contrasenas clientes compartir seguridad",
      preg: "¿Qué pasa con lo que escribes en un chatbot? ¿Quién puede verlo?",
      obj: ["Identificar qué datos nunca compartir.", "Conocer las opciones de privacidad de las herramientas.", "Anonimizar información antes de usarla."],
      txt: `Lo que escribes en un chatbot se envía a los servidores de la empresa. Según el servicio y tu configuración, puede **guardarse**, revisarse por personas para mejorar el sistema o usarse para **entrenar** modelos futuros. Las políticas cambian: revísalas.

## Nunca compartas
- **Contraseñas**, códigos de verificación, NIP.
- **Números completos de tarjetas** o cuentas bancarias.
- **Documentos de identidad** completos.
- **Datos de salud** de otras personas.
- **Listas de clientes** con nombre, teléfono y deudas.
- Información **confidencial** de tu empleo (contratos, datos internos), salvo que tu empresa tenga una herramienta aprobada para eso.

## Anonimizar
Cambia los datos reales por genéricos:
- «Juan Pérez, 55 1234 5678, debe $820» → «Cliente A debe $820».
- Quita direcciones, números y nombres que no hagan falta para la tarea.

## Configuración
Muchas herramientas permiten:
- Desactivar el uso de tus conversaciones para entrenamiento.
- Usar conversaciones temporales que no se guardan en el historial.
- Borrar el historial.
Las versiones empresariales suelen ofrecer más garantías por contrato.

## Otros riesgos
- **Capturas de pantalla** que muestran más de lo que crees.
- Extensiones o apps de «IA» de dudosa procedencia que piden acceso a tu correo o tu celular.
- Mensajes que dicen ser del chatbot pidiendo tus datos: es suplantación.`,
      clave: "Lo que escribes sale de tu equipo y puede guardarse. **Nunca** compartas contraseñas, tarjetas, identificaciones ni datos de tus clientes. **Anonimiza** y revisa la configuración de privacidad.",
      ej: `**Anonimizar para pedir ayuda con la cobranza.**
- Original: «Doña Rosa López (calle Pino 12, tel. 55 …) me debe $1 200 desde marzo. ¿Cómo le cobro?»
- Anonimizado: «Una clienta de años me debe $1 200 desde hace 3 meses. Es buena persona pero se atrasó. Escribe un mensaje amable para recordarle.»
La respuesta es igual de útil y no expones a nadie.`,
      real: "En 2023 Samsung restringió el uso de chatbots externos a sus empleados después de que algunos pegaran código interno confidencial en un servicio público. Muchas empresas adoptaron después políticas de uso de IA.",
      aba: "La libreta del fiado nunca va completa al chatbot. Para analizarla, Doña Mary usa una hoja de cálculo local y, si pide ayuda, reemplaza nombres por «Cliente 1, 2, 3».",
      mitos: ["«Lo que escribo en el chat es privado como un diario.» Se envía y puede guardarse en servidores.", "«Si borro la conversación, nunca existió.» Puede conservarse un tiempo según la política del servicio."],
      act: ["Abre la configuración de privacidad del chatbot que usas. Busca si usa tus conversaciones para entrenar y si hay modo temporal. Ajusta según tu preferencia.", "Anota dónde está cada opción. Si no la encuentras, busca «configuración de privacidad» + el nombre de la herramienta en su página oficial de ayuda."],
      quiz: [
        { t: "om", p: "¿Qué nunca deberías escribir en un chatbot público?", o: ["Tu contraseña del banco", "Una receta", "El horario de tu tienda", "Un poema"], c: 0, e: "Nunca contraseñas." },
        { t: "om", p: "Anonimizar significa…", o: ["Reemplazar datos que identifican a personas por datos genéricos", "Borrar el chatbot", "Escribir sin faltas", "Usar otro idioma"], c: 0, e: "«Cliente A» en vez del nombre." },
        { t: "vf", p: "Algunas herramientas permiten desactivar que tus conversaciones se usen para entrenar.", c: true, e: "Revisa la configuración." },
        { t: "om", p: "Pegar la lista de clientes con teléfonos y deudas en un chatbot público es…", o: ["Un riesgo de privacidad", "Una buena práctica", "Obligatorio", "Indiferente"], c: 0, e: "Expone datos personales de terceros." },
        { t: "om", p: "Un mensaje que dice ser del chatbot y pide tu contraseña es…", o: ["Probablemente suplantación", "Normal", "Una actualización", "Un regalo"], c: 0, e: "Los servicios no piden contraseñas así." }
      ],
      res: ["Lo que escribes se envía y puede guardarse.", "Nunca: contraseñas, tarjetas, identificaciones, datos de clientes.", "Anonimiza antes de pedir ayuda.", "Revisa la configuración de privacidad.", "Cuidado con capturas, apps dudosas y suplantaciones."]
    },
    {
      id: "12-7", t: "Elegir la herramienta adecuada", d: "Tipos de herramientas, gratis frente a pago y criterios.", min: 35, k: "herramientas elegir gratis pago chatbot asistente criterios",
      preg: "Hay decenas de apps de IA. ¿Cómo eliges cuál usar sin perder tiempo ni dinero?",
      obj: ["Clasificar las herramientas de IA por tipo.", "Aplicar criterios para elegir.", "Decidir entre versión gratuita y de pago."],
      txt: `Las marcas cambian cada pocos meses; las **categorías** se mantienen.

## Tipos de herramientas
| Tipo | Para qué | Notas |
|---|---|---|
| **Chatbot general** | Escribir, resumir, explicar, ideas | Puerta de entrada; varias opciones gratuitas |
| **Chatbot con búsqueda** | Información actual con fuentes | Abre las fuentes |
| **Asistente en tu suite de oficina** | Correos, documentos, hojas de cálculo | Útil si ya usas esa suite |
| **Generador de imágenes o diseño** | Carteles, publicaciones | Revisa texto y licencias |
| **Transcripción y voz** | Audios, reuniones, dictado | Cuidado con datos personales |
| **Asistente de programación** | Código | Requiere revisar lo que genera |
| **Agentes y automatización** | Tareas de varios pasos | Da permisos mínimos (módulo 14) |
| **Herramientas sectoriales** | Inventario, punto de venta con IA | Evalúa con tus datos |

## Criterios para elegir
1. **¿Resuelve mi problema concreto?** Pruébala con 5 tareas reales.
2. **Privacidad**: ¿qué hace con mis datos? ¿Se puede desactivar el entrenamiento?
3. **Calidad en español** y con mi tipo de contenido.
4. **Costo total**: suscripción, tiempo de aprendizaje.
5. **Facilidad**: ¿la usarás de verdad?
6. **Dependencia**: ¿puedo exportar mis datos si cambio?

## ¿Gratis o de pago?
- Las versiones gratuitas suelen tener límites de uso o modelos menos capaces.
- Paga cuando **ya** comprobaste que te ahorra tiempo o dinero (calculadora [C8](#/calc/C8)).
- Desconfía de apps que prometen «IA que te hace rico» o piden pagos por adelantado sin prueba.`,
      clave: "Elige por **categoría y problema**, no por moda. Prueba con **5 tareas reales**, revisa **privacidad**, calidad en español y **costo total**. Paga solo cuando compruebes el beneficio.",
      ej: `**Elegir para el abarrotes.**
1. Problema: responder WhatsApp y hacer avisos → chatbot general (gratis) basta.
2. Problema: pasar facturas de proveedores a tabla → chatbot con lectura de imágenes; probar con 5 facturas reales.
3. Problema: control de inventario → hoja de cálculo + chatbot para fórmulas; o un punto de venta con reportes.
4. Solo si un uso ahorra más de lo que cuesta, se paga la versión con más capacidad.`,
      real: "Encuestas a pequeñas empresas en 2024–2025 mostraron que la mayoría de quienes usan IA empiezan con herramientas generales gratuitas para redactar textos y atención al cliente, antes de pagar herramientas especializadas.",
      aba: "Doña Mary probó tres apps de «inventario con IA». Dos le pedían subir toda su información sin explicar qué hacían con ella. Se quedó con su hoja de cálculo y un chatbot para ayudarse con las fórmulas.",
      mitos: ["«La herramienta más famosa es la mejor para todo.» Depende de tu tarea.", "«Pagar garantiza resultados.» Prueba antes con tus casos."],
      act: ["Elige un problema real y prueba 2 herramientas con las mismas 5 tareas. Califica de 1 a 5: calidad, facilidad, privacidad y costo.", "Suma los puntos. Esta pequeña tabla evita decisiones por publicidad y se parece a la evaluación propia de la lección 10.8."],
      quiz: [
        { t: "om", p: "La mejor forma de elegir una herramienta de IA es…", o: ["Probarla con tus tareas reales", "Elegir la más anunciada", "Elegir la más cara", "Preguntar a un desconocido"], c: 0, e: "Evaluación propia." },
        { t: "om", p: "Para información actual con fuentes conviene…", o: ["Un chatbot con búsqueda", "Un generador de imágenes", "Un transcriptor", "Una calculadora"], c: 0, e: "Y abrir las fuentes." },
        { t: "vf", p: "Conviene pagar una herramienta cuando ya comprobaste que te ahorra tiempo o dinero.", c: true, e: "Primero prueba gratis." },
        { t: "om", p: "Un criterio importante de privacidad es…", o: ["Si usa tus datos para entrenar y si se puede desactivar", "El color de la app", "El número de anuncios", "La música de fondo"], c: 0, e: "Qué hace con tus datos." },
        { t: "om", p: "Una app que promete «IA que te hace rico» y pide pago adelantado es…", o: ["Una señal de alerta", "Una gran oportunidad", "Normal", "Obligatoria"], c: 0, e: "Posible fraude." }
      ],
      res: ["Piensa en categorías de herramientas, no en marcas.", "Prueba con 5 tareas reales.", "Revisa privacidad, calidad en español y costo total.", "Paga cuando compruebes el beneficio.", "Desconfía de promesas exageradas."]
    },
    {
      id: "12-8", t: "Biblioteca de plantillas", d: "30 plantillas de instrucciones para copiar.", min: 35, k: "plantillas prompts biblioteca copiar reutilizar",
      preg: "Si una instrucción te funcionó muy bien, ¿por qué volver a escribirla desde cero la próxima vez?",
      obj: ["Usar y adaptar plantillas de instrucciones.", "Crear tu propia biblioteca de instrucciones.", "Reconocer las partes variables de una plantilla."],
      txt: `Una **plantilla** es una instrucción probada con **huecos** para tus datos, marcados con corchetes: [así].

## Cómo usar las plantillas de este curso
En la sección [Plantillas](#/plantillas) hay 30 plantillas organizadas por categoría (negocio, vida diaria, estudio, escritura, verificación). Cada una indica para qué sirve.
1. Copia la plantilla.
2. Reemplaza lo que está entre corchetes con tus datos (sin datos sensibles).
3. Pégala en tu chatbot.
4. Ajusta la respuesta conversando.

## Ejemplo de plantilla
> Eres un asistente para [tipo de negocio]. Escribe [número] versiones de un mensaje de WhatsApp para [objetivo]. Datos: [datos]. Público: [público]. Máximo [número] líneas, tono [tono]. No inventes datos; si falta algo, pregúntame.

## Arma tu propia biblioteca
- Guarda en una nota del celular las instrucciones que te funcionaron.
- Ponles nombre: «aviso de horario», «resumen de audio de proveedor».
- Mejóralas cuando notes un problema (por ejemplo, agrega «sin hashtags»).
- Compártelas con tu equipo o familia para que todos obtengan resultados parecidos.

## Encadenar plantillas
Muchas tareas se resuelven con 2 o 3 plantillas seguidas: «resume» → «extrae pendientes» → «redacta mensaje».`,
      clave: "Una **plantilla** es una instrucción probada con huecos [así]. Usa las 30 del curso, guarda las tuyas con nombre y mejóralas con el uso. Así obtienes buenos resultados siempre.",
      ej: `**Adaptar una plantilla de cobranza amable.**
- Plantilla: «Escribe un mensaje amable para recordar a [tipo de cliente] que tiene un saldo de [monto] desde hace [tiempo]. Ofrece [facilidad]. Máximo 3 líneas.»
- Adaptada: «…a una clienta de años que tiene un saldo de $600 desde hace un mes. Ofrece pagar en dos partes. Máximo 3 líneas.»
- Resultado: «Hola, vecina 😊 Te recuerdo con cariño tu saldo de $600. Si te acomoda, lo podemos dividir en dos pagos. ¡Gracias por tu confianza!»`,
      real: "Muchas empresas crearon bibliotecas internas de instrucciones aprobadas para tareas frecuentes (atención a clientes, informes), lo que hace los resultados más consistentes entre empleados.",
      aba: "Doña Mary tiene 8 plantillas en una nota: aviso de horario, promoción, cobranza, pedido a proveedor, respuesta a queja, agradecimiento, aviso de producto nuevo y resumen de audios.",
      mitos: ["«Las plantillas hacen que todo suene igual.» Puedes pedir variaciones y ajustar el tono.", "«Una plantilla sirve para siempre sin cambios.» Se mejoran con el uso."],
      act: ["Ve a la sección Plantillas, elige 3 que te sirvan y adáptalas a tu vida o negocio. Guárdalas en una nota con nombre.", "Una buena biblioteca personal empieza con 3 a 5 plantillas de tareas que haces cada semana. Con el tiempo crece sola."],
      quiz: [
        { t: "om", p: "En una plantilla, lo que va entre corchetes [así] es…", o: ["Lo que debes reemplazar con tus datos", "Texto obligatorio", "Un comentario del autor", "Un error"], c: 0, e: "Son los huecos." },
        { t: "om", p: "Una ventaja de las plantillas es…", o: ["Resultados más consistentes y rápidos", "Que nunca hay que revisar", "Que no usan tokens", "Que son secretas"], c: 0, e: "Reutilizas lo que funciona." },
        { t: "vf", p: "Al usar plantillas conviene no incluir datos sensibles en los huecos.", c: true, e: "Las reglas de privacidad siguen aplicando." },
        { t: "om", p: "Encadenar plantillas significa…", o: ["Usar varias seguidas: resumir, extraer, redactar", "Ponerles candado", "Borrarlas", "Escribirlas en cadena de WhatsApp"], c: 0, e: "Tareas en varios pasos." },
        { t: "om", p: "La mejor forma de mejorar una plantilla es…", o: ["Ajustarla cuando notas un problema en las respuestas", "No cambiarla nunca", "Hacerla más larga siempre", "Quitarle el contexto"], c: 0, e: "Mejora continua." }
      ],
      res: ["Una plantilla es una instrucción probada con huecos.", "El curso incluye 30 plantillas por categoría.", "Guarda y nombra las tuyas.", "Mejóralas con el uso y compártelas.", "Encadenar plantillas resuelve tareas de varios pasos."]
    }
  ]
});
