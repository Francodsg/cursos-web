// Preguntas frecuentes, mitos y verdades, formatos imprimibles y la página «Qué cambia en 2027».
window.FAQ = [
  { p: "¿Cuánto cuesta poner una tienda de abarrotes?", r: "Depende del tamaño, el local y el equipo. Suma la inversión fija (adaptación, anaqueles, equipo, punto de venta, trámites) y el capital de trabajo (inventario inicial, fondo de caja y un colchón de 2 o 3 meses de gastos fijos). La lección 3.2 tiene un presupuesto de ejemplo.", lec: "3-2" },
  { p: "¿Se puede comprar una franquicia de OXXO?", r: "No. Según FEMSA, OXXO no vende franquicias: la mayoría de sus tiendas las opera un líder de tienda con contrato de comisión mercantil y no se requiere inversión monetaria. Desconfía de quien te «venda» una franquicia de OXXO.", lec: "26-1" },
  { p: "¿Cuál es la diferencia entre margen y markup?", r: "El margen divide la utilidad entre el precio; el markup, entre el costo. Un markup de 25 % equivale a un margen de 20 %.", lec: "17-1" },
  { p: "¿Cómo calculo el precio de venta?", r: "Precio sin IVA = costo ÷ (1 − margen). Si el producto lleva IVA de 16 %, multiplica por 1.16 y redondea. Usa la calculadora C2.", lec: "17-2" },
  { p: "¿Qué es el arqueo de caja?", r: "Contar el dinero y los comprobantes de la caja y compararlo con lo que debería haber: fondo + ventas en efectivo + servicios − pagos − retiros.", lec: "4-2" },
  { p: "¿Cuánto debe tener el fondo de caja?", r: "Un monto fijo suficiente para dar cambio a los primeros clientes, por ejemplo entre $500 y $1,500 en una tiendita, formado por billetes chicos y monedas.", lec: "4-1" },
  { p: "¿Qué hago si falta dinero en la caja?", r: "Recuenta, revisa formas de pago, pagos sin anotar, servicios, cancelaciones y cámaras. La mayoría de las diferencias son errores. Anota la causa y corrige el proceso.", lec: "4-4" },
  { p: "¿Me conviene el RESICO?", r: "Suele convenir a tiendas con ingresos de hasta $3.5 millones al año (2026) porque las tasas van de 1 % a 2.5 % sobre lo cobrado. Pero no permite restar gastos: si tu margen es bajo y tus gastos altos, compara con el régimen de actividad empresarial con un contador.", lec: "9-3" },
  { p: "¿Qué cambia en el RESICO en 2027?", r: "Según el decreto publicado en el DOF el 13 de noviembre de 2026, el límite sube a $5 millones para personas físicas y a $50 millones para personas morales, y se permite reingresar con requisitos. Espera las reglas del SAT y confirma con tu contador.", lec: "9-6" },
  { p: "¿Qué es la factura global?", r: "Un CFDI que agrupa las ventas a clientes que no pidieron factura, con RFC XAXX010101000, nombre PÚBLICO EN GENERAL y uso S01.", lec: "10-3" },
  { p: "¿Los alimentos llevan IVA?", r: "La mayoría de los alimentos van a tasa 0 %, con excepciones como refrescos y otras bebidas distintas de la leche, chicles y alimentos para mascotas. Revisa la tasa en la factura de tu proveedor.", lec: "11-1" },
  { p: "¿Puedo cobrar comisión si me pagan con tarjeta?", r: "No. Profeco señala que cobrar una comisión por pagar con tarjeta viola la Ley Federal de Protección al Consumidor. Incluye el costo de la terminal en tus precios.", lec: "8-3" },
  { p: "¿Cuánto me cobra realmente la terminal?", r: "La comisión más el IVA de la comisión. Con 3.5 % + IVA, el costo real es 4.06 % de la venta. Calcúlalo con C11.", lec: "8-2" },
  { p: "¿Cómo sé cuándo pedir mercancía?", r: "Con el punto de reorden: venta diaria × días de entrega + existencia de seguridad. Cuando te quede esa cantidad, pide. Usa C3.", lec: "15-5" },
  { p: "¿Qué es PEPS?", r: "Primeras entradas, primeras salidas: vender primero lo que llegó primero (o, mejor, lo que caduca primero). Al surtir, lo nuevo va atrás.", lec: "14-1" },
  { p: "¿Qué es el análisis ABC?", r: "Ordenar tus productos por su venta: los A (pocos) hacen cerca del 80 %, los B el 15 % y los C el 5 %. Los A nunca deben faltar.", lec: "15-1" },
  { p: "¿Cómo mido la merma?", r: "Merma = inventario inicial + compras − costo de lo vendido − inventario final, todo a costo. Exprésala como porcentaje de las ventas. Usa C4.", lec: "16-2" },
  { p: "¿Es normal perder mercancía?", r: "Siempre hay algo de merma, pero se puede reducir mucho con PEPS, recepción cuidadosa, conteos y controles. Mide la tuya y fija una meta.", lec: "16-6" },
  { p: "¿Debo fiar?", r: "El fiado crea lealtad, pero cuesta. Hazlo con política escrita: límite por cliente, fecha de pago, qué no se fía y quién autoriza. Calcula su costo con C16.", lec: "7-4" },
  { p: "¿Cuánto me debo pagar como dueño?", r: "Un sueldo fijo similar a lo que pagarías a alguien por tu trabajo, si la tienda lo puede pagar. La utilidad se calcula después de tu sueldo.", lec: "5-4" },
  { p: "¿Cuánto es el salario mínimo en 2026?", r: "$315.04 diarios en general y $440.87 en la Zona Libre de la Frontera Norte, según la Conasami.", lec: "22-4" },
  { p: "¿Qué prestaciones tiene un empleado?", r: "Al menos: aguinaldo de 15 días, vacaciones (12 días el primer año), prima vacacional de 25 %, día de descanso semanal y seguridad social (IMSS e Infonavit).", lec: "22-4" },
  { p: "¿Qué pasa con la jornada de 40 horas?", r: "La reforma publicada el 3 de marzo de 2026 reduce gradualmente la jornada máxima: 46 horas en 2027, 44 en 2028, 42 en 2029 y 40 en 2030, sin bajar salarios.", lec: "22-5" },
  { p: "¿Qué hago en un asalto?", r: "No resistas. Obedece con calma, avisa antes de moverte, observa detalles sin mirar fijamente y llama al 911 cuando sea seguro.", lec: "23-5" },
  { p: "¿Qué hago si me llaman para extorsionarme?", r: "No des información ni negocies, cuelga, verifica a tu familia, anota los datos y denuncia al 089 (anónimo) o al 911.", lec: "23-6" },
  { p: "¿Cómo evito comprobantes de transferencia falsos?", r: "Entrega la mercancía solo cuando veas el depósito reflejado en tu propia app o banca en línea.", lec: "23-7" },
  { p: "¿Qué punto de venta me conviene?", r: "Compara por funciones: si funciona sin internet, inventario con mínimos, usuarios y permisos, fiado, facturación y reportes, además del costo. Prueba con tus productos reales.", lec: "19-2" },
  { p: "¿Necesito licencia para vender cerveza?", r: "Sí, en casi todos los municipios la venta de alcohol requiere un permiso específico, distinto de la licencia general, con horarios y días de ley seca.", lec: "3-4" },
  { p: "¿Qué revisa una verificación sanitaria?", r: "Instalaciones, equipo, almacenamiento (nada en el piso, químicos separados, PEPS), refrigeración, control de plagas, higiene del personal y productos caducados, según la NOM-251.", lec: "24-1" },
  { p: "¿Cómo compito con un OXXO o una tienda de descuento?", r: "No pelees solo en precio. Sé competitivo en tus productos de tráfico y refuerza lo que ellos no hacen: trato personal, fiado controlado, venta por pieza, entregas y horario a la medida.", lec: "27-7" },
  { p: "¿Qué es una regalía?", r: "El pago periódico que hace el franquiciatario al franquiciante, fijo o en porcentaje de ventas. Se cobra sobre ventas pero sale de tu utilidad.", lec: "25-3" },
  { p: "¿Qué debo pedir antes de comprar una franquicia?", r: "La circular de oferta de franquicia (al menos 30 días antes de firmar), el contrato completo, datos de unidades y contacto con franquiciatarios actuales. Revisa todo con abogado y contador.", lec: "25-4" },
  { p: "¿Cuándo abrir una segunda sucursal?", r: "Cuando la primera tiene utilidad estable, controles, manual, alguien que la opere sin ti, fondo de emergencia y la inversión completa para la nueva.", lec: "30-1" },
  { p: "¿Qué indicadores debo revisar cada semana?", r: "Ventas, clientes por día, ticket promedio, disponibilidad de productos A, diferencias de caja y efectivo disponible. Cada mes agrega margen, merma, días de inventario y utilidad.", lec: "29-1" },
  { p: "¿Cómo conviene hacer una promoción?", r: "Con un objetivo claro y haciendo la cuenta: si el descuento es mayor que tu margen, pierdes en cada pieza. Conviene si el proveedor la paga, si atrae clientes o si evita merma. Usa C13.", lec: "18-2" },
  { p: "¿Dónde pongo los productos en la tienda?", r: "Básicos de destino al fondo, impulso junto a la caja, productos de margen en el camino y lo más caro y pequeño a la vista del mostrador.", lec: "20-1" },
  { p: "¿Cuánto inventario debo tener?", r: "Mídelo en días de inventario y compáralo contigo mismo y por categoría. Con entregas semanales, muchas tiendas operan entre 10 y 20 días; lo importante es que no falten los A ni sobren productos lentos.", lec: "13-7" },
  { p: "¿Necesito un contador?", r: "Si tienes empleados, estás en el régimen general o en persona moral, recibes una carta del SAT o vas a crecer, sí. En RESICO pequeño, al menos una asesoría inicial y en la anual.", lec: "11-6" },
  { p: "¿Este curso da asesoría fiscal o legal?", r: "No. Es educación general. Para decisiones fiscales, laborales o de franquicias, consulta a un contador o abogado y las páginas oficiales.", lec: "0-4" },
  { p: "¿Qué tan confiables son las cifras del curso?", r: "Cada cifra real tiene fuente, fecha y etiqueta: oficial, secundaria o no verificada. Consulta la página «Datos que debes verificar».", lec: "0-4" }
];

