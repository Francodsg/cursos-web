// M4. Oferta, demanda y órdenes
registrarModulo("M4", [
{ n: "4.1", t: "Oferta y demanda: de dónde sale el precio", min: 40, e: true,
  sit: "Diego ve que la acción de Tortas del Bajío (ficticia) pasó de $42.00 a $42.35 en diez minutos, sin ninguna noticia. Se pregunta quién decide el precio de una acción y por qué cambia todo el tiempo.",
  obj: ["Explicar cómo se forma el precio de una acción a partir de la oferta y la demanda.", "Distinguir entre el precio de la última operación y el valor de la empresa.", "Identificar qué factores desplazan la oferta y la demanda de una acción."],
  exp: `## Nadie «pone» el precio

En la bolsa no hay una persona ni una oficina que decida cuánto vale una acción. El **precio** que ves en tu app es, simplemente, **el precio al que se hizo la última operación**: el último momento en que un comprador y un vendedor se pusieron de acuerdo. Si un segundo después alguien compra un poco más caro, ese será el nuevo precio.

Detrás de cada operación hay dos órdenes que coinciden:

- Una **orden de compra**: «quiero comprar 100 acciones y pago como máximo $42.30».
- Una **orden de venta**: «quiero vender 100 acciones y acepto como mínimo $42.30».

Cuando el precio máximo de un comprador alcanza el precio mínimo de un vendedor, se cierra la operación. Por eso decimos que el precio sale del **encuentro entre la oferta (quienes quieren vender) y la demanda (quienes quieren comprar)**.

## La curva de demanda y la curva de oferta

Igual que en cualquier mercado:

- **Demanda**: a precios más bajos, más personas quieren comprar (porque la acción les parece barata). A precios más altos, menos.
- **Oferta**: a precios más altos, más personas quieren vender (porque les parece una buena ganancia). A precios más bajos, menos.

El punto donde se cruzan es el **precio de equilibrio**: el precio al que la cantidad que unos quieren comprar es igual a la que otros quieren vender. En la bolsa ese equilibrio no se alcanza una vez y ya: se busca miles de veces al día, porque las órdenes cambian sin parar. Puedes verlo en el simulador **S3**.

## Qué mueve la demanda y la oferta

La demanda de una acción **aumenta** (la curva se desplaza) cuando más inversionistas quieren comprarla a cualquier precio, por ejemplo por:

- **Resultados mejores** de lo esperado (más ventas, más utilidades).
- **Noticias positivas**: un contrato grande, un nuevo producto, la compra de un competidor.
- **Baja de tasas de interés**: las acciones se vuelven más atractivas frente a los bonos.
- **Entrada de dinero** a fondos o ETFs que deben comprar esa acción.
- **Optimismo general** del mercado.

La oferta **aumenta** cuando más inversionistas quieren vender, por ejemplo por:

- **Resultados decepcionantes** o problemas de la empresa.
- **Subida de tasas** o miedo a una recesión.
- **Necesidad de liquidez**: fondos que tienen retiros, personas que necesitan su dinero.
- **Fin de un periodo de bloqueo** tras una OPI, o una emisión de acciones nuevas.
- **Pánico** generalizado.

## Expectativas, no solo hechos

Algo que sorprende a los principiantes es que el precio a veces **baja con buenas noticias** y **sube con malas**. Pasa porque el mercado se mueve con las **expectativas**: si todos esperaban que la empresa ganara 20 % más y ganó 10 % más, la noticia es «buena» pero **peor de lo esperado**, y la acción puede caer. Al revés, si esperaban una pérdida enorme y la pérdida fue pequeña, puede subir. El precio refleja lo que el mercado cree sobre el **futuro**, no solo lo que pasó.

## Movimientos sin noticias

¿Y los diez centavos de Diego sin noticia? En el día a día, muchas variaciones pequeñas se deben a que llegan órdenes de distinto tamaño en distintos momentos: un fondo que compra poco a poco, alguien que vende para pagar algo, algoritmos que reaccionan a otros mercados. Esas fluctuaciones son el **ruido** normal del mercado y, en general, no significan nada sobre el valor de la empresa.

## Precio no es lo mismo que valor

El **precio** es lo que pagas; el **valor** es lo que obtienes (una idea atribuida a Warren Buffett y de raíz en Benjamin Graham). El precio lo fija el mercado en cada momento; el valor de una empresa depende de cuánto efectivo generará en el futuro, lo cual nadie sabe con certeza. A largo plazo el precio tiende a acercarse al valor, pero a corto plazo puede alejarse mucho, por euforia o por pánico. Esa diferencia es la que buscan aprovechar los inversionistas que analizan empresas (módulos 7 y 8).

## Un ejemplo de equilibrio

Imagina que, en un momento dado, estas son las órdenes de una acción:

| Precio | Quieren comprar a ese precio o más (acumulado) | Quieren vender a ese precio o menos (acumulado) |
|---|---|---|
| $41.80 | 2,600 | 300 |
| $42.00 | 1,900 | 800 |
| $42.20 | 1,200 | 1,200 |
| $42.40 | 700 | 1,900 |
| $42.60 | 300 | 2,700 |

A $42.20, la cantidad que se quiere comprar (1,200) es igual a la que se quiere vender (1,200): ese sería el precio de equilibrio en una subasta. Si de pronto sale una buena noticia y aparecen compradores dispuestos a pagar más, la columna de compras crece en cada precio y el equilibrio se mueve hacia arriba.

## Lo que significa para Diego

Diego no necesita adivinar cada movimiento de diez centavos. Lo que sí necesita entender es que **el precio de hoy es un acuerdo momentáneo entre compradores y vendedores**, influido por expectativas y emociones, y que no siempre coincide con lo que vale la empresa. Esto le ayudará a no asustarse por cada movimiento y a no comprar solo porque «está subiendo».`,
  clave: "El **precio** de una acción es el de la **última operación**: el punto donde la **demanda** (compradores) y la **oferta** (vendedores) coinciden. Se mueve con **resultados, noticias, tasas, flujos de dinero y emociones**, y sobre todo con las **expectativas** sobre el futuro. Precio no es lo mismo que **valor**.",
  mx: "En la **BMV** y **BIVA** las órdenes de compra y venta de todos los intermediarios se juntan en sistemas electrónicos que buscan el precio de equilibrio en las **subastas** de apertura y cierre, y casan órdenes durante la sesión continua. Puedes ver precios y volúmenes en tiempo real (o con retraso) en los sitios de las bolsas y en tu app. {{v:2026|bmv}}",
  ej: { p: "En una subasta de apertura, para una acción ficticia, hay órdenes de compra: 500 a $30.10, 400 a $30.00, 600 a $29.90; y de venta: 300 a $29.90, 500 a $30.00, 700 a $30.10. ¿A qué precio se negocia más?",
    pasos: ["A $29.90: compradores dispuestos (a $29.90 o más) = 500 + 400 + 600 = 1,500; vendedores (a $29.90 o menos) = 300 → se negocian 300.", "A $30.00: compradores = 500 + 400 = 900; vendedores = 300 + 500 = 800 → se negocian 800.", "A $30.10: compradores = 500; vendedores = 300 + 500 + 700 = 1,500 → se negocian 500.", "El mayor volumen negociado (800) ocurre a $30.00."],
    r: "El precio de apertura sería $30.00, porque ahí se cruza la mayor cantidad de acciones." },
  real: { t: "Las bolsas de valores, incluidas la BMV y BIVA, usan subastas de apertura y cierre en las que el sistema calcula el precio que maximiza el número de acciones negociadas a partir de todas las órdenes acumuladas.", f: "Grupo BMV, reglamento y manual de operación del mercado de capitales", u: "https://www.bmv.com.mx", v: "2026" },
  err: ["Creer que alguien «pone» el precio de las acciones.", "Pensar que todo movimiento pequeño tiene una explicación importante.", "Confundir buena noticia con noticia mejor de lo esperado.", "Creer que el precio de hoy es el valor verdadero de la empresa."],
  act: { p: "Abre el simulador S3. Mueve primero el interés de los compradores hacia arriba y luego la prisa de los vendedores hacia arriba. Describe qué le pasa al precio en cada caso y con qué noticias reales podrían corresponder.", s: "Más interés comprador → el precio de equilibrio sube (por ejemplo, resultados mejores a lo esperado). Más prisa vendedora → baja (por ejemplo, subida de tasas o pánico). Si ambos suben a la vez, el precio puede cambiar poco pero se negocian más acciones." },
  q: [
    ["¿Qué es el precio que ves de una acción en tu app?", ["El valor real de la empresa", "El precio de la última operación", "Un precio fijado por la CNBV", "El promedio del año"], 1, "Es el último acuerdo entre comprador y vendedor."],
    ["Si muchos inversionistas quieren comprar y pocos vender, el precio tiende a…", ["Bajar", "Subir", "No cambiar", "Desaparecer"], 1, "La demanda supera a la oferta."],
    ["¿Por qué una acción puede bajar con una buena noticia?", ["Por error", "Porque la noticia fue peor de lo que se esperaba", "Porque las buenas noticias siempre bajan el precio", "Porque la bolsa estaba cerrada"], 1, "El precio se mueve con las expectativas."],
    ["El precio de una acción siempre coincide con el valor de la empresa.", ["Verdadero", "Falso"], 1, "A corto plazo puede alejarse mucho."],
    ["¿Qué tiende a aumentar la demanda de acciones en general?", ["Una subida de tasas", "Una baja de tasas de interés", "El pánico", "Una recesión"], 1, "Las acciones se vuelven más atractivas frente a los bonos."]
  ],
  res: ["El precio es el de la última operación entre un comprador y un vendedor.", "Surge del encuentro de oferta y demanda.", "Resultados, noticias, tasas, flujos y emociones desplazan oferta y demanda.", "El mercado se mueve con expectativas, no solo con hechos.", "Precio y valor no son lo mismo."],
  g: ["oferta-demanda", "precio", "valor-intrinseco", "subasta", "ask", "bid"], h: ["S3"] },

{ n: "4.2", t: "Postura de compra, postura de venta y diferencial", min: 40, e: true,
  sit: "En su app, Diego ve dos precios para la misma acción: «Compra 41.95» y «Venta 42.05». Se confunde: ¿cuál es el precio de verdad? ¿A cuál compraría él?",
  obj: ["Definir la postura de compra (bid), la postura de venta (ask) y el diferencial (spread).", "Calcular el diferencial en pesos y en porcentaje.", "Explicar por qué el diferencial es un costo y de qué depende."],
  exp: `## Dos precios al mismo tiempo

En cualquier momento, para una acción hay:

- La **mejor postura de compra** (*bid*): el **precio más alto** que algún comprador está dispuesto a pagar en ese instante.
- La **mejor postura de venta** (*ask* u *offer*): el **precio más bajo** al que algún vendedor está dispuesto a vender en ese instante.

En el ejemplo de Diego, alguien ofrece comprar a $41.95 y alguien ofrece vender a $42.05. Nadie se ha puesto de acuerdo todavía; por eso hay dos precios. El «precio» que suele mostrarse en grande es el de la **última operación**, que puede ser cualquiera de los dos o un valor cercano.

Una confusión frecuente: en muchas apps las etiquetas se ven desde el punto de vista del mercado. La columna «Compra» muestra lo que **los compradores ofrecen** (a ese precio **tú podrías vender** de inmediato), y la columna «Venta» muestra lo que **los vendedores piden** (a ese precio **tú podrías comprar** de inmediato). Por eso:

| Si quieres… | Inmediatamente al precio de… |
|---|---|
| **Comprar** ya | La mejor postura de **venta** (ask): $42.05 |
| **Vender** ya | La mejor postura de **compra** (bid): $41.95 |

## El diferencial

La diferencia entre la mejor postura de venta y la mejor postura de compra es el **diferencial** (*spread*):

diferencial = ask − bid = 42.05 − 41.95 = $0.10

En porcentaje, se suele calcular sobre el punto medio o sobre el ask:

diferencial % = 0.10 ÷ 42.05 ≈ 0.24 %

## Por qué el diferencial es un costo

Imagina que Diego compra 100 acciones de inmediato a $42.05 y, un segundo después, se arrepiente y las vende de inmediato a $41.95. Sin que el precio haya cambiado, perdió 100 × $0.10 = **$10**, más las comisiones de compra y venta. El diferencial es un **costo implícito** de operar: no aparece en tu estado de cuenta como comisión, pero lo pagas cada vez que compras o vendes «a mercado».

Para quien compra y mantiene durante años, un diferencial de 0.24 % pagado una vez es poco. Para quien compra y vende muchas veces al mes, se vuelve un costo enorme. Es una de las razones por las que operar con mucha frecuencia suele salir caro (lección 13.4).

## De qué depende el diferencial

- **Liquidez**: las acciones y ETFs muy negociados tienen diferenciales de centavos (a veces 0.01 % o menos); las acciones poco negociadas pueden tener diferenciales de 1 %, 3 % o más.
- **Tamaño de la empresa**: las grandes suelen ser más líquidas.
- **Volatilidad**: en momentos de nerviosismo, los creadores de mercado amplían el diferencial para protegerse.
- **Hora del día**: al inicio y al final de la sesión, o fuera del horario de la bolsa de origen (en el caso de valores del SIC), el diferencial puede ser mayor.
- **Precio mínimo de variación** (la «puja»): las bolsas fijan cuánto puede variar como mínimo el precio según su nivel, lo que pone un piso al diferencial.

## El punto medio

El **punto medio** entre bid y ask es (41.95 + 42.05) ÷ 2 = $42.00. Muchos lo usan como referencia del «precio justo» del momento. Comprar con una **orden limitada** en el punto medio (lección 4.5) a veces permite ahorrar parte del diferencial, aunque no garantiza que la orden se ejecute.

## Quién está del otro lado

En muchos mercados existen **creadores de mercado** (*market makers*) o **formadores de mercado**: instituciones que se comprometen a mantener posturas de compra y de venta en ciertos valores, ganando una parte del diferencial a cambio de dar liquidez. En México, la BMV y BIVA tienen figuras de formadores de mercado que algunas emisoras y ETFs contratan para mejorar su liquidez. Sin ellos, en valores poco negociados podrías no encontrar contraparte.

## El tamaño de la postura

Además del precio, cada postura tiene un **tamaño**: cuántas acciones se ofrecen a ese precio. Si la mejor postura de venta es «$42.05 por 200 acciones» y tú quieres comprar 1,000, solo 200 se ejecutarán a $42.05; las demás tendrán que comprarse a los siguientes precios, más altos. Eso lo verás en el libro de órdenes (lección 4.3).

## Lo que debe revisar Diego antes de comprar

1. ¿Cuál es el diferencial en porcentaje? Si es mayor a 0.5 % o 1 %, conviene pensar en usar una orden limitada.
2. ¿Cuántas acciones hay en la mejor postura? ¿Alcanzan para lo que quiero comprar?
3. ¿Es un buen momento del día? Evitar los primeros minutos puede reducir el diferencial en algunos valores.

## El diferencial en distintos instrumentos

Como referencia general, los ETFs más grandes del mundo y las acciones más negociadas suelen tener diferenciales de una fracción de punto porcentual muy pequeña; muchas acciones medianas, de décimas; y las acciones pequeñas o poco negociadas, de uno o varios puntos. En los bonos que se negocian fuera de bolsa y en algunos productos complejos, los diferenciales pueden ser todavía mayores y menos visibles. Por eso, al comparar dos instrumentos parecidos, el diferencial es un criterio tan importante como la comisión.`,
  clave: "La **postura de compra (bid)** es el precio más alto que ofrecen los compradores; la **postura de venta (ask)** es el precio más bajo que piden los vendedores. **Compras ya al ask y vendes ya al bid.** El **diferencial** = ask − bid es un **costo implícito** que pagas en cada operación inmediata; es mayor en valores **poco líquidos** y en momentos volátiles.",
  mx: "En México, las bolsas establecen **pujas** (variaciones mínimas de precio) según el rango de precio de cada valor, y existen **formadores de mercado** que mejoran la liquidez de algunas emisoras y ETFs. En los valores del **SIC**, el diferencial puede ampliarse cuando la bolsa de origen está cerrada. {{v:2026|bmv}}",
  ej: { p: "Una acción muy líquida tiene bid $85.10 y ask $85.12. Otra, poco negociada, tiene bid $12.40 y ask $12.70. Diego compra y vende de inmediato $10,000 de cada una (ignora comisiones).",
    pasos: ["Diferencial de la líquida: 0.02 ÷ 85.12 ≈ 0.023 %.", "Costo de ida y vuelta: ≈ 10,000 × 0.023 % ≈ $2.35.", "Diferencial de la poco líquida: 0.30 ÷ 12.70 ≈ 2.36 %.", "Costo de ida y vuelta: ≈ 10,000 × 2.36 % ≈ $236."],
    r: "Comprar y vender de inmediato cuesta unos $2 en la acción líquida y unos $236 en la poco líquida: 100 veces más." },
  real: { t: "La SEC explica en su sitio educativo Investor.gov que el diferencial entre la postura de compra y la de venta es un costo de transacción, y que suele ser más amplio en valores con poco volumen.", f: "SEC, Investor.gov, «Bid Price» y «Ask Price»", u: "https://www.investor.gov", v: "2025" },
  err: ["Confundir a qué precio se compra y a qué precio se vende de inmediato.", "Ignorar el diferencial porque no aparece como comisión.", "Comprar a mercado acciones poco líquidas con diferenciales amplios.", "Operar en los primeros minutos de la sesión sin revisar el diferencial."],
  act: { p: "Para un ETF con bid $48.30 y ask $48.36, calcula el diferencial en pesos y en porcentaje, y el punto medio. ¿A qué precio comprarías de inmediato 50 títulos y cuánto pagarías?", s: "Diferencial: $0.06 → 0.06 ÷ 48.36 ≈ 0.12 %. Punto medio: $48.33. Compra inmediata: al ask, $48.36 × 50 = $2,418, más comisión e IVA." },
  q: [
    ["Si quieres comprar de inmediato, pagas…", ["La postura de compra (bid)", "La postura de venta (ask)", "El precio de ayer", "El punto medio siempre"], 1, "Compras a lo que piden los vendedores."],
    ["¿Qué es el diferencial?", ["La comisión del broker", "La diferencia entre la mejor postura de venta y la mejor de compra", "El cambio diario del precio", "Un impuesto"], 1, "Ask − bid."],
    ["El diferencial suele ser mayor en…", ["Acciones muy negociadas", "Acciones poco negociadas", "ETFs grandes", "Bonos del gobierno muy líquidos"], 1, "Menos liquidez, diferencial más amplio."],
    ["El diferencial es un costo aunque no aparezca como comisión.", ["Verdadero", "Falso"], 0, "Es un costo implícito."],
    { t: "num", p: "Bid $20.00, ask $20.20. ¿Cuál es el diferencial como porcentaje del ask?", r: 0.99, u: "%", tol: 0.01, e: "0.20 ÷ 20.20 ≈ 0.99 %." }
  ],
  res: ["Bid: lo más alto que pagan los compradores; ask: lo más bajo que piden los vendedores.", "Compras de inmediato al ask y vendes al bid.", "El diferencial es ask − bid y es un costo implícito.", "Es mayor en valores poco líquidos y momentos volátiles.", "Una orden limitada puede ayudar a no pagar todo el diferencial."],
  g: ["bid", "ask", "diferencial", "liquidez", "profundidad"], h: ["S1", "S9"] },

{ n: "4.3", t: "El libro de órdenes", min: 45, e: true,
  sit: "En la app de Diego hay una pestaña llamada «Profundidad» con dos columnas de precios y cantidades. Él quiere comprar 1,000 acciones y se pregunta: ¿a qué precio exacto se ejecutaría su orden?",
  obj: ["Leer un libro de órdenes con sus niveles de precio y cantidades.", "Explicar la prioridad precio-tiempo con la que se casan las órdenes.", "Calcular el precio promedio de una orden grande que recorre varios niveles."],
  exp: `## Qué es el libro de órdenes

El **libro de órdenes** (también llamado **profundidad de mercado** o libro de posturas) es la lista de todas las órdenes **limitadas** de compra y venta que están esperando para una acción, ordenadas por precio. Es la «fila» del mercado.

Un libro típico se ve así (acción ficticia TORTA):

| Compradores: cantidad | Compradores: precio | Vendedores: precio | Vendedores: cantidad |
|---|---|---|---|
| 300 | 49.90 | 50.00 | 200 |
| 700 | 49.80 | 50.10 | 700 |
| 800 | 49.70 | 50.20 | 600 |
| 1,000 | 49.50 | 50.40 | 1,200 |

- Del lado de **compra**, las posturas se ordenan de **mayor a menor** precio: arriba está quien más paga.
- Del lado de **venta**, de **menor a mayor** precio: arriba está quien menos pide.
- La primera fila muestra la **mejor postura de compra** ($49.90) y la **mejor postura de venta** ($50.00); su diferencia es el diferencial ($0.10).

## Prioridad precio-tiempo

¿Qué orden se ejecuta primero? La regla general en las bolsas es la **prioridad precio-tiempo**:

1. **Precio**: tiene prioridad la orden con **mejor precio** (la compra más alta o la venta más baja).
2. **Tiempo**: entre órdenes con el mismo precio, tiene prioridad la que **llegó primero**.

En el libro de arriba, a $49.80 hay 700 acciones de compra que en realidad pueden ser varias órdenes: por ejemplo, 500 de un participante que llegó a las 9:02 y 200 de otro que llegó a las 9:05. Si llega una venta de 600 a $49.80 o menos (y ya se agotó lo de $49.90), primero se llenan las 500 de las 9:02 y después 100 de las 200 de las 9:05.

## Recorrer el libro

Cuando llega una orden que **cruza** con el otro lado, el sistema la va llenando nivel por nivel. Supón que Diego quiere **comprar 1,000 acciones a mercado** con el libro anterior:

| Nivel | Precio | Acciones que toma | Costo |
|---|---|---|---|
| 1 | $50.00 | 200 | $10,000 |
| 2 | $50.10 | 700 | $35,070 |
| 3 | $50.20 | 100 (de 600) | $5,020 |
| **Total** | | **1,000** | **$50,090** |

Precio promedio = 50,090 ÷ 1,000 = **$50.09**. Aunque la mejor postura era $50.00, una orden grande **mueve el precio** al recorrer varios niveles. A eso se le llama **impacto de mercado**. Después de la compra de Diego, la mejor postura de venta queda en $50.20 (con 500 acciones) y el último precio sube a $50.20.

## Órdenes ocultas y de iceberg

En muchos mercados existen órdenes que no muestran toda su cantidad: una **orden iceberg** muestra solo una parte (por ejemplo, 500 de 10,000) y, cuando esa parte se ejecuta, muestra la siguiente. Así, los participantes grandes evitan revelar todo lo que quieren comprar o vender. Por eso el libro que ves **no siempre muestra toda la oferta y demanda real**.

## Qué información da el libro

- **Liquidez**: cuántas acciones hay cerca del precio actual. Un libro «profundo» permite comprar o vender mucho sin mover el precio; uno «delgado», no.
- **Diferencial**: qué tan cerca están compradores y vendedores.
- **Desequilibrios momentáneos**: muchas más acciones de un lado que del otro. Hay quien intenta leer esto como señal, pero las órdenes pueden cancelarse en cualquier momento y a veces se colocan para dar una impresión falsa (lo cual, si es para manipular, está prohibido).

## El libro y la orden limitada

Cuando colocas una **orden limitada** que no cruza (por ejemplo, comprar a $49.85 cuando la mejor venta está en $50.00), tu orden **entra al libro** y espera su turno: en el nivel $49.85, detrás de quienes llegaron antes a ese precio. Solo se ejecutará si algún vendedor acepta $49.85 o menos. Es como formarte en una fila.

## Nivel 1 y nivel 2

Muchas apps muestran solo el **nivel 1** (la mejor postura de compra y de venta con su cantidad). Algunas ofrecen el **nivel 2** (varios niveles de profundidad), a veces con costo. Para un inversionista de largo plazo, el nivel 1 suele bastar, pero entender el libro completo te ayuda a no sorprenderte cuando una orden grande se ejecuta a varios precios.

## Practica

En el simulador **S1** puedes enviar órdenes de compra y venta, limitadas o a mercado, contra un libro ficticio de TORTA y ver cómo se ejecutan con la prioridad precio-tiempo, a qué precio promedio, qué parte queda esperando en el libro y qué parte se cancela si no hay contraparte.

## Un error común: la orden gigante en un libro pequeño

Imagina que Diego hereda $500,000 y decide comprarlos de golpe, con una sola orden a mercado, en una acción poco negociada cuyo libro solo tiene unas pocas miles de acciones en cada nivel. Su orden recorrería muchos niveles y podría subir el precio varios puntos porcentuales; luego, cuando el libro se recupere, el precio podría bajar de nuevo, y él habría comprado caro. Los inversionistas institucionales evitan esto dividiendo sus órdenes en partes pequeñas a lo largo del día o de varios días. Un inversionista individual con montos grandes puede hacer lo mismo con órdenes limitadas escalonadas.`,
  clave: "El **libro de órdenes** lista las órdenes limitadas que esperan: compras de **mayor a menor** precio y ventas de **menor a mayor**. Se ejecutan por **prioridad precio-tiempo**. Una orden grande **recorre varios niveles** y su precio promedio es peor que la mejor postura (**impacto de mercado**). El libro visible no siempre muestra toda la oferta (órdenes iceberg).",
  mx: "La **BMV** y **BIVA** usan libros de órdenes electrónicos con prioridad precio-tiempo. Las casas de bolsa muestran el nivel 1 en sus apps y algunas ofrecen profundidad adicional. Las reglas específicas (tipos de orden, pujas, órdenes ocultas) están en el reglamento de cada bolsa. {{v:2026|bmv}}",
  ej: { p: "Con el libro de la explicación, Diego quiere **vender 1,200 acciones a mercado**. ¿A qué precios se ejecuta y cuál es su precio promedio?",
    pasos: ["Nivel 1 de compra: 300 a $49.90 = $14,970.", "Nivel 2: 700 a $49.80 = $34,860.", "Nivel 3: quedan 200, que toma de las 800 a $49.70 = $9,940.", "Total: 300 + 700 + 200 = 1,200 acciones por $59,770.", "Precio promedio: 59,770 ÷ 1,200 ≈ $49.81."],
    r: "Diego vende a un promedio de $49.81, por debajo de la mejor postura de compra ($49.90), por el impacto de su orden." },
  real: { t: "La regla de prioridad precio-tiempo es el estándar en los libros de órdenes de las bolsas electrónicas del mundo, incluidas la NYSE, NASDAQ, la BMV y BIVA, aunque cada una tiene particularidades en sus reglamentos.", f: "Reglamentos interiores de la BMV y BIVA; documentación de NASDAQ", u: "https://www.biva.mx", v: "2026" },
  err: ["Creer que toda tu orden se ejecutará al mejor precio que ves.", "Mandar órdenes grandes a mercado en valores con libros delgados.", "Pensar que el libro visible muestra toda la oferta y demanda real.", "Interpretar cada desequilibrio del libro como una señal segura."],
  act: { p: "En el simulador S1, envía una compra limitada de 500 acciones a $50.10. Antes de enviarla, predice cuántas se ejecutan, a qué precio promedio y cuántas quedan en el libro. Luego compruébalo.", s: "Con el libro inicial: toma 200 a $50.00 y 300 de las 700 a $50.10 (primero las del participante que llegó antes). Ejecuta 500 a un promedio de (200 × 50 + 300 × 50.10) ÷ 500 = $50.06 y no queda nada en el libro." },
  q: [
    ["En el lado de venta del libro, las posturas se ordenan…", ["De mayor a menor precio", "De menor a mayor precio", "Por hora de llegada solamente", "Al azar"], 1, "Arriba está quien menos pide."],
    ["Si dos órdenes de compra tienen el mismo precio, ¿cuál se ejecuta primero?", ["La más grande", "La que llegó primero", "La del inversionista más rico", "Ninguna"], 1, "Prioridad precio-tiempo."],
    ["Una orden grande a mercado puede ejecutarse a varios precios.", ["Verdadero", "Falso"], 0, "Recorre varios niveles del libro."],
    ["¿Qué es una orden iceberg?", ["Una orden que solo muestra parte de su cantidad", "Una orden cancelada", "Una orden de bonos", "Una orden fuera de horario"], 0, "Oculta el tamaño real."],
    { t: "num", p: "Ventas en el libro: 100 a $20.00 y 300 a $20.10. Compras 250 a mercado. ¿Cuál es tu precio promedio?", r: 20.06, u: "$", tol: 0.001, e: "(100 × 20.00 + 150 × 20.10) ÷ 250 = (2,000 + 3,015) ÷ 250 = $20.06." }
  ],
  res: ["El libro muestra las órdenes limitadas que esperan, por nivel de precio.", "Compras de mayor a menor, ventas de menor a mayor.", "Se ejecutan por prioridad precio-tiempo.", "Las órdenes grandes recorren niveles y mueven el precio.", "El libro visible no siempre muestra todo (órdenes iceberg)."],
  g: ["libro-ordenes", "profundidad", "bid", "ask", "orden-limitada", "liquidez"], h: ["S1"] },

{ n: "4.4", t: "Orden a mercado", min: 35, e: true,
  sit: "Diego quiere comprar su primer ETF y la app le ofrece «Orden a mercado» o «Orden limitada». La de mercado parece más fácil: «compra ya». ¿Cuál es el truco?",
  obj: ["Explicar qué es una orden a mercado y cuándo se ejecuta.", "Identificar el riesgo de deslizamiento y de precios inesperados.", "Decidir cuándo una orden a mercado es razonable y cuándo no."],
  exp: `## Qué es una orden a mercado

Una **orden a mercado** le dice al sistema: «compra (o vende) esta cantidad **ahora mismo**, al mejor precio disponible». No pones precio. El sistema toma las mejores posturas del otro lado del libro hasta completar la cantidad.

- Si compras a mercado, pagas la mejor postura de venta (ask), y si tu orden es más grande que la cantidad disponible a ese precio, sigues con los siguientes niveles.
- Si vendes a mercado, recibes la mejor postura de compra (bid), y luego los siguientes niveles.

## Lo que garantiza y lo que no

La orden a mercado **garantiza la ejecución** (siempre que haya contraparte), pero **no garantiza el precio**. Ese es el truco. En la mayoría de los casos, con valores líquidos y órdenes pequeñas, la diferencia entre el precio que ves y el que pagas es mínima. Pero hay situaciones donde puede ser grande:

1. **Valores poco líquidos**: si la mejor venta es $12.70 por 100 acciones y la siguiente $13.20, comprar 500 a mercado puede salir mucho más caro de lo que esperabas.
2. **Momentos de mucha volatilidad**: en noticias importantes, el libro cambia en milisegundos y las posturas pueden alejarse.
3. **Apertura del mercado**: si mandas una orden a mercado antes de que abra la bolsa, se ejecuta en la subasta de apertura o al primer precio disponible, que puede ser muy distinto del cierre de ayer.
4. **Órdenes grandes**: recorren varios niveles del libro (lección 4.3).

## El deslizamiento

La diferencia entre el precio que esperabas y el precio real de ejecución se llama **deslizamiento** (*slippage*). Si ves un precio de $50.00 y tu orden a mercado se ejecuta a un promedio de $50.09, el deslizamiento fue de $0.09 por acción (0.18 %). En valores líquidos suele ser pequeño; en valores ilíquidos o momentos de pánico puede ser enorme.

## Un caso extremo

El 6 de mayo de 2010, durante el *flash crash* (lección 1.5), algunas acciones se negociaron momentáneamente a precios absurdos, de un centavo, porque el libro se vació y las órdenes de venta a mercado (y órdenes stop que se convirtieron en órdenes a mercado) tomaron lo que había. Después se anularon muchas de esas operaciones, pero el episodio mostró que una orden a mercado, en un mercado sin compradores, puede ejecutarse a precios terribles.

## Cuándo es razonable una orden a mercado

- El valor es **muy líquido** (acciones grandes, ETFs grandes) y el **diferencial es pequeño**.
- La orden es **pequeña** comparada con la cantidad disponible en las mejores posturas.
- El mercado está **abierto** y en un momento normal (no en los primeros minutos ni durante una noticia).
- Te importa **más ejecutar** que obtener el último centavo, por ejemplo si estás vendiendo para cortar una pérdida y el precio se mueve rápido.

## Cuándo conviene evitarla

- Valores con poco volumen o diferencial amplio.
- Antes de la apertura o fuera del horario de la bolsa de origen (en el SIC).
- Durante eventos de mucha volatilidad.
- Órdenes grandes en relación con la profundidad del libro.

En estos casos, una **orden limitada** (lección 4.5) te protege de pagar más (o recibir menos) de lo que estás dispuesto.

## La regla práctica para Diego

Para un inversionista de largo plazo que compra ETFs grandes una vez al mes, la diferencia entre una orden a mercado y una limitada bien puesta suele ser de centavos. Aun así, muchos inversionistas usan casi siempre **órdenes limitadas al precio de venta actual o un poco arriba**, para tener la rapidez de una orden a mercado con un tope de precio. Es una costumbre sana: te protege de las sorpresas.

## Antes de dar clic

1. Revisa el **bid**, el **ask** y el **diferencial**.
2. Revisa la **cantidad** disponible en la mejor postura.
3. Revisa la **hora**: ¿está abierto el mercado? ¿es un momento tranquilo?
4. Revisa el **total estimado** que te muestra la app, con comisión e IVA.
5. Si algo de lo anterior no te convence, usa una orden limitada.

## Órdenes a mercado y valores del SIC

Con los valores del SIC hay un detalle adicional: su precio en pesos depende del precio en la bolsa de origen y del tipo de cambio. Si los compras a mercado cuando la bolsa de origen está cerrada, la referencia de precio es menos clara y el diferencial local puede ser amplio. En esos casos, el deslizamiento puede ser mayor de lo que imaginas aunque el valor sea muy conocido en su país.

## Un ejercicio mental

Antes de enviar una orden a mercado, pregúntate: «si esta orden se ejecutara 2 % por arriba del precio que veo, ¿estaría de acuerdo?». Si la respuesta es no, usa una orden limitada con ese tope. Esta pregunta sencilla evita la mayoría de las sorpresas desagradables.`,
  clave: "Una **orden a mercado** se ejecuta de inmediato al mejor precio disponible: **garantiza la ejecución, no el precio**. El **deslizamiento** es la diferencia entre el precio esperado y el real. Es razonable en valores **líquidos**, órdenes **pequeñas** y momentos normales; conviene evitarla en valores ilíquidos, antes de la apertura, en alta volatilidad u órdenes grandes.",
  mx: "En las apps de las casas de bolsa en México, la orden a mercado suele aparecer como «a mercado» o «al mejor precio». Algunas casas de bolsa limitan o no permiten ciertas órdenes a mercado fuera de horario o en valores poco líquidos. Revisa las reglas de tu intermediario y de la bolsa. {{v:2026|bmv}}",
  ej: { p: "Una acción poco negociada muestra ventas: 100 a $12.70, 200 a $13.00 y 500 a $13.40. El último precio fue $12.65. Diego compra 600 a mercado.",
    pasos: ["Toma 100 a $12.70 = $1,270.", "Toma 200 a $13.00 = $2,600.", "Toma 300 a $13.40 = $4,020.", "Total: 600 acciones por $7,890 → promedio $13.15.", "Deslizamiento frente al último precio: 13.15 ÷ 12.65 − 1 ≈ 4 %."],
    r: "Diego paga en promedio $13.15, casi 4 % más que el último precio que vio. Con una orden limitada a $12.75 habría comprado solo 100, pero sin sorpresas." },
  real: { t: "La SEC advierte en su guía para inversionistas que una orden a mercado no garantiza un precio y que, en mercados rápidos o con poca liquidez, puede ejecutarse a un precio muy diferente del último que se vio.", f: "SEC, Investor.gov, «Types of Orders»", u: "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders", v: "2025" },
  err: ["Creer que la orden a mercado se ejecuta al precio que aparece en pantalla.", "Usar órdenes a mercado en valores con poco volumen.", "Mandar órdenes a mercado antes de la apertura.", "No revisar el total estimado con comisiones antes de confirmar."],
  act: { p: "Con el simulador S9 (app simulada), compra 20 acciones a mercado y anota el precio y el total con comisión e IVA. Luego intenta una orden limitada por debajo del precio de venta y avanza días hasta que se ejecute (o no).", s: "La orden a mercado se ejecuta al precio de venta (ask) del momento con comisión de 0.25 % más IVA. La limitada por debajo queda pendiente y solo se ejecuta si el precio baja hasta tu límite; puede no ejecutarse nunca." },
  q: [
    ["¿Qué garantiza una orden a mercado?", ["El precio", "La ejecución (si hay contraparte)", "Una ganancia", "Que no pagues comisión"], 1, "Garantiza ejecutarse, no el precio."],
    ["¿Qué es el deslizamiento?", ["Una comisión", "La diferencia entre el precio esperado y el de ejecución", "Una caída del mercado", "Un impuesto"], 1, "Slippage."],
    ["¿Cuándo conviene evitar una orden a mercado?", ["En ETFs muy líquidos", "En acciones poco negociadas con diferencial amplio", "Con órdenes pequeñas", "Nunca"], 1, "Puede ejecutarse muy lejos del último precio."],
    ["Una orden a mercado enviada antes de la apertura se ejecuta al cierre de ayer.", ["Verdadero", "Falso"], 1, "Se ejecuta en la apertura, a un precio que puede ser muy distinto."],
    ["¿Qué costumbre ayuda a evitar sorpresas?", ["Usar órdenes limitadas con un tope razonable", "Comprar siempre en la apertura", "Usar apalancamiento", "No revisar el diferencial"], 0, "Rapidez con tope de precio."]
  ],
  res: ["La orden a mercado compra o vende ya, al mejor precio disponible.", "Garantiza ejecución, no precio.", "El deslizamiento puede ser grande en valores ilíquidos o momentos volátiles.", "Evítala antes de la apertura y en órdenes grandes.", "Una orden limitada con tope razonable evita sorpresas."],
  g: ["orden-mercado", "deslizamiento", "diferencial", "liquidez", "apertura"], h: ["S1", "S2", "S9"] },

{ n: "4.5", t: "Orden limitada", min: 40, e: true,
  sit: "Diego quiere comprar acciones de Farmacias Salud Total (ficticia), que hoy cotiza a $33.40, pero cree que $32.80 sería un mejor precio. ¿Puede dejar una orden que solo se ejecute si baja a ese nivel?",
  obj: ["Explicar cómo funciona una orden limitada de compra y de venta.", "Predecir si una orden limitada se ejecuta y a qué precio.", "Reconocer las ventajas y desventajas de las órdenes limitadas."],
  exp: `## Qué es una orden limitada

Una **orden limitada** fija un **precio límite**:

- **Compra limitada**: «compra hasta X acciones pagando **como máximo** $32.80». Se ejecuta a $32.80 **o menos**.
- **Venta limitada**: «vende hasta X acciones recibiendo **como mínimo** $36.00». Se ejecuta a $36.00 **o más**.

La orden limitada **garantiza el precio** (nunca pagarás más ni recibirás menos que tu límite), pero **no garantiza la ejecución**: si el precio nunca llega a tu límite, la orden no se ejecuta.

## Qué pasa al enviarla

1. Si tu límite **cruza** con el otro lado del libro (por ejemplo, compras con límite $33.50 y hay ventas a $33.45), se ejecuta de inmediato **al mejor precio disponible, que puede ser mejor que tu límite**. No pagarás $33.50 si alguien vende a $33.45.
2. Si **no cruza** (compras con límite $32.80 y la mejor venta está en $33.45), la orden **entra al libro** y espera su turno con prioridad precio-tiempo.
3. Si se ejecuta solo una parte (porque no hay suficientes acciones a tu precio), el resto sigue esperando: es una **ejecución parcial**.
4. Si termina su **vigencia** sin ejecutarse (al final del día, en muchos casos), se cancela (lección 4.7).

## Ejemplos de uso

- **Comprar a un precio objetivo**: Diego deja una compra limitada a $32.80. Si en los próximos días la acción baja hasta ahí, compra; si no, no.
- **Vender a un precio objetivo**: Diego tiene acciones que compró a $30 y quiere venderlas si llegan a $36. Deja una venta limitada a $36.
- **Evitar el deslizamiento**: en lugar de comprar a mercado una acción poco líquida, pone un límite cercano al precio actual para no pagar de más.
- **Ahorrar parte del diferencial**: poner una compra limitada en el punto medio entre bid y ask; a veces otro participante la acepta.

## Ventajas

- **Control del precio**: nunca pagas más de lo que decidiste.
- **Protección** en valores poco líquidos y momentos volátiles.
- **Disciplina**: te obliga a decidir un precio antes, en frío, en lugar de reaccionar al momento.

## Desventajas

- **Puede no ejecutarse**: si el precio sube y nunca baja a tu límite, te quedas fuera. Es el riesgo de «perder el tren» por unos centavos.
- **Ejecuciones parciales**: puedes terminar con menos acciones de las que querías y pagar comisión por una operación pequeña (si tu casa de bolsa cobra mínimos).
- **Selección adversa**: a veces tu compra limitada se ejecuta justo porque llegó una mala noticia y el precio se desplomó a través de tu límite; compraste «barato», pero algo cambió.
- **Hay que vigilarla**: si la noticia cambia, quizá tu límite ya no tenga sentido.

## ¿Dónde poner el límite?

No hay una regla perfecta, pero hay criterios útiles:

- Si quieres **ejecutar ya con protección**: compra con límite igual o un poco arriba del ask actual (o vende con límite igual o un poco abajo del bid).
- Si quieres **comprar más barato y puedes esperar**: límite por debajo del precio actual, sabiendo que quizá no se ejecute.
- Evita límites basados en emociones («quiero recuperar lo que perdí»): el mercado no sabe a qué precio compraste.

## Orden limitada y análisis

Muchos inversionistas combinan las órdenes limitadas con su análisis: «según mi ficha fundamental, esta empresa vale unos $40 y quiero un margen de seguridad de 20 %, así que dejo una compra limitada a $32». O, en análisis técnico, ponen límites cerca de soportes y resistencias (módulo 9). En ambos casos, la orden limitada traduce un plan en una instrucción concreta.

## Practica

En el simulador **S2**, elige «Limitada», lado «Comprar» y un precio límite por debajo del precio actual. Prueba distintas trayectorias y observa: a veces se ejecuta y a veces no. Luego prueba una venta limitada por arriba del precio actual. En **S1**, observa cómo tu orden limitada que no cruza queda «formada» en el libro.

## Órdenes limitadas escalonadas

Una técnica útil cuando quieres comprar una cantidad grande, o cuando no sabes si el precio bajará, es **escalonar** varias órdenes limitadas a precios distintos. Por ejemplo, en lugar de una compra de 300 acciones a $32.80, Diego podría dejar 100 a $33.20, 100 a $32.80 y 100 a $32.40. Si el precio baja poco, compra una parte; si baja más, compra más barato el resto; si sube, al menos no se quedó completamente fuera. Hay que considerar que cada ejecución puede generar una comisión, y si tu intermediario cobra un mínimo por operación, muchas órdenes pequeñas pueden salir caras.

## Limitada y precio objetivo de venta

Una venta limitada también sirve para tener un plan de salida: si analizaste que una acción vale unos $40 y la compraste más barata, una venta limitada en ese precio ejecuta tu plan sin que tengas que vigilar el mercado y sin que la euforia del momento te haga cambiar de idea. Lo importante es que el precio salga de un análisis, no de un número redondo o de un deseo.`,
  clave: "Una **orden limitada** fija un precio máximo de compra o mínimo de venta: **garantiza el precio, no la ejecución**. Si cruza, se ejecuta al mejor precio disponible (que puede ser mejor que tu límite); si no, **espera en el libro**. Puede ejecutarse **parcialmente** o no ejecutarse nunca.",
  mx: "Las casas de bolsa en México permiten órdenes limitadas en acciones, ETFs y valores del SIC, normalmente con **vigencia** del día y, en algunos casos, de varios días. Revisa en tu app cómo se llama cada tipo de orden y su vigencia. {{v:2026|bmv}}",
  ej: { p: "Diego coloca una compra limitada de 100 acciones a $32.80. Durante tres días la acción tiene estos mínimos y máximos: día 1 ($33.10–$33.70), día 2 ($32.90–$33.40), día 3 (abre en $32.60, mínimo $32.40, máximo $33.00). Suponiendo vigencia de varios días, ¿cuándo y a qué precio se ejecuta?",
    pasos: ["Día 1: el mínimo ($33.10) no llega a $32.80 → no se ejecuta.", "Día 2: el mínimo ($32.90) tampoco llega → no se ejecuta.", "Día 3: la acción abre en $32.60, por debajo de su límite.", "Como el precio disponible ya es mejor que su límite, se ejecuta en la apertura a aproximadamente $32.60."],
    r: "Se ejecuta el día 3 a unos $32.60, mejor que su límite. (Con vigencia de un solo día, se habría cancelado el día 1.)" },
  real: { t: "La SEC explica que una orden limitada asegura que no pagarás más (o recibirás menos) que el precio indicado, pero que no hay garantía de que se ejecute si el precio no alcanza el límite.", f: "SEC, Investor.gov, «Limit Order»", u: "https://www.investor.gov/introduction-investing/investing-basics/glossary/limit-order", v: "2025" },
  err: ["Creer que una orden limitada siempre se ejecuta.", "Poner límites basados en el precio al que compraste antes, no en un análisis.", "Olvidar órdenes limitadas abiertas cuando cambia la situación de la empresa.", "Pagar comisiones mínimas por muchas ejecuciones parciales pequeñas."],
  act: { p: "En el simulador S2, prueba una compra limitada 4 % abajo del precio inicial en 5 trayectorias distintas. ¿En cuántas se ejecutó? ¿Qué te dice eso del costo de esperar un mejor precio?", s: "Depende de las trayectorias, pero normalmente se ejecuta solo en una parte de ellas. Lección: un límite más agresivo puede darte mejor precio, pero aumenta la probabilidad de quedarte sin comprar." },
  q: [
    ["Una compra limitada a $50 se ejecuta…", ["Solo a $50 exactos", "A $50 o menos", "A $50 o más", "Al cierre siempre"], 1, "Nunca pagas más que tu límite."],
    ["¿Qué garantiza una orden limitada?", ["La ejecución", "El precio límite", "La ganancia", "Que no haya comisión"], 1, "Garantiza el precio, no la ejecución."],
    ["Si compras con límite $33.50 y hay ventas a $33.45, pagas…", ["$33.50", "$33.45", "El promedio", "Nada, no se ejecuta"], 1, "Se ejecuta al mejor precio disponible."],
    ["Una orden limitada puede ejecutarse solo en parte.", ["Verdadero", "Falso"], 0, "Ejecución parcial."],
    ["¿Cuál es una desventaja de la orden limitada?", ["Puede no ejecutarse nunca", "Pagas siempre más", "No puedes cancelarla", "Es ilegal"], 0, "Si el precio no llega, te quedas fuera."]
  ],
  res: ["La orden limitada fija un precio máximo de compra o mínimo de venta.", "Garantiza el precio, no la ejecución.", "Si cruza, se ejecuta al mejor precio; si no, espera en el libro.", "Puede ejecutarse parcialmente o no ejecutarse.", "Es útil en valores ilíquidos y para seguir un plan."],
  g: ["orden-limitada", "ejecucion-parcial", "libro-ordenes", "vigencia", "margen-seguridad"], h: ["S1", "S2"] },

{ n: "4.6", t: "Stop y stop limitada", min: 45,
  sit: "Diego compró acciones de Volta Energía (ficticia) a $18.50. Le da miedo que caigan mucho mientras está en el trabajo. Alguien le recomienda «poner un stop loss en $16.50». ¿Cómo funciona y lo protege de verdad?",
  obj: ["Explicar cómo funcionan las órdenes stop y stop limitada.", "Identificar el riesgo de los huecos de precio y de que un stop limitado no se ejecute.", "Decidir de forma razonada si usar un stop y dónde colocarlo."],
  exp: `## La orden stop

Una **orden stop** (también llamada *stop loss* cuando se usa para limitar pérdidas) es una orden que **está dormida** hasta que el precio toca un nivel llamado **precio de activación** o **stop**. Cuando eso pasa, **se convierte en una orden a mercado**.

- **Stop de venta**: se coloca **por debajo** del precio actual. «Si el precio baja a $16.50, vende a mercado». Sirve para limitar pérdidas o proteger ganancias.
- **Stop de compra**: se coloca **por encima** del precio actual. «Si el precio sube a $20, compra a mercado». Se usa, por ejemplo, para comprar cuando el precio rompe una resistencia, o para cerrar una venta en corto.

## El problema: el hueco de precio

Como el stop se convierte en orden **a mercado**, **no garantiza el precio**. Normalmente, si el precio baja gradualmente, tu stop de $16.50 se ejecutará cerca de $16.50. Pero si hay un **hueco** (*gap*), puede ejecutarse mucho más abajo.

Ejemplo: Volta cierra hoy en $17.20. En la noche la empresa anuncia que no pudo refinanciar su deuda. Mañana la acción **abre directamente en $13.00**, sin haber pasado por $16.50. Tu stop se activa en la apertura y vende a mercado **cerca de $13.00**. Perdiste mucho más de lo que pensabas. El stop te sacó, pero no al precio que esperabas.

Por eso es un error decir que un stop «limita tu pérdida a X». **La limita en condiciones normales**, no en huecos ni en desplomes rápidos.

## La orden stop limitada

Para evitar vender a cualquier precio existe la **stop limitada**: al tocar el stop, se convierte en una **orden limitada** en lugar de una a mercado. Tiene dos precios:

- **Stop** (activación): $16.50.
- **Límite**: el precio mínimo al que aceptas vender, por ejemplo $16.20.

Si el precio cae gradualmente, se activa en $16.50 y vende a $16.20 o más. Pero si abre en $13.00 con un hueco, la orden se activa y queda como **venta limitada a $16.20**, que **no se ejecuta** porque nadie paga eso. Sigues con tus acciones mientras siguen cayendo, a menos que el precio vuelva a subir a $16.20.

| | Stop (a mercado) | Stop limitada |
|---|---|---|
| Se activa al tocar el stop | Sí | Sí |
| Se convierte en | Orden a mercado | Orden limitada |
| ¿Garantiza la ejecución? | Sí (si hay compradores) | No |
| ¿Garantiza el precio? | No | Sí (el límite) |
| Riesgo principal | Vender muy abajo en un hueco | Quedarte con la posición si el precio salta tu límite |

Puedes probar ambos casos en el simulador **S2**, con el botón «Trayectoria con hueco a la baja».

## Ventajas de usar stops

- **Disciplina**: decides en frío cuánto estás dispuesto a perder en una idea.
- **Protección** cuando no puedes vigilar el mercado.
- **Evitan que una pérdida pequeña se vuelva enorme** por la tentación de «esperar a que se recupere».

## Desventajas

- **Huecos**: el precio de ejecución puede ser mucho peor.
- **Ruido**: si colocas el stop muy cerca, una variación normal del precio te saca, y luego la acción se recupera. Pagas comisiones y quizá impuestos por nada.
- **Caídas relámpago**: en momentos como el *flash crash* de 2010, muchos stops se activaron a precios absurdos.
- **Para el inversionista de largo plazo diversificado**, los stops en un ETF de índice amplio pueden hacer que venda justo en los peores momentos y se pierda la recuperación.

## ¿Dónde colocar un stop?

Algunos criterios usados (ninguno es perfecto):

- **Por porcentaje**: por ejemplo, 8 % o 10 % debajo del precio de compra.
- **Por volatilidad**: más lejos en acciones más volátiles, para no salir por ruido normal.
- **Por análisis técnico**: un poco debajo de un soporte importante (módulo 9).
- **Por tamaño de posición**: decides cuánto dinero máximo quieres arriesgar y calculas cuántas acciones comprar según la distancia al stop (lección 12.9, calculadora C13).

## La lección para Diego

El stop no es un seguro perfecto: es una **regla automática** que, en condiciones normales, limita la pérdida de una idea concreta. Si Diego compra acciones individuales volátiles como Volta, un stop puede ayudarle a no quedarse atrapado en una caída grande, sabiendo que en un hueco puede vender más abajo. Si en cambio compra un ETF diversificado para 20 años, probablemente su mejor «stop» sea **la diversificación y el tamaño adecuado de su inversión**, no una orden que lo saque en cada caída.

## Stops mentales

Algunos inversionistas prefieren un «stop mental»: deciden de antemano a qué precio venderían, pero no dejan la orden en el sistema. Evita que el ruido o un hueco momentáneo los saque, pero exige mucha disciplina: el riesgo es que, cuando el precio llega, la persona se diga «esperaré un poco más». Si sabes que te cuesta cumplir tus propias reglas, una orden automática puede ser mejor.`,
  clave: "Una **orden stop** se activa al tocar un precio y se convierte en **orden a mercado**: protege en condiciones normales, pero en un **hueco** puede venderse mucho más abajo. Una **stop limitada** se convierte en **orden limitada**: protege el precio, pero puede **no ejecutarse** y dejarte con la posición. Ninguna es un seguro perfecto.",
  mx: "No todas las casas de bolsa en México ofrecen los mismos tipos de órdenes stop, ni con las mismas vigencias, y algunas los gestionan en su propio sistema en lugar de enviarlos a la bolsa. Revisa en el contrato y en tu app qué ofrece tu intermediario y cómo actúa ante huecos o suspensiones. {{v:2026|bmv}}",
  ej: { p: "Diego compró 200 acciones a $18.50 y pone un stop de venta en $16.50. Compara: (a) la acción baja poco a poco y se vende a $16.45; (b) la acción abre con un hueco en $13.00; (c) en lugar de stop, usó stop limitada con stop $16.50 y límite $16.20, y la acción abre en $13.00 y sigue cayendo a $11.",
    pasos: ["(a) Pérdida: (16.45 − 18.50) × 200 = −$410 (−11.1 %).", "(b) Pérdida: (13.00 − 18.50) × 200 = −$1,100 (−29.7 %).", "(c) La orden se activa pero no se ejecuta (nadie paga $16.20). Si la acción llega a $11: pérdida no realizada de (11 − 18.50) × 200 = −$1,500 (−40.5 %).", "Comparación: el stop protegió bien en (a), solo en parte en (b) y la stop limitada no protegió en (c)."],
    r: "El stop limita la pérdida en caídas graduales; con huecos, puede venderse mucho más abajo, y la stop limitada puede no ejecutarse." },
  real: { t: "La SEC advierte que, en mercados que se mueven rápido o con huecos, una orden stop puede ejecutarse a un precio significativamente distinto del precio de activación, y que una orden stop limitada puede no ejecutarse.", f: "SEC, Investor.gov, «Stop Order» y «Stop-Limit Order»", u: "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders", v: "2025" },
  err: ["Creer que un stop garantiza vender exactamente en el precio de activación.", "Poner el stop tan cerca que el ruido normal te saca.", "Usar stop limitada creyendo que protege en un desplome con hueco.", "Usar stops en ETFs diversificados de largo plazo y vender en cada corrección."],
  act: { p: "En el simulador S2, elige «Stop (se vuelve a mercado)», lado «Vender», stop $48 y presiona «Trayectoria con hueco a la baja». Anota el precio de ejecución. Luego elige «Stop limitada» con stop $48 y límite $47 en la misma trayectoria. ¿Qué pasa en cada caso?", s: "Con stop simple, la orden se ejecuta en la apertura posterior al hueco, por debajo de $48. Con stop limitada, la orden se activa pero, si el precio no vuelve a $47 o más, no se ejecuta y conservas las acciones mientras caen." },
  q: [
    ["Cuando se activa una orden stop, se convierte en…", ["Una orden limitada", "Una orden a mercado", "Una opción", "Un bono"], 1, "Por eso no garantiza el precio."],
    ["¿Qué riesgo tiene un stop de venta ante un hueco a la baja?", ["Que nunca se active", "Que se ejecute muy por debajo del precio de activación", "Que compre más acciones", "Ninguno"], 1, "Se vende al primer precio disponible."],
    ["Una stop limitada…", ["Garantiza ejecución", "Puede no ejecutarse si el precio salta el límite", "Es igual a una orden a mercado", "Solo sirve para comprar"], 1, "Protege el precio, no la ejecución."],
    ["Colocar el stop muy cerca del precio puede hacer que el ruido normal te saque.", ["Verdadero", "Falso"], 0, "Por eso se considera la volatilidad."],
    ["Un stop de compra se coloca…", ["Por debajo del precio actual", "Por encima del precio actual", "En el precio actual", "No existe"], 1, "Se activa si el precio sube hasta ese nivel."]
  ],
  res: ["El stop se activa al tocar un precio y se vuelve orden a mercado.", "En huecos, puede ejecutarse mucho más abajo.", "La stop limitada protege el precio pero puede no ejecutarse.", "Los stops dan disciplina, pero el ruido puede activarlos sin razón.", "Ningún stop es un seguro perfecto; la diversificación y el tamaño de posición también protegen."],
  g: ["orden-stop", "orden-stop-limitada", "hueco", "volatilidad", "tamano-posicion"], h: ["S2", "C13"] },

{ n: "4.7", t: "Vigencia y órdenes especiales", min: 35,
  sit: "Diego dejó el lunes una compra limitada y el martes ya no aparece en su app. ¿Se canceló? ¿Puede dejar una orden que dure varios días? También ve opciones como «stop móvil» y «todo o nada».",
  obj: ["Explicar las vigencias más comunes de las órdenes.", "Describir órdenes especiales como el stop móvil y las condiciones de ejecución.", "Administrar órdenes abiertas para evitar ejecuciones no deseadas."],
  exp: `## La vigencia: cuánto tiempo vive una orden

Toda orden tiene una **vigencia**: el tiempo durante el cual sigue activa si no se ejecuta. Las más comunes son:

| Vigencia | Qué significa |
|---|---|
| **Del día** | Vive solo durante la sesión de hoy; si no se ejecuta, se cancela al cierre. Es la más común. |
| **Hasta cancelar** (GTC) | Sigue activa hasta que se ejecute o la canceles (muchos intermediarios ponen un máximo, por ejemplo 30, 60 o 90 días). |
| **Hasta una fecha** | Activa hasta el día que tú elijas. |
| **Inmediata o cancelar** | Se ejecuta lo que se pueda de inmediato y el resto se cancela. |
| **Todo o nada** | Se ejecuta completa o no se ejecuta. |
| **En la apertura / en el cierre** | Participa solo en la subasta de apertura o de cierre. |

A Diego le pasó lo más común: su orden era **del día**, no se ejecutó y se canceló al cierre del lunes. Si quería que siguiera activa, tenía que elegir una vigencia más larga (si su intermediario la ofrece) o volver a colocarla cada día.

## Órdenes especiales

### Stop móvil (*trailing stop*)

Un **stop móvil** es un stop de venta que **sube** automáticamente cuando el precio sube, manteniendo una distancia fija (en pesos o en porcentaje), pero **no baja** cuando el precio baja.

Ejemplo: Diego compra a $100 con un stop móvil de 10 %. El stop empieza en $90. Si el precio sube a $120, el stop sube a $108. Si después el precio baja a $115, el stop sigue en $108. Si baja hasta $108, se activa y vende (a mercado). Así protege parte de la ganancia sin tener que mover el stop a mano. Tiene los mismos riesgos de huecos que cualquier stop.

### Orden con cantidad oculta (iceberg)

Muestra al mercado solo una parte de la cantidad total (lección 4.3). La usan sobre todo inversionistas institucionales.

### Órdenes condicionales o combinadas

Algunas plataformas permiten combinar órdenes: por ejemplo, una **orden con objetivo y stop** («si compro, deja una venta limitada en $120 y un stop en $90; si se ejecuta una, cancela la otra»). Se conocen a veces como órdenes OCO (*one cancels the other*).

## Sesiones extendidas y el SIC

En Estados Unidos existen sesiones antes de la apertura y después del cierre, con menos liquidez y diferenciales más amplios. En México, cuando compras un valor del **SIC** fuera del horario de su bolsa de origen, la liquidez local puede ser baja y los precios moverse con menos referencia. En esos momentos, usar órdenes limitadas es especialmente importante.

## Administrar tus órdenes abiertas

Un error frecuente es **olvidar órdenes abiertas** con vigencia larga. Imagina que Diego dejó una compra limitada a $32 con vigencia de 60 días en Farmacias Salud Total. Tres semanas después, la empresa anuncia un problema grave, la acción se desploma a $25 y su orden **se ejecuta automáticamente a $32 o menos**, aunque él ya no habría querido comprar con la nueva información. Por eso:

1. Revisa tus **órdenes abiertas** con frecuencia (en la app suele haber una sección «Órdenes» o «Pendientes»).
2. **Cancela** las que ya no tengan sentido después de una noticia importante.
3. Ten cuidado con las órdenes «hasta cancelar» cerca de eventos corporativos (resultados trimestrales, asambleas).
4. Recuerda que los **splits** y **dividendos** pueden afectar tus órdenes abiertas: algunos intermediarios las ajustan o las cancelan.

## Modificar y cancelar

Mientras una orden no se ejecute, normalmente puedes **modificarla** (cambiar precio o cantidad) o **cancelarla**. Al modificar el precio, en muchos sistemas **pierdes tu lugar en la fila** del libro y vuelves a formarte al final de tu nuevo nivel de precio. Si una orden se ejecutó parcialmente, solo puedes cancelar la parte pendiente.

## Lo práctico

Para un inversionista que compra ETFs una vez al mes, lo más sencillo es: orden **limitada**, vigencia **del día**, precio límite cercano al ask, y revisar al final del día si se ejecutó. Las órdenes especiales son herramientas útiles, pero cada una agrega reglas que hay que entender, y no todas están disponibles en todos los intermediarios.

## Órdenes y eventos corporativos

Cuando una empresa paga un dividendo, hace un split o tiene otro evento corporativo, el precio de la acción cambia de forma mecánica. Por ejemplo, el día ex-dividendo el precio suele abrir más abajo, aproximadamente por el monto del dividendo. Una orden limitada de compra o un stop de venta que estaban cerca del precio podrían ejecutarse solo por ese ajuste. Por eso muchos intermediarios cancelan o ajustan órdenes abiertas en esas fechas, y conviene revisar tus órdenes antes de un evento conocido.

## Cancelar también es decidir

Cancelar una orden no es un fracaso: significa que tu información o tu plan cambiaron. Lo que no conviene es cancelar y volver a poner órdenes una y otra vez persiguiendo el precio, porque así terminas comprando más caro por impaciencia.`,
  clave: "La **vigencia** dice cuánto vive una orden: **del día** (la más común), **hasta cancelar**, hasta una fecha, inmediata o cancelar, todo o nada. El **stop móvil** sube con el precio y protege ganancias. Revisa y **cancela** órdenes abiertas que ya no tengan sentido: pueden ejecutarse después de una mala noticia.",
  mx: "Las vigencias disponibles dependen de tu **casa de bolsa** y de las reglas de la bolsa; algunas solo permiten órdenes del día en ciertos valores. Los tipos especiales (stop móvil, OCO) no siempre están disponibles. Consulta el contrato y la sección de ayuda de tu intermediario. {{v:2026|bmv}}",
  ej: { p: "Diego compra a $50 con un stop móvil de 8 %. El precio va: $54, $60, $57, $63, $58. ¿Dónde está el stop en cada momento y se activa?",
    pasos: ["Inicio: stop = 50 × 0.92 = $46.00.", "$54: nuevo máximo → stop = 54 × 0.92 = $49.68.", "$60: nuevo máximo → stop = $55.20. $57: no es máximo → stop sigue en $55.20.", "$63: nuevo máximo → stop = 63 × 0.92 = $57.96.", "$58: no baja a $57.96 → no se activa (por 4 centavos)."],
    r: "El stop terminó en $57.96; si el precio baja a ese nivel, vendería con una ganancia aproximada de 16 %, salvo huecos." },
  real: { t: "La FINRA y la SEC explican en sus guías para inversionistas que las órdenes «good-til-canceled» pueden permanecer activas por largos periodos y ejecutarse cuando las condiciones del mercado ya cambiaron, por lo que recomiendan revisarlas periódicamente.", f: "FINRA, «Understanding Order Types»", u: "https://www.finra.org/investors/insights/order-types", v: "2025" },
  err: ["Creer que una orden del día sigue activa al día siguiente.", "Olvidar órdenes «hasta cancelar» que se ejecutan después de una mala noticia.", "Usar órdenes especiales sin entender sus reglas.", "No revisar si una orden se ejecutó parcialmente."],
  act: { p: "Calcula dónde quedaría un stop móvil de 10 % para una acción comprada a $80 que llega a $95, baja a $90 y luego sube a $100. ¿A qué precio se activaría?", s: "Inicio $72; en $95 → $85.50; en $90 sigue en $85.50; en $100 → $90. Se activaría si el precio baja a $90." },
  q: [
    ["¿Qué pasa con una orden del día que no se ejecuta?", ["Sigue activa un mes", "Se cancela al cierre de la sesión", "Se ejecuta al día siguiente", "Se convierte en orden a mercado"], 1, "Su vigencia es solo la sesión."],
    ["Un stop móvil de venta…", ["Baja cuando el precio baja", "Sube cuando el precio sube y no baja", "Es fijo", "Solo sirve para comprar"], 1, "Protege ganancias acumuladas."],
    ["Una orden «todo o nada»…", ["Se ejecuta completa o no se ejecuta", "Se ejecuta en partes", "No tiene precio", "Dura para siempre"], 0, "No acepta ejecución parcial."],
    ["Una orden «hasta cancelar» olvidada puede ejecutarse después de una mala noticia.", ["Verdadero", "Falso"], 0, "Por eso hay que revisarlas."],
    ["Al modificar el precio de una orden en el libro, normalmente…", ["Conservas tu lugar", "Pierdes tu lugar en la fila", "Se ejecuta de inmediato", "Se cancela la cuenta"], 1, "Vuelves a formarte en el nuevo nivel."]
  ],
  res: ["Toda orden tiene vigencia; la más común es del día.", "Hay órdenes hasta cancelar, hasta una fecha, inmediatas o todo o nada.", "El stop móvil sube con el precio y protege ganancias.", "Revisa y cancela órdenes abiertas tras noticias importantes.", "Modificar una orden puede hacerte perder tu lugar en la fila."],
  g: ["vigencia", "stop-movil", "orden-limitada", "orden-stop", "ejecucion-parcial"], h: ["S2"] },

{ n: "4.8", t: "La sesión de remates", min: 40,
  sit: "Diego quiere comprar a las 7:00 de la mañana antes de entrar al trabajo, y su app dice «mercado cerrado». A la hora de la comida ve que una acción está «suspendida». ¿Cuál es el horario de la bolsa y qué significan las suspensiones?",
  obj: ["Describir las fases de una sesión de la bolsa mexicana: subasta de apertura, negociación continua y subasta de cierre.", "Explicar las suspensiones y subastas por volatilidad.", "Entender qué pasa con las órdenes fuera de horario y en días inhábiles."],
  exp: `## El horario de la bolsa

La bolsa no opera las 24 horas. En México, la negociación de acciones en la **BMV** y **BIVA** se realiza en días hábiles, en un horario que, de forma general, abarca aproximadamente de las **8:30 a las 15:00, hora del centro de México**, con algunas fases antes y después. Como los mercados de Estados Unidos cambian de horario en verano e invierno y México ya no aplica el horario de verano en la mayor parte del país, **el horario mexicano se ajusta en ciertas épocas del año** para seguir alineado con Nueva York. Por eso es indispensable verificar el horario vigente en los sitios oficiales. {{v:2026|bmv}}

## Las fases de una sesión

Aunque los detalles cambian según la bolsa y el reglamento vigente, una sesión típica tiene estas fases:

1. **Pre-apertura y subasta de apertura**: durante un periodo antes del inicio, los participantes envían órdenes que **no se ejecutan** de inmediato; se acumulan. Al terminar, el sistema calcula el **precio de apertura**: el que permite negociar la **mayor cantidad** de acciones con las órdenes acumuladas (como viste en la lección 4.1).
2. **Negociación continua**: las órdenes se casan de inmediato con prioridad precio-tiempo. Es la mayor parte del día.
3. **Subasta de cierre**: al final, las órdenes se acumulan de nuevo y se calcula un **precio de cierre** único. Este precio es importante: lo usan los fondos para valuar sus carteras y los índices para su cálculo diario.
4. **Después del cierre**: en algunos casos hay periodos para registrar ciertas operaciones al precio de cierre, pero ya no hay negociación continua normal.

## ¿Por qué subastas al abrir y cerrar?

Durante la noche se acumulan noticias (resultados, eventos en otros países). Si el mercado abriera directamente con negociación continua, los primeros segundos serían caóticos. La subasta permite **concentrar la liquidez** y encontrar un precio que refleje todas las órdenes. Al cierre, la subasta reduce la posibilidad de que una sola orden de último momento manipule el precio de cierre.

## Suspensiones y subastas por volatilidad

Para evitar movimientos desordenados, las bolsas tienen mecanismos de protección:

- **Subastas por volatilidad**: si el precio de una acción se mueve más allá de ciertos porcentajes en poco tiempo, su negociación continua se **pausa** y se realiza una subasta breve para que los participantes revisen la información y el precio se forme con más órdenes. Los porcentajes y tiempos los fija el reglamento de cada bolsa. {{v:2026|bmv}}
- **Suspensión por evento relevante**: si una empresa va a publicar información importante (una fusión, por ejemplo) o hay información que circula sin aclarar, la bolsa puede **suspender** la cotización hasta que la empresa informe al mercado.
- **Suspensión por incumplimiento**: si una emisora no entrega su información financiera a tiempo u otros requisitos, puede ser suspendida, a veces por mucho tiempo. Mientras está suspendida, **no puedes vender** sus acciones en la bolsa.
- **Interrupciones generales**: en Estados Unidos existen los llamados *circuit breakers* de mercado completo, que detienen toda la negociación si el S&P 500 cae ciertos porcentajes en un día (por ejemplo, en marzo de 2020 se activaron varias veces).

## Órdenes fuera de horario

Si Diego envía una orden a las 7:00, pueden pasar dos cosas según su intermediario:

- La orden **se guarda** y se envía a la bolsa al empezar la pre-apertura, para participar en la subasta de apertura.
- La orden **se rechaza** y debe enviarla en horario.

Si la orden es **a mercado** y entra en la apertura, su precio puede ser muy distinto del cierre anterior. Por eso, fuera de horario conviene usar **órdenes limitadas**.

## Días inhábiles

La bolsa no opera en fines de semana ni en días festivos oficiales. Además, cuando la bolsa de Estados Unidos cierra (por ejemplo, en un festivo estadounidense) y la mexicana abre, los valores del **SIC** pueden tener muy poca negociación local. Las bolsas publican un **calendario** con los días inhábiles del año.

## El SIC y los horarios

Los valores del SIC se negocian en el horario de la bolsa mexicana, pero su precio de referencia viene de su bolsa de origen. Cuando ambas están abiertas, el precio local sigue de cerca al de origen ajustado por tipo de cambio. Cuando la de origen está cerrada, el precio local puede moverse menos o con diferenciales más amplios.

## Lo práctico para Diego

- Puede dejar sus órdenes **limitadas** preparadas antes de la apertura si su intermediario lo permite.
- Debe evitar órdenes a mercado en la apertura y en momentos de suspensión.
- Si una acción que tiene está **suspendida**, no podrá venderla hasta que se reanude la cotización: es otra razón para no concentrar mucho dinero en una sola empresa.

## El precio de cierre y los fondos

Como los fondos de inversión y muchos índices usan el precio de cierre para calcular su valor diario, la subasta de cierre suele concentrar mucho volumen, especialmente en los días en que los índices cambian su composición o se rebalancean. En esos días, las órdenes de grandes fondos pueden mover el precio de cierre de algunas acciones más de lo normal.`,
  clave: "Una sesión tiene **subasta de apertura** (se acumulan órdenes y se fija un precio único), **negociación continua** y **subasta de cierre**. Las bolsas aplican **subastas por volatilidad** y **suspensiones** por eventos relevantes o incumplimientos; mientras una acción está suspendida, no puedes venderla. El horario en México se ajusta para seguir a Nueva York: **verifícalo**.",
  mx: "La **BMV** y **BIVA** publican su **horario de operación**, su **calendario de días inhábiles** y sus reglas de **suspensión y subastas por volatilidad**. Revisa también si tu casa de bolsa acepta órdenes fuera de horario y cómo las maneja. {{v:2026|bmv}}",
  ej: { p: "Una acción cerró ayer en $40. En la noche la empresa anuncia malos resultados. En la subasta de apertura hay muchas ventas y pocas compras, y el sistema fija la apertura en $35. Diego había dejado una venta a mercado y su vecina una venta limitada a $38.",
    pasos: ["Precio de apertura: $35 (caída de 12.5 % respecto al cierre).", "La orden a mercado de Diego se ejecuta en la subasta a $35.", "La venta limitada a $38 de su vecina no se ejecuta en la apertura, porque $35 es menor que su límite.", "Si durante el día el precio sube a $38, la vecina vende; si no, conserva sus acciones."],
    r: "Diego vende a $35 seguro; la vecina solo venderá si el precio vuelve a $38. Cada orden tiene su costo: precio o ejecución." },
  real: { t: "En marzo de 2020, al inicio de la pandemia, los mecanismos de interrupción general del mercado de Estados Unidos (circuit breakers) se activaron en varias sesiones cuando el S&P 500 cayó más de 7 % poco después de la apertura, deteniendo la negociación durante 15 minutos.", f: "NYSE y SEC, información sobre market-wide circuit breakers (2020)", u: "https://www.nyse.com", v: "2020" },
  err: ["Mandar órdenes a mercado antes de la apertura sin pensar en un posible hueco.", "Creer que siempre podrás vender una acción cuando quieras: puede estar suspendida.", "No revisar el calendario de días inhábiles y los cambios de horario.", "Comprar valores del SIC cuando su bolsa de origen está cerrada sin usar órdenes limitadas."],
  act: { p: "Entra al sitio de la BMV o BIVA y anota: el horario vigente de la sesión de acciones, si hay subastas de apertura y cierre, y tres días inhábiles del año en curso.", s: "La respuesta depende de la fecha de consulta. Debes encontrar un horario aproximado de 8:30 a 15:00 hora del centro (con posibles ajustes estacionales), la existencia de subastas y días inhábiles como el 1 de enero, el primer lunes de febrero o el 25 de diciembre, según el calendario oficial." },
  q: [
    ["¿Qué ocurre en la subasta de apertura?", ["Se ejecutan las órdenes una por una al llegar", "Se acumulan órdenes y se fija un precio que maximiza lo negociado", "La bolsa está cerrada", "Solo operan bonos"], 1, "Se busca el precio que cruza la mayor cantidad."],
    ["¿Para qué sirven las subastas por volatilidad?", ["Para cobrar comisiones", "Para pausar movimientos bruscos y que el precio se forme con más órdenes", "Para cerrar la bolsa", "Para pagar dividendos"], 1, "Ordenan el mercado en momentos de movimientos fuertes."],
    ["Mientras una acción está suspendida, puedes venderla en la bolsa.", ["Verdadero", "Falso"], 1, "No hay negociación."],
    ["¿Por qué el horario de la bolsa mexicana cambia en ciertas épocas?", ["Por los días festivos", "Para seguir alineado con el horario de Nueva York", "Por el clima", "No cambia nunca"], 1, "EE. UU. cambia de horario en verano."],
    ["Fuera de horario, ¿qué tipo de orden conviene más?", ["A mercado", "Limitada", "Stop", "Ninguna"], 1, "Protege contra precios de apertura inesperados."]
  ],
  res: ["La sesión tiene subasta de apertura, negociación continua y subasta de cierre.", "El precio de cierre se usa para valuar fondos e índices.", "Hay subastas por volatilidad y suspensiones; una acción suspendida no se puede vender.", "El horario mexicano se ajusta para seguir a Nueva York: verifícalo.", "Fuera de horario, usa órdenes limitadas."],
  g: ["sesion-remates", "subasta", "suspension", "apertura", "cierre", "sic"], h: [] },

{ n: "4.9", t: "Después de comprar: liquidación y custodia", min: 35,
  sit: "Diego compró acciones el lunes, pero su app dice que el dinero «se liquida» el martes. También se pregunta: si su casa de bolsa quiebra, ¿pierde sus acciones?",
  obj: ["Explicar qué es la liquidación de una operación y el plazo T+1.", "Describir cómo se custodian los valores en México.", "Entender qué protege y qué no protege al inversionista si su intermediario tiene problemas."],
  exp: `## Ejecutar no es lo mismo que liquidar

Cuando tu orden se **ejecuta**, compras o vendes con un precio y una cantidad acordados. Pero la entrega real de las acciones y del dinero, la **liquidación**, ocurre después:

- **Día T**: día de la operación (la ejecución).
- **Liquidación**: día en que el comprador recibe las acciones y el vendedor recibe el dinero.

Durante muchos años el plazo estándar en México y Estados Unidos fue **T+2** (dos días hábiles después). En **mayo de 2024**, Estados Unidos, Canadá y México pasaron a **T+1** para acciones: la liquidación ocurre **un día hábil** después de la operación. {{v:2026|indeval}}

Así que si Diego compra el lunes, las acciones y el dinero se intercambian el martes. Su app puede mostrar las acciones desde el lunes, pero con la marca de «por liquidar».

## Qué implica la liquidación

- **Dinero disponible**: si vendes el lunes, el dinero se liquida el martes; algunos intermediarios no te dejan **retirarlo** hasta entonces, aunque sí podrías usarlo para comprar otra cosa.
- **Dividendos y fecha ex-dividendo**: para tener derecho a un dividendo debes ser dueño en la **fecha de registro**; con liquidación T+1, la fecha ex-dividendo suele coincidir con la de registro o estar a un día de ella. Por eso importa saber cuándo se liquida tu compra (lección 6.2).
- **Días inhábiles**: los plazos se cuentan en días hábiles; un viernes, la liquidación pasa al lunes (o al siguiente día hábil).
- **CETES y deuda**: los valores de deuda gubernamental tienen sus propios plazos de liquidación, a veces el mismo día.

## La cadena de custodia en México

¿Dónde están las acciones de Diego? No en un papel ni en su celular. Están **desmaterializadas**: son registros electrónicos.

1. **Indeval** (Institución para el Depósito de Valores) es el **depósito central**: tiene registradas todas las acciones y bonos de la bolsa, en cuentas a nombre de cada **intermediario** (casa de bolsa o banco).
2. Cada **intermediario** lleva su propio registro de **qué parte de esas acciones pertenece a cada cliente**.
3. La **contraparte central** (la Contraparte Central de Valores, en el Grupo BMV) se interpone entre compradores y vendedores en las operaciones de acciones para garantizar que se cumplan, aunque una de las partes falle.

## ¿Qué pasa si quiebra mi casa de bolsa?

Este es un punto clave y muchas veces mal entendido:

- Los **valores de los clientes** que la casa de bolsa tiene en custodia **no son de la casa de bolsa**: la ley obliga a mantenerlos **separados** de su propio patrimonio. Si la casa de bolsa quiebra, esos valores deben traspasarse a otro intermediario y seguir siendo de sus dueños.
- Lo que sí puede estar en riesgo son el **efectivo** que no esté invertido y situaciones de **fraude** o mal manejo (por ejemplo, si la institución usó indebidamente los valores de clientes).
- El **IPAB** protege depósitos bancarios hasta un límite, pero **no** protege las inversiones en valores ni el saldo en casas de bolsa.

Por eso, además de verificar que tu intermediario esté **autorizado y supervisado por la CNBV**, conviene:

- Revisar que tu **estado de cuenta** muestre tus valores a tu nombre.
- No dejar mucho **efectivo** sin invertir si no lo necesitas.
- Desconfiar de cualquier intermediario que te pida depositar en cuentas personales o que no te entregue estados de cuenta claros.

## Intermediarios extranjeros

Si inviertes a través de un intermediario de otro país, la custodia y la protección dependen de las leyes de ese país. En Estados Unidos, por ejemplo, existe la **SIPC**, que protege a los clientes de corredores miembros hasta cierto monto en caso de quiebra del corredor (no contra pérdidas de mercado). Para un mexicano, reclamar en otro país es más complicado (lección 11.3).

## El estado de cuenta

Tu intermediario debe entregarte periódicamente un **estado de cuenta** con:

- Tus **posiciones** (valores y cantidades) y su valuación.
- Tus **movimientos** (compras, ventas, dividendos, intereses, depósitos, retiros).
- Las **comisiones** cobradas y su **IVA**.
- Las **retenciones** de impuestos.

Revisarlo cada mes es una costumbre importante: es tu prueba de lo que tienes y la forma de detectar errores o cobros indebidos. Al final del año, también recibirás una **constancia fiscal** (lección 6.6).

## Resumen del recorrido completo

Clic en la app → el intermediario valida tu saldo → la orden va a la bolsa → se ejecuta en el libro de órdenes → la contraparte central la garantiza → Indeval liquida en T+1 → tu intermediario registra los valores a tu nombre → aparece en tu estado de cuenta.

## Qué hacer si encuentras un problema

Si en tu estado de cuenta no aparecen tus valores, ves movimientos que no reconoces o tu intermediario no te deja retirar tu dinero sin explicación, actúa rápido: guarda todos tus documentos, presenta una reclamación por escrito ante la unidad especializada de atención a usuarios del intermediario y, si no te resuelven, acude a la CONDUSEF. Si sospechas de un fraude, verifica de inmediato en el padrón de la CNBV si la institución está autorizada.`,
  clave: "**Ejecutar** es acordar la operación; **liquidar** es entregar acciones y dinero. En México y EE. UU. las acciones se liquidan en **T+1** desde mayo de 2024. Los valores están **desmaterializados** en **Indeval**, en cuentas de cada intermediario, que registra lo de cada cliente. Los valores de los clientes deben estar **separados** del patrimonio del intermediario; el **IPAB no protege** inversiones en valores.",
  mx: "**Indeval** custodia y liquida; la **Contraparte Central de Valores** garantiza las operaciones de acciones; la **CNBV** supervisa a los intermediarios. Revisa tu estado de cuenta mensual y verifica que tu intermediario esté autorizado en el padrón de la CNBV. {{v:2026|indeval}}",
  ej: { p: "Diego vende acciones el jueves por $8,000 (ya con comisión e IVA descontados) y quiere usar el dinero para pagar algo el viernes. El viernes es día hábil. ¿Cuándo tiene el dinero liquidado? ¿Y si el viernes fuera día festivo?",
    pasos: ["Operación: jueves (día T).", "Liquidación T+1: el siguiente día hábil, el viernes.", "El viernes tiene el dinero liquidado y, según su intermediario, podría transferirlo ese día.", "Si el viernes fuera inhábil, la liquidación pasaría al lunes."],
    r: "Con T+1, el dinero se liquida el viernes; si el viernes es festivo, el lunes. Conviene no vender a última hora si necesitas el dinero de inmediato." },
  real: { t: "En mayo de 2024, los mercados de valores de Estados Unidos, Canadá y México redujeron el ciclo de liquidación de las operaciones con acciones de T+2 a T+1, para disminuir riesgos y mantener la coordinación entre mercados.", f: "SEC (regla de liquidación T+1) y Grupo BMV / Indeval, comunicados de 2024", u: "https://www.sec.gov", v: "2024" },
  err: ["Creer que el dinero de una venta está disponible para retirar en el mismo instante.", "Pensar que si quiebra tu casa de bolsa pierdes automáticamente tus acciones.", "Creer que el IPAB protege tus inversiones en bolsa.", "No revisar el estado de cuenta mensual."],
  act: { p: "Revisa (o imagina) un estado de cuenta de casa de bolsa e identifica cinco secciones que debería tener. ¿Qué harías si ves una comisión que no reconoces?", s: "Posiciones y valuación; movimientos; comisiones e IVA; retenciones de impuestos; saldo en efectivo. Si ves un cobro que no reconoces, primero lo aclaras con la unidad de atención de tu intermediario y, si no se resuelve, presentas una queja ante la CONDUSEF." },
  q: [
    ["¿Qué significa T+1?", ["Que se paga una comisión extra", "Que la liquidación ocurre un día hábil después de la operación", "Que la orden dura un día", "Que el precio sube 1 %"], 1, "Plazo de liquidación de acciones desde 2024."],
    ["¿Dónde están registradas las acciones en México?", ["En papel en tu casa", "En Indeval, en cuentas de los intermediarios", "En el SAT", "En la CNBV"], 1, "Están desmaterializadas."],
    ["Si tu casa de bolsa quiebra, los valores de los clientes deben estar separados de su patrimonio.", ["Verdadero", "Falso"], 0, "La ley obliga a mantenerlos separados."],
    ["¿Qué institución garantiza que las operaciones de acciones se cumplan aunque una parte falle?", ["La contraparte central", "El IPAB", "El SAT", "La AMIB"], 0, "Se interpone entre compradores y vendedores."],
    ["El IPAB protege tus inversiones en acciones.", ["Verdadero", "Falso"], 1, "Solo protege depósitos bancarios hasta un límite."]
  ],
  res: ["Ejecutar es acordar; liquidar es entregar valores y dinero.", "Las acciones se liquidan en T+1 desde 2024 (verifica).", "Los valores están en Indeval a nombre del intermediario, que registra lo de cada cliente.", "Los valores de clientes deben estar separados del patrimonio del intermediario.", "Revisa tu estado de cuenta y verifica que tu intermediario esté autorizado."],
  g: ["liquidacion", "t-1", "indeval", "custodia", "estado-cuenta", "ipab", "contraparte"], h: ["S9"] }
], [
  ["El precio que muestra tu app es…", ["El valor real", "El de la última operación", "Un precio oficial del gobierno", "El promedio del mes"], 1, "Último acuerdo entre comprador y vendedor."],
  ["Si hay más compradores que vendedores a un precio, el precio tiende a…", ["Subir", "Bajar", "Quedar igual", "Desaparecer"], 0, "La demanda supera la oferta."],
  ["Una acción puede bajar con una buena noticia si…", ["La noticia fue peor de lo esperado", "La bolsa cerró", "Pagó dividendos", "Hubo un split"], 0, "Importan las expectativas."],
  ["Si quieres comprar de inmediato, pagas…", ["El bid", "El ask", "El cierre de ayer", "El punto medio"], 1, "Lo que piden los vendedores."],
  { t: "num", p: "Bid $15.20 y ask $15.26. ¿Cuál es el diferencial en pesos?", r: 0.06, u: "$", tol: 0.001, e: "15.26 − 15.20 = $0.06." },
  ["En el libro de órdenes, las compras se ordenan…", ["De menor a mayor precio", "De mayor a menor precio", "Al azar", "Por tamaño"], 1, "Arriba está quien más paga."],
  ["A igual precio, tiene prioridad la orden que…", ["Es más grande", "Llegó primero", "Es de un fondo", "Es a mercado"], 1, "Prioridad precio-tiempo."],
  { t: "num", p: "Ventas en el libro: 200 a $10.00 y 300 a $10.20. Compras 400 a mercado. ¿Precio promedio?", r: 10.10, u: "$", tol: 0.001, e: "(200 × 10 + 200 × 10.20) ÷ 400 = $10.10." },
  ["Una orden a mercado garantiza…", ["El precio", "La ejecución si hay contraparte", "Una ganancia", "Cero comisiones"], 1, "No garantiza el precio."],
  ["El deslizamiento es…", ["Una comisión", "La diferencia entre el precio esperado y el de ejecución", "Un impuesto", "Un tipo de bono"], 1, "Slippage."],
  ["Una compra limitada a $25 se ejecuta a…", ["$25 o más", "$25 o menos", "Exactamente $25", "Cualquier precio"], 1, "Nunca pagas más que tu límite."],
  ["Una orden limitada garantiza la ejecución.", ["Verdadero", "Falso"], 1, "Garantiza el precio, no la ejecución."],
  ["Al activarse, una orden stop se convierte en…", ["Orden a mercado", "Orden limitada", "Opción", "Bono"], 0, "Por eso, con huecos, puede venderse más abajo."],
  ["¿Qué riesgo tiene una stop limitada en un desplome con hueco?", ["Que venda demasiado barato", "Que no se ejecute y conserves la posición", "Que compre más", "Ninguno"], 1, "El precio puede saltar el límite."],
  ["Un stop móvil de venta…", ["Sube con el precio y no baja", "Baja con el precio", "Es fijo", "Solo existe en bonos"], 0, "Protege ganancias."],
  ["Una orden del día que no se ejecuta…", ["Se cancela al cierre", "Dura un mes", "Se ejecuta mañana", "Se vuelve a mercado"], 0, "Vigencia de una sesión."],
  ["¿Qué fija la subasta de apertura?", ["Un precio que maximiza las acciones negociadas", "La comisión del día", "El dividendo", "La tasa de Banxico"], 0, "Con las órdenes acumuladas."],
  ["Mientras una acción está suspendida no se puede negociar en la bolsa.", ["Verdadero", "Falso"], 0, "Por eso no conviene concentrarse en una sola."],
  ["Desde mayo de 2024 las acciones en México se liquidan en…", ["T+0", "T+1", "T+2", "T+3"], 1, "Un día hábil después (verifica)."],
  ["¿Quién custodia los valores en México?", ["Indeval", "IPAB", "SAT", "AMIB"], 0, "Depósito central de valores."],
  ["Si tu casa de bolsa quiebra, el IPAB te devuelve el valor de tus acciones.", ["Verdadero", "Falso"], 1, "El IPAB no cubre valores; deben estar separados y traspasarse."]
]);
