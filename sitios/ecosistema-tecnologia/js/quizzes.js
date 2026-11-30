// Motor de quizzes: opción múltiple, verdadero/falso, numérica, ordenar pasos y señalar en un diagrama.
(function (g) {
  "use strict";
  var T = g.INTERFAZ, E = g.enlinea;

  function barajar(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function elegir(banco, n) { return barajar(banco).slice(0, Math.min(n, banco.length)); }

  function htmlPregunta(q, i) {
    var nombre = "q" + i, h = '<fieldset class="preg" data-i="' + i + '"><legend><span class="num">' + (i + 1) + '.</span> ' + E(q.p) + "</legend>";
    if (q.tipo === "mc" || q.tipo === "vf") {
      var orden = q.tipo === "mc" ? barajar(q.o.map(function (_, k) { return k; })) : [0, 1];
      q._orden = orden;
      h += '<div class="opciones">' + orden.map(function (k) {
        return '<label class="opcion"><input type="radio" name="' + nombre + '" value="' + k + '"> <span>' + E(q.o[k]) + "</span></label>";
      }).join("") + "</div>";
    } else if (q.tipo === "num") {
      h += '<label class="numerica"><span class="sr">' + T.respuesta + '</span><input type="text" inputmode="decimal" name="' + nombre + '" placeholder="' + T.escribeNumero + '"> <span class="unidad">' + E(q.u || "") + "</span></label>";
    } else if (q.tipo === "orden") {
      var o = barajar(q.o.map(function (_, k) { return k; }));
      if (o.every(function (v, k) { return v === k; }) && o.length > 1) o.reverse();
      h += '<ol class="ordenar" data-n="' + nombre + '">' + o.map(function (k) {
        return '<li data-k="' + k + '"><span>' + E(q.o[k]) + '</span><span class="mover"><button type="button" class="arriba" aria-label="' + T.subir + '">↑</button><button type="button" class="abajo" aria-label="' + T.bajar + '">↓</button></span></li>';
      }).join("") + "</ol>";
    } else if (q.tipo === "zona") {
      var d = g.DIAGRAMAS && g.DIAGRAMAS[q.d];
      h += '<div class="zona-diag" data-n="' + nombre + '">' + (d ? d.svg : "") + '</div><p class="zona-sel" aria-live="polite">' + T.tocaZona + "</p>";
    }
    return h + '<div class="retro" hidden></div></fieldset>';
  }

  function respuesta(fs, q) {
    if (q.tipo === "mc" || q.tipo === "vf") { var r = fs.querySelector("input:checked"); return r ? +r.value : null; }
    if (q.tipo === "num") { var v = fs.querySelector("input").value; return v.trim() ? v : null; }
    if (q.tipo === "orden") return [].map.call(fs.querySelectorAll(".ordenar li"), function (li) { return +li.getAttribute("data-k"); });
    if (q.tipo === "zona") return fs.getAttribute("data-zona") || null;
  }
  function correcta(q, r) {
    if (r == null) return false;
    if (q.tipo === "mc" || q.tipo === "vf") return r === q.c;
    if (q.tipo === "num") return g.CALC.dentro(r, q.r, q.tol);
    if (q.tipo === "orden") return r.every(function (v, k) { return v === k; });
    if (q.tipo === "zona") return r === q.z;
  }
  function textoCorrecto(q) {
    if (q.tipo === "mc" || q.tipo === "vf") return q.o[q.c];
    if (q.tipo === "num") return g.CALC.fmt(q.r, 3) + " " + (q.u || "");
    if (q.tipo === "orden") return q.o.join(" → ");
    if (q.tipo === "zona") { var d = g.DIAGRAMAS && g.DIAGRAMAS[q.d]; return (d && d.zonas && d.zonas[q.z]) || q.z; }
  }

  // opts: { titulo, aprobar (porcentaje), tiempo (min), alTerminar(resultado), repetir() }
  function montar(el, preguntas, opts) {
    opts = opts || {};
    var reloj = null;
    el.innerHTML = '<form class="quiz" novalidate>' +
      (opts.tiempo ? '<p class="reloj" aria-live="off">' + T.tiempoRestante + ': <b class="t">' + opts.tiempo + ':00</b></p>' : "") +
      preguntas.map(htmlPregunta).join("") +
      '<div class="quiz-pie"><button type="submit" class="btn primario">' + T.revisar + '</button></div><div class="quiz-res" aria-live="polite"></div></form>';
    var form = el.querySelector("form");

    form.addEventListener("click", function (ev) {
      var b = ev.target.closest("button.arriba, button.abajo");
      if (b) {
        var li = b.closest("li"), ol = li.parentNode;
        if (b.classList.contains("arriba") && li.previousElementSibling) ol.insertBefore(li, li.previousElementSibling);
        if (b.classList.contains("abajo") && li.nextElementSibling) ol.insertBefore(li.nextElementSibling, li);
        b.focus();
        return;
      }
      var z = ev.target.closest("[data-zona]");
      if (z && z.closest(".zona-diag")) {
        var fs = z.closest("fieldset");
        fs.setAttribute("data-zona", z.getAttribute("data-zona"));
        [].forEach.call(fs.querySelectorAll(".zona-diag [data-zona]"), function (x) { x.classList.toggle("elegida", x === z); });
        var d = g.DIAGRAMAS[preguntas[+fs.getAttribute("data-i")].d];
        fs.querySelector(".zona-sel").textContent = T.elegiste + ": " + ((d.zonas && d.zonas[z.getAttribute("data-zona")]) || "");
      }
    });
    form.addEventListener("keydown", function (ev) {
      var z = ev.target.closest && ev.target.closest(".zona-diag [data-zona]");
      if (z && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); z.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
    });

    function terminar() {
      if (reloj) { clearInterval(reloj); reloj = null; }
      var aciertos = 0;
      preguntas.forEach(function (q, i) {
        var fs = form.querySelector('fieldset[data-i="' + i + '"]');
        var r = respuesta(fs, q), ok = correcta(q, r);
        if (ok) aciertos++;
        fs.classList.remove("bien", "mal"); fs.classList.add(ok ? "bien" : "mal");
        var rt = fs.querySelector(".retro"); rt.hidden = false;
        rt.innerHTML = "<p><b>" + (ok ? "✓ " + T.correcto : (r == null ? "○ " + T.sinResponder : "✗ " + T.incorrecto)) + "</b>" +
          (ok ? "" : " " + T.laRespuestaEra + ": <b>" + E(textoCorrecto(q)) + "</b>") + "</p><p>" + E(q.e || "") + "</p>" +
          (q.lec ? '<p><a href="#/l/' + q.lec + '">' + T.repasarLeccion + " " + q.lec + "</a></p>" : "");
        [].forEach.call(fs.querySelectorAll("input,button"), function (x) { x.disabled = true; });
      });
      var pct = Math.round(aciertos / preguntas.length * 100);
      var aprobado = opts.aprobar == null ? true : pct >= opts.aprobar;
      var res = form.querySelector(".quiz-res");
      res.innerHTML = '<div class="resultado ' + (aprobado ? "ok" : "no") + '"><p class="grande">' + aciertos + " / " + preguntas.length + " · " + pct + " %</p>" +
        (opts.aprobar != null ? "<p>" + (aprobado ? T.aprobado : T.noAprobado.replace("{n}", opts.aprobar)) + "</p>" : "") +
        (opts.repetir ? '<button type="button" class="btn repetir">' + T.otraVez + "</button>" : "") + "</div>";
      form.querySelector(".quiz-pie").hidden = true;
      var rb = res.querySelector(".repetir"); if (rb) rb.addEventListener("click", opts.repetir);
      res.scrollIntoView({ block: "nearest" });
      if (opts.alTerminar) opts.alTerminar({ aciertos: aciertos, total: preguntas.length, pct: pct, aprobado: aprobado });
    }
    form.addEventListener("submit", function (ev) { ev.preventDefault(); terminar(); });

    if (opts.tiempo) {
      var fin = Date.now() + opts.tiempo * 60000, t = form.querySelector(".reloj .t");
      reloj = setInterval(function () {
        if (!document.body.contains(form)) { clearInterval(reloj); return; }
        var s = Math.max(0, Math.round((fin - Date.now()) / 1000));
        t.textContent = Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2);
        if (s <= 0) terminar();
      }, 1000);
    }
  }

  g.QUIZ = { montar: montar, barajar: barajar, elegir: elegir, correcta: correcta };
})(window);
