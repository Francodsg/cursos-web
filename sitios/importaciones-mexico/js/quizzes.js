// Quizzes: opción múltiple, verdadero/falso, numéricas y ordenar pasos. Mini-quiz por lección,
// quiz de módulo al azar, exámenes de nivel (con preguntas de cálculo generadas) y examen final.
(function () {
  "use strict";
  var F = window.FORMATO;
  function azar(semilla) { var s = semilla || Math.floor(Math.random() * 1e9); return function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }
  function mezclar(a, r) { a = a.slice(); r = r || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function numero(s) { if (typeof s === "number") return s; s = String(s).trim().replace(/\s/g, "").replace(/\$/g, ""); if (/,\d{1,2}$/.test(s) && s.indexOf(".") < 0) s = s.replace(",", "."); s = s.replace(/,/g, ""); return parseFloat(s); }
  function fmt(n) { return Number(n).toLocaleString("es-MX", { maximumFractionDigits: 2 }); }

  function bancoModulo(id) {
    var m = window.CURSO.modulo(id), b = [];
    m.lecciones.forEach(function (l) { var d = F.leccion(l.id); if (d && d.quiz) d.quiz.forEach(function (p) { b.push(Object.assign({ origen: l.id }, p)); }); });
    var ex = window.EXTRAS_QUIZ && window.EXTRAS_QUIZ["M" + id];
    if (ex) F.preguntas(ex).forEach(function (p) { b.push(Object.assign({ origen: "M" + id }, p)); });
    return b;
  }
  // Preguntas de cálculo generadas con valores al azar (examen del Nivel 2 y final).
  function generadas(n, r) {
    var K = window.CALC, out = [];
    for (var i = 0; i < n; i++) {
      var tipo = i % 4, tc = +(17 + r() * 3).toFixed(2), merc = Math.round(5 + r() * 95) * 100, flete = Math.round(3 + r() * 20) * 100;
      if (tipo === 0) { var va = K.valorAduana({ mercancia: merc, flete: flete, seguro: 0, tc: tc }).mxn;
        out.push({ tipo: "n", q: "Una factura FOB de " + fmt(merc) + " USD paga " + fmt(flete) + " USD de flete hasta el puerto mexicano (sin seguro). Con un tipo de cambio de " + tc + ", ¿cuál es el valor en aduana en pesos?", resp: va, tol: 0.5, unidad: "MXN", exp: "Valor en aduana = (mercancía + flete) × tipo de cambio = " + fmt(merc + flete) + " × " + tc + " = $" + fmt(va) + ".", origen: "generada" }); }
      if (tipo === 1) { var v = Math.round(100 + r() * 900) * 1000;
        out.push({ tipo: "n", q: "El valor en aduana de una mercancía sin trato preferencial es de $" + fmt(v) + ". ¿Cuánto es el DTA a 8 al millar?", resp: K.dta(v, { millar: 8 }), tol: 0.5, unidad: "MXN", exp: "DTA = " + fmt(v) + " × 8 / 1,000 = $" + fmt(K.dta(v, { millar: 8 })) + ".", origen: "generada" }); }
      if (tipo === 2) { var v2 = Math.round(100 + r() * 900) * 1000, t = [5, 10, 15, 20, 25, 35][Math.floor(r() * 6)], ig = K.igi(v2, { tasa: t }), d2 = K.dta(v2, { millar: 8 }), iv = K.r2((v2 + ig + d2) * 0.16);
        out.push({ tipo: "n", q: "Valor en aduana $" + fmt(v2) + ", IGI de " + t + " % y DTA de 8 al millar. ¿Cuánto IVA (16 %) se paga en la importación?", resp: iv, tol: 0.5, unidad: "MXN", exp: "IGI = $" + fmt(ig) + "; DTA = $" + fmt(d2) + "; base del IVA = $" + fmt(v2 + ig + d2) + "; IVA = 16 % = $" + fmt(iv) + ".", origen: "generada" }); }
      if (tipo === 3) { var l = Math.round(30 + r() * 50), a = Math.round(20 + r() * 40), h = Math.round(20 + r() * 40), pv = K.pesoVolumetrico(l, a, h, 6000);
        out.push({ tipo: "n", q: "Una caja mide " + l + " × " + a + " × " + h + " cm. ¿Cuál es su peso volumétrico aéreo (factor 6,000)?", resp: pv, tol: 1, unidad: "kg", exp: "Peso volumétrico = " + l + " × " + a + " × " + h + " / 6,000 = " + fmt(pv) + " kg.", origen: "generada" }); }
    }
    return out;
  }
  function bancoNivel(n) {
    var b = [];
    window.CURSO.modulos.forEach(function (m) { if (m.nivel === n || (n === "final" && m.nivel > 0)) b = b.concat(bancoModulo(m.id)); });
    var ex = window.EXTRAS_QUIZ && window.EXTRAS_QUIZ[n === "final" ? "final" : "N" + n];
    if (ex) F.preguntas(ex).forEach(function (p) { b.push(Object.assign({ origen: "examen" }, p)); });
    return b;
  }
  // Selecciona preguntas repartidas por módulo.
  function seleccionar(banco, n, r) {
    var por = {}; banco.forEach(function (p) { var k = String(p.origen).split(".")[0]; (por[k] = por[k] || []).push(p); });
    var claves = mezclar(Object.keys(por), r), sel = [], i = 0;
    Object.keys(por).forEach(function (k) { por[k] = mezclar(por[k], r); });
    while (sel.length < n && claves.some(function (k) { return por[k].length; })) { var k = claves[i % claves.length]; if (por[k].length) sel.push(por[k].shift()); i++; }
    return mezclar(sel, r);
  }

  function opcionesHTML(p, i, r) {
    if (p.tipo === "n") return '<label class="opcion"><span>Respuesta' + (p.unidad ? " (" + p.unidad + ")" : "") + ':</span> <input type="text" inputmode="decimal" name="p' + i + '" aria-label="Respuesta numérica"></label>';
    if (p.tipo === "o") {
      var orden = mezclar(p.pasos.map(function (s, k) { return k; }), r);
      if (orden.every(function (v, k) { return v === k; }) && orden.length > 1) orden.reverse();
      return '<ol class="orden" data-p="' + i + '">' + orden.map(function (k) { return '<li data-k="' + k + '"><span>' + F.enLinea(p.pasos[k]) + '</span><button type="button" class="iconbtn" data-mover="-1" aria-label="Subir">↑</button><button type="button" class="iconbtn" data-mover="1" aria-label="Bajar">↓</button></li>'; }).join("") + "</ol>";
    }
    var idx = p.op.map(function (_, k) { return k; });
    if (!p.vf) idx = mezclar(idx, r);
    return idx.map(function (k) { return '<label class="opcion" data-k="' + k + '"><input type="radio" name="p' + i + '" value="' + k + '"> <span>' + F.enLinea(p.op[k]) + "</span></label>"; }).join("");
  }

  // Dibuja un quiz. opts: { id, titulo, aprobar, alTerminar(pct), instrucciones }
  function render(cont, preguntas, opts) {
    opts = opts || {}; var r = azar();
    var h = '<form class="quiz" novalidate>' + (opts.instrucciones ? '<p class="estimado">' + opts.instrucciones + "</p>" : "");
    preguntas.forEach(function (p, i) {
      h += '<fieldset class="pregunta" data-i="' + i + '" style="border:0;padding:0;margin:0 0 14px"><legend style="padding:0"><p>' + (i + 1) + ". " + F.enLinea(p.q) + "</p></legend>" + opcionesHTML(p, i, r) + '<div class="retro" hidden aria-live="polite"></div></fieldset>';
    });
    h += '<div class="btns"><button type="submit" class="btn">Calificar</button><button type="button" class="btn sec" data-reintentar hidden>Intentar de nuevo</button></div><div class="resultado" hidden aria-live="polite"></div></form>';
    cont.innerHTML = h;
    var form = cont.querySelector("form");
    form.addEventListener("click", function (e) {
      var b = e.target.closest("[data-mover]"); if (!b) return;
      var li = b.closest("li"), d = +b.getAttribute("data-mover");
      if (d < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling);
      if (d > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li);
    });
    form.querySelector("[data-reintentar]").addEventListener("click", function () { render(cont, opts.nuevas ? opts.nuevas() : preguntas, opts); });
    form.addEventListener("submit", function (e) {
      e.preventDefault(); var bien = 0;
      preguntas.forEach(function (p, i) {
        var fs = form.querySelector('[data-i="' + i + '"]'), ok = false, retro = fs.querySelector(".retro");
        if (p.tipo === "n") { var v = numero(fs.querySelector("input").value); ok = isFinite(v) && Math.abs(v - p.resp) <= Math.abs(p.resp) * (p.tol / 100) + 0.011; }
        else if (p.tipo === "o") { var ks = [].map.call(fs.querySelectorAll("li"), function (li) { return +li.getAttribute("data-k"); }); ok = ks.every(function (k, j) { return k === j; }); }
        else {
          var sel = fs.querySelector("input:checked"); ok = !!sel && +sel.value === p.ok;
          [].forEach.call(fs.querySelectorAll(".opcion"), function (o) { var k = +o.getAttribute("data-k"); o.classList.remove("correcta", "incorrecta"); if (k === p.ok) o.classList.add("correcta"); else if (sel && +sel.value === k) o.classList.add("incorrecta"); });
        }
        if (ok) bien++;
        var solucion = p.tipo === "n" ? " Respuesta: " + fmt(p.resp) + (p.unidad ? " " + p.unidad : "") + "." : p.tipo === "o" ? " Orden correcto: " + p.pasos.map(function (s, j) { return (j + 1) + ") " + s; }).join(" · ") + "." : "";
        retro.hidden = false; retro.className = "retro " + (ok ? "ok" : "mal");
        retro.innerHTML = (ok ? "✔ Correcto. " : "✘ Incorrecto." + solucion + " ") + F.enLinea(p.exp || "") + (p.origen && /^\d+\.\d+$/.test(p.origen) ? ' <a href="#/l/' + p.origen + '">Repasar la lección ' + p.origen + "</a>" : "");
      });
      var pct = Math.round(bien * 100 / preguntas.length), res = form.querySelector(".resultado");
      res.hidden = false;
      res.innerHTML = "<b>" + bien + " de " + preguntas.length + " (" + pct + " %)</b>" + (opts.aprobar ? (pct >= opts.aprobar ? " · ✔ Aprobado (mínimo " + opts.aprobar + " %)." : " · Necesitas " + opts.aprobar + " % para aprobar. Repasa y vuelve a intentarlo.") : "");
      form.querySelector("[data-reintentar]").hidden = false;
      if (opts.id) window.PROGRESO.registrarQuiz(opts.id, pct);
      if (opts.alTerminar) opts.alTerminar(pct);
    });
  }

  window.QUIZ = { render: render, bancoModulo: bancoModulo, bancoNivel: bancoNivel, seleccionar: seleccionar, generadas: generadas, mezclar: mezclar, azar: azar, numero: numero };
})();
