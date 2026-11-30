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

No hay atajos: si quiere el rendimiento esperado de las acciones, debe aceptar sus caídas; si quiere seguridad, debe aceptar un rendimiento menor. Lo que sí puede hacer es **combinar** ambos según sus metas y su horizonte, y **evitar los riesgos que no pagan**, como concentrarse en una sola empresa.

## El riesgo de no alcanzar tu meta

Para una persona, el riesgo más importante a veces no es la volatilidad, sino **no alcanzar su meta**. Si Diego quiere tener cierto patrimonio para su retiro y solo invierte en CETES, quizá nunca sufra una caída, pero corre el riesgo de que su dinero no crezca lo suficiente. Si invierte todo en acciones y las necesita justo en una crisis, corre el riesgo contrario. La asignación correcta es la que equilibra ambos riesgos según su horizonte.

## Comparar riesgo con riesgo

Cuando alguien te muestre una inversión que rindió mucho, pregunta qué riesgo tomó para lograrlo. Un fondo que ganó 25 % con apalancamiento y concentración no es comparable con un ETF diversificado que ganó 15 %. Hay medidas que ajustan el rendimiento por el riesgo, como la **razón de Sharpe** (rendimiento extra sobre la tasa sin riesgo dividido entre la volatilidad), que permiten comparaciones más justas. No necesitas calcularlas siempre, pero sí recordar la idea: el rendimiento sin el riesgo es solo la mitad de la historia.`,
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
- Su **plan escrito** y sus aportaciones automáticas lo protegen del riesgo de conducta.

## Riesgos que no se ven en la volatilidad

Algunos riesgos no aparecen en las gráficas hasta que es tarde: el riesgo de crédito de un bono que parecía estable, el riesgo de liquidez de un fondo que de pronto limita los retiros, el riesgo de fraude de una plataforma que mostraba números perfectos. Una inversión que «nunca baja» puede estar escondiendo uno de estos riesgos. Desconfía especialmente de rendimientos altos con volatilidad casi nula.

## Prioriza

No puedes controlar todos los riesgos al mismo tiempo, ni hace falta. Para la mayoría de las personas, los más importantes son: no tener fondo de emergencia (liquidez), concentrarse en pocas inversiones (específico), dejar demasiado tiempo el dinero sin invertir (inflación), caer en fraudes y tomar decisiones emocionales (conducta). Cubrir bien esos cinco ya te pone por delante de muchos inversionistas.

## Revisa tu mapa una vez al año

Aprovecha tu revisión anual para recorrer la tabla de riesgos y preguntarte, para cada uno, si cambió algo: nuevas deudas, nuevos productos, un cambio de trabajo o una parte mayor en dólares. Los riesgos cambian con tu vida.

Un mapa actualizado vale más que mil predicciones sobre el mercado.`,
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

Diego, de 24 años, tiene ingreso estable, fondo de emergencia de 3 meses, ninguna deuda cara y un horizonte de más de 30 años para su retiro, pero poca experiencia y algo de nervios ante las caídas. Sale **moderado**. Para su meta de retiro podría tener una proporción alta de renta variable; para su meta de un enganche en 4 años, mucho menos. Decide empezar con un reparto moderado y aumentarlo gradualmente cuando compruebe, en una caída real, que puede mantenerse firme.

## Cuando el cuestionario y la realidad no coinciden

Muchas personas responden un cuestionario de perfil en un mercado tranquilo y se describen como tolerantes al riesgo; cuando llega la primera caída fuerte, descubren que no lo eran. Por eso los profesionales recomiendan **empezar un poco más conservador** de lo que indica el cuestionario y aumentar el riesgo gradualmente después de haber vivido una caída real sin vender. Tu comportamiento en una crisis es la mejor medida de tu tolerancia.

## El perfil de la pareja o la familia

Si compartes metas financieras con otra persona, conviene que ambos entiendan y acepten el perfil de la cartera común. Muchos conflictos financieros en las familias vienen de que una persona está cómoda con el riesgo y la otra no. Hablarlo antes de invertir evita decisiones apresuradas en las crisis.

## Un ejemplo

Si el cuestionario te sale «dinámico» pero nunca has vivido una caída de 30 %, podrías empezar con un reparto moderado durante un par de años y subir gradualmente la proporción en acciones si compruebas que te mantienes firme en las caídas.`,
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

Sus gastos esenciales son de $5,000 al mes. Su meta inicial: 3 meses = $15,000, que ya tiene en Cetesdirecto (lección 11.6). Como es joven, sin dependientes y con empleo estable, 3 meses le parece razonable, pero planea llegar a 4 o 5 meses con su aguinaldo.

## Dónde no guardar el fondo de emergencia

Algunos lugares tentadores pero inadecuados: una cuenta de inversión en acciones «porque igual la puedo vender rápido» (sí, pero quizá con pérdida), criptoactivos (muy volátiles), una tanda (no siempre está disponible cuando la necesitas) o en efectivo en casa (riesgo de robo y pierde frente a la inflación). El fondo debe estar disponible y conservar su valor en pesos.

## El fondo de emergencia también tiene un costo de oportunidad

Tener varios meses de gastos en instrumentos de bajo rendimiento significa renunciar a un rendimiento mayor en ese dinero. Ese es el «precio del seguro». Y como cualquier seguro, parece innecesario hasta el día en que lo usas. Quienes han tenido que vender inversiones en plena caída por no tener colchón saben que vale la pena.

## Revisarlo cada año

Tus gastos cambian con el tiempo: una mudanza, un hijo, un auto. Revisa tu meta de fondo de emergencia al menos una vez al año y ajústala. Si lo usaste, la prioridad número uno es reponerlo antes de seguir invirtiendo a largo plazo.

## Un caso común

Muchas personas usan la tarjeta de crédito como «fondo de emergencia». Es una mala idea: las tasas son altas y una emergencia larga puede convertirse en una deuda difícil de pagar. Un fondo propio, aunque sea pequeño al principio, es mucho mejor.

Empieza con poco: incluso un mes de gastos ahorrado cambia la forma en que enfrentas un imprevisto y te da tranquilidad para invertir el resto.

El colchón primero, siempre.

Después, invierte con calma.`,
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

Diversificar significa que **nunca tendrás el mejor resultado posible** (el de la mejor acción del año), pero tampoco el peor. Muchas personas sienten «envidia» de quien concentró todo en una acción que se multiplicó. Esa historia oculta a los muchos que concentraron en acciones que se hundieron (sesgo de supervivencia).

