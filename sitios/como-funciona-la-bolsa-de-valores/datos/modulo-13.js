// M13. Errores comunes de principiantes
registrarModulo("M13", [
{ n: "13.1", t: "Invertir sin colchón o con dinero prestado", min: 35, e: true,
  sit: "Un compañero de Diego sacó un préstamo personal de $50,000 al 35 % anual para comprar acciones «porque la bolsa está subiendo». Otra amiga invirtió todo su ahorro sin dejar nada para emergencias. Diego quiere entender por qué ambos están corriendo un riesgo enorme.",
  obj: ["Explicar por qué invertir sin fondo de emergencia convierte caídas temporales en pérdidas permanentes.", "Calcular el costo de invertir con dinero prestado.", "Reconocer las formas ocultas de apalancamiento personal."],
  exp: `## Error 1: invertir sin colchón

Ya lo viste en la lección 12.4: sin fondo de emergencia, cualquier imprevisto (un despido, una enfermedad, una reparación) te obliga a **vender tus inversiones**, sin importar si el mercado está arriba o abajo. Y las emergencias tienden a coincidir con las crisis: en las recesiones aumentan los despidos justo cuando la bolsa cae. El resultado es vender barato y convertir una caída temporal en una **pérdida permanente**.

Además, quien no tiene colchón vive cada caída con angustia, porque sabe que podría necesitar ese dinero. Esa angustia empuja a decisiones impulsivas.

## Error 2: invertir con dinero prestado

Pedir prestado para invertir en acciones combina varios problemas:

1. **El costo es seguro; el rendimiento no.** Si pides prestado al 35 % anual, pagas 35 % pase lo que pase. Las acciones pueden rendir 10 % un buen año, o caer 20 %.
2. **El apalancamiento multiplica las pérdidas** (lección 3.7). Si inviertes $50,000 prestados y la bolsa cae 30 %, tienes $35,000 pero debes $50,000 más intereses.
3. **Te obliga a vender en mal momento**: los pagos del préstamo llegan cada mes, aunque el mercado esté en el piso.
4. **Afecta tu historial crediticio** si no puedes pagar.

## Los números del compañero

Préstamo de $50,000 al 35 % anual (para simplificar, interés simple de un año): debe pagar $67,500 al final del año.

| Escenario de la bolsa | Valor de su inversión | Debe | Resultado |
|---|---|---|---|
| +20 % (muy bueno) | $60,000 | $67,500 | **−$7,500** |
| +10 % (bueno) | $55,000 | $67,500 | **−$12,500** |
| 0 % | $50,000 | $67,500 | **−$17,500** |
| −25 % (crisis) | $37,500 | $67,500 | **−$30,000** |

Incluso en un año excelente pierde dinero, porque el préstamo cuesta más de lo que razonablemente puede rendir la bolsa. (No incluimos comisiones ni impuestos, que empeoran el resultado.)

## Formas ocultas de apalancamiento

No siempre es un préstamo explícito. También son apalancamiento:

- Invertir mientras **cargas saldo en la tarjeta de crédito** (estás pagando intereses altos sobre ese saldo).
- Usar **meses sin intereses** para comprar cosas y destinar a la bolsa el efectivo que deberías apartar para pagarlos.
- **Créditos de nómina** o de apps para «aprovechar una oportunidad».
- Productos con **apalancamiento integrado**: CFDs, futuros, ETFs apalancados (lecciones 3.3 y 3.7).
- **Cuentas de margen** (préstamo del intermediario para comprar más acciones), donde existan.

## ¿Nunca hay que pedir prestado para invertir?

Algunas inversiones con deuda pueden tener sentido en contextos muy específicos (por ejemplo, una hipoteca para una vivienda propia o financiar un negocio con un plan sólido), pero **pedir prestado para comprar acciones** es una de las formas más rápidas de perder dinero para un principiante. La regla práctica es simple: **invierte en bolsa solo dinero propio que no necesitarás en años**.

## El orden correcto

1. Fondo de emergencia mínimo.
2. Pagar deudas caras.
3. Completar el fondo de emergencia.
4. Invertir a largo plazo con dinero propio y excedente.

## Qué hacer si ya cometiste el error

Si ya tienes inversiones financiadas con deuda cara, evalúa con calma: en la mayoría de los casos, conviene **reducir la deuda** lo antes posible, aunque eso signifique vender parte de las inversiones. Pagar una deuda al 35 % es un «rendimiento» garantizado de 35 %.`,
  clave: "Invertir **sin fondo de emergencia** obliga a vender en mal momento y convierte caídas temporales en pérdidas permanentes. Invertir **con dinero prestado** es peor: el costo del préstamo es seguro, el rendimiento no, y el apalancamiento multiplica las pérdidas. Orden correcto: colchón, pagar deudas caras, completar colchón, invertir dinero propio.",
  mx: "En México las tasas de tarjetas de crédito y préstamos personales suelen ser muy altas; la **CONDUSEF** publica comparativos del costo anual total (CAT) de créditos. Antes de invertir, compara tu CAT con lo que razonablemente podrías ganar: casi siempre conviene pagar primero la deuda. {{v:2026|condusef}}",
  ej: { p: "La amiga de Diego invirtió sus $40,000 de ahorro en acciones sin fondo de emergencia. Tres meses después la bolsa cae 25 % y ella necesita $15,000 por una emergencia médica.",
    pasos: ["Valor de su inversión: 40,000 × 0.75 = $30,000.", "Vende $15,000 a precios bajos: le quedan $15,000 invertidos.", "Si la bolsa se recupera al nivel inicial (+33 %), sus $15,000 valdrían ≈ $20,000.", "Habría tenido $40,000 si no hubiera tenido que vender; termina con unos $20,000 más la emergencia pagada: la venta forzada convirtió parte de la caída en pérdida permanente (≈ $5,000)."],
    r: "Sin colchón, la emergencia la obligó a vender barato y perdió de forma permanente unos $5,000." },
  real: { t: "En la crisis de 1929 muchos inversionistas habían comprado acciones con margen, aportando solo una fracción del precio; cuando los precios cayeron, los corredores exigieron más garantías y vendieron sus posiciones, lo que amplificó la caída y arruinó a muchos.", f: "Galbraith, J. K. (1955). «The Great Crash, 1929»", u: "", v: "1955" },
  err: ["Invertir el fondo de emergencia.", "Pedir un préstamo para «aprovechar» una subida.", "Invertir mientras se paga saldo de tarjeta con intereses.", "Usar productos apalancados sin entenderlos."],
  act: { p: "Calcula qué rendimiento necesitarías en un año para no perder si inviertes $20,000 de un préstamo al 28 % anual (interés simple). ¿Es razonable esperarlo de la bolsa?", s: "Deberías pagar $25,600; necesitas que la inversión valga al menos eso: rendimiento de 28 % solo para empatar, antes de comisiones e impuestos. No es razonable esperarlo de forma confiable: los índices amplios han rendido históricamente cifras mucho menores en promedio y pueden caer." },
  q: [
    ["Minicaso: te ofrecen un préstamo al 30 % para invertir en un ETF. ¿Qué harías?", ["Aceptarlo porque la bolsa sube", "No aceptarlo: el costo seguro supera el rendimiento esperado y el riesgo es alto", "Aceptarlo y comprar acciones apalancadas", "Pedir el doble"], 1, "El costo es seguro; el rendimiento no."],
    ["¿Por qué invertir sin fondo de emergencia es peligroso?", ["Porque una emergencia te obliga a vender en mal momento", "Porque pagas más IVA", "Porque no puedes comprar ETFs", "No es peligroso"], 0, "Convierte caídas temporales en permanentes."],
    ["Pagar una tarjeta al 40 % equivale a un rendimiento garantizado de alrededor de 40 %.", ["Verdadero", "Falso"], 0, "Por eso suele convenir pagarla antes de invertir."],
    ["¿Cuál es una forma oculta de apalancamiento?", ["Invertir mientras cargas saldo con intereses en la tarjeta", "Invertir tu excedente", "Tener CETES", "Aportar a tu Afore"], 0, "Pagas intereses altos mientras inviertes."],
    { t: "num", p: "Pides $30,000 al 25 % anual (interés simple) e inviertes. La inversión sube 10 % en el año. ¿Ganas o pierdes y cuánto?", r: -4500, u: "$", tol: 0.001, e: "Valor: 33,000; debes 37,500 → −$4,500." }
  ],
  res: ["Sin fondo de emergencia, una emergencia te obliga a vender barato.", "Con dinero prestado, el costo es seguro y el rendimiento no.", "El apalancamiento multiplica las pérdidas.", "Hay formas ocultas de apalancamiento personal.", "Orden: colchón, deudas caras, colchón completo, invertir."],
  g: ["fondo-emergencia", "apalancamiento", "capital-riesgo", "minusvalia"], h: ["C2"] },

{ n: "13.2", t: "Seguir consejos de redes y «tips»", min: 35, e: true,
  sit: "Diego sigue a un influencer de finanzas con medio millón de seguidores que publica: «Esta acción va a multiplicarse por 5 este año, yo ya compré». Los comentarios están llenos de personas que dicen que también compraron. ¿Debería hacerlo?",
  obj: ["Reconocer los incentivos y sesgos detrás de los consejos en redes.", "Evaluar una recomendación con preguntas críticas.", "Distinguir información útil de ruido y promoción."],
  exp: `## Por qué los consejos de redes son peligrosos

Las redes sociales pueden ser una fuente útil para aprender conceptos, pero son un **lugar muy peligroso** para recibir recomendaciones de compra:

1. **Incentivos ocultos**: quien recomienda puede ganar si tú compras (porque ya tiene la acción y quiere que suba, porque le pagan por promocionarla, o porque vende cursos o «señales»). Muchas veces no lo revela.
2. **Sesgo de supervivencia**: ves a quienes acertaron y se volvieron famosos, no a los miles que se equivocaron y desaparecieron.
3. **Sesgo de selección**: los creadores muestran sus aciertos y borran o callan sus errores.
4. **Algoritmos que premian lo extremo**: «va a multiplicarse por 5» genera más vistas que «diversifica y espera 20 años».
5. **Efecto manada**: los comentarios entusiastas crean la sensación de que «todos están comprando» (lección 14.5).
6. **Posible manipulación**: los esquemas de bombeo y descarga se difunden así (lección 5.8).

## Los «tips» de conocidos

Un «tip» de un amigo, un familiar o un compañero de trabajo tiene problemas parecidos: la persona puede tener buena intención pero poca información, o puede repetir algo que leyó en redes. Y si el tip viene de alguien con **información privilegiada** de una empresa, operar con él puede ser ilegal (lección 5.8).

## Preguntas críticas ante cualquier recomendación

1. **¿Quién lo dice y qué gana?** ¿Tiene la acción? ¿Le pagan? ¿Vende algo?
2. **¿Está registrado** como asesor en inversiones ante la CNBV? ¿Muestra su historial completo, con pérdidas?
3. **¿Qué evidencia da?** ¿Números de la empresa, fuentes oficiales, o solo entusiasmo?
4. **¿Qué tendría que pasar** para que se cumpla su predicción? ¿Es razonable?
5. **¿Qué pasa si se equivoca?** ¿Cuánto podrías perder?
6. **¿Encaja con tu plan?** ¿Tu asignación tiene espacio para una apuesta especulativa? ¿De qué tamaño?

## Qué sí puedes aprovechar de las redes

- **Aprender conceptos** (con fuentes serias y verificables).
- **Descubrir ideas** que luego analizas tú mismo con fuentes oficiales.
- **Conocer opiniones distintas** a la tuya, para no caer en el sesgo de confirmación.

La regla: **una recomendación de redes es, como mucho, el inicio de tu investigación, nunca el final**.

## Un ejercicio de humildad

Si en algún momento sientes que «no puedes quedarte fuera» de algo que todos recomiendan, es una señal de alerta. Las grandes subidas que «todos» comentan suelen estar ya en el precio, y quienes llegan al final suelen pagar el precio más alto.

## Volviendo a Diego

Diego hace las preguntas: el influencer ya compró (gana si otros compran), no está registrado como asesor, no muestra su historial de errores, no da datos de la empresa, y predecir que una acción se multiplicará por 5 en un año no es razonable. Decide no comprar. Si la empresa le interesa, la analizará con su ficha fundamental, y si aun así decide invertir, será con un tamaño pequeño y dentro de su plan.`,
  clave: "Los consejos en **redes** y los **«tips»** tienen incentivos ocultos, sesgo de supervivencia y de selección, algoritmos que premian lo extremo y riesgo de manipulación. Antes de actuar pregunta: ¿quién lo dice y qué gana?, ¿está registrado?, ¿qué evidencia hay?, ¿qué pasa si se equivoca?, ¿encaja en mi plan? Una recomendación es el **inicio** de tu investigación, no el final.",
  mx: "En México, quien da **recomendaciones personalizadas de inversión** debe estar autorizado o registrado ante la **CNBV**. La **CONDUSEF** ha emitido alertas sobre fraudes y promociones engañosas en redes sociales. Verifica siempre a la persona o empresa antes de seguir su consejo. {{v:2026|cnbv}}",
  ej: { p: "Diego evalúa la recomendación del influencer con las 6 preguntas.",
    pasos: ["¿Qué gana? Ya compró: gana si otros compran y el precio sube.", "¿Registrado? No aparece como asesor en la CNBV.", "¿Evidencia? Solo entusiasmo y capturas; no hay datos de la empresa.", "¿Razonable? Multiplicar por 5 en un año requeriría algo extraordinario.", "¿Si se equivoca? Podría perder gran parte de lo invertido; ¿encaja en el plan? No hay espacio para una apuesta así."],
    r: "La recomendación no pasa ninguna de las preguntas: Diego no compra." },
  real: { t: "En 2022 la SEC de Estados Unidos acusó a varios influencers de redes sociales de un esquema de manipulación en el que promovían acciones a sus seguidores mientras vendían las suyas, con ganancias estimadas de unos 100 millones de dólares.", f: "SEC, comunicado de prensa 2022-221 (diciembre de 2022)", u: "https://www.sec.gov/news/press-release/2022-221", v: "2022" },
  err: ["Comprar porque alguien con muchos seguidores lo recomienda.", "Confiar en capturas de ganancias.", "No preguntar qué gana quien recomienda.", "Operar con un «tip» de alguien que trabaja en la empresa."],
  act: { p: "Busca una recomendación de inversión en redes y evalúala con las 6 preguntas críticas. Escribe tu conclusión.", s: "Respuesta personal. Lo habitual es encontrar que quien recomienda no revela sus intereses, no está registrado, no muestra historial completo y no da datos verificables. Aunque la idea fuera buena, la recomendación por sí sola no basta." },
  q: [
    ["Minicaso: un influencer dice «compra antes del lunes, se va a disparar». ¿Qué harías?", ["Comprar todo lo que pueda", "No actuar por la urgencia; investigar con fuentes oficiales o descartarlo", "Pedir un préstamo", "Compartirlo con todos"], 1, "La urgencia es una señal de alerta."],
    ["¿Qué es el sesgo de supervivencia en redes?", ["Ver solo a los que acertaron y no a los que fracasaron", "Sobrevivir a una crisis", "Un tipo de orden", "Un impuesto"], 0, "Los perdedores desaparecen."],
    ["Quien da recomendaciones personalizadas de inversión en México debe estar autorizado o registrado ante la CNBV.", ["Verdadero", "Falso"], 0, "Verifícalo siempre."],
    ["¿Qué pregunta conviene hacer ante una recomendación?", ["¿Quién lo dice y qué gana?", "¿Cuántos «me gusta» tiene?", "¿Qué color tiene el logo?", "Ninguna"], 0, "Los incentivos importan."],
    ["Una recomendación en redes debe ser…", ["El inicio de tu investigación, nunca el final", "Una orden de compra", "Ignorada siempre", "Copiada al pie de la letra"], 0, "Analiza tú mismo."]
  ],
  res: ["Los consejos en redes tienen incentivos ocultos y sesgos.", "Los algoritmos premian lo extremo, no lo prudente.", "Haz siempre las preguntas críticas.", "Verifica si quien recomienda está registrado.", "Usa las redes para aprender, no para decidir."],
  g: ["efecto-manada", "fomo", "manipulacion", "asesor-inversiones", "sesgo-confirmacion"], h: ["fraudes"] },

{ n: "13.3", t: "Intentar adivinar el momento", min: 35, e: true,
  sit: "Diego piensa: «La bolsa subió mucho este año; mejor vendo todo, espero la caída y vuelvo a comprar más barato». Su prima le pregunta: «¿Y cómo sabrás cuándo volver a entrar?».",
  obj: ["Explicar por qué es tan difícil adivinar el momento del mercado.", "Calcular el costo de perderse los mejores días.", "Reemplazar la adivinación por reglas sistemáticas."],
  exp: `## Dos decisiones correctas, no una

Adivinar el momento (*market timing*) exige acertar **dos veces**:

1. **Cuándo salir**: antes de una caída.
2. **Cuándo volver a entrar**: antes de la recuperación.

Acertar una ya es difícil; acertar las dos de forma repetida es extraordinariamente difícil. Mucha gente sale a tiempo por suerte y luego no vuelve a entrar porque «puede caer más», o vuelve cuando el mercado ya subió de nuevo.

## Los mejores días están cerca de los peores

Una de las razones principales: los **mejores días** del mercado suelen ocurrir **muy cerca de los peores**, en plena volatilidad, cuando más miedo hay. Quien sale del mercado para «esperar a que se calme» suele perderse esos rebotes.

Varios estudios con datos del S&P 500 (por ejemplo, los que publican J.P. Morgan Asset Management y otras gestoras) muestran que, en periodos de 20 años, perderse solo los **10 mejores días** reducía el rendimiento total a casi la mitad, y perderse los 20 o 30 mejores lo reducía mucho más. Muchos de esos mejores días ocurrieron en 2008, 2009 y 2020, en medio de las crisis. {{v:2025}}

## Un ejemplo ilustrativo

Imagina un índice ficticio que, en 20 años, rinde en promedio 9 % anual. Si una persona se pierde los 10 mejores días por estar fuera del mercado, y cada uno de esos días el índice subió, digamos, 5 %, su resultado se reduce de forma dramática:

- Inversión de $100,000 que crece 9 % anual por 20 años: ≈ $560,000.
- Quitar 10 subidas de 5 % equivale a dividir el resultado entre 1.05¹⁰ ≈ 1.63: ≈ **$344,000**.

Más de $200,000 menos por estar fuera solo 10 días de unos 5,000.

## Por qué la gente lo intenta

- **Exceso de confianza** (lección 14.4): creemos que podemos predecir.
- **Aversión a la pérdida**: el miedo a la próxima caída duele más que el gusto de la próxima subida.
- **Ruido de las noticias**: siempre hay razones para pensar que viene una caída.
- **Recuerdos de alguien que acertó una vez** (sesgo de supervivencia).

## «Pero el mercado está caro»

A veces el mercado sí está caro según medidas como el PER ajustado al ciclo (lección 8.1), y eso sugiere rendimientos futuros más bajos **en promedio**. Pero un mercado caro puede seguir subiendo durante años antes de caer (por ejemplo, de 1996 a 2000). Las valuaciones altas son útiles para **moderar expectativas** y quizá para ajustar un poco la asignación dentro de tu perfil, no para saltar dentro y fuera del mercado.

## Qué hacer en lugar de adivinar

1. **Define una asignación** según tu perfil y mantenla (lección 12.6).
2. **Aporta de forma periódica y automática** (lección 12.8).
3. **Rebalancea** con reglas (lección 12.7): vendes algo de lo que subió y compras de lo que bajó, sin predecir.
4. **Ten un fondo de emergencia** para no verte obligado a vender.
5. **Escribe tu plan** para las caídas (lección 5.6).

Estas reglas te permiten **participar** en el mercado sin depender de adivinar.

## Para Diego

En lugar de vender todo, Diego revisa su asignación: las acciones subieron y ahora pesan 72 % frente a su objetivo de 65 %. Rebalancea vendiendo la diferencia y comprando renta fija. Así reduce su riesgo de forma disciplinada, sin apostar a adivinar la próxima caída, y sigue invertido para los próximos años.`,
  clave: "Adivinar el momento exige acertar **cuándo salir y cuándo volver**. Los **mejores días** suelen estar cerca de los peores: perderse unos pocos reduce mucho el rendimiento. Un mercado caro puede seguir subiendo años. Sustituye la adivinación por **asignación, aportaciones periódicas, rebalanceo, fondo de emergencia y plan escrito**.",
  mx: "Los mejores y peores días del **S&P/BMV IPC** también tienden a concentrarse en periodos de crisis (por ejemplo, 2008 y 2020), igual que en Estados Unidos. Puedes revisar el historial del índice en la BMV o en S&P Dow Jones Indices. {{v:2025|bmv}}",
  ej: { p: "Diego vende todo antes de una caída de 15 %, acierta, pero espera a que «se confirme la recuperación» y vuelve a comprar cuando el mercado ya subió 25 % desde el mínimo.",
    pasos: ["Precio cuando vende: 100.", "Mínimo: 85 (−15 %).", "Vuelve a comprar a 85 × 1.25 = 106.25.", "Recompra 6.25 % más caro de lo que vendió, más comisiones e impuestos por la venta."],
    r: "Aunque acertó la salida, volvió a entrar más caro: el market timing le costó más de 6 %." },
  real: { t: "El reporte «Guide to Retirement» de J.P. Morgan Asset Management ha mostrado con datos del S&P 500 que, en un periodo de unos 20 años, perderse los 10 mejores días del mercado reducía el rendimiento acumulado aproximadamente a la mitad, y que siete de esos mejores días ocurrieron dentro de las dos semanas siguientes a los peores días.", f: "J.P. Morgan Asset Management, «Guide to Retirement» (ediciones recientes)", u: "https://am.jpmorgan.com", v: "2025" },
  err: ["Vender todo porque «ya subió mucho».", "Esperar una confirmación perfecta para volver a entrar.", "Creer que un mercado caro caerá pronto.", "Tomar decisiones de largo plazo por noticias de corto plazo."],
  act: { p: "Calcula: si $50,000 crecen 8 % anual durante 25 años, ¿cuánto tendrías? ¿Y si te pierdes 8 días con subidas de 4 % cada uno?", s: "Sin perder días: 50,000 × 1.08²⁵ ≈ $342,000. Perdiendo 8 días de +4 %: dividir entre 1.04⁸ ≈ 1.369 → ≈ $250,000. Perder 8 días te costaría unos $92,000." },
  q: [
    ["Minicaso: la bolsa subió 25 % en el año y tu amigo te dice «vende todo, viene la caída». ¿Qué harías?", ["Vender todo", "Revisar tu asignación y rebalancear si se desvió", "Comprar con préstamo", "Pedir más tips"], 1, "Una regla en lugar de una adivinanza."],
    ["¿Cuántas decisiones correctas exige el market timing?", ["Una", "Dos: cuándo salir y cuándo volver", "Ninguna", "Diez"], 1, "Ambas son difíciles."],
    ["Los mejores días del mercado suelen ocurrir…", ["Cerca de los peores, en plena volatilidad", "Solo en enero", "Lejos de las crisis", "Nunca"], 0, "Por eso salir es costoso."],
    ["Un mercado caro siempre cae al año siguiente.", ["Verdadero", "Falso"], 1, "Puede seguir subiendo años."],
    ["¿Qué sustituye mejor a la adivinación del momento?", ["Aportaciones periódicas y rebalanceo con reglas", "Seguir noticias cada hora", "Apalancarse", "Vender en cada caída"], 0, "Participar sin predecir."]
  ],
  res: ["Adivinar el momento exige acertar dos veces.", "Los mejores días están cerca de los peores.", "Perderse unos pocos días reduce mucho el rendimiento.", "Un mercado caro puede seguir subiendo años.", "Usa reglas: asignación, aportaciones, rebalanceo y plan."],
  g: ["market-timing", "rebalanceo", "exceso-confianza", "aversion-perdida", "horizonte"], h: ["S8", "C14"] },

{ n: "13.4", t: "Operar demasiado", min: 35,
  sit: "Diego descubre que su app permite comprar y vender con un clic y empieza a operar varias veces al día. Después de dos meses revisa su estado de cuenta: pagó $1,800 en comisiones con IVA y su cartera vale menos que si no hubiera hecho nada. ¿Qué pasó?",
  obj: ["Calcular el costo total de operar con frecuencia.", "Explicar por qué la operación frecuente suele reducir el rendimiento.", "Reconocer las señales de que estás operando demasiado."],
  exp: `## La ilusión de que operar es trabajar

Muchas personas sienten que «invertir bien» significa estar activo: comprar, vender, ajustar. Las apps, con sus colores, notificaciones y gráficas en tiempo real, refuerzan esa sensación. Pero en la inversión, **más actividad no significa mejores resultados**; con frecuencia significa lo contrario.

## Los costos que se acumulan

Cada operación de compra o venta tiene costos (lección 6.5):

- **Comisión** del intermediario.
- **IVA** sobre la comisión.
- **Diferencial** entre compra y venta.
- **Impuestos** si vendes con ganancia (en lugar de diferirlos).
- **Deslizamiento** en órdenes a mercado.

Ejemplo: Diego tiene $40,000 y hace 60 operaciones en dos meses de unos $10,000 cada una, con comisión de 0.25 % + IVA y un diferencial de 0.10 %:

- Comisión con IVA por operación: 10,000 × 0.29 % = $29 → 60 × 29 = **$1,740**.
- Diferencial: 10,000 × 0.10 % = $10 por operación → $600.
- Costo total aproximado: **$2,340** en dos meses, casi **6 %** de su cartera.

Para compensar ese costo, sus decisiones tendrían que ser mucho mejores que el mercado, algo que, como viste en la lección 10.7, rara vez ocurre.

## Lo que dice la evidencia

Brad Barber y Terrance Odean estudiaron miles de cuentas de inversionistas individuales en Estados Unidos y encontraron que quienes operaban con más frecuencia obtenían **rendimientos netos notablemente menores** que quienes operaban poco. Su artículo se titula, precisamente, «Operar es peligroso para tu patrimonio». En otro estudio encontraron que los hombres, en promedio, operaban más que las mujeres (atribuido en parte al exceso de confianza) y obtenían peores rendimientos netos.

## Por qué operamos de más

- **Exceso de confianza**: creer que sabemos más que el mercado.
- **Aburrimiento y emoción**: operar se siente como un juego.
- **Reacción a noticias**: cada titular parece exigir una acción.
- **Notificaciones y diseño de las apps**: están hechas para que entres seguido.
- **Querer recuperar pérdidas rápido**: lo que lleva a más operaciones y más riesgo.

## Señales de que operas demasiado

- Revisas la app varias veces al día.
- No puedes explicar por escrito por qué hiciste cada operación.
- Tus comisiones del año son una parte visible de tu cartera.
- Vendes algo para comprar otra cosa «que se ve mejor» cada pocas semanas.
- Operas más cuando estás aburrido, ansioso o enojado.

## Cómo corregirlo

1. **Escribe tu plan** con tu asignación y tu regla de rebalanceo; opera solo cuando el plan lo indique.
2. **Fija días de operación**: por ejemplo, una vez al mes para tus aportaciones.
3. **Desactiva las notificaciones** de precio.
4. **Lleva un diario**: anota antes de cada operación por qué la haces (lección 14.8).
5. **Calcula tus costos** cada mes; verlos en pesos ayuda a frenar.
6. Si te gusta la actividad, separa una **cantidad pequeña** («dinero de juego», por ejemplo 5 % de tu cartera) y deja el resto en tu plan de largo plazo.

## Para Diego

Diego calcula que, de haber comprado su ETF y no haber hecho nada, hoy tendría unos $2,300 más. Desactiva las notificaciones, define el día 5 de cada mes como su único día de operación y empieza un diario. La lección le costó dinero, pero le enseñó una de las verdades más importantes de la inversión: **a veces la mejor decisión es no hacer nada**.`,
  clave: "Operar con frecuencia acumula **comisiones, IVA, diferenciales, impuestos y deslizamientos**; la evidencia muestra que, en promedio, quienes más operan obtienen **peores rendimientos netos**. Señales: revisar la app varias veces al día, no poder justificar operaciones, comisiones visibles. Solución: plan escrito, días fijos de operación, sin notificaciones, diario y costos medidos.",
  mx: "En México cada operación paga comisión más **IVA de 16 %** y, al vender con ganancia, **ISR** según la regla vigente. Revisa en tu estado de cuenta mensual cuánto pagaste en comisiones: es la forma más directa de ver el costo de operar. {{v:2026|sat}}",
  ej: { p: "Compara dos inversionistas ficticios con $50,000 durante un año. Ana compra un ETF y no opera más. Beto hace 80 operaciones de $12,000 con un costo total (comisión con IVA + diferencial) de 0.39 % cada una, y sus decisiones, antes de costos, rinden igual que el ETF (8 %).",
    pasos: ["Ana: 50,000 × 1.08 menos una comisión inicial ≈ $53,850.", "Beto: costos = 80 × 12,000 × 0.39 % = $3,744.", "Beto antes de costos: $54,000; después: ≈ $50,256.", "Diferencia: unos $3,600 a favor de Ana, sin contar impuestos de Beto por sus ventas con ganancia."],
    r: "Con el mismo rendimiento antes de costos, operar 80 veces le costó a Beto unos $3,600 (≈ 7 % de su cartera)." },
  real: { t: "Barber y Odean, en «Boys Will Be Boys: Gender, Overconfidence, and Common Stock Investment» (2001), encontraron que los hombres operaban en promedio un 45 % más que las mujeres y que esa mayor rotación redujo sus rendimientos netos anuales más que los de las mujeres, lo que atribuyeron al exceso de confianza.", f: "Barber, B. y Odean, T. (2001). Quarterly Journal of Economics, 116(1)", u: "", v: "2001" },
  err: ["Confundir actividad con buena inversión.", "Operar por aburrimiento o ansiedad.", "Ignorar el costo acumulado de las comisiones.", "Vender lo que tienes para perseguir lo que está de moda."],
  act: { p: "Revisa tu estado de cuenta (real o del simulador S10 después de una partida) y calcula cuánto pagaste en comisiones como porcentaje de tu cartera. ¿Qué harías para reducirlo?", s: "Respuesta personal. En el simulador S10 verás las comisiones acumuladas: si operaste mucho, probablemente representen varios puntos porcentuales. Acciones: menos operaciones, días fijos, compras de mayor monto, plan escrito." },
  q: [
    ["Minicaso: te aburres y te dan ganas de vender tu ETF para comprar «algo más emocionante». ¿Qué harías?", ["Hacerlo de inmediato", "Revisar el plan; si no lo justifica, no operar", "Pedir un préstamo para comprar ambos", "Operar 10 veces ese día"], 1, "El aburrimiento no es una razón."],
    ["Según la evidencia, quienes operan con más frecuencia…", ["Suelen obtener peores rendimientos netos", "Siempre ganan más", "No pagan comisiones", "Tienen menos riesgo"], 0, "Barber y Odean."],
    ["¿Qué costos se acumulan al operar con frecuencia?", ["Comisiones, IVA, diferencial, impuestos y deslizamiento", "Ninguno", "Solo el IVA", "Solo el ISR anual"], 0, "Todos suman."],
    ["Revisar la app varias veces al día es una señal de que podrías estar operando de más.", ["Verdadero", "Falso"], 0, "Y aumenta la ansiedad."],
    { t: "num", p: "Haces 40 operaciones de $5,000 con un costo de 0.35 % cada una. ¿Cuánto pagas en total?", r: 700, u: "$", tol: 0.001, e: "40 × 5,000 × 0.35 % = $700." }
  ],
  res: ["Más actividad no significa mejores resultados.", "Cada operación suma comisiones, IVA, diferencial e impuestos.", "La evidencia muestra peores rendimientos netos para quien opera mucho.", "Reconoce las señales: revisar la app todo el día, operar por emoción.", "Plan escrito, días fijos y diario reducen la operación excesiva."],
  g: ["overtrading", "comision", "diferencial", "exceso-confianza", "diario-inversion"], h: ["C3", "S10"] }
], []);
