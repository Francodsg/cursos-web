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

«No, hermana: tengo $250 de ganancia **no realizada**. Si vendo, se convierte en realizada, pero tendría que pagar comisión de venta e impuestos. Si no vendo, el precio puede seguir subiendo o bajar». Y, más importante, la decisión de vender o no debería depender de su plan y de lo que vale la empresa, no de si está «en ganancia» o «en pérdida».

## Registros propios

Aunque tu casa de bolsa lleva el registro oficial, conviene que tengas tus propias notas: fecha, cantidad, precio, comisiones y razón de cada compra. Te sirven para revisar tu constancia fiscal, para entender tus resultados reales y, sobre todo, para aprender de tus decisiones. Muchas personas recuerdan sus ganancias y olvidan sus pérdidas; un registro honesto evita ese autoengaño.

## Ganancias en varios activos

Si tienes varias inversiones, mira también el resultado del conjunto. Puede que una acción esté en pérdida y otra en ganancia, y que tu cartera completa vaya bien. Lo que importa es si el conjunto avanza hacia tu meta, no si cada pieza está «en verde». Una cartera diversificada casi siempre tendrá algunas posiciones en pérdida; eso es normal y no significa que haya que venderlas.

Recuerda también que el valor que ves en tu app a media sesión es una valuación con el último precio; al cierre puede ser otro. Para seguir tu progreso basta con revisarlo de vez en cuando, por ejemplo una vez al mes.`,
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

En México, los dividendos que pagan las empresas a personas físicas tienen una **retención adicional de ISR** (de 10 % sobre dividendos de utilidades generadas a partir de 2014, según la regla vigente), y además deben considerarse en la declaración anual. Lo verás en la lección 6.7. {{v:2026|sat}}

## Dividendos y fase de vida

Para quien está acumulando patrimonio, como Diego, lo más común es **reinvertir** los dividendos para aprovechar el interés compuesto. Para quien ya está retirado, los dividendos pueden ser una fuente de ingreso periódico. Pero conviene recordar que un ingreso por dividendos no está garantizado: en crisis, muchas empresas los reducen. Por eso, incluso quien vive de dividendos suele combinarlos con otras fuentes de ingreso y con una reserva de liquidez.

## Dividendos crecientes

Algunas empresas tienen un historial largo de aumentar sus dividendos cada año. Ese historial puede ser una señal de un negocio estable y de una dirección disciplinada, aunque no garantiza que el aumento continúe. Una empresa que aumenta su dividendo mientras sus utilidades bajan y su deuda sube puede estar sacrificando su futuro.`,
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
5. Considera la **inflación** (lección 6.8) y el **riesgo** que tomaste para lograrlo.

## Comparar con lo que podías haber hecho

Un rendimiento de 7 % anual puede ser excelente o decepcionante según el contexto. Si en el mismo periodo los CETES pagaron 9 % sin riesgo, un 7 % en acciones es pobre; si el índice de referencia ganó 4 %, es bueno. Por eso los profesionales comparan cada inversión con una **referencia**: la alternativa razonable que tenías. Para un fondo de acciones mexicanas, el IPC de rendimiento total; para un fondo de deuda de corto plazo, la tasa de los CETES.

## Rendimiento y riesgo juntos

Dos inversiones con el mismo rendimiento anualizado no son iguales si una tuvo caídas de 40 % en el camino y la otra nunca bajó más de 5 %. Al comparar, mira también la peor caída (llamada *drawdown*) y la volatilidad. Un rendimiento ligeramente menor con mucho menos riesgo puede ser mejor para tu tranquilidad y para que no vendas en pánico.

Por último, desconfía de las cifras de rendimiento sin fecha ni periodo: un «rendimiento de 40 %» puede ser de un año excepcional elegido a conveniencia.

Pide siempre el periodo, la fuente y si incluye costos.`,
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

Albert Einstein no dijo, hasta donde se sabe, que el interés compuesto es «la fuerza más poderosa del universo»: es una frase que se le atribuye sin pruebas. Pero el principio es real y es una de las ideas más importantes de este curso: **tiempo + reinversión + costos bajos**.

## Aportaciones automáticas

Una forma práctica de aprovechar el compuesto es **automatizar** las aportaciones: programar que cada quincena o cada mes una cantidad fija se transfiera a tu inversión. Así no dependes de la fuerza de voluntad ni de adivinar el mejor momento. Muchas personas descubren que lo que más les ayudó no fue elegir el instrumento perfecto, sino haber aportado de forma constante durante muchos años.

## Calcula tu propio caso

Usa la calculadora C2 con tus números: lo que puedes aportar, el plazo hasta tu meta y una tasa supuesta prudente (por ejemplo, el rendimiento real esperado y no el nominal). Prueba varias tasas: así verás un rango de resultados posibles en lugar de una sola cifra que podría no cumplirse.

Y no olvides que el compuesto premia la paciencia: los primeros años parecen lentos y desanimantes, y es justo cuando más personas abandonan.`,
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

Lo barato puede salir caro: invertir $500 cada semana parece disciplinado, pero con una comisión mínima de $10 + IVA es muy ineficiente. Diego puede ahorrar cada semana en una cuenta o en CETES y comprar el ETF una vez al mes o al trimestre, o buscar un intermediario cuyo esquema de comisiones se ajuste mejor a montos pequeños.

## Costos ocultos en las promociones

Algunas plataformas anuncian «cero comisiones». Antes de entusiasmarte, revisa cómo ganan dinero: puede ser con un diferencial más amplio, con un tipo de cambio menos favorable, con cuotas de cuenta, con intereses sobre tu efectivo no invertido o vendiendo el flujo de tus órdenes a otros participantes. No siempre es malo, pero conviene entender el costo total, no solo el titular de la publicidad.

## Costos y horizonte

Para quien compra y mantiene durante años, la comisión de compra pesa poco comparada con el gasto anual de un fondo; para quien opera con frecuencia, la comisión por operación y el diferencial pesan mucho más. Por eso no hay un intermediario «más barato» para todos: depende de cómo inviertes.

Haz el cálculo una vez al año: suma todas las comisiones, cuotas e IVA que pagaste y divídelo entre tu saldo promedio. Ese porcentaje es tu costo real de invertir.`,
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
  g: ["comision", "iva", "diferencial", "broker", "costo-promedio"], h: ["C3", "comparador"] },
{ n: "6.6", t: "Impuestos en México I: ganancias en bolsa", min: 45, e: true,
  sit: "Diego vendió en el año acciones con una ganancia de $8,000 y otras con una pérdida de $3,000. En febrero su casa de bolsa le manda una «constancia fiscal» con muchos números. ¿Cuánto impuesto le toca pagar y cómo lo declara?",
  obj: ["Explicar cómo funciona en general el ISR sobre la ganancia por venta de acciones en bolsa en México.", "Calcular la ganancia neta del año compensando pérdidas, con la tasa usada en el curso.", "Identificar los documentos y fuentes oficiales para cumplir y verificar las reglas vigentes."],
  exp: `## Aviso antes de empezar

Esta lección explica **en términos generales** cómo funciona el impuesto sobre las ganancias en bolsa para **personas físicas residentes en México**, según las reglas conocidas al elaborar el curso. **Las leyes fiscales cambian**, tienen excepciones y dependen de tu situación. Antes de declarar, verifica las reglas vigentes en el **SAT** o con un **contador**. {{v:2026|sat}}

## La regla general