## Diversificar en el tiempo y en la vida

La diversificación también tiene una dimensión personal. Tu **capital humano** (tu capacidad de generar ingresos con tu trabajo) es, para muchas personas jóvenes, su activo más grande. Si trabajas en un banco, tu sueldo ya depende del sector financiero; concentrar además tus inversiones en acciones de bancos aumenta el riesgo de que todo te vaya mal al mismo tiempo. Lo mismo para quien trabaja en una empresa que cotiza y tiene muchas acciones de ella.

## Cómo revisar tu diversificación

Un ejercicio sencillo: suma todo lo que tienes por país, por sector y por empresa, incluyendo lo que hay dentro de tus fondos y ETFs (sus sitios publican sus principales posiciones). Si una sola empresa, un solo sector o un solo país pesa mucho más de lo que pensabas, quizá debas ajustar. Muchas personas descubren que tienen mucho más concentrado de lo que creían.

## Diversificar no es complicar

Para la mayoría, unos pocos ETFs amplios (uno de México, uno global) más deuda gubernamental logran una diversificación excelente. No hace falta tener decenas de productos: hace falta que los que tengas cubran bien el mercado y no se repitan.

Revisa también qué hay dentro de cada ETF: los nombres pueden ser distintos y las empresas, las mismas.

Menos productos, mejor elegidos, suele ser la mejor receta.`,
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
  g: ["diversificacion", "correlacion", "riesgo-especifico", "riesgo-mercado", "etf", "cartera"], h: ["S7"] },
{ n: "12.6", t: "Asignación de activos", min: 45,
  sit: "Diego ya entiende riesgo, perfil y diversificación. Ahora debe decidir algo concreto: ¿qué porcentaje de su dinero de largo plazo va a acciones mexicanas, acciones internacionales, renta fija y liquidez?",
  obj: ["Explicar qué es la asignación de activos y por qué es una de las decisiones más importantes.", "Conocer carteras modelo educativas para distintos perfiles.", "Construir una asignación propia y documentarla."],
  exp: `## La decisión más importante

La **asignación de activos** es el reparto de tu dinero entre grandes clases de activos: renta variable (acciones), renta fija (bonos, CETES), liquidez y, en su caso, otros activos (bienes raíces a través de FIBRAs). Estudios clásicos sobre fondos de pensiones (Brinson, Hood y Beebower, 1986) encontraron que la asignación de activos explica la mayor parte de la **variación** de los rendimientos de una cartera a lo largo del tiempo, más que la selección de valores concretos o el momento de compra. En otras palabras: decidir **cuánto** en acciones y **cuánto** en bonos importa más que elegir la «mejor» acción.

## Carteras modelo educativas

Estas carteras son **ejemplos educativos**, no recomendaciones. Muestran cómo podrían combinarse las piezas para tres perfiles:

| Componente | Conservadora | Moderada | Dinámica |
|---|---|---|---|
| Liquidez y CETES cortos | 20 % | 10 % | 5 % |
| Deuda gubernamental de mediano y largo plazo (incluye Udibonos) | 50 % | 35 % | 15 % |
| Acciones mexicanas (ETF del IPC o fondo indexado) | 10 % | 20 % | 25 % |
| Acciones internacionales (ETF global o del S&P 500 vía SIC) | 15 % | 30 % | 50 % |
| FIBRAs u otros | 5 % | 5 % | 5 % |
| **Total renta variable (aprox.)** | **≈ 30 %** | **≈ 55 %** | **≈ 80 %** |

Observa varias ideas:

- La renta variable se reparte entre **México y el extranjero**, para no depender de un solo país (lección 12.5).
- La renta fija se escalona entre **corto y largo plazo** y se protege en parte contra la **inflación** (Udibonos).
- Hay una parte en **liquidez** para oportunidades o imprevistos, además del fondo de emergencia (que va aparte).

## Construir la tuya: pasos

1. **Separa por metas**: fondo de emergencia, metas de corto plazo y largo plazo tienen asignaciones distintas (lección 12.3).
2. **Elige el porcentaje de renta variable** para tu meta de largo plazo según tu perfil y la prueba de la caída: ¿podrías soportar ver tu cartera caer 30 % en un año malo?
3. **Reparte la renta variable** entre México y el extranjero, considerando el riesgo cambiario y que tus gastos son en pesos.
4. **Reparte la renta fija** entre plazos e instrumentos.
5. **Elige vehículos baratos y diversificados** (ETFs, fondos indexados, Cetesdirecto) para cada pieza.
6. **Escribe tu asignación** en tu plan (herramienta «Mi plan de inversión») con los porcentajes objetivo y las bandas de rebalanceo (lección 12.7).

## Simple es mejor

Una cartera de tres o cuatro piezas bien elegidas suele ser suficiente para la mayoría: por ejemplo, un ETF global de acciones, un ETF o fondo de acciones mexicanas, CETES o deuda gubernamental y, si se desea, Udibonos. Más piezas no significan más diversificación si se repiten (lección 12.5), y sí significan más trabajo y más costos.

## Asignación y edad

Con el paso de los años, muchas personas reducen gradualmente su porcentaje en renta variable para que una caída grande cerca de su retiro no las afecte tanto. Es la lógica de las Siefores generacionales (lección 3.2). No hay una fórmula única: lo importante es que el reparto siga coincidiendo con tu horizonte y tu capacidad de riesgo.

## Lo que no hace la asignación

No elimina el riesgo, no garantiza rendimientos y no te dice qué pasará el próximo año. Lo que sí hace es darte un **mapa**: sabes qué tienes, por qué lo tienes y cuánto podrías perder en un año malo. Ese mapa es lo que te permite mantener el rumbo en las tormentas.

## La asignación de Diego

Para su meta de retiro, Diego elige una asignación **moderada con inclinación dinámica**: 65 % en renta variable (25 % ETF del IPC, 40 % ETF global vía SIC), 30 % en deuda gubernamental (15 % CETES escalonados, 15 % Udibonos a través de Cetesdirecto) y 5 % en una FIBRA diversificada. La escribe en su plan con la fecha y la razón de cada porcentaje.

## Cartera y emociones

La mejor asignación no es la que rinde más en una hoja de cálculo, sino la que puedes **mantener** durante años, incluso en las crisis. Una cartera muy agresiva que abandonas en la primera caída rinde peor que una moderada que mantienes. Por eso la asignación debe combinar lo que dicen los números con lo que sabes de ti mismo.

## Revisar sin cambiar a cada rato

