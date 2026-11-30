// Pruebas de las funciones de cálculo y de los simuladores. Ejecutar: node pruebas/pruebas-calculos.js
"use strict";
const { cargar } = require("./cargar");
const { ctx } = cargar();
const F = ctx.CALC.F, N = ctx.NUM, U = ctx.SIMU, Q = ctx.QUIZ;
let ok = 0, fallos = 0;
function check(c, m) { if (c) ok++; else { fallos++; console.log("FALLO: " + m); } }
function cerca(a, b, tol, m) { check(Math.abs(a - b) <= (tol === undefined ? 1e-6 : tol) * Math.max(1, Math.abs(b)), m + " (obtuve " + a + ", esperaba " + b + ")"); }
function lanza(fn, m) { try { fn(); check(false, m + ": debía dar error"); } catch (e) { check(e instanceof Error && e.message.length > 5, m); } }

// Formato y lectura
check(N.fmt(1.5) === "1,5", "fmt con coma decimal"); check(N.fmt(1234567) === "1 234 567", "fmt con separador de miles");
check(N.parse("12,5") === 12.5 && N.parse("12.5") === 12.5 && N.parse("1.000,5") === 1000.5, "parse con coma y punto");
check(isNaN(N.parse("abc")) && isNaN(N.parse("")), "parse de texto no numérico");
check(N.parse("20 GB", "GB") === 20, "parse con unidad");
check(N.bytes(1500000) === "1,5 MB" && N.bytes(1073741824, true) === "1 GiB", "bytes decimales y binarios");
check(N.tiempo(90) === "1 min 30 s" && N.tiempo(3725).indexOf("1 h 2 min") === 0, "formato de tiempo");

// C1
let r = F.gib(1, "TB"); cerca(r.bytes, 1e12, 0, "1 TB = 10^12 bytes"); cerca(r.gib, 931.32, 1e-4, "1 TB ≈ 931,32 GiB"); cerca(r.binario, 0.9095, 1e-4, "1 TB ≈ 0,91 TiB"); cerca(r.bits, 8e12, 0, "bits");
r = F.gib(64, "GB"); cerca(r.binario, 59.6, 1e-3, "64 GB ≈ 59,6 GiB");
r = F.gib(500, "MB"); cerca(r.binario, 476.84, 1e-4, "500 MB ≈ 476,8 MiB"); lanza(() => F.gib(-1, "GB"), "C1 rechaza negativos"); lanza(() => F.gib(1, "XB"), "C1 rechaza unidades raras");
// C2
r = F.descarga(1, 8, 1); cerca(r.MBs, 1, 0, "8 Mbps = 1 MB/s"); cerca(r.seg, 1000, 0, "1 GB a 8 Mbps = 1000 s");
r = F.descarga(50, 100, 0.9); cerca(r.MBs, 11.25, 0, "100 Mbps al 90 %"); cerca(r.seg, 50000 / 11.25, 1e-9, "50 GB a 100 Mbps al 90 %");
lanza(() => F.descarga(1, 0), "C2 rechaza velocidad cero"); lanza(() => F.descarga(1, 10, 2), "C2 rechaza eficiencia > 100 %");
// C3
r = F.fuente({ cpu: 105, gpu: 200, ssd: 1, hdd: 1, ram: 2, vent: 3 }); cerca(r.total, 105 + 200 + 50 + 6 + 9 + 8 + 9 + 15, 0, "C3 total"); check(r.recomendada === 650, "C3 recomienda 650 W (obtuve " + r.recomendada + ")");
r = F.fuente({ cpu: 65, gpu: 0, ssd: 1, hdd: 0, ram: 2, vent: 2 }); check(r.recomendada === 300, "C3 PC de oficina: 300 W (obtuve " + r.recomendada + ")");
r = F.fuente({ cpu: 250, gpu: 450, ssd: 2, hdd: 2, ram: 4, vent: 6 }); check(r.recomendada === 1200, "C3 PC potente: 1200 W (obtuve " + r.recomendada + ")"); lanza(() => F.fuente({ cpu: -5, gpu: 0, ssd: 0, hdd: 0, ram: 0, vent: 0 }), "C3 rechaza negativos");
// C4
r = F.consumo(150, 6, 30, 1.5); cerca(r.kwh, 27, 0, "C4 kWh"); cerca(r.costo, 40.5, 1e-12, "C4 costo"); cerca(r.anual, 324, 0, "C4 anual"); lanza(() => F.consumo(100, 25, 30, 1), "C4 rechaza más de 24 h");
// C5
r = F.tamImagen(4000, 3000, 24); cerca(r.bytes, 36e6, 0, "C5 imagen de 12 MP = 36 MB"); cerca(r.pixeles, 12e6, 0, "C5 píxeles");
r = F.tamAudio(60, 44100, 16, 2); cerca(r.bytes, 10584000, 0, "C5 audio de 1 min ≈ 10,6 MB"); cerca(r.kbps, 1411.2, 1e-9, "C5 audio 1411 kbps"); cerca(r.mp3, 960000, 0, "C5 MP3 128 kbps");
r = F.tamVideo(1920, 1080, 30, 60); cerca(r.cuadro, 6220800, 0, "C5 cuadro Full HD"); cerca(r.bytes, 6220800 * 1800, 0, "C5 video sin comprimir"); check(r.mbps === 8, "C5 bitrate Full HD");
// C6
r = F.respaldo(100, 0, 1); cerca(r.futuro, 100, 1e-9, "C6 sin crecimiento"); cerca(r.porCopia, 120, 1e-9, "C6 holgura 20 %"); check(r.disco === 128, "C6 disco sugerido 128 GB");
r = F.respaldo(300, 20, 3); cerca(r.futuro, 518.4, 1e-9, "C6 crecimiento compuesto"); check(r.disco === 1000, "C6 disco de 1 TB (obtuve " + r.disco + ")"); lanza(() => F.respaldo(100, 10, 0), "C6 rechaza 0 años");
// C7
["oficina", "estudio", "juegos", "diseno"].forEach(u => { const tot = ctx.CALC.F.REPARTO[u].reduce((s, p) => s + p[1], 0); check(tot === 100, "C7 los porcentajes de «" + u + "» suman 100 (suman " + tot + ")"); });
r = F.presupuesto(10000, "juegos"); cerca(r.reduce((s, x) => s + x.monto, 0), 10000, 1e-9, "C7 el reparto suma el presupuesto"); check(r.filter(x => /gráfica/.test(x.pieza))[0].pct === 37, "C7 la gráfica es la pieza principal en juegos");
check(F.presupuesto(10000, "oficina").every(x => !/Tarjeta gráfica/.test(x.pieza)), "C7 oficina no incluye tarjeta gráfica");
// Las calculadoras con sus valores iniciales dan resultado
Object.keys(ctx.CALC.DEF).forEach(id => { const d = ctx.CALC.DEF[id], v = {}; d.campos.forEach(c => { v[c[0]] = c[2] === "sel" ? c[3] : N.parse(c[3]); }); try { const s = d.fn(v); check(s.salida && s.pasos.length >= 1, id + " da salida y pasos"); } catch (e) { check(false, id + " falla con sus valores iniciales: " + e.message); } });
["audio", "video"].forEach(t => { const v = { tipo: t, a: 1920, b: 1080, s: 10, fps: 30 }; check(ctx.CALC.DEF.C5.fn(v).salida.indexOf("comprim") >= 0, "C5 en modo " + t); });