window.MITOS = [
  { m: "Si hay movimiento en la tienda, se gana dinero.", v: "Se puede vender mucho y perder: si el margen es bajo, la merma alta o los gastos grandes, las ventas no alcanzan.", lec: "2-2" },
  { m: "Todo el dinero de la caja es ganancia.", v: "La mayor parte sirve para reponer mercancía, pagar gastos y devolver el dinero de servicios cobrados.", lec: "2-8" },
  { m: "Poner un OXXO cuesta millones.", v: "OXXO no vende franquicias: según FEMSA, el líder de tienda opera con comisión mercantil sin inversión monetaria.", lec: "26-1" },
  { m: "Un 25 % sobre el costo es un 25 % de ganancia.", v: "Es un markup de 25 %, que equivale a un margen de 20 % sobre el precio.", lec: "17-1" },
  { m: "En RESICO se pueden restar todos los gastos.", v: "En RESICO de personas físicas el ISR se paga sobre lo cobrado, sin deducciones.", lec: "11-4" },
  { m: "El SAT no ve a las tienditas.", v: "Depósitos bancarios, terminales y facturas de proveedores dejan rastro.", lec: "9-1" },
  { m: "Puedo cobrar un extra por pagar con tarjeta.", v: "Profeco señala que no: el precio exhibido es el que se cobra.", lec: "8-3" },
  { m: "Una captura de pantalla prueba que me pagaron.", v: "Las capturas se falsifican: verifica el depósito en tu cuenta.", lec: "23-7" },
  { m: "La merma es inevitable y no vale la pena medirla.", v: "Medirla y atacar sus causas puede reducirla a la mitad y sumar miles de pesos al mes.", lec: "16-6" },
  { m: "Toda la merma es robo.", v: "Buena parte son errores de recepción, de cobro, caducidad y consumo familiar no anotado.", lec: "23-3" },
  { m: "Un producto con margen bajo no conviene.", v: "Si rota mucho y atrae clientes, puede dejar más que uno de margen alto que casi no se vende.", lec: "2-4" },
  { m: "Tener muchas marcas de todo atrae más clientes.", v: "Las tiendas de descuento crecen con surtido corto; los productos lentos detienen dinero.", lec: "18-4" },
  { m: "Un 2×1 siempre vende más y gana más.", v: "Equivale a 50 % de descuento: si tu margen es menor, pierdes en cada par, salvo que el proveedor lo pague.", lec: "18-2" },
  { m: "El refrigerador que me dio el fabricante es mío.", v: "Está en comodato: es del fabricante y se lo puede llevar según el acuerdo.", lec: "2-6" },
  { m: "Fiar a los vecinos no cuesta nada si pagan.", v: "El dinero detenido tiene costo, y una parte casi siempre no se cobra.", lec: "7-4" },
  { m: "Si la tienda tiene utilidad, nunca faltará efectivo.", v: "Utilidad y efectivo son distintos: inventario, fiado y retiros pueden dejarte sin efectivo.", lec: "5-3" },
  { m: "Contratar a alguien es solo un gasto.", v: "Bien planeado, libera tiempo para comprar mejor, controlar y atender, y puede subir las ventas.", lec: "22-1" },
  { m: "Pagar el salario mínimo es caro; mejor sin papeles.", v: "La informalidad expone a demandas, multas y accidentes sin cobertura, además de perder a buenas personas.", lec: "22-4" },
  { m: "En un asalto hay que defender la caja.", v: "La regla es no resistir: ningún dinero vale más que una vida.", lec: "23-5" },
  { m: "Una franquicia garantiza ganancias.", v: "Nadie puede garantizarlas; revisa la circular, el contrato y los números en un escenario malo.", lec: "25-2" },
  { m: "Una regalía de 5 % es poca cosa.", v: "Se cobra sobre ventas: en un negocio con margen neto de 8 %, se lleva más de la mitad de la utilidad.", lec: "25-3" },
  { m: "Abrir otra sucursal duplica la ganancia.", v: "La nueva tienda tarda en llegar a su equilibrio y la primera puede empeorar si no hay sistema.", lec: "30-1" },
  { m: "Las tienditas van a desaparecer por las cadenas.", v: "Las bien administradas compiten en cercanía, trato, fiado controlado, venta por pieza y entregas.", lec: "27-7" },
  { m: "Las cifras de internet sobre márgenes por categoría son confiables.", v: "Vienen de blogs comerciales que se contradicen: calcula tus propios márgenes.", lec: "17-5" },
  { m: "Un producto con «consumo preferente» vencido es igual que uno caducado.", v: "No es lo mismo: la caducidad es seguridad y el consumo preferente es calidad; aun así, cuida tu política de venta.", lec: "14-2" }
];

