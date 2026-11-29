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

Aguas Manantial puede ser una gran empresa. Antes de comprar, Diego debe calcular cuánto está pagando por ella (su PER y otros múltiplos), compararlo con empresas parecidas y con su historia, estimar un valor razonable y exigir un margen de seguridad. Y si después de todo eso el precio sigue siendo muy alto, la decisión correcta puede ser **esperar**.`,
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

Por PER, sí: pagas 49 veces sus utilidades contra 14 de Tortas. Pero la pregunta correcta es si su crecimiento **justifica** ese múltiplo. Si NubeSoft crece 25 % anual durante cinco años, su UPA casi se triplicaría (1.25⁵ ≈ 3.05) y su PER sobre esas utilidades futuras sería de unas 16 veces. Si su crecimiento se frena, el PER actual resultará carísimo. Eso es lo que verás en la lección 8.4 con el PEG.`,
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

Igual que con el PER, estos múltiplos se interpretan comparando con empresas similares y con el promedio histórico de la propia empresa. Una aerolínea con VE/EBITDA de 6 puede ser cara si sus pares cotizan a 4, y una empresa de agua embotellada con 12 puede ser barata si históricamente cotiza a 15 y su negocio no ha empeorado.`,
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

NubeSoft puede ser una gran empresa, pero su precio ya supone muchos años de crecimiento alto. Si el crecimiento se frena a 12 %, su precio podría caer mucho aunque la empresa siga siendo rentable. Antes de comprar, Diego debe preguntarse qué tan seguro está de que el crecimiento continuará y qué pasaría si no.`,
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
  g: ["crecimiento", "peg", "per", "upa", "roic"], h: ["C7"] }
], []);
