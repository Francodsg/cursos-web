registrarModulo({
  id: 33, nivel: 7, quizMin: 25,
  titulo: "El gran mapa del ecosistema",
  desc: "Cierre del curso: cómo todas las empresas que estudiaste son proveedoras, clientas y competidoras a la vez, cómo fluye el dinero desde ASML hasta tu tienda, cuánto invierten los gigantes en IA, qué tendencias vienen y qué carreras existen en este mundo.",
  objetivos: ["Explicar la «coopetencia» entre las empresas del ecosistema.", "Seguir el flujo de dinero de una tarjeta gráfica y de un centro de datos.", "Comparar la inversión de los gigantes en IA.", "Analizar las tendencias de 2026 a 2030.", "Identificar carreras profesionales en el ecosistema."],
  actividad: { min: 45, titulo: "Mapa interactivo de relaciones", herramienta: "vram-ia",
    texto: "Abre el mapa del ecosistema en la herramienta 14. Selecciona cada empresa y anota con quién tiene relaciones de proveedor, cliente y competidor. Después dibuja (en papel o en el mapa) el camino del dinero de una tarjeta gráfica.",
    pasos: ["Elige NVIDIA y anota sus proveedores, clientes y competidores.", "Haz lo mismo con TSMC y con Microsoft.", "Encuentra tres parejas de empresas que sean a la vez clientes y competidoras.", "Dibuja el flujo de dinero desde el comprador hasta ASML."],
    solucion: "NVIDIA: proveedores TSMC, SK hynix, Micron, Samsung (memoria); clientes Microsoft, Amazon, Google, Meta, Tesla, Apple (poco), marcas de tarjetas; competidores AMD, Intel y los chips propios de Google, Amazon, Microsoft y Meta. TSMC: proveedores ASML y fabricantes de químicos y equipos; clientes Apple, NVIDIA, AMD, Qualcomm, Intel, Google, Amazon; competidores Samsung e Intel Foundry. Microsoft: proveedores NVIDIA, AMD, Intel; clientes empresas y OpenAI; competidores Amazon y Google en la nube. Parejas: Samsung–Apple (proveedor de pantallas y memoria y competidor en celulares); Amazon–NVIDIA (cliente y competidor con Trainium); Intel–TSMC (cliente y competidor en fabricación). Flujo: el comprador paga a la tienda → la tienda a la marca de la tarjeta → la marca a NVIDIA (chip) y a los fabricantes de memoria → NVIDIA a TSMC → TSMC a ASML y otros proveedores de equipos." },
  lecciones: [
["33.1", "Proveedores, clientes y competidores a la vez («coopetencia»)", 45, true, `
? ¿Cómo puede Samsung venderle piezas a Apple y al mismo tiempo competir con el iPhone?
> Definir la coopetencia.
> Identificar relaciones de proveedor, cliente y competidor entre las empresas del curso.
> Explicar por qué las empresas aceptan colaborar con sus rivales.
## Qué es la coopetencia
**Coopetencia** es cuando dos empresas **cooperan y compiten** a la vez. En el ecosistema de la tecnología es la regla, no la excepción, porque nadie puede hacerlo todo: diseñar chips, fabricarlos, hacer la memoria, las máquinas de litografía, el software y los servicios en la nube.
[[ecosistema]]
## Ejemplos del curso
- **Samsung y Apple:** Samsung le vende pantallas OLED y memoria a Apple, y al mismo tiempo compite con el iPhone con sus Galaxy (M29, M30).
- **NVIDIA y las nubes:** Microsoft, Amazon, Google y Meta son los mayores clientes de NVIDIA, pero diseñan chips propios (Maia, Trainium, TPU, MTIA) para necesitarla menos (lección 25.4).
- **Intel y TSMC:** Intel compite con TSMC con Intel Foundry, pero le encarga a TSMC parte de sus propios chips (M28).
- **AMD y NVIDIA:** compiten en GPU y aceleradores, pero ambas dependen de TSMC y de la memoria HBM de SK hynix, Samsung y Micron.
- **Microsoft y OpenAI:** Microsoft invirtió miles de millones en OpenAI y usa sus modelos, pero también compite con productos propios; en 2025 redefinieron su acuerdo.
- **Google y Apple:** Google paga a Apple por ser el buscador de Safari, y compiten con Android frente a iOS.
- **Tesla y Samsung:** Samsung fabrica chips para Tesla y también vende baterías y chips a otros fabricantes de autos.
## Por qué aceptan colaborar
- **Especialización:** es más barato comprarle a quien lo hace mejor (por ejemplo, la fabricación de TSMC).
- **Escala:** un proveedor que sirve a todos tiene volumen para invertir (por ejemplo, ASML).
- **Dependencia mutua:** el proveedor necesita al cliente tanto como el cliente al proveedor.
- **Cubrir riesgos:** tener varios proveedores evita depender de uno solo (por ejemplo, Meta compra GPU de NVIDIA y de AMD).
## Los riesgos
- **Fugas de información:** un proveedor que también compite puede aprender secretos; por eso existen contratos estrictos y equipos separados («murallas chinas»).
- **Poder de negociación:** quien controla una pieza única (por ejemplo, ASML con EUV, TSMC con los nodos avanzados, NVIDIA con CUDA) puede imponer precios.
- **Regulación:** las autoridades vigilan que las alianzas no se conviertan en monopolios.
## Cuello de botella y poder
En el mapa del ecosistema, el poder lo tiene quien controla un **cuello de botella**: algo que casi nadie más puede hacer. Hoy los más claros son las **máquinas EUV** (solo ASML), la **fabricación de vanguardia** (sobre todo TSMC), el **empaquetado avanzado CoWoS** (TSMC), la **memoria HBM** (tres empresas) y el **software CUDA** (NVIDIA).
! Coopetencia | Relación en la que dos empresas cooperan y compiten a la vez. En el ecosistema es la regla: Samsung y Apple, NVIDIA y las nubes, Intel y TSMC. Las empresas colaboran por especialización, escala y dependencia mutua; el poder lo tiene quien controla un cuello de botella (EUV, fabricación de vanguardia, CoWoS, HBM, CUDA).
@ La «RTX Ejemplo» es un resumen de la coopetencia: su chip lo diseña NVIDIA y lo fabrica TSMC (que también fabrica para AMD, su rival), su memoria la hace Micron, SK hynix o Samsung (que también compite con NVIDIA en otros chips), y la vende una marca socia que también vende tarjetas de AMD.
# Intel le encarga chips a TSMC | Intel, que compite con TSMC con su negocio Intel Foundry, encargó a TSMC la fabricación de partes importantes de sus procesadores para portátiles Lunar Lake (2024), como el chip de cómputo hecho en el proceso N3B de TSMC. | Anuncios de Intel sobre Lunar Lake (2024).
% Relaciones entre algunas empresas | 2025 | Elaboración del curso con información de los módulos 27 a 32
| Pareja | Cooperan en | Compiten en |
| Samsung y Apple | Pantallas y memoria | Celulares |
| NVIDIA y Amazon | GPU para AWS | Chips de IA (Trainium) |
| Intel y TSMC | Fabricación de chips de Intel | Fabricación para terceros |
| Google y Apple | Buscador de Safari | Android frente a iOS |
| Microsoft y OpenAI | Inversión y modelos | Productos de IA |
^ ¿La coopetencia es buena para los consumidores? | Sí: la especialización baja costos y mejora la tecnología para todos ; No: pocas empresas controlan cuellos de botella y pueden subir los precios
~ «Las empresas solo compiten o solo colaboran.» A menudo hacen ambas cosas a la vez.
~ «NVIDIA no tiene competidores.» Compite con AMD, Intel y los chips propios de sus clientes.
~ «Un proveedor siempre es más débil que su cliente.» ASML y TSMC tienen enorme poder de negociación.
* Elige una pareja de empresas que no esté en la tabla y explica en qué cooperan y en qué compiten. | Ejemplos: AMD y Microsoft (AMD diseña los chips de Xbox y vende GPU MI300X a Azure; compiten muy poco). Qualcomm y Apple (Qualcomm le vende módems a Apple; Apple diseña su propio módem C1 para reemplazarlo). Meta y Google (ambos compran GPU de NVIDIA; compiten en publicidad digital y en IA).
Q: ¿Qué es la coopetencia? | Una fusión | *Cooperar y competir a la vez | Un monopolio | Un impuesto | Es la regla en el ecosistema.
Q: ¿Por qué Microsoft, Amazon, Google y Meta diseñan chips propios? | Para venderlos a NVIDIA | *Para depender menos de NVIDIA y bajar costos | Porque NVIDIA se los pidió | Para minar | Aun así compran muchas GPU.
VF: Intel compite con TSMC y al mismo tiempo le encarga la fabricación de algunos de sus chips. | V | Por ejemplo, partes de Lunar Lake.
Q: ¿Cuál de estos es un cuello de botella del ecosistema? | Los teclados | *Las máquinas EUV de ASML | Los cables USB | Las cajas de cartón | Solo ASML las fabrica.
Z: Señala en el mapa del ecosistema a la empresa que fabrica los chips de NVIDIA y AMD. | ecosistema | tsmc | TSMC fabrica para ambas rivales.
= La coopetencia es cooperar y competir a la vez.
= En el ecosistema es la regla: casi todas las empresas son proveedoras, clientas y rivales.
= Colaboran por especialización, escala y dependencia mutua.
= Los riesgos son las fugas de información y el poder de negociación.
= El poder está en los cuellos de botella: EUV, fabricación, CoWoS, HBM y CUDA.
& coopetencia, cuello de botella, proveedor, cliente, competidor, chip propio, CoWoS, CUDA
`],
["33.2", "Flujos de dinero: de ASML hasta el usuario final", 45, true, `
? Si pagas unos 18.500 pesos por una tarjeta gráfica, ¿a cuántas empresas llega una parte de tu dinero?
> Seguir el flujo de dinero de una tarjeta gráfica de consumo.
> Seguir el flujo de dinero de un centro de datos de IA.
> Identificar dónde se concentran los márgenes.
## El camino de una tarjeta gráfica
[[flujo]]
El dinero va en sentido **contrario** a los productos. El producto va de las minas y fábricas hacia ti; el dinero va de ti hacia atrás:
- Pagas a la **tienda** (y el **IVA** al gobierno).
- La tienda paga a la **marca** de la tarjeta (ensambladora).
- La marca paga a **NVIDIA** por el chip, a **Micron, SK hynix o Samsung** por la memoria y a muchos proveedores por la placa, el disipador y los componentes, y a la fábrica de ensamblaje.
- NVIDIA paga a **TSMC** por fabricar el chip y a empresas de empaquetado y pruebas.
- TSMC paga a **ASML**, Applied Materials, Lam Research, Tokyo Electron y KLA por las máquinas, y a proveedores de obleas, químicos y gases.
- Todos pagan salarios, electricidad, impuestos y patentes (por ejemplo, Arm, Synopsys y Cadence por herramientas de diseño).
## Un ejemplo con números
Con la herramienta de costos (lección 14.6) vimos que, con supuestos del curso, una «RTX Ejemplo» de unos **1.000 dólares** finales puede repartirse así: el chip cuesta fabricarlo unos **178 dólares**, NVIDIA vende el conjunto de chip y memoria a la marca en unos **445**, la marca vende a la tienda en unos **756**, la tienda la vende en unos **863** antes de impuestos y el **IVA** (16 % en México) lleva el total a unos **1.001 dólares** (unos 18.500 pesos o 870 euros). Son cifras ilustrativas: los costos reales son secretos.
## El camino de un centro de datos de IA
[[ecosistema]]
- Los **usuarios** pagan suscripciones (por ejemplo, a un chatbot) o las **empresas** pagan por usar la nube.
- Las **empresas de IA** (OpenAI, Anthropic, xAI) pagan a las **nubes** (Microsoft, Amazon, Google, Oracle) o compran sistemas directamente.
- Las nubes y grandes empresas pagan a **NVIDIA** (o AMD, Broadcom) por sistemas completos, a fabricantes de servidores (Dell, Supermicro, Foxconn, Quanta), redes, energía y terrenos.
- NVIDIA paga a **TSMC** (chips y CoWoS) y a **SK hynix, Micron y Samsung** (HBM).
- TSMC y los fabricantes de memoria pagan a **ASML** y a los demás proveedores de equipos.
Además, mucho dinero viene de **inversionistas**: las empresas de IA reciben inversiones de Microsoft, Amazon, Google, NVIDIA y fondos, y usan una parte para pagar cómputo, que a veces vuelve a los mismos inversionistas. Algunos analistas critican estos **acuerdos circulares** porque podrían inflar la demanda.
## Dónde se concentran los márgenes
- **Muy altos:** NVIDIA (margen bruto de alrededor de 75 %), ASML (alrededor de 51 %), TSMC (alrededor de 56–59 %) y el software.
- **Medios:** fabricantes de memoria (muy cíclicos: altos en auge, pérdidas en crisis).
- **Bajos:** ensambladoras de tarjetas y servidores, tiendas y logística (márgenes de pocos puntos).
Esta «curva de sonrisa» (*smile curve*) dice que el valor se concentra en el **diseño y la tecnología clave** (un extremo) y en la **marca y los servicios** (el otro), mientras que el ensamblaje del medio deja poco margen.
! Flujos de dinero | El dinero va en sentido contrario a los productos: del comprador a la tienda, la marca, NVIDIA y los fabricantes de memoria, TSMC y finalmente ASML y otros proveedores de equipos. En la IA, de usuarios y empresas a las nubes, a NVIDIA y a TSMC. Los márgenes se concentran en el diseño y la tecnología clave (NVIDIA, ASML, TSMC), no en el ensamblaje.
@ De los unos 1.000 dólares de la «RTX Ejemplo», alrededor de 138 se van en IVA, unos 107 a la tienda y la logística, unos 311 a la marca y sus proveedores de placa, disipador y ensamblaje, y unos 445 al paquete de chip y memoria que vende NVIDIA; de lo de NVIDIA, una parte llega a TSMC y, de ahí, a ASML.
# Los acuerdos circulares de 2025 | En septiembre y octubre de 2025, NVIDIA anunció su intención de invertir hasta 100.000 millones de dólares en OpenAI conforme esta desplegara sistemas de NVIDIA, y AMD anunció un acuerdo con OpenAI que incluía opciones sobre acciones de AMD. Diversos analistas señalaron que estos acuerdos «circulares» podían hacer que parte del dinero invertido regresara como compras de chips. | Comunicados de NVIDIA, AMD y OpenAI (septiembre y octubre de 2025) y análisis de prensa financiera.
% Margen bruto aproximado por eslabón | 2024 | Informes anuales de cada empresa (año fiscal más reciente, aproximado)
| Eslabón | Empresa de ejemplo | Margen bruto |
| Diseño de chips | NVIDIA | alrededor de 75 % |
| Fabricación | TSMC | alrededor de 56 % |
| Equipos | ASML | alrededor de 51 % |
| Ensamblaje de servidores | Supermicro | alrededor de 13 % |
| Venta minorista de electrónica | Best Buy | alrededor de 22 % |
~ «El precio que pagas es lo que cuesta fabricar la tarjeta.» Incluye márgenes de varias empresas, logística e impuestos.
~ «Las ensambladoras ganan lo mismo que NVIDIA.» Sus márgenes son mucho menores.
~ «El dinero de la IA viene solo de los usuarios.» Mucho viene de inversionistas.
* Usa la herramienta de costos (herramienta 11) y cambia el margen de NVIDIA de 60 % a 40 %. ¿Cuánto baja el precio final? ¿Quién deja de ganar ese dinero? | Con los supuestos del curso, el precio de NVIDIA baja de unos 445 a unos 297 dólares y el precio final baja de unos 1.001 a unos 782 dólares (unos 219 menos, porque los márgenes de la marca, la tienda y el IVA se aplican en cadena). NVIDIA deja de ganar unos 148 dólares por tarjeta; la marca, la tienda y el gobierno (IVA) también reciben menos.
O: Ordena el flujo del dinero de una tarjeta gráfica, desde ti hasta el final. | Comprador ; Tienda ; Marca de la tarjeta ; NVIDIA ; TSMC ; ASML | El dinero va en sentido contrario al producto.
Q: ¿Qué dice la «curva de sonrisa»? | Que todos ganan igual | *Que el valor se concentra en el diseño y la tecnología clave y en la marca y servicios, y poco en el ensamblaje | Que las tiendas ganan más | Que nadie gana | El ensamblaje tiene márgenes bajos.
VF: Las ensambladoras de servidores tienen márgenes brutos mucho menores que NVIDIA. | V | Por ejemplo, alrededor de 13 % frente a 75 %.
Q: ¿Qué son los «acuerdos circulares» que critican algunos analistas? | Acuerdos de reciclaje | *Inversiones que regresan como compras de chips del inversionista | Contratos de 12 meses | Préstamos bancarios | Por ejemplo, entre NVIDIA y OpenAI.
N: Si una tarjeta cuesta 863 USD antes de IVA y el IVA es 16 %, ¿cuál es el precio final? (redondea a entero) | 1001 | 1 | USD | 863 × 1,16 ≈ 1.001 USD.
= El dinero va en sentido contrario a los productos.
= En una tarjeta, pasa por tienda, marca, NVIDIA, TSMC y ASML.
= En la IA, pasa por nubes, NVIDIA, TSMC y memoria.
= Parte del dinero de la IA viene de inversionistas.
= Los márgenes se concentran en el diseño y la tecnología clave.
& flujo de dinero, curva de sonrisa, margen bruto, ensambladora, IVA, acuerdo circular, centro de datos, cadena de valor
`],
["33.3", "La carrera de la IA: cuánto invierten los gigantes", 40, false, `
? ¿Cuánto dinero gastan al año las grandes tecnológicas en centros de datos?
> Comparar la inversión de capital de los gigantes tecnológicos.
> Explicar por qué invierten tanto en IA.
> Analizar el debate sobre una posible burbuja.
## La inversión de capital
La **inversión de capital** (*capex*, lección 27.5) es el dinero que una empresa gasta en bienes duraderos: terrenos, edificios, servidores, GPU, redes y equipos eléctricos. Desde **2023**, la de las grandes tecnológicas se disparó por la IA.
- **Microsoft:** unos 55.700 millones de dólares en su año fiscal 2024 (que terminó en junio) y unos 88.000 millones en el AF2025, incluidos arrendamientos.
- **Amazon:** unos 83.000 millones en 2024 y más de 100.000 millones previstos para 2025.
- **Alphabet:** unos 52.500 millones en 2024 y una previsión de unos 91.000–93.000 millones para 2025.
- **Meta:** unos 39.200 millones en 2024 y unos 70.000–72.000 millones previstos para 2025.
En conjunto, las cuatro superaron los **230.000 millones** de dólares en 2024 y se proyectaba que rebasaran los **350.000 millones** en 2025. Una gran parte va a GPU y sistemas de **NVIDIA**, lo que explica sus ingresos récord (M23).
## Otros grandes proyectos
- **Stargate:** proyecto anunciado en enero de 2025 por OpenAI, SoftBank, Oracle y MGX para invertir hasta 500.000 millones de dólares en centros de datos en EE. UU.
- **xAI:** su supercomputadora Colossus en Memphis.
- **Gobiernos:** programas de «IA soberana» en Europa, Medio Oriente, India y Japón (lección 26.6).
## Por qué invierten tanto
- **Demanda:** clientes que quieren entrenar y usar modelos de IA; la nube crece.
- **Miedo a quedarse atrás:** los directivos dicen que el riesgo de invertir poco es mayor que el de invertir de más.
- **Ventaja de escala:** quien tenga más cómputo puede entrenar mejores modelos.
- **Mejores productos actuales:** la IA mejora la publicidad (Meta, Google), la nube (Amazon, Microsoft) y los asistentes.
## El límite: la energía
Los centros de datos de IA consumen enormes cantidades de **electricidad**. La Agencia Internacional de Energía estimó en 2025 que el consumo de los centros de datos del mundo podría **duplicarse** para 2030 hasta unos 945 TWh. Por eso las empresas firman acuerdos con plantas nucleares (por ejemplo, Microsoft con la planta Three Mile Island, rebautizada, en 2024) y compran baterías y turbinas de gas.
## ¿Es una burbuja?
- **Argumentos a favor de que sí:** inversiones mayores que los ingresos que hoy genera la IA generativa; acuerdos circulares; comparaciones con la burbuja de las punto com de 2000, cuando se instaló mucha más fibra óptica de la necesaria.
- **Argumentos en contra:** las empresas que invierten son muy rentables y pagan con sus propias ganancias; la demanda de cómputo supera la oferta; la IA ya genera ingresos en la nube y la publicidad.
Nadie lo sabe con certeza. Lo que sí es seguro es que el ciclo de los semiconductores ha tenido auges y caídas (lección 23.4).
! La carrera de la IA | Microsoft, Amazon, Alphabet y Meta invirtieron más de 230.000 millones de dólares en 2024 y se proyectaba más de 350.000 millones en 2025, sobre todo en centros de datos de IA, gran parte en sistemas de NVIDIA. Invierten por la demanda, el miedo a quedarse atrás y la escala; los límites son la energía y la duda de si es una burbuja.
@ Cada gran centro de datos de IA usa cientos de miles de GPU «hermanas mayores» de la «RTX Ejemplo»; si el gasto de los gigantes cae, los ingresos de NVIDIA y de toda su cadena de suministro también caerían.
# Stargate | El 21 de enero de 2025, OpenAI, SoftBank, Oracle y MGX anunciaron en la Casa Blanca el proyecto Stargate, con el objetivo de invertir hasta 500.000 millones de dólares en infraestructura de IA en EE. UU. en cuatro años, con NVIDIA, Microsoft y Arm como socios tecnológicos. Su primer centro está en Abilene, Texas. | Anuncio de OpenAI (21 de enero de 2025).
% Inversión de capital de los gigantes | 2024 | Informes anuales de cada empresa (millones de USD, aproximado; Microsoft, año fiscal a junio de 2024)
| Empresa | Inversión de capital | Previsión siguiente año |
| Amazon | 83.000 | más de 100.000 |
| Microsoft | 55.700 | unos 88.000 (AF2025) |
| Alphabet | 52.500 | unos 91.000–93.000 |
| Meta | 39.200 | unos 70.000–72.000 |
^ ¿La inversión en IA es una burbuja? | Sí: se invierte mucho más de lo que la IA generativa gana hoy, y hay acuerdos circulares ; No: las empresas que invierten son muy rentables y la demanda supera la oferta
~ «La IA solo cuesta en software.» Requiere edificios, GPU, redes y mucha electricidad.
~ «Todas las inversiones van a NVIDIA.» Una gran parte, pero también a terrenos, energía, redes, servidores y chips propios.
~ «Es seguro que es una burbuja.» Es un debate abierto.
* Suma la inversión de capital de 2024 de las cuatro empresas de la tabla. Compárala con los ingresos de Data Center de NVIDIA en su AF2025 (unos 115.200 millones). ¿Qué fracción podría haber ido a NVIDIA? | 83.000 + 55.700 + 52.500 + 39.200 = 230.400 millones. Los ingresos de Data Center de NVIDIA equivalen a la mitad de esa cifra, aunque NVIDIA también vende a otros clientes (Oracle, empresas de IA, gobiernos). Una parte muy grande de la inversión de estos gigantes fue a NVIDIA.
N: Suma la inversión de capital: 83.000 + 55.700 + 52.500 + 39.200 (millones). | 230400 | 1 | millones | Unos 230.400 millones.
Q: ¿Qué es la inversión de capital (capex)? | El sueldo de los empleados | *El dinero gastado en bienes duraderos como edificios, servidores y GPU | Los impuestos | Las ventas | Se disparó por la IA.
VF: El proyecto Stargate se anunció en enero de 2025 con una meta de hasta 500.000 millones de dólares. | V | Con OpenAI, SoftBank, Oracle y MGX.
Q: ¿Cuál es un límite importante para los centros de datos de IA? | Los teclados | *La electricidad | El papel | Los cables HDMI | Su consumo podría duplicarse para 2030.
Q: ¿Qué empresa tuvo la mayor inversión de capital en 2024 en la tabla? | Meta | Alphabet | *Amazon | Microsoft | Unos 83.000 millones.
= La inversión de capital de los gigantes se disparó por la IA.
= Superó los 230.000 millones en 2024 y crecería en 2025.
= Gran parte va a sistemas de NVIDIA.
= La energía es un límite importante.
= Si es una burbuja es un debate abierto.
& inversión de capital, centro de datos, Stargate, IA soberana, burbuja, consumo eléctrico, hiperescalador, ciclo de semiconductores
`],
["33.4", "Tendencias 2026–2030", 40, false, `
? ¿Cómo serán las tarjetas gráficas y la IA cuando termines la universidad?
> Describir las tendencias tecnológicas de los próximos años.
> Explicar las tendencias del mercado y la geopolítica.
> Distinguir entre pronósticos y hechos.
## Aviso
Esta lección trata de **tendencias y pronósticos**, no de hechos. Las empresas anuncian planes que pueden cambiar. Lo que sigue se basa en anuncios públicos hasta 2025 y en análisis de la industria.
## Tecnología de chips
- **Nodos más pequeños:** TSMC planea producir en volumen **N2** (2 nm, con transistores **GAA** de nanohojas) desde fines de 2025 y **A16** (con alimentación por la parte trasera) hacia 2026–2027; Intel apuesta por **18A** y Samsung por su 2 nm.
- **High-NA EUV:** las nuevas máquinas de ASML (EXE) para nodos más allá de 2 nm, cada una de unos 350–400 millones de dólares.
- **Chiplets y empaquetado 3D:** en lugar de un solo chip enorme, varios chips conectados (lecciones 12.5 y 25.3). El empaquetado (CoWoS, SoIC) será tan importante como la fabricación.
- **Memoria:** **HBM4** (2025–2026), con más ancho de banda; GDDR7 en tarjetas de consumo.
- **Óptica integrada:** conexiones con luz en lugar de cobre entre chips (*co-packaged optics*), que NVIDIA anunció para sus conmutadores en 2025.
## Las GPU y la IA
- **Hoja de ruta de NVIDIA:** tras Blackwell (2024) y Blackwell Ultra (2025), anunció **Rubin** (2026) y **Rubin Ultra** (2027), y después **Feynman**, con un ritmo de una generación por año.
- **Más inferencia:** el uso de modelos (respuestas, agentes, razonamiento) crecerá más que el entrenamiento, lo que favorece chips más eficientes y especializados.
- **IA en dispositivos:** más NPU en computadoras y celulares (PC con Copilot+, Apple Intelligence) y modelos pequeños que corren localmente.
- **Renderizado neuronal en videojuegos:** más cuadros e imágenes generados por IA (DLSS 4 con generación múltiple de cuadros, lección 18.4) y sombreadores neuronales.
## Mercado y geopolítica
- **Más competencia:** AMD (MI400), chips propios de las nubes y nuevas empresas.
- **Controles de exportación** entre EE. UU. y China y el impulso de China a sus propios chips (Huawei Ascend, SMIC).
- **Fábricas en más países:** TSMC en Arizona, Japón y Alemania; Intel y Samsung en EE. UU.; leyes de chips en EE. UU. y la Unión Europea (M26).
- **Energía:** los centros de datos buscarán energía nuclear, renovable y baterías; la eficiencia por vatio será clave.
## Cómo leer un pronóstico
- ¿Quién lo hace y qué interés tiene?
- ¿Qué fecha tiene y con qué datos?
- ¿Es un anuncio de producto, una estimación de analistas o una opinión?
- ¿Qué tendría que pasar para que no se cumpla?
! Tendencias 2026–2030 | Se esperan nodos de 2 nm y menores (GAA, alimentación trasera, High-NA EUV), chiplets y empaquetado 3D, memoria HBM4, óptica integrada, una nueva generación de GPU de NVIDIA cada año (Rubin, Feynman), más inferencia e IA en dispositivos, más competencia, controles de exportación y fábricas en más países. Son pronósticos, no hechos.
@ Una futura sucesora de la «RTX Ejemplo» podría usar un chip de un nodo de 2 nm o 3 nm, memoria GDDR7 más rápida y generar con IA la mayoría de los píxeles que ves en pantalla.
# La hoja de ruta anual de NVIDIA | En Computex 2024 y en GTC 2025, Jensen Huang presentó una hoja de ruta con una nueva arquitectura por año: Blackwell (2024), Blackwell Ultra (2025), Rubin (2026), Rubin Ultra (2027) y Feynman (2028). | Presentaciones de NVIDIA en Computex (junio de 2024) y GTC (marzo de 2025).
% Hojas de ruta anunciadas | 2025 | Anuncios públicos de cada empresa (sujetos a cambios)
| Empresa | Producto o tecnología | Año previsto |
| TSMC | N2 (2 nm) en volumen | 2025–2026 |
| TSMC | A16 (alimentación trasera) | 2026–2027 |
| NVIDIA | Rubin | 2026 |
| NVIDIA | Feynman | 2028 |
| SK hynix | HBM4 | 2025–2026 |
| AMD | Instinct MI400 | 2026 |
~ «Lo que anuncia una empresa siempre se cumple a tiempo.» Muchos planes se retrasan o cambian.
~ «La ley de Moore terminó y los chips ya no mejorarán.» Mejoran por otras vías: chiplets, empaquetado, arquitectura y software.
~ «En 2030 solo existirán chips de NVIDIA.» Se espera más competencia.
* Elige una tendencia de esta lección y escribe un pronóstico propio para 2030 con: qué pasará, por qué, quién gana y qué podría hacer que no se cumpla. | Ejemplo: «En 2030, la mayoría de las computadoras portátiles tendrán NPU capaces de ejecutar modelos de lenguaje localmente, porque es más barato y privado que usar la nube. Ganarían Qualcomm, Apple, AMD e Intel. No se cumpliría si los modelos útiles siguen siendo demasiado grandes para la memoria de las portátiles.»
Q: ¿Qué tipo de transistores usa el nodo N2 de TSMC? | Planares | FinFET | *GAA de nanohojas | De vacío | Rodean el canal por todos lados.
Q: ¿Cuál es la arquitectura de NVIDIA anunciada para 2026? | Pascal | Hopper | *Rubin | Kepler | Seguida por Rubin Ultra y Feynman.
VF: Los pronósticos de esta lección son hechos comprobados. | F | Son tendencias y planes que pueden cambiar.
Q: ¿Qué es la óptica integrada (co-packaged optics)? | Lentes para gafas | *Conexiones con luz en lugar de cobre, integradas junto a los chips | Pantallas OLED | Cámaras de celular | NVIDIA la anunció para conmutadores.
Q: ¿Qué pregunta conviene hacerse al leer un pronóstico? | ¿Tiene muchas imágenes? | *¿Quién lo hace y qué interés tiene? | ¿Es largo? | ¿Está en inglés? | También la fecha y los datos.
= Vienen nodos de 2 nm, GAA, alimentación trasera y High-NA EUV.
= El empaquetado y los chiplets serán tan importantes como la fabricación.
= NVIDIA lanza una arquitectura por año (Rubin, Feynman).
= Crecen la inferencia, la IA en dispositivos y la competencia.
= Los pronósticos deben leerse con espíritu crítico.
& GAA, alimentación trasera, High-NA EUV, chiplet, HBM4, óptica integrada, Rubin, NPU
`],
["33.5", "Carreras profesionales en el ecosistema", 35, false, `
? ¿Qué puedes estudiar si quieres trabajar haciendo chips, GPU o IA?
> Identificar los principales perfiles profesionales del ecosistema.
> Relacionar cada perfil con lo que se estudia.
> Planear tus siguientes pasos de aprendizaje.
## Perfiles técnicos
- **Diseño de chips (front-end):** describe circuitos con lenguajes como **Verilog** o **VHDL**, diseña arquitecturas y verifica que funcionen (la verificación ocupa a muchos ingenieros). Se estudia **ingeniería electrónica, eléctrica o en computación**.
- **Diseño físico (back-end):** convierte el diseño en el plano del chip (colocación, rutas, tiempos, consumo) con herramientas de **Synopsys** y **Cadence**.
- **Ingeniería de procesos en fábricas:** litografía, grabado, depósito, rendimiento (*yield*). Se estudia **física, química, ciencia de materiales o ingeniería química**.
- **Equipos de semiconductores:** diseño y mantenimiento de máquinas (ASML, Applied Materials): **mecatrónica, óptica, física**.
- **Empaquetado y pruebas:** ensamble, CoWoS, pruebas eléctricas; muchas plantas están en Asia y crecen en México y otros países.
- **Hardware de tarjetas:** diseño de placas (PCB), alimentación (VRM), térmica y ensamblaje.
- **Software de sistemas:** **controladores (drivers)**, compiladores, CUDA, firmware. Se estudia **ingeniería en sistemas o ciencias de la computación** (C, C++).
- **IA y aprendizaje automático:** entrenar y optimizar modelos (Python, PyTorch, matemáticas). **Ciencias de la computación, matemáticas, ciencia de datos.**
- **Gráficos y videojuegos:** motores, sombreadores, renderizado (C++, HLSL, matemáticas, física).
- **Centros de datos:** redes, energía, enfriamiento, operación de clústeres.
## Perfiles de negocio
- **Gestión de producto y proyectos**, **cadena de suministro y compras** (lección 13), **ventas técnicas**, **marketing**, **finanzas y análisis de la industria**, **derecho** (patentes, comercio internacional y regulación) y **políticas públicas**.
## En México, España y América Latina
- **México:** diseño y verificación de chips en Guadalajara (Intel, entre otros), ensamblaje de servidores y electrónica en Jalisco, Chihuahua y Nuevo León, y el impulso a centros de diseño y empaquetado.
- **España:** programas de microelectrónica (PERTE Chip), centros de investigación y diseño en Barcelona, Madrid y Valencia.
- **Costa Rica:** una planta de ensamble y pruebas de Intel desde 1997.
- **Trabajo remoto:** el software, la IA y el análisis se pueden hacer desde cualquier país.
## Cómo empezar
- Domina las bases: **matemáticas, física, programación e inglés técnico** (la mayoría de la documentación está en inglés).
- Practica: **Python**, luego **C/C++**; prueba PyTorch o un motor de videojuegos; aprende un poco de **Verilog** con simuladores gratuitos.
- Haz **proyectos** y publícalos (un portafolio vale mucho).
- Busca concursos, olimpiadas, prácticas profesionales y comunidades.
- Sigue aprendiendo: la tecnología cambia cada año.
! Carreras del ecosistema | Hay carreras técnicas (diseño de chips, diseño físico, procesos de fábrica, equipos, empaquetado, hardware, software de sistemas, IA, gráficos, centros de datos) y de negocio (producto, cadena de suministro, ventas, finanzas, derecho, políticas públicas). Las bases son matemáticas, física, programación, inglés técnico y proyectos propios.
@ La «RTX Ejemplo» necesitó a miles de personas: arquitectos de GPU, verificadores, ingenieros de procesos en Taiwán, técnicos de ASML, diseñadores de placas, programadores de drivers, compradores, vendedores y abogados.
# El centro de Intel en Guadalajara | Intel opera desde hace décadas un centro de diseño en Guadalajara, Jalisco, donde ingenieros mexicanos trabajan en diseño, validación y pruebas de chips y plataformas. | Información pública de Intel México.
% Perfiles y qué estudiar | 2025 | Elaboración del curso
| Perfil | Qué se estudia | Herramientas típicas |
| Diseño de chips | Ingeniería electrónica o en computación | Verilog, simuladores |
| Procesos de fábrica | Física, química, materiales | Estadística, control de procesos |
| Software de sistemas | Computación o sistemas | C, C++, CUDA |
| IA | Computación, matemáticas, datos | Python, PyTorch |
| Cadena de suministro | Ingeniería industrial, negocios | Hojas de cálculo, planeación |
~ «Solo los ingenieros trabajan en la industria de chips.» También hay finanzas, derecho, ventas y políticas públicas.
~ «Hay que vivir en EE. UU. o Taiwán.» Hay oportunidades en México, España, Costa Rica y de forma remota.
~ «Hay que saberlo todo desde el inicio.» Se empieza con bases sólidas y proyectos.
* Elige un perfil profesional de esta lección y escribe un plan de un año: qué aprenderás cada trimestre y qué proyecto harás al final. | Ejemplo (IA): trimestre 1, Python y álgebra lineal; trimestre 2, cálculo y probabilidad con un curso de aprendizaje automático; trimestre 3, PyTorch y un modelo pequeño en GPU; trimestre 4, un proyecto publicado (por ejemplo, un clasificador de imágenes) con su documentación.
Q: ¿Qué lenguaje se usa para describir circuitos en el diseño de chips? | HTML | *Verilog | Excel | SQL | También VHDL.
Q: ¿Qué se estudia normalmente para trabajar en procesos de fábrica de chips? | Solo idiomas | *Física, química o ciencia de materiales | Solo diseño gráfico | Solo derecho | Litografía, grabado, depósito.
VF: Una carrera en la industria de chips también puede ser en finanzas, derecho o cadena de suministro. | V | Hay muchos perfiles de negocio.
Q: ¿Qué herramientas se usan para el diseño físico de chips? | Photoshop | *Las de Synopsys y Cadence | Word | Blender | Colocación, rutas y tiempos.
Q: ¿Qué recomienda la lección para empezar? | Esperar | *Dominar matemáticas, física, programación e inglés técnico y hacer proyectos | Comprar la GPU más cara | Memorizar precios | Un portafolio vale mucho.
= Hay muchas carreras técnicas en el ecosistema.
= También hay carreras de negocio, derecho y políticas públicas.
= México, España y Costa Rica tienen industria y oportunidades.
= Las bases: matemáticas, física, programación e inglés técnico.
= Los proyectos propios y el aprendizaje continuo abren puertas.
& Verilog, diseño físico, verificación, ingeniería de procesos, empaquetado, controlador, aprendizaje automático, portafolio
`]
  ],
  extra: `
Q: ¿Quién tiene más poder de negociación en el ecosistema? | Quien vende más barato | *Quien controla un cuello de botella que casi nadie más puede ofrecer | Quien tiene más tiendas | Quien hace más anuncios | Por ejemplo, ASML con EUV.
VF: En una tarjeta gráfica, el dinero fluye en el mismo sentido que el producto. | F | Fluye en sentido contrario: del comprador hacia los proveedores.
Q: ¿Qué empresa tiene el margen bruto más alto en la tabla de la lección 33.2? | Supermicro | Best Buy | ASML | *NVIDIA | Alrededor de 75 %.
Q: ¿Cuál de estas es una tendencia de chips para 2026–2030? | Volver a las válvulas de vacío | *Chiplets y empaquetado 3D | Eliminar la memoria | Dejar de usar litografía | El empaquetado será clave.
Q: ¿Qué perfil profesional trabaja con drivers, compiladores y CUDA? | Ingeniería de procesos | *Software de sistemas | Marketing | Derecho | Se usa C y C++.
`
});
