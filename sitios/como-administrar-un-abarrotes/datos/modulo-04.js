// M4. La caja y el arqueo diario
registrarModulo({
  id: "m4", n: 4, nivel: 2, titulo: "La caja y el arqueo diario", quizMin: 25, quizN: 20,
  objetivo: "Manejar la caja con fondo fijo, hacer el arqueo paso a paso, entender el corte X y el corte Z, investigar sobrantes y faltantes, hacer retiros parciales y depósitos, controlar la caja chica y detectar billetes falsos.",
  clave: "caja arqueo corte de caja fondo fijo corte x corte z sobrante faltante retiro parcial deposito caja chica billetes falsos banxico vouchers tarjeta transferencia",
  actividades: ["Durante 7 días haz el arqueo con el [formato de arqueo](#/formatos/arqueo) y anota la diferencia de cada día.", "Practica el [simulador de arqueo S2](#/simulacion/S2) hasta cuadrar tres cajas seguidas."],
  sims: ["S2", "S1"], herr: ["C7"], gen: ["arqueo", "flujo"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["ord", "Ordena los pasos del arqueo de cierre.", ["Sacar el corte del sistema o sumar las notas", "Separar el fondo de caja", "Contar billetes y monedas por denominación", "Sumar comprobantes de tarjeta y transferencias", "Comparar con lo esperado y anotar la diferencia", "Firmar y guardar el dinero"], "Primero lo esperado, luego lo contado, al final la comparación."],
    ["vf", "El fondo de caja es parte de la venta del día.", false, "Es el dinero para dar cambio; se separa antes de calcular."],
    ["om", "¿Qué es un retiro parcial?", ["Sacar efectivo de la caja durante el día y guardarlo en un lugar seguro, anotándolo", "Un préstamo al empleado", "Una devolución", "Un descuento"], 0, "Reduce el riesgo en caso de asalto."],
    ["vf", "Una diferencia pequeña que se repite todos los días es una señal que hay que investigar.", true, "Puede ser un error de proceso o un robo hormiga."]
  ]),
  lecciones: [
    {
      id: "4-1", e: true, t: "El fondo de caja fijo", d: "La base para que el arqueo tenga sentido.", min: 30,
      preg: "¿Con cuánto dinero abres la caja cada mañana? ¿Es siempre lo mismo?",
      obj: ["Explicar qué es el fondo de caja fijo.", "Elegir el monto y la composición del fondo.", "Aplicar la regla de reponer el fondo al cerrar."],
      txt: `El **fondo de caja** es el dinero con el que abres la caja para dar cambio. Es **fijo**: siempre el mismo monto, todos los días, por ejemplo **$800**.

## Por qué fijo
Si un día abres con $650 y otro con $1,100, nunca sabrás si sobró o faltó dinero. Con un fondo fijo la cuenta es simple:

**Efectivo esperado al cierre = fondo + ventas en efectivo − pagos y retiros anotados**

## Cuánto
Depende de tus ventas y del billete con que pagan tus clientes. Una referencia: lo suficiente para dar cambio a los primeros clientes de un billete de $500. Para una tiendita suele bastar entre $500 y $1,500. No conviene un fondo enorme: es efectivo expuesto.

## Composición
El fondo debe tener **cambio**, no billetes grandes:

| Denominación | Piezas | Monto |
|---|---|---|
| Billetes de $50 | 6 | $300 |
| Billetes de $20 | 10 | $200 |
| Monedas de $10 | 15 | $150 |
| Monedas de $5 | 14 | $70 |
| Monedas de $2 | 20 | $40 |
| Monedas de $1 | 30 | $30 |
| Monedas de 50 ¢ | 20 | $10 |
| **Total** | | **$800** |

## La regla de oro
Al cerrar, **separa primero el fondo** con la misma composición (o la más parecida) y guárdalo aparte. Lo demás es lo que se cuenta como venta del día. Si te falta cambio, compra monedas en el banco o pide a los proveedores que paguen en cambio.

## Quién lo maneja
Una persona por turno es responsable de la caja. Si cambia el turno, se hace un **arqueo de entrega**: quien sale y quien entra cuentan juntos y firman.`,
      dentro: `En las tiendas de conveniencia cada cajero recibe un fondo fijo al iniciar su turno y lo entrega al terminar, con un arqueo firmado. El líder de tienda hace retiros a la caja fuerte durante el día. Es el mismo principio para una tienda de cualquier tamaño: **una caja, un responsable, un fondo fijo**.`,
      ej: { tit: "Doña Lupe fija su fondo", txt: `Antes abría «con lo que quedara del día anterior». Ahora separa **$800** en una bolsa con cierre cada noche. Al día siguiente abre con esos $800 exactos. En la primera semana descubre que algunos días faltaban hasta $150 que antes no notaba.` },
      sim: "S2", herr: "C7",
      vida: "Decide hoy el monto de tu fondo, arma la bolsa con la composición de la tabla y úsala mañana. Escribe el monto en la bolsa con plumón.",
      err: ["Abrir cada día con un monto distinto.", "Dejar el fondo dentro de la venta del día y sacar todo junto.", "Tener un fondo solo de billetes grandes."],
      ejer: [["Fondo de $1,000, ventas en efectivo de $5,200 y pago al repartidor de $700. ¿Efectivo esperado?", "1,000 + 5,200 − 700 = $5,500."], ["¿Por qué el fondo debe ser fijo?", "Para poder calcular cuánto debería haber y detectar sobrantes o faltantes."]],
      quiz: qz([
        ["vf", "El fondo de caja debe ser el mismo monto todos los días.", true, "Por eso se llama fijo."],
        ["num", "Fondo $500 y ventas en efectivo $3,000, sin pagos. ¿Efectivo esperado?", 3500, "$", "500 + 3,000."],
        ["om", "¿Qué conviene que tenga el fondo?", ["Billetes de $500", "Cambio: billetes chicos y monedas", "Solo monedas de 50 ¢", "Vales"], 1, "Para dar cambio."],
        ["om", "¿Qué se hace al cambiar de turno?", ["Nada", "Un arqueo de entrega firmado por ambos", "Se cierra la tienda", "Se tira el ticket"], 1, "Así cada quien responde por su turno."],
        ["vf", "Un fondo de caja muy grande es más seguro.", false, "Es más efectivo expuesto."]
      ]),
      res: ["El fondo de caja es el dinero para dar cambio.", "Debe ser fijo: el mismo monto cada día.", "Debe estar formado por cambio.", "Al cerrar, se separa primero el fondo.", "Una caja, un responsable; arqueo al cambiar de turno."]
    },
    {
      id: "4-2", e: true, t: "Arqueo paso a paso", d: "Billetes, monedas, comprobantes de tarjeta, transferencias y vales.", min: 40,
      preg: "Contaste $6,240 y el sistema dice que vendiste $6,300. ¿Falta dinero?",
      obj: ["Hacer un arqueo completo con todas las formas de pago.", "Calcular el efectivo esperado y la diferencia.", "Registrar el arqueo en un formato firmado."],
      txt: `El **arqueo de caja** es contar todo el dinero y los comprobantes de la caja y compararlo con lo que **debería** haber.

## Paso 1: saca lo esperado
Del punto de venta (corte, lección 4.3) o sumando las notas del día, obtén:
- Ventas en **efectivo**.
- Ventas con **tarjeta** (débito y crédito).
- Ventas por **transferencia** o código QR.
- Cobros de **servicios** y recargas.
- **Pagos** hechos con dinero de la caja (proveedor, gastos) con su comprobante.
- **Retiros parciales** ya guardados.

## Paso 2: separa el fondo
Aparta el fondo fijo (por ejemplo $800).

## Paso 3: cuenta el efectivo por denominación
Haz montones de cada billete y moneda, cuenta las piezas y multiplica:

| Denominación | Piezas | Total |
|---|---|---|
| $500 | 4 | $2,000 |
| $200 | 9 | $1,800 |
| $100 | 12 | $1,200 |
| $50 | 10 | $500 |
| $20 | 24 | $480 |
| Monedas | | $260 |
| **Total contado (sin fondo)** | | **$6,240** |

## Paso 4: suma los otros comprobantes
- **Vouchers** de la terminal: deben coincidir con el reporte de la terminal.
- **Transferencias**: revisa que el dinero sí llegó a la cuenta (no basta una captura de pantalla; lección 23.7).

## Paso 5: compara
**Diferencia = efectivo contado − (ventas en efectivo + servicios − pagos − retiros)**

Si el sistema dice que las ventas en efectivo fueron $6,300 y no hubo pagos ni servicios, hay un **faltante de $60**.

## Paso 6: registra y firma
Anota en el [formato de arqueo](#/formatos/arqueo): fecha, turno, esperado, contado, diferencia, explicación y firma de quien entrega y de quien recibe. Guarda el dinero en un lugar seguro o deposítalo.

?> Cuenta **dos veces** los billetes grandes y, si es posible, con otra persona presente.`,
      dentro: `En las cadenas el arqueo se hace al final de cada turno y el sistema calcula lo esperado por forma de pago. El cajero solo captura lo contado; si hay diferencia, queda registrada a su nombre. Ese registro permite ver patrones: un cajero con faltantes repetidos, un turno con más errores. La calculadora [C7](#/herramienta/C7) hace este mismo cálculo.`,
      ej: { tit: "El arqueo del martes de Doña Lupe", txt: `| Concepto | Monto |
|---|---|
| Ventas en efectivo (sistema) | $6,198 |
| Cobros de servicios | $3,150 |
| Recargas | $1,200 |
| Pago al panadero | −$1,350 |
| **Efectivo esperado (sin fondo)** | **$9,198** |
| Efectivo contado (sin fondo) | $9,180 |
| **Diferencia** | **−$18 (faltante)** |

Revisa el cajón y encuentra $20 de una recarga que Toño cobró y anotó como $2. Corrige la nota y la diferencia queda en +$2 (cambio mal dado). La anota y firma.` },
      sim: "S2", herr: "C7",
      vida: "Imprime el formato de arqueo y úsalo una semana. Al final suma las diferencias: si siempre faltan unos pesos, hay un error de proceso que corregir.",
      err: ["Contar sin separar primero el fondo.", "Aceptar capturas de pantalla como comprobante de transferencia.", "No anotar las diferencias pequeñas."],
      ejer: [["Esperado sin fondo: $4,500. Contado sin fondo: $4,620. ¿Qué hay?", "Un sobrante de $120."], ["Ventas en efectivo $3,000, servicios $500, pago a proveedor $400. ¿Efectivo esperado sin fondo?", "3,000 + 500 − 400 = $3,100."]],
      quiz: qz([
        ["ord", "Ordena los primeros pasos del arqueo.", ["Sacar lo esperado del sistema o las notas", "Separar el fondo", "Contar el efectivo por denominación", "Comparar y anotar la diferencia"], "Así no se mezcla el fondo con la venta."],
        ["num", "Esperado $5,000, contado $4,940. ¿De cuánto es el faltante?", 60, "$", "5,000 − 4,940 = $60."],
        ["vf", "Una captura de pantalla de una transferencia es suficiente prueba de pago.", false, "Hay que revisar que el dinero llegó a la cuenta."],
        ["om", "¿Qué se debe hacer con una diferencia pequeña?", ["Ignorarla", "Anotarla y buscar la causa", "Ponerla de tu bolsa sin anotar", "Borrarla"], 1, "Las diferencias repetidas son señales."],
        ["vf", "Los vouchers de la terminal deben coincidir con el reporte de la terminal.", true, "Es parte del arqueo."]
      ]),
      res: ["El arqueo compara lo contado con lo que debería haber.", "Primero lo esperado, luego separar el fondo, luego contar.", "Incluye tarjeta, transferencias y servicios.", "Anota toda diferencia y su causa.", "Firma el arqueo y guarda el dinero."]
    },
    {
      id: "4-3", t: "Corte X y corte Z", d: "Los dos reportes del punto de venta y para qué sirve cada uno.", min: 30,
      preg: "¿Puedes saber cuánto llevas vendido a las 3 de la tarde sin cerrar la caja?",
      obj: ["Distinguir el corte X del corte Z.", "Usar el corte X para revisiones durante el día.", "Entender por qué el corte Z no se puede repetir."],
      txt: `Casi todos los puntos de venta y cajas registradoras tienen dos reportes:

| | Corte X (parcial) | Corte Z (final) |
|---|---|---|
| Cuándo | En cualquier momento del día | Al cerrar el turno o el día |
| Qué hace | Muestra lo vendido **hasta ese momento** | Muestra el total y **reinicia** los acumulados |
| ¿Borra algo? | No | Sí: pone en cero para el siguiente periodo |
| Para qué | Revisiones, cambio de turno sin cerrar, retiros parciales | Cierre oficial del día y arqueo final |

## Qué trae un corte
- Número de tickets y ticket promedio.
- Ventas por **forma de pago** (efectivo, tarjeta, transferencia, vales).
- **Cancelaciones** y **devoluciones** (¡revísalas siempre!).
- Descuentos aplicados.
- Retiros y entradas de efectivo registrados.
- Ventas por departamento o categoría (en sistemas más completos).

## Por qué importa el corte Z
El corte Z tiene un **folio consecutivo**. Si un día falta un folio (por ejemplo del Z 145 al Z 147), alguien hizo un corte y lo desapareció. Guarda los cortes Z en orden: son el registro diario de tus ventas y sirven para tu contabilidad y tus impuestos.

## Las cancelaciones: una alerta
Una forma común de robo interno es **cobrar, no dar ticket y luego cancelar la venta**. Si en el corte ves muchas cancelaciones o devoluciones sin explicación, investiga (M23). Regla sana: solo el responsable de la tienda autoriza cancelaciones, con su clave.

## Sin sistema
Si usas libreta o calculadora, tu «corte X» es la suma de notas hasta ese momento y tu «corte Z» es la suma final del día, anotada en la libreta con fecha y firma. La idea es la misma.`,
      dentro: `Los sistemas de las cadenas generan el corte Z automáticamente y lo envían a las oficinas cada noche. Así la empresa sabe las ventas de miles de tiendas al día siguiente. En una tienda independiente, el punto de venta puede mandarte el corte al correo o al celular: revisarlo cada noche toma dos minutos.`,
      ej: { tit: "Un corte X a media tarde", txt: `A las 15:00 Doña Lupe saca un corte X: 52 tickets, $3,980 en ventas, $3,450 en efectivo. Hay $3,900 en la caja (con el fondo de $800 serían $4,250 esperados). Retira $3,000, los anota como **retiro parcial** y los guarda. Así, si algo pasa en la tarde, el riesgo es menor. En el corte Z de la noche, ese retiro aparecerá registrado.` },
      sim: "S8",
      vida: "Si tu punto de venta lo permite, configura que solo tú puedas autorizar cancelaciones. Revisa cada noche cuántas hubo y por qué.",
      err: ["Hacer corte Z para «ver cómo vamos»: reinicia los acumulados.", "No guardar los cortes Z en orden.", "No revisar las cancelaciones."],
      ejer: [["¿Qué corte usarías para hacer un retiro parcial a mediodía?", "El corte X, porque no reinicia los acumulados."], ["Tus cortes Z de la semana van del folio 201 al 207 pero falta el 204. ¿Qué haces?", "Investigar: alguien hizo un corte Z y no lo entregó."]],
      quiz: qz([
        ["om", "¿Qué corte reinicia los acumulados?", ["Corte X", "Corte Z", "Ninguno", "Ambos"], 1, "El Z es el cierre."],
        ["vf", "El corte X puede sacarse varias veces al día sin borrar nada.", true, "Es un reporte parcial."],
        ["om", "Muchas cancelaciones sin explicación pueden indicar…", ["Buenas ventas", "Robo interno", "Mejor margen", "Nada"], 1, "Cobrar y luego cancelar es una forma de robo."],
        ["vf", "Los cortes Z tienen folio consecutivo.", true, "Un folio faltante es una alerta."],
        ["om", "¿Quién debería autorizar cancelaciones?", ["Cualquier cajero", "El responsable de la tienda con su clave", "El cliente", "El proveedor"], 1, "Así se controla el riesgo."]
      ]),
      res: ["El corte X muestra lo vendido hasta el momento sin borrar.", "El corte Z cierra el día y reinicia los acumulados.", "Guarda los cortes Z en orden; revisa folios.", "Revisa cancelaciones y devoluciones cada noche.", "Sin sistema, la libreta cumple la misma función."]
    },
    {
      id: "4-4", t: "Sobrantes y faltantes: causas y qué hacer", d: "Investigar sin acusar y corregir el proceso.", min: 35,
      preg: "Faltaron $200 en la caja. ¿Quién debe pagarlos?",
      obj: ["Listar las causas comunes de diferencias en caja.", "Investigar una diferencia de forma ordenada.", "Definir una política justa y legal sobre faltantes."],
      txt: `## Causas comunes
| Causa | Produce | Cómo se detecta |
|---|---|---|
| Cambio mal dado | Faltante o sobrante | Diferencias pequeñas y aleatorias |
| Venta con tarjeta capturada como efectivo | Faltante en efectivo (y sobrante en tarjeta) | Comparar vouchers con el corte |
| Pago a proveedor sin anotar | Faltante | Buscar notas y facturas del día |
| Servicio cobrado y no registrado | Sobrante | Revisar comprobantes de servicios |
| Billete falso | Faltante | Revisar billetes grandes |
| Venta cobrada sin registrar | Sobrante | Ticket no impreso |
| Robo | Faltante repetido | Patrón por turno o persona |

## Cómo investigar
1. **No acuses** de inmediato: la mayoría de las diferencias son errores.
2. Vuelve a contar.
3. Revisa formas de pago: tarjeta y transferencias.
4. Busca pagos o retiros sin anotar.
5. Revisa cancelaciones y devoluciones del día.
6. Si hay cámara, revisa los momentos de mucho movimiento.
7. Anota la conclusión, aunque sea «causa no encontrada».

## Sobrantes también son señal
Un sobrante no es «dinero extra»: puede ser un cliente al que le diste menos cambio (y no volverá) o una venta que no se registró (y descontrola tu inventario).

## Faltantes y la ley laboral
Descontar faltantes del salario de un trabajador tiene **límites legales**: la Ley Federal del Trabajo restringe los descuentos al salario a casos específicos {nv}. No descuentes por tu cuenta: consulta a un abogado laboral o a la Procuraduría de la Defensa del Trabajo (lección 22.8). Lo correcto es **prevenir** con procesos: fondo fijo, arqueo firmado, retiros parciales, un responsable por caja.

## Una política sana
- Diferencias menores a un monto pequeño (por ejemplo $20) se anotan y se vigilan.
- Diferencias mayores se investigan el mismo día.
- Tres faltantes en un mes en el mismo turno → revisión del proceso y capacitación.`,
      dentro: `En el modelo de comisionista de OXXO, la prensa ha reportado que el comisionista responde por faltantes y mermas del inventario y firma pagarés sobre la mercancía {nv} ([Forbes México](https://forbes.com.mx/femsa-comercio-sigue-sin-poder-reproducir-el-exito-de-oxxo/)). Para quien opera una tienda así, controlar faltantes no es solo orden: es su propio dinero. Lo estudiarás en M26.`,
      ej: { tit: "Los faltantes de los jueves", txt: `Doña Lupe anota sus diferencias de un mes y nota que los **jueves** siempre falta entre $50 y $100. Ese día Toño cubre la tarde y también llega el repartidor de botanas, que cobra en efectivo. Descubre que Toño paga al repartidor y no deja la nota. Solución: el pago a proveedores solo lo hace ella o se deja la nota firmada en la caja. Los faltantes desaparecen.` },
      sim: "S11",
      vida: "Haz una tabla con las diferencias de caja de un mes por día y turno. Busca patrones: día de la semana, persona, proveedor.",
      err: ["Acusar sin investigar.", "Guardarse los sobrantes como «propina de la caja».", "Descontar faltantes del sueldo sin asesoría legal."],
      ejer: [["Menciona tres causas de faltante que no son robo.", "Cambio mal dado, venta con tarjeta capturada como efectivo, pago a proveedor sin anotar (también billete falso)."], ["Hay un sobrante de $35. ¿Por qué no es buena noticia?", "Puede ser cambio de menos a un cliente o una venta sin registrar que descontrola el inventario."]],
      quiz: qz([
        ["vf", "La mayoría de las diferencias de caja son errores, no robos.", true, "Por eso se investiga antes de acusar."],
        ["om", "Una venta con tarjeta capturada como efectivo produce…", ["Faltante en efectivo", "Sobrante en efectivo", "Nada", "Más IVA"], 0, "El sistema espera efectivo que no entró."],
        ["vf", "Se puede descontar libremente cualquier faltante del salario de un empleado.", false, "La ley pone límites; consulta antes."],
        ["om", "¿Qué sugiere un faltante que siempre ocurre el mismo día y turno?", ["Mala suerte", "Un problema de proceso o una persona a revisar", "Que el sistema falla", "Nada"], 1, "Los patrones orientan la investigación."],
        ["vf", "Un sobrante también se anota e investiga.", true, "Puede indicar errores con clientes o ventas sin registrar."]
      ]),
      res: ["Las diferencias tienen causas comunes, casi todas errores.", "Investiga en orden y sin acusar.", "Los sobrantes también son señal.", "Descontar faltantes del salario tiene límites legales.", "Busca patrones y corrige el proceso."]
    },
    {
      id: "4-5", t: "Retiros parciales y depósitos al banco", d: "Menos efectivo en la caja, menos riesgo.", min: 30,
      preg: "A las 6 de la tarde tienes $14,000 en la caja. ¿Qué pasa si entra un asaltante?",
      obj: ["Hacer retiros parciales con registro.", "Planear depósitos al banco seguros.", "Definir un tope de efectivo en caja."],
      txt: `Mientras más efectivo haya en la caja, más se arriesga en un asalto y más tentación hay para un robo. La solución es **sacar dinero de la caja durante el día**.

## El retiro parcial
1. Fija un **tope de efectivo** en la caja (por ejemplo $3,000 sin contar el fondo).
2. Cuando lo pases, haz un **corte X** (lección 4.3).
3. Retira el excedente en billetes grandes.
4. Anótalo: hora, monto, quién lo retira (en el sistema como «retiro» o en la libreta).
5. Guárdalo en un lugar seguro: **caja fuerte** con ranura (se mete el dinero sin poder sacarlo) o un lugar fuera del área de venta.

En el arqueo de cierre, el retiro se resta de lo esperado en la caja.

## Depósitos al banco
| Buena práctica | Por qué |
|---|---|
| Variar el horario y la ruta | Los asaltos se planean observando rutinas |
| No ir siempre la misma persona sola | Menos riesgo |
| Llevar el dinero discreto, sin bolsas del banco a la vista | No llamar la atención |
| Usar depósito en ventanilla, cajero que recibe efectivo o corresponsal | Según lo que haya cerca |
| Pedir comprobante y guardarlo con el arqueo | Para conciliar (lección 8.6) |

## Cuánto efectivo guardar en la tienda
Lo menos posible. Paga a proveedores por **transferencia** cuando se pueda; así necesitas menos efectivo y tienes comprobante (y en el régimen general, los pagos de más de $2,000 deben hacerse por medios bancarios para ser deducibles; lección 11.5).

!> Si te asaltan: **no resistas**. Ningún dinero vale más que una vida. Lección 23.5.`,
      dentro: `Las tiendas de conveniencia usan cajas fuertes con ranura y avisos de «el personal no tiene acceso a la caja fuerte». El objetivo es que el asaltante sepa que solo encontrará poco dinero. Además, servicios de traslado de valores recogen el efectivo en muchas cadenas. Para una tiendita, el equivalente es retirar seguido y no tener rutinas fijas para ir al banco.`,
      ej: { tit: "El tope de Doña Lupe", txt: `Doña Lupe fija un tope de **$3,000**. Un sábado hace tres retiros: 12:30 ($3,000), 16:10 ($3,500) y 19:40 ($3,000). En el arqueo final, el sistema espera $11,620 de efectivo; contado en caja $2,110 + retiros $9,500 = $11,610. Diferencia: −$10. El efectivo en caja nunca pasó de unos $4,000.` },
      sim: "S2",
      vida: "Fija hoy tu tope de efectivo en caja y pega una nota pequeña dentro del cajón: «Más de $____ → retiro». Consigue una caja fuerte con ranura o un lugar seguro fuera del mostrador.",
      err: ["Dejar todo el efectivo del día en el cajón.", "Ir al banco siempre a la misma hora por la misma ruta.", "Hacer retiros sin anotarlos."],
      ejer: [["El esperado en caja es $8,000 y hiciste retiros por $5,000. ¿Cuánto debe haber en el cajón?", "$3,000 (más el fondo)."]],
      quiz: qz([
        ["vf", "Los retiros parciales reducen el riesgo en caso de asalto.", true, "Hay menos efectivo expuesto."],
        ["om", "¿Qué corte se usa para hacer un retiro parcial?", ["Corte Z", "Corte X", "Ninguno", "El de la luz"], 1, "No reinicia los acumulados."],
        ["vf", "Conviene ir al banco siempre a la misma hora para no olvidarlo.", false, "Las rutinas fijas facilitan los asaltos."],
        ["om", "Ante un asalto, ¿qué se debe hacer?", ["Resistir", "No resistir y proteger la vida", "Perseguir al asaltante", "Negarse a dar el dinero"], 1, "Ningún dinero vale más que una vida.", true],
        ["num", "Esperado $9,000, retiros $6,000. ¿Cuánto debe quedar en caja sin fondo?", 3000, "$", "9,000 − 6,000."]
      ]),
      res: ["Fija un tope de efectivo en caja.", "Haz retiros parciales con corte X y anótalos.", "Guarda los retiros en caja fuerte con ranura.", "Varía horarios y rutas para depositar.", "Ante un asalto, no resistas."]
    },
    {
      id: "4-6", t: "Caja chica y gastos pagados de la caja", d: "Separar los gastos pequeños de las ventas.", min: 30,
      preg: "Compraste un garrafón y una escoba con dinero de la caja. ¿Cómo lo registras?",
      obj: ["Crear un fondo de caja chica separado.", "Registrar gastos con comprobante.", "Reponer la caja chica con el método de fondo fijo."],
      txt: `Todos los días surgen gastos pequeños: garrafón, escoba, foco, papel para tickets, propina del gas. Si se pagan con el dinero de las ventas sin control, el arqueo no cuadra y nadie sabe cuánto se gasta.

## La caja chica
Es un **fondo aparte**, distinto del fondo de caja, para gastos pequeños. Por ejemplo, **$500** en un sobre o bolsa.

## Cómo funciona (fondo fijo)
1. Inicias con $500.
2. Cada gasto se paga de la caja chica y se guarda su **comprobante** (ticket, nota o un vale firmado si no hay ticket).
3. En todo momento: **efectivo + comprobantes = $500**.
4. Cuando el efectivo baja (por ejemplo a $100), sumas los comprobantes ($400), los registras como gastos en tu libro (M5) y **repones** $400 desde el banco o la caja principal con un registro claro.

## El vale de caja chica
| Fecha | Concepto | Monto | Quién gastó | Quién autorizó |
|---|---|---|---|---|
| 12/03 | Garrafón de agua | $45 | Toño | Lupe |

## Qué NO se paga de la caja chica
- Pagos grandes a proveedores (se pagan por transferencia o de la caja principal con nota).
- Préstamos al personal.
- Gastos personales de la familia.

## Si pagas desde la caja principal
A veces no hay otra opción (llega el repartidor y hay que pagarle). Entonces:
- Deja la **nota o factura** en la caja.
- Anótala como «pago de caja» en el sistema o la libreta.
- En el arqueo, se resta de lo esperado.`,
      dentro: `Las empresas manejan la caja chica igual: un fondo fijo por tienda, con comprobantes y reposición periódica revisada por alguien distinto a quien gasta. Separar quién gasta de quién autoriza y quién repone es un principio de control interno que funciona en una tiendita igual que en una cadena.`,
      ej: { tit: "Una semana de caja chica", txt: `| Día | Gasto | Monto |
|---|---|---|
| Lun | Papel para tickets | $85 |
| Mar | Garrafón | $45 |
| Jue | Focos | $120 |
| Sáb | Bolsas para basura | $60 |
| **Total** | | **$310** |
Efectivo restante: $190. Comprobantes: $310. Total: $500 ✓. Repone $310.` },
      vida: "Arma hoy un sobre de caja chica con un monto fijo y una libreta pequeña de vales. Pídele a todos que dejen ticket o vale firmado de cada gasto.",
      err: ["Pagar gastos pequeños con el dinero de las ventas sin anotarlos.", "Mezclar gastos personales en la caja chica.", "Reponer sin revisar los comprobantes."],
      ejer: [["Caja chica de $600. Hay $150 en efectivo y comprobantes por $420. ¿Cuadra?", "No: 150 + 420 = $570; faltan $30."], ["¿Cuánto repones si gastaste $380?", "$380, para volver al fondo fijo."]],
      quiz: qz([
        ["vf", "La caja chica es el mismo dinero que el fondo de caja.", false, "Son fondos separados."],
        ["om", "En una caja chica de fondo fijo se cumple que…", ["efectivo + comprobantes = fondo", "efectivo = ventas", "comprobantes = cero", "efectivo = fondo × 2"], 0, "Siempre."],
        ["num", "Fondo de $500, comprobantes por $275. ¿Cuánto efectivo debe haber?", 225, "$", "500 − 275."],
        ["vf", "Los préstamos al personal se pagan de la caja chica.", false, "No: la caja chica es para gastos pequeños del negocio."],
        ["om", "¿Qué se deja si se paga a un proveedor con dinero de la caja principal?", ["Nada", "La nota o factura y el registro del pago", "Una foto del repartidor", "Un sobrante"], 1, "Para que el arqueo cuadre."]
      ]),
      res: ["La caja chica es un fondo aparte para gastos pequeños.", "Efectivo + comprobantes = fondo, siempre.", "Cada gasto necesita ticket o vale firmado.", "Se repone sumando comprobantes.", "No se usa para gastos personales ni préstamos."]
    },
    {
      id: "4-7", t: "Billetes falsos: cómo detectarlos", d: "Toca, mira y gira: los elementos de seguridad del Banco de México.", min: 30,
      preg: "Un cliente te paga con un billete de $500 nuevo y muy liso. ¿Qué revisas?",
      obj: ["Aplicar el método «toca, mira y gira».", "Identificar elementos de seguridad comunes de los billetes mexicanos.", "Saber qué hacer si recibes un billete sospechoso."],
      txt: `El **Banco de México** (Banxico) emite los billetes y recomienda revisarlos con tres acciones: **toca, mira y gira** {secundaria}.

## Toca
- Los billetes de **papel de algodón** ($100, $200, $500 y $1,000 de la familia G) tienen una textura firme y **relieves** que se sienten con los dedos, por ejemplo en el número y en algunos textos.
- Los de **polímero** ($20 y $50) son lisos y plásticos, pero tienen una **ventana transparente**.
- Un billete falso suele sentirse como papel común: blando o resbaloso.

## Mira (a contraluz)
- **Marca de agua**: una imagen que aparece al ver el billete contra la luz.
- **Hilo de seguridad**: una línea dentro del papel.
- **Registro perfecto**: figuras que se completan al ver a contraluz.

## Gira
- Algunos elementos **cambian de color** o se mueven al inclinar el billete (por ejemplo, el hilo dinámico o tintas que cambian de color).

!> Los detalles exactos de cada denominación están en la página de Banxico; revísalos y capacita a tu personal con billetes reales.

## Qué hacer con un billete sospechoso
1. **No lo aceptes**: pide amablemente otra forma de pago.
2. No lo devuelvas a circulación si ya lo recibiste: es delito circular billetes falsos.
3. Puedes llevarlo a un banco para que lo revise; si es falso, se retiene y no se repone {nv}.
4. Si alguien insiste o paga con varios billetes falsos, aléjate y llama al 911.

## Hábitos de prevención
- Revisa **siempre** los billetes de $200 en adelante.
- Pon los billetes recibidos sobre la caja hasta terminar de dar el cambio (evita el truco de «yo te di uno de 500»).
- Las plumas detectoras no son confiables con todos los billetes; usa el método de Banxico.`,
      dentro: `En las cadenas de conveniencia es común ver avisos de que no se aceptan billetes de alta denominación en ciertas horas, y cajeros capacitados para revisar billetes con lámparas de luz ultravioleta. Los billetes de Banxico tienen elementos que brillan con luz ultravioleta; una lámpara pequeña puede ser una buena inversión para una tienda con mucho efectivo.`,
      ej: { tit: "El truco del cambio", txt: `Un cliente paga un chicle de $5 con un billete de $200. Toño mete el billete al cajón y le da $195. El cliente dice: «Te di uno de $500». Como el billete ya está mezclado, no hay forma de comprobar. **Regla:** deja el billete del cliente sobre el mostrador o arriba del cajón hasta que el cliente tenga su cambio.` },
      vida: "Pide a tu banco o busca en la página de Banxico la guía de elementos de seguridad y pégala junto a la caja. Practica con tu personal usando billetes reales.",
      err: ["Confiar solo en la pluma detectora.", "Meter el billete al cajón antes de dar el cambio.", "Volver a dar un billete sospechoso como cambio."],
      ejer: [["¿Cuáles son las tres acciones que recomienda Banxico?", "Toca, mira y gira."], ["¿Qué haces si un cliente te da un billete que parece falso?", "No lo aceptas y pides amablemente otra forma de pago."]],
      quiz: qz([
        ["om", "¿Qué método recomienda Banxico?", ["Morder el billete", "Toca, mira y gira", "Mojarlo", "Solo la pluma detectora"], 1, "Tres acciones sencillas."],
        ["vf", "Los billetes de $20 y $50 de la familia G son de polímero con ventana transparente.", true, "Son de material plástico."],
        ["vf", "Si recibiste un billete falso, puedes darlo como cambio a otro cliente.", false, "Circular billetes falsos es delito."],
        ["om", "¿Dónde dejas el billete del cliente mientras das el cambio?", ["Dentro del cajón", "Sobre el mostrador o arriba del cajón", "En tu bolsa", "Se lo devuelves"], 1, "Evita el truco del cambio."],
        ["om", "¿Qué se ve a contraluz?", ["La marca de agua", "El precio", "El IVA", "El código de barras"], 0, "También el hilo de seguridad."]
      ]),
      res: ["Revisa los billetes con toca, mira y gira.", "Siente el relieve, busca marca de agua e hilo, inclina para ver cambios de color.", "No aceptes billetes sospechosos.", "No vuelvas a circular un billete falso.", "Deja el billete del cliente a la vista hasta dar el cambio."]
    },
    {
      id: "4-8", t: "Formato de arqueo y práctica", d: "Una semana de arqueos para dominar la caja.", min: 35,
      preg: "¿Podrías hacer un arqueo completo en menos de diez minutos?",
      obj: ["Usar el formato de arqueo imprimible.", "Practicar arqueos con el simulador hasta cuadrar.", "Crear la rutina de cierre de caja de tu tienda."],
      txt: `Esta lección es práctica. Vas a juntar todo lo del módulo en una **rutina de cierre** y practicarla.

## La rutina de cierre (10 minutos)
1. **Corte**: saca el corte Z (o suma tus notas del día).
2. **Fondo**: separa el fondo fijo y guárdalo.
3. **Cuenta**: efectivo por denominación; dos veces los billetes grandes.
4. **Comprobantes**: vouchers de tarjeta, transferencias verificadas, comprobantes de servicios, notas de pagos, retiros.
5. **Compara**: esperado contra contado; anota la diferencia.
6. **Investiga** si la diferencia supera tu tolerancia (por ejemplo $20).
7. **Firma** el formato (y que firme quien entregó la caja).
8. **Guarda**: dinero a la caja fuerte o al depósito; formato en la carpeta del mes.

## El formato de arqueo
En [Formatos → Arqueo de caja](#/formatos/arqueo) hay una hoja lista para imprimir con:
- Datos del turno y responsable.
- Tabla de denominaciones.
- Formas de pago y movimientos.
- Esperado, contado, diferencia y explicación.
- Firmas.

## Practica con el simulador
El simulador [S2](#/simulacion/S2) te da cajas ficticias con billetes, monedas, vouchers, transferencias (algunas falsas) y pagos. Tu tarea: calcular lo esperado, contar y encontrar la causa de la diferencia. Repite hasta cuadrar **tres cajas seguidas**.

## Mide tu avance
Lleva durante un mes una tabla con la diferencia de cada día:
- **Días que cuadró** (dentro de tu tolerancia).
- **Diferencia total del mes** (sumando faltantes y sobrantes con su signo).
- **Diferencia absoluta** (sumando todo como positivo): muestra cuánto «desorden» hay aunque se compense.

Una meta razonable al empezar: que cuadre **25 de 30 días**.`,
      dentro: `Las cadenas miden la «precisión de caja» de cada cajero y tienda, y la usan para capacitar. No buscan culpables: buscan procesos que fallan. Con una tabla mensual, tú puedes hacer lo mismo.`,
      ej: { tit: "El mes de arqueos de Doña Lupe", txt: `| Indicador | Mes 1 | Mes 2 |
|---|---|---|
| Días que cuadró (±$20) | 14 de 30 | 26 de 30 |
| Diferencia total | −$1,240 | −$85 |
| Diferencia absoluta | $1,890 | $310 |

El cambio vino de tres cosas: fondo fijo, pagos a proveedores con nota y retiros parciales anotados.` },
      sim: "S2", herr: "C7",
      vida: "Escribe tu rutina de cierre en una hoja, plastifícala y pégala junto a la caja. Que cualquiera que cierre siga los mismos pasos.",
      err: ["Hacer el arqueo con prisa y sin contar dos veces.", "Compensar faltantes con sobrantes sin investigar ninguno.", "No guardar los formatos."],
      ejer: [["Diferencias de una semana: −20, +10, 0, −50, +30, 0, −10. Calcula la diferencia total y la absoluta.", "Total: −40. Absoluta: 120."], ["¿Cuántos días cuadraron con tolerancia de ±$20?", "Cinco días (−20, +10, 0, 0, −10); no cuadraron −50 y +30."]],
      quiz: qz([
        ["num", "Diferencias: −30, +30, −10. ¿Diferencia absoluta?", 70, "$", "30 + 30 + 10 = 70."],
        ["vf", "Si un faltante y un sobrante se compensan, no hay nada que investigar.", false, "Ambos indican errores."],
        ["om", "¿Cuál es el primer paso de la rutina de cierre?", ["Firmar", "Sacar el corte", "Depositar", "Contar las monedas"], 1, "Primero lo esperado."],
        ["om", "Una meta razonable al empezar es que la caja cuadre…", ["1 de 30 días", "25 de 30 días", "Nunca", "Solo los domingos"], 1, "Y mejorar desde ahí."],
        ["vf", "Los formatos de arqueo se guardan en una carpeta por mes.", true, "Son el registro de la caja."]
      ]),
      res: ["La rutina de cierre tiene ocho pasos y toma unos 10 minutos.", "Usa el formato de arqueo imprimible.", "Practica con el simulador hasta cuadrar tres cajas seguidas.", "Mide días que cuadran, diferencia total y absoluta.", "Busca procesos que fallan, no culpables."]
    }
  ]
});
