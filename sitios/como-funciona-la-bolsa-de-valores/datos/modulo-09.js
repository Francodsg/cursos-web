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

Aprenderás a leer gráficas y velas, identificar tendencias, soportes, resistencias, volumen y figuras (M9), y a usar indicadores como medias móviles, RSI, MACD y Bandas de Bollinger (M10). Lo harás con **datos ficticios** en los simuladores **S4** y **S5**, con una mirada crítica: entender estas herramientas te sirve para usarlas con prudencia y para no caer en promesas falsas.

## Fundamental, técnico y pasivo

Puedes pensar en tres grandes formas de invertir en acciones: el **análisis fundamental** (elegir empresas por su valor), el **análisis técnico** (decidir según el comportamiento del precio) y la **inversión pasiva** (comprar todo el mercado mediante índices y no intentar elegir ni adivinar). Para la mayoría de las personas, la evidencia favorece a la inversión pasiva como base de la cartera, por sus costos bajos y porque evita muchos errores de conducta. Los otros dos enfoques pueden tener un lugar, sobre todo con una parte menor del dinero y con reglas claras.

## La prueba honesta

Si alguna vez quieres usar una regla técnica, hazte tres preguntas: ¿funcionó en muchos periodos y mercados distintos, o solo en uno?, ¿sigue funcionando después de comisiones, diferenciales e impuestos?, ¿la regla estaba definida **antes** de mirar los datos, o la ajustaste hasta que funcionara? En el simulador S5 podrás comprobar lo fácil que es que una regla gane en una serie y pierda en otra.

## Un recordatorio sobre el tiempo

El análisis técnico exige vigilar el mercado con frecuencia, lo cual tiene un costo en tiempo y en tranquilidad. Muchas personas descubren que pasar horas frente a las gráficas aumenta su ansiedad y sus decisiones impulsivas. Antes de adoptar cualquier método, pregúntate si encaja con tu vida y tu horizonte.`,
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

En el simulador **S4** verás gráficas de velas diarias ficticias con su volumen. Compara mentalmente cómo se vería la misma serie como línea, y prueba a describir su tendencia en las primeras 20 velas y en las 60 completas: verás que la respuesta cambia con el periodo que miras.

## Gráficas comparativas

Otra herramienta útil es la **gráfica comparativa**, que pone en la misma escala el rendimiento de dos o más activos desde un punto de partida común (por ejemplo, todos empiezan en 100). Así puedes ver, por ejemplo, cómo le fue a una acción frente a su índice o frente a un competidor, sin que la diferencia de precios por acción confunda. Para comparar honestamente, usa datos con dividendos incluidos.

## Las gráficas también engañan

Una gráfica puede contar historias muy distintas según el periodo elegido, la escala y el punto de inicio. Un anuncio puede mostrar la gráfica de un fondo desde su peor momento para que parezca que subió mucho, o recortar el eje vertical para exagerar un movimiento pequeño. Cuando veas una gráfica en publicidad o en redes, revisa: ¿desde cuándo empieza?, ¿qué escala usa?, ¿incluye dividendos y costos?, ¿por qué eligieron ese periodo?

## Ruido y señal en las gráficas

En temporalidades muy cortas, casi todo el movimiento es ruido; en las largas, se ve mejor la señal. Esa es otra razón para que el inversionista de largo plazo use gráficas semanales o mensuales.`,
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
    ["¿Qué significa OHLC?", ["Apertura, máximo, mínimo, cierre", "Oferta, demanda, liquidez, comisión", "Orden, hora, límite, cancelación", "Ninguna"], 0, "Siglas en inglés de *open, high, low, close*."],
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

En el simulador **S4**, pasa el cursor o toca una vela: verás su apertura, máximo, mínimo y cierre. Identifica una vela alcista grande, una bajista grande y una con mecha larga, y describe qué pasó en cada una.

## Velas en distintas temporalidades

Una vela semanal resume cinco velas diarias: su apertura es la del lunes, su cierre el del viernes, y su máximo y mínimo los de toda la semana. Por eso una semana puede mostrar una vela alcista aunque haya tenido tres días bajistas, si el viernes cerró por encima de la apertura del lunes. Cambiar de temporalidad cambia la historia que cuentan las velas, y conviene mirar al menos dos: la de tu horizonte y una mayor.

## Huecos entre velas

Cuando una vela abre muy lejos del cierre de la anterior, se forma un **hueco** (*gap*). Los huecos suelen aparecer tras noticias publicadas fuera del horario de la bolsa, como resultados trimestrales. Recuerda la lección 4.6: un hueco puede hacer que una orden stop se ejecute mucho peor de lo esperado.

## Velas y emociones

Las velas son populares porque hacen visible la «batalla» entre compradores y vendedores. Una vela con mecha inferior muy larga cuenta una historia de miedo que se convirtió en compra; una con mecha superior larga, una historia de euforia que se desinfló. Aprender a leer esas historias ayuda a no dejarte llevar por la emoción del momento, aunque no te diga qué pasará mañana.

## Un ejercicio

Toma una semana de velas diarias de cualquier acción y escribe en una frase la historia de cada día; al final, resume la semana. Verás que las velas te obligan a mirar más allá del precio de cierre.

Con práctica, leerás una gráfica de velas tan rápido como un texto.

