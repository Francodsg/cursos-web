# Plan del sitio 20: curso web «Cómo administrar un abarrotes, un minisúper, una franquicia o un mercado»

> **Estado: plan propuesto, en espera de aprobación.** Todavía no hay código del curso. Carpeta prevista: `sitios/como-administrar-un-abarrotes/`. Solo en español.

## Contexto

Curso extenso y práctico para aprender a administrar una tienda de abarrotes o minisúper, una tienda de conveniencia de cadena (como comisionista o franquiciatario) o un súper o puesto de mercado: cuentas y caja, impuestos en México, inventario y compras, precios y márgenes, punto de venta, personal, acomodo de la tienda y modelos de franquicia. Usa empresas reales como ejemplos (OXXO, 7-Eleven, Circle K, Extra, Modelorama, Tiendas Neto, Soriana, Chedraui, Costco, Smart & Final y la tiendita de la esquina) y una tienda ficticia que acompaña todo el curso: **«Abarrotes Doña Lupe»**, que empieza como tiendita y termina como minisúper con dos sucursales.

Sigue el patrón de los cursos anteriores (en especial el sitio 19): página única con rutas `#/…`, datos en archivos `.js` (uno por módulo), progreso en `localStorage`, buscador propio con sinónimos, quizzes por lección, por módulo, exámenes de nivel y examen final con certificado, modo claro y oscuro, diseño para celular y PC, y pruebas automáticas. Funciona con doble clic en `index.html`, sin servidor ni internet.

---

## 0. Decisiones

| Tema | Decisión |
|---|---|
| Público | Personas que tienen, heredan o quieren abrir una tiendita, minisúper o puesto de mercado; personas que evalúan ser comisionistas de OXXO o Circle K o franquiciatarios de 7-Eleven; estudiantes de administración. Desde 15 años, sin conocimientos previos. |
| Matemáticas | Aritmética y porcentajes. Todas las fórmulas con ejemplo resuelto y calculadora. |
| País | México como referencia (SAT, IMSS, Profeco, Cofepris). Lo general (caja, inventario, precios, acomodo) sirve en cualquier país; se aclara en cada lección qué es solo de México. |
| Formato | Pesos mexicanos ($), punto decimal como en los tickets de México (12.50), miles con coma (1,250). Las calculadoras aceptan coma o punto. |
| Cifras que cambian | Cada cifra real lleva año, fuente y una etiqueta de estado: **Oficial** (fuente de gobierno o informe de la empresa), **Secundaria** (prensa o firma especializada) o **No verificada** (se muestra en gris con el texto «dato no verificado»). Página «Datos que debes verificar» con todas. Fecha de revisión visible: diciembre de 2026. |
| Impuestos | Educación general, no asesoría fiscal. Aviso visible en el nivel de impuestos: «Confirma con un contador y en sat.gob.mx». Se enseña 2026 y se marca «Cambia en 2027» lo publicado en el DOF del 13 de noviembre de 2026. |
| Empresas reales | Se describen con datos públicos y fuentes, sin publicidad ni logotipos. Nada de recomendar una marca. En simulaciones y formatos se usan tiendas, proveedores y productos ficticios (con marca «genérica»). |
| Seguridad | Prevención de robo con medidas legales y respetuosas (nada de retener o revisar a personas por la fuerza). En extorsión: no negociar solo, denunciar al 089 o al 911 y al Consejo Ciudadano de su estado. |
| Texto | Texto completo en cada lección (no resúmenes). |

---

## 1. Resumen de la investigación (paso 1)

Fuentes consultadas en diciembre de 2026. Estado: **O** = oficial, **S** = secundaria, **NV** = no verificada.

### 1.1 El sector

