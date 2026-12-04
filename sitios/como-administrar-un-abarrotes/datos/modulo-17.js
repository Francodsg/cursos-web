// M17. Precios y márgenes
registrarModulo({
  id: "m17", n: 17, nivel: 5, titulo: "Precios y márgenes", quizMin: 25, quizN: 20,
  objetivo: "Distinguir margen y markup, fijar precios desde el costo y el margen meta, entender el keystone, usar el precio sugerido y el de la competencia, manejar márgenes por categoría, actualizar precios cuando sube el costo, aplicar precios psicológicos y cumplir las reglas de Profeco.",
  clave: "precio margen markup sobreprecio keystone precio sugerido competencia margen por categoria inflacion ieps actualizar precios precios psicologicos redondeo profeco precio exhibido",
  actividades: ["Revisa con [C1](#/herramienta/C1) y [C2](#/herramienta/C2) el precio de tus 20 productos A.", "Haz un sondeo de precios de 15 productos en dos competidores.", "Juega el [simulador S9](#/simulacion/S9) de precio y competencia."],
  sims: ["S9"], herr: ["C1", "C2"], gen: ["margen", "markup", "markupAMargen", "precio", "ivaPrecio"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["num", "Un markup de 25 % equivale a un margen de…", 20, "%", "25 ÷ 125."],
    ["vf", "Keystone significa vender al doble del costo, es decir, 50 % de margen.", true, "Markup de 100 %."],
    ["om", "Si el anaquel dice $18 y la caja cobra $19, ¿qué precio se respeta?", ["$19", "$18, el exhibido", "El promedio", "El del proveedor"], 1, "El precio exhibido."]
  ]),
  lecciones: [
    {
      id: "17-1", e: true, t: "Margen contra markup", d: "Dos porcentajes que se confunden y cambian tus cuentas.", min: 35,
      preg: "Tu proveedor dice «a este producto le ganas 25 %». ¿Sobre qué?",
      obj: ["Calcular margen y markup.", "Convertir uno en el otro.", "Evitar el error de confundirlos."],
      txt: `## Las dos fórmulas
| Concepto | Fórmula | Se divide entre… |
|---|---|---|
| **Margen** | (precio − costo) ÷ **precio** | El precio |
| **Markup** (sobreprecio) | (precio − costo) ÷ **costo** | El costo |

Producto con costo $20 y precio $25 (sin IVA):
- Utilidad: $5.
- **Margen**: 5 ÷ 25 = **20 %**.
- **Markup**: 5 ÷ 20 = **25 %**.

Es el mismo producto y la misma ganancia, expresados de dos formas.

## Conversión
- **Margen = markup ÷ (100 + markup)** × 100.
- **Markup = margen ÷ (100 − margen)** × 100.

| Markup | Margen |
|---|---|
| 10 % | 9.1 % |
| 20 % | 16.7 % |
| 25 % | 20 % |
| 33.3 % | 25 % |
| 50 % | 33.3 % |
| 100 % | 50 % |

## Por qué importa
- El **estado de resultados** y el **punto de equilibrio** usan el **margen** (sobre ventas).
- Muchos tenderos y proveedores hablan en **markup** («le pongo 25 % arriba»).
- Si quieres un margen de 25 % y pones un markup de 25 %, solo obtienes **20 %**: tus cuentas de equilibrio fallarán.

**Regla de este curso**: cuando decimos «margen» es siempre sobre el precio de venta sin IVA.

Usa [C1](#/herramienta/C1) para convertir.`,
      dentro: `Las cadenas reportan su «margen bruto» siempre como porcentaje de las ventas. Cuando leas que una empresa tiene «margen de 25 %», es sobre ventas. Si comparas con tu tienda, usa la misma definición.`,
      ej: { tit: "El error de Doña Lupe", txt: `Doña Lupe ponía «25 % arriba» a todo pensando que su margen era 25 %. Con su punto de equilibrio calculado con 25 % ($112,400), creía estar tranquila. Su margen real era 20 % y su equilibrio real **$140,500**. La diferencia explicaba por qué «no le alcanzaba».` },
      herr: "C1",
      vida: "Revisa cómo calculas tus precios hoy: ¿«le sumas un porcentaje al costo» (markup) o calculas el margen sobre el precio? Convierte tu número con C1.",
      err: ["Usar el markup como si fuera margen en el punto de equilibrio.", "Calcular el margen con precio con IVA.", "No preguntar al proveedor si habla de margen o markup."],
      ejer: [["Costo $40, precio $50. ¿Margen y markup?", "Margen 20 %; markup 25 %."], ["Quieres margen de 30 %. ¿Qué markup pones?", "42.9 %."]],
      quiz: qz([
        ["num", "Costo $30, precio $40. ¿Margen en %?", 25, "%", "10 ÷ 40."],
        ["num", "Costo $30, precio $40. ¿Markup en %?", 33.33, "%", "10 ÷ 30."],
        ["num", "Markup de 50 %. ¿Margen?", 33.33, "%", "50 ÷ 150."],
        ["vf", "El margen siempre es mayor que el markup.", false, "Es menor: se divide entre el precio."],
        ["om", "¿Qué porcentaje usa el punto de equilibrio?", ["Markup", "Margen sobre ventas", "IVA", "IEPS"], 1, "Margen."]
      ]),
      res: ["Margen = utilidad ÷ precio; markup = utilidad ÷ costo.", "Un markup de 25 % es un margen de 20 %.", "Convierte con las fórmulas o con C1.", "El equilibrio usa el margen.", "Pregunta siempre si te hablan de margen o markup."]
    },
    {
      id: "17-2", e: true, t: "Fijar precio desde el costo y el margen meta", d: "La fórmula que debería estar detrás de cada etiqueta.", min: 40,
      preg: "Te llega un producto nuevo a $18. ¿Cómo decides su precio?",
      obj: ["Calcular el precio desde el costo y el margen meta.", "Agregar IVA y redondear.", "Revisar el resultado contra el mercado."],
      txt: `## El procedimiento
1. **Costo unitario** sin IVA (de la factura o nota; si viene en caja, divide entre piezas). Si es granel o fresco, ajusta por rendimiento o merma (lecciones 13.6 y 14.7).
2. **Margen meta** según la categoría (lección 17.5).
3. **Precio sin IVA = costo ÷ (1 − margen)**.
4. **Precio al público** = precio sin IVA × 1.16 si el producto lleva IVA de 16 %.
5. **Redondea** hacia una cifra cómoda (lección 17.7).
6. **Compara** con el precio sugerido y la competencia (lección 17.4).
7. **Ajusta** y registra el precio en el sistema y en la etiqueta.

## Ejemplo
Caja de 24 galletas a $312 sin IVA → $13 por paquete. Margen meta 25 %. Galletas: IVA tasa 0 % (alimento) {secundaria}.
- Precio = 13 ÷ 0.75 = **$17.33** → redondeo **$17.50**.
- Margen real: (17.50 − 13) ÷ 17.50 = **25.7 %**.

## Con IVA
Detergente a $40 sin IVA, margen 20 %, IVA 16 %:
- Sin IVA: 40 ÷ 0.80 = $50; con IVA: **$58**.

## Incluir otros costos
Si un producto se vende casi siempre con tarjeta (compras grandes), o tiene merma, puedes subir ligeramente el margen meta para cubrirlos. El precio debe cubrir: **costo + merma + costos variables (terminal) + su parte de los gastos + utilidad**.

Calcula con [C2](#/herramienta/C2).`,
      dentro: `Las cadenas fijan precios con sistemas que combinan costo, margen objetivo por categoría y precios de la competencia, y cambian miles de precios cada semana. Usan reglas automáticas de redondeo (por ejemplo terminaciones en .50 o .90). La tiendita aplica la misma lógica con una calculadora y una lista de precios.`,
      ej: { tit: "Tres productos nuevos en la tienda de Doña Lupe", txt: `| Producto | Costo | IVA | Margen meta | Precio calculado | Precio final |
|---|---|---|---|---|---|
| Galletas | $13.00 | 0 % | 25 % | $17.33 | **$17.50** |
| Jabón de tocador | $14.50 | 16 % | 25 % | $22.43 | **$22.50** |
| Arroz 1 kg | $24.00 | 0 % | 15 % | $28.24 | **$28.50** |` },
      herr: "C2",
      vida: "Escoge 10 productos que pusiste «a ojo» y recalcula su precio con la fórmula. Corrige los que estén muy abajo de tu margen meta.",
      err: ["Usar el costo con IVA en productos a 16 %.", "Olvidar dividir la caja entre las piezas.", "No comparar con el mercado después de calcular."],
      ejer: [["Costo $21, margen meta 30 %, IVA 0 %. ¿Precio?", "$30."], ["Costo $45 sin IVA, margen 20 %, IVA 16 %. ¿Precio al público?", "45 ÷ 0.8 = 56.25; × 1.16 = $65.25."]],
      quiz: qz([
        ["num", "Costo $16, margen meta 20 %, IVA 0 %. ¿Precio?", 20, "$", "16 ÷ 0.8."],
        ["num", "Caja de 12 piezas cuesta $180. ¿Costo por pieza?", 15, "$", "180 ÷ 12."],
        ["num", "Costo $35 sin IVA, margen 30 %, IVA 16 %. ¿Precio al público?", 58, "$", "35 ÷ 0.7 = 50; × 1.16."],
        ["ord", "Ordena el procedimiento para fijar un precio.", ["Obtener el costo unitario sin IVA", "Elegir el margen meta", "Calcular el precio sin IVA", "Agregar IVA y redondear", "Comparar con el mercado"], "Del costo al mercado."],
        ["vf", "El precio debe cubrir costo, merma, costos variables, gastos y utilidad.", true, "Todo eso sale del margen."]
      ]),
      res: ["Precio sin IVA = costo ÷ (1 − margen).", "Agrega IVA si aplica y redondea.", "Ajusta por merma y costos variables.", "Compara con el sugerido y la competencia.", "Registra el precio en sistema y etiqueta."]
    },
    {
      id: "17-3", t: "Keystone y por qué casi no aplica en abarrotes", d: "Duplicar el costo: útil en otros comercios, raro en la tiendita.", min: 25,
      preg: "En una tienda de regalos venden al doble de lo que compran. ¿Podrías hacerlo con el refresco?",
      obj: ["Explicar qué es el keystone.", "Entender por qué los abarrotes tienen márgenes menores.", "Identificar productos donde sí caben márgenes altos."],
      txt: `**Keystone** es una regla de precios usada en el comercio minorista de algunos países: **precio = costo × 2**. Es un markup de 100 % y un margen de **50 %**.

## Dónde se usa
Comercios de **baja rotación** y productos con mucha diferenciación: ropa, regalos, joyería, decoración. Necesitan márgenes altos porque venden pocas piezas y tienen inventario lento.

## Por qué casi no aplica en abarrotes
- Los productos de abarrotes son **comparables**: el cliente sabe cuánto cuesta un refresco o un litro de leche.
- Muchos tienen **precio sugerido** del fabricante impreso o conocido.
- La competencia (OXXO, descuento, súper) está cerca.
- La tiendita gana por **rotación** (lección 2.4), no por margen alto.

ANPEC ha señalado márgenes alrededor de **20 %** para el tendero {secundaria}, lejos del 50 % del keystone.

## Dónde sí caben márgenes altos en una tienda
| Tipo de producto | Por qué |
|---|---|
| Comida preparada (tortas, café, aguas frescas) | Agregas trabajo; no hay comparación directa |
| Productos a granel bien presentados | El cliente compara menos |
| Artículos de urgencia (pilas, encendedores, paraguas en lluvia) | Necesidad inmediata |
| Productos de marca propia o regionales | Sin precio de referencia |
| Dulces sueltos y botanas a granel | Precio por pieza poco comparable |

Aun en estos, cuida el **precio justo**: el cliente regresa a donde no se siente abusado.`,
      dentro: `Las tiendas de conveniencia logran márgenes más altos en café, comida preparada y productos de impulso que en refrescos o cigarros. Es su forma de compensar los márgenes bajos de los productos de tráfico. La tiendita puede copiarlo con tortas, café o aguas frescas, si cuida higiene y permisos.`,
      ej: { tit: "La torta de Doña Lupe", txt: `Ingredientes de una torta de jamón: $16. Precio $35. Margen: 54 %. Vende 25 al día. Utilidad bruta: 25 × $19 = **$475 al día**, más el refresco que la acompaña. Necesita: espacio limpio, refrigeración y cumplir las reglas sanitarias (lección 3.5).` },
      herr: "C1",
      vida: "Busca 3 productos o servicios de tu tienda donde agregues valor (preparar, porcionar, empacar). Revisa si su margen refleja ese valor.",
      err: ["Querer aplicar keystone a productos de tráfico.", "Poner márgenes muy bajos a productos donde agregas trabajo.", "Abusar en productos de urgencia y perder confianza."],
      ejer: [["Costo $15 con keystone. ¿Precio y margen?", "$30; 50 %."], ["¿Por qué el refresco no admite keystone?", "Porque el cliente conoce su precio, hay precio sugerido y mucha competencia."]],
      quiz: qz([
        ["om", "Keystone significa…", ["Precio = costo × 2", "Precio = costo + IVA", "Precio = costo − 10 %", "Precio sugerido"], 0, "Margen de 50 %."],
        ["vf", "El keystone es común en refrescos y leche.", false, "Son productos comparables de margen bajo."],
        ["om", "¿Dónde caben márgenes altos en una tienda?", ["Comida preparada", "Leche", "Cigarros", "Recargas"], 0, "Agregas trabajo."],
        ["num", "Costo $12 con keystone. ¿Precio?", 24, "$", "12 × 2."],
        ["vf", "La tiendita gana sobre todo por rotación.", true, "Margen moderado, mucho movimiento."]
      ]),
      res: ["Keystone: precio = costo × 2 (margen 50 %).", "Sirve en productos lentos y diferenciados.", "Los abarrotes son comparables y de margen moderado.", "Caben márgenes altos en productos donde agregas valor.", "Cuida el precio justo para conservar clientes."]
    },
    {
      id: "17-4", t: "Precio sugerido del fabricante y precio de la competencia", d: "Usar las referencias externas sin perder tu margen.", min: 35,
      preg: "El refresco trae impreso un precio. ¿Estás obligado a respetarlo?",
      obj: ["Interpretar el precio sugerido.", "Hacer un sondeo de precios de la competencia.", "Decidir cuándo igualar, cuándo superar y cuándo cobrar más."],
      txt: `## Precio sugerido
Algunos fabricantes sugieren o imprimen un precio al público. Es una **referencia**: ayuda al cliente a comparar y al fabricante a cuidar su marca. En general la tienda fija su propio precio, siempre que lo **exhiba** y lo **respete** en caja {nv}. Si el precio impreso es menor al que cobras, prepárate para explicar o considera el riesgo de quejas.

## Sondeo de precios de la competencia
1. Elige **15–20 productos** de tráfico (leche, huevo, tortilla, refresco, aceite, azúcar, papel, pan de caja, cerveza, cigarros) y algunos de margen.
2. Visita **2–3 competidores** (OXXO, descuento, otra tiendita, súper) cada mes.
3. Anota el precio y la presentación exacta.
4. Compara con el tuyo.

| Producto | Tú | OXXO | Descuento | Tiendita vecina |
|---|---|---|---|---|
| Leche 1 L | $28.00 | $29.50 | $26.50 | $28.50 |
| Refresco 600 ml | $20.00 | $21.00 | — | $20.00 |
| Aceite 1 L | $49.00 | $52.00 | $44.90 | $48.00 |

## Estrategia
| Tipo de producto | Estrategia sugerida |
|---|---|
| **Tráfico muy visible** (leche, huevo, tortilla, refresco) | Igual o cerca del competidor de proximidad; no pelear con el descuento |
| **Básicos de despensa** | Cerca del promedio; el cliente que busca el más barato irá al descuento |
| **Impulso y urgencia** | Puedes estar algo arriba |
| **Productos únicos o preparados** | Precio por valor, no por comparación |

## No te compares con quien no compite contigo
Una tienda de descuento con surtido corto y compras enormes puede vender aceite más barato de lo que a ti te cuesta. No intentes igualarla: compite en lo que ella no ofrece (lección 1.4).`,
      dentro: `Las cadenas hacen sondeos de precios constantemente; algunas tienen equipos o sistemas que revisan precios de la competencia cada semana y ajustan automáticamente los productos más sensibles. La tiendita puede hacer un sondeo manual mensual de 20 productos en una hora.`,
      ej: { tit: "El sondeo de Doña Lupe", txt: `Descubre que su leche está $1 arriba de la tiendita vecina y su aceite $5 arriba del descuento. Decide: leche al mismo precio que la vecina (es su producto de tráfico) y deja el aceite igual (quien busca aceite barato va al descuento; sus clientes compran por cercanía). Sube $1 los encendedores y las pilas, que están abajo del OXXO.` },
      sim: "S9",
      vida: "Haz tu primer sondeo de 15 productos en dos competidores esta semana y decide tres ajustes.",
      err: ["Igualar al descuento en todo.", "No sondear nunca y vender caro sin saberlo.", "Comparar presentaciones distintas."],
      ejer: [["¿Qué productos conviene tener al precio del competidor de proximidad?", "Los de tráfico muy visibles: leche, huevo, tortilla, refresco."], ["¿Cada cuánto conviene hacer un sondeo?", "Cada mes."]],
      quiz: qz([
        ["vf", "El precio sugerido del fabricante es una referencia, y la tienda debe exhibir y respetar el precio que cobra.", true, "El exhibido es el que se cobra."],
        ["om", "¿Con quién NO conviene igualar precios en todo?", ["Con la tienda de descuento", "Con la tiendita vecina", "Con nadie", "Con el OXXO en todo"], 0, "Tiene otra estructura de costos."],
        ["om", "¿Qué productos admiten precio algo más alto?", ["Impulso y urgencia", "Leche", "Tortilla", "Huevo"], 0, "El cliente compara menos."],
        ["vf", "En un sondeo hay que comparar la misma presentación.", true, "Si no, la comparación engaña."],
        ["om", "¿Cuántos productos se sugieren en el sondeo?", ["2", "15–20", "500", "Todos"], 1, "Los de tráfico y algunos de margen."]
      ]),
      res: ["El precio sugerido es una referencia; exhibe y respeta tu precio.", "Sondea 15–20 productos en 2–3 competidores cada mes.", "Cuida los de tráfico, no pelees con el descuento.", "Impulso y urgencia admiten algo más.", "Compara la misma presentación."]
    },
    {
      id: "17-5", t: "Margen por categoría: alta rotación contra alto margen", d: "No todos los productos deben ganar lo mismo.", min: 35,
      preg: "¿Le pones el mismo porcentaje a todo lo que vendes?",
      obj: ["Asignar márgenes meta por categoría.", "Calcular el margen promedio ponderado.", "Equilibrar tráfico y margen."],
      txt: `Poner el mismo margen a todo es sencillo, pero deja dinero sobre la mesa: algunos productos podrían ganar más y otros pierden clientes por estar caros.

## Márgenes meta por categoría (ejemplo para la tienda ficticia)
| Categoría | Papel | Margen meta |
|---|---|---|
| Cigarros | Tráfico | 8–10 % |
| Refrescos y cerveza | Tráfico | 14–18 % |
| Leche, huevo, tortilla | Tráfico | 12–16 % |
| Abarrotes básicos | Mixto | 18–22 % |
| Botanas y dulces | Margen | 25–30 % |
| Limpieza e higiene | Margen | 25–30 % |
| Carnes frías y quesos | Margen (con merma) | 30–35 % |
| Comida preparada | Margen alto | 45–55 % |

Estos rangos son **ilustrativos** {nv}: tus márgenes reales dependen de tus costos y de tu competencia. Las cifras de márgenes por categoría que circulan en internet vienen de blogs comerciales y se contradicen.

## El margen promedio ponderado
Tu margen total depende de **cuánto vendes** de cada categoría:

**Margen promedio = Σ (ventas de la categoría × su margen) ÷ ventas totales**

Si 50 % de tus ventas son de tráfico a 14 % y 50 % de margen a 28 %, tu promedio es **21 %**.

## Decisiones
- Si quieres subir tu margen promedio, sube la **participación** de las categorías de margen (mejor espacio, mejor surtido, sugerir en caja), no solo sus precios.
- No sacrifiques el tráfico: sin él, no hay clientes para las categorías de margen.`,
      dentro: `Los supermercados manejan márgenes muy distintos por departamento: frescos y panadería suelen tener márgenes más altos que abarrotes secos, pero también más merma. La estrategia de categorías busca que el promedio sea sano. Es la misma lógica para la tiendita.`,
      ej: { tit: "Subir el margen sin subir los precios de tráfico", txt: `Doña Lupe tenía 22 % de margen promedio. Amplió limpieza (28 %) y agregó tortas (54 %). Sus ventas de esas categorías pasaron de 10 % a 16 % del total. Su margen promedio subió a **23.4 %** sin tocar el precio de la leche ni del refresco.` },
      herr: "C1", sim: "S9",
      vida: "Asigna un margen meta a cada una de tus categorías y compáralo con el margen real que tienes hoy.",
      err: ["Usar el mismo margen para todo.", "Subir precios de tráfico para aumentar el margen.", "Tomar como verdad los márgenes por categoría de blogs."],
      ejer: [["60 % de ventas a 15 % de margen y 40 % a 30 %. ¿Margen promedio?", "21 %."], ["¿Cómo subes el margen promedio sin tocar los precios de tráfico?", "Aumentando la participación de las categorías de margen."]],
      quiz: qz([
        ["num", "50 % de ventas a 16 % y 50 % a 26 %. ¿Margen promedio?", 21, "%", "(16 + 26) ÷ 2."],
        ["vf", "Conviene poner el mismo margen a todos los productos.", false, "Cada categoría tiene su papel."],
        ["om", "¿Qué categoría suele tener margen más bajo?", ["Cigarros", "Limpieza", "Comida preparada", "Botanas"], 0, "Es de tráfico con impuesto alto."],
        ["vf", "Los márgenes por categoría de blogs comerciales son datos verificados.", false, "Se contradicen; úsalos solo como idea."],
        ["om", "Para subir el margen promedio conviene…", ["Vender más de las categorías de margen", "Subir la leche", "Quitar refrescos", "Bajar todo"], 0, "Cambiar la mezcla."]
      ]),
      res: ["Cada categoría tiene un papel: tráfico o margen.", "Asigna márgenes meta por categoría.", "El margen promedio depende de la mezcla de ventas.", "Sube el promedio vendiendo más de las categorías de margen.", "Cuida el tráfico."]
    },
    {
      id: "17-6", t: "Subir precios cuando sube el costo (inflación, IEPS)", d: "Actualizar a tiempo sin espantar clientes.", min: 35,
      preg: "Tu proveedor subió 6 % sus precios hace un mes. ¿Ya cambiaste los tuyos?",
      obj: ["Detectar aumentos de costo a tiempo.", "Actualizar precios con método.", "Comunicar cambios sin perder clientes."],
      txt: `Cada vez que sube un costo y tú no subes el precio, tu margen baja en **cada pieza** vendida.

## Detectar aumentos
- Compara cada **factura o nota** contra el costo registrado.
- Lee las **listas de precios** de los proveedores (sobre todo en enero, por el IEPS y los ajustes anuales; lección 11.2).
- En el punto de venta, al capturar una compra con costo nuevo, revisa el margen del producto.

## Actualizar
1. Calcula el nuevo precio con tu margen meta (lección 17.2).
2. Revisa la competencia (lección 17.4).
3. Cambia **sistema y etiqueta el mismo día** (si no, el cliente puede exigir el precio exhibido).
4. Si el aumento es grande, considera hacerlo en **dos pasos**.

## Cuándo hay presión
En el primer semestre de 2026, nueve de cada diez pequeños comerciantes subieron precios, según ANPEC {secundaria}, y los refrescos y cigarros subieron 7.55 % y 17.58 % entre enero y junio según datos citados por la prensa {secundaria}. Con inflación, actualizar es parte del trabajo normal.

## Comunicar
- Precios claros y visibles.
- Si un cliente pregunta: «Mi proveedor subió el precio; yo también lo tuve que ajustar».
- Ofrece alternativas: otra marca, otra presentación.

## El costo de no actualizar
Producto con costo que sube de $16 a $17 y precio fijo de $20: el margen cae de 20 % a 15 %. Si vendes 500 al mes, dejas de ganar **$500 al mes**.`,
      dentro: `Las cadenas reciben los nuevos costos de proveedores electrónicamente y cambian precios en todas sus tiendas en un día, con etiquetas impresas o electrónicas. La tiendita no tiene etiquetas electrónicas, pero puede revisar cada factura y actualizar ese mismo día los productos afectados.`,
      ej: { tit: "El día de cambio de precios de Doña Lupe", txt: `Cada vez que llega una factura con aumento, Doña Lupe separa la nota con un clip rojo. Al cierre del día recalcula esos productos con C2, cambia el sistema y las etiquetas. En enero de 2026 cambió 46 precios en una tarde y evitó perder unos $2,400 de margen en el mes.` },
      herr: "C2",
      vida: "Revisa las facturas del último mes y busca aumentos de costo. Actualiza hoy los precios de los productos afectados.",
      err: ["Esperar semanas para actualizar.", "Cambiar el sistema pero no la etiqueta.", "Subir sin revisar la competencia."],
      ejer: [["Costo de $20 a $21 y precio fijo de $25. ¿Margen antes y después?", "20 % y 16 %."], ["Para mantener 20 % con costo de $21, ¿precio?", "$26.25."]],
      quiz: qz([
        ["num", "Costo nuevo $18 y margen meta 25 %. ¿Nuevo precio?", 24, "$", "18 ÷ 0.75."],
        ["vf", "Si cambias el precio en el sistema pero no en la etiqueta, el cliente puede exigir el exhibido.", true, "El exhibido se respeta."],
        ["om", "¿Cuándo suelen subir los precios de refrescos y cigarros?", ["En enero", "Nunca", "Solo en diciembre", "Cada día"], 0, "Por el IEPS y ajustes anuales."],
        ["num", "Costo sube $1 por pieza y vendes 400 al mes sin cambiar precio. ¿Cuánto dejas de ganar?", 400, "$", "1 × 400."],
        ["vf", "Ofrecer alternativas (otra marca) ayuda cuando sube un precio.", true, "Conservas al cliente."]
      ]),
      res: ["Cada aumento de costo no trasladado baja tu margen.", "Revisa cada factura contra el costo registrado.", "Recalcula, compara y cambia sistema y etiqueta el mismo día.", "En temporadas de inflación, actualizar es rutina.", "Comunica con claridad y ofrece alternativas."]
    },
    {
      id: "17-7", t: "Precios psicológicos y precios redondos", d: "Terminaciones, comparación y percepción.", min: 30,
      preg: "¿Por qué tantas tiendas ponen precios como $19.90?",
      obj: ["Conocer las estrategias de precios psicológicos.", "Elegir terminaciones prácticas para una tiendita.", "Evitar prácticas engañosas."],
      txt: `## Estrategias comunes
| Estrategia | Ejemplo | Efecto |
|---|---|---|
| **Terminación en 9 o 90** | $19.90 en lugar de $20 | Se percibe más barato |
| **Precio redondo** | $20, $25, $50 | Rápido para cobrar y dar cambio; transmite sencillez |
| **Precio por par o combo** | 2 × $35 | Aumenta la cantidad por ticket |
| **Precio ancla** | Mostrar el producto premium junto al estándar | El estándar parece accesible |
| **Precio por unidad de medida** | $/kg, $/litro | Ayuda a comparar presentaciones |

## En la tiendita
El **cambio** importa: precios terminados en .90 generan monedas de 10 centavos que casi no circulan. Muchas tiendas prefieren terminaciones en **.00 o .50**, que facilitan el cobro y el cambio.

Una regla práctica:
- Productos de tráfico muy comparables: precio exacto competitivo (por ejemplo $28.50).
- Productos de impulso: terminación .50 o .00.
- Combos: precio redondo («Torta + refresco $50»).

## Redondeo y margen
Redondear **hacia arriba** de $17.33 a $17.50 suma margen; redondear hacia abajo lo quita. Decide con tu margen meta, no al azar. La calculadora [C2](#/herramienta/C2) tiene opción de redondeo.

## Lo que no se vale
- Anunciar «descuentos» sobre precios que nunca existieron.
- Letras pequeñas que esconden condiciones.
- Precio distinto en caja que en anaquel.
La Ley Federal de Protección al Consumidor protege contra la publicidad engañosa {oficial}.`,
      dentro: `Las cadenas suelen usar terminaciones como .90 o .50 de forma consistente en todas sus tiendas, y muestran precio por unidad de medida en anaqueles. En la tiendita, la consistencia también ayuda: si todos tus precios terminan en .00 o .50, el cobro es más rápido y hay menos errores de cambio.`,
      ej: { tit: "Doña Lupe y las monedas", txt: `Tenía precios como $17.30, $22.80 y $9.90. Le faltaba cambio y había errores. Cambió todo a terminaciones .00 y .50, redondeando hacia arriba en productos de margen y hacia el precio competitivo en los de tráfico. El cobro es más rápido y su margen promedio subió 0.3 puntos.` },
      herr: "C2",
      vida: "Revisa la terminación de tus precios. Si tienes muchas terminaciones distintas, ordénalas a .00 y .50 empezando por los productos de impulso.",
      err: ["Terminaciones que obligan a dar monedas que no hay.", "Redondear siempre hacia abajo.", "Promociones engañosas."],
      ejer: [["Precio calculado $23.20. Con redondeo a $0.50 hacia arriba, ¿precio?", "$23.50."], ["¿Por qué muchas tiendas prefieren .00 y .50?", "Porque facilitan el cobro y el cambio."]],
      quiz: qz([
        ["om", "¿Qué terminación facilita el cambio en una tiendita?", [".37", ".50", ".99", ".01"], 1, "Monedas que circulan."],
        ["vf", "Anunciar descuentos sobre precios que nunca existieron es una práctica engañosa.", true, "La ley protege contra publicidad engañosa."],
        ["om", "Un precio ancla sirve para…", ["Que el producto estándar parezca accesible junto al premium", "Pagar menos IVA", "Contar inventario", "Calcular la merma"], 0, "Comparación."],
        ["vf", "Redondear hacia arriba suma margen.", true, "Hacia abajo lo quita."],
        ["om", "El precio por kilo ayuda a…", ["Comparar presentaciones", "Esconder el precio", "Cobrar más IVA", "Nada"], 0, "Transparencia."]
      ]),
      res: ["Terminaciones en 9 se perciben más baratas.", "En la tiendita, .00 y .50 facilitan el cambio.", "Redondea según tu margen meta.", "Combos y precio por unidad ayudan a vender.", "Nada de promociones engañosas."]
    },
    {
      id: "17-8", t: "Precios a la vista y reglas de Profeco", d: "Exhibir, respetar y no cobrar de más.", min: 30,
      preg: "¿Todos los productos de tu tienda tienen el precio a la vista?",
      obj: ["Conocer las obligaciones de exhibición de precios.", "Organizar el etiquetado de la tienda.", "Atender una queja de precio correctamente."],
      txt: `## Las reglas básicas
La **Ley Federal de Protección al Consumidor** obliga a:
- **Informar y respetar** precios y condiciones (art. 7) {oficial}.
- Mostrar de forma **notoria y visible** el **monto total** a pagar, con impuestos y cargos (art. 7 Bis) {oficial}.
- No cobrar comisión por pagar con tarjeta (criterio reiterado por Profeco; lección 8.3) {secundaria}.

## En la práctica
| Obligación | Cómo cumplir |
|---|---|
| Precio visible | Etiqueta en anaquel o en el producto; lista visible para productos tras el mostrador |
| Precio total | Con IVA incluido |
| Precio por kilo | En granel y frescos |
| Respetar el exhibido | Si hay diferencia, cobrar el menor exhibido |
| Promociones claras | Vigencia y condiciones visibles |

## Organizar el etiquetado
1. Una **etiqueta por producto** en el borde del anaquel, alineada con el producto.
2. **Mismo formato** en toda la tienda: nombre, presentación, precio (y precio por unidad si puedes).
3. **Lista de cambios**: cada vez que cambias un precio en el sistema, imprime o escribe la etiqueta y cámbiala ese día.
4. **Revisión semanal** de 20 etiquetas contra el sistema.

## Si un cliente se queja de un precio
1. Revisa el anaquel con él.
2. Si la etiqueta dice menos, **cobra lo exhibido** y agradece el aviso.
3. Corrige la etiqueta o el sistema de inmediato.
4. Anota el producto para revisar por qué no coincidía.

El cliente puede presentar una queja ante **Profeco**; es mejor resolver en la tienda.`,
      dentro: `Profeco realiza operativos de verificación de precios, sobre todo en temporadas como el Buen Fin o la cuesta de enero, y en 2017 inició un programa nacional de exhibición de precios y calibración de básculas en mercados {secundaria}. Las cadenas usan etiquetas impresas desde el sistema para evitar diferencias. La tiendita puede hacerlo con una impresora de etiquetas o etiquetas a mano bien hechas.`,
      ej: { tit: "La revisión semanal de etiquetas", txt: `Cada miércoles Toño revisa 20 etiquetas al azar contra el punto de venta. La primera semana encontró 6 diferencias (3 con precio viejo más bajo). Después de un mes, ninguna. Las quejas de clientes por precio desaparecieron.` },
      sim: "S8",
      vida: "Recorre tu tienda y cuenta cuántos productos no tienen precio visible. Etiquétalos esta semana empezando por los de mayor venta.",
      err: ["Productos sin precio «porque todos lo saben».", "Cambiar el sistema sin cambiar la etiqueta.", "Discutir con el cliente en lugar de respetar el exhibido."],
      ejer: [["La etiqueta dice $24.50 y el sistema $26. ¿Cuánto cobras?", "$24.50, y corriges la etiqueta o el sistema."], ["Menciona dos obligaciones de exhibición de precios.", "Precio total visible y respetar el precio exhibido (también precio por kilo en granel)."]],
      quiz: qz([
        ["vf", "El precio exhibido debe incluir impuestos.", true, "Monto total."],
        ["om", "Si la etiqueta es menor que el precio del sistema, cobras…", ["El del sistema", "El exhibido", "El promedio", "El del proveedor"], 1, "Se respeta el exhibido."],
        ["om", "¿Ante quién se queja un cliente por precios?", ["Profeco", "SAT", "IMSS", "Banxico"], 0, "Procuraduría Federal del Consumidor."],
        ["vf", "Los productos detrás del mostrador no necesitan precio visible.", false, "Se usa una lista visible."],
        ["om", "¿Cada cuánto conviene revisar etiquetas contra el sistema?", ["Cada semana una muestra", "Nunca", "Una vez al año", "Cada hora"], 0, "Revisión semanal."]
      ]),
      res: ["La ley exige mostrar y respetar el precio total.", "Etiqueta cada producto con el mismo formato.", "Cambia etiqueta y sistema el mismo día.", "Revisa muestras de etiquetas cada semana.", "Ante una queja, cobra lo exhibido y corrige."]
    }
  ]
});
