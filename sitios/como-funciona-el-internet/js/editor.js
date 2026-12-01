// S22. Editor en vivo de HTML, CSS y JavaScript con retos que se comprueban solos.
// La vista previa es un iframe con sandbox="allow-scripts" (sin allow-same-origin): el código del estudiante
// no puede leer ni cambiar la página del curso, ni su localStorage. Se comunica solo por postMessage.
(function () {
  "use strict";
  if (!window.SIMS) return;
  var U = window.SIMS._U;
  var actual = null; // manejador de mensajes del editor visible
  window.addEventListener("message", function (e) { if (actual) actual(e); });

  function esc(s) { return U.esc(s); }
  function md(s) { return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>"); }
  function seguro(o) { return JSON.stringify(o).replace(/</g, "\\u003c").replace(/[\u2028\u2029]/g, function (c) { return c === "\u2028" ? "\\u2028" : "\\u2029"; }); }

  // Utilidades que reciben las pruebas dentro de la vista previa
  var AYUDAS = "var H={q:function(s){return document.querySelector(s)},qa:function(s){return [].slice.call(document.querySelectorAll(s))}," +
    "css:function(e,p){if(typeof e==='string')e=document.querySelector(e);return e?getComputedStyle(e).getPropertyValue(p).trim():''}," +
    "texto:function(s){var e=document.querySelector(s);return e?e.textContent.trim():''}," +
    "clic:function(s){var e=document.querySelector(s);if(e)e.click()}," +
    "escribir:function(s,v){var e=document.querySelector(s);if(!e)return;e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}," +
    "rgb:function(c){var d=document.createElement('i');d.style.color=c;d.style.display='none';document.documentElement.appendChild(d);var r=getComputedStyle(d).color;d.remove();var m=r.match(/[\\d.]+/g)||[0,0,0];return m.map(Number)}," +
    "mismoColor:function(a,b){var x=H.rgb(a),y=H.rgb(b);return Math.abs(x[0]-y[0])<2&&Math.abs(x[1]-y[1])<2&&Math.abs(x[2]-y[2])<2&&(x[3]===undefined?1:x[3])===(y[3]===undefined?1:y[3])}," +
    "contraste:function(a,b){function L(c){c=H.rgb(c).slice(0,3).map(function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]}" +
    "var bb=H.rgb(b);if(bb[3]===0)b='white';var l1=L(a),l2=L(b);return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05)}};";

  function documento(cod, extraCabeza) {
    return "<!doctype html>\n<html lang=\"es\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Mi página</title>\n" +
      (extraCabeza || "") + "<style>\n" + cod.css + "\n</style>\n</head>\n<body>\n" + cod.html + "\n<script>\n" + cod.js + "\n</scr" + "ipt>\n</body>\n</html>\n";
  }

  window.SIMS.S22 = function (cont) {
    var RETOS = window.RETOS_WEB || [], P = window.PROGRESO;
    var clave = "ed" + Math.random().toString(36).slice(2);
    var m = /#\/leccion\/(18-\d+)/.exec(location.hash), lecActual = m ? m[1] : null;
    var lista = lecActual ? RETOS.filter(function (r) { return r.lec === lecActual; }) : RETOS;
    var libre = { id: "libre", t: "Práctica libre", txt: "Escribe lo que quieras y mira el resultado al instante. Tu código se guarda solo en este navegador.", ini: { html: "<h1>¡Hola!</h1>\n<p>Edita este código.</p>", css: "h1 { color: teal; }\n", js: "" } };
    var opciones = lista.concat([libre]);
    var reto = opciones[0], cod = null, pestana = "html", tVista = null, esperando = null;

    var caja = U.el("div", { "class": "editor-retos" });
    cont.appendChild(caja);
    var cab = U.el("div", { "class": "sim-controles" }); caja.appendChild(cab);
    var sel = U.seleccion(cab, "ed-reto", "Reto", opciones.map(function (r) { return [r.id, (r.id === "libre" ? "" : (P && P.reto(r.id) ? "✓ " : "○ ") + "Lección " + r.lec.replace("-", ".") + " · ") + r.t]; }), reto.id, function (v) { guardar(); elegir(v); });
    var cuenta = U.el("p", { "class": "sim-nota" }); cab.appendChild(cuenta);
    var instr = U.el("div", { "class": "aviso-reto" }); caja.appendChild(instr);

    var ed = U.el("div", { "class": "editor" }); caja.appendChild(ed);
    var izq = U.el("div"); ed.appendChild(izq);
    var tabs = U.el("div", { "class": "pestanas", role: "tablist", "aria-label": "Lenguaje" }); izq.appendChild(tabs);
    var area = U.el("textarea", { id: "ed-codigo", spellcheck: "false", autocapitalize: "off", autocomplete: "off", "aria-label": "Código HTML" }); izq.appendChild(area);
    var der = U.el("div"); ed.appendChild(der);
    var marco = U.el("iframe", { sandbox: "allow-scripts", title: "Vista previa de tu página", referrerpolicy: "no-referrer" }); der.appendChild(marco);
    var consola = U.el("div", { "class": "sim-lectura", "aria-live": "polite" }); der.appendChild(consola);

    var acc = U.el("div", { "class": "acciones" }); caja.appendChild(acc);
    var bComp = U.boton(acc, "Comprobar reto", comprobar);
    U.boton(acc, "Ver pista", function () { estado.innerHTML = reto.pista ? "💡 " + md(reto.pista) : "En la práctica libre no hay pistas: ¡experimenta!"; estado.className = "estado"; }, true);
    U.boton(acc, "Reiniciar código", function () { if (!confirm("¿Volver al código inicial de este reto? Se pierde lo que escribiste.")) return; cod = copia(reto.ini); guardar(); mostrarArea(); vista(); }, true);
    U.boton(acc, "Descargar mi página", descargar, true);
    var estado = U.el("p", { "class": "estado", "aria-live": "polite" }); caja.appendChild(estado);

    ["html", "css", "js"].forEach(function (k) {
      var b = U.el("button", { type: "button", role: "tab", "class": "btn sec", "data-p": k }, { html: "HTML", css: "CSS", js: "JavaScript" }[k]);
      b.addEventListener("click", function () { guardarArea(); pestana = k; mostrarArea(); });
      tabs.appendChild(b);
    });

    function copia(o) { return { html: o.html || "", css: o.css || "", js: o.js || "" }; }
    function guardarArea() { if (cod) cod[pestana] = area.value; }
    function guardar() { guardarArea(); if (P && cod) P.editor(reto.id, cod); }
    function mostrarArea() {
      area.value = cod[pestana];
      area.setAttribute("aria-label", "Código " + { html: "HTML", css: "CSS", js: "JavaScript" }[pestana]);
      [].forEach.call(tabs.children, function (b) { var on = b.getAttribute("data-p") === pestana; b.setAttribute("aria-selected", on ? "true" : "false"); b.className = "btn" + (on ? "" : " sec"); });
    }
    function contar() { var h = RETOS.filter(function (r) { return P && P.reto(r.id); }).length; cuenta.textContent = "Retos superados: " + h + " de " + RETOS.length + (lecActual ? " (aquí ves los de esta lección; todos están en Laboratorio → S22)." : "."); }
    function elegir(id) {
      reto = opciones.filter(function (r) { return r.id === id; })[0] || opciones[0];
      var g = P && P.editor(reto.id); cod = g ? copia(g) : copia(reto.ini);
      instr.innerHTML = "<b>" + esc(reto.t) + (reto.id !== "libre" && P && P.reto(reto.id) ? " ✓" : "") + ".</b> " + md(reto.txt);
      bComp.disabled = reto.id === "libre"; estado.textContent = ""; estado.className = "estado";
      pestana = cod.html || !(cod.css || cod.js) ? "html" : cod.js ? "js" : "css";
      if (reto.ini.js && /\S/.test(reto.ini.js) && !reto.ini.html) pestana = "js";
      mostrarArea(); vista(); contar();
    }

    function puente(prueba) {
      var s = "<script>(function(){var K=" + seguro(clave) + ";function E(t,d){try{parent.postMessage({ed:K,t:t,d:String(d)},'*')}catch(e){}}" +
        "['log','info','warn','error'].forEach(function(n){var o=console[n];console[n]=function(){E(n==='error'?'err':'log',[].map.call(arguments,function(a){try{return typeof a==='object'?JSON.stringify(a):String(a)}catch(e){return String(a)}}).join(' '));if(o)o.apply(console,arguments)}});" +
        "window.alert=function(m){E('log','Aviso (alert): '+m)};window.confirm=function(){return true};window.prompt=function(){return ''};" +
        "window.addEventListener('error',function(e){E('err',e.message||'Error')});" +
        "document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&!/^#/.test(a.getAttribute('href'))){e.preventDefault();E('log','Enlace a '+a.getAttribute('href')+' (en la vista previa no se abren enlaces externos)')}});" +
        "document.addEventListener('submit',function(e){e.preventDefault();E('log','Formulario enviado (simulado: los datos no salen de tu navegador)')});";
      if (prueba) s += "var F=" + seguro(cod) + ";" + AYUDAS + "H.fuente=F;window.addEventListener('load',function(){setTimeout(function(){var r;try{r=(" + prueba + ")(H)}catch(e){r='Tu código produjo un error al probarlo: '+e.message}E('prueba',r===true?'':(r||'No se cumplió el reto.'))},30)});";
      return s + "})();</scr" + "ipt>\n";
    }
    function vista(prueba) { consola.textContent = ""; consola.hidden = true; marco.srcdoc = documento(cod, puente(prueba)); }
    function linea(t, err) { consola.hidden = false; var d = U.el("div"); d.textContent = (err ? "⚠ " : "› ") + t; if (err) d.style.color = "var(--no)"; consola.appendChild(d); if (consola.childNodes.length > 60) consola.removeChild(consola.firstChild); }

    actual = function (e) {
      var d = e.data; if (!d || d.ed !== clave || e.source !== marco.contentWindow) return;
      if (d.t === "log") linea(d.d); else if (d.t === "err") linea(d.d, true);
      else if (d.t === "prueba" && esperando) {
        clearTimeout(esperando); esperando = null; bComp.disabled = false;
        if (d.d === "") {
          var nuevo = P && !P.reto(reto.id); if (P) P.reto(reto.id, true);
          estado.className = "estado bien"; estado.textContent = "✓ ¡Reto superado!" + (nuevo ? " Se guardó en tu progreso." : "");
          sel.options[sel.selectedIndex].textContent = sel.options[sel.selectedIndex].textContent.replace(/^○/, "✓");
          instr.querySelector("b").textContent = reto.t + " ✓."; contar();
        } else { estado.className = "estado mal"; estado.textContent = "Aún no: " + d.d; }
      }
    };

    function comprobar() {
      guardar(); bComp.disabled = true; estado.className = "estado"; estado.textContent = "Comprobando…";
      vista(String(reto.prueba));
      esperando = U.luego(function () { esperando = null; bComp.disabled = false; estado.className = "estado mal"; estado.textContent = "La prueba no respondió. ¿Hay un error o un ciclo infinito en tu JavaScript? Revisa la consola."; }, 4000);
    }
    function descargar() {
      guardar();
      var b = new Blob([documento(cod)], { type: "text/html;charset=utf-8" }), a = document.createElement("a");
      a.href = URL.createObjectURL(b); a.download = (reto.id === "r10" ? "mi-pagina" : "reto-" + reto.id) + ".html";
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      estado.className = "estado"; estado.textContent = "Se descargó «" + a.download + "». Ábrelo con doble clic: funciona sin internet.";
    }

    area.addEventListener("input", function () { guardarArea(); if (tVista) U.parar(tVista); tVista = U.luego(function () { if (P) P.editor(reto.id, cod); vista(); }, 450); });
    area.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) {
        // Tab inserta dos espacios; Esc y luego Tab sale del editor (accesibilidad)
        if (area.dataset.salir === "1") { area.dataset.salir = ""; return; }
        e.preventDefault(); var i = area.selectionStart, f = area.selectionEnd; area.value = area.value.slice(0, i) + "  " + area.value.slice(f); area.selectionStart = area.selectionEnd = i + 2; area.dispatchEvent(new Event("input"));
      } else if (e.key === "Escape") area.dataset.salir = "1";
      else area.dataset.salir = "";
    });
    var nota = U.el("p", { "class": "sim-nota" }, "Consejo: la tecla Tab escribe dos espacios; para salir del editor con el teclado pulsa Esc y luego Tab. La vista previa está aislada: tu código no puede tocar el curso ni enviar datos.");
    caja.appendChild(nota);
    elegir(reto.id);
  };
})();
