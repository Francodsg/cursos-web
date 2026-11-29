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

Las medias móviles son una forma **objetiva** de describir la tendencia, útil para evitar autoengaños («yo creo que sube»). Pero no predicen: describen. Muchos inversionistas de largo plazo las usan solo como referencia del contexto general, y algunos estudios han examinado reglas basadas en ellas para reducir caídas en mercados bajistas, con resultados que dependen mucho del periodo, del mercado y de los costos (lección 10.2).`,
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

Un titular de «cruce de la muerte» no es una orden de vender. Si Diego invierte en un ETF diversificado a largo plazo y tiene un plan, lo más probable es que la mejor decisión sea seguir su plan. Si quisiera usar una regla de cruces, debería probarla en muchos periodos, incluir todos los costos e impuestos, y aceptar que habrá años en que le irá peor que a comprar y mantener.`,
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

Un RSI de 78 dice que el precio subió con fuerza en las últimas semanas. Puede seguir subiendo (si hay una tendencia fuerte) o corregir. Para Diego, como inversionista de largo plazo, un RSI muy alto puede ser, como mucho, una razón para **no perseguir** el precio con una compra impulsiva y esperar un mejor momento dentro de su plan; nunca una razón para vender todo.`,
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

El MACD es una herramienta útil para **visualizar** el impulso de la tendencia y sus cambios. Lo que no es, es una máquina de señales de compra y venta: «cuando cruza hacia arriba, compras» funciona en algunos periodos y falla en otros, y cada operación cuesta. Si alguna vez usa el MACD, debe hacerlo dentro de un plan, con stops, tamaño de posición y un registro honesto de resultados.`,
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
  g: ["macd", "media-movil-exponencial", "cruce-dorado", "sobreajuste"], h: ["S5"] }
], []);
