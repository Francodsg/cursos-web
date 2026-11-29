// M7. Análisis fundamental I: los estados financieros
registrarModulo("M7", [
{ n: "7.1", t: "Qué es el análisis fundamental", min: 35, e: true,
  sit: "Diego quiere dejar de comprar acciones «porque suenan bien». Su prima, que estudió contabilidad, le dice: «Antes de ser dueño de una empresa, revisa cómo gana dinero, cuánto debe y cuánto vale». ¿Por dónde empieza?",
  obj: ["Definir el análisis fundamental y su objetivo.", "Distinguir el análisis cualitativo del cuantitativo.", "Describir los pasos de un análisis fundamental básico."],
  exp: `## Analizar el negocio, no la gráfica

El **análisis fundamental** busca estimar **cuánto vale una empresa** a partir de su negocio: qué vende, a quién, con qué márgenes, cuánto crece, cuánto debe, qué tan bien la dirigen y qué ventajas tiene frente a sus competidores. Después compara ese valor estimado con el **precio** de la acción. Si el precio está muy por debajo del valor estimado, la acción podría ser una oportunidad; si está muy por encima, podría estar cara.

La idea de fondo es la de la lección 5.4: a largo plazo, el precio tiende a seguir a lo que la empresa gana y genera en efectivo. El analista fundamental intenta adelantarse a ese «pesaje».

## Las dos caras del análisis

| Análisis cualitativo | Análisis cuantitativo |
|---|---|
| ¿Qué hace la empresa y cómo gana dinero? | Ventas, márgenes, utilidades |
| ¿Quiénes son sus clientes y competidores? | Deuda, liquidez, flujo de efectivo |
| ¿Tiene ventajas competitivas duraderas? | Rentabilidad (ROE, ROIC) |
| ¿Es confiable y capaz su dirección? | Crecimiento histórico |
| ¿Qué riesgos tiene el sector? | Múltiplos de valuación (PER, VE/EBITDA) |

Los números sin contexto engañan, y las historias sin números también. Un buen análisis combina ambos.

## Los pasos básicos

1. **Entender el negocio**: explica en tres frases qué vende la empresa, a quién y por qué la eligen. Si no puedes, detente.
2. **Leer los estados financieros**: estado de resultados, balance general y flujo de efectivo (lecciones 7.3 a 7.5).
3. **Calcular razones**: márgenes, rentabilidad, deuda y liquidez (lecciones 7.6 a 7.8), y compararlas con su historia y con competidores.
4. **Buscar señales de alerta** contables o de gobierno corporativo (lección 7.9).
5. **Evaluar la calidad**: ventajas competitivas, crecimiento sostenible, dirección (módulo 8).
6. **Estimar el valor** y compararlo con el precio, con un **margen de seguridad** (módulo 8).
7. **Decidir y documentar**: escribir por qué comprarías, qué tendría que pasar para cambiar de opinión, y revisarlo con el tiempo.

## Ventajas del análisis fundamental

- Te obliga a entender **qué compras**.
- Te ayuda a **evitar empresas frágiles** (con mucha deuda o sin flujo de efectivo).
- Te da **convicción** para no vender en pánico una buena empresa en una caída del mercado.
- Es la base del enfoque de inversionistas como Benjamin Graham, Warren Buffett o Peter Lynch.

## Límites

- **Lleva tiempo** y requiere práctica.
- **Usa información pasada** para estimar un futuro incierto.
- **El mercado puede tardar** años en reconocer el valor, o nunca hacerlo.
- **Competencia**: miles de profesionales analizan las mismas empresas grandes; encontrar algo que el mercado no sabe es difícil.
- **Riesgo de exceso de confianza**: después de analizar mucho una empresa es fácil enamorarse de ella.

Por eso, incluso si te gusta analizar empresas, para la mayoría de las personas tiene sentido que la **base** de su cartera sea diversificada (fondos o ETFs) y que las acciones individuales sean una parte menor.

## Fundamental contra técnico

En el Nivel 3 verás también el **análisis técnico** (módulos 9 y 10), que estudia precios y volúmenes en gráficas. Son enfoques distintos:

- El fundamental pregunta **qué** comprar (¿vale la pena esta empresa?, ¿a qué precio?).
- El técnico suele usarse para preguntar **cuándo** (¿qué hace el precio?, ¿dónde están los niveles importantes?).

Muchos inversionistas de largo plazo usan casi solo el fundamental; algunos operadores de corto plazo usan casi solo el técnico; otros combinan ambos (lección 10.8).

## Diego empieza

Diego elige a **Tortas del Bajío** (ficticia) para practicar, porque entiende el negocio: tiendas de tortas y bebidas. En las siguientes lecciones leerá sus estados financieros con los datos de la Bolsa Escuela y calculará sus razones. Más adelante hará lo mismo con una empresa real, usando sus reportes oficiales.

## Círculo de competencia

Warren Buffett y Charlie Munger hablan del **círculo de competencia**: el conjunto de negocios que una persona entiende de verdad. No tiene que ser grande; lo importante es conocer sus límites. Diego entiende bien una cadena de tiendas de comida porque es cliente y conoce el barrio; entiende mucho menos una empresa de biotecnología o una minera. Analizar dentro de tu círculo reduce la probabilidad de errores graves. Con el tiempo y el estudio, el círculo puede crecer, pero conviene empezar por lo que conoces.

## Un registro de tu análisis

Una buena práctica es guardar una ficha de cada empresa que analices, con la fecha, los números principales, tu estimación de valor y tus razones. Meses o años después podrás revisar qué acertaste y en qué te equivocaste. En la lección 8.9 armarás una ficha completa y en el módulo 14 aprenderás a llevar un diario de inversión.

Recuerda: el objetivo no es encontrar la empresa perfecta, sino evitar los errores graves y comprar negocios que entiendes a precios razonables.`,
  clave: "El **análisis fundamental** estima el **valor** de una empresa estudiando su negocio y sus números (cualitativo + cuantitativo) y lo compara con su **precio**. Pasos: entender el negocio, leer estados financieros, calcular razones, buscar alertas, evaluar calidad, estimar valor con margen de seguridad y documentar la decisión.",
  mx: "Las empresas que cotizan en la **BMV** y **BIVA** publican sus reportes trimestrales y su informe anual. En la lección 7.2 verás dónde encontrarlos (Emisnet, sitios de las bolsas y relación con inversionistas de cada emisora). {{v:2026|bmv}}",
  ej: { p: "Diego describe a Tortas del Bajío (ficticia) con el paso 1 del análisis: ¿qué vende, a quién y por qué la eligen?",
    pasos: ["Qué vende: tortas, bebidas y combos en 1,200 sucursales propias.", "A quién: trabajadores y estudiantes que comen rápido y barato cerca de su trabajo o escuela.", "Por qué la eligen: ubicación, precio accesible, rapidez y una marca conocida.", "Riesgos: competencia de otras cadenas y de puestos callejeros, costo de insumos, salarios."],
    r: "Diego puede explicar el negocio en pocas frases: es el primer filtro antes de mirar los números." },
  real: { t: "Peter Lynch, administrador del fondo Fidelity Magellan entre 1977 y 1990, recomendaba poder explicar en un par de minutos, en palabras sencillas, por qué se tiene una acción y cómo gana dinero la empresa.", f: "Lynch, P. (1989). «One Up on Wall Street» («Un paso por delante de Wall Street»)", u: "", v: "1989" },
  err: ["Comprar una acción sin poder explicar qué hace la empresa.", "Analizar solo números sin entender el negocio.", "Enamorarse de una empresa después de analizarla mucho.", "Creer que un buen análisis garantiza que el mercado te dará la razón pronto."],
  act: { p: "Elige una empresa real que cotice en la BMV y cuyos productos uses. Escribe en tres frases qué vende, a quién y por qué la eligen sus clientes, y dos riesgos de su negocio.", s: "Respuesta personal. Comprueba que sean frases concretas (no «es una buena empresa») y que los riesgos sean específicos del negocio (competencia, regulación, costos, tipo de cambio, deuda)." },
  q: [
    ["¿Qué busca el análisis fundamental?", ["Predecir el precio de mañana", "Estimar el valor de una empresa y compararlo con su precio", "Dibujar tendencias en gráficas", "Calcular comisiones"], 1, "Valor contra precio."],
    ["¿Cuál es un aspecto cualitativo?", ["El margen neto", "Las ventajas competitivas", "La razón circulante", "El PER"], 1, "Se evalúa con juicio, no solo con números."],
    ["¿Cuál es el primer paso del análisis?", ["Calcular el PER", "Entender el negocio", "Ver la gráfica", "Preguntar en redes"], 1, "Si no lo entiendes, detente."],
    ["Un buen análisis fundamental garantiza que el precio subirá pronto.", ["Verdadero", "Falso"], 1, "El mercado puede tardar o no reconocer el valor."],
    ["El análisis técnico suele responder…", ["Qué empresa comprar", "Qué hace el precio y cuándo", "Cuánto debe la empresa", "Quién la dirige"], 1, "Se basa en precios y volúmenes."]
  ],
  res: ["El análisis fundamental estima el valor y lo compara con el precio.", "Combina lo cualitativo (negocio) y lo cuantitativo (números).", "Pasos: entender, leer, calcular, alertas, calidad, valor y documentar.", "Tiene límites: tiempo, incertidumbre, competencia y sesgos.", "Para muchos, la base de la cartera sigue siendo diversificada."],
  g: ["analisis-fundamental", "valor-intrinseco", "foso", "margen-seguridad", "analisis-tecnico"], h: ["C8"] },

{ n: "7.2", t: "Dónde están los reportes", min: 35, e: true,
  sit: "Diego busca en internet «resultados de una empresa mexicana» y encuentra noticias, videos y opiniones, pero no los números oficiales. ¿Dónde publican las empresas su información y qué documento debe leer primero?",
  obj: ["Identificar las fuentes oficiales de información de las emisoras mexicanas y estadounidenses.", "Distinguir los tipos de reportes: trimestral, anual, eventos relevantes y presentaciones.", "Saber qué leer primero en un informe."],
  exp: `## La información viene de la empresa

Las empresas que cotizan en bolsa están **obligadas** a publicar información periódica y a hacerlo para **todos al mismo tiempo**. Las fuentes oficiales son siempre preferibles a las noticias y a las opiniones: las noticias resumen (a veces mal) y las opiniones interpretan.

## Fuentes en México

- **Emisnet (BMV)** y el sistema de información de **BIVA**: ahí las emisoras publican sus **reportes trimestrales**, **reportes anuales**, **eventos relevantes**, avisos de asambleas y de derechos (dividendos).
- **Relación con inversionistas** de cada empresa: casi todas tienen una sección en su sitio web («Inversionistas» o «Investor Relations») con reportes, presentaciones, grabaciones de llamadas con analistas y calendarios.
- **CNBV**: publica información de entidades supervisadas y estadísticas del sector.

## Fuentes en Estados Unidos

- **EDGAR**, el sistema de la **SEC**, donde las empresas publican el **10-K** (reporte anual), el **10-Q** (trimestral) y el **8-K** (eventos relevantes), entre otros.
- Las secciones de inversionistas de cada empresa.

## Los tipos de reportes

| Documento | Cada cuándo | Qué contiene |
|---|---|---|
| **Reporte trimestral** | Cada trimestre | Estados financieros del trimestre (a veces no auditados), comentarios de la dirección |
| **Reporte o informe anual** | Cada año | Estados financieros **auditados**, descripción del negocio, riesgos, gobierno corporativo, operaciones con partes relacionadas |
| **Eventos relevantes** | Cuando ocurren | Fusiones, adquisiciones, cambios de director, demandas, emisiones |
| **Presentación a inversionistas** | Periódica | Resumen visual de resultados y estrategia (es material promocional: útil, pero optimista) |
| **Llamada de resultados** | Cada trimestre | La dirección comenta resultados y responde preguntas de analistas |
| **Prospecto** | En emisiones | Información completa al emitir acciones o deuda |

## Qué leer primero

Para empezar a conocer una empresa, este orden funciona bien:

1. **Descripción del negocio** en el informe anual: qué hace, en qué países, cuáles son sus segmentos.
2. **Factores de riesgo**: la empresa misma te dice qué podría salir mal. Léelos aunque sean largos.
3. **Comentarios y análisis de la dirección**: cómo explican sus resultados.
4. **Estados financieros** y sus **notas**: las notas explican las cifras (deuda, arrendamientos, contingencias).
5. **Informe del auditor**: si el auditor tiene «salvedades» o dudas sobre la capacidad de la empresa de seguir operando, es una señal de alerta seria.
6. **Gobierno corporativo**: consejo, consejeros independientes, accionistas principales, operaciones con partes relacionadas.

## Normas contables

Las emisoras en México presentan sus estados financieros con las **Normas Internacionales de Información Financiera (NIIF/IFRS)**. Las empresas de Estados Unidos usan los **US GAAP**. Ambos sistemas son parecidos en lo esencial, pero tienen diferencias; al comparar empresas de distintos países, conviene revisar las notas.

## Cifras ajustadas

Muchas empresas publican, además de las cifras oficiales, cifras «ajustadas» (por ejemplo, «EBITDA ajustado» o «utilidad ajustada»), que excluyen partidas que la dirección considera extraordinarias. Pueden ser útiles, pero también pueden **maquillar** resultados si se excluyen gastos que en realidad se repiten cada año. Compara siempre con las cifras oficiales y lee qué se excluyó.

## Consejos prácticos

- Descarga el informe anual y **busca** (Ctrl+F) palabras clave: «riesgo», «deuda», «partes relacionadas», «contingencias», «litigio».
- Compara varios **años**: una sola foto no dice mucho; la tendencia sí.
- Anota tus preguntas y busca las respuestas en las notas o en la llamada de resultados.
- Desconfía de cualquier fuente que te pida pago o datos personales para «darte los resultados»: la información oficial es pública y gratuita.

## La llamada de resultados

Muchas empresas organizan cada trimestre una **llamada de resultados** (conferencia telefónica o transmisión en línea) en la que el director general y el director de finanzas comentan las cifras y responden preguntas de analistas. Suelen publicarse grabaciones o transcripciones en la sección de inversionistas. Escucharlas o leerlas ayuda a entender qué le preocupa al mercado y cómo explica la dirección los resultados. Presta atención a las preguntas incómodas y a cómo se responden: a veces lo que no se contesta dice tanto como lo que se dice.

## Información de terceros

También hay información útil fuera de la empresa: reportes de calificadoras, estadísticas del sector (por ejemplo, de cámaras industriales o del INEGI), datos de reguladores y noticias de medios serios. Úsala para contrastar lo que dice la empresa, sin olvidar que los reportes de analistas de bancos y casas de bolsa pueden tener conflictos de interés.

## Calendario

Las emisoras suelen publicar sus resultados trimestrales unas semanas después del cierre de cada trimestre y su informe anual en los primeros meses del año siguiente. Muchas anuncian sus fechas con anticipación en su sección de inversionistas.

Todo esto está a tu alcance sin pagar nada: lo que hace falta es tiempo y método.

Empieza con una empresa que conozcas y ve sumando poco a poco el hábito de leer sus reportes cada trimestre.`,
  clave: "La información oficial está en **Emisnet (BMV)**, el sistema de **BIVA** y la sección de **inversionistas** de cada empresa; en EE. UU., en **EDGAR** de la SEC (10-K, 10-Q, 8-K). Lee primero: descripción del negocio, **factores de riesgo**, comentarios de la dirección, estados financieros con **notas**, **informe del auditor** y gobierno corporativo.",
  mx: "Las emisoras mexicanas presentan su información con **NIIF** y la publican en los sistemas de la **BMV** y **BIVA**. Los **eventos relevantes** deben publicarse de inmediato para todos los inversionistas. Toda esta información es **pública y gratuita**. {{v:2026|bmv}}",
  ej: { p: "Diego quiere revisar a una empresa real del IPC. Planea su lectura.",
    pasos: ["Entra a la sección de inversionistas de la empresa y descarga el último informe anual y el último reporte trimestral.", "Lee la descripción del negocio y los factores de riesgo del informe anual.", "Revisa los estados financieros de los últimos tres años y lee las notas sobre deuda.", "Lee el informe del auditor y la sección de gobierno corporativo.", "Revisa en la BMV o BIVA los eventos relevantes del último año."],
    r: "En una o dos tardes, Diego tiene una visión completa de la empresa desde fuentes oficiales." },
  real: { t: "El sistema EDGAR de la SEC permite consultar gratuitamente los reportes anuales (10-K), trimestrales (10-Q) y de eventos (8-K) de las empresas que cotizan en Estados Unidos desde la década de 1990.", f: "SEC, EDGAR Full Text Search", u: "https://www.sec.gov/edgar/search/", v: "2026" },
  err: ["Basar el análisis en noticias y videos en lugar de reportes oficiales.", "No leer los factores de riesgo ni las notas.", "Tomar las cifras «ajustadas» como si fueran las oficiales.", "Analizar un solo año en lugar de la tendencia."],
  act: { p: "Busca el último reporte trimestral de una emisora de la BMV o BIVA y anota: ventas del trimestre, utilidad neta, deuda total y efectivo. ¿Dónde encontraste cada cifra?", s: "Respuesta según la empresa. Las ventas y la utilidad están en el estado de resultados; la deuda y el efectivo, en el balance general (y la deuda se detalla en las notas)." },
  q: [
    ["¿Dónde publican sus reportes las emisoras de la BMV?", ["En redes sociales", "En Emisnet y en su sección de inversionistas", "En el SAT", "Solo en periódicos"], 1, "Fuentes oficiales y gratuitas."],
    ["¿Qué es el 10-K en Estados Unidos?", ["Un impuesto", "El reporte anual que se publica en la SEC", "Un índice", "Un tipo de orden"], 1, "Se consulta en EDGAR."],
    ["¿Qué documento tiene estados financieros auditados?", ["La presentación a inversionistas", "El informe anual", "Un tuit del director", "Una nota de prensa"], 1, "El informe anual incluye la opinión del auditor."],
    ["Las cifras «ajustadas» siempre son mejores que las oficiales para analizar.", ["Verdadero", "Falso"], 1, "Pueden excluir gastos recurrentes; compáralas con las oficiales."],
    ["¿Qué sección del informe te dice qué podría salir mal?", ["Factores de riesgo", "Portada", "Índice", "Glosario"], 0, "Léela siempre."]
  ],
  res: ["Usa fuentes oficiales: Emisnet, BIVA, EDGAR y relación con inversionistas.", "Hay reportes trimestrales, anuales, eventos relevantes y presentaciones.", "Lee el negocio, los riesgos, la dirección, las notas y el auditor.", "Las emisoras mexicanas usan NIIF; desconfía de cifras «ajustadas».", "Compara varios años: la tendencia dice más que una foto."],
  g: ["informe-anual", "emisnet", "edgar", "sec", "gobierno-corporativo", "emisora"], h: [] },

{ n: "7.3", t: "El estado de resultados", min: 45, e: true,
  sit: "Diego abre el reporte de Tortas del Bajío (ficticia) y ve: «Ventas 30,000; costo de ventas 18,000; gastos de operación 7,800…». Quiere saber, al final, cuánto ganó la empresa y de dónde salió esa ganancia.",
  obj: ["Leer un estado de resultados de arriba hacia abajo.", "Calcular utilidad bruta, de operación, EBITDA, antes de impuestos y neta.", "Distinguir partidas recurrentes de extraordinarias."],
  exp: `## Qué muestra

El **estado de resultados** (también llamado estado de pérdidas y ganancias) muestra lo que la empresa **vendió** y lo que **gastó** en un periodo (un trimestre o un año), y por lo tanto cuánto **ganó o perdió**. Se lee de arriba hacia abajo: empieza con las ventas y va restando costos hasta llegar a la utilidad neta.

## La estructura

Con los datos ficticios de Tortas del Bajío (millones de pesos, un año):

| Concepto | Monto | Cómo se obtiene |
|---|---|---|
| **Ventas** (ingresos) | 30,000 | Todo lo que vendió |
| − Costo de ventas | 18,000 | Ingredientes, empaques, costo directo de lo vendido |
| **= Utilidad bruta** | 12,000 | Ventas − costo de ventas |
| − Gastos de operación | 7,800 | Rentas, sueldos de tiendas y oficinas, publicidad |
| − Depreciación y amortización | 900 | Desgaste de equipos y locales |
| **= Utilidad de operación** | 3,300 | Lo que gana el negocio en sí |
| − Gastos por intereses (netos) | 150 | Costo de su deuda |
| **= Utilidad antes de impuestos** | 3,150 | |
| − Impuestos | 750 | ISR y otros |
| **= Utilidad neta** | 2,400 | Lo que queda para los accionistas |

Con 800 millones de acciones, la **utilidad por acción (UPA)** es 2,400 ÷ 800 = **$3.00**.

## Los niveles de utilidad y qué dice cada uno

- **Utilidad bruta**: cuánto queda después del costo directo de lo vendido. Refleja el poder de precio y la eficiencia en producción o compras.
- **Utilidad de operación** (también llamada **EBIT**): lo que gana el negocio principal antes de pensar en cómo se financia (deuda) y en impuestos. Permite comparar empresas con distinta deuda.
- **EBITDA**: utilidad de operación + depreciación y amortización = 3,300 + 900 = **4,200**. Es una aproximación a la generación de efectivo de la operación, muy usada en valuación y en razones de deuda. Pero **no es efectivo**: no considera la inversión necesaria para reemplazar equipos ni los cambios en el capital de trabajo. Warren Buffett ha criticado el uso del EBITDA porque ignora que la depreciación es un costo real.
- **Utilidad neta**: la ganancia final para los accionistas, después de intereses e impuestos.

## Depreciación: un gasto que no sale de la caja este año

Cuando la empresa compra un horno de $1 millón que durará 10 años, no registra todo el gasto el año de la compra: lo reparte, registrando una **depreciación** de $100,000 cada año. Por eso la depreciación reduce la utilidad, pero **no es una salida de efectivo** en ese año (el efectivo salió cuando compró el horno). Lo verás en el flujo de efectivo (lección 7.5).

## Partidas extraordinarias

A veces aparecen partidas que no se repiten: venta de un edificio, una multa, un deterioro de activos, una ganancia cambiaria grande. Pueden inflar o desinflar la utilidad de un año. Al analizar, conviene preguntarse: **¿qué parte de la utilidad es recurrente?** Una empresa que «gana» mucho un año porque vendió una planta no ganó más en su negocio.

## Leer tendencias

Un solo año dice poco. Compara al menos **tres a cinco años**:

- ¿Crecen las ventas? ¿A qué ritmo?
- ¿Se mantienen, suben o bajan los márgenes?
- ¿Crece la utilidad más o menos que las ventas? ¿Por qué?
- ¿Hay años con partidas extraordinarias?

También conviene leer el estado de resultados por **segmento** (por país, por tipo de producto), que suele venir en las notas: puede que un segmento crezca mucho y otro esté perdiendo dinero.

## Lo que el estado de resultados no te dice

- Cuánto **debe** la empresa (eso está en el balance).
- Si las ventas ya se **cobraron** (eso se ve en el flujo de efectivo y en las cuentas por cobrar).
- Cuánto tuvo que **invertir** para lograr esas ventas.

Por eso hay que leer los tres estados juntos.

## Practica

En la calculadora **C8** puedes capturar los datos de cualquier estado de resultados para calcular los márgenes; y en la ficha de cada empresa de la Bolsa Escuela tienes datos para practicar.

## Estacionalidad

Muchos negocios venden más en ciertas épocas: el comercio en diciembre, el turismo en vacaciones, las bebidas en temporada de calor. Por eso, al comparar trimestres, conviene comparar cada trimestre con **el mismo trimestre del año anterior** (por ejemplo, el cuarto trimestre de este año contra el cuarto del año pasado), y no contra el trimestre inmediato anterior. También es útil sumar los últimos cuatro trimestres para tener una cifra anual actualizada.

## Ventas mismas tiendas

En cadenas comerciales se usa mucho el indicador de **ventas mismas tiendas**: cuánto crecieron las ventas de las tiendas que ya existían hace un año, sin contar las nuevas. Si una cadena crece 15 % en ventas totales pero sus ventas mismas tiendas caen, su crecimiento viene solo de abrir más tiendas, y sus tiendas existentes podrían estar perdiendo clientes.`,
  clave: "El **estado de resultados** muestra ventas, costos y utilidad de un periodo: ventas − costo = **utilidad bruta**; − gastos de operación y depreciación = **utilidad de operación (EBIT)**; + depreciación = **EBITDA**; − intereses = utilidad antes de impuestos; − impuestos = **utilidad neta**. UPA = utilidad neta ÷ acciones. Distingue partidas **recurrentes** de extraordinarias.",
  mx: "Las emisoras mexicanas presentan el estado de resultados (estado de resultados integral) con **NIIF** en sus reportes trimestrales y anuales en la BMV y BIVA. Muchas incluyen información por **segmento** (país o línea de negocio) en las notas. {{v:2026|bmv}}",
  ej: { p: "Farmacias Salud Total (ficticia): ventas 22,000; costo 15,400; gastos de operación 4,300; depreciación 600; intereses 250; impuestos 420; 900 millones de acciones.",
    pasos: ["Utilidad bruta: 22,000 − 15,400 = 6,600.", "Utilidad de operación: 6,600 − 4,300 − 600 = 1,700.", "EBITDA: 1,700 + 600 = 2,300.", "Utilidad antes de impuestos: 1,700 − 250 = 1,450.", "Utilidad neta: 1,450 − 420 = 1,030; UPA: 1,030 ÷ 900 ≈ $1.14."],
    r: "Utilidad neta de 1,030 millones y UPA de unos $1.14." },
  real: { t: "Warren Buffett ha criticado en sus cartas a los accionistas el uso del EBITDA como medida de desempeño, señalando que la depreciación es un costo real porque los activos deben reemplazarse.", f: "Cartas de Warren Buffett a los accionistas de Berkshire Hathaway (por ejemplo, 2000 y 2002)", u: "https://www.berkshirehathaway.com/letters/letters.html", v: "2002" },
  err: ["Confundir ventas con utilidad.", "Tratar el EBITDA como si fuera efectivo disponible.", "No distinguir ganancias extraordinarias de las recurrentes.", "Analizar un solo año."],
  act: { p: "Con los datos ficticios de Volta Energía (ventas 6,000; costo 4,300; gastos de operación 1,100; depreciación 350; intereses 420; impuestos 20; 1,500 millones de acciones), calcula utilidad bruta, de operación, EBITDA, neta y UPA.", s: "Bruta: 1,700. Operación: 1,700 − 1,100 − 350 = 250. EBITDA: 600. Antes de impuestos: 250 − 420 = −170. Neta: −170 − 20 = −190 (pérdida). UPA: −190 ÷ 1,500 ≈ −$0.13. Sus intereses superan su utilidad de operación: señal de deuda excesiva." },
  q: [
    ["Utilidad bruta = …", ["Ventas − costo de ventas", "Ventas − impuestos", "Utilidad neta + intereses", "Activos − pasivos"], 0, "Primer nivel de utilidad."],
    ["¿Qué es el EBITDA?", ["Utilidad neta", "Utilidad de operación + depreciación y amortización", "Ventas totales", "Efectivo en caja"], 1, "Aproximación a la generación operativa."],
    ["La depreciación es una salida de efectivo en el año en que se registra.", ["Verdadero", "Falso"], 1, "El efectivo salió al comprar el activo."],
    ["¿Qué utilidad permite comparar empresas sin importar cómo se financian?", ["Utilidad neta", "Utilidad de operación", "Utilidad después de dividendos", "Ninguna"], 1, "Es antes de intereses e impuestos."],
    { t: "num", p: "Una empresa tiene utilidad neta de $600 millones y 240 millones de acciones. ¿UPA?", r: 2.5, u: "$", tol: 0.001, e: "600 ÷ 240 = $2.50." }
  ],
  res: ["El estado de resultados muestra ventas, costos y utilidad de un periodo.", "Niveles: bruta, de operación, EBITDA, antes de impuestos y neta.", "UPA = utilidad neta ÷ acciones.", "El EBITDA no es efectivo; la depreciación es un costo real.", "Separa lo recurrente de lo extraordinario y analiza tendencias."],
  g: ["estado-resultados", "utilidad-bruta", "utilidad-operacion", "ebitda", "utilidad-neta", "upa", "amortizacion"], h: ["C8"] },

{ n: "7.4", t: "El balance general", min: 45, e: true,
  sit: "Diego ya sabe cuánto ganó Tortas del Bajío (ficticia), pero se pregunta: ¿cuánto tiene la empresa?, ¿cuánto debe?, ¿le alcanza para pagar sus deudas del próximo año?",
  obj: ["Leer el balance general: activos, pasivos y capital contable.", "Aplicar la ecuación contable.", "Identificar señales de solidez o fragilidad en el balance."],
  exp: `## Una foto en una fecha

El **balance general** (o estado de situación financiera) es una **foto** de la empresa en una fecha: muestra lo que **tiene** (activos), lo que **debe** (pasivos) y lo que **pertenece a los accionistas** (capital contable). A diferencia del estado de resultados, que cubre un periodo, el balance se refiere a un día concreto (por ejemplo, el 31 de diciembre).

## La ecuación contable

**Activos = Pasivos + Capital contable**

Todo lo que tiene la empresa se financió con dinero prestado (pasivos) o con dinero de los dueños y sus utilidades acumuladas (capital). La ecuación siempre cuadra.

## Las partes

| Activos (lo que tiene) | Pasivos y capital (cómo se financió) |
|---|---|
| **Activo circulante** (se convierte en efectivo en menos de un año): efectivo, inversiones temporales, cuentas por cobrar, inventarios | **Pasivo circulante** (se paga en menos de un año): proveedores, deuda de corto plazo, impuestos por pagar |
| **Activo no circulante**: terrenos, edificios, maquinaria, equipo, intangibles (marcas, patentes, crédito mercantil) | **Pasivo no circulante**: deuda de largo plazo, arrendamientos, otras obligaciones |
| | **Capital contable**: capital aportado por los accionistas + utilidades retenidas acumuladas |

## Tortas del Bajío (ficticia)

| Concepto | Millones |
|---|---|
| Activo circulante (incluye efectivo de 1,800) | 5,000 |
| Activo no circulante | 17,000 |
| **Activos totales** | **22,000** |
| Pasivo circulante | 3,200 |
| Pasivo no circulante (incluye parte de la deuda) | 4,800 |
| **Pasivos totales** | **8,000** |
| **Capital contable** | **14,000** |

Comprobación: 8,000 + 14,000 = 22,000. ✔ De su deuda con costo (préstamos y bonos), que suma 2,500, una parte vence en el corto plazo y otra en el largo.

## Qué mirar en el balance

1. **Liquidez de corto plazo**: ¿el activo circulante alcanza para el pasivo circulante? La **razón circulante** = 5,000 ÷ 3,200 ≈ **1.56**. Más de 1 suele ser cómodo, aunque depende del sector (lección 7.8).
2. **Deuda**: ¿cuánta deuda con costo tiene y cuándo vence? **Deuda neta** = deuda − efectivo = 2,500 − 1,800 = **700**.
3. **Proporción deuda / capital**: 2,500 ÷ 14,000 ≈ 0.18. Tortas del Bajío usa poca deuda.
4. **Calidad de los activos**: ¿son activos reales que generan dinero o intangibles difíciles de valuar? Un **crédito mercantil** (*goodwill*) muy grande, que surge al comprar otras empresas por encima de su valor contable, puede perder valor si esas compras salen mal.
5. **Cuentas por cobrar e inventarios**: si crecen mucho más rápido que las ventas, puede haber problemas de cobranza o mercancía que no se vende (lección 7.9).
6. **Valor en libros**: el capital contable entre el número de acciones = 14,000 ÷ 800 = **$17.50** por acción. El precio de la acción ($42) es muy superior: es normal en empresas rentables, porque el balance registra los activos a su costo y no capta marcas, clientes ni capacidad de generar utilidades.

## Capital de trabajo

El **capital de trabajo** es activo circulante − pasivo circulante = 5,000 − 3,200 = 1,800. Es el «colchón» de corto plazo con el que la empresa opera. Las empresas que cobran rápido a sus clientes y pagan después a sus proveedores (como muchas cadenas de tiendas) pueden operar con poco capital de trabajo o incluso negativo; las que dan crédito a sus clientes necesitan más.

## El balance y la quiebra

Las empresas no suelen quebrar por tener pérdidas un año, sino por **no poder pagar sus deudas** cuando vencen. Un balance con mucha deuda de corto plazo, poco efectivo y activos difíciles de vender es frágil, aunque el estado de resultados muestre utilidades. Revisar el balance es la mejor defensa contra comprar acciones de empresas que podrían quebrar.

## Arrendamientos

Desde la adopción de la norma NIIF 16 (2019), las empresas registran la mayoría de sus arrendamientos (por ejemplo, las rentas de sus tiendas) como un activo y un pasivo en el balance. Para cadenas de tiendas, restaurantes o aerolíneas, esos pasivos por arrendamiento pueden ser muy grandes y conviene tenerlos en cuenta al evaluar su endeudamiento.

## Inventarios y cuentas por cobrar en días

Una forma útil de leer el capital de trabajo es convertirlo en días:

- **Días de cuentas por cobrar** = cuentas por cobrar ÷ ventas × 365: cuántos días tarda en cobrar.
- **Días de inventario** = inventario ÷ costo de ventas × 365: cuántos días tarda en vender su mercancía.
- **Días de proveedores** = proveedores ÷ costo de ventas × 365: cuántos días tarda en pagar.

Si los días de cobro o de inventario aumentan año tras año, la empresa está inmovilizando más dinero para vender lo mismo, lo cual reduce su flujo de efectivo.

## Activos intangibles

Las marcas, patentes, licencias y el crédito mercantil son activos intangibles. Algunas de las empresas más valiosas del mundo tienen gran parte de su valor en intangibles que ni siquiera aparecen en el balance (como una marca creada internamente). Por eso el valor en libros puede ser una mala guía para empresas de tecnología o de consumo con marcas fuertes, y una mejor guía para bancos o empresas con activos tangibles.`,
  clave: "El **balance general** es una foto en una fecha: **Activos = Pasivos + Capital contable**. Distingue **circulante** (menos de un año) y **no circulante**. Revisa **liquidez** (razón circulante), **deuda neta**, proporción de deuda, calidad de los activos (crédito mercantil), cuentas por cobrar e inventarios, y el **valor en libros** por acción.",
  mx: "Las emisoras mexicanas presentan el **estado de situación financiera** con NIIF; las notas detallan los **vencimientos de la deuda**, la moneda en que está (pesos o dólares) y los **arrendamientos**. Revisa en particular la deuda en dólares de empresas con ingresos en pesos. {{v:2026|bmv}}",
  ej: { p: "Aerolíneas Colibrí (ficticia): activos 32,000; activo circulante 5,000; pasivo circulante 8,000; deuda 18,000; efectivo 2,500; capital 3,000; 1,200 millones de acciones.",
    pasos: ["Pasivos totales: 32,000 − 3,000 = 29,000.", "Razón circulante: 5,000 ÷ 8,000 = 0.63 (menos de 1).", "Deuda neta: 18,000 − 2,500 = 15,500.", "Deuda ÷ capital: 18,000 ÷ 3,000 = 6 veces.", "Valor en libros por acción: 3,000 ÷ 1,200 = $2.50."],
    r: "Balance frágil: poca liquidez de corto plazo y deuda seis veces mayor que su capital." },
  real: { t: "La norma NIIF 16, vigente desde 2019, obligó a la mayoría de las empresas que reportan bajo NIIF a reconocer en el balance los arrendamientos como activos por derecho de uso y pasivos por arrendamiento, lo que aumentó los pasivos reportados de cadenas comerciales y aerolíneas.", f: "IFRS Foundation, NIIF 16 Arrendamientos", u: "https://www.ifrs.org", v: "2019" },
  err: ["Olvidar que el balance es una foto de un solo día.", "Ignorar los vencimientos de la deuda.", "Confundir valor en libros con valor de mercado.", "No revisar si la deuda está en otra moneda."],
  act: { p: "Con los datos ficticios de NubeSoft (activos 7,000; activo circulante 4,200; pasivo circulante 1,300; deuda 200; efectivo 3,200; capital 5,100; 300 millones de acciones), calcula pasivos totales, razón circulante, deuda neta y valor en libros por acción.", s: "Pasivos: 7,000 − 5,100 = 1,900. Razón circulante: 4,200 ÷ 1,300 ≈ 3.23. Deuda neta: 200 − 3,200 = −3,000 (tiene más efectivo que deuda: «caja neta»). Valor en libros: 5,100 ÷ 300 = $17 por acción." },
  q: [
    ["¿Cuál es la ecuación contable?", ["Ventas = Costos + Utilidad", "Activos = Pasivos + Capital contable", "Capital = Ventas − Gastos", "Pasivos = Activos + Capital"], 1, "Siempre cuadra."],
    ["El balance general muestra…", ["Lo ocurrido en un periodo", "Una foto en una fecha de activos, pasivos y capital", "Solo el efectivo", "Las ventas del año"], 1, "Es una foto, no una película."],
    ["Una razón circulante menor a 1 indica…", ["Mucha liquidez", "Que el activo circulante no alcanza para el pasivo circulante", "Que no hay deuda", "Utilidades altas"], 1, "Posible estrechez de corto plazo."],
    ["El valor en libros por acción siempre es igual al precio de la acción.", ["Verdadero", "Falso"], 1, "El balance no capta marcas ni capacidad de generar utilidades."],
    { t: "num", p: "Deuda de $9,500 millones y efectivo de $900 millones. ¿Deuda neta en millones?", r: 8600, u: "millones", tol: 0.001, e: "9,500 − 900 = 8,600." }
  ],
  res: ["El balance es una foto: activos, pasivos y capital.", "Activos = Pasivos + Capital contable.", "Revisa liquidez, deuda neta y vencimientos.", "Cuida el crédito mercantil, las cuentas por cobrar y los inventarios.", "Las empresas quiebran por no pagar deudas, no solo por perder dinero."],
  g: ["balance-general", "activo", "pasivo", "capital-contable", "activo-circulante", "pasivo-circulante", "razon-circulante", "deuda-neta", "valor-libros"], h: ["C8"] },

{ n: "7.5", t: "El flujo de efectivo", min: 45, e: true,
  sit: "Una empresa ficticia reporta utilidades récord, pero tiene que pedir préstamos para pagar la nómina. Diego no entiende cómo puede «ganar» y quedarse sin dinero al mismo tiempo.",
  obj: ["Leer el estado de flujo de efectivo y sus tres secciones.", "Calcular el flujo libre de efectivo.", "Explicar por qué utilidad y efectivo pueden ser muy distintos."],
  exp: `## Utilidad no es efectivo

La **utilidad** del estado de resultados se calcula con reglas contables: registra una venta cuando se entrega el producto, aunque el cliente pague en 90 días; registra la depreciación aunque no salga dinero; y no registra como gasto la compra de un edificio. Por eso una empresa puede **ganar en el papel y no tener efectivo**: si vende mucho a crédito y no cobra, o si invierte mucho en inventarios.

El **estado de flujo de efectivo** muestra el dinero que **realmente entró y salió** de la empresa en un periodo. Muchos analistas lo consideran el estado más difícil de maquillar.

## Las tres secciones

| Sección | Qué incluye | Ejemplos |
|---|---|---|
| **Actividades de operación** | Efectivo generado por el negocio principal | Cobros a clientes, pagos a proveedores y empleados, impuestos pagados |
| **Actividades de inversión** | Compra y venta de activos de largo plazo | Compra de maquinaria y locales (*capex*), adquisiciones, venta de activos |
| **Actividades de financiamiento** | Relación con prestamistas y accionistas | Préstamos recibidos o pagados, emisión de acciones, dividendos, recompras |

La suma de las tres es el cambio en el efectivo de la empresa durante el periodo.

## Del resultado al flujo de operación

El flujo de operación suele presentarse partiendo de la utilidad neta y ajustándola:

utilidad neta + depreciación y amortización ± cambios en capital de trabajo ± otros ajustes = **flujo de operación**

- **+ Depreciación**: se restó como gasto pero no salió dinero.
- **− Aumento de cuentas por cobrar**: vendiste pero no cobraste.
- **− Aumento de inventarios**: pagaste mercancía que aún no vendes.
- **+ Aumento de proveedores**: compraste pero todavía no pagas.

## El flujo libre de efectivo

El indicador más importante para el accionista es el **flujo libre de efectivo** (*free cash flow*):

flujo libre = flujo de operación − inversión en activos fijos (capex)

Es el efectivo que queda **después** de mantener y hacer crecer el negocio, y que la empresa puede usar para pagar deuda, pagar dividendos, recomprar acciones o acumular efectivo.

Para Tortas del Bajío (ficticia): flujo de operación 4,200 − capex 1,500 = **2,700 millones**. Comparado con su utilidad neta (2,400), el flujo libre es incluso mayor: buena señal de que sus utilidades se convierten en efectivo.

## Señales que da el flujo de efectivo

- **Flujo de operación consistentemente menor que la utilidad neta**: las utilidades no se convierten en efectivo; puede haber problemas de cobranza, inventarios inflados o contabilidad agresiva (lección 7.9).
- **Flujo libre negativo por muchos años**: la empresa necesita financiarse con deuda o acciones nuevas. Puede ser razonable en una empresa que crece rápido e invierte, pero es riesgoso si dura mucho.
- **Dividendos mayores que el flujo libre**: la empresa paga dividendos con deuda; no es sostenible.
- **Grandes ventas de activos** para cubrir el déficit: puede ser señal de problemas.

## Empresas en distintas etapas

| Etapa | Flujo de operación | Flujo de inversión | Flujo de financiamiento |
|---|---|---|---|
| Arranque y crecimiento rápido | Bajo o negativo | Muy negativo (invierte mucho) | Positivo (pide prestado o emite acciones) |
| Madurez | Positivo y estable | Negativo moderado | Negativo (paga dividendos y deuda) |
| Declive o problemas | Bajando | Puede ser positivo (vende activos) | Variable |

## Volviendo al caso de Diego

La empresa que «gana» y no tiene dinero probablemente vende a crédito y no cobra, o acumula inventario, o invirtió todo su efectivo en una expansión. Su estado de resultados se ve bien, pero su flujo de operación es bajo o negativo. Por eso un análisis serio **nunca** se queda solo con la utilidad: siempre revisa el flujo de efectivo.

## Los tres estados juntos

Los tres estados financieros están conectados: la utilidad neta del estado de resultados aumenta el capital contable del balance (si no se reparte como dividendo); el flujo de efectivo explica cómo cambió el efectivo del balance de un año a otro; y la depreciación del estado de resultados reduce el valor de los activos fijos del balance. Cuando algo no cuadra entre los tres, hay que investigar.

## El capex de mantenimiento y de crecimiento

No todo el capex es igual. Una parte sirve para **mantener** el negocio (reemplazar hornos viejos, remodelar tiendas) y otra para **crecer** (abrir tiendas nuevas). Las empresas no siempre separan ambos, pero algunas lo explican en sus reportes. Un capex alto por crecimiento puede ser una buena inversión si las nuevas tiendas son rentables; un capex alto solo para mantenerse a flote indica un negocio que consume mucho dinero.

## Flujo libre por acción

Al dividir el flujo libre entre el número de acciones obtienes el **flujo libre por acción**, que muchos inversionistas comparan con el precio, igual que la UPA con el PER (lección 8.3).`,
  clave: "El **flujo de efectivo** muestra el dinero que **realmente** entró y salió, en tres secciones: **operación, inversión y financiamiento**. **Flujo libre = flujo de operación − capex**: lo que queda para deuda, dividendos y recompras. Si el flujo de operación es consistentemente menor que la utilidad, hay que investigar.",
  mx: "El estado de flujos de efectivo forma parte de los reportes trimestrales y anuales que las emisoras mexicanas publican en la BMV y BIVA con NIIF. Revisa varios años seguidos: un solo trimestre puede estar afectado por la estacionalidad (por ejemplo, ventas de diciembre). {{v:2026|bmv}}",
  ej: { p: "Una empresa ficticia reporta utilidad neta de 1,000; depreciación de 300; sus cuentas por cobrar subieron 900 e inventarios 400; proveedores subieron 100. Su capex fue de 500.",
    pasos: ["Flujo de operación: 1,000 + 300 − 900 − 400 + 100 = 100.", "Flujo libre: 100 − 500 = −400.", "Gana 1,000 en el papel, pero genera solo 100 de efectivo en la operación.", "Y después de invertir, le faltan 400: tendrá que pedir prestado o usar su efectivo."],
    r: "Utilidad de 1,000 pero flujo libre de −400: «gana» y se queda sin dinero, como en la situación de Diego." },
  real: { t: "En el caso Enron (2001), la empresa reportaba utilidades crecientes mientras su flujo de efectivo de operación no las respaldaba de forma consistente; analistas que revisaron el flujo de efectivo y la deuda fuera de balance detectaron señales de alerta antes del colapso.", f: "McLean, B. y Elkind, P. (2003). «The Smartest Guys in the Room»; reportes de la SEC sobre Enron", u: "https://www.sec.gov/spotlight/enron.htm", v: "2003" },
  err: ["Creer que una empresa con utilidades siempre tiene efectivo.", "Ignorar el capex al evaluar el efectivo disponible.", "No sospechar cuando las cuentas por cobrar crecen mucho más que las ventas.", "Aplaudir dividendos que se pagan con deuda."],
  act: { p: "Calcula el flujo libre de tres empresas ficticias con sus datos de la Bolsa Escuela: Tortas del Bajío (flujo de operación 4,200; capex 1,500), Volta (500; 1,800) y Telecom Conecta (18,000; 11,000). ¿Qué te dice cada uno?", s: "Tortas: 2,700 (genera efectivo de sobra). Volta: −1,300 (quema efectivo; depende de financiamiento, riesgoso con su deuda). Telecom: 7,000 (genera mucho efectivo, aunque invierte mucho en su red)." },
  q: [
    ["¿Qué muestra el estado de flujo de efectivo?", ["La utilidad contable", "El dinero que realmente entró y salió", "Solo los dividendos", "El precio de la acción"], 1, "Es más difícil de maquillar."],
    ["¿Cómo se calcula el flujo libre de efectivo?", ["Ventas − costos", "Flujo de operación − capex", "Utilidad neta + dividendos", "Efectivo − deuda"], 1, "Lo que queda tras invertir en el negocio."],
    ["Si las cuentas por cobrar suben mucho, el flujo de operación…", ["Sube", "Baja", "No cambia", "Se duplica"], 1, "Vendiste sin cobrar."],
    ["Pagar dividendos mayores que el flujo libre durante años es sostenible.", ["Verdadero", "Falso"], 1, "Se estarían pagando con deuda."],
    { t: "num", p: "Flujo de operación de 2,600 y capex de 1,100 (millones). ¿Flujo libre?", r: 1500, u: "millones", tol: 0.001, e: "2,600 − 1,100 = 1,500." }
  ],
  res: ["Utilidad contable y efectivo pueden ser muy distintos.", "El flujo tiene tres secciones: operación, inversión y financiamiento.", "Flujo libre = operación − capex.", "Utilidades sin flujo de operación son una señal de alerta.", "Siempre lee el flujo junto con los otros dos estados."],
  g: ["flujo-efectivo", "flujo-libre", "capex", "utilidad-neta", "dividendo"], h: ["C8", "C9"] },
{ n: "7.6", t: "Márgenes", min: 40,
  sit: "Tortas del Bajío vende $30,000 millones al año y Aguas Purificadas Manantial (ambas ficticias) solo $9,000 millones. Diego piensa que la tortería es «mejor negocio». Su prima le pide que compare cuánto les queda de cada peso vendido.",
  obj: ["Calcular el margen bruto, operativo, EBITDA y neto.", "Interpretar los márgenes y su evolución.", "Comparar márgenes solo entre empresas del mismo sector."],
  exp: `## Cuánto se queda de cada peso

Los **márgenes** dicen qué parte de cada peso de ventas se convierte en utilidad en cada nivel del estado de resultados:

| Margen | Fórmula | Qué mide |
|---|---|---|
| **Bruto** | Utilidad bruta ÷ ventas | Poder de precio y costo de producción o compra |
| **Operativo** | Utilidad de operación ÷ ventas | Eficiencia del negocio completo |
| **EBITDA** | EBITDA ÷ ventas | Generación operativa antes de depreciación |
| **Neto** | Utilidad neta ÷ ventas | Lo que queda para el accionista |

## Las dos empresas ficticias

| | Tortas del Bajío | Aguas Manantial |
|---|---|---|
| Ventas | 30,000 | 9,000 |
| Utilidad bruta | 12,000 → **40.0 %** | 4,500 → **50.0 %** |
| Utilidad de operación | 3,300 → **11.0 %** | 1,350 → **15.0 %** |
| EBITDA | 4,200 → **14.0 %** | 1,800 → **20.0 %** |
| Utilidad neta | 2,400 → **8.0 %** | 800 → **8.9 %** |

(Para Aguas: utilidad de operación = 4,500 − 2,700 − 450 = 1,350; neta = 1,350 − 150 − 400 = 800.)

Tortas vende más del triple, pero **Aguas se queda con más de cada peso vendido** en todos los niveles. Tamaño no es lo mismo que rentabilidad.

## Qué dicen los márgenes

- **Margen bruto alto**: la empresa puede cobrar más de lo que le cuesta producir; suele indicar marca fuerte, producto diferenciado o tecnología. El software, por ejemplo, suele tener márgenes brutos muy altos; los supermercados, bajos.
- **Margen operativo**: muestra si los gastos de venta, administración y publicidad están bajo control. Dos empresas con el mismo margen bruto pueden tener márgenes operativos muy distintos.
- **Margen neto**: incluye el efecto de la deuda (intereses) y los impuestos. Una empresa muy endeudada puede tener buen margen operativo y mal margen neto.

## La tendencia importa más que el número

Un margen de 8 % no es bueno ni malo en sí. Lo útil es:

- **Compararlo con años anteriores**: ¿sube, baja o se mantiene? Márgenes que bajan año tras año pueden indicar más competencia, costos que suben o pérdida de poder de precio.
- **Compararlo con empresas del mismo sector**: un supermercado con margen neto de 4 % puede ser excelente; un fabricante de software con 4 %, malo.

| Sector (ejemplos generales) | Márgenes típicos |
|---|---|
| Supermercados y comercio de volumen | Bajos (venden mucho con poco margen) |
| Alimentos y bebidas con marca | Medios a altos |
| Software y plataformas | Muy altos en lo bruto |
| Aerolíneas | Bajos y muy variables |
| Cemento y materiales | Variables según el ciclo |

Estas son generalidades; siempre compara con datos reales del sector.

## Apalancamiento operativo

Las empresas con muchos **costos fijos** (aerolíneas, cementeras, telecomunicaciones) tienen **apalancamiento operativo**: cuando las ventas suben, su margen operativo mejora mucho porque los costos fijos ya están cubiertos; cuando bajan, su margen se desploma. Por eso sus utilidades son muy cíclicas. Las empresas con costos más variables tienen márgenes más estables.

## Cuidado con…

- **Márgenes inflados por partidas extraordinarias**: revisa si la utilidad incluye una venta de activos o un beneficio fiscal que no se repetirá.
- **Comparar márgenes de distinto tipo**: el EBITDA ignora depreciación; en empresas con mucha inversión en equipos (telecomunicaciones, aerolíneas), el margen EBITDA se ve alto pero el neto puede ser bajo.
- **Márgenes demasiado altos y estables frente a la competencia**: pueden reflejar una gran ventaja competitiva… o contabilidad agresiva.

## Para Diego

La pregunta correcta no es «¿quién vende más?», sino «¿quién convierte mejor sus ventas en utilidad, de forma sostenible, y por qué?». Esa última parte, el **por qué**, conecta los márgenes con las **ventajas competitivas** que estudiarás en la lección 8.5.

## Márgenes y crecimiento

Una empresa puede sacrificar margen para crecer (bajar precios para ganar clientes) o sacrificar crecimiento para proteger su margen (subir precios aunque pierda algunos clientes). Ninguna estrategia es siempre correcta. Lo importante es entender cuál está siguiendo la empresa y si tiene sentido para su posición competitiva. Si los márgenes bajan sin que el crecimiento compense, es una mala señal.

## Márgenes en la inflación

En épocas de inflación alta, las empresas con poder de precio pueden trasladar el aumento de sus costos a sus clientes y conservar sus márgenes; las que no tienen ese poder ven cómo sus márgenes se comprimen. Revisar qué pasó con los márgenes de una empresa en años de inflación alta, como 2022, es una buena prueba de su fortaleza.

## Un ejercicio rápido

Toma los últimos cinco años de una empresa y anota sus cuatro márgenes en una tabla. Solo con ver si suben, bajan o se mantienen, ya sabrás mucho sobre la salud de su negocio.`,
  clave: "**Margen bruto** = utilidad bruta ÷ ventas; **operativo** = utilidad de operación ÷ ventas; **EBITDA** = EBITDA ÷ ventas; **neto** = utilidad neta ÷ ventas. Los márgenes muestran cuánto se queda de cada peso vendido. Compáralos con la **historia** de la empresa y con empresas del **mismo sector**; el tamaño no es rentabilidad.",
  mx: "En los reportes de las emisoras mexicanas verás márgenes por trimestre y, muchas veces, por segmento o país. En sectores como el comercio de autoservicio, los márgenes netos típicos son bajos; en bebidas con marca, más altos. Compara siempre dentro del mismo sector. {{v:2026|bmv}}",
  ej: { p: "Moda Rápida Norte (ficticia): ventas 12,000; costo 6,600; gastos de operación 4,300; depreciación 400; intereses 200; impuestos 150.",
    pasos: ["Utilidad bruta: 5,400 → margen bruto 45 %.", "Utilidad de operación: 5,400 − 4,300 − 400 = 700 → margen operativo 5.8 %.", "EBITDA: 1,100 → margen EBITDA 9.2 %.", "Utilidad neta: 700 − 200 − 150 = 350 → margen neto 2.9 %."],
    r: "Buen margen bruto (45 %), pero sus gastos de tiendas se comen casi todo: margen neto de solo 2.9 %." },
  real: { t: "Las bases de datos del profesor Aswath Damodaran (NYU Stern) publican cada año los márgenes promedio por industria en Estados Unidos y en mercados emergentes, y muestran diferencias enormes entre sectores, por ejemplo entre el comercio minorista de alimentos y el software.", f: "Aswath Damodaran, «Margins by Sector»", u: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html", v: "2025" },
  err: ["Confundir tamaño de ventas con rentabilidad.", "Comparar márgenes de sectores distintos.", "Mirar un solo año.", "Olvidar que el margen EBITDA ignora la inversión en activos."],
  act: { p: "Con la calculadora C8, calcula los márgenes de Cementos Altiplano (ficticia): ventas 40,000; utilidad bruta 12,000; utilidad de operación 3,500; EBITDA 6,000; utilidad neta 1,400. ¿Qué te dicen comparados con Aguas Manantial?", s: "Bruto 30 %, operativo 8.75 %, EBITDA 15 %, neto 3.5 %. Márgenes menores que los de Aguas (50 %, 15 %, 20 %, 8.9 %): negocio más pesado en costos y más cíclico." },
  q: [
    ["Margen neto = …", ["Utilidad neta ÷ ventas", "Ventas ÷ activos", "Utilidad bruta ÷ costo", "Precio ÷ utilidad"], 0, "Lo que queda para el accionista de cada peso vendido."],
    ["Una empresa que vende más siempre es más rentable.", ["Verdadero", "Falso"], 1, "Importa cuánto se queda de cada peso."],
    ["¿Con quién conviene comparar los márgenes de un supermercado?", ["Con una empresa de software", "Con otros supermercados", "Con una aerolínea", "Con un banco"], 1, "Mismo sector."],
    ["Un margen bruto alto suele indicar…", ["Mucha deuda", "Poder de precio o producto diferenciado", "Bajo volumen", "Pérdidas"], 1, "Puede cobrar más de lo que le cuesta producir."],
    { t: "num", p: "Ventas de 8,000 y utilidad de operación de 1,200. ¿Margen operativo en %?", r: 15, u: "%", tol: 0.001, e: "1,200 ÷ 8,000 = 15 %." }
  ],
  res: ["Los márgenes miden cuánto se queda de cada peso vendido.", "Bruto, operativo, EBITDA y neto miden niveles distintos.", "Compara con la historia y con el mismo sector.", "Los costos fijos generan apalancamiento operativo.", "Pregunta siempre por qué una empresa tiene buenos márgenes."],
  g: ["margen-bruto", "margen-operativo", "margen-neto", "ebitda", "sector"], h: ["C8"] },

{ n: "7.7", t: "Rentabilidad: ROE, ROA y ROIC", min: 40,
  sit: "Diego compara dos empresas ficticias con la misma utilidad neta de $2,400 millones. Una necesitó $14,000 millones de capital para lograrla y la otra $45,000 millones. ¿Cuál usa mejor el dinero de sus accionistas?",
  obj: ["Calcular el ROE, el ROA y el ROIC.", "Interpretar la rentabilidad y su relación con la deuda.", "Usar la descomposición DuPont para entender de dónde viene el ROE."],
  exp: `## Ganar mucho o ganar bien

La utilidad dice **cuánto** gana una empresa; la **rentabilidad** dice **qué tan bien** usa el dinero que tiene invertido para ganarla. Una empresa que gana $2,400 millones con $14,000 millones de capital es mucho más eficiente que otra que gana lo mismo con $45,000 millones.

## Las tres razones principales

| Razón | Fórmula | Qué mide |
|---|---|---|
| **ROE** (rentabilidad sobre el capital) | Utilidad neta ÷ capital contable | Cuánto gana por cada peso de los accionistas |
| **ROA** (rentabilidad sobre activos) | Utilidad neta ÷ activos totales | Cuánto gana por cada peso de activos, sin importar cómo se financiaron |
| **ROIC** (rentabilidad sobre el capital invertido) | Utilidad de operación después de impuestos ÷ (deuda + capital, menos efectivo excedente) | Cuánto gana el negocio por cada peso invertido en él, sea de deuda o de capital |

## Tortas del Bajío (ficticia)

- ROE = 2,400 ÷ 14,000 ≈ **17.1 %**
- ROA = 2,400 ÷ 22,000 ≈ **10.9 %**
- ROIC (aproximado): utilidad de operación 3,300 × (1 − 0.24 de tasa efectiva aproximada) ≈ 2,508; capital invertido ≈ deuda 2,500 + capital 14,000 − efectivo 1,800 = 14,700 → ROIC ≈ **17.1 %**.

## Qué es una rentabilidad «buena»

Depende del sector y de las tasas de interés, pero una idea clave es comparar el **ROIC** con el **costo del capital**: lo que les cuesta a la empresa la deuda y lo que esperan ganar sus accionistas. Si una empresa gana un ROIC de 17 % y su capital le cuesta, digamos, 11 %, **crea valor** con cada peso que reinvierte. Si su ROIC es 6 % y su capital le cuesta 11 %, **destruye valor** aunque tenga utilidades: le convendría más devolver el dinero a los accionistas que reinvertirlo.

Las empresas con **ROIC alto y sostenido durante muchos años** suelen tener **ventajas competitivas** (lección 8.5): algo que impide que los competidores les quiten esa rentabilidad.

## El ROE y la deuda: la descomposición DuPont

El ROE puede subir por razones muy distintas. La **descomposición DuPont** lo separa en tres partes:

ROE = margen neto × rotación de activos × apalancamiento

- **Margen neto** = utilidad neta ÷ ventas (¿qué tanto gana por peso vendido?).
- **Rotación de activos** = ventas ÷ activos (¿cuánto vende por cada peso de activos?).
- **Apalancamiento** = activos ÷ capital (¿cuánto de los activos se financió con deuda?).

Para Tortas del Bajío: 8.0 % × (30,000 ÷ 22,000 = 1.36) × (22,000 ÷ 14,000 = 1.57) ≈ 17.1 %. ✔

¿Por qué importa? Porque un ROE alto **logrado con mucha deuda** es más frágil que uno logrado con buenos márgenes o alta rotación. Un banco, por ejemplo, tiene un apalancamiento natural muy alto; una empresa industrial con apalancamiento de 6 veces puede tener un ROE espectacular en años buenos y quebrar en años malos.

## Trampas del ROE

- **Capital contable muy pequeño o negativo**: si una empresa recompró muchas acciones o acumuló pérdidas, su capital puede ser pequeño y el ROE verse enorme sin significar nada. Con capital negativo, el ROE no tiene sentido.
- **Utilidades extraordinarias**: inflan el ROE de un año.
- **Deuda creciente**: puede subir el ROE mientras aumenta el riesgo.

Por eso muchos analistas prefieren el **ROIC**, que mide el desempeño del negocio sin importar cómo se financia.

## Cómo usar estas razones

1. Calcula ROE, ROA y ROIC de **varios años**.
2. Compáralos con **empresas del mismo sector**.
3. Revisa con DuPont **de dónde viene** el ROE.
4. Pregúntate si la rentabilidad es **sostenible**: ¿qué la protege de la competencia?

Volviendo a Diego: con la misma utilidad, la empresa que necesitó $14,000 millones tiene un ROE de 17 % y la que necesitó $45,000 millones, de 5.3 %. La primera usa mucho mejor el dinero de sus accionistas.

## La rentabilidad incremental

Además del ROIC promedio, importa la rentabilidad de las **nuevas inversiones**. Una empresa puede tener un ROIC promedio alto por negocios antiguos muy rentables, pero estar invirtiendo hoy en proyectos de baja rentabilidad. Si el ROIC baja año tras año mientras la empresa invierte mucho, puede ser señal de que las nuevas inversiones rinden menos que las antiguas.

## Rentabilidad y precio

Una empresa con ROE de 25 % no es automáticamente una buena inversión: si el mercado ya paga un precio muy alto por ella, el rendimiento para quien compra hoy puede ser bajo. La rentabilidad del negocio y la rentabilidad para el inversionista son cosas distintas; la segunda depende también del precio que pagas, como verás en el módulo 8.

## Un recordatorio

Calcula estas razones con cifras de un año completo (o los últimos cuatro trimestres), no de un solo trimestre, para evitar distorsiones por estacionalidad.

Así evitarás conclusiones equivocadas.`,
  clave: "**ROE** = utilidad neta ÷ capital; **ROA** = utilidad neta ÷ activos; **ROIC** = utilidad de operación después de impuestos ÷ capital invertido. Una empresa **crea valor** si su ROIC supera su costo de capital. **DuPont**: ROE = margen neto × rotación de activos × apalancamiento: un ROE alto por mucha deuda es frágil.",
  mx: "Puedes calcular ROE, ROA y ROIC de las emisoras mexicanas con sus estados financieros publicados en la BMV y BIVA. En el sector financiero (bancos), el ROE y el ROA se interpretan distinto, porque su apalancamiento es naturalmente alto y está regulado. {{v:2026|bmv}}",
  ej: { p: "Dos empresas ficticias tienen ROE de 20 %. A: margen neto 10 %, rotación 1.0, apalancamiento 2.0. B: margen neto 2.5 %, rotación 1.0, apalancamiento 8.0.",
    pasos: ["A: 10 % × 1.0 × 2.0 = 20 %.", "B: 2.5 % × 1.0 × 8.0 = 20 %.", "A logra su ROE con buenos márgenes y poca deuda.", "B lo logra con márgenes bajos y mucha deuda: una pequeña caída de ventas puede borrar su utilidad."],
    r: "Mismo ROE, riesgos muy distintos: A es mucho más sólida que B." },
  real: { t: "La descomposición del ROE en margen, rotación y apalancamiento se conoce como análisis DuPont porque fue desarrollada por la empresa estadounidense DuPont a principios del siglo XX para evaluar sus divisiones.", f: "Literatura de análisis financiero (por ejemplo, CFA Institute, materiales de análisis de estados financieros)", u: "https://www.cfainstitute.org", v: "2025" },
  err: ["Comparar el ROE de un banco con el de una empresa industrial.", "Aplaudir un ROE alto sin revisar la deuda.", "Interpretar el ROE de una empresa con capital negativo.", "Mirar la rentabilidad de un solo año."],
  act: { p: "Calcula el ROE, el ROA y la descomposición DuPont de Farmacias Salud Total (ficticia): ventas 22,000; utilidad neta 1,030; activos 15,000; capital 7,000.", s: "ROE = 1,030 ÷ 7,000 ≈ 14.7 %. ROA = 1,030 ÷ 15,000 ≈ 6.9 %. DuPont: margen 4.68 % × rotación 1.47 × apalancamiento 2.14 ≈ 14.7 %. Margen bajo, rotación alta (como comercio) y apalancamiento moderado." },
  q: [
    ["ROE = …", ["Utilidad neta ÷ capital contable", "Ventas ÷ activos", "Deuda ÷ capital", "Precio ÷ utilidad"], 0, "Rentabilidad para el accionista."],
    ["Una empresa crea valor cuando…", ["Su ROIC supera su costo de capital", "Vende mucho", "Tiene mucha deuda", "Paga muchos dividendos"], 0, "Cada peso reinvertido rinde más de lo que cuesta."],
    ["En la descomposición DuPont, ¿qué factor refleja la deuda?", ["Margen neto", "Rotación de activos", "Apalancamiento (activos ÷ capital)", "Ninguno"], 2, "Más deuda, más apalancamiento."],
    ["Un ROE alto siempre indica una empresa sólida.", ["Verdadero", "Falso"], 1, "Puede venir de mucha deuda o de un capital muy pequeño."],
    { t: "num", p: "Utilidad neta 900 y capital contable 6,000. ¿ROE en %?", r: 15, u: "%", tol: 0.001, e: "900 ÷ 6,000 = 15 %." }
  ],
  res: ["La rentabilidad mide qué tan bien se usa el dinero invertido.", "ROE, ROA y ROIC miden cosas distintas.", "Crear valor: ROIC mayor que el costo de capital.", "DuPont separa margen, rotación y apalancamiento.", "Un ROE alto con mucha deuda es frágil."],
  g: ["roe", "roa", "roic", "apalancamiento", "capital-contable"], h: ["C8"] },

{ n: "7.8", t: "Deuda y liquidez", min: 45,
  sit: "Volta Energía (ficticia) crece rápido y su presentación a inversionistas es muy optimista. Pero Diego nota que sus intereses son mayores que su utilidad de operación. ¿Qué tan peligroso es y cómo se mide?",
  obj: ["Calcular deuda neta/EBITDA, cobertura de intereses y razón circulante.", "Revisar vencimientos y moneda de la deuda.", "Identificar cuándo la deuda de una empresa se vuelve peligrosa."],
  exp: `## La deuda no es mala, el exceso sí

Casi todas las empresas usan deuda: es una forma de financiar el crecimiento que, bien usada, aumenta la rentabilidad de los accionistas. El problema aparece cuando la deuda es **demasiado grande para lo que la empresa genera**, cuando **vence pronto** y no hay efectivo, o cuando está en **otra moneda** y el tipo de cambio se mueve en contra. Muchas quiebras empiezan así, aunque el negocio en sí no sea malo.

## Las razones principales

| Razón | Fórmula | Qué indica | Referencia orientativa |
|---|---|---|---|
| **Deuda neta / EBITDA** | (Deuda − efectivo) ÷ EBITDA | Cuántos años de EBITDA se necesitarían para pagar la deuda neta | Menos de 2 suele ser cómodo; más de 3–4 merece cuidado (depende del sector) |
| **Cobertura de intereses** | Utilidad de operación ÷ gasto por intereses | Cuántas veces alcanza lo que gana para pagar intereses | Más de 5 suele ser cómodo; menos de 2–3, riesgoso |
| **Razón circulante** | Activo circulante ÷ pasivo circulante | Capacidad de pagar deudas de corto plazo | Alrededor de 1 o más, según el sector |
| **Prueba del ácido** | (Activo circulante − inventarios) ÷ pasivo circulante | Igual, sin contar inventarios difíciles de vender | |
| **Deuda / capital** | Deuda ÷ capital contable | Cuánto se financia con deuda frente a capital propio | Depende mucho del sector |

Las referencias son **orientativas**: una empresa de servicios públicos con ingresos muy estables puede manejar más deuda que una empresa cíclica.

## Tres empresas ficticias

| | Tortas del Bajío | Telecom Conecta | Volta Energía |
|---|---|---|---|
| Deuda | 2,500 | 50,000 | 9,500 |
| Efectivo | 1,800 | 8,000 | 900 |
| EBITDA | 4,200 | 18,000 | 600 |
| Utilidad de operación | 3,300 | 9,000 | 250 |
| Intereses | 150 | 3,000 | 420 |
| **Deuda neta / EBITDA** | **0.17** | **2.33** | **14.3** |
| **Cobertura de intereses** | **22.0** | **3.0** | **0.6** |

(Telecom: utilidad de operación = 60,000 − 30,000 − 12,000 − 9,000 de depreciación = 9,000; EBITDA = 9,000 + 9,000 = 18,000.)

- **Tortas** casi no tiene deuda neta: muy sólida.
- **Telecom** tiene mucha deuda y una cobertura de solo 3 veces: es manejable mientras su EBITDA siga estable, pero no tiene mucho margen si suben las tasas o bajan sus ingresos.
- **Volta** necesitaría **más de 14 años** de EBITDA para pagar su deuda y **no le alcanza** para pagar los intereses (cobertura menor a 1): **muy peligrosa**. Si no consigue refinanciar, podría entrar en problemas graves (como en una de las noticias del simulador S10).

## Revisa los vencimientos

No basta con saber cuánto debe una empresa; hay que saber **cuándo** vence. En las notas de los estados financieros hay una tabla de vencimientos. Una empresa con poca deuda pero con un gran vencimiento el próximo año y poco efectivo puede tener problemas si los mercados de crédito están cerrados en ese momento (como pasó en 2008 y por momentos en 2020).

## Revisa la moneda

Si una empresa mexicana tiene ingresos en pesos y deuda en **dólares**, una devaluación del peso aumenta su deuda en pesos de golpe. Muchas crisis de empresas mexicanas (por ejemplo, en 1994–1995) tuvieron que ver con deudas en dólares. Revisa en las notas en qué moneda está la deuda y si la empresa tiene **coberturas cambiarias**.

## Revisa la tasa

¿La deuda es a **tasa fija** o **variable**? Con tasa variable, si suben las tasas de interés, los intereses de la empresa suben y su cobertura empeora.

## Señales de alerta de deuda

1. Deuda neta / EBITDA creciendo año tras año.
2. Cobertura de intereses bajando hacia 2 o menos.
3. Vencimientos grandes en los próximos 12–24 meses sin efectivo suficiente.
4. Deuda en dólares con ingresos en pesos, sin cobertura.
5. Rebajas de calificación crediticia.
6. La empresa emite acciones o vende activos con urgencia para pagar deuda.

## Para Diego

Antes de comprar una acción, Diego revisa siempre dos números: **deuda neta / EBITDA** y **cobertura de intereses**. Si están en zona de peligro, necesita una razón muy buena para invertir, y aun así lo haría con una parte muy pequeña de su dinero. La deuda excesiva es una de las formas más comunes de que una acción vaya a cero.

## La deuda en las crisis

En épocas normales, refinanciar una deuda que vence suele ser sencillo. En una crisis, los bancos y los inversionistas se vuelven cautelosos y pueden negarse a prestar, o hacerlo a tasas muy altas, justo cuando las empresas más lo necesitan. Por eso las empresas con poca deuda y buenos plazos sobreviven mejor las crisis y a veces aprovechan para comprar competidores debilitados.`,
  clave: "**Deuda neta / EBITDA** = (deuda − efectivo) ÷ EBITDA: menos de 2 suele ser cómodo, más de 3–4 merece cuidado. **Cobertura de intereses** = utilidad de operación ÷ intereses: menos de 2–3 es riesgoso. Revisa también **razón circulante**, **vencimientos**, **moneda** (deuda en dólares) y **tasa** (fija o variable). Las referencias dependen del sector.",
  mx: "Las notas de los estados financieros de las emisoras mexicanas detallan la **deuda por moneda, tasa y vencimiento**. Las calificaciones crediticias de sus emisiones de deuda se publican en la BMV, BIVA y en los sitios de las calificadoras. {{v:2026|bmv}}",
  ej: { p: "Minera Sierra Plata (ficticia): deuda 5,000; efectivo 4,000; ventas 16,000; costo 9,000; gastos de operación 1,500; depreciación 1,800; intereses 300; activo circulante 7,000; pasivo circulante 3,000.",
    pasos: ["Utilidad de operación: 16,000 − 9,000 − 1,500 − 1,800 = 3,700; EBITDA = 5,500.", "Deuda neta / EBITDA: (5,000 − 4,000) ÷ 5,500 ≈ 0.18.", "Cobertura de intereses: 3,700 ÷ 300 ≈ 12.3 veces.", "Razón circulante: 7,000 ÷ 3,000 ≈ 2.33."],
    r: "Deuda muy manejable hoy; aun así, como minera, su EBITDA puede caer mucho si bajan los precios de los metales." },
  real: { t: "Durante la crisis de 1994–1995, la fuerte devaluación del peso mexicano multiplicó en pesos las deudas en dólares de muchas empresas y bancos mexicanos, lo que provocó reestructuras y quiebras.", f: "Banco de México, informes anuales de 1995; literatura sobre la crisis del «efecto tequila»", u: "https://www.banxico.org.mx", v: "1995" },
  err: ["Mirar el monto de la deuda sin compararlo con lo que genera la empresa.", "Ignorar los vencimientos de corto plazo.", "Olvidar la moneda de la deuda.", "Usar las mismas referencias para todos los sectores."],
  act: { p: "Con la calculadora C8, calcula las razones de deuda de Aerolíneas Colibrí (ficticia): deuda 18,000; efectivo 2,500; EBITDA 1,900; utilidad de operación 400; intereses 900; activo circulante 5,000; pasivo circulante 8,000. ¿Cómo la calificarías?", s: "Deuda neta / EBITDA = 15,500 ÷ 1,900 ≈ 8.2 (muy alta). Cobertura = 400 ÷ 900 ≈ 0.44 (no alcanza para pagar intereses). Razón circulante = 0.63 (menos de 1). Empresa muy apalancada y frágil ante una caída de ventas o un aumento del combustible." },
  q: [
    ["Deuda neta / EBITDA mide…", ["Cuántos años de EBITDA se necesitarían para pagar la deuda neta", "El margen neto", "El dividendo", "La liquidez de la acción"], 0, "Menos es más cómodo."],
    ["Una cobertura de intereses de 0.6 significa…", ["Que gana 6 veces sus intereses", "Que su utilidad de operación no alcanza para pagar sus intereses", "Que no tiene deuda", "Que tiene mucho efectivo"], 1, "Situación muy peligrosa."],
    ["¿Por qué importa la moneda de la deuda?", ["No importa", "Porque una devaluación encarece la deuda en dólares de una empresa con ingresos en pesos", "Porque cambia el IVA", "Porque cambia el número de acciones"], 1, "Riesgo cambiario."],
    ["Las referencias de deuda son iguales para todos los sectores.", ["Verdadero", "Falso"], 1, "Depende de la estabilidad de los ingresos."],
    { t: "num", p: "Deuda 6,000, efectivo 1,000 y EBITDA 2,500. ¿Deuda neta / EBITDA?", r: 2, u: "veces", tol: 0.001, e: "(6,000 − 1,000) ÷ 2,500 = 2." }
  ],
  res: ["La deuda es útil, el exceso es peligroso.", "Deuda neta / EBITDA y cobertura de intereses son las razones clave.", "Revisa vencimientos, moneda y tipo de tasa.", "Las referencias dependen del sector.", "La deuda excesiva es una causa frecuente de que una acción vaya a cero."],
  g: ["deuda-neta", "deuda-neta-ebitda", "cobertura-intereses", "razon-circulante", "riesgo-cambiario", "ebitda"], h: ["C8"] },

{ n: "7.9", t: "Señales de alerta contables", min: 35,
  sit: "Moda Rápida Norte (ficticia) reporta ventas récord, pero Diego nota que sus cuentas por cobrar crecieron mucho más que las ventas, cambió de auditor y su director de finanzas renunció. ¿Debería preocuparse?",
  obj: ["Reconocer señales de alerta en los estados financieros y en el gobierno corporativo.", "Comparar el crecimiento de utilidades, flujo, cuentas por cobrar e inventarios.", "Saber qué hacer cuando aparecen varias señales a la vez."],
  exp: `## La contabilidad tiene margen de interpretación

Las normas contables permiten cierto **juicio**: cuándo reconocer una venta, cuánto durará un equipo, cuánto de las cuentas por cobrar no se cobrará. La mayoría de las empresas usan ese juicio de buena fe, pero algunas lo usan para **mostrar resultados mejores** de los reales y, en casos extremos, cometen **fraude**. Ningún análisis detecta todo, pero hay señales que conviene revisar siempre.

## Señales en los números

| Señal | Por qué preocupa |
|---|---|
| **Utilidades que crecen pero el flujo de operación no** | Las utilidades no se convierten en efectivo (lección 7.5) |
| **Cuentas por cobrar que crecen mucho más rápido que las ventas** | Ventas que no se cobran, crédito demasiado flexible o ventas ficticias |
| **Inventarios que crecen mucho más rápido que las ventas** | Mercancía que no se vende y podría tener que rebajarse |
| **Márgenes muy superiores a la competencia sin explicación clara** | Pueden reflejar una gran ventaja… o contabilidad agresiva |
| **Cambios frecuentes en políticas contables** | Pueden mover utilidades de un año a otro |
| **Muchas partidas «extraordinarias» que se repiten** | Gastos recurrentes presentados como excepcionales |
| **Cifras «ajustadas» muy distintas de las oficiales** | El maquillaje suele estar en lo que se excluye |
| **Deuda que crece mientras se pagan grandes dividendos** | Dividendos pagados con deuda |
| **Crédito mercantil enorme por adquisiciones** | Riesgo de deterioro si las compras salen mal |
| **Operaciones fuera de balance** | Obligaciones que no se ven en el balance |

## Señales en el gobierno corporativo

- **Cambio de auditor** sin explicación clara, o una opinión del auditor con **salvedades**.
- **Renuncia** repentina del director de finanzas o del director general.
- **Retrasos** en la entrega de reportes a la bolsa (incluso pueden llevar a la suspensión de la acción).
- **Operaciones con partes relacionadas** importantes: la empresa compra, vende o presta a empresas del accionista de control.
- **Consejo poco independiente** o el mismo grupo controlando todo.
- **Directivos que venden muchas acciones** mientras hablan con optimismo.
- **Promoción excesiva** de la acción por la propia empresa o por personas relacionadas.

## Señales en el negocio

- Crecimiento **mucho más rápido** que el de toda la industria sin una razón convincente.
- Dependencia de **un solo cliente** o un solo contrato.
- Explicaciones **confusas** del modelo de negocio.
- Investigaciones de reguladores o demandas importantes.

## Un indicador sencillo: compara crecimientos

| Año | Ventas | Cuentas por cobrar | Utilidad neta | Flujo de operación |
|---|---|---|---|---|
| 1 | 10,000 | 1,000 | 500 | 550 |
| 2 | 11,000 (+10 %) | 1,600 (+60 %) | 650 (+30 %) | 300 (−45 %) |

En el año 2, las ventas crecen 10 %, pero las cuentas por cobrar crecen 60 %, la utilidad 30 % y el flujo de operación **cae** 45 %. Algo no cuadra: la empresa «gana» más pero cobra menos. No prueba un fraude, pero exige investigar.

## Qué hacer con las señales

1. **Una sola señal** no prueba nada: puede tener una explicación legítima (por ejemplo, un nuevo cliente grande que paga a 90 días). Busca la explicación en las notas y en los comentarios de la dirección.
2. **Varias señales a la vez** (como en el caso de Diego: cuentas por cobrar disparadas, cambio de auditor y renuncia del director de finanzas) son motivo para **mucha cautela**. Muchos inversionistas profesionales simplemente se alejan: hay miles de empresas para elegir.
3. **Diversifica**: incluso los profesionales fallan al detectar fraudes; la diversificación limita el daño cuando aparece uno.

## Casos reales

Los grandes fraudes contables, como **Enron** (2001) y **Wirecard** (2020), mostraron varias de estas señales antes de colapsar: utilidades que no se convertían en efectivo, estructuras complejas, partes relacionadas, auditorías cuestionadas y directivos muy promocionales. Los estudiarás en el módulo 15.

## Vendedores en corto y periodistas

En varios mercados, inversionistas que apuestan a la baja (vendedores en corto) y periodistas de investigación han sido los primeros en señalar fraudes contables, como en los casos de Wirecard o de algunas empresas chinas que cotizaban en Estados Unidos. Sus reportes no siempre aciertan y tienen sus propios intereses, pero si una empresa que te interesa recibe acusaciones serias, lee las acusaciones y las respuestas de la empresa con espíritu crítico.

## Escepticismo sano

No se trata de desconfiar de todas las empresas, sino de no aceptar cifras extraordinarias sin preguntar de dónde vienen. Un buen análisis combina curiosidad y escepticismo: entiende el negocio, compara las cifras entre sí y con la competencia, y pregunta por qué cuando algo no cuadra.

Y recuerda que ninguna señal sustituye a la diversificación: ni los mejores analistas detectan todos los problemas a tiempo.`,
  clave: "Señales de alerta: **utilidades sin flujo de efectivo**, **cuentas por cobrar o inventarios** que crecen mucho más que las ventas, márgenes inexplicablemente altos, partidas «extraordinarias» repetidas, cifras ajustadas muy distintas, **cambio de auditor**, renuncias, **partes relacionadas** y retrasos en los reportes. Una señal se investiga; varias juntas piden cautela.",
  mx: "En México, las emisoras publican el **informe del auditor**, las **operaciones con partes relacionadas** (revisadas por el comité de prácticas societarias) y sus **eventos relevantes** (como renuncias o cambios de auditor) en la BMV y BIVA. La CNBV puede sancionar a emisoras que no entreguen información a tiempo. {{v:2026|cnbv}}",
  ej: { p: "Moda Rápida Norte (ficticia): ventas pasan de 12,000 a 13,200 (+10 %); cuentas por cobrar de 1,500 a 2,700; inventarios de 2,000 a 3,000; utilidad neta de 350 a 480; flujo de operación de 900 a 200. Además cambió de auditor.",
    pasos: ["Cuentas por cobrar: +80 % contra ventas +10 %.", "Inventarios: +50 % contra ventas +10 %.", "Utilidad: +37 % mientras el flujo de operación cae 78 %.", "Cambio de auditor sin explicación.", "Varias señales a la vez."],
    r: "Las utilidades crecen pero el efectivo se desploma y suben cobranza e inventarios: hay que investigar a fondo o mantenerse al margen." },
  real: { t: "Wirecard, empresa alemana de pagos que llegó a formar parte del índice DAX, se declaró en insolvencia en junio de 2020 después de reconocer que unos 1,900 millones de euros que supuestamente tenía en cuentas fiduciarias probablemente no existían; durante años hubo reportajes periodísticos y señales de alerta sobre su contabilidad.", f: "Financial Times, investigaciones sobre Wirecard (2019–2020); comunicado de Wirecard AG (junio de 2020)", u: "https://www.ft.com", v: "2020" },
  err: ["Ignorar el flujo de efectivo cuando la utilidad se ve bien.", "Descartar una señal sin buscar su explicación, o exagerar una sola señal.", "Confiar en las cifras ajustadas sin compararlas con las oficiales.", "Concentrar mucho dinero en una empresa con varias señales de alerta."],
  act: { p: "Con los datos de la tabla de la explicación (años 1 y 2), calcula el crecimiento de cada concepto y escribe tres preguntas que harías a la empresa.", s: "Ventas +10 %; cuentas por cobrar +60 %; utilidad +30 %; flujo de operación −45 %. Preguntas: ¿por qué crecen tanto las cuentas por cobrar?, ¿cambiaron los plazos de crédito a clientes?, ¿por qué la utilidad crece y el flujo cae?, ¿hay ventas a partes relacionadas?" },
  q: [
    ["¿Qué señal sugiere que las utilidades no se convierten en efectivo?", ["Flujo de operación consistentemente menor que la utilidad", "Dividendos estables", "Ventas que crecen igual que la cobranza", "Poca deuda"], 0, "Revisa el flujo de efectivo."],
    ["Las cuentas por cobrar que crecen mucho más que las ventas pueden indicar…", ["Mejor cobranza", "Ventas que no se cobran o crédito demasiado flexible", "Menos deuda", "Más dividendos"], 1, "Hay que investigar."],
    ["El cambio repentino de auditor sin explicación es una señal de alerta.", ["Verdadero", "Falso"], 0, "Sobre todo junto con otras señales."],
    ["¿Qué hacer si aparecen varias señales de alerta a la vez?", ["Comprar más", "Investigar a fondo o mantenerse al margen", "Ignorarlas", "Usar apalancamiento"], 1, "Hay miles de empresas para elegir."],
    ["¿Qué protege mejor contra el daño de un fraude no detectado?", ["La diversificación", "Una sola acción grande", "El apalancamiento", "Las cifras ajustadas"], 0, "Limita el daño."]
  ],
  res: ["La contabilidad permite juicio; algunas empresas lo usan para maquillar.", "Compara crecimiento de ventas, cobranza, inventarios, utilidad y flujo.", "Revisa auditor, renuncias, partes relacionadas y retrasos.", "Una señal se investiga; varias juntas piden cautela.", "La diversificación limita el daño de un fraude."],
  g: ["flujo-efectivo", "estado-resultados", "gobierno-corporativo", "informe-anual", "fraude"], h: [] }
], [
  ["¿Qué busca el análisis fundamental?", ["Estimar el valor de una empresa y compararlo con su precio", "Predecir el precio de mañana", "Dibujar tendencias", "Calcular comisiones"], 0, "Valor contra precio."],
  ["¿Cuál es el primer paso de un análisis fundamental?", ["Calcular el PER", "Entender el negocio", "Ver la gráfica", "Preguntar a un amigo"], 1, "Si no lo entiendes, detente."],
  ["¿Dónde publican sus reportes las emisoras de la BMV?", ["Emisnet y su sección de inversionistas", "Redes sociales", "El SAT", "El IMSS"], 0, "Fuentes oficiales."],
  ["¿Qué sección del informe anual describe lo que podría salir mal?", ["Factores de riesgo", "Portada", "Glosario", "Índice"], 0, "Léela siempre."],
  ["Utilidad bruta = …", ["Ventas − costo de ventas", "Ventas − impuestos", "Utilidad neta + intereses", "Activos − pasivos"], 0, "Primer nivel."],
  ["EBITDA = …", ["Utilidad de operación + depreciación y amortización", "Utilidad neta", "Ventas", "Flujo libre"], 0, "Aproximación operativa."],
  { t: "gen", g: "per" },
  ["La ecuación contable es…", ["Activos = Pasivos + Capital contable", "Ventas = Costos + Utilidad", "Pasivos = Activos + Capital", "Capital = Ventas"], 0, "Siempre cuadra."],
  ["El balance general es…", ["Una foto en una fecha", "Lo ocurrido en un año", "Solo el efectivo", "El precio de la acción"], 0, "Activos, pasivos y capital."],
  { t: "num", p: "Activo circulante 6,000 y pasivo circulante 4,000. ¿Razón circulante?", r: 1.5, u: "veces", tol: 0.001, e: "6,000 ÷ 4,000 = 1.5." },
  ["Flujo libre de efectivo = …", ["Flujo de operación − capex", "Ventas − costos", "Utilidad + dividendos", "Efectivo − deuda"], 0, "Lo que queda tras invertir."],
  ["Si las cuentas por cobrar suben mucho, el flujo de operación…", ["Baja", "Sube", "No cambia", "Se duplica"], 0, "Vendiste sin cobrar."],
  { t: "num", p: "Flujo de operación 3,000 y capex 1,200. ¿Flujo libre?", r: 1800, u: "millones", tol: 0.001, e: "3,000 − 1,200 = 1,800." },
  { t: "num", p: "Ventas 20,000 y utilidad neta 1,600. ¿Margen neto en %?", r: 8, u: "%", tol: 0.001, e: "1,600 ÷ 20,000 = 8 %." },
  ["¿Con quién conviene comparar los márgenes de una empresa?", ["Con empresas del mismo sector y con su historia", "Con cualquier empresa", "Con el IPC", "Con la inflación"], 0, "Mismo sector."],
  { t: "num", p: "Utilidad neta 1,200 y capital contable 8,000. ¿ROE en %?", r: 15, u: "%", tol: 0.001, e: "1,200 ÷ 8,000 = 15 %." },
  ["Una empresa crea valor cuando…", ["Su ROIC supera su costo de capital", "Tiene mucha deuda", "Vende mucho", "Paga muchos dividendos"], 0, "Cada peso reinvertido rinde más de lo que cuesta."],
  ["En DuPont, ROE = …", ["Margen neto × rotación de activos × apalancamiento", "Ventas ÷ capital", "Precio ÷ UPA", "Deuda ÷ EBITDA"], 0, "Tres factores."],
  ["Un ROE alto logrado con mucha deuda es…", ["Más sólido", "Más frágil", "Igual de sólido", "Imposible"], 1, "Depende del apalancamiento."],
  { t: "num", p: "Deuda 8,000, efectivo 2,000 y EBITDA 3,000. ¿Deuda neta / EBITDA?", r: 2, u: "veces", tol: 0.001, e: "(8,000 − 2,000) ÷ 3,000 = 2." },
  { t: "num", p: "Utilidad de operación 2,400 e intereses 600. ¿Cobertura de intereses?", r: 4, u: "veces", tol: 0.001, e: "2,400 ÷ 600 = 4." },
  ["¿Por qué es riesgosa la deuda en dólares para una empresa con ingresos en pesos?", ["Porque una devaluación la encarece en pesos", "Porque paga menos intereses", "Porque no vence", "No es riesgosa"], 0, "Riesgo cambiario."],
  ["Utilidades que crecen con flujo de operación que cae es…", ["Una señal de alerta", "Una buena señal", "Normal siempre", "Irrelevante"], 0, "Hay que investigar."],
  ["El cambio de auditor sin explicación, junto con la renuncia del director de finanzas, sugiere…", ["Mucha cautela", "Comprar más", "Nada", "Apalancarse"], 0, "Varias señales juntas."],
  ["El valor en libros por acción siempre es igual al precio.", ["Verdadero", "Falso"], 1, "El balance no capta todo el valor."]
]);
