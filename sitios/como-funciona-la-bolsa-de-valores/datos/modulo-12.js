// M12. Diversificación y manejo del riesgo
registrarModulo("M12", [
{ n: "12.1", t: "Riesgo y rendimiento", min: 40, e: true,
  sit: "Diego compara: los CETES le dan un rendimiento casi seguro pero modesto; las acciones, históricamente más, pero con caídas fuertes. «¿Por qué no existe algo que rinda como acciones y sea seguro como los CETES?», pregunta.",
  obj: ["Explicar la relación entre riesgo y rendimiento esperado.", "Distinguir rendimiento esperado de rendimiento garantizado.", "Interpretar la prima de riesgo de las acciones."],
  exp: `## La regla fundamental

En los mercados financieros hay una relación básica: **para aspirar a un rendimiento mayor, hay que aceptar más riesgo**. No es una ley física, pero sí una consecuencia lógica de cómo funcionan los mercados. Si existiera algo con el rendimiento de las acciones y la seguridad de los CETES, todos lo comprarían, su precio subiría y su rendimiento bajaría hasta parecerse al de los CETES.

## Rendimiento esperado contra garantizado

- **Rendimiento garantizado** (o casi): el que obtienes si el emisor cumple, como un CETE mantenido hasta su vencimiento. Sabes de antemano cuánto recibirás en pesos.
- **Rendimiento esperado**: un promedio de lo que podría pasar, con mucha incertidumbre. Las acciones tienen un rendimiento esperado mayor, pero en un año concreto pueden subir 30 % o caer 30 %.

La palabra clave es **esperado**: no significa que vaya a pasar, sino que es lo que, en promedio y en el largo plazo, el mercado ha exigido como compensación por el riesgo.

## La prima de riesgo

La **prima de riesgo de las acciones** es la diferencia entre el rendimiento esperado de las acciones y el de un instrumento casi sin riesgo (como los bonos de gobierno de corto plazo). Es la «paga» por aceptar la incertidumbre. Los datos históricos de largo plazo de Estados Unidos muestran que las acciones rindieron, en promedio, varios puntos porcentuales más al año que los instrumentos de corto plazo del gobierno, pero con años de pérdidas muy fuertes. En México también ha existido una prima, con más volatilidad y periodos largos de resultados mediocres. Nadie garantiza que esa prima se mantenga en el futuro. {{v:2025}}

## Una escalera de riesgo

| Instrumento | Riesgo | Rendimiento esperado |
|---|---|---|
| Efectivo en cuenta sin intereses | Inflación | Negativo en términos reales |
| CETES de corto plazo | Muy bajo de crédito | Cercano a la tasa de Banxico |
| Bonos de gobierno de largo plazo | Tasa e inflación | Algo mayor |
| Bonos corporativos | Crédito | Mayor |
| Acciones de índices amplios | Mercado | Mayor, con caídas fuertes |
| Acciones individuales | Mercado y empresa | Similar al mercado en promedio, con mucha más dispersión |
| Apalancamiento y especulación | Muy alto | Muy incierto; pérdidas posibles mayores al capital |

## El riesgo no se elimina, se elige

No existe la inversión sin riesgo. Incluso «no invertir» tiene un riesgo: que la **inflación** reduzca tu poder de compra (lección 6.8). La pregunta no es cómo evitar todo riesgo, sino **qué riesgos aceptas, cuánto y para qué**.

## El riesgo que no paga

Un punto muy importante: **no todo riesgo tiene recompensa**. El mercado premia el riesgo que **no se puede eliminar** diversificando (el riesgo de mercado). En cambio, el riesgo de tener una sola acción (riesgo específico) **sí** se puede reducir diversificando, por eso, en promedio, el mercado **no** paga una prima extra por tomarlo. Concentrarte en una sola acción te da más riesgo sin más rendimiento esperado (lección 12.5).

## Riesgo y horizonte

El riesgo de las acciones se ve muy distinto según el plazo. En un año, un índice amplio puede caer 30 % o más. En periodos de 15 o 20 años, históricamente, los índices amplios de mercados desarrollados han tenido resultados mucho menos dispersos y mayormente positivos, aunque hubo excepciones (por ejemplo, Japón después de 1989). Por eso el horizonte es clave (lección 12.3).

## Para Diego

No hay atajos: si quiere el rendimiento esperado de las acciones, debe aceptar sus caídas; si quiere seguridad, debe aceptar un rendimiento menor. Lo que sí puede hacer es **combinar** ambos según sus metas y su horizonte, y **evitar los riesgos que no pagan**, como concentrarse en una sola empresa.`,
  clave: "Para aspirar a más **rendimiento esperado** hay que aceptar más **riesgo**; el esperado no es garantizado. La **prima de riesgo** de las acciones es la paga histórica por su incertidumbre, sin garantía futura. **No todo riesgo paga**: el riesgo específico de una empresa se reduce diversificando. Incluso no invertir tiene el riesgo de la inflación.",
  mx: "En México, los **CETES** son la referencia de rendimiento casi sin riesgo de crédito en pesos, y el **S&P/BMV IPC** la del mercado de acciones local. Compara siempre el rendimiento de cualquier inversión con el de los CETES en el mismo periodo para saber si el riesgo extra valió la pena. {{v:2026|banxico}}",
  ej: { p: "Diego compara dos opciones durante un año: CETES con rendimiento de 8 % casi seguro, o un índice de acciones con rendimiento esperado de 11 % y volatilidad de 18 %.",
    pasos: ["CETES: termina el año con unos +8 % (antes de impuestos) con alta certeza.", "Acciones, año «típico» (±1 desviación): entre 11 − 18 = −7 % y 11 + 18 = +29 %.", "Acciones, año malo (−2 desviaciones): 11 − 36 = −25 %.", "La prima esperada es 3 puntos, a cambio de una gran incertidumbre en un solo año."],
    r: "Las acciones esperan 3 puntos más, pero en un año pueden ir de −25 % a +47 %: el horizonte decide si conviene asumir ese riesgo." },
  real: { t: "Los datos de largo plazo recopilados por Elroy Dimson, Paul Marsh y Mike Staunton (Global Investment Returns Yearbook) muestran que, en la mayoría de los países con historia bursátil larga, las acciones rindieron más que los bonos y los instrumentos de corto plazo a lo largo de más de un siglo, pero con periodos de décadas de malos resultados en algunos países.", f: "Dimson, E., Marsh, P. y Staunton, M., «Global Investment Returns Yearbook» (UBS)", u: "", v: "2025" },
  err: ["Creer que existe una inversión con alto rendimiento y sin riesgo.", "Confundir rendimiento esperado con garantizado.", "Pensar que no invertir no tiene riesgo.", "Tomar riesgos que no pagan, como concentrarse en una sola acción."],
  act: { p: "Para cada meta, decide si aceptarías el riesgo de las acciones y por qué: (a) pagar la renta del mes próximo; (b) el enganche de una casa en 3 años; (c) tu retiro en 30 años.", s: "(a) No: necesitas certeza inmediata (efectivo o CETES). (b) Poco o nada: un mercado bajista podría coincidir con tu fecha (deuda de corto y mediano plazo). (c) Sí, en buena medida: el horizonte largo permite tolerar caídas, con diversificación." },
  q: [
    ["¿Qué relación existe entre riesgo y rendimiento esperado?", ["A más riesgo, mayor rendimiento esperado (no garantizado)", "A más riesgo, menor rendimiento", "No hay relación", "El riesgo garantiza ganancias"], 0, "Es la compensación por la incertidumbre."],
    ["¿Qué es la prima de riesgo de las acciones?", ["La diferencia entre su rendimiento esperado y el de un instrumento casi sin riesgo", "Un seguro", "Una comisión", "Un impuesto"], 0, "La «paga» por el riesgo."],
    ["El mercado paga una prima extra por concentrarse en una sola acción.", ["Verdadero", "Falso"], 1, "Ese riesgo se puede eliminar diversificando."],
    ["No invertir tiene el riesgo de…", ["La inflación", "Ningún riesgo", "Quiebra de la empresa", "Comisiones altas"], 0, "Pierdes poder de compra."],
    ["Un rendimiento esperado de 11 % significa…", ["Que ganarás 11 % cada año", "Un promedio con mucha incertidumbre", "Una garantía del gobierno", "Que no puedes perder"], 1, "No es garantizado."]
  ],
  res: ["Más rendimiento esperado exige más riesgo.", "Esperado no es garantizado.", "La prima de riesgo es la paga por la incertidumbre, sin garantía futura.", "El riesgo específico no paga: diversifica.", "El horizonte cambia cómo se vive el riesgo."],
  g: ["riesgo", "rendimiento", "riesgo-mercado", "riesgo-especifico", "inflacion", "horizonte"], h: ["S7"] },

{ n: "12.2", t: "Tipos de riesgo", min: 40, e: true,
  sit: "Diego hace una lista de lo que podría salir mal con sus inversiones y descubre que no es solo «que baje la bolsa». Quiere clasificar todos los riesgos para saber cómo protegerse de cada uno.",
  obj: ["Identificar los principales tipos de riesgo de inversión.", "Relacionar cada riesgo con los instrumentos que más lo sufren.", "Proponer una medida de control para cada riesgo."],
  exp: `## Un mapa de riesgos

| Riesgo | Qué es | Instrumentos más expuestos | Cómo reducirlo |
|---|---|---|---|
| **De mercado** (sistemático) | Que todo el mercado caiga | Acciones, ETFs, FIBRAs | Horizonte largo, reparto adecuado con renta fija; no se elimina diversificando en acciones |
| **Específico** (de la empresa) | Que una empresa tenga problemas o quiebre | Acciones individuales, bonos corporativos | Diversificar entre muchas empresas |
| **De crédito** | Que un emisor no pague su deuda | Bonos corporativos, pagarés | Calidad crediticia, diversificar emisores, deuda gubernamental |
| **De tasa de interés** | Que suban las tasas y bajen los precios | Bonos de largo plazo, FIBRAs | Ajustar plazos al horizonte, escalonar vencimientos |
| **De inflación** | Que el rendimiento no alcance a la inflación | Efectivo, bonos de tasa fija | Udibonos, activos reales, acciones a largo plazo |
| **De liquidez** | No poder vender cuando lo necesitas, o hacerlo muy barato | Acciones poco bursátiles, fondos con liquidez limitada | Fondo de emergencia líquido, valores líquidos |
| **Cambiario** | Que el tipo de cambio reduzca tu rendimiento en pesos | Inversiones en dólares u otras monedas | Decidir un porcentaje por moneda, cobertura |
| **De contraparte** | Que la otra parte de un contrato no cumpla | Derivados fuera de bolsa, intermediarios no regulados | Intermediarios autorizados, contraparte central |
| **De concentración** | Depender de una sola empresa, sector o país | Carteras con pocos valores, acciones del empleador | Límites por posición y sector |
| **Operativo y de fraude** | Errores, hackeos, fraudes | Plataformas no autorizadas | Verificar, seguridad digital |
| **Regulatorio y fiscal** | Cambios de leyes o impuestos | Todos | Diversificar, revisar reglas vigentes |
| **De conducta** | Que tú tomes malas decisiones por emociones | Todos | Plan escrito, reglas, automatizar (módulo 14) |

## Riesgo de mercado y riesgo específico

Esta distinción es central:

- El **riesgo de mercado** (o sistemático) afecta a casi todas las acciones a la vez: recesiones, crisis financieras, pandemias, subidas fuertes de tasas. **No** se elimina con diversificación dentro de las acciones; se reduce combinando acciones con otros activos y teniendo un horizonte adecuado.
- El **riesgo específico** (o no sistemático) afecta a una empresa o sector: un fraude, la pérdida de un cliente, un producto fallido. **Sí** se reduce mucho diversificando entre muchas empresas.

## Los riesgos se combinan

Una sola inversión puede tener varios riesgos a la vez. Un bono corporativo en dólares de una empresa con problemas tiene riesgo de crédito, de tasa, cambiario y de liquidez al mismo tiempo. Un ETF del S&P 500 comprado en el SIC tiene riesgo de mercado y cambiario.

## El riesgo de conducta

Muchos estudios muestran que una parte importante de las pérdidas de los inversionistas individuales no viene de los mercados, sino de sus **decisiones**: comprar caro por euforia, vender barato por pánico, operar demasiado, concentrarse en lo que está de moda. Por eso el módulo 14 está dedicado a la psicología. El mejor instrumento no sirve si lo vendes en el peor momento.

## Para Diego

Diego revisa su situación:

- Su **fondo de emergencia** en CETES cortos y liquidez diaria lo protege del riesgo de liquidez y de tener que vender en mal momento.
- Sus **ETFs** amplios reducen el riesgo específico; el riesgo de mercado lo acepta porque su horizonte es largo.
- Su parte en **dólares** (ETF del SIC) agrega riesgo cambiario, pero también diversifica.
- Su **plan escrito** y sus aportaciones automáticas lo protegen del riesgo de conducta.`,
  clave: "Riesgos principales: **de mercado** (no se elimina diversificando en acciones), **específico** (se reduce diversificando), **de crédito**, **de tasa**, **de inflación**, **de liquidez**, **cambiario**, **de contraparte**, **de concentración**, **operativo y de fraude**, **regulatorio** y **de conducta**. Cada uno tiene una medida de control distinta.",
  mx: "En México conviene prestar atención especial al **riesgo cambiario** (el peso es muy sensible a las crisis globales), al **riesgo de concentración** (pocas emisoras pesan mucho en el IPC) y al **riesgo de liquidez** de las emisoras de baja bursatilidad. Revisa la bursatilidad en la BMV y la calidad crediticia de los emisores de deuda. {{v:2026|bmv}}",
  ej: { p: "Identifica los riesgos principales de tres inversiones ficticias de Diego: (a) CETES a 28 días; (b) ETF del S&P 500 en el SIC; (c) bono corporativo de Aerolíneas Colibrí a 5 años.",
    pasos: ["(a) CETES: riesgo de inflación (si la tasa es baja) y de reinversión; riesgo de crédito muy bajo.", "(b) ETF del SIC: riesgo de mercado y cambiario; riesgo específico bajo (muy diversificado).", "(c) Bono corporativo: riesgo de crédito alto (empresa muy endeudada), de tasa (plazo largo) y de liquidez.", "Medidas: (a) vigilar el rendimiento real; (b) horizonte largo y porcentaje en dólares definido; (c) limitar mucho su peso o preferir un fondo de deuda diversificado."],
    r: "Cada instrumento tiene su propio perfil de riesgos; la cartera debe combinarlos con intención." },
  real: { t: "El estudio anual «Quantitative Analysis of Investor Behavior» de la firma DALBAR ha reportado durante años que el inversionista promedio en fondos de Estados Unidos obtiene rendimientos menores que los propios fondos, en buena parte por entrar y salir en malos momentos; aunque su metodología ha sido debatida, ilustra el riesgo de conducta.", f: "DALBAR, «Quantitative Analysis of Investor Behavior»", u: "", v: "2024" },
  err: ["Pensar que el único riesgo es que baje la bolsa.", "Creer que diversificar entre acciones elimina el riesgo de mercado.", "Ignorar el riesgo de inflación del efectivo.", "Subestimar el riesgo de conducta."],
  act: { p: "Haz tu propio mapa de riesgos: lista tus inversiones (reales o imaginarias), marca los tres riesgos principales de cada una y escribe una medida de control para cada riesgo.", s: "Respuesta personal. Comprueba que hayas considerado al menos: mercado, específico, liquidez, inflación, cambiario y conducta, y que cada uno tenga una medida concreta (horizonte, diversificación, fondo de emergencia, Udibonos, porcentaje por moneda, plan escrito)." },
  q: [
    ["¿Qué riesgo no se elimina diversificando entre muchas acciones?", ["El de mercado", "El específico", "El de una sola empresa", "Ninguno"], 0, "Afecta a casi todas a la vez."],
    ["¿Qué riesgo sufren más los bonos de largo plazo?", ["De tasa de interés", "De dividendos", "De volumen", "Ninguno"], 0, "Su precio baja si suben las tasas."],
    ["El efectivo sin intereses está expuesto sobre todo al riesgo de…", ["Inflación", "Crédito", "Mercado", "Contraparte"], 0, "Pierde poder de compra."],
    ["El riesgo de conducta se refiere a…", ["Malas decisiones por emociones", "La conducta de la empresa", "Las multas de la CNBV", "El clima"], 0, "Comprar caro y vender barato."],
    ["¿Qué riesgo agrega un ETF del SIC para un mexicano?", ["Cambiario", "De crédito del gobierno", "Ninguno", "De dividendos garantizados"], 0, "Depende del tipo de cambio."]
  ],
  res: ["Hay muchos riesgos además de que baje la bolsa.", "Riesgo de mercado: no se elimina diversificando en acciones; específico: sí.", "Crédito, tasa, inflación, liquidez y tipo de cambio afectan a instrumentos distintos.", "Cada riesgo tiene su medida de control.", "El riesgo de conducta es uno de los más costosos."],
  g: ["riesgo", "riesgo-mercado", "riesgo-especifico", "riesgo-credito", "riesgo-cambiario", "liquidez", "inflacion", "contraparte"], h: ["S7"] },

{ n: "12.3", t: "Perfil de riesgo y horizonte", min: 40, e: true,
  sit: "Diego responde el cuestionario de perfil y sale «moderado». Su amigo de la misma edad sale «dinámico» y su tía de 60 años, «conservador». ¿De qué depende el perfil y cómo se traduce en una cartera?",
  obj: ["Distinguir tolerancia al riesgo, capacidad de riesgo y horizonte.", "Usar el cuestionario de perfil del curso.", "Relacionar el perfil con un reparto aproximado entre renta fija y renta variable."],
  exp: `## Tres ingredientes

El **perfil de riesgo** combina tres cosas distintas:

1. **Tolerancia al riesgo** (emocional): cuánta caída puedes soportar **sin perder el sueño ni vender en pánico**. Es psicológica.
2. **Capacidad de riesgo** (financiera): cuánta pérdida puedes soportar **sin que afecte tu vida**: tus gastos, tus deudas, tus dependientes, la estabilidad de tu ingreso, tu fondo de emergencia.
3. **Horizonte**: **cuándo** necesitarás el dinero.

Una persona puede tener mucha tolerancia emocional pero poca capacidad (por ejemplo, alguien valiente pero sin fondo de emergencia y con tres hijos), o al revés. **El perfil debe respetar el más bajo de los dos**: si tu capacidad es baja, no importa cuánta tolerancia tengas.

## El horizonte cambia todo

El horizonte es, quizá, el factor más importante:

- **Menos de 1 año**: el dinero no debería estar en acciones; una caída puede coincidir con tu fecha.
- **1 a 3 años**: principalmente deuda de corto y mediano plazo.
- **3 a 7 años**: combinación, con más renta fija cuanto más cerca esté la meta.
- **Más de 7–10 años**: se puede asumir más renta variable, porque hay tiempo para recuperarse de caídas.

Una misma persona puede tener **varios horizontes** para metas distintas: el fondo de emergencia (ya), un viaje (1 año), un enganche (4 años) y el retiro (30 años). Cada meta tiene su propio «perfil».

## El cuestionario del curso

La herramienta **Cuestionario de perfil de riesgo** tiene 10 preguntas sobre horizonte, fondo de emergencia, deudas, reacción ante caídas, estabilidad del ingreso, experiencia, preferencias, peso de la inversión en tu patrimonio, dependientes y efecto de una pérdida en tu vida. Da un perfil **conservador**, **moderado** o **dinámico**, y si no tienes fondo de emergencia o necesitas el dinero en menos de un año, te clasifica como conservador. Es **orientativo**: una institución autorizada debe aplicarte su propio cuestionario.

## Del perfil a un reparto orientativo

Como referencia educativa (no recomendación), estos repartos ilustran cómo cambia la proporción entre renta fija y variable:

| Perfil | Renta fija y liquidez | Renta variable | Caída que podría ver en un año muy malo (aprox.) |
|---|---|---|---|
| Conservador | 70–90 % | 10–30 % | −5 % a −10 % |
| Moderado | 40–60 % | 40–60 % | −15 % a −25 % |
| Dinámico | 10–30 % | 70–90 % | −30 % a −40 % |

Las caídas son aproximaciones basadas en episodios históricos como 2008; podrían ser mayores. La pregunta clave es: **¿podrías ver esa caída en tu estado de cuenta sin vender?** Si la respuesta es no, tu reparto es demasiado agresivo, aunque el cuestionario diga otra cosa.

## Reglas sencillas que verás

Existen reglas como «tener en renta fija un porcentaje igual a tu edad» (a los 30 años, 30 % en renta fija). Son puntos de partida muy simplificados; las Siefores generacionales de las Afores aplican una idea parecida al ir reduciendo el riesgo con la edad (lección 3.2).

## El perfil cambia

Tu perfil no es fijo: cambia con tu edad, tu ingreso, tu familia, tus metas y tu experiencia. Revísalo al menos una vez al año y después de cambios importantes en tu vida (un hijo, un cambio de trabajo, una herencia).

## Para Diego

Diego, de 24 años, tiene ingreso estable, fondo de emergencia de 3 meses, ninguna deuda cara y un horizonte de más de 30 años para su retiro, pero poca experiencia y algo de nervios ante las caídas. Sale **moderado**. Para su meta de retiro podría tener una proporción alta de renta variable; para su meta de un enganche en 4 años, mucho menos. Decide empezar con un reparto moderado y aumentarlo gradualmente cuando compruebe, en una caída real, que puede mantenerse firme.`,
  clave: "El **perfil de riesgo** combina **tolerancia** (emocional), **capacidad** (financiera) y **horizonte**; manda el más bajo de los dos primeros. Cada meta tiene su horizonte. Un reparto orientativo: conservador 10–30 % en renta variable, moderado 40–60 %, dinámico 70–90 %. La prueba: ¿podrías ver la caída de un año malo sin vender? Revisa tu perfil cada año.",
  mx: "Las casas de bolsa y bancos en México deben evaluar tu **perfil de inversión** antes de darte servicios asesorados. Las **Siefores generacionales** de las Afores ajustan el riesgo según la edad. El cuestionario del curso es orientativo y no sustituye al de una institución autorizada. {{v:2026|cnbv}}",
  ej: { p: "La tía de Diego tiene 60 años, se retira en 5 años, no tiene deudas y su pensión cubrirá la mitad de sus gastos. Quiere invertir $500,000.",
    pasos: ["Horizonte: empezará a usar el dinero en 5 años y lo seguirá usando 20 años más.", "Capacidad: necesita parte del dinero para completar sus gastos; una caída grande justo al retirarse sería muy dañina.", "Tolerancia: se pone nerviosa con las caídas.", "Perfil: conservador a moderado; por ejemplo, 70 % en renta fija escalonada (CETES, Bonos M, Udibonos) y 30 % en renta variable diversificada (ejemplo educativo)."],
    r: "Un reparto conservador-moderado protege lo que necesitará pronto y deja una parte para crecer durante su retiro." },
  real: { t: "Desde diciembre de 2019 las Afores operan con Siefores generacionales que reducen gradualmente la exposición a activos de mayor riesgo conforme el trabajador se acerca a la edad de retiro, siguiendo una «senda de inversión» definida por la regulación de la CONSAR.", f: "CONSAR, Siefores generacionales", u: "https://www.gob.mx/consar", v: "2019" },
  err: ["Elegir el perfil solo por lo valiente que te sientes.", "Usar un solo perfil para metas con horizontes distintos.", "Inflar las respuestas del cuestionario.", "No revisar el perfil después de cambios en tu vida."],
  act: { p: "Responde el Cuestionario de perfil del curso. Luego escribe tus metas con su horizonte y, para cada una, si encaja más con un reparto conservador, moderado o dinámico.", s: "Respuesta personal. Comprueba que las metas de menos de 3 años no tengan mucha renta variable y que la de retiro, si es lejana, sí pueda tenerla. Si el cuestionario te sale dinámico pero tu capacidad es baja (sin fondo de emergencia, con deudas), ajusta hacia abajo." },
  q: [
    ["¿Qué tres elementos forman el perfil de riesgo?", ["Tolerancia, capacidad y horizonte", "Edad, sexo y estado", "Banco, broker y app", "Precio, volumen y PER"], 0, "Emocional, financiero y temporal."],
    ["Si tu tolerancia es alta pero tu capacidad baja, ¿cuál manda?", ["La capacidad (la más baja)", "La tolerancia", "Ninguna", "El cuestionario siempre"], 0, "Protege tu vida financiera."],
    ["Para dinero que necesitarás en 6 meses, las acciones son…", ["Poco adecuadas", "Ideales", "Obligatorias", "Sin riesgo"], 0, "Una caída puede coincidir con tu fecha."],
    ["Una persona puede tener distintos horizontes para distintas metas.", ["Verdadero", "Falso"], 0, "Cada meta tiene su perfil."],
    ["¿Cuál es la prueba práctica de un reparto?", ["¿Podrías ver la caída de un año malo sin vender?", "¿Rindió más el año pasado?", "¿Lo usa un influencer?", "¿Tiene muchos ETFs?"], 0, "Si no, es demasiado agresivo."]
  ],
  res: ["El perfil combina tolerancia, capacidad y horizonte.", "Manda el más bajo entre tolerancia y capacidad.", "Cada meta tiene su horizonte y su reparto.", "Prueba tu reparto imaginando la caída de un año malo.", "Revisa tu perfil al cambiar tu vida."],
  g: ["perfil-riesgo", "horizonte", "asignacion-activos", "siefore", "renta-fija", "renta-variable"], h: ["perfil"] },

{ n: "12.4", t: "Primero, el fondo de emergencia", min: 30, e: true,
  sit: "Diego conoce a alguien que invirtió todo su ahorro en acciones; tres meses después lo despidieron, el mercado había caído 20 % y tuvo que vender con pérdida para pagar la renta. Diego no quiere que le pase eso.",
  obj: ["Explicar por qué el fondo de emergencia va antes de invertir en bolsa.", "Calcular el monto adecuado del fondo de emergencia.", "Elegir dónde guardarlo y cómo construirlo."],
  exp: `## Para qué sirve

Un **fondo de emergencia** es un ahorro **disponible de inmediato** para cubrir imprevistos: perder el empleo, una enfermedad, una reparación urgente. Su función principal en la inversión es **proteger tus inversiones de largo plazo**: si tienes un colchón, no tendrás que vender tus acciones en el peor momento para pagar una emergencia.

El caso del conocido de Diego es exactamente lo que el fondo evita: emergencia + mercado en caída = vender barato y convertir una pérdida temporal en permanente (lección 6.10).

## ¿Cuánto?

La regla general es tener entre **3 y 6 meses de gastos esenciales** (no de ingresos):

- **Gastos esenciales**: renta o hipoteca, comida, servicios, transporte, seguros, pagos mínimos de deudas.
- **3 meses**: si tienes ingreso estable, no tienes dependientes y podrías conseguir trabajo rápido.
- **6 meses o más**: si tu ingreso es variable (comisiones, trabajo independiente), tienes dependientes, trabajas en un sector inestable o tienes problemas de salud.

Ejemplo: si tus gastos esenciales son $12,000 al mes, tu fondo debería estar entre **$36,000 y $72,000**.

## ¿Dónde guardarlo?

El fondo de emergencia debe ser:

1. **Líquido**: disponible en uno o dos días como máximo.
2. **Seguro**: con riesgo de pérdida muy bajo.
3. **Separado**: en una cuenta distinta de tu cuenta de gastos, para no usarlo sin querer.

Opciones habituales en México: **CETES de corto plazo** (por ejemplo, en Cetesdirecto, escalonados con un instrumento de liquidez diaria, lección 11.6), **fondos de deuda de liquidez diaria** o **cuentas bancarias** con rendimiento y protección del IPAB hasta el límite vigente. No en acciones, ni en FIBRAs, ni en bonos de largo plazo, ni en criptoactivos.

## ¿Y el rendimiento?

El fondo de emergencia **no** está para rendir mucho, sino para estar **disponible**. Aun así, conviene que al menos rinda algo cercano a la inflación para no perder mucho poder de compra. Muchas personas cometen el error de dejarlo en una cuenta sin intereses o, al revés, de invertirlo en algo riesgoso «para que rinda más».

## Cómo construirlo

1. Calcula tus **gastos esenciales** mensuales.
2. Fija una **meta** (por ejemplo, 3 meses para empezar).
3. Programa un **ahorro automático** cada quincena.
4. Usa ingresos extraordinarios (aguinaldo, bonos) para acelerar.
5. Cuando lo uses, **repónlo** antes de seguir invirtiendo en largo plazo.

## ¿Invertir mientras lo construyes?

Una práctica común es: primero un fondo mínimo (por ejemplo, 1 mes), después pagar deudas caras (tarjetas), luego completar el fondo de 3 a 6 meses, y entonces invertir en largo plazo. Si tu empleador ofrece aportaciones complementarias a tu ahorro para el retiro, conviene aprovecharlas desde el inicio, porque son dinero adicional.

## Deudas caras primero

Las tarjetas de crédito y préstamos personales pueden cobrar tasas muy superiores a lo que razonablemente esperarías ganar en la bolsa. Pagar una deuda al 50 % anual es, en la práctica, una «inversión» con rendimiento garantizado de 50 %. Antes de invertir en bolsa, conviene liquidar las deudas caras.

## Para Diego

Sus gastos esenciales son de $5,000 al mes. Su meta inicial: 3 meses = $15,000, que ya tiene en Cetesdirecto (lección 11.6). Como es joven, sin dependientes y con empleo estable, 3 meses le parece razonable, pero planea llegar a 4 o 5 meses con su aguinaldo.`,
  clave: "El **fondo de emergencia** (3 a 6 meses de **gastos esenciales**) protege tus inversiones: evita vender en mal momento. Debe ser **líquido, seguro y separado** (CETES cortos, fondos de liquidez diaria, cuentas con rendimiento), nunca en acciones ni activos volátiles. Construirlo y **pagar deudas caras** va antes de invertir a largo plazo.",
  mx: "En México puedes construir tu fondo de emergencia en **Cetesdirecto** (CETES cortos y liquidez diaria), en fondos de deuda de liquidez diaria o en cuentas bancarias con rendimiento. El **IPAB** protege los depósitos bancarios hasta un límite (consúltalo), no las inversiones en valores. {{v:2026|ipab}}",
  ej: { p: "Una persona tiene gastos esenciales de $14,000 al mes, ingreso por comisiones (variable) y un hijo. Tiene $20,000 ahorrados y una tarjeta con $8,000 de deuda al 45 % anual.",
    pasos: ["Por ingreso variable y dependiente, su meta debería acercarse a 6 meses: 6 × 14,000 = $84,000.", "Prioridad 1: un fondo mínimo de 1 mes ($14,000) en un instrumento líquido.", "Prioridad 2: pagar la tarjeta con los $6,000 restantes y con su ahorro de los siguientes meses (rendimiento «garantizado» de 45 %).", "Prioridad 3: completar el fondo hasta 6 meses antes de invertir en bolsa a largo plazo."],
    r: "Su orden: fondo mínimo, pagar la deuda cara, completar 6 meses de gastos y luego invertir." },
  real: { t: "Las encuestas de capacidades financieras en México (como la ENIF del INEGI y la CNBV) muestran que una parte importante de la población no podría cubrir sus gastos durante un mes o más si perdiera su principal fuente de ingresos, lo que la deja muy expuesta ante emergencias.", f: "INEGI y CNBV, Encuesta Nacional de Inclusión Financiera", u: "https://www.inegi.org.mx/programas/enif/", v: "2021" },
  err: ["Invertir en bolsa sin tener fondo de emergencia.", "Guardar el fondo de emergencia en acciones o criptoactivos.", "Calcularlo con el ingreso en lugar de los gastos esenciales.", "Invertir mientras se pagan tarjetas a tasas altas."],
  act: { p: "Calcula tus gastos esenciales mensuales y tu meta de fondo de emergencia (3 y 6 meses). Decide dónde lo guardarías y cuánto ahorrarías por quincena para completarlo en 12 meses.", s: "Respuesta personal. Ejemplo: gastos esenciales $9,000 → meta de 3 meses $27,000; para juntarlo en 12 meses hay que ahorrar $27,000 ÷ 24 = $1,125 por quincena, en CETES cortos o un fondo de liquidez diaria." },
  q: [
    ["¿Cuál es la función principal del fondo de emergencia en la inversión?", ["Rendir mucho", "Evitar vender inversiones en mal momento", "Pagar impuestos", "Especular"], 1, "Protege tu inversión de largo plazo."],
    ["¿Con qué se calcula el fondo de emergencia?", ["Gastos esenciales mensuales", "Ingreso bruto anual", "Valor de la casa", "Dividendos"], 0, "3 a 6 meses de gastos esenciales."],
    ["Las acciones son un buen lugar para el fondo de emergencia.", ["Verdadero", "Falso"], 1, "Debe ser líquido y seguro."],
    { t: "num", p: "Gastos esenciales de $11,000 al mes. ¿Fondo de emergencia de 4 meses?", r: 44000, u: "$", tol: 0.001, e: "11,000 × 4 = $44,000." },
    ["Antes de invertir en bolsa conviene pagar…", ["Las deudas caras como tarjetas de crédito", "Las hipotecas a tasa baja de golpe", "Nada", "Los impuestos del próximo año"], 0, "Su tasa supera lo que razonablemente ganarías."]
  ],
  res: ["El fondo de emergencia protege tus inversiones de ventas forzadas.", "Meta: 3 a 6 meses de gastos esenciales.", "Debe ser líquido, seguro y separado.", "Pagar deudas caras va antes de invertir.", "Si lo usas, repónlo primero."],
  g: ["fondo-emergencia", "liquidez", "cete", "cetesdirecto", "ipab"], h: ["C10", "perfil"] },

{ n: "12.5", t: "Diversificación", min: 45, e: true,
  sit: "Diego corre el simulador de diversificación: con una sola empresa, 1 de cada 10 escenarios pierde más de la mitad en 10 años; con 30 empresas, casi ninguno. «¿Por qué tanta diferencia?», se pregunta.",
  obj: ["Explicar cómo la diversificación reduce el riesgo específico.", "Interpretar la correlación entre activos.", "Diversificar por empresas, sectores, países, activos y tiempo."],
  exp: `## La única comida gratis

Se atribuye a Harry Markowitz, Premio Nobel por la teoría moderna de carteras (1952), la idea de que **la diversificación es la única «comida gratis» en las finanzas**: permite **reducir el riesgo sin reducir el rendimiento esperado**. ¿Cómo es posible?

Si tienes una sola empresa, tu resultado depende de su suerte: puede triplicarse o quebrar. Si tienes 30 empresas, algunas irán muy bien, otras mal y algunas quebrarán, pero el **promedio** se parece mucho más al del mercado. Los extremos se compensan. El rendimiento esperado del promedio es el promedio de los rendimientos esperados, pero su **dispersión** es mucho menor.

## Lo que muestra el simulador

En el simulador **S7**, con supuestos ficticios (mercado con 7 % de rendimiento y 16 % de volatilidad, riesgo propio de cada empresa de 30 % y 1 % de probabilidad anual de quiebra), al pasar de 1 a 30 empresas:

- El **caso típico** (mediana) mejora un poco.
- El **peor 5 %** de los escenarios mejora muchísimo.
- La **probabilidad de perder más de la mitad** cae drásticamente.
- Pero **no desaparece** la posibilidad de años malos: el riesgo de mercado sigue ahí.

## Cuántas acciones hacen falta

Varios estudios académicos clásicos (por ejemplo, Statman, 1987) encontraron que con unas **20 a 30 acciones** de distintos sectores se elimina la mayor parte del riesgo específico, aunque estudios más recientes sugieren que hacen falta más en mercados actuales. Un **ETF de índice amplio**, con cientos o miles de empresas, logra esa diversificación con una sola compra.

## La correlación

La **correlación** mide qué tanto se mueven juntos dos activos, de −1 a +1:

- **+1**: se mueven exactamente igual. Combinarlos no diversifica.
- **0**: no tienen relación. Combinarlos diversifica bastante.
- **−1**: se mueven en direcciones opuestas. Combinarlos reduce mucho el riesgo.

En la práctica, la mayoría de las acciones tienen correlación positiva entre sí (todas sufren en las crisis). Los bonos de gobierno de buena calidad muchas veces han tenido correlación baja o negativa con las acciones en las crisis (aunque no siempre: en 2022 bajaron ambos). El dólar, para un mexicano, suele subir cuando caen las acciones locales.

Un punto incómodo: **en las crisis, las correlaciones entre acciones tienden a subir**: todo cae junto. Por eso diversificar solo entre acciones no basta para protegerse de una crisis general.

## Dimensiones de la diversificación

1. **Por empresas**: muchas, no pocas.
2. **Por sectores**: no todo en bancos o en tecnología.
3. **Por países y monedas**: México pesa menos de 1 % del mercado mundial (lección 1.7); invertir solo en México es concentrarse.
4. **Por tipos de activos**: acciones, renta fija, liquidez, quizá bienes raíces.
5. **En el tiempo**: invertir poco a poco, con aportaciones periódicas (lección 12.8).
6. **Tu capital humano**: si trabajas en una industria, no concentres tus inversiones en esa misma industria.

## La falsa diversificación

- Tener **10 fondos** que invierten en las mismas acciones grandes no es estar diversificado.
- Tener **20 acciones del mismo sector** tampoco.
- Tener muchos **criptoactivos** distintos que se mueven igual, tampoco.

Revisa qué hay **dentro** de tus fondos y ETFs.

## El costo de diversificar

Diversificar significa que **nunca tendrás el mejor resultado posible** (el de la mejor acción del año), pero tampoco el peor. Muchas personas sienten «envidia» de quien concentró todo en una acción que se multiplicó. Esa historia oculta a los muchos que concentraron en acciones que se hundieron (sesgo de supervivencia).`,
  clave: "La **diversificación** reduce el **riesgo específico** sin reducir el rendimiento esperado: los extremos se compensan. Con 20–30 acciones de sectores distintos (o un ETF amplio) se elimina gran parte. La **correlación** (−1 a +1) indica cuánto se mueven juntos los activos; en las crisis tiende a subir. Diversifica por empresas, sectores, países, activos, tiempo y lejos de tu propio empleo.",
  mx: "Diversificar en México implica considerar que el **IPC** está concentrado en pocas emisoras y que el mercado local pesa menos de 1 % del mundial. Puedes diversificar con **ETFs** locales y del **SIC**, fondos de inversión, deuda gubernamental y, si es el caso, FIBRAs. Revisa siempre qué contiene cada fondo o ETF. {{v:2026|bmv}}",
  ej: { p: "Diego compara dos carteras ficticias de $100,000: A, toda en Volta Energía; B, repartida en partes iguales entre 10 empresas de la Bolsa Escuela de distintos sectores. Un año, Volta cae 60 % y las otras 9 suben en promedio 8 %.",
    pasos: ["A: 100,000 × 0.40 = $40,000 (−60 %).", "B: Volta pesa $10,000 → queda en $4,000.", "Las otras 9 ($90,000) suben 8 % → $97,200.", "B total: 4,000 + 97,200 = $101,200 (+1.2 %)."],
    r: "La misma caída de Volta destruye la cartera A (−60 %) y casi no afecta a la B (+1.2 %)." },
  real: { t: "Harry Markowitz publicó «Portfolio Selection» en el Journal of Finance en 1952, mostrando matemáticamente cómo la combinación de activos con correlaciones menores a 1 reduce el riesgo de una cartera; recibió el Premio Nobel de Economía en 1990.", f: "Markowitz, H. (1952). «Portfolio Selection», Journal of Finance, 7(1)", u: "", v: "1952" },
  err: ["Creer que tener muchos fondos parecidos es diversificar.", "Invertir solo en México o solo en un sector.", "Pensar que la diversificación elimina las caídas del mercado.", "Concentrar inversiones en la industria donde trabajas."],
  act: { p: "En el simulador S7, simula 10 años con 1, 5, 15 y 30 empresas. Anota para cada caso el peor 5 % y la probabilidad de perder más de la mitad. ¿Dónde está la mayor mejora?", s: "La mayor mejora aparece al pasar de 1 a 5 y de 5 a 15 empresas; de 15 a 30 la mejora es menor. La probabilidad de perder más de la mitad cae de forma drástica, pero los años malos del mercado siguen apareciendo." },
  q: [
    ["¿Qué reduce principalmente la diversificación?", ["El riesgo específico", "El riesgo de mercado", "Las comisiones", "Los impuestos"], 0, "El de cada empresa."],
    ["Una correlación de +1 entre dos activos significa…", ["Que se mueven igual y combinarlos no diversifica", "Que se mueven opuesto", "Que no tienen relación", "Que son bonos"], 0, "No reduce el riesgo."],
    ["En las crisis, las correlaciones entre acciones tienden a…", ["Subir", "Bajar", "Desaparecer", "Ser negativas"], 0, "Todo cae junto."],
    ["Tener 10 fondos que invierten en las mismas acciones es estar bien diversificado.", ["Verdadero", "Falso"], 1, "Es falsa diversificación."],
    ["¿Cuántas acciones de distintos sectores eliminan gran parte del riesgo específico según estudios clásicos?", ["1 o 2", "Entre 20 y 30", "500 exactas", "Ninguna cantidad"], 1, "Un ETF amplio lo logra con una sola compra."]
  ],
  res: ["Diversificar reduce el riesgo específico sin bajar el rendimiento esperado.", "Con 20–30 acciones de sectores distintos o un ETF amplio se elimina gran parte.", "La correlación mide cuánto se mueven juntos los activos.", "Diversifica por empresas, sectores, países, activos y tiempo.", "Cuidado con la falsa diversificación."],
  g: ["diversificacion", "correlacion", "riesgo-especifico", "riesgo-mercado", "etf", "cartera"], h: ["S7"] }
], []);
