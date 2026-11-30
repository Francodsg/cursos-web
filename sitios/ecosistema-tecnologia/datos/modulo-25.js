registrarModulo({
  id: 25, nivel: 6, quizMin: 25,
  titulo: "Estrategia y competencia",
  desc: "¿Por qué NVIDIA es tan difícil de alcanzar y quién intenta hacerlo? Estudiamos su estrategia de plataforma, sus ventajas defensivas, la competencia en juegos y en IA, los riesgos regulatorios y de negocio, y cómo se ve todo eso en la bolsa.",
  objetivos: ["Explicar la estrategia de plataforma de NVIDIA.", "Identificar sus ventajas defensivas.", "Comparar a NVIDIA con sus competidores en juegos y en IA.", "Analizar sus principales riesgos.", "Interpretar conceptos básicos de la bolsa: acción, split, capitalización y valoración."],
  actividad: { min: 45, titulo: "Análisis FODA de NVIDIA",
    texto: "Haz un análisis FODA (fortalezas, oportunidades, debilidades y amenazas) de NVIDIA con al menos cuatro puntos en cada cuadrante. Cada punto debe apoyarse en un dato o hecho del curso, con su lección. Al final, escribe una conclusión de cinco líneas.",
    pasos: ["Fortalezas (internas, positivas).", "Debilidades (internas, negativas).", "Oportunidades (externas, positivas).", "Amenazas (externas, negativas).", "Conclusión con tu opinión, separada de los hechos."],
    solucion: "Fortalezas: CUDA y su ecosistema (21.1); margen bruto del 75 % (23.4); sistemas completos con redes de Mellanox (23.5, 24.5); ritmo anual de arquitecturas (4.6). Debilidades: dependencia de TSMC y de Taiwán (12.1, 14.1); concentración de clientes (23.6); dependencia del liderazgo del fundador (24.1); ingresos muy concentrados en Data Center (23.2). Oportunidades: crecimiento de la inferencia (22.2); robótica y autos (26.2); IA soberana (23.6); PC con IA y software. Amenazas: chips propios de las nubes y AMD (25.4); controles de exportación (14.2); límites de energía (26.3); investigaciones antimonopolio (25.5); posible corrección de la inversión en IA (26.5)." },
  lecciones: [
["25.1", "Estrategia de plataforma: hardware + software + ecosistema", 45, true, `
? ¿Qué diferencia hay entre vender un producto y construir una plataforma?
> Definir qué es una plataforma tecnológica.
> Explicar los elementos de la estrategia de plataforma de NVIDIA.
> Comparar con otras plataformas conocidas.
## Producto frente a plataforma
Un **producto** resuelve una necesidad (una tarjeta para jugar). Una **plataforma** es una base sobre la que **otros construyen**: desarrolladores, empresas y socios crean programas, servicios y productos que dependen de ella, y cada nuevo participante la hace más valiosa (efecto de red, lección 4.4). Ejemplos famosos: Windows (aplicaciones de terceros), el iPhone con la App Store, Android, la nube de Amazon. Las plataformas suelen ser más rentables y difíciles de desplazar que los productos.
## La plataforma de NVIDIA
Jensen Huang describe a NVIDIA como una empresa de **«computación acelerada»** con una pila (*stack*) completa:
- **Hardware:** GPU, CPU (Grace, Vera), DPU (BlueField), redes (NVLink, InfiniBand, Spectrum-X), sistemas y racks.
- **Software de sistema:** drivers, CUDA, compiladores, bibliotecas (CUDA-X).
- **Marcos y modelos:** TensorRT, NIM, NeMo, modelos abiertos propios, Omniverse, Isaac, DRIVE.
- **Ecosistema:** millones de desarrolladores, miles de empresas, universidades, fabricantes de servidores, nubes, estudios de juegos y marcas socias.
## Una misma arquitectura en todas partes
Una idea clave es que la **misma arquitectura** y el mismo software funcionan desde una GPU de laptop hasta un rack de centro de datos. Un estudiante aprende CUDA en una GeForce y su código funciona en un DGX. Un juego con DLSS funciona en millones de PC. Esto amplía la base de usuarios y desarrolladores.
## «Pala y pico» de la fiebre del oro
En la fiebre del oro de California (siglo XIX), se dice que ganaron más quienes vendían palas y picos que muchos buscadores de oro. NVIDIA a menudo se describe como el vendedor de **palas y picos** de la fiebre de la IA: no importa qué empresa de IA gane, todas necesitan su infraestructura. Pero la comparación tiene límites: los grandes clientes buscan fabricar sus propias «palas» (lección 25.4).
## El riesgo de la plataforma
Una plataforma exitosa atrae la atención de los **reguladores** (lección 25.5) y la resistencia de clientes que no quieren depender de un solo proveedor. Por eso NVIDIA ha empezado a ofrecer partes de su pila de forma más **abierta**: por ejemplo, módulos de código abierto en Linux, publicación de modelos abiertos y la tecnología **NVLink Fusion** (2025), que permite a otras empresas conectar sus propios chips con NVLink.
! Estrategia de plataforma | NVIDIA no vende solo chips, sino una pila completa de hardware (GPU, CPU, redes, sistemas), software (CUDA, bibliotecas, modelos) y un ecosistema de desarrolladores y socios. La misma arquitectura funciona del PC al centro de datos; cada nuevo participante hace la plataforma más valiosa.
@ Para el jugador, la «RTX Ejemplo» es un producto. Para NVIDIA (en nuestra historia), es una puerta a su plataforma: el jugador instala la NVIDIA App, usa DLSS y, si estudia programación, aprende CUDA en esa misma tarjeta.
# NVLink Fusion | En Computex 2025 (mayo), NVIDIA presentó NVLink Fusion, que permite a otras empresas, como fabricantes de chips a la medida o de CPU, integrar la tecnología NVLink para conectar sus propios procesadores con GPU de NVIDIA en sistemas de centros de datos. | Presentación de NVIDIA en Computex (19 de mayo de 2025).
% Plataformas tecnológicas conocidas | 2025 | Descripción general
| Plataforma | Empresa | Quién construye encima |
| Windows | Microsoft | Desarrolladores de programas |
| iPhone y App Store | Apple | Desarrolladores de aplicaciones |
| AWS | Amazon | Empresas que usan la nube |
| CUDA y computación acelerada | NVIDIA | Desarrolladores de IA, ciencia y gráficos |
~ «Una plataforma es solo un producto muy popular.» Es una base sobre la que otros construyen.
~ «NVIDIA solo vende hardware.» Vende una pila completa de hardware y software.
~ «Las plataformas no tienen riesgos.» Atraen reguladores y clientes que buscan alternativas.
* Elige una plataforma que uses (por ejemplo, un sistema operativo de celular o una consola) y escribe quiénes construyen encima de ella y por qué te costaría cambiarte. Luego compáralo con CUDA. | Ejemplo con el iPhone: desarrolladores de aplicaciones, fabricantes de accesorios y servicios; cambiarse cuesta por las apps compradas, las fotos en la nube y la costumbre. Con CUDA pasa algo parecido: el código, las bibliotecas y el conocimiento de los ingenieros hacen costoso cambiarse.
Q: ¿Qué es una plataforma tecnológica? | Un producto barato | *Una base sobre la que otros construyen programas, servicios y productos | Un tipo de chip | Una tienda | Su valor crece con cada participante.
Q: ¿Qué significa la comparación de NVIDIA con el vendedor de «palas y picos»? | Que vende herramientas de jardín | *Que gana vendiendo la infraestructura que necesitan todas las empresas de IA | Que es una minera | Que vende oro | No importa qué empresa de IA gane.
VF: Una misma arquitectura y el mismo software de NVIDIA funcionan desde una GPU de laptop hasta un rack de centro de datos. | V | Eso amplía su base de desarrolladores.
Q: ¿Qué permite NVLink Fusion? | Jugar en la nube | *Que otras empresas conecten sus propios chips con NVLink | Cargar celulares | Fabricar chips en TSMC | Se presentó en 2025.
Q: ¿Cuál es un riesgo de una plataforma exitosa? | Que nadie la use | *La atención de los reguladores y clientes que buscan alternativas | Que sea gratis | Que tenga muchos desarrolladores | El éxito trae vigilancia.
= Un producto resuelve una necesidad; una plataforma es una base para otros.
= NVIDIA ofrece una pila de hardware, software, modelos y ecosistema.
= La misma arquitectura va del PC al centro de datos.
= Se le compara con el vendedor de «palas y picos» de la IA.
= Para reducir tensiones, abre partes de su pila (Linux, NVLink Fusion).
& plataforma, computación acelerada, pila tecnológica, efecto de red, NVLink Fusion, ecosistema
`],
["25.2", "Ventajas defensivas: CUDA, NVLink, redes (InfiniBand, Spectrum-X)", 45, true, `
? Si un competidor copiara exactamente una GPU de NVIDIA, ¿le quitaría a sus clientes?
> Identificar las ventajas defensivas de NVIDIA.
> Explicar cómo se refuerzan entre sí.
> Evaluar cuáles son más fáciles o difíciles de copiar.
## Más de un foso
Además de **CUDA** (lección 21.1), NVIDIA tiene varias ventajas que se refuerzan:
- **Software y ecosistema:** CUDA, bibliotecas, marcos optimizados y millones de desarrolladores.
- **Interconexión:** **NVLink** y **NVSwitch** (lección 8.6) permiten que 72 GPU funcionen casi como una; pocos competidores tienen algo equivalente a esa escala.
- **Redes:** **InfiniBand** y **Spectrum-X** (de Mellanox) conectan miles de GPU con baja latencia; NVIDIA puede optimizar la red junto con la GPU.
- **Sistemas completos:** diseña GPU, CPU, red, rack y software juntos, lo que da más rendimiento total.
- **Escala y cadena de suministro:** es el mayor cliente de TSMC en empaquetado CoWoS y de los fabricantes de HBM, y reserva capacidad con años de anticipación; un rival nuevo no consigue esa capacidad fácilmente.
- **Ritmo de innovación:** una arquitectura nueva cada año para centros de datos.
- **Marca y confianza:** las empresas saben que sus sistemas funcionan y tienen soporte.
## Cómo se refuerzan
Estas ventajas forman un **círculo virtuoso**: más ventas → más dinero para investigar y reservar capacidad → mejores productos y software → más clientes y desarrolladores → más ventas. Copiar una sola pieza (por ejemplo, un chip igual de rápido) no basta: el competidor tendría que igualar el software, la red, los sistemas, el suministro y la confianza a la vez.
## El costo total de propiedad
Los clientes de centros de datos no comparan solo el precio de la GPU, sino el **costo total de propiedad** (TCO): hardware, red, energía, refrigeración, espacio, software, ingenieros y **tiempo**. Si un sistema de NVIDIA entrena un modelo más rápido o produce más tokens por watt, puede salir **más barato en total** aunque cada GPU cueste más. Jensen Huang lo resumió con la frase de que, en IA, «aunque los chips de la competencia fueran gratis, no serían lo bastante baratos», refiriéndose a que el costo total depende sobre todo del rendimiento del sistema.
## Lo que se puede erosionar
- **Software:** marcos como PyTorch y compiladores como Triton reducen la dependencia de CUDA.
- **Redes:** el estándar abierto **Ultra Ethernet** (consorcio formado en 2023) y **UALink** (2024, alternativa abierta a NVLink impulsada por AMD, Intel, Google, Microsoft, Meta y otros) buscan ofrecer opciones.
- **Suministro:** la capacidad de CoWoS y HBM crece y se reparte entre más clientes.
- **Sistemas:** AMD compró **ZT Systems** (2025) para diseñar racks completos; las nubes diseñan sus propios sistemas.
! Ventajas defensivas de NVIDIA | Software (CUDA), interconexión (NVLink), redes (InfiniBand, Spectrum-X), sistemas completos, escala de suministro, ritmo anual de innovación y confianza. Se refuerzan en un círculo virtuoso y favorecen a NVIDIA en el costo total de propiedad, aunque estándares abiertos como UALink y Ultra Ethernet buscan erosionarlas.
@ Una empresa evalúa dos opciones para un centro de datos. La GPU de la competencia es un 25 % más barata, pero con el sistema de NVIDIA entrena su modelo un 35 % más rápido y su equipo ya conoce CUDA. Al calcular el costo total, elige NVIDIA.
# UALink y Ultra Ethernet | En mayo de 2024, AMD, Broadcom, Cisco, Google, HPE, Intel, Meta y Microsoft anunciaron el consorcio UALink (Ultra Accelerator Link) para crear un estándar abierto de interconexión de aceleradores, alternativo a NVLink. El Ultra Ethernet Consortium, de 2023, trabaja en una Ethernet optimizada para IA y computación de alto rendimiento. | Comunicados del UALink Promoter Group (mayo de 2024) y del Ultra Ethernet Consortium (2023).
% Ventajas de NVIDIA y sus posibles alternativas | 2025 | Comunicados de las empresas y consorcios
| Ventaja | Alternativas que buscan competir |
| CUDA | ROCm, oneAPI, Triton, XLA |
| NVLink / NVSwitch | UALink |
| InfiniBand / Spectrum-X | Ultra Ethernet, Broadcom, Cisco |
| Sistemas completos | AMD con ZT Systems, sistemas propios de las nubes |
| Suministro de CoWoS y HBM | Más capacidad de TSMC y fabricantes de memoria |
~ «Basta un chip más rápido para vencer a NVIDIA.» Hace falta igualar software, redes, sistemas y suministro.
~ «El cliente solo mira el precio de la GPU.» Mira el costo total de propiedad.
~ «Las ventajas de NVIDIA son permanentes.» Los estándares abiertos y los rivales buscan erosionarlas.
* Calcula el costo por modelo entrenado: opción A cuesta 100 millones y entrena en 30 días; opción B cuesta 75 millones y entrena en 45 días. Si cada día de retraso le cuesta a la empresa 1 millón en oportunidades perdidas, ¿cuál conviene? | A: 100 + 0 = 100 millones (tomando A como referencia). B: 75 + 15 días × 1 millón = 90 millones. En este ejemplo conviene B; si el costo de cada día fuera de 2 millones, B costaría 105 y convendría A. Por eso el TCO depende de los supuestos.
Q: ¿Qué es el costo total de propiedad (TCO)? | El precio de la GPU | *El costo de hardware, red, energía, espacio, software, personas y tiempo | Un impuesto | El precio de la acción | Los clientes comparan sistemas completos.
Q: ¿Qué estándar abierto busca ser una alternativa a NVLink? | HDMI | *UALink | USB | DisplayPort | Lo impulsan AMD, Intel, Google, Microsoft, Meta y otros.
VF: Las ventajas de NVIDIA se refuerzan entre sí en un círculo virtuoso. | V | Más ventas permiten más inversión y mejores productos.
Q: ¿Qué empresa compró AMD en 2025 para diseñar racks completos? | Mellanox | *ZT Systems | Supermicro | Dell | Para competir en sistemas.
Q: ¿Por qué es difícil para un rival conseguir capacidad de CoWoS y HBM? | Porque está prohibido | *Porque NVIDIA reserva gran parte de esa capacidad con años de anticipación | Porque no existe | Porque es gratis | La escala de suministro es otra ventaja.
= NVIDIA tiene varias ventajas: software, NVLink, redes, sistemas, suministro, ritmo y confianza.
= Se refuerzan en un círculo virtuoso.
= Los clientes comparan el costo total de propiedad, no solo el precio.
= UALink, Ultra Ethernet, ROCm y Triton buscan erosionar esas ventajas.
= Copiar una sola pieza no basta para competir.
& ventaja competitiva, NVLink, InfiniBand, Spectrum-X, costo total de propiedad, UALink, Ultra Ethernet, círculo virtuoso
`],
["25.3", "Competencia en videojuegos: AMD Radeon e Intel Arc", 40, false, `
? ¿Por qué AMD e Intel, siendo empresas gigantes, tienen tan poca parte del mercado de tarjetas para juegos?
> Comparar las estrategias de NVIDIA, AMD e Intel en tarjetas para juegos.
> Explicar las fortalezas de cada una.
> Analizar por qué la cuota de mercado cambia poco.
## AMD Radeon
AMD es la rival histórica de NVIDIA en gráficos desde la compra de ATI (2006). Sus arquitecturas recientes:
- **RDNA 2** (2020, RX 6000): muy competitiva, con Infinity Cache; base de PS5 y Xbox Series.
- **RDNA 3** (2022, RX 7000): primeros **chiplets** en GPU para juegos.
- **RDNA 4** (2025, RX 9000): AMD se concentró en **gama media y alta** (RX 9070 XT, 9070, 9060 XT) en lugar del tope de gama, con mejoras grandes en trazado de rayos y **FSR 4** con IA.
**Fortalezas de AMD:** buen rendimiento por precio en rasterización, más VRAM en algunos modelos, drivers abiertos en Linux, presencia en consolas. **Debilidades:** menor rendimiento en trazado de rayos hasta RDNA 4, menos juegos con su tecnología de escalado más nueva, menor presencia en laptops.
## Intel Arc
Intel volvió a las GPU dedicadas en 2022:
- **Alchemist** (Arc A-Series, 2022): drivers inmaduros al inicio, mejoraron mucho.
- **Battlemage** (Arc B580 y B570, diciembre de 2024 – 2025): buena relación precio-rendimiento en gama de entrada, con 12 GB.
**Fortalezas:** precio, VRAM en gama baja, codificador de video AV1 y XeSS. **Debilidades:** pocos modelos, menor rendimiento en gama alta, la crisis financiera de Intel (lección 28.6) genera dudas sobre su futuro en GPU dedicadas, y requiere Resizable BAR. En 2025, la alianza de Intel con NVIDIA para chips de PC con gráficos RTX integrados abrió nuevas preguntas sobre su estrategia gráfica.
## Por qué NVIDIA mantiene su ventaja
- **Liderazgo en gama alta:** la RTX 4090 y la 5090 no tuvieron rival directo; eso da prestigio («efecto halo») a toda la marca.
- **Tecnologías propias:** DLSS, Reflex, trazado de rayos y path tracing, con más juegos compatibles.
- **Laptops:** la gran mayoría de las laptops para juegos usa GPU de NVIDIA, porque los fabricantes de laptops trabajan sobre todo con ella.
- **Marca:** muchos jugadores compran GeForce por costumbre o recomendación.
- **Software y drivers** maduros.
## ¿Cambia algo?
La cuota de mercado de AMD sube un poco cuando ofrece buena relación precio-rendimiento y NVIDIA tiene precios altos, pero en los últimos años NVIDIA se mantuvo en torno al 80–90 % de los envíos de GPU dedicadas (lección 17.4). Para AMD, los gráficos para juegos son importantes también por las consolas y sus procesadores con gráficos integrados. Para los jugadores, que existan alternativas ayuda a contener los precios.
! Competencia en juegos | AMD (Radeon RDNA 4, FSR 4) compite con buena relación precio-rendimiento en gama media y alta; Intel (Arc Battlemage) en gama de entrada. NVIDIA mantiene alrededor del 80–90 % de las GPU dedicadas por su liderazgo en gama alta, DLSS, trazado de rayos, laptops, marca y software.
@ En la misma tienda, junto a la «RTX Ejemplo», hay una Radeon con 16 GB un 10 % más barata y una Arc con 12 GB un 40 % más barata. Ana compara pruebas: elige NVIDIA por DLSS y trazado de rayos; su amigo elige la Radeon por el precio.
# La estrategia de RDNA 4 | AMD dijo en 2024 que con RDNA 4 se concentraría en la gama media y alta, donde está el mayor volumen del mercado, en lugar de competir en el tope de gama, y lanzó en marzo de 2025 la Radeon RX 9070 XT (599 dólares) y la RX 9070 (549 dólares). | Declaraciones de ejecutivos de AMD (septiembre de 2024) y comunicados de lanzamiento (2025).
% Competencia en tarjetas para juegos | 2025 | Especificaciones y precios de lista de NVIDIA, AMD e Intel
| Fabricante | Arquitectura reciente | Fuerte en | Tecnología de escalado |
| NVIDIA | Blackwell (RTX 50) | Todas las gamas, sobre todo la alta | DLSS 4 |
| AMD | RDNA 4 (RX 9000) | Gama media y alta, precio | FSR 4 |
| Intel | Battlemage (Arc B) | Gama de entrada, precio | XeSS 2 |
~ «AMD e Intel no saben hacer GPU.» Hacen GPU competitivas; la ventaja de NVIDIA está en varios frentes.
~ «La cuota de mercado depende solo del rendimiento.» Influyen la marca, las laptops, el software y los precios.
~ «Si NVIDIA domina, la competencia no importa.» La competencia contiene los precios.
* Si una Radeon cuesta 10.800 pesos y da 100 FPS, y una GeForce cuesta 12.000 y da 104 FPS (sin escalado), ¿cuál tiene mejor costo por fotograma? ¿Qué otros factores considerarías? | Radeon: 108 pesos por FPS. GeForce: unos 115 pesos por FPS. La Radeon tiene mejor costo por fotograma; otros factores: rendimiento con trazado de rayos, calidad de DLSS frente a FSR, consumo, drivers, juegos que usarás y VRAM.
Q: ¿En qué gamas se concentró AMD con RDNA 4? | Solo en el tope de gama | *En gama media y alta | Solo en laptops | Solo en servidores | La RX 9070 XT y la RX 9070.
Q: ¿Qué generación de Intel Arc incluye la B580? | Alchemist | *Battlemage | Celestial | Druid | Se lanzó en diciembre de 2024.
VF: La gran mayoría de las laptops para juegos usa GPU de NVIDIA. | V | Es una de sus ventajas.
Q: ¿Qué es el «efecto halo» en las tarjetas gráficas? | Un efecto de luz | *El prestigio que el producto tope de gama da a toda la marca | Un tipo de refrigeración | Un error de imagen | La 4090 y la 5090 lo generaron.
Q: ¿Cuál es una fortaleza de AMD en juegos? | Dominio de las laptops | *Buen rendimiento por precio en rasterización y más VRAM en algunos modelos | Más juegos con DLSS | El tope de gama | También drivers abiertos en Linux.
= AMD compite con Radeon RDNA 4 y FSR 4 en gama media y alta.
= Intel compite con Arc Battlemage en gama de entrada.
= NVIDIA domina por su gama alta, DLSS, trazado de rayos, laptops y marca.
= La cuota de NVIDIA se mantiene en torno al 80–90 %.
= La competencia ayuda a contener los precios.
& AMD Radeon, RDNA 4, Intel Arc, Battlemage, efecto halo, cuota de mercado, FSR 4
`],
["25.4", "Competencia en IA: AMD Instinct, chips propios (TPU, Trainium, MTIA, Maia) y startups", 50, true, `
? ¿Por qué los mayores clientes de NVIDIA también fabrican sus propios chips de IA?
> Describir a los principales competidores de NVIDIA en aceleradores de IA.
> Explicar por qué las nubes diseñan chips propios y cómo los fabrican.
> Evaluar la amenaza de cada competidor.
## AMD Instinct
**AMD** es la principal competidora de NVIDIA con **GPU** para centros de datos:
- **MI300X** (diciembre de 2023): 192 GB de HBM3, más memoria que la H100; la adoptaron Microsoft, Meta, Oracle y otros.
- **MI325X** (2024) y **MI350/MI355X** (2025): más memoria HBM3E y soporte para FP4 y FP6.
- **MI400** y racks **Helios** (2026): sistemas completos para competir con los NVL72, gracias a la compra de ZT Systems.
- En **octubre de 2025**, AMD anunció un acuerdo con **OpenAI** para desplegar GPU Instinct por el equivalente de 6 gigawatts a lo largo de varios años, uno de los mayores contratos de su historia.
AMD vendió más de 5.000 millones de dólares en GPU para centros de datos en 2024, lejos de los más de 100.000 millones de NVIDIA, pero creciendo.
## Los chips propios de las nubes
Los grandes clientes diseñan sus propios **ASIC** (chips de aplicación específica) para IA, casi siempre con ayuda de empresas como **Broadcom** o **Marvell**, y los fabrican en **TSMC**:
- **Google TPU** (desde 2015; versiones como v5e, v5p, Trillium y **Ironwood**, 2025): las usa para sus propios modelos (Gemini) y las renta en Google Cloud. En 2025, la empresa de IA Anthropic anunció que usaría hasta un millón de TPU.
- **Amazon Trainium** (para entrenar) e **Inferentia** (para inferir), diseñados por Annapurna Labs; **Trainium2** (2024) y **Trainium3**; el proyecto **Rainier** reúne cientos de miles de Trainium para Anthropic.
- **Microsoft Maia** (anunciado en 2023) para Azure.
- **Meta MTIA**, sobre todo para sus sistemas de recomendación y luego IA generativa.
- **OpenAI** anunció en 2025 que diseñaría chips propios con Broadcom.
**Por qué lo hacen:** reducir costos (no pagar el margen de NVIDIA), asegurar suministro, optimizar para sus propias cargas de trabajo y tener poder de negociación. **Sus límites:** sirven sobre todo para sus propias cargas, el software es menos general que CUDA y diseñar chips toma años. Además, la mayoría de estos clientes **sigue comprando** GPU de NVIDIA en grandes volúmenes.
## Startups e Intel
- **Cerebras:** un chip del tamaño de una oblea completa (*wafer-scale*), muy rápido en inferencia.
- **Groq:** chips LPU para inferencia de baja latencia.
- **SambaNova**, **Tenstorrent** (de Jim Keller), **Etched** (chips solo para Transformers), **Graphcore** (comprada por SoftBank en 2024) y otras.
- **Intel Gaudi**: aceleradores que no lograron mucha cuota; Intel replanteó su estrategia de IA.
- En China: **Huawei Ascend** y otras (lección 14.2).
## ¿Qué tan grande es la amenaza?
Según estimaciones de analistas, en 2024–2025 NVIDIA tenía la gran mayoría (alrededor del 80–90 %) de los ingresos por aceleradores de IA para centros de datos. Los ASIC crecen rápido, sobre todo en **inferencia**, donde el software es más sencillo y el costo por token manda. Muchos analistas esperan que NVIDIA siga dominando el entrenamiento y que su cuota en inferencia baje poco a poco.
! Competencia en IA | AMD compite con GPU Instinct (MI300X, MI350, MI400) y un acuerdo con OpenAI; las nubes diseñan chips propios (Google TPU, Amazon Trainium e Inferentia, Microsoft Maia, Meta MTIA) con Broadcom o Marvell y fabricados en TSMC; startups como Cerebras y Groq atacan la inferencia. NVIDIA domina, pero los ASIC crecen, sobre todo en inferencia.
@ El mismo año en que se lanza la «RTX Ejemplo», TSMC fabrica en líneas vecinas chips de NVIDIA, de AMD, TPU de Google y Trainium de Amazon: la competencia se fabrica en la misma fábrica.
# El acuerdo AMD–OpenAI | El 6 de octubre de 2025, AMD y OpenAI anunciaron un acuerdo para desplegar GPU AMD Instinct por 6 gigawatts durante varios años, empezando con la serie MI450 en la segunda mitad de 2026, e incluyeron una opción para que OpenAI pudiera adquirir hasta 160 millones de acciones de AMD según el cumplimiento de metas. | Comunicado conjunto de AMD y OpenAI (6 de octubre de 2025).
% Aceleradores de IA y quién los fabrica | 2025 | Comunicados de las empresas
| Chip | Empresa | Diseño con | Fabricado en |
| GPU Blackwell | NVIDIA | — | TSMC |
| Instinct MI350 | AMD | — | TSMC |
| TPU Ironwood | Google | Broadcom | TSMC |
| Trainium2 | Amazon (Annapurna Labs) | Marvell / Alchip | TSMC |
| Maia 100 | Microsoft | — | TSMC |
| MTIA | Meta | Broadcom | TSMC |
~ «Las nubes dejarán de comprar a NVIDIA.» Siguen comprando mucho mientras desarrollan sus chips.
~ «Un ASIC siempre es mejor que una GPU.» Es más eficiente en tareas específicas, pero menos flexible.
~ «AMD no tiene clientes de IA.» Microsoft, Meta, Oracle y OpenAI usan sus GPU Instinct.
^ ¿Perderá NVIDIA su dominio en IA? | Sí, poco a poco: los ASIC y AMD ganarán la inferencia por costo. ; No: su plataforma completa y su ritmo anual la mantendrán muy por delante. ; Parcialmente: seguirá líder en entrenamiento y sistemas, con menor cuota en inferencia.
* Elige un competidor de NVIDIA en IA y escribe su fortaleza, su debilidad y qué tendría que pasar para que gane mucha cuota de mercado. | Ejemplo con Google TPU: fortaleza: integración con sus propios modelos y su nube, gran escala y buen costo por token; debilidad: solo disponible en Google Cloud y software menos universal que CUDA; para ganar cuota tendría que atraer a muchas más empresas externas (como hizo con Anthropic) y facilitar migrar desde CUDA.
Q: ¿Qué GPU de AMD de 2023 tenía 192 GB de HBM3? | MI100 | *MI300X | RX 7900 XTX | MI50 | Más memoria que la H100.
Q: ¿Qué empresa diseña las TPU? | Amazon | *Google | Meta | Microsoft | Desde 2015.
VF: La mayoría de los chips propios de las nubes se fabrican en TSMC. | V | Igual que las GPU de NVIDIA y AMD.
Q: ¿Por qué las nubes diseñan chips propios? | Por diversión | *Para reducir costos, asegurar suministro, optimizar sus cargas y tener poder de negociación | Porque NVIDIA no vende | Porque es obligatorio | Aunque siguen comprando a NVIDIA.
Q: ¿Qué startup fabrica un chip del tamaño de una oblea completa? | Groq | *Cerebras | Tenstorrent | Etched | Se llama wafer-scale.
= AMD compite con GPU Instinct y firmó un gran acuerdo con OpenAI en 2025.
= Google, Amazon, Microsoft, Meta y OpenAI diseñan chips propios.
= Esos ASIC se diseñan con Broadcom o Marvell y se fabrican en TSMC.
= Startups como Cerebras y Groq atacan la inferencia.
= NVIDIA domina, pero su cuota en inferencia podría bajar.
& AMD Instinct, MI300X, ASIC, TPU, Trainium, Maia, MTIA, Broadcom, Cerebras, Groq
`],
["25.5", "Riesgos: regulación, antimonopolio, dependencia de TSMC y ciclos", 40, false, `
? Si NVIDIA es tan fuerte, ¿qué podría salirle mal?
> Identificar los principales riesgos de NVIDIA.
> Explicar qué es una investigación antimonopolio.
> Relacionar los riesgos con lo aprendido en niveles anteriores.
## Riesgos regulatorios y antimonopolio
Cuando una empresa domina un mercado, los gobiernos vigilan que no **abuse** de esa posición (por ejemplo, obligando a los clientes a comprar paquetes, castigando a quienes usan productos rivales o comprando competidores para eliminarlos). A esto se le llama **derecho de la competencia** o **antimonopolio**. Casos relacionados con NVIDIA:
- En **2024**, medios informaron que el Departamento de Justicia de EE. UU. investigaba las prácticas de NVIDIA en IA.
- La autoridad de competencia de **Francia** y la **Unión Europea** examinaron el sector de chips de IA y la posición de NVIDIA.
- En **diciembre de 2024**, la autoridad de competencia de **China** (SAMR) abrió una investigación sobre si NVIDIA cumplió las condiciones con que se aprobó la compra de Mellanox; en septiembre de 2025 informó un hallazgo preliminar de incumplimiento.
- La compra de **Arm** se canceló por la oposición de reguladores (lección 4.7).
Estas investigaciones pueden terminar sin sanciones, con acuerdos o con multas y cambios de prácticas.
## Riesgos de suministro
- **Dependencia de TSMC y de Taiwán:** casi todos sus chips se fabrican en Taiwán (lecciones 12.1 y 14.1).
- **Pocos proveedores** de HBM y de empaquetado avanzado (lecciones 7.6 y 12.5).
- **Sistemas complejos:** problemas de producción en racks completos pueden retrasar entregas.
## Riesgos geopolíticos
- **Controles de exportación** a China y otros países (lección 14.2).
- Tensiones comerciales y **aranceles**.
- Posibles represalias de otros países (por ejemplo, investigaciones o restricciones a materiales).
## Riesgos de mercado
- **Concentración de clientes** (lección 23.6).
- **Competencia** de AMD y de los chips propios (lección 25.4).
- **Ciclos** de la industria y del gasto en centros de datos: si los clientes deciden que ya invirtieron suficiente, los pedidos pueden caer bruscamente (lección 13.6).
- **Límites de energía** para nuevos centros de datos (lección 26.3).
## Riesgos internos
- **Persona clave:** dependencia de Jensen Huang (lección 24.1).
- **Ejecución:** mantener el ritmo anual de nuevas arquitecturas sin errores.
- **Retener talento** en un mercado laboral muy competitivo.
## Cómo leerlos
Todos estos riesgos aparecen descritos en la sección de **factores de riesgo** del 10-K (lección 23.1). Que un riesgo esté escrito no significa que vaya a ocurrir; la empresa está obligada a informarlos.
! Riesgos de NVIDIA | Regulatorios (investigaciones antimonopolio en EE. UU., Europa y China), de suministro (TSMC, Taiwán, HBM, empaquetado), geopolíticos (controles de exportación, aranceles), de mercado (clientes concentrados, competencia, ciclos, energía) e internos (persona clave, ejecución, talento). Se describen en los factores de riesgo de su 10-K.
@ En nuestra historia, un sismo en Taiwán, una nueva regla de exportación o un cliente que reduce pedidos podrían afectar a NVIDIA; la «RTX Ejemplo», al venderse a millones de jugadores, está más protegida del riesgo de concentración, pero no del riesgo de suministro.
# La investigación de China sobre Mellanox | En diciembre de 2024, la Administración Estatal para la Regulación del Mercado de China (SAMR) anunció una investigación sobre NVIDIA por posibles violaciones de las condiciones impuestas en 2020 al aprobar la compra de Mellanox. En septiembre de 2025 informó un hallazgo preliminar de que NVIDIA había incumplido la ley de competencia, en un contexto de tensiones comerciales con EE. UU. | Comunicados de la SAMR (diciembre de 2024 y septiembre de 2025).
% Mapa de riesgos de NVIDIA | 2025 | Resumen basado en los factores de riesgo del 10-K y noticias públicas
| Tipo | Ejemplos | Lección |
| Regulatorio | Investigaciones antimonopolio | 25.5 |
| Suministro | TSMC, HBM, CoWoS | 12.5, 13.5 |
| Geopolítico | Controles de exportación | 14.2 |
| Mercado | Clientes concentrados, competencia, ciclos | 23.6, 25.4, 13.6 |
| Interno | Persona clave, ejecución | 24.1 |
~ «Una empresa dominante no tiene riesgos.» Su tamaño trae vigilancia regulatoria y dependencia de pocos clientes.
~ «Si un riesgo está en el 10-K, va a pasar.» La ley obliga a informar riesgos posibles, no seguros.
~ «Antimonopolio significa que la empresa hizo algo ilegal.» Una investigación no es una condena.
* Ordena los riesgos de NVIDIA de mayor a menor según tu opinión, y justifica el primero y el último. Separa claramente hechos y opiniones. | Ejemplo de opinión: 1) dependencia de TSMC/Taiwán (hecho: casi todo se fabrica allí; opinión: un problema ahí afectaría todo a la vez); … último: riesgo de persona clave (hecho: Jensen Huang es CEO desde 1993; opinión: la empresa tiene equipos fuertes que podrían sostenerla).
Q: ¿Qué vigila el derecho antimonopolio? | Los precios de la gasolina | *Que una empresa dominante no abuse de su posición | La calidad de los juegos | El clima | También se llama derecho de la competencia.
Q: ¿Qué investigó la autoridad de competencia de China en 2024? | La compra de 3dfx | *El cumplimiento de las condiciones de la compra de Mellanox | Los precios de GeForce | El diseño de la Switch | Con un hallazgo preliminar en 2025.
VF: Que un riesgo aparezca en el 10-K no significa que vaya a ocurrir. | V | La empresa está obligada a informar los riesgos posibles.
Q: ¿Cuál es un riesgo de suministro de NVIDIA? | Tener demasiados proveedores | *Depender de TSMC, de Taiwán y de pocos proveedores de HBM | Vender muchos juegos | Tener muchos clientes | Toda su producción depende de pocos lugares.
Q: ¿Qué es el riesgo de persona clave? | Que un empleado pierda sus llaves | *La dependencia de un líder cuya salida afectaría mucho a la empresa | Un tipo de fraude | Un riesgo de ciberseguridad | En NVIDIA, Jensen Huang.
= NVIDIA enfrenta riesgos regulatorios, de suministro, geopolíticos, de mercado e internos.
= Hay investigaciones antimonopolio en EE. UU., Europa y China.
= Depende de TSMC, de Taiwán, de la HBM y del empaquetado avanzado.
= Sus clientes están concentrados y los ciclos pueden frenar los pedidos.
= Los riesgos se describen en el 10-K; no todos ocurrirán.
& riesgo, antimonopolio, derecho de la competencia, SAMR, factores de riesgo, dependencia de proveedores, persona clave
`],
["25.6", "En la bolsa: acciones, splits y capitalización de mercado", 45, false, `
? Si NVIDIA vale «5 billones de dólares», ¿quién tiene ese dinero?
> Explicar qué es una acción y cómo se forma su precio.
> Calcular la capitalización de mercado y entender un split.
> Interpretar indicadores de valoración como la razón precio-utilidad.
## Qué es una acción
Una **acción** es una pequeña parte de la **propiedad** de una empresa. Quien tiene acciones de NVIDIA es dueño de una fracción de la empresa, puede votar en sus asambleas y recibir **dividendos** (si la empresa reparte utilidades; NVIDIA paga un dividendo muy pequeño). Las acciones se compran y venden en la **bolsa** (NVIDIA cotiza en el NASDAQ con el símbolo NVDA) y su **precio** cambia cada segundo según lo que compradores y vendedores estén dispuestos a pagar, es decir, según las **expectativas** sobre las ganancias futuras de la empresa.
## Capitalización de mercado
La **capitalización de mercado** es **precio de la acción × número de acciones en circulación**. NVIDIA tiene alrededor de **24.300 millones** de acciones. Si cada una vale 200 dólares, la empresa «vale» en la bolsa unos 4,9 billones de dólares. Ese valor **no es dinero en una caja**: es lo que valdrían todas las acciones juntas al precio actual. Si el precio baja un 10 % en un día, la capitalización cae cientos de miles de millones, sin que la empresa haya perdido ese dinero en efectivo.
## Splits
Un **split** (división de acciones) multiplica el número de acciones y divide su precio en la misma proporción, sin cambiar el valor total. Ejemplo: en el split **10 por 1** de **junio de 2024**, quien tenía 1 acción de unos 1.200 dólares pasó a tener 10 acciones de unos 120 dólares. Se hace para que la acción sea más accesible para pequeños inversionistas. NVIDIA ha hecho varios splits desde 1999 (lección 4.3).
## Valoración: ¿cara o barata?
Para comparar el precio con lo que gana la empresa se usan indicadores como:
- **Razón precio-utilidad (P/U o P/E):** precio de la acción ÷ utilidad por acción. Si una acción vale 180 dólares y la empresa gana 3 dólares por acción al año, su P/U es 60: los inversionistas pagan 60 veces la utilidad anual. Un P/U alto suele indicar que esperan **mucho crecimiento** futuro.
- **P/U a futuro:** con la utilidad que se espera el próximo año.
- **Precio sobre ventas:** capitalización ÷ ingresos anuales.
La valoración de NVIDIA ha generado debate: unos la consideran razonable por su crecimiento; otros temen que sea excesiva si la demanda de IA se frena (lección 26.5).
## Volatilidad
La acción de NVIDIA ha tenido **caídas fuertes**: más del 80 % entre 2001 y 2002, más del 80 % en 2008, alrededor del 50 % en 2018 y en 2022, y en **enero de 2025**, tras el anuncio de los modelos eficientes de la empresa china DeepSeek, perdió unos 590.000 millones de dólares de capitalización en un solo día, la mayor caída de la historia en dólares para una empresa, aunque luego se recuperó. Invertir en una sola acción implica **riesgo**.
## Aviso
Este curso es educativo: **no es asesoría de inversión**. Antes de invertir conviene informarse, diversificar y, si es posible, consultar a un profesional registrado.
! Acción, capitalización y valoración | Una acción es una parte de la propiedad de la empresa; su precio refleja expectativas. Capitalización = precio × acciones en circulación (no es dinero en caja). Un split multiplica las acciones sin cambiar el valor total. La razón precio-utilidad compara el precio con las ganancias; un valor alto refleja expectativas de crecimiento.
@ En nuestra historia, el día del lanzamiento de la «RTX Ejemplo» la acción de NVIDIA sube un 1 %: unos 50.000 millones de dólares de capitalización, más que el valor de muchas marcas socias juntas, sin que la empresa reciba un solo dólar por ello.
# La caída por DeepSeek | El 27 de enero de 2025, tras la atención mundial a los modelos de IA de la empresa china DeepSeek, que dijo haber entrenado con costos mucho menores, la acción de NVIDIA cayó alrededor de un 17 % y su capitalización se redujo en unos 590.000 millones de dólares en un día, la mayor pérdida de valor de mercado en un solo día registrada para una empresa estadounidense. | Datos de mercado del NASDAQ y prensa financiera (27 de enero de 2025).
% Splits de acciones de NVIDIA | 2025 | Comunicados de NVIDIA
| Fecha | Split |
| Junio de 2000 | 2 por 1 |
| Septiembre de 2001 | 2 por 1 |
| Abril de 2006 | 2 por 1 |
| Septiembre de 2007 | 3 por 2 |
| Julio de 2021 | 4 por 1 |
| Junio de 2024 | 10 por 1 |
~ «La capitalización es el dinero que tiene la empresa.» Es el valor de mercado de sus acciones.
~ «Un split hace que la acción valga más.» Cambia el número de acciones, no el valor total.
~ «Una acción que subió mucho siempre seguirá subiendo.» El precio puede caer mucho y rápido.
* Si tienes 15 acciones de 120 dólares y hay un split de 5 por 1, ¿cuántas acciones tienes y a qué precio? ¿Cambió tu dinero? Luego calcula la capitalización de una empresa con 24.300 millones de acciones a 180 dólares. | Tras el split: 75 acciones de 24 dólares = 1.800 dólares, igual que antes (15 × 120 = 1.800). Capitalización: 24.300 millones × 180 ≈ 4,37 billones de dólares.
N: Una empresa tiene 24.300 millones de acciones a 200 dólares. ¿Cuál es su capitalización en billones de dólares? (redondea a un decimal) | 4,9 | 2 | billones | 24.300 millones × 200 = 4,86 billones.
Q: ¿Qué es una acción? | Un préstamo | *Una pequeña parte de la propiedad de una empresa | Un tipo de impuesto | Un producto | Da derecho a votar y, a veces, a dividendos.
VF: Un split de acciones cambia el valor total de lo que tiene un inversionista. | F | Multiplica las acciones y divide el precio en la misma proporción.
Q: ¿Qué indica una razón precio-utilidad muy alta? | Que la empresa pierde dinero | *Que los inversionistas esperan mucho crecimiento futuro | Que la acción es barata | Que hubo un split | Pagan muchas veces la utilidad actual.
Q: ¿Qué pasó con la acción de NVIDIA el 27 de enero de 2025? | Subió un 50 % | *Cayó alrededor de un 17 %, perdiendo unos 590.000 millones de capitalización en un día | Se dividió 10 por 1 | Dejó de cotizar | Tras la atención a DeepSeek.
= Una acción es una parte de la propiedad; su precio refleja expectativas.
= Capitalización = precio × acciones; no es dinero en caja.
= Un split multiplica las acciones sin cambiar el valor total.
= La razón precio-utilidad compara precio y ganancias.
= La acción de NVIDIA es muy volátil; esto no es asesoría de inversión.
& acción, bolsa, capitalización de mercado, split, razón precio-utilidad, dividendo, volatilidad, DeepSeek
`]
  ],
  extra: ``
});
