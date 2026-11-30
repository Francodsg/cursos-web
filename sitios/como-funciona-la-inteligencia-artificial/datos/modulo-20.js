// M20. Proyecto final
registrarModulo({
  id: "m20", n: 20, nivel: 6, titulo: "Proyecto final", quizMin: 60, quizN: 15,
  objetivo: "Aplicar todo el curso en un proyecto evaluado con rúbrica y cerrar con el examen final.",
  clave: "proyecto final rubrica asistente abarrotes clasificador evaluar presentar examen final certificado",
  labs: ["L24", "L25", "L9", "L12"], calcs: ["C1", "C8"],
  actividades: ["Elige el proyecto A o B y complétalo siguiendo las lecciones 20.1 a 20.6.", "Autoevalúate con la [rúbrica del proyecto](#/proyecto).", "Presenta el [examen final](#/examen-final) (50 preguntas, 75 % para aprobar) y descarga tu [certificado](#/certificado)."],
  evaluacion: "Examen final de 50 preguntas de todo el curso (60 min, se aprueba con 75 %) y autoevaluación del proyecto con una rúbrica de 5 criterios y 4 niveles. También puedes practicar con el quiz de 15 preguntas de este módulo.",
  extra: [
    { t: "om", p: "En un proyecto de IA, ¿qué conviene definir ANTES de construir?", o: ["El problema, la métrica de éxito y la línea base", "El color de la interfaz", "El nombre comercial", "Nada"], c: 0, e: "Sin métrica no sabes si funcionó.", lec: "20-2" },
    { t: "om", p: "Al presentar un proyecto de IA es importante mostrar…", o: ["Resultados medidos, límites y riesgos", "Solo lo que salió bien", "Promesas sin datos", "El código completo siempre"], c: 0, e: "Honestidad y evidencia.", lec: "20-6" }
  ],
  lecciones: [
    {
      id: "20-1", t: "Elegir tu proyecto", d: "Proyecto A (asistente para un abarrotes) o B (clasificador).", min: 25, k: "elegir proyecto opciones a b",
      preg: "¿Qué proyecto te permitiría demostrar todo lo que aprendiste y, además, te sirva en la vida real?",
      obj: ["Conocer las dos opciones de proyecto final.", "Elegir según tus intereses y recursos.", "Revisar la rúbrica antes de empezar."],
      txt: `El proyecto final integra el curso. Hay dos opciones; ambas se evalúan con la misma [rúbrica](#/proyecto).

## Proyecto A: asistente de IA para un abarrotes (o tu negocio)
Diseñas y pruebas un asistente que combina:
1. **Instrucciones** bien escritas (módulo 12).
2. **RAG** con el manual del negocio (módulo 13), probado en [L24](#/lab/L24).
3. **Agente** con herramientas y permisos para los pedidos (módulo 14), diseñado con la ficha y probado en [L25](#/lab/L25).
4. **Plan de implementación y costos** con ROI (módulo 19).
Ideal si te interesa **aplicar** la IA.

## Proyecto B: entrenar y evaluar un clasificador
Usas los laboratorios para entrenar y evaluar modelos:
1. Planteas un problema de clasificación (por ejemplo, ¿pagará el fiado?, ¿volverá el cliente?).
2. Entrenas un **árbol de decisión** ([L9](#/lab/L9)) y una **red pequeña** ([L12](#/lab/L12)).
3. Evalúas con **métricas** (módulo 4, [C1](#/calc/C1)) y revisas **sobreajuste**.
4. Analizas **sesgos** y riesgos (módulo 16).
Ideal si te interesa **entender** cómo funcionan los modelos.

## La rúbrica (5 criterios)
1. Problema y objetivo claros.
2. Aplicación correcta de los conceptos del curso.
3. Pruebas y evidencia.
4. Riesgos, ética y privacidad.
5. Comunicación de resultados.
Cada criterio tiene 4 niveles: inicial, en desarrollo, logrado, destacado.`,
      clave: "**Proyecto A**: asistente para un negocio (instrucciones + RAG + agente + plan). **Proyecto B**: entrenar y evaluar un clasificador (árbol + red + métricas + sesgos). Ambos con la misma **rúbrica de 5 criterios**.",
      ej: `**Elegir con criterios.**
1. ¿Tienes un negocio o conoces uno de cerca? → A te dará algo útil.
2. ¿Te interesa más entender los modelos por dentro? → B.
3. ¿Cuánto tiempo tienes? Ambos están pensados para unas 2 horas de trabajo guiado más tu práctica.
Doña Mary eligió A; su nieta, que estudia preparatoria, eligió B.`,
      real: "En cursos y programas de formación en IA, los proyectos aplicados con un problema real y evaluación honesta son la forma más común de demostrar competencias ante empleadores o clientes.",
      aba: "El proyecto A de Doña Mary será su asistente real: manual de la tienda, agente de pedidos con aprobación y plan de 3 meses.",
      mitos: ["«Un proyecto final debe ser complicado.» Debe ser claro, bien probado y honesto.", "«Si no programo, no puedo hacer un proyecto de IA.» Ambos proyectos se hacen con los laboratorios y herramientas del curso."],
      act: ["Elige tu proyecto (A o B) en la página [Proyecto final](#/proyecto) y escribe en una frase qué problema vas a resolver.", "Una buena frase tiene a quién ayuda y qué mejora: «Un asistente que responde las preguntas frecuentes de mi tienda y prepara los pedidos semanales» o «Un clasificador que estima si un cliente pagará su fiado y cuyo sesgo evaluaré»."],
      quiz: [
        { t: "om", p: "El proyecto A consiste en…", o: ["Un asistente para un negocio con instrucciones, RAG, agente y plan", "Entrenar una red gigante", "Escribir un libro", "Comprar una app"], c: 0, e: "Aplicación práctica." },
        { t: "om", p: "El proyecto B consiste en…", o: ["Entrenar y evaluar un clasificador con métricas y análisis de sesgos", "Un cartel publicitario", "Un video", "Nada"], c: 0, e: "Entender los modelos." },
        { t: "vf", p: "Ambos proyectos se evalúan con la misma rúbrica.", c: true, e: "5 criterios, 4 niveles." },
        { t: "om", p: "Un criterio de la rúbrica es…", o: ["Riesgos, ética y privacidad", "El número de colores", "La longitud del texto", "El precio"], c: 0, e: "Parte esencial del proyecto." },
        { t: "om", p: "Antes de empezar conviene…", o: ["Leer la rúbrica", "Ignorarla", "Esperar al final", "Copiar otro proyecto"], c: 0, e: "Saber cómo se evalúa." }
      ],
      res: ["Hay dos proyectos: A (asistente) y B (clasificador).", "A integra instrucciones, RAG, agente y plan.", "B integra entrenamiento, métricas, sobreajuste y sesgos.", "Ambos usan la misma rúbrica de 5 criterios.", "Elige según tus intereses y escribe tu problema en una frase."]
    },
    {
      id: "20-2", t: "Planear: objetivo, datos y medición", d: "Antes de construir, definir el éxito.", min: 30, k: "planear objetivo datos metrica linea base",
      preg: "¿Cómo sabrás, al final, si tu proyecto funcionó?",
      obj: ["Definir objetivo, datos, métrica y línea base.", "Escribir el plan de trabajo del proyecto.", "Anticipar riesgos."],
      txt: `## La ficha del proyecto
| Campo | Proyecto A (ejemplo) | Proyecto B (ejemplo) |
|---|---|---|
| **Problema** | Muchas preguntas repetidas y pedidos olvidados | Decidir el fiado sin criterio claro |
| **Usuarios** | Dueña, ayudante, clientes | Dueña |
| **Datos** | Manual de la tienda, inventario, ventas | Historial de 80 clientes (datos de ejemplo del laboratorio) |
| **Métrica de éxito** | 8 de 10 preguntas bien respondidas; 0 precios inventados; pedidos sin faltantes en 4 semanas | Acierto en clientes nuevos ≥ 70 %; diferencia entre grupos < 10 puntos |
| **Línea base** | Hoy: 1 h diaria en WhatsApp; 3 faltantes por semana | Regla actual: «fiar a quien lleve 6 meses» |
| **Riesgos** | Datos de clientes, respuestas inventadas, envíos sin permiso | Sobreajuste, sesgo, decisiones injustas |
| **Plan** | Semana 1 manual; semana 2 RAG; semana 3 agente; semana 4 plan y medición | Día 1 datos; día 2 árbol; día 3 red; día 4 métricas y sesgos |

## Consejos
- **Una métrica que puedas medir de verdad.**
- Compara contra la **línea base**: si tu solución no le gana a lo actual, no vale la pena.
- Escribe los riesgos **antes**, no después.
- Mantén el alcance pequeño: mejor algo pequeño y bien probado.`,
      clave: "Antes de construir, define **problema, usuarios, datos, métrica de éxito, línea base, riesgos y plan**. Si no le ganas a la línea base, no vale la pena. Mantén el alcance pequeño.",
      ej: `**Métrica bien y mal definida.**
1. Mal: «Que el asistente funcione bien». ¿Cómo lo mides?
2. Bien: «De 10 preguntas reales de clientes, responde bien al menos 8, y en las 2 que no están en el manual dice “no encontré esa información”».
3. Con esta métrica, al final sabrás con claridad si cumpliste.`,
      real: "Las metodologías de proyectos de datos (como CRISP-DM, ampliamente usada desde finales de los noventa) empiezan siempre por entender el negocio y definir criterios de éxito antes de modelar.",
      aba: "La línea base de Doña Mary: 3 faltantes por semana y 1 hora diaria en WhatsApp. Al final del proyecto podrá decir exactamente cuánto mejoró.",
      mitos: ["«La métrica se define al final, según lo que salió.» Eso es acomodar resultados.", "«Entre más grande el proyecto, mejor calificación.» La rúbrica premia claridad y evidencia."],
      act: ["Llena la ficha de tu proyecto con los 7 campos. Escribe la métrica de éxito con números.", "Revisa que la métrica se pueda medir con lo que tienes (laboratorios, preguntas de prueba, calculadoras) y que haya una línea base para comparar."],
      quiz: [
        { t: "om", p: "Una métrica de éxito bien definida es…", o: ["Medible con números concretos", "«Que funcione bien»", "Un color", "Opcional"], c: 0, e: "Ejemplo: 8 de 10 preguntas." },
        { t: "om", p: "La línea base sirve para…", o: ["Comparar tu solución con lo que hay hoy", "Decorar", "Nada", "Aumentar costos"], c: 0, e: "Si no le ganas, no vale la pena." },
        { t: "vf", p: "Los riesgos conviene escribirlos antes de construir.", c: true, e: "Así se diseñan defensas." },
        { t: "om", p: "Un alcance recomendado para el proyecto es…", o: ["Pequeño y bien probado", "Enorme y sin pruebas", "Indefinido", "Copiado"], c: 0, e: "Calidad sobre tamaño." },
        { t: "om", p: "Definir la métrica al final según lo que salió es…", o: ["Acomodar resultados", "Buena práctica", "Obligatorio", "Lo más honesto"], c: 0, e: "Hay que definirla antes." }
      ],
      res: ["Llena la ficha: problema, usuarios, datos, métrica, línea base, riesgos, plan.", "La métrica debe ser medible.", "Compara contra la línea base.", "Escribe los riesgos antes de construir.", "Mantén el alcance pequeño."]
    },
    {
      id: "20-3", t: "Proyecto A: asistente de IA para un abarrotes", d: "Instrucciones, RAG con su manual, agente con permisos y plan de costos.", min: 60, e: true, lab: "L25", k: "proyecto a asistente abarrotes instrucciones rag agente plan",
      preg: "¿Puedes construir, en una tarde, un asistente que conozca tu tienda, ayude con los pedidos y respete tus reglas?",
      obj: ["Integrar instrucciones, RAG y agente en un asistente.", "Probarlo con preguntas y casos reales.", "Documentar permisos, riesgos y costos."],
      txt: `Sigue estos pasos y guarda evidencias (capturas o notas) de cada uno.

## Paso 1: instrucciones (20 min)
Con [H1](#/lab/H1), escribe la instrucción del asistente: rol, tarea, tono, formato, restricciones («no inventes precios; si no sabes, dilo; quejas y pagos → la dueña»). Meta: 6 de 6.

## Paso 2: manual y RAG (30 min)
1. Escribe o mejora el manual del negocio (lección 19.9), con «lo que no vendemos».
2. Cárgalo en [L24](#/lab/L24).
3. Haz **10 preguntas** de prueba (2 sin respuesta). Anota aciertos y corrige el manual.

## Paso 3: agente de pedidos (30 min)
1. Llena la **ficha de diseño** (lección 14.9): meta, herramientas, permisos, confirmaciones, límites.
2. Prueba el [agente del abarrotes](#/lab/L25) con 3 inventarios distintos (normal, todo lleno, faltantes graves).
3. Revisa el registro y decide cuándo aprobar.
4. Prueba un ataque: ¿qué pasaría si un correo de proveedor tuviera una instrucción escondida? ([L26](#/lab/L26)). Explica tus defensas.

## Paso 4: plan e impacto (20 min)
1. Plan de 3 meses por fases (lección 19.10).
2. Calcula el ROI con [C8](#/calc/C8) y el tiempo ahorrado con [C9](#/calc/C9).

## Entregable
Un documento de 1–2 páginas con: instrucción final, resultados de las 10 preguntas, ficha del agente con permisos, resultado de las pruebas del agente, defensas contra inyección y plan con ROI.`,
      clave: "Proyecto A en 4 pasos: **instrucción** (H1) → **manual + RAG** probado con 10 preguntas (L24) → **agente** con ficha, permisos y pruebas, incluida una inyección (L25, L26) → **plan y ROI** (C8, C9).",
      ej: `**Resultados resumidos del proyecto de Doña Mary.**
1. Instrucción: 6/6 en H1.
2. RAG: 9/10 preguntas correctas; 2/2 «no encontré» en preguntas sin respuesta. Corregí la sección «Pagos».
3. Agente: con faltantes graves pidió a 3 proveedores; aprobé 2 y rechacé 1 por monto alto. Permisos: leer inventario, redactar; enviar solo con mi aprobación y solo a 4 proveedores.
4. Defensas: trata correos como datos, no da acceso a la lista de clientes, confirmación humana.
5. ROI: neto ≈ $1 800 al mes; recuperación < 1 mes.`,
      dentro: "Abajo está el agente del abarrotes (L25) para el paso 3. Cambia las existencias para probar los tres escenarios.",
      real: "Los equipos que implementan asistentes en empresas reales siguen pasos muy parecidos: instrucciones del sistema, documentos con RAG, herramientas con permisos limitados, pruebas (incluidas pruebas de ataque) y medición de impacto.",
      aba: "Este es exactamente el proyecto de Doña Mary. Al terminar, tenía un asistente listo para su ayudante y un plan para llevarlo a WhatsApp.",
      mitos: ["«Si el asistente responde bien una vez, está listo.» Hacen falta pruebas variadas y de ataque.", "«El agente puede tener todos los permisos para ser más útil.» Mínimo privilegio siempre."],
      act: ["Completa los 4 pasos y arma tu entregable de 1–2 páginas. Después autoevalúate en la página [Proyecto final](#/proyecto).", "Asegúrate de incluir números (aciertos, ROI), los permisos del agente y al menos una defensa contra inyección. Eso cubre los criterios de pruebas y de riesgos de la rúbrica."],
      quiz: [
        { t: "om", p: "En el proyecto A, el RAG se prueba con…", o: ["10 preguntas, incluidas algunas sin respuesta en el manual", "1 pregunta fácil", "Ninguna pregunta", "Solo preguntas inventadas por la IA"], c: 0, e: "Evalúa aciertos y honestidad." },
        { t: "om", p: "El permiso de «enviar mensaje» del agente debería ser…", o: ["Con aprobación humana y a destinatarios permitidos", "Libre para cualquier número", "Sin registro", "Compartido con todos"], c: 0, e: "Acción con efecto real." },
        { t: "vf", p: "El proyecto A incluye una prueba de cómo defenderse de una inyección de instrucciones.", c: true, e: "Paso 3." },
        { t: "om", p: "Para calcular el beneficio económico del asistente se usa…", o: ["La calculadora C8 (ROI)", "El tokenizador", "El laboratorio de difusión", "Nada"], c: 0, e: "Retorno de inversión." },
        { t: "om", p: "El entregable del proyecto A debe incluir…", o: ["Instrucción, resultados de pruebas, ficha del agente, defensas y plan con ROI", "Solo una captura bonita", "Solo el nombre del asistente", "Nada"], c: 0, e: "Evidencia completa." }
      ],
      res: ["Paso 1: instrucción completa con H1.", "Paso 2: manual + RAG probado con 10 preguntas.", "Paso 3: agente con ficha, permisos, pruebas y defensa contra inyección.", "Paso 4: plan de 3 meses y ROI.", "Entregable de 1–2 páginas con evidencia."]
    },
    {
      id: "20-4", t: "Proyecto B: entrenar y evaluar un clasificador", d: "Datos, entrenamiento, métricas y sesgos en el laboratorio.", min: 60, e: true, lab: "L9", k: "proyecto b clasificador entrenar evaluar metricas sesgo sobreajuste",
      preg: "¿Puedes demostrar, con números, qué tan bien funciona un modelo y a quién podría perjudicar?",
      obj: ["Entrenar modelos en los laboratorios y comparar.", "Evaluar con métricas y detectar sobreajuste.", "Analizar sesgos y proponer salvaguardas."],
      txt: `Sigue los pasos y guarda capturas o notas.

## Paso 1: el problema (10 min)
Usa el problema del fiado (laboratorio [L9](#/lab/L9)): predecir si un cliente pagará según meses como cliente y pagos tardíos. Escribe por qué importa y quién se afecta si el modelo se equivoca.

## Paso 2: árbol de decisión (20 min)
1. En L9, prueba profundidades 1 a 6.
2. Anota acierto en **entrenamiento** y en **clientes nuevos** para cada profundidad.
3. Elige la profundidad con mejor acierto en clientes nuevos y explica el sobreajuste que observas.
4. Copia el árbol elegido como reglas en texto: ¿son razonables?

## Paso 3: red neuronal (15 min)
En el [patio de redes](#/lab/L12), con los datos «círculo» y «espiral», prueba 1, 4 y 8 neuronas. Anota la pérdida y el acierto. Explica por qué una red necesita más neuronas para formas complejas y qué se pierde en explicabilidad frente al árbol.

## Paso 4: métricas (10 min)
Con la [matriz de confusión (L6)](#/lab/L6) o [C1](#/calc/C1), interpreta: en el fiado, ¿qué error es peor, negar crédito a quien sí pagaría (falso positivo de «no paga») o dar a quien no pagará? Elige la métrica a priorizar.

## Paso 5: sesgo (5 min + reflexión)
En [L29](#/lab/L29), mide los aciertos por grupo con 5 % y 50 % del grupo B. Propón 3 salvaguardas para un sistema de fiado real.

## Entregable
1–2 páginas: tabla de profundidades, árbol elegido, resultados de la red, métrica elegida y por qué, análisis de sesgo y salvaguardas.`,
      clave: "Proyecto B: **árbol** con varias profundidades (sobreajuste) → **red** con distintas neuronas → **métricas** según el costo del error → **sesgo por grupo** y salvaguardas. Todo con números y capturas.",
      ej: `**Tabla de resultados con los datos del laboratorio.**
| Profundidad | Entrenamiento | Clientes nuevos |
|---|---|---|
| 1 | 75 % | 69 % |
| 2 | 81 % | 73 % |
| 3 | 83 % | 64 % |
| 6 | 90 % | 68 % |
Elección: profundidad 2. Con 6, memoriza (sobreajuste). Métrica priorizada: precisión de la alerta «no paga», para no negar crédito injustamente. Salvaguardas: revisión humana, explicación de la decisión, revisión por grupos cada 3 meses.`,
      dentro: "Abajo está el árbol de decisión (L9) para el paso 2. Cambia la profundidad y anota los dos porcentajes.",
      real: "Las evaluaciones de modelos de riesgo en bancos y aseguradoras incluyen exactamente estos elementos: comparación de modelos, pruebas fuera de muestra, elección de métricas según el costo del error y análisis de impacto por grupos.",
      aba: "La nieta de Doña Mary hizo el proyecto B y concluyó que un modelo de fiado podría ayudar a ordenar casos, pero que la decisión debe seguir siendo de su abuela, con reglas claras y revisión.",
      mitos: ["«El modelo con más acierto en entrenamiento es el mejor.» Importa el acierto con datos nuevos.", "«Si el acierto total es alto, el modelo es justo.» Hay que medir por grupo."],
      act: ["Completa los 5 pasos y arma tu entregable. Después autoevalúate en la página [Proyecto final](#/proyecto).", "La parte más valiosa es la interpretación: por qué eliges cierta profundidad, por qué priorizas una métrica y qué salvaguardas propones. Los números solos no bastan."],
      quiz: [
        { t: "om", p: "Para elegir la profundidad del árbol se usa…", o: ["El acierto en clientes nuevos", "El acierto en entrenamiento", "La profundidad máxima siempre", "El color del árbol"], c: 0, e: "Generalización." },
        { t: "om", p: "Si el acierto en entrenamiento es 90 % y en clientes nuevos 68 %, hay…", o: ["Sobreajuste", "Subajuste", "Un modelo perfecto", "Fuga de datos segura"], c: 0, e: "Gran diferencia." },
        { t: "vf", p: "Una red neuronal suele ser más difícil de explicar que un árbol pequeño.", c: true, e: "Compromiso entre capacidad y explicabilidad." },
        { t: "om", p: "En el fiado, priorizar la precisión de la alerta «no paga» busca…", o: ["No negar crédito injustamente", "Dar crédito a todos", "Ignorar errores", "Gastar menos"], c: 0, e: "Costo del falso positivo." },
        { t: "om", p: "Una salvaguarda razonable para un sistema de fiado es…", o: ["Revisión humana y medición por grupos", "Decisión automática sin apelación", "Ocultar el modelo", "No medir nada"], c: 0, e: "Ética aplicada." }
      ],
      res: ["Paso 1: plantear el problema y su impacto.", "Paso 2: árbol con varias profundidades; elegir por datos nuevos.", "Paso 3: red con distintas neuronas; capacidad vs. explicabilidad.", "Paso 4: métrica según el costo del error.", "Paso 5: sesgo por grupo y salvaguardas."]
    },
    {
      id: "20-5", t: "Evaluar y mejorar", d: "Revisar con la rúbrica e iterar.", min: 40, k: "evaluar mejorar rubrica iterar retroalimentacion",
      preg: "Tu proyecto ya funciona. ¿Cómo lo haces mejor en una hora?",
      obj: ["Autoevaluar el proyecto con la rúbrica.", "Identificar la mejora de mayor impacto.", "Iterar con evidencia."],
      txt: `## Autoevaluación con la rúbrica
Ve a [Proyecto final](#/proyecto) y marca tu nivel en cada criterio. Sé honesto: el objetivo es aprender.

| Criterio | Pregunta clave |
|---|---|
| 1. Problema y objetivo | ¿Está claro el problema, a quién ayuda y cuál es la métrica de éxito? |
| 2. Conceptos del curso | ¿Usaste correctamente RAG, agentes o entrenamiento y métricas? |
| 3. Pruebas y evidencia | ¿Hay números, comparación con la línea base y casos difíciles? |
| 4. Riesgos, ética y privacidad | ¿Identificaste riesgos y propusiste defensas concretas? |
| 5. Comunicación | ¿Alguien que no hizo el curso entendería tus resultados? |

## Encuentra la mejora de mayor impacto
Elige **el criterio con nivel más bajo** y haz **una** mejora concreta:
- Nivel bajo en pruebas → agrega 5 casos difíciles.
- Nivel bajo en riesgos → escribe la «tríada peligrosa» de tu agente o el análisis por grupo.
- Nivel bajo en comunicación → resume en 5 líneas con números.

## Pide retroalimentación
- A una persona: «¿Qué no se entiende?».
- A un chatbot: «Revisa este informe con estos 5 criterios y dime el punto más débil» (sin datos sensibles). Toma sus comentarios como sugerencias, no como verdad.

## Itera
Vuelve a medir después de la mejora. Si subiste un nivel en un criterio, anótalo como evidencia.`,
      clave: "Autoevalúate con los **5 criterios**, ataca **el más débil** con una mejora concreta, pide retroalimentación (persona y chatbot) y **vuelve a medir**.",
      ej: `**Mejora del proyecto de Doña Mary.**
1. Autoevaluación: pruebas = «en desarrollo» (solo 10 preguntas fáciles).
2. Mejora: agregó 6 preguntas difíciles (sinónimos, preguntas con dos temas, preguntas fuera del manual).
3. Resultado: 13/16 correctas; descubrió que «¿fían?» no encontraba «fiado» y agregó el sinónimo.
4. Nueva autoevaluación: pruebas = «logrado».`,
      real: "Las revisiones por pares y las rúbricas son prácticas estándar en educación y en equipos profesionales para mejorar trabajos de forma objetiva antes de presentarlos.",
      aba: "Su sobrino leyó el informe de Doña Mary y le dijo que no se entendía el ROI. Ella agregó una tabla simple de antes y después.",
      mitos: ["«Si funciona, ya no hay que mejorar nada.» Siempre hay un criterio más débil.", "«La retroalimentación del chatbot es la calificación final.» Es una sugerencia."],
      act: ["Autoevalúate en la página Proyecto final, elige el criterio más bajo y haz una mejora concreta. Vuelve a autoevaluarte y anota el cambio.", "Un buen cierre muestra la mejora con evidencia: «antes 9/10, ahora 13/16 en pruebas más difíciles», «agregué defensas contra inyección», etc."],
      quiz: [
        { t: "om", p: "La mejora de mayor impacto suele estar en…", o: ["El criterio con nivel más bajo", "El criterio más alto", "El color del documento", "Ninguno"], c: 0, e: "Ataca la debilidad." },
        { t: "om", p: "Un ejemplo de evidencia en el criterio de pruebas es…", o: ["Resultados numéricos con casos difíciles", "«Funciona bien»", "Una opinión", "Un emoji"], c: 0, e: "Números y casos." },
        { t: "vf", p: "La retroalimentación de un chatbot debe tomarse como sugerencia, no como verdad.", c: true, e: "Puede equivocarse." },
        { t: "om", p: "Después de una mejora conviene…", o: ["Volver a medir", "No revisar", "Borrar todo", "Cambiar de proyecto"], c: 0, e: "Iterar con evidencia." },
        { t: "om", p: "El criterio de comunicación pregunta si…", o: ["Alguien que no hizo el curso entendería tus resultados", "El texto es largo", "Hay muchos colores", "Usaste inglés"], c: 0, e: "Claridad." }
      ],
      res: ["Autoevalúate con los 5 criterios.", "Mejora el criterio más débil con una acción concreta.", "Pide retroalimentación a personas y, con cuidado, a un chatbot.", "Vuelve a medir después de mejorar.", "Registra la mejora como evidencia."]
    },
    {
      id: "20-6", t: "Presentar tu proyecto", d: "Comunicar resultados con honestidad.", min: 30, k: "presentar comunicar resultados honestidad cierre curso",
      preg: "Si tuvieras 3 minutos para contar tu proyecto, ¿qué dirías?",
      obj: ["Presentar el proyecto de forma clara y honesta.", "Reflexionar sobre lo aprendido en el curso.", "Planear los siguientes pasos."],
      txt: `## Estructura de 3 minutos
1. **Problema** (30 s): qué dolía y a quién.
2. **Solución** (60 s): qué construiste y cómo funciona (instrucciones, RAG, agente o modelo).
3. **Resultados** (45 s): números comparados con la línea base.
4. **Límites y riesgos** (30 s): qué no hace bien y cómo lo cuidas.
5. **Siguiente paso** (15 s): qué harás después.

## Honestidad
- Muestra también lo que **no** funcionó.
- No exageres: «redujo los faltantes de 3 a 1 por semana en 4 semanas» es mejor que «revolucionó la tienda».
- Di qué parte hizo la IA y cuál hiciste tú.

## Reflexión final del curso
Vuelve a tus **tres preguntas** de la lección 0.1 (en [Mi progreso](#/progreso)) y respóndelas con lo que sabes ahora. Revisa también tu lista de mitos de la lección 0.3.

## Después del curso
1. Presenta el [examen final](#/examen-final) y obtén tu [certificado](#/certificado).
2. Revisa tu plan de habilidades (lección 17.4) y tu kit personal (lección 18.8).
3. Mantente al día con pocas fuentes (lección 17.7).
4. Enseña a alguien más: explicar es la mejor forma de consolidar lo aprendido.`,
      clave: "Presenta en **3 minutos**: problema, solución, resultados con números, límites y riesgos, siguiente paso. Sé **honesto** con lo que no funcionó. Cierra respondiendo tus **tres preguntas** iniciales.",
      ej: `**Presentación de Doña Mary (resumen).**
«Mi tienda perdía ventas cada fin de semana por faltantes y yo pasaba una hora diaria en WhatsApp. Armé un manual para un asistente con RAG, un agente que calcula pedidos y me pide permiso antes de enviarlos, y respuestas rápidas. En 4 semanas, los faltantes bajaron de 3 a 1 por semana y gano unos 35 minutos diarios. El asistente a veces no entiende palabras muy locales y nunca toca la libreta del fiado. Siguiente paso: probarlo con mi ayudante en la tarde.»`,
      real: "Comunicar resultados de forma clara, con números y límites, es una de las habilidades más valoradas en proyectos de datos e IA, porque las decisiones las toman personas que no siempre conocen la técnica.",
      aba: "Doña Mary presentó su proyecto en la reunión de comerciantes de su colonia. Tres vecinos le pidieron ayuda para hacer algo parecido.",
      mitos: ["«Mostrar los límites hace ver mal el proyecto.» Da credibilidad.", "«El curso termina con el certificado.» Aprender sobre IA es continuo."],
      act: ["Graba o escribe tu presentación de 3 minutos con la estructura de la lección. Después responde tus tres preguntas de la lección 0.1 en Mi progreso.", "Compara tus respuestas de hoy con lo que pensabas al empezar. Ese cambio es la mejor medida de lo que aprendiste. Luego presenta el examen final."],
      quiz: [
        { t: "ord", p: "Ordena la estructura de la presentación.", o: ["Problema", "Solución", "Resultados con números", "Límites y riesgos", "Siguiente paso"], e: "3 minutos claros." },
        { t: "om", p: "Una forma honesta de comunicar resultados es…", o: ["«Los faltantes bajaron de 3 a 1 por semana en 4 semanas»", "«Revolucionó todo»", "«Funciona perfecto siempre»", "No dar números"], c: 0, e: "Concreto y medible." },
        { t: "vf", p: "Mostrar lo que no funcionó da credibilidad a un proyecto.", c: true, e: "Honestidad." },
        { t: "om", p: "Al terminar el curso conviene…", o: ["Responder tus tres preguntas iniciales y presentar el examen final", "Olvidar todo", "No volver a usar la IA", "Comprar todas las apps"], c: 0, e: "Cierre y consolidación." },
        { t: "om", p: "Una buena forma de consolidar lo aprendido es…", o: ["Enseñárselo a alguien más", "No hablar del tema", "Memorizar el glosario", "Nada"], c: 0, e: "Explicar fija el aprendizaje." }
      ],
      res: ["Presenta en 3 minutos: problema, solución, resultados, límites, siguiente paso.", "Usa números y compara con la línea base.", "Sé honesto con lo que no funcionó.", "Responde tus tres preguntas iniciales.", "Presenta el examen final y sigue aprendiendo."]
    }
  ]
});
