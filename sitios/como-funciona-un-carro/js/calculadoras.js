// Calculadoras C1–C17. Las fórmulas puras están en window.CALC_F (se prueban con pruebas/pruebas-calculos.js).
(function () {
  var PI = Math.PI;
  function n(x, d) { return window.App ? window.App.num(x, d) : String(x); }
  function mon() { try { return (window.Progreso.datos().moneda) || "$"; } catch (e) { return "$"; } }
  function interp(tabla, x) { // tabla ordenada [[x, y], ...]
    if (x <= tabla[0][0]) return tabla[0][1];
    for (var i = 1; i < tabla.length; i++) if (x <= tabla[i][0]) { var a = tabla[i - 1], b = tabla[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
    return tabla[tabla.length - 1][1];
  }
  var F = {
    cilindrada: function (dmm, cmm, cil) { var cc = PI / 4 * Math.pow(dmm / 10, 2) * (cmm / 10) * cil; return { cc: cc, litros: cc / 1000, ci: cc / 16.387064, porCil: cc / cil }; },
    compresion: function (vd, vc) { return (vd + vc) / vc; },
    potencia: function (parNm, rpm) { var kw = parNm * rpm / 9549.3; return { kw: kw, hp: kw / 0.7457, cv: kw / 0.7355, lbft: parNm / 1.35582 }; },
    parDesdePotencia: function (kw, rpm) { return kw * 9549.3 / rpm; },
    velocidad: function (rpm, marcha, final, diamM) { return rpm / (marcha * final) * PI * diamM * 60 / 1000; },
    llanta: function (ancho, perfil, rin) { var d = rin * 25.4 + 2 * ancho * perfil / 100; return { diam: d, flanco: ancho * perfil / 100, circ: PI * d, revKm: 1e6 / (PI * d) }; },
    errorVelocimetro: function (dOrig, dNueva, vIndicada) { return vIndicada * dNueva / dOrig; },
    rendimiento: function (km, litros) { var kml = km / litros; return { kml: kml, l100: litros / km * 100, mpg: kml * 2.352145 }; },
    co2: function (litros, tipo) { return litros * (tipo === "diesel" ? 2.68 : 2.31); },
    frenado: function (vkmh, treac, mu) { var v = vkmh / 3.6, r = v * treac, f = v * v / (2 * mu * 9.81); return { reaccion: r, frenado: f, total: r + f }; },
    psiAkpa: function (psi) { return psi * 6.894757; },
    kpaApsi: function (kpa) { return kpa / 6.894757; },
    presionPorTemp: function (kpa1, t1, t2) { return (kpa1 + 101.325) * (t2 + 273.15) / (t1 + 273.15) - 101.325; },
    anticongelante: function (capL, pctDeseado, pctConc) { var conc = capL * pctDeseado / pctConc; return { concentrado: conc, agua: capL - conc }; },
    proteccionAnticongelante: function (pct) { return interp([[0, 0], [20, -8], [30, -15], [40, -24], [50, -37], [60, -52]], pct); },
    costoTotal: function (o) { // o: precio, reventa, anios, kmAnio, kml, precioL, seguro, impuestos, mant
      var comb = o.anios * o.kmAnio / o.kml * o.precioL, fijos = o.anios * (o.seguro + o.impuestos + o.mant), dep = o.precio - o.reventa, total = dep + comb + fijos;
      return { depreciacion: dep, combustible: comb, fijos: fijos, total: total, porKm: total / (o.anios * o.kmAnio), porMes: total / (o.anios * 12) };
    },
    socBateria: function (v) { return Math.max(0, Math.min(100, interp([[11.89, 0], [12.06, 25], [12.24, 50], [12.45, 75], [12.65, 100]], v))); },
    autonomiaBateria: function (ah, pctUsable, amperes) { return ah * pctUsable / 100 / amperes; },
    caidaTension: function (amperes, largoM, mm2) { var r = 0.0172 * 2 * largoM / mm2; return { r: r, caida: amperes * r }; },
    pesoPotencia: function (kg, hp) { var kph = kg / hp; return { kgHp: kph, t100: 1.45 * Math.pow(kph, 0.75) }; },
    restauracion: function (partidas, pctImprevistos) { var s = partidas.reduce(function (a, b) { return a + b; }, 0); return { subtotal: s, imprevistos: s * pctImprevistos / 100, total: s * (1 + pctImprevistos / 100) }; },
    cargaEV: function (kwh, socIni, socFin, kwCargador, eficiencia, tarifa) {
      var enBat = kwh * (socFin - socIni) / 100, deRed = enBat / eficiencia, horas = enBat / (kwCargador * eficiencia);
      return { energiaBateria: enBat, energiaRed: deRed, horas: horas, costo: deRed * tarifa };
    },
    vinDigito: function (vin) {
      var val = { A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,J:1,K:2,L:3,M:4,N:5,P:7,R:9,S:2,T:3,U:4,V:5,W:6,X:7,Y:8,Z:9 }, pesos = [8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2], s = 0;
      for (var i = 0; i < 17; i++) { var ch = vin[i], v = /\d/.test(ch) ? +ch : val[ch]; if (v === undefined) return null; s += v * pesos[i]; }
      var r = s % 11; return r === 10 ? "X" : String(r);
    },
    vinAnio: function (ch) {
      var cod = "ABCDEFGHJKLMNPRSTVWXY123456789", i = cod.indexOf(ch); if (i < 0) return null;
      return [1980 + i, 2010 + i];
    },
    vinPais: function (vin) {
      var a = vin[0], b = vin[1];
      if ("145".indexOf(a) >= 0) return "Estados Unidos";
      if (a === "2") return "Canadá";
      if (a === "3") return b >= "A" && b <= "W" ? "México" : "México o región cercana";
      if (a === "J") return "Japón"; if (a === "K") return "Corea del Sur"; if (a === "L") return "China";
      if (a === "W") return "Alemania"; if (a === "Z") return "Italia"; if (a === "Y") return "Suecia o Finlandia";
      if (a === "V") return b >= "S" && b <= "W" ? "España" : "Francia u otro país europeo";
      if (a === "S") return "Reino Unido u otro país europeo"; if (a === "T") return "Suiza, Chequia u otro país europeo";
      if (a === "9") return "Brasil u otro país sudamericano"; if (a === "8") return "Argentina, Chile u otro país sudamericano";
      if (a === "M") return "India, Tailandia o Indonesia"; if (a === "6") return "Australia";
      return "Región no identificada";
    }
  };
  F.FABRICANTES = { "1G":"General Motors (EE. UU.)", "1F":"Ford (EE. UU.)", "1C":"Chrysler (EE. UU.)", "1H":"Honda (EE. UU.)", "1N":"Nissan (EE. UU.)", "2T":"Toyota (Canadá)", "3G":"General Motors (México)", "3F":"Ford (México)", "3N":"Nissan (México)", "3VW":"Volkswagen (México)", "3HG":"Honda (México)", "3MZ":"Mazda (México)", "3KP":"Kia (México)", "JT":"Toyota (Japón)", "JH":"Honda (Japón)", "JN":"Nissan (Japón)", "JM":"Mazda (Japón)", "KM":"Hyundai (Corea)", "KN":"Kia (Corea)", "WVW":"Volkswagen (Alemania)", "WBA":"BMW (Alemania)", "WDB":"Mercedes-Benz (Alemania)", "WAU":"Audi (Alemania)", "VSS":"SEAT (España)", "VF1":"Renault (Francia)", "VF3":"Peugeot (Francia)", "ZFA":"Fiat (Italia)", "9BW":"Volkswagen (Brasil)", "9BG":"Chevrolet (Brasil)", "8AG":"Chevrolet (Argentina)", "8AF":"Ford (Argentina)", "LSV":"SAIC Volkswagen (China)" };
  window.CALC_F = F;

  var CALCS = window.CALCS = window.CALCS || {};
  function calc(el, campos, fn, nota) { window.App.calc(el, campos, fn, nota); }

  CALCS.C1 = function (el) { calc(el, [{ id:"d", l:"Diámetro del cilindro (mm)", v:81 }, { id:"c", l:"Carrera del pistón (mm)", v:77.4 }, { id:"z", l:"Número de cilindros", v:4 }], function (v) {
    var r = F.cilindrada(v.d, v.c, v.z);
    return { res:'<p class="grande">' + n(r.cc, 0) + " cc · " + n(r.litros, 2) + " L · " + n(r.ci, 0) + " pulg³</p><p>Cada cilindro desplaza " + n(r.porCil, 0) + " cc.</p>",
      pasos:"Cilindrada = π/4 × D² × carrera × cilindros (en cm)\n= 0,7854 × " + n(v.d / 10, 2) + "² × " + n(v.c / 10, 2) + " × " + v.z + "\n= " + n(r.cc, 1) + " cm³ (cc)\nLitros = cc / 1000 = " + n(r.litros, 3) + " L\nPulgadas cúbicas = cc / 16,387 = " + n(r.ci, 1) }; }, "Ejemplo: 81 × 77,4 mm y 4 cilindros ≈ 1,6 L, un motor muy común."); };

  CALCS.C2 = function (el) { calc(el, [{ id:"vd", l:"Volumen desplazado por un cilindro (cc)", v:400 }, { id:"vc", l:"Volumen de la cámara de combustión (cc)", v:40 }], function (v) {
    var r = F.compresion(v.vd, v.vc), tipo = r < 9 ? "baja (motores antiguos o turbo)" : r <= 13 ? "típica de un motor de gasolina" : r < 15 ? "alta para gasolina (inyección directa, requiere buen octanaje)" : "típica de un diésel";
    return { res:'<p class="grande">' + n(r, 1) + " : 1</p><p>Relación " + tipo + ".</p>", pasos:"RC = (volumen desplazado + volumen de la cámara) / volumen de la cámara\n= (" + n(v.vd) + " + " + n(v.vc) + ") / " + n(v.vc) + "\n= " + n(r, 2) + " : 1" }; }); };

  CALCS.C3 = function (el) { calc(el, [{ id:"modo", l:"Qué conoces", tipo:"sel", v:"par", ops:[["par", "Par y rpm → potencia"], ["pot", "Potencia (kW) y rpm → par"], ["lbft", "Par en lb·ft y rpm → HP"]] }, { id:"a", l:"Par (N·m), potencia (kW) o par (lb·ft)", v:250 }, { id:"rpm", l:"Régimen (rpm)", v:4000 }], function (v) {
    if (v.rpm <= 0) throw new Error("Las rpm deben ser mayores que cero.");
    if (v.modo === "pot") { var par = F.parDesdePotencia(v.a, v.rpm); return { res:'<p class="grande">' + n(par, 0) + " N·m (" + n(par / 1.35582, 0) + " lb·ft)</p>", pasos:"Par = kW × 9549 / rpm = " + n(v.a) + " × 9549 / " + v.rpm + " = " + n(par, 1) + " N·m" }; }
    if (v.modo === "lbft") { var hp = v.a * v.rpm / 5252; return { res:'<p class="grande">' + n(hp, 0) + " HP (" + n(hp * 0.7457, 0) + " kW)</p>", pasos:"HP = lb·ft × rpm / 5252 = " + n(v.a) + " × " + v.rpm + " / 5252 = " + n(hp, 1) + " HP\n(a 5252 rpm el par en lb·ft y la potencia en HP valen lo mismo)" }; }
    var r = F.potencia(v.a, v.rpm);
    return { res:'<p class="grande">' + n(r.kw, 0) + " kW · " + n(r.hp, 0) + " HP · " + n(r.cv, 0) + " CV</p><p>El par equivale a " + n(r.lbft, 0) + " lb·ft.</p>", pasos:"kW = N·m × rpm / 9549 = " + n(v.a) + " × " + v.rpm + " / 9549 = " + n(r.kw, 2) + " kW\nHP = kW / 0,7457 = " + n(r.hp, 1) + "\nCV = kW / 0,7355 = " + n(r.cv, 1) }; }); };

  CALCS.C4 = function (el) { calc(el, [{ id:"rpm", l:"Régimen del motor (rpm)", v:3000 }, { id:"f", l:"Relación final del diferencial", v:4.1 }, { id:"d", l:"Diámetro de la llanta (mm)", v:632 }, { id:"m", l:"Relaciones de marcha separadas por «;»", tipo:"txt", v:"3,58; 2,02; 1,35; 1,03; 0,81" }], function (v) {
    var rel = String(v.m).split(";").map(function (x) { return window.Quizzes.leerNumero(x); }).filter(function (x) { return x > 0; });
    if (!rel.length) throw new Error("Escribe al menos una relación de marcha.");
    var filas = rel.map(function (r, i) { return { i: i + 1, r: r, v: F.velocidad(v.rpm, r, v.f, v.d / 1000), tot: r * v.f }; });
    return { res:'<div class="tabla"><table><thead><tr><th>Marcha</th><th>Relación</th><th>Reducción total</th><th>Velocidad a ' + n(v.rpm, 0) + " rpm</th></tr></thead><tbody>" + filas.map(function (f) { return "<tr><td>" + f.i + "ª</td><td>" + n(f.r, 2) + ":1</td><td>" + n(f.tot, 2) + ":1</td><td><b>" + n(f.v, 0) + " km/h</b></td></tr>"; }).join("") + "</tbody></table></div>",
      pasos:"Velocidad (km/h) = rpm / (marcha × final) × π × diámetro (m) × 60 / 1000\n" + filas.map(function (f) { return f.i + "ª: " + v.rpm + " / (" + n(f.r, 2) + " × " + n(v.f, 2) + ") × 3,1416 × " + n(v.d / 1000, 3) + " × 0,06 = " + n(f.v, 1) + " km/h"; }).join("\n") }; }, "Ejemplo de caja de 5 marchas de un compacto. Una relación menor que 1 es una sobremarcha."); };

  CALCS.C5 = function (el) { calc(el, [{ id:"a1", l:"Llanta original: ancho (mm)", v:205 }, { id:"p1", l:"Llanta original: perfil (%)", v:55 }, { id:"r1", l:"Llanta original: rin (pulgadas)", v:16 }, { id:"a2", l:"Llanta nueva: ancho (mm)", v:225 }, { id:"p2", l:"Llanta nueva: perfil (%)", v:45 }, { id:"r2", l:"Llanta nueva: rin (pulgadas)", v:17 }, { id:"vi", l:"Velocidad que marca el velocímetro (km/h)", v:100 }], function (v) {
    var a = F.llanta(v.a1, v.p1, v.r1), b = F.llanta(v.a2, v.p2, v.r2), dif = (b.diam - a.diam) / a.diam * 100, real = F.errorVelocimetro(a.diam, b.diam, v.vi);
    var juicio = Math.abs(dif) <= 3 ? "Dentro del ±3 % que suele recomendarse." : "Fuera del ±3 % recomendado: afecta velocímetro, ABS, control de estabilidad y puede rozar.";
    return { res:'<p>Original: <b>' + n(a.diam, 1) + " mm</b> · Nueva: <b>" + n(b.diam, 1) + ' mm</b></p><p class="grande">Diferencia: ' + (dif > 0 ? "+" : "") + n(dif, 2) + " %</p><p>Cuando el velocímetro marque " + n(v.vi, 0) + " km/h irás en realidad a <b>" + n(real, 1) + " km/h</b>. " + juicio + "</p>",
      pasos:"Diámetro = rin × 25,4 + 2 × ancho × perfil / 100\nOriginal = " + v.r1 + " × 25,4 + 2 × " + v.a1 + " × " + v.p1 + "/100 = " + n(a.diam, 1) + " mm\nNueva = " + v.r2 + " × 25,4 + 2 × " + v.a2 + " × " + v.p2 + "/100 = " + n(b.diam, 1) + " mm\nVelocidad real = indicada × nueva / original = " + n(v.vi) + " × " + n(b.diam, 1) + " / " + n(a.diam, 1) + " = " + n(real, 2) + " km/h\nVueltas por km (original) = 1 000 000 / (π × " + n(a.diam, 1) + ") = " + n(a.revKm, 0) }; }); };

  CALCS.C6 = function (el) { calc(el, [{ id:"tipo", l:"Energía", tipo:"sel", v:"gasolina", ops:[["gasolina", "Gasolina"], ["diesel", "Diésel"], ["electrico", "Eléctrico"]] }, { id:"km", l:"Kilómetros recorridos", v:450 }, { id:"cons", l:"Litros cargados (o kWh si es eléctrico)", v:36 }, { id:"precio", l:"Precio por litro o por kWh", v:24 }, { id:"viaje", l:"Distancia de un viaje que quieres calcular (km)", v:300 }, { id:"fred", l:"Solo eléctrico: kg de CO₂ por kWh de tu red", v:0.45 }], function (v) {
    if (v.km <= 0 || v.cons <= 0) throw new Error("Los kilómetros y el consumo deben ser mayores que cero.");
    var m = mon();
    if (v.tipo === "electrico") { var kwh100 = v.cons / v.km * 100, costoKm = v.cons * v.precio / v.km, co2km = v.cons * v.fred / v.km * 1000;
      return { res:'<p class="grande">' + n(kwh100, 1) + " kWh/100 km</p><p>Costo: " + m + " " + n(costoKm, 2) + " por km · viaje de " + n(v.viaje, 0) + " km: <b>" + m + " " + n(costoKm * v.viaje, 0) + "</b></p><p>CO₂ por la electricidad usada: unos " + n(co2km, 0) + " g/km (depende de cómo se genera la electricidad de tu país).</p>", pasos:"kWh/100 km = kWh / km × 100 = " + n(v.cons) + " / " + n(v.km) + " × 100 = " + n(kwh100, 2) + "\nCosto por km = kWh × precio / km = " + n(costoKm, 3) + "\nCO₂ = kWh × factor de red / km = " + n(co2km, 1) + " g/km" }; }
    var r = F.rendimiento(v.km, v.cons), ck = v.cons * v.precio / v.km, co2 = F.co2(v.cons, v.tipo) / v.km * 1000;
    return { res:'<p class="grande">' + n(r.kml, 1) + " km/L · " + n(r.l100, 1) + " L/100 km · " + n(r.mpg, 1) + " mpg</p><p>Costo: " + m + " " + n(ck, 2) + " por km · viaje de " + n(v.viaje, 0) + " km: <b>" + m + " " + n(ck * v.viaje, 0) + "</b> (" + n(v.viaje / r.kml, 1) + " L)</p><p>CO₂ emitido: unos " + n(co2, 0) + " g/km.</p>",
      pasos:"km/L = km / litros = " + n(v.km) + " / " + n(v.cons) + " = " + n(r.kml, 2) + "\nL/100 km = litros / km × 100 = " + n(r.l100, 2) + "\nmpg (EE. UU.) = km/L × 2,352 = " + n(r.mpg, 2) + "\nCO₂ = litros × " + (v.tipo === "diesel" ? "2,68" : "2,31") + " kg/L / km = " + n(co2, 1) + " g/km" }; }, "Mide el rendimiento real con el método de tanque lleno a tanque lleno (lección 2.8)."); };

  CALCS.C7 = function (el) { calc(el, [{ id:"v", l:"Velocidad (km/h)", v:100 }, { id:"t", l:"Tiempo de reacción (s)", v:1 }, { id:"piso", l:"Piso y llantas", tipo:"sel", v:"0.8", ops:[["0.9", "Asfalto seco, llantas nuevas (μ ≈ 0,9)"], ["0.8", "Asfalto seco, llantas normales (μ ≈ 0,8)"], ["0.5", "Asfalto mojado (μ ≈ 0,5)"], ["0.35", "Mojado con llantas gastadas (μ ≈ 0,35)"], ["0.15", "Nieve o hielo (μ ≈ 0,15)"]] }], function (v) {
    var mu = +v.piso, r = F.frenado(v.v, v.t, mu);
    return { res:'<p class="grande">' + n(r.total, 0) + " m en total</p><p>Reacción: " + n(r.reaccion, 1) + " m · Frenado: " + n(r.frenado, 1) + " m. Equivale a unos " + n(r.total / 4.5, 0) + " carros de largo.</p>",
      pasos:"v = " + n(v.v) + " km/h / 3,6 = " + n(v.v / 3.6, 2) + " m/s\nReacción = v × t = " + n(v.v / 3.6, 2) + " × " + n(v.t) + " = " + n(r.reaccion, 2) + " m\nFrenado = v² / (2 × μ × g) = " + n(v.v / 3.6, 2) + "² / (2 × " + n(mu) + " × 9,81) = " + n(r.frenado, 2) + " m\nTotal = " + n(r.total, 2) + " m" }; }, "Al duplicar la velocidad, la distancia de frenado se multiplica por cuatro."); };

  CALCS.C8 = function (el) { calc(el, [{ id:"val", l:"Valor", v:32 }, { id:"u", l:"Unidad", tipo:"sel", v:"psi", ops:[["psi", "psi"], ["kpa", "kPa"], ["bar", "bar"]] }, { id:"t1", l:"Temperatura al medir (°C)", v:20 }, { id:"t2", l:"Otra temperatura para comparar (°C)", v:5 }], function (v) {
    var kpa = v.u === "psi" ? F.psiAkpa(v.val) : v.u === "bar" ? v.val * 100 : v.val, psi = F.kpaApsi(kpa), k2 = F.presionPorTemp(kpa, v.t1, v.t2);
    return { res:'<p class="grande">' + n(psi, 1) + " psi · " + n(kpa, 0) + " kPa · " + n(kpa / 100, 2) + " bar</p><p>Si la temperatura pasa de " + n(v.t1) + " °C a " + n(v.t2) + " °C, la presión cambia a unos <b>" + n(F.kpaApsi(k2), 1) + " psi</b> (" + n(k2, 0) + " kPa). Por eso se mide en frío.</p>",
      pasos:"1 psi = 6,895 kPa · 1 bar = 100 kPa\nkPa = " + n(kpa, 2) + "\nCorrección por temperatura (ley de los gases, presión absoluta):\nP2 = (P1 + 101,3) × (T2 + 273,15) / (T1 + 273,15) − 101,3 = " + n(k2, 1) + " kPa" }; }, "La presión correcta está en la etiqueta del poste de la puerta o en el manual, no en el costado de la llanta."); };

  CALCS.C9 = function (el) { calc(el, [{ id:"cap", l:"Capacidad del sistema (L)", v:6 }, { id:"pct", l:"Concentración deseada (%)", v:50 }, { id:"conc", l:"El producto que compraste es", tipo:"sel", v:"100", ops:[["100", "Concentrado (100 %)"], ["50", "Premezclado 50/50"]] }], function (v) {
    if (v.pct > +v.conc) throw new Error("Con un producto premezclado al 50 % no puedes llegar a más del 50 %.");
    if (v.pct > 60) throw new Error("No pases del 60 %: más concentración protege menos y enfría peor.");
    var r = F.anticongelante(v.cap, v.pct, +v.conc), pr = F.proteccionAnticongelante(v.pct);
    return { res:'<p class="grande">' + n(r.concentrado, 2) + " L de producto + " + n(r.agua, 2) + " L de agua destilada</p><p>Protección aproximada contra congelación: hasta unos <b>" + n(pr, 0) + " °C</b> (con etilenglicol; revisa la etiqueta).</p>",
      pasos:"Producto = capacidad × % deseado / % del producto = " + n(v.cap) + " × " + n(v.pct) + " / " + v.conc + " = " + n(r.concentrado, 2) + " L\nAgua = " + n(v.cap) + " − " + n(r.concentrado, 2) + " = " + n(r.agua, 2) + " L" }; }, "Usa el tipo de refrigerante que indica el manual y agua destilada. El refrigerante es tóxico: guárdalo lejos de niños y mascotas."); };

  CALCS.C10 = function (el) {
    var campos = [{ id:"anios", l:"Años que piensas tenerlo", v:5 }, { id:"kmAnio", l:"Kilómetros por año", v:15000 }, { id:"precioL", l:"Precio del combustible por litro", v:24 }];
    ["A", "B", "C"].forEach(function (k, i) {
      var def = [[250000, 110000, 15, 9000, 3500, 6000], [320000, 170000, 18, 10000, 2500, 4500], [180000, 70000, 11, 8000, 3000, 9000]][i];
      campos.push({ id:"p" + k, l:"Carro " + k + ": precio de compra", v:def[0] }, { id:"r" + k, l:"Carro " + k + ": valor al venderlo", v:def[1] }, { id:"k" + k, l:"Carro " + k + ": rendimiento (km/L)", v:def[2] }, { id:"s" + k, l:"Carro " + k + ": seguro al año", v:def[3] }, { id:"i" + k, l:"Carro " + k + ": impuestos y trámites al año", v:def[4] }, { id:"m" + k, l:"Carro " + k + ": mantenimiento y reparaciones al año", v:def[5] });
    });
    calc(el, campos, function (v) {
      var m = mon(), res = ["A", "B", "C"].map(function (k) { return { k:k, r:F.costoTotal({ precio:v["p" + k], reventa:v["r" + k], anios:v.anios, kmAnio:v.kmAnio, kml:v["k" + k], precioL:v.precioL, seguro:v["s" + k], impuestos:v["i" + k], mant:v["m" + k] }) }; });
      var mejor = res.slice().sort(function (a, b) { return a.r.total - b.r.total; })[0];
      return { res:'<div class="tabla"><table><thead><tr><th></th><th>Depreciación</th><th>Combustible</th><th>Seguro, impuestos y mantenimiento</th><th>Total</th><th>Por km</th><th>Por mes</th></tr></thead><tbody>' + res.map(function (x) { return "<tr" + (x === mejor ? ' style="background:var(--ok-bg)"' : "") + "><td><b>Carro " + x.k + "</b></td><td>" + m + " " + n(x.r.depreciacion, 0) + "</td><td>" + m + " " + n(x.r.combustible, 0) + "</td><td>" + m + " " + n(x.r.fijos, 0) + "</td><td><b>" + m + " " + n(x.r.total, 0) + "</b></td><td>" + m + " " + n(x.r.porKm, 2) + "</td><td>" + m + " " + n(x.r.porMes, 0) + "</td></tr>"; }).join("") + "</tbody></table></div><p>El más barato de tener es el <b>carro " + mejor.k + "</b>. El precio de compra no lo es todo.</p>",
        pasos:"Total = (precio − valor de reventa) + años × (seguro + impuestos + mantenimiento) + años × km por año / rendimiento × precio del litro\n" + res.map(function (x) { return "Carro " + x.k + ": " + n(x.r.depreciacion, 0) + " + " + n(x.r.fijos, 0) + " + " + n(x.r.combustible, 0) + " = " + n(x.r.total, 0); }).join("\n") }; }, "Valores de ejemplo; cámbialos por los de los carros que estás comparando.");
  };

  CALCS.C11 = function (el) { calc(el, [{ id:"km", l:"Kilometraje actual", v:48000 }, { id:"uso", l:"Uso", tipo:"sel", v:"normal", ops:[["normal", "Normal"], ["severo", "Severo (ciudad, tráfico, polvo, viajes cortos, carga)"]] }, { id:"ult", l:"Kilometraje del último cambio de aceite", v:40000 }], function (v) {
    var lista = window.Garaje.proximos(v.km, v.uso === "severo", { aceite:{ km:v.ult } }, null);
    return { res:'<div class="tabla"><table><thead><tr><th>Servicio</th><th>Intervalo</th><th>Próximo</th><th>Faltan</th></tr></thead><tbody>' + lista.map(function (p) { return "<tr><td>" + p.t + "</td><td>" + n(p.intervaloKm, 0) + " km o " + p.intervaloMeses + " meses</td><td>" + n(p.kmProx, 0) + " km</td><td>" + (p.faltaKm > 0 ? n(p.faltaKm, 0) + " km" : "<b>ya</b>") + "</td></tr>"; }).join("") + '</tbody></table></div><p>Para llevar tu bitácora real usa <a href="#/garaje">Mi garaje</a>. Lo que diga el manual de tu carro siempre tiene prioridad.</p>',
      pasos:"Aceite: último cambio " + n(v.ult, 0) + " km + intervalo " + n(lista[0].intervaloKm, 0) + " km = " + n(lista[0].kmProx, 0) + " km\nEl resto: siguiente múltiplo del intervalo a partir del kilometraje actual (no hay registro del último servicio)." }; }); };

  var UNI = {
    potencia: [["kW", 1], ["HP", 0.7457], ["CV", 0.7355], ["W", 0.001]],
    par: [["N·m", 1], ["lb·ft", 1.35582], ["kgf·m", 9.80665]],
    presion: [["kPa", 1], ["psi", 6.894757], ["bar", 100], ["kgf/cm²", 98.0665]],
    volumen: [["L", 1], ["cc", 0.001], ["pulgadas cúbicas", 0.016387064], ["galones EE. UU.", 3.785411]],
    longitud: [["mm", 1], ["pulgadas", 25.4], ["cm", 10], ["m", 1000]],
    velocidad: [["km/h", 1], ["mph", 1.609344], ["m/s", 3.6]]
  };
  CALCS.C12 = function (el) { calc(el, [{ id:"tipo", l:"Magnitud", tipo:"sel", v:"potencia", ops:[["potencia", "Potencia"], ["par", "Par"], ["presion", "Presión"], ["volumen", "Volumen"], ["longitud", "Longitud"], ["velocidad", "Velocidad"], ["rendimiento", "Rendimiento de combustible"], ["temperatura", "Temperatura"]] }, { id:"val", l:"Valor", v:100 }, { id:"de", l:"Unidad de origen (escribe el nombre: HP, psi, mph, km/L, °F…)", tipo:"txt", v:"HP" }], function (v) {
    var t = v.tipo, de = String(v.de).trim();
    if (t === "temperatura") { var c = /f/i.test(de) ? (v.val - 32) * 5 / 9 : v.val, f = c * 9 / 5 + 32; return { res:'<p class="grande">' + n(c, 1) + " °C = " + n(f, 1) + " °F</p>", pasos:"°F = °C × 9/5 + 32 · °C = (°F − 32) × 5/9" }; }
    if (t === "rendimiento") { var base = /100/.test(de) ? 100 / v.val : /mpg/i.test(de) ? v.val / 2.352145 : v.val; return { res:'<p class="grande">' + n(base, 2) + " km/L = " + n(100 / base, 2) + " L/100 km = " + n(base * 2.352145, 1) + " mpg</p>", pasos:"km/L = 100 / (L/100 km) · mpg = km/L × 2,352" }; }
    var u = UNI[t], f0 = u.filter(function (x) { return x[0].toLowerCase() === de.toLowerCase(); })[0];
    if (!f0) throw new Error("Unidad no reconocida. Usa una de: " + u.map(function (x) { return x[0]; }).join(", ") + ".");
    var enBase = v.val * f0[1];
    return { res:"<ul>" + u.map(function (x) { return "<li><b>" + n(enBase / x[1], 3) + "</b> " + x[0] + "</li>"; }).join("") + "</ul>", pasos:u.map(function (x) { return "1 " + x[0] + " = " + n(x[1], 6) + " " + u[0][0]; }).join("\n") }; }); };

  CALCS.C13 = function (el) { calc(el, [{ id:"v", l:"Voltaje de la batería en reposo (V), tras 2 h sin uso", v:12.4 }, { id:"ah", l:"Capacidad de la batería (Ah)", v:60 }, { id:"amp", l:"Consumo que la descarga (A)", v:5 }, { id:"i", l:"Corriente por un cable (A)", v:20 }, { id:"l", l:"Largo del cable (m, solo ida)", v:3 }, { id:"s", l:"Sección del cable (mm²)", v:2.5 }], function (v) {
    var soc = F.socBateria(v.v), aut = F.autonomiaBateria(v.ah, 50, v.amp), cd = F.caidaTension(v.i, v.l, v.s);
    var juicio = v.v >= 12.6 ? "Batería cargada." : v.v >= 12.4 ? "Carga aceptable; conviene recargarla." : v.v >= 12.2 ? "Medio descargada: recárgala pronto, se sulfata." : "Muy descargada o dañada: cárgala y haz una prueba de carga.";
    return { res:"<p>Estado de carga: <b>" + n(soc, 0) + " %</b>. " + juicio + "</p><p>Con " + n(v.amp) + " A de consumo, usar la mitad de la batería toma unas <b>" + n(aut, 1) + " h</b> (no conviene descargarla más de la mitad).</p><p>Caída de tensión en el cable: <b>" + n(cd.caida, 2) + " V</b> (" + n(cd.caida / 12 * 100, 1) + " % de 12 V). " + (cd.caida / 12 > 0.03 ? "Excesiva: usa un cable más grueso." : "Aceptable (menos del 3 %).") + "</p>",
      pasos:"Estado de carga: interpolación entre 11,89 V (0 %) y 12,65 V (100 %) → " + n(soc, 1) + " %\nAutonomía = Ah × 50 % / A = " + n(v.ah) + " × 0,5 / " + n(v.amp) + " = " + n(aut, 2) + " h\nR del cable (cobre) = 0,0172 × 2 × " + n(v.l) + " / " + n(v.s) + " = " + n(cd.r, 4) + " Ω\nCaída = I × R = " + n(v.i) + " × " + n(cd.r, 4) + " = " + n(cd.caida, 3) + " V" }; }); };

  CALCS.C14 = function (el) { calc(el, [{ id:"kg", l:"Peso del carro con conductor (kg)", v:1300 }, { id:"hp", l:"Potencia (HP)", v:120 }, { id:"kg2", l:"Peso tras la modificación (kg)", v:1300 }, { id:"hp2", l:"Potencia tras la modificación (HP)", v:140 }], function (v) {
    var a = F.pesoPotencia(v.kg, v.hp), b = F.pesoPotencia(v.kg2, v.hp2);
    return { res:"<p>Antes: <b>" + n(a.kgHp, 1) + " kg/HP</b>, 0–100 km/h en unos <b>" + n(a.t100, 1) + " s</b>.</p><p>Después: <b>" + n(b.kgHp, 1) + " kg/HP</b>, unos <b>" + n(b.t100, 1) + " s</b>.</p><p>Estimación muy aproximada: depende de la tracción, la caja, las llantas y el conductor.</p>",
      pasos:"Relación = kg / HP = " + n(v.kg) + " / " + n(v.hp) + " = " + n(a.kgHp, 2) + "\nTiempo 0–100 ≈ 1,45 × (kg/HP)^0,75 = " + n(a.t100, 2) + " s (fórmula empírica)\nBajar 50 kg equivale, en relación peso/potencia, a ganar unos " + n(50 / a.kgHp, 1) + " HP." }; }); };

  CALCS.C15 = function (el) {
    var part = [["chasis", "Chasis y tratamiento del óxido", 25000], ["carro", "Carrocería y láminas", 40000], ["pint", "Pintura", 45000], ["mot", "Motor (reconstrucción o cambio)", 60000], ["trans", "Transmisión y diferencial", 20000], ["fren", "Frenos, suspensión y dirección", 30000], ["elec", "Parte eléctrica", 15000], ["int", "Interiores, vidrios y cromados", 25000], ["doc", "Documentos, placas y seguro", 8000]];
    var campos = part.map(function (p) { return { id:p[0], l:p[1], v:p[2] }; }).concat([{ id:"imp", l:"Imprevistos (%)", v:30 }, { id:"hsem", l:"Horas por semana que le dedicarás", v:8 }, { id:"htot", l:"Horas totales estimadas de trabajo", v:600 }]);
    calc(el, campos, function (v) {
      var r = F.restauracion(part.map(function (p) { return v[p[0]]; }), v.imp), sem = v.htot / v.hsem, m = mon();
      return { res:'<p class="grande">Total con imprevistos: ' + m + " " + n(r.total, 0) + "</p><p>Subtotal " + m + " " + n(r.subtotal, 0) + " + imprevistos " + m + " " + n(r.imprevistos, 0) + ".</p><p>Tiempo: unas <b>" + n(sem, 0) + " semanas</b> (" + n(sem / 52, 1) + " años) a " + n(v.hsem) + " h por semana.</p>",
        pasos:part.map(function (p) { return p[1] + ": " + n(v[p[0]], 0); }).join("\n") + "\nSubtotal = " + n(r.subtotal, 0) + "\nImprevistos = subtotal × " + n(v.imp) + " % = " + n(r.imprevistos, 0) + "\nTotal = " + n(r.total, 0) + "\nSemanas = horas totales / horas por semana = " + n(v.htot) + " / " + n(v.hsem) + " = " + n(sem, 1) }; }, "Montos de ejemplo para una pickup clásica: cámbialos por cotizaciones reales.");
  };

  CALCS.C16 = function (el) { calc(el, [{ id:"vin", l:"Número VIN (17 caracteres)", tipo:"txt", v:"1M8GDM9AXKP042788" }], function (v) {
    var vin = String(v.vin).toUpperCase().replace(/[\s-]/g, "");
    if (vin.length !== 17) throw new Error("El VIN debe tener exactamente 17 caracteres (tiene " + vin.length + ").");
    if (/[IOQ]/.test(vin)) throw new Error("Un VIN válido nunca contiene las letras I, O ni Q (se confunden con 1 y 0).");
    if (!/^[A-Z0-9]{17}$/.test(vin)) throw new Error("Solo puede tener letras y números.");
    var dig = F.vinDigito(vin), anio = F.vinAnio(vin[9]), fab = F.FABRICANTES[vin.slice(0, 3)] || F.FABRICANTES[vin.slice(0, 2)] || "no está en la lista del curso", ok = dig === vin[8];
    var anioTxt = anio ? (/[A-Z]/.test(vin[6]) ? anio[1] + " (o " + anio[0] + ")" : anio[0] + " o " + anio[1]) : "código de año no válido";
    return { res:"<ul><li><b>Región o país de fabricación:</b> " + F.vinPais(vin) + "</li><li><b>Fabricante (WMI " + vin.slice(0, 3) + "):</b> " + fab + "</li><li><b>Descripción del vehículo (VDS):</b> " + vin.slice(3, 8) + " (modelo, carrocería, motor; varía por marca)</li><li><b>Dígito verificador:</b> " + vin[8] + " · calculado: " + dig + " → " + (ok ? "✓ coincide" : "✗ no coincide") + "</li><li><b>Año modelo (posición 10, «" + vin[9] + "»):</b> " + anioTxt + "</li><li><b>Planta (posición 11):</b> " + vin[10] + "</li><li><b>Número de serie:</b> " + vin.slice(11) + "</li></ul>" + (!ok ? "<p>⚠️ En Norteamérica el dígito verificador es obligatorio: si no coincide, revisa que esté bien copiado y desconfía. En otros países no siempre se usa.</p>" : ""),
      pasos:"Dígito verificador: cada carácter se convierte en número (A=1, B=2… J=1… S=2…), se multiplica por su peso (8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2), se suma y se divide entre 11. El residuo es el dígito (10 = X).\nResultado: " + dig }; }, "El VIN está en la base del parabrisas del lado del conductor, en el poste de la puerta y en la tarjeta de circulación. Deben coincidir."); };

  CALCS.C17 = function (el) { calc(el, [{ id:"kwh", l:"Capacidad útil de la batería (kWh)", v:60 }, { id:"i", l:"Carga inicial (%)", v:20 }, { id:"f", l:"Carga final (%)", v:80 }, { id:"kw", l:"Potencia del cargador (kW)", tipo:"sel", v:"7.4", ops:[["1.8", "Nivel 1: contacto doméstico (≈ 1,8 kW)"], ["3.7", "Nivel 2 monofásico 16 A (≈ 3,7 kW)"], ["7.4", "Nivel 2 de pared (≈ 7,4 kW)"], ["11", "Nivel 2 trifásico (≈ 11 kW)"], ["50", "Carga rápida CD 50 kW"], ["150", "Carga rápida CD 150 kW"]] }, { id:"tar", l:"Tarifa por kWh", v:3.5 }], function (v) {
    if (v.f <= v.i) throw new Error("La carga final debe ser mayor que la inicial.");
    var ef = +v.kw >= 50 ? 0.93 : 0.88, r = F.cargaEV(v.kwh, v.i, v.f, +v.kw, ef, v.tar), m = mon(), hh = Math.floor(r.horas), mm = Math.round((r.horas - hh) * 60);
    return { res:'<p class="grande">' + (hh ? hh + " h " : "") + mm + " min · " + m + " " + n(r.costo, 0) + "</p><p>Energía a la batería: " + n(r.energiaBateria, 1) + " kWh · tomada de la red: " + n(r.energiaRed, 1) + " kWh (eficiencia de carga ≈ " + Math.round(ef * 100) + " %).</p>" + (+v.kw >= 50 ? "<p>En carga rápida la potencia baja mucho después del 80 %: por eso conviene cargar solo hasta ahí en carretera.</p>" : ""),
      pasos:"Energía = kWh × (final − inicial) / 100 = " + n(v.kwh) + " × " + (v.f - v.i) + " / 100 = " + n(r.energiaBateria, 2) + " kWh\nDe la red = energía / eficiencia = " + n(r.energiaRed, 2) + " kWh\nTiempo ≈ energía / (kW × eficiencia) = " + n(r.horas, 2) + " h\nCosto = kWh de la red × tarifa = " + n(r.costo, 1) }; }); };
})();