Empieza por las de tu horizonte.`,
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

En el banco de preguntas de este módulo verás pequeñas gráficas con patrones ficticios. El objetivo es que sepas **reconocerlos** y **explicarlos**, no que los uses como sistema de inversión.

## Patrones y probabilidades

Si decides estudiar patrones con más rigor, piensa en términos de **probabilidades**, no de certezas. Una pregunta útil es: de todas las veces que apareció este patrón en condiciones parecidas, ¿en qué porcentaje el precio subió en los días siguientes, cuánto subió en promedio y cuánto bajó cuando falló? Sin esos datos, un patrón es solo una historia. Y aun con ellos, el resultado del pasado puede no repetirse.

## Combinar con el análisis fundamental

Un uso razonable para un inversionista de largo plazo es este: primero decide con el análisis fundamental qué empresa te interesa y a qué precio; después, si quieres, observa la gráfica para no comprar en pleno desplome sin señales de estabilización, o en plena euforia tras una subida vertical. El patrón no decide qué comprar; a lo mucho, ayuda a elegir un momento menos agitado.

## Cuidado con la sobreinterpretación

Entre más patrones conoces, más ves en cada gráfica. Eso puede llevarte a operar demasiado, a cambiar de opinión con cada vela y a pagar más comisiones. Elige pocas herramientas, entiéndelas bien y úsalas de forma consistente.

## Un registro honesto

Si usas patrones, anota cada vez que aparecen y qué pasó después, incluidas las veces que no actuaste. Al cabo de unos meses tendrás tu propia estadística, más honesta que los ejemplos elegidos de los libros y las redes.`,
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
  g: ["martillo", "doji", "envolvente", "estrella-fugaz", "vela"], h: ["S4"] },
{ n: "9.5", t: "Tendencias", min: 40, e: true,
  sit: "Diego escucha la frase «la tendencia es tu amiga». Quiere saber cómo se identifica una tendencia en una gráfica, cómo se traza una línea de tendencia y cómo saber si se rompió.",
  obj: ["Identificar tendencias alcistas, bajistas y laterales por sus máximos y mínimos.", "Trazar líneas de tendencia correctamente.", "Reconocer señales de debilitamiento o ruptura de una tendencia."],
  exp: `## Qué es una tendencia

Una **tendencia** es la dirección general del precio en un periodo. Se reconoce por la secuencia de **máximos** y **mínimos**:

| Tendencia | Máximos | Mínimos |
|---|---|---|
| **Alcista** | Cada vez más altos | Cada vez más altos |
| **Bajista** | Cada vez más bajos | Cada vez más bajos |
| **Lateral** (rango) | Parecidos | Parecidos |

En una tendencia alcista, el precio sube, retrocede un poco (sin llegar al mínimo anterior) y vuelve a subir más que antes. En una bajista, al revés. En un rango lateral, el precio oscila entre un «piso» y un «techo».

## Temporalidades distintas, tendencias distintas

La teoría de Dow distinguía tres niveles: la **tendencia primaria** (meses o años), las **secundarias** (correcciones de semanas o meses dentro de la primaria) y las **menores** (días). Una acción puede estar en tendencia primaria alcista y, a la vez, en una corrección secundaria bajista. Como viste en la lección 9.2, define primero tu horizonte.

## Trazar una línea de tendencia

- **Alcista**: une al menos **dos mínimos** crecientes con una línea que sube; la línea queda **por debajo** del precio.
- **Bajista**: une al menos **dos máximos** decrecientes con una línea que baja; queda **por encima** del precio.

Cuantas más veces el precio «toca» la línea sin romperla, más importante se considera. Una línea con una pendiente muy empinada suele romperse pronto; las más suaves son más duraderas.

En el simulador **S4** puedes trazar líneas tocando dos puntos: la herramienta te dice si tu línea sube (debería unir mínimos) o baja (debería unir máximos).

## Canales

Si trazas una línea paralela a la de tendencia que una los máximos (en una alcista) o los mínimos (en una bajista), obtienes un **canal**: una franja dentro de la cual se mueve el precio.

## Señales de debilitamiento

Ninguna tendencia dura para siempre. Algunas señales de que podría estar perdiendo fuerza:

- **Máximos más bajos** en una tendencia alcista (o mínimos más altos en una bajista).
- **Ruptura de la línea de tendencia** con un cierre claro del otro lado, mejor si es con volumen alto.
- **Volumen que disminuye** en los movimientos a favor de la tendencia.
- **Divergencias** en indicadores como el RSI o el MACD (módulo 10).
- **Velas de rechazo** en zonas importantes (lección 9.4).

Una ruptura no significa necesariamente un cambio a la tendencia contraria: puede pasar a un rango lateral.

## «La tendencia es tu amiga»… hasta que termina

La frase resume el efecto **momentum** (lección 9.1): las tendencias tienden a continuar un tiempo. Pero también tiene un final, y nadie sabe con certeza cuándo. Quien sigue tendencias acepta que va a entrar tarde y salir tarde: no compra en el mínimo ni vende en el máximo, sino que intenta quedarse con la parte media del movimiento. Y debe tener reglas claras de salida.

## Rangos laterales

Muchas acciones pasan largos periodos sin tendencia clara. En un rango, algunos operadores compran cerca del piso y venden cerca del techo, pero cuando el rango se rompe, el movimiento puede ser fuerte. Para un inversionista de largo plazo, un rango lateral de meses o años puede ser simplemente un periodo de espera mientras la empresa crece y su valuación se ajusta.

## Para el inversionista de largo plazo

Si inviertes en un ETF de índice amplio, la tendencia primaria de los índices de acciones ha sido históricamente alcista en periodos muy largos, interrumpida por mercados bajistas (lección 5.6). Intentar salir y entrar en cada cambio de tendencia secundaria suele ser costoso y poco efectivo. Saber identificar tendencias sirve, sobre todo, para entender el contexto y no asustarse por cada corrección.

## Tendencias y fundamentales

A largo plazo, las tendencias de los precios suelen reflejar cambios en los fundamentales: una empresa cuyas utilidades crecen año tras año tiende a mostrar una tendencia alcista de largo plazo, y una cuyo negocio se deteriora, una bajista. Por eso muchos inversionistas usan la tendencia como una **pregunta**: si la acción de una empresa que te parece excelente lleva un año en tendencia bajista, ¿qué está viendo el mercado que tú no ves? A veces es una oportunidad; otras, una advertencia.

## Medias móviles como guía de tendencia

En el módulo 10 verás las **medias móviles**, una forma objetiva de describir la tendencia: si el precio está por encima de su media de 200 días y esa media sube, muchos consideran que la tendencia de largo plazo es alcista. Es una regla más objetiva que trazar líneas a mano, aunque también tiene limitaciones.

## No pelear contra la tendencia (pero tampoco perseguirla)

Comprar una acción en fuerte tendencia bajista solo porque «ya bajó mucho» puede ser como intentar atrapar un cuchillo que cae. Pero perseguir una tendencia alcista después de una subida vertical, por miedo a quedarse fuera, también suele salir caro. El punto medio es tener un plan con precios y reglas definidos de antemano.`,
  clave: "**Tendencia alcista**: máximos y mínimos cada vez más altos; **bajista**: cada vez más bajos; **lateral**: parecidos. La **línea de tendencia** alcista une mínimos crecientes; la bajista une máximos decrecientes. Señales de debilitamiento: máximos más bajos, ruptura de la línea con volumen, volumen decreciente y divergencias. Las tendencias continúan un tiempo, pero terminan.",
  mx: "Puedes trazar líneas de tendencia en las gráficas de las plataformas de las casas de bolsa mexicanas. Para valores poco líquidos de la BMV, las tendencias pueden ser engañosas porque pocas operaciones mueven mucho el precio.",
  ej: { p: "Una acción ficticia marca estos mínimos y máximos sucesivos: mínimo $40, máximo $46, mínimo $43, máximo $50, mínimo $47, máximo $49, mínimo $44.",
    pasos: ["Mínimos: 40 → 43 → 47: crecientes (tendencia alcista).", "Máximos: 46 → 50: crecientes; luego 49: más bajo que 50.", "Último mínimo: 44, más bajo que 47.", "Se rompió la secuencia de máximos y mínimos crecientes."],
    r: "La tendencia alcista se debilitó: primero un máximo más bajo (49) y luego un mínimo más bajo (44)." },
  real: { t: "Los estudios sobre el efecto momentum, como el de Jegadeesh y Titman (1993), encontraron que las acciones con mejores rendimientos en los 3 a 12 meses anteriores tendieron a seguir superando a las de peores rendimientos en los meses siguientes, aunque el efecto ha variado con el tiempo y tiene episodios de fuertes pérdidas.", f: "Jegadeesh, N. y Titman, S. (1993). Journal of Finance, 48(1)", u: "", v: "1993" },
  err: ["Trazar una línea alcista uniendo máximos en vez de mínimos.", "Confundir una corrección secundaria con el fin de la tendencia primaria.", "Creer que una ruptura siempre lleva a la tendencia contraria.", "Seguir tendencias sin reglas de salida."],
  act: { p: "En el simulador S4, elige la Serie 4, traza una línea de tendencia uniendo dos mínimos y luego presiona «Mostrar solución». ¿Qué tendencia tiene la serie completa?", s: "La serie 4 tiene una tendencia de fondo alcista; tu línea debe unir mínimos crecientes y quedar por debajo de la mayoría de las velas. La solución muestra la media de 20 días y los niveles de soporte y resistencia recientes." },
  q: [
    ["Una tendencia alcista se reconoce por…", ["Máximos y mínimos cada vez más altos", "Máximos y mínimos cada vez más bajos", "Volumen bajo", "Velas rojas"], 0, "Secuencia ascendente."],
    ["Una línea de tendencia alcista se traza uniendo…", ["Máximos", "Mínimos crecientes", "Cierres al azar", "Volúmenes"], 1, "Queda por debajo del precio."],
    ["¿Qué figura muestra una tendencia alcista?", ["Tendencia alcista", "Tendencia bajista", "Rango lateral", "Doble techo"], 0, "Máximos y mínimos crecientes.", "tendencia-alcista"],
    ["La ruptura de una tendencia alcista siempre lleva a una tendencia bajista.", ["Verdadero", "Falso"], 1, "Puede pasar a un rango lateral."],
    ["¿Qué figura muestra un rango lateral?", ["Tendencia alcista", "Tendencia bajista", "Rango lateral", "Hombro-cabeza-hombro"], 2, "Máximos y mínimos parecidos.", "lateral"]
  ],
  res: ["Las tendencias se ven en la secuencia de máximos y mínimos.", "Alcista une mínimos crecientes; bajista une máximos decrecientes.", "Hay tendencias primarias, secundarias y menores.", "Señales de debilitamiento: máximos más bajos, rupturas, volumen y divergencias.", "Las tendencias continúan un tiempo, pero terminan."],
  g: ["tendencia", "linea-tendencia", "alcista", "bajista", "maximo", "minimo"], h: ["S4"] },

