// Simulaciones de servicios: S18 (viaje de un correo), S19 (algoritmo del feed), S20 (streaming adaptativo),
// S21 (cascada de carga de una página) y S23 (dominio, DNS y hosting).
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, esc = U.esc;

  // ---------- S18. El viaje de un correo y el filtro de spam ----------
  S.S18 = function (c) {
    var SEN = [["spf", "El dominio del remitente autoriza a su servidor (SPF pasa)", -2, true], ["dkim", "Tiene firma DKIM válida", -2, true], ["urg", "Asunto con urgencia o premio («¡GANASTE!», «URGENTE»)", 2, false], ["enl", "Enlace a un dominio registrado hace pocos días", 3, false], ["zip", "Adjunto comprimido inesperado (.zip)", 2, false], ["masivo", "Enviado a miles de buzones a la vez", 3, false], ["rep", "La IP del remitente aparece en listas de spam", 4, false], ["conocido", "El destinatario ya ha escrito antes a este remitente", -3, false]];
    var PRE = { ana: ["Ana a Luis: «Notas de la reunión»", { spf: 1, dkim: 1, conocido: 1 }], banco: ["«Banco»: «URGENTE: verifique su cuenta»", { urg: 1, enl: 1, masivo: 1, rep: 1 }], promo: ["Tienda: boletín de ofertas al que te suscribiste", { spf: 1, dkim: 1, masivo: 1 }] };
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var pre = U.seleccion(ctrl, "s18-p", "Mensaje de ejemplo", Object.keys(PRE).map(function (k) { return [k, PRE[k][0]]; }), "ana", function (v) { marcar(PRE[v][1]); });
    var lista = U.el("ul", { "class": "lista-check" }); c.appendChild(lista);
    lista.innerHTML = SEN.map(function (s) { return '<li><label style="font-weight:400"><input type="checkbox" data-s="' + s[0] + '"> ' + esc(s[1]) + ' <span class="etq">' + (s[2] > 0 ? "+" : "") + s[2] + "</span></label></li>"; }).join("");
    var dib = U.el("div"); c.appendChild(dib);
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt); var reg = U.el("div", { "class": "registro", "aria-live": "polite" }); c.appendChild(reg);
    var PASOS = ["Tu app", "Servidor de envío", "DNS: registro MX", "Servidor destino + filtro", "Buzón"];
    function marcar(m) { lista.querySelectorAll("input").forEach(function (i) { i.checked = !!m[i.getAttribute("data-s")]; }); dibujar(-1); }
    function puntaje() { var p = 0; lista.querySelectorAll("input").forEach(function (i) { if (i.checked) p += SEN.filter(function (s) { return s[0] === i.getAttribute("data-s"); })[0][2]; }); return p; }
    function dibujar(k, spam) {
      var sv = U.svg("0 0 520 110", "Viaje de un correo de servidor en servidor");
      PASOS.forEach(function (p, i) { var x = 5 + i * 103, act = i <= k, fin = i === 4 && k >= 4; sv += '<rect x="' + x + '" y="25" width="95" height="50" rx="8" fill="' + (act ? (fin && spam ? "var(--warn-bg)" : "var(--accent-soft)") : "var(--panel)") + '" stroke="' + (act ? "var(--accent)" : "var(--line)") + '" stroke-width="2"/><text x="' + (x + 47) + '" y="54" text-anchor="middle" font-size="10">' + esc(fin && spam ? "Carpeta de spam" : p) + "</text>" + (i < 4 ? '<line x1="' + (x + 95) + '" y1="50" x2="' + (x + 103) + '" y2="50" stroke="var(--senal)" stroke-width="3"/>' : ""); });
      dib.innerHTML = sv + "</svg>";
    }
    U.boton(bt, "Enviar el correo", function () {
      var p = puntaje(), spam = p >= 4, k = 0, lineas = [
        "1. Tu app entrega el mensaje a tu servidor de envío (SMTP, puerto 587, cifrado).",
        "2. Tu servidor pregunta al DNS: ¿cuál es el MX del dominio destino? → mx1.destino.mx (prioridad 10).",
        "3. Tu servidor se conecta por SMTP con TLS a mx1.destino.mx y le entrega el mensaje.",
        "4. El filtro calcula el puntaje de spam: " + p + " (límite: 4) → " + (spam ? "SPAM." : "parece legítimo."),
        "5. " + (spam ? "El mensaje va a la carpeta de spam (o se rechaza si DMARC lo indica)." : "El mensaje llega a la bandeja de entrada; el destinatario lo lee con IMAP o en el correo web.")
      ];
      reg.textContent = "";
      (function sig() { if (k >= lineas.length) return; dibujar(k, spam); reg.textContent += lineas[k] + "\n"; k++; U.luego(sig, 600); })();
    });
    marcar(PRE.ana[1]); reg.textContent = "Elige un mensaje o marca las señales y pulsa «Enviar el correo».";
  };
})();
