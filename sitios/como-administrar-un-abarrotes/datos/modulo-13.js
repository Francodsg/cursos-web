// M13. Control de inventario
registrarModulo({
  id: "m13", n: 13, nivel: 4, titulo: "Control de inventario", quizMin: 25, quizN: 20,
  objetivo: "Codificar productos (SKU y código de barras), hacer inventarios físicos completos y conteos cíclicos, llevar kárdex con costo promedio, comparar el inventario del sistema con el real, controlar productos a granel y valorar el inventario en dinero.",
  clave: "inventario sku codigo de barras conteo fisico conteo ciclico kardex costo promedio existencias sistema contra real ajuste granel kilo valor del inventario",
  actividades: ["Haz un conteo cíclico de tus 20 productos A con el [formato de conteo](#/formatos/conteo).", "Practica en el [simulador S16](#/simulacion/S16) cómo ajustar diferencias entre sistema y conteo."],
  sims: ["S16"], herr: ["C8", "C4"], gen: ["merma", "rotacion"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "¿Qué es un SKU?", ["Un código único para cada producto y presentación", "Un impuesto", "Una marca", "Un proveedor"], 0, "Stock Keeping Unit: unidad de inventario."],
    ["vf", "En un conteo cíclico se cuenta una parte del inventario cada semana.", true, "Así no se cierra la tienda para contar todo."],
    ["om", "El kárdex registra…", ["Entradas, salidas y existencia de cada producto", "Solo las ventas", "Los sueldos", "Los impuestos"], 0, "Es la tarjeta de movimientos."]
  ]),
  lecciones: [
    {
      id: "13-1", e: true, t: "Qué es un SKU y por qué codificar", d: "Cada producto y presentación con su propio código.", min: 30,
      preg: "La coca de 600 ml y la de 2 litros, ¿son el mismo producto para tu inventario?",
      obj: ["Definir SKU y su relación con el código de barras.", "Crear un catálogo de productos ordenado.", "Codificar productos sin código de barras."],
      txt: `Un **SKU** (*Stock Keeping Unit*, unidad de inventario) es un **código único** para cada producto **y cada presentación**. El refresco de 600 ml y el de 2 L son dos SKU distintos; el jabón de 150 g y el de 250 g, también.

## Código de barras
Casi todos los productos de marca traen un **código de barras** (EAN-13 en México, con 13 dígitos, o UPC). Puedes usarlo como SKU: el lector lo escanea y el sistema sabe qué producto es.

## Productos sin código
Pan suelto, frutas, verduras, granos a granel, productos de elaboración propia. Opciones:
- **Código interno** (por ejemplo «PAN-001», «FRU-PLATANO»).
- **Códigos cortos** que el cajero teclea (1001 = plátano).
- **Etiquetas** con código impreso desde la báscula o una impresora de etiquetas.

## El catálogo de productos
Cada SKU debe tener en tu sistema o lista:
| Campo | Ejemplo |
|---|---|
| Código | 7501055300075 |
| Descripción clara | Refresco cola 600 ml |
| Categoría | Refrescos |
| Proveedor principal | Refrescos (preventa) |
| Costo | $16.40 |
| Precio | $20.00 |
| Tasa de IVA | 16 % |
| Punto de reorden | 48 |
| Unidad | Pieza |

## Por qué importa
- Sin SKU no sabes cuánto vendes de **cada** presentación.
- Los errores de captura («cobré la de 2 L como 600 ml») generan diferencias de inventario y de dinero.
- Con un catálogo ordenado, los reportes de ventas por producto y categoría salen solos (M6 y M15).`,
      dentro: `Los supermercados manejan decenas de miles de SKU y cada uno tiene una ficha maestra compartida con el proveedor. Las tiendas de descuento como Neto y 3B tienen pocos SKU por categoría {secundaria}: menos códigos, menos errores, más control. La tiendita puede aprender de ambos: catálogo ordenado y sin SKU que no se venden.`,
      ej: { tit: "El catálogo de Doña Lupe", txt: `Doña Lupe da de alta sus 650 productos en su punto de venta en tres tardes: escanea los que tienen código y crea códigos internos para pan, frutas, granos y dulces sueltos (por ejemplo 2001 = frijol a granel por kilo). Descubre que tenía 7 SKU de cloro en 4 tamaños: se queda con 3.` },
      sim: "S16",
      vida: "Revisa una categoría de tu tienda y cuenta cuántos SKU tiene. ¿Todos se venden? ¿Todos tienen código y precio en tu sistema?",
      err: ["Usar el mismo código para presentaciones distintas.", "Descripciones vagas («refresco»).", "Productos sin costo capturado."],
      ejer: [["¿Cuántos SKU son la leche de 1 L y la de 1.5 L de la misma marca?", "Dos."], ["¿Cómo codificas el plátano que vendes por kilo?", "Con un código interno o un código corto que el cajero teclea o la báscula imprime."]],
      quiz: qz([
        ["vf", "Dos presentaciones del mismo producto comparten el mismo SKU.", false, "Cada presentación es un SKU."],
        ["om", "¿Qué tipo de código de barras es común en México?", ["EAN-13", "QR obligatorio", "Morse", "Ninguno"], 0, "13 dígitos."],
        ["om", "¿Qué campo NO suele tener la ficha de un producto?", ["Costo", "Precio", "Tasa de IVA", "El nombre del cliente"], 3, "El catálogo describe productos."],
        ["vf", "Con un catálogo ordenado se obtienen reportes de ventas por producto.", true, "Y por categoría."],
        ["om", "¿Cómo se codifica un producto sin código de barras?", ["No se puede", "Con un código interno", "Con el código de otro producto", "Con el precio"], 1, "O con etiqueta de báscula."]
      ]),
      res: ["Un SKU es un código único por producto y presentación.", "El código de barras puede servir como SKU.", "Los productos sin código llevan código interno.", "Cada SKU tiene costo, precio, IVA, categoría y reorden.", "Elimina SKU que no se venden."]
    },
    {
      id: "13-2", e: true, t: "Inventario físico: conteo completo", d: "Contar todo, una o dos veces al año, con método.", min: 40,
      preg: "¿Cuándo fue la última vez que contaste todo lo que hay en tu tienda?",
      obj: ["Planear y hacer un inventario físico completo.", "Valorizar el inventario a costo.", "Usarlo para calcular costo de lo vendido y merma."],
      txt: `El **inventario físico** es contar **todo** lo que hay en la tienda y la bodega en un momento. Se hace una o dos veces al año (por ejemplo al cierre del año) y cada vez que necesitas un dato exacto.

## Para qué sirve
- Saber cuánto dinero tienes en mercancía (balance, lección 7.7).
- Calcular el **costo de lo vendido** (inicial + compras − final).
- Medir la **merma** (M16).
- Ajustar el sistema a la realidad.

## Cómo hacerlo
**Antes**
1. Elige fecha y hora con poca venta (o cierra unas horas).
2. Ordena: junta productos iguales, limpia anaqueles.
3. Recibe todos los pedidos **antes**; ninguna entrada durante el conteo.
4. Prepara hojas de conteo por zona (anaquel 1, 2, refrigeradores, bodega) o usa el punto de venta.

**Durante**
5. Cuenta **por zonas**, de izquierda a derecha y de arriba abajo.
6. Trabaja en **parejas**: uno cuenta y otro anota.
7. Marca cada zona terminada con un papel o etiqueta.
8. Cuenta lo que esté en caja, refrigeradores, exhibidores y bodega.
9. **No vendas** durante el conteo de una zona; si vendes, anota la venta.

**Después**
10. Captura las cantidades.
11. **Valoriza a costo**: cantidad × costo unitario.
12. Compara con el sistema y revisa diferencias grandes (lección 13.5).
13. Ajusta el sistema con la autorización del dueño.

## Valorizar
| Producto | Cantidad | Costo | Valor |
|---|---|---|---|
| Refresco 600 ml | 86 | $16.40 | $1,410.40 |
| Leche 1 L | 34 | $22.50 | $765.00 |
| … | | | |
| **Total** | | | **$78,420** |`,
      dentro: `Las cadenas hacen inventarios físicos completos con equipos especializados y lectores, a veces de noche, y además conteos cíclicos frecuentes. En el modelo de comisionista de OXXO, la prensa ha reportado que el comisionista responde por el inventario {nv}: para quien opera así, el conteo es la base para saber si debe dinero o no.`,
      ej: { tit: "El primer inventario de Doña Lupe", txt: `Un domingo cierra de 15:00 a 19:00. Con Toño cuentan 6 zonas. Resultado: **$78,420** a costo. Su sistema decía $82,700: diferencia de **$4,280** (5.2 %), que analiza en la lección 13.5 y en M16.` },
      sim: "S16", herr: "C4",
      vida: "Programa tu próximo inventario físico completo. Haz un plano de la tienda con zonas numeradas para contarlas en orden.",
      err: ["Recibir mercancía durante el conteo.", "Contar sin zonas y duplicar o saltarse productos.", "Valorizar a precio de venta en lugar de costo."],
      ejer: [["Inventario inicial $70,000, compras $150,000, final $72,000. ¿Costo de lo vendido?", "$148,000."], ["¿A qué precio se valoriza el inventario?", "A costo."]],
      quiz: qz([
        ["vf", "Durante el inventario físico conviene seguir recibiendo pedidos.", false, "Se reciben antes."],
        ["om", "¿Cómo se trabaja mejor el conteo?", ["Solo y rápido", "En parejas: uno cuenta y otro anota", "Con los clientes", "Sin hojas"], 1, "Menos errores."],
        ["om", "¿A qué valor se registra el inventario?", ["Precio de venta", "Costo", "Precio del competidor", "Cero"], 1, "Costo."],
        ["num", "36 piezas a costo de $22.50. ¿Valor?", 810, "$", "36 × 22.50."],
        ["vf", "El inventario físico sirve para calcular el costo de lo vendido y la merma.", true, "Es su principal uso."]
      ]),
      res: ["El inventario físico es contar todo en un momento.", "Prepara, divide por zonas y cuenta en parejas.", "No recibas mercancía durante el conteo.", "Valoriza a costo.", "Compara con el sistema y ajusta con autorización."]
    },
    {
      id: "13-3", t: "Conteo cíclico", d: "Contar un poco cada semana para no esperar un año.", min: 30,
      preg: "¿Para qué esperar un año para descubrir que te faltan cigarros?",
      obj: ["Organizar conteos cíclicos por clase ABC.", "Registrar y corregir diferencias rápido.", "Detectar problemas antes de que crezcan."],
      txt: `El **conteo cíclico** consiste en contar **una parte** del inventario cada semana, de forma que todos los productos se cuentan varias veces al año sin cerrar la tienda.

## Qué contar y cada cuánto
Usa la clasificación **ABC** (M15):
| Clase | Qué son | Frecuencia sugerida |
|---|---|---|
| **A** | Pocos productos que hacen la mayor parte de la venta (refrescos, cerveza, cigarros, leche) | Cada semana |
| **B** | Venta media | Cada mes |
| **C** | Muchos productos de poca venta | Cada trimestre |

Además, cuenta con más frecuencia los productos **pequeños y caros** (cigarros, rastrillos, pilas, licores): son los más robados.

## Cómo hacerlo (15–20 minutos)
1. El sistema o tu lista indica qué productos toca contar.
2. Cuenta en un momento de poca venta, **sin mirar** lo que dice el sistema.
3. Compara con el sistema.
4. Si hay diferencia, **vuelve a contar** y busca causas: venta no registrada, recepción mal capturada, producto en otro lugar, robo.
5. Ajusta con autorización y anota la causa.

## Lo que ganas
- Diferencias pequeñas y recientes, fáciles de explicar.
- Detectas robos o errores en semanas, no en meses.
- El inventario del sistema se vuelve confiable para pedir (M15).`,
      dentro: `Las cadenas usan conteos cíclicos diarios en sus tiendas: el sistema genera una lista corta de productos a contar cada día, con énfasis en los de alto valor y alta merma. Es una de las razones por las que pueden operar con inventarios ajustados.`,
      ej: { tit: "Los cigarros de Doña Lupe", txt: `En el conteo semanal de clase A, el sistema dice 42 cajetillas de una marca y hay 36. La semana anterior cuadraban. Revisa: no hubo devoluciones ni recepciones. Mira la cámara de la caja: en dos ventas se entregaron cajetillas sin cobrarlas. Corrige el proceso y capacita (M23). Sin el conteo semanal, lo habría descubierto meses después.` },
      sim: "S16",
      vida: "Haz una lista de tus 20 productos A y de 10 productos pequeños y caros. Cuéntalos cada lunes y anota la diferencia.",
      err: ["Contar mirando la cifra del sistema.", "Ajustar sin investigar.", "Contar siempre los mismos productos y nunca los C."],
      ejer: [["¿Cada cuánto conviene contar los productos A?", "Cada semana."], ["El sistema dice 60 y cuentas 54. ¿Qué haces primero?", "Volver a contar y buscar causas antes de ajustar."]],
      quiz: qz([
        ["om", "El conteo cíclico consiste en…", ["Contar todo cada día", "Contar una parte del inventario cada semana", "No contar nunca", "Contar solo al cerrar"], 1, "Por rotación de productos."],
        ["vf", "Conviene contar mirando la cifra del sistema para ir más rápido.", false, "Sesga el conteo."],
        ["om", "¿Qué productos conviene contar más seguido?", ["Los A y los pequeños y caros", "Los que nadie compra", "Los de limpieza solamente", "Ninguno"], 0, "Mayor venta y mayor riesgo."],
        ["vf", "Los conteos cíclicos ayudan a detectar robos más rápido.", true, "Las diferencias se ven en semanas."],
        ["vf", "Toda diferencia se ajusta sin investigar.", false, "Primero se busca la causa."]
      ]),
      res: ["Cuenta una parte del inventario cada semana.", "A cada semana, B cada mes, C cada trimestre.", "Cuenta más seguido lo pequeño y caro.", "Cuenta sin mirar el sistema e investiga diferencias.", "Ajusta con autorización y anota la causa."]
    },
    {
      id: "13-4", t: "Kárdex y costo promedio", d: "La tarjeta de movimientos de cada producto.", min: 35,
      preg: "Compraste aceite a $36 y luego a $39. ¿Cuánto te cuesta la botella que vendes hoy?",
      obj: ["Llevar un kárdex de un producto.", "Calcular el costo promedio ponderado.", "Usar el costo correcto para precios y márgenes."],
      txt: `El **kárdex** es el registro de **entradas, salidas y existencia** de un producto, con su costo. Los puntos de venta lo llevan automáticamente; en papel se usa una tarjeta por producto (o solo para los productos A).

## Columnas del kárdex
| Fecha | Concepto | Entradas | Salidas | Existencia | Costo unitario | Costo promedio | Valor |
|---|---|---|---|---|---|---|---|

## Costo promedio ponderado
Cuando compras el mismo producto a precios distintos, el **costo promedio** combina lo que ya tenías con lo nuevo:

**Costo promedio = (valor de la existencia + valor de la compra) ÷ (piezas existentes + piezas compradas)**

## Ejemplo: aceite 1 L
| Fecha | Concepto | Entra | Sale | Existencia | Costo | Costo promedio | Valor |
|---|---|---|---|---|---|---|---|
| 01 | Saldo inicial | | | 10 | | $36.00 | $360.00 |
| 03 | Venta | | 4 | 6 | | $36.00 | $216.00 |
| 05 | Compra | 12 | | 18 | $39.00 | ($216 + $468) ÷ 18 = **$38.00** | $684.00 |
| 08 | Venta | | 8 | 10 | | $38.00 | $380.00 |

## Otros métodos
- **PEPS (FIFO)**: el costo de lo vendido es el de lo que entró primero. Coincide con la rotación física (M14).
- **Último costo**: muchas tiendas usan el costo de la última compra para fijar precios, lo cual es útil cuando los precios suben.

Para fijar **precios**, usa el costo más reciente (o el de reposición): si ya subió, tu próximo pedido costará más. Para **medir resultados**, el costo promedio o PEPS. Consulta con tu contador el método para efectos fiscales.`,
      dentro: `Los sistemas de las cadenas registran cada movimiento de cada SKU en cada tienda: entradas por recepción, salidas por venta, ajustes por merma, transferencias entre tiendas. Ese kárdex electrónico es la base de todos sus reportes. En la tiendita, el punto de venta hace lo mismo si cada movimiento se captura.`,
      ej: { tit: "Por qué Doña Lupe usa el último costo para el precio", txt: `El aceite le costaba $36; su precio era $46 (margen 21.7 %). La compra nueva fue a $39. Con costo promedio de $38 el margen parece 17.4 %, pero cuando se acabe lo viejo su costo real será $39 y el margen 15.2 %. Sube el precio a $49 (margen 20.4 % con costo de $39) en cuanto llega la mercancía nueva.` },
      sim: "S16", herr: "C8",
      vida: "Lleva un kárdex en papel de tu producto más vendido durante un mes. Verás claramente cuándo entra, cuándo sale y cuánto te cuesta.",
      err: ["No registrar las salidas por merma o consumo familiar.", "Fijar precios con un costo viejo.", "Mezclar presentaciones en un mismo kárdex."],
      ejer: [["Tienes 20 piezas a $10 y compras 30 a $12. ¿Costo promedio?", "(200 + 360) ÷ 50 = $11.20."], ["¿Qué costo conviene usar para fijar el precio cuando el costo sube?", "El costo más reciente o de reposición."]],
      quiz: qz([
        ["num", "10 piezas a $20 y compras 10 a $24. ¿Costo promedio?", 22, "$", "(200 + 240) ÷ 20."],
        ["om", "El kárdex registra…", ["Entradas, salidas y existencia con su costo", "Solo precios de venta", "Sueldos", "Clientes"], 0, "Por producto."],
        ["vf", "PEPS asigna el costo de lo que entró primero.", true, "Primeras entradas, primeras salidas."],
        ["vf", "Para fijar precios cuando el costo sube conviene usar el costo más antiguo.", false, "Conviene el más reciente."],
        ["om", "¿Qué salidas también deben registrarse en el kárdex?", ["Merma y consumo familiar", "Ninguna", "Solo ventas con tarjeta", "Las del vecino"], 0, "Para que la existencia cuadre."]
      ]),
      res: ["El kárdex registra entradas, salidas, existencia y costo.", "Costo promedio = valor total ÷ piezas totales.", "PEPS usa el costo de lo que entró primero.", "Para precios, usa el costo más reciente.", "Registra también merma y consumo familiar."]
    },
    {
      id: "13-5", t: "Inventario del sistema contra el real", d: "Explicar y ajustar diferencias con orden.", min: 35,
      preg: "El sistema dice que tienes 30 y en el anaquel hay 25. ¿Cuál cifra es la verdadera?",
      obj: ["Clasificar las causas de diferencias de inventario.", "Investigar una diferencia con método.", "Hacer ajustes autorizados y documentados."],
      txt: `La cifra **real** es la del conteo. Pero la diferencia con el sistema es **información**: dice que algo pasó.

## Causas de diferencias
| Faltante (hay menos que el sistema) | Sobrante (hay más que el sistema) |
|---|---|
| Robo externo o interno | Recepción no capturada |
| Merma no registrada (caducado, roto) | Venta cobrada con otro código |
| Consumo familiar sin anotar | Devolución al proveedor no hecha |
| Venta cobrada con otro código (de un producto parecido) | Error de conteo |
| Recepción capturada de más | Producto guardado en otro lugar |
| Error de conteo | |

Nota: una venta cobrada con el código equivocado produce **un faltante en un producto y un sobrante en otro**. Si ves ese par, ya encontraste la causa.

## Pasos para investigar
1. **Recontar**.
2. Revisar **recepciones** recientes (¿se capturó bien?).
3. Revisar **ventas** del producto y de productos parecidos.
4. Revisar **devoluciones y mermas** registradas.
5. Buscar en **otros lugares** (bodega, exhibidor, refrigerador).
6. Si no hay explicación y el producto es atractivo, revisar **cámaras** y procesos (M23).

## El ajuste
- Lo autoriza el dueño o la encargada.
- Se registra con **motivo**: merma, robo, error de captura, consumo familiar.
- Los ajustes por merma y robo alimentan tu indicador de **merma** (M16).

## Precisión del inventario
**Precisión = productos contados sin diferencia ÷ productos contados × 100**. Una meta razonable al empezar: 90 % en productos A.`,
      dentro: `Las cadenas miden la «exactitud de inventario» de cada tienda y la usan como indicador de desempeño del equipo. Si el sistema no es confiable, el reabasto automático falla: llegan productos que sobran y faltan los que se venden. Por eso cuidan cada captura.`,
      ej: { tit: "La diferencia de $4,280 de Doña Lupe", txt: `| Causa | Monto a costo |
|---|---|
| Caducados no registrados (lácteos, pan) | $1,350 |
| Consumo familiar sin anotar | $980 |
| Cigarros (dos ventas sin cobrar, lección 13.3) | $620 |
| Refresco 2 L cobrado como 600 ml | $460 (faltante en 2 L) y −$300 (sobrante en 600 ml) |
| Sin explicar | $1,170 |
| **Total** | **$4,280** |

Ahora sabe dónde actuar: caducidad (M14), consumo familiar (lección 5.1), caja (M23).` },
      sim: "S16",
      vida: "En tu siguiente conteo, anota la causa de cada diferencia en una columna. En un mes verás cuál es tu causa principal.",
      err: ["Ajustar sin motivo.", "Pensar que toda diferencia es robo.", "No revisar el par faltante-sobrante de productos parecidos."],
      ejer: [["Hay faltante en jabón de 250 g y sobrante igual en jabón de 150 g. ¿Causa probable?", "Se cobró la presentación equivocada."], ["Contaste 50 productos y 44 cuadraron. ¿Precisión?", "88 %."]],
      quiz: qz([
        ["om", "¿Cuál cifra es la real?", ["La del sistema", "La del conteo", "La del proveedor", "La del mes pasado"], 1, "El conteo físico."],
        ["om", "Un faltante en un producto y un sobrante igual en otro parecido indica…", ["Robo", "Venta con código equivocado", "Merma", "Nada"], 1, "Error de captura."],
        ["vf", "Los ajustes deben registrarse con motivo y autorización.", true, "Para medir la merma."],
        ["num", "Contaste 40 productos y 34 cuadraron. ¿Precisión en %?", 85, "%", "34 ÷ 40."],
        ["vf", "Toda diferencia de inventario es robo.", false, "Hay muchas causas."]
      ]),
      res: ["El conteo es la cifra real; la diferencia es información.", "Las causas incluyen robo, merma, errores de captura y consumo familiar.", "Investiga en orden antes de ajustar.", "Ajusta con motivo y autorización.", "Mide la precisión del inventario."]
    },
    {
      id: "13-6", t: "Productos a granel y por kilo", d: "Frijol, azúcar, jamón, queso y frutas: control por peso.", min: 30,
      preg: "Compraste un bulto de 50 kg de frijol. ¿Cuántos kilos venderás realmente?",
      obj: ["Controlar productos que se venden por peso.", "Medir el rendimiento y la merma del granel.", "Fijar precios por kilo que consideren la merma."],
      txt: `Los productos a granel (frijol, arroz, azúcar, jamón, queso, frutas, verduras, dulces sueltos) tienen tres retos:
1. **Se pesan en cada venta** (báscula confiable, lección 3.6).
2. **Pierden peso o se maltratan** (humedad, rebanadas que sobran, fruta golpeada).
3. **Se regalan gramos** sin darse cuenta.

## Rendimiento
**Rendimiento = kilos vendidos ÷ kilos comprados × 100**

Un jamón de 3 kg puede rendir 2.85 kg en rebanadas por las orillas y el último trozo: **95 %**.

## Control
- Pesa lo que **recibes** (no confíes solo en la etiqueta).
- Registra ventas por kilo en el punto de venta con la báscula.
- Al terminar un bulto o una pieza, compara kilos vendidos contra kilos comprados.

## Precio por kilo considerando la merma
Si el rendimiento es menor al 100 %, tu costo real por kilo vendido es mayor:

**Costo real por kilo = costo por kilo ÷ rendimiento**

Jamón a $160 el kilo con rendimiento de 95 %: 160 ÷ 0.95 = **$168.42** por kilo vendido. Si quieres 30 % de margen: 168.42 ÷ 0.70 = **$240.60**.

## Buenas prácticas
- Recipientes cerrados contra humedad y plagas.
- Pesar con **tara** del recipiente o papel.
- No redondear «a favor del cliente» de forma sistemática: 20 g de más en cada venta es merma.
- Etiquetar fecha de apertura de las piezas de jamón y queso.`,
      dentro: `Los supermercados miden el rendimiento de cada pieza de salchichonería y de cada caja de frutas. Saben cuánto se recorta, cuánto se pierde y cuánto se vende, y ajustan sus precios por kilo con esos datos. La sección de frescos suele ser la de mayor merma de un súper.`,
      ej: { tit: "El frijol de Doña Lupe", txt: `Compra un bulto de 50 kg a $26 el kilo ($1,300). Vende 48.2 kg (se pierde algo de polvo, piedritas y humedad): rendimiento **96.4 %**. Costo real por kilo vendido: 26 ÷ 0.964 = **$26.97**. Lo vende a $32: margen real 15.7 % (no 18.8 % como creía).` },
      herr: "C4",
      vida: "Elige un producto a granel y, desde el próximo bulto o pieza, registra cuántos kilos vendes. Calcula su rendimiento real.",
      err: ["No pesar lo que se recibe.", "Calcular el margen sin considerar el rendimiento.", "Redondear siempre a favor del cliente."],
      ejer: [["Compras 20 kg y vendes 18.5 kg. ¿Rendimiento?", "92.5 %."], ["Queso a $120 el kilo con rendimiento de 90 %. ¿Costo real por kilo vendido?", "$133.33."]],
      quiz: qz([
        ["num", "Compras 40 kg y vendes 38 kg. ¿Rendimiento en %?", 95, "%", "38 ÷ 40."],
        ["num", "Costo $100 el kilo y rendimiento 80 %. ¿Costo real por kilo vendido?", 125, "$", "100 ÷ 0.80."],
        ["vf", "El rendimiento menor a 100 % aumenta el costo real por kilo vendido.", true, "Por eso el precio debe considerarlo."],
        ["om", "¿Qué hacer al recibir un bulto?", ["Confiar en la etiqueta", "Pesarlo", "Abrirlo y mezclarlo", "Nada"], 1, "Para comparar después."],
        ["vf", "Dar 20 g de más en cada venta no afecta.", false, "Se acumula como merma."]
      ]),
      res: ["El granel se controla por peso.", "Rendimiento = kilos vendidos ÷ kilos comprados.", "Costo real por kilo = costo ÷ rendimiento.", "Fija precios considerando el rendimiento.", "Pesa al recibir y no regales gramos."]
    },
    {
      id: "13-7", t: "Inventario en dinero contra en piezas", d: "Cuánto vale lo que tienes y cuánto debería valer.", min: 30,
      preg: "¿Tienes mucho o poco inventario? ¿Cómo lo sabes?",
      obj: ["Medir el inventario en pesos y en días de venta.", "Fijar un nivel objetivo de inventario.", "Identificar exceso o falta de inventario por categoría."],
      txt: `Contar piezas dice **qué** hay; valorizar dice **cuánto dinero** hay detenido. Ambos importan.

## Inventario en días
**Días de inventario = inventario a costo ÷ costo de lo vendido por día**

Si tienes $78,000 a costo y tu costo de lo vendido es $5,476 al día: 78,000 ÷ 5,476 = **14.2 días**.

## ¿Mucho o poco?
| Situación | Señal |
|---|---|
| Muchos días de inventario | Dinero detenido, riesgo de caducidad, anaqueles saturados |
| Pocos días | Riesgo de faltantes; muchos pedidos pequeños |

No hay un número ideal para todos; depende de la frecuencia de entregas. Si la mayoría de tus proveedores entregan cada semana, un nivel de 10 a 20 días suele ser razonable para una tienda de abarrotes {nv}. Compara contigo mismo y por categoría.

## Por categoría
| Categoría | Inventario a costo | Costo de lo vendido por día | Días |
|---|---|---|---|
| Refrescos | $5,200 | $1,450 | 3.6 |
| Abarrotes básicos | $24,000 | $790 | 30.4 |
| Limpieza | $14,500 | $370 | 39.2 |
| Fiesta y temporada | $9,000 | $40 | **225** |

La última fila es dinero dormido: liquidar con promoción (M18) y no recomprar.

## Nivel objetivo
Fija un **inventario objetivo** en pesos (por ejemplo 15 días de costo de venta) y revísalo cada mes. Si sube sin que suban las ventas, estás comprando de más.`,
      dentro: `Las cadenas reportan a sus inversionistas sus «días de inventario» y los vigilan porque cada día de más es dinero inmovilizado en miles de tiendas. Las tiendas de descuento suelen operar con muy pocos días gracias a su surtido corto {secundaria}.`,
      ej: { tit: "Doña Lupe fija su meta", txt: `Su inventario: $78,420; costo de lo vendido diario: $5,476 → 14.3 días. Fija una meta de **13 días** ($71,000) sin perder disponibilidad de los productos A: reduce temporada y limpieza lenta, y mantiene refrescos y básicos completos. Libera unos $7,400 para su fondo de emergencia.` },
      herr: "C8",
      vida: "Calcula tus días de inventario totales y los de tres categorías. Elige la categoría con más días y haz un plan para bajarla.",
      err: ["Medir el inventario solo en piezas.", "Tener muchos días de inventario en productos de baja venta.", "Reducir inventario de productos A y quedarse sin ellos."],
      ejer: [["Inventario $60,000 y costo de lo vendido diario $4,000. ¿Días de inventario?", "15 días."], ["Una categoría tiene $6,000 y vende a costo $50 diarios. ¿Días?", "120 días."]],
      quiz: qz([
        ["num", "Inventario $45,000 y costo de lo vendido diario $3,000. ¿Días de inventario?", 15, "días", "45,000 ÷ 3,000."],
        ["vf", "Muchos días de inventario significan dinero detenido.", true, "Y riesgo de caducidad."],
        ["om", "¿Qué hacer con una categoría con 200 días de inventario?", ["Comprar más", "Liquidar con promoción y no recomprar", "Subir precios", "Esconderla"], 1, "Liberar efectivo."],
        ["vf", "Conviene bajar el inventario de los productos A aunque se agoten.", false, "Los A no deben faltar."],
        ["om", "¿Con qué se compara el nivel de inventario?", ["Con tu propia tienda y por categoría", "Con el vecino", "Con un número fijo para todos", "Con nada"], 0, "Depende de tus entregas."]
      ]),
      res: ["Mide el inventario en pesos y en días.", "Días = inventario a costo ÷ costo de lo vendido diario.", "Analiza por categoría.", "Fija un inventario objetivo.", "Libera dinero de categorías lentas sin descuidar los A."]
    },
    {
      id: "13-8", t: "Práctica: conteo de la bodega", d: "Un conteo cíclico completo de principio a fin.", min: 35,
      preg: "¿Puedes contar 30 productos, encontrar las diferencias y explicarlas en una hora?",
      obj: ["Aplicar el procedimiento de conteo cíclico.", "Explicar diferencias con sus causas.", "Calcular la precisión y el valor de las diferencias."],
      txt: `Practica con el simulador [S16](#/simulacion/S16) o con tu propia bodega.

## El ejercicio
1. **Lista**: 30 productos (20 A y 10 pequeños y caros).
2. **Conteo ciego**: anota lo que cuentas sin ver el sistema.
3. **Comparación**: sistema contra conteo.
4. **Investigación**: para cada diferencia, revisa recepciones, ventas, devoluciones, mermas y productos parecidos.
5. **Clasificación**: anota la causa (robo, merma, error de captura, consumo familiar, sin explicar).
6. **Ajuste**: con autorización.
7. **Indicadores**:
   - Precisión = productos sin diferencia ÷ 30.
   - Diferencia neta en pesos (faltantes − sobrantes) a costo.
   - Diferencia absoluta en pesos.

## Ejemplo de hoja
| Producto | Sistema | Conteo | Dif. | Costo | Dif. $ | Causa |
|---|---|---|---|---|---|---|
| Cerveza lata 355 ml | 96 | 96 | 0 | $15.80 | $0 | — |
| Cigarros marca X | 40 | 37 | −3 | $78.00 | −$234 | Sin explicar (revisar cámara) |
| Pilas AA 2 pzas | 18 | 16 | −2 | $34.00 | −$68 | Robo probable (exhibidor sin vigilancia) |
| Leche 1 L | 30 | 33 | +3 | $22.50 | +$67.50 | Recepción no capturada |
| Yogur 1 L | 12 | 9 | −3 | $31.00 | −$93 | Caducados no registrados |

## Después del conteo
- Corrige **procesos**, no solo cifras: si la recepción no se capturó, ¿quién debía hacerlo?
- Mueve productos muy robados a la vista del mostrador (M20 y M23).
- Repite la próxima semana y compara la precisión.`,
      dentro: `En las cadenas, el resultado de los conteos cíclicos genera acciones automáticas: un producto con diferencias repetidas se pasa a «alto riesgo» y se cuenta diario, o se cambia de lugar. Puedes aplicar la misma regla en tu tienda.`,
      ej: { tit: "Resultado del ejemplo", txt: `De 5 productos de la hoja, 1 sin diferencia → precisión de **20 %** en la muestra (en los 30 productos completos fue 77 %). Diferencia neta: −234 − 68 + 67.50 − 93 = **−$327.50**. Diferencia absoluta: **$462.50**.` },
      sim: "S16",
      vida: "Haz este ejercicio con 30 productos de tu tienda esta semana. Guarda la hoja y repítelo en un mes.",
      err: ["Contar con la cifra del sistema a la vista.", "Ajustar sin anotar causas.", "Repetir el conteo sin cambiar procesos."],
      ejer: [["Diferencias a costo: −$120, +$40, −$60. ¿Neta y absoluta?", "Neta −$140; absoluta $220."], ["De 30 productos, 24 cuadraron. ¿Precisión?", "80 %."]],
      quiz: qz([
        ["num", "Diferencias: −$200, +$50. ¿Diferencia absoluta?", 250, "$", "200 + 50."],
        ["num", "De 30 productos, 27 cuadraron. ¿Precisión en %?", 90, "%", "27 ÷ 30."],
        ["vf", "Después del conteo hay que corregir procesos, no solo cifras.", true, "Para que no se repita."],
        ["om", "¿Qué hacer con productos pequeños muy robados?", ["Ponerlos a la vista del mostrador", "Ponerlos junto a la salida", "Quitar el precio", "Esconderlos en la bodega sin control"], 0, "Menos oportunidad de robo."],
        ["vf", "En el conteo ciego no se mira el sistema.", true, "Así el conteo es honesto."]
      ]),
      res: ["Conteo ciego, comparación, investigación, clasificación y ajuste.", "Mide precisión, diferencia neta y absoluta.", "Anota la causa de cada diferencia.", "Corrige procesos.", "Repite y compara."]
    }
  ]
});
