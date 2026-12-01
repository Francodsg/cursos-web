// Casos de control de las herramientas H1–H13 y de las utilidades numéricas.
// Ejecutar: node pruebas/pruebas-herramientas.js
"use strict";
const H = require("../js/herramientas.js"), F = H.F, N = H.NUM;
let ok = 0, fallos = 0;
function igual(a, b, msg, tol) { const bien = typeof b === "number" ? Math.abs(a - b) <= (tol === undefined ? 1e-9 : tol) * Math.max(1, Math.abs(b)) : a === b; if (bien) ok++; else { fallos++; console.log("FALLO: " + msg + " → obtuve " + a + ", esperaba " + b); } }
function lanza(fn, msg) { try { fn(); fallos++; console.log("FALLO (no lanzó error): " + msg); } catch (e) { ok++; } }

// Utilidades
igual(N.parse("12,5 MB/s"), 12.5, "parse coma decimal"); igual(N.parse("1 500"), 1500, "parse miles con espacio"); igual(N.parse("1.000,5"), 1000.5, "parse formato español");
igual(N.parse("0.5"), 0.5, "parse punto"); igual(isNaN(N.parse("abc")), true, "parse texto inválido"); igual(N.parse("−2"), -2, "parse signo menos tipográfico");
igual(N.fmt(1234.5, 1), "1234,5", "fmt 4 cifras sin separador"); igual(N.fmt(12345), "12 345", "fmt miles"); igual(N.duracion(320), "5 min 20 s", "duración"); igual(N.duracion(0.05), "50 ms", "duración en ms");
// H1
igual(F.convertir(1, "GB").tabla.MB, 1000, "1 GB = 1000 MB"); igual(F.convertir(1, "GiB").tabla.MiB, 1024, "1 GiB = 1024 MiB"); igual(F.convertir(1, "B").tabla.b, 8, "1 byte = 8 bits"); igual(F.velocidad(100, "Mbps").mbs, 12.5, "100 Mbps = 12,5 MB/s"); igual(F.velocidad(10, "MB/s").mbps, 80, "10 MB/s = 80 Mbps");
lanza(() => F.convertir(-1, "GB"), "cantidad negativa");
// H2
igual(F.descarga(4, "GB", 100).segundos, 320, "4 GB a 100 Mbps = 320 s"); igual(F.descarga(4, "GB", 100).texto, "5 min 20 s", "texto descarga"); igual(F.descarga(1, "GB", 100, 50).segundos, 160, "eficiencia 50 %");
lanza(() => F.descarga(1, "GB", 0), "velocidad cero");
// H3
const pd = F.planDatos({ videoHD: 1 }, 30); igual(pd.gbMes, 90, "1 h HD al día = 90 GB/mes"); igual(pd.alcanza, false, "no alcanza"); igual(pd.diaAgotado, 10, "se agota el día 10");
// H4
igual(F.ipv4("192.168.1.10").tipo, "privada", "192.168 privada"); igual(F.ipv4("10.0.0.5").tipo, "privada", "10/8 privada"); igual(F.ipv4("172.16.0.1").tipo, "privada", "172.16 privada"); igual(F.ipv4("172.32.0.1").tipo, "publica", "172.32 pública");
igual(F.ipv4("8.8.8.8").tipo, "publica", "8.8.8.8 pública"); igual(F.ipv4("127.0.0.1").tipo, "bucle", "loopback"); igual(F.ipv4("169.254.3.7").tipo, "enlace", "enlace local"); igual(F.ipv4("100.64.1.1").tipo, "cgnat", "CGNAT"); igual(F.ipv4("192.0.2.15").tipo, "documentacion", "documentación");
igual(F.ipv4("192.168.1.10").binario, "11000000.10101000.00000001.00001010", "binario");
lanza(() => F.ipv4("256.1.1.1"), "octeto > 255"); lanza(() => F.ipv4("1.2.3"), "solo 3 octetos"); lanza(() => F.ipv4("01.2.3.4"), "cero inicial");
igual(F.ipv6("2001:db8::1").completa, "2001:0db8:0000:0000:0000:0000:0000:0001", "IPv6 expandida"); igual(F.ipv6("::1").tipo, "bucle", "IPv6 loopback"); igual(F.ipv6("fe80::1").tipo, "enlace", "IPv6 enlace local"); igual(F.ipv6("fd12:3456::1").tipo, "privada", "IPv6 ULA"); igual(F.ipv6("2a03:2880::1").tipo, "publica", "IPv6 global");
lanza(() => F.ipv6("2001::db8::1"), "dos ::"); lanza(() => F.ipv6("12345::1"), "grupo de 5 cifras");
// H5
igual(F.latencia(10000, "fibra").idaMs, 50, "10 000 km en fibra = 50 ms"); igual(F.latencia(10000, "fibra").rttMs, 100, "RTT 100 ms"); igual(F.satelite(35786).rttMs, 477.5, "GEO RTT ≈ 477 ms", 0.01);
// H6
const ac = F.anchoCasa({ videoHD: 2, navegar: 3, videollamada: 1 }); igual(ac.mbps, 20, "suma 20 Mbps"); igual(ac.recomendado, 25, "margen 25 %"); igual(ac.plan, 30, "plan 30");
// H7
igual(F.disponibilidad(99.9).anioS, 31536, "99,9 % = 31 536 s al año", 1e-6); igual(N.duracion(F.disponibilidad(99.99).anioS), "52 min 34 s", "99,99 %"); lanza(() => F.disponibilidad(120), "más de 100 %");
// H8
igual(F.respaldo(100, 0, 1, 100, 1).costoTotal, 120, "100 GB a 100/TB/mes un año = 120"); igual(F.regla321(3, 2, 1).cumple, true, "cumple 3-2-1"); igual(F.regla321(2, 1, 0).falta.length, 3, "le faltan tres cosas");
// H9
const pv = F.propioVsNube({ compra: 24000, vida: 4, luz: 350, mant: 600, precioHora: 1.6, horas: 730, extraNube: 150 }); igual(pv.propio, 1450, "propio 1450"); igual(pv.nube, 1318, "nube 1318"); igual(pv.conviene, "nube", "conviene nube");
// H10
igual(F.url("http://banco-seguro-verificar.com.login-cuenta.xyz/acceso").dominio, "login-cuenta.xyz", "dominio real de URL engañosa");
igual(F.url("https://www.ejemplo.com.mx/a?b=1#c").dominio, "ejemplo.com.mx", "dominio de 2 niveles"); igual(F.url("https://www.ejemplo.com.mx/a?b=1#c").alertas.length, 0, "URL limpia sin alertas");
igual(F.url("http://192.0.2.15/premio").alertas.length >= 2, true, "IP + http dan alertas"); igual(F.url("https://www.paypa1.com").alertas.length >= 1, true, "número por letra"); igual(F.url("https://bit.ly/abc").alertas.some(a => /acortador/.test(a)), true, "acortador");
igual(F.url("https://ejemplo.com@malo.xyz/").dominio, "malo.xyz", "arroba: destino real"); lanza(() => F.url(""), "URL vacía");
// H11
let k = 0; const fr = F.frase(5, "-", () => (k++ * 0.137) % 1); igual(fr.frase.split("-").length, 5, "5 palabras"); igual(fr.bits, 5 * Math.log2(F.PALABRAS.length), "entropía de la frase"); lanza(() => F.frase(2), "menos de 3 palabras");
igual(F.PALABRAS.every(w => /^[a-z]+$/.test(w)), true, "palabras sin acentos ni símbolos"); igual(new Set(F.PALABRAS).size, F.PALABRAS.length, "palabras sin repetir");
// Fuerza
igual(F.fuerza("123456").nivel, 0, "123456 muy débil"); igual(F.fuerza("Hola1234").nivel <= 1, true, "Hola1234 débil"); igual(F.fuerza("tigre-nube-cobre-salmon-faro").nivel >= 3, true, "frase larga fuerte"); igual(F.fuerza("").bits, 0, "vacía");
// H12
igual(F.revision({}).pct, 0, "revisión vacía"); const todo = {}; F.REVISION.forEach(r => todo[r[0]] = true); igual(F.revision(todo).pct, 100, "revisión completa"); igual(F.REVISION.length, 20, "20 puntos");
// H13
const hu = F.huella({ video: 1 }); igual(hu.kgAnio, 365 * 36 / 1000, "1 h de video al día");

console.log("Herramientas: " + ok + " comprobaciones correctas, " + fallos + " fallos.");
process.exit(fallos ? 1 : 0);
