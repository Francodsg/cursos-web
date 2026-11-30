registrarModulo({
  id: 14, nivel: 3, quizMin: 25,
  titulo: "Geopolítica y costos",
  desc: "Los chips se volvieron un asunto de seguridad nacional. Aquí estudiamos el papel de Taiwán, los controles de exportación de EE. UU. hacia China, las políticas industriales de varios países, las nuevas fábricas fuera de Asia, cuánto cuesta realmente un chip y una tarjeta, y los riesgos naturales y políticos de la cadena.",
  objetivos: ["Explicar la importancia estratégica de Taiwán y el «escudo de silicio».", "Describir los controles de exportación de chips hacia China y sus efectos en NVIDIA.", "Comparar las políticas industriales de EE. UU., Europa, Japón, Corea, India y China.", "Construir un desglose aproximado del costo de una tarjeta gráfica.", "Evaluar los riesgos naturales y geopolíticos de la cadena."],
  actividad: { min: 50, titulo: "Desglose del costo de la RTX Ejemplo", herramienta: "costo",
    texto: "Usa la herramienta «Desglose de costo» con los valores iniciales (que corresponden a la «RTX Ejemplo», ficticia). Después cambia uno por uno los supuestos y observa cómo cambia el precio final en pesos mexicanos y en euros.",
    pasos: ["Anota el precio final con los valores iniciales.", "Sube el costo de la oblea a 25.000 USD: ¿cuánto cambia el precio?", "Sube el margen de NVIDIA del 60 % al 70 %: ¿cuánto cambia?", "Cambia el impuesto de 16 % (México) a 21 % (España).", "Escribe qué supuesto influye más y por qué."],
    solucion: "Con los valores iniciales, el chip fabricado cuesta unos 178 USD (incluido el empaque); NVIDIA lo vende en unos 445 USD; la marca gasta unos 680 USD y vende la tarjeta en unos 756 USD; la tienda la vende en unos 863 USD y el cliente paga alrededor de 1.000 USD con 16 % de impuesto (unos 18.500 MXN o 870 €). Subir la oblea a 25.000 USD encarece el chip unos 72 USD y el precio final unos 265 USD. Subir el margen de NVIDIA al 70 % sube el precio final unos 218 USD. Con 21 % de impuesto (España) el precio sube unos 43 USD. Los dos supuestos que más mueven el precio son el costo de la oblea y el margen de NVIDIA, porque ambos actúan sobre el chip, la pieza más cara, y después se multiplican por los márgenes de la marca, la tienda y los impuestos." },
  lecciones: [
["14.1", "Taiwán, China y el «escudo de silicio»", 45, true, `
? ¿Por qué una isla de 23 millones de habitantes es tan importante para la economía de todo el mundo?
> Explicar la concentración de la fabricación avanzada en Taiwán.
> Describir el contexto político entre Taiwán y China.
> Analizar la idea del «escudo de silicio» y sus críticas.
## Una isla indispensable
**Taiwán** fabrica la gran mayoría de los chips lógicos más avanzados del mundo, gracias a TSMC: chips de iPhone, procesadores de AMD y Apple, y las GPU de NVIDIA para juegos e IA. También tiene empresas clave de encapsulado (ASE), diseño (MediaTek) y ensamblaje de servidores (Foxconn, Quanta, Wistron). Estudios como el de la SIA y BCG estimaban que alrededor del **90 %** de la capacidad de fabricación por debajo de 10 nm estaba en Taiwán (con datos de 2019); aunque está cambiando con nuevas fábricas en otros países, la dependencia sigue siendo enorme.
## El contexto político
Taiwán se gobierna de forma independiente desde 1949, cuando el gobierno de la República de China se trasladó a la isla al terminar la guerra civil china. La **República Popular China** considera a Taiwán parte de su territorio y no descarta el uso de la fuerza para la «reunificación». EE. UU. mantiene una política de «ambigüedad estratégica»: no reconoce formalmente a Taiwán como país independiente, pero le vende armas y ha advertido contra un cambio del statu quo por la fuerza. En los últimos años, China ha hecho grandes ejercicios militares alrededor de la isla.
## El «escudo de silicio»
La expresión **escudo de silicio** (*silicon shield*) se popularizó con un libro del periodista Craig Addison (2001). La idea: como el mundo, incluidos China y EE. UU., depende tanto de los chips taiwaneses, un ataque a Taiwán sería tan costoso para todos que la industria funciona como una protección.
## Las críticas
- Algunos analistas creen que el escudo **se debilita** si EE. UU., Japón y Europa construyen fábricas propias, porque el mundo dependería menos de Taiwán.
- Otros piensan que el escudo podría ser un **incentivo** para que alguien quiera controlar esas fábricas.
- Muchos expertos señalan que las fábricas de TSMC **no funcionarían** sin los proveedores, máquinas, software y técnicos extranjeros: tomar las fábricas no significaría poder operarlas.
- Un bloqueo o un conflicto tendrían consecuencias gigantes: Bloomberg Economics estimó en 2024 que una guerra por Taiwán podría costarle a la economía mundial alrededor de **10 billones de dólares** (cerca del 10 % del PIB mundial).
## La respuesta de las empresas
- **TSMC** construye fábricas en EE. UU., Japón y Alemania (lección 14.4), aunque mantiene en Taiwán sus nodos más avanzados y su investigación.
- **NVIDIA, Apple y AMD** piden más capacidad fuera de Taiwán, aunque cueste más.
- Los gobiernos impulsan políticas industriales para reducir la dependencia (lección 14.3).
! Escudo de silicio | Idea de que la enorme dependencia mundial de los chips fabricados en Taiwán disuade un conflicto en la isla, porque sería devastador para todos. Es debatida: puede debilitarse con fábricas en otros países y no garantiza la paz.
@ El chip de la «RTX Ejemplo» se fabrica en Taiwán, como la mayoría de las GPU del mundo. Si algo interrumpiera la producción en la isla, no habría una fábrica alternativa capaz de hacerlo durante años.
# El costo de un conflicto | En enero de 2024, Bloomberg Economics estimó que una guerra por Taiwán costaría alrededor de 10 billones de dólares, cerca del 10 % del PIB mundial, más que la crisis financiera de 2008 o la pandemia, en buena parte por la interrupción de los chips. Un bloqueo tendría un costo menor, pero igualmente enorme. | Bloomberg Economics, enero de 2024.
% Taiwán en la cadena de semiconductores | 2025 | SIA y BCG; informes de las empresas
| Etapa | Peso de Taiwán |
| Fabricación lógica por debajo de 10 nm | alrededor del 90 % (datos de 2019; bajando poco a poco) |
| Fundición mundial (ingresos) | más del 60 % (TSMC) |
| Encapsulado y prueba | primer lugar mundial (ASE) |
| Ensamblaje de servidores de IA | Foxconn, Quanta, Wistron (en Taiwán y otros países) |
~ «Si Taiwán dejara de producir, otros países lo reemplazarían en meses.» Tomaría años construir capacidad equivalente.
~ «El escudo de silicio garantiza que no habrá conflicto.» Es una idea debatida, no una garantía.
~ «Las fábricas podrían operarse sin sus proveedores.» Dependen de máquinas, software, repuestos y técnicos de todo el mundo.
^ ¿Protege a Taiwán su industria de chips? | Sí: la dependencia mundial hace que un conflicto sea demasiado costoso para todos. ; No del todo: puede convertirse en un objetivo y el escudo se debilita si otros países fabrican sus propios chips. ; Depende: es un factor más entre la política, la diplomacia y el equilibrio militar.
* Escribe un párrafo equilibrado que explique por qué Taiwán es importante para la tecnología mundial y cuáles son los riesgos, presentando al menos dos posturas sobre el «escudo de silicio». | Debe incluir: concentración de TSMC y de la fabricación avanzada; contexto político con China y la ambigüedad de EE. UU.; la idea del escudo; las críticas (debilitamiento por diversificación, posible incentivo, dependencia de proveedores extranjeros); el costo estimado de un conflicto.
Q: ¿Qué empresa explica gran parte del peso de Taiwán en la fabricación avanzada? | Samsung | Intel | *TSMC | Micron | TSMC fabrica la mayoría de los chips más avanzados.
Q: ¿Qué es el «escudo de silicio»? | Un tipo de chip | *La idea de que la dependencia mundial de los chips de Taiwán disuade un conflicto | Una fábrica en EE. UU. | Un sistema de refrigeración | Es una idea debatida.
VF: Según Bloomberg Economics (2024), una guerra por Taiwán podría costar alrededor del 10 % del PIB mundial. | V | Unos 10 billones de dólares.
Q: ¿Cuál es una crítica a la idea del escudo de silicio? | Que los chips no son importantes | *Que se debilita si otros países construyen fábricas propias | Que Taiwán no fabrica chips | Que solo hay una fábrica | La diversificación reduce la dependencia.
Q: ¿Qué hace TSMC para reducir el riesgo geográfico? | Cerrar sus fábricas | *Construir fábricas en EE. UU., Japón y Alemania | Mudarse a China | Dejar de fabricar | Aunque mantiene lo más avanzado en Taiwán.
= Taiwán fabrica la gran mayoría de los chips más avanzados.
= China considera a Taiwán parte de su territorio; EE. UU. mantiene la ambigüedad estratégica.
= El escudo de silicio sostiene que la dependencia disuade un conflicto.
= Es debatido: puede debilitarse y no garantiza la paz.
= Un conflicto costaría alrededor del 10 % del PIB mundial, según estimaciones.
& Taiwán, escudo de silicio, TSMC, geopolítica, ambigüedad estratégica, diversificación
`],
["14.2", "Controles de exportación de EE. UU. y los chips para China", 45, true, `
? ¿Por qué NVIDIA tuvo que crear versiones «recortadas» de sus GPU para venderlas en China?
> Describir los controles de exportación de EE. UU. sobre chips y máquinas desde 2022.
> Explicar cómo respondieron NVIDIA y China.
> Analizar el impacto en los negocios de NVIDIA y en la industria china.
## Por qué existen
EE. UU. considera que los chips avanzados y la IA son clave para la **seguridad nacional** y la competencia militar y económica con China. Desde 2018–2019 empezó a restringir la venta de tecnología a empresas chinas como **Huawei**, y desde **2022** a la venta de **chips de IA avanzados** y de **máquinas** para fabricar chips. Los controles los administra la Oficina de Industria y Seguridad (BIS) del Departamento de Comercio.
## Las principales reglas
- **Octubre de 2022:** se prohibió vender a China GPU con un rendimiento y una velocidad de conexión por encima de ciertos umbrales, como la **A100** y la **H100**, y también máquinas para fabricar chips avanzados. Se limitó que ciudadanos estadounidenses trabajaran en fábricas avanzadas chinas.
- **Respuesta de NVIDIA:** creó la **A800** y la **H800**, versiones con conexiones más lentas que cumplían las reglas.
- **Octubre de 2023:** EE. UU. endureció los umbrales y la A800, la H800 y otras quedaron prohibidas. NVIDIA diseñó la **H20**, con mucho menos poder de cálculo.
- **Abril de 2025:** el gobierno exigió licencia también para la **H20**; NVIDIA informó un cargo de unos 4.500 millones de dólares por inventario y compromisos relacionados.
- **Mediados de 2025:** se informó que el gobierno de EE. UU. volvería a conceder licencias para la H20 con un acuerdo poco común: las empresas pagarían al gobierno un porcentaje de esas ventas. Al mismo tiempo, autoridades chinas pidieron a sus empresas evitar la H20.
Las reglas cambian con frecuencia; esta lección resume lo publicado hasta 2025.
## Qué significó para NVIDIA
China (incluido Hong Kong) llegó a representar más del 20 % de los ingresos de NVIDIA en algunos años; en el año fiscal 2025 fueron unos 17.000 millones de dólares, alrededor del 13 %. Las restricciones redujeron esa proporción y dejaron espacio para competidores chinos. Jensen Huang ha dicho públicamente que las restricciones pueden **acelerar** el desarrollo de chips chinos.
## La respuesta de China
- **Huawei** desarrolló aceleradores de IA propios (serie **Ascend**, como el 910B y el 910C), fabricados en parte por SMIC.
- Otras empresas (Cambricon, Hygon, Biren, Moore Threads) diseñan GPU y aceleradores.
- China invirtió decenas de miles de millones en su industria (fondo estatal «Big Fund», lección 14.3) y restringió exportaciones de minerales como el galio y el germanio (lección 13.2).
- Ha habido casos de **contrabando** de GPU restringidas a través de otros países.
## El debate
Unos sostienen que los controles frenan el avance militar y de IA de China; otros, que dañan a las empresas estadounidenses, impulsan a la industria china y son difíciles de hacer cumplir. Es uno de los temas más discutidos de la geopolítica tecnológica.
! Controles de exportación | Reglas del gobierno de EE. UU. (desde 2022) que prohíben o exigen licencia para vender a China chips de IA por encima de ciertos umbrales y máquinas para fabricar chips avanzados. NVIDIA respondió con versiones recortadas (A800, H800, H20), que después también fueron restringidas.
@ En nuestra historia, la «RTX Ejemplo» es una tarjeta de juegos con un rendimiento por debajo de los umbrales, así que puede venderse en China. Pero su versión para centros de datos necesita revisar las reglas vigentes antes de cada envío.
# El cargo por la H20 | En su informe del primer trimestre del año fiscal 2026 (mayo de 2025), NVIDIA informó un cargo de unos 4.500 millones de dólares relacionado con el exceso de inventario y obligaciones de compra de la H20, después de que el gobierno de EE. UU. exigiera una licencia para exportarla a China en abril de 2025, y dijo que no pudo entregar otros 2.500 millones en ventas de ese producto en el trimestre. | NVIDIA, informe trimestral (mayo de 2025).
% Cronología de los controles | 2025 | Comunicados del Departamento de Comercio de EE. UU. y de NVIDIA
| Fecha | Medida | Respuesta |
| Octubre de 2022 | Se restringen A100, H100 y máquinas avanzadas | NVIDIA lanza A800 y H800 |
| Octubre de 2023 | Se endurecen los umbrales | NVIDIA diseña la H20 |
| Abril de 2025 | Se exige licencia para la H20 | Cargo de unos 4.500 millones de USD |
| Mediados de 2025 | Se informa que vuelven las licencias con un pago al gobierno | China pide a sus empresas evitar la H20 |
~ «China no puede fabricar ningún chip de IA.» Huawei y otras empresas fabrican aceleradores propios, aunque con desventajas.
~ «Los controles solo afectan a China.» Afectan los ingresos de NVIDIA, AMD, ASML y otras empresas.
~ «Las reglas son fijas.» Cambian con frecuencia según la política de cada gobierno.
^ ¿Funcionan los controles de exportación? | Sí: retrasan el acceso de China a la IA más avanzada y a las máquinas de punta. ; No: impulsan a la industria china, dañan a las empresas estadounidenses y hay contrabando. ; En parte: frenan a corto plazo, pero a largo plazo pueden acelerar la independencia tecnológica china.
* Haz una línea de tiempo con los controles de 2022 a 2025 y, para cada uno, anota qué hizo NVIDIA y qué hizo China. | 2022: prohibición de A100/H100 → NVIDIA crea A800/H800; China impulsa a Huawei y su industria. 2023: se endurecen las reglas → NVIDIA crea la H20; China invierte más y restringe galio y germanio. 2025: licencia para la H20 → NVIDIA registra un cargo; después vuelven licencias con pago al gobierno; China desalienta la compra de la H20 y promueve los Ascend de Huawei.
Q: ¿Qué GPU de NVIDIA se prohibió vender a China en octubre de 2022? | RTX 4090 | *A100 y H100 | GTX 1080 | Jetson | Superaban los umbrales de rendimiento.
Q: ¿Qué hizo NVIDIA tras las primeras restricciones? | Cerró en China | *Creó versiones con conexiones más lentas, como la A800 y la H800 | Compró una fábrica en China | Dejó de vender GPU | Cumplían las reglas de 2022.
VF: En abril de 2025 el gobierno de EE. UU. empezó a exigir licencia también para exportar la H20 a China. | V | NVIDIA registró un cargo de unos 4.500 millones de dólares.
Q: ¿Qué empresa china desarrolla los aceleradores de IA Ascend? | Alibaba | *Huawei | Xiaomi | BYD | Son la principal alternativa china.
Q: ¿Qué oficina de EE. UU. administra los controles de exportación de chips? | La NASA | *La Oficina de Industria y Seguridad (BIS) del Departamento de Comercio | La FIFA | El Banco Mundial | La BIS publica las reglas.
= EE. UU. restringe desde 2022 la venta a China de GPU de IA y máquinas avanzadas.
= NVIDIA respondió con A800, H800 y H20, que también se fueron restringiendo.
= Las reglas cambian con frecuencia; en 2025 hubo cargos y luego nuevas licencias.
= China impulsa a Huawei (Ascend) y otras empresas, y restringe minerales.
= El debate sobre su eficacia sigue abierto.
& control de exportaciones, BIS, H20, A800, Huawei Ascend, China, contrabando
`],
["14.3", "Políticas industriales: CHIPS Act, UE, Japón, Corea, India", 40, false, `
? ¿Por qué los gobiernos pagan miles de millones a empresas privadas para que construyan fábricas de chips?
> Describir la ley CHIPS de EE. UU. y sus principales apoyos.
> Comparar las políticas de la Unión Europea, Japón, Corea del Sur, India y China.
> Analizar los beneficios y críticas de los subsidios.
## La lógica de la política industrial
Una **política industrial** es un conjunto de apoyos del gobierno (subsidios, créditos fiscales, préstamos, compras públicas) para impulsar un sector estratégico. Tras la escasez de 2021 y las tensiones con China, muchos gobiernos concluyeron que depender de otros países para los chips era un **riesgo** para su economía y su seguridad. Como una fábrica de punta cuesta más de 20.000 millones de dólares y producir en EE. UU. o Europa es más caro que en Asia, ofrecieron dinero para atraerlas.
## Estados Unidos: la ley CHIPS
La **CHIPS and Science Act**, firmada el **9 de agosto de 2022**, destinó unos **52.700 millones de dólares** a la industria de semiconductores, incluidos unos **39.000 millones** en incentivos directos para fábricas, además de un **crédito fiscal del 25 %** a la inversión en manufactura de chips. Algunos apoyos anunciados (2024):
- **Intel:** hasta unos 7.860 millones en subsidios para fábricas en Arizona, Ohio, Nuevo México y Oregón.
- **TSMC:** hasta 6.600 millones para Arizona.
- **Micron:** hasta unos 6.100 millones para Idaho y Nueva York.
- **Samsung:** hasta unos 4.750 millones para Texas.
En **agosto de 2025**, el gobierno de EE. UU. convirtió parte de los apoyos a Intel en una **participación accionaria** de alrededor del 10 % de la empresa, un cambio inusual en la política estadounidense (lección 28.6).
## Unión Europea
La **Ley Europea de Chips** (*European Chips Act*), vigente desde septiembre de 2023, busca movilizar más de **43.000 millones de euros** de inversión pública y privada, con la meta de duplicar la participación de Europa en la producción mundial hasta el 20 % en 2030, meta que muchos consideran difícil. Proyectos: TSMC y socios en Dresde (Alemania), STMicroelectronics e Infineon en varios países. Intel suspendió en 2024–2025 sus fábricas planeadas en Magdeburgo (Alemania) y Polonia.
## Japón
Japón aprobó subsidios por billones de yenes: apoyó la fábrica de TSMC en **Kumamoto** (JASM) y la empresa **Rapidus**, que busca fabricar chips de 2 nm en Hokkaido con tecnología de IBM.
## Corea del Sur
Corea del Sur ofrece grandes **créditos fiscales** (la llamada ley K-Chips) y planea un enorme complejo de semiconductores cerca de Seúl, con inversiones de Samsung y SK hynix durante décadas.
## India
La **Misión de Semiconductores de India** ofrece apoyos de alrededor de 10.000 millones de dólares. Proyectos: una planta de encapsulado de **Micron** en Gujarat y una fábrica del grupo **Tata** con la taiwanesa PSMC en Dholera.
## China
China lleva décadas impulsando su industria. Su fondo estatal de inversión en circuitos integrados («Big Fund») lanzó en **mayo de 2024** una tercera fase de unos **47.500 millones de dólares**, la mayor hasta ahora.
## Críticas y dudas
- ¿Se gasta bien el dinero público? ¿Se crean suficientes empleos por cada dólar?
- ¿Habrá **exceso de capacidad** si todos construyen al mismo tiempo?
- Faltan **ingenieros y técnicos** en EE. UU. y Europa.
- Los costos de operar son mayores, lo que puede encarecer los chips.
! Política industrial de semiconductores | Apoyos públicos (subsidios, créditos fiscales, participación accionaria) para atraer fábricas de chips por razones económicas y de seguridad. Ejemplos: la ley CHIPS de EE. UU. (2022, 52.700 millones de USD), la Ley Europea de Chips (2023), los apoyos de Japón, Corea del Sur, India y el «Big Fund» de China.
@ En nuestra historia, una parte de los chips EX104 de la «RTX Ejemplo» podría fabricarse en Arizona, en una planta construida con apoyo de la ley CHIPS. Costaría un poco más, pero reduciría el riesgo de depender solo de Taiwán.
# La firma de la ley CHIPS | El presidente de EE. UU. firmó la CHIPS and Science Act el 9 de agosto de 2022, con 52.700 millones de dólares para la investigación, la fabricación y el desarrollo de la fuerza laboral de semiconductores, y un crédito fiscal a la inversión del 25 %. El Departamento de Comercio anunció los primeros acuerdos grandes en 2024. | Casa Blanca (agosto de 2022) y Departamento de Comercio de EE. UU. (2024).
% Políticas de semiconductores por región | 2025 | Comunicados de gobiernos; montos aproximados
| Región | Política | Monto aproximado |
| EE. UU. | CHIPS and Science Act (2022) | 52.700 millones de USD + crédito fiscal del 25 % |
| Unión Europea | Ley Europea de Chips (2023) | más de 43.000 millones de euros (público y privado) |
| Japón | Subsidios a TSMC Kumamoto y Rapidus | billones de yenes |
| Corea del Sur | Créditos fiscales (K-Chips) y complejo industrial | créditos fiscales de hasta el 25–30 % para grandes empresas |
| India | Misión de Semiconductores | unos 10.000 millones de USD |
| China | Big Fund (fase 3, 2024) | unos 47.500 millones de USD |
~ «Los subsidios hacen que los chips sean más baratos.» Producir fuera de Asia suele ser más caro; los subsidios compensan parte de esa diferencia.
~ «Basta con dinero para tener una industria de chips.» También hacen falta ingenieros, proveedores y años de experiencia.
~ «Solo EE. UU. subsidia chips.» Casi todas las economías grandes lo hacen.
* Compara dos políticas de la lección (por ejemplo, EE. UU. y la UE) en una tabla: monto, meta, proyectos principales y críticas. | EE. UU.: 52.700 millones de USD y 25 % de crédito fiscal; meta: traer fabricación avanzada; proyectos: TSMC Arizona, Intel, Samsung Texas, Micron; críticas: costos, falta de técnicos, participación en Intel. UE: más de 43.000 millones de euros; meta: 20 % de la producción mundial en 2030; proyectos: Dresde (TSMC), STMicroelectronics, Infineon; críticas: meta difícil, cancelación de Intel en Alemania y Polonia.
Q: ¿Cuándo se firmó la ley CHIPS de EE. UU.? | 2019 | *2022 | 2024 | 2026 | El 9 de agosto de 2022.
Q: ¿Aproximadamente cuánto dinero destinó la ley CHIPS a la industria de semiconductores? | 5.000 millones de USD | *52.700 millones de USD | 1 billón de USD | 500 millones de USD | Más un crédito fiscal del 25 %.
VF: En 2025 el gobierno de EE. UU. tomó una participación de alrededor del 10 % en Intel. | V | Convirtiendo parte de los apoyos en acciones.
Q: ¿Qué meta tiene la Ley Europea de Chips? | Cerrar las fábricas | *Llegar al 20 % de la producción mundial en 2030 | Prohibir los chips asiáticos | Fabricar solo memorias | Muchos la consideran difícil.
Q: ¿Qué empresa estadounidense construye una planta de encapsulado en Gujarat, India? | NVIDIA | *Micron | Apple | Tesla | Es parte de la Misión de Semiconductores de India.
= Los gobiernos ven los chips como estratégicos y subsidian fábricas.
= EE. UU.: ley CHIPS (2022) con 52.700 millones de USD y crédito fiscal del 25 %.
= UE, Japón, Corea, India y China también tienen grandes programas.
= En 2025 EE. UU. tomó una participación en Intel.
= Críticas: uso del dinero público, exceso de capacidad y falta de técnicos.
& política industrial, CHIPS Act, Ley Europea de Chips, subsidio, crédito fiscal, Big Fund, Rapidus
`],
["14.4", "Nuevas fábricas: Arizona, Kumamoto, Dresde", 35, false, `
? ¿Es igual fabricar un chip en Taiwán que en Arizona?
> Describir las nuevas fábricas de TSMC fuera de Taiwán.
> Explicar los retos de costo, personal y cultura de trabajo.
> Evaluar el avance de la diversificación hasta 2025.
## TSMC sale de Taiwán
Durante décadas, TSMC fabricó casi todo en Taiwán. Desde 2020, presionada por clientes y gobiernos, anunció fábricas en tres países:
- **Arizona (EE. UU.):** en Phoenix, la **Fab 21**. La primera fase empezó a producir en volumen chips de **4 nm** a finales de 2024, con clientes como Apple, AMD y NVIDIA. TSMC anunció fases para nodos de 3 nm y 2 nm y, en **marzo de 2025**, elevó su compromiso total de inversión en EE. UU. a unos **165.000 millones de dólares**, incluidas más fábricas, plantas de empaquetado avanzado y un centro de investigación.
- **Kumamoto (Japón):** la empresa **JASM** (TSMC junto con Sony, Denso y Toyota) abrió su primera fábrica en **febrero de 2024**, en tiempo récord, para chips de 12 a 28 nm usados en sensores de imagen, autos y electrónica. Se planeó una segunda fábrica.
- **Dresde (Alemania):** la empresa **ESMC** (TSMC con el 70 %, y Bosch, Infineon y NXP con el 10 % cada una) empezó su construcción en **agosto de 2024**, con producción prevista hacia 2027, para chips de 12 a 28 nm para autos e industria. Recibió unos 5.000 millones de euros de subsidios.
## Los retos
- **Costos:** construir y operar en EE. UU. es más caro que en Taiwán por salarios, permisos, construcción y cadena de proveedores. TSMC ha dicho que sus márgenes en el extranjero son menores.
- **Personal:** faltan técnicos e ingenieros con experiencia; TSMC envió a cientos de trabajadores de Taiwán a capacitar a los locales. Hubo retrasos y tensiones con sindicatos de la construcción en Arizona.
- **Cultura de trabajo:** TSMC es conocida por jornadas intensas y disponibilidad 24/7; adaptar ese modelo a otros países generó fricciones, según reportes de prensa y de exempleados.
- **Cadena local:** muchos proveedores de químicos, gases y repuestos tuvieron que instalarse también cerca de las nuevas fábricas.
## Los resultados
A pesar de los retrasos iniciales, TSMC informó que el **rendimiento** de su fábrica de Arizona en 2024–2025 era comparable al de sus fábricas en Taiwán. En **octubre de 2025**, NVIDIA celebró la primera oblea de GPU Blackwell producida en Arizona. Sin embargo, los nodos **más avanzados** y la mayor parte del **empaquetado CoWoS** siguieron concentrados en Taiwán durante 2025, y la producción en el extranjero era todavía una fracción pequeña del total.
## Otras empresas
- **Samsung** construye una fábrica en **Taylor, Texas**, con retrasos; en 2025 anunció el contrato con Tesla para chips que se fabricarán allí.
- **Intel** amplía en Arizona y Oregón, y retrasó su fábrica en Ohio.
- **Micron** construye en Idaho y Nueva York.
! Diversificación geográfica | Construcción de fábricas fuera de Taiwán (TSMC en Arizona, Kumamoto y Dresde; Samsung en Texas; Intel y Micron en EE. UU.) para reducir el riesgo de concentración. Cuesta más y enfrenta retos de personal, pero en 2025 ya producía chips avanzados en EE. UU.
@ En nuestra historia, una parte de los chips EX104 se fabrica en Arizona. Luego viajan a Taiwán para encapsularse, porque la capacidad de empaquetado en EE. UU. todavía es pequeña: diversificar una sola etapa no basta.
# La primera oblea Blackwell en EE. UU. | En octubre de 2025, NVIDIA y TSMC presentaron en Phoenix la primera oblea de GPU Blackwell producida en la fábrica de TSMC en Arizona. Jensen Huang lo describió como un hito para la fabricación de chips de IA en EE. UU. | Comunicados de NVIDIA y TSMC (octubre de 2025).
% Fábricas de TSMC fuera de Taiwán | 2025 | Comunicados de TSMC, JASM y ESMC
| Lugar | Socios | Nodos | Estado (2025) |
| Arizona, EE. UU. | TSMC | 4 nm; luego 3 y 2 nm | Producción desde finales de 2024 |
| Kumamoto, Japón | Sony, Denso, Toyota | 12–28 nm | Abrió en febrero de 2024 |
| Dresde, Alemania | Bosch, Infineon, NXP | 12–28 nm | En construcción; producción hacia 2027 |
~ «Ya no dependemos de Taiwán.» Lo más avanzado y el empaquetado siguen concentrados allí.
~ «Fabricar en EE. UU. cuesta lo mismo.» Cuesta más por salarios, construcción y proveedores.
~ «Las fábricas extranjeras hacen chips de peor calidad.» TSMC informó rendimientos comparables en Arizona.
* Haz una tabla de ventajas y desventajas de fabricar chips en Arizona frente a Taiwán, desde el punto de vista de NVIDIA. | Ventajas en Arizona: menor riesgo geopolítico, cercanía a clientes de EE. UU., apoyo de la ley CHIPS, imagen política favorable. Desventajas: mayor costo, menos personal experto, empaquetado todavía en Taiwán, nodos más avanzados llegan después. En Taiwán: menor costo, más experiencia y todo el ecosistema junto, pero más riesgo de concentración.
Q: ¿Dónde está la fábrica de TSMC en EE. UU.? | Texas | *Arizona | Nueva York | California | En Phoenix (Fab 21).
Q: ¿Con qué empresas japonesas se asoció TSMC en Kumamoto? | Nintendo y Honda | *Sony, Denso y Toyota | Canon y Nikon | Panasonic y Hitachi | La empresa conjunta se llama JASM.
VF: En marzo de 2025 TSMC elevó su compromiso de inversión en EE. UU. a unos 165.000 millones de dólares. | V | Incluye más fábricas, empaquetado y un centro de investigación.
Q: ¿Qué etapa siguió concentrada en Taiwán en 2025? | El diseño | *Los nodos más avanzados y la mayor parte del empaquetado CoWoS | La venta en tiendas | El cuarzo | La diversificación es parcial.
Q: ¿Cuál es un reto de las fábricas en EE. UU.? | Exceso de técnicos | *Costos más altos y falta de personal con experiencia | Falta de electricidad en Arizona | Que no hay clientes | TSMC envió personal de Taiwán a capacitar.
= TSMC construye en Arizona, Kumamoto y Dresde.
= Arizona produce chips de 4 nm desde finales de 2024; NVIDIA hizo allí obleas Blackwell en 2025.
= Los retos: costos, personal, cultura de trabajo y proveedores.
= Lo más avanzado y el empaquetado siguen en Taiwán.
= Samsung, Intel y Micron también construyen en EE. UU.
& TSMC Arizona, JASM, ESMC, Kumamoto, Dresde, diversificación, Fab 21
`],
["14.5", "Cuánto cuesta una oblea, un chip y una tarjeta: desglose", 50, true, `
? Si el chip de una tarjeta de 600 dólares cuesta fabricar unos 100 o 200 dólares, ¿a dónde se va el resto del dinero?
> Estimar el costo de una oblea, de un chip y de una tarjeta.
> Construir un desglose del precio final, de la fábrica a la tienda.
> Identificar qué supuestos influyen más en el precio.
## Lo que no se publica
Las empresas **no publican** cuánto les cuesta cada producto: es información confidencial. Lo que sabemos viene de **estimaciones** de analistas, filtraciones y cálculos con datos públicos. En esta lección usamos cifras aproximadas y razonables, y la herramienta «Desglose de costo» te permite cambiarlas. Lo importante es entender la **lógica**, no memorizar números.
## Paso 1: la oblea
Según estimaciones de analistas publicadas en 2024–2025, una oblea de 300 mm cuesta a los clientes de TSMC del orden de:
- 7 nm: unos 10.000 dólares;
- 5 nm (y sus variantes de 4 nm): unos 16.000–18.000 dólares;
- 3 nm: unos 18.000–20.000 dólares;
- 2 nm: alrededor de 30.000 dólares, según reportes.
## Paso 2: el chip
Con el tamaño del chip y el rendimiento se calcula el costo de cada chip bueno (lección 10.5):
- Un chip de 380 mm² con 0,08 defectos por cm² y una oblea de 17.000 dólares: unos 151 chips brutos, un rendimiento de alrededor del 74 % y unos 111 chips buenos → unos **150 dólares** por chip, más unos 25 de empaque y prueba.
- Un chip de 750 mm² puede costar más de 500 dólares.
## Paso 3: lo que cobra NVIDIA
NVIDIA no vende el chip a costo. Su **margen bruto** total ronda el **70–75 %** (lección 23.4), aunque es menor en GeForce que en centros de datos. Si vende el chip con un margen del 60 %, un chip de 175 dólares se vende en unos 437. Ese margen paga investigación, software, drivers y ganancia.
## Paso 4: la tarjeta de la marca socia
La marca (ASUS, MSI…) compra el chip (casi siempre junto con la memoria) y añade:
- **memoria**: 16 GB de GDDR7 a unos 8 dólares por GB (estimación variable) = unos 128 dólares;
- **placa y componentes** (VRM, condensadores, conectores): 40–60 dólares;
- **disipador y ventiladores**: 30–60 dólares;
- **ensamblaje, pruebas, caja y accesorios**: 25–40 dólares;
- su **margen**: suele ser bajo, del 5 al 15 % (lección 15.5).
## Paso 5: logística, tienda e impuestos
- **Transporte y aranceles**: unos pocos por ciento.
- **Margen del distribuidor y de la tienda**: del 5 al 15 %.
- **Impuestos al consumidor**: por ejemplo, IVA del **16 % en México** o del **21 % en España** (en EE. UU. el impuesto a la venta varía por estado y no se incluye en el precio de lista).
## El resultado
Con los valores de la herramienta, una tarjeta de gama media-alta puede terminar en alrededor de 1.000 dólares para el cliente, de los cuales el **chip fabricado** es menos del 20 % y la **ganancia bruta de NVIDIA** una parte importante. Por eso se dice que en una tarjeta gráfica moderna el mayor «costo» para la marca es el chip que compra a NVIDIA.
! Desglose del precio | Precio final ≈ costo del chip (oblea ÷ chips buenos + empaque) → margen de NVIDIA → memoria, placa, disipador y ensamblaje de la marca → margen de la marca → logística → margen de la tienda → impuestos. Los costos exactos no se publican; se trabaja con estimaciones.
@ Con la herramienta, la «RTX Ejemplo» (ficticia) cuesta unos 178 dólares de chip fabricado y unos 128 de memoria, y llega al cliente en alrededor de 1.000 dólares con impuestos: unos 18.500 pesos mexicanos u 870 euros con los tipos de cambio de ejemplo.
# Precios de las obleas | Medios especializados y analistas (por ejemplo, reportes citados por DigiTimes y Tom's Hardware en 2024–2025) estimaron que TSMC cobraba alrededor de 18.000–20.000 dólares por oblea de 3 nm y que las de 2 nm superarían los 30.000 dólares. TSMC no publica sus precios por oblea. | Estimaciones de la industria publicadas en 2024–2025; TSMC no confirma precios.
% Desglose aproximado de una tarjeta de gama media-alta | Estimación del curso | Valores de ejemplo de la herramienta «Desglose de costo»; no son datos de ninguna empresa
| Concepto | USD aproximados |
| Chip fabricado (incluido el empaque) | 178 |
| Ganancia bruta de NVIDIA sobre el chip | 267 |
| Memoria (16 GB) | 128 |
| Placa, disipador, accesorios y ensamblaje | 107 |
| Ganancia de la marca, logística y tienda | unos 183 |
| Impuestos (16 %) | unos 138 |
| Precio final | unos 1.000 |
~ «El precio de una tarjeta es el costo de sus piezas.» Incluye investigación, software, márgenes de varias empresas, logística e impuestos.
~ «Las marcas socias ganan la mayor parte.» Sus márgenes suelen ser bajos; la mayor ganancia está en el chip.
~ «Los precios por oblea son públicos.» Son estimaciones; TSMC no los publica.
* Con la herramienta «Desglose de costo», cambia el área del chip de 380 a 250 mm² sin tocar lo demás. ¿Cuánto baja el precio final? Explica por qué los chips más pequeños hacen tarjetas mucho más baratas. | Al bajar a 250 mm², salen más chips por oblea y con mejor rendimiento, así que el chip cuesta mucho menos (de unos 150 a unos 80–90 dólares). Como el margen de NVIDIA se aplica sobre ese costo, el ahorro se multiplica: el precio final baja varios cientos de dólares.
N: Una oblea cuesta 17.000 dólares y salen 100 chips buenos. ¿Cuánto cuesta cada chip bueno? | 170 | 1 | USD | 17.000 ÷ 100 = 170 dólares.
Q: ¿Por qué las cifras de costo de una tarjeta son estimaciones? | Porque cambian cada minuto | *Porque las empresas no publican sus costos por producto | Porque nadie sabe sumar | Porque son secretas por ley | Se calculan con datos públicos y filtraciones.
VF: En una tarjeta gráfica moderna, la marca socia suele tener márgenes bajos y el chip de NVIDIA es su mayor costo. | V | La mayor ganancia está en el chip.
N: Si una tarjeta cuesta 700 USD antes de impuestos y el IVA es del 16 %, ¿cuánto paga el cliente? | 812 | 1 | USD | 700 × 1,16 = 812 dólares.
Q: ¿Qué cambio reduce más el costo del chip, manteniendo lo demás igual? | Pintar la caja | *Hacer el chip más pequeño | Usar más ventiladores | Venderlo en otra tienda | Un chip pequeño aprovecha mejor la oblea y rinde mejor.
= Los costos por producto no son públicos: se estiman.
= Una oblea de 5 nm cuesta unos 16.000–18.000 USD; de 3 nm, unos 18.000–20.000.
= El costo del chip depende de su tamaño y del rendimiento.
= Sobre el chip se suman el margen de NVIDIA, la memoria, la placa, el disipador y los márgenes de marca y tienda.
= Los impuestos cambian por país: 16 % en México, 21 % en España.
& costo por oblea, margen bruto, desglose de costo, IVA, rendimiento, BOM
`],
["14.6", "Riesgos: sismos, agua, energía y conflictos", 35, false, `
? ¿Qué puede detener la producción de chips del mundo de un día para otro?
> Identificar los principales riesgos naturales, técnicos y políticos de la cadena.
> Describir casos reales de interrupciones.
> Explicar cómo se preparan las empresas para enfrentarlos.
## Una cadena en zonas de riesgo
Muchas de las fábricas más importantes están en zonas con **riesgos naturales**: Taiwán y Japón son zonas sísmicas y de tifones; Corea del Sur y Taiwán dependen de lluvias para el agua; Texas sufre olas de frío y calor. A eso se suman riesgos técnicos (incendios, cortes de energía, ciberataques) y políticos (conflictos, sanciones).
## Sismos
- El **3 de abril de 2024**, un sismo de magnitud 7,4 sacudió Hualien, en Taiwán, el más fuerte en 25 años. TSMC evacuó sus fábricas, pero informó que más del 70–80 % de sus equipos se recuperó en unas 10 horas y que no se dañaron sus máquinas críticas, gracias a edificios antisísmicos y procedimientos ensayados.
- El **terremoto y tsunami de 2011** en Japón dañó fábricas de Renesas y proveedores de materiales y obleas, y afectó la producción de autos en todo el mundo.
## Agua
La **sequía de 2021** en Taiwán, la peor en más de 50 años, obligó a racionar agua; TSMC llevó agua en camiones cisterna. Desde entonces invierte en reciclaje y plantas de tratamiento propias.
## Energía
Un **corte de luz** de segundos puede arruinar lotes de obleas en proceso. Taiwán tuvo apagones importantes en 2021 y 2022. Las fábricas tienen sistemas de respaldo, pero la red eléctrica es un riesgo, y el consumo creciente de la industria presiona a la red. La **tormenta invernal de Texas** (febrero de 2021) detuvo varias fábricas durante semanas.
## Incendios, contaminación y ciberataques
- El **incendio** de Renesas en 2021 (lección 13.4).
- En 2019, TSMC tuvo que desechar miles de obleas por un **químico contaminado** (una fotorresina defectuosa).
- En **agosto de 2018**, una variante del virus informático WannaCry infectó máquinas de TSMC al instalar un equipo nuevo sin revisar; la producción se detuvo parcialmente unos días y la empresa estimó un costo de unos 250 millones de dólares.
## Conflictos y sanciones
- Las tensiones entre China y Taiwán (lección 14.1).
- La guerra en Ucrania y su efecto en el neón (lección 13.2).
- Los controles de exportación de EE. UU. y China (lecciones 13.2 y 14.2).
- Rutas marítimas: un bloqueo del estrecho de Taiwán o problemas en otros estrechos afectarían el transporte.
## Cómo se preparan
- **Edificios antisísmicos** y sistemas que detienen las máquinas automáticamente.
- **Respaldo eléctrico** y de agua; reciclaje de agua.
- **Inventarios de seguridad** de chips y materiales.
- **Proveedores múltiples** (*second source*) y fábricas en varios países.
- **Ciberseguridad** estricta: las máquinas nuevas se revisan antes de conectarlas.
- **Planes de continuidad** y simulacros.
! Gestión de riesgos de la cadena | Preparación para interrupciones naturales (sismos, sequías, tifones), técnicas (cortes de luz, incendios, contaminación, ciberataques) y políticas (conflictos, sanciones). Se combinan edificios antisísmicos, respaldos, inventarios de seguridad, proveedores múltiples, diversificación geográfica y ciberseguridad.
@ En nuestra historia, el día que un sismo sacude Taiwán, la producción de los chips EX104 se detiene unas horas. Gracias a las precauciones de TSMC, solo se pierde un lote de obleas, y la «RTX Ejemplo» llega a tiempo a las tiendas.
# El sismo de Hualien | Tras el sismo de magnitud 7,4 del 3 de abril de 2024, TSMC informó que más del 70 % de sus herramientas en las fábricas afectadas se había recuperado en 10 horas y que más del 80 % lo había hecho poco después; estimó un impacto de unos 92 millones de dólares en sus resultados del trimestre. | Comunicados de TSMC (abril de 2024) y conferencia de resultados del segundo trimestre de 2024.
% Interrupciones de la cadena | 2025 | Comunicados de las empresas
| Evento | Año | Tipo |
| Virus informático en TSMC | 2018 | Ciberataque |
| Tormenta invernal en Texas | 2021 | Clima |
| Sequía en Taiwán | 2021 | Agua |
| Incendio en Renesas (Japón) | 2021 | Incendio |
| Guerra en Ucrania (neón) | 2022 | Conflicto |
| Sismo de Hualien (Taiwán) | 2024 | Sismo |
~ «Las fábricas de chips son invulnerables.» Son robustas, pero muchos eventos pueden detenerlas.
~ «Un apagón de segundos no importa.» Puede arruinar obleas en proceso.
~ «Los ciberataques solo afectan a computadoras de oficina.» En 2018 detuvieron parte de la producción de TSMC.
* Elige tres riesgos de la lección y, para cada uno, propón una medida de prevención y una de respuesta. | Ejemplo: sismo → prevención: edificios antisísmicos y anclaje de máquinas; respuesta: protocolos de evacuación y reinicio. Sequía → prevención: reciclaje y reservas de agua; respuesta: camiones cisterna y reducir consumo. Ciberataque → prevención: revisar equipos nuevos y separar redes; respuesta: aislar equipos infectados y restaurar respaldos.
Q: ¿Qué pasó con TSMC tras el sismo de Hualien de 2024? | Cerró por meses | *Recuperó la mayor parte de sus equipos en unas 10 horas | Se mudó a Japón | Perdió todas sus máquinas | Gracias a edificios antisísmicos y procedimientos.
Q: ¿Qué hizo TSMC durante la sequía de 2021? | Dejó de fabricar | *Llevó agua en camiones cisterna e invirtió después en reciclaje | Usó agua de mar sin tratar | Nada | Fue la peor sequía en más de 50 años.
VF: En 2018 un virus informático detuvo parcialmente la producción de TSMC. | V | Una variante de WannaCry.
Q: ¿Qué significa tener un «segundo proveedor» (second source)? | Pagar dos veces | *Tener otro proveedor capaz de surtir el mismo insumo si falla el primero | Comprar un segundo chip | Usar dos tarjetas | Reduce el riesgo.
Q: ¿Cuál de estos es un riesgo político para la cadena? | Un sismo | Una sequía | *Un bloqueo del estrecho de Taiwán | Un corte de luz | Los conflictos y sanciones también son riesgos.
= Muchas fábricas están en zonas sísmicas, con riesgo de sequía o de clima extremo.
= Hubo interrupciones por sismos, sequías, apagones, incendios y ciberataques.
= Los conflictos y sanciones también amenazan la cadena.
= Las empresas se preparan con edificios antisísmicos, respaldos e inventarios.
= La diversificación y los proveedores múltiples reducen el riesgo.
& gestión de riesgos, sismo, sequía, ciberataque, inventario de seguridad, second source, continuidad
`]
  ],
  extra: ``
});
