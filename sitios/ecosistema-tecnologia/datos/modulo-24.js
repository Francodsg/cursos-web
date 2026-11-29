registrarModulo({
  id: 24, nivel: 6, quizMin: 25,
  titulo: "Organización interna",
  desc: "¿Cómo se organiza una de las empresas más valiosas del mundo? Aquí conocemos el estilo de liderazgo de Jensen Huang, las grandes áreas de NVIDIA, su cultura, cuánto invierte en investigación y qué empresas ha comprado.",
  objetivos: ["Describir el estilo de liderazgo de Jensen Huang y la estructura plana de NVIDIA.", "Identificar las grandes áreas de la empresa.", "Explicar los rasgos de su cultura.", "Analizar su inversión en investigación y desarrollo.", "Evaluar sus adquisiciones e inversiones."],
  actividad: { min: 40, titulo: "Organigrama simplificado",
    texto: "Dibuja un organigrama simplificado de NVIDIA con base en lo aprendido: el CEO arriba, unos 60 reportes directos agrupados por tipo (ingeniería de hardware, ingeniería de software, ventas y mercados, operaciones y cadena de suministro, finanzas, legal y otras áreas). Después compáralo con el organigrama típico de una empresa jerárquica con muchos niveles.",
    pasos: ["Dibuja la parte superior: CEO y grupos de reportes directos.", "Coloca debajo ejemplos de equipos de cada área.", "Dibuja una empresa jerárquica tradicional con 6–8 niveles.", "Escribe dos ventajas y dos desventajas de cada modelo."],
    solucion: "NVIDIA: CEO con decenas de reportes directos (vicepresidentes de arquitectura, de GPU, de redes, de software de IA, de ventas por región, de operaciones, la directora financiera, el área legal, etc.) y equipos de ingeniería organizados por proyecto más que por jerarquía rígida. Ventajas de la estructura plana: información rápida, decisiones ágiles, menos capas que filtran. Desventajas: mucha carga para el CEO, dependencia de una persona y posible confusión de responsabilidades. Empresa jerárquica: ventajas de claridad de mando y control; desventajas de lentitud y pérdida de información entre niveles." },
  lecciones: [
["24.1", "Jensen Huang y un liderazgo de estructura plana", 40, true, `
? ¿Cómo puede un director ejecutivo tener a 60 personas reportándole directamente?
> Describir la trayectoria y el estilo de liderazgo de Jensen Huang.
> Explicar qué es una estructura organizacional plana.
> Analizar ventajas y riesgos de ese modelo.
## Jensen Huang
**Jensen Huang** nació en 1963 en Tainan, Taiwán. De niño vivió en Tailandia y a los nueve años lo enviaron con un hermano a EE. UU., a un internado en Kentucky. Estudió ingeniería eléctrica en la Universidad Estatal de Oregón y una maestría en Stanford. Trabajó en AMD y en LSI Logic antes de cofundar NVIDIA en 1993 (lección 4.1), y desde entonces es su presidente y CEO: más de 30 años, algo excepcional entre las grandes empresas tecnológicas. Es conocido por su chaqueta de cuero negra en las presentaciones y por sus largas conferencias en GTC y CES.
## Una estructura plana
En la mayoría de las grandes empresas, el CEO tiene de 6 a 12 reportes directos y la información sube por muchos niveles. Jensen Huang ha dicho que tiene alrededor de **60 reportes directos**. Sus razones, según ha explicado en entrevistas:
- La **información** llega más rápido y sin filtros.
- Las personas que le reportan son **expertas** y no necesitan supervisión constante.
- Así, todos escuchan las mismas decisiones y su razonamiento al mismo tiempo.
## Prácticas conocidas
- **Pocas reuniones uno a uno:** prefiere reuniones de grupo donde los problemas se discuten frente a todos, para que todos aprendan del razonamiento.
- **Correos de «cinco cosas principales»** (*top five things*): muchos empleados envían resúmenes breves de lo más importante en su trabajo; él lee muchos de ellos para enterarse de lo que pasa en la empresa.
- **Sin planes rígidos de largo plazo** en papel: prefiere ajustar continuamente según el mercado.
- **Retroalimentación en público:** corrige y explica frente al grupo, lo que algunos consideran duro.
## Ventajas y riesgos
- **Ventajas:** decisiones rápidas, menos burocracia, alineación de toda la empresa con una visión.
- **Riesgos:** mucha dependencia de una persona (lo que los inversionistas llaman «riesgo de persona clave»), carga enorme de trabajo, y la pregunta de la **sucesión**: ¿quién y cómo dirigirá la empresa cuando él se retire?
## Reconocimiento
Jensen Huang ha recibido numerosos reconocimientos (por ejemplo, apareció en la lista de las 100 personas más influyentes de la revista *Time* y dio en 2023 el discurso de graduación de la Universidad Nacional de Taiwán). Su fortuna personal, ligada al valor de sus acciones de NVIDIA, se volvió de las mayores del mundo en 2024–2025.
! Estructura plana | Organización con pocos niveles jerárquicos y muchos reportes directos por jefe. Jensen Huang tiene alrededor de 60 reportes directos y prefiere reuniones de grupo y resúmenes breves para que la información fluya rápido; a cambio, la empresa depende mucho de su liderazgo.
@ En nuestra historia, el equipo que diseñó la «RTX Ejemplo» presentó su plan directamente al CEO en una reunión con otros veinte líderes: las críticas y la decisión se tomaron frente a todos, en una sola sesión.
# Los 60 reportes directos | En entrevistas y conferencias (por ejemplo, en Stanford en 2024), Jensen Huang explicó que tiene alrededor de 60 reportes directos, que casi no hace reuniones uno a uno y que prefiere dar retroalimentación en grupo para que todos aprendan. | Entrevistas públicas de Jensen Huang (Stanford Graduate School of Business, marzo de 2024, y otras).
% Comparación de estructuras | 2025 | Descripción general de estilos organizacionales
| Aspecto | Estructura plana (NVIDIA) | Estructura jerárquica tradicional |
| Reportes directos del CEO | alrededor de 60 | 6–12 |
| Velocidad de la información | Alta | Menor |
| Dependencia del líder | Muy alta | Menor |
| Claridad de mando | Menor | Alta |
~ «Una estructura plana significa que no hay jefes.» Hay jefes, pero menos niveles entre el CEO y los equipos.
~ «Jensen Huang toma todas las decisiones solo.» Delega en expertos, pero participa en muchas decisiones clave.
~ «Este modelo funciona en cualquier empresa.» Depende de la cultura, del tipo de negocio y del líder.
* Escribe dos preguntas que harías a Jensen Huang sobre su estilo de liderazgo y explica por qué te interesan. | Ejemplos: «¿Cómo evita que la empresa dependa demasiado de usted y cómo piensa la sucesión?» (riesgo de persona clave). «¿Cómo maneja la presión de dar retroalimentación en público sin desmotivar a las personas?» (cultura y bienestar).
Q: ¿Cuántos reportes directos dice tener Jensen Huang, aproximadamente? | 5 | 12 | *60 | 1.000 | Es una estructura muy plana.
Q: ¿Qué es una estructura organizacional plana? | Una empresa sin empleados | *Una organización con pocos niveles jerárquicos y muchos reportes por jefe | Una oficina de un solo piso | Una empresa sin CEO | La información fluye más rápido.
VF: Jensen Huang ha sido CEO de NVIDIA desde su fundación en 1993. | V | Más de 30 años.
Q: ¿Qué son los correos de «cinco cosas principales»? | Publicidad | *Resúmenes breves de lo más importante en el trabajo de cada empleado | Facturas | Contratos | Ayudan a que la información llegue rápido.
Q: ¿Cuál es un riesgo del modelo de NVIDIA? | Demasiados niveles | *La fuerte dependencia de una persona y la sucesión | Falta de ingenieros | Exceso de reuniones uno a uno | Se le llama riesgo de persona clave.
= Jensen Huang es CEO de NVIDIA desde 1993.
= Tiene alrededor de 60 reportes directos: una estructura muy plana.
= Prefiere reuniones de grupo, resúmenes breves y ajustes continuos.
= El modelo da velocidad, pero depende mucho de su liderazgo.
= La sucesión es una pregunta abierta.
& Jensen Huang, estructura plana, reporte directo, riesgo de persona clave, sucesión, liderazgo
`],
["24.2", "Las áreas: ingeniería de hardware y software, ventas, operaciones", 40, false, `
? Si NVIDIA no fabrica chips, ¿en qué trabajan sus decenas de miles de empleados?
> Identificar las grandes áreas de NVIDIA.
> Explicar el peso del software dentro de una empresa de hardware.
> Describir el papel de operaciones y de la cadena de suministro.
## Una empresa de ingenieros
NVIDIA tenía unos **36.000 empleados** al inicio de 2025 (y siguió creciendo), y la gran mayoría trabaja en **investigación y desarrollo**. Sus oficinas centrales están en **Santa Clara, California**, en un campus con edificios llamados Endeavor y Voyager, y tiene grandes centros de ingeniería en Israel (heredados de Mellanox), India, Taiwán, China, Europa y otros países.
## Las grandes áreas
- **Arquitectura y hardware de GPU:** diseñan los chips (arquitectura, RTL, verificación, diseño físico; lección 6.8), las placas, los sistemas y los racks.
- **Redes:** el área heredada de Mellanox que diseña tarjetas de red, procesadores de datos y conmutadores.
- **CPU:** equipos que diseñan las CPU Grace y Vera con núcleos Arm.
- **Software de sistemas:** drivers, firmware, CUDA, compiladores.
- **Software de IA y aplicaciones:** bibliotecas (cuDNN, TensorRT), NIM, NVIDIA AI Enterprise, Omniverse, DRIVE, Isaac y muchos más. NVIDIA tiene **más ingenieros de software que de hardware**, según ha dicho la empresa.
- **Investigación** (NVIDIA Research): científicos que publican en gráficos, IA, robótica y arquitectura de computadoras.
- **Ventas y mercados:** equipos por cliente (hiperescaladores, empresas, gobiernos) y por región, además de las relaciones con desarrolladores, estudios de juegos y marcas socias.
- **Operaciones y cadena de suministro:** planean la producción con TSMC, los fabricantes de memoria, empaquetado, fabricantes de servidores y logística (Nivel 3). Con Blackwell y los racks completos, esta área se volvió crucial.
- **Finanzas, legal, recursos humanos, comunicación** y otras áreas de apoyo.
## Por qué tanto software
El software es lo que convierte un chip en una solución: un cliente no compra «transistores», compra la capacidad de entrenar un modelo o jugar un juego. Además, el software (CUDA, bibliotecas) crea el **foso** competitivo (lección 21.1). Por eso NVIDIA se describe a sí misma como una empresa de **«computación acelerada»** y de plataformas, no solo de chips.
## Operaciones: el reto invisible
Coordinar la producción de un rack GB200 NVL72 implica miles de piezas de decenas de proveedores en varios países: GPU y CPU de TSMC, HBM de SK hynix o Micron, empaquetado CoWoS, cables y conmutadores, refrigeración líquida, ensamblaje en plantas de Foxconn, Quanta o Wistron en Taiwán, México o EE. UU. Un retraso en una pieza retrasa todo el sistema. La experiencia de NVIDIA en operaciones es una ventaja que muchos subestiman.
! Áreas de NVIDIA | Arquitectura y hardware de GPU, redes, CPU, software de sistemas (drivers, CUDA), software de IA y aplicaciones, investigación, ventas y mercados, operaciones y cadena de suministro, y áreas de apoyo. La mayoría de sus empleados trabaja en investigación y desarrollo, con más ingenieros de software que de hardware.
@ En nuestra historia, en la «RTX Ejemplo» trabajaron arquitectos de GPU en Santa Clara, ingenieros de verificación en India, el equipo de drivers en varios países, el de operaciones coordinando con TSMC en Taiwán y el de ventas negociando con las marcas socias.
# La sede de NVIDIA | NVIDIA tiene su sede en Santa Clara, California, en un campus con los edificios Endeavor (2017) y Voyager (2022), de diseño triangular inspirado en los polígonos de los gráficos 3D. | Sitio corporativo de NVIDIA.
% Áreas principales de NVIDIA | 2025 | NVIDIA, 10-K y sitio corporativo; resumen general
| Área | Ejemplos de trabajo |
| Hardware | GPU, placas, sistemas, racks |
| Redes | InfiniBand, Spectrum-X, ConnectX |
| CPU | Grace, Vera |
| Software | Drivers, CUDA, bibliotecas, Omniverse, DRIVE |
| Investigación | NVIDIA Research |
| Ventas y mercados | Hiperescaladores, empresas, gobiernos, socios |
| Operaciones | TSMC, memoria, empaquetado, ensamblaje |
~ «NVIDIA es solo una empresa de hardware.» Tiene más ingenieros de software que de hardware.
~ «Como no fabrica, operaciones no importa.» Coordinar la cadena de suministro es crucial.
~ «Todos trabajan en California.» Tiene grandes centros en Israel, India, Taiwán y otros países.
* Elige tres áreas de NVIDIA y escribe qué tendría que hacer cada una para que una nueva GPU llegue al mercado a tiempo. | Hardware: terminar el diseño y verificarlo antes del tape-out. Software: tener drivers, CUDA y bibliotecas listos para el día del lanzamiento. Operaciones: reservar capacidad en TSMC, memoria y empaquetado, y coordinar con las marcas socias y los fabricantes de servidores.
Q: ¿Dónde está la sede de NVIDIA? | Seattle | *Santa Clara, California | Taipéi | Austin | En un campus con los edificios Endeavor y Voyager.
Q: ¿Qué tiene NVIDIA en mayor cantidad, según la propia empresa? | Fábricas | *Ingenieros de software que de hardware | Tiendas | Minas | El software crea su foso.
VF: El área de operaciones de NVIDIA coordina la producción con TSMC, fabricantes de memoria y ensambladores. | V | Es crucial para los sistemas completos.
Q: ¿De qué empresa comprada heredó NVIDIA grandes centros de ingeniería en Israel? | Arm | *Mellanox | 3dfx | Icera | Mellanox era israelí-estadounidense.
Q: ¿Cómo se describe NVIDIA a sí misma? | Como una tienda | *Como una empresa de computación acelerada y plataformas | Como una fábrica | Como una red social | No solo de chips.
= NVIDIA tenía unos 36.000 empleados al inicio de 2025, sobre todo en I+D.
= Sus áreas: hardware, redes, CPU, software, investigación, ventas y operaciones.
= Tiene más ingenieros de software que de hardware.
= Operaciones coordina una cadena de suministro muy compleja.
= Se define como empresa de computación acelerada y plataformas.
& organización, ingeniería de hardware, ingeniería de software, NVIDIA Research, operaciones, cadena de suministro, Santa Clara
`],
["24.3", "Cultura: «la misión es el jefe» y aprender de los fracasos", 35, false, `
? ¿Qué hace que una empresa sobreviva 30 años en una industria donde casi todos sus rivales desaparecieron?
> Describir los rasgos principales de la cultura de NVIDIA.
> Relacionar la cultura con las decisiones estratégicas.
> Analizar críticamente las exigencias de esa cultura.
## «La misión es el jefe»
Una frase repetida en NVIDIA es que **«la misión es el jefe»**: los equipos se organizan alrededor de un objetivo (por ejemplo, lanzar una arquitectura o un sistema), no de la jerarquía o de quién manda a quién. Las personas pueden moverse entre proyectos según lo que necesite la misión.
## Rasgos de la cultura
- **Urgencia constante:** la idea de estar «a 30 días de quebrar» (lección 4.1) mantiene la presión por no confiarse.
- **Velocidad de la luz** (*speed of light*): pensar cuál es el límite físico de lo que se puede lograr (el mínimo tiempo, el máximo rendimiento) y compararse con ese límite, no con el año anterior ni con la competencia.
- **Honestidad intelectual:** reconocer errores rápido y corregirlos, en lugar de esconderlos.
- **Aprender de los fracasos:** el NV1, la GeForce FX, Tegra en celulares y la compra fallida de Arm se citan como lecciones que llevaron a mejores decisiones.
- **Apuestas de largo plazo:** invertir durante años en cosas que no daban dinero, como CUDA (lección 4.4), la IA desde 2012 y el trazado de rayos.
- **Trabajo intenso:** varios reportes de prensa describen jornadas largas y una gran exigencia, sobre todo en lanzamientos.
## Compensación y permanencia
Una parte importante de la compensación de los empleados son **acciones** de la empresa. Con el enorme aumento del precio de la acción entre 2023 y 2025, muchos empleados se volvieron millonarios en papel. NVIDIA ha tenido una **rotación de personal** muy baja en comparación con otras tecnológicas. Algunos analistas se preguntan si esa riqueza podría reducir la motivación o, al contrario, si la empresa retiene talento porque las acciones que aún no se han liberado (*vesting*) son muy valiosas.
## Una mirada crítica
- La exigencia y la crítica en público pueden ser **agotadoras** para algunas personas.
- Una cultura muy centrada en el fundador puede tener dificultades en la **transición** a otro liderazgo.
- El enorme éxito puede generar **exceso de confianza**, justo lo que la cultura de urgencia intenta evitar.
! Cultura de NVIDIA | Organizada alrededor de la misión más que de la jerarquía, con urgencia constante, comparación con el límite físico («velocidad de la luz»), honestidad intelectual, aprendizaje de los fracasos y apuestas de largo plazo. Es exigente, con baja rotación y fuerte compensación en acciones.
@ En nuestra historia, cuando una prueba muestra que la «RTX Ejemplo» se calienta más de lo previsto, el equipo lo informa de inmediato en la reunión de grupo, en lugar de esperar: la cultura premia decir los problemas pronto.
# «Velocidad de la luz» | En entrevistas y en el libro «The Nvidia Way» (Tae Kim, 2024), se describe el concepto de «speed of light» en NVIDIA: preguntarse cuál es el límite teórico de una tarea (tiempo, costo o rendimiento) y usarlo como meta, en lugar de compararse con resultados anteriores. | Kim, Tae, «The Nvidia Way» (2024); entrevistas de Jensen Huang.
% Rasgos de la cultura de NVIDIA | 2025 | Entrevistas, libros y reportajes sobre la empresa
| Rasgo | Qué significa |
| La misión es el jefe | Equipos organizados por objetivos, no por jerarquía |
| Urgencia | No confiarse: «a 30 días de quebrar» |
| Velocidad de la luz | Compararse con el límite físico |
| Honestidad intelectual | Reconocer errores pronto |
| Largo plazo | Apuestas de años, como CUDA |
~ «El éxito de NVIDIA fue pura suerte.» Hubo suerte, pero también apuestas de largo plazo y una cultura de ejecución.
~ «Una cultura exigente es buena para todos.» Puede ser agotadora para algunas personas.
~ «La cultura no influye en la estrategia.» Explica decisiones como invertir años en CUDA.
^ ¿Es la cultura de NVIDIA un modelo a seguir? | Sí: su urgencia, honestidad y visión de largo plazo explican su éxito. ; No del todo: la presión y la crítica pública pueden dañar el bienestar de las personas. ; Depende: funciona en una industria muy competitiva, con un líder fundador, y no se puede copiar sin adaptarla.
* Elige uno de los rasgos de la cultura de NVIDIA y explica cómo lo aplicarías en tus estudios o tu trabajo. | Ejemplo con «velocidad de la luz»: si un trabajo escolar me toma 5 horas, me pregunto cuál sería el tiempo mínimo posible si tuviera toda la información ordenada y sin distracciones (quizá 2 horas), y busco qué pasos eliminar o mejorar para acercarme a ese límite.
Q: ¿Qué significa «la misión es el jefe» en NVIDIA? | Que no hay jefes | *Que los equipos se organizan alrededor de un objetivo más que de la jerarquía | Que la misión la decide el cliente | Que no hay reglas | La gente se mueve según lo que necesite el proyecto.
Q: ¿Qué es el concepto de «velocidad de la luz» en NVIDIA? | Usar láseres | *Compararse con el límite físico de lo que se puede lograr | Trabajar de noche | Lanzar productos cada mes | Es una meta teórica.
VF: NVIDIA ha tenido una rotación de personal baja en comparación con otras tecnológicas. | V | En parte por la compensación en acciones.
Q: ¿Qué apuesta de largo plazo se cita como ejemplo de la cultura de NVIDIA? | Vender celulares | *Invertir durante años en CUDA | Fabricar sus chips | Comprar 3dfx | CUDA tardó años en dar frutos.
Q: ¿Cuál es una crítica a la cultura de NVIDIA? | Que es muy relajada | *Que la exigencia y la crítica en público pueden ser agotadoras | Que no tiene metas | Que no paga | También la dependencia del fundador.
= La misión, no la jerarquía, organiza a los equipos.
= Urgencia, «velocidad de la luz» y honestidad intelectual son rasgos clave.
= NVIDIA aprendió de sus fracasos y hace apuestas de largo plazo.
= La compensación en acciones y la baja rotación retienen talento.
= Es una cultura exigente, con críticas y retos de sucesión.
& cultura organizacional, la misión es el jefe, velocidad de la luz, honestidad intelectual, rotación de personal, compensación en acciones
`],
["24.4", "Investigación y desarrollo: cuánto invierte y en qué", 40, false, `
? ¿Cuánto dinero gasta NVIDIA cada año en inventar el futuro?
> Interpretar el gasto en investigación y desarrollo de NVIDIA.
> Compararlo con otras empresas.
> Describir las áreas de investigación de NVIDIA Research.
## Las cifras
El gasto en **investigación y desarrollo** (I+D) de NVIDIA (según sus 10-K):
- **AF 2023:** 7.339 millones de dólares (27 % de los ingresos).
- **AF 2024:** 8.675 millones (14 %).
- **AF 2025:** 12.914 millones (10 %).
El gasto creció mucho en dólares, pero bajó como **porcentaje** de los ingresos porque las ventas crecieron todavía más rápido. Ese gasto paga sobre todo **sueldos y acciones** de ingenieros, licencias de herramientas de diseño, prototipos, máscaras y equipos de prueba, y supercomputadoras internas.
## Comparación
En dólares, otras grandes tecnológicas gastan más en I+D (en 2024, Amazon, Alphabet, Meta, Apple y Microsoft gastaron cada una del orden de 30.000 a 90.000 millones, aunque con definiciones distintas). Entre las empresas de chips, NVIDIA ya gasta más que AMD (unos 6.500 millones en 2024) y se acerca a Intel (unos 16.500 millones en 2024, con un porcentaje de ingresos mucho mayor).
## ¿En qué investiga?
- **Arquitecturas de GPU y sistemas**: cada año una nueva para centros de datos (lección 4.6).
- **Redes y fotónica**: conexiones ópticas integradas en los conmutadores (lección 26.4).
- **CPU** con núcleos Arm.
- **Software y bibliotecas** para IA, ciencia, gráficos, autos y robots.
- **Gráficos**: trazado de rayos, DLSS, renderizado neuronal.
- **IA**: modelos propios (como la familia Nemotron), modelos para robótica (Isaac GR00T) y simulación del mundo (Cosmos).
- **Diseño de chips con IA**: herramientas internas que ayudan a sus ingenieros.
## NVIDIA Research
**NVIDIA Research** es un equipo de varios cientos de investigadores, dirigido durante años por **Bill Dally** (científico jefe, profesor de Stanford). Publica en las principales conferencias científicas (gráficos, visión por computadora, aprendizaje automático, arquitectura de computadoras) y colabora con universidades. Muchas tecnologías, como partes de DLSS o del trazado de rayos en tiempo real, salieron de ahí. Publicar permite atraer talento y mantener contacto con la ciencia, aunque la empresa protege sus secretos de producto con **patentes** y confidencialidad.
## Patentes
NVIDIA tiene miles de patentes en gráficos, arquitectura de GPU, redes e IA, que protegen sus inventos y le sirven en negociaciones y disputas legales con otras empresas.
! Investigación y desarrollo de NVIDIA | NVIDIA gastó unos 12.900 millones de dólares en I+D en el año fiscal 2025 (10 % de sus ingresos), sobre todo en ingenieros. Investiga en arquitecturas, redes, CPU, software, gráficos, IA y diseño de chips con IA; NVIDIA Research publica en las principales conferencias científicas.
@ El costo de diseñar la «RTX Ejemplo» sale del presupuesto de I+D: miles de ingenieros durante tres años, licencias de herramientas EDA, emuladores y máscaras para el primer silicio.
# Bill Dally | Bill Dally, científico jefe y vicepresidente sénior de investigación de NVIDIA desde 2009, fue antes director del departamento de Ciencias de la Computación de la Universidad de Stanford. Es conocido por sus trabajos en arquitectura de computadoras y redes de interconexión. | Sitio de NVIDIA Research y biografía de la Universidad de Stanford.
% Gasto en I+D de NVIDIA | AF 2023–2025 | NVIDIA, informes 10-K (millones de USD)
| Año fiscal | I+D | % de los ingresos |
| 2023 | 7.339 | 27 % |
| 2024 | 8.675 | 14 % |
| 2025 | 12.914 | 10 % |
~ «Si el porcentaje de I+D baja, NVIDIA investiga menos.» Gastó más en dólares; bajó el porcentaje porque los ingresos crecieron más.
~ «La I+D es solo de laboratorios con batas.» Es sobre todo diseño de chips y software por miles de ingenieros.
~ «Publicar investigaciones regala la ventaja.» Ayuda a atraer talento; los secretos de producto se protegen.
* Con la tabla, calcula cuánto creció el gasto en I+D en dólares del AF 2023 al AF 2025 y en porcentaje. Explica por qué el porcentaje de los ingresos bajó. | Creció 12.914 − 7.339 = 5.575 millones, un 76 %. El porcentaje de los ingresos bajó de 27 % a 10 % porque los ingresos crecieron mucho más rápido (de 26.974 a 130.497 millones, casi 5 veces).
N: ¿Cuánto creció en porcentaje el gasto en I+D de NVIDIA de 7.339 a 12.914 millones? (redondea a entero) | 76 | 2 | % | (12.914 − 7.339) ÷ 7.339 × 100 ≈ 76 %.
Q: ¿Cuánto gastó NVIDIA en I+D en el año fiscal 2025, aproximadamente? | 1.000 millones | *12.900 millones | 50.000 millones | 100 millones | Alrededor del 10 % de sus ingresos.
VF: El gasto de NVIDIA en I+D bajó en dólares entre el AF 2023 y el AF 2025. | F | Subió en dólares; bajó como porcentaje de los ingresos.
Q: ¿Quién es el científico jefe de NVIDIA desde 2009? | Jensen Huang | *Bill Dally | Ian Buck | Lisa Su | Viene de la Universidad de Stanford.
Q: ¿En qué se gasta principalmente la I+D de NVIDIA? | En publicidad | *En sueldos y acciones de ingenieros, herramientas de diseño, prototipos y equipos | En tiendas | En fábricas | La mayoría de sus empleados está en I+D.
= NVIDIA gastó 12.914 millones de dólares en I+D en el AF 2025 (10 % de los ingresos).
= El gasto sube en dólares aunque baje en porcentaje.
= Investiga en arquitecturas, redes, CPU, software, gráficos, IA y diseño con IA.
= NVIDIA Research publica ciencia y atrae talento.
= Las patentes protegen sus inventos.
& investigación y desarrollo, I+D, NVIDIA Research, Bill Dally, patente, Nemotron, Cosmos
`],
["24.5", "Adquisiciones: Mellanox (2020), el intento con Arm y otras", 40, false, `
? ¿Por qué algunas compras de empresas cambian el futuro de una compañía y otras fracasan?
> Analizar la compra de Mellanox y su importancia.
> Recordar por qué fracasó la compra de Arm.
> Describir otras adquisiciones e inversiones de NVIDIA.
## Mellanox: la compra que cambió todo
En marzo de 2019, NVIDIA anunció la compra de **Mellanox Technologies** (empresa israelí-estadounidense de redes para supercomputadoras y centros de datos) por unos **6.900 millones de dólares**, ganando la oferta frente a Intel. La compra se completó en **abril de 2020**. Mellanox era líder en **InfiniBand**, la red de alta velocidad de las supercomputadoras, y en tarjetas de red Ethernet de alto rendimiento.
Por qué fue clave: entrenar IA a gran escala exige conectar miles de GPU con redes muy rápidas (lección 8.6). Con Mellanox, NVIDIA pudo vender **la red junto con las GPU** y diseñar sistemas completos. En el año fiscal 2025, las redes aportaron unos **13.000 millones** de dólares al año: casi el doble de lo que costó la empresa. Muchos analistas la consideran una de las mejores adquisiciones de la historia de la tecnología.
## Arm: la compra que no fue
Como vimos en la lección 4.7, NVIDIA anunció en 2020 la compra de **Arm** por unos 40.000 millones de dólares, pero la canceló en 2022 por la oposición de reguladores y clientes. Lección: cuando una empresa compra a un proveedor neutral del que dependen sus competidores, los reguladores lo revisan con lupa.
## Otras adquisiciones
- **3dfx** (2000, activos): eliminó a un rival y sumó patentes e ingenieros.
- **Icera** (2011, módems): parte de la apuesta por celulares, abandonada después.
- **Cumulus Networks** (2020): software para redes.
- **Run:ai** (2024, unos 700 millones de dólares, según reportes): software para administrar y repartir GPU en clústeres; tras la revisión de reguladores, NVIDIA anunció que lo volvería de código abierto.
- Varias empresas de software de IA, optimización de modelos y datos sintéticos (por ejemplo, Deci, OctoAI y Gretel, según reportes de 2024–2025).
## Inversiones en el ecosistema
Además de comprar, NVIDIA **invierte** en otras empresas:
- nubes especializadas como **CoreWeave** y **Nebius**;
- empresas de IA y robótica;
- en septiembre de 2025 anunció una inversión de **5.000 millones de dólares en Intel** y una colaboración para desarrollar productos conjuntos;
- ese mismo mes anunció una carta de intención para invertir progresivamente hasta **100.000 millones de dólares en OpenAI**, ligada a la construcción de centros de datos con sistemas de NVIDIA.
Estas inversiones refuerzan la demanda de sus productos y sus alianzas, pero también generan críticas de **financiamiento circular**: NVIDIA invierte en clientes que luego le compran GPU (lección 26.5).
## Qué hace exitosa una adquisición
- Que complemente lo que la empresa ya hace (Mellanox: GPU + red).
- Que el **momento** sea correcto (justo antes del auge de la IA).
- Que la **integración** de personas y tecnología funcione.
- Que los **reguladores** la aprueben.
! Adquisiciones de NVIDIA | La compra de Mellanox (completada en 2020 por unos 6.900 millones de dólares) le dio las redes InfiniBand y Ethernet, que en el AF 2025 aportaron unos 13.000 millones al año; la de Arm fracasó por los reguladores. NVIDIA también compra empresas de software e invierte en clientes y socios, como Intel y OpenAI.
@ Gracias a la compra de Mellanox, cuando una empresa compra miles de GPU hermanas de la «RTX Ejemplo» para un centro de datos, NVIDIA también le vende los cables, las tarjetas de red y los conmutadores que las conectan.
# La compra de Mellanox | NVIDIA anunció el 11 de marzo de 2019 un acuerdo para comprar Mellanox por 125 dólares por acción en efectivo, unos 6.900 millones de dólares, y completó la compra el 27 de abril de 2020, tras la aprobación de los reguladores, incluida la de China. | Comunicados de NVIDIA (marzo de 2019 y abril de 2020).
% Adquisiciones e inversiones destacadas de NVIDIA | 2025 | Comunicados de NVIDIA y prensa financiera
| Año | Operación | Resultado |
| 2000 | Activos de 3dfx | Elimina a un rival |
| 2011 | Icera | Abandonada en 2015 |
| 2020 | Mellanox (unos 6.900 millones de USD) | Base del negocio de redes |
| 2020–2022 | Intento de compra de Arm | Cancelado |
| 2024 | Run:ai | Software de administración de GPU |
| 2025 | Inversión de 5.000 millones de USD en Intel | Productos conjuntos |
~ «Comprar empresas siempre sale bien.» Icera y Arm muestran que no.
~ «Mellanox era una compra menor.» Hoy sus productos aportan miles de millones al año.
~ «Invertir en clientes no tiene riesgos.» Puede generar críticas de financiamiento circular.
* Compara la compra de Mellanox con el intento de comprar Arm: precio, objetivo, reacción de los reguladores y resultado. ¿Qué lección sacas? | Mellanox: unos 6.900 millones; objetivo: vender redes junto con GPU; reguladores la aprobaron (incluida China); resultado: gran éxito. Arm: unos 40.000 millones; objetivo: controlar una arquitectura usada por todos; reguladores y clientes se opusieron; cancelada. Lección: las compras que complementan el negocio sin amenazar la neutralidad de un proveedor común tienen más éxito.
N: Si Mellanox costó unos 6.900 millones y las redes aportan unos 13.000 millones al año, ¿cuántas veces su precio representan los ingresos de un año? (redondea a un decimal) | 1,9 | 3 | veces | 13.000 ÷ 6.900 ≈ 1,9.
Q: ¿Qué tecnología de redes aportó Mellanox a NVIDIA? | Wi-Fi | *InfiniBand | Bluetooth | 5G | La red de las supercomputadoras.
VF: NVIDIA completó la compra de Mellanox en abril de 2020. | V | Tras la aprobación de los reguladores.
Q: ¿Por qué se considera exitosa la compra de Mellanox? | Porque fue barata | *Porque permitió vender redes junto con las GPU justo antes del auge de la IA | Porque eliminó a AMD | Porque fabricaba chips | Complementó el negocio en el momento correcto.
Q: ¿En qué empresa anunció NVIDIA una inversión de 5.000 millones de dólares en 2025? | AMD | *Intel | Apple | Samsung | Con productos conjuntos.
= Mellanox (2020, unos 6.900 millones) dio a NVIDIA el negocio de redes.
= Las redes aportaron unos 13.000 millones en el AF 2025.
= La compra de Arm fracasó por los reguladores.
= NVIDIA compra empresas de software e invierte en clientes y socios.
= Una buena adquisición complementa, llega a tiempo y se integra bien.
& adquisición, Mellanox, InfiniBand, Arm, Run:ai, inversión, financiamiento circular
`]
  ],
  extra: `
Q: ¿Qué riesgo implica que una empresa dependa mucho de su fundador? | Ninguno | *El riesgo de persona clave y la dificultad de la sucesión | Menos ventas | Más impuestos | Los inversionistas lo vigilan.
VF: La mayoría de los empleados de NVIDIA trabaja en investigación y desarrollo. | V | Diseñan chips, sistemas y software.
N: Si NVIDIA tiene 36.000 empleados y el 75 % trabaja en I+D, ¿cuántos son de I+D? | 27000 | 0 | empleados | 36.000 × 0,75 = 27.000.
Q: ¿Qué aporta publicar investigaciones científicas a NVIDIA? | Nada | *Atraer talento y mantener contacto con la ciencia | Vender más juegos | Eliminar competidores | Los secretos de producto se protegen aparte.
O: Ordena estas operaciones de NVIDIA en el tiempo. | Compra de activos de 3dfx ; Compra de Icera ; Compra de Mellanox ; Cancelación de la compra de Arm | 2000, 2011, 2020 y 2022.
`
});
