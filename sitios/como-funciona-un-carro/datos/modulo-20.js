// M20. Seguridad y qué hacer ante fallas comunes
registrarModulo({
  id: "m20", n: 20, nivel: 5, t: "Seguridad y qué hacer ante fallas comunes", quizMin: 30, quizN: 20,
  obj: "Actuar con seguridad ante emergencias en el camino y manejar de forma defensiva y eficiente.",
  acts: ["Armar el kit de emergencia con la [lista imprimible](#/listas/kit) (lección 20.1).", "Ensayar en seco dónde está cada cosa en tu carro.", "Tomar decisiones en los [escenarios «¿Qué harías?»](#/simulacion/ESC).", "Calcular tu distancia de frenado con la [calculadora C7](#/calculadora/C7)."],
  sims: ["ESC"], calcs: ["C7"],
  eval: "Quiz de módulo de 20 preguntas con preguntas críticas obligatorias (30 min). Se aprueba con el 70 % y respondiendo bien todas las preguntas críticas. Al aprobar los módulos del nivel 5 obtienes el certificado de nivel.",
  extra: [
    { t:"ord", p:"Ordena lo que haces ante un sobrecalentamiento en el camino:", o:["Apagar el A/C y poner la calefacción al máximo", "Orillarse en un lugar seguro", "Apagar el motor", "Esperar a que se enfríe sin abrir el radiador", "Revisar el nivel en frío y buscar fugas"], e:"Nunca abras el radiador en caliente.", lec:"20.3", critica:true },
    { t:"om", p:"El acelerador se queda trabado en carretera. ¿Qué haces primero?", o:["Poner neutral y frenar con firmeza", "Apagar el motor y quitar la llave en marcha", "Saltar del carro", "Acelerar más"], c:0, e:"Quitar la llave puede bloquear el volante.", lec:"20.5", critica:true },
    { t:"vf", p:"Si sale humo de debajo del cofre, conviene abrirlo por completo para ver qué pasa.", c:false, e:"El aire avivaría el fuego; aléjate y llama a emergencias.", lec:"20.8", critica:true }
  ],
  lecciones: [
    {
      id: "20.1", t: "El kit de emergencia", min: 25,
      d: "Triángulos o chaleco, gato y llave, cables o arrancador, linterna, botiquín, extintor, agua, manómetro; lista imprimible.",
      preg: "Cuando el carro falla de noche y lejos de todo, lo que llevas en la cajuela decide cómo termina la historia.",
      obj: ["Armar un kit de emergencia completo.", "Revisarlo y mantenerlo al día.", "Saber dónde está cada cosa en tu carro."],
      txt: `Un buen kit cuesta poco y cabe en una caja o mochila en la cajuela. Usa la [lista imprimible del kit](#/listas/kit).

## Seguridad y señalización
- **Triángulos reflejantes** (dos, o lo que exija la ley de tu país).
- **Chaleco reflejante** para cada ocupante que pueda bajar del carro: póntelo **antes** de salir.
- **Linterna** con pilas de repuesto (o recargable) y, si puedes, una lámpara de cabeza para tener las manos libres.
- **Extintor** de polvo ABC, bien sujeto (no suelto en la cajuela) y con la carga vigente.

## Para la llanta
- **Refacción** con aire (revísala una vez al mes) o **kit de reparación** con sellador y compresor.
- **Gato** y **llave de tuercas** del carro, y la **llave de la tuerca de seguridad**.
- **Calzas** (dos).
- **Manómetro** de presión.
- **Guantes** de trabajo.

## Para la batería
- **Cables pasacorriente** de buen calibre (al menos 4 m) o un **arrancador portátil** cargado (cárgalo cada 3 meses).

## Herramienta básica
Desarmadores, pinzas, una llave ajustable, cinta aislante, cinta de ducto, abrazaderas plásticas, un cuchillo o navaja multiusos, fusibles de repuesto, un trapo.

## Para las personas
- **Botiquín** de primeros auxilios.
- **Agua** potable (y algo para el motor si viajas por lugares calurosos: un galón de refrigerante premezclado o agua).
- **Cobija** térmica o una manta, ropa abrigadora en clima frío.
- Algo de **comida** que no se eche a perder.
- **Cargador** del teléfono para el carro y una batería externa.
- Papel con **números de emergencia**, de tu **seguro** y de la **asistencia vial**, por si el teléfono se apaga.

## Extras según el lugar
- **Invierno o montaña:** raspador de hielo, pala pequeña, arena o tapetes para dar tracción, cadenas si son obligatorias.
- **Terreno o caminos de tierra:** eslinga de rescate, grilletes, compresor (lección [22.11](#/leccion/22.11)).
- **Viajes largos:** aceite para rellenar, líquido limpiaparabrisas.

## Mantenlo al día
Cada 6 meses: revisa la presión de la refacción, la carga del extintor y del arrancador, las pilas de la linterna, la caducidad del botiquín y del agua. Y lo más importante: **ensaya** una vez dónde está cada cosa y cómo se saca la refacción, de día y con calma.`,
      asi: `Abre tu cajuela y revisa qué tienes: ¿refacción con aire, gato, llave, triángulos? Marca en la [lista del kit](#/listas/kit) lo que te falta y compra primero lo de seguridad: triángulos, chaleco, linterna y cables o arrancador.`,
      ej: `**La noche en que el kit hizo la diferencia.** A Teresa se le descarga la batería en un camino rural de noche. Tiene en la cajuela un arrancador portátil cargado, una lámpara de cabeza y su chaleco. En cinco minutos arranca el carro sin esperar a nadie. Su compañera de trabajo, el mes anterior, esperó dos horas a la grúa en una situación idéntica.`,
      prac: { s:"v", t:"Arma y ensaya tu kit de emergencia", tiempo:"30 min", h:"La [lista del kit](#/listas/kit), una caja o mochila.", seg:"Haz el ensayo con el carro estacionado y el freno de mano puesto.", pasos:["Revisa tu cajuela con la lista y marca lo que tienes.", "Compra o junta lo que falte, empezando por la seguridad.", "Ordena todo en una caja bien sujeta.", "Ensaya: saca los triángulos, el chaleco, la refacción y el gato.", "Anota en tu calendario la revisión de cada 6 meses."], obs:"Tu kit está completo y sabes dónde está cada cosa." },
      mitos: ["«El seguro me resuelve todo.» Puede tardar horas; el kit te protege mientras.", "«La refacción siempre está bien.» Pierde aire con el tiempo: revísala cada mes.", "«El extintor puede ir suelto en la cajuela.» Debe ir sujeto para que no sea un proyectil."],
      taller: `Pide que revisen la presión de la refacción en cada servicio y que recarguen o revisen el extintor según su etiqueta.`,
      res: ["Triángulos, chaleco, linterna y extintor para la seguridad.", "Refacción con aire, gato, llave, calzas y manómetro para la llanta.", "Cables o arrancador cargado para la batería.", "Botiquín, agua, cobija y números de emergencia para las personas.", "Revisa el kit cada 6 meses y ensaya dónde está cada cosa."],
      q: [
        { t:"om", p:"¿Qué tipo de extintor conviene en el carro?", o:["Polvo ABC, bien sujeto", "De agua", "Ninguno", "De espuma suelto"], c:0, e:"Sirve para los fuegos más comunes." },
        { t:"om", p:"¿Cuándo te pones el chaleco reflejante?", o:["Antes de bajar del carro", "Después de cambiar la llanta", "Solo de día", "Nunca"], c:0, e:"Para que te vean desde el primer momento." },
        { t:"vf", p:"La presión de la refacción se revisa una vez al mes.", c:true, e:"Pierde aire con el tiempo." },
        { t:"om", p:"¿Cada cuánto conviene cargar un arrancador portátil guardado?", o:["Cada 3 meses", "Cada 5 años", "Nunca", "Cada día"], c:0, e:"Se descarga solo." },
        { t:"om", p:"¿Por qué llevar los números de emergencia en papel?", o:["Por si el teléfono se apaga", "Por decoración", "Porque es obligatorio", "No sirve"], c:0, e:"Junto con un cargador para el carro." }
      ]
    },
    {
      id: "20.2", e: true, t: "Ponchadura o reventón", min: 35,
      d: "Sujetar el volante, no frenar de golpe, salir del camino, señalizar; cuándo no cambiarla tú (autopista sin acotamiento).",
      preg: "A 100 km/h una llanta revienta y el carro jala con fuerza hacia un lado. ¿Tu instinto te dice frenar? Es justo lo que no debes hacer.",
      obj: ["Reaccionar correctamente ante un reventón.", "Detenerse y señalizar con seguridad.", "Decidir si cambias tú la llanta o pides ayuda."],
      txt: `## Ponchadura lenta
La llanta pierde aire poco a poco: el volante se siente **pesado** o jala hacia un lado, se escucha un golpeteo rítmico o se enciende el **TPMS** (lección [13.3](#/leccion/13.3)). Reduce la velocidad con suavidad, busca un lugar seguro y revisa. Una llanta muy baja se **sobrecalienta** y puede reventar; manejar sin aire destruye la llanta y el rin.

## Reventón: qué hacer
Un reventón es una pérdida de aire **súbita**, con un estruendo, y el carro **jala** con fuerza hacia el lado de la llanta (o la parte trasera se mueve si es atrás).
1. **Sujeta el volante con firmeza**, con ambas manos, y mantén el carro **recto**. Haz correcciones pequeñas.
2. **No frenes de golpe.** Frenar fuerte con una llanta reventada transfiere peso y puede hacer que pierdas el control. Algunos expertos incluso recomiendan **acelerar un instante** para estabilizar el carro; lo esencial es no frenar bruscamente.
3. **Suelta el acelerador** con suavidad y deja que el carro pierda velocidad solo.
4. Cuando esté por debajo de unos **50 km/h** y estable, **frena suavemente** y enciende las **intermitentes**.
5. Oríllate en un lugar **seguro, plano y lejos del tráfico**. Si el acotamiento es angosto, avanza **despacio** con las intermitentes hasta un lugar mejor: es preferible arruinar el rin que quedar expuesto en el carril.

## Después de detenerte
- **Intermitentes**, **chaleco** antes de bajar, **triángulos** (lección [18.6](#/leccion/18.6)).
- Que los pasajeros **bajen por el lado contrario al tráfico** y esperen **detrás de la barrera** o lejos del camino, nunca entre el carro y el tráfico.
- Evalúa: ¿puedes cambiarla con seguridad?

## Cuándo NO cambiarla tú
- En una **autopista sin acotamiento** o con un acotamiento angosto: el tráfico pasa a centímetros.
- Si la llanta dañada está **del lado del tráfico** y no hay espacio.
- En una **curva**, de noche sin visibilidad, con lluvia fuerte o niebla.
- En un piso blando, inclinado o de tierra floja donde el gato no es estable.
- Si no tienes la herramienta o la refacción está baja.
En esos casos, quédate en un lugar seguro (fuera del carro, detrás de la barrera, si es más seguro que dentro) y llama a la **asistencia vial**, al seguro o a la policía de caminos.

## Prevenir
La mayoría de los reventones vienen de llantas **bajas** (se sobrecalientan), **sobrecargadas**, **viejas** (más de 6–10 años, lección [13.5](#/leccion/13.5)) o con un **golpe** previo (chichón). Revisa la presión cada semana y las llantas antes de viajar.

Practica la decisión en los [escenarios «¿Qué harías?»](#/simulacion/ESC).`,
      asi: `Imagina el procedimiento con tu carro: ¿cómo sujetarías el volante? ¿Sabes dónde están las intermitentes sin mirar? Revisa la fecha de fabricación de tus llantas (los últimos cuatro dígitos del código DOT: semana y año).`,
      ej: `**El instinto equivocado.** Dos conductores viven un reventón de una llanta delantera en carretera. El primero frena a fondo por instinto: el carro gira bruscamente hacia el lado de la llanta y termina en la cuneta. El segundo sujeta el volante, mantiene el carro recto, suelta el acelerador y frena con suavidad solo cuando el carro ya va despacio. Se orilla, pone los triángulos y, como el acotamiento es angosto, llama a la asistencia vial desde detrás de la barrera.`,
      prac: { s:"v", t:"Decide en los escenarios de reventón", tiempo:"15 min", h:"Los [escenarios «¿Qué harías?»](#/simulacion/ESC).", pasos:["Resuelve el escenario de reventón en carretera.", "Explica por qué no se frena de golpe.", "Lista tres situaciones en las que no cambiarías tú la llanta.", "Revisa la fecha DOT de tus llantas."], obs:"Respondes los escenarios sin errores y conoces la edad de tus llantas.", sim:"ESC" },
      mitos: ["«Ante un reventón hay que frenar fuerte.» Frenar de golpe puede hacerte perder el control.", "«Siempre hay que cambiar la llanta uno mismo.» En autopistas sin acotamiento es más seguro pedir ayuda.", "«Esperar dentro del carro es lo más seguro.» En una autopista, a menudo es más seguro detrás de la barrera."],
      taller: `Después de un reventón, revisa también el rin, la suspensión y la alineación. Si la llanta se dañó por estar baja, revisa por qué perdía aire.`,
      res: ["Sujeta el volante y mantén el carro recto.", "No frenes de golpe: suelta el acelerador y frena suave cuando vaya despacio.", "Oríllate lejos del tráfico, con intermitentes, chaleco y triángulos.", "Los pasajeros esperan lejos del camino.", "En autopistas sin acotamiento o curvas, pide asistencia en lugar de cambiarla."],
      q: [
        { t:"om", p:"Revienta una llanta delantera a 100 km/h. ¿Qué haces primero?", o:["Sujetar firme el volante y mantener el carro recto", "Frenar a fondo", "Girar bruscamente", "Apagar el motor"], c:0, e:"Luego suelta el acelerador.", critica:true },
        { t:"vf", p:"Frenar de golpe con una llanta reventada puede hacerte perder el control.", c:true, e:"Frena suave cuando ya vayas despacio.", critica:true },
        { t:"om", p:"¿Dónde esperan los pasajeros mientras resuelves la ponchadura?", o:["Lejos del tráfico, detrás de la barrera si la hay", "Entre el carro y el tráfico", "En el carril", "Dentro del carro siempre"], c:0, e:"Nunca entre el carro y el tráfico." },
        { t:"om", p:"¿En qué situación no conviene cambiar tú la llanta?", o:["En una autopista sin acotamiento", "En un estacionamiento plano", "En tu cochera", "En una calle tranquila"], c:0, e:"Pide asistencia vial." },
        { t:"om", p:"¿Cuál es una causa común de reventones?", o:["Llantas bajas que se sobrecalientan", "Llantas bien infladas", "Lavar el carro", "El aire acondicionado"], c:0, e:"Revisa la presión cada semana." }
      ]
    },
    {
      id: "20.3", t: "Sobrecalentamiento en el camino", min: 30,
      d: "Apagar el A/C, encender la calefacción, detenerse, esperar, no abrir el radiador caliente 🔴.",
      preg: "La aguja de la temperatura sube a la zona roja en pleno tráfico. Lo que hagas en los siguientes dos minutos puede salvar el motor.",
      obj: ["Reaccionar ante una temperatura alta.", "Enfriar el motor de forma segura.", "Decidir si puedes seguir o necesitas ayuda."],
      txt: `## Las señales
- La aguja sube por encima de lo normal o entra en la zona **roja**; testigo rojo de **temperatura** (lección [19.2](#/leccion/19.2)).
- **Vapor** saliendo del cofre, olor **dulce** (refrigerante).
- Pérdida de potencia, cascabeleo.

## Qué hacer, paso a paso
1. **Apaga el A/C** (agrega carga al motor y calor al radiador).
2. **Pon la calefacción al máximo** con el ventilador al máximo y las ventanas abiertas: el calefactor es un pequeño radiador que saca calor del motor. Es incómodo, pero ayuda.
3. Si estás en el tráfico detenido, pon **neutral** o P y sube un poco las rpm (unas 1 500) para que la bomba de agua y el ventilador muevan más refrigerante… solo si la aguja **baja**; si sigue subiendo, detente.
4. **Oríllate** en un lugar seguro en cuanto puedas y **apaga el motor**. Si la temperatura está muy alta y el motor hace ruidos, apágalo sin esperar más.
5. **Abre el cofre** solo si **no sale vapor** en abundancia; si sale, espera con el cofre cerrado y aléjate.
6. **Espera al menos 30 minutos** (mejor más) a que se enfríe.
7. 🔴 **Nunca abras el tapón del radiador ni del depósito presurizado en caliente**: el refrigerante sale hirviendo a presión y causa quemaduras graves en la cara y los brazos.

## Ya frío: revisar
- **Nivel** de refrigerante en el depósito (y en el radiador si tiene tapón, abriéndolo con un trapo, despacio, cuando esté frío al tacto).
- **Fugas** visibles: mangueras, radiador, bomba de agua (gotas bajo el motor).
- **Banda** de accesorios: ¿sigue ahí? (Si se rompió, también se encendió el testigo de batería.)
- **Ventilador** del radiador: ¿giraba?

## ¿Puedo seguir?
- Si faltaba refrigerante y lo repusiste (con **refrigerante premezclado** o, en emergencia, con **agua**), y no hay una fuga grande: puedes seguir **despacio**, vigilando la aguja, hasta un taller. Si pusiste agua, cámbiala después por la mezcla correcta.
- Si hay una **fuga grande**, se rompió la banda, el ventilador no funciona o la temperatura vuelve a subir enseguida: **pide grúa**.
- Si viste **humo blanco espeso** por el escape o el aceite tiene aspecto de **café con leche**, puede haberse dañado la junta de cabeza: no sigas (lección [19.5](#/leccion/19.5)).

## Por qué no seguir «un poquito más»
Un motor sobrecalentado puede **deformar la cabeza** de aluminio, quemar la **junta de cabeza** o incluso **pegar los pistones**. Pocos minutos de más pueden convertir una manguera barata en un motor nuevo.`,
      asi: `Fíjate dónde queda normalmente la aguja de temperatura de tu carro (suele estar a la mitad). Localiza el depósito del refrigerante y sus marcas MIN y MAX, y mira si tu carro tiene un tapón en el radiador o solo en el depósito.`,
      ej: `**La manguera de bajo costo.** En un embotellamiento, la aguja del carro de Javier sube. Apaga el A/C, pone la calefacción al máximo y se orilla en cuanto puede. Espera 40 minutos sin abrir nada. Ya frío, ve una manguera agrietada que gotea. Con cinta de ducto y el galón de refrigerante de su kit, llega despacio a un taller cercano. La manguera costó poco. Si hubiera seguido en el tráfico con la aguja en rojo, la cabeza se habría deformado.`,
      prac: { s:"v", t:"Ensaya el procedimiento de sobrecalentamiento", tiempo:"15 min", h:"Tu carro, el manual, los [escenarios «¿Qué harías?»](#/simulacion/ESC).", seg:"Motor frío para revisar niveles; nunca abras el radiador en caliente.", pasos:["Localiza los controles de A/C y calefacción sin mirar.", "Con el motor frío, revisa el nivel del refrigerante y su depósito.", "Resuelve el escenario de sobrecalentamiento.", "Asegúrate de llevar refrigerante premezclado o agua en el kit."], obs:"Conoces el procedimiento y tu carro.", sim:"ESC" },
      mitos: ["«Hay que abrir el radiador para que se enfríe más rápido.» Puede causar quemaduras graves.", "«Echar agua fría al motor caliente lo enfría.» El choque térmico puede agrietar piezas.", "«Si la aguja baja un poco, puedo seguir normal.» Hay que encontrar la causa."],
      taller: `Después de un sobrecalentamiento, pide que revisen el sistema de enfriamiento con una prueba de presión y, si hubo humo blanco o pérdida de refrigerante sin fuga visible, una prueba de junta de cabeza.`,
      res: ["Apaga el A/C y pon la calefacción al máximo.", "Oríllate y apaga el motor en un lugar seguro.", "Nunca abras el radiador en caliente.", "Espera al menos 30 minutos y revisa nivel, fugas, banda y ventilador.", "Si la falla es grande o vuelve a subir, pide grúa."],
      q: [
        { t:"om", p:"La aguja de temperatura sube a la zona roja. ¿Qué haces con el A/C y la calefacción?", o:["Apagar el A/C y poner la calefacción al máximo", "Poner el A/C al máximo", "Apagar todo", "Nada"], c:0, e:"El calefactor saca calor del motor." },
        { t:"vf", p:"Se puede abrir el tapón del radiador con el motor caliente si se hace rápido.", c:false, e:"El refrigerante sale hirviendo a presión.", critica:true },
        { t:"om", p:"¿Cuánto esperas antes de revisar el motor sobrecalentado?", o:["Al menos 30 minutos", "10 segundos", "Nada", "Una semana"], c:0, e:"Hasta que esté frío al tacto." },
        { t:"om", p:"Humo blanco espeso por el escape tras el sobrecalentamiento sugiere…", o:["Posible junta de cabeza dañada", "Que todo está bien", "Falta de gasolina", "Llanta baja"], c:0, e:"No sigas manejando." },
        { t:"om", p:"Faltaba refrigerante, no tienes y estás lejos. ¿Qué puedes usar en emergencia?", o:["Agua, y cambiarla luego por la mezcla correcta", "Aceite", "Refresco", "Gasolina"], c:0, e:"Solo como solución temporal." }
      ]
    },
    {
      id: "20.4", t: "Falla de frenos", min: 35,
      d: "Bombear, bajar marchas, freno de mano gradual, rampas de emergencia, rozar contra un obstáculo como último recurso.",
      preg: "Pisas el freno y el pedal se va hasta el fondo. Es raro que pase, pero tener un plan en la cabeza puede salvarte la vida.",
      obj: ["Reconocer los tipos de falla de frenos.", "Aplicar la secuencia para detener el carro.", "Prevenir las fallas de frenos."],
      txt: `Una falla **total** de frenos es muy rara gracias al sistema de **doble circuito** (lección [11.2](#/leccion/11.2)): si se pierde uno, el otro sigue frenando dos ruedas, aunque el pedal baje más y haya que pisar mucho más fuerte. Aun así, conviene saber qué hacer.

## Tipos de falla
- **Pedal esponjoso o que baja hasta el fondo:** aire en el sistema, fuga de líquido, cilindro maestro dañado.
- **Pedal duro y el carro casi no frena:** falla del **servofreno** (por ejemplo, con el motor apagado o una fuga de vacío). Los frenos funcionan, pero hay que pisar con **mucha más fuerza**.
- **Frenos que se desvanecen (fading):** en bajadas largas, los frenos se **sobrecalientan** y pierden eficacia; el líquido puede **hervir** (lección [11.5](#/leccion/11.5)).

## Qué hacer, en orden
1. **Mantén la calma** y avisa: **intermitentes** y **claxon**.
2. **Pisa el freno con toda tu fuerza.** Si el pedal está bajo, **bombéalo** rápido varias veces: a veces recupera presión. (Con ABS normalmente no se bombea, pero ante un pedal que se va al fondo, bombear puede recuperar algo de presión.)
3. **Baja marchas** una por una para usar el **freno de motor**: en una automática, pasa a modo manual o a L/2/1; en una estándar, baja de una en una sin pasar de las rpm máximas.
4. **Freno de mano** de forma **gradual**: jálalo poco a poco, manteniendo el botón presionado para poder soltarlo si las ruedas traseras se bloquean. El **freno de estacionamiento eléctrico**, en muchos carros, frena de emergencia si **mantienes** el botón jalado (revisa tu manual).
5. **Busca dónde perder velocidad:** una **subida**, una **rampa de emergencia** (en bajadas de montaña, son caminos de grava que suben), un camino lateral sin tráfico.
6. **Como último recurso**, roza el costado del carro contra un **guardarraíl**, arbustos o un talud para frenarlo por fricción. Evita los choques de frente contra objetos sólidos.
7. **No apagues el motor** ni quites la llave: perderías la dirección asistida, el servofreno y podría bloquearse el volante.

## Prevención
- Cambia el **líquido de frenos** cada 2 años (absorbe humedad y hierve antes).
- Revisa el **nivel** cada semana: si baja, hay desgaste o fuga (lección [18.3](#/leccion/18.3)).
- Atiende un pedal **esponjoso**, un testigo rojo **(!)** o **ruidos** al frenar.
- En **bajadas largas**, usa una marcha baja desde el principio y frena en intervalos firmes y cortos, no de forma continua.

Practica la secuencia en los [escenarios «¿Qué harías?»](#/simulacion/ESC).`,
      asi: `En un estacionamiento vacío y a muy baja velocidad, prueba cómo frena el freno de mano de tu carro (con suavidad). Busca en el manual cómo actúa el freno eléctrico en marcha si tu carro lo tiene, y cómo pasar la automática a modo manual.`,
      ej: `**La bajada de la sierra.** Ricardo baja una sierra larga con la camioneta cargada, frenando todo el tiempo en D. A mitad de la bajada huele a quemado y el pedal se pone blando: los frenos se desvanecieron. Pone intermitentes, pasa la transmisión a la marcha más baja, bombea el freno y usa el freno de mano poco a poco. Llega a una **rampa de emergencia** de grava y se detiene. Desde entonces, baja montañas en una marcha baja desde el principio.`,
      prac: { s:"v", t:"Ensaya la secuencia de falla de frenos", tiempo:"15 min", h:"Los [escenarios «¿Qué harías?»](#/simulacion/ESC), el manual.", seg:"Las pruebas reales del freno de mano, solo en un estacionamiento vacío y a paso de persona.", pasos:["Repite en voz alta la secuencia de siete pasos.", "Localiza en el manual cómo bajar marchas en tu carro.", "Lee cómo funciona tu freno de mano o freno eléctrico en marcha.", "Resuelve el escenario de falla de frenos."], obs:"Puedes recitar la secuencia y conoces los controles de tu carro.", sim:"ESC" },
      mitos: ["«Si fallan los frenos, apaga el motor.» Pierdes dirección asistida y servofreno.", "«El freno de mano se jala de golpe.» Se aplica de forma gradual para no bloquear las ruedas.", "«En una bajada larga basta con frenar todo el tiempo.» Los frenos se sobrecalientan: usa el freno de motor."],
      taller: `Un pedal esponjoso, un nivel que baja, un testigo (!) que no se apaga o un olor a frenos quemados exigen revisar los frenos antes de seguir manejando.`,
      res: ["El doble circuito hace muy rara una falla total.", "Pisa con fuerza y bombea si el pedal está bajo.", "Baja marchas y usa el freno de mano de forma gradual.", "Busca una subida o una rampa de emergencia; rozar es el último recurso.", "No apagues el motor; cambia el líquido de frenos cada 2 años."],
      q: [
        { t:"ord", p:"Ordena la secuencia ante una falla de frenos:", o:["Intermitentes y claxon", "Pisar con fuerza y bombear", "Bajar marchas", "Freno de mano gradual", "Buscar una subida o rampa de emergencia"], e:"Rozar contra un obstáculo es el último recurso.", critica:true },
        { t:"vf", p:"Ante una falla de frenos conviene apagar el motor.", c:false, e:"Perderías dirección asistida y servofreno.", critica:true },
        { t:"om", p:"¿Cómo se usa el freno de mano en una emergencia?", o:["De forma gradual, listo para soltarlo si se bloquean las ruedas", "De golpe", "No se usa", "Con el pie"], c:0, e:"Un bloqueo trasero puede hacer girar el carro." },
        { t:"om", p:"¿Qué evita que los frenos se desvanezcan en bajadas largas?", o:["Usar una marcha baja desde el principio", "Frenar todo el tiempo", "Poner neutral", "Apagar el motor"], c:0, e:"El freno de motor reparte el trabajo." },
        { t:"om", p:"¿Cada cuánto se cambia el líquido de frenos?", o:["Cada 2 años", "Nunca", "Cada 10 años", "Cada semana"], c:0, e:"Absorbe humedad." }
      ]
    },
    {
      id: "20.5", t: "Otras fallas graves", min: 35,
      d: "Pérdida de la dirección asistida, acelerador trabado (neutral y frenar), el motor se apaga en marcha, fallo de luces de noche.",
      preg: "El volante se pone durísimo de pronto, o el carro sigue acelerando aunque sueltes el pedal. ¿Sabes qué hacer en cada caso?",
      obj: ["Reaccionar ante una pérdida de dirección asistida.", "Detener un carro con el acelerador trabado.", "Actuar si el motor se apaga en marcha o fallan las luces."],
      txt: `## Pérdida de la dirección asistida
La dirección **no se pierde**: solo se pierde la **asistencia** (lección [12.7](#/leccion/12.7)). El volante se vuelve muy **pesado**, sobre todo a baja velocidad.
- **Sujeta el volante con ambas manos** y gira con más fuerza.
- Reduce la velocidad con suavidad y oríllate.
- Causas: banda rota (hidráulica), fuga de líquido, falla eléctrica o batería muy baja (eléctrica), o el motor se apagó.

## Acelerador trabado
El carro sigue acelerando o no baja de velocidad al soltar el pedal (tapete atorado bajo el pedal, cable o cuerpo de aceleración pegados, falla electrónica).
1. **Pon neutral** (N) con firmeza: el motor se acelerará sin mover el carro (el limitador de rpm lo protege).
2. **Frena con firmeza y de forma constante** (no bombees: perderías asistencia del servofreno porque el motor acelerado genera poco vacío).
3. Oríllate y, **ya detenido**, apaga el motor.
4. Si no puedes poner neutral, **apaga el motor** sin quitar la llave por completo (posición de accesorios, para no bloquear el volante). Con botón de arranque, normalmente hay que **mantenerlo presionado** unos segundos en marcha (revisa tu manual).
5. Después, revisa el **tapete**: usa solo tapetes del tamaño correcto, sujetos con sus ganchos, y **nunca encimes** dos tapetes.
Muchos carros modernos tienen **prioridad de freno**: si pisas freno y acelerador a la vez, la ECU corta el acelerador.

## El motor se apaga en marcha
- El carro sigue rodando, pero **pierdes el servofreno** (quedan una o dos frenadas asistidas) y la **dirección asistida** (si es hidráulica, o eléctrica con batería débil).
- Pon **intermitentes**, sujeta firme el volante y frena **con más fuerza** de lo normal, de una vez.
- Puedes intentar **arrancar en marcha**: en una automática, pasa a N y da marcha; en una estándar, pisa el clutch, pon N y da marcha. Si arranca, sigue con precaución al taller.
- Si no, oríllate aprovechando la inercia.

## Fallo de luces de noche
- Prueba las **altas**, las **antiniebla** o las **intermitentes** (suelen estar en circuitos distintos).
- Reduce la velocidad y oríllate con cuidado usando la luz que tengas, las intermitentes o la iluminación de la vía.
- Revisa los **fusibles** de las luces (lección [18.7](#/leccion/18.7)).
- No sigas manejando sin luces: no te ven ni ves.

## Una regla general
En casi cualquier falla grave: **calma**, **intermitentes**, **controla el carro**, **reduce la velocidad**, **oríllate en un lugar seguro**. Luego evalúa.`,
      asi: `Revisa en el manual cómo se apaga el motor en marcha en tu carro (sobre todo si tiene botón de arranque) y si tiene prioridad de freno. Revisa que tus tapetes estén bien sujetos y que no haya dos encimados.`,
      ej: `**El tapete encimado.** Arturo pone un tapete de hule nuevo **encima** del de alfombra. En la autopista, al acelerar para rebasar, el pedal se atora bajo el borde del tapete. El carro sigue acelerando. Recuerda la lección: pone **neutral**, frena con firmeza y se orilla; el motor ruge en neutral hasta que lo apaga ya detenido. Quita el tapete sobrante y desde entonces usa solo el original con sus ganchos.`,
      prac: { s:"v", t:"Conoce los controles de emergencia de tu carro", tiempo:"15 min", h:"Manual, tu carro estacionado, los [escenarios «¿Qué harías?»](#/simulacion/ESC).", seg:"Todo con el carro estacionado y el motor apagado.", pasos:["Busca en el manual cómo apagar el motor en marcha.", "Revisa que los tapetes estén sujetos y no encimados.", "Practica poner N rápido con el carro apagado (sin forzar).", "Resuelve los escenarios de acelerador trabado y motor apagado en marcha."], obs:"Sabes cómo poner neutral y apagar el motor en una emergencia.", sim:"ESC" },
      mitos: ["«Si se pierde la asistencia, se pierde la dirección.» El volante sigue funcionando, pero pesado.", "«Con el acelerador trabado hay que apagar el motor y sacar la llave.» Primero neutral; sacar la llave puede bloquear el volante.", "«Dos tapetes protegen más.» Pueden atorar el acelerador."],
      taller: `Después de cualquiera de estas fallas, lleva el carro a revisar antes de volver a manejarlo con normalidad. Un acelerador que se traba o un motor que se apaga solo son fallas de seguridad.`,
      res: ["Sin asistencia, la dirección funciona pero pesa: sujeta con ambas manos.", "Acelerador trabado: neutral, freno firme y apagar ya detenido.", "Motor apagado en marcha: frena con fuerza y oríllate; intenta arrancar en N.", "Sin luces: prueba otras luces, intermitentes y oríllate.", "Calma, intermitentes, control, reducir velocidad y orillarse."],
      q: [
        { t:"om", p:"El volante se pone muy pesado de pronto. ¿Qué pasó?", o:["Se perdió la asistencia, no la dirección", "Se rompió la dirección", "Se ponchó una llanta trasera", "Nada"], c:0, e:"Sujeta con ambas manos." },
        { t:"om", p:"Si el motor se apaga en marcha, ¿qué pasa con los frenos?", o:["Funcionan, pero sin servofreno hay que pisar más fuerte", "Dejan de funcionar", "Frenan mejor", "Se bloquean"], c:0, e:"Quedan una o dos frenadas asistidas." },
        { t:"vf", p:"Un tapete encimado puede atorar el acelerador.", c:true, e:"Usa solo el tapete correcto con sus ganchos." },
        { t:"om", p:"Fallan las luces bajas de noche. ¿Qué intentas?", o:["Altas, antiniebla o intermitentes y orillarte", "Seguir a oscuras", "Acelerar", "Apagar el motor"], c:0, e:"Suelen estar en circuitos distintos." },
        { t:"om", p:"¿Qué hace la prioridad de freno?", o:["Corta el acelerador si pisas freno y acelerador a la vez", "Frena sola en cada semáforo", "Apaga las luces", "Nada"], c:0, e:"Existe en muchos carros modernos." }
      ]
    },
    {
      id: "20.6", t: "Batería muerta lejos de casa", min: 25,
      d: "Pasar corriente, arrancador portátil, empujar un estándar (cuándo sí y cuándo no), servicio de asistencia.",
      preg: "El carro no arranca en un estacionamiento lejano. Tienes tres o cuatro opciones; algunas pueden dañar el carro si se hacen mal.",
      obj: ["Confirmar que el problema es la batería.", "Elegir el método de arranque adecuado.", "Evitar daños al carro."],
      txt: `## Primero, confirma que es la batería
Recuerda el árbol de la lección [19.8](#/leccion/19.8): si no pasa nada o hace **clic-clic-clic** con luces que bajan, es la batería (o los bornes). Si gira normal pero no prende, **pasar corriente no ayudará**. Antes de nada, mueve los **bornes**: un borne flojo se parece mucho a una batería muerta.

## Opción 1: arrancador portátil (la más sencilla)
Una batería de litio con pinzas. Con el carro apagado: pinza **roja** al borne **+**, pinza **negra** a una **masa** (metal sin pintar del motor o el punto de masa indicado en el manual), enciende el arrancador y da marcha. Retira en orden inverso. Ten el arrancador **cargado** (cada 3 meses).

## Opción 2: pasar corriente con otro carro
Sigue la secuencia completa de la lección [14.7](#/leccion/14.7):
1. Ambos carros apagados, sin tocarse, con freno de mano.
2. **Rojo** al + de la batería muerta; **rojo** al + de la buena.
3. **Negro** al − de la buena; **negro** a una **masa** del carro averiado, lejos de la batería (no al − de la batería muerta: una chispa ahí podría encender el hidrógeno).
4. Arranca el carro bueno y espera 2–5 minutos; luego intenta arrancar el averiado.
5. Retira en orden **inverso**.
🔴 No pases corriente a una batería **congelada**, **hinchada**, **agrietada** o que **huele a huevo podrido**. En **híbridos y eléctricos**, sigue el manual: algunos tienen puntos especiales y **no pueden** dar corriente a otro carro.

## Opción 3: empujar un carro estándar
Funciona solo en carros con **transmisión manual** y una batería que tenga **algo** de carga (la ECU y la bomba de combustible necesitan electricidad).
1. Llave en ON, clutch pisado, **segunda** marcha.
2. Que empujen (o aprovecha una bajada) hasta unos **10–15 km/h**.
3. Suelta el clutch **de golpe** y, cuando el motor prenda, písalo de nuevo y acelera un poco.
**Cuándo no:** en **automáticos** (no funciona y puede dañar la transmisión), en carros con **catalizador** si se intenta muchas veces (el combustible sin quemar lo daña), en híbridos y eléctricos, o si quienes empujan corren riesgo por el tráfico o una pendiente.

## Opción 4: asistencia vial
Tu **seguro**, tu tarjeta o un club de automóviles suelen incluir el paso de corriente o el cambio de batería en el lugar. Es la opción más segura si no tienes equipo o te sientes inseguro.

## Después de arrancar
- Deja el motor **encendido** al menos 20–30 minutos (manejando, no en ralentí) para recargar un poco la batería.
- No apagues el carro hasta llegar a casa o a un taller.
- Averigua **por qué** se descargó: ¿luces olvidadas? ¿batería vieja? ¿alternador? Una batería que se descarga sola necesita una **prueba de carga** y del sistema de carga (lección [18.8](#/leccion/18.8)).`,
      asi: `Busca en el manual de tu carro los puntos para pasar corriente (a veces hay un borne + remoto bajo el cofre si la batería está en la cajuela o bajo un asiento) y si tu carro puede dar o recibir corriente. Revisa si tu seguro incluye asistencia vial y guarda el número.`,
      ej: `**Empujar un automático.** En un estacionamiento, unos amigos intentan arrancar empujando el carro de Valeria, que es automático. No funciona y se cansan. Un señor les explica que en un automático no sirve. Él tiene un arrancador portátil en su carro: en dos minutos el carro prende. Valeria maneja media hora antes de volver a casa y al día siguiente hace que prueben la batería: tenía 6 años y estaba agotada.`,
      prac: { s:"v", t:"Prepárate para una batería muerta", tiempo:"15 min", h:"Manual, tu kit, el número de asistencia vial.", pasos:["Localiza en tu carro la batería o los puntos remotos de + y masa.", "Lee la secuencia de pasar corriente y repítela en voz alta.", "Revisa si tu carro es estándar o automático y si puede empujarse.", "Guarda el número de asistencia vial en el teléfono y en papel."], obs:"Sabes qué opción usar en tu carro y tienes el número de asistencia." },
      mitos: ["«Un automático se puede arrancar empujando.» No funciona y puede dañar la transmisión.", "«El último cable negro va al − de la batería muerta.» Va a una masa lejos de la batería.", "«Al prender, ya está cargada.» Necesita un buen rato de manejo y averiguar la causa."],
      taller: `Si la batería se descarga más de una vez, pide una prueba de carga de la batería y del sistema de carga (alternador) y una revisión de consumos parásitos.`,
      res: ["Confirma que es la batería: clic o nada, y bornes firmes.", "Un arrancador portátil cargado es la opción más sencilla.", "Al pasar corriente, el último negro va a una masa lejos de la batería.", "Empujar solo sirve en carros estándar.", "Después maneja 20–30 minutos y averigua la causa."],
      q: [
        { t:"om", p:"¿Dónde va el último cable negro al pasar corriente?", o:["A una masa del carro averiado, lejos de la batería", "Al + de la batería muerta", "Al − de la batería muerta siempre", "Al escape"], c:0, e:"Evita una chispa cerca del hidrógeno." },
        { t:"vf", p:"Un carro automático se puede arrancar empujándolo.", c:false, e:"Solo funciona en estándar." },
        { t:"om", p:"La batería está hinchada y huele a huevo podrido. ¿Pasas corriente?", o:["No: pido asistencia y la cambio", "Sí, rápido", "Sí, con el motor del otro acelerado", "Le echo agua"], c:0, e:"Puede explotar.", critica:true },
        { t:"om", p:"El motor gira normal pero no prende. ¿Sirve pasar corriente?", o:["No: la batería está bien, falta combustible, chispa o compresión", "Sí siempre", "Solo de noche", "Sí, con dos carros"], c:0, e:"Rama 3 del árbol." },
        { t:"om", p:"Al lograr arrancar, ¿qué haces?", o:["Manejar 20–30 minutos y averiguar la causa", "Apagarlo de inmediato", "Dejarlo en ralentí 2 minutos", "Nada"], c:0, e:"La batería necesita recargarse." }
      ]
    },
    {
      id: "20.7", e: true, t: "Qué hacer en un accidente", min: 40,
      d: "Asegurar el lugar, señalizar, llamar al 911 o al 112, no mover a los heridos salvo peligro, datos y fotos, seguro y ajustador.",
      preg: "Después de un choque, los nervios hacen olvidar lo básico. Un plan sencillo te ayuda a proteger a las personas primero y tus derechos después.",
      obj: ["Asegurar el lugar y proteger a las personas.", "Pedir ayuda y ayudar sin causar más daño.", "Reunir los datos y documentar el accidente."],
      txt: `## La regla PAS
Los primeros auxilios siguen tres pasos: **Proteger, Avisar, Socorrer**.

## 1. Proteger
- **Detente** (no huyas: es un delito en casi todos los países) en el lugar más seguro posible. Si el choque es **leve** y no hay heridos, muchos reglamentos piden **mover** los carros fuera del carril para no causar otro accidente (toma antes fotos rápidas de la posición si puedes hacerlo con seguridad).
- **Apaga el motor**, pon el **freno de mano** y enciende las **intermitentes**.
- Ponte el **chaleco** y coloca los **triángulos**.
- Revisa si hay **riesgo de incendio** (olor a gasolina, humo): aléjate y aleja a los demás.
- **No fumes** cerca.
- Protégete tú: no camines por los carriles con tráfico.

## 2. Avisar
- Llama al número de **emergencias** de tu país (por ejemplo, **911** en gran parte de América o **112** en Europa y muchos otros países) si hay **heridos**, riesgo de incendio, carros bloqueando una vía rápida o si el otro conductor no coopera.
- Di **dónde** estás (carretera, kilómetro, calle, referencias), **qué pasó**, **cuántos** heridos hay y su estado, y si hay **riesgos** (fuego, combustible, carga peligrosa).
- **No cuelgues** hasta que te lo digan.

## 3. Socorrer
- **No muevas a los heridos**, salvo que haya un **peligro inmediato** (fuego, riesgo de otro choque): una lesión de columna puede empeorar.
- **No les quites el casco** a los motociclistas.
- Si sabes primeros auxilios, aplícalos (controlar una hemorragia presionando, mantener a la persona abrigada y tranquila). Si no, acompaña y habla con ellos.
- No des de comer ni de beber a los heridos.

## 4. Documentar
Cuando todos estén a salvo:
- **Fotos**: los carros desde varios ángulos, los daños, las **placas**, la posición, las marcas en el piso, las señales y el semáforo, el clima.
- **Datos del otro conductor:** nombre, licencia, teléfono, placas, modelo y color, **aseguradora y número de póliza**.
- **Testigos:** nombre y teléfono.
- Anota la hora y el lugar exactos.
- Si interviene la **policía**, pide el número del reporte.

## 5. El seguro
- Llama a tu **aseguradora** desde el lugar (el número está en tu póliza): en muchos países envían un **ajustador** que levanta el reporte y decide la responsabilidad.
- **No firmes** nada que no entiendas, **no admitas culpa** por escrito ni hagas acuerdos en efectivo sin que lo revise tu seguro.
- Mantén la calma y el respeto: discutir no ayuda.

## Después
- Aunque te sientas bien, ve al **médico**: algunas lesiones (cuello, golpes en la cabeza) aparecen horas después.
- Revisa el carro: una pieza de suspensión doblada o una bolsa de aire activada requieren taller (🔴 no manejes un carro con la dirección o la suspensión dañadas).

Practica las decisiones en los [escenarios «¿Qué harías?»](#/simulacion/ESC).`,
      asi: `Guarda en tu teléfono y en papel en la guantera: el número de emergencias de tu país, el de tu aseguradora y tu número de póliza. Comprueba que tu póliza esté vigente y qué incluye.`,
      ej: `**El choque leve que se complicó.** En un crucero, a Lucía la golpean por atrás a baja velocidad. Nadie está herido. El otro conductor le propone «arreglarlo en efectivo» y se va con prisa; ella no toma sus placas. Al día siguiente, el presupuesto del taller es mucho mayor que lo prometido y el teléfono que le dio no contesta. La próxima vez, Lucía tomará fotos de las placas y los daños, los datos del seguro del otro conductor y llamará a su aseguradora desde el lugar.`,
      prac: { s:"v", t:"Prepara tu plan para un accidente", tiempo:"15 min", h:"Teléfono, póliza del seguro, papel, los [escenarios «¿Qué harías?»](#/simulacion/ESC).", pasos:["Anota el número de emergencias, el de tu seguro y tu póliza en el teléfono y en papel.", "Haz una lista de los datos que pedirías al otro conductor.", "Repite en voz alta los pasos Proteger, Avisar y Socorrer.", "Resuelve el escenario de accidente."], obs:"Tienes los números a la mano y sabes la secuencia.", sim:"ESC" },
      mitos: ["«Hay que sacar a los heridos del carro de inmediato.» Solo si hay un peligro inmediato.", "«Si el choque es leve, no hace falta datos.» Sin datos ni fotos es difícil reclamar.", "«Me siento bien, no necesito médico.» Algunas lesiones aparecen horas después."],
      taller: `Después de un choque, aunque parezca leve, revisa la suspensión, la dirección, la alineación y los sensores de asistencia (ADAS), que pueden necesitar calibración.`,
      res: ["Proteger, Avisar, Socorrer.", "Intermitentes, chaleco, triángulos y atención al riesgo de incendio.", "Llama a emergencias con dónde, qué pasó y cuántos heridos.", "No muevas a los heridos salvo peligro inmediato.", "Fotos, datos del otro conductor y su seguro; llama a tu aseguradora."],
      q: [
        { t:"ord", p:"Ordena la regla de primeros auxilios:", o:["Proteger", "Avisar", "Socorrer"], e:"PAS.", critica:true },
        { t:"om", p:"Hay un herido consciente dentro de un carro sin riesgo de incendio. ¿Lo sacas?", o:["No: lo acompaño y espero a los servicios de emergencia", "Sí, de inmediato", "Lo jalo de los brazos", "Le doy agua"], c:0, e:"Una lesión de columna puede empeorar.", critica:true },
        { t:"om", p:"¿Qué datos pides al otro conductor?", o:["Nombre, licencia, placas, teléfono, aseguradora y póliza", "Solo su nombre", "Nada", "Su dirección de correo"], c:0, e:"Y toma fotos." },
        { t:"vf", p:"A un motociclista accidentado conviene quitarle el casco de inmediato.", c:false, e:"Solo personal capacitado, salvo que no pueda respirar.", critica:true },
        { t:"om", p:"¿Qué no debes hacer con tu seguro?", o:["Firmar o admitir culpa sin entender lo que firmas", "Llamar desde el lugar", "Dar el número de póliza", "Tomar fotos"], c:0, e:"Deja que el ajustador lo revise." }
      ]
    },
    {
      id: "20.8", t: "Incendio en el carro", min: 30,
      d: "Detenerse, apagar el motor, sacar a todos, alejarse; no abrir el cofre si sale humo; uso del extintor (PAS).",
      preg: "Sale humo de debajo del cofre. ¿Tu primer impulso es abrirlo para ver qué pasa? Podría ser el último error.",
      obj: ["Reconocer las señales de un incendio.", "Evacuar el carro con seguridad.", "Usar un extintor correctamente, solo si es seguro."],
      txt: `Los incendios de carros suelen empezar por **fugas de combustible**, **cortos eléctricos**, **sobrecalentamiento** (del motor, del catalizador o de los frenos) o accesorios mal instalados. Son raros, pero rápidos: un carro puede quedar envuelto en llamas en pocos minutos.

## Señales
- **Humo** saliendo del cofre o de debajo del carro.
- **Olor** a plástico quemado o a gasolina (lección [19.4](#/leccion/19.4)).
- **Fusibles** que se funden de forma repetida, luces que parpadean.
- Temperatura alta y olor a quemado.

## Qué hacer
1. **Detente** en cuanto sea seguro, en un lugar **lejos** de gasolineras, edificios, otros carros y pasto seco.
2. **Apaga el motor** (corta el combustible y la electricidad de muchos sistemas).
3. **Saca a todos** del carro de inmediato. Deja las cosas: nada vale más que una persona.
4. **Aléjate** al menos **30 metros** (unos 100 pies), en dirección contraria al viento y fuera del tráfico. Advierte a los demás.
5. **Llama a emergencias** (911, 112 o el de tu país).
6. **No abras el cofre** si sale humo de él: el aire que entra **aviva el fuego** de golpe y las llamas pueden alcanzarte.
7. **No vuelvas** al carro por tus pertenencias.

## Usar el extintor (solo si es seguro)
Solo si el fuego es **pequeño**, acaba de empezar, tienes un **extintor adecuado** (polvo ABC), una **vía de escape** a tu espalda y **todos** están a salvo. Si el fuego está en el compartimento del motor, **no abras el cofre por completo**: dirige la descarga por las rendijas de la parrilla, por debajo de la defensa o por la pequeña abertura del cofre si ya está abierta.
La técnica **PAS** del extintor (también llamada **PASS**):
- **P**: quita el **pasador** de seguridad.
- **A**: **apunta** la boquilla a la **base** de las llamas, no al humo.
- **S**: **aprieta** la palanca y **barre** de lado a lado.
Mantente a **2–3 metros**, de espaldas al viento. Si el fuego no se apaga en unos segundos o crece, **aléjate**.

## Híbridos y eléctricos
Las **baterías de alto voltaje** en llamas son muy difíciles de apagar, pueden reavivarse horas después y emiten gases tóxicos. **Aléjate**, llama a emergencias y avisa que es un vehículo **eléctrico o híbrido** (lección [16.7](#/leccion/16.7)).

## Prevención
- Atiende cualquier **olor** a gasolina o a quemado y cualquier fusible que se funda varias veces.
- Instalaciones eléctricas (audio, luces, alarmas) hechas por **profesionales**, con fusible cerca de la batería (lección [22.9](#/leccion/22.9)).
- No estaciones sobre **pasto seco**: el catalizador caliente puede encenderlo.
- Lleva el **extintor** sujeto y vigente.`,
      asi: `Revisa tu extintor (si tienes): ¿la aguja del manómetro está en verde? ¿Tiene fecha vigente? ¿Está sujeto? Lee sus instrucciones sin quitar el pasador y localiza por dónde podrías dirigir la descarga hacia el compartimento del motor sin abrir el cofre.`,
      ej: `**El cofre que no se abrió.** En una carretera, sale humo del cofre del carro de Miguel. Se orilla, apaga el motor y baja a su familia, que se aleja con él. Siente la tentación de abrir el cofre para ver, pero recuerda que el aire avivaría el fuego. Llama a emergencias y, desde un lado, descarga el extintor por la parrilla con la técnica PAS. El humo disminuye. Los bomberos llegan y confirman que fue un corto en un cable de unas luces instaladas sin fusible.`,
      prac: { s:"v", t:"Revisa tu extintor y ensaya la técnica PAS", tiempo:"10 min", h:"El extintor del carro (sin descargarlo).", seg:"No quites el pasador ni descargues el extintor en el ensayo.", pasos:["Revisa la presión (aguja en verde), la fecha y la sujeción del extintor.", "Lee las instrucciones de la etiqueta.", "Ensaya los movimientos de PAS sin quitar el pasador.", "Decide dónde te alejarías y desde dónde llamarías si tu carro se incendia."], obs:"Tu extintor está vigente y sabes usarlo.", alt:"Resuelve el escenario de incendio en los [escenarios «¿Qué harías?»](#/simulacion/ESC).", sim:"ESC" },
      mitos: ["«Hay que abrir el cofre para apagar el fuego.» El aire lo aviva.", "«Se apunta el extintor a las llamas altas.» Se apunta a la base.", "«Los carros explotan como en las películas.» Arden rápido, pero la explosión es muy rara; el peligro real es el fuego y el humo tóxico."],
      taller: `Después de un conato de incendio, el carro no debe usarse hasta que un taller revise el cableado, el combustible y los daños. Las instalaciones eléctricas añadidas deben llevar fusible.`,
      res: ["Detente lejos de riesgos, apaga el motor y saca a todos.", "Aléjate unos 30 metros y llama a emergencias.", "No abras el cofre si sale humo.", "Extintor solo si es seguro: Pasador, Apuntar a la base, apretar y barrer.", "En híbridos y eléctricos, aléjate y avisa a los bomberos."],
      q: [
        { t:"om", p:"Sale humo del cofre en marcha. ¿Qué haces primero?", o:["Detenerme en un lugar seguro, apagar el motor y sacar a todos", "Abrir el cofre", "Seguir hasta casa", "Echar agua"], c:0, e:"Las personas primero.", critica:true },
        { t:"om", p:"¿A dónde apuntas el extintor?", o:["A la base de las llamas", "Al humo", "Hacia arriba", "A la llanta"], c:0, e:"Y barre de lado a lado." },
        { t:"om", p:"¿A qué distancia te alejas de un carro en llamas?", o:["Al menos 30 metros", "1 metro", "5 metros", "No te alejas"], c:0, e:"Y fuera del tráfico." },
        { t:"vf", p:"Conviene regresar al carro en llamas por la cartera si el fuego parece pequeño.", c:false, e:"Nada vale más que una persona.", critica:true },
        { t:"om", p:"¿Por qué no se estaciona sobre pasto seco?", o:["El catalizador caliente puede encenderlo", "Se ensucian las llantas", "Por estética", "No hay problema"], c:0, e:"Alcanza temperaturas muy altas." }
      ]
    },
    {
      id: "20.9", t: "Manejar con lluvia, niebla y de noche", min: 35,
      d: "Aquaplaning, distancia de seguimiento, luces correctas, cruzar agua (no si no ves el fondo).",
      preg: "Con lluvia, el carro necesita casi el doble de distancia para detenerse. ¿Cómo ajustas tu manejo?",
      obj: ["Ajustar la velocidad y la distancia al clima.", "Reaccionar ante el aquaplaning.", "Usar las luces correctas y saber cuándo no cruzar agua."],
      txt: `## Lluvia
- **Reduce la velocidad** y **duplica la distancia** de seguimiento: en piso mojado la distancia de frenado puede aumentar mucho (compruébalo con la [calculadora C7](#/calculadora/C7)).
- Los **primeros minutos** de lluvia son los más resbalosos: el agua levanta el aceite y el polvo acumulados.
- Enciende las **luces bajas** (no solo las de posición) y usa limpiadores en buen estado.
- Movimientos **suaves**: frenar, acelerar y girar sin brusquedad.
- Evita las **marcas pintadas** y las tapas metálicas, que resbalan más.
- **No uses el control de crucero** en piso mojado.

## Aquaplaning (hidroplaneo)
Cuando hay una capa de agua más gruesa de lo que el dibujo de la llanta puede evacuar, la llanta **flota** y pierde contacto con el piso (lección [13.1](#/leccion/13.1)). Se nota porque la dirección se siente **ligera**, el motor sube de rpm sin acelerar el carro y el carro no responde.
**Qué hacer:**
1. **Suelta el acelerador** con suavidad.
2. **No frenes** de golpe ni gires bruscamente.
3. Mantén el volante **recto** (o en la dirección en la que quieres ir).
4. Espera a sentir de nuevo el agarre; luego frena con suavidad si hace falta.
**Prevenir:** llantas con buen **dibujo** (más de 3 mm para lluvia) y bien **infladas**, velocidad reducida en charcos y vías con agua acumulada.

## Niebla
- **Luces bajas** y **antiniebla** delanteras y trasera (si las tienes); **no** uses las **altas**: la luz rebota en la niebla y deslumbra.
- Reduce mucho la velocidad: debes poder **detenerte dentro de la distancia que ves**.
- Guíate por las **líneas** del borde derecho; aumenta la distancia.
- Si la niebla es muy densa, sal de la vía a un lugar **seguro** (no al acotamiento de una autopista) y espera.
- Apaga la antiniebla trasera cuando la visibilidad mejore: deslumbra al de atrás.

## De noche
- Revisa que todas las **luces** funcionen y que los **faros** estén limpios y bien alineados (lección [15.1](#/leccion/15.1)).
- Usa las **altas** en carreteras sin iluminación y **cámbialas a bajas** ante un carro de frente o uno adelante.
- Si te deslumbran, mira hacia la **línea del borde derecho** y reduce la velocidad.
- La **fatiga** se nota más de noche: descansa (lección [20.10](#/leccion/20.10)).
- Ten limpio el parabrisas **por dentro**: la película grasosa aumenta el deslumbramiento.

## Cruzar agua
- **No cruces** si no ves el fondo ni sabes la profundidad, o si el agua **corre**: con **30 cm** de agua en movimiento un carro puede ser arrastrado, y con unos **60 cm** puede flotar.
- Si el agua es baja y quieta: entra **despacio**, a velocidad constante, sin detenerte, para formar una pequeña ola delante.
- Si el agua entra por la **toma de aire**, el motor puede sufrir un **hidrobloqueo** (el agua no se comprime y dobla las bielas).
- Después, **prueba los frenos** suavemente varias veces para secarlos.
- **Si el carro empieza a flotar o el agua sube**, abandona el carro y ve a un lugar alto.

## Hielo y nieve (si aplica)
Reduce mucho la velocidad, aumenta mucho la distancia, ten cuidado en **puentes** y **sombras** (se congelan primero) y usa llantas de invierno o cadenas donde lo exijan.`,
      asi: `Mide la profundidad del dibujo de tus llantas con una moneda o un medidor (lección [13.5](#/leccion/13.5)). Comprueba que tus luces bajas, altas y antiniebla funcionen y que sepas encenderlas sin mirar.`,
      ej: `**La dirección ligera.** En una autopista con lluvia fuerte, a 110 km/h, el volante del carro de Diana de pronto se siente **ligero** y el motor sube de rpm. Es aquaplaning. Ella suelta el acelerador sin frenar y mantiene el volante recto. Dos segundos después las llantas vuelven a agarrar. Desde entonces baja a 80 km/h con lluvia fuerte y revisó sus llantas: tenían solo 2 mm de dibujo.`,
      prac: { s:"v", t:"Revisa tu carro para lluvia y noche", tiempo:"15 min", h:"Medidor de dibujo o moneda, manómetro, un acompañante.", pasos:["Mide la profundidad del dibujo en las cuatro llantas.", "Revisa la presión.", "Prueba luces bajas, altas, antiniebla y limpiadores.", "Limpia el parabrisas por dentro y por fuera.", "Calcula con la [calculadora C7](#/calculadora/C7) la distancia de frenado en seco y en mojado a 80 km/h."], obs:"Tus llantas tienen dibujo suficiente y todas las luces funcionan.", calc:"C7" },
      mitos: ["«Con niebla, las altas ayudan a ver mejor.» La luz rebota y deslumbra.", "«En aquaplaning hay que frenar fuerte.» Suelta el acelerador y mantén el volante recto.", "«Un carro alto puede cruzar cualquier agua.» El agua en movimiento arrastra cualquier carro."],
      taller: `Si el motor se apagó al cruzar agua, **no intentes arrancarlo**: puede tener agua en los cilindros. Llama a una grúa. Después de manejar por agua profunda, revisa el aceite del motor y de los diferenciales por si entró agua.`,
      res: ["Con lluvia, reduce la velocidad y duplica la distancia.", "Aquaplaning: suelta el acelerador, no frenes y mantén el volante recto.", "En niebla, luces bajas y antiniebla, nunca altas.", "De noche, cambia a bajas ante otro carro y descansa.", "No cruces agua si no ves el fondo o si corre."],
      q: [
        { t:"om", p:"La dirección se siente ligera de pronto con lluvia fuerte. ¿Qué haces?", o:["Soltar el acelerador sin frenar y mantener el volante recto", "Frenar fuerte", "Girar bruscamente", "Acelerar"], c:0, e:"Es aquaplaning.", critica:true },
        { t:"om", p:"¿Qué luces usas con niebla?", o:["Bajas y antiniebla", "Altas", "Ninguna", "Solo intermitentes"], c:0, e:"Las altas rebotan." },
        { t:"vf", p:"Con unos 30 cm de agua en movimiento, un carro puede ser arrastrado.", c:true, e:"No cruces agua que corre.", critica:true },
        { t:"om", p:"¿Por qué los primeros minutos de lluvia son los más resbalosos?", o:["El agua levanta el aceite y el polvo acumulados", "Porque hace frío", "Porque es de noche", "No lo son"], c:0, e:"Ten mucho cuidado al empezar a llover." },
        { t:"om", p:"El motor se apagó al cruzar agua. ¿Qué haces?", o:["No intentar arrancarlo y pedir grúa", "Arrancarlo varias veces", "Empujarlo", "Acelerar al arrancar"], c:0, e:"Podría haber agua en los cilindros." }
      ]
    },
    {
      id: "20.10", t: "Conducción defensiva y eficiente", min: 35,
      d: "Regla de los 3 segundos, puntos ciegos, fatiga y alcohol, ahorro de combustible al manejar.",
      preg: "La mayoría de los accidentes no los causa una falla mecánica, sino una decisión. ¿Cómo manejar para que los errores de otros no te alcancen?",
      obj: ["Aplicar la regla de los 3 segundos y vigilar los puntos ciegos.", "Reconocer la fatiga y los riesgos del alcohol y el celular.", "Manejar de forma eficiente para ahorrar combustible y desgaste."],
      txt: `## Conducción defensiva
Manejar a la defensiva es **anticiparse** a los errores de los demás y dejarse **espacio** para reaccionar.

### La regla de los 3 segundos
Elige un punto fijo (un poste, una señal). Cuando el carro de adelante lo pase, cuenta «mil uno, mil dos, mil tres». Si llegas al punto antes de terminar, vas **demasiado cerca**. Con lluvia, de noche o con carga, usa **4–6 segundos**.

### Mira lejos y alrededor
- Mira **12–15 segundos adelante**, no solo el carro de enfrente: verás los frenazos antes de que lleguen.
- Revisa los **espejos** cada 5–8 segundos.
- Los **puntos ciegos**: zonas que no cubren los espejos, a los lados y un poco atrás. Antes de cambiar de carril, **voltea la cabeza** brevemente. Ajusta los espejos laterales hacia afuera para reducirlos. Los camiones tienen puntos ciegos enormes: si no ves sus espejos, ellos no te ven.
- Ten siempre una **salida**: no te quedes encerrado entre carros; deja espacio a un lado.

### Comunica
Direccionales con anticipación, luces encendidas, contacto visual con peatones y otros conductores. No supongas que los demás harán lo correcto.

### Lo que mata: velocidad, alcohol, cansancio, celular, cinturón
- **Alcohol y drogas:** incluso poco alcohol reduce los reflejos y aumenta la confianza. Si bebes, **no manejes**.
- **Fatiga:** bostezos, parpadeo, no recordar los últimos kilómetros, salirse del carril. Descansa **cada 2 horas** o 200 km; si tienes sueño, detente en un lugar seguro y duerme 15–20 minutos. Abrir la ventana o subir el volumen **no** funciona.
- **Celular:** escribir un mensaje a 80 km/h es manejar a ciegas decenas de metros. Ponlo en modo de conducción o fuera de alcance.
- **Cinturón** para todos, siempre; niños en **sillas** adecuadas a su edad y peso, en el asiento trasero.
- **Velocidad** adecuada a las condiciones, no solo al límite.

## Conducción eficiente
Ahorra combustible (y frenos, llantas y motor):
- **Acelera con suavidad** y cambia de marcha pronto (en estándar, alrededor de 2 000–2 500 rpm en gasolina; menos en diésel).
- **Anticipa**: suelta el acelerador antes de un semáforo en rojo o un tráfico detenido; el **corte de inyección** en desaceleración gasta casi nada.
- Mantén una **velocidad constante**; usa el crucero en carretera seca.
- **Velocidad moderada**: la resistencia del aire crece con el **cuadrado** de la velocidad (lección [2.3](#/leccion/2.3)); ir a 100 en lugar de 120 ahorra bastante.
- **Presión correcta** de llantas y **peso** innecesario fuera; quita los portaequipajes del techo si no los usas.
- **A/C** con moderación en ciudad; en carretera, mejor A/C que ventanas abiertas (por la aerodinámica).
- Evita el **ralentí largo**: más de un minuto detenido, a menudo conviene apagar (el start-stop lo hace solo).
- Planea los viajes: varios mandados en un solo recorrido, con el motor caliente.

Mide tu mejora con la [calculadora C6](#/calculadora/C6) y tu registro de consumo (lección [19.9](#/leccion/19.9)).`,
      asi: `En tu próximo trayecto, cuenta los 3 segundos detrás del carro de adelante varias veces. Ajusta tus espejos laterales para reducir los puntos ciegos (inclínate hacia la ventana y ajusta el espejo hasta casi no ver tu carro). Pon el teléfono en modo de conducción.`,
      ej: `**Los 3 segundos que evitaron el choque.** En una avenida, el carro de adelante de Leonardo frena de golpe por un perro. Leonardo, que mantenía 3 segundos de distancia, frena con calma y se detiene con espacio de sobra. El carro de atrás, que iba pegado a él, se detiene a centímetros. Con un segundo de distancia, habría habido un choque en cadena.`,
      prac: { s:"v", t:"Aplica la regla de los 3 segundos y la conducción eficiente", tiempo:"Un trayecto", h:"Tu carro, la [calculadora C6](#/calculadora/C6).", seg:"Practica solo en condiciones seguras y sin distraerte.", pasos:["Ajusta tus espejos para reducir los puntos ciegos.", "Durante un trayecto, mide varias veces la distancia de 3 segundos.", "Practica anticipar los semáforos soltando el acelerador.", "Compara tu consumo de una semana de manejo eficiente con la anterior."], obs:"Mantienes la distancia de 3 segundos y tu consumo mejora.", calc:"C6" },
      mitos: ["«Un poco de alcohol no afecta.» Reduce los reflejos y aumenta la confianza.", "«Bajar la ventana quita el sueño.» Solo descansar funciona.", "«Acelerar fuerte y frenar tarde ahorra tiempo.» Ahorra muy poco tiempo y gasta mucho combustible y frenos."],
      taller: `Un carro bien mantenido es más seguro y eficiente: frenos, llantas, alineación, luces y limpiadores en buen estado son parte de la conducción defensiva.`,
      res: ["Mantén al menos 3 segundos de distancia; más con lluvia o de noche.", "Mira lejos, revisa espejos y voltea antes de cambiar de carril.", "Nunca manejes con alcohol, cansado o con el celular en la mano.", "Acelera suave, anticipa y mantén una velocidad moderada y constante.", "Presión correcta y poco peso ahorran combustible."],
      q: [
        { t:"om", p:"¿Cuál es la distancia mínima recomendada en seco?", o:["3 segundos", "1 segundo", "10 metros siempre", "Ninguna"], c:0, e:"Más con lluvia o de noche." },
        { t:"om", p:"Bostezas, parpadeas y no recuerdas los últimos kilómetros. ¿Qué haces?", o:["Detenerme en un lugar seguro y dormir 15–20 minutos", "Subir el volumen", "Abrir la ventana y seguir", "Acelerar para llegar antes"], c:0, e:"Solo el descanso funciona.", critica:true },
        { t:"vf", p:"Antes de cambiar de carril conviene voltear la cabeza para revisar el punto ciego.", c:true, e:"Los espejos no lo cubren todo." },
        { t:"om", p:"¿Qué ahorra más combustible en carretera?", o:["Ir a 100 en lugar de 120 km/h", "Ir más rápido", "Llevar el portaequipajes vacío", "Llantas bajas"], c:0, e:"La resistencia del aire crece con el cuadrado de la velocidad." },
        { t:"om", p:"Si no ves los espejos de un camión…", o:["El conductor tampoco te ve", "Él te ve perfectamente", "No importa", "Vas a la distancia correcta"], c:0, e:"Estás en su punto ciego." }
      ]
    }
  ]
});
