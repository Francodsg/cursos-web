// Bolsa Escuela: generador de precios ficticios, motor del libro de órdenes, evaluación de órdenes,
// simulación de diversificación y motor del simulador de 12 meses. Todo ficticio y educativo.
(function () {
  function rng(semilla) { var a = semilla >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function normal(r) { var u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function r2(x) { return Math.round(x * 100) / 100; }

  // Serie de velas diarias ficticias (movimiento browniano geométrico con régimen opcional)
  function serie(semilla, n, precio, volAnual, tendencia) {
    var r = rng(semilla), dt = 1 / 252, out = [], p = precio, sigma = volAnual || 0.3;
    for (var i = 0; i < n; i++) {
      var mu = typeof tendencia === "function" ? tendencia(i, n) : (tendencia || 0);
      var a = p, c = a * Math.exp((mu - sigma * sigma / 2) * dt + sigma * Math.sqrt(dt) * normal(r));
      var m = Math.max(a, c) * (1 + Math.abs(normal(r)) * sigma * Math.sqrt(dt) * 0.6);
      var b = Math.min(a, c) * (1 - Math.abs(normal(r)) * sigma * Math.sqrt(dt) * 0.6);
      var v = Math.round(100000 * (1 + Math.abs(normal(r))) * (1 + Math.abs(c - a) / a * 20));
      out.push({ a: r2(a), m: r2(m), b: r2(b), c: r2(c), v: v });
      p = c * (1 + (r() - 0.5) * sigma * 0.02); // pequeño hueco entre cierre y apertura
    }
    return out;
  }

  // ---------- Libro de órdenes con prioridad precio-tiempo ----------
  var Libro = {
    crear: function (compras, ventas) {
      var t = 0;
      var L = { compras: [], ventas: [], t: 0, ultimo: null, operaciones: [] };
      (compras || []).forEach(function (o) { L.compras.push({ precio: o.precio, cant: o.cant, id: o.id || "Otro", t: ++t }); });
      (ventas || []).forEach(function (o) { L.ventas.push({ precio: o.precio, cant: o.cant, id: o.id || "Otro", t: ++t }); });
      L.t = t; Libro.ordenar(L); return L;
    },
    ordenar: function (L) {
      L.compras.sort(function (x, y) { return y.precio - x.precio || x.t - y.t; });
      L.ventas.sort(function (x, y) { return x.precio - y.precio || x.t - y.t; });
    },
    mejor: function (L) { return { compra: L.compras[0] ? L.compras[0].precio : null, venta: L.ventas[0] ? L.ventas[0].precio : null }; },
    // orden: {lado:"compra"|"venta", tipo:"mercado"|"limitada", precio, cant, id}
    colocar: function (L, orden) {
      var ops = [], resto = Math.floor(orden.cant), contra = orden.lado === "compra" ? L.ventas : L.compras;
      if (!(resto > 0)) return { error: "La cantidad debe ser un número entero mayor que cero.", operaciones: [] };
      if (orden.tipo === "limitada" && !(orden.precio > 0)) return { error: "La orden limitada necesita un precio mayor que cero.", operaciones: [] };
      while (resto > 0 && contra.length) {
        var mejor = contra[0];
        if (orden.tipo === "limitada") {
          if (orden.lado === "compra" && mejor.precio > orden.precio) break;
          if (orden.lado === "venta" && mejor.precio < orden.precio) break;
        }
        var q = Math.min(resto, mejor.cant);
        ops.push({ precio: mejor.precio, cant: q, contraparte: mejor.id });
        mejor.cant -= q; resto -= q; L.ultimo = mejor.precio;
        if (mejor.cant === 0) contra.shift();
      }
      var enLibro = false;
      if (resto > 0 && orden.tipo === "limitada") {
        (orden.lado === "compra" ? L.compras : L.ventas).push({ precio: orden.precio, cant: resto, id: orden.id || "Tú", t: ++L.t });
        Libro.ordenar(L); enLibro = true;
      }
      L.operaciones = L.operaciones.concat(ops);
      var cantOp = ops.reduce(function (a, o) { return a + o.cant; }, 0), monto = ops.reduce(function (a, o) { return a + o.cant * o.precio; }, 0);
      return { operaciones: ops, ejecutadas: cantOp, promedio: cantOp ? monto / cantOp : null, resto: resto, enLibro: enLibro, cancelado: resto > 0 && orden.tipo === "mercado" ? resto : 0 };
    },
    profundidad: function (lado) { return lado.reduce(function (a, o) { return a + o.cant; }, 0); }
  };

  // ---------- Evaluación de tipos de órdenes sobre una trayectoria de velas ----------
  // orden: {tipo:"mercado"|"limitada"|"stop"|"stoplim", lado:"compra"|"venta", precio (límite), stop}
  function evaluarOrden(tray, o) {
    for (var i = 0; i < tray.length; i++) {
      var d = tray[i];
      if (o.tipo === "mercado") return { ejecutada: true, i: i, precio: d.a, motivo: "Se ejecutó al precio disponible al abrir." };
      if (o.tipo === "limitada") {
        if (o.lado === "compra" && d.b <= o.precio) return { ejecutada: true, i: i, precio: Math.min(d.a, o.precio), motivo: "El precio bajó hasta tu límite (o abrió por debajo)." };
        if (o.lado === "venta" && d.m >= o.precio) return { ejecutada: true, i: i, precio: Math.max(d.a, o.precio), motivo: "El precio subió hasta tu límite (o abrió por encima)." };
      }
      if (o.tipo === "stop" || o.tipo === "stoplim") {
        var activa = o.lado === "venta" ? d.b <= o.stop : d.m >= o.stop;
        if (!activa) continue;
        var tp = o.lado === "venta" ? Math.min(d.a, o.stop) : Math.max(d.a, o.stop);
        var hueco = o.lado === "venta" ? d.a < o.stop : d.a > o.stop;
        if (o.tipo === "stop") return { ejecutada: true, i: i, precio: tp, activada: i, motivo: hueco ? "El precio abrió con un hueco más allá de tu stop: se vendió (o compró) al primer precio disponible, peor que el stop." : "Se tocó el stop y se convirtió en orden a mercado." };
        var ok = o.lado === "venta" ? tp >= o.precio : tp <= o.precio;
        if (ok) return { ejecutada: true, i: i, precio: tp, activada: i, motivo: "Se activó el stop y el precio estaba dentro de tu límite." };
        for (var j = i + 1; j < tray.length; j++) {
          var e = tray[j];
          if (o.lado === "venta" && e.m >= o.precio) return { ejecutada: true, i: j, precio: Math.max(e.a, o.precio), activada: i, motivo: "Se activó el stop; tu límite se alcanzó después." };
          if (o.lado === "compra" && e.b <= o.precio) return { ejecutada: true, i: j, precio: Math.min(e.a, o.precio), activada: i, motivo: "Se activó el stop; tu límite se alcanzó después." };
        }
        return { ejecutada: false, activada: i, motivo: "El stop se activó, pero el precio nunca volvió a tu límite: la orden quedó sin ejecutar y la posición sigue abierta." };
      }
    }
    return { ejecutada: false, motivo: "El precio nunca llegó a tu nivel: la orden no se ejecutó." };
  }

  // ---------- Diversificación: muchos escenarios ----------
  // k empresas igual ponderadas; cada una = factor de mercado + riesgo propio; anios; n escenarios.
  function diversificacion(k, anios, n, semilla, op) {
    op = op || {}; var r = rng(semilla || 7), muM = op.muM == null ? 0.07 : op.muM, sM = op.sM == null ? 0.16 : op.sM, sI = op.sI == null ? 0.30 : op.sI, quiebra = op.quiebra == null ? 0.01 : op.quiebra;
    var res = [];
    for (var s = 0; s < n; s++) {
      var vals = []; for (var j = 0; j < k; j++) vals.push(1);
      for (var t = 0; t < anios; t++) {
        var fm = muM - sM * sM / 2 + sM * normal(r);
        for (j = 0; j < k; j++) {
          if (vals[j] === 0) continue;
          if (r() < quiebra) { vals[j] = 0; continue; }
          vals[j] *= Math.exp(fm - sI * sI / 2 + sI * normal(r));
        }
      }
      res.push(vals.reduce(function (a, b) { return a + b; }, 0) / k);
    }
    res.sort(function (a, b) { return a - b; });
    function q(p) { return res[Math.min(res.length - 1, Math.floor(p * res.length))]; }
    var perd50 = res.filter(function (x) { return x < 0.5; }).length / n, perd = res.filter(function (x) { return x < 1; }).length / n;
    return { p5: q(0.05), p25: q(0.25), mediana: q(0.5), p75: q(0.75), p95: q(0.95), probPerder: perd, probPerderMitad: perd50, valores: res };
  }

  // ---------- Simulador de 12 meses ----------
  var NOTICIAS = [
    { t: "Sube el precio de la plata y el cobre.", e: { MINAS: 0.12 } },
    { t: "Una aerolínea competidora quiebra y Colibrí gana pasajeros.", e: { AEROX: 0.15 } },
    { t: "El combustible para aviones sube 30 %.", e: { AEROX: -0.18 } },
    { t: "El banco central sube su tasa de interés 0.5 puntos.", e: { BANCA: 0.04, FIBRA0: -0.05, VOLTA: -0.08, NUBE: -0.06, mercado: -0.02 } },
    { t: "El banco central baja su tasa de interés 0.5 puntos.", e: { FIBRA0: 0.05, VOLTA: 0.07, NUBE: 0.06, mercado: 0.02 } },
    { t: "NubeSoft reporta ventas 40 % arriba de lo esperado.", e: { NUBE: 0.2 } },
    { t: "NubeSoft pierde a su cliente más grande.", e: { NUBE: -0.22 } },
    { t: "Volta Energía no consigue refinanciar su deuda a tiempo.", e: { VOLTA: -0.3 } },
    { t: "El gobierno anuncia estímulos a la energía solar.", e: { VOLTA: 0.18 } },
    { t: "Temporada navideña récord en tiendas de ropa.", e: { MODAS: 0.1 } },
    { t: "Una ola de calor dispara la venta de agua embotellada.", e: { AGUAS: 0.06 } },
    { t: "Cementos Altiplano gana un contrato de infraestructura.", e: { CEMEX0: 0.14 } },
    { t: "Se frena la construcción de vivienda.", e: { CEMEX0: -0.12 } },
    { t: "Llegan nuevas fábricas exportadoras al norte del país.", e: { FIBRA0: 0.08, CEMEX0: 0.04 } },
    { t: "Telecom Conecta recibe una multa del regulador.", e: { TELMX0: -0.09 } },
    { t: "Nerviosismo mundial: las bolsas caen en todo el mundo.", e: { mercado: -0.09 } },
    { t: "Buenas cifras de empleo: optimismo en los mercados.", e: { mercado: 0.05 } },
    { t: "Farmacias Salud Total abre 200 sucursales.", e: { FARMA: 0.07 } },
    { t: "Escándalo contable en Moda Rápida Norte: renuncia el director de finanzas.", e: { MODAS: -0.28 } },
    { t: "Tortas del Bajío sube su dividendo 15 %.", e: { TORTA: 0.05 } },
    { t: "Rumor en redes: «Aerolíneas Colibrí va a triplicar su valor». No hay ninguna noticia oficial.", e: {} },
    { t: "Un influencer recomienda comprar Minera Sierra Plata «antes de que sea tarde».", e: { MINAS: 0.03 } }
  ];
  function activosS10() {
    return BOLSA.empresas.map(function (e) { return { id: e.id, nombre: e.nombre, precio: e.precio, vol: e.vol, mu: e.mu, div: e.div }; })
      .concat(BOLSA.activosExtra.map(function (e) { return { id: e.id, nombre: e.nombre, precio: e.precio, vol: e.vol, mu: e.mu, div: e.div }; }));
  }
  function nuevaPartida(semilla) {
    var r = rng(semilla), act = activosS10(), meses = [], precios = {};
    act.forEach(function (a) { precios[a.id] = a.precio; });
    var hist = [JSON.parse(JSON.stringify(precios))], noticias = [];
    for (var m = 0; m < 12; m++) {
      var nt = NOTICIAS[Math.floor(r() * NOTICIAS.length)], fm = 0.006 + 0.04 * normal(r) + (nt.e.mercado || 0);
      var nuevo = {}, sumaEtf = 0, nEmp = 0;
      act.forEach(function (a) {
        if (a.id === "CETES") { nuevo[a.id] = 10; return; }
        if (a.id === "ETFBE") return;
        var idio = a.vol / Math.sqrt(12) * 0.8 * normal(r), cambio = fm * (0.6 + a.vol) + a.mu / 12 * 0.3 + idio + (nt.e[a.id] || 0);
        nuevo[a.id] = r2(Math.max(0.5, precios[a.id] * (1 + cambio)));
        sumaEtf += nuevo[a.id] / precios[a.id] - 1; nEmp++;
      });
      nuevo.ETFBE = r2(precios.ETFBE * (1 + sumaEtf / nEmp));
      precios = nuevo; hist.push(JSON.parse(JSON.stringify(precios))); noticias.push(nt.t);
    }
    return { semilla: semilla, mes: 0, efectivo: 100000, pos: {}, costo: {}, hist: hist, noticias: noticias, ops: [], comisiones: 0, dividendos: 0, gananciaRealizada: 0, cetes: 0 };
  }
  var COM = 0.0025, IVA = 0.16;
  function operar(P, id, lado, cant) {
    cant = Math.floor(cant); if (!(cant > 0)) return { error: "Escribe una cantidad entera mayor que cero." };
    if (P.mes >= 12) return { error: "La partida terminó." };
    var precio = P.hist[P.mes][id], monto = precio * cant, com = monto * COM * (1 + IVA);
    if (lado === "compra") {
      if (monto + com > P.efectivo + 1e-9) return { error: "No te alcanza el efectivo (incluida la comisión)." };
      P.efectivo -= monto + com; P.costo[id] = (P.costo[id] || 0) + monto + com; P.pos[id] = (P.pos[id] || 0) + cant;
    } else {
      if ((P.pos[id] || 0) < cant) return { error: "No tienes tantas acciones para vender." };
      var costoProm = P.costo[id] / P.pos[id], base = costoProm * cant;
      P.efectivo += monto - com; P.gananciaRealizada += monto - com - base;
      P.pos[id] -= cant; P.costo[id] -= base; if (P.pos[id] === 0) { delete P.pos[id]; delete P.costo[id]; }
    }
    P.comisiones += com; P.ops.push({ mes: P.mes, id: id, lado: lado, cant: cant, precio: precio, com: r2(com) });
    return { ok: true, precio: precio, comision: com };
  }
  function avanzar(P) {
    if (P.mes >= 12) return P;
    // Intereses del efectivo marcado como CETES no se modela por separado: CETES es un activo de precio fijo 10 que paga interés mensual.
    var cet = P.pos.CETES || 0; if (cet) { var int = cet * 10 * 0.07 / 12; P.efectivo += int; P.dividendos += int; }
    P.mes++;
    if (P.mes % 3 === 0) {
      activosS10().forEach(function (a) { if (a.div && P.pos[a.id]) { var d = a.div / 4 * P.pos[a.id]; P.efectivo += d; P.dividendos += d; } });
    }
    return P;
  }
  function valor(P, mes) { mes = mes == null ? P.mes : mes; var v = P.efectivo; for (var id in P.pos) v += P.pos[id] * P.hist[mes][id]; return v; }
  function resumenFinal(P) {
    var v = valor(P, 12), isr = Math.max(0, P.gananciaRealizada) * 0.10, etf = P.hist[12].ETFBE / P.hist[0].ETFBE - 1;
    return { valor: v, rendimiento: (v / 100000 - 1) * 100, comisiones: P.comisiones, dividendos: P.dividendos, isrEstimado: isr, etf: etf * 100, operaciones: P.ops.length };
  }

  window.BolsaEscuela = { rng: rng, normal: normal, serie: serie, Libro: Libro, evaluarOrden: evaluarOrden, diversificacion: diversificacion,
    nuevaPartida: nuevaPartida, operar: operar, avanzar: avanzar, valor: valor, resumenFinal: resumenFinal, NOTICIAS: NOTICIAS, activos: activosS10 };
})();
