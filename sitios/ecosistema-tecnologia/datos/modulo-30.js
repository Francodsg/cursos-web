registrarModulo({
  id: 30, nivel: 7, quizMin: 25,
  titulo: "Apple y Microsoft",
  desc: "Dos de las empresas más valiosas del mundo, con modelos opuestos: Apple vende hardware integrado con servicios y diseña sus propios chips; Microsoft vende software, suscripciones y nube, y es uno de los mayores compradores de GPU de NVIDIA.",
  objetivos: ["Explicar el modelo de ecosistema de Apple.", "Interpretar los ingresos de Apple por producto y el papel de Apple Silicon.", "Describir la organización funcional de Apple.", "Explicar los negocios y segmentos de Microsoft.", "Analizar la relación de Microsoft con OpenAI y con NVIDIA."],
  actividad: { min: 45, titulo: "Fichas de Apple y Microsoft",
    texto: "Llena la ficha de empresa (lección 27.4) para Apple y para Microsoft. Luego compara sus modelos de negocio y su relación con NVIDIA en una tabla.",
    pasos: ["Ficha de Apple (año fiscal hasta septiembre).", "Ficha de Microsoft (año fiscal hasta junio).", "Tabla comparativa: modelo, ingresos, margen, relación con NVIDIA y con TSMC.", "Conclusión de cinco líneas."],
    solucion: "Apple (AF 2024): ingresos de 391.035 millones de USD; iPhone 201.183, Servicios 96.169, Wearables 37.005, Mac 29.984, iPad 26.694; margen bruto de 46 %; CEO Tim Cook; estructura funcional; diseña sus chips (A y M) y los fabrica en TSMC; casi no compra GPU de NVIDIA para sus productos. Microsoft (AF 2024): ingresos de 245.122 millones; Intelligent Cloud 105.362, Productivity and Business Processes 77.728, More Personal Computing 62.032; margen de operación de 45 %; CEO Satya Nadella; gran cliente de NVIDIA para Azure, socio de OpenAI y diseñador de su propio chip Maia. Conclusión: Apple integra hardware propio; Microsoft compra hardware y vende servicios; para NVIDIA, Microsoft es un cliente clave y Apple casi un mundo aparte." },
  lecciones: [
["30.1", "Apple: hardware + servicios = ecosistema", 40, true, `
? ¿Por qué a muchas personas les cuesta tanto cambiar su iPhone por otra marca?
> Narrar brevemente la historia de Apple.
> Explicar el modelo de ecosistema de Apple.
> Analizar sus ventajas y críticas.
## Historia en pocas líneas
**Apple** se fundó en **1976** en California por **Steve Jobs**, **Steve Wozniak** y Ronald Wayne. Su **Apple II** (1977) fue una de las primeras computadoras personales exitosas y la **Macintosh** (1984) popularizó la interfaz gráfica con ratón. Jobs salió en 1985 y regresó en 1997, cuando la empresa estaba cerca de la quiebra. Siguieron el **iMac** (1998), el **iPod** (2001), la tienda **iTunes** (2003), el **iPhone** (2007), la **App Store** (2008), el **iPad** (2010) y el **Apple Watch** (2015). Tras la muerte de Jobs, en 2011, **Tim Cook** se convirtió en director general.
## El ecosistema
La estrategia de Apple es **controlar el producto completo**: diseña el **hardware**, el **sistema operativo** (iOS, macOS), cada vez más los **chips**, y ofrece **servicios** (App Store, iCloud, Apple Music, Apple TV+, Apple Pay, AppleCare). Todo funciona mejor **junto**: las fotos del iPhone aparecen en el Mac, los AirPods cambian solos de dispositivo, los mensajes se sincronizan. Así:
- la experiencia es más integrada y sencilla;
- el **costo de cambio** es alto (lección 27.1): salir del ecosistema significa perder comodidad, apps compradas y costumbres;
- Apple puede cobrar **precios altos** y tiene una base de más de **2.000 millones de dispositivos activos** (dato informado por Apple a inicios de 2023).
## Hardware que alimenta servicios
El iPhone es el centro: genera alrededor de la mitad de los ingresos y es la puerta a los servicios, que tienen **márgenes** mucho mayores que el hardware. Apple también cobra una **comisión** (normalmente de hasta 30 %, menor en algunos casos) por las compras dentro de la App Store, y recibe pagos de Google por ser el buscador predeterminado de Safari (lección 31.2).
## Las críticas
- **Jardín amurallado:** reguladores y desarrolladores acusan a Apple de limitar la competencia (por ejemplo, en pagos dentro de las apps). La **Ley de Mercados Digitales** de la Unión Europea obligó a Apple, desde 2024, a permitir tiendas de aplicaciones alternativas en la UE, y en EE. UU. hubo demandas antimonopolio y el juicio con Epic Games.
- **Precios altos** y reparaciones costosas.
- **Dependencia del iPhone** y de la fabricación en China (ensamblaje por Foxconn y otros), aunque Apple traslada parte de la producción a India y Vietnam.
! Ecosistema de Apple | Apple controla el hardware, el sistema operativo, los chips y los servicios, y hace que todo funcione mejor junto. Esto da una experiencia integrada, precios altos y un costo de cambio elevado para los usuarios, pero atrae críticas de «jardín amurallado» y presión de los reguladores.
@ Si Ana usara una Mac en lugar de su PC, no tendría una «RTX Ejemplo»: los Mac actuales usan solo los chips de Apple con GPU integrada. Es un ejemplo del control total de Apple sobre su hardware.
# Apple y la Ley de Mercados Digitales | La Comisión Europea designó a Apple como «guardián de acceso» según la Ley de Mercados Digitales; desde marzo de 2024 Apple permitió en la UE tiendas de aplicaciones alternativas y otros sistemas de pago, y en 2025 la Comisión le impuso una multa de 500 millones de euros por restricciones a los desarrolladores. | Comisión Europea (2024–2025) y comunicados de Apple.
% Hitos de Apple | 2025 | Historia corporativa de Apple
| Año | Hito |
| 1976 | Fundación |
| 1984 | Macintosh |
| 1997 | Regresa Steve Jobs |
| 2007 | iPhone |
| 2008 | App Store |
| 2011 | Tim Cook, CEO |
| 2020 | Primeros Mac con chip M1 |
~ «Apple es solo una empresa de hardware.» Los servicios son una parte grande y muy rentable de su negocio.
~ «Apple fabrica sus iPhone.» Los diseña; los ensamblan socios como Foxconn y los chips los fabrica TSMC.
~ «El ecosistema no tiene desventajas para el usuario.» Puede limitar opciones y encarecer cambiar de marca.
* Haz una lista de los productos y servicios de Apple que usa alguien que conozcas y explica qué perdería si cambiara a otra marca. | Ejemplo: iPhone, AirPods, iCloud y Apple Music; perdería la sincronización automática de fotos y mensajes, la conexión fácil de los AirPods, las apps compradas y el respaldo en iCloud; tendría que aprender otro sistema y transferir datos.
Q: ¿En qué año se lanzó el iPhone? | 2001 | *2007 | 2010 | 2015 | La App Store llegó en 2008.
Q: ¿Qué es el «costo de cambio» en el ecosistema de Apple? | El precio del iPhone | *Lo difícil o costoso que es para un usuario dejar de usar productos de Apple | Un impuesto | El tipo de cambio | El ecosistema lo eleva.
VF: Desde 2024 Apple permite tiendas de aplicaciones alternativas en la Unión Europea. | V | Por la Ley de Mercados Digitales.
Q: ¿Quién es el director general de Apple desde 2011? | Steve Jobs | Steve Wozniak | *Tim Cook | Satya Nadella | Sucedió a Steve Jobs.
Q: ¿Qué parte del negocio de Apple tiene márgenes mucho mayores que el hardware? | Los cables | *Los servicios | Las tiendas físicas | Las cajas | App Store, iCloud, Apple Music y otros.
= Apple se fundó en 1976 y triunfó con el iPhone (2007) y la App Store (2008).
= Controla hardware, sistema operativo, chips y servicios.
= Su ecosistema da una experiencia integrada y un costo de cambio alto.
= Los servicios son muy rentables.
= Enfrenta críticas y regulación por ser un «jardín amurallado».
& Apple, ecosistema, iPhone, App Store, servicios, jardín amurallado, Ley de Mercados Digitales, Tim Cook
`],
["30.2", "Apple: ingresos por producto; Apple Silicon y TSMC", 45, false, `
? ¿Por qué Apple dejó de usar procesadores de Intel en sus Mac?
> Interpretar los ingresos de Apple por producto.
> Explicar qué es Apple Silicon y por qué Apple diseña sus chips.
> Describir la relación de Apple con TSMC.
## Los ingresos (año fiscal 2024)
El año fiscal de Apple termina a finales de **septiembre**. En el AF 2024 tuvo ingresos de unos **391.000 millones de dólares**:
- **iPhone:** unos 201.200 millones (51 %).
- **Servicios:** unos 96.200 millones (25 %).
- **Wearables, hogar y accesorios** (Apple Watch, AirPods, Apple TV, HomePod): unos 37.000 millones (9 %).
- **Mac:** unos 30.000 millones (8 %).
- **iPad:** unos 26.700 millones (7 %).
Su **margen bruto** fue de alrededor del **46 %**: cerca del 37 % en productos y del 74 % en servicios. La **utilidad neta** fue de unos 93.700 millones. En el AF 2025 sus ingresos superaron los 410.000 millones (consulta su 10-K para el dato exacto).
## Apple Silicon
Apple diseña sus propios chips desde el **A4** (2010, iPhone 4 y primer iPad). En **noviembre de 2020** lanzó el **M1**, su primer chip para Mac, y en unos dos años dejó por completo los procesadores de **Intel** que usaba desde 2006. Los chips de Apple (A para iPhone y M para Mac y iPad):
- usan la **arquitectura Arm** (con licencia), con núcleos de CPU diseñados por Apple;
- integran **GPU** propias, una **NPU** (Neural Engine) para IA y otros bloques;
- usan **memoria unificada** compartida por CPU y GPU (lección 7.1).
Ventajas: mucha **eficiencia** (más batería y menos calor), control del calendario y diferenciación. Apple diseña también sus propios **módems** (C1, en 2025) para depender menos de Qualcomm.
## TSMC, su socio clave
Todos los chips avanzados de Apple se fabrican en **TSMC**. Apple suele ser el **primer gran cliente** de cada nodo nuevo (N5 con el A14 y el M1; N3 con el A17 Pro y el M3), gracias a sus volúmenes enormes y chips pequeños (lección 5.5). Durante años fue el **mayor cliente** de TSMC. Esta relación muestra la dependencia mutua: Apple depende de TSMC y de Taiwán; TSMC, de los pedidos de Apple.
## La GPU en Apple
Los Mac con Apple Silicon **no admiten tarjetas gráficas** de NVIDIA ni de AMD: usan la GPU integrada del chip M. Los chips más grandes (M Max y M Ultra) tienen GPU potentes y mucha memoria unificada, populares para edición de video y para ejecutar modelos de IA locales. Para entrenar modelos grandes, Apple usa centros de datos (en 2024 informó que entrenó sus modelos base con TPU de Google) y desarrolla servidores con sus propios chips para su «Private Cloud Compute».
! Ingresos y chips de Apple | En el AF 2024, Apple tuvo ingresos de unos 391.000 millones de dólares (iPhone 51 %, Servicios 25 %) y un margen bruto de 46 %. Diseña sus propios chips Arm (A y M) con GPU y Neural Engine integrados; dejó a Intel en los Mac desde 2020 y fabrica todo en TSMC, de la que suele ser el primer cliente en cada nodo.
@ La «RTX Ejemplo» y el chip M de un MacBook se fabrican en la misma empresa, TSMC, pero el MacBook no puede usar la tarjeta: Apple controla su GPU por completo.
# El M1 | Apple presentó el 10 de noviembre de 2020 el M1, su primer chip para Mac, fabricado por TSMC en 5 nm con 16.000 millones de transistores, e inició la transición de los procesadores Intel a Apple Silicon, que completó en 2023 con el Mac Pro. | Comunicados de Apple (noviembre de 2020 y junio de 2023).
% Ingresos de Apple por producto | Año fiscal 2024 (terminado el 28 de septiembre de 2024) | Apple, informe 10-K (millones de USD)
| Producto | Ingresos |
| iPhone | 201.183 |
| Servicios | 96.169 |
| Wearables, hogar y accesorios | 37.005 |
| Mac | 29.984 |
| iPad | 26.694 |
| Total | 391.035 |
~ «Apple fabrica sus chips.» Los diseña; los fabrica TSMC.
~ «Los Mac usan GPU de NVIDIA.» Usan la GPU integrada de los chips M.
~ «El Mac es el mayor negocio de Apple.» Es el iPhone, seguido de Servicios.
* Con la tabla, calcula qué porcentaje de los ingresos de Apple vino del iPhone y de Servicios. Si los Servicios tienen un margen bruto de 74 % y los productos de 37 %, ¿qué negocio aporta más utilidad bruta en dólares? | iPhone: 201.183 ÷ 391.035 ≈ 51 %. Servicios: ≈ 25 %. Utilidad bruta de Servicios: 96.169 × 0,74 ≈ 71.200 millones. Productos: (391.035 − 96.169) × 0,37 ≈ 109.100 millones. Los productos aportan más utilidad bruta total, pero los Servicios, con una cuarta parte de los ingresos, aportan cerca del 40 % de la utilidad bruta.
N: Si Servicios aportó 96.169 de 391.035 millones, ¿qué porcentaje representa? (redondea a entero) | 25 | 2 | % | 96.169 ÷ 391.035 × 100 ≈ 25 %.
Q: ¿Cuál fue el primer chip de Apple para Mac? | A4 | *M1 | Core i9 | Snapdragon | Se lanzó en noviembre de 2020.
VF: Apple suele ser el primer gran cliente de cada nodo nuevo de TSMC. | V | Por ejemplo, N5 y N3.
Q: ¿Qué arquitectura usan los chips de Apple? | x86 | *Arm (con licencia) | RISC-V | MIPS | Con núcleos diseñados por Apple.
Q: ¿Qué usan los Mac con Apple Silicon como GPU? | Tarjetas NVIDIA | Tarjetas AMD | *La GPU integrada en el chip M | No tienen GPU | Con memoria unificada.
= Apple ingresó unos 391.000 millones en el AF 2024; el iPhone aportó el 51 %.
= Los servicios dan una gran parte de la utilidad bruta.
= Apple diseña chips Arm propios desde 2010 y dejó a Intel en los Mac desde 2020.
= Todos sus chips avanzados se fabrican en TSMC.
= Los Mac usan GPU integrada; Apple casi no compra GPU de NVIDIA.
& Apple Silicon, M1, chip A, Arm, memoria unificada, Neural Engine, TSMC, iPhone
`],
["30.3", "Apple: organización funcional y secretismo", 35, false, `
? ¿Cómo coordina Apple a decenas de miles de ingenieros para lanzar productos tan integrados cada año?
> Describir la organización funcional de Apple.
> Explicar el papel del secretismo en su cultura.
> Analizar ventajas y riesgos de su modelo.
## Una estructura funcional
Como vimos en la lección 27.3, Apple se organiza por **funciones**, no por productos: hay grandes áreas de **diseño**, **ingeniería de hardware**, **tecnologías de hardware** (incluido el diseño de chips, dirigido durante años por Johny Srouji), **ingeniería de software**, **servicios**, **operaciones** (cadena de suministro), **ventas** y **marketing**, cada una con un líder experto que reporta al director general. Un producto como el iPhone requiere la colaboración de todas.
Ventajas: decisiones tomadas por expertos, una visión unificada del producto y una integración muy fina entre hardware y software. Desventaja: exige una coordinación enorme y una cultura de colaboración entre líderes; algunos analistas temen que la empresa sea más lenta para entrar a negocios nuevos, como la IA generativa, donde Apple fue criticada por llegar tarde con «Apple Intelligence» (2024).
## Operaciones: el legado de Tim Cook
Antes de ser director general, **Tim Cook** dirigió las **operaciones** y construyó una de las cadenas de suministro más eficientes del mundo: Apple diseña y especifica, compra componentes clave por adelantado (a veces financia fábricas de sus proveedores) y encarga el ensamblaje a socios como **Foxconn**, **Pegatron** y **Luxshare**, sobre todo en China y, cada vez más, en India y Vietnam.
## El secretismo
Apple es famosa por su **confidencialidad**: los equipos saben solo lo necesario sobre otros proyectos, los prototipos se camuflan y las filtraciones se persiguen. Ventajas: sorprender en los lanzamientos y proteger diseños. Desventajas: menos colaboración abierta con la comunidad científica (aunque Apple publica más investigación en IA desde 2023) y dificultades para atraer a investigadores que quieren publicar.
## Gobierno y accionistas
Apple tiene un consejo de administración independiente y no tiene acciones de voto especial: es una empresa de **propiedad muy repartida**. Devuelve enormes cantidades de dinero a sus accionistas mediante **recompras de acciones** (más de 600.000 millones de dólares en la última década) y dividendos.
## Relación con NVIDIA
Apple y NVIDIA tuvieron una relación cercana hasta finales de los 2000, pero se distanciaron tras problemas con chips gráficos defectuosos en laptops (lección 4.3) y desacuerdos posteriores; desde mediados de la década de 2010 los Mac no usan GPU de NVIDIA. Hoy Apple compite con NVIDIA de forma indirecta (chips con IA en el dispositivo y servidores propios) y, según reportes de prensa, ha usado GPU de NVIDIA en la nube para algunos trabajos de IA. Ambas comparten a TSMC como fabricante.
! Organización de Apple | Apple se organiza por funciones (diseño, hardware, chips, software, servicios, operaciones, ventas), con líderes expertos que colaboran en cada producto. Su cadena de suministro, construida por Tim Cook, y su secretismo son parte de su ventaja; a cambio, puede ser más lenta en negocios nuevos como la IA generativa.
@ Si la «RTX Ejemplo» fuera de Apple, nadie fuera del equipo sabría su nombre hasta el día del anuncio, y el mismo equipo de chips que diseña el iPhone la habría diseñado.
# La recompra de acciones de Apple | En mayo de 2024, Apple anunció un programa de recompra de acciones de 110.000 millones de dólares, el mayor de su historia, como parte de una política de devolver efectivo a sus accionistas que la ha llevado a recomprar más de 600.000 millones de dólares en acciones desde 2013. | Comunicado de resultados de Apple (2 de mayo de 2024).
% Áreas funcionales de Apple | 2025 | Sitio de liderazgo de Apple y análisis publicados
| Área | Responsabilidad |
| Diseño | Aspecto y experiencia de los productos |
| Ingeniería de hardware | iPhone, Mac, iPad y demás |
| Tecnologías de hardware | Chips (A, M, módems) |
| Ingeniería de software | iOS, macOS y otros sistemas |
| Servicios | App Store, iCloud, Apple Music, Apple TV+ |
| Operaciones | Cadena de suministro y ensamblaje |
~ «Apple tiene una división independiente para cada producto.» Se organiza por funciones.
~ «El secretismo solo tiene ventajas.» También limita la colaboración y la atracción de investigadores.
~ «Apple y NVIDIA siempre fueron rivales.» Colaboraron hasta finales de los 2000.
* Compara la estructura de Apple con la de NVIDIA (lección 24.1) en tres aspectos: número de reportes del CEO, organización por funciones o proyectos y cultura de comunicación. | Apple: el CEO tiene un número moderado de líderes funcionales; se organiza por funciones; cultura de secretismo entre equipos. NVIDIA: el CEO tiene unos 60 reportes directos; se organiza por proyectos y misión; comunicación abierta en reuniones de grupo y correos «cinco cosas principales».
Q: ¿Cómo se organiza Apple? | Por productos | *Por funciones | Como holding | Por países | Diseño, hardware, software, operaciones…
Q: ¿Qué área dirigía Tim Cook antes de ser director general? | Diseño | *Operaciones | Software | Marketing | Construyó su cadena de suministro.
VF: Los Mac actuales no usan GPU de NVIDIA. | V | Usan la GPU integrada de los chips M.
Q: ¿Qué empresa ensambla gran parte de los iPhone? | TSMC | *Foxconn | Samsung | Intel | También Pegatron y Luxshare.
Q: ¿Cuál es una desventaja del secretismo de Apple? | Sorprender en los lanzamientos | *Menos colaboración abierta y dificultad para atraer investigadores que quieren publicar | Proteger diseños | Más filtraciones | También puede frenar la innovación abierta.
= Apple se organiza por funciones con líderes expertos.
= Tim Cook construyó una cadena de suministro muy eficiente.
= El secretismo protege diseños, pero limita la colaboración.
= Apple devuelve mucho efectivo a sus accionistas con recompras.
= Apple y NVIDIA se distanciaron; comparten a TSMC.
& Apple, estructura funcional, Tim Cook, cadena de suministro, Foxconn, secretismo, recompra de acciones
`],
["30.4", "Microsoft: Windows, Office, Azure, Xbox, LinkedIn", 40, true, `
? ¿Cómo una empresa que empezó vendiendo un lenguaje de programación se convirtió en una de las más valiosas del mundo?
> Narrar la historia de Microsoft.
> Identificar sus principales productos y servicios.
> Explicar su transformación hacia la nube y las suscripciones.
## Historia
**Microsoft** se fundó en **1975** por **Bill Gates** y **Paul Allen**, que escribieron un intérprete del lenguaje BASIC para la computadora Altair. En 1981 creó el sistema **MS-DOS** para la PC de IBM, conservando el derecho a venderlo a otros fabricantes: así nació la alianza «Wintel» (lección 28.4). Con **Windows** (1985, y sobre todo Windows 95) y **Office** dominó la computación personal. **Steve Ballmer** fue director general de 2000 a 2014, y desde **febrero de 2014** lo es **Satya Nadella**, que dirigió la transformación de la empresa hacia la **nube** y las **suscripciones**.
## Los negocios
- **Windows:** el sistema operativo de la mayoría de las PC del mundo; se vende sobre todo a fabricantes de computadoras.
- **Microsoft 365** (antes Office): Word, Excel, PowerPoint, Outlook y **Teams**, hoy como **suscripción** para personas y empresas.
- **Azure:** la nube de Microsoft, segunda del mundo después de AWS, donde corren servicios de empresas y modelos de IA.
- **Dynamics:** software empresarial (ventas, finanzas, operaciones).
- **LinkedIn** (comprada en 2016 por unos 26.200 millones de dólares): la red social profesional.
- **GitHub** (comprada en 2018 por unos 7.500 millones): la plataforma de código, con **GitHub Copilot**, un asistente de programación con IA.
- **Xbox y juegos:** consolas, Game Pass y estudios; en **octubre de 2023** completó la compra de **Activision Blizzard** por unos 69.000 millones de dólares (Call of Duty, World of Warcraft, Candy Crush), la mayor adquisición de su historia.
- **Surface** (PC propias), **Bing** (buscador) y publicidad.
- **Copilot:** asistentes de IA integrados en Windows, Microsoft 365 y otros productos.
## La transformación de Nadella
Bajo Nadella, Microsoft:
- priorizó la **nube** («la nube primero, lo móvil primero») y convirtió Office en suscripción;
- se abrió a otras plataformas (Office en iPhone y Android, Linux en Azure) y al **código abierto**;
- apostó temprano por la **IA generativa** con su alianza con **OpenAI** (lección 30.5).
Su capitalización pasó de unos 300.000 millones de dólares en 2014 a varios billones, y en varios momentos fue la empresa más valiosa del mundo.
! Microsoft | Fundada en 1975 por Bill Gates y Paul Allen, dominó la PC con Windows y Office. Bajo Satya Nadella (CEO desde 2014) se transformó hacia la nube (Azure), las suscripciones (Microsoft 365) y la IA (alianza con OpenAI, Copilot), con negocios como LinkedIn, GitHub y Xbox (que compró Activision Blizzard en 2023).
@ La PC donde Ana instala la «RTX Ejemplo» usa Windows y DirectX, de Microsoft. Y la nube Azure compra miles de GPU hermanas de su tarjeta para centros de datos.
# La compra de Activision Blizzard | Microsoft completó el 13 de octubre de 2023 la compra de Activision Blizzard por unos 69.000 millones de dólares, tras casi dos años de revisiones regulatorias en EE. UU., la Unión Europea y el Reino Unido. | Comunicado de Microsoft (13 de octubre de 2023).
% Hitos de Microsoft | 2025 | Historia corporativa de Microsoft
| Año | Hito |
| 1975 | Fundación |
| 1981 | MS-DOS para la PC de IBM |
| 1995 | Windows 95 |
| 2010 | Azure (como Windows Azure) |
| 2014 | Satya Nadella, CEO |
| 2016 | Compra de LinkedIn |
| 2018 | Compra de GitHub |
| 2023 | Compra de Activision Blizzard; inversión ampliada en OpenAI |
~ «Microsoft vive de vender Windows.» Hoy gana más con la nube y las suscripciones.
~ «Office se compra una sola vez.» Hoy es sobre todo una suscripción (Microsoft 365).
~ «Microsoft no tiene que ver con los juegos.» Tiene Xbox y Activision Blizzard.
* Haz una lista de 6 productos de Microsoft que una persona o empresa podría usar en un día y di cuál se paga con suscripción. | Ejemplo: Windows (incluido en la PC), Outlook y Teams (Microsoft 365, suscripción), Excel (suscripción), LinkedIn (gratis o Premium por suscripción), GitHub Copilot (suscripción), Xbox Game Pass (suscripción). Una empresa además usaría Azure (pago por uso).
Q: ¿Quiénes fundaron Microsoft en 1975? | Steve Jobs y Steve Wozniak | *Bill Gates y Paul Allen | Larry Page y Sergey Brin | Jensen Huang y Chris Malachowsky | Empezaron con BASIC para la Altair.
Q: ¿Quién es director general de Microsoft desde 2014? | Bill Gates | Steve Ballmer | *Satya Nadella | Tim Cook | Dirigió la transformación hacia la nube.
VF: Microsoft compró Activision Blizzard en 2023 por unos 69.000 millones de dólares. | V | La mayor adquisición de su historia.
Q: ¿Qué es Azure? | Un videojuego | *La nube de Microsoft | Un sistema operativo de celular | Un buscador | Es la segunda nube del mundo.
Q: ¿Qué empresa de código compró Microsoft en 2018? | LinkedIn | *GitHub | Skype | Mojang | Hoy ofrece GitHub Copilot.
= Microsoft se fundó en 1975 y dominó la PC con Windows y Office.
= Satya Nadella (CEO desde 2014) la llevó a la nube y las suscripciones.
= Sus negocios incluyen Azure, Microsoft 365, LinkedIn, GitHub, Xbox y Dynamics.
= Compró Activision Blizzard en 2023.
= Apostó temprano por la IA generativa con OpenAI y Copilot.
& Microsoft, Windows, Microsoft 365, Azure, Satya Nadella, LinkedIn, GitHub, Xbox, Activision Blizzard
`],
["30.5", "Microsoft: segmentos y la alianza con OpenAI", 45, false, `
? ¿Por qué Microsoft invirtió más de 13.000 millones de dólares en una empresa que no era suya?
> Interpretar los segmentos de ingresos de Microsoft.
> Narrar la historia de la alianza entre Microsoft y OpenAI.
> Analizar sus beneficios y tensiones.
## Los segmentos
El año fiscal de Microsoft termina en **junio**. En el **AF 2024** (julio de 2023 a junio de 2024) tuvo ingresos de unos **245.100 millones de dólares**, divididos (con la clasificación vigente ese año) en:
- **Intelligent Cloud** (Azure, servidores, servicios empresariales): unos 105.400 millones.
- **Productivity and Business Processes** (Microsoft 365, LinkedIn, Dynamics): unos 77.700 millones.
- **More Personal Computing** (Windows, Xbox, Surface, búsqueda y publicidad): unos 62.000 millones.
Su **utilidad de operación** fue de unos 109.400 millones (margen de alrededor del 45 %) y su utilidad neta de unos 88.100 millones. En el **AF 2025** sus ingresos llegaron a unos **281.700 millones** y Microsoft informó que **Azure** superó los 75.000 millones de dólares de ingresos anuales; ese año reorganizó la forma de presentar sus segmentos.
## La alianza con OpenAI
- **2019:** Microsoft invirtió **1.000 millones de dólares** en **OpenAI**, que se comprometió a usar **Azure** como su nube.
- **2021 y 2023:** nuevas inversiones; en **enero de 2023**, tras el éxito de ChatGPT, Microsoft anunció una inversión de varios años que la prensa estimó en unos **10.000 millones de dólares**.
- Microsoft construyó para OpenAI **supercomputadoras** en Azure con decenas de miles de GPU de **NVIDIA**.
- A cambio, obtuvo derechos para usar los modelos de OpenAI en sus productos (**Copilot**, Bing, Azure OpenAI Service) y una parte de sus ganancias.
## Las tensiones y el cambio
Con el tiempo, la relación se volvió más compleja: OpenAI necesitaba más cómputo del que Microsoft le daba y firmó acuerdos con otras nubes (Oracle, Google Cloud, CoreWeave), y Microsoft contrató a su propio equipo de IA y desarrolló modelos propios. En **octubre de 2025**, ambas anunciaron una reestructuración: OpenAI se convirtió en una empresa de beneficio público controlada por su fundación sin fines de lucro, y Microsoft quedó con una participación de alrededor del **27 %** y derechos sobre la tecnología por varios años más, según lo informado.
## Qué le dio a Microsoft
- Una ventaja temprana en **IA generativa** frente a Google y Amazon.
- Crecimiento de **Azure** por la demanda de servicios de IA.
- Productos nuevos para vender por suscripción (**Microsoft 365 Copilot**).
- También **costos enormes**: Microsoft fue uno de los mayores compradores de GPU de NVIDIA en 2023–2025 y anunció inversiones de capital de decenas de miles de millones de dólares por trimestre.
! Segmentos de Microsoft y OpenAI | En el AF 2024, Microsoft tuvo ingresos de unos 245.100 millones de dólares: Intelligent Cloud 105.400, Productivity and Business Processes 77.700 y More Personal Computing 62.000, con un margen de operación de 45 %. Su alianza con OpenAI (desde 2019) le dio una ventaja en IA generativa a cambio de grandes inversiones en GPU; en 2025 quedó con alrededor del 27 % de OpenAI.
@ Muchas de las respuestas que da un chatbot de OpenAI se generaron en GPU de NVIDIA dentro de Azure: hermanas de centro de datos de la «RTX Ejemplo», compradas por Microsoft.
# La primera inversión en OpenAI | El 22 de julio de 2019, Microsoft y OpenAI anunciaron una alianza en la que Microsoft invertiría 1.000 millones de dólares y se convertiría en el proveedor exclusivo de nube de OpenAI, para construir juntos supercomputadoras de IA en Azure. | Comunicados de Microsoft y OpenAI (22 de julio de 2019).
% Ingresos de Microsoft por segmento | Año fiscal 2024 (terminado el 30 de junio de 2024) | Microsoft, informe 10-K (millones de USD)
| Segmento | Ingresos |
| Intelligent Cloud | 105.362 |
| Productivity and Business Processes | 77.728 |
| More Personal Computing | 62.032 |
| Total | 245.122 |
~ «Microsoft es dueña de OpenAI.» Tiene una participación importante (alrededor del 27 % tras 2025), no el control.
~ «Windows es el mayor negocio de Microsoft.» La nube es su segmento más grande.
~ «La IA solo le trae ganancias a Microsoft.» También le exige inversiones enormes en GPU y centros de datos.
^ ¿Fue buena la apuesta de Microsoft por OpenAI? | Sí: le dio liderazgo temprano en IA generativa y crecimiento en Azure. ; No del todo: generó dependencia de otra empresa y tensiones, y costos enormes. ; Depende: de que los servicios de IA generen suficientes ingresos para pagar la inversión.
* Con la tabla, calcula el porcentaje de cada segmento de Microsoft. Luego compara su margen de operación (45 %) con el de Apple (32 %) y explica la diferencia. | Intelligent Cloud: 105.362 ÷ 245.122 ≈ 43 %; Productivity: ≈ 32 %; More Personal Computing: ≈ 25 %. Microsoft tiene mayor margen porque vende sobre todo software, suscripciones y nube, con costos de producción por unidad bajos; Apple vende sobre todo hardware, que cuesta fabricar.
N: Si Intelligent Cloud aportó 105.362 de 245.122 millones, ¿qué porcentaje representa? (redondea a entero) | 43 | 2 | % | 105.362 ÷ 245.122 × 100 ≈ 43 %.
Q: ¿Cuándo termina el año fiscal de Microsoft? | Diciembre | *Junio | Septiembre | Enero | El AF 2024 terminó el 30 de junio de 2024.
VF: En 2019 Microsoft invirtió 1.000 millones de dólares en OpenAI. | V | Y se convirtió en su proveedor de nube.
Q: ¿Qué segmento fue el mayor de Microsoft en el AF 2024? | More Personal Computing | Productivity and Business Processes | *Intelligent Cloud | Gaming | Incluye Azure.
Q: ¿Qué participación aproximada en OpenAI conservó Microsoft tras la reestructuración de 2025? | 100 % | 49 % | *Alrededor del 27 % | 0 % | Según lo informado en octubre de 2025.
= Microsoft ingresó unos 245.100 millones en el AF 2024; la nube es su mayor segmento.
= Su margen de operación ronda el 45 %.
= En el AF 2025 sus ingresos llegaron a unos 281.700 millones; Azure superó los 75.000 millones.
= Su alianza con OpenAI (desde 2019) le dio ventaja en IA generativa.
= En 2025 la relación se reestructuró; Microsoft quedó con alrededor del 27 %.
& Microsoft, Intelligent Cloud, Azure, OpenAI, Copilot, segmento, margen de operación
`],
["30.6", "Microsoft y NVIDIA: Azure, DirectX y chips Maia", 35, false, `
? ¿Microsoft es cliente, socio o competidor de NVIDIA?
> Describir las distintas relaciones entre Microsoft y NVIDIA.
> Explicar el papel de DirectX y Windows en las tarjetas de NVIDIA.
> Analizar la estrategia de chips propios de Microsoft.
## Cliente
Microsoft es uno de los **mayores compradores de GPU de NVIDIA** del mundo. Las usa en **Azure** para sus propios servicios (Copilot, Bing), para OpenAI y para rentarlas a empresas. Azure fue una de las primeras nubes en ofrecer sistemas con H100 y con GB200 NVL72. Varios analistas estimaron que Microsoft fue el mayor comprador de GPU Hopper en 2024.
## Socio
- **DirectX y Windows:** las GeForce funcionan sobre Windows y DirectX; Microsoft y NVIDIA colaboran en funciones como el trazado de rayos (DXR, lección 20.3), DirectStorage, DirectSR y el renderizado neuronal.
- **Xbox:** la primera Xbox usó una GPU de NVIDIA (2001); las siguientes, chips de AMD.
- **PC con IA:** Windows incorpora funciones de IA que pueden usar GPU RTX y NPU.
- **Software:** Azure ofrece software de NVIDIA (AI Enterprise, DGX Cloud) y ambas colaboran en herramientas.
## Competidor (en parte)
- **Maia:** en **noviembre de 2023**, Microsoft presentó **Maia 100**, su propio acelerador de IA para Azure, y **Cobalt**, su propia CPU Arm para servidores. Busca reducir costos y depender menos de NVIDIA, aunque su despliegue fue gradual y Microsoft sigue comprando GPU de NVIDIA a gran escala.
- **Inversión en AMD:** Azure también ofrece GPU **AMD Instinct** MI300X, lo que da a Microsoft más poder de negociación.
## La relación de poder
- Microsoft necesita a NVIDIA para competir en IA: sus GPU son, hoy, la base de Azure para IA.
- NVIDIA necesita a Microsoft: es uno de sus clientes más grandes.
- Microsoft diversifica (Maia, AMD) para no depender de un solo proveedor; NVIDIA diversifica clientes (nubes especializadas, gobiernos) para no depender de unos pocos hiperescaladores.
Es un ejemplo perfecto de **«coopetencia»**: cooperar y competir al mismo tiempo (lección 33.1).
! Microsoft y NVIDIA | Microsoft es uno de los mayores compradores de GPU de NVIDIA para Azure; es socio en Windows, DirectX y software; y competidor parcial con su acelerador Maia (2023) y su CPU Cobalt, además de usar GPU de AMD. Ambas se necesitan y diversifican: es «coopetencia».
@ La «RTX Ejemplo» de Ana funciona gracias a Windows y DirectX de Microsoft; mientras tanto, Microsoft compra a NVIDIA miles de GPU de centro de datos y diseña su propio chip Maia para sustituir una parte de ellas.
# Maia 100 y Cobalt | En su conferencia Ignite, el 15 de noviembre de 2023, Microsoft presentó Maia 100, un acelerador de IA diseñado por la empresa para Azure, fabricado por TSMC en 5 nm, y Cobalt 100, una CPU de servidor basada en Arm. | Blog oficial de Microsoft (15 de noviembre de 2023).
% Las relaciones entre Microsoft y NVIDIA | 2025 | Comunicados de ambas empresas
| Tipo | Ejemplos |
| Cliente | GPU H100, Blackwell y racks NVL72 para Azure |
| Socio | Windows, DirectX (DXR, DirectSR), software en Azure |
| Competidor parcial | Acelerador Maia, CPU Cobalt, uso de GPU de AMD |
~ «Microsoft solo compra a NVIDIA.» También diseña chips propios y usa GPU de AMD.
~ «Maia reemplazó a las GPU de NVIDIA en Azure.» Su despliegue fue gradual; Azure sigue usando muchas GPU de NVIDIA.
~ «La relación es solo comercial.» También colaboran en software y en Windows.
* Escribe tres razones por las que Microsoft diseña su propio chip Maia y tres razones por las que sigue comprando GPU de NVIDIA. | Diseña Maia: reducir costos, asegurar suministro y optimizar para sus propios modelos y servicios; ganar poder de negociación. Sigue comprando NVIDIA: rendimiento líder, ecosistema CUDA que usan sus clientes, disponibilidad de sistemas completos y rapidez para ofrecer IA.
Q: ¿Qué es Maia 100? | Una consola | *Un acelerador de IA diseñado por Microsoft para Azure | Una GPU de NVIDIA | Un sistema operativo | Se presentó en noviembre de 2023.
Q: ¿Cuál es una forma en que Microsoft es socio de NVIDIA? | Fabricar sus chips | *Colaborar en Windows y DirectX, como el trazado de rayos | Vender sus tarjetas | Diseñar sus GPU | DXR, DirectSR, renderizado neuronal.
VF: Azure ofrece también GPU de AMD Instinct. | V | Por ejemplo, MI300X.
Q: ¿Qué significa «coopetencia»? | Competir sin reglas | *Cooperar y competir al mismo tiempo | Comprar a la competencia | Una fusión | Microsoft y NVIDIA son un ejemplo.
Q: ¿Qué CPU de servidor presentó Microsoft en 2023? | Grace | *Cobalt | Graviton | EPYC | Basada en Arm.
= Microsoft es uno de los mayores compradores de GPU de NVIDIA.
= Colaboran en Windows, DirectX y software.
= Microsoft diseña Maia y Cobalt, y usa GPU de AMD.
= Ambas se necesitan y diversifican.
= Su relación es un ejemplo de «coopetencia».
& Microsoft, Azure, DirectX, Maia, Cobalt, coopetencia, AMD Instinct, hiperescalador
`]
  ],
  extra: ``
});
