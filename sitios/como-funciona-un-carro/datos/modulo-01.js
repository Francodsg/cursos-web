// M1. Qué es un carro y sus sistemas principales
registrarModulo({
  id: "m1", n: 1, nivel: 1, t: "Qué es un carro y sus sistemas principales", quizMin: 25, quizN: 15,
  obj: "Identificar los sistemas del carro, cómo se relacionan y dónde está cada componente principal.",
  acts: ["Recorrer tu carro con la lista de la lección 1.5 y marcar cada parte que encuentres.", "Abrir el cofre (lección 1.6) y señalar al menos ocho componentes.", "Localizar el VIN y la etiqueta de presiones de tu carro y decodificar el VIN con la [calculadora C16](#/calculadora/C16)."],
  sims: ["S1"], calcs: ["C12", "C16"],
  eval: "Quiz de módulo de 15 preguntas (25 min) con preguntas de señalar piezas bajo el cofre. Se aprueba con el 70 %.",
  extra: [
    { t:"sen", p:"Señala la batería en el compartimento del motor.", dia:"bajo-cofre", c:"bateria", cn:"la batería", e:"La batería suele estar a un lado del compartimento, con dos bornes: positivo (+, rojo) y negativo (−, negro).", lec:"1.6" },
    { t:"sen", p:"Señala la bayoneta (varilla para medir el aceite).", dia:"bajo-cofre", c:"bayoneta", cn:"la bayoneta", e:"La bayoneta suele tener el mango amarillo o naranja.", lec:"1.6" },
    { t:"sen", p:"Señala el depósito del líquido de frenos.", dia:"bajo-cofre", c:"liq-frenos", cn:"el depósito de frenos", e:"Está casi siempre frente al lugar del conductor, sobre el cilindro maestro.", lec:"1.6" },
    { t:"sen", p:"En la vista lateral, señala el sistema que detiene el carro.", dia:"carro-sistemas", c:"frenos", cn:"los frenos", e:"Los frenos están dentro de cada rueda.", lec:"1.2" },
    { t:"rel", p:"Relaciona cada sistema con su función:", pares:[["Refrigeración", "Mantener el motor a su temperatura ideal"], ["Escape", "Sacar y limpiar los gases quemados"], ["Suspensión", "Mantener las llantas pegadas al piso"], ["Transmisión", "Adaptar el par y la velocidad del motor"]], e:"Cada sistema tiene una tarea; juntos hacen funcionar el carro.", lec:"1.2" }
  ],
  lecciones: [
    {
      id: "1.1", e: true, t: "Qué es un carro: de la carreta al automóvil", min: 30,
      d: "Definición, Benz 1886, Bertha Benz, Ford T y la línea de montaje, el carro moderno como suma de sistemas.",
      preg: "Hace 150 años casi nadie podía viajar más de 30 km en un día. Hoy lo hacemos en 20 minutos. ¿Qué cambió?",
      obj: ["Definir qué es un automóvil y qué lo distingue de otros vehículos.", "Describir los momentos clave de su historia.", "Explicar por qué un carro moderno se estudia como un conjunto de sistemas."],
      txt: `Un **automóvil** (carro, coche o auto) es un vehículo que **se mueve por sí mismo** —eso significa «auto-móvil»— gracias a un motor que lleva a bordo, que circula por caminos con ruedas y que una persona dirige. Esa idea sencilla tardó siglos en hacerse realidad.

## De la tracción animal al motor
Durante miles de años, lo que movía a las carretas eran los caballos, los bueyes o las personas. En **1769**, el francés Nicolas-Joseph Cugnot construyó un carro de vapor para arrastrar cañones: era lento, pesado y chocó contra un muro en una de sus pruebas. El vapor funcionaba bien en los trenes, pero las calderas eran demasiado grandes para un vehículo ligero.

La clave llegó con el **motor de combustión interna**: en lugar de quemar el combustible afuera para hacer vapor, se quema **dentro** del motor. En **1876**, Nicolaus Otto perfeccionó el motor de cuatro tiempos que todavía usan casi todos los carros de gasolina (lo verás en el [módulo 3](#/modulo/m3)).

## 1886: nace el automóvil
En **1886**, el alemán [Karl Benz](#/personajes/benz) patentó su **Motorwagen**, un triciclo con motor de gasolina de menos de 1 caballo de fuerza. Se considera el primer automóvil práctico. Dos años después, su esposa **Bertha Benz** hizo algo que nadie se había atrevido: manejó más de 100 km con sus dos hijos, sin avisar a nadie, para demostrar que el invento servía. En el camino destapó un conducto de combustible con un alfiler de sombrero y compró bencina en una farmacia. Fue el primer viaje largo en automóvil de la historia y la mejor publicidad posible.

## 1908: el carro para todos
Los primeros carros eran juguetes caros para ricos. [Henry Ford](#/personajes/ford) cambió eso con el **Ford Modelo T** (1908) y, sobre todo, con la **línea de montaje móvil** (1913): en vez de que los trabajadores caminaran alrededor del carro, el carro avanzaba frente a ellos. El tiempo para armar un Modelo T bajó de unas 12 horas a menos de 2, y el precio cayó tanto que los propios obreros podían comprarlo. Se vendieron más de 15 millones.

## El carro moderno
Hoy un carro tiene entre **20 000 y 30 000 piezas**, decenas de computadoras y kilómetros de cables. Parece imposible de entender, pero se vuelve sencillo si lo divides en **sistemas**: grupos de piezas que cumplen una función. El motor, por ejemplo, no sirve de nada sin el sistema de combustible que lo alimenta, el de refrigeración que evita que se derrita, el de lubricación que impide que se trabe y el de escape que saca los gases.

> **Idea clave:** un carro es un conjunto de sistemas que trabajan juntos para convertir la energía del combustible (o de la batería) en movimiento controlado y seguro.

| Época | Hito |
|---|---|
| 1769 | Carro de vapor de Cugnot |
| 1876 | Motor de cuatro tiempos de Otto |
| 1886 | Motorwagen de Benz, primer automóvil práctico |
| 1888 | Viaje de Bertha Benz |
| 1893–1897 | Rudolf Diesel desarrolla el motor diésel |
| 1908–1913 | Ford Modelo T y línea de montaje |
| 1912 | Arranque eléctrico (adiós a la manivela) |
| 1959 | Cinturón de seguridad de tres puntos |
| 1997 | Primer híbrido de producción en masa |
| Hoy | Carros conectados, asistentes de manejo y eléctricos |

Consulta la [línea de tiempo](#/linea-de-tiempo) completa del curso.`,
      asi: `Busca en tu carro su **año modelo** (en la tarjeta de circulación o en el VIN, lección 1.8). Pregúntate qué inventos de la tabla tiene: casi seguro arranque eléctrico, cinturones de tres puntos, inyección electrónica y bolsas de aire. Si es de 1996 o más reciente (en Norteamérica; en otros países unos años después), también tiene un conector **OBD-II** bajo el tablero.`,
      ej: `**¿Cuánto cambió la potencia?** El Motorwagen de 1886 tenía unos 0,75 HP y pesaba unos 265 kg: unos **353 kg por cada HP**. Un compacto actual de 1300 kg con 120 HP tiene unos **10,8 kg por HP** (puedes comprobarlo con la [calculadora C14](#/calculadora/C14)). Es decir, cada caballo de fuerza mueve unas 33 veces menos peso. Por eso un carro actual acelera de 0 a 100 km/h en 9 o 10 segundos y el Motorwagen apenas pasaba de 16 km/h.`,
      prac: { s:"v", t:"Haz la ficha histórica de tu carro", tiempo:"15 min", h:"Tarjeta de circulación o manual del propietario.", pasos:["Anota marca, modelo y año de tu carro.", "Marca qué inventos de la tabla tiene (arranque eléctrico, cinturón de 3 puntos, inyección, bolsas de aire, OBD-II, asistentes de manejo).", "Calcula su relación peso/potencia con la [calculadora C14](#/calculadora/C14) usando los datos del manual."], obs:"Una ficha de una página que comparar con la de un compañero o familiar.", alt:"Usa un carro de ejemplo: compacto de 2018, 1250 kg y 110 HP.", calc:"C14" },
      mitos: ["«Henry Ford inventó el automóvil.» No: lo hizo **barato** y popular con la producción en serie. El primer automóvil práctico fue el de Benz.", "«Los primeros carros eran todos de gasolina.» Hacia 1900 en algunas ciudades de Estados Unidos había más carros eléctricos y de vapor que de gasolina.", "«Un carro moderno es demasiado complicado para entenderlo.» Es complicado en detalle, pero sencillo si lo estudias por sistemas."],
      taller: `Esta lección no tiene reparaciones. Pero recuerda: un carro de más de 25–30 años puede considerarse **clásico**. Si tienes uno, en el [módulo 23](#/modulo/m23) verás cómo cuidarlo y restaurarlo.`,
      res: ["Automóvil significa «que se mueve por sí mismo».", "Benz creó el primer automóvil práctico en 1886; Bertha Benz hizo el primer viaje largo en 1888.", "Ford hizo el carro accesible con la línea de montaje (1913).", "Un carro moderno tiene más de 20 000 piezas.", "Se entiende como un conjunto de sistemas que trabajan juntos."],
      q: [
        { t:"om", p:"¿Qué significa la palabra «automóvil»?", o:["Que se mueve por sí mismo", "Que se mueve con caballos", "Que usa gasolina", "Que tiene cuatro ruedas"], c:0, e:"«Auto» = por sí mismo; «móvil» = que se mueve." },
        { t:"om", p:"¿Quién patentó en 1886 el primer automóvil práctico con motor de gasolina?", o:["Karl Benz", "Henry Ford", "Rudolf Diesel", "Nicolas Cugnot"], c:0, e:"El Motorwagen de Karl Benz se considera el primer automóvil práctico." },
        { t:"vf", p:"La gran aportación de Henry Ford fue abaratar el carro gracias a la línea de montaje móvil.", c:true, e:"La línea de montaje redujo el tiempo de armado de unas 12 h a menos de 2 y bajó mucho el precio." },
        { t:"om", p:"¿Por qué Bertha Benz es importante en la historia del automóvil?", o:["Hizo el primer viaje largo y demostró que el invento servía", "Inventó el motor diésel", "Fundó una fábrica en Estados Unidos", "Inventó el volante"], c:0, e:"En 1888 manejó más de 100 km con sus hijos." },
        { t:"num", p:"Un carro pesa 1200 kg y tiene 100 HP. ¿Cuántos kg mueve cada HP?", r:12, tol:0.01, u:"kg/HP", e:"1200 / 100 = 12 kg por HP." }
      ]
    },
    {
      id: "1.2", e: true, t: "Mapa de los sistemas del carro", min: 40,
      d: "Motor, alimentación, encendido, lubricación, refrigeración, escape, transmisión, frenos, suspensión, dirección, eléctrico y carrocería.",
      preg: "Si tu carro no arranca, ¿la culpa es del motor, de la batería, del combustible o de la computadora? Para saberlo, primero hay que conocer el mapa.",
      obj: ["Nombrar los doce sistemas principales del carro y su función.", "Explicar cómo dependen unos de otros.", "Ubicar cada sistema en un diagrama del carro."],
      txt: `Piensa en el carro como en el **cuerpo humano**: tiene un corazón (el motor), pulmones (admisión y escape), sangre (el combustible y el aceite), un sistema que regula la temperatura (la refrigeración), nervios (el sistema eléctrico), un cerebro (la computadora), piernas (la transmisión y las ruedas) y reflejos (los frenos). Cada sistema tiene su función, pero ninguno trabaja solo.

{{dia:carro-sistemas|Los sistemas principales en una pickup de motor delantero y tracción trasera.}}

## Los doce sistemas
| Sistema | Función | Piezas principales | Módulo |
|---|---|---|---|
| **Motor** | Convertir la energía del combustible en giro. | Bloque, cabeza, pistones, cigüeñal, válvulas. | [M3](#/modulo/m3), [M4](#/modulo/m4) |
| **Alimentación (combustible y aire)** | Llevar la cantidad justa de combustible y aire. | Tanque, bomba, inyectores, filtro de aire, turbo. | [M5](#/modulo/m5) |
| **Encendido y control electrónico** | Encender la mezcla en el momento exacto y controlar el motor. | Bujías, bobinas, computadora (ECU), sensores. | [M6](#/modulo/m6) |
| **Lubricación** | Evitar el roce metal con metal. | Aceite, bomba, filtro, cárter. | [M7](#/modulo/m7) |
| **Refrigeración** | Mantener el motor cerca de 90 °C. | Radiador, bomba de agua, termostato, ventilador. | [M7](#/modulo/m7) |
| **Escape** | Sacar, limpiar y silenciar los gases. | Múltiple, catalizador, silenciador. | [M8](#/modulo/m8) |
| **Transmisión (tren motriz)** | Adaptar el par y la velocidad y llevarlos a las ruedas. | Embrague, caja, flechas, diferencial. | [M9](#/modulo/m9), [M10](#/modulo/m10) |
| **Frenos** | Detener el carro de forma controlada. | Pedal, cilindro maestro, discos, pastillas. | [M11](#/modulo/m11) |
| **Suspensión** | Mantener las llantas pegadas al piso y absorber los baches. | Resortes, amortiguadores, brazos. | [M12](#/modulo/m12) |
| **Dirección** | Orientar las ruedas delanteras. | Volante, columna, cremallera. | [M12](#/modulo/m12) |
| **Eléctrico** | Arrancar, cargar y alimentar todo lo eléctrico. | Batería, marcha, alternador, fusibles. | [M14](#/modulo/m14), [M15](#/modulo/m15) |
| **Carrocería y chasis** | Dar estructura, proteger y sostener todo. | Chasis o monocasco, puertas, cristales, bolsas de aire. | [M1](#/modulo/m1), [M15](#/modulo/m15) |

## Cómo dependen unos de otros
Para que el motor gire necesita **tres cosas a la vez**: aire, combustible y chispa (en el diésel, compresión en lugar de chispa). Si falta una, no arranca. Y para seguir girando necesita aceite (o se traba en minutos) y refrigeración (o se sobrecalienta).

- La **batería** alimenta la marcha que hace girar el motor al arrancar; después, el **alternador**, movido por el propio motor, recarga la batería.
- La **computadora** lee los sensores y decide cuánto combustible inyectar y cuándo dar la chispa.
- La **transmisión** toma el giro del motor y lo entrega a las ruedas; los **frenos** hacen lo contrario: convierten el movimiento en calor.
- La **suspensión**, la **dirección** y las **llantas** deciden si toda esa fuerza se convierte en movimiento seguro.

## Un ejemplo de cadena de fallas
Una banda de accesorios rota puede parecer un problema pequeño, pero en muchos motores mueve la **bomba de agua** y el **alternador**. Sin bomba, el motor se sobrecalienta; sin alternador, la batería se descarga y, al final, el carro se apaga. Conocer el mapa permite entender por qué un solo síntoma puede tener causas en otro sistema.`,
      asi: `Abre la simulación [Mapa interactivo del carro](#/simulacion/S1) y toca cada sistema. Luego, en tu carro, ubica desde afuera: el escape (atrás, abajo), las ruedas con sus frenos (detrás del rin), el tanque (del lado del tapón de gasolina) y, al abrir el cofre, el motor, la batería y el radiador (al frente).`,
      ej: `**Diagnóstico con el mapa.** El carro de Marta gira al arrancar, pero no prende. Con el mapa piensa: «Si gira, la **batería** y la **marcha** funcionan (sistema eléctrico). Faltan aire, combustible o chispa». El filtro de aire está limpio. Al girar la llave no oye el zumbido de la **bomba de combustible** durante dos segundos, como siempre. Sospecha del sistema de alimentación y lo comprueba: el fusible de la bomba está fundido. En la lección [19.8](#/leccion/19.8) verás el árbol de diagnóstico completo.`,
      prac: { s:"v", t:"Dibuja el mapa de tu carro", tiempo:"20 min", h:"Papel, lápiz y la simulación S1.", pasos:["Dibuja el contorno de tu carro visto de lado.", "Marca dónde crees que está cada uno de los doce sistemas.", "Compara tu dibujo con la simulación [S1](#/simulacion/S1) y corrige.", "Escribe junto a cada sistema una falla que podría afectarlo."], obs:"Un mapa con los doce sistemas ubicados.", sim:"S1" },
      mitos: ["«Si el carro no arranca, es la batería.» Puede ser la batería, pero también el combustible, la chispa, el inmovilizador o la computadora.", "«La suspensión solo es para ir cómodo.» Su trabajo principal es mantener las llantas pegadas al piso: afecta el frenado y la estabilidad.", "«La transmisión es solo la palanca.» La palanca es apenas el mando; la transmisión incluye embrague, caja, flechas y diferencial."],
      taller: `Cuando una falla afecta a **varios sistemas a la vez** (por ejemplo, se encienden muchos testigos al mismo tiempo), suele haber una causa común: batería débil, una mala conexión a tierra o una banda rota. Si no la encuentras con lo que ves a simple vista, conviene un diagnóstico con escáner.`,
      res: ["El carro tiene doce sistemas principales.", "El motor necesita aire, combustible y chispa (o compresión) para funcionar.", "Lubricación y refrigeración mantienen vivo al motor.", "La transmisión lleva la fuerza a las ruedas; los frenos la convierten en calor.", "Una falla en un sistema puede causar síntomas en otro."],
      q: [
        { t:"om", p:"¿Qué tres cosas necesita un motor de gasolina para arrancar?", o:["Aire, combustible y chispa", "Aceite, agua y aire", "Batería, aceite y llantas", "Combustible, frenos y chispa"], c:0, e:"Sin cualquiera de las tres no hay combustión." },
        { t:"om", p:"¿Qué sistema mantiene el motor cerca de 90 °C?", o:["Refrigeración", "Lubricación", "Escape", "Encendido"], c:0, e:"Radiador, bomba de agua, termostato y ventilador regulan la temperatura." },
        { t:"vf", p:"La función principal de la suspensión es mantener las llantas en contacto con el piso.", c:true, e:"Además da confort, pero lo primero es el agarre." },
        { t:"om", p:"Una banda de accesorios rota puede causar…", o:["Sobrecalentamiento y batería descargada", "Llantas ponchadas", "Frenos más fuertes", "Mayor potencia"], c:0, e:"En muchos motores la banda mueve la bomba de agua y el alternador." },
        { t:"rel", p:"Relaciona cada sistema con una de sus piezas:", pares:[["Frenos", "Pastillas"], ["Escape", "Catalizador"], ["Eléctrico", "Alternador"], ["Dirección", "Cremallera"]], e:"Cada pieza pertenece a un sistema." }
      ]
    },
    {
      id: "1.3", t: "Tipos de carrocería y de vehículo", min: 35,
      d: "Sedán, hatchback, SUV, crossover, pickup, van y coupé; monocasco frente a chasis de largueros.",
      preg: "¿Por qué una pickup puede cargar una tonelada y remolcar un tráiler, y un sedán del mismo tamaño no?",
      obj: ["Distinguir los tipos de carrocería más comunes.", "Explicar la diferencia entre un monocasco y un chasis de largueros.", "Relacionar el tipo de vehículo con su uso ideal."],
      txt: `La **carrocería** es la «piel» del carro y define su forma, su espacio y, en buena parte, su uso. Debajo de ella hay una **estructura** que sostiene todo: motor, suspensión, pasajeros y carga.

## Tipos de carrocería
| Tipo | Cómo es | Ventajas | Uso típico |
|---|---|---|---|
| **Sedán** | Tres volúmenes: cofre, cabina y cajuela separada. | Cómodo, silencioso, cajuela aislada. | Familia, carretera. |
| **Hatchback** | Dos volúmenes: la cajuela se abre con el vidrio trasero. | Compacto, fácil de estacionar, versátil. | Ciudad. |
| **Station wagon (familiar)** | Como un sedán con el techo prolongado hasta atrás. | Mucho espacio de carga. | Familias, viajes. |
| **SUV** | Alto, a menudo con chasis de largueros y 4x4. | Altura libre, robustez, remolque. | Caminos malos, campo. |
| **Crossover** | Aspecto de SUV pero con monocasco de carro. | Postura alta con el confort y el consumo de un carro. | Ciudad y carretera. |
| **Pickup (camioneta)** | Cabina y caja abierta de carga. | Carga pesada, remolque, robustez. | Trabajo, campo, obra. |
| **Van y minivan** | Un solo volumen alto. | Muchos asientos o mucha carga. | Familias numerosas, reparto. |
| **Coupé y convertible** | Dos puertas, techo bajo o descapotable. | Estilo, deportividad. | Placer. |

## La estructura: monocasco o chasis de largueros
**Chasis de largueros (escalera):** dos vigas de acero muy fuertes que van de adelante hacia atrás, unidas por travesaños, como una escalera. Sobre él se atornillan el motor, la suspensión y, por separado, la carrocería. Es la estructura clásica de las **pickups**, de muchos SUV y de casi todos los carros antiguos.
- Ventajas: soporta mucho peso, aguanta torsiones en terreno malo, es fácil de reparar y de modificar (por eso se restauran tanto las pickups clásicas).
- Desventajas: pesa más, el centro de gravedad queda más alto y absorbe peor la energía de un choque.

**Monocasco (carrocería autoportante):** la carrocería misma es la estructura: el piso, los postes, el techo y los refuerzos forman una «caja» de acero soldada. Es lo que usan casi todos los automóviles, hatchbacks y crossovers desde los años setenta.
- Ventajas: más ligero, más rígido para su peso, mejor manejo y menor consumo, y se pueden diseñar **zonas de deformación** que absorben los choques (lección [15.4](#/leccion/15.4)).
- Desventajas: menos capacidad de carga y remolque; una reparación estructural después de un choque es más delicada.

> **Idea clave:** si un vehículo está pensado para cargar mucho peso, remolcar o ir por terreno muy malo, suele tener chasis de largueros. Si está pensado para pasajeros, consumo y manejo, suele ser monocasco.

## Motor y tracción
Otra forma de clasificar los carros es por dónde está el motor y qué ruedas reciben la fuerza:
- **Motor delantero y tracción delantera:** lo más común en compactos y sedanes; el motor suele ir **transversal** (de lado).
- **Motor delantero y tracción trasera:** pickups, deportivos clásicos y carros de lujo; el motor va **longitudinal** (a lo largo) y una flecha cardán lleva el giro atrás.
- **4x4 y tracción integral (AWD):** las cuatro ruedas pueden recibir fuerza (lección [10.9](#/leccion/10.9)).
- **Motor trasero o central:** algunos deportivos.`,
      asi: `Agáchate a ver los costados de tu carro, por detrás de las ruedas delanteras. Si ves dos vigas gruesas que corren a lo largo bajo la carrocería, con la carrocería montada encima sobre bujes de goma, tiene **chasis de largueros**. Si el piso es una sola lámina estampada con refuerzos soldados, es **monocasco**. Para saber la tracción, mira debajo: una flecha que corre hacia atrás al centro indica tracción trasera o 4x4.`,
      ej: `**Elegir carrocería.** Rosa vive en la ciudad, maneja sola casi siempre y una vez al mes va a un pueblo por un camino de terracería en buen estado. Un hatchback o un crossover monocasco le dan bajo consumo y facilidad para estacionar; la altura del crossover le ayuda en el camino. Una pickup con chasis de largueros sería más cara de mantener y gastaría más combustible sin que la necesite. En cambio, su primo Juan carga material de construcción y remolca un tráiler: para él la pickup es la herramienta correcta.`,
      prac: { s:"v", t:"Clasifica cinco vehículos de tu calle", tiempo:"15 min", h:"Libreta.", pasos:["Elige cinco vehículos estacionados (sin tocarlos).", "Anota para cada uno el tipo de carrocería.", "Adivina si es monocasco o de chasis de largueros y qué tracción tiene.", "Comprueba tus respuestas buscando la ficha técnica de esos modelos."], obs:"Una tabla con tipo, estructura y tracción de cinco vehículos.", alt:"Hazlo con fotos de vehículos en internet." },
      mitos: ["«Un SUV y un crossover son lo mismo.» Por fuera se parecen, pero muchos SUV tienen chasis de largueros y reductora, y el crossover es un carro monocasco elevado.", "«Más pesado es siempre más seguro.» Un monocasco moderno con buenas zonas de deformación protege muy bien; el peso ayuda en choques entre vehículos, pero también alarga la frenada.", "«Toda pickup es 4x4.» Muchas son solo de tracción trasera."],
      taller: `Si un carro monocasco tuvo un choque fuerte, su estructura debe repararse en un taller de carrocería con banco de medición. Un monocasco mal enderezado puede desalinear la suspensión y proteger menos en un nuevo choque. Lo verás al revisar un carro usado en la lección [21.4](#/leccion/21.4).`,
      res: ["Los tipos más comunes son sedán, hatchback, wagon, SUV, crossover, pickup, van y coupé.", "El chasis de largueros es una «escalera» de vigas que soporta mucho peso.", "El monocasco usa la carrocería como estructura: es más ligero y absorbe mejor los choques.", "Las pickups y muchos SUV usan largueros; los carros y crossovers, monocasco.", "El motor puede ir transversal o longitudinal, y la tracción puede ser delantera, trasera o en las cuatro ruedas."],
      q: [
        { t:"om", p:"¿Qué estructura usan casi todas las pickups?", o:["Chasis de largueros (escalera)", "Monocasco", "Fibra de carbono", "Tubular de competencia"], c:0, e:"El chasis de largueros soporta mucha carga y remolque." },
        { t:"om", p:"¿Qué ventaja tiene el monocasco?", o:["Es más ligero y absorbe mejor la energía de un choque", "Carga más peso", "Es más fácil de modificar para terreno extremo", "No necesita soldadura"], c:0, e:"Permite diseñar zonas de deformación con menos peso." },
        { t:"vf", p:"Un crossover es básicamente un carro monocasco con postura elevada.", c:true, e:"Por eso consume y se maneja como un carro." },
        { t:"om", p:"En un hatchback, la cajuela…", o:["Se abre junto con el vidrio trasero", "Está separada de la cabina", "Está adelante", "No existe"], c:0, e:"Tiene dos volúmenes: la puerta trasera incluye el vidrio." },
        { t:"om", p:"En un carro con motor transversal, el motor va…", o:["De lado, de una salpicadera a la otra", "A lo largo del carro", "Detrás de los asientos", "Bajo la cajuela"], c:0, e:"Transversal significa atravesado; es lo típico en tracción delantera." }
      ]
    },
    {
      id: "1.4", t: "Cómo viaja la energía: del tanque a las ruedas", min: 35,
      d: "Química → calor → movimiento → ruedas; pérdidas y eficiencia real.",
      preg: "Cuando cargas 40 litros de gasolina, ¿cuántos de esos litros mueven de verdad el carro?",
      obj: ["Describir las transformaciones de energía en un carro de combustión.", "Explicar dónde se pierde la energía.", "Calcular de forma sencilla la eficiencia."],
      txt: `La gasolina y el diésel guardan **energía química**: al quemarse con el oxígeno del aire liberan mucho calor. Un litro de gasolina contiene unos **9 kWh** de energía, más o menos lo que gasta un refrigerador doméstico en una semana y media. El trabajo del carro es convertir esa energía en **movimiento**.

{{dia:flujo-energia|La cadena de transformaciones de la energía en un carro de combustión.}}

## La cadena de transformaciones
1. **Química → calor:** en la cámara de combustión la mezcla de aire y combustible se quema y los gases llegan a más de 2000 °C.
2. **Calor → presión → movimiento lineal:** los gases calientes se expanden y empujan el **pistón** hacia abajo.
3. **Movimiento lineal → giro:** la **biela** y el **cigüeñal** convierten el vaivén del pistón en giro, como los pedales de una bicicleta convierten el sube y baja de tus piernas.
4. **Giro → giro adaptado:** la **transmisión** cambia la relación entre las vueltas del motor y las de las ruedas.
5. **Giro → avance:** las **llantas** empujan contra el piso gracias a la fricción, y el carro avanza.

## ¿Dónde se pierde la energía?
Un motor de gasolina típico convierte solo entre el **25 y el 35 %** de la energía del combustible en trabajo útil; uno diésel, entre el **30 y el 40 %**. El resto se va así (valores aproximados para gasolina):

| Destino de la energía | Aproximado |
|---|---|
| Calor que se va por el **escape** | 30–35 % |
| Calor que se lleva el **refrigerante** (radiador) | 25–30 % |
| Fricción interna, bombas y accesorios | 5–10 % |
| Trabajo útil en el cigüeñal | 25–35 % |

Y de ese trabajo útil, todavía se pierde un poco en la transmisión (fricción de engranes y aceite, entre 5 y 15 %). Lo que llega a las ruedas se usa para vencer la **resistencia del aire**, la **resistencia a la rodadura** de las llantas, las **subidas** y para **acelerar**. Cuando frenas, la energía de movimiento se convierte otra vez en **calor** en los frenos: se pierde.

> **Idea clave:** de cada 100 litros de gasolina, solo unos 20 a 30 terminan moviendo el carro. El resto calienta el aire. Por eso manejar suave, sin acelerones ni frenadas innecesarias, ahorra tanto.

## ¿Y en un carro eléctrico?
Un motor eléctrico convierte más del **90 %** de la energía de la batería en movimiento, y al frenar puede recuperar parte de la energía (frenado regenerativo, lección [16.4](#/leccion/16.4)). Por eso un eléctrico gasta mucha menos energía por kilómetro, aunque la electricidad también tiene pérdidas al producirse y transportarse.`,
      asi: `Con el motor encendido un rato, acerca la mano (sin tocar) a la salida del escape y al frente del radiador: sentirás el calor que se pierde. Ese calor es energía del combustible que nunca llegó a las ruedas. También notarás que en invierno la calefacción del carro es «gratis»: usa precisamente ese calor sobrante del refrigerante.`,
      form: `- Energía de la gasolina: unos **9 kWh por litro** (unos 32 MJ/L); diésel: unos **10 kWh por litro**.
- **Eficiencia** = energía útil / energía del combustible × 100 %.
- Energía de movimiento: **E = ½ · m · v²** (masa en kg, velocidad en m/s, resultado en julios).`,
      ej: `**¿Cuánta energía útil hay en un tanque?** Un carro carga 40 L de gasolina: 40 × 9 = **360 kWh** de energía química. Si el motor tiene un 28 % de eficiencia, al cigüeñal llegan 360 × 0,28 ≈ **101 kWh**. Restando un 10 % de pérdidas en la transmisión, a las ruedas llegan unos **91 kWh**: apenas una cuarta parte. Los otros unos 270 kWh se fueron en calor por el escape y el radiador.`,
      prac: { s:"v", t:"Calcula la energía de tu último tanque", tiempo:"15 min", h:"El ticket de tu última carga de combustible.", pasos:["Anota cuántos litros cargaste.", "Multiplica por 9 kWh (gasolina) o 10 kWh (diésel).", "Multiplica por 0,28 (gasolina) o 0,35 (diésel) para estimar la energía útil.", "Divide el dinero que pagaste entre la energía útil para saber cuánto pagas por cada kWh que de verdad mueve el carro."], obs:"Verás que más de dos tercios de lo que pagaste se convirtió en calor.", alt:"Usa 40 L y el precio por litro de tu país." },
      mitos: ["«Un motor más grande siempre es menos eficiente.» Depende de la tecnología y del uso: un motor pequeño muy exigido puede gastar más que uno mediano relajado.", "«En neutral en las bajadas se ahorra gasolina.» En los carros con inyección, en una bajada con una marcha puesta y sin acelerar, la computadora corta la inyección (consumo casi cero); en neutral, el motor gasta para mantener el ralentí. Además, en neutral pierdes el freno de motor.", "«El calor del motor es inevitable y no importa.» Es inevitable en parte, pero recuperarlo o evitarlo es la base de los motores más eficientes y de los híbridos."],
      taller: `Si tu consumo de combustible sube de repente más de un 15 % sin cambiar tu forma de manejar, algo está desperdiciando energía: llantas bajas, frenos que se quedan pegados, un sensor de oxígeno o un termostato fallando. Revisa la lección [19.9](#/leccion/19.9).`,
      res: ["El combustible guarda energía química (unos 9 kWh por litro de gasolina).", "El motor la convierte en calor, presión, movimiento lineal y giro.", "Solo un 25–35 % (gasolina) o 30–40 % (diésel) se convierte en trabajo útil.", "La mayor parte se pierde como calor por el escape y el radiador.", "Manejar suave ahorra porque frenar convierte en calor la energía que ya pagaste."],
      q: [
        { t:"om", p:"¿Qué pieza convierte el vaivén del pistón en giro?", o:["El cigüeñal", "El radiador", "El alternador", "El volante de dirección"], c:0, e:"La biela une el pistón con el cigüeñal, que gira." },
        { t:"om", p:"¿Qué parte de la energía de la gasolina se convierte en trabajo útil en un motor típico?", o:["25–35 %", "90 %", "60–70 %", "5 %"], c:0, e:"La mayor parte se pierde como calor." },
        { t:"vf", p:"Al frenar con frenos normales, la energía del movimiento se convierte en calor y se pierde.", c:true, e:"Por eso los híbridos y eléctricos recuperan parte con frenado regenerativo." },
        { t:"num", p:"Un tanque de 50 L de gasolina tiene unos 9 kWh por litro. ¿Cuántos kWh de energía química tiene?", r:450, tol:0.01, u:"kWh", e:"50 × 9 = 450 kWh." },
        { t:"ord", p:"Ordena la cadena de transformaciones:", o:["Energía química del combustible", "Calor y presión de los gases", "Movimiento del pistón", "Giro del cigüeñal", "Giro de las ruedas"], e:"Química → calor → pistón → cigüeñal → transmisión → ruedas." }
      ]
    },
    {
      id: "1.5", t: "Partes por fuera", min: 30,
      d: "Recorrido alrededor del carro: defensas, faros, espejos, tapón de gasolina, llantas, escape y placas.",
      preg: "¿Sabes de qué lado está el tapón de gasolina de tu carro sin bajarte? (Hay un truco en el tablero).",
      obj: ["Nombrar las partes exteriores del carro.", "Explicar la función de cada una.", "Hacer un recorrido de inspección exterior."],
      txt: `Antes de abrir el cofre, conviene conocer el carro por fuera. Un mecánico experimentado siempre empieza con una **vuelta completa** alrededor del vehículo: muchas fallas se ven desde afuera (una llanta baja, una luz fundida, una fuga, un golpe).

## Al frente
- **Defensa (parachoques):** absorbe golpes pequeños. Detrás de la cubierta de plástico hay una viga metálica y espuma.
- **Parrilla:** deja pasar aire al **radiador** y al condensador del aire acondicionado.
- **Faros:** luces bajas, altas y de posición; a menudo con **luces de manejo diurno** (DRL).
- **Faros de niebla** (si tiene), abajo en la defensa.
- **Cofre (capó):** tapa del compartimento del motor; se abre con una palanca dentro de la cabina y un seguro secundario.
- **Parabrisas** y **limpiaparabrisas**, con los surtidores del líquido limpiador.

## A los lados
- **Salpicaderas (guardabarros)** y **puertas**, con sus manijas y cerraduras.
- **Espejos laterales**, a menudo con direccional integrada.
- **Postes** A (del parabrisas), B (entre puertas) y C (trasero): son parte de la estructura y protegen en una volcadura.
- **Estribos o umbrales** bajo las puertas: aquí suelen estar los **puntos de apoyo del gato**.
- **Tapón de gasolina:** detrás de una tapita. Truco: en el indicador de combustible del tablero hay una **flechita** junto al dibujo del surtidor que apunta hacia el lado del tapón.
- **Llantas y rines**, con el **freno** visible a través de los rayos del rin y los **tapones de las válvulas** de aire.

## Atrás
- **Calaveras (luces traseras):** posición, freno, reversa, direccionales y antiniebla.
- **Tercera luz de freno**, arriba, en el centro.
- **Cajuela (maletero)** o puerta trasera; en pickups, la **caja** y la **compuerta**.
- **Placa** con su luz.
- **Escape:** el tubo final del silenciador.
- **Gancho o punto de remolque** (a veces se atornilla, y el gancho viene con la herramienta).

## Abajo (sin meterse debajo)
Desde un lado, agachado, puedes ver si hay **goteos** en el piso, si algo cuelga (un tubo de escape, una protección de plástico) y el estado de los **cubrepolvos** de goma.

> **Idea clave:** una vuelta de dos minutos alrededor del carro antes de un viaje detecta muchas fallas a tiempo: llantas bajas, luces fundidas, fugas y golpes.`,
      asi: `Haz ahora la vuelta a tu carro en el sentido de las manecillas del reloj, empezando por el frente. Mira el tablero con la llave en encendido: junto al dibujo del surtidor verás un pequeño triángulo ◀ o ▶. Ese es el lado del tapón de gasolina.`,
      ej: `**Lo que encontró una vuelta de dos minutos.** Antes de salir a carretera, Diego da la vuelta a su carro. Encuentra: la llanta trasera derecha visiblemente más baja que las demás (la mide: 18 psi en lugar de 32), una mancha verde bajo el frente (refrigerante) y la calavera izquierda sin luz de freno (se lo dice su hermana al pisar el pedal). Infla la llanta y encuentra un clavo, cambia el foco y revisa el nivel de refrigerante antes de salir. Tres problemas que en carretera pudieron convertirse en un reventón, un sobrecalentamiento y un choque por alcance.`,
      prac: { s:"v", t:"Vuelta de inspección exterior", tiempo:"10 min", h:"Lista de revisión semanal ([Listas imprimibles](#/listas)), una lámpara.", pasos:["Empieza por el frente y recorre el carro en el sentido de las manecillas del reloj.", "Revisa defensas, faros, parabrisas, limpiadores, espejos, puertas, llantas, calaveras y escape.", "Agáchate a cada lado y mira si hay goteos bajo el carro.", "Con ayuda de otra persona, enciende luces, direccionales y freno, y comprueba que todas funcionen.", "Anota lo que encuentres."], obs:"Una lista de lo que está bien y lo que necesita atención.", alt:"Haz el recorrido con fotos de un carro en internet y nombra cada parte." },
      mitos: ["«Si el carro arranca, está bien.» Muchas fallas peligrosas (llantas, luces, frenos) no impiden arrancar.", "«Una gotita bajo el carro es normal.» El agua del aire acondicionado sí lo es (agua limpia, sin olor, bajo el centro del frente). Cualquier otro líquido indica una fuga: lección [19.6](#/leccion/19.6)."],
      taller: `Lleva el carro a revisión si encuentras: una llanta que se desinfla repetidamente, golpes que impiden cerrar bien una puerta o el cofre, un tubo de escape suelto o roto, o goteos de líquido de color (verde, rosa, naranja, café o rojo).`,
      res: ["Una vuelta alrededor del carro detecta muchas fallas a tiempo.", "Al frente: defensa, parrilla, faros, cofre y parabrisas.", "A los lados: puertas, espejos, postes, puntos de apoyo del gato y tapón de gasolina.", "Atrás: calaveras, tercera luz de freno, cajuela, placa y escape.", "La flechita junto al surtidor del tablero indica el lado del tapón."],
      q: [
        { t:"om", p:"¿Qué indica la flechita junto al dibujo del surtidor en el tablero?", o:["El lado del tapón de gasolina", "La dirección del viento", "Que el tanque está lleno", "La dirección de giro del motor"], c:0, e:"Apunta hacia el lado donde está el tapón." },
        { t:"om", p:"¿Para qué sirve la parrilla del frente?", o:["Para dejar pasar aire al radiador", "Para iluminar el camino", "Para guardar herramientas", "Para filtrar el combustible"], c:0, e:"El aire enfría el radiador y el condensador del aire acondicionado." },
        { t:"vf", p:"Un charco de agua limpia, sin olor, bajo el frente del carro después de usar el aire acondicionado es normal.", c:true, e:"Es condensación del aire acondicionado." },
        { t:"om", p:"¿Dónde suelen estar los puntos de apoyo del gato?", o:["En el borde inferior de la carrocería, bajo las puertas", "En la defensa", "En el cofre", "En el tubo de escape"], c:0, e:"Son refuerzos en los umbrales, detrás de las ruedas delanteras y delante de las traseras." },
        { t:"om", p:"¿Por qué es útil tener ayuda para revisar las luces de freno?", o:["Porque no puedes verlas mientras pisas el pedal", "Porque se necesita fuerza", "Porque es ilegal hacerlo solo", "Porque se calientan"], c:0, e:"Otra persona (o un reflejo en una pared de noche) te dice si encienden." }
      ]
    },
    {
      id: "1.6", e: true, t: "Bajo el cofre", min: 40,
      d: "Cómo abrir el cofre con seguridad e identificar batería, depósitos, filtro de aire, radiador, fusibles y bandas.",
      preg: "Abres el cofre y ves un laberinto de mangueras y tapones. ¿Por dónde empiezas?",
      obj: ["Abrir y asegurar el cofre correctamente.", "Identificar los componentes principales del compartimento del motor.", "Reconocer cada depósito por su tapón y su símbolo."],
      txt: `El compartimento del motor parece complicado, pero los fabricantes lo organizan para que el dueño encuentre fácilmente lo que debe revisar: los tapones que tú puedes abrir suelen ser de **colores llamativos** (amarillo, azul, negro con símbolo) y tener un **dibujo** que indica qué contienen.

## Abrir el cofre con seguridad
1. Con el carro apagado y en P (o en primera y con freno de mano), jala la **palanca del cofre**, normalmente abajo a la izquierda del conductor, con el dibujo de un carro con el cofre abierto.
2. El cofre se levanta unos centímetros. Busca con los dedos el **seguro secundario** en el centro, bajo el borde del cofre, y empújalo hacia un lado o hacia arriba.
3. Levanta el cofre y sujétalo con la **varilla** (colócala en el orificio marcado) o, si tiene **amortiguadores de gas**, déjalo subir solo.
4. Para cerrar, bájalo hasta unos 20–30 cm y déjalo caer o empújalo con la palma; **no lo aprietes desde el centro**, que se puede abollar. Comprueba que quedó trabado jalando suavemente.

{{dia:bajo-cofre|Distribución típica vista desde arriba. En tu carro el orden puede cambiar, pero los símbolos son universales.}}

## Lo que vas a encontrar
| Componente | Cómo reconocerlo |
|---|---|
| **Motor** | El bloque metálico grande, casi siempre con una cubierta de plástico encima. |
| **Tapón de llenado de aceite** | Encima del motor, con el dibujo de una **aceitera**. |
| **Bayoneta (varilla del aceite)** | Un aro o mango **amarillo o naranja** que sale del motor. |
| **Depósito de refrigerante** | Plástico translúcido con marcas MIN y MAX y un símbolo de **termómetro con olas** o de advertencia. |
| **Depósito de líquido de frenos** | Pequeño, translúcido, frente al conductor, con el símbolo de un **círculo entre paréntesis**. |
| **Depósito de los limpiadores** | Tapón azul o negro con el dibujo de un **parabrisas con chorro**. |
| **Depósito de dirección hidráulica** | (Si tiene) con el dibujo de un **volante**. |
| **Batería** | Caja con dos bornes: **+** (rojo) y **−** (negro). |
| **Caja de fusibles** | Caja negra con tapa; la tapa trae el diagrama. |
| **Caja del filtro de aire** | Caja de plástico grande con un ducto que va al motor. |
| **Radiador y ventilador** | Al frente, detrás de la parrilla. |
| **Banda de accesorios** | Correa de goma que pasa por varias poleas en un costado del motor. |

## Lo que NO debes abrir en caliente
El **tapón del radiador** o del depósito de refrigerante presurizado. Con el motor caliente, el refrigerante está a más de 90 °C y bajo presión: al abrirlo sale disparado y causa quemaduras graves.

> **Idea clave:** lo que el dueño debe revisar suele tener tapones de colores y símbolos claros. Si algo no tiene símbolo ni aparece en el manual, no lo abras.`,
      asi: `Con el motor **frío**, abre el cofre de tu carro siguiendo los cuatro pasos. Toma una foto y escribe encima el nombre de cada componente. Compárala con el dibujo del manual del propietario (sección «Compartimento del motor» o «Mantenimiento»).`,
      ej: `**El error más caro.** Laura quiere agregar líquido limpiador y vierte un litro en el primer tapón que encuentra… que era el del **refrigerante**. El limpiador tiene alcohol y detergente: hace espuma y reduce la capacidad de enfriar. Por suerte se da cuenta a tiempo, y en el taller vacían y lavan el sistema. Con los símbolos de la tabla habría visto que el depósito correcto tenía el dibujo del parabrisas con chorro.`,
      prac: { s:"v", t:"Identifica ocho componentes bajo el cofre", tiempo:"20 min", h:"Manual del propietario, lámpara, guantes.", seg:"Motor frío (al menos 1 hora apagado), llave fuera, freno de mano puesto. Cabello recogido y sin collares.", pasos:["Abre el cofre siguiendo los cuatro pasos de la lección.", "Localiza la bayoneta, el tapón de aceite, los depósitos de refrigerante, frenos y limpiadores, la batería, la caja de fusibles y el filtro de aire.", "Toma una foto y escribe encima el nombre de cada uno.", "Cierra el cofre dejándolo caer desde unos 25 cm y comprueba que quedó trabado."], obs:"Encontraste los ocho componentes y el cofre quedó bien cerrado.", alt:"Hazlo en la simulación [S1](#/simulacion/S1), vista «Bajo el cofre».", sim:"S1" },
      mitos: ["«Todos los líquidos son intercambiables si se parecen.» Nunca: cada depósito lleva un líquido específico. Equivocarse puede dañar frenos, motor o dirección.", "«El cofre se cierra apretándolo con fuerza en el centro.» Se deja caer desde poca altura; apretarlo lo abolla.", "«Si el motor tiene cubierta de plástico no hay nada que revisar.» La cubierta es decorativa y acústica; los tapones de revisión quedan siempre a la vista."],
      taller: `Si al abrir el cofre ves cables o mangueras mordidas (los roedores las muerden), líquidos salpicados por todos lados, una batería hinchada o con polvo blanco o verde abundante, u olor fuerte a gasolina, no arranques el carro y busca ayuda.`,
      res: ["El cofre se abre con la palanca interior y un seguro secundario.", "Los tapones que puede revisar el dueño tienen colores y símbolos.", "La bayoneta del aceite suele ser amarilla o naranja.", "El depósito de frenos está frente al conductor; el de refrigerante tiene marcas MIN y MAX.", "Nunca abras el sistema de refrigeración con el motor caliente."],
      q: [
        { t:"om", p:"¿Qué símbolo tiene el tapón de llenado de aceite?", o:["Una aceitera", "Un termómetro", "Un parabrisas con chorro", "Un volante"], c:0, e:"La aceitera es el símbolo universal del aceite del motor." },
        { t:"vf", p:"Se puede abrir el tapón del radiador en cualquier momento si se hace despacio.", c:false, e:"Con el motor caliente el sistema está presurizado y a más de 90 °C: espera a que esté frío.", critica:true },
        { t:"om", p:"¿Dónde suele estar el depósito del líquido de frenos?", o:["Frente al conductor, sobre el cilindro maestro", "Junto al radiador", "En la cajuela", "Bajo el asiento"], c:0, e:"Está sobre el cilindro maestro, al que empuja el pedal." },
        { t:"om", p:"¿Cómo se cierra correctamente el cofre?", o:["Dejándolo caer desde unos 20–30 cm", "Apretando fuerte con las dos manos en el centro", "Golpeándolo desde arriba con el puño", "Con la varilla puesta"], c:0, e:"Así se traba sin abollarse." },
        { t:"sen", p:"Señala el depósito de refrigerante.", dia:"bajo-cofre", c:"refrigerante", cn:"el depósito de refrigerante", e:"Es translúcido, con marcas MIN y MAX." }
      ]
    },
    {
      id: "1.7", t: "El tablero e instrumentos", min: 30,
      d: "Tacómetro, velocímetro, odómetro, temperatura, combustible; introducción a los testigos.",
      preg: "¿Por qué casi todos los testigos se encienden un momento cuando giras la llave y luego se apagan?",
      obj: ["Leer los instrumentos principales del tablero.", "Explicar el autodiagnóstico al dar contacto.", "Clasificar los testigos por color."],
      txt: `El **tablero** (también llamado cuadro de instrumentos) es la forma en que el carro te habla. Algunos instrumentos te informan todo el tiempo y otros, los **testigos**, solo se encienden cuando algo requiere tu atención.

## Los instrumentos
- **Velocímetro:** tu velocidad, en km/h (a veces también en mph). Por ley, en muchos países puede marcar algo **más** de la velocidad real, nunca menos.
- **Tacómetro:** las **revoluciones por minuto (rpm)** del motor, normalmente en miles (×1000). En ralentí, un motor de gasolina en caliente gira a unas 700–900 rpm. La **zona roja** marca el máximo que soporta.
- **Odómetro:** los kilómetros totales recorridos. El **parcial (trip)** se puede poner en cero para medir viajes o el rendimiento de un tanque.
- **Indicador de temperatura del motor:** en condiciones normales la aguja se queda **a la mitad** o un poco por debajo. Si sube hacia la H o la zona roja, el motor se está sobrecalentando: detente (lección [20.3](#/leccion/20.3)).
- **Indicador de combustible:** F (lleno) y E (vacío), con la flechita del lado del tapón.
- **Computadora de viaje** (en carros modernos): consumo promedio e instantáneo, autonomía, temperatura exterior, mantenimiento pendiente y presión de llantas.

## El autodiagnóstico al dar contacto
Al girar la llave a la posición de encendido (ON), sin arrancar, la computadora **prende casi todos los testigos** durante unos segundos para comprobar que los focos o LEDs funcionan. Al arrancar el motor deben apagarse. Si un testigo de seguridad (bolsa de aire, ABS, frenos) **no se enciende** en esta prueba, también es una falla: podría estar fundido o desconectado… o alguien lo quitó para ocultar un problema (lo verás al revisar un carro usado).

## Los colores de los testigos
| Color | Significado | Qué hacer |
|---|---|---|
| 🔴 **Rojo** | Peligro o falla grave. | Detente en cuanto sea seguro y apaga el motor si es aceite o temperatura. |
| 🟡 **Amarillo o ámbar** | Falla o aviso. | Revisa pronto; puedes seguir con precaución. |
| 🟢 **Verde** o 🔵 **azul** | Un sistema está encendido (luces, crucero, luces altas). | Solo informativo. |

Los testigos rojos más importantes son el de **presión de aceite** (una aceitera), **temperatura** (termómetro), **frenos** («!» o «BRAKE» en un círculo), **carga de la batería** (una batería) y **bolsas de aire**. El amarillo más conocido es el **Check Engine** (el dibujo de un motor). Todos están en la sección [Testigos del tablero](#/testigos).

> **Idea clave:** rojo = detente; amarillo = revisa pronto; verde o azul = informativo.`,
      asi: `Sube a tu carro, gira la llave a ON sin arrancar y **cuenta** cuántos testigos se encienden. Luego arranca y comprueba que todos se apagan en pocos segundos (el del freno de mano se queda si está puesto). Mira también a cuántas rpm queda el ralentí cuando el motor está caliente.`,
      ej: `**Leer el tablero en carretera.** Viajando a 100 km/h en quinta, el tacómetro de Sergio marca 2700 rpm y la temperatura está a la mitad. De pronto la aguja de la temperatura sube a tres cuartos. Sergio apaga el aire acondicionado, enciende la calefacción al máximo (para sacar calor del motor), reduce la velocidad y sale de la carretera en un lugar seguro. Al revisar en frío, encuentra el depósito de refrigerante casi vacío por una manguera floja. Si hubiera ignorado la aguja, pudo dañar la junta de cabeza (lección [7.7](#/leccion/7.7)).`,
      prac: { s:"v", t:"Prueba de testigos y lectura del tablero", tiempo:"10 min", h:"Tu carro y el manual (sección de instrumentos).", pasos:["Gira la llave a ON sin arrancar y cuenta los testigos que se encienden.", "Busca en el manual o en [Testigos del tablero](#/testigos) el significado de tres que no conozcas.", "Arranca y comprueba que todos se apagan.", "Con el motor caliente, anota las rpm de ralentí y la posición normal de la aguja de temperatura."], obs:"Todos los testigos se encienden en la prueba y se apagan al arrancar.", alt:"Mira un video o foto de un tablero y clasifica cada testigo por color." },
      mitos: ["«El Check Engine encendido se puede ignorar si el carro anda bien.» Puede ser algo menor, como el tapón de gasolina flojo, pero también una falla que daña el catalizador. Y si parpadea, es urgente.", "«Si la aguja de temperatura está a la mitad, el motor está frío.» La mitad es lo normal en caliente.", "«El tacómetro solo sirve en los carros estándar.» También sirve para notar un ralentí inestable o una automática que patina."],
      taller: `Acude pronto si: un testigo rojo se enciende con el motor en marcha; el Check Engine parpadea; un testigo de seguridad (bolsa de aire, ABS) se queda encendido o nunca se enciende en la prueba; o el velocímetro o el tacómetro fallan de forma intermitente.`,
      res: ["El velocímetro marca la velocidad y el tacómetro las rpm del motor.", "La temperatura normal del motor deja la aguja cerca de la mitad.", "Al dar contacto, los testigos se encienden un momento como autodiagnóstico.", "Rojo es peligro, amarillo es aviso, verde o azul es informativo.", "Un testigo de seguridad que nunca se enciende también es una falla."],
      q: [
        { t:"om", p:"¿Qué mide el tacómetro?", o:["Las revoluciones por minuto del motor", "La velocidad del carro", "Los kilómetros recorridos", "La presión del aceite"], c:0, e:"El tacómetro marca rpm, normalmente en miles." },
        { t:"om", p:"Se enciende un testigo rojo de presión de aceite mientras manejas. ¿Qué haces?", o:["Detenerte en cuanto sea seguro y apagar el motor", "Seguir hasta llegar a casa", "Acelerar para que suba la presión", "Ignorarlo si el motor suena bien"], c:0, e:"Sin presión de aceite el motor puede dañarse en minutos.", critica:true },
        { t:"vf", p:"Que el testigo de la bolsa de aire no se encienda nunca al dar contacto es buena señal.", c:false, e:"Debe encenderse unos segundos en la prueba; si nunca lo hace, el foco puede estar quitado o el sistema desconectado." },
        { t:"om", p:"¿Qué significa normalmente un testigo azul?", o:["Que un sistema está encendido, como las luces altas", "Peligro grave", "Falta de aceite", "Falla del motor"], c:0, e:"Los testigos verdes y azules son informativos." },
        { t:"om", p:"¿Dónde suele quedar la aguja de temperatura con el motor caliente y sin problemas?", o:["Cerca de la mitad", "En la H", "En la C", "Se mueve sin parar"], c:0, e:"Si sube por encima de lo normal, el motor se está sobrecalentando." }
      ]
    },
    {
      id: "1.8", t: "Manual del propietario y número VIN", min: 30,
      d: "Qué buscar en el manual; leer los 17 caracteres del VIN; etiqueta de presiones en el poste de la puerta.",
      preg: "Tu carro tiene un «número de identidad» de 17 caracteres que dice dónde se fabricó y de qué año es. ¿Sabes dónde está?",
      obj: ["Usar el manual del propietario para encontrar datos clave.", "Localizar y leer el VIN.", "Encontrar la etiqueta de presiones y capacidades."],
      txt: `Dos documentos te acompañarán todo el curso: el **manual del propietario** y el **VIN**.

## El manual del propietario
Es el libro que viene en la guantera (y casi siempre también en PDF en la página del fabricante). Es la fuente de verdad para **tu** carro: cuando este curso dé un valor de referencia, el manual manda. Busca en él:
- **Especificaciones:** tipo y cantidad de aceite (por ejemplo, 0W-20, 4,2 L), tipo de refrigerante, líquido de frenos (DOT 3 o DOT 4), aceite de la transmisión, octanaje mínimo de la gasolina.
- **Plan de mantenimiento:** intervalos de servicio para uso normal y severo.
- **Presión de llantas**, medidas de llanta permitidas y par de apriete de las tuercas.
- **Testigos del tablero** de tu modelo.
- **Fusibles:** qué protege cada uno.
- **Cómo cambiar una llanta**, dónde está el gato y sus puntos de apoyo.
- **Capacidad de carga y remolque.**

## El VIN (número de identificación vehicular)
Son **17 caracteres** (letras y números) que identifican a un vehículo de forma única en el mundo. Nunca usa las letras **I, O ni Q** para no confundirlas con 1 y 0. Está en:
- La **base del parabrisas** del lado del conductor, visible desde afuera.
- El **poste de la puerta** del conductor (en una etiqueta).
- Grabado en el **chasis** o en la carrocería.
- En la **tarjeta de circulación**, la factura y la póliza del seguro.

Todos deben **coincidir**. Si no, desconfía: puede ser un carro robado o «clonado» (lección [21.9](#/leccion/21.9)).

## Cómo se lee
| Posiciones | Nombre | Qué dice |
|---|---|---|
| 1–3 | **WMI** (identificador mundial del fabricante) | País y fabricante. Ejemplo: **3VW** = Volkswagen de México; **1G** = General Motors de Estados Unidos; **JT** = Toyota de Japón. |
| 4–8 | **VDS** (descripción del vehículo) | Modelo, carrocería, motor, sistemas de retención. Cada marca lo codifica a su manera. |
| 9 | **Dígito verificador** | Un número calculado con los demás caracteres para detectar errores o alteraciones (obligatorio en Norteamérica). |
| 10 | **Año modelo** | Una letra o número: …, **J** = 2018, **K** = 2019, **L** = 2020, **M** = 2021, **N** = 2022, **P** = 2023, **R** = 2024, **S** = 2025, **T** = 2026. El ciclo se repite cada 30 años. |
| 11 | **Planta** | La fábrica donde se ensambló. |
| 12–17 | **Número de serie** | El número único del vehículo. |

## La etiqueta del poste de la puerta
En el poste B (al abrir la puerta del conductor) suele haber una etiqueta con la **presión de las llantas** recomendada en frío, la medida de las llantas originales, el peso máximo y, a veces, el VIN y el código de color de la pintura.

> **Idea clave:** el manual dice cómo cuidar **tu** carro; el VIN dice **quién es** tu carro. Ambos se usan para comprar refacciones correctas, para el mantenimiento y para revisar un carro usado.`,
      asi: `Localiza el VIN de tu carro en la base del parabrisas y en el poste de la puerta, y compáralo con el de la tarjeta de circulación. Luego busca en el poste la etiqueta de presiones: ese es el valor que usarás en la lección [13.3](#/leccion/13.3), no el que viene grabado en el costado de la llanta (que es el máximo de la llanta).`,
      ej: `**Decodificar un VIN.** Ejemplo: **3VWFE21C04M000001**. Las posiciones 1–3, **3VW**, indican Volkswagen fabricado en México. La posición 10 es **4**: en el ciclo del VIN, 4 corresponde a **2004** (o 2034). La posición 11, **M**, es la planta, y **000001** es el número de serie. Prueba el tuyo en la [calculadora C16](#/calculadora/C16): además comprueba el dígito verificador.`,
      prac: { s:"v", t:"Localiza y decodifica el VIN de tu carro", tiempo:"15 min", h:"Tarjeta de circulación, lámpara.", pasos:["Busca el VIN en la base del parabrisas y en el poste de la puerta del conductor.", "Compáralo carácter por carácter con el de la tarjeta de circulación.", "Escríbelo en la [calculadora C16](#/calculadora/C16) y anota el país, el fabricante y el año.", "Fotografía la etiqueta de presiones del poste de la puerta."], obs:"Los VIN coinciden y el año coincide con el de los papeles.", alt:"Usa el VIN de ejemplo de la calculadora.", calc:"C16" },
      mitos: ["«La presión correcta es la que dice la llanta.» El número del costado es la presión **máxima** que soporta la llanta; la correcta para tu carro está en el poste de la puerta o en el manual.", "«Si perdí el manual, no hay forma de saber las especificaciones.» Casi todos los fabricantes lo publican gratis en su página.", "«El VIN y el número de motor son lo mismo.» Son distintos: el motor tiene su propio número grabado en el bloque."],
      taller: `Si el VIN de la carrocería no coincide con los documentos, si una etiqueta parece despegada y vuelta a pegar, o si la placa del parabrisas está rayada o tiene remaches distintos, no compres el carro sin una revisión legal en las oficinas de tu país.`,
      res: ["El manual del propietario es la fuente de verdad para tu carro.", "El VIN tiene 17 caracteres y nunca usa I, O ni Q.", "Las posiciones 1–3 indican país y fabricante; la 10, el año modelo.", "El VIN debe coincidir en el parabrisas, el poste de la puerta y los documentos.", "La presión correcta de las llantas está en la etiqueta del poste, no en la llanta."],
      q: [
        { t:"om", p:"¿Cuántos caracteres tiene un VIN moderno?", o:["17", "10", "12", "20"], c:0, e:"Desde 1981 el estándar es de 17 caracteres." },
        { t:"om", p:"¿Qué letras nunca aparecen en un VIN?", o:["I, O y Q", "A, E y U", "X, Y y Z", "B, C y D"], c:0, e:"Se evitan porque se confunden con 1 y 0." },
        { t:"om", p:"¿Qué posición del VIN indica el año modelo?", o:["La 10", "La 1", "La 9", "La 17"], c:0, e:"La posición 10; la 9 es el dígito verificador." },
        { t:"vf", p:"La presión que viene grabada en el costado de la llanta es la que debes usar siempre.", c:false, e:"Es la presión máxima de la llanta; la correcta está en el poste de la puerta o en el manual." },
        { t:"om", p:"¿Qué indican los caracteres 1 a 3 del VIN?", o:["País y fabricante", "Color", "Número de serie", "Tipo de llanta"], c:0, e:"Es el WMI, identificador mundial del fabricante." }
      ]
    }
  ]
});
