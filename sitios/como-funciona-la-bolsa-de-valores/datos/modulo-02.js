// M2. Acciones y bonos
registrarModulo("M2", [
{ n: "2.1", t: "Qué es una acción", min: 40, e: true,
  sit: "Diego compra 10 acciones de Tortas del Bajío (empresa ficticia) a $42 cada una. Su hermana le pregunta: «¿O sea que ya eres dueño de una tortería?». Diego no sabe qué contestar. ¿De qué es dueño exactamente?",
  obj: ["Explicar qué es una acción y qué significa ser accionista.", "Calcular qué porcentaje de una empresa representa un número de acciones.", "Identificar las dos formas en que una acción puede dar ganancias y los riesgos que implica."],
  exp: `## Una parte de la propiedad

Una **acción** es una parte del **capital social** de una empresa. Cuando una empresa se constituye, sus dueños aportan dinero y, a cambio, reciben acciones que representan su parte de la propiedad. Si una empresa tiene 100 acciones y tú tienes 10, eres dueño del 10 %. Si tiene 800 millones de acciones, como nuestra ficticia Tortas del Bajío, y tú tienes 10, eres dueño de una fracción diminuta: 10 ÷ 800,000,000 = 0.00000125 %.

Así que la respuesta para la hermana de Diego es: **sí, Diego es dueño, pero de una parte minúscula de toda la empresa**, no de una tortería en particular. No puede entrar a una sucursal y llevarse tortas gratis, ni decidir el menú. Lo que sí tiene son derechos proporcionales a su participación, que veremos en la lección 2.3.

## Responsabilidad limitada

Una característica muy importante de las acciones de las sociedades anónimas es la **responsabilidad limitada**: como accionista, lo máximo que puedes perder es lo que pagaste por tus acciones. Si la empresa quiebra y debe mucho dinero, los acreedores no pueden cobrarle a Diego con su casa o su sueldo. Su pérdida máxima son los $420 que invirtió (más las comisiones). Esta protección es una de las razones por las que tanta gente puede invertir en empresas sin poner en riesgo todo su patrimonio.

## Acciones de empresas que cotizan y que no cotizan

Todas las sociedades anónimas tienen acciones, incluso una pequeña empresa familiar. La diferencia es que las de una empresa privada no se pueden comprar fácilmente: tendrías que negociar con los dueños. Las de una **empresa que cotiza en bolsa** (en México, una **sociedad anónima bursátil**, por eso llevan «S.A.B.» en su nombre) se compran y venden todos los días en la BMV o BIVA, a un precio público.

## Cómo puede ganar dinero un accionista

Hay dos formas principales:

1. **Dividendos**: cuando la empresa gana dinero, la asamblea de accionistas puede decidir repartir una parte de las utilidades entre los accionistas. Si Tortas del Bajío reparte $1.20 por acción al año, Diego recibe 10 × $1.20 = $12 antes de impuestos.
2. **Plusvalía** (ganancia de capital): si el precio de la acción sube, Diego puede venderla más cara de lo que la compró. Si la vende a $50, gana (50 − 42) × 10 = $80 antes de comisiones e impuestos.

¿Por qué subiría el precio? A largo plazo, el precio de una acción tiende a seguir a las **utilidades** de la empresa: si la empresa gana cada vez más, cada acción representa una parte de un negocio más valioso. A corto plazo, en cambio, el precio se mueve por muchas otras razones: noticias, tasas de interés, expectativas, modas y emociones.

## Cómo puede perder dinero un accionista

- **Baja el precio**: si la empresa gana menos de lo esperado, tiene problemas o simplemente el mercado se vuelve pesimista, el precio puede caer, y si Diego vende en ese momento, pierde.
- **No hay dividendos**: la empresa no está obligada a repartir dividendos; puede reducirlos o suspenderlos.
- **Quiebra**: si la empresa quiebra, primero se paga a trabajadores, al fisco, a bancos y a tenedores de bonos. Los accionistas son los **últimos en cobrar**, y casi siempre no reciben nada. Las acciones pueden valer cero.

## Acciones contra bonos: dueño contra prestamista

| | Acción | Bono |
|---|---|---|
| Qué eres | Dueño (socio) | Prestamista (acreedor) |
| Qué recibes | Dividendos variables y posible plusvalía | Intereses pactados y devolución del dinero al vencimiento |
| Ganancia máxima | Sin límite teórico | Limitada a lo pactado (más cambios de precio) |
| Si la empresa quiebra | Cobras al último; casi siempre nada | Cobras antes que los accionistas |
| Riesgo | Mayor | Menor (depende del emisor) |

Por eso a las acciones se les llama **renta variable** y a los bonos **renta fija**.

## Precio de la acción y tamaño de la empresa

Un error común es pensar que una acción de $500 es «cara» y una de $5 es «barata». El precio por acción depende de cuántas acciones haya: una empresa puede dividir cada acción en dos (un *split*) y el precio se reduce a la mitad sin que la empresa cambie en nada. Para saber cuánto vale toda la empresa hay que multiplicar el precio por el número de acciones: es el **valor de mercado**, que veremos en la lección 5.1. Y para saber si es cara o barata hay que compararla con lo que gana, como verás en el módulo 8.

## Volviendo a Diego

Diego es dueño del 0.00000125 % de Tortas del Bajío. Tiene derecho a esa proporción de los dividendos que se decreten y a votar en la asamblea con 10 votos (si sus acciones tienen voto). Puede ganar si la empresa crece y su precio sube, o perder si las cosas salen mal. Lo máximo que puede perder son los $420 invertidos, y lo que no puede hacer es entrar a la cocina a dar órdenes.`,
  clave: "Una **acción** es una parte del capital de una empresa. El accionista es **dueño proporcional**, con **responsabilidad limitada** (solo puede perder lo invertido). Gana con **dividendos** y **plusvalía**; pierde si baja el precio y, en una quiebra, cobra al último. Por eso las acciones son **renta variable**.",
  mx: "Las empresas que cotizan en la BMV o BIVA son **sociedades anónimas bursátiles (S.A.B.)**, reguladas por la **Ley del Mercado de Valores**, que les exige más transparencia y reglas de gobierno corporativo que a una sociedad anónima común. En México puedes comprar desde **una sola acción**, sin lotes mínimos. {{v:2026|dof}}",
  ej: { p: "Tortas del Bajío (ficticia) tiene 800 millones de acciones y cotiza a $42. Diego compra 10 acciones. La empresa decreta un dividendo anual de $1.20 por acción y al año el precio sube a $46.",
    pasos: ["Inversión: 10 × $42 = $420.", "Participación: 10 ÷ 800,000,000 = 0.00000125 %.", "Dividendos: 10 × $1.20 = $12.", "Plusvalía: (46 − 42) × 10 = $40.", "Ganancia total antes de comisiones e impuestos: 12 + 40 = $52 → 52 ÷ 420 = 12.4 %."],
    r: "Diego ganó $52 (12.4 %) en un año, antes de comisiones e impuestos, siendo dueño de una fracción mínima de la empresa." },
  real: { t: "La responsabilidad limitada de los accionistas permitió que millones de personas invirtieran en empresas sin arriesgar su patrimonio personal. En México, la Ley General de Sociedades Mercantiles establece que en la sociedad anónima los socios responden solo hasta el monto de sus aportaciones.", f: "Ley General de Sociedades Mercantiles (México), artículo 87", u: "https://www.diputados.gob.mx/LeyesBiblio/ref/lgsm.htm", v: "2026" },
  err: ["Creer que una acción de precio bajo es barata y una de precio alto es cara.", "Pensar que la empresa está obligada a pagar dividendos.", "Creer que como accionista puedes perder más de lo que invertiste (sin dinero prestado, no puedes).", "Suponer que el precio de la acción refleja siempre lo que vale la empresa."],
  act: { p: "Aguas Purificadas Manantial (ficticia) tiene 250 millones de acciones a $75 y paga $2.60 de dividendo anual. Si compras 40 acciones: ¿cuánto inviertes, qué porcentaje de la empresa tienes y cuánto cobrarías de dividendos al año?", s: "Inversión: 40 × 75 = $3,000. Participación: 40 ÷ 250,000,000 = 0.000016 %. Dividendos: 40 × 2.60 = $104 al año antes de impuestos (rendimiento por dividendo de 2.60 ÷ 75 ≈ 3.5 %)." },
  q: [
    ["¿Qué representa una acción?", ["Un préstamo a la empresa", "Una parte del capital (propiedad) de la empresa", "Un descuento en sus productos", "Un seguro"], 1, "El accionista es dueño proporcional."],
    ["¿Qué es la responsabilidad limitada?", ["Que la empresa no puede endeudarse", "Que el accionista solo puede perder lo que invirtió", "Que solo los ricos pueden comprar acciones", "Que hay un límite de acciones por persona"], 1, "Los acreedores no pueden cobrarle al accionista con su patrimonio personal."],
    ["Si una empresa quiebra, los accionistas cobran…", ["Primero", "Antes que los bancos", "Al último, y casi siempre nada", "Igual que los acreedores"], 2, "Los accionistas son los últimos en la fila."],
    ["Una acción de $500 siempre es más cara que una de $5.", ["Verdadero", "Falso"], 1, "Depende del número de acciones y de lo que gana la empresa."],
    ["¿Cuáles son las dos formas de ganar con una acción?", ["Intereses y cupones", "Dividendos y plusvalía", "Comisiones e IVA", "Seguros y bonos"], 1, "Dividendos repartidos y aumento del precio."]
  ],
  res: ["Una acción es una parte de la propiedad de una empresa.", "El accionista tiene responsabilidad limitada: solo pierde lo invertido.", "Se gana con dividendos y plusvalía; no hay ganancia garantizada.", "En una quiebra, los accionistas cobran al último.", "El precio por acción no dice si una empresa es cara o barata."],
  g: ["accion", "accionista", "dividendo", "plusvalia", "renta-variable", "quiebra", "valor-mercado"], h: ["C6"] },

{ n: "2.2", t: "Tipos de acciones", min: 35,
  sit: "En su app, Diego ve que algunas empresas mexicanas tienen claves como «A», «B», «L» o «CPO» al final, y que algunas empresas mexicanas también aparecen en Nueva York con otro nombre. ¿Son acciones distintas de la misma empresa?",
  obj: ["Distinguir acciones comunes y preferentes.", "Explicar las series de acciones en México, los CPO y los ADR.", "Entender qué son las acciones del SIC."],
  exp: `## Comunes y preferentes

La clasificación más básica es:

- **Acciones comunes u ordinarias**: dan derecho a votar en la asamblea de accionistas (normalmente un voto por acción) y a recibir dividendos cuando se decretan. Son la mayoría de las acciones que se negocian.
- **Acciones preferentes**: tienen alguna **preferencia económica**, por ejemplo cobrar dividendos antes que las comunes o recibir primero su parte si la empresa se liquida. A cambio, suelen tener **voto limitado**, solo en ciertos temas.

En México, la Ley del Mercado de Valores permite que las sociedades anónimas bursátiles emitan acciones sin voto o de voto limitado, con ciertos límites, para que los fundadores puedan conseguir dinero sin perder el control.

## Las series en México

Muchas empresas mexicanas dividen sus acciones en **series**, identificadas con letras que se agregan a la clave de cotización. Cada empresa define en sus estatutos qué significa cada serie, así que **no hay un significado universal**, pero hay costumbres:

| Serie | Uso frecuente |
|---|---|
| A | Acciones con pleno voto, a veces reservadas a inversionistas mexicanos o a los accionistas de control. |
| B | Acciones con voto, a menudo de libre suscripción (pueden comprarlas extranjeros). |
| L | Acciones de **voto limitado** (*limited*). |
| O | Acciones ordinarias, en empresas con una sola serie. |

Por ejemplo, una empresa puede tener una serie con voto que controla la familia fundadora y una serie L, de voto limitado, que se negocia más en el mercado. Antes de comprar, conviene revisar en el prospecto o en el informe anual qué derechos tiene la serie que te interesa.

## Los CPO

Un **CPO** (certificado de participación ordinaria) es un título emitido por un fideicomiso que guarda acciones de una empresa. Cada CPO representa cierto número de acciones de una o varias series. Se usan, entre otras razones, para que inversionistas extranjeros puedan tener derechos económicos de empresas en sectores donde la ley limita la propiedad extranjera, o para agrupar series. Quien compra un CPO tiene los derechos económicos de las acciones que representa, pero el voto puede ejercerlo el fiduciario según ciertas reglas.

## ADR: acciones extranjeras en Estados Unidos

Un **ADR** (*American Depositary Receipt*, recibo de depósito estadounidense) es un certificado que emite un banco de Estados Unidos y que representa acciones de una empresa extranjera depositadas en su país de origen. Permite que los inversionistas en Estados Unidos compren acciones de empresas mexicanas, brasileñas o japonesas en dólares, en la NYSE o NASDAQ, sin abrir una cuenta en otro país.

Cada ADR puede representar una o varias acciones. Por ejemplo, un ADR puede equivaler a 10 acciones de la serie L de una empresa mexicana. Por eso el precio del ADR en dólares no coincide con el precio de una acción en pesos: hay que ajustar por la proporción y por el tipo de cambio. Varias empresas mexicanas grandes tienen o han tenido ADRs en Nueva York.

## Acciones del SIC: extranjeras en México

El camino contrario es el **Sistema Internacional de Cotizaciones (SIC)**. Ahí la BMV y BIVA listan acciones y ETFs de empresas extranjeras ya cotizadas en otros mercados reconocidos, para que los inversionistas en México los compren **en pesos**, con su casa de bolsa mexicana. Si en tu app ves una empresa estadounidense con precio en pesos, probablemente está en el SIC. Las acciones del SIC no son emisiones nuevas: son las mismas acciones de la bolsa de origen, y su precio en pesos sigue al de la bolsa de origen multiplicado por el tipo de cambio, más o menos un pequeño margen por la oferta y la demanda local.

## Otras clasificaciones que oirás

- **Por tamaño (valor de mercado)**: empresas de gran capitalización, mediana y pequeña. Las pequeñas suelen ser más volátiles y menos líquidas.
- **Por estilo**: acciones «de crecimiento» (empresas que crecen rápido y suelen repartir pocos dividendos) y acciones «de valor» (empresas maduras que cotizan a múltiplos bajos y suelen repartir dividendos).
- **Por sector**: consumo básico, financiero, industrial, materiales, energía, telecomunicaciones, salud, tecnología, bienes raíces.
- **Defensivas y cíclicas**: las defensivas (alimentos, farmacias, servicios básicos) venden parecido en épocas buenas y malas; las cíclicas (cemento, aerolíneas, autos, ropa) suben y bajan mucho con la economía.

Ninguna categoría es «mejor»: cada una tiene riesgos distintos. Saber en cuál está una empresa te ayuda a entender qué podría afectar su precio y a diversificar mejor.

## Qué revisar antes de comprar

1. ¿Qué **serie** estoy comprando y qué derechos tiene?
2. ¿Es una acción local o del **SIC** (y por lo tanto con riesgo cambiario)?
3. ¿Es una empresa **líquida**? Algunas series se negocian muy poco.
4. ¿En qué **sector** está y qué tan cíclica es?

## Un ejemplo de lectura de claves

Si en tu app ves una clave como «EMPRESA B», la letra final indica la serie. Si la misma empresa aparece también como «EMPRESA L», son dos series distintas de la misma compañía, con precios y liquidez que pueden diferir. Normalmente la serie más negociada es la que conviene revisar primero, porque tiene un diferencial más pequeño entre compra y venta.`,
  clave: "Las acciones pueden ser **comunes** (con voto) o **preferentes** (preferencia económica y voto limitado). En México se dividen en **series** (A, B, L, O…) cuyo significado define cada empresa; los **CPO** agrupan acciones en un fideicomiso. Los **ADR** son empresas extranjeras en EE. UU.; el **SIC** lista acciones extranjeras en México, en pesos.",
  mx: "En el SIC de la BMV y BIVA puedes comprar en pesos acciones y ETFs de otros mercados. Sus dividendos y ganancias tienen reglas fiscales propias (lección 6.7). Revisa en el sitio de la bolsa qué valores están listados en el SIC y qué serie de una empresa mexicana es la más negociada. {{v:2026|bmv}}",
  ej: { p: "Un ADR de una empresa mexicana cotiza en Nueva York a 25 dólares y representa 10 acciones serie L. El tipo de cambio es de 18 pesos por dólar. ¿A qué precio en pesos debería cotizar aproximadamente cada acción L en la BMV?",
    pasos: ["Precio del ADR en pesos: 25 × 18 = $450.", "Cada ADR = 10 acciones L.", "Precio por acción: 450 ÷ 10 = $45.", "Si en la BMV la acción L estuviera muy lejos de $45, los arbitrajistas comprarían en un mercado y venderían en el otro hasta cerrar la diferencia."],
    r: "Aproximadamente $45 por acción L; los precios en ambos mercados se mantienen alineados." },
  real: { t: "El Sistema Internacional de Cotizaciones permite a los inversionistas en México comprar valores extranjeros a través de casas de bolsa mexicanas. La BMV publica la lista de valores listados en el SIC y sus requisitos.", f: "Bolsa Mexicana de Valores, Sistema Internacional de Cotizaciones", u: "https://www.bmv.com.mx", v: "2026" },
  err: ["Suponer que todas las series de una empresa tienen los mismos derechos.", "Comprar una serie poco negociada sin revisar su liquidez.", "Olvidar que una acción del SIC tiene riesgo cambiario aunque se compre en pesos.", "Comparar el precio de un ADR con el de una acción local sin ajustar la proporción ni el tipo de cambio."],
  act: { p: "Clasifica como defensiva o cíclica: farmacias, aerolínea, cementera, embotelladora de agua, tienda de ropa, empresa de electricidad.", s: "Defensivas: farmacias, embotelladora de agua, electricidad. Cíclicas: aerolínea, cementera, tienda de ropa." },
  q: [
    ["¿Qué suelen tener las acciones preferentes a cambio de su preferencia económica?", ["Más votos", "Voto limitado", "Garantía de no perder", "Menos impuestos"], 1, "Suelen tener derechos de voto limitados."],
    ["En México, la serie «L» suele indicar acciones de…", ["Lujo", "Voto limitado", "Largo plazo", "Liquidez alta"], 1, "Aunque cada empresa lo define en sus estatutos."],
    ["¿Qué es un ADR?", ["Un bono mexicano", "Un certificado en EE. UU. que representa acciones de una empresa extranjera", "Un impuesto", "Un fondo de retiro"], 1, "Permite comprar empresas extranjeras en dólares en EE. UU."],
    ["Las acciones del SIC no tienen riesgo cambiario porque se compran en pesos.", ["Verdadero", "Falso"], 1, "Su precio en pesos depende del tipo de cambio."],
    ["Una aerolínea es una empresa típicamente…", ["Defensiva", "Cíclica", "Sin riesgo", "De renta fija"], 1, "Sus ventas y utilidades dependen mucho de la economía."]
  ],
  res: ["Comunes: voto y dividendos; preferentes: preferencia económica y voto limitado.", "En México hay series (A, B, L, O) definidas por cada empresa, y CPO.", "Los ADR permiten comprar empresas extranjeras en EE. UU.", "El SIC permite comprar acciones extranjeras en México, en pesos, con riesgo cambiario.", "Hay acciones defensivas y cíclicas, de crecimiento y de valor."],
  g: ["accion-comun", "accion-preferente", "adr", "sic", "sector", "riesgo-cambiario"], h: ["C16"] },

{ n: "2.3", t: "Derechos del accionista", min: 35, e: true,
  sit: "Diego recibe un correo de su casa de bolsa: «Convocatoria a asamblea general ordinaria de accionistas de Tortas del Bajío». Se pregunta si puede ir, si su voto cuenta con solo 10 acciones y qué otros derechos tiene.",
  obj: ["Enumerar los derechos económicos y corporativos del accionista.", "Explicar qué decide la asamblea de accionistas.", "Reconocer los derechos de los accionistas minoritarios y sus límites."],
  exp: `## Dos tipos de derechos

Ser accionista da dos tipos de derechos:

- **Derechos económicos**: participar en las utilidades (dividendos), en el valor de la empresa si se vende o se liquida y, en ciertos casos, suscribir acciones nuevas antes que otros.
- **Derechos corporativos**: votar en la asamblea, recibir información y, si se tiene suficiente porcentaje, nombrar consejeros o impugnar decisiones.

## Los derechos económicos

1. **Dividendos**: si la asamblea decreta un dividendo, todos los accionistas de la misma serie reciben la misma cantidad por acción. El accionista no puede exigir que se pague un dividendo si la asamblea no lo decide.
2. **Participación en una venta o liquidación**: si otra empresa compra a la tuya mediante una oferta pública, todos los accionistas tienen derecho a vender al mismo precio. Si la empresa se liquida, los accionistas reciben lo que sobre después de pagar a todos los acreedores (lo cual suele ser poco o nada si la liquidación es por quiebra).
3. **Derecho de preferencia**: en muchas emisiones de acciones nuevas, los accionistas actuales tienen derecho a suscribir primero, en proporción a lo que ya tienen, para no diluirse. Las empresas que cotizan pueden tener reglas especiales para ofertas públicas.

## Los derechos corporativos

La **asamblea de accionistas** es el órgano supremo de la empresa. Se reúne al menos una vez al año (asamblea ordinaria) y en ocasiones especiales (asamblea extraordinaria). En ella se votan, entre otros temas:

| Asamblea ordinaria | Asamblea extraordinaria |
|---|---|
| Aprobar los estados financieros del año | Cambios a los estatutos |
| Decidir el destino de las utilidades y los dividendos | Aumentos o reducciones de capital |
| Nombrar o ratificar a los consejeros y fijar su pago | Fusiones y escisiones |
| Aprobar el monto máximo para recompra de acciones | Disolución de la empresa |

Normalmente, cada acción con voto da un voto. Diego, con 10 acciones, tiene 10 votos entre cientos de millones: su voto individual no cambiará el resultado, pero sí tiene derecho a asistir (directamente o con un representante), a recibir la información con anticipación y a votar. En la práctica, los inversionistas pequeños suelen delegar su voto o no participar, mientras que los fondos y las Afores votan de manera más activa.

## Derecho a la información

Las empresas que cotizan en bolsa deben poner a disposición de todos los inversionistas, al mismo tiempo:

- **Reportes trimestrales** con sus estados financieros.
- **Informe anual** con estados auditados, explicación de la dirección, riesgos y gobierno corporativo.
- **Eventos relevantes**: cualquier hecho que pueda influir en el precio (una adquisición, una demanda, la salida del director general, un hackeo).
- **Convocatorias** a asambleas y sus resultados.

Esta igualdad de información es clave: está prohibido que la empresa le cuente algo importante a unos inversionistas antes que a otros.

## Los derechos de las minorías

Cuando una familia o grupo controla la mayoría de los votos, los pequeños accionistas podrían quedar desprotegidos. Por eso la ley da ciertos derechos a quienes reúnen un porcentaje mínimo de acciones. En México, la Ley del Mercado de Valores contempla, entre otros, que los accionistas que reúnan cierto porcentaje puedan nombrar a un consejero, pedir que se convoque a una asamblea, aplazar una votación o demandar a los consejeros por daños a la empresa. Los porcentajes exactos están en la ley y pueden cambiar. {{v:2026|dof}}

Además, las empresas que cotizan deben tener un **consejo de administración** con una proporción de **consejeros independientes** y comités de **auditoría** y **prácticas societarias**, que vigilan, entre otras cosas, las operaciones con partes relacionadas: por ejemplo, que la empresa no le compre caro a otra empresa del dueño.

## Lo que el accionista no puede hacer

- No puede dar órdenes a los empleados ni a la dirección.
- No puede exigir dividendos que la asamblea no decretó.
- No puede pedir que la empresa le devuelva su dinero: si quiere salir, debe vender sus acciones en la bolsa.
- No puede usar información que obtuvo como accionista importante antes de que sea pública.

## Por qué importa el control

Muchas empresas mexicanas tienen un **accionista de control** (frecuentemente una familia) que decide la mayoría de las votaciones. Esto puede ser bueno, porque da visión de largo plazo y estabilidad, o malo, si el accionista de control toma decisiones que lo benefician a él más que a los minoritarios. Como inversionista minoritario, conviene revisar en el informe anual quién controla la empresa, cuántos consejeros independientes hay y qué operaciones hace con partes relacionadas. Lo verás en la lección 8.6.

## Ejemplo de calendario de un dividendo

Cuando la asamblea aprueba un dividendo, se publican varias fechas: la de **decreto** (cuando se aprueba), la fecha **ex-dividendo** (desde la cual quien compra ya no recibe ese pago) y la fecha de **pago**. Si Diego vende sus acciones un día antes de la fecha ex-dividendo, no recibirá el pago; si las vende el mismo día ex-dividendo o después, sí lo recibirá. Lo verás con números en la lección 6.2.

## Cómo votar siendo pequeño

En la práctica, si quieres ejercer tu voto debes pedir a tu casa de bolsa la constancia de tus acciones antes de la fecha que indique la convocatoria y presentarla para registrarte en la asamblea, o dar un poder a otra persona. Muchas veces el trámite es más complicado que el beneficio para un inversionista pequeño, pero conocer el proceso es parte de entender que eres socio.`,
  clave: "El accionista tiene **derechos económicos** (dividendos que decrete la asamblea, participación en una venta o liquidación, preferencia en emisiones) y **corporativos** (votar en la **asamblea**, recibir información igual que todos, y derechos de minoría si reúne cierto porcentaje). No puede dar órdenes ni exigir que le devuelvan su dinero: para salir, vende en la bolsa.",
  mx: "La **Ley del Mercado de Valores** exige a las S.A.B. un consejo de administración con consejeros independientes, comité de auditoría y de prácticas societarias, y publicar eventos relevantes. Las convocatorias a asambleas y los reportes se publican en los sitios de la **BMV** y **BIVA**. {{v:2026|dof}}",
  ej: { p: "Tortas del Bajío (ficticia) tiene 800 millones de acciones. La familia fundadora tiene 420 millones, una Afore 40 millones, otros fondos 200 millones y el público 140 millones. En una votación, la familia vota a favor y todos los demás en contra.",
    pasos: ["Votos a favor: 420 millones.", "Votos en contra: 40 + 200 + 140 = 380 millones.", "Porcentaje a favor: 420 ÷ 800 = 52.5 %.", "La propuesta se aprueba si basta la mayoría simple: la familia controla la decisión aunque todos los demás se opongan."],
    r: "Con 52.5 % de los votos, la familia controla la asamblea; por eso existen derechos de minoría y consejeros independientes." },
  real: { t: "La Ley del Mercado de Valores de México regula a las sociedades anónimas bursátiles y establece derechos para los accionistas minoritarios, la obligación de contar con consejeros independientes y comités de auditoría y prácticas societarias.", f: "Ley del Mercado de Valores (México)", u: "https://www.diputados.gob.mx/LeyesBiblio/ref/lmv.htm", v: "2026" },
  err: ["Creer que tener acciones da derecho a cobrar dividendos siempre.", "Pensar que la empresa te debe recomprar tus acciones si las quieres vender.", "Ignorar quién controla la empresa y cómo trata a los minoritarios.", "Confundir el derecho a la información con recibir información privilegiada."],
  act: { p: "Busca en el sitio de la BMV o BIVA la convocatoria a asamblea de cualquier empresa que cotice y anota tres puntos del orden del día.", s: "Típicamente encontrarás: aprobación de estados financieros e informe del consejo; propuesta de aplicación de resultados y pago de dividendos; nombramiento o ratificación de consejeros; monto máximo para recompra de acciones." },
  q: [
    ["¿Quién decide si se paga un dividendo?", ["Cada accionista", "La asamblea de accionistas", "La CNBV", "La bolsa"], 1, "La asamblea decreta los dividendos."],
    ["¿Qué tema corresponde a una asamblea extraordinaria?", ["Aprobar los estados financieros", "Una fusión", "Pagar dividendos ordinarios", "Ratificar al auditor"], 1, "Fusiones, cambios de estatutos y de capital son extraordinarios."],
    ["Un accionista puede exigir a la empresa que le devuelva su dinero.", ["Verdadero", "Falso"], 1, "Para salir, debe vender sus acciones en el mercado."],
    ["¿Qué son los eventos relevantes?", ["Fiestas de la empresa", "Hechos que pueden influir en el precio y deben publicarse a todos", "Rumores de internet", "Reuniones del consejo"], 1, "Se publican a todos los inversionistas al mismo tiempo."],
    ["¿Para qué sirven los consejeros independientes?", ["Para vender acciones", "Para vigilar la gestión y proteger a todos los accionistas", "Para fijar el precio de la acción", "Para pagar impuestos"], 1, "No dependen del accionista de control."]
  ],
  res: ["El accionista tiene derechos económicos y corporativos.", "La asamblea decide dividendos, consejeros y cambios importantes.", "Todos los inversionistas deben recibir la misma información al mismo tiempo.", "Los minoritarios tienen derechos si reúnen ciertos porcentajes.", "Para salir de una empresa, el accionista vende en la bolsa."],
  g: ["asamblea", "accionista-control", "consejo-administracion", "gobierno-corporativo", "dividendo", "informe-anual"], h: [] },

{ n: "2.4", t: "Salir a bolsa", min: 40, e: true,
  sit: "Diego lee: «Empresa mexicana planea su oferta pública inicial en la BMV». Sus amigos dicen que comprar en una OPI es ganancia segura porque «siempre sube el primer día». ¿Es cierto? ¿Cómo sale una empresa a bolsa?",
  obj: ["Describir los pasos de una oferta pública inicial (OPI).", "Explicar por qué una empresa decide salir a bolsa y qué le cuesta.", "Evaluar los riesgos de comprar en una OPI."],
  exp: `## Qué es una OPI

Una **oferta pública inicial (OPI)**, en inglés *IPO* (*initial public offering*), es la primera vez que una empresa vende sus acciones al público en general. Desde ese momento, sus acciones empiezan a **cotizar** en la bolsa y cualquiera puede comprarlas o venderlas en el mercado secundario.

## Por qué una empresa sale a bolsa

- **Conseguir dinero para crecer**: si la OPI es *primaria*, la empresa emite acciones nuevas y recibe el dinero.
- **Dar salida a los socios actuales**: si es *secundaria*, los fundadores o fondos de capital privado venden parte de sus acciones y reciben el dinero ellos, no la empresa. Muchas OPI combinan ambas.
- **Liquidez y precio público**: las acciones se pueden vender fácilmente y tienen un precio diario.
- **Prestigio y acceso a financiamiento**: cotizar da visibilidad y facilita emitir deuda o más acciones después.
- **Pagar a empleados con acciones**: es más atractivo cuando tienen un precio de mercado.

## Qué le cuesta

Salir a bolsa no es gratis ni sencillo:

- **Costos de la emisión**: comisiones del colocador, abogados, auditores, cuotas de la bolsa y de la CNBV; pueden representar varios puntos porcentuales del dinero recaudado.
- **Obligaciones permanentes**: publicar reportes trimestrales y anuales, informar eventos relevantes, tener consejeros independientes y comités.
- **Transparencia**: los competidores pueden leer sus cifras.
- **Presión de corto plazo**: el mercado juzga a la empresa cada trimestre.

Por eso muchas empresas grandes prefieren seguir siendo privadas o financiarse con bancos o fondos de capital privado.

## Los pasos de una OPI en México

1. **Preparación**: la empresa ordena su contabilidad, adopta reglas de gobierno corporativo y se transforma en sociedad anónima bursátil.
2. **Elige a los intermediarios colocadores**: casas de bolsa o bancos de inversión que organizarán la venta.
3. **Prospecto**: documento con toda la información de la empresa, sus riesgos, sus finanzas y el uso que dará al dinero. Se presenta a la **CNBV** para su autorización y a la **bolsa** para el listado.
4. **Promoción**: la empresa y los colocadores presentan la oferta a inversionistas institucionales (*road show*).
5. **Construcción del libro**: los inversionistas indican cuántas acciones quieren y a qué precio. Con esa demanda se fija el **precio de colocación**, normalmente dentro de un rango anunciado.
6. **Asignación**: se reparten las acciones; si hay más demanda que acciones, no todos reciben lo que pidieron. Los inversionistas pequeños suelen recibir pocas o ninguna.
7. **Inicio de cotización**: las acciones empiezan a negociarse en la bolsa y su precio lo fija ya el mercado secundario.

## ¿Las OPI siempre suben?

No. Es cierto que, en promedio, muchas OPI suben el primer día porque los colocadores suelen fijar un precio algo conservador para asegurar la venta. Pero:

- Los inversionistas pequeños **rara vez reciben acciones al precio de colocación** cuando la OPI es muy demandada; muchos terminan comprando el primer día ya más caro.
- Hay OPI que caen desde el primer día.
- Varios estudios académicos encontraron que, en promedio, las acciones de empresas recién listadas tienden a rendir **menos** que el mercado en los años siguientes, aunque con muchas excepciones. Jay Ritter, de la Universidad de Florida, ha documentado este fenómeno durante décadas.
- Las empresas suelen salir a bolsa cuando el mercado está optimista y los precios son altos, lo que favorece a los vendedores, no a los compradores.

## Qué revisar si te interesa una OPI

- **¿Para qué es el dinero?** No es lo mismo financiar nuevas plantas que permitir que los dueños vendan.
- **¿La empresa gana dinero?** ¿Desde cuándo? ¿Cuánto debe?
- **¿A qué múltiplo se coloca** comparado con empresas parecidas que ya cotizan?
- **¿Quién controla** la empresa después de la OPI?
- **¿Hay periodo de bloqueo?** (*lock-up*): los vendedores originales suelen comprometerse a no vender durante unos meses; cuando termina, puede llegar mucha oferta.
- **Factores de riesgo** del prospecto: léelos con calma.

## Otras formas de cotizar

Además de la OPI tradicional, una empresa puede listarse directamente sin vender acciones nuevas (listado directo), mediante una fusión con una empresa que ya cotiza o, en el caso de empresas extranjeras, listando sus acciones en el SIC. En México también existen emisiones de **capital de desarrollo** (CKD) y certificados de proyectos de inversión (CERPI), dirigidos principalmente a inversionistas institucionales.

## OPI en México y en Estados Unidos

En los últimos años, la mayoría de las OPI del mundo se han hecho en bolsas de Estados Unidos, China y Hong Kong, India y Arabia Saudita, mientras que en México ha habido pocas. Algunas empresas mexicanas grandes han preferido listarse directamente en Nueva York o mantenerse privadas. Para el inversionista mexicano esto significa que muchas de las empresas «nuevas» que se ofrecen en bolsa son extranjeras y se compran a través del SIC después de su salida al mercado, no en la colocación.

## La emoción de lo nuevo

Las OPI suelen venir acompañadas de mucha publicidad y cobertura en medios. Esa atención genera la sensación de que hay que «entrar antes de que suba». Recuerda que el precio de colocación lo fijan vendedores bien informados que eligen el momento, y que tú tendrás menos información que ellos.`,
  clave: "En una **OPI** la empresa vende acciones al público por primera vez y empieza a **cotizar**. Puede ser **primaria** (la empresa recibe el dinero) o **secundaria** (los socios venden). Requiere **prospecto** autorizado por la **CNBV**, colocadores y construcción del libro. Las OPI **no** suben siempre y, en promedio, no han superado al mercado en los años siguientes.",
  mx: "En México, una OPI requiere la autorización de la **CNBV** para la oferta pública, el listado en la **BMV** o **BIVA** y la participación de intermediarios colocadores. Los prospectos y avisos de oferta se publican en los sitios de las bolsas. En los últimos años ha habido pocas OPI de acciones en México. {{v:2026|cnbv}}",
  ej: { p: "Una empresa coloca 50 millones de acciones a $25 en su OPI: 30 millones son nuevas (primaria) y 20 millones las venden los fundadores (secundaria). Los costos de la emisión son 4 % del total. El primer día la acción cierra en $27.",
    pasos: ["Monto total colocado: 50 millones × $25 = $1,250 millones.", "Costos: 4 % × 1,250 = $50 millones.", "La empresa recibe por la parte primaria: 30 millones × 25 = $750 millones, menos su parte de los costos.", "Los fundadores reciben 20 millones × 25 = $500 millones (menos su parte de los costos).", "Quien recibió acciones a $25 ganó 8 % el primer día; quien compró en la bolsa a $27 aún no gana nada."],
    r: "Se colocaron $1,250 millones; la empresa recibe unos $750 millones antes de costos y los fundadores unos $500 millones. El «salto» del primer día solo beneficia a quienes recibieron acciones al precio de colocación." },
  real: { t: "En 2008 la propia Bolsa Mexicana de Valores realizó su oferta pública inicial y empezó a cotizar con la clave BOLSA. Por otra parte, el profesor Jay Ritter (Universidad de Florida) publica estadísticas sobre el rendimiento del primer día y de largo plazo de las OPI en Estados Unidos.", f: "Grupo BMV (historia) y Jay R. Ritter, «IPO Data»", u: "https://site.warrington.ufl.edu/ritter/ipo-data/", v: "2025" },
  err: ["Creer que comprar en una OPI es ganancia segura.", "No leer los factores de riesgo del prospecto.", "Comprar el primer día por emoción, después de un salto grande.", "Ignorar si el dinero de la OPI va a la empresa o a los dueños que venden."],
  act: { p: "Lee esta descripción ficticia y lista tres preguntas que harías antes de invertir: «NubeSoft (ficticia) saldrá a bolsa. El 70 % de las acciones las venden sus fundadores. La empresa perdió dinero los últimos 3 años, pero sus ventas crecen 40 % anual».", s: "Ejemplos: ¿por qué los fundadores venden el 70 %? ¿Cuándo espera la empresa tener utilidades y cuánto efectivo tiene? ¿A qué múltiplo de ventas se coloca comparado con empresas parecidas? ¿Hay periodo de bloqueo? ¿Quién controla la empresa después?" },
  q: [
    ["En una OPI primaria, ¿quién recibe el dinero?", ["Los fundadores que venden", "La empresa", "La bolsa", "La CNBV"], 1, "La empresa emite acciones nuevas."],
    ["¿Qué documento describe la empresa, sus riesgos y el uso del dinero en una OPI?", ["El estado de cuenta", "El prospecto", "La factura", "El contrato de intermediación"], 1, "El prospecto debe autorizarlo la CNBV."],
    ["Las OPI siempre suben el primer día.", ["Verdadero", "Falso"], 1, "Muchas suben, pero no todas, y los pequeños rara vez obtienen acciones al precio de colocación."],
    ["¿Qué es el periodo de bloqueo (lock-up)?", ["Cuando la bolsa cierra", "Tiempo en que los vendedores originales se comprometen a no vender", "El plazo para pagar impuestos", "Un tipo de orden"], 1, "Al terminar puede llegar mucha oferta al mercado."],
    ["¿Cuál es un costo de salir a bolsa?", ["Ninguno", "Publicar reportes periódicos y pagar comisiones de colocación", "Perder la responsabilidad limitada", "No poder emitir deuda"], 1, "Hay costos iniciales y obligaciones permanentes."]
  ],
  res: ["Una OPI es la primera venta de acciones al público.", "Puede ser primaria (dinero para la empresa) o secundaria (dinero para los vendedores).", "Requiere prospecto autorizado por la CNBV, colocadores y construcción del libro.", "Salir a bolsa cuesta y obliga a ser transparente.", "Las OPI no garantizan ganancias; revisa riesgos, valuación y uso del dinero."],
  g: ["opi", "prospecto", "colocador", "mercado-primario", "emisora"], h: [] },

{ n: "2.5", t: "Splits, recompras y dilución", min: 40,
  sit: "Diego tenía 10 acciones de NubeSoft (ficticia) a $120 y un día amanece con 40 acciones a $30. Se asusta: ¿perdió dinero? Luego lee que otra empresa «recompró acciones» y que una tercera «emitió acciones nuevas». ¿Qué significa todo esto para él?",
  obj: ["Explicar qué es un split y un split inverso y por qué no cambian el valor de tu inversión.", "Explicar cómo una recompra de acciones puede beneficiar a los accionistas.", "Calcular la dilución por una emisión de acciones nuevas."],
  exp: `## El split: más rebanadas del mismo pastel

Un **split** (división de acciones) ocurre cuando la empresa divide cada acción en varias. En un split de 4 por 1, cada acción se convierte en 4 y el precio se divide entre 4. Diego tenía 10 acciones a $120 = $1,200; después del split tiene 40 acciones a $30 = $1,200. **Su inversión vale exactamente lo mismo**. También su participación en la empresa es la misma, porque todas las acciones se dividieron en la misma proporción.

¿Para qué lo hacen las empresas? Principalmente para que el precio por acción sea más «accesible» y haya más liquidez, sobre todo en mercados donde se compraban acciones en lotes. Hoy, con la posibilidad de comprar desde una acción (o fracciones en algunos mercados), su efecto práctico es menor. A veces el anuncio de un split genera entusiasmo y el precio sube, pero el split en sí no crea valor.

El **split inverso** es lo contrario: se agrupan varias acciones en una. En un split inverso de 1 por 10, 100 acciones de $2 se convierten en 10 acciones de $20. Suelen hacerlo empresas cuyo precio cayó mucho, para cumplir requisitos de precio mínimo de algunas bolsas o mejorar su imagen. Un split inverso con frecuencia es señal de una empresa en problemas, aunque no siempre.

## La recompra: la empresa compra sus propias acciones

En una **recompra de acciones**, la empresa usa su efectivo para comprar sus propias acciones en el mercado. Esas acciones dejan de estar en circulación (se cancelan o se guardan en tesorería). Efectos:

- Hay **menos acciones** entre las que repartir las utilidades, así que la **utilidad por acción sube** aunque la utilidad total sea la misma.
- Los accionistas que no venden quedan con un **porcentaje mayor** de la empresa.
- Es una forma de **devolver dinero** a los accionistas, alternativa al dividendo: quien quiere efectivo vende, quien no, se queda con más proporción.

Las recompras son buenas para los accionistas que se quedan **si la empresa compra a un precio razonable**. Si recompra cuando la acción está muy cara, destruye valor: paga de más con el dinero de los accionistas. También pueden usarse para compensar la dilución por acciones dadas a empleados, o, en el peor caso, para maquillar la utilidad por acción. En México, la asamblea aprueba cada año un monto máximo para recompras.

## La dilución: más rebanadas, pero no siempre más pastel

La **dilución** ocurre cuando la empresa emite **acciones nuevas** y los accionistas actuales no compran su parte: su porcentaje de propiedad baja. Pasa en:

- **Ampliaciones de capital**: la empresa vende acciones nuevas para conseguir dinero.
- **Planes de acciones para empleados**: se entregan acciones o derechos a directivos y empleados.
- **Adquisiciones pagadas con acciones**: la empresa compra otra empresa dando acciones propias.
- **Conversión de deuda en acciones**: por ejemplo, bonos convertibles.

¿La dilución siempre es mala? No necesariamente. Si la empresa usa el dinero de la ampliación para un proyecto que genera más valor del que diluye, los accionistas terminan ganando: tienen un porcentaje menor de un pastel más grande. Si lo usa mal, o si emite acciones a un precio muy bajo, pierden. Las empresas que emiten acciones nuevas una y otra vez para cubrir pérdidas suelen destruir valor para sus accionistas.

## Cómo calcular la dilución

Si tienes **a** acciones de una empresa con **N** acciones, tu participación es a ÷ N. Si la empresa emite **E** acciones nuevas y no compras ninguna, tu participación pasa a a ÷ (N + E).

Por ejemplo: Diego tiene 1,000 acciones de una empresa con 1,000,000 de acciones: 0.1 %. La empresa emite 250,000 acciones nuevas. Ahora hay 1,250,000 y Diego tiene 1,000 ÷ 1,250,000 = 0.08 %. Su participación bajó 20 %.

## Resumen en una tabla

| Evento | Número de acciones | Precio por acción | Valor de tu inversión | Tu % de la empresa |
|---|---|---|---|---|
| Split 4 × 1 | ×4 | ÷4 | Igual | Igual |
| Split inverso 1 × 10 | ÷10 | ×10 | Igual | Igual |
| Recompra | Baja en el total | Depende del mercado | Depende | Sube si no vendes |
| Emisión nueva (sin que participes) | Sube en el total | Depende del uso del dinero | Depende | Baja |

## Dividendo en acciones

Algunas empresas pagan dividendos en acciones en lugar de efectivo: por cada 100 acciones te dan, por ejemplo, 5 nuevas. Se parece a un split pequeño: tienes más acciones, pero cada una vale proporcionalmente menos, y tu porcentaje no cambia. No es dinero nuevo.

## Qué hacer como inversionista

Cuando veas un split o un dividendo en acciones, revisa que tu número de acciones y tu costo promedio por acción se hayan ajustado correctamente en tu estado de cuenta (el costo total no cambia). Cuando veas una recompra, pregúntate si la empresa compra a un precio razonable. Y cuando veas una emisión nueva, revisa para qué se usará el dinero y a qué precio se emite.`,
  clave: "Un **split** multiplica las acciones y divide el precio: **no cambia el valor** ni tu porcentaje. Una **recompra** reduce las acciones en circulación y sube la utilidad por acción; crea valor si se compra a precio razonable. Una **emisión nueva** te **diluye**: tu % pasa de a ÷ N a a ÷ (N + E); es buena solo si el dinero crea más valor del que diluye.",
  mx: "En México, la asamblea de accionistas aprueba cada año el **monto máximo para recompra de acciones**, y las empresas reportan sus recompras a la bolsa. Los splits y las emisiones se anuncian como **eventos relevantes** en los sitios de la BMV y BIVA. Tu casa de bolsa debe ajustar el número de acciones y el costo en tu estado de cuenta.",
  ej: { p: "Una empresa tiene 100 millones de acciones y una utilidad neta de $500 millones. Recompra 10 millones de acciones. Al año siguiente la utilidad sigue en $500 millones.",
    pasos: ["Utilidad por acción antes: 500 ÷ 100 = $5.00.", "Acciones después de la recompra: 100 − 10 = 90 millones.", "Utilidad por acción después: 500 ÷ 90 ≈ $5.56.", "Crecimiento de la UPA: 5.56 ÷ 5 − 1 ≈ 11.1 % sin que la utilidad total haya crecido."],
    r: "La UPA sube de $5.00 a $5.56 (+11.1 %) solo por la recompra; por eso hay que distinguir crecimiento de la empresa y crecimiento por recompras." },
  real: { t: "Apple realizó un split de 7 por 1 en 2014 y otro de 4 por 1 en 2020. Además, durante la última década ha destinado cientos de miles de millones de dólares a recomprar sus propias acciones, reduciendo de forma importante su número de acciones en circulación.", f: "Apple Inc., información para inversionistas y reportes anuales (10-K)", u: "https://investor.apple.com", v: "2025" },
  err: ["Creer que un split te hace ganar o perder dinero.", "Pensar que toda recompra es buena, aunque la acción esté muy cara.", "Ignorar la dilución por planes de acciones para directivos.", "Comparar precios históricos sin ajustar por splits."],
  act: { p: "Tienes 300 acciones de una empresa con 6 millones de acciones. (a) ¿Qué % tienes? (b) La empresa hace un split de 3 × 1: ¿cuántas acciones tienes y qué %? (c) Luego emite 2 millones de acciones nuevas y no compras: ¿qué % tienes?", s: "(a) 300 ÷ 6,000,000 = 0.005 %. (b) 900 acciones de 18 millones: sigue siendo 0.005 %. (c) 900 ÷ 20,000,000 = 0.0045 %: te diluiste 10 %." },
  q: [
    ["Después de un split de 2 × 1, tu inversión…", ["Vale el doble", "Vale la mitad", "Vale lo mismo", "Desaparece"], 2, "Tienes el doble de acciones a la mitad de precio."],
    ["¿Qué efecto tiene una recompra en la utilidad por acción, si la utilidad total no cambia?", ["La baja", "La sube", "No la cambia", "La vuelve negativa"], 1, "Hay menos acciones entre las que repartir la utilidad."],
    ["¿Qué es la dilución?", ["Que baje el precio por un split", "Que baje tu porcentaje de propiedad por la emisión de acciones nuevas", "Que la empresa pague dividendos", "Que suban los impuestos"], 1, "Más acciones en total, mismo número para ti."],
    ["Una recompra siempre beneficia a los accionistas, aunque la acción esté muy cara.", ["Verdadero", "Falso"], 1, "Comprar caro destruye valor."],
    { t: "num", p: "Tienes 2,000 acciones de una empresa con 4 millones de acciones. Emite 1 millón nuevas y no compras. ¿Qué porcentaje de la empresa tienes ahora?", r: 0.04, u: "%", tol: 0.01, e: "2,000 ÷ 5,000,000 = 0.0004 = 0.04 %." }
  ],
  res: ["Un split divide acciones y precio: el valor de tu inversión no cambia.", "Un split inverso agrupa acciones; a veces indica problemas.", "Las recompras reducen acciones y suben la UPA; convienen a precios razonables.", "Las emisiones nuevas diluyen a quien no participa.", "Revisa que tu estado de cuenta ajuste acciones y costo tras un split."],
  g: ["split", "split-inverso", "recompra", "dilucion", "upa"], h: ["C7"] },

{ n: "2.6", t: "Qué es un bono", min: 40, e: true,
  sit: "Diego quiere algo con menos sobresaltos que las acciones para una parte de su dinero. Su prima le habla de «bonos»: «le prestas al gobierno o a una empresa y te pagan intereses». ¿Cómo funciona exactamente y qué puede salir mal?",
  obj: ["Definir bono, valor nominal, cupón, plazo y vencimiento.", "Calcular los flujos que paga un bono.", "Identificar los riesgos de invertir en bonos."],
  exp: `## Un préstamo dividido en títulos

Un **bono** es un instrumento de **deuda**: el emisor (un gobierno o una empresa) pide dinero prestado a muchos inversionistas a la vez, dividiendo el préstamo en títulos iguales. Quien compra un bono se vuelve **acreedor** del emisor: no es dueño de nada, sino que tiene derecho a cobrar lo pactado.

En México se usan varios nombres para títulos de deuda: **bonos**, **obligaciones**, **certificados bursátiles** (los «cebures», muy usados por empresas), **pagarés** y, en el caso del gobierno, **CETES**, **Bonos M**, **Udibonos** y **Bondes**.

## Las partes de un bono

| Término | Qué significa | Ejemplo |
|---|---|---|
| **Emisor** | Quien pide prestado | Gobierno Federal, una empresa |
| **Valor nominal** | Lo que el emisor pagará al final por cada título | $100 |
| **Cupón** | Interés periódico, como porcentaje del valor nominal | 8 % anual, pagado cada 6 meses |
| **Plazo** | Tiempo desde la emisión hasta el vencimiento | 5 años |
| **Vencimiento** | Fecha en que se devuelve el valor nominal | 15 de marzo de 2031 |
| **Precio** | Lo que cuesta hoy el bono en el mercado | Puede ser más o menos que $100 |

## Cómo se ve el flujo de un bono

Imagina un bono con valor nominal de $100, cupón de 8 % anual pagado cada seis meses y plazo de 3 años. El inversionista recibe:

| Periodo | Pago |
|---|---|
| 6 meses | $4 |
| 12 meses | $4 |
| 18 meses | $4 |
| 24 meses | $4 |
| 30 meses | $4 |
| 36 meses | $4 + $100 |

Cada cupón es 8 % ÷ 2 × 100 = $4. En total recibe 6 × 4 + 100 = $124 por un bono que pudo haber comprado en $100.

## Bonos con cupón y bonos cupón cero

No todos los bonos pagan cupones. Los **bonos cupón cero** no pagan intereses periódicos: se compran con **descuento** (por debajo del valor nominal) y al vencimiento pagan el valor completo. La ganancia es la diferencia. Los **CETES** funcionan así: valen $10 al vencer y se compran por algo menos, por ejemplo $9.95 (lo verás en la lección 2.7).

## Tasa fija, variable y real

- **Tasa fija**: el cupón no cambia durante la vida del bono (como los Bonos M).
- **Tasa variable**: el cupón se ajusta periódicamente según una tasa de referencia (como los Bondes).
- **Tasa real**: el valor del bono se ajusta por la inflación (como los Udibonos, denominados en UDIS).

## ¿Puedo vender antes del vencimiento?

Sí. Los bonos se negocian en el **mercado secundario**. Si necesitas tu dinero antes, puedes vender el bono a otro inversionista, pero **al precio que tenga ese día**, que puede ser mayor o menor que lo que pagaste. Si lo mantienes hasta el vencimiento y el emisor paga, recibes exactamente lo pactado. Por qué cambia el precio lo verás en la lección 2.9.

## Los riesgos de los bonos

Los bonos suelen ser menos riesgosos que las acciones, pero **no están libres de riesgo**:

1. **Riesgo de crédito (de impago)**: que el emisor no pague los cupones o el valor nominal. Es bajo en deuda del gobierno en su propia moneda y mayor en empresas con problemas. Si una empresa quiebra, los tenedores de bonos cobran antes que los accionistas, pero pueden recuperar solo una parte.
2. **Riesgo de tasa de interés**: si suben las tasas en el mercado, el precio de los bonos que ya existen baja. Afecta más a los bonos de largo plazo.
3. **Riesgo de inflación**: si la inflación es mayor que el cupón, pierdes poder de compra aunque cobres todo.
4. **Riesgo de liquidez**: algunos bonos corporativos se negocian poco y puede ser difícil venderlos a buen precio antes del vencimiento.
5. **Riesgo de reinversión**: cuando cobras los cupones, quizá tengas que invertirlos a tasas más bajas.
6. **Riesgo cambiario**: si el bono está en dólares y tú gastas en pesos.

## Bonos contra acciones en una frase

Con una acción eres **dueño** y tu ganancia depende de cómo le vaya a la empresa; con un bono eres **prestamista** y tu ganancia está pactada, siempre que el emisor pague. Por eso, en una cartera, los bonos de buena calidad suelen servir para dar estabilidad y las acciones para buscar crecimiento a largo plazo.

## Comparar un bono con un depósito

Un pagaré bancario también es un préstamo (al banco) y paga intereses, pero no se negocia en un mercado y, dentro de un límite, lo protege el IPAB. Un bono se negocia en la bolsa o fuera de ella, su precio cambia día a día y no tiene protección del IPAB. A cambio, los bonos ofrecen más variedad de plazos y emisores y, en el caso del gobierno, un riesgo de crédito muy bajo.`,
  clave: "Un **bono** es un préstamo dividido en títulos: el emisor paga **cupones** (intereses) sobre el **valor nominal** y lo devuelve al **vencimiento**. Hay bonos con cupón y **cupón cero** (se compran con descuento, como los CETES); de tasa **fija**, **variable** o **real**. Riesgos: **crédito, tasa de interés, inflación, liquidez, reinversión** y **tipo de cambio**.",
  mx: "Las empresas mexicanas suelen emitir deuda como **certificados bursátiles** en la BMV o BIVA. El Gobierno Federal emite **CETES, Bonos M, Udibonos y Bondes**, que puedes comprar con una casa de bolsa, un banco o directamente en **Cetesdirecto**. Los intereses pagan ISR (lección 6.7). {{v:2026|cetesdirecto}}",
  ej: { p: "Un bono tiene valor nominal de $100, cupón de 9 % anual pagado cada seis meses y vence en 2 años. Diego compra 50 títulos a $100.",
    pasos: ["Inversión: 50 × $100 = $5,000.", "Cupón semestral por título: 9 % ÷ 2 × 100 = $4.50.", "Cupones por periodo: 50 × 4.50 = $225; en 4 periodos: $900.", "Al vencer recibe 50 × $100 = $5,000.", "Total recibido: 900 + 5,000 = $5,900, antes de impuestos."],
    r: "Diego recibe $900 de intereses y recupera sus $5,000 si el emisor paga, antes de impuestos." },
  real: { t: "El mercado de deuda gubernamental de México es uno de los más líquidos de América Latina. Banxico, como agente financiero del Gobierno Federal, realiza subastas semanales de CETES y subastas periódicas de Bonos M, Udibonos y Bondes, y publica sus resultados.", f: "Banco de México, resultados de subastas de valores gubernamentales", u: "https://www.banxico.org.mx", v: "2026" },
  err: ["Creer que los bonos no pueden perder valor.", "Olvidar que vender antes del vencimiento se hace al precio de mercado del día.", "Comprar un bono corporativo solo por su cupón alto sin revisar la calidad del emisor.", "Ignorar la inflación: un cupón de 5 % con inflación de 6 % es pérdida real."],
  act: { p: "Un bono cupón cero vale $100 al vencer en un año y hoy cuesta $92. ¿Cuál es su rendimiento? ¿Y si la inflación del año es 4 %, cuál es el rendimiento real aproximado?", s: "Rendimiento: 100 ÷ 92 − 1 ≈ 8.7 %. Real exacto: 1.087 ÷ 1.04 − 1 ≈ 4.5 % (aproximado: 8.7 − 4 = 4.7 %)." },
  q: [
    ["Quien compra un bono es…", ["Dueño de la empresa", "Acreedor (prestamista) del emisor", "Empleado del emisor", "Socio con voto"], 1, "Le presta dinero al emisor."],
    ["¿Qué es el cupón?", ["El precio del bono", "El interés periódico que paga el bono", "Un descuento en comisiones", "El nombre del emisor"], 1, "Se expresa como porcentaje del valor nominal."],
    ["Un bono cupón cero…", ["Paga intereses cada mes", "No paga cupones; se compra con descuento", "No tiene vencimiento", "Es una acción"], 1, "La ganancia es la diferencia entre precio y valor nominal."],
    ["Los bonos no tienen ningún riesgo.", ["Verdadero", "Falso"], 1, "Tienen riesgo de crédito, de tasa, de inflación, de liquidez y otros."],
    { t: "num", p: "Un bono de valor nominal $100 paga un cupón de 6 % anual dividido en dos pagos semestrales. ¿Cuánto paga cada semestre?", r: 3, u: "$", tol: 0.001, e: "6 % ÷ 2 × 100 = $3." }
  ],
  res: ["Un bono es un préstamo dividido en títulos.", "Paga cupones sobre el valor nominal y lo devuelve al vencimiento.", "Hay bonos con cupón, cupón cero, de tasa fija, variable y real.", "Puedes venderlo antes, al precio del mercado.", "Riesgos: crédito, tasa, inflación, liquidez, reinversión y tipo de cambio."],
  g: ["bono", "cupon", "valor-nominal", "vencimiento", "bono-cupon-cero", "riesgo-credito", "renta-fija"], h: ["C10"] },

{ n: "2.7", t: "Bonos del gobierno de México", min: 45, e: true,
  sit: "Diego decide que su primer paso será comprar CETES. En Cetesdirecto ve también Bonos M, Udibonos y Bondes, y no entiende la diferencia. ¿Cuál conviene para qué?",
  obj: ["Describir los CETES, Bonos M, Udibonos y Bondes.", "Calcular el precio y la ganancia de un CETE.", "Elegir el tipo de valor gubernamental según el objetivo y el plazo."],
  exp: `## La deuda del Gobierno Federal

El Gobierno Federal de México se financia en parte emitiendo **valores gubernamentales**. Los coloca **Banxico**, como agente financiero del gobierno, mediante **subastas** en las que participan bancos, casas de bolsa y otros inversionistas institucionales. Después, esos valores se negocian en el mercado secundario. Como el gobierno puede cobrar impuestos y emite en su propia moneda, la deuda gubernamental en pesos se considera el instrumento de **menor riesgo de crédito** del país. Pero recuerda: menor riesgo de crédito no significa ausencia de otros riesgos (tasa, inflación).

## CETES

Los **Certificados de la Tesorería de la Federación (CETES)** son el instrumento más conocido:

- **Valor nominal**: $10 por título.
- **Plazos**: los más comunes son **28, 91, 182 y 364 días**; también ha habido plazos más largos.
- **No pagan cupones**: se compran con **descuento** y al vencer pagan $10. La ganancia es la diferencia.
- **Riesgo bajo de crédito** y riesgo de tasa pequeño por su plazo corto.

**Cómo se calcula el precio.** Si un CETE a 28 días tiene un rendimiento anual de 7 %, el precio es:

precio = 10 ÷ (1 + 0.07 × 28 ÷ 360) = 10 ÷ 1.005444 ≈ **$9.9459**

La convención en México usa años de **360 días** para estos cálculos. Ganas $10 − $9.9459 = $0.0541 por título en 28 días. Si inviertes $10,000, compras unos 1,005 títulos y al vencer recibes unos $10,050, antes de impuestos.

Al vencer, puedes **reinvertir** automáticamente en otro CETE: con el tiempo, eso equivale a ganar interés sobre el interés.

## Bonos M

Los **Bonos de Desarrollo del Gobierno Federal con tasa de interés fija (Bonos M)**:

- **Valor nominal**: $100.
- **Cupón fijo** pagado cada **182 días** (aproximadamente cada seis meses).
- **Plazos largos**: se emiten a plazos de 3, 5, 10, 20 y 30 años, entre otros.
- Son la principal referencia de tasas de largo plazo en México.

Como su cupón es fijo y su plazo es largo, su **precio cambia bastante cuando cambian las tasas** (lección 2.9). Si los mantienes hasta el vencimiento, recibes lo pactado; si vendes antes, puedes ganar o perder.

## Udibonos

Los **Udibonos** son bonos de largo plazo **denominados en UDIS** (Unidades de Inversión). La **UDI** es una unidad de valor que publica Banxico y que **aumenta todos los días según la inflación** (medida con el INPC del INEGI). Por eso los Udibonos protegen contra la inflación:

- Su valor nominal es de **100 UDIS**.
- Pagan un **cupón real** fijo cada 182 días, sobre el valor en UDIS.
- Al convertir a pesos, tanto los cupones como el valor nominal crecen con la inflación.

Son útiles para objetivos de largo plazo en los que te interesa conservar el **poder de compra**, como el retiro. Su precio también se mueve con las tasas reales.

## Bondes

Los **Bonos de Desarrollo del Gobierno Federal (Bondes)** son de **tasa variable**: su cupón se ajusta periódicamente según una tasa de referencia del mercado de dinero (en las emisiones recientes, la TIIE de fondeo a un día, en los Bondes F). Por eso su precio cambia poco cuando cambian las tasas, y sus intereses suben cuando suben las tasas y bajan cuando bajan. {{v:2026|banxico}}

## Comparación

| Instrumento | Valor nominal | Pago de intereses | Plazo típico | Protege contra… | Sensibilidad del precio a las tasas |
|---|---|---|---|---|---|
| CETES | $10 | Descuento al vencer | 28 días a 1 año | Poco riesgo de tasa | Muy baja |
| Bonos M | $100 | Cupón fijo semestral | 3 a 30 años | — | Alta |
| Udibonos | 100 UDIS | Cupón real semestral | 3 a 30 años | Inflación | Alta (en tasa real) |
| Bondes | $100 | Cupón variable | 1 a 5 años aprox. | Subidas de tasas | Baja |

## ¿Cuál para qué?

- **Dinero de corto plazo o fondo de emergencia**: CETES de 28 días o instrumentos de liquidez diaria. Ojo: en Cetesdirecto, si vendes antes del vencimiento puede haber reglas y costos; revisa sus condiciones.
- **Metas de 1 a 3 años**: CETES de mayor plazo o Bondes.
- **Metas de largo plazo protegidas contra la inflación**: Udibonos.
- **Quien cree que las tasas van a bajar y puede aguantar volatilidad**: Bonos M (nadie sabe con certeza qué harán las tasas).

## Cómo comprarlos

1. **Cetesdirecto**: programa del Gobierno de México para comprar valores gubernamentales sin intermediarios, con montos desde **$100** {{v:2026|cetesdirecto}}, sin comisiones por la compra según sus condiciones vigentes.
2. **Casas de bolsa y bancos**: muchos ofrecen CETES y bonos, a veces con montos mínimos o comisiones.
3. **Fondos de inversión de deuda gubernamental**: compras una parte de un fondo que invierte en estos valores (módulo 3).

## Impuestos

Los intereses de los valores gubernamentales pagan **ISR**. Las instituciones aplican una **retención** sobre el capital invertido, cuya tasa fija cada año el Congreso en la Ley de Ingresos, y al final del año te entregan una constancia con tus intereses reales. Lo verás en la lección 6.7. {{v:2026|sat}}`,
  clave: "**CETES**: $10 de valor nominal, plazos cortos, se compran con descuento: precio = 10 ÷ (1 + tasa × días ÷ 360). **Bonos M**: tasa fija, cupón semestral, largo plazo. **Udibonos**: en UDIS, protegen contra la inflación. **Bondes**: tasa variable. Se compran en **Cetesdirecto**, casas de bolsa, bancos o fondos.",
  mx: "Banxico publica los **resultados de las subastas** semanales de CETES y los rendimientos de los demás valores; Cetesdirecto muestra las tasas vigentes para personas físicas. La **UDI** la publica Banxico diariamente. Verifica tasas, montos mínimos y reglas antes de invertir. {{v:2026|banxico}}",
  ej: { p: "Diego invierte $5,000 en CETES a 28 días con un rendimiento anual de 7.20 % (tasa supuesta para el ejemplo).",
    pasos: ["Precio: 10 ÷ (1 + 0.072 × 28 ÷ 360) = 10 ÷ 1.0056 ≈ $9.9443.", "Títulos: 5,000 ÷ 9.9443 ≈ 502.8 → compra 502 títulos (el resto queda en efectivo).", "Invierte: 502 × 9.9443 ≈ $4,992.04.", "Al vencer recibe: 502 × 10 = $5,020.", "Ganancia bruta: 5,020 − 4,992.04 ≈ $27.96 en 28 días, antes de impuestos."],
    r: "Unos $28 de ganancia bruta en 28 días por $4,992 invertidos (≈ 7.2 % anual); si reinvierte cada mes, el interés se va componiendo." },
  real: { t: "Los CETES se emitieron por primera vez en 1978. Hoy Banxico realiza subastas semanales y publica las tasas de rendimiento; Cetesdirecto permite a personas físicas comprar valores gubernamentales desde montos bajos sin intermediarios.", f: "Banco de México y Cetesdirecto", u: "https://www.cetesdirecto.com", v: "2026" },
  err: ["Creer que los Bonos M de largo plazo no pueden bajar de precio.", "Confundir el rendimiento anual de un CETE con lo que ganas en 28 días.", "Olvidar que los intereses pagan ISR.", "Usar Bonos M de 30 años para dinero que necesitarás el próximo año."],
  act: { p: "Usa la calculadora C10: con un rendimiento de 7 % anual, ¿cuál es el precio de un CETE a 91 días? ¿Cuántos títulos compras con $20,000 y cuánto recibes al vencer?", s: "Precio = 10 ÷ (1 + 0.07 × 91 ÷ 360) ≈ $9.8261. Títulos: 20,000 ÷ 9.8261 ≈ 2,035 títulos (≈ $19,996). Al vencer: 2,035 × 10 = $20,350, antes de impuestos." },
  q: [
    ["¿Cuál es el valor nominal de un CETE?", ["$1", "$10", "$100", "100 UDIS"], 1, "Cada CETE vale $10 al vencimiento."],
    ["¿Qué instrumento protege contra la inflación?", ["CETES", "Bonos M", "Udibonos", "Bondes"], 2, "Están denominados en UDIS, que suben con la inflación."],
    ["Los Bonos M pagan…", ["Un cupón fijo cada 182 días", "Nada hasta el vencimiento", "Un cupón que cambia cada día", "Dividendos"], 0, "Son de tasa fija con cupón semestral."],
    ["¿Qué instrumento tiene tasa variable?", ["CETES", "Bondes", "Udibonos", "Bonos M"], 1, "Su cupón se ajusta con una tasa de referencia."],
    { t: "num", p: "Calcula el precio de un CETE de $10 a 28 días con rendimiento anual de 9 % (usa años de 360 días).", r: 9.9305, u: "$", tol: 0.0005, e: "10 ÷ (1 + 0.09 × 28 ÷ 360) = 10 ÷ 1.007 = $9.9305." }
  ],
  res: ["Los valores gubernamentales los coloca Banxico en subastas.", "CETES: $10, corto plazo, con descuento.", "Bonos M: tasa fija y largo plazo; Udibonos: protegidos contra la inflación; Bondes: tasa variable.", "Se compran en Cetesdirecto, casas de bolsa, bancos o fondos.", "Sus intereses pagan ISR; verifica tasas y reglas vigentes."],
  g: ["cete", "cetesdirecto", "bonos-m", "udibono", "udi", "bondes", "banxico"], h: ["C10"] },

{ n: "2.8", t: "Bonos corporativos y calificaciones", min: 35,
  sit: "Diego ve dos bonos: uno del gobierno que paga 9 % y uno de Aerolíneas Colibrí (ficticia) que paga 14 %. «¡Cinco puntos más!», piensa. ¿Por qué pagaría tanto más una empresa? ¿Hay trampa?",
  obj: ["Explicar por qué los bonos corporativos pagan más que los gubernamentales.", "Interpretar las calificaciones crediticias.", "Identificar señales de riesgo en un bono corporativo."],
  exp: `## Más tasa, más riesgo

Las empresas también se financian con deuda. En México lo hacen sobre todo con **certificados bursátiles** de corto y largo plazo; en otros países, con *corporate bonds*. Como una empresa tiene más probabilidad de no pagar que el gobierno, los inversionistas exigen una **tasa más alta** para prestarle. La diferencia entre la tasa de un bono corporativo y la de un bono del gobierno al mismo plazo se llama **diferencial** o **sobretasa** (*spread*). Cuanto más riesgosa es la empresa, mayor es la sobretasa.

Así que no hay trampa en el 14 % de Aerolíneas Colibrí: hay **riesgo**. Ese rendimiento extra es el pago por aceptar la posibilidad de que la empresa no pague.

## Las calificaciones crediticias

Para ayudar a medir ese riesgo existen las **calificadoras**: empresas como **S&P Global Ratings, Moody's, Fitch Ratings y HR Ratings**, entre otras, que analizan a los emisores y les asignan una **calificación crediticia**. La escala (simplificada, con la nomenclatura de S&P y Fitch) es:

| Calificación | Significado | Grupo |
|---|---|---|
| AAA | Capacidad de pago extremadamente fuerte | Grado de inversión |
| AA | Muy fuerte | Grado de inversión |
| A | Fuerte, algo sensible a cambios económicos | Grado de inversión |
| BBB | Adecuada; es el último escalón del grado de inversión | Grado de inversión |
| BB | Vulnerable en condiciones adversas | Grado especulativo |
| B | Más vulnerable | Grado especulativo |
| CCC / CC / C | Alto riesgo de impago | Grado especulativo |
| D | En incumplimiento | Impago |

Moody's usa una escala parecida con otra notación (Aaa, Aa, A, Baa, Ba, B, Caa…). Los signos «+» y «−» (o los números 1, 2, 3 en Moody's) afinan cada escalón.

- **Grado de inversión**: de BBB− hacia arriba. Muchos fondos y aseguradoras solo pueden comprar bonos en este grupo.
- **Grado especulativo** («bonos basura» o *high yield*): de BB+ hacia abajo. Pagan más porque el riesgo de impago es mayor.

## Escala global y escala nacional

En México verás dos tipos de calificación:

- **Escala global**: compara emisores de todo el mundo. La calificación del gobierno de México en moneda extranjera suele ser el «techo» de lo que puede tener una empresa mexicana en escala global.
- **Escala nacional**: compara emisores dentro de México, y se identifica con «mx» (por ejemplo, «mxAAA» o «AAA(mex)»). Una empresa puede ser AAA en escala nacional y BBB en escala global.

## Las calificaciones no son garantía

Las calificaciones son **opiniones**, útiles pero imperfectas:

- Pueden **reaccionar tarde**: varias empresas han caído en impago poco después de tener calificaciones aceptables.
- En la crisis de 2008, muchos instrumentos hipotecarios tenían calificación AAA y perdieron gran parte de su valor.
- La calificadora la paga normalmente el emisor, lo que genera un posible conflicto de interés.

Por eso conviene complementar la calificación con un análisis propio: ¿cuánto debe la empresa en relación con lo que gana? ¿tiene efectivo para los próximos vencimientos? ¿su negocio es estable o cíclico? Lo verás en el módulo 7.

## Señales de alerta en un bono corporativo

- Un rendimiento **mucho más alto** que el de bonos parecidos: el mercado ve riesgo.
- Rebajas recientes de calificación.
- Deuda creciente y utilidades que bajan.
- Vencimientos grandes próximos sin efectivo suficiente para pagarlos.
- Bonos con poca **liquidez**: puede ser difícil venderlos antes de su vencimiento.

## Qué pasa si una empresa no paga

Si una empresa incumple, entra en un proceso de **reestructura** o de **concurso mercantil** (la quiebra en México). Los tenedores de bonos cobran antes que los accionistas, pero normalmente reciben solo una parte de lo que se les debía, y después de mucho tiempo. Esa parte se llama **tasa de recuperación** y varía mucho: puede ser cercana al 70 % o casi nula. Algunos bonos tienen garantías específicas (activos que respaldan el pago), lo que mejora la recuperación.

## Cómo invierte una persona común en bonos corporativos

Comprar bonos corporativos individuales suele requerir montos altos y conocimiento. La forma más común para una persona es un **fondo de inversión de deuda corporativa** o un **ETF de bonos**, que reparte el riesgo entre muchos emisores. Así, si uno no paga, el daño se diluye.

## Una regla práctica

Si un bono rinde varios puntos más que bonos parecidos del mismo plazo y calificación, pregúntate qué sabe el mercado que tú no sabes. Muchas veces la respuesta está en el último reporte trimestral de la empresa, en un evento relevante reciente o en una nota de la calificadora. Rendimiento alto y riesgo alto casi siempre viajan juntos.

## Deuda corporativa en dólares

Algunas empresas mexicanas emiten bonos en dólares en mercados internacionales. Para un inversionista que gasta en pesos, esos bonos agregan riesgo cambiario: si el peso se fortalece, el valor en pesos de los cupones y del principal baja. Y para la empresa emisora, si sus ingresos son en pesos y su deuda en dólares, una devaluación encarece su deuda, lo que aumenta el riesgo de crédito.`,
  clave: "Los **bonos corporativos** pagan una **sobretasa** sobre los del gobierno por su mayor **riesgo de crédito**. Las **calificadoras** (S&P, Moody's, Fitch, HR Ratings) los califican de AAA a D: **grado de inversión** (BBB− o mejor) y **grado especulativo** (BB+ o peor). Las calificaciones son opiniones útiles, no garantías.",
  mx: "Las empresas mexicanas emiten **certificados bursátiles** en la BMV y BIVA, con calificaciones en **escala nacional** (por ejemplo «mxAAA» o «AAA(mex)»). Las calificadoras que operan en México están autorizadas por la CNBV. Una persona suele invertir en deuda corporativa a través de **fondos de inversión de deuda**. {{v:2026|cnbv}}",
  ej: { p: "Un bono del gobierno a 3 años rinde 9 % y uno de Aerolíneas Colibrí (ficticia), calificado BB, rinde 14 %. Diego invierte $10,000 por 3 años. Compara dos escenarios para el bono corporativo: la empresa paga todo, o quiebra al final del año 2 y se recupera el 40 % del principal.",
    pasos: ["Gobierno: intereses de 3 años ≈ 3 × 900 = $2,700; recibe $12,700 en total (simplificado, sin reinvertir).", "Corporativo, si paga: 3 × 1,400 = $4,200 de intereses; recibe $14,200.", "Corporativo con quiebra: cobra 2 años de intereses (2,800) y recupera 40 % de 10,000 (4,000): recibe $6,800.", "Diferencia entre los dos escenarios corporativos: $14,200 contra $6,800."],
    r: "El 14 % solo compensa si la empresa paga; si quiebra, Diego termina con $6,800 de $10,000. La tasa extra es el precio del riesgo." },
  real: { t: "En 2020, varias calificadoras bajaron la calificación de Petróleos Mexicanos (Pemex) por debajo del grado de inversión en escala global, lo que obligó a algunos fondos a vender sus bonos y elevó el costo de financiamiento de la empresa.", f: "Comunicados de Moody's y Fitch Ratings sobre Pemex (2020)", u: "https://www.fitchratings.com", v: "2020" },
  err: ["Elegir un bono solo porque paga la tasa más alta.", "Creer que una calificación AAA elimina todo riesgo.", "Confundir escala nacional con escala global.", "Concentrar mucho dinero en bonos de una sola empresa."],
  act: { p: "Ordena del menor al mayor riesgo de crédito: BB+, AAA, B, A−, BBB, CCC.", s: "AAA → A− → BBB → BB+ → B → CCC. El límite del grado de inversión está en BBB−." },
  q: [
    ["¿Por qué un bono corporativo suele pagar más que uno del gobierno?", ["Porque las empresas son más generosas", "Porque tiene mayor riesgo de crédito", "Porque no paga impuestos", "Porque dura menos"], 1, "La sobretasa compensa el riesgo de impago."],
    ["¿Cuál es la calificación más baja del grado de inversión?", ["AAA", "A", "BBB−", "BB+"], 2, "De BBB− hacia arriba es grado de inversión."],
    ["Un bono calificado B pertenece al…", ["Grado de inversión", "Grado especulativo", "Mercado de acciones", "Gobierno"], 1, "De BB+ hacia abajo es grado especulativo."],
    ["Una calificación AAA garantiza que el bono no perderá valor.", ["Verdadero", "Falso"], 1, "Es una opinión; en 2008 muchos AAA perdieron valor."],
    ["En una quiebra, los tenedores de bonos cobran…", ["Después de los accionistas", "Antes que los accionistas, aunque a veces solo una parte", "Siempre el 100 %", "Nunca"], 1, "Tienen prioridad sobre los accionistas, pero la recuperación varía."]
  ],
  res: ["Los bonos corporativos pagan una sobretasa por su riesgo de crédito.", "Las calificaciones van de AAA a D; BBB− es el límite del grado de inversión.", "En México hay escala nacional («mx») y escala global.", "Las calificaciones son opiniones y pueden llegar tarde.", "Para una persona, un fondo de deuda diversificado reduce el riesgo de un solo emisor."],
  g: ["calificacion-crediticia", "calificadora", "riesgo-credito", "bono", "concurso-mercantil"], h: [] },

{ n: "2.9", t: "Precio y tasa: la relación inversa", min: 45, e: true,
  sit: "Diego compró un Bono M a $100 con cupón de 8 %. Meses después, Banxico sube las tasas y su app muestra que el bono vale $94. «¡Pero si es deuda del gobierno!», protesta. ¿Por qué bajó y qué debería hacer?",
  obj: ["Explicar por qué el precio de un bono baja cuando suben las tasas y sube cuando bajan.", "Calcular el precio de un bono descontando sus flujos.", "Explicar la idea de duración: por qué los bonos largos se mueven más."],
  exp: `## La intuición

Imagina que compraste un bono que paga un cupón de **8 %** anual. Al día siguiente, el gobierno emite bonos nuevos, iguales al tuyo, pero que pagan **10 %**. Si quisieras vender tu bono, ¿quién te pagaría $100 por un bono que paga 8 % si por $100 puede comprar uno que paga 10 %? Nadie. Para venderlo tendrías que **bajar el precio** hasta que, a ese precio menor, tu bono rinda lo mismo que los nuevos, es decir, 10 %.

Al revés: si las tasas bajan al 6 %, tu bono que paga 8 % se vuelve más atractivo, y otros inversionistas estarían dispuestos a pagar **más de $100** por él.

**Regla fundamental: cuando las tasas de mercado suben, los precios de los bonos que ya existen bajan; cuando las tasas bajan, sus precios suben.**

## El cálculo: valor presente

El precio de un bono es el **valor presente** de todo lo que va a pagar, descontado a la tasa que exige hoy el mercado. El valor presente de un pago futuro es:

valor presente = pago ÷ (1 + tasa)^t

donde t es el número de periodos hasta el pago. El precio del bono es la suma del valor presente de todos sus cupones y del valor nominal.

**Ejemplo sencillo**: bono a 2 años, valor nominal $100, cupón anual de 8 %, y la tasa de mercado sube a 10 %.

- Cupón del año 1: 8 ÷ 1.10 = 7.27
- Cupón y valor nominal del año 2: 108 ÷ 1.10² = 108 ÷ 1.21 = 89.26
- Precio: 7.27 + 89.26 = **$96.53**

Si la tasa de mercado bajara a 6 %:

- 8 ÷ 1.06 = 7.55
- 108 ÷ 1.06² = 108 ÷ 1.1236 = 96.12
- Precio: **$103.67**

Si la tasa de mercado fuera igual al cupón (8 %), el precio sería exactamente $100: el bono cotiza **a la par**. Por encima de $100 se dice que cotiza **sobre la par**, y por debajo, **bajo la par**.

## Duración: por qué los bonos largos se mueven más

No todos los bonos reaccionan igual. Un bono que vence en 2 años sufre poco con una subida de tasas, porque pronto te devolverán tus $100 y podrás invertirlos a la nueva tasa. Un bono que vence en 30 años sufre mucho, porque estarás «atrapado» con el cupón viejo durante décadas.

La medida de esta sensibilidad se llama **duración**. Sin entrar en la fórmula, una regla práctica es: **si la duración de un bono es de 7 años, una subida de 1 punto en las tasas hace caer su precio aproximadamente 7 %**. Los bonos más largos y con cupones más bajos tienen más duración. Los CETES, por su plazo corto, tienen duración muy baja; los Bonos M a 30 años, muy alta.

| Bono (cupón 8 %) | Precio si la tasa sube a 10 % | Caída aproximada |
|---|---|---|
| A 2 años | ≈ $96.5 | ≈ −3.5 % |
| A 10 años | ≈ $87.7 | ≈ −12.3 % |
| A 30 años | ≈ $81.1 | ≈ −18.9 % |

(Con pago anual de cupones; puedes comprobarlo en la calculadora C10 y en el simulador S6.)

## ¿Perdió dinero Diego?

Depende de lo que haga:

- **Si mantiene el bono hasta el vencimiento**, y el gobierno paga (lo esperable), recibirá todos sus cupones de 8 % y sus $100. La baja de precio es una **pérdida en papel** que desaparece al acercarse el vencimiento, porque el precio converge a $100. Lo que sí pierde es la **oportunidad** de haber ganado 10 % en lugar de 8 %.
- **Si vende hoy**, convierte esa pérdida en real.

Por eso es importante que el **plazo** de un bono coincida con el plazo en que necesitarás el dinero. Si vas a necesitar el dinero en un año, un bono a 30 años es una mala elección aunque sea del gobierno.

## Qué mueve las tasas

Las tasas de mercado dependen principalmente de:

- La **tasa objetivo de Banxico**, que influye sobre todo en las tasas de corto plazo.
- Las **expectativas de inflación**: si se espera más inflación, los inversionistas exigen más tasa.
- El **riesgo del emisor** y el **riesgo país**.
- Las **tasas de Estados Unidos**, por la competencia por el capital internacional.

## El otro lado: bonos para ganar con bajas de tasa

La relación inversa también funciona a favor: quien compra bonos largos antes de que las tasas bajen obtiene, además de los cupones, una ganancia de precio. Pero adivinar el rumbo de las tasas es tan difícil como adivinar el de las acciones. Para la mayoría de las personas, lo sensato es elegir el plazo de los bonos según el plazo de sus metas y no intentar apostar con ellos.`,
  clave: "El **precio** de un bono y la **tasa de mercado** se mueven en sentido **contrario**. Precio = suma de los flujos futuros ÷ (1 + tasa)^t. Si la tasa = cupón, el bono vale su valor nominal (**a la par**). La **duración** mide la sensibilidad: los bonos **largos** se mueven mucho más. Si mantienes el bono hasta el vencimiento y el emisor paga, recibes lo pactado.",
  mx: "Cuando **Banxico** sube o baja su tasa objetivo, o cuando cambian las expectativas de inflación y las tasas de Estados Unidos, se mueven los precios de los **Bonos M** y **Udibonos**. Los **CETES** cortos casi no cambian de precio y los **Bondes** de tasa variable tampoco. Puedes consultar la tasa objetivo vigente en el sitio de Banxico. {{v:2026|banxico}}",
  ej: { p: "Diego compró un bono a 3 años, valor nominal $100, cupón anual de 8 %, a $100. Al día siguiente la tasa de mercado para ese plazo sube a 9 %. ¿Cuál es el nuevo precio?",
    pasos: ["Año 1: 8 ÷ 1.09 = 7.34.", "Año 2: 8 ÷ 1.09² = 8 ÷ 1.1881 = 6.73.", "Año 3: 108 ÷ 1.09³ = 108 ÷ 1.2950 = 83.40.", "Precio: 7.34 + 6.73 + 83.40 = $97.47."],
    r: "El bono baja a unos $97.47 (−2.5 %). Si Diego lo mantiene 3 años, igual cobra sus cupones y sus $100." },
  real: { t: "En 2022, cuando los bancos centrales subieron las tasas con rapidez para combatir la inflación, los índices amplios de bonos de Estados Unidos tuvieron una de sus peores caídas anuales registradas (alrededor de −13 % el índice Bloomberg U.S. Aggregate), y los bonos de largo plazo cayeron mucho más.", f: "Bloomberg U.S. Aggregate Bond Index, rendimiento de 2022", u: "https://www.bloomberg.com/professional/product/indices/", v: "2022" },
  err: ["Creer que la deuda del gobierno no puede bajar de precio.", "Comprar bonos de largo plazo con dinero que se necesitará pronto.", "Vender en pánico un bono de buena calidad que se piensa mantener al vencimiento.", "Intentar adivinar las tasas para ganar con los bonos."],
  act: { p: "Con la calculadora C10 o el simulador S6, calcula el precio de un bono de valor nominal $100, cupón 8 % (pago semestral), a 10 años, con tasas de mercado de 6 %, 8 % y 10 %.", s: "Con tasa de 6 %: ≈ $114.88 (sobre la par). Con 8 %: $100 (a la par). Con 10 %: ≈ $87.54 (bajo la par). El mismo cambio de 2 puntos mueve el precio unos 13–15 %." },
  q: [
    ["Si las tasas de mercado suben, el precio de los bonos existentes…", ["Sube", "Baja", "No cambia", "Se duplica"], 1, "Relación inversa entre precio y tasa."],
    ["Un bono cotiza «a la par» cuando…", ["La tasa de mercado es igual a su cupón", "Vence hoy", "No paga cupones", "Es del gobierno"], 0, "Entonces su precio es igual a su valor nominal."],
    ["¿Qué bono es más sensible a un cambio de tasas?", ["Un CETE a 28 días", "Un Bono M a 30 años", "Un Bonde", "Todos igual"], 1, "A mayor plazo, mayor duración."],
    ["Si mantienes un bono del gobierno hasta su vencimiento, una subida de tasas no cambia los pagos que recibirás.", ["Verdadero", "Falso"], 0, "Recibes los cupones y el valor nominal pactados; solo cambia el precio intermedio."],
    { t: "num", p: "Un bono a 1 año paga $106 al vencer (cupón de 6 % más valor nominal de $100). Si la tasa de mercado es 8 %, ¿cuál es su precio?", r: 98.15, u: "$", tol: 0.001, e: "106 ÷ 1.08 = $98.15." }
  ],
  res: ["Precio y tasa de los bonos se mueven en sentido contrario.", "El precio es el valor presente de los cupones y el valor nominal.", "Si la tasa de mercado es igual al cupón, el bono vale su valor nominal.", "La duración mide la sensibilidad: los bonos largos se mueven más.", "Elige el plazo de tus bonos según cuándo necesitarás el dinero."],
  g: ["bono", "tasa-interes", "duracion", "valor-presente", "bonos-m", "cupon"], h: ["S6", "C10"] }
], [
  ["Una acción representa…", ["Un préstamo", "Una parte del capital de una empresa", "Un seguro", "Un impuesto"], 1, "El accionista es dueño proporcional."],
  ["¿Qué significa la responsabilidad limitada del accionista?", ["Que no puede votar", "Que solo puede perder lo que invirtió", "Que no cobra dividendos", "Que la empresa no puede quebrar"], 1, "Su patrimonio personal está protegido."],
  ["Si una empresa quiebra, ¿quién cobra al último?", ["Los bancos", "Los tenedores de bonos", "Los accionistas", "Los trabajadores"], 2, "Los accionistas están al final de la fila."],
  ["¿Qué suelen tener las acciones de serie L en México?", ["Voto limitado", "Doble dividendo", "Garantía del gobierno", "Vencimiento"], 0, "Aunque cada empresa define sus series."],
  ["¿Qué es un ADR?", ["Un certificado en EE. UU. que representa acciones extranjeras", "Un bono mexicano", "Un índice", "Una comisión"], 0, "Permite negociar en dólares acciones de empresas extranjeras."],
  ["¿Quién decreta los dividendos?", ["La CNBV", "La asamblea de accionistas", "El director general por sí solo", "La bolsa"], 1, "Es una decisión de la asamblea."],
  ["En una OPI secundaria, el dinero va a…", ["La empresa", "Los accionistas que venden", "La CNBV", "Indeval"], 1, "En la secundaria venden los socios actuales."],
  ["Después de un split de 3 × 1, si tenías 100 acciones de $90, tienes…", ["100 acciones de $30", "300 acciones de $30", "300 acciones de $90", "33 acciones de $90"], 1, "El valor total sigue siendo $9,000."],
  ["Una recompra de acciones, con la misma utilidad total, hace que la UPA…", ["Baje", "Suba", "No cambie", "Desaparezca"], 1, "Hay menos acciones en circulación."],
  { t: "num", p: "Tienes 500 acciones de una empresa con 2 millones de acciones. Emite 500,000 nuevas y no compras. ¿Qué porcentaje tienes ahora?", r: 0.02, u: "%", tol: 0.01, e: "500 ÷ 2,500,000 = 0.0002 = 0.02 %." },
  ["Quien compra un bono es…", ["Socio", "Acreedor", "Empleado", "Regulador"], 1, "Le presta dinero al emisor."],
  ["¿Qué es un bono cupón cero?", ["Un bono que no paga cupones y se compra con descuento", "Un bono sin riesgo", "Un bono que no vence", "Una acción preferente"], 0, "Los CETES funcionan así."],
  ["¿Cuál es el valor nominal de un CETE?", ["$1", "$10", "$100", "$1,000"], 1, "Al vencer paga $10."],
  { t: "gen", g: "cete" },
  ["¿Qué instrumento gubernamental protege contra la inflación?", ["CETES", "Bonos M", "Udibonos", "Bondes"], 2, "Está denominado en UDIS."],
  ["¿Qué calificación es la última del grado de inversión?", ["AAA", "BBB−", "BB+", "B"], 1, "De BBB− hacia arriba."],
  ["Un bono corporativo paga más que uno del gobierno porque…", ["Tiene más riesgo de crédito", "Tiene menos riesgo", "No paga impuestos", "Es más líquido"], 0, "La sobretasa paga el riesgo de impago."],
  ["Si las tasas bajan, el precio de un Bono M existente…", ["Baja", "Sube", "No cambia", "Se vuelve cero"], 1, "Relación inversa."],
  { t: "num", p: "Un bono paga $108 dentro de un año (cupón de 8 % más $100). Si la tasa de mercado es 10 %, ¿cuál es su precio?", r: 98.18, u: "$", tol: 0.001, e: "108 ÷ 1.10 = $98.18." },
  ["¿Qué bono tiene mayor duración?", ["CETE a 28 días", "Bono M a 20 años", "Bonde a 2 años", "CETE a 91 días"], 1, "Mayor plazo, mayor sensibilidad a las tasas."],
  ["Las Bondes tienen…", ["Tasa fija", "Tasa variable", "Valor en UDIS", "Voto en asamblea"], 1, "Su cupón se ajusta con una tasa de referencia."]
]);