| Dato | Cifra | Estado | Fuente |
|---|---|---|---|
| Tiendas de abarrotes en México (Censo 2019) | 574,141 abarrotes, 53,553 minisúpers, 6,067 supermercados | S (cita del Censo 2019 de INEGI por el gobierno de N. L.; falta confirmar en la tabla de INEGI) | [nl.gob.mx](https://www.nl.gob.mx/es/publicaciones/resultados-censos-economicos-2019) |
| Peso en el comercio al por menor (2019) | 27.4 % de los establecimientos, ≈ 4.5 % de la producción | S | [INEGI CE2019 (resumen)](https://en.www.inegi.org.mx/contenidos/programas/ce/2019/doc/m_ticonv_ce19.pdf) |
| Censos Económicos 2024 | 7,093,631 establecimientos en total; la cifra exacta de la rama «abarrotes, ultramarinos y misceláneas» no se pudo leer con certeza | O (total) / NV (rama) | [INEGI CE2024](https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2025/ce/CE2024_def.pdf) |
| «Tienditas» según ANPEC | ≈ 1.2 millones de tiendas y pequeños negocios | NV (cifra sin fecha) | [Forbes México](https://forbes.com.mx/?p=699874) |
| Margen promedio del tendero | ≈ 20 % (ANPEC); blogs: 10–25 % | S / NV | [El Financiero](https://www.elfinanciero.com.mx/archivo/tienditas-una-mina-para-empresas/), [El CEO 2026](https://elceo.com/negocios/tienditas-de-la-esquina-margenes-de-ganancia-se-reducen-por-el-alza-de-precios-e-impuestos/) |
| Riesgo 2026 | 77.5 % de tenderos ve su negocio en riesgo (encuesta ANPEC «Pulso de la tienda de barrio 2026», 3,500 tiendas); 60 mil tienditas en riesgo por el IEPS (2025) | S | [El Imparcial](https://www.elimparcial.com/dinero/2026/08/05/la-inseguridad-y-la-inflacion-golpean-con-fuerza-a-la-tiendita-de-barrio-en-mexico-durante-2026-donde-el-alza-en-los-recibos-de-luz-y-la-extorsion-amenazan-con-el-cierre-al-77-de-estos-negocios/), [Publimetro](https://www.publimetro.com.mx/noticias/2025/10/17/ieps-ahoga-al-comercio-formal-caen-ventas-15-por-ciento-y-60-mil-tienditas-estan-en-peligro/) |
| Robo hormiga en tiendas de ANTAD | ≈ 1.6 % de las ventas (2019); 13–14 mil millones de pesos al año | S (cifras viejas) | [IDC 2019](https://idconline.mx/corporativo/2019/12/20/robo-hormiga-a-la-alza-en-temporada-decembrina), [El Financiero](https://elfinanciero.com.mx/empresas/supermercados-y-tiendas-especializadas-pierden-mas-de-13-mil-mdp-al-ano-por-robo-hormiga) |

### 1.2 Empresas de ejemplo

| Empresa | Qué enseña | Datos principales | Estado | Fuente |
|---|---|---|---|---|
| OXXO (FEMSA) | Cadena con **comisionistas**, no franquicia | 24,297 tiendas en México y 25,587 en América al cierre de 2025. No vende franquicias; la mayoría de tiendas las opera un «líder de tienda» con contrato de **comisión mercantil**, sin inversión inicial; otras, empleados directos. Equipo típico de 6 personas. | O (tiendas, modelo) | [FEMSA Informe 2025](https://www.femsa.com/en/press-room/press-release/femsa-presents-2025-integrated-annual-report-and-reaffirms-focus-on-profitability-discipline-and-sustainable-growth/), [Expansión 2026](https://expansion.mx/empresas/2026/08/28/quieres-poner-oxxo-necesitas-administrar-tienda-franquicia), [El Imparcial 2026](https://www.elimparcial.com/dinero/2026/05/27/oxxo-revela-que-para-poner-una-sucursal-no-necesita-inversion-monetaria-inicial-al-operar-bajo-un-modelo-de-comision-mercantil-y-no-como-franquicia-permitiendo-a-particulares-liderar-una-tienda-con-un-equipo-de-seis-personas/) |
| OXXO: pago del comisionista | ≈ 3 % de las ventas, con lo que paga la nómina; la empresa paga luz y renta; el comisionista firma pagarés por el inventario y responde por mermas | NV (nota sin fecha; no hay contrato público) | [Forbes México](https://forbes.com.mx/femsa-comercio-sigue-sin-poder-reproducir-el-exito-de-oxxo/) |
| 7-Eleven México (Iconn, Monterrey) | **Franquicia** tradicional | ≈ 1,800 tiendas y 14,000 colaboradores (dato de la empresa citado por prensa); cuota única reportada de 100 mil a 1 millón de dólares según ventas proyectadas; regalías sin porcentaje público para México | S (tiendas) / NV (inversión, regalías) | [El CEO](https://elceo.com/negocios/cuando-llego-seven-eleven-a-mexico-asi-aterrizo-la-cadena-en-el-pais/), [Expansión 2026](https://expansion.mx/empresas/2026/04/09/quien-es-el-dueno-de-7-eleven-quien-la-opera-en-mexico), [De Dinero](https://www.dedinero.com.mx/ahorro-e-inversion/quieres-abrir-un-7-eleven-esto-cuesta-la-franquicia-y-estos-son-los-requisitos/) |
| Circle K México (Comercializadora Círculo CCK) | Comisionistas con opción de financiamiento | No vende franquicias en México; comisión mercantil; podría financiar 50 % o 100 % de la inversión inicial; ≈ 1,189 tiendas (Circle K, Extra, Fiesta Market). En EE. UU. la franquicia cobra 3 % de regalía + 1.5 % de publicidad (no aplica a México). | S / NV | [El Congresista 2026](https://elcongresista.mx/circle-k-mexico-modelo-operativo-2026), [Entrepreneur (EE. UU.)](https://www.entrepreneur.com/franchises/directory/circlek/329152) |
| Tiendas Extra | Cómo una cervecera tuvo tiendas y las vendió | Grupo Modelo vendió 878 tiendas Extra a Círculo K en 2014 (autorizado por la Cofece) para enfocarse en cerveza; se convirtieron poco a poco | S (varias fuentes coinciden) | [Expansión 2014](https://expansion.mx/negocios/2014/07/22/cfce-autoriza-venta-de-tiendas-extra), [just-food](https://www.just-food.com/news/mexico-circulo-k-buys-extra-chain-from-a-b-inbevs-modelo) |
| Modelorama (Grupo Modelo) | Tienda especializada de un fabricante, con socios | Modelo de negocio de cerveza y botanas con socios; app Modelorama Now (2021, >100 mil pedidos al mes); número de tiendas contradictorio (de 353 a 10 mil según fuente); requisitos en el portal de empresarios Modelorama | NV (número, inversión) | [Forbes México](https://forbes.com.mx/?p=264553), [The Logistics World 2026](https://thelogisticsworld.com/logistica-y-distribucion/tada-como-funciona-el-delivery-de-cerveza-de-grupo-modelo) |
| BEES (Grupo Modelo) y Juntos+ (Coca-Cola FEMSA) | Pedidos digitales al proveedor | BEES: 96 % de los pedidos del canal tradicional de Modelo; Juntos+: ≈ 17 % de las ventas de Coca-Cola FEMSA | S | [DPL News](https://dplnews.com/grupo-modelo-digitaliza-pedidos-con-bees-ia-generativa/), [Expansión 2025](https://expansion.mx/mercadotecnia/2025/11/13/coca-cola-femsa-ayuda-a-tienditas-a-vender-mas-ia) |
| Tiendas Neto (Grupo Salinas) — el «Super Neto» que pidió el curso | Tienda de descuento (*hard discount*) | Desde 2009; más de 1,700 tiendas en 21 estados; marcas propias y surtido corto. Competencia: Tiendas 3B (3,624 tiendas, 2026), Bara de FEMSA (786, 2T 2026) | S | [Expansión 2026](https://expansion.mx/empresas/2026/08/10/duenos-tiendas-baratas-3b-neto-aurrera-chedraui), [ADN40](https://www.adn40.mx/especiales/como-son-y-cual-es-la-historia-tiendas-neto-en-mexico), [El Imparcial](https://www.elimparcial.com/dinero/2026/09/03/tiendas-3b-abre-155-sucursales-en-tres-meses-y-llega-a-3624-tiendas-en-mexico/) |
| Soriana | Súper con varios formatos | 820 tiendas al cierre de 2025: 372 Híper, 136 Súper, 165 Mercado, 106 Express, 41 City Club; 801 a septiembre de 2026 (cierra y reduce tiendas para ganar más por metro cuadrado) | O (reporte a la BMV) | [Soriana 4T25 en BMV](https://www.bmv.com.mx/docs-pub/eventemi/eventemi_1535499_1.pdf), [Expansión 2026](https://expansion.mx/empresas/2026/10/30/soriana-recorta-superficie-comercial-reporte-trimestral-2026) |
| Chedraui | Súper que entra a la proximidad | Al 31 dic 2025: 218 Chedraui, 85 Súper Chedraui, 8 Súper Che, 335 Supercito, 37 Arteli; plan 2026: 147 aperturas, 130 Supercito | O (BMV) / S | [Chedraui en BMV](https://www.bmv.com.mx/es/emisoras/perfil/CHDRAUI-5209), [Expansión 2026](https://expansion.mx/empresas/2026/01/14/chedraui-se-muda-colonia-abrira-147-tiendas-mexico) |
| Smart & Final (Chedraui) | Mayoreo **sin membresía**, útil para surtir una tienda | Entró en 1993 por Tijuana; ≈ 16–17 tiendas en Baja California y Sonora; Chedraui la adquirió en 2021 | S | [Vanguardia](https://vanguardia.com.mx/noticias/una-tienda-como-costco-y-sam-s-club-pero-sin-membresia-smart-final-se-expandira-en-mexico-AI12928679), [El CEO](https://elceo.com/negocios/asi-son-los-smart-final-los-chedraui-de-estados-unidos/) |
| Costco México | Club de precios **con membresía** | Membresía Dorada y Negocio ≈ $600 al año; Ejecutiva $1,200 con 2 % de recompensa (tope $10,000); ≈ 43 clubes en 21 estados | S | [costco.com.mx/membresias](https://www.costco.com.mx/membresias), [ADN40 2026](https://www.adn40.mx/mexico/2026-03-14/esto-cuesta-la-membresia-costco-en-marzo-en-mexico-precios-actualizados/) |
| Tiendita de la esquina | Fortalezas (cercanía, fiado, horario) y riesgos | Tickets promedio de ~$100 en 60 % de comercios (2026) | S | [IDC 2026](https://idconline.mx/finanzas/2026/08/05/tiendas-en-mexico-el-60-de-los-comercios-sobrevive-con-tickets-promedio-de-100-pesos) |

### 1.3 Impuestos y leyes (México)

| Tema | Lo que dice | Estado | Fuente |
|---|---|---|---|
| RESICO personas físicas 2026 | Ingresos hasta $3.5 millones al año. ISR sobre lo cobrado, **sin deducciones**. Tasa mensual sobre el total del mes: hasta $25,000 → 1.00 %; $50,000 → 1.10 %; $83,333.33 → 1.50 %; $208,333.33 → 2.00 %; $3,500,000 → 2.50 %. Retención de 1.25 % cuando se factura a personas morales. | S (varias firmas coinciden; art. 113-E LISR) | [Praxium](https://praxiumconsultores.com/blog/tarifa-resico-personas-fisicas-2026), [Alegra](https://blog.alegra.com/mexico/resico-personas-fisicas/), [LISR en Justia](https://mexico.justia.com/federales/leyes/ley-del-impuesto-sobre-la-renta/titulo-iv/capitulo-ii/seccion-iv) |
| Cambio 2027 | DOF 13 nov 2026: tope de RESICO sube a $5 millones (personas morales a $50 millones), se permite reingresar; Ley de Ingresos 2027 permitiría optar por IVA a 7 % de lo cobrado en RESICO | S (falta leer el DOF) | [IDC 13 nov 2026](https://idconline.mx/fiscal-contable/2026/11/13/reforma-lisr-2027-en-el-dof-impacto-y-entrada-en-vigor), [El Contribuyente](https://www.elcontribuyente.mx/2026/11/reforma-fiscal-2027-es-oficial-que-cambia-en-isr-resico-y-lif/) |
| Factura global CFDI 4.0 | Agrupa ventas al público en general: RFC XAXX010101000, nombre «PÚBLICO EN GENERAL», uso S01, nodo «Información global» con periodicidad, mes y año; IVA e IEPS desglosados. Periodicidad para RESICO: **las fuentes no coinciden** (mensual o diaria/semanal/mensual) | S / NV (periodicidad RESICO) | [IDC 2025](https://idconline.mx/fiscal-contable/2025/07/21/cfdi-global-en-el-resico-claves-para-cumplir-con-el-sat), [Facturama](https://facturama.mx/docs/es/cfdi40/factura-global) |
| IVA de alimentos | Tasa 0 % para la mayoría de alimentos; 16 % para bebidas no lácteas, botanas, dulces y artículos no alimenticios | NV en esta búsqueda (se verificará en la Ley del IVA, art. 2-A, antes de publicar) | — |
| IEPS 2026 | Bebidas saborizadas: $3.0818 por litro con azúcar y $1.50 por litro con edulcorantes; cigarros: 200 % + $0.8516 por cigarro | O (DOF 7 nov 2025) | [DOF en la Gaceta](https://gaceta.diputados.gob.mx/PDF/66/2025/oct/DOF07NOV2025-VariosIEPS.pdf), [Expansión](https://expansion.mx/economia/2025/12/31/ieps-impuesto-2026) |
| Salario mínimo 2026 | $315.04 diarios; $440.87 en la Zona Libre de la Frontera Norte | O (Conasami) | [EY](https://www.ey.com/es_mx/technical/tax/boletines-fiscales/incremento-salarios-minimos-2026) |
| Jornada de 40 horas | Reforma constitucional (DOF 3 mar 2026): 48 h en 2026, 46 h en 2027, 44 h en 2028, 42 h en 2029, 40 h en 2030; sin bajar sueldos | O / S (falta la reforma a la LFT) | [Expansión Política](https://politica.expansion.mx/mexico/2026/03/04/jornada-laboral-40-horas-publicada-dof-entra-en-vigor) |
| Precios a la vista | Art. 7 Bis de la LFPC: mostrar el precio total; no se puede cobrar comisión por pagar con tarjeta | O | [LFPC (Cámara de Diputados)](https://www.diputados.gob.mx/LeyesBiblio/ref/lfpc/LFPC_ref29_11ene18.pdf), [El Imparcial](https://www.elimparcial.com/dinero/2025/11/27/es-legal-que-los-comercios-cobren-comision-por-pagar-con-tarjeta-de-credito-o-debito/) |
| Franquicias | Ley Federal de Protección a la Propiedad Industrial (vigente desde nov 2020): circular de oferta de franquicia (COF) al menos 30 días antes de firmar; regalías fijas o en porcentaje | O (ley) / S (número de artículo) | [WIPO Lex](https://www.wipo.int/wipolex/es/legislation/details/20034), [Justia](https://mexico.justia.com/derecho-corporativo/contrato-de-franquicia/) |
| Higiene | NOM-251-SSA1-2009: almacenamiento, PEPS, limpieza, control de plagas; letrero «Conserve en refrigeración». Temperatura máxima de refrigeración: una guía dice 7 °C; **4 °C no se pudo confirmar** | O (norma) / NV (cifra) | [NOM-251 (gob.mx)](https://www.gob.mx/cms/uploads/attachment/file/130964/NOM-251.pdf), [Agepsa CDMX](https://agepsa.cdmx.gob.mx/storage/app/media/uploaded-files/PRES_TA_04_10_01.pdf) |

### 1.4 Punto de venta y cobro

| Herramienta | Dato | Estado | Fuente |
|---|---|---|---|
| SICAR | Licencia única desde ≈ $4,940 (versión para abarrotes); prueba gratis | S (agregadores) | [Capterra](https://www.capterra.com/p/201314/SICAR-Punto-de-Venta/), [Ficha SICAR Abarrotes](https://fichas.sicar.mx/PDFs/Ficha_Abarrotes.pdf) |
| Loyverse | POS gratis con inventario básico; inventario avanzado (órdenes de compra, etiquetas) y gestión de empleados son complementos de pago | S (precios exactos sin confirmar) | [loyverse.com/pricing](https://loyverse.com/pricing), [Merchant Maverick](https://www.merchantmaverick.com/reviews/loyverse-review/) |
| Terminal Mercado Pago Point | 3.5 % + IVA por venta (cobro al momento); más con meses sin intereses | O (página de la empresa) | [Mercado Pago](https://www.mercadopago.com.mx/herramientas-para-vender/lectores-point) |

Los precios del software y de las terminales se mostrarán como ejemplo con fecha y la nota «revisa el precio vigente»; el curso no recomienda una marca.

### 1.5 Prácticas de administración (conceptos estándar, sin cifra que verificar)

Arqueo de caja con fondo fijo y corte X/Z; separación de dinero personal y del negocio; flujo de efectivo; estado de resultados; punto de equilibrio; capital de trabajo y crédito de proveedores; costo promedio y PEPS; clasificación ABC (≈ 80/15/5 como regla general); punto de reorden = demanda diaria × tiempo de entrega + stock de seguridad; rotación y días de inventario; merma conocida y desconocida; margen frente a *markup* (un *markup* de 25 % da un margen de 20 %); *keystone* (duplicar el costo = 50 % de margen); planograma, zonas calientes, refrigeradores en comodato del proveedor; listas de apertura y cierre.

### 1.6 Datos no verificados (se mostrarán en gris y se intentará verificar durante la construcción)

1. Número de unidades de la rama «abarrotes» en el Censo 2024 de INEGI.
2. 1.2 millones de tienditas (ANPEC).
3. Pago del comisionista de OXXO (≈ 3 %) y forma de cobrar faltantes.
4. Inversión y regalías de 7-Eleven México.
5. Inversión, financiamiento y número de tiendas de Circle K México.
6. Número de tiendas, requisitos e inversión de Modelorama.
7. Periodicidad de la factura global para RESICO.
8. IVA 0 % de alimentos y lista de excepciones (se verificará en la Ley del IVA).
9. Temperatura máxima de refrigeración exigida en la NOM-251.
10. Precios vigentes de SICAR y Loyverse.
11. Márgenes por categoría (refrescos, cigarros, abarrotes, frutas): solo existen estimaciones de blogs; se presentarán como rangos de ejemplo, no como dato.

---

## 2. Estructura del curso

### 2.1 Niveles

| Nivel | Nombre | Módulos |
|---|---|---|
| 0 | Bienvenida | M0 |
| 1 | Conoce el negocio | M1–M3 |
| 2 | El dinero de la tienda: caja y cuentas | M4–M8 |
| 3 | Impuestos y trámites en México | M9–M11 |
| 4 | Inventario y compras | M12–M16 |
| 5 | Precios, ventas y punto de venta | M17–M21 |
| 6 | Personas, seguridad e higiene | M22–M24 |
| 7 | Franquicias, comisionistas y grandes cadenas | M25–M28 |
| 8 | Crecer y proyecto final | M29–M31 |

32 módulos (M0–M31), **227 lecciones**, ≈ 140 horas de lecciones y quizzes más exámenes de nivel.

### 2.2 Plantilla de cada lección

Situación en «Abarrotes Doña Lupe» · objetivos · explicación con tablas y diagramas · fórmula y ejemplo resuelto (cuando aplica) · **«Así lo hacen las cadenas»** (OXXO, Soriana, Costco…, con fuente y estado del dato) · **«En tu tiendita»** (versión con poco dinero y papel y lápiz) · errores frecuentes · actividad con solución · mini-quiz de 5 preguntas · resumen en 5 puntos. ★ = lección esencial (ruta exprés).

### 2.3 Módulos y lecciones

**Nivel 0 — Bienvenida**

- **M0. Cómo usar el curso (4)**: 0.1 Bienvenida y la historia de Doña Lupe ★ · 0.2 Rutas: completa, exprés, «tengo tienda», «quiero una franquicia», «súper o mercado» · 0.3 Diagnóstico de tu tienda (autoevaluación) · 0.4 Cómo leer los datos reales y sus etiquetas.

**Nivel 1 — Conoce el negocio**

- **M1. Tipos de tienda (8)**: 1.1 La tiendita de abarrotes y la miscelánea ★ · 1.2 Minisúper · 1.3 Tienda de conveniencia de cadena (OXXO, 7-Eleven, Circle K) ★ · 1.4 Tienda de descuento (Neto, 3B, Bara) · 1.5 Supermercado e hipermercado (Soriana, Chedraui) · 1.6 Clubes de precio y mayoristas (Costco, Smart & Final) · 1.7 Mercado público, tianguis y central de abasto · 1.8 Tienda especializada de un fabricante (Modelorama, Extra en su historia).
- **M2. Cómo gana dinero una tienda (8)**: 2.1 La fórmula: clientes × ticket promedio × margen ★ · 2.2 Ventas, costo de lo vendido y utilidad bruta ★ · 2.3 Gastos fijos y variables · 2.4 Rotación: vender barato pero rápido · 2.5 Ingresos por servicios (recargas, pagos de servicios, corresponsalía bancaria) · 2.6 El poder del proveedor: comodatos, exhibidores y bonificaciones · 2.7 Por qué cierran las tienditas (datos ANPEC 2026) · 2.8 Caso: un día de ventas de Doña Lupe.
- **M3. Abrir y ordenar la tienda (8)**: 3.1 Ubicación y estudio de la zona ★ · 3.2 Cuánto cuesta poner una tienda: inversión y capital de trabajo ★ · 3.3 Trámites: RFC, uso de suelo, licencia o aviso de funcionamiento, Protección Civil · 3.4 Venta de alcohol y tabaco: permisos y reglas · 3.5 Aviso de funcionamiento sanitario y NOM-251 · 3.6 Básculas verificadas y Profeco · 3.7 Equipo: anaqueles, refrigeradores, báscula, caja · 3.8 Plan de los primeros 90 días.

**Nivel 2 — El dinero de la tienda**

- **M4. La caja y el arqueo diario (8)**: 4.1 Fondo de caja fijo ★ · 4.2 Arqueo paso a paso: billetes, monedas, vales, tarjeta, transferencias ★ · 4.3 Corte X y corte Z · 4.4 Sobrantes y faltantes: causas y qué hacer · 4.5 Retiros parciales y depósitos al banco · 4.6 Caja chica y gastos pagados de la caja · 4.7 Billetes falsos: cómo detectarlos · 4.8 Formato de arqueo imprimible y práctica.
- **M5. Ingresos, gastos y flujo de efectivo (8)**: 5.1 Separar el dinero de la casa y de la tienda ★ · 5.2 Libro diario de ingresos y gastos ★ · 5.3 Flujo de efectivo semanal y mensual ★ · 5.4 El sueldo del dueño · 5.5 Estacionalidad: diciembre, cuesta de enero, regreso a clases · 5.6 Fondo de emergencia del negocio · 5.7 Hoja de cálculo o cuaderno: cómo llevarlo · 5.8 Caso: el mes en que Doña Lupe se quedó sin efectivo.
- **M6. Estado de resultados y punto de equilibrio (7)**: 6.1 Estado de resultados de una tienda ★ · 6.2 Margen bruto y margen neto · 6.3 Punto de equilibrio en pesos y en clientes ★ · 6.4 Utilidad por categoría · 6.5 Comparar meses y años · 6.6 Cómo leer el informe de Soriana o FEMSA (versión sencilla) · 6.7 Actividad: tu estado de resultados.
- **M7. Capital de trabajo, crédito y fiado (7)**: 7.1 Capital de trabajo ★ · 7.2 Crédito de proveedores: días de pago · 7.3 Ciclo de efectivo: inventario, venta, cobro, pago · 7.4 El fiado: reglas, límites y libreta ★ · 7.5 Préstamos para la tienda: banco, proveedor, programas de gobierno · 7.6 Riesgo de los préstamos «gota a gota» y montadeudas · 7.7 Balance general sencillo.
- **M8. Cobros, bancos y servicios (7)**: 8.1 Efectivo, tarjeta, transferencia y QR ★ · 8.2 Costo real de una terminal (comisión + IVA) · 8.3 Por qué no se puede cobrar comisión por tarjeta (Profeco) · 8.4 Recargas, pagos de servicios y corresponsalías: ingresos y riesgos · 8.5 Cuenta bancaria del negocio · 8.6 Conciliación bancaria · 8.7 Seguridad del efectivo.

**Nivel 3 — Impuestos y trámites en México** (aviso: educación general, no asesoría fiscal)

- **M9. El SAT y los regímenes (8)**: 9.1 Por qué formalizarse ★ · 9.2 RFC, e.firma y buzón tributario · 9.3 RESICO personas físicas 2026 ★ · 9.4 Actividad empresarial (régimen general) · 9.5 Persona moral: cuándo conviene · 9.6 Cambios de 2027 (DOF 13 nov 2026) · 9.7 Calendario fiscal: declaraciones mensuales y anual · 9.8 Multas comunes y cómo evitarlas.
- **M10. Facturación CFDI 4.0 (7)**: 10.1 Qué es un CFDI ★ · 10.2 Factura a un cliente con RFC · 10.3 Factura global al público en general ★ · 10.4 Cancelaciones, notas de crédito y complementos de pago · 10.5 Facturas que recibes de proveedores: cómo revisarlas · 10.6 El punto de venta y el facturador · 10.7 Práctica con datos ficticios.
- **M11. IVA, IEPS y deducciones (7)**: 11.1 IVA 16 % y tasa 0 % en la tienda ★ · 11.2 IEPS en refrescos, botanas y cigarros (2026) · 11.3 Precio con impuestos incluidos · 11.4 Gastos deducibles (régimen general) y por qué en RESICO no hay deducciones ★ · 11.5 Requisitos de una deducción: CFDI, pago no en efectivo > $2,000 · 11.6 Cuándo contratar a un contador · 11.7 Caso: Doña Lupe pasa a RESICO.

**Nivel 4 — Inventario y compras**

- **M12. Compras y proveedores (8)**: 12.1 Tipos de proveedor: preventa, distribuidor, mayorista, central de abasto, club de precio ★ · 12.2 Comprar en Costco, Smart & Final o al mayoreo: cuándo conviene · 12.3 Pedidos por app: BEES, Juntos+ y otras · 12.4 Negociar precio, plazo y devoluciones · 12.5 Recibir mercancía: contar, revisar caducidad, temperatura y factura ★ · 12.6 Orden de compra y lista de faltantes · 12.7 Descuento por volumen contra dinero detenido · 12.8 Ética: sobornos, exclusividad y prácticas indebidas.
- **M13. Control de inventario (8)**: 13.1 Qué es un SKU y por qué codificar ★ · 13.2 Inventario físico: conteo completo ★ · 13.3 Conteo cíclico · 13.4 Kárdex y costo promedio · 13.5 Inventario del sistema contra el real · 13.6 Productos a granel y por kilo · 13.7 Inventario en dinero contra en piezas · 13.8 Práctica: conteo de la bodega.
- **M14. Rotación, PEPS y caducidades (7)**: 14.1 PEPS (primeras entradas, primeras salidas) ★ · 14.2 Fechas de caducidad y consumo preferente · 14.3 Cadena de frío: lácteos, carnes frías, hielo · 14.4 Bitácora de temperatura · 14.5 Rotación y días de inventario ★ · 14.6 Productos «hueso»: qué hacer con lo que no se vende · 14.7 Frutas y verduras: el producto más difícil.
- **M15. ABC, punto de reorden y existencia de seguridad (8)**: 15.1 Análisis ABC ★ · 15.2 Demanda diaria promedio · 15.3 Tiempo de entrega del proveedor · 15.4 Existencia de seguridad · 15.5 Punto de reorden ★ · 15.6 Cantidad a pedir y lote económico (versión sencilla) · 15.7 Faltantes: lo que cuesta no tener · 15.8 Cómo lo hacen las cadenas: reabasto automático en OXXO y Soriana.
- **M16. Merma (7)**: 16.1 Qué es la merma: conocida y desconocida ★ · 16.2 Medir la merma en % ★ · 16.3 Causas: caducidad, daño, robo, errores de cobro y de recepción · 16.4 Merma en frutas, verduras y granel · 16.5 Devoluciones y cambios con el proveedor · 16.6 Plan para bajar la merma · 16.7 Caso: la merma de Doña Lupe en un mes.

**Nivel 5 — Precios, ventas y punto de venta**

- **M17. Precios y márgenes (8)**: 17.1 Margen contra *markup* ★ · 17.2 Fijar precio desde el costo y el margen meta ★ · 17.3 *Keystone* y por qué casi no aplica en abarrotes · 17.4 Precio sugerido del fabricante y precio de la competencia · 17.5 Margen por categoría: alta rotación contra alto margen · 17.6 Subir precios cuando sube el costo (inflación, IEPS) · 17.7 Precios psicológicos y precios redondos · 17.8 Precios a la vista y reglas de Profeco.
- **M18. Promociones y surtido (7)**: 18.1 Tipos de promoción: 2×1, % de descuento, combos, regalo ★ · 18.2 Calcular si una promoción gana o pierde ★ · 18.3 Promociones pagadas por el proveedor · 18.4 Surtido: cuántos productos y cuáles · 18.5 Marcas propias: la lección de Neto y 3B · 18.6 Productos gancho · 18.7 Calendario comercial anual.
- **M19. Punto de venta y tecnología (8)**: 19.1 Qué hace un punto de venta ★ · 19.2 Ejemplos: SICAR, Loyverse y otros (comparación por funciones) · 19.3 Lector de código de barras, báscula, impresora y cajón · 19.4 Alta de productos, precios y existencias · 19.5 Reportes: ventas, utilidad, productos más vendidos ★ · 19.6 Usuarios y permisos de cajeros · 19.7 Respaldos y qué hacer si se va la luz o el internet · 19.8 Práctica en el punto de venta de prueba del curso.
- **M20. Acomodo de la tienda y listas de apertura (8)**: 20.1 Recorrido del cliente y zonas calientes ★ · 20.2 Acomodo por categorías · 20.3 Planograma: a la altura de los ojos · 20.4 Refrigeradores y exhibidores del proveedor (comodato) · 20.5 Caja y productos de impulso · 20.6 Limpieza, iluminación y letreros · 20.7 Lista de apertura ★ · 20.8 Lista de cierre.
- **M21. Clientes y servicio (6)**: 21.1 Conocer a tus clientes ★ · 21.2 Servicio que hace volver · 21.3 Pedidos por WhatsApp y entrega a domicilio · 21.4 Programas de lealtad sencillos · 21.5 Quejas y devoluciones · 21.6 Redes sociales y mapas para una tienda de barrio.

**Nivel 6 — Personas, seguridad e higiene**

- **M22. Empleados (8)**: 22.1 Cuándo contratar a la primera persona ★ · 22.2 Perfil, entrevista y prueba · 22.3 Contrato, alta en el IMSS y obligaciones · 22.4 Salario mínimo 2026 y prestaciones de ley (aguinaldo, vacaciones, prima) ★ · 22.5 Turnos y horarios; jornada de 40 horas gradual · 22.6 Capacitación y manual de la tienda · 22.7 Trabajar con familia · 22.8 Evaluar y despedir conforme a la ley.
- **M23. Prevención de robo y seguridad (8)**: 23.1 Robo externo (robo hormiga) ★ · 23.2 Robo interno y controles de caja ★ · 23.3 Errores que parecen robo · 23.4 Cámaras, espejos y acomodo · 23.5 Asaltos: cómo actuar para proteger la vida · 23.6 Extorsión y cobro de piso: qué hacer y dónde denunciar · 23.7 Fraudes con transferencias falsas y billetes · 23.8 Seguro para el negocio.
- **M24. Higiene, protección civil y salud (5)**: 24.1 NOM-251 en la tienda ★ · 24.2 Control de plagas · 24.3 Protección civil: extintor, rutas, botiquín · 24.4 Venta responsable a menores (alcohol, tabaco, bebidas energéticas) · 24.5 Etiquetado de advertencia y lo que debe revisar el tendero.

**Nivel 7 — Franquicias, comisionistas y grandes cadenas**

- **M25. Qué es una franquicia (7)**: 25.1 Franquicia, licencia, comisión mercantil y distribución ★ · 25.2 Lo que da el franquiciante: marca, sistema, proveedores, capacitación · 25.3 Lo que pagas: cuota inicial, regalías, publicidad ★ · 25.4 La circular de oferta de franquicia y la ley · 25.5 Cómo revisar un contrato · 25.6 Fraudes y «franquicias» falsas · 25.7 La Asociación Mexicana de Franquicias y otras fuentes.
- **M26. Tiendas de conveniencia por dentro (8)**: 26.1 OXXO: líder de tienda y comisión mercantil ★ · 26.2 OXXO: qué pone la empresa y qué pone el comisionista · 26.3 7-Eleven México: franquicia de Iconn ★ · 26.4 Circle K y la historia de Extra · 26.5 Modelorama: tienda de un fabricante · 26.6 Operación estandarizada: planogramas, reabasto y auditorías · 26.7 Responsabilidad por faltantes e inventario · 26.8 Comparación de modelos.
- **M27. Lo que la tiendita aprende de las cadenas (8)**: 27.1 Soriana: formatos y metros cuadrados ★ · 27.2 Chedraui y Supercito: la proximidad · 27.3 Costco: membresía y pocos productos · 27.4 Smart & Final: mayoreo sin membresía · 27.5 Neto, 3B y Bara: el descuento · 27.6 Mercados públicos: puestos, locatarios y administración · 27.7 Cómo competir sin pelear por precio ★ · 27.8 Alianzas entre tenderos y compras en grupo.
- **M28. ¿Franquicia, comisionista o independiente? (5)**: 28.1 Comparar inversión, riesgo, libertad y ganancia ★ · 28.2 Calcular la recuperación de la inversión · 28.3 Preguntas antes de firmar · 28.4 Convertir una tiendita en minisúper · 28.5 Decisión guiada (simulador S14).

**Nivel 8 — Crecer y proyecto final**

- **M29. Indicadores y tablero (6)**: 29.1 Los 10 indicadores de una tienda ★ · 29.2 Ventas por día, ticket y clientes · 29.3 Margen, rotación y merma · 29.4 Tablero semanal en una hoja · 29.5 Metas y revisión mensual · 29.6 Caso: el tablero de Doña Lupe.
- **M30. Crecer (6)**: 30.1 Cuándo abrir una segunda sucursal ★ · 30.2 Administrar a distancia · 30.3 Comprar mejor con más volumen · 30.4 Vender en línea y por apps de reparto · 30.5 Financiar el crecimiento · 30.6 Plan de sucesión y negocio familiar.
- **M31. Proyecto final (4)**: 31.1 Instrucciones y rúbrica · 31.2 Plan de administración de tu tienda (caja, inventario, precios, personal) · 31.3 Presupuesto y flujo de 12 meses · 31.4 Entrega, autoevaluación y certificado.

Total: 4 + 8+8+8 + 8+8+7+7+7 + 8+7+7 + 8+8+7+8+7 + 8+7+8+8+6 + 8+8+5 + 7+8+8+5 + 6+6+4 = **227 lecciones**.

### 2.4 Rutas

Completa (M0 → M31) · Exprés (solo ★, ≈ 75 lecciones) · «Tengo una tiendita» (N2, N4, N5, M22–M23) · «Quiero una franquicia o ser comisionista» (M1–M3, M6, M9, M25–M28) · «Súper o mercado» (M1, M12–M20, M27) · Modo libre.

---

## 3. Evaluaciones

- Mini-quiz de 5 preguntas en cada lección (1,135 preguntas).
- Quiz de módulo: 15–25 preguntas al azar del banco del módulo, 70 % para aprobar.
- Exámenes de nivel N1–N8: 20 preguntas, 30 min, 70 %.
- **Examen final**: 50 preguntas, 60 min, 75 %, con certificado imprimible (nombre, fecha, horas, calificación, código de verificación local).
- Tipos de pregunta: opción múltiple, verdadero/falso, **numérica con valores al azar** (margen, reorden, merma, arqueo, punto de equilibrio), ordenar pasos (arqueo, recepción, apertura), relacionar columnas (empresa ↔ modelo).
- Preguntas críticas (deben acertarse todas) en M23 (seguridad ante asaltos y extorsión) y M10 (datos obligatorios de la factura).
- Proyecto final con rúbrica de 4 criterios × 4 niveles que se guarda en el progreso.

---

## 4. Simuladores (16, todos con datos ficticios)

| # | Simulador | Qué practica |
|---|---|---|
| S1 | Un día en Abarrotes Doña Lupe | Abrir, vender, atender proveedor, cerrar y arquear |
| S2 | Arqueo de caja | Contar billetes y monedas, vouchers y transferencias; encontrar el faltante |
| S3 | Mes de flujo de efectivo | Fiado, crédito de proveedores, gastos imprevistos; no quedarse sin efectivo |
| S4 | Bodega PEPS | Acomodar lotes por caducidad y ver la merma que se evita |
| S5 | Reabasto con demanda variable | Punto de reorden y existencia de seguridad durante 30 días |
| S6 | Clasificador ABC | Ordenar 30 productos y ver la curva |
| S7 | Acomoda tu tienda | Plano de la tienda: zonas calientes, refrigeradores, caja |
| S8 | Punto de venta de práctica | Alta de productos, venta, devolución, corte X y Z (sin conexión) |
| S9 | Precio y competencia | Cambiar precios y ver ventas, margen y utilidad |
| S10 | ¿La promoción gana o pierde? | 2×1, descuento, combo, con o sin apoyo del proveedor |
| S11 | Detecta la fuga | 12 escenarios de faltantes: robo, error, merma o fraude |
| S12 | Turnos y nómina | Horario semanal que cubra la tienda y respete la jornada |
| S13 | Arma la factura global | Llenar los campos de un CFDI global ficticio y detectar errores |
| S14 | Franquicia, comisionista o independiente | Comparar 5 años: inversión, ingresos, riesgo |
| S15 | Gerente por 12 semanas | Simulación integral con decisiones semanales y tablero |
| S16 | Inventario del sistema contra el real | Conteo cíclico y ajuste de diferencias |

## 5. Calculadoras (17, funciones puras probadas, con pasos)

C1 Margen ↔ *markup* · C2 Precio de venta desde costo, margen meta, IVA e IEPS · C3 Punto de reorden y existencia de seguridad · C4 Merma en % y en pesos · C5 Flujo de efectivo semanal/mensual · C6 Punto de equilibrio (pesos y clientes al día) · C7 Arqueo de caja por denominaciones · C8 Rotación y días de inventario · C9 ABC desde una lista · C10 ISR RESICO mensual 2026 (con aviso de 2027) · C11 Costo real de la terminal (comisión + IVA) · C12 Costo de un empleado (salario, aguinaldo, vacaciones, prima; IMSS como estimación marcada) · C13 Rentabilidad de una promoción (ventas extra necesarias) · C14 Recuperación de la inversión (tienda o franquicia) · C15 Ticket promedio y ventas por m² · C16 Costo del fiado · C17 Cantidad a pedir y descuento por volumen.

## 6. Secciones extra

- **Glosario** (≈ 250 términos con sinónimos y lección: arqueo, corte Z, PEPS, merma, *markup*, comodato, preventa, SKU, CFDI global…).
- **Fichas de empresas** (12): OXXO, 7-Eleven, Circle K, Extra, Modelorama, Neto, 3B, Soriana, Chedraui, Costco, Smart & Final, la tiendita de la esquina; con fuentes y estado de cada dato.
- **Formatos imprimibles** (12): arqueo de caja, libro diario, flujo de efectivo, kárdex, conteo de inventario, bitácora de temperatura, lista de apertura, lista de cierre, orden de compra, registro de merma, libreta de fiado, tablero semanal.
- **Datos que debes verificar**: tabla de todas las cifras con fuente, fecha y estado.
- **Qué cambia en 2027**: RESICO, jornada laboral, IEPS.
- Preguntas frecuentes (≈ 40), mitos y verdades (≈ 25), insignias (≈ 15), buscador con sinónimos (tiendita/abarrotes/miscelánea, súper/supermercado, caja/POS/punto de venta, merma/pérdida, fiado/crédito…).

---

## 7. Estructura técnica

HTML + CSS + JavaScript sin frameworks ni CDN, como el sitio 19. Rutas con `#`. Progreso en `localStorage` (`abarrotes-progreso-v1`, tema en `abarrotes-tema`) con exportar/importar y modo en memoria si el almacenamiento falla. Diseño móvil primero (sin desplazamiento horizontal a 390 px), barra inferior en el celular, modo claro/oscuro, accesibilidad (teclado, «saltar al contenido», `aria-live`, movimiento reducido), impresión limpia para formatos y certificado.

Archivos: `index.html`, `estilos.css`, `js/` (app, progreso, buscador, quizzes, calculadoras, sims-base, sim-caja, sim-inventario, sim-ventas, sim-gestion, pos-practica), `datos/` (interfaz, curso, modulo-00 … modulo-31, glosario, empresas, fuentes, formatos, faq, mitos, extras), `pruebas/` y `LEEME.md`.

## 8. Verificación (al construir)

Desde `sitios/como-administrar-un-abarrotes/`:

1. `node pruebas/pruebas-calculos.js` — casos de control de C1–C17 (por ejemplo: *markup* 25 % → margen 20 %; demanda 12/día × 3 días + 10 = reorden 46; RESICO $50,000 → 1.10 %, $50,001 → 1.50 %).
2. `node pruebas/pruebas-datos.js` — 32 módulos, 227 lecciones, 5 preguntas válidas por lección, enlaces internos y del glosario, simuladores y calculadoras citados, cada cifra real con fuente y estado.
3. `node pruebas/revisar-idioma.js` — sin textos en inglés fuera de la lista de términos permitidos.
4. `node pruebas/pruebas-navegador.js` — Playwright en celular (390 px) y PC: todas las rutas sin errores de consola, tema, progreso, buscador, quizzes, examen y certificado, 16 simuladores y 17 calculadoras.

Después: rama → PR → fusión a `main` conservando las filas de **todos** los sitios en `README.md` y `LEEME.md` (fila del sitio 20) → verificar en GitHub y en `https://francodsg.github.io/cursos-web/sitios/como-administrar-un-abarrotes/`.

## 9. Pendiente y revisión de especialistas

- Revisión por un **contador público** (nivel 3, calculadoras C10 y C12).
- Revisión por un **abogado laboral** (M22) y de franquicias (M25–M26).
- Intentar verificar los 11 datos de la sección 1.6; los que no se verifiquen se publican en gris como «dato no verificado».
- Revisión semestral de cifras (salario mínimo, IEPS, RESICO, número de tiendas).
