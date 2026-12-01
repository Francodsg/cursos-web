// M9. Fuente de poder, energía y temperatura
registrarModulo({
  id: "m9", n: 9, nivel: 2, titulo: "Fuente de poder, energía y temperatura", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo llega la energía a las piezas, calcular la potencia necesaria, entender la eficiencia y mantener temperaturas seguras con buena refrigeración y protección eléctrica.",
  clave: "fuente de poder psu watts 80 plus conectores 24 pines eps pcie sata calor temperatura refrigeracion disipador ventilador pasta termica flujo de aire regulador no break ups supresor",
  actividades: ["Calcular con la [calculadora C3](#/calculadora/C3) la fuente necesaria para tres PC: oficina, juegos de gama media y edición de video.", "Medir la temperatura de tu procesador en reposo y con carga usando un programa de monitoreo.", "Calcular con la [calculadora C4](#/calculadora/C4) cuánto cuesta al mes tener encendida tu computadora."],
  ejemplos: ["Una PC de oficina consume unos 65–150 W; una de juegos, unos 350–650 W mientras juegas.", "Una PC de 300 W encendida 8 horas diarias consume 300 × 8 × 30 ÷ 1000 = 72 kWh al mes."],
  sims: [], calcs: ["C3", "C4"], gen: ["watts", "kwh"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con cálculos de consumo. Se aprueba con el 70 %.",
  extra: [
    { t: "diag", p: "Señala el conector EPS que alimenta al procesador.", dia: "placa", c: "eps", cTexto: "el conector EPS de 8 pines", e: "Está en la esquina superior izquierda, cerca del procesador.", lec: "9-2" },
    { t: "vf", p: "Una fuente de 650 W consume siempre 650 W.", c: false, e: "Entrega solo lo que piden las piezas; 650 W es su máximo.", lec: "9-3" },
    { t: "om", p: "¿Qué aparato mantiene la computadora encendida unos minutos cuando se va la luz?", o: ["Un no-break (UPS)", "Un regulador sin batería", "Un supresor de picos", "Una extensión"], c: 0, e: "Tiene una batería interna.", lec: "9-7", crit: false }
  ],
  lecciones: [
    {
      id: "9-1", t: "La fuente de poder", d: "De la pared (corriente alterna) a la placa (corriente directa). Por qué nunca se abre.", min: 35,
      preg: "La pared da 120 o 230 voltios que cambian de dirección 50 o 60 veces por segundo. ¿Cómo se convierte eso en el voltaje que necesita un chip?",
      obj: ["Explicar la función de la fuente de poder.", "Describir las etapas de conversión.", "Explicar por qué nunca se debe abrir."],
      txt: `La **[[fuente de poder]]** (fuente de alimentación o PSU) es la caja metálica, normalmente en la parte inferior o superior trasera del gabinete, por donde entra el cable de la pared. Su trabajo es convertir la electricidad del contacto en la que necesitan las piezas.

## De corriente alterna a corriente directa
- La pared entrega **corriente alterna** (CA): 120/127 V en gran parte de América o 220/230 V en Europa y gran parte de Sudamérica, que cambia de sentido 50 o 60 veces por segundo.
- Las piezas de la computadora necesitan **corriente directa** (CD): voltajes fijos y bajos, siempre en el mismo sentido.

## Las etapas dentro de la fuente
1. **Filtro de entrada:** quita el «ruido» eléctrico de la red.
2. **Rectificador:** convierte la corriente alterna en directa de alto voltaje.
3. **Interruptores de alta frecuencia y transformador:** encienden y apagan la corriente decenas de miles de veces por segundo para que un transformador pequeño la baje a voltajes bajos. Por eso se llaman fuentes «conmutadas» y pesan mucho menos que los transformadores antiguos.
4. **Rectificación y filtrado final:** entrega 12 V, 5 V y 3,3 V muy estables.
5. **Protecciones:** apagan la fuente si hay cortocircuito, sobrecarga, sobretensión o exceso de temperatura.

## Por qué nunca se abre
!> **Nunca abras una fuente de poder.** Dentro hay capacitores grandes que pueden conservar una carga peligrosa durante minutos u horas **aunque esté desenchufada**. Si una fuente falla, se reemplaza completa.

## Por qué no conviene ahorrar en la fuente
La fuente alimenta a todas las demás piezas. Una fuente de mala calidad puede:
- Entregar voltajes inestables que causan **reinicios** y fallas difíciles de diagnosticar.
- **Fallar** antes de tiempo y, en el peor caso, dañar la placa u otras piezas.
- Anunciar más watts de los que realmente puede dar.

Elige fuentes de **marcas reconocidas**, con certificación **80 PLUS** (lección 9.4), protecciones completas y buena garantía. Es la pieza en la que menos conviene ahorrar.

## Interruptor trasero
Muchas fuentes tienen un interruptor marcado **I/O** junto al cable: «I» es encendido y «O» apagado. Si la PC no enciende nada, revísalo. Algunas fuentes antiguas tenían un selector 115/230 V; las modernas se ajustan solas.`,
      fig: "fuente", figTxt: "La fuente convierte la corriente alterna de la pared en corriente directa de 12, 5 y 3,3 V.",
      vida: "El cargador de tu laptop es una fuente de poder externa: convierte la corriente de la pared en unos 19 o 20 V de corriente directa. Si se calienta un poco, es normal; si huele a quemado o hace ruidos, desconéctalo.",
      ej: { enun: "Tu PC no enciende nada al presionar el botón: ni luces ni ventiladores. ¿Qué revisas antes de culpar a la fuente?", pasos: ["Que el cable esté bien conectado en la pared y en la fuente.", "Que el contacto funcione (pruébalo con una lámpara).", "Que el interruptor trasero de la fuente esté en «I».", "Que el cable del botón de encendido esté en los pines correctos de la placa."], res: "Si todo eso está bien, la fuente es la principal sospechosa y se reemplaza completa, sin abrirla." },
      act: "Busca la etiqueta de la fuente de tu PC (o la del cargador de tu laptop) sin abrir nada y anota su potencia y los voltajes que entrega.", seg: "amarillo",
      err: ["Abrir una fuente para «ver qué tiene».", "Comprar la fuente más barata para gastar más en la tarjeta gráfica.", "Olvidar el interruptor trasero I/O."],
      quiz: [
        { t: "om", p: "¿Qué hace la fuente de poder?", o: ["Convierte la corriente alterna de la pared en corriente directa baja", "Guarda los archivos", "Dibuja la imagen", "Conecta a internet"], c: 0, e: "Entrega 12, 5 y 3,3 V." },
        { t: "vf", p: "Una fuente desenchufada puede guardar energía peligrosa en sus capacitores.", c: true, e: "Por eso nunca se abre.", crit: true },
        { t: "om", p: "¿Por qué no conviene una fuente muy barata y sin marca?", o: ["Puede dar voltajes inestables y fallar dañando otras piezas", "Porque es fea", "Porque no tiene luces", "Porque pesa poco"], c: 0, e: "Es la pieza en la que menos conviene ahorrar." },
        { t: "om", p: "En el interruptor trasero de la fuente, «I» significa…", o: ["Encendido", "Apagado", "Internet", "Información"], c: 0, e: "«O» es apagado." },
        { t: "om", p: "¿Qué tipo de corriente necesitan las piezas de la computadora?", o: ["Corriente directa", "Corriente alterna", "Ninguna", "Corriente de 230 V"], c: 0, e: "Voltajes fijos y bajos." }
      ],
      res: ["La fuente convierte la corriente alterna en corriente directa de bajo voltaje.", "Filtra, rectifica, conmuta, transforma y protege.", "Nunca se abre: sus capacitores guardan energía peligrosa.", "Una fuente de calidad protege a todas las demás piezas.", "Si no enciende nada, revisa cable, contacto e interruptor trasero."]
    },
    {
      id: "9-2", t: "Voltajes y conectores", d: "12 V, 5 V y 3,3 V; conectores de 24 pines, EPS, PCIe y SATA.", min: 35,
      preg: "De la fuente salen muchos cables con conectores distintos. ¿Cuál va a dónde?",
      obj: ["Identificar los voltajes de la fuente y sus usos.", "Reconocer cada conector y dónde se conecta.", "Distinguir fuentes modulares y fijas."],
      txt: `## Los tres voltajes
| Voltaje | Para qué se usa |
|---|---|
| **12 V** | Lo más importante hoy: procesador (a través de los reguladores de la placa), tarjeta gráfica, ventiladores, motores de discos |
| **5 V** | Puertos USB, discos y algunos circuitos |
| **3,3 V** | Algunos chips y ranuras |

Las fuentes modernas entregan casi toda su potencia en 12 V, porque el procesador y la tarjeta gráfica, que son los que más consumen, usan 12 V y lo bajan con sus propios reguladores.

## Los conectores
| Conector | Pines | Dónde va |
|---|---|---|
| ATX principal | 24 (20 + 4) | Tarjeta madre, borde derecho |
| [[EPS]] (CPU) | 8 (4 + 4); algunas placas piden dos | Tarjeta madre, junto al procesador |
| PCIe (gráfica) | 6 + 2 = 8, o el nuevo de 16 pines (12V-2x6) | Tarjeta gráfica |
| SATA de energía | 15, en forma de L | Discos duros y SSD de 2,5" |
| Periférico (Molex) | 4 | Equipos antiguos o accesorios |

## Cuidado con dos confusiones
1. **EPS y PCIe** se parecen (8 pines), pero **no son intercambiables**. Las fuentes los rotulan «CPU» y «PCIe» o «VGA». Conectar uno en el lugar del otro puede dañar piezas, aunque su forma lo dificulta.
2. **SATA de datos y SATA de energía** son distintos: el de datos es pequeño (7 pines, va a la placa); el de energía, más ancho (15 pines, viene de la fuente). Un disco necesita los dos.

## Conectar bien
- Los conectores entran **solo en una posición**: tienen una pestaña o forma que lo indica. Nunca los fuerces.
- Empuja hasta que la pestaña haga **clic**, sobre todo el de 24 pines y el de la tarjeta gráfica.
- El conector de 16 pines de tarjetas gráficas potentes debe entrar **completamente**: si queda flojo puede calentarse.

## Fuentes modulares
- **Fija:** todos los cables salen de la fuente; los que no usas quedan sobrando dentro del gabinete.
- **Semimodular:** los cables esenciales (24 pines, EPS) son fijos y el resto se conecta si lo necesitas.
- **Modular:** todos los cables se conectan a la fuente según se necesiten. Ordenado y cómodo.

?> Usa solo los cables que vienen con tu fuente modular. Los de otra marca o modelo pueden tener los pines en otro orden y dañar piezas.`,
      fig: "fuente", figTxt: "Los tres voltajes de la fuente y lo que alimentan.",
      vida: "Si agregas un disco duro y no aparece en el sistema, revisa que tenga los dos cables: el de datos (a la placa) y el de energía SATA (de la fuente).",
      ej: { enun: "Vas a conectar una PC: placa, procesador, tarjeta gráfica que pide dos conectores de 8 pines y un disco duro. ¿Qué cables necesitas de la fuente?", pasos: ["24 pines a la tarjeta madre.", "EPS de 8 pines al conector CPU de la placa.", "Dos PCIe de 8 pines (6 + 2) a la tarjeta gráfica.", "Un SATA de energía al disco duro (y un SATA de datos de la placa al disco)."], res: "24 pines, EPS, dos PCIe y un SATA de energía." },
      act: "Señala en el simulador de la placa dónde van el conector de 24 pines y el EPS. Si tienes una PC de escritorio desenchufada y permiso, identifica (sin desconectar nada) los cables de la fuente.", sim: "S9", seg: "amarillo",
      err: ["Confundir EPS con PCIe.", "Olvidar el cable de energía de la tarjeta gráfica.", "Mezclar cables modulares de distintas fuentes."],
      quiz: [
        { t: "om", p: "¿Qué voltaje usan principalmente el procesador y la tarjeta gráfica?", o: ["12 V", "3,3 V", "230 V", "1,5 V"], c: 0, e: "Y luego lo bajan con sus reguladores." },
        { t: "om", p: "¿Cuántos pines tiene el conector principal de la placa?", o: ["24", "4", "8", "15"], c: 0, e: "A veces como 20 + 4." },
        { t: "om", p: "¿Qué conector de la fuente va a los discos SATA?", o: ["SATA de energía de 15 pines", "EPS", "24 pines", "HDMI"], c: 0, e: "Además del cable de datos." },
        { t: "vf", p: "Los conectores EPS y PCIe de 8 pines son intercambiables.", c: false, e: "Se parecen, pero no; las fuentes los rotulan." },
        { t: "om", p: "¿Qué es una fuente modular?", o: ["Una fuente cuyos cables se conectan solo si se necesitan", "Una fuente con batería", "Una fuente sin cables", "Una fuente para laptops"], c: 0, e: "Ordena mejor el gabinete." }
      ],
      res: ["La fuente entrega 12 V, 5 V y 3,3 V; casi toda la potencia va en 12 V.", "El de 24 pines va a la placa y el EPS al procesador.", "La tarjeta gráfica usa conectores PCIe de 8 o de 16 pines.", "Los discos necesitan energía SATA y datos SATA.", "Nunca fuerces un conector ni mezcles cables modulares."]
    },
    {
      id: "9-3", t: "¿Cuántos watts necesitas?", d: "Suma de consumos y margen; calculadora.", min: 40,
      preg: "¿Una fuente de 1 000 W hace más rápida tu computadora que una de 500 W?",
      obj: ["Estimar el consumo de una PC sumando sus piezas.", "Elegir la potencia de la fuente con margen.", "Explicar por qué una fuente más grande no acelera nada."],
      txt: `La **potencia** de una fuente se mide en **[[watt|watts]]** (W) y es lo **máximo** que puede entregar. La computadora toma solo lo que necesita en cada momento: una fuente de 850 W en una PC que consume 300 W entrega 300 W.

## Cuánto consume cada pieza (orientativo)
| Pieza | Consumo a plena carga |
|---|---|
| Procesador de gama media | 65–125 W |
| Procesador de gama alta | 150–250 W |
| Tarjeta gráfica de entrada | 75–150 W |
| Tarjeta gráfica media | 150–250 W |
| Tarjeta gráfica alta | 300–450 W |
| Tarjeta madre | 30–70 W |
| Cada módulo de RAM | 3–5 W |
| Cada SSD | 3–8 W |
| Cada disco duro | 6–10 W |
| Cada ventilador | 2–4 W |
| USB y periféricos | 10–20 W |

Los datos exactos del procesador y la tarjeta gráfica están en la página del fabricante (busca la potencia máxima o el consumo de la tarjeta, y la fuente recomendada).

## El margen
Se suma todo y se agrega un **margen de 30 a 50 %**, por tres razones:
1. Las piezas tienen **picos** de consumo muy breves por encima de su valor normal, sobre todo las tarjetas gráficas.
2. Una fuente funciona **más eficiente, fría y silenciosa** entre el 50 y el 80 % de su capacidad.
3. Deja espacio para **mejoras** futuras.

Fórmula práctica: **fuente ≈ consumo total × 1,4**, redondeando al siguiente tamaño comercial (450, 550, 650, 750, 850 W…).

## Ni de menos ni de más
- **Fuente insuficiente:** la PC se apaga o reinicia al jugar, porque las protecciones cortan ante la sobrecarga.
- **Fuente exagerada:** no daña nada ni acelera nada; solo costó más y trabaja en una zona menos eficiente cuando el consumo es bajo.

## Mira también los conectores
Una fuente puede tener suficientes watts pero no los conectores que pide tu tarjeta gráfica (por ejemplo, dos PCIe de 8 pines o uno de 16). Revísalo.

?> Usa la [calculadora C3](#/calculadora/C3): suma las piezas, aplica el margen y te sugiere el tamaño comercial.`,
      form: [["Consumo total = suma del consumo de todas las piezas", "Procesador + tarjeta gráfica + placa + RAM + discos + ventiladores + USB."], ["Fuente recomendada ≈ consumo total × 1,4 → siguiente tamaño comercial", "413 W × 1,4 ≈ 578 W → fuente de 650 W."]],
      fig: "fuente", figTxt: "La fuente entrega lo que piden las piezas, hasta su máximo.",
      vida: "Si tu PC se apaga de golpe solo en los juegos más exigentes y no está caliente, la fuente puede estar al límite. Revisa sus watts frente al consumo de tu tarjeta gráfica.",
      ej: { enun: "Calcula la fuente para: procesador de 105 W, tarjeta gráfica de 220 W, placa 50 W, 2 módulos de RAM, 1 SSD, 3 ventiladores y 15 W de USB.", pasos: ["RAM: 2 × 4 = 8 W; SSD: 6 W; ventiladores: 3 × 3 = 9 W.", "Total: 105 + 220 + 50 + 8 + 6 + 9 + 15 = 413 W.", "Con margen del 40 %: 413 × 1,4 ≈ 578 W.", "Siguiente tamaño comercial: 650 W."], res: "Una fuente de 650 W de buena calidad." },
      act: "Usa la calculadora C3 con las piezas de tu computadora (o de una que te gustaría armar) y compara el resultado con la fuente que tiene o que planeas comprar.", calc: "C3",
      err: ["Creer que una fuente más grande acelera la PC.", "Elegir la fuente justo al consumo, sin margen.", "Ignorar los conectores que pide la tarjeta gráfica."],
      quiz: [
        { t: "om", p: "Una fuente de 750 W en una PC que pide 300 W entrega…", o: ["300 W", "750 W siempre", "1 050 W", "0 W"], c: 0, e: "Entrega lo que se le pide." },
        { t: "om", p: "¿Qué margen se recomienda sobre el consumo total?", o: ["30 a 50 %", "0 %", "300 %", "Restar 50 %"], c: 0, e: "Por picos, eficiencia y futuras mejoras." },
        { t: "num", p: "Si el consumo total es 400 W y aplicas un margen de 40 %, ¿cuántos watts obtienes?", r: 560, tol: 0, e: "400 × 1,4 = 560 W → fuente de 650 W." },
        { t: "vf", p: "Una fuente insuficiente puede hacer que la PC se apague al jugar.", c: true, e: "Las protecciones cortan ante la sobrecarga." },
        { t: "om", p: "¿Qué pieza suele consumir más en una PC de juegos?", o: ["La tarjeta gráfica", "El mouse", "La RAM", "El SSD"], c: 0, e: "Puede pasar de 300 W." }
      ],
      res: ["La potencia de la fuente es un máximo; la PC toma lo que necesita.", "Suma el consumo de todas las piezas.", "Agrega un margen de 30 a 50 % y redondea al tamaño comercial.", "Una fuente insuficiente provoca apagones; una exagerada solo cuesta más.", "Revisa también los conectores."]
    },
    {
      id: "9-4", t: "Eficiencia y certificación 80 PLUS", d: "El calor desperdiciado y la factura de luz.", min: 30,
      preg: "Si tu PC usa 400 W, ¿la fuente toma exactamente 400 W de la pared?",
      obj: ["Explicar qué es la eficiencia de una fuente.", "Interpretar las certificaciones 80 PLUS.", "Calcular el consumo de la pared y la energía perdida."],
      txt: `Ninguna conversión de energía es perfecta. Al transformar la corriente, la [[fuente de poder]] pierde una parte como **calor**. La **eficiencia** es el porcentaje de la energía tomada de la pared que realmente llega a las piezas.

## Un ejemplo
Si las piezas necesitan **400 W** y la fuente tiene **90 %** de eficiencia:
- Toma de la pared: 400 ÷ 0,90 ≈ **444 W**.
- Se pierden como calor: 444 − 400 = **44 W**.

Con una fuente de **80 %**: 400 ÷ 0,80 = **500 W** de la pared y **100 W** perdidos. Esa diferencia la pagas en la factura y la sacan los ventiladores como calor.

## La certificación 80 PLUS
Es un programa que prueba las fuentes y certifica su eficiencia mínima a distintas cargas. Los niveles (en redes de 115 V, aproximados a media carga):

| Nivel | Eficiencia aproximada a media carga |
|---|---|
| 80 PLUS (blanco) | 85 % |
| Bronce | 85–88 % |
| Plata | 88–90 % |
| Oro | 90–92 % |
| Platino | 92–94 % |
| Titanio | 94–96 % |

En redes de 230 V las cifras son ligeramente mejores.

## ¿Cuál conviene?
- **Bronce u Oro** son el punto de equilibrio para la mayoría.
- Platino y Titanio cuestan bastante más y la diferencia de ahorro solo compensa si la PC trabaja muchas horas a plena carga.
- La certificación indica eficiencia, **no** calidad general: dos fuentes «Oro» pueden tener protecciones y componentes muy distintos. Lee reseñas.

## La eficiencia cambia con la carga
Las fuentes son menos eficientes a carga muy baja (por debajo del 20 %) y algo menos al 100 %. Su mejor zona está cerca de la **mitad** de su capacidad: otra razón para el margen de la lección anterior.

## Consumo en reposo y suspensión
Una PC pasa mucho tiempo con poca carga (navegar, escribir). Ahí consume 40–100 W en escritorio y 5–20 W en laptop. En suspensión, solo 1–5 W.

?> Una laptop es mucho más eficiente que una PC de escritorio: su procesador y su cargador están diseñados para ahorrar batería.`,
      form: [["Watts de la pared = watts de las piezas ÷ eficiencia", "400 W con una fuente de 90 %: 400 ÷ 0,9 ≈ 444 W."], ["kWh = watts × horas × días ÷ 1 000", "150 W × 6 h × 30 días = 27 kWh al mes."], ["Costo = kWh × tarifa", "27 kWh × 1,5 = 40,50 al mes."]],
      fig: "fuente", figTxt: "Parte de la energía se pierde como calor dentro de la fuente.",
      vida: "Si dejas la PC encendida toda la noche descargando algo, una fuente eficiente y la suspensión automática de la pantalla reducen el gasto. Mejor aún: programa que se suspenda al terminar.",
      ej: { enun: "Una PC consume 300 W durante 5 horas diarias. Compara una fuente de 82 % y otra de 92 % en un mes de 30 días.", pasos: ["Fuente 82 %: 300 ÷ 0,82 ≈ 366 W de la pared.", "Fuente 92 %: 300 ÷ 0,92 ≈ 326 W.", "Diferencia: unos 40 W × 5 h × 30 días = 6 000 Wh = 6 kWh al mes."], res: "Unos 6 kWh al mes de ahorro con la fuente más eficiente." },
      act: "Con la calculadora de consumo, calcula cuánto cuesta al mes tu computadora con tu tarifa de luz.", calc: "C4",
      err: ["Pensar que la certificación 80 PLUS garantiza calidad en todo.", "Creer que la fuente toma de la pared exactamente lo que consumen las piezas.", "Pagar por Titanio para una PC de oficina."],
      quiz: [
        { t: "om", p: "¿Qué indica la eficiencia de una fuente?", o: ["Qué porcentaje de la energía de la pared llega a las piezas", "Su tamaño", "Su color", "Su velocidad"], c: 0, e: "El resto se pierde como calor." },
        { t: "num", p: "Las piezas consumen 450 W y la fuente es de 90 % de eficiencia. ¿Cuántos watts toma de la pared? (redondea)", r: 500, e: "450 ÷ 0,9 = 500 W." },
        { t: "om", p: "¿Qué nivel 80 PLUS es más eficiente?", o: ["Titanio", "Bronce", "Blanco", "Plata"], c: 0, e: "Bronce < Plata < Oro < Platino < Titanio." },
        { t: "vf", p: "Una fuente suele ser más eficiente cerca de la mitad de su carga.", c: true, e: "Por eso conviene el margen." },
        { t: "om", p: "¿A dónde va la energía que pierde la fuente?", o: ["Se convierte en calor", "Vuelve a la pared", "Se guarda en la RAM", "Desaparece sin efecto"], c: 0, e: "Los ventiladores la sacan del gabinete." }
      ],
      res: ["Ninguna fuente es 100 % eficiente: parte se pierde como calor.", "Energía de la pared = consumo ÷ eficiencia.", "80 PLUS certifica eficiencia: de blanco a Titanio.", "Bronce u Oro son el equilibrio para la mayoría.", "La certificación no garantiza toda la calidad: lee reseñas."]
    },
    {
      id: "9-5", t: "Por qué se calientan las piezas", d: "Energía convertida en calor; temperaturas normales.", min: 30,
      preg: "Tu computadora no tiene estufa ni motor grande. ¿De dónde sale tanto calor?",
      obj: ["Explicar por qué toda la energía termina en calor.", "Conocer las temperaturas normales de cada pieza.", "Reconocer los efectos del sobrecalentamiento."],
      txt: `Casi **toda** la energía eléctrica que entra a una computadora termina convertida en **calor**. Una PC que consume 300 W calienta el cuarto casi como un calefactor pequeño de 300 W. ¡Por eso las salas de servidores necesitan aire acondicionado potente!

## De dónde sale el calor
- **Procesador y tarjeta gráfica:** cada vez que sus miles de millones de [[transistor|transistores]] cambian de estado, mueven carga eléctrica y producen calor (lección 4.9). Son las piezas más calientes.
- **Reguladores de voltaje** de la placa y de la tarjeta gráfica.
- **Fuente de poder:** la energía que pierde por su eficiencia.
- **SSD NVMe** rápidos, chipset, RAM y discos, en menor medida.

El problema no es solo cuánto calor hay, sino que se **concentra** en chips pequeños: un procesador de 125 W suelta ese calor en un área de unos pocos centímetros cuadrados, más concentrado que en la parrilla de una estufa.

## Temperaturas orientativas
| Pieza | Normal en reposo | Normal con carga | Preocupante |
|---|---|---|---|
| Procesador | 30–50 °C | 60–85 °C | más de 90 °C sostenidos |
| Tarjeta gráfica | 30–50 °C | 60–80 °C | más de 85–90 °C |
| SSD NVMe | 30–50 °C | 50–70 °C | más de 75 °C |
| Disco duro | 30–40 °C | 35–45 °C | más de 50 °C |

Cada fabricante define sus límites; algunos procesadores modernos están diseñados para llegar a 95 °C en turbo. Lo importante es que **no frenen** ni se apaguen.

## Qué pasa con el exceso de calor
1. **Throttling:** la pieza reduce su velocidad (lección 4.9). La PC se vuelve lenta.
2. **Apagado de protección:** si sigue subiendo, el equipo se apaga de golpe.
3. **Desgaste:** el calor alto y constante acorta la vida de capacitores, baterías y discos.
4. **Ruido:** los ventiladores giran al máximo.

## Factores que suben la temperatura
- **Polvo** en disipadores, filtros y ventiladores (la causa más común).
- Pasta térmica seca tras varios años.
- Gabinete con mal flujo de aire o cables que lo bloquean.
- Laptop sobre la cama, una almohada o las piernas.
- Cuarto muy caluroso.

?> Para ver temperaturas: el Administrador de tareas muestra la de la GPU; para el procesador usa un programa de monitoreo o la propia UEFI.`,
      fig: "aire", figTxt: "Casi toda la energía termina como calor que hay que sacar del gabinete.",
      vida: "En verano, una PC de juegos puede calentar notablemente una habitación pequeña. Ventilar el cuarto o jugar en horas más frescas también ayuda a las temperaturas del equipo.",
      ej: { enun: "Tu procesador está a 45 °C sin hacer nada y llega a 98 °C a los dos minutos de jugar, y el juego se vuelve lento. ¿Qué pasa?", pasos: ["45 °C en reposo es normal.", "98 °C con carga está en el límite: el procesador está frenando (throttling).", "Revisa polvo en el disipador, que su ventilador gire y la pasta térmica.", "Comprueba que el gabinete tenga entrada y salida de aire."], res: "Es un problema de enfriamiento: limpiar y mejorar el flujo de aire lo resuelve." },
      act: "Mide la temperatura de tu procesador y de tu tarjeta gráfica en reposo y tras 10 minutos de una tarea pesada (juego, video, muchas pestañas). Compáralas con la tabla.",
      err: ["Pensar que una temperatura de 70 °C con carga es peligrosa: es normal.", "Ignorar apagados repentinos.", "Usar la laptop sobre superficies blandas."],
      quiz: [
        { t: "om", p: "¿En qué termina casi toda la energía que usa una computadora?", o: ["En calor", "En luz", "En sonido", "En datos guardados"], c: 0, e: "Una PC de 300 W calienta como un calefactor de 300 W." },
        { t: "om", p: "¿Qué temperatura del procesador es normal con carga pesada?", o: ["60–85 °C", "150 °C", "0 °C", "10 °C"], c: 0, e: "Por encima de 90 °C sostenidos puede frenar." },
        { t: "om", p: "¿Cuál es la causa más común de sobrecalentamiento?", o: ["El polvo", "La pila CMOS", "El monitor", "El teclado"], c: 0, e: "Tapa disipadores y ventiladores." },
        { t: "vf", p: "El calor alto y constante acorta la vida de algunas piezas.", c: true, e: "Capacitores, baterías y discos sufren." },
        { t: "om", p: "¿Qué hace un procesador que se calienta demasiado?", o: ["Reduce su velocidad o se apaga", "Se vuelve más rápido", "Borra los archivos", "Cambia de color"], c: 0, e: "Es una protección." }
      ],
      res: ["Casi toda la energía de la computadora se convierte en calor.", "Procesador y tarjeta gráfica son las piezas más calientes.", "60–85 °C con carga es normal en un procesador.", "El exceso de calor causa throttling, apagados y desgaste.", "El polvo es la causa más común de sobrecalentamiento."]
    },
    {
      id: "9-6", t: "Refrigeración", d: "Disipador, ventiladores, pasta térmica, enfriamiento líquido y flujo de aire.", min: 40,
      preg: "¿Cómo sale el calor desde un chip diminuto hasta el aire del cuarto?",
      obj: ["Explicar cómo funciona un disipador con ventilador.", "Explicar la función de la pasta térmica.", "Diseñar un buen flujo de aire en el gabinete."],
      txt: `Sacar el calor es una cadena: del chip al metal, del metal al aire y del aire fuera del gabinete. Si un eslabón falla, todo se calienta.

## 1. El disipador
Un **[[disipador]]** es una pieza de **aluminio o cobre** con muchas **aletas**. Se apoya sobre el procesador, absorbe su calor y, gracias a sus aletas, lo reparte en una gran superficie que toca el aire. Muchos llevan **tubos de calor** (*heat pipes*): tubos de cobre con un líquido que se evapora en la parte caliente y se condensa en las aletas, transportando el calor muy rápido.

## 2. La pasta térmica
Aunque parezcan lisos, el procesador y el disipador tienen **irregularidades microscópicas**. El aire que queda en esos huecos aísla el calor. La **[[pasta térmica]]** llena esos huecos y mejora muchísimo el paso del calor. Basta una capa muy fina: una gota del tamaño de un chícharo en el centro se esparce sola al apretar el disipador (lección 15.4). Con los años se seca y conviene cambiarla (lección 16.3).

## 3. Los ventiladores
Los **[[ventilador|ventiladores]]** empujan aire a través de las aletas para llevarse el calor. Los de 4 pines (PWM) permiten a la placa **ajustar su velocidad** según la temperatura: silenciosos en reposo, más rápidos con carga. Los ventiladores más grandes (120 o 140 mm) mueven la misma cantidad de aire girando más despacio, con menos ruido.

## 4. Enfriamiento líquido
En lugar de aletas sobre el chip, un **bloque** con agua (o un líquido especial) toma el calor y una bomba lo lleva a un **radiador** con ventiladores. Los sistemas «todo en uno» vienen sellados y listos. Útil para procesadores muy calientes o gabinetes con buen espacio para el radiador. No siempre es mejor que un buen disipador de aire, y tiene una bomba que puede fallar.

## 5. El flujo de aire del gabinete
El aire caliente sube, así que lo ideal es:
- **Entrada de aire fresco** por el frente (y abajo), con filtros contra el polvo.
- **Salida de aire caliente** por atrás y arriba.
- Un poco más de aire entrando que saliendo (presión positiva) ayuda a que entre menos polvo por las rendijas.
- **Cables ordenados** detrás de la placa para no bloquear el paso.

## En las laptops
No hay espacio: un tubo de calor lleva el calor del procesador y la GPU a unas aletas pequeñas junto a un ventilador delgado, que expulsa el aire por una rejilla. Por eso es tan importante no tapar las rejillas y limpiar el polvo.

?> Los ventiladores tienen una flecha en el costado que indica hacia dónde mueven el aire. Úsala al montarlos.`,
      fig: "aire", figTxt: "Entra aire fresco por el frente y sale aire caliente por atrás y arriba.",
      vida: "Una base con ventiladores para laptop o simplemente levantar la parte trasera unos centímetros ayuda a que entre más aire por abajo y baja la temperatura.",
      ej: { enun: "Un gabinete tiene 3 ventiladores al frente y 1 atrás, todos sacando aire hacia afuera. ¿Qué está mal y cómo se corrige?", pasos: ["Si todos sacan aire, no entra aire fresco por un camino ordenado.", "Los del frente deben meter aire (flecha hacia adentro).", "El de atrás debe sacar aire (flecha hacia afuera).", "Revisa también que haya filtros en la entrada."], res: "Voltear los ventiladores frontales para que metan aire: así se forma un flujo de frente a atrás." },
      act: "Observa el gabinete de una PC (o las rejillas de tu laptop) e identifica por dónde entra y por dónde sale el aire. Acerca la mano con cuidado a la salida para sentir el aire caliente.",
      err: ["Poner demasiada pasta térmica o ninguna.", "Instalar ventiladores sin mirar la dirección del aire.", "Tapar la rejilla de una laptop."],
      quiz: [
        { t: "om", p: "¿Para qué sirve la pasta térmica?", o: ["Llenar huecos microscópicos para que pase mejor el calor", "Pegar el procesador", "Lubricar el ventilador", "Aislar la electricidad del gabinete"], c: 0, e: "El aire en esos huecos aísla el calor." },
        { t: "om", p: "¿Por qué el disipador tiene aletas?", o: ["Para tener más superficie en contacto con el aire", "Por estética", "Para que pese más", "Para guardar datos"], c: 0, e: "Más superficie, más calor liberado." },
        { t: "om", p: "¿Por dónde conviene que entre el aire fresco en un gabinete?", o: ["Por el frente", "Por ningún lado", "Solo por arriba", "Por la fuente"], c: 0, e: "Y salga por atrás y arriba." },
        { t: "vf", p: "Los ventiladores de 4 pines permiten a la placa ajustar su velocidad.", c: true, e: "Control PWM." },
        { t: "om", p: "¿Qué hace un tubo de calor?", o: ["Transporta el calor rápido evaporando y condensando un líquido", "Enfría con hielo", "Mueve aire", "Guarda energía"], c: 0, e: "Es muy común en disipadores y laptops." }
      ],
      res: ["El calor va del chip al disipador, del disipador al aire y del aire afuera.", "La pasta térmica llena los huecos microscópicos.", "Los ventiladores mueven aire y la placa ajusta su velocidad.", "El enfriamiento líquido lleva el calor a un radiador.", "El aire debe entrar por el frente y salir por atrás y arriba."]
    },
    {
      id: "9-7", t: "Protección eléctrica", d: "Regulador, no-break (UPS) y supresor de picos.", min: 30,
      preg: "Se fue la luz un segundo y tu PC se apagó: perdiste tu trabajo. ¿Se puede evitar?",
      obj: ["Distinguir supresor de picos, regulador y no-break.", "Elegir la protección adecuada para un equipo.", "Actuar con seguridad durante tormentas y apagones."],
      txt: `La electricidad de la red no siempre es perfecta: hay **apagones**, **bajones** de voltaje, **picos** breves (por ejemplo, cuando vuelve la luz o cae un rayo cerca) y ruido eléctrico. La fuente de poder tolera mucho, pero no todo.

## Supresor de picos
Parece una extensión con varios contactos, pero tiene componentes que **absorben los picos de voltaje** y los desvían. Protege contra sobretensiones breves. No hace nada ante un apagón. Los buenos indican su capacidad en **joules** (más es mejor) y tienen una luz que avisa si siguen protegiendo; con el tiempo se desgastan. ¡Una extensión común **no** es un supresor!

## Regulador de voltaje
Mantiene el voltaje de salida **estable** aunque el de la red suba o baje un poco. Útil en zonas con voltaje irregular. Muchos también suprimen picos. Tampoco ayuda en un apagón.

## No-break o UPS
Un **[[UPS]]** (no-break o SAI) tiene una **batería** interna. Si se va la luz, sigue dando energía durante unos **minutos**: suficientes para **guardar y apagar** con calma. La mayoría también regula y suprime picos.

| Aparato | Picos | Voltaje inestable | Apagón |
|---|---|---|---|
| Extensión común | No | No | No |
| Supresor de picos | Sí | No | No |
| Regulador | Sí (casi siempre) | Sí | No |
| No-break (UPS) | Sí | Sí | **Sí, unos minutos** |

## Elegir un no-break
- Su capacidad se indica en **VA** y en **W**. Debe superar el consumo de lo que conectes (PC + monitor + router) con margen.
- Los contactos marcados «con batería» son para la PC y el monitor; las impresoras láser no deben ir ahí (consumen picos enormes).
- Muchos se conectan por USB y pueden **apagar la PC automáticamente** si la batería se agota.
- Su batería dura unos 3 a 5 años y se reemplaza.

## En tormentas y apagones
- En tormentas eléctricas fuertes, lo más seguro es **apagar y desenchufar** los equipos (incluido el cable del módem).
- Cuando vuelve la luz tras un apagón, espera unos minutos antes de encender: suele haber picos.
- Nunca conectes varias extensiones en cadena ni sobrecargues un contacto.

?> Para una laptop, la batería ya funciona como un no-break. Para una PC de escritorio en una zona con apagones frecuentes, un no-break es una de las mejores inversiones.`,
      fig: "fuente", figTxt: "La protección se pone entre la pared y la fuente de poder.",
      vida: "Si en tu zona la luz «parpadea» seguido, cada parpadeo puede apagar tu PC y dañar archivos abiertos. Un no-break pequeño evita perder trabajo y protege el disco.",
      ej: { enun: "Tu PC consume hasta 350 W y el monitor 30 W. ¿Qué no-break eliges entre 400 W, 600 W y 900 W?", pasos: ["Consumo total: 350 + 30 = 380 W.", "El de 400 W iría casi al límite y duraría muy poco con batería.", "El de 600 W da margen y más minutos de autonomía."], res: "El no-break de 600 W (y no conectar la impresora láser a sus contactos de batería)." },
      act: "Revisa cómo está conectada tu computadora: ¿a la pared, a una extensión común, a un supresor, a un regulador o a un no-break? Anota qué riesgos cubre y cuáles no.",
      err: ["Pensar que una extensión común protege contra picos.", "Conectar una impresora láser al no-break.", "Encender todo justo cuando regresa la luz."],
      quiz: [
        { t: "om", p: "¿Qué aparato mantiene la PC encendida unos minutos durante un apagón?", o: ["Un no-break (UPS)", "Un supresor de picos", "Una extensión", "Un regulador sin batería"], c: 0, e: "Tiene batería interna." },
        { t: "om", p: "¿Qué hace un supresor de picos?", o: ["Absorbe sobretensiones breves", "Da energía en un apagón", "Enfría la PC", "Acelera internet"], c: 0, e: "No ayuda en un apagón." },
        { t: "vf", p: "Una extensión común protege contra picos de voltaje.", c: false, e: "Solo da más contactos." },
        { t: "om", p: "¿Qué conviene hacer en una tormenta eléctrica fuerte?", o: ["Apagar y desenchufar los equipos", "Jugar en línea", "Abrir la fuente", "Conectar más extensiones"], c: 0, e: "Es lo más seguro." },
        { t: "om", p: "¿Para qué sirven los minutos de batería de un no-break?", o: ["Para guardar el trabajo y apagar con calma", "Para seguir trabajando todo el día", "Para cargar el celular", "Para nada"], c: 0, e: "Duran pocos minutos." }
      ],
      res: ["La red eléctrica tiene apagones, bajones, picos y ruido.", "Un supresor absorbe picos; un regulador estabiliza el voltaje.", "Un no-break da minutos de batería para guardar y apagar.", "Elige el no-break con margen sobre el consumo.", "En tormentas, apaga y desenchufa."]
    }
  ]
});
