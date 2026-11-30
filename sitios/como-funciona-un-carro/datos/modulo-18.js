// M18. Mantenimiento básico que cualquiera puede hacer
registrarModulo({
  id: "m18", n: 18, nivel: 5, t: "Mantenimiento básico que cualquiera puede hacer", quizMin: 30, quizN: 20,
  obj: "Aplicar un plan de mantenimiento y hacer las tareas básicas con seguridad.",
  acts: ["Hacer la revisión semanal de 10 minutos con la [lista imprimible](#/listas/semanal) (lección 18.2).", "Cambiar el aceite y el filtro con el carro sobre rampas o torres (lección 18.4).", "Revisar o cambiar el filtro de aire y el de cabina (lección 18.5).", "Ordenar los pasos del cambio de aceite y de llanta en el [taller virtual](#/simulacion/S20).", "Crear tu plan de mantenimiento con la [calculadora C11](#/calculadora/C11) y anotarlo en [Mi garaje](#/garaje)."],
  sims: ["S20"], calcs: ["C11"],
  eval: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %.",
  extra: [
    { t:"rel", p:"Relaciona cada depósito con su líquido:", pares:[["Tapón con aceitera", "Aceite de motor"], ["Depósito con MIN/MAX y termómetro", "Refrigerante"], ["Depósito frente al conductor con símbolo (!)", "Líquido de frenos"], ["Tapón con parabrisas y chorro", "Líquido limpiaparabrisas"]], e:"Equivocarse de depósito puede causar daños graves.", lec:"18.3" },
    { t:"ord", p:"Ordena los pasos para cambiar una llanta ponchada:", o:["Orillarse, intermitentes y triángulos", "Freno de mano y calzar la rueda opuesta", "Aflojar las tuercas con la llanta en el piso", "Levantar con el gato en el punto de apoyo", "Cambiar la llanta y poner las tuercas a mano", "Bajar y apretar en cruz"], e:"Aflojar antes de levantar evita que la rueda gire.", lec:"18.6" }
  ],
  lecciones: [
    {
      id: "18.1", t: "El plan de mantenimiento", min: 35,
      d: "Servicio normal contra severo (ciudad, polvo, viajes cortos), intervalos por km y por tiempo.",
      preg: "¿Tu carro hace un «uso normal» o un «uso severo»? La respuesta puede cambiar a la mitad los intervalos de servicio.",
      obj: ["Leer el plan de mantenimiento del manual.", "Distinguir uso normal y uso severo.", "Organizar los servicios por kilometraje y por tiempo."],
      txt: `El **plan de mantenimiento** del fabricante (en el manual o en un librito aparte) dice **qué** revisar o cambiar y **cada cuánto**. Seguirlo es la forma más barata de que el carro dure mucho y no te deje tirado.

## Kilómetros o tiempo: lo que ocurra primero
Casi todos los servicios tienen dos límites: por ejemplo, «aceite cada **10 000 km o 12 meses**, lo que ocurra primero». Si manejas poco, manda el **tiempo**: el aceite se degrada, la goma de las bandas envejece y el líquido de frenos absorbe humedad aunque el carro casi no se mueva.

## Uso normal y uso severo
La mayoría de los manuales tienen **dos programas**. Muchas personas creen que hacen un uso normal, pero en realidad hacen un **uso severo**, que incluye cualquiera de estas condiciones:
- Viajes **cortos** (menos de 8–15 km) frecuentes, sobre todo en frío.
- Mucho **tráfico** con paradas y arranques, o mucho tiempo en ralentí (taxis, reparto).
- Caminos con **polvo**, tierra o arena.
- **Calor** extremo o frío extremo.
- **Remolque**, carga pesada o caminos de montaña.
- Uso como taxi, reparto o patrulla.

En uso severo los intervalos se acortan, a menudo **a la mitad** (aceite cada 5 000 km en lugar de 10 000, filtro de aire con más frecuencia, etc.).

## Lo que suele incluir el plan
| Frecuencia típica | Tareas |
|---|---|
| **Cada semana o cada carga de combustible** | Revisión de 10 minutos: niveles, llantas, luces (lección [18.2](#/leccion/18.2)) |
| **Cada 5 000–15 000 km o 6–12 meses** | Aceite y filtro; rotación de llantas; revisión de frenos, suspensión, fugas y bandas |
| **Cada 15 000–30 000 km** | Filtro de aire, filtro de cabina, revisión de alineación |
| **Cada 2 años** | Líquido de frenos |
| **Cada 40 000–100 000 km** | Bujías (según tipo), refrigerante, aceite de la transmisión, filtro de combustible (si es externo) |
| **Cada 60 000–160 000 km o 5–10 años** | Banda de tiempo (si tiene) y bomba de agua |

Los valores exactos son de **tu** manual. Usa la [calculadora C11](#/calculadora/C11) y [Mi garaje](#/garaje) para llevar la cuenta.

## Servicio en el concesionario o en un taller independiente
En muchos países, durante la **garantía** puedes hacer los servicios en un taller independiente siempre que se usen **refacciones y líquidos con la especificación correcta** y se **documente** (factura con fecha, kilometraje y lo que se hizo). Revisa las condiciones de tu garantía.

## «Afinación»: ¿qué es?
En carros antiguos, la «afinación» (puesta a punto) incluía platinos, bujías, condensador, ajuste del carburador y del tiempo. En un carro moderno con inyección, la palabra se usa de forma variable: pide siempre un **desglose** de qué incluye (bujías, filtros, limpieza del cuerpo de aceleración, revisión de códigos…).`,
      asi: `Saca el plan de mantenimiento de tu manual y decide honestamente si tu uso es normal o severo. Anota en [Mi garaje](#/garaje) el kilometraje actual y el tipo de uso: la tabla de próximos servicios se ajustará sola.`,
      ej: `**Uso severo sin saberlo.** Rocío maneja 6 km diarios en la ciudad, con mucho tráfico, y cree que su uso es normal. Su manual dice: aceite cada 10 000 km (normal) o cada 5 000 km (severo). Al revisar su aceite a los 8 000 km, está espeso y oscuro, y el motor empieza a hacer ruido de cadena al arrancar en frío. Su uso **era severo**: viajes cortos y tráfico. Desde entonces cambia el aceite cada 5 000 km o cada 6 meses.`,
      prac: { s:"v", t:"Arma tu plan de mantenimiento", tiempo:"20 min", h:"Manual del propietario, la calculadora C11, [Mi garaje](#/garaje).", pasos:["Lee el plan de mantenimiento de tu manual.", "Decide si tu uso es normal o severo con la lista de la lección.", "Introduce tu kilometraje y tu uso en la [calculadora C11](#/calculadora/C11).", "Registra tu carro en [Mi garaje](#/garaje) y anota los últimos servicios que conozcas."], obs:"Tienes una tabla con tus próximos servicios.", calc:"C11" },
      mitos: ["«Si el carro anda bien, no necesita servicio.» Muchos desgastes no se notan hasta que algo falla.", "«Si manejo poco, puedo cambiar el aceite cada dos años.» El aceite también se degrada con el tiempo.", "«Uso severo es solo para taxis.» Los viajes cortos y el tráfico ya son uso severo."],
      taller: `Lleva el plan impreso al taller y pide que te digan qué hicieron y qué encontraron, con kilometraje y fecha en la factura. Desconfía de un «paquete» que incluya cosas que el manual no pide todavía.`,
      res: ["El plan de mantenimiento indica qué hacer y cada cuánto.", "Cada servicio tiene un límite por km y por tiempo: lo que ocurra primero.", "Viajes cortos, tráfico, polvo, carga y calor son uso severo.", "En uso severo los intervalos suelen acortarse a la mitad.", "Documenta cada servicio con fecha, kilometraje y detalle."],
      q: [
        { t:"om", p:"El manual dice aceite cada 10 000 km o 12 meses. Recorres 4 000 km al año. ¿Cuándo lo cambias?", o:["A los 12 meses", "A los 10 000 km (en 2,5 años)", "Nunca", "Cada mes"], c:0, e:"Lo que ocurra primero." },
        { t:"om", p:"¿Cuál de estas condiciones es uso severo?", o:["Viajes cortos frecuentes en el tráfico", "Viajes largos por autopista", "Manejar a velocidad constante", "Estacionar en garaje"], c:0, e:"También polvo, carga, remolque y calor extremo." },
        { t:"vf", p:"En uso severo los intervalos de mantenimiento suelen acortarse.", c:true, e:"A menudo a la mitad." },
        { t:"om", p:"¿Qué servicio se hace por tiempo aunque no recorras muchos km?", o:["El cambio de líquido de frenos cada 2 años", "La rotación de llantas", "Ninguno", "La alineación"], c:0, e:"Absorbe humedad con el tiempo." },
        { t:"om", p:"¿Qué conviene pedir en la factura de cada servicio?", o:["Fecha, kilometraje y detalle de lo que se hizo", "Solo el total", "Nada", "El nombre del mecánico"], c:0, e:"Es tu historial para la garantía y la venta." }
      ]
    },
    {
      id: "18.2", e: true, t: "La revisión semanal de 10 minutos", min: 30,
      d: "Niveles, llantas, luces, limpiadores y fugas bajo el carro; lista imprimible.",
      preg: "Diez minutos a la semana pueden evitar la mayoría de las averías en el camino. ¿Qué se revisa en ese tiempo?",
      obj: ["Hacer una revisión rápida y ordenada del carro.", "Detectar a tiempo los problemas más comunes.", "Convertir la revisión en un hábito."],
      txt: `Una revisión corta y regular detecta **a tiempo** llantas bajas, fugas, luces fundidas y niveles bajos, que son la causa de muchas averías y accidentes. Hazla **una vez a la semana** o cada vez que cargas combustible, y siempre **antes de un viaje**.

## La ronda en 10 minutos
**1. Alrededor del carro (2 min)** — lección [1.5](#/leccion/1.5)
- Llantas: ¿alguna se ve más baja? ¿Cortes, chichones o clavos?
- Carrocería: golpes nuevos, piezas sueltas.
- Debajo: ¿manchas o goteo en el piso donde se estaciona?

**2. Presión de llantas (3 min)** — lección [13.3](#/leccion/13.3)
- Con el manómetro, en frío, las cuatro (y la refacción una vez al mes).

**3. Bajo el cofre, motor frío (3 min)** — lección [18.3](#/leccion/18.3)
- **Aceite:** bayoneta entre las marcas.
- **Refrigerante:** entre MIN y MAX.
- **Líquido de frenos:** entre MIN y MAX.
- **Limpiaparabrisas:** lleno.
- **Dirección hidráulica** (si tiene).
- Vistazo a la **batería** (bornes limpios y firmes) y a las **bandas** y mangueras (grietas, humedad).

**4. Luces y limpiadores (2 min)**
- Bajas, altas, posición, direccionales, intermitentes, freno (con ayuda o con el reflejo en una pared), reversa.
- Plumas del limpiaparabrisas y chorro del lavador.

**5. Dentro del carro**
- Testigos: se encienden en la autoprueba y se apagan al arrancar.
- Freno: el pedal se siente firme.
- Kit de emergencia completo (lección [20.1](#/leccion/20.1)).

## Anota lo que encuentres
Un pequeño cuaderno en la guantera o la bitácora de [Mi garaje](#/garaje): «nivel de aceite un poco bajo, agregué 0,25 L», «llanta trasera izquierda a 27 psi otra vez». Las **tendencias** (algo que se repite) son la mejor pista de un problema que empieza: una llanta que siempre pierde aire tiene un clavo; un nivel que baja cada semana es una fuga o un consumo.

## Antes de un viaje largo
Además de la ronda: revisa la **refacción**, la herramienta, las **plumas**, el **aire acondicionado**, que el **servicio** no esté vencido, y la presión de llantas para **carga completa** si vas cargado.

Imprime y usa la [lista de revisión semanal](#/listas/semanal).`,
      asi: `Haz ahora la ronda completa en tu carro con un cronómetro. La primera vez tardarás más; con la práctica, cabrá en 10 minutos. Pon un recordatorio semanal en tu teléfono.`,
      ej: `**Diez minutos que evitaron un viaje arruinado.** Antes de salir de vacaciones, Ernesto hace la ronda: la llanta trasera derecha está a 22 psi (las demás a 32) y tiene un tornillo clavado; el líquido limpiaparabrisas está vacío y una luz de freno no enciende. Lo resuelve en una hora (reparación de la llanta, líquido y un foco). En carretera, con 300 kg de equipaje, esa llanta baja se habría sobrecalentado.`,
      prac: { s:"v", t:"Haz la revisión semanal completa", tiempo:"15 min", h:"Manómetro, lámpara, trapo, la [lista semanal](#/listas/semanal).", seg:"Motor frío para revisar niveles; carro estacionado con freno de mano.", pasos:["Da la vuelta al carro revisando llantas, carrocería y el piso.", "Mide la presión de las cuatro llantas.", "Revisa aceite, refrigerante, frenos y limpiaparabrisas.", "Revisa luces y limpiadores con ayuda.", "Anota todo en la lista o en [Mi garaje](#/garaje)."], obs:"Completaste la lista y anotaste lo que requiere atención.", alt:"Hazla en el carro de un familiar o repasa la lista en voz alta." },
      mitos: ["«Revisar el carro cada semana es exagerado.» Diez minutos evitan muchas averías.", "«El tablero avisa de todo.» No avisa de llantas un poco bajas, luces de freno fundidas ni la mayoría de los niveles.", "«Solo hay que revisar antes de viajes largos.» Las fallas también ocurren en la ciudad."],
      taller: `Si en la revisión encuentras algo que se repite (una llanta que siempre está baja, un nivel que siempre falta) o una fuga, llévalo a revisar: es el momento barato de repararlo.`,
      res: ["Revisa una vez a la semana y antes de cada viaje.", "Llantas, niveles, luces, limpiadores y piso bajo el carro.", "Los niveles se revisan con el motor frío.", "Anota lo que encuentres: las tendencias revelan problemas.", "Usa la lista imprimible de revisión semanal."],
      q: [
        { t:"om", p:"¿Cada cuánto conviene hacer la revisión rápida del carro?", o:["Una vez a la semana o al cargar combustible", "Una vez al año", "Solo cuando falla", "Cada 50 000 km"], c:0, e:"Y siempre antes de un viaje." },
        { t:"om", p:"Una llanta siempre está unos psi más baja que las demás. ¿Qué indica?", o:["Una fuga lenta, por ejemplo un clavo", "Que es normal", "Que la llanta es nueva", "Que hace frío"], c:0, e:"Las tendencias revelan problemas." },
        { t:"vf", p:"El tablero avisa de una luz de freno fundida en todos los carros.", c:false, e:"Muchos carros no lo hacen: hay que revisarlas." },
        { t:"om", p:"¿Con el motor cómo se revisan los niveles?", o:["Frío", "Caliente y acelerando", "Encendido en reversa", "Da igual"], c:0, e:"Sobre todo el refrigerante." },
        { t:"om", p:"¿Qué revisas además antes de un viaje largo?", o:["La refacción, la herramienta y la presión para carga completa", "Solo el radio", "El color de la pintura", "Nada más"], c:0, e:"Y que el servicio no esté vencido." }
      ]
    },
    {
      id: "18.3", e: true, t: "Revisar y rellenar fluidos", min: 40,
      d: "Aceite, refrigerante, frenos, dirección, embrague y limpiadores: qué líquido va en cada depósito.",
      preg: "Echar el líquido equivocado en un depósito puede costar desde nada hasta un motor. ¿Sabes qué va en cada uno?",
      obj: ["Identificar cada depósito y su líquido.", "Revisar los niveles correctamente.", "Rellenar con seguridad y sin mezclar líquidos."],
      txt: `{{dia:bajo-cofre|Repasa dónde está cada depósito: los símbolos son universales.}}

## Tabla de fluidos
| Depósito | Cómo reconocerlo | Cómo revisar | Con qué rellenar |
|---|---|---|---|
| **Aceite de motor** | Tapón con **aceitera**; bayoneta amarilla | Bayoneta, en piso plano, 5–10 min apagado (o según el manual) | Aceite de la **viscosidad y norma** del manual (lección [7.3](#/leccion/7.3)) |
| **Refrigerante** | Depósito translúcido con MIN/MAX, símbolo de termómetro o advertencia | **En frío**, entre MIN y MAX | El **tipo** de refrigerante del manual, premezclado o 50/50 con agua destilada |
| **Líquido de frenos** | Depósito pequeño frente al conductor, símbolo **(!)** | Entre MIN y MAX, sin abrir | **DOT** que indica el tapón; de un envase nuevo |
| **Embrague hidráulico** | Junto al de frenos o compartido | Entre MIN y MAX | El mismo líquido de frenos |
| **Dirección hidráulica** | Tapón con un **volante** | Marcas frío/caliente en la bayoneta del tapón | El líquido o ATF del manual |
| **Limpiaparabrisas** | Tapón con **parabrisas y chorro** | Visual o con su varilla | Agua y limpiador (anticongelante en clima frío) |
| **ATF** | Bayoneta roja o naranja (si tiene) | Motor caliente y encendido, según el manual (lección [10.10](#/leccion/10.10)) | El ATF de la especificación exacta |

## Cómo rellenar sin problemas
1. **Identifica dos veces** el depósito: lee el símbolo y el texto del tapón.
2. **Limpia** el tapón y alrededor antes de abrir, para que no caiga tierra (sobre todo en el de frenos).
3. Usa un **embudo limpio**, uno distinto para cada tipo de líquido.
4. Agrega **poco a poco** y vuelve a medir: es fácil pasarse.
5. **Cierra bien** el tapón.
6. Limpia los derrames: el líquido de frenos daña la pintura; el refrigerante es tóxico; el aceite en el escape humea y huele.

## Qué hacer si el nivel baja
- **Aceite:** un consumo pequeño puede ser normal; si baja más de 1 L cada 2 000–3 000 km o hay manchas, revisa (lección [19.9](#/leccion/19.9)).
- **Refrigerante:** no debería bajar. Si baja, hay una fuga o un consumo interno.
- **Líquido de frenos:** baja **un poco** con el desgaste de las pastillas. Si baja rápido, hay una fuga: **urgente**. No te limites a rellenar: averigua por qué bajó.
- **Dirección:** si baja, hay una fuga en mangueras o en la cremallera.

## Errores que salen caros
- **Limpiador en el depósito del refrigerante** (hace espuma).
- **Aceite de motor en el depósito de frenos** (hincha los sellos de goma de todo el sistema: hay que cambiar muchas piezas) 🔴.
- **Agua en el depósito de frenos.**
- **Refrigerante en el depósito del limpiador** (tóxico rociado sobre el parabrisas y la gente).
- **Gasolina en un diésel** o al revés (lección [4.4](#/leccion/4.4)).
Si te equivocas, **no arranques** el carro (o no pises el freno) y pide ayuda: vaciar el depósito a tiempo evita daños mayores.`,
      asi: `Con el motor frío, recorre cada depósito de tu carro, lee su símbolo y su tapón, revisa el nivel y anota qué líquido exacto lleva cada uno (de la etiqueta del tapón o del manual). Pega esa lista dentro del cofre o guárdala en la guantera.`,
      ej: `**El aceite en el depósito de frenos.** Un ayudante de taller, con prisa, rellena el depósito de frenos con aceite de motor. Los sellos de goma del cilindro maestro, los calipers y el módulo del ABS se **hinchan** en pocos días y el pedal se pone extraño. La reparación incluyó lavar el sistema y cambiar muchos componentes: cientos de veces más caro que un frasco de líquido DOT 4. Leer el tapón dos veces lo habría evitado.`,
      prac: { s:"v", t:"Revisa todos los niveles y haz tu lista de líquidos", tiempo:"20 min", h:"Trapo, lámpara, manual, embudo limpio, los líquidos correctos si hay que rellenar.", seg:"Motor frío; no abras el sistema de refrigeración en caliente; guantes.", pasos:["Localiza cada depósito y lee su símbolo y su tapón.", "Revisa cada nivel según la tabla.", "Si algún nivel está bajo, rellena con el líquido correcto, poco a poco.", "Haz una lista con el líquido exacto de cada depósito y guárdala en la guantera."], obs:"Todos los niveles quedan entre las marcas y tienes tu lista de líquidos.", residuos:"Limpia los derrames y guarda los envases cerrados lejos de niños.", alt:"Identifica los depósitos en la simulación [S1](#/simulacion/S1), vista «Bajo el cofre».", sim:"S1" },
      mitos: ["«Si falta líquido de frenos, basta con rellenar.» Hay que averiguar por qué bajó.", "«Cualquier aceite sirve para rellenar.» Usa la viscosidad y la norma del manual.", "«El limpiaparabrisas puede ser solo agua.» En frío se congela y limpia peor."],
      taller: `Si pusiste un líquido en el depósito equivocado, no arranques el motor ni pises el freno y llama a un taller. Si un nivel baja de forma repetida, hay una fuga o un consumo que hay que diagnosticar.`,
      res: ["Cada depósito tiene un símbolo y un líquido específico.", "Limpia el tapón, usa un embudo limpio y rellena poco a poco.", "El refrigerante se revisa en frío; el ATF, normalmente caliente y con el motor encendido.", "Un nivel que baja es una pista: averigua la causa.", "Un líquido equivocado puede causar daños graves: no arranques y pide ayuda."],
      q: [
        { t:"om", p:"¿Qué símbolo tiene el depósito del líquido de frenos?", o:["Un círculo con (!)", "Una aceitera", "Un volante", "Un parabrisas con chorro"], c:0, e:"Normalmente está frente al conductor." },
        { t:"om", p:"¿Qué pasa si echas aceite de motor en el depósito de frenos?", o:["Se hinchan los sellos de goma de todo el sistema", "Nada", "Frena mejor", "Se limpia el sistema"], c:0, e:"Es una avería muy cara.", critica:true },
        { t:"vf", p:"El nivel del líquido de frenos baja un poco a medida que se gastan las pastillas.", c:true, e:"Pero si baja rápido, hay una fuga." },
        { t:"om", p:"¿Qué haces antes de abrir el depósito de frenos?", o:["Limpiar el tapón y alrededor", "Encender el motor", "Agitar el carro", "Nada"], c:0, e:"La suciedad no debe entrar al sistema." },
        { t:"rel", p:"Relaciona el error con su consecuencia:", pares:[["Limpiador en el refrigerante", "Hace espuma y enfría peor"], ["Aceite en el depósito de frenos", "Sellos hinchados"], ["Gasolina en un diésel", "Daña la bomba de alta presión"]], e:"Lee siempre el tapón antes de rellenar." }
      ]
    },
    {
      id: "18.4", e: true, t: "Cambio de aceite y filtro paso a paso", min: 50,
      d: "Herramientas, motor tibio, tapón, empaque, filtro, cantidad, revisión de fugas, reinicio del indicador, desecho.",
      preg: "El cambio de aceite es el mantenimiento más importante y uno de los que más puedes hacer tú. ¿Cómo se hace bien?",
      obj: ["Preparar el carro y las herramientas para un cambio de aceite seguro.", "Cambiar el aceite y el filtro paso a paso.", "Comprobar el trabajo y desechar los residuos."],
      txt: `## Lo que necesitas
- El **aceite** correcto (viscosidad y norma del manual) en la **cantidad** con filtro, más medio litro de margen.
- **Filtro de aceite** nuevo de la referencia correcta (y su empaque o anillo O si es de cartucho).
- **Empaque (arandela) nuevo** del tapón de drenaje.
- Dado o llave de **6 puntas** del tamaño del tapón, **llave de filtro**, **torquímetro**.
- **Recipiente** de drenaje de suficiente capacidad, **embudo**, trapos, guantes de nitrilo, lentes.
- **Rampas** o **gato y torres** (si hace falta llegar al tapón y al filtro desde abajo).

## Paso a paso
1. **Calienta el motor** unos 2–5 minutos (el aceite tibio fluye mejor y arrastra la suciedad), y apágalo. **No lo calientes del todo**: el aceite y el escape pueden quemar.
2. Estaciona en **piso plano**, freno de mano, P o primera, **calzas**.
3. Si necesitas espacio, sube el carro a **rampas** o colócalo sobre **torres** (lección [17.2](#/leccion/17.2)). Nunca bajo el gato solo.
4. Abre el cofre y **afloja el tapón de llenado** (para que el aceite baje parejo y sin hacer vacío).
5. Coloca el recipiente bajo el **tapón de drenaje** del cárter, un poco desplazado hacia donde saldrá el chorro.
6. Con guantes y lentes, **afloja el tapón** con el dado de 6 puntas; termina de sacarlo **a mano**, empujándolo hacia la rosca, y retíralo rápido. Deja escurrir **10–15 minutos**.
7. **Cambia el filtro:** coloca el recipiente debajo, aflójalo con la llave de filtro y sácalo a mano (sale aceite). Comprueba que el **empaque viejo** salió con el filtro (si queda pegado al motor y pones el nuevo encima, habrá una fuga grande).
8. Unta un poco de **aceite nuevo** en el empaque del filtro nuevo. Atorníllalo **a mano** hasta que el empaque toque y luego **3/4 de vuelta más** (o lo que diga el filtro). No lo aprietes con la llave de forma exagerada.
9. Limpia el asiento del tapón, pon la **arandela nueva** y atornilla el tapón a mano; apriétalo con **torquímetro** al par del manual (típicamente 25–45 N·m). Un tapón demasiado apretado arruina la rosca del cárter.
10. Baja el carro (si lo subiste).
11. Con el embudo, vierte el aceite nuevo, **un litro menos** de la capacidad indicada. Espera un minuto y mide con la bayoneta. Completa poco a poco hasta el nivel correcto. Cierra el tapón de llenado.
12. **Arranca** el motor y déjalo 1 minuto: el testigo de aceite debe **apagarse en pocos segundos**. Revisa con la lámpara que no haya **fugas** en el tapón y el filtro.
13. Apaga, espera 5 minutos y **vuelve a medir**; completa si hace falta (el filtro se llenó).
14. **Reinicia el indicador de servicio** (procedimiento en el manual).
15. Anota fecha, kilometraje, aceite y filtro en [Mi garaje](#/garaje).
16. Lleva el aceite usado y el filtro (escurrido) a un **centro de acopio** (lección [17.6](#/leccion/17.6)).

Practica el orden en el [taller virtual](#/simulacion/S20).

## Errores comunes
- Olvidar poner el aceite nuevo (el motor se daña en segundos): por eso conviene dejar el tapón de llenado abierto y una nota en el volante mientras trabajas.
- Doble empaque en el filtro.
- Pasarse de aceite.
- Apretar de más el tapón o el filtro.
- Usar un aceite con otra viscosidad.`,
      asi: `Busca en el manual: la capacidad de aceite **con filtro**, la viscosidad y norma, el par del tapón de drenaje y dónde están el tapón y el filtro (en algunos carros el filtro se cambia desde arriba). Agáchate y localiza el tapón de drenaje en el cárter sin meterte bajo el carro.`,
      ej: `**El doble empaque.** Al cambiar el filtro, Luis no se da cuenta de que el empaque del filtro viejo se quedó pegado al motor y atornilla el nuevo encima. Al arrancar, el aceite sale a presión entre los dos empaques: en 30 segundos un litro de aceite en el piso y el testigo de presión encendido. Apaga de inmediato (bien hecho), quita el filtro, retira el empaque viejo, coloca el nuevo y repone el aceite. Por eso se revisa **siempre** que el empaque viejo salió.`,
      prac: { s:"a", t:"Cambia el aceite y el filtro", tiempo:"1 hora", h:"Aceite y filtro correctos, arandela del tapón, dado de 6 puntas, llave de filtro, torquímetro, recipiente, embudo, trapos, guantes, lentes, rampas o gato y torres, calzas.", seg:"Motor tibio, no caliente. Piso plano, freno de mano y calzas. Si subes el carro, usa rampas o torres: nunca te metas bajo el carro sostenido solo por el gato. Lentes y guantes.", pasos:["Calienta el motor 2–5 min, apágalo y prepara el carro y las herramientas.", "Sube el carro a rampas o sobre torres si lo necesitas.", "Afloja el tapón de llenado; drena el aceite quitando el tapón de drenaje.", "Cambia el filtro comprobando que salió el empaque viejo; unta aceite en el nuevo y apriétalo a mano.", "Coloca el tapón con arandela nueva y apriétalo con torquímetro.", "Baja el carro, llena con el aceite correcto y mide con la bayoneta.", "Arranca, comprueba que se apaga el testigo y que no hay fugas; vuelve a medir y reinicia el indicador."], obs:"Nivel correcto, sin fugas y testigo de aceite apagado.", residuos:"Aceite y filtro escurrido a un centro de acopio o taller.", alt:"Ordena los pasos en el [taller virtual](#/simulacion/S20) y observa un cambio en un taller.", sim:"S20" },
      mitos: ["«Hay que drenar con el motor muy caliente.» Basta tibio; muy caliente quema.", "«El filtro se puede cambiar cada dos cambios de aceite.» Cámbialo siempre: retiene la suciedad.", "«Más aceite protege más.» Pasarse hace espuma y daña sellos y catalizador."],
      taller: `Si no tienes rampas o torres, si el tapón está redondeado o la rosca dañada, o si tu carro requiere procedimientos especiales (algunos filtros de cartucho, carros sin bayoneta), haz el cambio en el taller y pide ver la botella del aceite.`,
      res: ["Prepara aceite, filtro, arandela y herramientas antes de empezar.", "Motor tibio, piso plano, calzas, y rampas o torres si hace falta.", "Revisa que el empaque viejo del filtro salió; aprieta el filtro a mano.", "Aprieta el tapón con torquímetro y llena poco a poco midiendo.", "Revisa fugas, el testigo y el nivel final; desecha los residuos correctamente."],
      q: [
        { t:"ord", p:"Ordena los pasos principales del cambio de aceite:", o:["Calentar un poco el motor y preparar el carro", "Drenar el aceite quitando el tapón", "Cambiar el filtro", "Colocar el tapón con arandela nueva", "Llenar con aceite nuevo y medir", "Arrancar y revisar fugas"], e:"Siempre con el carro seguro y la bayoneta al final." },
        { t:"om", p:"¿Qué debes comprobar al quitar el filtro viejo?", o:["Que su empaque salió con él", "Que es de color negro", "Que pesa mucho", "Nada"], c:0, e:"Un doble empaque causa una fuga grande." },
        { t:"vf", p:"El filtro de aceite nuevo se aprieta con mucha fuerza usando la llave de filtro.", c:false, e:"A mano hasta que el empaque toque y unos 3/4 de vuelta más." },
        { t:"om", p:"¿Por qué se llena con un litro menos de la capacidad y luego se completa?", o:["Para no pasarse del nivel correcto", "Para ahorrar aceite", "Porque el motor no aguanta todo", "Por costumbre"], c:0, e:"Es fácil pasarse." },
        { t:"om", p:"Al arrancar tras el cambio, el testigo de aceite no se apaga. ¿Qué haces?", o:["Apagar de inmediato y revisar nivel y fugas", "Acelerar", "Esperar 10 minutos", "Ignorarlo"], c:0, e:"Sin presión de aceite el motor se daña.", critica:true }
      ]
    },
    {
      id: "18.5", t: "Filtro de aire y filtro de cabina", min: 30,
      d: "Ubicación, cuándo cambiarlos, sentido de montaje.",
      preg: "Hay dos filtros de aire en tu carro: uno para el motor y otro para ti. ¿Sabes dónde está cada uno?",
      obj: ["Localizar y revisar el filtro de aire del motor y el de cabina.", "Cambiarlos correctamente.", "Saber cuándo cambiarlos."],
      txt: `## Filtro de aire del motor
Protege al motor del polvo (lección [5.5](#/leccion/5.5)).
- **Dónde:** en una caja de plástico en el compartimento del motor, unida al ducto de admisión. Se abre con broches o tornillos.
- **Cuándo cambiarlo:** según el manual (a menudo cada 15 000–30 000 km), **antes** en caminos con polvo o en ciudades contaminadas. Revísalo en cada cambio de aceite.
- **Cómo saber si está sucio:** míralo contra una luz fuerte: si casi no pasa luz, está muy sucio; también si tiene hojas, insectos o está roto o deformado.

### Cambio (🟢, 10 minutos)
1. Motor apagado.
2. Abre los broches o tornillos de la caja. Si hay un sensor (MAF) o mangueras unidas a la tapa, ten cuidado de no tirar de sus cables.
3. Saca el filtro viejo **fijándote en su posición** (la cara de los pliegues, flechas, borde de goma).
4. Limpia el interior de la caja con un trapo húmedo (no soples hacia el ducto del motor: la tierra entraría al motor).
5. Coloca el nuevo **en la misma posición**, bien asentado en todo su borde.
6. Cierra la caja asegurándote de que **sella** en todo el contorno (si queda un hueco, entra aire sin filtrar).

## Filtro de cabina (de polen)
Filtra el aire que entra a la **cabina** por la ventilación y el aire acondicionado: polvo, polen, hollín y, en algunos (de **carbón activado**), olores.
- **Dónde:** casi siempre **detrás de la guantera** (se desmonta la guantera soltando unos topes laterales) o bajo el cofre, frente al parabrisas, bajo una rejilla.
- **Cuándo cambiarlo:** cada 15 000–20 000 km o cada año; antes si hay mucho polen o polvo, si notas **poco aire**, **mal olor** o los vidrios se **empañan** con facilidad.
- **Cambio (🟢, 10–15 minutos):**
  1. Vacía la guantera y suelta sus topes o el amortiguador para que baje por completo (el manual lo explica).
  2. Abre la tapa del alojamiento del filtro.
  3. Saca el filtro viejo con cuidado (cae suciedad) y fíjate en la **flecha** de flujo de aire («AIR FLOW» o una flecha) y su posición.
  4. Coloca el nuevo con la flecha en el **mismo sentido** (normalmente hacia abajo o hacia atrás, según el carro).
  5. Cierra la tapa y monta la guantera.

Un filtro de cabina muy tapado hace que el ventilador sople poco, que el A/C enfríe peor y que haya mal olor por humedad y hongos.`,
      asi: `Localiza la caja del filtro de aire en tu motor y, en el manual, la ubicación del filtro de cabina (busca «filtro de polen», «filtro de aire acondicionado» o «filtro de cabina»). Anota las referencias de ambos filtros en [Mi garaje](#/garaje) para comprarlos fácilmente.`,
      ej: `**El A/C que no soplaba.** El aire acondicionado del carro de Daniela casi no sopla en la velocidad baja y huele a humedad. Ella piensa que hay que recargar el gas. Antes, revisa el **filtro de cabina** detrás de la guantera: está negro, lleno de hojas y con moho. Lo cambia en 10 minutos (con uno de carbón activado) y el aire vuelve a salir con fuerza y sin olor.`,
      prac: { s:"v", t:"Revisa o cambia el filtro de aire y el de cabina", tiempo:"30 min", h:"Filtros nuevos de la referencia correcta (si toca cambiarlos), destornillador, trapo, lámpara, manual.", seg:"Motor apagado. No arranques el motor sin el filtro de aire.", pasos:["Abre la caja del filtro de aire, saca el filtro y revísalo contra la luz.", "Limpia la caja con un trapo húmedo y coloca el filtro (o uno nuevo) en la misma posición; cierra bien.", "Vacía y baja la guantera según el manual y saca el filtro de cabina.", "Revisa su estado y coloca el nuevo con la flecha en el sentido correcto.", "Monta la guantera y prueba la ventilación en todas las velocidades."], obs:"Ambos filtros quedan bien asentados y el aire de la cabina sale con fuerza.", alt:"Busca en el manual en línea de tu modelo cómo se accede al filtro de cabina." },
      mitos: ["«El filtro de cabina no existe en mi carro.» Casi todos los carros modernos lo tienen; a veces nadie lo ha cambiado nunca.", "«Si el A/C sopla poco, falta gas.» A menudo es el filtro de cabina tapado.", "«Golpear el filtro de aire lo deja como nuevo.» Quita lo superficial, pero los poros siguen tapados."],
      taller: `Si después de cambiar el filtro de cabina sigue habiendo mal olor, pide una limpieza del evaporador del A/C. Si la caja del filtro de aire está rota, cámbiala: deja entrar polvo al motor.`,
      res: ["El filtro de aire protege al motor; el de cabina, a los ocupantes.", "El de aire está en una caja bajo el cofre; el de cabina, a menudo detrás de la guantera.", "Revísalos en cada cambio de aceite y cámbialos según el manual o antes con polvo.", "Monta cada filtro en la misma posición y con la flecha en el sentido correcto.", "Un filtro de cabina tapado da poco aire, mal olor y vidrios empañados."],
      q: [
        { t:"om", p:"¿Dónde suele estar el filtro de cabina?", o:["Detrás de la guantera o bajo la rejilla del parabrisas", "En el tanque", "En el escape", "En la cajuela"], c:0, e:"El manual indica cómo acceder." },
        { t:"om", p:"El aire de la cabina sopla poco y huele a humedad. ¿Qué revisas primero?", o:["El filtro de cabina", "El aceite", "Las bujías", "Las llantas"], c:0, e:"Suele estar tapado." },
        { t:"vf", p:"Se puede arrancar el motor sin el filtro de aire un rato sin problema.", c:false, e:"Entraría polvo abrasivo al motor." },
        { t:"om", p:"¿Qué indica la flecha del filtro de cabina?", o:["El sentido del flujo de aire", "La fecha", "La marca", "El lado de arriba siempre"], c:0, e:"Debe quedar en el mismo sentido que el viejo." },
        { t:"om", p:"¿Cómo se limpia la caja del filtro de aire?", o:["Con un trapo húmedo, sin soplar hacia el ducto del motor", "Soplando con aire hacia el motor", "Con agua a presión", "Con gasolina"], c:0, e:"La tierra no debe entrar al motor." }
      ]
    },
    {
      id: "18.6", e: true, t: "Cambiar una llanta ponchada", min: 40,
      d: "Lugar seguro, triángulos, aflojar antes de levantar, apriete en cruz, refacción temporal y su límite de velocidad.",
      preg: "Es la reparación de emergencia más común. ¿Podrías hacerla de noche, en una carretera, sin ayuda?",
      obj: ["Elegir un lugar seguro y señalizar.", "Cambiar una llanta en el orden correcto.", "Conocer los límites de la refacción temporal."],
      txt: `## 1. Primero, la seguridad
- Al notar la ponchadura, **sujeta el volante**, no frenes de golpe y **oríllate** con calma en un lugar **plano, firme y lejos del tráfico**: una calle lateral, un estacionamiento, un acotamiento amplio. Si no lo hay, avanza **despacio** con las intermitentes aunque se dañe el rin (lección [20.2](#/leccion/20.2)).
- Enciende las **intermitentes**; ponte el **chaleco reflejante**; coloca los **triángulos** (a unos 50 m atrás en ciudad y 100–150 m en carretera, o lo que indique la ley de tu país).
- Que todos los pasajeros **bajen** y esperen **lejos del tráfico**, detrás de la barrera si la hay.
- Freno de mano, P o primera, y **calza** la rueda diagonalmente opuesta (con las calzas del kit o una piedra grande).
- En autopista sin acotamiento seguro: **no** cambies la llanta en el carril; pide asistencia.

## 2. Saca lo necesario
Refacción, **gato**, **llave de tuercas**, llave de la **tuerca de seguridad** (si la tienes), guantes y lámpara. Revisa a ojo que la refacción tenga aire.

## 3. Afloja ANTES de levantar
Con la llanta todavía en el piso (así no gira), quita el tapón del rin si lo tiene y **afloja cada tuerca media vuelta** en sentido contrario al reloj. Si están muy duras, pisa el brazo de la llave con el pie (apoyado en el carro, con cuidado de no resbalar) o usa un tubo, sin perder el equilibrio.

## 4. Levanta
Coloca el gato en el **punto de apoyo** más cercano a la rueda (manual, lección [17.2](#/leccion/17.2)) y levanta hasta que la llanta despegue unos **3–5 cm** (la llanta inflada necesita más altura que la ponchada). Recuerda: el gato solo sirve para levantar; **no metas ninguna parte del cuerpo bajo el carro** (para trabajar debajo hacen falta torres o rampas).

## 5. Cambia la llanta
- Quita las tuercas por completo y guárdalas juntas (en el tapón del rin, por ejemplo).
- Retira la llanta ponchada (jálala hacia ti) y acuéstala **bajo el carro** junto al punto de apoyo como respaldo.
- Monta la refacción alineando los orificios con los birlos.
- Pon las tuercas **a mano** (con el lado cónico hacia el rin) y apriétalas un poco **en cruz**.

## 6. Baja y aprieta
- Baja el carro hasta que la llanta **toque el piso** y apriétalas firme **en cruz** (lección [17.4](#/leccion/17.4)).
- Baja por completo, quita el gato y da una última pasada en cruz.
- Guarda la llanta ponchada, la herramienta, los triángulos y las calzas.

## 7. Después
- Revisa la **presión** de la refacción en cuanto puedas.
- **Refacción temporal (galleta):** angosta, a menudo a **60 psi**, máximo **80 km/h** y distancias cortas: solo para llegar a la llantera. Puede afectar al ABS y al control de estabilidad; en AWD, revisa el manual.
- Repara o cambia la llanta ponchada lo antes posible y haz que **revisen el apriete** con torquímetro.

Practica el orden en el [taller virtual](#/simulacion/S20).

## Alternativas
- **Kit de reparación** (sellador y compresor): muchos carros sin refacción lo traen. Sirve para pinchazos pequeños en la banda, no para cortes en el costado ni llantas reventadas.
- **Llantas run-flat:** permiten llegar al taller sin cambiarlas (lección [13.4](#/leccion/13.4)).
- **Asistencia vial** del seguro o del club de automóviles.`,
      asi: `Saca la herramienta de tu carro y revisa: ¿está el gato, la llave de tuercas y la llave de seguridad? ¿Dónde está la refacción y qué presión tiene? ¿Es de tamaño completo o temporal? Lee en el manual el procedimiento de tu carro (algunos tienen la refacción bajo el carro, colgada de un cable).`,
      ej: `**Un cambio de noche, bien hecho.** A Carmen se le poncha una llanta de noche en una carretera. Se orilla en la entrada de una gasolinera cerrada, enciende las intermitentes, se pone el chaleco y coloca el triángulo. Saca a sus hijos a un lugar seguro, lejos del camino. Afloja las tuercas con la llanta en el piso, levanta con el gato en el punto de apoyo, cambia la llanta y aprieta en cruz. En 25 minutos está de vuelta en la carretera, a 70 km/h con la galleta, hasta la siguiente llantera.`,
      prac: { s:"a", t:"Ensaya un cambio de llanta en casa", tiempo:"45 min", h:"El gato y la llave del carro, la refacción, calzas, guantes, lámpara, chaleco, triángulos, manual.", seg:"Hazlo en piso plano y firme, con freno de mano y calzas. El gato solo levanta: no metas manos, pies ni cuerpo bajo el carro; para trabajar debajo se usan torres o rampas. Con alguien con experiencia la primera vez.", pasos:["Prepara la zona: freno de mano, P o primera, calza la rueda opuesta y coloca el triángulo para practicar.", "Saca la refacción y la herramienta y revisa la presión de la refacción.", "Afloja las tuercas media vuelta con la llanta en el piso.", "Levanta con el gato en el punto de apoyo hasta que la llanta despegue.", "Quita la llanta, móntala de nuevo (o la refacción) y pon las tuercas a mano.", "Baja hasta que toque el piso y aprieta en cruz; baja por completo y da la pasada final.", "Guarda todo y revisa el apriete con torquímetro."], obs:"Lo hiciste en el orden correcto y la rueda quedó bien apretada.", alt:"Ordena los pasos en el [taller virtual](#/simulacion/S20).", sim:"S20" },
      mitos: ["«Las tuercas se aflojan con el carro levantado.» La rueda giraría: se aflojan con la llanta en el piso.", "«Con la galleta se puede viajar normal.» Máximo 80 km/h y distancias cortas.", "«Es seguro cambiar una llanta en el carril si pones las intermitentes.» Busca un lugar fuera del tráfico o pide asistencia."],
      taller: `Lleva la llanta ponchada a repararla con un **parche por dentro** (no solo un tapón externo). Si el daño está en el costado o el hombro, cámbiala. Pide revisar el apriete de las tuercas con torquímetro.`,
      res: ["Primero la seguridad: lugar seguro, intermitentes, chaleco, triángulos y pasajeros lejos.", "Afloja las tuercas antes de levantar.", "El gato en el punto de apoyo; nada del cuerpo bajo el carro.", "Aprieta en cruz con la llanta en el piso.", "La galleta: máximo 80 km/h y solo hasta la llantera."],
      q: [
        { t:"om", p:"¿Cuándo se aflojan las tuercas al cambiar una llanta?", o:["Con la llanta todavía en el piso", "Con el carro levantado", "Después de quitar la llanta", "Nunca"], c:0, e:"Así la rueda no gira." },
        { t:"om", p:"¿A qué velocidad máxima se usa normalmente la refacción temporal?", o:["80 km/h", "180 km/h", "Sin límite", "20 km/h"], c:0, e:"Solo para llegar a la llantera." },
        { t:"vf", p:"Al cambiar una llanta, es seguro meter la mano bajo el carro sostenido por el gato.", c:false, e:"Nunca: el gato puede resbalar.", critica:true },
        { t:"om", p:"¿Qué haces con los pasajeros mientras cambias la llanta en carretera?", o:["Que bajen y esperen lejos del tráfico", "Que se queden dentro", "Que ayuden en el carril", "Que se acuesten bajo el carro"], c:0, e:"Su seguridad es lo primero." },
        { t:"om", p:"¿Cómo se repara correctamente una ponchadura en la banda?", o:["Con un parche por dentro", "Solo con un tapón externo siempre", "Con cinta", "No se repara nunca"], c:0, e:"El costado no se repara." }
      ]
    },
    {
      id: "18.7", t: "Limpiadores, focos y fusibles", min: 35,
      d: "Cambiar plumas, focos comunes y fusibles con el amperaje correcto.",
      preg: "Un foco de freno fundido o unas plumas que no limpian pueden causarte una multa… o un choque. ¿Los puedes cambiar tú?",
      obj: ["Cambiar las plumas del limpiaparabrisas.", "Cambiar focos comunes.", "Cambiar fusibles correctamente."],
      txt: `Son tres tareas sencillas (🟢) que resuelven muchos problemas cotidianos.

## Plumas del limpiaparabrisas
**Cuándo:** cada 6–12 meses, o si dejan rayas, saltan, chirrían o tienen la goma agrietada.
**Cómo:**
1. Busca la **medida** de cada pluma (conductor, pasajero y trasera; suelen ser distintas) en el manual o en el catálogo de la tienda, y el **tipo de enganche**.
2. **Levanta el brazo** del limpiaparabrisas con cuidado (en algunos carros hay que ponerlos en «posición de servicio» desde el interruptor; mira el manual).
3. Pon un **trapo grueso** sobre el parabrisas: si el brazo se cae sin pluma, el metal puede **romper el vidrio**.
4. Presiona la pestaña del enganche y desliza la pluma vieja fuera del gancho.
5. Engancha la nueva hasta oír el clic y baja el brazo con suavidad.
6. Prueba con el lavaparabrisas.

**Consejo:** limpia la goma de vez en cuando con un trapo húmedo y limpia el parabrisas: dura más y limpia mejor.

## Focos
Muchos focos se cambian sin herramientas; otros requieren quitar piezas (a veces hasta la defensa o el faro completo: entonces mejor el taller). Revisa el manual: suele explicar el cambio de cada foco y su **tipo** (H4, H7, 9005, W5W, P21W, 7443…).
**Pasos generales:**
1. Luces apagadas y llave fuera; espera a que el foco se enfríe (los halógenos queman).
2. Accede por detrás del faro (cofre abierto) o de la calavera (desde la cajuela, quitando una tapa o tornillos).
3. Gira el **portafoco** un cuarto de vuelta y sácalo; desconecta el conector si hace falta.
4. Saca el foco y coloca el nuevo del **mismo tipo**. **No toques el vidrio** de los halógenos con los dedos (lección [15.1](#/leccion/15.1)).
5. Monta todo y **prueba** la luz antes de cerrar.
**Ojo:** los faros de **xenón** trabajan con alto voltaje al encender (🔴) y muchos **LED** de fábrica no se cambian como un foco: llévalos al taller.

## Fusibles
Cuando algo eléctrico deja de funcionar de golpe (la toma de 12 V, el radio, una luz), revisa primero su fusible (lección [14.5](#/leccion/14.5)):
1. Llave en OFF.
2. Busca en la tapa de la caja o en el manual qué fusible protege ese circuito.
3. Sácalo con las **pinzas** de la caja y míralo a contraluz.
4. Si está fundido, cámbialo por uno del **mismo amperaje** (mismo color).
5. Si el nuevo se funde enseguida, hay un **corto**: no pongas uno mayor; llévalo al taller.

Ten en la guantera un **juego de fusibles** del tipo de tu carro y algunos focos de repuesto (freno, direccional y bajas).`,
      asi: `Busca en el manual: las medidas de tus plumas, los tipos de focos (faros, freno, direccionales, placa) y dónde están las cajas de fusibles y sus pinzas. Revisa la goma de tus plumas: ¿está agrietada o endurecida?`,
      ej: `**La multa evitable.** Un agente detiene a Mario por una luz de freno fundida. Al llegar a casa, revisa el manual: la calavera tiene una tapa en la cajuela; gira el portafoco, cambia el foco P21W por uno nuevo y comprueba con su hija que encienda. Le costó lo que un refresco y 5 minutos. Desde entonces, en la revisión semanal prueba las luces de freno.`,
      prac: { s:"v", t:"Cambia las plumas (o un foco o un fusible)", tiempo:"20 min", h:"Plumas, focos o fusibles de repuesto correctos, trapo grueso, pinzas de fusibles, guantes, manual.", seg:"Luces apagadas y llave fuera; deja enfriar los focos. Pon un trapo bajo el brazo del limpiaparabrisas.", pasos:["Elige una tarea: plumas, un foco o un fusible.", "Busca en el manual el procedimiento y el repuesto exacto.", "Haz el cambio siguiendo los pasos de la lección.", "Prueba que funcione (limpiadores con el lavador, la luz encendida o el accesorio del fusible)."], obs:"La pieza nueva funciona correctamente.", alt:"Revisa el estado de las plumas y localiza las cajas de fusibles." },
      mitos: ["«Las plumas solo se cambian cuando se rompen.» Con la goma endurecida ya limpian mal.", "«Cualquier foco que entre sirve.» Debe ser del tipo indicado; otros pueden fundir el conector o deslumbrar.", "«Si se funde un fusible, pon uno más grande.» Puede provocar un incendio."],
      taller: `Lleva el carro al taller si cambiar un foco requiere quitar la defensa o el faro, si los faros son de xenón o LED de fábrica, o si un fusible se funde una y otra vez.`,
      res: ["Cambia las plumas cada 6–12 meses; protege el parabrisas con un trapo al cambiarlas.", "Usa el tipo de foco exacto y no toques el vidrio de los halógenos.", "Los faros de xenón y muchos LED son trabajo de taller.", "Cambia los fusibles por otros del mismo amperaje.", "Lleva en la guantera fusibles y focos de repuesto."],
      q: [
        { t:"om", p:"¿Por qué se pone un trapo sobre el parabrisas al cambiar las plumas?", o:["Para que el brazo no rompa el vidrio si se cae", "Para limpiarlo", "Por estética", "Para que no se moje"], c:0, e:"El brazo tiene un resorte fuerte." },
        { t:"om", p:"¿Por qué no se toca el vidrio de un foco halógeno?", o:["La grasa de la piel lo hace fundirse antes", "Porque está frío", "Porque da descargas", "No pasa nada"], c:0, e:"Crea un punto caliente." },
        { t:"vf", p:"Un fusible fundido se cambia por otro del mismo amperaje.", c:true, e:"Mismo color, mismo amperaje.", critica:true },
        { t:"om", p:"¿Qué faros conviene dejar al taller?", o:["Los de xenón y muchos LED de fábrica", "Los halógenos siempre", "Ninguno", "Los de la placa"], c:0, e:"El xenón usa alto voltaje al encender." },
        { t:"om", p:"¿Cada cuánto conviene cambiar las plumas?", o:["Cada 6–12 meses", "Cada 10 años", "Nunca", "Cada semana"], c:0, e:"Antes si dejan rayas o saltan." }
      ]
    },
    {
      id: "18.8", t: "Revisar y limpiar la batería", min: 30,
      d: "Bornes, sulfato, sujeción, prueba de voltaje.",
      preg: "Una batería que muere sin aviso casi siempre dio señales. ¿Cuáles?",
      obj: ["Revisar el estado de la batería.", "Mantener limpios y firmes los bornes.", "Saber cuándo reemplazarla."],
      txt: `La batería es una de las causas más comunes de que un carro no arranque. Un poco de atención cada pocos meses evita sorpresas.

## Revisión visual (🟢)
- **Bornes y terminales:** limpios, sin polvo blanco, verde o azul (sulfato), y **firmes** (no deben girar con la mano).
- **Sujeción:** la batería no debe moverse; la vibración la daña.
- **Carcasa:** sin grietas, fugas ni **hinchazón** (una batería hinchada o que huele a huevo podrido está dañada: 🔴 no la cargues ni le pases corriente).
- **Cables:** sin grietas, sin cobre expuesto ni corrosión que suba por el cable.
- **Fecha:** busca la fecha de fabricación o instalación. A partir de los **3 años** (2–3 en climas muy calurosos), hazle una **prueba de carga** cada año.
- En baterías con tapones, el nivel del electrolito (se rellena solo con **agua destilada**, con lentes y guantes).

## Prueba de voltaje
Con un multímetro, en reposo (tras 1–2 horas apagado): 12,6 V o más = bien cargada; 12,4 V = 75 %; 12,2 V o menos = descargada (lección [14.6](#/leccion/14.6)). Muchas tiendas de baterías hacen gratis una **prueba de carga** con un probador, que es mucho más confiable.

## Limpiar los bornes (🟡)
Sigue la práctica de la lección [14.2](#/leccion/14.2): **negativo primero** al desconectar, limpiar con cepillo y bicarbonato con agua, **positivo primero** al conectar, y una capa de grasa dieléctrica.

## Señales de una batería que se va
- El motor **gira más lento** al arrancar, sobre todo en frío.
- Las luces del tablero **parpadean** o bajan al dar marcha.
- Necesitaste **pasar corriente** recientemente.
- El sistema **start-stop** deja de funcionar (muchos carros lo desactivan cuando la batería está débil).
- La batería tiene más de **4–5 años**.

## Cuidarla
- Evita los viajes **muy cortos** constantes o compénsalos con un viaje largo semanal.
- Si el carro va a estar **parado** más de dos o tres semanas, conecta un **cargador de mantenimiento** inteligente o desconecta el negativo (sabiendo que se borrarán algunas memorias).
- No dejes accesorios encendidos con el motor apagado.

## Cambiar la batería
Cámbiala por una del **mismo tamaño, polaridad y tipo** (convencional, EFB o AGM) y al menos los mismos **CCA**. En muchos carros modernos hace falta **registrarla** con un escáner y, a veces, hay que conservar la memoria con una fuente auxiliar. En otros, después de cambiarla hay que reinicializar ventanas, el reloj o el código del radio. La batería vieja se entrega para **reciclaje**.`,
      asi: `Abre el cofre y revisa tu batería: bornes, sujeción, carcasa y la fecha (en una etiqueta o un código estampado). Si tienes multímetro, mide el voltaje en reposo por la mañana y anótalo en [Mi garaje](#/garaje).`,
      ej: `**La batería avisó.** Durante dos semanas, el carro de Lorena tarda un poco más en arrancar por las mañanas y el start-stop ya no apaga el motor en los semáforos. La batería tiene 5 años. En la tienda le hacen una prueba de carga: le queda un 45 % de su capacidad de arranque. La cambia ese mismo día. Una semana después llegó una ola de frío: con la batería vieja, probablemente no habría arrancado.`,
      prac: { s:"a", t:"Revisa y limpia la batería", tiempo:"25 min", h:"Lentes, guantes, cepillo para bornes, bicarbonato y agua, trapo, llave para las terminales, grasa dieléctrica, multímetro (opcional).", seg:"Motor apagado y llave fuera; lentes y guantes; nada de chispas ni llamas; desconecta primero el negativo. No trabajes en una batería hinchada o con fuga.", pasos:["Revisa bornes, sujeción, carcasa, cables y fecha.", "Si tienes multímetro, mide el voltaje en reposo.", "Si hay sulfato, desconecta el negativo y luego el positivo.", "Limpia bornes y terminales con el cepillo y el bicarbonato; seca.", "Conecta el positivo y luego el negativo; aprieta y aplica grasa dieléctrica."], obs:"Bornes limpios y firmes, batería bien sujeta y voltaje anotado.", alt:"Revisa solo visualmente y pide una prueba de carga gratuita en una tienda de baterías." },
      mitos: ["«Una batería da aviso solo con el testigo del tablero.» El testigo indica falla de carga, no batería débil.", "«El voltaje basta para saber si está bien.» La prueba de carga es mucho más confiable.", "«Cualquier batería del mismo tamaño sirve.» Debe ser del mismo tipo (AGM o EFB) en carros con start-stop."],
      taller: `Si la batería está hinchada, gotea o huele a huevo podrido, no la manipules: llévala al taller o a la tienda. En carros modernos, pide que **registren** la batería nueva con escáner si el fabricante lo exige.`,
      res: ["Revisa bornes, sujeción, carcasa, cables y fecha de la batería.", "12,6 V en reposo indica carga completa; la prueba de carga es más confiable.", "Arranque lento, luces que bajan y start-stop inactivo son señales de una batería débil.", "Usa un cargador de mantenimiento si el carro estará parado.", "Cámbiala por una del mismo tipo y regístrala si el carro lo pide."],
      q: [
        { t:"om", p:"¿Qué señal indica que la batería se está debilitando?", o:["El motor gira más lento al arrancar", "El motor gira más rápido", "Las llantas pierden aire", "El aceite se oscurece"], c:0, e:"Sobre todo en las mañanas frías." },
        { t:"om", p:"La batería está hinchada. ¿Qué haces?", o:["No cargarla ni pasarle corriente y llevarla a cambiar", "Pasarle corriente", "Golpearla", "Ignorarlo"], c:0, e:"Puede explotar.", critica:true },
        { t:"vf", p:"El sistema start-stop puede dejar de funcionar cuando la batería está débil.", c:true, e:"El carro lo desactiva para asegurar el arranque." },
        { t:"om", p:"¿A partir de qué edad conviene hacer una prueba de carga anual?", o:["Unos 3 años", "6 meses", "15 años", "Nunca"], c:0, e:"Antes en climas muy calurosos." },
        { t:"om", p:"El carro estará parado un mes. ¿Qué conviene?", o:["Conectar un cargador de mantenimiento inteligente", "Dejar las luces encendidas", "Quitar el aceite", "Nada"], c:0, e:"O desconectar el negativo." }
      ]
    },
    {
      id: "18.9", t: "Bujías: revisar y cambiar", min: 45,
      d: "Motor frío, calibración, par de apriete, no cruzar la rosca; cuándo dejarlo al taller.",
      preg: "Cambiar bujías es sencillo en muchos motores… y una pesadilla si se cruza una rosca. ¿Cómo se hace sin riesgo?",
      obj: ["Elegir las bujías correctas.", "Cambiar las bujías con seguridad.", "Saber cuándo dejar el trabajo al taller."],
      txt: `Ya viste cómo funciona y cómo se «lee» una bujía en la lección [6.1](#/leccion/6.1). Aquí, el cambio completo.

## Cuándo cambiarlas
Según el manual: las de cobre cada 20 000–40 000 km; las de **platino o iridio**, cada **60 000–120 000 km**. Antes si hay fallos de encendido, arranque difícil o más consumo.

## Las bujías correctas
Usa **exactamente** la referencia del manual (o su equivalente directo): mismo **tamaño de rosca**, **largo de rosca**, **asiento** (cónico o con arandela), **grado térmico** y **calibración**. Las de iridio y platino vienen calibradas de fábrica: **no** les ajustes el electrodo con fuerza (el electrodo fino se rompe).

## Paso a paso (motor con bobina por cilindro)
1. **Motor completamente frío** (al menos 2–3 horas). En cabezas de aluminio, quitar bujías en caliente puede dañar la rosca.
2. Desconecta el **negativo** de la batería (recomendado).
3. Quita la cubierta del motor si la tiene.
4. Trabaja **un cilindro a la vez** para no confundir conectores.
5. Desconecta el conector de la bobina (presiona la pestaña) y saca la bobina girándola un poco mientras jalas.
6. **Sopla o aspira** la suciedad del pozo de la bujía: si cae arena al cilindro al quitar la bujía, raya el motor.
7. Con el **dado de bujías** (con goma interior) y una extensión, afloja la bujía. Si se siente muy dura o «chirría», detente: aplica un poco de lubricante penetrante, espera y vuelve a intentar con suavidad; si no cede, déjalo al taller.
8. Saca la bujía y obsérvala (lección [6.1](#/leccion/6.1)).
9. Comprueba la calibración de la nueva con un calibrador de alambre (si el manual lo indica).
10. **Coloca la bujía nueva a mano**: un truco es usar un tramo de manguera de goma en la punta de la bujía para girarla; si se atasca, no fuerces: sácala y vuelve a empezar. Una rosca **cruzada** en la cabeza es una reparación cara.
11. Aprieta con **torquímetro** al par del fabricante (a menudo 18–30 N·m en aluminio) o, si no tienes, según las instrucciones de la caja (por ejemplo, 1/2 o 2/3 de vuelta después de asentar en bujías con arandela nueva).
12. Coloca la bobina (algunos fabricantes recomiendan una pizca de **grasa dieléctrica** en la funda) y su conector hasta oír el clic.
13. Repite en cada cilindro, conecta la batería y arranca: el motor debe funcionar suave, sin temblores ni testigos.

## Motores con cables y distribuidor
Igual, pero cambia los cables **uno por uno** para respetar el **orden de encendido** (lección [4.2](#/leccion/4.2)), y revisa los cables por si tienen grietas o la funda está quemada.

## Cuándo dejarlo al taller
- Si las bujías traseras de un **V6 transversal** requieren desmontar el múltiple de admisión.
- Si no tienes **torquímetro** o dado de bujías.
- Si una bujía está **trabada** o la rosca parece dañada.
- En **diésel** no hay bujías de chispa: las **bujías incandescentes** se cambian distinto y pueden romperse dentro de la cabeza (trabajo de taller).`,
      asi: `Busca en el manual la referencia de tus bujías, su intervalo de cambio, la calibración y el par de apriete. Mira si tu motor tiene bobinas encima de cada bujía o cables, y si las bujías son accesibles (4 en línea: fácil; V6 transversal: las de atrás, difíciles).`,
      ej: `**La rosca cruzada.** Andrés cambia las bujías de su carro con prisa y aprieta la última con la matraca desde el principio. Se siente dura, pero sigue apretando. La bujía entró **chueca** y destrozó la rosca de la cabeza de aluminio. Solución: reparar la rosca con un inserto especial (en el mejor caso, sin desmontar la cabeza). Colocar las bujías a mano las primeras vueltas lo habría evitado.`,
      prac: { s:"a", t:"Cambia las bujías (motor 4 en línea accesible)", tiempo:"1 hora", h:"Bujías correctas, dado de bujías, extensión, matraca, torquímetro, calibrador, aire comprimido o aspiradora, grasa dieléctrica, lentes y guantes.", seg:"Motor completamente frío. Batería desconectada (negativo primero). Un cilindro a la vez. Si una bujía no cede, detente.", pasos:["Desconecta el negativo de la batería y quita la cubierta del motor.", "Retira la bobina del cilindro 1 y limpia el pozo de la bujía.", "Afloja y saca la bujía; revisa su aspecto.", "Coloca la nueva a mano las primeras vueltas y apriétala con torquímetro.", "Coloca la bobina y su conector.", "Repite en cada cilindro, conecta la batería y arranca."], obs:"El motor arranca y funciona suave, sin testigos.", residuos:"Bujías viejas a reciclaje de metales.", alt:"Observa el cambio en un taller o lee el procedimiento del manual de servicio." },
      mitos: ["«Hay que ajustar la calibración de las bujías de iridio.» Vienen calibradas; doblar el electrodo las daña.", "«Cuanto más apretada, mejor sella.» Un exceso de par daña la rosca de la cabeza.", "«Se pueden quitar las bujías en caliente para ahorrar tiempo.» Con cabezas de aluminio se puede dañar la rosca."],
      taller: `Deja el cambio al taller si requiere desmontar el múltiple, si una bujía está trabada o si tu motor es diésel (bujías incandescentes). Si una rosca se daña, existen insertos de reparación que un taller instala.`,
      res: ["Usa la referencia exacta de bujía del manual.", "Trabaja con el motor frío y un cilindro a la vez.", "Limpia el pozo antes de quitar la bujía.", "Coloca la nueva a mano y aprieta con torquímetro.", "Si algo se resiste, detente y lleva el carro al taller."],
      q: [
        { t:"om", p:"¿Por qué se limpia el pozo de la bujía antes de quitarla?", o:["Para que no caiga suciedad al cilindro", "Para que brille", "Para enfriarla", "No hace falta"], c:0, e:"La arena raya el cilindro." },
        { t:"om", p:"¿Cómo se coloca la bujía nueva?", o:["A mano las primeras vueltas, luego con torquímetro", "Con la matraca desde el principio", "Con un martillo", "Con la pistola de impacto"], c:0, e:"Así no se cruza la rosca." },
        { t:"vf", p:"Las bujías de iridio se deben calibrar doblando el electrodo con fuerza.", c:false, e:"Vienen calibradas; el electrodo fino se rompe." },
        { t:"om", p:"¿Cuándo conviene dejar el cambio de bujías al taller?", o:["Si hay que desmontar el múltiple o una bujía está trabada", "Siempre que el motor sea de 4 cilindros", "Nunca", "Si hace sol"], c:0, e:"Evita daños caros." },
        { t:"om", p:"¿Cada cuánto se cambian normalmente las bujías de iridio?", o:["Cada 60 000–120 000 km", "Cada 5 000 km", "Nunca", "Cada mes"], c:0, e:"Consulta el manual." }
      ]
    },
    {
      id: "18.10", t: "Bandas y mangueras", min: 30,
      d: "Grietas, tensión, ruidos; banda de tiempo (dejarla al taller).",
      preg: "Una banda de goma de pocos pesos mueve el alternador, la bomba de agua y el aire acondicionado. ¿Qué pasa si se rompe?",
      obj: ["Inspeccionar la banda de accesorios y las mangueras.", "Reconocer cuándo cambiarlas.", "Distinguir la banda de accesorios de la banda de tiempo."],
      txt: `## La banda de accesorios (serpentina)
Una banda de goma con **canales** (estrías) que, desde la polea del cigüeñal, mueve: el **alternador**, la **bomba de agua** (en muchos motores), el **compresor del A/C** y la **bomba de la dirección hidráulica** (si tiene). Un **tensor automático** (con resorte) la mantiene tensa.

### Si se rompe
- Se enciende el **testigo de batería** (sin alternador).
- Si mueve la bomba de agua: el motor se **sobrecalienta** en minutos.
- Si mueve la dirección hidráulica: la dirección se pone **dura**.
Detente y revisa en cuanto notes alguno de estos síntomas.

### Revisarla (🟢, motor apagado)
- **Grietas** entre los canales (unas pocas grietas finas pueden ser normales en bandas viejas de neopreno; muchas o profundas, no).
- **Trozos faltantes**, bordes deshilachados, **brillo** (cristalizada) o desgaste en los canales.
- **Ruidos:** un **chillido** al arrancar, al encender el A/C o al girar el volante indica que **patina** (tensión baja, banda vieja, tensor débil o polea dura).
- **Tensor:** con el motor en marcha, su brazo no debe saltar mucho; un tensor ruidoso o que vibra debe cambiarse.
Se cambia normalmente cada **60 000–100 000 km** o cuando muestra daños; conviene cambiar el **tensor** a la vez si tiene muchos km.

## La banda de tiempo
Es **otra banda**, oculta tras una tapa, que sincroniza las válvulas (lección [3.5](#/leccion/3.5)). Se cambia **por kilometraje o por años** según el manual, y es un trabajo **de taller** (🔴 para la mayoría de las personas: un diente de error puede dañar el motor). No la confundas con la de accesorios.

## Las mangueras
### Del refrigerante
Las mangueras gruesas que van al radiador y a la calefacción. Revísalas **con el motor frío**:
- **Apriétalas:** deben sentirse firmes pero flexibles. Si están **duras como piedra**, **blandas como esponja** o **hinchadas**, cámbialas.
- Busca **grietas**, cortes y rastros de refrigerante seco (costras blancas, verdes o rosas) en las **abrazaderas**.
- Una manguera que revienta deja al motor sin refrigerante en segundos.
Muchos mecánicos recomiendan cambiarlas cada 4–6 años aunque se vean bien.

### Otras mangueras
- **De vacío** (delgadas): grietas = tomas de aire falsas (silbidos, ralentí inestable, [P0171](#/obd/P0171)).
- **De combustible:** cualquier olor o humedad es 🔴.
- **De frenos (flexibles, cerca de las ruedas):** grietas o hinchazón al frenar son peligrosas: taller.
- **De la dirección hidráulica:** humedad en sus conexiones.`,
      asi: `Con el motor frío, sigue el recorrido de la banda de accesorios (a menudo hay un diagrama pegado bajo el cofre). Gira la banda un poco con los dedos para ver sus canales con la lámpara. Aprieta las mangueras del radiador y revisa sus abrazaderas.`,
      ej: `**El chillido que se volvió avería.** El carro de Rosa chilla cada mañana al arrancar durante unos segundos. Ella sube el volumen del radio. Un día, en carretera, se enciende el testigo de batería y la aguja de temperatura sube: la banda, cristalizada y agrietada, se rompió. Por suerte se orilla y apaga a tiempo. Una banda nueva habría costado poco; con una grúa y el riesgo de sobrecalentar el motor, el descuido salió caro.`,
      prac: { s:"v", t:"Inspecciona la banda y las mangueras", tiempo:"15 min", h:"Lámpara, guantes.", seg:"Motor apagado y frío, llave fuera. Nunca toques la banda con el motor encendido.", pasos:["Localiza la banda de accesorios y su diagrama.", "Revisa con la lámpara grietas, trozos faltantes y brillo en los canales.", "Aprieta las mangueras del radiador: firmes pero flexibles.", "Revisa las abrazaderas buscando costras de refrigerante y las mangueras de vacío buscando grietas.", "Anota en [Mi garaje](#/garaje) el estado y la fecha."], obs:"Banda sin grietas profundas y mangueras firmes y sin fugas.", alt:"Compara fotos de bandas nuevas y gastadas." },
      mitos: ["«El chillido de la banda es normal en las mañanas.» Indica que patina: tensión, desgaste o tensor.", "«La banda de accesorios y la de tiempo son la misma.» La de tiempo está oculta y se cambia en el taller.", "«Si la manguera no gotea, está bien.» Puede estar endurecida o blanda por dentro."],
      taller: `Cambia la banda si tiene grietas profundas, trozos faltantes o chilla aunque esté bien tensada. La banda de tiempo, la bomba de agua y las mangueras de combustible y de frenos son trabajo de taller.`,
      res: ["La banda de accesorios mueve alternador, bomba de agua, A/C y dirección.", "Si se rompe: testigo de batería, sobrecalentamiento y dirección dura.", "Revisa grietas, brillo y chillidos; cámbiala cada 60 000–100 000 km o si está dañada.", "Las mangueras del refrigerante deben estar firmes pero flexibles.", "La banda de tiempo es otra pieza: se cambia en el taller."],
      q: [
        { t:"om", p:"Si se rompe la banda de accesorios que mueve la bomba de agua, ¿qué puede pasar?", o:["El motor se sobrecalienta", "Se infla una llanta", "Se enciende la radio", "Nada"], c:0, e:"Además se enciende el testigo de batería." },
        { t:"om", p:"Un chillido al arrancar o al encender el A/C indica…", o:["Que la banda patina", "Que el aceite es nuevo", "Que los frenos están gastados", "Que falta gasolina"], c:0, e:"Tensión baja, banda vieja o tensor débil." },
        { t:"vf", p:"La banda de tiempo y la de accesorios son la misma pieza.", c:false, e:"La de tiempo sincroniza las válvulas y está oculta." },
        { t:"om", p:"Una manguera del radiador está blanda como esponja. ¿Qué haces?", o:["Cambiarla", "Dejarla", "Inflarla", "Pintarla"], c:0, e:"Puede reventar." },
        { t:"om", p:"¿Cuándo se revisan las mangueras del refrigerante?", o:["Con el motor frío", "Con el motor caliente y encendido", "Solo en invierno", "Nunca"], c:0, e:"En caliente están presurizadas y queman." }
      ]
    },
    {
      id: "18.11", t: "Cuidado de la carrocería y el interior", min: 35,
      d: "Lavado, encerado, prevenir el óxido, limpiar el chasis tras sal o lodo, cuidar los plásticos.",
      preg: "Un carro bien cuidado por fuera y por dentro vale más al venderlo y dura más. ¿Qué es lo que de verdad lo protege?",
      obj: ["Lavar y proteger la pintura correctamente.", "Prevenir el óxido.", "Cuidar el interior."],
      txt: `## Lavar sin dañar la pintura
La pintura de un carro moderno tiene una capa de **color** y encima una de **barniz transparente**. Casi todos los rayones finos se hacen **al lavar**, arrastrando tierra con la esponja.
1. Lava a la **sombra** y con la carrocería **fría** (el sol seca el jabón y deja manchas).
2. **Enjuaga** primero con abundante agua para quitar la tierra suelta.
3. Usa **champú para carros** (no detergente de platos: quita la cera y reseca los plásticos).
4. Método de **dos cubetas**: una con jabón y otra con agua limpia para enjuagar el guante de microfibra después de cada panel.
5. Lava de **arriba abajo**; deja para el final las partes más sucias (bajos, rines).
6. Seca con **toallas de microfibra** limpias.
7. Rines y llantas con cepillo y producto específico (sin ácidos fuertes en rines de aluminio).

## Proteger
- **Cera** o **sellador sintético** cada 2–4 meses: protege el barniz del sol, la lluvia ácida y la suciedad, y hace que el agua resbale.
- Los **excrementos de pájaro**, la **savia** de los árboles y los **insectos** atacan el barniz: quítalos pronto con agua y un paño suave.
- Para manchas y rayones finos: **pulido** suave (con cuidado: cada pulido quita algo de barniz).
- Los recubrimientos **cerámicos** duran más, pero son caros y requieren buena preparación.

## Prevenir el óxido
El óxido empieza donde la pintura se daña o donde el agua se queda atrapada.
- Retoca los **picaduras de piedra** con pintura de retoque del código de color de tu carro (en la etiqueta del poste de la puerta o del cofre).
- Mantén limpios los **orificios de drenaje** de las puertas, el cofre, la cajuela y el parabrisas (bajo la rejilla): si se tapan con hojas, el agua se acumula y oxida o entra a la cabina.
- Tras manejar por **caminos con sal** (en invierno), **playa** o **lodo**, lava también **los bajos** y los guardafangos.
- Revisa los **bajos** (lección [21.4](#/leccion/21.4)) y los bordes de puertas, umbrales y salpicaderas: son los primeros lugares donde aparece el óxido.

## El interior
- **Aspira** con frecuencia: la arena desgasta alfombras y asientos.
- **Plásticos y tablero:** limpiador suave y protector con filtro **UV** (el sol los agrieta y decolora); evita productos que dejen brillo grasoso (reflejan en el parabrisas).
- **Asientos de tela:** limpiador específico; de **piel:** limpiador y acondicionador.
- **Vidrios por dentro:** limpiador sin amoníaco (sobre todo con polarizado) y microfibra.
- **Parasol** en verano.
- **Olores:** limpia derrames de inmediato; cambia el filtro de cabina; evita comer en el carro si te cuesta limpiarlo.

## Agua y electrónica
No apuntes la hidrolavadora directamente a **conectores**, sensores, la **toma de aire** del motor, los bordes de las calcomanías o las juntas de las ventanas. En el compartimento del motor, limpia con un trapo húmedo en lugar de agua a presión.`,
      asi: `Busca la etiqueta con el **código de color** de tu carro (poste de la puerta, bajo el cofre o en la cajuela) y anótalo en [Mi garaje](#/garaje). Revisa los orificios de drenaje de las puertas (abajo, en el borde interior) y bajo la rejilla del parabrisas: retira hojas y tierra.`,
      ej: `**El agua en el piso.** El carro de Paola tiene la alfombra del pasajero mojada cada vez que llueve y huele a humedad. Al revisar, la rejilla bajo el parabrisas tiene los drenajes **tapados con hojas**: el agua se acumula y entra a la cabina por la ventilación. Limpiando los drenajes y secando la alfombra (y cambiando el filtro de cabina), el problema desaparece antes de que se oxide el piso o se dañe la electrónica bajo la alfombra.`,
      prac: { s:"v", t:"Lava tu carro con el método de dos cubetas", tiempo:"1 hora", h:"Dos cubetas, champú para carros, guante y toallas de microfibra, cepillo para rines, cera o sellador.", seg:"A la sombra y con la carrocería fría; cuidado con el agua cerca de conectores.", pasos:["Enjuaga todo el carro para quitar la tierra suelta.", "Lava de arriba abajo con el guante, enjuagándolo en la cubeta de agua limpia en cada panel.", "Lava rines y llantas al final con su cepillo.", "Enjuaga y seca con microfibra.", "Limpia los drenajes de puertas y de la rejilla del parabrisas.", "Aplica cera o sellador si ya pasaron más de 3 meses."], obs:"La pintura queda limpia, sin rayones nuevos y con el agua resbalando.", alt:"Limpia a fondo el interior: aspira, limpia plásticos y vidrios." },
      mitos: ["«El detergente de platos limpia mejor.» Quita la cera y reseca los plásticos.", "«Lavar a pleno sol es más rápido.» Deja manchas de agua y jabón.", "«El óxido solo aparece en carros viejos.» Empieza en cualquier picadura de piedra o drenaje tapado."],
      taller: `Si encuentras óxido que ya hizo burbujas en la pintura o agujeros, llévalo a un taller de carrocería: el óxido avanza por debajo. Una entrada de agua a la cabina que no se resuelve con los drenajes requiere revisar las juntas.`,
      res: ["Lava a la sombra, con champú para carros y el método de dos cubetas.", "Protege con cera o sellador cada 2–4 meses.", "Retoca las picaduras y mantén limpios los drenajes para evitar el óxido.", "Lava los bajos después de sal, playa o lodo.", "Cuida el interior del sol, la arena y la humedad."],
      q: [
        { t:"om", p:"¿Por qué no se lava el carro con detergente de platos?", o:["Quita la cera y reseca los plásticos", "Porque hace mucha espuma", "Porque es caro", "No hay problema"], c:0, e:"Usa champú para carros." },
        { t:"om", p:"¿Para qué sirve el método de dos cubetas?", o:["Para no arrastrar tierra con el guante y rayar la pintura", "Para gastar más agua", "Para que brille más", "Por costumbre"], c:0, e:"Una cubeta enjuaga el guante." },
        { t:"vf", p:"Los drenajes tapados de las puertas y del parabrisas pueden causar óxido y agua en la cabina.", c:true, e:"Límpialos con regularidad." },
        { t:"om", p:"¿Dónde encuentras el código de color de tu carro?", o:["En una etiqueta del poste de la puerta, el cofre o la cajuela", "En la llanta", "En el motor", "En la placa"], c:0, e:"Sirve para comprar pintura de retoque." },
        { t:"om", p:"¿Qué haces después de manejar por un camino con sal o por la playa?", o:["Lavar también los bajos del carro", "Nada", "Encerar el motor", "Cambiar el aceite"], c:0, e:"La sal acelera el óxido." }
      ]
    },
    {
      id: "18.12", t: "Bitácora y qué dejar al taller", min: 30,
      d: "Registrar cada servicio en «Mi garaje»; tabla «Hazlo tú / Taller».",
      preg: "Dos carros iguales a la venta: uno con todas las facturas de servicio y otro sin ninguna. ¿Cuál comprarías y por cuánto más?",
      obj: ["Llevar una bitácora completa del carro.", "Decidir qué tareas hacer y cuáles dejar al taller.", "Elegir y tratar con un buen taller."],
      txt: `## La bitácora
Anotar cada servicio tiene tres ventajas:
1. **Sabes qué toca y cuándo**, sin depender de la memoria.
2. Detectas **tendencias** (un consumo de aceite que aumenta, una llanta que pierde aire).
3. El carro **vale más** al venderlo: un historial completo da confianza al comprador (lección [21.3](#/leccion/21.3)) y es necesario para la **garantía**.

Anota en [Mi garaje](#/garaje):
- **Fecha y kilometraje.**
- **Qué se hizo**: tareas, piezas y líquidos (marca, especificación, referencia).
- **Quién** lo hizo y **cuánto** costó.
- **Observaciones**: lo que el taller recomendó o lo que notaste.
Guarda también las **facturas** (en papel y una foto en la nube).

## Hazlo tú o taller
Consulta la página completa [Hazlo tú / Taller](#/hazlo-tu). El resumen:
| 🟢 Hazlo tú | 🟡 Tú, con experiencia y herramientas | 🔴 Taller |
|---|---|---|
| Revisar niveles y presión de llantas | Cambio de aceite y filtro | Banda de tiempo |
| Rellenar limpiaparabrisas y refrigerante | Cambio de llanta (y rotación con torres) | Purgado de frenos con ABS, líneas de freno |
| Filtro de aire y de cabina | Bujías accesibles | Bolsas de aire y su electrónica |
| Plumas, focos sencillos y fusibles | Limpieza de bornes y cambio de batería | Alto voltaje de híbridos y eléctricos |
| Leer códigos OBD-II | Pastillas de freno (con revisión profesional) | Gas del aire acondicionado |
| Lavado y cuidado | Inspección bajo el carro con torres | Transmisiones, juntas de cabeza, soldadura |

La regla: haz tú lo que puedes hacer **con seguridad**, con las **herramientas** correctas y sabiendo **comprobar** el resultado. Ante la duda, taller.

## Elegir un buen taller
- **Recomendaciones** de personas de confianza y opiniones en línea (con criterio).
- Que te den un **presupuesto por escrito** antes de trabajar y te **llamen** si encuentran algo más.
- Que te **expliquen** el problema y te **muestren** las piezas viejas.
- Que usen piezas de **calidad** (originales o equivalentes de buena marca) y den **garantía** de su trabajo.
- Limpieza y orden, equipo de diagnóstico.
- Especialización cuando haga falta: transmisiones, eléctrico, diésel, híbridos, A/C.
Cómo hablar con el mecánico y evitar abusos se trata en la lección [19.10](#/leccion/19.10).

## El presupuesto anual
Suma lo que te cuesta el mantenimiento de un año (servicios, llantas, frenos, batería) y divídelo entre 12: es una cantidad que conviene **apartar cada mes**. Así una reparación no te toma por sorpresa. La [calculadora C10](#/calculadora/C10) te ayuda a ver el costo total de tener el carro.`,
      asi: `Abre [Mi garaje](#/garaje), registra tu carro si no lo has hecho y anota los últimos servicios que recuerdes o de los que tengas factura. Revisa la tabla de próximos mantenimientos que se calcula sola.`,
      ej: `**La bitácora que vendió el carro.** Ana vende su carro de 8 años. Tiene una carpeta con todas las facturas: cambios de aceite cada 10 000 km, banda de tiempo cambiada a los 90 000, frenos y llantas con fecha. Un comprador ofrece por él bastante más que por otros carros iguales sin historial y lo compra en una semana. El historial demuestra que el carro se cuidó.`,
      prac: { s:"v", t:"Completa tu bitácora en Mi garaje", tiempo:"20 min", h:"Facturas o recuerdos de servicios, [Mi garaje](#/garaje).", pasos:["Registra tu carro con su kilometraje y tipo de uso.", "Anota los servicios que conozcas con fecha, km y costo.", "Revisa la tabla de próximos mantenimientos y anota el siguiente.", "Calcula cuánto deberías apartar al mes para el mantenimiento."], obs:"Tu bitácora tiene al menos un servicio y ves tus próximos mantenimientos.", alt:"Registra un carro de ejemplo con tres servicios ficticios." },
      mitos: ["«Las facturas no sirven de nada.» Son tu historial para la garantía y la venta.", "«Todo se puede hacer en casa con un video.» Algunas tareas requieren herramientas, experiencia o son peligrosas.", "«El taller más barato siempre conviene.» Lo barato puede salir caro si usan piezas malas o no garantizan su trabajo."],
      taller: `Pide siempre presupuesto por escrito, las piezas viejas y una factura detallada. Un buen taller no se molesta por estas peticiones.`,
      res: ["Anota fecha, km, trabajo, piezas, quién y cuánto en cada servicio.", "La bitácora detecta tendencias y aumenta el valor del carro.", "Haz tú solo lo que puedas hacer con seguridad y comprobar.", "Elige un taller que dé presupuestos por escrito, muestre piezas y garantice su trabajo.", "Aparta cada mes para el mantenimiento anual."],
      q: [
        { t:"om", p:"¿Qué ventaja da una bitácora completa al vender el carro?", o:["Da confianza al comprador y aumenta el valor", "Ninguna", "Baja el precio", "Hace el carro más rápido"], c:0, e:"Demuestra que se cuidó." },
        { t:"om", p:"¿Qué tarea es claramente de taller?", o:["El cambio de la banda de tiempo", "Revisar la presión de las llantas", "Cambiar las plumas", "Rellenar el limpiaparabrisas"], c:0, e:"Un error puede dañar el motor." },
        { t:"vf", p:"Un buen taller da presupuesto por escrito y muestra las piezas viejas.", c:true, e:"Es una señal de confianza." },
        { t:"om", p:"¿Qué datos anotas en la bitácora?", o:["Fecha, km, trabajo, piezas, quién y cuánto", "Solo el precio", "Solo la fecha", "Nada"], c:0, e:"Cuanto más completa, mejor." },
        { t:"om", p:"¿Qué haces con el costo anual de mantenimiento?", o:["Dividirlo entre 12 y apartarlo cada mes", "Ignorarlo", "Pagar todo con crédito", "Nada"], c:0, e:"Así una reparación no te toma por sorpresa." }
      ]
    }
  ]
});
