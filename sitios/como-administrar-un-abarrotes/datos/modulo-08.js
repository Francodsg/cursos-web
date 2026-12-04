// M8. Cobros, bancos y servicios
registrarModulo({
  id: "m8", n: 8, nivel: 2, titulo: "Cobros, bancos y servicios", quizMin: 25, quizN: 20,
  objetivo: "Elegir las formas de cobro (efectivo, tarjeta, transferencia, código QR), calcular el costo real de la terminal, conocer la regla de Profeco sobre comisiones, administrar recargas y servicios, abrir una cuenta del negocio, conciliar el banco y proteger el efectivo.",
  clave: "cobro efectivo tarjeta terminal tpv transferencia spei codi dimo qr comision iva profeco recargas pagos de servicios corresponsal cuenta bancaria conciliacion bancaria seguridad efectivo",
  actividades: ["Calcula con [C11](#/herramienta/C11) cuánto pagaste el mes pasado en comisiones de terminal.", "Haz una conciliación bancaria de una semana comparando tu libro diario con el estado de cuenta."],
  sims: ["S2", "S8"], herr: ["C11"], gen: ["terminal"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["vf", "La comisión de la terminal se calcula sobre la venta y además se cobra IVA sobre esa comisión.", true, "El IVA va sobre la comisión, no sobre la venta."],
    ["vf", "Según Profeco, la tienda puede cobrar al cliente un cargo extra por pagar con tarjeta.", false, "El precio exhibido es el que se cobra."],
    ["om", "¿Qué es conciliar el banco?", ["Comparar tus registros con el estado de cuenta y explicar las diferencias", "Pedir un préstamo", "Cambiar de banco", "Pagar impuestos"], 0, "Así detectas errores y fraudes."]
  ]),
  lecciones: [
    {
      id: "8-1", e: true, t: "Efectivo, tarjeta, transferencia y QR", d: "Ventajas, costos y riesgos de cada forma de cobro.", min: 35,
      preg: "Un cliente quiere pagarte $35 con tarjeta. ¿Te conviene aceptar?",
      obj: ["Comparar las formas de cobro de una tienda.", "Identificar el costo y el riesgo de cada una.", "Decidir qué formas aceptar."],
      txt: `| Forma | Costo para la tienda | Riesgos | Ventaja |
|---|---|---|---|
| **Efectivo** | Sin comisión, pero cuesta guardarlo, contarlo y depositarlo | Robo, asaltos, billetes falsos, errores de cambio | Inmediato |
| **Tarjeta (terminal)** | Comisión por venta + IVA de la comisión; a veces renta del equipo | Contracargos, terminal sin señal | Atrae clientes que no traen efectivo; deja registro |
| **Transferencia** (SPEI) | Normalmente sin costo para recibir en muchas cuentas | Comprobantes falsos (lección 23.7) | Llega a tu cuenta; registro |
| **Código QR / pagos digitales** (por ejemplo CoDi o DiMo de Banxico, o QR de apps) | Depende del servicio | Verificar que el pago se haya acreditado | Rápido y con registro |
| **Vales de despensa** | Comisión del emisor y días para cobrar | Que no te paguen a tiempo | Atrae clientes con vales |

## ¿Aceptar tarjeta?
Hoy muchos clientes no traen efectivo. No aceptar tarjeta puede costar más ventas que la comisión. Pero calcula:
- En productos de **margen bajo** (cigarros, recargas, refresco), una comisión de 3–4 % puede comerse buena parte de la ganancia.
- No puedes cobrar un cargo extra por tarjeta (lección 8.3), pero sí puedes fijar tus precios sabiendo cuánto pagas en comisiones.

## Qué pide cada una en el arqueo
- **Efectivo**: contar por denominación.
- **Tarjeta**: comparar los vouchers con el reporte de la terminal.
- **Transferencia y QR**: revisar en la app del banco que el dinero **llegó**, no aceptar solo una captura.

## Una mezcla sana
Muchas tiendas aceptan efectivo, tarjeta y transferencia. Más formas de pago = más clientes atendidos, siempre que se controlen en el arqueo.`,
      dentro: `En las tiendas de conveniencia los pagos con tarjeta y digitales son cada vez más comunes, y la caja registra cada forma de pago por separado. Para las tiendas pequeñas, las terminales móviles de empresas como Mercado Pago o Clip facilitaron aceptar tarjeta sin contrato bancario complejo; su comisión es el costo a considerar (lección 8.2).`,
      ej: { tit: "Las formas de pago de Doña Lupe en un mes", txt: `| Forma | Ventas | % |
|---|---|---|
| Efectivo | $178,000 | 84.5 % |
| Tarjeta | $26,000 | 12.3 % |
| Transferencia | $6,600 | 3.1 % |
| **Total** | **$210,600** | 100 % |

Con tarjeta vende $26,000. Si dejara de aceptarla y perdiera la mitad de esas ventas, perdería $13,000 de ventas y unos $2,860 de utilidad bruta; la comisión de esas ventas era de unos $1,100.` },
      sim: "S8", herr: "C11",
      vida: "Anota durante una semana cuántos clientes te preguntan «¿aceptas tarjeta?» o se van por no poder pagar. Esa es la venta que estás perdiendo.",
      err: ["Aceptar capturas de pantalla como pago.", "No incluir la comisión de la terminal en el cálculo del margen.", "Rechazar tarjeta sin medir cuántas ventas se pierden."],
      ejer: [["¿Qué forma de pago tiene riesgo de comprobantes falsos?", "La transferencia (y los pagos digitales) si solo se revisa una captura."], ["Menciona dos ventajas de aceptar tarjeta.", "Atrae clientes sin efectivo y deja registro (menos efectivo en caja)."]],
      quiz: qz([
        ["om", "¿Qué riesgo tiene el efectivo?", ["Contracargos", "Robo y billetes falsos", "Comisión del 4 %", "Ninguno"], 1, "Además de errores de cambio."],
        ["vf", "Una captura de pantalla prueba que una transferencia llegó.", false, "Hay que revisar en la cuenta."],
        ["vf", "En productos de margen bajo, la comisión de la terminal pesa mucho.", true, "Puede comerse buena parte de la ganancia."],
        ["om", "¿Qué se compara en el arqueo para las ventas con tarjeta?", ["Los vouchers con el reporte de la terminal", "El billete más grande", "El inventario", "Nada"], 0, "Deben coincidir."],
        ["om", "CoDi y DiMo son servicios de pago impulsados por…", ["El Banco de México", "Profeco", "El SAT", "El IMSS"], 0, "Banxico."]
      ]),
      res: ["Cada forma de cobro tiene costos y riesgos.", "El efectivo no tiene comisión pero tiene riesgos.", "La tarjeta cuesta comisión, pero atrae ventas.", "Verifica transferencias en tu cuenta, no en capturas.", "Controla cada forma de pago en el arqueo."]
    },
    {
      id: "8-2", t: "Costo real de una terminal (comisión + IVA)", d: "Cuánto pagas en realidad y cómo compararlas.", min: 30,
      preg: "La terminal dice «3.5 % de comisión». ¿Te descuentan $35 de cada $1,000?",
      obj: ["Calcular el costo real de cobrar con terminal.", "Comparar terminales por costo total.", "Incluir el costo en tus precios y márgenes."],
      txt: `## El cálculo
Las comisiones suelen anunciarse **más IVA**. El IVA (16 %) se cobra **sobre la comisión**, no sobre la venta.

**Costo = venta × comisión % × 1.16** (+ cargo fijo, si lo hay, también con IVA)

Con 3.5 % + IVA en una venta de $1,000:
- Comisión: $35.
- IVA de la comisión: $5.60.
- **Total: $40.60** → el costo real es **4.06 %**.

Mercado Pago publica para su terminal Point una comisión de **3.5 % + IVA** por cobro con dinero al momento, sin renta mensual {oficial} ([Mercado Pago](https://www.mercadopago.com.mx/herramientas-para-vender/lectores-point)). Con **meses sin intereses**, la comisión sube (por ejemplo, 4.69 % + IVA a 3 meses según la misma página) {secundaria}. Las tasas cambian: revisa siempre la vigente.

## Qué comparar entre terminales
| Concepto | Pregunta |
|---|---|
| Comisión por venta | ¿Débito y crédito igual? |
| IVA | ¿La tasa incluye IVA o es más IVA? |
| Cargo fijo por transacción | ¿Hay un monto fijo además del %? |
| Precio del lector | ¿Pago único o renta mensual? |
| Plazo de depósito | ¿Al momento, al día siguiente o en días? |
| Meses sin intereses | ¿Cuánto más cuestan? |
| Requisitos | ¿Pide RFC, cuenta bancaria, volumen mínimo? |

## El costo en tu margen
Si una venta de $100 de refresco te deja $16 de utilidad bruta y la cobras con tarjeta al 4.06 %, pagas $4.06: tu utilidad baja a **$11.94** (25 % menos). En limpieza, con utilidad de $30, baja a $25.94 (13 % menos).

## Monto mínimo con tarjeta
Algunas tiendas piden un monto mínimo para pagar con tarjeta. Revisa las reglas de Profeco y de tu proveedor de terminal antes de imponerlo {nv}: lo seguro es no cobrar cargos extra y decidir con números si aceptas tarjeta en todo.`,
      dentro: `Las cadenas grandes negocian comisiones mucho más bajas con los bancos por su volumen. Una tienda pequeña paga la tasa de lista de las terminales móviles. Por eso, para la tiendita, la comisión es un costo variable importante que debe estar en el cálculo de precios (M17).`,
      ej: { tit: "El costo anual de la terminal de Doña Lupe", txt: `Ventas con tarjeta al mes: $26,000. Costo real 4.06 %: **$1,055.60 al mes**, **$12,667 al año**. Si consigue una terminal al 2.9 % + IVA (3.36 % real): $874 al mes, ahorra **$2,180 al año**, siempre que las demás condiciones sean iguales.` },
      herr: "C11",
      vida: "Revisa el reporte de tu terminal del mes pasado y suma comisiones e IVA. Divide entre tus ventas con tarjeta para saber tu porcentaje real.",
      err: ["Olvidar el IVA de la comisión.", "Comparar terminales solo por la comisión anunciada.", "Ofrecer meses sin intereses sin saber cuánto cuestan."],
      ejer: [["Venta de $500 con comisión de 3.5 % + IVA. ¿Costo total?", "17.50 + 2.80 = $20.30."], ["¿Cuál es el porcentaje real de 2.9 % + IVA?", "2.9 × 1.16 = 3.364 %."]],
      quiz: qz([
        ["num", "Venta de $2,000 con 3.5 % + IVA. ¿Costo total?", 81.2, "$", "70 + 11.20 = $81.20."],
        ["vf", "El IVA de la terminal se cobra sobre toda la venta.", false, "Se cobra sobre la comisión."],
        ["num", "Comisión de 3 % + IVA. ¿Porcentaje real?", 3.48, "%", "3 × 1.16 = 3.48 %."],
        ["om", "¿Qué conviene comparar entre terminales?", ["Solo el color", "Comisión, IVA, cargo fijo, precio del lector y plazo de depósito", "Solo la marca", "Nada"], 1, "El costo total."],
        ["vf", "Los meses sin intereses suelen tener una comisión más alta para la tienda.", true, "La paga la tienda."]
      ]),
      res: ["Comisión anunciada «+ IVA» cuesta 16 % más.", "Costo = venta × comisión × 1.16.", "Compara terminales por costo total y condiciones.", "La comisión reduce tu utilidad, sobre todo en productos de margen bajo.", "Revisa tu porcentaje real cada mes."]
    },
    {
      id: "8-3", t: "Por qué no se puede cobrar comisión por tarjeta (Profeco)", d: "El precio exhibido es el que se cobra.", min: 30,
      preg: "Pones un letrero: «Con tarjeta + 5 %». ¿Es legal?",
      obj: ["Conocer la regla del precio total de la Ley Federal de Protección al Consumidor.", "Saber qué dice Profeco sobre comisiones por tarjeta.", "Ajustar la estrategia de precios sin violar la ley."],
      txt: `## Lo que dice la ley
El **artículo 7 Bis** de la Ley Federal de Protección al Consumidor obliga al proveedor a informar de manera **notoria y visible el monto total a pagar** por los productos {oficial}. Ese monto total incluye impuestos, comisiones y cualquier cargo.

## Lo que dice Profeco
Profeco ha reiterado que **cobrar una comisión al cliente por pagar con tarjeta** de crédito o débito **viola** la Ley Federal de Protección al Consumidor: la comisión la paga el comercio {secundaria} ([El Imparcial, 2025](https://www.elimparcial.com/dinero/2025/11/27/es-legal-que-los-comercios-cobren-comision-por-pagar-con-tarjeta-de-credito-o-debito/)).

## Qué puedes hacer
| Sí | No |
|---|---|
| Fijar precios considerando tu costo promedio de cobro | Cobrar un % extra por tarjeta |
| Negociar una terminal más barata | Dar un precio en el anaquel y otro en la caja |
| Decidir no aceptar tarjeta (informándolo con claridad) | Esconder cargos |
| Ofrecer promociones claras en efectivo, revisando las reglas vigentes {nv} | Cobrar «por usar la terminal» |

## Si un cliente se queja
El cliente puede presentar una **queja ante Profeco**. Además de una posible sanción, pierdes la confianza del cliente y su recomendación.

## Respetar el precio exhibido
La misma lógica aplica a las etiquetas: si el anaquel dice $18 y la caja cobra $19, el cliente puede exigir el precio exhibido. Mantén los precios actualizados (M17).`,
      dentro: `Las cadenas cobran el mismo precio en efectivo o con tarjeta y absorben la comisión en sus márgenes. Es una práctica que la tiendita debe imitar, no solo por la ley sino por la confianza: el cliente compara y recuerda.`,
      ej: { tit: "Doña Lupe quita el letrero", txt: `Doña Lupe tenía un letrero de «+ 4 % con tarjeta». Lo quita y, en cambio, revisa sus precios: sube $0.50 a cinco productos de margen bajo que casi siempre se pagan con tarjeta en compras grandes (por ejemplo, el paquete de pañales). Así cubre parte de la comisión sin cobrar cargos ilegales.` },
      vida: "Revisa tu tienda: ¿hay algún letrero o práctica de cobrar extra por tarjeta? Si sí, quítalo hoy y ajusta precios con la calculadora C2.",
      err: ["Poner letreros de cargo extra por tarjeta.", "Tener precios distintos en anaquel y caja.", "Pensar que «todos lo hacen» lo vuelve legal."],
      ejer: [["¿Qué artículo de la Ley Federal de Protección al Consumidor exige mostrar el precio total?", "El artículo 7 Bis."], ["Menciona una forma legal de cubrir el costo de la terminal.", "Incluirlo en el cálculo de los precios o negociar una terminal más barata."]],
      quiz: qz([
        ["vf", "Es legal cobrar 5 % extra a quien paga con tarjeta.", false, "Profeco señala que viola la ley."],
        ["om", "¿Quién paga la comisión de la terminal?", ["El cliente", "El comercio", "El banco del cliente siempre", "El SAT"], 1, "Según Profeco."],
        ["om", "Si el anaquel dice $18 y la caja cobra $19, el cliente puede…", ["Exigir el precio exhibido", "Pagar $20", "Nada", "Pagar con tarjeta"], 0, "El precio exhibido se respeta."],
        ["vf", "El precio total debe mostrarse de forma notoria y visible.", true, "Artículo 7 Bis."],
        ["om", "¿Dónde se presenta una queja por cobros indebidos?", ["Profeco", "SAT", "IMSS", "Banxico"], 0, "Procuraduría Federal del Consumidor."]
      ]),
      res: ["La ley exige mostrar el precio total.", "Profeco señala que no se puede cobrar comisión por tarjeta.", "La comisión se incluye en tus precios y márgenes.", "Respeta el precio exhibido.", "El cliente puede quejarse ante Profeco."]
    },
    {
      id: "8-4", t: "Recargas, pagos de servicios y corresponsalías: operación y riesgos", d: "Cómo operar los servicios sin descuadrar la caja.", min: 30,
      preg: "Hiciste una recarga al número equivocado. ¿Quién pierde?",
      obj: ["Operar recargas y pagos de servicios con cuidado.", "Separar el dinero de terceros en el arqueo.", "Prevenir errores y fraudes comunes."],
      txt: `En la lección 2.5 viste que los servicios atraen clientes. Aquí, cómo operarlos.

## Recargas
- Compras **saldo** a una empresa o red de recargas; cada recarga descuenta saldo y te deja una comisión.
- **Captura el número dos veces** o pide al cliente que lo confirme en voz alta: una recarga a otro número casi nunca se recupera.
- Revisa el **saldo** cada día: compra solo lo que vendes en unos días.

## Pagos de servicios
- Escanea el código de barras del recibo cuando sea posible; evita capturar a mano.
- Entrega siempre el **comprobante** al cliente y guarda tu copia.
- El dinero cobrado **no es tuyo**: se descuenta de tu saldo o se entrega a la red según el esquema.

## Corresponsalía bancaria
- Recibes depósitos o entregas retiros a nombre de un banco.
- Requiere contrato con el banco o con un administrador de corresponsales, y cumplir sus reglas.
- Aumenta el efectivo en caja: haz **retiros parciales** (lección 4.5).

## En el arqueo
Separa una línea para cada servicio:
| Concepto | Esperado |
|---|---|
| Cobros de servicios | Según el reporte de la plataforma |
| Recargas | Según el reporte de saldo |
| Depósitos y retiros de corresponsalía | Según el reporte del banco |

## Fraudes comunes
- Personas que piden una recarga «para un familiar» y pagan con un billete falso o una transferencia falsa.
- Llamadas de supuestos «soportes técnicos» que piden tu usuario y contraseña de la plataforma de recargas. **Nunca los des.**`,
      dentro: `Las cadenas de conveniencia operan miles de servicios por día con sistemas integrados a la caja: el pago de un recibo queda ligado al ticket y al corte. Para la tiendita, el equivalente es usar una sola plataforma confiable y revisar sus reportes junto con el arqueo.`,
      ej: { tit: "El error de Toño", txt: `Toño hace una recarga de $200 a un número con un dígito cambiado. La plataforma no la reembolsa. Doña Lupe absorbe la pérdida de $200 (equivale a la comisión de unas 30 recargas) y cambia la regla: el cliente confirma el número leyendo en voz alta la pantalla antes de enviar.` },
      sim: "S2",
      vida: "Pega junto a la caja: «Recargas: el cliente confirma el número en voz alta». Revisa el saldo de recargas cada mañana.",
      err: ["Capturar números o referencias sin confirmar.", "Comprar demasiado saldo.", "Dar tu contraseña de la plataforma por teléfono."],
      ejer: [["¿Cómo evitas recargas a números equivocados?", "Pidiendo al cliente que confirme el número en voz alta antes de enviar."], ["¿El dinero de un pago de servicios es venta de la tienda?", "No; es de la empresa del servicio. Solo la comisión es ingreso."]],
      quiz: qz([
        ["vf", "Una recarga enviada a otro número normalmente se recupera fácil.", false, "Casi nunca se recupera."],
        ["om", "¿Qué haces si alguien llama de «soporte» pidiendo tu contraseña de recargas?", ["Se la das", "No la das nunca", "Le das la mitad", "Le mandas un mensaje"], 1, "Es un fraude común.", true],
        ["vf", "La corresponsalía bancaria aumenta el efectivo en caja.", true, "Hay que hacer retiros parciales."],
        ["om", "¿Qué se entrega al cliente al pagar un servicio?", ["El comprobante", "Nada", "Un dulce", "El recibo original de la empresa"], 0, "Y guardas tu copia."],
        ["vf", "En el arqueo, los servicios se separan en su propia línea.", true, "Son dinero de terceros."]
      ]),
      res: ["Confirma números y referencias antes de enviar.", "Compra solo el saldo que vendes en pocos días.", "El dinero de servicios es de terceros.", "Separa servicios en el arqueo.", "Nunca des tu contraseña de la plataforma."]
    },
    {
      id: "8-5", t: "Cuenta bancaria del negocio", d: "Separar, ordenar y construir historial.", min: 30,
      preg: "¿Tus ventas con tarjeta llegan a la misma cuenta donde te depositan tu sueldo o la de tu casa?",
      obj: ["Explicar las ventajas de una cuenta exclusiva del negocio.", "Elegir el tipo de cuenta adecuado.", "Usar la cuenta para pagos a proveedores con comprobante."],
      txt: `Una **cuenta bancaria solo para la tienda** es la forma más clara de separar el dinero (lección 5.1).

## Ventajas
- **Separación**: lo que entra y sale de la tienda queda en un solo lugar.
- **Comprobantes**: cada pago a proveedor por transferencia queda registrado.
- **Menos efectivo**: pagas sin manejar billetes.
- **Historial**: los bancos y otras instituciones revisan tus movimientos para darte crédito.
- **Impuestos**: en el régimen general, los pagos de más de $2,000 deben hacerse por medios bancarios para ser deducibles (lección 11.5); además, tus depósitos se relacionan con tus ingresos declarados.

## Tipos de cuenta
| Si eres… | Cuenta |
|---|---|
| Persona física con actividad empresarial (por ejemplo RESICO) | Cuenta para personas físicas con actividad empresarial o una cuenta de débito exclusiva para la tienda |
| Persona moral (S.A. de C.V., S.A.S.) | Cuenta empresarial a nombre de la empresa |

Compara: comisiones mensuales, saldo mínimo, transferencias gratuitas, banca en línea, depósitos en efectivo (dónde y cuánto cuesta), y si recibe los depósitos de tu terminal.

## Uso diario
1. Las ventas con tarjeta y transferencia llegan a esta cuenta.
2. Depositas el efectivo de las ventas (después del arqueo).
3. Pagas proveedores, luz, renta e impuestos desde esta cuenta.
4. Te pagas tu **sueldo** con una transferencia a tu cuenta personal.

## Seguridad
- Activa notificaciones de cada movimiento.
- No compartas tu contraseña ni códigos con nadie (ni con «el banco» por teléfono).
- Usa una sola persona autorizada o firmas mancomunadas si hay socios.`,
      dentro: `Las cadenas centralizan el dinero de todas sus tiendas en cuentas de la empresa y pagan a proveedores por transferencia. Los comisionistas y franquiciatarios también reciben sus pagos por medios bancarios. Para el tendero, la cuenta del negocio es el primer paso para «parecer empresa» ante un banco o un proveedor grande.`,
      ej: { tit: "Antes y después de la cuenta de Doña Lupe", txt: `| | Antes | Después |
|---|---|---|
| Pagos a proveedores | Efectivo, sin comprobante | Transferencia con comprobante |
| Efectivo en la tienda al cierre | ≈ $12,000 | ≈ $3,000 |
| Saber cuánto entró del negocio | Imposible | Estado de cuenta mensual |
| Préstamo bancario | Rechazado por falta de historial | Aprobado después de 8 meses de movimientos |` },
      vida: "Si aún no tienes cuenta del negocio, compara dos opciones esta semana. Si ya la tienes, revisa que el dinero de la casa no se mezcle en ella.",
      err: ["Usar la cuenta personal para todo.", "Pagar proveedores en efectivo sin comprobante.", "Compartir contraseñas o códigos."],
      ejer: [["Menciona tres ventajas de la cuenta del negocio.", "Separación, comprobantes de pago e historial para crédito (también menos efectivo)."], ["¿Cómo te pagas tu sueldo desde la cuenta del negocio?", "Con una transferencia fija a tu cuenta personal."]],
      quiz: qz([
        ["vf", "La cuenta del negocio ayuda a construir historial para crédito.", true, "Los bancos revisan los movimientos."],
        ["om", "¿Desde dónde conviene pagar a proveedores?", ["En efectivo de la caja sin nota", "Desde la cuenta del negocio por transferencia", "Con tarjeta personal", "Con fiado"], 1, "Queda comprobante."],
        ["vf", "Conviene recibir en la misma cuenta los gastos de la casa.", false, "Se mezclan las finanzas."],
        ["om", "¿Qué haces si «el banco» te llama pidiendo un código?", ["Lo das", "No lo das y llamas tú al número oficial", "Lo das solo si es urgente", "Lo publicas"], 1, "El banco no pide códigos por teléfono.", true],
        ["vf", "En el régimen general, los pagos de más de $2,000 deben hacerse por medios bancarios para ser deducibles.", true, "Lección 11.5."]
      ]),
      res: ["Ten una cuenta solo para la tienda.", "Ventas con tarjeta, depósitos y pagos pasan por ella.", "Págate tu sueldo por transferencia.", "Construyes historial para crédito.", "Protege tus contraseñas y activa notificaciones."]
    },
    {
      id: "8-6", t: "Conciliación bancaria", d: "Comparar tus registros con el estado de cuenta.", min: 30,
      preg: "Tu libro dice que depositaste $48,000 este mes y el banco dice $46,500. ¿Dónde están los $1,500?",
      obj: ["Hacer una conciliación bancaria sencilla.", "Explicar las diferencias más comunes.", "Detectar cargos indebidos o fraudes."],
      txt: `**Conciliar** es comparar tus registros (libro diario, arqueos, reportes de terminal) con el **estado de cuenta** del banco y explicar cada diferencia.

## Pasos
1. Descarga el estado de cuenta del periodo.
2. Marca cada movimiento del banco que también esté en tu libro.
3. Lista los que **solo están en el banco**: comisiones, intereses, cargos que no anotaste, depósitos de la terminal.
4. Lista los que **solo están en tu libro**: depósitos que todavía no se reflejan, pagos que no han salido.
5. Ajusta tu libro con lo que faltaba (por ejemplo comisiones) y **investiga** lo que no reconoces.

## Diferencias típicas
| Diferencia | Causa común |
|---|---|
| El banco muestra menos de la terminal | La terminal deposita **neto** (venta − comisión − IVA) |
| Un depósito no aparece | Se hizo después del corte del estado de cuenta |
| Cargos pequeños desconocidos | Comisiones bancarias, cobros de servicios domiciliados |
| Un cargo grande que no reconoces | Posible fraude: repórtalo de inmediato |
| Depósito de efectivo menor al arqueo | Error al depositar o al contar |

## Cada cuánto
Una vez a la semana con la banca en línea, y una conciliación completa al cerrar el mes.

## Por qué importa
- Detectas **fraudes** a tiempo (los bancos tienen plazos para reclamar).
- Tu estado de resultados incluye **todas** las comisiones.
- Confirmas que los depósitos del efectivo del arqueo realmente llegaron.`,
      dentro: `En las empresas, la conciliación bancaria es una tarea diaria de contabilidad y una de las primeras revisiones de cualquier auditoría. Para una tienda pequeña, una revisión semanal de 15 minutos da casi el mismo nivel de protección.`,
      ej: { tit: "La conciliación de marzo de Doña Lupe", txt: `| Concepto | Monto |
|---|---|
| Depósitos según su libro | $48,000 |
| Terminal: comisiones e IVA descontados | −$1,056 |
| Comisión mensual de la cuenta | −$150 |
| Depósito del 31 que aparece en abril | −$2,300 |
| Depósito de un cliente por transferencia no anotado | +$2,006 |
| **Depósitos según el banco** | **$46,500** |

Todo explicado. Agrega las comisiones a su libro como gasto.` },
      vida: "Programa una revisión semanal de tu banca en línea. Marca con una palomita cada movimiento que reconozcas.",
      err: ["No revisar el estado de cuenta.", "Pensar que la terminal deposita la venta completa.", "Dejar pasar cargos desconocidos."],
      ejer: [["Vendiste $10,000 con tarjeta a 4.06 % real. ¿Cuánto deposita la terminal?", "$9,594."], ["Un cargo de $3,200 que no reconoces aparece en tu cuenta. ¿Qué haces?", "Reportarlo de inmediato al banco por el canal oficial."]],
      quiz: qz([
        ["om", "Conciliar es…", ["Comparar tus registros con el estado de cuenta", "Pedir un préstamo", "Cerrar la cuenta", "Pagar impuestos"], 0, "Y explicar diferencias."],
        ["vf", "La terminal suele depositar la venta menos la comisión y su IVA.", true, "Deposita el neto."],
        ["num", "Ventas con tarjeta $5,000; costo real 4 %. ¿Depósito?", 4800, "$", "5,000 × 0.96."],
        ["om", "¿Qué haces con un cargo grande que no reconoces?", ["Nada", "Reportarlo de inmediato al banco", "Esperar un año", "Pagarlo"], 1, "Hay plazos para reclamar."],
        ["vf", "Las comisiones bancarias deben registrarse como gasto.", true, "Forman parte del estado de resultados."]
      ]),
      res: ["Conciliar es comparar tu libro con el banco.", "Marca coincidencias y explica diferencias.", "La terminal deposita neto.", "Reporta cargos desconocidos de inmediato.", "Revisa cada semana; concilia completo cada mes."]
    },
    {
      id: "8-7", t: "Seguridad del efectivo", d: "Guardar, mover y manejar dinero con menos riesgo.", min: 30,
      preg: "¿Dónde guardas el dinero de la tienda en la noche?",
      obj: ["Aplicar medidas de seguridad para el efectivo.", "Reducir el efectivo en la tienda.", "Preparar al personal para manejar dinero con cuidado."],
      txt: `## Menos efectivo, menos riesgo
1. **Tope en caja** y retiros parciales (lección 4.5).
2. **Cobros digitales**: tarjeta, transferencia, QR.
3. **Pagos a proveedores por transferencia**.
4. **Depósitos frecuentes** al banco o a un corresponsal.

## Dónde guardar
- **Caja fuerte** anclada al piso o a la pared, en un lugar no visible para los clientes; idealmente con ranura para depositar sin abrir.
- **Nunca** en la casa a la vista, bajo el mostrador ni en una lata.
- El fondo de caja del día siguiente, separado.

## Conducta en la caja
- No cuentes dinero a la vista de los clientes.
- No digas en voz alta cuánto vendiste.
- Billetes grandes, directo a la caja fuerte.
- El cajón cerrado entre ventas.

## Al transportar efectivo
- Cambia horarios y rutas (lección 4.5).
- Lleva el dinero discreto.
- Si alguien te sigue, entra a un lugar concurrido y pide ayuda.

## Seguros
Algunas pólizas de seguro para negocio cubren robo de efectivo bajo ciertas condiciones (caja fuerte, montos máximos). Revisa las condiciones (lección 23.8).

!> Si ocurre un asalto: **no resistas**, sigue instrucciones, no hagas movimientos bruscos, observa detalles sin mirar fijamente y llama al **911** cuando sea seguro (lección 23.5).`,
      dentro: `Las cadenas de conveniencia usan cajas fuertes con ranura, avisos de que el personal no tiene acceso a la caja fuerte y servicios de traslado de valores. El mensaje para los delincuentes es claro: en la caja hay poco dinero. La tiendita puede enviar el mismo mensaje con retiros parciales y un letrero.`,
      ej: { tit: "El plan de seguridad del efectivo de Doña Lupe", txt: `1. Tope de $3,000 en caja; retiros a una caja fuerte con ranura atornillada al piso de la trastienda.
2. Proveedores grandes por transferencia.
3. Depósito diario en un corresponsal bancario cercano, a horas distintas.
4. Letrero: «Esta tienda maneja poco efectivo».
Resultado: el efectivo máximo en el mostrador bajó de $12,000 a $4,000.` },
      vida: "Recorre tu tienda como si fueras un ladrón: ¿dónde está el dinero?, ¿se ve?, ¿cuánto hay a las 8 de la noche? Corrige lo que encuentres.",
      err: ["Contar el dinero frente a los clientes.", "Guardar todo el efectivo en la tienda en la noche.", "Resistirse en un asalto."],
      ejer: [["Menciona cuatro formas de tener menos efectivo en la tienda.", "Tope en caja, cobros digitales, pagos por transferencia y depósitos frecuentes."]],
      quiz: qz([
        ["vf", "Contar el dinero frente a los clientes es una buena práctica de transparencia.", false, "Expone el efectivo."],
        ["om", "¿Dónde conviene guardar el efectivo?", ["Bajo el mostrador", "En una caja fuerte anclada y no visible", "En una lata", "En el refrigerador"], 1, "Anclada y fuera de la vista."],
        ["om", "Ante un asalto, lo correcto es…", ["Resistir", "No resistir y seguir instrucciones", "Gritar", "Perseguir"], 1, "Proteger la vida.", true],
        ["vf", "Pagar a proveedores por transferencia reduce el efectivo en la tienda.", true, "Y deja comprobante."],
        ["vf", "Algunos seguros cubren robo de efectivo bajo condiciones específicas.", true, "Revisa la póliza."]
      ]),
      res: ["Menos efectivo es menos riesgo.", "Usa caja fuerte anclada con ranura.", "No cuentes dinero a la vista.", "Varía rutas y horarios para depositar.", "Ante un asalto, no resistas."]
    }
  ]
});