window.FORMATOS = [
  { id: "arqueo", t: "Arqueo de caja", d: "Para contar la caja por turno, comparar con lo esperado y firmar.", lec: "4-8", clave: "arqueo corte caja",
    md: "| Turno | Responsable que entrega | Responsable que recibe | Fondo de caja |\n|---|---|---|---|\n| | | | |\n\n| Denominación | Piezas | Total |\n|---|---|---|\n| $1,000 | | |\n| $500 | | |\n| $200 | | |\n| $100 | | |\n| $50 | | |\n| $20 | | |\n| Monedas | | |\n| **Total contado** | | |\n\n| Concepto | Monto |\n|---|---|\n| Ventas en efectivo (sistema) | |\n| Cobros de servicios y recargas | |\n| Pagos hechos de la caja (con nota) | |\n| Retiros parciales | |\n| **Efectivo esperado** | |\n| **Diferencia (contado − esperado)** | |\n| Vouchers de tarjeta (total) | |\n| Transferencias verificadas | |\n\nExplicación de la diferencia: ______________________________________________\n\nFirma de quien entrega: ________________ Firma de quien recibe: ________________" },
  { id: "libro-diario", t: "Libro diario", d: "Entradas y salidas de dinero, día por día, con categoría y comprobante.", lec: "5-2", clave: "libro diario ingresos gastos",
    md: "| Fecha | Concepto | Categoría | Entrada | Salida | Forma de pago | Comprobante |\n|---|---|---|---|---|---|---|\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n\nCategorías: ventas · comisiones · compras de mercancía · sueldos · renta · servicios · comisiones bancarias · mantenimiento · impuestos · equipo · retiro del dueño" },
  { id: "flujo", t: "Flujo de efectivo de 4 semanas", d: "Planear entradas y salidas y encontrar la semana más apretada.", lec: "5-3", clave: "flujo efectivo",
    md: "| | Semana 1 | Semana 2 | Semana 3 | Semana 4 |\n|---|---|---|---|---|\n| Efectivo al inicio | | | | |\n| + Ventas esperadas | | | | |\n| + Cobro de fiado | | | | |\n| − Proveedores (según plazo) | | | | |\n| − Sueldos | | | | |\n| − Renta y servicios | | | | |\n| − Impuestos | | | | |\n| − Retiro del dueño | | | | |\n| − Otros | | | | |\n| **Efectivo al final** | | | | |\n\nSemana más baja: ______ Acción: ______________________________" },
  { id: "estado-resultados", t: "Estado de resultados del mes", d: "Ventas, costo, utilidad bruta, gastos y utilidad, con tres decisiones.", lec: "6-7", clave: "estado de resultados perdidas ganancias",
    md: "| Concepto | Monto | % de ventas |\n|---|---|---|\n| Ventas netas | | 100 % |\n| − Costo de lo vendido | | |\n| **Utilidad bruta** | | |\n| + Comisiones por servicios | | |\n| − Sueldo del dueño | | |\n| − Sueldos | | |\n| − Renta | | |\n| − Luz, agua, gas, internet | | |\n| − Comisiones bancarias y de terminal | | |\n| − Mantenimiento | | |\n| − Depreciación | | |\n| **Utilidad de operación** | | |\n| − Intereses | | |\n| − Impuestos | | |\n| **Utilidad neta** | | |\n\nPunto de equilibrio: ________ Margen de seguridad: ________\n\nDecisiones del mes: 1. ______________ 2. ______________ 3. ______________" },
  { id: "kardex", t: "Kárdex de un producto", d: "Entradas, salidas, existencia y costo promedio.", lec: "13-4", clave: "kardex costo promedio",
    md: "Producto: ____________________ Código: __________ Punto de reorden: ______\n\n| Fecha | Concepto | Entradas | Salidas | Existencia | Costo unitario | Costo promedio | Valor |\n|---|---|---|---|---|---|---|---|\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |" },
  { id: "conteo", t: "Conteo de inventario (cíclico o completo)", d: "Conteo ciego por zona, con diferencia y causa.", lec: "13-8", clave: "conteo inventario ciclico",
    md: "Zona: ________ Contó: ________ Anotó: ________\n\n| Producto | Sistema | Conteo | Diferencia | Costo | Diferencia $ | Causa |\n|---|---|---|---|---|---|---|\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n\nPrecisión: ______ % Diferencia neta: $______ Diferencia absoluta: $______" },
  { id: "temperatura", t: "Bitácora de temperatura", d: "Temperatura de cada equipo al abrir y al cerrar, con acciones.", lec: "14-4", clave: "bitacora temperatura refrigerador",
    md: "Equipo: ____________________ Rango: ______ a ______ °C\n\n| Fecha | Hora | Temperatura | ¿En rango? | Acción | Firma |\n|---|---|---|---|---|---|\n| | | | | | |\n| | | | | | |\n| | | | | | |\n| | | | | | |\n| | | | | | |\n| | | | | | |\n| | | | | | |\n| | | | | | |\n| | | | | | |\n| | | | | | |" },
  { id: "apertura", t: "Lista de apertura", d: "Seguridad, equipo, caja, mercancía e imagen antes de abrir.", lec: "20-7", clave: "lista apertura",
    md: "- ☐ Revisar desde afuera que no haya señales de entrada forzada\n- ☐ Abrir, encender luces, desactivar alarma\n- ☐ Temperatura de refrigeradores y congeladores en la bitácora\n- ☐ Encender punto de venta, impresora y terminal; revisar papel\n- ☐ Báscula en cero y nivelada\n- ☐ Contar y anotar el fondo de caja: $________\n- ☐ Frontear anaqueles y refrigeradores\n- ☐ Revisar fechas del día según el calendario\n- ☐ Retirar frescos dañados (anotar merma)\n- ☐ Revisar productos bajo mínimo y faltantes\n- ☐ Barrer la entrada y limpiar el mostrador\n- ☐ Revisar promociones vigentes\n- ☐ Revisar qué proveedores llegan hoy y qué se paga\n\nAbrió: ______________ Hora: ______" },
  { id: "cierre", t: "Lista de cierre", d: "Caja, mercancía, equipo, limpieza y seguridad al cerrar.", lec: "20-8", clave: "lista cierre",
    md: "- ☐ Corte Z y arqueo (formato de arqueo)\n- ☐ Separar el fondo de mañana\n- ☐ Guardar el efectivo en caja fuerte o preparar el depósito\n- ☐ Guardar en refrigeración lo exhibido afuera\n- ☐ Tapar granel y productos abiertos\n- ☐ Anotar mermas del día\n- ☐ Actualizar la lista de faltantes\n- ☐ Temperatura en la bitácora y puertas cerradas\n- ☐ Apagar rebanadora y equipos que no deben quedar encendidos\n- ☐ Respaldo del sistema (si toca)\n- ☐ Barrer, limpiar mostrador, báscula y rebanadora; sacar la basura\n- ☐ Revisar baño y bodega\n- ☐ Cerrar ventanas y puertas traseras\n- ☐ Luz de fachada, alarma y cortina\n\nCerró: ______________ Hora: ______" },
  { id: "orden-compra", t: "Orden de compra", d: "Pedido escrito al proveedor con existencia, reorden y cantidad.", lec: "12-6", clave: "orden de compra pedido proveedor",
    md: "Proveedor: ____________________ Fecha de pedido: ________ Entrega: ________ Plazo de pago: ________\n\n| Producto | Existencia | Punto de reorden | Venta hasta la próxima entrega | Cantidad a pedir | Precio acordado | Recibido |\n|---|---|---|---|---|---|---|\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n| | | | | | | |\n\nDiferencias al recibir: ______________________________________________" },
  { id: "merma", t: "Registro de merma", d: "Lo que se tira o se pierde, por categoría y causa, antes de desecharlo.", lec: "16-2", clave: "registro merma",
    md: "| Fecha | Producto | Categoría | Cantidad | Costo | Causa (caducado, dañado, otro) | ¿Cambio con proveedor? | Firma |\n|---|---|---|---|---|---|---|---|\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |\n| | | | | | | | |\n\nTotal del mes: $________ % de ventas: ______" },
  { id: "fiado", t: "Libreta de fiado", d: "Cargos y abonos por cliente con límite y fecha de pago.", lec: "7-4", clave: "fiado credito clientes libreta",
    md: "Cliente: ____________________ Teléfono: ____________ Límite: $________ Día de pago: ________\n\n| Fecha | Qué se llevó | Cargo | Abono | Saldo | Firma o iniciales del cliente |\n|---|---|---|---|---|---|\n| | | | | | |\n| | | | | | |\n| | | | | | |\n| | | | | | |\n| | | | | | |\n| | | | | | |\n| | | | | | |\n\nNo se fía: cigarros, cerveza, recargas, efectivo." },
  { id: "tablero", t: "Tablero semanal", d: "Los indicadores de la tienda contra su meta, semana por semana.", lec: "29-4", clave: "tablero indicadores kpi",
    md: "| Indicador | Meta | Sem 1 | Sem 2 | Sem 3 | Sem 4 |\n|---|---|---|---|---|---|\n| Ventas | | | | | |\n| Clientes por día | | | | | |\n| Ticket promedio | | | | | |\n| Disponibilidad de A | | | | | |\n| Diferencias de caja | | | | | |\n| Efectivo disponible | | | | | |\n| Merma registrada | | | | | |\n| Entregas | | | | | |\n| Quejas | | | | | |\n| Acción de la semana | — | | | | |\n\nMensual: margen bruto ______ · merma total ______ · días de inventario ______ · utilidad de operación ______" }
];

