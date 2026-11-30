// Estructura general del curso: niveles, rutas, evaluaciones, proyecto final, insignias y herramientas.
window.CURSO = {
  examenNivelMin: 45, examenNivelPreguntas: 30, examenNivelAprobar: 70,
  examenFinalMin: 90, examenFinalPreguntas: 50, examenFinalAprobar: 75,
  proyectoMin: 360, quizAprobar: 70, proyectoAprobar: 12,
  totalEsperadoMin: 11255,
  niveles: [
    { id: 1, nombre: "Fundamentos: qué es una tarjeta gráfica e historia", modulos: [1, 2, 3, 4], icono: "①",
      desc: "Qué es una GPU, para qué sirve y cómo llegamos hasta aquí: la historia de las GPU y de NVIDIA.",
      objetivos: ["Explicar qué es una GPU y en qué se diferencia de una tarjeta gráfica y de una CPU.", "Identificar las partes físicas de una tarjeta gráfica.", "Describir seis usos reales de las GPU.", "Narrar la historia de las GPU y de NVIDIA con sus hitos clave."] },
    { id: 2, nombre: "Cómo se diseña un chip GPU", modulos: [5, 6, 7, 8, 9], icono: "②",
      desc: "Transistores, nanómetros, arquitectura interna, memoria, ray tracing, Tensor Cores, consumo y refrigeración.",
      objetivos: ["Explicar transistores, nodos y la Ley de Moore.", "Describir la arquitectura interna de una GPU (SM, núcleos CUDA, cachés).", "Calcular el ancho de banda de memoria.", "Diferenciar rasterización, trazado de rayos y Tensor Cores.", "Estimar el consumo y la refrigeración que necesita una tarjeta."] },
    { id: 3, nombre: "Cómo se fabrica", modulos: [10, 11, 12, 13, 14], icono: "③",
      desc: "De la arena a la oblea, la litografía EUV, TSMC y las fábricas, la cadena de suministro, la escasez, la geopolítica y los costos.",
      objetivos: ["Describir el proceso desde la arena hasta el chip encapsulado.", "Explicar la fotolitografía y la EUV.", "Distinguir los modelos fabless, foundry e IDM.", "Trazar la cadena de suministro global.", "Analizar la escasez de chips, la geopolítica y el desglose de costos."] },
    { id: 4, nombre: "Ensamblaje y mercado", modulos: [15, 16, 17, 18], icono: "④",
      desc: "Las marcas socias (ASUS, MSI, Gigabyte, Zotac, EVGA…), las gamas GeForce, profesionales y de centros de datos, y cómo elegir una tarjeta.",
      objetivos: ["Explicar cómo un chip se convierte en tarjeta y qué hace cada marca socia.", "Leer nombres y gamas de productos.", "Entender los precios y los canales de venta.", "Elegir e instalar una tarjeta adecuada."] },
    { id: 5, nombre: "Software y controladores", modulos: [19, 20, 21, 22], icono: "⑤",
      desc: "Drivers, DirectX, Vulkan y OpenGL, CUDA, DLSS, la NVIDIA App y la inteligencia artificial en la GPU.",
      objetivos: ["Describir el camino del software desde el juego hasta el píxel.", "Instalar y actualizar controladores.", "Comparar DirectX, Vulkan y OpenGL.", "Explicar qué es CUDA y por qué es clave para NVIDIA.", "Entender DLSS y la IA en la GPU."] },
    { id: 6, nombre: "Cómo NVIDIA gana dinero y se organiza", modulos: [23, 24, 25, 26], icono: "⑥",
      desc: "Ingresos por segmento, margen, organización interna, estrategia, competencia, riesgos y futuro.",
      objetivos: ["Leer los ingresos por segmento de NVIDIA.", "Explicar por qué su margen es tan alto.", "Describir su organización y su cultura.", "Analizar estrategia, competencia, riesgos y escenarios futuros con pensamiento crítico."] },
    { id: 7, nombre: "Otras compañías de tecnología", modulos: [27, 28, 29, 30, 31, 32, 33], icono: "⑦",
      desc: "Apple, Microsoft, Google, Amazon, AMD, Intel, Samsung, TSMC, Meta y Tesla: qué hacen, cómo ganan dinero, cómo se organizan y cómo se relacionan.",
      objetivos: ["Explicar qué hace cada una de las 10 empresas.", "Describir cómo gana dinero cada una.", "Comparar cómo se organizan.", "Dibujar el mapa de relaciones del ecosistema."] }
  ],
  rutas: [
    { id: "completa", nombre: "Ruta completa", desc: "Los 33 módulos en orden. Es la recomendada si quieres entenderlo todo.", modulos: "todos" },
    { id: "gamer", nombre: "Gamer y comprador", desc: "Lo necesario para entender, comparar, elegir e instalar una tarjeta gráfica.", modulos: [1, 2, 6, 7, 15, 16, 17, 18, 19, 20, 22] },
    { id: "chip", nombre: "Ingeniería del chip", desc: "Del transistor a la fábrica: diseño y fabricación de semiconductores.", modulos: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14] },
    { id: "negocios", nombre: "Negocios e inversión", desc: "Historia, industria, geopolítica y cómo ganan dinero NVIDIA y las demás.", modulos: [4, 12, 13, 14, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33] },
    { id: "expres", nombre: "Ruta exprés (★)", desc: "Solo las lecciones esenciales, marcadas con ★, de todos los módulos.", modulos: "esenciales" }
  ],
  dependencias: [
    "M5 antes del resto del Nivel 2.", "M10 y M11 antes de M12.", "M23 antes de M24, M25 y M26.", "M27 antes de M28 a M33.",
    "Modo libre: no se bloquea nada. Solo el certificado exige aprobar."
  ],
  proyecto: {
    opciones: [
      { id: "A", titulo: "El viaje completo de una GPU", desc: "Un informe o infografía que sigue una tarjeta real desde la mina de cuarzo hasta el usuario.",
        entregables: ["Mapa con al menos 8 etapas, países y empresas (puedes usar la herramienta «Mapa de la cadena de suministro»).", "Tiempos aproximados de cada etapa (en semanas o meses).", "Desglose de costo de la tarjeta con la herramienta «Desglose de costo», explicando cada supuesto.", "Tres riesgos de la cadena y cómo los enfrenta la industria.", "Lista de fuentes con fecha."] },
      { id: "B", titulo: "Asesor de compra", desc: "Tres configuraciones: gamer de presupuesto bajo, creador de contenido e IA local.",
        entregables: ["Para cada perfil: uso, resolución y presupuesto en pesos mexicanos o euros.", "Tarjeta elegida y dos alternativas (incluida al menos una de AMD o Intel).", "Revisión de compatibilidad: PCIe, tamaño, fuente de poder y CPU.", "Costo total y costo eléctrico mensual (herramienta «Fuente y costo eléctrico»).", "Justificación con pruebas de rendimiento citadas y fechadas."] },
      { id: "C", titulo: "Analista del ecosistema", desc: "Comparar NVIDIA con 2 empresas del Nivel 7 usando la ficha de empresa.",
        entregables: ["Ficha completa de las 3 empresas (productos, ingresos por segmento con fecha, modelo, organización).", "FODA de cada una.", "Mapa de relaciones: ¿clientes, proveedores, competidores o socios?", "Un escenario a 2030 con argumentos a favor y en contra.", "Fuentes con fecha y separación clara entre hechos y opiniones."] }
    ],
    rubrica: [
      { id: "exactitud", nombre: "Exactitud técnica", max: 5, niveles: ["Hay errores graves o conceptos confundidos (0–1).", "Algunos errores; los conceptos centrales están bien (2–3).", "Casi todo es correcto, con errores menores (4).", "Todo es correcto y está bien explicado (5)."], puntos: [1, 3, 4, 5] },
      { id: "fuentes", nombre: "Fuentes y fechas", max: 4, niveles: ["No hay fuentes (0).", "Pocas fuentes, sin fechas (1–2).", "Fuentes con fecha para casi todas las cifras (3).", "Todas las cifras tienen fuente y fecha, y las fuentes son primarias (4)."], puntos: [0, 2, 3, 4] },
      { id: "claridad", nombre: "Claridad y estructura", max: 4, niveles: ["Desordenado y difícil de seguir (0–1).", "Se entiende, pero le falta orden (2).", "Ordenado, con secciones claras (3).", "Muy claro: alguien sin estudios del tema lo entendería (4)."], puntos: [1, 2, 3, 4] },
      { id: "critico", nombre: "Análisis crítico", max: 4, niveles: ["Solo describe, no analiza (0–1).", "Analiza un poco, sin comparar posturas (2).", "Compara alternativas y justifica (3).", "Separa hechos de opiniones, compara posturas y reconoce la incertidumbre (4)."], puntos: [1, 2, 3, 4] },
      { id: "visual", nombre: "Presentación visual", max: 3, niveles: ["Sin apoyos visuales (0).", "Algún apoyo visual básico (1).", "Tablas, mapas o gráficos útiles (2).", "Apoyos visuales claros, con título, unidades y fuente (3)."], puntos: [0, 1, 2, 3] }
    ]
  },
  insignias: [
    { id: "n1", nombre: "Fundamentos", icono: "①", desc: "Aprobaste los quizzes y el examen del Nivel 1.", niveles: [1] },
    { id: "n2", nombre: "Diseñador de chips", icono: "②", desc: "Aprobaste los quizzes y el examen del Nivel 2.", niveles: [2] },
    { id: "n3", nombre: "Fabricante", icono: "③", desc: "Aprobaste los quizzes y el examen del Nivel 3.", niveles: [3] },
    { id: "n4", nombre: "Conocedor del mercado", icono: "④", desc: "Aprobaste los quizzes y el examen del Nivel 4.", niveles: [4] },
    { id: "n5", nombre: "Programador de GPU", icono: "⑤", desc: "Aprobaste los quizzes y el examen del Nivel 5.", niveles: [5] },
    { id: "n6", nombre: "Estratega", icono: "⑥", desc: "Aprobaste los quizzes y el examen del Nivel 6.", niveles: [6] },
    { id: "n7", nombre: "Mapa del ecosistema", icono: "⑦", desc: "Aprobaste los quizzes y el examen del Nivel 7.", niveles: [7] },
    { id: "silicio", nombre: "Ingeniero de silicio", icono: "◆", desc: "Completaste los Niveles 2 y 3.", niveles: [2, 3] },
    { id: "analista", nombre: "Analista", icono: "▲", desc: "Completaste los Niveles 6 y 7.", niveles: [6, 7] },
    { id: "primera", nombre: "Primer paso", icono: "●", desc: "Completaste tu primera lección.", lecciones: 1 },
    { id: "constante", nombre: "Constancia", icono: "★", desc: "Completaste 50 lecciones.", lecciones: 50 },
    { id: "maraton", nombre: "Maratón", icono: "✦", desc: "Completaste las 199 lecciones.", lecciones: 199 }
  ],
  herramientas: [
    { id: "desarma", n: 1, nombre: "Desarma una tarjeta", modulo: 1, desc: "Toca cada pieza de una tarjeta gráfica para saber qué hace; luego pon a prueba tu memoria." },
    { id: "cpu-gpu", n: 2, nombre: "CPU contra GPU", modulo: 6, desc: "Mira cómo pintan una imagen unos pocos núcleos rápidos contra miles de núcleos simples." },
    { id: "densidad", n: 3, nombre: "Densidad de transistores", modulo: 5, desc: "Calcula cuántos millones de transistores caben en cada milímetro cuadrado de chips reales." },
    { id: "ancho-banda", n: 4, nombre: "Ancho de banda", modulo: 7, desc: "Bus × velocidad ÷ 8: calcula el ancho de banda de memoria de seis tarjetas." },
    { id: "rayos", n: 5, nombre: "Rayos 2D", modulo: 8, desc: "Lanza rayos de luz que rebotan en espejos y paredes para entender el trazado de rayos." },
    { id: "fuente", n: 6, nombre: "Fuente y costo eléctrico", modulo: 9, desc: "Calcula la fuente de poder recomendada y cuánto cuesta al mes la electricidad, en pesos o euros." },
    { id: "oblea", n: 7, nombre: "Chips por oblea y rendimiento", modulo: 10, desc: "Cuántos chips salen de una oblea de 300 mm, cuántos funcionan y cuánto cuesta cada uno." },
    { id: "litografia", n: 8, nombre: "Litografía animada", modulo: 11, desc: "Recorre paso a paso una exposición: depósito, resina, luz, revelado, grabado y limpieza." },
    { id: "fab", n: 9, nombre: "Dirige una fab", modulo: 12, desc: "Toma decisiones de capacidad, nodo y clientes durante 8 trimestres y mira el resultado." },
    { id: "cadena", n: 10, nombre: "Mapa de la cadena de suministro", modulo: 13, desc: "Sigue el viaje de la RTX Ejemplo por el mundo, etapa por etapa." },
    { id: "costo", n: 11, nombre: "Desglose de costo", modulo: 14, desc: "Del costo de la oblea al precio en tienda: quién gana cuánto en una tarjeta." },
    { id: "asistente", n: 12, nombre: "Asistente de elección", modulo: 18, desc: "Responde unas preguntas y arma hasta 3 configuraciones justificadas." },
    { id: "shaders", n: 13, nombre: "Editor de shaders y simulador de hilos CUDA", modulo: 20, desc: "Escribe un pequeño programa que corre en tu GPU y mira cómo se reparten los hilos y bloques." },
    { id: "vram-ia", n: 14, nombre: "VRAM para IA y mapa del ecosistema", modulo: 22, desc: "Calcula la memoria que necesita un modelo de IA y explora las relaciones entre 11 empresas." }
  ]
};
