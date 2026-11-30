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

Si ya tienes inversiones financiadas con deuda cara, evalúa con calma: en la mayoría de los casos, conviene **reducir la deuda** lo antes posible, aunque eso signifique vender parte de las inversiones. Pagar una deuda al 35 % es un «rendimiento» garantizado de 35 %.

## La presión social para invertir ya

En épocas de euforia es común escuchar frases como «si no inviertes ahora te vas a quedar atrás» o «el dinero en el banco pierde valor». Hay algo de verdad en lo segundo (la inflación), pero no justifica saltarse los pasos básicos. Invertir con prisa, sin colchón o con deuda, para «no quedarse atrás», es la receta más común de las pérdidas grandes. Tomarte unos meses para construir tu fondo de emergencia y pagar tus deudas no te deja atrás: te prepara para invertir durante décadas sin interrupciones.

## El costo emocional de la deuda

Además del costo financiero, invertir con dinero prestado tiene un costo emocional: cada caída del mercado se vive con angustia, porque la deuda sigue ahí. Esa angustia empuja a vender en mal momento o a tomar más riesgos para «recuperar». Quien invierte con dinero propio y excedente puede mirar una caída con más calma.

## Una pregunta de control

Antes de invertir cualquier peso, pregúntate: «Si este dinero se quedara 30 % abajo durante tres años, ¿mi vida cambiaría?». Si la respuesta es sí, ese dinero todavía no debería estar en acciones.

## El caso de las «oportunidades únicas»

Cuando alguien te dice que una oportunidad es única y justifica pedir prestado, recuerda que en los mercados casi siempre habrá otra oportunidad. Las que «no pueden esperar» suelen ser las más peligrosas.

## Para recordar

Primero el colchón, luego las deudas caras y después la inversión. Este orden no es una regla rígida para todos, pero protege a la mayoría de los principiantes de los errores que más duelen.`,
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

Diego hace las preguntas: el influencer ya compró (gana si otros compran), no está registrado como asesor, no muestra su historial de errores, no da datos de la empresa, y predecir que una acción se multiplicará por 5 en un año no es razonable. Decide no comprar. Si la empresa le interesa, la analizará con su ficha fundamental, y si aun así decide invertir, será con un tamaño pequeño y dentro de su plan.

## Grupos de mensajería y «señales»

Además de las redes abiertas, abundan los grupos privados de mensajería donde se venden «señales» de compra y venta por una cuota mensual. Algunos son simplemente malos consejos; otros son parte de esquemas de manipulación, en los que los organizadores compran antes de enviar la «señal» y venden cuando los miembros compran. Si un grupo te cobra por decirte qué comprar y presume ganancias espectaculares, desconfía.

## El buen contenido existe

También hay creadores de contenido serios, que explican conceptos, citan fuentes, reconocen sus errores, revelan sus intereses y no prometen ganancias. Las señales de un buen contenido suelen ser: explica en lugar de ordenar, muestra riesgos además de beneficios, invita a verificar y no presiona con urgencia. Puedes aprender mucho de ellos, siempre usando tu propio criterio.

## Tus propias reglas

Una regla práctica que muchos inversionistas adoptan: «nunca compro algo que conocí en redes el mismo día; espero al menos una semana, lo analizo con fuentes oficiales y solo entonces decido, con un monto que respete mi plan». Esa semana de espera elimina la mayoría de las compras impulsivas.

## Las recomendaciones de familiares

Cuando la recomendación viene de alguien querido, decir que no puede ser incómodo. Puedes agradecer y decir que primero lo analizarás con tu plan. No tienes que justificar tus decisiones financieras ante nadie: tienes que poder justificarlas ante ti mismo.

## En resumen

Escucha, aprende, verifica y decide tú. Las redes pueden ser una biblioteca útil, pero nunca deberían ser tu asesor.

## Checklist antes de actuar por una recomendación

1. ¿Quién lo recomienda y qué gana si yo compro?
2. ¿Encontré la información en fuentes oficiales, como los reportes de la emisora en la BMV o BIVA?
3. ¿Entiendo cómo gana dinero la empresa o el instrumento?
4. ¿Cabe en mi plan y en mi perfil de riesgo?
5. ¿Qué haría si cae 40 % al día siguiente?

Si no puedes contestar con calma estas cinco preguntas, todavía no es momento de comprar.`,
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

En lugar de vender todo, Diego revisa su asignación: las acciones subieron y ahora pesan 72 % frente a su objetivo de 65 %. Rebalancea vendiendo la diferencia y comprando renta fija. Así reduce su riesgo de forma disciplinada, sin apostar a adivinar la próxima caída, y sigue invertido para los próximos años.

## La tentación de esperar «una corrección»

Una variante muy común es no invertir el dinero nuevo porque «seguro viene una corrección». A veces llega y a veces no. Mientras tanto, el dinero se queda en efectivo perdiendo frente a la inflación. Quien esperó una corrección en 2013, en 2017 o en 2021 pudo pasar años viendo subir el mercado desde fuera. Si te preocupa invertir todo de golpe, repártelo en algunas aportaciones (lección 12.8), pero no lo dejes indefinidamente esperando.

## El horizonte cambia el problema

Para quien invierte con un horizonte de 20 o 30 años, el momento exacto de una compra importa mucho menos de lo que parece: lo que más pesa es el tiempo invertido y la constancia de las aportaciones. Para quien necesita el dinero en un año, el momento importa mucho, y por eso ese dinero no debería estar en acciones. En ambos casos, la solución no es adivinar, sino ajustar la asignación al horizonte.

## Un registro honesto

Si alguna vez sientes la tentación de salir y entrar del mercado, anota tus predicciones con fecha y revisa después cuántas acertaste. La mayoría de las personas descubre que su porcentaje de aciertos es mucho menor de lo que recordaba.

## Para recordar

