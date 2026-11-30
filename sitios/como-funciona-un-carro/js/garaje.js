// «Mi garaje»: tus carros, bitácora de servicios y próximos mantenimientos. Se guarda en el navegador.
(function () {
  var CLAVE = "carro-garaje-v1", memoria = null;
  // Intervalos de referencia (km y meses) para uso normal y severo. Siempre manda el manual de tu carro.
  window.PLAN_MANT = [
    { id:"aceite", t:"Aceite y filtro de aceite", km:[10000, 5000], meses:[12, 6], lec:"18.4" },
    { id:"aire", t:"Filtro de aire del motor", km:[20000, 10000], meses:[24, 12], lec:"18.5" },
    { id:"cabina", t:"Filtro de cabina", km:[15000, 10000], meses:[12, 12], lec:"18.5" },
    { id:"rotacion", t:"Rotación de llantas", km:[10000, 8000], meses:[12, 6], lec:"13.6" },
    { id:"alineacion", t:"Revisión de alineación y balanceo", km:[20000, 10000], meses:[12, 12], lec:"13.7" },
    { id:"frenos", t:"Revisión de frenos (pastillas y discos)", km:[20000, 10000], meses:[12, 6], lec:"11.8" },
    { id:"liqfrenos", t:"Cambio de líquido de frenos", km:[40000, 30000], meses:[24, 24], lec:"11.5" },
    { id:"refrigerante", t:"Cambio de refrigerante", km:[60000, 40000], meses:[48, 36], lec:"7.5" },
    { id:"bujias", t:"Bujías (convencionales; las de iridio duran más)", km:[40000, 30000], meses:[48, 36], lec:"18.9" },
    { id:"atf", t:"Aceite de transmisión automática o CVT", km:[60000, 40000], meses:[48, 36], lec:"10.10" },
    { id:"banda", t:"Banda de tiempo (si tu motor usa banda)", km:[90000, 60000], meses:[72, 60], lec:"3.5" },
    { id:"bateria", t:"Prueba de batería", km:[20000, 15000], meses:[12, 12], lec:"18.8" }
  ];
  function leer() {
    try { var c = window.localStorage.getItem(CLAVE); return c ? JSON.parse(c) : { v:1, carros:[] }; }
    catch (e) { return memoria || { v:1, carros:[] }; }
  }
  var datos = leer(); if (!datos || !Array.isArray(datos.carros)) datos = { v:1, carros:[] };
  function guardar() { try { window.localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (e) { memoria = datos; } }
  function idNuevo() { return "c" + Date.now().toString(36) + Math.floor(Math.random() * 1000); }
  function mesesEntre(a, b) { var x = new Date(a), y = new Date(b); return (y.getFullYear() - x.getFullYear()) * 12 + (y.getMonth() - x.getMonth()); }
  // Calcula el estado de cada servicio. ultimo = {km, fecha} del último servicio de ese tipo o null.
  function proximos(kmActual, severo, ultimos, hoy) {
    var i = severo ? 1 : 0;
    return window.PLAN_MANT.map(function (p) {
      var u = ultimos[p.id] || null, kmProx, faltaKm, faltaMeses = null, estado;
      if (u) { kmProx = u.km + p.km[i]; faltaKm = kmProx - kmActual; if (u.fecha && hoy) faltaMeses = p.meses[i] - mesesEntre(u.fecha, hoy); }
      else { kmProx = Math.ceil((kmActual + 1) / p.km[i]) * p.km[i]; faltaKm = kmProx - kmActual; }
      if (!u) estado = "sin-registro";
      else if (faltaKm <= 0 || (faltaMeses !== null && faltaMeses <= 0)) estado = "vencido";
      else if (faltaKm <= p.km[i] * 0.15 || (faltaMeses !== null && faltaMeses <= 1)) estado = "pronto";
      else estado = "al-dia";
      return { id:p.id, t:p.t, lec:p.lec, kmProx:kmProx, faltaKm:faltaKm, faltaMeses:faltaMeses, intervaloKm:p.km[i], intervaloMeses:p.meses[i], estado:estado };
    });
  }
  window.Garaje = {
    datos: function () { return datos; },
    reemplazar: function (d) { if (d && Array.isArray(d.carros)) { datos = d; guardar(); } },
    carros: function () { return datos.carros; },
    carro: function (id) { return datos.carros.filter(function (c) { return c.id === id; })[0] || null; },
    agregar: function (c) { c.id = idNuevo(); c.servicios = []; datos.carros.push(c); guardar(); return c; },
    actualizar: function (id, campos) { var c = this.carro(id); if (!c) return; Object.keys(campos).forEach(function (k) { c[k] = campos[k]; }); guardar(); },
    borrar: function (id) { datos.carros = datos.carros.filter(function (c) { return c.id !== id; }); guardar(); },
    servicio: function (id, s) { var c = this.carro(id); if (!c) return; s.id = idNuevo(); c.servicios.push(s); if (s.km > (c.km || 0)) c.km = s.km; guardar(); },
    borrarServicio: function (id, sid) { var c = this.carro(id); if (!c) return; c.servicios = c.servicios.filter(function (s) { return s.id !== sid; }); guardar(); },
    ultimos: function (c) {
      var u = {};
      (c.servicios || []).forEach(function (s) { (s.tipos || []).forEach(function (t) { if (!u[t] || s.km > u[t].km) u[t] = { km:s.km, fecha:s.fecha }; }); });
      return u;
    },
    proximos: proximos
  };
})();
