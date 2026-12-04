// M10. Facturación CFDI 4.0
registrarModulo({
  id: "m10", n: 10, nivel: 3, titulo: "Facturación CFDI 4.0", quizMin: 25, quizN: 20, criticas: true,
  aviso: "Educación general, no asesoría fiscal. Los catálogos, claves y reglas del CFDI se actualizan: confirma en el portal del SAT y con tu proveedor de facturación.",
  objetivo: "Entender qué es un CFDI, emitir una factura a un cliente con RFC, emitir la factura global de ventas al público en general, manejar cancelaciones, notas de crédito y complementos de pago, revisar las facturas de los proveedores y conectar el punto de venta con la facturación.",
  clave: "cfdi factura electronica 4.0 timbrado pac receptor rfc codigo postal regimen fiscal uso del cfdi factura global publico en general xaxx010101000 s01 periodicidad cancelacion nota de credito complemento de pago pue ppd forma de pago verificar cfdi",
  actividades: ["Practica en el [simulador S13](#/simulacion/S13) hasta armar una factura global sin errores.", "Descarga del portal del SAT las facturas que recibiste el mes pasado y revisa que estén vigentes y a tu nombre."],
  sims: ["S13"], herr: [],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 % y acertando todas las preguntas críticas.",
  extra: qz([
    ["om", "¿Qué RFC se usa en la factura global por ventas al público en general?", ["XAXX010101000", "XEXX010101000", "El RFC de la tienda", "AAA010101AAA"], 0, "XEXX010101000 es para extranjeros.", true],
    ["om", "¿Qué uso del CFDI lleva la factura global?", ["G03 Gastos en general", "S01 Sin efectos fiscales", "G01 Adquisición de mercancías", "P01"], 1, "S01, sin efectos fiscales.", true],
    ["vf", "En el CFDI 4.0, para facturar a un cliente se necesita su RFC, nombre, código postal fiscal y régimen fiscal.", true, "Deben coincidir con su constancia de situación fiscal.", true],
    ["vf", "La factura global debe desglosar el IVA y el IEPS por separado cuando aplican.", true, "Los impuestos van desglosados.", true],
    ["om", "¿Qué es un PAC?", ["El proveedor autorizado que certifica (timbra) las facturas", "Un tipo de impuesto", "Una tienda", "Una promoción"], 0, "Proveedor Autorizado de Certificación."]
  ]),
  lecciones: [
    {
      id: "10-1", e: true, t: "Qué es un CFDI", d: "La factura electrónica mexicana y sus partes.", min: 35,
      preg: "Un cliente te pide «factura». ¿Qué es exactamente lo que le vas a dar?",
      obj: ["Explicar qué es un CFDI y quién lo valida.", "Identificar sus partes principales.", "Distinguir tipos de comprobante."],
      txt: `El **CFDI** (Comprobante Fiscal Digital por Internet) es la factura electrónica en México. La versión vigente es la **4.0**. Es un archivo **XML** (los datos) que suele acompañarse de un **PDF** (la representación impresa).

## Cómo se crea
1. Llenas los datos en un sistema de facturación (el gratuito del SAT o uno comercial).
2. El sistema lo firma con tu **certificado de sello digital** (que obtienes con tu e.firma).
3. Un **PAC** (Proveedor Autorizado de Certificación) lo **timbra**: lo valida y le asigna un **folio fiscal** (UUID).
4. El SAT recibe una copia. Desde ese momento la factura **existe** y se puede verificar.

## Partes principales
| Parte | Ejemplos |
|---|---|
| **Emisor** | Tu RFC, nombre, régimen fiscal, código postal del lugar de expedición |
| **Receptor** | RFC, nombre, código postal fiscal y régimen del cliente; uso del CFDI |
| **Conceptos** | Clave de producto o servicio, cantidad, unidad, descripción, precio, impuestos |
| **Impuestos** | IVA (0 % o 16 %), IEPS cuando aplica, retenciones |
| **Pago** | Forma de pago (efectivo, transferencia, tarjeta…) y método (PUE o PPD) |
| **Timbre** | Folio fiscal, fecha de certificación, sellos |

## Tipos de comprobante
- **Ingreso (I)**: cuando vendes.
- **Egreso (E)**: notas de crédito (devoluciones, descuentos).
- **Pago (P)**: complemento de pago para ventas a crédito (lección 10.4).
- **Nómina (N)**: recibos de sueldo de tus empleados (M22).
- **Traslado (T)**: para mover mercancía (poco común en una tiendita).

## Método de pago
- **PUE** (pago en una sola exhibición): ya te pagaron al facturar.
- **PPD** (pago en parcialidades o diferido): te pagarán después; luego emites complemento de pago.`,
      dentro: `Las cadenas emiten millones de CFDI al mes con sistemas automáticos conectados a sus cajas; el cliente que quiere factura captura sus datos en una página con el número de ticket. Muchos puntos de venta para tiendas pequeñas ofrecen una función parecida (lección 10.6).`,
      ej: { tit: "Una factura de Doña Lupe a un taller mecánico", txt: `- **Emisor**: Guadalupe Hernández (ficticia), RESICO, CP de la tienda.
- **Receptor**: Taller El Pistón (persona física ficticia), RFC, CP fiscal, régimen y uso «G03 Gastos en general».
- **Conceptos**: 4 garrafones de agua, 2 paquetes de papel, 1 caja de guantes.
- **Impuestos**: IVA 16 % en papel y guantes; el agua natural en garrafón con tasa 0 % según la Ley del IVA {nv}.
- **Pago**: transferencia (03), PUE.` },
      sim: "S13",
      vida: "Pide a un proveedor tu última factura en XML y PDF y localiza cada parte de la tabla de la lección.",
      err: ["Pensar que el PDF es la factura (lo legal es el XML timbrado).", "Usar PUE cuando todavía no te pagan.", "Facturar con datos del cliente que no coinciden con su constancia."],
      ejer: [["¿Quién timbra un CFDI?", "Un PAC (Proveedor Autorizado de Certificación)."], ["¿Qué método de pago usas si el cliente te pagará en 15 días?", "PPD (pago en parcialidades o diferido)."]],
      quiz: qz([
        ["om", "¿Qué es el CFDI?", ["La factura electrónica mexicana", "Un impuesto", "Un banco", "Una licencia"], 0, "Comprobante Fiscal Digital por Internet."],
        ["vf", "Lo que tiene validez fiscal es el archivo XML timbrado.", true, "El PDF es una representación."],
        ["om", "¿Qué tipo de comprobante es una nota de crédito?", ["Ingreso", "Egreso", "Nómina", "Traslado"], 1, "Egreso (E)."],
        ["om", "PUE significa…", ["Pago en una sola exhibición", "Pago urgente", "Precio unitario estimado", "Producto de uso especial"], 0, "Ya te pagaron."],
        ["vf", "El folio fiscal (UUID) lo asigna el timbrado.", true, "Identifica a cada CFDI."]
      ]),
      res: ["El CFDI 4.0 es la factura electrónica.", "Lo timbra un PAC y el SAT recibe copia.", "Tiene emisor, receptor, conceptos, impuestos, pago y timbre.", "Tipos: ingreso, egreso, pago, nómina y traslado.", "PUE si ya te pagaron; PPD si te pagarán después."]
    },
    {
      id: "10-2", t: "Factura a un cliente con RFC", d: "Los datos que pide el CFDI 4.0 y cómo no equivocarse.", min: 35,
      preg: "Un cliente te dicta su RFC y nombre. ¿Es suficiente para facturarle?",
      obj: ["Pedir los datos correctos del receptor.", "Elegir uso del CFDI, forma y método de pago.", "Evitar los rechazos más comunes."],
      txt: `## Lo que debes pedir al cliente
En el CFDI 4.0, los datos del receptor deben **coincidir** con su constancia de situación fiscal:
1. **RFC**.
2. **Nombre o razón social**, tal como aparece en el SAT (en personas morales, sin el régimen societario «S.A. de C.V.», según las reglas vigentes) {nv}.
3. **Código postal** de su domicilio fiscal.
4. **Régimen fiscal**.
5. **Uso del CFDI** (para qué usará la factura, por ejemplo «G03 Gastos en general» o «G01 Adquisición de mercancías»).

Lo más fácil: pedirle una foto de su **constancia de situación fiscal** o el código QR de la constancia.

## Forma de pago (catálogo del SAT)
| Clave | Forma |
|---|---|
| 01 | Efectivo |
| 03 | Transferencia electrónica |
| 04 | Tarjeta de crédito |
| 28 | Tarjeta de débito |
| 99 | Por definir (cuando es PPD) |

## Conceptos
Cada producto lleva una **clave de producto o servicio** del catálogo del SAT y una **clave de unidad** (pieza, kilogramo, litro). Tu sistema de facturación suele traerlas; configúralas una vez por producto o categoría.

## Errores que causan rechazo
- Nombre o código postal que no coinciden con el SAT.
- Régimen fiscal incompatible con el uso del CFDI.
- RFC mal escrito.

## ¿Cuándo pedirla?
Lo ideal es facturar en el momento o el mismo día. Si el cliente la pide después, revisa las reglas del SAT y de tu facturador sobre plazos y sobre ventas ya incluidas en una factura global {nv}.`,
      dentro: `Las cadenas resolvieron el problema de los datos con portales de autofacturación: el cliente captura sus datos y el sistema los valida contra los servicios del SAT antes de timbrar. Algunos facturadores para pequeños negocios ya ofrecen validación del RFC y los datos del receptor.`,
      ej: { tit: "El error del código postal", txt: `Doña Lupe factura a una papelería con el código postal del local, pero el domicilio fiscal registrado en el SAT es el de la casa del dueño. El timbrado se rechaza. Pide la constancia, corrige el código postal y la factura se timbra.` },
      sim: "S13",
      vida: "Imprime una tarjeta para tus clientes: «Para facturar necesito: RFC, nombre, código postal fiscal, régimen y uso del CFDI (o tu constancia)».",
      err: ["Facturar con el domicilio del local del cliente en lugar del fiscal.", "Poner forma de pago «efectivo» cuando pagaron con tarjeta.", "No configurar claves de producto."],
      ejer: [["Menciona los cinco datos del receptor en CFDI 4.0.", "RFC, nombre, código postal fiscal, régimen fiscal y uso del CFDI."], ["¿Qué clave de forma de pago es la tarjeta de débito?", "28."]],
      quiz: qz([
        ["om", "¿Qué documento del cliente evita errores al facturar?", ["Su constancia de situación fiscal", "Su credencial del gimnasio", "Su ticket", "Su recibo de luz"], 0, "Tiene todos sus datos fiscales.", true],
        ["om", "Forma de pago 03 es…", ["Efectivo", "Transferencia electrónica", "Tarjeta de crédito", "Por definir"], 1, "Catálogo del SAT."],
        ["vf", "Si el código postal del receptor no coincide con el SAT, la factura puede rechazarse.", true, "Es un error común en CFDI 4.0.", true],
        ["om", "¿Qué uso del CFDI es común para gastos de un negocio?", ["S01", "G03 Gastos en general", "N01", "P01"], 1, "G03."],
        ["vf", "Cada producto facturado necesita una clave de producto o servicio.", true, "Y una clave de unidad."]
      ]),
      res: ["Pide RFC, nombre, CP fiscal, régimen y uso del CFDI.", "La constancia de situación fiscal evita errores.", "Elige bien forma y método de pago.", "Configura claves de producto y unidad.", "Factura en el momento o el mismo día."]
    },
    {
      id: "10-3", e: true, t: "Factura global al público en general", d: "Cómo facturar las ventas a clientes que no piden factura.", min: 45,
      preg: "Vendiste $210,000 en el mes y nadie te pidió factura. ¿Tienes que facturar algo?",
      obj: ["Explicar qué es la factura global.", "Llenar sus datos obligatorios.", "Elegir la periodicidad y emitirla a tiempo."],
      txt: `Las ventas a clientes que **no piden factura** se amparan con una **factura global** (CFDI global): un solo CFDI que agrupa esas ventas de un periodo {secundaria} ([IDC, 2025](https://idconline.mx/fiscal-contable/2025/07/21/cfdi-global-en-el-resico-claves-para-cumplir-con-el-sat), [Facturama](https://facturama.mx/docs/es/cfdi40/factura-global)).

## Datos del receptor (fijos)
| Campo | Valor |
|---|---|
| RFC | **XAXX010101000** |
| Nombre | **PÚBLICO EN GENERAL** |
| Código postal | El del **lugar de expedición** (tu tienda) |
| Régimen fiscal del receptor | Sin obligaciones fiscales (616) |
| Uso del CFDI | **S01 Sin efectos fiscales** |

## Nodo «Información global»
| Campo | Qué poner |
|---|---|
| **Periodicidad** | Diaria, semanal, quincenal, mensual o bimestral, según lo que te permitan las reglas |
| **Meses** | El mes (o bimestre) de las ventas |
| **Año** | El año de las ventas |

## Conceptos
Cada concepto suele corresponder a un **ticket o nota de venta** (o al resumen de las operaciones del periodo), con la clave **01010101** «No existe en el catálogo» y la unidad **ACT** (actividad) {secundaria}. Los impuestos (**IVA** y **IEPS** cuando aplica) deben ir **desglosados** por separado.

## Periodicidad: lo que aún hay que confirmar
Las fuentes consultadas **no coinciden** sobre la periodicidad permitida para RESICO: algunas señalan que puede ser diaria, semanal o mensual; otras afirman que para RESICO es **mensual** {nv}. Confírmalo con tu contador y en la Resolución Miscelánea Fiscal vigente.

## Reglas prácticas
- Emítela al **cierre del periodo**, con los cortes Z.
- **No incluyas** ventas que ya facturaste a un cliente con RFC.
- Una fuente indica que el CFDI global solo puede **cancelarse** en el mes en que se emitió {secundaria}: revísala bien antes de timbrar.
- Separa ventas a tasa 0 % y a tasa 16 %.`,
      dentro: `Las cadenas emiten facturas globales de forma automática con la información de cada caja. Una tienda con punto de venta puede generar la global desde el sistema (lección 10.6); sin sistema, se arma con la suma de los cortes Z del periodo y se timbra en el facturador.`,
      ej: { tit: "La factura global de marzo de Doña Lupe", txt: `| Dato | Valor |
|---|---|
| Receptor | XAXX010101000 · PÚBLICO EN GENERAL · CP de la tienda · régimen 616 · uso S01 |
| Periodicidad | Mensual · Mes 03 · Año 2026 |
| Ventas tasa 0 % | $142,300 |
| Ventas tasa 16 % (base) | $56,034 · IVA $8,965 |
| Ventas ya facturadas con RFC (excluidas) | $3,301 |

Total amparado: 142,300 + 56,034 + 8,965 = **$207,299** = 210,600 − 3,301 ✓` },
      sim: "S13",
      vida: "Pon en tu calendario la fecha de tu factura global y prepara los cortes Z del periodo antes de esa fecha.",
      err: ["Usar el RFC de extranjeros (XEXX010101000).", "Incluir ventas ya facturadas a clientes con RFC.", "No desglosar el IVA."],
      ejer: [["¿Qué uso del CFDI lleva la factura global?", "S01 Sin efectos fiscales."], ["Vendiste $50,000 en el mes; $4,000 los facturaste a clientes con RFC. ¿Cuánto ampara la global?", "$46,000."]],
      quiz: qz([
        ["om", "¿Qué nombre lleva el receptor de la factura global?", ["Público en general", "Cliente varios", "Tu nombre", "SAT"], 0, "PÚBLICO EN GENERAL.", true],
        ["om", "¿Qué código postal lleva el receptor en la global?", ["El del SAT", "El del lugar de expedición", "El del cliente", "00000"], 1, "El de tu tienda.", true],
        ["vf", "Las ventas facturadas a clientes con RFC también se incluyen en la global.", false, "Se excluyen para no duplicarlas.", true],
        ["vf", "La periodicidad de la factura global para RESICO está confirmada en este curso como mensual.", false, "Las fuentes no coinciden; se marca como no verificado."],
        ["num", "Ventas del mes $80,000; facturadas con RFC $6,500. ¿Cuánto ampara la global?", 73500, "$", "80,000 − 6,500."]
      ]),
      res: ["La factura global ampara ventas a quien no pide factura.", "RFC XAXX010101000, PÚBLICO EN GENERAL, CP de la tienda, uso S01.", "Lleva el nodo de información global: periodicidad, mes y año.", "Desglosa IVA e IEPS; excluye ventas ya facturadas.", "Confirma la periodicidad permitida con tu contador."]
    },
    {
      id: "10-4", t: "Cancelaciones, notas de crédito y complementos de pago", d: "Corregir sin romper las reglas.", min: 35,
      preg: "Facturaste con un error. ¿Basta con hacer otra factura?",
      obj: ["Cancelar un CFDI con el motivo correcto.", "Usar notas de crédito para devoluciones y descuentos.", "Emitir complementos de pago en ventas a crédito."],
      txt: `## Cancelar un CFDI
Al cancelar se elige un **motivo** {secundaria}:
| Clave | Motivo | Cuándo |
|---|---|---|
| 01 | Comprobante emitido con errores con relación | Hay un error y emites otro que lo sustituye (se relacionan) |
| 02 | Comprobante emitido con errores sin relación | Error sin factura sustituta |
| 03 | No se llevó a cabo la operación | La venta no se hizo |
| 04 | Operación nominativa relacionada en una factura global | La venta estaba en la global y luego el cliente pidió factura con su RFC |

En algunos casos el **receptor debe aceptar** la cancelación; en otros no. Hay **plazos** para cancelar. Revisa las reglas vigentes en tu facturador {nv}.

**Orden correcto con motivo 01**: primero emites la factura **correcta**, luego cancelas la errónea indicando la que la sustituye.

## Notas de crédito (CFDI de egreso)
Sirven para **devoluciones**, **descuentos** o **bonificaciones** posteriores a la venta. Se relacionan con la factura original. Así no cancelas una venta que sí ocurrió.

## Complemento de pago (CFDI de pago)
Si facturaste con **PPD** (te pagarían después), cuando recibes el pago emites un **complemento de pago** con: fecha, forma de pago, monto y la factura que se paga. Se emite dentro del plazo que marcan las reglas (por lo general en los días siguientes al mes del pago) {nv}.

## En una tiendita
- Las cancelaciones deben ser **raras**: revisa los datos antes de timbrar.
- Las devoluciones de clientes del público en general normalmente no requieren nota de crédito individual; se ajustan en tus ventas del periodo. Si el cliente tenía factura con RFC, sí se emite nota de crédito.
- Si vendes a crédito a negocios (escuelas, oficinas), usa PPD y complementos.`,
      dentro: `Las cadenas reciben de sus proveedores notas de crédito por promociones y bonificaciones, y emiten miles de complementos de pago. En la relación con tus proveedores, pide que las bonificaciones y descuentos vengan con su nota de crédito: así tu costo real queda documentado.`,
      ej: { tit: "Tres casos de Doña Lupe", txt: `1. Facturó al taller con un precio equivocado → emite la factura correcta y cancela la anterior con motivo 01, relacionándolas.
2. La escuela devuelve 3 garrafones de una factura → emite una nota de crédito por esos 3.
3. La escuela paga a 15 días → facturó con PPD; al recibir la transferencia emite el complemento de pago.` },
      sim: "S13",
      vida: "Antes de timbrar cualquier factura, revisa tres cosas: datos del cliente, totales e impuestos. Te ahorrará cancelaciones.",
      err: ["Cancelar antes de emitir la sustituta con motivo 01.", "Cancelar una venta real en lugar de hacer una nota de crédito.", "Olvidar el complemento de pago en ventas PPD."],
      ejer: [["¿Qué documento usas para un descuento posterior a la venta?", "Una nota de crédito (CFDI de egreso)."], ["Facturaste con PPD y te pagaron. ¿Qué emites?", "Un complemento de pago."]],
      quiz: qz([
        ["om", "Motivo de cancelación cuando la venta no se realizó:", ["01", "02", "03", "04"], 2, "03 No se llevó a cabo la operación."],
        ["vf", "Con el motivo 01 se emite primero la factura correcta y luego se cancela la errónea.", true, "Se relacionan.", true],
        ["om", "¿Qué se emite al recibir el pago de una factura PPD?", ["Nota de crédito", "Complemento de pago", "Factura global", "Nada"], 1, "CFDI de tipo pago."],
        ["vf", "Una devolución de un cliente con factura se maneja con nota de crédito.", true, "Se relaciona con la factura original."],
        ["om", "Motivo 04 se usa cuando…", ["La venta estaba en la global y el cliente pidió factura con su RFC", "No hubo venta", "El cliente no pagó", "Cambió el precio"], 0, "Operación nominativa relacionada en una global."]
      ]),
      res: ["Cancela con el motivo correcto y en plazo.", "Con motivo 01, primero emite la correcta.", "Usa notas de crédito para devoluciones y descuentos.", "Emite complemento de pago en ventas PPD.", "Revisa antes de timbrar para no cancelar."]
    },
    {
      id: "10-5", t: "Facturas que recibes de proveedores: cómo revisarlas", d: "Que tus compras estén bien facturadas.", min: 30,
      preg: "Tu proveedor te dio una factura, pero ¿sabes si es válida?",
      obj: ["Revisar que una factura recibida esté bien emitida a tu nombre.", "Verificar su vigencia en el SAT.", "Descargar las facturas recibidas del portal del SAT."],
      txt: `## Qué revisar en cada factura de proveedor
| Dato | Debe decir |
|---|---|
| Receptor | **Tu** RFC, nombre, código postal fiscal y régimen |
| Uso del CFDI | El que corresponde (por ejemplo «G01 Adquisición de mercancías» para mercancía) |
| Conceptos | Lo que realmente compraste, con cantidades y precios correctos |
| Impuestos | IVA desglosado (0 % o 16 %); IEPS cuando el proveedor deba trasladarlo |
| Forma y método de pago | Cómo y cuándo pagaste |
| Estado | **Vigente** (no cancelada) |

## Verificar
- En el portal del SAT hay un **verificador de CFDI**: con el folio fiscal, el RFC del emisor y del receptor y el total, te dice si está vigente.
- En el portal también puedes **descargar** todas las facturas emitidas a tu RFC en un periodo.

## Por qué importa
- **IVA acreditable**: el IVA que pagaste a proveedores (en productos a 16 %) puede restarse del IVA que cobraste, si cumples requisitos (M11).
- **Deducciones** (en el régimen general).
- **Control de compras**: comparar lo facturado con lo recibido detecta errores y cobros de más.
- **Evitar problemas**: una factura de un proveedor que el SAT considera con operaciones inexistentes («factureras») puede causarte problemas. Compra a proveedores reales.

## Rutina mensual
1. Descarga del SAT las facturas recibidas del mes.
2. Compara con tus notas de compra y tu libro diario.
3. Si falta una factura de una compra, pídela al proveedor.
4. Si aparece una factura que **no reconoces**, investígala (podría ser un error o un uso indebido de tu RFC).`,
      dentro: `En las cadenas, cada factura de proveedor se compara automáticamente con la orden de compra y con lo recibido en el almacén («conciliación de tres vías»): si no coinciden, no se paga. Una tienda pequeña puede hacer una versión simple: nota de recepción + factura + pago.`,
      ej: { tit: "La revisión de Doña Lupe", txt: `Al descargar sus facturas de marzo encuentra:
- 14 facturas de proveedores, todas vigentes.
- Una factura de botanas con 3 cajas más de las recibidas → pide nota de crédito.
- Una factura de un proveedor que no conoce por $4,800 → llama: era otro cliente con RFC parecido; el proveedor la cancela.` },
      vida: "El día 5 de cada mes descarga tus facturas recibidas del portal del SAT y compáralas con tus notas de compra.",
      err: ["Aceptar facturas a nombre de otra persona.", "No comparar la factura con lo recibido.", "Ignorar facturas que no reconoces."],
      ejer: [["¿Qué uso del CFDI corresponde a la compra de mercancía para revender?", "G01 Adquisición de mercancías."], ["¿Dónde verificas si una factura está vigente?", "En el verificador de CFDI del portal del SAT."]],
      quiz: qz([
        ["vf", "Una factura de proveedor debe tener tu RFC y tus datos fiscales.", true, "Si no, no te sirve."],
        ["om", "¿Qué te permite el IVA de tus compras a 16 %, cumpliendo requisitos?", ["Acreditarlo contra el IVA que cobraste", "Nada", "Venderlo", "Duplicarlo"], 0, "IVA acreditable."],
        ["vf", "Si aparece en el SAT una factura a tu nombre que no reconoces, conviene investigarla.", true, "Puede ser un error o un uso indebido."],
        ["om", "¿Qué compara la «conciliación de tres vías»?", ["Orden de compra, recepción y factura", "Precio, color y peso", "IVA, IEPS e ISR", "Banco, caja y casa"], 0, "Si no coinciden, no se paga."],
        ["vf", "Comprar a proveedores con operaciones inexistentes puede causarte problemas fiscales.", true, "Compra a proveedores reales."]
      ]),
      res: ["Revisa que cada factura recibida tenga tus datos correctos.", "Verifica su vigencia en el portal del SAT.", "Compara factura contra lo recibido.", "El IVA de tus compras puede acreditarse con requisitos.", "Investiga facturas que no reconoces."]
    },
    {
      id: "10-6", t: "El punto de venta y el facturador", d: "Conectar ventas, tickets y facturas.", min: 30,
      preg: "Un cliente vuelve con su ticket y te pide factura. ¿Cuánto te tardas?",
      obj: ["Conocer las opciones para facturar desde una tienda.", "Configurar productos con claves fiscales y tasas.", "Ofrecer autofacturación a los clientes."],
      txt: `## Opciones para facturar
| Opción | Ventaja | Desventaja |
|---|---|---|
| **Facturador gratuito del SAT** | Sin costo | Captura manual; lento con muchas facturas |
| **Facturador en línea de pago** | Plantillas, clientes guardados, global más fácil | Costo por factura o por paquete |
| **Punto de venta con facturación** | Factura desde el ticket; global automática | Costo del sistema o del módulo de facturación |
| **Portal de autofacturación** | El cliente captura sus datos con su ticket | Requiere sistema que lo ofrezca |

## Configuración una sola vez
En tu punto de venta o facturador, cada producto (o categoría) debe tener:
- **Clave de producto o servicio** del SAT.
- **Unidad** (pieza, kilogramo, litro).
- **Tasa de IVA** (0 % o 16 %) y si lleva IEPS trasladado (casi nunca en una tienda que revende).

Con eso, el sistema separa solo las ventas por tasa para la factura global y la declaración.

## Ticket con datos para facturar
El ticket puede incluir: folio, fecha, total y la leyenda «Si requiere factura, solicítela con este ticket» y el plazo. Si tienes portal de autofacturación, imprime la dirección y el código.

## Control
- Marca en el sistema las ventas ya facturadas para **excluirlas** de la global.
- Respalda tus XML (el SAT los conserva, pero conviene tener copia).`,
      dentro: `Los puntos de venta comerciales para abarrotes, como SICAR, ofrecen módulos de facturación electrónica (lección 19.2); otros sistemas se conectan con facturadores externos. Las cadenas tienen portales de autofacturación con el número de ticket. La tiendita puede tener una versión simple de lo mismo.`,
      ej: { tit: "Doña Lupe configura su sistema", txt: `Configura sus 650 productos por categorías: abarrotes y lácteos a 0 % de IVA; refrescos, jugos, chicles, alimento para mascotas, limpieza e higiene a 16 % (revisando cada caso con su contador). Su punto de venta ahora separa automáticamente: ventas a 0 % $142,300 y a 16 % $64,999 en marzo. La factura global sale en 5 minutos.` },
      sim: "S8",
      vida: "Revisa la tasa de IVA configurada en tus 20 productos más vendidos. Un error ahí se repite en cada venta.",
      err: ["No configurar la tasa de IVA de cada producto.", "Olvidar excluir de la global las ventas ya facturadas.", "No respaldar los XML."],
      ejer: [["¿Qué tres datos fiscales configuras en cada producto?", "Clave de producto o servicio, unidad y tasa de IVA (y si aplica IEPS)."]],
      quiz: qz([
        ["om", "¿Qué opción de facturación no tiene costo?", ["Facturador gratuito del SAT", "Punto de venta de pago", "Portal de autofacturación comercial", "Ninguna"], 0, "Es más manual."],
        ["vf", "Configurar la tasa de IVA en cada producto ayuda a separar las ventas por tasa.", true, "Para la global y la declaración."],
        ["vf", "Un portal de autofacturación permite al cliente facturar con su ticket.", true, "Ahorra tiempo."],
        ["om", "¿Qué hay que hacer con las ventas ya facturadas a clientes con RFC?", ["Excluirlas de la factura global", "Duplicarlas", "Borrarlas", "Nada"], 0, "Para no facturarlas dos veces.", true],
        ["vf", "No hace falta respaldar los XML porque nunca se necesitan.", false, "Conviene tener copia."]
      ]),
      res: ["Puedes facturar con el SAT, un facturador o el punto de venta.", "Configura clave, unidad e IVA por producto.", "El ticket puede indicar cómo solicitar factura.", "Excluye de la global lo ya facturado.", "Respalda tus XML."]
    },
    {
      id: "10-7", t: "Práctica con datos ficticios", d: "Armar y revisar facturas paso a paso.", min: 40,
      preg: "¿Puedes encontrar cinco errores en una factura antes de timbrarla?",
      obj: ["Llenar una factura a un cliente y una factura global.", "Detectar errores comunes antes de timbrar.", "Aplicar la lista de revisión."],
      txt: `Esta lección es práctica. Usa el simulador [S13](#/simulacion/S13): todos los datos son **ficticios** y no se timbra nada.

## Lista de revisión antes de timbrar
**Factura a cliente**
- [ ] RFC, nombre, CP fiscal y régimen iguales a la constancia.
- [ ] Uso del CFDI compatible con el régimen del cliente.
- [ ] Conceptos, cantidades y precios correctos.
- [ ] IVA correcto por producto (0 % o 16 %).
- [ ] Forma de pago real y método PUE o PPD.

**Factura global**
- [ ] RFC XAXX010101000, PÚBLICO EN GENERAL, CP de la tienda, régimen 616, uso S01.
- [ ] Periodicidad, mes y año correctos.
- [ ] Ventas del periodo completas (cortes Z).
- [ ] Sin ventas ya facturadas.
- [ ] IVA (y IEPS si aplica) desglosados.

## Ejercicio: encuentra los errores
Una factura global de la tienda ficticia «Abarrotes La Palma» tiene:
1. RFC del receptor: XEXX010101000.
2. Uso del CFDI: G03.
3. Periodicidad mensual, mes 04, año 2025, pero las ventas son de abril de 2026.
4. Incluye $3,200 de ventas que ya se facturaron a una escuela.
5. Todo el total con IVA a 0 %, aunque hubo ventas de refrescos.

**Correcciones**: RFC XAXX010101000; uso S01; año 2026; excluir los $3,200; separar las ventas a 16 % y desglosar su IVA.

## Ejercicio de cálculo
Ventas del mes $120,000: $85,000 a tasa 0 % y $35,000 cobrados de productos a 16 % (con IVA incluido).
- Base de los productos a 16 %: 35,000 ÷ 1.16 = **$30,172.41**.
- IVA: **$4,827.59**.
- La global desglosa: tasa 0 % $85,000; base 16 % $30,172.41; IVA $4,827.59.`,
      dentro: `Los sistemas de las cadenas tienen validaciones que impiden timbrar con errores: si el RFC no existe o el CP no coincide, la caja avisa. En tu tienda, la lista de revisión hace ese trabajo. Con el tiempo se vuelve automática.`,
      ej: { tit: "El IVA incluido en el precio", txt: `Un refresco se vende en $20 con IVA incluido.
- Base = 20 ÷ 1.16 = **$17.24**.
- IVA = 20 − 17.24 = **$2.76**.
Para la factura global, las ventas de productos a 16 % se separan así: base + IVA.` },
      sim: "S13",
      vida: "Imprime la lista de revisión y pégala junto a la computadora o tableta donde facturas.",
      err: ["Usar el RFC de extranjeros en la global.", "Poner el año equivocado.", "Tratar todo como tasa 0 %."],
      ejer: [["Cobraste $5,800 en productos a 16 % con IVA incluido. ¿Base e IVA?", "Base $5,000; IVA $800."], ["Menciona tres errores posibles en una factura global.", "RFC equivocado, uso del CFDI distinto de S01 e incluir ventas ya facturadas (también año o tasas mal)."]],
      quiz: qz([
        ["num", "Vendiste $1,160 con IVA de 16 % incluido. ¿Cuánto es el IVA?", 160, "$", "1,160 − 1,160 ÷ 1.16 = 160."],
        ["num", "Un producto cuesta al público $29 con IVA incluido. ¿Base sin IVA?", 25, "$", "29 ÷ 1.16 = 25."],
        ["om", "¿Cuál es un error en una factura global?", ["Uso S01", "RFC XEXX010101000", "Régimen 616", "CP de la tienda"], 1, "Ese RFC es para extranjeros.", true],
        ["vf", "En la factura global todas las ventas van a tasa 0 % aunque se vendan refrescos.", false, "Se separan por tasa.", true],
        ["vf", "Revisar con una lista antes de timbrar evita cancelaciones.", true, "Es la mejor práctica."]
      ]),
      res: ["Usa una lista de revisión antes de timbrar.", "En la global: XAXX010101000, PÚBLICO EN GENERAL, S01, 616, CP de la tienda.", "Revisa periodicidad, mes y año.", "Separa ventas por tasa y desglosa el IVA.", "Base = precio con IVA ÷ 1.16."]
    }
  ]
});
