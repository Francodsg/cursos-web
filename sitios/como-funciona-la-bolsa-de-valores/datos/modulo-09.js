// M9. Análisis técnico I: gráficas, velas, tendencias, soportes y resistencias
registrarModulo("M9", [
{ n: "9.1", t: "Qué es el análisis técnico y qué dice la evidencia", min: 35, e: true,
  sit: "Un video promete: «Aprende a leer gráficas y gana 3 % diario con este patrón infalible». Diego quiere saber qué es realmente el análisis técnico, si funciona y qué dicen los estudios serios.",
  obj: ["Definir el análisis técnico y sus supuestos.", "Resumir lo que dice la evidencia académica sobre su utilidad.", "Distinguir un uso prudente del análisis técnico de las promesas engañosas."],
  exp: `## Qué es

El **análisis técnico** estudia los **precios y volúmenes pasados**, normalmente en gráficas, para identificar **tendencias**, **niveles importantes** y **patrones** que, según sus practicantes, ayudan a decidir cuándo comprar o vender. A diferencia del análisis fundamental, no se pregunta cuánto vale la empresa, sino **qué está haciendo el precio**.

## Sus supuestos

La teoría de Dow (lección sobre personajes: Charles Dow) y la tradición técnica parten de ideas como:

1. **El precio lo descuenta todo**: toda la información conocida ya está reflejada en el precio.
2. **Los precios se mueven en tendencias**, y una tendencia en marcha tiende a continuar hasta que da señales de agotarse.
3. **La historia se repite**: como la psicología humana (miedo, codicia) no cambia, ciertos patrones de comportamiento se repiten en las gráficas.

## Qué dice la evidencia

Es importante ser honesto: el análisis técnico es **muy debatido**.

- **Argumentos en contra**: la hipótesis de los mercados eficientes (Eugene Fama) sostiene que los precios pasados ya están reflejados en el precio actual y que no deberían servir para predecir de forma rentable. Muchos estudios encuentran que, después de costos de operación, la mayoría de las reglas técnicas no superan a comprar y mantener. Además, las investigaciones de Brad Barber y Terrance Odean sobre miles de cuentas de inversionistas individuales encontraron que quienes operan con más frecuencia obtienen, en promedio, peores rendimientos netos.
- **Argumentos a favor**: algunos estudios académicos han documentado efectos como el **momentum** (las acciones que más subieron en los últimos meses tienden a seguir subiendo un tiempo) y encontraron que ciertas reglas simples tuvieron valor en algunos periodos históricos (por ejemplo, Brock, Lakonishok y LeBaron, 1992, con medias móviles en el Dow Jones). Otros (Lo, Mamaysky y Wang, 2000) encontraron que algunos patrones gráficos contienen algo de información.
- **El problema práctico**: los efectos que se documentan tienden a **debilitarse** cuando se vuelven conocidos, son pequeños frente a los **costos** y es fácil **sobreajustar** (encontrar reglas que funcionaron en el pasado por casualidad; lección 10.7).

Conclusión prudente: **no hay evidencia sólida de que un inversionista individual pueda ganar de forma consistente usando patrones gráficos**, y sí la hay de que operar mucho suele salir caro. Eso no hace inútil todo el análisis técnico, pero sí desmiente las promesas de «patrones infalibles».

## Usos prudentes

Muchos inversionistas usan el análisis técnico de forma limitada y razonable:

- Para **entender el contexto**: ¿la acción está en tendencia alcista, bajista o lateral?
- Para **elegir niveles** de órdenes limitadas o stops (cerca de soportes o resistencias).
- Para **gestionar el riesgo**: definir de antemano dónde salir si una idea no funciona.
- Para **evitar comprar en plena euforia** o vender en pleno pánico, reconociendo movimientos extremos.

Y casi siempre lo combinan con el análisis fundamental y con reglas de tamaño de posición (lección 10.8).

## Señales de engaño

Desconfía de quien promete:

- Rendimientos diarios, semanales o mensuales fijos («3 % diario»).
- Patrones «infalibles» o «secretos».
- Resultados sin mostrar pérdidas, comisiones ni historial verificable.
- Cursos o «señales» caras con urgencia de comprar.

Un 3 % diario compuesto durante un año (unos 250 días hábiles) multiplicaría el dinero por más de 1,600 veces. Si alguien pudiera hacerlo, no estaría vendiendo cursos.

## Lo que verás en este módulo y el siguiente

Aprenderás a leer gráficas y velas, identificar tendencias, soportes, resistencias, volumen y figuras (M9), y a usar indicadores como medias móviles, RSI, MACD y Bandas de Bollinger (M10). Lo harás con **datos ficticios** en los simuladores **S4** y **S5**, con una mirada crítica: entender estas herramientas te sirve para usarlas con prudencia y para no caer en promesas falsas.`,
  clave: "El **análisis técnico** estudia precios y volúmenes pasados para identificar tendencias, niveles y patrones. La **evidencia** es mixta: hay efectos documentados (como el momentum), pero después de costos la mayoría de las reglas no supera a comprar y mantener, y operar mucho suele salir caro. Úsalo con prudencia (contexto, niveles, riesgo) y desconfía de patrones «infalibles».",
  mx: "Las plataformas de las casas de bolsa en México suelen incluir gráficas e indicadores técnicos. La **CONDUSEF** y la **CNBV** han alertado sobre ofertas en redes sociales de cursos y «señales» con promesas de ganancias garantizadas; verifica siempre a quién le compras un servicio. {{v:2026|condusef}}",
  ej: { p: "Un curso promete 3 % de ganancia diaria. Diego calcula qué significaría con $10,000 durante 250 días hábiles.",
    pasos: ["Factor diario: 1.03.", "En 250 días: 1.03²⁵⁰ ≈ 1,620.", "$10,000 × 1,620 ≈ $16.2 millones en un año.", "Nadie con ese método necesitaría vender cursos; la promesa es irreal."],
    r: "La promesa implica multiplicar el dinero más de 1,600 veces en un año: es una señal clara de engaño." },
  real: { t: "Brad Barber y Terrance Odean analizaron más de 66,000 cuentas de una casa de bolsa estadounidense (1991–1996) y encontraron que los hogares que operaban con más frecuencia obtuvieron rendimientos netos anuales notablemente menores que el mercado; titularon su artículo «Trading Is Hazardous to Your Wealth».", f: "Barber, B. y Odean, T. (2000). Journal of Finance, 55(2)", u: "", v: "2000" },
  err: ["Creer que hay patrones infalibles.", "Ignorar los costos de operar con frecuencia.", "Confiar en resultados sin historial verificable ni pérdidas mostradas.", "Usar el análisis técnico sin reglas de riesgo."],
  act: { p: "Calcula qué significan estas promesas en un año (250 días hábiles o 52 semanas): 1 % diario, 2 % semanal, 5 % mensual. ¿Cuál es razonable?", s: "1 % diario: 1.01²⁵⁰ ≈ 12 veces. 2 % semanal: 1.02⁵² ≈ 2.8 veces (+180 %). 5 % mensual: 1.05¹² ≈ 1.8 veces (+80 %). Ninguna es razonable como promesa sostenida; los índices amplios han rendido históricamente cifras de un dígito alto por año en promedio, sin garantía." },
  q: [
    ["¿Qué estudia el análisis técnico?", ["Los estados financieros", "Los precios y volúmenes pasados", "La dirección de la empresa", "Los impuestos"], 1, "Se basa en gráficas."],
    ["¿Qué dice en general la evidencia sobre operar con frecuencia?", ["Que siempre gana", "Que en promedio da peores rendimientos netos", "Que no tiene costos", "Que garantiza ganancias"], 1, "Barber y Odean, entre otros."],
    ["¿Qué es el momentum?", ["La tendencia de las acciones que más subieron a seguir subiendo un tiempo", "Un impuesto", "Una orden stop", "Un dividendo"], 0, "Es un efecto documentado, aunque variable."],
    ["Una promesa de 3 % diario garantizado es realista.", ["Verdadero", "Falso"], 1, "Implicaría multiplicar el dinero más de 1,600 veces al año."],
    ["¿Cuál es un uso prudente del análisis técnico?", ["Apostar todo a un patrón", "Elegir niveles para órdenes y gestionar el riesgo", "Operar 50 veces al día", "Ignorar los costos"], 1, "Contexto, niveles y riesgo."]
  ],
  res: ["El análisis técnico estudia precios y volúmenes pasados.", "Supone que los precios tienen tendencias y que la psicología se repite.", "La evidencia es mixta y los costos pesan mucho.", "Úsalo para contexto, niveles y riesgo, no como predicción infalible.", "Desconfía de promesas de ganancias fijas."],
  g: ["analisis-tecnico", "tendencia", "mercados-eficientes", "overtrading", "fraude"], h: ["S4", "S5"] },

{ n: "9.2", t: "Tipos de gráficas y temporalidades", min: 40, e: true,
  sit: "Diego abre la gráfica de un ETF y puede elegir «línea», «barras» o «velas», y periodos de «1 día», «1 semana», «1 año» o «5 años». La misma acción se ve subiendo en una y bajando en otra. ¿Cuál es la correcta?",
  obj: ["Distinguir gráficas de línea, barras y velas.", "Elegir la temporalidad adecuada según el horizonte.", "Explicar la diferencia entre escala lineal y logarítmica."],
  exp: `## Tres formas de dibujar el precio

| Tipo | Qué muestra | Para qué sirve |
|---|---|---|
| **Línea** | Une los precios de cierre de cada periodo | Ver la tendencia general de forma limpia |
| **Barras (OHLC)** | Para cada periodo: apertura, máximo, mínimo y cierre en una barra vertical con dos marcas | Ver el rango completo de cada periodo |
| **Velas japonesas** | La misma información que las barras, con un «cuerpo» entre apertura y cierre | Ver de un vistazo si el periodo fue alcista o bajista (lección 9.3) |

OHLC son las siglas en inglés de *open, high, low, close*: **apertura, máximo, mínimo y cierre**. Las gráficas de línea solo usan el cierre; las de barras y velas, los cuatro precios.

## Temporalidades

Cada vela o barra puede representar un minuto, una hora, un día, una semana o un mes. A esto se le llama **temporalidad** o marco de tiempo.

- **Intradía** (minutos, horas): usadas por quienes operan en el mismo día. Tienen mucho «ruido».
- **Diaria**: la más común para análisis de mediano plazo.
- **Semanal y mensual**: muestran las grandes tendencias y filtran el ruido.

Y además se elige el **periodo** que se muestra: 1 mes, 1 año, 5 años, 20 años.

## Por qué la misma acción «sube» y «baja»

Las dos cosas pueden ser ciertas a la vez. Una acción puede estar en **tendencia alcista de largo plazo** (sube en la gráfica de 5 años), en **corrección de mediano plazo** (baja en la de 3 meses) y **rebotando** hoy (sube en la de 1 día). Ninguna gráfica es «la correcta»: cada una responde a una pregunta distinta. La regla práctica es **usar la temporalidad que coincide con tu horizonte**:

| Tu horizonte | Temporalidad principal |
|---|---|
| Años (inversionista de largo plazo) | Semanal o mensual, periodos de 5–20 años |
| Meses | Diaria, periodos de 1–2 años |
| Días o semanas (operación de corto plazo) | Horaria o diaria |

Para un inversionista de largo plazo, mirar gráficas de minutos genera ansiedad y decisiones impulsivas sin aportar información útil.

## Escala lineal y logarítmica

En una gráfica de **escala lineal**, cada línea horizontal está separada por la misma **cantidad** de pesos (por ejemplo, $10, $20, $30, $40). En una de **escala logarítmica**, cada línea está separada por el mismo **porcentaje** (por ejemplo, $10, $20, $40, $80: cada una es el doble).

¿Por qué importa? En periodos largos, una escala lineal exagera los movimientos recientes y aplasta los antiguos. Pasar de $10 a $20 (+100 %) se ve pequeño junto a pasar de $100 a $120 (+20 %), aunque el primero fue un movimiento mucho mayor en porcentaje. La **escala logarítmica** muestra los cambios porcentuales con la misma altura, por eso es la adecuada para ver la historia de un índice durante décadas.

## Gráficas con dividendos y splits

Al mirar la historia de una acción, verifica si la gráfica está **ajustada**:

- Por **splits**: si no, verás «caídas» falsas el día del split.
- Por **dividendos**: una gráfica de precio no incluye los dividendos; una de rendimiento total, sí. Para comparar el resultado real de dos acciones durante años, usa datos ajustados por dividendos.

## Volumen

Debajo de muchas gráficas aparecen barras de **volumen**: cuántas acciones se negociaron en cada periodo. Lo estudiarás en la lección 9.7.

## Practica

En el simulador **S4** verás gráficas de velas diarias ficticias con su volumen. Compara mentalmente cómo se vería la misma serie como línea, y prueba a describir su tendencia en las primeras 20 velas y en las 60 completas: verás que la respuesta cambia con el periodo que miras.`,
  clave: "Hay gráficas de **línea** (solo cierres), **barras** y **velas** (apertura, máximo, mínimo y cierre). Cada vela puede ser un minuto, un día o una semana (**temporalidad**). Usa la temporalidad que coincida con **tu horizonte**. La escala **logarítmica** muestra cambios porcentuales iguales con la misma altura: úsala para periodos largos. Revisa si la gráfica está ajustada por splits y dividendos.",
  mx: "Las apps de las casas de bolsa en México y los sitios de la BMV y BIVA muestran gráficas de las emisoras. Para valores del SIC, la gráfica local en pesos combina el precio de la bolsa de origen y el tipo de cambio; para analizar la empresa en sí, conviene mirar también la gráfica en su moneda original.",
  ej: { p: "Un índice pasó de 1,000 a 2,000 puntos en sus primeros 10 años y de 10,000 a 20,000 en los últimos 10. En una gráfica lineal, ¿qué movimiento se ve más grande? ¿Y en una logarítmica?",
    pasos: ["Ambos movimientos son de +100 %.", "En escala lineal: el primero ocupa 1,000 puntos de altura y el segundo 10,000: el segundo se ve diez veces mayor.", "En escala logarítmica: ambos ocupan la misma altura, porque los dos duplicaron el valor.", "Para comparar periodos largos, la logarítmica es la honesta."],
    r: "En lineal el segundo parece mucho mayor; en logarítmica se ven iguales, como realmente fueron en porcentaje." },
  real: { t: "Las gráficas históricas de largo plazo de índices como el Dow Jones o el S&P 500 que publican proveedores de datos y bancos centrales suelen presentarse en escala logarítmica, precisamente para que movimientos porcentuales iguales se vean con la misma altura a lo largo de décadas.", f: "Federal Reserve Bank of St. Louis (FRED), gráficas históricas", u: "https://fred.stlouisfed.org", v: "2025" },
  err: ["Mirar gráficas de minutos siendo inversionista de largo plazo.", "Comparar periodos largos en escala lineal.", "Usar gráficas sin ajustar por splits.", "Creer que solo una temporalidad es «la verdadera»."],
  act: { p: "Abre el simulador S4 y describe la tendencia de la Serie 1 en las primeras 20 velas y en las 60 completas. ¿Coinciden?", s: "Depende de la serie, pero es común que un tramo corto muestre una dirección distinta a la de toda la serie. Lección: define tu horizonte antes de leer una gráfica." },
  q: [
    ["¿Qué precios usa una gráfica de línea típica?", ["Apertura y cierre", "Solo los cierres", "Máximos y mínimos", "Volumen"], 1, "Une los precios de cierre."],
    ["¿Qué significa OHLC?", ["Apertura, máximo, mínimo, cierre", "Oferta, demanda, liquidez, comisión", "Orden, hora, límite, cancelación", "Ninguna"], 0, "Open, high, low, close."],
    ["Para un inversionista de largo plazo, ¿qué temporalidad suele ser más útil?", ["Minutos", "Semanal o mensual", "Segundos", "Ninguna"], 1, "Coincide con su horizonte."],
    ["La escala logarítmica muestra cambios porcentuales iguales con la misma altura.", ["Verdadero", "Falso"], 0, "Por eso es útil en periodos largos."],
    ["Una gráfica sin ajustar por un split mostrará…", ["Una caída falsa el día del split", "Un dividendo", "Nada distinto", "Más volumen"], 0, "El precio se divide pero el valor no cambia."]
  ],
  res: ["Línea, barras y velas muestran el precio de formas distintas.", "OHLC: apertura, máximo, mínimo y cierre.", "Elige la temporalidad según tu horizonte.", "Usa escala logarítmica para periodos largos.", "Verifica ajustes por splits y dividendos."],
  g: ["vela", "temporalidad", "apertura", "cierre", "maximo", "minimo"], h: ["S4"] },

{ n: "9.3", t: "Velas japonesas", min: 40, e: true,
  sit: "En la gráfica de Diego hay rectángulos rellenos y huecos, unos largos y otros cortos, con líneas finas arriba y abajo. Quiere saber qué le dice cada vela sobre lo que pasó ese día.",
  obj: ["Identificar las partes de una vela: cuerpo y mechas.", "Distinguir velas alcistas y bajistas.", "Interpretar lo que una vela dice sobre la lucha entre compradores y vendedores."],
  exp: `## Origen

Las **velas japonesas** se atribuyen tradicionalmente a comerciantes de arroz de Japón en el siglo XVIII, como **Munehisa Homma**, de Sakata. Las popularizó en Occidente Steve Nison en 1991. Hoy son la forma más usada de ver gráficas de precios.

## Las partes de una vela

Cada vela resume un periodo (por ejemplo, un día) con cuatro precios:

- **Apertura**: precio al empezar el periodo.
- **Cierre**: precio al terminar.
- **Máximo**: precio más alto.
- **Mínimo**: precio más bajo.

Se dibuja así:

- El **cuerpo** (rectángulo) va de la apertura al cierre.
- Las **mechas** o sombras (líneas finas) llegan hasta el máximo (arriba) y el mínimo (abajo).

## Alcista y bajista

| Vela | Cierre respecto a la apertura | En este curso se dibuja | Significado |
|---|---|---|---|
| **Alcista** | Cierre **mayor** que la apertura | Cuerpo **relleno**, color verde | Los compradores dominaron el periodo |
| **Bajista** | Cierre **menor** que la apertura | Cuerpo **hueco** (solo contorno), color rojo | Los vendedores dominaron el periodo |

Los colores cambian según la plataforma (en algunas, verde y rojo; en otras, blanco y negro). En los simuladores del curso, además del color, las velas alcistas son **rellenas** y las bajistas **huecas**, para que puedas distinguirlas aunque no veas bien los colores.

## Leer una vela

- **Cuerpo largo**: hubo un movimiento fuerte en una dirección; uno de los dos lados dominó con claridad.
- **Cuerpo corto**: poca diferencia entre apertura y cierre; indecisión.
- **Mecha superior larga**: el precio subió mucho durante el periodo, pero los vendedores lo regresaron hacia abajo: **rechazo de precios altos**.
- **Mecha inferior larga**: el precio cayó mucho, pero los compradores lo subieron de nuevo: **rechazo de precios bajos**.
- **Sin mechas**: abrió en un extremo y cerró en el otro; movimiento muy decidido.

## Ejemplo

Una vela diaria con apertura $10.00, máximo $12.60, mínimo $9.50 y cierre $12.00:

- Cierre mayor que apertura → **alcista**.
- Cuerpo de $10.00 a $12.00 (largo: +20 %).
- Mecha superior de $12.00 a $12.60; mecha inferior de $10.00 a $9.50.
- Lectura: día con dominio comprador claro; al final los vendedores recortaron un poco desde el máximo.

## El contexto lo es todo

Una sola vela dice muy poco por sí misma. Su significado depende de:

- **Dónde aparece**: una vela con mecha inferior larga después de una caída prolongada puede indicar que los vendedores se están agotando; la misma vela a mitad de una tendencia lateral puede no significar nada.
- **El volumen**: una vela grande con mucho volumen tiene más peso que una con poco.
- **La temporalidad**: una vela mensual resume mucha más información que una de 5 minutos.

## Lo que las velas no hacen

Las velas **describen** lo que pasó; no **predicen** con certeza lo que pasará. Los patrones de velas (lección 9.4) tienen, según la evidencia disponible, una capacidad predictiva limitada y variable. Úsalas para entender la «historia» de cada periodo, no como oráculo.

## Practica

En el simulador **S4**, pasa el cursor o toca una vela: verás su apertura, máximo, mínimo y cierre. Identifica una vela alcista grande, una bajista grande y una con mecha larga, y describe qué pasó en cada una.`,
  clave: "Una **vela** muestra apertura, máximo, mínimo y cierre: el **cuerpo** va de la apertura al cierre y las **mechas** al máximo y al mínimo. **Alcista**: cierre mayor que apertura; **bajista**: cierre menor. Mechas largas indican **rechazo** de precios. Una vela sola dice poco: importan el **contexto**, el volumen y la temporalidad.",
  mx: "Las plataformas de las casas de bolsa mexicanas permiten elegir gráficas de velas y sus colores. En valores del **SIC**, las velas locales pueden tener huecos o poco volumen cuando la bolsa de origen está cerrada.",
  ej: { p: "Una vela diaria de una acción ficticia: apertura $25.00, máximo $25.40, mínimo $22.80, cierre $25.20.",
    pasos: ["Cierre ($25.20) mayor que apertura ($25.00) → alcista.", "Cuerpo pequeño: solo $0.20 (0.8 %).", "Mecha inferior larga: de $25.00 a $22.80 (−8.8 % durante el día).", "Lectura: los vendedores llevaron el precio muy abajo, pero los compradores lo recuperaron todo y un poco más: rechazo de precios bajos."],
    r: "Vela alcista de cuerpo pequeño con mecha inferior larga: indica que los compradores rechazaron los precios bajos ese día." },
  real: { t: "Steve Nison introdujo de forma amplia las velas japonesas en Occidente con su libro «Japanese Candlestick Charting Techniques» (1991); la tradición atribuye el origen de estas técnicas a comerciantes de arroz japoneses del siglo XVIII, como Munehisa Homma.", f: "Nison, S. (1991). «Japanese Candlestick Charting Techniques»", u: "", v: "1991" },
  err: ["Interpretar una vela aislada sin contexto.", "Confundir el color con el significado en distintas plataformas.", "Creer que una vela predice con certeza el siguiente día.", "Ignorar el volumen."],
  act: { p: "Clasifica y describe estas velas: (a) apertura 50, máximo 51, mínimo 46, cierre 46.5; (b) apertura 30, máximo 33.5, mínimo 29.8, cierre 30.1; (c) apertura 12, máximo 12, mínimo 10, cierre 10.", s: "(a) Bajista de cuerpo largo (−7 %), casi sin mecha inferior: dominio vendedor hasta el cierre. (b) Alcista de cuerpo pequeño con mecha superior larga: los vendedores rechazaron precios altos. (c) Bajista sin mechas: abrió en el máximo y cerró en el mínimo, movimiento muy decidido a la baja." },
  q: [
    ["¿Qué representa el cuerpo de una vela?", ["El rango entre máximo y mínimo", "El rango entre apertura y cierre", "El volumen", "El dividendo"], 1, "Las mechas llegan al máximo y al mínimo."],
    ["Una vela es alcista cuando…", ["El cierre es mayor que la apertura", "El máximo es alto", "Hay mucho volumen", "Es roja"], 0, "Los compradores dominaron el periodo."],
    ["Una mecha superior larga indica…", ["Rechazo de precios altos", "Rechazo de precios bajos", "Que no hubo operaciones", "Un dividendo"], 0, "El precio subió pero lo regresaron."],
    ["Una sola vela predice con certeza el movimiento del día siguiente.", ["Verdadero", "Falso"], 1, "Describe lo que pasó, no predice con certeza."],
    ["¿Qué figura muestra una vela alcista?", ["Vela alcista", "Vela bajista", "Doji", "Martillo"], 0, "Cierre mayor que la apertura.", "vela-alcista"]
  ],
  res: ["Una vela muestra apertura, máximo, mínimo y cierre.", "Cuerpo: apertura a cierre; mechas: al máximo y al mínimo.", "Alcista: cierre > apertura; bajista: cierre < apertura.", "Las mechas largas muestran rechazo de precios.", "El contexto, el volumen y la temporalidad dan sentido a cada vela."],
  g: ["vela", "mecha", "apertura", "cierre", "maximo", "minimo"], h: ["S4"] },

{ n: "9.4", t: "Patrones de velas", min: 40,
  sit: "En foros de inversión, Diego lee sobre «martillos», «dojis», «envolventes» y «estrellas fugaces», con explicaciones como «si ves esto, compra». ¿Qué significan esos patrones y qué tan confiables son?",
  obj: ["Reconocer los patrones de velas más conocidos.", "Interpretar lo que sugieren sobre compradores y vendedores.", "Evaluar con escepticismo su fiabilidad."],
  exp: `## Patrones de una, dos o tres velas

Los patrones de velas son combinaciones de una o pocas velas que, según la tradición técnica, sugieren un **posible cambio de dirección** o una **continuación**. Los más conocidos son:

| Patrón | Cómo se ve | Contexto | Lo que sugiere |
|---|---|---|---|
| **Martillo** | Cuerpo pequeño arriba, mecha inferior larga (al menos el doble del cuerpo), casi sin mecha superior | Después de una caída | Los compradores rechazaron precios bajos: posible giro al alza |
| **Estrella fugaz** | Cuerpo pequeño abajo, mecha superior larga | Después de una subida | Los vendedores rechazaron precios altos: posible giro a la baja |
| **Doji** | Apertura y cierre casi iguales; cuerpo casi inexistente | Cualquier punto | Indecisión; puede anticipar un cambio si aparece tras un movimiento fuerte |
| **Envolvente alcista** | Una vela bajista seguida de una alcista cuyo cuerpo cubre por completo al anterior | Después de una caída | Cambio de control hacia los compradores |
| **Envolvente bajista** | Una vela alcista seguida de una bajista cuyo cuerpo la cubre | Después de una subida | Cambio de control hacia los vendedores |

Hay muchos más (estrella de la mañana, tres soldados blancos, harami…), pero estos cinco cubren las ideas principales.

## El contexto vuelve a ser clave

Un martillo **solo** tiene sentido después de una caída: en una tendencia lateral es simplemente una vela con mecha larga. Y una envolvente alcista en una gráfica de 5 minutos tiene mucho menos peso que en una semanal. Además, los practicantes suelen pedir **confirmación**: que la siguiente vela se mueva en la dirección sugerida antes de actuar.

## ¿Qué tan confiables son?

Aquí hay que ser muy honestos:

- Varios estudios académicos que probaron patrones de velas en distintos mercados encontraron **poca o ninguna** capacidad predictiva después de costos, o resultados que no se repetían en otros periodos o mercados.
- Algunos estudios encontraron ciertos efectos en mercados o periodos específicos, pero pequeños e inestables.
- El problema del **sesgo de selección**: en los libros y en las redes se muestran los ejemplos donde el patrón «funcionó»; rara vez los muchos donde falló.

Conclusión: los patrones de velas pueden servir para **describir** la psicología de un momento y como **una pieza** más de contexto, pero **no** como señales confiables de compra o venta por sí solos. Cualquiera que diga «si ves un martillo, compra» simplifica demasiado.

## Cómo usarlos (si decides hacerlo)

1. Fíjate primero en la **tendencia** y en los **niveles** (soportes y resistencias, lección 9.6).
2. Un patrón cerca de un **soporte o resistencia importante**, con **volumen** alto, tiene más significado que uno aislado.
3. Espera **confirmación**.
4. Define **antes** dónde saldrías si te equivocas (stop) y cuánto arriesgas (tamaño de posición, lección 12.9).
5. Lleva un **registro** de tus decisiones para ver si realmente te funcionan, después de costos.

## Por qué la gente los ve en todos lados

Nuestro cerebro es una máquina de encontrar patrones, incluso en datos al azar. Si generas precios con una moneda al aire (cara sube, cruz baja) y los dibujas en velas, aparecerán martillos, dojis y envolventes. Ese experimento, que puedes hacer con el simulador **S4** (sus series son aleatorias), muestra por qué hay que desconfiar de interpretar cada figura como una señal.

## Las figuras del simulador

En el banco de preguntas de este módulo verás pequeñas gráficas con patrones ficticios. El objetivo es que sepas **reconocerlos** y **explicarlos**, no que los uses como sistema de inversión.`,
  clave: "Patrones comunes: **martillo** (tras caída, rechazo de precios bajos), **estrella fugaz** (tras subida, rechazo de precios altos), **doji** (indecisión) y **envolventes** (cambio de control). Dependen del **contexto** y suelen pedir **confirmación**. La evidencia de su capacidad predictiva es **débil e inestable**: úsalos como contexto, no como señales automáticas.",
  mx: "Muchos cursos y grupos en redes sociales en México enseñan patrones de velas con promesas de ganancias. Antes de pagar por uno, revisa si quien lo ofrece está registrado como asesor ante la CNBV y si muestra resultados verificables con pérdidas incluidas. {{v:2026|cnbv}}",
  ej: { p: "Después de cinco días de caída, una acción ficticia forma una vela con apertura $16.00, máximo $16.30, mínimo $13.00 y cierre $16.10. Al día siguiente sube a $17.80 con volumen alto.",
    pasos: ["Cuerpo: de $16.00 a $16.10 (pequeño, arriba).", "Mecha inferior: de $16.00 a $13.00 (larga, unas 30 veces el cuerpo).", "Contexto: aparece tras una caída → patrón de martillo.", "Confirmación: el día siguiente sube con volumen alto."],
    r: "Es un martillo confirmado: sugiere un posible giro, pero no lo garantiza. Un stop por debajo de $13 limitaría la pérdida si falla." },
  real: { t: "Un estudio de Marshall, Young y Rose (2006) sobre las acciones del Dow Jones (1992–2002) encontró que las señales de patrones de velas no generaban rendimientos superiores de forma consistente, en línea con la hipótesis de mercados eficientes.", f: "Marshall, B., Young, M. y Rose, L. (2006). «Candlestick technical trading strategies: Can they create value for investors?», Journal of Banking & Finance", u: "", v: "2006" },
  err: ["Tomar un patrón como señal automática de compra o venta.", "Ignorar el contexto (tendencia, niveles, volumen).", "No esperar confirmación.", "Recordar solo las veces que el patrón funcionó."],
  act: { p: "Abre el simulador S4 y busca en sus series aleatorias al menos un martillo, un doji y una envolvente. ¿Siguió el precio la dirección que sugería cada patrón?", s: "Encontrarás varios patrones en datos aleatorios; algunos «funcionarán» y otros no, por puro azar. Es la mejor demostración de por qué hay que ser escéptico." },
  q: [
    ["¿Qué patrón aparece en la figura?", ["Martillo", "Estrella fugaz", "Envolvente bajista", "Ninguno"], 0, "Cuerpo pequeño arriba y mecha inferior larga tras una caída.", "martillo"],
    ["¿Qué patrón aparece en la figura?", ["Doji", "Martillo", "Envolvente alcista", "Estrella fugaz"], 0, "Apertura y cierre casi iguales.", "doji"],
    ["¿Qué patrón aparece en la figura?", ["Envolvente alcista", "Envolvente bajista", "Doji", "Martillo"], 0, "Una vela alcista cubre a la bajista anterior tras una caída.", "envolvente-alcista"],
    ["Una estrella fugaz sugiere…", ["Rechazo de precios bajos", "Rechazo de precios altos tras una subida", "Indecisión total", "Un dividendo"], 1, "Mecha superior larga después de una subida."],
    ["La evidencia académica muestra que los patrones de velas son señales muy confiables.", ["Verdadero", "Falso"], 1, "Su capacidad predictiva es débil e inestable."]
  ],
  res: ["Martillo, estrella fugaz, doji y envolventes son los patrones más conocidos.", "Su significado depende del contexto y del volumen.", "Muchos practicantes esperan confirmación.", "La evidencia de su poder predictivo es débil.", "En datos aleatorios también aparecen: sé escéptico."],
  g: ["martillo", "doji", "envolvente", "estrella-fugaz", "vela"], h: ["S4"] }
], []);
