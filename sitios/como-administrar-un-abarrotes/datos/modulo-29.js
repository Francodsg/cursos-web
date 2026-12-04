// M29. Indicadores y tablero
registrarModulo({
  id: "m29", n: 29, nivel: 8, titulo: "Indicadores y tablero", quizMin: 25, quizN: 20,
  objetivo: "Elegir los 10 indicadores clave de una tienda, medir ventas, clientes y ticket, margen, rotación y merma, armar un tablero semanal en una hoja, fijar metas y revisar cada mes.",
  clave: "indicadores kpi tablero ventas por dia ticket promedio clientes margen rotacion merma disponibilidad precision de inventario diferencias de caja metas revision mensual",
  actividades: ["Arma tu [tablero semanal](#/formatos/tablero) con los 10 indicadores y llénalo cuatro semanas.", "Juega el [simulador S15](#/simulacion/S15) «Gerente por 12 semanas»."],
  sims: ["S15"], herr: ["C15", "C6", "C8", "C4"], gen: ["ticket", "rotacion", "mermaPct", "equilibrio"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "¿Qué indicador muestra si la caja cuadra?", ["Diferencias de caja", "Rotación", "Ticket", "Clientes"], 0, "Lección 4.8."],
    ["vf", "Un tablero útil tiene pocos indicadores que se revisan con frecuencia.", true, "Mejor 10 bien medidos que 50 olvidados."],
    ["om", "La disponibilidad de productos A mide…", ["Qué porcentaje de tus productos A tiene existencia", "El ticket", "El IVA", "La renta"], 0, "Lección 15.7."]
  ]),
  lecciones: [
    {
      id: "29-1", e: true, t: "Los 10 indicadores de una tienda", d: "Qué medir para administrar sin adivinar.", min: 40,
      preg: "Si solo pudieras mirar diez números de tu tienda cada semana, ¿cuáles serían?",
      obj: ["Conocer los 10 indicadores clave.", "Saber de dónde sale cada uno.", "Definir su frecuencia de revisión."],
      txt: `## Los 10 indicadores
| # | Indicador | Fórmula | De dónde | Frecuencia |
|---|---|---|---|---|
| 1 | **Ventas** | Suma de cortes Z | Punto de venta | Diario / semanal |
| 2 | **Clientes (tickets) por día** | Tickets ÷ días | Punto de venta | Semanal |
| 3 | **Ticket promedio** | Ventas ÷ tickets | Punto de venta | Semanal |
| 4 | **Margen bruto** | Utilidad bruta ÷ ventas | Sistema o inventarios | Mensual |
| 5 | **Merma (%)** | Merma ÷ ventas | Registro e inventario | Mensual |
| 6 | **Días de inventario** | Inventario ÷ costo de lo vendido diario | Inventario | Mensual |
| 7 | **Disponibilidad de A** | A con existencia ÷ total A | Revisión diaria | Semanal |
| 8 | **Diferencias de caja** | Suma de faltantes y sobrantes | Arqueos | Semanal |
| 9 | **Efectivo disponible** | Caja + banco − pagos próximos | Flujo | Semanal |
| 10 | **Utilidad de operación** | Estado de resultados | Libro diario | Mensual |

## Indicadores de apoyo (según tu tienda)
- Ventas de entregas a domicilio.
- Saldo de fiado.
- Precisión de inventario (lección 13.5).
- Quejas del mes.
- Ventas por metro de anaquel.

## Reglas
- **Pocos** y bien medidos.
- **Siempre igual**: misma fórmula, misma fuente, mismo día.
- **Con meta** (lección 29.5).
- **Con acción**: cada indicador fuera de meta genera una tarea.`,
      dentro: `Los gerentes de tienda en las cadenas reciben tableros con indicadores muy parecidos: ventas contra meta, tickets, ticket promedio, merma, disponibilidad, exactitud de inventario y diferencias de caja. Lo que hace poderoso al tablero no es el sistema, sino que se revisa siempre y se actúa.`,
      ej: { tit: "El tablero de Doña Lupe (una semana)", txt: `| Indicador | Semana | Meta |
|---|---|---|
| Ventas | $52,400 | $50,000 ✓ |
| Clientes por día | 94 | 95 ✗ |
| Ticket | $79.60 | $78 ✓ |
| Disponibilidad A | 97 % | 98 % ✗ |
| Diferencias de caja | −$45 | ±$100 ✓ |
| Efectivo disponible | $19,800 | ≥ $15,000 ✓ |` },
      sim: "S15", herr: "C15",
      vida: "Elige tus 10 indicadores y escribe de dónde sacarás cada uno. Empieza con los que ya tienes.",
      err: ["Medir demasiadas cosas.", "Cambiar la fórmula cada vez.", "Medir sin metas ni acciones."],
      ejer: [["¿Qué indicador se calcula como ventas ÷ tickets?", "El ticket promedio."], ["Menciona tres indicadores mensuales.", "Margen bruto, merma y días de inventario (también utilidad de operación)."]],
      quiz: qz([
        ["num", "Ventas de $35,000 en 500 tickets. ¿Ticket promedio?", 70, "$", "35,000 ÷ 500."],
        ["om", "¿Qué indicador se revisa mensualmente?", ["Margen bruto", "Ventas del día", "Arqueo del turno", "Fondo de caja"], 0, "Necesita costo de lo vendido."],
        ["vf", "Es mejor tener 50 indicadores aunque no se revisen.", false, "Pocos y bien medidos."],
        ["num", "De 40 productos A, 38 tienen existencia. ¿Disponibilidad en %?", 95, "%", "38 ÷ 40."],
        ["vf", "Cada indicador fuera de meta debería generar una acción.", true, "Si no, es solo un número."]
      ]),
      res: ["Diez indicadores bastan para administrar.", "Ventas, clientes, ticket, margen, merma, días de inventario, disponibilidad, caja, efectivo y utilidad.", "Misma fórmula y fuente siempre.", "Con meta y acción.", "Agrega indicadores de apoyo según tu tienda."]
    },
    {
      id: "29-2", t: "Ventas por día, ticket y clientes", d: "Entender de dónde vienen las ventas.", min: 30,
      preg: "Tus ventas bajaron 8 %. ¿Fue por menos clientes o por tickets más bajos?",
      obj: ["Descomponer las ventas en clientes y ticket.", "Analizar ventas por día de la semana y por hora.", "Elegir acciones según la causa."],
      txt: `## Descomponer
**Ventas = clientes × ticket promedio**

Si las ventas bajan, revisa cuál de los dos bajó:
| Bajó | Posibles causas | Acciones |
|---|---|---|
| **Clientes** | Competencia nueva, faltantes, horario, servicio, inseguridad | Ganchos, disponibilidad, horario, servicio (M17, M15, M21) |
| **Ticket** | Menos impulso, menos surtido, clientes con menos dinero | Caja con impulso, combos, sugerir (M18, M20) |

## Por día de la semana
Compara cada día con el mismo día de semanas anteriores (no lunes contra sábado).

## Por hora
El reporte por hora muestra cuándo vienen los clientes: úsalo para personal, reabasto y promociones (lección 19.5).

## Ejemplo
| | Mes anterior | Este mes | Cambio |
|---|---|---|---|
| Ventas | $210,600 | $193,750 | −8.0 % |
| Clientes por día | 90 | 83 | −7.8 % |
| Ticket | $78.00 | $77.81 | −0.2 % |

La caída viene de **clientes**, no de ticket: algo hizo que vinieran menos. Doña Lupe investiga y encuentra que abrió un Supercito a tres cuadras (lección 27.2).`,
      dentro: `Las cadenas analizan diariamente tickets y ticket promedio por tienda y por hora; cuando cae el tráfico, buscan causas externas (competencia, obras, clima) e internas (faltantes, servicio). La misma lógica funciona en una tiendita con el reporte del punto de venta o una libreta.`,
      ej: { tit: "La respuesta de Doña Lupe", txt: `Con la causa identificada (menos clientes), aplica: precios competitivos en 10 productos de tráfico, entregas a domicilio y abrir media hora antes. A los dos meses recupera 6 de los 7 clientes diarios perdidos.` },
      sim: "S15", herr: "C15",
      vida: "Descompón tus ventas del último mes en clientes y ticket y compáralas con el mes anterior.",
      err: ["Ver solo el total de ventas.", "Comparar días distintos de la semana.", "Aplicar acciones de ticket cuando el problema es de clientes."],
      ejer: [["Ventas de $180,000 con ticket de $75 en 30 días. ¿Clientes por día?", "80."], ["Si bajaron los clientes, ¿qué acciones aplicas?", "Ganchos, disponibilidad, horario y servicio."]],
      quiz: qz([
        ["om", "Ventas = …", ["clientes × ticket promedio", "margen × renta", "inventario × días", "IVA × 2"], 0, "Descomposición básica."],
        ["num", "Ventas de $240,000 con ticket de $80 en 30 días. ¿Clientes por día?", 100, "clientes", "240,000 ÷ 80 ÷ 30."],
        ["vf", "Conviene comparar el lunes con el sábado para ver tendencias.", false, "Compara el mismo día de semanas distintas."],
        ["om", "Si bajó el ticket, ¿qué acción ayuda?", ["Impulso en caja y combos", "Cerrar temprano", "Quitar básicos", "Nada"], 0, "Sube lo que compra cada cliente."],
        ["vf", "El reporte por hora sirve para decidir el personal.", true, "Horas pico."]
      ]),
      res: ["Ventas = clientes × ticket.", "Identifica cuál bajó o subió.", "Compara mismos días de semana.", "Usa el reporte por hora.", "Elige acciones según la causa."]
    },
    {
      id: "29-3", t: "Margen, rotación y merma", d: "Los tres indicadores que deciden la utilidad.", min: 35,
      preg: "Tus ventas subieron pero tu utilidad no. ¿Qué indicador revisas?",
      obj: ["Relacionar margen, rotación y merma con la utilidad.", "Detectar cuál de los tres explica un cambio.", "Tomar acciones por indicador."],
      txt: `## Cómo se relacionan
- **Margen bruto**: cuánto ganas por cada peso vendido.
- **Merma**: cuánto de ese margen se pierde.
- **Rotación / días de inventario**: cuánto dinero necesitas detenido para lograr esas ventas.

**Margen efectivo ≈ margen bruto − merma (% de ventas)**

Si tu margen bruto es 22 % y tu merma 2 %, tu margen efectivo es cerca de **20 %**.

## Diagnóstico
| Síntoma | Indicador a revisar | Causa probable |
|---|---|---|
| Ventas suben, utilidad igual | Margen | Precios desactualizados, mezcla de productos, promociones |
| Margen igual, utilidad baja | Merma | Caducidad, robo, errores |
| Falta efectivo aunque haya utilidad | Días de inventario | Compras de más, productos lentos |
| Muchos faltantes | Disponibilidad | Reorden bajo, efectivo, proveedor |

## Metas de referencia (ajústalas a tu tienda)
- Margen bruto: el que tenías como meta por categoría (lección 17.5).
- Merma: bajar mes con mes; muchas tiendas buscan estar por debajo de 1–2 % de ventas {nv}.
- Días de inventario: estable o bajando sin afectar disponibilidad.

## Una revisión mensual en 15 minutos
1. Calcula los tres.
2. Compáralos con el mes anterior y con la meta.
3. Si uno empeoró, aplica la tabla de diagnóstico.
4. Escribe una acción.`,
      dentro: `En los reportes de las cadenas, el margen bruto, la merma y la rotación se analizan juntos: una cadena puede aceptar un margen menor si rota mucho más (descuento) o buscar margen alto con rotación lenta (especialidad). Saber en qué combinación opera tu tienda te ayuda a decidir.`,
      ej: { tit: "Ventas arriba, utilidad igual", txt: `En diciembre, Doña Lupe vende 25 % más, pero su utilidad solo sube 6 %. Margen bruto: bajó de 22 % a 19.5 % por promociones de temporada sin apoyo del proveedor. Merma: subió a 2.8 % por pan y rosca sobrantes. Para el siguiente diciembre: promociones solo con apoyo y pedidos de temporada con consignación.` },
      sim: "S15", herr: "C8",
      vida: "Calcula este mes tu margen bruto, tu merma y tus días de inventario. Escribe una acción para el que esté peor.",
      err: ["Revisar solo ventas.", "Ignorar la merma en el margen.", "No relacionar inventario con efectivo."],
      ejer: [["Margen bruto 24 % y merma 1.5 %. ¿Margen efectivo aproximado?", "22.5 %."], ["Las ventas suben pero la utilidad no. ¿Qué revisas primero?", "El margen (precios, mezcla, promociones)."]],
      quiz: qz([
        ["num", "Margen bruto 21 % y merma 2 %. ¿Margen efectivo aproximado en %?", 19, "%", "21 − 2."],
        ["om", "Si falta efectivo aunque haya utilidad, revisas…", ["Días de inventario", "El color de la tienda", "El IVA", "Nada"], 0, "Dinero detenido."],
        ["vf", "Una cadena de descuento puede aceptar margen bajo si rota mucho.", true, "Combinación margen–rotación."],
        ["om", "Margen igual pero utilidad baja indica revisar…", ["Merma", "Ticket", "Horario", "Logotipo"], 0, "Pérdidas."],
        ["vf", "La merma no afecta el margen efectivo.", false, "Lo reduce."]
      ]),
      res: ["Margen, merma y rotación deciden la utilidad.", "Margen efectivo ≈ margen bruto − merma.", "Usa la tabla de diagnóstico.", "Revisa los tres cada mes.", "Escribe una acción por indicador fuera de meta."]
    },
    {
      id: "29-4", t: "Tablero semanal en una hoja", d: "Todos tus números en una página.", min: 35,
      preg: "¿Puedes ver en una hoja cómo va tu tienda esta semana?",
      obj: ["Armar un tablero semanal.", "Usar colores para resaltar excepciones.", "Mantenerlo en 15 minutos a la semana."],
      txt: `## La hoja
Una tabla con una fila por indicador y una columna por semana, más la meta:

| Indicador | Meta | Sem 1 | Sem 2 | Sem 3 | Sem 4 |
|---|---|---|---|---|---|
| Ventas | $50,000 | | | | |
| Clientes por día | 95 | | | | |
| Ticket promedio | $78 | | | | |
| Disponibilidad A | 98 % | | | | |
| Diferencias de caja | ±$100 | | | | |
| Efectivo disponible | ≥ $15,000 | | | | |
| Merma registrada | ≤ $500 | | | | |
| Entregas | 50 | | | | |
| Quejas | 0–1 | | | | |
| Acción de la semana | — | | | | |

Mensualmente agrega: margen bruto, merma total, días de inventario y utilidad de operación.

Imprime el [formato de tablero](#/formatos/tablero) o hazlo en una hoja de cálculo.

## Colores (semáforo)
- **Verde**: en meta.
- **Amarillo**: cerca (por ejemplo, a menos de 5 % de la meta).
- **Rojo**: fuera de meta → requiere acción.

## Rutina (15 minutos cada lunes)
1. Llena la columna de la semana con los reportes (lección 19.5).
2. Colorea.
3. Elige **una acción** para el rojo más importante.
4. Revisa si funcionó la acción de la semana anterior.

## Compártelo
Si tienes equipo, pega el tablero en la trastienda: que todos sepan cómo va la tienda y qué se está mejorando.`,
      dentro: `En las cadenas los tableros son digitales y se actualizan solos, pero su lógica es la misma: pocas cifras, contra meta, con colores. Algunas cadenas ligan bonos del personal a indicadores como merma, diferencias de caja o disponibilidad. Una tienda pequeña puede compartir su tablero y celebrar metas cumplidas con el equipo.`,
      ej: { tit: "Cuatro semanas del tablero de Doña Lupe", txt: `Semana 1: rojo en disponibilidad (93 %). Acción: subir mínimos de 8 productos A. Semana 2: disponibilidad 96 % (amarillo). Semana 3: 98 % (verde). Semana 4: rojo en diferencias de caja (−$240). Acción: revisar arqueo del turno de la tarde.` },
      sim: "S15",
      vida: "Imprime el formato de tablero, llénalo este lunes con lo que tengas y elige una acción.",
      err: ["Llenar el tablero y no actuar.", "Metas imposibles que siempre salen en rojo.", "Dejar de llenarlo cuando todo está en verde."],
      ejer: [["¿Qué significa el color rojo en el tablero?", "Fuera de meta: requiere una acción."], ["¿Qué cuatro pasos tiene la rutina de los lunes?", "Llenar, colorear, elegir una acción y revisar la acción anterior."]],
      quiz: qz([
        ["vf", "El tablero debe caber en una hoja.", true, "Pocos indicadores."],
        ["om", "¿Cuántas acciones se eligen cada semana?", ["Una, para el rojo más importante", "Diez", "Ninguna", "Todas a la vez"], 0, "Enfoque."],
        ["om", "¿Qué indica el amarillo?", ["Cerca de la meta", "Muy bien", "Muy mal", "Nada"], 0, "Vigilar."],
        ["vf", "Compartir el tablero con el equipo ayuda a que todos sepan qué mejorar.", true, "Transparencia."],
        ["om", "¿Cuánto tiempo debería tomar la rutina semanal?", ["Unos 15 minutos", "Un día entero", "Una semana", "Nada"], 0, "Rápido y constante."]
      ]),
      res: ["Una hoja con indicadores, meta y semanas.", "Colores de semáforo.", "Rutina de 15 minutos cada lunes.", "Una acción por semana para el rojo más importante.", "Compártelo con el equipo."]
    },
    {
      id: "29-5", t: "Metas y revisión mensual", d: "Fijar metas realistas y revisarlas cada mes.", min: 30,
      preg: "¿Cuánto quieres vender el próximo mes y por qué ese número?",
      obj: ["Fijar metas realistas con datos.", "Hacer una revisión mensual ordenada.", "Ajustar metas sin perder el rumbo."],
      txt: `## Cómo fijar una meta
1. **Base**: el mismo mes del año anterior (quita la temporada) y los últimos 3 meses.
2. **Ajuste**: inflación esperada y cambios conocidos (competencia, temporada, nuevas acciones).
3. **Mejora**: un porcentaje alcanzable (por ejemplo, 3–5 % por acciones concretas).
4. **Desglose**: meta de ventas → clientes por día × ticket (lección 29.2).

Ejemplo: marzo del año pasado $192,000; inflación ≈ 4 %; acciones (entregas, horario) +4 % → meta ≈ **$207,700**. Con ticket meta de $80: 207,700 ÷ 80 ÷ 31 = **84 clientes por día**.

## Metas SMART
Específicas, Medibles, Alcanzables, Relevantes y con Tiempo: «Bajar la merma de pan de $620 a $300 al mes antes del 30 de junio».

## Revisión mensual (1 hora)
1. **Números**: estado de resultados, tablero, indicadores mensuales.
2. **Comparación**: contra meta, mes anterior y mismo mes del año pasado.
3. **Causas**: qué explica lo bueno y lo malo.
4. **Acciones**: 3 decisiones para el mes siguiente (lección 6.7).
5. **Metas**: confirmar o ajustar las del próximo mes.

## Ajustar sin perder el rumbo
Si una meta resultó imposible por un cambio externo fuerte (por ejemplo, una obra cerró la calle), ajústala y anota por qué. Si siempre se ajusta hacia abajo, la meta deja de servir.`,
      dentro: `Las cadenas fijan metas de venta por tienda considerando historial, temporada y aperturas; los gerentes revisan resultados cada mes con sus supervisores. En la tiendita, la revisión mensual con la familia o el equipo cumple la misma función.`,
      ej: { tit: "La revisión de mayo de Doña Lupe", txt: `Meta de ventas $226,000; real $231,400 (✓). Merma meta $1,500; real $1,980 (✗: calor y lácteos). Decisiones para junio: termómetro nuevo en el refrigerador de lácteos, pedidos de lácteos 3 veces por semana y promoción de helados con apoyo del proveedor.` },
      sim: "S15",
      vida: "Fija tu meta de ventas del próximo mes con el método de la lección y desglósala en clientes y ticket.",
      err: ["Metas sin base en datos.", "Revisar solo ventas.", "Ajustar siempre la meta hacia abajo."],
      ejer: [["Mismo mes del año pasado $150,000; inflación 4 %; mejora 3 %. ¿Meta aproximada?", "150,000 × 1.04 × 1.03 ≈ $160,680."], ["Meta $180,000, ticket $75, 30 días. ¿Clientes por día?", "80."]],
      quiz: qz([
        ["num", "Meta $210,000, ticket $70, 30 días. ¿Clientes por día?", 100, "clientes", "210,000 ÷ 70 ÷ 30."],
        ["om", "¿Qué base conviene para una meta mensual?", ["El mismo mes del año anterior y los últimos meses", "Un número al azar", "Lo que diga el vecino", "Nada"], 0, "Datos."],
        ["vf", "Una meta SMART tiene un plazo definido.", true, "La T es de tiempo."],
        ["om", "¿Cuántas decisiones se sugieren en la revisión mensual?", ["3", "0", "20", "100"], 0, "Enfoque."],
        ["vf", "Si siempre ajustas la meta hacia abajo, deja de servir.", true, "Pierde su función."]
      ]),
      res: ["Fija metas con base, ajuste y mejora.", "Desglósalas en clientes y ticket.", "Usa metas SMART.", "Revisión mensual de una hora con tres decisiones.", "Ajusta solo por causas reales y anótalo."]
    },
    {
      id: "29-6", t: "Caso: el tablero de Doña Lupe", d: "Un año de indicadores y lo que cambió.", min: 35,
      preg: "¿Qué cambió en la tienda de Doña Lupe desde el primer módulo?",
      obj: ["Analizar la evolución de indicadores en un año.", "Relacionar cada mejora con una acción del curso.", "Preparar el proyecto final."],
      txt: `## Antes y después (12 meses)
| Indicador | Mes 1 | Mes 12 | Lección clave |
|---|---|---|---|
| Ventas mensuales | $210,600 | $268,000 | 2.1, 21.3 |
| Clientes por día | 90 | 108 | 20.1, 27.7 |
| Ticket promedio | $78 | $82.70 | 18.1, 20.5 |
| Margen bruto | 22.0 % | 23.6 % | 17.2, 17.6 |
| Merma (% de ventas) | 2.0 % | 0.9 % | 16.6 |
| Días de inventario | 14.3 | 12.1 | 14.6, 15.5 |
| Disponibilidad de A | 91 % | 98 % | 15.7 |
| Días que cuadra la caja | 14 de 30 | 27 de 30 | 4.8 |
| Fiado pendiente | $16,000 | $5,500 | 7.4 |
| Utilidad de operación | $16,522 | $31,900 | Todo el curso |

## Lo que más impactó
1. **Margen**: actualizar precios y mejorar la mezcla (+1.6 puntos ≈ $4,300 al mes con las ventas actuales).
2. **Merma**: de 2.0 % a 0.9 % (≈ $2,950 al mes).
3. **Clientes**: entregas, horario y propuesta de valor.

## Lo que no funcionó
- Una promoción 2×1 sin apoyo (lección 18.2).
- Un tercer refrigerador de una bebida que no se vendía (lección 20.4).

## Lo que sigue
Con la tienda ordenada, Doña Lupe prepara su **segunda sucursal** (M30) y su **plan de administración** (M31).`,
      dentro: `Las cadenas presentan cada año a sus inversionistas una tabla parecida: crecimiento, margen, tiendas nuevas y eficiencia. La tiendita también puede ver su año en una tabla y celebrar lo logrado. Ese registro es, además, la mejor carta de presentación ante un banco o un socio.`,
      ej: { tit: "El efecto combinado", txt: `Utilidad de operación: de $16,522 a $31,900 al mes (+93 %), con ventas que crecieron 27 %. La mayor parte del aumento vino de margen, merma y control, no solo de vender más.` },
      sim: "S15",
      vida: "Si llevas tu tablero varios meses, haz tu tabla de antes y después y relaciona cada mejora con una acción.",
      err: ["No guardar los tableros pasados.", "Atribuir todo a las ventas.", "Olvidar lo que no funcionó."],
      ejer: [["¿Qué tres factores impulsaron más la utilidad de Doña Lupe?", "Margen, merma y más clientes."], ["Utilidad de $16,522 a $31,900. ¿Aumento en %?", "≈ 93 %."]],
      quiz: qz([
        ["num", "Merma de 2 % a 0.9 % con ventas de $268,000. ¿Ahorro mensual aproximado?", 2948, "$", "268,000 × 0.011."],
        ["vf", "La utilidad creció más que las ventas gracias a margen, merma y control.", true, "Eficiencia."],
        ["om", "¿Qué no funcionó en el caso?", ["Un 2×1 sin apoyo del proveedor", "Las entregas", "La revisión de precios", "El arqueo"], 0, "Promoción que perdió."],
        ["vf", "Guardar los tableros pasados ayuda a ver el progreso.", true, "Historial."],
        ["om", "¿Para qué sirve la tabla de antes y después ante un banco?", ["Como carta de presentación", "Para pagar menos IVA", "Nada", "Para cerrar"], 0, "Demuestra gestión."]
      ]),
      res: ["En un año mejoraron ventas, margen, merma, disponibilidad y caja.", "La utilidad casi se duplicó.", "Margen y merma pesaron tanto como las ventas.", "Registrar lo que no funcionó también enseña.", "La tienda ordenada está lista para crecer."]
    }
  ]
});
