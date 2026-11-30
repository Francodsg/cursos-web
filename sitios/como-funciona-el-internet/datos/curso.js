// Estructura general del curso. Los módulos se añaden desde datos/modulo-XX.js.
window.CURSO = {
  titulo: "Cómo funciona el internet y la nube",
  niveles: [
    { n: 0, nombre: "Bienvenida", desc: "Cómo funciona el curso y tu punto de partida." },
    { n: 1, nombre: "Las bases del internet", desc: "Qué es una red, qué es el internet, su historia y cómo se mide la información." },
    { n: 2, nombre: "Cómo viajan los datos", desc: "Paquetes, direcciones IP, protocolos, DNS, fibra óptica, cables submarinos y proveedores." },
    { n: 3, nombre: "Conectarte: wifi y redes móviles", desc: "Módem, router, wifi, ancho de banda en casa y redes celulares de 1G a 5G." },
    { n: 4, nombre: "Servidores, centros de datos y la nube", desc: "Qué es un servidor, cómo es un centro de datos, la nube en tu vida y IaaS, PaaS y SaaS." },
    { n: 5, nombre: "Los servicios por dentro", desc: "Cómo funcionan el correo electrónico, las redes sociales, la mensajería y el streaming." },
    { n: 6, nombre: "Cómo funciona una página web", desc: "El navegador, HTML, CSS y JavaScript, el dominio, el hosting y cómo publicar tu página." },
    { n: 7, nombre: "Ciberseguridad básica", desc: "Hackers, malware, phishing, contraseñas, verificación en dos pasos, cifrado y tu plan de seguridad." },
    { n: 8, nombre: "El futuro del internet y proyecto final", desc: "Internet de las cosas, inteligencia artificial, satélites, 6G y el proyecto que integra todo." }
  ],
  modulos: [],
  rutas: [
    { id: "completa", nombre: "Ruta completa", desc: "Todos los módulos en orden, de M0 a M27.", modulos: null },
    { id: "expres", nombre: "Ruta exprés", desc: "Solo las lecciones esenciales (★) y los quizzes de módulo, unas 45 horas.", soloEsenciales: true },
    { id: "seguro", nombre: "Usuario seguro", desc: "Para cualquier persona: lo básico del internet, tu wifi, la nube y cómo protegerte.", modulos: ["m1", "m3", "m8", "m12", "m20", "m21", "m22", "m23"] },
    { id: "datos", nombre: "Cómo viajan los datos", desc: "Las redes por dentro: de los bits a la fibra óptica, el wifi y el 5G.", modulos: ["m3", "m4", "m5", "m6", "m7", "m8", "m9"] },
    { id: "nube", nombre: "La nube y los servidores", desc: "Servidores, centros de datos, la nube personal y la nube para empresas.", modulos: ["m10", "m11", "m12", "m13", "m19"] },
    { id: "web", nombre: "Haz tu página web", desc: "Del navegador a publicar tu propia página con HTML, CSS y JavaScript.", modulos: ["m17", "m18", "m19"] },
    { id: "apps", nombre: "Por dentro de las apps", desc: "Correo, redes sociales, mensajería, streaming e inteligencia artificial.", modulos: ["m14", "m15", "m16", "m25"] }
  ],
  // Exámenes de nivel: 20 preguntas, 30 min, 70 %.
  examenes: { n: 20, min: 30, aprobar: 70 },
  // Simulaciones (implementaciones en js/sim-*.js y js/editor.js). Ninguna usa la red real.
  sims: {
    S1: { t: "Red de redes", d: "Conecta redes independientes con enlaces y mira cómo un mensaje encuentra camino, incluso si se corta un enlace.", m: "m1" },
    S2: { t: "Texto e imagen a bits", d: "Escribe un texto y míralo en códigos y en ceros y unos; pinta una imagen de 8 × 8 píxeles y cuenta sus bits.", m: "m3" },
    S3: { t: "Ancho de banda y latencia", d: "La autopista y el viaje: cambia los carriles (ancho de banda) y la distancia (latencia) y mira cuánto tarda en llegar un archivo.", m: "m3" },
    S4: { t: "Viaje de un paquete", d: "Envía un paquete por una red de routers: observa cada salto, el TTL y qué pasa cuando se cae un enlace.", m: "m4" },
    S5: { t: "Paquetes perdidos y desordenados", d: "Un mensaje se parte en paquetes que llegan en cualquier orden o se pierden; el destino los ordena y pide los que faltan.", m: "m4" },
    S6: { t: "Encapsular por capas", d: "Sigue un mensaje mientras cada capa le agrega su sobre (encabezado) y cómo se quitan al llegar.", m: "m5" },
    S7: { t: "TCP contra UDP", d: "Envía los mismos datos con TCP y con UDP sobre una red con pérdidas: confiabilidad contra rapidez.", m: "m5" },
    S8: { t: "Router de casa: DHCP y NAT", d: "Conecta aparatos a tu red, mira qué IP privada les da el router y cómo traduce sus peticiones a una sola IP pública.", m: "m4" },
    S9: { t: "Resolución DNS paso a paso", d: "Pregunta por un nombre y sigue la consulta: resolutor, raíz, TLD y servidor autoritativo, con caché y TTL.", m: "m6" },
    S10: { t: "Fibra óptica", d: "Cambia el ángulo de entrada de la luz y mira cuándo se queda atrapada dentro del vidrio por reflexión total interna.", m: "m7" },
    S11: { t: "Mapa de cables submarinos", d: "Mapa esquemático de rutas submarinas entre continentes: corta un cable y mira cómo el tráfico busca otra ruta.", m: "m7" },
    S12: { t: "Cobertura wifi", d: "Mueve el router por una casa con muros de ladrillo, concreto y un refrigerador, y mira la intensidad de la señal en cada cuarto en 2,4, 5 y 6 GHz.", m: "m8" },
    S13: { t: "Celdas y traspaso (4G y 5G)", d: "Viaja con un celular entre antenas: observa el traspaso de celda y compara la cobertura de 4G y de 5G.", m: "m9" },
    S14: { t: "Balanceador de carga", d: "Llegan miles de usuarios a una tienda en línea: agrega servidores y reparte la carga antes de que se caiga.", m: "m10" },
    S15: { t: "Centro de datos", d: "Administra un centro de datos: carga, temperatura, enfriamiento y qué pasa si se va la luz.", m: "m11" },
    S16: { t: "Sincronización y conflictos", d: "Edita el mismo archivo desde dos aparatos, con y sin conexión, y mira cómo la nube sincroniza o crea un conflicto.", m: "m12" },
    S17: { t: "¿Quién administra qué?", d: "Arrastra cada capa (aplicación, datos, sistema, servidores…) y descubre qué gestionas tú y qué el proveedor en IaaS, PaaS y SaaS.", m: "m13" },
    S18: { t: "El viaje de un correo", d: "Envía un correo y síguelo de servidor en servidor; mira cómo el filtro decide si es spam.", m: "m14" },
    S19: { t: "El algoritmo del feed", d: "Cambia la importancia de cada señal (amigos, likes, tiempo visto, novedad) y mira cómo cambia lo que te muestra una red social.", m: "m15" },
    S20: { t: "Streaming adaptativo", d: "Reproduce un video mientras cambia tu ancho de banda: observa el búfer y cómo baja o sube la calidad.", m: "m16" },
    S21: { t: "Cascada de carga de una página", d: "Escribe una dirección y mira, paso a paso y en milisegundos, DNS, conexión, cifrado, petición, descarga de archivos y dibujo.", m: "m17" },
    S22: { t: "Editor en vivo de HTML, CSS y JavaScript", d: "Escribe código y mira el resultado al instante, con retos que se comprueban solos. Puedes descargar tu página.", m: "m18" },
    S23: { t: "Dominio, DNS y hosting", d: "Conecta un dominio con un hosting configurando los registros DNS y comprueba si tu sitio carga.", m: "m19" },
    S24: { t: "Cómo se propaga un gusano", d: "Un programa malicioso entra en una red: compara qué pasa con equipos actualizados y sin actualizar.", m: "m20" },
    S25: { t: "¿Real o engaño?", d: "Correos, mensajes y páginas ficticios: decide si son legítimos o un intento de phishing y aprende a leer cada señal.", m: "m21" },
    S26: { t: "Medidor de contraseñas", d: "Escribe una contraseña de prueba y mira cuánto tardaría un atacante en adivinarla. Nada se guarda ni se envía.", m: "m22" },
    S27: { t: "Cifrado: de César a la clave pública", d: "Cifra y descifra con el método de César, y luego envía un mensaje con candado público y llave privada.", m: "m22" },
    S28: { t: "Casa inteligente", d: "Sensores, focos, cámara y termostato con reglas: qué pasa si se cae internet o si alguien entra con la contraseña de fábrica.", m: "m24" },
    S29: { t: "Un clasificador que aprende", d: "Enséñale con ejemplos a separar mensajes de spam y normales, y mira cómo se equivoca cuando los ejemplos son malos.", m: "m25" },
    S30: { t: "Órbitas: GEO contra LEO", d: "Compara un satélite geoestacionario con una constelación en órbita baja: latencia, cobertura y número de satélites.", m: "m26" }
  },
  // Herramientas y calculadoras (implementación en js/herramientas.js)
  herr: {
    H1: { t: "Conversor de unidades", d: "Bits y bytes, kB y KiB, MB, GB, TB, y Mbps ↔ MB/s.", m: "m3" },
    H2: { t: "Tiempo de descarga y subida", d: "Cuánto tarda en bajar o subir un archivo según su tamaño y tu velocidad.", m: "m3" },
    H3: { t: "Consumo del plan de datos", d: "Cuántos GB al mes gastas con video, música, redes y videollamadas, y si te alcanza el plan.", m: "m9" },
    H4: { t: "Analizador de direcciones IP", d: "IPv4 o IPv6: pública, privada, especial, y su forma en binario o completa.", m: "m4" },
    H5: { t: "Latencia por distancia", d: "El retraso mínimo que impone la física según la distancia, el medio y un satélite.", m: "m7" },
    H6: { t: "Ancho de banda que necesita tu casa", d: "Suma lo que se usa al mismo tiempo y obtén el plan recomendado.", m: "m8" },
    H7: { t: "Disponibilidad y tiempo de caída", d: "Qué significa 99 %, 99,9 % o 99,99 % en horas y minutos de caída.", m: "m11" },
    H8: { t: "Espacio y costo de respaldos", d: "Cuánto espacio y dinero necesitas para respaldar tus archivos, y si cumples la regla 3-2-1.", m: "m12" },
    H9: { t: "Servidor propio contra la nube", d: "Compara el costo mensual de comprar un servidor y de rentar uno en la nube.", m: "m13" },
    H10: { t: "Analizador de direcciones web (URL)", d: "Separa una URL en partes, muestra el dominio real y señala alertas de engaño.", m: "m17" },
    H11: { t: "Generador de frases de contraseña", d: "Crea en tu navegador una frase de contraseña al azar, fácil de recordar y difícil de adivinar.", m: "m22" },
    H12: { t: "Mi plan de seguridad", d: "Lista de revisión de 20 puntos con prioridad y puntaje; se guarda en tu progreso.", m: "m23" },
    H13: { t: "Huella de carbono digital", d: "Estimación aproximada del CO₂ de tu uso de video, correo, datos y nube.", m: "m26" }
  }
};
// Ayudante para que cada archivo de módulo se registre.
window.registrarModulo = function (m) { window.CURSO.modulos.push(m); window.CURSO.modulos.sort(function (a, b) { return a.n - b.n; }); };
