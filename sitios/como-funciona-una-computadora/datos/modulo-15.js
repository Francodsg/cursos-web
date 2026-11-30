// M15. Cómo armar una PC paso a paso
registrarModulo({
  id: "m15", n: 15, nivel: 5, titulo: "Cómo armar una PC paso a paso", quizMin: 30, quizN: 20,
  objetivo: "Elegir piezas compatibles para un uso y un presupuesto y armar una PC en un orden seguro, hasta el primer encendido y la instalación del sistema.",
  clave: "armar pc ensamblar presupuesto piezas compatibles herramientas antiestatica procesador disipador pasta ram m.2 gabinete fuente separadores panel frontal grafica primer encendido bios xmp expo pruebas estabilidad",
  aviso: "Antes de armar o abrir una computadora, estudia la lección [0.3 Seguridad antes de abrir una computadora](#/leccion/0-3). Si es tu primera vez, hazlo con la supervisión de alguien con experiencia.",
  actividades: ["Completar el [ensamblador virtual](#/simulacion/S11): elegir piezas compatibles y colocarlas en el orden correcto.", "Diseñar tres configuraciones (oficina, estudio y juegos) con la [calculadora de presupuesto](#/calculadora/C7) y la [de la fuente](#/calculadora/C3).", "🟡 Con supervisión, abrir una PC real apagada y desenchufada e identificar sus piezas sin desconectar nada."],
  ejemplos: ["Una configuración para estudiante: procesador de gama media con gráficos integrados, 16 GB de RAM en dos módulos, SSD NVMe de 500 GB a 1 TB, fuente de 450–550 W de marca reconocida y gabinete Micro-ATX.", "Los 10 errores más comunes al armar: RAM mal insertada, cable EPS olvidado, monitor en la placa en vez de en la gráfica, separadores mal puestos, plástico del disipador sin quitar, panel frontal invertido, ventiladores al revés, XMP sin activar, cables PCIe sin conectar y no revisar la compatibilidad."],
  sims: ["S11"], calcs: ["C7", "C3"], gen: ["watts"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min), con preguntas para ordenar los pasos del armado. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena los primeros pasos del armado.", o: ["Colocar el procesador en la placa", "Poner pasta y montar el disipador", "Insertar la RAM", "Instalar el SSD M.2", "Montar la placa en el gabinete"], e: "CPU, disipador, RAM y M.2 se instalan con la placa fuera del gabinete.", lec: "15-4" },
    { t: "ord", p: "Ordena los últimos pasos del armado.", o: ["Conectar los cables de energía de la placa", "Conectar el panel frontal", "Instalar la tarjeta gráfica", "Primer encendido y revisión en la UEFI", "Instalar el sistema operativo"], e: "Del cableado al sistema operativo.", lec: "15-9" },
    { t: "diag", p: "Señala dónde se coloca el procesador.", dia: "placa", c: "cpu", cTexto: "el zócalo del procesador", e: "Es el cuadro grande en la parte superior de la placa.", lec: "15-4" },
    { t: "vf", p: "Hay que quitar el plástico protector de la base del disipador antes de montarlo.", c: true, e: "Si no, el calor no pasa y el procesador se sobrecalienta.", lec: "15-4" }
  ],
  lecciones: [
    {
      id: "15-1", t: "¿Para qué la quieres?", d: "Oficina, estudio, juegos o diseño; reparto del presupuesto por porcentajes.", min: 35,
      preg: "¿Por qué dos PC con el mismo precio pueden ser excelentes para una persona y malas para otra?",
      obj: ["Definir el uso y el presupuesto antes de elegir piezas.", "Repartir el presupuesto según el uso.", "Decidir entre armar, comprar armada o una laptop."],
      txt: `Antes de elegir una sola pieza hay que responder dos preguntas: **¿para qué la quiero?** y **¿cuánto puedo gastar?** Todo lo demás depende de eso.

## Los usos más comunes
| Uso | Qué importa más |
|---|---|
| **Oficina e internet** | SSD, RAM suficiente, procesador con gráficos integrados, bajo consumo |
| **Estudio y multimedia** | Lo anterior, más algo de potencia para videollamadas, edición ligera y muchas pestañas |
| **Videojuegos** | [[Tarjeta gráfica]], procesador de buena velocidad por núcleo, 16–32 GB de RAM |
| **Diseño, video y 3D** | Procesador con muchos núcleos, 32 GB de RAM o más, buena tarjeta gráfica y mucho almacenamiento |

## Repartir el presupuesto
Una guía orientativa del reparto (usa la [calculadora C7](#/calculadora/C7)):

| Pieza | Oficina | Juegos |
|---|---|---|
| Procesador | 25 % | 20 % |
| Tarjeta madre | 15 % | 11 % |
| RAM | 12 % | 9 % |
| SSD | 15 % | 9 % |
| Fuente | 10 % | 8 % |
| Gabinete | 8 % | 6 % |
| Tarjeta gráfica | — | 37 % |

El monitor, el teclado, el mouse y el sistema operativo van aparte. No los olvides en el presupuesto.

## ¿Armar, comprar armada o laptop?
- **Armar:** eliges cada pieza, aprendes muchísimo, puedes mejorarla después y a menudo sale mejor por el mismo precio. Requiere tiempo y cuidado.
- **Comprar armada:** más sencillo, con garantía de todo el equipo. Revisa bien las piezas: a veces ahorran en la fuente o en el almacenamiento.
- **Laptop:** si necesitas moverte. Menos potencia por el precio y casi no se mejora.

## Pensar en el futuro
- Elige una **plataforma** (zócalo) que pueda aceptar procesadores más nuevos.
- Una fuente con **margen** permite agregar una mejor tarjeta gráfica después.
- Una placa con ranuras libres de RAM y M.2 facilita crecer.

## No te dejes llevar solo por las luces
Las luces de colores y los gabinetes de vidrio son bonitos, pero no hacen la PC más rápida. Primero el rendimiento, la calidad de la fuente y el enfriamiento; después la estética.

?> Escribe tu objetivo en una frase antes de comprar: «Una PC para estudiar y jugar juegos ligeros en Full HD, con presupuesto X». Te ayudará a no desviarte.`,
      form: [["Monto por pieza = presupuesto × porcentaje", "PC de juegos con 10 000: tarjeta gráfica 37 % = 3 700."]],
      fig: "compat", figTxt: "El uso y el presupuesto guían la elección de cada pieza.",
      vida: "Mucha gente compra una tarjeta gráfica cara «por si acaso» y luego solo usa la PC para internet y documentos. Ese dinero habría rendido más en un SSD más grande, más RAM o un buen monitor.",
      ej: { enun: "Con un presupuesto de 15 000 para una PC de estudio, ¿cuánto destinar a cada pieza?", pasos: ["Uso estudio: sin tarjeta gráfica; procesador con gráficos integrados.", "Procesador 25 % = 3 750; placa 14 % = 2 100; RAM 13 % = 1 950.", "SSD 15 % = 2 250; fuente 10 % = 1 500; gabinete 8 % = 1 200; sistema y extras 15 % = 2 250."], res: "Un reparto equilibrado sin gastar en una gráfica que no se necesita." },
      act: "Escribe en una frase el uso de tu PC ideal y su presupuesto. Calcula el reparto con la calculadora y busca precios de referencia en tiendas de tu país.", calc: "C7",
      err: ["Elegir piezas sin definir el uso.", "Olvidar monitor, teclado, mouse y sistema operativo en el presupuesto.", "Gastar de más en estética y de menos en la fuente."],
      quiz: [
        { t: "om", p: "¿Qué hay que definir antes de elegir piezas?", o: ["El uso y el presupuesto", "El color del gabinete", "La marca del mouse", "El nombre de la PC"], c: 0, e: "Todo depende de eso." },
        { t: "om", p: "En una PC de juegos, ¿qué pieza se lleva la mayor parte del presupuesto?", o: ["La tarjeta gráfica", "El gabinete", "La RAM", "Los ventiladores"], c: 0, e: "Alrededor de un tercio o más." },
        { t: "om", p: "Para una PC de oficina, ¿qué procesador conviene?", o: ["Uno con gráficos integrados", "Uno sin gráficos y sin tarjeta", "El más caro del mercado", "Ninguno"], c: 0, e: "Así no necesitas tarjeta gráfica." },
        { t: "vf", p: "Las luces de colores hacen la PC más rápida.", c: false, e: "Son estética." },
        { t: "om", p: "¿Cuál es una ventaja de armar tu propia PC?", o: ["Eliges cada pieza y puedes mejorarla después", "No necesitas revisar compatibilidad", "Siempre es gratis", "No necesita fuente"], c: 0, e: "Y aprendes mucho." }
      ],
      res: ["Primero define el uso y el presupuesto.", "Cada uso prioriza piezas distintas.", "Reparte el presupuesto por porcentajes y suma los periféricos.", "Decide entre armar, comprar armada o una laptop.", "Piensa en mejoras futuras y no priorices la estética."]
    },
    {
      id: "15-2", t: "Elegir piezas compatibles", d: "Lista de verificación de 12 puntos.", min: 45,
      preg: "Tienes una lista de piezas en el carrito. ¿Cómo estar seguro de que todas funcionarán juntas antes de pagar?",
      obj: ["Aplicar una lista de verificación de compatibilidad.", "Leer las fichas técnicas de cada pieza.", "Detectar incompatibilidades comunes."],
      txt: `Ya viste la compatibilidad en la lección 7.8. Ahora la convertimos en una **lista de verificación de 12 puntos** para revisar tu carrito antes de pagar.

## Procesador y placa
1. **Zócalo:** el procesador y la [[tarjeta madre]] tienen el mismo [[zócalo]] (por ejemplo, AM5 con AM5).
2. **Lista de procesadores compatibles:** el modelo exacto aparece en la lista de la placa; si requiere una versión de UEFI, revisa si la placa ya la trae o si se puede actualizar sin procesador.
3. **Gráficos:** si no comprarás tarjeta gráfica, el procesador **tiene** gráficos integrados.

## Memoria
4. **Generación:** la RAM es de la misma generación que la placa (DDR4 o DDR5).
5. **Kit de dos módulos** iguales para doble canal; capacidad y velocidad dentro de lo que acepta la placa.

## Almacenamiento
6. **Ranura M.2** compatible con tu SSD (NVMe o SATA) y revisión de si se desactiva algún puerto.

## Tarjeta gráfica
7. **Largo y grosor** de la tarjeta menores que lo que admite el gabinete.
8. **Conectores de energía** de la tarjeta disponibles en la fuente.

## Fuente
9. **Potencia** con margen (calculadora C3) y de **marca reconocida** con certificación 80 PLUS.
10. **Conectores** suficientes: 24 pines, EPS (uno o dos), PCIe y SATA.

## Gabinete y enfriamiento
11. **Formato:** la placa cabe en el gabinete (ATX, Micro-ATX, Mini-ITX).
12. **Disipador:** compatible con el zócalo, capaz de enfriar el procesador y con una **altura** menor que la que admite el gabinete; que no choque con la RAM alta.

## Dónde encontrar los datos
- La **ficha técnica** en la página oficial de cada fabricante (más confiable que la de la tienda).
- El **manual** de la placa.
- Configuradores en línea que avisan incompatibilidades (útiles, pero verifica tú también).

## Errores típicos que la lista evita
- Comprar un procesador terminado en F sin tarjeta gráfica.
- RAM DDR4 para una placa DDR5.
- Tarjeta gráfica que no cabe por unos milímetros.
- Fuente sin el conector que pide la gráfica.

?> Guarda la lista de verificación impresa o en tu celular y márcala punto por punto. Practica primero con el [ensamblador virtual](#/simulacion/S11).`,
      fig: "compat", figTxt: "La compatibilidad se revisa contra la tarjeta madre.",
      vida: "Antes de comprar, toma captura de las fichas técnicas oficiales de cada pieza: si algo no coincide con lo que dijo la tienda, tendrás pruebas para cambiarlo.",
      ej: { enun: "Revisa: procesador Intel LGA1700 sin gráficos (F), placa LGA1700 DDR4 Micro-ATX, RAM 2 × 8 GB DDR4, sin tarjeta gráfica, fuente de 450 W, gabinete ATX.", pasos: ["Zócalo: LGA1700 con LGA1700 ✓.", "RAM: DDR4 con DDR4 ✓; dos módulos ✓.", "Gráficos: procesador F sin tarjeta gráfica ✗: no habría imagen.", "Gabinete ATX con placa Micro-ATX ✓; fuente suficiente ✓."], res: "Falla el punto 3: cambiar a un procesador con gráficos integrados o agregar una tarjeta gráfica." },
      act: "Usa el ensamblador virtual para armar una configuración compatible. Después escribe tu propia lista de piezas y revísala con los 12 puntos.", sim: "S11",
      err: ["Confiar solo en la descripción de la tienda.", "Olvidar medir la tarjeta gráfica y el disipador.", "Suponer que todas las placas del mismo zócalo aceptan todos los procesadores."],
      quiz: [
        { t: "om", p: "¿Qué es lo primero que debe coincidir entre procesador y placa?", o: ["El zócalo", "El color", "El tamaño de la caja", "La marca del gabinete"], c: 0, e: "Y estar en la lista de compatibles." },
        { t: "om", p: "Sin tarjeta gráfica, el procesador debe…", o: ["Tener gráficos integrados", "Tener más núcleos", "Ser de 32 bits", "Ser de otra marca"], c: 0, e: "Si no, no hay imagen." },
        { t: "om", p: "¿Qué medida del gabinete revisas para el disipador?", o: ["La altura máxima", "El color", "El número de USB", "El peso"], c: 0, e: "También que no choque con la RAM." },
        { t: "vf", p: "La ficha técnica oficial del fabricante es más confiable que la descripción de la tienda.", c: true, e: "Las tiendas a veces se equivocan." },
        { t: "om", p: "¿Qué revisas de la fuente además de la potencia?", o: ["Que tenga los conectores necesarios", "Su color", "Que tenga luces", "Su peso"], c: 0, e: "24 pines, EPS, PCIe y SATA." }
      ],
      res: ["Usa una lista de verificación de 12 puntos.", "Zócalo, lista de compatibles y gráficos integrados para el procesador.", "Generación de RAM, ranuras M.2 y medidas de la gráfica.", "Potencia, calidad y conectores de la fuente.", "Formato del gabinete y compatibilidad y altura del disipador."]
    },
    {
      id: "15-3", t: "Herramientas y área de trabajo", d: "Destornillador, pulsera antiestática, luz y orden de tornillos.", min: 25,
      preg: "¿Qué necesitas tener a la mano antes de abrir las cajas de las piezas?",
      obj: ["Preparar un área de trabajo segura y ordenada.", "Reunir las herramientas necesarias.", "Aplicar las medidas contra la electricidad estática."],
      txt: `Armar una PC no requiere herramientas caras, pero sí **orden y calma**. Prepara todo antes de empezar.

## Herramientas
| Herramienta | Para qué |
|---|---|
| Destornillador de cruz (Phillips n.º 2), de preferencia imantado | Casi todos los tornillos |
| Destornillador pequeño | Tornillos del M.2 |
| [[Pulsera antiestática]] (opcional, recomendada) | Mantener tu cuerpo descargado |
| Linterna o buena luz | Ver conectores y rótulos |
| Recipiente o charola para tornillos | No perderlos |
| Cinchos o velcro | Ordenar cables |
| Tijeras o pinzas de corte | Cortar cinchos |
| Pasta térmica (si el disipador no la trae puesta) | Procesador |
| Celular o computadora con el manual de la placa | Consultar a cada paso |

## El área de trabajo
- Una **mesa** firme, amplia y despejada. **Nada de alfombra.**
- Buena **iluminación**.
- La caja de la tarjeta madre sirve como **base** para trabajar sobre ella (no la bolsa antiestática: por fuera puede tener carga).
- Mascotas y bebidas lejos.

## Contra la electricidad estática
Recuerda la lección 0.3: una [[descarga electrostática]] puede dañar piezas sin que la sientas.
- Usa la pulsera conectada a una parte metálica del gabinete, **o** toca con frecuencia el metal sin pintar del gabinete.
- Ropa de algodón mejor que de lana o sintética.
- Sujeta las piezas **por los bordes**; no toques contactos dorados ni chips.
- Deja las piezas en su bolsa antiestática hasta el momento de instalarlas.

## Organización
- Abre las cajas una por una y **separa los tornillos** por tipo: los del gabinete, los de la placa, los del M.2. Vienen en bolsitas marcadas en los accesorios del gabinete y de la placa.
- Ten el **manual** de la placa abierto en la página del diagrama.
- Lee el orden de armado (lecciones 15.4 a 15.9) antes de empezar.
- Reserva **2 a 4 horas** sin prisas para tu primera vez.

## Lo que no se hace
- No trabajes con la fuente conectada a la pared.
- No fuerces nada: si una pieza no entra con presión moderada, algo está mal alineado.
- No uses destornilladores eléctricos con mucha fuerza: puedes barrer las roscas o dañar la placa.

?> Antes de meter nada al gabinete, muchos armadores prueban el procesador, la RAM y la placa encendiéndolos fuera del gabinete, sobre la caja de la placa («prueba de banco»). Es útil, pero hazlo solo con supervisión y cuidado.`,
      fig: "seguridad", figTxt: "Los pasos de seguridad antes de trabajar dentro de una PC.",
      vida: "Un destornillador imantado evita que un tornillo caiga dentro del gabinete y se pierda debajo de la placa. Si cae uno, no enciendas hasta encontrarlo: podría causar un cortocircuito.",
      ej: { enun: "Vas a armar en tu cuarto, que tiene alfombra. ¿Qué haces?", pasos: ["Busca otra superficie: la mesa del comedor o de la cocina, sin alfombra debajo.", "Ponte ropa de algodón y, si puedes, usa una pulsera antiestática.", "Despeja la mesa, prepara buena luz y un recipiente para tornillos."], res: "Un área segura y ordenada para empezar." },
      act: "Reúne las herramientas de la tabla que tengas en casa y prepara (aunque sea como práctica) un área de trabajo. Busca y descarga el manual de una tarjeta madre que te interese.", seg: "verde",
      err: ["Armar sobre una alfombra o la cama.", "Mezclar los tornillos de todas las piezas.", "Forzar las piezas."],
      quiz: [
        { t: "om", p: "¿Qué destornillador se usa para casi todos los tornillos de una PC?", o: ["De cruz (Phillips n.º 2)", "Plano grande", "Torx de auto", "Ninguno"], c: 0, e: "De preferencia imantado." },
        { t: "om", p: "¿Dónde conviene armar?", o: ["En una mesa firme sin alfombra", "Sobre la cama", "Sobre una alfombra", "En el piso del patio"], c: 0, e: "Con buena luz." },
        { t: "om", p: "¿Para qué sirve la pulsera antiestática?", o: ["Mantener tu cuerpo descargado de estática", "Medir el voltaje", "Atornillar", "Decorar"], c: 0, e: "Se conecta al metal del gabinete." },
        { t: "vf", p: "Si un tornillo cae dentro del gabinete, hay que encontrarlo antes de encender.", c: true, e: "Podría causar un cortocircuito." },
        { t: "om", p: "¿Qué haces si una pieza no entra con presión moderada?", o: ["Reviso la alineación; no la fuerzo", "La golpeo", "Empujo con más fuerza", "La corto"], c: 0, e: "Forzar daña piezas." }
      ],
      res: ["Necesitas destornillador de cruz, luz, recipiente para tornillos y el manual.", "Trabaja en una mesa sin alfombra, despejada y bien iluminada.", "Descárgate de estática y sujeta las piezas por los bordes.", "Separa los tornillos y lee el orden antes de empezar.", "No fuerces nada y no trabajes con la fuente conectada."]
    },
    {
      id: "15-4", t: "Paso 1: procesador y disipador", d: "Orientación del triángulo, pasta térmica y sin forzar.", min: 40,
      preg: "El procesador tiene cientos de contactos delicados. ¿Cómo se coloca sin dañarlo?",
      obj: ["Instalar el procesador en el zócalo con la orientación correcta.", "Aplicar la pasta térmica adecuadamente.", "Montar el disipador y conectar su ventilador."],
      txt: `Instala el procesador, la RAM y el SSD M.2 **con la placa fuera del gabinete**, sobre su caja: hay más espacio y menos riesgo.

## Colocar el procesador
1. Saca la tarjeta madre de su bolsa y ponla sobre su caja.
2. **Abre el zócalo:** levanta la palanca metálica del costado y el marco (en Intel) o solo la palanca (en AMD AM5 también hay marco). La tapa de plástico protectora de algunos zócalos se quita sola al cerrar o se retira según el manual: **guárdala**.
3. **Orientación:** busca el **triángulo dorado** en una esquina del procesador y el triángulo o marca en el zócalo. Además, el procesador tiene **muescas** en los bordes que coinciden con el zócalo.
4. **Déjalo caer suavemente**, sin deslizarlo ni presionarlo. Debe quedar plano y asentado solo.
5. Baja el marco y la palanca. Es normal que la palanca requiera algo de fuerza al final. Si sientes que algo no está bien, revisa antes de seguir.

!> Nunca toques los contactos del procesador ni los del zócalo. En los zócalos con pines (LGA de Intel y AM5 de AMD), un pin doblado puede arruinar la placa.

## La pasta térmica
Muchos disipadores traen la **[[pasta térmica]]** ya aplicada (una capa gris en su base). Si es así, no agregues más. Si no:
- Pon una cantidad del tamaño de un **chícharo** (unos 4–5 mm) en el centro del procesador.
- **No** la esparzas con el dedo: la presión del disipador la repartirá.
- Muy poca deja huecos; demasiada se desborda (la mayoría no es conductora, pero ensucia).

## El disipador
1. Si el disipador necesita una **placa trasera** o soportes, instálalos primero según su manual.
2. **Quita el plástico protector** de la base del disipador. (Error clásico.)
3. Coloca el disipador recto sobre el procesador.
4. Atornilla en **cruz**: un poco cada tornillo alternando esquinas opuestas, para que la presión sea pareja.
5. Conecta el cable del ventilador al conector **CPU_FAN** de la placa.

## Enfriamiento líquido
Si usas un enfriamiento líquido «todo en uno», el bloque se monta igual sobre el procesador; el radiador se instalará en el gabinete más adelante. La bomba suele conectarse a CPU_FAN o a un conector «PUMP».

?> Si tienes que quitar el disipador después, gíralo levemente mientras tiras: la pasta puede «pegarlo» al procesador y arrancarlo del zócalo (en AMD antiguos).`,
      fig: "placa", figTxt: "El zócalo del procesador en la tarjeta madre.",
      vida: "Si una PC recién armada se apaga sola a los pocos minutos con temperaturas altísimas, lo primero que se revisa es si alguien olvidó quitar el plástico de la base del disipador.",
      ej: { enun: "Al bajar la palanca del zócalo notas que el procesador no está plano. ¿Qué haces?", pasos: ["Detente: no bajes la palanca con fuerza.", "Vuelve a abrir el zócalo.", "Revisa el triángulo dorado y las muescas.", "Retira el procesador y déjalo caer de nuevo con la orientación correcta."], res: "El procesador queda plano y la palanca cierra con la presión normal." },
      act: "En el simulador de la tarjeta madre, identifica el zócalo. Después busca un video oficial del fabricante de tu placa o procesador que muestre la instalación y fíjate en el triángulo.", sim: "S9", seg: "amarillo",
      err: ["Deslizar o presionar el procesador dentro del zócalo.", "Olvidar el plástico del disipador.", "Poner pasta extra sobre la que ya traía el disipador."],
      quiz: [
        { t: "om", p: "¿Qué indica la orientación correcta del procesador?", o: ["El triángulo dorado y las muescas", "El color", "El nombre impreso", "Nada: entra de cualquier forma"], c: 0, e: "Coinciden con el zócalo." },
        { t: "om", p: "¿Cuánta pasta térmica se aplica?", o: ["Una gota del tamaño de un chícharo en el centro", "Todo el tubo", "Nada nunca", "Una capa con el dedo en toda la placa"], c: 0, e: "La presión la reparte." },
        { t: "om", p: "¿Cómo se atornilla el disipador?", o: ["En cruz, alternando esquinas", "Un tornillo hasta el fondo y luego el otro", "Con martillo", "Sin tornillos"], c: 0, e: "Así la presión es pareja." },
        { t: "vf", p: "Hay que quitar el plástico de la base del disipador.", c: true, e: "Si no, el procesador se sobrecalienta." },
        { t: "om", p: "¿A qué conector va el ventilador del disipador?", o: ["CPU_FAN", "SATA", "USB", "HDMI"], c: 0, e: "La placa controla su velocidad." }
      ],
      res: ["Instala el procesador con la placa fuera del gabinete.", "Alinea el triángulo dorado y déjalo caer sin forzar.", "Una gota de pasta del tamaño de un chícharo, si el disipador no la trae.", "Quita el plástico del disipador y atornilla en cruz.", "Conecta el ventilador a CPU_FAN."]
    },
    {
      id: "15-5", t: "Paso 2: RAM y SSD M.2", d: "Ranuras correctas para el doble canal; tornillo del M.2.", min: 30,
      preg: "Tienes dos módulos de RAM y cuatro ranuras. ¿En cuáles los pones?",
      obj: ["Instalar la RAM en las ranuras correctas para doble canal.", "Instalar un SSD M.2 con su tornillo o seguro."],
      txt: `Con la placa todavía sobre su caja, sigue con la memoria y el almacenamiento.

## La memoria RAM
1. **Elige las ranuras:** con dos módulos en una placa de cuatro ranuras, normalmente van en la **segunda y la cuarta** contando desde el procesador (rotuladas A2 y B2). El manual lo indica: síguelo, es lo que activa el **[[doble canal]]**.
2. **Abre las pestañas** de los extremos de esas ranuras (algunas placas solo tienen pestaña de un lado).
3. **Alinea la muesca** del módulo con la de la ranura (lección 5.5).
4. **Presiona con firmeza** y parejo con ambos pulgares en los extremos superiores del módulo, hasta oír el **clic** y que las pestañas se cierren solas.

Hace falta más fuerza de la que parece. Un módulo a medio insertar es la causa más común de que una PC nueva no dé imagen.

## El SSD M.2
1. **Ubica la ranura** M.2 principal (normalmente la más cercana al procesador, a veces bajo un disipador metálico con tornillos).
2. Si tiene disipador, **quítalo** y retira el plástico de su almohadilla térmica.
3. Revisa que el **separador** o soporte esté en la posición del largo de tu SSD (2280 en la mayoría).
4. **Inserta** el SSD inclinado unos 30 grados en la ranura, con los contactos completamente adentro.
5. **Bájalo** hasta que quede paralelo a la placa.
6. **Fíjalo** con el tornillo pequeño o el seguro de plástico. No aprietes demasiado.
7. Vuelve a poner el disipador encima.

## ¿Y los discos SATA?
Los discos duros y SSD de 2,5 pulgadas se instalan más tarde, ya dentro del gabinete (lección 15.8).

## Revisión rápida
| Pieza | ¿Bien puesta? |
|---|---|
| RAM | Pestañas cerradas, módulo parejo, ranuras según el manual |
| SSD M.2 | Contactos adentro, plano, tornillo o seguro puesto |

?> En este momento algunos armadores hacen la «prueba de banco»: conectan fuente, procesador, RAM y monitor fuera del gabinete para verificar que la placa arranca. Si no tienes experiencia, puedes omitirla y probar al final.`,
      fig: "placa", figTxt: "Ranuras de RAM y ranura M.2 en la placa.",
      vida: "Si tu PC no da imagen y la placa tiene una luz de «DRAM» encendida, casi siempre basta con quitar y volver a insertar la RAM con firmeza hasta el clic.",
      ej: { enun: "La placa tiene las ranuras A1, A2, B1 y B2 y tienes dos módulos. ¿Dónde los pones?", pasos: ["El manual de la mayoría de las placas indica A2 y B2 para dos módulos.", "A2 es del canal A y B2 del canal B: un módulo por canal.", "Así se activa el doble canal."], res: "En A2 y B2 (segunda y cuarta ranura desde el procesador)." },
      act: "En el ensamblador virtual, completa los pasos de la RAM y el M.2 en orden. Busca en el manual de una placa el dibujo de las ranuras recomendadas para dos módulos.", sim: "S11", seg: "amarillo",
      err: ["Poner los dos módulos en ranuras del mismo canal.", "Dejar la RAM a medio insertar.", "Olvidar el tornillo del M.2 o el plástico de su almohadilla."],
      quiz: [
        { t: "om", p: "Con dos módulos en una placa de cuatro ranuras, ¿dónde suelen ir?", o: ["En la segunda y la cuarta (A2 y B2)", "En las dos primeras juntas", "En cualquiera", "En la ranura PCIe"], c: 0, e: "Así funcionan en doble canal." },
        { t: "om", p: "¿Qué confirma que la RAM quedó bien puesta?", o: ["El clic y las pestañas cerradas", "Que brille", "Que esté caliente", "Que se mueva"], c: 0, e: "Requiere firmeza." },
        { t: "om", p: "¿Cómo se inserta el SSD M.2?", o: ["Inclinado unos 30 grados y luego se baja y se fija", "Vertical sin tornillo", "Con pegamento", "De cualquier forma"], c: 0, e: "Con su tornillo o seguro." },
        { t: "vf", p: "Un módulo de RAM a medio insertar es una causa común de que no haya imagen.", c: true, e: "Revísalo primero." },
        { t: "om", p: "¿Qué hay que quitar de la almohadilla del disipador del M.2?", o: ["El plástico protector", "La etiqueta del SSD", "El tornillo", "Nada"], c: 0, e: "Para que transfiera el calor." }
      ],
      res: ["Instala RAM y M.2 con la placa fuera del gabinete.", "Pon dos módulos en las ranuras que indica el manual (A2 y B2).", "Presiona la RAM hasta el clic.", "Inserta el M.2 inclinado, bájalo y fíjalo.", "Quita el plástico de las almohadillas térmicas."]
    },
    {
      id: "15-6", t: "Paso 3: preparar el gabinete y la fuente", d: "Separadores, dirección de los ventiladores y fuente.", min: 35,
      preg: "Si atornillas la tarjeta madre directo al metal del gabinete, ¿qué podría pasar?",
      obj: ["Preparar el gabinete: separadores, panel trasero y ventiladores.", "Instalar la fuente en la orientación correcta."],
      txt: `Ahora preparamos el [[gabinete]]: la «casa» donde vivirá todo.

## 1. Abrir y revisar el gabinete
Quita los paneles laterales (normalmente con tornillos de mano en la parte trasera). Saca la caja de accesorios: tornillos, separadores y cinchos. Ubica dónde van la placa, la fuente, los discos y los ventiladores según el manual del gabinete.

## 2. Los separadores (standoffs)
La placa **no debe tocar** el metal del gabinete: se apoya sobre **separadores**, pequeños postes de latón con rosca. Si tocara el metal, sus soldaduras harían **cortocircuito**.
- Muchos gabinetes los traen ya puestos en la posición ATX.
- Comprueba que haya un separador **en cada agujero** de tu placa y **ninguno** donde la placa no tenga agujero (uno de sobra podría tocar un circuito).
- Para placas Micro-ATX o Mini-ITX, mueve los separadores a sus posiciones.

## 3. La placa del panel trasero
Si tu placa no la trae integrada, coloca la **placa metálica del panel trasero** (la que tiene los huecos de los puertos) en el hueco rectangular de atrás del gabinete, **desde adentro**, presionando las esquinas hasta que encaje. Revisa que esté al derecho comparándola con los puertos de la placa.

## 4. Los ventiladores
Muchos gabinetes traen ventiladores instalados. Si agregas más, recuerda (lección 9.6):
- **Frente:** meten aire (flecha hacia adentro).
- **Atrás y arriba:** sacan aire.
Las flechas del costado del ventilador indican la dirección del aire y del giro.

## 5. La fuente de poder
1. Colócala en su lugar (abajo o arriba atrás, según el gabinete).
2. **Orientación del ventilador de la fuente:**
   - Si el gabinete tiene **rejilla con filtro abajo**, el ventilador de la fuente va **hacia abajo** (toma aire fresco de fuera).
   - Si no hay rejilla abajo, va **hacia arriba**.
3. Atorníllala por atrás con los **4 tornillos** de la fuente.
4. Si es **modular**, conecta ahora los cables que necesitarás (24 pines, EPS, PCIe, SATA) y deja los demás guardados.
5. Pasa los cables hacia la parte trasera del gabinete por los agujeros de organización.

Recuerda: la fuente sigue **desenchufada** de la pared durante todo el armado, y su interruptor trasero en «O».

?> Leer el manual del gabinete ahorra mucho tiempo: indica por dónde conviene pasar cada cable.`,
      fig: "aire", figTxt: "Entrada de aire por el frente y salida por atrás y arriba.",
      vida: "Si una PC nueva se apaga o reinicia sin razón aparente, a veces es porque un separador de sobra está tocando la parte de atrás de la placa y provoca un cortocircuito.",
      ej: { enun: "Tu gabinete ATX trae los separadores en posición ATX y tu placa es Micro-ATX. ¿Qué haces?", pasos: ["Coloca la placa sobre los separadores sin atornillar para ver qué agujeros coinciden.", "Quita los separadores que quedan donde la placa no tiene agujero.", "Agrega los que falten en los agujeros de la placa.", "Comprueba que cada agujero tenga su separador."], res: "La placa queda apoyada solo en los separadores correctos." },
      act: "Avanza en el ensamblador virtual hasta instalar la fuente. Si tienes un gabinete a la mano (con permiso y desenchufado), identifica los separadores y la dirección de sus ventiladores.", sim: "S11", seg: "amarillo",
      err: ["Atornillar la placa sin separadores o con separadores de sobra.", "Poner la placa del panel trasero al revés.", "Instalar la fuente con el ventilador hacia abajo sin rejilla debajo."],
      quiz: [
        { t: "om", p: "¿Para qué sirven los separadores?", o: ["Para que la placa no toque el metal del gabinete", "Para decorar", "Para enfriar la RAM", "Para conectar la red"], c: 0, e: "Evitan cortocircuitos." },
        { t: "om", p: "¿Cuántos separadores debe haber?", o: ["Uno en cada agujero de la placa y ninguno de sobra", "Todos los que quepan", "Ninguno", "Solo uno"], c: 0, e: "Uno de sobra podría tocar un circuito." },
        { t: "om", p: "Si el gabinete tiene rejilla con filtro abajo, ¿hacia dónde va el ventilador de la fuente?", o: ["Hacia abajo", "Hacia arriba siempre", "Hacia el frente", "No importa"], c: 0, e: "Toma aire fresco de fuera." },
        { t: "vf", p: "La fuente debe permanecer desenchufada durante todo el armado.", c: true, e: "Y con el interruptor en «O»." },
        { t: "om", p: "¿Cómo se coloca la placa del panel trasero?", o: ["Desde adentro del gabinete, a presión", "Por fuera con pegamento", "No se coloca nunca", "Sobre la fuente"], c: 0, e: "Revisa que esté al derecho." }
      ],
      res: ["Revisa el gabinete y separa sus accesorios.", "La placa se apoya en separadores, uno por agujero.", "La placa del panel trasero se coloca desde adentro.", "Ventiladores del frente meten aire; los de atrás y arriba lo sacan.", "La fuente va con el ventilador hacia la rejilla y desenchufada."]
    },
    {
      id: "15-7", t: "Paso 4: montar la placa y conectar cables", d: "24 pines, EPS y panel frontal (el conector más temido).", min: 45,
      preg: "Después de montar la placa, quedan decenas de cables colgando. ¿Cómo saber cuál va dónde?",
      obj: ["Montar la tarjeta madre en el gabinete.", "Conectar los cables de energía de la placa.", "Conectar el panel frontal, los USB, el audio y los ventiladores."],
      txt: `## Montar la tarjeta madre
1. Toma la placa (ya con procesador, disipador, RAM y M.2) por los **bordes** y el disipador con cuidado.
2. Bájala inclinada para que los **puertos** entren en los huecos de la placa del panel trasero.
3. Apóyala sobre los separadores y comprueba que los agujeros coinciden.
4. Atornilla **sin apretar de más**, empezando por el tornillo central y siguiendo con los demás.

## Cables de energía
1. **24 pines (ATX):** del borde derecho de la placa. Empuja hasta que la pestaña haga clic.
2. **[[EPS]] de 8 pines (CPU):** arriba a la izquierda. Es mejor pasarlo por detrás de la placa **antes** de atornillarla si el gabinete deja poco espacio arriba. Algunas placas tienen un segundo EPS de 4 u 8 pines: conéctalo si tu fuente lo tiene.

## El panel frontal: el conector más temido
Los cables del botón de encendido, reinicio y luces van a un grupo de pines rotulado **F_PANEL** o **JFP1**. El esquema está impreso en la placa y en el manual:

| Cable | Polaridad |
|---|---|
| POWER SW (botón de encendido) | No importa |
| RESET SW (botón de reinicio) | No importa |
| POWER LED + y − | Sí importa |
| HDD LED + y − | Sí importa |

Consejos: usa la linterna, guíate por el texto impreso en cada cable (el + suele ser el de color) y, si tu placa incluye un **adaptador**, conecta primero los cables al adaptador y luego el adaptador a la placa.

## Los demás conectores internos
- **USB 3 frontal:** un conector grande de 19 pines con muesca.
- **USB-C frontal:** un conector pequeño específico.
- **Audio frontal (HD_AUDIO):** 9 pines con un pin faltante que indica la orientación.
- **Ventiladores del gabinete:** a los conectores SYS_FAN o CHA_FAN.
- **Luces RGB** (si tienes): a los conectores ARGB de 3 pines (5 V) o RGB de 4 pines (12 V). ¡No los confundas!

## Ordenar los cables
Pasa los cables por **detrás** de la bandeja de la placa y sujétalos con cinchos. Además de verse mejor, deja libre el paso del aire.

?> Si al terminar el botón de encendido no hace nada, el primer sospechoso es el cable POWER SW fuera de sus pines.`,
      fig: "placa", figTxt: "Conectores de energía, panel frontal y SATA en la placa.",
      vida: "Los cables del panel frontal son tan pequeños que hasta los técnicos con experiencia usan linterna y el manual. No te desesperes: es el paso más delicado y el más fácil de corregir.",
      ej: { enun: "Al encender, la PC funciona pero la luz de encendido del gabinete no prende. ¿Qué pasó?", pasos: ["La PC enciende, así que el POWER SW está bien.", "La luz no prende: el cable POWER LED quedó con la polaridad invertida o fuera de sus pines.", "Apaga, desenchufa, gira el conector del POWER LED y vuelve a probar."], res: "La luz enciende: solo estaba invertida la polaridad." },
      act: "En el simulador de la tarjeta madre, localiza el conector de 24 pines, el EPS y el panel frontal. Busca en el manual de una placa la página del panel frontal y estudia su esquema.", sim: "S9", seg: "amarillo",
      err: ["Olvidar el cable EPS.", "Apretar demasiado los tornillos de la placa.", "Conectar luces de 5 V en conectores de 12 V."],
      quiz: [
        { t: "om", p: "¿Dónde se conecta el EPS de 8 pines?", o: ["Arriba a la izquierda de la placa, para el procesador", "En la tarjeta gráfica", "En un disco", "En el panel frontal"], c: 0, e: "Pásalo antes si hay poco espacio arriba." },
        { t: "om", p: "¿Qué cable del panel frontal no tiene polaridad?", o: ["POWER SW", "POWER LED", "HDD LED", "Ninguno"], c: 0, e: "A los botones no les importa la orientación." },
        { t: "om", p: "¿Dónde suele rotularse el grupo de pines del panel frontal?", o: ["F_PANEL o JFP1", "SATA1", "CPU_FAN", "HDMI"], c: 0, e: "El esquema está impreso en la placa." },
        { t: "vf", p: "Pasar los cables por detrás de la placa mejora el flujo de aire.", c: true, e: "Y se ve más ordenado." },
        { t: "om", p: "Si el botón de encendido no hace nada, ¿qué revisas primero?", o: ["Que el cable POWER SW esté en sus pines", "La tarjeta gráfica", "El monitor", "El mouse"], c: 0, e: "Es la causa más común." }
      ],
      res: ["Monta la placa sobre los separadores sin apretar de más.", "Conecta el de 24 pines y el EPS del procesador.", "Conecta el panel frontal siguiendo el esquema; las luces tienen polaridad.", "Conecta USB frontales, audio y ventiladores.", "Ordena los cables por detrás."]
    },
    {
      id: "15-8", t: "Paso 5: tarjeta gráfica, discos y orden de cables", d: "Ranura x16, cables PCIe y flujo de aire.", min: 35,
      preg: "La tarjeta gráfica es la pieza más pesada y cara. ¿Cómo se instala sin dañar la ranura?",
      obj: ["Instalar la tarjeta gráfica y conectar su energía.", "Instalar discos SATA.", "Revisar el cableado antes del primer encendido."],
      txt: `## La tarjeta gráfica
1. Ubica la ranura [[PCI Express]] y **quita las tapas** de las ranuras traseras del gabinete que ocupará la tarjeta (2 o 3 según su grosor).
2. Ubica la ranura **PCIe x16** principal, la más cercana al procesador.
3. Abre el **seguro** del extremo de la ranura, si lo tiene.
4. Alinea la tarjeta con la ranura y los huecos traseros y **presiona** hacia abajo con firmeza y parejo hasta que el seguro haga clic.
5. **Atorníllala** al gabinete por atrás.
6. Conecta los **cables de energía PCIe** de la fuente (8 pines, 6 + 2 o el conector de 16 pines) hasta que hagan clic. El de 16 pines debe entrar **completamente**.
7. Si es muy pesada, usa el **soporte** que traen muchas tarjetas o gabinetes para que no se doble.

Recuerda: el monitor se conectará **a la tarjeta gráfica**, no a la placa.

## Discos SATA
Para un disco duro o SSD de 2,5 pulgadas:
1. Colócalo en su **bahía** o soporte (con tornillos o rieles sin herramientas).
2. Conecta el **cable de datos SATA** del disco a un puerto SATA de la placa.
3. Conecta el **cable de energía SATA** de la fuente.

## Revisión antes de cerrar
Repasa esta lista con calma:
- [ ] Procesador, disipador y ventilador a CPU_FAN.
- [ ] RAM insertada hasta el clic en las ranuras correctas.
- [ ] SSD M.2 atornillado.
- [ ] 24 pines y EPS conectados.
- [ ] Tarjeta gráfica asentada, atornillada y con sus cables de energía.
- [ ] Discos SATA con datos y energía.
- [ ] Panel frontal, USB frontales, audio y ventiladores.
- [ ] Ningún cable rozando los ventiladores.
- [ ] Ningún tornillo suelto dentro del gabinete.

## Ordenar los cables
- Agrupa los cables con **cinchos** detrás de la bandeja.
- Deja libre el paso del aire del frente hacia atrás.
- Que ningún cable toque las aspas de los ventiladores.

No cierres los paneles todavía: el primer encendido conviene hacerlo con el gabinete abierto para ver si giran los ventiladores.

?> Si la tarjeta gráfica no tiene conectores de energía, es de bajo consumo y se alimenta solo por la ranura (hasta 75 W). Si los tiene, **siempre** hay que conectarlos.`,
      fig: "armado", figTxt: "Orden recomendado del armado.",
      vida: "Muchas consultas de «mi PC nueva no da imagen» se resuelven al descubrir que el monitor estaba conectado a la placa o que faltaba un cable de energía de la tarjeta gráfica.",
      ej: { enun: "Tu tarjeta gráfica pide dos conectores de 8 pines y tu fuente tiene un cable con dos conectores 6 + 2 en cadena. ¿Cómo conectas?", pasos: ["Une cada 6 + 2 para formar dos conectores de 8 pines.", "Si la fuente tiene dos cables PCIe separados, el fabricante suele recomendar usar dos cables distintos para tarjetas potentes.", "Conecta ambos hasta el clic."], res: "La tarjeta recibe sus dos conectores de 8 pines." },
      act: "Completa el ensamblador virtual hasta el final. Después escribe en una hoja la lista de revisión de esta lección y tenla a la mano para tu armado real.", sim: "S11", seg: "amarillo",
      err: ["Olvidar los cables de energía de la tarjeta gráfica.", "No atornillar la tarjeta al gabinete.", "Cerrar el gabinete antes del primer encendido."],
      quiz: [
        { t: "om", p: "¿En qué ranura va la tarjeta gráfica?", o: ["La PCIe x16 principal", "Una ranura de RAM", "Un puerto SATA", "La ranura M.2"], c: 0, e: "La más cercana al procesador." },
        { t: "om", p: "¿Qué cables necesita un disco SATA?", o: ["Datos SATA a la placa y energía SATA de la fuente", "Solo HDMI", "Solo USB", "Ninguno"], c: 0, e: "Dos cables distintos." },
        { t: "vf", p: "Si la tarjeta gráfica tiene conectores de energía, siempre hay que conectarlos.", c: true, e: "Sin ellos no funciona o falla." },
        { t: "om", p: "¿Para qué sirve el soporte de la tarjeta gráfica?", o: ["Evitar que una tarjeta pesada se doble", "Enfriar la fuente", "Conectar el monitor", "Encender las luces"], c: 0, e: "Las tarjetas grandes pesan mucho." },
        { t: "om", p: "¿Por qué no cerrar el gabinete antes del primer encendido?", o: ["Para ver si giran los ventiladores y corregir fácilmente", "Para que entre polvo", "Porque no tiene tapa", "No importa"], c: 0, e: "Facilita revisar." }
      ],
      res: ["La tarjeta gráfica va en la PCIe x16, atornillada y con sus cables de energía.", "Los discos SATA necesitan cable de datos y de energía.", "Revisa todo con una lista antes de encender.", "Ordena los cables lejos de los ventiladores.", "Haz el primer encendido con el gabinete abierto."]
    },
    {
      id: "15-9", t: "Primer encendido", d: "POST, entrar a la UEFI, activar XMP/EXPO y revisar temperaturas.", min: 35,
      preg: "Llegó el momento: conectas y presionas el botón. ¿Qué debes revisar en los primeros minutos?",
      obj: ["Realizar el primer encendido con seguridad.", "Revisar en la UEFI que todo se detecta.", "Activar XMP/EXPO y revisar temperaturas."],
      txt: `## Antes de encender
1. Conecta el **monitor a la tarjeta gráfica** (o a la placa si usas gráficos integrados).
2. Conecta teclado y mouse por USB.
3. Conecta el cable de la fuente a la pared (de preferencia a un regulador o no-break) y pon su interruptor en **«I»**.

## El primer encendido
Presiona el botón y observa:
- ¿Giran los **ventiladores** del procesador, del gabinete y de la tarjeta gráfica?
- ¿Se encienden luces de la placa? Algunas placas muestran **LED de diagnóstico** (CPU, DRAM, VGA, BOOT) que se encienden un momento y se apagan.
- La **primera vez puede tardar** de 30 segundos a varios minutos en dar imagen: la placa está «entrenando» la memoria, sobre todo con DDR5. Ten paciencia antes de pensar que falló.

Si algo huele a quemado o ves chispas, **apaga de inmediato** con el interruptor de la fuente y desenchufa.

## Si no hay imagen
Revisa en este orden (más detalle en la lección 16.6):
1. Monitor encendido y conectado a la salida correcta.
2. Luz de diagnóstico encendida: DRAM → RAM; VGA → tarjeta gráfica; CPU → procesador o EPS; BOOT → disco.
3. RAM insertada hasta el clic; prueba con un solo módulo.
4. Cables de energía de la placa y de la gráfica.

## En la UEFI
Al ver imagen, entra a la [[UEFI]] (Supr o F2) y revisa:
- Que detecte el **procesador** correcto.
- Que detecte **toda la RAM** (por ejemplo, 32 GB).
- Que aparezcan los **discos** (el SSD M.2 y los SATA).
- La **temperatura del procesador**: en reposo, normalmente entre 30 y 50 °C.
- Que el ventilador de la CPU tenga velocidad (RPM).

## Activar XMP o EXPO
Busca la opción **[[XMP]]** (Intel) o **EXPO** (AMD) y actívala para que la RAM funcione a la velocidad anunciada (lección 5.6). Guarda y reinicia. Si la PC no arranca después, la placa suele volver sola a la configuración segura; si no, borra la CMOS (lección 7.7).

## Otros ajustes útiles
- Revisa el **orden de arranque** si vas a instalar desde USB.
- Si la placa necesita una **actualización de UEFI** para tu procesador o para mejorar la estabilidad, este es buen momento (con energía estable).

?> Cuando todo funciona, cierra el gabinete y celebra: ¡armaste una computadora!`,
      fig: "arranque", figTxt: "Del botón al POST y a la UEFI.",
      vida: "Con memoria DDR5, la primera vez que enciendes una PC nueva puede tardar uno o dos minutos con la pantalla negra mientras la placa ajusta la memoria. Mucha gente apaga creyendo que falló y vuelve a empezar el proceso.",
      ej: { enun: "La PC enciende, los ventiladores giran y la luz DRAM de la placa se queda encendida, sin imagen. ¿Qué haces?", pasos: ["Espera un par de minutos: puede estar entrenando la memoria.", "Si sigue igual, apaga y desenchufa.", "Saca los módulos de RAM y vuelve a insertarlos con firmeza en las ranuras A2 y B2.", "Si persiste, prueba con un solo módulo en la ranura que indica el manual."], res: "Normalmente el problema era un módulo mal asentado." },
      act: "Busca en el manual de una placa qué significa cada LED de diagnóstico y en qué menú de la UEFI está la opción XMP o EXPO.",
      err: ["Apagar a los pocos segundos porque no hay imagen en el primer arranque.", "Olvidar activar XMP/EXPO.", "Conectar el monitor a la salida equivocada."],
      quiz: [
        { t: "om", p: "¿Por qué el primer encendido puede tardar en dar imagen?", o: ["La placa está entrenando la memoria", "Porque está rota siempre", "Por el monitor", "Por internet"], c: 0, e: "Sobre todo con DDR5." },
        { t: "om", p: "La luz «VGA» de diagnóstico queda encendida. ¿Qué revisas?", o: ["La tarjeta gráfica y sus cables de energía", "El teclado", "La RAM", "El disco"], c: 0, e: "VGA = video." },
        { t: "om", p: "¿Qué se activa en la UEFI para que la RAM vaya a su velocidad anunciada?", o: ["XMP o EXPO", "El arranque seguro", "El wifi", "El modo avión"], c: 0, e: "Lección 5.6." },
        { t: "vf", p: "En la UEFI conviene comprobar que se detecta toda la RAM y todos los discos.", c: true, e: "Así confirmas que todo está bien conectado." },
        { t: "om", p: "Si huele a quemado al encender, ¿qué haces?", o: ["Apagar de inmediato y desenchufar", "Esperar a ver qué pasa", "Abrir la fuente", "Echarle agua"], c: 0, e: "Y revisar con calma." }
      ],
      res: ["Conecta el monitor a la salida correcta antes de encender.", "Observa ventiladores y luces de diagnóstico; ten paciencia la primera vez.", "Sin imagen: revisa monitor, luces de diagnóstico, RAM y cables.", "En la UEFI comprueba procesador, RAM, discos y temperatura.", "Activa XMP o EXPO y revisa el orden de arranque."]
    },
    {
      id: "15-10", t: "Sistema, controladores y pruebas", d: "Instalar, actualizar y probar la estabilidad.", min: 40,
      preg: "La PC ya enciende. ¿Cómo sabes que está realmente lista y estable para usarla todos los días?",
      obj: ["Instalar el sistema operativo y los controladores.", "Probar la estabilidad y las temperaturas.", "Configurar respaldos y seguridad desde el inicio."],
      txt: `## 1. Instalar el sistema operativo
Sigue la lección 11.10: crea una USB de arranque desde el sitio oficial, arranca desde ella y elige como destino tu **SSD**. Si tienes varios discos, desconecta temporalmente los demás o fíjate bien en cuál instalas.

## 2. Actualizaciones y controladores
1. Conéctate a internet (si la red no funciona, instala primero el controlador de red descargado desde otra computadora).
2. Ejecuta **todas las actualizaciones** del sistema.
3. Instala los [[controlador|controladores]] desde las páginas oficiales:
   - **Chipset** de la placa.
   - **Tarjeta gráfica**.
   - Red, wifi, bluetooth y audio, si el sistema no los instaló.

## 3. Revisar que todo funciona
| Qué | Dónde comprobarlo |
|---|---|
| Procesador, núcleos y velocidad | Administrador de tareas → Rendimiento |
| RAM completa y su velocidad (XMP activo) | Administrador de tareas → Memoria |
| Tarjeta gráfica | Administrador de tareas → GPU |
| Discos | Explorador de archivos y Administración de discos |
| Puertos USB, audio, red | Probar cada uno |
| Monitor a su frecuencia máxima | Configuración de pantalla avanzada |

## 4. Pruebas de estabilidad y temperatura
Una PC puede funcionar bien al navegar y fallar con carga pesada. Para comprobarlo:
1. Abre un programa de **monitoreo** de temperaturas.
2. Usa una **prueba de esfuerzo** del procesador y otra de la tarjeta gráfica (programas o juegos exigentes) durante **15 a 30 minutos**.
3. Vigila:
   - Procesador por debajo de unos 85–90 °C.
   - Tarjeta gráfica por debajo de unos 80–85 °C.
   - Que no haya reinicios, congelamientos ni errores.
4. Prueba la memoria con la herramienta de diagnóstico de memoria del sistema.

Si hay temperaturas altas: revisa la pasta, el disipador y el flujo de aire. Si hay errores o reinicios: revisa la RAM (desactiva XMP para probar), la fuente y los controladores.

## 5. Dejarla lista
- Activa el **antivirus** y el firewall.
- Configura tu **respaldo** 3-2-1 desde el primer día (lección 14.7).
- Instala tus programas desde fuentes oficiales.
- Guarda las cajas y facturas por la **garantía**.
- Anota las piezas y la fecha en una **bitácora** (te servirá para el mantenimiento, módulo 16).

?> Armar tu propia PC es un gran logro: ahora sabes exactamente qué tiene por dentro y podrás mejorarla y repararla tú mismo.`,
      fig: "arranque", figTxt: "Del primer arranque al sistema listo y estable.",
      vida: "Las fallas de RAM a veces solo aparecen con carga pesada: un juego que se cierra solo o un error aleatorio. Probar la estabilidad desde el principio evita culpar a los programas de un problema de hardware.",
      ej: { enun: "En la prueba de esfuerzo, el procesador llega a 98 °C en 3 minutos. ¿Qué revisas?", pasos: ["Que el ventilador del disipador gire y esté conectado a CPU_FAN.", "Que hayas quitado el plástico de la base del disipador.", "Que el disipador esté bien apretado y con pasta correcta.", "Que el gabinete tenga entrada y salida de aire."], res: "Corregido el enfriamiento, la temperatura baja a valores normales." },
      act: "Si tienes una PC, revisa en el Administrador de tareas que procesador, RAM, GPU y discos sean los esperados. Comprueba que el monitor esté a su frecuencia máxima.",
      err: ["Instalar el sistema en el disco equivocado.", "No instalar los controladores del chipset y de la gráfica.", "Usar la PC sin probar su estabilidad ni configurar respaldos."],
      quiz: [
        { t: "om", p: "¿Qué controladores conviene instalar desde la página oficial?", o: ["Chipset y tarjeta gráfica", "El del monitor de otra marca", "Ninguno", "Los de un programa desconocido"], c: 0, e: "Y red o audio si faltan." },
        { t: "om", p: "¿Para qué sirve una prueba de esfuerzo?", o: ["Comprobar estabilidad y temperaturas con carga pesada", "Borrar el disco", "Instalar Windows", "Medir internet"], c: 0, e: "Durante 15 a 30 minutos." },
        { t: "om", p: "¿Dónde compruebas que la RAM completa funciona a su velocidad?", o: ["Administrador de tareas → Memoria", "En el monitor", "En el mouse", "En el router"], c: 0, e: "Ahí se ve si XMP está activo." },
        { t: "vf", p: "Conviene configurar los respaldos desde el primer día.", c: true, e: "Regla 3-2-1." },
        { t: "om", p: "Si la PC se reinicia en la prueba de esfuerzo, ¿qué revisas?", o: ["RAM, fuente, temperaturas y controladores", "El color del gabinete", "El fondo de pantalla", "Las bocinas"], c: 0, e: "Desactivar XMP ayuda a probar la RAM." }
      ],
      res: ["Instala el sistema en el SSD desde una USB oficial.", "Actualiza e instala los controladores del chipset y la gráfica.", "Comprueba que todo se detecta y funciona.", "Haz pruebas de esfuerzo vigilando temperaturas y errores.", "Activa la seguridad, los respaldos y guarda la garantía."]
    }
  ]
});
