// M18. Promociones y surtido
registrarModulo({
  id: "m18", n: 18, nivel: 5, titulo: "Promociones y surtido", quizMin: 25, quizN: 20,
  objetivo: "Conocer los tipos de promoción, calcular si una promoción gana o pierde, aprovechar promociones pagadas por el proveedor, decidir cuántos y cuáles productos tener, aprender de las marcas propias del descuento, usar productos gancho y planear un calendario comercial.",
  clave: "promocion 2x1 3x2 descuento combo regalo promocion pagada por el proveedor surtido cuantos productos marcas propias neto 3b productos gancho calendario comercial",
  actividades: ["Evalúa tu última promoción con [C13](#/herramienta/C13).", "Juega el [simulador S10](#/simulacion/S10) y encuentra la promoción que más utilidad deja.", "Arma tu calendario comercial del año."],
  sims: ["S10"], herr: ["C13"], gen: ["promo", "margen"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["num", "Un 2×1 equivale a un descuento por pieza de…", 50, "%", "Pagas una de dos."],
    ["vf", "Una promoción que solo baja el precio sin atraer más ventas casi siempre pierde.", true, "La utilidad por pieza baja."],
    ["om", "Un producto gancho es…", ["Uno con precio atractivo que atrae clientes", "Uno caducado", "Uno sin precio", "Uno de bodega"], 0, "Atrae tráfico."]
  ]),
  lecciones: [
    {
      id: "18-1", e: true, t: "Tipos de promoción", d: "2×1, descuentos, combos, regalos y más.", min: 35,
      preg: "¿Qué promoción te ha funcionado mejor y cómo lo sabes?",
      obj: ["Conocer los tipos de promoción.", "Identificar el objetivo de cada una.", "Elegir la promoción según el objetivo."],
      txt: `Una promoción debe tener un **objetivo**. Sin objetivo, solo regalas margen.

## Tipos y objetivos
| Promoción | Ejemplo | Objetivo típico |
|---|---|---|
| **Descuento %** | 15 % en detergente | Mover inventario, atraer |
| **2×1, 3×2** | Lleva 3, paga 2 | Subir unidades por ticket |
| **Segundo a mitad** | La segunda a 50 % | Subir unidades con menos sacrificio que el 2×1 |
| **Combo** | Torta + refresco $50 | Subir ticket; vender un producto de margen con uno de tráfico |
| **Regalo con compra** | Encendedor con 2 cajetillas | Atraer sin bajar precio visible |
| **Precio especial por tiempo** | Pan a mitad después de las 20:00 | Evitar merma |
| **Lealtad** | Tarjeta de sellos: 10 cafés, 1 gratis | Repetición (M21) |
| **Promoción del proveedor** | Producto gratis por volumen | Mejorar costo (lección 18.3) |

## Equivalencias útiles
- **2×1** = 50 % de descuento por pieza.
- **3×2** = 33.3 % por pieza.
- **Segundo a mitad** = 25 % por pieza (si llevan dos).

## Elegir según el objetivo
- ¿Quieres **más clientes**? Producto gancho visible (lección 18.6).
- ¿Quieres **ticket más alto**? Combos y segundo a mitad.
- ¿Quieres **liberar inventario**? Descuento con fecha límite.
- ¿Quieres **evitar merma**? Precio especial por caducidad u hora.

## Reglas
- Vigencia y condiciones **visibles**.
- Respeta la promoción anunciada.
- Mide el resultado (lección 18.2).`,
      dentro: `Las cadenas planean promociones con los proveedores, que muchas veces las pagan total o parcialmente. Las tiendas de conveniencia usan mucho combos («café + pan») y 2×1 de bebidas pagados por el fabricante. La pregunta para la tiendita siempre es: ¿quién paga la promoción y qué se gana?`,
      ej: { tit: "Tres promociones de Doña Lupe", txt: `1. **Combo** «Torta + refresco $50» (antes $55): sube ventas de tortas 30 %.
2. **Pan a mitad después de las 20:00**: la merma de pan baja a la mitad.
3. **Segundo detergente a mitad**: vende 40 % más unidades con menos sacrificio que un 2×1.` },
      sim: "S10", herr: "C13",
      vida: "Antes de tu próxima promoción, escribe en una línea su objetivo y cómo vas a medir si lo logró.",
      err: ["Hacer promociones sin objetivo.", "Usar 2×1 en productos de margen bajo.", "No poner vigencia."],
      ejer: [["¿A qué descuento por pieza equivale un 3×2?", "33.3 %."], ["¿Qué promoción usarías para evitar merma de pan?", "Precio especial por hora (por ejemplo, después de las 20:00)."]],
      quiz: qz([
        ["num", "¿A qué descuento por pieza equivale «segundo a mitad» si llevan dos?", 25, "%", "Pagas 1.5 de 2."],
        ["om", "¿Qué promoción sube el ticket?", ["Combo", "Ninguna", "Cerrar temprano", "Quitar precios"], 0, "Vende dos productos juntos."],
        ["vf", "Toda promoción debe tener vigencia y condiciones visibles.", true, "Y se respeta."],
        ["om", "Para evitar merma conviene…", ["Precio especial por caducidad u hora", "Subir precio", "Esconder el producto", "Nada"], 0, "Recuperar algo antes de perderlo."],
        ["vf", "Una promoción sin objetivo es una buena idea si «se ve bonita».", false, "Solo regala margen."]
      ]),
      res: ["Toda promoción necesita un objetivo.", "2×1 = 50 %, 3×2 = 33.3 %, segundo a mitad = 25 %.", "Combos suben ticket; precio por hora evita merma.", "Vigencia y condiciones visibles.", "Mide el resultado."]
    },
    {
      id: "18-2", e: true, t: "Calcular si una promoción gana o pierde", d: "Cuántas piezas más necesitas vender.", min: 40,
      preg: "Bajas 15 % el precio de un producto. ¿Cuántas piezas más tienes que vender para ganar lo mismo?",
      obj: ["Calcular la utilidad con y sin promoción.", "Obtener las ventas necesarias para no perder.", "Incluir el efecto en otros productos."],
      txt: `## La cuenta básica
1. **Utilidad normal por pieza** = precio − costo.
2. **Utilidad con promoción por pieza** = precio con descuento − costo.
3. **Utilidad normal del periodo** = utilidad por pieza × piezas normales.
4. **Piezas necesarias** = utilidad normal del periodo ÷ utilidad con promoción por pieza.

## Ejemplo
Precio $30, costo $22, vendes 100 piezas al mes, descuento 15 %:
- Utilidad normal: $8 × 100 = **$800**.
- Precio con promoción: $25.50 → utilidad por pieza **$3.50**.
- Piezas necesarias: 800 ÷ 3.50 = **229** (¡más del doble!).

Un descuento de 15 % en un producto con margen de 27 % exige **vender 129 % más** solo para quedar igual.

## Regla rápida
**Aumento necesario de ventas ≈ descuento ÷ (margen − descuento)** (con margen y descuento como fracción del precio).
Margen 0.267, descuento 0.15: 0.15 ÷ 0.117 = **1.28 → 128 % más**.

Si el descuento es igual o mayor que el margen, **pierdes en cada pieza** y ningún volumen lo arregla.

## Lo que puede justificar la promoción
- **El proveedor la paga** (lección 18.3).
- **Atrae clientes** que compran otros productos (ticket completo).
- **Evita merma** de producto que se iba a tirar.
- **Libera dinero** detenido en productos hueso.

Mide antes y después: piezas del producto, número de tickets y ticket promedio durante la promoción.

Calcula con [C13](#/herramienta/C13) y prueba en [S10](#/simulacion/S10).`,
      dentro: `En las cadenas, cada promoción se evalúa con datos: ventas incrementales, efecto en categorías relacionadas («canibalización») y quién pagó qué. Muchas promociones que se ven en tiendas grandes las financia el fabricante con fondos de mercadotecnia. Sin ese apoyo, muchas no serían rentables.`,
      ej: { tit: "El 2×1 que casi hunde a Doña Lupe", txt: `Hizo 2×1 en un jugo de $18 con costo de $13. Vendía 60 al mes con utilidad de $300. Con 2×1, cada par le dejaba 18 − 26 = **−$8**: perdía en cada venta. Vendió 140 piezas (70 pares) y **perdió $560**. Ahora calcula antes con C13.` },
      sim: "S10", herr: "C13",
      vida: "Calcula con C13 la última promoción que hiciste. ¿Ganó o perdió? ¿Atrajo clientes?",
      err: ["Hacer descuentos mayores que el margen.", "Medir solo las piezas vendidas y no la utilidad.", "Olvidar el efecto en otros productos."],
      ejer: [["Precio $20, costo $15, 100 piezas, descuento 10 %. ¿Piezas necesarias?", "Utilidad normal $500; con promoción $3 por pieza; 167 piezas."], ["Margen 20 % y descuento 25 %. ¿Qué pasa?", "Se pierde en cada pieza: ningún volumen lo arregla."]],
      quiz: qz([
        ["num", "Precio $50, costo $40, 50 piezas al mes, descuento 10 %. ¿Piezas necesarias para ganar lo mismo?", 100, "piezas", "Normal: $10 × 50 = $500. Con promoción el precio es $45 y la utilidad $5 por pieza: 500 ÷ 5 = 100 piezas."],
        ["vf", "Si el descuento es mayor que el margen, se pierde en cada pieza.", true, "No hay volumen que lo arregle."],
        ["om", "¿Qué puede justificar una promoción que pierde en el producto?", ["Que atraiga clientes que compran otros productos", "Que sea bonita", "Que la pida el vecino", "Nada"], 0, "Ticket completo, merma, proveedor."],
        ["num", "Precio $10, costo $7, descuento 20 %. ¿Utilidad por pieza con promoción?", 1, "$", "8 − 7."],
        ["vf", "Basta medir cuántas piezas se vendieron para saber si una promoción funcionó.", false, "Hay que medir la utilidad."]
      ]),
      res: ["Compara utilidad con y sin promoción.", "Piezas necesarias = utilidad normal ÷ utilidad con promoción.", "Si el descuento ≥ margen, pierdes en cada pieza.", "Puede valer la pena si el proveedor paga, atrae clientes o evita merma.", "Mide utilidad, tickets y ticket promedio."]
    },
    {
      id: "18-3", t: "Promociones pagadas por el proveedor", d: "Cuando el descuento sale de otro bolsillo.", min: 30,
      preg: "El vendedor te propone un 2×1 de botanas. ¿Quién paga la botana gratis?",
      obj: ["Distinguir promociones propias y pagadas por el proveedor.", "Negociar apoyos promocionales.", "Documentar y cobrar los apoyos."],
      txt: `## Tipos de apoyo del proveedor
| Apoyo | Cómo funciona |
|---|---|
| **Producto gratis** | Por cada X piezas compradas, te dan Y gratis (baja tu costo) |
| **Descuento en factura** | Precio menor por un periodo |
| **Bonificación posterior** | Nota de crédito al cumplir una meta |
| **Producto para la promoción** | El fabricante entrega el producto «de regalo» que tú das al cliente |
| **Material** | Exhibidores, letreros, degustaciones |

## La pregunta clave
**¿Mi costo baja tanto como el descuento que doy al cliente?**
- Si el fabricante te da 1 caja gratis por cada caja (2×1 en costo) y tú haces 2×1 al cliente, tu margen **no cambia**.
- Si te da 10 % de descuento y tú das 2×1 (50 %), **pierdes** la diferencia.

## Negociar
- Pide que la promoción venga **con apoyo** proporcional.
- Pide material (letreros) para que la promoción se vea.
- Acuerda **qué pasa con el producto sobrante** al terminar.

## Documentar
- Producto gratis: que venga en la **factura con precio $0** o en una nota.
- Bonificaciones: **nota de crédito** (lección 10.4).
- Registra la entrada del producto gratis en el inventario con costo cero (o el costo promedio baja).

## Cuidado
Algunos apoyos vienen con **condiciones**: exclusividad, metas de compra, espacio preferente. Calcula si te conviene (lección 1.8).`,
      dentro: `En las cadenas, gran parte de las promociones visibles están financiadas por los fabricantes a través de acuerdos anuales. Los fabricantes también ofrecen promociones a tenderos por sus apps (BEES, Juntos+) {secundaria}. Para la tiendita, la clave es que el apoyo llegue completo y documentado.`,
      ej: { tit: "El 2×1 de botanas bien hecho", txt: `El proveedor ofrece: por cada caja de 20 bolsas, 20 bolsas gratis, para hacer 2×1 al cliente. Costo normal $11 por bolsa, precio $15. Con el apoyo, el costo de cada par es $11 y el precio $15: **mismo margen por par** que una bolsa normal, y vende el doble de bolsas. Pide que las 20 gratis vengan en la factura con precio $0.` },
      sim: "S10", herr: "C13",
      vida: "Pregunta a tus tres proveedores principales qué apoyos promocionales tienen este mes y en qué condiciones.",
      err: ["Hacer un 2×1 cuando el proveedor solo da 10 %.", "No documentar el producto gratis.", "Aceptar exclusividades sin calcular."],
      ejer: [["El proveedor te da 10 % de descuento y tú das 2×1. ¿Pierdes o ganas margen?", "Pierdes: das 50 % y recibes 10 %."], ["¿Cómo se documenta una bonificación posterior?", "Con una nota de crédito."]],
      quiz: qz([
        ["vf", "Si el proveedor te da producto gratis igual a lo que regalas, tu margen no cambia.", true, "El apoyo cubre la promoción."],
        ["om", "¿Cómo debe venir el producto gratis?", ["En la factura con precio $0 o en nota", "Sin ningún papel", "En efectivo", "Con otro proveedor"], 0, "Documentado."],
        ["vf", "Todas las promociones del proveedor son gratis para la tienda.", false, "Algunas vienen con condiciones o apoyo parcial."],
        ["om", "¿Qué conviene acordar al final de una promoción?", ["Qué pasa con el producto sobrante", "Nada", "Subir el precio", "Cerrar la tienda"], 0, "Evita quedarte con inventario."],
        ["om", "Las apps de los fabricantes también ofrecen…", ["Promociones para tenderos", "Préstamos personales", "Seguros de vida", "Nada"], 0, "Como BEES o Juntos+."]
      ]),
      res: ["Los proveedores pueden pagar promociones.", "Compara tu baja de costo con el descuento que das.", "Pide material y apoyo proporcional.", "Documenta producto gratis y bonificaciones.", "Revisa condiciones como exclusividad."]
    },
    {
      id: "18-4", t: "Surtido: cuántos productos y cuáles", d: "Tener lo que se pide, sin llenarse de lo que no se vende.", min: 35,
      preg: "¿Tienes más productos de los que necesitas o te faltan los que te piden?",
      obj: ["Definir el surtido básico de una tienda.", "Decidir amplitud y profundidad del surtido.", "Revisar el surtido con datos."],
      txt: `## Amplitud y profundidad
- **Amplitud**: cuántas **categorías** tienes (abarrotes, lácteos, limpieza, frutas, papelería…).
- **Profundidad**: cuántas **opciones** por categoría (marcas, tamaños, sabores).

Una tiendita gana con **amplitud de lo básico** (que el cliente resuelva su compra de diario) y **poca profundidad** (1–3 opciones por producto).

## El surtido básico
Productos que **nunca** deben faltar en una tienda de abarrotes de colonia (adapta a tu zona):
- Leche, huevo, tortilla, pan de caja, azúcar, sal, aceite, arroz, frijol, café, harina.
- Refrescos, agua, cerveza (si tienes permiso), cigarros.
- Papel higiénico, jabón, detergente, cloro, pasta dental.
- Botanas y dulces principales.
- Pilas, focos, encendedores, veladoras (urgencia).

## Cómo decidir qué agregar o quitar
| Agregar si… | Quitar si… |
|---|---|
| Lo piden varios clientes (lista de faltantes) | No se vende en 90 días |
| Complementa algo que ya vendes | Su margen y su venta son bajos (C) |
| Tiene buena rotación en la zona | Duplica otra opción que se vende más |
| Tienes espacio rentable | Ocupa un espacio que podría usar un producto A |

## Revisión trimestral
1. Reporte de ventas por producto (ABC, M15).
2. Lista de faltantes y productos pedidos.
3. Productos sin venta (lección 14.6).
4. Decide: entran X productos, salen Y productos.`,
      dentro: `Las tiendas de descuento como Neto y 3B tienen surtidos cortos, con pocas opciones por categoría y muchas marcas propias {secundaria}. Los supermercados tienen surtidos profundos. La tienda de conveniencia tiene un surtido corto de impulso y urgencia. La tiendita debe elegir: amplitud de lo básico de su colonia y poca profundidad.`,
      ej: { tit: "La revisión de surtido de Doña Lupe", txt: `- Entran 12 productos: pedidos repetidos (pañales talla 3, alimento para gato, cubrebocas, tostadas, agua de 10 L…).
- Salen 31 productos: sin venta en 90 días o duplicados (3 marcas de cloro, 4 sabores de galletas que casi no se venden…).
Resultado: 19 productos menos, más espacio para los A y menos dinero detenido.` },
      sim: "S10",
      vida: "Haz tu lista de surtido básico con 40–60 productos. Revisa hoy cuáles te faltan.",
      err: ["Tener muchas marcas de todo.", "Quitar básicos por tener margen bajo.", "Agregar productos sin quitar otros."],
      ejer: [["¿Qué es la profundidad del surtido?", "Cuántas opciones hay dentro de cada categoría."], ["Menciona dos razones para quitar un producto.", "No se vende en 90 días y duplica otra opción que se vende más."]],
      quiz: qz([
        ["om", "La amplitud del surtido es…", ["Cuántas categorías tienes", "Cuántas opciones por categoría", "El tamaño del local", "El número de empleados"], 0, "Categorías."],
        ["vf", "Una tiendita gana con amplitud de lo básico y poca profundidad.", true, "Resuelve la compra de diario."],
        ["om", "¿Cuándo conviene agregar un producto?", ["Cuando varios clientes lo piden", "Cuando el vendedor insiste", "Siempre", "Nunca"], 0, "Lista de faltantes."],
        ["vf", "Conviene revisar el surtido cada trimestre.", true, "Con ventas, faltantes y productos sin venta."],
        ["om", "¿Qué formato tiene surtido corto con muchas marcas propias?", ["Tienda de descuento", "Hipermercado", "Club de precio de lujo", "Mercado público"], 0, "Neto, 3B, Bara."]
      ]),
      res: ["Amplitud = categorías; profundidad = opciones.", "La tiendita necesita amplitud de lo básico y poca profundidad.", "Ten un surtido básico que nunca falte.", "Agrega lo pedido, quita lo que no rota.", "Revisa cada trimestre."]
    },
    {
      id: "18-5", t: "Marcas propias: la lección de Neto y 3B", d: "Por qué las cadenas crean sus marcas y qué puede hacer una tiendita.", min: 30,
      preg: "¿Por qué el aceite de marca propia de una cadena es más barato?",
      obj: ["Explicar qué es una marca propia.", "Entender su efecto en precio y margen.", "Identificar alternativas para la tiendita."],
      txt: `Una **marca propia** (o marca blanca) es un producto que fabrica un tercero para que la cadena lo venda **con su nombre**. Ejemplos en México: marcas propias de supermercados y de tiendas de descuento.

## Por qué funcionan
| Para la cadena | Para el cliente |
|---|---|
| Mejor margen (no paga publicidad de marca) | Precio más bajo |
| Controla el precio y el surtido | Calidad aceptable o buena |
| Diferencia: solo se consigue ahí | Ahorro en básicos |

Tiendas Neto usa marcas propias para reducir costos y controlar precios {secundaria}; 3B y Bara siguen modelos parecidos de surtido corto {secundaria}.

## Lo que la tiendita puede hacer
No puedes crear una marca nacional, pero puedes:
- **Granel**: frijol, arroz, azúcar, botanas, dulces y semillas a granel bien presentados, con tu etiqueta.
- **Productos locales**: tostadas, salsas, pan, dulces regionales de productores de la zona (con factura o nota y cumpliendo etiquetado).
- **Preparados propios**: aguas frescas, tortas, café.
- **Segunda marca**: tener la marca líder y una alternativa económica en los básicos, para el cliente que busca precio.

## Cuidados
- Productos locales: verifica que cumplan con **etiquetado** y **higiene** y que el proveedor sea formal.
- Tu nombre queda en el producto: la calidad es tu reputación.`,
      dentro: `Las marcas propias son una de las palancas más importantes del modelo de descuento: con ellas, una cadena puede ofrecer el precio más bajo y aun así tener margen. Para la tiendita, el equivalente es el granel y los productos locales, donde el cliente compara menos y el margen puede ser mayor.`,
      ej: { tit: "El frijol con etiqueta de Doña Lupe", txt: `Doña Lupe empaca frijol del bulto en bolsas de 1 kg con una etiqueta sencilla «Abarrotes Doña Lupe — frijol negro — fecha de empaque». Costo real $26.97 (con rendimiento), precio $33 (margen 18 %). La marca líder empacada le deja 12 %. Las bolsas se venden bien porque el producto se ve limpio y es más barato que la marca.` },
      vida: "Elige un producto a granel que ya vendas y prueba empacarlo en porciones con una etiqueta limpia. Mide su venta y su margen.",
      err: ["Empacar sin higiene ni fecha.", "Vender productos locales sin verificar su etiquetado.", "Quitar la marca líder sin ofrecer alternativa."],
      ejer: [["Menciona dos ventajas de la marca propia para una cadena.", "Mejor margen y control del precio (también diferenciación)."], ["¿Qué puede hacer una tiendita en lugar de una marca propia?", "Granel empacado con su etiqueta, productos locales o preparados propios."]],
      quiz: qz([
        ["om", "¿Qué es una marca propia?", ["Un producto fabricado por un tercero que la cadena vende con su nombre", "Una marca famosa", "Un impuesto", "Un proveedor"], 0, "También llamada marca blanca."],
        ["vf", "Las marcas propias permiten a las cadenas de descuento ofrecer precios bajos con margen.", true, "No pagan publicidad de marca."],
        ["om", "¿Qué es la versión de «marca propia» de una tiendita?", ["Granel empacado con su etiqueta", "Copiar el logo de una marca famosa", "Vender sin etiqueta", "Nada"], 0, "Con higiene y fecha."],
        ["vf", "Los productos locales deben cumplir etiquetado e higiene.", true, "Tu reputación depende de ello."],
        ["om", "Tener una segunda marca económica en los básicos sirve para…", ["El cliente que busca precio", "Pagar menos IVA", "Aumentar la merma", "Nada"], 0, "Ofrece opción."]
      ]),
      res: ["La marca propia da mejor margen y precio bajo.", "Neto, 3B y Bara la usan en su modelo de descuento.", "La tiendita puede usar granel empacado y productos locales.", "Cuida higiene, etiquetado y fecha.", "Ofrece una alternativa económica en los básicos."]
    },
    {
      id: "18-6", t: "Productos gancho", d: "Un precio atractivo que trae clientes a toda la tienda.", min: 30,
      preg: "¿Qué producto hace que la gente elija tu tienda en lugar de otra?",
      obj: ["Elegir productos gancho.", "Calcular cuánto cuesta y cuánto trae.", "Exhibirlos para que generen ventas de otros productos."],
      txt: `Un **producto gancho** (en inglés *loss leader* o líder de tráfico) tiene un precio muy atractivo, a veces con margen muy bajo, para **atraer clientes** que compran otros productos.

## Buenos candidatos
- Muy **conocidos** y de compra **frecuente**: huevo, tortilla, leche, pan de caja, refresco de 2 L, garrafón de agua.
- Que el cliente **recuerde** el precio.
- Que lleven a comprar **complementos** (tortilla → crema, queso; huevo → jamón, pan).

## Cómo hacerlo
1. Elige **uno o dos** productos (no todos).
2. Ponles un precio igual o un poco mejor que la competencia de proximidad.
3. **Exhíbelos al fondo** o en un punto que obligue a pasar frente a otros productos (M20).
4. Coloca los **complementos** cerca.
5. Anúncialo: letrero en la puerta, redes (M21).

## Cuánto cuesta y cuánto trae
| Concepto | Ejemplo |
|---|---|
| Huevo: margen normal | $4 por kilo |
| Huevo gancho: margen | $1.50 por kilo |
| Kilos vendidos al día | 40 (antes 30) |
| Margen que dejas de ganar en los 30 kg que ya vendías | 30 × $2.50 = $75 al día (los 10 kg extra dejan $15 más) |
| Clientes extra | 15 al día con ticket de $70 y margen 22 % = $231 |
| **Resultado** | 231 + 15 − 75 = **≈ +$171 al día** |

Mide durante un mes: clientes, ticket y ventas totales, no solo del producto gancho.

## Riesgos
- Que el cliente compre **solo el gancho**.
- Que la competencia responda y entren en guerra de precios.
- Vender por debajo del costo de forma sostenida: revísalo con tu contador y considera el margen total.`,
      dentro: `Los supermercados anuncian ofertas de frutas y verduras, huevo o carne para atraer tráfico; las tiendas de conveniencia usan promociones de café o refresco. El principio es el mismo: un producto conocido con precio atractivo que trae clientes que compran más.`,
      ej: { tit: "El garrafón de Doña Lupe", txt: `Pone el garrafón de agua al mismo precio que la purificadora y con entrega a domicilio. Cada cliente de garrafón compra en promedio $45 adicionales. Con 18 garrafones al día, el ticket adicional deja unos $178 diarios de utilidad bruta.` },
      sim: "S9",
      vida: "Elige un producto gancho para tu tienda, ponle precio competitivo y mide un mes: clientes, ticket y ventas totales.",
      err: ["Poner muchos productos gancho.", "Exhibir el gancho junto a la puerta y la caja.", "No medir si trajo clientes."],
      ejer: [["Menciona tres buenos candidatos a producto gancho.", "Huevo, tortilla, leche (también garrafón, pan de caja, refresco de 2 L)."], ["¿Dónde conviene exhibir el gancho?", "Al fondo o en un punto que haga pasar al cliente frente a otros productos."]],
      quiz: qz([
        ["om", "Un producto gancho debe ser…", ["Conocido y de compra frecuente", "Raro", "Caro", "De temporada"], 0, "El cliente recuerda su precio."],
        ["vf", "Conviene tener muchos productos gancho.", false, "Uno o dos."],
        ["om", "¿Qué se mide para evaluar un gancho?", ["Clientes, ticket y ventas totales", "Solo sus piezas", "El clima", "El IVA"], 0, "Lo que trae a la tienda."],
        ["vf", "Los complementos del gancho conviene exhibirlos cerca.", true, "Suben el ticket."],
        ["om", "¿Cuál es un riesgo del producto gancho?", ["Que el cliente compre solo el gancho", "Que se vea bonito", "Que suba el margen", "Ninguno"], 0, "Por eso se mide."]
      ]),
      res: ["El gancho atrae clientes con precio atractivo.", "Elige productos conocidos y frecuentes.", "Exhíbelo para que el cliente recorra la tienda.", "Coloca complementos cerca.", "Mide clientes, ticket y ventas totales."]
    },
    {
      id: "18-7", t: "Calendario comercial anual", d: "Planear surtido, promociones y exhibición mes por mes.", min: 35,
      preg: "¿Preparas la tienda antes de cada temporada o te enteras cuando ya llegó?",
      obj: ["Construir un calendario comercial anual.", "Planear surtido y promociones por temporada.", "Coordinar inventario, efectivo y personal."],
      txt: `El **calendario comercial** junta en una hoja las temporadas, las promociones y lo que hay que preparar (lección 5.5).

## Calendario base (adáptalo a tu región)
| Mes | Temporada | Surtido y promociones | Preparar |
|---|---|---|---|
| Enero | Cuesta de enero, Reyes | Básicos a buen precio; rosca (bajo pedido) | Efectivo de diciembre; actualizar precios por IEPS |
| Febrero | Candelaria, 14 de febrero | Tamales (según la zona), chocolates, flores | Pedidos especiales |
| Marzo–abril | Cuaresma, Semana Santa | Atún, sardina, pescado; botanas y bebidas para viaje | Ajustar compras si la zona se vacía |
| Abril–junio | Calor | Bebidas frías, hielo, helados | Refrigeración y congelador |
| Mayo | 10 de mayo | Pastel, flores, regalos pequeños | Exhibición especial |
| Junio | Día del Padre, fútbol | Botanas, cerveza, carbón | Inventario de fin de semana |
| Agosto | Regreso a clases | Útiles, lunch, jugos, galletas | Surtido escolar desde julio |
| Septiembre | Fiestas patrias | Botanas, refrescos, desechables, tostadas | Pedido grande con plazo |
| Octubre–noviembre | Día de Muertos | Pan de muerto, veladoras, flor, dulces | Pedidos especiales |
| Noviembre | Buen Fin | Promociones propias en básicos | Comparar con cadenas |
| Diciembre | Posadas, Navidad, Año Nuevo | Ponche, piñatas, desechables, refrescos, sidra | Inventario extra; apartar efectivo para enero; vigilancia |

## Para cada temporada
1. **Surtido**: qué agregar y cuánto (con ventas del año anterior).
2. **Proveedores**: pedidos con plazo y promociones pagadas.
3. **Exhibición**: lugar especial a la vista (M20).
4. **Efectivo**: flujo de esas semanas (M5).
5. **Personal**: más horas o apoyo (M22).
6. **Seguridad**: más vigilancia en temporadas de mucho efectivo (M23).
7. **Después**: qué sobró y qué hacer con ello.`,
      dentro: `Las cadenas planean sus temporadas con meses de anticipación junto con los fabricantes: el regreso a clases se negocia en primavera y la Navidad en verano. Una tiendita puede hacer un calendario de una hoja y revisarlo cada mes.`,
      ej: { tit: "Fiestas patrias de Doña Lupe", txt: `Con el calendario: el 25 de agosto pide botanas, refrescos y desechables con 15 días de plazo y producto gratis del proveedor; arma una mesa tricolor a la entrada el 1 de septiembre; aparta $8,000 en su flujo. Resultado: ventas de la semana 38 % arriba y casi sin sobrantes.` },
      sim: "S10",
      vida: "Imprime el calendario base, ajústalo a tu zona y pégalo en la trastienda. Revisa cada mes el que sigue.",
      err: ["Prepararse cuando la temporada ya empezó.", "No revisar qué sobró de la temporada anterior.", "Pagar de contado toda la mercancía de temporada."],
      ejer: [["¿Cuándo conviene preparar el surtido de regreso a clases?", "Desde julio."], ["Menciona cuatro cosas a preparar en cada temporada.", "Surtido, proveedores, exhibición y efectivo (también personal y seguridad)."]],
      quiz: qz([
        ["om", "¿Qué se prepara para la cuesta de enero?", ["Efectivo apartado en diciembre", "Más inventario de fiesta", "Contratar a muchos", "Nada"], 0, "Las ventas bajan."],
        ["vf", "Conviene preparar la temporada cuando ya empezó.", false, "Con anticipación."],
        ["om", "¿Qué temporada pide surtido escolar?", ["Regreso a clases", "Semana Santa", "Día de Muertos", "Navidad"], 0, "Agosto."],
        ["vf", "Después de cada temporada hay que revisar qué sobró.", true, "Y decidir qué hacer con ello."],
        ["om", "¿Qué conviene negociar para la mercancía de temporada?", ["Plazo y promoción pagada", "Pago por adelantado", "Exclusividad sin calcular", "Nada"], 0, "Cuida el flujo."]
      ]),
      res: ["El calendario comercial junta temporadas, surtido y promociones.", "Prepara surtido, proveedores, exhibición, efectivo, personal y seguridad.", "Usa ventas del año anterior.", "Negocia plazo y apoyo en temporada.", "Revisa qué sobró al terminar."]
    }
  ]
});
