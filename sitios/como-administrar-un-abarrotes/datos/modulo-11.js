// M11. IVA, IEPS y deducciones
registrarModulo({
  id: "m11", n: 11, nivel: 3, titulo: "IVA, IEPS y deducciones", quizMin: 25, quizN: 20,
  aviso: "Educación general, no asesoría fiscal. La tasa de IVA de cada producto depende de la Ley del IVA y de criterios del SAT; confírmala en la factura de tu proveedor y con tu contador.",
  objetivo: "Distinguir productos con IVA de 16 % y de 0 %, entender el IEPS de refrescos, botanas y cigarros en 2026, calcular precios con impuestos incluidos, conocer las deducciones y sus requisitos, saber cuándo contratar a un contador y aplicar todo al caso de Doña Lupe.",
  clave: "iva 16 tasa 0 alimentos iva trasladado acreditable saldo a favor ieps refrescos bebidas saborizadas cuota por litro cigarros botanas alta densidad calorica precio con impuestos deducciones requisitos cfdi pago bancario 2000 contador",
  actividades: ["Revisa la tasa de IVA de tus 20 productos más vendidos en las facturas de tus proveedores.", "Haz una lista de preguntas para tu contador con la lección 11.6."],
  sims: ["S13"], herr: ["C2", "C10"], gen: ["ivaPrecio", "resico"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "IVA a pagar en el mes = …", ["IVA trasladado − IVA acreditable", "ventas × 30 %", "IVA acreditable × 2", "ISR − IVA"], 0, "Lo que cobraste menos lo que pagaste (con requisitos)."],
    ["om", "¿Quién paga el IEPS de los refrescos al gobierno?", ["El fabricante o importador", "El tendero en su declaración", "El cliente directamente al SAT", "Nadie"], 0, "Llega a la tienda incluido en el costo."],
    ["vf", "La leche tiene IVA de 16 %.", false, "La leche es alimento a tasa 0 %; las bebidas distintas de la leche son a 16 %."],
    ["num", "Un producto de $20 sin IVA lleva IVA de 16 %. ¿Precio con IVA?", 23.2, "$", "20 × 1.16."]
  ]),
  lecciones: [
    {
      id: "11-1", e: true, t: "IVA 16 % y tasa 0 % en la tienda", d: "Qué productos llevan IVA y cómo se calcula lo que se paga.", min: 40,
      preg: "En tu tienda vendes leche, refresco y detergente. ¿Los tres llevan IVA?",
      obj: ["Distinguir productos a tasa 0 % y a 16 %.", "Calcular el IVA trasladado, acreditable y a pagar.", "Entender por qué puede haber saldo a favor."],
      txt: `## Las dos tasas que más verás
- **16 %**: tasa general.
- **0 %**: para **productos destinados a la alimentación** y otros bienes que señala el artículo 2-A de la Ley del IVA, como las medicinas de patente.

## Alimentos a 0 % y sus excepciones
La regla es que los alimentos van a **tasa 0 %**, salvo excepciones que la ley enumera, entre ellas {secundaria}:
- **Bebidas distintas de la leche**: refrescos, aguas saborizadas y, según la ley, **jugos, néctares y concentrados**.
- **Jarabes y concentrados** para preparar refrescos.
- **Saborizantes** y aditivos alimenticios.
- **Chicles** o gomas de mascar.
- **Alimentos procesados para perros, gatos** y pequeñas especies.

Fuentes especializadas señalan que los **dulces** son alimentos a tasa 0 % {secundaria}, y que el tratamiento de algunas **botanas** se discute {nv}. Por eso, la regla práctica es: **revisa la tasa en la factura de tu proveedor** y confirma con tu contador.

Los productos **no alimenticios** (limpieza, higiene personal, desechables, pilas, focos) van a **16 %**.

## Cómo se calcula el IVA a pagar
| Concepto | Qué es |
|---|---|
| **IVA trasladado** | El IVA que cobraste en tus ventas a 16 % |
| **IVA acreditable** | El IVA que pagaste a tus proveedores, con factura y requisitos |
| **IVA a pagar** | Trasladado − acreditable |

Si el acreditable es mayor, hay **saldo a favor**, que se puede acreditar en meses siguientes o solicitar en devolución, con requisitos.

## Ejemplo
- Vendiste $40,600 de productos a 16 % (IVA incluido) → base $35,000, IVA trasladado **$5,600**.
- Compraste esos productos con IVA de **$4,480** en tus facturas.
- IVA a pagar: 5,600 − 4,480 = **$1,120**.

Las ventas a 0 % no generan IVA trasladado, pero se declaran.`,
      dentro: `Las cadenas configuran la tasa de IVA de cada producto en su catálogo maestro, que comparten con los proveedores. Un error de tasa repetido miles de veces puede costar mucho. Para la tiendita, el catálogo del punto de venta cumple la misma función (lección 10.6).`,
      ej: { tit: "Las tasas en la canasta de Doña Lupe (revisadas con su contador)", txt: `| Producto | Tasa de IVA |
|---|---|
| Leche, huevo, tortilla, arroz, frijol, azúcar | 0 % |
| Pan y galletas | 0 % |
| Refresco, agua saborizada, jugo | 16 % |
| Chicles | 16 % |
| Croquetas para perro | 16 % |
| Detergente, jabón, papel higiénico | 16 % |
| Medicamentos de patente | 0 % |` },
      herr: "C2",
      vida: "Toma las facturas de tus proveedores principales y anota la tasa de IVA de cada producto que vendes. Compárala con la que tienes en tu sistema o tu lista.",
      err: ["Pensar que todos los alimentos y bebidas son tasa 0 %.", "Cobrar IVA en productos a 0 %.", "No guardar facturas de compras y perder IVA acreditable."],
      ejer: [["Vendiste $11,600 de productos a 16 % con IVA incluido. ¿IVA trasladado?", "$1,600."], ["IVA trasladado $3,000 y acreditable $3,400. ¿Qué hay?", "Saldo a favor de $400."]],
      quiz: qz([
        ["om", "¿Qué tasa de IVA tiene, en general, la leche?", ["0 %", "8 %", "16 %", "Exenta"], 0, "Alimento a tasa 0 %."],
        ["om", "¿Cuál es una excepción a la tasa 0 % de alimentos?", ["Huevo", "Refresco", "Tortilla", "Arroz"], 1, "Bebidas distintas de la leche."],
        ["num", "IVA trasladado $4,000 y acreditable $2,500. ¿IVA a pagar?", 1500, "$", "4,000 − 2,500."],
        ["vf", "Los productos de limpieza van a tasa de 16 %.", true, "No son alimentos."],
        ["vf", "Si el IVA acreditable es mayor que el trasladado, hay saldo a favor.", true, "Con requisitos."]
      ]),
      res: ["La tasa general es 16 %; los alimentos van en general a 0 %.", "Excepciones: bebidas distintas de la leche, chicles, alimentos para mascotas, entre otras.", "Lo no alimenticio va a 16 %.", "IVA a pagar = trasladado − acreditable.", "Confirma tasas en las facturas de tus proveedores."]
    },
    {
      id: "11-2", t: "IEPS en refrescos, botanas y cigarros (2026)", d: "El impuesto que sube precios y aprieta márgenes.", min: 35,
      preg: "¿Por qué el refresco y los cigarros suben de precio cada enero?",
      obj: ["Conocer las cuotas y tasas del IEPS de 2026 para productos de la tienda.", "Saber quién paga el IEPS.", "Estimar su efecto en precios y márgenes."],
      txt: `El **IEPS** (Impuesto Especial sobre Producción y Servicios) grava productos específicos. Lo pagan principalmente el **fabricante o importador**, y llega a la tienda **incluido en el costo**.

## Cifras de 2026
| Producto | IEPS 2026 | Estado |
|---|---|---|
| Bebidas saborizadas con azúcares añadidos | **$3.0818 por litro** (en 2025 era $1.6451) | {oficial} |
| Bebidas saborizadas con edulcorantes | **$1.50 por litro** (antes $0) | {oficial} |
| Cigarros | **200 %** ad valorem (antes 160 %) + **$0.8516 por cigarro** | {oficial} |
| Alimentos no básicos con 275 kcal o más por cada 100 g (botanas, confitería, chocolate, flanes y pudines…) | **8 %** | {secundaria} |

Fuentes: DOF del 7 de noviembre de 2025 ([reforma a la LIEPS](https://gaceta.diputados.gob.mx/PDF/66/2025/oct/DOF07NOV2025-VariosIEPS.pdf)), [Expansión, 31 dic 2025](https://expansion.mx/economia/2025/12/31/ieps-impuesto-2026), notas especializadas sobre el inciso J del artículo 2 de la LIEPS.

Las cuotas por litro se **actualizan cada año** con la inflación; se han reportado propuestas de cambios para 2027 que deberás confirmar {nv}.

## Efecto en la tienda
- **Precios más altos**: según datos citados por la prensa, de enero a junio de 2026 los refrescos subieron 7.55 % y los cigarros 17.58 % {secundaria}.
- **Ventas más bajas**: ANPEC reportó caídas de ventas de hasta 15 % en algunas tienditas por el alza de impuestos {secundaria}.
- **Margen apretado**: si el costo sube y tú no subes el precio, tu margen baja.

## Ejemplo con una caja de refrescos
Una caja de 12 botellas de 600 ml = 7.2 litros. IEPS 2026: 7.2 × 3.0818 = **$22.19** por caja (antes 7.2 × 1.6451 = $11.84). El fabricante traslada ese aumento en el precio de lista.

## Qué hacer
1. **Actualiza precios** en cuanto cambie tu costo (M17).
2. Revisa la **mezcla**: ofrece aguas naturales y productos a tasa 0 % que el cliente sustituye.
3. Vigila la **rotación**: si un producto baja ventas, ajusta la cantidad que pides.`,
      dentro: `Los fabricantes de refrescos y cigarros anuncian sus aumentos de precio de lista al inicio de cada año, y las cadenas actualizan sus precios el mismo día. La tiendita que tarda semanas en actualizar pierde margen en cada venta durante ese tiempo.`,
      ej: { tit: "El refresco de Doña Lupe en enero", txt: `Su costo por botella de 600 ml sube de $15.50 a $16.40. Si mantiene el precio de $19, su margen baja de 18.4 % a **13.7 %**. Vende 600 botellas al mes: pierde 600 × $0.90 = **$540 al mes**. Sube el precio a $20 (margen 18 %) el mismo día que cambia su costo.` },
      herr: "C2",
      vida: "Cada enero, pide a tus proveedores de refrescos, cigarros y botanas su nueva lista de precios y actualiza tus precios ese mismo día.",
      err: ["Tardar semanas en actualizar precios después del aumento.", "Pensar que la tienda paga el IEPS en su declaración (en reventa normalmente no).", "No ofrecer alternativas cuando suben los productos con IEPS."],
      ejer: [["¿Cuánto IEPS lleva una botella de 2 litros de refresco con azúcar en 2026?", "2 × 3.0818 = $6.16."], ["Tu costo sube $1 por pieza y vendes 300 piezas al mes. ¿Cuánto pierdes si no subes el precio?", "$300 al mes."]],
      quiz: qz([
        ["num", "IEPS 2026 de bebidas con azúcar: $3.0818 por litro. ¿IEPS de 3 litros?", 9.2454, "$", "3 × 3.0818."],
        ["om", "¿Cuál es la tasa ad valorem del IEPS a cigarros en 2026?", ["16 %", "160 %", "200 %", "8 %"], 2, "Más la cuota por cigarro."],
        ["vf", "Las bebidas con edulcorantes pagan IEPS desde 2026.", true, "$1.50 por litro."],
        ["om", "¿Quién paga normalmente el IEPS de los refrescos?", ["El fabricante o importador", "El tendero", "El cliente al SAT", "Profeco"], 0, "Llega en el costo."],
        ["vf", "Si sube el costo por IEPS y no subes el precio, tu margen baja.", true, "Actualiza precios a tiempo."]
      ]),
      res: ["El IEPS grava refrescos, cigarros y alimentos de alta densidad calórica.", "2026: $3.0818/L con azúcar, $1.50/L con edulcorantes, cigarros 200 % + $0.8516.", "Lo paga el fabricante y llega en el costo.", "Actualiza precios el mismo día que cambia tu costo.", "Ofrece alternativas y vigila la rotación."]
    },
    {
      id: "11-3", t: "Precio con impuestos incluidos", d: "Calcular, exhibir y separar impuestos en el precio.", min: 30,
      preg: "Si quieres ganar 20 % en un detergente que cuesta $40 más IVA, ¿en cuánto lo vendes?",
      obj: ["Calcular el precio al público con IVA incluido.", "Separar el IVA de un precio.", "Evitar errores de margen por confundir precios con y sin IVA."],
      txt: `El precio que exhibes al cliente debe ser el **precio total**, con impuestos incluidos (Ley Federal de Protección al Consumidor, art. 7 Bis) {oficial}.

## Calcular el precio con IVA
1. Calcula el precio **sin IVA** con tu margen: precio sin IVA = costo sin IVA ÷ (1 − margen).
2. Agrega el IVA si el producto es a 16 %: precio al público = precio sin IVA × 1.16.
3. Redondea a una cifra cómoda.

Detergente: costo $40 sin IVA, margen 20 %:
- Sin IVA: 40 ÷ 0.80 = $50.
- Con IVA: 50 × 1.16 = **$58**.

## Separar el IVA de un precio
- Base = precio ÷ 1.16.
- IVA = precio − base.

Un producto de $58 → base $50, IVA $8.

## El error más común
Calcular el margen comparando el **costo sin IVA** con el **precio con IVA**. En el detergente: (58 − 40) ÷ 58 = 31 %… pero $8 son del SAT. El margen real es (50 − 40) ÷ 50 = **20 %**.

## Y si el producto es a 0 %
No se agrega IVA: precio = costo ÷ (1 − margen). Arroz que cuesta $24 con margen de 15 %: 24 ÷ 0.85 = **$28.24** → $28.50.

## El IEPS
En una tienda que revende, el IEPS ya viene en el costo de compra: no se agrega de nuevo. Úsalo como parte del costo.

Practica con la calculadora [C2](#/herramienta/C2).`,
      dentro: `Las cadenas fijan sus precios en sistemas que calculan el margen siempre **sin impuestos**. Si alguna vez comparas tu precio con el de una cadena, compara el precio al público (con IVA) con el precio al público, y tu margen sin IVA con tu margen sin IVA.`,
      ej: { tit: "Tres productos de Doña Lupe", txt: `| Producto | Costo sin IVA | IVA | Margen meta | Precio sin IVA | Precio al público |
|---|---|---|---|---|---|
| Detergente 1 kg | $40.00 | 16 % | 20 % | $50.00 | **$58.00** |
| Papel higiénico 4 rollos | $28.00 | 16 % | 22 % | $35.90 | $41.64 → **$42.00** |
| Frijol 1 kg | $26.00 | 0 % | 15 % | $30.59 | **$31.00** |` },
      herr: "C2",
      vida: "Revisa el margen real de 5 productos a 16 % de tu tienda separando el IVA del precio. Si alguno está debajo de lo que creías, ajústalo.",
      err: ["Calcular el margen con el precio con IVA.", "Exhibir precios sin IVA.", "Sumar el IEPS otra vez al precio."],
      ejer: [["Costo $30 sin IVA, margen 25 %, IVA 16 %. ¿Precio al público?", "30 ÷ 0.75 = 40; × 1.16 = $46.40."], ["Un producto se vende en $34.80 con IVA. ¿Base e IVA?", "Base $30; IVA $4.80."]],
      quiz: qz([
        ["num", "Costo $50 sin IVA, margen 20 %, IVA 16 %. ¿Precio al público?", 72.5, "$", "50 ÷ 0.8 = 62.5; × 1.16 = 72.50."],
        ["num", "Un producto cuesta al público $46.40 con IVA. ¿Base sin IVA?", 40, "$", "46.40 ÷ 1.16."],
        ["vf", "El margen se calcula con el precio sin IVA.", true, "El IVA no es tuyo."],
        ["om", "¿Qué precio se exhibe al cliente?", ["Sin IVA", "Con impuestos incluidos", "El costo", "El de mayoreo"], 1, "Precio total."],
        ["vf", "En una tienda que revende refrescos, se debe sumar el IEPS al precio de nuevo.", false, "Ya viene en el costo."]
      ]),
      res: ["Exhibe el precio total con impuestos.", "Precio sin IVA = costo ÷ (1 − margen); luego × 1.16 si aplica.", "Base = precio ÷ 1.16.", "Calcula el margen siempre sin IVA.", "El IEPS ya viene en el costo."]
    },
    {
      id: "11-4", e: true, t: "Gastos deducibles y por qué en RESICO no hay deducciones", d: "Qué se puede restar, en qué régimen y qué sí aplica en RESICO.", min: 35,
      preg: "Tu contador te pide las facturas de la luz y la renta. Si estás en RESICO, ¿para qué las quiere?",
      obj: ["Distinguir deducción de ISR e IVA acreditable.", "Listar gastos típicamente deducibles en el régimen general.", "Explicar qué facturas siguen sirviendo en RESICO."],
      txt: `## Deducción (ISR) e IVA acreditable
- **Deducción**: un gasto que se **resta de los ingresos** para calcular el ISR. Solo aplica en regímenes que tributan sobre **utilidad** (actividad empresarial, persona moral).
- **IVA acreditable**: el IVA pagado en tus compras y gastos que se **resta del IVA cobrado**. Aplica **también en RESICO**, cumpliendo requisitos.

## En RESICO de personas físicas
- El ISR se paga sobre lo **cobrado**, sin deducciones (lección 9.3).
- Pero las facturas de compras y gastos con IVA **sí sirven** para el **IVA acreditable**.
- Y sirven como **control**: saber cuánto gastas y comprobar tus operaciones.

## Gastos típicamente deducibles (régimen general)
| Gasto | Comentario |
|---|---|
| Compras de mercancía | Se deducen como costo de lo vendido |
| Renta del local | Con CFDI del arrendador |
| Luz, agua, gas, teléfono, internet | Con CFDI |
| Sueldos y cuotas al IMSS | Con CFDI de nómina y cumplimiento de obligaciones |
| Comisiones bancarias y de terminal | Con su comprobante fiscal |
| Mantenimiento y limpieza | Con CFDI |
| Equipo (refrigeradores, anaqueles, computadora) | Se deduce poco a poco (depreciación fiscal) |
| Combustible del vehículo de reparto | Con CFDI y pagado por medio bancario |
| Honorarios del contador | Con CFDI |

## No deducibles (ejemplos)
- Gastos personales o de la casa.
- Gastos sin CFDI.
- Multas y recargos.
- Pagos en efectivo mayores a $2,000 (lección 11.5).`,
      dentro: `Las empresas deducen todos sus gastos con facturas y llevan un control estricto, porque cada peso deducido reduce el 30 % de ISR de una persona moral. Por eso las cadenas exigen factura de todo a sus proveedores. Para la tiendita en RESICO, pedir factura es sobre todo para el IVA y el control.`,
      ej: { tit: "Lo que pide el contador a Doña Lupe (RESICO)", txt: `- **Facturas de proveedores con IVA a 16 %** (refrescos, limpieza) → para el IVA acreditable.
- **Recibo de luz con CFDI** → su IVA puede ser acreditable si se cumplen requisitos.
- **Factura de la terminal** por comisiones → IVA acreditable.
- **No** las necesita para restar gastos del ISR, porque en RESICO no hay deducciones.` },
      herr: "C10",
      vida: "Pide factura de todos tus gastos del negocio aunque estés en RESICO: te sirven para el IVA y para comparar regímenes con tu contador.",
      err: ["Pensar que en RESICO las facturas de gastos no sirven para nada.", "Deducir gastos personales.", "No pedir CFDI de la renta o de la luz."],
      ejer: [["¿Qué diferencia hay entre deducción e IVA acreditable?", "La deducción resta gastos de los ingresos para el ISR; el IVA acreditable resta el IVA pagado del IVA cobrado."], ["En RESICO, ¿sirve la factura de la luz?", "Sí, para el IVA acreditable (con requisitos) y para el control del negocio."]],
      quiz: qz([
        ["vf", "En RESICO de personas físicas se restan los gastos del ISR.", false, "El ISR es sobre lo cobrado."],
        ["vf", "En RESICO el IVA de las compras puede ser acreditable, con requisitos.", true, "Las facturas sirven."],
        ["om", "¿Cuál NO es deducible?", ["Renta del local con CFDI", "Gastos personales de la casa", "Luz del negocio con CFDI", "Comisiones de terminal con comprobante"], 1, "No son del negocio."],
        ["om", "¿Cómo se deduce un refrigerador en el régimen general?", ["Todo en el mes de compra", "Poco a poco, con depreciación fiscal", "No se deduce", "Al venderlo"], 1, "Depreciación."],
        ["vf", "Las multas y recargos son deducibles.", false, "No son deducibles."]
      ]),
      res: ["Deducción reduce el ISR; el IVA acreditable reduce el IVA a pagar.", "En RESICO no hay deducciones de ISR.", "En RESICO las facturas sirven para el IVA acreditable y el control.", "En el régimen general se deducen compras, renta, servicios, sueldos y más.", "Gastos personales, multas y sin CFDI no son deducibles."]
    },
    {
      id: "11-5", t: "Requisitos de una deducción: CFDI y pago bancario", d: "La regla de los $2,000 y otros requisitos.", min: 30,
      preg: "Pagaste $2,500 de mantenimiento en efectivo con factura. ¿Es deducible?",
      obj: ["Conocer los requisitos principales de las deducciones.", "Aplicar la regla de pagos mayores a $2,000.", "Organizar compras y pagos para cumplir."],
      txt: `En el régimen general (actividad empresarial o persona moral), para que un gasto sea **deducible** debe cumplir requisitos de la Ley del ISR. Los principales:

| Requisito | Qué significa |
|---|---|
| **Estrictamente indispensable** | Necesario para el negocio |
| **CFDI** | Factura a tu nombre, con tus datos correctos |
| **Pago por medio bancario** si supera **$2,000** | Transferencia, cheque nominativo, tarjeta de crédito, débito o de servicios, o monedero electrónico autorizado {secundaria} |
| **Combustibles** | Pagados por medio bancario **siempre**, aunque sean menos de $2,000 {secundaria} |
| **Registrado en contabilidad** | Que aparezca en tus registros |
| **Efectivamente pagado** (en ciertos casos) | Por ejemplo para personas físicas |
| **IVA trasladado por separado** en el CFDI | Para acreditarlo |

## La regla de los $2,000
Un gasto de **$2,500 pagado en efectivo** con factura **no es deducible** aunque tenga CFDI. Si lo pagas con transferencia, sí (si cumple lo demás).

## Cómo organizarte
1. Paga proveedores y gastos desde la **cuenta del negocio** (lección 8.5).
2. Pide **factura en el momento** o el mismo día.
3. Si un proveedor solo acepta efectivo, agrupa compras pequeñas o busca alternativas para montos grandes.
4. Guarda XML y comprobante de pago juntos.

## En RESICO
Aunque no deduces para el ISR, el **IVA** de tus compras requiere también CFDI con el IVA desglosado y, en general, pagos que cumplan requisitos para ser acreditable. Tu contador te dirá qué revisar.`,
      dentro: `Las cadenas pagan a todos sus proveedores por transferencia; en sus políticas internas, el efectivo casi no existe en compras. Una tienda pequeña que paga en efectivo «porque así ha sido siempre» pierde deducciones y comprobantes. Cambiar al pago bancario es una de las mejoras más sencillas.`,
      ej: { tit: "Tres pagos de Doña Lupe", txt: `| Pago | Forma | ¿Deducible en el régimen general? |
|---|---|---|
| Pintura del local $3,200 con CFDI | Transferencia | Sí |
| Reparación del congelador $2,400 con CFDI | Efectivo | **No** (más de $2,000 en efectivo) |
| Gasolina de la moto de reparto $450 con CFDI | Efectivo | **No** (combustible siempre bancario) |` },
      vida: "Revisa tus pagos del mes pasado: ¿cuántos de más de $2,000 se hicieron en efectivo? Cámbialos a transferencia en adelante.",
      err: ["Pagar en efectivo gastos de más de $2,000.", "Pagar gasolina en efectivo.", "Recibir facturas con datos equivocados."],
      ejer: [["¿Es deducible un gasto de $1,800 en efectivo con CFDI (que no sea combustible)?", "Sí, si cumple los demás requisitos."], ["¿Qué gasto debe pagarse por medio bancario siempre, aunque sea pequeño?", "El combustible."]],
      quiz: qz([
        ["vf", "Un gasto de $2,500 pagado en efectivo con factura es deducible.", false, "Supera $2,000 en efectivo."],
        ["om", "¿Cuál es un medio de pago bancario válido?", ["Transferencia", "Efectivo", "Vale de caja", "Trueque"], 0, "También tarjetas y cheque nominativo."],
        ["vf", "El combustible debe pagarse por medio bancario aunque sea menos de $2,000.", true, "Para ser deducible."],
        ["om", "¿Qué requisito NO es de una deducción?", ["CFDI", "Ser indispensable", "Pagarlo en efectivo siempre", "Registrarlo en contabilidad"], 2, "Al contrario."],
        ["vf", "Pagar desde la cuenta del negocio ayuda a cumplir los requisitos.", true, "Deja comprobante bancario."]
      ]),
      res: ["Una deducción requiere ser indispensable, tener CFDI y registro.", "Pagos de más de $2,000 deben ser por medio bancario.", "El combustible siempre por medio bancario.", "Paga desde la cuenta del negocio y pide factura al momento.", "En RESICO, los requisitos importan para el IVA acreditable."]
    },
    {
      id: "11-6", t: "Cuándo contratar a un contador", d: "Qué pedirle, cuánto puede costar y cómo trabajar con él.", min: 30,
      preg: "¿Necesitas un contador si estás en RESICO y la declaración parece sencilla?",
      obj: ["Decidir si necesitas un contador.", "Elegir uno confiable.", "Organizar la información que le entregas cada mes."],
      txt: `## ¿Lo necesitas?
| Situación | Recomendación |
|---|---|
| Tiendita en RESICO, pocas facturas, ventas al público | Puedes hacerlo tú con el portal del SAT, pero conviene una asesoría al menos al darte de alta y en la anual |
| Empleados en nómina | **Sí**: IMSS, nómina, retenciones (M22) |
| Régimen general o persona moral | **Sí** |
| Ventas a crédito a empresas, muchas facturas | **Sí**, o un buen sistema |
| Te llegó una carta del SAT | **Sí** |
| Vas a abrir sucursal o firmar una franquicia | **Sí** |

## Cómo elegir
- Pide **cédula profesional** y referencias de otros comerciantes.
- Que conozca **comercio al por menor** y RESICO.
- Que te explique con palabras sencillas y por escrito qué hará y qué cobrará.
- Contrato o carta con: servicios, honorarios, fechas y qué información le darás.

## Qué le pides
- Declaraciones mensuales y anual.
- Facturación de nómina (si tienes empleados).
- Revisión de tu factura global.
- Opinión sobre el régimen que más te conviene (lección 9.4).
- Aviso de cambios fiscales (lección 9.6).

## Qué le das (cada mes, el día 5–10)
- Cortes Z o reporte de ventas por tasa de IVA.
- Facturas emitidas y recibidas (o acceso a descargarlas).
- Estados de cuenta.
- Nómina e incidencias de empleados.

## Cuidados
- **No le entregues tu e.firma** salvo que decidas hacerlo conociendo el riesgo; existen alternativas como usar la contraseña o que tú firmes.
- Pide los **acuses** de cada declaración y las **líneas de captura**.
- Revisa tu **opinión de cumplimiento** cada trimestre.

Los honorarios varían mucho por ciudad y por servicio {nv}: pide al menos dos cotizaciones.`,
      dentro: `Las cadenas tienen departamentos fiscales completos. Un comisionista o franquiciatario normalmente contrata a su propio contador para sus obligaciones como persona física o moral, independientemente de la contabilidad de la marca. Elegir bien a esa persona es parte de administrar.`,
      ej: { tit: "El acuerdo de Doña Lupe con su contadora", txt: `- Servicios: declaraciones mensuales y anual de RESICO, revisión de factura global, nómina de una empleada.
- Entrega de información: día 8 de cada mes por correo.
- Acuses: la contadora los manda en PDF el mismo día que presenta.
- e.firma: Doña Lupe la conserva; firma ella cuando se necesita.
- Revisión anual en diciembre para cambios fiscales.` },
      vida: "Escribe tu lista de información mensual y acuerda con tu contador (o contigo mismo) el día de entrega.",
      err: ["Contratar sin acuerdo por escrito.", "No pedir acuses ni líneas de captura.", "Entregar la e.firma sin pensarlo."],
      ejer: [["Menciona tres situaciones en las que conviene un contador.", "Tener empleados, estar en régimen general o persona moral, recibir una carta del SAT (también abrir sucursal o franquicia)."]],
      quiz: qz([
        ["vf", "Si tienes empleados en nómina, conviene un contador.", true, "IMSS, nómina y retenciones."],
        ["om", "¿Qué pides a tu contador después de cada declaración?", ["Los acuses y líneas de captura", "Nada", "Tu e.firma", "Su contraseña"], 0, "Prueba de cumplimiento."],
        ["vf", "Es obligatorio entregar la e.firma al contador.", false, "Hay alternativas; decides tú."],
        ["om", "¿Cómo verificas que un contador es profesional?", ["Cédula profesional y referencias", "Su ropa", "Que cobre barato", "Que no explique nada"], 0, "Y acuerdo por escrito."],
        ["om", "¿Qué le entregas cada mes?", ["Cortes, facturas, estados de cuenta y nómina", "Solo tu nombre", "Nada", "El inventario completo contado"], 0, "La información para declarar."]
      ]),
      res: ["Con empleados, régimen general o problemas con el SAT, contrata un contador.", "Elige con cédula, referencias y acuerdo escrito.", "Entrégale la información cada mes en una fecha fija.", "Pide acuses y líneas de captura.", "Cuida tu e.firma."]
    },
    {
      id: "11-7", t: "Caso: Doña Lupe pasa a RESICO", d: "Del registro a la primera declaración.", min: 40,
      preg: "¿Qué pasos sigue una tiendita desde que decide formalizarse hasta su primera declaración?",
      obj: ["Seguir el proceso completo de formalización en RESICO.", "Calcular ISR e IVA de un mes con datos de ejemplo.", "Detectar los puntos de mayor riesgo."],
      txt: `## Semana 1: registro
1. Con su CURP, Doña Lupe se inscribe en el RFC con actividad de comercio al por menor de abarrotes y elige **RESICO** (con asesoría).
2. Obtiene su **contraseña** y agenda cita para la **e.firma**.
3. Actualiza su **buzón tributario**.
4. Descarga su **constancia de situación fiscal**.

## Semana 2–3: preparación
5. Abre la **cuenta del negocio**.
6. Configura en su punto de venta la **tasa de IVA** de cada producto.
7. Elige un **facturador** y tramita su certificado de sello digital.
8. Acuerda con su contadora el calendario mensual.

## Mes 1: operación
9. Factura a sus clientes con RFC (la escuela, el taller).
10. Al cierre del periodo emite su **factura global**.
11. Pide factura de todas sus compras y gastos.

## Mes 2, día 17: primera declaración
Datos del mes (simplificados):
| Concepto | Monto |
|---|---|
| Ventas cobradas a tasa 0 % | $142,300 |
| Ventas a tasa 16 % (base) | $56,034 |
| Ingresos cobrados sin IVA | **$198,334** |
| IVA trasladado | $8,965 |
| IVA acreditable (facturas de proveedores a 16 % y gastos) | $6,900 |
| Retención de ISR por la escuela (1.25 % de $6,000 facturados) | $75 |

**ISR RESICO**: 198,334 está en el rango de hasta $208,333.33 → **2.00 %** = $3,966.68 − 75 = **$3,891.68**.
**IVA**: 8,965 − 6,900 = **$2,065**.
**Total a pagar**: ≈ **$5,956.68**.

## Los riesgos que detectó
- Productos con tasa de IVA mal configurada (3 de 650).
- Una compra de $2,600 pagada en efectivo (no afecta el ISR en RESICO, pero sí la forma de comprobar).
- Casi olvida excluir de la global las ventas facturadas a la escuela.`,
      dentro: `El paso de la informalidad a la formalidad es el mismo que vivieron muchos negocios que después crecieron. Las cadenas y los proveedores grandes ven a un tendero formal como un socio confiable: Doña Lupe consigue crédito de 15 días con el mayorista tres meses después de formalizarse.`,
      ej: { tit: "Antes y después", txt: `| | Antes | Después |
|---|---|---|
| Clientes con factura | 0 | 3 (escuela, taller, papelería) |
| Crédito del mayorista | Contado | 15 días |
| Impuestos al mes | $0 (con riesgo) | ≈ $5,957 |
| Ventas nuevas por facturar | — | ≈ $14,000 al mes |
| Utilidad bruta extra de esas ventas | — | ≈ $3,000 al mes |` },
      herr: "C10", sim: "S13",
      vida: "Si ya estás formalizado, revisa con este caso si te falta algún paso. Si no lo estás, haz una lista de los 11 pasos con fechas.",
      err: ["Elegir régimen sin asesoría.", "No configurar las tasas de IVA antes de facturar.", "Olvidar la retención de ISR en la declaración."],
      ejer: [["Ingresos cobrados sin IVA $90,000 y sin retenciones. ¿ISR en RESICO 2026?", "2 % = $1,800."], ["IVA trasladado $6,000 y acreditable $4,200. ¿IVA a pagar?", "$1,800."]],
      quiz: qz([
        ["num", "Ingresos sin IVA $198,334 en RESICO 2026. ¿ISR antes de retenciones (2 %)?", 3966.68, "$", "198,334 × 0.02."],
        ["num", "Facturas $6,000 a una persona moral en RESICO. ¿Cuánto te retienen de ISR?", 75, "$", "6,000 × 1.25 %."],
        ["vf", "En RESICO también se declara el IVA cada mes.", true, "Además del ISR."],
        ["om", "¿Cuál es el primer paso para formalizarse?", ["Factura global", "Inscribirse en el RFC con régimen", "Pagar el IVA", "Contratar empleados"], 1, "Todo empieza con el RFC."],
        ["vf", "Formalizarse puede abrir crédito con proveedores y nuevos clientes.", true, "Como en el caso de Doña Lupe."]
      ]),
      res: ["Registro: RFC, contraseña, e.firma, buzón y constancia.", "Preparación: cuenta, tasas de IVA, facturador y contador.", "Operación: facturas a clientes, factura global y facturas de compras.", "Declaración: ISR de RESICO e IVA trasladado menos acreditable.", "Formalizarse abre clientes y crédito."]
    }
  ]
});
