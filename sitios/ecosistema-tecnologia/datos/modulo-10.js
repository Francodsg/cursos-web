registrarModulo({
  id: 10, nivel: 3, quizMin: 25,
  titulo: "De la arena a la oblea",
  desc: "Antes de imprimir un circuito hay que conseguir el material más puro que fabrica la humanidad. Recorremos el camino del cuarzo al lingote de silicio, el corte de las obleas, las salas limpias, las etapas de fabricación y por qué no todos los chips salen buenos.",
  objetivos: ["Describir cómo se obtiene silicio ultrapuro y cómo se hace un lingote.", "Explicar cómo se cortan y pulen las obleas.", "Justificar la necesidad de salas limpias.", "Ordenar las etapas de fabricación de un chip.", "Calcular el rendimiento de una oblea y explicar el binning."],
  actividad: { min: 40, titulo: "Calculadora de chips por oblea y rendimiento", herramienta: "oblea",
    texto: "Con la herramienta «Chips por oblea y rendimiento», compara tres chips: uno pequeño de 100 mm² (como un chip de celular), uno mediano de 380 mm² (como el EX104 de la «RTX Ejemplo») y uno enorme de 750 mm² (como el GB202). Usa una densidad de defectos de 0,1 por cm² y una oblea de 17.000 USD.",
    pasos: ["Anota chips brutos, rendimiento, chips buenos y costo por chip bueno de cada uno.", "Repite con 0,3 defectos por cm² (un nodo nuevo).", "¿Cuántas veces más caro es el chip grande que el pequeño por mm²?", "Explica por qué NVIDIA vende chips con SM desactivados."],
    solucion: "Con 0,1 defectos/cm²: 100 mm² → 640 brutos, 90 % de rendimiento, unos 579 buenos, unos 29 USD cada uno. 380 mm² → unos 151 brutos, 68 %, unos 103 buenos, unos 165 USD. 750 mm² → unos 69 brutos, 47 %, unos 32 buenos, unos 530 USD. Con 0,3: 100 mm² → 74 %, ~474 buenos (~36 USD); 380 mm² → 32 %, ~48 buenos (~354 USD); 750 mm² → 11 %, ~7 buenos (~2.430 USD). Por mm², el chip grande sale unas 2,4 veces más caro con 0,1 y unas 9 veces con 0,3. Desactivar SM permite vender chips con un defecto en un SM en lugar de tirarlos, lo que sube mucho el rendimiento útil." },
  lecciones: [
["10.1", "Silicio: de la arena al lingote (método Czochralski)", 40, true, `
? Si el silicio sale de la arena, ¿por qué no cualquier playa sirve para hacer chips?
> Describir cómo se purifica el silicio hasta el grado electrónico.
> Explicar el método Czochralski para hacer lingotes monocristalinos.
> Reconocer los países y empresas clave en esta etapa.
## El segundo elemento más abundante
El **silicio** es el segundo elemento más abundante de la corteza terrestre, después del oxígeno. Está en la arena y en las rocas, casi siempre como **dióxido de silicio** (SiO₂), es decir, cuarzo. Pero para hacer chips no sirve cualquier arena: se usa **cuarzo de alta pureza**, de yacimientos especiales, porque cuantas menos impurezas tenga el material de partida, más fácil (y barato) es purificarlo.
## Paso 1: silicio metalúrgico
El cuarzo se mezcla con carbón y se calienta en hornos de arco eléctrico a unos 2.000 °C. El carbono le arranca el oxígeno y queda **silicio de grado metalúrgico**, con una pureza de alrededor del 98–99 %. Gran parte de ese silicio se usa en aleaciones de aluminio y en la industria química. Para electrónica, todavía tiene demasiadas impurezas.
## Paso 2: polisilicio ultrapuro
El silicio metalúrgico se convierte en un gas (triclorosilano) que se destila muchas veces para quitarle impurezas, y luego se vuelve a depositar como silicio sólido sobre varillas calientes. Es el **proceso Siemens**. El resultado es **polisilicio de grado electrónico**, con una pureza de **99,9999999 %** o más («nueve nueves» u «once nueves» en los mejores casos): menos de un átomo extraño por cada mil millones. Es uno de los materiales más puros que fabrica la humanidad. Grandes productores son Wacker (Alemania), Hemlock (EE. UU.), Tokuyama (Japón) y varias empresas chinas, que dominan el polisilicio para paneles solares.
## Paso 3: el lingote monocristalino
Para que los transistores funcionen igual en todo el chip, el silicio debe ser un **monocristal**: todos sus átomos alineados en una sola red perfecta. Se usa el **método Czochralski**, inventado por el químico polaco Jan Czochralski en 1916:
- El polisilicio se funde en un **crisol de cuarzo** a unos 1.420 °C, en atmósfera de argón.
- Se le añade la cantidad justa de **dopante** (boro o fósforo) para darle sus propiedades eléctricas.
- Una pequeña **semilla** de cristal se mete en el silicio fundido y se va **subiendo muy despacio mientras gira**. El silicio se solidifica pegado a la semilla, copiando su orden atómico.
- Al cabo de varios días se obtiene un **lingote** cilíndrico de unos 300 mm de diámetro y hasta 2 metros de largo, que puede pesar varios cientos de kilos.
## Un detalle crucial: el crisol
Los crisoles de cuarzo donde se funde el silicio deben ser extremadamente puros, porque cualquier impureza pasaría al lingote. Una parte importante del cuarzo de altísima pureza para crisoles proviene de **Spruce Pine**, un pequeño pueblo de Carolina del Norte (EE. UU.). Cuando el huracán Helene inundó la zona en septiembre de 2024, la industria se preocupó por el suministro, lo que mostró lo concentrada que está incluso esta etapa.
! Método Czochralski | Técnica para fabricar lingotes de silicio monocristalino: se funde polisilicio ultrapuro, se introduce una semilla de cristal y se va subiendo lentamente mientras gira, para que el silicio se solidifique con todos sus átomos alineados.
@ La «RTX Ejemplo» empieza aquí: el cuarzo de una mina, convertido en polisilicio en Alemania o Japón, fundido en un crisol hecho con cuarzo de Carolina del Norte, se vuelve un lingote de 300 mm en una fábrica japonesa.
# Spruce Pine y el huracán Helene | A finales de septiembre de 2024, el huracán Helene provocó inundaciones en Spruce Pine (Carolina del Norte), donde las empresas Sibelco y The Quartz Corp extraen cuarzo de altísima pureza usado en crisoles para fabricar silicio. Las operaciones se detuvieron varias semanas; las empresas informaron después que retomaban la producción. | Comunicados de Sibelco y The Quartz Corp (septiembre–octubre de 2024).
% Del cuarzo al lingote | 2025 | Descripción general de la industria del silicio
| Etapa | Producto | Pureza aproximada |
| Horno de arco | Silicio metalúrgico | 98–99 % |
| Proceso Siemens | Polisilicio de grado electrónico | 99,9999999 % o más |
| Método Czochralski | Lingote monocristalino dopado | Ultrapuro, con dopante controlado |
~ «Los chips se hacen con arena de playa.» Se usa cuarzo de alta pureza de yacimientos seleccionados.
~ «El silicio de los chips es igual al de los paneles solares.» Los chips necesitan una pureza y una calidad cristalina mayores.
~ «El lingote se hace en minutos.» Crecer un lingote tarda días.
* Si el polisilicio tiene una impureza por cada mil millones de átomos, y un chip tiene unos 10²¹ átomos de silicio, ¿cuántos átomos extraños hay aproximadamente? Explica por qué aun así funciona. | 10²¹ ÷ 10⁹ = 10¹² átomos extraños (un billón). Funciona porque están repartidos y casi nunca coinciden con las zonas críticas de un transistor; además, el dopaje intencional usa cantidades mucho mayores (del orden de 1 por cada millón o más en ciertas zonas), así que esas impurezas mínimas apenas influyen.
O: Ordena los pasos para obtener un lingote de silicio. | Extraer cuarzo de alta pureza ; Producir silicio metalúrgico en un horno de arco ; Purificar con el proceso Siemens ; Fundir y crecer el lingote con el método Czochralski | Del mineral al monocristal.
Q: ¿Qué pureza aproximada tiene el polisilicio de grado electrónico? | 50 % | 98 % | *99,9999999 % o más | 75 % | Menos de un átomo extraño por cada mil millones.
VF: En el método Czochralski se sube lentamente una semilla de cristal mientras gira dentro del silicio fundido. | V | Así se forma el monocristal.
Q: ¿Por qué el silicio de un chip debe ser monocristalino? | Por estética | *Para que los transistores funcionen igual en todo el chip, con los átomos alineados | Para que pese menos | Para que sea más barato | Un cristal perfecto da propiedades eléctricas uniformes.
Q: ¿Qué pueblo de EE. UU. es una fuente clave de cuarzo de altísima pureza para crisoles? | Silicon Valley | *Spruce Pine | Phoenix | Boise | Está en Carolina del Norte.
= El silicio se obtiene del cuarzo de alta pureza.
= Se purifica hasta 99,9999999 % o más con el proceso Siemens.
= El método Czochralski crece lingotes monocristalinos de 300 mm.
= El lingote se dopa con boro o fósforo para darle propiedades eléctricas.
= Incluso esta etapa depende de pocos lugares, como Spruce Pine.
& silicio, cuarzo, polisilicio, método Czochralski, lingote, monocristal, dopaje, crisol
`],
["10.2", "Obleas de 300 mm: corte, pulido y pureza", 35, false, `
? ¿Por qué las obleas son redondas, si los chips son cuadrados?
> Describir cómo se convierte un lingote en obleas.
> Explicar por qué se usan obleas de 300 mm y no más grandes.
> Identificar a los principales fabricantes de obleas.
## Del lingote al disco
El lingote es redondo porque crece girando. Para hacer obleas:
- Se **rectifica** el lingote para que tenga un diámetro exacto y se marca su orientación cristalina con una pequeña muesca.
- Se **corta** en rebanadas con **sierras de hilo**: alambres finísimos recubiertos de diamante que cortan cientos de obleas a la vez. Una oblea de 300 mm mide unas **775 micras** de grosor (menos de un milímetro). En el corte se pierde una parte del silicio como polvo.
- Se **pulen** por etapas (lapeado, ataque químico y **pulido químico-mecánico**) hasta que la superficie queda plana a escala casi atómica: si una oblea tuviera el tamaño de un país, sus irregularidades serían como pequeñas lomas.
- Se limpian, se inspeccionan con láseres y, a veces, se les añade una capa delgada de silicio crecida encima (**capa epitaxial**) con propiedades muy controladas.
## ¿Por qué 300 mm?
Las obleas han crecido con los años: 100, 150, 200 y, desde alrededor de 2001, **300 mm** (12 pulgadas). Una oblea más grande tiene más superficie para chips: una de 300 mm tiene 2,25 veces el área de una de 200 mm, y las máquinas procesan una oblea completa en tiempos parecidos, así que el costo por chip baja. Hubo un esfuerzo para pasar a **450 mm**, pero se abandonó hacia 2017: habría exigido rediseñar todas las máquinas de la industria, con un costo enorme, y los fabricantes de equipos no veían suficientes compradores. Hoy los chips avanzados usan 300 mm; muchos chips sencillos (de autos, sensores) siguen usando 200 mm.
## Bordes perdidos
Como la oblea es redonda y los chips son rectangulares, los chips del **borde** salen incompletos y se pierden. Cuanto más grande es cada chip, mayor es la proporción desperdiciada (lección 10.5). Por eso se habla de **chips brutos por oblea**.
## Quién fabrica las obleas
El mercado de obleas está muy concentrado: **Shin-Etsu Chemical** y **SUMCO** (ambas de Japón) producen juntas más de la mitad de las obleas de silicio del mundo; les siguen **GlobalWafers** (Taiwán), **Siltronic** (Alemania) y **SK Siltron** (Corea del Sur). Las fábricas de chips compran obleas «vírgenes» a estas empresas y luego construyen los circuitos encima.
! Oblea | Disco delgado de silicio monocristalino (hoy de 300 mm y unas 775 micras de grosor), cortado de un lingote y pulido hasta quedar casi perfectamente plano, sobre el que se fabrican a la vez decenas o cientos de chips.
@ Las obleas de la «RTX Ejemplo» salen de una fábrica de SUMCO en Japón, viajan en cajas selladas a Taiwán y entran a la fábrica de TSMC. Cada oblea servirá para unos 150 chips EX104… antes de descontar los defectuosos.
# El fin del proyecto de 450 mm | El consorcio G450C, con Intel, TSMC, Samsung, IBM y GlobalFoundries, trabajó desde 2011 en obleas de 450 mm en Nueva York. Hacia 2016–2017 el proyecto se detuvo: los fabricantes de equipos y de chips no encontraron un caso económico suficiente para la transición. | Reportes de SUNY Polytechnic Institute y prensa especializada (2016–2017).
% Diámetros de oblea | 2025 | Descripción general de la industria
| Diámetro | Área aproximada | Uso hoy |
| 150 mm (6 pulgadas) | 177 cm² | Chips de potencia, sensores, carburo de silicio |
| 200 mm (8 pulgadas) | 314 cm² | Chips maduros, autos, analógicos |
| 300 mm (12 pulgadas) | 707 cm² | Chips avanzados (CPU, GPU, memoria) |
~ «Las obleas se fabrican cuadradas y luego se redondean.» Son redondas porque el lingote crece girando.
~ «Una oblea más grande siempre es mejor.» Lo es en costo por chip, pero cambiar de tamaño exige renovar todas las máquinas.
~ «Las fábricas de chips hacen sus propias obleas.» Las compran a empresas especializadas.
* Calcula el área de una oblea de 200 mm y una de 300 mm (π × radio²). ¿Cuántas veces más área tiene la de 300 mm? | 200 mm: π × 100² ≈ 31.416 mm². 300 mm: π × 150² ≈ 70.686 mm². 70.686 ÷ 31.416 = 2,25 veces más área.
Q: ¿De qué diámetro son las obleas que se usan para chips avanzados? | 100 mm | 200 mm | *300 mm | 450 mm | Desde alrededor de 2001.
Q: ¿Con qué se cortan los lingotes en obleas? | Con láser de luz visible | *Con sierras de hilo recubiertas de diamante | Con cuchillos de acero | Con agua a presión solamente | Cortan cientos de obleas a la vez.
VF: El proyecto de obleas de 450 mm se abandonó porque exigía rediseñar todas las máquinas de la industria. | V | Se detuvo hacia 2016–2017.
N: ¿Cuántas veces más área tiene una oblea de 300 mm que una de 200 mm? | 2,25 | 1 | veces | (300 ÷ 200)² = 1,5² = 2,25.
Q: ¿Qué país alberga a Shin-Etsu y SUMCO, los mayores fabricantes de obleas? | Taiwán | Corea del Sur | *Japón | Alemania | Juntas producen más de la mitad.
= El lingote se rectifica, se corta con sierras de hilo y se pule.
= Una oblea de 300 mm mide unas 775 micras de grosor.
= Las obleas de 300 mm abaratan cada chip; las de 450 mm se abandonaron.
= Los chips del borde se pierden por la forma redonda.
= Shin-Etsu y SUMCO (Japón) dominan la producción de obleas.
& oblea, pulido químico-mecánico, capa epitaxial, sierra de hilo, chips brutos por oblea, SUMCO, Shin-Etsu
`],
["10.3", "Salas limpias: por qué una mota destruye un chip", 35, false, `
? Si una partícula de polvo es invisible a simple vista, ¿por qué puede arruinar un chip?
> Explicar por qué los chips se fabrican en salas limpias.
> Describir cómo funciona una sala limpia y cómo se protege a las obleas.
> Conocer las clasificaciones de limpieza ISO.
## El tamaño del enemigo
Las estructuras de un chip moderno miden unas pocas decenas de nanómetros. Una partícula de polvo típica mide unas 1.000–10.000 nm; una bacteria, unos 1.000 nm; el humo de un cigarro, unos 100–500 nm. Si una partícula cae sobre la oblea durante la litografía o el grabado, puede **tapar o puentear** decenas de transistores o pistas, y el chip falla. Por eso las fábricas de chips son los lugares más limpios del planeta.
## La sala limpia
Una **sala limpia** (*cleanroom*) controla el aire de forma obsesiva:
- El aire entra por el techo a través de **filtros HEPA o ULPA**, que retienen más del 99,999 % de las partículas de cierto tamaño, y baja en flujo laminar (como una lluvia constante y suave) hasta rejillas en el piso, arrastrando cualquier partícula hacia abajo.
- La presión es un poco mayor que en el exterior, para que el aire sucio no entre al abrir puertas.
- La temperatura y la humedad se mantienen constantes (por ejemplo, 21 °C), porque los cambios dilatan los materiales y afectan la litografía. Algunas zonas usan luz amarilla, porque la luz blanca afectaría a la fotorresina.
- El piso de la fábrica está montado sobre bases especiales para evitar vibraciones.
## Las personas, la mayor fuente de suciedad
Una persona suelta millones de partículas por minuto (piel, cabello, fibras de ropa). Por eso los trabajadores usan **trajes completos** (apodados «trajes de conejo»), guantes, botas, cubrebocas y gafas, y pasan por duchas de aire antes de entrar. No se permite maquillaje, papel normal ni lápices.
## Las obleas viajan en cápsulas
En las fábricas modernas, las obleas casi nunca están expuestas al aire de la sala. Viajan en contenedores sellados llamados **FOUP** (*front-opening unified pod*), con 25 obleas cada uno, que se mueven por **rieles en el techo** con un sistema automático (AMHS). Las máquinas abren el FOUP en un ambiente aún más limpio, procesan la oblea y la devuelven. Así, la sala puede ser un poco menos estricta y el ambiente ultralimpio queda solo dentro de las máquinas.
## Química ultrapura
No basta con el aire: el **agua**, los **gases** y los **químicos** también deben ser ultrapuros. Una fábrica usa millones de litros de **agua ultrapura** al día para enjuagar las obleas, tan pura que ni siquiera conduce bien la electricidad. Muchas fábricas reciclan gran parte del agua que usan.
! Sala limpia | Ambiente de fabricación donde se controlan las partículas, la temperatura, la humedad y las vibraciones. El aire se filtra y fluye de arriba abajo, el personal usa trajes completos y las obleas viajan en contenedores sellados (FOUP).
@ Las obleas de la «RTX Ejemplo» pasarán unos tres meses dentro de FOUP sellados, viajando por los rieles del techo de una fábrica de TSMC, entrando y saliendo de cientos de máquinas.
# La norma ISO 14644-1 | La norma internacional ISO 14644-1 clasifica la limpieza del aire de ISO 1 (la más limpia) a ISO 9. En una sala ISO 1 puede haber como máximo 10 partículas de 0,1 micras o más por metro cúbico; en el aire de una ciudad hay del orden de decenas de millones de partículas de 0,5 micras por metro cúbico. Las zonas críticas de las fábricas de chips están entre las clases ISO 1 y 5, y el interior de las máquinas puede ser aún más limpio. | ISO 14644-1:2015.
% Tamaños para comparar | 2025 | Valores típicos aproximados
| Objeto | Tamaño aproximado |
| Cabello humano | 70.000–100.000 nm |
| Partícula de polvo | 1.000–10.000 nm |
| Bacteria | 1.000 nm |
| Virus de la gripe | 100 nm |
| Estructuras de un chip de «3 nm» | 20–50 nm |
~ «Basta con una habitación muy limpia para hacer chips.» Hace falta control de partículas, temperatura, humedad, vibraciones y químicos ultrapuros.
~ «Los trajes son para proteger a los trabajadores.» Sobre todo protegen a las obleas de las personas.
~ «Una mota de polvo solo afecta a un transistor.» Puede arruinar decenas o miles de estructuras y todo el chip.
* Una partícula de 5.000 nm cae sobre un chip con pistas de metal de 25 nm de ancho. ¿Cuántas pistas podría cubrir a lo ancho, si están separadas por 25 nm de espacio? | Cada pista más su espacio ocupa unos 50 nm. 5.000 ÷ 50 = 100 pistas cubiertas a lo ancho. Basta una para arruinar un circuito.
Q: ¿Por qué el aire de una sala limpia fluye de arriba abajo? | Para que haga frío | *Para arrastrar las partículas hacia el piso, lejos de las obleas | Para que se vea bonito | Para ahorrar energía | Es un flujo laminar desde filtros en el techo.
Q: ¿Qué es un FOUP? | Un tipo de chip | *Un contenedor sellado que transporta obleas dentro de la fábrica | Un traje de trabajo | Un filtro de aire | Lleva 25 obleas y viaja por rieles en el techo.
VF: Las personas son una de las mayores fuentes de partículas en una sala limpia. | V | Por eso usan trajes completos.
Q: ¿Qué clase ISO es la más limpia? | ISO 9 | ISO 5 | *ISO 1 | ISO 100 | Cuanto menor el número, más limpia.
Q: ¿Por qué algunas zonas usan luz amarilla? | Para ahorrar | *Porque la luz blanca afectaría a la fotorresina | Para que los trabajadores vean mejor | Por tradición | La fotorresina es sensible a ciertas longitudes de onda.
= Las estructuras de un chip son mucho más pequeñas que una mota de polvo.
= Las salas limpias filtran el aire y controlan temperatura, humedad y vibraciones.
= El personal usa trajes completos; las personas son la mayor fuente de partículas.
= Las obleas viajan en FOUP sellados por rieles automáticos.
= El agua y los químicos también deben ser ultrapuros.
& sala limpia, filtro HEPA, FOUP, ISO 14644, agua ultrapura, flujo laminar, partícula
`],
["10.4", "Etapas de fabricación: depósito, grabado, dopaje y pulido (CMP)", 50, true, `
? ¿Cómo se construyen miles de millones de transistores y kilómetros de cables sobre un disco de silicio?
> Describir los procesos básicos de fabricación: depósito, litografía, grabado, dopaje y pulido.
> Distinguir el front-end (transistores) del back-end (interconexiones).
> Estimar cuántos pasos y cuánto tiempo toma fabricar una oblea.
## Construir por capas
Un chip se fabrica como un edificio de muchos pisos, capa por capa. Para cada capa se repite un ciclo parecido: **depositar** un material, **dibujar** el patrón con **litografía**, **grabar** lo que sobra, **modificar** el material (dopar, oxidar, calentar), **pulir** y **limpiar**. Un chip avanzado necesita **más de mil pasos** y entre 60 y más de 80 «capas de máscara», y una oblea tarda unos **3 meses** (de 12 a 16 semanas o más) en completarse.
## Los procesos básicos
- **Depósito.** Se añade una capa delgadísima de material sobre la oblea. Hay varias técnicas: **CVD** (depósito químico de vapor: gases que reaccionan sobre la superficie), **PVD** (depósito físico: «bombardeo» de átomos de metal) y **ALD** (depósito de capas atómicas: una capa de átomos a la vez, para películas ultradelgadas y uniformes). También se **oxida** el silicio calentándolo con oxígeno.
- **Litografía.** Se cubre con fotorresina, se expone con luz a través de una máscara y se revela, dejando el dibujo del circuito (Módulo 11).
- **Grabado** (*etch*). Se elimina el material donde no lo protege la resina. El **grabado seco** usa plasma (gas ionizado) que ataca en línea recta y permite paredes verticales; el **grabado húmedo** usa líquidos químicos.
- **Dopaje.** La **implantación iónica** dispara iones de boro, fósforo o arsénico contra el silicio a gran velocidad para cambiar sus propiedades eléctricas en zonas precisas. Luego un **recocido** (calentamiento rápido) repara el cristal y activa los dopantes.
- **Pulido químico-mecánico (CMP).** Una almohadilla giratoria con un líquido abrasivo deja la superficie perfectamente plana, para que la siguiente capa se pueda dibujar con precisión.
- **Limpieza e inspección.** Entre pasos se limpia la oblea y se mide con microscopios electrónicos y sistemas ópticos (metrología) para detectar errores a tiempo.
## Front-end y back-end de la línea
- **FEOL** (*front end of line*): construye los **transistores** en el silicio: zonas dopadas, compuertas, aislamientos. Es la parte más delicada.
- **BEOL** (*back end of line*): construye las **interconexiones**: más de 15 capas de pistas de **cobre** separadas por aislantes, unidas por pequeños pozos verticales (vías). Se usa la técnica **damasquinado**: se graban zanjas en el aislante, se rellenan de cobre y se pule el sobrante con CMP. En total, un chip grande tiene **kilómetros** de cables microscópicos.
## Las máquinas y sus fabricantes
Cada proceso usa máquinas distintas y carísimas:
- **Depósito y grabado:** Applied Materials, Lam Research (EE. UU.) y Tokyo Electron (Japón).
- **Litografía:** ASML (Países Bajos).
- **Inspección y metrología:** KLA (EE. UU.), Hitachi High-Tech (Japón).
- **Implantación:** Applied Materials, Axcelis.
- **CMP:** Applied Materials, Ebara.
Estas empresas, junto con ASML, forman el núcleo de la industria de **equipos para semiconductores**, que vendió más de 100 mil millones de dólares al año en 2024.
! Ciclo de fabricación por capas | Cada capa del chip se construye repitiendo depósito, litografía, grabado, dopaje, pulido (CMP) e inspección. Primero se hacen los transistores (FEOL) y luego más de 15 capas de interconexiones de cobre (BEOL). Una oblea avanzada pasa por más de mil pasos durante unos 3 meses.
@ Las obleas de la «RTX Ejemplo» empiezan su viaje dentro de TSMC: primero se forman sus transistores FinFET (FEOL) y luego, durante semanas, se apilan las capas de cobre que conectan los 45 mil millones de transistores.
# El ritmo de una fábrica | TSMC informa su capacidad en «obleas de 12 pulgadas equivalentes» y opera sus fábricas las 24 horas, todos los días del año. Los fabricantes indican tiempos de ciclo de varios meses para nodos avanzados, que aumentan con el número de capas de máscara. | Informes anuales de TSMC y presentaciones a inversionistas (2023–2025).
% Procesos y fabricantes de equipos | 2025 | Informes anuales de las empresas
| Proceso | Fabricantes principales |
| Litografía | ASML |
| Depósito (CVD, PVD, ALD) | Applied Materials, Lam Research, Tokyo Electron |
| Grabado | Lam Research, Tokyo Electron, Applied Materials |
| Inspección y metrología | KLA, Hitachi High-Tech |
| Pulido (CMP) | Applied Materials, Ebara |
~ «Un chip se imprime de una sola vez.» Se construye en más de mil pasos y decenas de capas.
~ «Los cables de un chip son de oro.» Las interconexiones internas son de cobre (y a veces cobalto o rutenio en las más finas).
~ «Solo ASML importa en las máquinas.» Depósito, grabado e inspección son igual de esenciales.
* Ordena las etapas para formar una capa de pistas de cobre con damasquinado: pulir con CMP, depositar aislante, rellenar con cobre, grabar zanjas, litografía. | Depositar aislante → litografía (dibujar las zanjas) → grabar zanjas → rellenar con cobre → pulir con CMP el cobre sobrante.
O: Ordena el ciclo básico para crear una capa del chip. | Depositar material ; Litografía ; Grabado ; Pulido CMP | Se repite para cada capa.
Q: ¿Qué hace el grabado seco con plasma? | Añade metal | *Elimina material donde no lo protege la resina, con paredes verticales | Pule la oblea | Corta la oblea | Usa gas ionizado.
VF: El FEOL construye los transistores y el BEOL construye las interconexiones de cobre. | V | Front end y back end de la línea.
Q: ¿Qué técnica deposita capas de un átomo de espesor a la vez? | PVD | *ALD | CMP | Implantación iónica | Atomic Layer Deposition.
Q: ¿Cuánto tarda aproximadamente una oblea avanzada en completarse? | Un día | Una semana | *Unos 3 meses | Dos años | Más de mil pasos.
= Los chips se construyen capa por capa.
= Cada capa: depósito, litografía, grabado, dopaje, pulido e inspección.
= FEOL forma los transistores; BEOL, más de 15 capas de cobre.
= Una oblea avanzada pasa más de mil pasos y unos 3 meses.
= Applied Materials, Lam, Tokyo Electron, KLA y ASML fabrican las máquinas.
& depósito, CVD, ALD, grabado, plasma, implantación iónica, CMP, FEOL, BEOL, damasquinado, Applied Materials, Lam Research
`],
["10.5", "Rendimiento (yield), defectos y clasificación (binning)", 45, true, `
? Si una oblea produce 70 chips gigantes, ¿cuántos crees que funcionan perfectamente?
> Calcular el rendimiento de una oblea con el modelo de defectos.
> Explicar por qué los chips grandes son mucho más caros.
> Describir el binning y su uso en productos reales.
## Pruebas en la oblea
Al terminar la fabricación, cada chip de la oblea se prueba **antes de cortarla**: unas agujas microscópicas (una «tarjeta de sondas») tocan sus contactos y se ejecutan pruebas eléctricas. Se marca cuáles funcionan, cuáles tienen fallas parciales y cuáles no sirven. Esta prueba se llama *wafer sort*.
## Rendimiento (yield)
El **rendimiento** (*yield*) es el porcentaje de chips que funcionan. Depende de la **densidad de defectos** (D): cuántos defectos aleatorios hay por centímetro cuadrado, y del **área** del chip (A). Un modelo sencillo (de Poisson) dice:
- **Rendimiento ≈ e^(−D × A)**, con A en cm².
Ejemplos con D = 0,1 defectos/cm²:
- Chip de 1 cm² (100 mm²): e^(−0,1) ≈ **90 %**.
- Chip de 3,8 cm²: e^(−0,38) ≈ **68 %**.
- Chip de 7,5 cm² (como el GB202): e^(−0,75) ≈ **47 %**.
Cuanto más grande es el chip, más probable es que le caiga al menos un defecto. Un nodo nuevo, con más defectos (por ejemplo, D = 0,3), castiga mucho más a los chips grandes. Por eso Apple (chips pequeños) estrena nodos antes que NVIDIA (chips enormes), como vimos en la lección 5.5.
## El costo se dispara con el tamaño
Hay dos efectos que se suman: un chip grande ocupa más área (caben menos por oblea, y además se pierden más en el borde) y tiene peor rendimiento. Resultado: el **costo por chip bueno** crece mucho más rápido que el área. Con una oblea de unos 17.000 dólares, un chip de 100 mm² puede costar unos 30 dólares, y uno de 750 mm², más de 500 (calcúlalo con la herramienta «Chips por oblea»).
## Binning: aprovechar los imperfectos
Un defecto suele afectar solo a una parte del chip (un SM, un bloque de caché). En lugar de tirar el chip, se **desactiva esa parte** y se vende como un modelo menor. Además, los chips perfectos varían: unos alcanzan frecuencias más altas con menos voltaje que otros. La **clasificación** o **binning** agrupa los chips según cuántas unidades funcionan y a qué frecuencia y voltaje. Ejemplos:
- La RTX 5090 usa el GB202 con 170 de 192 SM activos. Los chips completos (o casi) pueden ir a tarjetas profesionales más caras.
- Un mismo chip puede venderse como modelo «Ti» (más unidades activas) o normal.
- En CPU, AMD e Intel venden el mismo diseño con distintos números de núcleos.
Los procesos de binning convierten un rendimiento «perfecto» bajo en un rendimiento **útil** mucho más alto, y son clave para la rentabilidad.
## El rendimiento es un secreto
Las fundiciones casi nunca publican sus cifras exactas de rendimiento: son información muy valiosa para negociar precios y para competir. Lo que se sabe suele venir de filtraciones, estimaciones de analistas o declaraciones generales («el rendimiento del nodo N2 está en línea con lo esperado»).
! Rendimiento y binning | El rendimiento es el porcentaje de chips buenos por oblea; con el modelo de Poisson, ≈ e^(−densidad de defectos × área). Los chips grandes rinden mucho peor. El binning desactiva las partes defectuosas y clasifica los chips por unidades activas y frecuencia para venderlos como distintos modelos.
@ De cada oblea de chips EX104 (380 mm²) salen unos 151 chips brutos. Con un nodo maduro, unos 100 funcionan completos; muchos de los demás tienen un SM dañado y se venderán como una versión más barata, la «RTX Ejemplo SE».
# El GB202 y sus versiones | NVIDIA usa el chip GB202 en la GeForce RTX 5090 (170 SM activos de 192) y en la tarjeta profesional RTX PRO 6000 Blackwell (188 SM activos), lo que muestra cómo un mismo diseño se aprovecha en productos de distintos precios según cuántas unidades funcionan. | Especificaciones de NVIDIA (2025).
% Rendimiento según el área (D = 0,1 y D = 0,3 defectos por cm²) | Cálculo propio | Modelo de Poisson: e^(−D × A)
| Área del chip | Rendimiento con D = 0,1 | Rendimiento con D = 0,3 |
| 100 mm² | 90 % | 74 % |
| 380 mm² | 68 % | 32 % |
| 750 mm² | 47 % | 11 % |
~ «Un chip con unidades desactivadas es de mala calidad.» Funciona perfectamente con las unidades activas; es una práctica normal.
~ «El rendimiento depende solo de la fábrica.» También depende del diseño y del tamaño del chip.
~ «Todos los chips de una oblea salen iguales.» Varían en defectos, frecuencia y voltaje; por eso se clasifican.
* Calcula el rendimiento de un chip de 500 mm² con D = 0,1 y con D = 0,2 (usa e^(−D × A) con A = 5 cm²; e^(−0,5) ≈ 0,61 y e^(−1) ≈ 0,37). ¿Qué tanto empeora al duplicar los defectos? | Con D = 0,1: e^(−0,5) ≈ 61 %. Con D = 0,2: e^(−1) ≈ 37 %. Duplicar los defectos bajó el rendimiento de 61 % a 37 %: casi un 40 % menos de chips buenos.
N: Con el modelo e^(−D × A), ¿qué rendimiento (en %) tiene un chip de 1 cm² con D = 0,1? (e^(−0,1) ≈ 0,905) | 90,5 | 2 | % | e^(−0,1) ≈ 0,905 → 90,5 %.
Q: ¿Por qué los chips grandes tienen peor rendimiento? | Porque se calientan más | *Porque es más probable que les caiga al menos un defecto | Porque usan otro silicio | Porque los prueban menos | La probabilidad de defecto crece con el área.
VF: El binning permite vender chips con alguna parte defectuosa desactivando esa parte. | V | Se venden como modelos menores.
Q: ¿Qué es la prueba «wafer sort»? | Cortar la oblea | *Probar eléctricamente cada chip antes de cortar la oblea | Pintar los chips | Ordenar las obleas por color | Agujas microscópicas tocan cada chip.
Q: ¿Por qué Apple suele estrenar los nodos nuevos antes que NVIDIA? | Porque paga menos | *Porque sus chips pequeños sufren menos por la alta densidad de defectos de un nodo nuevo | Porque fabrica sus chips | Porque NVIDIA no usa TSMC | El rendimiento castiga a los chips grandes.
= Cada chip se prueba en la oblea antes de cortarla.
= Rendimiento ≈ e^(−D × A): los chips grandes rinden peor.
= El costo por chip bueno crece más rápido que el área.
= El binning aprovecha chips con defectos y clasifica por frecuencia.
= Las cifras de rendimiento son secretos comerciales.
& rendimiento, yield, densidad de defectos, binning, wafer sort, modelo de Poisson, costo por chip
`]
  ],
  extra: `
Q: ¿Qué es el silicio de grado metalúrgico? | El silicio de los chips terminados | *Silicio de alrededor de 98–99 % de pureza obtenido en hornos de arco | Un tipo de oblea | Un gas | Necesita mucha más purificación para electrónica.
VF: Las fábricas de chips usan agua ultrapura para enjuagar las obleas. | V | Usan millones de litros al día y reciclan gran parte.
Q: ¿Qué empresa estadounidense es líder en equipos de inspección y metrología? | Lam Research | *KLA | ASML | Shin-Etsu | KLA detecta defectos durante la fabricación.
N: Una oblea tiene 150 chips brutos y un rendimiento del 60 %. ¿Cuántos chips buenos salen? | 90 | 0 | chips | 150 × 0,6 = 90.
O: Ordena del más grande al más pequeño. | Cabello humano ; Partícula de polvo ; Virus de la gripe ; Estructuras de un chip moderno | De 70.000 nm a decenas de nanómetros.
`
});
