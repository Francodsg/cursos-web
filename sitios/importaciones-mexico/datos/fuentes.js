// Fuentes oficiales, fuentes secundarias consultadas y «Qué cambió en 2025–2026».
(function () {
  "use strict";
  window.FUENTES = {
    oficiales: [
      { nombre: "Agencia Nacional de Aduanas de México (ANAM)", url: "https://www.anam.gob.mx", uso: "Aduanas, comunicados, horarios, trámites de despacho." },
      { nombre: "SAT: Normatividad (RMF y RGCE) y anexos", url: "https://www.sat.gob.mx/minisitio/NormatividadRMFyRGCE/", uso: "Reglas Generales de Comercio Exterior 2026, anexos 1, 2, 10, 22 y resoluciones de modificación." },
      { nombre: "SAT: Padrón de Importadores y de Sectores Específicos", url: "https://www.sat.gob.mx/minisitio/PadronImportadoresExportadores/", uso: "Inscripción, suspensión, fichas 5/LA, 6/LA, 7/LA y Anexo 10." },
      { nombre: "Cámara de Diputados: leyes federales vigentes", url: "https://www.diputados.gob.mx/LeyesBiblio/index.htm", uso: "Ley Aduanera, su Reglamento, LIGIE, Ley de Comercio Exterior, Ley Federal de Derechos, leyes del IVA y del IEPS, Código Fiscal, Ley de Infraestructura de la Calidad." },
      { nombre: "Ley Aduanera (texto vigente y reformas)", url: "https://www.diputados.gob.mx/LeyesBiblio/ref/ladua.htm", uso: "Base legal del despacho, regímenes, infracciones y sanciones." },
      { nombre: "Diario Oficial de la Federación (DOF)", url: "https://www.dof.gob.mx", uso: "Publicación oficial de decretos, reglas, acuerdos y tipo de cambio." },
      { nombre: "Sistema de Información del DOF (SIDOF)", url: "https://sidof.segob.gob.mx", uso: "Búsqueda de publicaciones del DOF por fecha y tema." },
      { nombre: "Sistema Nacional de Información de Comercio Exterior (SNICE)", url: "https://www.snice.gob.mx", uso: "Consulta de fracciones, aranceles, regulaciones y NOM por fracción." },
      { nombre: "Secretaría de Economía: comercio exterior y tratados", url: "https://www.gob.mx/se", uso: "Tratados, permisos, cupos, PROSEC, IMMEX, prácticas desleales." },
      { nombre: "Texto del T-MEC", url: "https://www.gob.mx/t-mec", uso: "Capítulos de reglas de origen, procedimientos de origen y facilitación." },
      { nombre: "Resumen del Acuerdo Global Modernizado México–UE (SE, 2026)", url: "https://www.gob.mx/cms/uploads/attachment/file/1079169/20260516_Resumen_TLCUEM_Modernizado_vf.pdf", uso: "Contenido del nuevo acuerdo con la Unión Europea." },
      { nombre: "Red de tratados de México (SE)", url: "https://www.gob.mx/cms/uploads/attachment/file/435402/2.4.14_Mx_red_de_TLCs.pdf", uso: "Mapa oficial de los tratados." },
      { nombre: "Ventanilla Única (VUCEM / VUTCE)", url: "https://www.ventanillaunica.gob.mx", uso: "Trámites electrónicos de comercio exterior, MVE, permisos." },
      { nombre: "COFEPRIS", url: "https://www.gob.mx/cofepris", uso: "Permisos sanitarios de importación, avisos de funcionamiento, registros." },
      { nombre: "SENASICA (SADER)", url: "https://www.gob.mx/senasica", uso: "Requisitos fitosanitarios y zoosanitarios, módulos de consulta, inspección en puertos." },
      { nombre: "SEMARNAT", url: "https://www.gob.mx/semarnat", uso: "Especies CITES, productos forestales, residuos." },
      { nombre: "Catálogo Mexicano de Normas (SE)", url: "https://www.sinec.gob.mx", uso: "Texto vigente de NOM y NMX." },
      { nombre: "SAT: lista de contribuyentes del artículo 69-B (empresas que facturan operaciones simuladas)", url: "https://www.sat.gob.mx", uso: "Verificar que un proveedor o intermediario no esté en la lista." },
      { nombre: "Banco de México", url: "https://www.banxico.org.mx", uso: "Tipo de cambio para solventar obligaciones (FIX)." },
      { nombre: "Data México (Secretaría de Economía)", url: "https://www.economia.gob.mx/datamexico", uso: "Estadísticas de importaciones por producto y país." },
      { nombre: "Suprema Corte de Justicia de la Nación: AR 199/2025 (DTA)", url: "https://www2.scjn.gob.mx/Juridica/Engroses/Cerrados/Publico/Proyecto/2026/01/AR199_2025.pdf", uso: "Criterio sobre el DTA diferenciado." },
      { nombre: "PRODECON", url: "https://www.gob.mx/prodecon", uso: "Defensa gratuita del contribuyente y acuerdos conclusivos." },
      { nombre: "IMPI", url: "https://www.gob.mx/impi", uso: "Registro de marcas y búsqueda de marcas registradas." },
      { nombre: "Cámara de Comercio Internacional (ICC): Incoterms 2020", url: "https://iccwbo.org", uso: "Reglas oficiales de los Incoterms (publicación de la ICC)." },
      { nombre: "Organización Mundial de Aduanas: Sistema Armonizado", url: "https://www.wcoomd.org", uso: "Nomenclatura del Sistema Armonizado y sus enmiendas." }
    ],
    secundarias: [
      { nombre: "EY: Reformas a la Ley Aduanera para 2026", url: "https://www.ey.com/es_mx/technical/tax/boletines-fiscales/reformas-ley-aduanera-para-2026" },
      { nombre: "PwC: Reglas Generales de Comercio Exterior para 2026", url: "https://www.pwc.com/mx/es/impuestos/novedades-fiscales/reglas-generales-de-comercio-exterior-para-2026.html" },
      { nombre: "KPMG: RGCE 2026", url: "https://kpmg.com/mx/es/tendencias/2026/01/flash-reglas-generales-de-comercio-exterior-para-2026.html" },
      { nombre: "Crowe: Anexos 5, 22 y 29 de las RGCE 2026", url: "https://www.crowe.com/mx/noticias/publicacion-dof-anexos-5-22-29-de-las-rgce-2026" },
      { nombre: "IDC: prórroga de la MVE (octubre de 2026)", url: "https://idconline.mx/comercio-exterior/2026/10/06/manifestacion-de-valor-electronica-sat-aplaza-fecha-limite-de-presentacion-electronica" },
      { nombre: "IDC: nueva Ventanilla Única (VUTCE)", url: "https://idconline.mx/comercio-exterior/2026/05/06/nueva-ventanilla-unica-de-tramites-de-comercio-exterior-2026-todo-lo-que-debes-saber-sobre-el-nuevo-decreto" },
      { nombre: "Holland & Knight: prórroga de la MVE", url: "https://www.hklaw.com/en/insights/publications/2026/08/nueva-prorroga-para-la-manifestacion-de-valor-electronica-en-mexico" },
      { nombre: "Joffroy: cómo leer una cotización de agente aduanal", url: "https://joffroy.com/es-mx/blog/como-leer-cotizacion-agente-aduanal" },
      { nombre: "Trade Law College: cuotas de derechos 2026", url: "https://www.tradelawcollege.edu.mx/single-post/nuevas-cuotas-de-derechos-para-las-gestiones-aduaneras-anexo-4-rmf-para-2026" },
      { nombre: "COMCE Sur: resultados de la revisión del T-MEC", url: "https://www.comce-sur.org.mx/blog/croce-7/resultados-de-la-revision-conjunta-del-t-mec-01-julio-2026-25" },
      { nombre: "Tax Today México: actualización de mercancías sujetas a NOM", url: "https://www.taxtodaymexico.com/actualizan-mercancias-sujetas-al-cumplimiento-de-nom-en-importaciones/" },
      { nombre: "Siempre al Día: reforma arancelaria 2026", url: "https://siemprealdia.co/mexico/fiscal/reforma-arancelaria/" },
      { nombre: "Expansión: IEPS 2026", url: "https://expansion.mx/economia/2025/12/31/ieps-impuesto-2026" },
      { nombre: "Uno TV: prohibición de vapeadores", url: "https://www.unotv.com/nacional/es-oficial-entra-en-vigor-prohibicion-de-vapeadores-en-mexico-este-16-de-enero/" }
    ]
  };

  window.CAMBIOS = [
    { titulo: "Reforma a la Ley Aduanera", fecha: "DOF 19/11/2025 · vigente desde el 1/1/2026", tasa: "patente",
      texto: "La patente de agente aduanal deja de ser indefinida (hasta 20 años, prorrogable) y se exige certificación periódica. Se eliminan las excluyentes de responsabilidad: el agente responde por clasificación, NICO, valor y regulaciones no arancelarias. La autoridad puede investigar la identidad del importador y la razón de negocio de cada operación. Suben las multas y se piden garantías cuando el precio declarado es menor al estimado. El Reglamento se reformó el 23/02/2026.",
      leccion: "3.2" },
    { titulo: "Reglas Generales de Comercio Exterior 2026", fecha: "DOF 27/12/2025 · modificaciones 14/05/2026 y 22/09/2026",
      texto: "Nuevas reglas para aplicar la reforma. El Anexo 10 (sectores específicos) se publicó el 14/01/2026 y el Anexo 22 (claves del pedimento) se ha modificado varias veces.", leccion: "3.3" },
    { titulo: "Aranceles más altos a países sin tratado", fecha: "DOF 29/12/2025 · vigente desde el 1/1/2026", tasa: "aranceles2026",
      texto: "1,463 fracciones arancelarias subieron a tasas de entre 5 % y 50 % para mercancías de países sin tratado con México, como China. Los socios con tratado conservan su preferencia si cumplen las reglas de origen.", leccion: "8.3" },
    { titulo: "Tasa global de paquetería de 33.5 %", fecha: "2025–2026 (fecha de inicio por verificar)", tasa: "tasaGlobalSinTratado",
      texto: "Los envíos por mensajería y paquetería de países sin tratado pagan una tasa global de 33.5 % (antes 19 %).", leccion: "13.8" },
    { titulo: "Manifestación de Valor Electrónica y nueva ventanilla única", fecha: "2026 (fechas pospuestas varias veces)", tasa: "mve",
      texto: "La VUCEM pasa a ser la Ventanilla Única de Trámites de Comercio Exterior (VUTCE). La MVE se presenta en forma electrónica con una entrada escalonada según el régimen, de acuerdo con el último reporte.", leccion: "6.8" },
    { titulo: "Prevalidación más cara", fecha: "RGCE 2026", tasa: "prevalidacion", texto: "El aprovechamiento por prevalidar un pedimento pasó de $310 a $350 (según análisis de PwC).", leccion: "8.8" },
    { titulo: "DTA: criterio de la Suprema Corte", fecha: "Noviembre de 2026", tasa: "dtaMillar",
      texto: "La SCJN confirmó que el cobro del DTA diferenciado (8 al millar sin tratado y cuota fija con tratado) es constitucional.", leccion: "8.4" },
    { titulo: "Revisión conjunta del T-MEC", fecha: "1/07/2026", tasa: "tmec",
      texto: "Estados Unidos no aceptó extender el tratado 16 años. El T-MEC sigue vigente, con revisiones anuales; vencería en 2036 si no se renueva. Las preferencias y las reglas de origen no cambiaron.", leccion: "14.4" },
    { titulo: "Acuerdo Global Modernizado con la Unión Europea", fecha: "Firmado el 22/05/2026", tasa: "agm",
      texto: "Moderniza el TLCUEM de 2000. La UE concluyó su procedimiento interno en julio de 2026; falta confirmar la entrada en vigor.", leccion: "14.5" },
    { titulo: "Prohibición de vapeadores", fecha: "16/01/2026", tasa: "vapeadores", texto: "Quedan prohibidos la producción, venta, importación y exportación de vapeadores y cigarros electrónicos.", leccion: "18.8" },
    { titulo: "IEPS 2026", fecha: "Vigente desde el 1/1/2026", tasa: "iepsBebidas", texto: "Sube el IEPS a bebidas saborizadas (≈ $3.08 por litro), tabaco (200 %) y otros productos con nicotina; se crea un IEPS a videojuegos violentos.", leccion: "8.6" },
    { titulo: "Franquicia de pasajeros homologada", fecha: "5.ª RMRGCE 2025", tasa: "franquicia", texto: "La franquicia es de 500 USD por persona por cualquier vía (aérea, marítima o terrestre).", leccion: "13.9" },
    { titulo: "Actualización de NOM en el punto de entrada", fecha: "2026", tasa: "anexoNom",
      texto: "Se actualizó el Anexo 2.4.1 (por ejemplo, NOM-221 de telecomunicaciones, NOM-012-CONAGUA, NOM-033-ENER) y se prorrogaron cambios de NOM-001-SCFI y NOM-024-SCFI.", leccion: "17.2" }
  ];
})();
