registrarModulo({
  id: 3, nivel: 1, quizMin: 25,
  titulo: "Historia de las GPU",
  desc: "Desde las primeras máquinas de arcade hasta las GPU que entrenan inteligencias artificiales: cómo nacieron las tarjetas gráficas, quiénes compitieron, quiénes desaparecieron y qué ideas cambiaron la industria.",
  objetivos: ["Ordenar los grandes hitos de la historia de los gráficos por computadora.", "Explicar qué aportaron 3dfx, ATI, S3, Matrox y NVIDIA en los años noventa.", "Describir la llegada de los shaders programables y del cómputo general en GPU.", "Relacionar la historia con la situación actual del mercado."],
  actividad: { min: 40, titulo: "Línea de tiempo con 20 hitos",
    texto: "Copia en tarjetas de papel (o en una hoja de cálculo) los 20 hitos de la lista, sin el año. Revuélvelas y ordénalas. Después compara con la página «Línea de tiempo» del curso y escribe, para cada década, una frase que resuma lo que cambió.",
    pasos: ["IBM PC con tarjeta MDA y CGA", "Tarjeta VGA", "Primera Voodoo de 3dfx", "RIVA 128 de NVIDIA", "GeForce 256, «la primera GPU»", "NVIDIA compra los activos de 3dfx", "GeForce 3 con shaders programables", "Radeon 9700 de ATI", "AMD compra ATI", "GeForce 8800 y CUDA", "OpenCL", "AlexNet entrenada con GPU", "Consolas PS4 y Xbox One con chips de AMD", "Apple anuncia GPU propias para el iPhone", "RTX 20 con trazado de rayos", "Frontier, primer exaflop", "Intel lanza las GPU Arc", "ChatGPT", "GeForce RTX 50 (Blackwell)", "Nintendo Switch 2"],
    solucion: "1981 MDA/CGA · 1987 VGA · 1996 Voodoo · 1997 RIVA 128 · 1999 GeForce 256 · 2000 compra de 3dfx · 2001 GeForce 3 · 2002 Radeon 9700 · 2006 AMD compra ATI · 2006 GeForce 8800 y CUDA · 2009 OpenCL · 2012 AlexNet · 2013 PS4 y Xbox One · 2017 Apple anuncia sus GPU · 2018 RTX 20 · 2022 Frontier · 2022 Intel Arc · 2022 ChatGPT · 2025 RTX 50 · 2025 Switch 2. Década de 1980: la PC aprende a mostrar color. 1990: nace la aceleración 3D. 2000: la GPU se vuelve programable. 2010: la GPU entra a la ciencia y la IA. 2020: la GPU se vuelve la base de la economía de la IA." },
  lecciones: [
["3.1", "Antes de la GPU: arcades y tarjetas MDA, CGA, EGA y VGA", 40, false, `
? ¿Cómo mostraba imágenes una computadora antes de que existieran las tarjetas gráficas modernas?
> Describir cómo funcionaban los gráficos en las primeras máquinas de arcade y computadoras personales.
> Diferenciar las tarjetas MDA, CGA, EGA y VGA.
> Explicar qué es un búfer de imagen (framebuffer).
## Las máquinas de arcade
En los años setenta, los videojuegos de arcade como **Pong** (Atari, 1972) o **Space Invaders** (Taito, 1978) no tenían «tarjeta gráfica» como la conocemos: sus circuitos estaban diseñados a la medida para dibujar unas pocas figuras. Con el tiempo, los fabricantes añadieron chips especializados para dibujar *sprites* (figuras móviles) y fondos con varios colores, liberando al procesador principal. Esa idea —un chip dedicado solo a los gráficos— es el antepasado de la GPU.
También en esos años nacía la **computación gráfica** como ciencia. En 1968, Ivan Sutherland y David Evans fundaron Evans & Sutherland, empresa pionera en simuladores de vuelo y gráficos 3D para universidades y el ejército. En universidades como la de Utah se inventaron técnicas que todavía usamos, como el sombreado suave de superficies.
## La PC de IBM y sus tarjetas
En 1981 IBM lanzó su computadora personal (IBM PC). Para mostrar algo en el monitor se instalaba una **tarjeta de video** en una ranura de expansión:
- **MDA** (*Monochrome Display Adapter*, 1981): solo texto, en un color (verde o ámbar sobre negro). Era ideal para oficinas.
- **CGA** (*Color Graphics Adapter*, 1981): gráficos a color muy limitados: 4 colores a 320 × 200 píxeles, o 2 colores a 640 × 200.
- **EGA** (*Enhanced Graphics Adapter*, 1984): 16 colores a 640 × 350.
- **VGA** (*Video Graphics Array*, 1987): 640 × 480 con 16 colores, o 320 × 200 con 256 colores. El conector VGA de 15 pines se usó durante más de 25 años.
Estas tarjetas no calculaban nada: eran básicamente memoria y circuitos para convertir esa memoria en señal de video. Todo el trabajo de dibujar lo hacía la **CPU**.
## El búfer de imagen
La idea central de una tarjeta de video es el **búfer de imagen** (*framebuffer*): una zona de memoria donde cada posición guarda el color de un píxel. La CPU escribe ahí la imagen y la tarjeta la lee una y otra vez, decenas de veces por segundo, para enviarla al monitor. Hoy sigue existiendo: la GPU dibuja el fotograma en un búfer dentro de la VRAM y luego lo «presenta» en pantalla.
## Los primeros aceleradores 2D
A finales de los ochenta, con las interfaces gráficas como Windows y el Macintosh, mover ventanas y dibujar letras exigía mucho a la CPU. Aparecieron tarjetas «aceleradoras 2D» (por ejemplo, de S3, ATI, Matrox, Tseng Labs o Cirrus Logic) que podían rellenar rectángulos, dibujar líneas o mover bloques de imagen por sí solas. Fue el primer paso para que la tarjeta hiciera cálculos propios. **ATI**, fundada en Canadá en 1985, empezó justamente vendiendo este tipo de tarjetas.
## La memoria era el límite
Una pantalla VGA de 320 × 200 con 256 colores necesitaba 64.000 bytes (64 KB). Hoy una pantalla 4K con color de 32 bits necesita unos 33 MB solo para un búfer, y las GPU usan varios a la vez. En 1987, 256 KB de memoria de video eran mucho y caros; hoy una tarjeta de gama de entrada trae 8 GB, unas 32.000 veces más.
! Búfer de imagen (framebuffer) | Zona de memoria donde se guarda el color de cada píxel de la imagen que se va a mostrar. La tarjeta la lee continuamente para enviarla al monitor. Las primeras tarjetas de video eran casi solo eso: memoria y un circuito de salida.
@ Antes de diseñar la «RTX Ejemplo», sus ingenieros estudian la historia: la idea de tener un chip dedicado a los gráficos viene de las máquinas de arcade de los setenta y de las tarjetas de la PC de los ochenta.
# La tarjeta VGA | IBM presentó VGA en abril de 1987 con su línea de computadoras PS/2. Se volvió el estándar mínimo de la industria: durante décadas, cualquier tarjeta de video para PC debía ser compatible con VGA, y el modo de 640 × 480 se usó como «modo seguro» en Windows hasta mucho después. | Documentación técnica de IBM PS/2 (1987) y la historia de la computación personal.
% Las tarjetas de la PC de IBM | 2025 | Documentación técnica de IBM
| Tarjeta | Año | Resolución y colores |
| MDA | 1981 | Solo texto, monocromo |
| CGA | 1981 | 320 × 200, 4 colores |
| EGA | 1984 | 640 × 350, 16 colores |
| VGA | 1987 | 640 × 480, 16 colores; 320 × 200, 256 colores |
~ «Las primeras tarjetas de video ya calculaban gráficos.» Casi solo mostraban lo que la CPU escribía en su memoria.
~ «VGA es una resolución moderna.» Es un estándar de 1987; hoy se usa la palabra para referirse al viejo conector o a 640 × 480.
~ «Los videojuegos nacieron con la PC.» Nacieron antes, en laboratorios, arcades y consolas.
* Calcula cuánta memoria necesita un búfer de imagen de 640 × 480 píxeles con 16 colores (4 bits por píxel) y compáralo con uno de 1080p a 32 bits por píxel. | 640 × 480 × 4 bits = 1.228.800 bits = 153.600 bytes ≈ 150 KB. 1.920 × 1.080 × 32 bits = 66.355.200 bits = 8.294.400 bytes ≈ 7,9 MB, unas 54 veces más.
Q: ¿Qué hacía principalmente una tarjeta de video de los primeros años de la PC? | Calculaba gráficos 3D | *Guardaba la imagen en memoria y la enviaba al monitor | Entrenaba redes neuronales | Codificaba video | La CPU dibujaba; la tarjeta mostraba.
O: Ordena las tarjetas de video de IBM de la más antigua a la más reciente. | CGA ; EGA ; VGA | CGA (1981), EGA (1984), VGA (1987); MDA salió junto a CGA en 1981.
Q: ¿Qué es el búfer de imagen? | Un ventilador | *La memoria donde se guarda el color de cada píxel | Un tipo de monitor | Un códec | Es la base de cualquier tarjeta de video.
VF: VGA, lanzada en 1987, podía mostrar 256 colores a 320 × 200 píxeles. | V | También tenía un modo de 640 × 480 con 16 colores.
Q: ¿Qué empresa canadiense, fundada en 1985, empezó vendiendo tarjetas aceleradoras 2D y luego fue comprada por AMD? | Matrox | *ATI | S3 | 3dfx | ATI Technologies fue comprada por AMD en 2006.
= Los arcades usaron chips dedicados a gráficos desde los años setenta.
= La PC de IBM usó tarjetas MDA, CGA, EGA y VGA (1981–1987).
= Esas tarjetas mostraban imágenes, pero la CPU hacía el trabajo de dibujar.
= El búfer de imagen guarda el color de cada píxel y sigue existiendo en las GPU.
= Los aceleradores 2D fueron el primer paso hacia el cálculo en la tarjeta.
& framebuffer, VGA, CGA, sprite, acelerador 2D, ATI
`],
["3.2", "Los aceleradores 3D de los 90: 3dfx Voodoo, ATI, S3, Matrox", 40, false, `
? ¿Cómo una empresa que casi nadie recuerda llegó a dominar los gráficos 3D de PC y desapareció en solo cinco años?
> Describir qué aportaron las primeras tarjetas aceleradoras 3D.
> Explicar el ascenso y la caída de 3dfx.
> Identificar a los competidores de los noventa y qué fue de ellos.
## El problema del 3D en la PC
A mediados de los noventa, juegos como **Doom** (1993) y **Quake** (1996) mostraron mundos 3D en la PC, pero la CPU hacía todo el trabajo y la imagen se veía pixelada y lenta. Las consolas, como la PlayStation (1994) y la Nintendo 64 (1996), traían hardware específico para dibujar triángulos con texturas. La PC necesitaba algo parecido.
Surgieron entonces los **aceleradores 3D**: tarjetas capaces de dibujar triángulos texturizados por sí solas. La CPU seguía calculando la geometría (dónde está cada vértice), pero la tarjeta se encargaba de rellenar los triángulos con texturas, filtrarlas para que no se vieran pixeladas y aplicar transparencias.
## 3dfx y la Voodoo
En 1996, la empresa estadounidense **3dfx Interactive** lanzó la **Voodoo Graphics**. Era una tarjeta solo para 3D: se conectaba junto a la tarjeta 2D normal con un cable de paso. Su rendimiento y calidad eran muy superiores a lo que existía. Con su propia interfaz de programación, **Glide**, muchos juegos se veían mejor en una Voodoo. En 1998 llegó la **Voodoo2**, que permitía unir dos tarjetas para repartir el trabajo (la técnica se llamó SLI, *Scan-Line Interleave*: cada tarjeta dibujaba líneas alternas).
3dfx dominó el mercado entusiasta entre 1996 y 1998. Pero cometió errores:
- En 1998 compró al fabricante de tarjetas STB y decidió **fabricar sus propias tarjetas**, compitiendo con sus antiguos socios, que se fueron con NVIDIA y otros.
- Apostó por Glide cuando la industria se movía hacia **Direct3D** (de Microsoft) y **OpenGL**, interfaces que funcionaban con cualquier marca.
- Sus siguientes productos llegaron tarde frente a la **RIVA TNT** (1998) y la **GeForce 256** (1999) de NVIDIA.
En diciembre de 2000, NVIDIA compró los activos de 3dfx (patentes, marcas y parte de los ingenieros) y la empresa desapareció poco después.
## Los otros competidores
- **ATI** (Canadá) ofrecía la serie Rage y después la **Radeon** (2000). Fue la única gran rival que sobrevivió: AMD la compró en 2006.
- **S3** dominaba en tarjetas 2D baratas, pero su primer acelerador 3D, la S3 ViRGE (1995), era tan lento en algunos juegos que la prensa lo apodó «el desacelerador». S3 fue absorbida por VIA Technologies.
- **Matrox** (Canadá) era famosa por su calidad de imagen 2D (series Millennium); después se concentró en mercados profesionales y de múltiples monitores.
- **Rendition**, **3Dlabs**, **PowerVR** (Imagination Technologies) e **Intel** (con el i740 de 1998) también participaron. PowerVR encontró su lugar en consolas (Dreamcast) y luego en celulares, incluido el iPhone durante años.
## La gran lección de los noventa
En pocos años pasaron de decenas de empresas a, prácticamente, dos: **NVIDIA y ATI**. Ganaron las que lanzaban un producto nuevo cada seis a doce meses, apostaban por estándares abiertos de la industria (Direct3D, OpenGL) y trabajaban con muchos socios para fabricar tarjetas. Esa fórmula —ciclos rápidos, compatibilidad y socios— sigue siendo parte de la estrategia de NVIDIA hoy.
! Acelerador 3D | Tarjeta o chip que dibuja triángulos con texturas sin usar la CPU. En los noventa liberó a la CPU y permitió mundos 3D fluidos en la PC; fue el paso previo a la GPU.
@ Los ingenieros de la «RTX Ejemplo» recuerdan el caso de 3dfx: no basta con tener el mejor chip; también hay que llegar a tiempo, apostar por los estándares que usan los programadores y cuidar a los socios que fabrican las tarjetas.
# El fin de 3dfx | El 15 de diciembre de 2000, NVIDIA anunció un acuerdo para comprar los activos gráficos de 3dfx, incluidas patentes y marcas, por unos 70 millones de dólares en efectivo y un millón de acciones. 3dfx dejó de operar poco después; varios de sus ingenieros pasaron a trabajar en NVIDIA. | Comunicados de NVIDIA y 3dfx, diciembre de 2000.
% Competidores de los años noventa y su destino | 2025 | Historia corporativa de cada empresa
| Empresa | Producto famoso | Destino |
| 3dfx | Voodoo (1996) | Activos comprados por NVIDIA (2000) |
| ATI | Rage, Radeon | Comprada por AMD (2006) |
| S3 | ViRGE | Comprada por VIA (2001) |
| Matrox | Millennium | Sigue activa en nichos profesionales |
| Imagination (PowerVR) | Dreamcast, celulares | Sigue licenciando GPU |
~ «3dfx desapareció porque sus productos eran malos.» Fueron los mejores un tiempo; cayó por decisiones de negocio y retrasos.
~ «SLI lo inventó NVIDIA.» El nombre nació con 3dfx (Scan-Line Interleave); NVIDIA lo reutilizó en 2004 con otro significado.
~ «Siempre hubo solo dos fabricantes de GPU.» En los noventa hubo decenas de competidores.
* Escribe un análisis de 6 líneas: ¿qué tres decisiones de 3dfx harías diferente si fueras su director en 1998? | Posibles respuestas: no comprar STB ni competir con los socios; adoptar Direct3D y OpenGL en lugar de depender de Glide; acelerar el lanzamiento de productos con nuevas funciones (como la transformación e iluminación en hardware); cuidar la relación con los desarrolladores de juegos.
Q: ¿Qué empresa lanzó la tarjeta Voodoo en 1996? | NVIDIA | ATI | *3dfx | Matrox | La Voodoo Graphics fue de 3dfx.
Q: ¿Qué hizo la CPU y qué hizo la tarjeta en los primeros aceleradores 3D? | La tarjeta hacía todo | *La CPU calculaba la geometría y la tarjeta rellenaba los triángulos con texturas | La CPU dibujaba los píxeles y la tarjeta calculaba la física | Ninguna hacía 3D | La transformación de vértices llegó a la tarjeta después, con la GeForce 256.
VF: En el año 2000 NVIDIA compró los activos de 3dfx. | V | Anunció el acuerdo el 15 de diciembre de 2000.
Q: ¿Cuál fue un error de negocio de 3dfx? | Asociarse con muchas marcas | *Fabricar sus propias tarjetas y competir con sus antiguos socios | Usar DirectX | Bajar los precios | Al comprar STB, sus socios se fueron con la competencia.
Q: ¿Qué rival de NVIDIA de los noventa sobrevivió y hoy forma parte de AMD? | 3dfx | S3 | *ATI | Rendition | ATI fue comprada por AMD en 2006.
= Los aceleradores 3D de los noventa dibujaban triángulos con texturas sin la CPU.
= 3dfx dominó con la Voodoo (1996) pero desapareció en 2000.
= Sus errores: competir con sus socios, apostar por Glide y llegar tarde.
= ATI y NVIDIA quedaron como las dos grandes sobrevivientes.
= Ciclos rápidos, estándares abiertos y socios fueron la fórmula ganadora.
& acelerador 3D, 3dfx, Voodoo, Glide, Direct3D, OpenGL, SLI
`],
["3.3", "1999: GeForce 256 y el nacimiento del término «GPU»", 35, true, `
? ¿Qué tenía la GeForce 256 para que NVIDIA se atreviera a llamarla «la primera GPU del mundo»?
> Explicar qué es la transformación e iluminación por hardware (T&L).
> Describir por qué la GeForce 256 se considera la primera GPU.
> Reconocer el papel del marketing en la creación del término.
## Lo que todavía hacía la CPU
En los aceleradores 3D de los noventa, la CPU seguía haciendo dos tareas pesadas para cada vértice de cada objeto:
- **Transformación:** calcular dónde aparece cada vértice en la pantalla según la posición de la cámara (multiplicaciones de matrices de 4 × 4).
- **Iluminación:** calcular cuánta luz recibe cada vértice según las fuentes de luz de la escena.
Con escenas cada vez más detalladas, la CPU se volvía el cuello de botella: no alcanzaba a preparar suficientes triángulos para la tarjeta.
## La GeForce 256
El 31 de agosto de 1999, NVIDIA anunció la **GeForce 256**. Su gran novedad fue la **transformación e iluminación en hardware** (*hardware T&L*): el chip hacía esos cálculos por sí mismo. Así, el procesador quedaba libre para la lógica del juego y la escena podía tener muchos más polígonos.
Características principales:
- Unos **23 millones de transistores**, fabricados por TSMC en un proceso de 220 nm.
- Cuatro «canales» de píxeles que trabajaban en paralelo.
- Capacidad declarada de procesar al menos **10 millones de polígonos por segundo**.
- Se vendió primero con memoria SDR y después con **DDR**, más rápida.
## «La primera GPU del mundo»
NVIDIA definió una GPU como «un procesador de un solo chip con motores integrados de transformación, iluminación, preparación de triángulos y recorte, y de dibujo, capaz de procesar un mínimo de 10 millones de polígonos por segundo». Esa definición estaba hecha a la medida de su producto: ¡justo describía a la GeForce 256! Fue una maniobra de **marketing** muy exitosa. Otras empresas ya hacían chips gráficos potentes, y en estaciones de trabajo profesionales existían sistemas con T&L en hardware desde antes (por ejemplo, de Silicon Graphics), aunque con varios chips y precios mucho más altos.
Aun así, el término **GPU** se quedó. Comunicaba una idea poderosa: el chip gráfico ya no era un accesorio, sino un **procesador** comparable a la CPU. ATI respondió en 2000 con la Radeon, que también tenía T&L, y empezó a llamar a sus chips «VPU» (unidad de procesamiento visual), pero el nombre que sobrevivió fue el de NVIDIA.
## El impacto en la industria
La GeForce 256 marcó el inicio de una era en la que la GPU absorbe cada vez más trabajo de la CPU. Después de la geometría vendrían los shaders programables (2001), la física, el video, el cómputo general (2006) y la inteligencia artificial. También consolidó la marca **GeForce**, que NVIDIA sigue usando más de 25 años después.
! Transformación e iluminación en hardware (T&L) | Capacidad de la GPU de calcular la posición en pantalla y la iluminación de cada vértice sin usar la CPU. La GeForce 256 (1999) fue la primera tarjeta de consumo masiva con esta función, y por eso NVIDIA la llamó «la primera GPU».
@ El chip EX104 de la «RTX Ejemplo» tendrá más de 40 mil millones de transistores: unas 2.000 veces los 23 millones de la GeForce 256. En 25 años, el número de transistores en un chip gráfico se multiplicó por miles.
# La definición de NVIDIA | En su comunicado del 31 de agosto de 1999, NVIDIA presentó la GeForce 256 como «la primera unidad de procesamiento gráfico (GPU) del mundo» y dio una definición técnica que incluía un mínimo de 10 millones de polígonos por segundo. | Comunicado de prensa de NVIDIA, 31 de agosto de 1999.
% GeForce 256 contra una GPU actual | 2025 | Especificaciones públicas de NVIDIA
| Característica | GeForce 256 (1999) | GeForce RTX 5090 (2025) |
| Transistores | unos 23 millones | 92.200 millones |
| Proceso de fabricación | 220 nm | TSMC 4NP (clase 4–5 nm) |
| Memoria | 32 MB | 32 GB |
| Consumo | unos 15–20 W | 575 W |
~ «Antes de 1999 no había chips gráficos potentes.» Existían, pero la GeForce 256 juntó la T&L en un solo chip barato para consumo.
~ «El término GPU es un estándar científico neutral.» Lo popularizó NVIDIA como estrategia de marketing.
~ «La GeForce 256 tenía shaders programables.» Su T&L era de función fija; los shaders programables llegaron con la GeForce 3.
* Calcula cuántas veces más transistores tiene la RTX 5090 que la GeForce 256. Luego divide entre los 26 años que pasaron y comenta si el crecimiento fue «lineal» (igual cada año) o «exponencial» (multiplicándose). | 92.200 ÷ 23 ≈ 4.009 veces. No es lineal: es exponencial. Si se duplicara cada 2 años durante 26 años (13 duplicaciones) serían 2¹³ ≈ 8.192 veces; el resultado real (unas 4.000) equivale a duplicarse aproximadamente cada 2,2 años.
Q: ¿Qué fue lo novedoso de la GeForce 256? | Trazado de rayos | *Transformación e iluminación en hardware | Memoria HBM | Inteligencia artificial | El chip calculaba geometría e iluminación sin la CPU.
Q: ¿En qué año se lanzó la GeForce 256? | 1995 | 1997 | *1999 | 2006 | NVIDIA la anunció el 31 de agosto de 1999.
VF: La definición de «GPU» de NVIDIA estaba hecha a la medida de su propio producto. | V | Fue una estrategia de marketing muy eficaz.
N: La GeForce 256 tenía unos 23 millones de transistores. ¿Cuántos millones serían 4.000 veces más? | 92000 | 2 | millones | 23 × 4.000 = 92.000 millones, cerca de la RTX 5090.
Q: ¿Cómo llamó ATI a sus chips para diferenciarse del término GPU? | CPU | NPU | *VPU | TPU | ATI usó «unidad de procesamiento visual» (VPU), pero el término no prosperó.
= La CPU calculaba transformación e iluminación hasta 1999.
= La GeForce 256 hizo esos cálculos en el chip (T&L por hardware).
= NVIDIA la llamó «la primera GPU del mundo», con una definición a su medida.
= El término GPU presentó al chip gráfico como un procesador de verdad.
= Desde entonces la GPU absorbió cada vez más tareas.
& GPU, T&L, GeForce, transistor, polígono, marketing
`],
["3.4", "Shaders programables y la rivalidad NVIDIA–ATI (2001–2006)", 40, false, `
? ¿Qué cambió cuando los programadores pudieron escribir sus propios pequeños programas para la tarjeta gráfica?
> Explicar qué es un shader programable y por qué fue una revolución.
> Narrar la competencia entre NVIDIA y ATI entre 2001 y 2006.
> Describir el paso a los shaders unificados.
## De función fija a programable
Las primeras GPU tenían **funciones fijas**: el chip sabía aplicar texturas, iluminación y niebla de unas pocas maneras predefinidas. Si un artista quería un efecto distinto (agua realista, piel con brillo, metal oxidado), no había forma de pedírselo.
En 2001 NVIDIA lanzó la **GeForce 3**, compatible con DirectX 8, con **shaders programables**: pequeños programas que el desarrollador escribe y la GPU ejecuta para cada vértice (*vertex shader*) o para cada píxel (*pixel shader*). Fue como pasar de una calculadora con botones fijos a una computadora que se puede programar. Un chip derivado de la GeForce 3, el **NV2A**, fue la GPU de la primera **Xbox** de Microsoft (2001).
## El golpe de ATI: la Radeon 9700
En 2002, ATI lanzó la **Radeon 9700 Pro**, la primera GPU compatible con DirectX 9, con shaders más potentes y flexibles. Superó claramente a las GeForce de la época. La respuesta de NVIDIA, la **GeForce FX 5800** (2003), llegó tarde, era ruidosa (su ventilador recibió apodos burlones) y rendía peor en los juegos de DirectX 9. Fue uno de los peores momentos de NVIDIA.
NVIDIA aprendió la lección: con la **GeForce 6800** (2004) volvió a competir de igual a igual, añadió soporte completo para Shader Model 3.0 y reintrodujo la idea de usar dos tarjetas juntas con el nombre **SLI** (ahora *Scalable Link Interface*). ATI respondió con **CrossFire**. Durante estos años, las dos empresas se alternaron el primer lugar casi cada generación.
## Las consolas como campo de batalla
La rivalidad también se jugó en las consolas:
- **Xbox** (2001): GPU de NVIDIA.
- **Xbox 360** (2005): GPU **Xenos** de ATI, la primera con **shaders unificados**.
- **PlayStation 3** (2006): GPU **RSX** de NVIDIA.
- **Wii** (2006): GPU de ATI (heredada de la GameCube).
## Shaders unificados
Hasta entonces, las GPU tenían unidades separadas para vértices y para píxeles. Si una escena necesitaba muchos cálculos de píxeles y pocos de vértices, una parte del chip quedaba ociosa. Con los **shaders unificados**, cualquier núcleo puede hacer cualquier tipo de trabajo. En noviembre de 2006, NVIDIA lanzó la **GeForce 8800 GTX** (chip G80), con shaders unificados en PC, compatible con DirectX 10 y con 128 «procesadores de flujo». Esos procesadores se parecían mucho a pequeños núcleos de cálculo general… y fueron la base de **CUDA** (lección 4.4).
## Por qué importa
Los shaders programables convirtieron a la GPU en un **procesador programable masivamente paralelo**. Primero se usó para gráficos más bellos, pero los investigadores notaron que podían «disfrazar» otros cálculos (física, finanzas, imágenes médicas) como si fueran shaders. Ese fue el origen del cómputo general en GPU.
! Shader | Pequeño programa que la GPU ejecuta para cada vértice, cada píxel u otro elemento, de forma paralela. Los shaders programables (2001) permitieron que los desarrolladores inventaran sus propios efectos y abrieron el camino a usar la GPU para cualquier cálculo.
@ En la «RTX Ejemplo» todos los núcleos son unificados: los mismos núcleos CUDA ejecutan shaders de vértices, de píxeles y cálculos de IA. La idea viene de 2005–2006.
# La GeForce 8800 GTX | NVIDIA lanzó la GeForce 8800 GTX el 8 de noviembre de 2006, con el chip G80 de 681 millones de transistores, arquitectura de shaders unificados y soporte para DirectX 10. Fue también la primera GPU compatible con CUDA. | Comunicado de NVIDIA, noviembre de 2006.
% GPU de las consolas de la época | 2025 | Especificaciones públicas de Microsoft, Sony y Nintendo
| Consola | Año | GPU de |
| Xbox | 2001 | NVIDIA (NV2A) |
| GameCube | 2001 | ArtX/ATI (Flipper) |
| Xbox 360 | 2005 | ATI (Xenos) |
| PlayStation 3 | 2006 | NVIDIA (RSX) |
| Wii | 2006 | ATI (Hollywood) |
~ «NVIDIA siempre fue la líder.» ATI la superó varias veces, por ejemplo con la Radeon 9700 en 2002.
~ «Los shaders son solo para sombras.» Calculan cualquier efecto visual y, por extensión, cualquier cálculo paralelo.
~ «Los shaders unificados los inventó NVIDIA.» La primera GPU con shaders unificados fue la Xenos de ATI para la Xbox 360.
* Explica con un ejemplo de la vida diaria la diferencia entre unidades separadas para vértices y píxeles, y unidades unificadas. | Ejemplo: una cocina con 8 cocineros que solo cortan y 8 que solo fríen. Si hoy casi todo se fríe, los que cortan se quedan sin hacer nada. En una cocina «unificada», los 16 pueden hacer cualquier tarea y se reparten según lo que haga falta.
Q: ¿Qué GPU de NVIDIA introdujo los shaders programables en 2001? | GeForce 256 | *GeForce 3 | GeForce 8800 | RIVA 128 | La GeForce 3 fue compatible con DirectX 8 y sus shaders.
Q: ¿Qué tarjeta de ATI superó a NVIDIA en 2002 con DirectX 9? | Rage 128 | *Radeon 9700 Pro | Xenos | Radeon 9000 | Fue la primera GPU con DirectX 9.
VF: La primera GPU con shaders unificados fue la Xenos de ATI para la Xbox 360. | V | NVIDIA los llevó a PC con la GeForce 8800 en 2006.
Q: ¿Qué ventaja tienen los shaders unificados? | Consumen cero energía | *Cualquier núcleo puede hacer cualquier tipo de trabajo, sin unidades ociosas | Eliminan la necesidad de memoria | Solo sirven para minar | Se aprovecha todo el chip.
Q: ¿Qué empresa hizo la GPU de la PlayStation 3? | ATI | *NVIDIA | Intel | Sony sola | La RSX fue de NVIDIA.
= Las GPU de función fija solo hacían efectos predefinidos.
= La GeForce 3 (2001) trajo los shaders programables.
= ATI superó a NVIDIA con la Radeon 9700 (2002); NVIDIA se recuperó en 2004.
= Las consolas fueron otro campo de batalla entre ambas.
= Los shaders unificados (2005–2006) prepararon el camino a CUDA.
& shader, función fija, DirectX, SLI, CrossFire, shaders unificados, G80
`],
["3.5", "AMD compra ATI (2006) y nace el cómputo general en GPU (GPGPU)", 35, false, `
? ¿Por qué una empresa de procesadores (AMD) pagó más de 5.000 millones de dólares por una empresa de tarjetas gráficas?
> Explicar las razones y consecuencias de la compra de ATI por AMD.
> Definir GPGPU y dar ejemplos de sus primeros usos.
> Comparar CUDA con OpenCL.
## La compra de ATI
En julio de 2006, **AMD** anunció la compra de **ATI Technologies** por unos 5.400 millones de dólares; la operación se cerró en octubre de ese año. AMD, que competía con Intel en procesadores, quería:
- unir CPU y GPU en un mismo chip (lo que después llamó **APU**, *Accelerated Processing Unit*),
- ofrecer plataformas completas (procesador, chipset y gráficos),
- y competir en consolas y equipos portátiles.
La apuesta tuvo un costo enorme: AMD se endeudó y pasó años de pérdidas. Pero a largo plazo fue clave: los chips de **PlayStation 4 y 5** y de **Xbox One y Series** son APU de AMD, y la marca **Radeon** sigue siendo la principal rival de GeForce. La compra también dejó a NVIDIA como **la única gran empresa independiente** dedicada a las GPU, sin una CPU propia (hasta que creó la suya, Grace, en 2021–2023).
## ¿Qué es GPGPU?
**GPGPU** significa *General-Purpose computing on Graphics Processing Units*: usar la GPU para cálculos generales, no solo para gráficos. A principios de los 2000, algunos investigadores notaron que las GPU programables eran mucho más rápidas que las CPU en ciertas matemáticas. Pero para usarlas había que **disfrazar** el problema: convertir los datos en «texturas», escribir el cálculo como si fuera un «shader de píxeles» y leer el resultado como si fuera una imagen. Era ingenioso, pero muy difícil.
Un proyecto de la Universidad de Stanford, **BrookGPU** (2004), creó un lenguaje para programar GPU sin pensar en gráficos. Uno de sus creadores, **Ian Buck**, fue contratado por NVIDIA y lideró la creación de **CUDA** (2006), la plataforma que permitió programar la GPU con un lenguaje parecido a C (lección 4.4).
## CUDA contra OpenCL
- **CUDA** (NVIDIA, 2006–2007): funciona solo en GPU de NVIDIA. NVIDIA invirtió durante años en herramientas, documentación, bibliotecas y cursos universitarios.
- **OpenCL** (2009): estándar abierto impulsado por Apple y administrado por el consorcio Khronos, pensado para funcionar en GPU de cualquier marca, CPU y otros chips. AMD lo apoyó como su alternativa principal.
En teoría OpenCL tenía la ventaja de ser abierto. En la práctica, CUDA ganó la mayor parte de la comunidad científica y de IA: tenía mejores herramientas, más bibliotecas y NVIDIA las mantenía con constancia. Apple, la impulsora de OpenCL, lo dejó de lado en 2018 en favor de su propia API, Metal. AMD apuesta hoy por **ROCm** (lección 21.4).
## Los primeros usos
Antes de la IA, el cómputo en GPU se usó en:
- simulaciones de física y química,
- análisis de imágenes médicas (tomografías),
- finanzas (cálculo de riesgos),
- exploración petrolera (procesamiento sísmico),
- el proyecto Folding@home, donde voluntarios prestaban sus GPU para simular proteínas.
! GPGPU | Uso de la GPU para cálculos generales (ciencia, finanzas, IA), no solo para gráficos. Al principio había que disfrazar los cálculos como gráficos; con CUDA y OpenCL se volvió mucho más fácil.
@ Gracias a la historia del GPGPU, la «RTX Ejemplo» no se venderá solo como tarjeta para juegos: en su caja dirá que es compatible con CUDA, y en sus especificaciones aparecerán sus TFLOPS para IA.
# AMD y ATI | AMD anunció el 24 de julio de 2006 la compra de ATI por unos 5.400 millones de dólares en efectivo y acciones, y cerró la operación el 25 de octubre de 2006. Años después, AMD registró grandes cargos contables por esa compra, pero sus gráficos Radeon se volvieron la base de sus chips de consolas. | Comunicados de AMD (2006) e informes anuales posteriores.
% Plataformas para programar GPU | 2025 | Sitios oficiales de NVIDIA, Khronos, AMD e Intel
| Plataforma | Año | Funciona en |
| CUDA | 2007 (anuncio en 2006) | GPU de NVIDIA |
| OpenCL | 2009 | Muchas marcas |
| ROCm (con HIP) | 2016 | GPU de AMD |
| oneAPI (con SYCL) | 2020 | Intel y otras |
| Metal | 2014 | Chips de Apple |
~ «Lo abierto siempre gana.» OpenCL era abierto, pero CUDA ganó por sus herramientas, bibliotecas y constancia.
~ «AMD compró ATI para hacer tarjetas para juegos.» Su razón principal era unir CPU y GPU y ofrecer plataformas completas.
~ «El cómputo en GPU empezó con la IA.» Empezó antes, en ciencia, medicina y finanzas.
* Haz una tabla de dos columnas comparando CUDA y OpenCL en: quién lo creó, en qué hardware funciona, ventajas y desventajas. | CUDA: NVIDIA; solo GPU NVIDIA; ventajas: herramientas, bibliotecas, documentación, comunidad; desventaja: dependes de una sola empresa. OpenCL: Khronos (impulsado por Apple); muchas marcas; ventaja: portátil y abierto; desventajas: herramientas menos maduras, soporte desigual entre fabricantes.
Q: ¿En qué año compró AMD a ATI? | 2000 | *2006 | 2012 | 2020 | La compra se anunció en julio y se cerró en octubre de 2006.
Q: ¿Qué significa GPGPU? | Una marca de tarjetas | *Usar la GPU para cálculos generales | Un tipo de memoria | Un conector | Cómputo de propósito general en GPU.
VF: OpenCL es un estándar abierto que puede funcionar en GPU de varias marcas. | V | Lo administra el consorcio Khronos.
Q: ¿Qué investigador de Stanford, creador de BrookGPU, lideró la creación de CUDA en NVIDIA? | Jensen Huang | *Ian Buck | Lisa Su | Geoffrey Hinton | Ian Buck llegó a NVIDIA desde Stanford.
Q: ¿Qué es una APU de AMD? | Una fuente de poder | *Un chip que une CPU y GPU | Un tipo de monitor | Una memoria | Las consolas PS4, PS5 y Xbox usan APU de AMD.
= AMD compró ATI en 2006 por unos 5.400 millones de dólares.
= Quería unir CPU y GPU (APU) y ofrecer plataformas completas.
= GPGPU es usar la GPU para cálculos generales.
= CUDA (NVIDIA) ganó a OpenCL (abierto) por sus herramientas y constancia.
= Antes de la IA, el cómputo en GPU ya se usaba en ciencia y finanzas.
& GPGPU, CUDA, OpenCL, APU, ROCm, BrookGPU, Khronos
`],
["3.6", "De 2010 a hoy: móviles, consolas, nube e IA", 40, true, `
? ¿En qué se parecen la GPU de tu celular y una GPU de un centro de datos que cuesta más que un auto?
> Describir las tendencias de la industria de GPU desde 2010.
> Identificar a los principales actores actuales en cada mercado.
> Explicar cómo la IA cambió la importancia de las GPU.
## Las GPU se multiplican en tamaño y en lugares
Desde 2010 la GPU dejó de ser un accesorio de los gamers y se convirtió en una pieza presente en casi todo:
- **Celulares.** Con el iPhone (2007) y Android, cada teléfono necesitó una GPU eficiente. Ganaron empresas especializadas en bajo consumo: Imagination (PowerVR), Arm (Mali), Qualcomm (Adreno, nacida de una división de gráficos móviles que AMD le vendió en 2009; «Adreno» es un anagrama de «Radeon») y, desde 2017, Apple con GPU propias.
- **Consolas.** PlayStation 4 y Xbox One (2013) y sus sucesoras (2020) usaron APU de AMD. Nintendo eligió a NVIDIA para la Switch (2017) y la Switch 2 (2025).
- **Nube.** Amazon, Microsoft, Google y Oracle llenaron sus centros de datos de GPU para rentarlas.
- **Autos y robots.** Chips con GPU para conducción asistida y robótica.
## Nuevos competidores
En 2022 **Intel** lanzó sus primeras GPU dedicadas modernas para PC, la serie **Arc**, y en 2024 la segunda generación (Battlemage). Por primera vez en más de 20 años hubo tres fabricantes de GPU dedicadas para PC. Al mismo tiempo, muchas empresas comenzaron a diseñar **aceleradores de IA** propios: Google (TPU, desde 2015), Amazon (Inferentia y Trainium), Meta (MTIA), Microsoft (Maia) y decenas de *startups*. No son GPU en sentido estricto, pero compiten por el mismo trabajo (lección 25.4).
## Las innovaciones técnicas de la década
- **Trazado de rayos en tiempo real** (2018): NVIDIA lanzó las RTX 20 con RT Cores; AMD lo añadió en 2020 y en las consolas actuales.
- **Tensor Cores** (2017): unidades para multiplicar matrices que aceleran la IA.
- **Escalado con IA** (2019 en adelante): DLSS de NVIDIA, luego FSR (AMD) y XeSS (Intel).
- **Memoria HBM** (2015 en adelante): memoria apilada junto al chip para centros de datos.
- **Chiplets** (2017 en adelante): dividir un chip grande en piezas más pequeñas, estrategia que AMD usó primero en CPU y luego en GPU.
## La IA lo cambia todo
Desde AlexNet (2012), las GPU se volvieron la herramienta principal del aprendizaje profundo. Con la llegada de ChatGPT (noviembre de 2022), la demanda explotó: las empresas compitieron por comprar decenas de miles de GPU H100, cuyo precio por unidad rondaba decenas de miles de dólares. Los ingresos de NVIDIA por centros de datos superaron por mucho a los de videojuegos. Las GPU se volvieron un **tema geopolítico**: EE. UU. restringió la venta de las más avanzadas a China (lección 14.2).
## La industria hoy, en una frase por mercado
- **PC para juegos:** NVIDIA domina, AMD es la alternativa principal e Intel compite en gama de entrada y media.
- **Centros de datos e IA:** NVIDIA tiene la mayor parte; AMD crece con su serie Instinct; los gigantes de la nube desarrollan chips propios.
- **Celulares:** Apple, Qualcomm y Arm.
- **Consolas:** AMD (PlayStation, Xbox) y NVIDIA (Nintendo).
! Acelerador de IA | Chip diseñado para acelerar las operaciones de las redes neuronales. Las GPU son aceleradores muy flexibles; otros, como las TPU de Google o Trainium de Amazon, están más especializados.
@ La «RTX Ejemplo» llega a un mercado con tres fabricantes de GPU para PC y con una demanda de IA que se lleva la mayor parte de la capacidad de fabricación avanzada. Esa competencia por las fábricas será un problema en el Nivel 3.
# La primera Intel Arc dedicada | Intel lanzó sus GPU dedicadas Arc A-Series a partir de marzo de 2022 (primero en laptops y luego en tarjetas de escritorio), y en diciembre de 2024 la serie B (Battlemage) con la Arc B580. Fue su regreso al mercado de GPU dedicadas tras el i740 de 1998. | Comunicados de Intel, 2022 y 2024.
% Quién domina cada mercado | 2025 | Informes de las empresas y firmas de análisis (Jon Peddie Research, Mercury Research); participaciones aproximadas
| Mercado | Líder | Competidores |
| GPU dedicadas para PC | NVIDIA (alrededor de 80–90 % de envíos) | AMD, Intel |
| Aceleradores para centros de datos | NVIDIA | AMD, chips propios de nubes |
| GPU de celulares | Apple, Qualcomm, Arm | Imagination |
| Consolas | AMD | NVIDIA (Nintendo) |
~ «Las GPU de celular son versiones pequeñas de las de NVIDIA.» La mayoría las diseñan Apple, Qualcomm o Arm, con arquitecturas propias.
~ «Intel nunca hizo GPU.» Hace gráficos integrados desde hace décadas y GPU dedicadas Arc desde 2022.
~ «La IA solo usa GPU.» También usa TPU y otros aceleradores especializados.
* Elige tres dispositivos que uses (celular, consola, laptop, etc.) e investiga qué empresa diseñó su GPU. ¿Alguno es de NVIDIA? | Ejemplos: iPhone (Apple), consola PS5 (AMD), laptop con Intel Core Ultra (Intel Arc integrada), Nintendo Switch (NVIDIA), celular Samsung con Snapdragon (Qualcomm Adreno).
Q: ¿Qué empresa diseñó las GPU de PlayStation 4 y 5? | NVIDIA | *AMD | Intel | Qualcomm | Ambas usan APU de AMD.
Q: ¿En qué año lanzó Intel sus GPU dedicadas Arc? | 2010 | 2018 | *2022 | 2025 | Las Arc A-Series llegaron en 2022.
VF: «Adreno», la GPU de Qualcomm, es un anagrama de «Radeon». | V | Viene de una división de AMD vendida a Qualcomm en 2009.
Q: ¿Qué innovación llegó con las RTX 20 en 2018? | Memoria GDDR | *Trazado de rayos en tiempo real con RT Cores | Shaders programables | La primera GPU | Las RTX 20 introdujeron los RT Cores.
O: Ordena estos hitos. | AlexNet entrenada con GPU ; Las RTX 20 traen trazado de rayos ; Se lanza ChatGPT ; Se lanza la Nintendo Switch 2 | 2012, 2018, 2022 y 2025.
= Desde 2010 las GPU están en celulares, consolas, nube, autos y robots.
= Intel volvió a las GPU dedicadas en 2022; las nubes crearon sus propios chips de IA.
= Llegaron el trazado de rayos, los Tensor Cores, DLSS, la HBM y los chiplets.
= ChatGPT (2022) disparó la demanda de GPU para IA.
= Las GPU se volvieron un tema económico y geopolítico.
& acelerador de IA, TPU, Adreno, chiplet, HBM, Intel Arc, ray tracing
`]
  ],
  extra: ``
});
