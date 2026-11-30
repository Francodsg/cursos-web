// M11. El arranque y el sistema operativo (Windows y Linux)
registrarModulo({
  id: "m11", n: 11, nivel: 3, titulo: "El arranque y el sistema operativo (Windows y Linux)", quizMin: 30, quizN: 20,
  objetivo: "Explicar qué pasa al encender la computadora, qué hace el sistema operativo y usar lo básico de Windows y Linux.",
  clave: "arranque post uefi gestor de arranque sistema operativo kernel nucleo proceso multitarea permisos administrador windows linux terminal macos android ios instalar usb maquina virtual",
  actividades: ["Practicar en la [terminal Linux simulada](#/simulacion/S17) los comandos ls, cd, mkdir, cat y pwd.", "Abrir el Administrador de tareas y cerrar un programa que no responde con «Finalizar tarea».", "Ver en el [planificador de procesos](#/simulacion/S13) cómo cambian los tiempos al acortar o alargar los turnos."],
  ejemplos: ["El arranque de una PC con SSD toma unos 10 a 20 segundos: POST, UEFI, gestor de arranque, núcleo, servicios y escritorio.", "Una computadora «sin nada abierto» puede tener más de 200 procesos en marcha: servicios del sistema, antivirus, actualizaciones y controladores."],
  sims: ["S13", "S17"], calcs: [], gen: [],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena los pasos del arranque.", o: ["Presionas el botón y la fuente entrega energía", "La UEFI hace el POST", "La UEFI busca el disco de arranque", "El gestor de arranque carga el núcleo", "El sistema inicia servicios y muestra el escritorio"], e: "Del botón al escritorio.", lec: "11-1" },
    { t: "om", p: "¿Qué comando de Linux muestra en qué carpeta estás?", o: ["pwd", "ls", "cd", "mkdir"], c: 0, e: "Viene del inglés *print working directory*: «mostrar carpeta actual».", lec: "11-8" },
    { t: "vf", p: "Android usa el núcleo Linux.", c: true, e: "Aunque su interfaz y sus aplicaciones son distintas a las de Linux de escritorio.", lec: "11-9" }
  ],
  lecciones: [
    {
      id: "11-1", t: "¿Qué pasa al presionar el botón de encendido?", d: "POST, UEFI, gestor de arranque y carga del sistema.", min: 40,
      preg: "Al encender, la RAM está vacía y el procesador no sabe nada. ¿Cómo llega la computadora hasta tu escritorio?",
      obj: ["Describir los pasos del arranque.", "Explicar el papel de la UEFI y del gestor de arranque.", "Interpretar fallas según el paso donde se detiene."],
      txt: `El **[[arranque]]** es una carrera de relevos: cada etapa prepara el terreno y le pasa el control a la siguiente.

## 1. Energía
Al presionar el botón, la placa le avisa a la [[fuente de poder]], que enciende y comprueba sus voltajes. Cuando son estables, envía una señal de «energía correcta» y el procesador despierta.

## 2. La UEFI y el POST
El procesador empieza a ejecutar instrucciones desde una dirección fija que apunta al chip flash de la [[UEFI]]. La UEFI hace el **[[POST]]** (autoprueba de encendido): revisa que haya procesador, memoria RAM y tarjeta de video, e inicializa la RAM y los dispositivos. Si algo falla, avisa con **pitidos** o **luces** en la placa (lección 16.6).

## 3. Buscar el sistema
La UEFI revisa el **orden de arranque** configurado y busca en los discos una partición especial de arranque (la partición EFI). Ahí encuentra el **[[gestor de arranque]]**.

## 4. El gestor de arranque
Es un programa pequeño que **carga el núcleo** del sistema operativo en la RAM. Si tienes varios sistemas (por ejemplo Windows y Linux), muestra un menú para elegir. En Windows se llama Windows Boot Manager; en Linux, a menudo GRUB.

## 5. El núcleo
El **[[kernel|núcleo]]** del sistema operativo toma el control: detecta el hardware, carga los **controladores**, organiza la memoria y arranca los primeros procesos.

## 6. Servicios y escritorio
El sistema inicia sus **servicios** (red, sonido, actualizaciones, antivirus), muestra la pantalla de inicio de sesión y, cuando entras, carga tu escritorio y los programas de inicio.

| Paso | Tiempo aproximado con SSD |
|---|---|
| Energía, UEFI y POST | 3–10 s |
| Gestor de arranque y núcleo | 1–3 s |
| Servicios y escritorio | 3–15 s |

## Pistas según dónde se detiene
- **Nada enciende:** energía (cable, fuente, botón).
- **Enciende pero no da imagen o pita:** falla en el POST (RAM, tarjeta gráfica, procesador).
- **Mensaje «no se encontró sistema»:** problema con el disco o el orden de arranque.
- **Se queda en el logotipo del sistema o se reinicia:** problema del sistema operativo o de un controlador.

?> El «inicio rápido» de Windows no apaga del todo el núcleo: lo hiberna para arrancar antes. Por eso, para resolver algunos problemas, conviene usar «Reiniciar» en lugar de apagar y encender.`,
      fig: "arranque", figTxt: "Del botón de encendido al escritorio, paso a paso.",
      vida: "Cuando una PC muestra el mensaje *Reboot and select proper boot device* («reinicia y elige un dispositivo de arranque»), está diciendo que la UEFI no encontró ningún sistema en los discos: puede ser un disco desconectado o una USB olvidada que tiene prioridad en el orden de arranque.",
      ej: { enun: "Tu PC enciende, muestra el logotipo del fabricante y luego dice que no encuentra un sistema. ¿En qué paso está el problema?", pasos: ["La energía funciona (enciende).", "El POST pasó (muestra el logotipo, hay imagen).", "Falla al buscar el sistema: paso 3.", "Revisa que no haya una USB conectada y que el SSD aparezca en la UEFI y sea el primero del orden de arranque."], res: "El problema está en la búsqueda del disco de arranque." },
      act: "Enciende tu computadora y cronometra cuánto tarda desde el botón hasta el logotipo del sistema y hasta el escritorio. Observa qué pasos alcanzas a distinguir.",
      err: ["Pensar que el sistema operativo es lo primero que se ejecuta.", "Dejar una memoria USB conectada que confunde el orden de arranque.", "Apagar a la fuerza durante una actualización del sistema."],
      quiz: [
        { t: "om", p: "¿Qué es lo primero que se ejecuta al encender?", o: ["La UEFI de la placa", "El navegador", "Windows", "El antivirus"], c: 0, e: "Está en un chip flash de la placa." },
        { t: "om", p: "¿Qué es el POST?", o: ["La autoprueba de encendido del hardware", "Un mensaje de redes sociales", "Un tipo de RAM", "Una carpeta"], c: 0, e: "Revisa procesador, RAM y video." },
        { t: "om", p: "¿Qué carga el núcleo del sistema en la RAM?", o: ["El gestor de arranque", "El mouse", "La fuente", "El monitor"], c: 0, e: "Puede mostrar un menú si hay varios sistemas." },
        { t: "vf", p: "Si la PC pita y no da imagen, el problema suele estar en el POST.", c: true, e: "RAM, gráfica o procesador." },
        { t: "om", p: "¿Qué hace el núcleo al arrancar?", o: ["Detecta el hardware, carga controladores y arranca procesos", "Imprime una página", "Formatea el disco", "Apaga la pantalla"], c: 0, e: "Toma el control del equipo." }
      ],
      res: ["El arranque es una carrera de relevos.", "La UEFI hace el POST y busca el disco de arranque.", "El gestor de arranque carga el núcleo.", "El núcleo carga controladores, servicios y el escritorio.", "Según dónde se detiene, sabes qué revisar."]
    },
    {
      id: "11-2", t: "¿Qué es un sistema operativo?", d: "El administrador del edificio.", min: 30,
      preg: "Si cada programa hablara directamente con el hardware, ¿qué pasaría cuando dos quisieran usar la impresora al mismo tiempo?",
      obj: ["Explicar qué es y qué hace un sistema operativo.", "Nombrar los sistemas operativos más comunes."],
      txt: `El **[[sistema operativo]]** es el software que **administra el hardware** y ofrece servicios a los programas y a ti. Sin él, cada programa tendría que saber manejar cada modelo de disco, pantalla o impresora, y pelearían entre sí por usarlos.

## El administrador del edificio
Imagina un edificio de departamentos:
- Los **departamentos** son los programas.
- Las **instalaciones comunes** (elevador, agua, luz, cuarto de lavado) son el hardware: procesador, memoria, discos, red.
- El **administrador** es el sistema operativo: reparte turnos, asigna espacios, cuida que nadie entre al departamento de otro y resuelve los problemas.

## Sus tareas principales
| Tarea | Qué hace |
|---|---|
| Procesos | Arranca, pausa y termina programas; reparte el procesador |
| Memoria | Asigna RAM a cada programa y evita que se invadan |
| Archivos | Organiza carpetas y archivos en los discos |
| Dispositivos | Maneja periféricos a través de los controladores |
| Seguridad | Usuarios, contraseñas, permisos |
| Interfaz | Escritorio, ventanas, menús, o una terminal de comandos |
| Red | Conexiones por cable, wifi y bluetooth |

## Los más comunes
| Sistema | Dónde |
|---|---|
| Windows | La mayoría de las PC de escritorio y laptops |
| macOS | Computadoras Mac de Apple |
| [[Linux]] | Servidores, supercomputadoras, muchas PC y aparatos |
| Android | La mayoría de los celulares y tablets (núcleo Linux) |
| iOS / iPadOS | iPhone y iPad |
| ChromeOS | Chromebooks |

Los aparatos embebidos pequeños usan sistemas sencillos o ninguno: su programa corre directamente sobre el hardware.

## Interfaz gráfica y de comandos
- **Interfaz gráfica:** ventanas, íconos y mouse o pantalla táctil. Fácil de aprender.
- **Línea de comandos ([[terminal]]):** escribes órdenes. Más difícil al principio, pero muy potente para automatizar tareas y administrar servidores (lección 11.8).

## Versiones y actualizaciones
Los sistemas operativos se **actualizan** continuamente para corregir fallas de seguridad, errores y agregar funciones. Mantenerlos al día es una de las mejores defensas (lección 14.3). Cuando una versión deja de recibir actualizaciones («fin de soporte»), conviene cambiarla.

?> El sistema operativo también es software: ocupa espacio en el disco (de 15 a 40 GB) y memoria RAM mientras funciona.`,
      fig: "so", figTxt: "El sistema operativo está entre los programas y el hardware.",
      vida: "Cuando en tu celular le das o le niegas permiso a una app para usar la cámara, es el sistema operativo (el administrador del edificio) quien hace cumplir esa decisión.",
      ej: { enun: "Dos programas quieren imprimir a la vez. ¿Qué hace el sistema operativo?", pasos: ["Recibe las dos peticiones.", "Las pone en la cola de impresión, una detrás de otra.", "Envía la primera al controlador de la impresora y, al terminar, la segunda."], res: "El sistema ordena el acceso al aparato para que no se mezclen las hojas." },
      act: "Averigua qué sistema operativo y qué versión tienen tu computadora y tu celular (Configuración → Información). Revisa si tienen actualizaciones pendientes.",
      err: ["Confundir el sistema operativo con la computadora o con el navegador.", "Usar un sistema sin soporte de actualizaciones.", "Pensar que la terminal es «para hackers»: es otra forma de dar órdenes."],
      quiz: [
        { t: "om", p: "¿Qué hace el sistema operativo?", o: ["Administra el hardware y da servicios a los programas", "Solo muestra el fondo de pantalla", "Solo navega por internet", "Fabrica piezas"], c: 0, e: "Es el administrador del edificio." },
        { t: "om", p: "¿Qué sistema operativo usa la mayoría de los celulares?", o: ["Android", "Windows", "MS-DOS", "macOS"], c: 0, e: "Basado en el núcleo Linux." },
        { t: "om", p: "¿Cuál NO es tarea del sistema operativo?", o: ["Fabricar la tarjeta madre", "Repartir la memoria", "Organizar archivos", "Manejar permisos"], c: 0, e: "La fabricación es hardware." },
        { t: "vf", p: "Mantener el sistema operativo actualizado mejora la seguridad.", c: true, e: "Las actualizaciones corrigen fallas." },
        { t: "om", p: "¿Qué es una interfaz de línea de comandos?", o: ["Dar órdenes escribiendo texto", "Una ventana con íconos", "Un mouse especial", "Un cable"], c: 0, e: "Se usa en la terminal." }
      ],
      res: ["El sistema operativo administra el hardware y da servicios a los programas.", "Gestiona procesos, memoria, archivos, dispositivos, seguridad y red.", "Los más comunes son Windows, macOS, Linux, Android e iOS.", "Hay interfaz gráfica y de línea de comandos.", "Mantenerlo actualizado es clave para la seguridad."]
    },
    {
      id: "11-3", t: "El núcleo y los procesos", d: "Programas en ejecución.", min: 40,
      preg: "¿Cuál es la diferencia entre el ícono de un programa y el programa cuando lo abres?",
      obj: ["Explicar qué es el núcleo.", "Distinguir programa y proceso.", "Usar el Administrador de tareas para ver y cerrar procesos."],
      txt: `## El núcleo (kernel)
El **[[kernel|núcleo]]** es la parte central del sistema operativo: el único que habla directamente con el hardware y tiene **todos los permisos**. Todo lo demás (el escritorio, los programas, incluso muchas herramientas del sistema) funciona «encima» de él y le pide lo que necesita.

El procesador tiene **dos modos**:
- **Modo núcleo:** puede hacer cualquier cosa. Solo el núcleo y los controladores lo usan.
- **Modo usuario:** permisos limitados. Ahí funcionan los programas.

Si un programa necesita algo (leer un archivo, enviar datos por la red), hace una **llamada al sistema**: le pide al núcleo que lo haga por él. Así, un programa con errores no puede tumbar todo el equipo… al menos en teoría.

## Programa y proceso
- Un **programa** es un archivo en el disco con instrucciones: una receta guardada en la alacena.
- Un **[[proceso]]** es un programa **en ejecución**: la receta mientras se cocina, con sus ingredientes en la mesa (su memoria), el paso en que va (su contador de programa) y sus recursos abiertos.

Puedes abrir el mismo programa varias veces: habrá varios procesos. Y un programa grande, como un navegador, crea **muchos procesos**: uno para cada pestaña, para que si una falla no arrastre a las demás.

## Lo que el núcleo sabe de cada proceso
- Un número de identificación (PID).
- Su memoria asignada.
- Su estado: ejecutándose, listo, esperando (por ejemplo, datos del disco) o detenido.
- Su prioridad y su usuario.

## El Administrador de tareas
En Windows (Ctrl + Mayús + Esc) muestra todos los procesos y cuánto procesador, memoria, disco y red usa cada uno. Desde ahí puedes:
- Ver qué está volviendo lenta la computadora.
- **Finalizar** un programa que no responde.
- Revisar qué arranca con el sistema (pestaña Inicio).
En macOS existe el Monitor de actividad y en Linux, el Monitor del sistema o el comando top.

?> Una computadora «sin nada abierto» tiene más de 100 o 200 procesos: servicios del sistema, controladores, antivirus, actualizaciones, sincronización con la nube. Es normal.`,
      fig: "so", figTxt: "Los programas piden al núcleo lo que necesitan del hardware.",
      vida: "Si una pestaña del navegador se cuelga con una página pesada, solo esa pestaña muestra error y las demás siguen funcionando: cada una es un proceso separado.",
      ej: { enun: "Un programa no responde y la ventana no se cierra. ¿Qué haces?", pasos: ["Espera unos segundos por si está ocupado.", "Abre el Administrador de tareas con Ctrl + Mayús + Esc.", "Busca el programa en la lista («No responde»).", "Selecciónalo y pulsa «Finalizar tarea»."], res: "El sistema termina el proceso y libera su memoria; pierdes lo que no estaba guardado." },
      act: "Abre el Administrador de tareas y cuenta cuántos procesos hay. Ordénalos por CPU y por memoria. Abre tres pestañas del navegador y observa cuántos procesos nuevos aparecen.",
      err: ["Finalizar procesos del sistema que no conoces: puede reiniciarse o fallar.", "Confundir programa (archivo) y proceso (en ejecución).", "Pensar que muchos procesos siempre significan un virus."],
      quiz: [
        { t: "om", p: "¿Qué es un proceso?", o: ["Un programa en ejecución", "Un archivo en la papelera", "Un cable", "Un tipo de RAM"], c: 0, e: "Tiene su memoria y su estado." },
        { t: "om", p: "¿Qué parte del sistema habla directamente con el hardware?", o: ["El núcleo", "El navegador", "El fondo de pantalla", "Un documento"], c: 0, e: "Tiene todos los permisos." },
        { t: "om", p: "¿Cómo pide un programa leer un archivo?", o: ["Con una llamada al sistema al núcleo", "Directamente al disco", "Por correo", "No puede"], c: 0, e: "El núcleo lo hace por él." },
        { t: "vf", p: "Un navegador puede crear muchos procesos, por ejemplo uno por pestaña.", c: true, e: "Así una pestaña que falla no arrastra a las demás." },
        { t: "om", p: "¿Qué atajo abre el Administrador de tareas?", o: ["Ctrl + Mayús + Esc", "Ctrl + P", "Alt + Tab", "Windows + D"], c: 0, e: "También desde Ctrl + Alt + Supr." }
      ],
      res: ["El núcleo es la parte central del sistema y habla con el hardware.", "Los programas trabajan en modo usuario y piden servicios con llamadas al sistema.", "Un proceso es un programa en ejecución con su memoria y estado.", "El Administrador de tareas muestra y finaliza procesos.", "Tener cientos de procesos es normal."]
    },
    {
      id: "11-4", t: "Multitarea", d: "Cómo parece hacer todo a la vez: turnos rapidísimos.", min: 35,
      preg: "Escuchas música, descargas un archivo y escribes un documento al mismo tiempo. ¿Cómo lo logra un procesador?",
      obj: ["Explicar cómo funciona la multitarea por turnos.", "Explicar el papel del planificador.", "Relacionar multitarea con núcleos e hilos."],
      txt: `La **[[multitarea]]** es la capacidad del sistema operativo de ejecutar muchos procesos «a la vez».

## Turnos rapidísimos
Un núcleo del procesador solo ejecuta **un hilo a la vez**. El truco es repartir **turnos muy cortos**: unos milisegundos para la música, otros para el navegador, otros para el editor… El cambio es tan rápido (cientos o miles de veces por segundo) que todo parece simultáneo. Es como un malabarista con varias pelotas: solo toca una a la vez, pero ninguna cae.

## El planificador
El **[[planificador]]** es la parte del núcleo que decide **a quién le toca** y **por cuánto tiempo**. Sigue reglas como:
- **Turno rotativo:** cada proceso listo recibe un turno de duración fija y pasa al final de la fila.
- **Prioridades:** lo que necesitas ahora (la ventana activa, el audio) recibe preferencia sobre tareas de fondo.
- **Esperas:** un proceso que espera datos del disco o de la red no ocupa el procesador; se le despierta cuando llegan.

## El cambio de contexto
Para pasar de un proceso a otro, el núcleo **guarda** el estado del primero (registros, contador de programa) y **carga** el del siguiente. Esto se llama **cambio de contexto**. Es rápido, pero no gratis: si los turnos fueran demasiado cortos, se perdería mucho tiempo cambiando.

| Turnos | Efecto |
|---|---|
| Muy cortos | Todo responde rápido, pero se pierde tiempo en cambios |
| Muy largos | Menos cambios, pero un programa puede hacer esperar a los demás |

## Con varios núcleos
Con 8 núcleos, 8 hilos avanzan **realmente** al mismo tiempo, y el planificador reparte los turnos entre todos. Por eso un procesador con más núcleos se siente más ágil con muchos programas abiertos.

## Cuando algo acapara
Si un proceso usa el 100 % de un núcleo durante mucho tiempo, el planificador lo sigue interrumpiendo para dar turnos a los demás, pero el equipo se siente más lento. En el Administrador de tareas lo descubres ordenando por CPU.

?> Al abrir el [planificador de procesos](#/simulacion/S13) puedes cambiar la duración del turno y ver cuándo termina cada programa.`,
      form: [["Tiempo total con turnos = suma del tiempo que necesita cada proceso", "Los turnos reparten el procesador, pero no lo hacen más rápido; cada cambio de contexto agrega un poco."]],
      fig: "turnos", figTxt: "Un núcleo alterna entre programas en turnos de milisegundos.",
      vida: "Si una videollamada se corta cuando el antivirus analiza el disco, el planificador está repartiendo el procesador entre ambos; pausar el análisis o darle menos prioridad ayuda.",
      ej: { enun: "Tres programas necesitan 4, 2 y 6 ms de procesador. Con turnos de 2 ms en orden A, B, C, ¿en qué orden terminan?", pasos: ["A 2 ms (le faltan 2), B 2 ms (termina en 4 ms), C 2 ms (le faltan 4).", "A 2 ms (termina en 8 ms), C 2 ms (le faltan 2).", "C 2 ms (termina en 12 ms)."], res: "Termina primero B (4 ms), luego A (8 ms) y al final C (12 ms)." },
      act: "En el simulador del planificador, prueba turnos de 1 ms y de 12 ms y compara cuándo termina cada programa y cuántos cambios de turno hay.", sim: "S13",
      err: ["Pensar que un núcleo ejecuta varios programas exactamente al mismo instante.", "Creer que los turnos más cortos siempre son mejores.", "Ignorar el proceso que acapara la CPU."],
      quiz: [
        { t: "om", p: "¿Cómo logra un núcleo la multitarea?", o: ["Repartiendo turnos muy cortos entre procesos", "Ejecutando todos a la vez", "Apagando programas", "Usando el disco"], c: 0, e: "Cientos o miles de turnos por segundo." },
        { t: "om", p: "¿Qué parte del núcleo decide a quién le toca el procesador?", o: ["El planificador", "El controlador de audio", "La pila CMOS", "El gestor de arranque"], c: 0, e: "Usa turnos y prioridades." },
        { t: "om", p: "¿Qué es un cambio de contexto?", o: ["Guardar el estado de un proceso y cargar el de otro", "Cambiar de idioma", "Cambiar el fondo", "Reiniciar"], c: 0, e: "Es rápido, pero cuesta tiempo." },
        { t: "vf", p: "Con varios núcleos, varios hilos avanzan realmente al mismo tiempo.", c: true, e: "Uno por núcleo (o dos con hilos)." },
        { t: "om", p: "¿Qué pasa si los turnos son demasiado largos?", o: ["Un programa puede hacer esperar a los demás", "Todo va más fluido", "Se borra la RAM", "Se apaga la pantalla"], c: 0, e: "Hay que equilibrar." }
      ],
      res: ["La multitarea reparte turnos cortísimos entre procesos.", "El planificador decide quién usa el procesador y cuánto tiempo.", "Cada cambio de proceso es un cambio de contexto.", "Con varios núcleos hay paralelismo real.", "Un proceso que acapara la CPU vuelve lento el equipo."]
    },
    {
      id: "11-5", t: "Gestión de memoria y archivos", d: "Quién decide qué va en la RAM y dónde se guarda cada archivo.", min: 35,
      preg: "Diez programas comparten la misma RAM. ¿Cómo evita el sistema que uno borre los datos de otro?",
      obj: ["Explicar cómo el sistema reparte y protege la memoria.", "Explicar cómo gestiona los archivos.", "Relacionar ambas tareas con la memoria virtual y el sistema de archivos."],
      txt: `## Repartir la memoria
Cuando abres un programa, el sistema le **asigna** un espacio de [[memoria RAM]]. Cada proceso cree que tiene su propia memoria privada, numerada desde cero: son **direcciones virtuales**. El sistema y el procesador traducen esas direcciones a lugares reales de la RAM usando unas tablas (las tablas de páginas), en bloques de unos 4 KB llamados **páginas**.

Ventajas de este sistema:
- **Protección:** un proceso no puede ver ni tocar la memoria de otro. Si lo intenta, el procesador lo detiene y el sistema cierra ese programa (el famoso «error de acceso a memoria»).
- **Flexibilidad:** las páginas de un programa pueden estar repartidas por toda la RAM.
- **[[Memoria virtual]]:** las páginas que no se usan pueden irse temporalmente al disco cuando falta RAM (lección 5.7).
- **Compartir:** varios procesos pueden usar las mismas páginas de solo lectura (por ejemplo, el código de una biblioteca), ahorrando memoria.

Cuando cierras un programa, el sistema **libera** su memoria para otros.

## Gestionar los archivos
El sistema operativo también administra el **[[almacenamiento]]** a través del [[sistema de archivos]] (lección 6.6):
- Lleva el índice de archivos y carpetas y en qué bloques del disco están.
- Controla **quién** puede leer o modificar cada archivo (permisos, lección 11.6).
- Guarda en RAM una **caché** de los archivos usados recientemente para no leer el disco cada vez.
- Junta escrituras para hacerlas más eficientes, y por eso hay que **expulsar** una USB antes de quitarla.
- Si se va la luz, usa un **registro** (diario) para reparar el índice al volver a encender.

## Todo encaja
| Recurso | Lo que hace el sistema |
|---|---|
| Procesador | Reparte turnos (planificador) |
| RAM | Asigna páginas, protege y usa la memoria virtual |
| Disco | Organiza archivos, permisos y caché |
| Dispositivos | Coordina el acceso con los controladores |

?> El sistema mantiene en RAM los archivos más usados: por eso la segunda vez que abres un documento grande, abre más rápido.`,
      fig: "casilleros", figTxt: "El sistema reparte la memoria en páginas y protege cada una.",
      vida: "El mensaje «la aplicación dejó de funcionar» a veces aparece porque el programa intentó usar memoria que no le pertenecía y el sistema lo detuvo para proteger a los demás.",
      ej: { enun: "Un programa intenta escribir en una dirección de memoria que pertenece a otro. ¿Qué pasa?", pasos: ["El procesador busca esa dirección en la tabla de páginas del programa.", "No está asignada a ese programa: el procesador genera una excepción.", "El núcleo atiende la excepción y termina el programa.", "Los demás programas y sus datos quedan a salvo."], res: "El programa se cierra con un error, pero el sistema y los demás siguen funcionando." },
      act: "En el Administrador de tareas → Rendimiento → Memoria, observa «En uso», «Disponible» y «En caché». Abre un archivo grande dos veces y compara cuánto tarda cada vez.",
      err: ["Pensar que todos los programas comparten libremente la memoria.", "Quitar una USB sin expulsarla.", "Creer que la memoria «En caché» es memoria perdida."],
      quiz: [
        { t: "om", p: "¿Cómo protege el sistema la memoria de cada proceso?", o: ["Cada proceso tiene direcciones virtuales que el sistema traduce y controla", "Con contraseñas en cada byte", "Apagando los demás programas", "No la protege"], c: 0, e: "Un proceso no puede tocar la memoria de otro." },
        { t: "om", p: "¿Cómo se llaman los bloques en que se reparte la memoria?", o: ["Páginas", "Hojas", "Sectores de disco", "Pistas"], c: 0, e: "De unos 4 KB." },
        { t: "om", p: "¿Qué pasa con la memoria de un programa al cerrarlo?", o: ["El sistema la libera para otros", "Se queda ocupada para siempre", "Se borra el disco", "Se duplica"], c: 0, e: "Queda disponible." },
        { t: "vf", p: "El sistema guarda en RAM una caché de los archivos usados recientemente.", c: true, e: "Por eso abren más rápido la segunda vez." },
        { t: "om", p: "¿Por qué hay que expulsar una USB antes de quitarla?", o: ["Porque el sistema puede tener escrituras pendientes", "Para enfriarla", "Para cargarla", "No hace falta"], c: 0, e: "Junta escrituras para hacerlas eficientes." }
      ],
      res: ["El sistema asigna memoria a cada proceso en páginas.", "Cada proceso usa direcciones virtuales y no puede tocar la memoria ajena.", "La memoria virtual usa el disco cuando falta RAM.", "El sistema de archivos organiza, protege y guarda en caché los archivos.", "Hay que expulsar las USB por las escrituras pendientes."]
    },
    {
      id: "11-6", t: "Usuarios, permisos y administrador", d: "Por qué pide permiso al instalar.", min: 30,
      preg: "¿Por qué la computadora te pregunta «¿Quieres permitir que esta aplicación haga cambios en el dispositivo?»?",
      obj: ["Explicar qué son las cuentas de usuario y los permisos.", "Distinguir cuenta estándar y de administrador.", "Usar los permisos para proteger el equipo."],
      txt: `## Cuentas de usuario
El [[sistema operativo]] permite varias **cuentas**: una para cada persona. Cada cuenta tiene su contraseña, su escritorio, sus documentos y sus configuraciones. Así, en una computadora familiar, cada quien tiene sus archivos separados.

## Permisos
El sistema operativo guarda para cada archivo y carpeta **quién puede hacer qué**:
- **Leer:** ver el contenido.
- **Escribir:** modificarlo o borrarlo.
- **Ejecutar:** si es un programa, abrirlo.

Por ejemplo, tú puedes leer y escribir tus documentos; otra cuenta no puede verlos; y nadie salvo el administrador puede modificar los archivos del sistema.

## Estándar y administrador
| Cuenta | Qué puede hacer |
|---|---|
| **Estándar** | Usar programas, guardar sus archivos, cambiar su configuración personal |
| **Administrador** | Además: instalar programas para todos, cambiar configuraciones del sistema, crear cuentas, modificar archivos del sistema |

En Linux y macOS, el administrador supremo se llama **root**, y para hacer algo con sus permisos se usa el comando sudo (con contraseña).

## El aviso de «permitir cambios»
Incluso si eres administrador, Windows trabaja normalmente con permisos limitados. Cuando un programa quiere hacer algo importante (instalarse, cambiar el sistema), aparece el aviso de **Control de cuentas de usuario**. Es una pausa de seguridad: **solo acepta si tú iniciaste esa acción y confías en el programa**. Si aparece de la nada, di que no.

## Por qué importa para la seguridad
Muchos programas maliciosos necesitan permisos de administrador para instalarse a fondo. Si usas a diario una cuenta **estándar** y solo usas la de administrador cuando hace falta, limitas mucho el daño que puede hacer un virus (lección 14.2).

## Buenas prácticas
- Cada persona con su propia cuenta y contraseña.
- Una cuenta estándar para el uso diario, sobre todo para niñas y niños.
- No compartas la contraseña del administrador.
- Bloquea la sesión (Windows + L) cuando te levantes.

## En el celular
Los celulares aplican la misma idea con los **permisos de las aplicaciones**: cada app pide permiso para usar la cámara, el micrófono, la ubicación o tus contactos, y puedes negarlo o quitarlo después (lección 14.9).`,
      fig: "capas", figTxt: "Los permisos protegen las capas más profundas del sistema.",
      vida: "Si un sitio web te dice que descargues un archivo para «ver el video» y luego aparece el aviso de permitir cambios, detente: un reproductor de video en el navegador no necesita instalar nada.",
      ej: { enun: "En una computadora familiar, ¿cómo organizas las cuentas?", pasos: ["Una cuenta de administrador con contraseña segura, solo para instalar y configurar.", "Una cuenta estándar para cada adulto.", "Una cuenta estándar (o infantil con control parental) para cada niña o niño.", "Cada quien con su propia contraseña."], res: "Archivos separados, menos riesgo de virus y control sobre lo que se instala." },
      act: "Revisa en Configuración → Cuentas qué tipo de cuenta usas a diario. Bloquea la sesión con Windows + L y vuelve a entrar.",
      err: ["Aceptar cualquier aviso de «permitir cambios» sin leerlo.", "Usar siempre una cuenta de administrador sin contraseña.", "Compartir una sola cuenta entre toda la familia."],
      quiz: [
        { t: "om", p: "¿Qué puede hacer una cuenta de administrador que una estándar no?", o: ["Instalar programas para todos y cambiar el sistema", "Abrir documentos", "Navegar por internet", "Cambiar su fondo de pantalla"], c: 0, e: "Tiene permisos elevados." },
        { t: "om", p: "¿Qué debes hacer si aparece un aviso de «permitir cambios» que no esperabas?", o: ["Decir que no", "Aceptar siempre", "Reiniciar sin leer", "Apagar el monitor"], c: 0, e: "Solo acepta si iniciaste tú la acción." },
        { t: "om", p: "¿Qué permisos puede tener un archivo?", o: ["Leer, escribir y ejecutar", "Imprimir, escanear y copiar", "Subir, bajar y girar", "Ninguno"], c: 0, e: "El sistema controla quién puede hacer qué." },
        { t: "vf", p: "Usar una cuenta estándar a diario limita el daño de un virus.", c: true, e: "Muchos necesitan permisos de administrador." },
        { t: "om", p: "¿Cómo se llama el administrador supremo en Linux?", o: ["root", "admin", "jefe", "core"], c: 0, e: "Se usa con sudo." }
      ],
      res: ["Cada persona puede tener su cuenta con archivos separados.", "Los permisos indican quién puede leer, escribir o ejecutar.", "El administrador puede cambiar el sistema; la cuenta estándar, no.", "Acepta los avisos de cambios solo si tú iniciaste la acción.", "Una cuenta estándar a diario mejora la seguridad."]
    },
    {
      id: "11-7", t: "Windows por dentro", d: "Escritorio, Explorador, Administrador de tareas, Configuración y actualizaciones.", min: 45,
      preg: "Usas Windows todos los días, pero ¿conoces las herramientas que te ayudan a mantenerlo sano?",
      obj: ["Recorrer las partes principales de Windows.", "Usar el Explorador de archivos, el Administrador de tareas y Configuración.", "Mantener Windows actualizado."],
      txt: `**Windows**, de Microsoft, es el [[sistema operativo]] más usado en computadoras de escritorio y laptops. Sus versiones más recientes son Windows 10 y Windows 11.

## El escritorio
- **Barra de tareas:** abajo; muestra los programas abiertos y anclados, la búsqueda, el reloj, el volumen y la red.
- **Menú Inicio:** el botón con el logotipo de Windows; da acceso a programas, configuración y apagado.
- **Área de notificaciones:** junto al reloj; íconos de programas en segundo plano.

## El Explorador de archivos
(Windows + E) Muestra tus discos y carpetas: Documentos, Descargas, Imágenes. Desde ahí copias, mueves, renombras y borras archivos. Activa **Ver → Mostrar → Extensiones de nombre de archivo** para ver si un archivo es .pdf, .docx o .exe (lección 12.6).

## El Administrador de tareas
(Ctrl + Mayús + Esc)
- **Procesos:** qué programas usan CPU, memoria, disco y red; finalizar los que no responden.
- **Rendimiento:** gráficas de CPU, memoria, disco, red y GPU; tipo y velocidad de cada pieza.
- **Aplicaciones de arranque:** desactiva programas que se abren solos y alargan el encendido.

## Configuración
(Windows + I) Todo lo importante:
- **Sistema:** pantalla, sonido, almacenamiento, información del equipo.
- **Bluetooth y dispositivos**, **Red e internet**.
- **Cuentas:** usuarios, contraseña, inicio de sesión.
- **Privacidad y seguridad:** permisos de cámara y micrófono; **Seguridad de Windows** (antivirus integrado).
- **Windows Update:** actualizaciones.

## Mantenerlo sano
1. **Actualizaciones:** Windows Update instala parches de seguridad. Programa los reinicios fuera de tu horario.
2. **Seguridad de Windows:** el antivirus incluido es suficiente para la mayoría; mantenlo activo.
3. **Espacio:** Configuración → Sistema → Almacenamiento → «Sensor de almacenamiento» libera archivos temporales.
4. **Puntos de restauración y recuperación:** permiten volver atrás si algo falla (lección 16.8).

## Atajos que conviene saber
| Atajo | Acción |
|---|---|
| Windows + E | Explorador de archivos |
| Windows + I | Configuración |
| Windows + L | Bloquear |
| Windows + D | Mostrar el escritorio |
| Windows + V | Historial del portapapeles |
| Windows + Mayús + S | Captura de una parte de la pantalla |

?> Cuando una versión de Windows llega al fin de su soporte, deja de recibir parches de seguridad: conviene actualizar a la siguiente o considerar otro sistema.`,
      fig: "so", figTxt: "Windows administra procesos, memoria, archivos y dispositivos.",
      vida: "Si tu PC tarda mucho en encender, revisa en el Administrador de tareas la pestaña de aplicaciones de arranque: desactivar los programas que no necesitas al inicio suele ahorrar muchos segundos.",
      ej: { enun: "Tu disco C: está casi lleno. ¿Cómo liberas espacio con herramientas de Windows?", pasos: ["Abre Configuración → Sistema → Almacenamiento para ver qué ocupa más.", "Usa «Archivos temporales» y elimina temporales, papelera y descargas antiguas que no necesites.", "Activa el Sensor de almacenamiento para que lo haga solo.", "Mueve fotos y videos a otro disco o a la nube."], res: "Recuperas varios GB sin borrar nada importante." },
      act: "Prueba los seis atajos de la tabla. Después revisa en Windows Update si hay actualizaciones pendientes y en Seguridad de Windows que la protección esté activa.",
      err: ["Desactivar las actualizaciones «para que no moleste».", "Instalar varios antivirus a la vez: chocan entre sí.", "Ocultar las extensiones de archivo y abrir un .exe creyendo que es un PDF."],
      quiz: [
        { t: "om", p: "¿Qué atajo abre la Configuración de Windows?", o: ["Windows + I", "Windows + E", "Ctrl + Z", "Alt + Tab"], c: 0, e: "Windows + E abre el Explorador." },
        { t: "om", p: "¿Dónde desactivas los programas que se abren solos al encender?", o: ["En el Administrador de tareas, aplicaciones de arranque", "En la papelera", "En el Explorador de archivos", "En el monitor"], c: 0, e: "Ayuda a encender más rápido." },
        { t: "vf", p: "Windows incluye un antivirus integrado llamado Seguridad de Windows.", c: true, e: "Es suficiente para la mayoría de las personas." },
        { t: "om", p: "¿Qué atajo hace una captura de una parte de la pantalla?", o: ["Windows + Mayús + S", "Windows + L", "Ctrl + S", "Windows + D"], c: 0, e: "La captura queda en el portapapeles." },
        { t: "om", p: "¿Por qué conviene mostrar las extensiones de archivo?", o: ["Para reconocer archivos peligrosos como .exe disfrazados", "Para que los archivos pesen menos", "Para cambiar el idioma", "No sirve de nada"], c: 0, e: "Lección 12.6." }
      ],
      res: ["Windows es el sistema más usado en PC.", "El Explorador, el Administrador de tareas y Configuración son sus herramientas clave.", "Windows Update y Seguridad de Windows protegen el equipo.", "El Sensor de almacenamiento libera espacio.", "Los atajos de teclado ahorran tiempo."]
    },
    {
      id: "11-8", t: "Linux", d: "Distribuciones, software libre y terminal básica (ls, cd, mkdir).", min: 45,
      preg: "Linux funciona en casi todos los servidores de internet, en los celulares Android y en las supercomputadoras. ¿Por qué tan poca gente lo usa en su PC?",
      obj: ["Explicar qué es Linux y qué es una distribución.", "Explicar la idea de software libre.", "Usar comandos básicos de la terminal."],
      txt: `**[[Linux]]** nació en 1991, cuando [Linus Torvalds](#/personajes/torvalds) publicó un núcleo de sistema operativo e invitó a cualquiera a mejorarlo. Hoy lo desarrollan miles de personas y empresas.

## Software libre
Linux es **[[software libre]]**: puedes usarlo, estudiar cómo funciona, modificarlo y compartirlo. Casi siempre es gratuito. Esta forma de trabajar en comunidad produjo un sistema muy estable y seguro.

## Distribuciones
Linux en sentido estricto es solo el **núcleo**. Para usarlo hacen falta muchos programas más: escritorio, navegador, oficina, instalador. Una **[[distribución]]** reúne todo eso listo para usar:

| Distribución | Para qué |
|---|---|
| Ubuntu | Fácil para empezar, muy popular |
| Linux Mint | Parecida a Windows, ideal para principiantes |
| Fedora | Moderna, con lo más nuevo |
| Debian | Estable, base de muchas otras |
| Distribuciones ligeras | Revivir computadoras antiguas |

Los programas se instalan desde una **tienda o gestor de paquetes** de la distribución, de forma segura y con un clic o un comando.

## ¿Por qué no está en todas las PC?
Viene preinstalado en pocas computadoras, algunos programas y juegos populares solo existen para Windows o macOS, y requiere aprender cosas nuevas. Aun así, cada vez más juegos y programas funcionan en Linux, y para internet, oficina y programación es excelente.

## La terminal
Linux se puede usar completamente con ventanas, pero su **[[terminal]]** es muy poderosa. Comandos básicos:

| Comando | Qué hace | Ejemplo |
|---|---|---|
| pwd | Muestra en qué carpeta estás | pwd |
| ls | Lista los archivos | ls |
| cd | Entra a una carpeta | cd Documentos |
| cd .. | Sube a la carpeta anterior | cd .. |
| mkdir | Crea una carpeta | mkdir Proyectos |
| touch | Crea un archivo vacío | touch notas.txt |
| cat | Muestra el contenido de un archivo | cat notas.txt |
| cp, mv, rm | Copiar, mover, borrar | cp a.txt b.txt |

!> Cuidado con rm: borra **sin pasar por la papelera**. Y con sudo: ejecuta con permisos de administrador. Nunca pegues en la terminal comandos que no entiendes.

## Probarlo sin riesgo
Puedes probar Linux desde una **memoria USB** sin instalarlo («modo vivo») o en una **máquina virtual** (lección 12.9), sin tocar tu sistema.`,
      fig: "arbol", figTxt: "En Linux todo cuelga de una carpeta raíz «/».",
      vida: "Si tienes una laptop vieja que ya no aguanta las versiones nuevas de Windows, una distribución ligera de Linux puede hacerla útil otra vez para navegar, escribir y ver videos.",
      ej: { enun: "En la terminal estás en /home/ana. Crea una carpeta «Tareas», entra en ella, crea un archivo y comprueba dónde estás.", pasos: ["mkdir Tareas", "cd Tareas", "touch resumen.txt", "ls → muestra resumen.txt", "pwd → /home/ana/Tareas"], res: "Creaste y verificaste una carpeta y un archivo usando solo comandos." },
      act: "Practica en la terminal simulada: lista los archivos, entra a Documentos, lee tarea.txt, regresa, crea una carpeta «Musica» y comprueba que aparezca.", sim: "S17",
      err: ["Pegar en la terminal comandos copiados de internet sin entenderlos.", "Usar rm o sudo a la ligera.", "Pensar que Linux es «solo para expertos»: hay distribuciones muy fáciles."],
      quiz: [
        { t: "om", p: "¿Qué es una distribución de Linux?", o: ["El núcleo Linux más los programas, listo para usar", "Un antivirus", "Una tienda de computadoras", "Un tipo de procesador"], c: 0, e: "Como Ubuntu o Linux Mint." },
        { t: "om", p: "¿Qué comando lista los archivos de una carpeta?", o: ["ls", "cd", "pwd", "rm"], c: 0, e: "ls = listar." },
        { t: "om", p: "¿Qué comando entra a una carpeta?", o: ["cd", "ls", "cat", "touch"], c: 0, e: "cd = cambiar de directorio." },
        { t: "vf", p: "El comando rm envía los archivos a la papelera.", c: false, e: "Los borra directamente: cuidado." },
        { t: "om", p: "¿Qué significa que Linux sea software libre?", o: ["Que puedes usarlo, estudiarlo, modificarlo y compartirlo", "Que no tiene dueño ni reglas", "Que no funciona sin internet", "Que solo es para servidores"], c: 0, e: "Y casi siempre es gratuito." }
      ],
      res: ["Linux es un núcleo libre creado en 1991 por Linus Torvalds.", "Una distribución reúne el núcleo y los programas listos para usar.", "Domina en servidores, supercomputadoras y Android.", "Comandos básicos: pwd, ls, cd, mkdir, touch, cat.", "Cuidado con rm y sudo; prueba Linux en USB o máquina virtual."]
    },
    {
      id: "11-9", t: "macOS, Android, iOS y ChromeOS", d: "Parecidos y diferencias.", min: 30,
      preg: "Tu celular, tu tablet y la laptop de la escuela tienen sistemas distintos. ¿Qué tienen en común?",
      obj: ["Describir macOS, Android, iOS y ChromeOS.", "Comparar sistemas según el uso.", "Reconocer lo que todos tienen en común."],
      txt: `Todos los [[sistema operativo|sistemas operativos]] hacen lo mismo en el fondo: administrar procesos, memoria, archivos, dispositivos y seguridad. Cambian la interfaz, los aparatos donde funcionan y cómo se instalan los programas.

## macOS
El sistema de las computadoras **Mac** de Apple. Se basa en un núcleo derivado de Unix (pariente lejano de Linux), por eso tiene una terminal parecida. Destaca por su integración con el iPhone y el iPad, y por su cuidado diseño. Solo funciona oficialmente en computadoras de Apple.

## Android
El sistema de la mayoría de los **celulares y tablets** del mundo, creado por Google sobre el **núcleo Linux**. Lo usan muchas marcas, cada una con su propia «capa» de personalización. Las apps se instalan desde Google Play (y otras tiendas). Es más abierto y personalizable.

## iOS y iPadOS
Los sistemas del **iPhone** y el **iPad**. Apple controla el hardware y el software, lo que da una experiencia muy uniforme y actualizaciones por muchos años. Las apps se instalan, por lo general, desde la App Store, que las revisa.

## ChromeOS
El sistema de las **Chromebooks**, de Google, basado en Linux y centrado en el navegador Chrome y en las aplicaciones web y en la nube. Es ligero, arranca rápido, se actualiza solo y es difícil de infectar. Muy usado en escuelas. Puede ejecutar apps de Android y, en muchos modelos, programas de Linux.

## Comparación
| Sistema | Dónde | Fortalezas |
|---|---|---|
| Windows | PC de muchas marcas | Compatibilidad, juegos, programas profesionales |
| macOS | Mac | Diseño, integración con Apple, creación multimedia |
| Linux | PC, servidores | Libre, estable, personalizable |
| Android | Celulares de muchas marcas | Variedad de precios, personalización |
| iOS | iPhone | Uniformidad, actualizaciones largas |
| ChromeOS | Chromebooks | Sencillez, seguridad, bajo costo |

## Lo que todos comparten
- Un núcleo que administra el hardware.
- Cuentas, permisos y **permisos de aplicaciones**.
- **Actualizaciones** de seguridad que conviene instalar.
- Tiendas oficiales como la forma más segura de obtener programas.

?> Al elegir un dispositivo, piensa también cuántos años de actualizaciones de seguridad recibirá: un celular sin actualizaciones es más vulnerable.`,
      fig: "capas", figTxt: "Distintos sistemas, misma estructura de capas.",
      vida: "Si en tu escuela usan Chromebooks y en casa tienes Windows, puedes trabajar en ambos con aplicaciones web y documentos en la nube: el sistema importa menos cuando todo está en el navegador.",
      ej: { enun: "Una persona mayor quiere un aparato sencillo para videollamadas, correo y noticias, con poco riesgo de virus. ¿Qué sugieres?", pasos: ["Necesita sencillez y seguridad.", "Una tablet (Android o iPad) o una Chromebook son fáciles y seguras.", "Configura actualizaciones automáticas y las apps de videollamada desde la tienda oficial."], res: "Una tablet o una Chromebook con actualizaciones automáticas." },
      act: "Haz una tabla con los aparatos de tu casa y el sistema operativo de cada uno. Averigua hasta qué año recibirá actualizaciones de seguridad tu celular.",
      err: ["Pensar que un sistema es «el mejor» para todos: depende del uso.", "Instalar apps de fuera de la tienda oficial sin necesidad.", "Ignorar el fin de las actualizaciones de un celular."],
      quiz: [
        { t: "om", p: "¿Qué sistema usan las computadoras Mac?", o: ["macOS", "Android", "ChromeOS", "Windows"], c: 0, e: "Basado en Unix." },
        { t: "om", p: "¿En qué núcleo se basa Android?", o: ["Linux", "Windows", "macOS", "Ninguno"], c: 0, e: "Creado por Google." },
        { t: "om", p: "¿Qué sistema está centrado en el navegador y la nube?", o: ["ChromeOS", "iOS", "macOS", "MS-DOS"], c: 0, e: "Usado en Chromebooks." },
        { t: "vf", p: "Todos los sistemas modernos tienen permisos de aplicaciones y actualizaciones de seguridad.", c: true, e: "Comparten la misma estructura de fondo." },
        { t: "om", p: "¿Cuál es la forma más segura de instalar apps en el celular?", o: ["Desde la tienda oficial", "Desde un enlace por mensaje", "Desde un sitio desconocido", "Copiándolas de otro celular"], c: 0, e: "Las tiendas revisan las apps." }
      ],
      res: ["macOS es el sistema de las Mac; iOS e iPadOS, de iPhone y iPad.", "Android domina en celulares y usa el núcleo Linux.", "ChromeOS es sencillo y centrado en la nube.", "Cada sistema tiene fortalezas según el uso.", "Todos comparten núcleo, permisos, tiendas y actualizaciones."]
    },
    {
      id: "11-10", t: "Instalar un sistema operativo", d: "USB de arranque paso a paso; probar Linux primero en una máquina virtual.", min: 45,
      preg: "Tu computadora quedó tan lenta y llena de problemas que alguien te dijo: «Mejor formatéala». ¿Qué significa y cómo se hace con seguridad?",
      obj: ["Planear la instalación de un sistema operativo.", "Crear una memoria USB de arranque.", "Instalar Windows o Linux paso a paso."],
      txt: `Instalar un sistema desde cero («formatear») deja el equipo como nuevo, pero **borra todo lo del disco**. Hay que hacerlo con un plan.

## Antes de empezar
1. **Respalda** todo lo importante en otro disco o en la nube (y comprueba que se copió).
2. Anota o exporta lo que necesitarás: contraseñas (de preferencia en un gestor), licencias de programas, marcadores del navegador.
3. Descarga los **controladores** de red de tu equipo desde la página del fabricante, por si el sistema nuevo no los trae.
4. Conecta la laptop al cargador.

## Primero, prueba sin riesgo
Si nunca lo has hecho, practica en una **[[máquina virtual]]** (lección 12.9): instalas el sistema dentro de una ventana, sin tocar tu disco. Es la mejor forma de aprender.

## La memoria USB de arranque
1. Consigue una USB de **8 GB o más** (se borrará).
2. Descarga el sistema **solo del sitio oficial**: la herramienta de creación de medios de Microsoft para Windows, o la imagen ISO de la distribución de Linux.
3. Crea la USB de arranque con la herramienta oficial de Windows o con un programa como balenaEtcher o Rufus para Linux.

## Arrancar desde la USB
1. Conecta la USB y reinicia.
2. Abre el **menú de arranque** con la tecla de tu equipo (F12, F11, F8 o Esc) o cambia el orden de arranque en la [[UEFI]] (lección 7.7).
3. Elige la USB.

## Instalar
1. Elige idioma y distribución del teclado.
2. En Windows, escribe tu clave o elige «No tengo clave» (en muchos equipos la licencia se activa sola). En Linux puedes primero «Probar» y luego «Instalar».
3. Elige **instalación limpia** y el **disco** donde instalarás. Fíjate bien: es el paso donde se borran las particiones.
4. Espera a que copie los archivos y reinicie. **Quita la USB** cuando lo pida.
5. Crea tu cuenta y contraseña y revisa las opciones de privacidad.

## Después de instalar
1. Conéctate a internet y ejecuta **todas las actualizaciones**.
2. Instala los **controladores** que falten (lección 10.8).
3. Activa el antivirus y la protección.
4. Instala tus programas desde fuentes oficiales.
5. Restaura tus archivos desde el respaldo.
6. Configura un **respaldo automático** desde el principio.

?> Antes de formatear, prueba las opciones de recuperación: Windows permite «Restablecer este equipo» conservando o no tus archivos, sin necesidad de USB (lección 16.8).`,
      fig: "arranque", figTxt: "El equipo arranca desde la USB para instalar el sistema.",
      vida: "Restablecer o reinstalar el sistema elimina programas basura acumulados y muchos problemas de software, pero no arregla piezas dañadas: si el disco falla, el problema vuelve.",
      ej: { enun: "Vas a instalar Linux Mint en una laptop vieja que ya no usas. Ordena tu plan.", pasos: ["Respalda los archivos que quieras conservar.", "Descarga la ISO de Linux Mint del sitio oficial y crea la USB con balenaEtcher.", "Arranca desde la USB con el menú de arranque y prueba que wifi, sonido y pantalla funcionen.", "Elige «Instalar», borra el disco y sigue los pasos.", "Actualiza el sistema e instala tus programas desde el gestor de software."], res: "La laptop queda con un sistema nuevo, ligero y actualizado." },
      act: "Busca qué tecla abre el menú de arranque de tu computadora. Si tienes una USB vacía y otra computadora para practicar (o una máquina virtual), crea una USB de arranque de una distribución de Linux.",
      err: ["Formatear sin respaldar.", "Descargar el sistema de sitios no oficiales.", "Elegir el disco equivocado en el paso de particiones."],
      quiz: [
        { t: "om", p: "¿Qué es lo primero antes de instalar un sistema desde cero?", o: ["Respaldar los archivos importantes", "Abrir la fuente", "Quitar la RAM", "Desinstalar el teclado"], c: 0, e: "La instalación limpia borra el disco." },
        { t: "om", p: "¿De dónde debes descargar el sistema operativo?", o: ["Del sitio oficial", "De cualquier enlace", "De un correo desconocido", "De una red social"], c: 0, e: "Para evitar versiones alteradas." },
        { t: "om", p: "¿Cómo eliges arrancar desde la USB?", o: ["Con el menú de arranque o el orden de arranque en la UEFI", "Con el mouse", "Desde el navegador", "Desconectando el disco"], c: 0, e: "Teclas como F12 o Esc." },
        { t: "vf", p: "Practicar en una máquina virtual permite instalar sistemas sin tocar tu disco.", c: true, e: "Es la forma más segura de aprender." },
        { t: "om", p: "¿Qué haces primero después de instalar?", o: ["Ejecutar todas las actualizaciones", "Desconectar internet para siempre", "Borrar los controladores", "Apagar el antivirus"], c: 0, e: "Luego controladores, programas y respaldos." }
      ],
      res: ["Instalar desde cero borra el disco: respalda primero.", "Practica en una máquina virtual.", "Descarga el sistema del sitio oficial y crea una USB de arranque.", "Arranca desde la USB con el menú de arranque o la UEFI.", "Después: actualizaciones, controladores, programas, archivos y respaldo."]
    }
  ]
});