Una vez definida, la asignación se revisa una vez al año o cuando cambia tu vida, no cada vez que hay una noticia. Cambiar la asignación por las noticias es una forma disfrazada de intentar adivinar el mercado.

Elige con calma y con honestidad.

Tu asignación es tuya: no la copies de nadie.`,
  clave: "La **asignación de activos** (cuánto en renta variable, renta fija, liquidez y otros) explica la mayor parte de la variación de los rendimientos de una cartera. Elige el porcentaje de renta variable según perfil y horizonte, repártelo entre **México y el extranjero**, escalona la renta fija, usa **vehículos baratos y diversificados** y escribe tus porcentajes objetivo. Simple suele ser mejor.",
  mx: "Para construir una asignación desde México puedes combinar **ETFs locales** (por ejemplo, del IPC), **ETFs del SIC** (acciones internacionales), **valores gubernamentales** en Cetesdirecto o con una casa de bolsa (CETES, Bonos M, Udibonos) y, si lo deseas, **FIBRAs**. Las carteras del curso son ejemplos educativos, no recomendaciones. {{v:2026|cetesdirecto}}",
  ej: { p: "Diego aplica su asignación (25 % ETF del IPC, 40 % ETF global, 15 % CETES, 15 % Udibonos, 5 % FIBRA) a $60,000.",
    pasos: ["ETF del IPC: 60,000 × 25 % = $15,000.", "ETF global: 60,000 × 40 % = $24,000.", "CETES: 60,000 × 15 % = $9,000; Udibonos: $9,000.", "FIBRA: 60,000 × 5 % = $3,000.", "Renta variable total: 15,000 + 24,000 = $39,000 (65 %)."],
    r: "Reparto: $15,000 + $24,000 en acciones, $18,000 en deuda gubernamental y $3,000 en FIBRA." },
  real: { t: "Brinson, Hood y Beebower (1986), en un estudio sobre 91 grandes fondos de pensiones de Estados Unidos, encontraron que la política de asignación de activos explicaba en promedio más del 90 % de la variación de los rendimientos trimestrales de los fondos a lo largo del tiempo.", f: "Brinson, G., Hood, L. y Beebower, G. (1986). «Determinants of Portfolio Performance», Financial Analysts Journal", u: "", v: "1986" },
  err: ["Dedicar horas a elegir acciones sin decidir la asignación.", "Tener toda la renta variable en México.", "Construir carteras con demasiadas piezas que se repiten.", "No escribir los porcentajes objetivo."],
  act: { p: "Usa la herramienta «Mi plan de inversión» y escribe tu asignación objetivo para tu meta de largo plazo: porcentajes de liquidez, deuda, acciones mexicanas, acciones internacionales y otros. Explica en una frase cada porcentaje.", s: "Respuesta personal. Comprueba que: (1) el total sume 100 %; (2) el porcentaje de renta variable sea coherente con tu perfil y la prueba de la caída; (3) no todo esté en México; (4) uses vehículos diversificados y baratos." },
  q: [
    ["¿Qué es la asignación de activos?", ["El reparto entre grandes clases de activos", "Elegir la mejor acción", "Comprar en el mejor momento", "Pagar comisiones"], 0, "Cuánto en acciones, bonos, liquidez…"],
    ["Según estudios clásicos, ¿qué explica la mayor parte de la variación de los rendimientos de una cartera?", ["La asignación de activos", "El día de la semana", "La app usada", "El color del logo"], 0, "Brinson, Hood y Beebower (1986)."],
    ["¿Por qué repartir la renta variable entre México y el extranjero?", ["Para no depender de un solo país", "Para pagar menos IVA", "Porque es obligatorio", "No tiene sentido"], 0, "México pesa menos de 1 % del mundo."],
    ["Más piezas en una cartera siempre significan más diversificación.", ["Verdadero", "Falso"], 1, "Si se repiten, no."],
    { t: "num", p: "Con $80,000 y una asignación de 55 % en renta variable, ¿cuánto va a renta variable?", r: 44000, u: "$", tol: 0.001, e: "80,000 × 0.55 = $44,000." }
  ],
  res: ["La asignación de activos es una de las decisiones más importantes.", "Elige renta variable según perfil y horizonte.", "Reparte entre México y el extranjero, y escalona la renta fija.", "Usa vehículos baratos y diversificados; simple es mejor.", "Escribe tus porcentajes objetivo en tu plan."],
  g: ["asignacion-activos", "renta-variable", "renta-fija", "diversificacion", "etf", "udibono"], h: ["plan", "S7"] },

{ n: "12.7", t: "Rebalanceo", min: 40, e: true,
  sit: "Diego empezó con 65 % en acciones y 35 % en renta fija y liquidez. Después de un gran año para las acciones, su app muestra 74 % y 26 %. ¿Debe hacer algo?",
  obj: ["Explicar qué es el rebalanceo y por qué controla el riesgo.", "Calcular los ajustes para volver a la asignación objetivo.", "Elegir un método de rebalanceo: por calendario, por bandas o con aportaciones."],
  exp: `## Las carteras se desvían solas

Con el tiempo, los activos que más suben ganan peso en tu cartera y los que bajan lo pierden. Si no haces nada, tu cartera va cambiando de perfil sin que lo decidas: después de años buenos para las acciones, terminas con más riesgo del que querías; después de años malos, con menos.

El **rebalanceo** consiste en **regresar periódicamente a tu asignación objetivo**: vender un poco de lo que subió y comprar de lo que bajó, o usar las nuevas aportaciones para comprar lo que quedó por debajo.

## Por qué sirve

1. **Controla el riesgo**: mantiene la cartera en el perfil que elegiste.
2. **Disciplina contraria a la emoción**: te obliga a vender algo caro y comprar algo barato, lo contrario de lo que suele dictar el instinto.
3. **No requiere predecir**: no necesitas saber qué subirá; solo sigues la regla.

El rebalanceo **no busca aumentar el rendimiento** (a veces lo aumenta un poco, a veces lo reduce); su objetivo principal es **mantener el riesgo bajo control**.

## El caso de Diego

Cartera de $100,000, objetivo 65 % / 35 %. Tras un año, vale $110,000: acciones $81,400 (74 %) y renta fija $28,600 (26 %).

- Meta de acciones: 110,000 × 65 % = $71,500 → **vender** 81,400 − 71,500 = **$9,900**.
- Meta de renta fija: 110,000 × 35 % = $38,500 → **comprar** 38,500 − 28,600 = **$9,900**.

Con la calculadora **C14** puedes hacer este cálculo con tres activos y una aportación nueva.

