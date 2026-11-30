registrarModulo({
  id: 27, nivel: 7, quizMin: 20,
  titulo: "Cómo analizar una empresa tecnológica",
  desc: "Antes de estudiar a Apple, Microsoft, Google, Amazon, AMD, Intel, Samsung, TSMC, Meta y Tesla, aprendemos las herramientas para analizarlas a todas igual: modelos de negocio, lectura de ingresos y márgenes, formas de organizarse y una ficha de empresa que usaremos en todo el nivel.",
  objetivos: ["Distinguir los principales modelos de negocio tecnológicos.", "Interpretar ingresos por segmento, margen y flujo de caja.", "Comparar estructuras organizacionales funcionales, divisionales y de holding.", "Llenar una ficha de empresa con datos fechados y fuentes."],
  actividad: { min: 40, titulo: "La ficha de NVIDIA",
    texto: "Llena la ficha de empresa del curso (lección 27.4) para NVIDIA con lo aprendido en los Niveles 1 a 6. Cada dato numérico debe llevar su fecha y su fuente. Después compárala con la ficha de NVIDIA de la sección «Empresas» del sitio.",
    pasos: ["Fundación y personas clave.", "Productos y servicios principales.", "Ingresos por mercado (AF 2025) con fuente.", "Modelo de negocio en tres frases.", "Organización.", "Relación con otras empresas del curso.", "Tres riesgos y tres fortalezas."],
    solucion: "Fundación: 1993, Jensen Huang, Chris Malachowsky y Curtis Priem; CEO Jensen Huang. Productos: GPU GeForce, RTX PRO, GPU y sistemas de centros de datos (H100, B200, GB200 NVL72), redes (InfiniBand, Spectrum-X), CPU Grace, DRIVE, Jetson, software (CUDA, AI Enterprise, Omniverse). Ingresos AF 2025 (10-K): 130.497 millones de USD; Data Center 115.186; Gaming 11.350; ProViz 1.878; Automotive 1.694; OEM 389. Modelo: fabless; vende chips, sistemas y software de computación acelerada; margen bruto del 75 %. Organización: estructura plana con unos 60 reportes directos del CEO, mayoría de empleados en I+D. Relaciones: proveedor TSMC, SK hynix, Samsung, Micron; clientes hiperescaladores; competidores AMD, Intel y chips propios de las nubes. Fortalezas: CUDA, sistemas completos, margen; riesgos: TSMC/Taiwán, concentración de clientes, controles de exportación." },
  lecciones: [
["27.1", "Modelos de negocio: hardware, software, suscripción, publicidad, nube, plataforma", 45, true, `
? ¿Cómo ganan dinero empresas que regalan sus servicios, como un buscador o una red social?
> Identificar los principales modelos de negocio de la tecnología.
> Relacionar cada modelo con empresas reales.
> Explicar ventajas y riesgos de cada modelo.
## Qué es un modelo de negocio
Un **modelo de negocio** responde tres preguntas: ¿qué valor ofrece la empresa?, ¿a quién?, y ¿cómo cobra por ello? Dos empresas tecnológicas pueden ser igual de grandes y ganar dinero de maneras muy distintas.
## Los modelos principales
- **Venta de hardware:** se cobra una vez por un producto físico (celulares, PC, chips, autos). Ejemplos: Apple (iPhone), NVIDIA (GPU), Samsung, Tesla (autos). Ventaja: ingresos grandes por unidad. Riesgo: ciclos de renovación y costos de fabricación.
- **Fabricación por encargo:** se cobra por producir para otros. Ejemplo: TSMC.
- **Software con licencia:** se cobra por usar un programa (antes, una licencia de Windows u Office en caja). Muy rentable porque copiar software cuesta casi nada.
- **Suscripción:** pagos recurrentes por mes o año (Microsoft 365, Apple Music y iCloud, YouTube Premium, Amazon Prime). Ventaja: ingresos **predecibles**. Riesgo: que los clientes cancelen.
- **Publicidad:** el servicio es gratis para el usuario y lo pagan los anunciantes, que quieren llegar a esa audiencia (Google, Meta, YouTube, y cada vez más Amazon). Ventaja: llega a miles de millones de personas. Riesgo: depende del gasto publicitario de las empresas (que cae en crisis) y de las reglas de privacidad.
- **Nube** (*cloud computing*): renta de cómputo, almacenamiento y servicios por uso (AWS, Azure, Google Cloud). Combina infraestructura cara con ingresos recurrentes.
- **Comercio y comisiones:** vender productos o cobrar comisión a otros vendedores (Amazon con su mercado, Apple con la App Store).
- **Licencias de propiedad intelectual:** cobrar por usar diseños o patentes (Arm, Qualcomm).
## Plataforma y ecosistema
Muchas grandes tecnológicas combinan varios modelos en una **plataforma** (lección 25.1): Apple vende hardware y cobra servicios y comisiones; Amazon vende productos, cobra comisiones, suscripciones, publicidad y nube; Microsoft vende software, suscripciones y nube. Cuantos más servicios usa un cliente dentro del mismo ecosistema, más difícil le resulta irse: a esto se le llama **costo de cambio** o efecto «jardín amurallado».
## Cómo identificar el modelo
Mira **de dónde vienen los ingresos** (segmentos en el informe anual, lección 27.2) y **quién paga**: ¿el usuario, una empresa, un anunciante? A veces el usuario no es el cliente: en una red social gratuita, el **cliente es el anunciante** y el usuario es la audiencia.
! Modelo de negocio | Forma en que una empresa crea valor y cobra por él: venta de hardware, fabricación por encargo, licencias de software, suscripciones, publicidad, nube, comercio y comisiones, o licencias de propiedad intelectual. Las grandes tecnológicas combinan varios en plataformas que hacen costoso cambiarse.
@ La «RTX Ejemplo» es venta de hardware. Pero alrededor de ella hay otros modelos: suscripciones de juegos en la nube, publicidad en las plataformas de transmisión donde se usa y la nube que renta GPU parecidas a empresas.
# El usuario no siempre es el cliente | En 2024, Alphabet obtuvo alrededor de 264.000 millones de dólares de publicidad (búsqueda, YouTube y red de Google) de unos 350.000 millones de ingresos totales, y Meta unos 160.600 millones de publicidad de 164.500 millones totales: la gran mayoría de lo que ganan lo pagan anunciantes, no usuarios. | Alphabet y Meta, informes anuales 10-K de 2024.
% Modelos de negocio y ejemplos | 2025 | Informes anuales de las empresas
| Modelo | Ejemplos |
| Venta de hardware | Apple, NVIDIA, Samsung, Tesla |
| Fabricación por encargo | TSMC |
| Suscripción | Microsoft 365, Amazon Prime, Apple Services |
| Publicidad | Google, Meta, YouTube |
| Nube | AWS, Azure, Google Cloud |
| Licencias de propiedad intelectual | Arm, Qualcomm |
~ «Si un servicio es gratis, la empresa no gana dinero.» Puede ganar con publicidad o con otros servicios.
~ «Cada empresa tiene un solo modelo.» Las grandes combinan varios.
~ «La suscripción siempre es mejor que la venta.» Da ingresos estables, pero exige retener clientes.
* Clasifica el modelo principal de estas empresas: Netflix, Arm, Uber, Spotify, Nintendo, AWS, Instagram. Luego indica quién paga en cada caso. | Netflix: suscripción (usuarios). Arm: licencias (empresas de chips). Uber: comisiones (pasajeros pagan, Uber cobra a conductores una comisión). Spotify: suscripción y publicidad (usuarios premium y anunciantes). Nintendo: venta de hardware y juegos (usuarios). AWS: nube (empresas). Instagram: publicidad (anunciantes).
Q: ¿Quién es el cliente principal de una red social gratuita? | El usuario | *El anunciante | El gobierno | El fabricante del celular | El usuario es la audiencia.
Q: ¿Qué modelo da ingresos más predecibles? | Venta única | *Suscripción | Publicidad en crisis | Donaciones | Son pagos recurrentes.
VF: Las grandes tecnológicas suelen combinar varios modelos de negocio. | V | Por ejemplo, Amazon: comercio, suscripción, publicidad y nube.
Q: ¿Qué modelo usa principalmente TSMC? | Publicidad | *Fabricación por encargo | Suscripción | Licencias de software | Fabrica para sus clientes.
Q: ¿Qué es el costo de cambio? | El precio del envío | *Lo difícil o costoso que resulta para un cliente irse a otro proveedor | Un impuesto | El tipo de cambio | Los ecosistemas lo aumentan.
= Un modelo de negocio explica qué valor se ofrece, a quién y cómo se cobra.
= Modelos: hardware, fabricación, software, suscripción, publicidad, nube, comisiones y licencias.
= Las grandes tecnológicas combinan varios en plataformas.
= A veces el usuario no es el cliente.
= Los ecosistemas aumentan el costo de cambio.
& modelo de negocio, suscripción, publicidad, nube, licencia, plataforma, costo de cambio, ecosistema
`],
["27.2", "Ingresos por segmento, margen y flujo de caja", 45, true, `
? ¿Qué números necesitas para saber si una empresa es un buen negocio?
> Interpretar los ingresos por segmento de una empresa.
> Calcular márgenes bruto, de operación y neto.
> Explicar el flujo de caja libre y el gasto de capital.
## Ingresos por segmento
Las empresas que cotizan en bolsa dividen sus ingresos en **segmentos** (lección 23.2): por producto, por tipo de cliente o por región. Leerlos responde: ¿de dónde viene el dinero?, ¿qué parte crece?, ¿qué depende de qué? Por ejemplo, Amazon informa Norteamérica, Internacional y AWS; Apple, iPhone, Mac, iPad, Wearables y Servicios.
## Tres márgenes
- **Margen bruto** = (ingresos − costo de ventas) ÷ ingresos. Indica cuánto cuesta producir lo vendido.
- **Margen de operación** = utilidad de operación ÷ ingresos. Resta también los gastos de investigación, ventas y administración. Indica la rentabilidad del negocio en sí.
- **Margen neto** = utilidad neta ÷ ingresos. Después de intereses, impuestos y otros conceptos.
Ejemplo de NVIDIA en el AF 2025: margen bruto ≈ 75 %, de operación ≈ 62 %, neto ≈ 56 %. Para comparar, Amazon tiene un margen de operación de alrededor del 11 % (2024), porque el comercio tiene costos enormes, aunque AWS por sí sola tiene un margen de operación de alrededor del 37 %.
## Flujo de caja
Las utilidades contables no son lo mismo que el **efectivo**. El **flujo de caja de operación** es el dinero que realmente generó el negocio. Si se le resta el **gasto de capital** (*capex*: inversiones en fábricas, centros de datos, equipos), se obtiene el **flujo de caja libre**: el dinero que queda para pagar deudas, repartir dividendos, recomprar acciones o hacer adquisiciones.
- Empresas con **capex alto** (TSMC, Amazon, Meta, Microsoft en la era de la IA) pueden tener mucha utilidad pero menos flujo de caja libre.
- Empresas **fabless** o de software suelen convertir una gran parte de sus utilidades en efectivo libre.
## Otros números útiles
- **Crecimiento** de ingresos año contra año.
- **Recompra de acciones** y **dividendos**: cómo devuelve dinero a los accionistas.
- **Deuda** y **efectivo** en el balance.
- **Empleados** e **ingresos por empleado**.
- Métricas propias de cada negocio: usuarios activos (Meta), entregas de autos (Tesla), utilización de fábricas (TSMC).
## Cuidado al comparar
- Años fiscales distintos (Apple en septiembre, Microsoft en junio, NVIDIA en enero).
- Monedas distintas (Samsung en wones, TSMC en dólares taiwaneses).
- Cifras GAAP frente a ajustadas.
- Cambios en cómo se definen los segmentos.
! Lectura financiera básica | Ingresos por segmento (de dónde viene el dinero), margen bruto, de operación y neto (cuánto se queda en cada paso), y flujo de caja libre (flujo de operación menos gasto de capital: el efectivo disponible). Al comparar empresas, hay que cuidar años fiscales, monedas y definiciones.
@ Si una marca socia vende 2 millones de «RTX Ejemplo» con un margen de operación del 4 %, gana mucho menos que NVIDIA vendiéndole los chips con un margen de operación de más del 60 %.
# AWS dentro de Amazon | En 2024, AWS generó unos 107.600 millones de dólares de ingresos (17 % del total de Amazon) pero unos 39.800 millones de utilidad de operación, alrededor del 58 % de la utilidad de operación de toda la empresa (68.600 millones). | Amazon, informe anual 10-K de 2024.
% Márgenes de operación aproximados | 2024 | Informes anuales de cada empresa (años fiscales cercanos a 2024, GAAP)
| Empresa | Margen de operación aproximado |
| NVIDIA (AF 2025) | 62 % |
| Microsoft (AF 2024) | 45 % |
| Meta | 42 % |
| Alphabet | 32 % |
| Apple (AF 2024) | 32 % |
| Amazon | 11 % |
| Tesla | 7 % |
~ «Mucha utilidad significa mucho efectivo libre.» Un gasto de capital alto puede reducirlo.
~ «Un margen bajo significa una mala empresa.» Amazon tiene margen bajo y es gigante; depende del modelo.
~ «Se pueden comparar las cifras de cualquier año.» Los años fiscales y las monedas cambian.
* Una empresa tiene ingresos de 100.000 millones, costo de ventas de 40.000, gastos de operación de 25.000, utilidad neta de 28.000, flujo de operación de 45.000 y capex de 30.000. Calcula sus tres márgenes y su flujo de caja libre. | Margen bruto: 60 %. Utilidad de operación: 100.000 − 40.000 − 25.000 = 35.000 → 35 %. Margen neto: 28 %. Flujo de caja libre: 45.000 − 30.000 = 15.000 millones.
N: Con flujo de caja de operación de 45.000 y gasto de capital de 30.000 millones, ¿cuál es el flujo de caja libre? | 15000 | 0 | millones | 45.000 − 30.000 = 15.000.
Q: ¿Qué es el gasto de capital (capex)? | El sueldo del CEO | *La inversión en fábricas, centros de datos y equipos | Un impuesto | Las ventas | Se resta para obtener el flujo de caja libre.
VF: AWS aportó más de la mitad de la utilidad de operación de Amazon en 2024. | V | Alrededor del 58 %.
Q: ¿Qué margen resta también los gastos de investigación, ventas y administración? | Bruto | *De operación | Ninguno | El del IVA | El neto resta además impuestos e intereses.
Q: ¿Qué hay que cuidar al comparar empresas? | Su logotipo | *Los años fiscales, las monedas y las definiciones | El color de su sitio web | Nada | Por ejemplo, el año fiscal de Apple termina en septiembre.
= Los segmentos muestran de dónde viene el dinero.
= Margen bruto, de operación y neto muestran cuánto se queda en cada paso.
= Flujo de caja libre = flujo de operación − capex.
= Las empresas con mucho capex generan menos efectivo libre.
= Al comparar, cuida años fiscales, monedas y definiciones.
& ingresos por segmento, margen de operación, margen neto, flujo de caja libre, capex, recompra de acciones, dividendo
`],
["27.3", "Estructuras: funcional, divisional y holding", 40, false, `
? ¿Por qué Apple, Microsoft y Alphabet se organizan de maneras tan distintas?
> Describir las estructuras funcional, divisional, matricial y de holding.
> Relacionar cada estructura con empresas del curso.
> Analizar sus ventajas y desventajas.
## Estructura funcional
La empresa se organiza por **especialidades**: diseño, ingeniería de hardware, software, operaciones, ventas, finanzas. Cada área tiene un líder experto y sirve a **todos** los productos. **Apple** es el ejemplo clásico: no tiene una «división iPhone» con su propio presupuesto, sino áreas como ingeniería de hardware o diseño que trabajan en todos los productos. Ventajas: excelencia técnica y coordinación de una visión. Desventajas: puede ser lenta para manejar muchos negocios distintos y depende de que los líderes colaboren.
## Estructura divisional
La empresa se divide en **unidades de negocio** casi autónomas, cada una con sus propios equipos, presupuesto y resultados (por producto, cliente o región). **Microsoft** se organizó durante años en grandes divisiones (por ejemplo, nube e IA, experiencias y dispositivos, juegos). **Amazon** separa sus negocios (comercio, AWS, publicidad, dispositivos). Ventajas: cada división se enfoca en sus clientes y se mide con claridad. Desventajas: duplicación de esfuerzos y competencia interna.
## Estructura matricial
Combina ambas: una persona reporta a un jefe funcional (por ejemplo, ingeniería) y a un jefe de producto o región. Es común en empresas grandes, como Samsung o Intel en ciertas áreas. Ventaja: flexibilidad. Desventaja: confusión por tener «dos jefes».
## Holding
Una empresa matriz es dueña de varias empresas que operan con bastante independencia. **Alphabet** se creó en **2015** como holding de **Google** y de las «otras apuestas» (Waymo, Verily, Calico y otras). **Samsung** forma parte de un grupo de empresas (un *chaebol*) con participaciones cruzadas (lección 29.1). Ventajas: independencia para negocios muy distintos, transparencia para los inversionistas. Desventajas: menos coordinación y posibles conflictos entre empresas del grupo.
[[estructura]]
## NVIDIA y Tesla
**NVIDIA** tiene una estructura plana, cercana a la funcional, con equipos por proyecto (lección 24.1). **Tesla** es muy centralizada alrededor de su CEO, con áreas funcionales y un fuerte control desde arriba.
## La estructura sigue a la estrategia
Una idea clásica de la administración es que **la estructura debe seguir a la estrategia**: si la empresa quiere una visión integrada (Apple), le conviene la estructura funcional; si maneja negocios muy distintos (Alphabet), le conviene el holding. Las empresas **reorganizan** su estructura cuando cambia su estrategia, por ejemplo, para impulsar la IA.
! Estructuras organizacionales | Funcional (por especialidad, como Apple), divisional (por unidad de negocio, como Microsoft o Amazon), matricial (dos líneas de mando) y holding (empresa matriz de empresas independientes, como Alphabet). Ninguna es mejor siempre: la estructura debe seguir a la estrategia.
@ Si Apple diseñara la «RTX Ejemplo», la harían sus áreas de diseño, ingeniería de chips y software, las mismas que hacen el iPhone; si la hiciera una empresa divisional, tendría su propia «división de tarjetas gráficas».
# La organización de Apple | En un artículo de Harvard Business Review de 2020, Joel Podolny y Morten Hansen describieron la estructura funcional de Apple, en la que expertos lideran áreas como diseño, hardware y software para toda la empresa, en lugar de gerentes generales de unidades de producto. | Podolny y Hansen, «How Apple Is Organized for Innovation», Harvard Business Review (noviembre–diciembre de 2020).
% Estructuras y ejemplos | 2025 | Informes anuales y análisis publicados
| Estructura | Ejemplo | Ventaja | Desventaja |
| Funcional | Apple | Visión integrada y excelencia técnica | Lenta con muchos negocios |
| Divisional | Microsoft, Amazon | Enfoque y medición clara | Duplicación y competencia interna |
| Matricial | Partes de Samsung e Intel | Flexibilidad | Dos jefes |
| Holding | Alphabet | Independencia de negocios distintos | Menos coordinación |
~ «Hay una estructura perfecta para todas las empresas.» Depende de la estrategia y del tipo de negocio.
~ «Alphabet y Google son lo mismo.» Alphabet es el holding; Google es su principal empresa.
~ «Una estructura no cambia nunca.» Las empresas se reorganizan cuando cambia su estrategia.
* Dibuja un organigrama simple de una empresa ficticia con tres productos usando estructura funcional y luego divisional. ¿Cuál elegirías si los productos fueran muy parecidos? ¿Y si fueran muy distintos? | Funcional: CEO → Diseño, Ingeniería, Ventas, Finanzas (todas atienden los tres productos). Divisional: CEO → División A, División B, División C (cada una con su diseño, ingeniería y ventas). Con productos parecidos conviene la funcional (comparten tecnología); con productos muy distintos, la divisional o incluso un holding.
Q: ¿Qué estructura usa Apple? | Holding | *Funcional | Divisional | Ninguna | Organizada por especialidades.
Q: ¿Qué es Alphabet? | Un videojuego | *El holding dueño de Google y de otras empresas | Una GPU | Un buscador distinto | Se creó en 2015.
VF: En una estructura matricial una persona puede reportar a dos jefes. | V | Uno funcional y otro de producto o región.
Q: ¿Qué significa «la estructura sigue a la estrategia»? | Que la estrategia no importa | *Que la forma de organizarse debe adaptarse a lo que la empresa quiere lograr | Que se copia a la competencia | Que se cambia cada mes | Es una idea clásica de la administración.
Q: ¿Cuál es una desventaja de la estructura divisional? | Falta de enfoque | *Duplicación de esfuerzos y competencia interna | Excelencia técnica | Visión integrada | Cada división tiene sus propios equipos.
= Funcional: por especialidad (Apple).
= Divisional: por unidad de negocio (Microsoft, Amazon).
= Matricial: dos líneas de mando.
= Holding: empresa matriz de empresas independientes (Alphabet).
= La estructura debe seguir a la estrategia.
& estructura funcional, estructura divisional, estructura matricial, holding, organigrama, chaebol
`],
["27.4", "La ficha de empresa del curso", 30, false, `
? Si tuvieras que explicar una empresa gigante en una sola página, ¿qué pondrías?
> Conocer la ficha de empresa que usaremos en el Nivel 7.
> Saber dónde buscar cada dato y cómo citarlo.
> Separar hechos verificables de opiniones.
## La ficha
Para comparar empresas de forma ordenada, en este nivel usaremos siempre la misma **ficha**. La encontrarás llena para las 11 empresas en la sección **«Empresas»** del sitio.
- **1. Identidad:** nombre, país, sede, año de fundación, fundadores, CEO actual, número de empleados.
- **2. Qué hace:** productos y servicios principales, en pocas líneas.
- **3. Cómo gana dinero:** ingresos totales y por segmento, **con fecha y fuente**; modelo de negocio principal.
- **4. Rentabilidad:** margen bruto, margen de operación o utilidad neta, y gasto de capital si es relevante.
- **5. Cómo se organiza:** tipo de estructura, quién controla la empresa (por ejemplo, acciones con voto especial del fundador), cultura conocida.
- **6. Relación con NVIDIA:** ¿cliente, proveedor, competidor, socio, o varias a la vez?
- **7. Relación con las demás empresas** del curso.
- **8. Fortalezas, riesgos y preguntas abiertas.**
## Dónde buscar
- **Informes anuales:** 10-K (EE. UU.), «informe anual» (Taiwán, Corea del Sur, Países Bajos). Sitio de relación con inversionistas de cada empresa.
- **Presentaciones de resultados** trimestrales.
- **Comunicados de prensa** oficiales para fechas de productos y acuerdos.
- **Fuentes independientes** (prensa económica, firmas de análisis) para estimaciones, siempre señalando que lo son.
## Cómo citar
Cada número debe decir **qué es, cuándo y de dónde**: «Ingresos de Apple en el año fiscal 2024 (terminado en septiembre de 2024): 391.035 millones de dólares, según su 10-K». Sin fecha, una cifra de tecnología pierde sentido muy rápido.
## Hechos y opiniones
- **Hecho:** «Meta tuvo ingresos por publicidad de 160.600 millones de dólares en 2024 (10-K)».
- **Estimación:** «Se estima que la H100 costaba entre 25.000 y 40.000 dólares (analistas)».
- **Opinión:** «Meta debería dejar de invertir en realidad virtual».
En la ficha, las opiniones van solo en la sección 8, y marcadas como tales.
! Ficha de empresa | Formato fijo para analizar cada empresa: identidad, qué hace, cómo gana dinero (con fecha y fuente), rentabilidad, organización, relación con NVIDIA, relación con las demás y fortalezas, riesgos y preguntas abiertas. Los datos se citan con qué son, cuándo y de dónde, y las opiniones se marcan como tales.
@ En el Nivel 7 veremos que casi todas las empresas tocan de alguna forma la cadena de la «RTX Ejemplo»: como proveedoras (TSMC, Samsung), competidoras (AMD, Intel), clientas (Microsoft, Amazon, Google, Meta, Tesla) o con sistemas propios (Apple).
# Los informes anuales son públicos | Los informes 10-K de las empresas que cotizan en EE. UU. se pueden consultar gratis en el sistema EDGAR de la SEC, y las empresas de Taiwán, Corea del Sur y Europa publican informes anuales en sus sitios de relación con inversionistas, muchos también en inglés. | SEC (sec.gov/edgar); sitios de relación con inversionistas de TSMC, Samsung y ASML.
% Plantilla de la ficha | — | Formato del curso
| Sección | Contenido |
| 1. Identidad | País, sede, fundación, fundadores, CEO, empleados |
| 2. Qué hace | Productos y servicios |
| 3. Cómo gana dinero | Ingresos por segmento con fecha y fuente |
| 4. Rentabilidad | Márgenes, utilidad, capex |
| 5. Organización | Estructura, control, cultura |
| 6. Relación con NVIDIA | Cliente, proveedor, competidor, socio |
| 7. Relación con las demás | Mapa de relaciones |
| 8. Fortalezas, riesgos y preguntas | Con opiniones marcadas |
~ «Una cifra sin fecha sirve igual.» En tecnología los números cambian muy rápido.
~ «Lo que dice una noticia siempre es un hecho.» Puede ser una estimación o una opinión.
~ «Todas las empresas informan igual.» Cambian los años fiscales, monedas y segmentos.
* Elige cualquier empresa del curso y llena las secciones 1, 2 y 6 de la ficha con lo que ya sabes. Marca los datos que tendrías que verificar en su informe anual. | Ejemplo con TSMC: 1) Taiwán, Hsinchu, fundada en 1987 por Morris Chang; CEO C. C. Wei; más de 80.000 empleados (verificar). 2) Fabrica chips por encargo para Apple, NVIDIA, AMD, Qualcomm y otros; empaquetado avanzado. 6) Proveedor principal de NVIDIA (fabrica sus GPU y las empaqueta con CoWoS).
Q: ¿Qué debe acompañar a cada cifra en la ficha? | Un dibujo | *Su fecha y su fuente | La opinión del autor | Un color | Qué es, cuándo y de dónde.
Q: ¿Dónde se consultan gratis los 10-K de las empresas de EE. UU.? | En redes sociales | *En el sistema EDGAR de la SEC | Solo pagando | En tiendas | También en los sitios de relación con inversionistas.
VF: En la ficha, las opiniones deben ir marcadas y separadas de los hechos. | V | En la sección de fortalezas, riesgos y preguntas.
Q: ¿Cuál de estas frases es una opinión? | «Meta tuvo ingresos por publicidad de 160.600 millones en 2024» | «Apple fue fundada en 1976» | *«Meta debería dejar de invertir en realidad virtual» | «TSMC tiene su sede en Hsinchu» | Las otras son hechos verificables.
Q: ¿Qué sección de la ficha indica si la empresa es cliente, proveedor o competidora de NVIDIA? | Identidad | Rentabilidad | *Relación con NVIDIA | Qué hace | Puede ser varias cosas a la vez.
= Usaremos una ficha fija de 8 secciones para cada empresa.
= Los datos vienen de informes anuales, presentaciones y comunicados.
= Cada cifra lleva qué es, cuándo y de dónde.
= Se separan hechos, estimaciones y opiniones.
= Las 11 fichas están en la sección «Empresas» del sitio.
& ficha de empresa, informe anual, EDGAR, fuente, hecho, estimación, opinión
`]
  ],
  extra: `
Q: ¿Qué modelo de negocio usa Arm? | Publicidad | *Licencias de propiedad intelectual | Venta de autos | Suscripción de música | Licencia diseños y arquitecturas.
VF: El margen de operación de Amazon es mucho menor que el de NVIDIA. | V | Alrededor del 11 % frente al 62 % (2024).
N: Una empresa tiene ingresos de 200 y utilidad de operación de 50. ¿Cuál es su margen de operación en %? | 25 | 0 | % | 50 ÷ 200 × 100 = 25 %.
Q: ¿Qué estructura organizacional describe mejor a Alphabet? | Funcional | *Holding | Matricial | Ninguna | Es dueña de Google y de otras apuestas.
O: Ordena del primer al último paso para obtener el flujo de caja libre. | Ingresos ; Utilidad de operación ; Flujo de caja de operación ; Restar el gasto de capital | El resultado es el efectivo disponible.
Q: ¿Por qué hay que cuidar el año fiscal al comparar empresas? | Porque cambia el idioma | *Porque cada empresa cierra su año en meses distintos | Porque no existen | Porque es obligatorio | Apple en septiembre, Microsoft en junio, NVIDIA en enero.
VF: Una utilidad alta siempre significa mucho flujo de caja libre. | F | Un gasto de capital alto puede reducirlo.
Q: ¿Qué es un ecosistema en un modelo de negocio? | Un parque natural | *Un conjunto de productos y servicios conectados que hace costoso cambiarse | Un tipo de chip | Una red eléctrica | Por ejemplo, el de Apple.
N: Si los ingresos son 300 y el costo de ventas 120, ¿cuál es el margen bruto en %? | 60 | 0 | % | (300 − 120) ÷ 300 × 100 = 60 %.
Q: ¿Qué tipo de estructura usa principalmente Microsoft? | Holding | *Divisional | Funcional pura | Ninguna | Grandes unidades de negocio.
`
});
