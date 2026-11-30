// Pruebas de las calculadoras y de los modelos de los laboratorios (casos de control y límite).
"use strict";
const { cargar } = require("./cargar");
const { ctx } = cargar();
const C = ctx.CALC, IA = ctx.IA;
let fallas = 0, ok = 0;
function cerca(a, b, tol, msg) { if (Math.abs(a - b) <= (tol === undefined ? 1e-6 : tol)) ok++; else { fallas++; console.error(`✗ ${msg}: esperado ${b}, obtenido ${a}`); } }
function check(c, msg) { if (c) ok++; else { fallas++; console.error("✗ " + msg); } }

// Calculadoras
let m = C.metricas(40, 10, 5, 945);
cerca(m.exactitud, 0.985, 1e-9, "C1 exactitud"); cerca(m.precision, 0.8, 1e-9, "C1 precisión"); cerca(m.exhaustividad, 40 / 45, 1e-9, "C1 exhaustividad");
cerca(m.f1, 2 * 0.8 * (40 / 45) / (0.8 + 40 / 45), 1e-9, "C1 F1");
check(isNaN(C.metricas(0, 0, 0, 10).precision), "C1 precisión sin positivos predichos debe ser NaN");
let c2 = C.costoTokens(1000, 500, 10, 3, 15, 30);
cerca(c2.porSolicitud, 0.003 + 0.0075, 1e-12, "C2 costo por solicitud"); cerca(c2.porMes, 0.0105 * 300, 1e-9, "C2 costo mensual");
check(C.tokensTexto("hola mundo").tokens >= 2, "C2 estimación de tokens");
cerca(C.memoria(7, 2, 0).pesosGB, 14, 1e-9, "C3 memoria 7 mil millones en 16 bits"); cerca(C.memoria(70, 0.5, 0.2).totalGB, 42, 1e-9, "C3 70 mil millones en 4 bits + 20 %");
let e = C.energia(10000, 0.7, 1440, 1.2, 250, 0.4);
cerca(e.kwh, 12096000, 1e-3, "C4 kWh"); cerca(e.hogaresAnio, 12096000 / 3000, 1e-6, "C4 hogares"); cerca(e.toneladasCO2, 4838.4, 1e-6, "C4 CO2");
let r = C.reorden(14, 2, 14, 7);
cerca(r.puntoReorden, 42, 0, "C5 punto de reorden"); cerca(r.cantidadPedido, 98, 0, "C5 cantidad");
let pm = C.promedioMovil([10, 20, 30, 40], 2);
cerca(pm.siguiente, 35, 1e-9, "C6 pronóstico"); cerca(pm.mae, (Math.abs(30 - 15) + Math.abs(40 - 25)) / 2, 1e-9, "C6 error medio");
check(isNaN(C.promedioMovil([1], 3).siguiente), "C6 con menos datos que n");
let p = C.precio(40, 20, 0);
cerca(p.precio, 50, 1e-9, "C7 precio"); cerca(p.margenReal, 0.2, 1e-9, "C7 margen real"); cerca(p.markup, 0.25, 1e-9, "C7 sobreprecio");
cerca(C.precio(18.5, 20, 0.5).precioRedondeado, 23.5, 1e-9, "C7 redondeo");
check(isNaN(C.precio(10, 100, 0).precio), "C7 margen del 100 % es imposible");
let roi = C.roi(400, 1500, 20, 60, 3000, 20);
cerca(roi.beneficioMes, 1800, 1e-9, "C8 beneficio"); cerca(roi.netoMes, 1400, 1e-9, "C8 neto"); cerca(roi.mesesRecuperacion, 1500 / 1400, 1e-9, "C8 recuperación");
check(!isFinite(C.roi(1000, 100, 1, 10, 0, 0).mesesRecuperacion), "C8 sin recuperación si el neto es negativo");
cerca(C.tiempoAhorrado([{ antes: 60, despues: 20, vecesMes: 30 }]).horasMes, 20, 1e-9, "C9 horas al mes");