## Métodos

| Método | Cómo funciona | Ventajas | Desventajas |
|---|---|---|---|
| **Por calendario** | Una vez al año (o cada semestre), en una fecha fija | Sencillo, poco tiempo | Puede rebalancear aunque la desviación sea mínima |
| **Por bandas** | Solo cuando un activo se desvía más de cierto margen (por ejemplo, ±5 puntos) | Actúa solo cuando hace falta | Requiere revisar más seguido |
| **Con aportaciones** | Dirigir las nuevas aportaciones a lo que está por debajo del objetivo | Evita vender (menos comisiones e impuestos) | Funciona si las aportaciones son grandes respecto a la cartera |
| **Combinado** | Revisión anual con bandas, priorizando las aportaciones | Equilibrado | — |

Muchos inversionistas usan un método combinado: revisan una vez al año y solo rebalancean si algún activo se desvió más de 5 puntos, usando primero las aportaciones nuevas.

## Costos e impuestos

Vender para rebalancear genera **comisiones**, **IVA** y, si hay ganancia, **ISR** (lección 6.6). Por eso conviene:

- Rebalancear con **aportaciones nuevas** cuando sea posible.
- No rebalancear por desviaciones pequeñas.
- Considerar los costos antes de cada venta.

## El rebalanceo en las crisis

El momento en que el rebalanceo es más difícil emocionalmente es en una crisis: tu regla te dice que **compres acciones** cuando todo el mundo está vendiendo. Quienes lo hicieron en marzo de 2009 o en marzo de 2020 compraron cerca de los mínimos. No es garantía de nada (las caídas pueden seguir), pero una regla escrita de antemano ayuda a actuar con disciplina cuando el miedo dice lo contrario.

## Para Diego

Diego escribe en su plan: «Revisaré mi cartera cada enero. Si las acciones se desvían más de 5 puntos de 65 %, rebalancearé, primero con mis aportaciones y, si no alcanza, vendiendo». Este año la desviación fue de 9 puntos, así que rebalancea: decide usar sus aportaciones de los próximos meses para comprar renta fija y vender solo una parte de acciones.

## Rebalanceo y bandas: un ejemplo

Con una asignación de 65 % en acciones y bandas de ±5 puntos, Diego solo rebalancea si las acciones bajan de 60 % o suben de 70 %. Si en enero están en 67 %, no hace nada. Si están en 74 %, rebalancea hasta 65 %. Así evita operaciones innecesarias y actúa cuando la desviación es significativa.

## Automatizar el rebalanceo

Algunos fondos balanceados y servicios de gestión rebalancean automáticamente. Para quien maneja su propia cartera, la forma más sencilla de «automatizar» es dirigir cada aportación mensual al activo que esté más por debajo de su objetivo. Con el tiempo, eso mantiene la cartera cerca de su asignación sin vender casi nunca.

## El rebalanceo como antídoto emocional

Cuando todos hablan de lo bien que van las acciones, el rebalanceo te pide vender un poco; cuando todos tienen miedo, te pide comprar. Es incómodo, y justamente por eso funciona: convierte una regla fría en una defensa contra la euforia y el pánico.

Escribe tu regla en tu plan y cúmplela aunque las noticias del momento te sugieran lo contrario.

## En resumen

Rebalancear es mantener el riesgo que elegiste, con una regla sencilla y costos bajos.

Revisa, ajusta si hace falta y sigue con tu vida: no hace falta mirar la cartera todos los días.`,
  clave: "El **rebalanceo** regresa la cartera a su **asignación objetivo**: vende un poco de lo que subió y compra de lo que bajó, o dirige las **aportaciones** a lo que está por debajo. Controla el **riesgo** y da disciplina contra las emociones. Métodos: **calendario**, **bandas** (por ejemplo ±5 puntos) o **con aportaciones**. Considera comisiones e impuestos.",
  mx: "En México, vender para rebalancear genera comisión con **IVA** y, si hay ganancia en bolsa, **ISR** según la regla vigente. Por eso conviene rebalancear con aportaciones nuevas cuando sea posible. Las Afores rebalancean sus Siefores dentro de los límites de su régimen de inversión. {{v:2026|sat}}",
  ej: { p: "Cartera con objetivo 60 % acciones, 30 % renta fija y 10 % liquidez. Hoy: acciones $54,000, renta fija $34,000, liquidez $12,000. Diego aportará $10,000 nuevos.",
    pasos: ["Total con aportación: 54,000 + 34,000 + 12,000 + 10,000 = $110,000.", "Metas: acciones 66,000; renta fija 33,000; liquidez 11,000.", "Ajustes: acciones +12,000; renta fija −1,000; liquidez −1,000.", "Con los $10,000 nuevos más $1,000 de renta fija y $1,000 de liquidez, compra $12,000 de acciones; prácticamente sin vender acciones."],
    r: "Usando la aportación, Diego rebalancea comprando $12,000 en acciones y moviendo solo $2,000 de los otros activos." },
  real: { t: "Vanguard ha publicado estudios sobre rebalanceo («Best practices for portfolio rebalancing») que concluyen que su principal beneficio es controlar el riesgo, y que revisar con una frecuencia anual o semestral y bandas de alrededor de 5 puntos ofrece un equilibrio razonable entre control de riesgo y costos.", f: "Vanguard Research, «Best practices for portfolio rebalancing»", u: "https://corporate.vanguard.com", v: "2022" },
  err: ["No rebalancear nunca y terminar con un riesgo que no elegiste.", "Rebalancear por desviaciones mínimas y pagar costos innecesarios.", "Abandonar la regla en una crisis.", "Ignorar los impuestos de las ventas."],
  act: { p: "Con la calculadora C14: cartera de acciones $70,000, renta fija $20,000, efectivo $10,000; objetivo 60/30/10; sin aportación. ¿Cuánto compras o vendes de cada uno?", s: "Total $100,000. Metas: 60,000 / 30,000 / 10,000. Ajustes: vender $10,000 de acciones, comprar $10,000 de renta fija, efectivo sin cambio." },
  q: [
    ["¿Qué es el rebalanceo?", ["Regresar la cartera a su asignación objetivo", "Comprar lo que más subió", "Vender todo en una caída", "Cambiar de broker"], 0, "Mantiene el riesgo elegido."],
    ["El objetivo principal del rebalanceo es…", ["Controlar el riesgo", "Garantizar más rendimiento", "Pagar menos impuestos siempre", "Predecir el mercado"], 0, "Aunque a veces mejore el rendimiento."],
    ["¿Qué método evita vender?", ["Rebalancear con aportaciones nuevas", "Por calendario siempre vendiendo", "No rebalancear", "Usar apalancamiento"], 0, "Menos comisiones e impuestos."],
    ["En una crisis, la regla de rebalanceo suele pedir…", ["Comprar acciones", "Vender todas las acciones", "No hacer nada nunca", "Comprar criptoactivos"], 0, "Lo contrario de lo que dicta el miedo."],
    { t: "num", p: "Cartera de $200,000 con objetivo 70 % acciones. Las acciones valen hoy $156,000. ¿Cuánto hay que vender para volver al objetivo?", r: 16000, u: "$", tol: 0.001, e: "Meta: 140,000; vender 156,000 − 140,000 = $16,000." }
  ],
  res: ["Las carteras se desvían con el tiempo.", "Rebalancear devuelve la asignación objetivo y controla el riesgo.", "Métodos: calendario, bandas y aportaciones.", "Considera comisiones e impuestos.", "Escribe tu regla y síguela, sobre todo en las crisis."],
  g: ["rebalanceo", "asignacion-activos", "comision", "isr"], h: ["C14", "plan"] },

{ n: "12.8", t: "Aportaciones periódicas o suma única", min: 40,
  sit: "Diego recibe un bono de $60,000 en diciembre. Duda: ¿lo invierte todo de una vez o lo reparte en 6 compras mensuales de $10,000? Un amigo le dice que «siempre conviene repartir». ¿Es cierto?",
  obj: ["Explicar el promedio de costo con aportaciones periódicas.", "Comparar aportaciones periódicas e inversión de suma única según la evidencia.", "Elegir un método según tu situación y tu psicología."],
  exp: `## Aportaciones periódicas

