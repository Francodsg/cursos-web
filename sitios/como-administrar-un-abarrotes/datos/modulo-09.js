// M9. El SAT y los regímenes
registrarModulo({
  id: "m9", n: 9, nivel: 3, titulo: "El SAT y los regímenes fiscales", quizMin: 25, quizN: 20,
  aviso: "Educación general, no asesoría fiscal. Las tasas, límites y reglas se revisaron en diciembre de 2026; algunas cambian en 2027. Confirma tu caso con un contador y en sat.gob.mx.",
  objetivo: "Entender por qué formalizarse, los trámites básicos ante el SAT (RFC, e.firma, buzón tributario), el RESICO de personas físicas, el régimen de actividad empresarial, cuándo conviene una persona moral, los cambios de 2027, el calendario de obligaciones y las multas comunes.",
  clave: "sat rfc efirma e.firma contraseña buzon tributario resico regimen simplificado de confianza actividad empresarial persona moral sas isr declaracion mensual anual calendario multas opinion de cumplimiento constancia situacion fiscal 2027",
  actividades: ["Descarga tu constancia de situación fiscal y revisa tu régimen y tus obligaciones.", "Calcula el ISR de RESICO de tus últimos tres meses con [C10](#/herramienta/C10).", "Haz un calendario fiscal de tu tienda con las fechas de la lección 9.7."],
  sims: ["S13"], herr: ["C10"], gen: ["resico"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "En RESICO de personas físicas, el ISR se paga sobre…", ["la utilidad", "los ingresos cobrados, sin deducciones", "las compras", "el inventario"], 1, "Por eso es sencillo, pero no resta gastos."],
    ["num", "Con la tabla de RESICO 2026, ¿qué tasa corresponde a $80,000 cobrados en el mes?", 1.5, "%", "Hasta $83,333.33 la tasa es 1.50 %."],
    ["vf", "El límite de ingresos de RESICO para personas físicas en 2026 es de $3.5 millones al año.", true, "Para 2027 se publicó un aumento a $5 millones."],
    ["om", "¿Qué es el buzón tributario?", ["Un medio de comunicación electrónica entre el SAT y el contribuyente", "Una caja para tirar facturas", "Un impuesto", "Una cuenta bancaria"], 0, "Por ahí te llegan notificaciones."]
  ]),
  lecciones: [
    {
      id: "9-1", e: true, t: "Por qué formalizarse", d: "Lo que ganas y lo que te cuesta estar en regla.", min: 30,
      preg: "Muchas tienditas no están en el SAT. ¿Por qué darse de alta?",
      obj: ["Identificar ventajas y costos de la formalidad.", "Desmontar mitos comunes sobre el SAT.", "Decidir los primeros pasos para formalizar una tienda."],
      txt: `## Lo que ganas
| Ventaja | Por qué importa |
|---|---|
| **Facturar** | Clientes como negocios, escuelas o empresas solo te compran si les das factura |
| **Crédito** | Bancos y algunos proveedores piden constancia fiscal y declaraciones |
| **Proveedores formales** | Mayoristas y fabricantes te venden con factura y mejores condiciones |
| **Terminales y cuentas** | Algunas terminales y cuentas de negocio piden RFC |
| **Tranquilidad** | Menos riesgo de multas, cierres y extorsiones de falsos inspectores |
| **Crecer** | Para un minisúper, una segunda sucursal o una franquicia se necesita estar en regla |

## Lo que te cuesta
- Tiempo para emitir facturas y presentar declaraciones.
- Pagar impuestos (en RESICO, de 1 % a 2.5 % de lo cobrado en 2026; lección 9.3).
- Quizá un contador (lección 11.6).

## Mitos
| Mito | Realidad |
|---|---|
| «Si me doy de alta, me van a cobrar impuestos atrasados» | Darte de alta es empezar a cumplir desde ese momento; si tienes dudas sobre periodos anteriores, consulta a un contador |
| «El SAT no ve a las tienditas» | Tus depósitos bancarios, terminales y las facturas que recibes de proveedores dejan rastro |
| «RESICO es para empresas grandes» | Está pensado justamente para personas con ingresos de hasta $3.5 millones al año (2026) |
| «Formalizarse es carísimo» | En RESICO, para una tiendita, la tasa suele ser baja; el costo mayor es el orden |

## Primeros pasos
1. Obtén tu **RFC** y **contraseña** del SAT (lección 9.2).
2. Elige el **régimen** con ayuda de la lección 9.3–9.5.
3. Tramita tu **e.firma**.
4. Elige un sistema para **facturar** (M10).
5. Agenda tus **fechas de pago** (lección 9.7).`,
      dentro: `Las cadenas y los fabricantes trabajan solo con facturas: cada compra y cada venta tienen su CFDI. Cuando un tendero se formaliza, puede comprarle directamente a más mayoristas, recibir factura por sus compras y venderle a negocios de la colonia. La formalidad abre puertas comerciales, no solo obligaciones.`,
      ej: { tit: "La decisión de Doña Lupe", txt: `Una escuela cercana le quiere comprar $8,000 al mes en agua y desechables, pero necesita factura. Con RESICO, el ISR de esa venta sería de alrededor de 2.5 % (por su nivel de ingresos) = $200 al mes, y la utilidad bruta de la venta sería de unos $1,600. Formalizarse le abre un cliente nuevo que vale más de lo que cuesta.` },
      herr: "C10",
      vida: "Haz una lista de clientes o proveedores que hoy pierdes por no facturar o no estar en regla. Esa lista es tu argumento para formalizarte.",
      err: ["Creer que el SAT no ve los depósitos.", "Darse de alta sin elegir bien el régimen.", "Formalizarse y no llevar registros."],
      ejer: [["Menciona tres ventajas de formalizarse.", "Facturar a negocios, acceso a crédito y proveedores formales (también tranquilidad y crecer)."], ["¿Cuál es el primer trámite para formalizarse?", "Obtener el RFC y la contraseña del SAT."]],
      quiz: qz([
        ["vf", "Estar en el SAT permite vender con factura a negocios y escuelas.", true, "Es una ventaja comercial."],
        ["om", "¿Qué deja rastro de tus ingresos aunque no estés dado de alta?", ["Depósitos bancarios y terminales", "El color de tu tienda", "Tu horario", "Nada"], 0, "Además de las facturas de tus proveedores."],
        ["vf", "RESICO está pensado para empresas con ingresos de miles de millones.", false, "Es para personas físicas con ingresos de hasta $3.5 millones al año en 2026."],
        ["om", "¿Cuál es un costo de formalizarse?", ["Más clientes", "Tiempo para facturar y declarar", "Crédito", "Proveedores formales"], 1, "Requiere orden."],
        ["vf", "La formalidad reduce el riesgo de extorsión por falsos inspectores.", true, "Con permisos en regla, es más fácil identificar engaños."]
      ]),
      res: ["Formalizarse abre clientes, crédito y proveedores.", "Cuesta tiempo, impuestos y quizá un contador.", "El SAT ve depósitos, terminales y facturas.", "RESICO está pensado para pequeños negocios.", "Empieza con RFC, régimen, e.firma, facturación y calendario."]
    },
    {
      id: "9-2", t: "RFC, e.firma y buzón tributario", d: "Las tres llaves para relacionarte con el SAT.", min: 30,
      preg: "¿Cuál es la diferencia entre tu contraseña del SAT y tu e.firma?",
      obj: ["Obtener RFC, contraseña y e.firma.", "Saber para qué sirve cada una.", "Mantener activo el buzón tributario."],
      txt: `## RFC
El **Registro Federal de Contribuyentes** es tu identificación fiscal. Las personas físicas lo obtienen con su CURP; al darte de alta con actividad, el SAT registra tu **régimen** y tus **obligaciones**. El documento que lo resume es la **constancia de situación fiscal**, que puedes descargar en el portal del SAT.

## Contraseña (antes CIEC)
Sirve para entrar al portal del SAT, consultar, emitir facturas en el servicio gratuito del SAT y presentar declaraciones.

## e.firma (antes FIEL)
Es tu **firma electrónica avanzada**: un archivo de certificado (.cer), una llave privada (.key) y su contraseña. Tiene el mismo valor que tu firma autógrafa. Se necesita para trámites importantes y para obtener el certificado de sello digital con el que se timbran facturas. Se tramita **con cita**. Tiene **vigencia** (se renueva antes de que venza).

!> La e.firma es como tu firma en papel: **nunca** la compartas ni la dejes en una computadora pública. Si alguien la tiene, puede hacer trámites a tu nombre.

## Buzón tributario
Es el medio por el que el SAT te envía **notificaciones** y tú puedes hacer algunos trámites. Debes registrar y mantener actualizados tus **medios de contacto** (correo y celular). Si no lo atiendes, las notificaciones cuentan como recibidas.

## Opinión de cumplimiento
Documento que dice si estás al corriente con tus obligaciones. Te la pueden pedir bancos, proveedores grandes o el gobierno. Revísala de vez en cuando.

## Checklist
- [ ] RFC con régimen correcto (constancia de situación fiscal).
- [ ] Contraseña activa.
- [ ] e.firma vigente, guardada en dos lugares seguros.
- [ ] Buzón tributario con correo y celular actualizados.
- [ ] Opinión de cumplimiento positiva.`,
      dentro: `En las empresas, la e.firma de la empresa y del representante legal se resguardan como un documento de alto valor, y su uso está limitado a pocas personas. En un negocio familiar, aplica la misma regla: solo el titular usa su e.firma; el contador puede trabajar con autorizaciones o con la contraseña si el titular lo decide, conociendo el riesgo.`,
      ej: { tit: "La carpeta fiscal de Doña Lupe", txt: `En una memoria USB guardada en casa (y una copia en la nube con contraseña): archivos .cer y .key de su e.firma. En su carpeta de permisos: constancia de situación fiscal impresa. En el celular: alerta 30 días antes de que venza su e.firma. Revisa su buzón tributario cada mes.` },
      vida: "Descarga hoy tu constancia de situación fiscal y revisa: ¿tu régimen y tu domicilio son correctos? Revisa la fecha de vencimiento de tu e.firma.",
      err: ["Prestar la e.firma.", "No registrar correo y celular en el buzón tributario.", "Dejar vencer la e.firma."],
      ejer: [["¿Qué tres archivos o datos forman la e.firma?", "El certificado (.cer), la llave privada (.key) y su contraseña."], ["¿Qué documento muestra tu régimen y obligaciones?", "La constancia de situación fiscal."]],
      quiz: qz([
        ["om", "¿Para qué sirve la e.firma?", ["Firmar electrónicamente trámites con el mismo valor que tu firma", "Pagar en el súper", "Entrar al banco", "Nada"], 0, "Es tu firma electrónica avanzada."],
        ["vf", "Si no atiendes el buzón tributario, las notificaciones pueden considerarse recibidas.", true, "Por eso hay que revisarlo."],
        ["vf", "Es seguro prestar la e.firma a cualquier persona de confianza.", false, "Con ella pueden hacer trámites a tu nombre.", true],
        ["om", "¿Qué documento indica si estás al corriente con el SAT?", ["Opinión de cumplimiento", "Corte Z", "Licencia de funcionamiento", "Recibo de luz"], 0, "Lo piden bancos y proveedores."],
        ["om", "La contraseña del SAT antes se llamaba…", ["CIEC", "FIEL", "CURP", "IMSS"], 0, "La e.firma antes se llamaba FIEL."]
      ]),
      res: ["El RFC es tu identificación fiscal; la constancia muestra tu régimen.", "La contraseña sirve para el portal; la e.firma para firmar trámites.", "Nunca compartas tu e.firma.", "Mantén actualizado el buzón tributario.", "Revisa tu opinión de cumplimiento."]
    },
    {
      id: "9-3", e: true, t: "RESICO de personas físicas (2026)", d: "El régimen más usado por las tienditas: tasas, límites y obligaciones.", min: 45,
      preg: "Si cobras $60,000 en un mes, ¿cuánto ISR pagas en RESICO?",
      obj: ["Explicar quién puede tributar en RESICO.", "Calcular el ISR mensual con la tabla de 2026.", "Conocer las obligaciones principales del régimen."],
      txt: `El **Régimen Simplificado de Confianza (RESICO)** para personas físicas (artículos 113-E a 113-J de la Ley del ISR) está pensado para personas con actividades empresariales, profesionales o de arrendamiento con **ingresos de hasta $3.5 millones al año** {secundaria} ([Praxium](https://praxiumconsultores.com/blog/tarifa-resico-personas-fisicas-2026), [LISR en Justia](https://mexico.justia.com/federales/leyes/ley-del-impuesto-sobre-la-renta/titulo-iv/capitulo-ii/seccion-iv)).

## La tabla mensual de 2026
| Ingresos cobrados en el mes (sin IVA) | Tasa |
|---|---|
| Hasta $25,000.00 | 1.00 % |
| Hasta $50,000.00 | 1.10 % |
| Hasta $83,333.33 | 1.50 % |
| Hasta $208,333.33 | 2.00 % |
| Hasta $3,500,000.00 | 2.50 % |

{secundaria} (varias firmas coinciden; verifica en el texto vigente de la LISR).

**Importante:** la tasa se aplica a **todo el ingreso del mes**, no por tramos. Si cobras $50,000 pagas 1.10 % de todo ($550); si cobras $50,001 pagas 1.50 % de todo ($750.02).

## Sin deducciones
En RESICO **no restas gastos**: el ISR se calcula sobre lo **efectivamente cobrado**. Es sencillo, pero si tu margen es bajo y tus gastos altos, puede convenir otro régimen (lección 9.4).

## Retención de 1.25 %
Si le facturas a una **persona moral** (una empresa), esta te **retiene** 1.25 % del pago (sin IVA) como ISR {secundaria}. Esa retención se resta de tu pago mensual.

## Obligaciones principales
- Emitir **facturas (CFDI)** por tus ventas, incluida la **factura global** por ventas al público en general (M10).
- Presentar la **declaración mensual** (ISR e IVA) a más tardar el **día 17** del mes siguiente.
- Presentar la **declaración anual** (en abril, para personas físicas).
- Mantener tu buzón tributario.

## Quién no puede
Hay excepciones (por ejemplo, socios o accionistas de personas morales en ciertos casos, o quienes superen el límite). Revísalas con un contador antes de elegir {nv}.

## Si superas el límite
Si en 2026 rebasas $3.5 millones, dejas de tributar en RESICO conforme a las reglas vigentes. Para 2027 se publicaron cambios (lección 9.6).`,
      dentro: `Muchas tiendas de conveniencia y supermercados son personas morales en el régimen general, con contabilidad completa. Un comisionista o un franquiciatario persona física puede tributar en RESICO si cumple los requisitos y su ingreso propio está dentro del límite; su ingreso es su comisión o su utilidad, no las ventas totales de la cadena (según el esquema de su contrato) {nv}. Es un tema para revisar con un contador antes de firmar.`,
      ej: { tit: "El ISR mensual de Doña Lupe", txt: `| Mes | Cobrado (sin IVA) | Tasa | ISR |
|---|---|---|---|
| Enero | $168,000 | 2.00 % | $3,360 |
| Marzo | $210,600 | 2.50 % | $5,265 |
| Diciembre | $281,000 | 2.50 % | $7,025 |

Su ingreso anual (≈ $2.5 millones) está debajo del límite de $3.5 millones. Para simplificar, el ejemplo considera que toda la venta es ingreso sin IVA; en la realidad se separa el IVA de los productos gravados al 16 % (M11).` },
      herr: "C10",
      vida: "Con tus ventas del último mes (sin IVA), calcula tu ISR de RESICO con C10. Si estás cerca de un cambio de tasa, recuerda que la tasa se aplica a todo el ingreso.",
      err: ["Pensar que en RESICO se restan los gastos.", "Aplicar la tasa por tramos.", "Olvidar la factura global de las ventas al público."],
      ejer: [["Cobraste $40,000 en el mes. ¿ISR en RESICO 2026?", "1.10 % → $440."], ["Cobraste $100,000 y te retuvieron $500. ¿Cuánto pagas?", "2 % = $2,000 − 500 = $1,500."]],
      quiz: qz([
        ["num", "Cobraste $25,000 en el mes. ¿ISR en RESICO 2026?", 250, "$", "1 % de 25,000."],
        ["num", "Cobraste $60,000 en el mes. ¿ISR en RESICO 2026?", 900, "$", "1.50 % de 60,000."],
        ["vf", "En RESICO la tasa se aplica por tramos, como en una tarifa progresiva.", false, "Se aplica a todo el ingreso del mes."],
        ["om", "¿Qué retiene una persona moral cuando le facturas en RESICO?", ["1.25 % de ISR", "16 % de IVA", "30 %", "Nada"], 0, "Se resta de tu pago mensual."],
        ["om", "¿Cuándo vence la declaración mensual?", ["El día 1", "A más tardar el día 17 del mes siguiente", "Cada año", "Nunca"], 1, "Regla general de pagos mensuales."]
      ]),
      res: ["RESICO es para personas físicas con ingresos de hasta $3.5 millones (2026).", "Tasas de 1 % a 2.5 % sobre lo cobrado, sin deducciones.", "La tasa se aplica a todo el ingreso del mes.", "Las personas morales retienen 1.25 %.", "Factura, declara cada mes (día 17) y presenta la anual."]
    },
    {
      id: "9-4", t: "Actividad empresarial (régimen general de personas físicas)", d: "Cuando conviene pagar sobre la utilidad y restar gastos.", min: 35,
      preg: "Si tu tienda gana poco porque tiene muchos gastos, ¿RESICO sigue siendo lo mejor?",
      obj: ["Explicar cómo funciona el régimen de actividades empresariales.", "Compararlo con RESICO.", "Identificar cuándo conviene revisar con un contador."],
      txt: `En el **régimen de actividades empresariales y profesionales** (régimen general de personas físicas), el ISR se calcula sobre la **utilidad**:

**Utilidad fiscal = ingresos − deducciones autorizadas**

Sobre esa utilidad se aplica una **tarifa progresiva** (las tasas suben con el ingreso; la tasa máxima es de 35 %) {secundaria}. Se hacen **pagos provisionales mensuales** y una declaración anual.

## Diferencias con RESICO
| | RESICO | Actividad empresarial |
|---|---|---|
| Base del ISR | Ingresos cobrados | Utilidad (ingresos − deducciones) |
| Tasas | 1 % a 2.5 % (2026) | Tarifa progresiva hasta 35 % |
| Deducciones | No | Sí (compras, renta, sueldos, luz, etc., con requisitos) |
| Contabilidad | Simplificada | Electrónica más completa |
| Límite | $3.5 millones al año (2026) | Sin límite |

## ¿Cuál conviene?
Depende de tu **margen** y tus **gastos**. Ejemplo simplificado (sin considerar todos los detalles de la tarifa):
- Tienda con ventas de $2,000,000 al año y utilidad de $200,000:
  - RESICO: si cobró más de $208,333 algunos meses, pagaría 2–2.5 % de los ingresos → unos **$45,000–$50,000**.
  - Actividad empresarial: el ISR sobre $200,000 de utilidad, con la tarifa progresiva, sería **menor** en muchos casos.
- Tienda con la misma venta pero utilidad de $600,000: RESICO suele ser más barato.

Como la tiendita tiene **margen bajo** y compras altas, conviene **hacer los dos cálculos** con un contador antes de elegir. La comparación depende también de requisitos de deducción, sueldos y otros ingresos.

## Requisitos de las deducciones
Para deducir, en general se necesita **CFDI**, que el gasto sea **estrictamente indispensable** para el negocio y, si pasa de **$2,000**, que se pague por **medio bancario** (transferencia, tarjeta, cheque), no en efectivo (lección 11.5).`,
      dentro: `Las empresas grandes siempre tributan sobre su utilidad y deducen sus compras y gastos. Para ellas sería absurdo pagar sobre ingresos con su margen. Para una tiendita, en cambio, RESICO puede ser más sencillo y barato… o no. La única forma de saberlo es hacer los números.`,
      ej: { tit: "La comparación de Doña Lupe (simplificada)", txt: `Ingresos anuales ≈ $2,500,000. Utilidad fiscal estimada si deduce todo ≈ $260,000.
- RESICO: ≈ $57,000 de ISR al año (la mayoría de los meses a 2.5 %).
- Actividad empresarial: su contador estima un ISR menor sobre la utilidad, pero con más trabajo de contabilidad y requisitos estrictos para cada deducción.

Decide revisar los dos escenarios con su contador antes de la declaración anual. (Cifras ilustrativas.)` },
      herr: "C10",
      vida: "Pide a un contador que calcule tu ISR anual en los dos regímenes con tus datos reales. Lleva tu estado de resultados (M6) y tus facturas de compras.",
      err: ["Elegir RESICO sin comparar cuando el margen es bajo.", "Deducir gastos sin factura o pagados en efectivo arriba de $2,000.", "Pensar que la tasa máxima de 35 % se aplica a toda la utilidad."],
      ejer: [["¿Sobre qué se calcula el ISR en actividad empresarial?", "Sobre la utilidad fiscal: ingresos menos deducciones autorizadas."], ["Menciona dos requisitos de una deducción.", "CFDI y pago por medio bancario si pasa de $2,000 (además, ser indispensable)."]],
      quiz: qz([
        ["om", "En actividad empresarial, el ISR se calcula sobre…", ["Los ingresos", "La utilidad fiscal", "El inventario", "El IVA"], 1, "Ingresos menos deducciones."],
        ["vf", "En actividad empresarial no se pueden restar gastos.", false, "Sí se deducen con requisitos."],
        ["om", "¿Qué tipo de tienda podría pagar menos en actividad empresarial que en RESICO?", ["Una con margen bajo y gastos altos", "Una sin gastos", "Una con utilidad enorme", "Ninguna"], 0, "Porque paga sobre una utilidad pequeña."],
        ["vf", "Un gasto de $3,000 pagado en efectivo es deducible en el régimen general.", false, "Arriba de $2,000 debe pagarse por medio bancario."],
        ["om", "¿Cuál es la tasa máxima de la tarifa progresiva de personas físicas?", ["2.5 %", "16 %", "35 %", "50 %"], 2, "Se aplica solo a la parte alta de la utilidad."]
      ]),
      res: ["La actividad empresarial paga ISR sobre la utilidad.", "Permite deducir gastos con requisitos.", "Usa tarifa progresiva hasta 35 %.", "Con margen bajo y gastos altos, puede convenir más que RESICO.", "Compara los dos regímenes con un contador."]
    },
    {
      id: "9-5", t: "Persona moral: cuándo conviene", d: "S.A. de C.V., S.A.S. y RESICO de personas morales.", min: 30,
      preg: "¿Te conviene crear una empresa (persona moral) para tu minisúper?",
      obj: ["Distinguir persona física y persona moral.", "Conocer las opciones de régimen de una persona moral.", "Identificar señales de que conviene constituir una empresa."],
      txt: `## Persona física y persona moral
- **Persona física**: tú, con tu RFC, haces la actividad. Respondes con tu patrimonio.
- **Persona moral**: una empresa (por ejemplo **S.A. de C.V.** o **S.A.S.**) con su propio RFC, sus socios y su contabilidad.

## Regímenes de una persona moral
| Régimen | Cómo paga ISR | Para quién |
|---|---|---|
| **General** | 30 % sobre la utilidad fiscal | Cualquier tamaño |
| **RESICO de personas morales** | 30 % sobre la utilidad calculada con ingresos cobrados y gastos pagados (flujo) | Ingresos de hasta $35 millones al año (2026); en 2027 sube a $50 millones {secundaria} |

## Ventajas de una persona moral
- Separa el patrimonio del negocio del tuyo (con límites).
- Facilita tener **socios**, inversionistas o una franquicia.
- Algunos proveedores y franquiciantes prefieren contratar con empresas.
- Facilita la **sucesión** (M30).

## Costos
- Constitución (notario o, en el caso de la S.A.S., trámite en línea).
- Contabilidad completa, contador permanente.
- Obligaciones corporativas (asambleas, libros).
- El dinero de la empresa **no es tuyo**: para sacarlo, sueldo o dividendos (con sus impuestos).

## Señales de que conviene revisarlo
- Vas a tener **socios**.
- Te acercas al límite de RESICO de persona física.
- Firmarás una **franquicia** o un contrato grande.
- Tienes **varias sucursales**.

?> Esta decisión requiere un contador y, de preferencia, un abogado. No hay una respuesta única.`,
      dentro: `Iconn (que opera 7-Eleven en México), FEMSA, Soriana y Chedraui son personas morales con estructuras complejas. Muchos franquiciatarios de distintas marcas también operan a través de una persona moral para separar riesgos y facilitar la relación con el franquiciante. Para una tiendita, la persona física suele ser suficiente; el cambio llega con el crecimiento.`,
      ej: { tit: "¿Cuándo pensó Doña Lupe en una persona moral?", txt: `Cuando decide abrir la segunda sucursal con su sobrino Raúl como socio, su contador le sugiere constituir una S.A.S. con ambos como accionistas. Así las aportaciones y la utilidad de cada uno quedan claras por escrito.` },
      vida: "Si tienes o vas a tener socios, escribe hoy cuánto aporta cada uno y cómo se reparten las utilidades. Con eso, pide asesoría sobre si conviene una persona moral.",
      err: ["Crear una empresa sin necesitarla.", "Sacar dinero de la empresa como si fuera propio.", "Tener socios sin nada por escrito."],
      ejer: [["Menciona dos señales de que conviene revisar si constituir una persona moral.", "Tener socios y acercarse al límite de RESICO (también franquicia o varias sucursales)."]],
      quiz: qz([
        ["om", "¿Cuál es la tasa de ISR del régimen general de personas morales?", ["2.5 %", "16 %", "30 %", "35 %"], 2, "30 % sobre la utilidad fiscal."],
        ["vf", "El dinero de una persona moral es libremente del dueño.", false, "Sale como sueldo o dividendos, con sus impuestos."],
        ["om", "¿Hasta cuánto pueden ingresar al año las personas morales en RESICO en 2026?", ["$3.5 millones", "$35 millones", "$500 millones", "No hay límite"], 1, "En 2027 sube a $50 millones."],
        ["vf", "Tener socios es una razón para considerar una persona moral.", true, "Ordena aportaciones y utilidades."],
        ["om", "S.A.S. significa…", ["Sociedad por Acciones Simplificada", "Servicio de Atención al SAT", "Sociedad Anónima Segura", "Sistema de Apertura Simple"], 0, "Se constituye en línea."]
      ]),
      res: ["La persona moral es una empresa con RFC propio.", "Régimen general: 30 % sobre la utilidad.", "RESICO de personas morales: hasta $35 millones en 2026.", "Conviene con socios, crecimiento o franquicias.", "Decídelo con contador y abogado."]
    },
    {
      id: "9-6", t: "Cambios de 2027 (DOF del 13 de noviembre de 2026)", d: "Lo que se publicó para el próximo año y qué falta confirmar.", min: 30,
      preg: "Si las reglas cambian en enero, ¿qué debes revisar en diciembre?",
      obj: ["Conocer los cambios publicados para RESICO en 2027.", "Distinguir lo publicado de lo pendiente de confirmar.", "Preparar la transición."],
      txt: `El **13 de noviembre de 2026** se publicó en el Diario Oficial de la Federación el decreto de reforma a la Ley del ISR, junto con la Ley de Ingresos 2027, con entrada en vigor el **1 de enero de 2027** {secundaria} ([IDC, 13 nov 2026](https://idconline.mx/fiscal-contable/2026/11/13/reforma-lisr-2027-en-el-dof-impacto-y-entrada-en-vigor), [El Contribuyente](https://www.elcontribuyente.mx/2026/11/reforma-fiscal-2027-es-oficial-que-cambia-en-isr-resico-y-lif/)).

## Lo que reportan las fuentes
| Cambio | 2026 | 2027 | Estado |
|---|---|---|---|
| Límite de RESICO personas físicas | $3.5 millones | **$5 millones** | {secundaria} |
| Límite de RESICO personas morales | $35 millones | **$50 millones** | {secundaria} |
| Reingreso a RESICO | Restringido | Se permite volver si los ingresos del año anterior no superaron el límite y se está al corriente | {secundaria} |
| Tasas de RESICO PF | 1 % a 2.5 % | Se mantienen de 1 % a 2.5 %, con tablas ajustadas al nuevo límite | {secundaria} |
| IVA opcional en RESICO | — | La Ley de Ingresos 2027 permitiría optar por pagar IVA a una tasa de 7 % sobre lo cobrado | {nv} |
| Qué pasa si se rebasa el límite | Se sale del régimen | Una fuente indica que solo el excedente pagaría distinto; otras hablan de salida | {nv} |

## Qué hacer
1. En diciembre, revisa con tu contador si tu ingreso de 2026 te deja en RESICO para 2027.
2. Si saliste de RESICO por el límite anterior, pregunta si puedes **reingresar**.
3. No tomes decisiones con notas de prensa solamente: espera las **reglas** del SAT (Resolución Miscelánea Fiscal 2027) y las tablas oficiales.
4. Actualiza la calculadora: la [C10](#/herramienta/C10) usa la **tabla de 2026**.

Consulta también la página [Qué cambia en 2027](#/cambios-2027).`,
      dentro: `Las empresas grandes tienen áreas fiscales que analizan cada reforma desde que se propone en septiembre (Paquete Económico) hasta que se publica en el DOF y el SAT emite reglas. Para un pequeño negocio, la práctica sana es una cita con el contador en diciembre de cada año.`,
      ej: { tit: "Doña Lupe y su segunda sucursal", txt: `Con dos sucursales, Doña Lupe estima ingresos de $4.2 millones en 2027. Con el límite de 2026 ($3.5 millones) habría tenido que salir de RESICO; con el límite publicado para 2027 ($5 millones), podría seguir, si se confirman las reglas. Su contador revisará en enero con las reglas definitivas.` },
      herr: "C10",
      vida: "Agenda una cita con tu contador en diciembre de cada año para revisar los cambios fiscales del siguiente año.",
      err: ["Decidir con base en rumores o notas de prensa sin esperar reglas.", "Usar tablas de un año en otro.", "No revisar si puedes reingresar a RESICO."],
      ejer: [["¿Cuál es el nuevo límite de RESICO para personas físicas en 2027 según el decreto?", "$5 millones al año."], ["¿Por qué esperar las reglas del SAT?", "Porque detallan cómo se aplican los cambios y las tablas oficiales."]],
      quiz: qz([
        ["om", "¿En qué fecha se publicó en el DOF la reforma a la LISR para 2027?", ["1 de enero de 2026", "13 de noviembre de 2026", "17 de abril de 2027", "No se publicó"], 1, "Entra en vigor el 1 de enero de 2027."],
        ["num", "¿Cuál es el límite de RESICO para personas físicas en 2027, en millones de pesos?", 5, "millones", "Sube de 3.5 a 5."],
        ["vf", "La opción de IVA a 7 % en RESICO está totalmente verificada en este curso.", false, "Se marca como no verificada."],
        ["vf", "La calculadora C10 usa la tabla de 2026.", true, "Hay que actualizarla con las tablas oficiales de 2027."],
        ["om", "¿Qué conviene hacer en diciembre?", ["Nada", "Revisar con el contador cómo te afectan los cambios del año siguiente", "Cerrar la tienda", "Cambiar de banco"], 1, "Planear la transición."]
      ]),
      res: ["La reforma 2027 se publicó en el DOF el 13 de noviembre de 2026.", "RESICO PF sube a $5 millones y PM a $50 millones.", "Se permite reingresar con requisitos.", "Algunos detalles siguen sin verificar.", "Espera las reglas del SAT y revisa con tu contador."]
    },
    {
      id: "9-7", t: "Calendario fiscal: declaraciones mensuales y anual", d: "Las fechas que no se te pueden pasar.", min: 30,
      preg: "¿Qué día del mes vence tu pago de impuestos?",
      obj: ["Armar el calendario fiscal de la tienda.", "Preparar la información de cada declaración.", "Evitar recargos por pagos tardíos."],
      txt: `## Fechas clave (persona física en RESICO, regla general)
| Obligación | Cuándo |
|---|---|
| **Factura global** del periodo | Según la periodicidad elegida (lección 10.3) |
| **Declaración mensual** de ISR e IVA | A más tardar el **día 17** del mes siguiente |
| **Declaración anual** | En **abril** del año siguiente (personas físicas) |
| Retenciones y cuotas de empleados (IMSS, si tienes) | Según su calendario (M22) |
| Impuesto sobre nómina estatal (si tienes empleados) | Según tu estado {nv} |
| Refrendos y licencias municipales | Según tu municipio (lección 3.3) |

Si el día 17 es inhábil, suele recorrerse al siguiente día hábil.

## Qué preparar cada mes
1. **Ventas cobradas** del mes (cortes Z y estados de cuenta), separadas por tasa de IVA (0 % y 16 %).
2. **Facturas emitidas** (incluida la global).
3. **Facturas recibidas** de tus compras y gastos (para el IVA acreditable y, en el régimen general, deducciones).
4. **Retenciones** que te hicieron (si facturaste a personas morales).
5. Con eso, tú o tu contador presentan la declaración y generan la **línea de captura** para pagar.

## Recargos y actualizaciones
Pagar tarde genera **actualización** (por inflación) y **recargos** (como intereses), además de posibles **multas**. Lo más barato es pagar a tiempo.

## Un calendario visible
Pon en la pared de la trastienda (o en tu celular) un calendario con:
- Día 5: reunir ventas, facturas y comprobantes del mes anterior.
- Día 10: revisar con el contador.
- Día 15: pagar (dos días antes del límite).`,
      dentro: `Las empresas tienen calendarios fiscales con decenas de obligaciones al año. Un pequeño contribuyente tiene pocas, pero las mismas consecuencias si las olvida. Las cadenas automatizan; tú puedes programar alertas en el celular.`,
      ej: { tit: "El calendario de Doña Lupe", txt: `| Día | Tarea |
|---|---|
| Último día del mes | Factura global del mes |
| Día 5 | Descargar facturas recibidas del portal del SAT y juntar cortes |
| Día 10 | Enviar todo al contador |
| Día 15 | Pagar con la línea de captura |
| Abril | Declaración anual |` },
      herr: "C10",
      vida: "Programa hoy tres alarmas mensuales en tu celular: día 5, día 10 y día 15, con el texto de cada tarea.",
      err: ["Esperar al día 17 para reunir la información.", "No separar ventas por tasa de IVA.", "Pagar tarde y acumular recargos."],
      ejer: [["¿Hasta qué día se presenta la declaración mensual?", "Hasta el día 17 del mes siguiente."], ["¿Qué cinco cosas preparas cada mes?", "Ventas cobradas, facturas emitidas, facturas recibidas, retenciones y la declaración con su línea de captura."]],
      quiz: qz([
        ["om", "¿Cuándo se presenta la declaración anual de personas físicas?", ["En enero", "En abril", "En diciembre", "Cada mes"], 1, "En abril del año siguiente."],
        ["vf", "Pagar tarde genera actualización y recargos.", true, "Además de posibles multas."],
        ["om", "¿Qué necesitas para el IVA acreditable?", ["Facturas recibidas de tus compras y gastos", "Fotos de la tienda", "El inventario", "Nada"], 0, "Los CFDI de tus proveedores."],
        ["vf", "Las ventas deben separarse por tasa de IVA (0 % y 16 %).", true, "Para calcular el IVA correctamente."],
        ["num", "Si la declaración vence el día 17, ¿cuántos días antes pagas si lo haces el día 15?", 2, "días", "Margen de seguridad."]
      ]),
      res: ["La declaración mensual vence el día 17 del mes siguiente.", "La anual de personas físicas es en abril.", "Reúne ventas, facturas y retenciones desde el día 5.", "Pagar tarde genera recargos.", "Programa alertas en tu celular."]
    },
    {
      id: "9-8", t: "Multas comunes y cómo evitarlas", d: "Los errores que más cuestan a un pequeño negocio.", min: 30,
      preg: "¿Cuál crees que es el error fiscal más común en una tiendita?",
      obj: ["Identificar las infracciones fiscales comunes.", "Prevenirlas con hábitos sencillos.", "Saber qué hacer si llega una carta del SAT."],
      txt: `El Código Fiscal de la Federación establece multas por no cumplir obligaciones. Los montos cambian y se actualizan, así que aquí nos enfocamos en **qué** evitar {nv}.

## Errores comunes
| Error | Cómo evitarlo |
|---|---|
| No presentar declaraciones (aunque sean en ceros) | Calendario y alertas (lección 9.7) |
| Presentar tarde | Pagar dos días antes del límite |
| No emitir la factura global de ventas al público | Programarla al cierre de cada periodo (M10) |
| No dar factura cuando el cliente la pide | Tener sistema de facturación listo |
| No actualizar el domicilio fiscal | Avisar al SAT si cambias de local |
| No atender el buzón tributario | Revisarlo cada mes |
| Depósitos bancarios que no coinciden con lo declarado | Separar cuentas y conciliar (M8) |
| Deducir gastos sin requisitos (régimen general) | Factura y pago bancario arriba de $2,000 |

## Si te llega una carta o notificación del SAT
1. **No la ignores**: tienen plazos.
2. Léela con calma: puede ser una invitación a regularizarte, una solicitud de información o un requerimiento.
3. Confirma que sea **auténtica** (llega por buzón tributario o con datos verificables; desconfía de correos con enlaces raros o llamadas que piden pagos a cuentas personales).
4. Llévala a tu contador.
5. Responde **dentro del plazo**.

## Regularizarte
Si tienes declaraciones pendientes, presentarlas **antes** de que el SAT te requiera suele ser más barato. Un contador puede ayudarte a ordenar el pasado.

!> El SAT no pide pagos por WhatsApp ni a cuentas de personas. Ante la duda, entra directamente a sat.gob.mx o llama a los números oficiales.`,
      dentro: `Las empresas grandes tienen auditorías internas y externas que revisan su cumplimiento cada año. Un pequeño negocio puede hacer su «auditoría» anual con su contador: revisar que todas las declaraciones estén presentadas, que la opinión de cumplimiento sea positiva y que los datos del SAT estén actualizados.`,
      ej: { tit: "La carta de Doña Lupe", txt: `Doña Lupe recibe en su buzón tributario una invitación del SAT porque sus depósitos bancarios del año anterior fueron mayores que lo que declaró: había depositado también dinero de servicios cobrados (que no es su ingreso). Con su contador, responde explicando y mostrando los comprobantes de la plataforma de pagos. Desde entonces separa ese dinero en otra línea de su conciliación.` },
      vida: "Revisa hoy tu buzón tributario y tu opinión de cumplimiento. Si hay algo pendiente, agéndalo con tu contador esta semana.",
      err: ["Ignorar una carta del SAT.", "No presentar declaraciones en ceros cuando aplican.", "Caer en correos o llamadas falsas a nombre del SAT."],
      ejer: [["Menciona tres errores fiscales comunes.", "No presentar declaraciones, presentar tarde y no emitir factura global (también no atender el buzón)."], ["¿Qué haces si recibes un mensaje de WhatsApp «del SAT» pidiéndote un pago?", "No pagar; verificar directamente en sat.gob.mx o con los números oficiales."]],
      quiz: qz([
        ["vf", "Si no tuviste ventas en un periodo, nunca hay que presentar nada.", false, "Puede haber que presentar declaraciones en ceros según tus obligaciones."],
        ["om", "¿Qué haces con una carta del SAT?", ["Ignorarla", "Leerla, verificar que sea auténtica, llevarla al contador y responder a tiempo", "Tirarla", "Pagar a quien la mandó por WhatsApp"], 1, "Tienen plazos."],
        ["vf", "El SAT pide pagos por WhatsApp a cuentas personales.", false, "Es un fraude.", true],
        ["om", "¿Qué puede causar que tus depósitos no coincidan con lo declarado?", ["Mezclar dinero de servicios o personal en la cuenta", "Tener precios visibles", "Hacer arqueo", "Usar PEPS"], 0, "Separa y concilia."],
        ["vf", "Regularizarse antes de un requerimiento suele ser más barato.", true, "Conviene revisar con un contador."]
      ]),
      res: ["Las multas vienen de no declarar, declarar tarde o no facturar.", "Usa calendario y alertas.", "No ignores cartas del SAT; verifica que sean auténticas.", "Separa cuentas para que tus depósitos coincidan.", "Regularízate antes de que te requieran."]
    }
  ]
});
