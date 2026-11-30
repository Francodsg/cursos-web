// Formato ligero de las lecciones: cada lección se escribe como texto con secciones «@nombre».
// Este archivo registra el contenido (C, Q) y lo convierte en datos y en HTML.
// También funciona en Node (pruebas) mediante module.exports.
(function (raiz) {
  "use strict";
  var CONTENIDO = raiz.CONTENIDO || (raiz.CONTENIDO = {});
  var EXTRAS = raiz.EXTRAS_QUIZ || (raiz.EXTRAS_QUIZ = {});

  // Registra el texto de una lección.
  raiz.C = function (id, texto) { CONTENIDO[id] = texto; };
  // Registra preguntas adicionales del quiz de un módulo (o de un examen: "N1", "final").
  raiz.Q = function (id, texto) { EXTRAS[id] = (EXTRAS[id] || "") + "\n" + texto; };

  var LISTAS = { obj: 1, err: 1, res: 1 };

  function secciones(texto) {
    var out = {}, actual = null, buf = [];
    texto.replace(/\r/g, "").split("\n").forEach(function (lin) {
      var m = /^@([a-z]+)\s?(.*)$/.exec(lin);
      if (m) {
        if (actual) out[actual] = buf.join("\n").trim();
        actual = m[1]; buf = [m[2]];
      } else if (actual) buf.push(lin);
    });
    if (actual) out[actual] = buf.join("\n").trim();
    return out;
  }

  function lista(t) {
    return (t || "").split("\n").map(function (s) { return s.replace(/^\s*[-*]\s+/, "").trim(); }).filter(Boolean);
  }

  // Preguntas: «? enunciado» + «* correcta» + «- incorrecta» + «> explicación».
  // «?v enunciado» (verdadero), «?f enunciado» (falso), «?n enunciado | respuesta | tolerancia %»,
  // «?o enunciado» + líneas «~ paso» en el orden correcto.
  function preguntas(t) {
    var res = [], p = null;
    (t || "").replace(/\r/g, "").split("\n").forEach(function (lin) {
      var s = lin.trim(); if (!s) return;
      var m;
      if ((m = /^\?(v|f|n|o)?\s+(.*)$/.exec(s))) {
        if (p) res.push(p);
        var tipo = m[1] || "m", txt = m[2];
        p = { tipo: tipo, q: txt, op: [], ok: 0, exp: "" };
        if (tipo === "v" || tipo === "f") { p.tipo = "m"; p.op = ["Verdadero", "Falso"]; p.ok = tipo === "v" ? 0 : 1; p.vf = true; }
        if (tipo === "n") {
          var partes = txt.split("|");
          p.q = partes[0].trim(); p.resp = parseFloat(partes[1]); p.tol = partes[2] !== undefined ? parseFloat(partes[2]) : 1;
          p.unidad = partes[3] ? partes[3].trim() : "";
        }
        if (tipo === "o") p.pasos = [];
      } else if (p && s[0] === "*" ) { p.ok = p.op.length; p.op.push(s.slice(1).trim()); }
      else if (p && s[0] === "-" ) { p.op.push(s.slice(1).trim()); }
      else if (p && s[0] === "~") { p.pasos.push(s.slice(1).trim()); }
      else if (p && s[0] === ">") { p.exp += (p.exp ? " " : "") + s.slice(1).trim(); }
    });
    if (p) res.push(p);
    return res;
  }

  var cache = {};
  function leccion(id) {
    if (cache[id]) return cache[id];
    var t = CONTENIDO[id]; if (!t) return null;
    var s = secciones(t), l = { id: id };
    Object.keys(s).forEach(function (k) {
      if (LISTAS[k]) l[k] = lista(s[k]);
      else if (k === "quiz") l.quiz = preguntas(s[k]);
      else if (k === "glos") l.glos = s[k].split(";").map(function (x) { return x.trim(); }).filter(Boolean);
      else if (k === "diag" || k === "herr" || k === "verif") l[k] = s[k].split(/[,\s]+/).map(function (x) { return x.trim(); }).filter(Boolean);
      else l[k] = s[k];
    });
    cache[id] = l; return l;
  }

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function enLinea(s) {
    return s
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>")
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\[([^\]]+)\]\((#[^)\s]*)\)/g, '<a href="$2">$1</a>')
      .replace(/\{\{tasa:([a-zA-Z0-9]+)\}\}/g, function (_, k) {
        var T = raiz.TASAS && raiz.TASAS[k];
        return T ? '<span class="tasa" title="Verifica: ' + esc(T.nombre) + '">' + esc(T.texto) + ' ⚠️</span>' : k;
      });
  }

  // Texto enriquecido: «## título», «### subtítulo», listas «- » y «1. », tablas «| a | b |»,
  // «> » recuadro de idea clave, «!! » aviso, «[[D3]]» diagrama incrustado, párrafos por líneas en blanco.
  function html(t) {
    if (!t) return "";
    var lineas = t.replace(/\r/g, "").split("\n"), out = [], i = 0;
    while (i < lineas.length) {
      var s = lineas[i].trim();
      if (!s) { i++; continue; }
      var m;
      if ((m = /^\[\[(D\d+|S\d|C\d+)\]\]$/.exec(s))) { out.push('<div class="incrustado" data-incrustar="' + m[1] + '"></div>'); i++; continue; }
      if (/^### /.test(s)) { out.push("<h4>" + enLinea(s.slice(4)) + "</h4>"); i++; continue; }
      if (/^## /.test(s)) { out.push("<h3>" + enLinea(s.slice(3)) + "</h3>"); i++; continue; }
      if (/^[-*] /.test(s)) {
        var li = [];
        while (i < lineas.length && /^\s*[-*] /.test(lineas[i])) { li.push("<li>" + enLinea(lineas[i].trim().slice(2)) + "</li>"); i++; }
        out.push("<ul>" + li.join("") + "</ul>"); continue;
      }
      if (/^\d+[.)] /.test(s)) {
        var lo = [];
        while (i < lineas.length && /^\s*\d+[.)] /.test(lineas[i])) { lo.push("<li>" + enLinea(lineas[i].trim().replace(/^\d+[.)] /, "")) + "</li>"); i++; }
        out.push("<ol>" + lo.join("") + "</ol>"); continue;
      }
      if (/^\|/.test(s)) {
        var filas = [];
        while (i < lineas.length && /^\s*\|/.test(lineas[i])) {
          var f = lineas[i].trim();
          if (!/^\|[\s\-:|]+\|$/.test(f)) filas.push(f.replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); }));
          i++;
        }
        var th = filas.shift() || [];
        out.push('<div class="tabla"><table><thead><tr>' + th.map(function (c) { return "<th>" + enLinea(c) + "</th>"; }).join("") +
          "</tr></thead><tbody>" + filas.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + enLinea(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>");
        continue;
      }
      if (/^> /.test(s)) {
        var q = [];
        while (i < lineas.length && /^\s*> /.test(lineas[i])) { q.push(enLinea(lineas[i].trim().slice(2))); i++; }
        out.push('<div class="clave">' + q.join("<br>") + "</div>"); continue;
      }
      if (/^!! /.test(s)) {
        var a = [];
        while (i < lineas.length && /^\s*!! /.test(lineas[i])) { a.push(enLinea(lineas[i].trim().slice(3))); i++; }
        out.push('<div class="aviso">' + a.join("<br>") + "</div>"); continue;
      }
      var p = [];
      while (i < lineas.length && lineas[i].trim() && !/^(#{2,3} |[-*] |\d+[.)] |\||> |!! |\[\[)/.test(lineas[i].trim())) { p.push(lineas[i].trim()); i++; }
      if (p.length) out.push("<p>" + enLinea(p.join(" ")) + "</p>"); else i++;
    }
    return out.join("\n");
  }

  function textoPlano(t) {
    return (t || "").replace(/\[\[[^\]]+\]\]/g, " ").replace(/\{\{tasa:[^}]+\}\}/g, " ").replace(/[#*>|~!\[\]()_`]/g, " ").replace(/\s+/g, " ").trim();
  }

  var F = { leccion: leccion, preguntas: preguntas, html: html, enLinea: enLinea, textoPlano: textoPlano, esc: esc, secciones: secciones,
    limpiarCache: function () { cache = {}; } };
  raiz.FORMATO = F;
  if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : globalThis);