Invertir una **cantidad fija** cada cierto tiempo (por ejemplo, $1,000 al mes) tiene un efecto interesante llamado **promedio de costo**: cuando el precio está bajo, tu dinero compra **más** títulos; cuando está alto, compra **menos**. Por eso tu **costo promedio** termina **por debajo del precio promedio** del periodo.

Ejemplo con la calculadora **C15**: $1,000 al mes durante 6 meses a precios de $50, $40, $32, $38, $45 y $52:

- Títulos acumulados: ≈ 144.0.
- Invertido: $6,000.
- **Costo promedio**: ≈ **$41.66** por título.
- **Precio promedio**: ≈ $42.83.
- Valor al último precio ($52): ≈ $7,489 → **+24.8 %**.

Si hubiera invertido los $6,000 de golpe al inicio (a $50), tendría 120 títulos y valdrían $6,240 → +4 %. En **este** ejemplo, con una caída fuerte en medio, repartir fue mucho mejor.

## Pero la evidencia no es tan simple

Cuando ya **tienes** una suma disponible (como el bono de Diego), la comparación honesta es: invertirla toda hoy contra repartirla en varios meses. Un estudio de Vanguard (2012) analizó datos históricos de Estados Unidos, Reino Unido y Australia y encontró que la **suma única superó a las aportaciones repartidas en aproximadamente dos de cada tres periodos**. La razón es sencilla: como los mercados de acciones han subido más veces de las que han bajado, el dinero que espera en efectivo suele perderse parte de esa subida.

Pero en **un tercio** de los casos repartir fue mejor (como en el ejemplo con la caída), y repartir reduce el **arrepentimiento**: el riesgo de invertir todo justo antes de una caída.

## Dos situaciones distintas

| Situación | Lo que suele aplicar |
|---|---|
| **Ahorras de tu sueldo cada mes** | Las aportaciones periódicas no son una elección: es la forma natural de invertir lo que vas ahorrando. Automatizarlas es una de las mejores prácticas. |
| **Recibes una suma grande** (bono, herencia, venta de un bien) | Históricamente, invertirla de una vez ha ganado más a menudo; repartirla en pocos meses reduce el riesgo de arrepentimiento. Ambas son razonables si el destino y la asignación son correctos. |

## Cómo decidir con una suma grande

1. **Primero**: ¿está completo tu fondo de emergencia? ¿Tienes deudas caras? (lección 12.4).
2. **Asignación**: decide el reparto objetivo (lección 12.6). Una parte de la suma puede ir directamente a renta fija, que no tiene el mismo dilema.
3. **Psicología**: si invertir todo hoy y ver una caída de 20 % el mes siguiente te haría abandonar el plan, repartir en 3 a 6 meses puede ser mejor para ti, aunque estadísticamente rinda algo menos.
4. **Escribe el plan**: fechas y montos de cada compra, y síguelo sin intentar adivinar.

## Ventajas de las aportaciones automáticas

- Crean el **hábito** de invertir.
- Eliminan la tentación de **adivinar el momento** (lección 13.3).
- Aprovechan el promedio de costo en las caídas.
- Hacen que las caídas se vivan como **oportunidad** («este mes compro más barato») en lugar de amenaza.

Recuerda la lección 6.5: si tu intermediario cobra comisión mínima, ajusta la frecuencia (por ejemplo, mensual en lugar de semanal).

## Para Diego

Diego decide: su fondo de emergencia está completo y no tiene deudas caras. De los $60,000, invierte $20,000 de inmediato según su asignación (incluida la parte de renta fija) y los $40,000 restantes en 4 compras mensuales de $10,000. Además, mantiene su aportación automática de $2,000 al mes de su sueldo.

## Un plan escrito para la suma grande

Si decides repartir una suma grande, escribe el plan antes de empezar: «Invertiré $10,000 el día 5 de cada mes, durante 4 meses, según mi asignación, sin importar las noticias». El error más común es empezar a repartir y luego detenerse porque el mercado cayó («mejor espero a que baje más») o porque subió («ya se me fue»). El valor del método está en seguirlo.

## Aportar en las caídas

Para quien aporta todos los meses, las caídas del mercado tienen un lado positivo: cada aportación compra más títulos. Diego, a sus 24 años, aportará durante décadas; desde su punto de vista, una caída fuerte al inicio de su vida de inversionista no es una tragedia, sino una oportunidad de acumular más títulos a menor precio. Quien está cerca del retiro lo vive distinto, y por eso su asignación debe ser más conservadora.

## ¿Y si la suma es enorme?

Con herencias o ventas de bienes de montos muy grandes, además de estas ideas conviene buscar asesoría profesional, fiscal y patrimonial: las decisiones de asignación, impuestos y planeación sucesoria pueden tener efectos importantes que van más allá de este curso.