Nadie toca la campana del mínimo ni la del máximo. En lugar de intentar adivinar el momento perfecto, define cuánto aportas, cada cuánto y en qué instrumentos, y deja que el tiempo haga su trabajo. La constancia suele ganarle a la adivinación.`,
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

Diego calcula que, de haber comprado su ETF y no haber hecho nada, hoy tendría unos $2,300 más. Desactiva las notificaciones, define el día 5 de cada mes como su único día de operación y empieza un diario. La lección le costó dinero, pero le enseñó una de las verdades más importantes de la inversión: **a veces la mejor decisión es no hacer nada**.

## La operación como entretenimiento

Para algunas personas, operar en bolsa se parece más a un pasatiempo emocionante que a una inversión. Las apps con colores, animaciones y notificaciones lo favorecen. No tiene nada de malo disfrutar del tema, pero conviene separar el entretenimiento de la inversión seria: si quieres operar por diversión, hazlo con una cantidad pequeña que puedas perder sin afectar tu plan, y deja el resto de tu patrimonio en tu estrategia de largo plazo.

## El costo del tiempo

Operar con frecuencia también cuesta tiempo y atención: horas frente a la pantalla, preocupación durante el trabajo, distracción en la vida personal. Ese costo no aparece en el estado de cuenta, pero es real. Muchos inversionistas de largo plazo descubren que, al dejar de operar tanto, no solo mejoran sus resultados, sino también su tranquilidad.

## Un experimento

Durante un mes, anota cada vez que sientas ganas de operar, qué te provocó ese impulso (una noticia, aburrimiento, miedo) y si lo hiciste. Al final del mes, revisa: ¿cuántas de esas operaciones estaban en tu plan? Este simple registro suele reducir la operación impulsiva.

## Cuándo sí operar

Operar no es malo en sí: aportar cada mes, rebalancear una vez al año o vender una posición cuya tesis cambió son operaciones necesarias. La diferencia está en que responden a un plan, no a un impulso.

## Para recordar

Menos operaciones suelen significar menos comisiones, menos impuestos, menos errores y más tranquilidad.`,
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
  g: ["overtrading", "comision", "diferencial", "exceso-confianza", "diario-inversion"], h: ["C3", "S10"] },
{ n: "13.5", t: "Todo en una sola acción", min: 35, e: true,
  sit: "El tío de Diego trabaja desde hace 20 años en una gran empresa que cotiza en bolsa. Tiene el 80 % de sus ahorros en acciones de esa empresa, porque «la conozco mejor que nadie». Diego recuerda lo que aprendió sobre diversificación y se preocupa.",
  obj: ["Explicar el riesgo de concentrar el patrimonio en una sola acción.", "Reconocer el doble riesgo de invertir en la empresa donde trabajas.", "Proponer formas graduales de reducir la concentración."],
  exp: `## Una sola acción, un solo destino

Concentrar la mayor parte del patrimonio en **una sola acción** significa que tu futuro depende de lo que le pase a **una sola empresa**. Y las empresas, incluso las grandes y admiradas, pueden caer mucho o desaparecer: Enron, Lehman Brothers, las vivienderas mexicanas, Wirecard (módulo 15). Muchas empresas que fueron líderes durante décadas perdieron su posición.

Estudios sobre el rendimiento de las acciones a largo plazo, como el de Hendrik Bessembinder (2018), encontraron que **la mayoría de las acciones individuales** de Estados Unidos rindieron menos que los CETES estadounidenses (bonos del Tesoro de corto plazo) a lo largo de su vida en bolsa, y que una **pequeña minoría** de empresas explicó prácticamente toda la ganancia del mercado. Si eliges una sola acción, la probabilidad de que sea una de esas pocas ganadoras es baja; si compras el mercado completo, las tienes seguro.

## El doble riesgo del empleado

Cuando inviertes en la empresa donde trabajas, tu **sueldo** y tus **ahorros** dependen del mismo destino. Si la empresa tiene problemas graves, podrías perder **al mismo tiempo** tu empleo y gran parte de tu patrimonio. Es exactamente lo que les pasó a muchos empleados de Enron en 2001, que tenían buena parte de sus planes de retiro en acciones de la empresa: perdieron su trabajo y sus ahorros casi a la vez.

«La conozco mejor que nadie» es un sentimiento comprensible, pero conocer la empresa desde dentro no protege de una crisis del sector, de un fraude en otra área, de una mala adquisición o de un cambio tecnológico. Además, si tu conocimiento proviene de información interna no pública, operar con ella puede ser ilegal (lección 5.8).

## Por qué la gente se concentra

- **Familiaridad**: se invierte en lo que se conoce, aunque sea demasiado.
- **Exceso de confianza** en una sola historia.
- **Lealtad** a la empresa o a la familia fundadora.
- **Planes de acciones** para empleados que se acumulan con los años.
- **Éxito pasado**: si una acción subió mucho, cuesta venderla.
- **Impuestos**: vender con una gran ganancia genera ISR.

## Cuánto es demasiado

No hay una regla universal, pero muchas guías de planeación financiera sugieren que **ninguna acción individual** represente más de **5 % a 10 %** del patrimonio invertido. Para la empresa donde trabajas, conviene ser todavía más prudente, porque tu sueldo ya está expuesto a ella.

## Cómo reducir la concentración

Si ya estás concentrado, no hace falta vender todo de golpe:

1. **Fija un objetivo**: por ejemplo, bajar de 80 % a 10 % en tres años.
2. **Vende de forma gradual** (por ejemplo, cada trimestre), lo que reduce el riesgo de vender todo en un mal momento y reparte el impacto fiscal entre varios años.
3. **Redirige las nuevas aportaciones** a inversiones diversificadas.
4. **Considera los impuestos** con un contador.
5. **Escribe el plan** para no abandonarlo cuando la acción suba («ahora sí va a seguir subiendo») o baje («espero a que se recupere»).

## Para el tío de Diego

Con 80 % de sus ahorros en la empresa donde trabaja, el tío tiene un riesgo enorme. Diego le sugiere (sin ser asesor) leer sobre diversificación y hablar con un asesor certificado. Un plan razonable podría ser vender un 10 % de la posición cada trimestre durante dos años e invertir lo recaudado en ETFs diversificados y deuda gubernamental, para llegar a una posición en la empresa de 10–15 % de su patrimonio.

## La concentración por herencia o por éxito

A veces la concentración no es una elección inicial, sino un resultado: heredaste acciones de una empresa, o una inversión pequeña creció tanto que ahora domina tu patrimonio. En ambos casos aplica lo mismo: el riesgo actual es alto aunque el pasado haya sido bueno. Muchas grandes fortunas se perdieron por no diversificar a tiempo una posición que había crecido demasiado.

## «Pero es una gran empresa»

Es posible que lo sea. Pero recuerda que en el pasado también fueron grandes empresas Kodak, Nokia, BlackBerry o General Electric, cuyas acciones perdieron gran parte de su valor cuando sus mercados cambiaron. Ser una gran empresa hoy no garantiza serlo en 20 años. La diversificación es una forma de humildad: aceptar que no sabemos qué empresas dominarán el futuro.

## El mercado completo como alternativa

Comprar un ETF de índice amplio es la forma más sencilla de tener una parte de las pocas empresas que explicarán la mayor parte de la ganancia futura, sin tener que adivinar cuáles serán.

## Una regla práctica

Muchos inversionistas fijan un límite por posición, por ejemplo que ninguna acción individual supere entre 5 % y 10 % de la cartera, y que ningún sector pase de cierto porcentaje. Cuando una posición crece por encima del límite, venden una parte o dejan de aportarle. Es una regla sencilla que obliga a diversificar sin tener que adivinar nada.`,
  clave: "Concentrar el patrimonio en **una sola acción** hace que tu futuro dependa de una sola empresa; la mayoría de las acciones individuales rinde menos que el mercado y unas pocas explican casi toda la ganancia. Invertir mucho en la **empresa donde trabajas** suma un **doble riesgo**: empleo y ahorros. Guía común: ninguna acción más de 5–10 %. Reduce la concentración de forma **gradual y planeada**.",
  mx: "En México algunas empresas ofrecen a sus empleados planes de acciones. Antes de acumular demasiadas, considera el doble riesgo y las reglas fiscales de su venta (consulta con un contador). Revisa también que tu Afore y tus otros ahorros no dependan del mismo sector que tu empleo. {{v:2026|sat}}",
  ej: { p: "El tío tiene $1,000,000: $800,000 en acciones de su empresa y $200,000 en otros activos. La empresa sufre un escándalo y su acción cae 70 %; además, lo despiden.",
    pasos: ["Acciones de su empresa: 800,000 × 0.30 = $240,000.", "Patrimonio total: 240,000 + 200,000 = $440,000 (−56 %).", "Además pierde su ingreso al mismo tiempo.", "Si hubiera tenido solo 10 % ($100,000) en la empresa: 100,000 × 0.30 + 900,000 = $930,000 (−7 %)."],
    r: "Con 80 % en su empresa pierde 56 % de su patrimonio y su empleo a la vez; con 10 % habría perdido solo 7 %." },
  real: { t: "Hendrik Bessembinder (2018) analizó todas las acciones comunes de Estados Unidos entre 1926 y 2016 y encontró que más de la mitad tuvieron rendimientos de por vida menores que los bonos del Tesoro de un mes, y que alrededor del 4 % de las empresas explicó toda la ganancia neta del mercado accionario en ese periodo.", f: "Bessembinder, H. (2018). «Do stocks outperform Treasury bills?», Journal of Financial Economics, 129(3)", u: "", v: "2018" },
  err: ["Tener la mayor parte del patrimonio en una sola acción.", "Concentrar inversiones en la empresa donde trabajas.", "No vender nunca una posición que creció demasiado.", "Reducir la concentración de golpe sin considerar impuestos ni plan."],
  act: { p: "Calcula qué porcentaje de tu patrimonio (real o imaginario) está en tu mayor inversión individual y en tu sector de empleo. Si alguno supera 10 %, escribe un plan gradual para reducirlo.", s: "Respuesta personal. Un plan típico: objetivo de porcentaje máximo, ventas trimestrales graduales, nuevas aportaciones a ETFs diversificados y revisión fiscal con un contador." },
  q: [
    ["Minicaso: tu empresa te ofrece acciones con descuento y ya tienes 40 % de tu patrimonio en ellas. ¿Qué harías?", ["Comprar más con todo tu sueldo", "Evaluar el doble riesgo y no aumentar la concentración; diversificar gradualmente", "Pedir un préstamo para comprar más", "Ignorarlo"], 1, "El sueldo ya depende de la empresa."],
    ["Según Bessembinder (2018), la mayoría de las acciones individuales de EE. UU. a lo largo de su vida…", ["Rindió menos que los bonos del Tesoro de corto plazo", "Superó al mercado", "Se multiplicó por 100", "Nunca bajó"], 0, "Unas pocas explicaron casi toda la ganancia."],
    ["¿Qué es el doble riesgo del empleado inversionista?", ["Perder empleo y ahorros al mismo tiempo", "Pagar doble comisión", "Tener dos cuentas", "Pagar dos impuestos"], 0, "Le pasó a empleados de Enron."],
    ["Conocer la empresa desde dentro protege de cualquier crisis.", ["Verdadero", "Falso"], 1, "No protege de crisis del sector, fraudes o cambios tecnológicos."],
    ["Una forma prudente de reducir una gran concentración es…", ["Vender gradualmente con un plan", "Vender todo en un minuto sin pensar en impuestos", "No hacer nada", "Comprar más"], 0, "Reparte el riesgo de momento y el impacto fiscal."]
  ],
  res: ["Una sola acción hace depender tu futuro de una sola empresa.", "Pocas acciones explican la mayor parte de la ganancia del mercado.", "Invertir en tu empleador suma un doble riesgo.", "Guía común: ninguna acción individual más de 5–10 %.", "Reduce la concentración de forma gradual y planeada."],
  g: ["diversificacion", "riesgo-especifico", "cartera", "quiebra", "isr"], h: ["S7"] },

