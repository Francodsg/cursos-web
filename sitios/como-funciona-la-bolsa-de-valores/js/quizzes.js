// Motor de preguntas: opción múltiple, verdadero/falso, numérica, ordenar, emparejar, figuras y generadores aleatorios.
(function () {
  function azar(n) { return Math.floor(Math.random() * n); }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = azar(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(x, d) { d = d == null ? 2 : d; var s = Math.abs(x).toFixed(d).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return (x < 0 ? "-" : "") + s.join(d ? "." : ""); }
  function leerNum(s) {
    s = String(s || "").trim().replace(/\s/g, "").replace(/[$%]/g, "");
    if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
    else if (/^-?\d+,\d+$/.test(s)) s = s.replace(",", ".");
    var v = parseFloat(s); return isFinite(v) ? v : NaN;
  }

  // Generadores con valores al azar. Devuelven una pregunta numérica.
  var GEN = {
    rendimiento: function () { var c = 50 + azar(150), v = Math.round(c * (0.8 + Math.random() * 0.7) * 100) / 100, r = (v / c - 1) * 100;
      return { t: "num", p: "Compraste una acción a $" + fmt(c) + " y la vendiste a $" + fmt(v) + ". ¿Cuál fue tu rendimiento en porcentaje (sin dividendos ni comisiones)?", r: r, u: "%", tol: 0.01, e: "Rendimiento = (precio final ÷ precio inicial − 1) × 100 = (" + fmt(v) + " ÷ " + fmt(c) + " − 1) × 100 = " + fmt(r) + " %." }; },
    real: function () { var n = 6 + azar(9), i = 2 + azar(6), r = ((1 + n / 100) / (1 + i / 100) - 1) * 100;
      return { t: "num", p: "Una inversión rindió " + n + " % en un año y la inflación fue de " + i + " %. ¿Cuál fue el rendimiento real (fórmula exacta), en %?", r: r, u: "%", tol: 0.02, e: "Real = (1 + " + n / 100 + ") ÷ (1 + " + i / 100 + ") − 1 = " + fmt(r) + " %. La resta simple (" + (n - i) + " %) es solo una aproximación." }; },
    comision: function () { var m = (5 + azar(46)) * 1000, pct = [0.1, 0.15, 0.25, 0.5][azar(4)], com = m * pct / 100, tot = com * 1.16;
      return { t: "num", p: "Compras $" + fmt(m, 0) + " en acciones con una comisión de " + pct + " % más IVA de 16 %. ¿Cuánto pagas en total de comisión con IVA?", r: tot, u: "$", tol: 0.01, e: "Comisión = " + fmt(m, 0) + " × " + pct + " % = $" + fmt(com) + "; con IVA: " + fmt(com) + " × 1.16 = $" + fmt(tot) + "." }; },
    isr: function () { var c = (10 + azar(40)) * 1000, g = (1 + azar(20)) * 500, imp = g * 0.10;
      return { t: "num", p: "Compraste acciones mexicanas por $" + fmt(c, 0) + " y las vendiste por $" + fmt(c + g, 0) + " (ya restadas las comisiones). Con la tasa del 10 % sobre la ganancia en bolsa usada en el curso, ¿cuánto ISR corresponde?", r: imp, u: "$", tol: 0.01, e: "Ganancia = $" + fmt(g, 0) + "; 10 % = $" + fmt(imp) + ". Verifica la tasa vigente con el SAT." }; },
    per: function () { var upa = 2 + azar(14), per = 8 + azar(20), p = upa * per;
      return { t: "num", p: "Una acción cuesta $" + fmt(p) + " y su utilidad por acción de los últimos 12 meses es $" + fmt(upa) + ". ¿Cuál es su PER?", r: per, u: "veces", tol: 0.01, e: "PER = precio ÷ UPA = " + fmt(p) + " ÷ " + fmt(upa) + " = " + per + " veces." }; },
    valorMercado: function () { var pr = 20 + azar(180), ac = (1 + azar(9)) * 100, vm = pr * ac;
      return { t: "num", p: "Una empresa tiene " + ac + " millones de acciones en circulación y su acción cotiza en $" + pr + ". ¿Cuál es su valor de mercado en millones de pesos?", r: vm, u: "millones", tol: 0.01, e: "Valor de mercado = precio × acciones = " + pr + " × " + ac + " millones = " + fmt(vm, 0) + " millones." }; },
    cete: function () { var t = 5 + azar(8) + [0, 0.25, 0.5, 0.75][azar(4)], d = 28, pr = 10 / (1 + t / 100 * d / 360);
      return { t: "num", p: "Un CETE con valor nominal de $10 y plazo de 28 días tiene un rendimiento anual de " + t + " %. ¿Cuál es su precio aproximado? (precio = 10 ÷ (1 + tasa × 28 ÷ 360))", r: pr, u: "$", tol: 0.001, e: "Precio = 10 ÷ (1 + " + t / 100 + " × 28 ÷ 360) = $" + fmt(pr, 4) + "." }; },
    regla72: function () { var t = [3, 4, 6, 8, 9, 12][azar(6)];
      return { t: "num", p: "Con la regla del 72, ¿en cuántos años se duplica aproximadamente una inversión que rinde " + t + " % anual compuesto?", r: 72 / t, u: "años", tol: 0.01, e: "Años ≈ 72 ÷ " + t + " = " + fmt(72 / t, 1) + "." }; },
    compuesto: function () { var c = (1 + azar(9)) * 1000, t = 5 + azar(8), n = 5 + azar(16), f = c * Math.pow(1 + t / 100, n);
      return { t: "num", p: "Inviertes $" + fmt(c, 0) + " a " + t + " % anual compuesto durante " + n + " años, sin aportar más. ¿Cuánto tendrás al final?", r: f, u: "$", tol: 0.01, e: "Final = " + fmt(c, 0) + " × (1 + " + t / 100 + ")^" + n + " = $" + fmt(f) + "." }; },
    dividendo: function () { var p = 20 + azar(130), d = Math.round(p * (0.01 + Math.random() * 0.06) * 100) / 100, r = d / p * 100;
      return { t: "num", p: "Una acción cuesta $" + p + " y paga $" + fmt(d) + " de dividendos al año. ¿Cuál es su rendimiento por dividendo en %?", r: r, u: "%", tol: 0.01, e: "Rendimiento por dividendo = " + fmt(d) + " ÷ " + p + " × 100 = " + fmt(r) + " %." }; }
  };

  function normalizar(q) {
    if (Array.isArray(q)) {
      var o = q[1];
      var vf = o.length === 2 && o[0] === "Verdadero" && o[1] === "Falso";
      return { t: vf ? "vf" : "om", p: q[0], o: o, c: q[2], e: q[3], fig: q[4] || null };
    }
    if (q.t === "gen") { var g = GEN[q.g](); g.gen = q.g; return g; }
    if (q.t === "vf") return { t: "vf", p: q.p, o: ["Verdadero", "Falso"], c: q.c === true || q.c === 0 ? 0 : 1, e: q.e };
    return Object.assign({}, q);
  }

  function preparar(lista) {
    return lista.map(function (q0) {
      var q = normalizar(q0);
      if (q.t === "om") { var idx = barajar(q.o.map(function (_, i) { return i; })); q.o = idx.map(function (i) { return q.o[i]; }); q.c = idx.indexOf(q.c); }
      if (q.t === "ord") q.mezcla = barajar(q.o.map(function (_, i) { return i; }));
      if (q.t === "par") q.der = barajar(q.o.map(function (x) { return x[1]; }));
      return q;
    });
  }

  function htmlPregunta(q, i, nombre) {
    var h = '<div class="preg" data-i="' + i + '"><p class="enun">' + (i + 1) + ". " + esc(q.p) + "</p>";
    if (q.fig && window.Graficas) h += '<div class="fig-quiz">' + Graficas.figura(q.fig) + "</div>";
    if (q.t === "om" || q.t === "vf") {
      q.o.forEach(function (op, j) { h += '<label class="op"><input type="radio" name="' + nombre + i + '" value="' + j + '"><span>' + esc(op) + "</span></label>"; });
    } else if (q.t === "num") {
      h += '<label>Tu respuesta' + (q.u ? " (" + esc(q.u) + ")" : "") + ': <input type="text" inputmode="decimal" class="numresp" aria-label="Respuesta numérica"></label>';
    } else if (q.t === "ord") {
      h += '<ol class="ord">' + q.mezcla.map(function (k) { return '<li data-k="' + k + '"><span>' + esc(q.o[k]) + '</span><button type="button" class="iconbtn sube-o" aria-label="Subir">↑</button><button type="button" class="iconbtn baja-o" aria-label="Bajar">↓</button></li>'; }).join("") + "</ol>";
    } else if (q.t === "par") {
      q.o.forEach(function (par, j) {
        h += '<div class="par"><span>' + esc(par[0]) + '</span><select aria-label="Pareja de ' + esc(par[0]) + '"><option value="">Elige…</option>' + q.der.map(function (d) { return "<option>" + esc(d) + "</option>"; }).join("") + "</select></div>";
      });
    }
    return h + '<div class="fb" hidden aria-live="polite"></div></div>';
  }

  function calificar(cont, q, i) {
    var el = cont.querySelector('.preg[data-i="' + i + '"]'), ok = false;
    if (q.t === "om" || q.t === "vf") {
      var sel = el.querySelector("input:checked"), v = sel ? +sel.value : -1; ok = v === q.c;
      el.querySelectorAll("label.op").forEach(function (l, j) { l.classList.remove("bien", "mal"); if (j === q.c) l.classList.add("bien"); else if (j === v) l.classList.add("mal"); });
    } else if (q.t === "num") {
      var r = leerNum(el.querySelector(".numresp").value), tol = q.tol == null ? 0.01 : q.tol;
      ok = isFinite(r) && Math.abs(r - q.r) <= Math.max(Math.abs(q.r) * tol, 0.005);
    } else if (q.t === "ord") {
      var ks = [].map.call(el.querySelectorAll(".ord li"), function (li) { return +li.dataset.k; });
      ok = ks.every(function (k, j) { return k === j; });
    } else if (q.t === "par") {
      var ss = el.querySelectorAll("select"); ok = true;
      q.o.forEach(function (par, j) { if (ss[j].value !== par[1]) ok = false; });
    }
    var fb = el.querySelector(".fb"); fb.hidden = false; fb.className = "fb " + (ok ? "bien" : "mal");
    var sol = "";
    if (!ok) {
      if (q.t === "num") sol = " Respuesta: " + fmt(q.r, Math.abs(q.r) < 20 ? 2 : 2) + (q.u ? " " + q.u : "") + ".";
      if (q.t === "ord") sol = " Orden correcto: " + q.o.join(" → ") + ".";
      if (q.t === "par") sol = " Parejas: " + q.o.map(function (p) { return p[0] + " = " + p[1]; }).join("; ") + ".";
    }
    fb.innerHTML = (ok ? "✔ Correcto. " : "✘ Incorrecto." + esc(sol) + " ") + esc(q.e || "") + (q.l ? ' <a href="' + q.l + '">Repasar la lección</a>' : "");
    return ok;
  }

  var contador = 0;
  // Muestra un cuestionario. opciones: {titulo, aprobar (0-100), alTerminar(pct, aciertos, total), boton}
  function mostrar(cont, lista, opciones) {
    opciones = opciones || {};
    var qs = preparar(lista), nombre = "q" + (++contador) + "_";
    cont.innerHTML = '<div class="quiz">' + qs.map(function (q, i) { return htmlPregunta(q, i, nombre); }).join("") +
      '<div class="btns"><button type="button" class="btn comprobar">' + (opciones.boton || "Comprobar respuestas") + '</button></div><div class="resultado" hidden aria-live="polite"></div></div>';
    cont.querySelectorAll(".ord").forEach(function (ol) {
      ol.addEventListener("click", function (ev) {
        var b = ev.target.closest("button"); if (!b) return; var li = b.closest("li");
        if (b.classList.contains("sube-o") && li.previousElementSibling) ol.insertBefore(li, li.previousElementSibling);
        if (b.classList.contains("baja-o") && li.nextElementSibling) ol.insertBefore(li.nextElementSibling, li);
      });
    });
    var btn = cont.querySelector(".comprobar");
    btn.addEventListener("click", function () {
      var a = 0; qs.forEach(function (q, i) { if (calificar(cont, q, i)) a++; });
      var pct = Math.round(a / qs.length * 100), apr = opciones.aprobar == null ? 70 : opciones.aprobar;
      var r = cont.querySelector(".resultado"); r.hidden = false;
      var paso = apr === 0 || pct >= apr;
      r.className = "resultado " + (paso ? "bien" : "mal");
      r.textContent = "Resultado: " + a + " de " + qs.length + " (" + pct + " %). " + (apr === 0 ? "Este cuestionario no se califica." : paso ? "¡Aprobado!" : "Necesitas " + apr + " % para aprobar. Repasa y vuelve a intentarlo.");
      btn.textContent = "Intentar de nuevo"; btn.classList.add("sec");
      btn.onclick = function () { mostrar(cont, lista, opciones); cont.scrollIntoView({ behavior: "smooth", block: "start" }); };
      if (opciones.alTerminar) opciones.alTerminar(pct, a, qs.length);
    }, { once: true });
    return qs;
  }

  window.QZ = { mostrar: mostrar, preparar: preparar, normalizar: normalizar, GEN: GEN, barajar: barajar, leerNum: leerNum, fmt: fmt, esc: esc };
})();