// Modelos de los laboratorios
cerca(IA.pearson([1, 2, 3], [2, 4, 6]), 1, 1e-9, "Pearson perfecto");
let lr = IA.regresionLineal([[20, 40], [25, 55], [30, 70]]);
cerca(lr.m, 3, 1e-9, "Regresión pendiente"); cerca(lr.b, -20, 1e-9, "Regresión ordenada");
let camino = IA.descenso(IA.funciones.simple.f, -1, 0.3, 60);
cerca(camino[camino.length - 1], 3, 1e-3, "Descenso del gradiente converge a 3");
let diverge = IA.descenso(IA.funciones.simple.f, -1, 2.2, 20);
check(Math.abs(diverge[diverge.length - 1] - 3) > 1, "Tasa demasiado grande no converge");
let pol = IA.ajustePolinomio([[0, 1], [1, 3], [2, 5]], 1);
cerca(pol[0], 1, 1e-6, "Polinomio grado 1 ordenada"); cerca(pol[1], 2, 1e-6, "Polinomio grado 1 pendiente");
let conf = IA.confusion([{ s: 0.9, y: true }, { s: 0.8, y: false }, { s: 0.2, y: true }, { s: 0.1, y: false }], 0.5);
check(conf.vp === 1 && conf.fp === 1 && conf.fn === 1 && conf.vn === 1, "Matriz de confusión");
check(IA.knn([{ x: [0, 0], y: "A" }, { x: [0, 1], y: "A" }, { x: [5, 5], y: "B" }], [0.2, 0.2], 3).clase === "A", "k vecinos");
cerca(IA.gini(["a", "a", "b", "b"]), 0.5, 1e-9, "Gini mitad y mitad");
let arbol = IA.arbol([{ x: [1], y: "no" }, { x: [2], y: "no" }, { x: [8], y: "si" }, { x: [9], y: "si" }], 2);
check(IA.predArbol(arbol, [1.5]) === "no" && IA.predArbol(arbol, [8.5]) === "si", "Árbol separa una variable");
let km = IA.kmediasPaso([[1], [2], [9], [10]], [[1], [2]]);
km = IA.kmediasPaso([[1], [2], [9], [10]], km.cen);
cerca(km.cen[0][0], 1.5, 1e-9, "k-medias centro 1"); cerca(km.cen[1][0], 9.5, 1e-9, "k-medias centro 2");
["AND", "OR"].forEach(t => { const pr = IA.perceptron(); for (let i = 0; i < 20; i++) IA.epocaPerceptron(pr, IA.tablas[t], 0.5); check(IA.tablas[t].every(r => IA.predPerceptron(pr, [r[0], r[1]]) === r[2]), `Perceptrón aprende ${t}`); });
{ const pr = IA.perceptron(); for (let i = 0; i < 50; i++) IA.epocaPerceptron(pr, IA.tablas.XOR, 0.5); check(!IA.tablas.XOR.every(r => IA.predPerceptron(pr, [r[0], r[1]]) === r[2]), "Perceptrón NO aprende XOR"); }
{ const red = IA.crearRed(5, 3), d = IA.datosRed("circulo", 9); let l0 = IA.entrenarRed(red, d, 0, 1), l1; for (let i = 0; i < 100; i++) l1 = IA.entrenarRed(red, d, 0.5, 10); check(l1 < l0 * 0.5, "La red neuronal baja la pérdida a menos de la mitad"); }
{ const k = IA.convolucion([0, 0, 1, 0, 0, 1, 0, 0, 1], 3, 3, IA.filtros.bordesV.k); check(k[4] === 4, "Convolución de bordes verticales"); }
{ const m2 = IA.crearSoftmax(2, 2); const X = [[1, 0], [0, 1], [1, 0.1], [0.1, 1]], Y = [0, 1, 0, 1]; IA.entrenarSoftmax(m2, X, Y, 50, 0.5, 1); check(IA.probSoftmax(m2, [1, 0])[0] > 0.8, "Clasificador softmax aprende"); }
check(IA.tokenizar("la inteligencia artificial").length === 3, "Tokenizador: palabras conocidas = 1 token");
check(IA.analogia("rey", "hombre", "mujer")[0][0] === "reina", "Analogía rey − hombre + mujer");
{ const mb = IA.bigramas("a b a c a b"); const d = IA.distSiguiente(mb, "a", 1); cerca(d[0][1], 2 / 3, 1e-9, "Bigrama P(b|a)"); const dt = IA.distSiguiente(mb, "a", 0.1); check(dt[0][1] > 0.99, "Temperatura baja concentra la probabilidad"); }
{ const A = IA.atencion(IA.FRASES_ATENCION.cansado.w, 8, "significado"); check(A.pesos.indexOf(Math.max.apply(null, A.pesos)) === 1, "«cansado» atiende a «gato»"); cerca(A.pesos.reduce((a, b) => a + b, 0), 1, 1e-9, "Pesos de atención suman 1"); }
{ const ind = IA.indiceTfidf(IA.fragmentar(IA.MANUAL, 45, 8)); const q = "¿Cuánto cuesta la entrega a domicilio?"; check(/\$15/.test(IA.responderRAG(IA.buscarRAG(ind, q, 2), q).texto), "RAG responde el costo de entrega"); const q2 = "¿Venden gasolina?"; check(/No encontré/.test(IA.responderRAG(IA.buscarRAG(ind, q2, 2), q2).texto), "RAG dice no encontré"); }
check(IA.planPedido(IA.INVENTARIO, 1, 7).find(x => /Refresco/.test(x.p)).pedir === 122, "Agente: pedido de refresco");
check(IA.simAuto({ camara: true, kmh: 60 }).aTiempo && !IA.simAuto({ camara: true, niebla: true, kmh: 100 }).aTiempo, "Auto: frena con buena visibilidad y no con niebla a 100 km/h");
check(IA.reglasAsociacion(IA.CANASTAS, "papas")[0].b === "refresco", "Recomendador: papas → refresco");
{ const s = IA.sesgoExperimento(0.05, 2); check(s.accA - s.accB > 0.1, "Sesgo: el grupo minoritario tiene más errores"); }
{ const P = IA.PRODUCTOS_SIM[0], a = IA.simAbarrotes(P, "ojo", { fijo: 80 }, 11), b = IA.simAbarrotes(P, "pron", { seguridad: 1, cobertura: 4 }, 11); check(b.ganancia > a.ganancia, "Simulador: el pronóstico gana a «a ojo» con leche"); }
check(IA.revisarPrompt({ rol: "", tarea: "escribe un aviso de horario", contexto: "mi contraseña es 1234", formato: "", ejemplos: "", restric: "" }).sensible, "H1 detecta datos sensibles");

console.log(`Pruebas de cálculos: ${ok} correctas, ${fallas} fallidas.`);
process.exit(fallas ? 1 : 0);