{ n: "9.6", t: "Soportes y resistencias", min: 45, e: true,
  sit: "Diego nota que una acción ficticia bajó tres veces hasta cerca de $10 y en las tres rebotó, y que cada vez que se acerca a $14 vuelve a bajar. Su prima le dice: «$10 es un soporte y $14 una resistencia». ¿Por qué pasa eso?",
  obj: ["Definir soporte y resistencia y explicar su lógica psicológica.", "Identificar zonas de soporte y resistencia en una gráfica.", "Explicar el cambio de papel y las rupturas falsas."],
  exp: `## Definiciones

- **Soporte**: zona de precio donde, en el pasado, las caídas se **detuvieron** porque aparecieron suficientes compradores.
- **Resistencia**: zona de precio donde, en el pasado, las subidas se **detuvieron** porque aparecieron suficientes vendedores.

Son **zonas**, no líneas exactas: el precio puede perforarlas por unos centavos y regresar.

## Por qué existen

Los soportes y resistencias reflejan la **memoria** y las **emociones** de los participantes:

- Quienes compraron cerca de $10 y vieron subir el precio están contentos; si vuelve a $10, pueden comprar más. Quienes no compraron la vez anterior y se arrepintieron, esperan otra oportunidad en $10.
- Quienes compraron cerca de $14 y vieron caer el precio quieren «salir sin perder»; cuando el precio regresa a $14, venden. Eso crea oferta en esa zona.
- Muchos ponen órdenes limitadas en **números redondos** ($10, $50, $100) o en máximos y mínimos anteriores, lo que concentra órdenes en esos niveles.

## Cómo identificarlos

1. Busca **mínimos** y **máximos** anteriores donde el precio se dio la vuelta varias veces.
2. Cuantas **más veces** se tocó un nivel y **más volumen** hubo ahí, más importante se considera.
3. Los niveles en temporalidades **mayores** (semanal, mensual) pesan más que los intradía.
4. Los **números redondos** y los **máximos históricos** suelen funcionar como referencias psicológicas.

En el simulador **S4**, el botón «Mostrar solución» marca el mínimo y el máximo de los últimos 30 días como soporte y resistencia aproximados.

## Cambio de papel

Una idea clásica: cuando el precio **rompe** una resistencia con claridad, esa zona tiende a convertirse en **soporte**; cuando rompe un soporte, tiende a convertirse en **resistencia**. Ejemplo: si la acción supera $14 y sube a $16, en la siguiente caída quizá encuentre compradores cerca de $14, donde antes había vendedores.

## Rupturas y rupturas falsas

Una **ruptura** ocurre cuando el precio cierra claramente más allá de un soporte o resistencia, idealmente con **volumen alto**. Pero muchas rupturas son **falsas**: el precio cruza el nivel, activa órdenes stop y compras de quienes buscan rupturas, y luego regresa. Por eso los practicantes suelen:

- Esperar un **cierre** (no solo un movimiento durante el día) más allá del nivel.
- Buscar **volumen** que confirme.
- Aceptar que, aun así, algunas rupturas fallarán.

## Usos prácticos

- **Órdenes limitadas de compra** cerca de un soporte, para no comprar en medio del rango.
- **Órdenes limitadas de venta** cerca de una resistencia, si tu plan es vender en un objetivo.
- **Stops** un poco **por debajo** de un soporte (no justo en él, donde suelen acumularse y donde el ruido puede activarlos).
- **Tamaño de posición**: la distancia entre tu precio de entrada y tu stop define cuánto arriesgas por acción (calculadora **C13**).

## Límites

- Los soportes y resistencias **no garantizan** nada: un soporte puede romperse con fuerza ante una mala noticia.
- En valores poco líquidos, los niveles son menos confiables.
- Las noticias fundamentales (resultados, deuda, fraude) pueden hacer irrelevantes los niveles anteriores.

## Para Diego

Ver que una acción rebotó tres veces en $10 le dice a Diego que ahí hubo compradores; no le garantiza que los habrá la próxima vez. Si decide comprar cerca de $10, debe tener una razón fundamental, un stop por debajo de la zona (por ejemplo, en $9.40) y un tamaño de posición que limite su pérdida si el soporte se rompe.

## Soportes y resistencias en los índices

También los índices tienen zonas que los medios mencionan con frecuencia: «el IPC no logra superar los 60,000 puntos» o «el S&P 500 encontró soporte en su mínimo de marzo». Para un inversionista de largo plazo que aporta con regularidad a un ETF, estos niveles tienen poca importancia práctica; para quien opera a corto plazo, son referencias habituales. Saber qué significan te ayuda a entender las noticias sin sentir que debes actuar.

## Soportes y resistencias dinámicos

Además de los niveles horizontales, una línea de tendencia o una media móvil pueden actuar como soporte o resistencia **dinámicos**, que se mueven con el tiempo. En una tendencia alcista, el precio suele retroceder hasta su línea de tendencia o hasta su media de 50 días y rebotar, hasta que un día no lo hace.

## Planear antes, no durante

La mejor forma de usar estos niveles es planear antes de que el precio llegue a ellos: «si baja a la zona de $10 y la empresa sigue bien, compro tanto; si rompe $9.40 al cierre, salgo». Decidir en el momento, con el precio moviéndose y las emociones activas, suele llevar a errores.

## Niveles y órdenes de otros

Recuerda que muchos participantes ven los mismos niveles y ponen sus órdenes cerca de ellos. Por eso, justo debajo de un soporte muy visible suelen acumularse órdenes stop, y cuando el precio las toca, la caída puede acelerarse un momento antes de rebotar. Ese fenómeno explica muchas rupturas falsas.`,
  clave: "**Soporte**: zona donde las caídas se detuvieron por compradores; **resistencia**: donde las subidas se detuvieron por vendedores. Son **zonas**, más fuertes cuanto más se tocaron, con más volumen y en temporalidades mayores. Al romperse suelen **cambiar de papel**. Hay muchas **rupturas falsas**: espera cierre y volumen, y usa stops un poco más allá del nivel.",
  mx: "En la BMV y BIVA los precios se mueven en múltiplos de una **puja** mínima, y los números redondos funcionan como referencias psicológicas igual que en otros mercados. En emisoras poco bursátiles, los soportes y resistencias son menos confiables por la poca negociación.",
  ej: { p: "Una acción ficticia tiene soporte en $10 y resistencia en $14. Diego compra a $10.30 con un stop en $9.40 y un objetivo de venta limitada en $13.80. Tiene $20,000 y quiere arriesgar como máximo 1 %.",
    pasos: ["Riesgo por acción: 10.30 − 9.40 = $0.90.", "Riesgo máximo: 20,000 × 1 % = $200.", "Acciones: 200 ÷ 0.90 ≈ 222 acciones (≈ $2,287).", "Ganancia potencial si llega al objetivo: (13.80 − 10.30) × 222 ≈ $777.", "Relación ganancia/riesgo ≈ 777 ÷ 200 ≈ 3.9 a 1 (sin comisiones; el stop puede ejecutarse peor con huecos)."],
    r: "Compra 222 acciones arriesgando unos $200 para buscar unos $777: un plan con salida definida, no una certeza." },
  real: { t: "Investigaciones sobre la formación de precios han documentado que las órdenes tienden a concentrarse en números redondos, y que los precios se comportan de forma distinta cerca de esos niveles, lo que da cierta base a la idea de soportes y resistencias psicológicos (por ejemplo, Osler, 2000, sobre el mercado de divisas).", f: "Osler, C. (2000). «Support for Resistance: Technical Analysis and Intraday Exchange Rates», Federal Reserve Bank of New York Economic Policy Review", u: "https://www.newyorkfed.org", v: "2000" },
  err: ["Tratar los soportes y resistencias como líneas exactas.", "Poner el stop justo en el soporte, donde el ruido lo activa.", "Comprar en cada ruptura sin esperar confirmación.", "Ignorar las noticias fundamentales que pueden romper cualquier nivel."],
  act: { p: "En el simulador S4, elige la Serie 3 (más lateral), identifica a ojo un soporte y una resistencia, trázalos con líneas casi horizontales y luego presiona «Mostrar solución». ¿Se parecen?", s: "En una serie lateral, el soporte y la resistencia suelen estar en los mínimos y máximos repetidos de las últimas semanas. Tus líneas deberían estar cerca de las líneas punteadas de la solución, aunque no exactamente en el mismo valor: son zonas." },
  q: [
    ["¿Qué es un soporte?", ["Una zona donde las caídas se detuvieron por compradores", "Una zona donde las subidas se detuvieron", "Un tipo de orden", "Un dividendo"], 0, "Piso donde aparecieron compradores."],
    ["¿Qué figura muestra un soporte (línea punteada)?", ["Soporte", "Resistencia", "Doble techo", "Hombro-cabeza-hombro"], 0, "El precio rebota varias veces en la misma zona baja.", "soporte"],
    ["Cuando una resistencia se rompe con claridad, suele convertirse en…", ["Soporte", "Resistencia más fuerte", "Nada", "Dividendo"], 0, "Cambio de papel."],
    ["Todas las rupturas de soportes o resistencias son verdaderas.", ["Verdadero", "Falso"], 1, "Hay muchas rupturas falsas."],
    ["¿Dónde conviene poner un stop si compras cerca de un soporte?", ["Justo en el soporte", "Un poco por debajo del soporte", "Muy por encima", "No usar stop nunca"], 1, "Para evitar que el ruido lo active."]
  ],
  res: ["Soporte: zona de compradores; resistencia: zona de vendedores.", "Son zonas, más fuertes con más toques, volumen y temporalidad mayor.", "Al romperse suelen cambiar de papel.", "Hay rupturas falsas: espera cierre y volumen.", "Úsalos para órdenes, stops y tamaño de posición, sin garantías."],
  g: ["soporte", "resistencia", "orden-limitada", "orden-stop", "tamano-posicion", "volumen"], h: ["S4", "C13"] },

