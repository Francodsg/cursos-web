// M6. Cómo se gana y cómo se pierde dinero
registrarModulo("M6", [
{ n: "6.1", t: "Plusvalía y minusvalía", min: 35, e: true,
  sit: "Diego compró 50 acciones a $42 y hoy valen $47. Su app dice «Ganancia: +$250». Feliz, se lo cuenta a su hermana, que le pregunta: «¿Y ya tienes esos $250 en tu cuenta?». Diego no sabe qué responder.",
  obj: ["Distinguir plusvalía y minusvalía, y ganancia realizada y no realizada.", "Calcular la ganancia o pérdida de una inversión, incluido el costo promedio.", "Explicar por qué una pérdida no realizada no desaparece solo por no vender."],
  exp: `## Plusvalía y minusvalía

Cuando el precio de un activo sube por encima de lo que pagaste, tienes una **plusvalía** (o ganancia de capital). Cuando baja por debajo, tienes una **minusvalía** (o pérdida de capital).

- Plusvalía de Diego: (47 − 42) × 50 = **$250**.
- Si la acción bajara a $38: (38 − 42) × 50 = **−$200** de minusvalía.

## Realizada y no realizada

La pregunta de la hermana de Diego es muy buena. Mientras Diego **no venda**, su ganancia es **no realizada** (también llamada «en papel» o «latente»): existe en la valuación de su cuenta, pero puede cambiar mañana si el precio cambia. Cuando **vende**, la ganancia se vuelve **realizada**: ya es dinero en su cuenta (después de la liquidación), y en ese momento se calcula el impuesto correspondiente.

| | No realizada | Realizada |
|---|---|---|
| ¿Ya vendiste? | No | Sí |
| ¿Puede cambiar? | Sí, con el precio | No |
| ¿Paga impuesto? | En general no | Sí, según las reglas fiscales |
| ¿Está en efectivo? | No | Sí (tras la liquidación) |

## Las pérdidas no realizadas también son reales

Muchos inversionistas se consuelan con la frase «no pierdes hasta que vendes». Es una media verdad peligrosa:

- Es cierto que, si no vendes, el precio **puede recuperarse**.
- Pero también es cierto que tu patrimonio **hoy vale menos**, y que el precio **puede no recuperarse nunca** (si la empresa quiebra o su negocio se deteriora).
- Y aferrarte a una acción solo para «no realizar la pérdida» es un sesgo conocido (el efecto disposición, lección 14.3) que lleva a decisiones malas: vender rápido lo que gana y quedarse demasiado con lo que pierde.

La pregunta correcta no es «¿cuánto pagué?», sino **«si hoy no tuviera esta acción, ¿la compraría a este precio?»**.

## El costo de adquisición y el costo promedio

Para calcular la ganancia hay que conocer bien el **costo**:

- Incluye el **precio** pagado y, en general, las **comisiones e IVA** de la compra (que aumentan tu costo).
- Al vender, las comisiones de venta **reducen** lo que recibes.

Si compras la misma acción varias veces a distintos precios, tu costo es un **costo promedio ponderado**:

costo promedio = suma de lo que pagaste (con comisiones) ÷ número total de acciones

Ejemplo: Diego compra 50 acciones a $42 ($2,100) y luego 30 a $45 ($1,350). Ignorando comisiones, su costo promedio es (2,100 + 1,350) ÷ 80 = **$43.125**. Si las vende todas a $47, su ganancia es (47 − 43.125) × 80 = **$310**.

En México, para efectos fiscales, el costo de las acciones se actualiza por inflación y se calcula con reglas específicas, y tu casa de bolsa lo reporta en tu constancia anual (lección 6.6).

## Ganancia en pesos y en porcentaje

La ganancia en pesos dice **cuánto** ganaste; la ganancia en porcentaje dice **qué tan bien** le fue a tu dinero:

ganancia % = (valor final − costo) ÷ costo × 100

Ganar $250 sobre $2,100 (11.9 %) no es lo mismo que ganar $250 sobre $50,000 (0.5 %). Para comparar inversiones distintas, usa porcentajes, y si los plazos son distintos, porcentajes anualizados (lección 6.3).

## Pérdidas que requieren más ganancias

Recuerda la lección 1.8: perder 50 % exige ganar 100 % para recuperarte. Por eso, más que buscar la plusvalía máxima, conviene **evitar minusvalías grandes y permanentes**: con diversificación, sin apalancamiento y sin pagar precios absurdos.

## Lo que Diego debería responder

«No, hermana: tengo $250 de ganancia **no realizada**. Si vendo, se convierte en realizada, pero tendría que pagar comisión de venta e impuestos. Si no vendo, el precio puede seguir subiendo o bajar». Y, más importante, la decisión de vender o no debería depender de su plan y de lo que vale la empresa, no de si está «en ganancia» o «en pérdida».`,
  clave: "**Plusvalía**: el precio subió sobre tu costo; **minusvalía**: bajó. Es **no realizada** mientras no vendas (puede cambiar) y **realizada** cuando vendes (se vuelve efectivo y genera impuesto). El **costo promedio** = lo pagado (con comisiones) ÷ acciones. Una pérdida no realizada también reduce tu patrimonio hoy.",
  mx: "Tu casa de bolsa calcula el **costo fiscal** de tus acciones (actualizado por inflación según las reglas) y la **ganancia o pérdida realizada** de cada venta, y te lo reporta en tu **constancia anual**. Revísala al preparar tu declaración. {{v:2026|sat}}",
  ej: { p: "Diego compra 40 acciones a $25 (comisión con IVA $12), luego 60 a $20 (comisión $12). Después vende las 100 a $24 (comisión $14).",
    pasos: ["Costo total: 40 × 25 + 12 + 60 × 20 + 12 = 1,000 + 12 + 1,200 + 12 = $2,224.", "Costo promedio: 2,224 ÷ 100 = $22.24.", "Lo que recibe al vender: 100 × 24 − 14 = $2,386.", "Ganancia realizada: 2,386 − 2,224 = $162 → 162 ÷ 2,224 ≈ 7.3 %."],
    r: "Ganancia realizada de $162 (7.3 %) antes de impuestos, gracias a que compró más barato en la segunda compra." },
  real: { t: "Las autoridades fiscales y las casas de bolsa distinguen entre ganancias realizadas (al enajenar los valores) y no realizadas. En México, el ISR sobre acciones se calcula sobre la ganancia obtenida al vender, con el costo actualizado por inflación, y el intermediario la informa en la constancia anual.", f: "SAT, información sobre enajenación de acciones en bolsa", u: "https://www.sat.gob.mx", v: "2026" },
  err: ["Creer que una pérdida no realizada no importa porque «no has vendido».", "Olvidar incluir las comisiones en el costo.", "Decidir vender o mantener según tu precio de compra en lugar del valor actual de la empresa.", "Comparar ganancias en pesos de inversiones de tamaños distintos."],
  act: { p: "Tienes 100 acciones compradas a $30 y 50 compradas a $36. Hoy valen $33. ¿Cuál es tu costo promedio? ¿Tienes plusvalía o minusvalía total y de cuánto? (Ignora comisiones.)", s: "Costo promedio: (3,000 + 1,800) ÷ 150 = $32. Valor actual: 150 × 33 = $4,950. Plusvalía no realizada: 4,950 − 4,800 = $150 (+3.1 %), aunque la segunda compra individualmente esté en pérdida." },
  q: [
    ["Una ganancia no realizada es…", ["Dinero ya en tu cuenta", "Una ganancia que existe en la valuación pero aún no vendes", "Un impuesto", "Un dividendo"], 1, "Puede cambiar con el precio."],
    ["¿Cuándo se realiza una ganancia?", ["Cuando el precio sube", "Cuando vendes", "Cuando pagas comisión", "Al final del año"], 1, "Al vender se vuelve efectivo."],
    ["Las comisiones de compra aumentan tu costo.", ["Verdadero", "Falso"], 0, "Forman parte de lo que pagaste."],
    { t: "num", p: "Compraste 20 acciones a $50 y 30 a $40. ¿Cuál es tu costo promedio (sin comisiones)?", r: 44, u: "$", tol: 0.001, e: "(1,000 + 1,200) ÷ 50 = $44." },
    ["¿Qué pregunta conviene hacerte antes de vender o mantener?", ["¿A cuánto compré?", "Si hoy no la tuviera, ¿la compraría a este precio?", "¿Qué dicen en redes?", "¿Cuánto ganó mi amigo?"], 1, "El precio de compra no cambia el valor de la empresa."]
  ],
  res: ["Plusvalía: el precio subió; minusvalía: bajó.", "No realizada hasta vender; realizada al vender.", "El costo incluye comisiones; con varias compras se usa el costo promedio.", "Las pérdidas no realizadas también reducen tu patrimonio.", "Decide según el valor actual, no según tu precio de compra."],
  g: ["plusvalia", "minusvalia", "ganancia-capital", "costo-promedio", "efecto-disposicion"], h: ["C1"] },

{ n: "6.2", t: "Dividendos", min: 40, e: true,
  sit: "Diego recibe un aviso: «Aguas Purificadas Manantial pagará un dividendo de $1.30 por acción. Fecha ex-dividendo: 15 de mayo». Piensa: «Compro el 14, cobro el dividendo y vendo el 15». ¿Es una ganancia fácil?",
  obj: ["Explicar qué es un dividendo y las fechas de decreto, ex-dividendo, registro y pago.", "Calcular el rendimiento por dividendo y la tasa de reparto.", "Explicar por qué comprar justo antes del dividendo no genera una ganancia automática."],
  exp: `## Qué es un dividendo

Un **dividendo** es una parte de las **utilidades** que la empresa reparte a sus accionistas. Lo decide la **asamblea de accionistas**, a propuesta del consejo, y puede pagarse:

- **En efectivo**: lo más común. Te depositan una cantidad por cada acción.
- **En acciones**: te entregan acciones adicionales (lección 2.5).
- **En una o varias exhibiciones**: por ejemplo, un dividendo anual pagado en cuatro partes trimestrales.

No todas las empresas pagan dividendos. Las empresas maduras con flujos estables suelen hacerlo; las que crecen rápido suelen reinvertir sus utilidades. Que una empresa no pague dividendos no es malo en sí: puede estar usando ese dinero para crecer.

## Las fechas importantes

| Fecha | Qué pasa |
|---|---|
| **Decreto** | La asamblea aprueba el dividendo y su monto. |
| **Ex-dividendo** | Desde este día, quien compra la acción **ya no** recibe ese dividendo. |
| **Registro** | Día en que se revisa quién es accionista con derecho a cobrar. |
| **Pago** | Día en que se deposita el dinero. |

Con liquidación **T+1**, la fecha ex-dividendo suele coincidir con la de registro (o estar a un día hábil). Para cobrar, debes haber **comprado antes** de la fecha ex-dividendo. Las fechas exactas las publica la emisora en la BMV o BIVA.

## ¿Por qué no es dinero gratis?

El día ex-dividendo, el precio de la acción suele **bajar aproximadamente en el monto del dividendo**. Tiene sentido: la empresa le paga ese dinero a los accionistas, así que vale un poco menos. Si Aguas Manantial cierra en $75.00 antes de la fecha ex-dividendo, el día ex-dividendo podría abrir alrededor de $73.70 ($75 − $1.30), más o menos lo que se mueva el mercado ese día.

Así que el plan de Diego de comprar el 14 y vender el 15:

- Compra a $75.00.
- Cobra $1.30 de dividendo (menos impuestos).
- Vende a unos $73.70.
- Resultado: casi cero… **menos** las comisiones de compra y venta, el diferencial y el impuesto sobre el dividendo. Termina perdiendo.

Los dividendos son una forma de recibir parte del valor de la empresa en efectivo, no una ganancia adicional que aparece de la nada.

## El rendimiento por dividendo

rendimiento por dividendo = dividendos anuales por acción ÷ precio de la acción

Con un dividendo anual de $2.60 y un precio de $75: 2.60 ÷ 75 ≈ **3.5 %**. Puedes calcularlo con la calculadora **C6**.

Cuidado con los rendimientos muy altos: si una acción tiene un rendimiento por dividendo de 12 % cuando sus pares tienen 4 %, muchas veces es porque **su precio cayó** y el mercado espera que el dividendo se **recorte**. A eso se le llama a veces «trampa del dividendo».

## La tasa de reparto

tasa de reparto (*payout*) = dividendos ÷ utilidad neta

Si una empresa gana $10 por acción y paga $4, reparte el 40 % de sus utilidades. Una tasa de reparto muy alta (cerca o por encima de 100 %) puede no ser sostenible: la empresa estaría pagando más de lo que gana, quizá con deuda.

## Dividendos y rendimiento total

Los dividendos son parte del **rendimiento total** de una acción (lección 6.3). A lo largo de décadas, reinvertir los dividendos ha explicado una parte importante del rendimiento de los índices de acciones. Por eso, al comparar inversiones, conviene usar índices y cálculos de **rendimiento total**.

## Dividendos, recompras y reinversión

La empresa tiene varias opciones para usar sus utilidades: reinvertir en el negocio, pagar deuda, pagar dividendos o recomprar acciones. Ninguna es mejor siempre: depende de las oportunidades que tenga. Una empresa con proyectos muy rentables hace bien en reinvertir; una sin buenas oportunidades hace bien en devolver el dinero a sus accionistas.

## Impuestos

En México, los dividendos que pagan las empresas a personas físicas tienen una **retención adicional de ISR** (de 10 % sobre dividendos de utilidades generadas a partir de 2014, según la regla vigente), y además deben considerarse en la declaración anual. Lo verás en la lección 6.7. {{v:2026|sat}}`,
  clave: "Un **dividendo** es el reparto de utilidades que decreta la **asamblea**. Para cobrarlo debes comprar **antes de la fecha ex-dividendo**; ese día el precio suele bajar más o menos el monto del dividendo, así que **no es dinero gratis**. Rendimiento por dividendo = dividendo anual ÷ precio; tasa de reparto = dividendos ÷ utilidad.",
  mx: "Las emisoras publican los **avisos de derechos** (decreto, fechas y monto del dividendo) en la **BMV** y **BIVA**. Los dividendos a personas físicas tienen una retención adicional de ISR según la regla vigente y la empresa o tu intermediario te dan la constancia. {{v:2026|sat}}",
  ej: { p: "Diego tiene 120 acciones de Tortas del Bajío (ficticia) a $42. La empresa gana $3.00 por acción y paga $1.20 anual en cuatro pagos trimestrales.",
    pasos: ["Rendimiento por dividendo: 1.20 ÷ 42 ≈ 2.86 %.", "Tasa de reparto: 1.20 ÷ 3.00 = 40 %.", "Cobro anual bruto: 120 × 1.20 = $144 (cuatro pagos de $36).", "Con la retención adicional de 10 % del ejemplo: 144 × 0.90 = $129.60 netos (sin contar otros efectos de la declaración anual)."],
    r: "Rendimiento de 2.86 %, reparte 40 % de sus utilidades y Diego cobra unos $144 brutos al año." },
  real: { t: "Según datos históricos del S&P 500 recopilados por S&P Dow Jones Indices y por académicos como Robert Shiller, los dividendos reinvertidos han representado una parte importante del rendimiento total del índice a largo plazo.", f: "S&P Dow Jones Indices; datos de Robert Shiller (Yale)", u: "http://www.econ.yale.edu/~shiller/data.htm", v: "2025" },
  err: ["Comprar justo antes de la fecha ex-dividendo creyendo que es ganancia gratis.", "Elegir acciones solo por el rendimiento por dividendo más alto.", "Ignorar la tasa de reparto y la sostenibilidad del dividendo.", "Olvidar los impuestos sobre los dividendos."],
  act: { p: "Con la calculadora C6, compara: Empresa A ($60, paga $1.80), Empresa B ($30, paga $3.60). ¿Cuál tiene mayor rendimiento por dividendo? ¿Qué preguntarías antes de concluir que B es mejor?", s: "A: 3 %. B: 12 %. Preguntas: ¿por qué B tiene un rendimiento tan alto?, ¿cayó su precio?, ¿cuál es su tasa de reparto?, ¿gana lo suficiente para mantener el dividendo?, ¿cuánta deuda tiene?" },
  q: [
    ["¿Quién decide pagar un dividendo?", ["La CNBV", "La asamblea de accionistas", "Cada accionista", "La bolsa"], 1, "A propuesta del consejo."],
    ["Para cobrar un dividendo debes comprar…", ["El día de pago", "Antes de la fecha ex-dividendo", "Después del decreto y antes del pago, siempre", "Cualquier día"], 1, "Desde la fecha ex-dividendo ya no tienes derecho."],
    ["¿Qué suele pasar con el precio el día ex-dividendo?", ["Sube por el dividendo", "Baja aproximadamente en el monto del dividendo", "No cambia", "Se suspende"], 1, "La empresa entrega ese valor a los accionistas."],
    ["Un rendimiento por dividendo muy alto siempre es una buena señal.", ["Verdadero", "Falso"], 1, "Puede indicar que se espera un recorte."],
    { t: "gen", g: "dividendo" }
  ],
  res: ["El dividendo es un reparto de utilidades decretado por la asamblea.", "Hay que comprar antes de la fecha ex-dividendo para cobrarlo.", "El precio baja más o menos el dividendo: no es dinero gratis.", "Rendimiento por dividendo y tasa de reparto ayudan a evaluar su sostenibilidad.", "Los dividendos pagan impuestos y forman parte del rendimiento total."],
  g: ["dividendo", "ex-dividendo", "rendimiento-dividendo", "asamblea", "rendimiento-total"], h: ["C6"] },

{ n: "6.3", t: "Rendimiento total y anualizado", min: 45, e: true,
  sit: "Diego compara dos inversiones: un amigo ganó 30 % en 4 años con acciones; su prima ganó 20 % en 2 años con un fondo. «Mi amigo ganó más», dice Diego. ¿Seguro?",
  obj: ["Calcular el rendimiento total de una inversión incluyendo dividendos.", "Convertir un rendimiento total en rendimiento anualizado compuesto.", "Comparar inversiones de distinto plazo de forma correcta."],
  exp: `## Rendimiento total

El **rendimiento total** suma todo lo que ganaste: el cambio de precio **más** los dividendos o intereses cobrados:

rendimiento total = (valor final + dividendos cobrados − valor inicial) ÷ valor inicial

Ejemplo: Diego invierte $10,000; tres años después su inversión vale $12,800 y cobró $600 de dividendos. Rendimiento total = (12,800 + 600 − 10,000) ÷ 10,000 = **34 %**.

Si los dividendos se reinvirtieron, ya están incluidos en el valor final; no hay que sumarlos dos veces.

## El problema de comparar plazos distintos

Un 30 % en 4 años no es comparable con un 20 % en 2 años. Necesitamos expresar ambos **por año**. La tentación es dividir: 30 ÷ 4 = 7.5 % y 20 ÷ 2 = 10 %. Pero dividir ignora el **efecto compuesto**: las ganancias de cada año también generan ganancias.

## Rendimiento anualizado (compuesto)

El **rendimiento anualizado** es la tasa constante que, aplicada cada año y componiéndose, produce el mismo resultado total:

rendimiento anualizado = (1 + rendimiento total)^(1 ÷ años) − 1

- Amigo: (1.30)^(1/4) − 1 = 1.0678 − 1 ≈ **6.78 % anual**.
- Prima: (1.20)^(1/2) − 1 = 1.0954 − 1 ≈ **9.54 % anual**.

La prima de Diego obtuvo un mejor rendimiento por año, aunque su rendimiento total fue menor. (En la calculadora **C1** puedes hacer este cálculo.)

## Comprobación

Si el rendimiento anual del amigo fue 6.78 %, en 4 años: 1.0678⁴ ≈ 1.30 → 30 %. ✔

## Promedio aritmético contra promedio compuesto

Este punto confunde a mucha gente. Si una inversión gana **+50 %** un año y pierde **−50 %** el siguiente:

- Promedio aritmético: (50 − 50) ÷ 2 = 0 %. Parece que no ganó ni perdió.
- Realidad: $100 → $150 → $75. ¡Perdió 25 %!
- Rendimiento anualizado compuesto: (0.75)^(1/2) − 1 ≈ **−13.4 % anual**.

El rendimiento compuesto es el que refleja lo que realmente le pasó a tu dinero. Por eso los fondos serios reportan rendimientos **anualizados** (compuestos). Cuando veas un «rendimiento promedio» en publicidad, pregunta cuál de los dos es. La diferencia entre ambos crece con la volatilidad: a más sube y baja, más castiga el compuesto.

## Rendimientos de menos de un año

Para periodos menores a un año hay dos formas de expresarlo:

- **Efectivo del periodo**: ganaste 2 % en 3 meses.
- **Anualizado**: equivale a (1.02)^(12/3) − 1 ≈ 8.24 % anual compuesto, o 2 % × 4 = 8 % anual simple.

Los CETES suelen expresar su tasa como **anual simple** (por eso el precio se calcula con tasa × días ÷ 360). Cuidado al anualizar rendimientos de periodos muy cortos: un 5 % en una semana anualizado da una cifra enorme que no tiene sentido como expectativa.

## Rendimiento ponderado por tiempo y por dinero

Si haces aportaciones y retiros, hay dos maneras de medir tu rendimiento:

- **Ponderado por tiempo**: mide cómo le fue a la inversión, sin importar cuándo pusiste o sacaste dinero. Es el que reportan los fondos.
- **Ponderado por dinero** (o tasa interna de retorno): mide cómo le fue **a ti**, considerando cuándo aportaste. Si aportaste mucho justo antes de una caída, tu rendimiento personal será peor que el del fondo.

Varios estudios han encontrado que, en promedio, los inversionistas obtienen menos que los fondos en los que invierten, porque tienden a entrar después de subidas y salir después de caídas.

## Antes de comparar inversiones

1. Usa el **rendimiento total** (con dividendos o intereses).
2. **Anualízalo** con la fórmula compuesta.
3. Usa **el mismo periodo** para todas.
4. Resta **comisiones e impuestos**.
5. Considera la **inflación** (lección 6.8) y el **riesgo** que tomaste para lograrlo.`,
  clave: "**Rendimiento total** = (valor final + dividendos − inicial) ÷ inicial. **Rendimiento anualizado** = (1 + total)^(1/años) − 1: permite comparar plazos distintos. El promedio aritmético engaña: +50 % y −50 % es una **pérdida** de 25 %. Compara siempre en el mismo periodo, con costos e inflación.",
  mx: "Los fondos de inversión en México publican sus rendimientos por serie en distintos plazos, normalmente **anualizados** y **después de comisiones**. La **CONSAR** publica el rendimiento neto de las Afores. Compara siempre plazos iguales y verifica cómo se calcula cada cifra. {{v:2026|consar}}",
  ej: { p: "Inversión A: $20,000 se vuelven $26,000 en 3 años, sin dividendos. Inversión B: $20,000 se vuelven $24,000 en 2 años y cobró $600 de dividendos que no reinvirtió.",
    pasos: ["A: total = 26,000 ÷ 20,000 − 1 = 30 %; anual = 1.30^(1/3) − 1 ≈ 9.14 %.", "B: total = (24,000 + 600) ÷ 20,000 − 1 = 23 %; anual = 1.23^(1/2) − 1 ≈ 10.91 %.", "A tiene mayor rendimiento total; B, mayor rendimiento anual.", "Antes de decidir: ¿qué riesgo tuvo cada una?, ¿comisiones e impuestos?"],
    r: "A ≈ 9.1 % anual; B ≈ 10.9 % anual: B rindió mejor por año." },
  real: { t: "La firma Morningstar publica cada año el estudio «Mind the Gap», que compara el rendimiento de los fondos con el rendimiento que realmente obtienen sus inversionistas; en promedio, los inversionistas obtienen menos que sus fondos por el momento en que entran y salen.", f: "Morningstar, «Mind the Gap»", u: "https://www.morningstar.com", v: "2025" },
  err: ["Comparar rendimientos totales de plazos distintos.", "Dividir el rendimiento total entre los años en lugar de usar la fórmula compuesta.", "Usar el promedio aritmético de rendimientos volátiles.", "Olvidar los dividendos o, al revés, contarlos dos veces."],
  act: { p: "Con la calculadora C1: invertiste $15,000, hoy tienes $21,000 y cobraste $900 de dividendos en 5 años. ¿Cuál es tu rendimiento total y anualizado?", s: "Total: (21,000 + 900) ÷ 15,000 − 1 = 46 %. Anualizado: 1.46^(1/5) − 1 ≈ 7.85 % anual." },
  q: [
    ["¿Qué incluye el rendimiento total?", ["Solo el cambio de precio", "El cambio de precio más dividendos o intereses", "Solo los dividendos", "Las comisiones"], 1, "Todo lo que ganaste."],
    ["¿Cómo se anualiza un rendimiento total de varios años?", ["Dividiendo entre los años", "(1 + total)^(1/años) − 1", "Multiplicando por los años", "Restando la inflación"], 1, "Fórmula compuesta."],
    ["Una inversión gana 50 % y luego pierde 50 %. ¿Cuál es el resultado?", ["0 %", "−25 %", "+25 %", "−50 %"], 1, "100 → 150 → 75."],
    ["El rendimiento ponderado por dinero mide cómo le fue a ti, considerando cuándo aportaste.", ["Verdadero", "Falso"], 0, "A diferencia del ponderado por tiempo."],
    { t: "gen", g: "rendimiento" }
  ],
  res: ["El rendimiento total incluye precio y dividendos o intereses.", "Anualiza con (1 + total)^(1/años) − 1.", "El promedio aritmético exagera en inversiones volátiles.", "Compara en el mismo periodo, después de costos e impuestos.", "Tu rendimiento personal depende de cuándo aportas y retiras."],
  g: ["rendimiento-total", "rendimiento-anualizado", "rendimiento", "interes-compuesto"], h: ["C1"] },

{ n: "6.4", t: "Interés compuesto y reinversión", min: 40, e: true,
  sit: "Diego tiene 24 años. Su compañero de trabajo, de 34, le dice que «da igual empezar ahora o en diez años, lo importante es cuánto metes». Diego sospecha que no es así. ¿Qué tanto importa el tiempo?",
  obj: ["Explicar el interés compuesto y su diferencia con el interés simple.", "Calcular el crecimiento de una inversión con y sin aportaciones.", "Usar la regla del 72 para estimar el tiempo de duplicación."],
  exp: `## Interés simple contra compuesto

- **Interés simple**: ganas intereses solo sobre el monto original. $10,000 al 8 % simple dan $800 cada año; en 10 años, $8,000 de intereses.
- **Interés compuesto**: los intereses se **reinvierten** y generan sus propios intereses. $10,000 al 8 % compuesto anual se vuelven $10,800 el primer año, $11,664 el segundo (8 % de $10,800), y así sucesivamente. En 10 años: 10,000 × 1.08¹⁰ ≈ **$21,589**, es decir, $11,589 de intereses.

La fórmula general es:

valor final = valor inicial × (1 + tasa)^años

En inversiones como acciones, el «interés» no es fijo: es el rendimiento variable que se acumula cuando **no retiras** las ganancias y **reinviertes** los dividendos. El principio es el mismo, aunque el camino tenga altibajos.

## El tiempo es el ingrediente principal

Mira cómo crecen $10,000 a un rendimiento supuesto de 8 % anual compuesto:

| Años | Valor |
|---|---|
| 10 | ≈ $21,589 |
| 20 | ≈ $46,610 |
| 30 | ≈ $100,627 |
| 40 | ≈ $217,245 |

Los primeros 10 años suman unos $11,600; los últimos 10 años (del 30 al 40) suman más de **$116,000**. El crecimiento se acelera porque cada vez hay más «interés sobre interés».

## Diego contra su compañero

Supón (con un rendimiento supuesto de 8 % anual y aportaciones mensuales):

- **Diego** aporta $1,000 al mes desde los 24 hasta los 34 años (10 años) y **deja de aportar**, pero no retira nada hasta los 64.
- **Su compañero** empieza a los 34 y aporta $1,000 al mes **durante 30 años**, hasta los 64.

| | Aportó en total | Valor aproximado a los 64 |
|---|---|---|
| Diego | $120,000 | ≈ $1.9 millones |
| Compañero | $360,000 | ≈ $1.5 millones |

Diego aportó **una tercera parte** y terminó con **más**, solo por empezar diez años antes. (Puedes comprobar ambos cálculos con la calculadora **C2**: Diego, 10 años con aportaciones y luego 30 años más sin aportar.) Estas cifras dependen por completo de la tasa supuesta: con rendimientos menores, las cantidades son menores, pero la ventaja de empezar temprano sigue ahí.

## La regla del 72

Un atajo para estimar cuánto tarda en **duplicarse** una inversión:

años para duplicar ≈ 72 ÷ tasa anual (en %)

- Al 6 %: 72 ÷ 6 = 12 años.
- Al 8 %: 72 ÷ 8 = 9 años.
- Al 12 %: 72 ÷ 12 = 6 años.

Funciona bastante bien para tasas entre 4 % y 15 %. También sirve al revés: con una inflación de 6 %, el poder de compra de tu dinero se reduce a la mitad en unos 12 años.

## El compuesto también trabaja en tu contra

El mismo efecto se aplica a:

- **Comisiones**: un 2 % anual compuesto durante 30 años se come una gran parte de tu patrimonio (lección 3.5).
- **Deudas**: una tarjeta de crédito con interés alto crece de forma compuesta contra ti.
- **Inflación**: reduce el poder de compra de forma compuesta.
- **Pérdidas grandes**: interrumpen el compuesto; recuperar un −50 % exige un +100 %.

## Reinvertir los dividendos

Si cobras dividendos y los gastas, tu inversión crece solo por el precio. Si los **reinviertes**, compras más acciones, que a su vez pagan más dividendos. Esa es la razón por la que los índices de rendimiento total crecen mucho más que los de precio a lo largo de décadas.

## Lo que no hace el compuesto

- **No garantiza** un rendimiento fijo en inversiones con riesgo: las tablas usan tasas supuestas.
- **No funciona** si retiras las ganancias o vendes en pánico y te quedas fuera.
- **No protege** contra pérdidas permanentes (una empresa que quiebra).

Albert Einstein no dijo, hasta donde se sabe, que el interés compuesto es «la fuerza más poderosa del universo»: es una frase que se le atribuye sin pruebas. Pero el principio es real y es una de las ideas más importantes de este curso: **tiempo + reinversión + costos bajos**.`,
  clave: "El **interés compuesto** reinvierte las ganancias para que generen más ganancias: valor final = inicial × (1 + tasa)^años. El **tiempo** es su ingrediente más poderoso: empezar antes puede importar más que aportar más. **Regla del 72**: años para duplicar ≈ 72 ÷ tasa. El compuesto también actúa contra ti en comisiones, deudas e inflación.",
  mx: "Puedes aprovechar el compuesto en México con la **reinversión automática de CETES** en Cetesdirecto, con **aportaciones voluntarias** a tu Afore o con ETFs y fondos que reinvierten dividendos. Las tasas usadas en los ejemplos son supuestos; verifica las tasas reales vigentes. {{v:2026|cetesdirecto}}",
  ej: { p: "Diego invierte $5,000 hoy y $500 al mes durante 25 años con un rendimiento supuesto de 7 % anual (capitalización mensual).",
    pasos: ["Aportaciones: 5,000 + 500 × 300 = $155,000.", "Con la calculadora C2 (7 %, 25 años): valor final ≈ $432,000.", "Intereses generados: ≈ 432,000 − 155,000 = $277,000.", "Más de la mitad del valor final vendría de los rendimientos acumulados, no de lo aportado."],
    r: "Unos $432,000, de los cuales unos $277,000 serían rendimientos (si se cumpliera el supuesto de 7 %)." },
  real: { t: "La frase «el interés compuesto es la fuerza más poderosa del universo» se atribuye con frecuencia a Albert Einstein, pero no existe evidencia documental de que la haya dicho; los investigadores de citas la consideran apócrifa.", f: "Quote Investigator, «Compound Interest Is the Most Powerful Force in the Universe»", u: "https://quoteinvestigator.com/2011/10/31/compound-interest/", v: "2011" },
  err: ["Pensar que da igual empezar tarde si aportas más.", "Gastar los dividendos y luego esperar el crecimiento de un índice de rendimiento total.", "Olvidar que el compuesto también aumenta comisiones y deudas.", "Tomar la tasa supuesta de una calculadora como garantía."],
  act: { p: "Con la calculadora C2 compara: (a) $2,000 al mes durante 30 años al 7 %; (b) $4,000 al mes durante 15 años al 7 %. Ambas aportan lo mismo. ¿Cuál termina con más?", s: "(a) ≈ $2.44 millones. (b) ≈ $1.27 millones. Aportando el mismo total ($720,000), la de mayor plazo casi duplica el resultado." },
  q: [
    ["¿En qué se diferencia el interés compuesto del simple?", ["No hay diferencia", "En el compuesto los intereses generan nuevos intereses", "El simple siempre rinde más", "El compuesto no tiene riesgo"], 1, "Interés sobre interés."],
    ["Según la regla del 72, ¿en cuántos años se duplica algo que rinde 9 % anual?", ["4", "8", "12", "18"], 1, "72 ÷ 9 = 8."],
    ["El interés compuesto también actúa en contra con las deudas y las comisiones.", ["Verdadero", "Falso"], 0, "Crecen de forma compuesta."],
    { t: "gen", g: "compuesto" },
    { t: "gen", g: "regla72" }
  ],
  res: ["El compuesto reinvierte las ganancias para generar más ganancias.", "El tiempo es el ingrediente más poderoso: empieza pronto.", "Regla del 72: años para duplicar ≈ 72 ÷ tasa.", "Reinvertir dividendos acelera el crecimiento.", "Comisiones, deudas e inflación también se componen."],
  g: ["interes-compuesto", "reinversion", "regla-72", "comision", "inflacion"], h: ["C2", "C16"] },

{ n: "6.5", t: "Comisiones e IVA: el costo invisible", min: 40, e: true,
  sit: "Diego quiere invertir $500 cada semana en un ETF. Su casa de bolsa cobra 0.25 % por operación con un mínimo de $10, más IVA. «Son centavos», piensa. ¿Lo son?",
  obj: ["Identificar las comisiones y cobros de una cuenta de inversión.", "Calcular la comisión con IVA, incluida la comisión mínima.", "Planear el tamaño y la frecuencia de las compras para reducir costos."],
  exp: `## Los costos de operar

Además de los costos internos de fondos y ETFs (lección 3.5), al comprar y vender en la bolsa pagas:

| Costo | Qué es |
|---|---|
| **Comisión por operación** | Porcentaje del monto o cantidad fija por cada compra o venta. |
| **Comisión mínima** | Algunos intermediarios cobran un mínimo por operación aunque el porcentaje dé menos. |
| **IVA** | 16 % sobre la comisión, en México. |
| **Diferencial** | Costo implícito entre bid y ask (lección 4.2). |
| **Cuotas de la cuenta** | Algunas cuentas cobran por manejo, custodia, inactividad o saldo mínimo. |
| **Cobros por transferencias** | Algunos intermediarios cobran por retiros o por enviar valores a otra institución. |
| **Costos de tipo de cambio** | Al comprar en dólares, el tipo de cambio que aplica tu intermediario puede incluir un margen. |

Las comisiones y cuotas varían mucho entre intermediarios y cambian con el tiempo. Consulta siempre la tabla vigente en el sitio oficial de cada uno. {{v:2026|condusef}}

## La fórmula

comisión = máximo(monto × porcentaje, comisión mínima)

comisión con IVA = comisión × 1.16

Para Diego, con $500 por operación:

- 500 × 0.25 % = $1.25, pero el mínimo es $10 → comisión = $10.
- Con IVA: 10 × 1.16 = **$11.60**.
- Eso es **2.32 %** de los $500 invertidos. En cada compra.

Si Diego compra cada semana, en un año paga 52 × 11.60 = **$603.20** de comisiones por invertir $26,000: un 2.3 % de entrada, antes de que la inversión gane nada. Y si algún día vende, paga otra comisión.

## Alternativa: comprar menos veces

Si Diego junta su dinero y compra una vez al mes ($2,166 aproximadamente):

- 2,166 × 0.25 % = $5.42 → aplica el mínimo de $10 → $11.60 con IVA.
- 12 compras × 11.60 = $139.20 al año → **0.54 %**.

Si compra cada trimestre ($6,500):

- 6,500 × 0.25 % = $16.25 → con IVA $18.85.
- 4 × 18.85 = $75.40 al año → **0.29 %**.

| Frecuencia | Monto por compra | Costo anual | % del total invertido |
|---|---|---|---|
| Semanal | $500 | $603.20 | 2.32 % |
| Mensual | ≈ $2,167 | $139.20 | 0.54 % |
| Trimestral | $6,500 | $75.40 | 0.29 % |

Con comisión mínima, **conviene hacer compras más grandes y menos frecuentes**. Si tu intermediario no cobra mínimo (solo porcentaje), la frecuencia importa menos.

## Comisión de ida y vuelta

Al evaluar una idea, recuerda que pagarás comisión **al comprar y al vender**. Si compras y vendes $10,000 con 0.25 % + IVA, pagas 2 × 29 = **$58** (0.58 %), más el diferencial. Para alguien que opera muchas veces al mes, estos costos pueden comerse toda la ganancia.

## El costo total de una inversión

Si combinas todo, el costo de una inversión puede ser bastante mayor que la comisión que ves:

costo total ≈ comisión de compra + diferencial + gasto anual del ETF o fondo × años + comisión de venta + cuotas + costo de tipo de cambio

## Cómo comparar intermediarios

1. Revisa la **comisión por operación** y si hay **mínimo**.
2. Revisa **cuotas** mensuales, de custodia o por inactividad.
3. Revisa los costos de **transferir** dinero y valores.
4. Si compras valores del **SIC**, revisa el **tipo de cambio** que aplican.
5. Verifica que el intermediario esté **autorizado** (lección 11.2).
6. Usa la herramienta **Comparador de costos** del curso con los datos reales que encuentres.

## La lección para Diego

Lo barato puede salir caro: invertir $500 cada semana parece disciplinado, pero con una comisión mínima de $10 + IVA es muy ineficiente. Diego puede ahorrar cada semana en una cuenta o en CETES y comprar el ETF una vez al mes o al trimestre, o buscar un intermediario cuyo esquema de comisiones se ajuste mejor a montos pequeños.`,
  clave: "Comisión = máximo(monto × porcentaje, mínimo); en México se suma **IVA de 16 %**. Con comisión **mínima**, las compras pequeñas y frecuentes salen caras en porcentaje: conviene juntar y comprar menos veces. Considera también diferencial, cuotas de la cuenta, transferencias y tipo de cambio, y que pagas comisión al **comprar y al vender**.",
  mx: "Las casas de bolsa y bancos publican sus **comisiones** (con y sin IVA) en sus sitios y contratos; la **CONDUSEF** ofrece información comparativa de algunos productos. Usa la calculadora **C3** y el **Comparador de costos** del curso con los datos vigentes que encuentres. {{v:2026|condusef}}",
  ej: { p: "Diego compra $3,000 de un ETF y lo vende un año después en $3,240. Comisión: 0.25 % con mínimo de $10, más IVA, en la compra y en la venta.",
    pasos: ["Compra: 3,000 × 0.25 % = $7.50 → aplica mínimo $10 → $11.60 con IVA.", "Venta: 3,240 × 0.25 % = $8.10 → mínimo $10 → $11.60 con IVA.", "Ganancia bruta: 3,240 − 3,000 = $240 (8 %).", "Ganancia después de comisiones: 240 − 23.20 = $216.80 → 7.2 % (antes de impuestos)."],
    r: "Las comisiones se llevaron casi una décima parte de la ganancia: de 8 % a 7.2 %." },
  real: { t: "En Estados Unidos, la competencia entre corredores llevó a que en 2019 varios de los más grandes eliminaran la comisión por operación de acciones y ETFs para clientes en línea; en México las comisiones también han bajado, pero muchas casas de bolsa siguen cobrando por operación más IVA.", f: "Comunicados de corredores estadounidenses (octubre de 2019) y tablas de comisiones de casas de bolsa en México", u: "https://www.condusef.gob.mx", v: "2026" },
  err: ["Ignorar la comisión mínima al hacer compras pequeñas.", "Olvidar el IVA sobre la comisión.", "No contar la comisión de venta al evaluar una idea.", "Elegir intermediario solo por la publicidad sin revisar todas las cuotas."],
  act: { p: "Con la calculadora C3, calcula el costo con IVA de comprar $800, $4,000 y $20,000 con una comisión de 0.20 % y mínimo de $15. ¿Qué porcentaje del monto representa en cada caso?", s: "$800: aplica mínimo $15 → $17.40 (2.18 %). $4,000: 0.2 % = $8 → mínimo $15 → $17.40 (0.44 %). $20,000: 0.2 % = $40 → $46.40 (0.23 %)." },
  q: [
    ["¿Qué impuesto se cobra sobre las comisiones de las casas de bolsa en México?", ["ISR", "IVA (16 %)", "IEPS", "Ninguno"], 1, "IVA sobre la comisión."],
    ["Con una comisión mínima de $10 + IVA, comprar $500 cuesta en porcentaje…", ["0.25 %", "Alrededor de 2.3 %", "10 %", "0 %"], 1, "11.60 ÷ 500 ≈ 2.32 %."],
    ["Con comisión mínima, ¿qué conviene en general?", ["Muchas compras pequeñas", "Menos compras de mayor monto", "Comprar a diario", "No comprar nunca"], 1, "Se diluye el mínimo."],
    ["Al evaluar una idea, debes considerar la comisión de compra y la de venta.", ["Verdadero", "Falso"], 0, "Comisión de ida y vuelta."],
    { t: "gen", g: "comision" }
  ],
  res: ["Pagas comisión por operación, IVA, diferencial y posibles cuotas.", "Comisión = máximo(monto × %, mínimo), más 16 % de IVA.", "Las compras pequeñas con mínimo fijo salen caras en porcentaje.", "Considera la comisión de compra y la de venta.", "Compara intermediarios con datos oficiales vigentes."],
  g: ["comision", "iva", "diferencial", "broker", "costo-promedio"], h: ["C3", "comparador"] }
], []);
