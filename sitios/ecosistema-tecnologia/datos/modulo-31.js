registrarModulo({
  id: 31, nivel: 7, quizMin: 25,
  titulo: "Google (Alphabet) y Amazon",
  desc: "Dos gigantes que casi todos usamos a diario: Google, que gana sobre todo con publicidad y diseña sus propias TPU, y Amazon, que vende de todo pero gana la mayor parte de su utilidad con la nube AWS y fabrica sus propios chips de IA.",
  objetivos: ["Explicar la estructura de Alphabet y sus negocios.", "Interpretar los ingresos de Google por segmento.", "Describir las TPU, DeepMind y Android.", "Explicar los negocios de Amazon y el peso de AWS.", "Analizar la organización de Amazon y su relación con NVIDIA."],
  actividad: { min: 45, titulo: "Fichas de Alphabet y Amazon",
    texto: "Llena la ficha de empresa (lección 27.4) para Alphabet y para Amazon. Después compara cómo cada una compite y colabora con NVIDIA.",
    pasos: ["Ficha de Alphabet (año calendario 2024).", "Ficha de Amazon (año calendario 2024).", "Compara sus chips propios (TPU frente a Trainium).", "Compara su modelo de negocio principal."],
    solucion: "Alphabet (2024): ingresos de unos 350.000 millones de USD; Búsqueda y otros 198.100, YouTube (anuncios) 36.100, red de Google 30.400, suscripciones, plataformas y dispositivos 40.300, Google Cloud 43.200, otras apuestas 1.600; CEO Sundar Pichai; holding; TPU propias (desde 2015) y gran cliente de NVIDIA en Google Cloud. Amazon (2024): ventas de unos 638.000 millones; AWS 107.600 con 39.800 de utilidad de operación (58 % del total); publicidad 56.200; CEO Andy Jassy; organización por equipos pequeños; chips Graviton, Inferentia y Trainium (Annapurna Labs) y gran cliente de NVIDIA. Ambas compiten con NVIDIA con chips propios para IA, pero siguen comprando GPU." },
  lecciones: [
["31.1", "Alphabet: Google y las «otras apuestas»", 40, false, `
? ¿Por qué el dueño de Google se llama Alphabet?
> Narrar la historia de Google y la creación de Alphabet.
> Identificar los negocios de Google y las «otras apuestas».
> Explicar cómo se controla la empresa.
## De un proyecto universitario a gigante
**Google** nació en **1998** como un proyecto de dos estudiantes de doctorado de Stanford, **Larry Page** y **Sergey Brin**, con un buscador basado en el algoritmo **PageRank**, que ordenaba las páginas según cuántas otras páginas importantes las enlazaban. Pronto descubrió su modelo de negocio: **anuncios de texto** junto a los resultados de búsqueda, pagados por clic (AdWords, 2000). Salió a bolsa en **2004**. Después compró **YouTube** (2006, unos 1.650 millones de dólares), **Android** (2005), **DoubleClick** (2008, publicidad) y **DeepMind** (2014), y creó Gmail, Maps, Chrome y muchos otros servicios.
## Alphabet
En **2015**, la empresa se reorganizó: nació **Alphabet** como **holding** (lección 27.3), con **Google** como su principal filial y otras empresas aparte, las **«otras apuestas»** (*Other Bets*). El objetivo era separar el gran negocio rentable de los proyectos experimentales y dar más transparencia a los inversionistas. **Sundar Pichai**, que dirigía Chrome y Android, es director general de Google desde 2015 y de Alphabet desde 2019.
## Las «otras apuestas»
- **Waymo:** autos sin conductor; opera taxis autónomos en varias ciudades de EE. UU.
- **Verily** (salud) y **Calico** (longevidad).
- **Wing** (drones de entrega), **X** (laboratorio de proyectos experimentales) e inversiones de capital (GV, CapitalG).
En conjunto generan pocos ingresos (unos 1.600 millones en 2024) y pierden miles de millones al año: son apuestas de largo plazo.
## Control
Alphabet tiene **acciones de distintas clases**: los fundadores Page y Brin tienen acciones con **10 votos** cada una (clase B), lo que les da la mayoría de los votos aunque tengan una parte menor de las acciones. Las acciones de clase A tienen 1 voto y las de clase C, ninguno. Así, los fundadores mantienen el control de las decisiones a largo plazo.
## Regulación
Google enfrenta grandes casos antimonopolio. En **agosto de 2024**, un juez federal de EE. UU. concluyó que Google mantenía ilegalmente un **monopolio en las búsquedas**, en parte por pagar a Apple y a otros para ser el buscador predeterminado; en 2025 se dictaron remedios que no la obligaron a vender Chrome, pero sí impusieron limitaciones a sus contratos de exclusividad y obligaciones de compartir datos. También hubo casos sobre su tecnología publicitaria y multas de la Unión Europea.
! Alphabet | Holding creado en 2015, dueño de Google (búsqueda, publicidad, YouTube, Android, Chrome, Cloud) y de «otras apuestas» como Waymo, Verily y X. Sundar Pichai es su CEO desde 2019; los fundadores Page y Brin controlan la mayoría de los votos con acciones de clase B.
@ Cuando Ana busca en Google reseñas de la «RTX Ejemplo» y las ve en YouTube, genera ingresos de publicidad para Alphabet, aunque ella no pague nada.
# El fallo antimonopolio de 2024 | El 5 de agosto de 2024, el juez Amit Mehta, del Tribunal Federal del Distrito de Columbia, concluyó en el caso del Departamento de Justicia de EE. UU. contra Google que la empresa era un monopolio en las búsquedas y había actuado para mantenerlo, en parte mediante acuerdos para ser el buscador predeterminado. En septiembre de 2025 dictó remedios que no incluyeron la venta de Chrome. | Fallo del caso Estados Unidos contra Google LLC (2024–2025).
% Las clases de acciones de Alphabet | 2025 | Alphabet, informe anual
| Clase | Votos por acción | Quién la tiene |
| A (GOOGL) | 1 | Público |
| B | 10 | Sobre todo los fundadores |
| C (GOOG) | 0 | Público |
~ «Alphabet y Google son lo mismo.» Alphabet es el holding; Google es su principal empresa.
~ «Las otras apuestas son grandes negocios.» Son experimentales y pierden dinero.
~ «Los fundadores ya no controlan la empresa.» Controlan la mayoría de los votos con acciones de clase B.
* Explica en 5 líneas por qué Google creó Alphabet y qué ventajas y desventajas tiene para los inversionistas. | Ventajas: separa el negocio rentable de Google de los proyectos experimentales, da más transparencia sobre cuánto gana cada parte y permite que cada empresa tenga su propio liderazgo. Desventajas: los inversionistas siguen sin poder votar mucho (por las acciones de clase B) y las otras apuestas siguen consumiendo dinero de Google.
Q: ¿Quiénes fundaron Google en 1998? | Bill Gates y Paul Allen | *Larry Page y Sergey Brin | Jeff Bezos y MacKenzie Scott | Sundar Pichai y Eric Schmidt | Eran estudiantes de Stanford.
Q: ¿Qué es Alphabet? | Un buscador | *El holding dueño de Google y de otras empresas | Un teléfono | Un idioma | Se creó en 2015.
VF: Waymo, de autos sin conductor, es una de las «otras apuestas» de Alphabet. | V | Opera taxis autónomos en EE. UU.
Q: ¿Cómo controlan los fundadores Alphabet? | Con la mayoría de las acciones | *Con acciones de clase B que tienen 10 votos cada una | Por ley | No la controlan | Las de clase C no votan.
Q: ¿Qué concluyó un juez de EE. UU. en agosto de 2024? | Que Google debía cerrar | *Que Google mantenía ilegalmente un monopolio en las búsquedas | Que Google debía comprar Apple | Que Google no tenía competencia | Los remedios se dictaron en 2025.
= Google nació en 1998 y descubrió la publicidad en búsquedas.
= Alphabet (2015) es el holding de Google y las «otras apuestas».
= Sundar Pichai es CEO de Alphabet desde 2019.
= Los fundadores controlan los votos con acciones de clase B.
= Google enfrenta grandes casos antimonopolio.
& Alphabet, Google, holding, otras apuestas, Waymo, acciones de clase B, antimonopolio, Sundar Pichai
`],
["31.2", "Google: publicidad, búsqueda, YouTube y Cloud", 45, true, `
? Si Google es gratis para ti, ¿cómo ganó más de 350.000 millones de dólares en 2024?
> Interpretar los ingresos de Google por segmento.
> Explicar cómo funciona la publicidad en búsquedas.
> Describir el crecimiento de Google Cloud.
## Los ingresos (2024)
Alphabet tuvo ingresos de unos **350.000 millones de dólares** en 2024:
- **Búsqueda de Google y otros:** unos 198.100 millones (57 %).
- **Anuncios de YouTube:** unos 36.100 millones.
- **Red de Google** (anuncios en sitios y apps de terceros): unos 30.400 millones.
- **Suscripciones, plataformas y dispositivos** (YouTube Premium y TV, Google One, tienda de apps Google Play, teléfonos Pixel): unos 40.300 millones.
- **Google Cloud:** unos 43.200 millones.
- **Otras apuestas:** unos 1.600 millones.
En total, la **publicidad** aportó unos **264.600 millones**: más de tres cuartas partes. La utilidad neta fue de unos **100.100 millones**.
## Cómo funciona la publicidad en búsquedas
Cuando alguien busca «tarjeta gráfica barata», los anunciantes **pujan** en una subasta automática por aparecer en los primeros lugares. Google combina la puja con la **calidad** y relevancia del anuncio, y cobra normalmente **por clic**. Como las búsquedas muestran **intención** (la persona quiere comprar algo), estos anuncios son muy valiosos. Para tener más búsquedas, Google paga a **Apple** y a fabricantes de celulares y navegadores por ser el buscador predeterminado (en el juicio antimonopolio se informó que pagó a Apple unos 20.000 millones de dólares en 2022).
## YouTube
YouTube gana con **anuncios** en videos y con **suscripciones** (Premium, Music, YouTube TV). Comparte una parte de los ingresos publicitarios con los **creadores**. Es una de las mayores plataformas de video del mundo y compite con Netflix, TikTok y Meta.
## Google Cloud
**Google Cloud** (Google Cloud Platform y Google Workspace, que incluye Gmail y Docs para empresas) es el **tercer** proveedor de nube del mundo, detrás de AWS y Azure. Durante años perdió dinero; desde **2023** es rentable, y en 2024 tuvo una utilidad de operación de unos 6.100 millones. La IA impulsa su crecimiento: ofrece **GPU de NVIDIA** y sus propias **TPU**, y modelos como **Gemini**.
## El reto de la IA
Los chatbots de IA podrían cambiar cómo las personas buscan información, lo que amenaza el negocio principal de Google. Google respondió integrando IA en el buscador (resúmenes con IA, «AI Overviews» desde 2024 y un modo de IA), lanzando **Gemini** y aprovechando su ventaja en infraestructura (TPU y centros de datos propios).
! Ingresos de Google | En 2024 Alphabet tuvo ingresos de unos 350.000 millones de dólares, más de tres cuartas partes por publicidad (búsqueda 198.100 millones, YouTube 36.100, red de Google 30.400). Google Cloud ingresó unos 43.200 millones y es rentable desde 2023. La IA es a la vez una amenaza y una oportunidad para su buscador.
@ Si una marca socia paga anuncios para que su versión de la «RTX Ejemplo» aparezca primero en Google, Alphabet cobra cada vez que alguien hace clic.
# Los pagos de Google a Apple | En el juicio antimonopolio de EE. UU. contra Google, se informó que Google pagó a Apple unos 20.000 millones de dólares en 2022 para ser el buscador predeterminado en Safari, como parte de un acuerdo de reparto de ingresos publicitarios. | Testimonios y documentos del caso Estados Unidos contra Google LLC (2023–2024).
% Ingresos de Alphabet | 2024 | Alphabet, informe anual 10-K de 2024 (millones de USD, aproximado)
| Fuente | Ingresos |
| Búsqueda de Google y otros | 198.084 |
| Anuncios de YouTube | 36.147 |
| Red de Google | 30.359 |
| Suscripciones, plataformas y dispositivos | 40.340 |
| Google Cloud | 43.229 |
| Otras apuestas | 1.648 |
| Total (incluye coberturas) | 350.018 |
~ «Google cobra a los usuarios por buscar.» Cobra a los anunciantes.
~ «Google Cloud siempre fue rentable.» Fue rentable desde 2023.
~ «La IA solo beneficia a Google.» También amenaza su negocio de búsquedas.
* Calcula qué porcentaje de los ingresos de Alphabet vino de publicidad (búsqueda + YouTube + red) en 2024. ¿Qué riesgo implica esa dependencia? | (198.084 + 36.147 + 30.359) ÷ 350.018 ≈ 264.590 ÷ 350.018 ≈ 76 %. Riesgo: si la publicidad cae (por una recesión, nuevas reglas de privacidad o porque la gente busca con chatbots), los ingresos de Alphabet caen mucho.
N: Si la publicidad sumó 264.590 de 350.018 millones, ¿qué porcentaje representa? (redondea a entero) | 76 | 2 | % | 264.590 ÷ 350.018 × 100 ≈ 76 %.
Q: ¿Cuál fue la mayor fuente de ingresos de Alphabet en 2024? | Google Cloud | *La búsqueda de Google | YouTube Premium | Pixel | Unos 198.100 millones.
VF: Google Cloud es el tercer proveedor de nube del mundo, después de AWS y Azure. | V | Y es rentable desde 2023.
Q: ¿Cómo cobra normalmente Google por los anuncios de búsqueda? | Por mes | *Por clic, tras una subasta | Por cada usuario | Por cada búsqueda | Combina puja y calidad.
Q: ¿Por qué paga Google a Apple? | Por sus chips | *Para ser el buscador predeterminado en Safari | Por iPhone gratis | Por la nube | Unos 20.000 millones en 2022.
= Alphabet ingresó unos 350.000 millones en 2024.
= Más de tres cuartas partes vinieron de publicidad.
= Los anuncios de búsqueda se subastan y se cobran por clic.
= Google Cloud ingresó unos 43.200 millones y es rentable.
= La IA amenaza y a la vez impulsa a Google.
& Google, publicidad, búsqueda, YouTube, Google Cloud, subasta, Gemini, costo por clic
`],
["31.3", "Google: TPU, DeepMind y Android", 40, false, `
? ¿Por qué Google empezó a diseñar sus propios chips de IA en 2013, mucho antes del auge de ChatGPT?
> Explicar el origen y la evolución de las TPU.
> Describir el papel de Google DeepMind en la IA.
> Explicar el modelo de negocio de Android.
## Las TPU
Hacia **2013**, los ingenieros de Google calcularon que si cada usuario usara el reconocimiento de voz unos minutos al día, la empresa tendría que **duplicar** sus centros de datos con CPU. Decidieron diseñar un chip especializado: la **TPU** (*Tensor Processing Unit*), que empezó a usarse internamente en **2015** y se anunció en 2016. Una TPU está construida alrededor de una gran unidad de **multiplicación de matrices** (un *arreglo sistólico*), muy eficiente para redes neuronales.
Generaciones: TPU v2 y v3 (para entrenamiento), v4 (2021, en grandes «pods» conectados con óptica), v5e y v5p (2023), **Trillium** (v6, 2024) e **Ironwood** (v7, 2025, enfocada en inferencia). Google diseña las TPU con la ayuda de **Broadcom** y las fabrica en **TSMC**.
- Google entrena sus modelos **Gemini** principalmente con TPU.
- Las renta en **Google Cloud**; en **octubre de 2025**, Anthropic anunció un acuerdo para usar hasta **un millón de TPU**.
- Se programan con **JAX** y **TensorFlow** mediante el compilador **XLA**, y también con PyTorch.
Las TPU son la alternativa más madura a las GPU de NVIDIA entre los chips propios de las nubes (lección 25.4). Aun así, Google Cloud sigue comprando muchas GPU de NVIDIA para sus clientes.
## DeepMind
**DeepMind** se fundó en Londres en **2010** (Demis Hassabis, Shane Legg y Mustafa Suleyman) y Google la compró en **2014**. Logró hitos como **AlphaGo** (2016, venció al campeón de Go Lee Sedol) y **AlphaFold** (2020, estructura de proteínas; Nobel de Química 2024, lección 2.6). En **2023** se fusionó con Google Brain como **Google DeepMind**, el laboratorio que desarrolla Gemini. Google Brain había creado la arquitectura **Transformer** en 2017 (lección 22.1).
## Android
Google compró **Android** en **2005** y lo lanzó en 2008. Es el sistema operativo móvil más usado del mundo, con miles de millones de dispositivos. Google lo ofrece **gratis** a los fabricantes (Samsung, Xiaomi, Motorola y otros) como código abierto (AOSP), pero los servicios de Google (Play Store, Gmail, Maps, YouTube) requieren acuerdos. Así gana con la **tienda Google Play** (comisiones), con la **publicidad** y con las búsquedas en millones de celulares. Google también vende sus propios teléfonos **Pixel**, con chips **Tensor** diseñados por Google (fabricados primero por Samsung y desde el Tensor G5, de 2025, por TSMC).
! TPU, DeepMind y Android | Google diseña sus TPU (desde 2015) para IA, con Broadcom y fabricación en TSMC, y las usa para Gemini y las renta en su nube. Google DeepMind (fusión de DeepMind y Google Brain en 2023) desarrolla sus modelos y logró AlphaGo y AlphaFold. Android, gratis para los fabricantes, sostiene sus servicios y su publicidad móvil.
@ Un modelo que Ana usa en su celular Android pudo entrenarse en TPU de Google; otro, en GPU de NVIDIA hermanas de su «RTX Ejemplo». Hoy la IA corre sobre ambos tipos de chips.
# El origen de las TPU | Google explicó en 2016 y en su artículo científico de 2017 que empezó a diseñar las TPU hacia 2013 al estimar que, sin un chip especializado, el uso de redes neuronales para funciones como la búsqueda por voz le habría exigido duplicar la capacidad de sus centros de datos. La primera TPU estaba en uso desde 2015. | Blog de Google Cloud (mayo de 2016); Jouppi y otros, artículo presentado en ISCA 2017.
% Generaciones de TPU | 2025 | Anuncios de Google
| Generación | Año | Enfoque |
| TPU v1 | 2015 (uso interno) | Inferencia |
| TPU v2 / v3 | 2017–2018 | Entrenamiento |
| TPU v4 | 2021 | Grandes pods con óptica |
| TPU v5e / v5p | 2023 | Costo y rendimiento |
| Trillium (v6) | 2024 | Más eficiencia |
| Ironwood (v7) | 2025 | Inferencia |
~ «Google solo usa TPU.» También compra muchas GPU de NVIDIA para su nube.
~ «Android es de Samsung.» Es de Google; Samsung lo usa en sus teléfonos.
~ «DeepMind es una empresa independiente.» Es parte de Google desde 2014.
* Compara una TPU de Google con una GPU de NVIDIA en tres aspectos: para qué fue diseñada, dónde se puede usar y con qué software se programa. | TPU: diseñada solo para operaciones de redes neuronales; se usa en Google y en Google Cloud; se programa con JAX, TensorFlow (XLA) y PyTorch. GPU de NVIDIA: diseñada para gráficos y cálculo general paralelo, incluida la IA; se puede comprar o rentar en casi cualquier nube o servidor; se programa con CUDA y todos los marcos de IA.
Q: ¿Qué significa TPU? | Unidad de procesamiento de televisión | *Unidad de procesamiento de tensores | Tarjeta de pantalla universal | Transistor de potencia unificado | Es el chip de IA de Google.
Q: ¿Qué empresa ayuda a Google a diseñar sus TPU? | NVIDIA | *Broadcom | Intel | AMD | Y TSMC las fabrica.
VF: Google DeepMind se formó en 2023 al fusionar DeepMind con Google Brain. | V | Desarrolla los modelos Gemini.
Q: ¿Cómo gana dinero Google con Android si es gratis? | Cobrando a los usuarios | *Con la tienda Google Play, la publicidad y las búsquedas en millones de celulares | Vendiendo chips | No gana dinero | También vende teléfonos Pixel.
Q: ¿Qué empresa de IA anunció en 2025 que usaría hasta un millón de TPU? | OpenAI | *Anthropic | Meta | xAI | Por medio de Google Cloud.
= Google diseña TPU desde 2015 para IA, con Broadcom y TSMC.
= Las usa para Gemini y las renta en Google Cloud.
= Google DeepMind (2023) desarrolla sus modelos y logró AlphaGo y AlphaFold.
= Android es gratis para los fabricantes y sostiene sus servicios.
= Google compite y coopera con NVIDIA a la vez.
& TPU, arreglo sistólico, Google DeepMind, AlphaGo, Android, Gemini, JAX, Pixel
`],
["31.4", "Amazon: comercio, Prime, AWS y publicidad", 40, true, `
? ¿Amazon es una tienda, una empresa de tecnología o una empresa de logística?
> Narrar la historia de Amazon.
> Identificar sus principales negocios.
> Interpretar sus ingresos por segmento y por tipo.
## Historia
**Jeff Bezos** fundó **Amazon** en **1994** en Seattle como una librería en línea. Su idea: vender casi de todo por internet, con una obsesión por el **cliente** y una visión de **largo plazo** (en su carta a los accionistas de 1997 escribió que la empresa priorizaría el crecimiento y la posición de mercado sobre las ganancias inmediatas). Salió a bolsa en 1997. Lanzó el mercado de **vendedores externos** (2000), **Amazon Prime** (2005, envíos rápidos por una cuota anual), **AWS** (2006), el Kindle (2007) y Alexa (2014). Compró **Whole Foods** (2017) y el estudio **MGM** (2022). **Andy Jassy**, que había creado y dirigido AWS, es director general desde **julio de 2021**.
## Los negocios
- **Tiendas en línea:** productos que vende Amazon directamente.
- **Servicios para vendedores externos:** comisiones y logística (*Fulfillment by Amazon*) a millones de comercios que venden en Amazon; más de la mitad de las unidades vendidas son de terceros.
- **Suscripciones:** Prime (envíos, Prime Video, Music) y otras.
- **Publicidad:** anuncios de productos patrocinados en su tienda, en Prime Video y en Twitch; se volvió el tercer negocio de publicidad digital del mundo, detrás de Google y Meta.
- **AWS:** la mayor nube del mundo.
- **Tiendas físicas** (Whole Foods, Amazon Fresh) y otros (dispositivos, Kuiper de internet satelital).
## Los números (2024)
Amazon tuvo **ventas netas** de unos **638.000 millones de dólares**:
- Por segmento: **Norteamérica** unos 387.500 millones; **Internacional** unos 142.900 millones; **AWS** unos 107.600 millones.
- Por tipo: tiendas en línea unos 247.000 millones; servicios para vendedores externos unos 156.100 millones; AWS 107.600; **publicidad** unos 56.200 millones; suscripciones unos 44.400 millones.
Su **utilidad de operación** fue de unos 68.600 millones y su utilidad neta de unos 59.200 millones.
## Una empresa de logística
Para entregar rápido, Amazon construyó una de las mayores redes de **logística** del mundo: centros de distribución con robots, aviones, camiones y repartidores. Es uno de los mayores empleadores privados del mundo, con más de **1,5 millones de empleados**, la mayoría en logística. También compite con los servicios de paquetería tradicionales.
! Amazon | Fundada en 1994 por Jeff Bezos como librería en línea, hoy combina comercio propio, mercado de vendedores externos, Prime, publicidad, AWS y tiendas físicas. En 2024 tuvo ventas de unos 638.000 millones de dólares; Andy Jassy es su CEO desde 2021. Es también una gigantesca empresa de logística.
@ Si Ana compra la «RTX Ejemplo» en Amazon, quizá se la vende una marca socia como vendedor externo, Amazon cobra una comisión y la entrega con su logística; si buscó la tarjeta en Amazon, quizá vio un anuncio patrocinado.
# La carta de 1997 | En su primera carta a los accionistas (1997), Jeff Bezos escribió que Amazon tomaría decisiones pensando en el liderazgo de mercado a largo plazo más que en la rentabilidad a corto plazo, y que estaba «obsesionada con el cliente». Amazon adjunta esa carta cada año a su informe anual. | Carta de Jeff Bezos a los accionistas de Amazon (1997).
% Ingresos de Amazon por tipo | 2024 | Amazon, informe anual 10-K de 2024 (millones de USD, aproximado)
| Tipo | Ingresos |
| Tiendas en línea | 247.029 |
| Servicios para vendedores externos | 156.146 |
| AWS | 107.556 |
| Publicidad | 56.214 |
| Suscripciones | 44.374 |
| Tiendas físicas y otros | unos 26.600 |
| Total | 637.959 |
~ «Amazon gana sobre todo vendiendo productos propios.» Los servicios a vendedores, la nube y la publicidad son enormes.
~ «Amazon es solo una tienda.» Es también nube, publicidad, logística y entretenimiento.
~ «Jeff Bezos sigue siendo el director general.» Andy Jassy lo es desde 2021.
* Con la tabla, calcula qué porcentaje de los ingresos de Amazon viene de servicios (vendedores externos, AWS, publicidad y suscripciones) y cuánto de vender productos propios. | Servicios: 156.146 + 107.556 + 56.214 + 44.374 = 364.290 → ≈ 57 %. Tiendas en línea: 247.029 → ≈ 39 %; tiendas físicas y otros, el resto. La mayoría de los ingresos ya vienen de servicios.
N: ¿Qué porcentaje de las ventas de Amazon en 2024 fue de AWS (107.556 de 637.959)? (redondea a entero) | 17 | 2 | % | 107.556 ÷ 637.959 × 100 ≈ 17 %.
Q: ¿En qué año fundó Jeff Bezos Amazon? | 1984 | *1994 | 2004 | 2006 | Empezó como librería en línea.
VF: Andy Jassy, creador de AWS, es director general de Amazon desde 2021. | V | Sucedió a Jeff Bezos.
Q: ¿Qué es Amazon Prime? | Una GPU | *Una suscripción con envíos rápidos, video y otros beneficios | Un tipo de anuncio | Un centro de datos | Se lanzó en 2005.
Q: ¿Cuál fue el segmento más grande de Amazon en 2024? | AWS | Internacional | *Norteamérica | Publicidad | Unos 387.500 millones.
= Amazon nació en 1994 con una visión de largo plazo y obsesión por el cliente.
= Combina comercio, mercado de terceros, Prime, publicidad, AWS y tiendas físicas.
= Vendió unos 638.000 millones en 2024.
= La mayoría de sus ingresos ya vienen de servicios.
= Es una de las mayores empresas de logística del mundo.
& Amazon, Jeff Bezos, Andy Jassy, Prime, vendedor externo, publicidad, logística, AWS
`],
["31.5", "Por qué AWS genera gran parte de la utilidad de Amazon", 40, false, `
? ¿Cómo un negocio que aporta menos de la quinta parte de las ventas genera más de la mitad de las ganancias?
> Explicar qué es AWS y cómo nació.
> Analizar por qué su margen es tan superior al del comercio.
> Describir su papel en la IA.
## Qué es AWS
**Amazon Web Services** (AWS) renta **infraestructura y servicios de computación** por uso: servidores virtuales (EC2), almacenamiento (S3), bases de datos, redes, análisis, IA y cientos de servicios más. Empresas, gobiernos, startups y plataformas como Netflix o Airbnb construyen sus sistemas sobre AWS en lugar de comprar sus propios servidores.
## Cómo nació
Amazon necesitaba una infraestructura enorme para su propia tienda, sobre todo en temporadas altas. A principios de los 2000 empezó a ordenarla en servicios estándar reutilizables. En **2006** lanzó **S3** y **EC2** para el público: rentar lo que había aprendido a construir. Fue la primera gran nube pública y sigue siendo la **mayor del mundo** (alrededor de un 30 % del mercado, según estimaciones de firmas como Synergy Research, frente a alrededor de un 20 % de Azure y un 13 % de Google Cloud).
## Por qué es tan rentable
- **Escala:** comparte los costos de los centros de datos entre millones de clientes.
- **Software:** muchos servicios son software con márgenes altos.
- **Clientes fieles:** una vez que una empresa construye sobre AWS, mover todo a otra nube cuesta tiempo y dinero (costo de cambio).
- **Comparación con el comercio:** vender productos físicos y entregarlos tiene costos enormes de logística y márgenes bajos.
En 2024, AWS tuvo ingresos de unos **107.600 millones** (17 % de Amazon) y una **utilidad de operación** de unos **39.800 millones** (margen de alrededor del **37 %**), que fue cerca del **58 %** de la utilidad de operación de toda Amazon. Con esas ganancias, Amazon financia su logística, nuevos negocios e inversiones en IA.
## AWS y la IA
- Ofrece **GPU de NVIDIA** (instancias P4, P5 con H100, P5e con H200 y sistemas Blackwell) y chips propios **Trainium** e **Inferentia** (lección 31.6).
- **Bedrock:** servicio para usar modelos de IA de varias empresas (como Anthropic, Meta y Amazon).
- Invirtió **8.000 millones de dólares** en **Anthropic**, que usa AWS y Trainium como uno de sus principales proveedores de cómputo.
- Amazon anunció inversiones de capital de más de **100.000 millones de dólares** para 2025, en gran parte para centros de datos de IA.
## Retos
AWS creció más despacio que Azure y Google Cloud en algunos trimestres de 2024–2025, y enfrenta la competencia por clientes de IA. Su respuesta: chips propios para bajar costos, más capacidad y alianzas con empresas de IA.
! El peso de AWS | AWS, la mayor nube del mundo (desde 2006), aportó en 2024 unos 107.600 millones de dólares (17 % de las ventas de Amazon) pero unos 39.800 millones de utilidad de operación (cerca del 58 % del total), por su escala, su software y el costo de cambio de sus clientes. Es clave en la IA, con GPU de NVIDIA y chips propios.
@ Una startup que no puede comprar GPU renta en AWS instancias con GPU de NVIDIA, hermanas de la «RTX Ejemplo», para entrenar su modelo durante una semana.
# Los inicios de AWS | Amazon lanzó el servicio de almacenamiento S3 en marzo de 2006 y el de cómputo EC2 en agosto de 2006, con lo que comenzó la nube pública moderna. Andy Jassy, que lideró el proyecto, se convirtió en director general de Amazon en 2021. | Historia de AWS (aws.amazon.com) y comunicados de Amazon.
% Cuota aproximada de la nube pública | 2025 | Estimaciones de Synergy Research Group (varían por trimestre)
| Proveedor | Cuota aproximada |
| AWS | alrededor del 30 % |
| Microsoft Azure | alrededor del 20–22 % |
| Google Cloud | alrededor del 12–13 % |
| Otros | el resto |
~ «AWS es un negocio pequeño de Amazon.» Aporta más de la mitad de su utilidad de operación.
~ «La nube no tiene costos.» Requiere centros de datos carísimos; su ventaja es la escala.
~ «Cambiar de nube es fácil.» Mover sistemas grandes cuesta tiempo y dinero.
* Calcula el margen de operación de AWS (39.800 ÷ 107.600) y el del resto de Amazon ((68.600 − 39.800) ÷ (638.000 − 107.600)). ¿Cuántas veces más rentable es AWS? | AWS: ≈ 37 %. Resto: 28.800 ÷ 530.400 ≈ 5,4 %. AWS es alrededor de 7 veces más rentable por cada dólar vendido.
N: AWS tuvo 39.800 de 68.600 millones de utilidad de operación de Amazon. ¿Qué porcentaje es? (redondea a entero) | 58 | 2 | % | 39.800 ÷ 68.600 × 100 ≈ 58 %.
Q: ¿En qué año lanzó Amazon S3 y EC2? | 1997 | *2006 | 2010 | 2015 | Inició la nube pública moderna.
VF: AWS es la mayor nube pública del mundo. | V | Con alrededor del 30 % del mercado.
Q: ¿Por qué AWS es más rentable que el comercio de Amazon? | Porque no tiene clientes | *Por su escala, su software y el costo de cambio de sus clientes, frente a la logística costosa del comercio | Porque es gratis | Porque no paga electricidad | Vender y entregar productos tiene márgenes bajos.
Q: ¿En qué empresa de IA invirtió Amazon 8.000 millones de dólares? | OpenAI | *Anthropic | xAI | Mistral | Usa AWS y Trainium.
= AWS renta infraestructura y servicios de computación por uso.
= Nació en 2006 y es la mayor nube del mundo.
= En 2024 aportó el 17 % de las ventas y cerca del 58 % de la utilidad de operación de Amazon.
= Es rentable por su escala, su software y el costo de cambio.
= En IA ofrece GPU de NVIDIA, chips propios y Bedrock.
& AWS, nube pública, EC2, S3, margen de operación, Bedrock, Anthropic, costo de cambio
`],
["31.6", "Amazon: equipos pequeños, chips Trainium y Graviton, y la relación con NVIDIA", 40, false, `
? ¿Qué tienen que ver dos pizzas con la forma en que trabaja una empresa de 1,5 millones de empleados?
> Describir la cultura y la organización de Amazon.
> Explicar los chips propios de Amazon y su origen.
> Analizar la relación de Amazon con NVIDIA.
## La cultura de Amazon
- **Equipos de dos pizzas:** Bezos defendía equipos tan pequeños que pudieran alimentarse con dos pizzas, con autonomía y responsabilidad sobre un servicio. Esto permite moverse rápido en una empresa enorme.
- **«Día 1»:** pensar siempre como una empresa en su primer día, para no volverse lenta ni burocrática.
- **Principios de liderazgo:** 16 principios, como «obsesión por el cliente», «ser dueño», «inventar y simplificar» y «sesgo por la acción», que se usan para contratar y evaluar.
- **Memorándums de seis páginas:** en lugar de presentaciones con diapositivas, las reuniones empiezan leyendo en silencio un texto narrativo que explica la propuesta.
- **Trabajo hacia atrás:** antes de crear un producto, se escribe el comunicado de prensa imaginario de su lanzamiento para pensar desde el cliente.
Críticas: condiciones de trabajo exigentes en almacenes, sindicalización, y una cultura de alta presión en las oficinas, según diversos reportajes.
## Organización
Amazon se organiza en grandes **divisiones** (comercio y logística, AWS, publicidad, dispositivos, entretenimiento), con muchos equipos pequeños dentro. Bezos es presidente ejecutivo del consejo y Jassy director general.
## Los chips propios
En **2015**, Amazon compró la startup israelí **Annapurna Labs** (por unos 350 millones de dólares, según reportes) para diseñar chips propios:
- **Nitro:** chips que manejan la red, el almacenamiento y la seguridad de los servidores de AWS.
- **Graviton** (desde 2018): CPU basadas en Arm para servidores de AWS, más baratas y eficientes que las x86 para muchas tareas; compiten con Intel y AMD.
- **Inferentia** (2019) y **Trainium** (2020; Trainium2 en 2024, Trainium3 anunciado): aceleradores para inferencia y entrenamiento de IA, diseñados con socios como Marvell y Alchip y fabricados en TSMC.
- **Proyecto Rainier:** un clúster de cientos de miles de chips Trainium2 para Anthropic, anunciado en 2024–2025.
## Relación con NVIDIA
- **Cliente:** AWS compra enormes cantidades de GPU de NVIDIA y las ofrece a sus clientes; fue de las primeras nubes con H100, H200 y Blackwell. En **2023–2024** se informó de cierta tensión cuando AWS tardó en ofrecer DGX Cloud de NVIDIA, que finalmente aceptó en 2024.
- **Competidor parcial:** Trainium e Inferentia buscan ofrecer menor costo que las GPU en ciertos trabajos.
- **Socio:** colaboran en software, en servicios como Bedrock con modelos de varias empresas, y en proyectos de supercomputación como **Ceiba** (anunciado en 2023).
De nuevo, una relación de «coopetencia» (lección 33.1).
! Organización y chips de Amazon | Amazon trabaja con equipos pequeños («de dos pizzas»), principios de liderazgo, memorándums de seis páginas y la mentalidad de «Día 1». Desde la compra de Annapurna Labs (2015) diseña chips propios: Nitro, Graviton (CPU Arm), Inferentia y Trainium (IA). Es cliente enorme de NVIDIA y a la vez competidor parcial.
@ Una empresa elige en AWS entre rentar GPU de NVIDIA (como la «hermana mayor» de la «RTX Ejemplo») o chips Trainium más baratos para entrenar su modelo; Amazon gana en ambos casos.
# Annapurna Labs | Amazon compró en 2015 la empresa israelí de diseño de chips Annapurna Labs, que se convirtió en el equipo que diseña los chips Nitro, Graviton, Inferentia y Trainium de AWS. | Comunicados de AWS y reportes de prensa (2015 en adelante).
% Chips propios de Amazon | 2025 | Anuncios de AWS
| Chip | Año | Para qué |
| Nitro | 2017 | Red, almacenamiento y seguridad de servidores |
| Graviton | 2018 | CPU Arm para servidores |
| Inferentia | 2019 | Inferencia de IA |
| Trainium | 2020 | Entrenamiento de IA |
| Trainium2 | 2024 | Entrenamiento a gran escala (Proyecto Rainier) |
~ «Amazon dejó de comprar GPU de NVIDIA.» Sigue comprando muchísimas.
~ «Amazon fabrica sus chips.» Los diseña Annapurna Labs; los fabrica TSMC.
~ «Los equipos pequeños no sirven en empresas grandes.» Amazon los usa para moverse rápido.
* Escribe un memorándum de una página (como en Amazon) proponiendo que tu escuela compre computadoras con GPU para enseñar IA. Empieza por el beneficio para el «cliente» (los estudiantes). | Un buen memorándum explica el problema (falta de herramientas para aprender IA), la propuesta (un laboratorio con GPU o créditos en la nube), los beneficios para los estudiantes, el costo comparado de comprar frente a rentar (lección 21.5), los riesgos y cómo se medirá el éxito.
Q: ¿Qué es un «equipo de dos pizzas» en Amazon? | Un comedor | *Un equipo tan pequeño que se alimenta con dos pizzas, con autonomía sobre un servicio | Una promoción | Un tipo de chip | Permite moverse rápido.
Q: ¿Qué empresa compró Amazon en 2015 para diseñar chips? | Mellanox | *Annapurna Labs | Arm | Marvell | Diseña Graviton, Inferentia y Trainium.
VF: Graviton es una CPU basada en Arm diseñada por Amazon. | V | Compite con Intel y AMD en servidores.
Q: ¿Para qué sirve Trainium? | Para videojuegos | *Para entrenar modelos de IA | Para almacenar fotos | Para enviar paquetes | Trainium2 se usa en el Proyecto Rainier.
Q: ¿Cómo empiezan muchas reuniones de Amazon? | Con diapositivas | *Leyendo en silencio un memorándum de seis páginas | Con un video | Con un juego | Es parte de su cultura.
= Amazon usa equipos pequeños, principios de liderazgo y memorándums.
= Se organiza en grandes divisiones con muchos equipos autónomos.
= Annapurna Labs diseña sus chips Nitro, Graviton, Inferentia y Trainium.
= Es gran cliente de NVIDIA y competidor parcial.
= Su relación con NVIDIA es de «coopetencia».
& Amazon, equipo de dos pizzas, Día 1, Annapurna Labs, Graviton, Trainium, Inferentia, coopetencia
`]
  ],
  extra: ``
});