{ n: "9.7", t: "Volumen", min: 35,
  sit: "Dos días seguidos una acción ficticia sube 4 %. El primer día se negociaron 50,000 acciones; el segundo, 2 millones. Diego se pregunta si da igual o si el volumen dice algo.",
  obj: ["Explicar qué es el volumen y cómo se lee en una gráfica.", "Interpretar el volumen como confirmación o advertencia.", "Reconocer los picos de volumen en eventos extremos."],
  exp: `## Qué es el volumen

El **volumen** es la cantidad de acciones (o títulos) que se negociaron en un periodo. Se dibuja normalmente como **barras verticales debajo** de la gráfica de precios, una por cada vela. En el simulador **S4** las barras de volumen tienen el mismo estilo que su vela: rellenas si la vela fue alcista y huecas si fue bajista.

Junto con el volumen, conviene mirar el **importe negociado** (volumen × precio), que dice cuánto dinero se movió, y el **volumen promedio** de los últimos días o semanas para saber si un día fue normal o excepcional.

## La idea central: el volumen mide la convicción

Un movimiento de precio con **mucho volumen** indica que muchos participantes estuvieron dispuestos a comprar o vender a esos precios: hay **convicción**. Un movimiento con **poco volumen** puede deberse a unas pocas órdenes y ser más fácil de revertir.

En el caso de Diego:

- Día 1: +4 % con 50,000 acciones (supón que el promedio es 300,000) → subida con poca participación: menos confiable.
- Día 2: +4 % con 2,000,000 de acciones (casi 7 veces el promedio) → subida con mucha participación: probablemente hubo una noticia o un interés fuerte.

## Lecturas comunes del volumen

| Situación | Lectura tradicional |
|---|---|
| Tendencia alcista con volumen creciente en las subidas | Tendencia «sana», con participación |
| Subidas con volumen decreciente | La tendencia podría estar perdiendo fuerza |
| Ruptura de una resistencia con volumen muy alto | Ruptura más confiable |
| Ruptura con volumen bajo | Mayor riesgo de ruptura falsa |
| Caída fuerte con volumen extremo tras una larga baja | Posible **capitulación**: venta de pánico que a veces marca mínimos |
| Precio estable con volumen muy bajo | Desinterés; el mercado espera información |

Son lecturas **orientativas**, no reglas. Como todo en el análisis técnico, dependen del contexto y fallan con frecuencia.

## Picos de volumen y eventos

Los mayores volúmenes suelen aparecer en:

- **Publicación de resultados** y eventos relevantes.
- **Cambios en índices** (los fondos indexados compran o venden en el cierre).
- **Vencimientos de derivados**.
- **Crisis y pánicos**: en marzo de 2020, por ejemplo, el volumen negociado en las bolsas de Estados Unidos alcanzó niveles récord.
- **Fechas de rebalanceo** de grandes fondos.

Un pico de volumen sin noticia conocida merece atención: puede haber información que aún no es pública (y recuerda que operar con información privilegiada está prohibido) o un participante grande entrando o saliendo.

## Volumen y liquidez

El volumen también es una medida de **liquidez** (lección 5.2). Antes de comprar, revisa el volumen promedio: si quieres comprar o vender una cantidad grande respecto al volumen diario, moverás el precio. Para un inversionista individual con montos normales y acciones del IPC o ETFs grandes, esto rara vez es un problema; en emisoras de baja bursatilidad, sí.

## Indicadores de volumen

Hay indicadores que resumen la relación entre precio y volumen, como el **OBV** (volumen en balance), que verás en la lección 10.6. Suma el volumen de los días de subida y resta el de los días de bajada, para ver si el volumen «acompaña» a la tendencia.

## Volumen en valores del SIC

En los valores del SIC, el volumen local en la BMV o BIVA puede ser una fracción pequeña del volumen en su bolsa de origen. Para leer el volumen de una acción extranjera, conviene mirar el de su mercado principal.

## Volumen y noticias

Cuando una empresa publica resultados, el volumen suele dispararse. Si el precio sube con mucho volumen tras unos buenos resultados, muchos lo interpretan como que el mercado «acepta» la noticia; si sube con poco volumen, la reacción es menos convincente. Lo mismo ocurre con las malas noticias: una caída con volumen enorme indica que muchos inversionistas reaccionaron y cambiaron de opinión.

## Volumen y manipulación

Recuerda la lección 5.8: un volumen que aparece de repente en una acción pequeña, sin noticia oficial, acompañado de mensajes entusiastas en redes, puede ser parte de un esquema de bombeo y descarga. El volumen alto no siempre significa interés genuino; a veces significa que alguien está vendiendo a los que llegan tarde.

## Volumen y horizonte

Para el inversionista de largo plazo, el volumen sirve sobre todo como medida de **liquidez**: si podrá comprar y vender sin mover el precio. Las lecturas más finas de volumen son herramientas de quienes operan con más frecuencia. No es necesario dominarlas todas para invertir bien.

## Un vistazo práctico

Antes de comprar cualquier acción, mira su volumen promedio de los últimos tres meses y compáralo con el monto que quieres comprar. Si tu compra representa una parte importante del volumen diario, usa órdenes limitadas y quizá divídela en varios días.

Así el volumen trabaja a tu favor.`,
  clave: "El **volumen** es cuántas acciones se negociaron en un periodo y mide la **convicción** detrás de un movimiento. Subidas o rupturas con **volumen alto** son más confiables; con **volumen bajo**, más sospechosas. Los picos de volumen aparecen en resultados, cambios de índices, vencimientos y **pánicos** (posible capitulación). Compara siempre con el **volumen promedio**.",
  mx: "Las apps de las casas de bolsa y los sitios de la **BMV** y **BIVA** muestran el volumen y el importe negociado de cada emisora. El índice de **bursatilidad** de la BMV resume, en parte, el volumen y la frecuencia de negociación. {{v:2026|bmv}}",
  ej: { p: "El volumen promedio diario de una acción ficticia es de 400,000 acciones. Durante cinco días la acción sube, con volúmenes de 600,000; 520,000; 410,000; 300,000 y 210,000.",
    pasos: ["El precio sigue subiendo los cinco días.", "El volumen pasa de 1.5 veces el promedio a apenas 0.5 veces.", "Lectura tradicional: cada vez menos participantes apoyan la subida.", "No es una señal de venta automática, pero sí una advertencia de que la subida pierde fuerza."],
    r: "Subida con volumen decreciente: la tendencia podría estar debilitándose; conviene vigilar el próximo soporte." },
  real: { t: "Durante la volatilidad de marzo de 2020, al inicio de la pandemia, el volumen negociado en las bolsas de Estados Unidos alcanzó niveles récord en varias sesiones, acompañado de caídas fuertes y de la activación de los mecanismos de interrupción del mercado.", f: "Reportes de la NYSE y de Cboe sobre volúmenes de mercado en 2020", u: "https://www.nyse.com", v: "2020" },
  err: ["Mirar solo el precio e ignorar el volumen.", "Interpretar el volumen sin compararlo con su promedio.", "Tomar las lecturas de volumen como reglas infalibles.", "Usar el volumen local de un valor del SIC como si fuera el de su mercado principal."],
  act: { p: "En el simulador S4, busca el día con mayor volumen de una serie. ¿Fue una vela alcista o bajista? ¿Qué pasó con el precio en los días siguientes?", s: "Respuesta según la serie. En datos ficticios aleatorios, los días de mucho volumen suelen coincidir con velas de gran tamaño; lo que sigue después es variable, lo que muestra que el volumen ayuda a interpretar, no a predecir con certeza." },
  q: [
    ["¿Qué mide el volumen?", ["Cuántas acciones se negociaron en un periodo", "El precio máximo", "El dividendo", "La deuda"], 0, "Se dibuja debajo de la gráfica."],
    ["Una ruptura de resistencia con volumen muy alto se considera…", ["Más confiable", "Menos confiable", "Irrelevante", "Ilegal"], 0, "Hay convicción detrás."],
    ["Subidas con volumen decreciente sugieren…", ["Una tendencia que podría perder fuerza", "Una tendencia más fuerte", "Un dividendo próximo", "Nada"], 0, "Menos participantes apoyan la subida."],
    ["Un pico de volumen en una caída fuerte tras una larga baja puede indicar…", ["Capitulación", "Euforia", "Un split", "Un dividendo"], 0, "Venta de pánico."],
    ["El volumen solo tiene sentido si se compara con el volumen promedio.", ["Verdadero", "Falso"], 0, "Así sabes si un día fue normal o excepcional."]
  ],
  res: ["El volumen mide cuántas acciones se negociaron.", "Indica la convicción detrás de un movimiento.", "Rupturas y tendencias con volumen alto son más confiables.", "Los picos aparecen en resultados, índices, vencimientos y pánicos.", "Compara con el promedio; es una guía, no una regla."],
  g: ["volumen", "liquidez", "capitulacion", "obv", "resistencia"], h: ["S4"] },