window.CAMBIOS = "Esta página reúne los cambios ya publicados para 2027 que afectan a una tienda, con su estado de verificación. Fecha de revisión: diciembre de 2026.\n\n" +
  "?> Educación general, no asesoría. Antes de decidir, confirma con tu contador o abogado y espera las reglas y tablas oficiales.\n\n" +
  "## Impuestos (Ley del ISR y Ley de Ingresos 2027)\n" +
  "| Cambio | 2026 | 2027 | Estado |\n|---|---|---|---|\n" +
  "| Límite de RESICO personas físicas | $3.5 millones | $5 millones | {secundaria} |\n" +
  "| Límite de RESICO personas morales | $35 millones | $50 millones | {secundaria} |\n" +
  "| Reingreso a RESICO | Restringido | Permitido si los ingresos del año anterior no superaron el límite y estás al corriente | {secundaria} |\n" +
  "| Tasas de RESICO PF | 1 % a 2.5 % | Se mantienen de 1 % a 2.5 % con tablas ajustadas | {secundaria} |\n" +
  "| IVA opcional a 7 % sobre lo cobrado en RESICO | — | Opción reportada en la Ley de Ingresos 2027 | {nv} |\n" +
  "| Qué pasa si se rebasa el límite | Salida del régimen | Las fuentes no coinciden | {nv} |\n\n" +
  "Fuentes: [IDC, 13 nov 2026](https://idconline.mx/fiscal-contable/2026/11/13/reforma-lisr-2027-en-el-dof-impacto-y-entrada-en-vigor), [El Contribuyente](https://www.elcontribuyente.mx/2026/11/reforma-fiscal-2027-es-oficial-que-cambia-en-isr-resico-y-lif/).\n\n" +
  "La calculadora [C10](#/herramienta/C10) usa la **tabla de 2026**.\n\n" +
  "## Trabajo: jornada de 40 horas\n" +
  "| Año | Jornada máxima semanal |\n|---|---|\n| 2026 | 48 horas |\n| **2027** | **46 horas** |\n| 2028 | 44 horas |\n| 2029 | 42 horas |\n| 2030 | 40 horas |\n\n" +
  "Reforma constitucional publicada en el DOF el 3 de marzo de 2026, sin reducción de salarios {oficial}. Falta la adecuación de la Ley Federal del Trabajo {secundaria}. Lección [22.5](#/leccion/22-5).\n\n" +
  "## IEPS y salario mínimo\n" +
  "- Las cuotas del IEPS a bebidas saborizadas se actualizan cada año con la inflación; se reportaron estimaciones de alrededor de $3.19–3.20 por litro para 2027 {nv}.\n" +
  "- El salario mínimo de 2027 lo define la Conasami; revisa la resolución oficial antes de enero {nv}.\n\n" +
  "## Qué hacer en diciembre\n" +
  "1. Cita con tu contador: régimen para 2027 y posible reingreso a RESICO.\n" +
  "2. Calendario de turnos de 2027 con jornada máxima de 46 horas para tus empleados.\n" +
  "3. Pide a tus proveedores sus listas de precios de enero y actualiza tus precios el mismo día.\n" +
  "4. Revisa el salario mínimo vigente desde el 1 de enero.";
