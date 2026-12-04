// M7. Capital de trabajo, crédito y fiado
registrarModulo({
  id: "m7", n: 7, nivel: 2, titulo: "Capital de trabajo, crédito y fiado", quizMin: 25, quizN: 20,
  objetivo: "Calcular el capital de trabajo, aprovechar el crédito de proveedores, entender el ciclo de efectivo, controlar el fiado, elegir préstamos sanos, evitar los préstamos abusivos y leer un balance general sencillo.",
  clave: "capital de trabajo credito de proveedores dias de pago ciclo de efectivo fiado libreta limite prestamo banco credito gota a gota montadeudas condusef balance general activo pasivo capital",
  actividades: ["Haz la lista de tus proveedores con sus días de crédito y negocia al menos uno.", "Pasa tu libreta de fiado al [formato de fiado](#/formatos/fiado) con límite y fecha de pago por cliente.", "Calcula cuánto te cuesta el fiado con [C16](#/herramienta/C16)."],
  sims: ["S3"], herr: ["C16", "C5"], gen: ["fiado", "flujo"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "Capital de trabajo = …", ["activo circulante − pasivo de corto plazo", "ventas − compras", "renta + luz", "inventario × 2"], 0, "Lo que tienes para operar menos lo que debes pronto."],
    ["vf", "Pagar a proveedores a 15 días lo que vendes en 5 días mejora tu efectivo.", true, "Vendes antes de pagar."],
    ["vf", "Un préstamo «gota a gota» con cobros diarios en efectivo es una opción sana para surtir.", false, "Suelen tener costos altísimos y cobranza violenta."],
    ["om", "¿Qué institución orienta sobre productos financieros y alerta sobre fraudes?", ["CONDUSEF", "Profeco", "IMSS", "INEGI"], 0, "La Comisión Nacional para la Protección y Defensa de los Usuarios de Servicios Financieros."]
  ]),
  lecciones: [
    {
      id: "7-1", e: true, t: "Capital de trabajo", d: "El dinero que mantiene viva la operación diaria.", min: 35,
      preg: "¿Cuánto dinero «trabaja» en tu tienda aunque no lo veas en la caja?",
      obj: ["Definir el capital de trabajo.", "Calcularlo con los datos de una tienda.", "Identificar qué lo aumenta y qué lo reduce."],
      txt: `El **capital de trabajo** es el dinero que necesita la tienda para operar día a día: comprar mercancía, dar cambio, pagar gastos mientras llega la venta.

## La fórmula
**Capital de trabajo = activo circulante − pasivo de corto plazo**

| Activo circulante (lo que se convierte en efectivo pronto) | Pasivo de corto plazo (lo que debes pagar pronto) |
|---|---|
| Efectivo en caja y banco | Proveedores por pagar |
| Inventario (a costo) | Sueldos por pagar |
| Fiado por cobrar | Impuestos por pagar |
| Saldo prepagado de recargas | Préstamos que vencen en menos de un año |

## Ejemplo
| Concepto | Monto |
|---|---|
| Efectivo | $18,000 |
| Inventario | $85,000 |
| Fiado por cobrar | $9,000 |
| **Activo circulante** | **$112,000** |
| Proveedores por pagar | $32,000 |
| Impuestos por pagar | $4,000 |
| **Pasivo de corto plazo** | **$36,000** |
| **Capital de trabajo** | **$76,000** |

## Qué lo reduce
- **Retiros mayores a la utilidad** (M5).
- Comprar equipo con el dinero de la operación.
- Pérdidas.
- Fiado que no se cobra.

## Qué lo aumenta
- Utilidad que se queda en la tienda (reinversión).
- Aportaciones del dueño o un préstamo de largo plazo.

## El efectivo es la parte que respira
Puedes tener buen capital de trabajo y poco efectivo si casi todo está en inventario y fiado. Por eso se mira junto con el flujo (lección 5.3) y la rotación (M14).`,
      dentro: `Las cadenas trabajan con capital de trabajo muy ajustado o incluso negativo: cobran al contado a sus clientes y pagan a proveedores a 30, 60 o más días. El proveedor, en la práctica, financia parte del inventario. Por eso una cadena puede abrir tiendas rápido. La lección siguiente muestra cómo una tienda pequeña puede usar la misma idea a su escala.`,
      ej: { tit: "El capital de trabajo de Doña Lupe", txt: `Efectivo $14,000 + inventario $78,000 + fiado $16,000 + saldo de recargas $3,000 = $111,000. Debe a proveedores $21,000 y a su hermana $10,000 (a pagar en 2 meses). Capital de trabajo = 111,000 − 31,000 = **$80,000**. Pero $16,000 están en fiado y $9,000 en mercancía de temporada que no se mueve: su capital «vivo» es menor de lo que parece.` },
      herr: "C5",
      vida: "Calcula tu capital de trabajo hoy con la tabla de la lección. Marca qué parte está en efectivo, cuál en inventario y cuál en fiado.",
      err: ["Confundir capital de trabajo con efectivo.", "Comprar equipo con el dinero de la operación.", "No contar el fiado como dinero detenido."],
      ejer: [["Efectivo $10,000, inventario $60,000, fiado $5,000; debes $25,000 a proveedores. ¿Capital de trabajo?", "75,000 − 25,000 = $50,000."], ["Menciona dos cosas que reducen el capital de trabajo.", "Retiros mayores a la utilidad y comprar equipo con dinero de la operación (también pérdidas y fiado incobrable)."]],
      quiz: qz([
        ["om", "¿Cuál es activo circulante?", ["Inventario", "El refrigerador", "El local", "Proveedores por pagar"], 0, "Se convierte en efectivo pronto."],
        ["num", "Activo circulante $90,000 y pasivo de corto plazo $30,000. ¿Capital de trabajo?", 60000, "$", "90,000 − 30,000."],
        ["vf", "Tener buen capital de trabajo garantiza tener efectivo.", false, "Puede estar en inventario y fiado."],
        ["om", "¿Qué aumenta el capital de trabajo?", ["Reinvertir utilidades", "Retirar más de lo que se gana", "Fiar sin cobrar", "Comprar equipo"], 0, "La utilidad que se queda en la tienda."],
        ["vf", "Las cadenas pueden operar con capital de trabajo ajustado porque pagan a proveedores a plazos largos.", true, "El proveedor financia parte del inventario."]
      ]),
      res: ["Capital de trabajo = activo circulante − pasivo de corto plazo.", "Incluye efectivo, inventario, fiado y deudas cercanas.", "Los retiros excesivos y el equipo lo reducen.", "La reinversión lo aumenta.", "Míralo junto con el flujo y la rotación."]
    },
    {
      id: "7-2", t: "Crédito de proveedores: días de pago", d: "Usar el plazo del proveedor como financiamiento sin intereses.", min: 35,
      preg: "Si el repartidor de botanas te da 15 días para pagar, ¿quién financia tu mercancía?",
      obj: ["Explicar el crédito de proveedores.", "Negociar días de crédito.", "Cumplir pagos para conservar el crédito."],
      txt: `Muchos proveedores permiten **pagar días después** de entregar la mercancía. Ese plazo es **crédito sin intereses**: el proveedor financia tu inventario mientras lo vendes.

## Tipos comunes
| Esquema | Cómo funciona |
|---|---|
| **Contado** | Pagas al recibir |
| **Contra entrega del siguiente pedido** | Pagas el pedido anterior cuando llega el nuevo (unos 7 días) |
| **Crédito a 7, 15 o 30 días** | Pagas en el plazo acordado |
| **Consignación** | Pagas solo lo que vendiste; lo demás se devuelve (común en pan, revistas, algunos productos nuevos) |

## Por qué conviene
Si vendes un producto en 5 días y lo pagas a 15, durante 10 días ese dinero **trabaja para ti**: puedes surtir otros productos con él.

## Cómo negociar
1. **Construye historial**: paga puntual los primeros pedidos.
2. **Muestra tus compras**: «te compro $8,000 al mes desde hace un año».
3. **Pide poco a poco**: de contado a contra entrega; luego a 15 días.
4. **Ofrece algo**: pedidos más grandes, pago por transferencia, exhibición preferente.
5. **Por escrito**: deja el plazo en la nota o factura.

## Cuidados
- **Paga siempre a tiempo**: perder el crédito obliga a pagar de contado y aprieta tu flujo.
- No uses el crédito para comprar **de más**: el plazo no cambia la rotación.
- Si el proveedor ofrece **descuento por pronto pago** (por ejemplo 2 % por pagar en 5 días), compara: a veces conviene pagar antes.
- Lleva una **agenda de pagos** con fecha y monto de cada proveedor y ponla en tu flujo (lección 5.3).`,
      dentro: `Las grandes cadenas negocian plazos de pago largos con sus proveedores; es una de sus principales ventajas financieras. Una tienda pequeña no tendrá esos plazos, pero el principio funciona: cada día de crédito adicional en los productos de alta rotación libera efectivo.`,
      ej: { tit: "La agenda de pagos de Doña Lupe", txt: `| Proveedor | Compra mensual | Plazo | Rota en | Días a su favor |
|---|---|---|---|---|
| Refrescos | $42,000 | Contra entrega (7 días) | 3 días | 4 |
| Botanas | $14,000 | 15 días | 8 días | 7 |
| Abarrotes (mayorista) | $48,000 | Contado | 20 días | −20 |
| Pan | $9,000 | Consignación | — | Solo paga lo vendido |

El mayorista de contado le aprieta el flujo: negocia pagar a 15 días tras seis meses de compras puntuales.` },
      herr: "C5",
      vida: "Haz tu agenda de pagos: proveedor, día de pago, monto aproximado. Pégala junto a tu flujo de efectivo.",
      err: ["Atrasarse en los pagos y perder el crédito.", "Comprar de más porque «se paga después».", "No comparar el descuento por pronto pago."],
      ejer: [["Vendes un producto en 4 días y lo pagas a 15. ¿Cuántos días trabaja el dinero a tu favor?", "11 días."], ["¿Qué es la consignación?", "Pagar solo lo vendido y devolver lo demás."]],
      quiz: qz([
        ["vf", "El crédito de proveedores suele ser financiamiento sin intereses.", true, "Pagas días después sin costo adicional."],
        ["om", "¿Qué esquema permite pagar solo lo vendido?", ["Contado", "Consignación", "Crédito a 30 días", "Contra entrega"], 1, "Lo no vendido se devuelve."],
        ["om", "¿Cómo se construye el crédito con un proveedor?", ["Pagando puntual los primeros pedidos", "Atrasándose", "Comprando a la competencia", "Sin pedirlo"], 0, "El historial da confianza."],
        ["vf", "El crédito de proveedores es una razón para comprar más de lo que se vende.", false, "No cambia la rotación."],
        ["num", "Rota en 6 días y pagas a 15. ¿Días a tu favor?", 9, "días", "15 − 6."]
      ]),
      res: ["El crédito de proveedores financia tu inventario sin intereses.", "Hay contado, contra entrega, crédito y consignación.", "Negocia con historial y datos.", "Paga siempre a tiempo.", "Lleva una agenda de pagos en tu flujo."]
    },
    {
      id: "7-3", t: "Ciclo de efectivo: inventario, venta, cobro y pago", d: "Cuántos días pasa tu dinero fuera de la caja.", min: 30,
      preg: "Pagas un producto hoy. ¿Cuántos días tarda ese dinero en regresar a tu caja?",
      obj: ["Calcular el ciclo de conversión de efectivo.", "Identificar cómo acortarlo.", "Relacionarlo con el crédito de proveedores y el fiado."],
      txt: `El **ciclo de efectivo** cuenta los días entre que **pagas** la mercancía y **cobras** su venta.

!!dia ciclo

## La fórmula
**Ciclo de efectivo = días de inventario + días de cobro − días de pago**

- **Días de inventario**: cuánto tarda en venderse la mercancía (M14).
- **Días de cobro**: cuánto tardas en cobrar (0 si vendes de contado; más si fías o cobras con terminal que deposita días después).
- **Días de pago**: el crédito del proveedor.

## Ejemplos
| Producto | Inventario | Cobro | Pago | Ciclo |
|---|---|---|---|---|
| Refresco | 3 días | 0 | 7 | **−4 días** (vendes antes de pagar) |
| Abarrotes del mayorista | 20 días | 2 (fiado de algunos) | 0 (contado) | **22 días** |
| Artículos de fiesta | 60 días | 0 | 0 | **60 días** |

Un ciclo **negativo** es excelente: el proveedor financia tu venta. Un ciclo largo significa que necesitas mucho capital de trabajo.

## Cómo acortarlo
1. **Vender más rápido**: menos productos lentos, mejor surtido (M15).
2. **Cobrar más rápido**: menos fiado, terminal que deposite rápido (M8).
3. **Pagar después**: más días de crédito (lección 7.2).

## El ciclo de toda la tienda
Puedes calcularlo con promedios: días de inventario de toda la tienda (rotación, M14), días promedio de cobro (fiado) y días promedio de pago a proveedores. Si tu ciclo es de 20 días y vendes $7,000 diarios a costo de $5,460, necesitas unos 20 × 5,460 = **$109,200** de capital de trabajo.`,
      dentro: `Las cadenas de conveniencia cobran casi todo de contado y pagan a sus proveedores a plazo, por lo que muchas veces su ciclo de efectivo es negativo. Es una razón estructural de su crecimiento: cada tienda nueva se financia en parte con el plazo de los proveedores.`,
      ej: { tit: "El ciclo de Doña Lupe", txt: `Días de inventario promedio: 12. Días de cobro (por el fiado): 3. Días de pago promedio: 6.
Ciclo = 12 + 3 − 6 = **9 días**. Si negocia 15 días con el mayorista, sus días de pago suben a 10 y el ciclo baja a **5 días**: libera unos 4 días de compras a costo (≈ $22,000).` },
      herr: "C8",
      vida: "Calcula el ciclo de tus tres proveedores más grandes. Empieza a negociar con el que tenga el ciclo más largo.",
      err: ["No contar el fiado como días de cobro.", "Fijarse solo en el precio y no en el plazo.", "Tener productos lentos pagados de contado."],
      ejer: [["Inventario 10 días, cobro 0, pago 15. ¿Ciclo?", "−5 días."], ["Inventario 25, cobro 5, pago 7. ¿Ciclo?", "23 días."]],
      quiz: qz([
        ["om", "Ciclo de efectivo = …", ["inventario + cobro − pago", "pago − inventario", "ventas ÷ compras", "inventario × pago"], 0, "En días."],
        ["num", "Inventario 8 días, cobro 2, pago 15. ¿Ciclo?", -5, "días", "8 + 2 − 15."],
        ["vf", "Un ciclo de efectivo negativo significa que el proveedor financia tu venta.", true, "Vendes y cobras antes de pagar."],
        ["om", "¿Cómo se acorta el ciclo?", ["Fiando más", "Vendiendo más rápido y pagando después", "Comprando de contado todo", "Teniendo más productos lentos"], 1, "Tres palancas: vender, cobrar, pagar."],
        ["vf", "El fiado alarga el ciclo de efectivo.", true, "Aumenta los días de cobro."]
      ]),
      res: ["El ciclo de efectivo mide cuántos días pasa tu dinero fuera.", "Ciclo = días de inventario + días de cobro − días de pago.", "Negativo es excelente; largo exige más capital.", "Acórtalo vendiendo rápido, cobrando rápido y pagando después.", "Las cadenas suelen tener ciclos negativos."]
    },
    {
      id: "7-4", e: true, t: "El fiado: reglas, límites y libreta", d: "Fiar con orden para conservar clientes sin perder dinero.", min: 40,
      preg: "¿Fías? ¿Sabes exactamente cuánto te deben hoy y desde cuándo?",
      obj: ["Calcular el costo real del fiado.", "Definir una política de fiado con límites y plazos.", "Llevar el registro de fiado y cobrarlo con respeto."],
      txt: `El **fiado** (vender a crédito a clientes conocidos) es una fortaleza de la tiendita: crea lealtad y las cadenas no lo ofrecen. Pero sin control, es la forma más rápida de quedarse sin efectivo.

## El costo del fiado
1. **Lo que nunca se cobra**: si de $12,000 fiados no se cobra el 8 %, pierdes $960.
2. **El dinero detenido**: mientras no cobras, no puedes surtir. Si ese dinero te cuesta 3 % al mes y tardas 20 días en cobrar, son $240 más.
3. **Total**: $1,200, es decir **10 % del saldo**. Si tu margen es de 22 %, casi la mitad de la ganancia de esas ventas se va.

Calcúlalo con [C16](#/herramienta/C16).

## Política de fiado (por escrito)
| Regla | Ejemplo |
|---|---|
| **Quién** | Solo clientes con al menos 3 meses comprando y domicilio conocido |
| **Límite por cliente** | $500 (o una semana de compras) |
| **Plazo** | Pago cada quincena o cada viernes |
| **Qué no se fía** | Cigarros, cerveza, recargas, efectivo |
| **Si no paga** | No se fía más hasta liquidar |
| **Quién autoriza** | Solo el dueño o la encargada |

## La libreta (o el registro)
Por cliente: nombre, teléfono, límite, y una línea por movimiento (fecha, qué se llevó, monto, abono, saldo). El cliente firma o pone sus iniciales en cada cargo. Muchos puntos de venta tienen módulo de **cuentas por cobrar** con límite de crédito.

## Cobrar con respeto
- Recuerda **antes** de la fecha: «Don Juan, el viernes es su día de pago».
- Ofrece **pagos parciales** si hay dificultad, pero no amplíes el límite.
- Nunca exhibas a un cliente ni publiques su deuda: además de dañar la relación, puede tener consecuencias legales.
- Ten claro el monto máximo que estás dispuesto a perder.

## Una meta
El saldo total de fiado no debería pasar de un porcentaje pequeño de tus ventas del mes (por ejemplo 3–5 %).`,
      dentro: `Las cadenas no fían, pero ofrecen otras facilidades: pago con tarjeta, meses sin intereses en compras grandes, vales. Algunos proveedores y plataformas digitales ofrecen hoy crédito a tenderos con base en sus compras; Grupo Modelo anunció líneas de crédito para pequeñas tiendas como parte de su inversión 2025–2027 {secundaria}. El fiado de la tiendita es el mismo principio aplicado a sus vecinos, y requiere el mismo control que usaría un banco.`,
      ej: { tit: "La nueva política de Doña Lupe", txt: `Antes: 31 clientes con fiado, saldo total $16,000, el más antiguo de 4 meses.
Después de 2 meses con la política (límite $500, pago quincenal, sin cigarros ni cerveza): 22 clientes, saldo $5,800, ninguno de más de 30 días. Recuperó **$10,200** para surtir y perdió solo 2 clientes que no querían pagar.` },
      herr: "C16",
      vida: "Escribe tu política de fiado en una tarjeta y pégala detrás del mostrador. Pasa todos los saldos a un registro ordenado y llama a los clientes con deudas de más de un mes.",
      err: ["Fiar sin límite ni fecha.", "Que cualquier empleado autorice fiado.", "Exhibir públicamente a un cliente que debe."],
      ejer: [["Saldo fiado $8,000; no se cobra 10 %; cuesta 3 % al mes; tardas 30 días. ¿Costo total?", "Pérdida $800 + costo del dinero $240 = $1,040."], ["Escribe tres reglas de una política de fiado.", "Límite por cliente, fecha de pago y qué no se fía (también quién autoriza y qué pasa si no paga)."]],
      quiz: qz([
        ["num", "Saldo fiado $10,000 y no se cobra 5 %. ¿Cuánto pierdes por lo incobrable?", 500, "$", "10,000 × 0.05."],
        ["vf", "El fiado tiene un costo aunque todos paguen, porque el dinero está detenido.", true, "Mientras no cobras, no puedes surtir."],
        ["om", "¿Qué conviene NO fiar?", ["Leche", "Cigarros, cerveza y recargas", "Pan", "Huevo"], 1, "Margen bajo y alto riesgo."],
        ["vf", "Publicar en redes la lista de clientes que deben es una buena forma de cobrar.", false, "Daña la relación y puede tener consecuencias legales."],
        ["om", "¿Quién debería autorizar el fiado?", ["Cualquier empleado", "El dueño o la encargada", "El cliente", "El proveedor"], 1, "Un solo responsable."]
      ]),
      res: ["El fiado crea lealtad, pero cuesta: incobrables y dinero detenido.", "Calcula su costo y compáralo con tu margen.", "Escribe una política con límite, plazo y exclusiones.", "Registra cada cargo y abono por cliente.", "Cobra con respeto y sin exhibir a nadie."]
    },
    {
      id: "7-5", t: "Préstamos para la tienda: banco, proveedor y otras opciones", d: "Cuándo pedir prestado y cómo comparar créditos.", min: 35,
      preg: "Te ofrecen $50,000 «fáciles» para tu tienda. ¿Qué preguntas antes de aceptar?",
      obj: ["Distinguir buenos y malos usos de un préstamo.", "Comparar créditos con el CAT y el costo total.", "Conocer las fuentes de financiamiento posibles."],
      txt: `## Cuándo sí y cuándo no
| Buen uso | Mal uso |
|---|---|
| Comprar equipo que aumenta ventas o baja costos (refrigerador eficiente, punto de venta) | Pagar gastos de la casa |
| Capital de trabajo para una temporada con ventas seguras | Cubrir pérdidas mes tras mes |
| Ampliar la tienda con un plan y números (M30) | Pagar otro préstamo |

Regla: el préstamo debe **generar** el dinero para pagarse.

## Fuentes posibles
- **Bancos**: créditos para negocio (requieren historial, comprobantes de ingresos y a veces estar dado de alta en el SAT).
- **Proveedores y fabricantes**: crédito en mercancía o en equipo; algunos fabricantes ofrecen financiamiento a tenderos {secundaria}.
- **Plataformas financieras reguladas**: créditos en línea; revisa que estén **reguladas y registradas** antes de aceptar.
- **Programas de gobierno**: existen o han existido programas de apoyo a pequeños negocios; cambian con frecuencia. Consulta fuentes oficiales {nv}.
- **Familia**: también es un préstamo: ponlo por escrito con monto, plazo y forma de pago.

## Cómo comparar
1. **CAT** (Costo Anual Total): incluye intereses y comisiones. Úsalo para comparar créditos; más bajo es mejor.
2. **Pago mensual**: ¿cabe en tu flujo (lección 5.3) incluso en un mes malo?
3. **Costo total**: suma de todos los pagos − monto recibido.
4. **Comisiones y seguros** obligatorios.
5. **Qué pasa si te atrasas**: intereses moratorios, cobranza.

## Ejemplo de costo total
Préstamo de $50,000 a 12 meses con pago de $5,100: total pagado $61,200 → costo **$11,200**. Si con ese dinero compras inventario que deja $1,500 de utilidad extra al mes ($18,000 al año), el préstamo conviene. Si deja $600 al mes, no.

?> La CONDUSEF tiene herramientas para comparar créditos y revisar si una institución está registrada.`,
      dentro: `Grupo Modelo anunció una inversión de 3,600 millones de dólares para 2025–2027, parte de ella destinada a apoyar a 300 mil pequeñas tiendas con tecnología y líneas de crédito {secundaria}. Los fabricantes financian a las tiendas porque les conviene que vendan sus productos; antes de aceptar, revisa qué condiciones de compra o exclusividad vienen con el crédito (lección 2.6).`,
      ej: { tit: "Doña Lupe compara dos créditos de $40,000", txt: `| | Banco | Plataforma en línea |
|---|---|---|
| Plazo | 18 meses | 6 meses |
| Pago | $2,780 mensual | $8,200 mensual |
| Total pagado | $50,040 | $49,200 |
| Costo | $10,040 | $9,200 |
| ¿Cabe en su flujo? | Sí | No: $8,200 en enero la deja negativa |

Aunque la plataforma cuesta un poco menos en total, el pago mensual no cabe. Elige el banco.` },
      herr: "C5",
      vida: "Antes de pedir cualquier préstamo, escribe: para qué es, cuánto dinero extra va a generar al mes y si el pago cabe en tu peor mes del año.",
      err: ["Pedir prestado para cubrir pérdidas.", "Comparar solo la tasa de interés y no el CAT ni el pago.", "Aceptar créditos de instituciones no reguladas."],
      ejer: [["Te prestan $30,000 y pagarás 10 pagos de $3,600. ¿Costo total?", "36,000 − 30,000 = $6,000."], ["¿Qué compara el CAT?", "El costo anual total del crédito, incluyendo intereses y comisiones."]],
      quiz: qz([
        ["om", "¿Cuál es un buen uso de un préstamo?", ["Pagar gastos de la casa", "Equipo que aumenta ventas o baja costos", "Pagar otro préstamo", "Cubrir pérdidas cada mes"], 1, "Debe generar el dinero para pagarse."],
        ["om", "¿Qué indicador sirve para comparar créditos?", ["CAT", "IVA", "IEPS", "RFC"], 0, "Costo Anual Total."],
        ["num", "Préstamo $20,000; pagas 12 × $2,000. ¿Costo total?", 4000, "$", "24,000 − 20,000."],
        ["vf", "Un préstamo de la familia también conviene ponerlo por escrito.", true, "Monto, plazo y forma de pago."],
        ["vf", "Si el pago mensual no cabe en tu peor mes, el crédito es riesgoso.", true, "Revisa tu flujo."]
      ]),
      res: ["Pide prestado solo si el préstamo genera con qué pagarse.", "Hay bancos, proveedores, plataformas reguladas, programas y familia.", "Compara con el CAT, el pago mensual y el costo total.", "Revisa que la institución esté regulada.", "El pago debe caber en tu peor mes."]
    },
    {
      id: "7-6", t: "Riesgo de los préstamos «gota a gota» y montadeudas", d: "Préstamos abusivos que pueden terminar en extorsión.", min: 30,
      preg: "Alguien pasa por la tienda ofreciendo préstamos inmediatos sin papeles, con cobros diarios. ¿Qué tan malo puede ser?",
      obj: ["Reconocer las señales de un préstamo abusivo o ilegal.", "Calcular su costo real.", "Saber qué hacer y dónde pedir ayuda."],
      txt: `## Qué son
- **Gota a gota**: préstamos en efectivo, sin papeles, que se cobran **todos los días** en tu negocio, con intereses altísimos. En muchos casos se asocian a cobranza con amenazas y violencia.
- **Montadeudas**: aplicaciones de préstamo no reguladas que piden acceso a tus contactos y fotos, cobran mucho más de lo prometido y luego **acosan y amenazan** a ti y a tus contactos.

## Su costo real
Ejemplo típico de gota a gota: te prestan $5,000 y pagas **$250 diarios durante 24 días** = $6,000. Parece poco, pero el costo es $1,000 en menos de un mes: **20 % mensual**, más de 240 % al año sin contar el efecto de que pagas desde el primer día. Un crédito formal para negocio suele costar mucho menos.

## Señales de alarma
- No piden identificación ni revisan nada.
- Cobran diario y en efectivo, en tu tienda.
- No te dan contrato ni comprobantes.
- La app pide permisos a tus contactos, fotos o galería.
- No aparecen en los registros de instituciones reguladas.
- Te presionan a decidir «ya».

## Qué hacer
1. **No aceptes** préstamos sin contrato ni institución identificable.
2. Verifica cualquier institución en los registros de la **CONDUSEF**.
3. Si ya caíste y te amenazan: **no pagues bajo amenaza sin denunciar**; guarda mensajes y llama al **089** (denuncia anónima) o al **911**. En el caso de apps, reporta también a la CONDUSEF.
4. Busca refinanciar con una institución regulada.

!> La cobranza violenta puede convertirse en **extorsión**. Lección 23.6.`,
      dentro: `Las cadenas tienen acceso a crédito bancario barato; las tienditas, no siempre. Ese hueco es el que aprovechan los préstamos abusivos. Las encuestas de ANPEC de 2026 señalan la inseguridad y la extorsión entre las principales presiones de los tenderos {secundaria}. El fondo de emergencia (lección 5.6) y el crédito de proveedores son las mejores defensas.`,
      ej: { tit: "La cuenta del gota a gota", txt: `| | Gota a gota | Crédito formal (ejemplo) |
|---|---|---|
| Monto | $5,000 | $5,000 |
| Pagos | $250 diarios × 24 | 6 pagos mensuales de $950 |
| Total | $6,000 | $5,700 |
| Plazo | 24 días | 6 meses |
| Costo por mes aprox. | 20 % | 2–3 % |

El gota a gota cuesta casi diez veces más por mes, y su cobranza puede ser violenta.` },
      vida: "Si alguien ofrece préstamos en tu tienda, no des tus datos. Avisa a otros tenderos de la zona y, si hay amenazas, denuncia.",
      err: ["Aceptar un préstamo «solo por esta vez» sin contrato.", "Dar permisos de contactos a una app de préstamos.", "Pagar bajo amenaza sin denunciar."],
      ejer: [["Te prestan $3,000 y pagas $150 diarios por 25 días. ¿Cuánto pagas en total y cuál es el costo?", "Total $3,750; costo $750."], ["Menciona tres señales de un préstamo abusivo.", "Sin contrato ni identificación, cobros diarios en efectivo y app que pide tus contactos (también presión para decidir ya)."]],
      quiz: qz([
        ["vf", "Los préstamos «gota a gota» suelen ser baratos.", false, "Tienen costos altísimos."],
        ["om", "¿Qué hacer si una app de préstamos te amenaza?", ["Pagar sin decir nada", "Guardar pruebas, denunciar al 089 o 911 y reportar a la CONDUSEF", "Darle más contactos", "Ignorarlo"], 1, "Denunciar es lo correcto.", true],
        ["num", "Prestan $4,000 y pagas $200 diarios durante 24 días. ¿Costo del préstamo?", 800, "$", "4,800 − 4,000."],
        ["om", "¿Dónde verificas si una institución financiera está registrada?", ["CONDUSEF", "Profeco", "INEGI", "SAT"], 0, "Tiene registros de instituciones."],
        ["vf", "Una app que pide acceso a tus contactos para prestarte es una señal de alarma.", true, "Es típico de los montadeudas."]
      ]),
      res: ["Gota a gota y montadeudas son préstamos abusivos.", "Su costo mensual puede ser altísimo.", "Señales: sin contrato, cobro diario, permisos de contactos.", "Verifica en la CONDUSEF; denuncia amenazas al 089 o 911.", "El fondo de emergencia y el crédito de proveedores te protegen."]
    },
    {
      id: "7-7", t: "Balance general sencillo", d: "Lo que tiene la tienda, lo que debe y lo que es tuyo.", min: 30,
      preg: "Si vendieras hoy todo lo de tu tienda y pagaras todas tus deudas, ¿cuánto te quedaría?",
      obj: ["Armar un balance general sencillo.", "Distinguir activo, pasivo y capital.", "Usar el balance para ver si el negocio crece."],
      txt: `El **balance general** es una foto de la tienda en un día: lo que **tiene** (activo), lo que **debe** (pasivo) y lo que es del **dueño** (capital).

**Activo = pasivo + capital**

## Activo
- **Circulante**: efectivo, banco, inventario, fiado por cobrar, saldo de recargas.
- **Fijo**: equipo, mobiliario, mejoras al local (a su valor después de la depreciación), vehículo de reparto.

## Pasivo
- **Corto plazo**: proveedores, sueldos e impuestos por pagar, préstamos que vencen en el año.
- **Largo plazo**: préstamos a más de un año.

## Capital
- Lo que aportó el dueño + las utilidades que se han quedado en la tienda − los retiros.

## Ejemplo
| Activo | | Pasivo y capital | |
|---|---|---|---|
| Efectivo y banco | $18,000 | Proveedores | $32,000 |
| Inventario | $85,000 | Impuestos por pagar | $4,000 |
| Fiado por cobrar | $9,000 | Préstamo (largo plazo) | $25,000 |
| Equipo (neto) | $62,000 | **Total pasivo** | **$61,000** |
| | | **Capital** | **$113,000** |
| **Total activo** | **$174,000** | **Total** | **$174,000** |

## Para qué te sirve
- **Comparar** el capital cada 6 o 12 meses: si crece, la tienda genera riqueza; si baja, la estás consumiendo.
- Mostrarlo para pedir un **crédito**.
- Saber cuánto vale tu negocio aproximadamente (para venderlo o heredarlo, M30).`,
      dentro: `Las empresas en bolsa publican su balance cada trimestre. Los analistas miran, por ejemplo, cuánto deben comparado con lo que tienen. Para una tienda, el indicador más útil es simple: **¿el capital del dueño crece año con año?**`,
      ej: { tit: "El capital de Doña Lupe en un año", txt: `| | Hace un año | Hoy |
|---|---|---|
| Activo total | $152,000 | $174,000 |
| Pasivo total | $58,000 | $61,000 |
| **Capital** | **$94,000** | **$113,000** |

El capital creció $19,000: la tienda generó riqueza aunque Doña Lupe se pagó sueldo y retiró utilidades.` },
      vida: "Haz tu balance al cierre de este mes y guárdalo. Repítelo cada 6 meses y compara el capital.",
      err: ["Contar el equipo a su precio de compra sin depreciación.", "Olvidar deudas con familiares.", "Confundir capital con efectivo."],
      ejer: [["Activo $120,000 y pasivo $45,000. ¿Capital?", "$75,000."], ["Si el capital pasó de $80,000 a $72,000, ¿qué significa?", "Que la tienda perdió riqueza: pérdidas o retiros mayores a la utilidad."]],
      quiz: qz([
        ["om", "Activo = …", ["pasivo + capital", "ventas − costo", "capital − pasivo", "inventario + ventas"], 0, "La ecuación contable."],
        ["num", "Activo $200,000 y capital $130,000. ¿Pasivo?", 70000, "$", "200,000 − 130,000."],
        ["vf", "El inventario es un activo.", true, "Activo circulante."],
        ["om", "¿Qué indica que el capital crezca año con año?", ["Que la tienda genera riqueza", "Que se fía más", "Que se pagan más impuestos", "Nada"], 0, "Utilidades que se quedan."],
        ["vf", "Un préstamo de la familia no se anota en el balance.", false, "Es un pasivo."]
      ]),
      res: ["El balance es una foto: activo, pasivo y capital.", "Activo = pasivo + capital.", "El equipo se registra con su depreciación.", "Compara el capital cada 6 o 12 meses.", "Sirve para crédito y para valuar el negocio."]
    }
  ]
});
