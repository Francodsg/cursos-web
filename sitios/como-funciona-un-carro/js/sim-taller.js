// S18 revisión de carro usado, S19 diagnóstico por síntomas, S20 taller virtual y escenarios «¿Qué harías?» (ESC).
(function () {
  var S = window.SIMS = window.SIMS || {};
  function esc(s) { return window.App.esc(s); }
  function inl(s) { return window.App.inline(s); }

  // ---------- S19 · Árbol de diagnóstico (30 diagnósticos finales) ----------
  function H(d, lec, urg) { return { d: d, lec: lec, urg: urg || "media" }; }
  var ARBOL = {
    inicio: { q: "¿Cuál es el síntoma principal?", op: [["El carro no arranca", "na"], ["Ruido raro", "ru"], ["Humo o mal olor", "hu"], ["Se calienta el motor", "ca"], ["Vibra, jala o se siente raro al manejar", "vi"], ["Un testigo encendido en el tablero", "te"]] },
    na: { q: "Al dar contacto, ¿se encienden con normalidad las luces del tablero?", op: [["No, o muy débiles", "na1"], ["Sí, normales", "na2"]] },
    na1: { q: "¿Los bornes de la batería están flojos o con polvo blanco o verde?", op: [["Sí", H("Mala conexión en los bornes. Límpialos y apriétalos (negativo primero al quitar).", "14.2", "baja")], ["No", H("Batería descargada o al final de su vida. Pasa corriente y haz una prueba de batería y del alternador.", "14.7")]] },
    na2: { q: "¿Qué pasa al dar marcha?", op: [["Nada, ni un clic", "na3"], ["Clic-clic-clic rápido", H("Batería descargada: el voltaje cae al intentar mover la marcha. Pasa corriente con el orden seguro.", "14.7")], ["Un clic fuerte y nada", H("Batería débil, mala conexión en los cables gruesos o tierras, o solenoide de la marcha.", "14.3")], ["La marcha gira normal pero no prende", "na4"]] },
    na3: { q: "¿Estás en P o N (o con el embrague pisado a fondo) y el testigo del inmovilizador está quieto?", op: [["Sí", H("Fusible o relevador de arranque, switch o la marcha. Revisa fusibles con el diagrama.", "14.5")], ["El testigo de la llave parpadea", H("El inmovilizador no reconoce la llave: prueba con la llave de repuesto o cambia la pila de la llave inteligente.", "15.6", "baja")], ["No estaba en P o N", H("El interruptor de seguridad solo deja arrancar en P o N o con el embrague pisado.", "14.3", "baja")]] },
    na4: { q: "Al girar la llave a ON, ¿se oye el zumbido de la bomba de combustible durante 2 segundos?", op: [["No", H("Falta combustible a presión: fusible o relevador de la bomba, o bomba dañada. Comprueba también que de verdad haya combustible.", "5.1")], ["Sí", "na5"]] },
    na5: { q: "¿El tacómetro se mueve mientras das marcha?", op: [["No, se queda en cero", H("Probable falla del sensor de posición del cigüeñal (CKP): la ECU no sabe cuándo inyectar ni dar chispa.", "6.4", "alta")], ["Sí", H("Falta chispa o hay un problema de inmovilizador o de presión de combustible. Lee los códigos OBD-II.", "19.8")]] },
    ru: { q: "¿Cuándo aparece el ruido?", op: [["Al frenar", "ru1"], ["En topes o baches", "ru2"], ["Al girar el volante", "ru3"], ["Con el motor encendido, sube con las rpm", "ru4"], ["Sube con la velocidad del carro", "ru5"]] },
    ru1: { q: "¿Cómo es el ruido al frenar?", op: [["Chillido agudo al frenar suave", H("Testigo de desgaste de las pastillas: cámbialas pronto.", "11.8")], ["Raspado metálico fuerte", H("Pastillas gastadas hasta el metal. No manejes: frenas menos y dañas el disco.", "11.8", "alta")], ["Vibración en el pedal o el volante", H("Discos con espesor irregular. Revisa y rectifica o cambia los discos.", "11.3")]] },
    ru2: { q: "¿Cómo suena en los topes?", op: [["Toc-toc a baja velocidad", H("Tornillos estabilizadores o bujes de la barra estabilizadora gastados.", "12.5", "baja")], ["Golpe seco fuerte", H("Amortiguadores gastados o topes rotos. Haz la prueba del rebote.", "12.3")], ["Rechinido", H("Bujes secos o agrietados, o muelles de hojas sin lubricar.", "12.5", "baja")]] },
    ru3: { q: "¿Qué ruido hace al girar?", op: [["Clic-clic al acelerar en curvas cerradas", H("Junta homocinética exterior gastada (a menudo por un cubrepolvo roto).", "10.8")], ["Chillido o gemido", H("Dirección hidráulica con nivel bajo o banda patinando.", "12.7")], ["Crujido con el carro despacio", H("Bases de los struts o rótulas secas.", "12.9")]] },
    ru4: { q: "¿Cómo es el ruido del motor?", op: [["Chillido al arrancar o con el A/C", H("Banda de accesorios floja o gastada.", "18.10", "baja")], ["Golpeteo metálico grave que crece al acelerar", H("Posible biela dañada. Apaga el motor y revisa el aceite: no lo sigas usando.", "3.3", "alta")], ["Traqueteo unos segundos al arrancar en frío", H("Cadena de tiempo estirada o su tensor.", "3.5")], ["Cascabeleo al acelerar con carga", H("Detonación: revisa el octanaje, el carbón o la temperatura.", "3.8")]] },
    ru5: { q: "¿El zumbido cambia al girar suave a un lado y al otro en carretera?", op: [["Sí", H("Balero (rodamiento) de rueda gastado: el ruido cambia al cargarlo en las curvas.", "19.3")], ["No, y cambia al acelerar o soltar", H("Diferencial: piñón y corona o sus baleros.", "10.7")]] },
    hu: { q: "¿Qué observas?", op: [["Humo blanco espeso y olor dulce", H("Refrigerante quemándose: posible junta de cabeza. No sigas manejando.", "7.7", "alta")], ["Humo azul y olor a aceite quemado", H("El motor quema aceite: sellos de válvula, anillos, turbo o PCV.", "8.7")], ["Humo negro al acelerar", H("Mezcla rica: filtro de aire, inyector o sensor.", "8.7")], ["Olor a gasolina", H("Fuga de combustible: no arranques, no fumes y llévalo al taller.", "5.1", "alta")], ["Olor a huevo podrido", H("Catalizador trabajando de más por mezcla rica, o catalizador al final de su vida.", "8.2")], ["Olor a plástico quemado", H("Posible cortocircuito: apaga, desconecta el negativo si es seguro y aléjate.", "14.8", "alta")]] },
    ca: { q: "¿Cuándo se calienta?", op: [["Solo en el tráfico o detenido", H("El ventilador no funciona (fusible, relevador, motor o sensor).", "7.4")], ["También en carretera", "ca1"], ["Tarda muchísimo en calentarse y la calefacción es débil", H("Termostato pegado abierto (código P0128).", "7.4", "baja")]] },
    ca1: { q: "En frío, ¿el depósito de refrigerante está bajo?", op: [["Sí, y hay manchas o goteo", H("Fuga de refrigerante: mangueras, radiador o bomba de agua.", "7.6")], ["Sí, sin fugas visibles, con burbujas o aceite lechoso", H("Posible junta de cabeza dañada.", "7.7", "alta")], ["No, el nivel está bien", H("Termostato pegado cerrado, bomba de agua o radiador tapado.", "7.6")]] },
    vi: { q: "¿Qué sientes?", op: [["Vibración en el volante a cierta velocidad (por ejemplo 90–110 km/h)", H("Llantas desbalanceadas o un rin doblado.", "13.6", "baja")], ["El carro se va hacia un lado en recta", H("Presiones distintas, alineación o un freno que no se suelta.", "13.7")], ["Las rpm suben pero el carro no acelera", H("Embrague que patina (manual) o automática que patina: revisa el ATF.", "9.7")], ["El motor tiembla en ralentí", H("Fallo de encendido: bujía, bobina o inyector. Lee los códigos.", "6.1")], ["Jaloneo al acelerar", H("Fallo de encendido, filtro de combustible o una toma de aire falsa.", "19.7")]] },
    te: { q: "¿De qué color es el testigo?", op: [["Rojo", "te1"], ["Amarillo o ámbar", "te2"]] },
    te1: { q: "¿Qué dibujo tiene?", op: [["Una aceitera", H("Sin presión de aceite: detente y apaga el motor de inmediato. Revisa el nivel.", "7.1", "alta")], ["Un termómetro", H("Sobrecalentamiento: A/C apagado, calefacción al máximo, detente y no abras el radiador caliente.", "20.3", "alta")], ["Una batería", H("El alternador no carga: apaga consumos y ve al taller sin apagar el motor.", "14.4", "alta")], ["Un círculo con «!»", H("Freno de mano puesto o nivel bajo de líquido de frenos: revisa de inmediato.", "11.5", "alta")]] },
    te2: { q: "¿Qué dibujo tiene?", op: [["Un motor (Check Engine) fijo", H("La ECU detectó una falla: lee el código pronto; revisa el tapón de gasolina.", "6.6")], ["Un motor parpadeando", H("Fallos de encendido graves: reduce la velocidad y detente pronto para no dañar el catalizador.", "6.6", "alta")], ["Una llanta con «!»", H("Presión baja en una llanta (TPMS): mide y ajusta en frío.", "13.3")], ["ABS", H("El antibloqueo está desactivado por una falla; los frenos normales funcionan. Revisa pronto.", "11.6")]] }
  };
  S.S19 = function (el) {
    var camino = [];
    function mostrar(id) {
      var n = typeof id === "string" ? ARBOL[id] : id, h = "";
      if (camino.length) h += '<p class="migas">' + camino.map(esc).join(" → ") + "</p>";
      if (n.q) h += "<h3>" + esc(n.q) + '</h3><div class="botones" style="flex-direction:column;align-items:stretch">' + n.op.map(function (o, i) { return '<button class="opc" data-i="' + i + '">' + esc(o[0]) + "</button>"; }).join("") + "</div>";
      else h += '<div class="recuadro ' + (n.urg === "alta" ? "taller" : n.urg === "baja" ? "resumen" : "clave") + '"><h3>Causa más probable</h3><p>' + inl(n.d) + '</p><p><b>Urgencia:</b> ' + (n.urg === "alta" ? "🔴 alta" : n.urg === "baja" ? "🟢 baja" : "🟡 media") + ' · <a href="#/leccion/' + n.lec + '">Lección ' + n.lec + "</a></p></div>";
      h += '<div class="botones"><button class="btn peq sec" id="s19r">Empezar de nuevo</button></div>';
      el.querySelector("#s19c").innerHTML = h;
      el.querySelectorAll("[data-i]").forEach(function (b) { b.addEventListener("click", function () { var o = n.op[+b.dataset.i]; camino.push(o[0]); mostrar(o[1]); }); });
      el.querySelector("#s19r").addEventListener("click", function () { camino = []; mostrar("inicio"); });
    }
    el.innerHTML = '<p>Responde las preguntas sobre lo que observas. Al final verás la causa más probable, su urgencia y la lección donde se explica. Es una guía: el diagnóstico definitivo lo confirma una revisión.</p><div class="panel" id="s19c" aria-live="polite"></div>';
    mostrar("inicio");
  };
  S.S19.contarHojas = function () { var c = 0; Object.keys(ARBOL).forEach(function (k) { ARBOL[k].op.forEach(function (o) { if (typeof o[1] !== "string") c++; }); }); return c; };

  // ---------- S20 · Taller virtual ----------
  var TAREAS = {
    gato: { t:"Colocar el gato y las torres", tipo:"pts", txt:"Toca en el dibujo dónde se apoya el gato para levantar la esquina delantera izquierda y luego dónde va la torre." },
    aceite: { t:"Cambio de aceite y filtro", pasos:["Calentar el motor unos minutos y apagarlo; estacionar en piso plano", "Poner freno de mano, calzas, lentes y guantes", "Levantar el carro y apoyarlo sobre torres o rampas", "Aflojar el tapón de llenado (para que el aceite salga parejo)", "Quitar el tapón de drenaje con el recipiente debajo", "Cambiar el filtro de aceite (empaque nuevo lubricado con aceite)", "Colocar el tapón de drenaje con empaque nuevo y apretarlo al par correcto", "Bajar el carro y llenar con la cantidad y el tipo de aceite del manual", "Arrancar, revisar fugas, apagar y verificar el nivel con la bayoneta", "Llevar el aceite usado y el filtro a un centro de acopio"] },
    llanta: { t:"Cambiar una llanta ponchada", pasos:["Orillarse en un lugar seguro, encender intermitentes y poner triángulos", "Freno de mano, P o primera y calzar la rueda opuesta", "Sacar refacción, gato y llave", "Aflojar las tuercas media vuelta con la llanta en el piso", "Colocar el gato en el punto de apoyo y levantar hasta que la llanta despegue", "Quitar las tuercas y la llanta ponchada", "Montar la refacción y poner las tuercas a mano", "Bajar el carro hasta que la llanta toque el piso", "Apretar las tuercas en cruz", "Bajar por completo, guardar todo y revisar la presión de la refacción"] }
  };
  S.S20 = function (el) {
    el.innerHTML = '<div class="filtros">' + Object.keys(TAREAS).map(function (k, i) { return '<button class="chip' + (i ? "" : " on") + '" data-k="' + k + '">' + TAREAS[k].t + "</button>"; }).join("") + '</div><div class="panel" id="s20c" aria-live="polite"></div>';
    var cont = el.querySelector("#s20c");
    function gato() {
      var fase = 0;
      var pts = [["defensa", 60, 70, "Defensa"], ["punto-gato", 140, 112, "Punto de apoyo bajo el umbral"], ["brazo", 95, 118, "Brazo de la suspensión"], ["carter", 210, 120, "Cárter del motor"], ["torre", 165, 120, "Larguero o punto de torre indicado"], ["piso", 250, 112, "Piso del carro"]];
      function dib(msg) {
        cont.innerHTML = "<p>" + TAREAS.gato.txt + '</p><div class="lienzo"><svg viewBox="0 0 320 150" role="img" aria-label="Carro visto de lado"><path d="M20 105 L45 70 Q55 55 85 55 L240 55 Q270 55 285 80 L300 100 L300 112 L20 112 Z" fill="var(--panel2)" stroke="currentColor"/><circle cx="80" cy="115" r="22" fill="#333"/><circle cx="245" cy="115" r="22" fill="#333"/>' +
          pts.map(function (p) { return '<g class="hot" data-p="' + p[0] + '" tabindex="0" role="button" aria-label="' + p[3] + '"><circle cx="' + p[1] + '" cy="' + p[2] + '" r="9" fill="var(--amarillo)" opacity=".85"/></g>'; }).join("") + '</svg></div><p id="s20m">' + (msg || (fase === 0 ? "Paso 1: ¿dónde apoyas el <b>gato</b>?" : "Paso 2: ¿dónde colocas la <b>torre</b>?")) + "</p>";
        cont.querySelectorAll(".hot").forEach(function (g) { function elegir() { var id = g.getAttribute("data-p");
          if (fase === 0) { if (id === "punto-gato") { fase = 1; dib("✓ Correcto: el refuerzo del umbral indicado en el manual. Paso 2: ¿dónde colocas la <b>torre</b>?"); } else dib("✗ Ahí no: " + (id === "carter" ? "el cárter se abolla o se rompe y pierdes el aceite." : id === "defensa" ? "la defensa es de plástico y no aguanta el peso." : id === "piso" ? "el piso es lámina delgada: se dobla." : "no es el punto indicado; podría resbalar.") + " Busca el punto marcado en el manual."); }
          else { if (id === "torre") dib("✓ Correcto. Baja el gato hasta que el peso quede en la torre y mueve el carro con la mano para comprobar que está firme. <b>Nunca</b> te metas bajo un carro sostenido solo por el gato."); else dib("✗ La torre va en el larguero o en el punto de torre que indica el manual, firme y plano. Inténtalo de nuevo."); } }
          g.addEventListener("click", elegir); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); elegir(); } }); });
      }
      dib();
    }
    function ordenar(k) {
      var tarea = TAREAS[k], div = document.createElement("div");
      cont.innerHTML = "<p>Ordena los pasos de la tarea «" + esc(tarea.t) + "» y pulsa Comprobar.</p>";
      cont.appendChild(div);
      window.Quizzes.pintar(div, { t:"ord", p:"Pasos de: " + tarea.t, o:tarea.pasos, e:"Seguir el orden protege tu seguridad y la del carro." }, 0, function () {});
    }
    function abrir(k) { el.querySelectorAll("[data-k]").forEach(function (b) { b.classList.toggle("on", b.dataset.k === k); }); if (k === "gato") gato(); else ordenar(k); }
    el.querySelectorAll("[data-k]").forEach(function (b) { b.addEventListener("click", function () { abrir(b.dataset.k); }); });
    abrir("gato");
  };

  // ---------- ESC · Escenarios «¿Qué harías?» ----------
  var ESCS = [
    { t:"Reventón en autopista", s:"Vas a 100 km/h y revienta la llanta delantera derecha: el carro jala fuerte a la derecha.", o:[["Frenar a fondo de inmediato", "El peso pasa adelante, la llanta reventada no agarra y puedes perder el control.", 0], ["Sujetar firme el volante, levantar el pie del acelerador y frenar suave cuando el carro esté controlado", "Correcto: mantienes la dirección, bajas la velocidad poco a poco y te orillas con intermitentes.", 1], ["Girar bruscamente hacia la izquierda para compensar", "El giro brusco puede hacer que el carro derrape o vuelque.", 0]], lec:"20.2" },
    { t:"La aguja de temperatura en rojo", s:"En un puerto de montaña la aguja de temperatura llega a la zona roja y sale vapor del cofre.", o:[["Abrir el tapón del radiador para que salga el vapor", "El refrigerante sale disparado a más de 100 °C: quemaduras graves.", 0], ["Apagar el A/C, poner la calefacción al máximo, orillarte, apagar el motor y esperar", "Correcto: sacas calor del motor y lo detienes antes de dañar la junta de cabeza.", 1], ["Acelerar para llegar rápido a la cima", "Más carga = más calor: puedes dañar el motor.", 0]], lec:"20.3" },
    { t:"El pedal del freno se va al fondo", s:"Bajando una calle, el pedal del freno se hunde casi hasta el piso.", o:[["Bombear el pedal rápido, bajar marchas y usar el freno de mano poco a poco", "Correcto: bombear puede recuperar presión; el freno de motor y el de mano ayudan a detenerte.", 1], ["Apagar el motor", "Pierdes el servofreno y, a veces, la dirección asistida: es peor.", 0], ["Poner neutral", "Pierdes el freno de motor y el carro se embala.", 0]], lec:"20.4" },
    { t:"Acelerador trabado", s:"El acelerador se queda pegado (una alfombra lo atoró) y el carro sigue acelerando.", o:[["Poner neutral (o pisar el embrague) y frenar con firmeza", "Correcto: desconectas el motor de las ruedas y frenas; después apagas el motor ya detenido.", 1], ["Apagar el motor girando la llave a la posición de bloqueo", "Puede bloquear el volante en algunos carros: peligrosísimo en marcha.", 0], ["Tratar de levantar el pedal con la mano mientras manejas", "Dejas de ver el camino y de controlar el carro.", 0]], lec:"20.5" },
    { t:"Testigo rojo de aceite", s:"En la ciudad se enciende el testigo rojo de la aceitera.", o:[["Seguir hasta casa, que está a 10 km", "Sin presión de aceite el motor puede dañarse en minutos.", 0], ["Detenerte en cuanto sea seguro, apagar el motor y revisar el nivel", "Correcto: si el nivel está bien y el testigo sigue, no arranques y pide grúa.", 1], ["Acelerar para que suba la presión", "Si no hay aceite, más rpm solo aumentan el daño.", 0]], lec:"7.1" },
    { t:"Choque con heridos", s:"Presencias un choque: un conductor está consciente pero dice que le duele el cuello.", o:[["Sacarlo del carro de inmediato", "Moverlo puede agravar una lesión de columna; solo si hay peligro inmediato (fuego).", 0], ["Proteger la zona, llamar al 911 o 112 y mantenerlo quieto hablándole", "Correcto: señalizas, pides ayuda con datos precisos y no lo mueves.", 1], ["Darle agua y ayudarlo a caminar", "No muevas a un herido con dolor de cuello.", 0]], lec:"20.7" },
    { t:"Humo bajo el cofre", s:"Sale humo y huele a quemado bajo el cofre mientras manejas.", o:[["Abrir el cofre de golpe para ver", "Entra oxígeno y el fuego puede crecer de golpe hacia ti.", 0], ["Orillarte, apagar el motor, sacar a todos, alejarte y llamar a emergencias", "Correcto: las personas primero; el extintor solo si el fuego es pequeño y tienes salida.", 1], ["Seguir hasta un taller", "Un incendio puede extenderse en minutos.", 0]], lec:"20.8" },
    { t:"Aquaplaning", s:"En lluvia fuerte, a 90 km/h, sientes que el volante se pone ligero y el carro «flota».", o:[["Frenar fuerte", "Con las llantas flotando, frenar puede hacerte girar.", 0], ["Soltar el acelerador suavemente, sujetar el volante recto y esperar a recuperar agarre", "Correcto: sin movimientos bruscos hasta que las llantas vuelvan a tocar el asfalto.", 1], ["Girar el volante para buscar agarre", "Al recuperar agarre, el carro saldrá disparado hacia donde apunten las ruedas.", 0]], lec:"20.9" },
    { t:"Batería muerta en un estacionamiento", s:"Tu carro solo hace clic-clic. Un desconocido ofrece cables para pasar corriente.", o:[["Conectar la última pinza negra al negativo de tu batería", "La chispa puede encender el hidrógeno junto a la batería.", 0], ["Conectar rojo-rojo, negro a la batería buena y el último negro a una parte metálica del motor de tu carro", "Correcto: es el orden seguro.", 1], ["Conectar los cables como sea, rápido", "Invertir la polaridad puede quemar las computadoras.", 0]], lec:"14.7" },
    { t:"Ponchadura en una autopista sin acotamiento", s:"Se poncha una llanta en un tramo de autopista sin acotamiento y con mucho tráfico.", o:[["Cambiar la llanta en el carril", "Te expones a ser atropellado.", 0], ["Seguir despacio con intermitentes hasta un lugar seguro, aunque se dañe el rin, o detenerte lo más fuera posible y pedir ayuda desde detrás de la barrera", "Correcto: tu vida vale más que el rin.", 1], ["Frenar de golpe y bajarte", "Otros carros pueden chocarte.", 0]], lec:"20.2" },
    { t:"Cruzar agua", s:"Una calle está inundada; no ves el fondo y el agua corre.", o:[["Cruzar rápido para no detenerte", "Puedes perder el control, meter agua al motor o ser arrastrado.", 0], ["No cruzar: dar la vuelta y buscar otra ruta", "Correcto: 30 cm de agua en movimiento pueden arrastrar un carro.", 1], ["Cruzar despacio en primera", "Sin ver el fondo no sabes la profundidad ni si hay huecos.", 0]], lec:"20.9" },
    { t:"Sueño al volante", s:"De noche en carretera, bostezas sin parar y te cuesta mantener el carril.", o:[["Abrir la ventana y subir el volumen", "No funciona: el sueño vuelve en segundos.", 0], ["Detenerte en un lugar seguro y dormir 20 minutos o cambiar de conductor", "Correcto: solo el descanso quita el sueño.", 1], ["Tomar un café y seguir manejando de inmediato", "El café tarda unos 20 minutos en hacer efecto.", 0]], lec:"20.10" }
  ];
  S.ESC = function (el) {
    var aciertos = 0, hechos = {};
    el.innerHTML = '<p id="escp">Elige un escenario. Aciertos: 0 de ' + ESCS.length + '.</p><div class="rejilla">' + ESCS.map(function (e, i) { return '<button class="tarjeta" data-e="' + i + '" style="text-align:left;cursor:pointer;font:inherit"><h3>' + esc(e.t) + "</h3><p>" + esc(e.s.slice(0, 80)) + "…</p></button>"; }).join("") + '</div><div class="panel" id="escc" aria-live="polite" hidden></div>';
    var cont = el.querySelector("#escc");
    el.querySelectorAll("[data-e]").forEach(function (b) { b.addEventListener("click", function () {
      var e = ESCS[+b.dataset.e]; cont.hidden = false;
      cont.innerHTML = "<h3>" + esc(e.t) + "</h3><p>" + esc(e.s) + "</p>" + e.o.map(function (o, i) { return '<button class="opc" data-o="' + i + '">' + esc(o[0]) + "</button>"; }).join("") + '<div class="fb" hidden></div>';
      cont.scrollIntoView({ block: "nearest" });
      cont.querySelectorAll("[data-o]").forEach(function (ob) { ob.addEventListener("click", function () {
        var o = e.o[+ob.dataset.o], fb = cont.querySelector(".fb"); ob.classList.add(o[2] ? "ok" : "no");
        fb.hidden = false; fb.className = "fb " + (o[2] ? "ok" : "no"); fb.innerHTML = (o[2] ? "<b>Bien.</b> " : "<b>Consecuencia:</b> ") + esc(o[1]) + ' <a href="#/leccion/' + e.lec + '">Lección ' + e.lec + "</a>";
        if (o[2] && !hechos[b.dataset.e]) { hechos[b.dataset.e] = 1; aciertos++; el.querySelector("#escp").textContent = "Aciertos: " + aciertos + " de " + ESCS.length + "."; }
      }); });
    }); });
  };

  // ---------- S18 · Revisión de carro usado ----------
  var PUNTOS = [["doc", "Documentos y VIN"], ["pintura", "Pintura y paneles (prueba del imán)"], ["oxido", "Óxido y chasis"], ["llantas", "Llantas"], ["frio", "Arranque en frío"], ["aceite", "Aceite y refrigerante"], ["interior", "Interior y olor"], ["testigos", "Testigos en la autoprueba"], ["manejo", "Prueba de manejo"], ["obd", "Escaneo OBD-II"]];
  var USADOS = [
    { t:"Sedán compacto de 6 años", precio:"Precio pedido: en el promedio del mercado; 85 000 km.", r:{
      doc:["ok", "Factura original, VIN igual en papeles, parabrisas y poste de la puerta. Sin adeudos ni reporte de robo."],
      pintura:["mal", "La puerta trasera izquierda tiene un tono un poco distinto y el imán no se pega en la parte baja: hay masilla. Un golpe reparado."],
      oxido:["ok", "Bajos limpios, sin óxido estructural."],
      llantas:["mal", "Las cuatro llantas tienen 2,5 mm de dibujo: hay que cambiarlas pronto."],
      frio:["ok", "El motor estaba frío; arranca a la primera, sin humo ni ruidos."],
      aceite:["ok", "Aceite limpio en su nivel; refrigerante en su nivel y del color correcto."],
      interior:["ok", "Desgaste congruente con 85 000 km; sin olor a humedad."],
      testigos:["ok", "Todos encienden en la autoprueba y se apagan al arrancar."],
      manejo:["ok", "Cambios suaves, frena recto, sin vibraciones; temperatura estable tras 20 minutos."],
      obd:["ok", "Sin códigos; todos los monitores listos."] },
      dec:1, exp:"Un carro sano con un golpe bien reparado y llantas por cambiar: es una buena compra si negocias el precio usando el costo de las llantas y el golpe reparado." },
    { t:"Pickup de 9 años «como nueva»", precio:"Precio pedido: bastante por debajo del mercado; 60 000 km.", r:{
      doc:["mal", "El vendedor no es el dueño de la factura y dice que «el trámite se hace después»."],
      pintura:["ok", "Pintura pareja."],
      oxido:["mal", "Óxido nuevo en los rieles de los asientos y en tornillos bajo el tablero; lodo seco bajo la alfombra."],
      llantas:["ok", "Llantas nuevas."],
      frio:["mal", "El vendedor ya había calentado el motor antes de que llegaras."],
      aceite:["ok", "Aceite recién cambiado."],
      interior:["mal", "Huele a humedad y a aromatizante fuerte; la alfombra es nueva pero el volante y los pedales están muy gastados para 60 000 km."],
      testigos:["mal", "El testigo de bolsas de aire no enciende en la autoprueba."],
      manejo:["ok", "Maneja bien en la prueba corta."],
      obd:["mal", "Sin códigos, pero la mayoría de los monitores no están listos: los borraron hace poco."] },
      dec:2, exp:"Señales de carro inundado, odómetro probablemente alterado, testigo de bolsas desconectado, códigos borrados y documentos irregulares. Precio demasiado bajo: no lo compres." },
    { t:"Hatchback de 4 años de un solo dueño", precio:"Precio pedido: un poco arriba del mercado; 40 000 km.", r:{
      doc:["ok", "Un solo dueño, factura original y bitácora de servicios completa en la agencia."],
      pintura:["ok", "Pintura original en todos los paneles."],
      oxido:["ok", "Sin óxido."],
      llantas:["ok", "Llantas con 6 mm, desgaste parejo."],
      frio:["ok", "Arranca en frío sin humo."],
      aceite:["ok", "Niveles correctos, sin fugas."],
      interior:["ok", "Interior cuidado, sin olores."],
      testigos:["ok", "Autoprueba correcta."],
      manejo:["mal", "Al arrancar en pendiente se siente un pequeño jaloneo del embrague."],
      obd:["ok", "Sin códigos y monitores listos."] },
      dec:1, exp:"Un carro bien cuidado y documentado. El jaloneo del embrague puede anunciar un cambio en el futuro: pide una inspección y úsalo para negociar el precio, que está algo alto." }
  ];
  S.S18 = function (el) {
    el.innerHTML = '<p>Elige un carro y revisa sus puntos. Luego decide si lo comprarías. Usa la <a href="#/listas/usado">lista de 80 puntos</a> para una revisión real.</p><div class="filtros">' + USADOS.map(function (u, i) { return '<button class="chip' + (i ? "" : " on") + '" data-u="' + i + '">Carro ' + (i + 1) + "</button>"; }).join("") + '</div><div class="panel" id="s18c" aria-live="polite"></div>';
    var cont = el.querySelector("#s18c");
    function abrir(i) {
      var u = USADOS[i], vistos = {};
      el.querySelectorAll("[data-u]").forEach(function (b) { b.classList.toggle("on", +b.dataset.u === i); });
      cont.innerHTML = "<h3>" + esc(u.t) + "</h3><p>" + esc(u.precio) + '</p><div class="botones" style="flex-direction:column;align-items:stretch">' + PUNTOS.map(function (p) { return '<button class="opc" data-p="' + p[0] + '">' + esc(p[1]) + '</button><div class="fb" data-r="' + p[0] + '" hidden></div>'; }).join("") + '</div><p id="s18n">Puntos revisados: 0 de ' + PUNTOS.length + '.</p><h3>Tu decisión</h3><div class="botones"><button class="opc" data-d="0">Comprar al precio pedido</button><button class="opc" data-d="1">Comprar negociando el precio</button><button class="opc" data-d="2">No comprar</button></div><div class="fb" id="s18d" hidden></div>';
      cont.querySelectorAll("[data-p]").forEach(function (b) { b.addEventListener("click", function () {
        var k = b.dataset.p, r = u.r[k], f = cont.querySelector('[data-r="' + k + '"]');
        f.hidden = false; f.className = "fb " + (r[0] === "ok" ? "ok" : "no"); f.textContent = (r[0] === "ok" ? "Bien: " : "Hallazgo: ") + r[1];
        b.classList.add(r[0] === "ok" ? "ok" : "no"); vistos[k] = 1;
        cont.querySelector("#s18n").textContent = "Puntos revisados: " + Object.keys(vistos).length + " de " + PUNTOS.length + ".";
      }); });
      cont.querySelectorAll("[data-d]").forEach(function (b) { b.addEventListener("click", function () {
        var d = +b.dataset.d, f = cont.querySelector("#s18d"), n = Object.keys(vistos).length, ok = d === u.dec;
        f.hidden = false; f.className = "fb " + (ok ? "ok" : "no");
        f.innerHTML = (n < PUNTOS.length ? "<b>Ojo:</b> revisaste " + n + " de " + PUNTOS.length + " puntos. " : "") + (ok ? "<b>Buena decisión.</b> " : "<b>Reconsidéralo.</b> ") + esc(u.exp) + ' <a href="#/leccion/21.10">Lección 21.10</a>';
      }); });
    }
    el.querySelectorAll("[data-u]").forEach(function (b) { b.addEventListener("click", function () { abrir(+b.dataset.u); }); });
    abrir(0);
  };
  S.S18.carros = USADOS;
})();
