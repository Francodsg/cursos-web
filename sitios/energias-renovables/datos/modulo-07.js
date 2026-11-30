// M7. Energía hidroeléctrica
registrarModulo({
  id: "m7", n: 7, nivel: 3, titulo: "Energía hidroeléctrica", quizMin: 25, quizN: 15, minEsperado: 310,
  objetivo: "Explicar cómo funciona una central hidroeléctrica y sus tipos, calcular su potencia con P = ρ·g·Q·H·η y evaluar sus impactos y su papel en México.",
  clave: "hidroelectrica presa embalse turbina pelton francis kaplan caudal salto bombeo grijalva chicoasen minihidraulica",
  actividades: ["Construir una [rueda hidráulica](#/experimento/e-rueda) y medir sus vueltas con distintas alturas.", "Hacer la [turbina de agua con LED](#/experimento/e-turbina).", "Calcular con [C13](#/calculadora/C13) la potencia de una presa de 100 m con 50 m³/s."],
  ejemplos: ["Una central con 50 m³/s y 100 m de salto, con 88 % de eficiencia, tiene unos 43 MW.", "Una microhidráulica de 20 L/s y 30 m de salto da unos 4,4 kW, suficiente para varias casas."],
  sims: ["S9"], calcs: ["C13"], gen: ["hidro", "factorPlanta"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con cálculos de potencia hidráulica y una pregunta para señalar las partes de una central. Se aprueba con el 70 %.",
  extra: [
    { t: "diag", p: "Toca la **tubería forzada** de la central.", dia: "hidro", c: "tuberia", cTexto: "la parte 3, la tubería forzada", e: "Lleva el agua a presión desde el embalse hasta la turbina.", lec: "7-2" },
    { t: "diag", p: "Toca la **turbina**.", dia: "hidro", c: "turbina", cTexto: "la parte 4, la turbina", e: "Está abajo, donde el agua llega con más presión.", lec: "7-2" },
    { t: "om", p: "Para un salto de 600 m con poco caudal conviene una turbina…", o: ["Pelton", "Kaplan", "Eólica", "Francis de baja altura"], c: 0, e: "La Pelton es para grandes alturas.", lec: "7-4" }
  ],
  lecciones: [
    {
      id: "7-1", t: "El ciclo del agua como batería natural", d: "Energía potencial gravitatoria.", min: 25,
      preg: "La lluvia que cae en la sierra de Chiapas llega al mar por los ríos. ¿De dónde sacó el agua la energía para subir a la sierra?",
      obj: ["Explicar cómo el ciclo del agua lleva la energía del Sol a los ríos.", "Calcular la energía potencial del agua almacenada a cierta altura."],
      txt: `## El Sol sube el agua
El **ciclo del agua** es una máquina impulsada por el Sol:
1. El Sol calienta los océanos, lagos y suelos, y el agua se **evapora**.
2. El vapor sube, se enfría y se **condensa** en nubes.
3. El viento mueve las nubes hacia los continentes y las montañas.
4. El agua cae como **lluvia** o nieve, muchas veces en zonas altas.
5. Por gravedad, el agua **baja** por arroyos y ríos hasta el mar, y el ciclo vuelve a empezar.

En la pregunta inicial: fue el **Sol** quien, al evaporar el agua del mar, le dio la energía para «subir» a la sierra.

## La energía potencial
Un objeto en lo alto guarda **energía potencial gravitatoria**: la puede liberar al caer. Para el agua:
> **E = m × g × h**

- **m:** masa del agua en kg (1 litro de agua ≈ 1 kg; 1 m³ = 1 000 kg).
- **g:** aceleración de la gravedad ≈ **9,81 m/s²**.
- **h:** altura de caída en metros.
- E sale en **julios** (1 kWh = 3 600 000 J).

Por ejemplo, 1 m³ de agua (1 000 kg) a 100 m de altura guarda 1 000 × 9,81 × 100 = 981 000 J ≈ **0,27 kWh**. Parece poco, pero una presa grande mueve cientos de metros cúbicos **cada segundo**.

## Un embalse es una batería
Una presa detiene el río y forma un **embalse**: un enorme depósito de agua a cierta altura. El agua guardada es **energía almacenada** que se puede soltar cuando se necesita electricidad, como una batería gigante que se recarga con la lluvia. Esa es una gran ventaja de la hidroeléctrica: se puede **controlar** (encender en minutos para cubrir los picos de demanda).

## Energía cinética
El agua que corre por un río también tiene **energía cinética** (de movimiento): E = ½ × m × v². Las centrales «de pasada» y las turbinas en ríos aprovechan sobre todo el caudal, con poca altura.

## Lo que depende de la lluvia
Como el «combustible» es la lluvia, la producción cambia de un año a otro. En **años de sequía**, los embalses bajan y las hidroeléctricas producen mucho menos; en años lluviosos, más. Además, el agua del embalse se usa también para riego, agua potable y control de inundaciones, así que hay que repartirla.`,
      idea: "El Sol evapora el agua y la lluvia la deja en lo alto; al bajar, su energía potencial (E = m·g·h) mueve turbinas. Un embalse es como una batería natural que se recarga con la lluvia.",
      mx: "Chiapas y Tabasco reciben algunas de las lluvias más abundantes de México; por eso el río Grijalva tiene las mayores hidroeléctricas del país. En años de sequía, como en 2023–2024 en el norte y centro, la generación hidroeléctrica baja mucho.",
      form: [["E = m × g × h", "Energía potencial (J), con g ≈ 9,81 m/s²."], ["1 kWh = 3 600 000 J", "Conversión de julios a kWh."]],
      ej: { enun: "¿Cuánta energía potencial tienen 10 000 m³ de agua a 50 m de altura?", pasos: ["Masa: 10 000 m³ × 1 000 kg/m³ = 10 000 000 kg.", "E = 10 000 000 × 9,81 × 50 = 4 905 000 000 J.", "En kWh: 4 905 000 000 ÷ 3 600 000 ≈ 1 362 kWh."], res: "Unos 1 362 kWh, sin contar pérdidas: lo que consume una casa en casi medio año." },
      vida: "Dibuja el ciclo del agua y marca en qué parte entra la energía del Sol y en qué parte la aprovecha una hidroeléctrica.",
      err: ["Pensar que la energía hidroeléctrica no viene del Sol.", "Creer que un embalse produce lo mismo todos los años.", "Confundir caudal (volumen por segundo) con altura."],
      ejer: [["¿Qué impulsa el ciclo del agua?", "El calor del Sol."], ["¿Cuánta masa tiene 1 m³ de agua?", "Unos 1 000 kg."], ["¿Por qué un embalse es como una batería?", "Porque guarda energía potencial que se puede liberar cuando se necesita."]],
      quiz: [
        { t: "om", p: "¿Qué da al agua la energía para subir a las montañas?", o: ["El Sol, al evaporarla", "La Luna", "Los volcanes", "Las bombas de CFE"], c: 0, e: "Luego cae como lluvia en zonas altas." },
        { t: "num", p: "¿Cuántos julios de energía potencial tienen 1 000 kg de agua a 10 m? (g = 9,81)", r: 98100, u: "J", e: "1 000 × 9,81 × 10 = 98 100 J." },
        { t: "vf", p: "En años de sequía, las hidroeléctricas producen menos.", c: true, e: "Su combustible es la lluvia." },
        { t: "om", p: "La energía del agua que corre por un río es sobre todo…", o: ["Cinética", "Química", "Nuclear", "Eléctrica"], c: 0, e: "De movimiento." },
        { t: "om", p: "Una gran ventaja de la hidroeléctrica con embalse es que…", o: ["Se puede encender cuando se necesita", "No necesita agua", "Funciona sin turbina", "No tiene impacto"], c: 0, e: "Es una fuente firme y controlable." }
      ],
      res: ["El Sol impulsa el ciclo del agua.", "El agua en lo alto guarda energía potencial: E = m·g·h.", "Un embalse es una batería natural que se recarga con la lluvia.", "La hidroeléctrica con embalse se puede controlar.", "La producción depende de la lluvia de cada año."]
    },
    {
      id: "7-2", t: "Cómo funciona una central hidroeléctrica", d: "Embalse → tubería forzada → turbina → generador.", min: 40, e: true,
      preg: "Dentro de una presa no se quema nada. ¿Cómo se convierte el agua en electricidad?",
      obj: ["Describir las partes de una central hidroeléctrica de embalse.", "Explicar el recorrido de la energía desde el embalse hasta la red."],
      txt: `## Las partes
1. **Embalse:** el lago artificial que se forma detrás de la presa.
2. **Presa (cortina):** el muro que detiene el río y eleva el nivel del agua. Puede ser de concreto (de gravedad o en arco) o de tierra y roca (enrocamiento).
3. **Obra de toma:** la entrada del agua, con **rejillas** que detienen troncos y basura, y **compuertas** para abrir o cerrar el paso.
4. **Tubería forzada (o túnel de presión):** un tubo grande que baja el agua desde la toma hasta la casa de máquinas, ganando presión.
5. **Casa de máquinas:** donde están las turbinas y los generadores, a veces dentro de la montaña.
6. **Turbina:** la rueda con álabes que gira con el agua a presión.
7. **Generador:** unido a la turbina por un eje vertical; produce la electricidad.
8. **Transformadores y subestación:** suben el voltaje para la red de transmisión.
9. **Canal de desfogue:** por donde el agua regresa al río.
10. **Vertedor:** un canal de seguridad para dejar salir el agua cuando el embalse está muy lleno.

## El recorrido de la energía
| Etapa | Forma de energía |
|---|---|
| Agua en el embalse | Potencial (por la altura) |
| Agua en la tubería forzada | Presión y movimiento |
| Turbina | Mecánica (giro) |
| Generador | Eléctrica |
| Transformador | Eléctrica a alto voltaje |

## La regulación
Abriendo o cerrando el **distribuidor** (unas paletas móviles alrededor de la turbina) se controla cuánta agua pasa y, por tanto, cuánta potencia se genera. Una hidroeléctrica puede pasar de cero a plena potencia en **pocos minutos**, más rápido que casi cualquier otra central. Por eso se usa para cubrir los **picos** de demanda, para responder a la variabilidad de la solar y la eólica y para **arrancar la red** después de un apagón general.

## Eficiencia
Las turbinas hidráulicas grandes son de las máquinas más eficientes que existen: convierten **85 a 93 %** de la energía del agua en energía mecánica. La central completa, con generador y transformadores, ronda **80 a 90 %**.

## Usos múltiples
El embalse también sirve para **riego**, **agua potable**, **control de inundaciones**, pesca y turismo. A veces esos usos compiten: en temporada de sequía puede ser más importante guardar agua para la población que generar.

## Respuesta a la pregunta
El agua del embalse baja por la tubería forzada, gira la turbina, la turbina mueve el generador y el generador produce electricidad. No se quema nada.`,
      idea: "En una central hidroeléctrica, el agua del embalse baja por la tubería forzada, mueve una turbina unida a un generador y regresa al río. Es muy eficiente (85–93 % en la turbina) y puede subir su potencia en minutos.",
      mx: "Muchas centrales de CFE en el Grijalva tienen la casa de máquinas excavada dentro de la montaña. Durante el apagón general de diciembre de 2023 en la península de Yucatán y otros eventos, las hidroeléctricas son clave para restablecer la red.",
      sim: "S9",
      vida: "En la simulación [S9](#/simulacion/S9) duplica primero el caudal y luego la altura. Anota la potencia en cada caso y la turbina recomendada.",
      err: ["Pensar que en una presa se quema algo.", "Confundir el vertedor con la tubería forzada.", "Creer que una hidroeléctrica tarda horas en arrancar."],
      ejer: [["¿Para qué sirven las rejillas de la toma?", "Para detener troncos y basura antes de la tubería."], ["¿Qué parte controla cuánta agua llega a la turbina?", "El distribuidor y las compuertas."], ["¿Para qué sirve el vertedor?", "Para dejar salir el exceso de agua y proteger la presa."]],
      quiz: [
        { t: "ord", p: "Ordena el recorrido del agua en una central hidroeléctrica.", o: ["Embalse", "Obra de toma", "Tubería forzada", "Turbina", "Canal de desfogue al río"], e: "Embalse → toma → tubería → turbina → desfogue." },
        { t: "om", p: "La turbina hidráulica está unida a…", o: ["Un generador", "Un panel solar", "Una batería", "Una caldera"], c: 0, e: "Por un eje, normalmente vertical." },
        { t: "vf", p: "Una hidroeléctrica puede subir su potencia en pocos minutos.", c: true, e: "Por eso cubre los picos de demanda." },
        { t: "om", p: "La eficiencia de una turbina hidráulica grande es de…", o: ["85 – 93 %", "20 %", "5 %", "50 %"], c: 0, e: "De las máquinas más eficientes." },
        { t: "om", p: "Además de electricidad, un embalse puede servir para…", o: ["Riego, agua potable y control de inundaciones", "Producir petróleo", "Fabricar paneles", "Nada más"], c: 0, e: "Tiene usos múltiples." }
      ],
      res: ["Embalse, presa, toma, tubería forzada, turbina, generador y desfogue.", "El agua pasa de energía potencial a mecánica y a eléctrica.", "El distribuidor regula cuánta agua y potencia hay.", "Arranca en minutos y ayuda a equilibrar la red.", "El embalse tiene usos múltiples."]
    },
    {
      id: "7-3", t: "Presas y tipos de centrales", d: "De embalse, de pasada, de bombeo.", min: 40, e: true,
      preg: "¿Toda hidroeléctrica necesita una gran presa que inunde un valle?",
      obj: ["Distinguir las centrales de embalse, de pasada y de bombeo.", "Describir los tipos de presas y sus usos."],
      txt: `## 1. Centrales de embalse
Tienen una **gran presa** que forma un lago. Guardan agua de la temporada de lluvias para usarla en la seca y pueden generar cuando se necesita.
- ✅ Energía controlable; regulan el río y reducen inundaciones.
- ❌ Inundan grandes áreas, desplazan comunidades y cambian el río (lección 7.8).
Ejemplos en México: Chicoasén, Malpaso, La Angostura, Aguamilpa, El Cajón.

## 2. Centrales de pasada (filo de agua)
Desvían una parte del río por un canal o tubería sin formar un gran embalse (a lo más una pequeña represa). Generan según el caudal del río en cada momento.
- ✅ Menor impacto: no inundan grandes valles.
- ❌ No guardan agua: en temporada seca producen poco.
Son comunes en ríos de montaña y en minihidráulicas.

## 3. Centrales de bombeo (reversibles)
Tienen **dos embalses** a distinta altura. Cuando sobra electricidad (por ejemplo, al mediodía con mucha solar o de noche con poca demanda), usan **bombas** para subir agua al embalse superior. Cuando hace falta electricidad, la dejan caer por **turbinas**. Muchas usan la misma máquina como bomba y como turbina.
- Son el **mayor sistema de almacenamiento de energía del mundo**: más de 90 % de la energía almacenada en redes está en centrales de bombeo.
- Eficiencia del ciclo completo: **70 a 80 %**.
- Son ideales para acompañar a la solar y la eólica (lección 9.10).

## Tipos de presas
| Tipo | Cómo resiste el agua | Dónde conviene |
|---|---|---|
| De **gravedad** (concreto) | Con su propio peso | Valles anchos con roca firme |
| De **arco** (concreto) | Transmite la fuerza a las paredes del cañón | Cañones estrechos de roca dura |
| De **enrocamiento o tierra** | Con un gran volumen de roca o tierra y un núcleo o cara impermeable | Donde hay mucho material cerca; muy comunes en México |
| De **contrafuertes** | Con muros de apoyo | Casos especiales |

## La seguridad de las presas
Las presas se vigilan con instrumentos (filtraciones, deformaciones, niveles) y tienen **vertedores** para dejar salir avenidas extraordinarias. La falla de una presa puede ser catastrófica, por eso la Comisión Nacional del Agua (CONAGUA) y CFE las supervisan.

## Respuesta a la pregunta
No: las centrales de **pasada** aprovechan el río sin gran embalse. Pero solo las de embalse y de bombeo pueden guardar energía para usarla cuando se necesite.`,
      idea: "Hay centrales de embalse (con gran presa, controlables), de pasada (sin gran embalse, dependen del caudal) y de bombeo (dos embalses, almacenan energía con 70–80 % de eficiencia). Las presas pueden ser de gravedad, de arco o de enrocamiento.",
      mx: "México tiene pocas centrales de bombeo; SENER y CFE han estudiado varios sitios para construirlas como almacenamiento para la solar y la eólica. Verifica el avance de estos proyectos en el PRODESEN.",
      vida: "Busca en un mapa la presa más cercana a tu ciudad. Investiga si genera electricidad, de qué tipo es la presa y para qué más se usa su agua.",
      err: ["Pensar que todas las hidroeléctricas necesitan un gran embalse.", "Creer que una central de bombeo produce energía «gratis»: gasta más de la que devuelve, pero mueve energía en el tiempo.", "Confundir una presa solo para riego con una hidroeléctrica."],
      ejer: [["¿Qué diferencia hay entre una central de embalse y una de pasada?", "La de embalse guarda agua en un lago; la de pasada usa el caudal del río al momento."], ["¿Cómo almacena energía una central de bombeo?", "Bombea agua al embalse superior cuando sobra electricidad y la turbina cuando hace falta."], ["¿Qué tipo de presa conviene en un cañón estrecho de roca dura?", "Una presa de arco."]],
      quiz: [
        { t: "om", p: "¿Qué central guarda energía subiendo agua a un embalse superior?", o: ["De bombeo", "De pasada", "Geotérmica", "Solar"], c: 0, e: "Es el mayor almacenamiento de energía del mundo." },
        { t: "om", p: "Una central de pasada…", o: ["Genera según el caudal del río", "Siempre tiene un gran embalse", "Usa vapor", "Funciona sin agua"], c: 0, e: "No guarda agua." },
        { t: "vf", p: "Una presa de arco transmite la fuerza del agua a las paredes del cañón.", c: true, e: "Por eso necesita roca muy firme." },
        { t: "om", p: "La eficiencia del ciclo completo de una central de bombeo es de…", o: ["70 – 80 %", "100 %", "10 %", "200 %"], c: 0, e: "Se pierde algo al bombear y al turbinar." },
        { t: "om", p: "El vertedor de una presa sirve para…", o: ["Dejar salir avenidas extraordinarias de agua", "Producir más electricidad", "Guardar peces", "Bombear agua"], c: 0, e: "Es un elemento de seguridad." }
      ],
      res: ["Embalse: gran presa, controlable, mayor impacto.", "Pasada: sin gran embalse, depende del caudal.", "Bombeo: dos embalses, almacena energía al 70–80 %.", "Presas de gravedad, de arco y de enrocamiento.", "La seguridad de las presas se vigila con instrumentos y vertedores."]
    },
    {
      id: "7-4", t: "Turbinas Pelton, Francis y Kaplan", d: "Cuál se usa según altura y caudal.", min: 40,
      preg: "En una central de montaña el agua cae 800 m y en otra de llanura apenas 15 m. ¿Usan la misma turbina?",
      obj: ["Describir las turbinas Pelton, Francis y Kaplan.", "Elegir el tipo de turbina según la altura del salto y el caudal."],
      txt: `Cada central tiene condiciones distintas de **altura del salto** (H) y **caudal** (Q). Por eso existen varios tipos de turbinas.

## Turbina Pelton: grandes alturas, poco caudal
Inventada por [Lester Pelton](#/personajes/pelton) hacia 1880. Es una rueda con **cucharas dobles** en su borde. El agua llega por la tubería forzada y sale por una o varias **toberas** como un chorro a altísima velocidad que golpea las cucharas. Cada cuchara está partida en dos para que el agua salga hacia los lados y no frene a la siguiente.
- Para saltos de **más de unos 250 m** (hasta más de 1 000 m) y caudales relativamente pequeños.
- Es una turbina **de acción**: funciona con la velocidad del chorro, al aire.

## Turbina Francis: alturas y caudales medios
Perfeccionada por [James Francis](#/personajes/francis) en 1849. El agua entra por una **espiral** (caracol) que la reparte alrededor de un rodete con álabes curvos; el agua entra por el borde y sale por el centro, hacia abajo.
- Para saltos de unos **20 a 600 m**.
- Es la **más usada** en las grandes presas del mundo, incluidas casi todas las de México.
- Es una turbina **de reacción**: funciona sumergida y aprovecha la presión.
- Puede funcionar también como **bomba** en centrales de bombeo.

## Turbina Kaplan: poca altura, mucho caudal
Inventada por Viktor Kaplan en 1913. Parece una **hélice de barco** con aspas que pueden **girar** para ajustarse al caudal y mantener buena eficiencia.
- Para saltos pequeños, de unos **2 a 40 m**, y caudales muy grandes.
- Común en ríos de llanura y centrales de pasada.
- Variantes: **bulbo** (con el generador sumergido dentro de una cápsula) y **hélice fija**.

## Tabla de elección
| Salto (H) | Caudal (Q) | Turbina |
|---|---|---|
| Alto (> 250 m) | Pequeño | Pelton |
| Medio (20 – 600 m) | Medio | Francis |
| Bajo (< 40 m) | Grande | Kaplan |

Hay zonas donde dos tipos podrían servir; el ingeniero elige la de mejor eficiencia y costo.

## Para microhidráulicas
En pequeñas centrales también se usan turbinas **Turgo**, de **flujo cruzado (Banki o Michell-Banki)**, fáciles de fabricar en talleres locales, e incluso **bombas usadas al revés**.

## Respuesta a la pregunta
No: con 800 m se usaría una **Pelton**, y con 15 m, una **Kaplan**.`,
      idea: "Pelton para grandes alturas y poco caudal (chorro sobre cucharas); Francis para alturas y caudales medios (la más común); Kaplan para poca altura y mucho caudal (hélice con aspas ajustables).",
      mx: "Las grandes hidroeléctricas de CFE en el Grijalva y en el río Santiago usan turbinas Francis. En microhidráulicas comunitarias de la sierra se usan turbinas Pelton o de flujo cruzado, que pueden fabricarse y repararse localmente.",
      sim: "S9",
      vida: "En la simulación [S9](#/simulacion/S9) prueba con 300 m y 20 m³/s, con 100 m y 100 m³/s y con 10 m y 300 m³/s. Anota qué turbina recomienda en cada caso y explica por qué.",
      err: ["Pensar que una turbina sirve igual para cualquier salto.", "Confundir la turbina Kaplan con un aerogenerador por su forma de hélice.", "Creer que la Pelton funciona sumergida."],
      ejer: [["¿Qué turbina tiene cucharas dobles?", "La Pelton."], ["¿Cuál es la turbina más usada en grandes presas?", "La Francis."], ["¿Qué turbina conviene en un río de llanura con 8 m de salto?", "Una Kaplan (o de bulbo)."]],
      quiz: [
        { t: "om", p: "Una turbina con forma de hélice y aspas ajustables es…", o: ["Kaplan", "Pelton", "Francis", "Turgo"], c: 0, e: "Para poca altura y mucho caudal." },
        { t: "om", p: "¿Qué turbina conviene para un salto de 700 m?", o: ["Pelton", "Kaplan", "Bulbo", "Ninguna"], c: 0, e: "Grandes alturas, poco caudal." },
        { t: "vf", p: "La turbina Francis puede funcionar también como bomba.", c: true, e: "Se usa en centrales de bombeo." },
        { t: "om", p: "En una turbina Pelton, el agua…", o: ["Sale como chorro por toberas y golpea cucharas", "Entra por una espiral sumergida", "Pasa por una hélice", "Se evapora"], c: 0, e: "Es una turbina de acción." },
        { t: "om", p: "¿Qué turbina es fácil de fabricar en talleres locales para microhidráulicas?", o: ["De flujo cruzado (Banki)", "Kaplan de bulbo gigante", "Francis de 500 MW", "Ninguna"], c: 0, e: "Se usa en comunidades rurales." }
      ],
      res: ["Pelton: grandes alturas, poco caudal, chorro sobre cucharas.", "Francis: alturas y caudales medios; la más usada.", "Kaplan: poca altura, mucho caudal; aspas ajustables.", "La turbina se elige por la altura y el caudal.", "En microhidráulicas se usan Pelton, Turgo y flujo cruzado."]
    },
    {
      id: "7-5", t: "Potencia hidráulica", d: "P = ρ·g·Q·H·η con ejemplos.", min: 40, e: true,
      preg: "Un arroyo en tu comunidad tiene 30 litros por segundo y una caída de 40 m. ¿Cuántas casas podría abastecer?",
      obj: ["Calcular la potencia de una central hidroeléctrica con P = ρ·g·Q·H·η.", "Estimar la energía anual con el factor de planta."],
      txt: `## La fórmula
La potencia que entrega una central hidroeléctrica es:
> **P = ρ × g × Q × H × η**

- **ρ** (rho): densidad del agua, **1 000 kg/m³**.
- **g:** gravedad, **9,81 m/s²**.
- **Q:** caudal en **m³/s** (1 m³/s = 1 000 litros por segundo).
- **H:** altura neta del salto en **metros** (la diferencia de nivel menos las pérdidas por fricción en la tubería).
- **η** (eta): eficiencia total de la turbina, el generador y la transmisión, entre 0,7 (pequeñas) y 0,9 (grandes).
- P sale en **watts**.

Una regla rápida: como ρ × g ≈ 9 810, **P (kW) ≈ 9,81 × Q (m³/s) × H (m) × η**.

## La potencia depende de dos cosas por igual
P es **proporcional** al caudal y a la altura: duplicar cualquiera de los dos duplica la potencia. Por eso:
- En la montaña, con mucha altura, basta poco caudal.
- En la llanura, con poca altura, se necesita muchísimo caudal.

## Ejemplos
**Gran central:** Q = 200 m³/s, H = 180 m, η = 0,9.
P = 1 000 × 9,81 × 200 × 180 × 0,9 = 317 844 000 W ≈ **318 MW**.

**Pregunta inicial (microhidráulica):** Q = 30 L/s = 0,03 m³/s, H = 40 m, η = 0,7.
P = 1 000 × 9,81 × 0,03 × 40 × 0,7 ≈ 8 240 W ≈ **8,2 kW**.
Si funciona todo el año con factor de planta de 60 %: 8,24 kW × 8 760 h × 0,6 ≈ **43 300 kWh al año**. Con casas rurales de unos 1 200 kWh al año, alcanzaría para unas **36 casas**.

## Energía anual
> **E (kWh/año) = P (kW) × 8 760 × factor de planta**

El factor de planta de las hidroeléctricas varía mucho según la lluvia y el uso: de **30 a 60 %** en promedio.

## Medir el caudal y la altura
- **Caudal (método del balde):** en un arroyo pequeño, mide cuántos segundos tarda en llenarse un balde de 20 L con todo el flujo. Q = litros ÷ segundos.
- **Caudal (método del flotador):** mide la velocidad de un objeto flotante en un tramo recto y multiplícala por el área de la sección del arroyo (con una corrección de ≈ 0,8).
- **Altura:** con un nivel de manguera, un altímetro GPS o un plano topográfico.
- El caudal cambia mucho entre lluvias y secas: se diseña con el caudal disponible la mayor parte del año y se deja un **caudal ecológico** en el río.`,
      idea: "P = ρ·g·Q·H·η, o P (kW) ≈ 9,81 × Q × H × η. Duplicar el caudal o la altura duplica la potencia. Energía anual = P × 8 760 × factor de planta.",
      mx: "La ley de aguas exige respetar un **caudal ecológico** y obtener concesión de CONAGUA para usar el agua de un río, incluso en proyectos pequeños. Verifica los requisitos vigentes antes de planear una microhidráulica.",
      form: [["P = ρ × g × Q × H × η", "Potencia hidráulica (W)."], ["P (kW) ≈ 9,81 × Q × H × η", "Regla rápida con Q en m³/s y H en m."], ["E año = P × 8 760 × FP", "Energía anual."]],
      ej: { enun: "Una presa tiene Q = 80 m³/s, H = 120 m y η = 0,88. ¿Qué potencia tiene y cuánto produce al año con factor de planta de 40 %?", pasos: ["P = 1 000 × 9,81 × 80 × 120 × 0,88 = 82 874 880 W ≈ 82,9 MW.", "E = 82,9 MW × 8 760 h × 0,40 = 290 482 MWh."], res: "Unos 83 MW y 290 GWh al año, suficiente para unas 97 000 casas de 3 000 kWh." },
      calc: "C13", exp: ["e-rueda", "e-turbina"],
      vida: "Con la calculadora [C13](#/calculadora/C13), calcula la potencia de tres casos: un arroyo de 20 L/s con 50 m de caída, un río de 10 m³/s con 15 m y una presa de 300 m³/s con 150 m.",
      err: ["Usar el caudal en litros por segundo sin pasarlo a m³/s.", "Olvidar la eficiencia (η).", "Usar la altura bruta sin restar las pérdidas de la tubería."],
      ejer: [["¿Cuántos m³/s son 500 L/s?", "0,5 m³/s."], ["¿Qué potencia (kW) da Q = 2 m³/s, H = 50 m, η = 0,85?", "9,81 × 2 × 50 × 0,85 ≈ 834 kW."], ["¿Qué pasa con la potencia si se triplica la altura?", "Se triplica."]],
      quiz: [
        { t: "num", p: "¿Qué potencia en kW da Q = 1 m³/s, H = 100 m y η = 0,9? (usa 9,81)", r: 882.9, u: "kW", e: "9,81 × 1 × 100 × 0,9 = 882,9 kW." },
        { t: "num", p: "¿Cuántos m³/s son 250 litros por segundo?", r: 0.25, u: "m³/s", e: "250 ÷ 1 000 = 0,25 m³/s." },
        { t: "vf", p: "Duplicar el caudal duplica la potencia de una central.", c: true, e: "P es proporcional a Q." },
        { t: "om", p: "¿Qué es el caudal ecológico?", o: ["El agua que se deja en el río para conservar el ecosistema", "El agua que se vende", "La lluvia anual", "El agua de la tubería"], c: 0, e: "Se exige por ley." },
        { t: "om", p: "Con el método del balde se mide…", o: ["El caudal de un arroyo pequeño", "La altura", "El voltaje", "La temperatura"], c: 0, e: "Q = litros ÷ segundos." }
      ],
      res: ["P = ρ·g·Q·H·η.", "P (kW) ≈ 9,81 × Q (m³/s) × H (m) × η.", "Caudal y altura pesan por igual.", "E año = P × 8 760 × factor de planta.", "Hay que medir caudal y altura y respetar el caudal ecológico."]
    },
    {
      id: "7-6", t: "Mini y microhidráulica", d: "Ranchos y comunidades.", min: 30,
      preg: "Una comunidad de la sierra está a 20 km del poste de luz más cercano, pero tiene un arroyo con buena caída todo el año. ¿Qué opción tiene?",
      obj: ["Describir las centrales minihidráulicas y microhidráulicas y sus componentes.", "Evaluar cuándo conviene una microhidráulica para una comunidad o rancho."],
      txt: `## Clasificación por tamaño (aproximada)
| Tipo | Potencia | Uso típico |
|---|---|---|
| Picohidráulica | Menos de 5 kW | Una o pocas casas, un rancho |
| Microhidráulica | 5 – 100 kW | Una comunidad, un taller, un aserradero |
| Minihidráulica | 100 kW – 1 MW (o hasta 10 MW según el país) | Un pueblo o venta a la red |
| Gran hidráulica | Más de 10 MW | Red nacional |

## Cómo es una microhidráulica de pasada
1. **Toma:** una pequeña presa o un muro bajo que desvía parte del arroyo.
2. **Canal de conducción:** lleva el agua casi a nivel por la ladera.
3. **Desarenador:** un tanque donde se asienta la arena para que no desgaste la turbina.
4. **Cámara de carga:** un tanque al inicio de la tubería, con rejilla.
5. **Tubería de presión:** baja por la pendiente hasta la casa de máquinas, ganando altura (de 10 a más de 100 m).
6. **Turbina** (Pelton, Turgo o de flujo cruzado) y **generador**.
7. **Controlador:** regula el voltaje y la frecuencia; muchas veces manda la energía sobrante a una **resistencia de carga** (por ejemplo, para calentar agua) en lugar de cambiar el caudal.
8. **Red local** de distribución a las casas.
9. **Retorno** del agua al arroyo.

## Ventajas
- Produce **día y noche**, no solo con sol, y con factores de planta de 50 a 90 % si el arroyo tiene agua todo el año.
- Para la misma energía, a veces **no necesita baterías**, a diferencia de un sistema solar aislado.
- Bajo impacto si se respeta el caudal ecológico.
- Larga vida (más de 30 años) con mantenimiento sencillo.
- Puede ser **propiedad comunitaria**, con técnicos locales capacitados.

## Retos
- Requiere un arroyo con **caudal permanente** y buena **caída** cerca del lugar de uso.
- Obra civil (canal, tubería) costosa al inicio.
- Mantenimiento constante: limpiar rejillas y desarenador, revisar la turbina.
- Permisos de uso del agua (concesión de CONAGUA) y acuerdos comunitarios.
- La producción baja en temporada de secas.

## Cuándo conviene
- Zona sin red, lejos de las líneas de CFE.
- Arroyo con agua todo el año y al menos unos 10 a 20 m de caída.
- Comunidad organizada para operarla y mantenerla.
En muchos casos se combina con **paneles solares**: la solar produce más en secas (cuando hay más sol y menos agua) y la micro más en lluvias.

## Respuesta a la pregunta
Una **microhidráulica comunitaria** es una excelente opción: produce todo el día, a veces sin baterías, y puede ser operada por la comunidad.`,
      idea: "Las micro y minihidráulicas aprovechan arroyos con caudal permanente y buena caída para dar electricidad día y noche a ranchos y comunidades, muchas veces sin baterías. Requieren obra civil, mantenimiento, permisos y organización comunitaria.",
      mx: "En Puebla, Veracruz, Chiapas y Oaxaca hay experiencias de microhidráulicas comunitarias y cooperativas. En México, el uso del agua requiere concesión de CONAGUA y la generación debe cumplir las reglas vigentes del sector eléctrico.",
      vig: "los permisos de agua y de generación deben verificarse con CONAGUA y la CNE",
      vida: "Calcula la potencia de un arroyo imaginario de tu región: mide (o estima) el caudal con el método del balde y la caída. Con [C13](#/calculadora/C13), ¿cuántas casas de 100 kWh al mes podría abastecer?",
      err: ["Diseñar con el caudal de temporada de lluvias.", "Olvidar el desarenador: la arena desgasta la turbina.", "No dejar caudal ecológico en el arroyo."],
      ejer: [["¿Qué potencia tiene una microhidráulica?", "De unos 5 a 100 kW."], ["¿Para qué sirve el desarenador?", "Para que la arena se asiente y no desgaste la turbina."], ["¿Por qué combinar una micro con paneles solares?", "Porque la solar produce más en secas y la micro más en lluvias."]],
      quiz: [
        { t: "om", p: "Una ventaja de la microhidráulica frente a un sistema solar aislado es que…", o: ["Produce día y noche", "No necesita agua", "No requiere mantenimiento", "Funciona en el desierto"], c: 0, e: "Por eso a veces no necesita baterías." },
        { t: "om", p: "¿Qué parte detiene la arena antes de la tubería?", o: ["El desarenador", "El generador", "La resistencia de carga", "El transformador"], c: 0, e: "Protege la turbina." },
        { t: "vf", p: "Para usar el agua de un arroyo en México se requiere una concesión de CONAGUA.", c: true, e: "Incluso en proyectos pequeños." },
        { t: "om", p: "La resistencia de carga del controlador sirve para…", o: ["Aprovechar la energía sobrante y regular el voltaje", "Medir el caudal", "Guardar agua", "Frenar el río"], c: 0, e: "Por ejemplo, calentando agua." },
        { t: "om", p: "Una microhidráulica conviene sobre todo…", o: ["En zonas sin red con arroyo permanente y buena caída", "En el centro de una ciudad", "En el desierto", "En cualquier lugar"], c: 0, e: "Necesita agua y caída." }
      ],
      res: ["Pico: menos de 5 kW; micro: 5–100 kW; mini: hasta 1–10 MW.", "Toma, canal, desarenador, cámara de carga, tubería, turbina y control.", "Produce día y noche con factores de planta altos.", "Requiere obra civil, mantenimiento y permisos de agua.", "Se combina bien con la solar y puede ser comunitaria."]
    },
    {
      id: "7-7", t: "Hidroeléctricas en México", d: "Sistema Grijalva (Chicoasén, Malpaso, La Angostura), El Cajón, Aguamilpa.", min: 35, e: true,
      preg: "¿Cuál es la hidroeléctrica más grande de México y por qué la mayoría está en el sur del país?",
      obj: ["Describir las principales hidroeléctricas de México y su ubicación.", "Explicar el papel de la hidroeléctrica en la red eléctrica mexicana."],
      txt: `## Un poco de historia
- **1889:** en **Batopilas**, Chihuahua, se instala una de las primeras plantas hidroeléctricas del país, para una mina de plata.
- **Primera mitad del siglo XX:** empresas extranjeras construyen centrales como **Necaxa** (Puebla, 1905), que abastecía a la Ciudad de México.
- **1937:** nace la **CFE**, que en las siguientes décadas construye grandes presas.
- **1960 a 1990:** se construyen las grandes centrales del **río Grijalva** y de otros ríos.
- **2000 a 2010:** se terminan **El Cajón** (2007) y **La Yesca** (2012) en Nayarit y Jalisco.

## El sistema del Grijalva (Chiapas)
El río Grijalva recibe lluvias muy abundantes. A lo largo de su cauce hay cuatro grandes centrales en cascada:
| Central | Nombre oficial | Capacidad aproximada | Año |
|---|---|---|---|
| [La Angostura](#/centrales/angostura) | Belisario Domínguez | ≈ 900 MW | 1976 |
| [Chicoasén](#/centrales/chicoasen) | Manuel Moreno Torres | ≈ 2 400 MW | 1980 |
| [Malpaso](#/centrales/malpaso) | Nezahualcóyotl | ≈ 1 100 MW | 1969 |
| Peñitas | Ángel Albino Corzo | ≈ 420 MW | 1987 |

Juntas suman más de **4 800 MW** y generan una parte muy importante de toda la hidroelectricidad del país. Además, controlan las avenidas del río para proteger a Tabasco de inundaciones.

## Otras grandes centrales
- **[Aguamilpa](#/centrales/aguamilpa)** (≈ 960 MW) y **[El Cajón](#/centrales/elcajon)** (≈ 750 MW), en el río Santiago, Nayarit.
- **La Yesca** (≈ 750 MW), Nayarit–Jalisco.
- **Infiernillo** (≈ 1 100 MW) y **La Villita**, en el río Balsas, entre Michoacán y Guerrero.
- **El Caracol** (Guerrero), **Huites** (Sinaloa), **Zimapán** (Hidalgo–Querétaro).

## Por qué están sobre todo en el sur y en el Pacífico
Porque ahí están los ríos con **más agua y más pendiente**: el sur y el sureste reciben la mayor parte de la lluvia del país, y las sierras del Pacífico dan grandes caídas. El norte es árido y tiene pocos ríos caudalosos.

## Su papel en la red
- La capacidad hidroeléctrica de México ronda **12 000 MW** (cerca de 13 % de la capacidad instalada), pero por el factor de planta y las sequías genera alrededor de **6 a 10 %** de la electricidad, según el año.
- Su gran valor es la **flexibilidad**: el CENACE las usa para cubrir picos, equilibrar la red y apoyar la entrada de la solar y la eólica.
- CFE ha planteado **modernizar** turbinas y generadores de centrales antiguas para producir más con la misma agua.

## Sequía y competencia por el agua
En años secos, las presas del norte y centro bajan y CONAGUA prioriza el agua para consumo humano y riego. Por eso la hidroeléctrica no puede crecer mucho más en México y su producción depende cada vez más del clima.`,
      idea: "Las mayores hidroeléctricas de México están en el río Grijalva (Chicoasén, ≈ 2 400 MW, la más grande) y en el Pacífico (Aguamilpa, El Cajón, Infiernillo). Suman unos 12 000 MW, generan 6–10 % de la electricidad y dan flexibilidad a la red.",
      mx: "Visita la página de [centrales de México](#/centrales) para ver las fichas de Chicoasén, Malpaso, La Angostura, Aguamilpa y El Cajón.",
      vig: "capacidades y porcentajes de generación cambian con modernizaciones y sequías",
      vida: "Ubica en un mapa de México los ríos Grijalva, Santiago y Balsas y marca las centrales de esta lección. ¿Por qué no hay grandes hidroeléctricas en Sonora o Coahuila?",
      err: ["Pensar que México puede aumentar mucho más su hidroeléctrica: los mejores sitios ya se usan y el agua es escasa.", "Confundir capacidad (MW) con generación (MWh).", "Olvidar que las presas también controlan inundaciones."],
      ejer: [["¿Cuál es la hidroeléctrica de mayor capacidad de México?", "Chicoasén (Manuel Moreno Torres), unos 2 400 MW."], ["¿En qué río están Chicoasén, Malpaso y La Angostura?", "En el río Grijalva, Chiapas."], ["¿Por qué la generación hidroeléctrica cambia de un año a otro?", "Porque depende de la lluvia."]],
      quiz: [
        { t: "om", p: "¿En qué estado está Chicoasén?", o: ["Chiapas", "Sonora", "Nuevo León", "Yucatán"], c: 0, e: "En el río Grijalva." },
        { t: "om", p: "¿En qué río están Aguamilpa y El Cajón?", o: ["Santiago", "Grijalva", "Bravo", "Pánuco"], c: 0, e: "En Nayarit." },
        { t: "vf", p: "Las presas del Grijalva ayudan a proteger a Tabasco de inundaciones.", c: true, e: "Regulan las avenidas del río." },
        { t: "om", p: "¿Por qué hay más hidroeléctricas en el sur de México?", o: ["Porque ahí llueve más y hay ríos con pendiente", "Porque hay más sol", "Porque hay más viento", "Por casualidad"], c: 0, e: "Agua y caída." },
        { t: "om", p: "El gran valor de las hidroeléctricas para el CENACE es…", o: ["Su flexibilidad para cubrir picos", "Que no usan agua", "Que funcionan con gas", "Que no tienen generador"], c: 0, e: "Arrancan en minutos." }
      ],
      res: ["Chicoasén (≈ 2 400 MW) es la mayor hidroeléctrica de México.", "El Grijalva tiene cuatro grandes centrales en cascada.", "Aguamilpa, El Cajón e Infiernillo están en el Pacífico.", "México tiene ≈ 12 000 MW hidro y genera 6–10 % con ellos.", "Su valor es la flexibilidad; su límite, la lluvia."],
      fue: ["CFE, información de centrales", "SENER, PRODESEN"]
    },
    {
      id: "7-8", t: "Impactos y retos", d: "Sequías, desplazamiento, sedimentos, metano de embalses.", min: 35, e: true,
      preg: "Si la hidroeléctrica es renovable y casi no emite CO₂, ¿por qué hay movimientos sociales que se oponen a nuevas presas?",
      obj: ["Analizar los impactos ambientales y sociales de las grandes presas.", "Describir cómo se pueden reducir y las alternativas de menor impacto."],
      txt: `## Impactos sociales
- **Desplazamiento de comunidades:** el embalse inunda pueblos, tierras de cultivo, caminos y sitios sagrados. En el mundo, las grandes presas han desplazado a decenas de millones de personas. En México, la construcción de presas como Malpaso, Chicoasén, Aguamilpa o El Cajón obligó a reubicar comunidades, muchas indígenas o campesinas.
- **Pérdida de modos de vida:** pesca, agricultura de vega (en las orillas fértiles del río) y rutas tradicionales.
- **Conflictos** por la consulta, las indemnizaciones y el reparto de beneficios. Un caso conocido en México fue la presa **La Parota** (Guerrero), cancelada tras años de oposición de comunidades.

## Impactos ambientales
- **Cambio del río:** el río se convierte en lago; cambian la temperatura, el oxígeno y la corriente del agua.
- **Barrera para los peces:** las presas bloquean las rutas de peces que suben a desovar. Se pueden instalar **escaleras de peces**, aunque no siempre funcionan.
- **Sedimentos:** el río arrastra arena y limo que se quedan atrapados en el embalse. El embalse se va **azolvando** (llenando de sedimentos) y pierde capacidad; río abajo, las playas y deltas reciben menos arena y se erosionan.
- **Inundación de bosques y selvas** y pérdida de biodiversidad.
- **Metano:** en embalses de zonas cálidas, la vegetación inundada se pudre sin oxígeno y produce **metano**, un gas de efecto invernadero potente. En algunos embalses tropicales poco profundos, las emisiones pueden ser comparables a las de una central de gas; en la mayoría son mucho menores.

## El cambio climático y las sequías
Con un clima más cambiante, las sequías son más largas y las lluvias más intensas. Eso hace menos predecible la producción y aumenta la competencia por el agua entre la electricidad, el riego y el consumo humano.

## Seguridad
La falla de una presa puede ser catastrófica. Requieren vigilancia permanente y planes de emergencia para las poblaciones río abajo.

## Cómo reducir los impactos
1. **Modernizar** las centrales existentes en lugar de construir nuevas presas: cambiar turbinas viejas puede aumentar la producción de 5 a 20 % con la misma agua.
2. Agregar **turbinas** a presas que ya existen para riego o agua potable.
3. Preferir centrales **de pasada** y **minihidráulicas** bien diseñadas.
4. Construir **centrales de bombeo** en circuito cerrado (dos embalses artificiales sin río).
5. **Consulta previa**, participación y beneficios reales para las comunidades.
6. Respetar el **caudal ecológico**.
7. Instalar **paneles flotantes** en los embalses existentes (lección 13.6).

## Respuesta a la pregunta
Porque, aunque casi no emiten CO₂, las grandes presas pueden desplazar comunidades, cambiar ríos y ecosistemas y generar conflictos. Por eso hoy se prefiere modernizar lo que existe y desarrollar proyectos más pequeños y con participación local.`,
      idea: "Las grandes presas casi no emiten CO₂, pero desplazan comunidades, cambian los ríos, atrapan sedimentos, bloquean peces y en zonas cálidas pueden emitir metano. Hoy se prefiere modernizar las existentes, agregar turbinas a presas de riego y hacer proyectos pequeños con consulta.",
      mx: "El caso de la presa La Parota, en Guerrero, cancelada tras años de oposición comunitaria, y la reubicación de comunidades por Malpaso, Chicoasén y Aguamilpa muestran la dimensión social de las grandes presas en México.",
      vida: "Escribe una tabla con tres columnas: impacto, a quién afecta y cómo se podría reducir. Llena al menos cinco filas con los impactos de esta lección.",
      err: ["Decir que la hidroeléctrica no tiene ningún impacto porque es renovable.", "Pensar que todos los embalses emiten mucho metano: depende del clima y la profundidad.", "Creer que la única opción es construir grandes presas nuevas."],
      ejer: [["¿Qué es el azolve de un embalse?", "La acumulación de sedimentos que reduce su capacidad."], ["¿Por qué un embalse tropical puede emitir metano?", "Porque la vegetación inundada se pudre sin oxígeno."], ["Nombra dos formas de aumentar la hidroeléctrica con menos impacto.", "Modernizar turbinas, agregar turbinas a presas existentes, centrales de pasada o bombeo en circuito cerrado."]],
      quiz: [
        { t: "om", p: "¿Cuál es un impacto social de las grandes presas?", o: ["El desplazamiento de comunidades", "Más viento", "Más sol", "Menos lluvia"], c: 0, e: "El embalse inunda pueblos y tierras." },
        { t: "om", p: "Los sedimentos atrapados en un embalse provocan que…", o: ["El embalse se azolve y las playas río abajo se erosionen", "El río se limpie", "Se produzca más electricidad", "Aumenten los peces"], c: 0, e: "Es el azolve." },
        { t: "vf", p: "Modernizar las turbinas de una presa vieja puede aumentar su producción con la misma agua.", c: true, e: "De 5 a 20 %." },
        { t: "om", p: "Las escaleras de peces sirven para…", o: ["Que los peces puedan pasar la presa", "Subir a la presa", "Limpiar la turbina", "Medir el caudal"], c: 0, e: "Aunque no siempre funcionan bien." },
        { t: "om", p: "¿Qué gas pueden emitir algunos embalses tropicales?", o: ["Metano", "Helio", "Oxígeno puro", "Hidrógeno"], c: 0, e: "Por la descomposición de vegetación sin oxígeno." }
      ],
      res: ["Las grandes presas pueden desplazar comunidades y causar conflictos.", "Cambian el río, bloquean peces y atrapan sedimentos.", "Algunos embalses tropicales emiten metano.", "Las sequías hacen menos predecible la producción.", "Se prefiere modernizar, agregar turbinas y hacer proyectos pequeños con consulta."]
    }
  ]
});