Desde **2014**, las personas físicas pagan un **ISR de 10 %** sobre la **ganancia neta** que obtengan en el año por la venta de **acciones** (y otros títulos) que coticen en **bolsas de valores concesionadas** en México (BMV y BIVA), incluidas las acciones y ETFs del **SIC**, a través de intermediarios del sistema financiero mexicano. Es un **impuesto definitivo**, que se calcula por separado de tus otros ingresos y se paga en la **declaración anual**. (Las reglas están en la Ley del ISR; existen casos especiales, por ejemplo para quienes venden paquetes importantes de una empresa, que no aplican al inversionista típico.)

## Paso a paso

1. **Ganancia o pérdida por cada venta**: precio de venta menos **costo fiscal** (el costo de compra **actualizado por inflación**), menos comisiones. Tu casa de bolsa hace este cálculo.
2. **Ganancia neta del año**: sumas las ganancias y restas las pérdidas de todas las ventas del año.
3. **Impuesto**: si el resultado es positivo, pagas el 10 % sobre esa ganancia neta.
4. **Pérdidas**: si el resultado es negativo, la pérdida, en general, puede **compensarse** contra ganancias de este mismo tipo en los años siguientes, dentro de los plazos y reglas de la ley.

## Ejemplo de Diego

| Concepto | Monto |
|---|---|
| Ganancias de las ventas con utilidad | $8,000 |
| Pérdidas de las ventas con pérdida | −$3,000 |
| **Ganancia neta del año** | **$5,000** |
| ISR al 10 % | **$500** |

Diego no paga 10 % sobre $8,000 ($800), sino sobre la ganancia **neta** de $5,000. Por eso es importante incluir todas las operaciones del año.

## La constancia fiscal

A principios de cada año, tu intermediario te entrega una **constancia** (a veces llamada constancia anual de ganancias y pérdidas) con:

- Las ganancias y pérdidas por enajenación de acciones del año.
- Los **dividendos** cobrados y su retención (lección 6.7).
- Los **intereses** reales y las retenciones (lección 6.7).

Con esa información presentas tu **declaración anual** en el portal del SAT. En muchos casos, la declaración ya viene **precargada** con datos que reportaron las instituciones financieras, pero **tú eres responsable** de revisarla. Si tienes cuentas en varios intermediarios, debes considerar las constancias de todos.

## ¿Qué pasa si no vendo?

En general, **no hay impuesto sobre ganancias no realizadas**: si tus acciones subieron pero no las vendiste, no pagas el 10 % por esa subida (sí podrías pagar por dividendos cobrados). El impuesto aparece al **vender**. Esto tiene una consecuencia interesante: comprar y mantener a largo plazo **difiere** el impuesto, y ese dinero sigue trabajando para ti.

## Errores fiscales frecuentes

- **No declarar** porque «la ganancia fue poca»: las reglas de obligación dependen de tu situación; verifica.
- **Olvidar las pérdidas**, que reducen el impuesto.
- **Calcular sobre el costo sin actualizar**: la actualización por inflación reduce la ganancia fiscal; por eso conviene usar la constancia.
- **Confundir reglas**: no es lo mismo vender acciones en bolsa mexicana que vender acciones en un broker extranjero, criptomonedas o inmuebles; cada caso tiene reglas distintas.

## Brokers extranjeros

Si inviertes directamente con un intermediario **extranjero**, las ganancias pueden tener un tratamiento fiscal **distinto** (por ejemplo, acumularse a tus demás ingresos y calcularse con otras reglas), no recibirás una constancia mexicana y tendrás que hacer los cálculos tú o con un contador. Es una de las razones para pensarlo bien (lección 11.3).

## Lo que Diego hace

Diego descarga su constancia, revisa que coincida con sus registros, entra al portal del SAT para su declaración anual, verifica la ganancia neta de $5,000 y el impuesto de $500, y guarda todos sus documentos. Como no está seguro de un detalle, consulta a un contador. Esa es la actitud correcta: **entender la lógica, pero verificar los detalles en fuentes oficiales**.

## Planear sin obsesionarse

Los impuestos son parte del costo de invertir y conviene planearlos, pero no deberían dominar tus decisiones. Mantener una acción que ya no te convence solo para no pagar impuesto puede costarte más que el impuesto mismo si la acción sigue bajando. Y vender algo que sí te conviene mantener solo para «aprovechar» una pérdida fiscal tiene costos de comisión y diferencial. La regla práctica: decide primero qué es mejor para tu inversión, y después considera el efecto fiscal.

## Calendario fiscal

La declaración anual de personas físicas se presenta normalmente en abril del año siguiente, y las constancias de los intermediarios suelen llegar entre enero y marzo. Verifica las fechas vigentes en el SAT y prepara tus documentos con anticipación.`,
  clave: "En la regla general vigente al elaborar el curso, las personas físicas pagan **ISR de 10 %** sobre la **ganancia neta anual** por venta de acciones en bolsas mexicanas (incluido el SIC, con intermediarios mexicanos). Se restan las pérdidas del año y, en general, pueden compensarse pérdidas en años siguientes. Se paga en la **declaración anual** con la **constancia** del intermediario. **⚠ Verifica las reglas vigentes.**",
  mx: "Las reglas están en la **Ley del ISR** y en la **Resolución Miscelánea Fiscal**, que cambian con frecuencia. Consulta el portal del **SAT**, el texto vigente en el **DOF** y, si tienes dudas, a un contador. {{v:2026|sat}}",
  ej: { p: "Diego vendió en el año: acción A con ganancia fiscal de $6,500; acción B con pérdida de $4,000; ETF C con ganancia de $2,500. Además arrastra una pérdida pendiente de $1,000 de un año anterior que, según las reglas, puede compensar. Usa la tasa de 10 % del curso.",
    pasos: ["Ganancias del año: 6,500 + 2,500 = $9,000.", "Pérdidas del año: −$4,000.", "Ganancia neta del año: 9,000 − 4,000 = $5,000.", "Menos pérdida pendiente de años anteriores: 5,000 − 1,000 = $4,000.", "ISR: 4,000 × 10 % = $400."],
    r: "ISR de unos $400 (con las reglas y tasa del ejemplo). Verifica las reglas vigentes antes de declarar." },
  real: { t: "La reforma fiscal de 2014 estableció en México un impuesto de 10 % sobre las ganancias obtenidas por personas físicas en la enajenación de acciones en bolsas de valores concesionadas, así como un impuesto adicional de 10 % sobre dividendos pagados con utilidades generadas a partir de ese año.", f: "Ley del Impuesto sobre la Renta (2014), artículos 129 y 140; SAT", u: "https://www.sat.gob.mx", v: "2014" },
  err: ["Pagar sobre las ganancias sin restar las pérdidas del año.", "No revisar la declaración precargada.", "Creer que las reglas de bolsa mexicana aplican igual a un broker extranjero.", "No guardar las constancias y estados de cuenta."],
  act: { p: "Con la calculadora C4, calcula el ISR de una venta: compraste en $30,000, vendiste en $34,500, comisiones con IVA $150, sin dividendos, tasa 10 %. ¿Qué pasaría si en otra venta del año perdiste $2,000?", s: "Ganancia: 34,500 − 30,000 − 150 = $4,350 → ISR $435. Con la pérdida de $2,000 en otra venta: ganancia neta $2,350 → ISR $235. (Sin actualización por inflación, como simplificación.)" },
  q: [
    ["Según la regla general explicada en el curso, ¿qué tasa de ISR pagan las personas físicas sobre la ganancia neta en bolsa mexicana?", ["0 %", "10 %", "16 %", "35 %"], 1, "Verifica la regla vigente con el SAT."],
    ["¿Sobre qué se calcula el impuesto?", ["Sobre cada venta con ganancia, sin restar pérdidas", "Sobre la ganancia neta del año (ganancias menos pérdidas)", "Sobre el valor total de la cartera", "Sobre los depósitos"], 1, "Se compensan las pérdidas del año."],
    ["¿Qué documento te da tu casa de bolsa para declarar?", ["El contrato", "La constancia fiscal anual", "El perfil de inversionista", "La factura de la app"], 1, "Resume ganancias, pérdidas, dividendos e intereses."],
    ["En general, una ganancia no realizada (sin vender) no paga ISR por enajenación.", ["Verdadero", "Falso"], 0, "El impuesto aparece al vender."],
    { t: "gen", g: "isr" }
  ],
  res: ["Regla general del curso: ISR de 10 % sobre la ganancia neta anual en bolsa mexicana.", "Se restan las pérdidas del año y se pueden compensar pérdidas en años siguientes, según las reglas.", "La constancia del intermediario es la base de la declaración anual.", "Sin vender, en general no hay ISR por enajenación.", "Las reglas cambian: verifica en el SAT o con un contador."],
  g: ["isr", "plusvalia", "minusvalia", "compensacion-perdidas", "sic", "estado-cuenta"], h: ["C4"] },

{ n: "6.7", t: "Impuestos en México II: dividendos, intereses y el extranjero", min: 45,
  sit: "Además de vender acciones, Diego cobró dividendos de una empresa mexicana, intereses de sus CETES y dividendos de un ETF estadounidense del SIC. Cada uno trae una retención distinta en su constancia. ¿Por qué?",
  obj: ["Explicar de forma general el tratamiento de los dividendos de empresas mexicanas.", "Explicar la retención sobre intereses y el concepto de interés real.", "Reconocer que las inversiones extranjeras pueden tener retenciones en el país de origen."],
  exp: `## Aviso

