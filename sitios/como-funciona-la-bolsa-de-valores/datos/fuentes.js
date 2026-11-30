// Fuentes oficiales para verificar datos que cambian.
window.BOLSA = window.BOLSA || {};
BOLSA.fuentes = [
  { id: "bmv", n: "Bolsa Mexicana de Valores (BMV)", u: "https://www.bmv.com.mx", d: "Emisoras listadas, reportes trimestrales y anuales (sistema Emisnet), horarios de operación, índices (S&P/BMV IPC) y reglamento interior." },
  { id: "biva", n: "Bolsa Institucional de Valores (BIVA)", u: "https://www.biva.mx", d: "Segunda bolsa de México (opera desde 2018): emisoras, información de mercado e índices FTSE BIVA." },
  { id: "cnbv", n: "Comisión Nacional Bancaria y de Valores (CNBV)", u: "https://www.gob.mx/cnbv", d: "Regulador y supervisor del mercado de valores. Consulta el **Padrón de Entidades Supervisadas** para saber si una casa de bolsa, banco o asesor de inversiones está autorizado." },
  { id: "condusef", n: "CONDUSEF", u: "https://www.condusef.gob.mx", d: "Comisión Nacional para la Protección y Defensa de los Usuarios de Servicios Financieros: quejas, alertas de fraude, el **SIPRES** (registro de prestadores de servicios financieros) y el Buró de Entidades Financieras." },
  { id: "sipres", n: "SIPRES de CONDUSEF", u: "https://webapps.condusef.gob.mx/SIPRES/", d: "Sistema de Registro de Prestadores de Servicios Financieros: comprueba que la institución exista y esté registrada." },
  { id: "buro", n: "Buró de Entidades Financieras", u: "https://www.buro.gob.mx", d: "Compara reclamaciones, sanciones y prácticas de las instituciones financieras." },
  { id: "banxico", n: "Banco de México (Banxico)", u: "https://www.banxico.org.mx", d: "Tasa de interés objetivo, tipo de cambio FIX, resultados de subastas de CETES y otros valores gubernamentales, inflación esperada." },
  { id: "sat", n: "Servicio de Administración Tributaria (SAT)", u: "https://www.sat.gob.mx", d: "Reglas vigentes del ISR sobre ganancias en bolsa, dividendos e intereses, declaración anual y constancias. Las tasas que usa el curso son ejemplos: confirma las vigentes aquí o con un contador." },
  { id: "dof", n: "Diario Oficial de la Federación (DOF)", u: "https://www.dof.gob.mx", d: "Texto vigente de la Ley del Mercado de Valores, la Ley del ISR y sus reformas." },
  { id: "cetesdirecto", n: "Cetesdirecto", u: "https://www.cetesdirecto.com", d: "Programa del Gobierno de México para comprar valores gubernamentales (CETES, Bonos M, Udibonos, Bondes) sin intermediarios. Montos mínimos y tasas vigentes." },
  { id: "indeval", n: "Indeval", u: "https://www.indeval.com.mx", d: "Institución para el Depósito de Valores: custodia y liquidación de valores en México." },
  { id: "amib", n: "Asociación Mexicana de Instituciones Bursátiles (AMIB)", u: "https://www.amib.com.mx", d: "Gremio de las casas de bolsa y organismo que certifica a promotores y asesores." },
  { id: "consar", n: "CONSAR", u: "https://www.gob.mx/consar", d: "Comisión Nacional del Sistema de Ahorro para el Retiro: información sobre Afores, comisiones y rendimientos." },
  { id: "inegi", n: "INEGI", u: "https://www.inegi.org.mx", d: "Índice Nacional de Precios al Consumidor (INPC): la inflación oficial de México." },
  { id: "ipab", n: "IPAB", u: "https://www.gob.mx/ipab", d: "Instituto para la Protección al Ahorro Bancario: protege depósitos bancarios hasta cierto límite, **no** inversiones en valores." },
  { id: "sec", n: "Securities and Exchange Commission (SEC)", u: "https://www.sec.gov", d: "Regulador de valores de Estados Unidos. Su buscador EDGAR tiene los reportes 10-K y 10-Q de las empresas estadounidenses." },
  { id: "investor", n: "Investor.gov (SEC)", u: "https://www.investor.gov", d: "Sitio educativo de la SEC con alertas de fraude y la herramienta para revisar a profesionales de inversión registrados en Estados Unidos." },
  { id: "finra", n: "FINRA BrokerCheck", u: "https://brokercheck.finra.org", d: "Consulta si un broker o asesor de Estados Unidos está registrado y si tiene antecedentes." }
];
