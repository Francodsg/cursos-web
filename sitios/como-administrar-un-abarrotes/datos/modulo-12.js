// M12. Compras y proveedores
registrarModulo({
  id: "m12", n: 12, nivel: 4, titulo: "Compras y proveedores", quizMin: 25, quizN: 20,
  objetivo: "Conocer los tipos de proveedor (preventa, distribuidor, mayorista, central de abasto, club de precio), decidir dónde comprar, usar las apps de pedidos, negociar, recibir mercancía correctamente, hacer órdenes de compra, evaluar ofertas por volumen y comprar con ética.",
  clave: "compras proveedores preventa autoventa distribuidor mayorista mayoreo central de abasto club de precio costco smart final bees juntos+ negociar recepcion de mercancia orden de compra lista de faltantes descuento por volumen lote economico etica",
  actividades: ["Haz la ficha de tus 10 proveedores principales con el [formato de orden de compra](#/formatos/orden-compra): días de visita, plazo de pago, pedido mínimo y contacto.", "Compara el costo puesto en tu tienda de tus 10 productos A con dos proveedores."],
  sims: ["S5", "S16"], herr: ["C17", "C3"], gen: ["reorden"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["rel", "Relaciona cada proveedor con su forma de trabajar.", [["Preventa", "Un vendedor toma el pedido y otro día lo entregan"], ["Autoventa", "El camión llega con producto y vende en el momento"], ["Mayorista", "Vas tú a comprar a su bodega"], ["Club de precio", "Compras con membresía en presentaciones grandes"]], "Cada uno tiene ventajas distintas."],
    ["vf", "Al recibir mercancía conviene revisar cantidades, fechas de caducidad y precios contra la nota.", true, "Es el momento de detectar errores."],
    ["om", "¿Qué conviene comparar entre proveedores?", ["Solo el precio de lista", "El costo puesto en tu tienda, plazo, frecuencia y servicio", "El color del camión", "El nombre del vendedor"], 1, "El costo total y las condiciones."]
  ]),
  lecciones: [
    {
      id: "12-1", e: true, t: "Tipos de proveedor", d: "Preventa, autoventa, distribuidor, mayorista, central de abasto y club de precio.", min: 35,
      preg: "¿Cuántos proveedores distintos llegan a tu tienda en una semana?",
      obj: ["Distinguir los tipos de proveedor de una tienda.", "Identificar ventajas y desventajas de cada uno.", "Armar el mapa de proveedores de tu tienda."],
      txt: `Una tienda de abarrotes típica trabaja con **10 a 30 proveedores**. Se agrupan así:

| Tipo | Cómo funciona | Ejemplos de productos | Ventaja | Desventaja |
|---|---|---|---|---|
| **Preventa** del fabricante | Un vendedor visita, toma el pedido y otro día lo entregan | Refrescos, cerveza, botanas, lácteos | Precio de fabricante, promociones, comodatos | Pedido mínimo; días fijos de visita |
| **Autoventa / reparto** | El camión llega con producto y vende en el momento | Pan, tortilla, botanas, hielo | Producto fresco; pagas lo que recibes | Precio fijo; depende de su ruta |
| **Distribuidor** | Empresa que vende muchas marcas y entrega | Abarrotes, limpieza, dulces | Muchas marcas en un pedido | Margen del distribuidor en el precio |
| **Mayorista** (bodega de abarrotes) | Vas a su bodega o te entrega con pedido grande | Abarrotes en general | Precios de mayoreo | Tu tiempo y transporte |
| **Central de abasto** | Mercado mayorista de frescos | Frutas, verduras, granos | Precio y frescura | Ir temprano, transporte, merma |
| **Club de precio / mayoreo sin membresía** | Compras en presentaciones grandes | Abarrotes, limpieza | Ofertas | Membresía (en clubes), presentaciones grandes |
| **Apps B2B** | Pides en el celular y te entregan | Cerveza (BEES), refrescos (Juntos+), otros | Comodidad, promociones | Dependencia de una marca |

## Tu mapa de proveedores
Para cada proveedor anota:
- Productos que te surte.
- Días de visita o de entrega.
- Pedido mínimo.
- Plazo de pago (lección 7.2).
- Contacto y forma de pedido.
- Calificación de servicio (puntualidad, faltantes, cambios de producto dañado).

## ¿Pocos o muchos?
- **Pocos proveedores**: más volumen con cada uno (mejores condiciones), menos tiempo recibiendo.
- **Muchos**: más opciones de precio, pero más trabajo y más facturas.
Lo sano es tener **un proveedor principal y uno alterno** para tus productos A.`,
      dentro: `Las cadenas tienen centros de distribución propios: los proveedores entregan en una gran bodega y la cadena reparte a sus tiendas. Así cada tienda recibe pocas entregas al día. La tiendita no tiene esa ventaja, pero puede reducir visitas agrupando proveedores y usando apps de pedido.`,
      ej: { tit: "El mapa de proveedores de Doña Lupe (extracto)", txt: `| Proveedor (ficticio) | Productos | Visita | Pago | Calificación |
|---|---|---|---|---|
| Refrescos (preventa) | Refrescos, aguas | Lunes y jueves | Contra entrega | 5/5 |
| Panificadora (autoventa) | Pan de caja y dulce | Diario | Consignación | 4/5 |
| Distribuidora El Ancla | Abarrotes, limpieza | Martes | 15 días | 3/5 (faltantes) |
| Mayorista del centro | Granos, enlatados | Ella va los sábados | Contado | 4/5 |` },
      herr: "C17",
      vida: "Haz tu mapa de proveedores con las columnas de la lección y pégalo junto al teléfono de la tienda.",
      err: ["Depender de un solo proveedor para un producto A.", "No saber el día de visita de cada proveedor.", "Comparar proveedores solo por precio."],
      ejer: [["¿Qué tipo de proveedor deja el pan en consignación y pasa diario?", "Autoventa o reparto."], ["Menciona una ventaja de la preventa del fabricante.", "Precio de fabricante, promociones o comodatos."]],
      quiz: qz([
        ["om", "¿Qué proveedor toma el pedido un día y entrega otro?", ["Preventa", "Autoventa", "Central de abasto", "Club de precio"], 0, "Separa venta y entrega."],
        ["om", "¿Dónde se compran frutas y verduras a mayoreo?", ["Central de abasto", "Preventa de refrescos", "BEES", "Club de precio solamente"], 0, "Mercado mayorista de frescos."],
        ["vf", "Conviene tener un proveedor alterno para los productos A.", true, "Para no quedarte sin ellos."],
        ["vf", "Las cadenas reciben mercancía de cada proveedor directamente en cada tienda siempre.", false, "Usan centros de distribución."],
        ["om", "¿Qué app usa Grupo Modelo con tenderos?", ["Juntos+", "BEES", "Loyverse", "SICAR"], 1, "Juntos+ es de Coca-Cola FEMSA."]
      ]),
      res: ["Hay preventa, autoventa, distribuidor, mayorista, central, club y apps.", "Cada tipo tiene ventajas y costos.", "Haz tu mapa de proveedores.", "Ten principal y alterno para los productos A.", "Agrupa proveedores para ahorrar tiempo."]
    },
    {
      id: "12-2", t: "Comprar en club de precio, mayoreo sin membresía o mayorista", d: "Cuándo conviene ir tú y cuándo esperar al repartidor.", min: 30,
      preg: "En el club de precio el aceite está $3 más barato que con tu distribuidor. ¿Siempre conviene ir?",
      obj: ["Calcular el costo puesto en tienda.", "Comparar club, mayoreo y distribuidor.", "Decidir una ruta de compras eficiente."],
      txt: `## Costo puesto en tienda
**Costo puesto = precio de compra + transporte + tu tiempo + merma por transporte + costo del dinero**

| Componente | Cómo estimarlo |
|---|---|
| Transporte | Gasolina, pasaje o flete |
| Tu tiempo | Horas fuera × lo que vale tu hora (o lo que pagas a quien cubre la tienda) |
| Merma | Productos dañados en el trayecto |
| Costo del dinero | Si pagas de contado y el distribuidor da crédito (lección 7.3) |

## Las opciones
- **Club de precio** (Costco, Sam's Club, City Club): membresía anual (en Costco México, alrededor de $600 la Dorada o Negocio {secundaria}). Ofertas buenas en algunas marcas; presentaciones grandes.
- **Mayoreo sin membresía** (como Smart & Final en el noroeste {secundaria}, o bodegas regionales): sin cuota, precios de medio mayoreo.
- **Mayorista local**: conoce a los tenderos, a veces da crédito.

## Cuándo conviene ir tú
- Productos de **alta rotación** con diferencia de precio importante.
- Cuando juntas **muchos productos** en una sola vuelta.
- Ofertas de temporada que sí vas a vender pronto.

## Cuándo no
- Pocos productos y diferencia pequeña.
- Cuando dejas la tienda sola o cerrada.
- Si el distribuidor da **crédito** y el club no.

## Una ruta eficiente
Haz **una sola vuelta semanal** con una lista basada en tus puntos de reorden (M15), en un horario de pocas ventas.`,
      dentro: `Costco basa su modelo en la membresía y en un surtido corto con precios bajos {secundaria}. Muchos tenderos son clientes de clubes de precio, pero los clubes no están diseñados para surtir tiendas: las presentaciones son de consumo familiar grande. Por eso los mayoristas sin membresía y los distribuidores siguen siendo clave para la tiendita.`,
      ej: { tit: "La vuelta del sábado de Doña Lupe", txt: `| | Distribuidor | Mayorista (ella va) |
|---|---|---|
| Lista de 25 productos | $8,420 | $7,890 |
| Transporte | $0 | $160 |
| Tiempo (3 h × $100 que paga a Toño por cubrir) | $0 | $300 |
| Crédito | 15 días | Contado |
| **Costo puesto** | **$8,420** | **$8,350** |

La diferencia es solo $70 y pierde 15 días de crédito. Decide comprar con el distribuidor y solo ir al mayorista para granos, donde la diferencia es grande.` },
      herr: "C17",
      vida: "Calcula el costo puesto en tienda de tu última vuelta al mayorista. ¿Realmente ahorraste?",
      err: ["Comparar solo precio de etiqueta.", "Ir por pocos productos.", "Perder crédito por ahorrar unos pesos."],
      ejer: [["Ahorras $250 en precio, gastas $120 en transporte y 2 horas que valen $80 cada una. ¿Conviene?", "No: 250 − 120 − 160 = −$30."]],
      quiz: qz([
        ["om", "Costo puesto en tienda = …", ["Solo el precio", "Precio + transporte + tiempo + merma + costo del dinero", "Precio − IVA", "Precio × 2"], 1, "El costo real."],
        ["vf", "Siempre conviene ir al club de precio si un producto está más barato.", false, "Depende del costo puesto."],
        ["vf", "Perder el crédito del distribuidor tiene un costo.", true, "Afecta tu flujo."],
        ["om", "¿Cuándo conviene ir tú a comprar?", ["Por un solo producto", "Con muchos productos de alta rotación y diferencia importante", "Siempre", "Nunca"], 1, "Así se reparte el costo de la vuelta."],
        ["num", "Ahorro de precio $400, transporte $150, tiempo $150. ¿Ahorro neto?", 100, "$", "400 − 150 − 150."]
      ]),
      res: ["Compara con el costo puesto en tienda.", "Club con membresía, mayoreo sin membresía y mayorista tienen pros y contras.", "Conviene ir con muchos productos de alta rotación.", "No pierdas crédito por ahorros pequeños.", "Haz una sola vuelta semanal con lista."]
    },
    {
      id: "12-3", t: "Pedidos por app: BEES, Juntos+ y otras", d: "Pedir en el celular sin perder el control.", min: 30,
      preg: "La app del proveedor te sugiere pedir 12 cajas. ¿Le haces caso?",
      obj: ["Usar las apps B2B de los fabricantes.", "Aprovechar promociones y puntos sin comprar de más.", "Proteger tu información y tus cuentas."],
      txt: `Los grandes fabricantes tienen aplicaciones para que el tendero pida directo:
- **BEES** de Grupo Modelo: maneja el 96 % de los pedidos de su canal tradicional; en México atiende alrededor de 300 mil usuarios al mes {secundaria}.
- **Juntos+** de Coca-Cola FEMSA: cerca del 17 % de sus ventas pasan por la plataforma {secundaria}.
- Otros fabricantes y distribuidores tienen apps o pedidos por WhatsApp.

## Ventajas
- Pedir a cualquier hora, sin esperar al vendedor.
- Ver precios, promociones y puntos.
- Historial de compras y facturas.
- Programar entregas.

## Riesgos
- **Sugerencias de pedido**: la app sugiere con base en tus compras y en lo que conviene al fabricante. Revisa con **tu** punto de reorden (M15).
- **Promociones por volumen**: «lleva 10 y te regalamos 1» conviene solo si vendes las 11 antes de que se acumulen o caduquen (lección 12.7).
- **Exclusividades**: algunas promociones piden no vender la competencia.
- **Datos**: el fabricante conoce tus compras. Úsalo a tu favor para negociar.

## Buenas prácticas
1. Antes de pedir, **revisa tu existencia** real.
2. Calcula el pedido: (punto de reorden − existencia) + venta hasta la próxima entrega.
3. Revisa la **promoción** con la calculadora [C13](#/herramienta/C13) o [C17](#/herramienta/C17).
4. Al recibir, compara con lo pedido (lección 12.5).
5. Cuida tu **usuario y contraseña**; nadie del fabricante debe pedírtelos por teléfono.`,
      dentro: `Grupo Modelo informó que usa inteligencia artificial para analizar el comportamiento de cada tienda y dar recomendaciones personalizadas en BEES {secundaria}; Coca-Cola FEMSA creó Juntos+ Advisor con el mismo fin {secundaria}. Del lado de la cadena, esto se llama «reabasto sugerido». La diferencia es que la cadena decide con sus datos; tú también debes decidir con los tuyos.`,
      ej: { tit: "La sugerencia de BEES y la decisión de Doña Lupe", txt: `La app sugiere 14 cajas de cerveza para el fin de semana. Doña Lupe revisa: tiene 6 cajas, vende 9 por fin de semana normal y su punto de reorden es 8. Pide (8 − 6) + 9 = **11 cajas**. Es puente y espera más venta: sube a 13. No compra la promoción de «lleva 20» porque se quedaría con 7 cajas el lunes.` },
      herr: "C3",
      vida: "La próxima vez que pidas por app, antes de confirmar, cuenta tu existencia y calcula tu pedido en papel. Compara con la sugerencia.",
      err: ["Aceptar la sugerencia sin revisar existencias.", "Comprar promociones por volumen que no vas a vender.", "Dar tu contraseña de la app por teléfono."],
      ejer: [["Punto de reorden 10, existencia 4, venta hasta la próxima entrega 12. ¿Cuánto pides?", "(10 − 4) + 12 = 18."]],
      quiz: qz([
        ["vf", "La sugerencia de pedido de la app siempre es la cantidad correcta para tu tienda.", false, "Revísala con tus datos."],
        ["om", "¿Qué porcentaje de pedidos del canal tradicional maneja BEES según la prensa?", ["17 %", "50 %", "96 %", "100 %"], 2, "Según DPL News."],
        ["vf", "Las apps de los fabricantes conocen tus compras.", true, "Úsalo a tu favor para negociar."],
        ["om", "Antes de pedir por app conviene…", ["Revisar tu existencia real", "Pedir el doble", "Nada", "Cerrar la tienda"], 0, "Y calcular con tu punto de reorden."],
        ["vf", "Un empleado del fabricante puede pedirte tu contraseña por teléfono.", false, "Nunca la compartas.", true]
      ]),
      res: ["BEES y Juntos+ facilitan pedidos y promociones.", "Revisa la sugerencia con tu existencia y tu punto de reorden.", "Evalúa promociones por volumen antes de aceptarlas.", "Cuida exclusividades y datos.", "Protege tu usuario y contraseña."]
    },
    {
      id: "12-4", t: "Negociar precio, plazo y devoluciones", d: "Qué pedir a un proveedor y cómo pedirlo.", min: 35,
      preg: "¿Alguna vez le has pedido algo a un proveedor además de «¿qué promociones hay?»?",
      obj: ["Identificar qué se puede negociar con un proveedor.", "Preparar una negociación con datos.", "Cerrar acuerdos por escrito."],
      txt: `## Qué se puede negociar
| Tema | Ejemplos |
|---|---|
| **Precio** | Descuento por volumen, precio especial en temporada |
| **Plazo** | De contado a 7 o 15 días (lección 7.2) |
| **Pedido mínimo** | Bajarlo para pedir más seguido y con menos inventario |
| **Frecuencia** | Una visita más por semana en temporada |
| **Devoluciones** | Cambio de producto dañado o caducado |
| **Exhibición** | Exhibidores, refrigeradores, material |
| **Promociones** | Producto gratis, descuentos pagados por el proveedor (M18) |
| **Capacitación** | Sobre categorías, acomodo, sistema |

## Cómo prepararte
1. **Tus números**: cuánto le compras al mes, desde cuándo, puntualidad de pago.
2. **Alternativas**: otra cotización o proveedor (no amenaces si no es cierto).
3. **Prioridad**: qué es lo más importante para ti (por ejemplo, plazo más que precio).
4. **Lo que puedes ofrecer**: pedidos más grandes, exhibición preferente, pago por transferencia.

## En la conversación
- Empieza por la relación: «Llevamos dos años trabajando y siempre pago puntual».
- Pide algo concreto: «Quiero pasar a 15 días de crédito».
- Escucha qué necesita el vendedor (metas, espacio).
- Busca un intercambio: «Si me das 15 días, te doy el espacio junto a la caja».
- **Por escrito**: confirma en un mensaje o en la nota de pedido.

## Devoluciones y cambios
Acordar cómo se cambian los productos **dañados o caducados** es tan importante como el precio. Productos como pan, lácteos y botanas suelen tener esquemas de cambio; pregúntalo y anótalo (M16).`,
      dentro: `Las cadenas negocian cada año «acuerdos comerciales» con sus proveedores: descuentos, plazos, pago por espacio, promociones y devoluciones. Un tendero no tiene ese poder, pero puede **unirse** con otros (compras en grupo, lección 27.8) o negociar con datos de su punto de venta. Un vendedor también tiene metas que cumplir.`,
      ej: { tit: "Doña Lupe negocia con la distribuidora", txt: `Prepara: compra $14,000 al mes desde hace 18 meses, nunca se ha atrasado, y tiene una cotización de otro distribuidor 3 % más barata en 8 productos.
Pide: crédito de 15 días y cambio de producto dañado en la siguiente visita.
Ofrece: pedido fijo semanal y pago por transferencia.
Resultado: 15 días de crédito y cambio de dañados; el precio se queda igual.` },
      vida: "Elige un proveedor y prepara esta semana una negociación con la lista de la lección. Pide una sola cosa concreta.",
      err: ["Negociar sin datos.", "Pedir todo al mismo tiempo.", "No dejar nada por escrito."],
      ejer: [["Menciona cuatro temas negociables con un proveedor.", "Precio, plazo, pedido mínimo y devoluciones (también frecuencia, exhibición, promociones)."]],
      quiz: qz([
        ["vf", "Con un proveedor solo se puede negociar el precio.", false, "También plazo, devoluciones, frecuencia y más."],
        ["om", "¿Qué conviene llevar a una negociación?", ["Tus números de compra y puntualidad", "Nada", "Amenazas falsas", "Quejas personales"], 0, "Los datos dan fuerza."],
        ["om", "¿Qué puedes ofrecer a cambio de más plazo?", ["Pedido fijo semanal o exhibición preferente", "Pagar tarde", "Comprar a la competencia", "Nada"], 0, "Un intercambio."],
        ["vf", "Conviene dejar los acuerdos por escrito.", true, "Evita malentendidos."],
        ["vf", "Acordar devoluciones de dañados es parte de la negociación.", true, "Reduce tu merma."]
      ]),
      res: ["Se negocian precio, plazo, mínimos, devoluciones, exhibición y promociones.", "Prepárate con tus números y alternativas.", "Pide algo concreto y ofrece un intercambio.", "Deja los acuerdos por escrito.", "Las devoluciones de dañados valen tanto como el precio."]
    },
    {
      id: "12-5", e: true, t: "Recibir mercancía: contar, revisar caducidad, temperatura y factura", d: "El momento en que más merma se evita.", min: 40,
      preg: "El repartidor tiene prisa y te pide que firmes. ¿Firmas sin contar?",
      obj: ["Seguir un procedimiento de recepción.", "Detectar faltantes, dañados, caducidad cercana y errores de precio.", "Registrar la entrada en el inventario."],
      txt: `La recepción es el momento en que entra la mercancía… y muchas veces la merma. Un error al recibir se paga completo.

## Procedimiento de recepción
1. **Ten a la mano tu pedido** (orden de compra o lista).
2. **Cuenta** cada producto contra la nota o factura: piezas, cajas, paquetes.
3. **Revisa el estado**: empaques rotos, latas golpeadas o infladas, bolsas abiertas.
4. **Revisa fechas de caducidad**: no aceptes productos con fecha demasiado cercana (define tu regla: por ejemplo, al menos 2/3 de vida útil restante para lácteos).
5. **Revisa temperatura** de refrigerados y congelados: que lleguen fríos; anótalo si tienes termómetro.
6. **Compara precios** de la nota contra lo acordado.
7. **Anota diferencias en la nota** antes de firmar: «faltaron 2 paquetes», «1 lata golpeada devuelta».
8. **Firma** y guarda tu copia.
9. **Acomoda** de inmediato con PEPS: lo nuevo atrás, lo anterior adelante (M14). Refrigerados primero.
10. **Registra la entrada** en el punto de venta o la libreta de inventario.

## Reglas de oro
- **Nadie te apura**: si el repartidor tiene prisa, cuenta igual. Es tu dinero.
- **Una persona responsable** de recibir (no quien cobra en la caja al mismo tiempo, si se puede).
- **Horario de recepción** en horas de pocas ventas, cuando sea posible.
- **Los proveedores no entran solos** a la bodega ni acomodan sin supervisión.

## Señales de alerta
- Faltantes repetidos del mismo repartidor.
- Producto «cambiado» por otro de menor precio.
- Notas con tachones o precios distintos a los acordados.`,
      dentro: `En los centros de distribución de las cadenas, cada entrega se escanea contra la orden de compra: si llegan 98 cajas en lugar de 100, el sistema solo registra 98 y la factura se ajusta. La tiendita puede lograr algo parecido con una orden de compra en papel y conteo en la puerta.`,
      ej: { tit: "Una recepción de Doña Lupe", txt: `Pedido: 6 cajas de leche, 4 de yogur, 2 de queso.
- Llegan 6 de leche, pero 1 caja tiene fecha de 3 días → la rechaza (su regla: mínimo 7 días).
- Yogur completo; 1 bote abollado → lo devuelve.
- Queso a 9 °C según su termómetro → anota «llegó tibio» y pide cambio.
Firma con anotaciones: «Recibido 5 cajas de leche, 4 de yogur (1 bote devuelto), 2 de queso a 9 °C».` },
      sim: "S16",
      vida: "Escribe tu procedimiento de recepción en una hoja con los 10 pasos y pégala en la bodega. Define tu regla de caducidad mínima por categoría.",
      err: ["Firmar sin contar por prisa.", "Aceptar productos con caducidad muy cercana.", "Dejar que el proveedor acomode solo en la bodega."],
      ejer: [["¿Qué revisas en un producto refrigerado al recibirlo?", "Que llegue frío (temperatura), su caducidad y su empaque."], ["El repartidor dice que «después te repone» un faltante. ¿Qué haces?", "Anotar el faltante en la nota antes de firmar."]],
      quiz: qz([
        ["ord", "Ordena los pasos de la recepción.", ["Tener el pedido a la mano", "Contar contra la nota", "Revisar estado y caducidad", "Anotar diferencias y firmar", "Acomodar con PEPS y registrar"], "Contar y revisar antes de firmar."],
        ["vf", "Si el repartidor tiene prisa, conviene firmar sin contar.", false, "Un error al recibir se paga completo."],
        ["om", "Una lata inflada al recibirla se debe…", ["Aceptar y vender rápido", "Rechazar", "Guardar para la casa", "Poner en promoción"], 1, "Puede ser peligrosa."],
        ["vf", "Las diferencias se anotan en la nota antes de firmar.", true, "Es tu evidencia."],
        ["om", "¿Dónde se acomoda la mercancía nueva?", ["Adelante", "Atrás, para vender primero la anterior", "En el piso", "En cualquier lugar"], 1, "PEPS."]
      ]),
      res: ["Recibir bien evita gran parte de la merma.", "Cuenta, revisa estado, caducidad, temperatura y precio.", "Anota diferencias antes de firmar.", "Acomoda con PEPS y registra la entrada.", "Nadie te apura: es tu dinero."]
    },
    {
      id: "12-6", t: "Orden de compra y lista de faltantes", d: "Pedir con base en datos, no de memoria.", min: 30,
      preg: "¿Cómo decides cuánto pedir de cada producto?",
      obj: ["Usar una lista de faltantes diaria.", "Elaborar una orden de compra.", "Calcular la cantidad a pedir."],
      txt: `## La lista de faltantes
Una hoja junto a la caja donde cualquiera anota:
- Productos que **se acabaron**.
- Productos que **llegaron a su punto de reorden** (M15).
- Productos que **pidieron los clientes** y no tienes.

Antes de cada pedido, la lista se convierte en **orden de compra**.

## La orden de compra
| Producto | Existencia | Punto de reorden | Venta hasta la próxima entrega | Cantidad a pedir | Precio acordado |
|---|---|---|---|---|---|
| Leche 1 L | 8 | 24 | 36 | 52 | $22.50 |
| Aceite 1 L | 5 | 6 | 8 | 9 → 12 (caja) | $38.00 |

**Cantidad a pedir ≈ (punto de reorden − existencia) + venta hasta la próxima entrega**, ajustada a la presentación del proveedor (cajas, paquetes).

## Para qué sirve por escrito
- El proveedor recibe un pedido claro.
- Al recibir, comparas contra la orden (lección 12.5).
- Al pagar, comparas factura contra orden y recepción.
- Con el tiempo, ves cuánto compras de cada producto.

## Con punto de venta
Muchos sistemas generan un reporte de productos **bajo mínimo** y una sugerencia de pedido. En Loyverse, por ejemplo, las órdenes de compra forman parte del módulo de inventario avanzado (de pago) {secundaria}; en otros sistemas vienen incluidas. Revísalo antes de enviar: el sistema solo sabe lo que registraste.`,
      dentro: `Las cadenas generan órdenes de compra automáticamente cada día con el punto de reorden de cada producto en cada tienda. El gerente solo revisa excepciones (temporadas, promociones). La tiendita puede llegar al mismo resultado con un punto de reorden escrito en el anaquel y la lista de faltantes.`,
      ej: { tit: "La orden del martes de Doña Lupe para la distribuidora", txt: `Revisa su lista de faltantes (12 productos), cuenta existencias de los productos A de esa distribuidora y arma una orden de 23 renglones por $6,840. Se la manda por WhatsApp al vendedor. El miércoles, al recibir, encuentra 2 renglones incompletos y los anota en la nota.` },
      herr: "C3",
      vida: "Pega hoy una hoja de faltantes junto a la caja con tres columnas: «Se acabó», «Llegó al mínimo», «Lo pidieron».",
      err: ["Pedir de memoria.", "Pedir sin revisar existencias.", "No guardar las órdenes para comparar con la factura."],
      ejer: [["Punto de reorden 20, existencia 7, venta hasta la próxima entrega 25. ¿Cuánto pides?", "(20 − 7) + 25 = 38."], ["¿Qué tres columnas tiene la lista de faltantes?", "Se acabó, llegó al mínimo y lo pidieron."]],
      quiz: qz([
        ["num", "Punto de reorden 15, existencia 5, venta hasta la próxima entrega 20. ¿Cantidad a pedir?", 30, "piezas", "(15 − 5) + 20."],
        ["vf", "La orden de compra sirve también para revisar la recepción y la factura.", true, "Es la base de la comparación."],
        ["om", "¿Qué anotas en la lista de faltantes?", ["Lo que se acabó, lo que llegó al mínimo y lo que pidieron", "Solo las ventas", "Las quejas", "Los precios de la competencia"], 0, "Tres tipos de faltante."],
        ["vf", "La sugerencia de pedido del sistema no necesita revisión.", false, "El sistema solo sabe lo que registraste."],
        ["om", "Si el proveedor vende por caja de 12 y necesitas 9, normalmente pides…", ["9", "12 (una caja)", "0", "24"], 1, "Se ajusta a la presentación."]
      ]),
      res: ["Usa una lista de faltantes junto a la caja.", "Conviértela en orden de compra antes de cada pedido.", "Cantidad ≈ (reorden − existencia) + venta hasta la próxima entrega.", "Ajusta a la presentación del proveedor.", "Compara orden, recepción y factura."]
    },
    {
      id: "12-7", t: "Descuento por volumen contra dinero detenido", d: "Cuándo una oferta grande conviene y cuándo te ahoga.", min: 35,
      preg: "Te ofrecen 8 % de descuento si compras 3 meses de un producto. ¿Aceptas?",
      obj: ["Evaluar una oferta por volumen.", "Calcular el costo del dinero detenido y el riesgo de caducidad.", "Usar el lote económico como guía."],
      txt: `Una oferta por volumen ahorra en precio, pero:
- **Detiene dinero** que podrías usar para otros productos.
- Ocupa **espacio**.
- Aumenta el riesgo de **caducidad, daño o robo**.

## La cuenta
1. **Ahorro** = costo normal × descuento × unidades.
2. **Días para venderlo** = unidades ÷ venta diaria.
3. **Costo del dinero** ≈ dinero invertido ÷ 2 × costo mensual del dinero × (días ÷ 30). (Se divide entre 2 porque el inventario baja poco a poco.)
4. **Riesgo**: ¿caduca antes? ¿Tienes espacio? ¿Te deja sin efectivo para lo demás?

**Conviene si el ahorro > costo del dinero + riesgo**, y si el producto no caduca antes de venderse.

## Ejemplo
Costo $18 por pieza, 6 % de descuento por 600 piezas; vendes 10 al día; el dinero te cuesta 3 % al mes.
- Ahorro: 18 × 0.06 × 600 = **$648**.
- Días: 600 ÷ 10 = **60 días**.
- Invertido: 18 × 0.94 × 600 = $10,152; costo del dinero ≈ 10,152 ÷ 2 × 0.03 × 2 = **$304.56**.
- Neto: **$343** a favor, si no caduca y no te deja sin efectivo.

## El lote económico (guía)
Si haces pedidos muy pequeños, gastas mucho en pedir (tiempo, traslados); si pides mucho, gastas en mantener inventario. El **lote económico** equilibra ambos:

**Q = √(2 × demanda anual × costo de pedir ÷ costo anual de mantener una pieza)**

Úsalo como orientación y ajústalo a cajas y caducidad. Calcula ambos con [C17](#/herramienta/C17).`,
      dentro: `Las cadenas compran en volúmenes enormes, pero su ventaja real es que **rotan** rápido ese volumen: compran mucho porque venden mucho. Una tiendita que compra «como cadena» un producto que vende poco no obtiene la ventaja; solo detiene su dinero.`,
      ej: { tit: "La oferta de detergente que Doña Lupe rechazó", txt: `Oferta: 10 % de descuento por 240 bolsas de detergente a $32. Vende 2 al día.
- Ahorro: 32 × 0.10 × 240 = $768.
- Días: 120 (4 meses).
- Costo del dinero: 6,912 ÷ 2 × 0.03 × 4 = $414.72.
- Neto: $353… pero no tiene espacio para 240 bolsas y en 4 meses necesitará ese efectivo en diciembre. **Rechaza** y pide 60 bolsas con 4 % de descuento.` },
      herr: "C17",
      vida: "Antes de aceptar la próxima oferta por volumen, haz la cuenta con C17 y pregúntate: ¿tengo espacio?, ¿caduca?, ¿me deja sin efectivo?",
      err: ["Aceptar volumen porque «está barato».", "No considerar la caducidad.", "Quedarse sin efectivo para los productos A."],
      ejer: [["Ahorro $500, costo del dinero $220. ¿Conviene si no caduca y hay espacio?", "Sí, neto $280 a favor."], ["Compras 300 piezas y vendes 5 al día. ¿Cuántos días tardas?", "60 días."]],
      quiz: qz([
        ["num", "Costo $20, descuento 5 %, 400 piezas. ¿Ahorro?", 400, "$", "20 × 0.05 × 400."],
        ["num", "Compras 450 piezas y vendes 15 al día. ¿Días para venderlo?", 30, "días", "450 ÷ 15."],
        ["vf", "Una oferta por volumen siempre conviene si el descuento es alto.", false, "Depende de rotación, caducidad, espacio y efectivo."],
        ["om", "¿Qué equilibra el lote económico?", ["Costo de pedir y costo de mantener inventario", "Precio y IVA", "Ventas y renta", "Clientes y ticket"], 0, "Es una guía."],
        ["vf", "El dinero detenido en inventario tiene un costo.", true, "Podrías usarlo en otros productos."]
      ]),
      res: ["El volumen ahorra precio pero detiene dinero.", "Calcula ahorro, días de venta y costo del dinero.", "Revisa caducidad, espacio y efectivo.", "El lote económico es una guía.", "Compra mucho solo de lo que vendes mucho."]
    },
    {
      id: "12-8", t: "Ética: sobornos, exclusividad y prácticas indebidas", d: "Comprar con reglas claras.", min: 30,
      preg: "Un vendedor le ofrece a tu empleado $200 por acomodar sus productos en el mejor lugar. ¿Qué haces?",
      obj: ["Reconocer prácticas indebidas en compras.", "Fijar reglas para el personal y los proveedores.", "Entender los límites de la exclusividad."],
      txt: `## Prácticas indebidas comunes
| Práctica | Riesgo |
|---|---|
| **Sobornos o «regalos»** al empleado que pide o recibe | Compras infladas, peor precio, faltantes que nadie reporta |
| **Notas infladas** de acuerdo con el repartidor | Pagas mercancía que no llegó |
| **Mercancía robada o de dudosa procedencia** a precio muy bajo | Delito, productos adulterados o caducados reetiquetados |
| **Facturas falsas** | Problemas con el SAT |
| **Acuerdos de exclusividad abusivos** | Pierdes ventas o libertad comercial |

## Reglas para tu tienda
1. Solo personas autorizadas hacen pedidos y reciben mercancía.
2. **Nadie del personal acepta regalos** de proveedores sin avisar al dueño; los apoyos (exhibidores, promociones) son para la tienda, no para personas.
3. **No compres** mercancía sin factura o nota de un proveedor identificable, sobre todo si el precio es demasiado bajo.
4. Revisa que los acuerdos de exhibición y exclusividad estén **por escrito** y que puedas terminarlos.

## La exclusividad
Un fabricante puede ofrecer beneficios a cambio de exclusividad (por ejemplo, un refrigerador solo para su marca). Es tu decisión aceptarlo, calculando lo que ganas y lo que dejas de vender (lección 1.8). Las prácticas de exclusividad que dañan la competencia pueden ser revisadas por la autoridad de competencia; si te sientes presionado, busca asesoría {nv}.

## Mercancía «muy barata»
Si alguien te ofrece cigarros, licor o productos de marca muy por debajo del precio del fabricante, desconfía: pueden ser robados, falsificados o adulterados. Además de delito, pones en riesgo la salud de tus clientes.`,
      dentro: `Las cadenas tienen políticas de ética que prohíben a sus compradores aceptar regalos y separan quién negocia, quién recibe y quién paga. Esa **separación de funciones** es la defensa más simple contra los acuerdos indebidos, y se puede aplicar aunque la tienda tenga dos o tres personas.`,
      ej: { tit: "El caso del repartidor generoso", txt: `Doña Lupe nota que un distribuidor siempre surte de más un producto que casi no vende, y que Toño firma sin contar. Habla con Toño: el repartidor le daba «unos refrescos» por firmar. Cambia la regla: ella revisa los pedidos de ese distribuidor y Toño solo recibe pan y refrescos. La compra de ese producto baja 40 %.` },
      vida: "Escribe tus reglas de compras (quién pide, quién recibe, regalos, mercancía sin factura) y explícalas a todo tu personal.",
      err: ["Permitir que una sola persona pida, reciba y pague sin revisión.", "Comprar mercancía de procedencia dudosa.", "Firmar exclusividades sin calcular lo que pierdes."],
      ejer: [["¿Por qué es riesgoso comprar cigarros muy por debajo del precio del fabricante?", "Pueden ser robados, falsificados o adulterados; es delito y riesgo para la salud."]],
      quiz: qz([
        ["vf", "Un empleado puede aceptar regalos de proveedores sin avisar.", false, "Debe avisar; los apoyos son para la tienda."],
        ["om", "¿Qué hacer si te ofrecen licor muy por debajo del precio?", ["Comprarlo", "Desconfiar y no comprar sin factura de un proveedor identificable", "Comprar la mitad", "Venderlo rápido"], 1, "Puede ser robado o adulterado.", true],
        ["om", "¿Qué es la separación de funciones?", ["Que distintas personas negocien, reciban y paguen", "Separar productos por color", "Cerrar a la hora de comer", "Tener dos cajas"], 0, "Es un control contra fraudes."],
        ["vf", "Los acuerdos de exclusividad deben estar por escrito y poder terminarse.", true, "Y calcular lo que pierdes."],
        ["vf", "Las notas infladas pueden ocultar mercancía que nunca llegó.", true, "Revisa recepción contra nota."]
      ]),
      res: ["Sobornos, notas infladas y mercancía dudosa dañan la tienda.", "Define quién pide, quién recibe y quién paga.", "Los regalos de proveedores se informan al dueño.", "No compres sin factura a desconocidos.", "Evalúa las exclusividades con números."]
    }
  ]
});