Igual que en la lección anterior: esto es una explicación **general y educativa**. Las reglas fiscales cambian cada año y tienen excepciones. Para tu caso, verifica con el **SAT** o con un **contador**. {{v:2026|sat}}

## Dividendos de empresas mexicanas

Cuando una empresa mexicana paga dividendos a una persona física, ocurren dos cosas en la regla general:

1. **Retención adicional de 10 %**: sobre dividendos pagados con utilidades generadas **a partir de 2014**, la empresa (o el intermediario) retiene un 10 %. Esta retención es un pago **definitivo** de ese impuesto adicional.
2. **Acumulación en la declaración anual**: además, los dividendos se consideran ingresos de la persona física. En general, se **acumulan** a tus demás ingresos y se puede **acreditar** el impuesto que la empresa ya pagó sobre esas utilidades (el mecanismo de «piramidación» o *gross-up*). El resultado final depende de tu nivel de ingresos.

La constancia de tu intermediario te dice cuánto cobraste y cuánto te retuvieron. En la práctica, muchos pequeños inversionistas ven que la retención de 10 % es lo principal, pero conviene revisar su efecto en la declaración.

## Intereses: CETES, bonos y pagarés

Los intereses que pagan los CETES, bonos, pagarés bancarios y fondos de deuda también pagan ISR:

- **Retención provisional**: la institución retiene cada año un porcentaje **sobre el capital** invertido (no sobre los intereses). La tasa de esta retención la fija el Congreso cada año en la Ley de Ingresos de la Federación. {{v:2026|sat}}
- **Interés real**: para la declaración anual lo que cuenta es el **interés real**, es decir, los intereses ganados **menos el efecto de la inflación** sobre tu capital. Si tus intereses fueron menores que la inflación, el interés real puede ser negativo (una pérdida).
- **Declaración anual**: el interés real se **acumula** a tus ingresos y la retención provisional se **acredita** (se resta del impuesto a pagar). Según tu situación, podrías tener impuesto a cargo o saldo a favor.

En Cetesdirecto y en las casas de bolsa recibirás una constancia de intereses con el interés nominal, el interés real y la retención.

## Acciones y ETFs extranjeros del SIC

Con los valores del **SIC**:

- **Ganancias por venta**: en general, siguen la regla de 10 % sobre la ganancia neta de la lección anterior (por operarse en bolsas mexicanas con intermediarios mexicanos).
- **Dividendos**: el país de origen suele **retener** un impuesto. Por ejemplo, Estados Unidos retiene impuesto a los dividendos pagados a extranjeros; gracias al tratado para evitar la doble tributación entre México y EE. UU., la tasa puede ser menor que la general si se cumplen los requisitos. Además, en México esos dividendos pueden tener efectos en tu declaración, y el impuesto pagado en el extranjero puede acreditarse con límites.
- Las reglas de los dividendos extranjeros son de las más complicadas: aquí es especialmente recomendable apoyarse en la constancia y en un contador.

## FIBRAs

Las distribuciones de las FIBRAs se dividen en **resultado fiscal** (sujeto a retención de ISR) y **reembolso de capital** (que reduce tu costo, no es ingreso inmediato). La FIBRA y tu intermediario lo detallan en sus avisos y constancias.

## Afores y planes de retiro

Las aportaciones voluntarias a tu Afore y algunos planes personales de retiro pueden tener **beneficios fiscales** (deducciones o exenciones) si se cumplen ciertos requisitos y plazos. Si los retiras antes de tiempo, puedes perder esos beneficios. Infórmate en la CONSAR y el SAT antes de usarlos.

## Resumen en una tabla (regla general explicada en el curso)

| Ingreso | Tratamiento general | Documento |
|---|---|---|
| Ganancia por venta de acciones en bolsa mexicana (incluido SIC) | 10 % sobre la ganancia neta anual, en la declaración | Constancia anual |
| Dividendos de empresas mexicanas | Retención adicional de 10 % + acumulación con acreditamiento | Constancia de dividendos |
| Intereses (CETES, bonos, pagarés) | Retención provisional sobre capital + interés real acumulable | Constancia de intereses |
| Dividendos extranjeros | Retención en el país de origen + efectos en México | Constancia y asesoría |
| Distribuciones de FIBRAs | Resultado fiscal con retención; reembolso de capital reduce el costo | Avisos de la FIBRA y constancia |

## Lo práctico

1. Guarda todas tus **constancias** y estados de cuenta.
2. Revisa la **declaración precargada** del SAT y compárala con tus constancias.
3. No tomes decisiones de inversión **solo** por los impuestos, pero inclúyelos en tus cálculos: lo que cuenta es lo que te queda después de impuestos.
4. Si tienes varias cuentas, inversiones extranjeras o montos importantes, consulta a un **contador**.

## Pregunta a tu intermediario

