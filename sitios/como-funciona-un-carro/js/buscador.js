// Buscador en memoria: sin acentos, sin palabras vacías, sinónimos regionales, prefijos y tolerancia a un error.
(function () {
  var VACIAS = "a al ante con de del desde el en entre es la las lo los o para por que se sin su sus un una unos unas y como cual cuando donde mi mis tu tus me te le les ya muy mas pero si no hay ser esta este esto eso esa".split(" ");
  var SINONIMOS = [
    ["carro","coche","auto","automovil","vehiculo"], ["llanta","neumatico","goma","cubierta"], ["rin","aro","llanta de aleacion"],
    ["cofre","capo","capot"], ["cajuela","maletero","baul","portaequipaje"], ["balata","balatas","pastilla","pastillas","zapata"],
    ["clutch","embrague","cloch"], ["mofle","silenciador","escape"], ["banda","correa"], ["marcha","arranque","motor de arranque","burro de arranque"],
    ["afinacion","puesta a punto","tune up"], ["refaccion","refacciones","repuesto","repuestos","pieza"], ["ponchadura","pinchazo","ponchada","pinchada"],
    ["gato","crique","gata"], ["torre","torres","burro","burros","caballete","caballetes"], ["defensa","parachoques","paragolpes","bumper"],
    ["volante","timon"], ["parabrisas","luna"], ["salpicadera","guardabarros","tapabarro"], ["bujia","bujias"], ["bayoneta","varilla","medidor de aceite"],
    ["anticongelante","refrigerante"], ["acumulador","bateria"], ["foco","bombilla","ampolleta","lampara"], ["camioneta","pickup","troca","picop"],
    ["estandar","manual","mecanica"], ["automatica","automatico"], ["cigueñal","ciguenal"], ["culata","cabeza"], ["carter","carter de aceite"],
    ["empaque","junta"], ["mangueras","manguera"], ["amortiguador","amortiguadores","shock"], ["muelle","ballesta","hojas"],
    ["rotula","rotulas"], ["homocinetica","junta homocinetica","flecha"], ["cardan","eje cardan","flecha cardan"], ["testigo","luz del tablero","indicador"],
    ["check engine","luz de motor","testigo de motor"], ["ecu","computadora","centralita","pcm","ecm"], ["torque","par","par motor"],
    ["kilometraje","odometro","millaje"], ["verificacion","itv","rtv","rto","revision tecnica"], ["tenencia","impuesto vehicular","patente"],
    ["sobrecalentamiento","se calienta","calentamiento"], ["humo","humea"], ["ruido","suena","sonido"], ["vibra","vibracion","tiembla"],
    ["diesel","gasoil","gasoleo"], ["gasolina","nafta","bencina"], ["alternador","dinamo"], ["catalizador","convertidor catalitico"]
  ];
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ñ/g, "n").replace(/[^a-z0-9]+/g, " ").trim(); }
  function tokens(s) { return norm(s).split(" ").filter(function (w) { return w && VACIAS.indexOf(w) < 0; }); }
  var mapaSin = {};
  SINONIMOS.forEach(function (g) { var gn = g.map(norm); gn.forEach(function (w) { mapaSin[w] = gn; }); });
  function expandir(q) {
    var n = norm(q), extra = [];
    Object.keys(mapaSin).forEach(function (w) { if (w.indexOf(" ") > 0 && (" " + n + " ").indexOf(" " + w + " ") >= 0) extra = extra.concat(mapaSin[w]); });
    var ts = tokens(q);
    return ts.map(function (t) { var s = (mapaSin[t] || [t]).concat(extra); return s.filter(function (x, i) { return s.indexOf(x) === i; }); });
  }
  function dist1(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, dif = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++dif > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return dif + (a.length - i) + (b.length - j) <= 1;
  }
  var indice = [];
  function agregar(doc) {
    doc._t = norm(doc.titulo); doc._tt = tokens(doc.titulo);
    doc._c = tokens((doc.clave || "") + " " + (doc.desc || ""));
    doc._x = tokens(doc.texto || "");
    doc._xs = {}; doc._x.forEach(function (w) { doc._xs[w] = 1; });
    indice.push(doc);
  }
  function puntuarTermino(doc, variantes) {
    var mejor = 0;
    variantes.forEach(function (v) {
      var vs = v.split(" ");
      if (vs.length > 1) { if (doc._t.indexOf(v) >= 0) mejor = Math.max(mejor, 12); else if ((" " + doc._x.join(" ") + " ").indexOf(" " + v + " ") >= 0) mejor = Math.max(mejor, 3); return; }
      doc._tt.forEach(function (w) {
        if (w === v) mejor = Math.max(mejor, 10);
        else if (v.length >= 3 && w.indexOf(v) === 0) mejor = Math.max(mejor, 7);
        else if (v.length >= 5 && dist1(w, v)) mejor = Math.max(mejor, 5);
      });
      doc._c.forEach(function (w) {
        if (w === v) mejor = Math.max(mejor, 6);
        else if (v.length >= 3 && w.indexOf(v) === 0) mejor = Math.max(mejor, 4);
      });
      if (doc._xs[v]) mejor = Math.max(mejor, 2);
      else if (v.length >= 4) { for (var k in doc._xs) { if (k.indexOf(v) === 0) { mejor = Math.max(mejor, 1.5); break; } } }
      if (!mejor && v.length >= 6) { for (var k2 in doc._xs) { if (dist1(k2, v)) { mejor = Math.max(mejor, 1); break; } } }
    });
    return mejor;
  }
  function buscar(q, tipo, max) {
    var grupos = expandir(q); if (!grupos.length) return [];
    var res = [];
    indice.forEach(function (doc) {
      if (tipo && doc.tipo !== tipo) return;
      var total = 0, encontrados = 0;
      grupos.forEach(function (g) { var p = puntuarTermino(doc, g); if (p > 0) encontrados++; total += p; });
      if (!encontrados) return;
      if (encontrados < grupos.length) total *= encontrados / grupos.length * 0.6;
      total *= doc.peso || 1;
      if (doc._t === norm(q)) total += 15;
      res.push({ doc: doc, p: total });
    });
    res.sort(function (a, b) { return b.p - a.p; });
    return res.slice(0, max || 60).map(function (r) { return r.doc; });
  }
  // Respuesta rápida: código OBD, testigo o término del glosario.
  function respuesta(q) {
    var n = norm(q), m = n.replace(/\s/g, "").toUpperCase();
    if (/^[PBCU][0-9]{4}$/.test(m) && window.OBD) {
      var c = window.OBD.filter(function (o) { return o.c === m; })[0];
      if (c) return { titulo: c.c + ": " + c.t, texto: c.d + " Urgencia: " + c.u + ".", href: "#/obd/" + c.c };
      return { titulo: m, texto: "Este código no está en las 60 fichas del curso. Revisa la lección 6.7 para interpretar su estructura.", href: "#/leccion/6.7" };
    }
    if (window.GLOSARIO) {
      var gs = expandir(q).reduce(function (a, b) { return a.concat(b); }, []);
      var g = window.GLOSARIO.filter(function (x) { var t = norm(x.t); return t === n || gs.indexOf(t) >= 0 || (x.s || []).map(norm).indexOf(n) >= 0; })[0];
      if (g) return { titulo: g.t, texto: g.d, href: "#/glosario/" + encodeURIComponent(norm(g.t).replace(/ /g, "-")) };
    }
    if (window.TESTIGOS) {
      var t = window.TESTIGOS.filter(function (x) { return norm(x.t) === n || norm(x.t).indexOf(n) === 0 && n.length > 5; })[0];
      if (t) return { titulo: t.t, texto: t.d, href: "#/testigos/" + t.id };
    }
    return null;
  }
  window.Buscador = { norm: norm, tokens: tokens, agregar: agregar, buscar: buscar, respuesta: respuesta, indice: function () { return indice; }, vaciar: function () { indice = []; } };
})();
