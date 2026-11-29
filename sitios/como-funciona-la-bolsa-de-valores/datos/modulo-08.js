// M8. Análisis fundamental II: valuación y calidad
registrarModulo("M8", [
{ n: "8.1", t: "Precio contra valor", min: 35, e: true,
  sit: "Diego analizó Aguas Purificadas Manantial (ficticia) y le encantó: marca fuerte, márgenes altos, poca deuda. «Es una gran empresa, ¡la compro!», dice. Su prima le responde: «¿Y a qué precio? Una gran empresa puede ser una mala inversión si pagas demasiado».",
  obj: ["Distinguir entre la calidad de una empresa y el atractivo de su acción.", "Explicar la alegoría del «Señor Mercado» de Benjamin Graham.", "Reconocer por qué pagar demasiado reduce el rendimiento futuro."],
  exp: `## Dos preguntas distintas

Al analizar una acción hay que responder **dos** preguntas, no una:

1. **¿Es un buen negocio?** (calidad: márgenes, rentabilidad, deuda, ventajas competitivas).
2. **¿Es un buen precio?** (valuación: cuánto pagas por ese negocio).

Una gran empresa comprada a un precio exagerado puede dar malos resultados durante años. Y una empresa mediocre comprada muy barata puede dar buenos resultados. Lo ideal, como decía Warren Buffett, es comprar **un negocio excelente a un precio razonable**.

## Un ejemplo con números

Imagina que una empresa gana $10 por acción y que esas utilidades crecerán 6 % al año durante 10 años. Dos inversionistas la compran:

- **Ana** paga $150 (15 veces sus utilidades).
- **Beto** paga $400 (40 veces sus utilidades), porque «es una empresa increíble».

Diez años después, la utilidad por acción es 10 × 1.06¹⁰ ≈ $17.91. Si el mercado entonces paga 18 veces utilidades (un múltiplo «normal» para esa empresa), la acción vale ≈ $322.

- Ana: de $150 a $322 → ≈ +115 % (≈ 7.9 % anual, más dividendos).
- Beto: de $400 a $322 → **≈ −19 %** en diez años, aunque la empresa haya crecido justo como se esperaba.

El negocio fue el mismo; el resultado lo cambió **el precio pagado**.

## El Señor Mercado

Benjamin Graham explicó la relación entre precio y valor con una alegoría famosa en *El inversor inteligente*. Imagina que tienes un socio, el **Señor Mercado**, que todos los días te ofrece comprarte tu parte del negocio o venderte la suya a un precio distinto. Algunos días está eufórico y pide precios absurdamente altos; otros días está deprimido y ofrece vender barato. Su humor no cambia el valor del negocio.

La lección: **no tienes que hacerle caso**. El Señor Mercado está ahí para **servirte**, no para **guiarte**. Si su precio es muy alto, no compres (o vende); si es muy bajo, puede ser una oportunidad. Lo peligroso es dejar que su humor te contagie: comprar cuando está eufórico y vender cuando está deprimido.

## ¿Cómo saber si un precio es alto o bajo?

Hay dos grandes familias de métodos, que verás en este módulo:

- **Valuación relativa**: comparar múltiplos (PER, P/VL, VE/EBITDA) con los de empresas parecidas y con la historia de la propia empresa (lecciones 8.2 y 8.3).
- **Valuación absoluta**: estimar el valor a partir de los flujos de efectivo futuros (flujos descontados, lección 8.7).

Ninguno da un número exacto: dan un **rango** de valores razonables, muy sensible a los supuestos. Por eso existe el **margen de seguridad** (lección 8.8).

## Por qué los precios se alejan del valor

- **Euforia y pánico**: el humor del Señor Mercado.
- **Horizontes cortos**: muchos participantes miran el próximo trimestre, no los próximos diez años.
- **Problemas temporales**: un mal año puede asustar a muchos aunque el negocio siga sano.
- **Falta de atención**: empresas pequeñas o poco conocidas reciben pocos análisis.
- **Restricciones**: algunos fondos deben vender cuando una empresa sale de un índice o pierde una calificación, sin importar el precio.

## El riesgo de creer que «esta vez es diferente»

En las burbujas, la gente justifica precios absurdos con argumentos como «las reglas cambiaron» o «esta empresa es tan buena que el precio no importa». La historia (lección 15.7) muestra que **el precio siempre importa**. Cisco, por ejemplo, era una empresa excelente en el año 2000, pero quien la compró en el máximo de la burbuja tardó más de dos décadas en recuperar su inversión.

## Para Diego

Aguas Manantial puede ser una gran empresa. Antes de comprar, Diego debe calcular cuánto está pagando por ella (su PER y otros múltiplos), compararlo con empresas parecidas y con su historia, estimar un valor razonable y exigir un margen de seguridad. Y si después de todo eso el precio sigue siendo muy alto, la decisión correcta puede ser **esperar**.

## Precio y rendimiento futuro del mercado

La misma lógica aplica a todo el mercado. Cuando los índices cotizan a múltiplos muy altos respecto a su historia, los rendimientos de los años siguientes han tendido, en promedio, a ser más bajos; cuando cotizan a múltiplos bajos, más altos. Robert Shiller documentó esta relación con su PER ajustado al ciclo (CAPE). No sirve para adivinar el próximo año, pero sí recuerda que el precio de entrada influye en el resultado a largo plazo.

## Esperar también es una decisión

Muchas personas sienten que, si no compran hoy, «se lo van a perder». Pero en inversión no hay obligación de actuar: puedes dejar pasar oportunidades que no cumplen tus criterios. Buffett compara la inversión con un juego de béisbol en el que nadie te marca strikes por no batear: puedes esperar el lanzamiento que te convenga. Para un inversionista en índices, esto se traduce en aportar con regularidad sin intentar adivinar; para quien elige acciones, en tener paciencia con el precio.`,
  clave: "Calidad del negocio y precio de la acción son **preguntas distintas**: una gran empresa comprada **demasiado cara** puede dar malos resultados por años. El **Señor Mercado** (Graham) ofrece precios según su humor: úsalo para servirte, no para guiarte. Se valúa con **múltiplos** (relativa) o con **flujos descontados** (absoluta), siempre con margen de seguridad.",
  mx: "Puedes comparar el precio de una emisora mexicana con sus utilidades usando sus reportes en la BMV y BIVA. Muchas casas de bolsa publican múltiplos de las emisoras del IPC; úsalos como referencia, recordando que pueden tener supuestos distintos a los tuyos. {{v:2026|bmv}}",
  ej: { p: "Una empresa ficticia gana hoy $4 por acción y se espera que crezca 8 % anual por 5 años. Diego puede comprar a $60 (15 veces utilidades) o esperar. Supón que en 5 años el mercado pagará 15 veces utilidades.",
    pasos: ["UPA en 5 años: 4 × 1.08⁵ ≈ $5.88.", "Precio esperado con 15 veces: 5.88 × 15 ≈ $88.", "Si compra a $60: 88 ÷ 60 − 1 ≈ +47 % (≈ 8 % anual).", "Si hubiera pagado $120 (30 veces): 88 ÷ 120 − 1 ≈ −27 %."],
    r: "Con el mismo negocio, pagar 15 veces da ≈ +47 % y pagar 30 veces da ≈ −27 % en cinco años (con estos supuestos)." },
  real: { t: "Cisco Systems alcanzó su precio máximo en marzo de 2000, durante la burbuja tecnológica, cuando cotizaba a más de 100 veces sus utilidades. Aunque la empresa siguió creciendo y siendo rentable, su acción tardó más de dos décadas en volver a aquel máximo.", f: "Datos históricos de precios de Cisco Systems (NASDAQ: CSCO)", u: "https://investor.cisco.com", v: "2025" },
  err: ["Confundir una buena empresa con una buena inversión a cualquier precio.", "Dejarse llevar por el humor del Señor Mercado.", "Creer que «esta vez es diferente» y que el precio no importa.", "Pensar que la valuación da un número exacto."],
  act: { p: "Para una empresa que gana $5 por acción y crecerá 5 % anual por 10 años, calcula su UPA en 10 años y su precio si el mercado paga 16 veces. ¿Qué rendimiento tendrías comprando a $80 y a $200?", s: "UPA en 10 años: 5 × 1.05¹⁰ ≈ $8.14. Precio a 16 veces: ≈ $130. A $80: +63 % (≈ 5 % anual). A $200: −35 %." },
  q: [
    ["¿Una gran empresa es siempre una buena inversión?", ["Sí, a cualquier precio", "No; depende también del precio que pagas", "Solo si paga dividendos", "Solo si es mexicana"], 1, "Precio y calidad son preguntas distintas."],
    ["Según Graham, el Señor Mercado debe…", ["Guiarte", "Servirte", "Asustarte", "Ignorarse siempre"], 1, "Úsalo cuando ofrece buenos precios."],
    ["¿Qué hace la valuación relativa?", ["Compara múltiplos con empresas parecidas e historia", "Calcula flujos descontados", "Mide la volatilidad", "Cuenta las sucursales"], 0, "PER, VE/EBITDA, P/VL…"],
    ["La valuación da un número exacto del valor de una empresa.", ["Verdadero", "Falso"], 1, "Da un rango, sensible a los supuestos."],
    ["¿Qué frase suele aparecer en las burbujas?", ["«El precio siempre importa»", "«Esta vez es diferente»", "«Diversifica»", "«Revisa la deuda»"], 1, "Una frase peligrosa."]
  ],
  res: ["Calidad y precio son preguntas distintas.", "Pagar demasiado puede arruinar una buena inversión.", "El Señor Mercado ofrece precios según su humor: úsalo, no lo sigas.", "Valuación relativa (múltiplos) y absoluta (flujos).", "El precio siempre importa."],
  g: ["valor-intrinseco", "precio", "per", "margen-seguridad", "burbuja"], h: ["C7", "C9"] },

{ n: "8.2", t: "Utilidad por acción y PER", min: 45, e: true,
  sit: "En su app, Diego ve que Tortas del Bajío (ficticia) tiene «P/U 14» y NubeSoft «P/U 49». ¿Qué significa ese número y quiere decir que NubeSoft está tres veces más cara?",
  obj: ["Calcular la utilidad por acción (UPA) y el PER.", "Interpretar el PER y su inverso, el rendimiento de la utilidad.", "Reconocer las trampas del PER (utilidades extraordinarias, ciclos, crecimiento)."],
  exp: `## La utilidad por acción

La **utilidad por acción (UPA)** reparte la utilidad neta entre el número de acciones:

UPA = utilidad neta ÷ acciones en circulación

Tortas del Bajío: 2,400 ÷ 800 = **$3.00**. Cada acción «tiene derecho» a $3 de utilidad al año (aunque no se reparta toda como dividendo).

## El PER

El **PER** (*price-earnings ratio*), también llamado **P/U** o múltiplo de utilidades, compara el precio con la UPA:

PER = precio por acción ÷ UPA

Tortas del Bajío: 42 ÷ 3 = **14 veces**. Pagas $14 por cada peso de utilidad anual. Otra forma de verlo: si la utilidad no cambiara, tardarías 14 años en «recuperar» tu inversión con las utilidades de la empresa.

El mismo resultado sale con cifras totales: valor de mercado ÷ utilidad neta = 33,600 ÷ 2,400 = 14.

## El rendimiento de la utilidad

El **inverso** del PER es el **rendimiento de la utilidad**:

rendimiento de la utilidad = UPA ÷ precio = 1 ÷ PER

Para Tortas: 3 ÷ 42 ≈ **7.1 %**. Es útil para comparar con otras alternativas: si los CETES pagan 7 %, una acción con rendimiento de la utilidad de 7.1 % no parece muy barata, salvo que sus utilidades vayan a crecer (y con el riesgo adicional de ser acción).

## ¿Qué es un PER «alto» o «bajo»?

No hay un número mágico. Depende de:

- **Crecimiento esperado**: el mercado paga más por empresas que crecerán mucho. NubeSoft (ficticia) crece 25 % anual; un PER de 49 puede reflejar esas expectativas (o exagerarlas).
- **Calidad y estabilidad**: empresas con ingresos estables y ventajas competitivas suelen tener PER más altos.
- **Riesgo**: empresas más riesgosas o endeudadas suelen tener PER más bajos.
- **Tasas de interés**: con tasas altas, los PER del mercado tienden a bajar; con tasas bajas, a subir.
- **Sector**: los bancos, las mineras y las tecnológicas tienen rangos de PER muy distintos.

Por eso el PER sirve sobre todo para **comparar**: con empresas parecidas del mismo sector y con la historia de la propia empresa. Como referencia, el PER del índice S&P 500 ha promediado históricamente alrededor de 15–17 veces con utilidades de los últimos 12 meses, con periodos mucho más altos y más bajos. {{v:2025}}

## PER histórico y PER esperado

- **PER de los últimos 12 meses** (*trailing*): usa la utilidad real del último año. Es un dato, pero mira hacia atrás.
- **PER esperado** (*forward*): usa la utilidad que estiman los analistas para el próximo año. Mira hacia adelante, pero depende de estimaciones que pueden fallar.

Siempre pregunta qué PER te están mostrando.

## Las trampas del PER

1. **Utilidades extraordinarias**: si la empresa vendió un edificio, su utilidad se infla y su PER se ve bajo. Usa utilidades recurrentes.
2. **Empresas cíclicas**: en el mejor momento del ciclo, una minera o una cementera gana muchísimo y su PER se ve muy bajo… justo antes de que las utilidades caigan. En el peor momento, su PER se ve altísimo. Para estas empresas, el PER puede engañar al revés.
3. **Utilidades negativas**: si la empresa pierde dinero, el PER no tiene sentido.
4. **Diferencias contables y de deuda**: el PER no considera la deuda; dos empresas con el mismo PER pueden tener deudas muy distintas. Por eso existe el VE/EBITDA (lección 8.3).
5. **Recompras**: la UPA puede crecer solo porque hay menos acciones.

## ¿NubeSoft está «tres veces más cara»?

Por PER, sí: pagas 49 veces sus utilidades contra 14 de Tortas. Pero la pregunta correcta es si su crecimiento **justifica** ese múltiplo. Si NubeSoft crece 25 % anual durante cinco años, su UPA casi se triplicaría (1.25⁵ ≈ 3.05) y su PER sobre esas utilidades futuras sería de unas 16 veces. Si su crecimiento se frena, el PER actual resultará carísimo. Eso es lo que verás en la lección 8.4 con el PEG.

## El PER del mercado mexicano

El PER promedio del S&P/BMV IPC ha sido históricamente distinto del de Estados Unidos: el mercado mexicano tiene más empresas de consumo, telecomunicaciones, materiales y financieras, y menos tecnológicas, y además incluye una prima por el riesgo país. Por eso no conviene comparar directamente el PER de una empresa mexicana con el de una estadounidense de otro sector. Compara con empresas parecidas y, si es posible, del mismo mercado.

## El PER y las expectativas

Un PER alto significa que el mercado espera mucho de la empresa. Si cumple, el precio puede mantenerse; si decepciona, aunque sea un poco, el precio puede caer mucho porque el múltiplo se reduce y las utilidades no crecen como se esperaba. Las empresas con PER bajo, en cambio, pueden subir mucho con una sorpresa positiva. A esto se le llama a veces el riesgo de las expectativas.

Por eso, más que el número aislado, importa entender qué espera el mercado y si es razonable.`,
  clave: "**UPA** = utilidad neta ÷ acciones. **PER** = precio ÷ UPA: cuántas veces sus utilidades pagas. Su inverso es el **rendimiento de la utilidad**. Un PER alto o bajo depende de **crecimiento, calidad, riesgo, tasas y sector**: compáralo con pares y con su historia. Trampas: utilidades extraordinarias, **empresas cíclicas**, pérdidas, deuda y recompras.",
  mx: "Muchas apps de casas de bolsa en México muestran el **P/U** de las emisoras. Verifica si usa utilidades de los últimos 12 meses o estimadas, y recuerda que las empresas cíclicas (mineras, cementeras, aerolíneas) pueden verse baratas en el mejor momento de su ciclo. {{v:2026|bmv}}",
  ej: { p: "Minera Sierra Plata (ficticia) cotiza a $64 y gana $3.60 por acción este año, con precios récord de los metales. Hace dos años, con precios bajos, ganaba $1.20.",
    pasos: ["PER actual: 64 ÷ 3.60 ≈ 17.8.", "PER con la utilidad de hace dos años: 64 ÷ 1.20 ≈ 53.3.", "Si los metales regresan a precios normales y la UPA es de unos $2.00: PER ≈ 32.", "En una empresa cíclica, el PER depende mucho del momento del ciclo."],
    r: "Con utilidades de un año excepcional, el PER parece razonable (≈ 18); con utilidades normales, la acción podría estar mucho más cara de lo que parece." },
  real: { t: "Según los datos de Robert Shiller (Universidad de Yale), el PER del índice S&P 500 calculado con utilidades de 12 meses ha promediado aproximadamente 15–16 veces desde finales del siglo XIX, con picos muy altos en burbujas (como en 1999–2000) y niveles bajos en crisis.", f: "Robert Shiller, datos de mercado de acciones de EE. UU.", u: "http://www.econ.yale.edu/~shiller/data.htm", v: "2025" },
  err: ["Comparar PER de sectores muy distintos.", "Creer que un PER bajo siempre significa que la acción está barata.", "Usar el PER en empresas cíclicas sin pensar en el ciclo.", "No preguntar si el PER es histórico o esperado."],
  act: { p: "Con la calculadora C7, calcula UPA, PER y rendimiento de la utilidad de NubeSoft (ficticia): utilidad neta $740 millones, 300 millones de acciones, precio $120.", s: "UPA = 740 ÷ 300 ≈ $2.47. PER = 120 ÷ 2.47 ≈ 48.6 (unas 49 veces). Rendimiento de la utilidad ≈ 2.06 %. Es muy cara salvo que su crecimiento sea alto y sostenido." },
  q: [
    ["PER = …", ["Precio ÷ UPA", "UPA ÷ precio", "Ventas ÷ precio", "Deuda ÷ EBITDA"], 0, "Cuántas veces sus utilidades pagas."],
    ["El rendimiento de la utilidad es…", ["1 ÷ PER", "PER × 2", "El dividendo", "La tasa de Banxico"], 0, "UPA ÷ precio."],
    ["Un PER bajo siempre significa que la acción está barata.", ["Verdadero", "Falso"], 1, "Puede ser una empresa cíclica en su mejor momento o con problemas."],
    ["¿Qué tiende a pasar con los PER del mercado cuando suben mucho las tasas?", ["Suben", "Bajan", "No cambian", "Se duplican"], 1, "Las utilidades futuras valen menos hoy."],
    { t: "gen", g: "per" }
  ],
  res: ["UPA = utilidad neta ÷ acciones.", "PER = precio ÷ UPA; su inverso es el rendimiento de la utilidad.", "El PER depende de crecimiento, calidad, riesgo, tasas y sector.", "Distingue PER histórico de esperado.", "Cuidado con cíclicas, extraordinarios, pérdidas y deuda."],
  g: ["per", "upa", "utilidad-neta", "multiplo", "ciclo-economico"], h: ["C7"] },

{ n: "8.3", t: "Otros múltiplos", min: 45,
  sit: "Diego quiere comparar Telecom Conecta y Cementos Altiplano (ficticias), que tienen mucha deuda, y también Banco Ahorro Popular. Su prima le dice: «Para esas, el PER no basta; usa VE/EBITDA y P/VL». ¿Por qué?",
  obj: ["Calcular P/VL, VE/EBITDA, precio/ventas y rendimiento del flujo libre.", "Elegir el múltiplo adecuado según el tipo de empresa.", "Combinar varios múltiplos para tener una visión más completa."],
  exp: `## Cada múltiplo mira algo distinto

| Múltiplo | Fórmula | Cuándo es útil |
|---|---|---|
| **P/VL** (precio / valor en libros) | Precio ÷ valor en libros por acción | Bancos, aseguradoras, empresas con activos tangibles |
| **VE/EBITDA** | Valor de la empresa ÷ EBITDA | Comparar empresas con distinta deuda; industria, telecomunicaciones, materiales |
| **Precio / ventas** | Valor de mercado ÷ ventas | Empresas que aún no ganan dinero o con márgenes temporalmente bajos |
| **Rendimiento del flujo libre** | Flujo libre ÷ valor de mercado | Ver cuánto efectivo genera la empresa por cada peso que pagas |
| **Rendimiento por dividendo** | Dividendo ÷ precio | Empresas maduras que reparten (lección 6.2) |

## P/VL

Recuerda que el **valor en libros** es el capital contable (lección 7.4). El P/VL compara el precio con lo que vale la empresa «en libros»:

P/VL = valor de mercado ÷ capital contable

Banco Ahorro Popular (ficticio): valor de mercado 55 × 2,000 = 110,000; capital 45,000 → P/VL ≈ **2.4**.

Es útil en **bancos**, porque sus activos (préstamos, inversiones) se registran cerca de su valor y su utilidad depende de su capital. Un banco con ROE alto suele cotizar con P/VL alto; uno con ROE bajo, con P/VL cercano a 1 o menor. Es poco útil en empresas de tecnología o marcas, cuyo valor está en intangibles que no aparecen en el balance.

## VE/EBITDA

El **valor de la empresa** (VE) suma la deuda neta al valor de mercado (lección 5.1). Al dividirlo entre el EBITDA, se compara el precio de **todo el negocio** con su generación operativa, **sin importar cómo se financia**.

Telecom Conecta (ficticia): valor de mercado 14 × 6,000 = 84,000; deuda neta 50,000 − 8,000 = 42,000; VE = 126,000; EBITDA = 18,000 → VE/EBITDA = **7.0 veces**.

Cementos Altiplano (ficticia): valor de mercado 15 × 4,000 = 60,000; deuda neta 22,000 − 3,000 = 19,000; VE = 79,000; EBITDA = 6,000 → VE/EBITDA ≈ **13.2 veces**.

Con el PER solo verías el precio de las acciones; con VE/EBITDA ves también el peso de la deuda. Recuerda el límite del EBITDA: no considera la inversión necesaria para mantener los activos (lección 7.3), así que en negocios con mucho capex conviene revisar también el flujo libre.

## Precio / ventas

Sirve para empresas que **no tienen utilidades** todavía (como Volta, ficticia) o que están en un año malo. Volta: valor de mercado 18.5 × 1,500 = 27,750; ventas 6,000 → precio/ventas ≈ **4.6**. Pero cuidado: vender mucho no sirve de nada si nunca se convierte en utilidad. Un precio/ventas alto exige márgenes futuros altos.

## Rendimiento del flujo libre

rendimiento del flujo libre = flujo libre ÷ valor de mercado

Tortas del Bajío (ficticia): 2,700 ÷ 33,600 ≈ **8.0 %**. Por cada $100 que pagas por la empresa, genera unos $8 de efectivo libre al año. Muchos inversionistas lo prefieren al PER porque el efectivo es más difícil de maquillar que la utilidad.

## Elegir el múltiplo adecuado

| Tipo de empresa | Múltiplos más útiles |
|---|---|
| Banco o aseguradora | P/VL, PER, ROE |
| Industrial o de servicios con deuda | VE/EBITDA, rendimiento del flujo libre, PER |
| Tecnológica de alto crecimiento sin utilidades | Precio/ventas, con mucha cautela |
| Empresa madura y estable | PER, rendimiento por dividendo, flujo libre |
| FIBRA | Precio / flujo por CBFI, rendimiento por distribución, P/VL (valor de los inmuebles) |
| Empresa cíclica | Múltiplos sobre utilidades **promedio del ciclo**, no del año actual |

## Usar varios a la vez

Ningún múltiplo es perfecto. Usar varios ayuda a ver la empresa desde distintos ángulos. Si una empresa se ve barata por PER, cara por VE/EBITDA y con flujo libre negativo, algo no cuadra: tal vez tiene mucha deuda o utilidades extraordinarias. Si se ve barata por todos los ángulos, conviene preguntarse **por qué**: ¿hay un problema que el mercado ve y tú no?

## Comparar con pares e historia

Igual que con el PER, estos múltiplos se interpretan comparando con empresas similares y con el promedio histórico de la propia empresa. Una aerolínea con VE/EBITDA de 6 puede ser cara si sus pares cotizan a 4, y una empresa de agua embotellada con 12 puede ser barata si históricamente cotiza a 15 y su negocio no ha empeorado.

## Un tablero de múltiplos

Una forma práctica de trabajar es armar un pequeño tablero con 4 o 5 empresas comparables y, para cada una, PER, VE/EBITDA, P/VL, rendimiento del flujo libre, crecimiento esperado y deuda neta / EBITDA. Al verlas juntas notarás rápidamente cuál está más cara o más barata y, sobre todo, tendrás que explicar **por qué**.

Esa explicación (más crecimiento, menos deuda, mejor foso o, al contrario, problemas) es el verdadero resultado del análisis, más que los números en sí.`,
  clave: "**P/VL** (precio ÷ valor en libros): bancos y activos tangibles. **VE/EBITDA**: compara el precio de todo el negocio, incluida la deuda. **Precio/ventas**: empresas sin utilidades (con cautela). **Rendimiento del flujo libre** = flujo libre ÷ valor de mercado. Elige el múltiplo según el tipo de empresa y usa varios a la vez.",
  mx: "Para los bancos mexicanos que cotizan, el **P/VL** y el **ROE** son referencias comunes; para FIBRAs, se usan el rendimiento por distribución y el valor de los inmuebles. Los reportes de las emisoras en la BMV y BIVA tienen los datos para calcular estos múltiplos. {{v:2026|bmv}}",
  ej: { p: "Compara Tortas del Bajío y Farmacias Salud Total (ficticias). Tortas: valor de mercado 33,600; deuda neta 700; EBITDA 4,200; utilidad neta 2,400. Farmacias: precio 33 × 900 = 29,700; deuda neta 3,000 − 1,200 = 1,800; EBITDA 2,300; utilidad neta 1,030.",
    pasos: ["Tortas: VE = 34,300; VE/EBITDA ≈ 8.2; PER = 33,600 ÷ 2,400 = 14.", "Farmacias: VE = 31,500; VE/EBITDA ≈ 13.7; PER = 29,700 ÷ 1,030 ≈ 28.8.", "Farmacias es más cara por ambos múltiplos.", "Pregunta: ¿crece más rápido o es más estable para justificarlo?"],
    r: "Tortas cotiza a ~8 veces EBITDA y 14 veces utilidades; Farmacias a ~14 y ~29. Farmacias necesita crecer mucho más para justificar su precio." },
  real: { t: "El profesor Aswath Damodaran (NYU Stern) publica cada año múltiplos promedio por sector (PER, VE/EBITDA, P/VL, precio/ventas) para Estados Unidos, mercados emergentes y otras regiones; muestran diferencias muy grandes entre industrias.", f: "Aswath Damodaran, «Multiples by Sector»", u: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datacurrent.html", v: "2025" },
  err: ["Usar el PER en empresas muy endeudadas sin mirar el VE/EBITDA.", "Usar P/VL en empresas cuyo valor está en intangibles.", "Fiarse del precio/ventas sin preguntar si algún día habrá utilidades.", "Usar un solo múltiplo para decidir."],
  act: { p: "Calcula el P/VL de Banco Ahorro Popular (ficticio) y su ROE (utilidad neta: 30,000 − 12,000 − 9,000 − 500 − 2,500 = 6,000; capital 45,000). ¿Es coherente su P/VL con su ROE?", s: "P/VL = 110,000 ÷ 45,000 ≈ 2.4. ROE = 6,000 ÷ 45,000 ≈ 13.3 %. Un ROE de 13 % con P/VL de 2.4 parece algo exigente; bancos con ROE de 20 % suelen justificar P/VL más altos. Habría que comparar con pares y con el crecimiento esperado." },
  q: [
    ["¿Para qué tipo de empresa es especialmente útil el P/VL?", ["Software", "Bancos", "Empresas sin activos", "Startups"], 1, "Sus activos están cerca de su valor."],
    ["¿Qué ventaja tiene el VE/EBITDA sobre el PER?", ["Considera la deuda", "Ignora las ventas", "Es más alto", "No usa números"], 0, "Compara el precio de todo el negocio."],
    ["El precio/ventas es útil para empresas…", ["Que todavía no tienen utilidades", "Que pagan muchos dividendos", "Sin ventas", "Bancarias"], 0, "Con mucha cautela."],
    ["Rendimiento del flujo libre = …", ["Flujo libre ÷ valor de mercado", "Ventas ÷ precio", "Dividendo ÷ utilidad", "Deuda ÷ EBITDA"], 0, "Efectivo por cada peso pagado."],
    { t: "num", p: "Valor de mercado 50,000, deuda 15,000, efectivo 5,000 y EBITDA 6,000. ¿VE/EBITDA?", r: 10, u: "veces", tol: 0.001, e: "VE = 50,000 + 15,000 − 5,000 = 60,000; 60,000 ÷ 6,000 = 10." }
  ],
  res: ["P/VL sirve en bancos y empresas con activos tangibles.", "VE/EBITDA compara todo el negocio, incluida la deuda.", "Precio/ventas, solo con cautela en empresas sin utilidades.", "El rendimiento del flujo libre mira el efectivo real.", "Usa varios múltiplos y compara con pares e historia."],
  g: ["p-vl", "valor-empresa", "ebitda", "flujo-libre", "multiplo", "valor-libros"], h: ["C7", "C12"] },

{ n: "8.4", t: "Crecimiento", min: 40, e: true,
  sit: "NubeSoft (ficticia) crece 25 % al año. Su presentación dice que seguirá así «durante la próxima década». Diego quiere saber cómo evaluar si ese crecimiento es real, sostenible y si justifica su PER de 49.",
  obj: ["Calcular tasas de crecimiento compuesto de ventas y utilidades.", "Evaluar la calidad y sostenibilidad del crecimiento.", "Usar el PEG para relacionar valuación y crecimiento."],
  exp: `## Medir el crecimiento

La forma correcta de medir el crecimiento de varios años es la **tasa de crecimiento anual compuesta** (la misma idea del rendimiento anualizado, lección 6.3):

crecimiento anual compuesto = (valor final ÷ valor inicial)^(1 ÷ años) − 1

Si las ventas pasaron de 1,500 a 4,500 en 5 años: (4,500 ÷ 1,500)^(1/5) − 1 = 3^(0.2) − 1 ≈ **24.6 % anual**.

Mide el crecimiento de varias cosas: **ventas**, **utilidad de operación**, **utilidad por acción** y **flujo libre**. Lo ideal es que crezcan de forma parecida; si la UPA crece mucho más que las ventas, pregunta por qué (¿márgenes mejores?, ¿recompras?, ¿partidas extraordinarias?).

## La calidad del crecimiento

No todo crecimiento vale lo mismo:

| Crecimiento de mejor calidad | Crecimiento de peor calidad |
|---|---|
| **Orgánico**: más clientes, más ventas por cliente, mejores precios | Solo por **adquisiciones** pagadas caras |
| Con **márgenes estables o crecientes** | Con márgenes que se reducen (vendiendo más barato) |
| Con **flujo de efectivo** que acompaña | Sin flujo: crece pero consume efectivo |
| Financiado con recursos propios | Financiado con deuda creciente o emitiendo acciones |
| En un **mercado grande** que aún tiene espacio | En un mercado pequeño casi saturado |
| Con **ROIC alto** en las nuevas inversiones | Con ROIC bajo (crece destruyendo valor) |

Recuerda la lección 7.7: crecer solo crea valor si el dinero invertido rinde más de lo que cuesta.

## ¿Es sostenible?

Las tasas de crecimiento muy altas **casi nunca** se mantienen mucho tiempo:

- **Matemática**: crecer 25 % anual durante 10 años multiplica el tamaño por 9.3. Una empresa grande tendría que volverse gigantesca.
- **Competencia**: los negocios muy rentables atraen competidores.
- **Saturación**: tarde o temprano, el mercado se llena.

Los estudios sobre crecimiento de empresas muestran que las tasas altas tienden a **regresar hacia el promedio** con el tiempo, y que muy pocas empresas logran crecer a tasas muy altas durante una década. Por eso conviene ser escéptico con las proyecciones de «crecimiento sostenido por diez años».

## El PEG: valuación ajustada por crecimiento

El **PEG** relaciona el PER con el crecimiento esperado de las utilidades:

PEG = PER ÷ crecimiento anual esperado de la UPA (en %)

- NubeSoft: PER 49 ÷ crecimiento 25 ≈ **2.0**.
- Tortas del Bajío: PER 14 ÷ crecimiento 7 = **2.0**.

Con esta medida, las dos empresas «cuestan» parecido en relación con su crecimiento. Peter Lynch popularizó la idea de que un PEG cercano a 1 o menor podía indicar una acción razonable. El PEG es útil como primer filtro, pero tiene límites: depende de una **estimación** de crecimiento (que puede fallar) y no considera la calidad, el riesgo ni la deuda.

## Lo que implica un PER alto

Un ejercicio útil es preguntar: **¿qué crecimiento necesita la empresa para justificar su precio?** Si NubeSoft cotiza a 49 veces y queremos que en 5 años su PER sea de 20 (un múltiplo más normal), su UPA tendría que crecer (49 ÷ 20)^(1/5) − 1 ≈ **19.6 % anual** solo para que el precio se mantenga igual. Si queremos además ganar 10 % anual, necesitaría crecer más de 30 % anual durante cinco años. Así se ve cuán exigentes son las expectativas que ya están en el precio.

## Para Diego

NubeSoft puede ser una gran empresa, pero su precio ya supone muchos años de crecimiento alto. Si el crecimiento se frena a 12 %, su precio podría caer mucho aunque la empresa siga siendo rentable. Antes de comprar, Diego debe preguntarse qué tan seguro está de que el crecimiento continuará y qué pasaría si no.

## Crecimiento y dilución

Algunas empresas crecen emitiendo acciones nuevas una y otra vez, ya sea para financiar adquisiciones o para pagar a sus empleados. Sus ventas y su utilidad total crecen, pero la utilidad **por acción** crece mucho menos, porque se reparte entre más acciones. Para el accionista lo que importa es el crecimiento por acción, no el crecimiento total. Revisa cómo cambió el número de acciones en circulación en los últimos años.

## Crecimiento y tamaño del mercado

Una pregunta útil es: ¿qué tan grande puede llegar a ser esta empresa? Si NubeSoft ya vende software al 20 % de las pymes de su país, crecer 25 % anual por diez años implicaría venderle a muchas más empresas de las que existen. Estimar el tamaño del mercado ayuda a detectar proyecciones imposibles.

## Crecimiento contra precio

Por último, recuerda la lección 8.1: el crecimiento futuro ya está, en buena parte, reflejado en el precio. Ganarás más que el mercado solo si la empresa crece **más de lo que el precio ya supone**.

En resumen: mide bien, revisa la calidad y compara con lo que el precio ya descuenta.

Sé escéptico, pero no cínico.`,
  clave: "Mide el crecimiento con la tasa **anual compuesta**: (final ÷ inicial)^(1/años) − 1. Evalúa su **calidad** (orgánico, con márgenes y flujo, con ROIC alto) y su **sostenibilidad** (las tasas altas suelen regresar al promedio). **PEG** = PER ÷ crecimiento esperado de la UPA: útil como filtro, no como respuesta.",
  mx: "Revisa el crecimiento de las emisoras mexicanas en sus reportes anuales de varios años. Muchas reportan su crecimiento por país o segmento y su crecimiento «orgánico» (sin adquisiciones). Compara con el crecimiento de la economía y del sector. {{v:2026|bmv}}",
  ej: { p: "Una empresa ficticia cotiza con PER de 30. Si en 5 años su PER bajara a 18, ¿cuánto debe crecer su UPA al año para que el precio no baje? ¿Y para que el precio suba 8 % anual?",
    pasos: ["Para que el precio no cambie: la UPA debe crecer lo que baja el PER: (30 ÷ 18)^(1/5) − 1 ≈ 10.8 % anual.", "Para que el precio suba 8 % anual en 5 años: el precio debe multiplicarse por 1.08⁵ ≈ 1.469.", "La UPA debe multiplicarse por 1.469 × (30 ÷ 18) ≈ 2.45.", "Crecimiento anual de la UPA: 2.45^(1/5) − 1 ≈ 19.6 %."],
    r: "Necesita crecer ~10.8 % anual solo para no perder, y ~19.6 % anual para que la acción suba 8 % al año." },
  real: { t: "Estudios académicos sobre el crecimiento de las utilidades de las empresas (por ejemplo, Chan, Karceski y Lakonishok, «The Level and Persistence of Growth Rates», Journal of Finance, 2003) encontraron poca persistencia en las tasas de crecimiento altas y que muy pocas empresas mantienen un crecimiento muy alto durante muchos años.", f: "Chan, L., Karceski, J. y Lakonishok, J. (2003). Journal of Finance, 58(2)", u: "", v: "2003" },
  err: ["Proyectar tasas de crecimiento altísimas durante muchos años.", "No distinguir crecimiento orgánico del comprado con adquisiciones.", "Ignorar si el crecimiento genera efectivo o lo consume.", "Usar el PEG como si fuera una respuesta definitiva."],
  act: { p: "Calcula el crecimiento anual compuesto de una empresa cuyas ventas pasaron de 800 a 1,400 en 4 años y cuya UPA pasó de $2.00 a $3.20. ¿Crecen parecido? ¿Qué preguntarías?", s: "Ventas: (1,400 ÷ 800)^(1/4) − 1 ≈ 15.0 %. UPA: (3.20 ÷ 2.00)^(1/4) − 1 ≈ 12.5 %. La UPA crece menos que las ventas: ¿bajaron los márgenes?, ¿emitió acciones (dilución)?, ¿subieron los intereses?" },
  q: [
    ["¿Cómo se calcula el crecimiento anual compuesto?", ["(final ÷ inicial)^(1/años) − 1", "(final − inicial) ÷ años", "final × años", "inicial ÷ final"], 0, "Igual que un rendimiento anualizado."],
    ["¿Cuál es crecimiento de mejor calidad?", ["Solo por adquisiciones caras", "Orgánico, con márgenes estables y flujo de efectivo", "Con márgenes que se reducen", "Financiado con deuda creciente"], 1, "Crea valor de forma sostenible."],
    ["Las tasas de crecimiento muy altas suelen mantenerse por décadas.", ["Verdadero", "Falso"], 1, "Tienden a regresar al promedio."],
    ["PEG = …", ["PER ÷ crecimiento esperado de la UPA", "Precio ÷ ventas", "Deuda ÷ EBITDA", "Dividendo ÷ precio"], 0, "Relaciona valuación y crecimiento."],
    { t: "num", p: "Ventas de 2,000 a 3,200 en 5 años. ¿Crecimiento anual compuesto en %?", r: 9.86, u: "%", tol: 0.01, e: "(3,200 ÷ 2,000)^(1/5) − 1 = 1.6^0.2 − 1 ≈ 9.86 %." }
  ],
  res: ["Mide el crecimiento con la tasa anual compuesta.", "Evalúa ventas, utilidades, UPA y flujo juntos.", "El crecimiento de calidad es orgánico, rentable y con flujo.", "Las tasas altas rara vez se sostienen por muchos años.", "El PEG ayuda a relacionar precio y crecimiento."],
  g: ["crecimiento", "peg", "per", "upa", "roic"], h: ["C7"] },
{ n: "8.5", t: "Ventajas competitivas", min: 45, e: true,
  sit: "Aguas Purificadas Manantial (ficticia) tiene márgenes altos desde hace 15 años. Diego se pregunta por qué ningún competidor le ha quitado esos márgenes vendiendo más barato. ¿Qué la protege?",
  obj: ["Explicar qué es una ventaja competitiva duradera («foso»).", "Identificar los principales tipos de ventajas competitivas.", "Evaluar si una ventaja es sostenible o se está erosionando."],
  exp: `## El foso del castillo

Warren Buffett usa la imagen de un **castillo rodeado por un foso**: el castillo es el negocio rentable, y el foso es lo que impide que los competidores lo ataquen. En una economía competitiva, cuando un negocio gana mucho dinero, aparecen competidores que ofrecen lo mismo más barato hasta que las ganancias bajan a niveles normales. Las empresas que mantienen **rentabilidades altas durante muchos años** (ROIC alto y estable, lección 7.7) suelen tener algún **foso**: una **ventaja competitiva duradera**.

## Los principales tipos de fosos

| Tipo | Qué es | Ejemplos generales |
|---|---|---|
| **Marca** | Los clientes prefieren el producto y pagan más por él | Bebidas, productos de consumo, artículos de lujo |
| **Costos bajos** | Produce o distribuye más barato que nadie por escala, procesos o ubicación | Grandes cadenas de autoservicio, cementeras con canteras cercanas |
| **Efecto de red** | El producto vale más cuanta más gente lo usa | Redes de pago con tarjeta, bolsas de valores, plataformas de mercado |
| **Costo de cambio** | Cambiar a otro proveedor es caro, lento o riesgoso para el cliente | Software empresarial, sistemas bancarios, ecosistemas de dispositivos |
| **Activos intangibles** | Patentes, licencias, concesiones o permisos difíciles de obtener | Farmacéuticas con patentes, concesiones de aeropuertos o autopistas |
| **Escala eficiente** | El mercado solo da espacio para uno o pocos competidores rentables | Aeropuertos regionales, redes de gasoductos |

Una empresa puede tener varios fosos al mismo tiempo, y eso la hace más resistente.

## Señales de que existe un foso

- **ROIC alto y estable** durante muchos años, por encima del costo de capital.
- **Márgenes estables** incluso en recesiones o con inflación (poder de precio).
- **Participación de mercado** estable o creciente.
- Clientes que **regresan** y pocos que se van.
- Competidores que intentan entrar y **fracasan**.

## Lo que no es un foso

- **Un buen producto** por sí solo: si es fácil de copiar, no protege.
- **Un gran director** por sí solo: los directores cambian.
- **Crecer rápido**: muchas empresas crecen en mercados sin barreras y luego ven caer sus márgenes.
- **Ser el primero**: muchas empresas pioneras fueron superadas por otras.

## Los fosos se erosionan

Ninguna ventaja es eterna. La tecnología, la regulación y los cambios en los hábitos de los consumidores pueden secar un foso:

- Los periódicos impresos tuvieron durante décadas un foso por sus anuncios clasificados; internet lo eliminó.
- Las tiendas de discos y de renta de películas perdieron su negocio con la música y el video digitales.
- Una patente vence y aparecen competidores genéricos.
- Una nueva regulación puede abrir un mercado protegido.

Por eso hay que preguntarse no solo si hay un foso, sino si se está **ampliando** o **reduciendo**: ¿los márgenes y el ROIC se mantienen?, ¿aparecen nuevos competidores con éxito?, ¿cambia el comportamiento de los clientes?

## Aguas Manantial (ficticia)

¿Qué podría protegerla? Una **marca** reconocida que le permite cobrar más que las marcas propias de los supermercados; una red de **distribución** con camiones y acuerdos con miles de tiendas (costos y escala); y quizá concesiones de manantiales (activos intangibles). Riesgos: cambios en hábitos (purificadores en casa), regulación de envases plásticos y la competencia de marcas más baratas. Si sus márgenes se mantuvieron 15 años, es una señal de que su foso ha funcionado; si empiezan a bajar, Diego debe investigar.

## Por qué importa al valuar

Una empresa con un foso amplio puede **reinvertir** sus utilidades a tasas altas durante mucho tiempo, y eso justifica pagar múltiplos más altos. Una empresa sin foso puede tener un gran año, pero sus utilidades tenderán a regresar a niveles normales. El foso conecta la **calidad** (lección 8.1) con el **valor**.

## Fosos en la Bolsa Escuela

En las 12 empresas ficticias de la Bolsa Escuela hay ejemplos de todo: Aguas Manantial tiene marca y distribución; Fibra Naves tiene inmuebles bien ubicados difíciles de replicar; Telecom Conecta tiene una red costosa y una concesión; en cambio, Moda Rápida Norte y Aerolíneas Colibrí compiten en mercados con pocas barreras, por eso sus márgenes son bajos y variables. Revisa sus fichas y piensa qué protegería a cada una.

## El foso y la dirección

Un foso no se mantiene solo: la dirección debe invertir para reforzarlo (publicidad que mantiene la marca, tecnología que reduce costos, servicio que evita que los clientes se vayan). Una dirección que recorta esas inversiones para mostrar más utilidades hoy puede estar secando el foso de mañana.

## Preguntas para identificar un foso

- Si un competidor con mucho dinero quisiera quitarle clientes a esta empresa, ¿qué le costaría?
- ¿Los clientes pagarían un poco más por seguir con ella?
- ¿Sus márgenes resistieron la última crisis?

Si las respuestas son «mucho», «sí» y «sí», probablemente hay un foso.`,
  clave: "Una **ventaja competitiva duradera** («foso») protege la rentabilidad de la competencia: **marca, costos bajos, efecto de red, costo de cambio, intangibles** (patentes, concesiones) y **escala eficiente**. Señal típica: **ROIC alto y estable** por años. Los fosos **se erosionan**: revisa si se amplían o se reducen.",
  mx: "En México, algunas ventajas competitivas comunes en emisoras de la BMV son las **concesiones** (aeropuertos, autopistas, telecomunicaciones), las **marcas** de consumo y las **redes de distribución**. La **Comisión Nacional Antimonopolio** (antes Cofece) vigila que esas posiciones no se usen para abusar del mercado, lo que también puede limitar los fosos. {{v:2026|dof}}",
  ej: { p: "Compara el ROIC de dos empresas ficticias durante 6 años. A: 22 %, 21 %, 23 %, 22 %, 21 %, 22 %. B: 30 %, 25 %, 18 %, 12 %, 9 %, 8 %.",
    pasos: ["A mantiene un ROIC alto y estable: señal de un foso que funciona.", "B empezó con un ROIC muy alto, pero cae año tras año.", "La caída de B sugiere que competidores están entrando o que su ventaja se erosiona.", "Al valuar, A justifica múltiplos más altos que B, aunque B haya tenido un año inicial espectacular."],
    r: "A parece tener un foso; B parece estar perdiendo el suyo." },
  real: { t: "Warren Buffett ha descrito en sus cartas y en las reuniones de accionistas de Berkshire Hathaway su preferencia por negocios con «fosos» amplios y duraderos, y ha citado ejemplos como marcas de consumo y negocios con costos bajos.", f: "Cartas a los accionistas de Berkshire Hathaway; Morningstar, metodología de «economic moat»", u: "https://www.berkshirehathaway.com/letters/letters.html", v: "2025" },
  err: ["Confundir un buen producto o un gran crecimiento con un foso.", "Creer que los fosos son eternos.", "No revisar si la rentabilidad se mantiene con los años.", "Pagar cualquier precio por una empresa con foso."],
  act: { p: "Elige dos empresas que conozcas (reales o de la Bolsa Escuela) e identifica qué tipo de foso podrían tener, qué evidencia lo apoyaría y qué podría erosionarlo.", s: "Ejemplo: una red de tarjetas de pago (efecto de red; evidencia: márgenes y ROIC muy altos por años; riesgo: nuevos sistemas de pago y regulación). Una aerolínea (casi sin foso; evidencia: márgenes bajos y variables; riesgo: competencia y combustible)." },
  q: [
    ["¿Qué es un «foso» en inversión?", ["Una caída del precio", "Una ventaja competitiva duradera que protege la rentabilidad", "Un tipo de bono", "Un impuesto"], 1, "Imagen de Warren Buffett."],
    ["¿Qué tipo de foso tiene un producto que vale más cuanta más gente lo usa?", ["Marca", "Efecto de red", "Costos bajos", "Patente"], 1, "Por ejemplo, redes de pago."],
    ["¿Qué señal sugiere que una empresa tiene foso?", ["ROIC alto y estable por muchos años", "Un año de ventas récord", "Muchos anuncios", "Un director famoso"], 0, "La rentabilidad se sostiene."],
    ["Los fosos nunca se erosionan.", ["Verdadero", "Falso"], 1, "La tecnología y la regulación pueden secarlos."],
    ["Una concesión de autopista es un ejemplo de…", ["Activo intangible o escala eficiente", "Efecto de red", "Marca", "Ninguno"], 0, "Difícil de replicar."]
  ],
  res: ["Un foso protege la rentabilidad de la competencia.", "Tipos: marca, costos, red, costo de cambio, intangibles y escala eficiente.", "Señal: ROIC alto y estable durante años.", "Los fosos se erosionan: revisa su evolución.", "Un foso amplio justifica más valor, no cualquier precio."],
  g: ["foso", "roic", "margen-bruto", "valor-intrinseco"], h: [] },

{ n: "8.6", t: "La dirección y el gobierno corporativo", min: 35,
  sit: "Diego descubre que el director general de una empresa ficticia también es su accionista de control, preside el consejo y le renta los edificios a la empresa a través de otra compañía suya. ¿Es un problema?",
  obj: ["Evaluar la calidad y los incentivos de la dirección.", "Revisar el gobierno corporativo: consejo, independencia, partes relacionadas.", "Reconocer señales de buena y mala asignación de capital."],
  exp: `## El jinete y el caballo

Un buen negocio es como un buen caballo; la dirección es el jinete. Un mal jinete puede desperdiciar un gran caballo, y un buen jinete puede sacar lo mejor de uno mediano. Evaluar a la dirección es más difícil que leer números, pero es parte esencial del análisis.

## Qué evaluar de la dirección

1. **Capacidad**: ¿cumple lo que promete? Compara lo que dijeron hace dos o tres años con lo que realmente pasó.
2. **Honestidad y claridad**: ¿explican los problemas con franqueza o los esconden? ¿Sus cartas y reportes son claros o confusos?
3. **Asignación de capital**: ¿qué hacen con el dinero que genera la empresa? Es quizá la tarea más importante de un director.
4. **Incentivos**: ¿cómo se les paga? ¿Su compensación premia crear valor a largo plazo o inflar resultados de corto plazo?
5. **Alineación**: ¿tienen acciones de la empresa con su propio dinero?

## La asignación de capital

Con el flujo libre, la dirección puede:

| Opción | Cuándo tiene sentido |
|---|---|
| **Reinvertir** en el negocio | Si los nuevos proyectos tienen ROIC alto |
| **Adquirir** otras empresas | Si se compran a buen precio y tienen sentido estratégico |
| **Pagar deuda** | Si la deuda es alta o cara |
| **Pagar dividendos** | Si no hay mejores usos y el negocio es maduro |
| **Recomprar acciones** | Si la acción está por debajo de su valor (lección 2.5) |

Señales de **mala** asignación: adquisiciones caras y frecuentes que no generan rentabilidad («crecer por crecer»), recompras cuando la acción está muy cara, inversiones en negocios ajenos sin explicación, endeudarse para pagar dividendos.

## El gobierno corporativo

El **gobierno corporativo** son las reglas y órganos que controlan cómo se dirige la empresa y protegen a todos los accionistas. En una empresa que cotiza, revisa:

- **Consejo de administración**: ¿cuántos consejeros independientes hay? ¿Tienen experiencia relevante? ¿El presidente del consejo y el director general son la misma persona?
- **Comités**: de auditoría y de prácticas societarias, presididos por independientes.
- **Accionista de control**: ¿quién controla la empresa y con qué porcentaje? ¿Hay series de acciones con más votos?
- **Operaciones con partes relacionadas**: compras, ventas, rentas o préstamos entre la empresa y empresas del accionista de control o de los directivos. No siempre son malas, pero deben hacerse a precios de mercado y con aprobación de independientes.
- **Remuneración**: cuánto ganan el consejo y los directivos, y cómo se determina.
- **Historial**: sanciones, litigios, problemas con minoritarios.

## El caso de la situación inicial

Que el director general sea el accionista de control no es malo en sí: muchas empresas familiares mexicanas exitosas funcionan así, y tener a un dueño al frente puede alinear los intereses con el largo plazo. Pero si además preside el consejo y le **renta los edificios a la empresa** a través de otra compañía suya, hay un **conflicto de interés**: podría cobrarle a la empresa rentas altas que lo benefician a él a costa de los demás accionistas. Diego debería revisar si esas rentas están a precio de mercado, si las aprobó el comité de prácticas societarias y cuánto representan.

## Señales positivas y negativas

| Positivas | Negativas |
|---|---|
| Directivos con acciones propias, compradas con su dinero | Ventas masivas de acciones de los directivos |
| Explicaciones claras de los errores | Promesas exageradas y cambios constantes de estrategia |
| Consejo con independientes reales | Consejo de amigos y familiares sin experiencia |
| Pocas operaciones con partes relacionadas, bien explicadas | Muchas operaciones relacionadas sin detalle |
| Remuneración ligada a resultados de largo plazo | Bonos enormes aunque la empresa vaya mal |

## Para Diego

La dirección y el gobierno corporativo no aparecen en una sola razón financiera, pero pueden destruir o crear mucho valor. Diego lee la sección de gobierno corporativo del informe anual, revisa las operaciones con partes relacionadas y compara las promesas de la dirección con los resultados. Si algo le incomoda, puede simplemente elegir otra empresa.

## Escuchar a la dirección

Las cartas anuales del director general y las llamadas de resultados dicen mucho de una dirección. Algunas señales positivas: reconocer errores con claridad, explicar los números sin jerga excesiva, hablar de largo plazo y de cómo usarán el capital. Señales negativas: culpar siempre a factores externos, cambiar las métricas que se destacan cada año y prometer resultados espectaculares.

## Empresas familiares

En México muchas emisoras son controladas por familias. Hay casos de gran éxito, con visión de largo plazo y buena gobernanza, y casos de conflictos entre la familia y los minoritarios. El control familiar no es bueno ni malo en sí: lo que importa es cómo se protege a los demás accionistas.

Lee también las notas sobre remuneración de directivos.`,
  clave: "Evalúa a la dirección por su **capacidad, honestidad, asignación de capital, incentivos** y **alineación** (¿tiene acciones?). Revisa el **gobierno corporativo**: consejeros independientes, comités, accionista de control y **operaciones con partes relacionadas** (posibles conflictos de interés). Una mala asignación de capital destruye valor aunque el negocio sea bueno.",
  mx: "La **Ley del Mercado de Valores** exige a las S.A.B. consejeros independientes y comités de auditoría y prácticas societarias, que revisan las operaciones con partes relacionadas. El **Código de Principios y Mejores Prácticas de Gobierno Corporativo** del Consejo Coordinador Empresarial es una referencia en México. Revisa el informe anual de cada emisora. {{v:2026|dof}}",
  ej: { p: "Una empresa ficticia generó $1,000 millones de flujo libre al año durante 5 años. Usó $3,500 millones en adquisiciones con ROIC de 4 %, $1,000 en dividendos y $500 en recompras cuando su PER era de 40. Su costo de capital es 10 %.",
    pasos: ["Total usado: 3,500 + 1,000 + 500 = $5,000 millones, igual a su flujo libre acumulado.", "Las adquisiciones rinden 4 %, menos que el costo de capital de 10 %: destruyen valor.", "Las recompras se hicieron con la acción muy cara (PER 40): probablemente pagó de más.", "Solo los dividendos devolvieron dinero sin destruir valor."],
    r: "Mala asignación de capital: la mayor parte del dinero se invirtió por debajo de su costo." },
  real: { t: "El Consejo Coordinador Empresarial publica en México el Código de Principios y Mejores Prácticas de Gobierno Corporativo, que recomienda, entre otras cosas, la independencia del consejo, comités de auditoría y la revisión de operaciones con partes relacionadas.", f: "Consejo Coordinador Empresarial, Código de Principios y Mejores Prácticas de Gobierno Corporativo", u: "https://www.cce.org.mx", v: "2018" },
  err: ["Ignorar las operaciones con partes relacionadas.", "Confiar en la dirección solo por su carisma o por sus presentaciones.", "No comparar lo prometido con lo logrado.", "Aplaudir adquisiciones solo porque hacen crecer las ventas."],
  act: { p: "En el informe anual de una emisora real, busca la sección de gobierno corporativo y anota: número de consejeros y cuántos son independientes, quién es el accionista de control y si hay operaciones con partes relacionadas.", s: "Respuesta según la empresa. Fíjate si los independientes son mayoría o minoría, si el presidente del consejo es también director general, y qué monto representan las operaciones con partes relacionadas respecto a las ventas." },
  q: [
    ["¿Qué es la asignación de capital?", ["Cómo la dirección usa el dinero que genera la empresa", "El número de acciones", "El capital social inicial", "El IVA"], 0, "Reinversión, adquisiciones, deuda, dividendos o recompras."],
    ["Recomprar acciones cuando están muy caras…", ["Crea valor siempre", "Puede destruir valor", "Es obligatorio", "No tiene efecto"], 1, "Se paga de más con el dinero de los accionistas."],
    ["¿Qué son las operaciones con partes relacionadas?", ["Ventas a clientes normales", "Operaciones entre la empresa y empresas o personas vinculadas a sus dueños o directivos", "Recompras", "Dividendos"], 1, "Pueden generar conflictos de interés."],
    ["Que los directivos tengan acciones compradas con su dinero suele ser una señal positiva.", ["Verdadero", "Falso"], 0, "Alinea sus intereses con los de los accionistas."],
    ["Adquisiciones con ROIC menor que el costo de capital…", ["Crean valor", "Destruyen valor", "No importan", "Bajan los impuestos"], 1, "Rinden menos de lo que cuestan."]
  ],
  res: ["La dirección es el jinete: puede desperdiciar o potenciar el negocio.", "Evalúa capacidad, honestidad, asignación de capital, incentivos y alineación.", "Revisa el consejo, los comités y el accionista de control.", "Las operaciones con partes relacionadas pueden esconder conflictos.", "Compara lo prometido con lo logrado."],
  g: ["gobierno-corporativo", "consejo-administracion", "accionista-control", "recompra", "roic"], h: [] },

{ n: "8.7", t: "Flujos descontados: la idea sencilla", min: 50,
  sit: "Diego escucha que «una empresa vale lo que generará en efectivo en el futuro, traído a valor de hoy». Le suena lógico pero abstracto. ¿Cómo se hace ese cálculo y qué tan confiable es?",
  obj: ["Explicar el valor presente y por qué un peso de mañana vale menos que uno de hoy.", "Realizar una valuación por flujos descontados sencilla.", "Evaluar la sensibilidad del resultado a los supuestos."],
  exp: `## Un peso hoy vale más que un peso mañana

Si te ofrecen $1,000 hoy o $1,000 dentro de un año, eliges hoy: puedes invertirlos y tener más en un año, y además hay incertidumbre sobre el futuro. Por eso los flujos futuros se **descuentan**: se calcula cuánto valen **hoy**.

valor presente = flujo futuro ÷ (1 + tasa)^años

Con una tasa de 10 %, $1,000 dentro de un año valen hoy 1,000 ÷ 1.10 = $909; dentro de 5 años, 1,000 ÷ 1.10⁵ = $621.

## La idea de los flujos descontados

Una empresa vale, en teoría, la suma del valor presente de **todo el efectivo** que generará para sus dueños en el futuro. El método de **flujos descontados** (*DCF*) lo estima así:

1. **Proyectar el flujo libre** de los próximos años (por ejemplo, 5 a 10).
2. Estimar un **valor terminal**: el valor de todos los flujos después de esos años, suponiendo un crecimiento perpetuo modesto.
3. **Descontar** todo a una **tasa de descuento** que refleje el riesgo (el rendimiento mínimo que exiges).
4. Sumar: eso da el **valor de la empresa**. Restar la **deuda neta** da el **valor del capital**; dividir entre las acciones da el **valor por acción**.

## Un ejemplo paso a paso

Con los valores iniciales de la calculadora **C9** (empresa ficticia): flujo libre actual $500 millones, crecimiento de 8 % anual por 5 años, tasa de descuento de 12 %, crecimiento perpetuo de 3 %, deuda neta de $800 millones y 200 millones de acciones.

| Año | Flujo libre | Factor de descuento (1.12^t) | Valor presente |
|---|---|---|---|
| 1 | 540.0 | 1.120 | 482.1 |
| 2 | 583.2 | 1.254 | 464.9 |
| 3 | 629.9 | 1.405 | 448.3 |
| 4 | 680.2 | 1.574 | 432.3 |
| 5 | 734.7 | 1.762 | 416.9 |
| **Suma** | | | **2,244.6** |

Valor terminal al año 5 = flujo del año 5 × (1 + 3 %) ÷ (12 % − 3 %) = 734.7 × 1.03 ÷ 0.09 ≈ 8,408. Valor presente del terminal = 8,408 ÷ 1.762 ≈ **4,770.8**.

- Valor de la empresa: 2,244.6 + 4,770.8 ≈ **7,015**.
- Menos deuda neta: 7,015 − 800 = **6,215**.
- Por acción: 6,215 ÷ 200 ≈ **$31.08**.

## La gran advertencia: sensibilidad

Observa que el valor terminal representa **más de dos terceras partes** del valor total: el resultado depende muchísimo de lo que supongas para el largo plazo. Y pequeños cambios en los supuestos mueven mucho el resultado:

| Cambio | Valor por acción aproximado |
|---|---|
| Caso base (12 % de descuento, 8 % de crecimiento) | $31 |
| Tasa de descuento de 10 % | ≈ $41 |
| Tasa de descuento de 14 % | ≈ $25 |
| Crecimiento de 4 % los primeros 5 años | ≈ $26 |
| Crecimiento de 12 % los primeros 5 años | ≈ $37 |

(Prueba estos casos en la calculadora C9.) Un cambio de solo dos puntos en la tasa de descuento cambia el valor entre 20 % y 35 %. Por eso un DCF **no da «el» valor**, sino un **rango** que depende de supuestos razonables.

## Cómo elegir los supuestos

- **Flujo libre inicial**: usa un promedio de varios años, no un año excepcional.
- **Crecimiento**: sé conservador; recuerda que las tasas altas tienden a regresar al promedio (lección 8.4).
- **Tasa de descuento**: debe reflejar el riesgo; mayor para empresas más riesgosas, endeudadas o en mercados volátiles. Muchos usan el rendimiento de los bonos del gobierno más una prima por riesgo.
- **Crecimiento perpetuo**: modesto, no mayor que el crecimiento de largo plazo de la economía.

## Para qué sirve, entonces

Aunque sea imperfecto, el DCF obliga a pensar en lo que realmente importa: **cuánto efectivo generará la empresa, cuánto crecerá, qué riesgo tiene y cuánto vale el dinero en el tiempo**. También sirve al revés: puedes preguntar qué crecimiento necesita una empresa para justificar su precio actual. Combinado con múltiplos y con un **margen de seguridad** (lección 8.8), es una herramienta poderosa.

## El DCF al revés

Una aplicación muy útil es el DCF **inverso**: en lugar de estimar el valor, partes del precio actual y preguntas qué crecimiento de flujos implica. Si para justificar el precio de una acción necesitas suponer que su flujo crecerá 25 % anual durante 10 años, sabes que el mercado es muy optimista; si basta con 2 % anual, quizá el mercado es demasiado pesimista. Esta forma de pensar evita que te enamores de tus propias proyecciones.

## Tres escenarios

En lugar de un solo número, haz tres escenarios: pesimista, central y optimista, cada uno con supuestos coherentes. Si el precio actual está por debajo incluso del escenario pesimista, puede ser una oportunidad; si está por encima del optimista, la acción parece muy cara.`,
  clave: "**Valor presente** = flujo futuro ÷ (1 + tasa)^años. Un **DCF** suma el valor presente de los **flujos libres** proyectados más un **valor terminal**, descontados a una **tasa** que refleja el riesgo; se resta la deuda neta y se divide entre las acciones. El resultado es **muy sensible** a los supuestos: da un rango, no un número exacto.",
  mx: "Para estimar la tasa de descuento en México, muchos analistas parten del rendimiento de los **Bonos M** de largo plazo (que publica Banxico) y le suman una prima por el riesgo de las acciones. Verifica las tasas vigentes; el curso usa tasas supuestas. {{v:2026|banxico}}",
  ej: { p: "Tortas del Bajío (ficticia): flujo libre 2,700; crecimiento 6 % por 5 años; tasa de descuento 11 %; crecimiento perpetuo 3 %; deuda neta 700; 800 millones de acciones. (Usa la calculadora C9.)",
    pasos: ["Valor presente de los flujos de 5 años: ≈ 11,782.", "Valor presente del valor terminal: ≈ 27,607.", "Valor de la empresa: ≈ 39,389; menos deuda neta 700 ≈ 38,689.", "Valor por acción: 38,689 ÷ 800 ≈ $48.36.", "Con margen de seguridad de 25 %: precio máximo ≈ $36.27; cotiza a $42."],
    r: "Valor estimado ≈ $48 por acción; a $42 cotiza algo por debajo de ese valor, pero sin el margen de seguridad de 25 % que pidió Diego." },
  real: { t: "El profesor Aswath Damodaran (NYU Stern), uno de los referentes en valuación, publica gratuitamente modelos de flujos descontados, primas de riesgo por país (incluido México) y tasas de descuento por sector, y enfatiza que toda valuación es una historia traducida a números con incertidumbre.", f: "Aswath Damodaran, «Damodaran Online»", u: "https://pages.stern.nyu.edu/~adamodar/", v: "2025" },
  err: ["Creer que un DCF da el valor exacto.", "Usar crecimientos altos durante muchos años.", "Elegir la tasa de descuento para obtener el resultado que se quería.", "Ignorar que el valor terminal domina el resultado."],
  act: { p: "En la calculadora C9, usa los valores iniciales y cambia la tasa de descuento a 10 %, 12 % y 14 %, y el crecimiento a 4 % y 12 %. Anota el valor por acción de cada caso.", s: "Con 10 % ≈ $41; con 12 % ≈ $31; con 14 % ≈ $25. Con crecimiento de 4 % ≈ $26; con 12 % ≈ $37 (aproximaciones). Conclusión: el rango razonable es amplio y depende de supuestos." },
  q: [
    ["¿Cuánto vale hoy $1,000 que recibirás en un año si la tasa es 10 %?", ["$1,100", "$909", "$1,000", "$900"], 1, "1,000 ÷ 1.10."],
    ["En un DCF, ¿qué se descuenta?", ["Las ventas", "Los flujos libres futuros", "Los dividendos pasados", "El precio de ayer"], 1, "El efectivo que generará la empresa."],
    ["¿Qué parte suele dominar el valor en un DCF?", ["El primer año", "El valor terminal", "La deuda", "Los impuestos"], 1, "Por eso los supuestos de largo plazo importan tanto."],
    ["Un DCF da el valor exacto de una empresa.", ["Verdadero", "Falso"], 1, "Da un rango sensible a los supuestos."],
    { t: "num", p: "¿Cuál es el valor presente de $2,000 a recibir en 2 años con tasa de 10 %?", r: 1652.89, u: "$", tol: 0.001, e: "2,000 ÷ 1.21 ≈ $1,652.89." }
  ],
  res: ["Un peso futuro vale menos hoy: se descuenta.", "DCF: flujos libres proyectados + valor terminal, descontados.", "Restar la deuda neta y dividir entre acciones da el valor por acción.", "El resultado es muy sensible a los supuestos.", "Úsalo como rango, junto con múltiplos y margen de seguridad."],
  g: ["dcf", "valor-presente", "tasa-descuento", "flujo-libre", "valor-intrinseco"], h: ["C9"] },

{ n: "8.8", t: "Margen de seguridad", min: 35,
  sit: "Diego estimó que Tortas del Bajío (ficticia) vale unos $48 por acción y cotiza a $42. «¡Está barata, compro!», piensa. Su prima le pregunta: «¿Y si te equivocaste en tus supuestos?».",
  obj: ["Explicar el concepto de margen de seguridad de Benjamin Graham.", "Calcular el precio máximo de compra con un margen de seguridad.", "Aplicar la idea del margen de seguridad más allá de la valuación."],
  exp: `## La idea de Graham

Benjamin Graham perdió gran parte de su fondo de inversión en el crac de 1929–1932. De esa experiencia sacó la idea que consideraba la más importante de la inversión: el **margen de seguridad**. Si estimas que una acción vale $48, **no la compres a $47**: cómprala solo si está **bastante por debajo** de tu estimación, por ejemplo a $36. Esa diferencia te protege de:

- **Errores en tus supuestos**: crecimiento, márgenes o tasa de descuento equivocados.
- **Mala suerte**: una recesión, un nuevo competidor, una pandemia.
- **Lo que no sabes**: siempre hay información que te falta.

Graham lo comparó con un ingeniero que construye un puente para que soporte 30 toneladas aunque solo vayan a pasar camiones de 10.

## El cálculo

precio máximo de compra = valor estimado × (1 − margen de seguridad)

| Valor estimado | Margen de seguridad | Precio máximo |
|---|---|---|
| $48 | 10 % | $43.20 |
| $48 | 25 % | $36.00 |
| $48 | 40 % | $28.80 |

¿Qué margen usar? Depende de **qué tan seguro** estés de tu estimación:

- Empresas estables, predecibles y con foso: un margen menor (por ejemplo, 15–25 %).
- Empresas cíclicas, endeudadas, en cambio o difíciles de entender: un margen mayor (40 % o más), o mejor no invertir.

Con Tortas a $42 y un valor estimado de $48, el margen es solo (48 − 42) ÷ 48 = **12.5 %**. Si Diego pidió 25 %, debería **esperar** a que el precio baje a unos $36, o revisar si su valuación es demasiado conservadora.

## Comprar con margen no garantiza ganar

El margen de seguridad **reduce** el riesgo de perder por errores de valuación, pero no lo elimina:

- Puedes estar equivocado por más que tu margen.
- El precio puede seguir bajando durante mucho tiempo antes de subir.
- El valor de la empresa puede deteriorarse (por ejemplo, si pierde su foso).

Por eso el margen de seguridad se combina con **diversificación** y con **revisión** periódica de tus supuestos.

## El margen de seguridad más allá de las acciones

La idea se aplica a toda tu vida financiera:

- **Fondo de emergencia**: es un margen de seguridad contra imprevistos.
- **No usar apalancamiento**: evita que una caída temporal te obligue a vender.
- **Supuestos prudentes** en tu plan de retiro: suponer rendimientos moderados y no los mejores posibles.
- **Diversificación**: si una inversión falla, las demás te sostienen.
- **No invertir el dinero que necesitarás pronto**.

## Trampas de valor

Una acción que parece muy barata frente a su valor estimado puede ser una **trampa de valor**: está barata porque el negocio está en declive, y su valor sigue bajando con el tiempo. Un margen de seguridad sobre un valor que se derrite no protege. Por eso Graham combinaba el margen con un análisis de la solidez del negocio (deuda baja, utilidades estables), y Buffett lo combina con la búsqueda de empresas de calidad.

## Paciencia

El margen de seguridad exige **paciencia**: las buenas empresas rara vez están baratas, y cuando lo están, suele ser en momentos de pánico, cuando cuesta más trabajo comprar. Tener una lista de empresas que te gustan, con su precio máximo de compra calculado de antemano, te permite actuar con calma cuando el Señor Mercado (lección 8.1) se deprime.

## Margen de seguridad en la práctica

Una forma ordenada de aplicarlo:

1. Haz tu valuación con tres escenarios (lección 8.7).
2. Toma como referencia el escenario central y pregúntate qué tan confiable es.
3. Elige un margen según la incertidumbre: 15–25 % para empresas estables, 30–50 % para inciertas.
4. Calcula tu precio máximo y anótalo en tu ficha.
5. Si el precio llega ahí, revisa que nada importante haya cambiado antes de comprar.

## El margen y los índices

Para quien invierte en ETFs de índices amplios, el margen de seguridad no se aplica a cada empresa, sino a la cartera: diversificación, horizonte largo, aportaciones periódicas y un reparto que puedas soportar en una caída. Esas decisiones cumplen la misma función: protegerte de lo que no puedes prever.

## Revisar sin obsesionarse

Una vez que compras con margen, revisa tus supuestos cada trimestre o cada año, no cada día. Si los fundamentales siguen igual y el precio baja, tu margen aumenta; si los fundamentales empeoran, tu valor estimado debe bajar y quizá ya no tengas margen.

## Ejemplo de lista de seguimiento

Diego arma una lista con cinco empresas que le gustan, su valor estimado, su margen elegido y su precio máximo. Cuando alguna llega a ese precio, revisa su ficha antes de comprar. Así decide con calma y no por el titular del día.

La paciencia también es parte del margen de seguridad.

Esperar el precio correcto es parte del método.`,
  clave: "**Margen de seguridad** (Graham): comprar solo si el precio está **bastante por debajo** del valor estimado, para protegerte de errores, mala suerte y lo que no sabes. Precio máximo = valor estimado × (1 − margen). Usa márgenes mayores en empresas inciertas. No garantiza ganar y no protege de las **trampas de valor**.",
  mx: "El margen de seguridad también aplica a tus finanzas personales en México: un fondo de emergencia en instrumentos líquidos (como CETES de corto plazo), no endeudarte para invertir y suponer rendimientos prudentes en tu plan de retiro con tu Afore.",
  ej: { p: "Diego estima que Farmacias Salud Total (ficticia) vale entre $26 y $34 por acción (punto medio $30). Por ser una empresa estable, usa un margen de 20 %. Cotiza a $33.",
    pasos: ["Valor central: $30.", "Precio máximo con 20 %: 30 × 0.80 = $24.", "Precio actual: $33, por encima incluso del valor central.", "Decisión: no comprar; agregarla a una lista con precio objetivo de $24."],
    r: "Con su margen de seguridad, Diego no compra a $33; solo lo consideraría cerca de $24." },
  real: { t: "Benjamin Graham escribió en el capítulo 20 de «El inversor inteligente» que, si tuviera que resumir en tres palabras el secreto de la inversión sólida, sería «margen de seguridad». Warren Buffett ha citado ese capítulo como uno de los más importantes que ha leído.", f: "Graham, B. «The Intelligent Investor», capítulo 20", u: "", v: "1949" },
  err: ["Comprar cuando el precio está apenas por debajo del valor estimado.", "Usar el mismo margen para todas las empresas.", "Creer que el margen garantiza ganancias.", "Caer en trampas de valor de negocios en declive."],
  act: { p: "Con la calculadora C9 y tus propios supuestos para una empresa de la Bolsa Escuela, calcula su valor por acción y el precio máximo con márgenes de 15 %, 25 % y 40 %. ¿Cuál usarías y por qué?", s: "Respuesta según los supuestos. El margen debería ser mayor cuanto más incierta sea la empresa: por ejemplo, 15–25 % para Aguas Manantial (estable) y 40 % o más para Volta Energía (endeudada y sin utilidades)." },
  q: [
    ["¿Qué es el margen de seguridad?", ["Comprar solo si el precio está bastante por debajo del valor estimado", "Vender cuando sube 10 %", "Un seguro bancario", "Una comisión"], 0, "Idea de Benjamin Graham."],
    ["Precio máximo con valor estimado de $50 y margen de 30 % = …", ["$35", "$45", "$65", "$50"], 0, "50 × 0.70 = $35."],
    ["¿Qué empresas requieren un margen de seguridad mayor?", ["Las estables y predecibles", "Las inciertas, cíclicas o endeudadas", "Todas igual", "Ninguna"], 1, "Más incertidumbre, más margen."],
    ["El margen de seguridad garantiza que ganarás.", ["Verdadero", "Falso"], 1, "Reduce el riesgo, no lo elimina."],
    ["¿Qué es una trampa de valor?", ["Una acción barata porque su negocio está en declive", "Un fraude", "Un tipo de orden", "Un dividendo alto"], 0, "Su valor sigue bajando."]
  ],
  res: ["Compra con margen: precio bastante por debajo del valor estimado.", "Precio máximo = valor × (1 − margen).", "Más incertidumbre exige más margen.", "No garantiza ganar ni protege de trampas de valor.", "La idea aplica a toda tu vida financiera."],
  g: ["margen-seguridad", "valor-intrinseco", "dcf", "fondo-emergencia", "apalancamiento"], h: ["C9"] },

{ n: "8.9", t: "Taller: ficha fundamental", min: 50, e: true,
  sit: "Diego ya sabe leer estados financieros, calcular razones, múltiplos y flujos descontados. Ahora quiere juntarlo todo en una sola hoja para Tortas del Bajío (ficticia) y luego hacer lo mismo con una empresa real.",
  obj: ["Integrar el análisis fundamental en una ficha de una página.", "Llegar a un rango de valor y a una decisión razonada.", "Documentar los supuestos y lo que haría cambiar de opinión."],
  exp: `## Para qué sirve una ficha

Una **ficha fundamental** resume en una página lo esencial de una empresa: qué hace, cómo están sus números, cuánto vale y qué decides. Te obliga a ordenar tu pensamiento, a separar hechos de supuestos y a dejar por escrito **por qué** compras o no compras. Meses después, podrás revisarla para aprender de tus aciertos y errores.

## La plantilla

| Sección | Qué escribir |
|---|---|
| 1. Negocio | Qué vende, a quién, por qué la eligen (3 frases) |
| 2. Números clave (3–5 años) | Ventas, márgenes, utilidad, UPA, flujo libre |
| 3. Rentabilidad | ROE, ROIC y su tendencia |
| 4. Deuda | Deuda neta / EBITDA, cobertura, vencimientos y moneda |
| 5. Calidad | Foso, dirección, gobierno corporativo, señales de alerta |
| 6. Crecimiento | Histórico, esperado y su calidad |
| 7. Valuación | PER, VE/EBITDA, rendimiento del flujo libre vs. pares; DCF con rango |
| 8. Margen de seguridad | Valor central, margen elegido, precio máximo |
| 9. Riesgos | Los 3–5 más importantes |
| 10. Decisión | Comprar, esperar o descartar; qué te haría cambiar de opinión |

## Ficha de Tortas del Bajío (ficticia)

**1. Negocio.** Cadena de 1,200 tiendas de tortas y bebidas para trabajadores y estudiantes. La eligen por ubicación, precio y rapidez.

**2. Números clave (último año).** Ventas 30,000; margen bruto 40 %; margen operativo 11 %; margen neto 8 %; UPA $3.00; flujo libre 2,700 (mayor que la utilidad: buena conversión a efectivo).

**3. Rentabilidad.** ROE ≈ 17 %; ROIC ≈ 17 % (por encima de un costo de capital supuesto de ~11 %).

**4. Deuda.** Deuda neta 700; deuda neta / EBITDA ≈ 0.17; cobertura de intereses 22 veces. Muy sólida.

**5. Calidad.** Foso moderado: marca y ubicaciones; sin grandes barreras tecnológicas. Gobierno corporativo: revisar operaciones con partes relacionadas (por ejemplo, si renta locales a los fundadores).

**6. Crecimiento.** Supuesto: 6 % anual (abre tiendas y sube precios con la inflación). Riesgo de saturación en algunas ciudades.

**7. Valuación.** PER 14; VE/EBITDA ≈ 8.2; rendimiento del flujo libre ≈ 8 %; rendimiento por dividendo ≈ 2.9 %. DCF (lección 8.7): valor central ≈ $48; rango razonable $40–$56 según supuestos.

**8. Margen de seguridad.** Margen de 25 % sobre $48 → precio máximo ≈ $36. Precio actual: $42 (margen de solo 12.5 %).

**9. Riesgos.** Competencia de otras cadenas y de comida a domicilio; costos de insumos y salarios; dependencia del consumo; posibles operaciones con partes relacionadas.

**10. Decisión.** Empresa sólida, pero el precio actual no ofrece el margen de seguridad deseado. **Esperar**; precio objetivo de compra ≈ $36. Cambiaría de opinión si: el crecimiento supera 10 % sostenido con márgenes estables (subiría mi valuación), o si los márgenes caen dos años seguidos (la bajaría).

## Del ejemplo ficticio a una empresa real

Para hacer la ficha de una empresa real que cotice en la BMV o BIVA:

1. Descarga el informe anual y los últimos cuatro reportes trimestrales (lección 7.2).
2. Arma una tabla con 3–5 años de ventas, márgenes, utilidad, flujo y deuda.
3. Calcula las razones con la calculadora **C8** y los múltiplos con **C7** y **C12**.
4. Busca 2 o 3 empresas comparables (mexicanas o extranjeras) y compara múltiplos.
5. Haz un DCF con **C9** con tres escenarios (pesimista, central, optimista).
6. Define tu margen de seguridad y tu precio máximo.
7. Escribe tu decisión y guárdala en tus notas o en el **diario de inversión**.

## Errores típicos al hacer la ficha

- **Copiar** opiniones de analistas en lugar de pensar por tu cuenta.
- **Ajustar supuestos** hasta que el resultado diga lo que querías.
- **Olvidar los riesgos** porque te enamoraste de la empresa.
- **No escribir** qué te haría cambiar de opinión.

Recuerda: esta ficha es un **ejercicio educativo**. Incluso un buen análisis puede fallar, y nada de esto es una recomendación. La base de una cartera sensata sigue siendo la diversificación.

## Una ficha viva

La ficha no es un documento que se escribe una vez y se olvida. Cada vez que la empresa publique resultados, actualiza los números, revisa si se cumplen tus supuestos y anota qué cambió. Si los supuestos se cumplen, tu convicción crece con razones; si no, tienes una base para decidir si vender o mantener sin dejarte llevar por el precio del día.

## Compartir y discutir

Un buen ejercicio es pedirle a alguien que critique tu ficha: que busque los puntos débiles de tu razonamiento. Si nadie te contradice, puedes caer en el sesgo de confirmación (módulo 14). Defender tu análisis frente a objeciones razonables te obliga a pensar mejor.

Con la práctica, cada ficha te tomará menos tiempo y será más útil.

Y guarda todas tus fichas: con los años serán tu mejor maestro.`,
  clave: "Una **ficha fundamental** de una página integra: negocio, números de 3–5 años, rentabilidad, deuda, calidad, crecimiento, valuación (múltiplos y DCF con rango), **margen de seguridad**, riesgos y **decisión documentada**, incluido qué te haría cambiar de opinión.",
  mx: "Para una empresa real, usa el informe anual y los reportes trimestrales publicados en la **BMV** o **BIVA** y la sección de inversionistas de la empresa. Compara con emisoras mexicanas del mismo sector y, si hay pocas, con empresas extranjeras parecidas. {{v:2026|bmv}}",
  ej: { p: "Diego resume la decisión sobre Tortas del Bajío (ficticia) en tres líneas.",
    pasos: ["Calidad: negocio rentable (ROIC ≈ 17 %), poca deuda y buen flujo de efectivo.", "Valor: rango $40–$56, central $48; precio actual $42.", "Margen de seguridad deseado de 25 % → precio máximo $36.", "Decisión: esperar; revisar cada trimestre y comprar cerca de $36 si los fundamentales no cambian."],
    r: "Buena empresa, precio todavía sin margen suficiente: esperar con un precio objetivo definido." },
  real: { t: "Benjamin Graham y David Dodd sistematizaron en «Security Analysis» (1934) el análisis detallado de estados financieros, la estimación del valor y el margen de seguridad; su enfoque sigue siendo la base de muchos métodos de análisis fundamental.", f: "Graham, B. y Dodd, D. (1934). «Security Analysis»", u: "", v: "1934" },
  err: ["Saltarse la sección de riesgos.", "Ajustar los supuestos hasta obtener el valor deseado.", "No dejar por escrito qué haría cambiar la decisión.", "Confundir el ejercicio con una recomendación."],
  act: { p: "Haz la ficha completa de Aguas Purificadas Manantial (ficticia) con sus datos de la Bolsa Escuela: precio $75, 250 millones de acciones, ventas 9,000, utilidad neta 800, flujo de operación 1,600, capex 500, deuda 2,000, efectivo 800, capital 6,000, dividendo $2.60.", s: "Valor de mercado 18,750; UPA 3.20; PER ≈ 23.4; margen neto 8.9 %; ROE ≈ 13.3 %; flujo libre 1,100 (rendimiento ≈ 5.9 %); deuda neta 1,200; DN/EBITDA ≈ 0.67; rendimiento por dividendo ≈ 3.5 % (reparto ≈ 81 %). Empresa estable pero no barata; un DCF con flujo libre de 1,100, crecimiento de 4 %, descuento de 10 % y crecimiento perpetuo de 3 % da unos $63 por acción, por debajo del precio de $75. Decisión probable: esperar." },
  q: [
    ["¿Para qué sirve una ficha fundamental?", ["Para ordenar el análisis y documentar la decisión", "Para predecir el precio de mañana", "Para pagar impuestos", "Para abrir una cuenta"], 0, "Resume y documenta."],
    ["¿Qué debe incluir la sección de decisión?", ["Solo «comprar»", "La decisión y qué te haría cambiar de opinión", "Opiniones de redes", "El precio de ayer"], 1, "Así podrás revisarla después."],
    ["En la ficha de Tortas, ¿por qué Diego decide esperar?", ["Porque la empresa es mala", "Porque el precio no ofrece el margen de seguridad deseado", "Porque no paga dividendos", "Porque tiene mucha deuda"], 1, "Margen de 12.5 % contra 25 % deseado."],
    ["Ajustar los supuestos hasta obtener el valor que querías es una buena práctica.", ["Verdadero", "Falso"], 1, "Es un sesgo de confirmación."],
    ["¿Qué herramientas del curso ayudan a calcular razones, múltiplos y DCF?", ["C8, C7, C12 y C9", "S1 y S2", "C3 y C4", "Ninguna"], 0, "Calculadoras de análisis fundamental."]
  ],
  res: ["Una ficha de una página integra todo el análisis.", "Incluye negocio, números, rentabilidad, deuda, calidad, crecimiento y valuación.", "Define un margen de seguridad y un precio máximo.", "Escribe los riesgos y qué te haría cambiar de opinión.", "Es un ejercicio educativo, no una recomendación."],
  g: ["analisis-fundamental", "margen-seguridad", "dcf", "per", "roic", "foso"], h: ["C7", "C8", "C9", "C12"] }
], [
  ["Calidad del negocio y precio de la acción son…", ["Lo mismo", "Preguntas distintas", "Irrelevantes", "Iguales si la empresa es grande"], 1, "Una gran empresa puede estar cara."],
  ["Según Graham, el Señor Mercado está para…", ["Guiarte", "Servirte", "Asustarte", "Pagarte dividendos"], 1, "Usa sus precios, no su humor."],
  { t: "gen", g: "per" },
  ["El rendimiento de la utilidad es…", ["1 ÷ PER", "PER × 100", "El dividendo", "La tasa de Banxico"], 0, "UPA ÷ precio."],
  ["¿Por qué el PER puede engañar en empresas cíclicas?", ["Porque en el mejor momento del ciclo las utilidades son anormalmente altas", "Porque no tienen acciones", "Porque no pagan impuestos", "No engaña"], 0, "El PER parece bajo justo antes de que caigan las utilidades."],
  ["¿Qué múltiplo es más útil en bancos?", ["P/VL", "Precio/ventas", "VE/EBITDA", "PEG"], 0, "Junto con el ROE."],
  ["¿Qué ventaja tiene el VE/EBITDA sobre el PER?", ["Incluye la deuda", "Es más alto", "Ignora las ventas", "No usa números"], 0, "Compara todo el negocio."],
  { t: "num", p: "Valor de mercado 40,000; deuda 12,000; efectivo 2,000; EBITDA 5,000. ¿VE/EBITDA?", r: 10, u: "veces", tol: 0.001, e: "(40,000 + 12,000 − 2,000) ÷ 5,000 = 10." },
  { t: "num", p: "Flujo libre de 1,800 y valor de mercado de 30,000. ¿Rendimiento del flujo libre en %?", r: 6, u: "%", tol: 0.001, e: "1,800 ÷ 30,000 = 6 %." },
  { t: "num", p: "La UPA pasó de $4 a $6 en 4 años. ¿Crecimiento anual compuesto en %?", r: 10.67, u: "%", tol: 0.01, e: "(6 ÷ 4)^(1/4) − 1 ≈ 10.67 %." },
  ["PEG = …", ["PER ÷ crecimiento esperado de la UPA", "Precio ÷ ventas", "Deuda ÷ capital", "Dividendo ÷ UPA"], 0, "Relaciona valuación y crecimiento."],
  ["Las tasas de crecimiento muy altas tienden a…", ["Mantenerse siempre", "Regresar hacia el promedio", "Duplicarse", "No cambiar"], 1, "Por competencia y saturación."],
  ["¿Qué es un «foso»?", ["Una ventaja competitiva duradera", "Una caída del precio", "Un tipo de deuda", "Un impuesto"], 0, "Protege la rentabilidad."],
  ["¿Qué tipo de foso es el efecto de red?", ["El producto vale más cuanta más gente lo usa", "Costos bajos", "Patentes", "Marca"], 0, "Por ejemplo, redes de pago."],
  ["Señal típica de un foso: …", ["ROIC alto y estable por años", "Un año récord", "Muchos anuncios", "Un director famoso"], 0, "La rentabilidad se sostiene."],
  ["Las operaciones con partes relacionadas pueden…", ["Generar conflictos de interés", "Eliminar el riesgo", "Bajar impuestos siempre", "Aumentar el foso"], 0, "Deben ser a precios de mercado y aprobadas por independientes."],
  ["Adquisiciones con ROIC menor que el costo de capital…", ["Destruyen valor", "Crean valor", "No importan", "Son obligatorias"], 0, "Rinden menos de lo que cuestan."],
  { t: "num", p: "¿Valor presente de $1,331 a recibir en 3 años con tasa de 10 %?", r: 1000, u: "$", tol: 0.001, e: "1,331 ÷ 1.1³ = 1,331 ÷ 1.331 = $1,000." },
  ["En un DCF, ¿qué parte suele dominar el valor?", ["El valor terminal", "El primer año", "Los impuestos", "Las comisiones"], 0, "Por eso importan los supuestos de largo plazo."],
  ["Si subes la tasa de descuento en un DCF, el valor estimado…", ["Sube", "Baja", "No cambia", "Se duplica"], 1, "Los flujos futuros valen menos hoy."],
  { t: "num", p: "Valor estimado $60 y margen de seguridad de 25 %. ¿Precio máximo de compra?", r: 45, u: "$", tol: 0.001, e: "60 × 0.75 = $45." },
  ["El margen de seguridad garantiza ganancias.", ["Verdadero", "Falso"], 1, "Reduce el riesgo de error, no lo elimina."],
  ["¿Qué es una trampa de valor?", ["Una acción barata porque su negocio está en declive", "Un fraude contable", "Una orden stop", "Un split"], 0, "El valor sigue bajando."],
  ["¿Qué debe incluir una ficha fundamental en su decisión?", ["Qué te haría cambiar de opinión", "Solo el precio objetivo", "La opinión de un influencer", "Nada"], 0, "Para poder revisarla después."],
  ["Ajustar los supuestos hasta obtener el valor deseado es…", ["Un sesgo que conviene evitar", "La mejor práctica", "Obligatorio", "Irrelevante"], 0, "Sesgo de confirmación."]
]);