Tu casa de bolsa o tu banco deben explicarte qué retenciones aplican y entregarte constancias claras. Si algo no cuadra (por ejemplo, una retención que no entiendes o un dividendo que no aparece), pide la aclaración por escrito. Es parte del servicio que pagas.`,
  clave: "En la regla general explicada en el curso: **dividendos mexicanos** con retención adicional de 10 % y acumulación con acreditamiento; **intereses** con retención provisional sobre el capital (tasa anual fijada por el Congreso) y acumulación del **interés real**; **dividendos extranjeros** con retención en el país de origen y efectos en México. **⚠ Las reglas cambian: verifica con el SAT o un contador.**",
  mx: "Consulta en el **SAT** las reglas vigentes de dividendos, intereses y la tasa de retención del año; en el **DOF**, la Ley del ISR y la Ley de Ingresos; y en la **CONSAR**, los beneficios fiscales de las aportaciones voluntarias. {{v:2026|sat}}",
  ej: { p: "Diego tuvo $50,000 en CETES todo el año, cobró $4,000 de intereses nominales y la inflación del año fue de 4.5 %. Además cobró $500 de dividendos de una empresa mexicana. (Cálculo simplificado y educativo.)",
    pasos: ["Ajuste por inflación sobre su capital: 50,000 × 4.5 % = $2,250.", "Interés real: 4,000 − 2,250 = $1,750 (es lo que se acumula en la declaración).", "La retención provisional sobre capital (según la tasa del año) se acredita en la declaración.", "Dividendos: retención adicional de 10 % → 500 × 10 % = $50; además se consideran en la declaración con acreditamiento."],
    r: "El ingreso por intereses relevante para la declaración es el interés real (unos $1,750), no los $4,000 nominales. Verifica las reglas vigentes." },
  real: { t: "La Ley de Ingresos de la Federación establece cada año la tasa de retención anual del ISR sobre el capital que da lugar al pago de intereses, y el SAT publica la información para que las personas físicas consideren el interés real en su declaración anual.", f: "Ley de Ingresos de la Federación y SAT", u: "https://www.sat.gob.mx", v: "2026" },
  err: ["Creer que los intereses de CETES no pagan impuestos.", "Confundir el interés nominal con el interés real.", "Ignorar la retención extranjera en dividendos del SIC.", "Retirar aportaciones voluntarias deducidas sin revisar las consecuencias fiscales."],
  act: { p: "Calcula el interés real: tenías $80,000 en un fondo de deuda todo el año, ganaste $6,000 de intereses y la inflación fue 5 %. ¿Fue positivo o negativo?", s: "Ajuste por inflación: 80,000 × 5 % = $4,000. Interés real: 6,000 − 4,000 = $2,000, positivo. Si hubieras ganado $3,500, el interés real sería −$500 (pérdida real)." },
  q: [
    ["Según la regla general explicada, los dividendos de empresas mexicanas a personas físicas tienen una retención adicional de…", ["0 %", "10 %", "16 %", "30 %"], 1, "Sobre utilidades generadas desde 2014; verifica la regla vigente."],
    ["La retención provisional sobre intereses se calcula sobre…", ["Los intereses", "El capital invertido", "La inflación", "La comisión"], 1, "Con una tasa anual fijada por el Congreso."],
    ["¿Qué es el interés real?", ["Los intereses nominales", "Los intereses menos el efecto de la inflación sobre el capital", "La tasa de Banxico", "La retención"], 1, "Es lo que se acumula en la declaración."],
    ["Los dividendos de acciones extranjeras del SIC pueden tener retención en su país de origen.", ["Verdadero", "Falso"], 0, "Por ejemplo, en Estados Unidos."],
    ["¿Qué parte de una distribución de FIBRA reduce tu costo en lugar de ser ingreso inmediato?", ["El resultado fiscal", "El reembolso de capital", "La comisión", "El IVA"], 1, "Se detalla en los avisos de la FIBRA."]
  ],
  res: ["Dividendos mexicanos: retención adicional de 10 % y efectos en la declaración anual.", "Intereses: retención provisional sobre el capital y acumulación del interés real.", "Dividendos extranjeros: retención en origen y efectos en México.", "FIBRAs: resultado fiscal y reembolso de capital.", "Las reglas cambian: usa tus constancias y verifica con el SAT o un contador."],
  g: ["isr", "dividendo", "cete", "inflacion", "sic", "fibra"], h: ["C4", "C5"] },

{ n: "6.8", t: "Inflación y rendimiento real", min: 40, e: true,
  sit: "La prima de Diego presume: «Mi cuenta me dio 4 % este año». Diego revisa y ve que la inflación del año fue 4.6 %. ¿Ganó o perdió su prima?",
  obj: ["Explicar qué es la inflación y cómo se mide en México.", "Calcular el rendimiento real con la fórmula exacta y la aproximada.", "Explicar por qué el riesgo de inflación es importante a largo plazo."],
  exp: `## Qué es la inflación

La **inflación** es el aumento generalizado y sostenido de los precios. Si la inflación anual es de 5 %, lo que hoy cuesta $100 costará, en promedio, $105 dentro de un año. Dicho al revés: con los mismos $100, el próximo año podrás comprar menos cosas. La inflación **reduce el poder de compra** del dinero.

En México, la inflación se mide con el **Índice Nacional de Precios al Consumidor (INPC)**, que publica el **INEGI** cada quincena y cada mes. El **Banco de México** tiene como meta una inflación de **3 % anual**, con un intervalo de un punto porcentual hacia arriba o hacia abajo. {{v:2026|inegi}}

## Rendimiento nominal y real

- **Rendimiento nominal**: lo que ves en tu estado de cuenta. «Mi cuenta me dio 4 %».
- **Rendimiento real**: lo que realmente aumentó tu **poder de compra**, después de la inflación.

La fórmula exacta:

rendimiento real = (1 + nominal) ÷ (1 + inflación) − 1

La aproximación rápida (útil con tasas bajas):

rendimiento real ≈ nominal − inflación

Para la prima de Diego:

- Exacta: 1.04 ÷ 1.046 − 1 ≈ **−0.57 %**.
- Aproximada: 4 − 4.6 = **−0.6 %**.

Aunque su saldo subió 4 %, su poder de compra **bajó** un poco más de medio punto. Perdió, en términos reales.

## Y después de impuestos

Si además los intereses pagan impuesto, el resultado real es aún menor. Por ejemplo, con un rendimiento nominal de 8 %, un impuesto que reduce la ganancia a 7.3 % y una inflación de 4.5 %:

real después de impuestos ≈ 1.073 ÷ 1.045 − 1 ≈ **2.7 %**.

El orden importa: primero lo que pagas en costos e impuestos, y luego el ajuste por inflación. Lo que realmente te importa es el **rendimiento real después de costos e impuestos**.

## El riesgo silencioso

La inflación es un riesgo **silencioso**: no ves números rojos en tu cuenta, pero cada año puedes comprar menos. A largo plazo su efecto es enorme. Con la regla del 72 (lección 6.4):

- Con inflación de 4 %, los precios se duplican en unos 18 años.
- Con 6 %, en unos 12 años.

Si guardas $100,000 «debajo del colchón» durante 18 años con inflación de 4 %, al final podrás comprar con ellos lo que hoy compras con unos $50,000.

## Cómo se comportan los instrumentos frente a la inflación

| Instrumento | Relación con la inflación |
|---|---|
| Efectivo sin intereses | Pierde poder de compra todo el tiempo |
| Cuenta con rendimiento bajo | Puede perder poder de compra si rinde menos que la inflación |
| CETES | Suelen rendir algo por encima de la inflación en promedio, pero no siempre |
| Bonos de tasa fija largos | Sufren si la inflación sube inesperadamente |
| **Udibonos** | Ajustan su valor por inflación (en UDIS): protección directa |
| Acciones | A largo plazo, muchas empresas pueden subir sus precios con la inflación; a corto plazo, la inflación alta y las subidas de tasas suelen golpearlas |
| FIBRAs | Muchos contratos de renta se ajustan por inflación, pero las tasas altas presionan sus precios |

