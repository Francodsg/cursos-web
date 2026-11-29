// M5. Precio, liquidez, volatilidad e índices
registrarModulo("M5", [
{ n: "5.1", t: "Precio y valor de mercado", min: 40, e: true,
  sit: "Diego compara dos acciones ficticias: NubeSoft a $120 y Telecom Conecta a $14. «NubeSoft es mucho más cara, así que debe ser una empresa más grande», piensa. ¿Tiene razón?",
  obj: ["Calcular el valor de mercado de una empresa.", "Distinguir el precio por acción del tamaño de la empresa.", "Calcular el valor de la empresa (incluyendo deuda neta) y explicar para qué sirve."],
  exp: `## El precio por acción engaña

El **precio por acción** solo dice cuánto cuesta **una** acción. No dice cuánto vale la empresa completa, porque cada empresa tiene un número distinto de acciones. Una empresa puede tener 300 millones de acciones a $120 y otra 6,000 millones a $14.

Para saber cuánto vale en bolsa la empresa completa se calcula el **valor de mercado** (también llamado capitalización bursátil):

valor de mercado = precio por acción × número de acciones en circulación

Con los datos ficticios de la Bolsa Escuela:

| Empresa | Precio | Acciones (millones) | Valor de mercado (millones) |
|---|---|---|---|
| NubeSoft México | $120 | 300 | $36,000 |
| Telecom Conecta | $14 | 6,000 | $84,000 |

Telecom Conecta vale en bolsa **más del doble** que NubeSoft, aunque su acción cueste casi nueve veces menos. Diego estaba equivocado.

## Qué significa el valor de mercado

El valor de mercado es lo que, según el precio de hoy, costaría comprar **todas** las acciones de la empresa. Es la opinión colectiva del mercado, en ese momento, sobre cuánto valen los dueños de la empresa. Cambia cada vez que cambia el precio: si la acción de Telecom sube 10 %, su valor de mercado sube 10 %, es decir, $8,400 millones, aunque la empresa no haya cambiado en nada ese día.

## Grandes, medianas y pequeñas

Las empresas suelen clasificarse por su valor de mercado:

- **Gran capitalización**: las más grandes del mercado; en Estados Unidos, decenas o cientos de miles de millones de dólares.
- **Mediana capitalización**.
- **Pequeña y micro capitalización**: empresas chicas, normalmente más volátiles y menos líquidas.

Los límites exactos dependen del mercado y del proveedor de índices. En México, por el tamaño del mercado, una «gran» empresa local puede ser mediana en términos globales.

## Acciones en circulación y flotación

No todas las acciones de una empresa se negocian. Muchas están en manos del **accionista de control** o de otros que no las venden. La parte que sí está disponible para el público se llama **flotación** (*free float*). Los índices modernos ponderan a las empresas por su **valor de mercado ajustado por flotación**: si una familia tiene el 60 % y no lo vende, solo el 40 % cuenta para el índice. Esto importa porque una empresa con poca flotación puede tener poca liquidez aunque sea grande.

## Valor de mercado no es lo mismo que valor de la empresa

Si quisieras comprar **todo el negocio**, no solo pagarías las acciones: también te harías cargo de su **deuda**, y te quedarías con su **efectivo**. Por eso los analistas usan el **valor de la empresa** (*enterprise value*):

valor de la empresa = valor de mercado + deuda − efectivo

(La diferencia entre deuda y efectivo es la **deuda neta**.)

| Empresa ficticia | Valor de mercado | Deuda | Efectivo | Valor de la empresa |
|---|---|---|---|---|
| NubeSoft | 36,000 | 200 | 3,200 | 33,000 |
| Telecom Conecta | 84,000 | 50,000 | 8,000 | 126,000 |

NubeSoft tiene más efectivo que deuda, así que el negocio completo «cuesta» menos que sus acciones. Telecom tiene mucha deuda: comprar el negocio completo cuesta bastante más que sus acciones. Este valor se usa en múltiplos como **VE/EBITDA** (lección 8.3), que permiten comparar empresas con niveles de deuda distintos.

## ¿Precio alto o bajo?

Ni el precio por acción ni el valor de mercado dicen, por sí solos, si una acción está **cara o barata**. Para eso hay que comparar el valor con lo que la empresa **gana**, **vende** o **genera en efectivo**: eso son los múltiplos y la valuación del módulo 8. Una empresa de $36,000 millones puede ser cara si gana poco, y una de $84,000 millones puede ser barata si gana mucho.

## Ejemplos que confunden

- **Splits**: tras un split de 10 × 1, el precio por acción baja a la décima parte, pero el valor de mercado no cambia.
- **Recompras**: si la empresa recompra acciones, el número de acciones baja; si el precio no cambia, el valor de mercado baja en la cantidad de efectivo que salió de la empresa.
- **Emisiones**: si la empresa emite acciones nuevas, el número sube y el valor de mercado aumenta con el dinero que entró (si el precio se mantiene).

## Por qué importa a Diego

Saber calcular el valor de mercado le permite a Diego dejar de comparar precios por acción, entender por qué una empresa pesa más que otra en un índice (lección 5.5) y empezar a hacerse la pregunta correcta: **¿cuánto vale todo el negocio y cuánto gana?**

## Valor de mercado de todo el mercado

Si sumas el valor de mercado de todas las empresas que cotizan en una bolsa, obtienes el tamaño de ese mercado. Comparar esa suma con el tamaño de la economía del país (su producto interno bruto) da una idea de qué tan desarrollado está su mercado de valores. En Estados Unidos, el valor de las empresas listadas es mayor que todo lo que produce su economía en un año; en México es una fracción mucho menor, lo cual refleja que muchas empresas mexicanas grandes no cotizan.`,
  clave: "**Valor de mercado = precio × acciones en circulación**: lo que valen en bolsa todas las acciones. **Valor de la empresa = valor de mercado + deuda − efectivo**: lo que costaría todo el negocio. El precio por acción, solo, no dice si una empresa es grande, ni si está cara o barata.",
  mx: "En los sitios de la **BMV** y **BIVA** y en los reportes de las emisoras encontrarás el número de acciones en circulación de cada empresa. Muchas empresas mexicanas tienen un **accionista de control** y poca flotación, lo que reduce su liquidez y su peso en los índices. {{v:2026|bmv}}",
  ej: { p: "Aguas Purificadas Manantial (ficticia) tiene 250 millones de acciones a $75, deuda de $2,000 millones y efectivo de $800 millones.",
    pasos: ["Valor de mercado: 75 × 250 = $18,750 millones.", "Deuda neta: 2,000 − 800 = $1,200 millones.", "Valor de la empresa: 18,750 + 1,200 = $19,950 millones.", "Si la acción sube 4 %, el valor de mercado sube 18,750 × 0.04 = $750 millones."],
    r: "Valor de mercado $18,750 millones; valor de la empresa $19,950 millones." },
  real: { t: "Las empresas más grandes del mundo por valor de mercado han llegado a superar los 3 billones de dólares, mientras que el valor de todas las emisoras de la BMV juntas es mucho menor. Los rankings cambian todos los días con los precios.", f: "World Federation of Exchanges y reportes de mercado", u: "https://www.world-exchanges.org", v: "2025" },
  err: ["Creer que una acción de precio alto es de una empresa grande.", "Pensar que un precio por acción bajo significa que la acción está barata.", "Olvidar la deuda al comparar el tamaño de dos negocios.", "Confundir valor de mercado con el valor real de la empresa."],
  act: { p: "Con la calculadora C12, calcula el valor de mercado y el valor de la empresa de Volta Energía (ficticia): precio $18.50, 1,500 millones de acciones, deuda $9,500 millones, efectivo $900 millones.", s: "Valor de mercado: 18.50 × 1,500 = $27,750 millones. Deuda neta: 9,500 − 900 = $8,600 millones. Valor de la empresa: $36,350 millones. Su deuda pesa casi un tercio del valor de mercado." },
  q: [
    ["¿Cómo se calcula el valor de mercado?", ["Precio × acciones en circulación", "Utilidad × 10", "Activos − pasivos", "Precio ÷ acciones"], 0, "Es lo que valen en bolsa todas las acciones."],
    ["Una acción de $500 siempre es de una empresa más grande que una de $50.", ["Verdadero", "Falso"], 1, "Depende del número de acciones."],
    ["¿Qué agrega el valor de la empresa al valor de mercado?", ["Los dividendos", "La deuda neta (deuda − efectivo)", "Los impuestos", "Nada"], 1, "Es lo que costaría todo el negocio."],
    ["Tras un split de 2 × 1, el valor de mercado…", ["Se duplica", "Se reduce a la mitad", "No cambia", "Desaparece"], 2, "Más acciones a la mitad de precio."],
    { t: "gen", g: "valorMercado" }
  ],
  res: ["El precio por acción no indica el tamaño de una empresa.", "Valor de mercado = precio × acciones en circulación.", "Valor de la empresa = valor de mercado + deuda − efectivo.", "Los índices ponderan por valor de mercado ajustado por flotación.", "Para saber si es cara o barata, compara con lo que gana."],
  g: ["valor-mercado", "valor-empresa", "deuda-neta", "accionista-control", "precio"], h: ["C12"] },

{ n: "5.2", t: "Liquidez", min: 40, e: true,
  sit: "Diego encuentra una acción mexicana poco conocida que «está muy barata». Al intentar vender una pequeña cantidad de prueba, nadie compra en horas. ¿Qué pasó?",
  obj: ["Definir liquidez y explicar cómo se mide.", "Interpretar el índice de bursatilidad y el volumen.", "Reconocer el riesgo de liquidez y cómo reducirlo."],
  exp: `## Qué es la liquidez

La **liquidez** de un valor es la facilidad con la que puedes **comprarlo o venderlo rápido, en la cantidad que quieres y sin mover mucho su precio**. Una acción muy líquida se puede vender en segundos casi al precio que ves. Una poco líquida puede tardar horas o días, o exigir que bajes mucho el precio para encontrar comprador.

Diego encontró una acción **ilíquida**: pocas personas la negocian, el libro de órdenes está casi vacío y nadie está dispuesto a comprar al precio que él pide.

## Cómo se mide

Hay varias señales de liquidez:

| Medida | Qué indica | Más líquido si… |
|---|---|---|
| **Volumen** | Cuántas acciones se negocian al día | Es alto |
| **Importe negociado** | Cuánto dinero se negocia al día (volumen × precio) | Es alto |
| **Número de operaciones** | Cuántas operaciones distintas hay | Son muchas |
| **Diferencial** | Distancia entre bid y ask | Es pequeño |
| **Profundidad** | Cuántas acciones hay cerca del precio | Es grande |
| **Días sin operación** | Cuántos días no se negoció | Son pocos o ninguno |

## El índice de bursatilidad en México

La **BMV** calcula un **índice de bursatilidad** para las emisoras, que combina indicadores como el importe negociado, el número de operaciones y la rotación de las acciones. Con él clasifica a las emisoras en categorías como **alta, media, baja y mínima bursatilidad**. Es una guía útil para saber, antes de comprar, qué tan fácil será negociar una acción. {{v:2026|bmv}}

En general, las empresas que forman el **S&P/BMV IPC** son las más bursátiles del país. Muchas otras emisoras se negocian muy poco.

## El riesgo de liquidez

El **riesgo de liquidez** es la posibilidad de que **no puedas vender cuando lo necesitas**, o de que solo puedas hacerlo a un precio mucho peor. Aparece en:

- **Acciones pequeñas o poco negociadas.**
- **Bonos corporativos** que se negocian poco.
- **Fondos con liquidez limitada** (semanal, mensual).
- **Momentos de pánico**: incluso valores normalmente líquidos pueden volverse difíciles de vender a buen precio cuando todos quieren salir al mismo tiempo. En la crisis de 2008, varios instrumentos de deuda que parecían líquidos dejaron de negociarse.
- **Suspensiones**: si la bolsa suspende una acción, no hay liquidez en absoluto.

## La trampa de lo «barato»

Una acción ilíquida puede parecer barata, pero:

1. El **último precio** puede ser de hace días y no reflejar lo que realmente pagaría alguien hoy.
2. Al comprar, puedes **subir el precio** tú mismo por falta de vendedores.
3. Al vender, puedes **tener que bajarlo** mucho.
4. El **diferencial** amplio te cuesta en cada operación.

A veces una acción está barata **precisamente** porque nadie la quiere o no hay información sobre ella. Los profesionales suelen exigir un «descuento por iliquidez» para comprar valores poco negociados.

## Liquidez y tamaño de tu orden

La liquidez es relativa al tamaño de lo que quieres hacer. Comprar $5,000 de una acción mediana puede no mover nada; comprar $5 millones de la misma acción puede mover mucho el precio. Una regla práctica que usan algunos profesionales es que su orden no supere un pequeño porcentaje del volumen diario promedio.

## ¿La liquidez es siempre buena?

Para el inversionista, más liquidez significa menos costos y más flexibilidad. Pero la posibilidad de vender en cualquier segundo también tiene un lado oscuro: facilita las **decisiones impulsivas**. Muchas personas venden en pánico precisamente porque pueden hacerlo con un clic. Un inmueble no tiene precio diario y nadie lo vende el día que cae la bolsa; un ETF sí. La liquidez es una herramienta: úsala con un plan.

## Cómo reducir el riesgo de liquidez

- Revisa el **volumen** y el **diferencial** antes de comprar.
- Prefiere emisoras de **alta bursatilidad** y ETFs grandes.
- Usa **órdenes limitadas** en valores menos líquidos.
- No inviertas en instrumentos con liquidez limitada el dinero que podrías necesitar pronto.
- Mantén tu **fondo de emergencia** en instrumentos de liquidez diaria y bajo riesgo.

## La liquidez de tu propio patrimonio

La liquidez no es solo una característica de cada valor: también lo es de tu patrimonio completo. Si casi todo lo que tienes es una casa, un terreno o un negocio, tienes un patrimonio poco líquido: en una emergencia no podrías convertirlo en efectivo rápido sin malbaratarlo. Por eso se recomienda tener siempre una parte en instrumentos líquidos, aunque rindan menos. Esa parte es tu colchón para no verte obligado a vender lo demás en mal momento.

## Liquidez de los ETFs

Un ETF puede tener poco volumen en la bolsa y aun así ser razonablemente líquido, porque los participantes autorizados pueden crear o cancelar títulos según la liquidez de las acciones que contiene. Aun así, para el inversionista lo que cuenta es el diferencial y la profundidad que ve en su pantalla: en ETFs con poco volumen local, conviene usar órdenes limitadas.`,
  clave: "La **liquidez** es la facilidad de comprar o vender rápido, en la cantidad deseada y sin mover mucho el precio. Se mide con **volumen, importe negociado, diferencial y profundidad**; en México, con el **índice de bursatilidad** de la BMV. El **riesgo de liquidez** es no poder vender cuando lo necesitas, o hacerlo a un precio mucho peor.",
  mx: "La **BMV** publica el índice y la clasificación de **bursatilidad** de sus emisoras. Muchas emisoras fuera del IPC tienen bursatilidad baja o mínima. En los valores del **SIC**, la liquidez local puede ser menor que en su bolsa de origen. {{v:2026|bmv}}",
  ej: { p: "Dos acciones ficticias: A negocia en promedio 2 millones de acciones al día a $40 con diferencial de $0.02; B negocia 3,000 acciones al día a $40 con diferencial de $0.80. Diego quiere vender 5,000 acciones.",
    pasos: ["Importe diario de A: 2,000,000 × 40 = $80 millones; el de B: 3,000 × 40 = $120,000.", "La orden de Diego (5,000 acciones = $200,000) es 0.25 % del volumen diario de A, pero 167 % del de B.", "Diferencial de A: 0.02 ÷ 40 = 0.05 %; de B: 0.80 ÷ 40 = 2 %.", "En A, vende casi al precio; en B, necesitaría varios días o bajar mucho el precio."],
    r: "La misma orden es insignificante en A y enorme en B: la liquidez depende del tamaño de tu operación." },
  real: { t: "La BMV calcula un índice de bursatilidad para clasificar a las emisoras según su nivel de negociación. En la crisis financiera de 2008, mercados enteros de instrumentos respaldados por hipotecas dejaron prácticamente de negociarse, lo que mostró que la liquidez puede desaparecer en momentos de estrés.", f: "BMV, índice de bursatilidad; Fondo Monetario Internacional, Global Financial Stability Report (2008)", u: "https://www.bmv.com.mx", v: "2026" },
  err: ["Comprar una acción ilíquida porque «está barata» sin revisar volumen ni diferencial.", "Creer que el último precio de una acción poco negociada es lo que te pagarán hoy.", "Invertir en instrumentos de liquidez limitada el dinero que podrías necesitar pronto.", "Vender por impulso solo porque es fácil hacerlo."],
  act: { p: "Elige dos emisoras de la BMV (una del IPC y otra que no lo sea) y compara su volumen promedio, su diferencial y su clasificación de bursatilidad.", s: "Normalmente la del IPC tendrá volumen mucho mayor, diferencial menor y bursatilidad alta; la otra, menor volumen, diferencial más amplio y bursatilidad media, baja o mínima. Verifica los datos actuales en la BMV o en tu app." },
  q: [
    ["¿Qué es la liquidez de un valor?", ["Su rendimiento", "La facilidad de comprarlo o venderlo rápido sin mover mucho su precio", "Su dividendo", "Su riesgo de crédito"], 1, "Rapidez, cantidad y precio."],
    ["¿Qué indica un diferencial amplio?", ["Mucha liquidez", "Poca liquidez", "Alta rentabilidad", "Bajo riesgo"], 1, "Compradores y vendedores lejos entre sí."],
    ["¿Qué calcula la BMV para clasificar a sus emisoras por negociación?", ["El IPC", "El índice de bursatilidad", "El INPC", "La UDI"], 1, "Alta, media, baja y mínima."],
    ["Un valor normalmente líquido puede volverse difícil de vender en un pánico.", ["Verdadero", "Falso"], 0, "La liquidez puede desaparecer cuando todos quieren salir."],
    ["¿Dónde conviene tener el fondo de emergencia?", ["En acciones de bursatilidad mínima", "En instrumentos de liquidez diaria y bajo riesgo", "En un fondo con liquidez mensual", "En FIBRAs"], 1, "Debes poder usarlo de inmediato."]
  ],
  res: ["Liquidez es comprar o vender rápido, en cantidad, sin mover mucho el precio.", "Se mide con volumen, importe, diferencial y profundidad.", "La BMV clasifica emisoras por bursatilidad.", "El riesgo de liquidez crece en valores pequeños y en momentos de pánico.", "Lo «barato» e ilíquido puede salir caro al vender."],
  g: ["liquidez", "bursatilidad", "volumen", "diferencial", "profundidad"], h: ["S1"] },

{ n: "5.3", t: "Volatilidad", min: 45, e: true,
  sit: "En un mes, el ETF de Diego subió 3 %, bajó 5 %, subió 4 % y bajó 2 %. Su prima, que tiene CETES, nunca vio un número rojo. Diego se pregunta: ¿qué tan normal es este «sube y baja» y cómo se mide?",
  obj: ["Definir la volatilidad y explicar su relación con el riesgo.", "Calcular rendimientos periódicos y su desviación estándar.", "Anualizar la volatilidad e interpretar rangos típicos."],
  exp: `## Qué es la volatilidad

La **volatilidad** mide **qué tanto suben y bajan los precios** alrededor de su promedio. Una inversión muy volátil tiene movimientos grandes en ambas direcciones; una poco volátil se mueve poco. Los CETES de la prima de Diego casi no varían; su ETF de acciones, sí.

La volatilidad no dice si una inversión va a ganar o perder: dice **cuánta incertidumbre** hay en el camino. Por eso se usa como una de las medidas de riesgo más comunes, aunque no la única.

## Paso 1: rendimientos periódicos

Para medir la volatilidad no se usan los precios directamente, sino sus **rendimientos** de un periodo a otro:

rendimiento = precio de hoy ÷ precio anterior − 1

Si una acción pasa de $100 a $102, el rendimiento es +2 %; si luego pasa a $99, es 99 ÷ 102 − 1 = −2.94 %.

## Paso 2: la desviación estándar

La **desviación estándar** mide qué tanto se alejan, en promedio, los rendimientos de su media:

1. Calcula la **media** de los rendimientos.
2. A cada rendimiento réstale la media y eleva el resultado al cuadrado.
3. Suma esos cuadrados y divide entre (número de rendimientos − 1).
4. Saca la raíz cuadrada.

Con los rendimientos mensuales de Diego (+3 %, −5 %, +4 %, −2 %):

| Mes | Rendimiento | Diferencia con la media (0 %) | Al cuadrado |
|---|---|---|---|
| 1 | +3 % | 3 | 9 |
| 2 | −5 % | −5 | 25 |
| 3 | +4 % | 4 | 16 |
| 4 | −2 % | −2 | 4 |

Media = (3 − 5 + 4 − 2) ÷ 4 = 0 %. Suma de cuadrados = 54. Varianza = 54 ÷ 3 = 18. Desviación estándar = √18 ≈ **4.24 % mensual**.

Con la calculadora **C11** puedes hacerlo con cualquier serie de precios.

## Paso 3: anualizar

Para comparar volatilidades medidas con datos de distinta frecuencia, se **anualizan** multiplicando por la raíz cuadrada del número de periodos en un año:

- Datos diarios: × √252 (días hábiles aproximados) ≈ × 15.9
- Datos semanales: × √52 ≈ × 7.2
- Datos mensuales: × √12 ≈ × 3.46

La volatilidad anual del ETF de Diego sería ≈ 4.24 × 3.46 ≈ **14.7 %**. (Con solo cuatro meses es una estimación muy pobre; se necesitan muchos más datos.)

## ¿Cómo se interpreta?

Una forma aproximada (que supone rendimientos con distribución «normal», algo que los mercados reales no cumplen del todo) es:

- En unos **2 de cada 3 años**, el rendimiento quedaría dentro de ± 1 desviación estándar alrededor de su promedio.
- En unos **19 de cada 20 años**, dentro de ± 2 desviaciones.

Si un índice tiene un rendimiento esperado de 8 % y volatilidad de 16 %, en un año «típico» podría rendir entre −8 % y +24 %, y en años menos frecuentes entre −24 % y +40 %. Y los mercados reales tienen **colas gruesas**: las caídas extremas pasan más seguido de lo que predice la curva normal (como en 1987, 2008 o 2020).

## Rangos típicos aproximados

| Instrumento | Volatilidad anual aproximada |
|---|---|
| CETES cortos | Muy baja (casi cero en precio) |
| Bonos del gobierno de largo plazo | Media (varía según el periodo) |
| Índice amplio de acciones de EE. UU. | Alrededor de 15 % a 20 % en promedio histórico |
| Índices de mercados emergentes | Algo mayor |
| Acciones individuales | Frecuentemente 25 % a 50 % o más |
| Acciones pequeñas o especulativas | Puede superar 60 % |

Estos rangos cambian según el periodo y deben tomarse solo como referencia. {{v:2025}}

## El índice del miedo

En Estados Unidos, el **VIX** (calculado por la bolsa de opciones Cboe) mide la **volatilidad esperada** del S&P 500 para los siguientes 30 días, a partir de los precios de las opciones. Se le llama «índice del miedo»: suele subir mucho en las caídas del mercado (en 2008 y en marzo de 2020 alcanzó niveles extremos) y bajar en épocas tranquilas.

## Volatilidad no es todo el riesgo

La volatilidad es útil, pero tiene límites:

- No distingue subidas de bajadas (a nadie le preocupa una subida fuerte).
- No mide el riesgo de **pérdida permanente** (una empresa que quiebra).
- Un instrumento puede parecer estable y tener riesgos ocultos (de crédito o de liquidez) que aparecen de golpe.
- Para quien invierte a largo plazo, la volatilidad de un año importa menos que el riesgo de no alcanzar su meta.

## Lo que significa para Diego

El sube y baja de su ETF es **normal**. La pregunta importante no es cómo eliminarlo, sino si Diego puede **tolerarlo** emocional y financieramente sin vender en el peor momento. Por eso el horizonte y el perfil de riesgo (módulo 12) son tan importantes.`,
  clave: "La **volatilidad** mide cuánto se alejan los rendimientos de su promedio; se calcula con la **desviación estándar** de los rendimientos periódicos y se **anualiza** multiplicando por √(periodos por año): √252 diario, √52 semanal, √12 mensual. Es una medida de **incertidumbre**, no de pérdida segura, y no capta todos los riesgos.",
  mx: "Puedes estimar la volatilidad de cualquier acción o ETF de la BMV, BIVA o el SIC con sus precios históricos y la calculadora **C11**. En México no hay un índice de volatilidad tan seguido como el VIX, pero el comportamiento del **S&P/BMV IPC** y del tipo de cambio en momentos de estrés suele reflejar el nerviosismo global.",
  ej: { p: "Una acción tiene estos cierres semanales: $50, $52, $49, $51, $54. Calcula su volatilidad semanal y anual.",
    pasos: ["Rendimientos: 52/50 − 1 = 4.00 %; 49/52 − 1 = −5.77 %; 51/49 − 1 = 4.08 %; 54/51 − 1 = 5.88 %.", "Media: (4.00 − 5.77 + 4.08 + 5.88) ÷ 4 ≈ 2.05 %.", "Diferencias al cuadrado: 3.80; 61.13; 4.12; 14.67 → suma ≈ 83.72.", "Varianza: 83.72 ÷ 3 ≈ 27.91; desviación ≈ 5.28 % semanal.", "Anual: 5.28 × √52 ≈ 5.28 × 7.21 ≈ 38.1 %."],
    r: "Volatilidad ≈ 5.3 % semanal ≈ 38 % anual: típica de una acción individual bastante volátil (con pocos datos, es solo una estimación)." },
  real: { t: "El índice VIX de Cboe, que mide la volatilidad esperada del S&P 500, alcanzó niveles extremos en octubre-noviembre de 2008 y en marzo de 2020, cuando superó 80 puntos al cierre en algunas sesiones, frente a niveles típicos de entre 12 y 20 en épocas tranquilas.", f: "Cboe Global Markets, datos históricos del VIX", u: "https://www.cboe.com/tradable_products/vix/", v: "2025" },
  err: ["Creer que volatilidad baja significa ausencia de riesgo.", "Calcular la volatilidad con muy pocos datos y confiar en ella.", "Olvidar que las caídas extremas ocurren más seguido de lo que predice la curva normal.", "Elegir inversiones solo por su volatilidad, sin pensar en el horizonte."],
  act: { p: "Con la calculadora C11, calcula la volatilidad anual de estos precios diarios ficticios: 100 101 99 100 102 101 103 102 104.", s: "Los rendimientos diarios rondan ±1 % a 2 %; la desviación diaria resulta de alrededor de 1.5 % y la anual (× √252) cerca de 24 %. Verifica el número exacto en la calculadora." },
  q: [
    ["¿Qué mide la volatilidad?", ["El dividendo", "Cuánto se alejan los rendimientos de su promedio", "El precio por acción", "La comisión"], 1, "Mide la dispersión de los rendimientos."],
    ["Para anualizar una volatilidad mensual se multiplica por…", ["12", "√12", "252", "√252"], 1, "Raíz cuadrada del número de periodos."],
    ["El VIX mide…", ["La inflación de EE. UU.", "La volatilidad esperada del S&P 500", "El volumen del NASDAQ", "El precio del petróleo"], 1, "Se le llama índice del miedo."],
    ["Una volatilidad baja garantiza que no habrá pérdidas.", ["Verdadero", "Falso"], 1, "No capta riesgos ocultos ni eventos extremos."],
    { t: "num", p: "Una volatilidad diaria es de 1 %. ¿Cuál es su volatilidad anual aproximada (usa √252 ≈ 15.87)?", r: 15.87, u: "%", tol: 0.01, e: "1 × √252 ≈ 15.87 %." }
  ],
  res: ["La volatilidad mide el sube y baja de los rendimientos.", "Se calcula con la desviación estándar de rendimientos periódicos.", "Se anualiza con √252, √52 o √12.", "Los índices amplios suelen ser menos volátiles que las acciones individuales.", "No mide todo el riesgo; importan el horizonte y la tolerancia."],
  g: ["volatilidad", "desviacion-estandar", "vix", "riesgo", "rendimiento"], h: ["C11"] },

{ n: "5.4", t: "Por qué se mueven los precios", min: 40,
  sit: "En una semana, Diego lee tres titulares: «La bolsa cae por temor a la Fed», «Las acciones suben tras buenos resultados» y «Mercados nerviosos por elecciones». ¿Qué mueve realmente los precios y qué le debería importar a él?",
  obj: ["Identificar los factores de la empresa, de la economía y del mercado que mueven los precios.", "Distinguir entre movimientos de largo plazo (fundamentales) y de corto plazo (ruido y emociones).", "Leer las noticias financieras con sentido crítico."],
  exp: `## Una idea central

A largo plazo, el precio de una acción tiende a seguir a **lo que la empresa gana y genera en efectivo**, y a **lo que el mercado está dispuesto a pagar** por esas ganancias. A corto plazo, casi cualquier cosa puede moverlo. Benjamin Graham lo resumió así: en el corto plazo el mercado es una **máquina de votar** (refleja popularidad y emociones); en el largo plazo, es una **máquina de pesar** (refleja el valor).

Podemos agrupar los factores en tres niveles.

## 1. Factores de la empresa

- **Resultados trimestrales**: ventas, márgenes, utilidades y flujo de efectivo **frente a lo esperado** por los analistas.
- **Perspectivas** (*guidance*): lo que la empresa dice que espera para los próximos trimestres.
- **Eventos corporativos**: adquisiciones, fusiones, venta de divisiones, cambios de director, nuevos productos, demandas, multas, fraudes.
- **Dividendos y recompras**: anuncios de aumento o recorte.
- **Calificaciones** y recomendaciones de analistas.

## 2. Factores de la economía

- **Tasas de interés**: cuando suben, los bonos se vuelven más atractivos, las empresas pagan más por su deuda y el valor presente de las ganancias futuras baja; las acciones tienden a sufrir. Cuando bajan, ocurre lo contrario (lección 5.7).
- **Inflación**: alta inflación suele traer subidas de tasas y presión en los costos de las empresas.
- **Crecimiento económico**: el empleo, el consumo y la producción afectan las ventas de las empresas, sobre todo de las cíclicas.
- **Tipo de cambio**: afecta a exportadores, importadores y empresas con deuda en dólares.
- **Precio de materias primas**: petróleo, metales, granos; importan mucho para mineras, aerolíneas o empresas de alimentos.
- **Política y regulación**: elecciones, reformas, aranceles, impuestos, cambios en sectores regulados.

## 3. Factores del mercado

- **Flujos de dinero**: cuando entra mucho dinero a fondos y ETFs, compran acciones casi sin importar el precio; cuando sale, venden.
- **Cambios en índices**: si una acción entra a un índice importante, los fondos que lo replican deben comprarla.
- **Sentimiento**: optimismo o pesimismo general, miedo y euforia.
- **Contagio global**: lo que pasa en Wall Street, Asia o Europa.
- **Algoritmos y apalancamiento**: pueden amplificar movimientos de corto plazo.

## Expectativas: lo que ya está «en el precio»

Recuerda la lección 4.1: el precio refleja **expectativas**. Si todos esperan que Banxico baje la tasa, y la baja, el precio quizá no se mueva, porque ya estaba «descontado». Lo que mueve los precios es la **sorpresa**: la diferencia entre lo que pasó y lo que se esperaba.

## Los titulares explican después

Los medios necesitan explicar cada día por qué subió o bajó la bolsa, y muchas veces la explicación se escribe **después** del movimiento, eligiendo la noticia que mejor encaja. En días con muchas noticias, la misma caída puede atribuirse a la Fed, al petróleo o a las elecciones. Eso no significa que las noticias no importen, sino que **el movimiento de un solo día rara vez tiene una sola causa clara**, y que no conviene tomar decisiones de largo plazo con base en titulares diarios.

## Ruido contra señal

| Ruido (corto plazo) | Señal (largo plazo) |
|---|---|
| Movimientos de un día sin noticia | Crecimiento sostenido de ventas y utilidades |
| Rumores en redes sociales | Cambios en la ventaja competitiva |
| Comentarios de un analista | Deuda que crece sin control |
| Una mala semana del mercado | Cambio estructural en el sector |

Para un inversionista de largo plazo, la mayoría de las noticias diarias son ruido. Lo que importa es si la empresa (o el conjunto de empresas, en un índice) seguirá generando más valor en los próximos años.

## Cómo leer una noticia financiera

1. **¿Es un hecho o una opinión?** «La empresa reportó ventas 10 % mayores» es un hecho; «la acción podría duplicarse» es una opinión.
2. **¿Cuál era la expectativa?** Una cifra «récord» puede ser decepcionante.
3. **¿Cambia el valor de largo plazo?** Una multa pequeña no cambia el negocio; perder a su principal cliente, sí.
4. **¿Quién lo dice y qué gana?** Un influencer que tiene la acción, un analista cuyo banco coloca sus bonos…
5. **¿Ya pasó en el precio?** Si la noticia es de ayer, probablemente ya.

## El papel de las utilidades a largo plazo

Si miras décadas de datos de un índice amplio, notarás que su precio sube y baja mucho más que las utilidades de sus empresas, pero que, en periodos largos, ambos tienden a crecer juntos. Los años de euforia llevan al precio muy por encima de lo que justifican las utilidades, y los de pánico, muy por debajo. Por eso los inversionistas de largo plazo prestan más atención a cómo evolucionan las utilidades y los flujos de las empresas que a los movimientos de cada semana.

## La trampa de las explicaciones

Nuestro cerebro busca historias que expliquen todo, y los medios nos las dan. Pero una historia convincente no significa que la causa sea cierta, ni que sirva para predecir el siguiente movimiento. Cuando te descubras pensando «ya sé por qué subió, así que va a seguir subiendo», detente y pregúntate qué evidencia tienes.`,
  clave: "A largo plazo, los precios siguen a las **utilidades y flujos** de las empresas y a lo que el mercado paga por ellos; a corto plazo, los mueven **noticias, tasas, flujos de dinero y emociones**. Lo que mueve los precios es la **sorpresa** frente a lo esperado. En el corto plazo el mercado «vota»; en el largo plazo «pesa» (Graham).",
  mx: "En México, además de los resultados de las empresas, mueven a la bolsa: las decisiones de **Banxico**, la **inflación** (INPC del INEGI), el **tipo de cambio**, la relación comercial con **Estados Unidos**, el precio del **petróleo** y los cambios **políticos y regulatorios**. Las emisoras publican sus resultados y eventos relevantes en la BMV y BIVA. {{v:2026|banxico}}",
  ej: { p: "Tortas del Bajío (ficticia) reporta utilidades 12 % mayores que el año pasado. Los analistas esperaban +18 %. Ese mismo día Banxico baja su tasa 0.25 puntos, como todos esperaban.",
    pasos: ["Resultado de la empresa: bueno en sí mismo (+12 %).", "Frente a la expectativa (+18 %): decepcionante → presión a la baja.", "Decisión de Banxico: ya esperada → poco efecto adicional.", "Resultado probable: la acción baja ese día, aunque la empresa ganó más que el año pasado."],
    r: "La acción puede bajar porque el dato fue peor de lo esperado; la baja de tasas ya estaba «en el precio»." },
  real: { t: "Benjamin Graham escribió que en el corto plazo el mercado es una máquina de votar y en el largo plazo una máquina de pesar; la frase la popularizó Warren Buffett en sus cartas a los accionistas de Berkshire Hathaway.", f: "Graham, B. «The Intelligent Investor»; cartas de Warren Buffett a los accionistas", u: "https://www.berkshirehathaway.com/letters/letters.html", v: "2025" },
  err: ["Tomar decisiones de largo plazo por un titular del día.", "Creer que una buena noticia siempre sube el precio.", "Confundir opiniones con hechos.", "Pensar que cada movimiento tiene una sola causa clara."],
  act: { p: "Busca tres titulares financieros de esta semana. Para cada uno anota: ¿hecho u opinión?, ¿cuál era la expectativa?, ¿cambia el valor de largo plazo?", s: "Respuesta personal. Lo importante es practicar la separación entre hechos, expectativas y efectos de largo plazo, y notar cuántos titulares son opiniones o explicaciones posteriores." },
  q: [
    ["A largo plazo, el precio de una acción tiende a seguir…", ["Los titulares", "Las utilidades y flujos de la empresa", "El clima", "Las redes sociales"], 1, "La máquina de pesar."],
    ["¿Qué mueve realmente los precios ante una noticia?", ["La noticia en sí", "La sorpresa frente a lo esperado", "La hora del día", "El volumen del día anterior"], 1, "Lo esperado ya está en el precio."],
    ["Cuando suben las tasas de interés, las acciones tienden a…", ["Subir siempre", "Sufrir presión a la baja", "No moverse", "Pagar más dividendos"], 1, "Los bonos compiten y las ganancias futuras valen menos hoy."],
    ["Un titular que explica la caída del día siempre identifica la causa exacta.", ["Verdadero", "Falso"], 1, "Muchas veces es una explicación posterior."],
    ["¿Cuál es una señal de largo plazo?", ["Un rumor en redes", "Un movimiento de un día", "Crecimiento sostenido de utilidades", "El comentario de un influencer"], 2, "Refleja el valor del negocio."]
  ],
  res: ["Los precios se mueven por factores de la empresa, la economía y el mercado.", "A largo plazo siguen a las utilidades; a corto plazo, a noticias y emociones.", "Lo que mueve el precio es la sorpresa frente a lo esperado.", "Muchos titulares explican el movimiento después de que ocurrió.", "Separa hechos de opiniones y ruido de señal."],
  g: ["precio", "valor-intrinseco", "tasa-interes", "inflacion", "tipo-cambio", "ciclo-economico"], h: ["S3"] },

{ n: "5.5", t: "Índices bursátiles", min: 40, e: true,
  sit: "En el noticiero dicen: «El S&P/BMV IPC cerró en 55,000 puntos, con un alza de 1.2 %». Diego no entiende qué son esos «puntos» ni por qué se usa un índice para hablar de toda la bolsa.",
  obj: ["Explicar qué es un índice bursátil y para qué sirve.", "Distinguir índices ponderados por valor de mercado, por precio e igualitarios.", "Conocer los principales índices de México y Estados Unidos."],
  exp: `## Un termómetro del mercado

Un **índice bursátil** es un número que resume el comportamiento de un **grupo de acciones**. En lugar de seguir el precio de 35 o 500 empresas una por una, se sigue un solo número. Si el índice sube 1.2 %, significa que, en conjunto y según sus reglas de cálculo, esas acciones subieron 1.2 %.

Los «puntos» no tienen un significado económico por sí mismos: cada índice parte de un **valor base** en una fecha inicial (por ejemplo, 100 o 1,000 puntos) y desde ahí se mueve según el valor de sus acciones. Lo importante no es el nivel, sino el **cambio porcentual**.

## Para qué sirven

- **Medir** cómo le va al mercado o a un sector.
- **Comparar**: un fondo se compara con su índice de referencia.
- **Invertir**: los fondos indexados y los ETFs replican índices.
- **Analizar**: la historia de un índice muestra ciclos, caídas y recuperaciones.

## Cómo se ponderan

No todas las acciones pesan igual en un índice. Hay tres métodos principales:

| Método | Cómo funciona | Ejemplo |
|---|---|---|
| **Por valor de mercado** (ajustado por flotación) | Pesan más las empresas más grandes | S&P 500, S&P/BMV IPC, Nasdaq-100 |
| **Por precio** | Pesan más las acciones de precio por acción más alto | Dow Jones Industrial Average |
| **Igualitario** | Todas pesan lo mismo | Versiones «equal weight» de varios índices |

En un índice ponderado por valor de mercado, si una empresa vale 10 % del total del índice, un movimiento de 5 % en su acción mueve el índice alrededor de 0.5 %. Por eso, en índices concentrados, **unas pocas empresas grandes pueden mover todo el índice**.

El **Dow Jones**, en cambio, se pondera por precio: una acción de $500 pesa diez veces más que una de $50, aunque la empresa sea más pequeña. Es un método antiguo (el índice es de 1896) y se considera menos representativo, pero sigue siendo muy citado.

## Índices de México

- **S&P/BMV IPC** (Índice de Precios y Cotizaciones): el principal índice de la BMV; incluye alrededor de 35 de las emisoras más grandes y negociadas, ponderadas por valor de mercado ajustado por flotación, con límites al peso de cada una. Su cálculo empezó en 1978 y hoy lo administra S&P Dow Jones Indices junto con la BMV.
- **FTSE BIVA**: principal índice de BIVA, calculado por FTSE Russell.
- **Otros**: índices sectoriales, de empresas medianas y pequeñas, de FIBRAs, de dividendos, de sustentabilidad, entre otros.

## Índices de Estados Unidos

- **S&P 500**: alrededor de 500 de las mayores empresas de Estados Unidos, ponderadas por valor de mercado ajustado por flotación. Es el índice de referencia más usado del mundo.
- **Dow Jones Industrial Average**: 30 grandes empresas, ponderado por precio.
- **Nasdaq Composite**: casi todas las acciones que cotizan en NASDAQ.
- **Nasdaq-100**: las 100 mayores empresas no financieras de NASDAQ; muy cargado a tecnología.
- **Russell 2000**: empresas pequeñas.

## Índices de precio e índices de rendimiento total

La mayoría de los índices que aparecen en las noticias son de **precio**: no incluyen los dividendos. Existen versiones de **rendimiento total** que suponen que los dividendos se reinvierten. A lo largo de muchos años la diferencia es enorme: los dividendos reinvertidos han explicado una parte importante del rendimiento total de las acciones. Por eso, al comparar un fondo con un índice, hay que usar la versión de rendimiento total.

## Cambios en la composición

Los índices **cambian sus integrantes** periódicamente: entran empresas que crecen y salen las que se achican o dejan de cumplir requisitos. Esto tiene dos efectos interesantes:

1. Los índices tienen un **sesgo de supervivencia** favorable: las empresas que fracasan salen y las que triunfan entran o pesan más.
2. Las empresas que entran suelen ser compradas por los fondos que replican el índice, lo que puede mover su precio.

## Un índice no es una inversión

No puedes comprar «el IPC» directamente: puedes comprar un **ETF o fondo** que lo replique, con sus costos y su error de réplica. Y recuerda que un índice concentrado (como el IPC, donde unas pocas empresas pesan mucho) es menos diversificado de lo que parece.

## Índices como referencia personal

Un uso muy práctico de los índices es compararte. Si en los últimos cinco años tus inversiones en acciones mexicanas rindieron menos que el IPC de rendimiento total, después de comisiones, quizá hubieras estado mejor con un fondo o ETF que lo replica. Esa comparación honesta, hecha con los mismos plazos y con dividendos incluidos, es una de las mejores formas de evaluar si tus decisiones están agregando valor o solo costos.

## Concentración en los índices

En los últimos años, unas pocas empresas tecnológicas muy grandes han llegado a representar una parte muy importante del S&P 500, y en el IPC unas cuantas emisoras concentran buena parte del peso. Un ETF de índice sigue siendo mucho más diversificado que una sola acción, pero conviene saber cuáles son sus principales integrantes para entender qué riesgo estás tomando.`,
  clave: "Un **índice** resume el comportamiento de un grupo de acciones; lo que importa es su **cambio porcentual**, no sus puntos. Puede ponderarse por **valor de mercado** (S&P 500, IPC), por **precio** (Dow Jones) o de forma **igualitaria**. Los índices de noticias suelen ser de **precio**; los de **rendimiento total** incluyen dividendos. No se compra un índice: se compra un ETF o fondo que lo replica.",
  mx: "El **S&P/BMV IPC** reúne a unas 35 de las emisoras más grandes y negociadas de la BMV; el **FTSE BIVA** es el índice principal de BIVA. Las metodologías, integrantes y pesos se publican en los sitios de S&P Dow Jones Indices, BMV y BIVA. En México puedes invertir en estos índices mediante **TRACs** y fondos indexados. {{v:2026|bmv}}",
  ej: { p: "Un índice ficticio de 3 empresas ponderado por valor de mercado: A vale $600, B $300 y C $100 (millones). En un día, A sube 2 %, B baja 4 % y C sube 10 %. ¿Cuánto cambió el índice? ¿Y si fuera igualitario?",
    pasos: ["Pesos: A 60 %, B 30 %, C 10 %.", "Ponderado: 0.60 × 2 % + 0.30 × (−4 %) + 0.10 × 10 % = 1.2 − 1.2 + 1.0 = +1.0 %.", "Igualitario: (2 − 4 + 10) ÷ 3 = +2.67 %.", "La gran subida de C pesa poco en el ponderado porque C es pequeña."],
    r: "El índice ponderado sube 1.0 %; el igualitario, 2.67 %. El método de cálculo cambia el resultado." },
  real: { t: "El S&P/BMV IPC comenzó a calcularse en 1978 y hoy se administra en conjunto por S&P Dow Jones Indices y la BMV. El Dow Jones Industrial Average se publicó por primera vez en 1896 y el S&P 500, en su forma actual, en 1957.", f: "S&P Dow Jones Indices, metodologías del S&P/BMV IPC y del S&P 500", u: "https://www.spglobal.com/spdji/es/", v: "2025" },
  err: ["Darle importancia a los «puntos» en lugar del cambio porcentual.", "Comparar un fondo con un índice de precio en vez de rendimiento total.", "Creer que el IPC está muy diversificado: unas pocas empresas pesan mucho.", "Pensar que se puede comprar un índice directamente sin costos."],
  act: { p: "Arma un índice ponderado por valor de mercado con 5 empresas ficticias de la Bolsa Escuela (usa precio × acciones de la ficha de cada una) y calcula el peso de cada una.", s: "Ejemplo con TORTA (42 × 800 = 33,600), NUBE (120 × 300 = 36,000), TELMX0 (14 × 6,000 = 84,000), BANCA (55 × 2,000 = 110,000) y AGUAS (75 × 250 = 18,750). Total = 282,350. Pesos ≈ BANCA 39 %, TELMX0 29.7 %, NUBE 12.8 %, TORTA 11.9 %, AGUAS 6.6 %." },
  q: [
    ["¿Qué mide un índice bursátil?", ["El precio de una sola acción", "El comportamiento conjunto de un grupo de acciones", "La inflación", "Las comisiones"], 1, "Es un termómetro del mercado."],
    ["¿Cómo se pondera el Dow Jones?", ["Por valor de mercado", "Por precio", "De forma igualitaria", "Por dividendos"], 1, "Las acciones de precio alto pesan más."],
    ["En un índice ponderado por valor de mercado, ¿quién pesa más?", ["Las empresas más grandes", "Las de precio por acción más alto", "Todas igual", "Las más nuevas"], 0, "Se pondera por tamaño ajustado por flotación."],
    ["Los índices de las noticias suelen incluir los dividendos reinvertidos.", ["Verdadero", "Falso"], 1, "Suelen ser índices de precio."],
    ["¿Cuál es el principal índice de la BMV?", ["S&P 500", "S&P/BMV IPC", "Nikkei", "FTSE 100"], 1, "Unas 35 emisoras grandes y negociadas."]
  ],
  res: ["Un índice resume a un grupo de acciones; importa su cambio porcentual.", "Se pondera por valor de mercado, por precio o de forma igualitaria.", "El IPC (México) y el S&P 500 (EE. UU.) son los más usados.", "Hay índices de precio y de rendimiento total.", "Se invierte en un índice a través de ETFs o fondos que lo replican."],
  g: ["indice", "ipc", "sp500", "dow-jones", "nasdaq-100", "ftse-biva", "valor-mercado"], h: ["C12"] },

{ n: "5.6", t: "Mercados alcistas y bajistas", min: 35,
  sit: "Diego escucha a un analista decir: «Estamos en un mercado bajista». Otro dice que «solo es una corrección». ¿Cuál es la diferencia y qué tan seguido pasan?",
  obj: ["Definir corrección, mercado bajista y mercado alcista.", "Describir las fases típicas de un ciclo de mercado.", "Explicar por qué es tan difícil identificar el inicio y el fin de cada fase."],
  exp: `## Definiciones convencionales

Los inversionistas usan algunas convenciones (no leyes) para nombrar los movimientos del mercado:

| Término | Definición común |
|---|---|
| **Retroceso** | Caída de 5 % a 10 % desde un máximo reciente |
| **Corrección** | Caída de 10 % a 20 % desde un máximo |
| **Mercado bajista** (*bear market*) | Caída de 20 % o más desde un máximo |
| **Mercado alcista** (*bull market*) | Subida de 20 % o más desde un mínimo, que suele durar años |
| **Mercado lateral** | Periodo largo sin tendencia clara |

Los nombres vienen de cómo atacan los animales: el **toro** embiste de abajo hacia arriba (alcista) y el **oso** golpea de arriba hacia abajo (bajista).

## Qué tan frecuentes son

En la historia del mercado de Estados Unidos (el de datos más largos):

- Los **retrocesos de 5 %** ocurren varias veces en un año típico.
- Las **correcciones de 10 %** han ocurrido, en promedio, aproximadamente una vez al año o cada dos años.
- Los **mercados bajistas de 20 %** o más han ocurrido, en promedio, algunas veces por década.
- Los mercados **alcistas** han durado, en promedio, bastante más que los bajistas, y han subido mucho más de lo que cayeron los bajistas.

Las cifras exactas dependen del periodo y la fuente, pero el mensaje es claro: **las caídas son frecuentes y normales**, y a lo largo de las décadas los periodos de subida han dominado en los índices amplios, sin ninguna garantía de que eso se repita. {{v:2025}}

## Fases de un ciclo típico

Aunque cada ciclo es distinto, muchos siguen un patrón parecido:

1. **Recuperación**: después de una caída, los precios empiezan a subir cuando todavía hay pesimismo; pocas personas creen en la subida.
2. **Expansión**: la economía mejora, las utilidades crecen, los precios suben y más gente se anima.
3. **Euforia**: los precios suben más rápido que las utilidades; aparecen frases como «esta vez es diferente»; mucha gente nueva entra al mercado, a veces con dinero prestado.
4. **Caída**: algo cambia (subidas de tasas, una crisis, una recesión, una burbuja que revienta) y los precios bajan.
5. **Pánico y capitulación**: muchos venden a cualquier precio; el pesimismo es general.
6. Y vuelve a empezar.

Estas fases se relacionan con las emociones que estudiarás en el módulo 14 y con el simulador **S8**.

## El problema: solo se ven en el espejo retrovisor

Saber que existen estas fases **no sirve para predecir** cuándo empieza o termina cada una:

- Un mercado bajista se «confirma» cuando ya cayó 20 %; para entonces gran parte de la caída ya pasó.
- El mínimo de un mercado bajista solo se sabe después, cuando ya subió bastante.
- Muchas «correcciones» se detienen en 10 % y otras siguen hasta 50 %.
- Los mejores días del mercado suelen ocurrir **muy cerca de los peores**, en plena volatilidad. Quien sale para «esperar a que pase la tormenta» suele perderse el rebote.

## Mercado alcista no significa que todo suba

En un mercado alcista general, algunas acciones bajan y algunos sectores se quedan atrás. Y en un mercado bajista, algunas empresas suben. Por eso los índices son promedios: la experiencia de una acción individual puede ser muy distinta.

## Qué hacer con esta información

- **Esperar caídas**: si inviertes en acciones durante 20 o 30 años, vivirás varios mercados bajistas. Es parte del precio del rendimiento esperado.
- **Tener un plan antes**: decide desde ahora qué harás cuando el mercado caiga 20 % o 30 % (por ejemplo, mantener, rebalancear o aportar como siempre).
- **No confundir el ciclo con tu horizonte**: si vas a necesitar el dinero en un año, un mercado bajista puede obligarte a vender barato. Ese dinero no debería estar en acciones.
- **Desconfiar de quien «sabe»** cuándo empieza o termina un ciclo.

## Qué ha funcionado históricamente

Para quien invierte en índices amplios con un horizonte largo, la estrategia que mejor ha resistido los ciclos no ha sido adivinar las fases, sino **mantener un reparto adecuado a su perfil, seguir aportando con regularidad y rebalancear** de vez en cuando. Esa estrategia compra más cuando los precios están bajos (por las aportaciones y el rebalanceo) y evita vender en pánico. No garantiza ganancias, pero quita de la ecuación la parte más difícil: el momento perfecto.

## Ciclos sectoriales

Además del ciclo general, cada sector tiene sus propios ciclos: las mineras siguen a los precios de los metales; las aerolíneas, al turismo y al combustible; las constructoras, a la vivienda y la infraestructura. Saber que un sector es muy cíclico te ayuda a no extrapolar unos años buenos como si fueran a durar para siempre.

## Una perspectiva de largo plazo

Si alguien hubiera invertido en un índice amplio de Estados Unidos justo antes de cualquiera de las grandes caídas del último siglo y hubiera mantenido su inversión, con los dividendos reinvertidos, en la mayoría de los casos habría recuperado lo perdido después de algunos años, aunque en el caso de 1929 la espera fue muy larga. Eso no garantiza el futuro, pero muestra por qué el horizonte es tan importante.`,
  clave: "**Corrección**: caída de 10 % a 20 %; **mercado bajista**: 20 % o más; **mercado alcista**: subida de 20 % o más desde un mínimo. Las caídas son **frecuentes y normales**; históricamente los periodos alcistas han durado más, sin garantía. Las fases (recuperación, expansión, euforia, caída, pánico) **solo se reconocen con claridad después**.",
  mx: "El **S&P/BMV IPC** también ha vivido varios mercados bajistas, por ejemplo en 1987, 1994–1995, 2008 y 2020, a menudo acompañados de movimientos fuertes del **tipo de cambio**. Puedes revisar su historia en los datos de la BMV y S&P Dow Jones Indices. {{v:2025|bmv}}",
  ej: { p: "Un índice alcanza un máximo de 50,000 puntos. Luego baja a 44,000, sube a 47,000 y cae a 38,500. Después sube hasta 52,000. Clasifica cada movimiento.",
    pasos: ["De 50,000 a 44,000: 44,000 ÷ 50,000 − 1 = −12 % → corrección.", "De 50,000 a 38,500: −23 % desde el máximo → mercado bajista.", "De 38,500 a 52,000: 52,000 ÷ 38,500 − 1 ≈ +35 % → nuevo mercado alcista y nuevo máximo.", "Quien vendió en 38,500 por pánico se perdió la subida de 35 %."],
    r: "Corrección (−12 %), mercado bajista (−23 %) y luego un alza de 35 % que superó el máximo anterior." },
  real: { t: "Según datos históricos del S&P 500, entre 1928 y años recientes el mercado de Estados Unidos ha tenido decenas de correcciones de al menos 10 % y más de una docena de mercados bajistas de 20 % o más; los mercados alcistas han durado en promedio varios años.", f: "S&P Dow Jones Indices y estudios de Hartford Funds / Yardeni Research sobre mercados alcistas y bajistas", u: "https://www.spglobal.com/spdji/es/", v: "2025" },
  err: ["Creer que se puede identificar el inicio de un mercado bajista a tiempo.", "Vender en el pánico y esperar a «ver más claro» para volver a entrar.", "Pensar que en un mercado alcista todas las acciones suben.", "Tener en acciones dinero que se necesitará en un año."],
  act: { p: "Escribe tu plan para un mercado bajista: qué harás si tus inversiones caen 20 %, 30 % y 50 %, y qué no harás nunca.", s: "Respuesta personal. Un plan razonable podría ser: «Si cae 20 % o 30 %, mantengo y sigo aportando; si mi reparto se desvía mucho, rebalanceo; nunca venderé todo por pánico ni pediré prestado para invertir». Revisa que el dinero que necesites pronto no esté en acciones." },
  q: [
    ["¿Qué es una corrección?", ["Una caída de 10 % a 20 % desde un máximo", "Una caída de 50 %", "Una subida de 20 %", "Un error contable"], 0, "Por convención."],
    ["¿Desde qué caída se habla de mercado bajista?", ["5 %", "10 %", "20 %", "50 %"], 2, "20 % o más desde un máximo."],
    ["El inicio de un mercado bajista se puede identificar con precisión antes de que ocurra.", ["Verdadero", "Falso"], 1, "Solo se confirma después."],
    ["¿Qué suele pasar con los mejores días del mercado?", ["Ocurren lejos de los peores", "Ocurren cerca de los peores, en plena volatilidad", "Solo en enero", "Nunca ocurren"], 1, "Por eso salir en el pánico es costoso."],
    ["¿Qué fase suele venir antes de una gran caída?", ["Capitulación", "Euforia", "Recuperación", "Pesimismo"], 1, "«Esta vez es diferente»."]
  ],
  res: ["Corrección: −10 % a −20 %; bajista: −20 % o más; alcista: +20 % desde un mínimo.", "Las caídas son frecuentes; los periodos alcistas han durado más históricamente.", "Ciclo típico: recuperación, expansión, euforia, caída y pánico.", "Las fases solo se reconocen con claridad después.", "Ten un plan para las caídas antes de que lleguen."],
  g: ["alcista", "bajista", "correccion", "capitulacion", "euforia", "ciclo-economico"], h: ["S8"] },

{ n: "5.7", t: "Tasas, Banxico, la Fed y el tipo de cambio", min: 40,
  sit: "Banxico anuncia que baja su tasa de interés. Al día siguiente, los CETES rinden menos, el peso se mueve y la bolsa sube. Diego quiere entender qué conexión hay entre la tasa de Banxico, la Reserva Federal, el dólar y sus inversiones.",
  obj: ["Explicar qué es la tasa objetivo de Banxico y cómo afecta a los instrumentos.", "Explicar por qué las decisiones de la Reserva Federal influyen en México.", "Relacionar el tipo de cambio con las empresas y con las inversiones en dólares."],
  exp: `## La tasa objetivo de Banxico

El **Banco de México** tiene como mandato principal procurar la **estabilidad del poder adquisitivo** de la moneda, es decir, una **inflación baja y estable**. Su meta es una inflación anual de **3 %** con un intervalo de variación de un punto porcentual. {{v:2026|banxico}}

Su principal herramienta es la **tasa de interés interbancaria a un día objetivo**: la tasa a la que quiere que los bancos se presten dinero entre sí de un día para otro. La Junta de Gobierno la revisa en fechas anunciadas a lo largo del año.

- Si la inflación está alta, Banxico **sube** la tasa: el crédito se encarece, la gente y las empresas gastan menos y la inflación tiende a bajar.
- Si la inflación está controlada y la economía débil, puede **bajar** la tasa para estimular el gasto.

## Cómo llega la tasa a tus inversiones

| Instrumento | Si Banxico sube la tasa | Si Banxico baja la tasa |
|---|---|---|
| **CETES nuevos y fondos de deuda de corto plazo** | Rinden más | Rinden menos |
| **Bonos M de largo plazo existentes** | Su precio suele bajar | Su precio suele subir |
| **Acciones** | Presión a la baja (crédito más caro, bonos más atractivos, utilidades futuras valen menos hoy) | Suelen favorecerse |
| **FIBRAs** | Presión a la baja | Suelen favorecerse |
| **Bancos** | Pueden ganar más margen (aunque más morosidad si la economía se enfría) | Su margen puede reducirse |
| **Peso mexicano** | Tiende a fortalecerse (más atractivo invertir en pesos) | Puede debilitarse |

Recuerda la lección 5.4: lo que mueve los precios es la **sorpresa**. Si todos esperaban la decisión, el efecto puede ser pequeño.

## La Reserva Federal (Fed)

La **Reserva Federal** es el banco central de Estados Unidos. Su tasa de referencia (la de fondos federales) influye en todo el mundo porque el dólar es la moneda más usada en el comercio y las finanzas internacionales. Cuando la Fed sube su tasa:

- Los inversionistas globales pueden obtener más rendimiento en dólares con poco riesgo, así que parte del dinero **sale de mercados emergentes** como México.
- El **peso tiende a debilitarse** si la diferencia de tasas entre México y EE. UU. se reduce.
- Banxico a veces ajusta su propia tasa considerando lo que hace la Fed, para evitar presiones fuertes sobre el tipo de cambio y la inflación.

Por eso los noticieros mexicanos siguen de cerca los anuncios de la Fed.

## El diferencial de tasas y el «carry»

Cuando las tasas en México son mucho más altas que en Estados Unidos, algunos inversionistas internacionales piden prestado en dólares a tasas bajas para invertir en pesos a tasas altas: una estrategia llamada *carry trade*. Eso puede fortalecer el peso, pero también hacerlo vulnerable: si cambia el ánimo global, esos inversionistas salen todos a la vez y el peso puede depreciarse rápidamente.

## Tipo de cambio y empresas

El **tipo de cambio** (pesos por dólar) afecta a las empresas de forma distinta:

- **Exportadoras** (venden en dólares, gastan en pesos): un dólar más caro las favorece.
- **Importadoras** (compran en dólares, venden en pesos): un dólar más caro las perjudica.
- **Empresas con deuda en dólares**: un dólar más caro encarece su deuda en pesos.
- **Empresas con operaciones en EE. UU.**: sus ingresos en dólares valen más pesos cuando el dólar sube.

## Tipo de cambio y tus inversiones

Si inviertes en activos en dólares (acciones o ETFs del SIC, bonos en dólares), tu rendimiento en pesos depende de dos cosas: el rendimiento del activo en dólares y el cambio del tipo de cambio:

rendimiento en pesos = (1 + rendimiento en dólares) × (TC final ÷ TC inicial) − 1

Si un ETF sube 10 % en dólares y el dólar pasa de $17.50 a $19.00, tu rendimiento en pesos es 1.10 × (19 ÷ 17.5) − 1 ≈ **19.4 %**. Si el dólar baja de $19.00 a $17.50, sería 1.10 × (17.5 ÷ 19) − 1 ≈ **1.3 %**. Lo verás con más detalle en la lección 6.9 y en la calculadora **C16**.

## Lo que significa para Diego

Diego no necesita predecir las tasas ni el dólar, cosa que ni los expertos logran con regularidad. Pero sí debe entender que:

1. Sus **CETES** rendirán más o menos según la tasa de Banxico.
2. Sus **bonos de largo plazo** y **FIBRAs** son sensibles a las tasas.
3. Sus inversiones en **dólares** agregan riesgo cambiario, que puede jugar a favor o en contra.
4. Tener una parte de su patrimonio en pesos y otra en dólares puede ser una forma de **diversificar** ese riesgo.

## Las expectativas también cuentan

Antes de cada decisión de Banxico o de la Fed, el mercado ya tiene una expectativa, que se refleja en las tasas de los instrumentos de corto plazo. Si el banco central hace lo esperado, el efecto suele ser pequeño; si sorprende, o si su mensaje sobre el futuro cambia, los precios pueden moverse mucho. Por eso los analistas leen con tanto cuidado los comunicados y las minutas de los bancos centrales.`,
  clave: "La **tasa objetivo de Banxico** busca controlar la inflación (meta de 3 % ± 1 punto). Si sube, los **CETES** rinden más y los **bonos largos, acciones y FIBRAs** sufren; si baja, ocurre lo contrario. La **Fed** influye en México por el dólar y los flujos de capital. Rendimiento en pesos de una inversión en dólares = (1 + rendimiento en USD) × (TC final ÷ TC inicial) − 1.",
  mx: "**Banxico** publica su calendario de decisiones de política monetaria, la tasa objetivo vigente, el tipo de cambio **FIX** y sus informes trimestrales. Consulta ahí los datos actuales: este curso no da cifras vigentes de tasas ni de tipo de cambio porque cambian constantemente. {{v:2026|banxico}}",
  ej: { p: "Diego tiene $20,000 en CETES a 28 días con rendimiento de 9 % anual, y $20,000 en un ETF del SIC. En un año, Banxico baja la tasa y los CETES pasan a 7 %; el ETF sube 8 % en dólares y el dólar pasa de $18.00 a $17.10.",
    pasos: ["CETES: si la tasa promedio del año fue alrededor de 8 %, gana cerca de 20,000 × 0.08 = $1,600 (antes de impuestos).", "ETF en pesos: 1.08 × (17.10 ÷ 18.00) − 1 = 1.08 × 0.95 − 1 = 2.6 %.", "Ganancia del ETF en pesos: 20,000 × 0.026 = $520.", "Aunque el ETF subió 8 % en dólares, el peso más fuerte le quitó la mayor parte de la ganancia."],
    r: "CETES ≈ $1,600; ETF ≈ $520 en pesos. El tipo de cambio puede cambiar mucho el resultado de las inversiones en dólares." },
  real: { t: "El Banco de México adoptó formalmente un esquema de objetivos de inflación a principios de los años 2000, con una meta de inflación anual de 3 % y un intervalo de más o menos un punto porcentual. Su Junta de Gobierno anuncia la tasa objetivo en fechas programadas.", f: "Banco de México, política monetaria", u: "https://www.banxico.org.mx/politica-monetaria/", v: "2026" },
  err: ["Intentar predecir cada decisión de Banxico o de la Fed para operar.", "Olvidar que los bonos largos y las FIBRAs son sensibles a las tasas.", "Ignorar el tipo de cambio al medir el rendimiento de inversiones en dólares.", "Creer que un dólar fuerte siempre es bueno para todas las empresas mexicanas."],
  act: { p: "Con la calculadora C16, calcula el rendimiento en pesos de un ETF que sube 12 % en dólares si el tipo de cambio pasa de $19 a $17.50, y si pasa de $17.50 a $19.", s: "De 19 a 17.50: 1.12 × (17.5 ÷ 19) − 1 ≈ 3.2 %. De 17.50 a 19: 1.12 × (19 ÷ 17.5) − 1 ≈ 21.6 %. El mismo ETF puede rendir 3 % o 22 % en pesos según el dólar." },
  q: [
    ["¿Cuál es el mandato principal de Banxico?", ["Hacer crecer la bolsa", "Procurar la estabilidad del poder adquisitivo (inflación baja y estable)", "Fijar el precio de las acciones", "Cobrar impuestos"], 1, "Meta de inflación de 3 % ± 1 punto."],
    ["Si Banxico sube su tasa, los CETES nuevos…", ["Rinden menos", "Rinden más", "No cambian", "Desaparecen"], 1, "Su rendimiento sigue a las tasas de corto plazo."],
    ["¿Por qué importa en México lo que hace la Fed?", ["No importa", "Porque influye en los flujos de capital y en el tipo de cambio", "Porque fija la tasa de Banxico por ley", "Porque cotiza en la BMV"], 1, "El dólar es central en las finanzas globales."],
    ["Un dólar más caro favorece en general a las empresas exportadoras.", ["Verdadero", "Falso"], 0, "Venden en dólares y gastan en pesos."],
    { t: "num", p: "Un ETF sube 10 % en dólares y el tipo de cambio pasa de $20.00 a $18.00. ¿Cuál es el rendimiento en pesos?", r: -1, u: "%", tol: 0.02, e: "1.10 × (18 ÷ 20) − 1 = 0.99 − 1 = −1 %." }
  ],
  res: ["Banxico usa su tasa objetivo para controlar la inflación.", "Tasas altas: CETES rinden más; bonos largos, acciones y FIBRAs sufren.", "La Fed influye en México por el dólar y los flujos de capital.", "El tipo de cambio afecta distinto a exportadoras, importadoras y endeudadas en dólares.", "En inversiones en dólares, el tipo de cambio puede sumar o restar mucho."],
  g: ["banxico", "tasa-interes", "inflacion", "tipo-cambio", "riesgo-cambiario"], h: ["C16", "S6"] },

{ n: "5.8", t: "Lo que la ley prohíbe", min: 35,
  sit: "Un conocido de Diego trabaja en una empresa que cotiza en la BMV y le dice en una fiesta: «Compra acciones mañana, el lunes anunciamos que nos compra una empresa extranjera». También ve en redes a alguien que promueve con mucho entusiasmo una acción pequeña que «va a explotar». ¿Hay algo ilegal aquí?",
  obj: ["Explicar qué es el uso de información privilegiada y por qué está prohibido.", "Reconocer formas de manipulación de mercado, como el «bombeo y descarga».", "Saber cómo proteger a uno mismo y a quién reportar."],
  exp: `## Un mercado justo necesita reglas

La bolsa funciona porque millones de personas confían en que **todos tienen acceso a la misma información pública** y en que los precios **no se fabrican artificialmente**. Si unos pocos pudieran operar con secretos o mover los precios a su antojo, los demás dejarían de invertir. Por eso las leyes de valores castigan con fuerza dos conductas principales: el **uso de información privilegiada** y la **manipulación de mercado**.

## Información privilegiada

La **información privilegiada** es información **relevante** sobre una empresa o sus valores que **todavía no se ha hecho pública** y que, si se conociera, podría influir en el precio. Ejemplos:

- Una fusión o adquisición que aún no se anuncia.
- Resultados trimestrales antes de su publicación.
- Una demanda, multa o investigación importante.
- Un nuevo contrato gigante o la pérdida de uno.

En México, la **Ley del Mercado de Valores** prohíbe que las personas que tienen información privilegiada:

1. **Operen** (compren o vendan) valores de la emisora con base en esa información.
2. **Recomienden** a otros operar con ella.
3. **Revelen** esa información a quien no deba conocerla.

Esto aplica no solo a directivos y consejeros, sino también a empleados, asesores, abogados, auditores y **a quienes reciben la información de ellos** sabiendo que es privilegiada. Así que el «consejo» que recibe Diego en la fiesta es exactamente el tipo de situación que la ley castiga: si Diego compra con esa información, también podría incurrir en una conducta sancionada. Las sanciones pueden incluir **multas** de la CNBV y, en casos graves, **delitos** con cárcel. {{v:2026|dof}}

## Manipulación de mercado

La **manipulación** consiste en realizar operaciones o difundir información con el fin de **alterar artificialmente** el precio o el volumen de un valor. Algunas formas comunes:

- **Bombeo y descarga** (*pump and dump*): alguien compra barato una acción poco negociada, la promueve con entusiasmo y con información exagerada o falsa (en redes, foros, chats), el precio sube por las compras de los ingenuos, y el promotor **vende** todo con ganancia. Cuando deja de comprar, el precio se desploma y los que llegaron tarde pierden.
- **Operaciones ficticias o cruzadas**: comprar y vender entre cuentas propias o coordinadas para simular volumen y atraer a otros.
- **Órdenes falsas** (*spoofing*): poner órdenes grandes en el libro sin intención de ejecutarlas, para dar una impresión falsa de oferta o demanda, y cancelarlas.
- **Difundir rumores falsos** para hacer subir o bajar un precio.

El entusiasta de redes que promueve una acción pequeña «que va a explotar» puede no estar haciendo nada ilegal si solo da su opinión y no tiene la acción. Pero si tiene acciones, las promueve con información falsa o exagerada y luego las vende, puede estar manipulando el mercado. En cualquier caso, para Diego, ese patrón es una **señal de peligro**.

## Otras conductas prohibidas o reguladas

- **Operar contra la orden del cliente** (*front running*): un intermediario que, sabiendo que un cliente va a hacer una orden grande, opera antes para aprovecharse.
- **No revelar conflictos de interés**: analistas y asesores deben revelarlos.
- **Ofrecer valores al público sin autorización** de la CNBV.
- **Captar dinero del público** sin ser una entidad autorizada (muchos fraudes caen aquí).

## Por qué te importa como pequeño inversionista

1. **Eres la víctima típica** de la manipulación: los esquemas de bombeo y descarga necesitan compradores tardíos.
2. **Puedes cometer una infracción sin saberlo** si operas con un «tip» de alguien que tiene información privilegiada.
3. **Las acciones pequeñas e ilíquidas** son las más fáciles de manipular.

## Cómo protegerte

- **Ignora los «tips»** de personas con acceso a información interna. No compres ni vendas con esa información y no la compartas.
- **Desconfía** de acciones pequeñas que de repente están en todos lados, con mensajes urgentes («¡compra antes del lunes!»).
- **Verifica** la información en las fuentes oficiales (eventos relevantes en la BMV o BIVA, reportes de la empresa).
- **Revisa la liquidez**: si el volumen era casi nulo y de pronto se dispara sin noticia oficial, ten cuidado.
- **Reporta**: en México puedes informar posibles irregularidades a la **CNBV**; en Estados Unidos, a la **SEC**.

## La información pública sí se puede usar

No toda la información útil es privilegiada. Analizar los reportes publicados, leer los eventos relevantes, visitar las tiendas de una cadena, comparar precios o estudiar la industria es investigación legítima: usas información pública o tu propio trabajo. La diferencia está en el origen: si la información viene de un empleado, consejero o asesor de la empresa y todavía no se ha publicado, no la uses.

## Las redes sociales y la responsabilidad

En redes sociales abundan cuentas que recomiendan acciones. Muchas no tienen ninguna autorización para dar asesoría y no revelan si tienen posiciones en lo que promueven. Antes de hacer caso a cualquier recomendación, pregunta: ¿quién es esta persona?, ¿está registrada como asesor?, ¿gana algo si compro?, ¿qué evidencia verificable presenta?`,
  clave: "Está prohibido **operar, recomendar o revelar** con base en **información privilegiada** (relevante y aún no pública). También está prohibida la **manipulación de mercado**: bombeo y descarga, operaciones ficticias, órdenes falsas y rumores. Los pequeños inversionistas suelen ser las víctimas; ignora los «tips», verifica en fuentes oficiales y reporta a la **CNBV**.",
  mx: "La **Ley del Mercado de Valores** regula la información privilegiada y la manipulación; la **CNBV** investiga y sanciona (y publica sanciones), y algunas conductas graves son delitos. Las emisoras deben publicar sus **eventos relevantes** en la BMV o BIVA para que todos tengan la información al mismo tiempo. {{v:2026|cnbv}}",
  ej: { p: "Una acción ficticia poco negociada vale $2.00. Un grupo compra 1 millón de acciones, la promueve en redes y el precio sube a $5.00. Vende todo a un promedio de $4.50 y el precio cae a $1.80. Diego compró 2,000 acciones a $4.80.",
    pasos: ["Ganancia del grupo: (4.50 − 2.00) × 1,000,000 = $2,500,000 (antes de costos).", "Diego pagó 2,000 × 4.80 = $9,600.", "Después de la caída: 2,000 × 1.80 = $3,600.", "Pérdida de Diego: $6,000 (−62.5 %)."],
    r: "El grupo gana $2.5 millones y quienes compraron tarde, como Diego, pierden más de la mitad: así funciona un bombeo y descarga." },
  real: { t: "En 2004, la empresaria estadounidense Martha Stewart fue condenada por obstrucción de la justicia y declaraciones falsas en una investigación relacionada con la venta de acciones de ImClone, realizada un día antes de que se hiciera pública una mala noticia de la empresa; pasó cinco meses en prisión.", f: "SEC v. Martha Stewart and Peter Bacanovic; cobertura pública del caso (2003–2004)", u: "https://www.sec.gov/litigation/litreleases/lr18169.htm", v: "2004" },
  err: ["Operar con un «tip» de alguien que trabaja en la empresa.", "Comprar acciones pequeñas solo porque están en todas las redes.", "Compartir información interna de tu trabajo con amigos que invierten.", "Creer que la manipulación solo afecta a los grandes inversionistas."],
  act: { p: "Lee este mensaje ficticio y lista las señales de alerta: «🚀 ¡Acción XYZ a $1.20! Mañana sale noticia SECRETA de un contrato con el gobierno. Mi primo trabaja ahí. Compra YA antes de que vuele a $5. Comparte con todos».", s: "Señales: urgencia («compra ya»), noticia «secreta» (posible información privilegiada), fuente interna («mi primo trabaja ahí»), promesa de subida enorme, acción de precio muy bajo y probablemente ilíquida, llamado a compartir (difusión masiva típica del bombeo y descarga). No compres y, si sospechas manipulación, puedes reportarlo." },
  q: [
    ["¿Qué es información privilegiada?", ["Cualquier noticia de internet", "Información relevante de una empresa que aún no es pública", "El reporte anual publicado", "Las recomendaciones de un analista"], 1, "Relevante y no pública."],
    ["Si un amigo que trabaja en una empresa te pasa un dato no público y compras con él…", ["No pasa nada", "Puedes incurrir en una conducta sancionada", "Es legal si ganas poco", "Solo tu amigo es responsable"], 1, "La prohibición alcanza a quien recibe la información sabiendo que es privilegiada."],
    ["¿Qué es un «bombeo y descarga»?", ["Una orden stop", "Promover una acción para subir su precio y vender caro a los que llegan tarde", "Un tipo de dividendo", "Un split"], 1, "Esquema de manipulación."],
    ["Las acciones pequeñas e ilíquidas son más fáciles de manipular.", ["Verdadero", "Falso"], 0, "Se necesita poco dinero para mover su precio."],
    ["¿A quién puedes reportar posibles irregularidades en el mercado mexicano?", ["Al SAT", "A la CNBV", "Al INEGI", "A la AMIB solamente"], 1, "La CNBV supervisa el mercado de valores."]
  ],
  res: ["Está prohibido operar, recomendar o revelar con información privilegiada.", "También se prohíbe manipular precios o volumen.", "El bombeo y descarga usa a los compradores tardíos como víctimas.", "Ignora los «tips» y verifica en fuentes oficiales.", "Las irregularidades se pueden reportar a la CNBV."],
  g: ["informacion-privilegiada", "manipulacion", "cnbv", "liquidez", "fraude"], h: ["fraudes"] }
], [
  ["¿Cómo se calcula el valor de mercado?", ["Precio × acciones en circulación", "Ventas × 2", "Activos − pasivos", "Utilidad ÷ acciones"], 0, "Lo que valen en bolsa todas las acciones."],
  { t: "gen", g: "valorMercado" },
  ["El valor de la empresa es…", ["Valor de mercado + deuda − efectivo", "Solo la deuda", "Precio por acción", "Ventas anuales"], 0, "Lo que costaría todo el negocio."],
  ["Una acción con precio por acción alto siempre pertenece a una empresa más grande.", ["Verdadero", "Falso"], 1, "Depende del número de acciones."],
  ["¿Qué mide la liquidez?", ["La facilidad de comprar o vender rápido sin mover mucho el precio", "La rentabilidad", "El riesgo de crédito", "El dividendo"], 0, "Rapidez, cantidad y precio."],
  ["Un diferencial amplio indica…", ["Mucha liquidez", "Poca liquidez", "Más dividendos", "Menos riesgo"], 1, "Compradores y vendedores alejados."],
  ["¿Qué calcula la BMV para clasificar a sus emisoras por negociación?", ["Índice de bursatilidad", "INPC", "VIX", "UDI"], 0, "Alta, media, baja y mínima."],
  ["¿Con qué se mide comúnmente la volatilidad?", ["La desviación estándar de los rendimientos", "El precio máximo", "El dividendo", "El volumen"], 0, "Dispersión de los rendimientos."],
  { t: "num", p: "Una volatilidad mensual de 5 %, ¿a cuánto equivale anualizada? (usa √12 ≈ 3.464)", r: 17.32, u: "%", tol: 0.01, e: "5 × 3.464 ≈ 17.32 %." },
  ["El VIX mide…", ["La volatilidad esperada del S&P 500", "La inflación de México", "El tipo de cambio", "El volumen de la BMV"], 0, "Índice del miedo."],
  ["Lo que más mueve el precio ante una noticia es…", ["La noticia en sí", "La sorpresa frente a lo esperado", "El volumen de ayer", "La hora"], 1, "Las expectativas ya están en el precio."],
  ["En el largo plazo, según Graham, el mercado es una máquina de…", ["Votar", "Pesar", "Imprimir dinero", "Adivinar"], 1, "En el corto plazo vota; en el largo pesa."],
  ["El Dow Jones se pondera por…", ["Valor de mercado", "Precio", "Igual peso", "Dividendos"], 1, "Las acciones de precio alto pesan más."],
  { t: "num", p: "Un índice de dos empresas ponderado por valor de mercado: A pesa 75 % y sube 4 %; B pesa 25 % y baja 8 %. ¿Cuánto cambia el índice?", r: 1, u: "%", tol: 0.02, e: "0.75 × 4 + 0.25 × (−8) = 3 − 2 = 1 %." },
  ["Los índices que aparecen en las noticias suelen ser de…", ["Rendimiento total", "Precio (sin dividendos)", "Volumen", "Inflación"], 1, "No incluyen dividendos."],
  ["¿Desde qué caída se habla de mercado bajista?", ["5 %", "10 %", "20 %", "40 %"], 2, "Por convención, 20 % o más."],
  ["Se puede saber con precisión cuándo termina un mercado bajista.", ["Verdadero", "Falso"], 1, "Solo se ve después."],
  ["Si Banxico sube su tasa, los bonos M de largo plazo existentes suelen…", ["Subir de precio", "Bajar de precio", "No cambiar", "Pagar más cupón"], 1, "Relación inversa precio-tasa."],
  { t: "num", p: "Un ETF sube 5 % en dólares y el dólar pasa de $18 a $19.80. ¿Rendimiento en pesos?", r: 15.5, u: "%", tol: 0.01, e: "1.05 × (19.8 ÷ 18) − 1 = 1.05 × 1.10 − 1 = 15.5 %." },
  ["¿Qué está prohibido hacer con información privilegiada?", ["Operar, recomendar o revelarla", "Leer los reportes públicos", "Ir a la asamblea", "Comprar ETFs"], 0, "Las tres conductas están prohibidas."],
  ["Un «bombeo y descarga» suele dañar a…", ["Quienes promueven la acción", "Los compradores que llegan tarde", "La CNBV", "Nadie"], 1, "Compran caro antes del desplome."]
]);
