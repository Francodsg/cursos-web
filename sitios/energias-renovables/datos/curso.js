// Estructura general del curso. Los módulos se añaden desde datos/modulo-XX.js.
window.CURSO = {
  titulo: "Energías renovables y paneles solares",
  revision: "noviembre de 2026",
  niveles: [
    { n:0, nombre:"Bienvenida", desc:"Cómo funciona el curso, la regla de seguridad y el aviso de vigencia." },
    { n:1, nombre:"Fundamentos: energía y clima", desc:"Qué son las renovables, cambio climático, matriz energética, kW y kWh y el recibo de CFE." },
    { n:2, nombre:"Energía solar", desc:"Del Sol a la electricidad, el sistema fotovoltaico completo y la solar térmica." },
    { n:3, nombre:"Eólica, hidroeléctrica, geotérmica y otras", desc:"Aerogeneradores, presas, vapor de la Tierra, bioenergía y energía del mar." },
    { n:4, nombre:"Baterías y almacenamiento", desc:"Tipos de baterías, capacidad, autonomía, respaldo, vida útil y seguridad." },
    { n:5, nombre:"Paneles solares en México: casa y negocio", desc:"Dimensionar, costos, ahorro, trámites con CFE, seguridad, mantenimiento y negocios." },
    { n:6, nombre:"El futuro y el proyecto final", desc:"Hidrógeno verde, redes inteligentes, empleos verdes, laboratorio y proyecto final." }
  ],
  modulos: [],
  rutas: [
    { id:"completa", nombre:"Ruta completa", desc:"Todos los módulos en orden, de M0 a M14.", modulos:null },
    { id:"expres", nombre:"Ruta exprés", desc:"Solo las lecciones esenciales (★), unas 30 horas.", soloEsenciales:true },
    { id:"casa", nombre:"Quiero paneles en mi casa", desc:"Lo necesario para decidir, dimensionar, contratar y mantener un sistema en tu casa.", modulos:["m2","m3","m4","m9","m10","m11"] },
    { id:"negocio", nombre:"Paneles para mi negocio", desc:"Tarifas comerciales, dimensionamiento, retorno de inversión, impuestos y casos.", modulos:["m2","m4","m10","m11","m12"] },
    { id:"transicion", nombre:"Entender la transición energética", desc:"Clima, todas las renovables y el futuro de la energía limpia.", modulos:["m1","m6","m7","m8","m13"] }
  ],
  sims: {
    S1:{ t:"Matriz energética interactiva", d:"Compara cómo se genera la electricidad en México y en el mundo, por fuente y por año.", m:"m1" },
    S2:{ t:"Efecto invernadero", d:"Cambia la concentración de CO₂ y observa cuánta energía se queda atrapada y cómo sube la temperatura.", m:"m1" },
    S3:{ t:"Trayectoria del Sol", d:"Elige mes, hora y latitud; mira la altura del Sol y cuánta luz recibe un panel según su inclinación.", m:"m3" },
    S4:{ t:"Efecto fotovoltaico", d:"Fotones que llegan a una unión PN, liberan electrones y crean corriente; cambia la luz y el color.", m:"m3" },
    S5:{ t:"Curva I–V de un panel", d:"Curva corriente–voltaje y de potencia con irradiancia y temperatura variables; punto de máxima potencia.", m:"m3" },
    S6:{ t:"Sombras y diodos de derivación", d:"Sombrea celdas de una cadena y compara la potencia con y sin diodos de derivación.", m:"m3" },
    S7:{ t:"Inversor de CD a CA", d:"Cómo un inversor convierte la corriente continua del panel en una onda alterna de 60 Hz.", m:"m4" },
    S8:{ t:"Aerogenerador", d:"Cambia la velocidad del viento y el tamaño del rotor: potencia, límite de Betz y curva de potencia.", m:"m6" },
    S9:{ t:"Central hidroeléctrica", d:"Ajusta el caudal y la altura del salto y mira la potencia que genera la turbina.", m:"m7" },
    S10:{ t:"Planta geotérmica flash", d:"Del pozo productor al separador, la turbina, el condensador y la reinyección.", m:"m8" },
    S11:{ t:"Batería día y noche", d:"Un panel carga una batería de día y la casa la descarga de noche; mira el estado de carga hora por hora.", m:"m9" },
    S12:{ t:"Casa solar en 24 horas", d:"Generación contra consumo hora por hora, energía entregada a la red, recibida y saldo bimestral.", m:"m10" },
    S13:{ t:"Red con renovables: la curva del pato", d:"Agrega solar, eólica y almacenamiento a la red y observa la demanda neta durante el día.", m:"m2" },
    S14:{ t:"Electrolizador de hidrógeno", d:"Electricidad renovable que separa el agua en hidrógeno y oxígeno; producción y eficiencia.", m:"m13" }
  },
  calcs: {
    C1:{ t:"Conversor de unidades de energía y potencia", d:"W, kW, MW, Wh, kWh, MWh, GWh, julios y kWp.", m:"m2" },
    C2:{ t:"Consumo y costo por aparato", d:"Agrega tus aparatos: kWh al bimestre y costo aproximado.", m:"m2" },
    C3:{ t:"Recibo de CFE por escalones", d:"Simula un recibo doméstico con escalones básico, intermedio y excedente (precios editables).", m:"m2" },
    C4:{ t:"Huella de carbono de tu electricidad", d:"Toneladas de CO₂ al año según tu consumo y el factor de emisión (editable).", m:"m1" },
    C5:{ t:"Horas solares pico por estado", d:"Valor orientativo de HSP de tu estado y energía que produce cada kWp.", m:"m3" },
    C6:{ t:"Dimensionamiento fotovoltaico residencial", d:"De tus kWh al bimestre a los kWp, número de paneles y área de techo.", m:"m10" },
    C7:{ t:"Número de paneles y área de techo", d:"Cuántos paneles caben en tu techo y cuánta potencia suman.", m:"m4" },
    C8:{ t:"Configuración de cadenas (uso educativo)", d:"Voc en frío y Vmp en calor contra los límites del inversor.", m:"m4" },
    C9:{ t:"Ahorro y retorno de inversión", d:"Años de recuperación, VPN y TIR con inflación de la tarifa y degradación.", m:"m10" },
    C10:{ t:"Banco de baterías y autonomía", d:"kWh necesarios, profundidad de descarga, voltaje del banco y Ah.", m:"m9" },
    C11:{ t:"Calentador solar de agua", d:"Litros por persona, tamaño del calentador y ahorro de gas.", m:"m5" },
    C12:{ t:"Potencia eólica", d:"P = ½ρAv³ con límite de Betz y eficiencia del aerogenerador.", m:"m6" },
    C13:{ t:"Potencia hidráulica", d:"P = ρ·g·Q·H·η y energía anual con factor de planta.", m:"m7" },
    C14:{ t:"Retorno para negocio", d:"Ahorro en energía y demanda, deducción fiscal orientativa y recuperación.", m:"m12" },
    C15:{ t:"Comparador de costo nivelado (LCOE)", d:"Costo por kWh a lo largo de la vida útil de un proyecto.", m:"m8" }
  }
};
// Ayudante para que cada archivo de módulo se registre.
window.registrarModulo = function (m) { window.CURSO.modulos.push(m); window.CURSO.modulos.sort(function (a, b) { return a.n - b.n; }); };
