registrarModulo({
  id: 32, nivel: 7, quizMin: 25,
  titulo: "Meta y Tesla",
  desc: "Dos empresas muy distintas que hoy compran enormes cantidades de GPU: Meta, que vive de la publicidad en sus redes sociales y apuesta por la IA y la realidad virtual, y Tesla, que fabrica autos eléctricos y baterías y quiere que sus autos se conduzcan solos.",
  objetivos: ["Explicar el negocio publicitario de Meta.", "Analizar Reality Labs, Llama y la inversión de Meta en GPU.", "Describir la organización de Meta y sus chips MTIA.", "Explicar los negocios de Tesla y cómo gana dinero.", "Analizar los proyectos de IA de Tesla y su compra de GPU."],
  actividad: { min: 45, titulo: "Fichas de Meta y Tesla",
    texto: "Llena la ficha de empresa (lección 27.4) para Meta y Tesla y compara por qué dos empresas tan distintas compiten por las mismas GPU.",
    pasos: ["Ficha de Meta (2024).", "Ficha de Tesla (2024).", "Explica para qué usa GPU cada una.", "Compara sus márgenes y su dependencia de un solo negocio."],
    solucion: "Meta (2024): ingresos de unos 164.500 millones de USD, casi todos (unos 160.600) por publicidad; Reality Labs perdió unos 17.700 millones; utilidad neta de unos 62.400; inversión de capital de unos 39.200 millones; CEO y fundador Mark Zuckerberg, que controla los votos; usa GPU para entrenar Llama y para sus sistemas de recomendación y anuncios; chips propios MTIA. Tesla (2024): ingresos de unos 97.700 millones; automotriz unos 77.100 (incluye 2.760 de créditos regulatorios); energía unos 10.100; servicios y otros unos 10.500; utilidad neta de unos 7.100 millones; CEO Elon Musk; usa GPU para entrenar su conducción autónoma (FSD) y los robots Optimus. Meta tiene márgenes muy altos pero depende de la publicidad; Tesla tiene márgenes mucho menores y depende de la venta de autos." },
  lecciones: [
["32.1", "Meta: Facebook, Instagram, WhatsApp y la publicidad", 40, true, `
? Si más de 3.000 millones de personas usan las apps de Meta gratis cada día, ¿quién paga?
> Narrar la historia de Facebook y sus compras.
> Explicar cómo gana dinero Meta con la publicidad.
> Interpretar sus ingresos y su escala.
## Historia
**Mark Zuckerberg** creó **Facebook** en **2004** en la Universidad de Harvard, con varios compañeros. Se abrió al público en 2006 y salió a bolsa en **2012**. Ese año compró **Instagram** por unos **1.000 millones** de dólares, y en **2014** compró **WhatsApp** por unos **19.000 millones** y **Oculus** (realidad virtual) por unos 2.000 millones. En **octubre de 2021** la empresa cambió su nombre a **Meta Platforms**, para reflejar su apuesta por el «metaverso».
## Las apps
- **Facebook:** red social con más de 3.000 millones de usuarios mensuales.
- **Instagram:** fotos, historias y videos cortos (Reels).
- **WhatsApp:** mensajería; muy popular en México, España y América Latina.
- **Messenger** y **Threads** (2023).
Meta informó que en diciembre de 2024 unos **3.350 millones de personas** usaban al menos una de sus apps cada día (lo que llama «personas activas diarias en la familia de apps»).
## Cómo gana dinero
Casi todos los ingresos vienen de la **publicidad**. Los anunciantes (desde pequeños negocios hasta grandes marcas) pagan para mostrar anuncios a personas según sus **intereses, edad, ubicación y comportamiento**. La ventaja de Meta es su enorme cantidad de usuarios y de datos, y sus **sistemas de recomendación** con IA, que deciden qué anuncio y qué contenido ver. Estos sistemas se entrenan y ejecutan con **GPU** y otros aceleradores. En 2021, los cambios de privacidad de Apple en iOS (App Tracking Transparency) le dificultaron medir los anuncios; Meta respondió invirtiendo más en IA para mejorar la segmentación.
## Los números (2024)
- **Ingresos:** unos **164.500 millones** de dólares.
- **Publicidad:** unos 160.600 millones (98 %).
- **Utilidad de operación:** unos 69.400 millones (margen de alrededor del 42 %).
- **Utilidad neta:** unos 62.400 millones.
WhatsApp gana relativamente poco por ahora (mensajes de empresas), aunque es enorme en usuarios.
## Críticas y regulación
Meta ha enfrentado críticas por la **privacidad** de los datos (el caso **Cambridge Analytica**, 2018, que terminó en una multa de 5.000 millones de dólares de la FTC en 2019), por la desinformación y por los efectos en la salud mental de los adolescentes. La Unión Europea la multó con 1.200 millones de euros en 2023 por transferir datos a EE. UU. La FTC la demandó por la compra de Instagram y WhatsApp; en noviembre de 2025 un juez falló a favor de Meta.
! Meta | Fundada como Facebook en 2004 por Mark Zuckerberg; compró Instagram (2012) y WhatsApp (2014) y se llama Meta desde 2021. Unos 3.350 millones de personas usan sus apps cada día. En 2024 ingresó unos 164.500 millones de dólares, el 98 % por publicidad dirigida con sistemas de recomendación de IA que corren en GPU.
@ Si Ana mira en Instagram videos de videojuegos, los sistemas de IA de Meta (entrenados con GPU) le pueden mostrar un anuncio de la «RTX Ejemplo».
# Cambridge Analytica | En 2018 se reveló que la consultora Cambridge Analytica había obtenido datos de millones de usuarios de Facebook mediante una app de terceros. En 2019, la Comisión Federal de Comercio de EE. UU. (FTC) impuso a Facebook una multa de 5.000 millones de dólares y nuevas obligaciones de privacidad. | Comunicado de la FTC (24 de julio de 2019).
% Ingresos y utilidad de Meta | 2024 | Meta, informe anual 10-K de 2024 (millones de USD, aproximado)
| Concepto | Monto |
| Ingresos totales | 164.501 |
| Publicidad | 160.633 |
| Otros ingresos | 1.722 |
| Reality Labs (ingresos) | 2.146 |
| Utilidad de operación | 69.380 |
| Utilidad neta | 62.360 |
~ «Meta cobra a los usuarios.» Cobra a los anunciantes.
~ «WhatsApp es su principal fuente de dinero.» Casi todo viene de la publicidad en Facebook e Instagram.
~ «Meta solo es Facebook.» Incluye Instagram, WhatsApp, Messenger, Threads y Reality Labs.
* Calcula cuánto ingresó Meta en promedio por cada persona activa diaria en 2024 (164.500 millones ÷ 3.350 millones). ¿Por qué ese número es más alto en EE. UU. que en otros países? | Unos 49 dólares por persona al año. Es mayor en EE. UU. y Canadá porque los anunciantes pagan más por llegar a consumidores con mayor poder de compra y el mercado publicitario es más grande.
N: Si Meta ingresó 164.500 millones y tuvo 3.350 millones de personas activas diarias, ¿cuántos dólares por persona? (redondea a entero) | 49 | 3 | USD | 164.500 ÷ 3.350 ≈ 49.
Q: ¿Cuándo compró Facebook Instagram? | 2004 | *2012 | 2014 | 2021 | Por unos 1.000 millones de dólares.
VF: Meta obtiene alrededor del 98 % de sus ingresos de la publicidad. | V | Unos 160.600 de 164.500 millones en 2024.
Q: ¿Por qué Meta necesita GPU para su negocio publicitario? | Para imprimir anuncios | *Para entrenar y ejecutar los sistemas de recomendación que eligen qué anuncios mostrar | Para enviar correos | No las necesita | La IA mejora la segmentación.
Q: ¿Cuándo cambió Facebook su nombre a Meta? | 2012 | 2018 | *2021 | 2024 | Por su apuesta por el metaverso.
= Facebook nació en 2004 y compró Instagram y WhatsApp.
= Se llama Meta desde 2021.
= Unos 3.350 millones de personas usan sus apps cada día.
= El 98 % de sus ingresos es publicidad dirigida con IA.
= Enfrenta críticas por privacidad y regulación.
& Meta, Facebook, Instagram, WhatsApp, publicidad dirigida, sistema de recomendación, Mark Zuckerberg, privacidad
`],
["32.2", "Meta: Reality Labs, Llama y la inversión en GPU", 45, false, `
? ¿Por qué una empresa de redes sociales compró cientos de miles de GPU de NVIDIA?
> Explicar qué es Reality Labs y cuánto pierde.
> Describir los modelos Llama y su estrategia abierta.
> Analizar la inversión de Meta en centros de datos e IA.
## Reality Labs
**Reality Labs** es la división de **realidad virtual y aumentada**: los visores **Meta Quest**, los lentes inteligentes **Ray-Ban Meta** (con Essilor Luxottica) y prototipos de lentes de realidad aumentada (Orion, mostrado en 2024). Es la apuesta de Zuckerberg por la próxima plataforma después del celular. Pero pierde mucho dinero: en **2024**, Reality Labs tuvo ingresos de unos 2.100 millones y una **pérdida de operación de unos 17.700 millones**; desde 2020 acumula pérdidas de más de 60.000 millones.
## Llama
En **2023**, Meta lanzó **Llama**, una familia de grandes modelos de lenguaje con **pesos abiertos** (cualquiera puede descargarlos y usarlos bajo su licencia). Siguieron Llama 2 (2023), **Llama 3** (2024, hasta 405.000 millones de parámetros) y **Llama 4** (2025). La estrategia: si los mejores modelos abiertos son de Meta, se vuelven un estándar, la comunidad los mejora y Meta no depende de modelos de otras empresas. El asistente **Meta AI** está integrado en sus apps. Llama 4 tuvo una recepción más tibia, y en **2025** Meta reorganizó su IA en los **Meta Superintelligence Labs**, invirtió unos **14.300 millones** de dólares en **Scale AI** y contrató a su fundador, Alexandr Wang.
## La inversión en GPU
Meta usa GPU para tres cosas: entrenar modelos como Llama, ejecutar sus sistemas de recomendación y anuncios, y dar servicio a Meta AI. Zuckerberg dijo a inicios de 2024 que la empresa tendría el equivalente a unos **600.000 H100** en capacidad de cómputo a fines de ese año, incluidas unas **350.000 H100** de NVIDIA. Llama 3 se entrenó con clústeres de unas 24.000 GPU cada uno.
- **Inversión de capital 2024:** unos **39.200 millones** de dólares.
- **2025:** Meta subió su previsión a unos **70.000–72.000 millones**, en su mayoría para centros de datos de IA.
- Planes de centros de datos gigantes, como **Prometheus** (Ohio) y **Hyperion** (Luisiana), de varios gigavatios.
## El debate
Los inversionistas toleran estas inversiones porque el negocio publicitario es muy rentable y la IA mejora los anuncios. Pero preguntan cuándo darán ganancias Reality Labs y la IA generativa. Esta tensión entre **gastar para el futuro** y **ganar hoy** es central en la carrera de la IA (lección 33.3).
! Reality Labs, Llama y GPU | Reality Labs (Quest, Ray-Ban Meta) perdió unos 17.700 millones de dólares en 2024. Llama son modelos de pesos abiertos de Meta (desde 2023). Meta compró cientos de miles de GPU de NVIDIA (unas 350.000 H100 hacia fines de 2024) e invirtió unos 39.200 millones en 2024, con planes de unos 70.000 millones en 2025.
@ Un estudiante descarga Llama y lo ejecuta en su PC con la «RTX Ejemplo» y sus 16 GB de VRAM: los modelos pequeños de Llama caben si se usan en formato de 4 bits (lección 24.4).
# La meta de 350.000 H100 | En enero de 2024, Mark Zuckerberg dijo en un video en Instagram que, a finales de ese año, Meta tendría unas 350.000 GPU H100 de NVIDIA y en total una capacidad equivalente a unas 600.000 H100. | Video de Mark Zuckerberg (18 de enero de 2024) y reportes de prensa.
% Reality Labs | 2020–2024 | Meta, informes anuales (millones de USD, aproximado)
| Año | Ingresos | Pérdida de operación |
| 2020 | 1.139 | 6.623 |
| 2021 | 2.274 | 10.193 |
| 2022 | 2.159 | 13.717 |
| 2023 | 1.896 | 16.120 |
| 2024 | 2.146 | 17.729 |
^ ¿Debe Meta seguir invirtiendo en Reality Labs? | Sí: la próxima plataforma (lentes inteligentes) puede ser enorme y Meta no quiere depender de Apple y Google ; No: pierde casi 18.000 millones al año y no hay certeza de que la gente use visores o lentes masivamente
~ «Llama es de código abierto como Linux.» Sus pesos son descargables, pero su licencia tiene restricciones.
~ «Reality Labs ya es rentable.» Pierde miles de millones cada año.
~ «Meta usa GPU solo para chatbots.» También para recomendación y anuncios.
* Suma las pérdidas de operación de Reality Labs de 2020 a 2024 de la tabla. ¿A cuántas oficinas de investigación o centros de datos equivale? Explica qué dice esto de la estrategia de Zuckerberg. | 6.623 + 10.193 + 13.717 + 16.120 + 17.729 = 64.382 millones de dólares. Es una apuesta muy grande y de muy largo plazo, posible porque la publicidad genera mucho dinero y porque Zuckerberg controla los votos de la empresa.
N: Suma las pérdidas de Reality Labs: 6.623 + 10.193 + 13.717 + 16.120 + 17.729 (millones de USD). | 64382 | 1 | millones | Unos 64.400 millones.
Q: ¿Qué es Reality Labs? | La división de anuncios | *La división de realidad virtual y aumentada de Meta | Un laboratorio de chips | Una app | Hace los Quest y los Ray-Ban Meta.
VF: Los modelos Llama de Meta tienen pesos abiertos que se pueden descargar. | V | Con una licencia con algunas restricciones.
Q: ¿Cuántas H100 dijo Zuckerberg que tendría Meta a fines de 2024? | 3.500 | 35.000 | *350.000 | 3,5 millones | Y una capacidad equivalente a unas 600.000.
Q: ¿Cuánto invirtió Meta en bienes de capital en 2024? | 3.900 millones | *Unos 39.200 millones | 392.000 millones | Nada | En 2025 planeó unos 70.000 millones.
= Reality Labs pierde unos 18.000 millones al año.
= Llama son modelos de pesos abiertos desde 2023.
= Meta compró cientos de miles de GPU de NVIDIA.
= Su inversión de capital crece rápido por la IA.
= La tensión entre invertir para el futuro y ganar hoy es central.
& Reality Labs, Meta Quest, Llama, pesos abiertos, inversión de capital, H100, Meta AI, Scale AI
`],
["32.3", "Meta: organización y chips MTIA", 35, false, `
? ¿Cómo se organiza una empresa con unos 74.000 empleados que controla una sola persona?
> Describir la organización y el control de Meta.
> Explicar sus chips propios MTIA.
> Analizar su relación con NVIDIA.
## Control
**Mark Zuckerberg** es fundador, presidente del consejo y director general. Como en Alphabet, Meta tiene acciones de **clase B** con **10 votos** cada una; Zuckerberg tiene la mayoría de ellas y controla alrededor de **61 %** de los votos, aunque tenga una parte mucho menor de las acciones. Por eso puede hacer grandes apuestas (como Reality Labs) aunque algunos inversionistas no estén de acuerdo.
## Organización
- **Familia de apps** (Facebook, Instagram, WhatsApp, Messenger, Threads).
- **Reality Labs.**
- Grupos de **IA**: el laboratorio de investigación **FAIR** (fundado en 2013 y dirigido durante años por **Yann LeCun**, uno de los «padrinos» del aprendizaje profundo y premio Turing 2018), y desde 2025 los **Meta Superintelligence Labs**.
- **Infraestructura:** centros de datos, redes y chips propios.
Meta tenía unos **74.000 empleados** a fines de 2024. En **2023**, Zuckerberg lo llamó el **«año de la eficiencia»**: despidió a unas 21.000 personas, eliminó niveles de mando y luego aumentó las utilidades. Meta también creó **PyTorch** (2016), hoy el marco de IA más usado, que en 2022 pasó a una fundación independiente (PyTorch Foundation, en la Linux Foundation).
## Los chips MTIA
**MTIA** (*Meta Training and Inference Accelerator*) son chips propios para IA. La primera versión (2023) se enfocó en la **inferencia de modelos de recomendación** (los que eligen anuncios y publicaciones); la segunda (2024) mejoró el rendimiento. Se fabrican en **TSMC** y se diseñan con socios como **Broadcom**. Meta también diseña su propia infraestructura con el proyecto **Open Compute** (2011), que comparte diseños abiertos de servidores y centros de datos. Además, en 2025 compró una startup de chips (Rivos, según reportes) para fortalecer su equipo de diseño.
## Relación con NVIDIA
- **Cliente gigante:** compra enormes cantidades de GPU de NVIDIA para entrenamiento.
- **Competidor parcial:** MTIA reemplaza parte de las GPU en trabajos específicos, sobre todo de recomendación.
- **Socio en software:** PyTorch, creado por Meta, funciona muy bien con CUDA, lo que favorece a NVIDIA; también funciona con AMD (ROCm), y Meta también compra GPU **AMD MI300X**.
Es otra relación de **coopetencia**: Meta quiere bajar costos y no depender de un solo proveedor, pero hoy NVIDIA sigue siendo indispensable.
! Organización y MTIA | Zuckerberg controla alrededor del 61 % de los votos de Meta con acciones de clase B. Meta se organiza en familia de apps, Reality Labs, IA (FAIR y Meta Superintelligence Labs) e infraestructura; creó PyTorch. Sus chips MTIA (desde 2023) aceleran la inferencia de recomendación, pero sigue comprando muchas GPU de NVIDIA y AMD.
@ El software PyTorch que usa un estudiante en su PC con la «RTX Ejemplo» fue creado por Meta: así, una empresa de redes sociales ayudó a que las GPU de NVIDIA sean el estándar de la IA.
# El «año de la eficiencia» | En febrero de 2023, Mark Zuckerberg anunció que 2023 sería el «año de la eficiencia» de Meta. La empresa despidió a unos 21.000 empleados entre noviembre de 2022 y mayo de 2023 y eliminó capas de gerencia; sus utilidades crecieron mucho en 2023 y 2024. | Publicaciones de Mark Zuckerberg y comunicados de Meta (2022–2023).
% Chips y software de Meta | 2025 | Anuncios de Meta
| Proyecto | Año | Para qué |
| Open Compute | 2011 | Diseños abiertos de servidores y centros de datos |
| PyTorch | 2016 | Marco de IA, hoy en una fundación |
| MTIA v1 | 2023 | Inferencia de recomendación |
| MTIA v2 | 2024 | Más rendimiento |
| Llama | 2023 | Modelos de pesos abiertos |
~ «Los inversionistas pueden despedir a Zuckerberg fácilmente.» Él controla la mayoría de los votos.
~ «MTIA reemplazó a NVIDIA en Meta.» Solo cubre parte de los trabajos.
~ «PyTorch es de NVIDIA.» Lo creó Meta y hoy es de una fundación.
* Explica en 5 líneas por qué el control de Zuckerberg le permite invertir tanto en Reality Labs y en IA, y qué riesgo implica para los inversionistas. | Como controla la mayoría de los votos, los inversionistas no pueden bloquear sus decisiones; esto permite apuestas de largo plazo que una empresa con presión trimestral evitaría. El riesgo es que, si se equivoca, nadie puede frenarlo, y el dinero de la publicidad se gasta en proyectos sin retorno.
Q: ¿Cuánto de los votos de Meta controla aproximadamente Zuckerberg? | 5 % | 25 % | *Alrededor de 61 % | 100 % | Gracias a las acciones de clase B.
Q: ¿Para qué se diseñó la primera versión de MTIA? | Videojuegos | *La inferencia de modelos de recomendación | Minar criptomonedas | Visores Quest | Elige anuncios y publicaciones.
VF: PyTorch, el marco de IA más usado, fue creado por Meta. | V | En 2016; hoy está en una fundación.
Q: ¿Qué llamó Zuckerberg el «año de la eficiencia»? | 2004 | 2012 | *2023 | 2025 | Despidió a unas 21.000 personas.
Q: ¿Qué GPU de AMD compra también Meta? | Radeon RX 7600 | *Instinct MI300X | Ryzen 9 | Xbox | Para no depender solo de NVIDIA.
= Zuckerberg controla los votos con acciones de clase B.
= Meta se organiza en apps, Reality Labs, IA e infraestructura.
= Creó PyTorch y Open Compute.
= Sus chips MTIA aceleran la recomendación.
= Sigue comprando muchas GPU de NVIDIA y AMD.
& Meta, MTIA, PyTorch, FAIR, Yann LeCun, Open Compute, acciones de clase B, coopetencia
`],
["32.4", "Tesla: autos eléctricos, energía y software", 40, true, `
? ¿Tesla es una empresa de autos o de tecnología?
> Narrar la historia de Tesla.
> Identificar sus negocios: autos, energía y servicios.
> Explicar por qué Tesla es diferente de los fabricantes tradicionales.
## Historia
**Tesla Motors** fue fundada en **2003** por **Martin Eberhard** y **Marc Tarpenning**. **Elon Musk** invirtió en 2004, presidió el consejo y es director general desde **2008**. Su primer auto fue el **Roadster** (2008); después llegaron el **Model S** (2012), el **Model X** (2015), el **Model 3** (2017), el **Model Y** (2020) y la **Cybertruck** (2023). Salió a bolsa en 2010. En **2017** cambió su nombre a **Tesla, Inc.** al ampliar su negocio a la energía. Su «plan maestro» de 2006 fue: empezar con un auto caro y de pocos ejemplares, y usar ese dinero para hacer autos cada vez más baratos y masivos.
## Los negocios
- **Automotriz:** venta y arrendamiento de autos eléctricos, venta de **créditos regulatorios** (lección 32.5) y software (FSD).
- **Generación y almacenamiento de energía:** baterías **Megapack** para empresas eléctricas, **Powerwall** para casas y paneles solares.
- **Servicios y otros:** reparaciones, autos usados, la red de carga rápida **Supercharger**, seguros y mercancía.
## Por qué es diferente
- **Integración vertical:** diseña sus propias baterías, motores, software, chips de conducción autónoma y fabrica en sus **Gigafábricas** (Nevada, Shanghái, Berlín, Texas).
- **Software:** actualizaciones por internet (*over the air*) que mejoran los autos sin ir al taller.
- **Venta directa:** vende sin concesionarios.
- **Chips propios:** desde 2019 los autos usan el chip **FSD** (HW3), diseñado por Tesla y fabricado por **Samsung**; luego HW4 (AI4). Antes usaba chips de **NVIDIA** (Drive PX2, 2016–2019) y de Mobileye.
## Los números (2024)
Tesla entregó unos **1,79 millones** de vehículos (primera caída anual en más de una década) y tuvo ingresos de unos **97.700 millones** de dólares. Es el fabricante de autos con mayor **valor de mercado** del mundo, aunque vende muchos menos autos que Toyota o Volkswagen: los inversionistas lo valoran como empresa de tecnología, por sus apuestas en conducción autónoma y robots.
! Tesla | Fundada en 2003 (Elon Musk es CEO desde 2008), fabrica autos eléctricos, baterías para casas y redes eléctricas (Megapack, Powerwall) y opera la red Supercharger. Se distingue por su integración vertical, su software actualizable y sus chips propios. En 2024 entregó 1,79 millones de autos e ingresó unos 97.700 millones de dólares.
@ La computadora de un Tesla moderno tiene su propio chip de IA (hecho por Samsung) para ver la carretera; pero el «cerebro» se entrena en centros de datos con decenas de miles de GPU de NVIDIA, hermanas mayores de la «RTX Ejemplo».
# El plan maestro de 2006 | En agosto de 2006, Elon Musk publicó en el blog de Tesla su «plan maestro secreto»: construir un auto deportivo, usar ese dinero para un auto más accesible, usar ese dinero para uno todavía más accesible y, mientras tanto, ofrecer opciones de generación eléctrica sin emisiones. | Blog de Tesla, «The Secret Tesla Motors Master Plan» (2 de agosto de 2006).
% Entregas de vehículos de Tesla | 2019–2024 | Tesla, reportes trimestrales de entregas (aproximado)
| Año | Entregas |
| 2019 | 367.500 |
| 2020 | 499.600 |
| 2021 | 936.200 |
| 2022 | 1.313.900 |
| 2023 | 1.808.600 |
| 2024 | 1.789.200 |
~ «Elon Musk fundó Tesla.» La fundaron Eberhard y Tarpenning en 2003; Musk llegó en 2004.
~ «Tesla solo hace autos.» También baterías para energía, carga y servicios.
~ «Tesla es la empresa que más autos vende.» Toyota y Volkswagen venden muchos más.
* Con la tabla, calcula cuánto crecieron las entregas de Tesla entre 2019 y 2023 y cuánto cayeron en 2024. | 2019 → 2023: de 367.500 a 1.808.600, unas 4,9 veces. 2024: 1.789.200 frente a 1.808.600, una caída de alrededor del 1 %.
N: ¿Qué porcentaje cayeron las entregas de 2023 (1.808.600) a 2024 (1.789.200)? (redondea a una cifra) | 1,1 | 15 | % | (1.808.600 − 1.789.200) ÷ 1.808.600 × 100 ≈ 1,1 %.
Q: ¿Desde cuándo es Elon Musk director general de Tesla? | 2003 | *2008 | 2012 | 2017 | Llegó como inversionista en 2004.
VF: Tesla vende baterías Megapack para empresas eléctricas. | V | Es su negocio de energía.
Q: ¿Qué significa que Tesla tenga integración vertical? | Que solo vende en EE. UU. | *Que diseña y fabrica muchas partes propias: baterías, motores, software y chips | Que no tiene fábricas | Que compra todo hecho | Es una diferencia frente a fabricantes tradicionales.
Q: ¿Qué empresa fabrica el chip FSD de los autos Tesla? | NVIDIA | Intel | *Samsung | TSMC | Desde 2019 (HW3).
= Tesla se fundó en 2003 y Musk es CEO desde 2008.
= Sus negocios: autos, energía y servicios.
= Se distingue por integración vertical, software y chips propios.
= Entregó 1,79 millones de autos en 2024.
= Los inversionistas la valoran como empresa de tecnología.
& Tesla, Elon Musk, auto eléctrico, Megapack, integración vertical, Supercharger, chip FSD, Gigafábrica
`],
["32.5", "Tesla: cómo gana dinero (márgenes y créditos regulatorios)", 40, false, `
? ¿Cómo gana dinero Tesla vendiendo «permisos de contaminar» a otros fabricantes?
> Interpretar los ingresos de Tesla por segmento.
> Explicar los créditos regulatorios.
> Analizar la evolución de sus márgenes.
## Los ingresos (2024)
Tesla tuvo ingresos de unos **97.700 millones** de dólares:
- **Automotriz:** unos 77.100 millones, que incluyen unos **2.760 millones** de **créditos regulatorios**.
- **Generación y almacenamiento de energía:** unos 10.100 millones (creció más de 60 %).
- **Servicios y otros:** unos 10.500 millones.
Su **utilidad de operación** fue de unos **7.100 millones** y su **utilidad neta** de unos **7.100 millones** (en 2023 fue mayor, unos 15.000 millones, por un beneficio fiscal único).
## Los créditos regulatorios
En varios países (por ejemplo, en algunos estados de EE. UU. como California, en la Unión Europea y en China), las leyes obligan a los fabricantes a vender cierta cantidad de autos de **cero emisiones** o a cumplir límites de emisiones de su flota. Los fabricantes que no cumplen pueden **comprar créditos** a quienes sí cumplen. Como Tesla solo vende autos eléctricos, le sobran créditos y los **vende** a otras automotrices. Casi todo ese dinero es **ganancia** porque no tiene costos de producción. En 2024, los 2.760 millones de créditos fueron casi el 40 % de su utilidad de operación. En 2025, EE. UU. eliminó las multas de algunas de estas normas, lo que reduce este negocio a futuro.
## Los márgenes
El **margen bruto** de Tesla (lección 27.2) fue de alrededor de **25 %** en 2022, uno de los más altos de la industria automotriz. Desde **2023** bajó a alrededor de **18 %** por las **reducciones de precios** que hizo para vender más frente a la competencia, sobre todo de fabricantes chinos como **BYD**, que en 2024 vendió más autos eléctricos de batería que Tesla en algunos trimestres. Comparación: NVIDIA tiene un margen bruto de alrededor del 75 %, y Meta, de más del 80 %. Fabricar autos con acero, baterías y fábricas es mucho más costoso que vender software o chips diseñados.
## El negocio de energía
El almacenamiento de energía (Megapack) es el negocio que más crece: Tesla instaló **31,4 GWh** en 2024, más del doble que en 2023. Las baterías ayudan a las redes eléctricas a guardar energía solar y eólica, y a los **centros de datos** de IA a manejar su enorme consumo.
## Y el valor de la acción
El valor de mercado de Tesla depende menos de sus utilidades actuales que de las **expectativas**: robotaxis, conducción autónoma y robots Optimus. Por eso su acción es muy volátil.
! Cómo gana dinero Tesla | En 2024 ingresó unos 97.700 millones de dólares: autos 77.100 (con 2.760 de créditos regulatorios, casi pura ganancia), energía 10.100 y servicios 10.500; ganó unos 7.100 millones. Su margen bruto bajó de alrededor del 25 % (2022) a alrededor del 18 % por recortes de precios frente a competidores como BYD.
@ La «RTX Ejemplo» deja a NVIDIA un margen alto; un auto eléctrico deja a Tesla un margen mucho menor porque cada unidad tiene muchos materiales caros y mucha mano de obra.
# Los créditos regulatorios | Tesla informa cada año los ingresos por venta de créditos regulatorios en su informe anual. En 2024 fueron de unos 2.763 millones de dólares, dentro de los ingresos automotrices. | Tesla, informe anual 10-K de 2024.
% Ingresos de Tesla | 2024 | Tesla, informe anual 10-K de 2024 (millones de USD, aproximado)
| Segmento | Ingresos |
| Automotriz (total) | 77.070 |
| De ello, créditos regulatorios | 2.763 |
| Energía | 10.086 |
| Servicios y otros | 10.534 |
| Total | 97.690 |
^ ¿Tesla vale lo que el mercado dice? | Sí: si logra robotaxis y robots, su negocio podría crecer muchísimo ; No: hoy gana mucho menos que otras grandes tecnológicas y sus márgenes y ventas de autos bajaron
~ «Tesla gana más por auto que NVIDIA por chip.» Sus márgenes son mucho menores.
~ «Los créditos regulatorios son un detalle.» Fueron casi el 40 % de su utilidad de operación en 2024.
~ «El valor de Tesla se basa en lo que gana hoy.» Depende mucho de expectativas futuras.
* Calcula qué porcentaje de la utilidad de operación de Tesla (unos 7.100 millones) representaron los créditos regulatorios (2.763 millones) en 2024. ¿Qué pasaría si desaparecieran? | 2.763 ÷ 7.100 ≈ 39 %. Si desaparecieran, la utilidad de operación bajaría alrededor de 39 % si nada más cambia, porque esos créditos son casi pura ganancia.
N: ¿Qué porcentaje de 7.100 millones son 2.763 millones? (redondea a entero) | 39 | 3 | % | 2.763 ÷ 7.100 × 100 ≈ 39 %.
Q: ¿Qué son los créditos regulatorios que vende Tesla? | Préstamos bancarios | *Derechos que compran otros fabricantes para cumplir normas de emisiones | Descuentos | Seguros | Como Tesla solo vende eléctricos, le sobran.
VF: El margen bruto de Tesla bajó de alrededor de 25 % en 2022 a alrededor de 18 % por recortes de precios. | V | Por la competencia, sobre todo china.
Q: ¿Cuál es el negocio de Tesla que más creció en 2024? | Autos | *Almacenamiento de energía | Seguros | Mercancía | Instaló 31,4 GWh.
Q: ¿Por qué los márgenes de Tesla son menores que los de NVIDIA? | Porque no vende nada | *Porque fabricar autos requiere muchos materiales, fábricas y mano de obra | Porque no tiene clientes | Porque es más pequeña | Los chips diseñados tienen márgenes más altos.
= Tesla ingresó unos 97.700 millones en 2024.
= Los créditos regulatorios son casi pura ganancia.
= Su margen bruto bajó por recortes de precios.
= El almacenamiento de energía crece rápido.
= Su valor depende de expectativas sobre autonomía y robots.
& Tesla, créditos regulatorios, margen bruto, Megapack, BYD, valor de mercado, utilidad de operación, auto eléctrico
`],
["32.6", "Tesla: conducción autónoma, Dojo, Optimus y compra de GPU", 40, false, `
? ¿Por qué una empresa de autos quiere tener una de las mayores supercomputadoras del mundo?
> Explicar el enfoque de Tesla para la conducción autónoma.
> Describir la historia de Dojo y la compra de GPU.
> Analizar el proyecto Optimus y la relación con NVIDIA.
## Conducción autónoma
Tesla ofrece **Autopilot** (ayudas básicas) y **FSD** (*Full Self-Driving*, hoy llamado **«FSD (Supervised)»**: el conductor debe vigilar siempre). Su enfoque usa **solo cámaras** (sin lidar desde 2021 ni radar) y **redes neuronales** que aprenden de videos de millones de autos. Desde la versión 12 (2024), FSD es una red neuronal **«de extremo a extremo»**: recibe imágenes y entrega directamente las acciones de manejo. En **junio de 2025** Tesla empezó un piloto de **robotaxis** en Austin, Texas, con supervisores de seguridad. Competidores como **Waymo** (de Alphabet) ya operan taxis sin conductor con lidar en varias ciudades. FSD ha sido investigado por las autoridades de seguridad vial de EE. UU. (NHTSA).
## Entrenamiento: las GPU
Entrenar estas redes requiere procesar enormes cantidades de video. Tesla construyó grandes clústeres de **GPU de NVIDIA**. En **2024** Musk dijo que Tesla tendría unas **85.000 H100** a fines de ese año, y la empresa construyó **Cortex**, un clúster en la Gigafábrica de Texas. Tesla informó en 2024 que su capacidad de entrenamiento de IA era el equivalente a unas 67.000 H100 y que seguiría creciendo.
## Dojo
**Dojo** fue la supercomputadora propia de Tesla, presentada en 2021, con su chip **D1** diseñado por Tesla y fabricado por TSMC, pensado para entrenar con video. Musk llegó a decir que Tesla invertiría más de 1.000 millones de dólares en Dojo. Pero en **agosto de 2025**, según reportes de prensa, Tesla **disolvió el equipo de Dojo** y Musk dijo que se enfocarían en los chips **AI5** y **AI6** de inferencia, que también podrían servir para entrenamiento. En **julio de 2025** Tesla firmó un contrato de unos **16.500 millones** de dólares con **Samsung** para fabricar el **AI6** en Texas; el AI5 lo fabricarán TSMC y Samsung. Lección: diseñar chips de entrenamiento competitivos frente a NVIDIA es muy difícil (lección 25.4).
## Optimus
**Optimus** es el robot humanoide de Tesla, anunciado en 2021. Usa las mismas técnicas de visión y redes neuronales que FSD. Musk promete que podría ser su producto más grande, pero en 2025 aún estaba en etapa de desarrollo y producción piloto.
## Relación con NVIDIA y xAI
Tesla es **cliente** de NVIDIA para entrenamiento, y en su momento usó sus chips en los autos. Musk también fundó **xAI** (2023), empresa de IA que creó el chatbot **Grok** y construyó **Colossus** en Memphis, con unas 100.000 GPU de NVIDIA en 2024 y más después. En 2024 se reportó que Musk desvió hacia xAI un envío de GPU destinado a Tesla, lo que generó críticas de algunos accionistas.
! IA en Tesla | Tesla entrena su conducción autónoma FSD (Supervised), basada solo en cámaras y redes neuronales de extremo a extremo, con decenas de miles de GPU de NVIDIA (clúster Cortex). Su supercomputadora propia Dojo se disolvió en 2025, según reportes, a favor de los chips AI5 y AI6 (este último con Samsung). Optimus es su robot humanoide.
@ Cada auto Tesla graba videos que sirven para entrenar redes neuronales en GPU de NVIDIA; luego, el modelo entrenado se instala en el chip de IA del auto con una actualización por internet.
# Dojo se disuelve | En agosto de 2025, medios como Bloomberg informaron que Tesla disolvió su equipo de la supercomputadora Dojo. Elon Musk dijo en X que no tenía sentido dividir recursos entre dos diseños de chips de IA y que Tesla se enfocaría en los chips AI5 y AI6. | Reportes de Bloomberg y publicaciones de Elon Musk (agosto de 2025).
% Proyectos de IA de Tesla | 2025 | Anuncios de Tesla y reportes de prensa
| Proyecto | Año | Estado |
| Chip FSD (HW3) | 2019 | En autos; fabricado por Samsung |
| Dojo (chip D1) | 2021 | Disuelto en 2025 según reportes |
| Cortex (GPU NVIDIA) | 2024 | Clúster de entrenamiento en Texas |
| Robotaxi | 2025 | Piloto en Austin |
| AI5 y AI6 | 2025–2027 | Chips propios en desarrollo |
| Optimus | 2021– | Desarrollo y producción piloto |
~ «FSD significa que el auto se maneja solo sin supervisión.» Hoy es «Supervised»: el conductor debe vigilar.
~ «Tesla no compra GPU porque tiene Dojo.» Compra decenas de miles de GPU de NVIDIA, y Dojo se disolvió.
~ «Tesla y xAI son la misma empresa.» Son empresas distintas, ambas de Musk.
* Compara el enfoque de Tesla (solo cámaras) con el de Waymo (cámaras, radar y lidar). Escribe una ventaja y una desventaja de cada uno. | Tesla: ventaja, sensores baratos que permiten tener millones de autos recogiendo datos; desventaja, la visión sola puede fallar en condiciones difíciles y no tiene la redundancia de otros sensores. Waymo: ventaja, más sensores y redundancia, ya opera sin conductor; desventaja, autos más caros y crecimiento más lento a nuevas ciudades.
Q: ¿Qué sensores usa principalmente el FSD de Tesla? | Lidar y radar | *Solo cámaras | Solo GPS | Sonar | Con redes neuronales de extremo a extremo.
Q: ¿Qué pasó con Dojo en agosto de 2025, según reportes? | Se volvió la mayor supercomputadora | *Tesla disolvió su equipo | Se vendió a NVIDIA | Se lanzó al público | Para enfocarse en AI5 y AI6.
VF: Tesla entrena su conducción autónoma con decenas de miles de GPU de NVIDIA. | V | Por ejemplo, en el clúster Cortex.
Q: ¿Con qué empresa firmó Tesla en 2025 un contrato para fabricar el chip AI6? | TSMC | Intel | *Samsung | GlobalFoundries | Por unos 16.500 millones de dólares.
O: Ordena la historia de chips de Tesla. | Chips de NVIDIA en los autos (2016) ; Chip FSD propio, HW3 (2019) ; Presentación de Dojo (2021) ; Disolución de Dojo y enfoque en AI5 y AI6 (2025) | De comprar chips a diseñarlos.
= FSD (Supervised) usa solo cámaras y redes neuronales.
= Tesla entrena con decenas de miles de GPU de NVIDIA.
= Dojo se disolvió en 2025 según reportes.
= AI5 y AI6 son sus nuevos chips, con TSMC y Samsung.
= Optimus es su robot humanoide.
& FSD, Autopilot, Dojo, robotaxi, Optimus, lidar, xAI, red neuronal de extremo a extremo
`]
  ],
  extra: ``
});
