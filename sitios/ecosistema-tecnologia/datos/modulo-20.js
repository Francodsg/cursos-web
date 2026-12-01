registrarModulo({
  id: 20, nivel: 5, quizMin: 25,
  titulo: "APIs gráficas y motores",
  desc: "Los programadores no le hablan a la GPU en su idioma secreto: usan APIs como OpenGL, DirectX, Vulkan y Metal, y casi siempre un motor como Unreal o Unity. Aquí conoces su historia, sus diferencias y qué son los shaders que corren en la GPU.",
  objetivos: ["Explicar qué es una API gráfica y por qué existe.", "Comparar OpenGL, DirectX, Vulkan y Metal.", "Describir qué hace un motor de juego y su modelo de negocio.", "Escribir y modificar un shader de píxeles sencillo."],
  actividad: { min: 45, titulo: "Editor de shaders con WebGL", herramienta: "shaders",
    texto: "Abre el «Editor de shaders» y prueba los cuatro ejemplos. Después modifica el código para lograr tres efectos: cambiar los colores del degradado, hacer más grande el anillo y cambiar la velocidad de las ondas. Anota qué línea cambiaste en cada caso.",
    pasos: ["Prueba los cuatro ejemplos.", "Degradado: cambia el 0.5 del azul por 1.0 y observa.", "Anillo: cambia el 0.3 por 0.4.", "Ondas: cambia los números que multiplican a t.", "Explica por qué el programa se ejecuta una vez por cada píxel."],
    solucion: "En el degradado, el canal azul pasa a variar entre más valores; en el anillo, el radio aumenta de 0,3 a 0,4 del alto de la pantalla; en las ondas, multiplicar t por números mayores acelera la animación. El shader se ejecuta una vez por cada píxel porque la GPU calcula el color de todos los píxeles en paralelo con el mismo programa, cada uno con su propia posición (gl_FragCoord). Si el navegador no tiene WebGL, la herramienta lo indica y se puede leer el código." },
  lecciones: [
["20.1", "Qué es una API gráfica", 35, true, `
? ¿Cómo puede un mismo juego funcionar en tarjetas de NVIDIA, AMD e Intel sin escribir un programa distinto para cada una?
> Definir qué es una API y en particular una API gráfica.
> Explicar qué problema resuelven las APIs.
> Reconocer las APIs gráficas principales y dónde se usan.
## Un idioma común
Una **API** (*interfaz de programación de aplicaciones*) es un conjunto de funciones y reglas con las que un programa le pide cosas a otro sistema, sin necesidad de saber cómo funciona por dentro. Es como el menú de un restaurante: tú pides «un platillo» con un nombre estándar, y la cocina (que puede ser distinta en cada restaurante) sabe cómo prepararlo.
Una **API gráfica** define funciones como «crear una textura», «cargar este shader», «dibujar estos triángulos» o «trazar estos rayos». Cada fabricante de GPU escribe su **controlador** para que entienda esa API y la traduzca a su chip (lección 19.2). Así, el juego escribe una vez y funciona en muchas tarjetas.
## Qué define una API
- Cómo se crean y administran recursos: búferes, texturas, memoria.
- Cómo se escriben los **shaders** y en qué lenguaje.
- Cómo se envían los comandos a la GPU y se sincronizan.
- Qué funciones están disponibles: teselación, cómputo, trazado de rayos, mesh shaders.
- Cómo se presenta la imagen en pantalla.
## Las principales APIs
- **OpenGL** (1992): multiplataforma, administrada hoy por el consorcio Khronos; muy usada en el pasado, hoy en declive para juegos. Su versión para celulares, **OpenGL ES**, y su versión web, **WebGL**, siguen siendo comunes.
- **DirectX** (Microsoft, 1995): la API de Windows y Xbox. Su parte gráfica es **Direct3D**. La versión moderna es **DirectX 12**.
- **Vulkan** (Khronos, 2016): moderna, de bajo nivel y multiplataforma (Windows, Linux, Android, Nintendo Switch).
- **Metal** (Apple, 2014): la API de iPhone, iPad y Mac.
- **WebGPU** (2023 en navegadores): la nueva API gráfica para la web.
- Las consolas PlayStation usan APIs propias de Sony (GNM y GNMX).
## APIs de cómputo
Además de gráficos, existen APIs para cálculo general: **CUDA** (NVIDIA), **OpenCL** (Khronos), **ROCm/HIP** (AMD), **oneAPI/SYCL** (Intel) y las partes de cómputo de DirectX, Vulkan y Metal. Las veremos en el Módulo 21.
## Estándares y poder
Quien controla una API tiene **poder** en el ecosistema. Microsoft, con DirectX, influyó durante décadas en qué funciones debían tener las GPU para PC; Apple, con Metal, controla cómo se programan sus dispositivos; NVIDIA, con CUDA, el cómputo de IA. Los estándares abiertos (OpenGL, Vulkan, OpenCL, WebGPU) buscan que ninguna empresa controle todo.
! API gráfica | Conjunto estándar de funciones con las que un programa pide a la GPU crear recursos, ejecutar shaders y dibujar. Cada fabricante implementa la API en su controlador, así que el mismo programa funciona en distintas tarjetas. Las principales: DirectX, Vulkan, OpenGL, Metal y WebGPU.
@ Un juego que funciona en la «RTX Ejemplo» usa DirectX 12 en Windows. El mismo juego, en la Steam Deck, funciona con Vulkan gracias a Proton. La API cambia; el juego, casi no.
# DirectX y Windows 95 | Microsoft presentó DirectX en 1995 para que los videojuegos pudieran acceder al hardware desde Windows 95, en lugar de usar el antiguo sistema MS-DOS. Su componente gráfico, Direct3D, llegó en 1996 y se convirtió en el estándar de los juegos para PC. | Historia de DirectX, Microsoft.
% APIs gráficas principales | 2025 | Microsoft, Khronos Group, Apple, W3C
| API | Responsable | Plataformas | Año |
| OpenGL | Khronos (antes SGI) | Multiplataforma | 1992 |
| DirectX / Direct3D | Microsoft | Windows, Xbox | 1995 |
| Metal | Apple | iPhone, iPad, Mac | 2014 |
| Vulkan | Khronos | Windows, Linux, Android, Switch | 2016 |
| WebGPU | W3C (navegadores) | Web | 2023 |
~ «Cada juego se escribe para cada tarjeta.» Se escribe para una API; los controladores hacen el resto.
~ «DirectX es una tarjeta gráfica.» Es una API de Microsoft.
~ «Las APIs solo sirven para juegos.» También para diseño, video, web y cómputo.
* Explica con tu propia analogía (distinta del restaurante) qué es una API, y relaciónala con DirectX y los drivers de NVIDIA. | Ejemplo: un enchufe estándar. Cualquier aparato con el enchufe correcto funciona en cualquier pared, sin saber cómo llega la electricidad. DirectX es el «enchufe» estándar; el juego es el aparato; el driver de NVIDIA, la instalación eléctrica que adapta todo a esa tarjeta concreta.
Q: ¿Qué es una API gráfica? | Una tarjeta | *Un conjunto estándar de funciones para pedir a la GPU que dibuje y calcule | Un monitor | Un tipo de memoria | Cada controlador la implementa.
Q: ¿Qué API usan iPhone y Mac? | DirectX | *Metal | Vulkan | CUDA | Apple la creó en 2014.
VF: Vulkan es una API multiplataforma administrada por el consorcio Khronos. | V | Funciona en Windows, Linux, Android y Switch.
Q: ¿Qué es WebGL? | Un juego | *Una versión de OpenGL para la web | Un navegador | Un driver | La herramienta de shaders del curso la usa.
O: Ordena las APIs por año de aparición. | OpenGL ; DirectX ; Metal ; Vulkan ; WebGPU | 1992, 1995, 2014, 2016 y 2023.
= Una API es un idioma estándar entre programas y sistemas.
= Las APIs gráficas definen recursos, shaders, comandos y funciones.
= Principales: OpenGL, DirectX, Vulkan, Metal y WebGPU.
= Hay APIs de cómputo como CUDA, OpenCL, ROCm y oneAPI.
= Controlar una API da poder en el ecosistema.
& API, API gráfica, DirectX, Vulkan, OpenGL, Metal, WebGPU, Khronos
`],
["20.2", "OpenGL, la veterana", 40, false, `
? ¿Por qué una API de 1992 sigue apareciendo en computadoras, celulares y navegadores?
> Narrar el origen de OpenGL y su papel histórico.
> Explicar sus ventajas y limitaciones.
> Describir su herencia en OpenGL ES, WebGL y Vulkan.
## Nace de Silicon Graphics
En los años ochenta y noventa, **Silicon Graphics (SGI)** dominaba las estaciones de trabajo de gráficos 3D, usadas en cine, diseño e ingeniería (los dinosaurios de *Jurassic Park*, de 1993, se hicieron con equipos de SGI). SGI tenía una biblioteca propia, IRIS GL. En **1992** publicó una versión abierta: **OpenGL** (*Open Graphics Library*), administrada por un comité de empresas (el ARB). Desde 2006, la administra el consorcio **Khronos Group**.
## Por qué triunfó
- Era **multiplataforma**: funcionaba en estaciones de trabajo Unix, Windows, Mac y Linux.
- Era un **estándar abierto**: cualquier fabricante podía implementarlo.
- Era relativamente **fácil** de usar: el programador describía qué dibujar y el controlador se encargaba de muchos detalles.
Fue la API principal de los programas profesionales de 3D y CAD, y de juegos famosos como *Quake* de id Software. NVIDIA siempre tuvo un soporte de OpenGL muy sólido, algo importante para su línea profesional Quadro.
## Las extensiones
OpenGL evolucionaba por **extensiones**: cuando un fabricante añadía una función nueva a su GPU, publicaba una extensión (por ejemplo, con el prefijo NV para NVIDIA o AMD para AMD). Si se volvía popular, se incorporaba al estándar. Esto permitía innovar rápido, pero hacía que los programas tuvieran que revisar qué funciones tenía cada tarjeta.
## Sus limitaciones
- Su diseño original asumía **un solo hilo** de la CPU enviando comandos; con CPU de muchos núcleos, era difícil repartir el trabajo.
- Ocultaba muchos detalles del hardware, lo que hacía trabajar mucho al controlador y generaba diferencias de comportamiento entre fabricantes.
- Microsoft impulsó DirectX en Windows, y la mayoría de los juegos de PC se pasaron a él en los 2000.
- **Apple** declaró OpenGL obsoleto en sus sistemas en 2018, a favor de Metal.
## Su herencia
- **OpenGL ES** (*Embedded Systems*): versión para celulares y dispositivos; durante años fue la API de Android e iPhone.
- **WebGL** (2011): basada en OpenGL ES, permite gráficos 3D en el navegador; la herramienta de shaders de este curso la usa.
- **Vulkan** (2016): su sucesora moderna en Khronos, de bajo nivel (lección 20.4).
- El lenguaje de shaders **GLSL** sigue usándose ampliamente.
OpenGL sigue soportado en Windows y Linux y en muchos programas profesionales y educativos, aunque los proyectos nuevos prefieren Vulkan, DirectX 12 o Metal.
! OpenGL | API gráfica abierta y multiplataforma creada por Silicon Graphics en 1992 y administrada por Khronos desde 2006. Fue el estándar de los gráficos profesionales y de muchos juegos; hoy está en declive, pero su herencia vive en OpenGL ES, WebGL, GLSL y Vulkan.
@ Un programa de diseño industrial que usa una ingeniera de Puebla con la «RTX Ejemplo» todavía tiene un modo OpenGL. El driver de NVIDIA lo soporta, aunque el programa planea pasarse a Vulkan.
# Apple deja OpenGL | En junio de 2018, Apple anunció que OpenGL y OpenCL quedaban «obsoletos» en macOS e iOS y recomendó a los desarrolladores usar Metal. Las aplicaciones existentes siguieron funcionando, pero sin nuevas versiones de OpenGL. | Notas de la conferencia WWDC 2018 de Apple.
% La familia de OpenGL | 2025 | Khronos Group
| API | Para qué | Año |
| OpenGL | Escritorio y estaciones de trabajo | 1992 |
| OpenGL ES | Celulares y dispositivos | 2003 |
| WebGL | Navegadores web | 2011 |
| Vulkan | Sucesora moderna de bajo nivel | 2016 |
~ «OpenGL ya no existe.» Sigue soportado y usado, aunque en declive.
~ «OpenGL era de una sola empresa.» Nació en SGI, pero se volvió un estándar abierto.
~ «WebGL no tiene relación con OpenGL.» Está basada en OpenGL ES.
* Abre la herramienta «Editor de shaders» del curso y busca en el código palabras que vengan de GLSL (como vec2, vec4, uniform, gl_FragColor). Explica qué crees que hace cada una. | vec2 y vec4 son vectores de 2 y 4 números (posiciones o colores); uniform es un valor que el programa principal envía a todos los píxeles (como el tiempo t o la resolución); gl_FragColor es el color final del píxel; gl_FragCoord es la posición del píxel en la pantalla.
Q: ¿Qué empresa creó OpenGL en 1992? | Microsoft | Apple | *Silicon Graphics (SGI) | NVIDIA | A partir de su biblioteca IRIS GL.
Q: ¿Qué organización administra OpenGL desde 2006? | IEEE | *Khronos Group | Microsoft | NVIDIA | También administra Vulkan y OpenCL.
VF: Apple declaró OpenGL obsoleto en sus sistemas en 2018 a favor de Metal. | V | Lo anunció en WWDC 2018.
Q: ¿Cuál era una limitación de OpenGL? | Era solo para Windows | *Su diseño asumía un solo hilo de CPU enviando comandos | No tenía shaders | No era abierta | Era difícil aprovechar CPU de muchos núcleos.
Q: ¿Qué API permite gráficos 3D en el navegador y está basada en OpenGL ES? | DirectX | Metal | *WebGL | CUDA | Apareció en 2011.
= OpenGL nació en SGI en 1992 y la administra Khronos desde 2006.
= Fue multiplataforma, abierta y popular en gráficos profesionales.
= Evolucionaba con extensiones de cada fabricante.
= Sus límites llevaron al dominio de DirectX y luego a Vulkan y Metal.
= Su herencia: OpenGL ES, WebGL, GLSL y Vulkan.
& OpenGL, Silicon Graphics, Khronos, extensión, OpenGL ES, WebGL, GLSL
`],
["20.3", "DirectX 11, DirectX 12 y DXR", 45, true, `
? ¿Por qué un juego puede ofrecer «modo DirectX 11» y «modo DirectX 12», y cuál conviene usar?
> Describir la evolución de DirectX y su papel en Windows y Xbox.
> Comparar DirectX 11 y DirectX 12.
> Explicar DXR y DirectX 12 Ultimate.
## DirectX y la PC
**DirectX** es un conjunto de APIs de Microsoft para gráficos (**Direct3D**), sonido, entrada y más. Desde finales de los noventa es la API dominante de los juegos de PC con Windows y la base de las consolas **Xbox** (de ahí su nombre: «DirectX Box»). Cada versión de DirectX definió qué funciones debían tener las GPU: por eso las tarjetas se anuncian como «compatibles con DirectX 12».
## Las versiones clave
- **DirectX 9** (2002): shaders más potentes; usado por miles de juegos durante una década.
- **DirectX 10** (2006, con Windows Vista): shaders unificados y un modelo más limpio.
- **DirectX 11** (2009): teselación, *compute shaders* y renderizado en varios hilos limitado. Muy estable y todavía usado en muchos juegos.
- **DirectX 12** (2015, con Windows 10): API de **bajo nivel** (lección 19.2). Da al programador control de la memoria, la sincronización y el envío de comandos desde muchos hilos de la CPU. Reduce la carga de la CPU y permite más llamadas de dibujo.
## DirectX 11 frente a DirectX 12
- En **DirectX 11**, el controlador hace mucho trabajo «por detrás»; los fabricantes de GPU optimizan intensamente sus drivers para cada juego.
- En **DirectX 12**, ese trabajo lo hace el **juego**: si está bien programado, rinde más y aprovecha mejor la CPU; si no, puede tener tirones, sobre todo por la **compilación de shaders** durante el juego.
Por eso algunos juegos ofrecen ambos modos. Lo mejor es probar: en juegos modernos y en CPU de muchos núcleos, DirectX 12 suele ganar; en algunos juegos con una mala implementación, DirectX 11 puede ir más fluido.
## DXR: trazado de rayos en DirectX
En **2018**, Microsoft añadió **DirectX Raytracing (DXR)** a DirectX 12, al mismo tiempo que NVIDIA lanzó sus RTX 20 con RT Cores. DXR define cómo los juegos piden trazar rayos (estructuras de aceleración, shaders de rayos), y cada fabricante lo acelera con su hardware. Gracias a ser un estándar, los juegos con trazado de rayos funcionan en tarjetas de NVIDIA, AMD e Intel.
## DirectX 12 Ultimate
En **2020**, Microsoft agrupó varias funciones modernas bajo el nombre **DirectX 12 Ultimate**, compartido entre PC y Xbox Series:
- **DXR 1.1** (trazado de rayos mejorado),
- **mesh shaders** (nuevo modelo de geometría, lección 6.1),
- **sombreado de tasa variable** (VRS: calcular menos detalle donde no se nota),
- **retroalimentación del muestreador** (cargar solo las partes de texturas que se usan).
Las GeForce desde la RTX 20, las Radeon desde la RX 6000 y las Intel Arc son compatibles.
## Lo que viene
Microsoft ha presentado ampliaciones como **DirectStorage** (cargar datos del SSD a la GPU más rápido), el lenguaje de shaders HLSL con nuevas funciones, y soporte para **vectores cooperativos** y **renderizado neuronal** (pequeñas redes de IA dentro del pipeline gráfico), en colaboración con NVIDIA, AMD e Intel.
! DirectX 12 y DXR | DirectX 12 (2015) es la API de bajo nivel de Microsoft para Windows y Xbox: da más control y rendimiento al juego, pero exige más trabajo del programador. DXR (2018) añadió el trazado de rayos estándar; DirectX 12 Ultimate (2020) agrupó DXR 1.1, mesh shaders, VRS y más.
@ El juego favorito de Ana ofrece DirectX 11 y 12. Con la «RTX Ejemplo» prueba ambos: en DirectX 12 obtiene un 12 % más de FPS, pero los primeros minutos tiene tirones mientras se compilan los shaders.
# El anuncio de DXR | En la Conferencia de Desarrolladores de Juegos (GDC) de marzo de 2018, Microsoft presentó DirectX Raytracing (DXR), y NVIDIA anunció ese mismo día su tecnología RTX para acelerarlo en sus GPU. Los primeros juegos con DXR llegaron a finales de 2018. | Blog de DirectX de Microsoft (19 de marzo de 2018) y comunicado de NVIDIA.
% Versiones de DirectX | 2025 | Microsoft
| Versión | Año | Novedad principal |
| DirectX 9 | 2002 | Shaders más potentes |
| DirectX 10 | 2006 | Shaders unificados |
| DirectX 11 | 2009 | Teselación y compute shaders |
| DirectX 12 | 2015 | API de bajo nivel |
| DXR | 2018 | Trazado de rayos |
| DirectX 12 Ultimate | 2020 | DXR 1.1, mesh shaders, VRS |
~ «DirectX 12 siempre es más rápido.» Depende de lo bien programado que esté el juego.
~ «DXR solo funciona en NVIDIA.» Es un estándar de Microsoft; funciona en NVIDIA, AMD e Intel.
~ «DirectX es exclusivo de NVIDIA.» Es de Microsoft y todas las marcas lo soportan.
* Si un juego da 90 FPS en DirectX 11 y 101 en DirectX 12, ¿cuánto mejora en porcentaje? ¿Qué más mirarías antes de elegir? | (101 − 90) ÷ 90 × 100 ≈ 12 %. Además, mirar el 1 % bajo de FPS y los tirones por compilación de shaders; si DirectX 12 tiene más tirones, puede convenir DirectX 11 aunque el promedio sea menor.
Q: ¿Qué empresa desarrolla DirectX? | NVIDIA | AMD | *Microsoft | Apple | Para Windows y Xbox.
Q: ¿Qué es DXR? | Un tipo de memoria | *La extensión de DirectX 12 para trazado de rayos | Una tarjeta | Un monitor | Se presentó en 2018.
VF: DirectX 12 traslada al juego parte del trabajo que en DirectX 11 hacía el controlador. | V | Por eso depende más de la calidad del juego.
Q: ¿Cuál de estas funciones forma parte de DirectX 12 Ultimate? | Glide | *Mesh shaders | SLI | PhysX | Junto con DXR 1.1, VRS y retroalimentación del muestreador.
N: Un juego da 80 FPS en DirectX 11 y 92 en DirectX 12. ¿Cuánto mejora en %? | 15 | 2 | % | (92 − 80) ÷ 80 × 100 = 15 %.
= DirectX es la API de Microsoft para Windows y Xbox.
= DirectX 12 (2015) es de bajo nivel: más control y rendimiento, más trabajo para el juego.
= DirectX 11 sigue siendo estable y usado.
= DXR (2018) estandarizó el trazado de rayos; funciona en todas las marcas.
= DirectX 12 Ultimate (2020) agrupó funciones modernas.
& DirectX, Direct3D, DirectX 12, DXR, DirectX 12 Ultimate, mesh shader, VRS, DirectStorage
`],
["20.4", "Vulkan y Metal", 40, false, `
? ¿Por qué Apple creó su propia API en lugar de usar la misma que todos los demás?
> Explicar el origen de Vulkan y sus características.
> Describir Metal y la estrategia de Apple.
> Comparar las APIs modernas de bajo nivel.
## De Mantle a Vulkan
En **2013**, **AMD** presentó **Mantle**, una API de bajo nivel para sus GPU Radeon, que reducía la carga de la CPU. Mantle demostró la idea y AMD la donó al consorcio **Khronos**, que la usó como base para crear **Vulkan**, publicada en **febrero de 2016**. Muchos de sus conceptos también influyeron en DirectX 12 y en Metal.
## Qué ofrece Vulkan
- **Bajo nivel:** control explícito de memoria, sincronización y comandos desde muchos hilos.
- **Multiplataforma:** Windows, Linux, Android, Nintendo Switch y Switch 2, y otras; en Mac funciona a través de una capa (MoltenVK) sobre Metal.
- **Abierta:** cualquier fabricante puede implementarla; todas las grandes (NVIDIA, AMD, Intel, Qualcomm, Arm, Apple a través de capas) la soportan.
- **SPIR-V:** un formato intermedio para shaders, de modo que los programadores pueden escribirlos en distintos lenguajes.
- **Trazado de rayos** desde 2020 con extensiones estándar.
Vulkan es muy usada en **Android**, en emuladores, en Linux y, gracias a **Proton** (lección 19.5) y a capas como **DXVK** y **VKD3D**, para ejecutar juegos DirectX en Linux y la Steam Deck. Algunos juegos de PC la usan directamente (*Doom Eternal*, *Red Dead Redemption 2* ofrece Vulkan, entre otros).
## Metal, de Apple
En **2014**, Apple presentó **Metal** para el iPhone y el iPad, y en 2015 la llevó al Mac. Razones de Apple:
- **Control total:** Apple diseña sus propios chips (y desde 2017 sus propias GPU), su sistema operativo y su API; así puede optimizar todo junto.
- **Rendimiento y eficiencia** en dispositivos con batería.
- **Ecosistema propio:** los desarrolladores escriben para Metal y las aplicaciones funcionan en todos los dispositivos de Apple.
Apple declaró obsoletos OpenGL y OpenCL en 2018 y no soporta Vulkan directamente. Metal incluye trazado de rayos acelerado por hardware (desde los chips A17 Pro y M3, 2023), escalado con IA (**MetalFX**) y una herramienta para adaptar juegos de Windows (Game Porting Toolkit).
## Comparación
Las tres APIs modernas (DirectX 12, Vulkan y Metal) comparten la misma filosofía de **bajo nivel**. Se diferencian sobre todo en **dónde funcionan** y **quién las controla**:
- DirectX 12: Microsoft, Windows y Xbox.
- Vulkan: Khronos (abierta), casi todas las plataformas excepto las de Apple de forma nativa.
- Metal: Apple, solo sus dispositivos.
Los motores como Unreal y Unity soportan varias a la vez, para que el juego funcione en todas las plataformas.
! Vulkan y Metal | Vulkan (Khronos, 2016), nacida de Mantle de AMD, es una API abierta, de bajo nivel y multiplataforma, muy usada en Android, Linux y la Switch. Metal (Apple, 2014) es la API de bajo nivel exclusiva de los dispositivos de Apple, que le da control total de su ecosistema.
@ Un estudio pequeño de Buenos Aires desarrolla un juego que funcionará en la «RTX Ejemplo» (DirectX 12 y Vulkan), en celulares Android (Vulkan) y en iPhone (Metal). Usa un motor que soporta las tres APIs.
# Mantle y Vulkan | AMD presentó Mantle en septiembre de 2013 y en 2015 anunció que su desarrollo se integraría al trabajo de Khronos. El Khronos Group publicó Vulkan 1.0 el 16 de febrero de 2016, reconociendo que se basaba en gran parte en las contribuciones de Mantle. | Comunicados de AMD (2013, 2015) y Khronos Group (16 de febrero de 2016).
% APIs modernas de bajo nivel | 2025 | Microsoft, Khronos Group, Apple
| API | Responsable | Plataformas nativas |
| DirectX 12 | Microsoft | Windows, Xbox |
| Vulkan | Khronos | Windows, Linux, Android, Switch |
| Metal | Apple | iPhone, iPad, Mac, Apple TV, Vision Pro |
~ «Vulkan es solo para Linux.» Funciona en Windows, Android, Switch y más.
~ «Metal funciona en Windows.» Es exclusiva de Apple.
~ «Vulkan la inventó NVIDIA.» Nació de Mantle de AMD y la publica Khronos.
* Elige un juego o aplicación que exista en PC, Android y iPhone. ¿Qué API crees que usa en cada plataforma? | Ejemplo: un juego multiplataforma suele usar DirectX 12 (o Vulkan) en PC con Windows, Vulkan (u OpenGL ES) en Android y Metal en iPhone; el motor del juego se encarga de traducir.
Q: ¿De qué API de AMD nació Vulkan? | DirectX | *Mantle | Glide | Metal | AMD la donó a Khronos.
Q: ¿En qué año se publicó Vulkan 1.0? | 2010 | 2013 | *2016 | 2020 | El 16 de febrero de 2016.
VF: Metal es una API exclusiva de los dispositivos de Apple. | V | Apple la presentó en 2014.
Q: ¿Qué es SPIR-V? | Un juego | *Un formato intermedio para shaders usado por Vulkan | Una GPU | Un monitor | Permite escribir shaders en varios lenguajes.
Q: ¿Qué capa permite ejecutar juegos DirectX en Linux traduciéndolos a Vulkan? | Metal | *DXVK / VKD3D (usadas por Proton) | Glide | OpenCL | Proton de Valve las usa.
= Mantle (AMD, 2013) inspiró a Vulkan (Khronos, 2016).
= Vulkan es abierta, de bajo nivel y multiplataforma.
= Metal (Apple, 2014) da a Apple control total de su ecosistema.
= DirectX 12, Vulkan y Metal comparten la filosofía de bajo nivel.
= Los motores soportan varias APIs para llegar a todas las plataformas.
& Vulkan, Mantle, Metal, SPIR-V, Proton, DXVK, MoltenVK, Khronos
`],
["20.5", "Motores de juego: Unreal y Unity", 40, false, `
? ¿Por qué muchos juegos muy distintos usan el mismo «motor»?
> Explicar qué es un motor de juego y qué ofrece.
> Comparar Unreal Engine y Unity, incluido su modelo de negocio.
> Relacionar los motores con las GPU y las tecnologías de NVIDIA.
## Qué es un motor
Un **motor de juego** es un conjunto de herramientas y código ya hecho para crear juegos: renderizado gráfico, física, sonido, animación, inteligencia artificial de personajes, red, interfaz y editores visuales. Con un motor, un estudio no tiene que programar todo desde cero y puede publicar en varias plataformas (PC, consolas, celulares) con el mismo proyecto, porque el motor se encarga de hablar con DirectX, Vulkan o Metal.
## Unreal Engine
- Creado por **Epic Games** (EE. UU.); la primera versión apareció con el juego *Unreal* en **1998**.
- **Unreal Engine 5** (2022) trajo **Nanite** (geometría virtualizada con detalle casi ilimitado) y **Lumen** (iluminación global dinámica), además de soporte para trazado de rayos.
- Es muy usado en juegos de gran presupuesto, en cine y televisión (producción virtual con pantallas LED), arquitectura y simulación.
- **Modelo de negocio:** se puede usar gratis, y Epic cobra una **regalía del 5 %** de los ingresos brutos de un juego por encima del primer millón de dólares (con exenciones, por ejemplo, si se vende en la tienda de Epic). Para otros sectores, Epic introdujo licencias por usuario.
## Unity
- Creado por **Unity Technologies** (fundada en Dinamarca en 2004, hoy con sede en EE. UU.); su primera versión salió en 2005.
- Muy popular entre **estudios pequeños e independientes** y en **juegos para celulares**, por su facilidad y su soporte para muchas plataformas. También se usa en realidad virtual y aumentada y en industria.
- **Modelo de negocio:** suscripciones para equipos según sus ingresos. En **septiembre de 2023** anunció una «tarifa por instalación» que causó una enorme protesta de desarrolladores; la modificó días después y la **canceló** en septiembre de 2024.
## Otros motores
- **Motores propios** de grandes estudios (por ejemplo, de Rockstar, Ubisoft, EA o los estudios de Sony).
- **Godot:** motor de **código abierto** y gratuito, que ganó popularidad tras la polémica de Unity.
## Motores y GPU
Los fabricantes de GPU trabajan con los motores para que sus tecnologías se integren fácilmente. NVIDIA ofrece complementos (*plugins*) para **DLSS**, **Reflex** y trazado de rayos en Unreal y Unity; AMD hace lo mismo con **FSR**, e Intel con **XeSS**. Cuando un motor integra una tecnología, cientos de juegos pueden usarla. Por eso, la relación entre NVIDIA y los creadores de motores es estratégica.
! Motor de juego | Conjunto de herramientas y código (gráficos, física, sonido, red, editores) para crear juegos en varias plataformas sin programar todo desde cero. Unreal Engine (Epic, regalía del 5 % sobre el primer millón) domina en gran presupuesto; Unity es popular en móviles e independientes; Godot es de código abierto.
@ El estudio que hizo el juego favorito de Ana usa Unreal Engine 5. Gracias al complemento de NVIDIA, activar DLSS en la «RTX Ejemplo» fue casi tan fácil como marcar una casilla.
# La polémica de Unity | El 12 de septiembre de 2023, Unity anunció una tarifa por cada instalación de juegos creados con su motor a partir de ciertos umbrales. Tras fuertes críticas de los desarrolladores, modificó la medida el 22 de septiembre y, en septiembre de 2024, anunció su cancelación definitiva. | Comunicados de Unity Technologies (2023 y 2024).
% Motores de juego | 2025 | Epic Games, Unity Technologies, Godot Engine
| Motor | Empresa | Fuerte en | Modelo |
| Unreal Engine 5 | Epic Games | Gran presupuesto, cine | Regalía del 5 % sobre el primer millón |
| Unity | Unity Technologies | Celulares, independientes | Suscripciones |
| Godot | Comunidad (código abierto) | Independientes | Gratuito |
~ «Un motor hace el juego por ti.» Da herramientas; el diseño, el arte y la programación siguen siendo enormes.
~ «Todos los juegos con el mismo motor se ven iguales.» El estilo depende del equipo de arte y de diseño.
~ «Usar Unreal es siempre gratis.» Hay regalías a partir de cierto nivel de ingresos.
* Un juego hecho con Unreal Engine gana 3 millones de dólares brutos. Con la regalía del 5 % sobre lo que supere el primer millón, ¿cuánto paga a Epic? | Lo que supera el millón: 3 − 1 = 2 millones. 5 % de 2 millones = 100.000 dólares.
N: Un juego con Unreal Engine gana 5 millones de dólares brutos. Con 5 % sobre lo que supere el primer millón, ¿cuántos dólares paga? | 200000 | 0 | USD | (5 − 1) millones × 0,05 = 200.000.
Q: ¿Qué empresa desarrolla Unreal Engine? | Unity Technologies | *Epic Games | NVIDIA | Microsoft | Desde 1998.
VF: Unity canceló en 2024 la tarifa por instalación que había anunciado en 2023. | V | Tras protestas de los desarrolladores.
Q: ¿Qué tecnología de Unreal Engine 5 ofrece iluminación global dinámica? | Nanite | *Lumen | Glide | PhysX | Nanite es para la geometría.
Q: ¿Por qué NVIDIA trabaja con los motores de juego? | Para venderles tarjetas | *Para que sus tecnologías como DLSS y Reflex se integren fácilmente en cientos de juegos | Porque los fabrica | Por obligación legal | Una integración llega a muchos juegos.
= Un motor reúne gráficos, física, sonido, red y editores.
= Unreal Engine (Epic) domina en gran presupuesto; cobra 5 % sobre el primer millón.
= Unity es popular en celulares e independientes; su tarifa por instalación se canceló.
= Godot es de código abierto.
= NVIDIA, AMD e Intel integran sus tecnologías en los motores.
& motor de juego, Unreal Engine, Unity, Godot, Nanite, Lumen, regalía, plugin
`],
["20.6", "Shaders: pequeños programas para la GPU", 45, false, `
? Si un shader es un programa, ¿cómo se ve uno y qué hace exactamente?
> Explicar qué es un shader y sus tipos.
> Leer un shader de píxeles sencillo.
> Entender por qué la compilación de shaders puede causar tirones.
## Programas que se ejecutan millones de veces
Un **shader** es un programa corto que la GPU ejecuta **una vez por cada elemento**: por cada vértice, por cada píxel, por cada rayo o por cada dato. Todas las ejecuciones corren en paralelo en los núcleos de la GPU, cada una con sus propios datos (lección 6.2). El nombre viene de *shade* (sombrear), porque al principio solo calculaban la iluminación, pero hoy hacen de todo.
## Tipos de shaders
- **De vértices:** transforman la posición de cada vértice (lección 6.1).
- **De píxeles o fragmentos:** calculan el color de cada píxel.
- **De geometría y teselación:** generan o subdividen triángulos.
- **Mesh shaders:** el modelo moderno para procesar geometría en grupos.
- **De cómputo** (*compute shaders*): cálculos generales (física, partículas, posprocesado, IA).
- **De trazado de rayos:** qué pasa cuando un rayo se lanza, choca o no choca con algo.
## Cómo se ve un shader
Se escriben en lenguajes parecidos a C: **HLSL** (DirectX), **GLSL** (OpenGL y Vulkan), **MSL** (Metal), o en lenguajes de alto nivel que se traducen a ellos. Un shader de píxeles muy sencillo recibe la posición del píxel y devuelve un color:
- Calcula la posición del píxel entre 0 y 1 dividiendo su coordenada entre la resolución.
- Usa esa posición como color rojo y verde; el azul cambia con el tiempo.
- Escribe el color final.
Así funciona el ejemplo «Degradado» de la herramienta **Editor de shaders**: unas pocas líneas producen una imagen animada porque se ejecutan para cada uno de los 129.600 píxeles del lienzo, 60 veces por segundo.
## Materiales con nodos
Los artistas no siempre escriben código: los motores ofrecen **editores visuales de materiales**, donde se conectan cajitas (nodos) como «textura», «multiplicar», «brillo». El motor convierte ese gráfico en código de shader.
## La compilación y los tirones
Los shaders se distribuyen en un formato intermedio y el **controlador** los compila para cada GPU (lección 19.1). Un juego moderno puede tener **miles de variantes** de shaders. Si se compilan en el momento en que se necesitan, el juego se detiene unos milisegundos: aparecen **tirones de compilación** (*shader compilation stutter*), un problema común en juegos con DirectX 12 y Unreal Engine. Soluciones:
- **Precompilar** los shaders al iniciar el juego (la pantalla de «compilando shaders»).
- Guardar una **caché** en el disco para las siguientes veces.
- En consolas no ocurre tanto porque el hardware es fijo y los shaders se compilan de antemano; en la Steam Deck, Valve distribuye cachés de shaders ya compiladas.
## Shaders y la IA
Los Tensor Cores también se usan desde shaders: las RTX 50 y DirectX introdujeron los **shaders neuronales**, donde pequeñas redes de IA se ejecutan dentro del shader para comprimir texturas, simular materiales o iluminar. Es una mezcla entre gráficos e inteligencia artificial.
! Shader | Programa corto que la GPU ejecuta en paralelo una vez por cada vértice, píxel, rayo o dato. Se escribe en HLSL, GLSL o MSL (o con editores de nodos) y el controlador lo compila para cada GPU; compilarlo durante el juego puede causar tirones.
@ Cuando la «RTX Ejemplo» muestra un charco que refleja el cielo, un shader de píxeles calcula para cada píxel del charco el color del reflejo, la ondulación del agua y la luz: millones de veces por segundo.
# Los tirones de compilación en PC | Medios como Digital Foundry documentaron en 2022 y 2023 tirones por compilación de shaders en varios juegos de PC con DirectX 12 y Unreal Engine 4 y 5, y Epic Games publicó guías y nuevas funciones para precompilar y reunir los estados de los shaders y reducir ese problema. | Análisis de Digital Foundry (2022–2023) y documentación de Unreal Engine de Epic Games.
% Lenguajes de shaders | 2025 | Microsoft, Khronos Group, Apple
| Lenguaje | API |
| HLSL | DirectX |
| GLSL | OpenGL, Vulkan, WebGL |
| MSL | Metal |
| SPIR-V (formato intermedio) | Vulkan |
| WGSL | WebGPU |
~ «Los shaders solo hacen sombras.» Calculan cualquier cosa: color, geometría, física o IA.
~ «Un shader es un programa enorme.» Suelen ser cortos, pero se ejecutan millones de veces.
~ «Los tirones de compilación son culpa de la tarjeta.» Vienen de cómo el juego compila los shaders.
* En el Editor de shaders, cambia en el ejemplo «Tablero» el número 24.0 por 12.0 y luego por 48.0. ¿Qué pasa? Explica por qué. | Con 12.0 las casillas se hacen más pequeñas (más casillas), con 48.0 más grandes. El shader divide la posición del píxel entre ese número para saber en qué casilla está; un divisor menor da más casillas en la misma pantalla.
Q: ¿Cuántas veces se ejecuta un shader de píxeles en un fotograma? | Una vez | *Una vez por cada píxel | Una vez por segundo | Nunca | Todas las ejecuciones corren en paralelo.
Q: ¿Qué lenguaje de shaders usa DirectX? | GLSL | *HLSL | MSL | Python | High-Level Shading Language.
VF: Compilar shaders durante el juego puede causar tirones. | V | Por eso muchos juegos los precompilan al iniciar.
Q: ¿Qué tipo de shader se usa para cálculos generales como física o partículas? | De vértices | *De cómputo | De píxeles | De pantalla | Compute shaders.
Q: ¿Qué son los shaders neuronales? | Shaders sin código | *Shaders que ejecutan pequeñas redes de IA dentro del pipeline gráfico | Shaders para monitores | Un tipo de memoria | Llegaron con las RTX 50 y nuevas versiones de DirectX.
= Un shader es un programa corto ejecutado en paralelo por cada elemento.
= Hay shaders de vértices, de píxeles, de geometría, mesh, de cómputo y de rayos.
= Se escriben en HLSL, GLSL, MSL o con editores de nodos.
= El controlador los compila; hacerlo durante el juego causa tirones.
= Los shaders neuronales mezclan gráficos e IA.
& shader, HLSL, GLSL, compute shader, mesh shader, compilación de shaders, shader neuronal
`]
  ],
  extra: ``
});
