// M19. IA en un negocio: el caso del abarrotes
registrarModulo({
  id: "m19", n: 19, nivel: 6, titulo: "IA en un negocio: el caso del abarrotes", quizMin: 30, quizN: 20,
  objetivo: "Diagnosticar un negocio pequeño y aplicar la IA a inventario, ventas, atención, precios y cobranza con un plan de costos.",
  clave: "abarrotes tienda negocio pequeno inventario pedidos pronostico ventas precios margen whatsapp promociones fiado cobranza proveedores asistente plan implementacion",
  labs: ["L30", "L24"], calcs: ["C5", "C6", "C7", "C8"],
  actividades: ["Haz el diagnóstico de tu negocio (o del abarrotes de ejemplo) con la tabla de la lección 19.1.", "Compara en el [simulador del abarrotes](#/lab/L30) pedir «a ojo» contra pedir con pronóstico.", "Calcula el punto de reorden ([C5](#/calc/C5)), el pronóstico ([C6](#/calc/C6)), los precios ([C7](#/calc/C7)) y el retorno de inversión ([C8](#/calc/C8)) de tu plan."],
  extra: [
    { t: "om", p: "En un abarrotes, ¿cuál suele ser el primer paso antes de usar IA?", o: ["Registrar ventas e inventario de forma ordenada", "Comprar un robot", "Contratar un programador", "Cambiar de local"], c: 0, e: "Sin datos ordenados, la IA ayuda poco.", lec: "19-1" },
    { t: "ord", p: "Ordena el plan de implementación de IA en la tienda.", o: ["Diagnóstico: dónde duele", "Ordenar datos (ventas, inventario, clientes)", "Piloto pequeño de 1 mes con una tarea", "Medir resultados", "Ampliar a otras tareas"], e: "Empezar pequeño y medir.", lec: "19-10" }
  ],
  lecciones: [
    {
      id: "19-1", t: "Diagnóstico: ¿dónde duele el negocio?", d: "Tiempo perdido, faltantes y mermas.", min: 35, e: true, k: "diagnostico negocio problemas prioridades abarrotes",
      preg: "Si pudieras quitarte un dolor de cabeza de tu negocio con IA, ¿cuál sería?",
      obj: ["Hacer un diagnóstico de problemas del negocio.", "Priorizar dónde aplicar IA primero.", "Distinguir problemas que se resuelven con IA de los que no."],
      txt: `Antes de buscar herramientas, hay que saber **qué problema** se quiere resolver.

## Tabla de diagnóstico
Califica cada área de 1 (sin problema) a 5 (duele mucho) y estima el tiempo o dinero que se pierde:

| Área | Síntomas típicos | ¿IA puede ayudar? |
|---|---|---|
| Inventario | Faltantes, sobrantes, mercancía caducada | Sí: alertas, pronóstico |
| Pedidos | Se olvida pedir, se pide de más | Sí: cálculo de pedidos, recordatorios |
| Precios | Márgenes desconocidos, precios desactualizados | Sí, con hoja de cálculo |
| Atención por WhatsApp | Muchos mensajes repetidos | Sí: plantillas, asistente |
| Promociones | Pocas ideas, carteles feos | Sí: textos e imágenes |
| Fiado | Se pierde el control, cobrar da pena | Sí: registro y recordatorios amables |
| Proveedores | Comparar precios, negociar | Sí: comparar, redactar |
| Robo, seguridad | Pérdidas inexplicables | Parcial (y con cuidado ético) |
| Ubicación, competencia | Pocas ventas por zona | Poco: decisiones de negocio |

## Priorizar
Elige **una o dos** áreas con: mucho dolor + solución sencilla + datos disponibles. No intentes todo a la vez.

## Lo que la IA no resuelve
Mala ubicación, mal trato al cliente, falta de capital o problemas familiares. La IA es una herramienta, no un plan de negocio.`,
      clave: "Empieza por un **diagnóstico**: dónde se pierde tiempo o dinero. Prioriza **1–2 áreas** con mucho dolor, solución sencilla y datos disponibles. La IA no arregla problemas de fondo del negocio.",
      ej: `**Diagnóstico de Doña Mary.**
| Área | Dolor | Pérdida estimada |
|---|---|---|
| Inventario | 5 | Faltantes de refresco y pan cada fin de semana (~$1 500/mes en ventas perdidas) |
| WhatsApp | 4 | 1 h diaria contestando lo mismo |
| Fiado | 4 | ~$2 000 atrasados |
| Promociones | 2 | — |
Prioridades: 1) inventario y pedidos; 2) WhatsApp. El fiado, en el mes 3.`,
      real: "Estudios sobre pequeños negocios en América Latina muestran que la mayoría lleva registros informales o en papel; la digitalización básica (registrar ventas e inventario) suele ser el primer paso con más impacto, antes de cualquier herramienta avanzada.",
      aba: "El diagnóstico le mostró a Doña Mary que su mayor pérdida no era el robo, como creía, sino los faltantes en fin de semana.",
      mitos: ["«La IA arregla cualquier negocio.» Ayuda con tareas; no reemplaza un buen modelo de negocio.", "«Hay que aplicar IA en todo a la vez.» Mejor una o dos áreas, bien hechas."],
      act: ["Llena la tabla de diagnóstico para tu negocio (o uno que conozcas). Elige 2 prioridades y escribe por qué.", "Si no tienes negocio, usa el de un familiar o el abarrotes de ejemplo. Lo importante es estimar pérdidas en tiempo o dinero para elegir con criterio."],
      quiz: [
        { t: "om", p: "El primer paso para usar IA en un negocio es…", o: ["Diagnosticar qué problema resolver", "Comprar la herramienta más cara", "Contratar publicidad", "Cambiar el logo"], c: 0, e: "Problema antes que herramienta." },
        { t: "om", p: "Para priorizar conviene elegir áreas con…", o: ["Mucho dolor, solución sencilla y datos disponibles", "Poco dolor", "Problemas imposibles", "Ningún dato"], c: 0, e: "Impacto rápido." },
        { t: "vf", p: "La IA puede resolver una mala ubicación del local.", c: false, e: "Es una decisión de negocio, no una tarea." },
        { t: "om", p: "En el ejemplo, la mayor pérdida de Doña Mary era…", o: ["Faltantes de fin de semana", "Robo", "La luz", "El logo"], c: 0, e: "El diagnóstico cambió su idea." },
        { t: "om", p: "¿Cuántas áreas conviene atacar al principio?", o: ["Una o dos", "Todas", "Ninguna", "Diez"], c: 0, e: "Enfoque." }
      ],
      res: ["Diagnostica antes de elegir herramientas.", "Estima pérdidas de tiempo y dinero por área.", "Prioriza 1–2 áreas con dolor, solución sencilla y datos.", "La IA no arregla problemas de fondo.", "El diagnóstico puede sorprenderte."]
    },
    {
      id: "19-2", t: "Inventario y pedidos", d: "Hoja de cálculo más IA; punto de reorden.", min: 45, e: true, k: "inventario pedidos punto de reorden existencias hoja de calculo",
      preg: "¿Cuándo pedir refresco para no quedarte sin él el sábado, ni con 10 cajas que no vendes?",
      obj: ["Organizar el inventario en una hoja de cálculo.", "Calcular el punto de reorden y la cantidad a pedir.", "Usar la IA para crear fórmulas y alertas."],
      txt: `## Paso 1: la hoja de inventario
Una fila por producto, con columnas:

| Producto | Existencias | Venta diaria promedio | Días de entrega | Stock de seguridad | Punto de reorden | ¿Pedir? |
|---|---|---|---|---|---|---|

No hace falta un sistema caro: una hoja de cálculo en el celular basta.

## Paso 2: el punto de reorden
> Punto de reorden = venta diaria × días que tarda el proveedor + stock de seguridad

Cuando las existencias bajan de ese número, **toca pedir** (calculadora [C5](#/calc/C5)).

## Paso 3: cuánto pedir
> Cantidad ≈ venta diaria × días que quieres cubrir + punto de reorden − existencias

Para **perecederos** (leche, pan), cubre menos días; para **no perecederos** (jabón, aceite), puedes cubrir más, si tienes espacio y dinero.

## Paso 4: la IA como ayudante
- Pide que te **escriba las fórmulas**: «En la hoja, la columna B es existencias, C venta diaria, D días de entrega, E seguridad. Escribe la fórmula para F (punto de reorden) y G (dice PEDIR si B < F)».
- Pide **formato condicional**: que la fila se pinte de rojo si hay que pedir.
- Cada semana, pega la tabla (sin datos sensibles) y pide «arma la lista de pedidos por proveedor».

## Stock de seguridad
Cubre la **incertidumbre**: ventas más altas de lo normal o proveedor que se retrasa. Más variabilidad = más seguridad (lección 3.5).`,
      clave: "Ordena el inventario en una **hoja de cálculo**. **Punto de reorden = venta diaria × días de entrega + seguridad**. Pide cuando bajes de ahí. La IA te ayuda a escribir fórmulas, alertas y la lista de pedidos.",
      ej: `**Refresco de cola 600 ml.**
1. Venta diaria: 14. Entrega: 2 días. Seguridad: 14 (un día extra).
2. Punto de reorden = 14 × 2 + 14 = **42**.
3. Existencias: 18 → 18 < 42 → **pedir**.
4. Cubrir 7 días: 14 × 7 + 42 − 18 = 122 → pedir **5 cajas de 24** (120).
5. Fórmula en la hoja: =SI(B2<F2;"PEDIR";"") en la columna G.`,
      dentro: "El agente del laboratorio [L25](#/lab/L25) aplica exactamente esta fórmula para armar los pedidos y pide tu permiso antes de enviarlos.",
      real: "Muchas aplicaciones de punto de venta para tiendas pequeñas en América Latina incluyen ya alertas de existencias mínimas; el principio es el mismo punto de reorden, calculado con las ventas registradas.",
      aba: "Con la hoja y el punto de reorden, Doña Mary dejó de quedarse sin refresco los sábados. La IA le escribió las fórmulas; ella actualiza existencias cada noche en 10 minutos.",
      mitos: ["«Necesito un software caro para el inventario.» Una hoja de cálculo bien hecha basta para empezar.", "«Pedir mucho siempre es más seguro.» Inmoviliza dinero y aumenta la merma en perecederos."],
      act: ["Crea la hoja de inventario con 10 productos reales o de ejemplo. Pide a un chatbot las fórmulas de punto de reorden y de la alerta «PEDIR». Comprueba con la calculadora C5.", "Revisa que la fórmula coincida con la calculadora en 2 productos. Si no coincide, la columna de la fórmula está mal referida: corrígela."],
      quiz: [
        { t: "om", p: "Con venta diaria 10, entrega 3 días y seguridad 5, el punto de reorden es…", o: ["35", "15", "30", "50"], c: 0, e: "10 × 3 + 5 = 35." },
        { t: "om", p: "El stock de seguridad sirve para…", o: ["Cubrir ventas altas o retrasos del proveedor", "Adornar el anaquel", "Pagar menos", "Nada"], c: 0, e: "Incertidumbre." },
        { t: "vf", p: "Para productos perecederos conviene cubrir menos días por pedido.", c: true, e: "Para evitar merma." },
        { t: "om", p: "La IA puede ayudar con el inventario…", o: ["Escribiendo fórmulas y armando la lista de pedidos", "Contando físicamente los productos", "Pagando al proveedor sin permiso", "Nada"], c: 0, e: "Apoyo con la hoja." },
        { t: "om", p: "Si las existencias son mayores que el punto de reorden…", o: ["Todavía no hay que pedir", "Hay que pedir el doble", "Hay que cerrar", "Hay que bajar el precio"], c: 0, e: "Aún hay suficiente." }
      ],
      res: ["Organiza el inventario en una hoja de cálculo.", "Punto de reorden = venta diaria × días de entrega + seguridad.", "Cantidad según días a cubrir; menos para perecederos.", "La IA escribe fórmulas, alertas y listas de pedido.", "Pedir de más inmoviliza dinero y aumenta la merma."]
    },
    {
      id: "19-3", t: "Pronóstico de ventas simple", d: "Promedio móvil, días de la semana y quincenas.", min: 45, e: true, lab: "L30", k: "pronostico ventas promedio movil quincena temporada demanda",
      preg: "¿Cuánto pan vas a vender este sábado? ¿Lo puedes estimar mejor que «a ojo»?",
      obj: ["Calcular un pronóstico con promedio móvil.", "Ajustar por día de la semana y quincena.", "Medir el error del pronóstico."],
      txt: `## Por qué pronosticar
El punto de reorden usa la «venta diaria promedio». Un mejor pronóstico = pedidos más precisos = menos faltantes y menos merma.

## Método 1: promedio móvil
Promedio de los últimos n días (calculadora [C6](#/calc/C6)).
- n = 7 suaviza el efecto del fin de semana.
- Responde a cambios recientes.

## Método 2: por día de la semana
Promedio de los últimos 4 sábados para pronosticar el sábado. Captura que el sábado se vende más que el martes.

## Método 3: ajuste por eventos
Multiplica por un factor en días especiales: quincena (× 1,3), fiestas del pueblo, calor (+ refrescos), lluvia (− ventas). Aprende los factores de tus propios datos.

## Medir el error
Compara pronóstico y venta real cada día. El **error absoluto medio** dice cuántas piezas te equivocas en promedio. Úsalo para el **stock de seguridad**.

## ¿Y la IA?
- Un chatbot puede **calcular** estos promedios si le pegas tus ventas (verifica las cuentas) o escribirte las fórmulas.
- Para pocos productos y datos, estos métodos simples **suelen funcionar tan bien** como modelos complejos.
- Con muchos productos y años de datos, se pueden usar modelos de aprendizaje automático (regresión o boosting con día, quincena, clima).`,
      clave: "Pronostica con **promedio móvil**, **por día de la semana** y con **ajustes por eventos** (quincena, clima). **Mide el error** y úsalo para la seguridad. Con pocos datos, lo simple funciona tan bien como lo complejo.",
      ej: `**Pronóstico de pan para el sábado.**
1. Últimos 4 sábados: 58, 62, 55, 65 → promedio = 240 / 4 = **60**.
2. Este sábado es quincena: factor 1,2 → 60 × 1,2 = **72**.
3. Error medio de los sábados pasados: ±5 → pedir 72 + 5 = **77** panes.
4. Comparar con «a ojo» (siempre 60): en quincena faltarían 12.`,
      dentro: "En el simulador de abajo (L30) compara 30 días pidiendo «a ojo» contra pedir con pronóstico de promedio móvil. Mira ventas perdidas, merma y ganancia.",
      real: "Las cadenas de autoservicio usan pronósticos por tienda, producto y día con modelos de aprendizaje automático; los principios básicos (estacionalidad semanal, eventos, error medido) son los mismos que una tienda pequeña puede aplicar en una hoja de cálculo.",
      aba: "Doña Mary descubrió con sus datos que en quincena vende 30 % más refresco y 20 % más pan. Ahora aplica esos factores a su pedido.",
      mitos: ["«Pronosticar requiere IA avanzada.» Un promedio por día de la semana ya mejora mucho.", "«Un buen pronóstico nunca se equivoca.» Siempre hay error; lo importante es medirlo."],
      act: ["Usa la calculadora C6 con 14 días de ventas reales o de ejemplo. Luego prueba en el simulador L30 distintas configuraciones y anota cuál da más ganancia con leche y con refresco.", "Con leche (perecedera) gana quien pide cantidades moderadas y frecuentes; con refresco (no perecedero) pedir más reduce ventas perdidas. El mejor método depende del producto."],
      quiz: [
        { t: "om", p: "Ventas de los últimos 4 sábados: 40, 44, 46, 50. Promedio:", o: ["45", "40", "50", "180"], c: 0, e: "180 / 4 = 45." },
        { t: "om", p: "El promedio móvil de 7 días…", o: ["Suaviza el efecto del fin de semana", "Ignora todos los datos", "Solo usa el día de hoy", "Es imposible de calcular"], c: 0, e: "Promedia una semana completa." },
        { t: "vf", p: "Con pocos productos y datos, los métodos simples suelen funcionar casi tan bien como los complejos.", c: true, e: "Empieza simple." },
        { t: "om", p: "El error medio del pronóstico sirve para…", o: ["Definir el stock de seguridad", "Cambiar el logo", "Nada", "Subir precios"], c: 0, e: "Cubre la incertidumbre." },
        { t: "om", p: "Un factor de quincena de 1,3 sobre un pronóstico de 50 da…", o: ["65", "53", "80", "50"], c: 0, e: "50 × 1,3 = 65." }
      ],
      res: ["Un buen pronóstico mejora pedidos.", "Promedio móvil y promedio por día de la semana.", "Ajusta por quincena, clima y eventos.", "Mide el error y úsalo para la seguridad.", "Lo simple suele bastar en una tienda pequeña."]
    },
    {
      id: "19-4", t: "Precios y márgenes", d: "Margen, competencia y redondeo.", min: 40, k: "precios margen ganancia costo markup redondeo competencia",
      preg: "¿Sabes cuánto ganas realmente en cada refresco, después de lo que te cuesta?",
      obj: ["Calcular margen y precio de venta.", "Distinguir margen sobre precio y sobre costo.", "Usar la IA para revisar precios de toda la lista."],
      txt: `## Conceptos
- **Costo**: lo que pagas por pieza (incluye flete si aplica).
- **Ganancia por pieza** = precio − costo.
- **Margen sobre el precio** = ganancia / precio.
- **Sobreprecio sobre el costo** (markup) = ganancia / costo.

Un sobreprecio de 25 % **no** es un margen de 25 %: costo $20, +25 % = $25; margen = 5/25 = **20 %**.

## Calcular el precio con un margen deseado
> Precio = costo ÷ (1 − margen)

Costo $18,50 con margen 20 %: 18,50 / 0,80 = $23,13 → redondeado a $23,50 (calculadora [C7](#/calc/C7)).

## Factores además de la fórmula
- **Competencia**: el precio del supermercado y de otras tiendas.
- **Conveniencia**: el cliente paga algo más por cercanía y horario.
- **Productos «gancho»**: algunos con margen bajo atraen clientes (tortilla, huevo).
- **Precios redondos**: facilitan el cambio.

## La IA como ayudante
- Pega tu lista de **costos** (sin datos sensibles) y pide: «calcula precio con 20 % de margen, redondea a 50 centavos hacia arriba y marca los que quedan por encima de [precio de referencia]».
- **Verifica** varias filas con la calculadora: los chatbots pueden equivocarse en aritmética.
- Mejor aún: pide la **fórmula** para la hoja de cálculo, que no se equivoca.

## Revisión periódica
Los costos de proveedores suben. Revisa márgenes cada mes o cuando cambia una factura.`,
      clave: "**Precio = costo ÷ (1 − margen)**. Margen sobre precio ≠ sobreprecio sobre costo. Considera competencia y productos gancho. Usa la IA para fórmulas y revisiones, y **verifica la aritmética**.",
      ej: `**Revisar 3 productos con margen objetivo de 20 %.**
| Producto | Costo | Precio actual | Margen actual | Precio sugerido |
|---|---|---|---|---|
| Refresco | $11 | $18 | 38,9 % | Se mantiene (precio de mercado) |
| Aceite 1 L | $38 | $44 | 13,6 % | $47,50 |
| Jabón | $9 | $12 | 25 % | Se mantiene |
El aceite estaba por debajo del margen: con la subida del proveedor, Doña Mary perdía dinero sin saberlo.`,
      real: "Las tiendas de barrio suelen trabajar con márgenes brutos moderados y compensan con volumen, cercanía y servicios (recargas, pagos de servicios). Revisar márgenes producto por producto es una de las prácticas de gestión que más impacto tiene.",
      aba: "Con la revisión de precios, Doña Mary encontró 12 productos con margen menor al 10 %. Ajustó 8 y dejó 4 como productos gancho.",
      mitos: ["«Sumar 20 % al costo es ganar 20 % del precio.» El margen sobre el precio es menor.", "«El chatbot calcula siempre bien.» Verifica o usa fórmulas en la hoja."],
      act: ["Toma 10 productos con su costo y precio actual. Calcula el margen de cada uno con C7 o con una fórmula. Marca los que estén debajo de tu margen objetivo.", "Decide para cada uno: subir precio, negociar costo o mantenerlo como gancho. Lo importante es decidir con números, no a ciegas."],
      quiz: [
        { t: "om", p: "Costo $40 y margen deseado 20 %. El precio es…", o: ["$50", "$48", "$60", "$44"], c: 0, e: "40 / 0,8 = 50." },
        { t: "om", p: "Costo $20 y precio $25: el margen sobre el precio es…", o: ["20 %", "25 %", "5 %", "50 %"], c: 0, e: "5 / 25 = 20 %." },
        { t: "vf", p: "Un sobreprecio de 25 % sobre el costo equivale a un margen de 25 % sobre el precio.", c: false, e: "El margen es menor (20 %)." },
        { t: "om", p: "Un «producto gancho» es…", o: ["Un producto con margen bajo que atrae clientes", "Un producto caro", "Un producto caducado", "Un gancho de ropa"], c: 0, e: "Atrae visitas." },
        { t: "om", p: "Para evitar errores de cálculo del chatbot conviene…", o: ["Pedir la fórmula y usarla en la hoja de cálculo", "Confiar siempre", "No calcular", "Redondear a ojo"], c: 0, e: "La hoja no se equivoca en aritmética." }
      ],
      res: ["Margen = ganancia / precio; sobreprecio = ganancia / costo.", "Precio = costo ÷ (1 − margen).", "Considera competencia, conveniencia y productos gancho.", "Usa la IA para fórmulas y revisiones; verifica.", "Revisa márgenes cuando suben los costos."]
    },
    {
      id: "19-5", t: "WhatsApp y atención al cliente", d: "Respuestas, pedidos y catálogo.", min: 40, e: true, k: "whatsapp atencion clientes respuestas rapidas catalogo pedidos asistente",
      preg: "Si contestas 60 mensajes al día y la mitad preguntan lo mismo, ¿cómo te ayuda la IA sin perder el trato cercano?",
      obj: ["Organizar la atención por WhatsApp.", "Crear respuestas rápidas y un catálogo con IA.", "Decidir cuándo usar un asistente automático."],
      txt: `## Nivel 1: respuestas rápidas (sin automatizar)
- Las apps de mensajería para negocios permiten **respuestas rápidas**, **mensaje de ausencia** y **catálogo**.
- Usa la IA para **redactar** esas respuestas: horario, entregas, formas de pago, ubicación.
- Tú sigues contestando, pero en segundos.

## Nivel 2: clasificar y priorizar
Pega los mensajes de la mañana (sin teléfonos) y pide: «clasifica en PEDIDO, PREGUNTA y OTRO; resume los pedidos en tabla». Atiende primero los pedidos.

## Nivel 3: asistente automático
Un asistente responde preguntas frecuentes con tu manual (RAG, módulo 13). Reglas:
1. **Avisa** que es un asistente.
2. Responde **solo** con tu información; si no sabe, «te comunico con Doña Mary».
3. **Nunca** confirma precios que no estén en la lista ni promete entregas fuera de las reglas.
4. Quejas, temas de salud o pagos → a una persona.
5. Revisa las conversaciones cada semana.

## El catálogo
Pide a la IA descripciones cortas y claras para cada producto, y toma fotos reales. Un catálogo actualizado reduce preguntas.

## Trato cercano
La IA ahorra tiempo en lo repetitivo para que tú puedas dar **trato personal** donde importa: un vecino enfermo, un cliente nuevo, una queja.`,
      clave: "Avanza por niveles: **respuestas rápidas** redactadas con IA → **clasificar y priorizar** mensajes → **asistente automático** con tu manual, que avisa que es IA, no inventa y pasa a una persona lo delicado.",
      ej: `**Respuestas rápidas creadas con IA.**
- /horario: «¡Hola, vecino! Abrimos de lunes a sábado de 7 a 22 h y domingo de 8 a 15 h 😊»
- /envio: «Llevamos tu pedido sin costo desde $400 (a 1 km). Si es menor, el envío cuesta $15. Pedidos hasta las 20 h.»
- /pago: «Aceptamos efectivo, transferencia y tarjeta (mínimo $50).»
Doña Mary escribe «/horario» y sale el mensaje completo.`,
      real: "Las versiones para negocios de las principales apps de mensajería ofrecen catálogo, respuestas rápidas y mensajes automáticos, y desde 2024–2025 varias integraron funciones de IA para responder a clientes o se pueden conectar a asistentes externos.",
      aba: "Doña Mary pasó de 1 hora diaria a 25 minutos en WhatsApp con respuestas rápidas. Todavía no usa un asistente automático: prefiere que sus clientes mayores hablen con ella.",
      mitos: ["«Un bot automático siempre es mejor.» Para muchos negocios de barrio, respuestas rápidas bastan.", "«Si el bot responde mal, no es mi responsabilidad.» El negocio responde por lo que dice su asistente."],
      act: ["Escribe con ayuda de un chatbot 5 respuestas rápidas para tu negocio (horario, entregas, pagos, ubicación, pedidos). Configúralas en tu app de mensajería si la tienes.", "Revisa que cada respuesta tenga datos reales y verificados. Mide cuánto tiempo te ahorran en una semana con la calculadora C9."],
      quiz: [
        { t: "om", p: "El primer nivel recomendado para atender WhatsApp con IA es…", o: ["Redactar respuestas rápidas con la IA", "Un bot autónomo sin revisión", "No contestar", "Contratar un centro de llamadas"], c: 0, e: "Simple y controlado." },
        { t: "om", p: "Un asistente automático debe…", o: ["Avisar que es IA y pasar lo delicado a una persona", "Prometer cualquier cosa", "Inventar precios", "Ocultar que es un bot"], c: 0, e: "Transparencia y límites." },
        { t: "vf", p: "Al pegar mensajes en un chatbot para clasificarlos conviene quitar los teléfonos de los clientes.", c: true, e: "Privacidad." },
        { t: "om", p: "Una queja de un cliente debería…", o: ["Atenderla una persona", "Responderla solo el bot", "Ignorarse", "Borrarse"], c: 0, e: "Trato humano." },
        { t: "om", p: "El objetivo de usar IA en la atención es…", o: ["Ahorrar tiempo en lo repetitivo para dar trato personal donde importa", "Dejar de hablar con clientes", "Subir precios", "Nada"], c: 0, e: "Más tiempo para lo humano." }
      ],
      res: ["Nivel 1: respuestas rápidas redactadas con IA.", "Nivel 2: clasificar y priorizar mensajes.", "Nivel 3: asistente con tu manual y reglas claras.", "Avisa que es IA, no inventa y pasa lo delicado a una persona.", "La IA libera tiempo para el trato cercano."]
    },
    {
      id: "19-6", t: "Promociones y redes sociales", d: "Textos e imágenes con IA.", min: 35, k: "promociones redes sociales carteles publicaciones calendario",
      preg: "¿Cómo puede una tienda de barrio tener carteles y publicaciones que se vean bien sin pagar un diseñador cada semana?",
      obj: ["Planear promociones con datos.", "Crear textos e imágenes con IA.", "Medir si una promoción funcionó."],
      txt: `## Promociones con datos
Usa lo que aprendiste:
- **Días bajos** (segunda mitad de la quincena, martes) → promociones para atraer.
- **Productos que se compran juntos** (lección 15.1) → combos.
- **Productos por caducar** → descuento antes de perderlos.
- **Clientes frecuentes** → tarjeta de puntos.

## Crear el contenido
1. **Texto**: pide 3 versiones del mensaje con datos exactos (precio, vigencia) y elige.
2. **Imagen**: genera un fondo atractivo **sin texto** y agrega el texto con una app de diseño (lección 11.4).
3. **Fotos reales** de tus productos generan más confianza que imágenes genéricas.
4. **Calendario**: pide a la IA un calendario mensual de publicaciones (lunes: producto nuevo; miércoles: receta con productos de la tienda; viernes: promoción del fin de semana).

## Medir
- ¿Cuántas piezas de la promoción se vendieron frente a una semana normal?
- ¿Cuántos mensajes o visitas generó?
- ¿Dejó ganancia o solo movió ventas que de todas formas iban a ocurrir?

## Cuidados
- Precios y vigencias **correctos** y claros.
- Sin logos ni personajes de marcas sin permiso.
- No prometer lo que no tienes.`,
      clave: "Planea promociones con **datos** (días bajos, combos, productos por caducar). Crea **textos** con IA, **imágenes sin texto** y agrega el texto tú; prefiere **fotos reales**. **Mide** si dejó ganancia.",
      ej: `**Promoción para un martes flojo.**
1. Dato: los martes se vende 15 % menos.
2. Combo con datos de canastas: «Café + pan dulce $35 (antes $42), martes de 7 a 11 h».
3. Texto con IA (3 versiones) → elige: «☕ Martes de desayuno: café + pan dulce por $35. Solo de 7 a 11. ¡Te esperamos, vecino!»
4. Medición: vendió 28 combos frente a 15 cafés un martes normal; la ganancia extra fue de unos $180.`,
      real: "Herramientas de diseño en línea con funciones de IA permiten a pequeños negocios crear carteles y publicaciones a partir de plantillas, un uso que se extendió mucho desde 2023.",
      aba: "Doña Mary publica 3 veces por semana con fotos reales de sus productos y textos mejorados con IA. Lo que más funcionó: las recetas con productos de la tienda.",
      mitos: ["«Más publicaciones siempre traen más ventas.» Importa la relevancia y medir resultados.", "«La imagen generada puede incluir cualquier precio.» Agrégalo tú y verifícalo."],
      act: ["Diseña una promoción para el día más flojo de tu negocio: datos, combo, texto con IA y cómo la medirás. Si puedes, aplícala.", "Lo importante es medir contra una semana normal. Si no dejó ganancia extra, ajusta el combo o el horario."],
      quiz: [
        { t: "om", p: "Una promoción basada en datos usaría…", o: ["Días bajos y productos que se compran juntos", "El color favorito de la dueña", "Precios al azar", "Nada"], c: 0, e: "Decisión informada." },
        { t: "om", p: "Para carteles con precios conviene…", o: ["Generar la imagen sin texto y agregar el texto tú", "Que la IA escriba todos los precios en la imagen", "No poner precios", "Copiar un cartel de otra marca"], c: 0, e: "Evita errores." },
        { t: "vf", p: "Las fotos reales de tus productos suelen generar más confianza que imágenes genéricas.", c: true, e: "Autenticidad." },
        { t: "om", p: "Para saber si una promoción funcionó hay que…", o: ["Comparar ventas y ganancia con una semana normal", "Contar los likes solamente", "Preguntar a un chatbot", "Nada"], c: 0, e: "Medición." },
        { t: "om", p: "Un buen uso de productos por caducar es…", o: ["Promoción antes de perderlos", "Esconderlos", "Subirles el precio", "Tirarlos sin intentar venderlos"], c: 0, e: "Reduce merma." }
      ],
      res: ["Planea promociones con datos de ventas y canastas.", "Textos con IA en varias versiones.", "Imágenes sin texto; precios agregados por ti.", "Prefiere fotos reales y un calendario de publicaciones.", "Mide ganancia frente a una semana normal."]
    },
    {
      id: "19-7", t: "Fiado y cobranza respetuosa", d: "Registro y recordatorios.", min: 35, k: "fiado credito cobranza recordatorios registro respeto",
      preg: "¿Cómo llevar el fiado sin perder dinero ni la amistad con los vecinos?",
      obj: ["Registrar el fiado de forma ordenada y privada.", "Redactar recordatorios de cobro respetuosos.", "Definir reglas claras de crédito."],
      txt: `## Registro ordenado
Una hoja (local, con contraseña) con: cliente (o código), fecha, monto, abono, saldo, fecha comprometida de pago. Con fórmulas, la IA te ayuda a:
- Calcular saldos automáticamente.
- Marcar en rojo los atrasos de más de 15 días.
- Sumar el total de fiado pendiente.

## Privacidad
El fiado contiene **datos personales y financieros** de vecinos. **No** pegues la lista con nombres en un chatbot público. Si pides ayuda, usa códigos («Cliente 07») o datos de ejemplo.

## Reglas claras
Escritas y visibles: quién puede tener fiado, límite, cuándo se paga, qué pasa si hay atraso. Reglas claras evitan conflictos: «no es personal, es la regla».

## Recordatorios respetuosos
La IA te ayuda a redactar mensajes **amables y firmes**:
- Recordar el saldo sin humillar.
- Ofrecer facilidades (pago en partes).
- Agradecer la confianza.
Nunca exhibas deudas en público ni en grupos.

## Decisiones
Un modelo podría estimar la probabilidad de pago (lección 5.4), pero la decisión de fiar a alguien en una situación difícil es **humana**: tú conoces a tus vecinos.`,
      clave: "Registra el fiado en una **hoja privada** con fórmulas de saldo y alertas. **Reglas claras** escritas evitan conflictos. Usa la IA para recordatorios **amables y firmes**, sin datos reales de clientes en chatbots públicos.",
      ej: `**Recordatorio con tres tonos.** Instrucción: «Escribe un recordatorio para un cliente que debe $600 desde hace 20 días; amable pero claro; ofrece pagar en dos partes; máximo 3 líneas».
Resultado: «Hola, vecino 😊 Te recuerdo con cariño tu saldo de $600 en la tienda. Si te acomoda, lo podemos dividir en dos pagos esta quincena y la próxima. ¡Gracias por tu confianza!»
Doña Mary lo envía por mensaje privado, nunca en el grupo.`,
      real: "El crédito informal entre tiendas y vecinos es una práctica muy extendida en América Latina; las apps de gestión para pequeños comercios suelen incluir un módulo de «fiado» o cuentas por cobrar con recordatorios automáticos.",
      aba: "Con la hoja y los recordatorios, Doña Mary bajó el fiado atrasado de $2 000 a $700 en dos meses, sin perder clientes.",
      mitos: ["«Cobrar con firmeza es mala educación.» Con respeto y reglas claras, protege el negocio y la relación.", "«Puedo pegar la libreta completa en el chatbot para que me ayude.» Expones datos de tus vecinos."],
      act: ["Escribe las reglas de fiado de tu negocio (o de ejemplo) en 5 puntos y un recordatorio amable con IA. Crea la hoja de registro con fórmula de saldo.", "Revisa que las reglas sean claras y justas, y que el recordatorio no humille. Guarda la hoja con contraseña."],
      quiz: [
        { t: "om", p: "La lista del fiado con nombres y saldos…", o: ["No debe pegarse en un chatbot público", "Debe publicarse en el grupo", "Puede compartirse con cualquiera", "Debe imprimirse en la puerta"], c: 0, e: "Datos personales y financieros." },
        { t: "om", p: "Un buen recordatorio de cobro es…", o: ["Amable, claro y con facilidades", "Humillante", "Público en el grupo", "Amenazante"], c: 0, e: "Respeto y firmeza." },
        { t: "vf", p: "Tener reglas de fiado escritas ayuda a evitar conflictos.", c: true, e: "«No es personal, es la regla»." },
        { t: "om", p: "Una fórmula útil en la hoja de fiado es…", o: ["Saldo = monto − abonos", "Saldo = monto × 2", "Saldo = 0 siempre", "Ninguna"], c: 0, e: "Saldo automático." },
        { t: "om", p: "La decisión de fiar en una situación difícil debería ser…", o: ["Humana, de la dueña", "Solo del algoritmo", "Al azar", "Del proveedor"], c: 0, e: "Criterio y conocimiento de los vecinos." }
      ],
      res: ["Registra el fiado en una hoja privada con fórmulas.", "No pegues datos reales de clientes en chatbots públicos.", "Reglas claras y visibles.", "Recordatorios amables, firmes y privados.", "La decisión final es humana."]
    },
    {
      id: "19-8", t: "Proveedores y compras", d: "Comparar, negociar y redactar.", min: 35, k: "proveedores compras comparar precios negociar pedidos mensajes",
      preg: "¿Le estás comprando al proveedor que más te conviene? ¿Cómo lo sabrías?",
      obj: ["Comparar proveedores con criterios claros.", "Preparar negociaciones con ayuda de la IA.", "Proteger los pagos contra fraudes."],
      txt: `## Comparar proveedores
No solo el precio. Criterios:
| Criterio | Pregunta |
|---|---|
| Precio por unidad | ¿Cuánto cuesta cada pieza, con flete? |
| Frecuencia de visita | ¿Cada cuánto surte? |
| Pedido mínimo | ¿Me obliga a comprar de más? |
| Crédito | ¿Me da días para pagar? |
| Confiabilidad | ¿Llega a tiempo y completo? |
| Devoluciones | ¿Cambia producto dañado o caducado? |

Pide a la IA que arme una **tabla comparativa** con tus datos y calcule el precio por unidad (verifica).

## Preparar una negociación
- Pide a la IA **argumentos**: «compro 20 cajas al mes; el otro proveedor me da $5 menos por caja; quiero pedir descuento o más días de crédito».
- Ensaya la conversación: «actúa como el proveedor y respóndeme».
- Redacta el **mensaje** o el resumen del acuerdo por escrito.

## Pedidos claros
Mensajes con producto, presentación, cantidad, fecha de entrega y forma de pago. La IA puede convertir tu lista en un mensaje ordenado por proveedor (laboratorio [L25](#/lab/L25)).

## Seguridad en pagos
- Cambios de cuenta bancaria **siempre** se confirman por teléfono al número conocido o en persona (lección 16.7).
- Guarda facturas y comprobantes; la IA puede pasarlos a tabla (verifica totales).`,
      clave: "Compara proveedores por **precio por unidad, frecuencia, mínimo, crédito, confiabilidad y devoluciones**. Usa la IA para tablas, argumentos, ensayar la negociación y redactar pedidos. **Confirma cambios de cuenta por otro canal.**",
      ej: `**Comparar dos proveedores de refresco.**
| | Proveedor A | Proveedor B |
|---|---|---|
| Caja de 24 | $264 | $255 + $30 de flete por pedido |
| Pedido típico | 5 cajas | 5 cajas |
| Costo por pedido | $1 320 | $1 305 |
| Por pieza | $11,00 | $10,88 |
| Crédito | 0 días | 7 días |
| Entrega | Lunes | Cuando se pide (2 días) |
B es un poco más barato y da crédito, pero A llega fijo cada lunes. Con estos datos, Doña Mary negoció con A 7 días de crédito.`,
      real: "Las plataformas de pedidos y distribución para tiendas de barrio (de grandes fabricantes y de nuevas empresas) permiten comparar precios y hacer pedidos desde el celular; algunas usan recomendaciones basadas en las compras de tiendas parecidas.",
      aba: "Doña Mary ensayó con la IA cómo pedir más días de crédito. Llegó con números concretos y su proveedor aceptó 7 días.",
      mitos: ["«El proveedor más barato siempre conviene.» Importan flete, mínimos, crédito y confiabilidad.", "«Un correo con el logo del proveedor es suficiente para cambiar la cuenta de pago.» Es la estafa más común."],
      act: ["Arma la tabla comparativa de 2 proveedores (reales o de ejemplo) con al menos 5 criterios. Pide a la IA argumentos para negociar con el que prefieres.", "La mejor negociación usa datos: tu volumen mensual, el precio de la competencia y lo que pides concretamente (descuento, crédito o mejor frecuencia)."],
      quiz: [
        { t: "om", p: "Para comparar proveedores conviene calcular…", o: ["El precio por unidad incluyendo flete", "Solo el precio de la caja", "El color del camión", "Nada"], c: 0, e: "Costo real." },
        { t: "om", p: "La IA puede ayudarte a negociar…", o: ["Preparando argumentos y ensayando la conversación", "Firmando por ti", "Pagando sin permiso", "Amenazando al proveedor"], c: 0, e: "Preparación." },
        { t: "vf", p: "Un cambio de cuenta bancaria del proveedor debe confirmarse por teléfono o en persona.", c: true, e: "Evita el fraude." },
        { t: "om", p: "Un pedido claro incluye…", o: ["Producto, presentación, cantidad, fecha y forma de pago", "Solo «lo de siempre»", "Un emoji", "Nada"], c: 0, e: "Evita errores." },
        { t: "om", p: "Más días de crédito con un proveedor sirven para…", o: ["Pagar después de vender la mercancía", "Pagar más", "Nada", "Perder clientes"], c: 0, e: "Mejora el flujo de efectivo." }
      ],
      res: ["Compara proveedores con varios criterios, no solo precio.", "Calcula el precio por unidad con flete.", "Prepara y ensaya negociaciones con IA.", "Redacta pedidos claros por proveedor.", "Confirma cambios de cuenta por otro canal."]
    },
    {
      id: "19-9", t: "Un asistente con los datos del negocio (RAG)", d: "Manual, precios y políticas.", min: 45, lab: "L24", k: "asistente rag manual negocio documentos precios politicas",
      preg: "¿Y si tu ayudante nuevo, o un asistente de IA, pudiera responder cualquier pregunta sobre tu tienda consultando tu propio manual?",
      obj: ["Escribir el manual del negocio para un asistente.", "Probar un asistente con RAG.", "Definir reglas y mantenimiento."],
      txt: `## El manual del negocio
Un documento con secciones claras:
- Horarios y días especiales.
- Entregas: zona, costo, horario de pedidos.
- Formas de pago.
- Fiado: reglas.
- Devoluciones.
- Proveedores y días de entrega.
- Promociones vigentes (con fecha).
- Productos que **no** vendes (para que el asistente no invente).
- Preguntas frecuentes con su respuesta.

Escribe con las **palabras de tus clientes** («fiado» y «crédito», «envío» y «entrega a domicilio»).

## Probarlo
1. Carga el manual en el laboratorio [L24](#/lab/L24) o en una herramienta que permita «subir documentos».
2. Haz 15–20 preguntas reales, incluidas algunas sin respuesta.
3. Corrige el manual donde falle (lección 13.7).

## Usarlo
- **Para tu equipo**: un ayudante nuevo pregunta «¿hasta qué hora hay entregas?» y obtiene la respuesta oficial.
- **Para clientes**: un asistente en WhatsApp con las reglas de la lección 19.5.

## Mantenerlo
- Actualiza promociones y precios **cada vez que cambien** (con fecha).
- Revisa conversaciones cada semana.
- Si no hay alguien que lo mantenga, mejor no automatizar la atención a clientes: un asistente desactualizado da información falsa.`,
      clave: "Escribe el **manual del negocio** con secciones claras y las **palabras de tus clientes**, incluyendo lo que **no** vendes. Pruébalo con preguntas reales, úsalo para el equipo y clientes, y **mantenlo actualizado**.",
      ej: `**Agregar una sección para evitar inventos.**
1. Pregunta de prueba: «¿Venden gas?». El asistente respondió con información de «pagos» (irrelevante).
2. Se agrega al manual: «# Productos y servicios que no tenemos: no vendemos gas, medicinas ni cigarros sueltos. Para gas, la distribuidora más cercana está en la avenida principal.»
3. Nueva prueba: «No vendemos gas. La distribuidora más cercana está en la avenida principal [Productos que no tenemos]».`,
      dentro: "Abajo está el mini RAG (L24) precargado con el manual de Doña Mary. Reemplázalo por el tuyo y pruébalo.",
      real: "Muchas empresas pequeñas empiezan con asistentes internos para su propio personal (respuestas sobre políticas y procedimientos) antes de ofrecer asistentes a clientes, porque el riesgo es menor y aprenden a mantener el contenido.",
      aba: "Doña Mary usa el asistente primero con su ayudante del turno de la tarde. Cuando funcione bien un mes, lo pondrá en WhatsApp para preguntas de horario y entregas.",
      mitos: ["«Una vez hecho el asistente, funciona solo.» Necesita mantenimiento del manual.", "«Mientras más largo el manual, mejor.» Mejor claro, actualizado y con las palabras de los clientes."],
      act: ["Escribe el manual de tu negocio (o mejora el de ejemplo) con al menos 8 secciones, incluida «lo que no tenemos». Pruébalo en L24 con 15 preguntas.", "Anota qué preguntas fallaron y qué cambiaste en el manual. Ese ciclo (probar, corregir) es el trabajo real de un asistente con RAG."],
      quiz: [
        { t: "om", p: "Incluir una sección de «lo que no vendemos» ayuda a…", o: ["Que el asistente no invente", "Gastar más", "Confundir clientes", "Nada"], c: 0, e: "Respuestas honestas." },
        { t: "om", p: "Escribir con las palabras de los clientes ayuda a…", o: ["Que la búsqueda encuentre las respuestas", "Que el manual sea más largo", "Nada", "Cambiar el idioma"], c: 0, e: "Coincidencia de vocabulario." },
        { t: "vf", p: "Un asistente con información desactualizada puede dar información falsa a los clientes.", c: true, e: "Hay que mantenerlo." },
        { t: "om", p: "Un buen primer uso del asistente es…", o: ["Ayudar al equipo interno antes que a clientes", "Reemplazar a la dueña", "Cobrar el fiado", "Hacer pagos"], c: 0, e: "Menor riesgo." },
        { t: "om", p: "Las promociones en el manual deben incluir…", o: ["Su fecha de vigencia", "Solo el nombre", "Un chiste", "Nada"], c: 0, e: "Para no ofrecer promociones vencidas." }
      ],
      res: ["Escribe el manual del negocio con secciones claras.", "Usa las palabras de tus clientes e incluye lo que no vendes.", "Prueba con preguntas reales y corrige.", "Úsalo primero con tu equipo.", "Mantenlo actualizado o no lo automatices."]
    },
    {
      id: "19-10", t: "Plan de implementación y costos", d: "Por fases, presupuesto y qué medir.", min: 40, e: true, k: "plan implementacion costos retorno inversion fases medir",
      preg: "¿Cómo pasar de «quiero usar IA» a resultados medibles en 3 meses sin gastar de más?",
      obj: ["Elaborar un plan de implementación por fases.", "Calcular costos y retorno de inversión.", "Definir indicadores para medir."],
      txt: `## Plan por fases
| Fase | Duración | Qué se hace | Costo típico |
|---|---|---|---|
| 0. Diagnóstico | 1 semana | Tabla de problemas y prioridades (19.1) | Tiempo |
| 1. Datos | 2–4 semanas | Hoja de ventas, inventario, fiado | Gratis (hoja de cálculo) |
| 2. Piloto 1 | 1 mes | Una tarea: p. ej., pedidos con punto de reorden | Gratis o versión básica |
| 3. Medir | Continuo | Comparar con antes | Tiempo |
| 4. Piloto 2 | 1 mes | Otra tarea: respuestas rápidas de WhatsApp | Gratis |
| 5. Decidir | — | ¿Conviene pagar una herramienta? | Según ROI |

## Indicadores (qué medir)
- Faltantes por semana.
- Merma (producto caducado) en dinero.
- Tiempo en WhatsApp por día.
- Fiado atrasado.
- Ventas y ganancia mensual.
Mide **antes** de empezar (línea base) para comparar.

## Costos
- **Tiempo** de aprendizaje y de mantener datos (el más importante).
- **Herramientas**: muchas tienen versión gratuita; las de pago tienen costo mensual.
- **Configuración** o ayuda de alguien (un familiar, un técnico).

## Retorno de inversión
Con la calculadora [C8](#/calc/C8): beneficio mensual (horas ahorradas × valor de tu hora + ganancia extra por ventas) − costo mensual. Si el neto es positivo y recuperas la inversión inicial en pocos meses, conviene.

## Riesgos y cuidados
Privacidad de clientes, dependencia de una sola herramienta, datos desactualizados, errores sin revisar. Revisa el plan cada mes.`,
      clave: "Implementa por **fases**: diagnóstico → datos → piloto de 1 mes → medir → siguiente piloto → decidir si pagar. Mide **antes y después** (faltantes, merma, tiempo, fiado, ganancia) y calcula el **retorno** antes de pagar herramientas.",
      ej: `**ROI del plan de Doña Mary (mes 3).**
1. Horas ahorradas: 20 al mes (WhatsApp y pedidos) × $60 la hora = $1 200.
2. Ventas extra por menos faltantes: $3 000 al mes × 20 % de margen = $600.
3. Beneficio: $1 800 al mes. Costo de herramientas: $0 (versiones gratuitas) + ayuda inicial de su sobrino ($1 000 una vez).
4. Recupera la inversión en menos de un mes. Si después paga una herramienta de $400 al mes, el neto sigue siendo positivo ($1 400).`,
      real: "Programas públicos y privados de digitalización de pequeños comercios en América Latina suelen seguir este mismo esquema: diagnóstico, registro básico de datos, pilotos pequeños y medición antes de inversiones mayores.",
      aba: "Al terminar su plan de 3 meses, Doña Mary tenía menos faltantes, la mitad del fiado atrasado y una hora libre al día. Decidió seguir con herramientas gratuitas y revisar en 6 meses si le conviene una de pago.",
      mitos: ["«Hay que invertir mucho para usar IA en un negocio.» Se puede empezar gratis con hoja de cálculo y un chatbot.", "«Si no lo mido, igual sé si funcionó.» Sin línea base, es fácil engañarse."],
      act: ["Escribe tu plan de 3 meses con las fases, 3 indicadores con su valor actual (línea base) y calcula el ROI esperado con C8.", "Un buen plan cabe en una hoja: qué tarea, cuándo, cómo se mide y cuánto cuesta. Revísalo cada mes y ajusta."],
      quiz: [
        { t: "ord", p: "Ordena las fases del plan.", o: ["Diagnóstico", "Ordenar datos", "Piloto de una tarea", "Medir resultados", "Decidir si pagar herramientas"], e: "De lo simple a lo costoso." },
        { t: "om", p: "La «línea base» es…", o: ["El valor de los indicadores antes de empezar", "Una línea en el piso", "El precio del pan", "Nada"], c: 0, e: "Para comparar." },
        { t: "vf", p: "Se puede empezar a usar IA en un negocio pequeño sin pagar herramientas.", c: true, e: "Hoja de cálculo y chatbot gratuitos." },
        { t: "om", p: "Si el beneficio mensual es $1 500 y el costo mensual $400, el neto mensual es…", o: ["$1 100", "$1 900", "$400", "$1 500"], c: 0, e: "1 500 − 400 = 1 100." },
        { t: "om", p: "Un indicador útil para medir el impacto en inventario es…", o: ["Faltantes por semana", "Número de emojis", "Color de la tienda", "Seguidores famosos"], c: 0, e: "Mide el problema original." }
      ],
      res: ["Implementa por fases y empieza pequeño.", "Ordena datos antes de usar herramientas.", "Mide antes y después con indicadores claros.", "Calcula el retorno antes de pagar.", "Revisa el plan cada mes."]
    }
  ]
});
