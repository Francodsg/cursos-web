// M5. La memoria RAM
registrarModulo({
  id: "m5", n: 5, nivel: 2, titulo: "La memoria RAM", quizMin: 25, quizN: 15,
  objetivo: "Distinguir la memoria RAM del almacenamiento, explicar cómo funciona por dentro y la jerarquía de memoria, y decidir cuánta RAM hace falta.",
  clave: "ram memoria volatil ddr4 ddr5 dimm so-dimm doble canal latencia memoria virtual rom flash firmware jerarquia",
  actividades: ["Abrir el Administrador de tareas (pestaña Procesos) y anotar cuánta RAM usan tus cinco programas que más consumen; abrir 20 pestañas en el navegador y volver a medir.", "Usar el simulador [Jerarquía de memoria a escala humana](#/simulacion/S7) para comparar caché, RAM y disco.", "Averiguar qué tipo de RAM tiene tu computadora (DDR4 o DDR5, velocidad y número de módulos) en el Administrador de tareas → Rendimiento → Memoria."],
  ejemplos: ["Con 40 pestañas abiertas, un navegador puede usar 4 GB de RAM o más.", "Si la caché del procesador fuera tener algo en la mano, la RAM sería ir a la otra habitación y el disco duro, un viaje de meses."],
  sims: ["S7"], calcs: [], gen: ["bytesBits"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "diag", p: "Señala en la tarjeta madre las ranuras donde se instala la memoria RAM.", dia: "placa", c: "ram", cTexto: "las ranuras de RAM", e: "Son las cuatro ranuras largas y paralelas junto al zócalo del procesador.", lec: "5-5" },
    { t: "om", p: "¿Qué memoria conserva los datos sin energía?", o: ["La memoria flash", "La RAM", "Los registros", "La caché"], c: 0, e: "La flash es no volátil; la RAM, la caché y los registros sí se borran.", lec: "5-8" },
    { t: "vf", p: "Un módulo DDR4 entra en una ranura DDR5 si se empuja con fuerza.", c: false, e: "La muesca está en otro lugar; forzarlo daña la placa o el módulo.", lec: "5-5" }
  ],
  lecciones: [
    {
      id: "5-1", t: "¿Qué es la RAM?", d: "La mesa de trabajo del cocinero.", min: 30,
      preg: "Tu computadora tiene un disco de 512 GB, pero también «8 GB de RAM». ¿Para qué necesita otra memoria?",
      obj: ["Explicar qué es la memoria RAM y para qué sirve.", "Usar la comparación de la mesa de trabajo.", "Reconocer cuándo falta RAM."],
      txt: `La **[[memoria RAM]]** (memoria de acceso aleatorio) es la memoria de **trabajo** de la computadora. Ahí se cargan los programas que estás usando y los datos con que trabajan: el documento que escribes, la página web abierta, el nivel del juego.

## La mesa de trabajo
Sigamos con la cocina:
- El **procesador** es el cocinero.
- El **almacenamiento** (disco o SSD) es la **alacena**: guarda todo, pero está lejos.
- La **RAM** es la **mesa de trabajo**: ahí pones los ingredientes y utensilios que estás usando **ahora**.

El cocinero no trabaja dentro de la alacena: saca lo que necesita y lo pone en la mesa, donde lo alcanza rápido. Cuando abres un programa, la computadora lo **copia del almacenamiento a la RAM**, y desde ahí el procesador lo ejecuta.

## ¿Por qué «acceso aleatorio»?
«Aleatorio» aquí significa que se puede leer **cualquier posición en el mismo tiempo**, sin recorrer las anteriores, como abrir un libro directamente en la página 300. Lo contrario sería una cinta de casete, donde hay que adelantar hasta llegar a la canción.

## Muy rápida, pero olvidadiza
| Característica | RAM | Almacenamiento (SSD) |
|---|---|---|
| Velocidad | Decenas de GB por segundo | 0,5 a 7 GB por segundo |
| Tiempo de espera | ≈ 80 nanosegundos | ≈ 20 a 100 microsegundos |
| Capacidad típica | 8 a 32 GB | 256 GB a 2 TB |
| ¿Se borra al apagar? | **Sí** ([[volátil]]) | No |

La RAM es cientos de veces más rápida que un SSD, pero **pierde todo al apagarse** (lección 5.2).

## ¿Qué pasa si la mesa es pequeña?
Si abres muchos programas y la RAM se llena, la computadora tiene que mover cosas a un espacio de reserva en el disco (la **[[memoria virtual]]**, lección 5.7), que es muchísimo más lento. Es como un cocinero con una mesa diminuta que tiene que ir y venir a la alacena todo el tiempo. Síntomas:
- Todo se vuelve lento al cambiar de programa.
- Las pestañas del navegador se «recargan» solas.
- El disco trabaja sin parar.

## ¿Dónde está?
En una PC de escritorio, la RAM son **módulos** (tarjetitas alargadas) insertados en ranuras de la [[tarjeta madre]], junto al procesador. En muchas laptops delgadas y en los celulares viene **soldada** y no se puede ampliar.`,
      fig: "jerarquia", figTxt: "La RAM está entre la caché del procesador y el almacenamiento.",
      vida: "Cuando tu celular «cierra» las apps que tenías abiertas al volver a ellas tras un rato, es porque se quedó sin RAM y tuvo que sacarlas de la mesa de trabajo para hacer espacio.",
      ej: { enun: "Tienes 8 GB de RAM. El sistema usa 3 GB, el navegador 2,5 GB y un juego 4 GB. ¿Qué pasa?", pasos: ["Suma: 3 + 2,5 + 4 = 9,5 GB.", "La RAM es de 8 GB: faltan 1,5 GB.", "El sistema mueve parte de los datos a la memoria virtual en el disco."], res: "El equipo funciona, pero más lento; cerrar el navegador mientras juegas lo resuelve." },
      act: "Abre el Administrador de tareas → Rendimiento → Memoria: anota cuánta RAM tienes, cuánta está en uso y a qué velocidad trabaja.",
      err: ["Confundir RAM con almacenamiento: «tengo 512 GB de memoria» suele referirse al disco.", "Creer que la RAM guarda tus archivos para siempre.", "Pensar que más RAM siempre acelera todo: solo ayuda si te faltaba."],
      quiz: [
        { t: "om", p: "En la comparación de la cocina, la RAM es…", o: ["La mesa de trabajo", "La alacena", "El cocinero", "La receta"], c: 0, e: "Ahí está lo que se usa en este momento." },
        { t: "om", p: "¿Qué pasa con la RAM al apagar la computadora?", o: ["Se borra", "Se guarda en la nube", "Se duplica", "Nada"], c: 0, e: "Es volátil." },
        { t: "om", p: "¿Qué significa «acceso aleatorio»?", o: ["Se puede leer cualquier posición en el mismo tiempo", "Los datos se guardan al azar", "Se borra sola al azar", "Solo se lee en orden"], c: 0, e: "No hay que recorrer las posiciones anteriores." },
        { t: "vf", p: "Cuando falta RAM, la computadora usa el disco como memoria de reserva, que es más lenta.", c: true, e: "Se llama memoria virtual." },
        { t: "om", p: "¿Qué es más rápido?", o: ["La RAM", "El SSD", "El disco duro", "Una memoria USB"], c: 0, e: "La RAM es cientos de veces más rápida que un SSD." }
      ],
      res: ["La RAM es la memoria de trabajo donde están los programas y datos en uso.", "Es como la mesa de trabajo del cocinero; el almacenamiento es la alacena.", "Es muy rápida pero volátil: se borra al apagar.", "Si se llena, la computadora usa el disco como reserva y se vuelve lenta.", "En PC son módulos en ranuras; en laptops delgadas y celulares suele ir soldada."]
    },
    {
      id: "5-2", t: "RAM frente a almacenamiento", d: "Por qué se borra al apagar; abrir un archivo es pasarlo a la mesa.", min: 30,
      preg: "Si escribes un trabajo durante una hora sin guardar y se va la luz, ¿por qué lo pierdes todo?",
      obj: ["Explicar la diferencia entre memoria volátil y no volátil.", "Describir qué pasa al abrir y al guardar un archivo."],
      txt: `Mucha gente usa la palabra «memoria» para todo. Pero en una computadora hay dos cosas muy distintas: la **memoria RAM** y el **[[almacenamiento]]**.

## Volátil y no volátil
- La RAM es **[[volátil]]**: guarda cada bit con una carga eléctrica diminuta que se escapa en milisegundos. Necesita energía constante (y un «refresco» continuo, lección 5.3). Al cortar la luz, todo desaparece.
- El almacenamiento (SSD, disco duro, memoria USB) es **no volátil**: guarda los datos de una forma que permanece sin energía (cargas atrapadas en la memoria flash, imanes en el disco duro).

## Qué pasa al abrir un archivo
1. Haces doble clic en «tarea.docx».
2. El sistema operativo copia el **programa** (el editor de texto) del almacenamiento a la RAM, si no estaba ya.
3. Copia el **archivo** «tarea.docx» del almacenamiento a la RAM.
4. Mientras escribes, **solo cambia la copia que está en la RAM**. El archivo del disco sigue igual que antes.

## Qué pasa al guardar
Cuando presionas **Guardar** (Ctrl + S), la copia de la RAM se **escribe** en el almacenamiento y reemplaza la versión anterior. Hasta ese momento, tus cambios solo existían en la RAM. Por eso, si se va la luz sin haber guardado, **se pierde todo lo que no estaba guardado**.

| Acción | RAM | Almacenamiento |
|---|---|---|
| Abrir | Recibe una copia | No cambia |
| Escribir | Cambia la copia | No cambia |
| Guardar | Sigue igual | Recibe la nueva versión |
| Apagar sin guardar | Se pierde todo | Queda la versión anterior |

## Autoguardado y recuperación
Muchos programas modernos guardan **automáticamente** cada pocos minutos o en la nube, y al volver a abrirlos ofrecen «recuperar» una versión. Aun así, conviene acostumbrarse a guardar seguido.

## Apagar, suspender e hibernar
- **Apagar:** se cierra todo, la RAM se vacía. Al encender, se carga todo de nuevo desde el almacenamiento.
- **Suspender:** la computadora sigue alimentando la RAM con muy poca energía; al volver, todo está como lo dejaste en segundos. Si se acaba la batería, se pierde.
- **Hibernar:** se copia todo el contenido de la RAM al almacenamiento y se apaga por completo. Al encender, se restaura. Tarda más que suspender, pero no gasta energía.

?> Un [[UPS]] (no-break) da unos minutos de batería al irse la luz: suficientes para guardar y apagar sin perder trabajo (lección 9.7).`,
      fig: "ipo", figTxt: "Abrir copia datos del almacenamiento a la RAM; guardar los copia de vuelta.",
      vida: "Si un programa se congela y lo cierras a la fuerza, pierdes lo que no estaba guardado, porque solo existía en la RAM de ese programa.",
      ej: { enun: "Abres una presentación, le agregas tres diapositivas, la guardas, agregas dos más y se va la luz. ¿Qué queda?", pasos: ["Al abrir, la presentación original se copia a la RAM.", "Las tres diapositivas nuevas se guardan en el almacenamiento al presionar Guardar.", "Las dos últimas solo estaban en la RAM.", "Al irse la luz, la RAM se borra."], res: "Queda la presentación con las tres diapositivas guardadas; las dos últimas se pierden (salvo que el programa tenga autoguardado)." },
      act: "Revisa si tu procesador de textos tiene autoguardado y cada cuántos minutos guarda. Actívalo y, si puedes, configúralo cada 5 minutos o menos.",
      err: ["Decir «se me borró la memoria» cuando se perdió un archivo del disco.", "Confiar en que la computadora guarda sola sin revisar el autoguardado.", "Pensar que suspender es lo mismo que apagar."],
      quiz: [
        { t: "om", p: "¿Qué significa que la RAM sea volátil?", o: ["Que pierde sus datos sin energía", "Que vuela", "Que es muy cara", "Que se puede quitar"], c: 0, e: "Necesita energía constante." },
        { t: "om", p: "Mientras escribes un documento abierto, los cambios están…", o: ["En la RAM", "En el disco, automáticamente", "En la impresora", "En el monitor"], c: 0, e: "Solo pasan al almacenamiento al guardar." },
        { t: "om", p: "¿Qué hace la hibernación?", o: ["Copia el contenido de la RAM al almacenamiento y apaga", "Mantiene la RAM con un poco de energía", "Borra la RAM", "Reinicia"], c: 0, e: "Al encender, restaura todo." },
        { t: "vf", p: "Al guardar un archivo, la copia de la RAM se escribe en el almacenamiento.", c: true, e: "Así se conserva al apagar." },
        { t: "om", p: "¿Cuál es no volátil?", o: ["El SSD", "La RAM", "La caché", "Los registros"], c: 0, e: "Conserva los datos sin energía." }
      ],
      res: ["La RAM es volátil y el almacenamiento no.", "Al abrir un archivo se copia del almacenamiento a la RAM.", "Los cambios viven en la RAM hasta que guardas.", "Sin guardar, un corte de luz borra el trabajo.", "Suspender mantiene la RAM con energía; hibernar la copia al disco."]
    },
    {
      id: "5-3", t: "Cómo funciona la RAM por dentro", d: "Celdas, capacitores, direcciones (casilleros numerados) y refresco.", min: 40,
      preg: "¿Cómo encuentra la computadora un dato entre los miles de millones de bytes de la RAM?",
      obj: ["Explicar cómo se guarda un bit en una celda de RAM.", "Explicar qué son las direcciones de memoria.", "Explicar por qué la RAM necesita refrescarse."],
      txt: `La RAM de las computadoras es **DRAM** (RAM dinámica). Por dentro es una cuadrícula gigantesca de celdas diminutas.

## Una celda: un transistor y un capacitor
Cada **[[celda de memoria]]** guarda **un bit** y está hecha de dos piezas:
- Un **[[capacitor]]**: un depósito microscópico de carga eléctrica. **Cargado = 1**, descargado = 0.
- Un **transistor**: la «puerta» que conecta el capacitor con las líneas de lectura y escritura.

Es como un vasito con agua (el capacitor) y una llave de paso (el transistor). Para escribir un 1, se abre la llave y se llena el vaso; para leer, se abre la llave y se mide si había agua.

## El refresco
El capacitor es tan pequeño que su carga **se escapa poco a poco**, como un vasito con una fuga. En unos pocos milisegundos, un 1 se convertiría en 0. Por eso la memoria se **refresca**: un circuito lee y vuelve a escribir todas las celdas cada **64 milisegundos** aproximadamente, miles de veces por minuto. De ahí el nombre «dinámica». También es la razón de que se borre al apagarla: sin energía no hay refresco.

## Direcciones: casilleros numerados
Las celdas se agrupan en bytes, y cada byte tiene un número único: su **[[dirección de memoria]]**, como los casilleros numerados de una estación de autobuses o las casas de una calle.

Para leer un dato, el procesador envía la **dirección** por un bus y la memoria responde con el **contenido** de esa casilla. Para escribir, envía la dirección y el nuevo valor.

| Dirección | Contenido |
|---|---|
| 1000 | 01000001 (la letra «A») |
| 1001 | 00110010 (el número 50) |
| 1002 | 11111111 (255) |

Los programas guardan sus variables en direcciones concretas: «la puntuación del jugador está en la dirección 5 000».

## Filas y columnas
Dentro de cada chip, las celdas están en **filas y columnas**. Para leer, primero se abre una fila completa (la operación más lenta) y luego se elige la columna. Leer datos de la **misma fila** es mucho más rápido, por eso a la memoria le gusta que los datos se lean en orden.

## Los módulos
Un módulo de RAM tiene **varios chips** (8 o 16, normalmente) que trabajan juntos. Un módulo de 16 GB guarda unos 137 mil millones de bits: 137 mil millones de capacitores con sus transistores.

?> La memoria caché (SRAM) no usa capacitores, sino celdas de 6 transistores que no necesitan refresco: más rápida, pero mucho más grande y cara (lección 4.7).`,
      fig: "casilleros", figTxt: "La RAM como casilleros numerados: cada dirección guarda un byte.",
      vida: "Cuando un programa se «cuelga» con un error como «violación de acceso a la dirección 0x0000…», intentó leer o escribir en un casillero de memoria que no le pertenecía.",
      ej: { enun: "¿Cuántos capacitores hay en un módulo de 8 GB?", pasos: ["8 GB = 8 000 000 000 bytes (en unidades decimales).", "Cada byte tiene 8 bits: 8 000 000 000 × 8 = 64 000 000 000 bits.", "Cada bit es una celda con un capacitor."], res: "Unos 64 mil millones de capacitores (≈ 68,7 mil millones si se cuenta en GiB)." },
      act: "En la CPU de juguete, observa la tabla «Memoria RAM»: cada columna es una dirección. Sigue cómo la instrucción GUARDAR cambia el contenido de una dirección.", sim: "S6",
      err: ["Pensar que la RAM guarda archivos completos con nombre: guarda bytes en direcciones.", "Creer que el refresco es algo que hace el usuario: es automático.", "Confundir la dirección con el contenido."],
      quiz: [
        { t: "om", p: "¿Con qué piezas se guarda un bit en la DRAM?", o: ["Un capacitor y un transistor", "Un imán", "Un hoyito", "Seis transistores"], c: 0, e: "Capacitor cargado = 1." },
        { t: "om", p: "¿Por qué la DRAM necesita refrescarse?", o: ["Porque la carga de los capacitores se escapa", "Porque se calienta", "Por los virus", "Para cambiar de color"], c: 0, e: "Se refresca cada ~64 ms." },
        { t: "om", p: "¿Qué es una dirección de memoria?", o: ["El número que identifica cada byte", "La calle donde está la computadora", "El nombre de un archivo", "Una página web"], c: 0, e: "Como el número de un casillero." },
        { t: "vf", p: "La caché del procesador usa el mismo tipo de celda que la RAM.", c: false, e: "La caché usa SRAM, con 6 transistores por celda." },
        { t: "num", p: "¿Cuántos bits hay en 3 bytes de memoria?", r: 24, tol: 0, e: "3 × 8 = 24." }
      ],
      res: ["La RAM es una cuadrícula de celdas que guardan un bit cada una.", "Cada celda tiene un capacitor (la carga) y un transistor (la puerta).", "La carga se escapa, así que la memoria se refresca cada ~64 ms.", "Cada byte tiene una dirección, como un casillero numerado.", "Leer datos de la misma fila es más rápido."]
    },
    {
      id: "5-4", t: "La jerarquía de memoria", d: "Registros, caché, RAM y disco, con tiempos a escala humana.", min: 35,
      preg: "¿Por qué una computadora tiene tantos tipos de memoria en lugar de uno solo muy grande y rápido?",
      obj: ["Ordenar las memorias por velocidad, tamaño y costo.", "Comparar sus tiempos a escala humana.", "Explicar por qué se combinan."],
      txt: `Ninguna memoria es a la vez **rápida, grande y barata**. Las más rápidas son pequeñas y caras; las grandes y baratas son lentas. Por eso las computadoras combinan [[registro|registros]], [[caché]], [[memoria RAM]] y [[almacenamiento]] en una **jerarquía**, como una pirámide.

## La pirámide
| Nivel | Tamaño típico | Tiempo de acceso | ¿Volátil? |
|---|---|---|---|
| Registros | unos cientos de bytes | < 1 ns | Sí |
| Caché L1–L3 | KB a decenas de MB | 1–15 ns | Sí |
| RAM | 8–64 GB | ≈ 80 ns | Sí |
| SSD NVMe | 0,5–4 TB | ≈ 20 µs | No |
| Disco duro | 1–20 TB | ≈ 10 ms | No |
| Nube | casi ilimitado | ≈ 50 ms o más | No |

Cuanto más arriba, más rápida, más pequeña y más cara por byte. Cuanto más abajo, más grande, más barata y más lenta.

## A escala humana
Los nanosegundos son difíciles de imaginar. Hagamos un juego: supongamos que un ciclo del procesador (unos 0,3 nanosegundos) durara **1 segundo**:

| Memoria | Tiempo real | Si un ciclo fuera 1 segundo |
|---|---|---|
| Registro | 0,3 ns | 1 segundo |
| Caché L1 | 1 ns | 3 segundos |
| Caché L3 | 15 ns | casi 1 minuto |
| RAM | 80 ns | unos 4 minutos y medio |
| SSD NVMe | 20 µs | unas 18 horas |
| Disco duro | 10 ms | ¡más de un año! |
| Servidor en internet | 60 ms | unos 6 años |

Si el procesador fuera un cocinero, la caché sería estirar la mano, la RAM ir a otra habitación, el SSD un viaje de un día y el disco duro un viaje de más de un año.

## Por qué funciona la combinación
Los programas suelen usar una y otra vez los mismos datos y datos cercanos entre sí. Así que:
- Lo que se usa **ahora mismo** va en los registros.
- Lo que se usó **hace un momento**, en la caché.
- Los programas **abiertos**, en la RAM.
- **Todo lo demás**, en el almacenamiento.

Cada nivel funciona como «caché» del nivel de abajo. El resultado es una computadora que, en la práctica, parece casi tan rápida como su memoria más rápida y tan grande como la más grande.

## Lo que significa para ti
- Un **SSD** en lugar de disco duro hace que todo cargue muchísimo más rápido.
- Suficiente **RAM** evita tener que bajar al disco (memoria virtual).
- Más **caché** ayuda en programas que repiten mucho los mismos datos, como los juegos.`,
      form: [["Tiempo a escala humana = tiempo real ÷ 0,3 ns", "Si un ciclo (0,3 ns) durara 1 segundo, la RAM (80 ns) tardaría unos 4,4 minutos."]],
      fig: "jerarquia", figTxt: "La pirámide de la jerarquía de memoria.",
      vida: "Cuando un juego tarda en cargar un nivel, está copiando datos del almacenamiento (abajo de la pirámide) a la RAM y a la memoria de la tarjeta gráfica. Con un SSD NVMe, esa espera se reduce mucho.",
      ej: { enun: "Un programa necesita leer un dato que está en el disco duro. ¿Cuántas veces más tarda que si estuviera en la RAM?", pasos: ["Disco duro: unos 10 ms = 10 000 000 ns.", "RAM: unos 80 ns.", "10 000 000 ÷ 80 = 125 000."], res: "Unas 125 000 veces más. Por eso conviene que los datos en uso estén en RAM." },
      act: "En el simulador, recorre todas las memorias y anota cuánto «tardaría» cada una a escala humana. ¿Cuál te sorprendió más?", sim: "S7",
      err: ["Creer que una sola memoria podría hacerlo todo: no hay memoria rápida, grande y barata a la vez.", "Pensar que el SSD es tan rápido como la RAM: es cientos de veces más lento.", "Olvidar que la nube depende de la velocidad de internet."],
      quiz: [
        { t: "om", p: "¿Cuál es la memoria más rápida de la jerarquía?", o: ["Los registros", "La RAM", "El SSD", "La nube"], c: 0, e: "Están dentro del procesador." },
        { t: "om", p: "Si un ciclo durara 1 segundo, leer de la RAM tardaría…", o: ["Unos minutos", "1 segundo", "Un año", "Una hora exacta"], c: 0, e: "Unos 4,5 minutos a esa escala." },
        { t: "vf", p: "Las memorias más grandes suelen ser más baratas por byte y más lentas.", c: true, e: "Por eso se combinan en una jerarquía." },
        { t: "om", p: "¿Qué nivel está justo debajo de la RAM en la pirámide?", o: ["El almacenamiento (SSD o disco)", "Los registros", "La caché L1", "La caché L2"], c: 0, e: "Después de la RAM viene el almacenamiento." },
        { t: "om", p: "¿Por qué funciona tan bien la jerarquía?", o: ["Porque los programas reusan datos y usan datos cercanos", "Porque todos los datos se usan igual", "Porque la RAM es infinita", "Porque el disco es más rápido"], c: 0, e: "Cada nivel funciona como caché del de abajo." }
      ],
      res: ["Ninguna memoria es rápida, grande y barata a la vez.", "La jerarquía va de registros y caché a RAM, SSD, disco duro y nube.", "A escala humana, la RAM tarda minutos y el disco duro más de un año.", "Cada nivel funciona como caché del siguiente.", "Un SSD y suficiente RAM evitan las esperas más largas."]
    },
    {
      id: "5-5", t: "Tipos y generaciones de RAM", d: "DDR4, DDR5, LPDDR, DIMM y SO-DIMM; por qué no son intercambiables.", min: 35,
      preg: "Compraste un módulo de RAM y no entra en tu computadora. ¿Qué salió mal?",
      obj: ["Distinguir las generaciones DDR.", "Distinguir los formatos DIMM, SO-DIMM y soldada.", "Elegir la RAM compatible con una placa."],
      txt: `No toda la RAM es igual. Para comprar memoria hay que saber **qué generación** y **qué formato** acepta tu equipo.

## Las generaciones DDR
La RAM actual es **[[DDR]]** (*Double Data Rate*): transfiere datos **dos veces por cada ciclo** de reloj. Cada nueva generación es más rápida y gasta menos energía:

| Generación | Años aproximados | Velocidad típica | Voltaje |
|---|---|---|---|
| DDR3 | 2007–2015 | 1 066–2 133 MT/s | 1,5 V |
| DDR4 | 2014–hoy | 2 133–3 600 MT/s | 1,2 V |
| DDR5 | 2021–hoy | 4 800–8 000 MT/s o más | 1,1 V |

(MT/s = millones de transferencias por segundo; lección 5.6.)

**Las generaciones no son intercambiables.** Cada una tiene la **muesca** en un lugar distinto del borde de contactos, justamente para que no puedas meter la equivocada. Una placa DDR4 solo acepta DDR4 y una DDR5, solo DDR5.

## Los formatos
| Formato | Dónde se usa | Aspecto |
|---|---|---|
| DIMM | PC de escritorio | Módulo largo (unos 13 cm) |
| SO-DIMM | Laptops y mini PC | Módulo corto (unos 7 cm) |
| Soldada (LPDDR) | Laptops delgadas, tablets, celulares | Chips soldados a la placa; no se puede cambiar |

**LPDDR** (*Low Power DDR*) es una versión de bajo consumo para equipos con batería. Como va soldada, **la cantidad de RAM que compras es la que tendrás siempre**: piénsalo bien al elegir una laptop.

## Cómo saber qué RAM aceptas
1. Busca el **modelo exacto** de tu tarjeta madre o laptop.
2. En la página del fabricante, revisa la sección de memoria: generación (DDR4/DDR5), formato (DIMM/SO-DIMM), capacidad máxima, número de ranuras y velocidades soportadas.
3. En Windows, el Administrador de tareas → Rendimiento → Memoria muestra la velocidad, las ranuras usadas y el formato.

## Instalar un módulo
Con el equipo **apagado y desenchufado** y tú descargado de estática (lección 0.3):
1. Abre las pestañas de los extremos de la ranura.
2. Alinea la muesca del módulo con la de la ranura.
3. Presiona con firmeza y parejo por los dos extremos hasta oír el **clic** de las pestañas.

En las laptops, el módulo SO-DIMM entra inclinado y luego se baja hasta que lo sujetan unos ganchos.

?> Si no da imagen después de instalar RAM, lo más común es que el módulo no esté bien insertado hasta el fondo (lección 16.6).`,
      fig: "placa", figTxt: "Las ranuras de RAM están junto al zócalo del procesador.",
      vida: "Antes de comprar más RAM para tu laptop, revisa si tiene ranuras libres o si la memoria va soldada: muchas laptops delgadas no se pueden ampliar.",
      ej: { enun: "Tu placa es DDR4 con 4 ranuras y tiene 2 × 8 GB. ¿Qué comprar para llegar a 32 GB?", pasos: ["Generación: DDR4 (no DDR5).", "Formato: DIMM, porque es una PC de escritorio.", "Faltan 16 GB y hay 2 ranuras libres: 2 módulos de 8 GB.", "Idealmente, de la misma velocidad que los actuales."], res: "Dos módulos DDR4 DIMM de 8 GB, de la misma velocidad." },
      act: "Averigua qué RAM tiene tu computadora (generación, formato, velocidad y ranuras ocupadas). Si es laptop, busca en internet si su RAM es soldada o ampliable.",
      err: ["Comprar DDR5 para una placa DDR4 (o al revés).", "Comprar módulos DIMM para una laptop: necesita SO-DIMM.", "Forzar un módulo que no entra: si no entra fácil, revisa la muesca."],
      quiz: [
        { t: "om", p: "¿Qué significa DDR?", o: ["Que transfiere datos dos veces por ciclo", "Disco duro rápido", "Doble disco RAM", "Datos de red"], c: 0, e: "Double Data Rate." },
        { t: "om", p: "¿Qué formato de RAM usan las laptops cuando no va soldada?", o: ["SO-DIMM", "DIMM", "M.2", "SATA"], c: 0, e: "Es un módulo más corto." },
        { t: "vf", p: "La DDR4 y la DDR5 son intercambiables.", c: false, e: "La muesca está en otro lugar y la placa solo acepta una." },
        { t: "om", p: "¿Qué desventaja tiene la RAM soldada?", o: ["No se puede ampliar", "Es más lenta siempre", "Se borra sola", "No funciona con Windows"], c: 0, e: "La cantidad que compras es la que tendrás." },
        { t: "om", p: "¿Qué indica que un módulo quedó bien instalado en una PC?", o: ["El clic de las pestañas de la ranura", "Que se calienta", "Que suena un pitido largo", "Que brilla"], c: 0, e: "Debe entrar hasta el fondo." }
      ],
      res: ["La RAM actual es DDR: DDR4 y DDR5 son las más comunes.", "Las generaciones no son intercambiables: la muesca lo impide.", "Las PC usan DIMM; las laptops, SO-DIMM o memoria soldada.", "Revisa en el manual de la placa la generación, el formato y el máximo.", "Instala los módulos desenchufado y hasta oír el clic."]
    },
    {
      id: "5-6", t: "Velocidad, latencia y doble canal", d: "MT/s, CL y por qué conviene poner módulos en pares.", min: 35,
      preg: "Dos módulos de 8 GB o uno de 16 GB: ¿da lo mismo?",
      obj: ["Interpretar la velocidad (MT/s) y la latencia (CL) de la RAM.", "Explicar el doble canal.", "Activar el perfil de velocidad (XMP/EXPO)."],
      txt: `Además de la capacidad (GB), la RAM tiene otras cifras importantes.

## Velocidad: MT/s
La velocidad se da en **MT/s** (millones de transferencias por segundo), aunque a veces se anuncia como «MHz». Por ejemplo, **DDR4-3200** hace 3 200 millones de transferencias por segundo. Cada transferencia mueve 64 bits (8 bytes), así que un módulo DDR4-3200 mueve hasta 3 200 × 8 = **25 600 MB/s** (25,6 GB/s). A esa cifra se le llama **[[ancho de banda]]**.

## Latencia: CL
La **[[latencia]]** es cuánto tarda la memoria en empezar a entregar un dato desde que se pide. Se indica con el número **CL** (por ejemplo, CL16): cuántos ciclos de reloj espera. **Menos es mejor**, pero hay que compararlo junto con la velocidad: una memoria más rápida suele tener un CL más alto, y el tiempo real puede ser parecido.

| Módulo | Ancho de banda | Latencia aproximada |
|---|---|---|
| DDR4-3200 CL16 | 25,6 GB/s | 10 ns |
| DDR5-6000 CL30 | 48 GB/s | 10 ns |

Fíjate: la DDR5 mueve casi el doble de datos por segundo, pero tarda lo mismo en responder.

## El doble canal
La tarjeta madre puede comunicarse con la RAM por **dos canales** al mismo tiempo, como una carretera de dos carriles. Pero solo los usa si hay **un módulo en cada canal**. Con **dos módulos de 8 GB** bien colocados, el ancho de banda se **duplica** respecto a un solo módulo de 16 GB. Esto se nota sobre todo en los **gráficos integrados**, que usan la RAM como memoria de video.

Para que funcione el **[[doble canal]]**:
- Usa **dos módulos iguales** (misma capacidad y velocidad; ideal, un kit).
- Ponlos en las ranuras que indica el manual. En placas de 4 ranuras suele ser la **2 y la 4** (las identificadas como A2 y B2).

## El perfil XMP o EXPO
Al instalar memoria nueva, muchas veces la placa la hace funcionar a una velocidad **estándar más baja** que la anunciada, por seguridad. Para usar la velocidad de la caja hay que activar en la [[UEFI]] el perfil **[[XMP]]** (Intel) o **EXPO** (AMD). Es un solo ajuste (lección 15.9).

## ¿Cuánto importa la velocidad?
- Para oficina y estudio: la diferencia casi no se nota; importa más la **cantidad** de RAM.
- Para juegos y gráficos integrados: una memoria rápida y en doble canal sí se nota.

?> Mezclar módulos de distinta velocidad suele funcionar, pero todos trabajarán a la velocidad del más lento.`,
      form: [["Ancho de banda (MB/s) = MT/s × 8 bytes × número de canales", "DDR4-3200 en doble canal: 3 200 × 8 × 2 = 51 200 MB/s."], ["Latencia (ns) ≈ CL × 2 000 ÷ MT/s", "DDR4-3200 CL16: 16 × 2 000 ÷ 3 200 = 10 ns."]],
      fig: "placa", figTxt: "Dos módulos en las ranuras correctas activan el doble canal.",
      vida: "Si tu PC tiene gráficos integrados y los juegos van lentos, revisar que la RAM esté en doble canal (dos módulos en las ranuras correctas) puede mejorar el rendimiento de forma notable sin gastar mucho.",
      ej: { enun: "Calcula el ancho de banda de DDR5-5600 en un canal y en doble canal.", pasos: ["Un canal: 5 600 MT/s × 8 bytes = 44 800 MB/s ≈ 44,8 GB/s.", "Doble canal: 44,8 × 2 = 89,6 GB/s."], res: "≈ 44,8 GB/s con un módulo y ≈ 89,6 GB/s con dos en doble canal." },
      act: "En el Administrador de tareas → Rendimiento → Memoria, revisa la velocidad y cuántas ranuras están en uso. Si tienes un solo módulo, investiga si tu equipo admite un segundo para activar el doble canal.",
      err: ["Comprar un solo módulo grande en lugar de dos medianos cuando se usan gráficos integrados.", "Colocar dos módulos en ranuras del mismo canal.", "Olvidar activar XMP/EXPO y quedarse con la velocidad estándar."],
      quiz: [
        { t: "om", p: "¿Qué indica «DDR4-3200»?", o: ["3 200 millones de transferencias por segundo", "3 200 GB", "3 200 años de garantía", "3 200 °C"], c: 0, e: "Es la velocidad en MT/s." },
        { t: "om", p: "En la latencia CL, ¿qué es mejor?", o: ["Un número menor, a igual velocidad", "Un número mayor", "Da igual", "Que sea impar"], c: 0, e: "Menos ciclos de espera." },
        { t: "om", p: "¿Qué hace falta para usar doble canal?", o: ["Dos módulos en las ranuras correctas", "Un solo módulo grande", "Una tarjeta gráfica", "Internet"], c: 0, e: "Un módulo en cada canal." },
        { t: "vf", p: "Para usar la velocidad anunciada de la RAM suele hacer falta activar XMP o EXPO.", c: true, e: "Si no, trabaja a una velocidad estándar más baja." },
        { t: "num", p: "¿Cuántos MB/s mueve un canal de DDR4-2400? (MT/s × 8)", r: 19200, tol: 0, e: "2 400 × 8 = 19 200 MB/s." }
      ],
      res: ["La velocidad de la RAM se mide en MT/s; el ancho de banda = MT/s × 8 bytes.", "La latencia CL indica la espera; menos es mejor a igual velocidad.", "El doble canal duplica el ancho de banda con dos módulos bien colocados.", "XMP o EXPO activan la velocidad anunciada.", "Para lo básico importa más la cantidad; para juegos, también la velocidad."]
    },
    {
      id: "5-7", t: "¿Cuánta RAM necesito?", d: "Según el uso; memoria virtual y archivo de paginación.", min: 35,
      preg: "¿Por qué tu computadora dice que usa el 70 % de la RAM aunque «no tengas nada abierto»?",
      obj: ["Recomendar una cantidad de RAM según el uso.", "Explicar qué es la memoria virtual.", "Interpretar el uso de RAM en el Administrador de tareas."],
      txt: `La cantidad de RAM es una de las cifras que más influyen en que una computadora se sienta ágil o lenta. Pero más no siempre es mejor: solo ayuda **si te falta**.

## Recomendaciones orientativas
| Uso | RAM recomendada |
|---|---|
| Internet, correo y documentos | 8 GB (mínimo) |
| Estudio, videollamadas y muchas pestañas | 16 GB |
| Juegos actuales | 16 a 32 GB |
| Edición de video, diseño 3D, máquinas virtuales | 32 a 64 GB o más |
| Celular | 6 a 12 GB |

Con la RAM que ya no se puede ampliar (soldada), conviene comprar un poco más de lo que necesitas hoy.

## La memoria virtual
Cuando la RAM se llena, el sistema operativo no se rinde: toma las partes de la RAM que **menos se usan** y las copia a un archivo especial en el almacenamiento (el **archivo de paginación** en Windows o **swap** en Linux). Así libera espacio en la mesa de trabajo. A todo el espacio, RAM más reserva en el disco, se le llama **[[memoria virtual]]**.

Funciona, pero tiene un costo: cuando un programa necesita algo que se mandó al disco, hay que traerlo de vuelta. Con un disco duro eso es **muy lento** (el equipo «se arrastra»); con un SSD es más llevadero, pero sigue siendo mucho más lento que la RAM.

## «La RAM vacía es RAM desperdiciada»
Los sistemas modernos usan la RAM libre para guardar copias de archivos y programas que **probablemente** abrirás (una caché). Por eso verás un uso alto aunque no tengas mucho abierto. No es un problema: si un programa necesita esa memoria, el sistema la libera al instante.

Lo que sí indica falta de RAM:
- Uso de memoria constantemente por encima del 90 %.
- Mucha actividad del disco cuando cambias de programa.
- Programas que se cierran solos o pestañas que se recargan.

## Cómo ahorrar RAM
- Cierra pestañas y programas que no uses.
- Revisa qué programas arrancan solos al encender (lección 16.4).
- Usa extensiones del navegador que «duerman» las pestañas inactivas.
- Si nada de eso basta y tu equipo lo permite, **amplía la RAM**: es una de las mejoras más baratas (lección 16.10).

?> Los programas que prometen «limpiar» o «liberar» la RAM no aceleran la computadora: vacían la caché que el sistema llenó a propósito, y luego tendrá que volver a llenarla.`,
      fig: "jerarquia", figTxt: "Cuando la RAM se llena, parte de su contenido baja al almacenamiento.",
      vida: "Los navegadores consumen mucha RAM porque cada pestaña es casi un programa aparte. Si tu equipo tiene 8 GB y trabajas con 30 pestañas y videollamadas, notarás una gran mejora con 16 GB.",
      ej: { enun: "Tu laptop tiene 8 GB de RAM soldada y usas 7,5 GB al trabajar. ¿Qué haces?", pasos: ["Abre el Administrador de tareas y ordena por memoria para ver qué consume más.", "Cierra pestañas y programas que no usas y desactiva programas de inicio.", "Si sigues cerca del límite, como la RAM es soldada, no se puede ampliar.", "Para el siguiente equipo, elige al menos 16 GB."], res: "Optimizar el uso y planear más RAM en la próxima compra." },
      act: "Abre el Administrador de tareas → Procesos y ordena por «Memoria». Anota los tres programas que más usan. Abre 20 pestañas del navegador y mira cuánto sube.",
      err: ["Comprar más RAM sin revisar si realmente se llena.", "Usar programas de «limpieza de RAM».", "Desactivar el archivo de paginación pensando que acelera el equipo: puede provocar cierres de programas."],
      quiz: [
        { t: "om", p: "¿Cuánta RAM se recomienda como mínimo para estudiar con videollamadas y muchas pestañas?", o: ["16 GB", "1 GB", "512 MB", "256 GB"], c: 0, e: "8 GB es el mínimo para lo básico." },
        { t: "om", p: "¿Qué es la memoria virtual?", o: ["Usar parte del almacenamiento como reserva cuando la RAM se llena", "RAM en la nube", "Una memoria USB", "La caché del navegador"], c: 0, e: "Es mucho más lenta que la RAM." },
        { t: "vf", p: "Un uso alto de RAM con pocos programas abiertos siempre es un problema.", c: false, e: "El sistema usa la RAM libre como caché y la libera si hace falta." },
        { t: "om", p: "¿Qué síntoma indica falta de RAM?", o: ["Mucha actividad del disco al cambiar de programa", "La pantalla brilla mucho", "El mouse es inalámbrico", "El teclado suena"], c: 0, e: "El sistema está usando la memoria virtual." },
        { t: "om", p: "¿Sirven los programas que «liberan RAM»?", o: ["No, vacían una caché útil", "Sí, duplican la RAM", "Sí, eliminan virus", "Solo los martes"], c: 0, e: "El sistema la volverá a llenar." }
      ],
      res: ["Más RAM solo ayuda si te falta.", "8 GB es el mínimo; 16 GB es lo recomendable para la mayoría.", "La memoria virtual usa el almacenamiento como reserva, pero es lenta.", "Un uso alto de RAM no siempre es malo: el sistema la usa como caché.", "Para ahorrar RAM, cierra lo que no usas y revisa los programas de inicio."]
    },
    {
      id: "5-8", t: "ROM, firmware y memoria flash", d: "La memoria que no se borra.", min: 30,
      preg: "Si la RAM se borra al apagar, ¿dónde guarda la computadora las instrucciones para encenderse?",
      obj: ["Distinguir RAM, ROM y memoria flash.", "Explicar dónde se guarda el firmware.", "Explicar cómo funciona una celda flash."],
      txt: `Al encender la computadora, la RAM está vacía. Entonces, ¿cómo sabe el procesador qué hacer primero? Necesita instrucciones guardadas en una memoria que **no se borre**.

## La ROM
**[[ROM]]** significa «memoria de solo lectura» (*Read Only Memory*). Las primeras ROM se grababan en la fábrica y **no se podían cambiar nunca**. Guardaban el programa básico de arranque de la computadora o el contenido de un cartucho de videojuegos.

Después llegaron versiones que se podían borrar con luz ultravioleta o con electricidad. Hoy, casi todo lo que llamamos «ROM» es en realidad **memoria flash**.

## La memoria flash
La **[[flash|memoria flash]]** es no volátil y se puede **borrar y reescribir** eléctricamente. Su celda es un transistor especial con una «trampa» aislada donde quedan **electrones atrapados**: con electrones atrapados, la celda guarda un valor; sin ellos, otro. Como la trampa está rodeada de aislante, los electrones se quedan ahí **durante años**, aunque no haya energía.

La usan:
- Los **SSD** y las memorias **USB** y **tarjetas SD** (módulo 6).
- El almacenamiento interno de **celulares y tablets**.
- El chip del **[[firmware]]** de la tarjeta madre (la [[UEFI]]).
- El firmware de routers, impresoras, controles y casi cualquier aparato.

## El firmware de la placa
En la tarjeta madre hay un pequeño chip flash con la **UEFI** (antes BIOS): el programa que se ejecuta al encender, revisa el hardware, permite configurar el equipo y busca el sistema operativo (lección 11.1). Su configuración (por ejemplo, la hora o el orden de arranque) se guarda con ayuda de la **pila** de la placa (lección 7.7).

## Comparación
| Memoria | ¿Volátil? | ¿Se puede reescribir? | Uso |
|---|---|---|---|
| RAM | Sí | Sí, rapidísimo | Programas en uso |
| ROM clásica | No | No | Firmware antiguo, cartuchos |
| Flash | No | Sí, por bloques y con desgaste | SSD, USB, celular, firmware |

## El desgaste
Escribir en una celda flash la desgasta un poquito, porque los electrones atraviesan el aislante. Cada celda aguanta de cientos a miles de escrituras. Los SSD reparten las escrituras entre todas sus celdas para que el desgaste sea parejo (lección 6.9). En el uso normal, un SSD actual dura muchos años.

?> En los celulares se le llama «ROM» al almacenamiento interno y «RAM» a la memoria de trabajo. Técnicamente, ese «ROM» es memoria flash que sí se puede escribir.`,
      fig: "ssd", figTxt: "Los chips de memoria flash conservan los datos sin energía.",
      vida: "Cuando actualizas el firmware de tu router o la UEFI de tu PC, estás reescribiendo su memoria flash. Por eso no hay que cortar la energía durante una actualización de firmware: podría quedar incompleto.",
      ej: { enun: "Clasifica dónde se guarda cada cosa: el programa de arranque de la placa, una foto en el celular, una pestaña abierta del navegador.", pasos: ["Programa de arranque (UEFI): chip de memoria flash de la placa.", "Foto en el celular: memoria flash interna (el llamado «almacenamiento» o «ROM»).", "Pestaña abierta: memoria RAM (se pierde al apagar)."], res: "Flash, flash y RAM." },
      act: "En la configuración de tu celular busca cuánta RAM y cuánto almacenamiento interno tiene. Escribe cuál es volátil y cuál no.",
      err: ["Pensar que «ROM» en un celular no se puede escribir: hoy es memoria flash.", "Cortar la energía durante una actualización de firmware.", "Creer que la memoria flash es eterna: se desgasta con las escrituras, aunque dura años."],
      quiz: [
        { t: "om", p: "¿Qué significa ROM?", o: ["Memoria de solo lectura", "Memoria rápida", "Memoria de red", "Memoria de video"], c: 0, e: "Del inglés *Read Only Memory*." },
        { t: "om", p: "¿Dónde se guarda la UEFI de la tarjeta madre?", o: ["En un chip de memoria flash", "En la RAM", "En el monitor", "En la caché L1"], c: 0, e: "Así no se borra al apagar." },
        { t: "om", p: "¿Cómo guarda los datos una celda flash?", o: ["Atrapando electrones en una zona aislada", "Con un imán", "Con un capacitor que se refresca", "Con un hoyito"], c: 0, e: "Los electrones se quedan años." },
        { t: "vf", p: "La memoria flash se desgasta un poco con cada escritura.", c: true, e: "Por eso los SSD reparten las escrituras." },
        { t: "om", p: "¿Por qué no se debe cortar la energía al actualizar firmware?", o: ["El firmware podría quedar incompleto y el aparato no arrancar", "Porque explota", "Porque se borra la RAM", "No pasa nada"], c: 0, e: "La flash se estaría reescribiendo." }
      ],
      res: ["La ROM clásica no se podía cambiar; hoy casi todo es memoria flash.", "La flash es no volátil: atrapa electrones en una zona aislada.", "SSD, USB, tarjetas SD, celulares y firmware usan memoria flash.", "La UEFI de la placa vive en un chip flash.", "La flash se desgasta con las escrituras, pero dura años."]
    }
  ]
});
