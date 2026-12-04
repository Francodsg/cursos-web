// M5. Ingresos, gastos y flujo de efectivo
registrarModulo({
  id: "m5", n: 5, nivel: 2, titulo: "Ingresos, gastos y flujo de efectivo", quizMin: 25, quizN: 20,
  objetivo: "Separar el dinero de la casa y de la tienda, llevar un libro diario de ingresos y gastos, hacer el flujo de efectivo semanal y mensual, fijar el sueldo del dueño, planear la estacionalidad y crear un fondo de emergencia.",
  clave: "flujo de efectivo libro diario ingresos gastos separar dinero sueldo del dueño estacionalidad diciembre cuesta de enero regreso a clases fondo de emergencia hoja de calculo cuaderno",
  actividades: ["Abre una cuenta o una bolsa separada solo para la tienda y úsala durante un mes.", "Llena el [libro diario](#/formatos/libro-diario) cada noche por dos semanas.", "Haz tu flujo de las próximas 4 semanas con la calculadora [C5](#/herramienta/C5)."],
  sims: ["S3"], herr: ["C5"], gen: ["flujo", "equilibrio"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["vf", "Una tienda con utilidad puede quedarse sin efectivo.", true, "Por ejemplo, si compra mucho inventario o fía demasiado."],
    ["om", "¿Qué es el flujo de efectivo?", ["El registro de entradas y salidas de dinero en un periodo", "El inventario", "Un impuesto", "El ticket promedio"], 0, "Muestra cuánto efectivo tendrás."],
    ["om", "¿En qué mes suelen subir las ventas en muchas tiendas?", ["Febrero", "Diciembre", "Agosto siempre", "Ninguno"], 1, "Por fiestas y aguinaldos; enero suele bajar."],
    ["vf", "El sueldo del dueño debe ser una cantidad fija, no «lo que sobre».", true, "Así se separan las finanzas."]
  ]),
  lecciones: [
    {
      id: "5-1", e: true, t: "Separar el dinero de la casa y de la tienda", d: "El primer paso para saber si la tienda gana.", min: 35,
      preg: "Si pagas la colegiatura de tu hijo con el dinero de la caja, ¿la tienda tuvo un gasto?",
      obj: ["Explicar por qué mezclar dinero impide saber la utilidad.", "Implementar la separación con medios sencillos.", "Registrar lo que la familia toma de la tienda."],
      txt: `Mezclar el dinero es el error número uno de las tiendas familiares. Cuando todo sale de la misma bolsa, nadie sabe:
- cuánto vende la tienda,
- cuánto gasta,
- cuánto gana,
- ni si la casa está «comiéndose» el inventario.

## Cómo separar (de lo más simple a lo más formal)
1. **Dos bolsas o cajas**: una de la tienda y otra de la casa. Lo que pasa de una a otra se anota.
2. **Cuenta bancaria del negocio**: los depósitos de la tienda van ahí; de ahí se paga a proveedores. La casa recibe un sueldo (lección 5.4).
3. **Registro en el libro diario** de cada movimiento entre la tienda y la familia (lección 5.2).

## Lo que la familia toma de la tienda
- **Mercancía**: si la familia toma leche, pan o jabón del anaquel, eso también es dinero. Anótalo a **precio de costo** en una hoja de «consumo familiar». No es merma (M16): es un retiro del dueño.
- **Efectivo**: todo retiro para la casa se anota como «retiro del dueño».

## Por qué importa tanto
| Sin separar | Separando |
|---|---|
| «Este mes no alcanzó para surtir» y no sabes por qué | Ves que la tienda ganó $15,000 y la casa tomó $22,000 |
| La merma parece enorme | Distingues merma real de consumo familiar |
| No sabes si conviene seguir | Sabes la utilidad real |
| El SAT o un banco no entienden tus números | Tienes registros claros para crédito e impuestos |

?> Separar no significa que la tienda «no ayude» a la casa. Significa que la ayuda tiene **un monto definido**.`,
      dentro: `Ninguna cadena mezcla las finanzas de la empresa con las de sus dueños: cada peso tiene registro. Incluso en el modelo de comisionista, la comisión del operador es un pago definido (la prensa reporta alrededor de 3 % de las ventas para OXXO {nv}), no «lo que sobre en la caja». Esa claridad es lo que permite a una tienda crecer.`,
      ej: { tit: "El primer mes separado de Doña Lupe", txt: `Doña Lupe abre una cuenta para la tienda y anota todo. Al final del mes:
- Utilidad neta de la tienda: **$15,400**.
- Retiros de efectivo para la casa: $18,000.
- Mercancía tomada para la casa (a costo): $3,900.
- Total que tomó la casa: **$21,900**.

La casa tomó $6,500 más de lo que la tienda ganó. Por eso cada mes «no alcanzaba para surtir».` },
      sim: "S3",
      vida: "A partir de mañana, todo lo que tome tu familia de la tienda (efectivo o mercancía) se anota en una hoja pegada en la trastienda. Al mes, súmalo.",
      err: ["Tomar mercancía para la casa sin anotarla.", "Pagar gastos de la casa con la caja de la tienda.", "Pensar que separar es solo para empresas grandes."],
      ejer: [["La tienda ganó $12,000 y la familia retiró $9,000 en efectivo y $2,000 en mercancía. ¿Qué pasó con el capital de la tienda?", "Creció $1,000 (12,000 − 11,000)."], ["¿A qué precio se anota la mercancía que toma la familia?", "A precio de costo."]],
      quiz: qz([
        ["vf", "La mercancía que toma la familia es merma.", false, "Es un retiro del dueño; se anota aparte."],
        ["om", "¿Qué pasa si la casa toma más de lo que gana la tienda?", ["La tienda crece", "Se come el inventario y falta para surtir", "Sube el margen", "Nada"], 1, "El capital de la tienda disminuye."],
        ["om", "¿Cuál es la forma más simple de separar?", ["Dos bolsas o cajas y anotar lo que pasa entre ellas", "No anotar nada", "Pedir un préstamo", "Cerrar la tienda"], 0, "Es el primer paso."],
        ["num", "Utilidad $10,000; la familia tomó $14,000. ¿Cuánto bajó el capital de la tienda?", 4000, "$", "14,000 − 10,000."],
        ["vf", "Separar el dinero ayuda a conseguir crédito y a cumplir con el SAT.", true, "Hay registros claros."]
      ]),
      res: ["Mezclar dinero impide saber si la tienda gana.", "Separa con bolsas, una cuenta y un registro.", "Anota la mercancía que toma la familia a costo.", "Los retiros del dueño no son gastos de la tienda.", "La ayuda a la casa debe tener un monto definido."]
    },
    {
      id: "5-2", e: true, t: "Libro diario de ingresos y gastos", d: "El registro más sencillo y más útil de la tienda.", min: 35,
      preg: "¿Podrías decir, sin adivinar, cuánto gastaste en luz, bolsas y gas el mes pasado?",
      obj: ["Llevar un libro diario con categorías.", "Clasificar cada movimiento.", "Obtener totales mensuales por categoría."],
      txt: `El **libro diario** es una lista, día por día, de todo el dinero que entra y sale del negocio. Puede ser un cuaderno, una hoja de cálculo o el módulo de gastos del punto de venta.

## Columnas básicas
| Fecha | Concepto | Categoría | Entrada | Salida | Forma de pago | Comprobante |
|---|---|---|---|---|---|---|
| 03/03 | Ventas del día (corte Z 145) | Ventas | $7,238 | | Efectivo/tarjeta | Corte Z |
| 03/03 | Pan (repartidor) | Compras de mercancía | | $1,350 | Efectivo | Nota |
| 03/03 | Recibo de luz | Servicios | | $3,400 | Transferencia | Recibo |
| 03/03 | Retiro para la casa | Retiro del dueño | | $1,000 | Efectivo | Vale |

## Categorías recomendadas
**Entradas**: ventas, comisiones por servicios, otros ingresos.
**Salidas**:
- Compras de mercancía (por proveedor, si puedes).
- Sueldos.
- Renta.
- Servicios (luz, agua, gas, internet, teléfono).
- Comisiones bancarias y de terminal.
- Mantenimiento y limpieza.
- Impuestos.
- Equipo (compras grandes).
- Retiros del dueño (no son gasto del negocio, pero se registran).

## Reglas
1. **Anota el mismo día**: mañana ya no te acuerdas.
2. **Un comprobante por movimiento**: ticket, nota, factura o vale.
3. **Separa compras de mercancía de gastos**: las compras se vuelven costo de lo vendido; los gastos son gastos de operación (M6).
4. **Suma cada semana** por categoría.

## Cuaderno u hoja de cálculo
Un cuaderno funciona. Una hoja de cálculo (en el celular o la computadora) suma sola y permite gráficas. Muchos puntos de venta (M19) registran ventas y gastos; aun así, revisa que **todo** quede registrado, incluido lo que se pagó fuera del sistema.`,
      dentro: `Las empresas llevan su contabilidad con sistemas que registran cada factura. En México, además, los CFDI (facturas electrónicas) que recibes de tus proveedores quedan en el portal del SAT: puedes descargarlos y usarlos para revisar tus compras del mes (lección 10.5). Es un respaldo útil de tu libro diario.`,
      ej: { tit: "Totales de marzo de Doña Lupe", txt: `| Categoría | Total del mes |
|---|---|
| Ventas | $210,600 |
| Comisiones por servicios | $1,890 |
| Compras de mercancía | $166,400 |
| Sueldos | $6,000 |
| Servicios (luz, agua, gas, internet) | $4,300 |
| Comisiones de terminal | $1,100 |
| Mantenimiento y bolsas | $1,500 |
| Retiros del dueño | $14,000 |

Con estos totales hará su estado de resultados en M6.` },
      herr: "C5",
      vida: "Imprime el [formato de libro diario](#/formatos/libro-diario) o crea una hoja de cálculo con las columnas de la lección. Llénalo cada noche después del arqueo.",
      err: ["Anotar «al rato» y olvidarlo.", "Mezclar compras de mercancía con gastos.", "No guardar comprobantes."],
      ejer: [["Clasifica: pago a la panadería, recibo del internet, retiro para el súper de la casa.", "Compras de mercancía; servicios; retiro del dueño."], ["¿Por qué separar compras de mercancía de los gastos?", "Porque las compras se convierten en costo de lo vendido y los gastos son gastos de operación; se calculan distinto."]],
      quiz: qz([
        ["om", "¿En qué categoría va el recibo de luz?", ["Compras de mercancía", "Servicios", "Ventas", "Retiro del dueño"], 1, "Es un gasto de operación."],
        ["vf", "El retiro del dueño es un gasto de operación de la tienda.", false, "Se registra, pero no es gasto del negocio."],
        ["vf", "Conviene anotar los movimientos el mismo día.", true, "Al día siguiente se olvidan detalles."],
        ["om", "¿Qué debe acompañar a cada movimiento?", ["Un comprobante", "Una foto del cliente", "Nada", "Un sello del SAT"], 0, "Ticket, nota, factura o vale."],
        ["om", "¿Dónde puedes descargar las facturas electrónicas de tus proveedores?", ["En el portal del SAT", "En Profeco", "En el IMSS", "En el banco"], 0, "Los CFDI recibidos quedan en el SAT."]
      ]),
      res: ["El libro diario registra todo lo que entra y sale.", "Usa categorías fijas.", "Separa compras de mercancía de gastos.", "Anota el mismo día y guarda comprobantes.", "Suma por categoría cada semana y cada mes."]
    },
    {
      id: "5-3", e: true, t: "Flujo de efectivo semanal y mensual", d: "Ver el futuro del efectivo antes de quedarte sin él.", min: 40,
      preg: "Tu tienda gana dinero, pero la próxima semana tienes que pagar $40,000 a proveedores y solo tienes $25,000. ¿Qué haces?",
      obj: ["Distinguir utilidad de flujo de efectivo.", "Elaborar un flujo de efectivo de 4 semanas.", "Identificar la semana más apretada y actuar antes."],
      txt: `La **utilidad** dice si ganas; el **flujo de efectivo** dice si **tendrás dinero** para pagar. Una tienda puede tener utilidad y quedarse sin efectivo cuando:
- compra mucho inventario de golpe (una oferta, la temporada),
- fía mucho y no cobra,
- paga gastos grandes en la misma semana (renta, luz bimestral, aguinaldo),
- compra equipo.

## El flujo de 4 semanas
| | Semana 1 | Semana 2 | Semana 3 | Semana 4 |
|---|---|---|---|---|
| Efectivo al inicio | $15,000 | $20,000 | $15,000 | $13,000 |
| + Entradas (ventas, cobros de fiado) | $38,000 | $36,000 | $37,000 | $45,000 |
| − Salidas (proveedores, sueldos, renta, servicios, retiros) | $33,000 | $41,000 | $39,000 | $36,000 |
| **Efectivo al final** | **$20,000** | **$15,000** | **$13,000** | **$22,000** |

El punto más bajo es la **semana 3** ($13,000). Si en esa semana llegara un gasto inesperado de $15,000, faltaría dinero.

## Cómo hacerlo
1. Empieza con el efectivo de hoy (caja + banco del negocio).
2. Estima las **entradas** de cada semana con tus ventas promedio (ajusta por quincenas y temporada).
3. Lista las **salidas** con fecha: pagos a proveedores según su crédito, sueldos, renta, servicios, impuestos, retiros del dueño.
4. Calcula semana por semana. Usa la calculadora [C5](#/herramienta/C5).

## Si una semana sale negativa
- Negocia más **días de crédito** con un proveedor (M7).
- **Mueve** una compra grande a otra semana.
- **Cobra** el fiado pendiente.
- Reduce temporalmente el **retiro del dueño**.
- Usa el **fondo de emergencia** (lección 5.6).
- Como última opción, un crédito formal y barato (M7). Nunca un préstamo «gota a gota».`,
      dentro: `Las empresas grandes planean su flujo con meses de anticipación y negocian plazos largos con proveedores: venden la mercancía antes de pagarla. Ese «ciclo de efectivo» favorable (lección 7.3) es una de las razones por las que una cadena puede crecer rápido. La tiendita puede aplicar la misma idea a su escala: pagar a 7 o 15 días lo que vende en 3.`,
      ej: { tit: "Doña Lupe y el aguinaldo de Toño", txt: `En diciembre Doña Lupe debe pagar el aguinaldo de Toño ($3,000), la luz bimestral ($6,800) y un pedido grande de temporada ($24,000), todo en la misma semana. Su flujo marca −$4,200 esa semana. Solución: negocia que el pedido de temporada se pague en dos partes (15 y 30 días) y aparta desde noviembre $750 por semana para el aguinaldo. La semana queda en +$8,000.` },
      sim: "S3", herr: "C5",
      vida: "Cada lunes, dedica 15 minutos a actualizar el flujo de las siguientes 4 semanas. Marca con rojo la semana más baja.",
      err: ["Pensar que si hay utilidad siempre habrá efectivo.", "Olvidar pagos bimestrales o anuales.", "Planear solo con las ventas de una buena semana."],
      ejer: [["Inicio $10,000; entradas $30,000; salidas $34,000. ¿Efectivo al final?", "$6,000."], ["Menciona tres formas de arreglar una semana con flujo negativo.", "Negociar crédito, mover una compra, cobrar el fiado (también reducir retiros o usar el fondo de emergencia)."]],
      quiz: qz([
        ["vf", "Si una tienda tiene utilidad, nunca le falta efectivo.", false, "Utilidad y efectivo son distintos."],
        ["num", "Inicio $8,000, entradas $25,000, salidas $27,500. ¿Efectivo al final?", 5500, "$", "8,000 + 25,000 − 27,500."],
        ["om", "¿Qué conviene si una semana sale negativa?", ["Pedir un préstamo gota a gota", "Negociar plazo con un proveedor o mover una compra", "Cerrar la tienda", "No hacer nada"], 1, "Hay opciones sanas antes de endeudarse."],
        ["om", "¿Para qué sirve identificar la semana más baja?", ["Para actuar antes de quedarte sin dinero", "Para pagar menos impuestos", "Para subir precios", "Para nada"], 0, "Es la semana de mayor riesgo."],
        ["vf", "Los pagos bimestrales como la luz deben incluirse en el flujo.", true, "Son salidas importantes."]
      ]),
      res: ["La utilidad dice si ganas; el flujo dice si tendrás efectivo.", "Haz un flujo de 4 semanas con entradas y salidas con fecha.", "Identifica la semana más baja.", "Si sale negativa, negocia, mueve, cobra o reduce retiros.", "Actualízalo cada semana."]
    },
    {
      id: "5-4", t: "El sueldo del dueño", d: "Pagarte un monto fijo para que la tienda y la casa sepan con qué cuentan.", min: 30,
      preg: "¿Cuánto ganas tú por trabajar en tu tienda 12 horas al día?",
      obj: ["Fijar un sueldo del dueño razonable.", "Distinguir el sueldo de la utilidad.", "Decidir qué hacer con la utilidad que sobra."],
      txt: `Si trabajas en tu tienda, tu trabajo vale. Si no te pagas un sueldo:
- La utilidad parece más grande de lo que es.
- No sabes si el negocio sería rentable si contrataras a alguien para hacer tu trabajo.
- La casa toma dinero sin orden.

## Cómo fijarlo
1. Piensa cuánto le pagarías a una persona para hacer **tu trabajo** (atender, comprar, administrar) con esas horas. Ese es el sueldo «de mercado».
2. Revisa cuánto **puede** pagar la tienda: con los números de M6, el sueldo debe caber en los gastos fijos sin dejar la tienda en pérdida.
3. Elige un monto y págalo **siempre igual**, semanal o quincenal, como si fueras empleado.

## Sueldo y utilidad son distintos
| Concepto | Qué es | Cuándo se toma |
|---|---|---|
| **Sueldo del dueño** | Pago por tu trabajo | Fijo, cada semana o quincena |
| **Utilidad** | Lo que gana el negocio después de todos los gastos (incluido tu sueldo) | Al cierre del mes o trimestre, si la hay |

## Qué hacer con la utilidad
Una regla sencilla para repartirla:
- Una parte se **reinvierte** (más inventario de productos A, equipo, mejoras).
- Una parte va al **fondo de emergencia** (lección 5.6) hasta completarlo.
- Una parte es para **ti** como dueño (aparte del sueldo).

Por ejemplo: 40 % reinversión, 30 % fondo, 30 % para el dueño. Ajusta según la etapa: al empezar conviene reinvertir más.

## Cuando no alcanza
Si la tienda no puede pagar un sueldo razonable, es información valiosa: la tienda necesita vender más, ganar más margen o gastar menos. Sin sueldo definido, ese problema quedaría escondido.`,
      dentro: `En una franquicia, el franquiciatario suele pagarse sueldo como gerente de su tienda además de recibir la utilidad. En el modelo de comisionista, la comisión del operador cubre sus gastos laborales (según la prensa, la nómina del equipo) {nv}, y lo que quede es su ingreso. En cualquier modelo, distinguir pago por trabajo y ganancia del negocio es básico para evaluar si conviene.`,
      ej: { tit: "El sueldo de Doña Lupe", txt: `Contratar a alguien para su trabajo costaría unos $12,000 al mes. Doña Lupe se fija **$3,000 a la semana** ($13,000 al mes aprox.). Su utilidad neta con ese sueldo queda en $16,432 (lección 2.2). La reparte: $6,500 reinversión, $5,000 fondo de emergencia, $4,932 para ella.` },
      herr: "C6",
      vida: "Fija tu sueldo hoy, escríbelo y págate el próximo viernes. Todo retiro adicional se anota como «retiro de utilidad».",
      err: ["No pagarse sueldo.", "Tomar «lo que se necesite» de la caja.", "Repartir toda la utilidad sin reinvertir ni ahorrar."],
      ejer: [["Utilidad del mes $20,000 (ya con tu sueldo). Con la regla 40-30-30, ¿cuánto va a cada destino?", "Reinversión $8,000, fondo $6,000, dueño $6,000."]],
      quiz: qz([
        ["vf", "El sueldo del dueño es un gasto fijo del negocio.", true, "Debe estar dentro de los gastos."],
        ["om", "¿Cómo se fija un sueldo razonable?", ["Lo que sobre", "Lo que pagarías a alguien por hacer tu trabajo, si la tienda lo puede pagar", "El triple de las ventas", "Cero"], 1, "Sueldo de mercado ajustado a la capacidad del negocio."],
        ["num", "Utilidad de $15,000 y 40 % para reinvertir. ¿Cuánto reinviertes?", 6000, "$", "15,000 × 0.40."],
        ["vf", "Si la tienda no puede pagar un sueldo razonable, es una señal de que hay que mejorar el negocio.", true, "Es información valiosa."],
        ["om", "¿Cuándo se toma la utilidad?", ["Cada hora", "Al cierre del mes o trimestre, si la hay", "Antes de pagar a proveedores", "Nunca"], 1, "Después de todos los gastos."]
      ]),
      res: ["Tu trabajo vale: págate un sueldo fijo.", "El sueldo va dentro de los gastos fijos.", "La utilidad se calcula después del sueldo.", "Reparte la utilidad entre reinversión, fondo y dueño.", "Si no alcanza para un sueldo, hay que mejorar el negocio."]
    },
    {
      id: "5-5", t: "Estacionalidad: diciembre, cuesta de enero y regreso a clases", d: "Planear el año con sus meses buenos y malos.", min: 30,
      preg: "¿Por qué en enero cuesta más pagar a los proveedores si diciembre fue el mejor mes?",
      obj: ["Identificar la estacionalidad de las ventas.", "Preparar inventario y efectivo para cada temporada.", "Construir un calendario anual de la tienda."],
      txt: `Las ventas no son iguales todo el año. La **estacionalidad** son los cambios que se repiten cada año.

## Temporadas típicas en México
| Temporada | Qué pasa | Qué preparar |
|---|---|---|
| **Quincenas** (15 y último día) | Suben las ventas | Surtir antes del día 15 y 30 |
| **Cuesta de enero** | Bajan las ventas; deudas de diciembre | Efectivo apartado en diciembre |
| **Día de Reyes, Candelaria** | Pan, chocolate, tamales (según la región) | Pedidos especiales |
| **Semana Santa** | Pescado, mariscos, viajes; algunas zonas bajan | Ajustar compras |
| **Calor (abril–junio)** | Bebidas frías, hielo, helados | Refrigeración y hielo |
| **Día de las Madres** | Flores, regalos pequeños, pastel | Productos de impulso |
| **Regreso a clases (agosto)** | Útiles, lunch, jugos, galletas | Surtido escolar |
| **Fiestas patrias (septiembre)** | Botanas, refrescos, cerveza, desechables | Inventario de fiesta |
| **Día de Muertos** | Pan de muerto, veladoras, flor | Pedidos especiales |
| **Buen Fin (noviembre)** | Más compras en cadenas | Promociones propias |
| **Diciembre** | Fiestas, aguinaldos, ventas altas | Inventario extra; apartar efectivo para enero |

## La trampa de diciembre
En diciembre entra mucho dinero y es fácil gastarlo. Pero en enero las ventas bajan y siguen llegando la renta, los sueldos y los proveedores (a veces de compras de diciembre a crédito). **Aparta efectivo en diciembre para enero.**

## Tu propio calendario
Revisa las ventas mensuales de tu tienda (con el libro diario o el punto de venta). Calcula el **índice de temporada**: venta del mes ÷ venta promedio mensual. Si diciembre tiene índice 1.4, vende 40 % más que un mes promedio; si enero tiene 0.8, vende 20 % menos.`,
      dentro: `Las cadenas planean cada temporada con meses de anticipación: el surtido de regreso a clases se negocia en primavera. ANTAD ha reportado que el robo hormiga sube en temporadas como diciembre y Semana Santa {secundaria}, así que también refuerzan la vigilancia en esas fechas. La tiendita puede usar el mismo calendario para inventario, efectivo y seguridad.`,
      ej: { tit: "El índice de temporada de Doña Lupe", txt: `Venta promedio mensual: $205,000.
| Mes | Venta | Índice |
|---|---|---|
| Enero | $168,000 | 0.82 |
| Mayo | $226,000 | 1.10 |
| Septiembre | $221,000 | 1.08 |
| Diciembre | $281,000 | 1.37 |

En diciembre aparta 10 % de las ventas extra (≈ $7,600) para cubrir enero.` },
      sim: "S3",
      vida: "Marca en un calendario de pared las temporadas de tu zona y, dos semanas antes de cada una, revisa inventario, efectivo y seguridad.",
      err: ["Gastar todo lo de diciembre.", "Surtir la temporada el mismo día que empieza.", "Planear con un mes bueno como si todos fueran iguales."],
      ejer: [["Venta promedio $150,000; diciembre $195,000. ¿Índice de diciembre?", "195,000 ÷ 150,000 = 1.3."], ["¿Qué debes hacer en diciembre para la cuesta de enero?", "Apartar efectivo de las ventas extra."]],
      quiz: qz([
        ["om", "¿Qué temporada suele traer menos ventas?", ["Diciembre", "Cuesta de enero", "Quincenas", "Fiestas patrias"], 1, "Después de los gastos de diciembre."],
        ["num", "Promedio $100,000 y agosto $110,000. ¿Índice de agosto?", 1.1, "", "110,000 ÷ 100,000."],
        ["vf", "En diciembre conviene apartar efectivo para enero.", true, "Las ventas bajan y los gastos siguen."],
        ["om", "¿Qué conviene surtir para el calor?", ["Pan de muerto", "Bebidas frías y hielo", "Útiles escolares", "Veladoras"], 1, "Abril a junio."],
        ["vf", "El robo hormiga puede aumentar en temporadas como diciembre.", true, "Según reportes de ANTAD citados por la prensa."]
      ]),
      res: ["Las ventas cambian por temporada y por quincena.", "Diciembre sube; enero baja.", "Aparta efectivo en los meses buenos.", "Calcula el índice de temporada de tu tienda.", "Prepara inventario, efectivo y seguridad antes de cada temporada."]
    },
    {
      id: "5-6", t: "Fondo de emergencia del negocio", d: "Un colchón para lo que no se planea.", min: 30,
      preg: "Se descompone el refrigerador y la reparación cuesta $6,000. ¿De dónde sale el dinero?",
      obj: ["Explicar para qué sirve un fondo de emergencia del negocio.", "Calcular su tamaño.", "Construirlo poco a poco y usarlo bien."],
      txt: `Un **fondo de emergencia** es dinero apartado solo para imprevistos del negocio: una reparación, una semana de ventas muy bajas, una multa, un robo, una enfermedad del dueño.

## Cuánto
Una meta común es **1 a 3 meses de gastos fijos**. Si tus gastos fijos son $28,000, la meta sería entre $28,000 y $84,000. Empieza por un mes.

## Cómo construirlo
- Aparta un **porcentaje fijo de las ventas**, por ejemplo 1 % o 2 %, cada semana.
- Destina una parte de la **utilidad** (lección 5.4).
- Aprovecha los meses buenos (diciembre, quincenas altas).

## Dónde guardarlo
- **Separado** de la caja y de la cuenta de pagos: si lo ves, lo gastas.
- En un instrumento **seguro y disponible**: cuenta de ahorro o inversión de fácil retiro en una institución regulada.
- Nunca en la caja de la tienda.

## Qué es emergencia y qué no
| Sí | No |
|---|---|
| Reparar el refrigerador | Aprovechar una «oferta» de mercancía |
| Cubrir una semana de ventas muy bajas | Gastos de la casa |
| Reponer mercancía tras un robo | Comprar un equipo nuevo que no urge |
| Pagar una multa inesperada | Préstamos a conocidos |

## Después de usarlo
Repónlo cuanto antes, con el mismo porcentaje semanal.`,
      dentro: `Las empresas grandes tienen líneas de crédito y reservas de efectivo para emergencias. Una tienda pequeña normalmente no tiene acceso a crédito barato y rápido, por eso el fondo de emergencia es todavía más importante: es lo que evita caer en préstamos caros (lección 7.6).`,
      ej: { tit: "El fondo de Doña Lupe", txt: `Doña Lupe aparta **1.5 % de sus ventas** cada semana: unos $735. En 10 meses junta **$31,800**, más de un mes de gastos fijos. En el mes 11 se descompone el congelador: lo repara con $4,500 del fondo, sin pedir prestado y sin dejar de surtir.` },
      herr: "C5",
      vida: "Decide un porcentaje (aunque sea 1 %) y apártalo cada lunes en una cuenta distinta. Ponle nombre: «Emergencias de la tienda».",
      err: ["Guardar el fondo en la caja.", "Usarlo para ofertas o gastos de la casa.", "No reponerlo después de usarlo."],
      ejer: [["Gastos fijos de $20,000. ¿Meta de fondo para 2 meses?", "$40,000."], ["Ventas semanales de $50,000 y apartas 2 %. ¿Cuánto juntas en 20 semanas?", "1,000 × 20 = $20,000."]],
      quiz: qz([
        ["om", "¿Cuál es una meta común para el fondo de emergencia?", ["Una semana de ventas", "1 a 3 meses de gastos fijos", "Un año de ventas", "Nada"], 1, "Empieza por un mes."],
        ["vf", "El fondo de emergencia puede guardarse en la caja de la tienda.", false, "Debe estar separado."],
        ["om", "¿Cuál es un uso correcto del fondo?", ["Una oferta de mercancía", "Reparar el refrigerador", "Gastos de la casa", "Prestar a un amigo"], 1, "Es un imprevisto del negocio."],
        ["num", "Apartas $500 a la semana. ¿Cuántas semanas para juntar $15,000?", 30, "semanas", "15,000 ÷ 500."],
        ["vf", "Después de usar el fondo hay que reponerlo.", true, "Con el mismo porcentaje semanal."]
      ]),
      res: ["El fondo de emergencia cubre imprevistos del negocio.", "Meta: 1 a 3 meses de gastos fijos.", "Constrúyelo con un porcentaje fijo de las ventas.", "Guárdalo separado y en un lugar seguro.", "Úsalo solo para emergencias y repónlo."]
    },
    {
      id: "5-7", t: "Hoja de cálculo o cuaderno: cómo llevarlo", d: "Herramientas sencillas para tus cuentas.", min: 30,
      preg: "¿Necesitas un contador o un programa caro para llevar tus cuentas básicas?",
      obj: ["Elegir entre cuaderno, hoja de cálculo o punto de venta.", "Armar una hoja de cálculo mínima.", "Crear el hábito semanal de revisión."],
      txt: `No necesitas un sistema caro para empezar. Necesitas **constancia**.

## Opciones
| Herramienta | Ventajas | Desventajas |
|---|---|---|
| **Cuaderno** | Barato, siempre a mano, no se descompone | Hay que sumar a mano; se pierde o moja |
| **Hoja de cálculo** (en el celular o la computadora) | Suma sola, gráficas, copias de respaldo | Requiere aprender lo básico |
| **Punto de venta** con gastos | Ventas automáticas, reportes | Costo; hay que registrar también lo de fuera del sistema |
| **App de finanzas** | Fácil en el celular | Revisa privacidad y costos |

## Una hoja de cálculo mínima
Tres pestañas:
1. **Diario**: fecha, concepto, categoría, entrada, salida, forma de pago.
2. **Resumen mensual**: suma por categoría (con la función SUMAR.SI o un filtro).
3. **Flujo**: las próximas 4 semanas (lección 5.3).

Fórmulas útiles:
- Total de una columna: =SUMA(D2:D200)
- Suma por categoría: =SUMAR.SI(C:C,"Servicios",E:E)

## El hábito semanal (30 minutos los lunes)
1. Revisa que el diario esté completo.
2. Suma la semana.
3. Actualiza el flujo de 4 semanas.
4. Aparta el fondo de emergencia.
5. Anota una decisión para la semana (por ejemplo «negociar con el proveedor de botanas»).

## Respaldo
Si usas hoja de cálculo o punto de venta, guarda una **copia** fuera del aparato (en la nube o en otra memoria). Si usas cuaderno, toma foto de cada página al final de la semana.`,
      dentro: `Los puntos de venta para tiendas como SICAR o Loyverse incluyen reportes de ventas y, en sus versiones o complementos más completos, de inventario y gastos (lección 19.2). Las cadenas tienen áreas de contabilidad; tu equivalente es esa media hora semanal.`,
      ej: { tit: "La hoja de Doña Lupe", txt: `Doña Lupe crea su hoja en el celular con las tres pestañas. Cada noche captura el corte Z y los gastos del día (5 minutos). Cada lunes revisa el resumen y el flujo (25 minutos). Al mes ya sabe que su gasto en bolsas subió 40 % y decide cobrar las bolsas grandes.` },
      vida: "Elige hoy tu herramienta (cuaderno u hoja de cálculo) y agenda en tu teléfono una alarma cada lunes: «Revisión de cuentas, 30 minutos».",
      err: ["Buscar el sistema perfecto antes de empezar.", "No hacer respaldos.", "Capturar solo las ventas y olvidar los gastos."],
      ejer: [["Escribe la fórmula para sumar las celdas D2 a D50.", "=SUMA(D2:D50)"], ["¿Qué cinco cosas incluye el hábito semanal?", "Revisar el diario, sumar la semana, actualizar el flujo, apartar el fondo y anotar una decisión."]],
      quiz: qz([
        ["vf", "Para empezar a llevar cuentas se necesita un sistema caro.", false, "Un cuaderno o una hoja de cálculo bastan."],
        ["om", "¿Qué función suma por categoría en una hoja de cálculo?", ["PROMEDIO", "SUMAR.SI", "BUSCAR", "HOY"], 1, "Suma solo las filas de una categoría."],
        ["om", "¿Cada cuánto conviene la revisión de cuentas?", ["Una vez al año", "Cada semana", "Nunca", "Solo en diciembre"], 1, "30 minutos los lunes."],
        ["vf", "Conviene respaldar la hoja de cálculo fuera del aparato.", true, "Si se pierde el celular, se pierden los datos."],
        ["om", "Si usas punto de venta, ¿qué debes registrar aparte?", ["Nada", "Los gastos y pagos hechos fuera del sistema", "Solo las ventas", "El clima"], 1, "Todo debe quedar registrado."]
      ]),
      res: ["Cuaderno, hoja de cálculo o punto de venta sirven; lo importante es la constancia.", "Una hoja mínima tiene diario, resumen y flujo.", "SUMA y SUMAR.SI cubren lo básico.", "Haz una revisión semanal de 30 minutos.", "Respalda tus datos."]
    },
    {
      id: "5-8", t: "Caso: el mes en que Doña Lupe se quedó sin efectivo", d: "Analizar un mes real y encontrar dónde se fue el dinero.", min: 40,
      preg: "Vendió más que nunca y no le alcanzó para pagar al proveedor. ¿Cómo es posible?",
      obj: ["Analizar un caso con libro diario y flujo.", "Encontrar las causas de una falta de efectivo.", "Proponer un plan de corrección."],
      txt: `## La situación
En octubre, Abarrotes Doña Lupe vendió **$232,000**, su mejor mes. El 28 de octubre no pudo pagar $18,500 al distribuidor de abarrotes y tuvo que pedir prestado a su hermana.

## Los datos del mes
| Concepto | Monto |
|---|---|
| Efectivo al 1 de octubre | $14,000 |
| Ventas (entradas) | $232,000 |
| Fiado otorgado (no cobrado en el mes) | −$16,000 |
| Compras de mercancía pagadas | −$178,000 |
| Compra de temporada (fiestas patrias, pagada de contado en septiembre y otra vez en octubre) | −$22,000 |
| Gastos (sueldos, luz, servicios) | −$13,000 |
| Retiros para la casa | −$21,000 |
| Nuevo exhibidor de dulces | −$7,500 |
| **Efectivo al 28 de octubre** | **−$11,500** |

## El análisis
1. **Fiado**: $16,000 de ventas que no entraron como efectivo. El fiado creció porque Toño fió sin límite (M7).
2. **Compra de temporada**: pagó $22,000 de contado mercancía de fiestas patrias que todavía no vendía por completo: **$9,000** siguen en la bodega.
3. **Retiros**: la casa tomó $21,000, más que la utilidad del mes (≈ $17,000).
4. **Equipo**: el exhibidor de $7,500 se pagó de la caja sin planearlo.

La tienda **sí tuvo utilidad**, pero el efectivo se fue a fiado, inventario parado, retiros y equipo.

## El plan de corrección
| Problema | Acción |
|---|---|
| Fiado sin control | Límite por cliente y fecha de pago; cobrar $10,000 en 2 semanas |
| Compra de temporada | Negociar pagos a 30 días en temporadas; promoción para vender lo que quedó |
| Retiros | Sueldo fijo de $3,000 semanales; nada más hasta reponer |
| Equipo | Solo con el flujo planeado o con el fondo de reinversión |
| Sin flujo | Flujo de 4 semanas cada lunes |

Practica una situación parecida en el simulador [S3](#/simulacion/S3).`,
      dentro: `Este tipo de crisis de liquidez es la razón por la que las cadenas negocian plazos con proveedores, centralizan el efectivo y controlan cada retiro. Una tienda independiente no tiene una oficina de finanzas, pero con el libro diario y el flujo semanal puede ver venir el problema con semanas de anticipación.`,
      ej: { tit: "Así se habría visto con flujo semanal", txt: `Si Doña Lupe hubiera hecho su flujo el 1 de octubre, la semana 4 habría salido en −$6,000 desde el principio. Habría tenido tiempo de negociar la compra de temporada a 30 días y de limitar el fiado, y no habría necesitado pedir prestado.` },
      sim: "S3", herr: "C5",
      vida: "Revisa tu último mes con este mismo esquema: efectivo inicial, entradas, fiado, compras, gastos, retiros y equipo. ¿Dónde se fue tu efectivo?",
      err: ["Pensar que vender más resuelve la falta de efectivo.", "Comprar temporada de contado sin vender la anterior.", "Retirar más de lo que gana la tienda."],
      ejer: [["Menciona las cuatro causas de la falta de efectivo de Doña Lupe.", "Fiado sin control, compra de temporada pagada de contado, retiros mayores a la utilidad y compra de equipo no planeada."], ["Propón dos acciones para el fiado.", "Límite por cliente y fecha de pago; campaña de cobro."]],
      quiz: qz([
        ["vf", "Doña Lupe se quedó sin efectivo porque su tienda perdía dinero.", false, "Tenía utilidad; el efectivo se fue en fiado, inventario, retiros y equipo."],
        ["om", "¿Qué herramienta habría anticipado el problema?", ["El flujo de efectivo de 4 semanas", "El glosario", "La báscula", "El letrero"], 0, "Muestra las semanas negativas."],
        ["om", "¿Qué hacer con la mercancía de temporada que no se vendió?", ["Tirarla", "Promoverla para venderla y negociar mejores plazos la próxima vez", "Comprar más", "Ignorarla"], 1, "Recuperar efectivo y aprender."],
        ["vf", "Los retiros para la casa no deben superar la utilidad.", true, "Si la superan, se consume el capital."],
        ["num", "Efectivo inicial $10,000, entradas $50,000, salidas $63,000. ¿Saldo final?", -3000, "$", "10,000 + 50,000 − 63,000 = −3,000."]
      ]),
      res: ["Vender mucho no garantiza tener efectivo.", "El efectivo se fue a fiado, inventario parado, retiros y equipo.", "La utilidad existía, pero no estaba en la caja.", "El plan: límites al fiado, plazos, sueldo fijo y flujo semanal.", "El flujo semanal anticipa las crisis."]
    }
  ]
});