No hay una protección perfecta, pero a largo plazo los activos «reales» (empresas, inmuebles) y los instrumentos indexados a la inflación han ayudado más que el efectivo.

## Inflación personal

El INPC mide el promedio de una canasta de bienes y servicios. Tu inflación personal puede ser distinta: si gastas mucho en colegiaturas o en renta y esos precios suben más que el promedio, tu poder de compra baja más. Al planear metas de largo plazo (como el retiro o la universidad de tus hijos), conviene usar una inflación supuesta prudente.

## La lección para Diego

Cuando alguien te diga cuánto rindió una inversión, pregunta: **¿cuánto fue después de comisiones, impuestos e inflación?** La respuesta suele ser mucho menos impresionante, y es la única que importa para tu poder de compra.

## Inflación y metas de largo plazo

Si Diego quiere juntar el equivalente a $1,000,000 de hoy para dentro de 25 años, con una inflación supuesta de 4 % anual, necesitará en pesos de ese momento alrededor de 1,000,000 × 1.04²⁵ ≈ $2.67 millones. Por eso, al planear metas lejanas, conviene pensar en **rendimientos reales** y en **pesos de hoy**: si supones un rendimiento real de 4 % anual y haces tus cálculos con él, el resultado ya está expresado en poder de compra actual.

## La ilusión monetaria

Nuestro cerebro tiende a fijarse en las cifras nominales: un aumento de sueldo de 5 % se siente bien aunque la inflación sea de 6 %. Los economistas llaman a esto ilusión monetaria. Como inversionista, entrenarte para pensar en términos reales te protege de decisiones que parecen buenas solo en apariencia.`,
  clave: "La **inflación** reduce el poder de compra; en México se mide con el **INPC** del INEGI y Banxico busca 3 % ± 1. **Rendimiento real = (1 + nominal) ÷ (1 + inflación) − 1** (aprox.: nominal − inflación). Importa el rendimiento real **después de costos e impuestos**. Los **Udibonos** se ajustan por inflación.",
  mx: "El **INEGI** publica el INPC; **Banxico**, la meta y las expectativas de inflación y el valor diario de la **UDI**. Usa la calculadora **C5** para pasar de rendimiento nominal a real con la inflación vigente que encuentres. {{v:2026|inegi}}",
  ej: { p: "Diego invierte $30,000 en un fondo que rinde 9.5 % nominal en un año. Comisiones ya descontadas. Impuestos estimados: reducen su rendimiento a 8.9 %. La inflación del año fue 4.2 %.",
    pasos: ["Rendimiento nominal después de impuestos: 8.9 %.", "Real exacto: 1.089 ÷ 1.042 − 1 ≈ 4.51 %.", "Aproximado: 8.9 − 4.2 = 4.7 %.", "En pesos de poder de compra: 30,000 × 4.51 % ≈ $1,353 de ganancia real."],
    r: "Rendimiento real de unos 4.5 %: de cada $100 invertidos, Diego aumentó su poder de compra en unos $4.50." },
  real: { t: "En 2022, la inflación anual en México llegó a superar 8 % (su nivel más alto en más de dos décadas) y Banxico subió su tasa objetivo varias veces. En esos meses, muchas cuentas y fondos de bajo rendimiento tuvieron rendimientos reales negativos.", f: "INEGI (INPC) y Banco de México, comunicados de política monetaria de 2022", u: "https://www.inegi.org.mx/temas/inpc/", v: "2022" },
  err: ["Medir el éxito de una inversión solo por el rendimiento nominal.", "Olvidar restar impuestos y comisiones antes de comparar con la inflación.", "Creer que el efectivo es «seguro» a largo plazo.", "Usar la aproximación (nominal − inflación) con tasas muy altas."],
  act: { p: "Con la calculadora C5, calcula el rendimiento real en tres casos: (a) 6 % nominal con 4 % de inflación; (b) 12 % con 9 %; (c) 3 % con 5 %.", s: "(a) 1.06 ÷ 1.04 − 1 ≈ 1.92 %. (b) 1.12 ÷ 1.09 − 1 ≈ 2.75 %. (c) 1.03 ÷ 1.05 − 1 ≈ −1.90 % (pérdida de poder de compra)." },
  q: [
    ["¿Con qué índice se mide la inflación en México?", ["IPC", "INPC", "VIX", "UDI"], 1, "Índice Nacional de Precios al Consumidor, del INEGI."],
    ["¿Cuál es la meta de inflación de Banxico?", ["0 %", "3 % ± 1 punto", "6 %", "10 %"], 1, "Meta de 3 % con intervalo de un punto."],
    ["Si tu cuenta rinde 4 % y la inflación es 4.6 %, tu poder de compra…", ["Sube", "Baja", "No cambia", "Se duplica"], 1, "Rendimiento real negativo."],
    ["¿Qué instrumento gubernamental se ajusta por inflación?", ["Udibonos", "CETES", "Bonos M", "Bondes"], 0, "Están en UDIS."],
    { t: "gen", g: "real" }
  ],
  res: ["La inflación reduce el poder de compra; en México se mide con el INPC.", "Real = (1 + nominal) ÷ (1 + inflación) − 1.", "Importa el rendimiento real después de costos e impuestos.", "El efectivo pierde poder de compra con el tiempo.", "Udibonos y activos reales ayudan contra la inflación, sin protección perfecta."],
  g: ["inflacion", "rendimiento-real", "udi", "udibono", "banxico"], h: ["C5"] },

{ n: "6.9", t: "Invertir en dólares desde México", min: 35,
  sit: "Diego compró un ETF del S&P 500 en el SIC. En el año el índice subió 15 % en dólares, pero su inversión en pesos solo subió 3 %. «¿Dónde quedó mi ganancia?», pregunta.",
  obj: ["Calcular el rendimiento en pesos de una inversión en dólares.", "Explicar el efecto del tipo de cambio como riesgo y como diversificación.", "Identificar los costos de cambiar pesos a dólares."],
  exp: `## Dos rendimientos en uno

Cuando inviertes en un activo en dólares (acciones o ETFs del SIC, bonos en dólares, cuentas en el extranjero), tu rendimiento en pesos depende de **dos** cosas:

1. Lo que rinde el activo **en dólares**.
2. Lo que hace el **tipo de cambio** (cuántos pesos cuesta un dólar).

La fórmula:

rendimiento en pesos = (1 + rendimiento en dólares) × (TC final ÷ TC inicial) − 1

## El caso de Diego

Supón que al comprar el dólar costaba $19.50 y al final del año $17.50:

- Efecto del tipo de cambio: 17.50 ÷ 19.50 − 1 ≈ **−10.3 %** (el peso se fortaleció).
- Rendimiento en pesos: 1.15 × (17.50 ÷ 19.50) − 1 ≈ 1.15 × 0.897 − 1 ≈ **3.2 %**.

El índice sí subió 15 % en dólares, pero cada dólar que Diego tiene ahora vale menos pesos. La «ganancia perdida» se la llevó el tipo de cambio.

Si el dólar hubiera subido de $17.50 a $19.50, el resultado habría sido al revés: 1.15 × (19.50 ÷ 17.50) − 1 ≈ **28.1 %**.

## Riesgo y diversificación al mismo tiempo

El tipo de cambio es un **riesgo** (puede restar), pero también puede ser una **diversificación** útil para un mexicano:

