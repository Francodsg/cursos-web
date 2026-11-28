registrarModulo({
  id: 4, nivel: 1, quizMin: 25,
  titulo: "Historia de NVIDIA",
  desc: "De tres ingenieros en un restaurante de San José a una de las empresas más valiosas del mundo: los aciertos, los casi fracasos y las apuestas de NVIDIA entre 1993 y 2026.",
  objetivos: ["Narrar la fundación de NVIDIA y sus primeros años difíciles.", "Explicar por qué CUDA y AlexNet fueron puntos de quiebre.", "Ordenar las arquitecturas de NVIDIA y su novedad principal.", "Analizar los tropiezos de NVIDIA y lo que aprendió de ellos."],
  actividad: { min: 45, titulo: "Ficha técnica de tres arquitecturas",
    texto: "Elige tres arquitecturas de NVIDIA de épocas distintas (por ejemplo, Tesla de 2006, Turing de 2018 y Blackwell de 2024–2025). Para cada una llena una ficha con: año, a quién debe su nombre, proceso de fabricación, un producto de juegos y uno de centro de datos (si existe), y su novedad principal. Usa la página «Arquitecturas» del curso y la lección 4.6.",
    pasos: ["Elige tres arquitecturas separadas por al menos 6 años.", "Llena la ficha de cada una.", "Escribe qué problema resolvía la novedad principal de cada una.", "Concluye: ¿qué tendencia ves en las novedades (gráficos, cómputo, IA)?"],
    solucion: "Ejemplo: Tesla (2006, Nikola Tesla, 90 nm, GeForce 8800 GTX, Tesla C870; shaders unificados y CUDA). Turing (2018, Alan Turing, TSMC 12 nm, RTX 2080 Ti, Tesla T4; RT Cores y Tensor Cores en GeForce). Blackwell (2024–2025, David Blackwell, TSMC 4NP, RTX 5090, B200/GB200; dos chips unidos en uno para centros de datos, FP4 y generación múltiple de fotogramas). Tendencia: de los gráficos al cómputo general y de ahí a la IA." },
  lecciones: [
["4.1", "1993: Jensen Huang, Chris Malachowsky y Curtis Priem fundan NVIDIA", 35, true, `
? ¿Qué se necesita para fundar una empresa de chips: una fábrica, mucho dinero o una idea y la gente correcta?
> Describir quiénes fundaron NVIDIA, cuándo y con qué idea.
> Explicar cómo se financió la empresa en sus inicios.
> Reconocer el origen del nombre y de la cultura de NVIDIA.
## Tres ingenieros y un restaurante
NVIDIA se fundó el **5 de abril de 1993** en California. Sus fundadores fueron:
- **Jensen Huang**, ingeniero eléctrico nacido en Taiwán en 1963, que emigró de niño a EE. UU. Había trabajado en AMD y en LSI Logic, una empresa de diseño de chips. Tenía 30 años.
- **Chris Malachowsky**, ingeniero de Sun Microsystems, experto en diseño de hardware.
- **Curtis Priem**, también de Sun, que había diseñado chips gráficos para estaciones de trabajo.
Los tres se reunían en un restaurante Denny's en el este de San José, California, para hablar de su idea: los videojuegos y los gráficos 3D se iban a volver un mercado enorme, y la PC necesitaría chips especializados para ellos. Años después, Denny's colocó una placa en esa mesa recordando que ahí nació una empresa de más de un billón de dólares.
## La apuesta: los gráficos acelerados
En 1993 la PC se usaba sobre todo para oficina y los gráficos 3D eran cosa de estaciones de trabajo carísimas (como las de Silicon Graphics). La idea de NVIDIA era que un chip barato podría llevar esa capacidad a millones de personas, empezando por los videojuegos. Jensen Huang ha dicho que eligieron los videojuegos porque eran un mercado que podía crecer mucho y que, al mismo tiempo, exigía resolver problemas técnicos muy difíciles: el «motor» perfecto para invertir en tecnología.
## El dinero inicial
Diseñar chips es caro, aunque no se tenga fábrica. NVIDIA consiguió unos **20 millones de dólares** de capital de riesgo de los fondos **Sequoia Capital** y **Sutter Hill Ventures**. La empresa fue desde el principio **fabless**: diseñaría los chips y encargaría la fabricación a otras empresas (primero SGS-Thomson, después TSMC).
## El nombre
Los fundadores llamaban a sus archivos «NV», de *next version* (siguiente versión). Buscaron palabras que contuvieran esas letras y encontraron **invidia**, que en latín significa «envidia». Así nació el nombre NVIDIA. El logotipo verde con el ojo estilizado llegó después.
## Una cultura de supervivencia
Jensen Huang ha sido director ejecutivo (CEO) desde la fundación hasta hoy: más de 30 años, algo muy raro en empresas tecnológicas grandes. Durante años repitió a sus empleados una frase que se volvió parte de la cultura: «nuestra empresa está a 30 días de quebrar». La idea era no confiarse nunca, porque en la industria de chips una mala generación de producto puede hundir a una empresa (como le pasó a 3dfx). Esa cultura de urgencia, de equipos pequeños y de decisiones rápidas sigue presente (lección 24.3).
! Empresa fabless desde el día uno | NVIDIA nació en 1993 como empresa de diseño de chips sin fábrica propia: diseña, vende y hace software, y encarga la fabricación a fundiciones como TSMC. Este modelo le permitió empezar con 20 millones de dólares en lugar de miles de millones.
@ La empresa ficticia que diseña la «RTX Ejemplo» se inspira en esta historia: un equipo pequeño, sin fábrica, que apuesta por un mercado que todavía no existe del todo.
# La placa en Denny's | En 2023, la cadena de restaurantes Denny's colocó una placa conmemorativa en el restaurante de San José donde se reunían los fundadores, en la mesa que, según la empresa, fue donde nació NVIDIA. Jensen Huang había trabajado de joven como lavaplatos y mesero en un Denny's. | Comunicados de Denny's y entrevistas de Jensen Huang, 2023.
% Los fundadores | 2025 | Sitio corporativo de NVIDIA y biografías públicas
| Fundador | Experiencia previa | Papel en NVIDIA |
| Jensen Huang | AMD y LSI Logic | Presidente y CEO desde 1993 |
| Chris Malachowsky | Sun Microsystems | Ingeniería; sigue en la empresa como miembro distinguido |
| Curtis Priem | Sun Microsystems | Primer director de tecnología; se retiró en 2003 |
~ «NVIDIA nació en un garaje con una fábrica de chips.» Nació sin fábrica: siempre fue fabless.
~ «NVIDIA siempre fue una empresa de IA.» Durante casi 20 años fue sobre todo una empresa de gráficos para videojuegos.
~ «Jensen Huang fundó NVIDIA solo.» Fueron tres cofundadores.
* Escribe un «discurso de ascensor» de 60 palabras que los fundadores de NVIDIA podrían haber usado en 1993 para convencer a un inversionista. | Ejemplo: «Los videojuegos 3D y la multimedia van a llegar a millones de PC, pero hoy solo existen en máquinas carísimas. Diseñaremos un chip gráfico barato que lo haga posible. No necesitamos fábrica: TSMC y otros fabrican por nosotros. Somos tres ingenieros con experiencia en Sun y LSI Logic. Buscamos 20 millones para el primer chip.»
Q: ¿En qué año se fundó NVIDIA? | 1985 | *1993 | 1999 | 2006 | Se fundó el 5 de abril de 1993.
Q: ¿Cuál de estos NO fue cofundador de NVIDIA? | Jensen Huang | Chris Malachowsky | Curtis Priem | *Morris Chang | Morris Chang fundó TSMC.
VF: El nombre NVIDIA viene de «invidia», «envidia» en latín. | V | También de «NV», de *next version*.
Q: ¿Qué fondos de capital de riesgo financiaron los inicios de NVIDIA? | SoftBank y Tiger | *Sequoia Capital y Sutter Hill Ventures | Goldman Sachs y JP Morgan | Ninguno | Aportaron unos 20 millones de dólares.
Q: ¿Qué significa la frase «estamos a 30 días de quebrar» en la cultura de NVIDIA? | Que la empresa estaba en quiebra | *Que nunca hay que confiarse, porque un mal producto puede hundir a la empresa | Que pagan cada 30 días | Que lanzan un chip al mes | Es una idea de urgencia permanente.
= NVIDIA se fundó el 5 de abril de 1993 por Huang, Malachowsky y Priem.
= Su apuesta: llevar los gráficos 3D a la PC, empezando por los videojuegos.
= Nació fabless, con unos 20 millones de dólares de capital de riesgo.
= El nombre viene de «NV» y del latín «invidia».
= Jensen Huang es CEO desde la fundación y promovió una cultura de urgencia.
& fabless, Jensen Huang, capital de riesgo, CEO, Sequoia Capital
`],
["4.2", "NV1, el casi fracaso, y RIVA 128, la salvación", 40, false, `
? ¿Qué harías si tu primer producto fracasa y solo te queda dinero para unos meses?
> Explicar por qué fracasó el primer chip de NVIDIA, el NV1.
> Describir cómo la RIVA 128 salvó a la empresa.
> Extraer lecciones de negocio de esta etapa.
## El NV1: una idea brillante en el momento equivocado
El primer chip de NVIDIA, el **NV1**, salió en 1995 en tarjetas como la Diamond Edge 3D. Era muy ambicioso: combinaba gráficos 2D y 3D, sonido y un puerto para el control de la consola Sega Saturn. Pero tenía un problema de fondo: dibujaba superficies curvas usando **parches cuadráticos**, en lugar de **triángulos**.
Ese mismo año Microsoft presentó **Direct3D** (parte de DirectX), basado en triángulos, y la industria lo adoptó. El NV1 quedó incompatible con la mayoría de los juegos nuevos. Las ventas fueron muy malas y muchas tarjetas se devolvieron.
## El contrato con Sega
NVIDIA tenía además un contrato con **Sega** para desarrollar el chip gráfico de su siguiente consola, basado en la misma tecnología. Jensen Huang ha contado que tuvo que decirle a Sega que la arquitectura era equivocada, que debían buscar a otro socio, y pedirles que, aun así, pagaran el contrato para que NVIDIA no quebrara. Sega aceptó pagar unos 5 millones de dólares. Con ese dinero, y tras despedir a una gran parte del personal, NVIDIA sobrevivió unos meses más.
## La RIVA 128
NVIDIA rediseñó todo: un chip basado en triángulos, compatible con Direct3D y OpenGL, rápido en 2D y en 3D. Para ahorrar tiempo, usó un programa que **simulaba el chip** completo antes de fabricarlo, de modo que el primer lote salido de la fábrica funcionara sin necesitar correcciones costosas. La **RIVA 128** se lanzó en agosto de 1997 y vendió alrededor de **un millón de unidades en sus primeros cuatro meses**. Le siguieron la **RIVA TNT** (1998) y la **TNT2** (1999), que compitieron de tú a tú con 3dfx.
## Lecciones de esta etapa
- **Seguir los estándares de la industria.** Una tecnología superior en teoría pierde si los programadores no la usan.
- **Velocidad de ejecución.** NVIDIA adoptó ciclos de producto de seis a doce meses, más rápidos que sus rivales.
- **Simular antes de fabricar.** Cada «vuelta» de fabricación cuesta mucho dinero y meses; verificar el diseño en software se volvió parte central de su forma de trabajar (lección 6.8).
- **Honestidad con los socios.** La relación con Sega, a pesar del fracaso técnico, mantuvo viva a la empresa.
! Seguir el estándar | En tecnología, el éxito depende de que el producto funcione con el software que usan los demás. El NV1 fracasó porque apostó por parches cuadráticos cuando la industria (con Direct3D) eligió los triángulos.
@ El equipo de la «RTX Ejemplo» revisa la lección del NV1: su chip debe ser compatible con DirectX 12, Vulkan y CUDA desde el primer día, y se simulará completo antes de enviarse a la fábrica.
# «Un millón en cuatro meses» | NVIDIA ha contado en su historia corporativa que la RIVA 128, lanzada en 1997, vendió alrededor de un millón de unidades en sus primeros cuatro meses, lo que permitió a la empresa recuperarse tras el fracaso comercial del NV1. | Historia corporativa de NVIDIA y entrevistas de Jensen Huang.
% Los primeros chips de NVIDIA | 2025 | Historia corporativa de NVIDIA
| Chip | Año | Resultado |
| NV1 | 1995 | Fracaso comercial (parches cuadráticos) |
| RIVA 128 | 1997 | Éxito: salvó a la empresa |
| RIVA TNT | 1998 | Compite con 3dfx Voodoo2 |
| RIVA TNT2 | 1999 | Consolida a NVIDIA |
| GeForce 256 | 1999 | «La primera GPU» |
~ «NVIDIA tuvo éxito desde su primer producto.» Su primer chip fracasó y casi quiebra.
~ «La mejor tecnología siempre gana.» El NV1 tenía ideas interesantes, pero no seguía el estándar.
~ «Simular un chip es una pérdida de tiempo.» Evita fabricar versiones defectuosas que cuestan millones.
* Imagina que diriges una empresa cuyo primer producto fracasó. Escribe tres decisiones que tomarías, inspirándote en NVIDIA en 1996. | Ejemplos: concentrarse en un solo producto compatible con el estándar (Direct3D); reducir costos y equipo para ganar tiempo; ser honesto con los socios y negociar ingresos puente (como con Sega); invertir en herramientas de simulación para lanzar más rápido y sin errores.
Q: ¿Por qué fracasó el NV1? | Porque era muy caro | *Porque usaba parches cuadráticos y la industria eligió triángulos con Direct3D | Porque no tenía memoria | Porque lo fabricó Intel | No era compatible con la mayoría de los juegos nuevos.
Q: ¿Qué chip salvó a NVIDIA en 1997? | NV1 | *RIVA 128 | GeForce 256 | Tegra | La RIVA 128 vendió alrededor de un millón de unidades en cuatro meses.
VF: Sega pagó a NVIDIA unos 5 millones de dólares aunque decidió no usar su chip. | V | Ese dinero ayudó a NVIDIA a sobrevivir.
Q: ¿Qué práctica adoptó NVIDIA para acelerar sus lanzamientos? | Fabricar sus propios chips | *Simular el chip completo antes de fabricarlo | No probar los chips | Usar solo 2D | La simulación evitaba costosas correcciones.
O: Ordena los chips de NVIDIA del más antiguo al más reciente. | NV1 ; RIVA 128 ; RIVA TNT ; GeForce 256 | 1995, 1997, 1998 y 1999.
= El NV1 (1995) fracasó por no seguir el estándar de triángulos.
= Sega pagó su contrato y NVIDIA sobrevivió con menos personal.
= La RIVA 128 (1997) fue un éxito y salvó a la empresa.
= NVIDIA adoptó ciclos rápidos y la simulación previa del chip.
= Lección clave: compatibilidad, velocidad y honestidad con los socios.
& NV1, RIVA 128, Direct3D, OpenGL, simulación, Sega
`],
["4.3", "Salida a bolsa (1999), Xbox original y GeForce", 40, false, `
? ¿Qué significa que una empresa «salga a bolsa» y por qué querría hacerlo?
> Explicar qué es una oferta pública inicial (OPI) y qué logró NVIDIA con la suya.
> Describir la importancia del contrato de la Xbox y de la marca GeForce.
> Narrar cómo NVIDIA se convirtió en líder de los gráficos para PC a principios de los 2000.
## La salida a bolsa
El **22 de enero de 1999**, NVIDIA hizo su **oferta pública inicial** (OPI, o IPO en inglés) en la bolsa NASDAQ, con el símbolo **NVDA**. Vendió acciones al público a 12 dólares cada una y obtuvo unos 42 millones de dólares para la empresa. Salir a bolsa sirve para conseguir dinero para crecer, dar liquidez a los primeros inversionistas y empleados (que pueden vender sus acciones) y ganar prestigio con clientes y socios. A cambio, la empresa debe publicar sus resultados cada trimestre y rendir cuentas a miles de accionistas.
Si alguien hubiera comprado una acción en 1999 y la hubiera conservado, con todas las divisiones de acciones (*splits*) posteriores, hoy tendría cientos de acciones. Pero en el camino habría sufrido caídas de más del 80 % (como en 2002 y 2008): la bolsa no es una línea recta (lección 25.6).
## GeForce: una marca para jugadores
Ese mismo año llegó la **GeForce 256** (lección 3.3). NVIDIA organizó un concurso para nombrar su nueva línea de productos, y el ganador fue **GeForce** (de *Geometry Force*). La marca se volvió sinónimo de tarjeta gráfica para juegos y sigue viva más de 25 años después. NVIDIA también creó **Quadro** (1999–2000) para profesionales, aprovechando los mismos chips con drivers certificados.
## El contrato de la Xbox
En marzo de 2000, **Microsoft** eligió a NVIDIA para diseñar la GPU de su primera consola, la **Xbox**, lanzada en noviembre de 2001. NVIDIA diseñó el chip gráfico **NV2A** (derivado de la GeForce 3) y el procesador de comunicaciones y sonido. El contrato le dio a NVIDIA ingresos importantes y prestigio, y le enseñó a trabajar en chips a la medida. La relación tuvo tensiones: hubo un desacuerdo por los precios de los chips que terminó en arbitraje en 2002–2003. Para la Xbox 360, Microsoft eligió a ATI.
## El crecimiento a principios de los 2000
- En 2000, NVIDIA compró los activos de **3dfx**.
- En 2001 entró al índice bursátil **S&P 500**, que agrupa a las 500 mayores empresas de EE. UU. que cotizan en bolsa.
- Llegó a vender más de mil millones de dólares al año por primera vez en su año fiscal 2001.
- Se expandió a chipsets para placas base (**nForce**, 2001) y a gráficos para laptops.
## Problemas en el camino
No todo fue éxito: la **GeForce FX** (2003) perdió frente a ATI (lección 3.4), y en 2008 NVIDIA tuvo que registrar un cargo de unos 200 millones de dólares por chips gráficos de laptops con fallas de materiales que se dañaban con el calor. La empresa aprendió a revisar más los materiales de encapsulado y la confiabilidad a largo plazo.
! Oferta pública inicial (OPI) | Primera vez que una empresa vende sus acciones al público en una bolsa de valores. Le da dinero para crecer y liquidez a sus inversionistas, a cambio de transparencia y obligaciones de informar.
@ En nuestra historia, la empresa de la «RTX Ejemplo» ya cotiza en bolsa: cada trimestre debe explicar a sus accionistas cuántas tarjetas vendió y cuánto ganó. Por eso su lanzamiento se planea con mucho cuidado.
# La OPI de NVIDIA | NVIDIA salió a bolsa en el NASDAQ el 22 de enero de 1999 a 12 dólares por acción, con 3,5 millones de acciones ofrecidas. Desde entonces ha dividido sus acciones varias veces, por ejemplo 4 por 1 en 2021 y 10 por 1 en junio de 2024. | Prospecto de la OPI de NVIDIA (1999) y comunicados de 2021 y 2024.
% Hitos de 1999 a 2008 | 2025 | Comunicados e informes anuales de NVIDIA
| Año | Hito |
| 1999 | Salida a bolsa y GeForce 256 |
| 2000 | Contrato de la Xbox; compra de activos de 3dfx |
| 2001 | Entra al S&P 500; lanza nForce y GeForce 3 |
| 2006 | GeForce 8800 y CUDA |
| 2008 | Cargo por chips de laptops defectuosos |
~ «Salir a bolsa significa que la empresa recibe dinero cada vez que se compran sus acciones.» Solo recibe dinero cuando emite acciones nuevas (como en la OPI); después, las acciones se intercambian entre inversionistas.
~ «GeForce es el nombre del chip.» Es la marca de productos para juegos; cada chip tiene su nombre interno.
~ «NVIDIA siempre hizo las GPU de Xbox.» Solo la primera; las siguientes fueron de ATI y AMD.
* Si compraste 100 acciones en la OPI de 1999 a 12 dólares, ¿cuánto pagaste? Investiga cuántas divisiones de acciones ha tenido NVIDIA desde entonces y calcula cuántas acciones tendrías hoy. | Pagaste 100 × 12 = 1.200 dólares. Divisiones: 2 por 1 (2000), 2 por 1 (2001), 2 por 1 (2006), 3 por 2 (2007), 4 por 1 (2021) y 10 por 1 (2024). Multiplica: 100 × 2 × 2 × 2 × 1,5 × 4 × 10 = 48.000 acciones.
Q: ¿Qué es una OPI? | Un tipo de chip | *La primera venta de acciones de una empresa al público | Un préstamo bancario | Un impuesto | Es la salida a bolsa.
Q: ¿Con qué símbolo cotiza NVIDIA en el NASDAQ? | NVID | *NVDA | GEFO | NV | El símbolo es NVDA.
VF: NVIDIA diseñó la GPU de la primera Xbox de Microsoft. | V | El chip NV2A, derivado de la GeForce 3.
Q: ¿Qué marca creó NVIDIA para el mercado profesional? | GeForce | *Quadro | Radeon | Tegra | Quadro usaba chips similares con drivers certificados.
N: Si compraste 100 acciones a 12 dólares en la OPI, ¿cuántos dólares pagaste? | 1200 | 0 | dólares | 100 × 12 = 1.200.
= NVIDIA salió a bolsa el 22 de enero de 1999 (NASDAQ: NVDA).
= GeForce (1999) se volvió la marca para jugadores; Quadro, para profesionales.
= Diseñó la GPU de la primera Xbox (2001).
= Entró al S&P 500 en 2001 y superó los mil millones de dólares de ventas.
= Tuvo tropiezos: GeForce FX y chips de laptops defectuosos en 2008.
& OPI, acción, split, NASDAQ, S&P 500, GeForce, Quadro, Xbox
`],
["4.4", "2006: CUDA, la apuesta que nadie entendía", 45, true, `
? ¿Por qué una empresa de videojuegos gastaría miles de millones en algo que sus clientes gamers no pedían?
> Explicar qué es CUDA y qué problema resolvía.
> Analizar por qué la apuesta parecía arriesgada en su momento.
> Relacionar CUDA con la posición actual de NVIDIA en la IA.
## Qué es CUDA
**CUDA** (*Compute Unified Device Architecture*) es una plataforma que NVIDIA presentó en noviembre de 2006, junto con la GeForce 8800 (chip G80), y lanzó públicamente en 2007. Permite **programar la GPU para cualquier cálculo** usando una versión extendida del lenguaje C (después también C++, Fortran y Python), sin tener que disfrazar los datos como texturas.
Con CUDA, un programador escribe una función llamada **kernel** que se ejecuta en miles de **hilos** a la vez, cada uno trabajando sobre una parte de los datos (lección 21.2). CUDA incluye el compilador, herramientas para encontrar errores, medidores de rendimiento y, con los años, cientos de **bibliotecas** ya optimizadas: álgebra lineal (cuBLAS), transformadas de Fourier (cuFFT), redes neuronales (cuDNN) y muchas más.
## Una decisión costosa
Para que CUDA funcionara, NVIDIA cambió el diseño de **todas** sus GPU, incluidas las GeForce para juegos: añadió memoria compartida, capacidades de cálculo con números enteros y de doble precisión, y circuitos de control que los juegos no necesitaban. Eso hacía los chips más grandes y caros, sin que los gamers pagaran más por ello.
Además, NVIDIA tuvo que invertir en compiladores, documentación, cursos en universidades, conferencias (la **GTC**, *GPU Technology Conference*, desde 2009) y en apoyar a científicos uno por uno. Durante años los inversionistas preguntaban para qué servía tanto gasto, y el precio de la acción sufrió tras la crisis de 2008. Jensen Huang insistía en que la computación acelerada sería el futuro.
## La estrategia: estar en todas partes
Una decisión clave fue que CUDA funcionara en **todas** las GPU de NVIDIA, desde la tarjeta barata de un estudiante hasta los servidores. Así, cualquier persona con una GeForce podía aprender a programar GPU en su casa. Millones de GPU compatibles crearon una base enorme de usuarios y desarrolladores. A esto se le llama **efecto de red**: cuanta más gente usa una plataforma, más valiosa se vuelve para todos.
## La recompensa
Al principio CUDA se usó en ciencia: física, química, imágenes médicas, finanzas y exploración petrolera. En 2008 llegaron las primeras supercomputadoras con GPU de NVIDIA. En 2012, AlexNet se entrenó con CUDA (lección 4.5) y el aprendizaje profundo despegó. Cuando la IA explotó, todas las herramientas importantes ya funcionaban mejor en CUDA. Las alternativas (OpenCL, ROCm, oneAPI) existen, pero recuperar casi 20 años de ventaja en software es muy difícil. Muchos analistas consideran a CUDA el **«foso»** (*moat*) más importante de NVIDIA: una barrera que protege su negocio de los competidores (lección 25.2).
! CUDA | Plataforma de NVIDIA (2006–2007) para programar sus GPU en lenguajes como C, C++ y Python, con compiladores, herramientas y bibliotecas. Convirtió a la GPU en un procesador de uso general y es la base del dominio de NVIDIA en IA.
@ La «RTX Ejemplo» será compatible con CUDA, como todas las GPU de NVIDIA desde 2006. Un estudiante que la compre para jugar podrá usarla también para aprender a programar IA.
# Los primeros años de CUDA | NVIDIA anunció CUDA el 8 de noviembre de 2006 con la GeForce 8800 y publicó el primer kit de desarrollo en 2007. En 2009 organizó la primera GPU Technology Conference (GTC). En 2025, NVIDIA informó que su ecosistema superaba los 5 millones de desarrolladores. | Comunicados de NVIDIA (2006, 2009) y presentaciones de GTC 2025.
% Bibliotecas de CUDA y su uso | 2025 | Documentación de NVIDIA
| Biblioteca | Para qué sirve |
| cuBLAS | Álgebra lineal (multiplicar matrices) |
| cuFFT | Transformadas de Fourier (señales, imágenes) |
| cuDNN | Redes neuronales profundas |
| TensorRT | Inferencia de IA optimizada |
| NCCL | Comunicación entre muchas GPU |
~ «CUDA es un tipo de núcleo.» CUDA es la plataforma de programación; los «núcleos CUDA» son las unidades de cálculo que se programan con ella.
~ «CUDA fue un éxito inmediato.» Tardó años en dar frutos y los inversionistas dudaban.
~ «CUDA funciona en cualquier GPU.» Funciona solo en GPU de NVIDIA.
^ ¿Es CUDA un monopolio que daña a la industria? | Sí: ata a los clientes a NVIDIA y dificulta que otros compitan. ; No: es el resultado de casi 20 años de inversión y cualquiera puede crear alternativas abiertas. ; Intermedia: es una ventaja legítima, pero los reguladores y los clientes buscan opciones para no depender de un solo proveedor.
* Explica a alguien que no sabe de tecnología qué es un «efecto de red» usando un ejemplo distinto de CUDA, y luego aplícalo a CUDA. | Ejemplo: una aplicación de mensajería es más útil cuantos más amigos la usan, así que cada nuevo usuario atrae a más. Con CUDA: más estudiantes y científicos aprenden CUDA → más programas y bibliotecas para CUDA → más empresas compran GPU de NVIDIA → NVIDIA invierte más en CUDA → más gente lo aprende.
Q: ¿Qué es CUDA? | Un tipo de memoria | *Una plataforma para programar GPU de NVIDIA para cualquier cálculo | Un videojuego | Una fábrica de chips | Incluye compiladores, herramientas y bibliotecas.
Q: ¿Por qué la apuesta por CUDA parecía arriesgada? | Porque era gratis | *Porque hacía los chips más grandes y caros sin que los gamers pagaran más | Porque era ilegal | Porque solo funcionaba en Mac | Era un gasto enorme sin beneficio inmediato.
VF: CUDA funciona en las GPU de NVIDIA, de AMD y de Intel. | F | Solo en GPU de NVIDIA.
Q: ¿Qué es un «efecto de red»? | Un problema de internet | *Cuanta más gente usa una plataforma, más valiosa se vuelve | Un tipo de cable | Una red neuronal | Más usuarios atraen más programas y más usuarios.
Q: ¿Qué biblioteca de CUDA se usa para redes neuronales profundas? | cuFFT | *cuDNN | NVENC | DirectX | cuDNN acelera las redes neuronales.
= CUDA (2006–2007) permitió programar la GPU para cualquier cálculo.
= NVIDIA lo puso en todas sus GPU, aunque encarecía los chips.
= Durante años parecía un gasto sin retorno.
= Creó un efecto de red con millones de desarrolladores.
= Hoy es el principal foso competitivo de NVIDIA en IA.
& CUDA, kernel, hilo, biblioteca, efecto de red, foso competitivo, GTC, cuDNN
`],
["4.5", "2012: AlexNet y el despertar del aprendizaje profundo", 40, true, `
? ¿Cómo pueden dos tarjetas de videojuegos cambiar la historia de la inteligencia artificial?
> Explicar qué fue AlexNet y por qué sorprendió.
> Relacionar el aprendizaje profundo con las GPU.
> Describir cómo reaccionó NVIDIA ante esta oportunidad.
## El concurso ImageNet
**ImageNet** es una base de datos con millones de imágenes etiquetadas, creada por un equipo de la investigadora **Fei-Fei Li** (Universidad de Princeton y luego Stanford). Desde 2010 se organizaba un concurso: los programas debían clasificar imágenes en 1.000 categorías (perros, autos, frutas…). Los mejores sistemas, basados en técnicas tradicionales, se equivocaban en alrededor del 26 % de los casos (contando como acierto si la respuesta correcta estaba entre sus cinco primeras opciones).
## AlexNet
En 2012, **Alex Krizhevsky**, **Ilya Sutskever** y su profesor **Geoffrey Hinton**, de la Universidad de Toronto, presentaron **AlexNet**, una **red neuronal convolucional profunda** con unos 60 millones de parámetros. Bajó el error a cerca del **15 %**: una mejora enorme. La clave técnica fue entrenarla con **dos GPU GeForce GTX 580** de NVIDIA (3 GB de memoria cada una), programadas con CUDA, durante unos cinco o seis días. En CPU, ese entrenamiento habría tardado mucho más.
Las ideas de las redes neuronales existían desde décadas antes, pero faltaban dos cosas: **muchos datos** (ImageNet) y **mucho cálculo barato** (las GPU). AlexNet juntó ambas y demostró que funcionaban.
## El despertar
Después de 2012, casi todos los equipos de visión por computadora pasaron a usar redes profundas en GPU. Google compró la empresa de Hinton y sus alumnos en 2013. En pocos años, el aprendizaje profundo mejoró el reconocimiento de voz, la traducción automática, los sistemas de recomendación y, después, la generación de texto e imágenes. En 2018, Hinton, Yoshua Bengio y Yann LeCun recibieron el Premio Turing, y en 2024 Hinton compartió el **Premio Nobel de Física** con John Hopfield por sus aportes a las redes neuronales.
## La reacción de NVIDIA
Jensen Huang ha contado que, al ver lo que ocurría, NVIDIA decidió reorientar la empresa hacia la IA. Algunos pasos:
- **cuDNN** (2014): biblioteca de CUDA para redes neuronales.
- **Pascal** (2016) con la GPU **P100** para centros de datos, memoria HBM2 y NVLink.
- **DGX-1** (2016): una «supercomputadora en una caja» con 8 GPU para IA. Huang entregó personalmente la primera unidad a OpenAI en agosto de 2016.
- **Volta** (2017) con **Tensor Cores**, unidades dedicadas a multiplicar matrices.
Esa década de preparación es la razón por la que NVIDIA estaba lista cuando, en 2022–2023, la IA generativa disparó la demanda.
! Aprendizaje profundo | Rama de la IA que usa redes neuronales con muchas capas, entrenadas con enormes cantidades de datos. Despegó en 2012 con AlexNet gracias a la combinación de grandes bases de datos y el cálculo paralelo de las GPU.
@ La empresa de la «RTX Ejemplo» sabe que muchos estudiantes de IA empezarán con una GeForce, como Krizhevsky en 2012. Por eso asegura que su tarjeta tenga suficiente VRAM para experimentos de aprendizaje profundo.
# La primera DGX-1 | En agosto de 2016, Jensen Huang entregó personalmente la primera supercomputadora DGX-1 de NVIDIA a OpenAI en San Francisco, con una dedicatoria escrita en el equipo. La DGX-1 tenía 8 GPU Tesla P100 y NVIDIA anunciaba un precio de 129.000 dólares. | Blog de NVIDIA, agosto de 2016.
% El salto de ImageNet | 2025 | Russakovsky y otros, «ImageNet Large Scale Visual Recognition Challenge» (2015); Krizhevsky y otros (2012)
| Año | Mejor sistema | Error (5 primeras opciones) |
| 2011 | Métodos tradicionales | alrededor de 26 % |
| 2012 | AlexNet (GPU) | alrededor de 15 % |
| 2015 | ResNet (Microsoft) | alrededor de 3,6 % |
~ «AlexNet inventó las redes neuronales.» Las redes existían desde los años cincuenta y ochenta; AlexNet demostró su poder con datos y GPU.
~ «La IA moderna nació en 2022 con ChatGPT.» ChatGPT fue la cara visible de una década de avances desde 2012.
~ «Se necesitaban supercomputadoras para AlexNet.» Bastaron dos GPU de videojuegos.
* Explica por qué fueron necesarias tres cosas para el despegue de la IA en 2012: algoritmos, datos y cálculo. ¿Qué pasaba si faltaba una? | Algoritmos (redes neuronales, retropropagación): sin ellos no hay qué entrenar. Datos (ImageNet): sin ejemplos, la red no aprende. Cálculo (GPU con CUDA): sin él, entrenar tardaría meses o años. Las tres existían por separado, pero solo juntas produjeron el salto.
Q: ¿Con qué hardware se entrenó AlexNet en 2012? | Una supercomputadora de IBM | *Dos GPU GeForce GTX 580 | Una TPU de Google | Un celular | Se entrenó en dos tarjetas de videojuegos con CUDA.
Q: ¿Quién lideró el equipo que creó la base de datos ImageNet? | Geoffrey Hinton | *Fei-Fei Li | Jensen Huang | Lisa Su | Fei-Fei Li impulsó ImageNet.
VF: En 2024 Geoffrey Hinton recibió el Premio Nobel de Física, compartido con John Hopfield. | V | Por sus aportes a las redes neuronales.
Q: ¿Qué era la DGX-1 de 2016? | Un videojuego | *Una «supercomputadora en una caja» con 8 GPU para IA | Una tarjeta GeForce | Un celular | La primera unidad se entregó a OpenAI.
Q: ¿En qué arquitectura aparecieron por primera vez los Tensor Cores? | Pascal | *Volta | Maxwell | Kepler | Volta (2017) trajo los Tensor Cores con la V100.
= ImageNet era un concurso de clasificación de imágenes.
= AlexNet (2012) redujo el error de 26 % a 15 % entrenada en dos GPU GeForce.
= Datos, algoritmos y GPU juntos despertaron el aprendizaje profundo.
= NVIDIA se reorientó a la IA: cuDNN, DGX-1, Tensor Cores.
= Esa preparación la dejó lista para la explosión de 2022–2023.
& aprendizaje profundo, AlexNet, ImageNet, red neuronal convolucional, DGX, Tensor Core
`],
["4.6", "Las arquitecturas: de Tesla y Fermi a Hopper, Blackwell y Rubin", 50, true, `
? ¿Por qué cada nueva GPU de NVIDIA lleva el nombre de un científico?
> Ordenar las arquitecturas de NVIDIA desde 2006.
> Asociar cada arquitectura con su novedad principal.
> Explicar el ritmo de lanzamientos y la hoja de ruta anual actual.
## Qué es una arquitectura
Una **arquitectura** es el diseño base de una generación de GPU: cómo se organizan los núcleos, la memoria, las unidades especiales y las conexiones. De una misma arquitectura salen varios chips de distintos tamaños (para gama alta, media y baja) y productos para juegos, profesionales y centros de datos. Desde 2006, NVIDIA bautiza cada arquitectura con el nombre de un científico o científica.
## El recorrido
- **Tesla** (2006, Nikola Tesla): shaders unificados y CUDA (GeForce 8800). Ojo: «Tesla» también fue el nombre de la línea de GPU para centros de datos hasta 2020; no tiene relación con la empresa de autos.
- **Fermi** (2010, Enrico Fermi): mejor cómputo general, caché L1/L2 y memoria con corrección de errores (ECC) para ciencia.
- **Kepler** (2012, Johannes Kepler): mucho más eficiente; GPU K20 para supercomputadoras; codificador NVENC.
- **Maxwell** (2014, James Clerk Maxwell): gran salto de eficiencia por watt (GTX 970 y 980).
- **Pascal** (2016, Blaise Pascal): proceso de 16 nm, memoria HBM2 y NVLink en la P100; GTX 1080, muy popular entre gamers.
- **Volta** (2017, Alessandro Volta): **Tensor Cores** en la V100, para centros de datos.
- **Turing** (2018, Alan Turing): **RT Cores** y Tensor Cores llegan a GeForce: nace la marca **RTX** (RTX 2080) y DLSS.
- **Ampere** (2020, André-Marie Ampère): A100 para IA y RTX 30 para juegos (fabricadas por Samsung en 8 nm).
- **Hopper** (2022, Grace Hopper): H100, la GPU emblema del auge de la IA generativa; motor «Transformer» con FP8.
- **Ada Lovelace** (2022, Ada Lovelace): RTX 40 para juegos, con DLSS 3 y generación de fotogramas.
- **Blackwell** (anunciada en 2024, productos en 2024–2025, David Blackwell): B200 con **dos chips unidos** como si fueran uno, FP4 y sistemas GB200 NVL72; RTX 50 para juegos con DLSS 4. **Blackwell Ultra** (B300) llegó en 2025.
- **Rubin** (2026, Vera Rubin): nueva generación para centros de datos con memoria HBM4, acompañada de la CPU **Vera**. NVIDIA anunció después **Rubin Ultra** (2027) y **Feynman** (2028) en su hoja de ruta.
## De dos años a uno
Durante mucho tiempo, NVIDIA lanzaba una arquitectura nueva cada dos años aproximadamente. Desde 2024 anunció un **ritmo anual** para centros de datos: cada año un producto nuevo (Blackwell, Blackwell Ultra, Rubin, Rubin Ultra…). Esto presiona a los competidores, pero también a los clientes, que deben planear compras de miles de millones sabiendo que en 12 meses habrá algo mejor.
## Divergencia entre juegos y centros de datos
Desde Volta, NVIDIA empezó a separar más los chips de centros de datos de los de juegos. En algunas generaciones incluso tienen nombres distintos (Hopper para centros de datos y Ada Lovelace para juegos, ambos de 2022). Los de centros de datos priorizan Tensor Cores, memoria HBM y conexiones NVLink; los de juegos, RT Cores, unidades de textura, salidas de video y memoria GDDR, más barata.
! Arquitectura de GPU | Diseño base de una generación de GPU, del que salen varios chips y productos. NVIDIA las nombra en honor a científicos: Tesla, Fermi, Kepler, Maxwell, Pascal, Volta, Turing, Ampere, Hopper, Ada Lovelace, Blackwell, Rubin.
@ En nuestra historia, la «RTX Ejemplo» pertenece a una arquitectura ficticia que vendría después de Blackwell para juegos. Su chip EX104 hereda los RT Cores de Turing, los Tensor Cores de Volta y la generación de fotogramas de Ada.
# Blackwell en GTC 2024 | En marzo de 2024, en la conferencia GTC, NVIDIA presentó la arquitectura Blackwell: la GPU B200 une dos chips (cada uno del tamaño máximo que permite la litografía) con una conexión de 10 TB/s para que funcionen como una sola GPU, con 208 mil millones de transistores en total. | Comunicado de NVIDIA, 18 de marzo de 2024.
% Arquitecturas recientes | 2025 | Comunicados y documentos técnicos de NVIDIA
| Arquitectura | Año | Producto de juegos | Producto de centro de datos | Novedad principal |
| Volta | 2017 | (Titan V) | V100 | Tensor Cores |
| Turing | 2018 | RTX 2080 | T4 | RT Cores, RTX, DLSS |
| Ampere | 2020 | RTX 3080 | A100 | Tensor Cores de 3.ª generación |
| Hopper | 2022 | — | H100 | Motor Transformer, FP8 |
| Ada Lovelace | 2022 | RTX 4090 | L40 | DLSS 3 |
| Blackwell | 2024–2025 | RTX 5090 | B200 | Dos chips en uno, FP4 |
| Rubin | 2026 | — | Vera Rubin | HBM4 |
~ «La arquitectura Tesla tiene que ver con los autos Tesla.» Ambos honran a Nikola Tesla, pero no tienen relación.
~ «Cada arquitectura es un solo chip.» De cada arquitectura salen varios chips y muchos productos.
~ «Las GPU de juegos y de centros de datos son iguales.» Desde Volta se diferencian cada vez más.
* Usa la página «Arquitecturas» del curso para hacer una línea de tiempo con las 12 arquitecturas y marca con colores cuáles introdujeron algo para gráficos, para cómputo científico o para IA. | Gráficos: Tesla (shaders unificados), Turing (RT Cores), Ada (DLSS 3). Cómputo científico: Fermi (ECC, cachés), Kepler, Pascal (HBM2, NVLink). IA: Volta (Tensor Cores), Ampere, Hopper (FP8, Transformer), Blackwell (FP4), Rubin. Algunas aportan a varias categorías.
O: Ordena estas arquitecturas de la más antigua a la más reciente. | Fermi ; Pascal ; Turing ; Hopper ; Blackwell | 2010, 2016, 2018, 2022 y 2024–2025.
Q: ¿Qué arquitectura introdujo los RT Cores y la marca RTX en GeForce? | Pascal | Volta | *Turing | Hopper | Turing (2018) con la RTX 2080.
Q: ¿Qué GPU fue el emblema del auge de la IA generativa en 2023? | GTX 1080 | *H100 | RTX 2080 | K20 | La H100 de arquitectura Hopper.
VF: Desde 2024 NVIDIA anunció un ritmo anual de productos para centros de datos. | V | Blackwell, Blackwell Ultra, Rubin, Rubin Ultra…
Q: ¿Qué novedad tiene la B200 de Blackwell? | Es la primera GPU | *Une dos chips grandes para que funcionen como una sola GPU | No tiene memoria | Usa solo FP64 | Tiene 208 mil millones de transistores en dos chips.
= Una arquitectura es el diseño base de una generación de GPU.
= NVIDIA nombra sus arquitecturas en honor a científicos.
= Volta trajo los Tensor Cores; Turing, los RT Cores; Hopper, el FP8; Blackwell, el FP4.
= Desde 2024 el ritmo de centros de datos es anual.
= Los chips de juegos y de centros de datos son cada vez más distintos.
& arquitectura, Hopper, Blackwell, Rubin, Turing, Volta, Ampere, NVLink, HBM, hoja de ruta
`],
["4.7", "Tropiezos: Tegra en celulares, el intento de comprar Arm (2020–2022)", 35, false, `
? ¿Qué puede aprender una empresa gigante de sus fracasos?
> Describir el intento de NVIDIA de entrar al mercado de celulares con Tegra.
> Explicar por qué fracasó la compra de Arm.
> Extraer lecciones de estos tropiezos.
## Tegra: el sueño de los celulares
A finales de los 2000, los teléfonos inteligentes despegaban. NVIDIA quiso entrar con **Tegra**, un sistema en un chip (SoC) con CPU Arm y GPU de NVIDIA. El **Tegra 2** (2011) fue de los primeros chips de doble núcleo en tabletas y teléfonos Android; el **Tegra 3** y el **Tegra 4** siguieron. En 2011 NVIDIA incluso compró la empresa británica de módems **Icera** por unos 367 millones de dólares, para poder ofrecer conectividad celular.
Pero el mercado de celulares lo dominaba **Qualcomm**, que integraba el módem 4G en el mismo chip, era más eficiente en energía y tenía relaciones con todos los fabricantes. Además, Apple y Samsung diseñaban sus propios chips. Hacia 2014–2015, NVIDIA abandonó los teléfonos y cerró Icera.
## Tegra encontró otro hogar
El esfuerzo no fue en vano. La experiencia en chips de bajo consumo se aprovechó en:
- la **Nintendo Switch** (2017), con el Tegra X1, una de las consolas más vendidas de la historia;
- los chips para autos (**DRIVE**) y robots (**Jetson**);
- la consola de transmisión Shield.
Lección: un fracaso en un mercado puede convertirse en tecnología valiosa para otro.
## El intento de comprar Arm
**Arm** es una empresa británica que diseña arquitecturas de procesadores y las **licencia** a otras empresas: Apple, Qualcomm, Samsung, Amazon y muchas más usan diseños o la arquitectura de Arm en sus chips. En septiembre de 2020, NVIDIA anunció que compraría Arm a su dueño, el grupo japonés **SoftBank**, por unos **40.000 millones de dólares** (en acciones y efectivo).
Muchos clientes de Arm, que también eran competidores de NVIDIA, se preocuparon: ¿seguiría Arm siendo neutral si su dueño era un rival? Los reguladores de varios países abrieron investigaciones:
- la Comisión Federal de Comercio de EE. UU. (FTC) demandó para bloquear la compra en diciembre de 2021;
- la autoridad de competencia del Reino Unido (CMA) y la Comisión Europea expresaron preocupaciones serias;
- China también debía aprobarla.
En **febrero de 2022** NVIDIA y SoftBank cancelaron el acuerdo. NVIDIA perdió un pago anticipado de 1.250 millones de dólares. Arm salió a bolsa en septiembre de 2023.
## Otros tropiezos
- **GeForce FX** (2003) frente a ATI.
- Chips de laptops defectuosos (2008).
- El **GeForce Partner Program** (2018), que pedía exclusividad de marca a los socios, fue criticado y NVIDIA lo canceló.
- Lanzamientos con problemas de existencias y reventa (2020–2021) y polémicas con los conectores de energía (2022).
! Neutralidad de una plataforma | Cuando una empresa vende tecnología a muchos competidores (como Arm), sus clientes necesitan confiar en que los trata a todos igual. Si la compra un rival, esa confianza se rompe; por eso los reguladores frenaron la compra de Arm por NVIDIA.
@ La empresa de la «RTX Ejemplo» quiere usar núcleos Arm en un futuro chip para laptops. Como no compró Arm, deberá pagar licencias, igual que sus competidores.
# La cancelación del acuerdo con Arm | El 8 de febrero de 2022, NVIDIA y SoftBank anunciaron que cancelaban la compra de Arm «por desafíos regulatorios significativos». NVIDIA registró un cargo de unos 1.360 millones de dólares, principalmente por el pago anticipado no reembolsable. | Comunicado de NVIDIA y SoftBank, 8 de febrero de 2022; informe trimestral de NVIDIA.
% Los tropiezos y lo que quedó | 2025 | Informes de NVIDIA y prensa especializada
| Tropiezo | Años | Qué quedó |
| NV1 | 1995 | Aprender a seguir el estándar |
| Tegra en celulares | 2010–2015 | Switch, DRIVE y Jetson |
| Compra de Arm | 2020–2022 | Mayor atención de los reguladores |
| GeForce Partner Program | 2018 | Cuidar la relación con los socios |
~ «NVIDIA nunca fracasa.» Ha tenido muchos tropiezos; su fortaleza es recuperarse y reutilizar lo aprendido.
~ «Arm fabrica chips.» Arm diseña y licencia; no fabrica.
~ «La compra de Arm se canceló porque NVIDIA no tenía dinero.» Se canceló por la oposición de reguladores y clientes.
* Haz una tabla con dos tropiezos de NVIDIA: qué pasó, por qué falló y qué aprovechó después. Añade un tropiezo de otra empresa tecnológica que conozcas. | Ejemplo: Tegra: competencia de Qualcomm y chips propios de Apple/Samsung; se aprovechó en Switch, autos y robots. Arm: oposición de reguladores; NVIDIA siguió usando Arm con licencia en su CPU Grace. Otra empresa: Google Glass (2013), Windows Phone (Microsoft), Fire Phone (Amazon).
Q: ¿Qué empresa dominaba el mercado de chips de celulares y frenó a Tegra? | Intel | *Qualcomm | ATI | 3dfx | Qualcomm integraba módem y era más eficiente.
Q: ¿Qué consola usa un chip Tegra X1? | PlayStation 4 | Xbox One | *Nintendo Switch | Wii | La Switch (2017) usa el Tegra X1.
VF: Arm fabrica sus propios chips en sus fábricas. | F | Arm diseña y licencia arquitecturas; otros fabrican.
Q: ¿Por qué se canceló la compra de Arm por NVIDIA? | Porque Arm quebró | *Por la oposición de reguladores y clientes que temían perder la neutralidad de Arm | Porque NVIDIA cambió de CEO | Porque Arm era muy barata | La FTC demandó y otros reguladores se opusieron.
N: NVIDIA ofreció unos 40.000 millones de dólares por Arm y perdió un pago anticipado de 1.250 millones. ¿Qué porcentaje del precio representaba ese pago? (redondea a un decimal) | 3,1 | 3 | % | 1.250 ÷ 40.000 × 100 ≈ 3,1 %.
= NVIDIA intentó entrar a celulares con Tegra y se retiró hacia 2014–2015.
= Tegra se reutilizó en la Nintendo Switch, autos y robots.
= En 2020 anunció la compra de Arm por unos 40.000 millones de dólares.
= Los reguladores y clientes se opusieron; se canceló en febrero de 2022.
= De los tropiezos, NVIDIA rescató tecnología y aprendizajes.
& Tegra, Arm, SoC, licencia, regulador, Qualcomm, SoftBank
`],
["4.8", "De empresa de videojuegos a gigante de la IA (2023–2026)", 40, true, `
? ¿Cómo pasa una empresa de vender tarjetas para juegos a valer más que países enteros en la bolsa?
> Describir el crecimiento de NVIDIA entre 2023 y 2026.
> Explicar qué productos y clientes impulsaron ese crecimiento.
> Reconocer los riesgos y preguntas abiertas sobre su futuro.
## La ola de la IA generativa
Tras el lanzamiento de ChatGPT (noviembre de 2022), las grandes empresas tecnológicas y muchas *startups* empezaron una carrera por entrenar y ofrecer modelos de IA. Para eso necesitaban **GPU para centros de datos**, sobre todo la **H100**, y NVIDIA era prácticamente la única que podía entregarlas en volumen con todo el software necesario. La demanda superó por mucho la oferta: los clientes esperaban meses y las GPU se repartían como un recurso escaso.
## Los números
- **Año fiscal 2023** (terminó en enero de 2023): ingresos de 26.974 millones de dólares, casi igual que el año anterior, afectados por la caída de los videojuegos tras la minería.
- **Año fiscal 2024** (terminó en enero de 2024): 60.922 millones, más del doble.
- **Año fiscal 2025** (terminó en enero de 2025): 130.497 millones, otra vez más del doble. El segmento Data Center aportó 115.186 millones, cerca del 88 %.
- **Año fiscal 2026** (terminó en enero de 2026): NVIDIA volvió a crecer con fuerza, impulsada por Blackwell, y superó los 200 mil millones de dólares de ingresos (cifra aproximada; consulta el informe 10-K del año fiscal 2026 para el dato exacto).
## En la bolsa
El valor total de las acciones de NVIDIA (su **capitalización de mercado**) superó el billón de dólares en mayo de 2023, los 3 billones en junio de 2024 (cuando por momentos fue la empresa más valiosa del mundo), los 4 billones en julio de 2025 —la primera empresa en lograrlo— y los 5 billones a finales de octubre de 2025. En noviembre de 2024 entró al índice **Dow Jones Industrial Average**, reemplazando a Intel, un símbolo del cambio de era. (Estas cifras cambian todos los días; son aproximadas.)
## Más que chips: sistemas y fábricas de IA
NVIDIA dejó de vender solo chips: ahora vende **sistemas completos** como el **GB200 NVL72**, un rack con 72 GPU Blackwell y 36 CPU Grace conectados por NVLink, con redes de alta velocidad (InfiniBand y Spectrum-X, gracias a la compra de **Mellanox** en 2020) y software (NVIDIA AI Enterprise). Jensen Huang llama a los centros de datos para IA **«fábricas de IA»**: lugares que convierten electricidad y datos en «tokens» de inteligencia artificial (lección 26.1).
## Las preguntas abiertas
- **Concentración de clientes:** unas pocas empresas gigantes (Microsoft, Meta, Amazon, Google, Oracle y otras) compran una gran parte de las GPU.
- **Competencia:** AMD crece en IA y los gigantes de la nube diseñan chips propios.
- **Geopolítica:** EE. UU. restringe las ventas de chips avanzados a China (lección 14.2).
- **Energía:** los nuevos centros de datos necesitan cantidades enormes de electricidad (lección 26.3).
- **¿Burbuja?** Algunos analistas temen que la inversión en IA supere a los ingresos reales que generará; otros creen que es solo el inicio (lección 26.5).
! Capitalización de mercado | Valor total de una empresa en la bolsa: precio de la acción × número de acciones. No es dinero que la empresa tenga en el banco, sino lo que los inversionistas están dispuestos a pagar por ella en un momento dado.
@ La «RTX Ejemplo» se lanza en un mundo donde la IA ocupa casi toda la capacidad avanzada de TSMC. Para NVIDIA (en nuestra historia), cada oblea dedicada a tarjetas para juegos es una oblea que no se usa para chips de IA, que dejan mucho más dinero. Esa tensión es real y la estudiaremos en el Nivel 6.
# Del billón a los cinco billones | La capitalización de NVIDIA superó 1 billón de dólares el 30 de mayo de 2023, 3 billones en junio de 2024, 4 billones el 9 de julio de 2025 (primera empresa en la historia en lograrlo) y 5 billones el 29 de octubre de 2025, según los precios de cierre de la bolsa. Los valores cambian a diario. | Datos de mercado del NASDAQ; cobertura de prensa financiera (2023–2025).
% Ingresos totales de NVIDIA por año fiscal | 2025 | NVIDIA, informes anuales 10-K (el año fiscal termina a finales de enero)
| Año fiscal | Ingresos (millones de USD) | Crecimiento |
| 2022 | 26.914 | +61 % |
| 2023 | 26.974 | 0 % |
| 2024 | 60.922 | +126 % |
| 2025 | 130.497 | +114 % |
~ «La capitalización es el dinero que tiene NVIDIA.» Es el valor de mercado de sus acciones, no su caja.
~ «NVIDIA ya no vende tarjetas para juegos.» Sigue vendiéndolas; solo que pesan mucho menos en sus ingresos.
~ «El crecimiento de NVIDIA está garantizado.» Depende de la demanda de IA, la competencia, la geopolítica y la energía.
^ ¿Es sostenible el crecimiento de NVIDIA? | Sí: la IA apenas empieza y cada empresa del mundo la adoptará. ; No del todo: los clientes diseñarán chips propios y la inversión podría frenarse si la IA no genera suficientes ganancias. ; Depende: el crecimiento podría moderarse, pero NVIDIA mantendría una posición fuerte por su software y su escala.
* Calcula el crecimiento porcentual de los ingresos de NVIDIA entre el año fiscal 2023 (26.974 millones) y el 2025 (130.497 millones). Luego escribe dos razones de ese crecimiento y dos riesgos. | (130.497 − 26.974) ÷ 26.974 × 100 ≈ 384 %. Razones: demanda de GPU H100 y Blackwell para IA generativa; venta de sistemas completos con redes y software. Riesgos: concentración en pocos clientes; competencia de chips propios y AMD; restricciones a China; límites de energía.
Q: ¿Qué GPU fue la más buscada tras el lanzamiento de ChatGPT? | GTX 1080 | *H100 | RTX 4090 | K80 | La H100 se volvió el recurso escaso de la IA.
N: Los ingresos del año fiscal 2025 fueron de 130.497 millones de dólares y los de Data Center de 115.186 millones. ¿Qué porcentaje representa Data Center? (redondea a un entero) | 88 | 2 | % | 115.186 ÷ 130.497 × 100 ≈ 88 %.
VF: La capitalización de mercado es el dinero que la empresa tiene en el banco. | F | Es el valor total de sus acciones en la bolsa.
Q: ¿A qué empresa reemplazó NVIDIA en el índice Dow Jones en noviembre de 2024? | Apple | *Intel | Microsoft | AMD | Fue un símbolo del cambio de era.
Q: ¿Qué es el GB200 NVL72? | Una tarjeta para juegos | *Un rack con 72 GPU Blackwell y 36 CPU Grace conectadas | Un celular | Una fábrica | NVIDIA vende sistemas completos.
= ChatGPT (2022) disparó la demanda de GPU para centros de datos.
= Los ingresos pasaron de 27 mil millones (AF 2023) a 130 mil millones (AF 2025).
= NVIDIA superó los 4 billones de dólares de capitalización en 2025.
= Ahora vende sistemas completos, redes y software: «fábricas de IA».
= Riesgos: clientes concentrados, competencia, geopolítica, energía y posible burbuja.
& capitalización de mercado, año fiscal, H100, GB200 NVL72, fábrica de IA, Mellanox, hiperescalador
`]
  ],
  extra: ``
});
