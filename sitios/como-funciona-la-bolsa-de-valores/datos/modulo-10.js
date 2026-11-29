// M10. Análisis técnico II: indicadores
registrarModulo("M10", [
{ n: "10.1", t: "Medias móviles", min: 45, e: true,
  sit: "En la gráfica de su ETF, Diego activa una línea llamada «MA 200» que pasa suavemente por debajo del precio. Su prima le dice que muchos inversionistas miran si el precio está arriba o abajo de esa línea. ¿Qué es y cómo se calcula?",
  obj: ["Calcular una media móvil simple y explicar la exponencial.", "Interpretar la posición del precio respecto a su media y la pendiente de la media.", "Reconocer el retraso inherente de las medias móviles."],
  exp: `## Suavizar el ruido

Una **media móvil** es el promedio de los últimos **n** precios de cierre, que se recalcula cada periodo: al entrar un precio nuevo, sale el más antiguo. Así se obtiene una línea **suavizada** que filtra parte del ruido diario y muestra mejor la tendencia.

## Media móvil simple (SMA)

SMA(n) = suma de los últimos n cierres ÷ n

Ejemplo con 5 días y cierres de $20, $21, $22, $21 y $23: SMA(5) = (20 + 21 + 22 + 21 + 23) ÷ 5 = **$21.40**. Al día siguiente, si el cierre es $24, se elimina el $20 y se agrega el $24: (21 + 22 + 21 + 23 + 24) ÷ 5 = **$22.20**.

## Media móvil exponencial (EMA)

La **media exponencial** da **más peso a los precios recientes**, por eso reacciona más rápido a los cambios. Se calcula con un factor de suavizado k = 2 ÷ (n + 1):

EMA de hoy = cierre de hoy × k + EMA de ayer × (1 − k)

Para n = 20, k = 2 ÷ 21 ≈ 0.095: el cierre de hoy pesa casi 10 % y la historia el 90 %.

## Periodos más usados

| Periodo | Uso común |
|---|---|
| 10 o 20 días | Tendencia de corto plazo |
| 50 días | Tendencia de mediano plazo |
| 200 días | Tendencia de largo plazo; la más citada en medios |

## Cómo se interpretan

- **Posición del precio**: si el precio está **por encima** de su media, se dice que la tendencia de ese plazo es alcista; **por debajo**, bajista.
- **Pendiente de la media**: una media que sube indica tendencia alcista; una que baja, bajista; una plana, rango lateral.
- **Distancia**: un precio muy alejado de su media (muy por encima o muy por debajo) puede indicar un movimiento extremo que, a veces, se corrige.
- **Soporte o resistencia dinámicos**: en tendencias, el precio a menudo retrocede hasta su media y rebota (lección 9.6).

## El retraso

Las medias móviles se basan en precios **pasados**, así que siempre llegan **tarde**: cuando la media de 200 días cambia de dirección, el precio ya se movió bastante. Es el precio de suavizar el ruido. Las medias más cortas o exponenciales reaccionan antes, pero dan más **señales falsas**; las largas dan menos señales falsas, pero más tarde. No hay una media «correcta»: cada una elige un equilibrio entre rapidez y ruido.

## En el simulador

En el simulador **S5** puedes activar las medias de 20 y 50 días sobre una serie ficticia de 250 días y ver cómo la de 20 sigue más de cerca al precio y la de 50 es más lenta. En **S4**, la solución muestra la media de 20 días.

## Uso prudente

Las medias móviles son una forma **objetiva** de describir la tendencia, útil para evitar autoengaños («yo creo que sube»). Pero no predicen: describen. Muchos inversionistas de largo plazo las usan solo como referencia del contexto general, y algunos estudios han examinado reglas basadas en ellas para reducir caídas en mercados bajistas, con resultados que dependen mucho del periodo, del mercado y de los costos (lección 10.2).

## Medias móviles en la práctica del inversionista de largo plazo

Algunas personas usan la media de 200 días como un simple termómetro: si su ETF está por encima de esa media, el mercado está en una fase tranquila o alcista; si está por debajo, está en una fase de corrección o bajista. Esa información no les dice qué hacer, pero les ayuda a **prepararse emocionalmente**: saber que el mercado está en una fase bajista hace menos sorprendentes las caídas y recuerda la importancia de seguir el plan.

## Medias de otros datos

Las medias móviles no solo se calculan sobre precios. También se usan sobre el **volumen** (volumen promedio de 20 o 50 días), sobre las **utilidades** trimestrales (suma de los últimos cuatro trimestres) o sobre indicadores económicos. La idea es siempre la misma: suavizar el ruido para ver la tendencia.

## Medias y diferentes activos

Una media de 50 días en una acción muy volátil se mueve mucho más que en un ETF de bonos. No compares la distancia entre precio y media de activos distintos sin considerar su volatilidad: un 5 % de distancia puede ser normal en una acción y extraordinario en un bono.

## Calcularla a mano una vez

Calcular una media móvil a mano con unos cuantos datos, como en el ejemplo resuelto, te ayuda a entender que no hay nada mágico detrás de esas líneas: son simples promedios. Esa comprensión es tu mejor defensa contra quien las presenta como un secreto.

Con ese entendimiento, podrás usarlas o ignorarlas con criterio propio.

Y recuerda: describir no es predecir.`,
  clave: "Una **media móvil** promedia los últimos n cierres y se recalcula cada periodo. **SMA** = suma ÷ n; la **EMA** pesa más lo reciente (k = 2 ÷ (n + 1)). Precio por encima de su media y media ascendente sugieren tendencia alcista. Todas las medias tienen **retraso**: las cortas reaccionan antes con más señales falsas; las largas, después con menos.",
  mx: "Las plataformas de las casas de bolsa en México incluyen medias móviles simples y exponenciales en sus gráficas. Los noticieros financieros mencionan con frecuencia si el S&P/BMV IPC o el S&P 500 están por encima o por debajo de su media de 200 días.",
  ej: { p: "Cierres de 6 días: $50, $52, $51, $53, $55, $54. Calcula la SMA de 5 días del día 5 y del día 6.",
    pasos: ["Día 5: (50 + 52 + 51 + 53 + 55) ÷ 5 = 261 ÷ 5 = $52.20.", "Día 6: se elimina el 50 y se agrega el 54: (52 + 51 + 53 + 55 + 54) ÷ 5 = 265 ÷ 5 = $53.00.", "El precio del día 6 ($54) está por encima de su media ($53.00).", "La media subió de $52.20 a $53.00: pendiente positiva."],
    r: "SMA(5) = $52.20 y luego $53.00; precio por encima de una media que sube: tendencia corta alcista." },
  real: { t: "Brock, Lakonishok y LeBaron (1992) estudiaron reglas de medias móviles en el índice Dow Jones entre 1897 y 1986 y encontraron que generaron señales con cierto poder predictivo en ese periodo; estudios posteriores encontraron que el efecto se debilitó en datos más recientes y que los costos de operación reducen mucho su atractivo.", f: "Brock, W., Lakonishok, J. y LeBaron, B. (1992). Journal of Finance, 47(5)", u: "", v: "1992" },
  err: ["Creer que la media móvil predice el precio.", "Olvidar el retraso de las medias largas.", "Cambiar de periodo hasta encontrar el que «funciona».", "Tomar cada cruce del precio con su media como señal."],
  act: { p: "Abre el simulador S5. Con la media de 20 y la de 50 activadas, describe en qué tramos el precio estuvo por encima de ambas y en cuáles por debajo. Cambia de serie y repite.", s: "En tramos alcistas, el precio y la media de 20 suelen estar por encima de la de 50; en tramos bajistas, por debajo. En los cambios de tendencia las medias tardan en reaccionar: ese es su retraso." },
  q: [
    ["¿Cómo se calcula una media móvil simple de 5 días?", ["Suma de los últimos 5 cierres ÷ 5", "Máximo − mínimo", "Último cierre × 5", "Promedio de volúmenes"], 0, "Promedio de los últimos n cierres."],
    ["¿Qué diferencia a la media exponencial de la simple?", ["Da más peso a los precios recientes", "Usa volúmenes", "No usa precios", "Es siempre más alta"], 0, "Reacciona más rápido."],
    ["Las medias móviles anticipan los cambios de tendencia antes de que ocurran.", ["Verdadero", "Falso"], 1, "Siempre llevan retraso."],
    ["Un precio por encima de una media de 200 días que sube sugiere…", ["Tendencia de largo plazo alcista", "Tendencia bajista", "Rango lateral", "Un dividendo"], 0, "Descripción objetiva de la tendencia."],
    { t: "num", p: "Cierres: 10, 12, 11, 13. ¿SMA de 4 días?", r: 11.5, u: "$", tol: 0.001, e: "(10 + 12 + 11 + 13) ÷ 4 = 11.5." }
  ],
  res: ["Una media móvil promedia los últimos n cierres.", "La exponencial pesa más lo reciente.", "Precio y pendiente respecto a la media describen la tendencia.", "Todas las medias tienen retraso.", "Describen, no predicen."],
  g: ["media-movil", "media-movil-exponencial", "tendencia", "soporte"], h: ["S5"] },

{ n: "10.2", t: "Cruces de medias", min: 35,
  sit: "Un titular dice: «¡Cruce de la muerte en el índice!». Otro, meses después: «¡Cruce dorado!». Diego quiere saber qué significan y si conviene vender o comprar cuando ocurren.",
  obj: ["Explicar el cruce dorado y el cruce de la muerte.", "Probar una regla de cruce de medias y compararla con comprar y mantener.", "Reconocer las señales falsas y los costos de estas reglas."],
  exp: `## Dos medias, un cruce

Un **cruce de medias** ocurre cuando una media corta cruza a una media larga:

- **Cruce dorado**: la media corta (por ejemplo, 50 días) cruza **hacia arriba** a la larga (200 días). Se interpreta como señal alcista.
- **Cruce de la muerte**: la media corta cruza **hacia abajo** a la larga. Se interpreta como señal bajista.

También se usan combinaciones más cortas (10 y 20 días, 20 y 50) para operaciones de corto plazo.

## Por qué llaman la atención

Los cruces convierten la tendencia en una **regla objetiva**: comprar cuando hay cruce dorado y vender cuando hay cruce de la muerte. No hay que interpretar nada; la regla decide. Eso los hace atractivos para quienes quieren disciplina, y fáciles de probar con datos históricos.

## El problema del retraso, otra vez

Como ambas medias tienen retraso, los cruces llegan **tarde**:

- El cruce de la muerte suele aparecer cuando el mercado ya cayó bastante.
- El cruce dorado suele aparecer cuando ya subió bastante desde el mínimo.

En caídas largas (como 2000–2002 o 2008), una regla de cruces habría evitado parte de la pérdida. Pero en caídas rápidas seguidas de recuperaciones rápidas (como 2020), la regla vende cerca del fondo y vuelve a comprar más caro.

## Las señales falsas (*whipsaws*)

En mercados laterales, las medias se cruzan una y otra vez: compras, vendes, compras, vendes… y en cada vuelta pagas comisiones, diferencial y, si ganas, impuestos. Estas idas y vueltas se llaman **señales falsas** y son el principal enemigo de las reglas de cruces.

## Probar una regla en el simulador

En el simulador **S5** está el **probador de reglas**: eliges una media rápida y una lenta, y una comisión por operación (con IVA), y la herramienta calcula:

- El rendimiento de la regla: comprar en cada cruce alcista y vender en cada cruce bajista.
- El rendimiento de **comprar y mantener** la misma serie.
- El número de operaciones y lo que se pagó en comisiones.

Prueba varias series y varias combinaciones. Notarás que:

1. En algunas series la regla gana a comprar y mantener; en otras, pierde.
2. La combinación que mejor funcionó en una serie rara vez es la mejor en otra.
3. Las comisiones pesan más cuanto más operaciones hay.

Eso ilustra el **sobreajuste** (lección 10.7): si eliges la combinación que mejor funcionó en el pasado, es probable que no funcione igual de bien en el futuro.

## Qué dice la evidencia

Las reglas de medias móviles han sido de las más estudiadas. Algunos trabajos encontraron que reducían la volatilidad y las caídas en ciertos mercados y periodos, a costa de un rendimiento similar o algo menor; otros encontraron que, después de costos e impuestos, no superaban a comprar y mantener. Los resultados dependen mucho del mercado, del periodo y de los detalles de la regla. No hay una conclusión universal que garantice su utilidad.

## Para Diego

Un titular de «cruce de la muerte» no es una orden de vender. Si Diego invierte en un ETF diversificado a largo plazo y tiene un plan, lo más probable es que la mejor decisión sea seguir su plan. Si quisiera usar una regla de cruces, debería probarla en muchos periodos, incluir todos los costos e impuestos, y aceptar que habrá años en que le irá peor que a comprar y mantener.

## Variantes de la regla

Existen muchas variantes: usar medias exponenciales en lugar de simples, exigir que el cruce se mantenga varios días antes de actuar, combinar el cruce con el volumen o con el RSI, o usar solo la posición del precio respecto a su media de 200 días (comprar si está por encima, salir si cierra por debajo). Cada variante cambia el número de operaciones y los resultados, y cada una puede sobreajustarse.

## Cruces e impuestos

Un detalle que suele olvidarse: cada vez que la regla vende con ganancia, en México se genera ISR sobre esa ganancia (lección 6.6), mientras que comprar y mantener difiere el impuesto hasta que vendes. Ese impuesto anticipado reduce el dinero que sigue trabajando para ti, y es otra desventaja de las estrategias que operan con frecuencia.

## La pregunta correcta

En lugar de preguntar «¿funciona el cruce dorado?», pregunta: ¿en qué mercados y periodos funcionó, después de costos e impuestos, frente a qué alternativa y con qué caídas? Y sobre todo: ¿podría seguir esa regla con disciplina durante años en los que le va peor que al mercado? Muchas personas abandonan una regla justo antes de que vuelva a funcionar.

## Para practicar

En el probador de S5, compara la regla 20/50 con una regla más lenta, como 50/200 (si la serie tiene suficientes datos). Verás que la lenta opera menos y tiene menos señales falsas, pero reacciona más tarde.`,
  clave: "**Cruce dorado**: la media corta cruza hacia arriba a la larga; **cruce de la muerte**: hacia abajo. Son reglas objetivas, pero llegan **tarde** y en mercados laterales generan **señales falsas** que cuestan comisiones e impuestos. Pruébalas contra **comprar y mantener**, en muchas series y con costos: la evidencia no es concluyente.",
  mx: "En México, cada operación de compra o venta paga comisión más IVA y, si hay ganancia, ISR. Una regla con muchas operaciones puede perder buena parte de su ventaja por estos costos. Incluye siempre la comisión de tu intermediario al probar una regla. {{v:2026|sat}}",
  ej: { p: "Una regla de cruces hace 12 operaciones al año (6 compras y 6 ventas) con una comisión de 0.29 % con IVA cada una. Comprar y mantener hace solo la compra inicial.",
    pasos: ["Costo de la regla por año: 12 × 0.29 % ≈ 3.5 % del capital (aproximado).", "Costo de comprar y mantener: 0.29 % una vez.", "Para empatar, la regla debe ganar unos 3.2 puntos más al año antes de costos.", "Además, cada venta con ganancia puede generar ISR."],
    r: "Con 12 operaciones al año, la regla necesita superar a comprar y mantener por más de 3 puntos anuales solo para empatar." },
  real: { t: "En marzo de 2020, el S&P 500 registró un «cruce de la muerte» (media de 50 días por debajo de la de 200) cerca del final de la caída de la pandemia; quien vendió por esa señal se perdió buena parte de la recuperación que siguió en los meses siguientes.", f: "Datos históricos del S&P 500 (S&P Dow Jones Indices)", u: "https://www.spglobal.com/spdji/es/", v: "2020" },
  err: ["Vender por un titular de «cruce de la muerte» sin plan.", "Ignorar las comisiones e impuestos de cada operación.", "Elegir la combinación de medias que mejor funcionó en una sola serie.", "Usar reglas de cruces en mercados muy laterales."],
  act: { p: "En el probador del simulador S5, prueba la regla 20/50 en cinco series distintas (botón «Otra serie») con comisión de 0.29 %. Anota en cuántas la regla le ganó a comprar y mantener.", s: "Normalmente la regla gana en algunas series (con tendencias largas) y pierde en otras (laterales o con giros rápidos). El resultado mixto es justamente la lección." },
  q: [
    ["¿Qué es un cruce dorado?", ["La media corta cruza hacia arriba a la larga", "La media corta cruza hacia abajo a la larga", "Un dividendo extraordinario", "Una orden stop"], 0, "Señal tradicionalmente alcista."],
    ["¿Cuál es el principal problema de las reglas de cruces en mercados laterales?", ["Las señales falsas", "Que no hay medias", "Que no hay volumen", "Ninguno"], 0, "Se cruzan una y otra vez."],
    ["Los cruces de medias anticipan los cambios de tendencia.", ["Verdadero", "Falso"], 1, "Llegan tarde por el retraso de las medias."],
    ["¿Con qué conviene comparar una regla técnica?", ["Con comprar y mantener, después de costos", "Con nada", "Con el mejor fondo del año", "Con la inflación únicamente"], 0, "Es la alternativa más simple."],
    ["Cada operación de una regla técnica en México paga…", ["Comisión con IVA y, si hay ganancia, ISR", "Nada", "Solo IVA", "Solo ISR"], 0, "Los costos reducen la ventaja."]
  ],
  res: ["Cruce dorado: corta sobre larga; cruce de la muerte: corta bajo larga.", "Son objetivos pero llegan tarde.", "En mercados laterales generan señales falsas costosas.", "Compáralos con comprar y mantener después de costos.", "La evidencia no garantiza su utilidad."],
  g: ["cruce-dorado", "cruce-muerte", "media-movil", "sobreajuste", "comision"], h: ["S5"] },

{ n: "10.3", t: "RSI: índice de fuerza relativa", min: 40, e: true,
  sit: "Diego ve un indicador debajo de la gráfica que va de 0 a 100, con líneas en 30 y 70. Hoy marca 78 y alguien en un foro escribe: «RSI en sobrecompra, va a caer». ¿Es así de simple?",
  obj: ["Explicar cómo se calcula e interpreta el RSI.", "Distinguir sobrecompra y sobreventa en tendencias y en rangos.", "Reconocer divergencias y los límites del indicador."],
  exp: `## Qué mide

El **RSI** (*relative strength index*, índice de fuerza relativa), creado por J. Welles Wilder en 1978, compara la magnitud de las **subidas** recientes con la de las **bajadas** recientes. Va de **0 a 100**:

- Cerca de **100**: las subidas recientes dominan claramente.
- Cerca de **0**: las bajadas dominan.
- Alrededor de **50**: equilibrio.

## Cómo se calcula (idea)

Con el periodo estándar de **14** días:

1. Para cada día, calcula la ganancia (si subió) o la pérdida (si bajó) respecto al día anterior.
2. Calcula la **ganancia media** y la **pérdida media** de los últimos 14 días (Wilder usa un promedio suavizado).
3. Calcula la fuerza relativa: RS = ganancia media ÷ pérdida media.
4. RSI = 100 − 100 ÷ (1 + RS).

Ejemplo: si la ganancia media es 1.2 y la pérdida media 0.4, RS = 3 y RSI = 100 − 100 ÷ 4 = **75**.

## La lectura tradicional

- **Por encima de 70**: **sobrecompra**. El precio subió mucho y muy rápido; podría corregir.
- **Por debajo de 30**: **sobreventa**. El precio cayó mucho y muy rápido; podría rebotar.

En el simulador **S5** el RSI aparece debajo de la gráfica con líneas punteadas en 30 y 70.

## El gran matiz: tendencias fuertes

En una **tendencia alcista fuerte**, el RSI puede quedarse **por encima de 70 durante semanas** mientras el precio sigue subiendo. Vender solo por «sobrecompra» habría sido un error. Lo mismo ocurre en caídas fuertes: el RSI puede pasar mucho tiempo por debajo de 30 mientras el precio sigue cayendo. Por eso:

- En **rangos laterales**, las lecturas de 30 y 70 suelen funcionar mejor como referencias.
- En **tendencias fuertes**, muchos practicantes ajustan las zonas (por ejemplo, 40–80 en tendencias alcistas) o usan el RSI solo para ver la **fuerza** de la tendencia, no para ir en su contra.

«Sobrecompra» no significa «va a caer»: significa que subió rápido.

## Divergencias

Una **divergencia** ocurre cuando el precio y el RSI se mueven en direcciones distintas:

- **Divergencia bajista**: el precio marca un **máximo más alto**, pero el RSI marca un **máximo más bajo**. Sugiere que la subida pierde fuerza.
- **Divergencia alcista**: el precio marca un **mínimo más bajo**, pero el RSI un **mínimo más alto**. Sugiere que la caída pierde fuerza.

Las divergencias son advertencias, no señales seguras: pueden durar mucho antes de que el precio cambie de dirección, o no llevar a ningún cambio.

## Límites

- El RSI se basa solo en precios pasados; no sabe nada de la empresa.
- El periodo de 14 es una convención; otros periodos dan otras lecturas.
- Como todos los osciladores, genera muchas señales falsas en tendencias.

## Volviendo al foro

Un RSI de 78 dice que el precio subió con fuerza en las últimas semanas. Puede seguir subiendo (si hay una tendencia fuerte) o corregir. Para Diego, como inversionista de largo plazo, un RSI muy alto puede ser, como mucho, una razón para **no perseguir** el precio con una compra impulsiva y esperar un mejor momento dentro de su plan; nunca una razón para vender todo.

## Otros osciladores

El RSI es uno de varios **osciladores** que se mueven entre límites, como el **estocástico** (que compara el cierre con el rango de máximos y mínimos recientes) o el **Williams %R**. Todos intentan medir si el precio está en un extremo de su rango reciente, y todos comparten las mismas limitaciones: funcionan mejor en rangos que en tendencias y generan señales falsas.

## El RSI como filtro, no como gatillo

Una forma más prudente de usar el RSI es como **filtro**: por ejemplo, un inversionista de largo plazo que ya decidió comprar una empresa por su valor podría preferir no comprar el día en que el RSI marca 85 tras una subida vertical, y esperar unos días. No está usando el RSI para decidir **qué** comprar, sino para evitar comprar en un momento de euforia extrema. Aun así, debe aceptar que a veces el precio seguirá subiendo sin él.

## Periodos distintos

Con un periodo más corto (por ejemplo, 7 días) el RSI se mueve más y toca los extremos con frecuencia; con uno más largo (21 o 30 días) se mueve menos. Cambiar el periodo hasta que el indicador «acierte» en el pasado es otra forma de sobreajuste (lección 10.7).

## RSI y noticias

Un RSI muy bajo después de una mala noticia importante (por ejemplo, la pérdida del cliente principal) no significa que el precio «deba» rebotar: la noticia puede haber cambiado el valor de la empresa. Siempre combina la lectura técnica con lo que sabes del negocio.

## Un resumen práctico

Piensa en el RSI como en un velocímetro: dice qué tan rápido se movió el precio recientemente, no hacia dónde irá. Un auto puede ir muy rápido y seguir acelerando, o frenar en cualquier momento.`,
  clave: "El **RSI** (Wilder, 1978) va de 0 a 100 y compara subidas y bajadas recientes: RSI = 100 − 100 ÷ (1 + ganancia media ÷ pérdida media), con 14 periodos. Por encima de 70: **sobrecompra**; por debajo de 30: **sobreventa**. En **tendencias fuertes** puede quedarse en esas zonas mucho tiempo. Las **divergencias** son advertencias, no certezas.",
  mx: "El RSI está disponible en las gráficas de casi todas las casas de bolsa en México. Recuerda que en emisoras de baja bursatilidad, unos pocos días con operaciones aisladas pueden mover mucho el RSI sin que signifique nada.",
  ej: { p: "En los últimos 14 días, la ganancia media diaria de una acción fue $0.30 y la pérdida media $0.60.",
    pasos: ["RS = 0.30 ÷ 0.60 = 0.5.", "RSI = 100 − 100 ÷ (1 + 0.5) = 100 − 66.67 = 33.3.", "Está cerca de la zona de sobreventa (30), pero no dentro.", "Lectura: las bajadas recientes fueron el doble de fuertes que las subidas."],
    r: "RSI ≈ 33: predominan las bajadas, cerca de sobreventa, sin ser una señal por sí misma." },
  real: { t: "J. Welles Wilder Jr. presentó el RSI en su libro «New Concepts in Technical Trading Systems» (1978), junto con otros indicadores que siguen usándose ampliamente en plataformas de análisis.", f: "Wilder, J. W. (1978). «New Concepts in Technical Trading Systems»", u: "", v: "1978" },
  err: ["Vender automáticamente cuando el RSI supera 70.", "Comprar automáticamente cuando baja de 30 en plena caída fuerte.", "Ignorar la tendencia al interpretar el RSI.", "Creer que una divergencia garantiza un cambio inmediato."],
  act: { p: "En el simulador S5, identifica un tramo donde el RSI estuvo por encima de 70 varios días. ¿Qué hizo el precio después? Busca también un tramo por debajo de 30.", s: "Encontrarás casos en que el precio siguió en la misma dirección pese a la «sobrecompra» o «sobreventa», y otros en que se dio la vuelta. Esa variedad muestra que el RSI describe la fuerza reciente, no predice." },
  q: [
    ["¿Entre qué valores se mueve el RSI?", ["0 y 100", "−1 y 1", "0 y 1,000", "Sin límites"], 0, "Es un oscilador acotado."],
    ["Un RSI por encima de 70 se llama tradicionalmente…", ["Sobrecompra", "Sobreventa", "Equilibrio", "Capitulación"], 0, "Subió mucho y rápido."],
    ["En una tendencia alcista fuerte, el RSI puede quedarse por encima de 70 durante semanas.", ["Verdadero", "Falso"], 0, "Por eso no es señal automática de venta."],
    ["¿Qué es una divergencia bajista?", ["Precio con máximo más alto y RSI con máximo más bajo", "Precio y RSI suben juntos", "RSI en 50", "Un dividendo"], 0, "Sugiere pérdida de fuerza."],
    { t: "num", p: "Ganancia media 0.9 y pérdida media 0.3. ¿RSI?", r: 75, u: "", tol: 0.001, e: "RS = 3; RSI = 100 − 100 ÷ 4 = 75." }
  ],
  res: ["El RSI compara subidas y bajadas recientes en una escala de 0 a 100.", "Más de 70: sobrecompra; menos de 30: sobreventa.", "En tendencias fuertes puede quedarse en esas zonas mucho tiempo.", "Las divergencias son advertencias, no certezas.", "Úsalo para contexto, no como señal automática."],
  g: ["rsi", "sobrecompra", "sobreventa", "tendencia"], h: ["S5"] },

{ n: "10.4", t: "MACD", min: 40,
  sit: "Debajo de la gráfica, Diego ve dos líneas que se cruzan y unas barras que crecen y se achican alrededor de una línea cero. Le dicen que es el MACD y que «cuando cruza hacia arriba, compras». Quiere entenderlo antes de creerlo.",
  obj: ["Explicar cómo se construye el MACD, su línea de señal y su histograma.", "Interpretar cruces y la posición respecto a cero.", "Reconocer sus limitaciones y su relación con las medias móviles."],
  exp: `## Qué es

El **MACD** (*moving average convergence divergence*, convergencia y divergencia de medias móviles) fue creado por Gerald Appel a finales de los años setenta. Es, en el fondo, otra forma de ver los **cruces de medias móviles** (lección 10.2), pero en un panel aparte.

## Sus tres partes (configuración estándar 12, 26, 9)

1. **Línea MACD** = EMA de 12 días − EMA de 26 días. Si es positiva, la media corta está por encima de la larga (impulso alcista); si es negativa, por debajo.
2. **Línea de señal** = EMA de 9 días de la línea MACD. Es una versión suavizada del MACD.
3. **Histograma** = línea MACD − línea de señal. Barras que muestran la distancia entre ambas líneas: crecen cuando el impulso se acelera y se achican cuando se frena.

En el simulador **S5** verás el MACD (línea azul) y la señal (línea naranja), con la línea cero como referencia.

## Lecturas tradicionales

- **Cruce de la línea de señal**: cuando el MACD cruza **hacia arriba** su línea de señal, señal alcista; **hacia abajo**, bajista.
- **Cruce de la línea cero**: cuando el MACD pasa de negativo a positivo, la EMA de 12 cruzó por encima de la de 26 (equivalente a un cruce de medias alcista).
- **Histograma**: barras que se hacen más pequeñas indican que el impulso pierde fuerza, a veces antes de un cruce.
- **Divergencias**: como en el RSI, precio con máximo más alto y MACD con máximo más bajo sugiere debilidad.

## Un ejemplo numérico

Si la EMA de 12 días está en $51.20 y la de 26 en $50.40, el MACD es **+0.80**. Si su línea de señal está en +0.60, el histograma es **+0.20**: el impulso alcista se mantiene. Si días después el MACD baja a +0.50 y la señal sube a +0.55, el histograma pasa a −0.05: hubo un **cruce bajista** de la señal.

## Por qué no es mágico

- Al estar construido con medias exponenciales, tiene **retraso**: sus cruces llegan después de que el precio ya se movió.
- En mercados **laterales**, cruza una y otra vez generando **señales falsas** (como los cruces de medias).
- Sus valores dependen del **precio** de la acción: un MACD de 0.80 en una acción de $50 no es comparable con uno de 0.80 en una de $500.
- Los parámetros 12, 26, 9 son una convención; cambiarlos cambia las señales, y elegir los que mejor funcionaron en el pasado es una forma de **sobreajuste**.

## MACD y RSI juntos

Muchas personas combinan el MACD (más orientado a la **tendencia** y su impulso) con el RSI (orientado a medir **extremos** recientes). Pero combinar indicadores que se basan en los mismos precios no agrega tanta información como parece: a menudo dicen cosas parecidas. Más indicadores no significa más certeza.

## Para Diego

El MACD es una herramienta útil para **visualizar** el impulso de la tendencia y sus cambios. Lo que no es, es una máquina de señales de compra y venta: «cuando cruza hacia arriba, compras» funciona en algunos periodos y falla en otros, y cada operación cuesta. Si alguna vez usa el MACD, debe hacerlo dentro de un plan, con stops, tamaño de posición y un registro honesto de resultados.

## El MACD en distintas temporalidades

Como todos los indicadores, el MACD cambia según la temporalidad: un MACD diario responde al impulso de las últimas semanas, uno semanal al de los últimos meses. Muchas personas que usan el MACD lo revisan en dos temporalidades: la de su horizonte y una mayor, para no ir en contra de la tendencia de fondo.

## Por qué tantos indicadores dicen lo mismo

Medias móviles, cruces, MACD, RSI y Bandas de Bollinger se calculan **todos con los mismos precios de cierre**. Por eso, en muchos momentos, coinciden: cuando el precio sube con fuerza, las medias suben, el MACD es positivo, el RSI está alto y el precio toca la banda superior. Ver cuatro indicadores «de acuerdo» puede dar una falsa sensación de certeza, cuando en realidad es una sola información (el precio subió) vista de cuatro maneras.

## Simplicidad

Si decides usar indicadores, elige **pocos**, entiende cómo se calculan y úsalos siempre de la misma forma. Una gráfica llena de líneas no da más información: da más oportunidades de encontrar lo que quieres ver.

## El MACD y el inversionista pasivo

Para alguien que invierte en un ETF diversificado con aportaciones mensuales, el MACD probablemente no aporte nada a su estrategia. Puede ser interesante conocerlo para entender las conversaciones y noticias, pero no hay que sentirse obligado a usarlo.

## Para recordar

El MACD resume el impulso de la tendencia en un número y una gráfica. Úsalo, si quieres, para describir; no lo uses para adivinar.

Ese es su mejor uso.

No le pidas más de lo que puede dar.`,
  clave: "**MACD** = EMA(12) − EMA(26); **línea de señal** = EMA(9) del MACD; **histograma** = MACD − señal. Cruces del MACD con su señal o con cero se leen como cambios de impulso, y el histograma muestra si el impulso se acelera o se frena. Es otra forma de ver cruces de medias: tiene **retraso** y **señales falsas** en mercados laterales.",
  mx: "El MACD está disponible en las plataformas de las casas de bolsa mexicanas con la configuración estándar 12, 26, 9. Al usarlo en valores del SIC, recuerda que el precio local en pesos incluye el efecto del tipo de cambio.",
  ej: { p: "Durante tres días, una acción ficticia tiene: Día 1: MACD 0.40, señal 0.55. Día 2: MACD 0.58, señal 0.56. Día 3: MACD 0.70, señal 0.59.",
    pasos: ["Histograma día 1: 0.40 − 0.55 = −0.15 (MACD debajo de su señal).", "Día 2: 0.58 − 0.56 = +0.02 → el MACD cruzó hacia arriba su señal.", "Día 3: 0.70 − 0.59 = +0.11 → el histograma crece: el impulso se acelera.", "Lectura tradicional: cruce alcista confirmado por histograma creciente."],
    r: "Cruce alcista entre el día 1 y el 2 y aceleración el día 3; una señal tradicional, no una garantía." },
  real: { t: "Gerald Appel desarrolló el MACD a finales de la década de 1970; Thomas Aspray agregó el histograma en 1986. Es uno de los indicadores más incluidos en las plataformas de análisis técnico del mundo.", f: "Appel, G. (2005). «Technical Analysis: Power Tools for Active Investors»", u: "", v: "2005" },
  err: ["Creer que cada cruce del MACD es una orden de compra o venta.", "Comparar valores de MACD entre acciones de precios muy distintos.", "Optimizar los parámetros hasta que funcionen en el pasado.", "Sumar indicadores parecidos creyendo que dan más certeza."],
  act: { p: "En el simulador S5, identifica tres cruces del MACD con su línea de señal y anota qué hizo el precio en los 10 días siguientes a cada uno.", s: "Encontrarás cruces seguidos de movimientos a favor y otros seguidos de movimientos en contra. Es la mejor forma de ver que el MACD describe el impulso pasado, no garantiza el futuro." },
  q: [
    ["Línea MACD = …", ["EMA(12) − EMA(26)", "SMA(50) − SMA(200)", "RSI − 50", "Volumen − precio"], 0, "Diferencia de dos medias exponenciales."],
    ["¿Qué es la línea de señal?", ["EMA de 9 días del MACD", "El precio de cierre", "El volumen", "El RSI"], 0, "Versión suavizada del MACD."],
    ["Un histograma que se achica indica…", ["Que el impulso pierde fuerza", "Que el impulso se acelera", "Un dividendo", "Nada"], 0, "MACD y señal se acercan."],
    ["El MACD no tiene retraso porque usa medias exponenciales.", ["Verdadero", "Falso"], 1, "Las exponenciales reducen, pero no eliminan, el retraso."],
    { t: "num", p: "EMA(12) = 103.5 y EMA(26) = 101.0. ¿Valor del MACD?", r: 2.5, u: "", tol: 0.001, e: "103.5 − 101.0 = 2.5." }
  ],
  res: ["MACD = EMA(12) − EMA(26); señal = EMA(9) del MACD.", "El histograma muestra la distancia entre ambas líneas.", "Los cruces se leen como cambios de impulso.", "Tiene retraso y señales falsas en mercados laterales.", "Usarlo con RSI no siempre agrega información."],
  g: ["macd", "media-movil-exponencial", "cruce-dorado", "sobreajuste"], h: ["S5"] },
{ n: "10.5", t: "Bandas de Bollinger", min: 35,
  sit: "Diego activa en el simulador unas líneas punteadas que rodean el precio y se ensanchan y estrechan. Cuando el precio toca la banda de arriba, piensa: «está caro, hay que vender». ¿Es correcto?",
  obj: ["Explicar cómo se construyen las Bandas de Bollinger.", "Interpretar la anchura de las bandas como medida de volatilidad.", "Evitar la interpretación simplista de «tocar la banda»."],
  exp: `## Cómo se construyen

Las **Bandas de Bollinger**, creadas por John Bollinger en los años ochenta, tienen tres líneas:

- **Banda media**: media móvil simple de 20 periodos.
- **Banda superior**: banda media + 2 desviaciones estándar de los precios de esos 20 periodos.
- **Banda inferior**: banda media − 2 desviaciones estándar.

Como la desviación estándar mide la dispersión (lección 5.3), las bandas se **ensanchan** cuando la volatilidad sube y se **estrechan** cuando baja.

## Un ejemplo

Si la media de 20 días es $50 y la desviación estándar de esos 20 cierres es $1.50:

- Banda superior: 50 + 2 × 1.50 = **$53**.
- Banda inferior: 50 − 2 × 1.50 = **$47**.

Si al mes siguiente la volatilidad baja y la desviación es $0.80, las bandas quedan en $51.60 y $48.40 (más estrechas).

## Lecturas tradicionales

1. **Extremos relativos**: un precio cerca de la banda superior está alto **respecto a su promedio reciente**; cerca de la inferior, bajo. En una distribución normal, cerca del 95 % de los datos caería entre ±2 desviaciones, pero los precios no son normales y salen de las bandas con frecuencia.
2. **El «apretón»** (*squeeze*): bandas muy estrechas indican baja volatilidad. Muchos practicantes lo leen como antesala de un movimiento fuerte, aunque no dice en qué dirección.
3. **Caminar por la banda**: en tendencias fuertes, el precio puede «caminar» pegado a la banda superior (o inferior) durante semanas.

## Por qué «toca la banda, vendo» es un error

Tocar la banda superior significa que el precio subió más de lo habitual **en relación con su volatilidad reciente**. En un rango lateral, eso puede anticipar un regreso a la media. Pero en una **tendencia fuerte**, el precio puede seguir tocando la banda superior una y otra vez mientras sube. El propio John Bollinger ha insistido en que tocar una banda **no es una señal** por sí misma, y recomienda combinar las bandas con otros indicadores y con el contexto.

## Para qué sirven de verdad

- **Medir la volatilidad** de forma visual: si las bandas se ensanchan mucho, el mercado está nervioso; si se estrechan, está tranquilo.
- **Ubicar el precio** respecto a su rango reciente.
- **Ajustar stops** según la volatilidad: en periodos de bandas anchas, un stop muy cercano será activado por el ruido.

## En el simulador

En el simulador **S5** activa «Bollinger» y observa: en tramos laterales, el precio va y viene entre las bandas; en tramos con tendencia, se pega a una de ellas. Las bandas se ensanchan después de movimientos bruscos.

## Para Diego

Las bandas no le dicen a Diego si su ETF está «caro» o «barato» en un sentido fundamental: solo le dicen si el precio está alto o bajo respecto a sus últimas cuatro semanas. Para decidir si una inversión vale la pena, necesita el análisis fundamental y su plan. Las bandas pueden, como mucho, ayudarle a no comprar en el pico de un movimiento muy brusco.

## %B y anchura de banda

John Bollinger propuso dos medidas derivadas de sus bandas:

- **%B**: indica dónde está el precio dentro de las bandas. 1 significa que está en la banda superior, 0 en la inferior y 0.5 en la media. Valores mayores a 1 o menores a 0 indican que el precio salió de las bandas.
- **Anchura de banda**: (banda superior − banda inferior) ÷ banda media. Permite comparar la volatilidad de distintos momentos y detectar los «apretones».

## Bandas y volatilidad de tu cartera

La idea detrás de las bandas, que la volatilidad cambia con el tiempo, también importa para tu cartera: hay periodos tranquilos en los que el mercado sube despacio y periodos nerviosos con movimientos enormes en ambas direcciones. Saber que la volatilidad viene en «rachas» ayuda a no asustarse cuando llega un periodo agitado y a no confiarse demasiado en los periodos tranquilos.

## Bandas y stops

Algunas personas colocan sus stops considerando la anchura de las bandas o la volatilidad reciente: cuando la volatilidad es alta, alejan el stop para no ser sacados por el ruido, y reducen el tamaño de la posición para que el riesgo total en pesos sea el mismo. Es una forma razonable de adaptar el riesgo a las condiciones del mercado.

## Probar la idea en el simulador

En S5, activa las bandas y busca un periodo en que se estrechen mucho. Observa qué pasa después: a veces viene un movimiento fuerte hacia arriba, a veces hacia abajo, y a veces nada. El apretón dice que la volatilidad está baja, no hacia dónde irá el precio.

## En resumen

Las bandas son, ante todo, una herramienta para **ver la volatilidad**. Usarlas así, y no como semáforo de compra y venta, es la forma más útil y honesta de aprovecharlas.

Recuérdalo siempre.

Es su uso más honesto.`,
  clave: "Las **Bandas de Bollinger** son una media de 20 periodos ± 2 desviaciones estándar. Se **ensanchan** con más volatilidad y se **estrechan** con menos. Un precio cerca de una banda está alto o bajo **respecto a su rango reciente**; en tendencias fuertes puede «caminar» por la banda. Tocar una banda **no es una señal** por sí misma.",
  mx: "Las Bandas de Bollinger están disponibles en las plataformas de las casas de bolsa en México. Son útiles para ver cuándo una emisora o un índice entra en periodos de alta volatilidad, por ejemplo alrededor de decisiones de Banxico o publicaciones de resultados.",
  ej: { p: "La media de 20 días de una acción es $80 y la desviación estándar de esos 20 cierres es $2.50. Hoy cierra en $86.",
    pasos: ["Banda superior: 80 + 2 × 2.50 = $85.", "Banda inferior: 80 − 2 × 2.50 = $75.", "El cierre de $86 está por encima de la banda superior.", "Lectura: subió más de lo habitual respecto a su volatilidad reciente; en una tendencia fuerte puede seguir así, en un rango podría regresar hacia $80."],
    r: "Bandas en $75–$85 y precio en $86: movimiento fuerte, no una orden automática de venta." },
  real: { t: "John Bollinger desarrolló las bandas que llevan su nombre en la década de 1980 y publicó «Bollinger on Bollinger Bands» (2001), donde advierte que tocar una banda no constituye por sí mismo una señal de compra o venta.", f: "Bollinger, J. (2001). «Bollinger on Bollinger Bands»", u: "", v: "2001" },
  err: ["Vender automáticamente al tocar la banda superior.", "Comprar automáticamente al tocar la inferior en plena caída.", "Ignorar que las bandas cambian con la volatilidad.", "Creer que las bandas miden el valor de la empresa."],
  act: { p: "Calcula las bandas para una media de $40 con desviación estándar de $1.20 y luego con $3.00. ¿Qué te dice el cambio?", s: "Con $1.20: $37.60–$42.40. Con $3.00: $34–$46. Las bandas se ensancharon mucho: la volatilidad aumentó y los movimientos normales ahora son más amplios." },
  q: [
    ["¿Cómo se calcula la banda superior de Bollinger estándar?", ["Media de 20 + 2 desviaciones estándar", "Máximo de 20 días", "Media de 200 días", "Precio × 2"], 0, "Media ± 2 desviaciones."],
    ["Bandas que se estrechan indican…", ["Baja volatilidad", "Alta volatilidad", "Un dividendo", "Más deuda"], 0, "El rango de precios se reduce."],
    ["Tocar la banda superior es una señal segura de venta.", ["Verdadero", "Falso"], 1, "En tendencias fuertes el precio puede caminar por la banda."],
    ["¿Qué mide la anchura de las bandas?", ["La volatilidad reciente", "El valor de la empresa", "El volumen", "El PER"], 0, "Se basa en la desviación estándar."],
    { t: "num", p: "Media de 20 días $60 y desviación estándar $2. ¿Banda inferior?", r: 56, u: "$", tol: 0.001, e: "60 − 2 × 2 = $56." }
  ],
  res: ["Bandas: media de 20 ± 2 desviaciones estándar.", "Se ensanchan y estrechan con la volatilidad.", "Ubican el precio respecto a su rango reciente.", "En tendencias fuertes, el precio camina por la banda.", "Tocar una banda no es una señal por sí sola."],
  g: ["bollinger", "desviacion-estandar", "volatilidad", "media-movil"], h: ["S5", "C11"] },

{ n: "10.6", t: "Indicadores de volumen", min: 30,
  sit: "Diego aprendió que el volumen confirma o contradice los movimientos del precio. Ahora ve un indicador llamado OBV que sube y baja en una línea. ¿Cómo se calcula y qué agrega?",
  obj: ["Calcular el OBV (volumen en balance).", "Interpretar el volumen promedio y el volumen relativo.", "Reconocer los límites de los indicadores de volumen."],
  exp: `## Volumen en una línea

Mirar las barras de volumen día por día puede ser confuso. Los **indicadores de volumen** intentan resumir la relación entre precio y volumen en una línea o un número.

## OBV: volumen en balance

El **OBV** (*on balance volume*), propuesto por Joseph Granville en 1963, es un total acumulado:

- Si el precio **sube** respecto al día anterior, se **suma** el volumen del día.
- Si **baja**, se **resta**.
- Si no cambia, el OBV no cambia.

Ejemplo:

| Día | Cierre | Volumen | OBV |
|---|---|---|---|
| 1 | $50.00 | — | 0 |
| 2 | $50.80 (sube) | 120,000 | +120,000 |
| 3 | $50.40 (baja) | 60,000 | +60,000 |
| 4 | $51.20 (sube) | 150,000 | +210,000 |
| 5 | $51.00 (baja) | 40,000 | +170,000 |

El valor absoluto del OBV no importa; importa su **dirección**:

- **OBV que sube junto con el precio**: el volumen «acompaña» la subida.
- **Precio que sube con OBV plano o que baja**: la subida tiene poco respaldo de volumen (una forma de divergencia).
- **OBV que sube antes que el precio**: algunos lo interpretan como acumulación (compradores entrando sin mover mucho el precio todavía).

## Volumen promedio y volumen relativo

Indicadores más sencillos y muy útiles:

- **Volumen promedio** (por ejemplo, de 20 o 50 días): la referencia de lo «normal».
- **Volumen relativo** = volumen de hoy ÷ volumen promedio. Un volumen relativo de 3 significa que hoy se negoció el triple de lo normal. Es una forma rápida de detectar días especiales (noticias, rupturas, pánicos).

## Otros indicadores

Existen muchos más (acumulación/distribución, flujo de dinero, precio promedio ponderado por volumen o VWAP). El **VWAP** (*volume weighted average price*), por ejemplo, es el precio promedio del día ponderado por el volumen; lo usan instituciones para evaluar si compraron bien o mal respecto al promedio del día.

## Límites

- El OBV trata igual un día que subió 0.1 % y uno que subió 8 %: solo mira la dirección.
- Un solo día de volumen enorme (por ejemplo, por un cambio de índice) puede distorsionar el indicador por mucho tiempo.
- En valores poco líquidos, los indicadores de volumen son poco confiables.
- Como todo indicador técnico, describe el pasado; no predice con certeza.

## Para el inversionista de largo plazo

Lo más útil del volumen para Diego es práctico: saber si una acción o ETF es **líquido** (volumen promedio), y detectar días anormales (volumen relativo alto) que merecen buscar la noticia. Los indicadores más elaborados son herramientas de quienes operan con más frecuencia.

## Precio promedio ponderado por volumen (VWAP)

El **VWAP** se calcula sumando, para cada operación del día, precio × cantidad, y dividiendo entre el volumen total del día. Si compraste por debajo del VWAP, compraste más barato que el promedio del mercado ese día; si compraste por arriba, más caro. Los fondos y las instituciones lo usan para evaluar la calidad de la ejecución de sus órdenes grandes. Para un inversionista individual que compra una vez al mes, la diferencia suele ser pequeña, pero entender el concepto ayuda a no obsesionarse con comprar en el precio exacto del día.

## Acumulación y distribución

En la tradición técnica se habla de **acumulación** cuando grandes inversionistas compran poco a poco sin hacer subir mucho el precio, y de **distribución** cuando venden poco a poco. Los indicadores de volumen intentan detectar estas fases, pero en la práctica es muy difícil saber quién está detrás del volumen. Toma estas interpretaciones como hipótesis, no como hechos.

## El volumen en tu proceso

Para la mayoría de los inversionistas, basta con tres preguntas sobre el volumen:

1. ¿El volumen promedio es suficiente para comprar y vender sin problema la cantidad que quiero?
2. ¿Hoy hay un volumen anormal? Si es así, ¿cuál es la noticia?
3. ¿El volumen acompaña o contradice el movimiento que estoy viendo?

Con eso cubres lo esencial sin complicarte con indicadores que pueden dar falsas certezas.

## Un ejercicio

Toma cinco días de cualquier acción y calcula su OBV a mano, como en el ejemplo resuelto. Luego compara su dirección con la del precio. Con tres o cuatro ejercicios así entenderás perfectamente qué mide este indicador y qué no.

## Volumen en los ETFs

En los ETFs, el volumen en bolsa no siempre refleja su liquidez real, porque los participantes autorizados pueden crear o cancelar títulos. Para un ETF, mira también el diferencial y la liquidez de las acciones que contiene.

## Una advertencia final

El volumen es información valiosa, pero también puede ser ruido: no persigas cada día de volumen alto.

Busca primero la noticia; después decide con tu plan, no con la prisa del momento ni con la presión de los demás.`,
  clave: "El **OBV** suma el volumen de los días de subida y resta el de los días de bajada; importa su **dirección**: si acompaña al precio o diverge. El **volumen relativo** (hoy ÷ promedio) detecta días anormales. El **VWAP** es el precio promedio ponderado por volumen. Son indicadores descriptivos, poco confiables en valores ilíquidos.",
  mx: "En la BMV y BIVA puedes ver el volumen y el importe negociado de cada emisora. Muchas plataformas mexicanas calculan el VWAP y el volumen promedio; úsalos para saber si un día es normal o excepcional antes de operar.",
  ej: { p: "Cierres y volúmenes: Día 1 $20.00; Día 2 $20.40 (200,000); Día 3 $20.20 (80,000); Día 4 $20.60 (150,000); Día 5 $20.80 (50,000). El volumen promedio es 150,000.",
    pasos: ["OBV: día 2 +200,000; día 3 +120,000; día 4 +270,000; día 5 +320,000.", "El OBV sube junto con el precio: el volumen acompaña.", "Volumen relativo del día 2: 200,000 ÷ 150,000 ≈ 1.33.", "Volumen relativo del día 5: 50,000 ÷ 150,000 ≈ 0.33: subida con muy poco volumen."],
    r: "OBV de +320,000 y creciente; pero la última subida tuvo poco volumen, un detalle a vigilar." },
  real: { t: "Joseph Granville presentó el indicador On Balance Volume en su libro «Granville's New Key to Stock Market Profits» (1963), con la idea de que los cambios en el volumen pueden anticipar los movimientos del precio.", f: "Granville, J. (1963). «Granville's New Key to Stock Market Profits»", u: "", v: "1963" },
  err: ["Interpretar el valor absoluto del OBV en lugar de su dirección.", "Usar indicadores de volumen en valores ilíquidos.", "Olvidar que un día extraordinario distorsiona el OBV.", "Tomar la «acumulación» como una certeza."],
  act: { p: "Calcula el OBV para estos cierres y volúmenes: $10 (—), $10.50 (300), $10.20 (500), $10.10 (400), $10.60 (200). ¿Acompaña el volumen al precio?", s: "OBV: +300; −200; −600; −400. El precio terminó más alto que al inicio ($10.60 contra $10), pero el OBV es negativo: las bajadas tuvieron más volumen que las subidas. Divergencia: la subida tiene poco respaldo." },
  q: [
    ["¿Cómo se calcula el OBV?", ["Suma el volumen en días de subida y lo resta en días de bajada", "Promedia los precios", "Suma dividendos", "Resta comisiones"], 0, "Total acumulado."],
    ["En el OBV, lo que más importa es…", ["Su dirección", "Su valor absoluto", "Su color", "Nada"], 0, "Si acompaña o diverge del precio."],
    ["El volumen relativo es…", ["Volumen de hoy ÷ volumen promedio", "Precio ÷ volumen", "Volumen × precio", "El OBV"], 0, "Detecta días anormales."],
    ["Los indicadores de volumen son muy confiables en acciones poco líquidas.", ["Verdadero", "Falso"], 1, "Pocas operaciones los distorsionan."],
    { t: "num", p: "Volumen de hoy 900,000 y volumen promedio 300,000. ¿Volumen relativo?", r: 3, u: "veces", tol: 0.001, e: "900,000 ÷ 300,000 = 3." }
  ],
  res: ["El OBV acumula volumen según la dirección del precio.", "Importa si acompaña o diverge del precio.", "El volumen relativo detecta días anormales.", "El VWAP es el precio promedio ponderado por volumen.", "En valores ilíquidos, estos indicadores fallan."],
  g: ["obv", "volumen", "liquidez", "bursatilidad"], h: ["S5"] },

{ n: "10.7", t: "Los límites: sobreajuste, sesgos y costos", min: 35, e: true,
  sit: "Diego probó 40 combinaciones de medias en el simulador y encontró una (la 13/37) que ganó 60 % más que comprar y mantener en una serie. Emocionado, quiere usarla con dinero real. Su prima le pregunta: «¿Y funcionará en la próxima serie?».",
  obj: ["Explicar el sobreajuste y por qué las reglas «perfectas» del pasado fallan en el futuro.", "Identificar los sesgos que afectan al análisis técnico.", "Calcular el efecto de los costos en una estrategia de operación frecuente."],
  exp: `## El sobreajuste

El **sobreajuste** (*overfitting*) ocurre cuando ajustas una regla a los datos del pasado hasta que funciona perfecto… con esos datos. Si pruebas suficientes combinaciones, **alguna** funcionará muy bien por **puro azar**. Pero como su éxito vino del azar, no hay razón para que se repita.

Diego probó 40 combinaciones y eligió la mejor. Es como lanzar 40 monedas y quedarse con la que más «caras» sacó: no significa que esa moneda tenga algo especial. La combinación 13/37 probablemente funcionó por las particularidades de **esa** serie.

## Cómo protegerse del sobreajuste

1. **Datos fuera de muestra**: diseña la regla con una parte de los datos (por ejemplo, 2010–2017) y pruébala, sin cambiarla, en otra parte (2018–2024). Si solo funciona en la primera, está sobreajustada.
2. **Muchos mercados y periodos**: una regla robusta debería funcionar razonablemente en distintos activos y épocas.
3. **Reglas simples y con lógica**: desconfía de reglas con muchos parámetros y números raros (13/37) sin una razón económica.
4. **Ser escéptico de los resultados espectaculares**: si algo parece demasiado bueno, probablemente lo es.

En el simulador **S5**, usa el botón «Otra serie» para ver que la mejor combinación en una serie rara vez es la mejor en otra.

## Los costos

Cada operación cuesta: comisión con IVA, diferencial y, si hay ganancia, impuestos (lección 6.5). Una estrategia que opera mucho necesita ganar mucho más que comprar y mantener solo para empatar.

| Operaciones al año | Costo aproximado (0.29 % por operación con IVA + 0.1 % de diferencial) |
|---|---|
| 2 | ≈ 0.8 % |
| 12 | ≈ 4.7 % |
| 50 | ≈ 19.5 % |
| 200 | ≈ 78 % |

Con 200 operaciones al año, los costos se comen casi todo. Por eso las estrategias de muy alta frecuencia son terreno de instituciones con costos mínimos, no de personas con una app.

## Los sesgos

El análisis técnico es especialmente vulnerable a los sesgos del módulo 14:

- **Sesgo de confirmación**: ver solo las señales que apoyan lo que ya crees.
- **Sesgo retrospectivo**: creer que una figura era obvia después de que el precio se movió.
- **Ilusión de control**: sentir que entiendes y controlas el mercado porque tienes muchas líneas en la gráfica.
- **Exceso de confianza**: después de unas cuantas operaciones exitosas, creer que encontraste un método infalible.
- **Sesgo de supervivencia**: los gurús que ves son los que tuvieron suerte; los que fracasaron desaparecieron.

## La evidencia sobre los operadores individuales

Además de los estudios de Barber y Odean (lección 9.1), investigaciones con datos de operadores intradía en mercados como el de Taiwán y Brasil encontraron que **la gran mayoría** de quienes intentan vivir de operar en el día pierde dinero después de costos, y que muy pocos logran ganar de forma persistente. Un estudio sobre operadores intradía en Brasil (Chague, De-Losso y Giovannetti) encontró que casi todos los que persistieron durante más de 300 días perdieron dinero.

## No todo es negativo

Reconocer estos límites no significa que todo el análisis técnico sea inútil: sirve para entender el contexto, ubicar niveles y gestionar el riesgo. Significa que hay que usarlo con **humildad**, reglas simples, costos bajos y un registro honesto de resultados.

## Volviendo a Diego

Antes de usar su regla 13/37 con dinero real, Diego debería probarla en muchas otras series sin cambiarla, incluir todos los costos e impuestos, y compararla con comprar y mantener. Lo más probable es que descubra que su ventaja desaparece. Y eso, descubierto en el simulador y no con su ahorro, es una gran lección.

## Probar como un científico

Una buena prueba de una regla se parece a un experimento: defines la hipótesis **antes** de mirar los datos («comprar cuando el precio cierra por encima de su media de 200 días y vender cuando cierra por debajo reduce las caídas sin sacrificar mucho rendimiento»), eliges el periodo y los costos, y aceptas el resultado aunque no te guste. Si cambias la regla cada vez que el resultado no te convence, ya no estás probando: estás sobreajustando.

## La suerte en el corto plazo

En periodos cortos, la suerte domina. Una persona que operó 10 veces y ganó 8 puede creer que tiene un método, pero con tan pocas operaciones es muy posible que haya sido azar. Se necesitan cientos de decisiones para distinguir habilidad de suerte, y aun así es difícil. Por eso los resultados de unos meses de cualquier «gurú» no prueban nada.

## Lo que sí puedes controlar

No controlas los precios ni las noticias. Sí controlas: tus costos, el tamaño de tus posiciones, tu diversificación, tu horizonte y tu conducta. Los inversionistas que mejor resultados obtienen a largo plazo suelen concentrarse en esas variables y no en encontrar el indicador perfecto.

Concéntrate en ellas.`,
  clave: "El **sobreajuste** es ajustar una regla al pasado hasta que funcione por azar; se combate con datos **fuera de muestra**, muchos periodos y reglas simples. Los **costos** crecen con cada operación y destruyen las estrategias de alta frecuencia. Los **sesgos** (confirmación, retrospectivo, exceso de confianza, supervivencia) son especialmente peligrosos en el análisis técnico.",
  mx: "Para un inversionista en México, cada operación paga comisión más IVA y el diferencial, y las ganancias pagan ISR. La CONDUSEF ha advertido sobre cursos y plataformas que prometen ganancias con operación frecuente. Antes de operar con frecuencia, calcula tus costos reales anuales. {{v:2026|condusef}}",
  ej: { p: "Diego quiere operar 50 veces al año con $50,000. Comisión 0.25 % + IVA y diferencial promedio de 0.10 % por operación.",
    pasos: ["Costo por operación: 0.25 % × 1.16 + 0.10 % = 0.39 %.", "Costo anual aproximado: 50 × 0.39 % = 19.5 % del capital.", "En pesos: 50,000 × 19.5 % ≈ $9,750 al año.", "Para empatar con comprar y mantener, su estrategia debería ganar casi 20 puntos más al año antes de costos."],
    r: "Operar 50 veces al año le costaría unos $9,750 (19.5 %): una barrera enorme." },
  real: { t: "Un estudio sobre operadores intradía de futuros del índice en Brasil entre 2013 y 2015 (Chague, De-Losso y Giovannetti, 2019) encontró que el 97 % de las personas que persistieron más de 300 días perdió dinero, y que solo una fracción mínima ganó más que el salario mínimo.", f: "Chague, F., De-Losso, R. y Giovannetti, B. (2019). «Day Trading for a Living?», documento de trabajo, SSRN", u: "https://papers.ssrn.com", v: "2019" },
  err: ["Elegir la mejor de muchas reglas probadas en los mismos datos.", "Ignorar los costos y los impuestos de operar con frecuencia.", "Creer que unas cuantas operaciones exitosas prueban un método.", "Seguir a gurús sin considerar a los que fracasaron."],
  act: { p: "En el simulador S5, encuentra la combinación de medias que mejor funciona en la serie actual. Luego, sin cambiarla, presiona «Otra serie» cinco veces y anota su resultado frente a comprar y mantener en cada una.", s: "Lo más probable es que la combinación «ganadora» pierda contra comprar y mantener en varias de las nuevas series. Es la demostración práctica del sobreajuste." },
  q: [
    ["¿Qué es el sobreajuste?", ["Ajustar una regla al pasado hasta que funcione por azar", "Usar pocas reglas", "Comprar y mantener", "Pagar impuestos"], 0, "Funciona en los datos usados, no en los nuevos."],
    ["¿Cómo se detecta el sobreajuste?", ["Probando la regla, sin cambiarla, en datos distintos", "Probando más combinaciones en los mismos datos", "Preguntando en redes", "Usando apalancamiento"], 0, "Datos fuera de muestra."],
    ["Una estrategia con 200 operaciones al año tiene costos insignificantes.", ["Verdadero", "Falso"], 1, "Los costos pueden comerse casi todo."],
    ["¿Qué sesgo hace creer que una figura era obvia después de que el precio se movió?", ["Sesgo retrospectivo", "Aversión a la pérdida", "Anclaje", "Contabilidad mental"], 0, "Ver el pasado como predecible."],
    ["Según los estudios, la mayoría de quienes intentan vivir de operar intradía…", ["Gana mucho", "Pierde dinero después de costos", "Empata", "No paga impuestos"], 1, "Muy pocos ganan de forma persistente."]
  ],
  res: ["El sobreajuste hace que reglas «perfectas» fallen en datos nuevos.", "Pruébalas fuera de muestra, en muchos periodos, con reglas simples.", "Los costos crecen con cada operación.", "Los sesgos son especialmente peligrosos en el análisis técnico.", "La mayoría de los operadores intradía pierde dinero."],
  g: ["sobreajuste", "overtrading", "sesgo-confirmacion", "exceso-confianza", "comision", "day-trading"], h: ["S5"] },

{ n: "10.8", t: "Taller: fundamental y técnico juntos", min: 45, e: true,
  sit: "Diego ya sabe analizar una empresa por sus fundamentales y leer una gráfica. Quiere un método sencillo y honesto para combinar ambos, sin caer en operar de más.",
  obj: ["Diseñar un proceso que combine análisis fundamental, técnico y gestión del riesgo.", "Escribir reglas de entrada, salida y tamaño de posición antes de operar.", "Evaluar el proceso con un registro de decisiones."],
  exp: `## El orden importa

Una forma razonable de combinar los enfoques es usar cada uno para la pregunta que mejor responde:

1. **Plan personal** (módulo 12): ¿qué parte de mi patrimonio puede ir a acciones individuales? ¿Cuál es mi horizonte?
2. **Análisis fundamental** (módulos 7 y 8): **qué** empresa y a **qué precio** máximo (con margen de seguridad).
3. **Análisis técnico** (módulos 9 y 10): **contexto y momento**: evitar comprar en plena caída vertical sin señales de estabilización o tras una subida explosiva; ubicar niveles para órdenes y stops.
4. **Gestión del riesgo** (lección 12.9): **cuánto** comprar y **dónde** salir si la idea falla.
5. **Registro**: anotar la decisión y revisarla después.

El análisis técnico nunca debería **reemplazar** al fundamental para decidir qué comprar a largo plazo; como mucho, lo complementa.

## Un proceso en 8 pasos

| Paso | Pregunta | Herramienta |
|---|---|---|
| 1 | ¿Encaja en mi plan y en mi diversificación? | Plan de inversión |
| 2 | ¿Entiendo el negocio y es sólido? | Ficha fundamental (8.9) |
| 3 | ¿Cuál es mi precio máximo con margen de seguridad? | C9 |
| 4 | ¿El precio actual está por debajo de ese máximo? | Cotización |
| 5 | ¿Qué dice la gráfica: tendencia, soportes, volumen? | S4, S5 |
| 6 | ¿Dónde está mi stop o mi criterio de salida? | Soporte, tesis fundamental |
| 7 | ¿Cuántas acciones compro para arriesgar como máximo un porcentaje de mi capital? | C13 |
| 8 | ¿Qué me haría cambiar de opinión? | Diario de inversión |

## Ejemplo con Tortas del Bajío (ficticia)

1. **Plan**: Diego permite hasta 20 % de su cartera en acciones individuales, máximo 5 % por empresa. Su cartera: $100,000 → máximo $5,000 en Tortas.
2. **Fundamental**: negocio sólido, poca deuda, ROIC ≈ 17 %.
3. **Precio máximo**: valor central $48 con margen de 25 % → $36.
4. **Precio actual**: $42 → todavía por encima del máximo; **espera**.
5. Meses después, tras una caída general del mercado, cotiza en $35.50. La gráfica muestra una caída fuerte que se frena en una zona de soporte cerca de $34, con una vela de mecha inferior larga y volumen alto.
6. **Salida**: si la tesis fundamental cambia (márgenes que caen dos trimestres seguidos), o un stop técnico al cierre por debajo de $31.50 (debajo del soporte).
7. **Tamaño**: arriesga como máximo 1 % de la cartera ($1,000). Riesgo por acción: 35.50 − 31.50 = $4. Acciones: 1,000 ÷ 4 = 250 → $8,875, pero su límite por empresa es $5,000 → compra **140 acciones** (≈ $4,970), arriesgando unos $560.
8. **Registro**: anota precio, razones, stop, objetivo de revisión y qué lo haría vender.

## Cuándo **no** usar stops técnicos

Si tu tesis es de largo plazo y fundamental, un stop técnico muy cercano puede sacarte por ruido de una buena empresa. Algunos inversionistas de largo plazo prefieren criterios de salida **fundamentales** (deterioro del negocio, deuda creciente, fraude) y controlan el riesgo con **tamaño de posición** y **diversificación** en lugar de stops. Lo importante es **decidirlo antes**.

## Evaluar el proceso, no solo los resultados

Un buen proceso puede dar un mal resultado por mala suerte, y uno malo puede dar un buen resultado por suerte. Por eso conviene evaluar, cada cierto tiempo, si **seguiste tu proceso** y si tus decisiones fueron razonables con la información que tenías. Con decenas de decisiones registradas, verás patrones de tus aciertos y errores.

## El papel de los ETFs

Recuerda que, para la mayoría, la base de la cartera puede ser un conjunto de ETFs diversificados, comprados con aportaciones periódicas y rebalanceados, sin necesidad de gráficas. Este taller es para la parte de la cartera que decidas manejar de forma activa, si es que decides tenerla.

## Un ejemplo de registro

Una entrada de registro podría verse así: «15 de marzo. Compré 140 acciones de Tortas del Bajío (ficticia) a $35.50. Razón fundamental: valor estimado $48, margen 26 %. Contexto técnico: caída general del mercado, soporte cerca de $34 con volumen alto. Riesgo: stop al cierre debajo de $31.50 (pérdida máxima ≈ $560). Revisaré tras el reporte trimestral. Vendería si los márgenes caen dos trimestres seguidos o si la deuda neta supera 2 veces el EBITDA». Con un registro así, cualquier decisión futura parte de razones claras, no de emociones.

## La parte más difícil: no hacer nada

La mayor parte del tiempo, este proceso termina en «esperar»: el precio no está por debajo de tu máximo, o la empresa no pasa tu análisis. Eso es normal y sano. Los inversionistas que operan poco y solo cuando se cumplen sus criterios suelen evitar muchos errores costosos.

## Fin del Nivel 3

Con este taller terminas el Nivel 3. Ya puedes leer estados financieros, estimar valores, leer gráficas e indicadores y, lo más importante, reconocer los límites de cada herramienta. En el Nivel 4 verás cómo llevar todo esto a la práctica en México: elegir un intermediario, diversificar, manejar el riesgo y controlar tus emociones.`,
  clave: "Usa cada herramienta para su pregunta: **plan** (cuánto en acciones individuales), **fundamental** (qué y a qué precio), **técnico** (contexto, niveles), **riesgo** (cuánto comprar y dónde salir) y **registro** (qué te haría cambiar de opinión). Define todo **antes** de operar y evalúa el **proceso**, no solo el resultado.",
  mx: "Si combinas análisis fundamental y técnico con acciones de la BMV o BIVA, recuerda los costos (comisión con IVA, diferencial e ISR), las suspensiones y la liquidez de cada emisora. Para la base de la cartera, los ETFs locales y del SIC ofrecen diversificación sin necesidad de análisis individual. {{v:2026|bmv}}",
  ej: { p: "Cartera de $60,000. Límite de 5 % por empresa y riesgo máximo de 1 % por idea. Una acción ficticia que cumple el análisis fundamental cotiza en $24 con un soporte en $21; Diego pone el stop en $20.40.",
    pasos: ["Límite por empresa: 60,000 × 5 % = $3,000.", "Riesgo máximo: 60,000 × 1 % = $600.", "Riesgo por acción: 24 − 20.40 = $3.60 → 600 ÷ 3.60 ≈ 166 acciones ($3,984).", "Pero el límite por empresa es $3,000 → 3,000 ÷ 24 = 125 acciones.", "Compra 125 acciones (≈ $3,000), arriesgando 125 × 3.60 = $450 si se activa el stop."],
    r: "Compra 125 acciones: el límite por empresa manda; arriesga unos $450 (0.75 % de la cartera), salvo huecos." },
  real: { t: "Muchos inversionistas profesionales y académicos, como Annie Duke en «Thinking in Bets» (2018), proponen evaluar las decisiones por la calidad del proceso y la información disponible, no solo por el resultado, porque en entornos inciertos la suerte influye mucho en los resultados de corto plazo.", f: "Duke, A. (2018). «Thinking in Bets»", u: "", v: "2018" },
  err: ["Usar el análisis técnico para decidir qué comprar a largo plazo.", "Comprar sin definir antes la salida y el tamaño.", "Ignorar los límites de concentración por empresa.", "Juzgar una decisión solo por su resultado."],
  act: { p: "Aplica los 8 pasos a una empresa ficticia de la Bolsa Escuela con tu propia cartera imaginaria de $100,000. Escribe cada paso en tus notas y calcula el tamaño de posición con la calculadora C13.", s: "Respuesta personal. Comprueba que: (1) respetaste un límite por empresa; (2) tu precio máximo viene de un análisis fundamental; (3) el stop o criterio de salida está definido antes de comprar; (4) el tamaño limita la pérdida a un porcentaje pequeño de tu cartera; (5) escribiste qué te haría cambiar de opinión." },
  q: [
    ["¿Para qué pregunta es más adecuado el análisis fundamental?", ["Qué empresa y a qué precio", "Dónde poner el stop", "Cuántas acciones comprar", "Qué temporalidad usar"], 0, "Qué y a qué precio."],
    ["¿Qué debe definirse antes de comprar?", ["La salida y el tamaño de posición", "Nada", "Solo el precio de venta deseado", "La opinión de un foro"], 0, "Decidir antes, no durante."],
    ["Si el tamaño por riesgo da más acciones que el límite por empresa, ¿qué se respeta?", ["El límite más restrictivo", "El que dé más acciones", "Ninguno", "El del foro"], 0, "La regla más conservadora manda."],
    ["Una decisión con buen proceso siempre da un buen resultado.", ["Verdadero", "Falso"], 1, "La suerte influye en el corto plazo."],
    { t: "num", p: "Cartera de $80,000, riesgo máximo 1 %, entrada $40 y stop $36. ¿Cuántas acciones según el riesgo?", r: 200, u: "acciones", tol: 0.001, e: "800 ÷ 4 = 200 acciones." }
  ],
  res: ["Plan, fundamental, técnico, riesgo y registro: cada uno con su pregunta.", "El fundamental decide qué y a qué precio; el técnico aporta contexto.", "Define salida y tamaño antes de comprar.", "Respeta límites por empresa y por riesgo.", "Evalúa el proceso, no solo el resultado."],
  g: ["analisis-fundamental", "analisis-tecnico", "tamano-posicion", "margen-seguridad", "diario-inversion"], h: ["S4", "S5", "C9", "C13"] }
], [
  ["SMA de 5 días = …", ["Suma de los últimos 5 cierres ÷ 5", "Máximo de 5 días", "Volumen ÷ 5", "Último cierre"], 0, "Promedio móvil."],
  { t: "num", p: "Cierres: 30, 32, 31, 33, 34. ¿SMA de 5 días?", r: 32, u: "$", tol: 0.001, e: "160 ÷ 5 = 32." },
  ["La media exponencial…", ["Da más peso a los precios recientes", "Ignora los precios recientes", "Usa volumen", "Es el RSI"], 0, "Reacciona más rápido."],
  ["Todas las medias móviles tienen…", ["Retraso", "Garantía", "Dividendos", "Volumen"], 0, "Se basan en precios pasados."],
  ["Cruce dorado: …", ["Media corta cruza hacia arriba a la larga", "Media corta cruza hacia abajo", "RSI en 70", "MACD en cero"], 0, "Señal tradicionalmente alcista."],
  ["En mercados laterales, las reglas de cruces generan…", ["Señales falsas", "Ganancias seguras", "Dividendos", "Nada"], 0, "Se cruzan una y otra vez."],
  { t: "num", p: "Ganancia media 0.5 y pérdida media 0.5. ¿RSI?", r: 50, u: "", tol: 0.001, e: "RS = 1; RSI = 100 − 100 ÷ 2 = 50." },
  ["RSI por debajo de 30 se llama…", ["Sobreventa", "Sobrecompra", "Equilibrio", "Capitulación"], 0, "Bajó mucho y rápido."],
  ["En una tendencia fuerte, el RSI…", ["Puede quedarse en zona extrema mucho tiempo", "Siempre vuelve a 50 al día siguiente", "No se calcula", "Es cero"], 0, "Por eso no es señal automática."],
  ["MACD = …", ["EMA(12) − EMA(26)", "SMA(50) − SMA(200)", "RSI − 30", "Precio − volumen"], 0, "Diferencia de medias exponenciales."],
  ["El histograma del MACD es…", ["MACD − línea de señal", "Volumen", "RSI", "Precio"], 0, "Muestra la distancia entre ambas líneas."],
  { t: "num", p: "Media de 20 días $50 y desviación estándar $3. ¿Banda superior de Bollinger?", r: 56, u: "$", tol: 0.001, e: "50 + 2 × 3 = $56." },
  ["Bandas de Bollinger anchas indican…", ["Alta volatilidad", "Baja volatilidad", "Mucha deuda", "Dividendos altos"], 0, "Se basan en la desviación estándar."],
  ["Tocar la banda superior es una señal segura de venta.", ["Verdadero", "Falso"], 1, "En tendencias el precio camina por la banda."],
  ["El OBV suma el volumen cuando…", ["El precio sube", "El precio baja", "Hay dividendo", "Siempre"], 0, "Y lo resta cuando baja."],
  { t: "num", p: "Volumen de hoy 1,200,000 y promedio 400,000. ¿Volumen relativo?", r: 3, u: "veces", tol: 0.001, e: "1,200,000 ÷ 400,000 = 3." },
  ["¿Qué es el sobreajuste?", ["Ajustar una regla al pasado hasta que funciona por azar", "Comprar y mantener", "Diversificar", "Pagar impuestos"], 0, "No funciona en datos nuevos."],
  ["¿Cómo se combate el sobreajuste?", ["Probando la regla en datos distintos sin cambiarla", "Probando más combinaciones en los mismos datos", "Usando apalancamiento", "No midiendo"], 0, "Datos fuera de muestra."],
  { t: "num", p: "Una estrategia hace 20 operaciones al año con un costo de 0.4 % cada una. ¿Costo anual aproximado en %?", r: 8, u: "%", tol: 0.001, e: "20 × 0.4 % = 8 %." },
  ["¿Qué herramienta responde mejor qué empresa comprar a largo plazo?", ["Análisis fundamental", "RSI", "Bandas de Bollinger", "OBV"], 0, "El técnico aporta contexto."]
]);
