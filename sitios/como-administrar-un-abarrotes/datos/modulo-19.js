// M19. Punto de venta y tecnología
registrarModulo({
  id: "m19", n: 19, nivel: 5, titulo: "Punto de venta y tecnología", quizMin: 25, quizN: 20,
  objetivo: "Entender qué hace un punto de venta, comparar opciones como SICAR y Loyverse por funciones, elegir el equipo (lector, báscula, impresora, cajón), dar de alta productos, usar los reportes, configurar usuarios y permisos, respaldar la información y practicar en un punto de venta de prueba.",
  clave: "punto de venta pos sicar loyverse software caja registradora lector codigo de barras bascula impresora de tickets cajon reportes usuarios permisos respaldos sin internet",
  actividades: ["Practica en el [punto de venta de prueba S8](#/simulacion/S8): alta de productos, venta, cancelación, devolución, corte X y Z.", "Haz una tabla comparativa de dos sistemas con las funciones que necesitas (lección 19.2)."],
  sims: ["S8"], herr: ["C11", "C15"], gen: ["ticket"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["vf", "Un punto de venta solo sirve para cobrar.", false, "También controla inventario, precios, usuarios y reportes."],
    ["om", "¿Qué reporte ayuda a decidir qué pedir?", ["Productos bajo mínimo", "Lista de cumpleaños", "Clima", "Ninguno"], 0, "Muestra lo que llegó al punto de reorden."],
    ["vf", "Conviene que cada cajero tenga su propio usuario.", true, "Así se sabe quién hizo cada operación."]
  ]),
  lecciones: [
    {
      id: "19-1", e: true, t: "Qué hace un punto de venta", d: "Más que una caja registradora.", min: 30,
      preg: "¿Qué información perderías si cobras con calculadora y libreta?",
      obj: ["Describir las funciones de un punto de venta.", "Relacionarlas con los módulos del curso.", "Decidir si tu tienda lo necesita ya."],
      txt: `Un **punto de venta** (POS, por sus siglas en inglés) es un programa —en computadora, tableta o celular— con equipo (lector, impresora, cajón) que registra cada venta y alimenta la administración de la tienda.

## Funciones principales
| Función | Para qué sirve | Módulo |
|---|---|---|
| **Cobrar** rápido con lector | Menos errores y filas más cortas | M4 |
| **Formas de pago** | Efectivo, tarjeta, transferencia separados | M8 |
| **Cortes X y Z** | Arqueo y control de caja | M4 |
| **Catálogo de productos** | Precios, costos, IVA, categorías | M13, M17 |
| **Inventario** | Existencias que bajan con cada venta | M13 |
| **Mínimos y pedidos** | Productos bajo punto de reorden | M15 |
| **Reportes** | Ventas por producto, categoría, hora, cajero | M6, M29 |
| **Usuarios y permisos** | Quién cancela, quién cambia precios | M23 |
| **Clientes y crédito** | Fiado con límite | M7 |
| **Facturación** | Factura al cliente y global | M10 |

## ¿Cuándo conviene?
- **Ya**, si tienes más de unos cientos de productos, empleados o quieres controlar inventario.
- Con una tiendita muy pequeña, una libreta bien llevada funciona, pero el punto de venta ahorra horas y da información que la libreta no da (ventas por producto, por hora).

## Lo que el punto de venta NO hace solo
- No cuenta el inventario: si no registras compras, merma y devoluciones, sus existencias serán falsas.
- No decide por ti: los reportes hay que leerlos.
- No evita el robo si se comparten usuarios o no se escanea todo.`,
      dentro: `En las cadenas, el punto de venta es el centro de todo: cada escaneo alimenta el reabasto, los precios, la nómina por productividad y los reportes de la empresa (lección 15.8). En una tiendita, el punto de venta es el primer paso para administrar «como cadena» sin tener una oficina.`,
      ej: { tit: "Lo que descubrió Doña Lupe en su primer mes con punto de venta", txt: `- Su hora de más venta es de 19:00 a 20:00 (pensaba que era al mediodía).
- El refresco de 2 L se vende más los sábados.
- Tres productos que creía populares casi no se venden.
- Su ticket promedio por la tarde es $20 más alto que en la mañana.` },
      sim: "S8",
      vida: "Escribe las tres preguntas sobre tu tienda que hoy no puedes contestar (por ejemplo, ¿qué vendo más los sábados?). Un punto de venta debería contestarlas.",
      err: ["Pensar que el sistema controla el inventario sin registrar compras.", "Compartir un solo usuario entre todos.", "No leer los reportes."],
      ejer: [["Menciona cinco funciones de un punto de venta.", "Cobrar, cortes X y Z, inventario, reportes y usuarios (también facturación, mínimos, clientes)."]],
      quiz: qz([
        ["om", "¿Qué función ayuda al reabasto?", ["Mínimos y productos bajo punto de reorden", "Cambiar el color de la pantalla", "Imprimir publicidad", "Nada"], 0, "Muestra qué pedir."],
        ["vf", "El punto de venta cuenta el inventario físico por sí solo.", false, "Hay que registrar compras, merma y hacer conteos."],
        ["om", "¿Qué reporte muestra la hora de más venta?", ["Ventas por hora", "Catálogo", "Usuarios", "Clientes"], 0, "Sirve para horarios y personal."],
        ["vf", "Un punto de venta puede manejar el fiado con límite.", true, "Clientes y crédito."],
        ["vf", "Si todos usan el mismo usuario, el sistema sabe quién hizo cada cancelación.", false, "Cada quien su usuario."]
      ]),
      res: ["El punto de venta cobra, controla y reporta.", "Conecta caja, inventario, precios y facturas.", "Conviene con muchos productos o empleados.", "Necesita registrar compras, merma y conteos.", "Lee sus reportes."]
    },
    {
      id: "19-2", t: "Ejemplos: SICAR, Loyverse y otros", d: "Comparar por funciones, no por marca.", min: 40,
      preg: "¿El sistema gratuito te sirve o necesitas uno de pago?",
      obj: ["Conocer opciones de punto de venta usadas en México.", "Comparar con una tabla de funciones y costos.", "Probar antes de comprar."],
      txt: `Hay muchas opciones. Este curso **no recomienda** ninguna: te enseña a comparar. Dos ejemplos conocidos:

## SICAR
- Software mexicano de punto de venta con una versión enfocada en **abarrotes** ([ficha de SICAR Abarrotes](https://fichas.sicar.mx/PDFs/Ficha_Abarrotes.pdf)).
- Sitios de comparación reportan una **licencia de pago único desde alrededor de $4,940** y prueba gratuita {secundaria} ([Capterra](https://www.capterra.com/p/201314/SICAR-Punto-de-Venta/)).
- Se instala en computadora; tiene módulos como inventario y facturación (revisa cuáles incluye cada versión).

## Loyverse
- Punto de venta en la nube para celular o tableta, con un **plan gratuito** con inventario y reportes básicos {secundaria}.
- Funciones como **inventario avanzado** (órdenes de compra, etiquetas) y **gestión de empleados** son **complementos de pago** {secundaria} ([loyverse.com/pricing](https://loyverse.com/pricing)).
- Los precios de los complementos varían según la fuente; revisa la página oficial {nv}.

## Otras opciones
Existen otros programas comerciales, sistemas incluidos con terminales de cobro y apps de fabricantes. Todos cambian precios y funciones con frecuencia.

## Tabla para comparar
| Función | Sistema A | Sistema B |
|---|---|---|
| Funciona sin internet | | |
| Lector y báscula compatibles | | |
| Inventario con mínimos | | |
| Órdenes de compra | | |
| Usuarios y permisos | | |
| Fiado con límite | | |
| Facturación CFDI y global | | |
| Reportes por producto, categoría y hora | | |
| Respaldo | | |
| Costo: licencia, mensualidad, módulos, soporte | | |

## Antes de comprar
1. Usa la **prueba gratuita** con tus productos reales unos días.
2. Pregunta a otros tenderos de tu zona.
3. Revisa el **soporte** (horario, costo).
4. Pregunta cómo **exportas tus datos** si cambias de sistema.`,
      dentro: `Las cadenas desarrollan o compran sistemas a la medida que cuestan millones. Para la tiendita, la oferta de sistemas accesibles creció mucho en los últimos años. La decisión no es «el mejor sistema», sino el que hace lo que necesitas a un costo que tu margen puede pagar.`,
      ej: { tit: "La comparación de Doña Lupe", txt: `Doña Lupe prueba dos sistemas durante una semana cada uno con sus 650 productos. Elige el que funciona sin internet, le deja manejar fiado con límite y genera la factura global, aunque cuesta más que el otro. El costo se paga con lo que recupera de merma en dos meses.` },
      sim: "S8",
      vida: "Llena la tabla de comparación con dos sistemas que te interesen y prueba al menos uno con tus productos reales.",
      err: ["Elegir solo por precio.", "No probar con productos reales.", "No preguntar cómo exportar tus datos."],
      ejer: [["Menciona cuatro funciones a comparar entre sistemas.", "Funcionar sin internet, inventario con mínimos, usuarios y permisos, facturación (también fiado, reportes, respaldo)."]],
      quiz: qz([
        ["vf", "Este curso recomienda un sistema de punto de venta específico.", false, "Enseña a comparar."],
        ["om", "Según sitios de comparación, la licencia de SICAR es…", ["De pago único desde alrededor de $4,940", "Siempre gratis", "Mensual de $50,000", "No existe"], 0, "Dato de fuente secundaria."],
        ["om", "En Loyverse, ¿qué funciones son complementos de pago?", ["Inventario avanzado y gestión de empleados", "Cobrar", "Ver ventas básicas", "Nada"], 0, "Según reseñas especializadas."],
        ["vf", "Conviene preguntar cómo exportar tus datos antes de elegir un sistema.", true, "Por si cambias."],
        ["om", "¿Qué conviene hacer antes de comprar?", ["Probar con tus productos reales", "Comprar el más caro", "Comprar sin ver", "Nada"], 0, "Prueba gratuita."]
      ]),
      res: ["Hay muchas opciones; compara por funciones.", "SICAR: licencia de pago único (≈ $4,940 según comparadores).", "Loyverse: plan gratuito con complementos de pago.", "Usa una tabla de funciones y costos.", "Prueba con tus productos y revisa soporte y exportación."]
    },
    {
      id: "19-3", t: "Lector de código de barras, báscula, impresora y cajón", d: "El equipo que acompaña al software.", min: 30,
      preg: "¿Qué equipo necesitas para empezar y qué puede esperar?",
      obj: ["Conocer el equipo de un punto de venta.", "Verificar compatibilidad con el software.", "Priorizar compras de equipo."],
      txt: `## El equipo
| Equipo | Para qué | Notas |
|---|---|---|
| **Computadora, tableta o celular** | Corre el sistema | Revisa requisitos del software |
| **Lector de código de barras** | Escanear productos | USB, inalámbrico o la cámara del celular (más lenta) |
| **Impresora de tickets** | Ticket para el cliente y cortes | Térmica (no usa tinta); revisa ancho del papel |
| **Cajón de dinero** | Guardar efectivo; se abre con el sistema | Con llave; conectado a la impresora |
| **Báscula** | Venta por kilo | Ideal si se conecta al sistema o imprime etiquetas (lección 3.6) |
| **Terminal de cobro** | Tarjetas | Puede integrarse o funcionar aparte (M8) |
| **Lector de etiquetas / impresora de etiquetas** | Precios y códigos internos | Útil para granel |
| **No break o regulador** | Proteger el equipo de variaciones de luz | Evita perder ventas |

## Prioridad para empezar
1. Dispositivo + **lector** (lo que más acelera).
2. **Cajón** con llave.
3. **Impresora** de tickets.
4. Báscula conectada (si vendes mucho a granel).
5. Impresora de etiquetas.

## Compatibilidad
Antes de comprar, pregunta al proveedor del software qué marcas y modelos funcionan. Un lector «universal» casi siempre funciona; básculas e impresoras requieren revisar.

## Cuidados
- Papel térmico guardado lejos del calor.
- Limpia el lector y la báscula.
- Cables ordenados y fuera del alcance de los clientes.`,
      dentro: `Las cadenas usan equipos integrados: escáneres empotrados en el mostrador, básculas conectadas y cajones que solo abren con una venta. El mismo principio aplica a una tienda pequeña: que el cajón **solo se abra con una venta registrada** es un control contra el robo.`,
      ej: { tit: "El equipo de Doña Lupe", txt: `Tableta (ya la tenía), lector inalámbrico $900, impresora térmica $1,600, cajón con llave $1,200, regulador $450. Total: **$4,150**. La báscula conectada la deja para el siguiente año.` },
      sim: "S8",
      vida: "Revisa si tu cajón de dinero se puede abrir sin registrar una venta. Si es así, configúralo para que solo abra con venta o con autorización.",
      err: ["Comprar equipo sin verificar compatibilidad.", "Cajón que se abre sin venta.", "No proteger el equipo de variaciones de luz."],
      ejer: [["¿Qué equipo acelera más el cobro?", "El lector de código de barras."], ["¿Qué ventaja tiene la impresora térmica?", "No usa tinta."]],
      quiz: qz([
        ["om", "¿Qué equipo conviene comprar primero?", ["Lector de código de barras", "Impresora de etiquetas", "Cámara", "Báscula"], 0, "Acelera y reduce errores."],
        ["vf", "Conviene que el cajón solo se abra con una venta registrada.", true, "Es un control."],
        ["om", "¿Qué protege el equipo de variaciones de luz?", ["No break o regulador", "El lector", "El papel", "La báscula"], 0, "Evita daños."],
        ["vf", "Todas las básculas funcionan con cualquier sistema.", false, "Hay que verificar compatibilidad."],
        ["om", "El papel de la impresora térmica debe guardarse…", ["Lejos del calor", "Al sol", "Mojado", "En el refrigerador"], 0, "El calor lo oscurece."]
      ]),
      res: ["Dispositivo, lector, impresora, cajón y báscula.", "Prioriza lector, cajón e impresora.", "Verifica compatibilidad con el software.", "Cajón que solo abre con venta.", "Protege el equipo con regulador."]
    },
    {
      id: "19-4", t: "Alta de productos, precios y existencias", d: "Un catálogo limpio desde el primer día.", min: 35,
      preg: "Si das de alta 600 productos con prisas, ¿qué puede salir mal?",
      obj: ["Dar de alta productos con todos sus datos.", "Capturar el inventario inicial.", "Mantener el catálogo actualizado."],
      txt: `## Campos de cada producto
| Campo | Por qué importa |
|---|---|
| Código (de barras o interno) | Identificación única (lección 13.1) |
| Descripción clara | «Refresco cola 600 ml», no «refresco» |
| Departamento o categoría | Reportes por categoría (lección 6.4) |
| Costo | Margen y utilidad |
| Precio de venta | Cobro |
| Tasa de IVA | Factura global y declaración (M11) |
| Unidad (pieza, kilo) | Venta a granel |
| Mínimo (punto de reorden) | Reabasto (M15) |
| Proveedor | Órdenes de compra |

## Cómo dar de alta muchos productos
1. **Por categorías**: termina una antes de seguir.
2. **Escaneando**: pasa el lector y completa los datos.
3. **Importando** desde una hoja de cálculo, si el sistema lo permite.
4. **Productos sin código**: crea códigos internos con un rango por categoría.

## Inventario inicial
Después del alta, haz un **conteo físico** (lección 13.2) y captura existencias. Sin eso, el inventario del sistema empieza mal y nunca cuadrará.

## Mantenimiento
- Cada **compra** se registra (entrada) con su costo.
- Cada **merma** se registra (salida con motivo).
- Cada **cambio de precio** se hace en el sistema y en la etiqueta.
- Productos descontinuados se **desactivan**, no se borran (para conservar el historial).`,
      dentro: `En las cadenas, el catálogo («datos maestros») tiene un equipo dedicado y reglas estrictas, porque un error se replica en miles de tiendas. En una tiendita, un error de costo o de IVA se replica en cada venta del producto. Vale la pena dedicar tiempo a capturar bien.`,
      ej: { tit: "El alta de Doña Lupe", txt: `Tres tardes de alta por categorías y un domingo de conteo. Errores encontrados al revisar: 14 productos sin costo, 6 con IVA equivocado y 3 duplicados. Los corrige antes de empezar a vender con el sistema.` },
      sim: "S8",
      vida: "Revisa en tu sistema (o lista) 20 productos: ¿tienen costo, precio, IVA, categoría y mínimo?",
      err: ["Dar de alta sin costo.", "No hacer conteo inicial.", "Borrar productos en lugar de desactivarlos."],
      ejer: [["¿Por qué el costo es un campo importante?", "Porque sin costo no se pueden calcular margen ni utilidad."], ["¿Qué haces con un producto descontinuado?", "Desactivarlo para conservar su historial."]],
      quiz: qz([
        ["om", "¿Qué se hace después de dar de alta los productos?", ["Un conteo físico para capturar existencias", "Nada", "Borrar todo", "Subir precios"], 0, "Inventario inicial."],
        ["vf", "Un producto sin costo en el sistema no afecta los reportes.", false, "Distorsiona margen y utilidad."],
        ["om", "¿Cómo se registra una merma en el sistema?", ["Salida con motivo", "Venta normal", "No se registra", "Entrada"], 0, "Para que la existencia cuadre."],
        ["vf", "Conviene dar de alta por categorías.", true, "Ordenado y completo."],
        ["om", "¿Qué conviene hacer con productos descontinuados?", ["Desactivarlos", "Borrarlos", "Venderlos a cero", "Duplicarlos"], 0, "Conserva el historial."]
      ]),
      res: ["Cada producto con código, descripción, categoría, costo, precio, IVA, unidad y mínimo.", "Da de alta por categorías o importando.", "Haz conteo inicial.", "Registra compras, mermas y cambios de precio.", "Desactiva, no borres."]
    },
    {
      id: "19-5", e: true, t: "Reportes: ventas, utilidad y productos más vendidos", d: "Los reportes que conviene leer cada día, semana y mes.", min: 35,
      preg: "Tu sistema tiene 40 reportes. ¿Cuáles lees?",
      obj: ["Elegir los reportes clave de una tienda.", "Leerlos con una frecuencia fija.", "Convertir reportes en decisiones."],
      txt: `## Diario (5 minutos)
| Reporte | Pregunta que responde |
|---|---|
| Corte Z | ¿Cuánto vendí y cómo me pagaron? |
| Cancelaciones y devoluciones | ¿Hubo algo raro? |
| Productos bajo mínimo | ¿Qué tengo que pedir? |

## Semanal (20 minutos)
| Reporte | Pregunta |
|---|---|
| Ventas por día y por hora | ¿Cuándo vendo más? ¿Tengo el personal adecuado? |
| Ticket promedio y número de tickets | ¿Más clientes o tickets más grandes? |
| Top 20 productos | ¿Mis A están completos? |
| Ventas por cajero | ¿Hay diferencias raras? |

## Mensual (1 hora)
| Reporte | Pregunta |
|---|---|
| Ventas y utilidad por categoría | ¿Dónde gano? (lección 6.4) |
| ABC de productos | ¿Qué cuidar y qué quitar? (M15) |
| Productos sin venta en 90 días | ¿Qué es hueso? (lección 14.6) |
| Margen por producto | ¿Qué precios están mal? |
| Inventario valorizado | ¿Cuánto dinero tengo en mercancía? |

## De reporte a decisión
Cada reporte debe terminar en **una acción**:
- «El jueves de 19 a 21 h hay 30 % más tickets» → cubrir con dos personas.
- «Las galletas X no se venden» → liquidar y no recomprar.
- «El margen del aceite bajó a 9 %» → revisar costo y precio.`,
      dentro: `Los gerentes de tienda de las cadenas reciben cada mañana un tablero con sus ventas, faltantes, merma y comparativo contra la meta. No leen todo: leen excepciones. La tiendita puede tener su propio «tablero» con 5 números (M29).`,
      ej: { tit: "Tres decisiones de Doña Lupe por sus reportes", txt: `1. Reporte por hora: de 19 a 21 h hay fila → Toño entra a esa hora.
2. Top 20: el pan de caja integral está en el lugar 14 pero se agota → sube su mínimo.
3. Margen por producto: 9 productos con margen menor a 10 % → revisa costos y precios.` },
      sim: "S8", herr: "C15",
      vida: "Escribe tu rutina de reportes: 3 diarios, 4 semanales y 5 mensuales. Pon un recordatorio.",
      err: ["Leer reportes sin decidir nada.", "Revisar solo el total de ventas.", "No revisar cancelaciones."],
      ejer: [["¿Qué reporte usarías para decidir horarios del personal?", "Ventas o tickets por hora."], ["¿Qué reporte muestra productos hueso?", "Productos sin venta en 90 días."]],
      quiz: qz([
        ["om", "¿Qué reporte conviene revisar cada día?", ["Cancelaciones y devoluciones", "Ventas anuales", "ABC", "Inventario valorizado"], 0, "Detecta anomalías."],
        ["om", "¿Qué reporte ayuda a decidir qué quitar del surtido?", ["Productos sin venta en 90 días", "Corte Z", "Ventas por hora", "Cancelaciones"], 0, "Productos hueso."],
        ["vf", "Cada reporte debe terminar en una acción.", true, "Si no, es solo información."],
        ["num", "Vendiste $8,000 en 100 tickets. ¿Ticket promedio?", 80, "$", "8,000 ÷ 100."],
        ["vf", "Basta revisar el total de ventas para administrar bien.", false, "Hay que ver categorías, productos, horas y márgenes."]
      ]),
      res: ["Diario: corte, cancelaciones y bajo mínimo.", "Semanal: horas, ticket, top 20 y cajeros.", "Mensual: categorías, ABC, sin venta, margen e inventario.", "Cada reporte termina en una acción.", "Lee excepciones, no todo."]
    },
    {
      id: "19-6", t: "Usuarios y permisos de cajeros", d: "Quién puede hacer qué en el sistema.", min: 30,
      preg: "¿Quién puede cancelar una venta en tu tienda?",
      obj: ["Crear usuarios por persona.", "Asignar permisos según la función.", "Revisar la bitácora de operaciones sensibles."],
      txt: `## Un usuario por persona
Cada persona que cobra debe tener **su propio usuario y contraseña**. Así el sistema registra quién vendió, canceló o abrió el cajón.

## Permisos sugeridos
| Operación | Cajero | Encargado | Dueño |
|---|---|---|---|
| Vender | ✓ | ✓ | ✓ |
| Aplicar descuento | — | ✓ (con límite) | ✓ |
| Cancelar una venta o un renglón | — | ✓ | ✓ |
| Devolución | — | ✓ | ✓ |
| Cambiar precios | — | — | ✓ |
| Ajustar inventario | — | — | ✓ |
| Abrir cajón sin venta | — | ✓ | ✓ |
| Corte Z | — | ✓ | ✓ |
| Ver reportes de utilidad | — | — | ✓ |

## Reglas
- **Nadie comparte su contraseña**; se cambia si alguien deja de trabajar.
- Las operaciones sensibles (cancelar, devolver, abrir cajón) piden **autorización** con clave del encargado.
- Revisa cada semana la **bitácora** de cancelaciones, descuentos y aperturas de cajón por usuario.

## Con familia
También los familiares tienen su usuario. No es desconfianza: es información para todos (lección 22.7).`,
      dentro: `En las cadenas, cada cajero inicia sesión con su credencial y las cancelaciones requieren la llave o clave de un supervisor. Los reportes de excepciones por cajero son una herramienta estándar de prevención de pérdidas. El mismo esquema funciona con dos o tres personas.`,
      ej: { tit: "Lo que mostró la bitácora", txt: `Al revisar la bitácora semanal, Doña Lupe ve que un usuario tenía 12 aperturas de cajón sin venta en una semana, contra 2 de los demás. Conversa: el cajero abría el cajón para dar cambio a otros negocios sin registrarlo. Acuerdan que el cambio se registra como operación (y no se hace en horas de mucha venta).` },
      sim: "S8",
      vida: "Crea un usuario para cada persona que cobra y quita a los cajeros el permiso de cancelar y cambiar precios.",
      err: ["Compartir un solo usuario.", "Dar permiso de cambiar precios a todos.", "No revisar la bitácora."],
      ejer: [["¿Quién debería poder cambiar precios?", "Solo el dueño (o quien él designe)."], ["¿Qué operaciones conviene revisar en la bitácora?", "Cancelaciones, descuentos, devoluciones y aperturas de cajón sin venta."]],
      quiz: qz([
        ["vf", "Cada persona que cobra debe tener su propio usuario.", true, "Así se sabe quién hizo cada operación."],
        ["om", "¿Qué operación debería requerir autorización?", ["Cancelar una venta", "Escanear un producto", "Imprimir un ticket", "Saludar"], 0, "Es una operación sensible."],
        ["vf", "Compartir contraseñas entre cajeros es una buena práctica.", false, "Pierdes el control."],
        ["om", "¿Qué hacer con el usuario de alguien que deja de trabajar?", ["Desactivarlo o cambiar contraseña", "Dejarlo igual", "Dárselo a otro", "Nada"], 0, "Seguridad."],
        ["vf", "Los familiares también deben tener su usuario.", true, "Información para todos."]
      ]),
      res: ["Un usuario por persona.", "Permisos según la función.", "Operaciones sensibles con autorización.", "Revisa la bitácora cada semana.", "Desactiva usuarios de quien se va."]
    },
    {
      id: "19-7", t: "Respaldos y qué hacer si se va la luz o el internet", d: "Que la tienda siga vendiendo y no pierdas tus datos.", min: 30,
      preg: "Se descompone la computadora del punto de venta. ¿Pierdes tu catálogo y tus ventas?",
      obj: ["Respaldar la información del punto de venta.", "Preparar un plan de contingencia.", "Recuperar la operación después de una falla."],
      txt: `## Respaldos
| Qué respaldar | Cada cuánto | Dónde |
|---|---|---|
| Base de datos del sistema (catálogo, ventas, inventario) | Diario o semanal | Memoria externa y/o nube |
| Facturas (XML y PDF) | Al emitirlas | Nube y computadora |
| Cortes Z y reportes mensuales | Mensual | Nube o impresos |

Regla práctica: **dos copias, en dos lugares distintos** (por ejemplo, la computadora y la nube).

Los sistemas en la nube guardan los datos en servidores del proveedor, pero conviene **exportar** reportes periódicamente por si cambias de proveedor.

## Si se va el internet
- Revisa si tu sistema **funciona sin conexión** (muchos lo hacen y sincronizan después).
- La terminal de tarjeta puede no funcionar: ten **efectivo de cambio** y opción de transferencia.

## Si se va la luz
- Un **no break** da minutos para cerrar ventas y guardar.
- Ten un **plan en papel**: libreta de ventas con hora, productos y monto; después las capturas.
- Cuida la cadena de frío (lección 14.3).

## Si se descompone el equipo
1. Usa el plan en papel.
2. Restaura el respaldo en otro equipo.
3. Captura las ventas en papel.
4. Haz un **conteo** de productos A para verificar existencias.

## Contraseñas
Guarda en un lugar seguro las contraseñas de: sistema, nube, facturador, terminal y correo.`,
      dentro: `Las cadenas tienen redundancia: servidores duplicados, enlaces de internet de respaldo y plantas de luz. Una tiendita no necesita eso, pero sí un respaldo semanal y una libreta de contingencia. Perder el catálogo de 650 productos son días de trabajo.`,
      ej: { tit: "La tableta de Doña Lupe se cae al piso", txt: `Se rompe la tableta un sábado. Doña Lupe vende con libreta toda la tarde. El lunes compra otra tableta, inicia sesión en su sistema en la nube y recupera catálogo e inventario. Captura las 112 ventas del sábado desde la libreta. Pierde solo un día de reportes.` },
      sim: "S8",
      vida: "Haz hoy un respaldo de tu sistema y guárdalo en dos lugares. Deja una libreta de contingencia junto a la caja.",
      err: ["No respaldar nunca.", "Guardar el respaldo en el mismo equipo.", "No tener plan en papel."],
      ejer: [["¿Cuál es la regla práctica de respaldos de la lección?", "Dos copias en dos lugares distintos."], ["¿Qué haces si se va la luz en plena venta?", "Usar el no break para cerrar, y seguir con la libreta de contingencia."]],
      quiz: qz([
        ["vf", "Un respaldo guardado en el mismo equipo es suficiente.", false, "Si se descompone, se pierden ambos."],
        ["om", "¿Qué conviene si se va el internet?", ["Un sistema que funcione sin conexión y efectivo de cambio", "Cerrar la tienda", "No vender", "Llamar al SAT"], 0, "Seguir vendiendo."],
        ["om", "¿Qué se hace después de restaurar un respaldo?", ["Capturar ventas de papel y contar productos A", "Nada", "Borrar todo", "Cambiar de giro"], 0, "Verificar existencias."],
        ["vf", "Conviene guardar en un lugar seguro las contraseñas de los sistemas.", true, "Para recuperar acceso."],
        ["om", "¿Qué equipo da minutos de luz para cerrar ventas?", ["No break", "Lector", "Báscula", "Impresora"], 0, "Respaldo de energía."]
      ]),
      res: ["Respalda diario o semanal en dos lugares.", "Exporta reportes aunque uses la nube.", "Sistema que funcione sin conexión y plan en papel.", "No break para cortes de luz.", "Guarda contraseñas en lugar seguro."]
    },
    {
      id: "19-8", t: "Práctica en el punto de venta de prueba del curso", d: "Alta, venta, cancelación, devolución y cortes.", min: 35,
      preg: "¿Puedes hacer un día completo de caja en el sistema sin errores?",
      obj: ["Dar de alta productos en un sistema de prueba.", "Realizar ventas, cancelaciones y devoluciones.", "Sacar cortes X y Z y explicarlos."],
      txt: `El simulador [S8](#/simulacion/S8) es un punto de venta **de práctica**: no se conecta a nada y todos los productos son ficticios. Sigue este guion.

## Guion de práctica
1. **Alta**: crea 3 productos con código, costo, precio e IVA:
   - «Agua natural 1 L» · costo $7 · precio $12 · IVA 16 %.
   - «Pan blanco» · costo $3 · precio $5 · IVA 0 %.
   - «Jabón de barra» · costo $11 · precio $16 · IVA 16 %.
2. **Ventas**: registra 5 ventas con efectivo y tarjeta.
3. **Error**: agrega un producto de más y **cancela el renglón** (pide autorización).
4. **Devolución**: un cliente devuelve un jabón; registra la devolución.
5. **Corte X**: revisa lo vendido hasta el momento.
6. **Retiro parcial**: registra un retiro de efectivo.
7. **Corte Z**: cierra el día y compara con lo esperado.

## Qué observar
- ¿El inventario bajó con cada venta?
- ¿La devolución regresó el producto al inventario?
- ¿El corte separa efectivo y tarjeta?
- ¿Las cancelaciones aparecen en el corte?
- ¿El margen de cada producto es el esperado?

## Errores comunes que el simulador te deja cometer
- Vender un producto sin precio.
- Hacer corte Z dos veces.
- Cancelar sin autorización.

## Preguntas para reflexionar
- ¿Qué permisos le darías a un cajero nuevo?
- ¿Qué reporte revisarías al final del día?`,
      dentro: `Las cadenas capacitan a sus cajeros en sistemas de prueba antes de dejarlos cobrar. Si contratas personal (M22), usa el simulador o el modo de prueba de tu sistema para entrenarlos sin afectar tus datos reales.`,
      ej: { tit: "El corte Z del guion (ejemplo)", txt: `| Concepto | Monto |
|---|---|
| Ventas en efectivo | $78 |
| Ventas con tarjeta | $33 |
| Devoluciones | −$16 |
| Cancelaciones de renglón | 1 |
| Retiro parcial | $50 |
| Efectivo esperado (fondo $200) | 200 + 78 − 16 − 50 = **$212** |` },
      sim: "S8",
      vida: "Si tienes punto de venta, usa su modo de prueba (o el simulador) para entrenar a quien cubre la caja.",
      err: ["Hacer corte Z para ver cómo vas.", "No registrar devoluciones.", "Dar permisos de más al practicar."],
      ejer: [["Fondo $300, ventas en efectivo $450, devolución en efectivo $20, retiro $200. ¿Efectivo esperado?", "300 + 450 − 20 − 200 = $530."]],
      quiz: qz([
        ["num", "Fondo $200, ventas en efectivo $500, retiro $300. ¿Efectivo esperado?", 400, "$", "200 + 500 − 300."],
        ["vf", "Una devolución debe regresar el producto al inventario si está en buen estado.", true, "Si no, la existencia queda mal."],
        ["om", "¿Qué corte cierra el día?", ["Corte X", "Corte Z", "Corte de cabello", "Ninguno"], 1, "Reinicia acumulados."],
        ["vf", "Es buena idea entrenar al personal en un sistema de prueba.", true, "No afecta tus datos reales."],
        ["om", "Cancelar un renglón debería requerir…", ["Autorización", "Nada", "Pagar una multa", "Llamar al proveedor"], 0, "Control."]
      ]),
      res: ["Practica alta, ventas, cancelaciones y devoluciones.", "Revisa que el inventario se mueva con cada operación.", "Saca corte X y Z y explícalos.", "No hagas corte Z para revisar.", "Entrena al personal en modo de prueba."]
    }
  ]
});
