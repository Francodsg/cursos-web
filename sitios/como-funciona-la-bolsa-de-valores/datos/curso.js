// Estructura del curso: niveles, módulos y registro de lecciones.
window.BOLSA = window.BOLSA || {};
BOLSA.niveles = [
  { n: 0, titulo: "Bienvenida", desc: "Conoce el curso, la web y el aviso: esto es educación, no asesoría.", examen: null },
  { n: 1, titulo: "Qué es la bolsa y qué se compra en ella", desc: "Historia, bolsas del mundo y de México, acciones, bonos, fondos, ETFs y otros instrumentos.", examen: "nivel-1" },
  { n: 2, titulo: "Cómo funciona el mercado y cómo se gana o pierde", desc: "Oferta y demanda, órdenes, libro de órdenes, precio, liquidez, volatilidad, índices, rendimientos, comisiones, impuestos e inflación.", examen: "nivel-2" },
  { n: 3, titulo: "Analizar: fundamental y técnico", desc: "Estados financieros, razones, valuación, ventajas competitivas, gráficas, velas, tendencias, soportes, resistencias e indicadores.", examen: "nivel-3" },
  { n: 4, titulo: "Invertir en la práctica", desc: "Brokers regulados en México, cómo abrir una cuenta, diversificación, riesgo, errores comunes y psicología del inversionista.", examen: "nivel-4" },
  { n: 5, titulo: "Casos reales y proyecto final", desc: "Éxitos y fracasos históricos, tu plan de inversión, el simulador de 12 meses y el examen final.", examen: "final" }
];