- En las crisis, el peso mexicano **suele depreciarse** (el dólar sube) porque los inversionistas buscan refugio. En esos momentos, las inversiones en dólares tienden a compensar en parte las caídas de los activos mexicanos.
- Muchos gastos en México dependen indirectamente del dólar (productos importados, tecnología, viajes).

Por eso muchos inversionistas mexicanos mantienen **una parte** de su patrimonio en dólares, no para «ganarle» al peso, sino para no depender de una sola moneda. Pero ojo: también hay periodos largos en los que el peso se fortalece y las inversiones en dólares rinden menos en pesos.

## Los costos de cambiar

Cambiar pesos a dólares cuesta:

- **Diferencial cambiario**: la diferencia entre el tipo de cambio de compra y de venta que te aplica tu banco o intermediario. Puede ser mucho mayor en ventanillas que en plataformas electrónicas.
- **Comisiones por transferencias internacionales**, si mandas dinero a otro país.
- Con el **SIC**, compras en pesos: el tipo de cambio está implícito en el precio local del valor, y el diferencial de compraventa del valor también refleja parte del costo cambiario.

## Las formas de invertir en dólares desde México

| Forma | Ventajas | Cuidados |
|---|---|---|
| **ETFs y acciones del SIC** | Compras en pesos con un intermediario mexicano; constancia fiscal mexicana | Liquidez local, diferencial, retención de dividendos en origen |
| **Fondos mexicanos con cartera internacional** | Diversificación y gestión profesional | Comisiones; revisa si cubren el tipo de cambio |
| **Bonos o cuentas en dólares** | Exposición directa al dólar | Rendimientos y reglas distintas |
| **Intermediario extranjero** | Acceso amplio | Regulación de otro país, impuestos más complejos (lección 11.3) |

## Cobertura cambiaria

Algunos fondos y ETFs ofrecen versiones **con cobertura** (*hedged*): usan derivados para neutralizar el efecto del tipo de cambio. Así obtienes casi solo el rendimiento del activo en su moneda. La cobertura tiene un costo y elimina también el beneficio de diversificación en las crisis. No es mejor ni peor: depende de lo que busques.

## El error de «comprar dólares porque van a subir»

Mucha gente compra dólares cuando el peso ya se depreció mucho, por miedo, y los vende cuando el peso se fortalece, por frustración. Es el mismo error de comprar caro y vender barato con cualquier activo. Si decides tener una parte en dólares, define un **porcentaje objetivo** según tus metas y rebalancea de vez en cuando, en lugar de intentar adivinar el tipo de cambio.

## ¿Qué porcentaje en dólares?

No hay una cifra correcta para todos. Depende de tus gastos futuros (¿pagarás cosas en dólares?), de tu horizonte y de tu tolerancia a ver tu patrimonio moverse con el tipo de cambio. Muchas carteras de mexicanos combinan una parte en pesos (deuda gubernamental, acciones mexicanas) con otra en activos internacionales. Lo importante es elegir el porcentaje con calma, escribirlo en tu plan y mantenerlo con rebalanceos, en lugar de cambiarlo cada vez que el peso se mueve.

## Ingresos en dólares

Si tu trabajo te paga en dólares o vas a vivir en el extranjero, tu situación es distinta: para ti, invertir en pesos agrega riesgo cambiario. Cada persona debe pensar en la moneda en la que va a gastar.

## Un ejemplo de rebalanceo cambiario

Si Diego decide tener 30 % de su cartera en dólares y, tras un año de dólar caro, esa parte sube a 38 %, al rebalancear vendería una parte de lo que está en dólares (caro) para comprar lo que está en pesos. Si el dólar se abarata y la parte baja a 24 %, haría lo contrario. Así, sin adivinar, compra dólares baratos y vende dólares caros de forma disciplinada.`,
  clave: "Rendimiento en pesos = (1 + rendimiento en dólares) × (TC final ÷ TC inicial) − 1. Si el peso se fortalece, tu ganancia en pesos baja; si se debilita, sube. El dólar es un **riesgo** y también una **diversificación** (suele subir en crisis). Considera los **costos de cambiar** y define un porcentaje objetivo en lugar de adivinar el tipo de cambio.",
  mx: "El tipo de cambio de referencia (**FIX**) lo publica **Banxico** cada día hábil. Los valores del **SIC** se compran en pesos, con el tipo de cambio implícito en su precio local. Verifica el tipo de cambio y los costos que aplica tu intermediario. {{v:2026|banxico}}",
  ej: { p: "Diego invierte $40,000 en un ETF del SIC cuando el dólar está en $20.00. Un año después el ETF sube 6 % en dólares y el dólar está en $18.40.",
    pasos: ["Dólares equivalentes al inicio: 40,000 ÷ 20 = 2,000 USD.", "Valor en dólares al final: 2,000 × 1.06 = 2,120 USD.", "Valor en pesos: 2,120 × 18.40 = $39,008.", "Rendimiento en pesos: 39,008 ÷ 40,000 − 1 ≈ −2.5 %."],
    r: "Aunque el ETF ganó 6 % en dólares, Diego perdió 2.5 % en pesos por el fortalecimiento del peso." },
  real: { t: "Durante la crisis financiera de 2008 y al inicio de la pandemia en marzo de 2020, el peso mexicano se depreció con fuerza frente al dólar, lo que compensó en parte las pérdidas en pesos de los inversionistas mexicanos con activos en dólares.", f: "Banco de México, tipo de cambio FIX histórico", u: "https://www.banxico.org.mx", v: "2020" },
  err: ["Mirar solo el rendimiento en dólares y olvidar el tipo de cambio.", "Comprar dólares por miedo después de una gran depreciación.", "Ignorar el diferencial cambiario que cobra tu banco.", "Creer que invertir en dólares siempre gana en pesos."],
  act: { p: "Con la calculadora C16, calcula el rendimiento en pesos de una inversión que gana 9 % en dólares en tres escenarios de tipo de cambio: de $18 a $18, de $18 a $20 y de $18 a $16.50.", s: "Sin cambio: 9 %. De 18 a 20: 1.09 × 1.111 − 1 ≈ 21.1 %. De 18 a 16.50: 1.09 × 0.9167 − 1 ≈ −0.08 % (prácticamente cero)." },
  q: [
    ["Si el peso se fortalece frente al dólar, tu inversión en dólares medida en pesos…", ["Gana más", "Gana menos", "No cambia", "Se duplica"], 1, "Cada dólar vale menos pesos."],
    ["¿Por qué tener una parte en dólares puede diversificar?", ["Porque el dólar nunca baja", "Porque el peso suele depreciarse en las crisis", "Porque no paga impuestos", "No diversifica"], 1, "Compensa en parte las caídas locales."],
    ["Un ETF con cobertura cambiaria…", ["Elimina casi todo el efecto del tipo de cambio", "Duplica el efecto", "No tiene costos", "Solo invierte en pesos"], 0, "Usa derivados para neutralizarlo."],
    { t: "num", p: "Un activo rinde 10 % en dólares y el tipo de cambio pasa de $17 a $18.70. ¿Rendimiento en pesos?", r: 21, u: "%", tol: 0.01, e: "1.10 × (18.70 ÷ 17) − 1 = 1.10 × 1.10 − 1 = 21 %." },
    ["Comprar dólares por miedo justo después de una fuerte depreciación suele ser buena idea.", ["Verdadero", "Falso"], 1, "Es el error de comprar caro por emoción."]
  ],
  res: ["Tu rendimiento en pesos depende del activo y del tipo de cambio.", "Rend. pesos = (1 + rend. USD) × (TC final ÷ TC inicial) − 1.", "El dólar es riesgo y también diversificación.", "Cambiar pesos a dólares tiene costos.", "Define un porcentaje objetivo en lugar de adivinar el tipo de cambio."],
  g: ["tipo-cambio", "riesgo-cambiario", "sic", "diversificacion"], h: ["C16"] },

{ n: "6.10", t: "Cómo se pierde dinero en la bolsa", min: 40,
  sit: "El tío de Diego perdió la mitad de su dinero en 2008; un compañero perdió todo en una acción que quebró; otro conocido debe dinero por operar con apalancamiento. Diego quiere entender todas las formas de perder para evitarlas.",
  obj: ["Distinguir entre pérdidas temporales y permanentes.", "Identificar las principales formas de perder dinero en la bolsa.", "Proponer medidas concretas para reducir cada una."],
  exp: `## Temporal contra permanente