// Simuladores: funciones puras
check(U.aBin(65) === "01000001" && U.aBin(255) === "11111111" && U.aBin(0) === "00000000", "aBin");
check(U.aHex(255) === "FF" && U.aHex(10) === "0A", "aHex");
check(JSON.stringify(U.utf8("A")[0][2]) === "[65]", "UTF-8 de A"); check(U.utf8("ñ")[0][2].length === 2 && U.utf8("ñ")[0][2][0] === 0xC3 && U.utf8("ñ")[0][2][1] === 0xB1, "UTF-8 de ñ = C3 B1");
check(U.utf8("€")[0][2].length === 3, "UTF-8 de € usa 3 bytes"); check(U.utf8("😀")[0][2].length === 4 && U.utf8("😀").length === 1, "UTF-8 de un emoji usa 4 bytes");
check(JSON.stringify(U.rle("AAABCC".split(""))) === JSON.stringify([[3, "A"], [1, "B"], [2, "C"]]), "RLE");
const P = U.PUERTAS; check(P.AND.f(1, 1) === 1 && P.AND.f(1, 0) === 0 && P.OR.f(0, 1) === 1 && P.NOT.f(1) === 0 && P.NAND.f(1, 1) === 0 && P.NOR.f(0, 0) === 1 && P.XOR.f(1, 1) === 0 && P.XOR.f(1, 0) === 1, "tablas de verdad");
for (let a = 0; a < 16; a++) for (let b = 0; b < 16; b++) { const A = U.aBin(a, 4).split("").map(Number), B = U.aBin(b, 4).split("").map(Number); const s = U.sumar4(A, B).res.reduce((x, y) => x * 2 + y, 0); if (s !== a + b) check(false, "sumador " + a + " + " + b); } ok++;
check(U.cpuCorrer("suma").mem[2] === 8, "CPU de juguete: 5 + 3 = 8"); check(U.cpuCorrer("cuenta").mem[0] === 0, "CPU de juguete: cuenta regresiva"); check(U.cpuCorrer("mult").mem[2] === 12 && U.cpuCorrer("mult").parado, "CPU de juguete: 4 × 3 = 12");
let e = U.cpuNuevo("suma"); U.cpuPaso(e); check(e.fase === 1 && e.PC === 1, "CPU: fase buscar"); U.cpuPaso(e); check(e.fase === 2, "CPU: fase decodificar"); U.cpuPaso(e); check(e.A === 5 && e.fase === 0, "CPU: fase ejecutar");
cerca(U.escalaHumana(80e-9), 266.67, 1e-3, "RAM a escala humana ≈ 4,4 min"); check(U.escalaHumana(10e-3) / 86400 / 365 > 1, "disco duro a escala humana: más de un año");
check(U.tiempoCopia(4000, 1, U.UNIDADES[0]) > U.tiempoCopia(4000, 1, U.UNIDADES[2]) * 20, "el HDD es mucho más lento que NVMe");
check(U.compat({ cpu: "am5", placa: "p1", ram: "d5", gpu: "g1", fuente: "f650", caja: "atx" }).ok, "configuración compatible");
check(!U.compat({ cpu: "lga", placa: "p1", ram: "d5", gpu: "g1", fuente: "f650", caja: "atx" }).ok, "detecta zócalo distinto");
check(!U.compat({ cpu: "am5", placa: "p1", ram: "d4", gpu: "g1", fuente: "f650", caja: "atx" }).ok, "detecta RAM distinta");
check(!U.compat({ cpu: "am5", placa: "p1", ram: "d5", gpu: "no", fuente: "f450", caja: "itx" }).ok, "detecta placa que no cabe");
check(!U.compat({ cpu: "lga", placa: "p2", ram: "d4", gpu: "g2", fuente: "f450", caja: "atx" }).ok, "detecta fuente insuficiente");
check(U.PASOS_ARMADO.length === 10, "10 pasos de armado");
r = U.planificar([["A", 4], ["B", 2]], 2); check(JSON.stringify(r.sec) === JSON.stringify([["A", 2], ["B", 2], ["A", 2]]) && r.fin.B === 4 && r.fin.A === 6, "planificador por turnos");
check(U.fuerza("123456").nivel === 0 && U.fuerza("perro123").nivel <= 1, "contraseñas comunes muy débiles"); check(U.fuerza("cafe-tortuga-lluvia-violin").nivel >= 3, "frase larga fuerte"); check(U.fuerza("Mi-gato-Come-7-Tacos!").nivel === 4, "frase variada muy fuerte");
check(U.MENSAJES.length === 12 && U.MENSAJES.filter(m => m.fraude).length >= 6, "12 mensajes del detector de phishing");
Object.keys(U.ARBOL).forEach(k => U.ARBOL[k][1].forEach(o => check(o[1].indexOf("S:") === 0 || !!U.ARBOL[o[1]], "árbol de diagnóstico: destino inexistente " + o[1])));
const est = { fs: null, cwd: "/home/ana" }; est.fs = { "/": ["home"], "/home": ["ana"], "/home/ana": ["Documentos", "notas.txt"], "/home/ana/Documentos": [], "f:/home/ana/notas.txt": "hola" };
check(U.terminal(est, "pwd") === "/home/ana", "terminal pwd"); check(U.terminal(est, "ls").indexOf("Documentos/") >= 0, "terminal ls"); check(U.terminal(est, "cat notas.txt") === "hola", "terminal cat");
U.terminal(est, "cd Documentos"); check(est.cwd === "/home/ana/Documentos", "terminal cd"); U.terminal(est, "cd .."); check(est.cwd === "/home/ana", "terminal cd .."); U.terminal(est, "mkdir Musica"); check(!!est.fs["/home/ana/Musica"], "terminal mkdir"); check(U.terminal(est, "foo").indexOf("no encontrada") >= 0, "terminal orden desconocida");

// Generadores de preguntas: respuestas correctas
for (let i = 0; i < 200; i++) {
  let q = Q.GEN.dec2bin(); check(parseInt(q.r, 2) === +q.p.match(/número (\d+)/)[1] && Q.comprobarTxt(q, q.r) && Q.comprobarTxt(q, q.r.replace(/^0+/, "")), "dec2bin");
  q = Q.GEN.bin2dec(); check(parseInt(q.p.match(/es ([01]{8})/)[1], 2) === q.r, "bin2dec");
  q = Q.GEN.hex2dec(); check(parseInt(q.p.match(/hexadecimal ([0-9A-F]+)/)[1], 16) === q.r, "hex2dec");
  q = Q.GEN.dec2hex(); check(parseInt(q.r, 16) === +q.p.match(/Escribe (\d+)/)[1] && Q.comprobarTxt(q, q.r.toLowerCase()), "dec2hex");
}
check(Q.comprobarNum({ t: "num", r: 1011, tol: 0 }, "1010") === false, "las respuestas exactas no aceptan aproximaciones");

console.log("Comprobaciones correctas: " + ok + " · Fallos: " + fallos);
process.exit(fallos ? 1 : 0);