// quizMin: minutos del quiz; quizN: preguntas por intento; banco: tamaño mínimo del banco.
BOLSA.modulos = [
  { id: "M0", n: 0, nivel: 0, titulo: "Bienvenida y cómo usar el curso", quizMin: 15, quizN: 10, banco: 10, diagnostico: true,
    objetivo: "Conocer cómo está organizado el curso, usar las herramientas de la web y entender que es educación y no asesoría financiera.",
    actividades: ["Recorrido guiado: busca «PER», cambia el modo claro u oscuro y abre una calculadora.", "Lee y acepta el aviso educativo."],
    herramientas: ["C2"] },
  { id: "M1", n: 1, nivel: 1, titulo: "Qué es la bolsa de valores y su historia", quizMin: 25, quizN: 15, banco: 20,
    objetivo: "Explicar para qué sirve la bolsa, distinguir mercado primario y secundario, ubicar los hitos históricos e identificar a los actores del mercado mexicano.",
    actividades: ["Ordena 12 hitos en la [línea de tiempo](#/linea-de-tiempo).", "Mapa de actores: empareja a cada institución con su función (lección 1.9)."],
    herramientas: [] },
  { id: "M2", n: 2, nivel: 1, titulo: "Acciones y bonos", quizMin: 25, quizN: 15, banco: 20,
    objetivo: "Explicar qué es una acción y qué es un bono, sus derechos y riesgos, y por qué el precio de un bono baja cuando suben las tasas.",
    actividades: ["Compara dos empresas ficticias de la Bolsa Escuela.", "Calcula el rendimiento de un CETE a 28 días con la calculadora C10."],
    herramientas: ["S6", "C10"] },
  { id: "M3", n: 3, nivel: 1, titulo: "Fondos de inversión, ETFs y otros instrumentos", quizMin: 25, quizN: 15, banco: 20,
    objetivo: "Distinguir fondos y ETFs, comparar costos y elegir el instrumento según riesgo, rendimiento y liquidez.",
    actividades: ["Clasifica 15 productos financieros.", "Calcula cuánto se lleva una comisión del 1 % en 20 años con la calculadora C2."],
    herramientas: ["C2"] },
  { id: "M4", n: 4, nivel: 2, titulo: "Oferta, demanda y órdenes", quizMin: 25, quizN: 15, banco: 20,
    objetivo: "Leer un libro de órdenes, elegir el tipo de orden adecuado y explicar qué pasa desde el clic hasta la liquidación.",
    actividades: ["En el libro de órdenes interactivo, coloca 10 órdenes y predice a qué precio se ejecutan."],
    herramientas: ["S1", "S2", "S3"] },
  { id: "M5", n: 5, nivel: 2, titulo: "Precio, liquidez, volatilidad e índices", quizMin: 25, quizN: 15, banco: 20,
    objetivo: "Calcular el valor de mercado, interpretar la liquidez y la volatilidad, y explicar qué es un índice y qué mueve los precios.",
    actividades: ["Calcula la volatilidad de dos acciones ficticias.", "Arma un índice de 5 empresas ponderado por valor de mercado."],
    herramientas: ["C11", "C12"] },
  { id: "M6", n: 6, nivel: 2, titulo: "Cómo se gana y cómo se pierde dinero", quizMin: 30, quizN: 20, banco: 25,
    objetivo: "Calcular el rendimiento total, anualizado y real, restar comisiones, IVA e impuestos en México y explicar las formas de perder dinero.",
    actividades: ["Con la inversión de Diego, pasa de la ganancia bruta a la ganancia real neta después de comisiones, impuestos e inflación."],
    herramientas: ["C1", "C2", "C3", "C4", "C5", "C6", "C16"] },
  { id: "M7", n: 7, nivel: 3, titulo: "Análisis fundamental I: los estados financieros", quizMin: 30, quizN: 20, banco: 25,
    objetivo: "Encontrar y leer los tres estados financieros, calcular márgenes, rentabilidad y endeudamiento, y detectar señales de alerta.",
    actividades: ["Lee los estados de tres empresas de la Bolsa Escuela y calcula 8 razones financieras."],
    herramientas: ["C8"] },
  { id: "M8", n: 8, nivel: 3, titulo: "Análisis fundamental II: valuación y calidad", quizMin: 30, quizN: 20, banco: 25,
    objetivo: "Usar el PER y otros múltiplos, evaluar el crecimiento y las ventajas competitivas, y estimar el valor con flujos descontados y margen de seguridad.",
    actividades: ["Llena la ficha fundamental (lección 8.9) de una empresa ficticia y luego de una real."],
    herramientas: ["C7", "C9"] },
  { id: "M9", n: 9, nivel: 3, titulo: "Análisis técnico I: gráficas, velas, tendencias, soportes y resistencias", quizMin: 25, quizN: 15, banco: 20,
    objetivo: "Leer gráficas y velas, trazar tendencias, soportes y resistencias, y conocer los límites del análisis técnico según la evidencia.",
    actividades: ["Dibuja tendencias y soportes sobre 5 series ficticias en el simulador S4 y compáralos con la solución."],
    herramientas: ["S4"] },
  { id: "M10", n: 10, nivel: 3, titulo: "Análisis técnico II: indicadores", quizMin: 25, quizN: 15, banco: 20,
    objetivo: "Calcular e interpretar medias móviles, RSI, MACD y Bandas de Bollinger, y combinar análisis fundamental y técnico sin sobreajustar.",
    actividades: ["Prueba una regla de medias móviles en el simulador S5 y compárala, después de comisiones, con comprar y mantener."],
    herramientas: ["S5"] },
  { id: "M11", n: 11, nivel: 4, titulo: "Brokers y cómo empezar en México", quizMin: 30, quizN: 20, banco: 25,
    objetivo: "Verificar que un intermediario esté regulado, comparar costos y requisitos, entender la apertura de una cuenta y hacer una primera compra simulada.",
    actividades: ["Lista de verificación de 12 puntos para elegir broker.", "[Detector de fraudes](#/herramientas/fraudes) con 15 anuncios ficticios."],
    herramientas: ["S9", "comparador", "fraudes"] },
  { id: "M12", n: 12, nivel: 4, titulo: "Diversificación y manejo del riesgo", quizMin: 30, quizN: 20, banco: 25,
    objetivo: "Determinar tu perfil y horizonte, construir una cartera diversificada, rebalancearla y dimensionar cada posición.",
    actividades: ["Responde el [cuestionario de perfil](#/herramientas/perfil).", "Arma una cartera para Diego y otra propia, simulada."],
    herramientas: ["S7", "C13", "C14", "C15", "perfil"] },
  { id: "M13", n: 13, nivel: 4, titulo: "Errores comunes de principiantes", quizMin: 25, quizN: 15, banco: 20,
    objetivo: "Reconocer y evitar los 20 errores más frecuentes de quien empieza a invertir.",
    actividades: ["Autodiagnóstico «¿Cuáles cometo yo?» con plan de corrección (lección 13.8)."],
    herramientas: [] },
  { id: "M14", n: 14, nivel: 4, titulo: "Psicología del inversionista", quizMin: 25, quizN: 15, banco: 20,
    objetivo: "Identificar emociones y sesgos, y crear reglas y un diario de inversión para decidir con disciplina.",
    actividades: ["Test de sesgos (lección 14.6).", "Empieza tu [diario de inversión](#/herramientas/diario)."],
    herramientas: ["S8", "diario"] },
  { id: "M15", n: 15, nivel: 5, titulo: "Casos reales: éxitos y fracasos", quizMin: 30, quizN: 20, banco: 25,
    objetivo: "Analizar casos históricos con un método de 6 preguntas y extraer lecciones aplicables.",
    actividades: ["Aplica el método de 6 preguntas a una empresa que tú elijas."],
    herramientas: [] },
  { id: "M16", n: 16, nivel: 5, titulo: "Proyecto final", quizMin: 60, quizN: 40, banco: 0, final: true,
    objetivo: "Integrar todo el curso en un plan de inversión personal, una cartera simulada de 12 meses y una ficha de análisis, y aprobar el examen final.",
    actividades: ["[Plan de inversión](#/herramientas/plan).", "[Simulador de 12 meses](#/simuladores/S10).", "[Rúbrica del proyecto](#/proyecto)."],
    herramientas: ["S10", "plan", "diario"] }
];

BOLSA.lecciones = {}; // id de módulo -> arreglo de lecciones
BOLSA.bancos = {};    // id de módulo -> banco de preguntas
BOLSA.examenes = BOLSA.examenes || {};
BOLSA.exMin = { "nivel-1": 40, "nivel-2": 40, "nivel-3": 40, "nivel-4": 40 };

function registrarModulo(id, lecciones, banco) {
  BOLSA.lecciones[id] = lecciones;
  BOLSA.bancos[id] = banco || [];
}
BOLSA.modulo = function (id) { return BOLSA.modulos.find(function (m) { return m.id === id; }); };