{ n: "13.6", t: "Pánico y euforia", min: 35,
  sit: "En una caída de 30 %, la vecina de Diego vendió todo «para no perder más». Dos años después, cuando la bolsa ya había superado su máximo y todos hablaban de lo mucho que se ganaba, volvió a comprar. Diego quiere entender por qué tanta gente hace exactamente lo contrario de lo que conviene.",
  obj: ["Describir el ciclo de comprar en euforia y vender en pánico.", "Calcular el costo de este comportamiento.", "Diseñar reglas personales para resistirlo."],
  exp: `## El patrón

Uno de los errores más costosos y más comunes es **comprar después de grandes subidas** (cuando hay euforia) y **vender después de grandes caídas** (cuando hay pánico). Es decir: comprar caro y vender barato, justo lo contrario de lo que se busca. Lo hacemos porque las emociones son más fuertes en esos momentos:

- En la **euforia**, todos ganan, las noticias son buenas, los conocidos presumen, y sentimos miedo a quedarnos fuera.
- En el **pánico**, las noticias son terribles, los números rojos duelen y sentimos la urgencia de «salvar lo que queda».

## El caso de la vecina

| Momento | Precio del índice | Lo que hace |
|---|---|---|
| Inicio | 100 | Tiene su inversión |
| Pánico (−30 %) | 70 | Vende todo |
| Recuperación | 70 → 110 | Está fuera |
| Euforia (+10 % sobre el máximo anterior) | 110 | Vuelve a comprar |

Resultado: vendió a 70 y recompró a 110. Si se hubiera quedado quieta, tendría su inversión valuada en 110. Ahora, con el dinero de la venta (70) compra a 110: tiene unos **36 % menos títulos** que antes. Convirtió una caída temporal en una pérdida permanente.

## La brecha del comportamiento

Varios estudios comparan el rendimiento de los fondos con el rendimiento que realmente obtienen sus inversionistas (que entran y salen). El estudio «Mind the Gap» de Morningstar ha encontrado de forma repetida que los inversionistas obtienen, en promedio, **menos** que los fondos en los que invierten, en parte por comprar después de buenas rachas y vender después de malas. La diferencia varía según el año y el tipo de fondo, pero suele ser de alrededor de uno o más puntos porcentuales al año. {{v:2025}}

## Por qué es tan difícil resistir

- **Aversión a la pérdida** (lección 14.3): perder duele más que lo que alegra ganar.
- **Recencia** (lección 14.6): creemos que lo que pasó recientemente seguirá pasando.
- **Efecto manada** (lección 14.5): hacer lo que hacen todos se siente más seguro.
- **Ruido**: las noticias amplifican las emociones en ambos extremos.

## Reglas para resistir

1. **Plan escrito antes de la tormenta**: qué harás si el mercado cae 20 %, 30 % y 50 % (por ejemplo: «mantengo, sigo aportando y rebalanceo»).
2. **Asignación adecuada**: si una caída de 30 % te haría vender, tu asignación es demasiado agresiva; ajústala en tiempos tranquilos (lección 12.3).
3. **Automatizar las aportaciones**: siguen sucediendo aunque tengas miedo.
4. **Reglas de rebalanceo**: te obligan a comprar en las caídas y a vender un poco en las euforias.
5. **Regla de las 72 horas**: antes de cualquier venta por miedo, espera tres días y relee tu plan.
6. **Menos noticias, menos revisiones** en los momentos de mayor volatilidad.
7. **Diario de inversión**: anota cómo te sientes; con el tiempo verás que tus emociones son un mal consejero.

## La euforia también se gestiona

En la euforia, las reglas son: no aumentar tu asignación en acciones porque «está subiendo», no pedir prestado para invertir, no comprar lo que está de moda fuera de tu plan, y **rebalancear** si las acciones superaron tu objetivo.

## Practica en el simulador

En el simulador **S8** vives mes a mes una caída ficticia de 35 % con mensajes de las emociones típicas de cada etapa, y decides si vendes, mantienes o compras. Al final se compara tu resultado con haber mantenido. Es un buen entrenamiento para reconocer tus reacciones antes de vivirlas con dinero real.

## Euforia y pánico a escala social

Estos comportamientos no son solo individuales: se contagian. En la euforia, las conversaciones de la oficina, la familia y las redes giran en torno a lo mucho que se gana; en el pánico, en torno a lo mucho que se pierde. Esa presión social hace que actuar de forma contraria sea muy incómodo. Por eso las reglas escritas son tan útiles: te permiten actuar según lo que decidiste en calma, no según lo que siente la multitud en ese momento.

## Prepararse en tiempos tranquilos

El mejor momento para decidir qué harás en una crisis es cuando no hay crisis. Revisa tu plan en épocas tranquilas, imagina una caída de 30 % en tu estado de cuenta e imagina tus emociones. Si sientes que no lo soportarías, ajusta tu asignación ahora, no cuando ya esté ocurriendo. Hacerlo en plena caída significaría vender barato.

## Recordar las recuperaciones

Ayuda mucho recordar los datos históricos de recuperación de los índices amplios (lección 1.8): en la mayoría de las crisis, los mercados se recuperaron con el tiempo, a veces rápido y a veces después de años. No hay garantía, pero el patrón histórico es una buena razón para no tomar decisiones irreversibles en el momento de mayor miedo.

## Para recordar

En calma decides, en la tormenta ejecutas lo decidido.`,
  clave: "El error de **comprar en euforia y vender en pánico** convierte caídas temporales en pérdidas permanentes. La **brecha del comportamiento** hace que los inversionistas obtengan menos que sus propios fondos. Reglas: **plan escrito** para las caídas, asignación que puedas soportar, **aportaciones automáticas**, **rebalanceo**, esperar 72 horas antes de vender por miedo y menos noticias.",
  mx: "En las crisis, en México se suman dos movimientos: la caída de la bolsa y la depreciación del peso. Esa combinación puede intensificar el pánico; recuerda que el peso más débil también puede amortiguar la caída de tus inversiones en dólares. Tener un plan escrito ayuda a no reaccionar a los titulares.",
  ej: { p: "Diego tiene $50,000 en un ETF. El mercado cae 35 % y luego sube 60 % desde el mínimo. Compara tres conductas.",
    pasos: ["Mantener: 50,000 × 0.65 × 1.60 = $52,000.", "Vender en el mínimo y no volver: 50,000 × 0.65 = $32,500.", "Mantener y aportar $5,000 adicionales en el mínimo: (32,500 + 5,000) × 1.60 = $60,000 (con $55,000 aportados).", "La conducta en la caída cambia el resultado más que cualquier elección de ETF."],
    r: "Mantener: $52,000; vender en pánico: $32,500; mantener y aportar en la caída: $60,000." },
  real: { t: "El estudio «Mind the Gap» de Morningstar ha reportado en varias ediciones que el rendimiento promedio obtenido por los inversionistas en fondos de Estados Unidos fue menor que el rendimiento total de los propios fondos, por el momento en que compraban y vendían; por ejemplo, en la década terminada en 2023 la brecha fue de alrededor de 1.1 puntos porcentuales al año.", f: "Morningstar, «Mind the Gap 2024»", u: "https://www.morningstar.com", v: "2024" },
  err: ["Vender todo en una caída fuerte «para no perder más».", "Volver a entrar solo cuando todos están ganando.", "Tener una asignación que no soportarías en una crisis.", "Decidir en el momento de mayor emoción."],
  act: { p: "Juega el simulador S8 tres veces: una vendiendo en el mes de pánico, otra manteniendo siempre y otra comprando en los meses de miedo. Compara los resultados y escribe tu regla personal para las caídas.", s: "Normalmente: vender en el pánico da el peor resultado; mantener recupera el nivel inicial al final; comprar en los meses de miedo da el mejor. Tu regla podría ser: «En una caída, no vendo; mantengo mis aportaciones y rebalanceo según mi plan»." },
  q: [
    ["Minicaso: la bolsa cae 30 % y tu instinto es vender todo. ¿Qué harías?", ["Vender todo de inmediato", "Esperar, releer tu plan y seguir tus reglas (mantener, aportar, rebalancear)", "Pedir un préstamo", "Comprar acciones apalancadas"], 1, "No decidas en el momento de pánico."],
    ["¿Qué es la brecha del comportamiento?", ["La diferencia entre el rendimiento de los fondos y el que obtienen sus inversionistas", "Una comisión", "Un tipo de orden", "Un impuesto"], 0, "Por entrar y salir en mal momento."],
    ["Si una caída de 30 % te haría vender, tu asignación probablemente es demasiado agresiva.", ["Verdadero", "Falso"], 0, "Ajústala en tiempos tranquilos."],
    ["En la euforia conviene…", ["Rebalancear si las acciones superaron tu objetivo", "Pedir prestado para invertir más", "Comprar lo que está de moda", "Abandonar el plan"], 0, "Las reglas aplican en ambos extremos."],
    { t: "num", p: "Vendes a 70 y recompras a 105. ¿Qué porcentaje de títulos pierdes respecto a los que tenías? (aprox.)", r: 33.33, u: "%", tol: 0.01, e: "Con 70 compras 70/105 = 0.667 de lo que tenías: pierdes ≈ 33.3 % de los títulos." }
  ],
  res: ["Comprar en euforia y vender en pánico es uno de los errores más costosos.", "Convierte caídas temporales en pérdidas permanentes.", "Los inversionistas suelen obtener menos que sus propios fondos.", "Un plan escrito, automatización y rebalanceo ayudan a resistir.", "Practica tus reacciones en el simulador antes de vivirlas."],
  g: ["euforia", "capitulacion", "aversion-perdida", "efecto-manada", "recencia", "rebalanceo"], h: ["S8"] },

