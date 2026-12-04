// M26. Tiendas de conveniencia por dentro
registrarModulo({
  id: "m26", n: 26, nivel: 7, titulo: "Tiendas de conveniencia por dentro", quizMin: 25, quizN: 20,
  aviso: "Las cifras y condiciones de cada cadena provienen de fuentes públicas con su estado de verificación. Las condiciones contractuales cambian y no son públicas en detalle: confírmalas siempre con la empresa y revisa cualquier contrato con un abogado.",
  objetivo: "Entender cómo funcionan OXXO (comisión mercantil), 7-Eleven México (franquicia de Iconn), Circle K y la historia de Extra, y Modelorama (tienda de fabricante); conocer la operación estandarizada, la responsabilidad por inventario y comparar los modelos.",
  clave: "oxxo femsa lider de tienda comisionista comision mercantil 7-eleven iconn franquicia circle k circulo cck extra modelorama grupo modelo operacion estandarizada planograma reabasto auditoria faltantes inventario comparacion",
  actividades: ["Visita un OXXO, un 7-Eleven o un Circle K y observa: acomodo, refrigeradores, caja, servicios y número de personas. Compáralo con tu tienda.", "Llena la tabla comparativa de la lección 26.8 con la información que obtengas de las empresas."],
  sims: ["S14"], herr: ["C14"], gen: [],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["rel", "Relaciona cada cadena con su modelo en México.", [["OXXO", "Comisión mercantil (y tiendas con empleados)"], ["7-Eleven", "Franquicia (Iconn)"], ["Circle K", "Comisionistas (según la prensa)"], ["Modelorama", "Tienda de fabricante con socios"]], "Cuatro modelos."],
    ["num", "¿Cuántas tiendas OXXO había en México al cierre de 2025?", 24297, "tiendas", "Informe de FEMSA."],
    ["vf", "Grupo Modelo vendió las tiendas Extra a Círculo K en 2014.", true, "878 tiendas, autorizado por la autoridad de competencia."]
  ]),
  lecciones: [
    {
      id: "26-1", e: true, t: "OXXO: líder de tienda y comisión mercantil", d: "Cómo funciona el modelo de la cadena más grande de México.", min: 40,
      preg: "¿Por qué no se puede «comprar» un OXXO?",
      obj: ["Describir el modelo de comisión mercantil de OXXO.", "Conocer las cifras oficiales de la cadena.", "Distinguir datos oficiales de datos no verificados."],
      txt: `## La cadena
| Dato | Valor | Estado |
|---|---|---|
| Tiendas OXXO en México (cierre 2025) | **24,297** | {oficial} |
| Tiendas OXXO en América (cierre 2025) | 25,587 | {oficial} |
| Crecimiento en México vs. 2024 | +4.7 % (23,206 → 24,297) | {secundaria} |
| Cierre neto de ubicaciones en México en 2025 | 158 | {secundaria} |
| Dueño | FEMSA (división Proximidad Américas) | {oficial} |

Fuente: [FEMSA, informe anual 2025](https://www.femsa.com/en/press-room/press-release/femsa-presents-2025-integrated-annual-report-and-reaffirms-focus-on-profitability-discipline-and-sustainable-growth/).

## El modelo: comisión mercantil
- OXXO **no vende franquicias** {oficial}.
- La **mayoría** de sus tiendas las opera un **líder de tienda** con contrato de **comisión mercantil**; otras, **empleados directos** de la empresa {oficial} ([Expansión, 2026](https://expansion.mx/empresas/2026/08/28/quieres-poner-oxxo-necesitas-administrar-tienda-franquicia)).
- Para ser líder de tienda **no se requiere inversión monetaria**: se buscan capacidades de liderazgo y administración {oficial}.
- El líder dirige un equipo de alrededor de **seis personas** {secundaria}.
- Los requisitos varían por plaza; se consultan directamente con la empresa {secundaria}.

## La comisión
En la comisión mercantil, una persona (comisionista) realiza actos de comercio **por cuenta de otra** (comitente) a cambio de una retribución {secundaria}. Según un reportaje de Forbes, el comisionista recibe alrededor del **3 % de las ventas**, con lo que cubre los gastos laborales de su equipo, mientras la empresa paga luz y renta {nv}. Esa cifra no tiene fecha ni fuente oficial.

## Lo que esto significa
Ser líder de tienda se parece más a **administrar un negocio ajeno con incentivos** que a ser dueño. Las habilidades que necesitas son las de este curso: caja, inventario, merma, personal, servicio y seguridad.`,
      dentro: `FEMSA también opera Bara, su formato de descuento (786 tiendas en el segundo trimestre de 2026 {secundaria}), y tiene presencia en otros países. La escala de OXXO se apoya en centros de distribución, sistemas de reabasto y procesos iguales en todas las tiendas (lección 15.8). El líder de tienda ejecuta esos procesos y administra a su equipo.`,
      ej: { tit: "Un cálculo ilustrativo (con dato no verificado)", txt: `Si una tienda vendiera $900,000 al mes y la comisión fuera de 3 % {nv}: comisión $27,000. Con un equipo de 6 personas cuyo costo total fuera de $14,000 cada una (ejemplo), la nómina sería $84,000: la cuenta no cerraría. Este ejemplo muestra por qué **las cifras reales del contrato** (porcentaje, qué cubre la empresa, qué cubre el comisionista) son indispensables antes de decidir. No uses cifras de prensa para decidir.` },
      herr: "C14",
      vida: "Si te interesa ser líder de tienda, pide a la empresa por escrito: cómo se calcula la comisión, qué gastos cubres tú y cuáles la empresa, y cómo se manejan los faltantes.",
      err: ["Creer que OXXO vende franquicias.", "Decidir con cifras de prensa sin fecha.", "Pensar que ser comisionista es lo mismo que ser dueño."],
      ejer: [["¿Bajo qué contrato opera la mayoría de las tiendas OXXO?", "Comisión mercantil."], ["¿Qué datos pedirías a la empresa antes de ser líder de tienda?", "Cálculo de la comisión, gastos que cubre cada parte y manejo de faltantes e inventario."]],
      quiz: qz([
        ["vf", "Para ser líder de tienda OXXO se requiere una inversión monetaria inicial, según la empresa.", false, "La empresa dice que no."],
        ["om", "¿Qué empresa es dueña de OXXO?", ["FEMSA", "Iconn", "Grupo Modelo", "Walmart"], 0, "Fomento Económico Mexicano."],
        ["vf", "La cifra de comisión de 3 % para OXXO está verificada en una fuente oficial.", false, "Es un dato de prensa no verificado."],
        ["om", "¿Cuántas personas tiene aproximadamente el equipo de un líder de tienda?", ["1", "6", "50", "200"], 1, "Según la información difundida."],
        ["vf", "Algunas tiendas OXXO las operan empleados directos de la empresa.", true, "No todas son de comisionistas."]
      ]),
      res: ["OXXO tiene 24,297 tiendas en México (2025).", "No vende franquicias: usa comisión mercantil y empleados.", "El líder no hace inversión monetaria, según la empresa.", "La comisión exacta no es pública; la de prensa no está verificada.", "Pide las condiciones por escrito antes de decidir."]
    },
    {
      id: "26-2", t: "OXXO: qué pone la empresa y qué pone el comisionista", d: "Repartir responsabilidades y riesgos.", min: 35,
      preg: "Si se descompone el refrigerador o falta mercancía en un OXXO, ¿quién paga?",
      obj: ["Distinguir aportaciones de la empresa y del comisionista.", "Identificar los riesgos para el comisionista.", "Formular preguntas antes de firmar."],
      txt: `## Reparto general (según información pública; los detalles dependen del contrato)
| Aporta la empresa | Aporta el comisionista |
|---|---|
| Local, equipo e imagen | Su trabajo y liderazgo |
| Mercancía y reabasto | Administración diaria |
| Sistemas, procesos y capacitación | Contratar y dirigir al equipo {nv} |
| Proveedores y precios | Cuidar caja, inventario, merma y servicio |
| Luz y renta, según la prensa {nv} | Cumplir estándares y auditorías |

## Riesgos para quien opera
- **Faltantes e inventario**: según la prensa, el comisionista responde por pérdidas y mermas y firma pagarés sobre el inventario {nv}.
- **Nómina**: si la comisión paga al equipo, una baja de ventas o una rotación alta afectan directamente su ingreso {nv}.
- **Seguridad**: asaltos y extorsiones afectan a cualquier tienda (M23).
- **Terminación**: condiciones de salida según contrato.

## Ventajas
- No arriesgas tu capital en local, equipo e inventario {oficial}.
- Marca líder con clientes desde el primer día.
- Procesos probados y capacitación.

## Preguntas antes de firmar
1. ¿Cómo se calcula la comisión y cuándo se paga?
2. ¿Qué gastos cubro yo y cuáles la empresa?
3. ¿Cómo se manejan faltantes, mermas y robos? ¿Qué documentos firmo?
4. ¿Quién contrata y quién es patrón del equipo?
5. ¿Cómo y por qué se puede terminar el contrato?
6. ¿Qué apoyo hay ante asaltos o extorsiones?`,
      dentro: `Las condiciones de la comisión mercantil no son públicas en detalle. Un reportaje de Forbes señaló inconformidades de algunos comisionistas con las responsivas de inventario {nv}. Otras personas valoran la oportunidad de administrar sin invertir capital. Lo correcto es leer el contrato y hablar con líderes de tienda actuales.`,
      ej: { tit: "La merma como ingreso perdido (ejemplo ficticio)", txt: `Si un comisionista respondiera por la merma y su tienda perdiera $8,000 al mes en robo hormiga y caducidad, ese monto podría salir de su ingreso. Con las técnicas de M16 y M23, bajarla a $3,000 significaría $5,000 más para él. En este modelo, administrar bien la merma es administrar el propio sueldo.` },
      vida: "Escribe las seis preguntas de la lección y úsalas si alguna vez evalúas ser comisionista de una cadena.",
      err: ["Firmar responsivas sin entenderlas.", "No preguntar quién es el patrón del equipo.", "Subestimar el riesgo de faltantes."],
      ejer: [["Menciona tres aportaciones de la empresa.", "Local y equipo, mercancía y sistemas (también capacitación y proveedores)."], ["Menciona dos riesgos para el comisionista.", "Responder por faltantes y mermas, y que la nómina dependa de la comisión."]],
      quiz: qz([
        ["om", "En el modelo de OXXO, ¿quién pone la mercancía?", ["La empresa", "El comisionista", "El cliente", "El SAT"], 0, "La empresa reabastece."],
        ["vf", "En comisión, administrar bien la merma puede afectar directamente el ingreso del operador.", true, "Si responde por ella."],
        ["om", "¿Qué conviene preguntar sobre el equipo de trabajo?", ["Quién contrata y quién es el patrón", "Su color favorito", "Nada", "Su signo"], 0, "Responsabilidad laboral."],
        ["vf", "Las condiciones de la comisión mercantil de OXXO son públicas en todo detalle.", false, "Se conocen por contrato."],
        ["om", "Una ventaja del modelo de comisión es…", ["No arriesgar capital en local y equipo", "Ser dueño del local", "No tener reglas", "No tener auditorías"], 0, "Según la empresa."]
      ]),
      res: ["La empresa pone local, equipo, mercancía y sistemas.", "El comisionista pone trabajo y administración.", "Riesgos: faltantes, nómina, seguridad y terminación.", "Ventaja: no arriesgar capital en el local.", "Pregunta todo por escrito antes de firmar."]
    },
    {
      id: "26-3", e: true, t: "7-Eleven México: franquicia de Iconn", d: "Una cadena de conveniencia que sí se franquicia.", min: 35,
      preg: "Si quieres ser dueño de una tienda de conveniencia de marca, ¿qué opciones hay?",
      obj: ["Describir el modelo de 7-Eleven en México.", "Conocer los datos disponibles y su estado.", "Identificar qué preguntar antes de invertir."],
      txt: `## La cadena en México
| Dato | Valor | Estado |
|---|---|---|
| Operador | **Iconn**, con sede en Monterrey | {secundaria} |
| Tiendas | Alrededor de **1,800** y 14,000 colaboradores (dato de la empresa citado por prensa); otras fuentes hablan de 1,800–2,000 | {secundaria} |
| Modelo | **Franquicia** | {secundaria} |
| Cuota inicial | Notas de prensa: de 100 mil a 1 millón de dólares según las ventas proyectadas | {nv} |
| Regalías | Existen, pero no se encontró porcentaje público para México | {nv} |
| Capacitación | Programa de entrenamiento para franquiciatarios | {secundaria} |

Fuentes: [Expansión, 2026](https://expansion.mx/empresas/2026/04/09/quien-es-el-dueno-de-7-eleven-quien-la-opera-en-mexico), [El CEO](https://elceo.com/negocios/cuando-llego-seven-eleven-a-mexico-asi-aterrizo-la-cadena-en-el-pais/), [De Dinero](https://www.dedinero.com.mx/ahorro-e-inversion/quieres-abrir-un-7-eleven-esto-cuesta-la-franquicia-y-estos-son-los-requisitos/).

Iconn también opera estaciones de servicio y anunció la compra del negocio de Shell Mobility en México, sujeta a autorización {secundaria}.

## Qué implica ser franquiciatario
- **Inviertes**: cuota, adaptación, inventario, fondo de caja, permisos, fianzas {nv}.
- **Eres dueño** de tu operación, con las reglas de la marca.
- **Pagas regalías** y quizá publicidad (lección 25.3).
- Puedes, según la información difundida, **crecer** a varias tiendas si cumples requisitos financieros y operativos {secundaria}.

## Antes de invertir
1. Pide la **circular de oferta de franquicia** (lección 25.4).
2. Calcula con [C14](#/herramienta/C14) en tres escenarios.
3. Habla con franquiciatarios actuales.
4. Revisa el contrato con abogado y contador.`,
      dentro: `En otros países, 7-Eleven es una de las redes de franquicias más grandes del mundo; en México la opera una empresa mexicana con su propio modelo. Que una marca sea grande en el mundo no garantiza el resultado de una tienda: la ubicación y la administración siguen siendo decisivas.`,
      ej: { tit: "Tres escenarios ilustrativos", txt: `Con datos inventados para practicar: inversión $3,000,000; ventas $1,100,000 al mes; margen bruto 26 %; gastos fijos $210,000; regalía y publicidad 5 %.
- Esperado: utilidad = 286,000 − 210,000 − 55,000 = **$21,000** → recuperación en 143 meses.
- Ventas +15 %: utilidad ≈ $55,650 → 54 meses.
- Ventas −15 %: utilidad ≈ −$13,650 → pérdida.
Con números así, la decisión depende de que la ubicación garantice ventas altas. **Usa los datos reales de la circular.**` },
      herr: "C14", sim: "S14",
      vida: "Si te interesa una franquicia de conveniencia, arma la tabla de tres escenarios con los datos que te dé la marca.",
      err: ["Usar cifras de prensa en lugar de la circular.", "No calcular el escenario malo.", "Pensar que la marca garantiza ventas."],
      ejer: [["¿Quién opera 7-Eleven en México?", "Iconn, con sede en Monterrey."], ["¿Qué documento pides antes de invertir?", "La circular de oferta de franquicia."]],
      quiz: qz([
        ["om", "¿Qué modelo usa 7-Eleven en México?", ["Franquicia", "Comisión mercantil", "Cooperativa", "Solo tiendas propias"], 0, "Operada por Iconn."],
        ["vf", "El porcentaje de regalías de 7-Eleven México se encontró publicado.", false, "No hay cifra pública verificada."],
        ["om", "Aproximadamente, ¿cuántas tiendas 7-Eleven hay en México según la empresa citada por prensa?", ["180", "1,800", "18,000", "24,297"], 1, "Alrededor de 1,800."],
        ["vf", "En una franquicia, el franquiciatario invierte y es dueño de su operación.", true, "Con reglas de la marca."],
        ["om", "¿Qué escenario es indispensable calcular?", ["Uno con ventas más bajas", "Solo el ideal", "Ninguno", "El del vecino"], 0, "Riesgo."]
      ]),
      res: ["7-Eleven México es franquicia operada por Iconn.", "≈ 1,800 tiendas según la empresa citada por prensa.", "Cuota y regalías: cifras de prensa no verificadas.", "El franquiciatario invierte y paga regalías.", "Pide la circular y calcula tres escenarios."]
    },
    {
      id: "26-4", t: "Circle K y la historia de Extra", d: "Comisionistas, financiamiento y una cadena que cambió de dueño.", min: 30,
      preg: "¿Qué pasó con las tiendas Extra?",
      obj: ["Conocer el modelo reportado de Circle K en México.", "Entender la venta de Extra y su conversión.", "Distinguir cifras de México y de otros países."],
      txt: `## Circle K en México
| Dato | Valor | Estado |
|---|---|---|
| Operador | Comercializadora Círculo CCK | {secundaria} |
| Modelo | **Comisionistas** con contrato de comisión mercantil; no ofrece franquicias individuales | {secundaria} |
| Financiamiento | Posibilidad de financiar 50 % o 100 % de la inversión inicial | {nv} |
| Tiendas | Alrededor de 1,189 (Circle K, Extra y Fiesta Market) | {nv} |

Fuente: [El Congresista, 2026](https://elcongresista.mx/circle-k-mexico-modelo-operativo-2026). La empresa no publica cifras oficiales de inversión según esa nota.

**Cuidado con mezclar países**: en Estados Unidos, la franquicia de Circle K reporta inversiones de cientos de miles a millones de dólares y regalía de 3 % más 1.5 % de publicidad {secundaria} ([Entrepreneur](https://www.entrepreneur.com/franchises/directory/circlek/329152)). **Esas cifras no aplican a México.**

## La historia de Extra
- **Grupo Modelo** tenía la cadena de conveniencia **Extra**.
- En **2014** vendió **878 tiendas** a **Círculo K**, operación autorizada por la autoridad de competencia, para enfocarse en la cerveza {secundaria} ([Expansión, 2014](https://expansion.mx/negocios/2014/07/22/cfce-autoriza-venta-de-tiendas-extra)).
- Las tiendas se convirtieron gradualmente a Circle K; algunas fuentes señalan que unas pocas siguieron con su nombre {secundaria}.

## Lecciones
1. Las cadenas **cambian de dueño y de marca**: un contrato debe prever qué pasa en ese caso.
2. Un fabricante puede preferir **no operar tiendas** (lección 1.8).
3. Verifica cifras **por país** y por fecha (lección 0.4).`,
      dentro: `Alimentation Couche-Tard, la empresa canadiense dueña de la marca Circle K a nivel mundial, reporta más de 17,000 tiendas en el mundo {secundaria}. En México, la marca la opera una empresa local con licencia. Esta diferencia entre la marca global y el operador local es común y cambia el modelo de negocio que te ofrecen.`,
      ej: { tit: "La pregunta del financiamiento", txt: `Si Circle K ofreciera financiar el 100 % de la inversión inicial {nv}, la pregunta clave sería: ¿cómo se paga ese financiamiento?, ¿con qué tasa?, ¿se descuenta de la comisión? Un «sin inversión» puede convertirse en una deuda. Pide el esquema completo por escrito.` },
      sim: "S14",
      vida: "Cuando leas una cifra sobre una cadena, anota de qué país y de qué año es antes de usarla.",
      err: ["Usar cifras de Estados Unidos para México.", "No preguntar cómo se paga un financiamiento.", "Ignorar qué pasa si la marca cambia de dueño."],
      ejer: [["¿A quién vendió Grupo Modelo las tiendas Extra y cuántas?", "A Círculo K; 878 tiendas, en 2014."], ["¿Por qué no usar la regalía de Circle K en Estados Unidos para México?", "Porque es otro país, otro operador y otro modelo."]],
      quiz: qz([
        ["om", "¿Qué modelo reporta la prensa para Circle K en México?", ["Comisionistas", "Franquicia individual", "Cooperativa", "Solo empleados"], 0, "Según El Congresista."],
        ["vf", "Las cifras de la franquicia de Circle K en Estados Unidos aplican a México.", false, "Son de otro país."],
        ["num", "¿Cuántas tiendas Extra se vendieron a Círculo K en 2014?", 878, "tiendas", "Según la prensa."],
        ["om", "¿Por qué vendió Grupo Modelo las tiendas Extra?", ["Para enfocarse en la cerveza", "Por orden judicial", "Por quiebra", "Por el IVA"], 0, "Según la información de 2014."],
        ["vf", "Un esquema «sin inversión» puede implicar una deuda que se paga después.", true, "Pregunta cómo se paga."]
      ]),
      res: ["Circle K en México opera con comisionistas, según la prensa.", "Cifras de inversión y tiendas no verificadas.", "No mezcles cifras de otros países.", "Extra fue vendida por Grupo Modelo a Círculo K en 2014.", "Pregunta cómo se paga cualquier financiamiento."]
    },
    {
      id: "26-5", t: "Modelorama: tienda de un fabricante", d: "Socios, cerveza y entregas.", min: 30,
      preg: "¿Qué gana y qué arriesga quien opera un Modelorama?",
      obj: ["Describir el modelo de Modelorama.", "Identificar ventajas y dependencias.", "Saber qué información pedir."],
      txt: `## Lo que se sabe
| Dato | Valor | Estado |
|---|---|---|
| Dueño de la marca | Grupo Modelo (AB InBev) | {secundaria} |
| Modelo | Tiendas de cerveza, botanas y complementos operadas con **socios** | {secundaria} |
| App de entregas | **Modelorama Now** (desde 2021), con más de 100 mil pedidos al mes | {secundaria} |
| Papel logístico | En 2026 se planteó usar las tiendas como centros de distribución para entregas | {secundaria} |
| Número de tiendas | Fuentes contradictorias: de 353 a 10 mil | {nv} |
| Requisitos e inversión | Se consultan en el portal de empresarios de Modelorama | {nv} |

Fuentes: [Forbes México](https://forbes.com.mx/?p=264553), [The Logistics World, 2026](https://thelogisticsworld.com/logistica-y-distribucion/tada-como-funciona-el-delivery-de-cerveza-de-grupo-modelo).

## Ventajas para el socio
- Marca conocida y producto con mucha demanda.
- Abasto directo del fabricante.
- Pedidos a domicilio por app.
- Apoyos de imagen y equipo.

## Dependencias y riesgos
- Surtido centrado en un fabricante: ¿puedes vender otras marcas?
- Precios y márgenes definidos en buena parte por el fabricante.
- Permiso de venta de alcohol y sus horarios (lección 3.4).
- Competencia: la cerveza también se vende en conveniencia y súper; un comentario de tenderos señala que la venta de Corona en OXXO afectó a algunos Modeloramas {nv}.

## Qué pedir
Condiciones de abasto, márgenes, exclusividad, inversión, propiedad del equipo y terminación, por escrito.`,
      dentro: `Grupo Modelo anunció inversión de 3,600 millones de dólares para 2025–2027, con apoyos a 300 mil pequeñas tiendas en tecnología y crédito {secundaria}. El fabricante tiene dos canales: sus tiendas especializadas y las tienditas. Si eres tendero, también eres socio comercial del fabricante, aunque no tengas un Modelorama.`,
      ej: { tit: "La comparación de Toño", txt: `Toño evalúa operar un Modelorama cerca de su casa. Pide por escrito: inversión, margen por caja, si puede vender refrescos y botanas de otras marcas, quién es dueño de los refrigeradores y qué pasa si cierra. Con eso calcula con C14 y lo compara con ampliar la sección de cerveza de la tienda de su mamá.` },
      herr: "C14", sim: "S14",
      vida: "Si vendes cerveza, revisa tu margen por caja y tu dependencia de un solo fabricante. ¿Qué pasaría si cambian las condiciones?",
      err: ["No preguntar por exclusividad.", "Olvidar el permiso de alcohol.", "Usar cifras contradictorias como si fueran ciertas."],
      ejer: [["Menciona dos ventajas y dos riesgos de operar un Modelorama.", "Ventajas: marca conocida y abasto directo. Riesgos: dependencia de un fabricante y permiso de alcohol."]],
      quiz: qz([
        ["om", "¿Qué app de entregas tiene Modelorama?", ["Modelorama Now", "BEES", "Juntos+", "SICAR"], 0, "Desde 2021."],
        ["vf", "El número de tiendas Modelorama está verificado en este curso.", false, "Las fuentes se contradicen."],
        ["om", "¿Qué conviene preguntar al fabricante?", ["Si puedes vender otras marcas", "Su color favorito", "Nada", "El clima"], 0, "Exclusividad."],
        ["vf", "Vender cerveza requiere un permiso específico.", true, "Lección 3.4."],
        ["om", "Grupo Modelo es parte de…", ["AB InBev", "FEMSA", "Iconn", "Soriana"], 0, "Cervecera global."]
      ]),
      res: ["Modelorama es la tienda de Grupo Modelo con socios.", "Modelorama Now hace entregas.", "Número de tiendas e inversión: no verificados.", "Ventaja: marca y abasto; riesgo: dependencia y permisos.", "Pide condiciones por escrito."]
    },
    {
      id: "26-6", t: "Operación estandarizada: planogramas, reabasto y auditorías", d: "Lo que hace que miles de tiendas funcionen igual.", min: 35,
      preg: "¿Por qué todos los OXXO se ven casi iguales por dentro?",
      obj: ["Explicar la estandarización en las cadenas.", "Identificar sus herramientas.", "Adaptarlas a una tienda independiente."],
      txt: `## Las herramientas de la estandarización
| Herramienta | Qué hace | Lección |
|---|---|---|
| **Manual de operación** | Procesos escritos para todo | 22.6 |
| **Planogramas** | Mismo acomodo por formato | 20.3 |
| **Reabasto automático** | Pedidos con datos de venta | 15.8 |
| **Listas de apertura y cierre** | Rutinas iguales cada día | 20.7, 20.8 |
| **Capacitación** | Igual para todos | 22.6 |
| **Indicadores** | Ventas, merma, disponibilidad, servicio | M29 |
| **Auditorías** | Revisiones de caja, inventario, higiene, imagen | 13.3, 24.1 |
| **Cliente incógnito** | Evaluar el servicio sin avisar | 21.2 |

## Por qué funciona
- **Calidad igual** en todas las tiendas: el cliente confía.
- **Aprendizaje rápido**: un empleado nuevo sigue el manual.
- **Comparación**: si todas hacen lo mismo, la que tiene peores números muestra un problema.

## Para una tienda independiente
No necesitas miles de tiendas para beneficiarte:
1. Escribe tu **manual** (aunque sea de 10 páginas).
2. Toma **fotos** de cómo debe verse cada anaquel.
3. Usa **listas** diarias.
4. Mide **5 indicadores** cada semana.
5. Haz una **autoauditoría** mensual de caja, inventario e higiene.

Si algún día abres una segunda sucursal (M30), ya tendrás tu «sistema».`,
      dentro: `La estandarización es lo que hace posible el modelo de franquicia y de comisionista: la empresa puede confiar una tienda a una persona porque los procesos están escritos y se auditan. Es también lo que un franquiciante vende cuando habla de su «sistema».`,
      ej: { tit: "La autoauditoría de Doña Lupe", txt: `Primer lunes de cada mes, 45 minutos: arqueo sorpresa (10 min), conteo de 20 productos A (15 min), autoverificación de higiene (10 min) y revisión de 10 etiquetas de precio (10 min). Anota resultados en una hoja y compara con el mes anterior.` },
      sim: "S15",
      vida: "Diseña tu autoauditoría mensual de 45 minutos con 4 revisiones y agéndala.",
      err: ["Pensar que la estandarización es solo para cadenas.", "Tener procesos solo en la cabeza del dueño.", "No auditar nunca."],
      ejer: [["Menciona cinco herramientas de estandarización.", "Manual, planogramas, reabasto, listas diarias y auditorías (también capacitación, indicadores, cliente incógnito)."]],
      quiz: qz([
        ["vf", "La estandarización permite comparar tiendas y detectar problemas.", true, "Si todas hacen lo mismo."],
        ["om", "¿Qué es un «cliente incógnito»?", ["Alguien que evalúa el servicio sin avisar", "Un ladrón", "Un proveedor", "Un inspector del SAT"], 0, "Evaluación del servicio."],
        ["vf", "Una tienda independiente no puede tener un sistema estandarizado.", false, "Puede con manual, fotos, listas e indicadores."],
        ["om", "¿Qué revisa una autoauditoría?", ["Caja, inventario, higiene y precios", "El clima", "La competencia", "Nada"], 0, "Control interno."],
        ["om", "¿Qué vende un franquiciante cuando habla de su «sistema»?", ["Procesos estandarizados", "Solo el logotipo", "El IVA", "Clientes garantizados"], 0, "Operación probada."]
      ]),
      res: ["Manual, planogramas, reabasto, listas, capacitación, indicadores y auditorías.", "Dan calidad igual y aprendizaje rápido.", "Permiten comparar y detectar problemas.", "La tienda independiente puede tener su propio sistema.", "Es la base de franquicias y comisionistas."]
    },
    {
      id: "26-7", t: "Responsabilidad por faltantes e inventario", d: "Quién paga cuando falta mercancía o dinero.", min: 30,
      preg: "En un contrato con una cadena, ¿qué significa «responder por el inventario»?",
      obj: ["Entender cómo se asigna la responsabilidad por faltantes.", "Medir el riesgo de faltantes antes de aceptar un modelo.", "Aplicar controles que protegen a quien opera."],
      txt: `## Tres esquemas posibles
| Esquema | Quién absorbe la merma | Ejemplo |
|---|---|---|
| **Dueño independiente** | Tú, porque la mercancía es tuya | Tiendita propia |
| **Franquiciatario** | Tú, porque la mercancía es tuya | Franquicia |
| **Comisionista** | Según contrato: puede ser total, parcial o con límites | Comisión mercantil; la prensa reporta pagarés por inventario en algún caso {nv} |

## Medir el riesgo antes de aceptar
1. Pregunta la **merma promedio** de las tiendas de la red y de esa tienda en particular.
2. Pregunta **cómo se mide** (inventarios, auditorías) y **quién cuenta**.
3. Pregunta si hay **límites** o tolerancias.
4. Calcula: si la merma fuera 1 %, 2 % o 3 % de las ventas, ¿cuánto te tocaría pagar y cuánto te quedaría de ingreso?

## Ejemplo de cálculo (ficticio)
Ventas $800,000; ingreso del operador antes de merma $30,000.
| Merma | Monto | Ingreso del operador si la absorbe toda |
|---|---|---|
| 1 % | $8,000 | $22,000 |
| 2 % | $16,000 | $14,000 |
| 3 % | $24,000 | $6,000 |

## Controles que te protegen
Todo lo de M13, M16 y M23: recepción contada y firmada, conteos cíclicos, arqueos por turno, usuarios individuales, cámaras, productos de riesgo detrás del mostrador. En un modelo donde respondes por el inventario, estos controles son tu **seguro**.`,
      dentro: `En cualquier cadena, la merma es un indicador que se mide en cada tienda. Lo que cambia entre modelos es quién la paga. Antes de aceptar operar una tienda ajena, conocer la merma histórica de esa ubicación es tan importante como conocer sus ventas.`,
      ej: { tit: "La pregunta que cambió la decisión", txt: `A un conocido de Doña Lupe le ofrecen operar una tienda de conveniencia de una cadena (ficticia). Pregunta la merma histórica: 2.6 % de ventas por robos en esa esquina. Con el cálculo, su ingreso bajaría a menos de la mitad. Pide otra ubicación con merma de 0.9 %.` },
      sim: "S11",
      vida: "Si operas una tienda donde respondes por el inventario, calcula tu ingreso con merma de 1 %, 2 % y 3 %.",
      err: ["Aceptar responsabilidad por inventario sin conocer la merma histórica.", "No participar en los conteos.", "No aplicar controles."],
      ejer: [["Ventas $500,000 y merma 2 %. ¿Monto de merma?", "$10,000."], ["¿Qué preguntas haces sobre la merma antes de aceptar?", "Merma promedio de la red y de la tienda, cómo se mide, quién cuenta y si hay límites."]],
      quiz: qz([
        ["num", "Ventas $600,000 y merma 1.5 %. ¿Monto de merma?", 9000, "$", "600,000 × 0.015."],
        ["vf", "En una tienda propia, la merma la absorbe el dueño.", true, "La mercancía es suya."],
        ["om", "¿Qué dato conviene pedir de una ubicación antes de operarla?", ["Su merma histórica", "Su color", "Su número de puertas", "Nada"], 0, "Riesgo de faltantes."],
        ["vf", "Los controles de inventario protegen a quien responde por él.", true, "Son su seguro."],
        ["om", "¿Qué conviene en los conteos de inventario de los que respondes?", ["Participar o tener representante", "No ir", "Firmar sin ver", "Nada"], 0, "Transparencia."]
      ]),
      res: ["Dueño y franquiciatario absorben su merma.", "El comisionista, según su contrato.", "Pide la merma histórica y cómo se mide.", "Calcula tu ingreso con varios niveles de merma.", "Los controles son tu seguro."]
    },
    {
      id: "26-8", t: "Comparación de modelos", d: "Tienda propia, comisión, franquicia y tienda de fabricante en una tabla.", min: 40,
      preg: "Si tuvieras que elegir hoy, ¿qué modelo te conviene?",
      obj: ["Comparar los modelos con criterios claros.", "Relacionar cada modelo con perfiles de persona.", "Preparar la decisión del módulo 28."],
      txt: `## Tabla comparativa
| Criterio | Tienda propia | Comisionista (ej. OXXO) | Franquicia (ej. 7-Eleven) | Tienda de fabricante (ej. Modelorama) |
|---|---|---|---|---|
| Inversión | Toda tuya | Según la empresa, sin inversión monetaria en OXXO {oficial} | Alta: cuota, local, equipo, inventario {nv} | Variable {nv} |
| Dueño de la mercancía | Tú | La empresa | Tú | Tú o según acuerdo |
| Ingreso | Utilidad | Comisión | Utilidad menos regalías | Utilidad |
| Libertad de surtido y precios | Total | Baja | Baja–media | Baja–media |
| Marca y clientes desde el día 1 | No | Sí | Sí | Sí |
| Sistema y capacitación | Lo construyes tú | De la empresa | Del franquiciante | Del fabricante |
| Riesgo principal | Ventas y administración | Faltantes, nómina, terminación {nv} | Inversión y regalías | Dependencia de un fabricante |
| Puedes venderlo o heredarlo | Sí | No (no es tuyo) | Con autorización | Según acuerdo |

## Perfiles
- **Tienda propia**: quieres libertad y construir patrimonio; aceptas el riesgo y el trabajo de crear tu sistema.
- **Comisionista**: tienes capacidad de liderazgo pero no capital; aceptas reglas y el riesgo de faltantes.
- **Franquicia**: tienes capital y quieres un sistema probado; aceptas regalías y reglas.
- **Fabricante**: te interesa un producto específico con demanda; aceptas dependencia.

## Antes de decidir
Llena esta tabla con **datos reales** de las opciones que tengas, no con supuestos. En el [simulador S14](#/simulacion/S14) y en el módulo 28 harás la comparación con números a cinco años.`,
      dentro: `Las propias cadenas usan modelos mixtos: OXXO tiene tiendas con comisionistas y con empleados {oficial}; muchas marcas combinan tiendas propias y franquiciadas. No hay un modelo «mejor»: cada uno reparte de forma distinta la inversión, el control y el riesgo.`,
      ej: { tit: "Las preferencias de Doña Lupe", txt: `Doña Lupe califica del 1 al 5 lo que más le importa: libertad (5), patrimonio para sus hijos (5), riesgo bajo (3), marca (2). La tienda propia gana en sus prioridades. Toño, que no tiene capital y le interesa aprender a operar, califica distinto: para él, ser comisionista unos años podría ser una escuela.` },
      sim: "S14", herr: "C14",
      vida: "Califica del 1 al 5 tus prioridades: libertad, patrimonio, riesgo bajo, marca, inversión baja. Compara con la tabla.",
      err: ["Elegir modelo por moda.", "Comparar con datos incompletos.", "No considerar si puedes vender o heredar el negocio."],
      ejer: [["¿En qué modelo eres dueño de la mercancía y pagas regalías?", "En la franquicia."], ["¿Qué modelo conviene a alguien con liderazgo pero sin capital?", "Comisionista (según condiciones reales)."]],
      quiz: qz([
        ["om", "¿En qué modelo el negocio no es tuyo y no puedes venderlo?", ["Comisionista", "Tienda propia", "Franquicia con autorización", "Ninguno"], 0, "Administras por cuenta de la empresa."],
        ["vf", "La tienda propia da más libertad de surtido y precios.", true, "Total libertad."],
        ["om", "¿Qué modelo implica pagar regalías?", ["Franquicia", "Tienda propia", "Comisionista siempre", "Ninguno"], 0, "Por usar la marca y el sistema."],
        ["vf", "Existe un modelo que es el mejor para todas las personas.", false, "Depende de prioridades y recursos."],
        ["om", "¿Con qué datos conviene comparar?", ["Datos reales de cada opción", "Supuestos", "Rumores", "Anuncios"], 0, "Información verificada."]
      ]),
      res: ["Compara inversión, propiedad, ingreso, libertad y riesgo.", "Tienda propia: libertad y patrimonio.", "Comisionista: sin capital, con reglas y riesgo de faltantes.", "Franquicia: sistema probado con inversión y regalías.", "Decide con datos reales y tus prioridades."]
    }
  ]
});
