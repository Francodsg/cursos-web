// M4. El sistema fotovoltaico completo
registrarModulo({
  id: "m4", n: 4, nivel: 2, titulo: "El sistema fotovoltaico completo", quizMin: 30, quizN: 20, minEsperado: 380,
  objetivo: "Identificar cada componente de un sistema fotovoltaico, comparar tipos de paneles e inversores, leer una ficha técnica y distinguir sistemas interconectados, aislados e híbridos.",
  clave: "panel inversor microinversor optimizador cadena ficha tecnica interconectado aislado hibrido medidor bidireccional estructura",
  actividades: ["Analizar las fichas técnicas de dos paneles y elegir el mejor para un techo pequeño.", "Dibujar el diagrama del sistema de tu casa: paneles, protecciones, inversor, tablero y medidor.", "Comprobar con [C8](#/calculadora/C8) cuántos paneles caben en serie en un inversor."],
  ejemplos: ["10 paneles de 550 W en serie con Voc de 49,5 V llegan a unos 528 V en una mañana fría de 0 °C.", "Un sistema de 4 kWp con microinversores sigue produciendo en 9 paneles si uno se sombrea."],
  sims: ["S7", "S12"], calcs: ["C7", "C8"], gen: ["paneles", "produccion"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min), con una pregunta de señalar en el diagrama del sistema. Se aprueba con el 70 %.",
  extra: [
    { t: "diag", p: "Toca el **inversor** en el diagrama del sistema interconectado.", dia: "sistemafv", c: "inversor", cTexto: "la caja 2, el inversor", e: "El inversor está entre los paneles y el tablero: convierte la CD en CA.", lec: "4-5" },
    { t: "diag", p: "Toca el **medidor bidireccional** de CFE.", dia: "sistemafv", c: "medidor", cTexto: "el círculo 4, el medidor", e: "El medidor está entre el tablero de la casa y la red.", lec: "4-8" },
    { t: "om", p: "¿Qué sistema da electricidad durante un apagón?", o: ["Un sistema híbrido con baterías", "Un sistema interconectado sin baterías", "Ninguno", "Cualquier panel"], c: 0, e: "El interconectado sin baterías se apaga por seguridad.", lec: "4-6" }
  ],
  lecciones: [
    {
      id: "4-1", t: "De celda a módulo y a arreglo", d: "Conexiones en serie y paralelo, cadenas (strings).", min: 40, e: true,
      preg: "Una celda da 0,6 V y una casa necesita cientos de voltios para el inversor. ¿Cómo se consiguen?",
      obj: ["Explicar cómo se agrupan celdas en paneles y paneles en cadenas y arreglos.", "Calcular voltaje, corriente y potencia de paneles en serie y en paralelo."],
      txt: `Un sistema fotovoltaico se construye como un juego de bloques: **celdas → módulos (paneles) → cadenas → arreglo**.

## De celda a módulo
Una celda de silicio produce unos 0,6 V y, según su tamaño, de 10 a 18 A. Para obtener voltajes útiles se conectan **en serie** dentro del panel: 60, 72, 120, 132 o 144 celdas (o medias celdas). Un panel moderno de 550 W tiene, por ejemplo, Voc ≈ 49,5 V y Vmp ≈ 41,8 V.

## Serie y paralelo: las reglas
| Conexión | Voltaje | Corriente | Potencia |
|---|---|---|---|
| **Serie** (positivo de uno al negativo del siguiente) | Se **suman** | Es la **misma** | Se suma |
| **Paralelo** (positivos juntos, negativos juntos) | Es el **mismo** | Se **suman** | Se suma |

En ambos casos la potencia total es la suma de las potencias. Lo que cambia es si crece el voltaje o la corriente.

## La cadena (string)
Una **cadena** es un grupo de paneles conectados **en serie**. Si conectas 10 paneles de Vmp 41,8 V en serie, la cadena trabaja a unos 418 V. Los inversores de cadena funcionan mejor con voltajes altos (entre 150 y 550 V, por ejemplo), porque así la corriente es menor y los cables pierden menos energía.

## El arreglo
El **arreglo** es el conjunto de todas las cadenas. Si el inversor tiene dos entradas MPPT, puedes conectar dos cadenas, una en cada entrada, por ejemplo una en el techo sur y otra en el techo oeste.

## Por qué no conectar todo en paralelo
En paralelo el voltaje queda bajo (41,8 V) y la corriente muy alta (decenas de amperios). Con corrientes altas los cables se calientan y se pierde más energía (las pérdidas crecen con el **cuadrado** de la corriente). Por eso en sistemas conectados a la red se prefiere la serie. En sistemas aislados con baterías de 12, 24 o 48 V se usan combinaciones de serie y paralelo según el controlador de carga.

## Cuidado con la serie
En una cadena todos los paneles conducen la **misma corriente**: el panel más débil (sombreado, sucio o dañado) limita a todos. Por eso los paneles de una cadena deben ser **del mismo modelo**, con la **misma orientación e inclinación**, y sin sombras.

## El peligro del voltaje alto
Una cadena de 10–12 paneles puede pasar de **500 V de corriente continua**. Es mortal y no se apaga con el interruptor de la casa. Solo personal capacitado la conecta (lección 11.7).`,
      idea: "Celdas → paneles → cadenas → arreglo. En serie se suman los voltajes; en paralelo, las corrientes; la potencia siempre se suma. Las cadenas en serie trabajan a cientos de voltios de CD.",
      mx: "En las casas de México lo más común es un inversor de cadena con una o dos cadenas de 6 a 12 paneles, o microinversores (uno por cada uno o dos paneles).",
      form: [["Serie: V total = V₁ + V₂ + …; I igual", "Paneles en serie."], ["Paralelo: I total = I₁ + I₂ + …; V igual", "Paneles en paralelo."], ["P total = suma de potencias", "En cualquier conexión."]],
      ej: { enun: "Conectas 8 paneles en serie con Vmp = 41,8 V e Imp = 13,2 A. ¿Voltaje, corriente y potencia de la cadena?", pasos: ["Voltaje = 8 × 41,8 = 334,4 V.", "Corriente = 13,2 A (la misma).", "Potencia = 334,4 × 13,2 = 4 414 W ≈ 4,4 kW."], res: "La cadena trabaja a unos 334 V y 13,2 A, con unos 4,4 kW." },
      calc: "C7",
      vida: "Dibuja dos formas de conectar 6 paneles: todos en serie y en dos cadenas de 3 en paralelo. Calcula el voltaje y la corriente de cada opción con paneles de 40 V y 10 A.",
      err: ["Mezclar paneles de distinto modelo en la misma cadena.", "Pensar que en serie se suma la corriente.", "Poner en la misma cadena paneles con distinta orientación."],
      ejer: [["¿Qué se suma en una conexión en serie?", "El voltaje."], ["Cuatro paneles de 10 A en paralelo, ¿qué corriente dan?", "40 A."], ["¿Por qué se prefiere la serie en sistemas interconectados?", "Porque con más voltaje y menos corriente se pierde menos energía en los cables."]],
      quiz: [
        { t: "om", p: "En serie, el voltaje total…", o: ["Es la suma de los voltajes", "Es el mismo de un panel", "Es cero", "Se divide"], c: 0, e: "Por eso las cadenas llegan a cientos de voltios." },
        { t: "num", p: "¿Qué voltaje tienen 10 paneles de Vmp 40 V en serie?", r: 400, u: "V", e: "10 × 40 = 400 V." },
        { t: "num", p: "¿Qué corriente dan 3 paneles de 13 A en paralelo?", r: 39, u: "A", e: "3 × 13 = 39 A." },
        { t: "vf", p: "En una cadena, el panel más débil limita la corriente de todos.", c: true, e: "Porque todos llevan la misma corriente." },
        { t: "om", p: "Un grupo de paneles en serie se llama…", o: ["Cadena", "Inversor", "Medidor", "Tablero"], c: 0, e: "En inglés, *string*." }
      ],
      res: ["Celdas en serie forman un panel de 35–50 V.", "En serie se suman los voltajes; en paralelo, las corrientes.", "La potencia total siempre es la suma.", "Las cadenas trabajan a cientos de voltios para perder menos en los cables.", "En una cadena, todos los paneles deben ser iguales y sin sombras."]
    },
    {
      id: "4-2", t: "Tipos de paneles", d: "Monocristalino, policristalino, capa delgada, PERC, TOPCon, HJT y bifaciales.", min: 45, e: true,
      preg: "En la tienda hay paneles azules con vetas, paneles negros uniformes y paneles casi transparentes. ¿Cuál conviene para tu techo?",
      obj: ["Distinguir los principales tipos de paneles por su aspecto, eficiencia y uso.", "Elegir el tipo de panel adecuado según el espacio, el clima y el presupuesto."],
      txt: `## Por el tipo de silicio
| Tipo | Aspecto | Eficiencia típica | Notas |
|---|---|---|---|
| **Monocristalino** | Negro uniforme, celdas con esquinas recortadas o completas | 20 – 23 % | El más vendido hoy; mejor en poco espacio |
| **Policristalino** | Azul con vetas como mosaico | 16 – 19 % | Más barato antes; casi desapareció del mercado |
| **Capa delgada** (CdTe, CIGS, silicio amorfo) | Negro mate uniforme, sin celdas visibles | 10 – 19 % | Ligero o flexible; tolera mejor el calor; necesita más área |

Hoy más de 95 % de los paneles nuevos son **monocristalinos**.

## Por la tecnología de la celda
Los fabricantes compiten por reducir pérdidas internas:
- **PERC** (siglas en inglés de «emisor pasivado y celda trasera»): agrega una capa en la parte trasera que refleja la luz de regreso a la celda. Fue el estándar durante años (≈ 21 %).
- **TOPCon** (*tunnel oxide passivated contact*): mejora los contactos con una capa de óxido ultradelgada; más eficiencia (22–23 %) y mejor coeficiente de temperatura. Es el nuevo estándar.
- **Heterounión (HJT):** combina silicio cristalino con capas de silicio amorfo; muy eficiente y con el mejor coeficiente de temperatura, ideal para climas calurosos, aunque más cara.
- **Contacto trasero (IBC, BC):** todos los contactos atrás, sin líneas al frente; muy eficiente y estético.

## Bifaciales
Los paneles **bifaciales** tienen celdas que captan luz por ambas caras, con vidrio atrás. Sobre un techo blanco o suelo claro producen de 5 a 20 % más gracias a la luz reflejada. Se usan mucho en parques solares y en estructuras elevadas; en un techo pegado sirven poco porque la parte trasera no recibe luz.

## Medias celdas y tamaños
- **Medias celdas:** cada celda se corta en dos; reduce pérdidas y mejora el comportamiento con sombras.
- **Tamaños:** los paneles residenciales actuales tienen de 400 a 600 W y miden cerca de 1,7 × 1,1 m a 2,3 × 1,1 m, con 20 a 30 kg.

## Cómo elegir
1. **Poco techo:** el de mayor eficiencia (W por m²).
2. **Mucho calor:** el de mejor coeficiente de temperatura (TOPCon, HJT).
3. **Presupuesto ajustado:** un monocristalino PERC o TOPCon de marca reconocida.
4. **Siempre:** marca con respaldo en México, certificaciones internacionales (IEC 61215 y 61730) y garantías claras (lección 4.3).

## Respuesta a la pregunta
Los azules con vetas son policristalinos (menos eficientes), los negros uniformes son monocristalinos (lo más común hoy) y los casi transparentes o flexibles suelen ser de capa delgada (para usos especiales). Para un techo de casa, un monocristalino de buena marca suele ser la mejor opción.`,
      idea: "Hoy casi todos los paneles son monocristalinos (20–23 %), con tecnologías PERC, TOPCon o HJT. Los bifaciales aprovechan luz reflejada; la capa delgada es para usos especiales. Elige por eficiencia, coeficiente de temperatura, marca y garantía.",
      mx: "En el mercado mexicano predominan paneles monocristalinos de 450 a 600 W de marcas asiáticas, distribuidos por mayoristas nacionales. Pide siempre la ficha técnica, el número de modelo y verifica las certificaciones IEC.",
      vida: "Busca en internet dos paneles de distintas marcas disponibles en México y compara: potencia, eficiencia, tecnología (PERC, TOPCon, HJT), coeficiente de temperatura y garantías. ¿Cuál elegirías para Mexicali y cuál para Toluca?",
      err: ["Elegir solo por el precio por panel sin ver los W ni la eficiencia.", "Pensar que un bifacial siempre produce más, aunque esté pegado al techo.", "Creer que los paneles «más nuevos» siempre convienen: importan la marca, las garantías y el soporte en México."],
      ejer: [["¿Qué tipo de panel es negro uniforme y el más vendido hoy?", "El monocristalino."], ["¿Qué tecnología conviene en climas muy calurosos?", "TOPCon o heterounión (HJT), por su mejor coeficiente de temperatura."], ["¿Cuándo produce más un panel bifacial?", "Sobre superficies claras y con espacio para que llegue luz por detrás."]],
      quiz: [
        { t: "om", p: "Un panel azul con vetas como mosaico es…", o: ["Policristalino", "Monocristalino", "Bifacial de vidrio", "De perovskita"], c: 0, e: "Por sus muchos cristales." },
        { t: "om", p: "¿Qué tecnología agrega una capa trasera que refleja la luz?", o: ["PERC", "CdTe", "Capa delgada amorfa", "Policristalino"], c: 0, e: "Son las siglas en inglés de «emisor pasivado y celda trasera»." },
        { t: "vf", p: "Los paneles bifaciales captan luz por ambas caras.", c: true, e: "Aprovechan la luz reflejada." },
        { t: "om", p: "Si tienes poco espacio en el techo, conviene…", o: ["El panel de mayor eficiencia", "El más barato por panel", "Un policristalino", "Cualquiera"], c: 0, e: "Más W por metro cuadrado." },
        { t: "om", p: "¿Qué certificaciones internacionales debe tener un panel?", o: ["IEC 61215 y 61730", "ISO 9001 de cocina", "NOM de alimentos", "Ninguna"], c: 0, e: "Garantizan pruebas de calidad y seguridad." }
      ],
      res: ["Monocristalino (20–23 %) es el más vendido hoy.", "PERC, TOPCon, HJT y contacto trasero mejoran la eficiencia.", "Los bifaciales aprovechan la luz reflejada.", "La capa delgada es ligera y tolera el calor, pero necesita más área.", "Elige por eficiencia, coeficiente de temperatura, marca, certificación y garantía."]
    },
    {
      id: "4-3", t: "Leer la ficha técnica", d: "Wp, Voc, Isc, Vmp, Imp, coeficientes de temperatura, tolerancia, garantías.", min: 45, e: true,
      preg: "Dos cotizaciones ofrecen «paneles de 550 W». ¿Cómo sabes si son igual de buenos?",
      obj: ["Interpretar los datos eléctricos, mecánicos y de garantía de una ficha técnica.", "Comparar dos paneles con su ficha técnica."],
      txt: `La **ficha técnica** (*datasheet*) es el documento que describe un panel. Cualquier proveedor serio te la da. Estos son los datos que hay que saber leer.

## Datos eléctricos en STC (1 000 W/m², 25 °C)
| Dato | Ejemplo | Qué significa |
|---|---|---|
| Potencia máxima (Pmax, Wp) | 550 W | Potencia en el punto de máxima potencia |
| Tolerancia | 0 / +5 W | Solo puede dar igual o más que lo indicado (busca tolerancia positiva) |
| Vmp | 41,8 V | Voltaje en el punto de máxima potencia |
| Imp | 13,16 A | Corriente en el punto de máxima potencia |
| Voc | 49,5 V | Voltaje de circuito abierto |
| Isc | 13,9 A | Corriente de cortocircuito |
| Eficiencia del módulo | 21,3 % | Potencia ÷ (área × 1 000 W/m²) |

## Datos en NOCT o NMOT
Algunas fichas dan los datos a unos 800 W/m² y temperatura de operación real (≈ 45 °C). Son más realistas: por ejemplo, el panel de 550 W puede dar unos 410 W en esas condiciones.

## Coeficientes de temperatura
| Coeficiente | Ejemplo |
|---|---|
| De Pmax | −0,30 %/°C |
| De Voc | −0,25 %/°C |
| De Isc | +0,046 %/°C |
Cuanto más cerca de cero esté el coeficiente de Pmax, mejor rinde con calor. El de Voc se usa para calcular el voltaje máximo en frío (lección 4.5 y calculadora [C8](#/calculadora/C8)).

## Datos mecánicos
- **Dimensiones y peso:** por ejemplo 2 278 × 1 134 × 35 mm y 27,5 kg. Importa para la estructura y el techo.
- **Carga mecánica:** cuánta presión de viento y nieve soporta (por ejemplo, 2 400 Pa de viento).
- **Vidrio:** templado de 3,2 mm; resistencia al granizo (bolas de 25 mm a 23 m/s según la norma IEC).
- **Conectores y cables:** tipo MC4 o compatibles, y su longitud.

## Garantías
- **Garantía de producto:** contra defectos de fabricación; de 10 a 25 años.
- **Garantía de producción (lineal):** por ejemplo, «no menos de 98 % el primer año y pérdida máxima de 0,45 % por año, hasta 87,4 % a los 30 años».

## Certificaciones
Busca **IEC 61215** (calidad y durabilidad) e **IEC 61730** (seguridad eléctrica), y que el fabricante tenga representación y soporte de garantía en México.

## Respuesta a la pregunta
Compara las fichas: eficiencia, tolerancia, coeficiente de temperatura, garantías de producto y producción, certificaciones y respaldo de la marca. Dos paneles de 550 W pueden ser muy distintos en calidad y en energía producida a lo largo de 25 años.`,
      idea: "La ficha técnica dice todo: Pmax con tolerancia positiva, Vmp, Imp, Voc, Isc, eficiencia, coeficientes de temperatura, datos mecánicos, garantías de producto y de producción, y certificaciones IEC 61215 y 61730.",
      mx: "Exige en tu cotización la marca, el modelo exacto y la ficha técnica de paneles e inversor. Si el proveedor no te la da o el modelo no aparece en la página del fabricante, es una señal de alerta (página [Antes de contratar](#/antes-de-contratar)).",
      form: [["η módulo = Pmax ÷ (área × 1 000 W/m²)", "Eficiencia del panel."]],
      ej: { enun: "Un panel de 550 W mide 2,278 × 1,134 m. ¿Cuál es su eficiencia?", pasos: ["Área = 2,278 × 1,134 = 2,583 m².", "Luz en STC = 2,583 × 1 000 = 2 583 W.", "η = 550 ÷ 2 583 = 0,213 → 21,3 %."], res: "La eficiencia del módulo es de 21,3 %." },
      calc: "C8",
      vida: "Descarga la ficha técnica de un panel real y llena una tabla con: Pmax, tolerancia, Vmp, Imp, Voc, Isc, eficiencia, coeficiente de Pmax, peso, garantía de producto y garantía de producción.",
      err: ["Comparar paneles solo por su potencia en W.", "Ignorar la tolerancia negativa (por ejemplo, −3 %).", "No revisar el peso y la carga de viento para la estructura."],
      ejer: [["¿Qué significa una tolerancia de 0/+5 W?", "Que el panel da al menos su potencia nominal y hasta 5 W más."], ["¿Qué coeficiente se usa para calcular el voltaje máximo en frío?", "El coeficiente de temperatura de Voc."], ["¿Qué dos certificaciones IEC debe tener un panel?", "IEC 61215 e IEC 61730."]],
      quiz: [
        { t: "om", p: "¿Qué dato indica la potencia del panel en condiciones estándar?", o: ["Pmax (Wp)", "Voc", "Peso", "Isc"], c: 0, e: "Es su potencia pico." },
        { t: "om", p: "Una garantía de producción de 30 años asegura…", o: ["Que el panel producirá al menos cierto porcentaje durante ese tiempo", "Que nunca se ensucia", "Que no necesita inversor", "Que no paga luz"], c: 0, e: "Por ejemplo, 87 % a los 30 años." },
        { t: "num", p: "Un panel de 500 W mide 2,4 m². ¿Cuál es su eficiencia en %?", r: 20.83, u: "%", e: "500 ÷ (2,4 × 1 000) = 0,208 → 20,8 %." },
        { t: "vf", p: "Un coeficiente de temperatura de Pmax más cercano a cero es mejor para climas calurosos.", c: true, e: "Pierde menos potencia con el calor." },
        { t: "om", p: "Si un proveedor no da la ficha técnica…", o: ["Es una señal de alerta", "Es normal", "Significa que el panel es mejor", "No importa"], c: 0, e: "Un proveedor serio siempre la entrega." }
      ],
      res: ["La ficha da datos eléctricos en STC: Pmax, Vmp, Imp, Voc, Isc.", "Busca tolerancia positiva y buena eficiencia.", "Los coeficientes de temperatura dicen cómo rinde con calor y frío.", "Revisa peso, carga mecánica y resistencia al granizo.", "Compara garantías de producto y de producción y certificaciones IEC."]
    },
    {
      id: "4-4", t: "Corriente continua y alterna", d: "Por qué la casa necesita CA y el panel entrega CD.", min: 35, e: true,
      preg: "Tu celular funciona con corriente continua de su batería, pero el contacto da corriente alterna. ¿Por qué hay dos tipos de corriente?",
      obj: ["Distinguir la corriente continua de la alterna y sus usos.", "Explicar por qué un sistema solar necesita convertir la CD en CA."],
      txt: `## Corriente continua (CD o CC)
En la **corriente continua**, los electrones circulan siempre en el **mismo sentido**, del polo negativo al positivo por el circuito externo. El voltaje es constante (o casi). La producen:
- Los **paneles solares**.
- Las **pilas y baterías**.
- Los cargadores y fuentes de los aparatos electrónicos.
La usan internamente casi todos los aparatos electrónicos: celulares, computadoras, focos LED, televisores.

## Corriente alterna (CA)
En la **corriente alterna**, el sentido de la corriente **cambia periódicamente**. El voltaje sube, baja, cambia de signo y vuelve a empezar siguiendo una forma de onda llamada **senoidal**. En México:
- **Frecuencia:** 60 Hz (60 ciclos por segundo).
- **Voltaje en las casas:** 120/127 V entre fase y neutro (eficaz), y 220/240 V entre dos fases en las casas con servicio bifásico.
La producen los **generadores** de las centrales (lección 1.4) y es la que llega por la red.

## Por qué la red usa CA
A finales del siglo XIX, Edison defendía la CD y Tesla y Westinghouse la CA. Ganó la CA porque con **transformadores** se puede subir y bajar el voltaje fácilmente: se transmite a voltajes muy altos (cientos de miles de voltios) con poca corriente y pocas pérdidas, y se baja a 127 V para las casas. Hoy también existen líneas de **CD de alto voltaje** para distancias muy largas, gracias a la electrónica moderna.

## El problema del panel
Los paneles producen **CD**, pero:
- Los contactos de la casa, el refrigerador, la lavadora y los motores trabajan con **CA**.
- La red de CFE es de **CA** a 60 Hz.
Por eso hace falta un **inversor**, que convierte la CD de los paneles en CA sincronizada con la red (lección 4.5). En un sistema aislado con baterías también se usa un inversor para alimentar los aparatos de CA.

## Diferencias de seguridad
- La CA cruza el cero 120 veces por segundo; la CD no, por eso los **arcos de CD** son más difíciles de apagar.
- Los interruptores y fusibles de CD son **diferentes** a los de CA: deben estar diseñados para el voltaje de CD del sistema.
- Un panel no se puede «apagar» con un interruptor mientras haya luz.

## Respuesta a la pregunta
Hay dos tipos porque cada uno conviene para cosas distintas: la CA es ideal para transportar energía y mover motores; la CD es la que producen paneles y baterías y la que usa la electrónica. El cargador de tu celular convierte la CA del contacto en CD; el inversor solar hace lo contrario.`,
      idea: "Paneles y baterías producen corriente continua (un solo sentido); la red y los contactos usan corriente alterna de 60 Hz. El inversor convierte la CD del panel en CA; los arcos de CD son más difíciles de apagar.",
      mx: "En México la red es de 60 Hz. Las casas tienen servicio monofásico de 127 V o bifásico de 127/220 V; los negocios grandes, trifásico. El inversor se elige según el tipo de servicio.",
      sim: "S7",
      vida: "Revisa las etiquetas de cinco cargadores o fuentes de tu casa: encontrarás «entrada 100–240 V ~ 50/60 Hz» (CA) y «salida 5 V ⎓» (CD). Anota cuáles convierten CA en CD.",
      err: ["Pensar que la CD es siempre segura: a cientos de voltios es mortal.", "Usar interruptores o fusibles de CA en el lado de CD de un sistema solar.", "Creer que se pueden conectar los paneles directamente a un contacto."],
      ejer: [["¿Qué tipo de corriente producen los paneles?", "Corriente continua (CD)."], ["¿Cuál es la frecuencia de la red en México?", "60 Hz."], ["¿Por qué la red usa CA?", "Porque con transformadores es fácil subir y bajar el voltaje para transmitir con pocas pérdidas."]],
      quiz: [
        { t: "om", p: "En la corriente alterna, el sentido de la corriente…", o: ["Cambia periódicamente", "Nunca cambia", "Solo cambia de noche", "Depende del panel"], c: 0, e: "60 ciclos por segundo en México." },
        { t: "om", p: "¿Qué aparato convierte la CD del panel en CA?", o: ["El inversor", "El medidor", "El fusible", "La estructura"], c: 0, e: "También la sincroniza con la red." },
        { t: "vf", p: "Los arcos eléctricos de CD son más difíciles de apagar que los de CA.", c: true, e: "La CA cruza el cero 120 veces por segundo; la CD no." },
        { t: "om", p: "¿Qué ventaja dio el triunfo a la CA en la red?", o: ["Los transformadores", "Es más barata de producir con paneles", "No necesita cables", "No tiene frecuencia"], c: 0, e: "Permiten transmitir a alto voltaje." },
        { t: "om", p: "El voltaje fase-neutro en una casa de México es de unos…", o: ["127 V", "12 V", "1 000 V", "50 V"], c: 0, e: "120/127 V eficaces." }
      ],
      res: ["CD: un solo sentido; la producen paneles y baterías.", "CA: cambia de sentido; en México, 60 Hz y 127 V.", "La red usa CA porque los transformadores facilitan la transmisión.", "El inversor convierte la CD del panel en CA.", "La CD forma arcos difíciles de apagar y necesita protecciones propias."]
    },
    {
      id: "4-5", t: "El inversor", d: "Central, microinversores, optimizadores, híbridos; MPPT; eficiencia.", min: 45, e: true,
      preg: "El inversor es una caja del tamaño de una maleta que cuelga en la pared. ¿Qué hace exactamente y por qué dicen que es «el cerebro» del sistema?",
      obj: ["Explicar las funciones de un inversor solar.", "Comparar inversores de cadena, microinversores, optimizadores e híbridos."],
      txt: `## Qué hace un inversor
1. **Convierte** la corriente continua de los paneles en corriente alterna de 60 Hz, con interruptores electrónicos (transistores) que conmutan miles de veces por segundo y un filtro que suaviza la onda (simulación [S7](#/simulacion/S7)).
2. **Busca el punto de máxima potencia (MPPT)** de los paneles en todo momento.
3. **Se sincroniza con la red:** ajusta voltaje, frecuencia y fase para que su corriente se sume a la de CFE.
4. **Protege:** si la red se cae (apagón), se desconecta en milisegundos (protección **anti-isla**) para no energizar los cables donde podrían estar trabajando técnicos. También vigila fallas de aislamiento y sobretemperatura.
5. **Monitorea:** registra la producción y la envía por wifi a una aplicación.

Por eso se le llama el cerebro del sistema.

## Tipos de inversores
| Tipo | Cómo funciona | Ventajas | Desventajas |
|---|---|---|---|
| **De cadena (string)** | Un inversor para una o varias cadenas | Económico, fácil de mantener | Si un panel se sombrea, afecta a la cadena; voltajes altos de CD en el techo |
| **Microinversores** | Un pequeño inversor detrás de cada 1–4 paneles | Cada panel trabaja solo; mejor con sombras y techos con varias orientaciones; CD de bajo voltaje | Más caros; más equipos en el techo |
| **Cadena + optimizadores** | Un optimizador por panel y un inversor central | Mejor con sombras, monitoreo por panel | Más costo y componentes |
| **Híbrido** | Inversor que maneja paneles, baterías y red | Respaldo en apagones | Más caro; requiere baterías |
| **Aislado (off-grid)** | Inversor con baterías, sin red | Para lugares sin red | Necesita banco de baterías |

## Características que debes comparar
- **Potencia nominal** de CA (por ejemplo, 5 kW).
- **Relación CD/CA:** es normal poner un poco más de paneles que la potencia del inversor (por ejemplo, 6 kWp en un inversor de 5 kW, relación 1,2).
- **Voltaje máximo de entrada** y **rango de MPPT** (para diseñar las cadenas).
- **Número de entradas MPPT** (para techos con dos orientaciones).
- **Eficiencia** máxima y ponderada (96–98 %).
- **Tipo de conexión:** monofásica 127 V, bifásica 220 V o trifásica.
- **Certificaciones** para conexión a la red (por ejemplo UL 1741 o IEC 62109 y las que pida CFE).
- **Garantía:** de 5 a 12 años (los microinversores suelen tener 15 a 25).

## El voltaje en frío
El voltaje de los paneles **sube con el frío**. Hay que comprobar que, en la mañana más fría del año, la suma de los Voc de la cadena no supere el voltaje máximo del inversor, o se puede dañar. Ese cálculo lo hace el diseñador (calculadora educativa [C8](#/calculadora/C8)).

## Vida útil
Un inversor de cadena dura unos **10 a 15 años**, menos que los paneles. En el análisis de retorno conviene prever un cambio de inversor a mitad de la vida del sistema.`,
      idea: "El inversor convierte CD en CA, busca el punto de máxima potencia, se sincroniza con la red, se desconecta en un apagón (anti-isla) y monitorea. Puede ser de cadena, microinversores, con optimizadores, híbrido o aislado.",
      mx: "CFE pide que el inversor cumpla las normas de conexión a la red y tenga protección anti-isla. En casas mexicanas son comunes los inversores de cadena de 3 a 10 kW y los microinversores; pide siempre su ficha técnica y certificaciones.",
      sim: "S7", calc: "C8",
      vida: "Compara en internet un inversor de cadena de 5 kW y un sistema de microinversores para 10 paneles: precio aproximado, garantía, número de MPPT y eficiencia. ¿Cuál elegirías para un techo con un tinaco que da sombra en la mañana?",
      err: ["Pensar que el inversor guarda energía: solo la convierte.", "Creer que un inversor de cadena sigue funcionando en un apagón sin baterías.", "Ignorar el voltaje máximo en frío al diseñar la cadena."],
      ejer: [["¿Qué es la protección anti-isla?", "La desconexión del inversor cuando se cae la red, para no energizarla."], ["¿Qué inversor conviene si hay sombras parciales?", "Microinversores u optimizadores."], ["¿Cuánto dura típicamente un inversor de cadena?", "Unos 10 a 15 años."]],
      quiz: [
        { t: "om", p: "¿Cuál NO es una función del inversor?", o: ["Guardar la energía para la noche", "Convertir CD en CA", "Buscar el punto de máxima potencia", "Desconectarse en un apagón"], c: 0, e: "Para guardar energía hacen falta baterías." },
        { t: "om", p: "Los microinversores…", o: ["Permiten que cada panel trabaje por separado", "Solo funcionan de noche", "Necesitan baterías", "Elevan el voltaje de CD a 1 000 V"], c: 0, e: "Son ideales con sombras o varias orientaciones." },
        { t: "vf", p: "El voltaje de una cadena de paneles sube en las mañanas frías.", c: true, e: "Por eso se calcula el Voc en frío." },
        { t: "om", p: "Un inversor que maneja paneles, baterías y red es…", o: ["Híbrido", "De cadena simple", "Un medidor", "Un optimizador"], c: 0, e: "Puede dar respaldo en apagones." },
        { t: "num", p: "Si instalas 6 kWp en un inversor de 5 kW, ¿cuál es la relación CD/CA?", r: 1.2, u: "", e: "6 ÷ 5 = 1,2." }
      ],
      res: ["El inversor convierte CD en CA y busca el punto de máxima potencia.", "Se sincroniza con la red y se apaga en un apagón (anti-isla).", "Tipos: de cadena, microinversores, optimizadores, híbrido y aislado.", "Compara potencia, MPPT, voltajes, eficiencia, certificaciones y garantía.", "Dura 10–15 años: prevé su reemplazo."]
    },
    {
      id: "4-6", t: "Interconectado, aislado e híbrido", d: "Ventajas, costos y cuándo conviene cada uno.", min: 40, e: true,
      preg: "Tu tío tiene un rancho sin red eléctrica y tu prima vive en la ciudad con recibo de CFE. ¿Les conviene el mismo sistema solar?",
      obj: ["Describir los tres tipos de sistemas fotovoltaicos y sus componentes.", "Elegir el tipo de sistema según el lugar, el presupuesto y la necesidad de respaldo."],
      txt: `## 1. Sistema interconectado a la red (on-grid)
**Componentes:** paneles → protecciones de CD → inversor → protecciones de CA → tablero de la casa → **medidor bidireccional** → red de CFE.

Cómo funciona: de día, los paneles alimentan la casa; si producen más de lo que consumes, el sobrante se va a la red; de noche, la casa toma energía de la red. Con **medición neta**, lo que entregaste se resta de lo que tomaste (lección 11.2). La red funciona como una «batería» gigante.

- ✅ El más barato y el que da mejor retorno de inversión.
- ✅ Casi sin mantenimiento.
- ❌ **No da electricidad en un apagón**: el inversor se desconecta por seguridad.
- Requiere contrato de interconexión con CFE.

Es lo más común en ciudades y negocios de México.

## 2. Sistema aislado (off-grid o autónomo)
**Componentes:** paneles → **controlador de carga** → **banco de baterías** → inversor aislado → cargas. A veces un generador de respaldo.

Cómo funciona: los paneles cargan las baterías de día y las baterías alimentan la casa de noche y en días nublados.
- ✅ Funciona donde no hay red: ranchos, cabañas, comunidades aisladas, antenas, bombeo.
- ❌ Más caro (las baterías pueden costar tanto como los paneles o más).
- ❌ La energía es limitada: hay que dimensionar con cuidado y moderar el consumo.
- ❌ Las baterías se reemplazan cada cierto tiempo.

## 3. Sistema híbrido
**Componentes:** paneles + **inversor híbrido** + baterías + conexión a la red.

Cómo funciona: usa los paneles primero, carga las baterías con los excedentes y toma de la red cuando hace falta. En un **apagón**, se separa de la red y alimenta las **cargas críticas** (refrigerador, focos, módem, bomba) con las baterías y los paneles.
- ✅ Respaldo ante apagones.
- ✅ Puede reducir lo que tomas de la red en horas caras (en tarifas con horario).
- ❌ Más caro que el interconectado.

## Comparación
| | Interconectado | Aislado | Híbrido |
|---|---|---|---|
| Red de CFE | Sí | No | Sí |
| Baterías | No | Sí | Sí |
| Luz en apagón | No | Sí | Sí (cargas críticas) |
| Costo relativo | Bajo | Alto | Medio-alto |
| Uso típico | Ciudad, negocios | Ranchos, zonas sin red | Zonas con apagones frecuentes |

## Respuesta a la pregunta
Al tío del rancho le conviene un **sistema aislado** con baterías; a la prima de la ciudad, un **interconectado**, o un **híbrido** si en su colonia hay apagones frecuentes.`,
      idea: "Interconectado: paneles + inversor + red; el más barato, sin luz en apagones. Aislado: paneles + controlador + baterías + inversor; para lugares sin red. Híbrido: paneles + baterías + red; respaldo en apagones.",
      mx: "En México todavía hay cientos de miles de viviendas sin conexión a la red, sobre todo en comunidades rurales dispersas de Chiapas, Oaxaca, Guerrero y la sierra Tarahumara. Ahí los sistemas aislados son la opción. En ciudades, más de 9 de cada 10 sistemas son interconectados.",
      sim: "S12",
      vida: "Para cada caso, elige el tipo de sistema y justifica: una casa en Monterrey; una cabaña en la sierra sin red; una tienda en Cancún con apagones por huracanes; un pozo de agua en un rancho de Zacatecas.",
      err: ["Pensar que un sistema interconectado sin baterías da luz en un apagón.", "Querer poner baterías «por si acaso» en la ciudad: encarecen mucho y alargan el retorno.", "Dimensionar un sistema aislado sin reducir antes el consumo."],
      ejer: [["¿Qué componente tiene el sistema aislado que no tiene el interconectado?", "El banco de baterías (y el controlador de carga)."], ["¿Qué sistema conviene para respaldo en apagones con red de CFE?", "El híbrido."], ["¿Por qué el interconectado no da luz en un apagón?", "Porque el inversor se desconecta por la protección anti-isla."]],
      quiz: [
        { t: "om", p: "En un sistema interconectado, de noche la casa…", o: ["Toma energía de la red", "Se queda sin luz", "Usa baterías", "Usa el inversor como batería"], c: 0, e: "La red funciona como respaldo." },
        { t: "om", p: "¿Qué sistema conviene en una cabaña sin red?", o: ["Aislado", "Interconectado", "Ninguno", "Medición neta"], c: 0, e: "Necesita baterías." },
        { t: "vf", p: "El sistema híbrido puede alimentar cargas críticas durante un apagón.", c: true, e: "Con baterías y paneles." },
        { t: "om", p: "¿Cuál suele dar el mejor retorno de inversión en la ciudad?", o: ["El interconectado", "El aislado", "El híbrido con muchas baterías", "Un generador de diésel"], c: 0, e: "No necesita baterías." },
        { t: "om", p: "En un sistema aislado, ¿quién regula la carga de las baterías?", o: ["El controlador de carga", "El medidor de CFE", "El marco", "El tablero"], c: 0, e: "Evita sobrecargas." }
      ],
      res: ["Interconectado: paneles, inversor y red; el más común y barato.", "Aislado: paneles, controlador, baterías e inversor; para zonas sin red.", "Híbrido: con red y baterías; respaldo en apagones.", "Solo los sistemas con baterías dan luz en un apagón.", "Se elige según el lugar, el presupuesto y la necesidad de respaldo."]
    },
    {
      id: "4-7", t: "Estructuras, cableado y protecciones", d: "Rieles, cable solar, fusibles, interruptores de CD y CA, tierra física (conceptual).", min: 40,
      preg: "Un huracán con vientos de 200 km/h pasa sobre una casa con paneles. ¿Qué evita que salgan volando? ¿Y qué protege a la casa de un cortocircuito?",
      obj: ["Describir los tipos de estructuras de montaje y sus requisitos.", "Identificar el cableado y las protecciones de CD y CA de un sistema y la puesta a tierra (de forma conceptual)."],
      txt: `Esta lección es **conceptual**: es para que entiendas qué debe incluir una instalación profesional y puedas revisarla, no para que la hagas tú.

## Estructuras de montaje
- **Techo de losa plana:** estructuras de aluminio inclinadas (triángulos) ancladas a la losa o con lastre (peso). Se deben sellar los anclajes para no dañar la impermeabilización.
- **Techo de lámina:** rieles fijados a las crestas de la lámina con tornillería y sellos especiales.
- **Techo de teja:** ganchos que pasan bajo la teja hasta la estructura.
- **Suelo:** estructuras con cimentación o tornillos enterrados.
- **Estacionamientos (carports):** estructuras altas que dan sombra a los autos.

Requisitos: **aluminio anodizado** o acero galvanizado con tornillería de acero inoxidable (para no oxidarse), cálculo de **cargas de viento** según la zona (en costas con huracanes, mucho más exigente), que el techo soporte el peso (unos 15 a 25 kg/m² con estructura) y respetar distancias a los bordes.

## Cableado
- **Lado de CD:** cable fotovoltaico especial (resistente a la luz ultravioleta, doble aislamiento, para 1 000 o 1 500 V de CD), con conectores compatibles del mismo fabricante. Los cables deben ir sujetos, sin colgar ni rozar, y protegidos en tubería cuando bajan del techo.
- **Lado de CA:** cable de cobre con el calibre adecuado del inversor al tablero, en tubería.
- El calibre se calcula para que la **caída de tensión** sea pequeña (alrededor de 1 a 3 %) y el cable no se caliente.

## Protecciones de CD
- **Fusibles** de CD por cadena (cuando hay varias cadenas en paralelo).
- **Interruptor o seccionador de CD** para aislar los paneles del inversor durante el mantenimiento (aunque los paneles siguen con voltaje del lado del techo).
- **Supresor de picos (DPS o SPD)** de CD contra descargas atmosféricas.
Todos deben estar diseñados y certificados para **corriente continua** al voltaje del sistema.

## Protecciones de CA
- **Interruptor termomagnético** dedicado para el inversor en el tablero.
- **Supresor de picos** de CA.
- En algunos casos, **interruptor diferencial**.

## Puesta a tierra
Los marcos de los paneles, las estructuras y el inversor se conectan a la **tierra física** con conductores de cobre, para que una falla o una descarga atmosférica se vaya al suelo y no a las personas. La tierra del sistema solar se une a la tierra de la casa según la norma.

## La norma
En México, la instalación debe cumplir la **NOM-001-SEDE** (instalaciones eléctricas), que tiene un capítulo para sistemas fotovoltaicos. Verifica la versión vigente en el DOF (lección 11.5).

## Señalización
Una buena instalación lleva **etiquetas** en el tablero, el inversor y los seccionadores que avisan que hay una fuente de generación y voltaje de CD, para proteger a bomberos y electricistas.`,
      idea: "Una instalación profesional incluye estructuras de aluminio calculadas para el viento, cable fotovoltaico y conectores compatibles, protecciones de CD y CA (fusibles, seccionador, supresores, termomagnético), puesta a tierra y etiquetas, según la NOM-001-SEDE vigente.",
      mx: "En las costas de Quintana Roo, Yucatán, Baja California Sur, Sinaloa o Tamaulipas, los huracanes exigen estructuras y anclajes calculados para vientos muy fuertes. Pregunta al instalador para qué velocidad de viento diseñó la estructura.",
      vig: "verifica la versión vigente de la NOM-001-SEDE en el DOF",
      vida: "Haz una lista de verificación con todo lo que debe incluir una instalación (estructura, tipo de cable, conectores, protecciones de CD y CA, tierra física, etiquetas) para revisarla con el instalador. Guárdala para la lección 11.6.",
      err: ["Usar cable común o conectores de marcas distintas en el lado de CD.", "Perforar la losa sin sellar los anclajes: provoca goteras.", "Instalar protecciones de CA en el lado de CD."],
      ejer: [["¿Por qué se usa cable fotovoltaico especial?", "Porque resiste la luz ultravioleta y el voltaje alto de CD y tiene doble aislamiento."], ["¿Para qué sirve la puesta a tierra?", "Para desviar fallas y descargas atmosféricas al suelo."], ["¿Qué norma mexicana rige las instalaciones eléctricas?", "La NOM-001-SEDE (verifica la versión vigente)."]],
      quiz: [
        { t: "om", p: "Las estructuras de montaje suelen ser de…", o: ["Aluminio anodizado o acero galvanizado", "Madera sin tratar", "Cartón", "Plástico reciclado sin refuerzo"], c: 0, e: "Para resistir la intemperie y el viento." },
        { t: "vf", p: "Las protecciones de CA sirven igual para el lado de CD.", c: false, e: "La CD necesita protecciones diseñadas para ella." },
        { t: "om", p: "¿Qué protege contra descargas atmosféricas?", o: ["El supresor de picos (DPS)", "El marco del panel", "El medidor", "El vidrio"], c: 0, e: "Junto con la puesta a tierra." },
        { t: "om", p: "Al abrir el seccionador de CD, los cables del techo…", o: ["Siguen con voltaje si hay luz", "Quedan sin voltaje", "Se vuelven de CA", "Se desconectan de los paneles"], c: 0, e: "Los paneles producen mientras haya luz.", crit: true },
        { t: "om", p: "¿Por qué son importantes las etiquetas de un sistema solar?", o: ["Avisan a bomberos y electricistas que hay generación y voltaje de CD", "Son decorativas", "Las pide el banco", "No son importantes"], c: 0, e: "Protegen a quien trabaje en la instalación." }
      ],
      res: ["Las estructuras se calculan para el viento de la zona y el peso del techo.", "El lado de CD usa cable fotovoltaico y conectores compatibles.", "Hay protecciones de CD y de CA, diseñadas para cada una.", "Marcos, estructuras e inversor se conectan a tierra física.", "La instalación debe cumplir la NOM-001-SEDE vigente y llevar etiquetas."]
    },
    {
      id: "4-8", t: "Medidor bidireccional y monitoreo", d: "Qué mide; aplicaciones de monitoreo.", min: 30,
      preg: "Si tus paneles mandan energía a la red al mediodía, ¿cómo sabe CFE cuánto le diste y cuánto le tomaste?",
      obj: ["Explicar qué registra el medidor bidireccional y cómo se lee.", "Usar los datos de monitoreo para comprobar que el sistema funciona bien."],
      txt: `## El medidor bidireccional
Un medidor normal solo cuenta la energía que **recibes** de la red. Cuando instalas paneles interconectados, CFE lo cambia por un **medidor bidireccional**, que cuenta por separado:
- **Energía recibida (consumida de la red):** lo que tomas de CFE cuando tus paneles no alcanzan (de noche, nublado o con mucho consumo).
- **Energía entregada (inyectada a la red):** lo que tus paneles producen de más y se va a la red.

Ojo: el medidor **no** registra la energía que produces y consumes en el mismo momento (autoconsumo). Esa nunca pasa por él.

## Cómo se calcula tu recibo
Con medición neta (lección 11.2), en cada periodo:
> **Energía facturada = energía recibida − energía entregada**

Si el resultado es positivo, pagas esos kWh. Si es negativo (entregaste más), queda un **saldo a favor** que se aplica en los siguientes periodos, según las reglas del contrato.

## Cómo leer el medidor
Los medidores electrónicos muestran en pantalla, alternando, varios códigos: la lectura de energía recibida, la de energía entregada, la fecha y la hora. El significado de cada código viene en la información de CFE o te lo explica el instalador. En el recibo aparecen ambas lecturas.

## El monitoreo
Casi todos los inversores modernos tienen **monitoreo** por wifi o por datos: una aplicación en el celular o una página web que muestra:
- La **potencia** que producen los paneles en este momento (kW).
- La **energía** producida en el día, el mes y el año (kWh).
- Alarmas y códigos de error.
- En algunos sistemas, también el consumo de la casa (con un sensor adicional).

## Para qué sirve el monitoreo
1. **Comprobar** que el sistema produce lo esperado. Por ejemplo, un sistema de 4 kWp en un lugar con 5,5 HSP debería dar unos 17 a 18 kWh en un día soleado.
2. **Detectar fallas** rápido: si un día soleado la producción cae mucho, puede haber un panel dañado, una cadena desconectada, suciedad o una falla del inversor.
3. **Decidir cuándo limpiar** los paneles.
4. **Mover consumos** a las horas de sol (lavadora, bomba, plancha) para aprovechar más el autoconsumo.
5. **Reclamar garantías** con datos.

## Producción esperada contra real
Si tu sistema produce de forma constante menos de 80 % de lo esperado (considerando el clima), llama al instalador. Pequeñas variaciones de un día a otro son normales por las nubes.`,
      idea: "El medidor bidireccional cuenta por separado la energía recibida de la red y la entregada; el autoconsumo no pasa por él. El monitoreo del inversor muestra la producción y sirve para detectar fallas, decidir limpiezas y mover consumos.",
      mx: "CFE instala el medidor bidireccional después de aprobar tu solicitud de interconexión y firmar el contrato (lección 11.4). Desde entonces, tu recibo mostrará la energía recibida, la entregada y el saldo.",
      sim: "S12",
      vida: "En la simulación [S12](#/simulacion/S12) cambia el consumo de la casa y observa cuánta energía se entrega a la red y cuánta se recibe. Escribe qué lecturas mostraría el medidor en el bimestre.",
      err: ["Pensar que el medidor registra toda la producción de los paneles.", "No revisar nunca la aplicación de monitoreo.", "Alarmarse por un día nublado con baja producción."],
      ejer: [["¿Qué dos lecturas registra un medidor bidireccional?", "La energía recibida de la red y la energía entregada a la red."], ["¿El autoconsumo aparece en el medidor?", "No, porque se usa en la casa sin pasar por él."], ["Un sistema de 3 kWp con 6 HSP y PR 0,8, ¿cuánto debería producir en un día soleado?", "3 × 6 × 0,8 = 14,4 kWh."]],
      quiz: [
        { t: "om", p: "El medidor bidireccional registra…", o: ["La energía recibida y la entregada por separado", "Solo la producción de los paneles", "Solo el voltaje", "La temperatura"], c: 0, e: "Dos registros distintos." },
        { t: "num", p: "En un bimestre recibiste 300 kWh y entregaste 220 kWh. Con medición neta, ¿cuántos kWh se facturan?", r: 80, u: "kWh", e: "300 − 220 = 80 kWh." },
        { t: "vf", p: "La energía que produces y consumes al mismo tiempo no pasa por el medidor.", c: true, e: "Es autoconsumo." },
        { t: "om", p: "Si un día soleado la producción cae a la mitad, puede ser por…", o: ["Una falla, suciedad o una cadena desconectada", "Exceso de sol", "El cambio de horario", "Nada, es normal siempre"], c: 0, e: "El monitoreo ayuda a detectarlo." },
        { t: "om", p: "¿Para qué sirve mover la lavadora a las horas de sol?", o: ["Para aumentar el autoconsumo", "Para que el medidor no funcione", "Para producir más paneles", "Para cambiar de tarifa"], c: 0, e: "Usas tu propia energía directamente." }
      ],
      res: ["El medidor bidireccional registra energía recibida y entregada.", "El autoconsumo no pasa por el medidor.", "Con medición neta se factura recibida − entregada.", "El monitoreo muestra la producción y las alarmas.", "Sirve para detectar fallas, limpiar a tiempo y aprovechar el autoconsumo."]
    },
    {
      id: "4-9", t: "Degradación, vida útil y reciclaje", d: "25–30 años, pérdida de alrededor de 0,5 % por año, qué pasa al final.", min: 30,
      preg: "Si instalas paneles hoy, ¿cuánto producirán dentro de 25 años? ¿Y qué harás con ellos cuando ya no sirvan?",
      obj: ["Calcular la producción de un panel después de varios años de degradación.", "Describir la vida útil de los componentes y las opciones de reciclaje."],
      txt: `## La degradación
Los paneles no se «acaban» de golpe: pierden producción poco a poco. Las causas son la exposición a la luz ultravioleta, los ciclos de calor y frío, la humedad y pequeñas microgrietas.
- **Primer año:** pierden de 1 a 2 % (degradación inicial por la luz).
- **Años siguientes:** alrededor de **0,4 a 0,6 % por año** en paneles de calidad.

> **Producción en el año n ≈ producción inicial × (1 − tasa)ⁿ**

Un panel de 550 W con 0,5 % anual entrega después de 25 años: 550 × (0,995)²⁵ ≈ 550 × 0,882 ≈ **485 W**. Sigue funcionando, solo produce un poco menos. Muchos paneles instalados en los años ochenta todavía funcionan.

## Vida útil de cada componente
| Componente | Vida útil típica |
|---|---|
| Paneles | 25 – 35 años |
| Estructura de aluminio | 25 años o más |
| Inversor de cadena | 10 – 15 años |
| Microinversores | 20 – 25 años |
| Baterías de litio (LFP) | 10 – 15 años (según ciclos) |
| Baterías de plomo-ácido | 3 – 8 años |
| Cables y conectores | 25 años si se instalan bien |

Por eso, en el análisis económico de 25 años se suele prever **un cambio de inversor**.

## Señales de daño
- **Puntos calientes** (marcas cafés o quemadas).
- **Delaminación** (burbujas o capas que se separan).
- **Corrosión** en el marco o la caja de conexiones.
- **Vidrio roto** (por granizo o golpes).
- **Caracoles o «senderos de caracol»:** líneas oscuras por microgrietas.
Una baja de producción en el monitoreo es la primera alerta.

## El reciclaje de paneles
Un panel de silicio está hecho de alrededor de:
- 70–75 % **vidrio**.
- 10–15 % **aluminio** (marco).
- 5–10 % plásticos (encapsulante y lámina trasera).
- 3–4 % **silicio**.
- Pequeñas cantidades de **cobre**, **plata** y otros metales.

El vidrio y el aluminio se recuperan fácilmente; recuperar el silicio y la plata requiere procesos más avanzados que ya existen y están mejorando. En Europa, la ley obliga a los fabricantes a recoger y reciclar los paneles. En México el reciclaje de paneles todavía es incipiente: al final de su vida, consulta con el proveedor o con empresas de manejo de residuos electrónicos.

## Reúso y segunda vida
Un panel que produce 80 % de su potencia original puede seguir sirviendo en usos menos exigentes, como bombeo de agua o sistemas aislados pequeños.

## Respuesta a la pregunta
En 25 años un buen panel producirá cerca de 85 a 90 % de lo que produce hoy. Al final, debe reciclarse como residuo electrónico, no tirarse a la basura.`,
      idea: "Un panel de calidad pierde alrededor de 0,5 % de producción por año y después de 25 años aún da 85–90 %. El inversor dura 10–15 años. Al final, los paneles se reciclan: vidrio, aluminio, silicio, cobre y plata se pueden recuperar.",
      mx: "México todavía no tiene una ley específica que obligue a reciclar paneles al final de su vida; se manejan como residuos de manejo especial. Pregunta al proveedor si tiene programa de recolección y no los tires a la basura.",
      form: [["P(n) ≈ P₀ × (1 − d)ⁿ", "Potencia después de n años con degradación anual d."]],
      ej: { enun: "Un sistema produce 6 000 kWh el primer año y se degrada 0,5 % por año. ¿Cuánto produce en el año 20?", pasos: ["Años transcurridos desde el primero: 19.", "Factor = (1 − 0,005)¹⁹ = 0,9092.", "Producción = 6 000 × 0,9092 ≈ 5 455 kWh."], res: "Unos 5 455 kWh en el año 20, cerca de 91 % de la producción inicial." },
      vida: "Calcula cuánto producirá en los años 10, 20 y 30 un sistema que hoy produce 5 000 kWh al año con degradación de 0,5 %. Haz una gráfica sencilla.",
      err: ["Pensar que los paneles dejan de funcionar a los 25 años.", "Olvidar el reemplazo del inversor en el análisis económico.", "Tirar paneles o baterías a la basura común."],
      ejer: [["¿Qué potencia tiene un panel de 500 W después de 20 años con 0,5 % anual?", "500 × 0,995²⁰ ≈ 452 W."], ["¿Qué material forma la mayor parte del peso de un panel?", "El vidrio (70–75 %)."], ["¿Cada cuánto se cambia normalmente un inversor de cadena?", "Cada 10 a 15 años."]],
      quiz: [
        { t: "om", p: "La degradación típica de un panel de calidad es de…", o: ["≈ 0,5 % por año", "≈ 10 % por año", "≈ 50 % por año", "0 %"], c: 0, e: "Entre 0,4 y 0,6 % anual." },
        { t: "num", p: "¿Qué porcentaje de su potencia conserva un panel tras 10 años con 0,5 % anual? (aprox.)", r: 95.1, u: "%", tol: 0.01, e: "0,995¹⁰ = 0,951 → 95,1 %." },
        { t: "vf", p: "El vidrio y el aluminio de un panel se reciclan fácilmente.", c: true, e: "Son la mayor parte de su peso." },
        { t: "om", p: "¿Qué componente se cambia antes en un sistema solar?", o: ["El inversor de cadena", "El vidrio de los paneles", "La estructura de aluminio", "El tejado"], c: 0, e: "Dura 10–15 años." },
        { t: "om", p: "Burbujas o capas que se separan en un panel indican…", o: ["Delaminación", "Buena salud", "Más producción", "Que está limpio"], c: 0, e: "Es una señal de daño." }
      ],
      res: ["Los paneles pierden ≈ 0,5 % de producción por año.", "Tras 25 años siguen dando 85–90 % de su potencia.", "El inversor dura 10–15 años y se reemplaza una vez.", "Puntos calientes, delaminación y corrosión son señales de daño.", "Los paneles se reciclan: vidrio, aluminio, silicio, cobre y plata."]
    }
  ]
});