{ n: "13.7", t: "Ignorar costos, impuestos e inflación", min: 35,
  sit: "Un conocido le cuenta a Diego que «ganó 40 % en cinco años». Diego, que ya terminó el Nivel 2, pregunta: «¿Antes o después de comisiones, impuestos e inflación?». El conocido no sabe qué contestar.",
  obj: ["Calcular el rendimiento real neto de una inversión.", "Identificar los costos que suelen olvidarse.", "Comparar inversiones por lo que realmente queda en tu bolsillo."],
  exp: `## El rendimiento que no era

Un rendimiento que suena muy bien puede ser mucho menor cuando se descuenta todo lo que se lleva:

1. **Comisiones**: del intermediario (con IVA), de administración de fondos, diferenciales (lecciones 3.5 y 6.5).
2. **Impuestos**: sobre ganancias, dividendos e intereses (lecciones 6.6 y 6.7).
3. **Inflación**: la pérdida de poder de compra (lección 6.8).

Lo que realmente importa es el **rendimiento real neto**: lo que aumentó tu poder de compra después de todo.

## Del 40 % al rendimiento real neto

Supón que el conocido invirtió $100,000 y en 5 años su cuenta llegó a $140,000 (+40 %), pero:

- Pagó $3,000 en comisiones que no consideró (si su «ganancia» la calculó antes de comisiones).
- Al vender, paga ISR sobre la ganancia neta: 10 % × (140,000 − 3,000 − 100,000) = $3,700 (con la regla del curso; verifica).
- La inflación acumulada de los 5 años fue de 25 %.

Paso a paso:

- Después de comisiones: 140,000 − 3,000 = $137,000.
- Después de impuestos: 137,000 − 3,700 = $133,300 → rendimiento nominal neto de 33.3 %.
- Rendimiento real: 1.333 ÷ 1.25 − 1 ≈ **6.6 %** en cinco años, es decir, alrededor de **1.3 % anual** real.

El «40 %» se convirtió en un aumento de poder de compra de alrededor de 6.6 % en cinco años. No es una pérdida, pero es muy distinto de lo que parecía.

## Los costos que más se olvidan

- **IVA** sobre las comisiones.
- **Diferencial** de compra y venta.
- **Gasto anual** de fondos y ETFs (no aparece como cobro, se descuenta del precio).
- **Tipo de cambio** al comprar valores en dólares.
- **Cuotas** de cuentas, custodia o inactividad.
- **Impuestos diferidos**: una ganancia no realizada tiene un impuesto pendiente.
- **Efectivo ocioso**: dinero sin invertir que pierde frente a la inflación.

## Comparar correctamente

| Comparación incorrecta | Comparación correcta |
|---|---|
| Rendimiento bruto de un fondo vs. rendimiento neto de otro | Ambos netos de comisiones |
| Rendimiento total de 5 años vs. anual de otro | Ambos anualizados (lección 6.3) |
| Rendimiento nominal en un año de inflación alta | Rendimiento real |
| Ganancia antes de impuestos vs. CETES después de retención | Ambos después de impuestos |

## Por qué importa tanto

A largo plazo, la diferencia entre ver los rendimientos brutos y los reales netos es enorme. Un plan de retiro calculado con rendimientos nominales brutos puede dar una cifra muy optimista; con rendimientos reales netos, la cifra es más modesta, pero **realista**. Planear con números realistas evita sorpresas desagradables.

## Lo que sí controlas

No controlas los mercados, pero sí:

- Elegir **productos baratos** (ETFs y fondos indexados con bajo gasto).
- **Operar poco** (lección 13.4).
- Usar **reglas fiscales** a tu favor de forma legal (por ejemplo, no vender sin necesidad, aprovechar beneficios de ahorro para el retiro según las reglas vigentes).
- **Invertir el efectivo ocioso** según tu plan.
- Medir siempre tu rendimiento **real neto**.

## Para Diego

Diego se acostumbra a calcular sus resultados con tres preguntas: ¿cuánto pagué en costos?, ¿cuánto pagaré de impuestos?, ¿cuánto fue la inflación? Usa las calculadoras C3, C4 y C5, y anota su rendimiento real neto en su diario cada año.

## Los costos y el tiempo

Una diferencia de 1 o 2 puntos de costo al año parece pequeña en un año, pero a lo largo de 20 o 30 años puede significar una parte enorme de tu patrimonio final (lección 3.5). Lo mismo con los impuestos: diferirlos (no vender sin necesidad) permite que ese dinero siga creciendo. Y la inflación, aunque sea moderada, reduce de forma silenciosa el valor de todo lo que no crece al menos a su ritmo.

## Un ejercicio anual

Cada año, calcula tres números: cuánto pagaste en costos (en pesos y en porcentaje), cuánto pagaste o pagarás en impuestos, y cuál fue tu rendimiento real neto. Compáralos con una alternativa sencilla, como un ETF de índice amplio o los CETES. Si tus costos son altos y tu rendimiento real neto es bajo frente a esa alternativa, es momento de revisar tu estrategia.

## La honestidad con uno mismo

Medir en términos reales netos puede ser desalentador al principio, porque las cifras se ven menores. Pero es la única forma de saber si realmente estás avanzando hacia tus metas. Es mejor una cifra modesta y verdadera que una impresionante y engañosa.

## Ejemplo rápido

Si tu cartera subió 10 % en un año, pagaste 1.5 % en costos, alrededor de 1 % en impuestos y la inflación fue de 4.5 %, tu ganancia real neta fue cercana a 3 %, no 10 %. Siguen siendo buenas noticias, pero la cifra que importa para tus metas es la segunda. Este cálculo aproximado es suficiente para tomar mejores decisiones; las cifras exactas de impuestos debes verificarlas con tu constancia fiscal y el SAT.`,
  clave: "Lo que importa es el **rendimiento real neto**: después de **comisiones** (con IVA, diferenciales, gastos de fondos, tipo de cambio, cuotas), **impuestos** y **inflación**. Un «40 % en 5 años» puede ser alrededor de **1 % anual real**. Compara inversiones en la misma base (netas, anualizadas, reales). Controla lo que puedes: costos bajos, operar poco y medir siempre en términos reales.",
  mx: "Para calcular tu rendimiento real neto en México usa: tu **estado de cuenta** (comisiones e IVA), tu **constancia fiscal** (impuestos y retenciones) y la inflación del **INPC** del INEGI. Las calculadoras C3, C4 y C5 del curso te ayudan; verifica las tasas fiscales vigentes. {{v:2026|inegi}}",
  ej: { p: "Una inversión de $80,000 vale $104,000 en 3 años. Comisiones pagadas: $1,600. ISR al vender: 10 % sobre la ganancia neta de comisiones. Inflación acumulada de 3 años: 13 %.",
    pasos: ["Después de comisiones: 104,000 − 1,600 = $102,400.", "Ganancia: 102,400 − 80,000 = $22,400 → ISR 10 % = $2,240.", "Después de impuestos: $100,160 → rendimiento nominal neto 25.2 %.", "Real: 1.252 ÷ 1.13 − 1 ≈ 10.8 % en 3 años (≈ 3.5 % anual real)."],
    r: "El «30 %» bruto se convierte en ≈ 10.8 % real en 3 años, alrededor de 3.5 % anual." },
  real: { t: "Los reportes SPIVA y los estudios de costos de Morningstar muestran que las comisiones explican una parte importante de la diferencia entre el rendimiento de los fondos y el de sus índices de referencia, y que las diferencias de costos se acumulan durante décadas.", f: "S&P Dow Jones Indices (SPIVA) y Morningstar", u: "https://www.spglobal.com/spdji/es/research-insights/spiva/", v: "2025" },
  err: ["Presumir rendimientos brutos.", "Comparar fondos con rendimientos brutos y netos mezclados.", "Olvidar la inflación al evaluar el resultado.", "Planear el retiro con rendimientos nominales brutos."],
  act: { p: "Con las calculadoras C3, C4 y C5, calcula el rendimiento real neto de: inversión de $30,000 que vale $36,000 en 2 años, comisiones de $300, ISR de 10 % sobre la ganancia neta e inflación acumulada de 9 %.", s: "Después de comisiones: $35,700; ganancia $5,700 → ISR $570 → $35,130 (+17.1 % nominal neto). Real: 1.171 ÷ 1.09 − 1 ≈ 7.4 % en 2 años (≈ 3.6 % anual)." },
  q: [
    ["Minicaso: un amigo presume «gané 50 %». ¿Qué preguntas?", ["¿En cuánto tiempo, y después de comisiones, impuestos e inflación?", "¿Qué color tiene su app?", "Nada, lo felicito y copio su inversión", "¿Cuántos seguidores tiene?"], 0, "El rendimiento real neto es lo que importa."],
    ["¿Qué es el rendimiento real neto?", ["Después de costos, impuestos e inflación", "El rendimiento bruto", "El rendimiento del mejor día", "El dividendo"], 0, "Lo que aumenta tu poder de compra."],
    ["¿Cuál es un costo que suele olvidarse?", ["El IVA sobre las comisiones", "El nombre del ETF", "El volumen", "El número de acciones"], 0, "También el diferencial y el gasto del fondo."],
    ["Comparar el rendimiento bruto de un fondo con el neto de otro es correcto.", ["Verdadero", "Falso"], 1, "Compara en la misma base."],
    { t: "num", p: "Rendimiento nominal neto de 12 % e inflación de 8 % en el mismo periodo. ¿Rendimiento real (fórmula exacta) en %?", r: 3.7, u: "%", tol: 0.01, e: "1.12 ÷ 1.08 − 1 ≈ 3.70 %." }
  ],
  res: ["Lo que importa es el rendimiento real neto.", "Resta comisiones, impuestos y ajusta por inflación.", "Hay costos ocultos: IVA, diferencial, gasto del fondo, tipo de cambio, cuotas.", "Compara siempre en la misma base.", "Controla costos y operación; mide en términos reales."],
  g: ["rendimiento-real", "comision", "iva", "isr", "inflacion", "ter"], h: ["C3", "C4", "C5"] },

