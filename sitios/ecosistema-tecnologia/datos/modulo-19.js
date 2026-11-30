registrarModulo({
  id: 19, nivel: 5, quizMin: 25,
  titulo: "Controladores (drivers)",
  desc: "Sin software, una GPU es un pedazo de silicio inútil. Este módulo explica qué hace un controlador, cómo viaja una orden desde el juego hasta el píxel, qué son los drivers Game Ready y Studio y la NVIDIA App, cómo instalar y limpiar drivers, y cómo funcionan en Linux.",
  objetivos: ["Explicar qué es un controlador y qué tareas cumple.", "Describir el recorrido de una orden de dibujo por las capas del software.", "Diferenciar los drivers Game Ready y Studio.", "Instalar, actualizar y limpiar drivers de forma segura.", "Comparar los drivers en Windows y en Linux."],
  actividad: { min: 40, titulo: "Diagrama de capas",
    texto: "Dibuja (o arma con tarjetas) el diagrama de capas del software gráfico: juego, motor, API, controlador en modo usuario, sistema operativo y controlador en modo núcleo, GPU. Para cada capa escribe un ejemplo real y una tarea que hace. Compara con el diagrama de la lección 19.2.",
    pasos: ["Ordena las capas de arriba abajo.", "Escribe un ejemplo real de cada capa.", "Marca qué capas escribe NVIDIA, cuáles Microsoft y cuáles el estudio del juego.", "Explica qué pasa si una capa tiene un error."],
    solucion: "De arriba abajo: juego (por ejemplo, un juego de mundo abierto; lógica y llamadas de dibujo) → motor (Unreal Engine 5; organiza la escena y los shaders) → API (DirectX 12 o Vulkan; define cómo se piden las cosas a la GPU) → controlador en modo usuario (de NVIDIA; traduce y compila shaders) → sistema operativo y su modelo de controladores (Windows con WDDM; reparte la GPU entre programas) → controlador en modo núcleo (de NVIDIA; habla con el hardware) → GPU. Escriben: el estudio (juego), Epic (motor), Microsoft (DirectX y Windows) o Khronos (Vulkan como estándar), NVIDIA (controladores). Un error en cualquier capa puede causar fallos gráficos, cierres o bajo rendimiento; por eso los drivers traen correcciones para juegos específicos." },
  lecciones: [
["19.1", "Qué es un controlador y qué hace", 40, true, `
? ¿Por qué tu juego funciona mejor después de «actualizar los drivers»?
> Definir qué es un controlador de dispositivo.
> Enumerar las tareas principales de un controlador gráfico.
> Explicar por qué NVIDIA invierte tanto en drivers.
## Un traductor entre programas y hardware
Un **controlador** (*driver*) es un programa que permite que el sistema operativo y las aplicaciones usen un dispositivo de hardware. Los programas no hablan directamente con la GPU: le piden cosas al sistema operativo mediante una **API** estándar (DirectX, Vulkan…), y el controlador **traduce** esas peticiones al «idioma» exacto de ese chip. Cada arquitectura de GPU es distinta por dentro, así que el controlador es lo que permite que el mismo juego funcione en una RTX 2060 y en una RTX 5090.
## Qué hace un controlador gráfico
- **Traducir órdenes:** convierte las llamadas de la API en comandos para la GPU.
- **Compilar shaders:** los shaders de un juego vienen en un formato intermedio; el controlador los **compila** al código de máquina de tu GPU (y los guarda en una caché para no repetir el trabajo).
- **Administrar la memoria:** decide qué datos van a la VRAM, cuándo moverlos y cómo compartir la GPU entre programas, junto con el sistema operativo.
- **Controlar la energía y las frecuencias:** junto con el firmware de la tarjeta, ajusta voltajes y relojes (GPU Boost).
- **Manejar las pantallas:** resoluciones, frecuencias, varios monitores, HDR, G-SYNC.
- **Optimizar y corregir juegos:** incluye ajustes específicos para títulos populares, a veces trabajando con los estudios antes del lanzamiento.
- **Ofrecer funciones extra:** DLSS, Reflex, grabación de video, filtros, IA.
## Un trabajo enorme
El controlador de NVIDIA es uno de los programas más complejos de una computadora: millones de líneas de código, cientos de juegos con perfiles propios y soporte para muchas generaciones de tarjetas. Miles de ingenieros de NVIDIA trabajan en software. Esa inversión es una de sus ventajas: un hardware excelente con drivers malos se siente mal, como le pasó a Intel con sus primeras Arc en 2022, que mejoraron mucho después gracias a actualizaciones.
## Firmware y controlador
No confundas el **controlador** (que corre en tu computadora) con el **firmware** o BIOS de la tarjeta (un programa pequeño grabado en la propia tarjeta, que la arranca y define sus límites). El firmware casi nunca se actualiza; el controlador, con frecuencia.
## Soporte a largo plazo
NVIDIA mantiene drivers para varias generaciones a la vez, pero con el tiempo deja de dar soporte a las más antiguas: por ejemplo, anunció que las arquitecturas Maxwell, Pascal y Volta pasarían a recibir solo correcciones de seguridad a partir de su rama de drivers de finales de 2025. Una tarjeta sin soporte sigue funcionando, pero no recibe optimizaciones para juegos nuevos.
! Controlador gráfico | Programa que traduce las órdenes de las aplicaciones (a través de APIs como DirectX o Vulkan) al idioma de cada GPU, compila los shaders, administra la memoria y la energía, controla las pantallas y aporta optimizaciones y funciones. Es tan importante como el hardware.
@ El día que sale la «RTX Ejemplo», NVIDIA (en nuestra historia) publica un nuevo driver que la reconoce, incluye su perfil de energía y trae optimizaciones para 30 juegos recientes. Sin ese driver, la tarjeta no mostraría más que una imagen básica.
# La mejora de los drivers de Intel Arc | Tras el lanzamiento de las Intel Arc en 2022, las reseñas señalaron problemas de rendimiento en juegos antiguos con DirectX 9 y 11. Intel publicó durante 2022 y 2023 decenas de actualizaciones de drivers, y medios especializados midieron mejoras de rendimiento importantes en muchos títulos con la misma tarjeta. | Notas de versión de drivers de Intel y pruebas de medios especializados (2022–2023).
% Tareas del controlador | 2025 | Documentación de NVIDIA y Microsoft
| Tarea | Ejemplo |
| Traducir órdenes | DirectX 12 → comandos de la GPU |
| Compilar shaders | Caché de shaders en el disco |
| Administrar memoria | Mover texturas a la VRAM |
| Energía y frecuencias | GPU Boost |
| Pantallas | Resolución, Hz, HDR, G-SYNC |
| Funciones extra | DLSS, Reflex, grabación |
~ «El driver solo sirve para que la tarjeta encienda.» Hace muchísimo trabajo en cada fotograma.
~ «Actualizar el driver siempre mejora todo.» A veces trae errores; si todo funciona bien, no es obligatorio actualizar cada vez.
~ «El driver y el BIOS de la tarjeta son lo mismo.» El BIOS está en la tarjeta; el driver, en la computadora.
* Busca las notas de la última versión del driver de tu GPU (o de una GeForce actual). Anota tres cosas: qué juegos optimiza, qué errores corrige y si añade alguna función. | Respuesta según la versión. Las notas de NVIDIA suelen incluir: juegos con soporte «Game Ready», correcciones de errores (por ejemplo, parpadeos en un juego), problemas conocidos todavía sin resolver y nuevas funciones (perfiles de DLSS, soporte para nuevas tarjetas).
Q: ¿Qué es un controlador (driver)? | Una pieza de hardware | *Un programa que permite al sistema y a las aplicaciones usar un dispositivo | Un tipo de monitor | Un juego | Traduce órdenes al idioma del chip.
Q: ¿Qué hace el controlador con los shaders de un juego? | Los borra | *Los compila al código de máquina de tu GPU | Los imprime | Los envía a internet | Y los guarda en una caché.
VF: El firmware o BIOS de la tarjeta y el controlador son el mismo programa. | F | El firmware está en la tarjeta; el controlador, en la computadora.
Q: ¿Qué empresa mejoró mucho el rendimiento de sus GPU con actualizaciones de drivers tras su lanzamiento en 2022? | NVIDIA | *Intel | Apple | Qualcomm | Las Intel Arc mejoraron con decenas de actualizaciones.
Q: ¿Qué pasa con una tarjeta cuando deja de recibir soporte de drivers? | Deja de funcionar | *Sigue funcionando, pero sin optimizaciones para juegos nuevos | Se vuelve más rápida | Cambia de marca | Puede recibir solo correcciones de seguridad un tiempo.
= El controlador traduce las órdenes de las APIs al idioma de cada GPU.
= Compila shaders, administra memoria y energía y controla pantallas.
= Incluye optimizaciones para juegos y funciones como DLSS.
= Es uno de los programas más complejos de la computadora.
= Las tarjetas antiguas dejan de recibir optimizaciones con el tiempo.
& controlador, driver, API, shader, firmware, GPU Boost, caché de shaders
`],
["19.2", "Del juego al píxel: aplicación → API → driver → GPU", 45, true, `
? ¿Qué recorrido hace una orden de «dibuja este personaje» desde el código del juego hasta la pantalla?
> Describir las capas del software gráfico.
> Explicar el modo usuario y el modo núcleo.
> Entender por qué las APIs modernas dan más control al programador.
## Las capas
[[capas]]
- **El juego:** decide qué hay que dibujar en cada fotograma (personajes, escenario, efectos) según la lógica y lo que hace el jugador.
- **El motor** (Unreal, Unity, uno propio): organiza la escena, decide qué objetos se ven, prepara materiales y shaders, y genera las **llamadas de dibujo**.
- **La API gráfica** (DirectX 12, Vulkan, Metal, OpenGL): es el «idioma estándar» con el que el motor pide cosas a la GPU, igual para todas las marcas.
- **El controlador en modo usuario:** recibe esas peticiones, las valida, compila shaders y arma **listas de comandos** para la GPU.
- **El sistema operativo:** en Windows, el modelo de controladores **WDDM** reparte la GPU entre todos los programas (el juego, el navegador, el escritorio), administra la memoria de video y programa el trabajo.
- **El controlador en modo núcleo:** la parte del driver con acceso directo al hardware, que envía los comandos a la GPU.
- **La GPU:** ejecuta los comandos con sus núcleos y unidades fijas, y escribe el fotograma en la VRAM.
- **La pantalla:** el motor de pantalla de la tarjeta envía la imagen al monitor.
## Modo usuario y modo núcleo
Los sistemas operativos separan el software en dos niveles de permisos. El **modo usuario** es donde corren las aplicaciones: si fallan, se cierra solo esa aplicación. El **modo núcleo** (kernel) tiene acceso total al hardware: un error ahí puede bloquear todo el sistema (la famosa «pantalla azul»). Por eso los controladores modernos ponen la mayor parte de su trabajo en modo usuario y solo lo esencial en modo núcleo. Desde Windows Vista (2006), si el controlador gráfico falla, Windows puede **reiniciarlo** sin apagar el equipo: la pantalla parpadea y aparece un aviso.
## APIs de alto y bajo nivel
- Las APIs **de alto nivel** (OpenGL, DirectX 11) hacen mucho trabajo por el programador: el controlador decide cómo administrar memoria y sincronizar. Es más fácil, pero el controlador tiene que «adivinar», lo que gasta CPU y puede limitar las llamadas de dibujo.
- Las APIs **de bajo nivel** (DirectX 12, Vulkan, Metal) dan al programador **control directo** de la memoria, la sincronización y el envío de comandos desde varios núcleos de la CPU. Permiten más rendimiento y menos carga en la CPU, pero son más difíciles: un error del juego puede causar fallos que antes evitaba el controlador.
## La CPU también trabaja
Cada llamada de dibujo cuesta tiempo de CPU en el motor, la API y el controlador. Con miles de objetos en pantalla, la CPU puede ser el cuello de botella. Las APIs de bajo nivel y técnicas como el dibujo indirecto (la GPU decide qué dibujar) reducen esa carga.
! Capas del software gráfico | Juego → motor → API (DirectX, Vulkan…) → controlador en modo usuario → sistema operativo (WDDM en Windows) → controlador en modo núcleo → GPU → pantalla. Las APIs de bajo nivel dan más control y rendimiento al programador, a cambio de más complejidad.
@ Cuando en un juego con la «RTX Ejemplo» explota un barril, el juego avisa al motor, el motor genera llamadas de dibujo en DirectX 12, el driver las convierte en comandos y la GPU calcula miles de partículas de fuego: todo en menos de 10 milisegundos.
# El reinicio del controlador | Desde Windows Vista (2006), el modelo de controladores WDDM incluye la detección y recuperación de tiempo de espera (TDR): si la GPU deja de responder unos segundos, Windows reinicia el controlador gráfico sin necesidad de reiniciar el equipo y muestra un aviso de que el controlador se recuperó. | Documentación de Microsoft sobre WDDM y TDR.
% Las capas y quién las escribe | 2025 | Documentación de Microsoft, Khronos, NVIDIA y Epic Games
| Capa | Quién la escribe | Ejemplo |
| Juego | Estudio de videojuegos | Un juego de carreras |
| Motor | Epic, Unity o el estudio | Unreal Engine 5 |
| API | Microsoft, Khronos, Apple | DirectX 12, Vulkan, Metal |
| Controlador | NVIDIA, AMD o Intel | Driver GeForce |
| Sistema operativo | Microsoft, comunidad Linux, Apple | Windows (WDDM) |
| Hardware | NVIDIA (diseño), TSMC (fabricación) | GPU |
~ «El juego habla directamente con la GPU.» Pasa por el motor, la API, el controlador y el sistema operativo.
~ «Las APIs de bajo nivel son siempre más rápidas.» Pueden serlo, pero solo si el juego está bien programado.
~ «Un error del driver siempre bloquea la computadora.» Windows puede reiniciar el controlador gráfico.
* Ordena las capas del software gráfico y escribe una frase sobre qué hace cada una cuando en un juego enciendes una linterna. | Juego: detecta que encendiste la linterna. Motor: añade una luz a la escena y actualiza las sombras. API: el motor pide dibujar con los nuevos parámetros. Controlador: arma comandos y compila los shaders necesarios. Sistema operativo: programa el trabajo en la GPU. GPU: calcula la iluminación de cada píxel. Pantalla: muestra el fotograma con la luz.
O: Ordena las capas desde el juego hasta el hardware. | Juego ; Motor ; API gráfica ; Controlador ; GPU | Cada capa habla con la de abajo.
Z: En el diagrama de capas, señala la API gráfica. | capas | api | DirectX, Vulkan, OpenGL o Metal.
VF: Las APIs de bajo nivel, como DirectX 12 y Vulkan, dan al programador más control de la memoria y la sincronización. | V | Más rendimiento posible, más complejidad.
Q: ¿Qué es el modo núcleo (kernel)? | Un modo de juego | *El nivel del sistema con acceso total al hardware | Un tipo de pantalla | Un modo de ahorro | Un error ahí puede bloquear el sistema.
Q: ¿Qué hace WDDM en Windows? | Compila juegos | *Reparte la GPU entre los programas y administra la memoria de video | Fabrica tarjetas | Mide FPS | Es el modelo de controladores de Windows.
= El software gráfico tiene capas: juego, motor, API, controlador, sistema operativo y GPU.
= Las aplicaciones corren en modo usuario; el acceso al hardware, en modo núcleo.
= Windows puede reiniciar el controlador si se bloquea.
= Las APIs de bajo nivel dan más control y rendimiento, con más complejidad.
= Cada llamada de dibujo también cuesta tiempo de CPU.
& capas de software, API, WDDM, modo núcleo, modo usuario, llamada de dibujo, TDR
`],
["19.3", "Drivers Game Ready y Studio; de GeForce Experience a la NVIDIA App", 40, false, `
? ¿Qué diferencia hay entre los drivers «Game Ready» y «Studio», y para qué sirve la NVIDIA App?
> Diferenciar los drivers Game Ready y Studio y saber cuál elegir.
> Describir las funciones de la NVIDIA App.
> Explicar la transición desde GeForce Experience.
## Dos ramas de drivers
NVIDIA publica dos tipos de drivers para GeForce:
- **Game Ready:** se publican con frecuencia, a menudo el mismo día en que sale un juego importante (lanzamiento «día cero»), con optimizaciones y correcciones para ese juego. Ideales para quien **juega** títulos nuevos.
- **Studio** (desde 2019): se publican con menos frecuencia y se prueban a fondo con programas creativos como Adobe Premiere y Photoshop, DaVinci Resolve, Blender, Autodesk y otros. Priorizan la **estabilidad**. Ideales para **creadores** que no quieren sorpresas en medio de un proyecto.
Ambos funcionan con las mismas tarjetas y comparten la base del código; se puede cambiar de uno a otro en cualquier momento. Las tarjetas profesionales (RTX PRO) tienen sus propios drivers certificados (lección 16.4).
## GeForce Experience
Durante más de diez años, NVIDIA ofreció **GeForce Experience**, una aplicación para:
- actualizar drivers automáticamente,
- **optimizar** la configuración de los juegos según tu tarjeta,
- grabar y transmitir partidas (**ShadowPlay**),
- usar filtros y modo fotográfico.
Muchos usuarios la criticaban por exigir una cuenta para usarla y por convivir con el antiguo **Panel de control de NVIDIA**, con un aspecto de hace décadas.
## La NVIDIA App
En **noviembre de 2024**, NVIDIA lanzó la **NVIDIA App** (tras meses de prueba), que reemplaza a GeForce Experience y absorbe gran parte del Panel de control. Funciones:
- descargar e instalar drivers Game Ready o Studio, sin exigir iniciar sesión;
- ajustes gráficos globales y por juego (DLSS, sincronización vertical, modo de baja latencia);
- **anulación de DLSS** (*DLSS Override*): elegir la versión o el modo de DLSS en juegos compatibles;
- grabación y repetición instantánea, superposición con estadísticas (FPS, temperaturas);
- ajuste automático de rendimiento (overclock asistido);
- filtros de juego y funciones de IA (RTX Video, NVIDIA Broadcast).
## ¿Hay que instalar la app?
No es obligatorio: puedes descargar solo el driver desde la página de NVIDIA. La app es cómoda para mantener drivers al día y para las funciones extra. AMD tiene su equivalente, **AMD Software: Adrenalin Edition**, e Intel, **Intel Graphics Software**.
! Game Ready, Studio y NVIDIA App | Los drivers Game Ready se publican seguido para juegos nuevos; los Studio, con menos frecuencia y probados con programas creativos, priorizan la estabilidad. La NVIDIA App (noviembre de 2024) reemplazó a GeForce Experience para instalar drivers, ajustar juegos, grabar y usar funciones como DLSS Override.
@ Ana usa su «RTX Ejemplo» para jugar y para editar video de la escuela. Elige drivers Studio en época de entregas y Game Ready cuando sale un juego que quiere probar.
# El lanzamiento de la NVIDIA App | NVIDIA lanzó la NVIDIA App de forma general el 12 de noviembre de 2024, tras una versión de prueba presentada en febrero de 2024. La aplicación reemplazó a GeForce Experience y no exige iniciar sesión para descargar drivers. | Blog de NVIDIA (12 de noviembre de 2024).
% Game Ready frente a Studio | 2025 | Documentación de NVIDIA
| Característica | Game Ready | Studio |
| Frecuencia de publicación | Alta (para juegos nuevos) | Menor |
| Prioridad | Rendimiento en juegos | Estabilidad en programas creativos |
| Pruebas extra | Juegos nuevos | Adobe, DaVinci Resolve, Blender, Autodesk… |
| Para quién | Jugadores | Creadores |
~ «Los drivers Studio son solo para tarjetas profesionales.» Funcionan con las GeForce.
~ «Sin la NVIDIA App no se pueden instalar drivers.» Se pueden descargar desde la página de NVIDIA.
~ «Game Ready y Studio requieren tarjetas distintas.» Funcionan con la misma tarjeta; puedes cambiar.
* Abre la NVIDIA App (o la página de drivers de NVIDIA) y compara las fechas de las tres últimas versiones Game Ready y Studio. ¿Cada cuánto sale cada una? | Respuesta según el momento. En general, los Game Ready salen cada pocas semanas (a veces más seguido) y los Studio cada uno o dos meses.
Q: ¿Para quién son ideales los drivers Studio? | Para mineros | *Para creadores que priorizan la estabilidad en programas creativos | Para servidores | Para consolas | Se prueban con Adobe, Blender, DaVinci…
Q: ¿Qué reemplazó la NVIDIA App en 2024? | El BIOS | *GeForce Experience | DirectX | El driver | También absorbe gran parte del Panel de control.
VF: Los drivers Game Ready suelen publicarse el mismo día que sale un juego importante. | V | Son lanzamientos «día cero».
Q: ¿Qué permite la función DLSS Override de la NVIDIA App? | Cambiar de tarjeta | *Elegir la versión o el modo de DLSS en juegos compatibles | Instalar Windows | Subir el voltaje | Ajusta DLSS sin esperar al juego.
Q: ¿Cómo se llama el programa equivalente de AMD? | GeForce Experience | *AMD Software: Adrenalin Edition | Catalyst Pro | Radeon Studio | Incluye drivers y ajustes.
= Game Ready: drivers frecuentes para juegos nuevos.
= Studio: drivers estables probados con programas creativos.
= GeForce Experience fue reemplazada por la NVIDIA App en noviembre de 2024.
= La NVIDIA App instala drivers, ajusta juegos, graba y controla DLSS.
= AMD e Intel tienen sus propias aplicaciones.
& Game Ready, Studio, NVIDIA App, GeForce Experience, ShadowPlay, DLSS Override, Adrenalin
`],
["19.4", "Instalar, actualizar y hacer una instalación limpia", 40, false, `
? Si un juego empieza a fallar después de actualizar el driver, ¿qué puedes hacer?
> Instalar y actualizar drivers de forma segura.
> Volver a una versión anterior si hay problemas.
> Hacer una instalación limpia con DDU cuando sea necesario.
## Dónde conseguir el driver
Descarga drivers **solo** de fuentes oficiales: la página de NVIDIA (o AMD o Intel), la NVIDIA App o, en laptops, a veces la página del fabricante del equipo. Evita sitios de terceros que ofrecen «drivers optimizados»: pueden traer **programas maliciosos**. Windows Update también instala drivers gráficos, pero suelen ser versiones más viejas.
## Instalar o actualizar
- Con la **NVIDIA App**: te avisa cuando hay un driver nuevo; elige Game Ready o Studio y pulsa instalar.
- Manualmente: en la página de NVIDIA elige tu tarjeta y sistema operativo, descarga e instala. Opciones:
- **Instalación rápida:** mantiene tus ajustes.
- **Instalación personalizada:** permite elegir componentes y marcar **«realizar una instalación limpia»**, que restablece los ajustes del driver.
- Reinicia el equipo si lo pide.
## ¿Cada cuánto actualizar?
No hay que instalar cada versión. Conviene actualizar cuando:
- vas a jugar un juego nuevo que tiene optimizaciones en el driver;
- el driver corrige un problema que tienes;
- hay una **actualización de seguridad** (NVIDIA publica boletines de seguridad varias veces al año);
- sale una función nueva que quieres usar.
Si todo funciona bien y no necesitas nada de eso, puedes esperar.
## Si algo sale mal
- **Volver atrás:** en el administrador de dispositivos de Windows, la opción «revertir al controlador anterior», o instala manualmente la versión anterior (NVIDIA mantiene un archivo de drivers viejos).
- **Instalación limpia con DDU:** cuando hay problemas persistentes (pantallas negras, errores raros) o al **cambiar de marca** de tarjeta (de AMD a NVIDIA o al revés), se recomienda usar **DDU** (*Display Driver Uninstaller*), una herramienta gratuita de un desarrollador independiente (Wagnard Software):
- Descarga el nuevo driver y DDU.
- Desconecta internet para que Windows no instale otro driver solo.
- Reinicia en **modo seguro**, ejecuta DDU y elige «limpiar y reiniciar».
- Instala el driver nuevo.
## Señales de un problema de driver
- Parpadeos, pantallas negras breves o el aviso de que «el controlador se recuperó».
- Artefactos solo en ciertos juegos (si aparecen en todo, podría ser hardware).
- Caídas de rendimiento repentinas tras actualizar.
Si el problema persiste con varios drivers, puede ser la tarjeta, la fuente, la memoria RAM o el overclock.
! Instalación limpia | Reinstalar el driver gráfico eliminando los restos de versiones anteriores, ya sea con la opción de instalación limpia del instalador o, en casos difíciles o al cambiar de marca, con DDU en modo seguro. Descarga drivers solo de fuentes oficiales.
@ Tras una actualización, un juego empieza a parpadear en la «RTX Ejemplo» de Ana. Ella revierte al driver anterior desde el administrador de dispositivos y espera a que NVIDIA publique una corrección.
# Boletines de seguridad de NVIDIA | NVIDIA publica boletines de seguridad para sus drivers de pantalla varias veces al año, con vulnerabilidades corregidas en el controlador de Windows y Linux y su gravedad, y recomienda actualizar a las versiones indicadas. | NVIDIA Product Security, nvidia.com/security.
% Cuándo actualizar el driver | 2025 | Recomendaciones generales de NVIDIA y de soporte técnico
| Situación | ¿Actualizar? |
| Juego nuevo con optimizaciones | Sí |
| Corrección de un problema que tienes | Sí |
| Boletín de seguridad | Sí |
| Todo funciona y no necesitas nada nuevo | Opcional |
| Cambio de marca de tarjeta | Sí, con instalación limpia (DDU) |
~ «Los drivers de cualquier sitio son iguales.» Pueden traer programas maliciosos; usa fuentes oficiales.
~ «Siempre hay que instalar el driver más nuevo de inmediato.» Si todo funciona, puedes esperar, salvo por seguridad.
~ «DDU hay que usarlo en cada actualización.» Solo en problemas persistentes o al cambiar de marca.
* Ordena los pasos para una instalación limpia con DDU al cambiar de una tarjeta AMD a una NVIDIA. | Descargar el driver de NVIDIA y DDU → desconectar internet → reiniciar en modo seguro → ejecutar DDU y limpiar el driver de AMD → apagar y cambiar la tarjeta → encender e instalar el driver de NVIDIA → reconectar internet.
O: Ordena una instalación limpia con DDU. | Descargar el driver nuevo y DDU ; Desconectar internet ; Reiniciar en modo seguro y ejecutar DDU ; Instalar el driver nuevo | Así se evitan restos del driver anterior.
Q: ¿De dónde conviene descargar los drivers gráficos? | De cualquier sitio de descargas | *De la página oficial del fabricante o su aplicación | De un correo desconocido | De una red social | Evita programas maliciosos.
VF: Si todo funciona bien, no es obligatorio instalar cada nueva versión del driver, salvo por razones de seguridad. | V | Actualiza cuando lo necesites.
Q: ¿Para qué sirve DDU? | Para hacer overclock | *Para eliminar por completo los restos de un driver gráfico | Para medir FPS | Para limpiar el polvo | Display Driver Uninstaller.
Q: Si un problema aparece en todos los programas y con varios drivers, ¿qué podría ser? | Solo el juego | *Un problema de hardware, fuente, RAM u overclock | El monitor nuevo | Nada | No siempre es culpa del driver.
= Descarga drivers solo de fuentes oficiales.
= Actualiza cuando haya optimizaciones, correcciones o seguridad.
= Puedes revertir al driver anterior si algo falla.
= Usa la instalación limpia o DDU en casos difíciles o al cambiar de marca.
= Si el problema persiste con varios drivers, revisa el hardware.
& instalación limpia, DDU, modo seguro, revertir controlador, boletín de seguridad, Windows Update
`],
["19.5", "Linux y los controladores de código abierto", 35, false, `
? ¿Por qué durante años usar una tarjeta NVIDIA en Linux fue más complicado que en Windows?
> Explicar qué es el software de código abierto y por qué importa en Linux.
> Describir los drivers de NVIDIA para Linux y su evolución.
> Comparar la situación de NVIDIA, AMD e Intel en Linux.
## Linux y el código abierto
**Linux** es un sistema operativo de **código abierto**: cualquiera puede ver, modificar y distribuir su código. Se usa en casi todos los **servidores** y supercomputadoras del mundo, en Android, en la Steam Deck y en muchas computadoras de desarrolladores. Para la IA es fundamental: la gran mayoría de los centros de datos de GPU funcionan con Linux.
## El problema histórico de NVIDIA
Durante muchos años, NVIDIA ofreció para Linux solo un driver **propietario** (de código cerrado): funcionaba bien y con todas sus funciones, pero no se podía integrar en el núcleo de Linux ni revisar su código. Esto causaba problemas con nuevas versiones del sistema, con algunos entornos gráficos y con la filosofía de muchas distribuciones. En 2012, el creador de Linux, **Linus Torvalds**, criticó públicamente a NVIDIA por su falta de cooperación, en una frase y un gesto que se hicieron famosos.
Mientras tanto, la comunidad creó **nouveau**, un driver de código abierto hecho mediante **ingeniería inversa** (estudiando cómo funcionaba la tarjeta sin documentación oficial). Funcionaba, pero con mucho menos rendimiento y sin muchas funciones.
## El cambio
- En **mayo de 2022**, NVIDIA publicó como código abierto sus **módulos del núcleo** para Linux (la parte del driver que corre en el kernel), para GPU desde Turing en adelante. Desde 2024 se volvieron la opción recomendada por defecto para las arquitecturas más nuevas. La parte en modo usuario (por ejemplo, la implementación de CUDA y de Vulkan) sigue siendo propietaria.
- La comunidad desarrolla **NVK**, un driver Vulkan de código abierto para tarjetas NVIDIA, y **Nova**, un nuevo driver del núcleo escrito en el lenguaje Rust.
## AMD e Intel
**AMD** e **Intel** apoyan desde hace años drivers de **código abierto** integrados en Linux (AMDGPU y el proyecto Mesa, con el driver Vulkan RADV para AMD; i915/Xe y ANV para Intel). Por eso muchos usuarios de Linux para escritorio y juegos prefirieron tarjetas AMD. La **Steam Deck** de Valve usa una APU de AMD con drivers abiertos.
## Juegos en Linux
Valve desarrolló **Proton**, una capa que permite ejecutar juegos de Windows en Linux traduciendo DirectX a Vulkan. Gracias a eso, miles de juegos funcionan en Linux y la Steam Deck. Las tarjetas NVIDIA también funcionan con Proton usando su driver.
## Para la IA y los servidores
En centros de datos, NVIDIA ofrece drivers y software para Linux muy completos (CUDA, controladores para centros de datos, herramientas de administración), porque ahí está su negocio principal.
! Drivers en Linux | Linux es un sistema de código abierto dominante en servidores e IA. NVIDIA usó durante años un driver propietario; en 2022 abrió sus módulos del núcleo (recomendados por defecto desde 2024). AMD e Intel apoyan drivers de código abierto integrados en Linux desde hace años.
@ Un laboratorio de una universidad en Medellín usa la «RTX Ejemplo» en computadoras con Linux para enseñar CUDA. Instalan los módulos abiertos del núcleo de NVIDIA y el kit de CUDA, igual que en un centro de datos.
# Los módulos abiertos de NVIDIA | El 11 de mayo de 2022, NVIDIA publicó como código abierto los módulos del núcleo de su driver para Linux, con licencia doble GPL y MIT, para GPU desde la arquitectura Turing. En 2024 anunció que los módulos abiertos serían la opción por defecto para las GPU más nuevas. | Blog técnico de NVIDIA (mayo de 2022 y julio de 2024).
% Drivers gráficos en Linux | 2025 | Documentación de NVIDIA, AMD, Intel y del proyecto Mesa
| Fabricante | Driver principal | Tipo |
| NVIDIA | Driver de NVIDIA con módulos del núcleo abiertos | Mixto (núcleo abierto, modo usuario propietario) |
| NVIDIA (comunidad) | nouveau, NVK, Nova | Abierto |
| AMD | AMDGPU + Mesa (RADV) | Abierto |
| Intel | i915/Xe + Mesa (ANV) | Abierto |
~ «En Linux no se puede jugar.» Con Proton, miles de juegos de Windows funcionan.
~ «Las tarjetas NVIDIA no funcionan en Linux.» Funcionan, con el driver de NVIDIA o con drivers de la comunidad.
~ «NVIDIA abrió todo su driver.» Abrió los módulos del núcleo; la parte en modo usuario sigue cerrada.
* Explica en 6 líneas por qué el código abierto importa más en Linux que en Windows, y qué ventaja tienen AMD e Intel ahí. | En Linux, el núcleo se desarrolla en público y los drivers integrados se actualizan junto con él; un driver cerrado debe adaptarse por separado a cada versión y puede romperse. Los drivers abiertos pueden ser revisados y mejorados por la comunidad. AMD e Intel apoyan drivers abiertos integrados en Linux desde hace años, lo que facilita su uso en escritorio y juegos; NVIDIA abrió sus módulos del núcleo en 2022.
Q: ¿Qué es el software de código abierto? | Software gratis sin código | *Software cuyo código cualquiera puede ver, modificar y distribuir | Software solo para servidores | Un virus | Linux es un ejemplo.
Q: ¿Qué hizo NVIDIA en mayo de 2022? | Dejó Linux | *Publicó como código abierto sus módulos del núcleo para Linux | Compró Linux | Abrió todo CUDA | Para GPU desde Turing.
VF: AMD e Intel apoyan drivers de código abierto integrados en Linux desde hace años. | V | AMDGPU y Mesa en AMD; i915/Xe en Intel.
Q: ¿Qué es nouveau? | Un juego | *Un driver de código abierto para NVIDIA hecho por la comunidad mediante ingeniería inversa | Un tipo de monitor | Una distribución de Linux | Tenía menos rendimiento y funciones.
Q: ¿Qué hace Proton de Valve? | Enfría la GPU | *Permite ejecutar juegos de Windows en Linux traduciendo DirectX a Vulkan | Instala Windows | Mide FPS | Lo usa la Steam Deck.
= Linux es de código abierto y domina servidores e IA.
= NVIDIA usó un driver propietario por años; la comunidad creó nouveau.
= En 2022 NVIDIA abrió sus módulos del núcleo, recomendados desde 2024.
= AMD e Intel apoyan drivers abiertos integrados en Linux.
= Proton permite jugar juegos de Windows en Linux.
& Linux, código abierto, nouveau, NVK, módulos del núcleo, Mesa, Proton, Steam Deck
`]
  ],
  extra: `
Q: ¿Qué hace la caché de shaders? | Borra shaders | *Guarda los shaders ya compilados para no repetir el trabajo | Enfría la GPU | Guarda partidas | Reduce tirones en cargas posteriores.
VF: Windows Update puede instalar drivers gráficos, aunque suelen ser versiones más viejas que las de la página oficial. | V | Conviene usar la página de NVIDIA o la app.
Q: ¿Qué tipo de API es DirectX 11? | De bajo nivel | *De alto nivel, donde el controlador hace más trabajo | Una API de sonido | Un driver | DirectX 12 es de bajo nivel.
O: Ordena del nivel más alto al más bajo. | Juego ; Motor ; API ; Controlador ; Hardware | El juego está arriba y la GPU abajo.
Q: ¿Qué sistema operativo usa la gran mayoría de los centros de datos con GPU? | Windows | macOS | *Linux | Android | Por eso CUDA y los drivers de Linux son clave.
`
});
