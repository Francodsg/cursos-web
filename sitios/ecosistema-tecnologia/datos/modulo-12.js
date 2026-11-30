registrarModulo({
  id: 12, nivel: 3, quizMin: 25,
  titulo: "TSMC y las fábricas de semiconductores",
  desc: "TSMC fabrica la mayoría de los chips más avanzados del mundo, incluidas las GPU de NVIDIA. Aquí entiendes los tres modelos de la industria, la historia de TSMC, cómo es por dentro una gigafábrica, sus nodos, el empaquetado avanzado, las pruebas finales y quiénes compiten con ella.",
  objetivos: ["Comparar los modelos fabless, foundry e IDM.", "Narrar la historia de TSMC y su modelo de «fundición pura».", "Describir una gigafábrica y su economía.", "Explicar el empaquetado avanzado (CoWoS, chiplets) y la etapa final de prueba y encapsulado.", "Identificar a los competidores de TSMC."],
  actividad: { min: 45, titulo: "Juego «Dirige una fab»", herramienta: "fab",
    texto: "Juega al menos dos partidas de «Dirige una fab» con estrategias distintas: en una, invierte temprano en capacidad y en el nodo avanzado; en la otra, ahorra y espera. Compara las utilidades.",
    pasos: ["Partida 1: amplía la fábrica en los trimestres 1 y 2 e investiga el nodo en los trimestres 1 a 3.", "Partida 2: no inviertas hasta el trimestre 5.", "Anota la utilidad acumulada de cada partida.", "Escribe qué estrategia se parece más a la de TSMC y por qué."],
    solucion: "Normalmente, invertir temprano da mejores resultados: la capacidad y el nodo avanzado están listos cuando llega la demanda y permiten cobrar más por oblea. Esperar ahorra dinero al inicio, pero deja demanda sin atender. TSMC es famosa por invertir de forma constante, incluso en las malas épocas, para tener capacidad y tecnología cuando los clientes las necesitan; también por servir a muchos clientes para no depender de uno solo (aunque Apple y NVIDIA pesan mucho). Los resultados varían por los eventos aleatorios." },
  lecciones: [
["12.1", "Fabless, foundry e IDM: tres maneras de hacer chips", 45, true, `
? ¿Por qué NVIDIA, Apple y AMD no tienen fábricas de chips, pero Intel y Samsung sí?
> Definir los modelos fabless, foundry e IDM.
> Explicar las ventajas y riesgos de cada uno.
> Ubicar a las principales empresas en cada modelo.
## Tres modelos de negocio
[[modelos-fab]]
- **IDM** (*Integrated Device Manufacturer*, fabricante integrado): diseña **y** fabrica sus propios chips en sus fábricas. Era el modelo original de la industria. Ejemplos: **Intel**, **Samsung** (en memoria y en parte de su lógica), **Micron**, **SK hynix**, **Texas Instruments**.
- **Fabless** (sin fábrica): diseña chips y los vende, pero **encarga la fabricación** a otra empresa. Ejemplos: **NVIDIA**, **AMD** (desde 2009), **Apple** (en sus chips), **Qualcomm**, **Broadcom**, **MediaTek**.
- **Foundry** (fundición): **fabrica chips para otros**, sin diseñar productos propios que compitan con sus clientes. Ejemplos: **TSMC**, **GlobalFoundries**, **UMC**, **SMIC**; Samsung e Intel también tienen divisiones de fundición.
Alrededor de ellos están las empresas **OSAT** (prueba y encapsulado), las de **EDA** (herramientas de diseño) y las de **propiedad intelectual** (diseños licenciables, como Arm).
## Por qué existe el modelo fabless
Una fábrica de punta cuesta más de 20.000 millones de dólares y se vuelve obsoleta en pocos años si no se renueva. Para que sea rentable, debe funcionar **llena** todo el tiempo. Una empresa que solo fabrica sus propios chips necesita vender muchísimos para llenarla. Una fundición, en cambio, junta la demanda de **cientos de clientes** y reparte el costo. Así, empresas como NVIDIA pueden concentrar su dinero y talento en **diseño y software**, sin el riesgo de una fábrica.
## Ventajas y riesgos
- **Fabless:** menos inversión y más flexibilidad para elegir el mejor fabricante. Pero **depende** de la fundición: si TSMC no tiene capacidad o hay un problema en Taiwán, no hay producto. Y comparte el margen con la fundición.
- **Foundry:** negocio estable con muchos clientes; puede ser muy rentable si es líder tecnológico. Pero necesita inversiones enormes y constantes y debe ganarse la confianza de clientes que compiten entre sí.
- **IDM:** control total del proceso, del diseño a la fábrica, y margen completo. Pero carga todo el riesgo: si su tecnología de fabricación se atrasa, como le pasó a Intel entre 2015 y 2020, todos sus productos se atrasan.
## La «gran división»
En los años ochenta casi todas las empresas eran IDM. El modelo fabless creció en los noventa, cuando nacieron las fundiciones puras. **AMD** vendió sus fábricas en 2009 (formaron **GlobalFoundries**), a raíz de su famosa frase atribuida a su fundador: «los hombres de verdad tienen fábricas», que la realidad económica terminó contradiciendo. Hoy los chips más avanzados del mundo los diseñan empresas fabless y los fabrica, en su mayoría, TSMC.
! Fabless, foundry e IDM | IDM diseña y fabrica (Intel, Samsung, Micron). Fabless diseña y encarga la fabricación (NVIDIA, AMD, Apple, Qualcomm). Foundry fabrica para otros (TSMC, GlobalFoundries, SMIC). El modelo fabless permite concentrarse en diseño y software, a cambio de depender de la fundición.
@ NVIDIA, en nuestra historia, es fabless: diseñó el EX104 de la «RTX Ejemplo», pero necesita la capacidad de TSMC. Si TSMC tiene sus líneas llenas de chips de Apple y de IA, la tarjeta podría retrasarse.
# AMD se separa de sus fábricas | En 2009, AMD separó su negocio de fabricación en una nueva empresa, GlobalFoundries, con inversión de un fondo de Abu Dabi (ATIC, luego Mubadala). AMD se volvió fabless y, años después, trasladó sus chips más avanzados a TSMC, lo que fue clave para su recuperación con Ryzen desde 2017. | Comunicados de AMD y GlobalFoundries (2009); informes anuales de AMD.
% Ejemplos de cada modelo | 2025 | Informes anuales de las empresas
| Modelo | Empresas |
| IDM | Intel, Samsung, Micron, SK hynix, Texas Instruments |
| Fabless | NVIDIA, AMD, Apple (chips), Qualcomm, Broadcom, MediaTek |
| Foundry | TSMC, Samsung Foundry, Intel Foundry, GlobalFoundries, UMC, SMIC |
| OSAT | ASE, Amkor, JCET |
~ «Fabless significa que la empresa es pequeña.» NVIDIA es fabless y una de las empresas más valiosas del mundo.
~ «Una fundición diseña los chips de sus clientes.» Los fabrica según el diseño del cliente.
~ «Ser IDM siempre es mejor porque se controla todo.» También se carga con todo el riesgo y la inversión.
* Clasifica estas empresas como IDM, fabless o foundry: NVIDIA, TSMC, Intel, Qualcomm, Micron, GlobalFoundries, Apple, Samsung. Justifica los casos difíciles. | Fabless: NVIDIA, Qualcomm, Apple (en chips). Foundry: TSMC, GlobalFoundries. IDM: Intel, Micron. Samsung es mixto: IDM en memoria y en sus propios chips, y además tiene una fundición para otros (Samsung Foundry). Intel también abrió Intel Foundry.
Q: ¿Qué modelo sigue NVIDIA? | IDM | Foundry | *Fabless | OSAT | Diseña y encarga la fabricación a TSMC.
Q: ¿Qué es una foundry o fundición? | Una empresa que diseña chips | *Una empresa que fabrica chips para otros | Una tienda de computadoras | Un fabricante de memoria | TSMC es el mayor ejemplo.
VF: AMD fue un IDM hasta 2009, cuando separó sus fábricas en GlobalFoundries. | V | Desde entonces es fabless.
Q: ¿Cuál es el principal riesgo del modelo fabless? | Tener demasiadas fábricas | *Depender de la capacidad y la ubicación de la fundición | No poder diseñar | Pagar menos impuestos | Si la fundición falla, no hay producto.
Q: ¿Por qué una fundición puede hacer rentable una fábrica de 20.000 millones de dólares? | Porque cobra menos | *Porque reúne la demanda de cientos de clientes y mantiene la fábrica llena | Porque no paga electricidad | Porque solo hace un chip | Una fábrica debe estar llena para ser rentable.
= IDM diseña y fabrica; fabless diseña; foundry fabrica para otros.
= Una fábrica de punta cuesta más de 20.000 millones y debe estar llena.
= El modelo fabless permite concentrarse en diseño y software.
= Su riesgo: depender de la fundición.
= AMD se volvió fabless en 2009; hoy TSMC fabrica la mayoría de los chips de punta.
& fabless, foundry, IDM, OSAT, GlobalFoundries, TSMC, propiedad intelectual
`],
["12.2", "Historia de TSMC: Morris Chang (1987)", 40, true, `
? ¿Cómo una empresa fundada en 1987 con una idea que nadie quería se convirtió en la fábrica de chips más importante del mundo?
> Narrar la vida de Morris Chang y la fundación de TSMC.
> Explicar el modelo de «fundición pura» y por qué era novedoso.
> Describir los momentos clave del crecimiento de TSMC.
## Morris Chang
**Morris Chang** nació en 1931 en Ningbo, China. Vivió la guerra y, en 1949, emigró a EE. UU., donde estudió en Harvard, en el MIT y después hizo un doctorado en Stanford. Trabajó 25 años en **Texas Instruments**, donde llegó a dirigir su negocio mundial de semiconductores, y fue pionero en usar la «curva de aprendizaje» para bajar precios y ganar mercado. Al no ser elegido como director general de TI, se fue a una empresa más pequeña y, en 1985, aceptó una invitación del gobierno de **Taiwán** para dirigir el **ITRI** (Instituto de Investigación de Tecnología Industrial).
## La idea
El gobierno taiwanés quería crear una industria de semiconductores, pero Taiwán no tenía empresas capaces de diseñar chips competitivos. Chang propuso algo distinto: una empresa que **solo fabricara chips diseñados por otros**, sin productos propios. Así:
- muchas pequeñas empresas de diseño (en EE. UU. y otros países) podrían tener chips sin construir fábricas;
- las grandes empresas no temerían que la fundición les copiara o compitiera.
A este modelo se le llama **fundición pura** (*pure-play foundry*). En su momento, muchos dudaban: casi todas las empresas tenían sus propias fábricas y no había un mercado claro.
## La fundación
**TSMC** (*Taiwan Semiconductor Manufacturing Company*) se fundó en **1987** con capital del gobierno de Taiwán (a través de su Fondo Nacional de Desarrollo, alrededor del 48 %), de la empresa neerlandesa **Philips** (que aportó tecnología y alrededor del 27,5 %) y de inversionistas privados taiwaneses. Empezó con tecnología varias generaciones por detrás de los líderes.
## El crecimiento
- En los noventa, el auge de las empresas **fabless** (NVIDIA entre ellas, desde 1998) le dio cada vez más clientes. NVIDIA fue uno de sus clientes más importantes.
- En 2009–2010, cuando los nodos avanzados se volvieron carísimos, TSMC **invirtió fuerte** mientras otros dudaban. Chang, que se había retirado como CEO en 2005, volvió en 2009 y aceleró la inversión.
- En 2014 empezó a fabricar los chips **A** de los iPhone; **Apple** se volvió su mayor cliente.
- En la década de 2010, mientras Intel se retrasaba con sus nodos, TSMC tomó el **liderazgo tecnológico** con 7 nm (2018) y 5 nm (2020).
- En 2018 Morris Chang se retiró definitivamente. El liderazgo pasó a **Mark Liu** (presidente) y **C. C. Wei** (CEO); desde 2024, C. C. Wei es presidente y CEO.
## Hoy
TSMC fabrica alrededor de **dos tercios** de todos los chips que se hacen por encargo en el mundo y la gran mayoría de los más avanzados. Es la empresa más valiosa de Asia en la bolsa y una pieza central de la economía y la política de Taiwán (lección 14.1).
! Fundición pura | Modelo de negocio creado por TSMC en 1987: fabricar chips solo para otros, sin diseñar productos propios que compitan con los clientes. Permitió el auge de las empresas fabless, como NVIDIA, Apple y AMD.
@ En nuestra historia, la «RTX Ejemplo» se fabrica en la misma empresa que fabricó la RIVA 128 en 1997: NVIDIA y TSMC han trabajado juntas por más de 25 años.
# Los orígenes de TSMC | TSMC se fundó en 1987 en el Parque Científico de Hsinchu, con Philips como socio técnico y accionista. Morris Chang fue su fundador y presidente; en 2024 C. C. Wei asumió como presidente del consejo y director general, tras el retiro de Mark Liu. | Historia corporativa de TSMC (tsmc.com) y comunicados de 2018 y 2024.
% Hitos de TSMC | 2025 | Historia corporativa de TSMC
| Año | Hito |
| 1987 | Fundación en Hsinchu |
| 1994 | Cotiza en la bolsa de Taiwán (y en Nueva York desde 1997) |
| 2014 | Empieza a fabricar chips A para el iPhone |
| 2018 | Producción de 7 nm; retiro de Morris Chang |
| 2020 | Producción de 5 nm |
| 2022 | Producción de 3 nm |
| 2025 | Producción de 2 nm (N2) |
~ «TSMC diseña los chips de Apple y NVIDIA.» Los fabrica; el diseño es de sus clientes.
~ «TSMC siempre fue líder tecnológica.» Empezó atrasada y tomó el liderazgo en la década de 2010.
~ «TSMC es una empresa del gobierno.» Fue fundada con apoyo del gobierno, pero hoy es una empresa pública con accionistas de todo el mundo.
* Explica en tres frases por qué el modelo de fundición pura de TSMC ayudó a que existiera NVIDIA. | NVIDIA no podía pagar una fábrica de chips en 1993. Gracias a las fundiciones, pudo diseñar chips y encargarlos. Como TSMC no hace productos propios, NVIDIA podía confiarle sus diseños sin temor a que compitiera con ella.
Q: ¿Quién fundó TSMC? | Jensen Huang | *Morris Chang | Gordon Moore | Lisa Su | Morris Chang, en 1987.
Q: ¿Dónde trabajó Morris Chang durante 25 años antes de ir a Taiwán? | Intel | IBM | *Texas Instruments | Apple | Llegó a dirigir su negocio de semiconductores.
VF: Philips fue socio y accionista de TSMC desde su fundación. | V | Aportó tecnología y capital.
Q: ¿Qué es la «fundición pura»? | Una fábrica de acero | *Fabricar chips solo para otros, sin productos propios que compitan con los clientes | Fabricar solo memorias | Diseñar sin fabricar | Fue la idea de Morris Chang.
O: Ordena estos hitos de TSMC. | Fundación de TSMC ; Empieza a fabricar chips para el iPhone ; Producción de 5 nm ; Producción de 2 nm | 1987, 2014, 2020 y 2025.
= Morris Chang trabajó 25 años en Texas Instruments.
= En 1987 fundó TSMC en Taiwán con el gobierno y Philips.
= Creó el modelo de fundición pura, que impulsó a las empresas fabless.
= Tomó el liderazgo tecnológico en la década de 2010.
= Hoy fabrica la mayoría de los chips más avanzados del mundo.
& TSMC, Morris Chang, fundición pura, Hsinchu, ITRI, C. C. Wei
`],
["12.3", "Dentro de una gigafab: costos, tiempos y personal", 45, false, `
? ¿Cuánto cuesta y qué hay dentro de una de las fábricas más avanzadas del mundo?
> Describir cómo es una gigafábrica de TSMC.
> Explicar la economía de una fábrica: inversión, depreciación y utilización.
> Reconocer las necesidades de energía, agua y personal.
## Una ciudad de máquinas
TSMC llama **GigaFab** a sus fábricas más grandes, como la **Fab 18** en Tainan (nodos de 5 y 3 nm) o las de Hsinchu y Taichung. Cada una puede procesar del orden de **100.000 obleas al mes** o más, repartidas en varias fases. Por dentro hay:
- salas limpias del tamaño de varios campos de fútbol, a veces en varios pisos;
- **miles de máquinas**: escáneres EUV y DUV, equipos de depósito, grabado, implantación, CMP, limpieza e inspección;
- kilómetros de **rieles automáticos** en el techo que transportan los FOUP con obleas;
- debajo, pisos enteros de bombas, tuberías, sistemas de gases, químicos y agua ultrapura;
- y sistemas de control que deciden, con inteligencia artificial, qué oblea va a qué máquina en cada momento.
## La inversión
Construir y equipar una fábrica de punta cuesta **más de 20.000 millones de dólares**: el edificio es una parte pequeña; la mayor parte son las **máquinas**. TSMC invierte cada año una cifra enorme en bienes de capital (su *capex*): unos 30.000 millones de dólares en 2024 y alrededor de 40.000 millones en 2025, según sus propias estimaciones.
Esas máquinas se **deprecian** (se contabilizan como gasto) en unos 5 años. Por eso una fábrica debe trabajar casi siempre **al máximo**: la **utilización** (porcentaje de capacidad en uso) es la cifra clave de la rentabilidad. Una fábrica llena gana mucho; una medio vacía pierde.
## Energía y agua
- Una gran fábrica consume tanta electricidad como una ciudad mediana. TSMC usa alrededor del **8–9 % de la electricidad de Taiwán**, y la proporción crece con cada nodo, porque las máquinas EUV consumen mucho.
- También usa enormes cantidades de **agua**. En la sequía de 2021, Taiwán llegó a llevar agua en camiones cisterna a las fábricas. TSMC recicla una gran parte del agua y construye plantas de tratamiento propias.
## Personas
Aunque está muy automatizada, una gigafábrica emplea a **miles** de ingenieros y técnicos que trabajan en turnos 24 horas al día, los 365 días del año. TSMC tiene más de **80.000 empleados** en total. La cultura de trabajo intensa y la disponibilidad de ingenieros bien preparados en Taiwán son parte de su ventaja; uno de los retos de sus fábricas en EE. UU. y Japón ha sido reproducir ese modelo (lección 14.4).
## Tiempos
- Construir y equipar una fábrica nueva: **2 a 4 años**.
- Que un nodo nuevo pase de la primera producción a un rendimiento alto: **meses a un año**.
- Que una oblea recorra la fábrica: unos **3 meses** (lección 10.4).
Por eso la capacidad no puede aumentar rápido cuando hay escasez (Módulo 13).
! Utilización de una fábrica | Porcentaje de la capacidad de una fábrica que se está usando. Como las máquinas cuestan miles de millones y se deprecian en pocos años, la rentabilidad depende de mantener la fábrica casi llena todo el tiempo.
@ Las obleas de la «RTX Ejemplo» entran a una GigaFab de Tainan, compartiendo máquinas con chips de iPhone, procesadores de AMD y aceleradores de IA. El sistema de control decide en qué orden se procesa cada lote.
# La inversión de TSMC | TSMC informó una inversión de capital de unos 29.800 millones de dólares en 2024 y anunció un presupuesto de entre 38.000 y 42.000 millones para 2025. En 2024 sus ingresos fueron de unos 90.000 millones de dólares (2,89 billones de dólares taiwaneses) con un margen bruto de alrededor del 56 %. | TSMC, resultados del cuarto trimestre de 2024 (enero de 2025).
% Una gigafábrica en cifras aproximadas | 2025 | TSMC, informes de sostenibilidad y presentaciones; valores aproximados
| Aspecto | Valor aproximado |
| Costo de una fábrica de punta | más de 20.000 millones de USD |
| Capacidad de una GigaFab | del orden de 100.000 obleas al mes o más |
| Vida contable de las máquinas | unos 5 años |
| Electricidad de Taiwán que usa TSMC | alrededor de 8–9 % |
| Empleados de TSMC | más de 80.000 |
~ «Lo caro de una fábrica es el edificio.» Lo más caro son las máquinas.
~ «Una fábrica puede duplicar su producción en semanas.» Ampliar capacidad toma años.
~ «Las fábricas modernas no necesitan personas.» Están muy automatizadas, pero emplean a miles de ingenieros y técnicos.
* Una fábrica costó 20.000 millones de dólares y sus máquinas se deprecian en 5 años. ¿Cuánto cuesta su depreciación por año y por mes? Si procesa 100.000 obleas al mes, ¿cuánta depreciación «carga» cada oblea? | Por año: 20.000 ÷ 5 = 4.000 millones. Por mes: unos 333 millones. Por oblea: 333 millones ÷ 100.000 ≈ 3.333 dólares solo de depreciación. Si la fábrica estuviera a la mitad, cada oblea cargaría el doble.
N: Una fábrica de 20.000 millones de dólares se deprecia en 5 años. ¿Cuántos miles de millones de dólares se deprecian por año? | 4 | 1 | miles de millones | 20.000 ÷ 5 = 4.000 millones = 4 mil millones.
Q: ¿Qué representa la mayor parte del costo de una fábrica de chips? | El edificio | *Las máquinas | Los uniformes | Los muebles | Escáneres EUV, depósito, grabado, inspección…
VF: TSMC usa alrededor del 8–9 % de la electricidad de Taiwán. | V | Y la proporción crece con cada nodo.
Q: ¿Por qué la utilización es clave en una fábrica? | Porque define el color de los chips | *Porque las máquinas se deprecian igual se usen o no, y solo una fábrica llena es rentable | Porque lo exige la ley | Porque reduce el agua | Una fábrica vacía pierde dinero.
Q: ¿Cuánto tarda en construirse y equiparse una fábrica nueva? | Una semana | Tres meses | *Entre 2 y 4 años | 20 años | Por eso la capacidad no crece rápido.
= Una GigaFab procesa del orden de 100.000 obleas al mes con miles de máquinas.
= Cuesta más de 20.000 millones de dólares, sobre todo por las máquinas.
= La rentabilidad depende de la utilización.
= Consume mucha electricidad y agua, y emplea a miles de personas.
= Construir capacidad nueva toma años.
& GigaFab, utilización, depreciación, capex, agua ultrapura, TSMC, capacidad
`],
["12.4", "Nodos de TSMC: N5, N4, N3, N2 y sus clientes", 40, false, `
? ¿Qué chips famosos se fabrican en cada nodo de TSMC?
> Ordenar los nodos recientes de TSMC y sus variantes.
> Relacionar cada nodo con productos de clientes conocidos.
> Interpretar la proporción de ingresos de TSMC por nodo.
## La escalera de nodos
TSMC lanza un nodo principal cada dos o tres años y, entre medio, **variantes** mejoradas:
- **N7** (2018) y **N6**: AMD Ryzen 3000 y 5000, Radeon RX 6000, Apple A12 y A13, consolas PS5 y Xbox Series (N7).
- **N5** (2020): Apple A14 y M1; AMD Ryzen 7000 (Zen 4).
- **N4 / N4P** y las versiones a la medida **4N** y **4NP** para NVIDIA: H100 y RTX 40 (4N), Blackwell B200 y RTX 50 (4NP).
- **N3** (2022–2023) y variantes **N3E**, **N3P**: Apple A17 Pro, M3, A18, M4; varios chips de Qualcomm y MediaTek; AMD Zen 5c.
- **N2** (producción desde finales de 2025): primer nodo de TSMC con transistores **GAA** (nanohojas). Apple y AMD están entre los primeros clientes.
- **A16** (segunda mitad de 2026): añade alimentación trasera (Super Power Rail), pensado para chips de alto rendimiento como los de centros de datos.
- **A14** (hacia 2028): siguiente generación.
La letra «A» viene de **ángstrom** (0,1 nm): A16 sugiere «1,6 nm». Como vimos en la lección 5.5, son nombres comerciales.
## Quién llega primero
Normalmente **Apple** es el primer gran cliente de cada nodo nuevo: sus chips de celular son pequeños, vende cientos de millones y paga por exclusividad inicial. Luego llegan Qualcomm, MediaTek y AMD. **NVIDIA** suele usar nodos un poco más maduros para sus chips enormes, con versiones a la medida que optimizan rendimiento y consumo (4N, 4NP). Esto cambia: con la presión por rendimiento en IA, NVIDIA planea usar N3 para Rubin.
## Ingresos por nodo
TSMC publica qué porcentaje de sus ingresos por obleas viene de cada nodo. En **2024**, aproximadamente:
- 3 nm: **18 %**
- 5 nm: **34 %**
- 7 nm: **17 %**
- nodos de 16 nm y mayores: el resto.
Es decir, cerca del **70 %** de sus ingresos vino de nodos de 7 nm o menos: los nodos avanzados son su negocio más importante.
## Ingresos por plataforma
TSMC también divide sus ingresos por tipo de cliente: **HPC** (computación de alto rendimiento: CPU, GPU, aceleradores de IA), **smartphones**, IoT, automotriz y otros. En 2024, HPC ya superaba el **50 %** de sus ingresos, por encima de los celulares (alrededor del 35 %), por primera vez de forma clara en un año completo. Es la huella de la IA y de NVIDIA en los números de TSMC (lección 29.4).
! Nodos de TSMC | N7 (2018), N5 (2020), N4/4N/4NP (2022–2025), N3 (2022–2023), N2 con GAA (desde finales de 2025), A16 con alimentación trasera (2026) y A14 (hacia 2028). Apple suele estrenarlos; NVIDIA usa variantes a la medida de nodos maduros para sus chips grandes.
@ La «RTX Ejemplo» se fabrica en una variante de N4, igual que la mayoría de las GPU de NVIDIA de 2022–2025. Comparte nodo con chips de celulares de gama media y procesadores de laptops.
# Ingresos de TSMC por tecnología | En sus resultados de 2024, TSMC informó que las obleas de 3 nm representaron el 18 % de sus ingresos por obleas, las de 5 nm el 34 % y las de 7 nm el 17 %, y que la plataforma HPC aportó el 51 % de sus ingresos netos del año. | TSMC, resultados del cuarto trimestre y del año 2024 (16 de enero de 2025).
% Nodos de TSMC y ejemplos de chips | 2025 | Comunicados de TSMC, Apple, AMD y NVIDIA
| Nodo | Producción en volumen | Ejemplos |
| N7 | 2018 | AMD Ryzen 3000, chips de PS5 y Xbox Series |
| N5 | 2020 | Apple A14, M1; AMD Ryzen 7000 |
| 4N / 4NP | 2022 / 2024 | NVIDIA H100, RTX 40 / B200, RTX 50 |
| N3 | 2022–2023 | Apple A17 Pro, M3, M4 |
| N2 | finales de 2025 | Primeros chips en 2026 |
~ «El nodo 4N de NVIDIA es de 4 nm.» Es una versión a la medida de la familia de 5 nm.
~ «TSMC gana sobre todo con nodos viejos.» Cerca del 70 % de sus ingresos viene de 7 nm o menos.
~ «Los celulares son el mayor negocio de TSMC.» Desde 2024, HPC (que incluye la IA) los superó.
* Con los porcentajes de 2024 (3 nm: 18 %; 5 nm: 34 %; 7 nm: 17 %), calcula qué porcentaje vino de nodos de 7 nm o menos y cuánto de nodos más antiguos. | 18 + 34 + 17 = 69 % de nodos de 7 nm o menos; el 31 % restante vino de nodos de 16 nm y mayores.
N: En 2024, 3 nm aportó el 18 %, 5 nm el 34 % y 7 nm el 17 % de los ingresos por obleas de TSMC. ¿Qué porcentaje sumaron? | 69 | 0 | % | 18 + 34 + 17 = 69 %.
Q: ¿Qué cliente suele estrenar los nodos nuevos de TSMC? | NVIDIA | *Apple | Intel | Tesla | Sus chips pequeños y su volumen lo permiten.
VF: El nodo N2 de TSMC es el primero de la empresa con transistores GAA. | V | Entró en producción a finales de 2025.
Q: ¿Qué nodo usan la H100 y las RTX 40? | N7 | *4N (familia de 5 nm) | N3 | N2 | Es una versión a la medida para NVIDIA.
Q: ¿Qué plataforma superó el 50 % de los ingresos de TSMC en 2024? | Smartphones | Automotriz | *HPC (computación de alto rendimiento) | IoT | Incluye CPU, GPU y aceleradores de IA.
= TSMC lanza nodos y variantes: N7, N5, N4/4N/4NP, N3, N2, A16, A14.
= Apple suele estrenarlos; NVIDIA usa variantes de nodos maduros.
= N2 introduce GAA; A16, la alimentación trasera.
= Cerca del 70 % de los ingresos viene de 7 nm o menos.
= HPC (con la IA) ya supera a los celulares en los ingresos de TSMC.
& nodo, N5, N3, N2, A16, 4N, HPC, ángstrom, TSMC
`],
["12.5", "Empaquetado avanzado: CoWoS, chiplets e interposers", 45, true, `
? Si un chip ya no puede crecer más, ¿se pueden pegar varios para que funcionen como uno solo?
> Explicar qué es el empaquetado avanzado y por qué se volvió clave.
> Describir CoWoS, InFO y SoIC de TSMC.
> Explicar qué son los chiplets y el estándar UCIe.
## El límite del tamaño
Una máquina de litografía solo puede exponer un área máxima de unos **858 mm²** (26 × 33 mm), llamada **límite de retícula**. Ningún chip puede ser más grande que eso en una sola pieza. Además, como vimos, los chips grandes tienen peor rendimiento. Para hacer chips más potentes hay que **unir varias piezas** dentro del encapsulado. A eso se le llama **empaquetado avanzado**.
## CoWoS: chips sobre un interposer
**CoWoS** (*Chip on Wafer on Substrate*) es la tecnología de TSMC que se usa en las GPU de centros de datos:
- Los chips (la GPU y las pilas de memoria HBM) se colocan uno al lado del otro sobre un **interposer**: una pieza de silicio con miles de conexiones finísimas, como una «autopista» entre ellos.
- El interposer se monta sobre el **sustrato** del encapsulado, que se conecta a la placa.
Variantes: **CoWoS-S** (interposer de silicio completo, como en la H100), **CoWoS-R** (interposer orgánico) y **CoWoS-L** (puentes de silicio locales en un interposer orgánico, que permiten encapsulados más grandes; lo usa **Blackwell**, que une dos chips de GPU y ocho pilas de HBM).
[[hbm]]
## La escasez de CoWoS
En 2023, la capacidad de CoWoS se volvió el principal **cuello de botella** para fabricar GPU de IA: TSMC tenía obleas de GPU listas, pero no suficiente capacidad para empaquetarlas con HBM. TSMC duplicó su capacidad de CoWoS en 2024 y volvió a aumentarla fuertemente en 2025; NVIDIA reservó una gran parte (lección 13.5).
## Otras tecnologías de TSMC
- **InFO** (*Integrated Fan-Out*): empaquetado delgado y barato, sin interposer; lo usan los chips A del iPhone desde 2016.
- **SoIC** (*System on Integrated Chips*): apila chips **uno encima de otro** con conexiones directas (unión híbrida), para empaquetado 3D. AMD usa una tecnología de TSMC de este tipo en sus procesadores con 3D V-Cache.
## Chiplets
Un **chiplet** es un chip pequeño diseñado para unirse a otros dentro del mismo encapsulado. Ventajas:
- mejor rendimiento de fabricación (piezas pequeñas);
- usar el **nodo adecuado** para cada parte (el núcleo de cálculo en un nodo avanzado y la entrada/salida en uno más barato);
- reutilizar piezas en varios productos.
AMD fue pionera en chiplets para CPU (Ryzen y EPYC desde 2017–2019) y los usa en sus Instinct MI300. Intel los usa en sus procesadores recientes (los llama *tiles*). NVIDIA une dos chips en la B200. En 2022 se creó el estándar abierto **UCIe** para que chiplets de distintas empresas puedan conectarse.
! Empaquetado avanzado | Técnicas para unir varios chips dentro de un encapsulado, lado a lado sobre un interposer (CoWoS) o apilados (SoIC). Permiten superar el límite de retícula, mejorar el rendimiento de fabricación con chiplets y colocar la memoria HBM junto a la GPU. CoWoS fue el gran cuello de botella de la IA en 2023–2024.
@ La «RTX Ejemplo» usa un encapsulado tradicional (flip-chip sobre sustrato), sin interposer. En cambio, en otra planta de TSMC, las GPU de centros de datos se montan con CoWoS-L junto a sus pilas de HBM.
# La escasez de CoWoS | En 2023, ejecutivos de TSMC indicaron que la capacidad de empaquetado CoWoS no alcanzaba para la demanda de chips de IA y que la duplicarían en 2024. Jensen Huang señaló varias veces en 2023 y 2024 que el suministro de GPU estaba limitado por el empaquetado avanzado y la memoria HBM. | Conferencias de resultados de TSMC (2023–2024) y declaraciones públicas de NVIDIA.
% Tecnologías de empaquetado de TSMC | 2025 | TSMC, sitio de tecnología 3DFabric
| Tecnología | Cómo une los chips | Ejemplo |
| InFO | Sin interposer, delgado | Chips A del iPhone |
| CoWoS-S | Interposer de silicio | NVIDIA H100 |
| CoWoS-L | Puentes de silicio en interposer orgánico | NVIDIA B200 |
| SoIC | Apilamiento 3D con unión híbrida | AMD 3D V-Cache |
~ «El empaquetado es solo poner el chip en una caja.» El empaquetado avanzado es tecnología de punta tan compleja como la fabricación.
~ «Los chiplets son chips de baja calidad.» Son piezas diseñadas para unirse y permiten productos más grandes y eficientes.
~ «Cualquier fábrica puede hacer CoWoS.» Es una tecnología de TSMC y su capacidad fue muy limitada.
* Una GPU necesita 1.600 mm² de silicio de cálculo, pero el límite de retícula es de unos 858 mm². ¿Cuántos chips como mínimo hacen falta? Si cada chip de 800 mm² tiene un rendimiento del 45 %, ¿por qué conviene más hacer dos de 800 que uno imposible de 1.600? | Hacen falta al menos 2 chips de 800 mm². Un chip de 1.600 mm² no se puede exponer, y aunque se pudiera, su rendimiento sería bajísimo (con el modelo de Poisson, del orden de la mitad del rendimiento al cuadrado). Dos chips de 800 mm² se fabrican y prueban por separado, y solo se unen los buenos.
Q: ¿Qué es CoWoS? | Un tipo de memoria | *Una tecnología de TSMC para unir chips y HBM sobre un interposer | Un nodo de 2 nm | Un videojuego | Chip on Wafer on Substrate.
Q: ¿Cuál es el límite de retícula aproximado de una máquina de litografía? | 100 mm² | *858 mm² | 5.000 mm² | No tiene límite | Unos 26 × 33 mm.
VF: En 2023 la capacidad de empaquetado CoWoS fue uno de los principales cuellos de botella para fabricar GPU de IA. | V | TSMC la duplicó en 2024.
Q: ¿Qué ventaja tienen los chiplets? | Son más grandes | *Mejor rendimiento de fabricación y usar el nodo adecuado para cada parte | No necesitan memoria | Funcionan sin energía | Además permiten reutilizar piezas.
Q: ¿Qué estándar abierto permite conectar chiplets de distintas empresas? | PCIe | HDMI | *UCIe | USB | Universal Chiplet Interconnect Express (2022).
= Ningún chip puede superar el límite de retícula (unos 858 mm²).
= El empaquetado avanzado une varios chips en un encapsulado.
= CoWoS coloca GPU y HBM sobre un interposer; Blackwell usa CoWoS-L.
= SoIC apila chips en 3D; InFO es delgado y barato.
= Los chiplets mejoran el rendimiento y la flexibilidad; UCIe es su estándar.
& empaquetado avanzado, CoWoS, interposer, chiplet, límite de retícula, SoIC, InFO, UCIe
`],
["12.6", "Prueba, corte y encapsulado (empresas OSAT: ASE, Amkor)", 40, false, `
? Cuando una oblea sale de la fábrica, ¿ya hay chips listos para usar?
> Describir las etapas finales: prueba de oblea, corte, encapsulado y prueba final.
> Explicar qué son las empresas OSAT y quiénes son las principales.
> Reconocer la importancia geográfica de esta etapa.
## El «back-end» de la industria
La fabricación de la oblea es el **front-end** de la industria. Lo que sigue se llama **back-end** (no confundir con el BEOL de la lección 10.4): convertir la oblea en chips terminados y probados. Sus etapas:
- **Prueba de oblea** (*wafer sort*): se prueba cada chip con agujas antes de cortar (lección 10.5).
- **Adelgazamiento**: se lija la parte trasera de la oblea para hacerla más delgada.
- **Corte** (*dicing*): se separan los chips con sierras de diamante o láser.
- **Encapsulado**: el chip se monta en su sustrato, se conectan sus contactos (flip-chip con *bumps*, o con hilos de oro o cobre en chips sencillos), se protege con una tapa o resina y se le ponen las bolas de soldadura.
- **Prueba final**: el chip encapsulado se prueba de nuevo, a distintas temperaturas y velocidades, y se clasifica (binning).
- **Marcado y empaque**: se graba su identificación y se coloca en bandejas o carretes para enviarlo.
## Las empresas OSAT
Muchas de estas tareas las hacen empresas especializadas llamadas **OSAT** (*Outsourced Semiconductor Assembly and Test*, ensamblaje y prueba subcontratados). Las principales:
- **ASE Technology** (Taiwán), la más grande del mundo; incluye a **SPIL**, que adquirió.
- **Amkor Technology** (EE. UU., con la mayoría de sus plantas en Asia), que construye una gran planta en Arizona para encapsular chips de Apple y NVIDIA fabricados por TSMC allí.
- **JCET** (China), **Tongfu** y **Huatian** (China).
- **PTI** (Taiwán).
Para chips con empaquetado avanzado (CoWoS), TSMC hace gran parte del trabajo ella misma, aunque ha subcontratado algunas etapas a OSAT para aumentar capacidad.
## Dónde ocurre
El back-end está muy concentrado en **Asia**: Taiwán, China, Malasia, Vietnam, Filipinas, Tailandia y Singapur. **Malasia**, por ejemplo, es uno de los grandes centros mundiales de encapsulado y prueba, con una tradición de más de 50 años (Intel tiene allí plantas desde 1972). Es una etapa con más mano de obra que la fabricación de obleas y menos inversión por planta, por eso se ubicó donde los costos eran menores. Hoy EE. UU., Europa, India y México buscan atraer parte de esta industria.
## ¿Por qué importa?
Sin encapsulado no hay chip. Durante la escasez de 2021, cierres por la pandemia en plantas de prueba de Malasia retrasaron la producción de autos en todo el mundo. Y en la IA, la etapa de empaquetado avanzado se volvió tan importante como la propia fabricación.
! OSAT | Empresas que hacen el ensamblaje y la prueba de chips por encargo (ASE, Amkor, JCET). Reciben la oblea fabricada, la prueban, la cortan, encapsulan los chips, los vuelven a probar y los clasifican. Esta etapa está concentrada en Asia, con Malasia y Taiwán como grandes centros.
@ Los chips EX104 de la «RTX Ejemplo» se prueban y cortan en Taiwán, se encapsulan en una planta de ASE y pasan una prueba final en la que se clasifican: los mejores van a la versión «OC» de alta frecuencia.
# Amkor en Arizona | En 2023 Amkor anunció una planta de empaquetado y prueba avanzada en Peoria, Arizona, con Apple como primer gran cliente, para encapsular chips fabricados por TSMC en su fábrica de Arizona. En 2024 recibió hasta 407 millones de dólares de la ley CHIPS, y en 2025 se informó que también encapsularía chips de NVIDIA. | Comunicados de Amkor y del Departamento de Comercio de EE. UU. (2023–2025).
% Etapas del back-end | 2025 | Descripción general de la industria (SIA)
| Etapa | Qué se hace |
| Prueba de oblea | Se prueba cada chip con agujas |
| Corte | Se separan los chips |
| Encapsulado | Se monta y protege cada chip |
| Prueba final y clasificación | Se prueba a distintas condiciones y se clasifica |
| Marcado y envío | Se identifica y se empaca |
~ «Al salir de la fábrica, la oblea ya es un chip listo.» Faltan prueba, corte, encapsulado y prueba final.
~ «El encapsulado es un proceso sencillo y barato.» El encapsulado avanzado es complejo y fue un cuello de botella.
~ «Todo el back-end se hace en Taiwán.» Malasia, China, Vietnam, Filipinas y otros países son muy importantes.
* Ordena las etapas del back-end y explica por qué se prueban los chips dos veces (antes y después de encapsular). | Prueba de oblea → adelgazamiento → corte → encapsulado → prueba final → marcado y envío. Se prueban antes para no gastar en encapsular chips defectuosos, y después porque el encapsulado puede introducir fallas y porque hay pruebas que solo se pueden hacer con el chip completo (velocidad, temperatura).
O: Ordena las etapas del back-end. | Prueba de oblea ; Corte ; Encapsulado ; Prueba final ; Envío | De la oblea al chip listo.
Q: ¿Qué significa OSAT? | Una marca de GPU | *Ensamblaje y prueba de semiconductores subcontratados | Un tipo de memoria | Un nodo de fabricación | Outsourced Semiconductor Assembly and Test.
VF: ASE Technology, de Taiwán, es la mayor empresa OSAT del mundo. | V | Incluye a SPIL.
Q: ¿Qué país del sudeste asiático es un gran centro mundial de encapsulado y prueba desde hace más de 50 años? | Japón | *Malasia | Australia | Mongolia | Intel tiene plantas allí desde 1972.
Q: ¿Por qué el back-end se ubicó en países con costos menores? | Porque no necesita electricidad | *Porque usa más mano de obra y menos inversión por planta que la fabricación de obleas | Porque es ilegal en EE. UU. | Porque es muy simple | Hoy otros países buscan atraerlo.
= Tras la fab vienen prueba de oblea, corte, encapsulado, prueba final y envío.
= Las empresas OSAT (ASE, Amkor, JCET) hacen este trabajo por encargo.
= TSMC hace gran parte del empaquetado avanzado.
= El back-end está concentrado en Asia, con Malasia y Taiwán como centros.
= Un problema en esta etapa puede frenar a toda la industria.
& OSAT, ASE, Amkor, encapsulado, prueba final, corte, back-end, Malasia
`],
["12.7", "Competidores: Samsung Foundry, Intel Foundry, SMIC, GlobalFoundries, Rapidus", 40, false, `
? Si TSMC es tan importante, ¿por qué no hay otra empresa que haga lo mismo?
> Describir a los principales competidores de TSMC y su situación.
> Explicar por qué es tan difícil alcanzar a TSMC.
> Analizar el papel de los gobiernos en estas empresas.
## El mercado
Según firmas de análisis como TrendForce, TSMC tuvo alrededor del **60–70 %** de los ingresos mundiales de fundición en 2024–2025, y una proporción mucho mayor en los nodos más avanzados. Sus competidores:
## Samsung Foundry (Corea del Sur)
La división de fundición de **Samsung** fue la primera en producir transistores **GAA** (3 nm, 2022). Fabricó chips para NVIDIA (las RTX 30 en 8 nm), Qualcomm, Google (Tensor) y otros. Pero ha sufrido problemas de **rendimiento** en sus nodos más avanzados y perdió clientes ante TSMC. En 2025 anunció un gran contrato con **Tesla** para fabricar sus futuros chips de IA en su planta de Taylor (Texas). Tiene alrededor del 8–12 % del mercado.
## Intel Foundry (EE. UU.)
**Intel**, tradicionalmente un IDM, lanzó en 2021 su estrategia **IDM 2.0**: fabricar también para otros. Apuesta por su nodo **18A** (2025), con transistores RibbonFET y alimentación trasera PowerVia, y por **14A**, con High-NA EUV. Ha conseguido algunos clientes (como Microsoft para ciertos chips) y apoyo enorme del gobierno de EE. UU., pero sufre pérdidas grandes y aún debe demostrar que puede atraer volumen de clientes externos (lección 28.5).
## SMIC (China)
**SMIC** (Semiconductor Manufacturing International Corporation), fundada en 2000 en Shanghái, es la mayor fundición de China. Sin acceso a máquinas EUV por los controles de exportación, produjo chips de clase **7 nm** con DUV y multipatrón para Huawei (lección 11.2). Recibe fuerte apoyo estatal y crece sobre todo en nodos maduros (28 nm y más), donde China invierte muchísimo.
## GlobalFoundries (EE. UU.)
Nacida en 2009 de las fábricas de AMD, **GlobalFoundries** decidió en **2018 abandonar la carrera de los nodos de punta** (no hizo 7 nm) y concentrarse en nodos especializados: chips de radiofrecuencia, de autos, de potencia y de bajo consumo. Tiene fábricas en EE. UU., Alemania (Dresde) y Singapur. Es un ejemplo de que no todas las fundiciones compiten en lo más avanzado.
## UMC (Taiwán)
**UMC**, otra fundición taiwanesa, también se retiró de la carrera de punta (2018) y se especializa en nodos maduros.
## Rapidus (Japón)
**Rapidus** se fundó en 2022 con apoyo del gobierno japonés y de grandes empresas (Toyota, Sony, NTT, Denso…), en colaboración con **IBM**, para fabricar chips de **2 nm** en Hokkaido. Abrió su línea piloto en 2025 y apunta a producción en volumen hacia 2027. Es un intento de Japón por volver a la vanguardia.
## ¿Por qué es tan difícil alcanzar a TSMC?
- **Escala:** TSMC invierte más de 30.000 millones de dólares al año; pocos pueden igualarlo.
- **Aprendizaje:** cada nodo se apoya en la experiencia del anterior y en el volumen de producción, que acelera la mejora del rendimiento.
- **Ecosistema:** herramientas de diseño, bibliotecas y socios preparados para sus procesos.
- **Confianza:** décadas sin competir con sus clientes.
! Competencia en fundición | TSMC tiene alrededor del 60–70 % del mercado de fundición. Samsung Foundry e Intel Foundry compiten en lo más avanzado con dificultades; SMIC crece en China con apoyo estatal; GlobalFoundries y UMC se especializan en nodos maduros; Rapidus intenta llevar a Japón a 2 nm.
@ En nuestra historia, NVIDIA evaluó fabricar una versión de la «RTX Ejemplo» en Samsung para tener un segundo proveedor, como hizo con las RTX 30. Al final eligió TSMC por rendimiento y consumo, pero mantiene conversaciones con Intel Foundry para el futuro.
# Las fundiciones en 2025 | Según TrendForce, en el segundo trimestre de 2025 TSMC tuvo alrededor del 70 % de los ingresos de las diez mayores fundiciones del mundo, seguida por Samsung Foundry (alrededor del 7 %), SMIC (alrededor del 5 %), UMC y GlobalFoundries. Las cifras cambian cada trimestre. | TrendForce, clasificación trimestral de fundiciones (2025).
% Competidores de TSMC | 2025 | Informes de las empresas y TrendForce; cifras aproximadas
| Empresa | País | Fortaleza | Reto |
| Samsung Foundry | Corea del Sur | Primera en GAA | Rendimiento y clientes |
| Intel Foundry | EE. UU. | 18A con PowerVia; apoyo estatal | Pérdidas y clientes externos |
| SMIC | China | Apoyo estatal, nodos maduros | Sin acceso a EUV |
| GlobalFoundries | EE. UU. | Nodos especializados | No compite en punta |
| Rapidus | Japón | 2 nm con IBM | Empieza desde cero |
~ «Con suficiente dinero cualquiera alcanza a TSMC.» También hacen falta décadas de aprendizaje, ecosistema y confianza.
~ «GlobalFoundries fracasó.» Eligió especializarse en nodos maduros, un negocio distinto.
~ «Los chips chinos no pueden ser avanzados.» SMIC llegó a 7 nm sin EUV, aunque con mayor costo.
* Elige uno de los competidores de TSMC y escribe un párrafo con su situación: fortaleza, reto principal y qué tendría que pasar para que gane mercado. | Ejemplo con Intel Foundry: fortaleza: nodo 18A con alimentación trasera y fábricas en EE. UU. con apoyo del gobierno. Reto: pérdidas, rendimiento y convencer a clientes externos. Tendría que demostrar buen rendimiento en 18A y 14A y conseguir varios clientes grandes que confíen en que no competirá con ellos.
Q: ¿Aproximadamente qué parte del mercado mundial de fundición tenía TSMC en 2024–2025? | 10 % | 30 % | *60–70 % | 100 % | Y mucho más en los nodos avanzados.
Q: ¿Qué fundición fue la primera en producir transistores GAA? | TSMC | Intel | *Samsung Foundry | SMIC | En 3 nm, en 2022.
VF: GlobalFoundries decidió en 2018 dejar de competir en los nodos de punta. | V | Se especializó en nodos maduros.
Q: ¿Qué empresa japonesa busca fabricar chips de 2 nm con ayuda de IBM? | Sony | *Rapidus | Toshiba | Kioxia | Abrió su línea piloto en 2025.
Q: ¿Por qué SMIC no puede comprar máquinas EUV? | Porque son muy caras | *Por los controles de exportación de los Países Bajos y EE. UU. | Porque no las necesita | Porque ASML no las fabrica | China no tiene acceso a la EUV.
= TSMC tiene alrededor del 60–70 % de la fundición mundial.
= Samsung e Intel compiten en punta con problemas de rendimiento y clientes.
= SMIC crece en China con apoyo estatal y sin EUV.
= GlobalFoundries y UMC se especializan en nodos maduros; Rapidus apuesta por 2 nm.
= Alcanzar a TSMC exige escala, aprendizaje, ecosistema y confianza.
& Samsung Foundry, Intel Foundry, SMIC, GlobalFoundries, UMC, Rapidus, cuota de mercado, IDM 2.0
`]
  ],
  extra: ``
});
