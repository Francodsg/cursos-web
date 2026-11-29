// M1. Qué es la bolsa de valores y su historia
registrarModulo("M1", [
{ n: "1.1", t: "Qué es un mercado y qué es una bolsa", min: 35, e: true,
  sit: "Diego va al tianguis de los domingos. Ve que el precio del aguacate cambia según cuántos puestos lo venden y cuánta gente quiere comprarlo. Su prima, que trabaja en un banco, le dice: «La bolsa de valores funciona parecido, pero con pedacitos de empresas». ¿Tiene razón?",
  obj: ["Definir qué es un mercado y qué es una bolsa de valores.", "Explicar qué son los valores (acciones, bonos y otros títulos) y quién los negocia.", "Distinguir la bolsa de una empresa, de un banco y de un casino."],
  exp: `## Un mercado es un lugar de encuentro

Un **mercado** es cualquier lugar (físico o electrónico) donde se encuentran personas que quieren comprar algo con personas que quieren venderlo. El tianguis, una central de abastos, una página de compraventa de autos usados o una subasta son mercados. En todos pasa lo mismo: cada vendedor quiere el precio más alto posible, cada comprador quiere el precio más bajo posible y, cuando ambos coinciden, se hace una operación.

Los mercados existen porque facilitan los intercambios. Sin el tianguis, el productor de aguacate tendría que ir casa por casa buscando compradores, y cada familia tendría que ir al campo a buscar productores. El mercado reúne a todos en un mismo lugar, hace visibles los precios y reduce el tiempo y el costo de comprar y vender.

## Una bolsa de valores es un mercado de valores

Una **bolsa de valores** es un mercado organizado donde se compran y venden **valores**. En lenguaje financiero, un valor es un **título** que representa un derecho económico. Los principales son:

- **Acciones**: representan una parte de la propiedad de una empresa. Quien compra una acción se vuelve socio, aunque sea de una fracción diminuta.
- **Bonos y otros títulos de deuda**: representan un préstamo. Quien compra un bono le presta dinero a un gobierno o a una empresa a cambio de intereses.
- **Fondos cotizados (ETFs)**: canastas de muchos valores que se compran como si fueran una sola acción.
- **Otros instrumentos**: certificados de bienes raíces (FIBRAs), títulos de capital de desarrollo, certificados bursátiles, etcétera.

Tu prima tiene razón en lo esencial: la bolsa funciona como un mercado, con compradores, vendedores y precios que cambian. Pero tiene diferencias importantes con el tianguis:

| Tianguis | Bolsa de valores |
|---|---|
| Se negocian productos físicos | Se negocian títulos que representan derechos (propiedad o deuda) |
| Cada puesto pone su precio | Los precios se forman por el encuentro de miles de órdenes de compra y venta |
| Sin reglas formales de información | Las empresas deben publicar información financiera periódica |
| Cualquiera puede vender | Solo pueden cotizar empresas autorizadas, y solo intermediarios autorizados pueden operar |
| Nadie supervisa los precios | Un regulador (en México, la CNBV) supervisa y castiga abusos |

## Quién participa

En la bolsa hay varios tipos de participantes, que estudiaremos a detalle en la lección 1.9:

- **Emisoras**: las empresas o gobiernos que emiten los valores para conseguir dinero.
- **Inversionistas**: personas, fondos, Afores, aseguradoras y bancos que compran y venden valores.
- **Intermediarios**: casas de bolsa y bancos que reciben las órdenes de los inversionistas y las mandan a la bolsa. Una persona común no puede entrar directamente a la bolsa: necesita un intermediario autorizado.
- **La bolsa misma**: la empresa que opera el sistema donde se casan las órdenes (en México, la BMV y BIVA).
- **Reguladores y autoridades**: vigilan que se cumplan las reglas.
- **Instituciones de apoyo**: el depósito central de valores (Indeval), las calificadoras, los proveedores de precios.

## Lo que la bolsa no es

Es común confundir la bolsa con otras cosas. Conviene aclararlo desde el principio:

- **La bolsa no es la empresa en la que inviertes.** La Bolsa Mexicana de Valores no fabrica tortillas ni vende teléfonos: solo opera el mercado donde se negocian las acciones de las empresas que sí lo hacen.
- **La bolsa no es un banco.** Un depósito bancario tiene un rendimiento conocido y, hasta cierto límite, está protegido por el IPAB. Una acción no tiene rendimiento garantizado y no está protegida contra pérdidas.
- **La bolsa no es un casino**, aunque algunas personas la usen como tal. En un casino el resultado promedio es una pérdida para el jugador, porque la casa siempre tiene ventaja. En la bolsa, comprar una parte de empresas que generan ganancias ha dado históricamente rendimientos positivos a largo plazo, aunque con caídas fuertes en el camino y sin ninguna garantía. La diferencia está en lo que haces: comprar y vender sin análisis, con prisa y con dinero prestado se parece mucho más a apostar.

## Por qué los precios cambian todo el tiempo

En el tianguis, el precio del aguacate cambia por la temporada, las lluvias o la demanda. En la bolsa los precios cambian muchas veces por minuto porque llegan constantemente nuevas órdenes. Detrás de esas órdenes hay noticias, resultados de las empresas, cambios en las tasas de interés, expectativas y también emociones. Si más personas quieren comprar que vender a cierto precio, el precio sube; si más quieren vender, baja. Lo verás con detalle en el módulo 4.

## Un mercado regulado

Lo que hace especial a una bolsa es que está **organizada y regulada**. Las empresas que cotizan deben publicar reportes trimestrales y anuales, informar los eventos relevantes y cumplir reglas de gobierno corporativo. Los intermediarios deben estar autorizados, conocer a sus clientes y guardar sus valores en custodia. Y está prohibido usar información privilegiada o manipular precios. Estas reglas no eliminan el riesgo de perder dinero, pero sí buscan que todos jueguen con la misma información y que haya a quién acudir si algo sale mal.`,
  clave: "Una **bolsa de valores** es un mercado organizado y regulado donde se compran y venden **valores** (acciones, bonos, ETFs y otros títulos) a través de **intermediarios autorizados**. No es un banco ni la empresa en la que inviertes, y no garantiza rendimientos.",
  mx: "En México hay dos bolsas: la **Bolsa Mexicana de Valores (BMV)**, la más antigua, y la **Bolsa Institucional de Valores (BIVA)**, que empezó a operar en 2018. Ambas están supervisadas por la **CNBV**. Para comprar acciones necesitas una cuenta en una **casa de bolsa** o en un banco que ofrezca servicios de inversión.",
  ej: { p: "En un minuto llegan a la bolsa estas órdenes por una acción: Ana quiere vender a $51, Luis quiere comprar a $49, Marta quiere vender a $50 y Pedro quiere comprar a $50. ¿Hay alguna operación?",
    pasos: ["Ordena a los vendedores de menor a mayor precio: Marta $50, Ana $51.", "Ordena a los compradores de mayor a menor precio: Pedro $50, Luis $49.", "Compara el mejor comprador (Pedro, $50) con el mejor vendedor (Marta, $50): coinciden.", "Se realiza la operación entre Pedro y Marta a $50. Ana y Luis siguen esperando porque sus precios no coinciden."],
    r: "Se hace una operación a $50, que se convierte en el nuevo «precio» de la acción." },
  real: { t: "La Federación Mundial de Bolsas (WFE) agrupa a bolsas de todo el mundo y publica estadísticas de valor de mercado y operación. Las bolsas de Estados Unidos concentran la mayor parte del valor de mercado mundial.", f: "World Federation of Exchanges, estadísticas", u: "https://www.world-exchanges.org", v: "2025" },
  err: ["Creer que la bolsa es la dueña de las empresas que cotizan en ella.", "Pensar que una acción tiene un rendimiento garantizado como un depósito.", "Creer que puedes comprar directamente en la bolsa sin un intermediario.", "Confundir el precio de una acción con su valor real."],
  act: { p: "Haz una tabla con tres columnas (Tianguis, Banco, Bolsa) y compara: qué se compra, quién pone el precio, si hay rendimiento garantizado y quién supervisa.", s: "Tianguis: productos; cada puesto y la negociación ponen el precio; no hay rendimiento; supervisión mínima. Banco: depósitos y créditos; el banco fija las tasas; los depósitos tienen rendimiento pactado y protección del IPAB hasta un límite; supervisa la CNBV. Bolsa: valores; el precio surge del encuentro de órdenes; no hay rendimiento garantizado; supervisa la CNBV." },
  q: [
    ["¿Qué es una bolsa de valores?", ["Un banco que presta dinero", "Un mercado organizado donde se compran y venden valores", "Una empresa que fabrica productos", "Un fondo de inversión"], 1, "Es un mercado organizado y regulado de valores."],
    ["¿Qué representa una acción?", ["Un préstamo", "Una parte de la propiedad de una empresa", "Un seguro", "Una deuda del gobierno"], 1, "Quien tiene acciones es socio de la empresa."],
    ["Una persona puede comprar acciones directamente en la bolsa sin intermediario.", ["Verdadero", "Falso"], 1, "Se necesita una casa de bolsa o banco autorizado."],
    ["¿Quién supervisa el mercado de valores en México?", ["El INEGI", "La CNBV", "La Profeco", "El IMSS"], 1, "La Comisión Nacional Bancaria y de Valores."],
    ["Si el mejor comprador ofrece $49 y el mejor vendedor pide $50, ¿hay operación?", ["Sí, a $49.50", "Sí, a $50", "No, porque los precios no coinciden", "Sí, a $49"], 2, "Solo hay operación cuando el precio de compra alcanza al de venta."]
  ],
  res: ["Un mercado reúne a compradores y vendedores; la bolsa es un mercado organizado de valores.", "Los valores principales son acciones (propiedad) y bonos (deuda), además de ETFs y otros títulos.", "Se opera a través de intermediarios autorizados.", "La bolsa no es un banco, no es la empresa y no garantiza ganancias.", "Los precios cambian por la llegada constante de órdenes de compra y venta."],
  g: ["accion", "bono", "etf", "intermediario", "bmv", "biva", "cnbv", "precio"], h: ["S3"] },

{ n: "1.2", t: "Para qué sirve la bolsa", min: 40, e: true,
  sit: "Una cadena de farmacias quiere abrir 300 sucursales y necesita 2,000 millones de pesos. Diego se pregunta: ¿por qué no pide un préstamo al banco y ya? ¿Para qué vender acciones en la bolsa? ¿Y qué gana él, como pequeño ahorrador?",
  obj: ["Explicar las funciones de la bolsa para las empresas, los ahorradores y la economía.", "Distinguir el mercado primario del mercado secundario.", "Explicar por qué la liquidez del mercado secundario es importante."],
  exp: `## Tres beneficiados

La bolsa cumple funciones para tres grupos: las empresas que necesitan dinero, los ahorradores que quieren hacer crecer su dinero y la economía en general.

## Para las empresas: conseguir financiamiento

Una empresa que quiere crecer tiene básicamente dos formas de conseguir dinero de fuera:

1. **Deuda**: pedir un préstamo al banco o emitir bonos. Tiene que pagar intereses y devolver el dinero en una fecha, le vaya bien o mal.
2. **Capital**: vender una parte de la empresa a nuevos socios. No tiene que devolver el dinero ni pagar intereses fijos, pero los nuevos socios se vuelven dueños de una parte y tienen derecho a una parte de las ganancias futuras.

La bolsa permite hacer las dos cosas a gran escala: la empresa puede **emitir acciones** entre miles de inversionistas (capital) o **emitir bonos o certificados bursátiles** (deuda). Para una empresa grande, la bolsa suele dar acceso a montos mayores y a menores costos que un solo banco, porque reparte la inversión entre muchísimas personas e instituciones.

Volviendo a la cadena de farmacias: si pide 2,000 millones al banco, tendrá que pagar intereses cada mes aunque las nuevas sucursales tarden en ser rentables. Si emite acciones, el riesgo se reparte con los nuevos socios: si las sucursales fracasan, los accionistas pierden junto con los fundadores; si triunfan, comparten las ganancias. Muchas empresas usan una combinación de deuda y capital.

## Para los ahorradores: participar en el crecimiento

Para una persona como Diego, la bolsa ofrece la posibilidad de **ser socio** de empresas grandes con poco dinero, o de **prestarles** a gobiernos y empresas a cambio de intereses. Sin la bolsa, solo los muy ricos podrían comprar una parte de una gran empresa. Con la bolsa, cualquiera puede comprar desde una acción.

A cambio, el ahorrador asume riesgos: el precio puede bajar, la empresa puede ganar menos o quebrar. No hay ganancia garantizada. Lo que la historia muestra es que, a largo plazo y con diversificación, las acciones han dado rendimientos mayores que los depósitos y la deuda de corto plazo, precisamente como premio por asumir ese riesgo. Pero «a largo plazo» puede significar muchos años, con caídas de 30 %, 40 % o más en el camino.

## Para la economía: dirigir el ahorro hacia la inversión

La bolsa conecta el ahorro de millones de personas con las empresas que lo necesitan para invertir en fábricas, tiendas, tecnología o infraestructura. Además:

- **Revela precios**: el precio de una acción resume, en cada momento, lo que el mercado opina sobre el futuro de la empresa. Eso ayuda a dirigir el dinero hacia las empresas con mejores perspectivas.
- **Exige transparencia**: las empresas que cotizan deben publicar información financiera auditada y tener reglas de gobierno corporativo.
- **Facilita la propiedad compartida**: los fondos de retiro (en México, las Afores) invierten parte del ahorro de los trabajadores en la bolsa.

## Mercado primario y mercado secundario

Esta distinción es fundamental:

| | Mercado primario | Mercado secundario |
|---|---|---|
| Qué pasa | La empresa vende valores **nuevos** por primera vez | Los inversionistas se venden valores **entre sí** |
| A dónde va el dinero | A la empresa emisora | Al inversionista que vende |
| Ejemplo | Una oferta pública inicial (OPI) o una emisión de bonos | Diego compra 10 acciones que vende otro inversionista |
| Frecuencia | Ocasional | Todos los días, todo el día |

Cuando Diego compra una acción en su app, casi siempre está en el **mercado secundario**: le compra la acción a otro inversionista, no a la empresa. La empresa no recibe ni un peso de esa operación.

Entonces, ¿por qué le importa a la empresa el mercado secundario? Porque sin él, nadie querría comprar en el mercado primario. Si compras acciones en una oferta pública y luego no hay dónde venderlas, tu dinero queda atrapado. La posibilidad de vender rápido y a un precio justo, llamada **liquidez**, hace que los inversionistas estén dispuestos a invertir en primer lugar. Además, el precio en el mercado secundario determina a qué precio podrá la empresa emitir nuevas acciones en el futuro.

## Lo que la bolsa no resuelve

La bolsa no garantiza que las empresas que reciben dinero sean buenas, ni que el precio refleje siempre el valor correcto. Hay burbujas, pánicos, fraudes y errores, y los estudiaremos en el curso. Tampoco todas las empresas pueden o quieren cotizar: salir a bolsa cuesta (asesores, auditores, reportes, cuotas) y obliga a revelar información. Por eso muchas empresas grandes en México y en el mundo prefieren seguir siendo privadas.

## Un ejemplo con números

Imagina que una empresa vale hoy 10,000 millones de pesos y tiene 1,000 millones de acciones, es decir, $10 por acción. Si emite 200 millones de acciones nuevas a $10, recibe 2,000 millones y ahora tiene 1,200 millones de acciones. Los socios anteriores siguen teniendo las mismas acciones, pero ahora representan una proporción menor de la empresa: eso se llama **dilución**, y lo verás en la lección 2.5. A cambio, la empresa tiene 2,000 millones más para crecer. Si los usa bien y sus utilidades crecen más que la proporción en que se diluyó cada acción, todos ganan; si los desperdicia, todos pierden.`,
  clave: "La bolsa sirve para que las **empresas consigan financiamiento** (capital o deuda), para que los **ahorradores participen** en su crecimiento y para dirigir el ahorro hacia la inversión. En el **mercado primario** la empresa vende valores nuevos y recibe el dinero; en el **mercado secundario** los inversionistas se venden entre sí y la empresa no recibe nada, pero ese mercado da **liquidez**.",
  mx: "Las **Afores** invierten una parte del ahorro para el retiro de los trabajadores mexicanos en acciones y bonos que cotizan en bolsa, así que muchas personas son inversionistas indirectos aunque no lo sepan. Además, el Gobierno Federal financia una parte de su deuda emitiendo **CETES y bonos** que se colocan en subastas de Banxico y luego se negocian en el mercado secundario. {{v:2026|consar}}",
  ej: { p: "Farmacias Salud Total (empresa ficticia) emite 100 millones de acciones nuevas a $20 cada una. Seis meses después, Diego compra 50 de esas acciones a $23 en su app a otro inversionista.",
    pasos: ["Mercado primario: la empresa recibe 100 millones × $20 = $2,000 millones (antes de costos de la emisión).", "Mercado secundario: Diego paga 50 × $23 = $1,150, más comisión e IVA.", "Esos $1,150 van al inversionista que le vendió, no a la empresa.", "El precio subió de $20 a $23 porque más inversionistas quisieron comprar, pero la empresa no recibe esa diferencia."],
    r: "La empresa obtuvo $2,000 millones en el mercado primario; la compra de Diego en el secundario no le da dinero a la empresa, pero le da liquidez al mercado." },
  real: { t: "Las Afores administran una parte muy grande del ahorro de largo plazo en México y están entre los inversionistas institucionales más importantes de la BMV y BIVA; la CONSAR publica mensualmente sus activos y en qué invierten.", f: "CONSAR, información estadística del SAR", u: "https://www.gob.mx/consar", v: "2025" },
  err: ["Creer que cada vez que compras una acción le das dinero a la empresa.", "Pensar que una empresa que cotiza en bolsa es segura por ese simple hecho.", "Confundir financiarse con deuda y con capital.", "Olvidar que la liquidez también puede desaparecer en momentos de pánico."],
  act: { p: "Clasifica en primario o secundario: (a) el gobierno subasta CETES nuevos; (b) Diego vende sus CETES antes del vencimiento a otro inversionista; (c) una empresa hace su oferta pública inicial; (d) una Afore compra acciones de una empresa que cotiza desde hace 20 años.", s: "(a) primario; (b) secundario; (c) primario; (d) secundario." },
  q: [
    ["¿En qué mercado una empresa recibe el dinero de los inversionistas?", ["Secundario", "Primario", "En ambos", "En ninguno"], 1, "Solo en el mercado primario el dinero va al emisor."],
    ["Diego compra 10 acciones en su app a otro inversionista. ¿Qué mercado es?", ["Primario", "Secundario", "De derivados", "De divisas"], 1, "Las compras diarias entre inversionistas son mercado secundario."],
    ["¿Por qué es importante el mercado secundario para una empresa?", ["Porque le da dinero en cada operación", "Porque su liquidez hace que los inversionistas quieran comprar en el primario", "Porque fija sus impuestos", "No es importante"], 1, "Sin posibilidad de vender, pocos querrían invertir."],
    ["Financiarse con capital significa…", ["Pedir un préstamo", "Vender una parte de la empresa a nuevos socios", "Emitir bonos", "Pedir dinero al gobierno"], 1, "El capital se obtiene vendiendo acciones."],
    ["Las Afores invierten parte del ahorro para el retiro en la bolsa.", ["Verdadero", "Falso"], 0, "Invierten en acciones y bonos, entre otros instrumentos."]
  ],
  res: ["La bolsa financia a empresas y gobiernos, da opciones a los ahorradores y dirige el ahorro hacia la inversión.", "Las empresas pueden financiarse con deuda (bonos) o con capital (acciones).", "En el mercado primario el emisor recibe el dinero.", "En el mercado secundario se negocian valores ya emitidos entre inversionistas.", "La liquidez del secundario hace posible el primario."],
  g: ["mercado-primario", "mercado-secundario", "liquidez", "emisora", "afore", "opi"], h: [] },

{ n: "1.3", t: "Los orígenes: Brujas y Ámsterdam", min: 40,
  sit: "Diego lee que la palabra «bolsa» viene del apellido de una familia de Brujas, en la actual Bélgica, y que la primera acción se emitió en Ámsterdam hace más de 400 años. ¿Cómo empezó todo esto?",
  obj: ["Describir el origen de la palabra «bolsa» y de los primeros mercados de títulos.", "Explicar qué fue la Compañía Neerlandesa de las Indias Orientales (VOC) y por qué es importante.", "Reconocer en la historia ideas que siguen vigentes: riesgo compartido, mercado secundario y especulación."],
  exp: `## Antes de las acciones

Desde la Antigüedad hubo préstamos, deudas y socios que compartían negocios. En la Roma antigua existían sociedades de publicanos que cobraban impuestos y repartían ganancias entre sus socios. En las ciudades italianas de la Edad Media, como Venecia y Génova, los gobiernos emitían deuda que los ciudadanos podían comprar y vender. Pero faltaba algo: un lugar fijo y organizado donde muchas personas se reunieran a negociar estos títulos.

## Brujas y la familia Van der Beurse

En los siglos XIII a XV, la ciudad de **Brujas** (en la actual Bélgica) era un gran centro comercial de Europa. Los comerciantes de distintos países se reunían frente a una posada que pertenecía a la familia **Van der Beurse**, cuyo escudo tenía tres bolsas de dinero. Ahí intercambiaban información, letras de cambio y acuerdos de pago. Con el tiempo, «ir a la Beurse» pasó a significar ir al lugar donde se hacían negocios financieros. De ahí vienen las palabras **bolsa** en español, *bourse* en francés y *Börse* en alemán. La historia exacta tiene versiones distintas, pero el origen del nombre en Brujas es ampliamente aceptado.

Después, el centro comercial se movió a **Amberes**, donde en el siglo XVI se construyó un edificio específico para que los comerciantes se reunieran a negociar.

## Ámsterdam y la VOC

El gran salto ocurrió en **Ámsterdam**. En 1602, varias compañías comerciales neerlandesas se unieron para formar la **Compañía Neerlandesa de las Indias Orientales**, conocida por sus siglas en neerlandés: **VOC**. Su negocio era organizar viajes a Asia para traer especias, telas y otros productos muy valiosos en Europa.

Esos viajes eran muy caros y peligrosos: un barco podía hundirse, ser atacado o volver vacío. Ningún comerciante quería arriesgar toda su fortuna en un solo viaje. La solución fue genial:

1. **Repartir el riesgo**: la VOC vendió participaciones a cualquiera que quisiera invertir, desde ricos comerciantes hasta sirvientes. Así, si un barco se perdía, la pérdida se repartía entre miles de personas.
2. **Una empresa permanente**: a diferencia de compañías anteriores, que se disolvían después de cada viaje, la VOC tenía capital permanente. Los socios no podían retirar su dinero cuando quisieran.
3. **Un mercado para vender**: como no podían pedir su dinero de vuelta a la compañía, los socios empezaron a vender sus participaciones a otras personas. Así nació un **mercado secundario** de acciones, que se negociaba primero en un puente y en la calle, y desde 1611 en un edificio construido para ello: la **Bolsa de Ámsterdam**.

Por eso la VOC se considera la primera empresa con acciones negociadas de forma continua, y Ámsterdam la primera bolsa de valores moderna.

## Ideas del siglo XVII que siguen vivas

Lo más interesante es que muchas prácticas actuales aparecieron muy pronto:

- **Dividendos**: la VOC repartía parte de sus ganancias a los socios, a veces en dinero y a veces en especias.
- **Especulación**: había personas que compraban acciones no por los dividendos, sino para venderlas más caras.
- **Contratos a futuro y opciones**: los comerciantes de Ámsterdam acordaban comprar o vender acciones en una fecha futura a un precio fijado hoy.
- **Ventas en corto**: el comerciante Isaac Le Maire organizó en 1609 una apuesta a la baja contra la VOC, lo que llevó a una de las primeras prohibiciones de este tipo de operaciones.
- **Manías**: la famosa «tulipomanía» de 1636–1637, cuando los bulbos de tulipán alcanzaron precios exagerados, suele citarse como una de las primeras burbujas especulativas, aunque los historiadores discuten cuán grande fue realmente.

## Por qué importa esta historia

La VOC resolvió el mismo problema que hoy resuelve la bolsa: **cómo financiar proyectos grandes y riesgosos repartiendo el riesgo entre muchas personas, y cómo permitir que esas personas vendan su parte sin que la empresa tenga que devolver el dinero**. También nos recuerda que desde el principio hubo euforia, apuestas, crisis y fraudes. La VOC fue durante décadas una de las empresas más poderosas del mundo, pero con el tiempo acumuló deudas, corrupción y problemas, y fue disuelta en 1799. Ninguna empresa es para siempre, por grande que sea.

## Del puente al edificio

Al principio, los compradores y vendedores de acciones de la VOC se reunían al aire libre, en un puente y en las calles cercanas a la plaza Dam de Ámsterdam. Las reglas eran sencillas y la confianza entre comerciantes era fundamental: un acuerdo de palabra valía tanto como un contrato. Cuando una operación se cerraba, había que registrar el cambio de dueño en los libros de la propia compañía, porque no existía un depósito central como el Indeval de hoy. Ese registro podía tardar, y los comerciantes empezaron a negociar promesas de entrega futura, antecedente de los contratos a plazo. En 1611 se inauguró un edificio con un patio rodeado de columnas, donde cada grupo de comerciantes tenía su lugar y había horarios fijos de negociación. La idea de un **lugar y un horario fijos**, con reglas comunes, es exactamente lo que hoy entendemos por una bolsa.

## La compañía de las Indias Occidentales

El éxito de la VOC inspiró otras compañías por acciones, como la Compañía Neerlandesa de las Indias Occidentales (1621), que comerciaba con América y África, y compañías inglesas y francesas parecidas. No todas tuvieron éxito: varias quebraron y sus accionistas perdieron su dinero, lo que muestra que ya entonces el modelo de repartir el riesgo no eliminaba la posibilidad de perder.`,
  clave: "La palabra **bolsa** viene de la familia **Van der Beurse** de Brujas. En **1602** nació en Ámsterdam la **VOC**, primera empresa con acciones negociadas de forma continua: repartía el riesgo entre muchos inversionistas, tenía capital permanente y sus socios podían vender sus acciones en un **mercado secundario**.",
  mx: "En la Nueva España no existía una bolsa de valores, pero sí se negociaban documentos de crédito y letras de cambio entre comerciantes. La primera bolsa en lo que hoy es México se fundaría hasta 1894, como verás en la lección 1.6.",
  ej: { p: "Un comerciante del siglo XVII tiene 1,000 florines. Puede financiar él solo un barco o comprar participaciones de la VOC, que tiene 20 barcos. Supón que 1 de cada 10 barcos se pierde.",
    pasos: ["Solo con un barco: 10 % de probabilidad de perderlo todo.", "Con la VOC: su dinero está repartido en 20 barcos; si se pierden 2 de 20 (el 10 % esperado), pierde aproximadamente una décima parte de lo invertido, no todo.", "Además, si necesita dinero, puede vender su participación a otra persona en la bolsa.", "El costo: comparte las ganancias de los viajes exitosos con miles de socios."],
    r: "Repartir el riesgo entre muchos barcos reduce mucho la probabilidad de perderlo todo: es la misma idea que hoy llamamos diversificación." },
  real: { t: "La VOC fue fundada en 1602 y sus acciones se negociaron en Ámsterdam, donde en 1611 se inauguró un edificio de bolsa. La compañía fue disuelta en 1799. Lodewijk Petram describe este mercado en su libro «The World's First Stock Exchange».", f: "Petram, L. (2014). The World's First Stock Exchange. Columbia University Press", u: "", v: "2014" },
  err: ["Creer que las bolsas siempre fueron electrónicas y globales.", "Pensar que la especulación y las burbujas son fenómenos modernos.", "Suponer que una empresa enorme y poderosa no puede desaparecer.", "Confundir la VOC con un banco: era una empresa comercial con acciones."],
  act: { p: "Escribe tres semejanzas entre la VOC de 1602 y una empresa que cotiza hoy en la BMV.", s: "Ejemplos: (1) reparten el riesgo entre muchos accionistas; (2) sus acciones se venden entre inversionistas en un mercado secundario; (3) reparten dividendos cuando hay ganancias. También: ambas pueden tener especuladores, y ambas pueden quebrar." },
  q: [
    ["¿De dónde viene la palabra «bolsa»?", ["De un banco español", "De la familia Van der Beurse de Brujas", "De una moneda romana", "Del inglés «bag»"], 1, "Los comerciantes se reunían frente a la posada de los Van der Beurse."],
    ["¿En qué año se fundó la VOC?", ["1492", "1602", "1792", "1894"], 1, "La Compañía Neerlandesa de las Indias Orientales se fundó en 1602."],
    ["¿Qué problema resolvía la VOC al vender participaciones a muchas personas?", ["Evitar impuestos", "Repartir el riesgo de viajes caros y peligrosos", "Esconder sus ganancias", "Prestar dinero al rey"], 1, "Repartir el riesgo entre muchos socios."],
    ["Como los socios de la VOC no podían retirar su dinero, nació un mercado secundario para vender sus acciones.", ["Verdadero", "Falso"], 0, "Así surgió la negociación continua de acciones en Ámsterdam."],
    ["¿Qué le pasó finalmente a la VOC?", ["Sigue operando hoy", "Fue disuelta en 1799", "Se convirtió en la NYSE", "Fue comprada por Inglaterra en 1700"], 1, "Ni las empresas más poderosas son eternas."]
  ],
  res: ["«Bolsa» viene de la familia Van der Beurse de Brujas.", "La VOC (1602) fue la primera empresa con acciones negociadas de forma continua.", "Repartía el riesgo entre muchos socios y tenía capital permanente.", "Sus socios vendían acciones en un mercado secundario: la Bolsa de Ámsterdam.", "Dividendos, especulación, futuros y burbujas existen desde el siglo XVII."],
  g: ["voc", "dividendo", "mercado-secundario", "burbuja", "diversificacion"], h: [] },

{ n: "1.4", t: "Londres y Nueva York", min: 40,
  sit: "En las películas, Wall Street aparece como un lugar lleno de gritos, papeles volando y personas con chamarras de colores. Diego se pregunta cómo empezó la bolsa más grande del mundo y por qué se llama así.",
  obj: ["Explicar el origen de la Bolsa de Londres en los cafés del siglo XVII.", "Describir el Acuerdo de Buttonwood (1792) y el nacimiento de la NYSE.", "Explicar qué fue la burbuja de los Mares del Sur y qué enseña."],
  exp: `## Londres: de los cafés a la bolsa

En el siglo XVII, Londres crecía como centro comercial. Los corredores que compraban y vendían acciones y deuda del gobierno eran tan ruidosos y poco educados que fueron expulsados del Royal Exchange, el edificio de los comerciantes. Se mudaron a los **cafés** de la zona de Exchange Alley, como el famoso **Jonathan's Coffee House**. Ahí, un corredor llamado John Castaing empezó a publicar desde 1698 una lista con los precios de las acciones y de otros productos: uno de los primeros boletines de cotizaciones.

En 1773, los corredores que se reunían en Jonathan's construyeron su propio edificio y lo llamaron *Stock Exchange*. En **1801** se estableció formalmente la **Bolsa de Londres** (London Stock Exchange), con miembros, reglas y cuotas. Durante el siglo XIX fue la bolsa más importante del mundo, porque Londres era el centro financiero del Imperio británico: ahí se financiaban ferrocarriles, minas y gobiernos de todo el mundo, incluidos varios de América Latina.

## La burbuja de los Mares del Sur (1720)

Antes de eso, Londres vivió una de las burbujas más famosas de la historia. La **Compañía de los Mares del Sur** tenía, en teoría, el monopolio del comercio con las colonias españolas de América. En 1720 propuso hacerse cargo de una parte enorme de la deuda del gobierno británico a cambio de acciones. Se difundieron rumores exagerados sobre sus ganancias futuras, sus directores manipularon el precio y el público se lanzó a comprar.

El precio de la acción subió de unas 128 libras a principios de 1720 a cerca de 1,000 libras en el verano, y para finales de ese año había vuelto a caer por debajo de 200. Miles de personas se arruinaron. Una anécdota muy citada dice que **Isaac Newton**, el gran físico, ganó dinero vendiendo pronto, volvió a entrar cerca del máximo y perdió una suma importante. Se le atribuye la frase «puedo calcular el movimiento de los cuerpos celestes, pero no la locura de la gente», aunque no hay prueba de que la dijera.

La lección: **la euforia colectiva puede llevar los precios muy por encima de lo que vale un negocio**, y ni las personas más inteligentes están a salvo de dejarse llevar.

## Nueva York: el Acuerdo de Buttonwood

En Estados Unidos, después de la independencia, el gobierno emitió deuda para pagar los gastos de la guerra, y empezaron a negociarse también acciones de bancos. Los corredores se reunían en la calle **Wall Street**, en Manhattan, cuyo nombre venía de un muro que los colonos neerlandeses habían construido en el siglo XVII.

El **17 de mayo de 1792**, 24 corredores firmaron un documento breve bajo un árbol de sicomoro (*buttonwood*) que estaba en el número 68 de Wall Street. En el **Acuerdo de Buttonwood** se comprometieron a negociar solo entre ellos y a cobrar una comisión mínima de 0.25 %. Fue el origen de lo que hoy es la **Bolsa de Nueva York (NYSE)**.

En 1817 los corredores se organizaron formalmente como la *New York Stock & Exchange Board*, con reglas y un local, y en **1863** adoptaron el nombre **New York Stock Exchange**. Durante los siglos XIX y XX, la NYSE financió los ferrocarriles, la industria del acero, el petróleo, los automóviles y la electricidad, y se convirtió en la bolsa más grande del mundo.

## El piso de remates

Durante mucho tiempo, las operaciones se hacían a gritos y con señas en el **piso de remates**: los corredores se reunían alrededor de puestos donde se negociaba cada acción, y un especialista se encargaba de mantener el orden y casar compras y ventas. Las cotizaciones se transmitían por telégrafo con el **teletipo** (*ticker tape*), una cinta de papel que imprimía los precios; de ahí viene que a la clave de cotización de una acción se le llame en inglés *ticker*.

Hoy, casi todo se negocia de forma electrónica en milisegundos. La NYSE conserva su famoso piso como símbolo y para algunas funciones, pero la mayor parte del volumen pasa por computadoras.

## El crac de 1929 y la regulación

El 24 y el 29 de octubre de 1929, la bolsa de Nueva York sufrió caídas brutales que marcaron el inicio de la Gran Depresión. Muchos inversionistas habían comprado con dinero prestado (apalancamiento) y fueron obligados a vender. El promedio Dow Jones perdió cerca de 89 % entre 1929 y 1932 y tardó unos 25 años en recuperar su máximo de 1929, sin contar dividendos. Después del crac, Estados Unidos aprobó leyes de valores en 1933 y 1934 y creó la **SEC**, el regulador del mercado, para exigir información a las empresas y castigar los fraudes.

## Del teletipo a la pantalla

El teletipo, inventado en 1867, permitió por primera vez que inversionistas fuera de Wall Street conocieran los precios casi al momento. Antes, las cotizaciones llegaban por mensajeros o por el periódico del día siguiente. Cada avance tecnológico, del telégrafo al teléfono y de ahí a las computadoras, ha hecho que la información llegue más rápido y a más gente, y ha reducido la ventaja de quienes estaban físicamente cerca del mercado.`,
  clave: "La Bolsa de Londres nació en los **cafés** del siglo XVII y se formalizó en **1801**. La NYSE nació con el **Acuerdo de Buttonwood (1792)**, firmado por 24 corredores en Wall Street, y adoptó su nombre en **1863**. La burbuja de los Mares del Sur (1720) y el crac de 1929 muestran los peligros de la euforia y del dinero prestado.",
  mx: "Durante el siglo XIX varios gobiernos de México emitieron deuda en Londres. Hoy muchas empresas mexicanas también cotizan o han cotizado en Nueva York mediante **ADRs**, y los mexicanos pueden comprar acciones de la NYSE y NASDAQ desde México a través del **Sistema Internacional de Cotizaciones (SIC)** de la BMV y BIVA.",
  ej: { p: "En la burbuja de los Mares del Sur, una acción pasó de unas 128 libras a unas 1,000 y luego a unas 150 (cifras aproximadas). ¿Cuánto subió y cuánto cayó desde el máximo?",
    pasos: ["Subida: 1,000 ÷ 128 − 1 ≈ 6.81, es decir, unas 6.8 veces o +681 %.", "Caída desde el máximo: 150 ÷ 1,000 − 1 = −0.85, es decir, −85 %.", "Quien compró en el máximo y vendió al final del año perdió 85 % de su dinero.", "Para recuperar una caída de 85 % se necesita una subida de 1 ÷ 0.15 − 1 ≈ +567 %."],
    r: "Subió unas 7 veces y luego cayó 85 %: quien entró tarde, por euforia, perdió casi todo." },
  real: { t: "El Acuerdo de Buttonwood fue firmado el 17 de mayo de 1792 por 24 corredores. La NYSE adoptó su nombre actual en 1863 y es la mayor bolsa del mundo por valor de mercado de sus empresas listadas.", f: "NYSE, historia institucional", u: "https://www.nyse.com/history-of-nyse", v: "2025" },
  err: ["Creer que la regulación siempre existió: en buena parte nació después de crisis y fraudes.", "Pensar que las personas inteligentes no caen en burbujas.", "Olvidar que comprar con dinero prestado puede obligarte a vender en el peor momento.", "Confundir Wall Street (la calle y el sector financiero) con una sola empresa."],
  act: { p: "Calcula: si el Dow Jones cayó 89 % entre 1929 y 1932, ¿cuánto tenía que subir después para volver al máximo?", s: "Después de caer 89 % queda 11 % del valor. Para volver al 100 %: 1 ÷ 0.11 − 1 ≈ 8.09, es decir, una subida de unas 9 veces (+809 %). Por eso las caídas grandes son tan difíciles de recuperar." },
  q: [
    ["¿Dónde se reunían los corredores de Londres antes de tener su edificio?", ["En iglesias", "En cafés como Jonathan's", "En el Parlamento", "En los muelles"], 1, "Los cafés de Exchange Alley fueron el primer mercado de acciones de Londres."],
    ["¿Qué fue el Acuerdo de Buttonwood?", ["Una ley de impuestos", "El acuerdo de 24 corredores en 1792 que originó la NYSE", "Un tratado entre Inglaterra y Holanda", "La fundación del NASDAQ"], 1, "Se firmó bajo un árbol de sicomoro en Wall Street."],
    ["¿Qué enseña la burbuja de los Mares del Sur?", ["Que siempre hay que comprar lo que más sube", "Que la euforia puede llevar los precios muy por encima del valor", "Que las bolsas no tienen riesgo", "Que Newton era mal físico"], 1, "La euforia colectiva infló el precio y después se desplomó."],
    ["Después del crac de 1929 se creó la SEC en Estados Unidos.", ["Verdadero", "Falso"], 0, "Se creó en 1934 para regular el mercado de valores."],
    ["Si un precio cae 50 %, ¿cuánto debe subir para recuperar su valor?", ["50 %", "75 %", "100 %", "150 %"], 2, "De 100 a 50 se cae 50 %; de 50 a 100 se sube 100 %."]
  ],
  res: ["La Bolsa de Londres nació en los cafés y se formalizó en 1801.", "La burbuja de los Mares del Sur (1720) es un ejemplo clásico de euforia.", "La NYSE nació con el Acuerdo de Buttonwood en 1792.", "El piso de remates fue sustituido casi por completo por sistemas electrónicos.", "El crac de 1929 llevó a crear la SEC y leyes de valores."],
  g: ["nyse", "wall-street", "burbuja", "piso-remates", "apalancamiento", "sec"], h: [] },

{ n: "1.5", t: "NASDAQ y la bolsa electrónica", min: 35, e: true,
  sit: "Diego compra una acción desde su celular y la operación se ejecuta en menos de un segundo. Su papá le cuenta que antes había que llamar por teléfono al corredor y esperar. ¿Cuándo y cómo cambió todo esto?",
  obj: ["Explicar qué es NASDAQ y por qué fue la primera bolsa electrónica.", "Describir cómo funciona hoy la negociación electrónica y algorítmica.", "Identificar ventajas y riesgos de la velocidad en los mercados."],
  exp: `## El problema de las acciones «fuera de bolsa»

A mediados del siglo XX, en Estados Unidos, muchas acciones de empresas pequeñas o nuevas no cotizaban en la NYSE. Se negociaban «fuera de bolsa» (en inglés, *over the counter*): los inversionistas tenían que llamar a varios corredores para preguntar precios, que además se publicaban en hojas impresas de color rosa que salían con retraso. Era difícil saber cuál era el precio justo y fácil que un corredor cobrara de más.

## 1971: nace NASDAQ

Para resolverlo, la Asociación Nacional de Corredores de Valores de Estados Unidos creó un sistema de cotizaciones por computadora. Empezó a funcionar el **8 de febrero de 1971** con el nombre **NASDAQ** (*National Association of Securities Dealers Automated Quotations*). Al principio solo mostraba en pantallas los precios a los que los distintos «creadores de mercado» estaban dispuestos a comprar y vender; las operaciones todavía se cerraban por teléfono. Con el tiempo incorporó la ejecución electrónica.

NASDAQ fue el **primer mercado de acciones electrónico del mundo**: no tenía piso de remates. Como el costo de cotizar era menor, atrajo a empresas jóvenes, sobre todo de tecnología. Muchas de las empresas tecnológicas más conocidas del mundo cotizan ahí. En 2006 NASDAQ obtuvo el estatus formal de bolsa de valores en Estados Unidos.

## La revolución electrónica en todas las bolsas

A partir de los años ochenta y noventa, las bolsas de todo el mundo fueron reemplazando el piso de remates por sistemas electrónicos:

- Londres eliminó buena parte de la negociación de piso en 1986, en una reforma conocida como el *Big Bang*.
- La Bolsa de Toronto cerró su piso en 1997.
- La **Bolsa Mexicana de Valores** pasó a operar de forma completamente electrónica en **1999** con su sistema BMV-SENTRA.
- La NYSE adoptó un modelo híbrido a partir de 2006 y hoy la mayor parte de sus operaciones son electrónicas.

## Cómo funciona hoy

Cuando envías una orden desde tu app, ocurre algo así:

1. Tu orden llega al sistema de tu **intermediario** (casa de bolsa o banco), que revisa que tengas dinero o acciones suficientes.
2. El intermediario envía la orden a la **bolsa**, donde entra al **libro de órdenes** de esa acción.
3. El **motor de casamiento** de la bolsa compara tu orden con las que ya están esperando: si hay una contraparte al precio adecuado, se ejecuta en milésimas de segundo; si no, tu orden queda esperando en el libro.
4. La operación se registra y se manda a **liquidar**: en México, Indeval transfiere las acciones y el dinero en los plazos establecidos.

Todo esto lo estudiaremos con calma en el módulo 4.

## Negociación algorítmica y de alta frecuencia

Hoy una gran parte de las órdenes no las manda una persona dando clic, sino **programas de computadora** (algoritmos). Algunos ejecutan órdenes grandes de fondos dividiéndolas en partes pequeñas para no mover el precio. Otros actúan como creadores de mercado, poniendo constantemente posturas de compra y de venta. Y algunos practican la **negociación de alta frecuencia**: compran y venden miles de veces por segundo buscando ganar centavos en cada operación, para lo cual colocan sus computadoras lo más cerca posible de los servidores de la bolsa.

## Ventajas

- **Costos más bajos**: las comisiones han bajado muchísimo en las últimas décadas.
- **Rapidez**: las órdenes se ejecutan en fracciones de segundo.
- **Transparencia**: cualquiera puede ver precios y posturas en tiempo real.
- **Acceso**: con una app y poco dinero, una persona común puede invertir.

## Riesgos

La velocidad también puede amplificar los problemas. El **6 de mayo de 2010** ocurrió el llamado *flash crash*: en cuestión de minutos el promedio Dow Jones cayó casi 1,000 puntos (alrededor de 9 %) y luego se recuperó en buena parte el mismo día. Algunas acciones se negociaron momentáneamente a un centavo y otras a precios absurdamente altos. Las investigaciones apuntaron a una combinación de una orden de venta muy grande ejecutada por un algoritmo y la retirada repentina de los creadores de mercado. Después de este episodio se reforzaron los **mecanismos de pausa**: si el precio de una acción se mueve demasiado en poco tiempo, la negociación se suspende unos minutos para que los participantes revisen la información. En México, la BMV y BIVA también tienen suspensiones automáticas por movimientos bruscos de precio (lo verás en la lección 4.8).

Para un inversionista común, la lección práctica es que **la velocidad no es una ventaja que pueda aprovechar**: nunca serás más rápido que un algoritmo. Tu ventaja está en otro lado: en tener un horizonte largo, paciencia y costos bajos.

## El precio de las comisiones a lo largo del tiempo

Hasta 1975, en Estados Unidos las comisiones de los corredores estaban fijadas por reglas y eran altas. Ese año se liberaron (el llamado *May Day*), aparecieron los corredores de descuento y los costos empezaron a bajar. Con internet, en los años noventa, surgieron las plataformas en línea, y en la última década varias empresas eliminaron por completo la comisión por operación en Estados Unidos, financiándose con otras fuentes de ingreso. En México las comisiones también han bajado mucho, aunque siguen existiendo y se les suma IVA.`,
  clave: "**NASDAQ** empezó a operar en **1971** como el primer mercado de acciones electrónico, sin piso de remates. Hoy casi todas las bolsas son electrónicas y una gran parte de las órdenes viene de **algoritmos**. La tecnología bajó costos y dio acceso a todos, pero también puede amplificar caídas rápidas como el *flash crash* de 2010.",
  mx: "La **BMV** opera de forma totalmente electrónica desde **1999**. **BIVA** nació electrónica en 2018. Cuando compras desde una app, tu orden pasa por tu casa de bolsa, entra al libro de órdenes de la bolsa y se liquida a través de **Indeval**.",
  ej: { p: "Un algoritmo de alta frecuencia gana $0.01 por acción en 2 millones de acciones al día. Un inversionista común ahorra $500 al mes en un ETF durante 10 años y no opera más.",
    pasos: ["Algoritmo: $0.01 × 2,000,000 = $20,000 al día de margen bruto, pero necesita tecnología carísima y compite contra otros algoritmos.", "El inversionista común no puede competir en velocidad, y si intenta operar cada minuto pagará comisiones y diferenciales en cada operación.", "Su ventaja es el tiempo: 120 aportaciones de $500 = $60,000 invertidos que pueden crecer por años sin pagar costos de operar constantemente.", "Comparación: estrategias distintas para participantes distintos."],
    r: "La velocidad es un juego de máquinas; el inversionista común gana más siendo paciente y gastando poco en comisiones." },
  real: { t: "NASDAQ empezó a operar el 8 de febrero de 1971. El 6 de mayo de 2010 el Dow Jones cayó casi 1,000 puntos en minutos durante el llamado flash crash; un informe conjunto de la SEC y la CFTC analizó sus causas.", f: "SEC y CFTC, «Findings Regarding the Market Events of May 6, 2010»", u: "https://www.sec.gov/news/studies/2010/marketevents-report.pdf", v: "2010" },
  err: ["Creer que puedes ganarle en velocidad a los algoritmos.", "Pensar que operar mucho porque «es barato» no cuesta: el diferencial y los impuestos también cuentan.", "Asumir que una caída rápida siempre se recupera el mismo día.", "Confundir NASDAQ (una bolsa) con el índice Nasdaq-100."],
  act: { p: "Ordena los pasos de una orden electrónica: (a) se liquida en Indeval; (b) entra al libro de órdenes; (c) el intermediario revisa tu saldo; (d) el motor de casamiento busca contraparte; (e) das clic en la app.", s: "(e) → (c) → (b) → (d) → (a)." },
  q: [
    ["¿En qué año empezó a operar NASDAQ?", ["1792", "1929", "1971", "1999"], 2, "El 8 de febrero de 1971."],
    ["¿Qué tenía de especial NASDAQ?", ["Era la bolsa más antigua", "Fue el primer mercado de acciones electrónico, sin piso de remates", "Solo negociaba bonos", "Era del gobierno"], 1, "Cotizaba por computadora."],
    ["¿Desde cuándo la BMV opera de forma completamente electrónica?", ["1975", "1999", "2008", "2018"], 1, "En 1999 dejó el piso de remates."],
    ["¿Qué fue el flash crash de 2010?", ["La quiebra de un banco", "Una caída de casi 1,000 puntos del Dow Jones en minutos, recuperada en buena parte el mismo día", "El cierre de la NYSE por un mes", "Un fraude contable"], 1, "Mostró cómo la velocidad puede amplificar caídas."],
    ["Un inversionista común puede ganar a los algoritmos siendo más rápido.", ["Verdadero", "Falso"], 1, "Su ventaja está en la paciencia y los costos bajos, no en la velocidad."]
  ],
  res: ["NASDAQ (1971) fue el primer mercado de acciones electrónico.", "Las bolsas del mundo, incluida la BMV en 1999, se volvieron electrónicas.", "Tu orden pasa por el intermediario, el libro de órdenes, el motor de casamiento y la liquidación.", "Los algoritmos generan buena parte de las órdenes actuales.", "La velocidad bajó costos pero puede amplificar caídas; existen pausas automáticas."],
  g: ["nasdaq", "piso-remates", "libro-ordenes", "liquidacion", "indeval", "suspension"], h: ["S1"] },

{ n: "1.6", t: "La bolsa en México", min: 45, e: true,
  sit: "Diego pasa por Paseo de la Reforma en la Ciudad de México y ve el edificio de la Bolsa Mexicana de Valores, con su cúpula de cristal. ¿Desde cuándo existe la bolsa en México? ¿Y por qué ahora hay dos?",
  obj: ["Describir la historia de la bolsa en México desde 1894 hasta hoy.", "Distinguir la BMV de BIVA.", "Explicar el papel de Indeval, la CNBV y el índice S&P/BMV IPC."],
  exp: `## Los inicios en el Porfiriato

A finales del siglo XIX, durante el Porfiriato, llegaron a México inversiones en ferrocarriles, minas, bancos y empresas industriales. Con ellas aparecieron títulos que la gente quería comprar y vender. En **1894** se fundó en la Ciudad de México la **Bolsa Nacional**, en la calle de **Plateros** (hoy calle Madero). Funcionó poco tiempo y con un mercado pequeño, y en 1895 se fundó la Bolsa de México, también de corta vida. Durante esos años muchos corredores siguieron negociando en las calles y en oficinas del centro de la ciudad.

En **1907** se estableció la **Bolsa Privada de México**, que en **1908** cambió su nombre a Bolsa de Valores de México. La Revolución Mexicana (1910–1920) frenó la actividad económica y bursátil durante años.

## El siglo XX: regulación y crecimiento

En **1933** se constituyó la **Bolsa de Valores de México, S.A.**, ya con una ley que regulaba su funcionamiento y supervisada por una comisión del gobierno. En **1946** se creó la Comisión Nacional de Valores, antecesora de la actual **CNBV**. También existieron bolsas regionales en **Monterrey** (1950) y **Guadalajara** (1960).

En **1975**, con la nueva Ley del Mercado de Valores, se integraron las bolsas de Guadalajara y Monterrey y nació la **Bolsa Mexicana de Valores (BMV)**. En **1978** se creó el **Indeval**, el depósito central de valores, y el gobierno emitió los primeros **CETES**, que se convertirían en el instrumento de deuda más conocido del país.

## Crisis y modernización

La bolsa mexicana vivió años muy volátiles:

- En **1987**, después de una subida espectacular, la bolsa mexicana sufrió un desplome muy fuerte en octubre, al mismo tiempo que el «lunes negro» de Nueva York.
- En la **crisis de 1994–1995** («efecto tequila»), la devaluación del peso provocó una fuerte caída de la bolsa y de los precios en dólares de las empresas mexicanas.
- En **1990** se inauguró el edificio actual de la BMV en Paseo de la Reforma.
- En **1999** la BMV dejó el piso de remates y pasó a operar de forma totalmente electrónica.
- En los años noventa se creó el **Sistema Internacional de Cotizaciones (SIC)**, que permite comprar en México acciones y ETFs extranjeros.

En **2008** la propia BMV se convirtió en empresa pública: sus acciones empezaron a cotizar en su propia bolsa, con la clave BOLSA. Hoy forma parte del **Grupo BMV**, que incluye a Indeval, al mercado de derivados MexDer y a otras empresas.

## 2018: llega BIVA

Durante más de cuarenta años, la BMV fue la única bolsa del país. En **2017** la Secretaría de Hacienda autorizó una segunda bolsa, y en **julio de 2018** empezó a operar la **Bolsa Institucional de Valores (BIVA)**, impulsada por el grupo financiero que también opera el sistema de negociación electrónica Central de Corretajes. Desde entonces, una empresa puede listarse en cualquiera de las dos bolsas, y las órdenes de compra y venta pueden ejecutarse en una u otra según el mejor precio disponible.

## Instituciones del mercado mexicano

| Institución | Función |
|---|---|
| **BMV** | Bolsa más antigua y grande del país: lista empresas, opera la negociación y calcula índices como el S&P/BMV IPC. |
| **BIVA** | Segunda bolsa, desde 2018; tiene sus propios índices, como el FTSE BIVA. |
| **CNBV** | Regula y supervisa a bolsas, casas de bolsa, emisoras y asesores. |
| **Indeval** | Custodia los valores y liquida las operaciones (transfiere títulos y dinero). |
| **Banxico** | Banco central; coloca los valores del gobierno en subastas y fija la tasa de interés objetivo. |
| **Casas de bolsa** | Intermediarios que reciben las órdenes de los clientes. |
| **CONDUSEF** | Atiende quejas de los usuarios de servicios financieros. |

## El índice S&P/BMV IPC

El principal indicador de la bolsa mexicana es el **S&P/BMV IPC** (Índice de Precios y Cotizaciones). Agrupa a las empresas más grandes y negociadas de la BMV, ponderadas por su valor de mercado. Cuando en las noticias dicen «la bolsa mexicana subió 1 %», normalmente se refieren a este índice. Lo estudiaremos en la lección 5.5.

## Un mercado todavía pequeño

Comparado con el tamaño de su economía, el mercado de valores mexicano es relativamente pequeño: tiene pocas empresas listadas (alrededor de 140 emisoras de acciones en la BMV, según datos recientes, muchas de ellas con poca negociación) y en los últimos años varias empresas han dejado de cotizar mientras pocas han salido a bolsa. Además, unas cuantas empresas grandes concentran una parte importante del valor del índice. Esto tiene consecuencias para el inversionista: **menos opciones y más concentración**. Por eso muchos inversionistas mexicanos combinan la BMV con acciones y ETFs extranjeros del SIC.

## Cómo se ve hoy un día en la bolsa mexicana

En un día hábil típico, la negociación de acciones en la BMV y BIVA empieza con una subasta de apertura por la mañana, sigue con varias horas de negociación continua y termina con una subasta de cierre; los horarios exactos se ajustan, por ejemplo, cuando cambia el horario de verano en Estados Unidos, así que conviene verificarlos en los sitios oficiales. Durante la sesión, las casas de bolsa envían órdenes de sus clientes, los sistemas las casan electrónicamente y la información de precios se difunde en tiempo real.`,
  clave: "La bolsa en México empezó en **1894** (Bolsa Nacional, calle de Plateros). En **1975** nació la **BMV**; en **1978** Indeval y los primeros CETES; en **1999** la BMV se volvió electrónica; en **2008** salió a bolsa, y en **2018** empezó a operar **BIVA**. El principal índice es el **S&P/BMV IPC**.",
  mx: "Puedes consultar las emisoras listadas, sus reportes y los horarios de operación en los sitios de la **BMV** y **BIVA**. Si quieres comprar acciones extranjeras desde México, se hace a través del **SIC**. {{v:2026|bmv}}",
  ej: { p: "Diego quiere saber cuántos años pasaron entre la fundación de la Bolsa Nacional y la llegada de BIVA, y cuántos años fue la BMV la única bolsa del país.",
    pasos: ["De 1894 a 2018: 2018 − 1894 = 124 años.", "La BMV nace en 1975 y BIVA en 2018: 2018 − 1975 = 43 años.", "Durante esos 43 años la BMV fue la única bolsa en México.", "Desde 2018 hay dos bolsas que compiten por emisoras y operaciones."],
    r: "124 años entre la primera bolsa y BIVA; la BMV fue la única durante 43 años." },
  real: { t: "La Bolsa Institucional de Valores (BIVA) inició operaciones el 25 de julio de 2018, tras recibir la concesión de la Secretaría de Hacienda en 2017. Fue la primera bolsa nueva en México en más de cuatro décadas.", f: "BIVA, información institucional", u: "https://www.biva.mx", v: "2018" },
  err: ["Creer que la BMV es parte del gobierno: es una empresa privada que cotiza en bolsa, regulada por la CNBV.", "Pensar que en México solo se pueden comprar acciones mexicanas.", "Suponer que el IPC representa a toda la economía mexicana.", "Olvidar que el mercado mexicano tiene pocas emisoras y está concentrado."],
  act: { p: "Ordena cronológicamente: BIVA, Bolsa Nacional en Plateros, la BMV sale a bolsa, nace la BMV, la BMV se vuelve electrónica, primeros CETES.", s: "Bolsa Nacional (1894) → nace la BMV (1975) → primeros CETES (1978) → BMV electrónica (1999) → la BMV sale a bolsa (2008) → BIVA (2018)." },
  q: [
    ["¿En qué año se fundó la Bolsa Nacional en la calle de Plateros?", ["1810", "1894", "1933", "1975"], 1, "Fue la primera bolsa del México moderno."],
    ["¿Cuándo empezó a operar BIVA?", ["1999", "2008", "2018", "2021"], 2, "En julio de 2018."],
    ["¿Qué hace Indeval?", ["Fija las tasas de interés", "Custodia los valores y liquida las operaciones", "Cobra impuestos", "Atiende quejas"], 1, "Es el depósito central de valores."],
    ["¿Cuál es el principal índice de la BMV?", ["S&P 500", "S&P/BMV IPC", "Dow Jones", "FTSE 100"], 1, "El Índice de Precios y Cotizaciones."],
    ["La BMV es una dependencia del gobierno federal.", ["Verdadero", "Falso"], 1, "Es una empresa privada que cotiza en bolsa, regulada por la CNBV."]
  ],
  res: ["La primera bolsa del México moderno se fundó en 1894 en la calle de Plateros.", "La BMV nació en 1975; Indeval y los CETES en 1978.", "La BMV es electrónica desde 1999 y cotiza en su propia bolsa desde 2008.", "BIVA es la segunda bolsa de México desde 2018.", "El S&P/BMV IPC es el principal índice; el mercado mexicano es pequeño y concentrado."],
  g: ["bmv", "biva", "indeval", "cete", "ipc", "sic", "cnbv"], h: [] },

{ n: "1.7", t: "Bolsas del mundo", min: 35,
  sit: "Diego escucha en las noticias de la mañana: «Tokio cerró a la baja, Europa abre mixta y Wall Street espera datos de empleo». Se pregunta cuántas bolsas importantes hay, cuáles son las más grandes y por qué una caída en Asia le podría importar a él en Guadalajara.",
  obj: ["Identificar las principales bolsas del mundo y sus índices.", "Explicar por qué los mercados están conectados entre sí.", "Comparar el tamaño de la bolsa mexicana con otras del mundo."],
  exp: `## Un mercado que nunca duerme

Como el mundo tiene distintos husos horarios, siempre hay alguna bolsa abierta en días hábiles. El día bursátil empieza en Asia y Oceanía (Sídney, Tokio, Hong Kong, Shanghái), sigue en Europa (Fráncfort, París, Londres) y termina en América (Nueva York, São Paulo, Ciudad de México). Las noticias de una región influyen en la apertura de la siguiente.

## Las bolsas más grandes

Estas son algunas de las principales bolsas del mundo. El orden por valor de mercado cambia con el tiempo, así que toma los datos como aproximados:

| Bolsa | País o región | Índice más conocido | Notas |
|---|---|---|---|
| NYSE | Estados Unidos | Dow Jones, S&P 500 | La mayor del mundo por valor de mercado. |
| NASDAQ | Estados Unidos | Nasdaq Composite, Nasdaq-100 | Electrónica desde 1971; muchas tecnológicas. |
| Bolsa de Shanghái | China | SSE Composite | Una de las mayores de Asia; mucha participación de pequeños inversionistas. |
| Bolsa de Shenzhen | China | SZSE Component | Empresas tecnológicas y de crecimiento. |
| Japan Exchange Group (Tokio) | Japón | Nikkei 225, TOPIX | Fundada en 1878. |
| Euronext | Varios países de Europa | CAC 40 (París), AEX (Ámsterdam) | Une bolsas de Ámsterdam, París, Bruselas, Lisboa, Dublín, Oslo y Milán. |
| Hong Kong Exchanges | Hong Kong | Hang Seng | Puerta de entrada de inversión hacia China. |
| National Stock Exchange y BSE | India | Nifty 50, Sensex | Mercado en rápido crecimiento. |
| London Stock Exchange | Reino Unido | FTSE 100 | Formalizada en 1801. |
| Deutsche Börse | Alemania | DAX | Opera la Bolsa de Fráncfort. |
| B3 | Brasil | Ibovespa | La mayor bolsa de América Latina. |
| BME | España | IBEX 35 | Bolsas y Mercados Españoles, parte del grupo SIX. |
| BMV y BIVA | México | S&P/BMV IPC, FTSE BIVA | Mercado pequeño en relación con el tamaño de la economía. |

Las bolsas de Estados Unidos concentran, juntas, aproximadamente la mitad o más del valor de mercado de todas las bolsas del mundo. La bolsa mexicana representa una fracción pequeña: alrededor de medio punto porcentual o menos del total mundial, según el año. {{v:2025}}

## Por qué los mercados están conectados

Aunque cada bolsa tiene sus propias empresas y reglas, los mercados del mundo se influyen entre sí por varias razones:

- **Comercio internacional**: si la economía de Estados Unidos se desacelera, compra menos productos mexicanos, y eso afecta las ventas de empresas mexicanas.
- **Inversionistas globales**: grandes fondos invierten en muchos países a la vez. Si se asustan, venden en todos lados al mismo tiempo, y si se entusiasman, compran en todos lados.
- **Tasas de interés**: cuando la Reserva Federal de Estados Unidos sube sus tasas, el dinero tiende a salir de mercados emergentes como México hacia activos en dólares.
- **Tipo de cambio**: las empresas mexicanas que exportan ganan más pesos cuando el dólar sube; las que tienen deuda en dólares pagan más.
- **Empresas multinacionales**: muchas empresas que cotizan en la BMV tienen operaciones en otros países.

Por eso, en días de crisis global, casi todas las bolsas caen juntas. En 2008, durante la crisis financiera, y en marzo de 2020, al inicio de la pandemia, las bolsas de prácticamente todo el mundo cayeron con fuerza al mismo tiempo. La diversificación internacional ayuda, pero no protege contra todo.

## Mercados desarrollados, emergentes y de frontera

Los proveedores de índices clasifican a los países en grupos:

- **Desarrollados**: Estados Unidos, Japón, Reino Unido, Alemania, Canadá, Australia, entre otros. Mercados grandes, líquidos y con reglas maduras.
- **Emergentes**: China, India, Brasil, **México**, Corea del Sur, Taiwán, entre otros. Economías en crecimiento, con más volatilidad y riesgos políticos o cambiarios.
- **De frontera**: mercados más pequeños y menos líquidos, como Vietnam o Nigeria.

Ser «emergente» significa que muchos fondos internacionales incluyen a México en sus carteras de mercados emergentes: cuando esos fondos reciben o retiran dinero, la bolsa mexicana lo siente.

## Cómo invertir en otras bolsas desde México

Una persona en México puede invertir en otras bolsas de varias formas, que veremos en el curso:

1. Comprar acciones o ETFs extranjeros en pesos a través del **SIC** de la BMV o BIVA.
2. Comprar ETFs listados en México que invierten en mercados internacionales.
3. Invertir en fondos de inversión mexicanos con cartera internacional.
4. Abrir una cuenta en un intermediario extranjero, con los riesgos que veremos en la lección 11.3.

Invertir fuera agrega un riesgo nuevo, el **cambiario**: tu rendimiento en pesos dependerá también de lo que haga el dólar u otra moneda.

## Horarios y ventajas de la diferencia horaria

Cuando en Guadalajara es de madrugada, ya está cerrando la bolsa de Tokio; cuando Diego se levanta para ir a trabajar, Europa lleva varias horas operando. Por eso los noticieros financieros de la mañana resumen lo que pasó en Asia y lo que está pasando en Europa: sirven como pista, no como predicción, de cómo podría abrir el mercado en América.`,
  clave: "Las bolsas de **Estados Unidos** (NYSE y NASDAQ) son las más grandes; les siguen bolsas de **China, Japón, Europa, Hong Kong e India**. Los mercados están **conectados** por el comercio, los inversionistas globales, las tasas y el tipo de cambio, por eso en crisis globales casi todas caen juntas. México es un **mercado emergente** y pequeño en el total mundial.",
  mx: "Desde México puedes invertir en bolsas extranjeras a través del **SIC**, que lista acciones y ETFs de otros países para comprarlos en pesos con una casa de bolsa mexicana. Al hacerlo asumes **riesgo cambiario**: si el peso se fortalece, tu rendimiento en pesos baja. {{v:2026|bmv}}",
  ej: { p: "Supón (cifras redondas para practicar) que el valor de mercado mundial es de 110 billones de dólares, el de las bolsas de EE. UU. es de 55 billones y el de México de 0.45 billones.",
    pasos: ["Peso de EE. UU.: 55 ÷ 110 = 0.50 → 50 %.", "Peso de México: 0.45 ÷ 110 ≈ 0.0041 → 0.41 %.", "Por cada 100 pesos invertidos en un índice mundial ponderado por valor de mercado, unos 50 irían a EE. UU. y unos 41 centavos a México.", "Si un inversionista mexicano tiene el 100 % en la BMV, está muy concentrado en un mercado que pesa menos del 1 % del mundo."],
    r: "EE. UU. ≈ 50 % del total; México ≈ 0.4 %. Invertir solo en México es una apuesta muy concentrada." },
  real: { t: "La World Federation of Exchanges publica cada mes el valor de mercado de las bolsas de sus miembros. Las bolsas de Estados Unidos encabezan la lista, seguidas por bolsas de China, Japón, Hong Kong, India y Euronext.", f: "World Federation of Exchanges, estadísticas mensuales", u: "https://www.world-exchanges.org", v: "2025" },
  err: ["Pensar que lo que pasa en otras bolsas no afecta a la bolsa mexicana.", "Creer que diversificar en varios países protege por completo en una crisis global.", "Olvidar el riesgo cambiario al invertir en el extranjero.", "Tomar los rankings de tamaño como fijos: cambian con los precios."],
  act: { p: "Empareja cada índice con su país: Nikkei 225, DAX, Ibovespa, IBEX 35, FTSE 100, S&P/BMV IPC.", s: "Nikkei 225: Japón. DAX: Alemania. Ibovespa: Brasil. IBEX 35: España. FTSE 100: Reino Unido. S&P/BMV IPC: México." },
  q: [
    ["¿Cuál es la bolsa más grande del mundo por valor de mercado?", ["Bolsa de Tokio", "NYSE", "BMV", "London Stock Exchange"], 1, "La Bolsa de Nueva York."],
    ["¿Qué índice corresponde a Japón?", ["DAX", "Nikkei 225", "Ibovespa", "IBEX 35"], 1, "El Nikkei 225 es el índice más conocido de Tokio."],
    ["¿Por qué en una crisis global casi todas las bolsas caen juntas?", ["Porque tienen el mismo dueño", "Porque los inversionistas globales venden en todos lados y las economías están conectadas", "Por coincidencia", "Porque cierran al mismo tiempo"], 1, "Comercio, flujos de inversión y tasas conectan a los mercados."],
    ["México está clasificado como mercado…", ["Desarrollado", "Emergente", "De frontera", "Cerrado"], 1, "México forma parte de los índices de mercados emergentes."],
    ["Invertir en acciones extranjeras desde México no tiene riesgo cambiario.", ["Verdadero", "Falso"], 1, "Tu rendimiento en pesos depende también del tipo de cambio."]
  ],
  res: ["Siempre hay alguna bolsa abierta en días hábiles: Asia, Europa y América.", "Las bolsas de EE. UU. son las más grandes; México pesa menos del 1 % del total mundial.", "Los mercados están conectados por el comercio, los inversionistas globales, las tasas y el tipo de cambio.", "México es un mercado emergente.", "Desde México se puede invertir en el extranjero a través del SIC, con riesgo cambiario."],
  g: ["nyse", "nasdaq", "indice", "sic", "riesgo-cambiario", "sp500"], h: ["C16"] },

{ n: "1.8", t: "Las grandes crisis", min: 45,
  sit: "El tío de Diego le cuenta que en 2008 «perdió la mitad» de lo que tenía en la bolsa y que nunca volvió a invertir. Su abuela recuerda la crisis de 1994–1995. Diego se pregunta: ¿qué tan seguido pasan estas caídas y qué pasó después?",
  obj: ["Describir las crisis bursátiles de 1929, 1987, 2000, 2008 y 2020.", "Calcular cuánto debe subir un precio para recuperar una caída.", "Extraer lecciones comunes de las crisis para el inversionista."],
  exp: `## Las caídas son parte del mercado

Quien invierte en acciones tiene que aceptar una verdad incómoda: **las caídas fuertes ocurren, y no se pueden predecir con precisión**. Desde que existen bolsas ha habido pánicos, crisis y desplomes. Conocer la historia no te dice cuándo será la próxima caída, pero sí te prepara para no tomar malas decisiones cuando llegue.

Las cifras de esta lección son aproximadas y se refieren a índices de Estados Unidos, que tienen los datos históricos más completos. {{v:2025}}

## 1929: el gran crac

En los años veinte, la bolsa de Nueva York subió muchísimo. Mucha gente compraba acciones con dinero prestado: podía poner solo 10 % del precio y pedir prestado el resto al corredor. En octubre de 1929 los precios empezaron a caer, los prestamistas exigieron más garantías y muchos inversionistas fueron obligados a vender, lo que hizo caer aún más los precios. El **jueves 24** y el **martes 29 de octubre** fueron días de pánico.

El promedio Dow Jones cayó alrededor de **89 %** desde su máximo de septiembre de 1929 hasta su mínimo de julio de 1932, y tardó unos **25 años** (hasta 1954) en volver a su máximo nominal, sin contar dividendos. Con dividendos reinvertidos y ajustando por la deflación de esos años, la recuperación fue más rápida, pero aun así fue una década perdida. El crac fue parte del inicio de la Gran Depresión.

## 1987: el lunes negro

El **19 de octubre de 1987**, el Dow Jones cayó alrededor de **22.6 % en un solo día**, la mayor caída porcentual diaria de su historia. Contribuyeron las valuaciones altas, el aumento de las tasas y programas automáticos de venta («seguros de cartera») que vendían más cuando el precio bajaba. En México, la bolsa venía de una subida espectacular y sufrió un desplome muy fuerte en esas mismas semanas. A diferencia de 1929, la economía de Estados Unidos no entró en una gran recesión y el índice recuperó su nivel previo en unos dos años.

## 2000–2002: la burbuja de las puntocom

A finales de los noventa, internet prometía cambiarlo todo, y lo hizo, pero los precios de muchas empresas tecnológicas subieron mucho más que sus ganancias. Empresas sin utilidades valían miles de millones solo por tener «.com» en su nombre. El índice Nasdaq Composite alcanzó su máximo en marzo de 2000 y cayó alrededor de **78 %** hasta octubre de 2002. Muchas empresas desaparecieron; otras, como Amazon, cayeron más de 90 % y sobrevivieron. El Nasdaq tardó unos **15 años** en volver a su máximo de 2000.

## 2008: la crisis financiera

Durante años, los bancos de Estados Unidos dieron hipotecas a personas que no podían pagarlas, las empaquetaron en instrumentos complejos y las vendieron por todo el mundo con calificaciones altas. Cuando los precios de las casas bajaron y los deudores dejaron de pagar, esos instrumentos perdieron valor y varios bancos quedaron al borde de la quiebra. El **15 de septiembre de 2008** quebró **Lehman Brothers** (lo estudiarás en la lección 15.6). El S&P 500 cayó alrededor de **57 %** entre octubre de 2007 y marzo de 2009, y tardó unos **5 años y medio** en recuperar su máximo. En México, el IPC también cayó con fuerza y el peso se depreció.

## 2020: la pandemia

En febrero y marzo de 2020, al extenderse la pandemia de COVID-19, las bolsas del mundo tuvieron una de las caídas más rápidas de la historia: el S&P 500 perdió alrededor de **34 %** en poco más de un mes. Los bancos centrales bajaron las tasas y los gobiernos lanzaron grandes apoyos. La recuperación también fue muy rápida: en unos **5 meses** el S&P 500 volvió a su máximo previo. Quien vendió en marzo por miedo se perdió esa recuperación.

## La matemática de las caídas

Una caída y una subida del mismo porcentaje no se compensan:

| Caída | Subida necesaria para recuperar |
|---|---|
| −10 % | +11.1 % |
| −20 % | +25 % |
| −33 % | +50 % |
| −50 % | +100 % |
| −75 % | +300 % |
| −90 % | +900 % |

La fórmula es: subida necesaria = 1 ÷ (1 − caída) − 1. Por eso evitar pérdidas catastróficas (con diversificación y sin apalancamiento) es tan importante como buscar ganancias.

## Lecciones comunes

1. **Las caídas de 20 % o más pasan con cierta frecuencia**; las de 50 % son más raras pero ocurren.
2. **El dinero prestado agrava las crisis**: en 1929 y en 2008 el apalancamiento obligó a vender en el peor momento.
3. **La euforia precede a muchos desplomes**: «esta vez es diferente» es una frase peligrosa.
4. **Los índices diversificados se han recuperado históricamente**, aunque a veces tras muchos años; las empresas individuales pueden no recuperarse nunca.
5. **Vender en pánico suele ser costoso**: muchos de los mejores días del mercado ocurren cerca de los peores.
6. **El horizonte importa**: si vas a necesitar el dinero en dos años, no debería estar en acciones.

Volviendo al tío de Diego: si en 2008 tenía un índice diversificado y no lo vendió, unos años después habría recuperado lo perdido. Si vendió en el pánico y nunca volvió, convirtió una caída temporal en una pérdida permanente. Si tenía acciones de un solo banco que quebró, la pérdida fue definitiva.`,
  clave: "Las grandes crisis (1929, 1987, 2000–2002, 2008, 2020) muestran caídas de 20 % a casi 90 % en índices. Para recuperar una caída se necesita una subida **mayor**: subida = 1 ÷ (1 − caída) − 1. El dinero prestado, la euforia y vender en pánico agravan las pérdidas; la diversificación y un horizonte largo ayudan, sin garantizar nada.",
  mx: "México ha vivido además sus propias crisis: **1976 y 1982** (devaluaciones y crisis de deuda), **1987** (desplome de la bolsa) y **1994–1995** («efecto tequila», con fuerte devaluación del peso). En estas crisis, además de la bolsa, el tipo de cambio jugó un papel central. {{v:2025|banxico}}",
  ej: { p: "Diego tiene $10,000 en un fondo indexado que cae 40 % en una crisis. ¿Cuánto le queda y cuánto debe subir el fondo para recuperarse? ¿Y si hubiera estado apalancado al doble?",
    pasos: ["Valor tras la caída: 10,000 × (1 − 0.40) = $6,000.", "Subida necesaria: 1 ÷ 0.60 − 1 = 0.667 → +66.7 %.", "Apalancado al doble ($10,000 propios + $10,000 prestados = $20,000 invertidos): la caída de 40 % deja $12,000.", "Debe $10,000, así que le quedan $2,000 propios: perdió 80 % de su dinero, y probablemente le habrían exigido vender antes."],
    r: "Sin deuda le quedan $6,000 y necesita +66.7 %; con apalancamiento al doble le quedarían $2,000 (−80 %)." },
  real: { t: "El 19 de octubre de 1987, el Dow Jones cayó 22.6 % en un día. Entre octubre de 2007 y marzo de 2009, el S&P 500 cayó alrededor de 57 %. En 2020 cayó cerca de 34 % en poco más de un mes y recuperó su máximo en unos cinco meses.", f: "S&P Dow Jones Indices, datos históricos de índices", u: "https://www.spglobal.com/spdji/es/", v: "2025" },
  err: ["Creer que después de una caída el mercado «tiene» que rebotar pronto.", "Invertir dinero que necesitarás pronto en acciones.", "Usar dinero prestado y ser obligado a vender en el peor momento.", "Pensar que una acción individual se recupera igual que un índice diversificado."],
  act: { p: "Usa la fórmula para calcular la subida necesaria tras caídas de 30 %, 57 % y 78 %.", s: "30 %: 1 ÷ 0.70 − 1 ≈ +42.9 %. 57 %: 1 ÷ 0.43 − 1 ≈ +132.6 %. 78 %: 1 ÷ 0.22 − 1 ≈ +354.5 %." },
  q: [
    ["¿Cuánto cayó aproximadamente el Dow Jones el lunes negro de 1987?", ["5 %", "10 %", "22.6 %", "50 %"], 2, "Fue la mayor caída porcentual en un solo día."],
    ["Si una inversión cae 50 %, ¿cuánto debe subir para recuperarse?", ["50 %", "75 %", "100 %", "200 %"], 2, "De 50 a 100 hay que duplicar: +100 %."],
    ["¿Qué agravó las caídas de 1929 y 2008?", ["Los dividendos", "El uso de dinero prestado (apalancamiento)", "Las calculadoras", "Los fondos indexados"], 1, "El apalancamiento obligó a muchos a vender en el peor momento."],
    ["¿Cuánto tardó aproximadamente el S&P 500 en recuperar su máximo tras la caída de 2020?", ["5 meses", "5 años", "15 años", "25 años"], 0, "Fue una de las recuperaciones más rápidas."],
    ["Una empresa individual siempre se recupera después de una crisis.", ["Verdadero", "Falso"], 1, "Algunas, como Lehman Brothers, desaparecen."]
  ],
  res: ["Las caídas fuertes son parte normal de la bolsa y no se pueden predecir con exactitud.", "1929, 1987, 2000–2002, 2008 y 2020 tuvieron causas distintas pero lecciones parecidas.", "Recuperar una caída exige una subida mayor: 1 ÷ (1 − caída) − 1.", "El apalancamiento y la euforia agravan las crisis.", "Diversificación, horizonte largo y no vender en pánico han sido claves históricamente, sin garantía."],
  g: ["bajista", "burbuja", "apalancamiento", "correccion", "capitulacion", "diversificacion"], h: ["S8"] },

{ n: "1.9", t: "Los actores del mercado", min: 40, e: true,
  sit: "Diego quiere abrir una cuenta para invertir y ve muchas siglas: CNBV, Indeval, AMIB, CONDUSEF, casa de bolsa, calificadora… ¿Quién hace qué en este mercado? ¿Quién guarda sus acciones si compra?",
  obj: ["Identificar a los principales participantes del mercado de valores mexicano.", "Explicar la función de cada institución.", "Saber a quién acudir según el tipo de problema."],
  exp: `## Un ecosistema de participantes

El mercado de valores funciona gracias a muchos participantes con funciones distintas. Conocerlos te ayuda a entender qué pasa con tu dinero y a quién acudir si hay un problema. Los podemos agrupar en seis tipos.

## 1. Emisoras: quienes piden el dinero

Las **emisoras** son las empresas y entidades que emiten valores para financiarse:

- **Empresas privadas** que emiten acciones (como las que forman el IPC) o deuda (certificados bursátiles).
- **El Gobierno Federal**, que emite CETES, Bonos M, Udibonos y Bondes a través de Banxico.
- **Gobiernos estatales, municipios y empresas del Estado**, que también pueden emitir deuda.
- **Fideicomisos** como las FIBRAs, que emiten certificados respaldados por inmuebles.

Las emisoras están obligadas a publicar información: reportes trimestrales y anuales, estados financieros auditados y **eventos relevantes** (cualquier hecho que pueda afectar el precio, como una adquisición o una demanda importante).

## 2. Inversionistas: quienes ponen el dinero

- **Inversionistas individuales** (personas como Diego), también llamados «minoristas».
- **Inversionistas institucionales**: Afores, aseguradoras, fondos de inversión, bancos y fondos extranjeros. Manejan montos enormes y suelen mover los precios más que los individuales.

## 3. Intermediarios: quienes conectan

Una persona no puede entrar directamente a la bolsa: necesita un intermediario autorizado.

- **Casas de bolsa**: reciben las órdenes de sus clientes, las envían a la bolsa, guardan los valores en custodia a nombre del cliente y le dan estados de cuenta.
- **Bancos** con servicios de inversión: muchos ofrecen acciones, fondos y deuda a sus clientes.
- **Operadoras y distribuidoras de fondos de inversión**: administran o venden fondos.
- **Asesores en inversiones**: personas o empresas registradas ante la CNBV que dan recomendaciones personalizadas.

Las personas que te atienden en una casa de bolsa deben estar **certificadas**. La **AMIB** (Asociación Mexicana de Instituciones Bursátiles) agrupa a las casas de bolsa y aplica los exámenes de certificación.

## 4. Infraestructura del mercado

- **Bolsas de valores (BMV y BIVA)**: operan el sistema de negociación, listan a las emisoras, vigilan la operación diaria y calculan índices.
- **Indeval**: el depósito central de valores. Tus acciones no están «en papel» en tu casa: están registradas electrónicamente en Indeval, a nombre de tu casa de bolsa, que a su vez lleva el registro de que son tuyas. Indeval también **liquida** las operaciones, es decir, transfiere los títulos y el dinero entre compradores y vendedores.
- **Contraparte central**: en México, la Contraparte Central de Valores se interpone entre compradores y vendedores para garantizar que las operaciones se cumplan aunque una de las partes falle.
- **MexDer**: el mercado mexicano de derivados (futuros y opciones).
- **Proveedores de precios**: valúan diariamente los instrumentos, sobre todo los de deuda.
- **Calificadoras**: S&P Global, Moody's, Fitch y HR Ratings, entre otras, opinan sobre la capacidad de pago de los emisores de deuda.

## 5. Autoridades y reguladores

| Autoridad | Función principal |
|---|---|
| **Secretaría de Hacienda (SHCP)** | Define la política financiera, otorga concesiones (como la de BIVA) y emite deuda del gobierno. |
| **CNBV** | Autoriza, regula y supervisa a bolsas, casas de bolsa, emisoras y asesores; sanciona abusos como el uso de información privilegiada. |
| **Banco de México (Banxico)** | Fija la tasa de interés objetivo, coloca los valores del gobierno en subastas y supervisa los sistemas de pagos. |
| **CONDUSEF** | Defiende a los usuarios de servicios financieros, recibe quejas y publica información y alertas. |
| **SAT** | Recauda los impuestos sobre ganancias, dividendos e intereses. |
| **CONSAR** | Regula a las Afores. |

En Estados Unidos, el regulador del mercado es la **SEC**; además, la **FINRA** supervisa a los corredores.

## 6. Medios, analistas y redes sociales

Analistas de las casas de bolsa, medios especializados, agencias de noticias y, cada vez más, influencers y foros en internet influyen en las decisiones de los inversionistas. Los analistas profesionales trabajan bajo reglas y deben revelar conflictos de interés; los influencers muchas veces no. Por eso es importante distinguir entre información verificable y opinión, y desconfiar de quien promete ganancias.

## ¿A quién acudir?

- ¿Quieres saber si una casa de bolsa está autorizada? **CNBV** (padrón de entidades supervisadas) y **SIPRES** de CONDUSEF.
- ¿Tienes una queja con tu intermediario? Primero con su **unidad especializada de atención**, y si no se resuelve, con la **CONDUSEF**.
- ¿Tienes dudas de impuestos? **SAT** o un contador.
- ¿Quieres los reportes de una empresa? Sitios de la **BMV**, **BIVA** y de la propia empresa.

## El inversionista también es responsable

Las instituciones existen para que el mercado funcione con reglas, pero ninguna te protege de tus propias decisiones. La CNBV no garantiza que una acción suba, la casa de bolsa no garantiza que ganes y la CONDUSEF no te devuelve una pérdida por una mala inversión: solo interviene cuando una institución incumple el contrato o actúa de forma indebida. Tu responsabilidad es leer los contratos, entender lo que compras, verificar con quién operas y guardar tus estados de cuenta.`,
  clave: "El mercado tiene **emisoras** (piden dinero), **inversionistas** (lo ponen), **intermediarios** (casas de bolsa y bancos), **infraestructura** (BMV, BIVA, Indeval, contraparte central, calificadoras) y **autoridades** (SHCP, CNBV, Banxico, CONDUSEF, SAT). Tus acciones se guardan electrónicamente en **Indeval** a través de tu casa de bolsa.",
  mx: "Para verificar a una institución usa el **padrón de la CNBV** y el **SIPRES de CONDUSEF**. Para quejas, primero la unidad de atención de la institución y luego la **CONDUSEF**. Los promotores deben estar certificados por la **AMIB**. {{v:2026|condusef}}",
  ej: { p: "Diego compra 20 acciones de una empresa del IPC con su app. Sigue el recorrido de su compra por las instituciones.",
    pasos: ["Diego (inversionista individual) da la orden en la app de su **casa de bolsa** (intermediario autorizado por la **CNBV**).", "La casa de bolsa envía la orden a la **BMV** o **BIVA**, donde se casa con la de un vendedor.", "La **contraparte central** garantiza que la operación se cumpla.", "**Indeval** liquida: entrega las 20 acciones a la cuenta de la casa de bolsa de Diego y el dinero a la del vendedor.", "La casa de bolsa registra las acciones a nombre de Diego y se lo muestra en su estado de cuenta; las ganancias futuras se reportarán al **SAT**."],
    r: "En una sola compra participan el inversionista, el intermediario, la bolsa, la contraparte central, Indeval, la CNBV (que supervisa) y el SAT (impuestos)." },
  real: { t: "El Grupo BMV integra a la Bolsa Mexicana de Valores, Indeval (depósito central de valores), la Contraparte Central de Valores, MexDer y otras empresas de infraestructura de mercado.", f: "Grupo BMV, información corporativa", u: "https://www.bmv.com.mx", v: "2025" },
  err: ["Creer que las acciones se guardan en papel o en la app y no en una institución de depósito.", "Confundir a la CNBV (regula) con la CONDUSEF (atiende quejas).", "Tomar la opinión de un influencer como análisis profesional regulado.", "Acudir directamente a la CONDUSEF sin presentar antes la queja a la institución."],
  act: { p: "Empareja: (1) CNBV, (2) Indeval, (3) CONDUSEF, (4) Banxico, (5) AMIB, (6) calificadora — con: (a) custodia y liquidación, (b) certifica promotores, (c) supervisa y sanciona, (d) atiende quejas, (e) opina sobre capacidad de pago, (f) subasta valores del gobierno.", s: "1-c, 2-a, 3-d, 4-f, 5-b, 6-e." },
  q: [
    ["¿Qué institución custodia los valores y liquida las operaciones en México?", ["CNBV", "Indeval", "SAT", "CONDUSEF"], 1, "Indeval es el depósito central de valores."],
    ["¿Quién certifica a los promotores de las casas de bolsa?", ["El SAT", "La AMIB", "El INEGI", "La Profeco"], 1, "La AMIB aplica los exámenes de certificación."],
    ["¿A quién acudes si tienes una queja que tu casa de bolsa no resolvió?", ["Al SAT", "A la CONDUSEF", "A la BMV", "A Indeval"], 1, "La CONDUSEF defiende a los usuarios."],
    ["Las Afores son inversionistas institucionales.", ["Verdadero", "Falso"], 0, "Manejan grandes montos del ahorro para el retiro."],
    ["Una calificadora…", ["Compra acciones por ti", "Opina sobre la capacidad de pago de los emisores de deuda", "Fija los precios de la bolsa", "Cobra impuestos"], 1, "Emite calificaciones crediticias como AAA o BB."],
  ],
  res: ["Emisoras piden dinero; inversionistas lo ponen; intermediarios conectan.", "BMV y BIVA operan la negociación; Indeval custodia y liquida.", "La CNBV regula y supervisa; Banxico fija tasas y subasta deuda del gobierno.", "La CONDUSEF atiende quejas; el SAT cobra impuestos; la AMIB certifica.", "Distingue la información regulada de la opinión en redes sociales."],
  g: ["emisora", "casa-de-bolsa", "indeval", "custodia", "calificadora", "cnbv", "condusef", "amib", "banxico"], h: [] }
], [
  ["¿Qué es una bolsa de valores?", ["Un banco", "Un mercado organizado y regulado de valores", "Una empresa industrial", "Un fondo de retiro"], 1, "Es un mercado organizado donde se compran y venden valores."],
  ["En el mercado primario…", ["Los inversionistas se venden entre sí", "La emisora recibe el dinero por valores nuevos", "Solo se negocian bonos", "No hay precios"], 1, "Es la primera venta de los valores."],
  ["Cuando compras una acción en tu app, normalmente operas en el mercado…", ["Primario", "Secundario", "De divisas", "De futuros"], 1, "Le compras a otro inversionista."],
  ["¿Qué compañía de 1602 se considera la primera con acciones negociadas de forma continua?", ["Compañía de los Mares del Sur", "VOC", "Lehman Brothers", "Dow Jones & Company"], 1, "La Compañía Neerlandesa de las Indias Orientales."],
  ["La palabra «bolsa» viene de…", ["Una familia de Brujas", "Un rey español", "Una calle de Nueva York", "Una moneda china"], 0, "La familia Van der Beurse."],
  ["¿Qué acuerdo de 1792 dio origen a la NYSE?", ["Acuerdo de Bretton Woods", "Acuerdo de Buttonwood", "Tratado de Versalles", "Acuerdo de Plaza"], 1, "Lo firmaron 24 corredores en Wall Street."],
  ["NASDAQ fue el primer mercado de acciones…", ["De Europa", "Electrónico", "De bonos", "Del gobierno"], 1, "Empezó en 1971 sin piso de remates."],
  ["¿En qué año nació la Bolsa Mexicana de Valores con ese nombre?", ["1894", "1933", "1975", "2018"], 2, "En 1975, al integrarse las bolsas regionales."],
  ["¿En qué año empezó a operar BIVA?", ["1999", "2008", "2018", "2022"], 2, "BIVA inició en julio de 2018."],
  ["¿Qué institución custodia los valores en México?", ["CNBV", "Indeval", "SAT", "AMIB"], 1, "Indeval es el depósito central de valores."],
  ["¿Qué institución supervisa a las casas de bolsa?", ["CONDUSEF", "CNBV", "INEGI", "Profeco"], 1, "La CNBV autoriza y supervisa."],
  ["¿Cuánto cayó el Dow Jones el 19 de octubre de 1987?", ["Alrededor de 5 %", "Alrededor de 22.6 %", "Alrededor de 50 %", "Alrededor de 89 %"], 1, "El lunes negro."],
  { t: "num", p: "Una inversión cae 20 %. ¿Qué porcentaje debe subir para recuperar su valor?", r: 25, u: "%", tol: 0.01, e: "1 ÷ 0.80 − 1 = 0.25 → 25 %." },
  { t: "num", p: "Una inversión cae 75 %. ¿Qué porcentaje debe subir para recuperarse?", r: 300, u: "%", tol: 0.01, e: "1 ÷ 0.25 − 1 = 3 → 300 %." },
  ["¿Qué agravó el crac de 1929?", ["El uso masivo de dinero prestado para comprar acciones", "Los fondos indexados", "Internet", "Los ETFs"], 0, "El apalancamiento obligó a vender."],
  ["México se clasifica como mercado…", ["Desarrollado", "Emergente", "De frontera", "Sin clasificar"], 1, "Forma parte de los índices de mercados emergentes."],
  ["¿Qué sistema permite comprar en México acciones extranjeras?", ["SIPRES", "SIC", "SAT", "SPEI"], 1, "El Sistema Internacional de Cotizaciones."],
  ["La BMV es una dependencia del gobierno.", ["Verdadero", "Falso"], 1, "Es una empresa privada que cotiza en bolsa, regulada por la CNBV."],
  { t: "ord", p: "Ordena estos hechos del más antiguo al más reciente.", o: ["Fundación de la VOC", "Acuerdo de Buttonwood", "Nace NASDAQ", "BIVA empieza a operar"], e: "1602 → 1792 → 1971 → 2018." },
  { t: "par", p: "Empareja cada institución con su función.", o: [["CNBV", "Supervisa y sanciona"], ["Indeval", "Custodia y liquida valores"], ["CONDUSEF", "Atiende quejas de usuarios"], ["AMIB", "Certifica promotores"]], e: "Cada institución cumple un papel distinto." },
  ["¿Qué fue el flash crash de 2010?", ["Una caída de casi 1,000 puntos del Dow Jones en minutos", "La quiebra de la NYSE", "El nacimiento de BIVA", "Una crisis de 1929"], 0, "La velocidad de los algoritmos amplificó la caída."]
]);
