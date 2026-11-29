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
