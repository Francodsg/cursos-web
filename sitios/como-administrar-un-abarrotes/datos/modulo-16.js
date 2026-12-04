// M16. Merma
registrarModulo({
  id: "m16", n: 16, nivel: 4, titulo: "Merma", quizMin: 25, quizN: 20,
  objetivo: "Distinguir merma conocida y desconocida, medirla en pesos y en porcentaje, identificar sus causas, controlar la merma de frescos y granel, aprovechar devoluciones con proveedores y armar un plan para reducirla.",
  clave: "merma conocida desconocida robo hormiga caducidad dañado errores de cobro recepcion porcentaje de merma devoluciones proveedor plan de reduccion antad frescos granel",
  actividades: ["Registra toda la merma de un mes con el [formato de merma](#/formatos/merma) por categoría y causa.", "Calcula tu merma total con [C4](#/herramienta/C4)."],
  sims: ["S11", "S4"], herr: ["C4"], gen: ["merma", "mermaPct"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "La merma desconocida es…", ["La que se descubre al contar y no se sabe exactamente cuándo pasó", "La que se registra al tirar un producto caducado", "Un impuesto", "Una promoción"], 0, "Suele incluir robos y errores."],
    ["vf", "La merma se calcula a precio de costo.", true, "Lo que perdiste es lo que pagaste."],
    ["num", "Merma de $3,000 con ventas de $200,000. ¿Merma en % de ventas?", 1.5, "%", "3,000 ÷ 200,000."]
  ]),
  lecciones: [
    {
      id: "16-1", e: true, t: "Qué es la merma: conocida y desconocida", d: "Todo lo que compraste y no vendiste.", min: 35,
      preg: "Si compras 100 panes y vendes 92, ¿a dónde se fueron los otros 8?",
      obj: ["Definir merma.", "Distinguir merma conocida y desconocida.", "Reconocer su impacto en la utilidad."],
      txt: `La **merma** es la mercancía que la tienda **compró y no vendió**: se perdió, se dañó, caducó, se robó o se registró mal.

## Dos tipos
| Tipo | Qué es | Ejemplos | Cómo se sabe |
|---|---|---|---|
| **Merma conocida** | La que ves y registras cuando pasa | Yogur caducado, botella rota, fruta podrida, producto dañado en recepción | Registro diario de merma |
| **Merma desconocida** | La que descubres al contar y no sabes cuándo pasó | Robo externo, robo interno, errores de cobro o recepción, consumo no registrado | Diferencia entre inventario esperado y contado |

## Por qué importa tanto
La merma sale directo de tu **utilidad**. En una tienda con margen bruto de 22 %:
- Perder **$1,000** de mercancía a costo equivale a dejar de ganar lo de **$4,545** en ventas (1,000 ÷ 0.22).
- Para recuperar una merma de $1,000 necesitas vender $4,545 más.

## Referencias
- ANTAD reportó en diciembre de 2019 que el **robo hormiga** en las tiendas de sus socios equivalía a alrededor de **1.6 % de las ventas** {secundaria} ([IDC, 2019](https://idconline.mx/corporativo/2019/12/20/robo-hormiga-a-la-alza-en-temporada-decembrina)).
- Otras notas mencionan pérdidas de **13 a 14 mil millones de pesos al año** por robo hormiga en el comercio {secundaria}.
Son cifras de cadenas grandes y de años anteriores: tu propia medición es la referencia real.

## La merma no es «normal»
Muchos tenderos aceptan perder «un poco» sin medir. Pero si no mides, no sabes si pierdes 1 % o 6 %, y la diferencia puede ser toda tu utilidad neta.`,
      dentro: `Las cadenas tienen áreas de **prevención de pérdidas** que miden la merma por tienda y categoría, y la tratan como un indicador clave. En los supermercados la merma de frescos suele ser la mayor; en las tiendas de conveniencia, la de productos pequeños de alto valor (cigarros, licores, rastrillos). Saber dónde está tu merma es el primer paso.`,
      ej: { tit: "Lo que vale la merma de Doña Lupe", txt: `Merma del mes: $4,280 a costo (lección 13.5). Con margen de 22 %, equivale a la utilidad de **$19,454 en ventas**, casi 3 días completos de venta. Reducirla a la mitad sería como vender 1.5 días más al mes sin un solo cliente nuevo.` },
      sim: "S11", herr: "C4",
      vida: "Pon hoy una caja o una hoja de «merma» en la bodega: todo lo que se tire o se dañe se anota antes de desecharlo.",
      err: ["Tirar productos sin anotarlos.", "Pensar que la merma es inevitable.", "Medirla a precio de venta en lugar de costo."],
      ejer: [["Margen bruto 20 % y merma de $2,000. ¿Cuánto tendrías que vender para recuperarla?", "$10,000."], ["¿Una botella que se rompe al acomodar es merma conocida o desconocida?", "Conocida."]],
      quiz: qz([
        ["om", "¿Cuál es merma conocida?", ["Yogur caducado que se registra al tirarlo", "Cigarros que faltan al contar", "Un error de cobro descubierto en el inventario", "Robo no detectado"], 0, "Se ve y se registra."],
        ["num", "Margen bruto 25 % y merma de $1,500. ¿Ventas necesarias para recuperarla?", 6000, "$", "1,500 ÷ 0.25."],
        ["vf", "La merma desconocida se descubre al comparar el inventario esperado con el contado.", true, "No sabes cuándo pasó."],
        ["vf", "Las cifras de ANTAD sobre robo hormiga son la referencia exacta para cualquier tiendita.", false, "Son de cadenas y de años anteriores; mide la tuya."],
        ["om", "La merma se mide a…", ["Precio de venta", "Costo", "Precio del vecino", "Precio con IVA"], 1, "Lo que pagaste."]
      ]),
      res: ["Merma es lo que compraste y no vendiste.", "Conocida: la registras al pasar; desconocida: aparece al contar.", "Sale directo de tu utilidad.", "Recuperarla exige vender mucho más.", "Mide la tuya: las cifras generales solo orientan."]
    },
    {
      id: "16-2", e: true, t: "Medir la merma en %", d: "La fórmula y las dos formas de expresarla.", min: 35,
      preg: "¿Tu merma es mucha o poca? ¿Con qué la comparas?",
      obj: ["Calcular la merma total con inventarios.", "Expresarla como porcentaje de ventas.", "Separar merma conocida y desconocida en el cálculo."],
      txt: `## Merma total (con inventarios)
**Merma = inventario inicial + compras − costo de lo vendido − inventario final** (todo a costo)

Si inicial $85,000, compras $120,000, costo de lo vendido $118,000 y final $84,200:
85,000 + 120,000 − 118,000 − 84,200 = **$2,800**.

## Como porcentaje
- **Sobre ventas** (lo más común): merma ÷ ventas × 100. Con ventas de $150,000: 2,800 ÷ 150,000 = **1.87 %**.
- **Sobre lo disponible**: merma ÷ (inicial + compras) × 100. Sirve para comparar entre categorías.

## Separar conocida y desconocida
- **Merma conocida** = suma del registro de merma (caducados, dañados) del periodo.
- **Merma desconocida** = merma total − merma conocida.

Si registraste $1,600 de caducados y dañados: desconocida = 2,800 − 1,600 = **$1,200**.

## Por categoría
| Categoría | Merma | Ventas | % |
|---|---|---|---|
| Pan | $620 | $9,000 | 6.9 % |
| Lácteos | $540 | $24,000 | 2.3 % |
| Frutas y verduras | $480 | $6,000 | 8.0 % |
| Cigarros | $620 | $10,600 | 5.8 % (¡robo probable!) |
| Resto | $540 | $100,400 | 0.5 % |

Así sabes dónde actuar primero. Calcula con [C4](#/herramienta/C4).`,
      dentro: `Las cadenas reportan su merma como porcentaje de ventas y la comparan entre tiendas: una tienda con el doble de merma que el promedio recibe una auditoría. Puedes hacer lo mismo entre tus categorías o, si tienes dos sucursales, entre ellas.`,
      ej: { tit: "La merma de Doña Lupe separada", txt: `Merma total del mes: $4,280 → 2.0 % de ventas ($210,600).
Merma conocida (registro): $1,970 (caducados, dañados, consumo familiar ya anotado).
Merma desconocida: **$2,310**.
La desconocida es mayor: hay que revisar caja, recepción y robo (M23).` },
      herr: "C4", sim: "S11",
      vida: "Calcula tu merma total del último periodo con tus inventarios y tu registro. Sepárala en conocida y desconocida.",
      err: ["Calcular sin inventario final real.", "No separar conocida y desconocida.", "No analizar por categoría."],
      ejer: [["Inicial $50,000, compras $80,000, costo de lo vendido $78,000, final $50,500. ¿Merma?", "$1,500."], ["Merma total $1,500 y conocida $900. ¿Desconocida?", "$600."]],
      quiz: qz([
        ["om", "Merma total = …", ["inicial + compras − costo de lo vendido − final", "ventas − compras", "final − inicial", "compras × 2"], 0, "Todo a costo."],
        ["num", "Inicial $40,000, compras $60,000, costo de lo vendido $58,000, final $41,000. ¿Merma?", 1000, "$", "40,000 + 60,000 − 58,000 − 41,000."],
        ["num", "Merma $1,800 y ventas $120,000. ¿Merma en % de ventas?", 1.5, "%", "1,800 ÷ 120,000."],
        ["vf", "Merma desconocida = merma total − merma conocida.", true, "La conocida sale del registro."],
        ["om", "Una categoría pequeña con merma alta en %, como cigarros, sugiere…", ["Robo probable", "Buen manejo", "Precio alto", "Nada"], 0, "Productos pequeños y caros."]
      ]),
      res: ["Merma = inicial + compras − costo de lo vendido − final.", "Exprésala como % de ventas.", "Separa conocida (registro) y desconocida (diferencia).", "Analiza por categoría.", "Actúa primero donde el % es más alto."]
    },
    {
      id: "16-3", t: "Causas: caducidad, daño, robo, errores de cobro y de recepción", d: "Dónde se pierde la mercancía en una tienda.", min: 35,
      preg: "¿Cuál crees que es la mayor causa de merma en tu tienda?",
      obj: ["Listar las causas de merma.", "Relacionar cada causa con un control.", "Priorizar según tu propia medición."],
      txt: `## Las causas y sus controles
| Causa | Ejemplos | Control principal |
|---|---|---|
| **Caducidad** | Lácteos, pan, carnes frías | PEPS, revisión de fechas, compras más frecuentes (M14) |
| **Daño** | Botellas rotas, latas golpeadas, empaques abiertos | Acomodo seguro, capacitación, recepción cuidadosa |
| **Frescos** | Fruta golpeada, verdura marchita | Compras chicas y frecuentes, retiro diario (lección 14.7) |
| **Robo externo** | Clientes que esconden productos | Acomodo, visibilidad, cámaras, atención (M23) |
| **Robo interno** | Empleados o familiares que toman producto o dinero | Separación de funciones, conteos, cámaras (M23) |
| **Errores de cobro** | Cobrar una presentación más barata, no escanear | Escanear todo, catálogo correcto |
| **Errores de recepción** | Firmar sin contar, faltantes del proveedor | Procedimiento de recepción (lección 12.5) |
| **Consumo familiar no registrado** | Tomar producto para la casa | Registro de consumo (lección 5.1) |
| **Báscula imprecisa** | Regalar gramos | Verificación y calibración (lección 3.6) |
| **Falla de equipo** | Refrigerador descompuesto | Bitácora y mantenimiento (lección 14.4) |

## Las que más pesan
Varía por tienda. En general:
- En tiendas con muchos **frescos**, la caducidad y el maltrato.
- En tiendas con productos **pequeños y caros** a la mano del cliente, el robo.
- En tiendas **sin procesos**, los errores de recepción y de cobro.

Tu registro de merma (lección 16.2) te dirá cuáles son las tuyas.`,
      dentro: `Según reportes de ANTAD citados por la prensa, el robo hormiga representa una parte importante de las pérdidas del comercio organizado (alrededor de 21 % de las pérdidas, en una cifra difundida) {secundaria}. El resto viene de errores administrativos, caducidad y daños. Las cadenas atacan todas las causas, no solo el robo.`,
      ej: { tit: "Las causas en la tienda de Doña Lupe", txt: `| Causa | Mes |
|---|---|
| Caducidad (pan, lácteos) | $1,350 |
| Consumo familiar sin anotar | $980 |
| Robo y errores de caja en cigarros | $620 |
| Error de cobro de presentaciones | $160 |
| Daños | $0 registrados (¡no se anotaban!) |
| Sin explicar | $1,170 |

Prioridades: caducidad (PEPS y compras), consumo familiar (registro) y cigarros (detrás del mostrador).` },
      sim: "S11",
      vida: "Clasifica tu merma del mes pasado por causa. Elige las dos causas más grandes y aplica su control este mes.",
      err: ["Pensar que toda la merma es robo.", "No registrar daños.", "Atacar todas las causas al mismo tiempo sin prioridad."],
      ejer: [["¿Qué control corresponde a la merma por caducidad?", "PEPS, revisión de fechas y compras más frecuentes."], ["¿Qué control corresponde a los errores de recepción?", "El procedimiento de recepción: contar, revisar y anotar antes de firmar."]],
      quiz: qz([
        ["rel", "Relaciona cada causa con su control.", [["Caducidad", "PEPS y revisión de fechas"], ["Errores de recepción", "Contar antes de firmar"], ["Consumo familiar", "Registro de lo que se toma"], ["Báscula imprecisa", "Verificación y calibración"]], "Cada causa tiene su control."],
        ["vf", "Toda la merma de una tienda es robo.", false, "Hay muchas causas."],
        ["om", "Cobrar la presentación chica en lugar de la grande es…", ["Error de cobro", "Caducidad", "Daño", "Consumo familiar"], 0, "Produce faltante en una y sobrante en otra."],
        ["vf", "Los productos pequeños y caros a la mano del cliente tienen más riesgo de robo.", true, "Por eso se ponen cerca del mostrador."],
        ["om", "¿Cómo eliges qué causa atacar primero?", ["Con tu registro de merma", "Al azar", "Por lo que diga el vecino", "No se elige"], 0, "Datos propios."]
      ]),
      res: ["La merma tiene muchas causas: caducidad, daño, robo, errores y más.", "Cada causa tiene un control.", "No toda la merma es robo.", "Tu registro dice cuáles pesan más.", "Ataca primero las dos causas más grandes."]
    },
    {
      id: "16-4", t: "Merma en frutas, verduras y granel", d: "Las categorías con más pérdida y cómo controlarlas.", min: 30,
      preg: "¿Cuántos kilos de jitomate tiraste la semana pasada?",
      obj: ["Medir la merma de frescos y granel.", "Ajustar compras y precios por merma.", "Aprovechar producto maduro antes de perderlo."],
      txt: `Frutas, verduras, pan, salchichonería y granel concentran gran parte de la merma conocida.

## Registro diario
Una hoja con: fecha, producto, kilos o piezas desechadas, causa (golpe, maduro, caducado, secado), costo.

## Indicadores
- **Merma por producto (%) = kilos desechados ÷ kilos comprados × 100**.
- **Rendimiento (%) = kilos vendidos ÷ kilos comprados × 100** (lección 13.6).

## Acciones
| Problema | Acción |
|---|---|
| Se madura antes de venderse | Comprar menos y más seguido; elegir madurez escalonada |
| Se maltrata en exhibición | Menos producto apilado; manejo con cuidado; cajas adecuadas |
| Se seca o pierde peso | Exhibición fresca, humedad, sombra |
| Pan que sobra | Ajustar pedido por día; acuerdo de consignación o cambio |
| Jamón y queso | Rebanar a la vista según pedido; tapar bien; fecha de apertura |
| Granel con humedad o plagas | Recipientes cerrados, rotación, limpieza |

## Aprovechar antes de perder
- Precio especial a producto maduro («para hoy»).
- Combos («kit de caldo», «fruta para agua»).
- Bajar el precio al final del día en pan.

## El precio debe incluir la merma esperada
**Precio = costo ÷ (1 − merma esperada) ÷ (1 − margen)** (lección 14.7). Si tu merma real es más alta que la que pusiste en el precio, pierdes dinero aunque «vendas bien».`,
      dentro: `En los supermercados, la merma de frutas y verduras se mide por producto todos los días, y los encargados ajustan pedidos y precios con esos datos. Algunas cadenas venden producto maduro con descuento en lugar de tirarlo. La tiendita puede copiar la medición y el aprovechamiento.`,
      ej: { tit: "El pan de Doña Lupe", txt: `Pedía el mismo pan todos los días y sobraba 15 %. Con dos semanas de registro descubre que lunes y martes vende 30 % menos que el fin de semana. Ajusta el pedido por día y negocia cambio del pan que sobra: la merma de pan baja de $620 a **$210 al mes**.` },
      sim: "S4",
      vida: "Registra cada día la merma de tus frescos durante dos semanas. Ajusta el pedido del producto con mayor merma.",
      err: ["Pedir la misma cantidad todos los días.", "Apilar fruta delicada.", "No incluir la merma en el precio."],
      ejer: [["Compras 50 kg y desechas 4 kg. ¿Merma?", "8 %."], ["Costo $15, merma esperada 10 %, margen 25 %. ¿Precio?", "15 ÷ 0.9 ÷ 0.75 = $22.22."]],
      quiz: qz([
        ["num", "Compras 40 kg y desechas 6 kg. ¿Merma en %?", 15, "%", "6 ÷ 40."],
        ["vf", "Pedir la misma cantidad de pan todos los días es lo más eficiente.", false, "La venta cambia por día."],
        ["om", "¿Qué hacer con fruta muy madura que aún está buena?", ["Tirarla", "Venderla con precio especial «para hoy»", "Esconderla", "Mezclarla con la nueva"], 1, "Aprovechar antes de perder."],
        ["vf", "Si la merma real es mayor que la incluida en el precio, se pierde dinero.", true, "El precio debe reflejar la merma."],
        ["om", "¿Qué conviene en jamón y queso?", ["Rebanar todo en la mañana", "Rebanar según pedido y tapar bien", "Dejarlo destapado", "No anotar fechas"], 1, "Reduce merma y mejora la higiene."]
      ]),
      res: ["Frescos y granel concentran la merma conocida.", "Registra cada día kilos y causas.", "Compra según la venta de cada día.", "Aprovecha lo maduro antes de perderlo.", "Incluye la merma esperada en el precio."]
    },
    {
      id: "16-5", t: "Devoluciones y cambios con el proveedor", d: "Merma que no tienes que pagar.", min: 30,
      preg: "¿Sabes qué proveedores te cambian el producto dañado o caducado?",
      obj: ["Identificar acuerdos de cambio y devolución.", "Gestionar cambios a tiempo con evidencia.", "Registrar lo devuelto para que no se cuente como merma."],
      txt: `Muchos proveedores **cambian o reponen** producto dañado, caducado o defectuoso. Es merma que, bien gestionada, **no pagas tú**.

## Tipos de acuerdo
| Acuerdo | Común en |
|---|---|
| **Consignación**: pagas solo lo vendido | Pan, revistas, algunos productos nuevos |
| **Cambio de caducado** en la siguiente visita | Pan, lácteos, botanas, pastelitos |
| **Cambio de dañado de origen** | Casi todos, si se reporta al recibir |
| **Nota de crédito** | Distribuidores con factura |
| **Sin cambios** | Algunos mayoristas y compras en club de precio |

## Cómo gestionar
1. Conoce las **reglas** de cada proveedor (anótalas en tu mapa de proveedores, lección 12.1).
2. Separa el producto en una **caja de devoluciones** con etiqueta del proveedor; no lo tires.
3. Anota fecha, producto, cantidad y motivo.
4. Entrégalo en la **siguiente visita** y pide comprobante (nota de cambio o de crédito).
5. Registra la salida como **devolución al proveedor**, no como merma.

## Plazos
Algunos proveedores solo cambian si se reporta en cierto tiempo (por ejemplo, antes de la fecha de caducidad). Revisa fechas con anticipación (lección 14.2).

## Al comprar
Prefiere proveedores con política de cambio en productos perecederos. A veces un precio un poco más alto con cambio garantizado sale más barato que un precio bajo sin cambio.`,
      dentro: `En las cadenas, las devoluciones a proveedores se pactan en los acuerdos comerciales y se gestionan con documentos formales. En las tienditas, los repartidores de pan y lácteos suelen retirar producto caducado; vale la pena aprovecharlo y llevar registro, porque cada pieza cambiada es dinero recuperado.`,
      ej: { tit: "La caja de devoluciones de Doña Lupe", txt: `En la bodega pone tres cajas rotuladas: «Pan», «Lácteos», «Botanas y galletas». En un mes recupera: pan $420, lácteos $310, botanas $180 = **$910** que antes tiraba y contaba como merma.` },
      vida: "Pon hoy una caja de devoluciones por proveedor en la bodega y anota las reglas de cambio de cada uno.",
      err: ["Tirar producto que el proveedor cambia.", "No pedir comprobante del cambio.", "Esperar a que caduque para reportarlo cuando el proveedor pide aviso antes."],
      ejer: [["¿Cómo se registra un producto devuelto al proveedor?", "Como devolución al proveedor, no como merma."], ["Menciona dos tipos de acuerdo de cambio.", "Consignación y cambio de caducado en la siguiente visita (también nota de crédito)."]],
      quiz: qz([
        ["vf", "Un producto caducado que el proveedor cambia debe registrarse como merma.", false, "Es devolución al proveedor."],
        ["om", "¿Qué pides al entregar una devolución?", ["Comprobante de cambio o nota de crédito", "Nada", "Una propina", "Una foto"], 0, "Evidencia."],
        ["om", "¿Dónde se guarda el producto a devolver?", ["En una caja de devoluciones rotulada", "En el anaquel", "En la basura", "En la casa"], 0, "Separado y con etiqueta."],
        ["vf", "A veces un precio más alto con cambio garantizado sale más barato.", true, "En perecederos."],
        ["om", "La consignación significa que…", ["Pagas solo lo vendido", "Pagas todo por adelantado", "No hay factura", "El proveedor fija tu sueldo"], 0, "Lo no vendido se devuelve."]
      ]),
      res: ["Muchos proveedores cambian dañados y caducados.", "Conoce las reglas de cada uno.", "Usa una caja de devoluciones rotulada.", "Pide comprobante y registra como devolución.", "Valora la política de cambio al elegir proveedor."]
    },
    {
      id: "16-6", t: "Plan para bajar la merma", d: "De la medición a la acción en 90 días.", min: 35,
      preg: "Si tu merma es de 2.5 %, ¿cuánto podrías bajarla en tres meses?",
      obj: ["Armar un plan de reducción de merma.", "Fijar metas por categoría y causa.", "Dar seguimiento semanal."],
      txt: `## El plan en 5 pasos
1. **Mide** (mes 1): registro diario de merma conocida y un inventario o conteo para la desconocida.
2. **Prioriza**: elige las **3 combinaciones** categoría–causa más grandes (por ejemplo: pan–caducidad, cigarros–robo, consumo familiar).
3. **Asigna acciones** concretas con responsable y fecha.
4. **Fija metas** en pesos y en %.
5. **Revisa cada semana** y ajusta.

## Ejemplo de plan
| Problema | Acción | Responsable | Meta 90 días |
|---|---|---|---|
| Pan: caducidad $620 | Pedido por día de la semana; cambio con proveedor | Lupe | $250 |
| Cigarros: faltantes $620 | Cigarros detrás del mostrador; conteo semanal; cobro con escaneo | Lupe y Toño | $100 |
| Consumo familiar sin anotar $980 | Hoja de consumo familiar en la bodega | Toda la familia | $0 sin anotar |
| Lácteos: caducidad $540 | PEPS en cada surtido; revisión de fechas lunes | Toño | $250 |

## Seguimiento
- Cada lunes suma la merma de la semana por categoría.
- Cada mes calcula merma total y % de ventas.
- Celebra los avances con el equipo: la merma baja cuando **todos** la cuidan.

## Una meta realista
Depende de tu punto de partida. Bajar la merma **un tercio o a la mitad** en 90 días es posible cuando no había ningún control; después los avances son más lentos {nv}.`,
      dentro: `Las cadenas tienen programas permanentes de prevención de pérdidas con metas por tienda. Sus herramientas (conteos, cámaras, procesos de recepción, análisis de datos) son versiones más grandes de las que ya conoces. Lo que más funciona en cualquier escala es que **la merma se mida y se hable** todas las semanas.`,
      ej: { tit: "Los resultados de Doña Lupe", txt: `| | Mes 1 | Mes 4 |
|---|---|---|
| Merma total | $4,280 (2.0 %) | $2,050 (0.95 %) |
| Utilidad extra al mes | — | $2,230 |

Con el mismo margen y las mismas ventas, ganó **$26,760 más al año**.` },
      herr: "C4", sim: "S11",
      vida: "Arma tu plan con la tabla de la lección: 3 problemas, acción, responsable y meta. Pégalo en la bodega.",
      err: ["Hacer un plan sin medición previa.", "No asignar responsables.", "Dejar de medir cuando baja la merma."],
      ejer: [["Merma de $3,000 y meta de bajarla 40 %. ¿Meta en pesos?", "$1,800."], ["¿Cada cuánto se revisa el plan?", "Cada semana; resumen mensual."]],
      quiz: qz([
        ["ord", "Ordena los pasos del plan de merma.", ["Medir", "Priorizar", "Asignar acciones", "Fijar metas", "Revisar cada semana"], "De la medición a la acción."],
        ["num", "Merma de $2,500 y bajas 40 %. ¿Nueva merma?", 1500, "$", "2,500 × 0.6."],
        ["vf", "Cada acción del plan debe tener un responsable y una fecha.", true, "Si no, no pasa."],
        ["om", "¿Qué hace que la merma baje en cualquier tamaño de tienda?", ["Medirla y hablar de ella cada semana", "Ignorarla", "Subir precios", "Cerrar los domingos"], 0, "Atención constante."],
        ["vf", "Una vez que baja la merma, ya no hace falta medirla.", false, "Vuelve a subir si se descuida."]
      ]),
      res: ["Mide, prioriza, asigna, fija metas y revisa.", "Elige las 3 combinaciones categoría–causa más grandes.", "Cada acción con responsable y fecha.", "Revisa cada semana y celebra avances.", "Bajar la merma es ganar sin vender más."]
    },
    {
      id: "16-7", t: "Caso: la merma de Doña Lupe en un mes", d: "Analizar un mes completo y decidir.", min: 35,
      preg: "Con un registro de merma de un mes, ¿qué decisiones tomarías?",
      obj: ["Analizar un registro de merma real (ficticio).", "Calcular indicadores y priorizar.", "Proponer acciones concretas."],
      txt: `## El registro de octubre (resumen)
| Categoría | Caducado | Dañado | Consumo familiar | Diferencia de conteo | Total |
|---|---|---|---|---|---|
| Pan | $410 | $0 | $120 | $0 | $530 |
| Lácteos | $380 | $40 | $260 | $0 | $680 |
| Frutas y verduras | $520 | $90 | $70 | $0 | $680 |
| Refrescos | $0 | $110 | $180 | $0 | $290 |
| Cigarros | $0 | $0 | $0 | $540 | $540 |
| Botanas | $60 | $30 | $90 | $210 | $390 |
| Abarrotes | $80 | $70 | $140 | $310 | $600 |
| **Total** | **$1,450** | **$340** | **$860** | **$1,060** | **$3,710** |

Ventas de octubre: $232,000.

## Indicadores
- Merma total: 3,710 ÷ 232,000 = **1.6 %**.
- Merma conocida (caducado + dañado): $1,790 (0.77 %).
- Consumo familiar: **$860** (no es merma del negocio, pero hay que registrarlo como retiro).
- Diferencias de conteo (desconocida): **$1,060**, concentradas en cigarros, abarrotes y botanas.

## Prioridades
1. **Frutas y verduras y lácteos** (caducidad): compras más frecuentes y PEPS.
2. **Cigarros** (diferencias): detrás del mostrador, escaneo obligatorio, conteo semanal.
3. **Consumo familiar**: pasarlo a «retiro del dueño» con registro; no mezclarlo con merma.

## Lo que aprendió
- Un tercio de lo que llamaba «merma» era **consumo familiar**.
- La caducidad se concentra en 3 categorías.
- Las diferencias de conteo se concentran en productos pequeños de alto valor.

Practica decisiones similares en [S11](#/simulacion/S11).`,
      dentro: `Este tipo de tabla categoría × causa es la herramienta básica de un área de prevención de pérdidas. En una cadena se hace para miles de tiendas; en una tiendita, en una hoja. Lo que importa es que cada peso de merma tenga categoría y causa.`,
      ej: { tit: "Meta para diciembre", txt: `- Caducidad en frutas, verduras y lácteos: de $900 a $500.
- Diferencias en cigarros: de $540 a $100.
- Consumo familiar: 100 % registrado como retiro.
Merma objetivo: ≈ $1,900 (0.8 % de ventas).` },
      sim: "S11", herr: "C4",
      vida: "Arma tu propia tabla categoría × causa con los datos de un mes y elige tus tres prioridades.",
      err: ["Mezclar consumo familiar con merma.", "Analizar solo el total sin categorías.", "Actuar sin metas."],
      ejer: [["Merma $3,710 con ventas $232,000. ¿Porcentaje?", "1.6 %."], ["¿Qué parte de la tabla es merma desconocida?", "Las diferencias de conteo: $1,060."]],
      quiz: qz([
        ["num", "Merma $2,320 con ventas $232,000. ¿Porcentaje?", 1, "%", "2,320 ÷ 232,000."],
        ["vf", "El consumo familiar debe registrarse como retiro del dueño, no como merma.", true, "Es dinero que toma la familia."],
        ["om", "Las diferencias de conteo concentradas en cigarros sugieren…", ["Robo o errores de cobro", "Caducidad", "Buen control", "Nada"], 0, "Productos pequeños y caros."],
        ["om", "¿Qué acción conviene para la caducidad de frutas y lácteos?", ["Compras más frecuentes y PEPS", "Comprar más", "Subir la temperatura", "No anotar"], 0, "Menos inventario expuesto."],
        ["vf", "Analizar solo el total de merma es suficiente.", false, "Hay que ver categoría y causa."]
      ]),
      res: ["Usa una tabla categoría × causa.", "Calcula merma total, conocida y desconocida.", "Separa el consumo familiar.", "Prioriza por tamaño y causa.", "Fija metas y revisa el mes siguiente."]
    }
  ]
});
