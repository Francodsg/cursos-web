// Estructura general del curso. Los módulos se añaden desde datos/modulo-XX.js.
window.CURSO = {
  titulo: "Cómo administrar un abarrotes, un minisúper, una franquicia o un mercado",
  niveles: [
    { n: 0, nombre: "Bienvenida", desc: "Cómo funciona el curso, la historia de Doña Lupe y tu diagnóstico." },
    { n: 1, nombre: "Conoce el negocio", desc: "Tipos de tienda, cómo gana dinero una tienda y cómo abrirla con orden." },
    { n: 2, nombre: "El dinero de la tienda: caja y cuentas", desc: "Arqueo de caja, flujo de efectivo, estado de resultados, punto de equilibrio, crédito, fiado y cobros." },
    { n: 3, nombre: "Impuestos y trámites en México", desc: "El SAT, el RESICO, la factura CFDI 4.0 y la factura global, el IVA, el IEPS y las deducciones." },
    { n: 4, nombre: "Inventario y compras", desc: "Proveedores y mayoreo, control de inventario, PEPS y caducidades, análisis ABC, punto de reorden y merma." },
    { n: 5, nombre: "Precios, ventas y punto de venta", desc: "Margen y markup, promociones, surtido, punto de venta, acomodo de la tienda, listas de apertura y servicio." },
    { n: 6, nombre: "Personas, seguridad e higiene", desc: "Contratar, turnos, salarios y prestaciones; prevención de robo y extorsión; higiene y protección civil." },
    { n: 7, nombre: "Franquicias, comisionistas y grandes cadenas", desc: "Qué es una franquicia; cómo funcionan OXXO, 7-Eleven, Circle K y Modelorama; qué enseñan Soriana, Chedraui, Costco y Neto." },
    { n: 8, nombre: "Crecer y proyecto final", desc: "Indicadores, tablero, segunda sucursal y el plan de administración de tu tienda." }
  ],
  modulos: [],
  rutas: [
    { id: "completa", nombre: "Ruta completa", desc: "Todos los módulos en orden, de M0 a M31.", modulos: null },
    { id: "expres", nombre: "Ruta exprés", desc: "Solo las lecciones esenciales (★) y los quizzes de módulo.", soloEsenciales: true },
    { id: "tiendita", nombre: "Tengo una tiendita", desc: "Lo urgente para quien ya atiende una tienda: caja, inventario, precios, personal y seguridad.", modulos: ["m4", "m5", "m6", "m7", "m8", "m12", "m13", "m14", "m15", "m16", "m17", "m18", "m19", "m20", "m21", "m22", "m23"] },
    { id: "franquicia", nombre: "Quiero una franquicia o ser comisionista", desc: "Para evaluar OXXO, 7-Eleven, Circle K u otra marca antes de firmar.", modulos: ["m1", "m2", "m3", "m6", "m9", "m25", "m26", "m27", "m28"] },
    { id: "super", nombre: "Súper o mercado", desc: "Para quien administra un súper, un minisúper grande o un puesto de mercado.", modulos: ["m1", "m12", "m13", "m14", "m15", "m16", "m17", "m18", "m19", "m20", "m27"] },
    { id: "impuestos", nombre: "En regla con el SAT", desc: "Trámites, régimen fiscal, facturación, IVA, IEPS y cuándo contratar a un contador.", modulos: ["m3", "m9", "m10", "m11"] }
  ],
  // Exámenes de nivel: 20 preguntas, 30 min, 70 %.
  examenes: { n: 20, min: 30, aprobar: 70 },
  // Simuladores (implementaciones en js/sim-*.js). Todas las tiendas, productos y personas son ficticios.
  sims: {
    S1: { t: "Un día en Abarrotes Doña Lupe", d: "Abre la tienda, atiende clientes y proveedores, toma decisiones y cierra con el arqueo del día.", m: "m2" },
    S2: { t: "Arqueo de caja", d: "Cuenta billetes, monedas, comprobantes de tarjeta y transferencias; descubre si la caja cuadra y por qué no.", m: "m4" },
    S3: { t: "Un mes de flujo de efectivo", d: "Cuatro semanas con fiado, crédito de proveedores y gastos imprevistos: no te quedes sin efectivo.", m: "m5" },
    S4: { t: "Bodega PEPS", d: "Acomoda los lotes por fecha de caducidad y mira cuánta merma evitas en 14 días.", m: "m14" },
    S5: { t: "Reabasto con venta variable", d: "Elige el punto de reorden y la existencia de seguridad y mira 30 días de ventas, faltantes y dinero detenido.", m: "m15" },
    S6: { t: "Clasificador ABC", d: "Clasifica 20 productos en A, B y C y compara con la curva de ventas.", m: "m15" },
    S7: { t: "Acomoda tu tienda", d: "Coloca refrigeradores, básicos, botanas y productos de impulso en el plano y mira el recorrido del cliente.", m: "m20" },
    S8: { t: "Punto de venta de práctica", d: "Da de alta productos, vende, cancela, registra una devolución y saca el corte X y el corte Z.", m: "m19" },
    S9: { t: "Precio y competencia", d: "Cambia el precio de tres productos y mira cómo cambian las ventas, el margen y la utilidad frente a la tienda de enfrente.", m: "m17" },
    S10: { t: "¿La promoción gana o pierde?", d: "Prueba 2×1, descuentos, combos y promociones pagadas por el proveedor y mira la utilidad.", m: "m18" },
    S11: { t: "Detecta la fuga", d: "Doce casos de faltantes: decide si son robo externo, robo interno, error, merma o fraude, y qué control lo evita.", m: "m23" },
    S12: { t: "Turnos y horario", d: "Arma el horario semanal de la tienda: cubre todas las horas sin pasarte de la jornada legal.", m: "m22" },
    S13: { t: "Arma la factura global", d: "Llena los campos de una factura global ficticia y encuentra los errores antes de timbrarla.", m: "m10" },
    S14: { t: "¿Franquicia, comisionista o independiente?", d: "Compara cinco años de inversión, utilidad, riesgo y libertad con datos de ejemplo.", m: "m28" },
    S15: { t: "Gerente por 12 semanas", d: "Simulación integral: compras, precios, personal y promociones cada semana, con tablero de indicadores.", m: "m29" },
    S16: { t: "Inventario del sistema contra el real", d: "Haz un conteo cíclico, encuentra las diferencias y decide qué ajuste es correcto.", m: "m13" }
  },
  // Calculadoras (implementación en js/calculadoras.js)
  herr: {
    C1: { t: "Margen y markup", d: "Calcula el margen y el markup con costo y precio, y convierte uno en el otro.", m: "m17" },
    C2: { t: "Precio de venta", d: "Del costo y el margen meta al precio al público, con IVA y redondeo.", m: "m17" },
    C3: { t: "Punto de reorden", d: "Cuándo pedir: venta diaria, días de entrega y existencia de seguridad.", m: "m15" },
    C4: { t: "Merma", d: "La merma en pesos y en porcentaje a partir del inventario y las compras.", m: "m16" },
    C5: { t: "Flujo de efectivo", d: "Saldo semana por semana y el punto más bajo de efectivo.", m: "m5" },
    C6: { t: "Punto de equilibrio", d: "Cuánto vender al mes y cuántos clientes al día para no perder.", m: "m6" },
    C7: { t: "Arqueo de caja", d: "Cuenta por billetes y monedas y compara con lo esperado.", m: "m4" },
    C8: { t: "Rotación de inventario", d: "Cuántas veces se vende tu inventario y cuántos días dura.", m: "m14" },
    C9: { t: "Análisis ABC", d: "Clasifica tus productos por su peso en las ventas.", m: "m15" },
    C10: { t: "ISR en RESICO", d: "El ISR mensual de una persona física en RESICO con la tabla de 2026.", m: "m9" },
    C11: { t: "Costo de la terminal", d: "Lo que realmente cuesta cobrar con tarjeta: comisión más IVA.", m: "m8" },
    C12: { t: "Costo de un empleado", d: "Sueldo, aguinaldo, vacaciones, prima y cuotas estimadas al mes.", m: "m22" },
    C13: { t: "Rentabilidad de una promoción", d: "Cuántas piezas más necesitas vender para que el descuento valga la pena.", m: "m18" },
    C14: { t: "Recuperación de la inversión", d: "En cuántos meses se recupera una tienda o una franquicia.", m: "m28" },
    C15: { t: "Ticket promedio", d: "Ticket promedio, clientes al día y ventas por metro cuadrado.", m: "m29" },
    C16: { t: "Costo del fiado", d: "Lo que pierdes por lo que no se cobra y por el dinero detenido.", m: "m7" },
    C17: { t: "Cantidad a pedir", d: "Lote económico y si conviene una oferta por volumen.", m: "m12" }
  }
};
// Ayudante para que cada archivo de módulo se registre.
window.registrarModulo = function (m) { window.CURSO.modulos.push(m); window.CURSO.modulos.sort(function (a, b) { return a.n - b.n; }); };
// Convierte preguntas escritas en forma compacta al formato del motor de quizzes.
// ["om", pregunta, opciones, correcta, explicación, crítica?] · ["vf", pregunta, verdadero?, explicación, crítica?]
// ["num", pregunta, respuesta, unidad, explicación] · ["ord", pregunta, pasos en orden, explicación] · ["rel", pregunta, pares, explicación]
window.qz = function (lista) {
  return lista.map(function (x) {
    if (x[0] === "vf") return { t: "vf", p: x[1], c: x[2], e: x[3], crit: !!x[4] };
    if (x[0] === "num") return { t: "num", p: x[1], r: x[2], u: x[3], e: x[4] };
    if (x[0] === "ord") return { t: "ord", p: x[1], o: x[2], e: x[3] };
    if (x[0] === "rel") return { t: "rel", p: x[1], pares: x[2], e: x[3] };
    return { t: "om", p: x[1], o: x[2], c: x[3], e: x[4], crit: !!x[5] };
  });
};
