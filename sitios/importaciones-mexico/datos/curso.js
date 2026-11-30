// Estructura del curso: niveles, módulos y lecciones (título, minutos, ★ = ruta exprés).
// El texto de cada lección está en datos/modulo-XX.js.
(function () {
  "use strict";
  // Cada lección: [número, título, minutos, esencial(1/0)]
  var M = [
    { id: 0, nivel: 0, titulo: "Bienvenida y cómo usar el curso", icono: "👋", objetivo: "Conocer el curso, las herramientas de la web y aprender a verificar las cifras que cambian.", quizN: 10, quizMin: 15, diagnostico: true,
      actividad: "Recorrido guiado por la web y elección de una ruta de estudio.",
      lec: [[1, "Qué aprenderás", 15, 1], [2, "Cómo estudiar con esta web", 15, 0], [3, "Cifras que cambian y cómo verificarlas", 25, 1]] },
    { id: 1, nivel: 1, titulo: "Qué es importar", icono: "🌎", objetivo: "Explicar qué es importar, las formas legales de traer mercancía a México y el recorrido general de una importación.", quizN: 15, quizMin: 25,
      actividad: "Dibujar el recorrido de un producto que tengas en casa desde su fábrica hasta tu ciudad.",
      lec: [[1, "Qué es importar y exportar", 30, 1], [2, "Qué importa México y de dónde", 35, 0], [3, "Formas de traer mercancía", 35, 1], [4, "Vocabulario esencial", 30, 1], [5, "El viaje de una mercancía en 10 pasos", 40, 1], [6, "Las aduanas de México", 35, 0], [7, "Breve historia del comercio exterior de México", 30, 0], [8, "¿Importar como persona física o moral?", 35, 0]] },
    { id: 2, nivel: 1, titulo: "Quiénes participan", icono: "🤝", objetivo: "Identificar a cada actor de una importación, qué hace y qué responsabilidad tiene.", quizN: 15, quizMin: 25,
      actividad: "Mapa de actores interactivo: une a cada participante con su función.",
      lec: [[1, "El importador y sus obligaciones", 35, 1], [2, "Agente y agencia aduanal", 45, 1], [3, "La ANAM y el SAT", 35, 1], [4, "Transportistas y agentes de carga", 40, 0], [5, "Recintos fiscalizados y maniobristas", 35, 0], [6, "Bancos y pago electrónico", 30, 0], [7, "Autoridades reguladoras", 40, 1], [8, "Aseguradoras, inspectores y verificadores", 30, 0]] },
    { id: 3, nivel: 1, titulo: "Marco legal", icono: "⚖️", objetivo: "Ubicar las leyes, reglas y anexos que rigen una importación y aprender a consultarlos en fuentes oficiales.", quizN: 15, quizMin: 25,
      actividad: "Taller: encontrar en el DOF y en el portal del SAT la regla y el anexo vigentes de un tema.",
      lec: [[1, "La pirámide normativa", 35, 1], [2, "La Ley Aduanera y su reforma 2026", 45, 1], [3, "Reglamento y Reglas Generales de Comercio Exterior", 40, 0], [4, "LIGIE y TIGIE", 35, 1], [5, "Ley de Comercio Exterior", 35, 0], [6, "Leyes fiscales que tocan la importación", 40, 0], [7, "Ley de Infraestructura de la Calidad", 30, 0], [8, "Consultar fuentes oficiales", 40, 1]] },
    { id: 4, nivel: 1, titulo: "Requisitos para empezar", icono: "📋", objetivo: "Preparar los registros que exige la autoridad para importar: RFC, e.firma, padrón y agente aduanal.", quizN: 15, quizMin: 25,
      actividad: "Completar la lista interactiva del importador nuevo con tu situación real o la de un caso.",
      lec: [[1, "RFC, régimen fiscal y domicilio", 35, 1], [2, "e.firma, buzón tributario y opinión de cumplimiento", 35, 1], [3, "El padrón de importadores", 35, 1], [4, "Inscripción en el padrón paso a paso", 45, 1], [5, "Padrón de sectores específicos", 40, 0], [6, "Suspensión del padrón", 40, 0], [7, "Elegir agente aduanal y el encargo conferido", 40, 1], [8, "Cuándo no se necesita padrón", 35, 0], [9, "Lista del importador nuevo", 30, 0]] },
    { id: 5, nivel: 2, titulo: "Clasificación arancelaria", icono: "🔢", objetivo: "Clasificar una mercancía en la TIGIE con las reglas de interpretación y saber qué depende de esa clasificación.", quizN: 15, quizMin: 25,
      actividad: "Clasificar 6 productos con el clasificador guiado y comprobar el capítulo en la tarifa.",
      lec: [[1, "Qué es la fracción arancelaria y por qué lo decide todo", 30, 1], [2, "El Sistema Armonizado", 40, 1], [3, "Fracción de 8 dígitos y NICO", 35, 1], [4, "Las 6 Reglas Generales de Interpretación", 50, 1], [5, "Notas legales y notas explicativas", 40, 0], [6, "Clasificar paso a paso", 55, 1], [7, "Consultar la TIGIE", 40, 1], [8, "Consulta formal de clasificación", 30, 0], [9, "Errores de clasificación", 35, 0]] },
    { id: 6, nivel: 2, titulo: "Documentos de la importación", icono: "📄", objetivo: "Reconocer, revisar y relacionar los documentos de una importación, del pedido al pedimento.", quizN: 20, quizMin: 30,
      actividad: "Encontrar los 8 errores de una factura comercial ficticia.",
      lec: [[1, "Mapa de documentos", 30, 1], [2, "La factura comercial", 45, 1], [3, "La lista de empaque", 30, 0], [4, "El conocimiento de embarque (BL)", 45, 1], [5, "La guía aérea", 30, 0], [6, "La Carta Porte", 40, 0], [7, "La prueba de origen", 40, 1], [8, "La Manifestación de Valor Electrónica", 45, 1], [9, "El pedimento campo por campo", 60, 1], [10, "Documentos de regulaciones", 35, 0], [11, "Expediente y conservación", 30, 0]] },
    { id: 7, nivel: 2, titulo: "Valor en aduana", icono: "💲", objetivo: "Determinar el valor en aduana con el valor de transacción y sus ajustes, y convertirlo a pesos.", quizN: 15, quizMin: 25,
      actividad: "Calcular el valor en aduana de tres facturas con distintos Incoterms en la calculadora C2.",
      lec: [[1, "Qué es el valor en aduana", 35, 1], [2, "El valor de transacción", 40, 1], [3, "Los incrementables", 45, 1], [4, "Lo que no se suma", 30, 0], [5, "Los métodos secundarios", 40, 0], [6, "Vinculación y precios estimados", 35, 0], [7, "El tipo de cambio", 30, 0]] },
    { id: 8, nivel: 2, titulo: "Impuestos y costos", icono: "🧮", objetivo: "Calcular en el orden correcto todas las contribuciones y costos de una importación.", quizN: 20, quizMin: 30,
      actividad: "Calcular a mano y luego con el simulador S1 el costo completo de un pedido.",
      lec: [[1, "Todo lo que pagas al importar", 35, 1], [2, "El impuesto general de importación (IGI)", 40, 1], [3, "Aranceles 2026 a países sin tratado", 40, 1], [4, "El derecho de trámite aduanero (DTA)", 35, 1], [5, "El IVA en la importación", 45, 1], [6, "El IEPS en la importación", 40, 0], [7, "Cuotas compensatorias", 35, 0], [8, "Prevalidación y otros cargos", 25, 0], [9, "Costos logísticos", 45, 1], [10, "Honorarios y gastos del agente aduanal", 35, 0], [11, "Cálculo completo en el orden correcto", 60, 1]] },
    { id: 9, nivel: 2, titulo: "Incoterms 2020", icono: "🚢", objetivo: "Elegir el Incoterm adecuado y entender qué costos y riesgos asume cada parte.", quizN: 15, quizMin: 25,
      actividad: "Comparar en la calculadora C3 un mismo pedido en EXW, FOB, CIF y DAP.",
      lec: [[1, "Qué son los Incoterms", 30, 1], [2, "Riesgo frente a costo", 35, 1], [3, "EXW y FCA", 40, 0], [4, "CPT y CIP", 35, 0], [5, "DAP, DPU y DDP", 40, 0], [6, "Los términos marítimos: FAS, FOB, CFR y CIF", 45, 1], [7, "Cuál conviene al importar de China y de EE. UU.", 40, 1], [8, "Incoterms y valor en aduana", 35, 0]] },
    { id: 10, nivel: 3, titulo: "Transporte internacional", icono: "🚛", objetivo: "Elegir el modo de transporte y calcular volumen, peso cobrable y tiempos de una importación.", quizN: 20, quizMin: 30,
      actividad: "Calcular en C5 cuántas cajas caben en un contenedor de 20 pies y comparar modos en C4.",
      lec: [[1, "Elegir el modo de transporte", 35, 1], [2, "Marítimo: contenedor completo o consolidado", 45, 1], [3, "Navieras, tarifas y recargos", 40, 0], [4, "Los puertos de México", 40, 1], [5, "Transporte aéreo", 40, 0], [6, "Transporte terrestre desde EE. UU.", 45, 1], [7, "Ferrocarril y transporte multimodal", 30, 0], [8, "Peso volumétrico, metros cúbicos y estiba", 45, 1], [9, "El seguro de carga", 35, 0], [10, "Tiempos de tránsito y planeación", 35, 0]] },
    { id: 11, nivel: 3, titulo: "El despacho aduanero paso a paso", icono: "🚦", objetivo: "Seguir el despacho de importación de principio a fin, incluido el semáforo y el reconocimiento.", quizN: 20, quizMin: 30,
      actividad: "Completar el simulador de despacho S2 sin errores.",
      lec: [[1, "Llegada, descarga y manifiesto", 35, 1], [2, "La revisión previa", 35, 0], [3, "Preparar y validar el pedimento", 40, 1], [4, "El pago electrónico", 30, 0], [5, "Modulación y semáforo", 40, 1], [6, "El reconocimiento aduanero", 45, 1], [7, "Incidencias y PAMA", 45, 1], [8, "Desaduanamiento y salida del recinto", 30, 0], [9, "Rectificar un pedimento", 35, 0], [10, "El despacho en la frontera terrestre", 40, 0], [11, "Simulación completa del despacho", 50, 1]] },
    { id: 12, nivel: 3, titulo: "De la compra a la entrega, por país", icono: "🗺️", objetivo: "Planear una importación completa desde los principales países proveedores de México.", quizN: 15, quizMin: 25,
      actividad: "Armar la línea de tiempo de una compra en China y otra en Texas.",
      lec: [[1, "China: ruta, tiempos, costos y documentos", 60, 1], [2, "China: aranceles 2026 y opciones legales", 45, 1], [3, "Estados Unidos por camión", 55, 1], [4, "Estados Unidos: el T-MEC en la práctica", 40, 1], [5, "Canadá", 30, 0], [6, "La Unión Europea", 45, 0], [7, "Asia con tratado y sin tratado", 45, 0], [8, "Latinoamérica", 40, 0]] },
    { id: 13, nivel: 3, titulo: "Regímenes aduaneros", icono: "🏷️", objetivo: "Distinguir los regímenes aduaneros y elegir el adecuado, incluidas paquetería y franquicia.", quizN: 20, quizMin: 30,
      actividad: "Comparar en C13 si conviene traer un pedido por paquetería o por importación formal.",
      lec: [[1, "Qué es un régimen aduanero", 30, 0], [2, "La importación definitiva", 35, 1], [3, "La importación temporal", 35, 0], [4, "El programa IMMEX", 45, 0], [5, "El depósito fiscal", 35, 0], [6, "El tránsito de mercancías", 30, 0], [7, "Recinto fiscalizado estratégico y otros regímenes", 30, 0], [8, "Mensajería y paquetería", 50, 1], [9, "Pasajeros y franquicia", 35, 0], [10, "Compras en plataformas en línea", 40, 1]] },
    { id: 14, nivel: 4, titulo: "Tratados comerciales de México", icono: "🌐", objetivo: "Conocer la red de tratados de México y saber cuándo un tratado reduce el arancel.", quizN: 15, quizMin: 25,
      actividad: "Buscar en el mapa de tratados qué preferencia tendría un producto según el país de origen.",
      lec: [[1, "Qué es un tratado de libre comercio", 35, 1], [2, "La red de tratados de México", 40, 1], [3, "El T-MEC", 45, 1], [4, "La revisión del T-MEC de 2026", 35, 0], [5, "La Unión Europea: TLCUEM y Acuerdo Global Modernizado", 40, 0], [6, "El CPTPP", 40, 0], [7, "Alianza del Pacífico, Japón y AELC", 35, 0], [8, "Centroamérica, Israel, Uruguay, Panamá y ALADI", 35, 0], [9, "Países sin tratado: PROSEC y Regla Octava", 45, 1]] },
    { id: 15, nivel: 4, titulo: "Reglas de origen", icono: "🧬", objetivo: "Determinar si una mercancía es originaria y cómo se demuestra el origen.", quizN: 15, quizMin: 25,
      actividad: "Resolver tres casos de origen con el árbol de decisión y la calculadora C12.",
      lec: [[1, "Qué es el origen", 35, 1], [2, "Mercancías totalmente obtenidas", 30, 0], [3, "El cambio de clasificación arancelaria", 45, 1], [4, "El valor de contenido regional", 50, 1], [5, "De minimis, acumulación y tolerancias", 35, 0], [6, "La certificación de origen del T-MEC", 45, 1], [7, "Pruebas de origen de otros tratados", 35, 0], [8, "La verificación de origen", 35, 0], [9, "Ejercicios integrales de origen", 50, 1]] },
    { id: 16, nivel: 4, titulo: "Regulaciones y restricciones no arancelarias", icono: "🚧", objetivo: "Identificar permisos, avisos, cupos y cuotas compensatorias que aplican a una fracción.", quizN: 15, quizMin: 25,
      actividad: "Consultar en SNICE las regulaciones de tres fracciones y anotarlas.",
      lec: [[1, "Qué son las regulaciones no arancelarias", 35, 1], [2, "Permisos previos de la Secretaría de Economía", 35, 0], [3, "Avisos automáticos", 30, 0], [4, "Cupos", 30, 0], [5, "Cuotas compensatorias y antidumping", 40, 0], [6, "Cómo saber qué regulaciones aplican", 45, 1], [7, "Los anexos de las RGCE relacionados", 30, 0], [8, "Dónde se demuestra el cumplimiento", 30, 0]] },
    { id: 17, nivel: 4, titulo: "Normas Oficiales Mexicanas (NOM)", icono: "✅", objetivo: "Saber si un producto debe cumplir una NOM, cuál y cómo se demuestra en la importación.", quizN: 20, quizMin: 30,
      actividad: "Recorrer el árbol de decisión de NOM con cinco productos.",
      lec: [[1, "Qué es una NOM", 35, 1], [2, "¿Mi producto lleva NOM?", 45, 1], [3, "NOM-050-SCFI: etiquetado general", 40, 1], [4, "NOM-051: alimentos y bebidas", 45, 1], [5, "NOM-004 (textiles) y NOM-020 (piel y calzado)", 40, 0], [6, "Seguridad eléctrica y electrónica", 40, 0], [7, "Eficiencia energética", 30, 0], [8, "Telecomunicaciones y juguetes", 35, 0], [9, "Certificados, unidades de verificación y etiquetado en almacén", 45, 1], [10, "Ejercicios de NOM", 40, 0]] },
    { id: 18, nivel: 4, titulo: "Permisos especiales y mercancías prohibidas", icono: "⛔", objetivo: "Reconocer qué mercancías requieren permisos de otras dependencias y cuáles están prohibidas.", quizN: 20, quizMin: 30,
      actividad: "Clasificar 12 mercancías en libres, reguladas o prohibidas.",
      lec: [[1, "Mapa de autoridades", 30, 0], [2, "COFEPRIS", 50, 1], [3, "SADER y SENASICA", 45, 1], [4, "SEMARNAT", 40, 0], [5, "SEDENA", 30, 0], [6, "Energía: hidrocarburos y petrolíferos", 30, 0], [7, "Otras autoridades", 30, 0], [8, "Mercancías prohibidas", 40, 1], [9, "Mercancía usada y vehículos", 45, 0], [10, "Muestras y mercancía sin valor comercial", 30, 0]] },
    { id: 19, nivel: 5, titulo: "Qué importar y qué conviene", icono: "💡", objetivo: "Elegir un producto con buenas probabilidades: demanda, margen, regulaciones y riesgos.", quizN: 15, quizMin: 25,
      actividad: "Evaluar tres ideas de producto con la matriz de criterios.",
      lec: [[1, "Lo que más importa México", 40, 0], [2, "Cómo es un buen producto para importar", 45, 1], [3, "Lo que suele convenir al empezar", 40, 1], [4, "Lo que no conviene al empezar", 40, 1], [5, "Demanda y competencia", 45, 0], [6, "Validar el margen antes de comprar", 45, 1], [7, "Marcas y propiedad intelectual", 35, 0], [8, "La importación piloto", 40, 0]] },
    { id: 20, nivel: 5, titulo: "Elegir y verificar proveedores", icono: "🔍", objetivo: "Encontrar proveedores, verificarlos y controlar la calidad antes de pagar el saldo.", quizN: 15, quizMin: 25,
      actividad: "Revisar un proveedor ficticio con el verificador C16.",
      lec: [[1, "Dónde buscar proveedores", 40, 1], [2, "Fabricante o comercializadora", 35, 0], [3, "Verificar a la empresa", 45, 1], [4, "15 señales de alerta", 40, 1], [5, "Las muestras", 35, 0], [6, "La inspección antes del embarque", 40, 1], [7, "Agentes de compra", 30, 0], [8, "Proveedores en Estados Unidos", 35, 0], [9, "Una relación de largo plazo", 30, 0]] },
    { id: 21, nivel: 5, titulo: "Negociar, contratar y pagar", icono: "✍️", objetivo: "Negociar condiciones, formalizarlas por escrito y pagar con el menor riesgo posible.", quizN: 15, quizMin: 25,
      actividad: "Redactar una orden de compra con la plantilla y revisarla con la lista de control.",
      lec: [[1, "Preparar la negociación", 35, 0], [2, "Pedido mínimo, precio y plazos", 40, 1], [3, "Cotización y factura proforma", 35, 1], [4, "El contrato de compraventa internacional", 45, 1], [5, "Formas de pago", 45, 1], [6, "El riesgo cambiario", 40, 0], [7, "Comunicarse con proveedores de otras culturas", 30, 0], [8, "Reclamaciones y disputas", 35, 0], [9, "Plantillas", 30, 0]] },
    { id: 22, nivel: 5, titulo: "Costeo y precio de venta", icono: "📈", objetivo: "Calcular el costo puesto en bodega por pieza, fijar el precio y medir la sensibilidad del margen.", quizN: 15, quizMin: 25,
      actividad: "Comparar tres escenarios en el simulador S1 y elegir el mejor.",
      lec: [[1, "El costo puesto en bodega", 45, 1], [2, "Prorrateo por pieza", 40, 1], [3, "Precio de venta y margen", 40, 1], [4, "El flujo de efectivo de una importación", 40, 0], [5, "Comparar escenarios", 45, 0], [6, "Análisis de sensibilidad", 40, 0], [7, "Financiar una importación", 30, 0], [8, "Taller con el simulador", 50, 1]] },
    { id: 23, nivel: 5, titulo: "Después de importar: fiscal y contable", icono: "🧾", objetivo: "Usar el pedimento como comprobante, acreditar el IVA y cumplir las obligaciones posteriores.", quizN: 15, quizMin: 25,
      actividad: "Armar el calendario de obligaciones de una empresa importadora pequeña.",
      lec: [[1, "El pedimento como comprobante", 35, 1], [2, "Acreditar el IVA de la importación", 40, 1], [3, "Deducción, costo de lo vendido e inventario", 35, 0], [4, "Facturar la venta", 30, 0], [5, "Contabilidad y conservación", 30, 0], [6, "Certificación IVA/IEPS y Operador Económico Autorizado", 40, 0], [7, "Calendario de obligaciones", 30, 0]] },
    { id: 24, nivel: 6, titulo: "Errores comunes y sanciones", icono: "⚠️", objetivo: "Prevenir los errores más caros y saber cómo actuar ante una sanción.", quizN: 15, quizMin: 25,
      actividad: "Revisar una operación ficticia con la lista antes de embarcar y detectar sus fallas.",
      lec: [[1, "Los 20 errores más comunes", 45, 1], [2, "Infracciones y multas de la Ley Aduanera", 45, 1], [3, "Datos inexactos", 40, 0], [4, "El embargo precautorio", 35, 0], [5, "Cómo defenderse", 40, 0], [6, "La autocorrección", 30, 0], [7, "Sobrecostos por errores", 35, 0], [8, "Errores en la relación con el agente aduanal", 30, 0], [9, "Lista de verificación antes de embarcar", 30, 1]] },
    { id: 25, nivel: 6, titulo: "Fraudes y delitos, y cómo evitarlos", icono: "🛡️", objetivo: "Reconocer los delitos aduaneros y las estafas más comunes, y aplicar un protocolo antifraude.", quizN: 20, quizMin: 30,
      actividad: "Aplicar el protocolo antifraude de 12 pasos a un caso sospechoso.",
      lec: [[1, "El contrabando", 45, 1], [2, "La subvaluación", 45, 1], [3, "Triangulación y origen falso", 40, 0], [4, "Empresas fantasma y facturas falsas", 45, 1], [5, "Rentar o prestar padrones", 35, 0], [6, "Estafas de proveedores", 45, 1], [7, "Fraudes logísticos y agentes falsos", 40, 0], [8, "Suplantación de correo y cambio de cuenta", 35, 0], [9, "Mercancía pirata", 30, 0], [10, "Protocolo antifraude de 12 pasos", 35, 1]] },
    { id: 26, nivel: 6, titulo: "Casos prácticos con cálculos", icono: "🧪", objetivo: "Aplicar todo el curso a diez importaciones completas con cálculos paso a paso.", quizN: 0, quizMin: 0,
      actividad: "Resolver cada caso antes de abrir la solución y comparar con el simulador.",
      lec: [[1, "Caso 1: licuadoras de China en contenedor", 60, 1], [2, "Caso 2: refacciones de Texas con T-MEC", 55, 1], [3, "Caso 3: ropa de China", 55, 0], [4, "Caso 4: cosméticos de Corea", 55, 0], [5, "Caso 5: aceite de oliva de España", 55, 0], [6, "Caso 6: electrónicos, paquetería o importación formal", 50, 1], [7, "Caso 7: maquinaria usada de Alemania", 50, 0], [8, "Caso 8: semillas y plantas", 45, 0], [9, "Caso 9: un error de clasificación", 50, 0], [10, "Caso 10: una estafa detectada a tiempo", 45, 1]] },
    { id: 27, nivel: 6, titulo: "Proyecto final: tu plan de importación", icono: "🎓", objetivo: "Diseñar un plan de importación completo y evaluarlo con la rúbrica.", quizN: 0, quizMin: 0,
      actividad: "Completar el formulario del proyecto final y autoevaluarlo con la rúbrica de 6 criterios.",
      lec: [[1, "Presentación del proyecto y rúbrica", 20, 0], [2, "Elegir producto y proveedor", 60, 1], [3, "Clasificación, regulaciones y NOM", 60, 1], [4, "Logística e Incoterm", 50, 0], [5, "Costeo completo y precio de venta", 60, 1], [6, "Presentación, autoevaluación y siguientes pasos", 50, 0]] }
  ];

  var NIVELES = [
    { id: 0, nombre: "Bienvenida", color: "n0", examen: null },
    { id: 1, nombre: "Fundamentos: qué es importar y quién participa", color: "n1", examen: { n: 30, min: 45, aprobar: 70 } },
    { id: 2, nombre: "Clasificar, documentar y calcular", color: "n2", examen: { n: 30, min: 45, aprobar: 70 } },
    { id: 3, nombre: "Logística y despacho paso a paso", color: "n3", examen: { n: 30, min: 45, aprobar: 70 } },
    { id: 4, nombre: "Tratados, origen, NOM y permisos", color: "n4", examen: { n: 30, min: 45, aprobar: 70 } },
    { id: 5, nombre: "El negocio de importar", color: "n5", examen: { n: 30, min: 45, aprobar: 70 } },
    { id: 6, nombre: "Riesgos, casos prácticos y proyecto final", color: "n6", examen: { n: 50, min: 90, aprobar: 75, final: true } }
  ];

  var RUTAS = [
    { id: "completa", nombre: "Ruta completa", desc: "Del módulo 0 al 27, en orden (173 h 40 min).", filtro: null },
    { id: "expres", nombre: "Ruta exprés", desc: "Solo las lecciones esenciales ★.", filtro: "estrella" },
    { id: "china", nombre: "Importar de China", desc: "Requisitos, clasificación, impuestos, transporte, despacho, NOM, proveedores y fraudes.", modulos: [4, 5, 8, 10, 11, 12, 17, 20, 25] },
    { id: "eeuu", nombre: "Importar de EE. UU. con T-MEC", desc: "Requisitos, impuestos, transporte terrestre, despacho, T-MEC y reglas de origen.", modulos: [4, 8, 10, 11, 14, 15], lecciones: ["12.3", "12.4"] },
    { id: "paqueteria", nombre: "Comprar por paquetería", desc: "Formas de importar, impuestos, paquetería, franquicia, compras en línea y prohibidas.", modulos: [1, 8], lecciones: ["13.8", "13.9", "13.10", "18.8"] },
    { id: "cumplimiento", nombre: "Cumplimiento y riesgos", desc: "Marco legal, regulaciones, NOM, permisos, fiscal, errores y fraudes.", modulos: [3, 16, 17, 18, 23, 24, 25] }
  ];

  var modulos = M.map(function (m) {
    var lecciones = m.lec.map(function (l) { return { id: m.id + "." + l[0], num: l[0], titulo: l[1], min: l[2], estrella: !!l[3], modulo: m.id }; });
    return { id: m.id, nivel: m.nivel, titulo: m.titulo, icono: m.icono, objetivo: m.objetivo, quizN: m.quizN, quizMin: m.quizMin,
      diagnostico: !!m.diagnostico, actividad: m.actividad, lecciones: lecciones, aprobar: 70 };
  });
  var lecciones = [];
  modulos.forEach(function (m) { m.lecciones.forEach(function (l) { lecciones.push(l); }); });

  window.CURSO = { titulo: "Cómo se hacen las importaciones a México", modulos: modulos, lecciones: lecciones, niveles: NIVELES, rutas: RUTAS,
    revisado: "noviembre de 2026",
    modulo: function (id) { return modulos[+id] || null; },
    leccion: function (id) { for (var i = 0; i < lecciones.length; i++) if (lecciones[i].id === id) return lecciones[i]; return null; },
    indice: function (id) { for (var i = 0; i < lecciones.length; i++) if (lecciones[i].id === id) return i; return -1; } };
})();