Lo importante, en todos los casos, es tener un plan y seguirlo con constancia.

Si dudas entre los dos métodos, recuerda que ambos son razonables: lo que no es razonable es quedarte años con el dinero parado esperando el momento perfecto.`,
  clave: "Con **aportaciones periódicas** de monto fijo compras más títulos cuando el precio baja: tu **costo promedio** queda por debajo del precio promedio. Si ya tienes una **suma grande**, históricamente invertirla **de una vez** ganó en unos **2 de cada 3** periodos (Vanguard), pero repartirla reduce el arrepentimiento. Elige según tu situación y psicología, y escribe el plan.",
  mx: "En México puedes automatizar aportaciones en **Cetesdirecto** (ahorro recurrente) y en muchas casas de bolsa (aportaciones programadas a fondos o, en algunos casos, ETFs). Considera la **comisión mínima** de tu intermediario al elegir la frecuencia. {{v:2026|cetesdirecto}}",
  ej: { p: "Diego invierte $1,000 mensuales en un ETF durante 4 meses con precios de $20, $16, $18 y $22.",
    pasos: ["Títulos: 1,000/20 + 1,000/16 + 1,000/18 + 1,000/22 = 50 + 62.5 + 55.56 + 45.45 ≈ 213.5.", "Costo promedio: 4,000 ÷ 213.5 ≈ $18.73.", "Precio promedio: (20 + 16 + 18 + 22) ÷ 4 = $19.00.", "Valor final: 213.5 × 22 ≈ $4,697 → +17.4 %."],
    r: "Costo promedio ≈ $18.73, menor que el precio promedio ($19.00); valor final ≈ $4,697 (+17.4 %)." },
  real: { t: "Vanguard (2012), en el estudio «Dollar-cost averaging just means taking risk later», encontró que en datos históricos de Estados Unidos, Reino Unido y Australia invertir una suma de una vez superó a repartirla en 12 meses en alrededor de dos tercios de los periodos analizados.", f: "Vanguard Research (2012), «Dollar-cost averaging just means taking risk later»", u: "https://corporate.vanguard.com", v: "2012" },
  err: ["Creer que repartir siempre es mejor que invertir de una vez.", "Dejar una suma grande en efectivo indefinidamente esperando el «momento».", "Hacer aportaciones muy pequeñas con comisión mínima alta.", "No automatizar las aportaciones del sueldo."],
  act: { p: "Con la calculadora C15, compara $500 mensuales durante 6 meses en dos escenarios de precios: (a) 30, 32, 34, 36, 38, 40; (b) 40, 34, 28, 30, 35, 40. ¿En cuál el promedio de costo ayudó más?", s: "(a) Precios siempre subiendo: el costo promedio (≈ $34.6) queda un poco por debajo del promedio ($35), pero invertir todo al inicio a $30 habría sido mejor. (b) Con una caída en medio: el costo promedio (≈ $33.9) queda por debajo del precio promedio ($34.5) y el resultado final supera a haber invertido todo a $40." },
  q: [
    ["¿Qué es el promedio de costo?", ["Invertir una cantidad fija periódicamente, comprando más títulos cuando el precio baja", "Comprar todo de una vez", "Vender en cada caída", "Un tipo de bono"], 0, "Tu costo promedio queda debajo del precio promedio."],
    ["Según el estudio de Vanguard, con una suma ya disponible, invertir de una vez ganó…", ["En unos dos de cada tres periodos", "Siempre", "Nunca", "La mitad exacta"], 0, "Porque el mercado ha subido más veces de las que ha bajado."],
    ["Repartir una suma grande en varios meses puede reducir el arrepentimiento.", ["Verdadero", "Falso"], 0, "Aunque estadísticamente rinda algo menos."],
    ["Para quien ahorra de su sueldo, las aportaciones periódicas…", ["Son la forma natural de invertir", "Están prohibidas", "Siempre son peores", "No sirven"], 0, "Automatizarlas es buena práctica."],
    { t: "num", p: "Inviertes $600 en dos meses a precios de $30 y $20 ($300 cada mes). ¿Costo promedio por título?", r: 24, u: "$", tol: 0.001, e: "Títulos: 10 + 15 = 25; 600 ÷ 25 = $24." }
  ],
  res: ["Las aportaciones de monto fijo compran más títulos cuando el precio baja.", "El costo promedio queda por debajo del precio promedio.", "Con una suma grande, invertir de una vez ganó más a menudo históricamente.", "Repartir reduce el arrepentimiento: elige según tu psicología.", "Automatiza tus aportaciones del sueldo."],
  g: ["costo-promedio", "interes-compuesto", "market-timing", "comision"], h: ["C15", "C2"] },

{ n: "12.9", t: "Tamaño de posición y stop", min: 40,
  sit: "Diego quiere comprar acciones de una empresa individual que analizó, además de sus ETFs. Se pregunta: ¿cuánto dinero debería poner? ¿Todo lo que tiene para acciones individuales o solo una parte? ¿Y dónde saldría si se equivoca?",
  obj: ["Definir límites de concentración por empresa y por sector.", "Calcular el tamaño de posición según el riesgo máximo aceptado.", "Elegir criterios de salida: stop técnico o criterio fundamental."],
  exp: `## Primero, límites de concentración

Antes de calcular cuántas acciones comprar, conviene fijar **límites**:

- **Por empresa**: por ejemplo, ninguna acción individual mayor a **5 %** de la cartera total.
- **Por sector**: por ejemplo, ningún sector mayor a 20–25 %.
- **Acciones individuales en total**: por ejemplo, no más de 20 % de la cartera; el resto en ETFs y fondos diversificados.

Estos números son ejemplos; lo importante es que tengas **algún** límite escrito. Así, si una empresa quiebra, tu cartera sufre, pero no se destruye (lección 12.5).

## El tamaño según el riesgo

Una técnica muy usada es decidir **cuánto estás dispuesto a perder** en una idea si sale mal (por ejemplo, **1 %** de tu cartera) y, con eso y tu precio de salida, calcular cuántas acciones comprar:

acciones = (capital × riesgo %) ÷ (precio de entrada − precio de salida)

Ejemplo con la calculadora **C13**: capital $50,000, riesgo 1 % ($500), entrada $40, stop $36.

- Riesgo por acción: 40 − 36 = $4.
- Acciones: 500 ÷ 4 = **125** acciones ($5,000, que es 10 % del capital).
- Si el límite por empresa es 5 % ($2,500), manda el más restrictivo: **62** acciones ($2,480), arriesgando unos $248.

