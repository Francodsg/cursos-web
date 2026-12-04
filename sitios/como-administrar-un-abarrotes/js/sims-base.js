// Base común de las simulaciones: registro window.SIMS, utilidades de interfaz y control de animaciones.
// Cada archivo js/sim-*.js agrega sus simulaciones con SIMS.S1 = function (contenedor) { ... }.
(function () {
  "use strict";
  var timers = [];
  var SIMS = {
    _parar: function () { timers.forEach(function (t) { if (t.tipo === "i") clearInterval(t.id); else clearTimeout(t.id); }); timers = []; }
  };
  var U = {
    esc: function (s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); },
    el: function (tag, at, html) { var e = document.createElement(tag); Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); }); if (html !== undefined) e.innerHTML = html; return e; },
    cada: function (fn, ms) { var id = setInterval(fn, ms); timers.push({ tipo: "i", id: id }); return id; },
    luego: function (fn, ms) { var id = setTimeout(fn, ms); timers.push({ tipo: "t", id: id }); return id; },
    parar: function (id) { clearInterval(id); clearTimeout(id); },
    // Control deslizante con etiqueta y valor visible
    rango: function (cont, id, etq, min, max, paso, val, fmtv, alCambiar) {
      var d = U.el("div", { "class": "campo" });
      d.innerHTML = '<label for="' + id + '">' + etq + ': <output id="' + id + '-o"></output></label><input id="' + id + '" type="range" min="' + min + '" max="' + max + '" step="' + paso + '" value="' + val + '">';
      cont.appendChild(d);
      var inp = d.querySelector("input"), o = d.querySelector("output");
      function act() { o.textContent = fmtv ? fmtv(+inp.value) : inp.value; if (alCambiar) alCambiar(+inp.value); }
      inp.addEventListener("input", act); o.textContent = fmtv ? fmtv(+inp.value) : inp.value;
      return { input: inp, valor: function () { return +inp.value; }, poner: function (v) { inp.value = v; act(); } };
    },
    seleccion: function (cont, id, etq, opciones, val, alCambiar) {
      var d = U.el("div", { "class": "campo" });
      d.innerHTML = '<label for="' + id + '">' + etq + '</label><select id="' + id + '">' + opciones.map(function (o) { return '<option value="' + U.esc(o[0]) + '"' + (o[0] === val ? " selected" : "") + ">" + U.esc(o[1]) + "</option>"; }).join("") + "</select>";
      cont.appendChild(d); var s = d.querySelector("select"); if (alCambiar) s.addEventListener("change", function () { alCambiar(s.value); });
      return s;
    },
    boton: function (cont, txt, fn, sec) { var b = U.el("button", { type: "button", "class": "btn" + (sec ? " sec" : "") }, txt); b.addEventListener("click", fn); cont.appendChild(b); return b; },
    lectura: function (cont) { var p = U.el("div", { "class": "sim-lectura", "aria-live": "polite" }); cont.appendChild(p); return p; },
    svg: function (vb, etq) { return '<svg class="sim-lienzo" viewBox="' + vb + '" role="img" aria-label="' + U.esc(etq) + '">'; },
    fmt: function (n, d) { return window.NUM.fmt(n, d); },
    azar: function (a, b) { return a + Math.random() * (b - a); },
    // Camino más corto (BFS) en un grafo de nodos con enlaces activos
    camino: function (nodos, enlaces, a, b) {
      var ady = {}; nodos.forEach(function (n) { ady[n.id] = []; });
      enlaces.forEach(function (e) { if (!e.roto) { ady[e.a].push(e.b); ady[e.b].push(e.a); } });
      var prev = {}, cola = [a], vis = {}; vis[a] = 1;
      while (cola.length) { var x = cola.shift(); if (x === b) break; ady[x].forEach(function (y) { if (!vis[y]) { vis[y] = 1; prev[y] = x; cola.push(y); } }); }
      if (!vis[b]) return null;
      var r = [b]; while (r[0] !== a) r.unshift(prev[r[0]]); return r;
    }
  };
  SIMS._U = U;
  window.SIMS = SIMS;
})();
