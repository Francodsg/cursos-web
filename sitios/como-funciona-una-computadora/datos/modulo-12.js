// M12. Software, aplicaciones y archivos
registrarModulo({
  id: "m12", n: 12, nivel: 3, titulo: "Software, aplicaciones y archivos", quizMin: 25, quizN: 15,
  objetivo: "Entender qué es un programa y cómo se crea, cómo instalarlo y actualizarlo de forma segura, cómo organizar archivos y qué son las licencias, las aplicaciones web y las máquinas virtuales.",
  clave: "programa software aplicacion algoritmo lenguaje de programacion compilador interprete python instalar actualizar desinstalar archivo carpeta extension licencia software libre pirateria web nube maquina virtual emulador",
  actividades: ["Escribir el algoritmo «preparar un café» en pseudocódigo, con al menos una decisión y una repetición, y pedirle a alguien que lo siga al pie de la letra.", "Ordenar tu carpeta de Descargas: crear carpetas por tema, renombrar archivos con nombres claros y borrar instaladores que ya no necesitas.", "Mostrar las extensiones de archivo en tu sistema y revisar si hay algún archivo con doble extensión sospechosa."],
  ejemplos: ["El mismo programa «suma dos números» ocupa una línea en Python y varias instrucciones de lenguaje máquina.", "Un archivo llamado «factura.pdf.exe» parece un PDF si las extensiones están ocultas, pero es un programa que podría ser malicioso."],
  sims: ["S6"], calcs: [], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué extensión indica un programa ejecutable en Windows?", o: [".exe", ".jpg", ".txt", ".mp3"], c: 0, e: "Los .exe se ejecutan: ábrelos solo si confías en su origen.", lec: "12-6" },
    { t: "ord", p: "Ordena del más cercano al hardware al más cercano a la persona.", o: ["Lenguaje máquina", "Ensamblador", "Lenguaje de programación como Python", "Aplicación con interfaz gráfica"], e: "Cada nivel se traduce al de abajo.", lec: "12-2" },
    { t: "vf", p: "Un programa pirata puede incluir programas maliciosos escondidos.", c: true, e: "Es uno de sus principales riesgos.", lec: "12-7" }
  ],
  lecciones: [
    {
      id: "12-1", t: "¿Qué es un programa?", d: "Instrucciones guardadas; la app como receta.", min: 30,
      preg: "Cuando descargas una aplicación, ¿qué es exactamente lo que se guarda en tu equipo?",
      obj: ["Explicar qué es un programa y de qué está hecho.", "Distinguir el programa de sus datos.", "Explicar cómo se ejecuta un programa."],
      txt: `Un **[[programa]]** es un conjunto de **instrucciones** que le dicen a la computadora qué hacer, guardado en un archivo. Como una receta: no es el platillo, sino los pasos para prepararlo.

## De qué está hecho
Cuando instalas una aplicación, se guardan en el almacenamiento:
- El **archivo ejecutable**: las instrucciones en [[lenguaje máquina]] (en Windows, un archivo .exe; en Android, dentro de un paquete .apk).
- **Bibliotecas**: código compartido con funciones listas para usar (abrir archivos, dibujar ventanas, conectarse a internet).
- **Recursos**: imágenes, íconos, sonidos, textos en varios idiomas.
- **Configuración**: tus preferencias.

## Programa y datos
El programa es la receta; los **datos** son los ingredientes y el resultado. Un procesador de textos es el programa; tu ensayo es un archivo de datos. Puedes tener un solo programa y miles de documentos. Si desinstalas el programa, tus documentos siguen ahí (aunque no puedas abrirlos hasta tener un programa que los entienda).

## Qué pasa al ejecutarlo
1. Haces doble clic o tocas el ícono.
2. El sistema operativo crea un **proceso** (lección 11.3), le asigna memoria y copia el programa del almacenamiento a la RAM.
3. Carga las bibliotecas que necesita.
4. El procesador empieza a ejecutar sus instrucciones, una tras otra, a miles de millones por segundo.
5. El programa pide al sistema lo que necesita: mostrar ventanas, leer archivos, usar la red.

## Lo que hace un programa por dentro
Aunque sean enormes, todos los programas se construyen con unas pocas ideas:
- **Secuencia:** pasos uno tras otro.
- **Decisión:** «si pasa esto, haz aquello».
- **Repetición:** «repite mientras…».
- **Datos:** variables que guardan números, textos o listas.
- **Funciones:** bloques de pasos con nombre que se reutilizan.

¡Las mismas ideas de la máquina analítica de Babbage y del programa de Ada Lovelace!

?> Un navegador moderno o un sistema operativo tienen decenas de millones de líneas de instrucciones escritas por miles de personas.`,
      fig: "compilar", figTxt: "Un programa es una receta escrita para el procesador.",
      vida: "Cuando una app de tu celular «se actualiza», lo que cambia es el programa (la receta). Tus fotos, mensajes y configuraciones (los datos) normalmente se conservan.",
      ej: { enun: "Identifica programa y datos: una app de música, tu lista de reproducción, el archivo de una canción, el navegador, una página guardada.", pasos: ["Programas: la app de música y el navegador.", "Datos: la lista de reproducción, la canción y la página guardada."], res: "Dos programas y tres archivos de datos." },
      act: "Revisa en la configuración de tu celular cuánto ocupa una app y cuánto ocupan sus datos (almacenamiento de la app). Observa la diferencia entre «aplicación» y «datos».",
      err: ["Pensar que desinstalar un programa borra tus documentos.", "Creer que un programa «piensa»: sigue instrucciones.", "Confundir el ícono (un acceso directo) con el programa."],
      quiz: [
        { t: "om", p: "¿Qué es un programa?", o: ["Un conjunto de instrucciones guardadas en un archivo", "Un aparato físico", "Una foto", "Un cable"], c: 0, e: "Como una receta." },
        { t: "om", p: "¿Qué es un archivo de datos?", o: ["La información con que trabaja un programa, como tu ensayo", "Un procesador", "Un cargador", "El sistema operativo"], c: 0, e: "El programa es la receta; los datos, los ingredientes y el resultado." },
        { t: "om", p: "Al abrir un programa, el sistema lo copia…", o: ["Del almacenamiento a la RAM", "De la RAM a la impresora", "Del monitor al disco", "A la nube siempre"], c: 0, e: "Luego el procesador lo ejecuta." },
        { t: "vf", p: "Todos los programas usan secuencias, decisiones y repeticiones.", c: true, e: "Son las ideas básicas de la programación." },
        { t: "om", p: "¿Qué son las bibliotecas de un programa?", o: ["Código compartido con funciones listas para usar", "Libros en papel", "Carpetas de fotos", "Discos externos"], c: 0, e: "Evitan reescribir todo desde cero." }
      ],
      res: ["Un programa es un conjunto de instrucciones guardado en un archivo.", "Incluye ejecutable, bibliotecas, recursos y configuración.", "Los datos son distintos del programa y sobreviven a su desinstalación.", "Al ejecutarlo, se crea un proceso y se copia a la RAM.", "Todo programa usa secuencias, decisiones, repeticiones, datos y funciones."]
    },
    {
      id: "12-2", t: "Lenguajes de programación", d: "De Python al lenguaje máquina: compilador e intérprete.", min: 40,
      preg: "Si el procesador solo entiende lenguaje máquina, ¿por qué los programadores escriben en Python o JavaScript?",
      obj: ["Explicar qué es un lenguaje de programación.", "Distinguir compilador e intérprete.", "Reconocer lenguajes populares y sus usos."],
      txt: `Escribir programas en [[lenguaje máquina]] (ceros y unos) sería lentísimo y lleno de errores. Por eso existen los **[[lenguaje de programación|lenguajes de programación]]**: idiomas con reglas precisas, más parecidos al lenguaje humano, que luego se traducen al lenguaje de la máquina.

## Un mismo programa en varios niveles
**En Python** (fácil de leer):
\`total = 5 + 3\`
\`print(total)\`

**En ensamblador** (parecido a la CPU de juguete):
CARGAR_A 0 · CARGAR_B 1 · SUMAR · GUARDAR 2

**En lenguaje máquina:** solo ceros y unos que el procesador ejecuta directamente.

Cuanto más «alto» es el lenguaje, más fácil es para las personas y más trabajo de traducción hace la computadora.

## Compilador e intérprete
| | **[[Compilador]]** | **[[Intérprete]]** |
|---|---|---|
| Cómo traduce | Todo el programa de una vez, antes de ejecutarlo | Línea por línea, mientras se ejecuta |
| Resultado | Un ejecutable listo (.exe) | Necesita el intérprete cada vez |
| Velocidad | Muy rápida al ejecutar | Más lenta, pero cómoda para probar |
| Ejemplos | C, C++, Rust, Go | Python, JavaScript (en parte) |

Es como traducir un libro completo antes de publicarlo (compilador) frente a tener un intérprete que traduce mientras alguien habla (intérprete). Muchos lenguajes modernos combinan ambas ideas.

## El [[código fuente]]
El texto que escribe la persona programadora se llama **código fuente**. En el software libre, el código fuente es público y cualquiera puede leerlo.

## Lenguajes populares
| Lenguaje | Usos comunes |
|---|---|
| Python | Aprender, ciencia de datos, inteligencia artificial, automatización |
| JavaScript | Páginas web interactivas |
| Java y Kotlin | Aplicaciones Android, sistemas empresariales |
| C y C++ | Sistemas operativos, videojuegos, programas muy rápidos |
| C# | Videojuegos y aplicaciones de Windows |
| Swift | Aplicaciones de iPhone y Mac |
| SQL | Consultar bases de datos |

## Los errores
Los errores de un programa se llaman *bugs* («bichos»), en recuerdo de una polilla atrapada en una computadora antigua que el equipo de [Grace Hopper](#/personajes/hopper) anotó en su bitácora. Encontrar y corregir errores (depurar) es una parte enorme del trabajo de programar.

?> Si te interesa programar, Python es un excelente primer lenguaje: se lee casi como inglés sencillo y sirve para muchísimas cosas.`,
      fig: "compilar", figTxt: "El código fuente se traduce a lenguaje máquina.",
      vida: "Las páginas web que visitas traen programas en JavaScript que tu navegador interpreta: por eso los botones responden y los menús se despliegan sin recargar la página.",
      ej: { enun: "Escribe en pseudocódigo (y luego piensa cómo sería en Python) un programa que diga si un número es par o impar.", pasos: ["Pedir un número.", "Si el residuo de dividirlo entre 2 es 0, mostrar «par».", "Si no, mostrar «impar».", "En Python: `if numero % 2 == 0: print(\"par\") else: print(\"impar\")`"], res: "Una decisión basta para resolverlo." },
      act: "Ejecuta en la CPU de juguete el programa de suma y compáralo con la versión de una línea en Python de esta lección: ¿cuántas instrucciones necesitó la CPU?", sim: "S6",
      err: ["Pensar que hay que saber lenguaje máquina para programar.", "Creer que un lenguaje es «el mejor» para todo.", "Confundir el código fuente con el programa ejecutable."],
      quiz: [
        { t: "om", p: "¿Qué hace un compilador?", o: ["Traduce todo el programa a lenguaje máquina antes de ejecutarlo", "Ejecuta el programa línea por línea", "Dibuja la interfaz", "Borra errores solo"], c: 0, e: "Produce un ejecutable." },
        { t: "om", p: "¿Qué hace un intérprete?", o: ["Traduce y ejecuta línea por línea", "Fabrica chips", "Comprime archivos", "Instala controladores"], c: 0, e: "Como Python." },
        { t: "om", p: "¿Qué lenguaje se usa para hacer interactivas las páginas web?", o: ["JavaScript", "SQL", "Ensamblador", "COBOL"], c: 0, e: "El navegador lo ejecuta." },
        { t: "vf", p: "El código fuente es el texto que escribe la persona programadora.", c: true, e: "Luego se traduce." },
        { t: "om", p: "¿Cómo se llama encontrar y corregir errores de un programa?", o: ["Depurar", "Formatear", "Compilar", "Comprimir"], c: 0, e: "Los errores se llaman bugs." }
      ],
      res: ["Los lenguajes de programación son más fáciles de escribir que el lenguaje máquina.", "El código fuente se traduce al lenguaje de la máquina.", "El compilador traduce todo antes; el intérprete, línea por línea.", "Cada lenguaje se usa más en ciertas áreas; Python es ideal para empezar.", "Depurar es encontrar y corregir errores."]
    },
    {
      id: "12-3", t: "Tu primer algoritmo", d: "Pensar como computadora: pseudocódigo y diagramas de flujo.", min: 40,
      preg: "¿Podrías explicarle a alguien que nunca ha cocinado cómo hacer un café, sin que pueda preguntarte nada?",
      obj: ["Escribir un algoritmo con secuencia, decisión y repetición.", "Representarlo en pseudocódigo y en diagrama de flujo.", "Probar y corregir un algoritmo."],
      txt: `Un **[[algoritmo]]** es una lista **ordenada, precisa y finita** de pasos para resolver un problema. Antes de programar, se piensa el algoritmo.

## Las tres reglas de un buen algoritmo
1. **Preciso:** cada paso dice exactamente qué hacer, sin ambigüedad.
2. **Ordenado:** los pasos van en un orden que funciona.
3. **Finito:** termina en algún momento.

Una computadora no adivina: si el paso dice «pon agua», no sabe cuánta ni dónde. Hay que pensar como ella.

## Pseudocódigo
Es escribir el algoritmo en español sencillo, con estructura de programa, sin preocuparse por un lenguaje concreto:

INICIO
  Llenar la jarra con 250 ml de agua
  Encender la estufa
  MIENTRAS el agua no hierva
    Esperar 30 segundos
  FIN MIENTRAS
  Poner 2 cucharadas de café en la taza
  Servir el agua en la taza
  SI quieres azúcar ENTONCES
    Agregar 1 cucharada de azúcar
  FIN SI
  Mezclar
FIN

Aparecen las tres estructuras:
- **Secuencia:** pasos uno tras otro.
- **Repetición:** MIENTRAS… (un bucle).
- **Decisión:** SI… ENTONCES (una condición).

## Diagrama de flujo
Es el mismo algoritmo dibujado: óvalos para inicio y fin, rectángulos para acciones, rombos para decisiones y flechas para el orden. Ayuda a ver los caminos posibles de un vistazo.

## Probar el algoritmo
Una buena prueba es pedirle a alguien que lo siga **al pie de la letra**, como si fuera una computadora, sin rellenar huecos con sentido común. Así aparecen los errores:
- Pasos faltantes («¿y la taza de dónde sale?»).
- Orden equivocado.
- Bucles que nunca terminan («esperar mientras no hierva»… ¿y si se apaga la estufa?).

Corregir esos fallos es exactamente lo que hacen quienes programan: **depurar**.

## Algoritmos en la computadora
Ordenar una lista, buscar el camino más corto en un mapa, recomendar videos, comprimir una foto: todo son algoritmos. Algunos son famosos por ser muy eficientes, es decir, por resolver el problema con pocos pasos aun cuando los datos son enormes.

?> Pensar en algoritmos sirve para cualquier problema de la vida diaria, no solo para programar: organizar una mudanza también es un algoritmo.`,
      fig: "algoritmo", figTxt: "Diagrama de flujo con una repetición y una decisión.",
      vida: "Las instrucciones para armar un mueble, una receta o el procedimiento para sacar un trámite son algoritmos: cuando les falta un paso o son ambiguos, te equivocas igual que una computadora.",
      ej: { enun: "Escribe un algoritmo para encontrar el número mayor de una lista de calificaciones.", pasos: ["Guardar la primera calificación como «mayor».", "PARA cada calificación siguiente de la lista:", "SI la calificación es mayor que «mayor», ENTONCES «mayor» ← esa calificación.", "Al terminar la lista, mostrar «mayor»."], res: "Un algoritmo con repetición y decisión que funciona para listas de cualquier tamaño." },
      act: "Escribe tu algoritmo para «preparar un café» (o tu desayuno favorito) con al menos una decisión y una repetición. Pídele a alguien que lo siga literalmente y anota qué tuviste que corregir.",
      err: ["Dar por hecho pasos «obvios».", "Escribir bucles sin una condición para terminar.", "No probar el algoritmo antes de darlo por bueno."],
      quiz: [
        { t: "om", p: "¿Qué es un algoritmo?", o: ["Una lista ordenada, precisa y finita de pasos", "Un tipo de procesador", "Una canción", "Una contraseña"], c: 0, e: "Como una receta exacta." },
        { t: "om", p: "En pseudocódigo, ¿qué estructura representa «MIENTRAS el agua no hierva, esperar»?", o: ["Una repetición", "Una decisión", "Una secuencia", "Un error"], c: 0, e: "Es un bucle." },
        { t: "om", p: "En un diagrama de flujo, las decisiones se dibujan con…", o: ["Rombos", "Óvalos", "Círculos", "Estrellas"], c: 0, e: "Los óvalos son inicio y fin." },
        { t: "vf", p: "Un algoritmo debe terminar en algún momento.", c: true, e: "Debe ser finito." },
        { t: "om", p: "¿Cuál es una buena forma de probar un algoritmo?", o: ["Pedir a alguien que lo siga al pie de la letra", "No probarlo", "Escribirlo más rápido", "Borrarlo"], c: 0, e: "Así aparecen los pasos faltantes." }
      ],
      res: ["Un algoritmo es una lista ordenada, precisa y finita de pasos.", "Usa secuencia, decisión y repetición.", "El pseudocódigo lo escribe en español con estructura de programa.", "El diagrama de flujo lo dibuja con óvalos, rectángulos y rombos.", "Probar y corregir (depurar) es parte del proceso."]
    },
    {
      id: "12-4", t: "Tipos de software", d: "Sistema, aplicaciones, utilidades y firmware.", min: 25,
      preg: "El antivirus, el navegador, Windows y la UEFI son software. ¿Son del mismo tipo?",
      obj: ["Clasificar el software por su función.", "Reconocer ejemplos de cada tipo."],
      txt: `No todo el **[[software]]** es igual. Se suele clasificar según **para qué sirve** y **qué tan cerca del hardware** trabaja.

## Software de sistema
Hace funcionar la computadora y da servicios a los demás programas.
- El **[[sistema operativo]]** (Windows, Linux, macOS, Android).
- Los **[[controlador|controladores]]** de cada dispositivo.
- Los servicios que corren en segundo plano (red, impresión, actualizaciones).

## Firmware
Software grabado en chips de los aparatos, muy cercano al hardware: la [[UEFI]] de la placa, el firmware del SSD, del router, de la impresora o del control de videojuegos (lección 1.3). Se actualiza poco y con cuidado.

## Aplicaciones
Programas para tareas concretas de las personas ([[aplicación|aplicaciones]] o apps):
| Tipo | Ejemplos |
|---|---|
| Oficina | Procesador de textos, hoja de cálculo, presentaciones |
| Internet | Navegador, correo, mensajería, videollamadas |
| Multimedia | Reproductores, editores de foto, audio y video |
| Diseño | Dibujo, modelado 3D, arquitectura |
| Educación | Plataformas escolares, diccionarios, cursos |
| Entretenimiento | Videojuegos, música, series |
| Específicas | Contabilidad, punto de venta, programas médicos |

## Utilidades
Programas que ayudan a **mantener** el equipo: antivirus, compresores de archivos, programas de respaldo, limpiadores de disco, monitores de temperatura, administradores de contraseñas. Muchas vienen ya incluidas en el sistema operativo.

## Herramientas de desarrollo
Programas para crear programas: editores de código, compiladores, intérpretes, depuradores y bases de datos.

## Según cómo se usa
- **De escritorio:** se instalan y funcionan en tu equipo.
- **Móviles:** apps de celular y tablet.
- **Web:** se usan desde el navegador sin instalar nada (lección 12.8).

## ¿Por qué importa clasificarlo?
Saber de qué tipo es un programa te ayuda a decidir cómo cuidarlo: el software de sistema y el firmware se actualizan con más cuidado, las aplicaciones se instalan y quitan según las necesites, y las utilidades sirven para mantener el equipo sano. También te ayuda a buscar ayuda: no es lo mismo «falla el controlador» que «falla la aplicación».

?> Muchas aplicaciones existen en varias versiones: de escritorio, móvil y web, sincronizadas entre sí.`,
      fig: "capas", figTxt: "Del firmware cercano al hardware a las aplicaciones cercanas a ti.",
      vida: "En tu celular, la app de cámara es una aplicación, Android o iOS es el software de sistema y el programa interno del sensor de la cámara es firmware.",
      ej: { enun: "Clasifica: Linux, un juego, el controlador de la tarjeta gráfica, un compresor ZIP, la UEFI y un editor de video.", pasos: ["Sistema: Linux y el controlador de la gráfica.", "Firmware: la UEFI.", "Aplicaciones: el juego y el editor de video.", "Utilidad: el compresor ZIP."], res: "Dos de sistema, uno de firmware, dos aplicaciones y una utilidad." },
      act: "Haz una lista de 10 programas que tengas instalados y clasifícalos como sistema, aplicación o utilidad.",
      err: ["Pensar que el sistema operativo es una aplicación más.", "Instalar utilidades «milagrosas» que prometen acelerar el equipo.", "Olvidar que el firmware también se actualiza."],
      quiz: [
        { t: "om", p: "¿Qué tipo de software es un controlador?", o: ["Software de sistema", "Aplicación", "Videojuego", "Firmware de impresora siempre"], c: 0, e: "Ayuda al sistema a manejar un aparato." },
        { t: "om", p: "¿Qué es un antivirus?", o: ["Una utilidad", "Un sistema operativo", "Firmware", "Un lenguaje"], c: 0, e: "Ayuda a mantener el equipo." },
        { t: "om", p: "¿Cuál es un ejemplo de firmware?", o: ["La UEFI de la placa", "Un editor de fotos", "Un navegador", "Un documento"], c: 0, e: "Está grabado en un chip." },
        { t: "vf", p: "Una aplicación web se usa desde el navegador sin instalarla.", c: true, e: "Lección 12.8." },
        { t: "om", p: "Una hoja de cálculo es…", o: ["Una aplicación de oficina", "Un controlador", "Firmware", "Un sistema operativo"], c: 0, e: "Sirve a una tarea de la persona." }
      ],
      res: ["El software de sistema hace funcionar la computadora.", "El firmware está grabado en chips de los aparatos.", "Las aplicaciones sirven a tareas de las personas.", "Las utilidades ayudan a mantener el equipo.", "Hay programas de escritorio, móviles y web."]
    },
    {
      id: "12-5", t: "Instalar, actualizar y desinstalar bien", d: "Tiendas y sitios oficiales, versiones y permisos.", min: 35,
      preg: "Buscas un programa gratuito y aparecen diez sitios para descargarlo. ¿Cuál es el seguro?",
      obj: ["Instalar programas desde fuentes seguras.", "Mantener los programas actualizados.", "Desinstalar programas correctamente."],
      txt: `## Instalar con seguridad
La regla más importante para instalar cualquier [[programa]]: **descarga solo de fuentes oficiales**.
- **Tiendas oficiales:** Microsoft Store, App Store, Google Play o el gestor de software de tu distribución de Linux. Revisan las apps y se actualizan solas.
- **Sitio oficial del desarrollador:** escribe tú mismo la dirección o búscala con cuidado. Desconfía de los anuncios en los resultados del buscador: a veces imitan al sitio real.
- **Evita** los sitios de «descargas gratis» con muchos botones de «Descargar»: suelen incluir programas no deseados.

## Durante la instalación
- **Lee** cada pantalla. Muchos instaladores incluyen casillas marcadas para instalar **barras, programas o cambiar tu buscador**: desmárcalas.
- Elige la instalación **personalizada** si existe, para ver qué se instala.
- El aviso de «permitir cambios» es normal en un instalador que **tú** abriste (lección 11.6).
- En el celular, revisa los **permisos** que pide la app: ¿una linterna necesita tus contactos?

## Versiones
Los programas se identifican con números como **2.4.1**: el primero cambia con grandes novedades, el segundo con funciones nuevas y el tercero con correcciones. Las versiones **beta** son de prueba y pueden fallar.

## Actualizar
Las actualizaciones corrigen **errores** y, sobre todo, **fallas de seguridad**. Un programa viejo puede ser la puerta de entrada de un virus.
- Activa las actualizaciones automáticas del sistema, del navegador y de las apps.
- Actualiza también los programas que no se actualizan solos (algunos tienen la opción en su menú «Ayuda» o «Acerca de»).

## Desinstalar
- En Windows: Configuración → Aplicaciones → Aplicaciones instaladas → Desinstalar.
- En macOS: arrastrar la app a la papelera (o usar su desinstalador).
- En el celular: mantener presionado el ícono → Desinstalar.
- En Linux: desde el gestor de software.

No borres solo la carpeta del programa: deja restos y accesos rotos.

## Limpieza periódica
Una vez al año, revisa tus programas y desinstala los que no usas: liberas espacio, arranca más rápido y reduces riesgos.

?> Si un programa gratuito exige desactivar el antivirus para instalarse, no lo instales.`,
      fig: "escudo", figTxt: "Instalar desde fuentes oficiales es una capa de protección.",
      vida: "Muchas personas terminan con barras de herramientas extrañas en el navegador o con su página de inicio cambiada por haber dado «Siguiente, siguiente, siguiente» sin leer al instalar un programa gratuito.",
      ej: { enun: "Quieres instalar un reproductor de video gratuito. ¿Cómo lo haces con seguridad?", pasos: ["Búscalo en la tienda oficial de tu sistema; si no está, entra al sitio oficial del proyecto.", "Descarga el instalador y revisa que el nombre del archivo sea el esperado.", "Elige instalación personalizada y desmarca programas adicionales.", "Después de instalarlo, activa sus actualizaciones."], res: "Programa instalado sin extras no deseados y con actualizaciones." },
      act: "Revisa la lista de programas instalados en tu computadora o tu celular, desinstala uno que no uses y revisa que tus apps tengan las actualizaciones automáticas activadas.",
      err: ["Descargar de sitios de descargas con publicidad engañosa.", "Dar «Siguiente» sin leer.", "Desactivar las actualizaciones."],
      quiz: [
        { t: "om", p: "¿De dónde conviene instalar programas?", o: ["De tiendas o sitios oficiales", "De cualquier sitio con botón «Descargar»", "De un enlace por mensaje", "De una USB encontrada"], c: 0, e: "Reduce el riesgo de programas maliciosos." },
        { t: "om", p: "¿Qué debes hacer con las casillas que instalan barras o programas extra?", o: ["Desmarcarlas", "Dejarlas marcadas", "Ignorarlas", "Marcar más"], c: 0, e: "Lee cada pantalla del instalador." },
        { t: "vf", p: "Las actualizaciones corrigen fallas de seguridad.", c: true, e: "Un programa viejo puede ser una puerta de entrada." },
        { t: "om", p: "¿Cómo desinstalas correctamente en Windows?", o: ["Configuración → Aplicaciones → Desinstalar", "Borrando el ícono del escritorio", "Apagando la PC", "Vaciando la papelera"], c: 0, e: "Así no quedan restos." },
        { t: "om", p: "¿Qué indica que una versión es beta?", o: ["Que es de prueba y puede fallar", "Que es la más segura", "Que es de pago", "Que es antigua"], c: 0, e: "Úsala con precaución." }
      ],
      res: ["Descarga solo de tiendas y sitios oficiales.", "Lee el instalador y desmarca extras.", "Revisa los permisos que pide cada app.", "Mantén todo actualizado.", "Desinstala desde la configuración y elimina lo que no uses."]
    },
    {
      id: "12-6", t: "Archivos, carpetas y extensiones", d: ".docx, .jpg, .exe; organizar tu información.", min: 35,
      preg: "¿Por qué un archivo llamado «tarea.pdf.exe» puede ser peligroso?",
      obj: ["Explicar qué son las extensiones de archivo.", "Organizar archivos y carpetas con un buen sistema.", "Reconocer archivos peligrosos."],
      txt: `## Archivos y carpetas
Un **archivo** es un conjunto de datos guardado con un nombre: un documento, una foto, una canción, un programa. Las **[[carpeta|carpetas]]** agrupan archivos y otras carpetas, formando un **árbol**: el disco es la raíz, y de él cuelgan carpetas dentro de carpetas.

La **ruta** indica dónde está un archivo, por ejemplo: C:\\Usuarios\\Ana\\Documentos\\Escuela\\tarea.docx (Windows) o /home/ana/Documentos/tarea.odt (Linux).

## Las extensiones
La **[[extensión]]** son las letras después del último punto del nombre. Indica el **tipo** de archivo y con qué programa se abre:

| Extensión | Tipo |
|---|---|
| .docx, .odt, .pdf, .txt | Documentos |
| .xlsx, .ods, .csv | Hojas de cálculo |
| .jpg, .png, .gif, .webp | Imágenes |
| .mp3, .wav, .flac | Audio |
| .mp4, .mkv, .mov | Video |
| .zip, .rar, .7z | Comprimidos |
| .exe, .msi, .bat, .apk | Programas o instaladores |

## El truco de la doble extensión
Windows oculta las extensiones por omisión. Un archivo llamado **«tarea.pdf.exe»** se ve como «tarea.pdf», con un ícono que puede imitar al de un PDF… pero es un **programa** que se ejecutará al abrirlo. Es un truco muy usado para distribuir programas maliciosos (lección 14.2).

**Solución:** activa ver las extensiones (Explorador → Ver → Mostrar → Extensiones de nombre de archivo) y desconfía de cualquier documento que termine en .exe, .bat, .scr o .js.

## Organizar tus archivos
- Usa carpetas por **tema** o **proyecto**: Escuela → Matemáticas → 2026.
- Nombres **claros** y con fecha al principio para ordenarlos: 2026-11-30 Reporte de ciencias.docx.
- Evita «final», «final2», «ahora sí final»: usa versiones (v1, v2) o el historial de versiones de la nube.
- Vacía la carpeta **Descargas** con frecuencia: mueve lo que sirve y borra los instaladores ya usados.
- Guarda lo importante dentro de carpetas que se **respaldan** (lección 14.7).

## Buscar
Si no encuentras un archivo, usa la búsqueda del sistema por nombre, tipo o fecha. Un buen orden ahorra muchas búsquedas.

?> Cambiar la extensión de un archivo no lo convierte en otro tipo: renombrar «foto.jpg» a «foto.pdf» no la convierte en PDF, solo confunde al sistema.`,
      fig: "arbol", figTxt: "Las carpetas forman un árbol desde el disco.",
      vida: "Si te llega por correo «Factura.pdf.exe» o un ZIP con un archivo .exe dentro de alguien que no esperabas, no lo abras: es una de las formas más comunes de infección.",
      ej: { enun: "Tu carpeta de Descargas tiene 300 archivos revueltos. ¿Cómo la ordenas?", pasos: ["Ordena por tipo para ver juntos los instaladores, documentos e imágenes.", "Borra los instaladores de programas que ya instalaste.", "Mueve documentos y fotos a carpetas por tema en Documentos e Imágenes.", "Renombra los importantes con fecha y descripción."], res: "Una carpeta de Descargas casi vacía y tus archivos organizados." },
      act: "Activa ver las extensiones de archivo en tu sistema. Después ordena tu carpeta de Descargas siguiendo el ejemplo.",
      err: ["Ocultar las extensiones y abrir un .exe creyendo que es un documento.", "Guardar todo en el escritorio o en Descargas.", "Renombrar la extensión para «convertir» un archivo."],
      quiz: [
        { t: "om", p: "¿Qué indica la extensión de un archivo?", o: ["Su tipo y con qué programa se abre", "Su tamaño", "Su fecha", "Su dueño"], c: 0, e: "Las letras tras el último punto." },
        { t: "om", p: "¿Qué es en realidad «tarea.pdf.exe»?", o: ["Un programa ejecutable", "Un PDF", "Una foto", "Un archivo de texto"], c: 0, e: "La última extensión es la que cuenta." },
        { t: "om", p: "¿Cuál es una extensión de imagen?", o: [".png", ".docx", ".mp3", ".exe"], c: 0, e: "También .jpg, .gif y .webp." },
        { t: "vf", p: "Cambiar «foto.jpg» a «foto.pdf» la convierte en PDF.", c: false, e: "Solo cambia el nombre; el contenido sigue siendo una imagen." },
        { t: "om", p: "¿Qué nombre de archivo está mejor organizado?", o: ["2026-11-30 Reporte de ciencias.docx", "final2.docx", "asdf.docx", "nuevo documento.docx"], c: 0, e: "Fecha y descripción claras." }
      ],
      res: ["Los archivos guardan datos; las carpetas los organizan en un árbol.", "La extensión indica el tipo de archivo.", "La doble extensión (.pdf.exe) es un truco peligroso: muestra las extensiones.", "Organiza por tema, con nombres claros y fecha.", "Cambiar la extensión no convierte el archivo."]
    },
    {
      id: "12-7", t: "Licencias", d: "Libre, gratuito, de pago; los riesgos de la piratería.", min: 30,
      preg: "Si un programa es gratis, ¿puedes hacer con él lo que quieras?",
      obj: ["Distinguir los tipos de licencia más comunes.", "Explicar los riesgos de la piratería.", "Encontrar alternativas legales y gratuitas."],
      txt: `Cuando instalas un programa, aceptas una **[[licencia]]**: un permiso legal que dice qué puedes hacer con él (usarlo, copiarlo, modificarlo, venderlo).

## Tipos de licencia
| Tipo | Qué significa | Ejemplos |
|---|---|---|
| **De pago (propietario)** | Pagas por usarlo; no puedes copiarlo ni ver su código | Muchos programas de diseño, juegos |
| **Suscripción** | Pagas cada mes o año mientras lo uses | Paquetes de oficina en la nube, programas creativos |
| **Gratuito (freeware)** | Se usa sin pagar, pero el código no es público y puede tener limitaciones | Muchos navegadores y reproductores |
| **De prueba o «freemium»** | Gratis por un tiempo o con funciones básicas; se paga por más | Antivirus, editores, juegos |
| **[[Software libre]] y de código abierto** | Puedes usarlo, estudiarlo, modificarlo y compartirlo | Linux, LibreOffice, Firefox, GIMP, VLC |

## Gratis no siempre es libre
«Gratis» se refiere al **precio**. «Libre» se refiere a la **libertad**: poder ver y cambiar el código y compartirlo. Un programa puede ser gratis pero no libre, y en teoría uno libre podría venderse.

## La piratería
Usar programas de pago sin pagarlos («crackeados» o con «activadores») es ilegal en la mayoría de los países y, además, **peligroso**:
- Los archivos «crackeados» son una de las formas más comunes de distribuir **programas maliciosos**: robo de contraseñas, minería oculta, ransomware.
- Muchos piden **desactivar el antivirus**, lo cual ya es una señal de alarma.
- No reciben **actualizaciones** de seguridad.
- Si te descubren en una empresa o escuela, puede haber sanciones.

## Alternativas legales y gratuitas
| Necesidad | Alternativa libre o gratuita |
|---|---|
| Oficina | LibreOffice, suites de oficina web gratuitas |
| Edición de imágenes | GIMP, Krita |
| Edición de video | Kdenlive, Shotcut |
| Modelado 3D | Blender |
| Reproductor de video | VLC |
| Sistema operativo | Linux |

Además, muchas empresas ofrecen **licencias educativas** gratuitas o baratas para estudiantes y docentes.

## Contenido y derechos de autor
Lo mismo aplica a música, películas, libros e imágenes: tienen derechos de autor. Busca contenido con licencias que permitan su uso, como **Creative Commons** o de dominio público, y cita a los autores.

?> Antes de pagar por un programa, busca si existe una alternativa libre o una licencia educativa: a menudo son excelentes.`,
      fig: "escudo", figTxt: "Usar software legal también es una capa de seguridad.",
      vida: "Muchos de los programas que se usan en estudios de animación, en universidades y en empresas son software libre: Blender, por ejemplo, se ha usado en producciones de cine.",
      ej: { enun: "Necesitas editar video para un trabajo escolar y no tienes presupuesto. ¿Qué haces?", pasos: ["Descarta versiones piratas por legalidad y seguridad.", "Busca alternativas libres: Kdenlive o Shotcut.", "Revisa si tu escuela tiene licencias educativas de algún programa.", "Descarga desde el sitio oficial."], res: "Usas un editor libre o con licencia educativa, legal y seguro." },
      act: "Elige un programa de pago que te interese y busca una alternativa libre o gratuita. Compara qué funciones tiene cada una.",
      err: ["Pensar que gratis significa libre.", "Descargar programas «crackeados» y desactivar el antivirus.", "Usar imágenes o música ajenas sin revisar su licencia."],
      quiz: [
        { t: "om", p: "¿Qué permite el software libre?", o: ["Usarlo, estudiarlo, modificarlo y compartirlo", "Solo usarlo un mes", "Nada sin pagar", "Solo verlo"], c: 0, e: "Libre se refiere a libertad." },
        { t: "om", p: "¿Cuál es un riesgo de los programas pirata?", o: ["Pueden traer programas maliciosos escondidos", "Son más rápidos", "Tienen mejores actualizaciones", "Ninguno"], c: 0, e: "Además no se actualizan." },
        { t: "vf", p: "Gratis y libre significan exactamente lo mismo.", c: false, e: "Gratis es el precio; libre, la libertad." },
        { t: "om", p: "¿Cuál es una alternativa libre para modelado 3D?", o: ["Blender", "Un antivirus", "Un navegador", "Un reproductor de audio"], c: 0, e: "Es muy potente." },
        { t: "om", p: "Un programa que pide desactivar el antivirus para instalarse es…", o: ["Una señal de alarma", "Normal", "Más seguro", "Recomendable"], c: 0, e: "No lo instales." }
      ],
      res: ["Una licencia dice qué puedes hacer con un programa.", "Hay licencias de pago, suscripción, gratuitas, de prueba y libres.", "Gratis no es lo mismo que libre.", "La piratería es ilegal y una fuente común de virus.", "Existen excelentes alternativas libres y licencias educativas."]
    },
    {
      id: "12-8", t: "Aplicaciones web y en la nube", d: "El navegador como plataforma.", min: 30,
      preg: "Escribes un documento en el navegador y lo sigues en el celular sin instalar nada. ¿Dónde está el programa?",
      obj: ["Explicar qué es una aplicación web.", "Comparar aplicaciones web y de escritorio.", "Usarlas con seguridad."],
      txt: `Una **aplicación web** es un programa que se usa **desde el [[navegador]]**, sin instalarlo: correo web, documentos en línea, plataformas escolares, mapas, redes sociales, tiendas.

## Cómo funciona
Una aplicación web tiene dos partes:
- **En tu navegador** (el «cliente»): la página y su código JavaScript, que muestran la interfaz y responden a tus clics.
- **En un [[servidor]]** (el «servidor»): guarda los datos (tus documentos, tu correo) y hace los trabajos pesados.

Se comunican por internet con **[[HTTPS]]** (lección 13.9). Por eso puedes empezar un documento en la computadora de la escuela y seguirlo en tu celular: los datos están en la **[[nube]]**.

## Ventajas
- **Sin instalar** ni actualizar: siempre usas la versión más reciente.
- **Desde cualquier equipo** con navegador.
- **Colaboración** en tiempo real: varias personas editando el mismo archivo.
- **Funciona en equipos modestos**: el servidor hace parte del trabajo.

## Desventajas
- Dependen de **internet** (aunque algunas tienen modo sin conexión).
- Tus datos están en **servidores de otra empresa** (privacidad).
- Para tareas muy pesadas (edición de video profesional, juegos exigentes) las de escritorio suelen ir mejor.
- Si el servicio cambia sus condiciones o cierra, puedes perder acceso.

## Aplicaciones web progresivas
Algunas aplicaciones web se pueden «instalar» desde el navegador: aparecen con su ícono, abren en su propia ventana e incluso funcionan sin conexión. Por dentro siguen siendo páginas web.

## Seguridad
- Revisa que la dirección sea la **correcta** y tenga el candado de HTTPS.
- Usa contraseñas únicas y **verificación en dos pasos** (lección 14.6).
- **Cierra sesión** en computadoras compartidas o públicas.
- Revisa qué **aplicaciones de terceros** tienen acceso a tu cuenta y quita las que no uses.

?> Los navegadores modernos son casi sistemas operativos: ejecutan programas, guardan datos, usan la cámara y el micrófono con permiso y aceleran gráficos con la GPU.`,
      fig: "nube", figTxt: "La aplicación web vive entre tu navegador y los servidores.",
      vida: "Si usas una computadora de una biblioteca o un cibercafé para entrar a tu correo, cierra sesión al terminar y no aceptes «recordar contraseña»: la siguiente persona podría entrar a tu cuenta.",
      ej: { enun: "Tu equipo escolar debe hacer una presentación en conjunto y cada quien tiene una computadora distinta. ¿Qué usan?", pasos: ["Una aplicación web de presentaciones con documentos compartidos.", "Una persona crea el archivo y comparte el enlace con permiso de edición.", "Cada quien trabaja en sus diapositivas a la vez.", "El historial de versiones permite recuperar cambios."], res: "Una aplicación web colaborativa evita mandar archivos de un lado a otro." },
      act: "Revisa en la configuración de seguridad de tu cuenta principal (correo) qué aplicaciones y dispositivos tienen acceso. Cierra las sesiones que no reconozcas.",
      err: ["Dejar la sesión abierta en una computadora compartida.", "Confiar en una página sin revisar la dirección.", "Pensar que las aplicaciones web no guardan datos."],
      quiz: [
        { t: "om", p: "¿Dónde se usa una aplicación web?", o: ["En el navegador", "Solo en la UEFI", "En la impresora", "En la fuente de poder"], c: 0, e: "Sin instalar nada." },
        { t: "om", p: "¿Dónde se guardan normalmente los datos de una aplicación web?", o: ["En servidores (la nube)", "En el monitor", "En la pila CMOS", "En la caché L1"], c: 0, e: "Por eso puedes seguir desde otro equipo." },
        { t: "om", p: "¿Cuál es una desventaja de las aplicaciones web?", o: ["Dependen de internet", "Hay que instalarlas siempre", "No permiten colaborar", "Solo funcionan en un equipo"], c: 0, e: "Algunas tienen modo sin conexión." },
        { t: "vf", p: "En una computadora pública conviene cerrar sesión al terminar.", c: true, e: "Así nadie más entra a tu cuenta." },
        { t: "om", p: "¿Qué protocolo seguro usan las aplicaciones web?", o: ["HTTPS", "FTP sin cifrar", "SATA", "HDMI"], c: 0, e: "El navegador muestra un candado." }
      ],
      res: ["Una aplicación web se usa desde el navegador sin instalar.", "Tiene una parte en tu navegador y otra en servidores.", "Ventajas: acceso desde cualquier lugar, sin actualizar y colaborativa.", "Desventajas: depende de internet y tus datos están en otra empresa.", "Revisa la dirección, usa verificación en dos pasos y cierra sesión."]
    },
    {
      id: "12-9", t: "Máquinas virtuales y emuladores", d: "Una computadora dentro de otra.", min: 30,
      preg: "¿Es posible tener Linux funcionando dentro de una ventana de Windows, sin tocar tu disco?",
      obj: ["Explicar qué es una máquina virtual.", "Distinguir máquina virtual y emulador.", "Identificar usos y requisitos."],
      txt: `## Máquina virtual
Una **[[máquina virtual]]** es una **computadora simulada** que funciona dentro de tu computadora real, en una ventana. Tiene su propio sistema operativo, su disco (un archivo grande en tu disco real), su RAM (una parte de la tuya) y su red. Para ese sistema, todo parece hardware real.

Un programa llamado **hipervisor** (como VirtualBox, VMware o Hyper-V) crea y administra las máquinas virtuales. Los procesadores modernos tienen funciones de **virtualización** que la hacen casi tan rápida como el equipo real (a veces hay que activarlas en la [[UEFI]]).

## Usos
- **Aprender y probar** otro sistema operativo (por ejemplo, Linux) sin riesgo (lección 11.10).
- **Probar programas** sospechosos o de prueba aislados de tu sistema.
- Usar un **programa antiguo** que solo funciona en un sistema viejo.
- En la **nube**: los servidores ejecutan muchísimas máquinas virtuales de distintos clientes en una misma computadora física (lección 17.4).

## Instantáneas
Puedes guardar una **instantánea** del estado de la máquina virtual y volver a ella cuando quieras: si rompes algo experimentando, regresas en segundos. ¡Ideal para aprender!

## Requisitos
Una máquina virtual usa recursos reales: si le das 4 GB de RAM, tu sistema tiene 4 GB menos mientras funciona. Para que vaya bien:
- 16 GB de RAM o más en el equipo real.
- Espacio en disco (20–50 GB por máquina).
- Un procesador con virtualización activada.

## Emuladores
Un **[[emulador]]** imita una máquina **distinta** a la tuya, por ejemplo una consola de videojuegos antigua o un procesador de otra arquitectura (ARM en una PC x86). Tiene que **traducir cada instrucción**, así que necesita mucha más potencia que la máquina original. Los desarrolladores de apps usan emuladores de celulares para probar sus programas en la computadora.

| | Máquina virtual | Emulador |
|---|---|---|
| Qué imita | Una computadora de la misma arquitectura | Una máquina diferente |
| Velocidad | Casi como la real | Más lenta, traduce instrucciones |
| Ejemplo | Linux dentro de Windows | Una consola antigua en tu PC |

## Contenedores
En servidores se usan también **contenedores**: en lugar de simular una computadora completa, aíslan programas compartiendo el mismo núcleo. Son más ligeros que las máquinas virtuales.

?> Los emuladores son legales, pero las copias de juegos o sistemas que se ejecutan en ellos tienen derechos de autor: usa solo las que te pertenecen legalmente.`,
      fig: "capas", figTxt: "La máquina virtual es una computadora completa dentro de otra.",
      vida: "Si quieres aprender Linux, crea una máquina virtual con una distribución: puedes romper lo que quieras, volver a una instantánea y tu Windows queda intacto.",
      ej: { enun: "Tu PC tiene 16 GB de RAM y quieres una máquina virtual con Linux. ¿Cuánta RAM le asignas?", pasos: ["Tu sistema necesita su propia RAM para funcionar bien (al menos 6–8 GB).", "Linux de escritorio funciona cómodo con 4 GB.", "Asigna 4 GB y 2 núcleos; quedan 12 GB para tu sistema."], res: "Unos 4 GB de RAM y 2 núcleos para la máquina virtual." },
      act: "Revisa en el Administrador de tareas → Rendimiento → CPU si dice «Virtualización: habilitada». Si quieres, instala un hipervisor gratuito y crea tu primera máquina virtual.",
      err: ["Asignar a la máquina virtual casi toda la RAM del equipo.", "Creer que lo que pasa en la máquina virtual nunca puede afectar al equipo real (los archivos compartidos sí pueden).", "Confundir emulador y máquina virtual."],
      quiz: [
        { t: "om", p: "¿Qué es una máquina virtual?", o: ["Una computadora simulada dentro de otra", "Un robot", "Un servidor físico", "Un juego"], c: 0, e: "Tiene su propio sistema operativo." },
        { t: "om", p: "¿Cómo se llama el programa que crea máquinas virtuales?", o: ["Hipervisor", "Compilador", "Navegador", "Antivirus"], c: 0, e: "Por ejemplo VirtualBox." },
        { t: "om", p: "¿Qué hace un emulador?", o: ["Imita una máquina distinta traduciendo sus instrucciones", "Enfría el procesador", "Comprime archivos", "Imprime"], c: 0, e: "Por eso es más lento." },
        { t: "vf", p: "Una instantánea permite volver a un estado anterior de la máquina virtual.", c: true, e: "Ideal para experimentar." },
        { t: "om", p: "¿Qué recurso real usa una máquina virtual?", o: ["RAM, procesador y disco del equipo real", "Ninguno", "Solo internet", "Solo la pantalla"], c: 0, e: "Lo que le asignes se resta al sistema." }
      ],
      res: ["Una máquina virtual es una computadora simulada en una ventana.", "Un hipervisor la crea y la administra.", "Sirve para aprender, probar y aislar programas.", "Usa RAM, procesador y disco reales.", "Un emulador imita otra arquitectura y es más lento."]
    }
  ]
});
