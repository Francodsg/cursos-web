// Exámenes de nivel (25 preguntas) y examen final (40 preguntas).
window.BOLSA = window.BOLSA || {};
BOLSA.examenes = BOLSA.examenes || {};

BOLSA.examenes["nivel-1"] = [
  ["¿Qué distingue a una bolsa de valores de un tianguis?", ["Que no tiene precios", "Que es un mercado organizado y regulado de valores, con intermediarios autorizados", "Que solo opera de noche", "Que es del gobierno"], 1, "La bolsa tiene reglas, información obligatoria y supervisión."],
  ["Cuando Diego compra acciones en su app a otro inversionista, ¿quién recibe su dinero?", ["La empresa", "El inversionista que vende", "La CNBV", "Indeval"], 1, "Es mercado secundario."],
  ["¿Por qué el mercado secundario es importante para las empresas aunque no les dé dinero?", ["Porque fija sus impuestos", "Porque su liquidez hace que los inversionistas quieran comprar en las emisiones", "Porque elige a sus directores", "No es importante"], 1, "Sin posibilidad de vender, pocos invertirían."],
  ["La VOC (1602) es importante porque…", ["Fue el primer banco central", "Fue la primera empresa con acciones negociadas de forma continua", "Inventó los CETES", "Fundó la NYSE"], 1, "Sus acciones se negociaban en Ámsterdam."],
  ["¿Qué enseñan la burbuja de los Mares del Sur (1720) y la de las puntocom (2000)?", ["Que lo que sube siempre sigue subiendo", "Que la euforia puede llevar los precios muy por encima del valor", "Que las bolsas no tienen riesgo", "Que hay que usar apalancamiento"], 1, "Ambas terminaron en caídas enormes."],
  ["¿En qué año empezó a operar BIVA?", ["1975", "1999", "2008", "2018"], 3, "Segunda bolsa de México."],
  ["¿Qué institución custodia los valores y liquida las operaciones en México?", ["Indeval", "CONDUSEF", "SAT", "AMIB"], 0, "Depósito central de valores."],
  { t: "num", p: "Una inversión cae 40 %. ¿Qué porcentaje debe subir para recuperar su valor original?", r: 66.67, u: "%", tol: 0.01, e: "1 ÷ 0.60 − 1 ≈ 66.67 %." },
  ["Un accionista, sin usar dinero prestado, puede perder como máximo…", ["Lo que invirtió", "El doble de lo invertido", "Todo su patrimonio", "Nada"], 0, "Responsabilidad limitada."],
  ["¿Quién decide si se paga un dividendo?", ["La asamblea de accionistas", "La bolsa", "La CNBV", "Cada accionista"], 0, "La asamblea lo decreta."],
  ["Un ADR es…", ["Un bono del gobierno", "Un certificado en EE. UU. que representa acciones de una empresa extranjera", "Un ETF mexicano", "Un impuesto"], 1, "Se negocia en dólares en EE. UU."],
  ["En una OPI primaria, el dinero va a…", ["Los fundadores que venden", "La empresa", "La CNBV", "El colocador"], 1, "La empresa emite acciones nuevas."],
  ["Tras un split de 5 × 1, tu inversión…", ["Vale 5 veces más", "Vale lo mismo", "Vale una quinta parte", "Desaparece"], 1, "Más acciones a menor precio, mismo valor."],
  { t: "num", p: "Tienes 1,000 acciones de una empresa con 10 millones de acciones. Emite 2.5 millones nuevas y no compras. ¿Qué porcentaje tienes ahora?", r: 0.008, u: "%", tol: 0.01, e: "1,000 ÷ 12,500,000 = 0.008 %." },
  ["Un bono cupón cero…", ["Paga cupones mensuales", "Se compra con descuento y paga su valor nominal al vencer", "Nunca vence", "Es una acción"], 1, "Como los CETES."],
  { t: "num", p: "Calcula el precio de un CETE de $10 a 28 días con rendimiento anual de 8 % (años de 360 días).", r: 9.9381, u: "$", tol: 0.0005, e: "10 ÷ (1 + 0.08 × 28 ÷ 360) = 10 ÷ 1.006222 ≈ $9.9381." },
  ["¿Qué valor gubernamental protege contra la inflación?", ["Udibonos", "CETES", "Bonos M", "Bondes"], 0, "Están en UDIS."],
  ["Si las tasas de mercado suben, ¿qué bono baja más de precio?", ["CETE a 28 días", "Bono M a 30 años", "Bonde", "Todos igual"], 1, "Mayor plazo, mayor duración."],
  ["¿Qué calificación es la última del grado de inversión?", ["AA", "BBB−", "BB+", "B"], 1, "De BBB− hacia arriba."],
  ["Dos series del mismo fondo rinden distinto porque…", ["Tienen comisiones distintas", "Invierten en cosas distintas", "Una es pública", "No es posible"], 0, "La cartera es la misma."],
  ["La mayoría de los fondos activos de acciones, en periodos largos…", ["Supera a su índice", "Rinde menos que su índice después de costos", "Iguala exactamente al índice", "No tiene índice de referencia"], 1, "Según los reportes SPIVA."],
  ["Un ETF apalancado 2× es adecuado para mantener 10 años.", ["Verdadero", "Falso"], 1, "Su réplica diaria lo hace perder en mercados volátiles."],
  ["Una FIBRA debe distribuir al menos…", ["50 % de su resultado fiscal", "95 % de su resultado fiscal", "100 % de sus rentas brutas", "Nada"], 1, "Según la Ley del ISR (verifica la regla vigente)."],
  ["Quien compra una opción puede perder como máximo…", ["La prima pagada", "Todo su patrimonio", "El valor del subyacente", "Nada"], 0, "Quien la vende sí puede perder más."],
  ["¿Qué instrumento encaja con un fondo de emergencia?", ["CETES cortos o fondo de deuda con liquidez diaria", "Acciones de una sola empresa", "Futuros", "Udibonos a 30 años"], 0, "Liquidez y bajo riesgo."]
];