La idea clave: **el tamaño de tu posición depende de qué tan lejos está tu salida**. Si tu stop está lejos, compras menos; si está cerca, puedes comprar más (respetando los límites).

## Criterios de salida

Hay dos grandes enfoques, y conviene decidir **antes** de comprar cuál usarás:

1. **Stop de precio** (técnico): vender si el precio cierra por debajo de cierto nivel (lección 4.6). Ventaja: limita la pérdida en condiciones normales. Desventajas: huecos de precio y que el ruido te saque de una buena empresa.
2. **Criterio fundamental**: vender si cambia la **tesis**: márgenes que caen dos trimestres seguidos, deuda que se dispara, pérdida del foso, fraude, o si el precio supera mucho tu valor estimado. Ventaja: no te saca por ruido. Desventaja: puede tardar en reaccionar y la pérdida puede ser grande, por eso el **tamaño** debe ser pequeño.

Muchos inversionistas de largo plazo usan el criterio fundamental con posiciones pequeñas; muchos operadores de corto plazo usan stops de precio.

## El riesgo de la cartera completa

Si tienes 10 acciones individuales y en cada una arriesgas 1 %, en el peor caso (si todas tocaran su stop a la vez, algo posible en una crisis) perderías alrededor de 10 % de la cartera, sin contar huecos. Piensa en el riesgo **total**, no solo en el de cada idea.

## La regla de no promediar a la baja sin razón

Una tentación frecuente es comprar más de una acción que bajó «para bajar el costo promedio». Puede tener sentido si tu tesis fundamental sigue intacta y respetas tus límites, pero es peligroso si lo haces solo para no aceptar el error. Antes de comprar más, pregúntate: ¿la compraría hoy si no la tuviera? (lección 6.1).

## ETFs y tamaño

Para tus ETFs diversificados, el «tamaño de posición» lo define tu **asignación de activos** (lección 12.6), no un stop: un ETF de índice amplio no necesita una salida por precio, porque su riesgo específico es muy bajo y tu horizonte es largo. El tamaño de posición y los stops son herramientas para la parte de **acciones individuales** o de operaciones de corto plazo.

## Para Diego

Su cartera es de $60,000. Límite: 5 % por empresa ($3,000) y 15 % en acciones individuales en total ($9,000). Para Tortas del Bajío (ficticia) usa un criterio fundamental de salida y un tamaño de $3,000. Sabe que, si la empresa tuviera un problema grave, podría perder buena parte de esos $3,000, pero eso sería el 5 % de su cartera, no su futuro.

## Llevar la cuenta de las posiciones

Una tabla sencilla con cada posición, su peso en la cartera, su criterio de salida y su riesgo máximo te permite ver de un vistazo si estás respetando tus límites. Actualízala cuando compres o vendas y cuando hagas tu revisión anual. Si una posición creció tanto que supera tu límite por empresa, es momento de considerar reducirla, aunque te haya ido muy bien con ella.

## Las ganancias también concentran

Un efecto que sorprende a muchos: una acción que sube mucho termina pesando demasiado en la cartera. Quien empezó con 5 % en una empresa que se triplicó puede tener ahora 13 % o más. Reducir esa posición no significa que la empresa sea mala, sino que tu riesgo se concentró. Es la misma lógica del rebalanceo, aplicada a cada posición.

## Fin del módulo