Lo primero es distinguir dos tipos de pérdida:

- **Temporal**: el precio baja, pero el activo conserva su capacidad de recuperarse (por ejemplo, un índice amplio en una crisis). Se vuelve **permanente** si vendes en el peor momento o si necesitas el dinero antes de que se recupere.
- **Permanente**: el valor desaparece o no vuelve (una empresa que quiebra, un fraude, una pérdida por apalancamiento que te obliga a cerrar).

Gran parte de invertir bien consiste en **aceptar las pérdidas temporales** y **evitar las permanentes**.

## Las formas más comunes de perder

### 1. Caídas del mercado
Todo el mercado baja (lecciones 1.8 y 5.6). **Cómo reducirlo**: horizonte largo, no invertir en acciones el dinero que necesitarás pronto, reparto adecuado entre acciones y renta fija.

### 2. Quiebra o deterioro de una empresa
Una empresa puede perder su negocio, endeudarse demasiado o cometer fraude, y su acción puede ir a cero (Enron, Lehman, las vivienderas mexicanas; módulo 15). **Cómo reducirlo**: diversificación entre muchas empresas, análisis de la deuda y de la calidad del negocio, no concentrarte en una sola acción.

### 3. Pagar demasiado
Una buena empresa comprada a un precio absurdo puede ser una mala inversión por muchos años (la burbuja de 2000). **Cómo reducirlo**: entender la valuación (módulo 8), desconfiar de la euforia.

### 4. Apalancamiento
Comprar con dinero prestado, usar derivados o CFDs: multiplica las pérdidas y puede obligarte a vender en el peor momento o dejarte con deuda (lección 3.7). **Cómo reducirlo**: no usar apalancamiento sin entenderlo por completo; para la mayoría, no usarlo en absoluto.

### 5. Vender en pánico y comprar en euforia
El error más humano: comprar cuando todo sube y todos hablan de la bolsa, y vender cuando cae y da miedo. Convierte pérdidas temporales en permanentes. **Cómo reducirlo**: un plan escrito, aportaciones automáticas, rebalanceo, diario de inversión (módulo 14).

### 6. Costos excesivos
Comisiones altas, operar demasiado, diferenciales amplios: no se ven de golpe, pero se acumulan (lecciones 3.5 y 6.5). **Cómo reducirlo**: productos baratos, operar poco, comparar intermediarios.

### 7. Inflación e impuestos
Un rendimiento nominal positivo puede ser negativo en términos reales (lección 6.8). **Cómo reducirlo**: medir siempre el rendimiento real después de impuestos, usar instrumentos que protejan contra la inflación.

### 8. Fraudes
Esquemas Ponzi, plataformas no autorizadas, «gurús» con rendimientos garantizados, manipulación de acciones pequeñas (lecciones 5.8 y 11.8). **Cómo reducirlo**: verificar en la CNBV y la CONDUSEF, desconfiar de las promesas.

### 9. Riesgo cambiario y de liquidez
Inversiones en otras monedas o en valores que no puedes vender cuando lo necesitas. **Cómo reducirlo**: entender la moneda de tus inversiones y tener liquidez para emergencias.

### 10. Falta de diversificación personal
Tener tu empleo, tus ahorros y tus acciones en la misma empresa o sector: si esa empresa falla, pierdes todo a la vez. **Cómo reducirlo**: no concentrar tu patrimonio en tu propio empleador.

## Una tabla para revisar tu cartera

| Riesgo | Pregunta de control |
|---|---|
| Mercado | ¿Necesitaré este dinero en menos de 5 años? |
| Empresa | ¿Alguna empresa pesa más de 10 % de mi patrimonio? |
| Precio | ¿Compré algo solo porque «estaba subiendo»? |
| Apalancamiento | ¿Debo dinero por mis inversiones? |
| Conducta | ¿Tengo un plan escrito para las caídas? |
| Costos | ¿Sé cuánto pago al año en comisiones? |
| Inflación | ¿Conozco mi rendimiento real? |
| Fraude | ¿Verifiqué que mi intermediario esté autorizado? |
| Moneda y liquidez | ¿Tengo fondo de emergencia líquido en pesos? |
| Concentración | ¿Mi empleo y mis inversiones dependen de lo mismo? |

## El objetivo

No se trata de no perder nunca: quien invierte en acciones **va a ver pérdidas temporales**, a veces grandes. El objetivo es que ninguna pérdida sea tan grande o tan permanente que te saque del juego. Como resumió Warren Buffett, la primera regla es no perder dinero, y la segunda, no olvidar la primera; una frase que, más que una regla literal, recuerda que **evitar las pérdidas permanentes** es la base de todo lo demás.

## Pérdidas y aprendizaje

Casi todos los inversionistas experimentados tienen historias de pérdidas. La diferencia está en que convirtieron esas pérdidas en reglas: «no vuelvo a usar apalancamiento», «no compro nada que no entienda», «no pongo más de 5 % en una sola acción». Si algún día pierdes dinero, escribe qué pasó, qué sabías en ese momento y qué regla te habría protegido. Ese ejercicio, que verás en el diario de inversión del módulo 14, convierte un mal momento en aprendizaje.

Y recuerda que el miedo a perder también tiene un costo: quien nunca invierte por temor a las caídas pierde, en silencio, frente a la inflación.

