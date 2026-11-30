// Fuentes oficiales, datos con vigencia, lista «Antes de contratar», alertas de fraude y preguntas frecuentes.
window.FUENTES = {
  intro: "Las tarifas, los trámites, los límites legales y los precios de la energía **cambian**. Este curso se revisó en {{FECHA}}. Antes de tomar una decisión de dinero o de hacer un trámite, verifica la información vigente en estas fuentes oficiales. Las direcciones pueden cambiar: si alguna no abre, búscala por el nombre de la institución.",
  lista: [
    { g: "Tarifas, recibo y trámites", n: "CFE · Comisión Federal de Electricidad", url: "cfe.mx", d: "Tarifas vigentes por región y mes, consulta de recibos, requisitos y formatos de la **solicitud de interconexión** de generación distribuida, centros de atención." },
    { g: "Tarifas, recibo y trámites", n: "CFE Suministrador de Servicios Básicos", url: "cfe.mx (sección de clientes)", d: "Contratos de suministro, cambio a medidor bidireccional y facturación de la energía entregada y recibida." },
    { g: "Política y regulación", n: "SENER · Secretaría de Energía", url: "gob.mx/sener", d: "Planeación del sector (PRODESEN y programas sectoriales), estadísticas de generación y metas de energía limpia." },
    { g: "Política y regulación", n: "CNE · Comisión Nacional de Energía (antes CRE)", url: "gob.mx/cne", d: "Regulación del sector eléctrico: reglas de generación distribuida, contratos de interconexión, permisos y disposiciones técnicas." },
    { g: "Política y regulación", n: "CENACE · Centro Nacional de Control de Energía", url: "gob.mx/cenace", d: "Operación de la red y datos de demanda y generación en tiempo casi real." },
    { g: "Leyes, normas e impuestos", n: "DOF · Diario Oficial de la Federación", url: "dof.gob.mx", d: "Texto vigente de la **Ley del Sector Eléctrico**, sus reglamentos y las Normas Oficiales Mexicanas (por ejemplo, NOM-001-SEDE)." },
    { g: "Leyes, normas e impuestos", n: "SAT · Servicio de Administración Tributaria", url: "sat.gob.mx", d: "Reglas de deducción de inversiones (art. 34 de la LISR), facturación electrónica (CFDI) e IVA. Consulta siempre a un contador." },
    { g: "Ahorro de energía y financiamiento", n: "CONUEE · Comisión Nacional para el Uso Eficiente de la Energía", url: "gob.mx/conuee", d: "Guías de ahorro de energía, etiquetas de eficiencia y normas de eficiencia energética." },
    { g: "Ahorro de energía y financiamiento", n: "FIDE · Fideicomiso para el Ahorro de Energía Eléctrica", url: "fide.org.mx", d: "Programas de financiamiento y sello FIDE para equipos eficientes y sistemas fotovoltaicos." },
    { g: "Certificación de personas", n: "CONOCER", url: "conocer.gob.mx", d: "Estándares de competencia como el **EC0586** (instalación de sistemas fotovoltaicos en residencia, comercio e industria) y el directorio de personas certificadas." },
    { g: "Recurso solar y datos internacionales", n: "Atlas Nacional de Zonas con Alto Potencial de Energías Limpias (AZEL)", url: "dgel.energia.gob.mx/azel", d: "Mapas de potencial solar, eólico, geotérmico e hidráulico de México." },
    { g: "Recurso solar y datos internacionales", n: "Global Solar Atlas (Banco Mundial)", url: "globalsolaratlas.info", d: "Irradiación y producción estimada por kWp en cualquier punto del mapa." },
    { g: "Recurso solar y datos internacionales", n: "PVWatts (NREL)", url: "pvwatts.nrel.gov", d: "Calculadora gratuita de producción fotovoltaica hora por hora." },
    { g: "Recurso solar y datos internacionales", n: "IRENA, IEA y Ember", url: "irena.org · iea.org · ember-energy.org", d: "Estadísticas mundiales de capacidad, generación, costos (LCOE) y empleos de las energías renovables." }
  ],
  datos: [
    { t: "Precios de la tarifa doméstica 1 usados en la calculadora C3 (básico, intermedio, excedente)", fecha: "noviembre de 2026", verificarEn: "CFE, tarifas del mes y de tu región" },
    { t: "Límite de consumo para pasar a la tarifa DAC (por ejemplo, 250 kWh al mes en la tarifa 1)", fecha: "noviembre de 2026", verificarEn: "CFE" },
    { t: "Rangos de costo por kWp instalado en casa y en negocio", fecha: "noviembre de 2026", verificarEn: "Al menos tres cotizaciones por escrito de instaladores certificados" },
    { t: "Límite de potencia de la generación distribuida exenta de permiso (antes 0,5 MW; modificado por la reforma de 2025)", fecha: "noviembre de 2026", verificarEn: "DOF (Ley del Sector Eléctrico y su reglamento) y CNE" },
    { t: "Esquemas de contraprestación (medición neta, facturación neta, venta total) y vigencia de los saldos", fecha: "noviembre de 2026", verificarEn: "CNE y CFE" },
    { t: "Requisitos y tiempos de la solicitud de interconexión", fecha: "noviembre de 2026", verificarEn: "CFE" },
    { t: "Deducción inmediata del 100 % de equipo de energía renovable (art. 34 de la LISR) y sus requisitos", fecha: "noviembre de 2026", verificarEn: "SAT y tu contador" },
    { t: "Factor de emisión del sistema eléctrico (≈ 0,44 kg de CO₂ por kWh)", fecha: "noviembre de 2026", verificarEn: "Publicación anual de la autoridad de energía y SEMARNAT" },
    { t: "Matriz energética de México y del mundo (porcentajes por fuente)", fecha: "noviembre de 2026", verificarEn: "SENER (PRODESEN), CENACE, IEA y Ember" },
    { t: "Horas solares pico por estado", fecha: "noviembre de 2026", verificarEn: "Global Solar Atlas, PVWatts o AZEL" },
    { t: "Precio del gas LP usado en la calculadora del calentador solar", fecha: "noviembre de 2026", verificarEn: "Precios máximos vigentes publicados por el gobierno federal" }
  ],
  checklist: [
    "Tengo mi historial de consumo de 12 meses (6 bimestres) y sé mi tarifa.",
    "Ya reduje consumos innecesarios (focos LED, refrigerador en buen estado, sin fugas).",
    "Revisé que mi techo esté en buen estado, impermeabilizado y sin sombras importantes.",
    "Pedí al menos **tres cotizaciones por escrito** con el mismo tamaño de sistema (kWp).",
    "Cada cotización indica marca, modelo y cantidad de paneles e inversor, con sus fichas técnicas.",
    "La cotización incluye estructura, cableado, protecciones, mano de obra, trámite con CFE y, si aplica, verificación (UVIE).",
    "El instalador tiene certificación (por ejemplo, el estándar EC0586 de CONOCER) y experiencia comprobable.",
    "Conozco las garantías: producto del panel (10–15 años), producción (25–30 años), inversor (5–12 años) y mano de obra.",
    "Me explicaron la producción esperada en kWh al año y el ahorro estimado, no solo «vas a pagar cero».",
    "Sé quién hace el trámite de interconexión con CFE y cuánto tarda aproximadamente.",
    "Si hay financiamiento, conozco la tasa, el CAT, el plazo y qué pasa si dejo de pagar.",
    "Tengo un contrato firmado con fechas, forma de pago por avance y penalizaciones."
  ],
  fraudes: [
    ["«Vas a pagar cero pesos para siempre»", "Siempre hay un cargo mínimo y la producción varía. Desconfía de promesas absolutas; pide la estimación en kWh."],
    ["Pago total por adelantado", "Lo sano es pagar por avance (anticipo, entrega de equipo, instalación y conexión). Nunca pagues todo antes de recibir el equipo."],
    ["Equipo sin marca ni ficha técnica", "Exige marca, modelo y número de serie de paneles e inversor. Comprueba en la página del fabricante."],
    ["«Nosotros somos CFE» o «tenemos convenio con CFE»", "CFE no vende paneles de puerta en puerta. Verifica cualquier supuesto convenio directamente con CFE."],
    ["Presión para firmar hoy", "Una oferta seria te deja comparar. Las «promociones que terminan hoy» son una táctica de presión."],
    ["Sin trámite de interconexión", "Conectar paneles a la red sin contrato con CFE puede ser peligroso y causar problemas con tu medidor y tu recibo."]
  ],
  faq: [
    { p: "¿Los paneles solares funcionan cuando está nublado?", r: "Sí, pero producen menos: con nubes densas, de 10 a 30 % de lo normal. El cálculo anual ya considera los días nublados porque usa horas solares pico promedio.", lec: "3-2" },
    { p: "¿Cuántos paneles necesita una casa?", r: "Depende de tu consumo y tu estado. Como referencia, una casa que consume 500 kWh al bimestre en un lugar con 5,5 horas solares pico necesita unos 3,8 kWp, es decir, unos 7 paneles de 550 W. Usa la calculadora [C6](#/calculadora/C6).", lec: "10-5" },
    { p: "¿Cuánto cuesta instalar paneles en una casa?", r: "Varía mucho por tamaño, marca y ciudad. Revisa los rangos orientativos de la lección 10.7 y pide **al menos tres cotizaciones** por escrito. Los precios cambian: verifica siempre.", lec: "10-7" },
    { p: "¿En cuántos años se recuperan?", r: "Con tarifas altas (como DAC o el escalón excedente) suele ser de 3 a 6 años; con tarifas bajas y subsidiadas puede pasar de 10. Usa la calculadora [C9](#/calculadora/C9).", lec: "10-8" },
    { p: "¿Si se va la luz, mis paneles me dan electricidad?", r: "En un sistema interconectado común, **no**: el inversor se apaga por seguridad para no electrocutar a quien repara la red. Para tener luz en un apagón necesitas un sistema híbrido con baterías.", lec: "4-6" },
    { p: "¿Necesito baterías?", r: "En la ciudad, con red de CFE y medición neta, normalmente no: la red funciona como «batería». Las baterías se usan para respaldo en apagones o en lugares sin red.", lec: "9-1" },
    { p: "¿Qué es la medición neta?", r: "Un esquema en el que la energía que entregas a la red se resta de la que tomas. Si en el periodo entregas más, te queda un saldo a favor para los siguientes periodos (con las reglas y vigencia del contrato).", lec: "11-2" },
    { p: "¿Tengo que hacer algún trámite con CFE?", r: "Sí. Para conectar paneles a la red se presenta una **solicitud de interconexión** y se firma un contrato; CFE cambia el medidor por uno bidireccional. Los requisitos cambian: verifica en CFE.", lec: "11-3" },
    { p: "¿Cuánto duran los paneles?", r: "Unos 25 a 30 años o más; pierden alrededor de 0,5 % de producción por año. El inversor suele durar de 10 a 15 años.", lec: "4-9" },
    { p: "¿Qué mantenimiento necesitan?", r: "Limpieza con agua y un cepillo suave cuando hay polvo (desde el suelo o por personal con equipo de seguridad), inspección visual y revisar el monitoreo. Nunca uses químicos abrasivos.", lec: "11-8" },
    { p: "¿Sirven en un departamento o si rento?", r: "Es más difícil: necesitas permiso del dueño o del condominio y acceso al techo. Algunas opciones son paneles en áreas comunes o contratos de arrendamiento.", lec: "10-1" },
    { p: "¿Un negocio puede deducir los paneles?", r: "La Ley del ISR permite, con requisitos, deducir de inmediato el 100 % de la inversión en equipo de generación con fuentes renovables. Consulta a tu contador y verifica la ley vigente.", lec: "12-6" },
    { p: "¿Qué pasa con los paneles cuando ya no sirven?", r: "Se pueden reciclar: vidrio, aluminio y cobre se recuperan. La industria del reciclaje de paneles está creciendo.", lec: "13-7" },
    { p: "¿El granizo rompe los paneles?", r: "Los paneles certificados resisten granizo de unos 25 mm a gran velocidad. El granizo muy grande puede dañarlos: revisa que tu seguro de casa los incluya.", lec: "11-10" }
  ]
};
