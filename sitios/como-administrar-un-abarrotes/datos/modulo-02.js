// M2. Cómo gana dinero una tienda
registrarModulo({
  id: "m2", n: 2, nivel: 1, titulo: "Cómo gana dinero una tienda", quizMin: 20, quizN: 20,
  objetivo: "Entender la fórmula de las ventas (clientes × ticket), la diferencia entre ventas, utilidad bruta y utilidad neta, los gastos fijos y variables, la rotación, los ingresos por servicios y el papel de los proveedores.",
  clave: "ventas clientes ticket promedio margen utilidad bruta neta costo de lo vendido gastos fijos variables rotacion servicios recargas corresponsal comodato anpec cierre",
  actividades: ["Durante una semana cuenta los tickets (ventas) de cada día y saca tu ticket promedio con la calculadora [C15](#/herramienta/C15).", "Haz una lista de tus gastos del mes y sepáralos en fijos y variables."],
  sims: ["S1"], herr: ["C15", "C6"], gen: ["ticket", "margen", "equilibrio"],
  evaluacion: "Quiz de módulo de 20 preguntas (20 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "Ventas = clientes × …", ["margen", "ticket promedio", "gastos", "inventario"], 1, "Las ventas dependen de cuántos clientes compran y cuánto gasta cada uno."],
    ["vf", "La renta del local es un gasto fijo.", true, "Se paga igual vendas mucho o poco."],
    ["vf", "La utilidad bruta ya descuenta la renta y los sueldos.", false, "La utilidad bruta solo resta el costo de lo vendido; la neta resta además los gastos."],
    ["om", "¿Qué es un comodato?", ["Un préstamo de uso de un bien, como un refrigerador del proveedor", "Un impuesto", "Una promoción", "Un tipo de crédito bancario"], 0, "El proveedor presta el equipo; sigue siendo suyo."],
    ["om", "Si un producto tiene margen bajo pero se vende muchísimo, decimos que tiene…", ["alta rotación", "alta merma", "baja rotación", "precio fijo"], 0, "Gana poco por pieza, pero muchas veces."]
  ]),
  lecciones: [
    {
      id: "2-1", e: true, t: "La fórmula: clientes × ticket × margen", d: "Las tres palancas que mueven la ganancia de cualquier tienda.", min: 35,
      preg: "Si quieres ganar 20 % más el próximo mes, ¿qué tienes que cambiar?",
      obj: ["Escribir la fórmula básica de la ganancia de una tienda.", "Identificar las tres palancas: clientes, ticket y margen.", "Proponer acciones concretas para cada palanca."],
      txt: `Toda la ganancia de una tienda sale de una fórmula sencilla:

**Utilidad bruta = clientes × ticket promedio × margen**

| Palanca | Qué es | Cómo se mueve |
|---|---|---|
| **Clientes** | Cuántas personas compran (tickets) | Ubicación, horario, surtido, servicio, entregas a domicilio |
| **Ticket promedio** | Cuánto gasta cada cliente en una compra | Productos de impulso en la caja, combos, surtido completo, sugerir |
| **Margen** | Qué parte del precio es ganancia | Comprar mejor, fijar bien los precios, bajar la merma |

Y después hay que restar los **gastos** (renta, luz, sueldos) para llegar a la **utilidad neta** (lección 2.2).

## La fuerza de mover las tres un poco
Si mejoras cada palanca solo **5 %**, la utilidad bruta sube **15.8 %**: 1.05 × 1.05 × 1.05 = 1.158. Es más fácil mejorar tres cosas un poco que una sola mucho.

## Qué mueve cada palanca en la práctica
**Más clientes**
- Abrir a la hora en que pasa la gente (salida de escuelas, obreros temprano).
- Tener siempre lo básico: el cliente que no encuentra leche se va a otra tienda… y quizá ya no vuelve.
- Pedidos por WhatsApp y entrega a domicilio (M21).

**Ticket más alto**
- Productos de impulso junto a la caja (dulces, pilas, encendedores).
- Combos: «torta + refresco», «despensa básica».
- Preguntar: «¿algo más?, ¿ya lleva tortillas?».

**Mejor margen**
- Comprar mejor (M12) y reducir la merma (M16).
- Revisar precios cuando sube el costo (M17).
- Vender más de lo que deja más margen sin dejar de tener lo que atrae clientes.

?> Cuidado: subir precios sube el margen, pero puede bajar clientes. Las palancas se afectan entre sí.`,
      dentro: `Las cadenas miden las tres palancas todos los días, por tienda y por hora. Un OXXO sabe cuántos tickets tuvo entre 7 y 8 de la mañana y cuánto gastó cada cliente; con eso decide cuántas personas pone en caja y qué productos acomoda junto al mostrador. Tú puedes hacer lo mismo con una libreta: anota tickets y venta por turno durante una semana.`,
      ej: { tit: "Las palancas de Doña Lupe", txt: `Hoy: 90 clientes al día × $78 × 22 % de margen = **$1,544** de utilidad bruta al día.

| Mejora | Nuevo valor | Utilidad bruta al día |
|---|---|---|
| +5 % clientes | 94.5 | $1,622 |
| +5 % ticket | $81.90 | $1,703 |
| +1 punto de margen (23 %) | 23 % | **$1,780** |

En un mes de 30 días pasa de $46,332 a $53,400: **$7,068 más** sin abrir otra tienda.` },
      sim: "S1", herr: "C15",
      vida: "Escoge una acción para cada palanca y pruébala dos semanas: por ejemplo, abrir 30 minutos antes (clientes), poner dulces en la caja (ticket) y revisar el precio de los 10 productos que más vendes (margen).",
      err: ["Querer ganar más solo subiendo precios.", "Olvidar que cada cliente perdido por falta de producto también deja de comprar lo demás.", "No medir: sin saber tus clientes y tu ticket no sabes qué palanca falla."],
      ejer: [["Una tienda tiene 100 clientes al día, ticket de $80 y margen de 20 %. ¿Cuál es su utilidad bruta diaria?", "100 × 80 × 0.20 = $1,600."], ["Si mejora 10 % el ticket, ¿cuánto pasa a ser?", "100 × 88 × 0.20 = $1,760."]],
      quiz: qz([
        ["om", "¿Cuáles son las tres palancas de la utilidad bruta?", ["Clientes, ticket y margen", "Renta, luz y agua", "Precio, IVA e IEPS", "Proveedor, banco y SAT"], 0, "Clientes × ticket × margen."],
        ["num", "50 clientes al día, ticket de $100, margen de 20 %. ¿Utilidad bruta diaria?", 1000, "$", "50 × 100 × 0.20 = $1,000."],
        ["vf", "Mejorar 5 % cada una de las tres palancas sube la utilidad bruta cerca de 15.8 %.", true, "1.05³ ≈ 1.158."],
        ["om", "¿Qué acción sube el ticket promedio?", ["Productos de impulso junto a la caja", "Cerrar más temprano", "Quitar precios", "Tener menos básicos"], 0, "Aumenta lo que gasta cada cliente."],
        ["vf", "Subir precios siempre aumenta la utilidad.", false, "Puede reducir clientes."]
      ]),
      res: ["Utilidad bruta = clientes × ticket × margen.", "Cada palanca se mueve con acciones distintas.", "Mejorar las tres un poco suma mucho.", "Las palancas se afectan entre sí.", "Sin medir clientes y ticket no sabes qué falla."]
    },
    {
      id: "2-2", e: true, t: "Ventas, costo de lo vendido y utilidad", d: "Utilidad bruta y utilidad neta: la diferencia que confunde a muchos tenderos.", min: 35,
      preg: "Vendiste $200,000 este mes. ¿Ganaste $200,000?",
      obj: ["Distinguir ventas, costo de lo vendido, utilidad bruta y utilidad neta.", "Calcular cada una con datos de una tienda.", "Explicar por qué el dinero en la caja no es ganancia."],
      txt: `Muchos tenderos dicen «hoy vendí bien» mirando la caja, pero en la caja hay **dinero que no es tuyo**: es el dinero para volver a comprar la mercancía y para pagar los gastos.

## Los cuatro números
| Concepto | Qué es | Ejemplo mensual |
|---|---|---|
| **Ventas** | Todo lo que cobraste por mercancía | $200,000 |
| **Costo de lo vendido** | Lo que te costó la mercancía que vendiste | $156,000 |
| **Utilidad bruta** | Ventas − costo de lo vendido | $44,000 |
| **Gastos de operación** | Renta, luz, agua, sueldos, internet, comisiones, mantenimiento | $30,000 |
| **Utilidad neta (antes de impuestos)** | Utilidad bruta − gastos | **$14,000** |

De $200,000 que entraron a la caja, la tienda ganó $14,000 (7 %). Lo demás ya tenía dueño.

## Margen bruto y margen neto
- **Margen bruto** = utilidad bruta ÷ ventas = 44,000 ÷ 200,000 = **22 %**.
- **Margen neto** = utilidad neta ÷ ventas = 14,000 ÷ 200,000 = **7 %**.

## Cómo saber el costo de lo vendido
1. **Con un punto de venta**: cada producto tiene su costo; el sistema suma el costo de lo que vendiste.
2. **Con inventarios**: costo de lo vendido = inventario inicial + compras − inventario final (todo a costo).
3. **Estimado**: si sabes tu margen promedio (por ejemplo 22 %), costo ≈ ventas × 0.78. Sirve para empezar, pero no detecta la merma.

## El error más común
Gastar el dinero de la caja como si todo fuera ganancia. Si este mes sacas $30,000 para la casa pero la tienda solo ganó $14,000, te estás **comiendo el inventario**: el mes siguiente no te alcanza para surtir. Por eso en la lección 5.4 fijarás un **sueldo del dueño**.`,
      dentro: `Las empresas que cotizan en bolsa publican estos números cada trimestre. Soriana, por ejemplo, reportó en 2026 ventas a la baja pero utilidad al alza {secundaria}: bajaron gastos y cerraron tiendas que no dejaban. Que las ventas bajen y la utilidad suba es posible justamente porque **utilidad ≠ ventas**.`,
      ej: { tit: "El mes de Doña Lupe", txt: `| Concepto | Monto |
|---|---|
| Ventas | $210,600 |
| Costo de lo vendido (78 %) | $164,268 |
| **Utilidad bruta** | **$46,332** (22 %) |
| Luz | $3,400 |
| Agua, gas e internet | $900 |
| Sueldo de Toño (medio tiempo) | $6,000 |
| Comisiones de la terminal | $1,100 |
| Mantenimiento y bolsas | $1,500 |
| **Utilidad neta** | **$33,432** (15.9 %) |

Ojo: Doña Lupe **no se paga sueldo** ni paga renta (es su cochera). Si se pagara $12,000 y cobrara una renta justa de $5,000, la utilidad real del negocio sería $16,432.` },
      herr: "C6",
      vida: "Este mes anota todo lo que compras de mercancía en un cuaderno y todo lo que gastas en la tienda en otro. Al final del mes tendrás tus primeros cuatro números.",
      err: ["Confundir ventas con ganancia.", "No contar la renta cuando el local es propio: ese espacio podría rentarse.", "No pagarse sueldo y llamar «ganancia» a lo que en realidad es tu trabajo."],
      ejer: [["Ventas $150,000, costo de lo vendido $117,000, gastos $20,000. Calcula la utilidad bruta, la neta y los márgenes.", "Bruta $33,000 (22 %); neta $13,000 (8.7 %)."], ["Inventario inicial $60,000, compras $110,000, inventario final $58,000. ¿Costo de lo vendido?", "60,000 + 110,000 − 58,000 = $112,000."]],
      quiz: qz([
        ["om", "Utilidad bruta = …", ["ventas − gastos", "ventas − costo de lo vendido", "ventas × margen neto", "compras − ventas"], 1, "Solo se resta lo que costó la mercancía vendida."],
        ["num", "Ventas $100,000 y utilidad bruta $25,000. ¿Margen bruto en %?", 25, "%", "25,000 ÷ 100,000 = 25 %."],
        ["vf", "Todo el dinero de la caja es ganancia.", false, "La mayor parte es para reponer mercancía y pagar gastos."],
        ["num", "Utilidad bruta $40,000 y gastos $28,000. ¿Utilidad neta?", 12000, "$", "40,000 − 28,000 = $12,000."],
        ["om", "Costo de lo vendido con inventarios = …", ["inicial + compras − final", "final − inicial", "compras − ventas", "ventas × 16 %"], 0, "Todo a precio de costo."]
      ]),
      res: ["Ventas no es igual a ganancia.", "Utilidad bruta = ventas − costo de lo vendido.", "Utilidad neta = utilidad bruta − gastos.", "El costo de lo vendido se obtiene del sistema o de los inventarios.", "Sacar más de lo que se gana se come el inventario."]
    },
    {
      id: "2-3", t: "Gastos fijos y variables", d: "Qué gastos dependen de las ventas y cuáles no.", min: 30,
      preg: "Si un mes vendes la mitad, ¿qué gastos bajan y cuáles se quedan igual?",
      obj: ["Clasificar gastos en fijos y variables.", "Identificar los gastos ocultos de una tienda.", "Usar la clasificación para calcular el punto de equilibrio."],
      txt: `## Gastos fijos
Se pagan **igual** vendas mucho o poco: renta, sueldos base, internet, contador, cuota del mercado, licencia, seguro, el sueldo del dueño.

## Gastos variables
Suben o bajan **con las ventas**: comisiones de la terminal, bolsas, merma, comisiones por recargas, gasolina del reparto, parte de la luz (más ventas, más refrigeradores abiertos).

## Semi-variables
Algunos tienen una parte fija y otra variable: la **luz** (los refrigeradores gastan aunque no vendas) o los **sueldos** si pagas horas extra en temporada.

| Gasto | Tipo |
|---|---|
| Renta del local | Fijo |
| Sueldo de la empleada | Fijo |
| Luz | Semi-variable (sobre todo fijo en tiendas con refrigeración) |
| Comisión de la terminal | Variable |
| Bolsas | Variable |
| Contador | Fijo |
| Merma | Variable |

## Gastos ocultos
Los que más se olvidan:
- **Tu sueldo** como dueño o dueña.
- **La renta de tu propio local** (si es tu casa, ese espacio tiene un valor).
- **Depreciación**: el refrigerador, la báscula y los anaqueles se gastan; algún día habrá que cambiarlos.
- **Mantenimiento**: pintura, focos, reparaciones.
- **Pequeños gastos de la caja**: garrafones, escobas, papel del ticket.

## Para qué sirve separar
Los **gastos fijos** son el piso que tienes que cubrir cada mes. Con ellos y tu margen sale el **punto de equilibrio** (M6): las ventas mínimas para no perder. Los **variables** se controlan por porcentaje: por ejemplo, «las comisiones de terminal no deben pasar de 1 % de mis ventas».`,
      dentro: `En las tiendas de conveniencia la luz es uno de los gastos más grandes por los refrigeradores encendidos 24 horas. Por eso fabricantes como Grupo Modelo han invertido en refrigeradores que reducen el consumo eléctrico {secundaria}: para el tendero, cada kilowatt ahorrado es utilidad.`,
      ej: { tit: "Los gastos de Doña Lupe, clasificados", txt: `| Gasto mensual | Monto | Tipo |
|---|---|---|
| Sueldo de Doña Lupe (nuevo) | $12,000 | Fijo |
| Renta de la cochera (valor estimado) | $5,000 | Fijo |
| Sueldo de Toño | $6,000 | Fijo |
| Luz | $3,400 | Semi-variable |
| Agua, gas, internet | $900 | Fijo |
| Comisión terminal | $1,100 | Variable |
| Bolsas y mantenimiento | $1,500 | Variable |
| Depreciación de equipo | $800 | Fijo |
| **Total fijos (con luz)** | **$28,100** | |
| **Total variables** | **$2,600** | |` },
      herr: "C6",
      vida: "Revisa tus recibos de los últimos tres meses (luz, agua, internet) y anota el promedio. Así no te sorprende el recibo bimestral de la luz.",
      err: ["Olvidar el sueldo del dueño y la renta del local propio.", "No apartar dinero para la depreciación del equipo.", "Pensar que la luz es variable cuando los refrigeradores gastan igual cada día."],
      ejer: [["Clasifica: renta, bolsas, contador, comisión de terminal.", "Renta fijo, bolsas variable, contador fijo, comisión variable."], ["Un refrigerador costó $24,000 y dura 8 años. ¿Cuánto apartas al mes para reponerlo?", "24,000 ÷ 96 meses = $250 al mes."]],
      quiz: qz([
        ["om", "¿Cuál es un gasto variable?", ["Renta", "Comisión de la terminal", "Sueldo base", "Contador"], 1, "Sube con las ventas con tarjeta."],
        ["vf", "El sueldo del dueño es un gasto fijo que debe contarse.", true, "Si no, la utilidad se ve más grande de lo que es."],
        ["om", "¿Qué es la depreciación?", ["Un impuesto", "El desgaste del equipo, que algún día habrá que reponer", "Una promoción", "Un descuento del proveedor"], 1, "Se aparta dinero cada mes para reponer el equipo."],
        ["num", "Una báscula de $6,000 dura 5 años. ¿Cuánto apartas al mes?", 100, "$", "6,000 ÷ 60 = $100."],
        ["vf", "Los gastos fijos se usan para calcular el punto de equilibrio.", true, "Junto con el margen bruto."]
      ]),
      res: ["Los gastos fijos no cambian con las ventas.", "Los variables suben o bajan con las ventas.", "La luz suele ser semi-variable.", "No olvides tu sueldo, la renta del local propio y la depreciación.", "Los fijos marcan el punto de equilibrio."]
    },
    {
      id: "2-4", t: "Rotación: vender barato pero rápido", d: "Por qué un producto de margen bajo puede dejar más que uno de margen alto.", min: 30,
      preg: "¿Qué deja más dinero: un producto que gana 40 % pero se vende una vez al mes, o uno que gana 10 % y se vende todos los días?",
      obj: ["Explicar qué es la rotación del inventario.", "Comparar productos por utilidad total y no solo por margen.", "Identificar productos de alta y baja rotación en una tienda."],
      txt: `La **rotación** mide cuántas veces se vende y se repone un producto en un periodo. Un refresco de 600 ml puede rotar cada dos días; un foco, una vez cada dos meses.

## Margen por rotación
La ganancia de un producto en el año depende de **cuánto gana cada vez** y **cuántas veces se vende**:

**Utilidad del periodo = utilidad por pieza × piezas vendidas**

| Producto | Costo | Precio | Margen | Piezas al mes | Utilidad al mes |
|---|---|---|---|---|---|
| Refresco 600 ml | $15.50 | $19 | 18 % | 600 | **$2,100** |
| Veladora decorada | $30 | $50 | 40 % | 6 | $120 |

El refresco tiene menos de la mitad del margen… y deja **17 veces más**.

## Rotación y dinero detenido
Un producto que no se vende es **dinero dormido** en el anaquel: no paga la renta, puede caducar y ocupa espacio. Con la misma inversión, un producto de alta rotación «trabaja» muchas veces al mes.

**Días de inventario** = cuántos días duraría lo que tienes al ritmo actual de ventas. Si tienes 30 latas de chiles y vendes 1 al día, tienes **30 días** de inventario; si tienes 48 refrescos y vendes 20 al día, tienes **2.4 días**.

## Productos de tráfico y productos de margen
- **De tráfico**: atraen clientes, rotan mucho, margen bajo (refresco, tortillas, leche, huevo, cigarros, recargas).
- **De margen**: se venden menos pero dejan más por pieza (artículos de limpieza, dulces sueltos, productos para fiestas, comida preparada).

Una tienda sana necesita **ambos**: los de tráfico traen al cliente; los de margen hacen la ganancia del ticket.`,
      dentro: `Las tiendas de descuento como Neto y 3B se basan en la rotación: pocas opciones, compras enormes, inventario que se vende en pocos días {secundaria}. Costco hace algo parecido con su surtido corto. En cambio, una tienda gourmet vive del margen alto. La tiendita está en medio y debe equilibrar ambos tipos.`,
      ej: { tit: "Doña Lupe compara dos anaqueles", txt: `- Anaquel de **botanas**: $3,000 invertidos, rota cada 6 días → 5 veces al mes con 25 % de margen sobre precio. Utilidad aprox.: 3,000 × 5 × 0.25 ÷ 0.75 = **$5,000** al mes.
- Anaquel de **artículos de fiesta**: $3,000 invertidos, rota cada 60 días → 0.5 veces al mes con 40 %. Utilidad aprox.: 3,000 × 0.5 × 0.40 ÷ 0.60 = **$1,000** al mes.

Mismo dinero invertido, cinco veces menos ganancia. (Lo calcularás formalmente con la rotación en M14 y la calculadora C8.)` },
      herr: "C8",
      vida: "Busca en tu tienda los productos con polvo: esos son tus productos de baja rotación. Anota cuánto dinero hay ahí y decide cuáles ya no vuelves a comprar.",
      err: ["Elegir productos solo por su margen.", "Quitar productos de tráfico porque «dejan poco»: el cliente se va a otra tienda.", "Comprar mucho de un producto lento porque estaba en oferta."],
      ejer: [["Producto A: utilidad $2 por pieza, vende 300 al mes. Producto B: utilidad $15, vende 20 al mes. ¿Cuál deja más?", "A: $600; B: $300. Deja más el A."], ["Tienes 60 piezas de un producto y vendes 4 al día. ¿Cuántos días de inventario tienes?", "60 ÷ 4 = 15 días."]],
      quiz: qz([
        ["om", "¿Qué es la rotación?", ["Cuántas veces se vende y repone un producto en un periodo", "El movimiento de los anaqueles", "El cambio de turno", "Un impuesto"], 0, "Mide la velocidad de venta."],
        ["num", "Utilidad de $3 por pieza y 250 piezas al mes. ¿Utilidad del mes?", 750, "$", "3 × 250 = $750."],
        ["vf", "Un producto de margen bajo nunca puede dejar más que uno de margen alto.", false, "Si rota mucho más, puede dejar mucho más."],
        ["num", "Tienes 90 latas y vendes 3 al día. ¿Días de inventario?", 30, "días", "90 ÷ 3 = 30."],
        ["om", "¿Cuál es un producto de tráfico típico?", ["Tortillas", "Adornos de fiesta", "Veladoras decoradas", "Juguetes"], 0, "Atrae clientes todos los días."]
      ]),
      res: ["La rotación mide qué tan rápido se vende un producto.", "Utilidad del periodo = utilidad por pieza × piezas vendidas.", "Lo que no se vende es dinero detenido.", "Los productos de tráfico atraen; los de margen hacen ganancia.", "Una tienda sana equilibra ambos."]
    },
    {
      id: "2-5", t: "Ingresos por servicios: recargas, pagos y corresponsalía", d: "Comisiones pequeñas que atraen clientes… y sus riesgos.", min: 30,
      preg: "¿Te conviene cobrar recibos de luz si la comisión es de unos cuantos pesos?",
      obj: ["Identificar los servicios que puede ofrecer una tienda.", "Calcular lo que realmente dejan.", "Reconocer los riesgos de manejar dinero de terceros."],
      txt: `Muchas tiendas venden **servicios** además de mercancía:

| Servicio | Cómo gana la tienda | Riesgo principal |
|---|---|---|
| **Recargas de celular** | Un porcentaje pequeño de cada recarga | Margen muy bajo; saldo prepagado inmovilizado |
| **Pago de servicios** (luz, agua, gas, TV, internet) | Comisión por operación | Errores de captura; dinero de terceros en tu caja |
| **Corresponsalía bancaria** (depósitos y retiros a nombre de un banco) | Comisión por operación | Efectivo alto en caja; asaltos; requisitos del banco |
| **Venta de tarjetas de regalo o boletos** | Comisión | Fraudes con códigos |
| **Envío y cobro de paquetes** | Comisión por paquete | Espacio y responsabilidad por paquetes |

## Lo que dejan de verdad
Las comisiones son pequeñas por operación. Lo valioso es que **atraen clientes**: quien viene a pagar la luz suele llevarse algo. Si el 30 % de los que vienen a pagar compran un refresco y una botana, el servicio vale más por esas ventas que por su comisión.

## Los riesgos
- **Dinero que no es tuyo**: el cobro de un recibo es dinero del banco o de la empresa de luz. Debe separarse en el arqueo (M4) y depositarse a tiempo.
- **Saldo prepagado**: para vender recargas compras saldo por adelantado; es capital detenido.
- **Efectivo y seguridad**: con corresponsalías puede haber mucho efectivo en la caja: hay que hacer **retiros parciales** (lección 4.5).
- **Errores**: una recarga al número equivocado casi nunca se recupera.

## El caso OXXO
Las cadenas de conveniencia hicieron de los servicios una fuente de clientes. OXXO cobra comisiones por depósitos y pagos a nombre de terceros; en 2026 la prensa explicó cómo se aplican esas comisiones al cliente {secundaria}. Para una tiendita, los servicios son una forma de competir con esa costumbre del cliente.`,
      dentro: `Los grandes servicios de pago se apoyan en redes de miles de comercios. Para la empresa de servicios, cada tienda es una sucursal sin costo de local. Para el tendero, la pregunta clave es: ¿el servicio me trae clientes que compran otras cosas, o solo me da trabajo y riesgo?`,
      ej: { tit: "¿Vale la pena el cobro de servicios?", txt: `Doña Lupe cobra 300 recibos al mes con una comisión neta de **$3** cada uno = $900.
Además, 1 de cada 3 clientes que pagan compra en promedio $45 con margen de 22 %: 100 × 45 × 0.22 = **$990**.
Total aproximado: **$1,890 al mes** por un servicio que «dejaba solo $3 por recibo».` },
      sim: "S1",
      vida: "Durante dos semanas anota, de cada cliente que viene a pagar un servicio, si compró algo más. Así sabrás cuánto vale realmente el servicio para tu tienda.",
      err: ["Mezclar el dinero de los servicios con el de las ventas en el arqueo.", "Tener demasiado efectivo en caja por las corresponsalías.", "Comprar más saldo de recargas del que se vende en una semana."],
      ejer: [["Cobras 200 servicios al mes a $2.50 de comisión. ¿Cuánto ganas en comisiones?", "200 × 2.50 = $500."], ["¿Por qué el dinero de un recibo cobrado no es venta de la tienda?", "Porque es dinero de la empresa del servicio: la tienda solo gana la comisión y debe entregarlo."]],
      quiz: qz([
        ["om", "¿Cuál es el mayor valor de los servicios para una tiendita?", ["Su comisión alta", "Que atraen clientes que compran otras cosas", "Que no tienen riesgo", "Que no requieren arqueo"], 1, "La comisión es pequeña; el tráfico es lo valioso."],
        ["vf", "El dinero cobrado por un recibo de luz es venta de la tienda.", false, "Es dinero de terceros; solo la comisión es ingreso."],
        ["om", "¿Qué riesgo tiene la corresponsalía bancaria?", ["Mucho efectivo en caja", "Ninguno", "Que suba el IEPS", "Que baje la rotación"], 0, "Más efectivo, más riesgo de asalto."],
        ["vf", "Para vender recargas se compra saldo por adelantado.", true, "Es capital detenido."],
        ["num", "150 recibos a $3 de comisión. ¿Ingreso por comisiones?", 450, "$", "150 × 3 = $450."]
      ]),
      res: ["Recargas, pagos y corresponsalías dejan comisiones pequeñas.", "Su valor real está en los clientes que atraen.", "El dinero de terceros se separa en el arqueo.", "Más efectivo en caja exige retiros parciales.", "Mide si quienes vienen a pagar también compran."]
    },
    {
      id: "2-6", t: "El poder del proveedor: comodatos, exhibidores y bonificaciones", d: "Lo que los fabricantes te dan, y lo que te piden a cambio.", min: 30,
      preg: "El refrigerador de refrescos de tu tienda, ¿es tuyo?",
      obj: ["Explicar qué es un comodato y sus condiciones habituales.", "Identificar apoyos de los fabricantes y sus contrapartes.", "Negociar con información."],
      txt: `Los grandes fabricantes (refrescos, cerveza, pan, botanas, lácteos) necesitan a las tiendas y las apoyan con:

| Apoyo | Qué es | Qué suelen pedir a cambio |
|---|---|---|
| **Refrigerador en comodato** | Te prestan el equipo; sigue siendo del fabricante | Llenarlo solo con sus productos; mantenerlo conectado; devolverlo si cierras |
| **Exhibidores y anaqueles** | Racks de botanas, pan, dulces | Espacio en un lugar visible |
| **Material de publicidad** | Letreros, lonas, precios impresos | Colocarlos en lugar visible |
| **Bonificaciones y promociones** | Producto gratis por volumen, descuentos por meta | Comprar cierta cantidad |
| **Crédito del preventa** | Pagar días después | Cumplir pagos |
| **Capacitación y apps** | BEES (Grupo Modelo), Juntos+ (Coca-Cola FEMSA) | Hacer pedidos por la app |

## El comodato
**Comodato** es un contrato en el que alguien te presta un bien **para usarlo gratis**, con la obligación de devolverlo. El refrigerador **no es tuyo**: si cierras la tienda o cambias de proveedor, se lo llevan. Lee lo que firmas: algunos acuerdos piden un volumen mínimo de compra o la exclusividad del refrigerador.

## Las apps de los fabricantes
- **BEES**: Grupo Modelo gestiona por ahí el 96 % de los pedidos de su canal tradicional {secundaria}.
- **Juntos+**: plataforma de Coca-Cola FEMSA; cerca del 17 % de sus ventas pasan por ella {secundaria}.

Te permiten pedir sin esperar al preventa, ver promociones y ganar puntos. También te dan **datos**: el fabricante sabe lo que compras y te sugiere qué pedir. Úsalas, pero **decide tú** cuánto pedir con tus números (M15).

## Negociar con información
Si sabes cuánto vendes de cada marca, puedes pedir más espacio, mejores promociones o un segundo refrigerador. El fabricante negocia con datos; tú también deberías.`,
      dentro: `Coca-Cola FEMSA desarrolló una herramienta con inteligencia artificial, Juntos+ Advisor, para que sus vendedores den recomendaciones a cada tienda {secundaria}. Grupo Modelo usa la información de BEES para recomendaciones personalizadas {secundaria}. Del otro lado del mostrador hay mucha información sobre tu tienda: conviene que tú también tengas la tuya.`,
      ej: { tit: "Doña Lupe negocia un segundo refrigerador", txt: `Doña Lupe revisa su punto de venta: vende **38 cajas** de refresco al mes y en tardes calurosas se queda sin producto frío. Le muestra al vendedor sus números y que pierde unas 4 cajas de venta a la semana. Consigue un segundo refrigerador en comodato con la condición de mantenerlo surtido. Antes de firmar, revisa: ¿quién paga la luz? (ella), ¿hay mínimo de compra? (no), ¿se lo pueden llevar sin aviso? (con 30 días de aviso).` },
      vida: "Junta todos los contratos y vales de comodato que hayas firmado. Anota de cada equipo: de quién es, qué condiciones tiene y qué pasa si se descompone.",
      err: ["Creer que el refrigerador prestado es propio.", "Llenar el refrigerador del proveedor con otros productos sin permiso: pueden retirarlo.", "Pedir lo que sugiere la app sin revisar tus ventas."],
      ejer: [["¿Qué es un comodato?", "Un préstamo gratuito de uso de un bien, que debe devolverse."], ["Menciona dos preguntas antes de aceptar un refrigerador en comodato.", "¿Hay mínimo de compra o exclusividad? ¿Qué pasa si cierro o si se descompone?"]],
      quiz: qz([
        ["vf", "Un refrigerador en comodato pasa a ser propiedad de la tienda.", false, "Sigue siendo del fabricante."],
        ["om", "¿Qué app de pedidos usa Grupo Modelo con los tenderos?", ["BEES", "Juntos+", "Modelorama Now", "SICAR"], 0, "Juntos+ es de Coca-Cola FEMSA."],
        ["om", "¿Qué suele pedir el fabricante a cambio del refrigerador?", ["Llenarlo con sus productos", "Pagar el IVA del equipo", "Cerrar los domingos", "Nada nunca"], 0, "Es la condición más común."],
        ["vf", "Con tus propios datos de ventas puedes negociar mejor con el proveedor.", true, "El fabricante negocia con datos; tú también."],
        ["vf", "Siempre conviene pedir exactamente lo que sugiere la app del proveedor.", false, "Revisa tus ventas y tu punto de reorden."]
      ]),
      res: ["Los fabricantes apoyan con equipo, exhibidores, crédito y promociones.", "El comodato es un préstamo: el equipo no es tuyo.", "Lee las condiciones: exclusividad, mínimos, devolución.", "Las apps (BEES, Juntos+) facilitan pedidos y dan datos al proveedor.", "Negocia con tus propios números."]
    },
    {
      id: "2-7", t: "Por qué cierran las tienditas", d: "Inflación, impuestos, inseguridad y competencia: lo que dicen las encuestas de 2026.", min: 30,
      preg: "Si una tienda cierra, ¿la culpa es de la competencia o de la administración?",
      obj: ["Conocer las principales causas de cierre según encuestas recientes.", "Distinguir causas externas de causas internas.", "Identificar qué se puede controlar desde la administración."],
      txt: `## Lo que reportan los tenderos (2025–2026)
| Presión | Qué dicen las fuentes | Estado |
|---|---|---|
| **Impuestos a refrescos y cigarros** | El IEPS subió en 2026; ANPEC advirtió que 60 mil tienditas estaban en riesgo y que algunas ventas cayeron hasta 15 % | {secundaria} |
| **Inflación y luz** | Nueve de cada diez pequeños comerciantes subieron precios en el primer semestre de 2026 | {secundaria} |
| **Inseguridad y extorsión** | Aparecen entre las principales amenazas en la encuesta «Pulso de la tienda de barrio 2026» | {secundaria} |
| **Percepción de riesgo** | 77.5 % de los tenderos ve su negocio en peligro (más de 3,500 tiendas encuestadas) | {secundaria} |
| **Competencia** | Crecen las tiendas de descuento (3B, Neto, Bara) y la proximidad de las cadenas (Supercito) | {secundaria} |

Fuentes: [Publimetro, 2025](https://www.publimetro.com.mx/noticias/2025/10/17/ieps-ahoga-al-comercio-formal-caen-ventas-15-por-ciento-y-60-mil-tienditas-estan-en-peligro/), [Infobae, 2026](https://www.infobae.com/mexico/2026/08/06/inseguridad-e-inflacion-le-pegan-a-las-tiendas-de-la-esquina-anpec/), [El Imparcial, 2026](https://www.elimparcial.com/dinero/2026/08/05/la-inseguridad-y-la-inflacion-golpean-con-fuerza-a-la-tiendita-de-barrio-en-mexico-durante-2026-donde-el-alza-en-los-recibos-de-luz-y-la-extorsion-amenazan-con-el-cierre-al-77-de-estos-negocios/).

?> No existe una cifra oficial de cuántas tienditas cerraron en 2026. Las cifras de «riesgo» son percepciones de encuestas, no conteos de cierres.

## Causas externas y causas internas
| Externas (no las controlas) | Internas (sí las controlas) |
|---|---|
| Impuestos, inflación, tarifas de luz | Precios mal calculados (no actualizarlos cuando sube el costo) |
| Inseguridad de la zona | Falta de reglas de caja y de seguridad |
| Llegada de una cadena | Surtido incompleto: el cliente no encuentra lo básico |
| Crisis económica | Mezclar el dinero de la casa con el de la tienda |
| | Merma sin medir, fiado sin control, inventario dormido |

Casi siempre se juntan las dos: una presión externa **revela** los problemas internos. Una tienda con precios actualizados, merma baja y dinero separado aguanta mucho mejor la llegada de un OXXO o una subida de impuestos.

## Señales de alarma
1. Cada mes cuesta más surtir lo mismo.
2. Hay que pedir prestado para pagar a proveedores.
3. La caja no cuadra seguido.
4. Faltan productos básicos y sobran otros con polvo.
5. El dueño no sabe cuánto gana.`,
      dentro: `Las cadenas también cierran tiendas: FEMSA reportó un cierre neto de 158 ubicaciones OXXO en México en 2025 {secundaria} y Soriana cerró y achicó tiendas en 2026 {secundaria}. La diferencia es que las cadenas **miden** cada tienda y cierran a tiempo las que no funcionan, antes de perder todo. El tendero independiente suele darse cuenta demasiado tarde.`,
      ej: { tit: "La tienda de Don Beto (ficticia)", txt: `Don Beto culpa al OXXO que abrió enfrente. Al revisar sus números se descubre que: no subió precios en 8 meses mientras sus costos subieron 9 %; fía $18,000 que no cobra; y tiene $12,000 en productos que no se venden. El OXXO le quitó clientes de la noche, pero **los tres problemas internos** le quitaban más dinero que la competencia.` },
      vida: "Revisa las cinco señales de alarma. Si tienes dos o más, prioriza los módulos M4, M5, M7 y M17 antes que cualquier otra cosa.",
      err: ["Culpar solo a factores externos.", "Esperar a que «mejore la economía» sin cambiar nada.", "Ignorar las señales de alarma hasta que no alcanza para surtir."],
      ejer: [["Menciona dos causas internas de cierre que se pueden controlar.", "Precios desactualizados y fiado sin control (también: surtido incompleto, dinero mezclado, merma sin medir)."]],
      quiz: qz([
        ["vf", "Las cifras de tienditas «en riesgo» son conteos oficiales de cierres.", false, "Son percepciones de encuestas."],
        ["om", "¿Qué impuesto subió en 2026 y afectó a refrescos y cigarros?", ["IVA", "IEPS", "ISR", "Predial"], 1, "El impuesto especial sobre producción y servicios."],
        ["om", "¿Cuál es una causa interna de cierre?", ["Inflación", "No actualizar precios", "Llegada de una cadena", "Tarifas de luz"], 1, "Se controla desde la administración."],
        ["vf", "Las cadenas grandes nunca cierran tiendas.", false, "OXXO y Soriana cerraron tiendas recientemente."],
        ["om", "¿Cuál es una señal de alarma?", ["La caja cuadra todos los días", "Hay que pedir prestado para pagar proveedores", "Hay precios visibles", "Hay buen surtido"], 1, "Indica falta de efectivo."]
      ]),
      res: ["Impuestos, inflación, inseguridad y competencia presionan a las tienditas.", "No hay cifra oficial de cierres en 2026; hay encuestas de percepción.", "Las presiones externas revelan problemas internos.", "Precios, fiado, merma y dinero mezclado se controlan.", "Atiende las señales de alarma a tiempo."]
    },
    {
      id: "2-8", t: "Caso: un día de ventas de Doña Lupe", d: "Juntar todo lo del módulo en un día real de la tienda.", min: 35,
      preg: "Si al final del día tienes $5,400 en la caja, ¿cuánto ganaste?",
      obj: ["Aplicar la fórmula clientes × ticket × margen a un día.", "Separar ventas, servicios y fondo de caja.", "Calcular la utilidad bruta y la parte del día que cubre los gastos fijos."],
      txt: `Vamos a seguir un martes normal en Abarrotes Doña Lupe y sacar sus números.

## Los datos del día
| Dato | Valor |
|---|---|
| Fondo de caja al abrir | $800 |
| Tickets de mercancía | 94 |
| Ventas de mercancía | $7,238 |
| Cobros de servicios (dinero de terceros) | $3,150 por 21 recibos |
| Comisión por servicios | $63 (21 × $3) |
| Recargas vendidas | $1,200 (comisión 6 % ya incluida en el saldo) |
| Pago al repartidor de pan (de la caja) | $1,350 |
| Ventas con tarjeta | $1,040 |

## Paso 1: ticket promedio
$7,238 ÷ 94 = **$77.00**.

## Paso 2: utilidad bruta de la mercancía
Con margen promedio de 22 %: 7,238 × 0.22 = **$1,592**.

## Paso 3: ¿cuánto efectivo debería haber?
Efectivo esperado = fondo + ventas en efectivo + cobros de servicios + recargas − pagos hechos de la caja
= 800 + (7,238 − 1,040) + 3,150 + 1,200 − 1,350 = **$9,998**.

De esos $9,998: $800 son el fondo de mañana, $3,150 son de la empresa de servicios y $1,200 reponen el saldo de recargas. **No son ganancia.**

## Paso 4: ¿cubrió los gastos del día?
Los gastos fijos del mes son $28,100 → por día: 28,100 ÷ 30 = **$937**. La utilidad bruta del día ($1,592 + $63 de comisiones + $72 de recargas ≈ $1,727) cubre los gastos fijos del día y deja **≈ $790** de utilidad neta.

## La lección
Si Doña Lupe hubiera mirado solo la caja ($9,998 en efectivo), habría pensado que ganó casi $10,000. Ganó cerca de $790. Ese es el centro de todo el curso: **separar** lo que es venta, lo que es de otros y lo que es ganancia.`,
      dentro: `En las cadenas, el corte de caja separa automáticamente cada tipo de ingreso: ventas por forma de pago, servicios, recargas, retiros y depósitos. El líder de tienda no «ve» un solo número en la caja: ve un reporte con cada concepto. En el simulador S1 harás este mismo ejercicio con una tienda ficticia.`,
      ej: { tit: "Resumen del día", txt: `| Concepto | Monto |
|---|---|
| Ventas de mercancía | $7,238 |
| Utilidad bruta de mercancía (22 %) | $1,592 |
| Comisiones de servicios y recargas | $135 |
| Gastos fijos del día | −$937 |
| **Utilidad neta aproximada del día** | **≈ $790** |` },
      sim: "S1", herr: "C15",
      vida: "Haz este mismo ejercicio con tu tienda un día de esta semana. Te tomará 20 minutos y te dará una idea más real que mirar la caja.",
      err: ["Contar el dinero de servicios como venta.", "Olvidar que el fondo de caja no es ganancia.", "No restar los pagos a proveedores hechos con dinero de la caja."],
      ejer: [["Con 80 tickets y $6,400 de ventas, ¿cuál es el ticket promedio?", "6,400 ÷ 80 = $80."], ["Fondo $500, ventas en efectivo $4,000, cobros de servicios $1,000, pago a proveedor $600. ¿Efectivo esperado?", "500 + 4,000 + 1,000 − 600 = $4,900."]],
      quiz: qz([
        ["num", "Ventas de $9,000 en 100 tickets. ¿Ticket promedio?", 90, "$", "9,000 ÷ 100 = $90."],
        ["vf", "El dinero de los recibos cobrados forma parte de la utilidad del día.", false, "Es de la empresa de servicios."],
        ["num", "Ventas de mercancía $5,000 con margen de 20 %. ¿Utilidad bruta?", 1000, "$", "5,000 × 0.20 = $1,000."],
        ["num", "Gastos fijos de $30,000 al mes. ¿Cuánto toca cubrir por día (30 días)?", 1000, "$", "30,000 ÷ 30 = $1,000."],
        ["om", "¿Qué parte del efectivo de la caja es ganancia?", ["Todo", "Solo la utilidad después de restar costo, gastos y dinero de terceros", "Nada nunca", "El fondo de caja"], 1, "Hay que separar."]
      ]),
      res: ["El ticket promedio = ventas ÷ tickets.", "La utilidad bruta del día = ventas × margen.", "Fondo, servicios y recargas no son ganancia.", "Divide los gastos fijos del mes entre los días para saber cuánto cubrir por día.", "La caja llena no dice cuánto ganaste."]
    }
  ]
});
