// M6. Estado de resultados y punto de equilibrio
registrarModulo({
  id: "m6", n: 6, nivel: 2, titulo: "Estado de resultados y punto de equilibrio", quizMin: 25, quizN: 20,
  objetivo: "Armar el estado de resultados mensual de una tienda, calcular márgenes bruto y neto, encontrar el punto de equilibrio en pesos y en clientes, medir la utilidad por categoría, comparar periodos y leer un informe de una cadena en versión sencilla.",
  clave: "estado de resultados perdidas y ganancias margen bruto margen neto punto de equilibrio utilidad por categoria comparar meses informe anual femsa soriana",
  actividades: ["Arma tu estado de resultados del último mes con el [formato](#/formatos/estado-resultados).", "Calcula tu punto de equilibrio con [C6](#/herramienta/C6) y escríbelo en grande junto a la caja como meta diaria."],
  sims: ["S15"], herr: ["C6", "C1"], gen: ["equilibrio", "margen"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "Punto de equilibrio en ventas = …", ["gastos fijos ÷ margen bruto", "ventas × margen", "gastos fijos × 2", "ventas − compras"], 0, "Las ventas que cubren exactamente los gastos fijos."],
    ["vf", "Si vendes más que tu punto de equilibrio, la tienda tiene utilidad.", true, "Antes de impuestos."],
    ["om", "El estado de resultados también se llama…", ["Balance general", "Estado de pérdidas y ganancias", "Flujo de efectivo", "Arqueo"], 1, "Muestra si se ganó o se perdió en un periodo."]
  ]),
  lecciones: [
    {
      id: "6-1", e: true, t: "Estado de resultados de una tienda", d: "El reporte que dice si ganaste o perdiste en el mes.", min: 40,
      preg: "Si un banco te pide «tu estado de resultados», ¿qué le entregas?",
      obj: ["Armar un estado de resultados mensual.", "Ubicar cada concepto en su renglón.", "Interpretar el resultado."],
      txt: `El **estado de resultados** (o de pérdidas y ganancias) resume en una hoja los ingresos, costos y gastos de un periodo, y muestra la **utilidad** o **pérdida**.

## La estructura
| Renglón | Cálculo |
|---|---|
| **Ventas netas** | Ventas − devoluciones − descuentos |
| − Costo de lo vendido | Lo que costó la mercancía vendida (lección 2.2) |
| **= Utilidad bruta** | |
| + Otros ingresos de operación | Comisiones por servicios y recargas |
| − Gastos de operación | Sueldos (incluido el del dueño), renta, luz, agua, internet, comisiones bancarias, mantenimiento, depreciación |
| **= Utilidad de operación** | |
| − Gastos financieros | Intereses de préstamos |
| **= Utilidad antes de impuestos** | |
| − Impuestos (ISR) | Según tu régimen (M9) |
| **= Utilidad neta** | |

## De dónde salen los datos
- Ventas: cortes Z o libro diario (M4, M5).
- Costo de lo vendido: punto de venta o inventarios (inicial + compras − final).
- Gastos: libro diario por categoría (lección 5.2).

## Qué NO va en el estado de resultados
- **Retiros del dueño** (no son gasto; el sueldo sí).
- **Compras de equipo** (van como depreciación mensual).
- **Pagos de capital de un préstamo** (solo los intereses son gasto).
- **Dinero de servicios cobrados** a nombre de terceros (solo la comisión).

## Cómo leerlo
- ¿La utilidad bruta cubre los gastos? Si no, hay pérdida de operación.
- ¿Qué gasto es el más grande respecto a las ventas?
- ¿Cómo se compara con el mes anterior y con el mismo mes del año pasado? (lección 6.5)`,
      dentro: `Las empresas que cotizan en la Bolsa Mexicana de Valores (como FEMSA, Soriana o Chedraui) publican su estado de resultados cada trimestre. Tiene más renglones, pero la lógica es la misma: ventas, costo, utilidad bruta, gastos, utilidad de operación, financieros, impuestos y utilidad neta. En la lección 6.6 leerás uno en versión sencilla.`,
      ej: { tit: "Estado de resultados de Abarrotes Doña Lupe, marzo", txt: `| Concepto | Monto | % de ventas |
|---|---|---|
| Ventas netas | $210,600 | 100 % |
| Costo de lo vendido | $164,268 | 78.0 % |
| **Utilidad bruta** | **$46,332** | 22.0 % |
| Comisiones de servicios | $1,890 | 0.9 % |
| Sueldo de Doña Lupe | $13,000 | 6.2 % |
| Sueldo de Toño | $6,000 | 2.8 % |
| Renta (valor de la cochera) | $5,000 | 2.4 % |
| Luz, agua, gas, internet | $4,300 | 2.0 % |
| Comisiones de terminal | $1,100 | 0.5 % |
| Mantenimiento y bolsas | $1,500 | 0.7 % |
| Depreciación | $800 | 0.4 % |
| **Utilidad de operación** | **$16,522** | 7.8 % |
| ISR (RESICO 2026: 2.5 % porque cobró más de $208,333.33 en el mes) | $5,265 | 2.5 % |
| **Utilidad neta** | **$11,257** | 5.3 % |

En RESICO el ISR se calcula sobre lo cobrado, no sobre la utilidad (M9). Para simplificar, el ejemplo supone que todas las ventas cuentan como ingreso sin IVA.` },
      herr: "C6",
      vida: "Arma tu estado de resultados del mes pasado aunque tengas que estimar algunos datos. El segundo mes ya será más exacto.",
      err: ["Poner los retiros del dueño como gasto.", "Poner la compra de un refrigerador completa en un mes.", "Olvidar las comisiones de servicios como ingreso."],
      ejer: [["Ventas $120,000, costo $93,600, gastos $18,000. ¿Utilidad de operación?", "Bruta $26,400 − 18,000 = $8,400."], ["¿Dónde va el pago de intereses de un préstamo?", "En gastos financieros, después de la utilidad de operación."]],
      quiz: qz([
        ["om", "¿Qué renglón va primero?", ["Utilidad neta", "Ventas netas", "Impuestos", "Gastos financieros"], 1, "Se parte de las ventas."],
        ["vf", "Los retiros del dueño son gastos de operación.", false, "El sueldo sí; los retiros extra no."],
        ["num", "Ventas $80,000 y utilidad bruta $18,400. ¿Margen bruto en %?", 23, "%", "18,400 ÷ 80,000 = 23 %."],
        ["om", "Un refrigerador comprado este mes se registra como…", ["Gasto total del mes", "Depreciación mensual", "Venta", "Retiro"], 1, "Se reparte en su vida útil."],
        ["vf", "Las empresas que cotizan en bolsa publican su estado de resultados.", true, "Cada trimestre."]
      ]),
      res: ["El estado de resultados muestra si se ganó o se perdió.", "Ventas − costo = utilidad bruta; − gastos = utilidad de operación.", "Los datos salen de cortes, inventarios y libro diario.", "Retiros, equipo y capital de préstamos no son gastos del mes.", "Compáralo mes con mes."]
    },
    {
      id: "6-2", t: "Margen bruto y margen neto", d: "Los dos porcentajes que resumen la salud de la tienda.", min: 30,
      preg: "Dos tiendas venden lo mismo. Una tiene margen bruto de 25 % y la otra de 18 %. ¿Cuál gana más?",
      obj: ["Calcular el margen bruto y el margen neto.", "Interpretar márgenes típicos de una tienda.", "Identificar qué baja cada margen."],
      txt: `## Las fórmulas
- **Margen bruto** = utilidad bruta ÷ ventas × 100
- **Margen de operación** = utilidad de operación ÷ ventas × 100
- **Margen neto** = utilidad neta ÷ ventas × 100

## ¿Qué es un buen margen?
No hay un número único: depende del formato y de la mezcla de productos. Algunas referencias:
- ANPEC ha mencionado que el margen de ganancia del tendero ronda el **20 %** {secundaria}; blogs comerciales hablan de 10 % a 25 % {nv}.
- Productos de tráfico (refresco, cigarros, leche, recargas) tienen margen bajo; botanas, dulces, limpieza y preparados, más alto.
- Las cadenas de descuento operan con márgenes bajos y mucho volumen; los clubes de precio, con márgenes muy bajos más la membresía.

La mejor referencia es **tu propia tienda mes a mes**.

## Qué baja el margen bruto
| Causa | Ejemplo |
|---|---|
| Comprar caro | No comparar proveedores |
| Precios desactualizados | Subió el costo y el precio no |
| Merma | Caducados, robo, errores |
| Mezcla de ventas | Vender más productos de margen bajo |
| Promociones sin control | Descuentos que no se recuperan |

## Qué baja el margen neto (además)
- Gastos fijos altos para el nivel de ventas.
- Comisiones bancarias y de terminal.
- Intereses de préstamos caros.

## Puntos de margen
Un **punto porcentual** de margen bruto vale mucho: en una tienda que vende $200,000 al mes, pasar de 22 % a 23 % son **$2,000 más al mes**, $24,000 al año, sin vender un peso más.`,
      dentro: `En los informes de las cadenas, una mejora de pocas décimas en el margen se celebra o se explica con detalle, porque multiplicada por miles de millones en ventas es enorme. Soriana, por ejemplo, reportó en 2026 menores ventas pero mejor utilidad {secundaria}: el margen importa más que el volumen.`,
      ej: { tit: "Dos tiendas iguales en ventas", txt: `| | Tienda A | Tienda B |
|---|---|---|
| Ventas | $200,000 | $200,000 |
| Margen bruto | 25 % = $50,000 | 18 % = $36,000 |
| Gastos | $30,000 | $30,000 |
| Utilidad de operación | **$20,000** | **$6,000** |

Con las mismas ventas y los mismos gastos, la tienda A gana más del triple.` },
      herr: "C1",
      vida: "Calcula tu margen bruto de los últimos tres meses. Si baja, revisa primero precios desactualizados y merma.",
      err: ["Comparar tu margen con un número de internet sin contexto.", "Ignorar la mezcla de productos.", "Pensar que un punto de margen es poco."],
      ejer: [["Ventas $150,000, utilidad bruta $33,000, utilidad neta $9,000. Calcula los márgenes.", "Bruto 22 %; neto 6 %."], ["¿Cuánto ganas al año si subes un punto el margen en una tienda que vende $150,000 al mes?", "1,500 × 12 = $18,000."]],
      quiz: qz([
        ["num", "Ventas $100,000 y utilidad neta $7,000. ¿Margen neto en %?", 7, "%", "7,000 ÷ 100,000."],
        ["om", "¿Qué baja el margen bruto?", ["Precios desactualizados", "Pagar la renta", "Pagar el sueldo", "El fondo de emergencia"], 0, "Si sube el costo y no el precio."],
        ["vf", "Un punto de margen en una tienda que vende $300,000 al mes vale $3,000 al mes.", true, "1 % de 300,000."],
        ["om", "¿Cuál es la mejor referencia para tu margen?", ["Un blog", "Tu propia tienda mes a mes", "El vecino", "Nada"], 1, "Las cifras generales son solo orientación."],
        ["vf", "La mezcla de productos vendidos afecta el margen bruto.", true, "Más productos de margen bajo lo reducen."]
      ]),
      res: ["Margen bruto = utilidad bruta ÷ ventas.", "Margen neto = utilidad neta ÷ ventas.", "No hay un margen único ideal; compárate contigo mismo.", "Compras, precios, merma y mezcla afectan el margen bruto.", "Un punto de margen vale mucho dinero al año."]
    },
    {
      id: "6-3", e: true, t: "Punto de equilibrio en pesos y en clientes", d: "La meta mínima de cada día.", min: 40,
      preg: "¿Cuántos clientes necesitas hoy para no perder dinero?",
      obj: ["Calcular el punto de equilibrio en ventas.", "Convertirlo en clientes por día.", "Usarlo como meta diaria y para decidir gastos nuevos."],
      txt: `El **punto de equilibrio** es el nivel de ventas en el que la utilidad bruta cubre exactamente los gastos fijos: ni ganas ni pierdes.

## La fórmula
**Ventas de equilibrio = gastos fijos ÷ margen bruto**

Si tus gastos fijos son $28,100 y tu margen bruto es 22 %:
28,100 ÷ 0.22 = **$127,727 al mes**.

## En clientes por día
**Clientes por día = ventas de equilibrio ÷ ticket promedio ÷ días abiertos**

Con ticket de $78 y 30 días: 127,727 ÷ 78 ÷ 30 = **55 clientes al día**.

Esa es tu **meta mínima diaria**: con menos de 55 clientes promedio, el mes termina en pérdida.

## Para qué sirve
1. **Meta visible**: escribe en una nota junto a la caja «Meta del día: $4,258 / 55 clientes».
2. **Decidir gastos nuevos**: si quieres contratar a alguien de $9,000 al mes, el equilibrio sube 9,000 ÷ 0.22 = **$40,909 más de ventas al mes**. ¿Las vas a lograr?
3. **Evaluar precios**: si bajas el margen a 20 %, el equilibrio sube a 28,100 ÷ 0.20 = $140,500.
4. **Evaluar una ubicación o una franquicia** (M3 y M28).

## Margen de seguridad
**Margen de seguridad = (ventas reales − ventas de equilibrio) ÷ ventas reales**

Doña Lupe vende $210,600: (210,600 − 127,727) ÷ 210,600 = **39 %**. Sus ventas podrían bajar 39 % antes de entrar en pérdida. Un margen de seguridad bajo (menos de 10–15 %) es una alerta.`,
      dentro: `Las cadenas usan el punto de equilibrio para decidir si abren una tienda: estiman las ventas de la ubicación y las comparan con los gastos fijos del formato. Cuando una tienda queda por debajo de su equilibrio por mucho tiempo, se cierra o se cambia de formato, como hizo Soriana al recortar tiendas y superficie en 2026 {secundaria}.`,
      ej: { tit: "¿Contratar a una segunda persona?", txt: `Doña Lupe quiere contratar a Mari por $9,500 al mes (con prestaciones, M22).
- Equilibrio actual: $127,727.
- Nuevo equilibrio: (28,100 + 9,500) ÷ 0.22 = **$170,909**.
- Ventas actuales: $210,600 → margen de seguridad baja de 39 % a **19 %**.
Si con Mari la tienda abre 2 horas más y vende 10 % más ($231,660), el margen de seguridad sube a 26 %. La decisión depende de si Mari genera ventas adicionales.` },
      herr: "C6", sim: "S15",
      vida: "Calcula tu equilibrio con la calculadora C6 y pon la meta diaria (pesos y clientes) en un lugar visible para todos los que atienden.",
      err: ["Calcular el equilibrio sin tu sueldo.", "Usar el margen de un producto en lugar del margen promedio.", "Contratar o rentar más sin recalcular el equilibrio."],
      ejer: [["Gastos fijos $36,000, margen 24 %. ¿Ventas de equilibrio?", "36,000 ÷ 0.24 = $150,000."], ["Con ticket de $100 y 30 días, ¿cuántos clientes al día?", "150,000 ÷ 100 ÷ 30 = 50 clientes."]],
      quiz: qz([
        ["num", "Gastos fijos $25,000 y margen 20 %. ¿Ventas de equilibrio?", 125000, "$", "25,000 ÷ 0.20."],
        ["num", "Equilibrio $90,000, ticket $75, 30 días. ¿Clientes al día?", 40, "clientes", "90,000 ÷ 75 ÷ 30."],
        ["vf", "Si contratas a alguien, tu punto de equilibrio sube.", true, "Aumentan los gastos fijos."],
        ["om", "Si bajas el margen bruto, el punto de equilibrio…", ["baja", "sube", "no cambia", "desaparece"], 1, "Necesitas vender más para cubrir los mismos gastos."],
        ["num", "Ventas $200,000 y equilibrio $150,000. ¿Margen de seguridad en %?", 25, "%", "(200,000 − 150,000) ÷ 200,000."]
      ]),
      res: ["Equilibrio = gastos fijos ÷ margen bruto.", "Conviértelo a clientes por día con el ticket promedio.", "Úsalo como meta diaria visible.", "Recalcúlalo antes de cualquier gasto fijo nuevo.", "El margen de seguridad muestra cuánto pueden bajar las ventas."]
    },
    {
      id: "6-4", t: "Utilidad por categoría", d: "Qué partes de la tienda ganan y cuáles solo ocupan espacio.", min: 35,
      preg: "¿Qué categoría de tu tienda deja más dinero: refrescos, botanas o limpieza?",
      obj: ["Calcular ventas, margen y utilidad por categoría.", "Comparar categorías por utilidad y por espacio.", "Tomar decisiones de surtido con esos datos."],
      txt: `El margen promedio esconde diferencias enormes entre categorías. Analizarlas por separado muestra dónde está la ganancia.

## La tabla de categorías
| Categoría | Ventas | Margen | Utilidad bruta | % de la utilidad |
|---|---|---|---|---|
| Refrescos y aguas | $52,000 | 16 % | $8,320 | 18 % |
| Cerveza | $28,000 | 14 % | $3,920 | 8 % |
| Botanas y dulces | $26,000 | 28 % | $7,280 | 16 % |
| Lácteos y huevo | $24,000 | 15 % | $3,600 | 8 % |
| Abarrotes básicos | $30,000 | 20 % | $6,000 | 13 % |
| Pan y tortilla | $18,000 | 18 % | $3,240 | 7 % |
| Limpieza e higiene | $16,000 | 30 % | $4,800 | 10 % |
| Cigarros | $10,600 | 8 % | $848 | 2 % |
| Carnes frías y quesos | $6,000 | 35 % | $2,100 | 5 % |
| Otros | $0 | | | |

(Márgenes de ejemplo para la tienda ficticia; los tuyos dependen de tus costos y precios {nv}.)

## Qué buscar
1. **Categorías de tráfico** (refrescos, lácteos, cigarros, pan): margen bajo pero traen clientes. No se eliminan: se cuidan los precios y el abasto.
2. **Categorías de margen** (botanas, limpieza, carnes frías): ¿tienen buen espacio y ubicación? ¿Se pueden ampliar?
3. **Utilidad por metro de anaquel**: utilidad bruta de la categoría ÷ metros que ocupa. Si limpieza deja $4,800 en 2 metros y cigarros $848 en 0.5 metros, compara por metro.

## Cómo obtener los datos
- Con un punto de venta que tenga **departamentos** o categorías, el reporte sale solo.
- Sin sistema: una semana anota las ventas por categoría en una hoja con columnas, y estima el margen con algunos productos representativos.`,
      dentro: `Los supermercados manejan cada categoría como un pequeño negocio con un responsable («gerente de categoría») que negocia con los proveedores y decide espacio, surtido y precios. La tiendita no necesita un gerente por categoría, pero sí revisar la tabla una vez al trimestre.`,
      ej: { tit: "La decisión de Doña Lupe", txt: `Con la tabla, Doña Lupe ve que limpieza deja 10 % de la utilidad en un rincón poco visible. Mueve limpieza a un anaquel a la vista y amplía de 2 a 3 metros, quitando artículos de fiesta que casi no se vendían. En tres meses las ventas de limpieza suben de $16,000 a $21,000: **$1,500 más** de utilidad bruta al mes.` },
      herr: "C1",
      vida: "Haz la tabla de categorías de tu tienda con datos de una semana. Marca con verde las categorías de margen y con azul las de tráfico.",
      err: ["Eliminar categorías de tráfico porque dejan poco margen.", "Dar el mejor espacio a categorías que casi no dejan.", "Decidir sin datos de ventas por categoría."],
      ejer: [["Una categoría vende $20,000 con margen de 25 %. ¿Utilidad bruta?", "$5,000."], ["Limpieza deja $4,800 en 2 m de anaquel. ¿Utilidad por metro?", "$2,400 por metro al mes."]],
      quiz: qz([
        ["vf", "Conviene eliminar los cigarros porque tienen margen bajo.", false, "Son de tráfico; atraen clientes que compran otras cosas."],
        ["num", "Ventas de $12,000 con margen de 30 %. ¿Utilidad bruta?", 3600, "$", "12,000 × 0.30."],
        ["om", "¿Qué se compara para decidir el espacio de una categoría?", ["El color del empaque", "La utilidad por metro de anaquel", "El nombre del proveedor", "El peso"], 1, "Utilidad ÷ metros."],
        ["om", "¿Cuál suele ser una categoría de margen alto?", ["Refrescos", "Limpieza e higiene", "Cigarros", "Leche"], 1, "Suelen tener mejor margen."],
        ["vf", "Los supermercados manejan cada categoría como un pequeño negocio.", true, "Con un gerente de categoría."]
      ]),
      res: ["El margen promedio esconde diferencias entre categorías.", "Separa categorías de tráfico y de margen.", "Compara la utilidad por metro de anaquel.", "Da buen espacio a las categorías que más dejan.", "Revisa la tabla cada trimestre."]
    },
    {
      id: "6-5", t: "Comparar meses y años", d: "Ver tendencias y no solo un número aislado.", min: 30,
      preg: "Este mes ganaste $14,000. ¿Es bueno o malo?",
      obj: ["Comparar un mes con el anterior y con el mismo mes del año pasado.", "Calcular variaciones en porcentaje.", "Distinguir efectos de temporada de cambios reales."],
      txt: `Un número solo no dice mucho. Para saber si vas bien, **compara**:

## Tres comparaciones
| Comparación | Para qué | Cuidado |
|---|---|---|
| **Contra el mes anterior** | Ver cambios recientes | La temporada puede engañar (diciembre vs. enero) |
| **Contra el mismo mes del año pasado** | Quitar el efecto de la temporada | Considera la inflación |
| **Contra tu meta o presupuesto** | Saber si cumples el plan | La meta debe ser realista |

## La variación en porcentaje
**Variación = (valor nuevo − valor anterior) ÷ valor anterior × 100**

Ventas de marzo $210,600 contra marzo del año pasado $192,000: (210,600 − 192,000) ÷ 192,000 = **+9.7 %**.

## La inflación
Si los precios subieron alrededor de 4 % en el año, una venta que creció 9.7 % creció en realidad unos **5–6 % en volumen**. Si tus ventas crecen menos que la inflación, en realidad estás vendiendo menos productos.

## Qué comparar cada mes
- Ventas, clientes y ticket promedio.
- Margen bruto.
- Gastos por categoría como % de las ventas.
- Utilidad neta.
- Merma (M16).

## Una tabla de 12 meses
Ten una hoja con una columna por mes y una fila por indicador. Con un año completo podrás ver tu estacionalidad (lección 5.5) y decidir mejor.`,
      dentro: `Las cadenas reportan sus «ventas mismas tiendas»: comparan solo las tiendas que ya existían el año anterior, para no confundir el crecimiento por abrir tiendas nuevas con el crecimiento real. Para tu tienda, la idea equivalente es comparar el mismo mes contra el año anterior.`,
      ej: { tit: "El tablero de 12 meses de Doña Lupe (extracto)", txt: `| Indicador | Marzo año pasado | Marzo | Variación |
|---|---|---|---|
| Ventas | $192,000 | $210,600 | +9.7 % |
| Clientes por día | 86 | 90 | +4.7 % |
| Ticket promedio | $74.40 | $78.00 | +4.8 % |
| Margen bruto | 20.5 % | 22.0 % | +1.5 puntos |
| Utilidad de operación | $9,800 | $16,522 | +68.6 % |

La utilidad creció mucho más que las ventas gracias al margen.` },
      herr: "C15",
      vida: "Crea tu tabla de 12 meses aunque solo tengas datos de este mes. Cada mes nuevo llena una columna.",
      err: ["Comparar diciembre con enero y alarmarse.", "Olvidar la inflación al comparar años.", "Comparar solo ventas y no utilidad."],
      ejer: [["Ventas de $150,000 contra $140,000 del año pasado. ¿Variación?", "+7.1 %."], ["Tus ventas crecieron 3 % y la inflación fue 4 %. ¿Vendiste más productos?", "No: en volumen vendiste un poco menos."]],
      quiz: qz([
        ["num", "Antes $100,000, ahora $112,000. ¿Variación en %?", 12, "%", "(112,000 − 100,000) ÷ 100,000."],
        ["om", "¿Qué comparación quita el efecto de la temporada?", ["Contra el mes anterior", "Contra el mismo mes del año pasado", "Contra el vecino", "Ninguna"], 1, "Mismo mes, distinto año."],
        ["vf", "Si las ventas crecen menos que la inflación, se venden menos productos.", true, "El crecimiento es solo de precios."],
        ["om", "¿Qué indicador conviene comparar además de las ventas?", ["La utilidad", "El color de la tienda", "El número de proveedores", "El clima"], 0, "Y el margen, clientes y ticket."],
        ["vf", "Las cadenas comparan «ventas mismas tiendas» para no confundir crecimiento por aperturas.", true, "Es la medida de crecimiento real."]
      ]),
      res: ["Compara contra el mes anterior, el mismo mes del año pasado y tu meta.", "Variación = (nuevo − anterior) ÷ anterior.", "Toma en cuenta la inflación.", "Compara utilidad, margen, clientes y ticket, no solo ventas.", "Ten una tabla de 12 meses."]
    },
    {
      id: "6-6", t: "Cómo leer el informe de Soriana o FEMSA (versión sencilla)", d: "Lo que una tiendita puede aprender de los reportes de las cadenas.", min: 35,
      preg: "¿Para qué te serviría leer el informe de una empresa gigante si tienes una tiendita?",
      obj: ["Ubicar en un informe las ventas, la utilidad y el número de tiendas.", "Interpretar métricas como tiendas por formato y ventas por m².", "Extraer lecciones aplicables a una tienda pequeña."],
      txt: `Las empresas que cotizan en la **Bolsa Mexicana de Valores** publican reportes trimestrales y anuales. No necesitas entender todo: busca lo mismo que en tu estado de resultados.

## Dónde encontrarlos
- **FEMSA** (OXXO, Bara): sitio de relación con inversionistas e informe anual integrado.
- **Soriana** y **Chedraui**: reportes trimestrales en la página de la BMV ([perfil de Chedraui en la BMV](https://www.bmv.com.mx/es/emisoras/perfil/CHDRAUI-5209)).

## Qué buscar
| Dato | Qué te enseña |
|---|---|
| Ingresos (ventas) y su variación | Si la empresa crece |
| Utilidad bruta y margen bruto | Cuánto le queda después del costo |
| Utilidad de operación | Si sus gastos están bajo control |
| Número de tiendas por formato | Hacia dónde crece |
| Aperturas y cierres | Qué formatos funcionan |
| Ventas mismas tiendas | Crecimiento real |

## Lo que dicen los informes recientes
- **FEMSA**: OXXO cerró 2025 con 24,297 tiendas en México y 25,587 en América {oficial}, con un cierre neto de 158 ubicaciones en México {secundaria}.
- **Soriana**: 820 tiendas al cierre de 2025 en cinco formatos {oficial}; en 2026 cerró y achicó tiendas, con menos ventas y más utilidad {secundaria}.
- **Chedraui**: 335 Supercito al cierre de 2025 y la mayor parte de sus aperturas de 2026 en ese formato {oficial}/{secundaria}.

## Lecciones para tu tienda
1. **Ganar más importa más que vender más** (Soriana).
2. **La cercanía es el campo de batalla** (Supercito, OXXO, Bara).
3. **Cerrar a tiempo lo que no funciona** (cierres de OXXO y Soriana).
4. **Medir por formato, por tienda y por metro** (todas).

?> Los informes tienen lenguaje técnico. Si una palabra no la entiendes, búscala en el [glosario](#/glosario).`,
      dentro: `Leer informes de las cadenas también te ayuda a anticipar: si Chedraui anuncia 130 Supercito en un año, es probable que alguno abra en tu ciudad. Si FEMSA impulsa Bara, habrá más competencia de descuento. Información pública y gratuita que pocos tenderos aprovechan.`,
      ej: { tit: "Tres renglones del informe de Soriana, traducidos", txt: `| En el informe | En palabras sencillas |
|---|---|
| «Ventas totales disminuyeron» | Vendieron menos que el año anterior |
| «Margen bruto se expandió» | Ganaron más por cada peso vendido |
| «Optimización de piso de venta» | Achicaron tiendas y cerraron las que no dejaban |` },
      vida: "Busca el último reporte trimestral de la cadena más cercana a tu tienda (OXXO/FEMSA, Soriana o Chedraui) y anota tres datos: número de tiendas, si crecen o cierran, y qué formato impulsan.",
      err: ["Pensar que los informes no sirven para negocios pequeños.", "Confundir ingresos con utilidad en los titulares.", "Mezclar cifras de México con cifras totales de la empresa."],
      ejer: [["¿Cuántas tiendas OXXO había en México al cierre de 2025?", "24,297."], ["¿Qué lección deja Soriana en 2026?", "Que ganar más importa más que vender más: cerró y achicó tiendas y mejoró su utilidad."]],
      quiz: qz([
        ["om", "¿Dónde publican sus reportes las empresas que cotizan en bolsa en México?", ["En la BMV y sus páginas de inversionistas", "En el IMSS", "En Profeco", "No publican"], 0, "Reportes trimestrales y anuales."],
        ["vf", "La cifra de 25,587 tiendas OXXO es solo de México.", false, "Es de América; México tiene 24,297."],
        ["om", "¿Qué formato impulsa Chedraui en 2026?", ["City Club", "Supercito", "Express", "Bara"], 1, "La mayoría de sus aperturas."],
        ["vf", "Leer informes de las cadenas ayuda a anticipar la competencia.", true, "Anuncian sus planes de expansión."],
        ["om", "«Margen bruto se expandió» significa…", ["Vendieron más", "Ganaron más por cada peso vendido", "Abrieron más tiendas", "Pagaron más impuestos"], 1, "Mejor margen."]
      ]),
      res: ["Las empresas en bolsa publican reportes trimestrales y anuales.", "Busca ventas, utilidad, márgenes y tiendas por formato.", "OXXO: 24,297 tiendas en México (2025); Soriana: 820 (2025).", "Lecciones: margen, cercanía, cerrar a tiempo y medir.", "Úsalos para anticipar la competencia."]
    },
    {
      id: "6-7", t: "Actividad: tu estado de resultados", d: "Armar, analizar y decidir con tus propios números.", min: 35,
      preg: "Con tus números reales, ¿qué decisión tomarías este mes?",
      obj: ["Armar el estado de resultados de tu tienda o de un caso.", "Calcular márgenes, equilibrio y margen de seguridad.", "Escribir tres decisiones basadas en los datos."],
      txt: `Esta lección es práctica. Usa tus datos o, si aún no tienes tienda, el caso de **Abarrotes La Palma** (ficticio).

## Caso: Abarrotes La Palma, mes de mayo
| Dato | Monto |
|---|---|
| Ventas | $168,000 |
| Devoluciones y descuentos | $2,000 |
| Inventario inicial (a costo) | $72,000 |
| Compras | $132,000 |
| Inventario final (a costo) | $74,500 |
| Comisiones por servicios | $1,400 |
| Sueldo del dueño | $11,000 |
| Sueldo de empleada | $8,800 |
| Renta | $9,000 |
| Luz y servicios | $5,200 |
| Comisiones bancarias | $1,300 |
| Depreciación | $700 |
| Intereses de un préstamo | $900 |

## Paso 1: estado de resultados
1. Ventas netas = 168,000 − 2,000 = **$166,000**.
2. Costo de lo vendido = 72,000 + 132,000 − 74,500 = **$129,500**.
3. Utilidad bruta = 166,000 − 129,500 = **$36,500** (22.0 %).
4. Gastos de operación = 11,000 + 8,800 + 9,000 + 5,200 + 1,300 + 700 = **$36,000**.
5. Utilidad de operación = 36,500 + 1,400 − 36,000 = **$1,900**.
6. Menos intereses: **$1,000** antes de impuestos.

## Paso 2: equilibrio
Gastos fijos (todos los de operación + intereses) ≈ $36,900 − comisiones de servicios $1,400 = $35,500 netos. Equilibrio ≈ 35,500 ÷ 0.22 = **$161,364**. Margen de seguridad: (166,000 − 161,364) ÷ 166,000 = **2.8 %**. ¡Muy bajo!

## Paso 3: decisiones
La Palma está apenas arriba del equilibrio. Tres decisiones posibles:
1. **Margen**: revisar precios desactualizados y merma para subir 1–2 puntos.
2. **Ventas**: ampliar horario o servicio a domicilio para subir clientes.
3. **Gastos**: renegociar la renta o el préstamo.

Escribe tus propias tres decisiones con el [formato de estado de resultados](#/formatos/estado-resultados).`,
      dentro: `En las cadenas, cada tienda recibe su estado de resultados mensual y su gerente debe explicar las variaciones. La práctica de escribir tres decisiones cada mes a partir de los números es la misma disciplina, adaptada a una tienda familiar.`,
      ej: { tit: "Qué pasa si La Palma sube 1.5 puntos de margen", txt: `Con margen de 23.5 %: utilidad bruta = 166,000 × 0.235 = $39,010 → utilidad antes de impuestos ≈ **$3,510** (más del triple). Nuevo equilibrio ≈ 35,500 ÷ 0.235 = $151,064 → margen de seguridad **9 %**. Sigue siendo bajo, pero mucho mejor.` },
      herr: "C6", sim: "S15",
      vida: "Escribe tus tres decisiones del mes en una hoja, ponle fecha y revísalas el mes siguiente: ¿las hiciste?, ¿funcionaron?",
      err: ["Hacer el estado de resultados y no decidir nada.", "Quedarse tranquilo con un margen de seguridad bajo.", "Querer resolver todo con una sola acción."],
      ejer: [["Ventas netas $100,000, costo $77,000, gastos $20,000. ¿Utilidad de operación y margen de seguridad si el equilibrio es $87,000?", "Utilidad $3,000; margen de seguridad 13 %."], ["¿Qué tres palancas puede mover La Palma?", "Margen, ventas y gastos."]],
      quiz: qz([
        ["num", "Inventario inicial $50,000, compras $100,000, final $52,000. ¿Costo de lo vendido?", 98000, "$", "50,000 + 100,000 − 52,000."],
        ["num", "Ventas $120,000 y equilibrio $114,000. ¿Margen de seguridad en %?", 5, "%", "6,000 ÷ 120,000."],
        ["vf", "Un margen de seguridad de 3 % es cómodo.", false, "Cualquier mes malo lleva a pérdidas."],
        ["om", "¿Qué hacer después de armar el estado de resultados?", ["Guardarlo", "Escribir decisiones y revisarlas el mes siguiente", "Tirarlo", "Mandarlo al proveedor"], 1, "Los números sirven para decidir."],
        ["vf", "Subir el margen bruto baja el punto de equilibrio.", true, "Se necesita vender menos para cubrir los fijos."]
      ]),
      res: ["Arma el estado de resultados con ventas, costo y gastos.", "Calcula el equilibrio y el margen de seguridad.", "Un margen de seguridad bajo es una alerta.", "Escribe tres decisiones cada mes.", "Revisa si las cumpliste y si funcionaron."]
    }
  ]
});
