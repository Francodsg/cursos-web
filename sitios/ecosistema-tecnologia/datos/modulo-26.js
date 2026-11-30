registrarModulo({
  id: 26, nivel: 6, quizMin: 25,
  titulo: "El futuro",
  desc: "¿Hacia dónde va NVIDIA y la industria? Exploramos las «fábricas de IA», la robótica y los autos, el límite de la energía, las tecnologías que vienen (fotónica, empaquetado 3D, computación cuántica) y el gran debate: ¿la IA es una burbuja o una revolución?",
  objetivos: ["Describir el concepto de fábrica de IA y la escala de los nuevos centros de datos.", "Explicar las apuestas de NVIDIA en robótica y autos.", "Analizar el límite energético de la IA.", "Identificar tecnologías futuras clave.", "Argumentar con evidencia distintas posturas sobre el futuro de la IA."],
  actividad: { min: 45, titulo: "Escenario a 2030",
    texto: "Escribe dos escenarios breves (de unas 12 líneas cada uno) sobre NVIDIA en 2030: uno optimista y uno pesimista. Cada escenario debe incluir al menos tres datos del curso, nombrar las fuerzas que lo empujan y decir qué señales de 2026–2027 indicarían que se está cumpliendo. Termina con tu opinión sobre cuál es más probable, separada claramente de los hechos.",
    pasos: ["Escenario optimista: qué pasa con la demanda, la competencia y la energía.", "Escenario pesimista: qué falla y por qué.", "Señales que vigilarías en 2026–2027.", "Tu opinión, marcada como opinión."],
    solucion: "Optimista: la inferencia, los agentes y la robótica multiplican la demanda; NVIDIA mantiene su ritmo anual (Rubin, Rubin Ultra, Feynman), sus márgenes se mantienen altos y se resuelven los límites de energía con nuevas plantas. Señales: crecimiento sostenido del gasto en centros de datos de los hiperescaladores, ingresos crecientes de las empresas de IA, nuevos clientes fuera de EE. UU. Pesimista: las empresas no obtienen suficientes ingresos de la IA y recortan inversión; los ASIC y AMD ganan la inferencia; los límites de energía y los controles de exportación frenan ventas; el margen baja. Señales: recortes de gasto de capital, caída de precios de renta de GPU, inventarios crecientes. Una buena respuesta cita datos (ingresos, margen, concentración de clientes, consumo eléctrico) y separa hechos de opiniones." },
  lecciones: [
["26.1", "«Fábricas de IA» y centros de datos gigantes", 40, false, `
? ¿Qué tienen en común una planta de autos del siglo XX y un centro de datos de IA del siglo XXI?
> Explicar el concepto de «fábrica de IA».
> Describir la escala de los nuevos centros de datos.
> Identificar a los actores y proyectos principales.
## De centro de datos a fábrica
Un centro de datos tradicional guarda y procesa información: correos, páginas web, bases de datos. Jensen Huang propone ver los nuevos centros de datos de IA como **fábricas**: entra **energía y datos**, y sale un producto, los **tokens** (respuestas, imágenes, código, decisiones) que generan los modelos de IA. Igual que una fábrica de autos se mide en autos por hora, una fábrica de IA se mide en **tokens por segundo** y en **tokens por watt**. Con esta idea, NVIDIA vende no solo GPU, sino diseños completos de fábricas de IA (con socios de construcción, energía y refrigeración).
## La escala
- Los clústeres pasaron de miles a **cientos de miles** de GPU (lección 22.2).
- Los nuevos campus se miden en **gigawatts** (GW): un gigawatt es aproximadamente la potencia de una central nuclear grande, suficiente para cientos de miles de hogares.
- Ejemplos anunciados: el proyecto **Stargate** (OpenAI con Oracle, SoftBank y otros, presentado en enero de 2025 con un plan de inversión de hasta 500.000 millones de dólares en EE. UU., con un primer campus en Abilene, Texas), los clústeres **Colossus** de xAI en Memphis, y grandes campus de Microsoft, Meta, Amazon y Google. Meta anunció campus de varios gigawatts, como «Hyperion» en Luisiana.
## Cuánto se invierte
Los grandes hiperescaladores (Microsoft, Alphabet, Amazon, Meta) anunciaron para 2025 inversiones de capital (*capex*) combinadas del orden de **350.000–400.000 millones de dólares**, en gran parte en centros de datos para IA, y planes aún mayores para 2026. Una parte importante de ese dinero se convierte en ventas de NVIDIA, pero también en edificios, energía, redes y chips propios.
## IA soberana
Muchos países quieren tener su propia infraestructura de IA por razones de **seguridad**, **idioma**, **datos** y **economía**: Japón, Francia, Reino Unido, Alemania, India, Arabia Saudita, Emiratos Árabes Unidos, Corea del Sur y otros han anunciado proyectos, a menudo con GPU de NVIDIA. En 2025, NVIDIA firmó acuerdos para grandes centros de datos en Arabia Saudita (con la empresa Humain) y en Emiratos Árabes Unidos. En Latinoamérica también se anunciaron proyectos de centros de datos en México, Brasil y Chile, aunque de menor escala.
## Los retos
- **Energía** (lección 26.3), **agua** y **conexión a la red eléctrica**.
- **Equipos** de largo plazo de entrega (transformadores, turbinas).
- **Financiamiento:** proyectos de decenas de miles de millones financiados con deuda y acuerdos complejos.
- **Demanda real:** que los tokens producidos tengan compradores suficientes (lección 26.5).
! Fábrica de IA | Visión de los centros de datos de IA como fábricas que convierten energía y datos en tokens, medidos en tokens por segundo y por watt. Los nuevos campus se miden en gigawatts y cuestan decenas de miles de millones de dólares; países y empresas compiten por construirlos.
@ Un solo campus de un gigawatt podría alojar cientos de miles de GPU de centro de datos: en el espacio de unos pocos estadios, consume tanta electricidad como una ciudad, y produce tokens para millones de usuarios, mientras la «RTX Ejemplo» de Ana consume 250 W en su escritorio.
# El proyecto Stargate | El 21 de enero de 2025, OpenAI, SoftBank, Oracle y el fondo MGX anunciaron Stargate, un proyecto para invertir hasta 500.000 millones de dólares en infraestructura de IA en EE. UU. durante cuatro años, empezando por un campus en Abilene, Texas, con NVIDIA, Arm, Microsoft y Oracle como socios tecnológicos. | Comunicado de OpenAI (21 de enero de 2025).
% Escala de la infraestructura de IA | 2025 | Comunicados de las empresas; cifras aproximadas
| Proyecto o dato | Escala |
| Rack GB200 NVL72 | unos 120–132 kW |
| Clúster Colossus de xAI (2024) | 100.000 GPU, ampliado después |
| Stargate (OpenAI y socios) | plan de hasta 500.000 millones de USD |
| Capex de los grandes hiperescaladores en 2025 | del orden de 350.000–400.000 millones de USD |
~ «Una fábrica de IA es una planta que fabrica chips.» Es un centro de datos que produce tokens con GPU.
~ «Toda la inversión en IA es para NVIDIA.» También va a edificios, energía, redes y chips propios.
~ «La IA soberana es solo de países ricos.» Muchos países, también en Latinoamérica, desarrollan proyectos.
* Un campus de 1 GW con un PUE de 1,25 dedica el resto a cómputo. Si cada rack consume 125 kW y tiene 72 GPU, ¿cuántos racks y cuántas GPU podrían funcionar con la potencia disponible para cómputo? | Potencia de cómputo: 1.000 MW ÷ 1,25 = 800 MW. Racks: 800.000 kW ÷ 125 kW = 6.400 racks. GPU: 6.400 × 72 = 460.800 GPU.
N: Un campus dedica 800 MW al cómputo y cada rack consume 125 kW. ¿Cuántos racks puede alimentar? | 6400 | 0 | racks | 800.000 ÷ 125 = 6.400.
Q: ¿Qué produce una «fábrica de IA» según NVIDIA? | Chips | Autos | *Tokens de IA | Electricidad | Se mide en tokens por segundo y por watt.
VF: Los nuevos campus de IA se miden en gigawatts. | V | Un gigawatt es como una central nuclear grande.
Q: ¿Qué es Stargate? | Una GPU | *Un proyecto de OpenAI y socios para invertir hasta 500.000 millones de dólares en infraestructura de IA | Una película | Un videojuego | Anunciado en enero de 2025.
Q: ¿Qué es la IA soberana? | IA de una empresa | *Infraestructura de IA propia de un país por seguridad, idioma, datos y economía | Un modelo de lenguaje | Un tipo de chip | Muchos países la impulsan.
= NVIDIA presenta los centros de datos de IA como fábricas de tokens.
= Los nuevos campus se miden en gigawatts y cuestan decenas de miles de millones.
= Stargate, Colossus y los campus de Meta, Microsoft, Amazon y Google son ejemplos.
= Los hiperescaladores invirtieron del orden de 350.000–400.000 millones en 2025.
= Muchos países impulsan la IA soberana.
& fábrica de IA, token, gigawatt, Stargate, capex, IA soberana, hiperescalador
`],
["26.2", "Autos y robótica: DRIVE, Isaac, Omniverse y robots humanoides", 45, false, `
? Si la IA aprendió a hablar leyendo internet, ¿cómo aprende un robot a caminar?
> Describir la estrategia de NVIDIA en autos y robótica.
> Explicar el papel de la simulación y los gemelos digitales.
> Evaluar el estado de los robots humanoides.
## La «IA física»
Jensen Huang llama **IA física** a la siguiente ola: modelos que no solo generan texto o imágenes, sino que **entienden el mundo físico** y controlan máquinas (autos, robots, drones, brazos industriales). NVIDIA propone una plataforma de **tres computadoras**:
- una **para entrenar** los modelos (DGX en centros de datos);
- una **para simular** y probar en mundos virtuales (**Omniverse** y **Cosmos**);
- una **dentro del robot o del auto** para ejecutar el modelo (**Jetson Thor**, **DRIVE Thor**).
## Autos
La plataforma **DRIVE** incluye chips (Orin, Thor), software de percepción y planeación, sistemas de seguridad y herramientas de simulación. Fabricantes como Mercedes-Benz, Volvo, Jaguar Land Rover, BYD, Toyota (en anuncios de 2025), Xiaomi y otros usan o planean usar DRIVE. Las ventas de Automotive de NVIDIA (1.694 millones de dólares en el AF 2025) crecen, aunque todavía son pequeñas frente a Data Center. Los autos **totalmente autónomos** avanzan con lentitud por la seguridad, la regulación y los casos difíciles del mundo real; servicios como **Waymo** (de Alphabet) ya operan taxis sin conductor en varias ciudades de EE. UU.
## Simulación y gemelos digitales
Entrenar un robot en el mundo real es lento, caro y peligroso. Por eso se usa **simulación**:
- **Omniverse:** plataforma para crear mundos virtuales con física realista (gemelos digitales de fábricas, almacenes y ciudades; lección 2.7).
- **Isaac Sim** e **Isaac Lab:** simulación para entrenar robots con aprendizaje por refuerzo.
- **Cosmos** (2025): modelos «del mundo» que generan escenas y situaciones realistas para entrenar sistemas físicos.
Un robot puede practicar millones de veces en simulación antes de probar en la realidad.
## Robots humanoides
Empresas como **Tesla** (Optimus), **Figure**, **Agility Robotics**, **Boston Dynamics**, **1X**, **Unitree**, **Apptronik** y otras desarrollan robots con forma humana, pensados para trabajar en espacios hechos para personas. NVIDIA presentó en 2025 **Isaac GR00T N1**, un modelo base abierto para humanoides, y colabora con muchas de estas empresas. Aún hay grandes retos: manos hábiles, baterías, costo, seguridad y la variedad del mundo real. Muchos expertos esperan una adopción gradual, primero en fábricas y almacenes.
## Por qué le interesa a NVIDIA
- Son mercados potencialmente **enormes** (fábricas, logística, autos, hogares).
- Usan **las tres computadoras**: entrenamiento, simulación y ejecución.
- Llevan CUDA y su software a nuevas industrias.
- Diversifican los ingresos frente a la dependencia de los centros de datos.
! IA física | Modelos de IA que entienden el mundo físico y controlan autos y robots. NVIDIA ofrece «tres computadoras»: DGX para entrenar, Omniverse y Cosmos para simular, y Jetson o DRIVE Thor para ejecutar dentro de la máquina. Autos y humanoides avanzan, pero con retos de seguridad, costo y regulación.
@ Un robot de almacén practica millones de veces en Omniverse a tomar cajas; un estudiante prueba el mismo modelo en su «RTX Ejemplo» y luego lo carga en un Jetson montado en un pequeño brazo robótico de su escuela.
# Isaac GR00T N1 | En marzo de 2025, en GTC, NVIDIA presentó Isaac GR00T N1, un modelo base abierto y personalizable para robots humanoides, junto con herramientas de simulación y datos sintéticos, y anunció colaboraciones con varias empresas de robótica. | Comunicado de NVIDIA, GTC (18 de marzo de 2025).
% Las «tres computadoras» de la IA física | 2025 | Presentaciones de NVIDIA
| Función | Producto de NVIDIA |
| Entrenar el modelo | DGX en centros de datos |
| Simular y probar | Omniverse, Isaac Sim, Cosmos |
| Ejecutar en la máquina | Jetson Thor (robots), DRIVE Thor (autos) |
~ «Los robots humanoides ya hacen cualquier tarea.» Aún tienen retos de habilidad, costo, batería y seguridad.
~ «La simulación no sirve para el mundo real.» Ayuda mucho, aunque siempre hay que probar en la realidad.
~ «Los autos autónomos dependen solo del chip.» También del software, los sensores, la regulación y la seguridad.
* Elige una tarea (por ejemplo, ordenar paquetes en un almacén) y describe qué haría cada una de las «tres computadoras» para que un robot aprenda a hacerla. | Entrenar: en un DGX se entrena un modelo con datos de cámaras y simulaciones. Simular: en Omniverse/Isaac Sim el robot practica millones de veces con paquetes de distintas formas, pesos y luces. Ejecutar: un Jetson Thor dentro del robot usa el modelo para ver los paquetes, decidir y mover el brazo en tiempo real.
Q: ¿Qué llama NVIDIA «IA física»? | IA para hacer ejercicio | *IA que entiende el mundo físico y controla autos y robots | IA de física cuántica | IA para videojuegos | Es la siguiente ola según Jensen Huang.
Q: ¿Qué plataforma de NVIDIA crea mundos virtuales con física realista? | GeForce NOW | *Omniverse | NVENC | DLSS | Se usa para gemelos digitales.
VF: NVIDIA presentó en 2025 un modelo base abierto para robots humanoides llamado Isaac GR00T N1. | V | En GTC 2025.
Q: ¿Por qué se entrena a los robots en simulación? | Porque es más divertido | *Porque practicar en el mundo real es lento, caro y peligroso | Porque no existen robots reales | Porque es obligatorio | Pueden practicar millones de veces.
Q: ¿Qué empresa de Alphabet opera taxis sin conductor en varias ciudades de EE. UU.? | Tesla | *Waymo | Uber | Figure | Es parte de las «otras apuestas» de Alphabet.
= La IA física controla autos, robots y máquinas.
= NVIDIA ofrece tres computadoras: entrenar, simular y ejecutar.
= DRIVE crece en autos; la autonomía total avanza con cautela.
= Omniverse, Isaac y Cosmos permiten entrenar en simulación.
= Los humanoides avanzan, pero con grandes retos.
& IA física, DRIVE, Isaac, Omniverse, Cosmos, robot humanoide, gemelo digital, Jetson Thor
`],
["26.3", "Energía: el gran límite", 40, true, `
? ¿Qué podría frenar el crecimiento de la IA antes que la falta de chips?
> Cuantificar el consumo eléctrico de los centros de datos.
> Explicar por qué la energía se volvió un límite.
> Describir las soluciones que se exploran.
## Cuánto consumen los centros de datos
Según la **Agencia Internacional de Energía** (IEA), los centros de datos del mundo consumieron alrededor de **415 teravatios-hora (TWh)** en 2024, cerca del **1,5 %** de la electricidad mundial, y su consumo podría **más que duplicarse** hacia 2030, hasta unos 945 TWh, impulsado sobre todo por la IA. En EE. UU., un informe del Laboratorio Nacional Lawrence Berkeley estimó que los centros de datos usaron alrededor del **4,4 %** de la electricidad del país en 2023 y que podrían llegar a entre el 6,7 % y el 12 % en 2028.
## Por qué es un límite
- **Conexión a la red:** un campus de cientos de megawatts necesita líneas de transmisión y subestaciones que pueden tardar **años** en construirse; en varias regiones hay filas de espera para conectarse.
- **Generación:** la electricidad debe producirse en algún lugar; las nuevas plantas también tardan años.
- **Equipos:** transformadores y turbinas tienen tiempos de entrega muy largos.
- **Precio y comunidades:** el aumento de demanda puede subir los precios de la electricidad y genera debates locales.
- **Clima:** si la energía viene de combustibles fósiles, aumentan las emisiones; las grandes tecnológicas tienen metas climáticas que se vuelven más difíciles.
Jensen Huang y otros líderes han dicho que, en el futuro cercano, el factor limitante de la IA será la **energía** más que los chips.
## Las respuestas
- **Eficiencia:** cada generación de GPU produce más tokens por watt (por ejemplo, gracias a formatos como FP4 y a mejor software). NVIDIA mide su progreso en eficiencia.
- **Refrigeración líquida** y mejores diseños de edificios (PUE cercano a 1,1; lección 9.5).
- **Energía nuclear:** en 2024 Microsoft firmó un acuerdo para reactivar una unidad de la central de Three Mile Island (Pensilvania); Google y Amazon firmaron acuerdos con empresas de **reactores modulares pequeños**; Meta buscó propuestas de energía nuclear.
- **Renovables y baterías:** contratos de energía solar y eólica, con almacenamiento.
- **Gas natural:** muchos campus nuevos usan turbinas de gas como fuente principal o de respaldo, lo que genera críticas ambientales.
- **Ubicación:** construir donde hay energía disponible y barata (por ejemplo, el norte de Europa, Texas, Medio Oriente).
## El dilema
La IA podría ayudar a la transición energética (optimizar redes, diseñar materiales, mejorar pronósticos), pero también aumenta la demanda de electricidad. Cómo se equilibre esto será una de las grandes discusiones de la próxima década.
! Límite energético | Los centros de datos consumieron cerca del 1,5 % de la electricidad mundial en 2024 (IEA) y podrían duplicar su consumo hacia 2030 por la IA. La conexión a la red, la generación y los equipos eléctricos tardan años, por lo que la energía se volvió un límite clave; las respuestas incluyen eficiencia, refrigeración, nuclear, renovables y gas.
@ Si un millón de jugadores usara su «RTX Ejemplo» 3 horas al día a 250 W, consumirían 750 MWh diarios: mucho, pero menos que un solo campus de IA de 1 GW funcionando un día (24.000 MWh).
# El informe de la IEA | En abril de 2025, la Agencia Internacional de Energía publicó «Energía e IA», donde estimó que los centros de datos consumieron unos 415 TWh en 2024 (alrededor del 1,5 % de la electricidad mundial) y proyectó unos 945 TWh en 2030 en su escenario base, con EE. UU. y China como los mayores responsables del aumento. | IEA, «Energy and AI» (abril de 2025).
% Consumo eléctrico de los centros de datos | 2025 | IEA (2025) y Lawrence Berkeley National Laboratory (diciembre de 2024)
| Dato | Valor aproximado |
| Consumo mundial de centros de datos en 2024 | 415 TWh (1,5 % de la electricidad) |
| Proyección mundial para 2030 | unos 945 TWh |
| Parte de la electricidad de EE. UU. en 2023 | 4,4 % |
| Proyección para EE. UU. en 2028 | 6,7–12 % |
~ «La IA no consume tanta energía.» Su consumo crece rápido y ya limita nuevos proyectos.
~ «Basta con poner paneles solares.» También se necesitan redes, almacenamiento y energía constante.
~ «Los chips más eficientes resuelven todo.» La eficiencia ayuda, pero la demanda crece más rápido.
^ ¿La IA ayuda o perjudica al clima? | Perjudica: aumenta el consumo de electricidad y el uso de gas. ; Ayuda: puede optimizar redes eléctricas, diseñar materiales y mejorar la eficiencia en otras industrias. ; Depende: del origen de la energía, de la eficiencia y de para qué se use la IA.
* Un campus de IA de 500 MW funciona todo el año. ¿Cuántos TWh consume al año? ¿Qué porcentaje sería de los 415 TWh mundiales de 2024? | 500 MW × 8.760 h = 4.380.000 MWh = 4,38 TWh. 4,38 ÷ 415 × 100 ≈ 1,06 % de todo el consumo mundial de centros de datos en 2024, con un solo campus.
N: Un campus de 1.000 MW funciona 24 horas. ¿Cuántos MWh consume en un día? | 24000 | 0 | MWh | 1.000 × 24 = 24.000 MWh.
Q: ¿Qué porcentaje de la electricidad mundial consumieron los centros de datos en 2024 según la IEA? | 0,1 % | *Alrededor del 1,5 % | 15 % | 50 % | Unos 415 TWh.
VF: En 2024 Microsoft firmó un acuerdo para reactivar una unidad de la central nuclear de Three Mile Island. | V | Para abastecer sus centros de datos.
Q: ¿Por qué la conexión a la red eléctrica es un límite? | Porque es gratis | *Porque las líneas y subestaciones tardan años en construirse | Porque no hay cables | Porque está prohibida | Hay filas de espera en varias regiones.
Q: ¿Cuál de estas es una respuesta al límite energético? | Usar GPU menos eficientes | *Mejorar la eficiencia en tokens por watt y usar refrigeración líquida | Apagar internet | Prohibir la IA | También nuclear, renovables y gas.
= Los centros de datos usaron cerca del 1,5 % de la electricidad mundial en 2024.
= Su consumo podría duplicarse hacia 2030 por la IA.
= La red, la generación y los equipos eléctricos tardan años.
= Se responde con eficiencia, refrigeración, nuclear, renovables y gas.
= La IA puede ayudar o perjudicar al clima según cómo se use.
& energía, TWh, IEA, red eléctrica, energía nuclear, reactor modular pequeño, eficiencia energética, emisiones
`],
["26.4", "Fotónica, empaquetado 3D y computación cuántica", 40, false, `
? ¿Qué tecnologías podrían cambiar las GPU en los próximos diez años?
> Explicar qué es la fotónica de silicio y la óptica integrada.
> Describir el empaquetado 3D y sus ventajas.
> Explicar la relación entre NVIDIA y la computación cuántica.
## Fotónica: datos con luz
Mover datos con **electricidad** por cables de cobre gasta mucha energía y tiene límites de distancia. Con **luz** por fibra óptica, los datos viajan más lejos y con menos pérdidas. Hoy los centros de datos usan **transceptores ópticos** enchufables que convierten señales eléctricas en luz; en un clúster gigante hay millones de ellos y consumen una parte importante de la energía. La siguiente idea es la **óptica coempaquetada** (*co-packaged optics*, CPO): integrar los componentes ópticos **junto al chip** del conmutador, eliminando conversiones y ahorrando energía. En marzo de 2025, NVIDIA anunció conmutadores **Spectrum-X Photonics** y **Quantum-X Photonics** con óptica coempaquetada, fabricados con TSMC y otros socios. A más largo plazo, la luz podría conectar directamente GPU entre sí o incluso dentro del encapsulado.
## Empaquetado 3D
Además de colocar chips lado a lado (CoWoS, lección 12.5), la industria **apila chips** uno sobre otro con conexiones muy densas (unión híbrida). Ventajas: distancias más cortas, más ancho de banda y menos consumo. AMD ya apila caché sobre sus procesadores (3D V-Cache); TSMC ofrece SoIC. En el futuro, las GPU podrían tener **memoria o caché apilada** directamente encima de los núcleos y chiplets apilados de distintos nodos. El reto: sacar el **calor** de un sándwich de chips.
## Nuevos materiales y transistores
- **Transistores GAA** y **CFET** (lección 11.6).
- **Alimentación trasera** (Intel 18A, TSMC A16).
- **Sustratos de vidrio** para encapsulados más grandes y planos (Intel y otros los investigan).
- Materiales bidimensionales (como el disulfuro de molibdeno) en investigación para canales ultrafinos.
## Computación cuántica
Las **computadoras cuánticas** usan **cúbits**, que aprovechan fenómenos cuánticos (superposición y entrelazamiento) para resolver ciertos problemas (química, materiales, criptografía, optimización) mucho más rápido en teoría. Hoy son experimentales, con pocos cúbits útiles y muchos errores. NVIDIA **no fabrica** computadoras cuánticas, pero:
- ofrece **CUDA-Q**, una plataforma para programar sistemas híbridos (GPU + procesador cuántico) y **simular** computadoras cuánticas en GPU (cuQuantum);
- presentó **NVQLink** (2025) para conectar procesadores cuánticos con GPU;
- abrió un centro de investigación cuántica en Boston (anunciado en 2025).
En enero de 2025, Jensen Huang dijo que las computadoras cuánticas muy útiles podrían tardar de 15 a 30 años, lo que hizo caer las acciones de empresas cuánticas; meses después matizó su opinión. La idea de NVIDIA es que, aun cuando lleguen, las computadoras cuánticas trabajarán **junto con** GPU, no en su lugar.
! Tecnologías futuras | La fotónica mueve datos con luz y la óptica coempaquetada (NVIDIA Spectrum-X Photonics, 2025) reduce el consumo de las redes; el empaquetado 3D apila chips para más ancho de banda; nuevos transistores y sustratos siguen la miniaturización. En computación cuántica, NVIDIA no fabrica cúbits, pero ofrece CUDA-Q y conexiones GPU-cuánticas.
@ Una «RTX Ejemplo» del futuro podría tener caché apilada en 3D sobre sus núcleos, mientras sus hermanas de centro de datos se conectan con luz en lugar de cobre.
# Conmutadores con óptica coempaquetada | En GTC (marzo de 2025), NVIDIA anunció los conmutadores Spectrum-X Photonics y Quantum-X Photonics con óptica coempaquetada, y afirmó que reducen el consumo de energía de las redes y aumentan la resiliencia frente a los transceptores enchufables, con disponibilidad prevista a partir de finales de 2025 y 2026. | Comunicado de NVIDIA, GTC (18 de marzo de 2025).
% Tecnologías futuras y su estado | 2025 | Comunicados de las empresas y prensa especializada
| Tecnología | Estado en 2025 |
| Óptica coempaquetada | Primeros productos de NVIDIA y otros |
| Empaquetado 3D (unión híbrida) | En producción en algunos productos |
| Alimentación trasera | Intel 18A (2025), TSMC A16 (2026) |
| Sustratos de vidrio | En investigación y desarrollo |
| Computación cuántica útil | Experimental; años o décadas |
~ «La fotónica reemplazará pronto a los transistores.» Por ahora se usa para mover datos, no para calcular.
~ «Las computadoras cuánticas reemplazarán a las GPU.» Se espera que trabajen junto con ellas en ciertos problemas.
~ «Apilar chips no tiene problemas.» Sacar el calor es un gran reto.
* Explica a un compañero, en 6 líneas, por qué mover datos con luz ahorra energía en un centro de datos de IA. | En un clúster gigante, las GPU intercambian enormes cantidades de datos. Por cobre, las señales pierden energía y deben amplificarse a cada tramo; con luz por fibra se pierde mucho menos en distancias largas. Integrar la óptica junto al chip evita conversiones extra y transceptores enchufables, que consumen mucha energía en total cuando hay millones.
Q: ¿Qué es la óptica coempaquetada? | Un tipo de pantalla | *Integrar los componentes ópticos junto al chip del conmutador | Una lente de cámara | Un ventilador | Reduce el consumo de las redes.
Q: ¿Qué plataforma de NVIDIA permite programar sistemas híbridos GPU-cuánticos? | DLSS | *CUDA-Q | NVENC | GeForce NOW | También simula computadoras cuánticas en GPU.
VF: NVIDIA fabrica sus propias computadoras cuánticas con cúbits. | F | Ofrece software y conexiones para sistemas cuánticos de otras empresas.
Q: ¿Cuál es el principal reto del empaquetado 3D? | El color | *Sacar el calor de chips apilados | El precio de las cajas | La falta de cables | Un «sándwich» de chips se calienta mucho.
Q: ¿Qué es un cúbit? | Una GPU pequeña | *La unidad de información de una computadora cuántica | Un tipo de memoria GDDR | Un píxel | Aprovecha superposición y entrelazamiento.
= La fotónica mueve datos con luz; la óptica coempaquetada ahorra energía.
= El empaquetado 3D apila chips para más ancho de banda.
= Nuevos transistores, alimentación trasera y sustratos siguen avanzando.
= Las computadoras cuánticas son experimentales.
= NVIDIA ofrece CUDA-Q y NVQLink para trabajar junto con ellas.
& fotónica, óptica coempaquetada, empaquetado 3D, unión híbrida, computación cuántica, cúbit, CUDA-Q, sustrato de vidrio
`],
["26.5", "¿Burbuja o revolución? Debate con varias posturas", 45, true, `
? Si una empresa vale billones de dólares por expectativas, ¿qué pasa si esas expectativas no se cumplen?
> Explicar qué es una burbuja económica con ejemplos históricos.
> Presentar los argumentos a favor y en contra de que la IA sea una burbuja.
> Evaluar evidencias y separar hechos de opiniones.
## Qué es una burbuja
Una **burbuja** ocurre cuando el precio de algo (acciones, casas, tulipanes) sube muy por encima de su valor razonable, impulsado por el entusiasmo y la expectativa de que seguirá subiendo, hasta que «revienta» y cae bruscamente. Ejemplos:
- La **burbuja de las puntocom** (1995–2000): las acciones de empresas de internet se dispararon y luego cayeron; el índice NASDAQ perdió casi el 78 % entre 2000 y 2002. **Cisco**, que vendía el equipo de redes para internet, llegó a ser la empresa más valiosa del mundo en marzo de 2000 y su acción cayó más del 80 % después.
- La **burbuja inmobiliaria** de EE. UU. que llevó a la crisis de 2008.
Pero internet **sí cambió el mundo**: la burbuja fue de precios y expectativas, no de la tecnología. Muchas empresas desaparecieron y otras (Amazon, Google) se volvieron gigantes.
## Argumentos de que la IA podría ser una burbuja
- **Inversión mayor que los ingresos:** los hiperescaladores invierten cientos de miles de millones al año, mientras los ingresos directos por productos de IA son mucho menores. Algunos analistas calcularon una «brecha» de cientos de miles de millones entre la inversión y lo que la IA tendría que generar para justificarla.
- **Financiamiento circular:** acuerdos donde un proveedor invierte en un cliente que luego le compra (por ejemplo, NVIDIA invirtiendo en empresas de IA y nubes que compran sus GPU; acuerdos cruzados entre OpenAI, Oracle, AMD y NVIDIA en 2025). Esto puede inflar la demanda aparente.
- **Valoraciones altas** y concentración: unas pocas empresas tecnológicas pesan una parte enorme de los índices bursátiles.
- **Resultados empresariales desiguales:** estudios y encuestas de 2025 encontraron que muchos proyectos piloto de IA generativa en empresas no daban todavía beneficios medibles.
- **Competencia y abaratamiento:** modelos más eficientes (como los de DeepSeek en 2025) podrían reducir la necesidad de cómputo, y los chips propios bajar los precios.
## Argumentos de que es una revolución
- **Adopción rapidísima:** cientos de millones de personas usan asistentes de IA cada semana; las empresas la integran en programación, atención al cliente, búsqueda, diseño y ciencia.
- **Ingresos reales:** NVIDIA, TSMC, SK hynix y las nubes registran ingresos y utilidades enormes y verificables, no solo promesas; los ingresos de las empresas de IA crecen rápido.
- **Más usos, más demanda:** los modelos de razonamiento, los agentes y la IA física multiplican el cómputo necesario (lección 22.2); cuando la IA se abarata, se usa más (como ocurrió con la electricidad o internet).
- **Valoración apoyada en ganancias:** a diferencia de muchas puntocom, NVIDIA tiene utilidades netas enormes; su razón precio-utilidad, aunque alta, es menor que la de Cisco en 2000.
## Una postura intermedia
Muchos economistas piensan que pueden ser **ambas cosas**: una tecnología transformadora con **excesos de inversión** en algunos momentos. Podría haber correcciones fuertes en las acciones o en el gasto, sin que la IA deje de ser importante. Para NVIDIA, la pregunta clave es si la demanda de cómputo seguirá creciendo **lo bastante rápido** para justificar el ritmo actual.
## Cómo pensar críticamente
- Separa **hechos** (ingresos, inversiones anunciadas, consumo eléctrico) de **opiniones** (pronósticos).
- Revisa **quién** da la opinión y qué interés tiene.
- Mira **varias fuentes** y fechas.
- Acepta la **incertidumbre**: nadie sabe con certeza el futuro.
! Burbuja tecnológica | Aumento de precios y expectativas muy por encima del valor que la tecnología genera en ese momento, seguido de una caída brusca. Internet tuvo una burbuja (1995–2000) y aun así transformó el mundo. Sobre la IA hay posturas opuestas: burbuja por inversión excesiva y financiamiento circular, o revolución con ingresos reales y demanda creciente; muchos creen que pueden ser ambas.
@ En nuestra historia, si la inversión en IA se frenara, NVIDIA vendería menos GPU de centros de datos y su acción podría caer mucho; pero la «RTX Ejemplo» seguiría vendiéndose a jugadores y creadores, como siguió vendiéndose la tecnología de redes de Cisco después de 2000.
# Cisco en el año 2000 | En marzo de 2000, Cisco Systems, el principal proveedor de equipos de redes para internet, llegó a ser la empresa con mayor capitalización de mercado del mundo, superando los 500.000 millones de dólares. Tras el estallido de la burbuja de las puntocom, su acción perdió más del 80 % de su valor, aunque la empresa siguió siendo rentable y el uso de internet siguió creciendo. | Datos históricos del NASDAQ y prensa financiera.
% Puntocom frente a IA (comparación general) | 2025 | Resumen con datos públicos; las cifras de 2025 son aproximadas
| Aspecto | Cisco en 2000 | NVIDIA en 2025 |
| Papel | Vendía la infraestructura de internet | Vende la infraestructura de la IA |
| Utilidad neta | Positiva, mucho menor que su valor | Muy alta (72.880 millones en el AF 2025) |
| Razón precio-utilidad aproximada | más de 100 | alrededor de 40–60 según el momento |
| Riesgo | Caída de la inversión en internet | Caída de la inversión en IA |
~ «Si es una burbuja, la tecnología no sirve.» Internet tuvo una burbuja y transformó el mundo.
~ «Como NVIDIA gana mucho, no puede haber burbuja.» Las ganancias dependen de que sus clientes sigan invirtiendo.
~ «Los expertos saben qué pasará.» Hay opiniones opuestas; el futuro es incierto.
^ ¿La IA es una burbuja? | Sí: la inversión supera con mucho a los ingresos actuales y hay financiamiento circular. ; No: hay adopción masiva, ingresos reales y una demanda de cómputo que crece con nuevos usos. ; Ambas: una tecnología transformadora con periodos de exceso de inversión y correcciones.
* Escribe un texto de 10 líneas con tu postura sobre si la IA es una burbuja. Incluye al menos dos hechos con su fuente y fecha, un argumento de la postura contraria y una frase que reconozca la incertidumbre. | Una buena respuesta cita, por ejemplo, los ingresos de NVIDIA (130.497 millones en el AF 2025, 10-K) y la inversión de los hiperescaladores en 2025 (del orden de 350.000–400.000 millones, comunicados de las empresas); presenta el argumento contrario con respeto; marca claramente qué es opinión y reconoce que nadie puede predecir el resultado con certeza.
Q: ¿Qué es una burbuja económica? | Un juego | *Un aumento de precios muy por encima del valor razonable que luego cae bruscamente | Un tipo de inversión segura | Un impuesto | Ejemplo: las puntocom.
Q: ¿Qué empresa de redes fue la más valiosa del mundo en marzo de 2000 y luego cayó más del 80 %? | Intel | *Cisco | Apple | IBM | Vendía la infraestructura de internet.
VF: La burbuja de las puntocom no impidió que internet transformara el mundo. | V | Fue una burbuja de precios, no de la tecnología.
Q: ¿Qué es el «financiamiento circular» en el contexto de la IA? | Un préstamo bancario normal | *Acuerdos donde un proveedor invierte en un cliente que luego le compra | Un tipo de chip | Una forma de reciclaje | Puede inflar la demanda aparente.
Q: ¿Cuál es un argumento de que la IA es una revolución? | Que nadie la usa | *La adopción masiva y los ingresos reales y verificables de empresas como NVIDIA y TSMC | Que es barata de construir | Que no consume energía | También la demanda creciente por nuevos usos.
= Una burbuja es un aumento de precios por encima del valor razonable que luego cae.
= Internet tuvo una burbuja y aun así cambió el mundo; Cisco es el ejemplo clásico.
= A favor de burbuja: inversión mayor que los ingresos, financiamiento circular, valoraciones altas.
= A favor de revolución: adopción masiva, ingresos reales, nuevos usos.
= Piensa críticamente: hechos, fuentes, intereses e incertidumbre.
& burbuja, puntocom, Cisco, financiamiento circular, valoración, razón precio-utilidad, pensamiento crítico
`]
  ],
  extra: `
Q: ¿Cuáles son las «tres computadoras» de la IA física según NVIDIA? | CPU, GPU y RAM | *Una para entrenar, una para simular y una para ejecutar en la máquina | Celular, PC y consola | Tres GPU iguales | DGX, Omniverse y Jetson/DRIVE.
VF: La IEA proyecta que el consumo eléctrico de los centros de datos podría más que duplicarse hacia 2030. | V | De unos 415 TWh en 2024 a unos 945 TWh.
N: Si un millón de tarjetas de 250 W se usan 3 horas al día, ¿cuántos MWh consumen al día? | 750 | 0 | MWh | 1.000.000 × 250 W × 3 h = 750.000 kWh = 750 MWh.
Q: ¿Qué ventaja tiene mover datos con luz? | Es más lento | *Menos pérdidas en distancias largas y menos consumo | No necesita chips | Es más ruidoso | Por eso se usa fibra óptica.
O: Ordena de menor a mayor escala. | Una tarjeta gráfica de 250 W ; Un rack NVL72 de unos 120 kW ; Un campus de IA de 1 GW | De watts a kilowatts y gigawatts.
`
});
