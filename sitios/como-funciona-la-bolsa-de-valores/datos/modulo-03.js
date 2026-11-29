// M3. Fondos de inversión, ETFs y otros instrumentos
registrarModulo("M3", [
{ n: "3.1", t: "Fondos de inversión", min: 40, e: true,
  sit: "Diego no tiene tiempo para analizar empresas una por una. Un ejecutivo del banco le ofrece «un fondo de inversión que invierte en muchas empresas, administrado por expertos». ¿Qué es exactamente un fondo y cómo gana o pierde dinero?",
  obj: ["Explicar qué es un fondo de inversión y cómo se valúan sus títulos.", "Identificar quién administra, distribuye y vigila un fondo.", "Reconocer ventajas, costos y riesgos de invertir a través de fondos."],
  exp: `## Una canasta común

Un **fondo de inversión** reúne el dinero de muchas personas y lo invierte en una cartera de valores: acciones, bonos o ambos. Cada inversionista compra **títulos** (también llamados acciones del fondo) que representan una parte de toda la cartera. Si la cartera sube de valor, cada título vale más; si baja, vale menos.

La idea es sencilla: con $1,000 Diego no podría comprar acciones de 50 empresas o bonos de 20 emisores. En un fondo, su dinero se junta con el de miles de personas y así puede tener, de forma indirecta, una pequeña parte de toda esa cartera. Además, la cartera la administran profesionales.

## El precio del título

El valor de cada título de un fondo se calcula todos los días:

precio del título = (valor de todos los activos del fondo − sus pasivos y gastos) ÷ número de títulos en circulación

Por ejemplo, si un fondo tiene activos por $500 millones, gastos acumulados por $1 millón y 100 millones de títulos, cada título vale (500 − 1) ÷ 100 = **$4.99**. Cuando Diego compra o vende títulos del fondo, normalmente lo hace a ese precio calculado por un tercero independiente (en México, una valuadora o proveedor de precios) y no en la bolsa, a diferencia de un ETF.

## Quién participa

- **Operadora de fondos**: la empresa que crea y administra el fondo; decide qué comprar y vender según la política del fondo.
- **Distribuidora**: quien te vende los títulos; puede ser un banco, una casa de bolsa o una distribuidora especializada.
- **Custodio**: guarda los valores del fondo, separados del patrimonio de la operadora.
- **Valuadora**: calcula el precio diario del título.
- **CNBV**: autoriza y supervisa a los fondos y a sus operadoras.

Un punto importante: los activos del fondo **no pertenecen a la operadora**. Si la operadora quebrara, los valores del fondo siguen siendo de los inversionistas.

## El prospecto y el documento con información clave

Todo fondo tiene un **prospecto** que explica su objetivo, en qué puede invertir, sus límites, su horizonte recomendado, su liquidez (cada cuándo puedes comprar o vender títulos) y sus comisiones. Además, en México debe haber un **documento con información clave para la inversión**, más breve, con lo esencial. Antes de invertir, revisa al menos:

1. **Objetivo y tipo de fondo**: ¿deuda, acciones, mixto? ¿en México o en el extranjero?
2. **Horizonte recomendado**: corto, mediano o largo plazo.
3. **Liquidez**: ¿puedes vender diario, cada semana, cada mes? ¿con cuántos días de aviso?
4. **Comisiones**: de administración, por compra o venta, y otras.
5. **Rendimientos históricos** comparados con su **índice de referencia**, sabiendo que el pasado no garantiza el futuro.
6. **Riesgo**: muchas operadoras muestran una calificación o un indicador de riesgo de mercado.

## Ventajas

- **Diversificación** con poco dinero.
- **Administración profesional**.
- **Liquidez** razonable en muchos fondos.
- **Comodidad**: no tienes que elegir valores uno por uno.
- **Montos mínimos bajos** en muchos casos.

## Costos y desventajas

- **Comisiones**: la más importante es la **comisión de administración**, un porcentaje anual sobre tu dinero que se descuenta del precio del título; la verás con detalle en la lección 3.5.
- **No hay garantía**: el rendimiento de un fondo de acciones puede ser negativo, igual que el de las acciones que tiene.
- **Gestión activa no siempre gana**: muchos fondos activos rinden menos que su índice de referencia después de comisiones (lección 3.4).
- **Conflictos de interés**: quien te vende el fondo puede ganar comisiones por venderte ciertos productos.
- **Menos control**: no decides qué valores compra el fondo.

## Fondos abiertos y cerrados

- En un **fondo abierto**, el fondo emite títulos nuevos cuando alguien invierte y los recompra cuando alguien sale. Es el caso típico en México.
- En un **fondo cerrado**, el número de títulos es fijo y, para salir, debes venderle tus títulos a otro inversionista en la bolsa.

## ¿Cómo gana o pierde dinero Diego en un fondo?

Exactamente igual que la cartera: si las acciones y bonos que tiene el fondo suben y pagan dividendos o intereses, el precio del título sube; si bajan, baja. Diego gana o pierde la diferencia entre el precio al que compró y el precio al que vende sus títulos, menos los impuestos que correspondan. Los dividendos e intereses que recibe el fondo normalmente se reinvierten y se reflejan en el precio del título.

## ¿Es para Diego?

Un fondo puede ser una buena forma de empezar para quien quiere diversificación sin elegir valores, siempre que **entienda en qué invierte el fondo, cuánto cobra y cuándo puede retirar su dinero**. Lo que nunca debe hacer es comprar un fondo solo porque «rindió mucho el año pasado» o porque el ejecutivo dice que «es seguro».

## Una analogía

Un fondo se parece a una cooperativa de compras: cada quien pone una cantidad distinta, el administrador compra al mayoreo y todos reciben su parte proporcional de lo que se compró. Si los productos suben de valor, todos ganan en proporción; si bajan, todos pierden en la misma proporción.`,
  clave: "Un **fondo de inversión** reúne el dinero de muchos inversionistas en una cartera administrada por profesionales. Cada **título** vale (activos − pasivos) ÷ títulos en circulación, calculado diariamente. Ventajas: **diversificación**, administración profesional y montos bajos. Costos: **comisiones** y ninguna garantía de rendimiento.",
  mx: "En México los fondos se rigen por la **Ley de Fondos de Inversión**, los administran **operadoras** autorizadas por la **CNBV** y los venden **distribuidoras** (bancos, casas de bolsa y distribuidoras independientes). Cada fondo publica su **prospecto** y un **documento con información clave**. Revisa comisiones y liquidez en el sitio de la operadora. {{v:2026|cnbv}}",
  ej: { p: "Un fondo tiene activos por $250 millones, pasivos y gastos por $0.5 millones y 50 millones de títulos. Diego invierte $3,000. Un año después los activos valen $270 millones (pasivos $0.6 millones) y hay 52 millones de títulos.",
    pasos: ["Precio inicial: (250 − 0.5) ÷ 50 = $4.99 por título.", "Títulos de Diego: 3,000 ÷ 4.99 ≈ 601.2 títulos.", "Precio final: (270 − 0.6) ÷ 52 ≈ $5.181.", "Valor de Diego: 601.2 × 5.181 ≈ $3,114.8.", "Rendimiento: 3,114.8 ÷ 3,000 − 1 ≈ 3.8 %, ya descontadas las comisiones del fondo y antes de impuestos."],
    r: "La inversión de Diego pasa de $3,000 a unos $3,115 (+3.8 %). Que haya más títulos no lo afecta: se emitieron a otros inversionistas al precio del día." },
  real: { t: "La CNBV publica estadísticas del sector de fondos de inversión en México, incluidos sus activos netos por tipo de fondo. Los fondos de deuda concentran la mayor parte de los activos, por encima de los fondos de renta variable.", f: "CNBV, portafolio de información del sector de fondos de inversión", u: "https://www.gob.mx/cnbv", v: "2025" },
  err: ["Elegir un fondo solo por su rendimiento del último año.", "No leer el prospecto ni revisar la comisión de administración.", "Invertir en un fondo de acciones el dinero que necesitarás en pocos meses.", "Pensar que un fondo bancario está garantizado como un depósito."],
  act: { p: "Busca el documento con información clave de un fondo de deuda y uno de renta variable de cualquier operadora mexicana. Anota para cada uno: objetivo, horizonte, liquidez y comisión de administración.", s: "Encontrarás, por ejemplo: fondo de deuda de corto plazo con liquidez diaria y horizonte corto; fondo de renta variable con horizonte largo y liquidez diaria o a 48 horas, con una comisión de administración mayor. Compara las comisiones entre series del mismo fondo: suelen ser más bajas para montos mayores." },
  q: [
    ["¿Qué es un fondo de inversión?", ["Un préstamo del banco", "Una cartera común que reúne el dinero de muchos inversionistas", "Una acción individual", "Un seguro de vida"], 1, "Cada inversionista tiene títulos que representan una parte de la cartera."],
    ["¿Cómo se calcula el precio del título de un fondo?", ["Lo fija el ejecutivo del banco", "(Activos − pasivos) ÷ títulos en circulación", "Precio de ayer + 1 %", "Por subasta en la bolsa"], 1, "Se calcula diariamente."],
    ["Si la operadora del fondo quiebra, los valores del fondo siguen siendo de los inversionistas.", ["Verdadero", "Falso"], 0, "Los activos del fondo están separados del patrimonio de la operadora."],
    ["¿Qué documento explica el objetivo, la liquidez y las comisiones de un fondo?", ["El estado de cuenta", "El prospecto (y el documento con información clave)", "La factura", "El recibo de nómina"], 1, "Siempre léelo antes de invertir."],
    ["Un fondo de acciones de un banco tiene rendimiento garantizado.", ["Verdadero", "Falso"], 1, "Puede perder valor igual que las acciones que tiene."]
  ],
  res: ["Un fondo reúne dinero de muchos en una cartera profesional.", "El precio del título se calcula cada día.", "Participan operadora, distribuidora, custodio y valuadora, bajo supervisión de la CNBV.", "Revisa objetivo, horizonte, liquidez y comisiones en el prospecto.", "No hay rendimiento garantizado y las comisiones importan."],
  g: ["fondo-inversion", "prospecto", "comision-administracion", "diversificacion", "liquidez"], h: [] },

{ n: "3.2", t: "Fondos en México y las Afores", min: 35,
  sit: "Diego revisa su estado de cuenta de la Afore y ve que tiene casi $60,000 ahorrados de su trabajo. Se sorprende: «¿Entonces ya invierto en la bolsa?». También le ofrecen fondos de deuda, de renta variable y «de cobertura». ¿Cómo se clasifican?",
  obj: ["Clasificar los fondos de inversión en México por tipo de activo y horizonte.", "Explicar qué son las Afores y las Siefores generacionales.", "Reconocer las series de un fondo y por qué cobran distinto."],
  exp: `## Los grandes tipos de fondos

En México los fondos se clasifican, en términos generales, en:

| Tipo | En qué invierte | Para qué horizonte suele servir | Riesgo típico |
|---|---|---|---|
| **Fondos de deuda de corto plazo** | CETES, reportos, pagarés y bonos muy cortos | Días a meses; liquidez | Bajo |
| **Fondos de deuda de mediano y largo plazo** | Bonos M, Udibonos, deuda corporativa | 1 a varios años | Medio: sensibles a las tasas |
| **Fondos de deuda corporativa** | Certificados bursátiles de empresas | 1 a varios años | Medio: riesgo de crédito |
| **Fondos de renta variable** | Acciones mexicanas o extranjeras | 5 años o más | Alto |
| **Fondos mixtos o balanceados** | Combinación de deuda y acciones | Varios años | Medio |
| **Fondos de cobertura cambiaria o en dólares** | Instrumentos en dólares o ligados al tipo de cambio | Depende | Riesgo cambiario |
| **Fondos de fondos o de índices** | Otros fondos o ETFs | Depende | Depende |

La normativa también distingue a los fondos por la **calificación de su riesgo de mercado** y su **calidad crediticia** (en los de deuda), con escalas que la operadora debe publicar.

## Series: el mismo fondo, distintas comisiones

Un mismo fondo suele tener varias **series** de títulos (por ejemplo, para personas físicas con montos chicos, para montos grandes, para personas morales o para planes de retiro). Todas invierten en la misma cartera, pero **cobran comisiones distintas**, así que su rendimiento neto es diferente. Por eso, al comparar fondos, hay que comparar la **serie** que te corresponde. A veces, por invertir un monto mayor, accedes a una serie con menor comisión.

## Liquidez de los fondos

Cada fondo define cuándo puedes **comprar** y **vender** títulos y cuándo se **liquida** la operación (cuándo llega el dinero a tu cuenta). Por ejemplo:

- Fondo de deuda de corto plazo: vendes hoy y recibes el dinero hoy o mañana.
- Fondo de renta variable: vendes hoy y recibes el dinero en 48 o 72 horas.
- Algunos fondos solo permiten vender una vez por semana o por mes.

Además, en situaciones extraordinarias los fondos pueden limitar las ventas. Si el dinero es tu fondo de emergencia, necesitas liquidez diaria y bajo riesgo.

## Las Afores: tu fondo para el retiro

En México, los trabajadores afiliados al IMSS (y, con reglas distintas, al ISSSTE) tienen una **cuenta individual para el retiro**, administrada por una **Afore** (Administradora de Fondos para el Retiro). Cada bimestre, tu patrón, el gobierno y tú aportan a esa cuenta. La Afore invierte el dinero a través de **Siefores** (Sociedades de Inversión Especializadas en Fondos para el Retiro).

Desde finales de 2019 funcionan las **Siefores generacionales**: tu dinero se asigna a una Siefore según tu **año de nacimiento**. Cuando eres joven, la Siefore tiene más acciones y otros activos de mayor riesgo y mayor rendimiento esperado; conforme te acercas al retiro, va pasando gradualmente a instrumentos más estables. Es la idea de ajustar el riesgo al horizonte, que verás en el módulo 12.

Así que sí: **Diego ya es inversionista indirecto en la bolsa** a través de su Afore. Las Afores invierten en bonos del gobierno, deuda corporativa, acciones mexicanas y extranjeras, FIBRAs y otros instrumentos, dentro de los límites que fija la regulación.

## Lo que conviene saber de tu Afore

- **Comisión**: las Afores cobran una comisión anual sobre el saldo, con un **tope** fijado por la regulación. {{v:2026|consar}}
- **Rendimiento neto**: la CONSAR publica un indicador de rendimiento neto de cada Afore para cada Siefore; puedes compararlas y **cambiarte** de Afore según las reglas vigentes.
- **Aportaciones voluntarias**: puedes ahorrar más en tu Afore, con posibles beneficios fiscales en ciertos casos (deducibles o a largo plazo; verifica las reglas con el SAT).
- **Volatilidad**: tu saldo puede bajar en algunos meses cuando caen los mercados; es un ahorro de muy largo plazo, y las minusvalías temporales no son pérdidas mientras no retires.

## Otros vehículos que verás

- **Planes personales de retiro** ofrecidos por bancos, aseguradoras y operadoras, con beneficios fiscales bajo ciertas reglas.
- **Seguros con componente de inversión**: combinan seguro y ahorro; suelen tener costos altos y conviene entenderlos muy bien antes de contratarlos.

## Qué preguntar antes de contratar un fondo

1. ¿En qué invierte exactamente y en qué moneda?
2. ¿Cuál es la comisión de administración de **mi serie**?
3. ¿Cada cuándo puedo vender y en cuántos días recibo mi dinero?
4. ¿Cuál ha sido su rendimiento neto frente a su índice de referencia en 5 y 10 años?
5. ¿Qué riesgo tiene según su calificación o su indicador de riesgo?

## Fondos en dólares y del extranjero

Algunos fondos mexicanos invierten en acciones o bonos de otros países. Su rendimiento en pesos depende del desempeño de esos valores y del tipo de cambio. Si el peso se fortalece mucho, un fondo internacional puede rendir poco en pesos aunque sus valores hayan subido en dólares; si el peso se debilita, ocurre lo contrario.`,
  clave: "Los fondos en México se dividen en **deuda** (corto, mediano y largo plazo, corporativa), **renta variable**, **mixtos** y otros. Un mismo fondo tiene varias **series** con comisiones distintas. Las **Afores** invierten tu ahorro para el retiro a través de **Siefores generacionales** según tu año de nacimiento: ya eres inversionista indirecto en la bolsa.",
  mx: "La **CONSAR** publica las comisiones y el **indicador de rendimiento neto** de cada Afore. Puedes consultar tu estado de cuenta, hacer aportaciones voluntarias y cambiarte de Afore conforme a las reglas vigentes. Verifica en el sitio oficial los topes de comisión y las reglas actuales. {{v:2026|consar}}",
  ej: { p: "Dos series del mismo fondo de renta variable tienen el mismo rendimiento bruto de 10 % anual. La serie para montos chicos cobra 2.0 % de comisión y la de montos mayores 1.0 %. Diego invierte $50,000 durante 10 años.",
    pasos: ["Rendimiento neto serie chica: ≈ 10 % − 2 % = 8 % anual.", "Rendimiento neto serie grande: ≈ 10 % − 1 % = 9 % anual.", "Valor a 10 años, serie chica: 50,000 × 1.08¹⁰ ≈ $107,946.", "Valor a 10 años, serie grande: 50,000 × 1.09¹⁰ ≈ $118,368.", "Diferencia: ≈ $10,422 solo por la comisión."],
    r: "Un punto de comisión le cuesta a Diego unos $10,400 en 10 años sobre $50,000; vale la pena revisar la serie." },
  real: { t: "Desde diciembre de 2019 el Sistema de Ahorro para el Retiro opera con Siefores generacionales: cada trabajador es asignado a una Siefore según su año de nacimiento, y la estrategia de inversión se vuelve más conservadora conforme se acerca la edad de retiro.", f: "CONSAR, Siefores generacionales", u: "https://www.gob.mx/consar", v: "2019" },
  err: ["No saber en qué Afore estás ni cuánto rinde frente a otras.", "Comparar fondos sin fijarte en la serie y su comisión.", "Usar un fondo con liquidez mensual como fondo de emergencia.", "Asustarte por una baja temporal de tu Afore y querer retirar sin necesidad."],
  act: { p: "Consulta en el sitio de la CONSAR el indicador de rendimiento neto de las Afores para tu Siefore generacional. Anota la mejor, la peor y en cuál estás tú.", s: "La respuesta depende de tu año de nacimiento y de la fecha de consulta. Lo importante es comparar el rendimiento neto de largo plazo, no el del último mes, y revisar también el servicio de la Afore." },
  q: [
    ["¿Qué tipo de fondo suele ser más adecuado para el fondo de emergencia?", ["Renta variable", "Deuda de corto plazo con liquidez diaria", "Fondo de cobertura", "Fondo con liquidez mensual"], 1, "Se necesita bajo riesgo y liquidez inmediata."],
    ["Dos series del mismo fondo pueden tener rendimientos netos distintos porque…", ["Invierten en cosas distintas", "Cobran comisiones distintas", "Una es ilegal", "Pagan impuestos distintos siempre"], 1, "La cartera es la misma; cambian las comisiones."],
    ["¿Con qué criterio se asigna tu Siefore generacional?", ["Tu salario", "Tu año de nacimiento", "Tu estado de residencia", "Tu banco"], 1, "Según tu fecha de nacimiento."],
    ["Las Afores pueden invertir en acciones.", ["Verdadero", "Falso"], 0, "Dentro de los límites regulatorios invierten en acciones, bonos, FIBRAs y otros."],
    ["¿Quién publica el rendimiento neto comparativo de las Afores?", ["El SAT", "La CONSAR", "La BMV", "El INEGI"], 1, "La Comisión Nacional del Sistema de Ahorro para el Retiro."]
  ],
  res: ["Hay fondos de deuda, renta variable, mixtos y otros.", "Cada fondo tiene series con comisiones distintas.", "Revisa la liquidez: cuándo puedes vender y cuándo recibes el dinero.", "Las Afores invierten tu retiro mediante Siefores generacionales.", "Compara rendimientos netos y comisiones en la CONSAR."],
  g: ["fondo-inversion", "afore", "siefore", "comision-administracion", "horizonte"], h: ["C2"] },

{ n: "3.3", t: "ETFs", min: 40, e: true,
  sit: "Un amigo de Diego le dice: «Compra un ETF del S&P 500 y ya tienes 500 empresas con una sola compra». Diego no entiende cómo puede ser eso posible con un solo clic, ni en qué se diferencia de un fondo de inversión.",
  obj: ["Explicar qué es un ETF y cómo replica un índice.", "Diferenciar un ETF de un fondo de inversión tradicional.", "Identificar los riesgos y costos de los ETFs, incluidos los apalancados e inversos."],
  exp: `## Un fondo que se compra como acción

Un **ETF** (*exchange-traded fund*, fondo cotizado en bolsa) es un fondo de inversión cuyos títulos **cotizan en la bolsa** y se compran y venden durante el día como si fueran acciones. La mayoría de los ETFs buscan **replicar un índice**: si el índice S&P 500 sube 1 %, el ETF que lo replica sube aproximadamente 1 %, menos sus costos.

Con una sola compra, Diego puede tener una pequeña parte de cientos o miles de empresas. Por eso los ETFs se volvieron una de las formas más populares de diversificar.

## Cómo funciona por dentro

El ETF es un fondo que tiene una cartera de valores (por ejemplo, las acciones del índice que replica). Su emisor crea y cancela títulos en grandes bloques mediante **participantes autorizados** (grandes instituciones financieras): cuando hay mucha demanda, entregan al fondo las acciones del índice y reciben títulos nuevos del ETF; cuando hay muchas ventas, hacen lo contrario. Este mecanismo mantiene el precio del ETF en la bolsa **muy cerca del valor de su cartera**. Si el precio se aleja, los participantes ganan comprando lo barato y vendiendo lo caro hasta cerrar la diferencia.

## ETF contra fondo tradicional

| | ETF | Fondo de inversión tradicional |
|---|---|---|
| Dónde se compra | En la bolsa, con una casa de bolsa | Con la distribuidora del fondo |
| Precio | Cambia durante el día, según el mercado | Uno por día, calculado al cierre |
| Tipo de orden | A mercado, limitada, stop | Solicitud de compra o venta |
| Gestión | Casi siempre pasiva (replica un índice) | Puede ser activa o pasiva |
| Costos | Generalmente bajos + comisión de la casa de bolsa al comprar/vender | Comisión de administración, a veces más alta |
| Transparencia | Publica su cartera con frecuencia | Publica su cartera periódicamente |

## Tipos de ETFs

- **De índices amplios de acciones**: S&P 500, mercado total de Estados Unidos, índices mundiales, mercados emergentes, el S&P/BMV IPC.
- **Sectoriales o temáticos**: tecnología, salud, energía limpia, robótica. Son menos diversificados y más volátiles.
- **De bonos**: bonos del gobierno de Estados Unidos, bonos corporativos, bonos mexicanos.
- **De materias primas**: oro, plata, petróleo (algunos usan contratos de futuros, con efectos que pueden alejarlos del precio al contado).
- **De dividendos**, de «valor», de «crecimiento» y otros estilos.
- **Apalancados e inversos**: buscan dar 2 o 3 veces el movimiento **diario** de un índice, o el movimiento contrario. **No son para principiantes**: como se rebalancean cada día, en periodos largos y volátiles pueden perder mucho aunque el índice termine igual (lo verás en el ejemplo).

## Ventajas

- **Diversificación inmediata** con poco dinero.
- **Costos bajos** en los ETFs de índices amplios.
- **Transparencia**: sabes qué tiene.
- **Liquidez**: se compran y venden durante el día (en ETFs grandes).

## Riesgos y costos

- **Riesgo de mercado**: si el índice cae 30 %, el ETF cae alrededor de 30 %. Diversificar no elimina las caídas del mercado.
- **Error de réplica**: la diferencia entre el rendimiento del ETF y el del índice, por costos y por cómo replica.
- **Diferencial de compraventa**: en ETFs poco negociados puede ser amplio.
- **Comisión de la casa de bolsa** al comprar y vender, más IVA.
- **Riesgo cambiario** si el ETF invierte en otra moneda.
- **Productos complejos**: los apalancados, inversos o de futuros pueden comportarse distinto de lo que esperas.

## ETFs en México

En México los ETFs se compran de dos formas:

1. **ETFs listados en México**, llamados también **TRACs** (títulos referenciados a acciones). El primero, de 2002, replicaba al índice de la BMV.
2. **ETFs extranjeros listados en el SIC**, que se compran en pesos pero cuyo valor sigue a la cartera en dólares u otra moneda.

En ambos casos, se compran con una casa de bolsa usando órdenes como las de las acciones.

## El ETF y Diego

Para alguien como Diego, un ETF de un índice amplio y barato puede ser una forma sencilla de diversificar. Pero debe preguntarse: ¿qué índice replica?, ¿qué tan diversificado es?, ¿cuánto cobra (gasto total anual)?, ¿en qué moneda está?, ¿qué tan líquido es? Y sobre todo: ¿puedo aguantar caídas de 30 % o más sin vender?

## El gasto total de un ETF

Los ETFs de índices amplios y muy grandes suelen tener gastos totales anuales de décimas de punto porcentual, a veces de apenas centésimas. Los ETFs temáticos o de estrategias especiales cobran más. Aun así, recuerda sumar la comisión de tu casa de bolsa y el IVA cada vez que compras o vendes.

## Réplica física y sintética

La mayoría de los ETFs compran directamente los valores del índice (réplica **física**), a veces todos y a veces una muestra representativa. Otros usan contratos con bancos para entregar el rendimiento del índice (réplica **sintética**), lo que agrega riesgo de contraparte. Para un principiante, los ETFs de réplica física de índices amplios son los más sencillos de entender.`,
  clave: "Un **ETF** es un fondo que **cotiza en bolsa** y casi siempre **replica un índice**: con una compra tienes una parte de muchas empresas o bonos. Se compra con una casa de bolsa y órdenes como las de una acción. Ventajas: diversificación, bajo costo y transparencia. Riesgos: caídas del mercado, error de réplica, diferencial, tipo de cambio y productos **apalancados o inversos** que no son para principiantes.",
  mx: "En México hay ETFs locales (**TRACs**) y ETFs extranjeros en el **SIC**. Ambos se compran en pesos a través de una casa de bolsa, con comisión más IVA. Los extranjeros tienen riesgo cambiario y reglas fiscales particulares (lección 6.7). Revisa en la BMV o BIVA qué ETFs están listados. {{v:2026|bmv}}",
  ej: { p: "Un índice sube 10 % un día y cae 9.09 % al día siguiente, así que vuelve exactamente a su nivel inicial. Compara un ETF normal con un ETF apalancado 2× diario, ambos empezando en $100.",
    pasos: ["ETF normal día 1: 100 × 1.10 = 110; día 2: 110 × (1 − 0.0909) = 100.", "ETF 2× día 1: 100 × (1 + 0.20) = 120.", "ETF 2× día 2: 120 × (1 − 0.1818) = 98.18.", "El índice terminó igual, pero el ETF apalancado perdió 1.8 %; con muchos días volátiles, la pérdida se acumula."],
    r: "El ETF normal vuelve a $100; el apalancado termina en $98.18. Por eso los apalancados no sirven para mantener a largo plazo." },
  real: { t: "El primer ETF de gran éxito en Estados Unidos, que replica al S&P 500, se lanzó en enero de 1993. En México, el primer TRAC, que replicaba al índice de la BMV, se listó en 2002.", f: "Historia de los ETFs (State Street Global Advisors) y BMV", u: "https://www.bmv.com.mx", v: "2025" },
  err: ["Pensar que un ETF no puede caer porque está diversificado.", "Comprar ETFs apalancados o inversos para largo plazo.", "Elegir un ETF temático de moda sin entender su concentración.", "Olvidar el riesgo cambiario de los ETFs del SIC."],
  act: { p: "Elige dos ETFs (uno de índice amplio y uno temático) y anota: índice que replican, número de empresas, gasto total anual, moneda y caída máxima en algún año difícil.", s: "Típicamente el de índice amplio tendrá cientos de empresas y un gasto anual muy bajo, y el temático pocas decenas de empresas, mayor gasto y caídas más profundas en años malos. Verifica los datos en el sitio del emisor." },
  q: [
    ["¿Qué es un ETF?", ["Un bono del gobierno", "Un fondo que cotiza en bolsa y suele replicar un índice", "Una acción preferente", "Un seguro"], 1, "Se compra y vende como una acción."],
    ["¿En qué se diferencia de un fondo tradicional?", ["El ETF cotiza durante el día en la bolsa", "El ETF no tiene cartera", "El ETF no tiene riesgo", "El ETF solo invierte en bonos"], 0, "Su precio cambia durante la sesión."],
    ["Los ETFs apalancados son adecuados para mantener a largo plazo.", ["Verdadero", "Falso"], 1, "Se rebalancean a diario y pueden perder aunque el índice termine igual."],
    ["¿Qué riesgo agregan los ETFs del SIC?", ["Ninguno", "Riesgo cambiario", "Riesgo de no poder venderlos nunca", "Riesgo de dilución"], 1, "Su valor depende de una moneda extranjera."],
    ["Si el índice que replica un ETF cae 25 %, el ETF…", ["Sube", "Cae aproximadamente 25 %", "No cambia", "Cae 50 %"], 1, "Replicar un índice incluye sus caídas."]
  ],
  res: ["Un ETF es un fondo que cotiza en bolsa y suele replicar un índice.", "Se compra con una casa de bolsa usando órdenes como las de acciones.", "Ofrece diversificación y costos bajos, pero no elimina el riesgo de mercado.", "Los ETFs apalancados e inversos son productos complejos.", "En México hay TRACs y ETFs extranjeros en el SIC."],
  g: ["etf", "trac", "indice", "sic", "gestion-pasiva", "riesgo-cambiario"], h: [] },

{ n: "3.4", t: "Gestión pasiva y gestión activa", min: 40, e: true,
  sit: "El ejecutivo del banco le dice a Diego que su fondo «tiene expertos que eligen las mejores acciones», mientras que su amigo le dice que «nadie le gana al índice». ¿Quién tiene razón?",
  obj: ["Distinguir gestión activa y pasiva.", "Interpretar la evidencia sobre cuántos fondos activos superan a su índice.", "Explicar por qué los costos son decisivos en el resultado."],
  exp: `## Dos filosofías

- **Gestión activa**: un equipo de analistas y gestores elige qué valores comprar, cuándo y en qué proporción, con el objetivo de **superar** a un índice de referencia (por ejemplo, ganarle al S&P/BMV IPC).
- **Gestión pasiva**: el fondo simplemente **replica** un índice, comprando sus valores en la misma proporción. No intenta ganarle; intenta igualarlo al menor costo posible.

## La aritmética de Sharpe

El economista William Sharpe, Premio Nobel, explicó en un artículo de 1991 («The Arithmetic of Active Management») un argumento muy sencillo:

1. Todos los inversionistas juntos **son** el mercado. El rendimiento promedio de todos, antes de costos, es el rendimiento del mercado.
2. Los inversionistas pasivos obtienen el rendimiento del mercado, antes de costos.
3. Por lo tanto, los inversionistas activos, **en conjunto**, también deben obtener el rendimiento del mercado antes de costos: lo que unos ganan de más, otros lo ganan de menos.
4. Pero los activos tienen **costos más altos** (analistas, más operaciones, comisiones). Así que, **después de costos**, el inversionista activo promedio debe ganar menos que el pasivo promedio.

No dice que ningún fondo activo pueda ganarle al índice: algunos lo hacen. Dice que **en promedio no pueden**, y que el problema es saber de antemano cuáles lo harán.

## Qué dice la evidencia

S&P Dow Jones Indices publica desde hace años los reportes **SPIVA**, que comparan a los fondos activos con sus índices de referencia en Estados Unidos, Europa, América Latina (incluido México) y otras regiones. De forma consistente, encuentran que:

- En periodos largos (10 a 15 años), **la gran mayoría de los fondos activos de acciones rinde menos** que su índice de referencia; en el caso de grandes empresas de Estados Unidos, alrededor de 9 de cada 10 en 15 años, según varios reportes.
- Los fondos que fueron los mejores en un periodo **rara vez siguen siendo los mejores** en el siguiente (persistencia baja).
- Muchos fondos activos **desaparecen** o se fusionan, a menudo después de malos resultados, lo que hace que las estadísticas sin ajustar parezcan mejores de lo que fueron.

Los porcentajes exactos varían por región y periodo, así que conviene consultarlos directamente. {{v:2025}}

## Por qué es tan difícil ganarle al índice

- **Costos**: una comisión de 1.5 % a 2 % al año es un obstáculo enorme cuando el mercado rinde, por ejemplo, 8 %.
- **Competencia**: los precios los fijan millones de participantes bien informados; encontrar acciones «mal valuadas» es difícil (la hipótesis de los mercados eficientes de Eugene Fama).
- **Más operaciones**: comprar y vender genera costos de transacción e impuestos.
- **Comportamiento**: los gestores también tienen sesgos y presiones para no alejarse demasiado del índice.

## Entonces, ¿la gestión activa no sirve?

Tiene su lugar:

- En mercados **menos eficientes** o con poca información, un buen gestor puede tener más oportunidades (aunque la evidencia sigue siendo mixta).
- Algunos inversionistas valoran otras cosas: menor volatilidad, criterios éticos o de sostenibilidad, ingresos estables.
- Hay gestores con historiales largos y buenos, aunque identificarlos **de antemano** es lo difícil.

Lo importante es saber que, si pagas por gestión activa, estás apostando a que tu gestor estará entre la minoría que supera al índice después de costos, de manera sostenida.

## La idea de John Bogle

**John C. Bogle** fundó Vanguard en 1975 y en 1976 lanzó el primer fondo indexado para el público general, que replicaba al S&P 500. Al principio se burlaron de él («el error de Bogle», lo llamaron algunos). Su argumento era la aritmética de los costos: «en la inversión, obtienes aquello por lo que **no** pagas». Hoy los fondos y ETFs indexados manejan una parte enorme de los activos invertidos en el mundo.

## Cómo decidir

| Pregunta | Si la respuesta es sí… |
|---|---|
| ¿Quieres el rendimiento del mercado con poco esfuerzo y bajo costo? | Gestión pasiva (fondos o ETFs indexados) |
| ¿Crees haber encontrado un gestor excepcional, con historial largo, costos razonables y una filosofía que entiendes? | Gestión activa, quizá para una parte de tu cartera |
| ¿Te ofrecen un fondo activo caro solo por su rendimiento del último año? | Desconfía |

Recuerda: un fondo indexado no evita las caídas del mercado; solo evita quedarse muy por debajo de él por costos o malas decisiones.

## Cómo evaluar a un fondo activo

Si aun así consideras un fondo activo, compáralo siempre con su **índice de referencia** y con un fondo indexado equivalente, **después de comisiones**, en periodos de al menos 5 a 10 años, y revisa si el gestor que logró esos resultados sigue a cargo. Un buen año aislado dice muy poco: el azar explica muchos resultados de corto plazo.

## La paradoja de la indexación

Si todos invirtieran de forma pasiva, nadie analizaría las empresas y los precios dejarían de reflejar información. Por eso siempre habrá espacio para inversionistas activos que hacen ese trabajo. La pregunta para ti no es si la gestión activa debe existir, sino si vale la pena que **tú** pagues por ella.`,
  clave: "La **gestión activa** intenta superar a un índice; la **pasiva** lo replica al menor costo. Según la **aritmética de Sharpe**, en promedio y **después de costos**, los activos deben rendir menos que los pasivos. Los reportes **SPIVA** muestran que la mayoría de los fondos activos rinde menos que su índice en periodos largos. **Los costos** son decisivos.",
  mx: "S&P Dow Jones Indices publica el reporte **SPIVA América Latina**, que incluye a los fondos de acciones mexicanas comparados con el **S&P/BMV IPC**. En México hay fondos indexados y ETFs (TRACs) que replican al IPC y a índices extranjeros vía el SIC. Compara siempre la comisión de cada opción. {{v:2025}}",
  ej: { p: "Un índice rinde 8 % anual durante 25 años. Un fondo indexado cobra 0.1 % y un fondo activo cobra 1.8 % y, antes de costos, rinde igual que el índice. Diego invierte $100,000.",
    pasos: ["Indexado: rendimiento neto ≈ 7.9 % → 100,000 × 1.079²⁵ ≈ $668,700.", "Activo: rendimiento neto ≈ 6.2 % → 100,000 × 1.062²⁵ ≈ $450,800.", "Diferencia: ≈ $217,900.", "El fondo activo tendría que ganarle al índice por 1.7 puntos al año, cada año, solo para empatar."],
    r: "En 25 años, la diferencia de costos le cuesta a Diego unos $218,000 de cada $100,000 iniciales." },
  real: { t: "Los reportes SPIVA de S&P Dow Jones Indices encuentran de forma consistente que la mayoría de los fondos activos de acciones rinde menos que su índice de referencia en horizontes de 10 a 15 años, en Estados Unidos y en otras regiones.", f: "S&P Dow Jones Indices, SPIVA Scorecards", u: "https://www.spglobal.com/spdji/es/research-insights/spiva/", v: "2025" },
  err: ["Elegir un fondo activo por su gran rendimiento del último año.", "Ignorar la comisión porque «es solo 2 %».", "Creer que un fondo indexado no puede caer.", "Pensar que la gestión pasiva significa no tener ningún plan."],
  act: { p: "Con la calculadora C2, compara cuánto tendrías en 30 años con $2,000 mensuales al 7.9 % (indexado) y al 6.2 % (activo caro). Usa un monto inicial de $0.", s: "Aproximadamente $2.9 millones al 7.9 % contra $2.0 millones al 6.2 % (cifras redondeadas, capitalización mensual). La diferencia ronda $900,000 por costos." },
  q: [
    ["¿Qué busca un fondo de gestión pasiva?", ["Superar al índice", "Replicar al índice al menor costo", "Evitar todas las caídas", "Invertir solo en bonos"], 1, "Igualar al índice, no ganarle."],
    ["Según la aritmética de Sharpe, después de costos, el inversionista activo promedio…", ["Gana más que el pasivo", "Gana menos que el pasivo", "Gana igual", "No se puede saber"], 1, "Porque tiene costos más altos."],
    ["¿Qué muestran los reportes SPIVA en periodos largos?", ["Que casi todos los fondos activos superan al índice", "Que la mayoría de los fondos activos rinde menos que su índice", "Que los índices siempre pierden", "Que los costos no importan"], 1, "Consistentemente en distintas regiones."],
    ["¿Quién lanzó el primer fondo indexado para el público general?", ["Warren Buffett", "John C. Bogle", "Benjamin Graham", "Peter Lynch"], 1, "En 1976, con Vanguard."],
    ["Un fondo indexado evita las caídas del mercado.", ["Verdadero", "Falso"], 1, "Replica al índice, incluidas sus caídas."]
  ],
  res: ["Activa intenta ganarle al índice; pasiva lo replica.", "En promedio y después de costos, los activos rinden menos que los pasivos.", "La mayoría de los fondos activos no supera a su índice en periodos largos.", "Los costos se acumulan durante décadas.", "Ningún enfoque elimina las caídas del mercado."],
  g: ["gestion-activa", "gestion-pasiva", "fondo-indexado", "referencia", "mercados-eficientes", "ter"], h: ["C2"] },

{ n: "3.5", t: "Los costos de un fondo", min: 35,
  sit: "Diego compara dos fondos parecidos: uno cobra 0.30 % al año y otro 2.10 %. «Es casi lo mismo, apenas un par de puntos», piensa. ¿De verdad es casi lo mismo?",
  obj: ["Identificar los distintos costos de un fondo y de un ETF.", "Calcular el efecto de las comisiones a largo plazo.", "Encontrar las comisiones en los documentos de un fondo."],
  exp: `## Los costos que pagas

Invertir en un fondo tiene varios costos, algunos visibles y otros no tanto:

| Costo | Qué es | Cómo se cobra |
|---|---|---|
| **Comisión de administración** | Pago anual a la operadora por gestionar el fondo | Porcentaje del saldo, descontado diariamente del precio del título |
| **Comisión por desempeño** | Pago extra si el fondo supera cierta meta (en algunos fondos) | Porcentaje de la ganancia extra |
| **Comisiones por compra o venta** | Cobros al entrar o salir del fondo (en algunos fondos o distribuidoras) | Porcentaje del monto o cuota fija |
| **Otros gastos del fondo** | Custodia, valuación, auditoría, proveeduría de precios | Incluidos en el gasto total |
| **Costos de transacción internos** | Lo que paga el fondo al comprar y vender valores | Reducen el rendimiento, no siempre aparecen en el porcentaje |
| **Comisión de la casa de bolsa** (en ETFs) | Al comprar y vender el ETF en la bolsa | Porcentaje o cuota por operación, más IVA |
| **Diferencial de compraventa** (en ETFs) | Diferencia entre el precio de compra y el de venta | Implícito en cada operación |
| **IVA** | Impuesto sobre las comisiones | 16 % sobre la comisión en México |

El indicador más usado para comparar fondos es el **gasto total** (en inglés *total expense ratio*, TER), que suma la comisión de administración y otros gastos del fondo como porcentaje anual del dinero invertido.

## Por qué un «par de puntos» es muchísimo

Una comisión de 2 % al año parece pequeña porque la comparamos con el monto invertido. Pero hay que compararla con el **rendimiento**: si una cartera rinde 8 % al año, una comisión de 2 % se lleva **la cuarta parte de tu ganancia** cada año. Y como el costo se cobra año tras año sobre un saldo que crece, su efecto se **compone**.

Un cálculo sencillo con $100,000 y un rendimiento bruto de 8 % anual:

| Comisión anual | Valor a 10 años | Valor a 20 años | Valor a 30 años |
|---|---|---|---|
| 0.10 % | ≈ $213,900 | ≈ $457,500 | ≈ $978,600 |
| 0.50 % | ≈ $206,100 | ≈ $424,800 | ≈ $875,500 |
| 1.00 % | ≈ $196,700 | ≈ $387,000 | ≈ $761,200 |
| 2.00 % | ≈ $179,100 | ≈ $320,700 | ≈ $574,300 |

(Aproximación restando la comisión del rendimiento: 8 % − comisión.)

A 30 años, pagar 2 % en lugar de 0.1 % te deja con **cerca de $400,000 menos**, más del 40 % de lo que podrías haber tenido. La diferencia la cobra el administrador, con tu dinero, sin importar si el fondo gana o pierde.

## Cómo encontrar las comisiones

- **Fondos en México**: el **prospecto** y el **documento con información clave** muestran la comisión de administración de cada serie, las comisiones por compra y venta y otros gastos. Muchas operadoras publican también el **rendimiento neto** de cada serie.
- **ETFs**: el sitio del emisor del ETF publica su gasto total anual; además, tu casa de bolsa cobra comisión por cada compra y venta.
- **Afores**: la CONSAR publica la comisión de cada Afore.

## ¿Más caro significa mejor?

No necesariamente. En muchos productos pagar más compra más calidad, pero en los fondos **la comisión es una de las pocas cosas que puedes controlar con certeza**, mientras que el rendimiento futuro es incierto. Varios estudios, incluidos los de la firma Morningstar, han encontrado que el costo es uno de los mejores predictores del rendimiento futuro de un fondo: **en promedio, los fondos más baratos han rendido mejor que los más caros de su misma categoría**.

## Las comisiones de la casa de bolsa en los ETFs

Con un ETF pagas un gasto anual bajo, pero también la comisión de tu casa de bolsa cada vez que compras o vendes. Si haces muchas compras pequeñas con una comisión mínima fija, el costo por operación puede ser alto en proporción. Por ejemplo, una comisión mínima de $10 + IVA en una compra de $500 equivale a 2.3 % de golpe. Por eso conviene revisar si tu casa de bolsa cobra mínimos y planear compras de un tamaño razonable (lo verás en la lección 6.5).

## Preguntas que debes hacer

1. ¿Cuál es el **gasto total anual** de mi serie o del ETF?
2. ¿Hay comisiones por **entrar, salir** o por **desempeño**?
3. ¿Cuánto me cobra mi **casa de bolsa** por operación (con IVA)?
4. ¿Hay **cuotas** mensuales o por custodia en mi cuenta?
5. ¿Cuánto costaría lo mismo con una alternativa más barata?

## Ejemplo de lectura de un documento

En el documento con información clave de un fondo podrías leer algo como: «Serie BF: comisión de administración 1.20 % anual; comisión por servicios de distribución incluida; otras comisiones: 0.05 %». Eso significa que, aunque nunca veas un cobro en tu estado de cuenta, el precio del título ya trae descontado cerca de 1.25 % al año, más IVA según corresponda.`,
  clave: "Los costos de un fondo incluyen la **comisión de administración**, otros gastos (juntos, el **gasto total anual**), posibles comisiones por **entrada, salida o desempeño**, y en los ETFs la **comisión de la casa de bolsa**, el **diferencial** y el **IVA**. Las comisiones se **componen**: 2 % al año puede costar más de 40 % de tu patrimonio en 30 años.",
  mx: "En México, sobre las comisiones se cobra **IVA (16 %)**. El prospecto de cada fondo muestra las comisiones por serie, y la **CONDUSEF** y la **CONSAR** publican comparativos de algunas comisiones (por ejemplo, de Afores). Verifica siempre la comisión vigente en el documento oficial. {{v:2026|condusef}}",
  ej: { p: "Diego invierte $1,000 al mes durante 25 años en un fondo que rinde 8 % bruto. Compara una comisión de 0.3 % contra una de 2.1 %.",
    pasos: ["Rendimiento neto aproximado: 7.7 % contra 5.9 %.", "Con C2 (capitalización mensual): a 7.7 % se acumulan ≈ $888,000.", "A 5.9 % se acumulan ≈ $680,000.", "Aportó lo mismo en ambos casos: 300 × $1,000 = $300,000.", "Diferencia: ≈ $208,000, casi 70 % de todo lo que aportó."],
    r: "La comisión más alta le cuesta unos $208,000 en 25 años; «un par de puntos» no es poco." },
  real: { t: "Un estudio de Morningstar («Predictive Power of Fees», 2016) encontró que, en distintas categorías de fondos, los fondos con menores costos tuvieron más probabilidades de sobrevivir y de superar a sus pares que los fondos más caros.", f: "Morningstar, «Predictive Power of Fees: Why Mutual Fund Fees Are So Important» (2016)", u: "https://www.morningstar.com", v: "2016" },
  err: ["Comparar comisiones contra el monto invertido en vez de contra el rendimiento.", "Olvidar el IVA sobre las comisiones.", "Hacer muchas compras pequeñas con comisión mínima fija.", "Creer que el fondo más caro es el mejor."],
  act: { p: "Calcula cuánto pagas en un año de comisión de administración con $80,000 invertidos al 1.5 % anual más IVA, y compáralo con un fondo de 0.4 % más IVA.", s: "1.5 %: 80,000 × 0.015 = $1,200 + IVA (16 %) = $1,392. 0.4 %: 80,000 × 0.004 = $320 + IVA = $371.20. Diferencia: $1,020.80 en un solo año, que se repite y se compone." },
  q: [
    ["¿Qué mide el gasto total anual (TER) de un fondo?", ["Su rendimiento", "Sus gastos anuales como porcentaje del dinero invertido", "Su riesgo", "Sus impuestos"], 1, "Suma la comisión de administración y otros gastos."],
    ["Si un fondo rinde 8 % bruto y cobra 2 %, ¿qué parte de la ganancia se lleva la comisión?", ["2 %", "Una cuarta parte", "La mitad", "Nada"], 1, "2 de 8 = 25 %."],
    ["En México, a las comisiones se les cobra IVA.", ["Verdadero", "Falso"], 0, "16 % sobre la comisión."],
    ["¿Qué costo extra tiene un ETF respecto a un fondo tradicional?", ["Ninguno", "La comisión de la casa de bolsa al comprar y vender", "El IPAB", "Un impuesto especial del 30 %"], 1, "Además del diferencial de compraventa."],
    ["Según varios estudios, en promedio los fondos más baratos rinden…", ["Peor que los caros", "Mejor que los caros de su categoría", "Igual", "No hay estudios"], 1, "El costo es uno de los mejores predictores."]
  ],
  res: ["Los fondos cobran administración y otros gastos; los ETFs además comisión de la casa de bolsa.", "Compara comisiones contra el rendimiento, no contra el monto.", "Las comisiones se componen y pesan mucho a largo plazo.", "En México se paga IVA sobre las comisiones.", "En promedio, más barato ha significado mejor rendimiento neto."],
  g: ["comision", "comision-administracion", "ter", "iva", "diferencial"], h: ["C2", "C3"] },

{ n: "3.6", t: "FIBRAs: bienes raíces en bolsa", min: 35,
  sit: "Diego siempre quiso «tener un local para rentar», pero con $5,000 no le alcanza. Su tío le cuenta que en la bolsa mexicana hay FIBRAs: «compras un pedacito de centros comerciales, oficinas o naves industriales y te pagan parte de las rentas». ¿Cómo funcionan y qué riesgos tienen?",
  obj: ["Explicar qué es una FIBRA y cómo genera ingresos para el inversionista.", "Identificar los tipos de FIBRAs y sus riesgos.", "Interpretar la distribución de una FIBRA."],
  exp: `## Qué es una FIBRA

**FIBRA** significa **Fideicomiso de Inversión en Bienes Raíces** (también se le llama Fideicomiso de Infraestructura y Bienes Raíces). Es un vehículo creado en México, parecido a los **REIT** de Estados Unidos, que reúne el dinero de muchos inversionistas para comprar, construir y **rentar inmuebles**: centros comerciales, oficinas, naves industriales, hoteles, hospitales, viviendas en renta, entre otros. Las FIBRAs emiten **certificados bursátiles fiduciarios inmobiliarios** (CBFI) que cotizan en la BMV o BIVA, y que cualquiera puede comprar con una casa de bolsa, como si fueran acciones.

## Cómo genera dinero

Una FIBRA cobra **rentas** a sus inquilinos. Con esas rentas paga sus gastos de operación, mantenimiento, administración e intereses de su deuda. Lo que queda se reparte a los tenedores de CBFI mediante **distribuciones** periódicas (normalmente trimestrales).

Para tener un tratamiento fiscal especial, las FIBRAs deben cumplir requisitos establecidos en la Ley del ISR. Entre los principales: invertir la mayor parte de su patrimonio en inmuebles destinados al arrendamiento y **distribuir al menos el 95 % de su resultado fiscal** del año a los inversionistas. Por eso suelen pagar distribuciones relativamente altas en comparación con muchas acciones. {{v:2026|sat}}

El inversionista puede ganar de dos formas, igual que con una acción:

1. **Distribuciones** (parte de las rentas).
2. **Cambio en el precio** del CBFI en la bolsa.

## Tipos de FIBRAs

| Tipo | Inmuebles | Qué mueve sus ingresos |
|---|---|---|
| Industrial | Naves y parques industriales | Manufactura, exportaciones, relocalización de empresas |
| Comercial | Centros y plazas comerciales | Consumo, tráfico de personas, comercio electrónico |
| Oficinas | Edificios corporativos | Empleo, trabajo remoto |
| Hotelera | Hoteles | Turismo, viajes de negocios |
| Diversificada | Varios tipos | Mezcla de lo anterior |
| Otras | Vivienda en renta, hospitales, educación, centros de datos | Depende del sector |

## Ventajas

- Acceso a bienes raíces con **poco dinero**.
- **Diversificación** entre muchos inmuebles e inquilinos.
- **Liquidez**: puedes vender tus CBFI en la bolsa, algo imposible con un local propio de un día para otro.
- **Administración profesional**: no tienes que buscar inquilinos ni arreglar el baño.
- **Distribuciones** periódicas.

## Riesgos

- **El precio cambia todos los días**: aunque los inmuebles no cambien de valor tan rápido, el precio del CBFI en la bolsa puede caer con fuerza en momentos de pánico o de tasas altas.
- **Tasas de interés**: cuando suben, las FIBRAs suelen bajar de precio porque sus distribuciones compiten con bonos que ahora pagan más, y porque su propia deuda se encarece.
- **Ocupación y rentas**: si los inmuebles se quedan vacíos o los inquilinos no pagan, bajan las distribuciones. En 2020, por ejemplo, las FIBRAs hoteleras y comerciales sufrieron mucho por la pandemia.
- **Deuda**: muchas FIBRAs usan préstamos para comprar inmuebles; demasiada deuda aumenta el riesgo.
- **Tipo de cambio**: muchas rentas industriales se cobran en dólares, lo que puede ser una ventaja o un riesgo según el peso.
- **Conflictos de interés**: en algunas FIBRAs el administrador cobra comisiones según el tamaño de los activos, lo que puede incentivar crecer más que ser rentable. Revisa la estructura de comisiones y gobierno corporativo.
- **Distribuciones no garantizadas**: pueden bajar o suspenderse.

## Rendimiento por distribución

Se calcula igual que el rendimiento por dividendo: distribuciones de los últimos 12 meses ÷ precio actual. Si un CBFI cuesta $28 y repartió $2.20 en el año, su rendimiento por distribución es 2.20 ÷ 28 ≈ 7.9 %. Un rendimiento muy alto puede ser señal de que el mercado espera que las distribuciones bajen.

Además, parte de la distribución puede ser **reembolso de capital** (te devuelven parte de tu propia inversión), que tiene un tratamiento fiscal distinto al del resultado fiscal. La FIBRA lo detalla en sus avisos de distribución y tu casa de bolsa lo refleja en tu constancia.

## FIBRA contra comprar un local

| | FIBRA | Local propio |
|---|---|---|
| Monto mínimo | El precio de un CBFI | Cientos de miles o millones |
| Diversificación | Muchos inmuebles | Uno |
| Liquidez | Diaria en bolsa | Meses para vender |
| Trabajo | Ninguno | Buscar inquilinos, mantenimiento, cobranza |
| Control | Ninguno | Total |
| Volatilidad visible | Alta (precio diario) | Baja (no hay precio diario, pero el valor sí cambia) |

Un punto interesante: un local propio también cambia de valor, pero como no ves su precio cada día, parece más estable. La volatilidad que ves en la bolsa es el precio de la liquidez.

## Cómo leer un reporte de una FIBRA

Las FIBRAs publican reportes trimestrales con indicadores propios del negocio inmobiliario: **tasa de ocupación** (qué porcentaje del área está rentada), **renta promedio por metro cuadrado**, **plazo promedio de los contratos**, concentración en los principales inquilinos, nivel de deuda sobre activos y el flujo disponible para distribución. Revisar cómo cambian estos indicadores de un trimestre a otro dice más que el rendimiento por distribución aislado.`,
  clave: "Una **FIBRA** es un fideicomiso que compra y renta inmuebles y emite **CBFI** que cotizan en bolsa. Debe distribuir al menos el **95 % de su resultado fiscal**. Ganas con **distribuciones** y cambios de **precio**. Riesgos: **tasas de interés**, ocupación, deuda, tipo de cambio, conflictos de interés y caídas de precio en bolsa.",
  mx: "Las FIBRAs son un vehículo mexicano creado en la Ley del ISR; la primera se colocó en la BMV en **2011**. Hoy hay FIBRAs industriales, comerciales, de oficinas, hoteleras y diversificadas en la **BMV** y **BIVA**. Sus avisos de distribución detallan cuánto es resultado fiscal y cuánto reembolso de capital. {{v:2026|bmv}}",
  ej: { p: "Fibra Naves Industriales (ficticia) cotiza a $28 y repartió $2.20 por CBFI en el último año. Diego compra 100 CBFI. Un año después recibió $2.10 por CBFI y el precio bajó a $26 porque subieron las tasas.",
    pasos: ["Inversión: 100 × 28 = $2,800.", "Rendimiento por distribución al comprar: 2.20 ÷ 28 ≈ 7.9 %.", "Distribuciones cobradas: 100 × 2.10 = $210.", "Cambio de precio: (26 − 28) × 100 = −$200.", "Resultado total: 210 − 200 = $10 → +0.36 % antes de comisiones e impuestos."],
    r: "Las distribuciones compensaron casi exactamente la caída de precio: el resultado fue prácticamente cero." },
  real: { t: "Fibra Uno se colocó en la Bolsa Mexicana de Valores en marzo de 2011 como la primera FIBRA del país. Desde entonces se han listado más de una decena de FIBRAs de distintos sectores en la BMV y BIVA.", f: "BMV, emisoras de FIBRAs; prospecto de colocación de Fibra Uno (2011)", u: "https://www.bmv.com.mx", v: "2025" },
  err: ["Creer que las distribuciones están garantizadas.", "Elegir la FIBRA con el rendimiento por distribución más alto sin investigar por qué.", "Pensar que una FIBRA no baja de precio porque «los inmuebles no se mueven».", "Ignorar la deuda y las comisiones del administrador."],
  act: { p: "Calcula el rendimiento por distribución de dos FIBRAs ficticias: A cuesta $20 y repartió $1.60; B cuesta $35 y repartió $1.75. ¿Cuál tiene mayor rendimiento y qué preguntas harías antes de decidir?", s: "A: 1.60 ÷ 20 = 8 %. B: 1.75 ÷ 35 = 5 %. A rinde más, pero hay que preguntar: ¿por qué es más barata? ¿cuál es su ocupación? ¿cuánta deuda tiene? ¿en qué sector está? ¿son sostenibles sus distribuciones? ¿cuánto es reembolso de capital?" },
  q: [
    ["¿Qué es una FIBRA?", ["Un bono del gobierno", "Un fideicomiso que compra y renta inmuebles y cotiza en bolsa", "Una Afore", "Un ETF de acciones"], 1, "Emite CBFI que se negocian en bolsa."],
    ["¿Qué porcentaje mínimo de su resultado fiscal debe distribuir una FIBRA?", ["50 %", "70 %", "95 %", "100 %"], 2, "Según la Ley del ISR (verifica las reglas vigentes)."],
    ["Cuando suben las tasas de interés, las FIBRAs suelen…", ["Subir de precio", "Bajar de precio", "No cambiar", "Desaparecer"], 1, "Sus distribuciones compiten con bonos que pagan más y su deuda se encarece."],
    ["Las distribuciones de una FIBRA están garantizadas.", ["Verdadero", "Falso"], 1, "Dependen de las rentas, la ocupación y la deuda."],
    ["¿Cuál es una ventaja de la FIBRA frente a comprar un local?", ["Control total", "Liquidez y diversificación con poco dinero", "No tiene volatilidad", "No paga impuestos"], 1, "Puedes vender en bolsa y tienes muchos inmuebles."]
  ],
  res: ["Las FIBRAs compran y rentan inmuebles y cotizan en bolsa.", "Deben distribuir al menos el 95 % de su resultado fiscal.", "Ganas con distribuciones y cambios de precio.", "Son sensibles a las tasas, a la ocupación y a la deuda.", "Dan acceso a bienes raíces con poco dinero y liquidez diaria."],
  g: ["fibra", "rendimiento-dividendo", "tasa-interes", "liquidez"], h: ["C6"] },

{ n: "3.7", t: "Derivados en una lección", min: 40,
  sit: "Un anuncio en redes promete: «Con opciones y futuros multiplica tu dinero por 10». Diego no sabe qué son los derivados, pero el anuncio le parece muy atractivo. ¿Qué son y por qué el curso insiste en que no son para principiantes?",
  obj: ["Explicar qué es un derivado, un futuro y una opción.", "Distinguir el uso de derivados para cobertura y para especulación.", "Explicar por qué el apalancamiento de los derivados puede producir pérdidas grandes."],
  exp: `## Un contrato que «deriva» de otro activo

Un **derivado** es un contrato cuyo valor depende del precio de otro activo, llamado **subyacente**: una acción, un índice, una divisa, una tasa de interés, el petróleo, el maíz. El derivado no es el activo: es un acuerdo sobre él. Los más comunes son los **futuros**, las **opciones** y los **swaps**.

## Futuros

Un **futuro** es un contrato para **comprar o vender** un activo en una **fecha futura** a un **precio fijado hoy**. Ambas partes están **obligadas** a cumplir.

Ejemplo clásico: un productor de maíz teme que el precio baje antes de la cosecha. Vende hoy un futuro de maíz a $5,000 la tonelada para dentro de seis meses. Si en seis meses el maíz vale $4,000, el productor igual vende a $5,000: se **protegió**. Si vale $6,000, igual vende a $5,000: se perdió la subida, pero tenía certeza.

Los futuros que se negocian en bolsa se **liquidan diariamente**: cada día se calcula cuánto gana o pierde cada parte y se ajustan sus cuentas. Para operar se deposita una **garantía** (margen) que es solo una fracción del valor del contrato. Ahí está el **apalancamiento**.

## Opciones

Una **opción** da el **derecho, pero no la obligación**, de comprar o vender un activo a un precio fijado (precio de ejercicio) hasta o en una fecha determinada. Por ese derecho se paga una **prima**.

- **Opción de compra (call)**: derecho a comprar. Gana valor si el subyacente sube por encima del precio de ejercicio.
- **Opción de venta (put)**: derecho a vender. Gana valor si el subyacente baja por debajo del precio de ejercicio. Funciona como un **seguro** contra caídas.

Quien **compra** una opción puede perder como máximo la prima. Quien **vende** (emite) una opción cobra la prima, pero puede tener pérdidas muy grandes, incluso **mayores que lo que tenía**, si el mercado se mueve en su contra.

## Swaps

Un **swap** es un intercambio de flujos: por ejemplo, una empresa que paga tasa variable puede intercambiarla por tasa fija con un banco. Los usan sobre todo empresas e instituciones.

## Cobertura contra especulación

Los derivados tienen dos usos muy distintos:

| Cobertura | Especulación |
|---|---|
| Reducir un riesgo que ya tienes | Tomar un riesgo nuevo para ganar |
| El productor que vende futuros de su cosecha | Quien compra futuros de maíz sin tener maíz, apostando a que suba |
| Una aerolínea que fija el precio de su combustible | Quien compra opciones para multiplicar una apuesta |
| Una empresa con deuda en dólares que fija el tipo de cambio | Quien vende opciones para cobrar primas, asumiendo riesgo ilimitado |

Para la economía, la cobertura es muy útil: permite a productores y empresas planear. La especulación también da liquidez a estos mercados, pero es donde los individuos suelen perder.

## El apalancamiento: la gran trampa

Con un futuro sobre un índice que vale $500,000, quizá solo tengas que depositar $50,000 de garantía. Si el índice sube 5 %, ganas $25,000: un **50 %** sobre tu garantía. Si baja 5 %, pierdes $25,000: **la mitad** de tu dinero. Si baja 10 %, pierdes **todo** tu depósito, y si baja más, **debes dinero**. Además, como las pérdidas se cobran diariamente, si tu garantía baja de cierto nivel te piden más dinero (*margin call*) o cierran tu posición.

Ese es el truco de los anuncios que prometen «multiplicar tu dinero por 10»: el apalancamiento multiplica las ganancias, sí, pero **también las pérdidas**, y las pérdidas suelen llegar primero.

## CFDs y plataformas no reguladas

En internet abundan plataformas que ofrecen **CFDs** (contratos por diferencia) sobre acciones, divisas o criptomonedas, con apalancamientos de 1:100 o más. Muchas no están autorizadas en México. Reguladores de varios países obligan a esas plataformas a publicar qué porcentaje de cuentas minoristas pierde dinero, y suele ser **la mayoría**. Si una plataforma te ofrece apalancamiento alto y no está autorizada por la CNBV, es una señal de alerta seria.

## Por qué no son para principiantes

1. Su valor depende de varias variables (precio, tiempo, volatilidad, tasas) y es difícil de estimar.
2. El apalancamiento puede hacerte perder más de lo que invertiste.
3. Las opciones pierden valor con el paso del tiempo aunque el precio no se mueva.
4. Requieren vigilancia constante.
5. Los costos y diferenciales pueden ser altos.

Esto no significa que sean «malos»: son herramientas profesionales. Un principiante primero debe dominar los conceptos de este curso, y aun después, usarlos solo con una razón clara (como cubrir un riesgo) y con dinero que puede perder.

## Un ejemplo de opción como seguro

Supón que tienes acciones que valen $100 cada una y compras una opción de venta con precio de ejercicio de $90 que cuesta $3. Si la acción cae a $60, puedes vender a $90: tu pérdida se limita a $10 más los $3 de la prima. Si la acción sube a $120, no usas la opción y solo pierdes los $3 que pagaste. Es exactamente como un seguro: pagas una prima por protegerte de un evento malo.`,
  clave: "Un **derivado** es un contrato cuyo valor depende de un **subyacente**. **Futuros**: obligación de comprar o vender a un precio fijado. **Opciones**: derecho (no obligación) a comprar (**call**) o vender (**put**), pagando una **prima**. Sirven para **cubrir** riesgos o para **especular**. Su **apalancamiento** multiplica ganancias y pérdidas: no son para principiantes.",
  mx: "En México, los futuros y opciones listados se negocian en **MexDer** (Mercado Mexicano de Derivados, parte del Grupo BMV), con una cámara de compensación que garantiza las operaciones. La CNBV regula a los participantes. Desconfía de plataformas que ofrecen CFDs con alto apalancamiento sin autorización en México. {{v:2026|cnbv}}",
  ej: { p: "Diego (en un ejemplo hipotético) deposita $20,000 de garantía para un futuro sobre un índice cuyo contrato vale $200,000 (apalancamiento 10×). Compara tres escenarios del índice en un mes: +4 %, −4 % y −12 %.",
    pasos: ["Índice +4 %: ganancia = 200,000 × 0.04 = $8,000 → +40 % sobre su garantía.", "Índice −4 %: pérdida = $8,000 → −40 % de su garantía.", "Índice −12 %: pérdida = 200,000 × 0.12 = $24,000 → pierde sus $20,000 y debe $4,000 más.", "En la práctica, antes de llegar ahí le habrían pedido más garantía o habrían cerrado su posición."],
    r: "Un movimiento de 12 % del índice borra toda la garantía y deja una deuda: el apalancamiento multiplica la pérdida." },
  real: { t: "La Autoridad Europea de Valores y Mercados (ESMA) obligó desde 2018 a los proveedores de CFDs a advertir a los clientes minoristas el porcentaje de cuentas que pierden dinero; las advertencias publicadas por los proveedores suelen indicar que la mayoría de las cuentas minoristas pierde.", f: "ESMA, medidas de intervención sobre CFDs (2018)", u: "https://www.esma.europa.eu", v: "2018" },
  err: ["Creer que el apalancamiento solo multiplica las ganancias.", "Vender opciones para «cobrar primas» sin entender el riesgo ilimitado.", "Operar derivados en plataformas no autorizadas en México.", "Pensar que comprar opciones es igual que comprar acciones."],
  act: { p: "Clasifica como cobertura o especulación: (a) una aerolínea fija hoy el precio de su combustible; (b) Diego compra opciones de compra de una acción porque cree que subirá; (c) una empresa con deuda en dólares fija el tipo de cambio; (d) alguien vende futuros del índice sin tener acciones.", s: "(a) cobertura; (b) especulación; (c) cobertura; (d) especulación." },
  q: [
    ["¿Qué es un derivado?", ["Una acción preferente", "Un contrato cuyo valor depende de otro activo", "Un bono del gobierno", "Un tipo de cuenta bancaria"], 1, "Su valor «deriva» del subyacente."],
    ["Una opción de venta (put) da…", ["La obligación de vender", "El derecho de vender a un precio fijado", "El derecho de comprar", "Dividendos"], 1, "Funciona como un seguro contra caídas."],
    ["¿Qué puede perder como máximo quien compra una opción?", ["Nada", "La prima pagada", "Todo su patrimonio", "El doble de la prima"], 1, "Su pérdida máxima es lo que pagó."],
    ["El apalancamiento solo multiplica las ganancias.", ["Verdadero", "Falso"], 1, "También multiplica las pérdidas."],
    ["Una aerolínea que fija hoy el precio de su combustible está…", ["Especulando", "Cubriéndose", "Evadiendo impuestos", "Comprando acciones"], 1, "Reduce un riesgo que ya tiene."]
  ],
  res: ["Un derivado es un contrato sobre otro activo.", "Futuros: obligación; opciones: derecho, por una prima.", "Sirven para cubrir riesgos o para especular.", "El apalancamiento multiplica ganancias y pérdidas, y puede hacerte deber dinero.", "En México se negocian en MexDer; desconfía de plataformas no autorizadas."],
  g: ["derivado", "futuro", "opcion", "apalancamiento", "contraparte"], h: [] },

{ n: "3.8", t: "Comparativo final de instrumentos", min: 40, e: true,
  sit: "Diego ya conoce acciones, bonos, CETES, fondos, ETFs, FIBRAs y derivados. Ahora quiere una sola tabla que le diga qué es cada uno, cuánto riesgo tiene, para qué plazo sirve y cuánto cuesta. ¿Cómo comparar todo?",
  obj: ["Comparar los instrumentos por riesgo, rendimiento esperado, liquidez, plazo y costo.", "Relacionar cada instrumento con un objetivo y un horizonte.", "Explicar por qué no existe un instrumento con alto rendimiento, bajo riesgo y alta liquidez a la vez."],
  exp: `## El triángulo imposible

Todo inversionista quisiera tres cosas a la vez: **alto rendimiento**, **bajo riesgo** y **alta liquidez** (poder retirar su dinero cuando quiera sin perder). En la práctica, **no se pueden tener las tres juntas**. Si un instrumento ofrece alto rendimiento, normalmente tiene más riesgo o menos liquidez. Si ofrece bajo riesgo y liquidez inmediata, su rendimiento es modesto. Cuando alguien ofrece las tres cosas juntas, lo más probable es que mienta.

## La gran tabla

Esta tabla es una guía general; cada producto concreto puede ser distinto, y los rendimientos históricos no garantizan los futuros.

| Instrumento | Qué es | Riesgo | Rendimiento esperado a largo plazo | Liquidez | Plazo sugerido | Costos típicos |
|---|---|---|---|---|---|---|
| Cuenta de ahorro o depósito | Dinero en el banco | Muy bajo (IPAB hasta un límite) | Bajo, a veces menor que la inflación | Inmediata | Días | Pocos |
| CETES cortos | Deuda del gobierno a días o meses | Bajo | Bajo a moderado, cercano a la tasa de Banxico | Alta | Días a 1 año | Pocos (Cetesdirecto) |
| Fondo de deuda de corto plazo | Cartera de deuda muy corta | Bajo | Bajo a moderado | Diaria | Meses | Comisión de administración |
| Bonos M y Udibonos | Deuda del gobierno a largo plazo | Medio (tasa e inflación) | Moderado | Alta (precio variable) | Varios años | Pocos a moderados |
| Deuda corporativa | Préstamo a empresas | Medio a alto (crédito) | Moderado a alto | Media | Varios años | Moderados |
| Acciones individuales | Parte de una empresa | Alto (puede ir a cero) | Alto, muy variable | Alta en emisoras líquidas | 5+ años | Comisión + IVA por operación |
| ETF de índice amplio | Canasta de muchas acciones | Alto (riesgo de mercado), menor que una acción sola | Alto, cercano al del mercado | Alta | 5+ años | Muy bajos + comisión de la casa de bolsa |
| Fondo de renta variable activo | Cartera elegida por un gestor | Alto | Depende del gestor; en promedio menor que el índice tras costos | Diaria a semanal | 5+ años | Moderados a altos |
| FIBRA | Inmuebles en renta | Medio a alto | Moderado a alto | Alta en las grandes | 5+ años | Comisión + IVA; comisiones internas |
| Derivados | Contratos sobre otro activo | Muy alto con apalancamiento | Variable; pueden ser pérdidas grandes | Variable | Días a meses | Variables |

## De la tabla al objetivo

La pregunta correcta no es «¿cuál es el mejor instrumento?», sino **«¿para qué es este dinero y cuándo lo voy a necesitar?»**:

- **Fondo de emergencia** (3 a 6 meses de gastos): liquidez inmediata y bajo riesgo → cuenta de ahorro, CETES cortos o fondo de deuda de corto plazo con liquidez diaria.
- **Meta en 1 a 3 años** (un enganche, un curso): bajo a medio riesgo → CETES de mayor plazo, Bondes, fondos de deuda.
- **Meta en 3 a 5 años**: mezcla de deuda y algo de renta variable, con cuidado.
- **Meta en más de 5 a 10 años** (retiro, independencia financiera): se puede asumir más riesgo → ETFs de índices amplios, fondos indexados, algo de FIBRAs y deuda de largo plazo para estabilizar.
- **Especulación** (si alguna vez): solo dinero que puedes perder por completo, y nunca con apalancamiento sin entenderlo.

## Riesgo no es lo mismo que volatilidad

Una inversión puede parecer estable y ser riesgosa: si tienes todo en una cuenta que rinde menos que la inflación, tu dinero pierde poder de compra año con año sin que lo notes. Y una inversión volátil (un ETF de acciones) puede ser razonable si tu horizonte es largo y no necesitas vender en una caída. El **riesgo real** depende del instrumento **y** de tu horizonte.

## El plan de Diego (ficticio)

Con lo aprendido en el Nivel 1, Diego decide:

1. Juntar primero un **fondo de emergencia** de 3 meses de gastos en CETES de 28 días y una cuenta con liquidez diaria.
2. Destinar parte de su ahorro mensual a su **Afore** como aportación voluntaria.
3. Cuando termine el Nivel 4, abrir una cuenta en una casa de bolsa autorizada para invertir poco a poco en **ETFs de índices amplios**.
4. No comprar derivados ni acciones individuales hasta entender bien el análisis de empresas.

Este plan es un ejemplo para un personaje ficticio, **no una recomendación**: cada persona debe ajustar su plan a su situación, y si es necesario, consultar a un asesor.

## Lo que sigue

En el Nivel 2 verás **cómo se compran y venden** estos instrumentos (órdenes, libro de órdenes), qué mueve sus precios y **cómo se calcula** lo que realmente ganas después de comisiones, impuestos e inflación.`,
  clave: "No existe un instrumento con **alto rendimiento, bajo riesgo y alta liquidez** a la vez. Elige según **para qué** es el dinero y **cuándo** lo necesitarás: emergencia → liquidez y bajo riesgo; corto plazo → deuda; largo plazo → acciones diversificadas (ETFs, fondos indexados) con algo de deuda. El riesgo real depende del instrumento **y** de tu horizonte.",
  mx: "Para el corto plazo, en México se usan mucho los **CETES** (también en **Cetesdirecto**) y los fondos de deuda; para el largo plazo, la **Afore**, los **ETFs** (locales y del **SIC**) y las **FIBRAs**. Verifica tasas, comisiones y condiciones de cada producto en las fuentes oficiales. {{v:2026|cetesdirecto}}",
  ej: { p: "Diego tiene $40,000: $15,000 son su fondo de emergencia, $10,000 los usará para un curso en 18 meses y $15,000 son para su retiro (más de 30 años). ¿Cómo podría ordenarlo según el plazo de cada objetivo? (ejemplo educativo, no recomendación)",
    pasos: ["Emergencia ($15,000): liquidez inmediata y bajo riesgo → CETES de 28 días y cuenta con liquidez diaria.", "Curso en 18 meses ($10,000): sin exponerlo a caídas fuertes → CETES de 364 días o un fondo de deuda de corto o mediano plazo.", "Retiro ($15,000): horizonte muy largo → ETFs de índices amplios y diversificados, o aportación voluntaria a la Afore.", "Revisar cada año y no mover el dinero de retiro por una caída temporal."],
    r: "Tres bolsillos con tres plazos y tres niveles de riesgo distintos, cada uno con el instrumento que corresponde a su horizonte." },
  real: { t: "Las estadísticas de largo plazo de Estados Unidos (por ejemplo, las recopiladas por el profesor Aswath Damodaran) muestran que, entre 1928 y años recientes, las acciones rindieron en promedio más que los bonos del Tesoro y que los instrumentos de muy corto plazo, pero con años de caídas fuertes que los otros instrumentos no tuvieron.", f: "Aswath Damodaran, NYU Stern, «Historical Returns on Stocks, Bonds and Bills»", u: "https://pages.stern.nyu.edu/~adamodar/", v: "2025" },
  err: ["Buscar «el mejor instrumento» sin pensar en el objetivo y el plazo.", "Poner el fondo de emergencia en acciones.", "Dejar el ahorro de retiro en una cuenta que rinde menos que la inflación por miedo a la volatilidad.", "Creer a quien ofrece alto rendimiento, bajo riesgo y liquidez inmediata al mismo tiempo."],
  act: { p: "Escribe tus propios tres «bolsillos» (emergencia, corto plazo, largo plazo) con un monto aproximado y el tipo de instrumento que, según el plazo, encajaría en cada uno.", s: "Respuesta personal. Comprueba que: (1) el fondo de emergencia tenga liquidez diaria y bajo riesgo; (2) el dinero de menos de 3 años no esté en acciones; (3) el de largo plazo esté diversificado y no dependa de una sola empresa." },
  q: [
    ["¿Cuál es el «triángulo imposible» de la inversión?", ["Alto rendimiento, bajo riesgo y alta liquidez a la vez", "Acciones, bonos y fondos", "CNBV, SAT y Banxico", "Comprar, vender y mantener"], 0, "No se pueden tener las tres juntas."],
    ["¿Qué instrumento encaja mejor con un fondo de emergencia?", ["Acciones individuales", "CETES cortos o fondo de deuda con liquidez diaria", "Futuros", "FIBRA hotelera"], 1, "Se necesita liquidez y bajo riesgo."],
    ["Para una meta a 25 años, un ETF de índice amplio puede ser razonable aunque sea volátil.", ["Verdadero", "Falso"], 0, "El horizonte largo permite tolerar la volatilidad, sin garantía."],
    ["¿Qué riesgo tiene tener todo en una cuenta que rinde menos que la inflación?", ["Ninguno", "Perder poder de compra", "Perderlo todo en un día", "Pagar más comisiones"], 1, "El riesgo de inflación es silencioso."],
    ["¿Qué pregunta debe guiar la elección de un instrumento?", ["¿Cuál rindió más el año pasado?", "¿Para qué es el dinero y cuándo lo necesitaré?", "¿Cuál recomienda un influencer?", "¿Cuál tiene el nombre más famoso?"], 1, "Objetivo y plazo primero."]
  ],
  res: ["No hay inversión con alto rendimiento, bajo riesgo y alta liquidez a la vez.", "Compara riesgo, rendimiento esperado, liquidez, plazo y costos.", "Elige según el objetivo y el horizonte del dinero.", "El riesgo real depende del instrumento y de tu plazo.", "Diego separa emergencia, corto plazo y largo plazo (ejemplo, no recomendación)."],
  g: ["riesgo", "liquidez", "horizonte", "fondo-emergencia", "etf", "cete", "fibra", "inflacion"], h: ["perfil"] }
], [
  ["¿Qué es un fondo de inversión?", ["Una cartera común de muchos inversionistas administrada por profesionales", "Un préstamo bancario", "Una acción", "Un seguro"], 0, "Reúne el dinero de muchos."],
  ["¿Cómo se calcula el precio del título de un fondo?", ["(Activos − pasivos) ÷ títulos", "Por subasta", "Lo fija la CNBV", "Precio de ayer más 1 %"], 0, "Se calcula diariamente."],
  ["¿Por qué dos series de un mismo fondo rinden distinto?", ["Invierten distinto", "Cobran comisiones distintas", "Una tiene garantía", "Por suerte"], 1, "La cartera es la misma."],
  ["¿Cómo se asigna la Siefore generacional?", ["Por salario", "Por año de nacimiento", "Por estado", "Por banco"], 1, "Según la fecha de nacimiento del trabajador."],
  ["¿Qué es un ETF?", ["Un fondo que cotiza en bolsa y suele replicar un índice", "Un bono del gobierno", "Una Afore", "Una opción"], 0, "Se compra como una acción."],
  ["¿Qué nombre se usa en México para los ETFs locales?", ["CETES", "TRACs", "FIBRAs", "CPO"], 1, "Títulos referenciados a acciones."],
  ["Los ETFs apalancados son adecuados para mantener muchos años.", ["Verdadero", "Falso"], 1, "Se rebalancean a diario y pierden en mercados volátiles."],
  ["Según la aritmética de Sharpe, después de costos el inversionista activo promedio…", ["Gana más que el pasivo", "Gana menos que el pasivo", "Gana igual", "Nunca pierde"], 1, "Porque tiene costos más altos."],
  ["¿Quién lanzó el primer fondo indexado para el público general (1976)?", ["John Bogle", "Warren Buffett", "Benjamin Graham", "Charles Dow"], 0, "Fundador de Vanguard."],
  ["¿Qué reportes comparan fondos activos con sus índices?", ["SPIVA", "SIPRES", "INPC", "SIC"], 0, "Los publica S&P Dow Jones Indices."],
  { t: "num", p: "Un fondo cobra 1.5 % anual de administración más IVA de 16 %. ¿Cuánto pagas en un año con $40,000 invertidos?", r: 696, u: "$", tol: 0.01, e: "40,000 × 0.015 = 600; con IVA: 600 × 1.16 = $696." },
  { t: "gen", g: "compuesto" },
  ["Si una cartera rinde 8 % y la comisión es 2 %, la comisión se lleva…", ["2 % de la ganancia", "25 % de la ganancia", "50 % de la ganancia", "Nada"], 1, "2 ÷ 8 = 25 %."],
  ["¿Qué porcentaje mínimo de su resultado fiscal debe distribuir una FIBRA?", ["50 %", "80 %", "95 %", "100 %"], 2, "Según la Ley del ISR."],
  ["Cuando suben las tasas, las FIBRAs suelen…", ["Subir", "Bajar", "No moverse", "Pagar más siempre"], 1, "Compiten con bonos que pagan más y su deuda se encarece."],
  { t: "gen", g: "dividendo" },
  ["¿Qué da una opción de compra (call)?", ["La obligación de comprar", "El derecho de comprar a un precio fijado", "El derecho de vender", "Un dividendo"], 1, "No es obligación."],
  ["Un productor que vende futuros de su cosecha está…", ["Especulando", "Cubriéndose", "Evadiendo impuestos", "Diversificando en acciones"], 1, "Reduce un riesgo que ya tiene."],
  ["Con apalancamiento puedes perder más de lo que depositaste.", ["Verdadero", "Falso"], 0, "En futuros o CFDs, las pérdidas pueden superar la garantía."],
  ["¿Dónde se negocian los futuros y opciones listados en México?", ["MexDer", "SIC", "Cetesdirecto", "SIPRES"], 0, "Mercado Mexicano de Derivados."],
  ["¿Qué instrumento encaja mejor con dinero que necesitarás en 3 meses?", ["ETF de acciones", "CETES cortos o fondo de deuda de liquidez diaria", "Opciones", "FIBRA"], 1, "Bajo riesgo y liquidez."],
  ["No existe un instrumento con alto rendimiento, bajo riesgo y liquidez inmediata al mismo tiempo.", ["Verdadero", "Falso"], 0, "Es el «triángulo imposible»."]
]);