{ n: "13.8", t: "Taller: 20 errores, 20 casos", min: 45, e: true,
  sit: "Diego quiere repasar todo lo aprendido sobre errores. Su prima le prepara 20 situaciones cortas de inversionistas ficticios para que identifique el error de cada uno y proponga una corrección.",
  obj: ["Identificar los 20 errores más frecuentes de los principiantes en casos concretos.", "Proponer una corrección práctica para cada error.", "Hacer un autodiagnóstico y un plan personal de corrección."],
  exp: `## Los 20 errores

| # | Situación (ficticia) | Error | Corrección |
|---|---|---|---|
| 1 | Ana invierte su fondo de emergencia en acciones | Sin colchón | Fondo líquido de 3–6 meses primero (12.4) |
| 2 | Beto pide un préstamo al 30 % para comprar un ETF | Apalancamiento con deuda cara | Invertir solo dinero propio (13.1) |
| 3 | Carla compra porque un influencer lo recomendó | Seguir consejos de redes | Investigar con fuentes oficiales (13.2) |
| 4 | Daniel vende todo «antes de la caída» y no vuelve a entrar | Adivinar el momento | Asignación y rebalanceo (13.3) |
| 5 | Elena opera 10 veces al día | Operar demasiado | Plan y días fijos (13.4) |
| 6 | Fernando tiene 70 % en la acción de su empresa | Concentración y doble riesgo | Diversificar gradualmente (13.5) |
| 7 | Gaby vende en el pánico y recompra en la euforia | Emociones | Plan escrito, regla de 72 horas (13.6) |
| 8 | Héctor presume 30 % sin descontar nada | Ignorar costos, impuestos, inflación | Medir rendimiento real neto (13.7) |
| 9 | Iris abre cuenta en una plataforma «regulada internacionalmente» | No verificar al intermediario | CNBV y SIPRES (11.2) |
| 10 | Jorge deposita a la cuenta personal de un «asesor» | Fraude | Solo a cuentas de la institución (11.8) |
| 11 | Karla compra un ETF apalancado 3× para su retiro | Productos que no entiende | Entender antes de comprar (3.3) |
| 12 | Luis compra una acción «barata» de bursatilidad mínima con orden a mercado | Ignorar la liquidez | Revisar volumen y usar órdenes limitadas (5.2, 4.4) |
| 13 | Mónica compra en una OPI el primer día tras un salto de 40 % | Euforia por lo nuevo | Analizar valuación y riesgos (2.4) |
| 14 | Nicolás compra una empresa con deuda neta/EBITDA de 9 porque «paga buen dividendo» | Trampa del dividendo, ignorar deuda | Revisar deuda y sostenibilidad (7.8, 6.2) |
| 15 | Olga tiene 12 fondos que invierten en las mismas acciones | Falsa diversificación | Revisar qué contiene cada fondo (12.5) |
| 16 | Pablo pone todo en acciones mexicanas | Concentración en un país | Diversificación internacional (12.6) |
| 17 | Rosa no paga sus impuestos porque «la ganancia fue poca» | Incumplimiento fiscal | Revisar constancia y declarar (6.6) |
| 18 | Sergio deja el 40 % de su cuenta en efectivo durante dos años | Efectivo ocioso | Invertir según el plan (12.6) |
| 19 | Tania compra más de una acción que cae solo para «bajar el costo promedio» | Promediar a la baja sin razón | Revisar la tesis y los límites (12.9) |
| 20 | Ulises cambia su asignación cada vez que lee una noticia | Falta de plan | Plan escrito y revisión anual (12.6) |

## Patrones detrás de los errores

Si miras la tabla, casi todos los errores tienen una de estas raíces:

1. **Falta de base**: sin fondo de emergencia, con deudas caras, sin plan.
2. **Falta de verificación**: no comprobar al intermediario, el producto o la información.
3. **Emociones y sesgos**: euforia, pánico, exceso de confianza, efecto manada (módulo 14).
4. **Concentración**: en una empresa, un sector, un país o un tipo de producto.
5. **Costos ignorados**: comisiones, impuestos, inflación, efectivo ocioso.

## El autodiagnóstico

La actividad de esta lección es un **autodiagnóstico**: revisa los 20 errores y marca los que cometes o has cometido. Para cada uno, escribe una **acción concreta** con una **fecha**. Por ejemplo:

- «Error 1: no tengo fondo de emergencia → ahorrar $1,000 por quincena en Cetesdirecto hasta llegar a $15,000 (fecha: junio).»
- «Error 8: no sé mi rendimiento real → calcularlo con C3, C4 y C5 en mi revisión de enero.»
- «Error 20: no tengo plan escrito → llenar «Mi plan de inversión» este fin de semana.»

## Una lista de verificación antes de cada decisión

Antes de cualquier compra o venta importante, pregúntate:

1. ¿Tengo fondo de emergencia y no tengo deudas caras?
2. ¿Encaja con mi plan y mi asignación?
3. ¿Entiendo el producto y verifiqué al intermediario?
4. ¿Conozco los costos, impuestos y el riesgo?
5. ¿Estoy decidiendo con calma o por euforia, miedo o presión?
6. ¿Respeto mis límites de concentración?
7. ¿Lo anoté en mi diario con su razón?

Si alguna respuesta es «no», detente.

## Errores y aprendizaje

Todos los inversionistas cometen errores; lo importante es que sean **pequeños**, que no se **repitan** y que se **aprendan**. Un error de $500 que te enseña a no operar por impulso puede ahorrarte decenas de miles en el futuro. Por eso este curso insiste en empezar con montos pequeños, simular primero y llevar un diario.`,
  clave: "Los 20 errores más comunes tienen cinco raíces: **falta de base** (colchón, deudas, plan), **falta de verificación**, **emociones y sesgos**, **concentración** y **costos ignorados**. Haz un **autodiagnóstico** con acciones y fechas, y usa una **lista de verificación** de 7 preguntas antes de cada decisión importante. Los errores deben ser pequeños, no repetirse y enseñarte algo.",
  mx: "Muchos de estos errores tienen una herramienta oficial que ayuda a evitarlos en México: el **padrón de la CNBV** y el **SIPRES** (verificar intermediarios), las **alertas de CONDUSEF** (fraudes), la **constancia fiscal** y el portal del **SAT** (impuestos) y **Cetesdirecto** (fondo de emergencia). {{v:2026|condusef}}",
  ej: { p: "Diego hace su autodiagnóstico y encuentra que comete tres errores: revisa la app varias veces al día (5), no conoce su rendimiento real (8) y tiene 25 % de su cuenta en efectivo sin plan (18).",
    pasos: ["Error 5: desactivar notificaciones y operar solo el día 5 de cada mes.", "Error 8: calcular su rendimiento real neto en enero con C3, C4 y C5.", "Error 18: invertir el efectivo excedente según su asignación en las próximas dos aportaciones.", "Anotar las tres acciones con fecha en su diario y revisarlas en un mes."],
    r: "Tres errores identificados, tres acciones con fecha: el autodiagnóstico se convierte en un plan." },
  real: { t: "La CONDUSEF y organismos internacionales como la OCDE (a través de su red de educación financiera, INFE) han documentado que los errores más comunes de los inversionistas minoristas incluyen la falta de diversificación, el desconocimiento de los costos, la confianza en fuentes no reguladas y las decisiones impulsivas.", f: "OCDE/INFE, encuestas de alfabetización financiera; CONDUSEF, materiales de educación financiera", u: "https://www.oecd.org/financial/education/", v: "2025" },
  err: ["Creer que los errores solo los cometen otros.", "Hacer el autodiagnóstico sin acciones concretas ni fechas.", "Repetir el mismo error por no anotarlo.", "Arriesgar montos grandes mientras aprendes."],
  act: { p: "Haz tu autodiagnóstico completo: marca cuáles de los 20 errores cometes o has cometido, y escribe en tus notas una acción concreta con fecha para cada uno.", s: "Respuesta personal. Un buen autodiagnóstico tiene, para cada error marcado: (1) la acción concreta; (2) la fecha; (3) cómo sabrás que lo corregiste. Revísalo en un mes y en tu revisión anual." },
  q: [
    ["Minicaso: una persona tiene 12 fondos y cree estar muy diversificada, pero todos invierten en las mismas 30 acciones. ¿Qué error comete?", ["Falsa diversificación", "Exceso de liquidez", "Market timing", "Ninguno"], 0, "Revisar qué contiene cada fondo."],
    ["Minicaso: alguien deja 40 % de su cuenta en efectivo durante años sin plan. ¿Qué error?", ["Efectivo ocioso que pierde frente a la inflación", "Diversificación correcta", "Apalancamiento", "Fraude"], 0, "Invertir según el plan."],
    ["Minicaso: alguien compra más de una acción que cae solo para bajar su costo promedio, sin revisar la empresa. ¿Qué error?", ["Promediar a la baja sin razón", "Rebalancear", "Diversificar", "Ninguno"], 0, "Revisar la tesis y los límites."],
    ["¿Cuál es una de las cinco raíces de los errores?", ["Emociones y sesgos", "Tener fondo de emergencia", "Leer el contrato", "Pagar impuestos"], 0, "También falta de base, verificación, concentración y costos."],
    ["Un buen autodiagnóstico incluye acciones concretas con fecha.", ["Verdadero", "Falso"], 0, "Así se convierte en un plan."]
  ],
  res: ["Hay 20 errores frecuentes con cinco raíces comunes.", "Cada error tiene una corrección práctica.", "Haz tu autodiagnóstico con acciones y fechas.", "Usa una lista de verificación antes de cada decisión.", "Que tus errores sean pequeños, únicos y útiles."],
  g: ["fondo-emergencia", "apalancamiento", "diversificacion", "overtrading", "fraude", "rendimiento-real"], h: ["perfil", "fraudes", "plan", "diario"] }
], [
  ["Minicaso: Ana quiere invertir en acciones el dinero de su renta del próximo mes. ¿Qué le dirías?", ["Que lo haga, la bolsa sube", "Que ese dinero no debe estar en acciones: lo necesitará pronto", "Que pida prestado para invertir más", "Que use derivados"], 1, "Horizonte muy corto."],
  ["Minicaso: Beto tiene una tarjeta con saldo al 45 % y quiere comprar un ETF. ¿Qué conviene primero?", ["Pagar la tarjeta", "Comprar el ETF", "Pedir otro préstamo", "Nada"], 0, "Pagar deuda cara es un rendimiento seguro."],
  { t: "num", p: "Pides $20,000 al 30 % anual (simple) e inviertes. La inversión sube 12 %. ¿Ganas o pierdes y cuánto?", r: -3600, u: "$", tol: 0.001, e: "Valor 22,400; debes 26,000 → −$3,600." },
  ["Minicaso: un influencer promete que una acción se multiplicará por 10 «antes de fin de año». ¿Qué haces?", ["Comprar con todo", "Desconfiar, investigar con fuentes oficiales o descartarlo", "Compartirlo", "Pedir un préstamo"], 1, "Promesas extremas y posibles intereses ocultos."],
  ["¿Qué pregunta es clave ante cualquier recomendación?", ["¿Quién lo dice y qué gana?", "¿Cuántos «me gusta» tiene?", "¿Qué día es?", "Ninguna"], 0, "Los incentivos importan."],
  ["El market timing exige acertar…", ["Cuándo salir y cuándo volver a entrar", "Solo cuándo salir", "Nada", "El dividendo"], 0, "Dos decisiones difíciles."],
  ["Los mejores días del mercado suelen ocurrir…", ["Cerca de los peores", "Lejos de las crisis", "Solo en diciembre", "Nunca"], 0, "Por eso salir es costoso."],
  { t: "num", p: "Haces 30 operaciones de $8,000 con un costo de 0.4 % cada una. ¿Costo total?", r: 960, u: "$", tol: 0.001, e: "30 × 8,000 × 0.4 % = $960." },
  ["Según la evidencia, quienes operan con más frecuencia suelen…", ["Obtener peores rendimientos netos", "Ganar más", "No pagar impuestos", "Tener menos riesgo"], 0, "Barber y Odean."],
  ["Minicaso: Fernando tiene 70 % de su patrimonio en la empresa donde trabaja. ¿Qué riesgo corre?", ["Perder empleo y ahorros a la vez", "Ninguno", "Pagar menos impuestos", "Tener demasiada diversificación"], 0, "Doble riesgo."],
  ["Una guía común sugiere que ninguna acción individual pese más de…", ["5 % a 10 % del patrimonio invertido", "50 %", "90 %", "100 %"], 0, "Para limitar el riesgo específico."],
  ["Minicaso: la bolsa cae 30 % y tu plan dice «mantener y rebalancear». Tu instinto dice vender. ¿Qué haces?", ["Sigo el plan; espero antes de cualquier venta por miedo", "Vendo todo", "Pido prestado", "Compro acciones apalancadas"], 0, "El plan existe para estos momentos."],
  { t: "num", p: "Vendes a 80 y recompras a 100. ¿Qué porcentaje de títulos pierdes?", r: 20, u: "%", tol: 0.01, e: "80/100 = 0.8 → pierdes 20 % de los títulos." },
  ["¿Qué es la brecha del comportamiento?", ["La diferencia entre el rendimiento de los fondos y el de sus inversionistas", "Una comisión", "Un impuesto", "Un tipo de bono"], 0, "Por entrar y salir en mal momento."],
  ["Lo que realmente importa es el rendimiento…", ["Real neto", "Bruto", "Del mejor día", "Nominal antes de costos"], 0, "Después de costos, impuestos e inflación."],
  { t: "num", p: "Nominal neto 15 % e inflación 10 %. ¿Rendimiento real (exacto) en %?", r: 4.55, u: "%", tol: 0.01, e: "1.15 ÷ 1.10 − 1 ≈ 4.55 %." },
  ["Minicaso: Iris quiere abrir una cuenta en una plataforma «regulada internacionalmente» que no aparece en la CNBV. ¿Qué haces?", ["No abrirla", "Abrirla rápido", "Depositar en criptomonedas", "Recomendarla"], 0, "No está autorizada en México."],
  ["Minicaso: Luis quiere comprar a mercado 5,000 acciones de una emisora que negocia 2,000 al día. ¿Qué error comete?", ["Ignorar la liquidez", "Diversificar demasiado", "Ninguno", "Pagar poco IVA"], 0, "Usar órdenes limitadas y revisar volumen."],
  ["Minicaso: Ulises cambia su asignación cada vez que lee una noticia. ¿Qué le falta?", ["Un plan escrito y una revisión periódica", "Más noticias", "Más apalancamiento", "Más apps"], 0, "Las noticias no son un plan."],
  ["Un autodiagnóstico útil incluye…", ["Acciones concretas con fecha", "Solo una lista de errores", "Culpar al mercado", "Nada"], 0, "Para corregir de verdad."]
]);