Con este módulo tienes las piezas para construir una cartera: entiendes el riesgo, tu perfil, tu fondo de emergencia, la diversificación, la asignación, el rebalanceo, las aportaciones y el tamaño de cada posición. En el módulo 13 verás los errores más comunes que arruinan buenos planes.`,
  clave: "Fija **límites de concentración** (por empresa, sector y total en acciones individuales). Calcula el **tamaño de posición**: acciones = (capital × riesgo %) ÷ (entrada − salida); respeta el límite más restrictivo. Decide **antes** tu criterio de salida: **stop de precio** o **criterio fundamental**. Piensa en el riesgo total de la cartera. Los ETFs amplios se dimensionan con la asignación, no con stops.",
  mx: "Si compras acciones individuales de la BMV o BIVA, considera también la **liquidez** de cada emisora (lección 5.2), los **huecos** que pueden afectar a los stops, las posibles **suspensiones** y las comisiones con IVA de cada operación. Usa la calculadora **C13** con tus propios datos.",
  ej: { p: "Cartera de $120,000; riesgo máximo 1 % por idea; límite por empresa 4 %. Diego quiere comprar una acción a $18 con stop en $16.20.",
    pasos: ["Riesgo máximo: 120,000 × 1 % = $1,200.", "Riesgo por acción: 18 − 16.20 = $1.80 → 1,200 ÷ 1.80 ≈ 666 acciones ($11,988).", "Límite por empresa: 120,000 × 4 % = $4,800 → 4,800 ÷ 18 ≈ 266 acciones.", "Compra 266 acciones ($4,788), arriesgando 266 × 1.80 ≈ $479 si se activa el stop (sin huecos)."],
    r: "Compra 266 acciones: el límite por empresa manda y el riesgo real queda en ≈ $479 (0.4 % de la cartera)." },
  real: { t: "La idea de limitar la pérdida por operación a un porcentaje pequeño del capital (frecuentemente 1 % o 2 %) es una regla clásica de gestión del riesgo en la literatura de inversión y especulación, difundida por autores como Van K. Tharp y Alexander Elder; su objetivo es que una racha de pérdidas no destruya la cuenta.", f: "Elder, A. (2002). «Come Into My Trading Room»; Tharp, V. K. (1998). «Trade Your Way to Financial Freedom»", u: "", v: "2002" },
  err: ["Comprar acciones individuales sin límite de concentración.", "Decidir la salida después de que el precio ya cayó.", "Promediar a la baja solo para no aceptar un error.", "Olvidar el riesgo total de todas las posiciones juntas."],
  act: { p: "Con la calculadora C13: capital $40,000, riesgo 1.5 %, entrada $55, stop $50. ¿Cuántas acciones compras? Si tu límite por empresa es 5 %, ¿cuál manda?", s: "Riesgo máximo $600; riesgo por acción $5 → 120 acciones ($6,600 = 16.5 % del capital). Límite de 5 % = $2,000 → 36 acciones ($1,980). Manda el límite por empresa: 36 acciones, arriesgando unos $180." },
  q: [
    ["¿Para qué sirve un límite de concentración por empresa?", ["Para que una sola empresa no destruya tu cartera", "Para pagar menos impuestos", "Para ganar más seguro", "No sirve"], 0, "Limita el daño de un problema individual."],
    { t: "num", p: "Capital $30,000, riesgo 2 %, entrada $25, stop $22. ¿Cuántas acciones según el riesgo?", r: 200, u: "acciones", tol: 0.001, e: "600 ÷ 3 = 200 acciones." },
    ["Si el cálculo por riesgo da más acciones que el límite por empresa, ¿cuál se usa?", ["El más restrictivo", "El que dé más acciones", "Ninguno", "El promedio"], 0, "Siempre el más conservador."],
    ["Un criterio de salida fundamental se basa en…", ["Cambios en la tesis del negocio", "Cada movimiento del precio", "La opinión de redes", "El color de la vela"], 0, "Márgenes, deuda, foso, fraude o sobrevaloración."],
    ["Un ETF de índice amplio necesita un stop de precio muy cercano.", ["Verdadero", "Falso"], 1, "Su tamaño lo define la asignación de activos."]
  ],
  res: ["Fija límites por empresa, sector y acciones individuales.", "Tamaño = (capital × riesgo %) ÷ (entrada − salida).", "Respeta el límite más restrictivo.", "Decide antes si saldrás por precio o por tesis fundamental.", "Piensa en el riesgo total de la cartera."],
  g: ["tamano-posicion", "orden-stop", "diversificacion", "cartera", "costo-promedio"], h: ["C13"] }
], [
  ["A más rendimiento esperado…", ["Más riesgo", "Menos riesgo", "Ningún riesgo", "Riesgo garantizado"], 0, "No hay comida gratis, salvo la diversificación."],
  ["El rendimiento esperado de las acciones es…", ["Un promedio con incertidumbre", "Una garantía", "Igual al de los CETES", "Siempre negativo"], 0, "Esperado no es garantizado."],
  ["¿Qué riesgo se reduce diversificando entre muchas acciones?", ["El específico", "El de mercado", "El de inflación del efectivo", "Ninguno"], 0, "El de cada empresa."],
  ["El mercado paga una prima por concentrarse en una sola acción.", ["Verdadero", "Falso"], 1, "Es un riesgo que no paga."],
  ["¿Qué riesgo afecta más al efectivo sin intereses?", ["Inflación", "Crédito", "Contraparte", "Mercado"], 0, "Pierde poder de compra."],
  ["El riesgo de conducta se refiere a…", ["Decisiones emocionales del inversionista", "Multas", "Clima", "Inflación"], 0, "Comprar caro y vender barato."],
  ["El perfil de riesgo combina…", ["Tolerancia, capacidad y horizonte", "Edad y estatura", "Banco y app", "PER y ROE"], 0, "Emocional, financiero y temporal."],
  ["Si tu tolerancia es alta pero tu capacidad baja, manda…", ["La capacidad", "La tolerancia", "El cuestionario", "Nadie"], 0, "La más baja."],
  ["Para dinero que necesitarás en 6 meses, las acciones son…", ["Poco adecuadas", "Ideales", "Obligatorias", "Sin riesgo"], 0, "Una caída puede coincidir con tu fecha."],
  { t: "num", p: "Gastos esenciales de $13,000 al mes. ¿Fondo de emergencia de 6 meses?", r: 78000, u: "$", tol: 0.001, e: "13,000 × 6 = $78,000." },
  ["El fondo de emergencia debe ser…", ["Líquido, seguro y separado", "Invertido en acciones", "En criptoactivos", "En una FIBRA"], 0, "Para usarlo sin vender en mal momento."],
  ["Antes de invertir en bolsa conviene…", ["Pagar las deudas caras", "Pedir un préstamo", "Usar la tarjeta", "Nada"], 0, "Su tasa supera lo que ganarías."],
  ["La diversificación permite…", ["Reducir el riesgo sin reducir el rendimiento esperado", "Eliminar todo riesgo", "Garantizar ganancias", "Evitar impuestos"], 0, "La «comida gratis»."],
  ["Una correlación cercana a +1 entre dos activos significa que…", ["Se mueven casi igual", "Se mueven opuesto", "No tienen relación", "Son bonos"], 0, "Combinarlos diversifica poco."],
  ["En las crisis, las correlaciones entre acciones tienden a…", ["Subir", "Bajar", "Ser cero", "Ser negativas"], 0, "Todo cae junto."],
  ["La asignación de activos es…", ["El reparto entre grandes clases de activos", "Elegir la mejor acción", "Pagar comisiones", "Una orden stop"], 0, "Una de las decisiones más importantes."],
  { t: "num", p: "Con $50,000 y 40 % en renta fija, ¿cuánto va a renta fija?", r: 20000, u: "$", tol: 0.001, e: "50,000 × 0.40 = $20,000." },
  ["Más fondos que invierten en lo mismo significan…", ["Falsa diversificación", "Más diversificación", "Menos riesgo siempre", "Menos costos"], 0, "Se repiten las mismas acciones."],
  ["El rebalanceo sirve principalmente para…", ["Controlar el riesgo", "Garantizar más rendimiento", "Evitar impuestos", "Predecir"], 0, "Volver a la asignación objetivo."],
  { t: "num", p: "Objetivo 50 % acciones en una cartera de $90,000. Las acciones valen $54,000. ¿Cuánto vender para rebalancear?", r: 9000, u: "$", tol: 0.001, e: "Meta 45,000; 54,000 − 45,000 = $9,000." },
  ["¿Qué método de rebalanceo evita vender?", ["Usar aportaciones nuevas", "Vender cada mes", "No rebalancear", "Apalancarse"], 0, "Menos costos."],
  ["Con una suma grande ya disponible, históricamente invertir de una vez…", ["Ganó en unos 2 de cada 3 periodos", "Nunca ganó", "Siempre ganó", "Empató"], 0, "Estudio de Vanguard (2012)."],
  { t: "num", p: "Inviertes $400 a $40 y $400 a $20. ¿Costo promedio por título?", r: 26.67, u: "$", tol: 0.01, e: "Títulos: 10 + 20 = 30; 800 ÷ 30 ≈ $26.67." },
  { t: "num", p: "Capital $60,000, riesgo 1 %, entrada $30 y stop $27. ¿Acciones según el riesgo?", r: 200, u: "acciones", tol: 0.001, e: "600 ÷ 3 = 200." },
  ["Si el tamaño por riesgo supera tu límite por empresa…", ["Usas el límite más restrictivo", "Ignoras el límite", "Compras el doble", "No compras nunca"], 0, "Siempre el más conservador."]
]);
