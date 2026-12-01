// Estructura general del curso. Los módulos se añaden desde datos/modulo-XX.js.
window.CURSO = {
  titulo: "Cómo funciona la inteligencia artificial",
  totalEsperado: { modulos: 21, lecciones: 173, minutos: 6955 },
  niveles: [
    { n: 0, nombre: "Bienvenida", desc: "Cómo funciona el curso y qué crees saber de la IA." },
    { n: 1, nombre: "Fundamentos", desc: "Qué es la IA, su historia y los datos y matemáticas mínimas que necesitas." },
    { n: 2, nombre: "Cómo aprende una máquina", desc: "Aprendizaje automático, algoritmos clásicos, redes neuronales y aprendizaje profundo." },
    { n: 3, nombre: "Modelos de lenguaje e IA generativa por dentro", desc: "Tokens, embeddings, transformers, cómo se entrena un modelo e IA que genera imágenes y voz." },
    { n: 4, nombre: "La IA en acción", desc: "Buenas instrucciones, RAG, agentes y aplicaciones reales por sector." },
    { n: 5, nombre: "Sociedad", desc: "Riesgos, ética, leyes y el futuro de la IA." },
    { n: 6, nombre: "Práctica", desc: "La IA en tu día a día, en un abarrotes y tu proyecto final." }
  ],
  modulos: [],
  rutas: [
    { id: "completa", nombre: "Ruta completa", desc: "Todos los módulos en orden, de M0 a M20 (≈ 116 h).", modulos: null },
    { id: "expres", nombre: "Ruta exprés", desc: "Solo las lecciones esenciales (★), unas 35 horas.", soloEsenciales: true },
    { id: "chatbots", nombre: "Entender los chatbots", desc: "Cómo funcionan por dentro los asistentes que conversan.", modulos: ["m1", "m8", "m9", "m10", "m12"] },
    { id: "negocio", nombre: "IA para mi negocio", desc: "Lo necesario para aplicar la IA en un negocio pequeño.", modulos: ["m1", "m12", "m13", "m14", "m15", "m19"] },
    { id: "ciudadano", nombre: "Ciudadano informado", desc: "Entender la IA, sus usos, riesgos y futuro sin tecnicismos.", modulos: ["m1", "m2", "m15", "m16", "m17", "m18"] },
    { id: "tecnica", nombre: "Técnica a fondo", desc: "Las matemáticas, los algoritmos y los modelos por dentro.", modulos: ["m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11", "m13", "m14"] }
  ],
  // Laboratorios (L) y herramientas (H). Implementación en js/lab-*.js
  labs: {
    L1: { t: "¿Reglas o aprendizaje?", d: "Clasifica frutas escribiendo reglas a mano y compáralo con un modelo que aprende de ejemplos.", m: "m1" },
    L2: { t: "Una foto en números", d: "Dibuja en una cuadrícula y mira cómo la computadora ve cada píxel como un número.", m: "m3" },
    L3: { t: "Correlación no es causalidad", d: "Helados y golpes de calor: descubre la variable escondida detrás de una correlación.", m: "m3" },
    L4: { t: "Descenso del gradiente", d: "Baja la colina del error paso a paso y prueba distintas tasas de aprendizaje.", m: "m4" },
    L5: { t: "Sobreajuste", d: "Ajusta curvas de distinto grado y compara el error en entrenamiento y en prueba.", m: "m4" },
    L6: { t: "Matriz de confusión", d: "Mueve el umbral de un filtro de spam y observa precisión, exhaustividad y errores.", m: "m4" },
    L7: { t: "Regresión lineal", d: "Toca para agregar puntos y mira cómo se ajusta la recta que mejor predice.", m: "m5" },
    L8: { t: "k vecinos más cercanos", d: "Coloca un punto nuevo y deja que sus vecinos voten su clase.", m: "m5" },
    L9: { t: "Árbol de decisión", d: "Un árbol aprende preguntas para decidir si conviene dar fiado; cambia su profundidad.", m: "m5" },
    L10: { t: "k-medias", d: "Agrupa a los clientes del abarrotes según frecuencia y gasto, paso a paso.", m: "m5" },
    L11: { t: "Perceptrón", d: "Entrena una neurona para AND, OR y XOR y descubre su límite.", m: "m6" },
    L12: { t: "Patio de redes neuronales", d: "Una red pequeña aprende en vivo a separar puntos de colores.", m: "m6" },
    L13: { t: "Filtros de convolución", d: "Dibuja y aplica filtros de bordes, desenfoque y nitidez como una red convolucional.", m: "m7" },
    L14: { t: "Reconocedor de dígitos", d: "Dibuja un número del 0 al 9; un clasificador entrenado en tu navegador intenta reconocerlo.", m: "m7" },
    L15: { t: "Tokenizador", d: "Escribe un texto y mira cómo se corta en tokens y cuántos son.", m: "m8" },
    L16: { t: "Mapa de embeddings", d: "Palabras como puntos: vecinos de significado y analogías.", m: "m8" },
    L17: { t: "Bigramas y temperatura", d: "Un modelo pequeño predice la siguiente palabra; sube o baja la temperatura.", m: "m8" },
    L18: { t: "Mapa de atención", d: "Toca una palabra y mira a qué otras palabras «presta atención».", m: "m9" },
    L19: { t: "Arma una frase paso a paso", d: "Elige entre los tokens más probables y genera texto como un modelo de lenguaje.", m: "m9" },
    L20: { t: "Entrena tu mini modelo", d: "Pega tu propio texto, entrena un modelo de bigramas y genera frases.", m: "m10" },
    L21: { t: "Sé el evaluador humano", d: "Compara respuestas y mira cómo tus preferencias forman un modelo de recompensa.", m: "m10" },
    L22: { t: "Difusión paso a paso", d: "Añade ruido a una figura y míralo quitarse paso a paso.", m: "m11" },
    L23: { t: "¿Real o generado?", d: "Revisa casos y aprende las señales para detectar contenido generado o falso.", m: "m11" },
    L24: { t: "Mini RAG", d: "Busca por significado en documentos, arma el contexto y responde con citas.", m: "m13" },
    L25: { t: "Agente del abarrotes", d: "Un agente revisa inventario, calcula un pedido y pide tu permiso antes de enviarlo.", m: "m14" },
    L26: { t: "Encuentra la inyección", d: "Marca las instrucciones escondidas que intentan engañar a un agente.", m: "m14" },
    L27: { t: "El auto que ve", d: "Sensores, niebla y decisiones: cuándo frena un auto autónomo.", m: "m15" },
    L28: { t: "Recomendador de productos", d: "«Quien compra esto también compra…» con las canastas del abarrotes.", m: "m15" },
    L29: { t: "Sesgo en los datos", d: "Entrena con datos desbalanceados y mira cómo el modelo falla más con un grupo.", m: "m16" },
    L30: { t: "Simulador del abarrotes", d: "30 días de ventas: compara pedir «a ojo» con pedir según un pronóstico.", m: "m19" },
    H1: { t: "Constructor de instrucciones", d: "Arma una instrucción completa para un chatbot y revisa su calidad.", m: "m12" },
    H2: { t: "Detecta la alucinación", d: "Marca las afirmaciones de una respuesta que deberías verificar.", m: "m12" },
    H3: { t: "Dilemas: ¿qué harías?", d: "Casos éticos reales y discutibles con argumentos a favor y en contra.", m: "m16" }
  },
  // Calculadoras (implementación en js/calculadoras.js)
  calcs: {
    C1: { t: "Métricas de un clasificador", d: "Con VP, FP, FN y VN obtén exactitud, precisión, exhaustividad y F1.", m: "m4" },
    C2: { t: "Tokens y costo", d: "Estima tokens de un texto y el costo mensual de usar un modelo por API.", m: "m8" },
    C3: { t: "Parámetros y memoria", d: "Cuánta memoria necesita un modelo según sus parámetros y su precisión numérica.", m: "m9" },
    C4: { t: "Energía de un entrenamiento", d: "Chips, potencia, horas y eficiencia del centro de datos: energía y equivalencias.", m: "m10" },
    C5: { t: "Punto de reorden", d: "Cuándo pedir mercancía según venta diaria, días de entrega y stock de seguridad.", m: "m19" },
    C6: { t: "Pronóstico con promedio móvil", d: "Pronostica las ventas de mañana y mide el error del método.", m: "m19" },
    C7: { t: "Margen y precio", d: "Precio de venta a partir del costo y el margen deseado, con redondeo.", m: "m19" },
    C8: { t: "Retorno de inversión de la IA", d: "¿Conviene pagar una herramienta de IA? Beneficio, ROI y meses de recuperación.", m: "m19" },
    C9: { t: "Tiempo ahorrado", d: "Tareas antes y después de usar IA: horas ahorradas al mes y al año.", m: "m18" }
  },
  insignias: [
    { id: "primera", t: "Primer paso", d: "Completaste tu primera lección." },
    { id: "diez", t: "Constante", d: "Completaste 10 lecciones." },
    { id: "cincuenta", t: "Aprendiz de máquina", d: "Completaste 50 lecciones." },
    { id: "cien", t: "Cien neuronas", d: "Completaste 100 lecciones." },
    { id: "todas", t: "Red completa", d: "Completaste las 173 lecciones." },
    { id: "lab1", t: "Manos al laboratorio", d: "Usaste tu primer laboratorio." },
    { id: "lab10", t: "Científico de datos", d: "Usaste 10 laboratorios o herramientas distintos." },
    { id: "calc", t: "Calculista", d: "Usaste 5 calculadoras distintas." },
    { id: "racha", t: "Racha de 7 días", d: "Estudiaste 7 días distintos." },
    { id: "n1", t: "Nivel 1: Fundamentos", d: "Aprobaste todos los quizzes del nivel 1." },
    { id: "n2", t: "Nivel 2: Cómo aprende una máquina", d: "Aprobaste todos los quizzes del nivel 2." },
    { id: "n3", t: "Nivel 3: Por dentro de los modelos", d: "Aprobaste todos los quizzes del nivel 3." },
    { id: "n4", t: "Nivel 4: La IA en acción", d: "Aprobaste todos los quizzes del nivel 4." },
    { id: "n5", t: "Nivel 5: Sociedad", d: "Aprobaste todos los quizzes del nivel 5." },
    { id: "n6", t: "Nivel 6: Práctica", d: "Aprobaste todos los quizzes del nivel 6." },
    { id: "final", t: "Examen final aprobado", d: "Obtuviste 75 % o más en el examen final." },
    { id: "proyecto", t: "Proyecto terminado", d: "Completaste la autoevaluación del proyecto final." }
  ]
};
// Ayudante para que cada archivo de módulo se registre.
window.registrarModulo = function (m) { window.CURSO.modulos.push(m); window.CURSO.modulos.sort(function (a, b) { return a.n - b.n; }); };