BOLSA.examenes["nivel-2"] = [
  ["El precio que ves de una acción es…", ["El valor real de la empresa", "El de la última operación entre comprador y vendedor", "Un precio fijado por la bolsa", "El promedio del día"], 1, "Último acuerdo."],
  ["¿Por qué una acción puede bajar aunque la empresa haya ganado más que el año pasado?", ["Por error del sistema", "Porque ganó menos de lo que se esperaba", "Porque pagó dividendos", "Porque la bolsa cerró temprano"], 1, "El precio refleja expectativas."],
  ["Si quieres comprar de inmediato, pagas…", ["La postura de compra (bid)", "La postura de venta (ask)", "El cierre de ayer", "El punto medio"], 1, "Compras a lo que piden los vendedores."],
  { t: "num", p: "Bid $30.00 y ask $30.30. ¿Cuál es el diferencial como porcentaje del ask?", r: 0.99, u: "%", tol: 0.01, e: "0.30 ÷ 30.30 ≈ 0.99 %." },
  { t: "num", p: "Ventas en el libro: 300 a $15.00 y 500 a $15.10. Compras 600 a mercado. ¿Precio promedio?", r: 15.05, u: "$", tol: 0.001, e: "(300 × 15 + 300 × 15.10) ÷ 600 = $15.05." },
  ["¿Qué regla decide qué orden se ejecuta primero en el libro?", ["Tamaño", "Precio y luego tiempo de llegada", "Antigüedad del cliente", "Al azar"], 1, "Prioridad precio-tiempo."],
  ["Una orden limitada garantiza…", ["La ejecución", "El precio límite", "Una ganancia", "Que no hay comisión"], 1, "Puede no ejecutarse."],
  ["Un stop de venta ante un hueco a la baja puede…", ["No activarse nunca", "Ejecutarse muy por debajo del precio de activación", "Comprar más acciones", "Garantizar el precio"], 1, "Se convierte en orden a mercado."],
  ["¿Qué pasa con una orden del día no ejecutada?", ["Se cancela al cierre", "Dura un mes", "Se ejecuta mañana", "Se vuelve a mercado"], 0, "Vigencia de una sesión."],
  ["En la subasta de apertura…", ["Se acumulan órdenes y se fija un precio que maximiza lo negociado", "No se aceptan órdenes", "Solo operan bonos", "Se pagan dividendos"], 0, "Precio único de apertura."],
  ["Desde mayo de 2024, las acciones en México se liquidan en…", ["T+0", "T+1", "T+2", "T+3"], 1, "Verifica en Indeval."],
  { t: "num", p: "Una empresa tiene 500 millones de acciones a $36. ¿Valor de mercado en millones?", r: 18000, u: "millones", tol: 0.001, e: "36 × 500 = 18,000 millones." },
  ["Valor de la empresa = …", ["Valor de mercado + deuda − efectivo", "Ventas × 2", "Precio × utilidad", "Activos totales"], 0, "Incluye la deuda neta."],
  ["Un diferencial amplio y poco volumen indican…", ["Alta liquidez", "Baja liquidez", "Bajo riesgo", "Dividendo alto"], 1, "Riesgo de liquidez."],
  { t: "num", p: "Una volatilidad diaria de 2 %, anualizada con √252 ≈ 15.87, es aproximadamente…", r: 31.75, u: "%", tol: 0.01, e: "2 × 15.87 ≈ 31.75 %." },
  ["En un índice ponderado por valor de mercado, pesan más…", ["Las empresas más grandes", "Las de precio por acción más alto", "Todas igual", "Las más nuevas"], 0, "Por tamaño ajustado por flotación."],
  ["Un mercado bajista suele definirse como una caída de…", ["5 %", "10 %", "20 % o más", "50 % o más"], 2, "Por convención."],
  ["Si Banxico sube su tasa, los CETES nuevos…", ["Rinden más", "Rinden menos", "No cambian", "Dejan de existir"], 0, "Siguen a las tasas de corto plazo."],
  ["Operar con información privilegiada está…", ["Permitido si ganas poco", "Prohibido por la Ley del Mercado de Valores", "Permitido a los empleados", "Permitido después de las 15:00"], 1, "También recomendarla o revelarla."],
  { t: "num", p: "Una inversión ganó 21 % en total en 2 años. ¿Rendimiento anualizado?", r: 10, u: "%", tol: 0.01, e: "1.21^(1/2) − 1 = 10 %." },
  ["Para cobrar un dividendo debes comprar…", ["Antes de la fecha ex-dividendo", "El día de pago", "Después del pago", "Cualquier día del año"], 0, "Desde la ex-dividendo ya no hay derecho."],
  { t: "num", p: "Compras $600 con comisión de 0.25 % y mínimo de $10, más IVA de 16 %. ¿Cuánto pagas de comisión con IVA?", r: 11.6, u: "$", tol: 0.001, e: "0.25 % de 600 = 1.50 < 10 → mínimo $10 × 1.16 = $11.60." },
  ["Según la regla general explicada en el curso, el ISR sobre ventas de acciones en bolsa mexicana se calcula…", ["Sobre cada venta con ganancia sin restar pérdidas", "Al 10 % sobre la ganancia neta del año", "Al 16 % sobre lo vendido", "No existe"], 1, "Verifica la regla vigente con el SAT."],
  { t: "num", p: "Rendimiento nominal 7 % e inflación 5 %. ¿Rendimiento real exacto?", r: 1.905, u: "%", tol: 0.01, e: "1.07 ÷ 1.05 − 1 ≈ 1.905 %." },
  ["¿Qué convierte una pérdida temporal en permanente?", ["Mantener un índice diversificado", "Vender en pánico o ser obligado a cerrar por apalancamiento", "Reinvertir dividendos", "Rebalancear"], 1, "La conducta y la deuda."]
];
