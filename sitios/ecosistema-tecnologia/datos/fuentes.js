// Fuentes de los datos del curso, agrupadas por tipo.
(function (g) {
  g.FUENTES = [
    { grupo: "Informes anuales y de resultados de las empresas", items: [
      { t: "NVIDIA, informe 10-K del año fiscal 2025", d: "Ingresos por mercado, márgenes, empleados y factores de riesgo", url: "investor.nvidia.com" },
      { t: "AMD, informe 10-K de 2024", d: "Segmentos Data Center, Client, Gaming y Embedded", url: "ir.amd.com" },
      { t: "Intel, informe 10-K de 2024", d: "Áreas de negocio, Intel Foundry y pérdidas de 2024", url: "intc.com" },
      { t: "TSMC, informe anual y resultados de 2024", d: "Ingresos por plataforma y por nodo", url: "investor.tsmc.com" },
      { t: "Samsung Electronics, resultados anuales de 2024", d: "Ingresos y utilidad por división", url: "samsung.com/global/ir" },
      { t: "Apple, informe 10-K del año fiscal 2024", d: "Ingresos por producto y servicios", url: "investor.apple.com" },
      { t: "Microsoft, informe 10-K del año fiscal 2024", d: "Segmentos de la empresa", url: "microsoft.com/investor" },
      { t: "Alphabet, informe 10-K de 2024", d: "Ingresos por fuente, Google Cloud y otras apuestas", url: "abc.xyz/investor" },
      { t: "Amazon, informe 10-K de 2024", d: "Ventas por segmento y por tipo, AWS", url: "ir.aboutamazon.com" },
      { t: "Meta, informe 10-K de 2024", d: "Publicidad, Reality Labs e inversión de capital", url: "investor.atmeta.com" },
      { t: "Tesla, informe 10-K de 2024", d: "Ingresos por segmento, créditos regulatorios y entregas", url: "ir.tesla.com" },
      { t: "ASML, SK hynix y Micron, informes anuales", d: "Ventas y productos de los «socios silenciosos»", url: "asml.com, skhynix.com, micron.com" },
      { t: "Base de datos EDGAR de la SEC", d: "Donde se consultan gratis los 10-K de las empresas de EE. UU.", url: "sec.gov/edgar" }
    ] },
    { grupo: "Documentos técnicos", items: [
      { t: "Documentos técnicos (whitepapers) de las arquitecturas de NVIDIA", d: "Ampere, Hopper, Ada Lovelace y Blackwell: SM, núcleos y memoria", url: "nvidia.com" },
      { t: "Guía de programación de CUDA", d: "Hilos, bloques, mallas, warps y jerarquía de memoria", url: "docs.nvidia.com/cuda" },
      { t: "Estándares JEDEC de memoria", d: "GDDR6, GDDR7, HBM3 y HBM4", url: "jedec.org" },
      { t: "Especificaciones de PCI-SIG y de Intel ATX 3.x", d: "PCIe y conectores de energía 12V-2x6", url: "pcisig.com" },
      { t: "Jouppi y otros, «In-Datacenter Performance Analysis of a Tensor Processing Unit» (ISCA 2017)", d: "Origen de las TPU de Google" },
      { t: "Vaswani y otros, «Attention Is All You Need» (2017)", d: "La arquitectura Transformer" },
      { t: "Krizhevsky, Sutskever y Hinton, artículo de AlexNet (NeurIPS 2012)", d: "El inicio del aprendizaje profundo con GPU" }
    ] },
    { grupo: "Industria, mercado y gobierno", items: [
      { t: "Semiconductor Industry Association (SIA) y WSTS", d: "Tamaño del mercado de semiconductores y cadena de suministro", url: "semiconductors.org" },
      { t: "Agencia Internacional de Energía, «Energy and AI» (2025)", d: "Consumo eléctrico de los centros de datos", url: "iea.org" },
      { t: "Oficina de Industria y Seguridad (BIS) de EE. UU.", d: "Controles de exportación de chips", url: "bis.gov" },
      { t: "Comisión Europea, Ley Europea de Chips", d: "Subsidios y objetivos de producción en Europa", url: "commission.europa.eu" },
      { t: "Jon Peddie Research y Synergy Research Group", d: "Cuotas de mercado de GPU y de la nube (estimaciones)" },
      { t: "TOP500", d: "Lista de las supercomputadoras más potentes", url: "top500.org" },
      { t: "Profeco (México) y organismos de consumo de España", d: "Derechos del consumidor y garantías", url: "gob.mx/profeco" }
    ] },
    { grupo: "Cómo se usaron", items: [
      { t: "Cifras redondeadas", d: "Las cifras se redondearon para facilitar la lectura; cada tabla indica su fecha y su fuente." },
      { t: "La «RTX Ejemplo»", d: "Es una tarjeta ficticia del curso; sus datos son ilustrativos y no corresponden a un producto real." },
      { t: "Precios en pesos mexicanos y euros", d: "Se convirtieron con tipos de cambio de referencia (18,5 pesos y 0,87 euros por dólar); los precios reales cambian cada día." }
    ] }
  ];
})(typeof window !== "undefined" ? window : globalThis);
