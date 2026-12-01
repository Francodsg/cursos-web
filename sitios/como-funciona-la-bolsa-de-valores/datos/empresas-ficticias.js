// Bolsa Escuela: 12 empresas FICTICIAS. Cualquier parecido con empresas reales es coincidencia.
// Cifras en millones de pesos (salvo precio, en pesos por acción). vol = volatilidad anual supuesta; mu = rendimiento anual esperado supuesto.
window.BOLSA = window.BOLSA || {};
BOLSA.empresas = [
  { id: "TORTA", nombre: "Tortas del Bajío, S.A.B.", sector: "Consumo básico", precio: 42.0, acciones: 800, vol: 0.18, mu: 0.08, div: 1.2,
    desc: "Cadena ficticia de tiendas de tortas y bebidas con 1,200 sucursales. Crecimiento estable, poca deuda.",
    ef: { ventas: 30000, costo: 18000, gastosOp: 7800, depreciacion: 900, intereses: 150, impuestos: 750, activos: 22000, activoCirc: 5000, pasivoCirc: 3200, deuda: 2500, efectivo: 1800, capital: 14000, flujoOp: 4200, capex: 1500 } },
  { id: "VOLTA", nombre: "Volta Energía Solar, S.A.B.", sector: "Energía", precio: 18.5, acciones: 1500, vol: 0.45, mu: 0.12, div: 0,
    desc: "Instaladora ficticia de paneles solares. Crece rápido, aún gana poco y tiene deuda alta.",
    ef: { ventas: 6000, costo: 4300, gastosOp: 1100, depreciacion: 350, intereses: 420, impuestos: 20, activos: 16000, activoCirc: 2500, pasivoCirc: 2600, deuda: 9500, efectivo: 900, capital: 4200, flujoOp: 500, capex: 1800 } },
  { id: "NUBE", nombre: "NubeSoft México, S.A.B.", sector: "Tecnología", precio: 120.0, acciones: 300, vol: 0.38, mu: 0.14, div: 0,
    desc: "Empresa ficticia de software en la nube para pymes. Márgenes altos y crecimiento de 25 % anual.",
    ef: { ventas: 4500, costo: 900, gastosOp: 2400, depreciacion: 150, intereses: 10, impuestos: 300, activos: 7000, activoCirc: 4200, pasivoCirc: 1300, deuda: 200, efectivo: 3200, capital: 5100, flujoOp: 1300, capex: 200 } },
  { id: "CEMEX0", nombre: "Cementos Altiplano, S.A.B.", sector: "Materiales", precio: 15.0, acciones: 4000, vol: 0.32, mu: 0.07, div: 0.3,
    desc: "Cementera ficticia muy sensible al ciclo económico y a la construcción.",
    ef: { ventas: 40000, costo: 28000, gastosOp: 6000, depreciacion: 2500, intereses: 1500, impuestos: 600, activos: 70000, activoCirc: 12000, pasivoCirc: 10000, deuda: 22000, efectivo: 3000, capital: 30000, flujoOp: 6500, capex: 3500 } },
  { id: "BANCA", nombre: "Banco Ahorro Popular, S.A.B.", sector: "Financiero", precio: 55.0, acciones: 2000, vol: 0.25, mu: 0.09, div: 3.0,
    desc: "Banco ficticio de crédito al consumo. Paga dividendos altos; sus resultados dependen de las tasas.",
    ef: { ventas: 30000, costo: 12000, gastosOp: 9000, depreciacion: 500, intereses: 0, impuestos: 2500, activos: 300000, activoCirc: 0, pasivoCirc: 0, deuda: 0, efectivo: 20000, capital: 45000, flujoOp: 7000, capex: 600 } },
  { id: "FARMA", nombre: "Farmacias Salud Total, S.A.B.", sector: "Salud", precio: 33.0, acciones: 900, vol: 0.20, mu: 0.08, div: 0.9,
    desc: "Cadena ficticia de farmacias y consultorios. Ventas defensivas, márgenes medios.",
    ef: { ventas: 22000, costo: 15400, gastosOp: 4300, depreciacion: 600, intereses: 250, impuestos: 420, activos: 15000, activoCirc: 6000, pasivoCirc: 4500, deuda: 3000, efectivo: 1200, capital: 7000, flujoOp: 1900, capex: 700 } },
  { id: "AEROX", nombre: "Aerolíneas Colibrí, S.A.B.", sector: "Transporte", precio: 9.0, acciones: 1200, vol: 0.55, mu: 0.06, div: 0,
    desc: "Aerolínea ficticia de bajo costo. Muy apalancada y sensible al precio del combustible.",
    ef: { ventas: 25000, costo: 20500, gastosOp: 2600, depreciacion: 1500, intereses: 900, impuestos: 0, activos: 32000, activoCirc: 5000, pasivoCirc: 8000, deuda: 18000, efectivo: 2500, capital: 3000, flujoOp: 2200, capex: 1800 } },
  { id: "MINAS", nombre: "Minera Sierra Plata, S.A.B.", sector: "Minería", precio: 64.0, acciones: 700, vol: 0.40, mu: 0.08, div: 2.0,
    desc: "Minera ficticia de plata y cobre. Sus ganancias suben y bajan con el precio de los metales.",
    ef: { ventas: 16000, costo: 9000, gastosOp: 1500, depreciacion: 1800, intereses: 300, impuestos: 1000, activos: 38000, activoCirc: 7000, pasivoCirc: 3000, deuda: 5000, efectivo: 4000, capital: 25000, flujoOp: 4800, capex: 2500 } },
  { id: "TELMX0", nombre: "Telecom Conecta, S.A.B.", sector: "Telecomunicaciones", precio: 14.0, acciones: 6000, vol: 0.22, mu: 0.07, div: 0.5,
    desc: "Operadora ficticia de telefonía e internet. Flujos estables, inversión constante en red.",
    ef: { ventas: 60000, costo: 30000, gastosOp: 12000, depreciacion: 9000, intereses: 3000, impuestos: 1800, activos: 120000, activoCirc: 20000, pasivoCirc: 18000, deuda: 50000, efectivo: 8000, capital: 35000, flujoOp: 18000, capex: 11000 } },
  { id: "FIBRA0", nombre: "Fibra Naves Industriales", sector: "Bienes raíces (FIBRA)", precio: 28.0, acciones: 1000, vol: 0.20, mu: 0.08, div: 2.2,
    desc: "FIBRA ficticia dueña de naves industriales rentadas a fábricas exportadoras. Reparte la mayor parte de lo que gana.",
    ef: { ventas: 4200, costo: 600, gastosOp: 400, depreciacion: 0, intereses: 700, impuestos: 0, activos: 50000, activoCirc: 2000, pasivoCirc: 1500, deuda: 16000, efectivo: 1500, capital: 32000, flujoOp: 2600, capex: 800 } },
  { id: "MODAS", nombre: "Moda Rápida Norte, S.A.B.", sector: "Consumo discrecional", precio: 21.0, acciones: 600, vol: 0.35, mu: 0.06, div: 0.4,
    desc: "Tiendas ficticias de ropa. Las ventas caen fuerte en recesiones y suben en épocas buenas.",
    ef: { ventas: 12000, costo: 6600, gastosOp: 4300, depreciacion: 400, intereses: 200, impuestos: 150, activos: 9000, activoCirc: 4500, pasivoCirc: 3800, deuda: 2500, efectivo: 600, capital: 3500, flujoOp: 900, capex: 400 } },
  { id: "AGUAS", nombre: "Aguas Purificadas Manantial, S.A.B.", sector: "Consumo básico", precio: 75.0, acciones: 250, vol: 0.16, mu: 0.07, div: 2.6,
    desc: "Embotelladora ficticia de agua y refrescos. Marca fuerte, crecimiento lento, dividendos estables.",
    ef: { ventas: 9000, costo: 4500, gastosOp: 2700, depreciacion: 450, intereses: 150, impuestos: 400, activos: 10000, activoCirc: 2500, pasivoCirc: 1700, deuda: 2000, efectivo: 800, capital: 6000, flujoOp: 1600, capex: 500 } }
];
// Índice ficticio de la Bolsa Escuela (para S10) y bono ficticio
BOLSA.activosExtra = [
  { id: "ETFBE", nombre: "ETF Índice Bolsa Escuela", sector: "ETF (las 12 empresas)", precio: 50, vol: 0.17, mu: 0.08, div: 1.0, desc: "ETF ficticio que replica a las 12 empresas de la Bolsa Escuela." },
  { id: "CETES", nombre: "Instrumento de deuda gubernamental a 28 días (simulado)", sector: "Renta fija", precio: 10, vol: 0.0, mu: 0.07, div: 0, desc: "Inversión de deuda simulada con tasa fija del 7 % anual (supuesta)." }
];
