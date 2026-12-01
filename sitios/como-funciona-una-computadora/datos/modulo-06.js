// M6. Almacenamiento: disco duro, SSD y NVMe
registrarModulo({
  id: "m6", n: 6, nivel: 2, titulo: "Almacenamiento: disco duro, SSD y NVMe", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo funcionan el disco duro, el SSD y el NVMe, compararlos, entender particiones y sistemas de archivos, y cuidar los datos.",
  clave: "almacenamiento disco duro hdd ssd nvme m.2 sata particion sistema de archivos ntfs fat32 exfat usb sd nas nube smart tbw",
  actividades: ["Averiguar qué tipo de almacenamiento tiene tu equipo (HDD, SSD SATA o NVMe) y cuánto espacio libre queda, en Administrador de tareas → Rendimiento → Disco.", "Comparar en el simulador [Carrera HDD, SSD y NVMe](#/simulacion/S8) el tiempo de copia de una película y de 10 000 fotos.", "Revisar el sistema de archivos de una memoria USB (clic derecho → Propiedades) y explicar qué archivos podría guardar."],
  ejemplos: ["Una computadora arranca en alrededor de 1 minuto con disco duro y en unos 10 a 15 segundos con SSD.", "Copiar 10 GB tarda alrededor de 70 segundos en un disco duro, unos 20 segundos en un SSD SATA y unos 2 a 3 segundos en un NVMe."],
  sims: ["S8"], calcs: ["C1"], gen: ["gib"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "diag", p: "Señala la ranura donde se instala un SSD NVMe.", dia: "placa", c: "m2", cTexto: "la ranura M.2", e: "Es la ranura pequeña y horizontal, debajo de la ranura PCIe principal.", lec: "6-4" },
    { t: "diag", p: "Señala los puertos donde se conectan los discos duros.", dia: "placa", c: "sata", cTexto: "los puertos SATA", e: "Están en el borde derecho de la placa.", lec: "6-2" },
    { t: "om", p: "¿Qué sistema de archivos conviene para una memoria USB que usarás en Windows y Mac con archivos grandes?", o: ["exFAT", "FAT32", "ext4", "Ninguno"], c: 0, e: "exFAT acepta archivos de más de 4 GB y lo leen ambos sistemas.", lec: "6-6" }
  ],
  lecciones: [
    {
      id: "6-1", t: "¿Para qué sirve el almacenamiento?", d: "Archivos que permanecen: la alacena.", min: 25,
      preg: "Apagas la computadora y al día siguiente tus fotos siguen ahí. ¿Dónde estaban mientras tanto?",
      obj: ["Explicar la función del almacenamiento.", "Enumerar los tipos de almacenamiento más comunes."],
      txt: `El **[[almacenamiento]]** es donde la computadora guarda la información **de forma permanente**: el sistema operativo, los programas, tus documentos, fotos, música y juegos. A diferencia de la RAM, **no se borra al apagar**.

## La alacena
En nuestra cocina, el almacenamiento es la **alacena**: guarda muchísimas cosas, pero está más lejos que la mesa de trabajo (la RAM). Cuando necesitas un ingrediente, lo sacas de la alacena y lo pones en la mesa; cuando terminas, guardas lo que quieras conservar.

Por eso abrir un programa o un archivo significa **copiarlo del almacenamiento a la RAM**, y guardar significa **copiarlo de la RAM al almacenamiento** (lección 5.2).

## Qué se guarda
| Contenido | Espacio aproximado |
|---|---|
| Sistema operativo (Windows) | 25–40 GB |
| Programas de oficina | 3–5 GB |
| Un juego moderno | 50–150 GB |
| 1 000 fotos de celular | 3–5 GB |
| 1 hora de video Full HD | 4–8 GB |

## Tipos de almacenamiento
| Tipo | Cómo guarda | Dónde lo encuentras |
|---|---|---|
| [[Disco duro]] (HDD) | Imanes en platos que giran | PC antiguas, respaldos, servidores |
| [[SSD]] SATA | Memoria flash | PC y laptops |
| SSD [[NVMe]] | Memoria flash por PCIe | PC y laptops actuales |
| Memoria USB y tarjeta SD | Memoria flash | Para llevar archivos |
| Almacenamiento interno del celular | Memoria flash | Celulares y tablets |
| La [[nube]] | Discos en servidores de otra empresa | Por internet |

## Qué importa al elegir
- **Capacidad:** cuánto cabe (GB o TB).
- **Velocidad:** cuánto tarda en leer y escribir. Afecta el arranque, la apertura de programas y la carga de juegos.
- **Durabilidad y confiabilidad:** cuánto resiste golpes y desgaste.
- **Precio por GB.**

## La regla más importante
Todo almacenamiento **puede fallar algún día**: discos que se rompen, celulares que se pierden, memorias USB que se dañan. Por eso, lo que no quieras perder debe estar **en más de un lugar** (respaldos, lección 14.7).

?> El almacenamiento es lo que más influye en la sensación de velocidad al encender y abrir programas: cambiar un disco duro por un SSD es la mejora que más se nota en una computadora antigua.`,
      fig: "jerarquia", figTxt: "El almacenamiento está debajo de la RAM: más grande, más lento y permanente.",
      vida: "Cuando tu celular avisa «almacenamiento casi lleno», no puede guardar nuevas fotos ni actualizarse. Pasar fotos y videos a la computadora o a la nube libera espacio.",
      ej: { enun: "Tienes un SSD de 256 GB. Windows ocupa 35 GB, tus programas 20 GB, tus fotos 60 GB y quieres instalar un juego de 120 GB. ¿Cabe?", pasos: ["Ocupado: 35 + 20 + 60 = 115 GB.", "Con el juego: 115 + 120 = 235 GB.", "Recuerda que 256 GB se ven como ≈ 238 GiB, y conviene dejar un 10–15 % libre."], res: "Apenas cabría y dejaría el disco casi lleno: conviene mover las fotos a otro disco o a la nube." },
      act: "Abre «Este equipo» (Windows) o la configuración de almacenamiento de tu celular y anota la capacidad total, el espacio libre y qué tipo de archivos ocupan más.",
      err: ["Confundir almacenamiento con RAM.", "Llenar el disco al 100 %: el sistema necesita espacio libre para funcionar bien.", "Guardar archivos importantes en un solo lugar."],
      quiz: [
        { t: "om", p: "¿Qué hace el almacenamiento?", o: ["Guarda la información de forma permanente", "Ejecuta las instrucciones", "Dibuja la imagen", "Conecta a internet"], c: 0, e: "No se borra al apagar." },
        { t: "om", p: "En la comparación de la cocina, el almacenamiento es…", o: ["La alacena", "La mesa", "El cocinero", "La estufa"], c: 0, e: "Guarda mucho, pero está más lejos." },
        { t: "om", p: "¿Cuál guarda datos con imanes en platos que giran?", o: ["El disco duro", "El SSD", "La memoria USB", "La RAM"], c: 0, e: "HDD = disco duro." },
        { t: "vf", p: "Cualquier tipo de almacenamiento puede fallar.", c: true, e: "Por eso existen los respaldos." },
        { t: "om", p: "¿Qué mejora suele notarse más en una computadora antigua?", o: ["Cambiar el disco duro por un SSD", "Cambiar el mouse", "Cambiar el fondo de pantalla", "Comprar un monitor más grande"], c: 0, e: "Arranca y abre programas mucho más rápido." }
      ],
      res: ["El almacenamiento guarda la información de forma permanente.", "Es la alacena: grande, pero más lenta que la RAM.", "Los tipos principales son disco duro, SSD, NVMe, memorias USB y la nube.", "Al elegir importan capacidad, velocidad, durabilidad y precio por GB.", "Todo almacenamiento puede fallar: respalda lo importante."]
    },
    {
      id: "6-2", t: "El disco duro (HDD)", d: "Platos, cabezal, magnetismo y RPM; por qué no se debe golpear.", min: 40,
      preg: "Dentro de un disco duro hay platos que giran a más de 100 vueltas por segundo. ¿Cómo leen los datos sin rayarlos?",
      obj: ["Describir las partes de un disco duro.", "Explicar cómo guarda bits con magnetismo.", "Explicar por qué es lento con archivos pequeños y sensible a golpes."],
      txt: `El **[[disco duro]]** (HDD, del inglés *hard disk drive*) fue durante décadas el almacenamiento principal de las computadoras. El primero, de IBM en 1956, guardaba unos 5 MB y era del tamaño de dos refrigeradores. Hoy uno de 3,5 pulgadas guarda más de 20 TB.

## Por dentro
- **Platos:** discos de aluminio o vidrio cubiertos de una capa magnética, apilados en un eje.
- **Motor:** los hace girar a velocidad constante, medida en **[[RPM]]**: 5 400 o 7 200 vueltas por minuto en equipos comunes (¡90 a 120 vueltas por segundo!).
- **Brazo con cabezales:** un cabezal por cada cara de cada plato. Un motor mueve el brazo del borde al centro en milisegundos.
- **Controlador:** la placa electrónica de abajo, con su propio procesador, memoria caché y firmware.

## Cómo guarda los bits
La superficie del plato está dividida en pistas concéntricas y cada pista en sectores. Cada bit es una zona diminuta magnetizada **hacia un lado o hacia el otro**. Para escribir, el cabezal crea un campo magnético que orienta la zona; para leer, detecta hacia dónde apunta.

El cabezal **no toca el plato**: flota sobre un colchón de aire a unos pocos **nanómetros** de distancia, menos que el grosor de una huella digital. A esa escala, sería como un avión volando a un metro del suelo.

## Por qué es lento con archivos pequeños
Para leer un dato, el disco debe:
1. **Mover el brazo** a la pista correcta (unos 8–10 ms).
2. **Esperar** a que el sector pase bajo el cabezal (unos 4 ms a 7 200 RPM).

Unos **10 milisegundos** por cada salto. Leer un archivo grande y continuo es rápido (hasta unos 150–250 MB/s), pero leer **miles de archivos pequeños** dispersos obliga a saltar constantemente y se vuelve muy lento. Eso es justo lo que pasa al encender el sistema o abrir programas.

## Sensible a golpes
Si el disco recibe un golpe mientras gira, el cabezal puede **chocar contra el plato** y rayarlo: es el temido «aterrizaje del cabezal», que puede destruir los datos. Por eso las laptops con disco duro no deben moverse bruscamente mientras trabajan. Y **nunca se abre**: una mota de polvo es una montaña para el cabezal.

## ¿Para qué se usa hoy?
Sigue siendo el almacenamiento **más barato por terabyte**, así que se usa para **respaldos, bibliotecas de fotos y video, servidores** y como segundo disco. Para el sistema operativo, ya conviene un SSD.

?> Si un disco duro hace ruidos de «clic» repetidos o zumbidos raros, puede estar a punto de fallar: respalda tus datos de inmediato (lección 6.9).`,
      form: [["Tiempo de copia ≈ tamaño ÷ velocidad + número de archivos × tiempo de acceso", "El tiempo de acceso del disco duro (≈ 10 ms por archivo) lo hace lento con muchos archivos pequeños."]],
      fig: "hdd", figTxt: "Plato magnético que gira y brazo con el cabezal de lectura.",
      vida: "Si tu computadora tarda varios minutos en encender y el foquito del disco no deja de parpadear, es muy probable que tenga un disco duro trabajando a su límite. Un SSD lo resolvería.",
      ej: { enun: "Un disco duro tarda unos 10 ms en saltar a cada archivo pequeño. ¿Cuánto tarda en leer 6 000 archivos pequeños (sin contar la lectura de su contenido)?", pasos: ["Tiempo por salto: 10 ms = 0,01 s.", "6 000 × 0,01 s = 60 s."], res: "Un minuto solo en saltos: por eso el arranque con disco duro es tan lento." },
      act: "En el simulador, compara cuánto tarda el disco duro en copiar una película contra 10 000 fotos pequeñas. ¿En cuál pierde más contra el SSD?", sim: "S8",
      err: ["Mover o golpear una laptop con disco duro mientras trabaja.", "Abrir un disco duro: el polvo lo destruye.", "Pensar que los discos duros ya no sirven: siguen siendo ideales para respaldos grandes y baratos."],
      quiz: [
        { t: "om", p: "¿Cómo guarda un disco duro los bits?", o: ["Magnetizando zonas del plato hacia un lado o hacia el otro", "Con cargas atrapadas en chips", "Con hoyitos", "Con luz"], c: 0, e: "Es almacenamiento magnético." },
        { t: "om", p: "¿Qué significa 7 200 RPM?", o: ["El plato da 7 200 vueltas por minuto", "Guarda 7 200 GB", "Tiene 7 200 cabezales", "Pesa 7 200 gramos"], c: 0, e: "Son 120 vueltas por segundo." },
        { t: "vf", p: "El cabezal de un disco duro toca el plato al leer.", c: false, e: "Flota a unos nanómetros de distancia." },
        { t: "om", p: "¿Por qué el disco duro es lento con muchos archivos pequeños?", o: ["Debe mover el brazo y esperar el giro para cada uno", "Porque se calienta", "Porque no tiene caché", "Porque usa luz"], c: 0, e: "Unos 10 ms por salto." },
        { t: "om", p: "¿Para qué se recomienda hoy un disco duro?", o: ["Respaldos y archivos grandes por su bajo costo por TB", "Para el sistema operativo de una PC nueva", "Para la RAM", "Para la tarjeta gráfica"], c: 0, e: "Es el más barato por terabyte." }
      ],
      res: ["El disco duro guarda los datos magnetizando zonas de platos que giran.", "Un brazo con cabezales flota a nanómetros del plato.", "Cada salto a otro lugar tarda unos 10 ms: es lento con archivos pequeños.", "Es sensible a los golpes y nunca se abre.", "Hoy se usa sobre todo para respaldos por su bajo costo por TB."]
    },
    {
      id: "6-3", t: "La unidad SSD", d: "Memoria flash sin partes móviles; celdas y controlador.", min: 35,
      preg: "Un SSD no tiene ninguna pieza que se mueva. ¿Por qué eso lo hace tan rápido?",
      obj: ["Explicar cómo funciona un SSD.", "Describir el papel de su controlador.", "Comparar un SSD con un disco duro."],
      txt: `Un **[[SSD]]** (unidad de estado sólido) guarda los datos en chips de **[[flash|memoria flash]]**, la misma tecnología de las memorias USB y los celulares (lección 5.8). «Estado sólido» significa que **no tiene partes móviles**: todo es electrónico.

## Por dentro
- **Chips de memoria flash NAND:** donde viven los datos, en celdas que atrapan electrones.
- **Controlador:** un pequeño procesador que administra todo: dónde escribir, cómo repartir el desgaste, cómo corregir errores.
- **Memoria caché** (en muchos modelos): un chip de RAM o una zona rápida para acelerar las escrituras.

## Por qué es tan rápido
Para encontrar un dato no hay que mover ningún brazo ni esperar a que gire un plato: el controlador va directo a la celda. El tiempo de acceso baja de unos **10 milisegundos** (disco duro) a unos **0,1 milisegundos o menos**: ¡100 veces menos! Además, el controlador lee **varios chips a la vez**, en paralelo.

| | Disco duro | SSD SATA |
|---|---|---|
| Tiempo de acceso | ≈ 10 ms | ≈ 0,1 ms |
| Lectura continua | 150–250 MB/s | ≈ 550 MB/s |
| Archivos pequeños | Muy lento | Muy rápido |
| Ruido | Sí | Silencioso |
| Golpes | Muy sensible | Resistente |
| Consumo | Mayor | Menor |
| Precio por GB | Más bajo | Más alto |

La gran ventaja no es solo la velocidad continua, sino la velocidad con **archivos pequeños**, que es justo lo que se usa al arrancar el sistema y abrir programas.

## Las celdas guardan varios bits
Para abaratar, cada celda puede guardar más de un bit distinguiendo varios niveles de carga:

| Tipo | Bits por celda | Características |
|---|---|---|
| SLC | 1 | Muy duradera y cara |
| MLC | 2 | Equilibrada |
| TLC | 3 | La más común hoy |
| QLC | 4 | Barata y de gran capacidad, menos duradera |

## Escribir en flash tiene truco
Las celdas se escriben por **páginas** (unos KB), pero solo se pueden **borrar por bloques** grandes. Por eso el controlador hace malabares: escribe los datos nuevos en celdas vacías y reorganiza en segundo plano. Para ayudarlo, el sistema operativo le avisa qué datos ya no se usan con un comando llamado **TRIM**, que se activa solo en los sistemas modernos.

## Formatos
- **2,5 pulgadas con conexión SATA:** del tamaño de un disco de laptop; reemplaza fácilmente a un disco duro.
- **M.2:** una tarjetita del tamaño de un chicle; puede ser SATA o NVMe (lección 6.4).

?> Un SSD lleno casi al 100 % se vuelve más lento: el controlador tiene menos celdas libres para trabajar. Deja al menos un 10–15 % libre.`,
      fig: "ssd", figTxt: "Controlador y chips de memoria flash: sin partes móviles.",
      vida: "Las laptops actuales casi siempre traen SSD: por eso encienden en segundos, son silenciosas y resisten mejor un golpe que las de hace diez años.",
      ej: { enun: "Un programa necesita leer 5 000 archivos pequeños. ¿Cuánto tarda solo en accesos con disco duro (10 ms) y con SSD (0,1 ms)?", pasos: ["Disco duro: 5 000 × 10 ms = 50 000 ms = 50 s.", "SSD: 5 000 × 0,1 ms = 500 ms = 0,5 s."], res: "50 segundos frente a medio segundo: 100 veces menos." },
      act: "Abre el Administrador de tareas → Rendimiento → Disco y fíjate si dice «SSD» o «HDD». Si tienes SSD, observa cuánto tarda en abrir un programa grande.",
      err: ["Creer que un imán puede borrar un SSD: guarda cargas eléctricas, no magnetismo.", "Desfragmentar un SSD: no hace falta y solo lo desgasta (el sistema lo optimiza solo).", "Llenarlo al 100 %."],
      quiz: [
        { t: "om", p: "¿Qué significa «estado sólido»?", o: ["Que no tiene partes móviles", "Que es muy pesado", "Que no se puede mojar", "Que es de piedra"], c: 0, e: "Todo es electrónico." },
        { t: "om", p: "¿Dónde guarda los datos un SSD?", o: ["En chips de memoria flash", "En platos magnéticos", "En la RAM", "En un CD"], c: 0, e: "Como las memorias USB." },
        { t: "om", p: "¿Qué hace el controlador de un SSD?", o: ["Administra dónde se escribe y reparte el desgaste", "Gira los platos", "Enfría el procesador", "Muestra la imagen"], c: 0, e: "Es el procesador del SSD." },
        { t: "vf", p: "La mayor ventaja del SSD es su rapidez con muchos archivos pequeños.", c: true, e: "El tiempo de acceso es unas 100 veces menor." },
        { t: "om", p: "¿Qué tipo de celda flash guarda 3 bits?", o: ["TLC", "SLC", "MLC", "QLC"], c: 0, e: "TLC = triple." }
      ],
      res: ["El SSD guarda los datos en chips de memoria flash, sin partes móviles.", "Su controlador administra la escritura y el desgaste.", "Su tiempo de acceso es unas 100 veces menor que el de un disco duro.", "Es silencioso, resistente a golpes y consume menos.", "Deja al menos un 10–15 % libre para que siga rápido."]
    },
    {
      id: "6-4", t: "NVMe y M.2", d: "SATA frente a NVMe; el carril rápido por PCIe.", min: 35,
      preg: "Dos SSD con la misma forma de chicle: uno lee a 550 MB/s y el otro a 5 000. ¿Cómo puede ser?",
      obj: ["Distinguir el formato M.2 de la conexión NVMe.", "Comparar SATA y NVMe.", "Identificar qué SSD acepta una placa."],
      txt: `Aquí hay dos ideas que se confunden mucho: una es la **forma** del SSD y otra es la **conexión** por la que viajan sus datos.

## M.2: una forma
**[[M.2]]** es un **formato físico**: una tarjetita delgada, sin cables, que se atornilla directamente a la [[tarjeta madre]]. El tamaño más común es **2280**: 22 mm de ancho y 80 mm de largo. También hay 2230 y 2242, más cortos, en laptops pequeñas y consolas portátiles.

## SATA y NVMe: dos conexiones
Un SSD M.2 puede hablar con la computadora de dos formas:
- **[[SATA]]:** la misma conexión que usaban los discos duros. Su límite es de unos **550 MB/s**. Un SSD M.2 SATA es igual de rápido que uno de 2,5 pulgadas SATA.
- **[[NVMe]]:** una conexión diseñada para memoria flash que viaja directamente por carriles **[[PCI Express]]**, el mismo bus rápido de la tarjeta gráfica (lección 7.4). Llega a **3 500, 7 000 o más de 12 000 MB/s**, según la generación.

| Conexión | Generación | Velocidad máxima aproximada |
|---|---|---|
| SATA | III | 550 MB/s |
| NVMe | PCIe 3.0 x4 | 3 500 MB/s |
| NVMe | PCIe 4.0 x4 | 7 000 MB/s |
| NVMe | PCIe 5.0 x4 | 12 000 MB/s o más |

Comparado con una carretera: SATA sería una carretera de un carril con límite de velocidad; NVMe, una autopista de cuatro carriles.

## Cómo distinguirlos
- La etiqueta del SSD dice «NVMe» o «SATA».
- Las **muescas** del conector: los NVMe suelen tener una sola muesca (llamada clave M) y los M.2 SATA suelen tener dos (B y M).
- El manual de la placa indica qué acepta cada ranura M.2: algunas solo aceptan NVMe, otras ambos.

## ¿Se nota la diferencia?
- **De disco duro a cualquier SSD:** muchísimo.
- **De SSD SATA a NVMe:** se nota al copiar archivos grandes y en algunas cargas de juegos, pero menos al arrancar o abrir programas comunes.
- **Entre generaciones de NVMe:** para uso normal, casi nada. Conviene si editas video o mueves archivos enormes.

## Instalar un SSD M.2
1. Con el equipo apagado y desenchufado, ubica la ranura M.2 (a veces bajo un disipador metálico).
2. Inserta el SSD inclinado unos 30 grados.
3. Bájalo y fíjalo con el **tornillo pequeño** o el seguro de plástico.
4. Si la placa trae disipador, quítale el plástico protector a la almohadilla térmica y colócalo encima.

?> Los NVMe más rápidos se calientan: muchos traen disipador o lo usan de la placa.`,
      fig: "placa", figTxt: "La ranura M.2 está en la placa, cerca de la ranura PCIe principal.",
      vida: "Las consolas de videojuegos recientes usan SSD NVMe: por eso los juegos cargan en segundos en lugar del minuto o más que tardaban con disco duro.",
      ej: { enun: "¿Cuánto tarda en copiar 20 GB un SSD SATA (≈ 500 MB/s) y un NVMe PCIe 4.0 (≈ 5 000 MB/s), en condiciones ideales?", pasos: ["20 GB = 20 000 MB.", "SATA: 20 000 ÷ 500 = 40 s.", "NVMe: 20 000 ÷ 5 000 = 4 s."], res: "40 segundos frente a 4 segundos." },
      act: "Busca el manual de tu tarjeta madre (o la ficha de tu laptop) y averigua cuántas ranuras M.2 tiene y si aceptan NVMe, SATA o ambas.",
      err: ["Pensar que todo SSD M.2 es NVMe: algunos son SATA.", "Comprar un NVMe para una ranura que solo acepta SATA.", "Olvidar el tornillo del M.2, que es muy pequeño y se pierde fácil."],
      quiz: [
        { t: "om", p: "¿Qué es M.2?", o: ["Un formato físico de tarjeta para SSD", "Una velocidad de internet", "Un tipo de RAM", "Una marca"], c: 0, e: "Puede ser SATA o NVMe." },
        { t: "om", p: "¿Por qué bus viajan los datos de un SSD NVMe?", o: ["PCI Express", "SATA", "USB", "HDMI"], c: 0, e: "Por eso es mucho más rápido." },
        { t: "om", p: "¿Cuál es la velocidad máxima aproximada de SATA?", o: ["550 MB/s", "7 000 MB/s", "50 MB/s", "100 GB/s"], c: 0, e: "Es el límite de la conexión SATA III." },
        { t: "vf", p: "Un SSD M.2 SATA es mucho más rápido que un SSD SATA de 2,5 pulgadas.", c: false, e: "Usan la misma conexión y tienen el mismo límite." },
        { t: "om", p: "¿Dónde se nota más la diferencia entre SATA y NVMe?", o: ["Al copiar archivos muy grandes", "Al escribir un documento", "Al mover el mouse", "Al leer el correo"], c: 0, e: "En uso normal la diferencia es pequeña." }
      ],
      res: ["M.2 es la forma; SATA y NVMe son las conexiones.", "SATA llega a unos 550 MB/s.", "NVMe usa carriles PCIe y llega a miles de MB/s.", "Revisa en el manual qué acepta cada ranura M.2.", "De disco duro a SSD se nota muchísimo; de SATA a NVMe, menos en uso normal."]
    },
    {
      id: "6-5", t: "Comparar y elegir almacenamiento", d: "Velocidad, precio por GB, ruido, durabilidad y uso recomendado.", min: 35,
      preg: "Tienes un presupuesto limitado: ¿un SSD pequeño o un disco duro grande?",
      obj: ["Comparar HDD, SSD SATA y NVMe con criterios claros.", "Calcular el precio por GB.", "Recomendar una combinación según el uso."],
      txt: `Ya conoces los tres tipos: [[disco duro]], [[SSD]] SATA y [[NVMe]]. Ahora toca elegir.

## Comparación general
| Criterio | Disco duro | SSD SATA | SSD NVMe |
|---|---|---|---|
| Velocidad al arrancar y abrir programas | Lenta | Muy rápida | Muy rápida |
| Copia de archivos grandes | 150–250 MB/s | ≈ 550 MB/s | 3 500–12 000 MB/s |
| Precio por GB | El más bajo | Medio | Medio (casi igual que SATA) |
| Capacidades comunes | 1–20 TB | 250 GB–4 TB | 250 GB–4 TB |
| Ruido | Sí | No | No |
| Golpes | Sensible | Resistente | Resistente |
| Consumo | Mayor | Bajo | Bajo |

Hoy, un NVMe cuesta casi lo mismo que un SSD SATA de igual capacidad, así que si tu placa lo admite, suele ser la mejor compra.

## El precio por GB
Para comparar, divide el precio entre la capacidad. Por ejemplo, si un SSD de 1 TB (1 000 GB) cuesta 1 000 y un disco duro de 4 TB cuesta 1 600:
- SSD: 1 000 ÷ 1 000 = **1 por GB**.
- Disco duro: 1 600 ÷ 4 000 = **0,40 por GB**.

El disco duro es más barato por GB, pero mucho más lento. (Los precios son de ejemplo: compara siempre en tu país.)

## La combinación ganadora
Muchas PC usan **dos unidades**:
- Un **SSD** (de preferencia NVMe) para el **sistema operativo, los programas y los juegos** que más usas: todo abre rápido.
- Un **disco duro** grande para **fotos, videos, música y respaldos**, que no necesitan tanta velocidad.

En laptops casi siempre hay espacio para una sola unidad: elige un SSD con la capacidad suficiente y usa un disco externo o la nube para lo demás.

## Recomendaciones orientativas
| Uso | Recomendación |
|---|---|
| Oficina y estudio | SSD de 500 GB |
| Juegos | NVMe de 1–2 TB |
| Fotografía y video | NVMe de 1 TB para trabajar + disco duro de 4 TB o más para el archivo |
| Respaldos | Disco duro externo de al menos el doble de tus datos |

## Otras cifras de la ficha técnica
- **TBW** (terabytes escritos): cuántos datos se pueden escribir antes del desgaste esperado (lección 6.9).
- **Garantía**: 3 a 5 años en buenos SSD.
- **Caché DRAM**: los SSD que la tienen mantienen mejor la velocidad en tareas pesadas.

?> Evita el disco duro como disco principal de una computadora nueva: aunque sea más barato, la diferencia de velocidad en el uso diario es enorme.`,
      form: [["Precio por GB = precio ÷ capacidad en GB", "Sirve para comparar discos de distinto tamaño."]],
      fig: "hdd", figTxt: "El disco duro sigue siendo el más barato por GB, ideal para guardar mucho.",
      vida: "Si tu PC tiene un disco duro de 1 TB lleno de fotos, puedes agregar un SSD de 500 GB para el sistema y los programas, y dejar el disco duro para las fotos: obtienes velocidad sin perder espacio.",
      ej: { enun: "Para una PC de juegos con presupuesto para 1 TB de SSD o 4 TB de disco duro, ¿qué conviene?", pasos: ["Los juegos cargan mucho más rápido desde un SSD.", "1 TB alcanza para el sistema y varios juegos grandes.", "Más adelante se puede agregar un disco duro para videos y respaldos."], res: "Un SSD NVMe de 1 TB ahora y, si hace falta, un disco duro después." },
      act: "En el simulador, compara las tres unidades copiando un juego de 60 GB. Después busca en una tienda en línea el precio de un SSD de 1 TB y de un disco duro de 2 TB y calcula el precio por GB de cada uno.", sim: "S8",
      err: ["Elegir solo por capacidad sin pensar en la velocidad.", "Comprar un SSD demasiado pequeño que se llena enseguida.", "Comparar precios sin calcular el costo por GB."],
      quiz: [
        { t: "om", p: "¿Qué tipo tiene el precio por GB más bajo?", o: ["El disco duro", "El SSD SATA", "El SSD NVMe", "La RAM"], c: 0, e: "Por eso sigue usándose para respaldos." },
        { t: "num", p: "Un disco de 2 000 GB cuesta 1 000. ¿Cuál es su precio por GB?", r: 0.5, e: "1 000 ÷ 2 000 = 0,5 por GB." },
        { t: "om", p: "¿Qué combinación se recomienda en muchas PC de escritorio?", o: ["SSD para sistema y programas + disco duro para archivos grandes", "Solo disco duro", "Solo memoria USB", "Dos discos duros"], c: 0, e: "Velocidad donde importa y capacidad barata." },
        { t: "vf", p: "Hoy un NVMe suele costar casi lo mismo que un SSD SATA de igual capacidad.", c: true, e: "Si la placa lo acepta, suele convenir." },
        { t: "om", p: "¿Qué indica el TBW de un SSD?", o: ["Cuántos datos se pueden escribir antes del desgaste esperado", "Su temperatura", "Su peso", "Su velocidad"], c: 0, e: "Terabytes escritos." }
      ],
      res: ["Disco duro: barato y grande, pero lento.", "SSD SATA y NVMe: rápidos; NVMe es mejor si la placa lo acepta.", "Compara con el precio por GB.", "Lo ideal: SSD para el sistema y disco duro para archivos y respaldos.", "No uses un disco duro como disco principal de un equipo nuevo."]
    },
    {
      id: "6-6", t: "Particiones y sistemas de archivos", d: "NTFS, FAT32, exFAT, ext4 y APFS; por qué una USB no acepta un archivo de 5 GB.", min: 40,
      preg: "Tu memoria USB tiene 32 GB libres, pero no te deja copiar una película de 5 GB. ¿Por qué?",
      obj: ["Explicar qué es una partición.", "Explicar qué hace un sistema de archivos.", "Elegir el sistema de archivos adecuado para cada uso."],
      txt: `Un disco nuevo es solo un enorme espacio de bloques numerados. Para guardar archivos con nombre y carpetas, primero hay que **organizarlo**.

## Particiones: dividir el terreno
Una **[[partición]]** es una división del disco que el sistema trata como si fuera un disco aparte. Es como dividir un terreno en lotes. Un disco puede tener una sola partición o varias:
- Windows suele crear una partición pequeña de arranque, una de recuperación y la principal (C:).
- Puedes tener una partición para el sistema y otra para tus datos.
- Si instalas Windows y Linux en el mismo disco, cada uno usa su propia partición.

## El sistema de archivos: el índice de la biblioteca
Dentro de cada partición hace falta un **[[sistema de archivos]]**: la forma de organizar los datos. Funciona como el **índice de una biblioteca**: guarda el nombre de cada archivo, en qué carpeta está, su tamaño, fechas, permisos y **en qué bloques del disco** están sus pedazos. Darle formato a una partición es crear un sistema de archivos vacío.

## Los más comunes
| Sistema | Dónde se usa | Límite de archivo | Notas |
|---|---|---|---|
| NTFS | Windows | Enorme | Permisos y registro de cambios; Mac solo lo lee |
| FAT32 | USB antiguas, cámaras | **4 GB** | Lo entiende casi cualquier aparato |
| exFAT | USB y tarjetas SD modernas | Enorme | Ideal para intercambiar entre Windows y Mac |
| ext4 | Linux | Enorme | El más usado en Linux |
| APFS | Mac, iPhone | Enorme | Optimizado para SSD |

¡Ahí está la respuesta a la pregunta inicial! Muchas memorias USB vienen en **FAT32**, que no acepta archivos de más de **4 GB**. Formateándola en **exFAT** (después de respaldar lo que tenga) se soluciona.

## Borrar no es destruir
Cuando borras un archivo y vacías la papelera, normalmente el sistema de archivos solo **marca su espacio como libre** en el índice; los datos siguen ahí hasta que algo los sobrescribe. Por eso existen programas de recuperación… y por eso, antes de regalar o vender un disco, hay que **borrarlo de forma segura** (con la opción de restablecer el equipo o herramientas de borrado). En los SSD, el comando TRIM suele hacer que los datos borrados desaparezcan pronto.

## La fragmentación
En un disco duro, si los pedazos de un archivo quedan dispersos, leerlo es más lento (más saltos del cabezal). **Desfragmentar** los junta. Windows lo hace solo en los discos duros; en los SSD no hace falta.

?> Formatear borra el índice (y a veces los datos): antes de formatear cualquier disco o USB, copia lo que quieras conservar.`,
      fig: "arbol", figTxt: "El sistema de archivos organiza carpetas y archivos como un árbol.",
      vida: "Si tu cámara o tu televisor no reconocen una memoria USB, puede ser por el sistema de archivos: muchos aparatos solo leen FAT32 o exFAT, no NTFS.",
      ej: { enun: "Quieres llevar una película de 6 GB a la casa de un amigo con Mac y la USB está en FAT32. ¿Qué haces?", pasos: ["FAT32 no acepta archivos de más de 4 GB.", "NTFS no se puede escribir fácilmente desde Mac.", "Respalda el contenido de la USB y formatéala en exFAT.", "Copia la película."], res: "Formatear la USB en exFAT, que acepta archivos grandes y funciona en Windows y Mac." },
      act: "Haz clic derecho en una memoria USB o en tu disco → Propiedades y anota su sistema de archivos. Explica si podría guardar un archivo de 10 GB.",
      err: ["Formatear sin respaldar.", "Pensar que vaciar la papelera destruye los datos para siempre.", "Desfragmentar un SSD."],
      quiz: [
        { t: "om", p: "¿Qué sistema de archivos no acepta archivos de más de 4 GB?", o: ["FAT32", "NTFS", "exFAT", "ext4"], c: 0, e: "Es su límite clásico." },
        { t: "om", p: "¿Qué es una partición?", o: ["Una división del disco que se trata como un disco aparte", "Un archivo de música", "Una parte del procesador", "Una red"], c: 0, e: "Como dividir un terreno en lotes." },
        { t: "om", p: "¿Qué sistema de archivos conviene para intercambiar archivos grandes entre Windows y Mac?", o: ["exFAT", "FAT32", "NTFS", "ext4"], c: 0, e: "Lo leen y escriben ambos." },
        { t: "vf", p: "Vaciar la papelera siempre destruye los datos de forma irrecuperable.", c: false, e: "Muchas veces solo se marca el espacio como libre." },
        { t: "om", p: "¿Qué sistema de archivos usa Windows normalmente?", o: ["NTFS", "APFS", "ext4", "FAT12"], c: 0, e: "NTFS maneja permisos y archivos grandes." }
      ],
      res: ["Una partición divide el disco en partes independientes.", "El sistema de archivos es el índice que organiza archivos y carpetas.", "FAT32 no acepta archivos de más de 4 GB; exFAT sí.", "Borrar suele marcar el espacio como libre, no destruir los datos.", "Antes de formatear, respalda."]
    },
    {
      id: "6-7", t: "Almacenamiento externo", d: "USB, tarjetas SD, discos externos y NAS.", min: 30,
      preg: "¿Es buena idea guardar todos tus trabajos solo en una memoria USB?",
      obj: ["Comparar memorias USB, tarjetas SD, discos externos y NAS.", "Usar el almacenamiento externo de forma segura."],
      txt: `El almacenamiento externo sirve para **llevar archivos**, **ampliar espacio** y, sobre todo, para **respaldos**.

## Memorias USB
Pequeñas, baratas y prácticas. Por dentro tienen memoria flash y un controlador sencillo. Su velocidad varía muchísimo: las económicas pueden escribir a solo 10–30 MB/s, mientras que las buenas con [[USB]] 3.2 superan los 100–400 MB/s. Son fáciles de **perder** y de **dañar**, y su flash suele ser de baja calidad: **no son buenas para guardar lo único que tienes**.

## Tarjetas SD y microSD
Las usan cámaras, consolas portátiles, drones y algunos celulares. Tienen clases de velocidad: la **U3** o **V30** garantiza al menos 30 MB/s de escritura, necesaria para grabar video 4K. Como las USB, son prácticas pero frágiles para guardar a largo plazo.

## Discos externos
Un disco duro o SSD dentro de una carcasa con conexión USB.
- **Disco duro externo:** mucha capacidad a buen precio; ideal para **respaldos**. Sensible a golpes, sobre todo mientras funciona.
- **SSD externo:** pequeño, rápido y resistente; ideal para llevar proyectos grandes o jugar desde una consola.

## NAS: el almacenamiento de la casa
Un **NAS** (almacenamiento conectado a la red) es una pequeña computadora con uno o varios discos, conectada al router. Todos los equipos de la casa pueden guardar ahí sus archivos y respaldos por la red. Muchos usan **dos discos con copia espejo** (RAID 1): si uno falla, el otro tiene todo.

## Velocidad según el puerto
| Conexión | Velocidad máxima aproximada |
|---|---|
| USB 2.0 | 40 MB/s reales |
| USB 3.2 Gen 1 (5 Gbps) | ≈ 450 MB/s |
| USB 3.2 Gen 2 (10 Gbps) | ≈ 1 000 MB/s |
| USB4 o Thunderbolt | ≈ 2 500–3 500 MB/s |

Un SSD externo rápido conectado a un puerto USB 2.0 irá lento: el puerto lo limita (lección 10.7).

## Buenas prácticas
- **«Expulsar» antes de desconectar:** si lo desconectas mientras se escribe, puedes dañar archivos.
- No dependas de una USB como único lugar para tus trabajos: haz respaldos.
- Ten cuidado con USB encontradas o desconocidas: pueden contener programas maliciosos (lección 14.2).
- Para respaldos, desconecta el disco externo cuando termines: así un virus no puede alcanzarlo (lección 14.7).`,
      fig: "puertos", figTxt: "El puerto también limita la velocidad del almacenamiento externo.",
      vida: "Muchas personas han perdido su tesis o un trabajo final porque estaba solo en una memoria USB que se perdió o se dañó. Una copia en la nube o en la computadora lo habría evitado.",
      ej: { enun: "Quieres respaldar 400 GB de fotos de la familia. ¿Qué compras?", pasos: ["Una USB de 400 GB sería cara y frágil.", "Un disco duro externo de 1 TB es barato y tiene espacio para crecer.", "Además conviene una segunda copia en la nube o en otro disco guardado en otra casa."], res: "Un disco duro externo de 1 TB o más, más una copia fuera de casa (regla 3-2-1)." },
      act: "Revisa qué memorias USB, tarjetas o discos externos tienes en casa. Anota su capacidad, qué guardan y si esa información existe también en otro lugar.",
      err: ["Desconectar sin «expulsar» mientras se copian archivos.", "Guardar el único ejemplar de un trabajo en una USB.", "Conectar memorias USB desconocidas."],
      quiz: [
        { t: "om", p: "¿Qué es un NAS?", o: ["Almacenamiento conectado a la red de la casa", "Un tipo de RAM", "Una tarjeta gráfica", "Un antivirus"], c: 0, e: "Todos los equipos pueden usarlo por la red." },
        { t: "om", p: "¿Por qué hay que «expulsar» una USB antes de quitarla?", o: ["Para que termine de escribir y no se dañen archivos", "Para que se enfríe", "Por estética", "Para cargarla"], c: 0, e: "Puede haber escrituras pendientes." },
        { t: "vf", p: "Un SSD externo rápido en un puerto USB 2.0 irá tan rápido como en USB 3.2.", c: false, e: "El puerto lo limita a unos 40 MB/s." },
        { t: "om", p: "¿Qué es más recomendable para respaldos grandes y baratos?", o: ["Un disco duro externo", "Una tarjeta microSD", "Un CD", "La RAM"], c: 0, e: "Mucha capacidad a buen precio." },
        { t: "om", p: "¿Qué clase de tarjeta SD conviene para grabar video 4K?", o: ["U3 o V30", "La más barata", "Cualquiera", "Clase 2"], c: 0, e: "Garantizan al menos 30 MB/s de escritura." }
      ],
      res: ["Las USB y tarjetas SD son prácticas pero frágiles para guardar a largo plazo.", "Los discos externos son ideales para respaldos.", "Un NAS comparte almacenamiento con toda la casa por la red.", "El puerto USB limita la velocidad.", "Expulsa antes de desconectar y no tengas una sola copia."]
    },
    {
      id: "6-8", t: "La nube", d: "Tus archivos en computadoras de otros: ventajas y riesgos.", min: 30,
      preg: "Cuando guardas una foto «en la nube», ¿dónde está físicamente?",
      obj: ["Explicar qué es el almacenamiento en la nube.", "Evaluar sus ventajas y riesgos.", "Distinguir sincronizar de respaldar."],
      txt: `«La **[[nube]]**» suena a algo etéreo, pero no tiene nada de misterioso: son **discos en [[servidor|servidores]] de otra empresa**, en grandes centros de datos, a los que te conectas por internet. Tus fotos en la nube están en discos duros y SSD reales, en edificios llenos de computadoras, probablemente en otro país.

## Cómo funciona
1. Instalas la aplicación de un servicio (Google Drive, OneDrive, iCloud, Dropbox…) o usas su página web.
2. Los archivos de una carpeta se **suben** a los servidores del servicio.
3. Puedes verlos desde cualquier equipo con tu cuenta, y los cambios se **sincronizan** entre tus dispositivos.
4. El servicio guarda **varias copias** en distintos discos y, a menudo, en distintos edificios.

## Ventajas
- **Acceso desde cualquier lugar** y cualquier dispositivo.
- **Protección ante desastres locales:** si se pierde o se roba tu laptop, tus archivos siguen ahí.
- **Compartir y colaborar:** varias personas editando el mismo documento.
- **Sin mantenimiento:** la empresa se encarga de los discos y sus fallas.

## Riesgos y limitaciones
- **Depende de internet:** sin conexión, quizás no puedas abrir tus archivos (salvo los que tengas sincronizados).
- **Privacidad:** tus datos están en manos de una empresa. Lee qué hace con ellos.
- **Seguridad de la cuenta:** si alguien roba tu contraseña, accede a todo. Usa una contraseña única y **verificación en dos pasos** (lección 14.6).
- **Costo:** el espacio gratuito es limitado; más espacio requiere un pago mensual.
- **El servicio puede cambiar** sus condiciones o cerrar.

## Sincronizar no es respaldar
Esta es la trampa más común. Si la nube **sincroniza** una carpeta y tú **borras** un archivo por error (o un virus cifra tus archivos), ¡la nube también lo borra o lo cifra en todos tus dispositivos! Muchos servicios guardan versiones anteriores y una papelera por un tiempo limitado, pero no es lo mismo que un respaldo independiente.

| | Sincronización | Respaldo |
|---|---|---|
| Objetivo | Tener lo mismo en todos lados | Poder recuperar lo perdido |
| Si borras un archivo | Se borra en todos lados | La copia sigue existiendo |

Por eso la nube funciona mejor como **una de las copias** de la regla 3-2-1, no como la única (lección 14.7).`,
      fig: "nube", figTxt: "La nube son computadoras de otra empresa conectadas por internet.",
      vida: "Las fotos de tu celular probablemente se respaldan solas en la nube si tienes activada esa opción. Revisa cuánto espacio te queda: cuando se llena, deja de respaldar sin avisarte mucho.",
      ej: { enun: "Borras sin querer una carpeta sincronizada con la nube. ¿Qué haces?", pasos: ["Revisa la papelera de tu computadora.", "Entra a la página web del servicio y busca su papelera o «elementos eliminados».", "Muchos servicios permiten restaurar archivos o versiones anteriores durante 30 días aproximadamente.", "Para el futuro, ten además un respaldo independiente."], res: "Normalmente se puede recuperar desde la papelera del servicio, si no pasó demasiado tiempo." },
      act: "Revisa si tu celular respalda las fotos en la nube, en qué servicio y cuánto espacio te queda. Comprueba que tu cuenta tenga verificación en dos pasos.",
      err: ["Pensar que la nube es un lugar mágico sin riesgos.", "Confundir sincronización con respaldo.", "Usar la misma contraseña de la nube en otros sitios."],
      quiz: [
        { t: "om", p: "¿Dónde están físicamente los archivos «en la nube»?", o: ["En discos de servidores de una empresa", "En el aire", "En tu monitor", "En los satélites"], c: 0, e: "En centros de datos." },
        { t: "om", p: "¿Qué pasa si borras un archivo de una carpeta sincronizada?", o: ["Se borra en todos los dispositivos sincronizados", "Nada", "Se duplica", "Se imprime"], c: 0, e: "Sincronizar no es respaldar." },
        { t: "vf", p: "Activar la verificación en dos pasos protege tu almacenamiento en la nube.", c: true, e: "Aunque roben tu contraseña, necesitan el segundo paso." },
        { t: "om", p: "¿Cuál es una ventaja de la nube?", o: ["Proteger tus archivos si pierdes tu laptop", "Funcionar sin internet siempre", "Ser siempre gratis e ilimitada", "No necesitar contraseña"], c: 0, e: "Los archivos siguen en los servidores." },
        { t: "om", p: "La nube funciona mejor como…", o: ["Una de varias copias de tus datos", "La única copia", "Un sustituto de la RAM", "Un antivirus"], c: 0, e: "Encaja en la regla 3-2-1." }
      ],
      res: ["La nube son discos en servidores de otras empresas, a los que accedes por internet.", "Permite acceder desde cualquier lugar y protege ante pérdidas locales.", "Depende de internet y de la seguridad de tu cuenta.", "Sincronizar no es respaldar: un borrado se replica.", "Úsala como una de las copias de la regla 3-2-1."]
    },
    {
      id: "6-9", t: "Vida útil y fallas del almacenamiento", d: "SMART, TBW, ruidos de alarma y cómo cuidar tus datos.", min: 30,
      preg: "¿Puedes saber si tu disco está a punto de fallar antes de perder todo?",
      obj: ["Explicar cómo se desgastan los discos duros y los SSD.", "Interpretar los indicadores SMART y TBW.", "Reconocer señales de alarma y actuar a tiempo."],
      txt: `Todo almacenamiento envejece y falla algún día. La buena noticia: muchas veces **avisa antes**, si sabes dónde mirar.

## Cómo se desgasta cada tipo
- **Disco duro:** tiene partes mecánicas (motor, brazo, cojinetes) que se gastan con el uso, el calor y los golpes. Su vida típica es de **3 a 6 años** de uso intenso, aunque muchos duran más.
- **SSD:** no tiene partes móviles, pero sus celdas flash aguantan un número limitado de escrituras (lección 5.8). El fabricante indica el **TBW** (terabytes escritos): por ejemplo, 600 TBW significa que puedes escribir 600 TB antes del desgaste esperado. Si escribes 20 GB al día, eso daría ¡más de 80 años! En uso normal, un SSD dura muchos años.

## SMART: el chequeo médico del disco
Los discos llevan un sistema de autodiagnóstico llamado **[[SMART]]** que anota datos como:
- Horas de uso y número de encendidos.
- **Sectores reasignados**: zonas dañadas que el disco tuvo que sustituir. Si este número sube, es mala señal.
- Temperatura.
- En los SSD: **porcentaje de vida restante** y datos escritos.

Programas gratuitos (como CrystalDiskInfo en Windows o la utilidad Discos en Linux) muestran el estado SMART como «Bueno», «Precaución» o «Malo».

## Señales de alarma
| Señal | Qué puede indicar |
|---|---|
| Clics repetidos o ruidos raros (disco duro) | Falla mecánica inminente |
| Archivos que no abren o se dañan | Sectores defectuosos |
| El equipo se congela al leer el disco | El disco reintenta leer zonas dañadas |
| SMART en «Precaución» | Desgaste o sectores reasignados en aumento |
| El disco desaparece a ratos | Falla del disco o del cable |

## Qué hacer
1. **Respalda de inmediato** lo importante, empezando por lo más valioso. Cada hora que pasa puede empeorar.
2. No uses programas de reparación agresivos en un disco que hace ruidos: pueden acelerar la falla.
3. Reemplaza el disco y restaura tus datos desde el respaldo.
4. Si no había respaldo y los datos son muy valiosos, existen laboratorios de recuperación (caros), que trabajan en salas limpias.

## Cómo alargar su vida
- Evita golpes, sobre todo a los discos duros encendidos.
- Mantén una temperatura adecuada (buen flujo de aire).
- Usa un regulador o no-break para evitar apagones bruscos (lección 9.7).
- Deja espacio libre en los SSD.

+> Ningún cuidado sustituye a los respaldos: el disco que nunca falló simplemente todavía no ha fallado.`,
      form: [["Años de vida por escritura = TBW ÷ (GB escritos al día × 365 ÷ 1 000)", "300 TBW escribiendo 30 GB al día ≈ 27 años."]],
      fig: "hdd", figTxt: "Las piezas mecánicas del disco duro se desgastan con el tiempo.",
      vida: "Si tu computadora empieza a congelarse unos segundos al abrir archivos y el disco duro hace clics, no esperes: copia hoy mismo tus fotos y documentos a otro lugar.",
      ej: { enun: "Un SSD tiene 300 TBW y escribes unos 30 GB al día. ¿Cuántos años tardarías en llegar al TBW?", pasos: ["Por año: 30 GB × 365 = 10 950 GB ≈ 10,95 TB.", "300 TB ÷ 10,95 TB por año ≈ 27,4 años."], res: "Unos 27 años: en uso normal, el TBW no es un problema." },
      act: "Instala una herramienta para ver el estado SMART de tu disco (o busca en tu sistema la opción de salud del disco) y anota su estado, horas de uso y temperatura.",
      err: ["Ignorar los ruidos raros de un disco duro.", "Correr programas de reparación antes de respaldar.", "Creer que un SSD se desgasta en pocos meses: en uso normal dura años."],
      quiz: [
        { t: "om", p: "¿Qué es SMART?", o: ["El sistema de autodiagnóstico de los discos", "Un teléfono", "Un tipo de RAM", "Un antivirus"], c: 0, e: "Anota horas de uso, sectores dañados y más." },
        { t: "om", p: "¿Qué indica el TBW de un SSD?", o: ["Cuántos TB se pueden escribir antes del desgaste esperado", "Su capacidad", "Su velocidad de lectura", "Su temperatura máxima"], c: 0, e: "Terabytes escritos." },
        { t: "om", p: "Tu disco duro hace clics repetidos. ¿Qué haces primero?", o: ["Respaldar lo importante de inmediato", "Desfragmentarlo", "Golpearlo suavemente", "Ignorarlo"], c: 0, e: "Puede fallar en cualquier momento." },
        { t: "vf", p: "El número de sectores reasignados que sube es una mala señal.", c: true, e: "El disco está sustituyendo zonas dañadas." },
        { t: "om", p: "¿Qué alarga la vida de un disco duro?", o: ["Evitar golpes y calor", "Moverlo mientras funciona", "Llenarlo al 100 %", "Apagarlo desenchufando"], c: 0, e: "También un regulador o no-break." }
      ],
      res: ["Los discos duros se desgastan mecánicamente; los SSD, por escrituras.", "SMART es el chequeo médico del disco.", "El TBW indica la resistencia a escrituras de un SSD.", "Ruidos, archivos dañados y congelamientos son señales de alarma.", "Ante una señal, respalda de inmediato."]
    }
  ]
});
