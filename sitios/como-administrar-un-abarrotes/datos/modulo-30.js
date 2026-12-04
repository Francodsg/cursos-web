// M30. Crecer
registrarModulo({
  id: "m30", n: 30, nivel: 8, titulo: "Crecer", quizMin: 25, quizN: 20,
  objetivo: "Decidir cuándo abrir una segunda sucursal, administrar a distancia, aprovechar el volumen para comprar mejor, vender en línea y por apps de reparto, financiar el crecimiento y planear la sucesión del negocio familiar.",
  clave: "crecer segunda sucursal administrar a distancia compras centralizadas volumen vender en linea apps de reparto financiar crecimiento sucesion negocio familiar testamento",
  actividades: ["Responde la lista de la lección 30.1: ¿tu tienda está lista para una segunda sucursal?", "Escribe tu plan de sucesión básico (lección 30.6)."],
  sims: ["S14", "S15"], herr: ["C14", "C6", "C5"], gen: ["equilibrio", "flujo"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["vf", "Antes de abrir una segunda sucursal, la primera debe funcionar sin depender todo el tiempo del dueño.", true, "Manual, equipo y controles."],
    ["om", "¿Qué ventaja da tener dos tiendas?", ["Comprar más volumen y negociar mejor", "No tener que controlar", "Pagar menos IVA siempre", "Nada"], 0, "Escala."],
    ["vf", "Conviene financiar una segunda sucursal con el dinero del inventario de la primera.", false, "Se debilita la tienda que funciona."]
  ]),
  lecciones: [
    {
      id: "30-1", e: true, t: "Cuándo abrir una segunda sucursal", d: "Señales de que estás listo y de que no.", min: 40,
      preg: "Tu tienda va bien. ¿Abrir otra duplica las ganancias?",
      obj: ["Evaluar si la tienda actual está lista para replicarse.", "Calcular el riesgo de la segunda sucursal.", "Planear la apertura con números."],
      txt: `## La lista de «listo para crecer»
- [ ] La tienda actual tiene **utilidad estable** al menos 12 meses.
- [ ] Hay **fondo de emergencia** y no dependes de préstamos caros.
- [ ] Existe un **manual** y alguien de confianza puede operar sin ti (lección 22.6).
- [ ] Tienes **punto de venta** con inventario y reportes confiables (M19).
- [ ] Tu **merma** y tus **diferencias de caja** están bajo control (M16, M4).
- [ ] Conoces tu **propuesta de valor** y por qué te eligen (lección 27.7).
- [ ] Encontraste una **ubicación** con datos (lección 3.1).
- [ ] Tienes la **inversión** completa con capital de trabajo y colchón (lección 3.2).

Si te faltan tres o más, primero fortalece la tienda actual.

## Por qué no se duplica la ganancia
- La nueva tienda tarda meses en llegar a su equilibrio (lección 3.8).
- Tu tiempo se divide: la primera puede empeorar.
- Nuevos gastos fijos: renta, personal, equipo.
- Más riesgo: dos tiendas expuestas a merma y seguridad.

## Lo que sí mejora
- **Compras**: más volumen, mejores precios (lección 30.3).
- **Personal**: puedes formar a alguien de confianza para encargado.
- **Marca local**: dos tiendas te hacen más conocido.

## Planear
1. Estudio de ubicación.
2. Presupuesto con tres escenarios (lección 28.2).
3. Flujo de efectivo de 6 meses de las **dos** tiendas (lección 5.3).
4. Encargado y equipo capacitados antes de abrir.
5. Plan de 90 días (lección 3.8).`,
      dentro: `Las cadenas crecen con un modelo replicable: mismos procesos, mismo diseño, mismos indicadores. FEMSA abrió más de mil tiendas OXXO en 2025 {secundaria}, pero también cerró ubicaciones; crecer y depurar van juntos. Para una tiendita, la segunda sucursal es el primer paso para convertirse en una pequeña cadena: necesita el mismo principio de replicabilidad.`,
      ej: { tit: "La lista de Doña Lupe", txt: `Cumple 7 de 8: le falta el colchón completo para la nueva tienda. Pospone la apertura 4 meses mientras ahorra $60,000. Abre en enero con encargada capacitada (Mari) y plan de 90 días.` },
      sim: "S14", herr: "C14",
      vida: "Responde la lista con honestidad. Si te faltan puntos, conviértelos en metas de los próximos meses.",
      err: ["Abrir porque «a la primera le va bien» sin revisar el sistema.", "Financiarse con el inventario de la primera.", "No tener encargado de confianza."],
      ejer: [["Menciona cuatro puntos de la lista «listo para crecer».", "Utilidad estable, fondo de emergencia, manual con alguien que opere sin ti y punto de venta confiable (también merma controlada, propuesta de valor, ubicación, inversión completa)."], ["¿Por qué no se duplica la ganancia al abrir otra tienda?", "Porque la nueva tarda en llegar al equilibrio, se divide tu tiempo y suben gastos y riesgos."]],
      quiz: qz([
        ["vf", "Abrir una segunda sucursal duplica automáticamente la ganancia.", false, "La nueva tarda en llegar al equilibrio."],
        ["om", "¿Qué conviene tener antes de abrir?", ["Un manual y alguien de confianza que opere sin ti", "Solo entusiasmo", "Un préstamo gota a gota", "Nada"], 0, "Replicabilidad."],
        ["om", "Si te faltan tres o más puntos de la lista…", ["Fortaleces primero la tienda actual", "Abres de todas formas", "Cierras", "Pides prestado"], 0, "Base sólida."],
        ["vf", "El flujo de efectivo debe incluir las dos tiendas.", true, "La nueva consume efectivo."],
        ["om", "¿Qué mejora con dos tiendas?", ["Poder de compra", "Menos trabajo", "Menos riesgo siempre", "Nada"], 0, "Volumen."]
      ]),
      res: ["Revisa la lista «listo para crecer».", "La ganancia no se duplica de inmediato.", "Mejora el poder de compra y la marca local.", "Planea ubicación, escenarios, flujo y equipo.", "No debilites la tienda que funciona."]
    },
    {
      id: "30-2", t: "Administrar a distancia", d: "Controlar una tienda donde no estás todo el día.", min: 35,
      preg: "Si estás en la tienda 1, ¿cómo sabes qué pasa en la tienda 2?",
      obj: ["Diseñar controles para una tienda a distancia.", "Elegir indicadores diarios y semanales.", "Construir confianza con el encargado."],
      txt: `## Las herramientas
| Herramienta | Qué te dice |
|---|---|
| **Punto de venta en la nube** | Ventas, tickets, cancelaciones en tiempo real |
| **Corte Z por mensaje** | Ventas y formas de pago al cierre |
| **Arqueo firmado con foto** | Diferencias de caja |
| **Cámaras con acceso remoto** | Operación y seguridad (con aviso) |
| **Tablero semanal** | Indicadores contra meta (M29) |
| **Conteos cíclicos** | Precisión de inventario |
| **Visitas sin aviso** | Lo que no muestran los números |

## El encargado
- **Elige bien**: honestidad, liderazgo, conocimiento del manual.
- **Define responsabilidades**: apertura, cierre, caja, recepción, personal.
- **Incentivo** ligado a indicadores que controla (por ejemplo, merma y diferencias de caja), definido por escrito y conforme a la ley laboral.
- **Reunión semanal** de 30 minutos con el tablero.

## Reglas que no cambian
- Cancelaciones con autorización.
- Pagos a proveedores por transferencia desde la cuenta central.
- Retiros y depósitos diarios registrados.
- Mismos procesos que en la tienda 1.

## Confianza con controles
Los controles no son desconfianza: protegen al encargado honesto y te dan tranquilidad. Explícalos desde el principio.`,
      dentro: `Los supervisores de las cadenas atienden varias tiendas: revisan reportes diarios, visitan sin aviso y hacen auditorías. La tiendita con dos sucursales necesita un supervisor: el dueño. Con un punto de venta en la nube y un tablero, puede saber cada noche cómo fue el día en cada tienda.`,
      ej: { tit: "La noche de Doña Lupe", txt: `A las 22:15 recibe de Mari el corte Z y la foto del arqueo firmado de la sucursal 2. En 5 minutos revisa en el sistema: ventas, cancelaciones (2, autorizadas) y bajo mínimo. Los lunes revisan juntas el tablero. Una vez a la semana visita sin aviso.` },
      sim: "S15",
      vida: "Si tienes o tendrás otra tienda, define hoy los tres reportes que recibirás cada noche.",
      err: ["Confiar sin controles.", "Controlar sin explicar.", "Cambiar procesos entre tiendas."],
      ejer: [["Menciona cinco herramientas para administrar a distancia.", "Punto de venta en la nube, corte Z por mensaje, arqueo con foto, cámaras y tablero (también conteos y visitas)."]],
      quiz: qz([
        ["vf", "Los controles a distancia también protegen al encargado honesto.", true, "Demuestran su trabajo."],
        ["om", "¿Qué conviene recibir cada noche?", ["Corte Z y foto del arqueo", "Nada", "Solo un mensaje de «todo bien»", "El recibo de luz"], 0, "Información verificable."],
        ["om", "¿Cómo se pagan los proveedores en un esquema de dos tiendas?", ["Por transferencia desde la cuenta central", "En efectivo de cualquier caja", "Con fiado", "Como sea"], 0, "Control."],
        ["vf", "Las visitas sin aviso ayudan a ver lo que no muestran los números.", true, "Observación directa."],
        ["om", "¿Con qué conviene ligar el incentivo del encargado?", ["Indicadores que controla, por escrito", "Su simpatía", "Nada", "El clima"], 0, "Objetivo y legal."]
      ]),
      res: ["Usa punto de venta en la nube, cortes y arqueos con foto.", "Tablero semanal y conteos cíclicos.", "Encargado con responsabilidades e incentivo claros.", "Mismas reglas en todas las tiendas.", "Controles explicados generan confianza."]
    },
    {
      id: "30-3", t: "Comprar mejor con más volumen", d: "Aprovechar el tamaño sin llenarse de inventario.", min: 30,
      preg: "Con dos tiendas, ¿pides por separado o juntas?",
      obj: ["Centralizar compras entre sucursales.", "Negociar con el volumen combinado.", "Evitar el exceso de inventario."],
      txt: `## Compras centralizadas
- **Un solo responsable** de compras para las dos tiendas.
- **Pedido consolidado** a cada proveedor con entrega en ambas o en una (con traspaso).
- **Mínimos y reorden** por tienda, pero negociación conjunta.

## Qué negociar con el volumen
| Tema | Ejemplo |
|---|---|
| Precio | Descuento por volumen combinado |
| Plazo | De 15 a 30 días |
| Frecuencia | Más visitas |
| Promociones | Apoyos para ambas tiendas |
| Equipo | Refrigeradores para la nueva tienda |

## Traspasos entre tiendas
Si una tienda tiene exceso y la otra falta, se **traspasa** con registro (salida de una, entrada en la otra). Evita compras innecesarias y productos hueso.

## Cuidado
- El volumen no justifica comprar de más (lección 12.7).
- Revisa que cada tienda tenga su **surtido** según sus clientes; no todo se vende igual.

## Alianzas
Si no tienes dos tiendas, la compra en grupo con otros tenderos logra efectos parecidos (lección 27.8).`,
      dentro: `La compra centralizada es una de las ventajas más grandes de las cadenas: negocian para todas sus tiendas, reciben en centros de distribución y reparten. Una pequeña cadena de dos o tres tiendas puede capturar parte de esa ventaja con un solo comprador y pedidos consolidados.`,
      ej: { tit: "La negociación con dos tiendas", txt: `Con las compras de ambas tiendas ($34,000 al mes en abarrotes), Doña Lupe consigue con su distribuidora 3 % de descuento y 30 días de plazo. Ahorro: $1,020 al mes y un ciclo de efectivo más corto.` },
      herr: "C17",
      vida: "Si tienes dos tiendas, consolida esta semana los pedidos de tus tres proveedores principales.",
      err: ["Cada tienda pide por su lado.", "Comprar de más por el descuento.", "Traspasos sin registro."],
      ejer: [["Compras conjuntas de $40,000 con 2.5 % de descuento. ¿Ahorro mensual?", "$1,000."], ["¿Cómo se registra un traspaso entre tiendas?", "Salida en una tienda y entrada en la otra."]],
      quiz: qz([
        ["num", "Compras de $50,000 con 3 % de descuento por volumen. ¿Ahorro?", 1500, "$", "50,000 × 0.03."],
        ["vf", "Los traspasos entre tiendas deben registrarse.", true, "Para que los inventarios cuadren."],
        ["om", "¿Qué se negocia con volumen combinado?", ["Precio, plazo y promociones", "El color de la tienda", "El IVA", "Nada"], 0, "Condiciones."],
        ["vf", "Todas las sucursales deben tener exactamente el mismo surtido.", false, "Depende de sus clientes."],
        ["om", "Sin dos tiendas, ¿cómo logras efectos parecidos?", ["Compras en grupo con otros tenderos", "No se puede", "Pidiendo prestado", "Subiendo precios"], 0, "Alianzas."]
      ]),
      res: ["Un responsable de compras para todas las tiendas.", "Pedidos consolidados y negociación conjunta.", "Traspasos con registro.", "No compres de más por el descuento.", "Surtido según los clientes de cada tienda."]
    },
    {
      id: "30-4", t: "Vender en línea y por apps de reparto", d: "Canales digitales para una tienda de barrio.", min: 30,
      preg: "¿Te conviene estar en una app de reparto que cobra comisión?",
      obj: ["Conocer los canales digitales para tiendas.", "Calcular el costo de las apps de reparto.", "Mantener el control de precios y entregas."],
      txt: `## Canales
| Canal | Costo | Control |
|---|---|---|
| **WhatsApp propio** con catálogo (lección 21.3) | Tu tiempo y entrega | Total |
| **Página o tienda en línea** sencilla | Mensualidad de la plataforma | Alto |
| **Apps de reparto** | Comisión por pedido (varía por app y acuerdo) {nv} | Medio: reglas de la app |
| **Apps de fabricantes** (entregas de su marca) | Según el acuerdo | Bajo |

## Calcular la comisión de una app
Si la app cobra un porcentaje de cada pedido, ese costo sale de tu margen:
- Pedido de $250, margen 22 % = $55.
- Comisión de la app de ejemplo 20 % = $50.
- Te quedan **$5** antes de empaques y tiempo.

Opciones: precios distintos en la app (si la ley y la app lo permiten, mostrando el precio total), pedido mínimo, solo productos de mejor margen, o preferir tu canal propio.

## Buenas prácticas
- Catálogo con **fotos reales** y precios correctos.
- **Disponibilidad** actualizada (no ofrecer lo que no hay).
- Tiempo de preparación corto.
- Empaque cuidadoso (frescos, refrigerados).
- Registrar cada pedido en el punto de venta.`,
      dentro: `Las cadenas y fabricantes ya venden por apps: Modelorama Now supera los 100 mil pedidos al mes {secundaria} y las tiendas de conveniencia aparecen en las apps de reparto. Para la tiendita, la pregunta es económica: ¿el canal deja utilidad después de su comisión? Muchas veces el canal propio (WhatsApp) deja más.`,
      ej: { tit: "La prueba de Doña Lupe con una app", txt: `Durante un mes, 60 pedidos por una app con comisión de ejemplo de 18 %: ventas $13,800, utilidad bruta $3,036, comisión $2,484, empaques $300 → utilidad $252. En su WhatsApp, 240 pedidos con utilidad neta de entregas mucho mayor. Decide quedarse solo con productos de margen alto en la app.` },
      sim: "S15",
      vida: "Si vendes por una app, calcula la utilidad de un mes restando comisión y empaques. Compárala con tu canal propio.",
      err: ["Usar los mismos precios sin considerar la comisión.", "Ofrecer productos agotados.", "No registrar los pedidos en el sistema."],
      ejer: [["Pedido de $300, margen 24 %, comisión de la app 15 %. ¿Utilidad antes de empaques?", "72 − 45 = $27."]],
      quiz: qz([
        ["num", "Pedido de $200, margen 25 %, comisión 20 %. ¿Utilidad antes de empaques?", 10, "$", "50 − 40."],
        ["vf", "La comisión de una app sale de tu margen.", true, "Hay que calcularla."],
        ["om", "¿Qué canal digital da más control?", ["WhatsApp propio", "App de reparto", "App del fabricante", "Ninguno"], 0, "Tú decides todo."],
        ["vf", "Conviene ofrecer en la app productos agotados para no perder visitas.", false, "Genera cancelaciones y malas reseñas."],
        ["om", "¿Qué conviene vender por apps con comisión alta?", ["Productos de mejor margen", "Cigarros", "Recargas", "Productos de margen bajo"], 0, "Para que quede utilidad."]
      ]),
      res: ["Hay canal propio, tienda en línea, apps de reparto y de fabricantes.", "La comisión de la app sale de tu margen.", "Calcula la utilidad por canal.", "Catálogo real y disponibilidad actualizada.", "Registra cada pedido en el sistema."]
    },
    {
      id: "30-5", t: "Financiar el crecimiento", d: "Utilidades, socios y créditos sanos.", min: 30,
      preg: "¿Con qué dinero abrirías tu segunda tienda?",
      obj: ["Comparar fuentes de financiamiento para crecer.", "Evaluar socios y créditos.", "Proteger la tienda actual."],
      txt: `## Fuentes
| Fuente | Ventaja | Riesgo |
|---|---|---|
| **Utilidades reinvertidas** | Sin deuda ni socios | Más lento |
| **Socio** | Capital y quizá experiencia | Compartes decisiones y utilidad |
| **Crédito bancario para negocio** | Rápido si tienes historial | Pagos fijos (lección 7.5) |
| **Crédito de proveedores** | Inventario inicial a plazo | Dependencia |
| **Equipo en comodato** | Menos inversión | Condiciones del fabricante |
| **Arrendamiento de equipo** | Pagos mensuales | Costo total mayor |

## Reglas
1. **No uses** el capital de trabajo de la tienda que funciona.
2. El **pago mensual** de cualquier crédito debe caber en el **escenario malo** de ambas tiendas.
3. Con **socios**, todo por escrito: aportaciones, decisiones, reparto de utilidades, salida (lección 9.5).
4. Combina fuentes: utilidades + comodatos + crédito de proveedor reducen el crédito bancario necesario.

## Un ejemplo de mezcla
Inversión total $380,000: utilidades ahorradas $180,000, comodatos (refrigeradores) equivalentes a $60,000, crédito de proveedores en inventario inicial $50,000, crédito bancario $90,000. El pago del crédito ($5,600 al mes) cabe en el flujo del escenario malo.`,
      dentro: `Las cadenas financian su crecimiento con utilidades, deuda bancaria y emisión de acciones o bonos. Una pequeña empresa familiar usa versiones simples de lo mismo: utilidades, socios y crédito. La disciplina es igual: no poner en riesgo lo que ya funciona.`,
      ej: { tit: "El socio de Doña Lupe", txt: `Su sobrino Raúl aporta $120,000 por 30 % de la sucursal 2. Firman un acuerdo (con su contador) que define: Raúl no opera, recibe 30 % de la utilidad trimestral de la sucursal, puede vender su parte a Doña Lupe con un precio calculado con una fórmula acordada y hay reunión trimestral.` },
      herr: "C5", sim: "S14",
      vida: "Si planeas crecer, arma una tabla con tus fuentes de financiamiento y verifica que el pago quepa en el escenario malo.",
      err: ["Usar el capital de trabajo de la tienda actual.", "Socios sin acuerdo escrito.", "Créditos cuyo pago no cabe en un mes malo."],
      ejer: [["Menciona tres fuentes de financiamiento.", "Utilidades reinvertidas, socio y crédito bancario (también proveedores, comodato, arrendamiento)."], ["¿Qué debe incluir un acuerdo con un socio?", "Aportaciones, decisiones, reparto de utilidades y salida."]],
      quiz: qz([
        ["vf", "Conviene usar el inventario de la primera tienda para abrir la segunda.", false, "Debilita la que funciona."],
        ["om", "¿Qué ventaja tienen las utilidades reinvertidas?", ["Sin deuda ni socios", "Son infinitas", "Son rápidas siempre", "Ninguna"], 0, "Pero son más lentas."],
        ["vf", "Un acuerdo con socios debe ser por escrito.", true, "Evita conflictos."],
        ["om", "El pago de un crédito debe caber en…", ["El escenario malo", "El mejor mes", "Diciembre", "Nada"], 0, "Prudencia."],
        ["om", "¿Qué reduce la inversión en equipo?", ["Comodatos", "Préstamos gota a gota", "Comprar todo nuevo", "Nada"], 0, "Equipo prestado por fabricantes."]
      ]),
      res: ["Combina utilidades, socios, crédito, proveedores y comodatos.", "No uses el capital de trabajo de la tienda actual.", "El pago debe caber en el escenario malo.", "Con socios, todo por escrito.", "Protege lo que ya funciona."]
    },
    {
      id: "30-6", t: "Plan de sucesión y negocio familiar", d: "Que la tienda sobreviva a su fundador.", min: 35,
      preg: "Si mañana no pudieras ir a la tienda, ¿quién la manejaría y con qué papeles?",
      obj: ["Entender por qué planear la sucesión.", "Preparar a la siguiente generación.", "Ordenar documentos legales y financieros."],
      txt: `## Por qué importa
Muchos negocios familiares no sobreviven al cambio de generación por falta de preparación, conflictos familiares o problemas legales. Planear protege a la familia y al negocio.

## Los tres frentes
**1. Personas**
- ¿Quién podría dirigir la tienda? ¿Le interesa?
- Formación: que conozca caja, compras, proveedores, impuestos y personal (este curso es un buen inicio).
- Responsabilidades crecientes: primero un área, luego más.

**2. Operación**
- **Manual** actualizado (lección 22.6).
- **Contraseñas** y accesos guardados de forma segura (punto de venta, banco, SAT, proveedores) y con un procedimiento para que alguien autorizado pueda usarlos.
- Lista de **proveedores**, condiciones y contactos.
- Calendario fiscal y laboral.

**3. Legal y patrimonial**
- **Testamento** (ante notario) que diga qué pasa con la tienda y el local.
- Si hay **socios**, acuerdo sobre qué pasa si uno fallece o se retira.
- Régimen fiscal y **persona moral** si conviene (lección 9.5).
- Seguro de vida o de negocio, según el caso.

Consulta a un **notario** y a un **contador** {nv}.

## Una conversación familiar
Una vez al año, reúne a la familia para hablar del futuro de la tienda: quién quiere seguir, cómo, y qué se necesita.`,
      dentro: `Muchas de las grandes empresas mexicanas del comercio nacieron como negocios familiares y pasaron por varias generaciones (Chedraui empezó en Xalapa como un negocio familiar {secundaria}). Las que sobrevivieron profesionalizaron su administración y separaron la familia del negocio con reglas claras.`,
      ej: { tit: "El plan de Doña Lupe", txt: `- Personas: Toño se encarga de compras de la sucursal 1 y estudia el curso; en dos años dirigirá esa tienda.
- Operación: manual actualizado, carpeta con contraseñas en sobre cerrado con la notaria, lista de proveedores.
- Legal: testamento hecho; acuerdo con Raúl sobre la sucursal 2; reunión familiar cada diciembre.` },
      sim: "S15",
      vida: "Escribe hoy tres cosas: quién podría dirigir la tienda, dónde están las contraseñas y si tienes testamento.",
      err: ["Suponer que «alguien se hará cargo».", "No dejar accesos ni documentos ordenados.", "No hablar del tema en familia."],
      ejer: [["Menciona los tres frentes de la sucesión.", "Personas, operación y legal-patrimonial."], ["¿Qué documento legal define qué pasa con la tienda si falleces?", "El testamento."]],
      quiz: qz([
        ["om", "¿Ante quién se hace un testamento?", ["Un notario", "El SAT", "Profeco", "El proveedor"], 0, "Fedatario público."],
        ["vf", "Conviene preparar a la siguiente generación con responsabilidades crecientes.", true, "Aprendizaje gradual."],
        ["om", "¿Qué deben poder usar los sucesores autorizados?", ["Los accesos y contraseñas guardados de forma segura", "Nada", "Solo el letrero", "El recibo de luz"], 0, "Continuidad."],
        ["vf", "Con socios conviene acordar qué pasa si uno fallece o se retira.", true, "Evita conflictos."],
        ["om", "¿Cada cuánto se sugiere la conversación familiar sobre el futuro de la tienda?", ["Una vez al año", "Nunca", "Cada 20 años", "Solo si hay problemas"], 0, "Planeación."]
      ]),
      res: ["La sucesión protege a la familia y al negocio.", "Prepara personas con responsabilidades crecientes.", "Ordena manual, accesos y proveedores.", "Testamento y acuerdos con socios.", "Conversa en familia cada año."]
    }
  ]
});
