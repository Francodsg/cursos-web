// M31. Proyecto final
registrarModulo({
  id: "m31", n: 31, nivel: 8, titulo: "Proyecto final: el plan de administración de tu tienda", quizMin: 25, quizN: 20,
  objetivo: "Integrar todo el curso en un plan de administración de una tienda (propia o de ejemplo): caja, inventario, precios, personal, presupuesto y flujo de 12 meses, con autoevaluación por rúbrica y certificado.",
  clave: "proyecto final plan de administracion rubrica presupuesto flujo 12 meses caja inventario precios personal certificado autoevaluacion",
  actividades: ["Completa las cuatro partes del proyecto y evalúalo con las rúbricas.", "Presenta tu plan a alguien de confianza (familia, socio o contador) y anota sus comentarios."],
  sims: ["S15", "S14"], herr: ["C5", "C6", "C14", "C3"], gen: ["equilibrio", "flujo", "precio", "reorden", "margen"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min), se aprueba con el 70 %, más la autoevaluación del proyecto con rúbrica.",
  extra: qz([
    ["vf", "El proyecto final puede hacerse con una tienda propia o con una de ejemplo.", true, "Ambas opciones son válidas."],
    ["om", "¿Qué incluye el plan de administración?", ["Caja, inventario, precios, personal, presupuesto y flujo", "Solo el logotipo", "Solo el horario", "Nada"], 0, "Integra el curso."],
    ["om", "¿Para qué sirve la rúbrica?", ["Para autoevaluar el proyecto con criterios claros", "Para pagar impuestos", "Para el inventario", "Para la factura"], 0, "Cuatro niveles por criterio."],
    ["num", "Gastos fijos de $40,000 y margen de 22 %. ¿Punto de equilibrio mensual (redondeado)?", 181818, "$", "40,000 ÷ 0.22."],
    ["vf", "El flujo de 12 meses debe considerar la estacionalidad.", true, "Diciembre y enero no son iguales."]
  ]),
  lecciones: [
    {
      id: "31-1", e: true, t: "Instrucciones y rúbrica", d: "Qué entregar y cómo se evalúa.", min: 35,
      preg: "Si tuvieras que explicar en 10 páginas cómo se administra tu tienda, ¿qué escribirías?",
      obj: ["Conocer las partes del proyecto final.", "Entender los criterios de evaluación.", "Planear el trabajo del proyecto."],
      txt: `## El proyecto
Escribirás el **plan de administración** de una tienda: la tuya o una **de ejemplo** (puedes usar «Abarrotes La Palma» de la lección 6.7 o inventar una con datos realistas). Extensión sugerida: 8–15 páginas o su equivalente en una hoja de cálculo con notas.

## Las partes
| Parte | Lección | Contenido |
|---|---|---|
| **1. Diagnóstico y propuesta de valor** | 31.1 | Descripción, clientes, competencia, propuesta de valor, diagnóstico de 20 puntos (lección 0.3) |
| **2. Plan de administración** | 31.2 | Caja, inventario, compras, precios, personal, seguridad e higiene |
| **3. Presupuesto y flujo de 12 meses** | 31.3 | Estado de resultados proyectado, equilibrio, flujo mensual, tablero de metas |
| **4. Entrega y autoevaluación** | 31.4 | Revisión con la rúbrica, presentación a alguien de confianza |

## Primera entrega (esta lección): diagnóstico y propuesta de valor
1. **La tienda**: ubicación, tamaño, formato, horario, personas.
2. **Clientes**: tipos y horarios (lección 21.1).
3. **Competencia**: mapa de 500 m (lección 3.1).
4. **Propuesta de valor** en una frase (lección 27.7).
5. **Diagnóstico** de 20 puntos y tres prioridades (lección 0.3).
6. **Régimen fiscal y trámites** actuales (M3, M9).

## La rúbrica
Cada parte se evalúa con 4 criterios en 4 niveles (1 Inicial, 2 En proceso, 3 Logrado, 4 Destacado). Esta lección tiene la rúbrica de la primera parte; marca tu nivel con honestidad. Se guarda en tu progreso.`,
      dentro: `Antes de abrir una tienda, las cadenas preparan un «caso de negocio» con estudio de ubicación, proyecciones y plan de operación. Tu proyecto es la versión para tu tienda, y también sirve como carta de presentación ante un banco, un socio o un franquiciante.`,
      ej: { tit: "La propuesta de valor del proyecto de Doña Lupe", txt: `«Abarrotes Doña Lupe: lo de diario, siempre fresco, a la vuelta y hasta tu puerta.» Clientes: vecinos (55 %), trabajadores de paso (25 %), despensa quincenal (15 %), negocios (5 %). Competencia en 500 m: un OXXO, una tienda de descuento, dos tienditas y un Supercito. Prioridades del diagnóstico: separar dinero, controlar merma, formalizarse.` },
      sim: "S15",
      rubrica: [
        ["Descripción de la tienda", "Datos incompletos", "Datos básicos sin números", "Datos completos con números", "Completos, con números y fotos o plano"],
        ["Clientes y competencia", "No se describen", "Se mencionan sin datos", "Tipos de clientes y mapa de competencia", "Con horarios, tickets y comparación de precios"],
        ["Propuesta de valor", "No hay", "Frase genérica", "Frase clara y coherente", "Clara, coherente y con acciones que la refuerzan"],
        ["Diagnóstico", "No se hizo", "Parcial", "20 puntos y 3 prioridades", "Con metas medibles a 90 días"]
      ],
      vida: "Empieza hoy la primera parte: describe tu tienda, tus clientes y tu competencia en una página.",
      err: ["Escribir sin números.", "Propuesta de valor genérica («buen servicio»).", "Saltarse el diagnóstico."],
      ejer: [["¿Cuáles son las cuatro partes del proyecto?", "Diagnóstico y propuesta de valor; plan de administración; presupuesto y flujo de 12 meses; entrega y autoevaluación."], ["Escribe un ejemplo de propuesta de valor específica.", "«La tienda que abre a las 6 para los que trabajan temprano, con café, pan y lo básico.»"]],
      quiz: qz([
        ["vf", "El proyecto puede hacerse con una tienda de ejemplo.", true, "Si aún no tienes tienda."],
        ["om", "¿Qué incluye la primera parte?", ["Diagnóstico y propuesta de valor", "Solo el flujo", "Solo precios", "Nada"], 0, "Punto de partida."],
        ["om", "¿Cuántos niveles tiene la rúbrica?", ["2", "4", "10", "1"], 1, "Inicial, En proceso, Logrado, Destacado."],
        ["vf", "Una propuesta de valor como «buen servicio» es suficientemente específica.", false, "Debe ser clara y diferenciadora."],
        ["om", "¿Qué radio se usa para el mapa de competencia?", ["500 metros", "5 kilómetros", "50 metros", "Toda la ciudad"], 0, "Lección 3.1."]
      ]),
      res: ["El proyecto es el plan de administración de una tienda.", "Tiene cuatro partes.", "La primera: descripción, clientes, competencia, propuesta y diagnóstico.", "Se evalúa con rúbrica de 4 niveles.", "Sirve como carta de presentación."]
    },
    {
      id: "31-2", t: "Plan de administración de tu tienda", d: "Caja, inventario, compras, precios, personal, seguridad e higiene.", min: 40,
      preg: "¿Cómo se administra tu tienda, escrito para que otra persona pudiera hacerlo igual?",
      obj: ["Escribir los procesos clave de la tienda.", "Definir indicadores y metas por área.", "Conectar cada proceso con las lecciones del curso."],
      txt: `## Contenido de la segunda parte
Para cada área, escribe: **qué se hace, quién, cuándo, con qué formato y qué indicador lo mide**.

| Área | Mínimo a incluir | Lecciones |
|---|---|---|
| **Caja** | Fondo fijo, arqueo por turno, retiros, caja chica, política de cancelaciones | M4 |
| **Dinero** | Separación casa–tienda, libro diario, sueldo del dueño, fondo de emergencia | M5 |
| **Impuestos** | Régimen, facturación, calendario | M9–M11 |
| **Compras** | Mapa de proveedores, orden de compra, recepción | M12 |
| **Inventario** | ABC, puntos de reorden de los A, conteos cíclicos, PEPS | M13–M15 |
| **Merma** | Registro, meta y plan | M16 |
| **Precios** | Margen meta por categoría, actualización, sondeo | M17 |
| **Promociones y surtido** | Calendario comercial, reglas para promociones | M18 |
| **Punto de venta** | Sistema, usuarios y permisos, reportes y respaldos | M19 |
| **Tienda** | Acomodo, listas de apertura y cierre | M20 |
| **Clientes** | Estándares de servicio, entregas, quejas | M21 |
| **Personal** | Horario, prestaciones, manual, capacitación | M22 |
| **Seguridad** | Efectivo, robo, protocolo de asalto y extorsión | M23 |
| **Higiene** | Autoverificación, bitácoras, protección civil | M24 |

Usa los [formatos imprimibles](#/formatos) como anexos.`,
      dentro: `El «manual de operación» de una franquicia es justamente este documento a gran escala. Al terminar esta parte tendrás el sistema de tu tienda: lo que te permite delegar, crecer o, si algún día lo decides, convertir tu tienda en un modelo replicable.`,
      ej: { tit: "Extracto del plan de Doña Lupe: caja", txt: `- Fondo fijo: $800 (composición en la lección 4.1).
- Arqueo: al cambio de turno (15:00) y al cierre (21:00), con formato firmado.
- Tope en caja: $3,000; retiros a caja fuerte con ranura.
- Cancelaciones: solo con clave de Doña Lupe o Mari.
- Indicador: días que cuadra (±$20); meta 27 de 30.` },
      sim: "S15",
      rubrica: [
        ["Cobertura de áreas", "Menos de 5 áreas", "5–9 áreas", "10–13 áreas", "Las 14 áreas"],
        ["Claridad de procesos", "Ideas sueltas", "Procesos sin responsables", "Qué, quién y cuándo", "Qué, quién, cuándo, formato y ejemplo"],
        ["Indicadores y metas", "Sin indicadores", "Indicadores sin meta", "Indicador y meta por área", "Indicador, meta y acción si no se cumple"],
        ["Conexión con el curso y anexos", "Sin referencias", "Algunas referencias", "Referencias y formatos anexos", "Formatos llenos con datos reales"]
      ],
      vida: "Escribe esta semana las áreas de caja, dinero e inventario de tu plan. Agrega las demás en las semanas siguientes.",
      err: ["Procesos sin responsable.", "Áreas sin indicador.", "Copiar sin adaptar a tu tienda."],
      ejer: [["¿Qué cinco elementos se escriben para cada área?", "Qué se hace, quién, cuándo, con qué formato y qué indicador lo mide."], ["Escribe un indicador y una meta para la merma.", "Merma en % de ventas; meta: menos de 1 % en seis meses."]],
      quiz: qz([
        ["om", "¿Qué indicador corresponde a la caja?", ["Días que cuadra", "Rotación", "Ticket", "Clientes"], 0, "Lección 4.8."],
        ["vf", "Cada área del plan debe tener un responsable.", true, "Quién lo hace."],
        ["om", "¿Qué documento de una franquicia se parece a este plan?", ["El manual de operación", "La factura", "El recibo de luz", "El ticket"], 0, "Sistema de la tienda."],
        ["vf", "Los formatos imprimibles pueden usarse como anexos del plan.", true, "Muestran los procesos."],
        ["om", "¿Qué área incluye el protocolo de asalto?", ["Seguridad", "Precios", "Compras", "Higiene"], 0, "M23."]
      ]),
      res: ["Escribe los procesos de 14 áreas.", "Para cada una: qué, quién, cuándo, formato e indicador.", "Conecta con las lecciones del curso.", "Anexa los formatos.", "Es el sistema de tu tienda."]
    },
    {
      id: "31-3", e: true, t: "Presupuesto y flujo de 12 meses", d: "Los números del próximo año.", min: 45,
      preg: "¿Cuánto venderás, gastarás y ganarás cada mes del próximo año?",
      obj: ["Proyectar ventas mensuales con estacionalidad.", "Armar un estado de resultados proyectado y el punto de equilibrio.", "Hacer el flujo de efectivo de 12 meses."],
      txt: `## Paso 1: ventas mensuales
- Base: ventas del último año (o estimación con clientes × ticket).
- Aplica el **índice de temporada** de cada mes (lección 5.5).
- Agrega el efecto de tus acciones (entregas, horario, surtido) con prudencia.

## Paso 2: estado de resultados proyectado
Por mes: ventas, costo de lo vendido (con tu margen meta), utilidad bruta, gastos fijos (incluido tu sueldo), gastos variables, utilidad de operación e impuestos estimados (con tu contador).

## Paso 3: punto de equilibrio y margen de seguridad
Con la calculadora [C6](#/herramienta/C6): ¿qué meses están cerca del equilibrio?

## Paso 4: flujo de efectivo mensual
| Mes | Efectivo inicial | Entradas | Salidas | Efectivo final |
|---|---|---|---|---|
| Enero | | | | |
| … | | | | |
| Diciembre | | | | |

Incluye: pagos a proveedores con su plazo, sueldos, aguinaldo (diciembre), vacaciones, luz bimestral, impuestos, inversiones (equipo, sucursal), fondo de emergencia, retiros del dueño. Usa [C5](#/herramienta/C5).

## Paso 5: tablero de metas
Traslada las metas mensuales a tu tablero (M29): ventas, clientes, ticket, margen, merma, disponibilidad, efectivo mínimo.

## Revisión de riesgos
- ¿Qué mes tiene el efectivo más bajo? ¿Qué harás?
- ¿Qué pasa si las ventas son 15 % menores? (Escenario malo con C14.)`,
      dentro: `Las cadenas preparan cada año un presupuesto por tienda y lo revisan cada mes contra el real. El presupuesto no adivina el futuro: da una referencia para detectar a tiempo cuando algo se desvía. Con tu presupuesto, la revisión mensual (lección 29.5) se vuelve mucho más útil.`,
      ej: { tit: "Extracto del flujo de Doña Lupe (dos tiendas)", txt: `| Mes | Inicial | Entradas | Salidas | Final |
|---|---|---|---|---|
| Ene | $48,000 | $455,000 | $468,000 | $35,000 |
| Feb | $35,000 | $470,000 | $462,000 | $43,000 |
| Dic | $61,000 | $640,000 | $655,000 (incluye aguinaldos) | $46,000 |
El mes más bajo es enero ($35,000), arriba de su mínimo de $30,000.` },
      herr: "C5", sim: "S15",
      rubrica: [
        ["Ventas proyectadas", "Un solo número anual", "Mensuales sin temporada", "Mensuales con índice de temporada", "Con temporada y efecto de acciones justificado"],
        ["Estado de resultados", "Incompleto", "Sin sueldo del dueño o sin gastos variables", "Completo por mes", "Completo, con equilibrio y margen de seguridad por mes"],
        ["Flujo de efectivo", "No hay", "Anual", "Mensual con pagos principales", "Mensual con plazos, aguinaldo, impuestos e inversiones"],
        ["Riesgos y metas", "No se analizan", "Se mencionan", "Mes más bajo y escenario malo", "Con acciones concretas y tablero de metas"]
      ],
      vida: "Arma tu presupuesto en una hoja de cálculo con una columna por mes. Empieza por las ventas con estacionalidad.",
      err: ["Proyectar todos los meses iguales.", "Olvidar el aguinaldo y la luz bimestral.", "No revisar el escenario malo."],
      ejer: [["Venta promedio $200,000 e índice de diciembre 1.35. ¿Venta proyectada de diciembre?", "$270,000."], ["Gastos fijos $45,000 y margen 23 %. ¿Equilibrio?", "$195,652."]],
      quiz: qz([
        ["num", "Venta promedio $180,000 e índice de enero 0.85. ¿Venta de enero?", 153000, "$", "180,000 × 0.85."],
        ["num", "Gastos fijos $36,000 y margen 24 %. ¿Punto de equilibrio?", 150000, "$", "36,000 ÷ 0.24."],
        ["vf", "El flujo de diciembre debe incluir el aguinaldo.", true, "Pago importante."],
        ["om", "¿Qué escenario conviene revisar?", ["Ventas 15 % menores", "Solo el mejor", "Ninguno", "El del año pasado sin cambios"], 0, "Riesgo."],
        ["vf", "El presupuesto sirve para comparar cada mes contra lo real.", true, "Detecta desviaciones."]
      ]),
      res: ["Proyecta ventas mensuales con estacionalidad.", "Arma el estado de resultados por mes.", "Calcula equilibrio y margen de seguridad.", "Haz el flujo mensual con todos los pagos.", "Revisa el mes más bajo y el escenario malo."]
    },
    {
      id: "31-4", t: "Entrega, autoevaluación y certificado", d: "Cerrar el curso y seguir mejorando.", min: 35,
      preg: "¿Qué harás el lunes en tu tienda con todo lo que aprendiste?",
      obj: ["Revisar el proyecto completo con las rúbricas.", "Presentarlo y recibir retroalimentación.", "Obtener el certificado y planear la mejora continua."],
      txt: `## Revisión final
1. Revisa las **tres rúbricas** (31.1, 31.2, 31.3) y la de esta lección.
2. Si algún criterio quedó en 1 o 2, mejóralo antes de cerrar.
3. Repite el **diagnóstico de 20 puntos** (lección 0.3) y compáralo con el inicial.

## Presentación
Presenta tu plan (15–20 minutos) a alguien de confianza: familia, socio, contador o un tendero amigo. Pide tres comentarios: qué está claro, qué falta y qué harían distinto. Anótalos.

## Examen final y certificado
- [Examen final](#/examen-final): 50 preguntas de todos los niveles, 60 minutos, se aprueba con 75 %.
- [Certificados](#/certificado): por nivel (quizzes de módulo y examen de nivel aprobados) y del curso completo.

El certificado es de **autoaprendizaje** y no tiene valor oficial; lo valioso es lo que aplicas.

## Mejora continua
| Frecuencia | Qué hacer |
|---|---|
| Diario | Arqueo, bitácoras, faltantes, bajo mínimo |
| Semanal | Tablero, conteo cíclico, flujo de 4 semanas |
| Mensual | Estado de resultados, revisión con 3 decisiones, autoauditoría |
| Trimestral | ABC, surtido, precios, productos hueso |
| Anual | Diagnóstico, presupuesto, cambios fiscales con el contador, conversación de sucesión |

Vuelve a las lecciones cuando cambie algo: un nuevo competidor, una reforma fiscal, una contratación, una segunda sucursal.`,
      dentro: `En las cadenas, la mejora continua es un sistema: indicadores, revisiones y auditorías periódicas. Doña Lupe empezó el curso sin saber cuánto ganaba; terminó con dos tiendas, un sistema y un plan. Esa historia es ficticia, pero cada paso es real y está al alcance de cualquier tendero que mida, decida y vuelva a medir.`,
      ej: { tit: "El diagnóstico final de Doña Lupe", txt: `Inicio del curso: 9 de 20 «sí». Final: **19 de 20** (solo le falta la conversación anual de sucesión con su segundo hijo). Su meta de 90 días («separar el dinero y saber mi utilidad») se cumplió en el primer mes; ahora su meta es que la sucursal 2 llegue a su equilibrio en 6 meses.` },
      sim: "S15",
      rubrica: [
        ["Integración del proyecto", "Partes sueltas", "Partes completas sin conexión", "Partes conectadas y coherentes", "Coherente y listo para presentarse a un banco o socio"],
        ["Mejora frente al diagnóstico inicial", "No se comparó", "Comparación sin metas", "Comparación con metas nuevas", "Comparación, metas y calendario de mejora continua"],
        ["Presentación y retroalimentación", "No se presentó", "Se presentó sin anotar comentarios", "Se presentó y se anotaron 3 comentarios", "Se presentó, se anotaron y se aplicaron mejoras"],
        ["Plan de acción inmediato", "No hay", "Ideas generales", "3 acciones con fecha", "3 acciones con fecha, responsable e indicador"]
      ],
      vida: "Escribe tres acciones que harás la próxima semana en tu tienda, con fecha y responsable. Después, presenta el examen final.",
      err: ["Cerrar el curso sin aplicar nada.", "Dejar criterios en nivel 1 sin mejorarlos.", "Olvidar la rutina de mejora continua."],
      ejer: [["¿Qué se revisa cada mes en la rutina de mejora continua?", "Estado de resultados, revisión con tres decisiones y autoauditoría."], ["¿Con qué porcentaje se aprueba el examen final?", "75 %."]],
      quiz: qz([
        ["om", "¿Con qué porcentaje se aprueba el examen final?", ["50 %", "70 %", "75 %", "100 %"], 2, "50 preguntas, 60 minutos."],
        ["vf", "El certificado del curso tiene valor oficial.", false, "Es de autoaprendizaje."],
        ["om", "¿Qué se hace cada trimestre?", ["ABC, surtido, precios y productos hueso", "Arqueo", "Bitácora diaria", "Nada"], 0, "Revisión trimestral."],
        ["vf", "Conviene repetir el diagnóstico de 20 puntos al final.", true, "Mide tu avance."],
        ["om", "¿Qué pides al presentar tu plan?", ["Tres comentarios: qué está claro, qué falta y qué harían distinto", "Dinero", "Nada", "Un aplauso"], 0, "Retroalimentación."]
      ]),
      res: ["Revisa el proyecto con las rúbricas y mejora lo débil.", "Repite el diagnóstico y compara.", "Presenta y aplica la retroalimentación.", "Aprueba el examen final para el certificado.", "Sigue la rutina de mejora continua."]
    }
  ]
});
