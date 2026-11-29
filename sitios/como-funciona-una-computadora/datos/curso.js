// Estructura general del curso. Los módulos se añaden desde datos/modulo-XX.js.
window.CURSO = {
  titulo: "Cómo funciona una computadora por dentro",
  niveles: [
    { n:0, nombre:"Bienvenida", desc:"Cómo funciona el curso y las reglas de seguridad antes de tocar hardware." },
    { n:1, nombre:"Fundamentos", desc:"Qué es una computadora, su historia, el sistema binario y cómo la electricidad se convierte en lógica." },
    { n:2, nombre:"El hardware por dentro", desc:"Procesador, memoria RAM, almacenamiento, tarjeta madre, tarjeta gráfica, fuente de poder y periféricos." },
    { n:3, nombre:"El software", desc:"El arranque, el sistema operativo (Windows y Linux), los programas, las aplicaciones y los archivos." },
    { n:4, nombre:"Conectados y seguros", desc:"Redes, internet, wifi, bluetooth y seguridad básica: virus, contraseñas y respaldos." },
    { n:5, nombre:"Manos a la obra", desc:"Armar una PC paso a paso, mantenimiento, solución de problemas y otras computadoras." },
    { n:6, nombre:"Cierre", desc:"Proyecto final, repaso integrador y examen final." }
  ],
  modulos: [],
  rutas: [
    { id:"completa", nombre:"Ruta completa", desc:"Todos los módulos en orden, de M0 a M18.", modulos:null },
    { id:"armar", nombre:"Quiero armar mi PC", desc:"Las piezas por dentro, el armado y el mantenimiento.", modulos:["m4","m5","m6","m7","m8","m9","m10","m15","m16"] },
    { id:"usar", nombre:"Quiero usar mejor mi computadora", desc:"Lo esencial para entender, cuidar y proteger tu equipo.", modulos:["m1","m11","m12","m14","m16"] },
    { id:"fondo", nombre:"Quiero entender a fondo", desc:"Binario, lógica, procesador, memoria y sistema operativo.", modulos:["m2","m3","m4","m5","m11"] }
  ],
  // Simuladores (implementación en js/sim-*.js)
  sims: {
    S1:{ t:"Interruptores binarios", d:"Enciende y apaga 8 interruptores y mira el número en decimal, binario y hexadecimal.", m:"m2" },
    S2:{ t:"Texto a binario", d:"Escribe una palabra y mira el código de cada letra en ASCII/UTF-8 y en bits.", m:"m2" },
    S3:{ t:"Mezclador RGB y píxeles", d:"Mezcla rojo, verde y azul y pinta una cuadrícula de píxeles; calcula cuánto pesa la imagen.", m:"m2" },
    S4:{ t:"Puertas lógicas", d:"NOT, AND, OR, NAND, NOR y XOR con dos interruptores, un foco y su tabla de verdad.", m:"m3" },
    S5:{ t:"Sumador binario", d:"Suma dos números de 4 bits y observa los acarreos pasar de una columna a la siguiente.", m:"m3" },
    S6:{ t:"CPU de juguete", d:"Un procesador simplificado con 8 instrucciones: ejecuta programas paso a paso y mira los registros.", m:"m4" },
    S7:{ t:"Jerarquía de memoria a escala humana", d:"Si un ciclo del procesador durara un segundo, ¿cuánto tardaría cada memoria?", m:"m5" },
    S8:{ t:"Carrera HDD, SSD y NVMe", d:"Copia archivos grandes y pequeños y compara los tiempos de cada tipo de almacenamiento.", m:"m6" },
    S9:{ t:"Tarjeta madre interactiva", d:"Toca cada zona de la placa para saber qué es, para qué sirve y qué se conecta ahí.", m:"m7" },
    S10:{ t:"El viaje de un clic", d:"Sigue paso a paso el recorrido de un clic desde el mouse hasta la pantalla.", m:"m7" },
    S11:{ t:"Ensamblador virtual de PC", d:"Elige piezas, revisa su compatibilidad y colócalas en el orden correcto.", m:"m15" },
    S12:{ t:"Viaje de un paquete", d:"Un mensaje se divide en paquetes que viajan por routers distintos y se vuelven a armar.", m:"m13" },
    S13:{ t:"Planificador de procesos", d:"El sistema operativo reparte turnos de procesador entre varios programas.", m:"m11" },
    S14:{ t:"Medidor de contraseñas", d:"Mide la fuerza de una contraseña dentro de tu navegador (no se envía a ningún lado).", m:"m14" },
    S15:{ t:"Detector de phishing", d:"Doce mensajes reales en estilo: decide si son legítimos o un engaño y aprende las señales.", m:"m14" },
    S16:{ t:"Asistente de diagnóstico", d:"Responde preguntas sobre la falla y el asistente te guía hasta la causa más probable.", m:"m16" },
    S17:{ t:"Terminal Linux simulada", d:"Practica comandos básicos (ls, cd, mkdir, cat, pwd) en un sistema de archivos de juguete.", m:"m11" },
    S18:{ t:"Compresión RLE", d:"Comprime una fila de píxeles contando repeticiones y mira cuánto espacio se ahorra.", m:"m2" }
  },
  // Calculadoras (implementación en js/calculadoras.js)
  calcs: {
    C1:{ t:"GB, GiB y espacio real", d:"Por qué un disco de 1 TB muestra unos 931 GB y conversiones entre unidades de almacenamiento.", m:"m2" },
    C2:{ t:"Tiempo de descarga", d:"De megabits por segundo a megabytes por segundo y cuánto tarda en bajar un archivo.", m:"m13" },
    C3:{ t:"Watts de la fuente de poder", d:"Suma el consumo de las piezas y recomienda la potencia de la fuente con margen.", m:"m9" },
    C4:{ t:"Consumo eléctrico y costo", d:"Cuánta energía gasta tu computadora al mes y cuánto cuesta según tu tarifa.", m:"m9" },
    C5:{ t:"Tamaño de imagen, audio y video", d:"Cuánto ocupa una imagen, un audio o un video sin comprimir y comprimido.", m:"m2" },
    C6:{ t:"Plan de respaldo 3-2-1", d:"Cuánto espacio necesitas para tus copias y una lista personal de respaldos.", m:"m14" },
    C7:{ t:"Reparto del presupuesto de una PC", d:"Cómo repartir tu presupuesto entre las piezas según el uso que le darás.", m:"m15" }
  }
};
// Ayudante para que cada archivo de módulo se registre.
window.registrarModulo = function (m) { window.CURSO.modulos.push(m); window.CURSO.modulos.sort(function (a, b) { return a.n - b.n; }); };
