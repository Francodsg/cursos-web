registrarModulo({
  id: 28, nivel: 7, quizMin: 25,
  titulo: "AMD e Intel",
  desc: "Las dos grandes empresas de procesadores x86 son también rivales de NVIDIA en GPU y en IA. Conocemos la historia y el regreso de AMD, la historia, el modelo y la crisis de Intel, y comparamos a las tres empresas de chips más conocidas del mundo.",
  objetivos: ["Narrar la historia de AMD y su recuperación bajo Lisa Su.", "Describir los segmentos de AMD y su relación con TSMC.", "Narrar la historia de Intel y su papel en la PC.", "Explicar el modelo IDM 2.0, Intel Foundry y la crisis de Intel.", "Comparar a NVIDIA, AMD e Intel con datos."],
  actividad: { min: 45, titulo: "Fichas de AMD e Intel",
    texto: "Llena la ficha de empresa (lección 27.4) para AMD y para Intel. Después escribe una comparación de 8 líneas entre las dos, con al menos cuatro datos fechados.",
    pasos: ["Ficha de AMD.", "Ficha de Intel.", "Compara modelo de negocio (fabless frente a IDM).", "Compara ingresos y rentabilidad de 2024.", "Compara su relación con NVIDIA y con TSMC."],
    solucion: "AMD (2024): ingresos de 25.800 millones de USD; Data Center 12.600, Client 7.100, Gaming 2.600, Embedded 3.600; fabless (fabrica en TSMC); CEO Lisa Su desde 2014; compite con NVIDIA en GPU (Radeon, Instinct) y con Intel en CPU. Intel (2024): ingresos de 53.100 millones y pérdida neta de unos 18.800 millones; IDM con Intel Foundry; CEO Lip-Bu Tan desde 2025; compite con AMD en CPU y con NVIDIA en IA; en 2025 recibió inversión de NVIDIA (5.000 millones) y del gobierno de EE. UU. Comparación: AMD creció con TSMC y chiplets mientras Intel sufrió retrasos en sus fábricas; AMD ganó cuota en servidores; Intel apuesta por recuperar el liderazgo de fabricación con 18A y 14A." },
  lecciones: [
["28.1", "AMD: historia, Lisa Su y el regreso con Ryzen", 40, true, `
? ¿Cómo una empresa al borde de la quiebra en 2014 llegó a valer cientos de miles de millones de dólares?
> Narrar la historia de AMD desde 1969.
> Explicar la recuperación de AMD bajo Lisa Su.
> Describir el papel de la arquitectura Zen.
## Los orígenes
**AMD** (Advanced Micro Devices) se fundó en **1969** en California por **Jerry Sanders** y otros ingenieros que salían de Fairchild Semiconductor, igual que los fundadores de Intel. En 1982, IBM exigió que hubiera un **segundo proveedor** de los procesadores de su PC, y AMD obtuvo una licencia para fabricar chips compatibles con los de Intel (arquitectura **x86**). Desde entonces, AMD e Intel son las dos grandes empresas de procesadores x86, con largas disputas legales y un acuerdo de licencias cruzadas.
## Momentos clave
- **2003:** AMD lanzó el **Athlon 64** y **Opteron**, con la extensión de 64 bits de x86 (**AMD64**), que Intel terminó adoptando. Fue su mejor época frente a Intel.
- **2006:** compró **ATI** (lección 3.5), endeudándose mucho.
- **2009:** separó sus fábricas en **GlobalFoundries** y se volvió fabless.
- **2011–2016:** su arquitectura Bulldozer no compitió bien; perdió cuota y dinero. En 2014–2015 su acción llegó a valer menos de 2 dólares y muchos temían su quiebra.
## Lisa Su
**Lisa Su**, ingeniera nacida en Taiwán en 1969, doctora del MIT, que había trabajado en IBM y Freescale, se convirtió en **directora general de AMD en octubre de 2014**. Su estrategia:
- Concentrarse en **productos de alto rendimiento** (CPU y GPU para PC, servidores y consolas).
- Apostar por una arquitectura nueva, **Zen**, diseñada por un equipo con el ingeniero Jim Keller entre otros.
- Usar **chiplets** (lección 12.5) para fabricar procesadores grandes y baratos.
- Mudar su fabricación avanzada a **TSMC**, que para entonces superaba a Intel.
- Mantener los contratos de **consolas** (PlayStation y Xbox) como ingreso estable.
## Ryzen y EPYC
En **2017** llegaron **Ryzen** (para PC) y **EPYC** (para servidores), basados en Zen. Ofrecían más núcleos a mejor precio que Intel. Con cada generación (Zen 2, 3, 4, 5) AMD ganó cuota, sobre todo en **servidores**, donde pasó de casi nada a una parte importante del mercado de ingresos. En 2022, la capitalización de AMD superó por primera vez a la de Intel.
## Hoy
AMD compite en tres frentes: CPU (contra Intel y, en servidores, contra CPU Arm), GPU para juegos (contra NVIDIA e Intel) y aceleradores de IA (contra NVIDIA, lección 25.4). Lisa Su es considerada una de las directoras generales más exitosas de la industria.
! El regreso de AMD | AMD (1969) es la otra gran empresa de procesadores x86. Tras años de pérdidas, Lisa Su (CEO desde 2014) apostó por la arquitectura Zen, los chiplets y la fabricación en TSMC; Ryzen y EPYC (2017) le permitieron recuperar cuota, sobre todo en servidores.
@ La GPU de la consola de un amigo de Ana y la CPU de su PC son de AMD; su tarjeta, la «RTX Ejemplo», de NVIDIA. Las tres se fabrican en TSMC.
# Lisa Su, CEO de AMD | AMD anunció el 8 de octubre de 2014 que Lisa Su sería su presidenta y directora general. Cuando asumió, la capitalización de AMD rondaba los 2.000–3.000 millones de dólares; diez años después superaba los 200.000 millones. | Comunicado de AMD (octubre de 2014) y datos de mercado.
% Hitos de AMD | 2025 | Historia corporativa de AMD
| Año | Hito |
| 1969 | Fundación |
| 1982 | Licencia x86 como segundo proveedor de IBM |
| 2003 | Athlon 64 y AMD64 |
| 2006 | Compra de ATI |
| 2009 | Se vuelve fabless (GlobalFoundries) |
| 2014 | Lisa Su, CEO |
| 2017 | Ryzen y EPYC (Zen) |
| 2022 | Compra de Xilinx |
~ «AMD solo hace tarjetas gráficas.» Su mayor negocio son las CPU y los productos para centros de datos.
~ «AMD siempre estuvo detrás de Intel.» Lo superó en varias épocas, como 2003 y desde 2017 en muchos productos.
~ «Las CPU de AMD e Intel no son compatibles con los mismos programas.» Ambas usan la arquitectura x86.
* Escribe una línea de tiempo de AMD con 6 momentos y marca con una flecha hacia arriba o hacia abajo cómo le fue en cada uno. | 1982 ↑ (licencia x86); 2003 ↑ (Athlon 64); 2006 ↓ (deuda por ATI); 2011–2015 ↓ (Bulldozer, pérdidas); 2014 ↑ (llega Lisa Su); 2017 ↑ (Ryzen y EPYC); 2022 ↑ (Xilinx, supera a Intel en capitalización).
Q: ¿Quién es CEO de AMD desde 2014? | Jensen Huang | *Lisa Su | Pat Gelsinger | Jerry Sanders | Ingeniera doctorada en el MIT.
Q: ¿Qué arquitectura de CPU lanzó AMD en 2017 con Ryzen y EPYC? | Bulldozer | *Zen | Pascal | Core | Diseñada para recuperar el liderazgo.
VF: AMD desarrolló la extensión de 64 bits de x86 que Intel terminó adoptando. | V | AMD64, en 2003.
Q: ¿Por qué AMD obtuvo una licencia x86 en 1982? | Porque compró Intel | *Porque IBM exigió un segundo proveedor de los procesadores de su PC | Porque inventó x86 | Por una demanda | Desde entonces compite con Intel.
Q: ¿Qué hizo AMD con su fabricación en 2009? | La amplió | *La separó en GlobalFoundries y se volvió fabless | La vendió a TSMC | La llevó a China | Hoy fabrica en TSMC.
= AMD se fundó en 1969 y obtuvo licencia x86 en 1982.
= Tuvo su mejor época en 2003 y su peor crisis hacia 2014.
= Lisa Su (CEO desde 2014) apostó por Zen, chiplets y TSMC.
= Ryzen y EPYC (2017) recuperaron cuota, sobre todo en servidores.
= Hoy compite en CPU, GPU para juegos y aceleradores de IA.
& AMD, Lisa Su, x86, Zen, Ryzen, EPYC, chiplet, AMD64
`],
["28.2", "AMD: segmentos, Xilinx y los chips de consolas", 40, false, `
? ¿De dónde salen los ingresos de AMD y qué tienen que ver una PlayStation y un satélite?
> Interpretar los segmentos de ingresos de AMD.
> Explicar la compra de Xilinx y qué aporta.
> Describir el negocio de chips a la medida para consolas.
## Los segmentos (2024)
AMD informó ingresos de unos **25.800 millones de dólares** en 2024, divididos en:
- **Data Center** (unos 12.600 millones): CPU EPYC para servidores y GPU **Instinct** para IA. Se duplicó en 2024 y es su mayor segmento.
- **Client** (unos 7.100 millones): CPU Ryzen para PC y laptops.
- **Gaming** (unos 2.600 millones): GPU Radeon y chips a la medida para **consolas**. Bajó en 2024 porque las consolas estaban en el final de su ciclo.
- **Embedded** (unos 3.600 millones): chips para industria, autos, telecomunicaciones, aeroespacial, sobre todo de la antigua Xilinx.
## Xilinx
En **febrero de 2022** AMD completó la compra de **Xilinx**, el mayor fabricante de **FPGA**, por unos **49.000 millones de dólares** en acciones. Un **FPGA** es un chip **reprogramable**: su circuito se puede reconfigurar después de fabricado, lo que lo hace ideal para prototipos, redes, telecomunicaciones, equipos médicos, satélites y autos. Xilinx aportó el segmento Embedded, ingenieros y tecnología de **adaptación** y de IA (motores de IA que AMD integró en sus procesadores para PC).
## Otras compras
- **Pensando** (2022): procesadores de datos y redes para centros de datos.
- **ZT Systems** (2025, unos 4.900 millones): diseño de sistemas y racks de IA; AMD vendió después la parte de fabricación y se quedó con los equipos de diseño, para competir con los racks de NVIDIA.
- Varias empresas de software de IA.
## Chips a la medida (semicustom)
AMD diseña chips **a la medida** para clientes que los venden con su marca:
- **PlayStation 4 y 5** (Sony) y **Xbox One y Series** (Microsoft).
- **Steam Deck** (Valve) y otras consolas portátiles.
- Chips para **Tesla** (sistema de entretenimiento de algunos autos) y para empresas de servidores.
Es un negocio estable pero cíclico (sube al lanzar una consola y baja hacia el final de su vida), con márgenes menores que los productos propios.
## Margen y rentabilidad
El margen bruto de AMD rondó el **49 %** (GAAP) en 2024, con una utilidad neta de unos **1.600 millones**, reducida por la amortización contable de la compra de Xilinx. En cifras ajustadas su rentabilidad es mayor.
! Segmentos de AMD | En 2024, AMD tuvo ingresos de unos 25.800 millones de dólares: Data Center (EPYC e Instinct) unos 12.600, Client (Ryzen) 7.100, Gaming (Radeon y consolas) 2.600 y Embedded (sobre todo Xilinx) 3.600. Compró Xilinx (2022, FPGA) y ZT Systems (2025, racks), y diseña los chips de PlayStation y Xbox.
@ La amiga de Ana que juega en PS5 usa un chip de AMD; el satélite de comunicaciones que transmite la final del torneo que ven juntas quizá lleva un FPGA de Xilinx (AMD); y Ana juega con su «RTX Ejemplo» de NVIDIA.
# La compra de Xilinx | AMD completó el 14 de febrero de 2022 la compra de Xilinx en una operación con acciones valorada en unos 49.000 millones de dólares, anunciada en octubre de 2020, tras recibir las aprobaciones regulatorias, incluida la de China. | Comunicado de AMD (14 de febrero de 2022).
% Ingresos de AMD por segmento | 2024 | AMD, informe anual 10-K de 2024 (millones de USD, aproximado)
| Segmento | Ingresos |
| Data Center | 12.579 |
| Client | 7.054 |
| Gaming | 2.595 |
| Embedded | 3.557 |
| Total | 25.785 |
~ «AMD gana sobre todo con juegos.» Su mayor segmento es Data Center.
~ «Un FPGA es una GPU.» Es un chip reprogramable para muchos usos.
~ «Sony diseña sola el chip de la PS5.» Lo diseña AMD a la medida para Sony.
* Calcula qué porcentaje de los ingresos de AMD en 2024 vino de cada segmento y compáralo con NVIDIA (88 % Data Center). ¿Qué empresa está más diversificada? | Data Center: 12.579 ÷ 25.785 ≈ 49 %; Client ≈ 27 %; Gaming ≈ 10 %; Embedded ≈ 14 %. AMD está más diversificada que NVIDIA, cuyos ingresos dependen en un 88 % de Data Center.
N: Si Data Center de AMD fue 12.579 de 25.785 millones, ¿qué porcentaje representa? (redondea a entero) | 49 | 2 | % | 12.579 ÷ 25.785 × 100 ≈ 49 %.
Q: ¿Qué es un FPGA? | Un tipo de memoria | *Un chip cuyo circuito se puede reprogramar después de fabricado | Una consola | Un monitor | Xilinx era el mayor fabricante.
VF: AMD diseña los chips de PlayStation 5 y Xbox Series. | V | Son chips a la medida (semicustom).
Q: ¿Cuál fue el mayor segmento de AMD en 2024? | Gaming | Client | *Data Center | Embedded | EPYC e Instinct.
Q: ¿Para qué compró AMD ZT Systems en 2025? | Para hacer consolas | *Para diseñar sistemas y racks de IA y competir con NVIDIA | Para fabricar memoria | Para vender celulares | Se quedó con los equipos de diseño.
= AMD tuvo ingresos de unos 25.800 millones en 2024.
= Data Center (49 %) es su mayor segmento; también Client, Gaming y Embedded.
= Compró Xilinx (FPGA), Pensando y ZT Systems.
= Diseña chips a la medida para consolas.
= Está más diversificada que NVIDIA.
& AMD, segmento, Xilinx, FPGA, semicustom, EPYC, Instinct, ZT Systems
`],
["28.3", "AMD: una empresa fabless que depende de TSMC", 35, false, `
? ¿Qué gana y qué arriesga AMD al no tener fábricas propias?
> Explicar la relación de AMD con TSMC.
> Describir cómo los chiplets ayudan a AMD.
> Analizar los riesgos compartidos con NVIDIA.
## De IDM a fabless
Como vimos en la lección 12.1, AMD fue durante 40 años un fabricante integrado, hasta que en 2009 separó sus fábricas en GlobalFoundries. Al principio, AMD siguió fabricando sus chips con GlobalFoundries, pero cuando esta abandonó los nodos de punta (2018), AMD trasladó sus productos más avanzados a **TSMC**. Desde Zen 2 (2019), sus CPU y GPU de alto rendimiento se fabrican principalmente en TSMC (7 nm, 5 nm, 4 nm, 3 nm y, para Zen 6, 2 nm).
## La ventaja de TSMC
Coincidió con el momento en que Intel se atrasaba en sus propias fábricas (lección 28.6). Así, AMD pudo usar nodos **más avanzados** que su rival, lo que le dio ventajas de eficiencia y densidad. Una parte del éxito de AMD desde 2017 se explica por la combinación de **buen diseño** propio y **la mejor fábrica del mundo**.
## Chiplets: hacer más con menos
AMD fue pionera en **chiplets** para procesadores:
- Los **núcleos** de cálculo (CCD) se fabrican en el nodo más avanzado, en piezas pequeñas con buen rendimiento.
- La **entrada y salida** (memoria, PCIe), que no se beneficia tanto de nodos nuevos, se fabrica en un nodo más barato.
- Se unen en el encapsulado.
Así, AMD arma un procesador de 16, 64 o 128 núcleos combinando las mismas piezas. Las GPU Instinct MI300 combinan chiplets de GPU, de CPU y memoria HBM apilados con empaquetado avanzado de TSMC.
## Los riesgos compartidos
Al ser fabless en TSMC, AMD comparte con NVIDIA los mismos riesgos:
- dependencia de **Taiwán** (lección 14.1);
- competencia por la **capacidad** de los nodos más nuevos y de **CoWoS** (lección 13.5), donde NVIDIA, como mayor cliente, tiene ventaja de volumen;
- **precios** de las obleas que suben con cada nodo.
AMD ha dicho que usará también la fábrica de TSMC en **Arizona** y ha explorado otras opciones; en 2025 se informó que evaluaba a Samsung para algunos productos.
## El aprendizaje
El caso de AMD muestra que en la industria actual **diseño y fabricación** pueden separarse con éxito, pero que la empresa que diseña depende de la que fabrica. También muestra el valor de la **arquitectura** (Zen, chiplets) cuando la fabricación ya no da ventajas automáticas.
! AMD fabless en TSMC | Desde 2019, AMD fabrica sus chips avanzados en TSMC, lo que le permitió usar nodos más avanzados que Intel. Con chiplets combina núcleos en nodos de punta y entrada y salida en nodos baratos. Comparte con NVIDIA la dependencia de TSMC, de Taiwán y de la capacidad de CoWoS.
@ En una línea de TSMC se fabrican los chiplets de un procesador Ryzen de AMD; en otra, el chip EX104 de la «RTX Ejemplo» de NVIDIA. Los dos compiten en el mercado, pero comparten fábrica.
# AMD y TSMC | AMD anunció en 2018 que sus procesadores de 7 nm (Zen 2 y GPU Vega 7 nm) se fabricarían en TSMC, después de que GlobalFoundries decidiera abandonar el desarrollo de 7 nm. Desde entonces, sus productos de alto rendimiento se fabrican principalmente en TSMC. | Comunicados de AMD y GlobalFoundries (agosto de 2018).
% Nodos de TSMC usados por AMD | 2025 | Comunicados de AMD
| Producto | Nodo |
| Zen 2 (Ryzen 3000) | TSMC 7 nm |
| Zen 3 (Ryzen 5000) | TSMC 7 nm |
| Zen 4 (Ryzen 7000) | TSMC 5 nm |
| Zen 5 (Ryzen 9000) | TSMC 4 nm y 3 nm |
| Zen 6 (anunciado) | TSMC 2 nm |
~ «AMD fabrica sus propios procesadores.» Los diseña; los fabrica TSMC.
~ «Usar la misma fábrica hace iguales a AMD y NVIDIA.» Sus diseños, software y mercados son distintos.
~ «Ser fabless elimina los riesgos.» Se cambian por la dependencia de la fundición.
* Explica con un ejemplo de cocina cómo funcionan los chiplets de AMD. | Ejemplo: en lugar de hornear un pastel gigante (que se arruina si sale mal una parte), se hornean muchos pastelitos iguales y se arma el pastel grande con los que salieron bien; además, la base se hace con un ingrediente más barato. Los núcleos son los pastelitos en el nodo avanzado; la base de entrada y salida, el ingrediente barato.
Q: ¿Dónde fabrica AMD sus chips más avanzados? | En sus propias fábricas | Intel | *TSMC | SMIC | Desde Zen 2 (2019).
Q: ¿Qué ventaja dio TSMC a AMD frente a Intel desde 2019? | Precios más bajos de los chips | *Usar nodos más avanzados que los de Intel | Fábricas propias | Más publicidad | Intel se atrasó en sus fábricas.
VF: En los chiplets de AMD, la entrada y salida suele fabricarse en un nodo más barato que los núcleos. | V | No se beneficia tanto de nodos nuevos.
Q: ¿Qué riesgo comparte AMD con NVIDIA? | Tener demasiadas fábricas | *La dependencia de TSMC, de Taiwán y de la capacidad de CoWoS | La falta de diseño | No vender en EE. UU. | Ambas son fabless en TSMC.
Q: ¿Por qué AMD pasó sus chips de punta a TSMC en 2018? | Por moda | *Porque GlobalFoundries abandonó el desarrollo de 7 nm | Porque TSMC la compró | Por un arancel | Fue un cambio clave.
= AMD es fabless desde 2009 y fabrica en TSMC desde 2019.
= TSMC le dio nodos más avanzados que Intel.
= Los chiplets combinan nodos avanzados y baratos.
= Comparte con NVIDIA los riesgos de TSMC y Taiwán.
= Su éxito combina arquitectura propia y la mejor fábrica.
& AMD, fabless, TSMC, chiplet, CCD, GlobalFoundries, Zen
`],
["28.4", "Intel: historia, x86, Noyce y Moore", 40, true, `
? ¿Cómo una empresa fundada en 1968 llegó a estar dentro de casi todas las computadoras del mundo?
> Narrar la fundación y los primeros productos de Intel.
> Explicar la importancia del microprocesador y de la arquitectura x86.
> Describir el dominio de Intel en la era de la PC.
## Los fundadores
**Intel** se fundó en **julio de 1968** en California por **Robert Noyce** (coinventor del circuito integrado, lección 5.4) y **Gordon Moore** (el de la Ley de Moore, lección 5.6), que salieron de Fairchild Semiconductor. Pronto se sumó **Andy Grove**, que después sería director general y uno de los administradores más influyentes de la historia (autor del libro «Solo los paranoicos sobreviven»). El nombre viene de *integrated electronics* (electrónica integrada).
## De la memoria al microprocesador
Intel empezó fabricando **memoria**. En **1971** lanzó el **Intel 4004**, el primer **microprocesador** comercial: toda una CPU en un solo chip, con 2.300 transistores, diseñado originalmente para una calculadora japonesa (Busicom). Después vinieron el 8008, el 8080 y, en **1978**, el **8086**, que inició la arquitectura **x86**.
## La PC de IBM
En **1981**, IBM eligió el procesador **8088** de Intel (una variante del 8086) y el sistema operativo de Microsoft para su computadora personal. La PC de IBM y sus muchos clones convirtieron a x86 y a Windows en el estándar de la informática personal (la alianza «Wintel»). En **1985**, ante la competencia japonesa en memorias, Andy Grove y Gordon Moore decidieron **abandonar la memoria** y concentrarse en microprocesadores: una de las decisiones estratégicas más famosas.
## El dominio
- **1991:** la campaña **«Intel Inside»** convirtió un componente invisible en una marca conocida por los consumidores.
- **1993:** el **Pentium**.
- **2006:** la arquitectura **Core** recuperó el liderazgo frente a AMD.
- Durante décadas, Intel tuvo alrededor del **80–90 %** del mercado de procesadores para PC y servidores, y fue la empresa de semiconductores más grande del mundo por ingresos.
- Fue un **IDM**: diseñaba y fabricaba sus chips, con fábricas en EE. UU., Israel, Irlanda y otros países, y lideró la tecnología de fabricación por muchos años («tic-tac»: un nodo nuevo y luego una arquitectura nueva, alternando).
## Oportunidades perdidas
Intel no logró entrar con fuerza a los **celulares**: según se ha contado, rechazó fabricar el chip del primer iPhone y su línea Atom no conquistó el mercado; Arm dominó los móviles. También tuvo varios intentos fallidos de GPU de alto rendimiento (Larrabee, 2009–2010) antes de Arc (2022), y su posición en IA se quedó muy por detrás de NVIDIA.
! Intel | Fundada en 1968 por Robert Noyce y Gordon Moore (con Andy Grove), lanzó el primer microprocesador (4004, 1971) e inició la arquitectura x86 (8086, 1978). Con la PC de IBM (1981) y la alianza con Microsoft dominó la informática personal y de servidores durante décadas como fabricante integrado (IDM).
@ Muchas de las PC donde se instalará la «RTX Ejemplo» tienen un procesador de Intel o de AMD con arquitectura x86, la misma familia que nació con el 8086 en 1978.
# El Intel 4004 | Intel presentó el 4004 en noviembre de 1971 como el primer microprocesador comercial: una CPU de 4 bits en un solo chip con unos 2.300 transistores, desarrollada a partir de un pedido de la empresa japonesa Busicom para calculadoras. | Museo y archivo histórico de Intel; Computer History Museum.
% Hitos de Intel | 2025 | Historia corporativa de Intel
| Año | Hito |
| 1968 | Fundación por Noyce y Moore |
| 1971 | Intel 4004, primer microprocesador |
| 1978 | 8086 e inicio de x86 |
| 1981 | IBM usa el 8088 en su PC |
| 1985 | Abandona la memoria |
| 1991 | Campaña «Intel Inside» |
| 2006 | Arquitectura Core |
~ «Intel siempre fabricó procesadores.» Empezó con memoria y la abandonó en 1985.
~ «x86 es de AMD.» La creó Intel; AMD la usa con licencia.
~ «Intel siempre tuvo éxito en todo.» Perdió los celulares y llegó tarde a la IA.
* Explica por qué la decisión de 1985 de abandonar la memoria fue tan importante para Intel. ¿Qué habría pasado si no la tomaba? | Las empresas japonesas ofrecían memorias más baratas y Intel perdía dinero. Al concentrarse en microprocesadores, donde tenía la arquitectura x86 y el contrato con IBM, encontró un negocio con mucho más margen y menos competencia. Si hubiera seguido en memoria, probablemente habría seguido perdiendo dinero y no habría dominado la PC.
Q: ¿Quiénes fundaron Intel en 1968? | Bill Gates y Paul Allen | *Robert Noyce y Gordon Moore | Jensen Huang y Lisa Su | Steve Jobs y Steve Wozniak | Pronto se sumó Andy Grove.
Q: ¿Cuál fue el primer microprocesador comercial? | Pentium | *Intel 4004 | 8086 | Core | En 1971, con unos 2.300 transistores.
VF: En 1981 IBM eligió un procesador de Intel para su computadora personal. | V | El 8088.
Q: ¿Qué negocio abandonó Intel en 1985? | Los microprocesadores | *La memoria | Las GPU | Los celulares | Ante la competencia japonesa.
Q: ¿Qué mercado no logró conquistar Intel? | Las PC | Los servidores | *Los celulares | Las memorias en los setenta | Arm dominó los móviles.
= Intel se fundó en 1968 por Noyce y Moore; Andy Grove la dirigió después.
= Lanzó el primer microprocesador (4004, 1971) y la arquitectura x86 (1978).
= La PC de IBM y la alianza con Microsoft la hicieron dominante.
= Abandonó la memoria en 1985 y creó la marca «Intel Inside».
= Perdió los celulares y llegó tarde a la IA.
& Intel, Robert Noyce, Gordon Moore, Andy Grove, microprocesador, x86, Intel Inside, Wintel
`],
["28.5", "Intel: cómo gana dinero; IDM 2.0 e Intel Foundry", 45, false, `
? ¿Puede una empresa ser a la vez fabricante de sus chips y fábrica para sus competidores?
> Interpretar los segmentos de Intel.
> Explicar la estrategia IDM 2.0 y la creación de Intel Foundry.
> Analizar los retos de ese modelo.
## Los ingresos (2024)
Intel tuvo ingresos de unos **53.100 millones de dólares** en 2024, con **pérdidas** importantes. Sus principales áreas:
- **Client Computing (CCG):** procesadores para PC y laptops (Core Ultra), unos 30.300 millones: su mayor negocio.
- **Data Center and AI (DCAI):** procesadores Xeon para servidores y aceleradores, unos 12.800 millones. Perdió cuota frente a AMD (EPYC) y frente a CPU Arm de las nubes.
- **Network and Edge (NEX):** chips para redes y sistemas en el borde.
- **Intel Foundry:** la fabricación, que se informa como un segmento aparte con ingresos de unos 17.500 millones, **casi todos de la propia Intel** (le «vende» a sus divisiones de productos), y grandes pérdidas de operación.
- **Mobileye** (sistemas de asistencia al conductor, que Intel controla) y **Altera** (FPGA; en 2025 vendió el 51 % al fondo Silver Lake).
## IDM 2.0
En **marzo de 2021**, el entonces director general **Pat Gelsinger** anunció la estrategia **IDM 2.0**:
- seguir fabricando la mayoría de sus chips en fábricas propias;
- usar también fundiciones externas (como **TSMC**) para algunas piezas;
- y abrir **Intel Foundry** (al inicio llamado Intel Foundry Services) para **fabricar chips de otras empresas**, compitiendo con TSMC y Samsung.
Prometió «cinco nodos en cuatro años» (Intel 7, Intel 4, Intel 3, Intel 20A e **Intel 18A**) para recuperar el liderazgo hacia 2025, y anunció enormes inversiones en fábricas en Arizona, Ohio, Alemania y Polonia, con apoyo de subsidios (lección 14.3).
## Los retos del modelo
- **Inversión gigantesca** cuando los ingresos bajaban.
- **Confianza:** convencer a clientes (que a veces compiten con Intel) de que sus diseños estarán protegidos y de que tendrán prioridad.
- **Rendimiento y calendario:** llegar a tiempo y con buen rendimiento a 18A y 14A.
- **Ecosistema:** herramientas, bibliotecas y socios de diseño para clientes externos, donde TSMC lleva décadas de ventaja.
## Avances
- **Intel 18A** entró en producción con los procesadores **Panther Lake** (anunciados para finales de 2025) y servidores Clearwater Forest.
- Intel anunció clientes externos, como **Microsoft** para un chip en 18A, y acuerdos de empaquetado avanzado.
- Separó a Intel Foundry como subsidiaria con más independencia, para facilitar inversiones externas.
! IDM 2.0 e Intel Foundry | Estrategia anunciada en 2021: Intel sigue fabricando sus chips, usa también fundiciones externas como TSMC y abre Intel Foundry para fabricar chips de otras empresas. En 2024 tuvo ingresos de unos 53.100 millones con pérdidas; su futuro depende de 18A, 14A y de conseguir clientes externos.
@ En nuestra historia, NVIDIA podría encargar a Intel Foundry el empaquetado de algunos chips o, en el futuro, fabricar una versión de su GPU en 18A en EE. UU. Es una opción para depender menos de Taiwán.
# El anuncio de IDM 2.0 | El 23 de marzo de 2021, Pat Gelsinger, recién llegado como director general de Intel, anunció la estrategia IDM 2.0, una inversión de unos 20.000 millones de dólares en dos fábricas en Arizona y la creación de Intel Foundry Services para fabricar chips para otras empresas. | Comunicado de Intel (23 de marzo de 2021).
% Ingresos de Intel por área (aproximado) | 2024 | Intel, informe anual 10-K de 2024 (millones de USD)
| Área | Ingresos aproximados |
| Client Computing | 30.300 |
| Data Center and AI | 12.800 |
| Network and Edge | 5.800 |
| Intel Foundry (casi todo interno) | 17.500 |
| Total de la empresa (consolidado) | 53.100 |
~ «Los ingresos de Intel Foundry vienen de muchos clientes externos.» En 2024 casi todos fueron de la propia Intel.
~ «Intel dejó de fabricar.» Sigue fabricando y además usa TSMC para algunas piezas.
~ «IDM 2.0 ya cumplió todas sus metas.» Hubo avances (18A), pero también retrasos y pérdidas.
* Explica en 6 líneas por qué a una empresa de diseño de chips (como NVIDIA o Qualcomm) le podría preocupar fabricar en Intel Foundry, y qué le haría cambiar de opinión. | Preocupaciones: Intel diseña chips que compiten con los suyos (temor por sus diseños y por la prioridad en la fábrica); historial de retrasos; menor ecosistema de herramientas que TSMC; dudas financieras. Le haría cambiar: buen rendimiento comprobado en 18A/14A, separación clara de Intel Foundry, precios competitivos, apoyo del gobierno y la ventaja de fabricar en EE. UU.
Q: ¿Cuál fue el mayor negocio de Intel en 2024? | Foundry | *Client Computing (procesadores para PC) | Mobileye | GPU | Unos 30.300 millones.
Q: ¿Quién anunció la estrategia IDM 2.0 en 2021? | Lisa Su | *Pat Gelsinger | Andy Grove | Lip-Bu Tan | Entonces director general de Intel.
VF: En 2024, casi todos los ingresos de Intel Foundry vinieron de la propia Intel. | V | Le «vende» a sus divisiones de productos.
Q: ¿Qué prometió IDM 2.0 sobre los nodos? | No hacer nodos nuevos | *Cinco nodos en cuatro años, hasta Intel 18A | Usar solo TSMC | Pasar a obleas de 450 mm | Para recuperar el liderazgo hacia 2025.
Q: ¿Cuál es un reto de Intel Foundry? | Exceso de clientes | *Ganarse la confianza de clientes que compiten con Intel | No tener fábricas | Falta de ingenieros en el mundo | También rendimiento y calendario.
= Intel tuvo ingresos de unos 53.100 millones en 2024, con pérdidas.
= Su mayor negocio son los procesadores para PC; perdió cuota en servidores.
= IDM 2.0 (2021): fabricar, usar fundiciones externas y fabricar para otros.
= Intel Foundry tiene grandes pérdidas y busca clientes externos.
= Su futuro depende de 18A, 14A y la confianza de los clientes.
& Intel, IDM 2.0, Intel Foundry, Pat Gelsinger, Intel 18A, Core Ultra, Xeon, Mobileye
`],
["28.6", "Intel: la crisis, la reestructuración y las inversiones de 2025", 40, false, `
? ¿Cómo pasó Intel de ser la mayor empresa de chips del mundo a necesitar ayuda de sus competidores y del gobierno?
> Explicar las causas de la crisis de Intel.
> Describir las medidas de reestructuración.
> Analizar las inversiones de 2025 del gobierno de EE. UU., NVIDIA y otros.
## Las causas
- **Retrasos en fabricación:** su nodo de 10 nm (hoy Intel 7) llegó con **años de retraso** (previsto para 2016, en volumen hasta 2019–2021). Mientras tanto, TSMC avanzó a 7 y 5 nm y AMD aprovechó esa ventaja.
- **Pérdida de cuota** en servidores frente a AMD y frente a CPU Arm diseñadas por las nubes (Graviton de Amazon y otras).
- **Apple** dejó de usar procesadores Intel en sus Mac desde 2020 (chips M).
- **IA:** no logró una posición fuerte en aceleradores; sus GPU Gaudi y Data Center Max tuvieron poco éxito frente a NVIDIA.
- **Costos enormes** de IDM 2.0 y de nuevas fábricas cuando los ingresos bajaban.
- Problemas de estabilidad en algunos procesadores Core de 13.ª y 14.ª generación (2024), que dañaron su reputación.
## Los números
En **2024** Intel informó una **pérdida neta** de unos **18.800 millones de dólares**, la mayor de su historia, en parte por cargos y deterioros de activos. En agosto de 2024 anunció recortes de unos **15.000 empleos** y la suspensión del dividendo; su acción cayó con fuerza. En **noviembre de 2024** fue reemplazada por NVIDIA en el índice Dow Jones.
## Cambio de liderazgo y reestructuración
- **Pat Gelsinger** dejó la dirección en **diciembre de 2024**.
- **Lip-Bu Tan**, veterano de la industria (ex director general de Cadence), asumió como director general en **marzo de 2025**.
- Intel anunció más recortes de personal, retrasó o canceló proyectos de fábricas (las de Alemania y Polonia; la de Ohio se retrasó), vendió el **51 % de Altera** y se concentró en 18A y 14A y en clientes de fabricación comprometidos.
## Las inversiones de 2025
- **Gobierno de EE. UU. (agosto de 2025):** convirtió subsidios de la ley CHIPS y de otros programas en una **participación de alrededor del 10 %** de Intel (unos 8.900 millones de dólares), un hecho muy poco común en la política industrial estadounidense.
- **SoftBank (agosto de 2025):** invirtió unos **2.000 millones de dólares**.
- **NVIDIA (septiembre de 2025):** anunció una inversión de **5.000 millones de dólares** en acciones de Intel y una colaboración para desarrollar procesadores x86 para centros de datos conectados con NVLink y procesadores para PC con gráficos **RTX** integrados como chiplets. Fue una sorpresa: dos rivales históricos se volvieron socios.
## Qué está en juego
Intel es la única empresa de EE. UU. capaz de fabricar chips lógicos avanzados en su propio país. Por eso su destino se volvió un asunto de **seguridad nacional** y de política industrial. Que logre recuperarse depende de 18A y 14A, de conseguir clientes de fabricación y de que sus productos vuelvan a competir.
! La crisis de Intel | Retrasos en sus nodos, pérdida de cuota frente a AMD y Arm, la salida de Apple y su debilidad en IA llevaron a Intel a una pérdida de unos 18.800 millones de dólares en 2024, recortes masivos y cambio de CEO (Lip-Bu Tan, 2025). En 2025 recibió inversiones del gobierno de EE. UU. (alrededor del 10 %), SoftBank y NVIDIA (5.000 millones).
@ En nuestra historia, una futura laptop podría tener un procesador de Intel con un chiplet gráfico RTX de NVIDIA dentro: la colaboración de 2025 haría que una «hermana pequeña» de la «RTX Ejemplo» viviera dentro de un chip de Intel.
# NVIDIA invierte en Intel | El 18 de septiembre de 2025, NVIDIA e Intel anunciaron que NVIDIA invertiría 5.000 millones de dólares en acciones ordinarias de Intel y que ambas desarrollarían juntas varias generaciones de productos para centros de datos y PC, incluidos procesadores x86 de Intel con chiplets de GPU RTX de NVIDIA. | Comunicado conjunto de NVIDIA e Intel (18 de septiembre de 2025).
% La crisis de Intel en fechas | 2025 | Comunicados de Intel, del gobierno de EE. UU., de SoftBank y de NVIDIA
| Fecha | Hecho |
| Agosto de 2024 | Recorte de unos 15.000 empleos; se suspende el dividendo |
| Noviembre de 2024 | NVIDIA reemplaza a Intel en el Dow Jones |
| Diciembre de 2024 | Sale Pat Gelsinger |
| Marzo de 2025 | Lip-Bu Tan, nuevo CEO |
| Agosto de 2025 | Participación de alrededor del 10 % del gobierno de EE. UU.; inversión de SoftBank |
| Septiembre de 2025 | Inversión de 5.000 millones de USD de NVIDIA y productos conjuntos |
~ «Intel quebró.» Sufrió grandes pérdidas, pero sigue siendo una empresa enorme y recibió inversiones.
~ «La crisis fue solo culpa de un director.» Se combinaron retrasos técnicos, competencia y decisiones de años.
~ «NVIDIA e Intel siempre fueron socios.» Fueron rivales; la alianza de 2025 fue una sorpresa.
^ ¿Fue buena idea que el gobierno de EE. UU. tomara una participación en Intel? | Sí: Intel es estratégica para la seguridad nacional y el gobierno recibe acciones a cambio de su apoyo. ; No: el gobierno no debería ser accionista de empresas privadas y puede distorsionar la competencia. ; Depende: puede tener sentido en una industria estratégica, si se administra con reglas claras.
* Haz una tabla de causas y consecuencias de la crisis de Intel: tres causas técnicas, dos de mercado y tres consecuencias. | Técnicas: retraso de 10 nm; pérdida del liderazgo de fabricación frente a TSMC; problemas de estabilidad en Core 13/14. Mercado: AMD y Arm ganan servidores; Apple deja Intel en los Mac; poca presencia en IA. Consecuencias: pérdida récord en 2024; recortes y cambio de CEO; inversiones del gobierno, SoftBank y NVIDIA en 2025.
Q: ¿Quién es el director general de Intel desde marzo de 2025? | Pat Gelsinger | *Lip-Bu Tan | Lisa Su | Andy Grove | Ex director general de Cadence.
Q: ¿Qué hizo el gobierno de EE. UU. con Intel en agosto de 2025? | La vendió | *Tomó una participación de alrededor del 10 % | La cerró | La separó en dos | Convirtiendo apoyos en acciones.
VF: NVIDIA anunció en 2025 una inversión de 5.000 millones de dólares en Intel. | V | Con productos conjuntos x86 y RTX.
Q: ¿Cuál fue una causa importante de la crisis de Intel? | Exceso de clientes | *Los años de retraso de su nodo de 10 nm | Que fabricaba en TSMC | Que vendía celulares | Mientras TSMC avanzaba.
Q: ¿Por qué el destino de Intel es un tema de seguridad nacional en EE. UU.? | Porque fabrica armas | *Porque es la única empresa estadounidense capaz de fabricar chips lógicos avanzados en el país | Porque es la más grande | Porque hace celulares | Por eso recibe apoyo.
= Intel sufrió retrasos de fabricación, pérdida de cuota y debilidad en IA.
= En 2024 tuvo una pérdida récord y recortó unos 15.000 empleos.
= Lip-Bu Tan es CEO desde marzo de 2025.
= En 2025 recibió inversiones del gobierno de EE. UU., SoftBank y NVIDIA.
= Su recuperación depende de 18A, 14A y clientes de fabricación.
& Intel, crisis, reestructuración, Lip-Bu Tan, participación accionaria, Intel 18A, SoftBank, NVIDIA
`],
["28.7", "Comparativa NVIDIA–AMD–Intel", 40, true, `
? Si las tres hacen chips, ¿por qué una vale muchísimo más que las otras dos juntas?
> Comparar a NVIDIA, AMD e Intel con datos.
> Explicar las diferencias de modelo, mercado y rentabilidad.
> Evaluar sus perspectivas con pensamiento crítico.
## Tres caminos distintos
- **NVIDIA:** fabless, centrada en GPU y computación acelerada, con una plataforma de software (CUDA) y sistemas completos. Dominó la ola de la IA.
- **AMD:** fabless, con CPU (Ryzen, EPYC), GPU (Radeon, Instinct), FPGA (Xilinx) y chips a la medida. Ganó cuota en CPU y crece en IA.
- **Intel:** fabricante integrado, centrada en CPU x86, con la apuesta de convertirse en fundición. Atraviesa una reestructuración.
## Los números (años fiscales 2024–2025)
- **Ingresos:** NVIDIA unos **130.500 millones** (AF 2025, que cubre casi todo 2024); Intel unos **53.100 millones** (2024); AMD unos **25.800 millones** (2024).
- **Margen bruto:** NVIDIA alrededor del **75 %**; AMD alrededor del **49 %**; Intel alrededor del **33 %**.
- **Utilidad neta:** NVIDIA unos **72.900 millones**; AMD unos **1.600 millones**; Intel una **pérdida** de unos **18.800 millones**.
- **Capitalización de mercado** (aproximada, finales de 2025): NVIDIA alrededor de 4–5 billones; AMD alrededor de 250–400 mil millones; Intel alrededor de 150–200 mil millones. Cambia todos los días.
## Por qué tanta diferencia
- **Mercado:** NVIDIA está en el centro del mercado que más creció (aceleradores de IA); Intel en mercados maduros o donde pierde cuota (CPU para PC); AMD en ambos.
- **Software:** el ecosistema de CUDA no tiene equivalente en AMD ni en Intel.
- **Modelo:** el modelo fabless con márgenes altos frente al costo enorme de las fábricas de Intel.
- **Ejecución:** NVIDIA cumplió un ritmo de productos muy rápido; Intel tuvo años de retrasos; AMD ejecutó bien su plan de CPU.
## Relaciones entre ellas
- **Rivales:** NVIDIA y AMD en GPU e IA; AMD e Intel en CPU; NVIDIA e Intel en IA y GPU.
- **Socios:** NVIDIA e Intel desde 2025 (inversión y productos conjuntos); AMD e Intel comparten la arquitectura x86 (en 2024 crearon un grupo asesor para su ecosistema).
- **Proveedor común:** NVIDIA y AMD fabrican en TSMC; Intel también usa TSMC para algunas piezas.
## Perspectivas (con cautela)
- NVIDIA debe sostener su ventaja frente a chips propios y AMD.
- AMD busca crecer en IA (acuerdo con OpenAI) sin perder su ritmo en CPU.
- Intel debe probar que su fabricación vuelve a ser competitiva.
Ninguna de estas trayectorias está garantizada: hace diez años, pocos habrían predicho la situación actual.
! NVIDIA, AMD e Intel | NVIDIA (fabless, GPU, CUDA) tuvo unos 130.500 millones de ingresos y un margen bruto de 75 %; Intel (IDM, CPU) unos 53.100 millones con pérdidas; AMD (fabless, CPU y GPU) unos 25.800 millones con margen de 49 %. Las diferencias vienen del mercado, el software, el modelo de negocio y la ejecución.
@ Un equipo gamer típico de 2025 puede reunir a las tres: CPU de AMD o Intel, GPU de NVIDIA (como la «RTX Ejemplo») o de AMD, y quizá gráficos integrados de Intel o AMD para el escritorio.
# El grupo asesor de x86 | En octubre de 2024, AMD e Intel anunciaron un grupo asesor del ecosistema x86, con empresas como Microsoft, Dell, HP, Lenovo, Google y Meta, para coordinar la evolución de la arquitectura y facilitar la compatibilidad entre sus procesadores. | Comunicado conjunto de AMD e Intel (15 de octubre de 2024).
% NVIDIA, AMD e Intel en números | Años fiscales 2024–2025 | Informes 10-K de cada empresa; capitalización aproximada a finales de 2025
| Indicador | NVIDIA (AF 2025) | AMD (2024) | Intel (2024) |
| Ingresos | 130.497 millones | 25.785 millones | 53.101 millones |
| Margen bruto | 75 % | 49 % | 33 % |
| Utilidad neta | 72.880 millones | 1.641 millones | pérdida de unos 18.800 millones |
| Modelo | Fabless | Fabless | Fabricante integrado |
~ «La que más ingresa vale más.» Intel ingresó el doble que AMD, pero AMD llegó a valer más.
~ «Las tres compiten en todo.» Compiten en algunos mercados y colaboran en otros.
~ «El líder de hoy lo será siempre.» Intel era el líder hace una década.
* Calcula el margen neto de las tres empresas con la tabla y ordénalas. ¿Qué te dice sobre sus modelos de negocio? | NVIDIA: 72.880 ÷ 130.497 ≈ 56 %. AMD: 1.641 ÷ 25.785 ≈ 6 %. Intel: negativo (alrededor de −35 %). NVIDIA convierte más de la mitad de sus ventas en utilidad; AMD es rentable pero con márgenes bajos (en parte por la amortización de Xilinx); Intel pierde dinero por los costos de sus fábricas y su reestructuración.
N: Con utilidad neta de 1.641 e ingresos de 25.785 millones, ¿cuál es el margen neto de AMD en %? (redondea a entero) | 6 | 5 | % | 1.641 ÷ 25.785 × 100 ≈ 6 %.
Q: ¿Cuál de las tres es un fabricante integrado (IDM)? | NVIDIA | AMD | *Intel | Ninguna | Diseña y fabrica sus chips.
VF: En 2024 Intel tuvo más ingresos que AMD, pero una pérdida neta. | V | Unos 53.100 millones con pérdida de unos 18.800 millones.
Q: ¿Qué explica en buena parte la enorme diferencia de valor de NVIDIA? | Que fabrica sus chips | *Su posición en aceleradores de IA, su software CUDA y sus altos márgenes | Que vende más PC | Que es la más antigua | El mercado y el ecosistema.
Q: ¿Qué relación tienen NVIDIA e Intel desde 2025? | Ninguna | *Son rivales y también socios, con inversión y productos conjuntos | NVIDIA compró Intel | Intel compró NVIDIA | La alianza fue una sorpresa.
= NVIDIA, AMD e Intel siguen caminos distintos: GPU y plataforma, CPU y GPU fabless, IDM.
= NVIDIA tiene ingresos y márgenes muy superiores.
= Las diferencias vienen del mercado, el software, el modelo y la ejecución.
= Son rivales en unos mercados y socios en otros.
= Sus perspectivas no están garantizadas.
& NVIDIA, AMD, Intel, margen bruto, fabless, IDM, x86, comparativa
`]
  ],
  extra: ``
});