Invertir con prudencia es el punto medio entre ambos extremos.`,
  clave: "Distingue pérdidas **temporales** (el precio baja pero puede recuperarse) de **permanentes** (quiebra, fraude, apalancamiento, vender en pánico). Las principales formas de perder: caídas del mercado, quiebras, pagar demasiado, **apalancamiento**, **pánico y euforia**, costos, inflación, fraudes, tipo de cambio, liquidez y concentración. El objetivo es que ninguna pérdida te saque del juego.",
  mx: "En México, además de los riesgos de mercado, conviene cuidar el **riesgo de concentración** (pocas emisoras pesan mucho en el IPC), verificar intermediarios en la **CNBV** y la **CONDUSEF**, y revisar los **eventos relevantes** de las emisoras en la BMV y BIVA. {{v:2026|condusef}}",
  ej: { p: "Compara a tres inversionistas ficticios que empiezan con $100,000 antes de una caída de 40 % del mercado seguida de una recuperación de 80 % desde el mínimo.",
    pasos: ["Ana (índice diversificado, mantiene): 100,000 × 0.60 = 60,000 → × 1.80 = $108,000.", "Beto (índice, vende en el mínimo y no vuelve): se queda con $60,000.", "Carla (apalancada 2×, con $100,000 propios y $100,000 prestados): la caída de 40 % deja $120,000 de activos − $100,000 de deuda = $20,000; si la obligan a vender, se queda con $20,000.", "Mismo mercado, resultados muy distintos por la conducta y el apalancamiento."],
    r: "Ana termina con $108,000; Beto con $60,000; Carla con unos $20,000. La pérdida temporal se volvió permanente para Beto y Carla." },
  real: { t: "Warren Buffett ha repetido la idea de «la regla número 1: nunca pierdas dinero; regla número 2: nunca olvides la regla número 1», entendida como la importancia de evitar pérdidas permanentes de capital.", f: "Entrevistas y conferencias de Warren Buffett; cartas de Berkshire Hathaway", u: "https://www.berkshirehathaway.com", v: "2025" },
  err: ["Confundir pérdidas temporales con permanentes.", "Concentrar el patrimonio en una sola acción o en la empresa donde trabajas.", "Usar apalancamiento sin entenderlo.", "No tener un plan antes de las caídas."],
  act: { p: "Responde la tabla de las 10 preguntas de control para tu situación (real o imaginaria) y escribe una acción concreta para cada «no».", s: "Respuesta personal. Ejemplos de acciones: «armar fondo de emergencia de 3 meses», «reducir la acción de mi empresa a menos de 10 % de mi patrimonio», «calcular mis comisiones anuales», «verificar mi casa de bolsa en el padrón de la CNBV», «escribir mi plan para una caída de 30 %»." },
  q: [
    ["¿Qué convierte una pérdida temporal en permanente?", ["Esperar", "Vender en el peor momento o necesitar el dinero antes de la recuperación", "Diversificar", "Reinvertir dividendos"], 1, "La conducta puede volverla permanente."],
    ["¿Qué riesgo reduce más la diversificación?", ["El de que una sola empresa quiebre", "El de que todo el mercado caiga", "El de inflación", "El de comisiones"], 0, "No elimina el riesgo de mercado."],
    ["El apalancamiento puede hacerte perder más de lo que invertiste.", ["Verdadero", "Falso"], 0, "Puedes terminar debiendo dinero."],
    ["Tener tu empleo y tus inversiones en la misma empresa es…", ["Diversificación", "Concentración riesgosa", "Obligatorio", "Sin riesgo"], 1, "Si la empresa falla, pierdes todo a la vez."],
    ["¿Cuál es el objetivo principal frente a las pérdidas?", ["No ver nunca números rojos", "Que ninguna pérdida sea tan grande o permanente que te saque del juego", "Vender en cuanto baje 1 %", "Comprar con deuda para recuperar"], 1, "Evitar pérdidas permanentes."]
  ],
  res: ["Distingue pérdidas temporales de permanentes.", "Caídas, quiebras, sobreprecio, apalancamiento y pánico son las causas principales.", "Costos, inflación, fraudes, moneda y liquidez también restan.", "Cada riesgo tiene una medida de control concreta.", "El objetivo es seguir en el juego: evitar pérdidas permanentes."],
  g: ["minusvalia", "apalancamiento", "quiebra", "diversificacion", "fraude", "riesgo", "capitulacion"], h: ["S7", "S8"] }
], [
  ["Una ganancia no realizada…", ["Ya está en tu cuenta", "Existe en la valuación pero aún no vendes", "No puede cambiar", "Paga ISR mensual"], 1, "Puede cambiar con el precio."],
  { t: "num", p: "Compraste 30 acciones a $20 y 70 a $25 (sin comisiones). ¿Costo promedio?", r: 23.5, u: "$", tol: 0.001, e: "(600 + 1,750) ÷ 100 = $23.50." },
  ["Para cobrar un dividendo debes comprar…", ["Antes de la fecha ex-dividendo", "El día de pago", "Después del pago", "Cualquier día"], 0, "Desde la fecha ex-dividendo ya no hay derecho."],
  ["El día ex-dividendo el precio suele…", ["Subir el monto del dividendo", "Bajar aproximadamente el monto del dividendo", "No cambiar", "Suspenderse"], 1, "No es dinero gratis."],
  { t: "gen", g: "dividendo" },
  ["La tasa de reparto (payout) es…", ["Dividendos ÷ utilidad neta", "Dividendos ÷ precio", "Precio ÷ utilidad", "Ventas ÷ activos"], 0, "Qué parte de la utilidad se reparte."],
  { t: "gen", g: "rendimiento" },
  { t: "num", p: "Una inversión ganó 44 % en total en 4 años. ¿Rendimiento anualizado? (usa la fórmula compuesta)", r: 9.54, u: "%", tol: 0.01, e: "1.44^(1/4) − 1 ≈ 9.54 %." },
  ["Una inversión gana 20 % y luego pierde 20 %. El resultado es…", ["0 %", "−4 %", "+4 %", "−20 %"], 1, "1.20 × 0.80 = 0.96."],
  { t: "gen", g: "compuesto" },
  { t: "gen", g: "regla72" },
  ["El interés compuesto también hace crecer…", ["Solo las ganancias", "Las deudas, las comisiones y el efecto de la inflación", "Nada más", "Solo los dividendos"], 1, "Funciona en ambos sentidos."],
  { t: "gen", g: "comision" },
  ["Con una comisión mínima fija, ¿qué conviene en general?", ["Muchas compras pequeñas", "Menos compras de mayor monto", "Comprar a diario", "Vender a diario"], 1, "Se diluye el mínimo."],
  ["¿Qué impuesto se cobra sobre las comisiones en México?", ["IVA", "IEPS", "ISAN", "Ninguno"], 0, "16 % sobre la comisión."],
  { t: "gen", g: "isr" },
  ["En la regla general explicada en el curso, ¿cómo se calcula el ISR sobre ventas de acciones en bolsa mexicana?", ["10 % sobre cada venta con ganancia", "10 % sobre la ganancia neta anual (ganancias menos pérdidas)", "16 % sobre el monto vendido", "No se paga"], 1, "Verifica la regla vigente."],
  ["La retención provisional sobre intereses se calcula sobre…", ["El capital invertido", "Los intereses", "La inflación", "Las comisiones"], 0, "Con tasa fijada cada año."],
  ["El interés real es…", ["Los intereses menos el efecto de la inflación sobre el capital", "Los intereses nominales", "La tasa de Banxico", "El IVA"], 0, "Es lo que se acumula."],
  { t: "gen", g: "real" },
  ["Si tu cuenta rinde menos que la inflación, tu poder de compra…", ["Sube", "Baja", "No cambia", "Se duplica"], 1, "Rendimiento real negativo."],
  { t: "num", p: "Un ETF rinde 12 % en dólares y el dólar pasa de $20 a $18. ¿Rendimiento en pesos?", r: 0.8, u: "%", tol: 0.02, e: "1.12 × 0.9 − 1 = 0.008 = 0.8 %." },
  ["En las crisis, el peso mexicano suele…", ["Fortalecerse", "Depreciarse", "Quedarse fijo", "Desaparecer"], 1, "Por eso el dólar diversifica."],
  ["¿Qué convierte una pérdida temporal en permanente?", ["Mantener un índice diversificado", "Vender en pánico o usar apalancamiento que te obliga a cerrar", "Reinvertir dividendos", "Rebalancear"], 1, "La conducta y la deuda."],
  ["Tener casi todo tu patrimonio en acciones de la empresa donde trabajas es una buena diversificación.", ["Verdadero", "Falso"], 1, "Es concentración riesgosa."]
]);
