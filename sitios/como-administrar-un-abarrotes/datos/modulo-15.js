// M15. ABC, punto de reorden y existencia de seguridad
registrarModulo({
  id: "m15", n: 15, nivel: 4, titulo: "ABC, punto de reorden y existencia de seguridad", quizMin: 25, quizN: 20,
  objetivo: "Clasificar productos con el análisis ABC, calcular la demanda diaria y el tiempo de entrega, fijar la existencia de seguridad y el punto de reorden, decidir cuánto pedir, medir el costo de los faltantes y conocer cómo reabastecen las cadenas.",
  clave: "analisis abc pareto 80 20 demanda diaria tiempo de entrega existencia de seguridad stock de seguridad punto de reorden cantidad a pedir lote economico faltantes agotados reabasto automatico",
  actividades: ["Clasifica tus productos con [C9](#/herramienta/C9) usando las ventas del último mes.", "Calcula el punto de reorden de tus 20 productos A con [C3](#/herramienta/C3) y escríbelo en una etiqueta en el anaquel.", "Prueba distintos puntos de reorden en el [simulador S5](#/simulacion/S5)."],
  sims: ["S5", "S6"], herr: ["C3", "C9", "C17"], gen: ["reorden", "rotacion"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["num", "Vendes 8 piezas al día, el proveedor tarda 3 días y quieres 6 de seguridad. ¿Punto de reorden?", 30, "piezas", "8 × 3 + 6."],
    ["vf", "En el análisis ABC, los productos A son pocos pero hacen la mayor parte de la venta.", true, "Regla general 80/20."],
    ["om", "La existencia de seguridad sirve para…", ["Cubrir variaciones de venta o retrasos del proveedor", "Decorar", "Pagar menos IVA", "Tener más productos hueso"], 0, "Evita faltantes."]
  ]),
  lecciones: [
    {
      id: "15-1", e: true, t: "Análisis ABC", d: "Pocos productos hacen la mayor parte de tu venta.", min: 40,
      preg: "De tus 650 productos, ¿cuántos crees que hacen el 80 % de tu venta?",
      obj: ["Clasificar productos en A, B y C.", "Interpretar la curva ABC.", "Asignar cuidados distintos a cada clase."],
      txt: `El **análisis ABC** ordena tus productos según cuánto aportan a la venta (o a la utilidad) y los separa en tres grupos. Se basa en la observación de que **pocos productos hacen la mayor parte del resultado** (principio de Pareto o «80/20»).

!!dia abc

## Cómo hacerlo
1. Toma las ventas del periodo de cada producto (en pesos).
2. Ordénalos de mayor a menor.
3. Calcula el **porcentaje acumulado** de la venta.
4. Clasifica (regla común):
   - **A**: los primeros productos hasta llegar a ~80 % de la venta.
   - **B**: los siguientes hasta ~95 %.
   - **C**: el resto.

## Resultado típico
| Clase | % de productos (aprox.) | % de la venta (aprox.) |
|---|---|---|
| A | 10–20 % | 80 % |
| B | 20–30 % | 15 % |
| C | 50–70 % | 5 % |

Los porcentajes exactos varían por tienda; lo importante es la idea.

## Qué hacer con cada clase
| Clase | Cuidado |
|---|---|
| **A** | **Nunca deben faltar**. Conteo semanal, punto de reorden con seguridad, proveedor alterno, mejor ubicación, precio vigilado |
| **B** | Control mensual, reorden normal |
| **C** | Revisión trimestral; candidatos a reducir o eliminar si además dejan poco margen |

## ABC por utilidad
También puedes hacer el ABC con la **utilidad bruta** en lugar de la venta: así ves qué productos generan tu ganancia. Un producto puede ser A en ventas y B en utilidad (por ejemplo, cigarros).

Calcula tu ABC con [C9](#/herramienta/C9) y practica con [S6](#/simulacion/S6).`,
      dentro: `Las cadenas aplican la lógica ABC para decidir espacio, frecuencia de reabasto y conteos. Las tiendas de descuento la llevan al extremo: casi todo su surtido son productos A, por eso tienen pocos SKU {secundaria}. En una tiendita, conocer tus 30–60 productos A ya cambia la forma de comprar.`,
      ej: { tit: "El ABC de Doña Lupe", txt: `Con las ventas de marzo de sus 650 productos:
- **A**: 78 productos (12 %) → 80 % de la venta.
- **B**: 140 productos (21.5 %) → 15 %.
- **C**: 432 productos (66.5 %) → 5 %.

Sus 78 productos A incluyen refrescos, cerveza, leche, huevo, tortilla, pan de caja, cigarros, aceite, azúcar, papel higiénico y algunas botanas.` },
      herr: "C9", sim: "S6",
      vida: "Saca la lista de tus 30 productos más vendidos del mes. Esos son, casi seguro, tus productos A: márcalos con una etiqueta en el anaquel.",
      err: ["Tratar todos los productos igual.", "Dejar que falten productos A.", "Eliminar productos C que son complemento necesario sin pensarlo (por ejemplo, sal)."],
      ejer: [["Ventas: A $700, B $150, C $100, D $50. ¿Qué porcentaje acumulado tienen A y B?", "85 %."], ["¿Qué cuidado especial tienen los productos A?", "Que nunca falten: conteo semanal, reorden con seguridad, proveedor alterno y mejor ubicación."]],
      quiz: qz([
        ["om", "¿En qué principio se basa el análisis ABC?", ["Pareto (80/20)", "PEPS", "IVA", "Punto de equilibrio"], 0, "Pocos productos hacen la mayor parte."],
        ["vf", "Los productos A deben contarse con más frecuencia.", true, "Cada semana."],
        ["om", "Aproximadamente, ¿qué porcentaje de la venta hacen los productos C?", ["80 %", "50 %", "5 %", "95 %"], 2, "Son muchos y venden poco."],
        ["vf", "El ABC solo puede hacerse con ventas, nunca con utilidad.", false, "También con utilidad bruta."],
        ["om", "Un producto C con poco margen es candidato a…", ["Ampliar su espacio", "Reducirse o eliminarse", "Duplicar su inventario", "Ponerse en la caja"], 1, "Libera dinero y espacio."]
      ]),
      res: ["Pocos productos hacen la mayor parte de la venta.", "A ≈ 80 %, B ≈ 15 %, C ≈ 5 % de la venta.", "Los A nunca deben faltar.", "Los C se revisan para reducir.", "Haz también el ABC por utilidad."]
    },
    {
      id: "15-2", t: "Demanda diaria promedio", d: "Cuánto vendes realmente de cada producto por día.", min: 30,
      preg: "¿Cuántos litros de leche vendes al día? ¿Y los sábados?",
      obj: ["Calcular la demanda diaria promedio.", "Identificar variaciones por día y temporada.", "Usar la demanda máxima para planear."],
      txt: `La **demanda diaria promedio** es la base de cualquier cálculo de reorden.

**Demanda diaria promedio = piezas vendidas en el periodo ÷ días del periodo**

## De dónde sacarla
- **Punto de venta**: reporte de ventas por producto en las últimas 4 semanas.
- **Sin sistema**: inventario inicial + compras − inventario final del producto en un periodo (cuidado: incluye merma).
- **Observación**: contar existencias cada mañana durante dos semanas.

## Las variaciones
La demanda no es igual todos los días:
| Día | Leche 1 L |
|---|---|
| Lunes | 26 |
| Martes | 22 |
| Miércoles | 24 |
| Jueves | 23 |
| Viernes | 28 |
| Sábado | 34 |
| Domingo | 31 |
| **Promedio** | **26.9** |
| **Máximo** | **34** |

Usa el **promedio** para planear y el **máximo** para calcular la existencia de seguridad (lección 15.4).

## Cuidado con…
- **Faltantes**: si el producto se agotó dos días, vendiste menos que la demanda real. No uses esos días como si fueran normales.
- **Promociones**: venden más esos días.
- **Temporadas**: diciembre, calor, regreso a clases (lección 5.5).
- **Quincenas**: los días 15 y 30 suelen vender más.`,
      dentro: `Los sistemas de las cadenas pronostican la demanda de cada SKU por tienda y por día, considerando día de la semana, temporada, clima y promociones. Una tiendita puede lograr una buena aproximación con 4 semanas de ventas y sentido común.`,
      ej: { tit: "Doña Lupe y la cerveza", txt: `En 4 semanas vendió 168 cajas de cerveza: promedio **6 cajas al día**. Pero de lunes a jueves vende 3–4 y de viernes a domingo 9–12. Para los fines de semana planea con 10 cajas al día; para entre semana, con 4.` },
      sim: "S5",
      vida: "Saca la venta diaria de tus 10 productos A de las últimas 4 semanas. Anota el promedio y el día de mayor venta.",
      err: ["Usar días con faltante como si fueran normales.", "Ignorar la diferencia entre semana y fin de semana.", "Planear con un solo día."],
      ejer: [["Vendiste 210 piezas en 30 días. ¿Demanda diaria promedio?", "7 piezas."], ["Ventas de una semana: 5, 6, 5, 7, 9, 12, 10. ¿Promedio y máximo?", "Promedio 7.7; máximo 12."]],
      quiz: qz([
        ["num", "Vendiste 300 piezas en 30 días. ¿Demanda diaria promedio?", 10, "piezas", "300 ÷ 30."],
        ["vf", "Si un producto se agotó, los días sin venta reflejan la demanda real.", false, "La demanda real fue mayor."],
        ["om", "¿Para qué se usa la demanda máxima?", ["Para la existencia de seguridad", "Para el IVA", "Para el precio", "Para la renta"], 0, "Cubre los días altos."],
        ["vf", "Los fines de semana pueden tener demanda distinta a entre semana.", true, "Planea según el día."],
        ["om", "¿De dónde se obtiene fácil la demanda?", ["Del reporte de ventas del punto de venta", "Del recibo de luz", "Del proveedor solamente", "De internet"], 0, "Ventas por producto."]
      ]),
      res: ["Demanda diaria = piezas vendidas ÷ días.", "Usa al menos 4 semanas de datos.", "Considera día de la semana, temporada y quincenas.", "Los días con faltante subestiman la demanda.", "El máximo sirve para la seguridad."]
    },
    {
      id: "15-3", t: "Tiempo de entrega del proveedor", d: "Cuántos días pasan desde que pides hasta que llega.", min: 25,
      preg: "Si pides hoy, ¿cuándo llega? ¿Siempre llega ese día?",
      obj: ["Medir el tiempo de entrega real de cada proveedor.", "Considerar los días de visita del preventa.", "Incluir la variación del proveedor en la planeación."],
      txt: `El **tiempo de entrega** (o de reposición) son los días entre que **decides pedir** y que la mercancía está **en el anaquel**.

## Cómo medirlo
| Proveedor | Cómo pides | Llega | Tiempo de entrega |
|---|---|---|---|
| Refrescos (preventa lunes y jueves) | El vendedor toma el pedido el lunes | Martes | 1 día desde el pedido… pero si te acuerdas el martes, esperas al jueves: hasta **3–4 días** |
| Distribuidora (visita martes) | Pedido el martes | Miércoles | 1 día, o 7 si se te pasa el martes |
| Mayorista (tú vas el sábado) | Lista el viernes | Sábado | Hasta 7 días |
| App BEES | Pedido cualquier día | Según la ruta (por ejemplo, 2 días) | 2 días |

**Lo importante**: el tiempo de entrega que cuenta es el **peor caso razonable** entre que el producto llega al punto de reorden y que vuelve a estar en el anaquel. Si el preventa viene una vez por semana, tu tiempo de entrega real puede ser de **7 días**.

## Variación
Registra durante un mes si cada proveedor llegó a tiempo y completo:
- **Puntual y completo**: usa su tiempo normal.
- **A veces se retrasa o falta producto**: suma días de seguridad (lección 15.4).

## Reducir el tiempo de entrega
- Pedir por app o WhatsApp en lugar de esperar al vendedor.
- Negociar una segunda visita por semana en temporada.
- Tener proveedor alterno para productos A.`,
      dentro: `Las cadenas reciben entregas en sus tiendas varias veces por semana desde sus centros de distribución, con tiempos muy cortos. Eso les permite tener poco inventario en cada tienda sin faltantes. La tiendita depende de las visitas de muchos proveedores, y su tiempo de entrega real es más largo.`,
      ej: { tit: "El tiempo real de la distribuidora", txt: `La distribuidora visita los martes y entrega los miércoles. Si el aceite llega a su punto de reorden un miércoles, el siguiente pedido es el martes y llega el miércoles: **7 días**. Doña Lupe calcula el reorden del aceite con 7 días, no con 1.` },
      sim: "S5",
      vida: "Anota de cada proveedor su día de pedido, su día de entrega y el peor caso. Úsalo para tus puntos de reorden.",
      err: ["Usar el tiempo de entrega «ideal» y no el peor caso razonable.", "Olvidar que el preventa solo viene ciertos días.", "No registrar retrasos del proveedor."],
      ejer: [["El preventa viene cada 7 días y entrega al día siguiente. ¿Tiempo de entrega en el peor caso?", "Hasta 8 días (7 de espera + 1 de entrega)."]],
      quiz: qz([
        ["vf", "El tiempo de entrega es solo el día que tarda el camión después del pedido.", false, "Incluye esperar al día de pedido."],
        ["om", "Si el preventa viene una vez por semana, tu tiempo de entrega puede ser…", ["1 día", "Hasta 7 días o más", "0 días", "30 días siempre"], 1, "Depende de cuándo llegues al reorden."],
        ["om", "¿Cómo reduces el tiempo de entrega?", ["Pedir por app o WhatsApp", "Pedir menos", "Cambiar precios", "Cerrar los lunes"], 0, "O negociar más visitas."],
        ["vf", "Un proveedor impuntual requiere más existencia de seguridad.", true, "Para cubrir el retraso."],
        ["num", "Visita cada 4 días y entrega al día siguiente. ¿Peor caso en días?", 5, "días", "4 + 1."]
      ]),
      res: ["El tiempo de entrega va de la decisión de pedir al anaquel.", "Considera los días de visita del proveedor.", "Usa el peor caso razonable.", "Registra retrasos y faltantes de cada proveedor.", "Reduce el tiempo con apps, más visitas o proveedor alterno."]
    },
    {
      id: "15-4", t: "Existencia de seguridad", d: "El colchón de mercancía para lo inesperado.", min: 30,
      preg: "Si vendes 10 al día pero un día vendiste 16, ¿te alcanzó?",
      obj: ["Explicar la existencia de seguridad.", "Calcularla con la demanda máxima.", "Ajustarla por clase ABC y por proveedor."],
      txt: `La **existencia de seguridad** (o stock de seguridad) es una cantidad extra que tienes para cubrir:
- días con **más venta** de lo normal,
- **retrasos** o faltantes del proveedor.

## Cálculo sencillo
**Existencia de seguridad = (venta máxima diaria − venta promedio diaria) × tiempo de entrega**

Leche: promedio 26.9, máximo 34, tiempo de entrega 2 días:
(34 − 26.9) × 2 = **14.2 → 15 litros**.

## Si el proveedor también falla
Suma la venta de los días de retraso típico:
**Seguridad = (venta máxima − promedio) × tiempo de entrega + venta promedio × días de retraso**

## Por clase
| Clase | Seguridad |
|---|---|
| A | Generosa: un faltante pierde clientes |
| B | Moderada |
| C | Mínima o cero: si falta, no pasa mucho |

## Cuidado
Más seguridad = más inventario = más dinero detenido y más riesgo de caducidad. En perecederos (pan, lácteos), la seguridad debe ser pequeña y el reabasto frecuente.

Usa el campo «venta máxima» de la calculadora [C3](#/herramienta/C3).`,
      dentro: `Los sistemas de reabasto de las cadenas calculan la existencia de seguridad con estadística (variación de la demanda y del tiempo de entrega). La fórmula sencilla de esta lección da un resultado razonable para una tienda pequeña sin necesidad de estadística.`,
      ej: { tit: "La seguridad de los refrescos", txt: `Refresco 600 ml: promedio 20 al día, máximo 32, tiempo de entrega 3 días, el proveedor a veces llega un día tarde.
Seguridad = (32 − 20) × 3 + 20 × 1 = 36 + 20 = **56 botellas**.` },
      herr: "C3", sim: "S5",
      vida: "Calcula la seguridad de tus 10 productos A. Si alguno se agotó el mes pasado, revisa si su seguridad era muy baja.",
      err: ["Poner seguridad igual en todos los productos.", "Seguridad alta en perecederos.", "No incluir los retrasos del proveedor."],
      ejer: [["Promedio 15, máximo 22, entrega 2 días. ¿Seguridad?", "(22 − 15) × 2 = 14."], ["Promedio 10, máximo 14, entrega 3 días, retraso típico 1 día. ¿Seguridad?", "4 × 3 + 10 × 1 = 22."]],
      quiz: qz([
        ["num", "Promedio 12, máximo 18, entrega 3 días. ¿Existencia de seguridad?", 18, "piezas", "(18 − 12) × 3."],
        ["vf", "Más existencia de seguridad también significa más dinero detenido.", true, "Hay que equilibrar."],
        ["om", "¿Qué clase debe tener la seguridad más generosa?", ["A", "B", "C", "Ninguna"], 0, "No deben faltar."],
        ["vf", "En productos perecederos conviene una existencia de seguridad muy alta.", false, "Mejor seguridad baja y reabasto frecuente."],
        ["om", "La existencia de seguridad cubre…", ["Ventas mayores a lo normal y retrasos", "El IVA", "La renta", "Los sueldos"], 0, "Lo inesperado."]
      ]),
      res: ["La seguridad cubre ventas altas y retrasos.", "Seguridad = (máxima − promedio) × tiempo de entrega.", "Suma la venta de los días de retraso típico.", "Generosa en A, mínima en C.", "En perecederos, poca seguridad y reabasto frecuente."]
    },
    {
      id: "15-5", e: true, t: "Punto de reorden", d: "El número que te dice cuándo pedir.", min: 40,
      preg: "¿Esperas a que se acabe un producto para pedirlo?",
      obj: ["Calcular el punto de reorden.", "Señalizarlo en el anaquel o el sistema.", "Usarlo para hacer pedidos a tiempo."],
      txt: `El **punto de reorden** es la existencia en la que **debes pedir** para que la mercancía nueva llegue antes de que se acabe.

!!dia reorden

## La fórmula
**Punto de reorden = demanda diaria × tiempo de entrega + existencia de seguridad**

Ejemplo: vendes 12 al día, el proveedor tarda 3 días, seguridad 10:
12 × 3 + 10 = **46 piezas**. Cuando te queden 46, pides.

## Cómo usarlo en la tienda
1. **Etiqueta en el anaquel o la bodega**: «Pedir al llegar a 46».
2. **Marca física**: una línea en la pila o una tarjeta entre las cajas («cuando veas esta tarjeta, pide»).
3. **En el punto de venta**: captura el mínimo y revisa el reporte de productos bajo mínimo antes de cada pedido.

## ¿Y cuánto pedir?
Al llegar al punto de reorden, pide para cubrir hasta la **siguiente** oportunidad de pedido (lección 15.6). Si no, en pocos días estarás otra vez en el mínimo.

## Revisión
- Recalcula cada **3 meses** o cuando cambie la demanda (temporada, nueva competencia).
- Si el producto **se agota** antes de que llegue el pedido, sube la seguridad.
- Si siempre llega con mucho todavía, bájala.

Calcula con [C3](#/herramienta/C3) y prueba con [S5](#/simulacion/S5).`,
      dentro: `En las cadenas, el punto de reorden está en el sistema de cada tienda y genera la orden de compra automáticamente (lección 15.8). En la tiendita, una tarjeta en el anaquel cumple la misma función: convierte una regla en algo visible para cualquiera que surta.`,
      ej: { tit: "Los puntos de reorden de Doña Lupe", txt: `| Producto | Demanda diaria | Entrega (días) | Seguridad | Reorden |
|---|---|---|---|---|
| Leche 1 L | 27 | 2 | 15 | **69** |
| Refresco 600 ml | 20 | 3 | 56 | **116** |
| Aceite 1 L | 1.5 | 7 | 4 | **15** (14.5 redondeado) |
| Papel higiénico 4 rollos | 3 | 7 | 6 | **27** |` },
      herr: "C3", sim: "S5",
      vida: "Escribe el punto de reorden de tus 10 productos A en etiquetas y pégalas en el anaquel o la bodega.",
      err: ["Pedir solo cuando se acaba.", "Usar el tiempo de entrega ideal.", "No recalcular en temporadas."],
      ejer: [["Demanda 5 al día, entrega 4 días, seguridad 6. ¿Punto de reorden?", "26."], ["El producto se agota antes de que llegue el pedido. ¿Qué ajustas?", "Subir la existencia de seguridad (o revisar el tiempo de entrega)."]],
      quiz: qz([
        ["om", "Punto de reorden = …", ["demanda × tiempo de entrega + seguridad", "seguridad − demanda", "precio × cantidad", "ventas ÷ días"], 0, "La fórmula básica."],
        ["num", "Demanda 9, entrega 2 días, seguridad 7. ¿Punto de reorden?", 25, "piezas", "9 × 2 + 7."],
        ["vf", "Si el producto siempre llega con mucho inventario todavía, puedes bajar la seguridad.", true, "Para no detener dinero."],
        ["om", "¿Cómo se señaliza el punto de reorden?", ["Etiqueta en el anaquel o tarjeta en la pila", "No se señaliza", "Con el precio", "Con la caducidad"], 0, "Visible para quien surte."],
        ["vf", "El punto de reorden se calcula una vez y nunca cambia.", false, "Se revisa cada 3 meses o con la temporada."]
      ]),
      res: ["El punto de reorden dice cuándo pedir.", "Reorden = demanda × entrega + seguridad.", "Señalízalo en el anaquel o el sistema.", "Al llegar, pide hasta la siguiente oportunidad.", "Recalcula cada trimestre y por temporada."]
    },
    {
      id: "15-6", t: "Cantidad a pedir y lote económico (versión sencilla)", d: "No solo cuándo, también cuánto.", min: 30,
      preg: "Llegaste al punto de reorden. ¿Cuántas piezas pides?",
      obj: ["Calcular la cantidad a pedir hasta la siguiente oportunidad.", "Ajustar a presentaciones del proveedor.", "Usar el lote económico como guía."],
      txt: `## Pedir hasta la siguiente oportunidad
**Cantidad a pedir = demanda diaria × (días hasta la siguiente entrega + tiempo de entrega) + seguridad − existencia actual**

Ejemplo: leche, demanda 27, el proveedor entrega cada 2 días (así que el siguiente pedido llega en 2 días + 2 de entrega = 4 días), seguridad 15, existencia 60:
27 × 4 + 15 − 60 = **63 litros**.

Una versión más simple (lección 12.6): (punto de reorden − existencia) + venta hasta la próxima entrega.

## Ajustes
- **Presentación**: redondea a cajas o paquetes del proveedor.
- **Caducidad**: no pidas más de lo que vendes antes de la fecha.
- **Espacio**: ¿cabe en el refrigerador o la bodega?
- **Efectivo**: ¿te deja dinero para los demás productos A?
- **Promoción**: si el proveedor da descuento por volumen, evalúalo (lección 12.7).

## El lote económico (guía)
Equilibra el costo de hacer pedidos (tiempo, transporte) con el costo de mantener inventario:

**Q = √(2 × demanda anual × costo de pedir ÷ costo anual de mantener una pieza)**

Con demanda anual de 3,600, costo de pedir $150 y costo de mantener $4.50 por pieza al año: Q = √(2 × 3,600 × 150 ÷ 4.5) = **≈ 490 piezas**. Úsalo para productos que tú vas a comprar al mayorista; con preventa de visita fija, manda la frecuencia de visita.`,
      dentro: `Las cadenas calculan cantidades de pedido con modelos que incluyen pronóstico de demanda, inventario de seguridad, presentaciones y capacidad de anaquel. La versión sencilla de esta lección produce pedidos razonables para una tienda pequeña y evita los dos extremos: quedarse sin producto o llenarse de él.`,
      ej: { tit: "El pedido de papel higiénico", txt: `Demanda 3 al día, distribuidora cada 7 días con 1 día de entrega, seguridad 6, existencia 25:
3 × (7 + 1) + 6 − 25 = 24 + 6 − 25 = **5 paquetes**. El proveedor vende por bulto de 12 → pide **12** (le alcanzan para más días; es un producto que no caduca).` },
      herr: "C17", sim: "S5",
      vida: "Calcula la cantidad a pedir de 5 productos en tu próximo pedido con la fórmula y compárala con lo que pedías antes.",
      err: ["Pedir siempre la misma cantidad sin importar la existencia.", "Pedir más de lo que se vende antes de la caducidad.", "Ignorar el espacio disponible."],
      ejer: [["Demanda 10, días hasta la siguiente entrega 3, entrega 1, seguridad 8, existencia 20. ¿Cantidad a pedir?", "10 × 4 + 8 − 20 = 28."]],
      quiz: qz([
        ["num", "Demanda 6, días hasta la siguiente entrega 4, entrega 1, seguridad 5, existencia 15. ¿Cantidad a pedir?", 20, "piezas", "6 × 5 + 5 − 15."],
        ["vf", "La cantidad a pedir se redondea a la presentación del proveedor.", true, "Cajas o paquetes."],
        ["om", "¿Qué limita la cantidad a pedir en perecederos?", ["La caducidad", "El color", "El IVA", "Nada"], 0, "No pidas más de lo que vendes antes de la fecha."],
        ["vf", "El lote económico manda siempre, aunque el preventa venga una vez por semana.", false, "Con visitas fijas, manda la frecuencia de visita."],
        ["om", "El lote económico equilibra…", ["Costo de pedir y costo de mantener", "Precio e IVA", "Clientes y ticket", "Renta y luz"], 0, "Es una guía."]
      ]),
      res: ["Pide para cubrir hasta la siguiente entrega más la seguridad.", "Resta lo que ya tienes.", "Ajusta a presentaciones, caducidad, espacio y efectivo.", "El lote económico es una guía para compras propias.", "Con preventa, manda la frecuencia de visita."]
    },
    {
      id: "15-7", t: "Faltantes: lo que cuesta no tener", d: "La venta que se pierde… y la que se va con ella.", min: 30,
      preg: "Si un cliente viene por leche y no hay, ¿qué más dejó de comprar?",
      obj: ["Calcular el costo de un faltante.", "Medir el nivel de faltantes de la tienda.", "Priorizar la disponibilidad de los productos A."],
      txt: `Un **faltante** (producto agotado) cuesta más de lo que parece:
1. **La venta perdida** del producto.
2. **El resto del ticket**: si el cliente se va a otra tienda por leche, también compra ahí el pan y los huevos.
3. **La confianza**: si le pasa dos veces, puede cambiar de tienda.

## Costo de un faltante (estimado)
**Costo ≈ (utilidad del producto + utilidad del resto del ticket) × clientes que se van**

Si 15 clientes al día preguntan por leche agotada, 8 se van a otra tienda, la leche deja $3 de utilidad y el resto de su compra $12:
(3 + 12) × 8 = **$120 al día** → $3,600 al mes.

## Medir los faltantes
- **Lista de faltantes** (lección 12.6) con lo que pidieron y no había.
- **Disponibilidad de productos A**: cada mañana revisa si tus 20 productos A tienen existencia.
  **Disponibilidad = productos A con existencia ÷ productos A × 100**. Meta: **98–100 %**.

## Causas típicas
| Causa | Solución |
|---|---|
| Punto de reorden muy bajo | Recalcular con seguridad |
| No se revisó el mínimo | Rutina de revisión antes del pedido |
| Proveedor falló | Proveedor alterno |
| Falta de efectivo | Flujo y prioridad a los A (M5) |
| Inventario del sistema incorrecto | Conteos cíclicos (M13) |

## Un faltante no es igual en todos los productos
Que falte un foco no cambia la tienda; que falte leche, tortilla, huevo o refresco sí. Por eso los A tienen prioridad.`,
      dentro: `Las cadenas miden la disponibilidad en anaquel como uno de sus indicadores principales. Muchas veces el faltante no es porque no haya producto en la tienda, sino porque está en la bodega y nadie lo surtió: un problema de proceso, no de compra. Revisa también eso en tu tienda.`,
      ej: { tit: "Los sábados sin tortilla", txt: `Varios sábados la tortilla se acaba a las 13:00. Doña Lupe estima que 20 clientes se van y que cada uno hubiera dejado $10 de utilidad entre tortilla y otros productos: **$200 cada sábado**, $800 al mes. Acuerda con la tortillería una segunda entrega los sábados a las 12:00.` },
      sim: "S5",
      vida: "Cada mañana revisa tus 20 productos A y anota cuántos tienen existencia. Calcula tu disponibilidad semanal.",
      err: ["Pensar que un faltante solo pierde la venta de ese producto.", "No anotar lo que los clientes piden y no hay.", "Culpar al proveedor sin revisar el punto de reorden."],
      ejer: [["10 clientes se van al día; utilidad del producto $2 y del resto del ticket $10. ¿Costo diario?", "$120."], ["De 20 productos A, 18 tenían existencia. ¿Disponibilidad?", "90 %."]],
      quiz: qz([
        ["vf", "Un faltante solo cuesta la utilidad del producto que falta.", false, "También el resto del ticket y la confianza."],
        ["num", "5 clientes se van; cada uno dejaba $14 de utilidad total. ¿Costo diario?", 70, "$", "5 × 14."],
        ["num", "Revisaste 25 productos A y 24 tenían existencia. ¿Disponibilidad en %?", 96, "%", "24 ÷ 25."],
        ["om", "¿Cuál es una causa común de faltantes?", ["Punto de reorden muy bajo", "Tener precios visibles", "Hacer arqueo", "Usar PEPS"], 0, "Se corrige con seguridad."],
        ["vf", "Un faltante puede deberse a que el producto está en la bodega y nadie lo surtió.", true, "Es un problema de proceso."]
      ]),
      res: ["Un faltante pierde la venta, el resto del ticket y la confianza.", "Estima su costo por cliente que se va.", "Mide la disponibilidad de tus productos A.", "Meta: 98–100 % en los A.", "Corrige causas: reorden, revisión, proveedor, efectivo e inventario."]
    },
    {
      id: "15-8", t: "Cómo lo hacen las cadenas: reabasto automático", d: "Lo que hacen OXXO, Soriana y otras, y cómo adaptarlo.", min: 35,
      preg: "¿Quién decide qué se pide en un OXXO todos los días?",
      obj: ["Describir el reabasto automático de una cadena.", "Identificar sus componentes.", "Adaptar las ideas a una tienda independiente."],
      txt: `Las cadenas grandes reabastecen miles de tiendas con sistemas que repiten todos los días lo que viste en este módulo.

## Los componentes
| Componente | Qué hace | Equivalente en tu tienda |
|---|---|---|
| **Catálogo maestro** | Cada SKU con costo, precio, proveedor, presentación | Catálogo del punto de venta (lección 13.1) |
| **Ventas por SKU y tienda** | Cada venta registrada en la caja | Escanear cada producto |
| **Pronóstico** | Demanda esperada por día | Promedio de 4 semanas con ajuste por día y temporada |
| **Parámetros** | Seguridad, mínimo, máximo por SKU | Puntos de reorden en etiquetas |
| **Pedido sugerido** | Orden automática diaria | Reporte de productos bajo mínimo |
| **Centro de distribución** | Recibe de proveedores y surte tiendas | Tus proveedores directos |
| **Conteos cíclicos** | Corrigen el inventario del sistema | Conteo semanal de A |
| **Indicadores** | Disponibilidad, exactitud, merma, días de inventario | Tu tablero (M29) |

## Lo que dice la información pública
- FEMSA opera más de 24 mil tiendas OXXO en México {oficial}; la escala solo es posible con reabasto centralizado y procesos estandarizados.
- Soriana redujo tiendas y superficie en 2026 para ser más rentable {secundaria}: menos inventario en espacios que no venden.
- Las tiendas de descuento como Neto, 3B y Bara reducen su surtido para rotar más rápido {secundaria}.

## Lo que puedes adaptar
1. **Escanea todo** en la caja: sin datos de venta no hay reabasto inteligente.
2. **Captura el mínimo** de tus productos A en el sistema.
3. **Rutina diaria de 10 minutos**: revisar productos bajo mínimo y faltantes.
4. **Conteo semanal** de productos A.
5. **Un indicador**: disponibilidad de A cada mañana.

No necesitas un sistema de miles de pesos para pensar como cadena; necesitas datos confiables y una rutina.`,
      dentro: `Un líder de tienda en una cadena dedica parte de su día a recibir, surtir y revisar el pedido sugerido, no a inventarlo desde cero. Esa división (el sistema calcula, la persona revisa excepciones) es la que puede copiar un minisúper con un punto de venta.`,
      ej: { tit: "La rutina diaria de Doña Lupe", txt: `- 7:15 Revisa disponibilidad de sus 78 productos A (10 minutos con la lista).
- 7:30 Reporte de productos bajo mínimo del punto de venta.
- Antes de cada visita de proveedor: arma la orden con la fórmula.
- Lunes: conteo cíclico de 20 productos A.
En dos meses su disponibilidad de A sube de 91 % a 98 %.` },
      sim: "S5", herr: "C3",
      vida: "Diseña tu rutina diaria de reabasto de 10–15 minutos y síguela durante un mes. Mide tu disponibilidad al inicio y al final.",
      err: ["Pensar que solo las cadenas pueden reabastecer con datos.", "Tener sistema pero no escanear todo.", "Confiar en el pedido sugerido sin conteos."],
      ejer: [["Menciona tres componentes del reabasto automático y su equivalente en tu tienda.", "Catálogo maestro → catálogo del punto de venta; parámetros → puntos de reorden; conteos cíclicos → conteo semanal de A."]],
      quiz: qz([
        ["om", "¿Qué necesita cualquier reabasto basado en datos?", ["Registrar cada venta por SKU", "Muchos empleados", "Un centro de distribución propio siempre", "Nada"], 0, "Sin datos de venta no hay reabasto."],
        ["vf", "El pedido sugerido funciona bien aunque el inventario del sistema esté mal.", false, "Necesita conteos que lo corrijan."],
        ["om", "¿Qué indicador se recomienda revisar cada mañana?", ["Disponibilidad de productos A", "El clima", "El IVA", "El número de proveedores"], 0, "Es la base del reabasto."],
        ["vf", "Las tiendas de descuento reducen su surtido para rotar más rápido.", true, "Según la prensa especializada."],
        ["om", "En una cadena, el sistema calcula y la persona…", ["Revisa excepciones", "No hace nada", "Inventa el pedido", "Cobra"], 0, "División de trabajo."]
      ]),
      res: ["Las cadenas reabastecen con catálogo, ventas, pronóstico y parámetros.", "Los conteos cíclicos mantienen confiable el sistema.", "Escanea todo y captura mínimos.", "Haz una rutina diaria de reabasto.", "Mide la disponibilidad de tus productos A."]
    }
  ]
});