{ n: "9.8", t: "Figuras chartistas", min: 40,
  sit: "En un foro, alguien muestra una gráfica y dice: «¡Hombro-cabeza-hombro! Va a caer 20 %». Otro responde: «No, es un doble suelo, va a subir». Diego quiere entender qué son esas figuras y por qué dos personas pueden ver cosas distintas en la misma gráfica.",
  obj: ["Reconocer las figuras chartistas más conocidas.", "Explicar cómo se interpretan tradicionalmente.", "Evaluar críticamente su subjetividad y su fiabilidad."],
  exp: `## Qué son

Las **figuras chartistas** (de *chart*, gráfica) son formas que dibujan los precios durante varias semanas o meses y que, según la tradición técnica, anticipan un **cambio** de tendencia (figuras de **cambio**) o una **continuación** (figuras de **continuación**).

## Figuras de cambio

| Figura | Cómo se ve | Interpretación tradicional |
|---|---|---|
| **Hombro-cabeza-hombro** | Tres máximos: el del centro (cabeza) más alto que los dos laterales (hombros); los mínimos entre ellos forman la «línea de cuello» | Al romper la línea de cuello hacia abajo, posible cambio a tendencia bajista |
| **Hombro-cabeza-hombro invertido** | Lo mismo, pero con mínimos | Posible cambio a tendencia alcista |
| **Doble techo** | Dos máximos parecidos separados por una caída | Si rompe el mínimo intermedio, posible cambio a la baja |
| **Doble suelo** | Dos mínimos parecidos separados por una subida | Si rompe el máximo intermedio, posible cambio al alza |

## Figuras de continuación

| Figura | Cómo se ve | Interpretación tradicional |
|---|---|---|
| **Triángulos** (simétrico, ascendente, descendente) | El rango de precios se va estrechando entre dos líneas que convergen | Al romper, continuación (a veces cambio) en la dirección de la ruptura |
| **Banderas y banderines** | Una subida o caída fuerte (el «mástil») seguida de una pausa corta inclinada o triangular | Continuación del movimiento previo |
| **Rectángulos** | Rango lateral entre soporte y resistencia | Ruptura en cualquier dirección |

## El «objetivo» de una figura

Los practicantes suelen proyectar un **objetivo de precio** midiendo la altura de la figura. En un hombro-cabeza-hombro, por ejemplo, la distancia de la cabeza a la línea de cuello se proyecta hacia abajo desde el punto de ruptura. Si la cabeza está en $15 y la línea de cuello en $11, el objetivo tradicional estaría en $11 − $4 = $7. Estos objetivos son **aproximaciones** y fallan a menudo.

## La subjetividad

Uno de los mayores problemas de las figuras es que **dos personas pueden ver figuras distintas en la misma gráfica**, como en el foro de Diego. ¿Dónde empieza y dónde termina la figura? ¿Qué tan parecidos deben ser los dos máximos para ser un doble techo? ¿Qué temporalidad se usa? Esa flexibilidad facilita encontrar después la figura que «explica» lo que pasó, pero hace difícil usarla de forma consistente antes.

## Qué dice la evidencia

Algunos estudios académicos intentaron definir las figuras de forma objetiva con algoritmos. Lo, Mamaysky y Wang (2000), por ejemplo, encontraron que algunas figuras aportaban **cierta información** estadística sobre los rendimientos siguientes en acciones de Estados Unidos, aunque modesta. Otros estudios encontraron resultados débiles o que desaparecían al incluir costos. En conjunto, la evidencia sugiere que las figuras **no** son un método fiable para ganar dinero de forma consistente, y menos para un inversionista individual que paga comisiones.

## Si decides usarlas

- Úsalas como **contexto**, junto con el análisis fundamental.
- Espera la **ruptura** confirmada (cierre y volumen), no la anticipes.
- Define **antes** tu stop (por ejemplo, del otro lado de la línea de cuello) y tu tamaño de posición.
- Registra tus resultados para ver si realmente te funcionan, **después de costos**.

## La lección del módulo

Las herramientas de este módulo (velas, tendencias, soportes, resistencias, volumen y figuras) te ayudan a **leer** una gráfica y a entender lo que hacen los compradores y vendedores. Lo que no hacen es **predecir** con certeza. Usadas con humildad y con reglas de riesgo, pueden ser útiles; usadas como «sistema infalible», suelen salir caras. En el módulo 10 verás los indicadores técnicos y cómo probar una regla de forma honesta.

## Figuras y sesgo retrospectivo

Las figuras son muy claras **después** de que ocurrieron: cuando el precio ya cayó, todos ven el hombro-cabeza-hombro. Pero en tiempo real, la misma gráfica podría haberse convertido en otra cosa: el «tercer hombro» podría haber seguido subiendo y la figura nunca se habría completado. A esto se le llama **sesgo retrospectivo**: creer que algo era predecible porque ya sabemos cómo terminó. Para evitarlo, practica identificando figuras en gráficas que **no** muestren el final, y anota tu predicción antes de ver lo que pasó.

## Figuras en datos aleatorios

Como con los patrones de velas, si generas precios al azar aparecerán dobles techos, triángulos y banderas. El simulador S4 usa series aleatorias: busca en ellas figuras y verás que se forman sin ninguna razón detrás. No significa que las figuras reales sean siempre ruido, pero sí que su sola presencia no prueba nada.

## Lo esencial del módulo

Antes de pasar a los indicadores, recuerda la jerarquía para un inversionista de largo plazo: primero el **plan** (objetivo, horizonte, perfil y diversificación), después el **análisis fundamental** si eliges empresas, y solo al final, como herramienta auxiliar, el **análisis técnico**. Invertir el orden suele llevar a operar demasiado y a perder de vista lo importante.`,
  clave: "Figuras de **cambio**: hombro-cabeza-hombro (y su versión invertida), doble techo y doble suelo. Figuras de **continuación**: triángulos, banderas y rectángulos. Se confirman con la **ruptura** (cierre y volumen) y sus objetivos se miden por la altura de la figura. Son **subjetivas** y su fiabilidad, según la evidencia, es **modesta**.",
  mx: "Las figuras chartistas son tema común en cursos y grupos de inversión en redes. Antes de pagar por «señales» basadas en figuras, verifica si quien las vende está registrado ante la CNBV y si muestra resultados verificables con costos y pérdidas incluidos. {{v:2026|cnbv}}",
  ej: { p: "En una gráfica ficticia, la cabeza de un hombro-cabeza-hombro está en $15, los hombros en $13.50 y $13.40, y la línea de cuello en $11.20. El precio cierra en $10.90 con volumen alto.",
    pasos: ["Altura de la figura: 15 − 11.20 = $3.80.", "Ruptura: cierre en $10.90, por debajo de la línea de cuello, con volumen alto.", "Objetivo tradicional: 11.20 − 3.80 = $7.40.", "Stop tradicional para quien vende en corto o como referencia de invalidación: por encima del hombro derecho, $13.40."],
    r: "Ruptura confirmada con objetivo tradicional cerca de $7.40, que es solo una aproximación y puede no cumplirse." },
  real: { t: "Andrew Lo, Harry Mamaysky y Jiang Wang publicaron en el Journal of Finance (2000) un estudio que definió figuras chartistas con métodos estadísticos objetivos y encontró que algunas aportaban información modesta sobre los rendimientos siguientes de acciones estadounidenses entre 1962 y 1996.", f: "Lo, A., Mamaysky, H. y Wang, J. (2000). «Foundations of Technical Analysis», Journal of Finance, 55(4)", u: "", v: "2000" },
  err: ["Anticipar la ruptura en lugar de esperarla.", "Ver la figura que uno quiere ver.", "Tomar los objetivos de precio como seguros.", "Usar figuras sin stop ni tamaño de posición."],
  act: { p: "Identifica qué figura muestra cada descripción: (a) dos máximos parecidos en $50 separados por una caída a $44; (b) tres mínimos, el del centro más bajo; (c) una subida fuerte seguida de una pausa corta ligeramente inclinada hacia abajo.", s: "(a) Doble techo (se confirma si rompe $44). (b) Hombro-cabeza-hombro invertido. (c) Bandera alcista (figura de continuación)." },
  q: [
    ["¿Qué figura aparece?", ["Hombro-cabeza-hombro", "Doble suelo", "Bandera", "Triángulo"], 0, "Tres máximos con el central más alto.", "hch"],
    ["¿Qué figura aparece?", ["Doble techo", "Doble suelo", "Tendencia alcista", "Soporte"], 0, "Dos máximos parecidos y luego caída.", "doble-techo"],
    ["¿Qué figura aparece?", ["Doble suelo", "Doble techo", "Hombro-cabeza-hombro", "Rango lateral"], 0, "Dos mínimos parecidos y luego subida.", "doble-suelo"],
    ["¿Cuándo se considera confirmado un hombro-cabeza-hombro?", ["Al formarse la cabeza", "Al romper la línea de cuello", "Al formarse el primer hombro", "Nunca"], 1, "La ruptura confirma la figura."],
    ["Dos analistas pueden ver figuras distintas en la misma gráfica.", ["Verdadero", "Falso"], 0, "Las figuras son subjetivas."]
  ],
  res: ["Hay figuras de cambio (HCH, doble techo y suelo) y de continuación (triángulos, banderas).", "Se confirman con la ruptura, cierre y volumen.", "Sus objetivos se miden por la altura y son aproximados.", "Son subjetivas y su fiabilidad es modesta.", "Úsalas como contexto, con stops y tamaño de posición."],
  g: ["figura-chartista", "hch", "doble-techo", "doble-suelo", "tendencia", "volumen"], h: ["S4"] }
], [
  ["¿Qué estudia el análisis técnico?", ["Precios y volúmenes pasados", "Estados financieros", "Gobierno corporativo", "Impuestos"], 0, "Se basa en gráficas."],
  ["La evidencia sobre operar con mucha frecuencia sugiere que…", ["Mejora el rendimiento", "En promedio empeora el rendimiento neto", "No tiene costos", "Garantiza ganancias"], 1, "Por los costos y los errores."],
  ["¿Qué precios usa una vela?", ["Apertura, máximo, mínimo y cierre", "Solo el cierre", "Solo el máximo", "El volumen"], 0, "OHLC."],
  ["Una vela es bajista cuando…", ["El cierre es menor que la apertura", "El cierre es mayor que la apertura", "Tiene mucho volumen", "No tiene mechas"], 0, "Dominaron los vendedores."],
  ["¿Qué muestra la figura?", ["Vela bajista", "Vela alcista", "Doji", "Martillo"], 0, "Cierre menor que la apertura.", "vela-bajista"],
  ["¿Qué patrón muestra la figura?", ["Estrella fugaz", "Martillo", "Doji", "Envolvente alcista"], 0, "Mecha superior larga tras una subida.", "estrella-fugaz"],
  ["¿Qué patrón muestra la figura?", ["Envolvente bajista", "Envolvente alcista", "Martillo", "Doji"], 0, "Una vela bajista cubre a la alcista anterior tras una subida.", "envolvente-bajista"],
  ["Un martillo tiene más sentido…", ["Después de una caída", "En medio de un rango sin tendencia", "Después de un dividendo", "En cualquier lugar"], 0, "Rechazo de precios bajos."],
  ["Para un inversionista de largo plazo, ¿qué temporalidad es más útil?", ["Semanal o mensual", "1 minuto", "5 segundos", "Ninguna"], 0, "Coincide con su horizonte."],
  ["La escala logarítmica es útil para…", ["Periodos largos", "Gráficas de un minuto", "Calcular impuestos", "Nada"], 0, "Muestra cambios porcentuales iguales con la misma altura."],
  ["¿Qué figura muestra una tendencia bajista?", ["Tendencia bajista", "Tendencia alcista", "Rango lateral", "Doble suelo"], 0, "Máximos y mínimos decrecientes.", "tendencia-bajista"],
  ["Una línea de tendencia bajista une…", ["Máximos decrecientes", "Mínimos crecientes", "Volúmenes", "Dividendos"], 0, "Queda por encima del precio."],
  ["¿Qué muestra la figura (línea punteada arriba)?", ["Resistencia", "Soporte", "Martillo", "Doji"], 0, "Las subidas se detienen en la misma zona.", "resistencia"],
  ["Cuando un soporte se rompe, tiende a convertirse en…", ["Resistencia", "Soporte más fuerte", "Dividendo", "Nada"], 0, "Cambio de papel."],
  ["Una ruptura con volumen bajo es…", ["Más sospechosa de ser falsa", "Más confiable", "Imposible", "Obligatoria"], 0, "Falta convicción."],
  { t: "num", p: "Compras en $20 con stop en $18.50 y quieres arriesgar como máximo $300. ¿Cuántas acciones compras?", r: 200, u: "acciones", tol: 0.001, e: "300 ÷ (20 − 18.50) = 300 ÷ 1.50 = 200." },
  ["Un pico de volumen en una caída fuerte tras una larga baja puede indicar…", ["Capitulación", "Euforia", "Un split", "Nada"], 0, "Venta de pánico."],
  ["¿Cuándo se confirma un doble techo?", ["Al romper el mínimo intermedio", "Al formarse el segundo máximo", "Al primer día", "Nunca"], 0, "La ruptura lo confirma."],
  { t: "num", p: "En un hombro-cabeza-hombro, la cabeza está en $30 y la línea de cuello en $24. ¿Objetivo tradicional tras la ruptura?", r: 18, u: "$", tol: 0.001, e: "24 − (30 − 24) = $18." },
  ["Las figuras chartistas son objetivas: todos ven lo mismo.", ["Verdadero", "Falso"], 1, "Son subjetivas."]
]);
