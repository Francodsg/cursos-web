// M14. Sistema eléctrico, batería y arranque
registrarModulo({
  id: "m14", n: 14, nivel: 4, t: "Sistema eléctrico, batería y arranque", quizMin: 25, quizN: 15,
  obj: "Explicar la batería, el arranque y la carga, usar el multímetro en el carro y resolver fallas eléctricas comunes.",
  acts: ["Medir el voltaje de la batería en reposo y con el motor encendido (lección 14.6).", "Localizar la caja de fusibles e identificar los fusibles con el diagrama de la tapa (lección 14.5).", "Limpiar los bornes de la batería desconectando primero el negativo (lección 14.2).", "Probar arranques con distintas baterías en la simulación [S16](#/simulacion/S16)."],
  sims: ["S16"], calcs: ["C13"],
  eval: "Quiz de módulo de 15 preguntas (25 min), con preguntas críticas sobre cómo pasar corriente. Se aprueba con el 70 %. Este módulo se complementa con el sitio «Cómo funciona la electricidad».",
  extra: [
    { t:"ord", p:"Ordena cómo se conectan los cables para pasar corriente:", o:["Rojo al + de la batería descargada", "Rojo al + de la batería buena", "Negro al − de la batería buena", "Negro a una parte metálica del motor del carro descargado, lejos de la batería"], e:"La última conexión, a tierra y lejos de la batería, evita chispas junto al hidrógeno.", lec:"14.7", critica:true },
    { t:"om", p:"Con el motor encendido, ¿qué voltaje indica que el alternador carga bien?", o:["Entre unos 13,8 y 14,7 V", "12,0 V", "9 V", "18 V"], c:0, e:"En reposo la batería cargada marca unos 12,6 V.", lec:"14.4" }
  ],
  lecciones: [
    {
      id: "14.1", e: true, t: "Electricidad básica para el carro", min: 40,
      d: "Voltaje, corriente y resistencia; sistema de 12 V; tierra a chasis; circuito completo.",
      preg: "Tu carro tiene más de un kilómetro de cables, pero solo uno de los dos «polos» de cada aparato lleva cable. ¿Por dónde vuelve la corriente?",
      obj: ["Repasar voltaje, corriente, resistencia y potencia aplicados al carro.", "Explicar el sistema de 12 V con retorno por el chasis.", "Reconocer un circuito abierto y un cortocircuito."],
      txt: `Esta lección resume lo esencial; si quieres profundizar, el sitio hermano [«Cómo funciona la electricidad»](../como-funciona-la-electricidad/index.html) lo explica desde cero.

## Las cuatro magnitudes
| Magnitud | Qué es | Unidad | En el carro |
|---|---|---|---|
| **Voltaje (V)** | La «presión» que empuja a los electrones | Voltio (V) | 12 V (batería), 14 V con el motor encendido; 48 V en microhíbridos; 200–800 V en híbridos y eléctricos |
| **Corriente (I)** | Cuántos electrones pasan por segundo | Amperio (A) | Un foco: 5 A; los faros: 10 A; la marcha: **100–300 A** |
| **Resistencia (R)** | Lo que se opone al paso de la corriente | Ohmio (Ω) | Un mal contacto o un borne sulfatado añaden resistencia |
| **Potencia (P)** | La energía por segundo | Watt (W) | P = V × I: un foco de 55 W a 12 V consume unos 4,6 A |

**Ley de Ohm:** V = I × R. **Potencia:** P = V × I.

## El circuito completo
Para que algo eléctrico funcione, la corriente debe hacer un **recorrido cerrado**: sale del **positivo (+)** de la batería, pasa por un **fusible**, un **interruptor** o **relevador**, el **aparato** (foco, motor…) y **regresa** al **negativo (−)**.

## El chasis como cable de regreso
En un carro, el **negativo** de la batería está atornillado a la **carrocería** y al **motor** con cables gruesos (las **tierras** o masas). Así, toda la estructura metálica del carro funciona como el **cable de regreso**: cada aparato solo necesita un cable positivo y una conexión a cualquier parte metálica. Ahorra kilómetros de cable y peso.

Por eso las **tierras** son tan importantes: si un cable de tierra está oxidado o suelto, aparecen fallas raras (luces que bajan, testigos que se encienden, la marcha que no gira).

## Circuito abierto y cortocircuito
- **Circuito abierto:** el camino está **cortado** (cable roto, foco fundido, fusible fundido, conector suelto). No pasa corriente y el aparato no funciona.
- **Cortocircuito:** el positivo toca **tierra** antes de llegar al aparato (un cable pelado que roza la carrocería). La resistencia es casi cero, la corriente se dispara y el **fusible se funde** para proteger el cable. Sin fusible, el cable se calentaría hasta **incendiarse**.

## La batería no es inofensiva
Aunque 12 V no dan una descarga peligrosa al tocar los bornes con las manos secas, la batería puede entregar **cientos de amperios**: una llave que haga puente entre el + y la carrocería puede ponerse **al rojo** en segundos, quemar la mano o hacer explotar la batería (que libera **hidrógeno**). Por eso, al trabajar cerca de la batería, se desconecta primero el **negativo** (lección [14.2](#/leccion/14.2)).

> **Alto voltaje:** en híbridos y eléctricos, los cables **naranjas** llevan cientos de voltios y **sí** pueden matar. Nunca se tocan (lección [16.7](#/leccion/16.7)).`,
      asi: `Abre el cofre y sigue los dos cables gruesos de la batería: el **negativo (−, negro)** va a la carrocería o al motor (a veces hay dos: uno al chasis y otro al bloque); el **positivo (+, rojo)** va a la marcha y a la caja de fusibles. Busca también otros cables de tierra (trenzados o negros) atornillados al motor o a la carrocería.`,
      ej: `**Calcular la corriente de los faros.** Dos faros halógenos de 55 W y dos luces traseras de 5 W, más el tablero (10 W): P total = 55 + 55 + 5 + 5 + 10 = **130 W**. A 12 V: I = 130 / 12 ≈ **10,8 A**. Si dejas las luces encendidas con el motor apagado, una batería de 60 Ah con unos 30 Ah aprovechables (sin dañarla) se queda sin carga suficiente para arrancar en unas 30 / 10,8 ≈ **2,8 horas**. Compruébalo con la [calculadora C13](#/calculadora/C13).`,
      prac: { s:"v", t:"Sigue los cables de la batería", tiempo:"10 min", h:"Lámpara.", seg:"Motor apagado; no toques herramientas metálicas entre el + y la carrocería.", pasos:["Localiza los bornes + y − de la batería.", "Sigue el cable negativo hasta su conexión a tierra.", "Sigue el cable positivo hasta la marcha o la caja de fusibles.", "Busca otros cables de tierra del motor a la carrocería y revisa que estén firmes y sin óxido."], obs:"Sabes dónde están las tierras principales y su estado.", alt:"Calcula con la [calculadora C13](#/calculadora/C13) cuánto duran las luces encendidas.", calc:"C13" },
      mitos: ["«12 V no pueden hacer daño.» No electrocutan con las manos secas, pero un cortocircuito quema y la batería puede explotar.", "«Si el fusible se funde, se pone uno más grande.» El fusible protege el cable; uno más grande puede provocar un incendio.", "«Las tierras no importan.» Una tierra mala causa muchas fallas eléctricas raras."],
      taller: `Si notas olor a plástico quemado, humo de algún cable o un fusible que se funde una y otra vez, hay un cortocircuito: desconecta el negativo de la batería y lleva el carro al taller. Un incendio eléctrico puede empezar en minutos.`,
      res: ["Voltaje empuja, corriente fluye, resistencia se opone; P = V × I.", "Un circuito necesita un recorrido completo del + al −.", "El chasis y el motor son el cable de regreso (tierra).", "El cortocircuito dispara la corriente y el fusible lo protege.", "La batería puede dar cientos de amperios: cuidado con las herramientas."],
      q: [
        { t:"om", p:"¿Por dónde regresa la corriente en un carro?", o:["Por la carrocería y el motor (tierra)", "Por el aire", "Por las llantas", "Por el combustible"], c:0, e:"El negativo de la batería está unido al chasis." },
        { t:"num", p:"Un foco de 60 W funciona a 12 V. ¿Cuántos amperios consume?", r:5, tol:0.01, u:"A", e:"I = P / V = 60 / 12 = 5 A." },
        { t:"vf", p:"En un cortocircuito la corriente se dispara y el fusible se funde para proteger el cable.", c:true, e:"Sin fusible, el cable podría incendiarse." },
        { t:"om", p:"¿Qué pasa si una llave metálica toca a la vez el borne + y la carrocería?", o:["Hace un cortocircuito: se calienta mucho y puede provocar una explosión", "Nada", "Carga la batería", "Apaga el radio"], c:0, e:"La batería entrega cientos de amperios.", critica:true },
        { t:"om", p:"¿Qué es un circuito abierto?", o:["Un camino cortado por donde no pasa corriente", "Un cortocircuito", "Un circuito con mucha corriente", "Un fusible nuevo"], c:0, e:"Por ejemplo, un foco fundido o un cable roto." }
      ]
    },
    {
      id: "14.2", e: true, t: "La batería", min: 40,
      d: "Plomo-ácido, AGM y EFB; qué significan 12,6 V, Ah y CCA; vida útil; ácido y gases.",
      preg: "Una batería de carro dura entre 3 y 5 años. ¿Qué la «mata»?",
      obj: ["Explicar cómo funciona una batería de plomo-ácido.", "Interpretar sus especificaciones.", "Cuidarla y manipularla con seguridad."],
      txt: `## Cómo funciona
La batería de un carro de combustión es casi siempre de **plomo-ácido**: tiene **6 celdas** de unos **2,1 V** cada una (6 × 2,1 = 12,6 V), con placas de plomo y de dióxido de plomo sumergidas en **ácido sulfúrico** diluido (electrolito). Al descargarse, el plomo de las placas y el ácido reaccionan formando **sulfato de plomo** y agua; al cargarse, la reacción se invierte.

Su trabajo principal es dar una **corriente enorme durante unos segundos** para arrancar, y alimentar la electrónica con el motor apagado. **No** está diseñada para descargarse a fondo: cada descarga profunda la daña.

## Tipos
| Tipo | Características |
|---|---|
| **Convencional (inundada)** | La más barata. Algunas permiten revisar y rellenar el nivel con **agua destilada**; las «libres de mantenimiento» no |
| **EFB** (inundada mejorada) | Más resistente a los ciclos: para carros con **start-stop** básico |
| **AGM** | El electrolito está absorbido en fibra de vidrio: no se derrama, soporta muchos ciclos. Para start-stop avanzado, frenado regenerativo y mucha electrónica. Más cara |
| **De litio (12 V)** | En algunos eléctricos y deportivos |

> Si tu carro tiene **start-stop** y lleva AGM o EFB, **reemplázala por el mismo tipo**: una convencional durará muy poco. Muchos carros además necesitan **registrar** la batería nueva con un escáner.

## Las especificaciones
- **Voltaje:** 12 V nominal.
- **Capacidad (Ah):** cuánta carga guarda (por ejemplo, 60 Ah).
- **CCA** (amperios de arranque en frío): cuánta corriente puede dar a −18 °C durante 30 segundos manteniendo al menos 7,2 V. Por ejemplo, 540 A. Es la cifra clave para arrancar en frío.
- **Grupo o tamaño:** medidas, posición de los bornes (+ a la izquierda o a la derecha) y tipo de borne. Debe coincidir.

## Qué la mata
- **Descargas profundas** (dejar las luces encendidas, carro parado semanas): se forma sulfato duro que ya no se disuelve (**sulfatación**).
- **Calor:** acelera la corrosión interna. En climas cálidos duran menos.
- **Viajes muy cortos:** el alternador no alcanza a recargar lo que gastó el arranque.
- **Vibración** (batería mal sujeta).
- **Sobrecarga** por un regulador del alternador dañado (más de 15 V).
- La **edad**: aun bien cuidada, pierde capacidad con los años.

## Seguridad 🟡
- El electrolito es **ácido**: quema la piel, la ropa y los ojos. Usa **lentes** y guantes; si te salpica, lava con mucha agua.
- Al cargarse libera **hidrógeno**, que es **explosivo**: nada de chispas, llamas ni cigarros cerca.
- Para **desconectarla**: primero el **negativo (−)**, luego el positivo. Para **conectarla**: primero el **positivo (+)**, luego el negativo. Así, si la llave toca la carrocería mientras aflojas el +, no hay cortocircuito.
- Pesa 12–20 kg: levántala con las piernas.
- Una batería vieja **se recicla** (casi el 99 % del plomo se recupera): entrégala donde compres la nueva.`,
      asi: `Mira la etiqueta de tu batería: busca la fecha de fabricación (a menudo un código o una calcomanía con mes y año), la capacidad (Ah), los CCA y el tipo (AGM, EFB). Revisa los bornes: deben estar limpios, sin polvo blanco o verdoso, y la batería bien sujeta (no debe moverse al empujarla).`,
      ej: `**El carro de viajes cortos.** Rosa usa su carro solo para ir al mercado, a 1 km, tres veces por semana. Cada arranque consume la carga que el alternador repone en unos 10 minutos de manejo, pero sus viajes duran 3. La batería, poco a poco, va quedando **medio descargada** y se sulfata: a los 2 años, una mañana fría, solo hace «clic». Solución: un viaje más largo cada semana o un **cargador de mantenimiento** (inteligente) conectado de vez en cuando.`,
      prac: { s:"a", t:"Limpia los bornes de la batería", tiempo:"20 min", h:"Llave del tamaño de las terminales, cepillo de alambre para bornes, bicarbonato y agua, trapo, lentes y guantes, grasa dieléctrica o vaselina.", seg:"Motor apagado y llave fuera. Lentes y guantes. Nada de chispas ni llamas. Desconecta **primero el negativo**. Si el carro tiene radio con código o requiere procedimiento especial, revisa el manual.", pasos:["Afloja y retira la terminal del **negativo (−)** y apártala para que no toque el borne.", "Afloja y retira la terminal del **positivo (+)**.", "Limpia los bornes y las terminales con el cepillo y una mezcla de bicarbonato y agua (hace espuma con el ácido); seca con un trapo.", "Conecta primero el **positivo (+)** y aprieta; luego el **negativo (−)**.", "Aplica una capa fina de grasa dieléctrica para evitar nueva sulfatación."], obs:"Las terminales quedan firmes (no giran con la mano) y los bornes limpios.", residuos:"Enjuaga el trapo con mucha agua; no tires el agua con ácido en tierra donde haya plantas o animales.", alt:"Revisa los bornes solo visualmente y anota su estado." },
      mitos: ["«Una batería en el piso de concreto se descarga.» Las baterías modernas no; se descargan solas con el tiempo y el calor.", "«Si el carro arranca, la batería está bien.» Puede estar débil y fallar en la primera mañana fría.", "«Cualquier batería del mismo tamaño sirve.» En carros con start-stop debe ser del mismo tipo (AGM o EFB)."],
      taller: `Haz una **prueba de carga** de la batería cada año a partir de los 3 años (muchas tiendas la hacen gratis). Cambia la batería si está hinchada, gotea, tiene grietas o huele a huevo podrido: 🔴 no la cargues.`,
      res: ["La batería de plomo-ácido tiene 6 celdas de 2,1 V.", "AGM y EFB son para carros con start-stop: reemplázalas por el mismo tipo.", "Ah es la capacidad; CCA, la corriente de arranque en frío.", "Las descargas profundas, el calor y los viajes cortos la acortan.", "Desconecta primero el negativo y conecta al final el negativo."],
      q: [
        { t:"om", p:"¿Qué se desconecta primero al quitar la batería?", o:["El negativo (−)", "El positivo (+)", "Da igual", "Los dos a la vez"], c:0, e:"Así una herramienta que toque la carrocería no provoca un cortocircuito.", critica:true },
        { t:"om", p:"¿Qué significan los CCA de una batería?", o:["La corriente que puede dar para arrancar en frío", "Su peso", "Su edad", "Su voltaje máximo"], c:0, e:"Es la cifra clave para el arranque." },
        { t:"vf", p:"Un carro con start-stop que lleva batería AGM debe recibir otra AGM.", c:true, e:"Una convencional duraría muy poco." },
        { t:"om", p:"¿Qué gas explosivo libera la batería al cargarse?", o:["Hidrógeno", "Oxígeno puro", "Nitrógeno", "CO₂"], c:0, e:"Nada de chispas ni llamas cerca." },
        { t:"om", p:"¿Qué acorta más la vida de una batería?", o:["Las descargas profundas y los viajes muy cortos", "Los viajes largos", "Lavar el carro", "Usar el aire acondicionado con el motor encendido"], c:0, e:"Se sulfata al quedar descargada." }
      ]
    },
    {
      id: "14.3", e: true, t: "El sistema de arranque", min: 40,
      d: "Marcha (motor de arranque), bendix, solenoide, relevador, switch; por qué consume más de 100 A.",
      preg: "Al girar la llave se oye un «clic» y nada más. ¿Qué pieza hizo ese clic?",
      obj: ["Describir los componentes del sistema de arranque.", "Explicar el funcionamiento de la marcha.", "Diagnosticar las fallas típicas de arranque."],
      txt: `Un motor de combustión no puede arrancar solo: necesita girar a unas **150–250 rpm** para que entre aire, se comprima la mezcla y comiencen las combustiones. Antes de 1912 se giraba con una **manivela** (peligrosa: podía romper el brazo). Charles Kettering inventó el **arranque eléctrico** que usamos hoy.

## Los componentes
- **Switch de encendido** (llave o botón): al girar a la posición de arranque (o pulsar el botón con el pedal del freno o del embrague pisado), envía una señal.
- **Interruptor de seguridad:** solo deja arrancar en **P o N** (automáticas) o con el **embrague pisado** (manuales).
- **Inmovilizador:** comprueba que la llave sea la correcta (lección [15.6](#/leccion/15.6)).
- **Relevador de arranque:** un interruptor que, con poca corriente del switch, activa el solenoide.
- **Solenoide (automático de la marcha):** un electroimán montado sobre la marcha que hace dos cosas a la vez: **empuja el piñón** (bendix) para que engrane con la **corona** del volante motor, y **cierra un contacto** grueso que manda la corriente de la batería al motor de la marcha. Es el **«clic»** que oyes.
- **Motor de arranque (marcha):** un motor eléctrico de corriente directa muy potente para su tamaño (1–3 kW). Consume **100–300 A** (más en diésel y en frío). Tiene escobillas que se gastan.
- **Bendix (piñón con rueda libre):** el pequeño engrane que engrana con la corona; tiene una **rueda libre** para que, cuando el motor arranca y gira más rápido, no arrastre a la marcha.
- **Cables gruesos** de la batería y tierras.

## La secuencia
1. Giras la llave a la posición de arranque.
2. El solenoide se activa (clic), el piñón sale y engrana con la corona del volante.
3. El contacto del solenoide se cierra y la marcha gira el motor.
4. El motor arranca; sueltas la llave, el solenoide se desactiva y el piñón regresa.

## Diagnóstico por síntomas
| Síntoma | Causa probable |
|---|---|
| **Nada**: ni clic, luces del tablero normales | Interruptor de seguridad (prueba en N o pisando bien el embrague), relevador, switch, inmovilizador, fusible |
| **Nada**: luces del tablero débiles o apagadas | Batería muy descargada, borne flojo o sulfatado |
| **Un clic** fuerte y nada | Batería débil, bornes o tierras malos, solenoide gastado, marcha trabada |
| **Clic-clic-clic** rápido | Batería **descargada**: el solenoide se activa y suelta por falta de voltaje |
| La marcha **gira lento** | Batería débil, bornes, cables, marcha gastada, aceite muy espeso en frío |
| La marcha gira **normal** pero el motor no prende | Combustible, chispa, inmovilizador, sensor del cigüeñal (lección [19.8](#/leccion/19.8)) |
| **Chirrido metálico** al arrancar | Piñón o corona dañados |
| La marcha **sigue girando** al soltar la llave (zumbido) | Solenoide pegado: desconecta la batería 🔴 |

Prueba cada caso en la simulación [S16](#/simulacion/S16).

## Cuidados
- No des marcha **más de 10–15 segundos** seguidos; espera 30 segundos entre intentos para que la marcha se enfríe.
- Nunca des marcha con el motor ya encendido.`,
      asi: `La marcha está atornillada donde se unen el motor y la caja, cerca del volante motor, normalmente abajo y a un lado. Verás un cilindro con el **solenoide** encima y un cable grueso que viene directo del **+** de la batería. En muchos carros se ve mejor desde abajo (sin meterte bajo el carro sin torres).`,
      ej: `**Clic-clic-clic.** Un lunes por la mañana, el carro de Felipe hace un «clic-clic-clic» rápido y las luces del tablero parpadean. Es el síntoma clásico de **batería descargada**: el solenoide se activa, el voltaje cae al intentar mover la marcha, el solenoide se suelta, el voltaje sube y vuelve a activarse. El viernes había dejado una luz interior encendida. Pasando corriente (lección [14.7](#/leccion/14.7)), arranca. Luego maneja 30 minutos y hace una prueba de batería.`,
      prac: { s:"v", t:"Diagnostica arranques en la simulación", tiempo:"15 min", h:"La simulación S16.", pasos:["En la simulación [S16](#/simulacion/S16), da marcha con la batería cargada.", "Repite con batería a media carga, descargada y muy descargada; anota qué pasa.", "Pon los bornes sulfatados con la batería cargada y da marcha.", "Relaciona cada caso con la tabla de síntomas."], obs:"Reconoces la diferencia entre batería débil, bornes malos y arranque normal.", sim:"S16" },
      mitos: ["«Golpear la marcha la arregla.» A veces funciona si las escobillas están gastadas, pero indica que la marcha está al final de su vida.", "«Si la marcha gira, la batería está bien.» Puede girar lento y no tener fuerza en frío.", "«Dar marcha mucho tiempo ayuda a arrancar.» Calienta la marcha y descarga la batería; mejor intentos cortos."],
      taller: `Si la marcha sigue girando sin soltar o hace un chirrido metálico, o si después de pasar corriente sigue sin girar, lleva el carro al taller. Cambiar la marcha requiere desconectar la batería y a menudo trabajar bajo el carro (sobre torres o elevador).`,
      res: ["La marcha gira el motor a 150–250 rpm para que arranque.", "El solenoide empuja el piñón y conecta la corriente: es el clic.", "La marcha consume 100–300 A.", "Clic-clic-clic rápido = batería descargada.", "No des marcha más de 10–15 s seguidos."],
      q: [
        { t:"om", p:"¿Qué hace el solenoide de la marcha?", o:["Empuja el piñón hacia la corona y conecta la corriente al motor de arranque", "Carga la batería", "Enciende las bujías", "Mide el combustible"], c:0, e:"Su accionamiento es el clic que oyes." },
        { t:"om", p:"Al dar marcha se oye un clic-clic-clic rápido y las luces parpadean. ¿Qué es lo más probable?", o:["Batería descargada", "Sin gasolina", "Bujías gastadas", "Llantas bajas"], c:0, e:"El voltaje cae al intentar mover la marcha." },
        { t:"vf", p:"Si la marcha gira normal pero el motor no prende, el problema probablemente no es la batería.", c:true, e:"Busca combustible, chispa o inmovilizador." },
        { t:"om", p:"¿Cuánto tiempo seguido como máximo conviene dar marcha?", o:["10–15 segundos", "2 minutos", "Hasta que arranque", "1 segundo"], c:0, e:"Espera unos 30 s entre intentos." },
        { t:"om", p:"Una automática no da marcha en D pero sí en N. ¿Qué pieza lo explica?", o:["El interruptor de seguridad", "La batería", "El alternador", "El inyector"], c:0, e:"Solo deja arrancar en P o N." }
      ]
    },
    {
      id: "14.4", e: true, t: "El sistema de carga", min: 40,
      d: "Alternador, regulador, banda; voltaje correcto con el motor encendido; testigo de batería.",
      preg: "Si la batería solo sirve para arrancar, ¿de dónde sacan energía las luces, la computadora y el radio cuando manejas durante horas?",
      obj: ["Explicar cómo funciona el alternador.", "Medir e interpretar el voltaje de carga.", "Reconocer fallas del sistema de carga."],
      txt: `Con el motor encendido, la energía eléctrica la produce el **alternador**, un generador movido por la **banda de accesorios**. Alimenta todo el carro y **recarga la batería**.

## Cómo funciona
- Dentro tiene un **rotor** (un electroimán que gira con la polea) y un **estator** (bobinas fijas alrededor).
- El campo magnético que gira **induce** corriente alterna en el estator (como en cualquier generador, ley de Faraday).
- Un **puente de diodos** (rectificador) convierte esa corriente alterna en **corriente directa**.
- El **regulador de voltaje** controla la corriente del rotor para mantener el voltaje en unos **13,8–14,7 V**, sin importar las rpm ni los consumos. Ese voltaje, algo mayor que el de la batería (12,6 V), es el que la **carga**.
- Produce entre **70 y 220 A** según el carro.

En muchos carros modernos, la **ECU controla** el alternador: baja la carga cuando aceleras (para darte más potencia) y la sube al frenar (aprovecha la inercia, un pequeño «frenado regenerativo»), o lo deja descansar si la batería está llena. Por eso el voltaje puede variar entre unos 12,5 y 15 V en estos carros: es normal.

## Medir el sistema de carga
Con un multímetro en los bornes de la batería (lección [14.6](#/leccion/14.6)):
| Situación | Voltaje correcto |
|---|---|
| Motor apagado (en reposo, tras 1–2 horas) | **12,4–12,7 V** |
| Motor encendido en ralentí | **13,8–14,7 V** |
| Motor encendido con faros, A/C y desempañador | Debe mantenerse por encima de **13,2–13,5 V** |
| Más de **15 V** | **Sobrecarga**: regulador dañado; hierve la batería y daña la electrónica |
| Menos de **13 V** con el motor encendido | El alternador **no carga** bien |

Pruébalo en la simulación [S16](#/simulacion/S16).

## El testigo de batería
Un dibujo de una **batería** en rojo. Se enciende al dar contacto y debe **apagarse al arrancar**. Si se enciende **con el motor en marcha**, significa que el alternador **no está cargando** (no que la batería esté mal). El carro sigue funcionando con la carga de la batería, pero solo durante un tiempo (de minutos a una hora, según los consumos).

**Qué hacer:** apaga todo lo que no necesites (radio, A/C, desempañador, asientos con calefacción), no apagues el motor si no es necesario (quizás no vuelva a arrancar) y ve directo a un taller o a un lugar seguro. Revisa si la **banda** se rompió: en muchos motores también mueve la **bomba de agua**, y entonces vigila la temperatura.

## Fallas del sistema de carga
| Síntoma | Causa probable |
|---|---|
| Testigo de batería encendido en marcha | Banda rota o floja, alternador o regulador dañados, cable suelto |
| Luces que bajan en ralentí y suben al acelerar | Alternador débil, banda patinando |
| Chillido al arrancar o al encender consumos | **Banda** floja o gastada |
| Batería que se descarga una y otra vez | Alternador que no carga, consumo parásito (lección [14.6](#/leccion/14.6)) |
| Zumbido o ruido de rodamiento en el alternador | Rodamientos del alternador |
| Olor a quemado y voltaje muy alto | Regulador: riesgo para la batería y la electrónica |`,
      asi: `Localiza el **alternador**: una pieza redonda con aletas de ventilación, movida por la banda de accesorios, con un cable grueso (el de salida, B+) y un conector. Observa la banda: no debe tener grietas ni brillo (cristalizada). Con el motor encendido y desde lejos, escucha si hay chillidos o zumbidos.`,
      ej: `**El testigo en carretera.** De noche en carretera, a Pedro se le enciende el testigo de batería. Apaga el radio y el A/C, mantiene las luces bajas y sigue 20 km hasta el siguiente pueblo vigilando la aguja de temperatura (que se mantiene normal: su bomba de agua es movida por la banda de tiempo, no por la de accesorios). En el taller, la banda de accesorios estaba intacta pero el **alternador** tenía las escobillas gastadas. Si hubiera apagado el motor en el camino, probablemente no habría vuelto a arrancar.`,
      prac: { s:"v", t:"Revisa el alternador y la banda", tiempo:"10 min", h:"Lámpara; multímetro opcional.", seg:"Motor apagado para revisar la banda; con el motor encendido, manos lejos de la banda y del ventilador.", pasos:["Con el motor apagado, revisa la banda de accesorios: grietas, desgaste o brillo.", "Gira la llave a ON y comprueba que el testigo de batería se enciende; arranca y comprueba que se apaga.", "Si tienes multímetro, mide el voltaje en los bornes con el motor en ralentí (debe estar entre 13,8 y 14,7 V).", "Enciende faros y A/C y vuelve a medir."], obs:"El testigo se apaga al arrancar y el voltaje está en el rango correcto.", alt:"Usa la simulación [S16](#/simulacion/S16) con el alternador funcionando y sin funcionar.", sim:"S16" },
      mitos: ["«El testigo de batería significa que la batería está mala.» Significa que el alternador no carga.", "«Si el alternador falla, el carro se apaga de inmediato.» Sigue funcionando un tiempo con la carga de la batería.", "«Desconectar la batería con el motor encendido es una buena prueba del alternador.» En carros modernos puede dañar la electrónica: no lo hagas."],
      taller: `Lleva el carro al taller si el testigo de batería se enciende con el motor en marcha, si el voltaje con el motor encendido es menor de 13 V o mayor de 15 V, o si la banda chilla o está gastada. Reemplazar el alternador implica aflojar la banda y desconectar la batería.`,
      res: ["El alternador, movido por la banda, alimenta el carro y recarga la batería.", "El regulador mantiene unos 13,8–14,7 V.", "En reposo la batería marca 12,4–12,7 V.", "El testigo de batería en marcha indica que el alternador no carga.", "Si se enciende, apaga consumos y ve al taller sin apagar el motor."],
      q: [
        { t:"om", p:"¿Qué voltaje indica que el alternador carga bien con el motor encendido?", o:["13,8–14,7 V", "12,0 V", "9 V", "20 V"], c:0, e:"Algunos carros modernos varían más por la gestión de la ECU." },
        { t:"om", p:"El testigo de batería se enciende con el motor en marcha. ¿Qué significa?", o:["Que el alternador no está cargando", "Que la batería es nueva", "Que hace frío", "Que falta aceite"], c:0, e:"El carro funciona con la reserva de la batería." },
        { t:"vf", p:"Un voltaje de 15,5 V con el motor encendido puede dañar la batería y la electrónica.", c:true, e:"Indica un regulador dañado." },
        { t:"om", p:"¿Qué convierte la corriente alterna del alternador en directa?", o:["El puente de diodos", "La batería", "El fusible", "La bobina de encendido"], c:0, e:"Es el rectificador." },
        { t:"om", p:"Un chillido al arrancar o al encender el A/C suele indicar…", o:["Banda floja o gastada", "Batería nueva", "Frenos gastados", "Llantas bajas"], c:0, e:"La banda patina en la polea del alternador." }
      ]
    },
    {
      id: "14.5", t: "Fusibles, relevadores y diagramas", min: 40,
      d: "Tipos de fusible, cajas de fusibles, cómo funciona un relevador, leer un diagrama sencillo.",
      preg: "Las ventanas eléctricas dejaron de funcionar todas a la vez. ¿Por dónde empiezas?",
      obj: ["Encontrar y revisar un fusible.", "Explicar la función de un relevador.", "Interpretar el diagrama de la caja de fusibles."],
      txt: `## Los fusibles
Un **fusible** es un hilo metálico calibrado que **se funde** si pasa más corriente de la que soporta el circuito, cortándola antes de que el cable se caliente y se queme. Es el «guardaespaldas» de cada circuito.

### Tipos
- **De cuchilla (planos):** los más comunes. Tamaños **mini**, **estándar** y **maxi**, y **micro** en carros recientes. El **color** indica el amperaje: 5 A café claro, 7,5 A café, 10 A rojo, 15 A azul, 20 A amarillo, 25 A transparente o blanco, 30 A verde, 40 A naranja (en maxi, los colores pueden variar).
- **De cartucho** (*fusible link* o tipo J): para corrientes grandes (40–100 A), protegen circuitos principales.
- **Fusibles de vidrio:** en carros antiguos.

### Las cajas de fusibles
La mayoría de los carros tienen **dos o tres**:
- **En el compartimento del motor:** fusibles grandes y relevadores (ventilador, bomba de combustible, ABS, faros).
- **Dentro de la cabina:** bajo el tablero, en un costado del tablero (al abrir la puerta) o en la guantera (radio, encendedor, ventanas, luces interiores).
- A veces una tercera en la cajuela.

La **tapa** de la caja (o el manual) trae el **diagrama**: qué circuito protege cada fusible y su amperaje. Dentro de la caja suele haber unas **pinzas** para sacar fusibles y algunos **repuestos**.

### Revisar un fusible
1. Con la llave en OFF, saca el fusible con las pinzas.
2. Míralo a contraluz: si el hilo de metal está **cortado** o hay una mancha oscura, está fundido.
3. Cámbialo por uno **del mismo amperaje** (mismo color).
4. Si el nuevo **se funde de inmediato** o al poco tiempo, hay un **cortocircuito**: no pongas uno más grande; busca la causa.

## Los relevadores (relés)
Un **relevador** es un **interruptor controlado por un electroimán**. Permite que una corriente **pequeña** (la de un botón del tablero o de la ECU) controle una corriente **grande** (la de los faros, el ventilador, la bomba de combustible, la marcha). Así, los botones y la computadora no tienen que manejar corrientes altas.
- Tiene 4 o 5 patas: dos para la **bobina** (control) y dos o tres para el **contacto** (potencia).
- Cuando se activa, a menudo se oye un **clic** suave.
- Prueba rápida: muchos relevadores de la caja son **iguales** entre sí; si sospechas de uno, intercámbialo con otro idéntico de un circuito que no necesites (por ejemplo, el del claxon) y comprueba si el problema se mueve.

## Leer un diagrama sencillo
En un diagrama eléctrico:
- Una línea es un cable; a veces trae el **color** del cable (por ejemplo, «RD/BK» = rojo con raya negra).
- El símbolo de **tierra** es un triángulo de rayas horizontales.
- El **fusible** es una pequeña S o un rectángulo con una línea.
- El **relevador** es una bobina (rectángulo) junto a un contacto.
Seguir un circuito en el diagrama, desde la batería hasta la tierra, te dice qué piezas hay en el camino: batería → fusible → relevador → interruptor → aparato → tierra. Si algo no funciona, la falla está en alguna de ellas.`,
      asi: `Busca en el manual dónde están las cajas de fusibles de tu carro. Abre la de la cabina y la del motor, localiza las pinzas y el diagrama de la tapa. Identifica el fusible de las luces, el del encendedor (toma de 12 V) y el de la bomba de combustible.`,
      ej: `**Las ventanas no funcionan.** Las cuatro ventanas eléctricas de Javier dejaron de funcionar a la vez. Si fueran los motores de las ventanas, sería muy raro que fallaran los cuatro a la vez: piensa en algo **común** a todos. En el diagrama, las ventanas comparten un **fusible de 30 A** y un **relevador**. El fusible está fundido. Lo cambia y funcionan… hasta que sube la ventana del conductor y el fusible se vuelve a fundir: el motor de esa ventana está trabado y consume demasiado. Cambia el motor de esa ventana y todo queda bien.`,
      prac: { s:"v", t:"Revisa y cambia un fusible", tiempo:"15 min", h:"Manual, pinzas de fusibles, un fusible de repuesto del mismo amperaje.", seg:"Llave en OFF antes de sacar fusibles. Nunca pongas un fusible de más amperaje ni un alambre.", pasos:["Localiza la caja de fusibles de la cabina y su diagrama.", "Busca el fusible de la toma de 12 V (encendedor) y sácalo con las pinzas.", "Míralo a contraluz y comprueba si el hilo está entero.", "Vuelve a colocarlo (o cámbialo por uno igual) y comprueba que la toma funcione."], obs:"Sabes encontrar, revisar y cambiar un fusible con su amperaje correcto.", alt:"Usa el diagrama de fusibles del manual en línea de tu modelo." },
      mitos: ["«Si se funde un fusible, pon uno más grande para que no se vuelva a fundir.» Puede quemar el cable y provocar un incendio.", "«Un alambre sirve de fusible de emergencia.» Elimina toda la protección: peligro de incendio.", "«Si muchas cosas fallan a la vez, el carro está muy mal.» Suelen compartir un fusible, un relevador o una tierra."],
      taller: `Si un fusible se funde una y otra vez, hay un cortocircuito que debe buscar un electricista automotriz con el diagrama. No dejes el circuito sin fusible ni con uno de mayor amperaje.`,
      res: ["El fusible se funde para proteger el cable de un exceso de corriente.", "El color del fusible indica su amperaje; siempre se cambia por uno igual.", "La tapa de la caja trae el diagrama de los fusibles.", "El relevador permite que una corriente pequeña controle una grande.", "Si varias cosas fallan a la vez, busca un fusible, relevador o tierra común."],
      q: [
        { t:"om", p:"¿Qué haces si un fusible de 15 A está fundido?", o:["Cambiarlo por otro de 15 A", "Poner uno de 30 A", "Poner un alambre", "Dejarlo sin fusible"], c:0, e:"Siempre el mismo amperaje.", critica:true },
        { t:"om", p:"¿Para qué sirve un relevador?", o:["Para que una corriente pequeña controle una grande", "Para medir el voltaje", "Para enfriar los cables", "Para cargar la batería"], c:0, e:"Es un interruptor controlado por un electroimán." },
        { t:"vf", p:"Si el fusible nuevo se funde enseguida, hay un cortocircuito en ese circuito.", c:true, e:"Hay que buscar la causa." },
        { t:"om", p:"Todas las ventanas eléctricas dejan de funcionar a la vez. ¿Qué revisas primero?", o:["El fusible o relevador que comparten", "Los cuatro motores", "El aceite", "Las llantas"], c:0, e:"Busca lo que tienen en común." },
        { t:"om", p:"¿Dónde encuentras qué protege cada fusible?", o:["En el diagrama de la tapa de la caja o en el manual", "En el volante", "En la llanta", "En la placa"], c:0, e:"También indica el amperaje." }
      ]
    },
    {
      id: "14.6", e: true, t: "El multímetro en el carro", min: 45,
      d: "Voltaje en reposo y con el motor encendido, caída de tensión en los cables, consumo parásito.",
      preg: "Con un multímetro barato puedes saber si tu batería está bien, si el alternador carga y si algo te la está descargando por la noche. ¿Cómo?",
      obj: ["Medir el voltaje de la batería y del sistema de carga.", "Hacer una prueba de caída de tensión.", "Entender cómo se mide un consumo parásito."],
      txt: `El **multímetro** es la herramienta eléctrica más útil que puedes tener. Para el carro basta uno sencillo, digital. El sitio [«Cómo funciona la electricidad»](../como-funciona-la-electricidad/index.html) explica su uso a fondo; aquí van las tres pruebas más útiles.

## Preparar el multímetro
- Punta **negra** en el borne **COM**.
- Punta **roja** en el borne **V Ω**.
- Selector en **voltaje de corriente directa** (V con una línea recta, o DCV), escala de **20 V** (o automático).

## Prueba 1: voltaje de la batería en reposo
1. Carro apagado al menos **1–2 horas** (para que se disipe la «carga superficial»).
2. Punta roja en el **+**, negra en el **−** de la batería.
3. Interpreta:

| Voltaje | Estado de carga aproximado |
|---|---|
| 12,65 V o más | 100 % |
| 12,45 V | 75 % |
| 12,24 V | 50 % |
| 12,06 V | 25 % |
| 11,9 V o menos | Descargada |

Usa la [calculadora C13](#/calculadora/C13) para interpolar. Una batería que en reposo marca bien pero **no arranca** puede tener la capacidad muy reducida: necesita una **prueba de carga** (con un probador especial).

## Prueba 2: voltaje durante el arranque y de carga
- **Durante el arranque:** pide a alguien que dé marcha mientras mides: el voltaje no debe bajar de unos **9,6 V**. Si baja más, la batería está débil (o la marcha consume de más).
- **Con el motor encendido:** debe estar entre **13,8 y 14,7 V** (lección [14.4](#/leccion/14.4)).

## Prueba 3: caída de tensión (encontrar malas conexiones)
Un cable o una conexión en mal estado tiene **resistencia**, y al pasar corriente «se come» voltaje. Para encontrarla, se mide **a lo largo del cable** mientras trabaja:
1. Punta roja en el **borne + de la batería** (en el metal del borne, no en la terminal) y negra en el **terminal grueso de la marcha**.
2. Alguien da marcha (con el motor deshabilitado si el manual indica cómo, o simplemente arrancando).
3. La lectura debe ser **menor de 0,5 V**. Si es mayor, el cable o sus conexiones están malos.
4. Repite del **borne − de la batería** al **bloque del motor**: menos de **0,3 V**.

Esta prueba encuentra tierras oxidadas y terminales flojas que a simple vista parecen bien.

## El consumo parásito (lo que descarga la batería con el carro apagado)
Con el carro apagado y cerrado, los módulos (alarma, memoria del radio, computadoras) consumen un poco: normalmente **menos de 50 mA** (0,05 A) después de que se «duermen» (de 10 a 45 minutos después de cerrar el carro). Si algo se queda encendido (una luz de la cajuela, un módulo que no se duerme, un accesorio mal instalado), puede consumir 0,5–1 A y **descargar la batería en una o dos noches**.

Se mide con el multímetro **en serie** (en modo de amperios, con la punta roja en el borne de **10 A**) entre el borne negativo y su terminal. Es una medición delicada: si alguien abre la puerta o da contacto mientras está conectado, la corriente puede **fundir el fusible del multímetro**. Si sospechas de un consumo parásito, pide que lo mida un electricista automotriz, que luego quita fusibles uno a uno para encontrar el circuito culpable.`,
      asi: `Prepara tu multímetro (si tienes) y mide la batería por la mañana, antes de arrancar. Anota el valor en [Mi garaje](#/garaje). Luego arranca y mide con el motor en ralentí. Si no tienes multímetro, muchos carros muestran el voltaje en la computadora del tablero, y existen probadores de enchufe para la toma de 12 V.`,
      ej: `**La batería que se descargaba sola.** La batería de Marcela, nueva, amanece descargada cada dos o tres días. El voltaje en reposo por la noche es 12,6 V y a la mañana 12,0 V. El alternador carga bien (14,2 V). El electricista mide el consumo parásito: **0,8 A** después de una hora con el carro cerrado. Quitando fusibles uno a uno, el consumo cae a 0,03 A al quitar el del **radio**: un amplificador mal instalado se quedaba encendido. Lo reconecta a una alimentación que se corta con la llave y el problema desaparece.`,
      prac: { s:"v", t:"Mide la batería y el sistema de carga", tiempo:"15 min", h:"Multímetro digital, lentes.", seg:"Puntas solo en los bornes, sin hacer puente entre ellos. Con el motor encendido, cables del multímetro y manos lejos de la banda y el ventilador.", pasos:["Por la mañana, con el carro apagado, mide el voltaje en reposo y anótalo.", "Pide a alguien que dé marcha mientras mides: anota el voltaje mínimo.", "Con el motor encendido en ralentí, mide de nuevo.", "Enciende faros, A/C y desempañador y mide otra vez.", "Compara con las tablas y con la [calculadora C13](#/calculadora/C13)."], obs:"Reposo ≥ 12,4 V, arranque ≥ 9,6 V y motor encendido entre 13,8 y 14,7 V.", alt:"Usa la simulación [S16](#/simulacion/S16) y lee los voltajes.", calc:"C13" },
      mitos: ["«Si la batería marca 12,6 V, está bien.» Puede tener poca capacidad: la prueba de carga lo confirma.", "«Medir la batería justo después de apagar el motor es correcto.» La carga superficial da una lectura falsa alta.", "«Un consumo parásito siempre es una falla.» Hasta unos 50 mA es normal."],
      taller: `La prueba de carga de la batería, la medición de consumo parásito y la búsqueda de cortos las hace mejor un electricista automotriz con equipo adecuado. Pide los valores medidos por escrito.`,
      res: ["Batería en reposo: 12,65 V = 100 %; 12,24 V = 50 %.", "Durante el arranque no debe bajar de unos 9,6 V.", "Con el motor encendido: 13,8–14,7 V.", "La caída de tensión en los cables de arranque debe ser menor de 0,5 V.", "Un consumo parásito normal es menor de 50 mA."],
      q: [
        { t:"om", p:"La batería en reposo marca 12,24 V. ¿Qué carga tiene aproximadamente?", o:["50 %", "100 %", "0 %", "90 %"], c:0, e:"12,65 V es 100 % y 11,9 V está descargada." },
        { t:"om", p:"Durante el arranque el voltaje baja a 8,5 V. ¿Qué indica?", o:["Batería débil", "Alternador perfecto", "Llantas bajas", "Todo normal"], c:0, e:"No debería bajar de unos 9,6 V." },
        { t:"vf", p:"Una caída de tensión de 1,2 V en el cable de la marcha indica una mala conexión.", c:true, e:"Debe ser menor de 0,5 V." },
        { t:"om", p:"¿Qué consumo parásito se considera normal con el carro dormido?", o:["Menos de unos 50 mA", "5 A", "20 A", "Cero exacto siempre"], c:0, e:"Los módulos conservan memoria y alarma." },
        { t:"om", p:"¿Por qué se mide la batería tras 1–2 horas apagada?", o:["Para que desaparezca la carga superficial", "Para que se enfríe el motor", "Por costumbre", "Para que se cargue"], c:0, e:"Justo después de manejar marca de más." }
      ]
    },
    {
      id: "14.7", e: true, t: "Pasar corriente con seguridad", min: 30,
      d: "Orden de conexión de los cables, arrancador portátil, errores peligrosos.",
      preg: "Un error al conectar los cables de corriente puede quemar las computadoras de los dos carros o hacer explotar una batería. ¿Sabes el orden correcto?",
      obj: ["Conectar los cables de corriente en el orden seguro.", "Usar un arrancador portátil.", "Evitar los errores peligrosos."],
      txt: `Pasar corriente (hacer «puente») permite arrancar un carro con la batería descargada usando la de otro carro o un **arrancador portátil**. Es sencillo, pero hay un orden que importa.

## Antes de empezar
- Comprueba en el **manual** de los dos carros si hay **puntos especiales** para pasar corriente (muchos carros modernos tienen un borne + remoto bajo el cofre y un punto de tierra específico, sobre todo si la batería está en la cajuela o bajo un asiento). **Híbridos y eléctricos**: sigue el manual al pie de la letra; algunos no pueden dar corriente a otro carro.
- Las dos baterías deben ser del **mismo voltaje** (12 V).
- **No pases corriente** si la batería descargada está **hinchada, rota, goteando, congelada** (en climas fríos) o huele a huevo podrido: puede explotar 🔴.
- Los dos carros **apagados**, sin tocarse entre sí, con el freno de mano puesto y en P o neutral. Apaga luces, radio y A/C en ambos.
- Usa cables de **buen calibre** (al menos 4–6 AWG, unos 16–25 mm², para carros; más para pickups y diésel) y en buen estado.
- Lentes de seguridad; nada de cigarros ni llamas.

## El orden de conexión
1. Pinza **roja** al **+** de la batería **descargada**.
2. El otro extremo **rojo** al **+** de la batería **buena**.
3. Pinza **negra** al **−** de la batería **buena**.
4. El otro extremo **negro** a una **parte metálica sin pintar** del **motor o del chasis** del carro **descargado**, **lejos de la batería** (un perno del bloque, un soporte metálico). **No** al − de la batería descargada.

¿Por qué la última conexión va lejos? Porque al hacerla salta una pequeña **chispa**, y la batería descargada puede estar liberando **hidrógeno**. Si la chispa salta junto a ella, puede explotar.

## Arrancar
5. Arranca el carro con la batería **buena** y déjalo en ralentí (o a unas 1500 rpm) **2–5 minutos**.
6. Intenta arrancar el carro descargado. Si no arranca, espera un par de minutos más y vuelve a intentar (intentos de máximo 10 segundos).
7. Si arranca, déjalo encendido.

## Desconectar (en orden **inverso**)
8. Negro de la tierra del carro que arrancó.
9. Negro del − de la batería buena.
10. Rojo del + de la batería buena.
11. Rojo del + de la batería que estaba descargada.
No dejes que las pinzas se toquen entre sí mientras alguna esté conectada.

Después, **maneja al menos 30 minutos** (o carga la batería con un cargador) y haz una prueba de batería: si se descargó sin razón, puede estar al final de su vida o haber un consumo parásito.

## Arrancador portátil (*booster*)
Una batería de litio compacta con pinzas. Se usa igual: pinza roja al + y negra a tierra lejos de la batería (o al −, según el fabricante), se enciende y se arranca. Muy práctico para llevar en el kit de emergencia (lección [20.1](#/leccion/20.1)); mantenlo **cargado** cada pocos meses.

## Errores peligrosos 🔴
- **Invertir la polaridad** (+ con −): chispas fuertes, cables que se derriten, fusibles y computadoras quemados, posible explosión.
- Hacer la última conexión en el − de la batería descargada.
- Dejar que las pinzas se toquen.
- Pasar corriente a una batería congelada o dañada.
- Usar cables delgados de mala calidad: se calientan y no pasan la corriente suficiente.`,
      asi: `Abre el cofre de tu carro y busca: el + y el − de la batería (o el borne + remoto si la batería está en otro lugar) y un buen punto de tierra metálico, sin pintar, lejos de la batería (un perno del motor, el gancho para levantar el motor). Lee en el manual la sección «Arranque con cables» o «Arranque de emergencia».`,
      ej: `**Un puente mal hecho.** En un estacionamiento, dos amigos pasan corriente con prisa y conectan la última pinza negra en el − de la batería descargada. Al conectarla salta una chispa justo encima de la batería, que llevaba media hora intentando arrancar y liberando hidrógeno. La tapa de la batería revienta con un golpe y salpica ácido; por suerte llevaban lentes. Hecha lejos de la batería, la chispa habría sido inofensiva.`,
      prac: { s:"a", t:"Ensaya el puente sin arrancar", tiempo:"20 min", h:"Cables de corriente de buen calibre, dos carros (o uno y un arrancador portátil), lentes, manual.", seg:"Ambos carros apagados, freno de mano, sin tocarse entre sí; lentes; nada de llamas. No lo hagas si alguna batería está dañada.", pasos:["Lee en el manual de ambos carros los puntos para pasar corriente.", "Conecta en orden: rojo al + descargada, rojo al + buena, negro al − buena, negro a una tierra metálica del motor del carro descargado.", "Revisa que ninguna pinza toque otra cosa y que los cables no estén cerca de la banda o del ventilador.", "Desconecta en orden inverso sin arrancar ningún carro (es un ensayo)."], obs:"Puedes hacer las conexiones en el orden correcto sin dudar.", alt:"Ordena los pasos en el quiz de la lección y en el quiz del módulo." },
      mitos: ["«Da igual dónde se conecte la última pinza negra.» Debe ir lejos de la batería para que la chispa no encienda el hidrógeno.", "«Acelerar mucho el carro bueno ayuda.» Basta con ralentí o unas 1500 rpm.", "«Un carro arrancado con puente ya tiene la batería cargada.» Necesita al menos 30 minutos de manejo o un cargador."],
      taller: `Si el carro no arranca tras pasar corriente, el problema puede no ser la batería (lección [19.8](#/leccion/19.8)). Si la batería se descarga de nuevo pronto, haz revisar la batería, el alternador y el consumo parásito.`,
      res: ["Rojo al + descargada, rojo al + buena, negro al − buena, negro a tierra lejos de la batería descargada.", "La última conexión lejos de la batería evita encender el hidrógeno.", "Desconecta en orden inverso.", "No pases corriente a baterías dañadas, hinchadas o congeladas.", "Después, maneja 30 minutos o carga la batería."],
      q: [
        { t:"ord", p:"Ordena las conexiones para pasar corriente:", o:["Rojo al + de la batería descargada", "Rojo al + de la batería buena", "Negro al − de la batería buena", "Negro a una tierra metálica del motor del carro descargado"], e:"La última, lejos de la batería.", critica:true },
        { t:"om", p:"¿Por qué la última pinza negra va lejos de la batería descargada?", o:["Porque la chispa podría encender el hidrógeno de la batería", "Porque es más cómodo", "Para que no se ensucie", "No importa"], c:0, e:"El hidrógeno es explosivo.", critica:true },
        { t:"vf", p:"Se puede pasar corriente a una batería hinchada o rota si se hace con cuidado.", c:false, e:"Puede explotar: no lo hagas." },
        { t:"om", p:"¿Qué pasa si inviertes la polaridad (+ con −)?", o:["Chispas, cables derretidos y computadoras o fusibles quemados", "Arranca más rápido", "Nada", "Se carga mejor"], c:0, e:"Es uno de los errores más caros." },
        { t:"om", p:"Después de arrancar con cables, ¿qué conviene hacer?", o:["Manejar al menos 30 minutos o cargar la batería", "Apagar el motor de inmediato", "Quitar la batería", "Nada"], c:0, e:"El arranque consumió casi toda la carga." }
      ]
    },
    {
      id: "14.8", t: "Fallas eléctricas comunes", min: 40,
      d: "No arranca, solo hace clic, se descarga de noche, luces que bajan; árbol de decisiones.",
      preg: "Tres síntomas distintos: el carro no da marcha, las luces parpadean y la batería amanece descargada. ¿Pueden tener la misma causa?",
      obj: ["Seguir un árbol de decisiones para fallas eléctricas.", "Reconocer las causas más frecuentes.", "Saber cuándo buscar un electricista automotriz."],
      txt: `Las fallas eléctricas asustan porque «no se ven», pero la mayoría tienen causas sencillas y se diagnostican **en orden**, de lo más simple a lo más complicado.

## Árbol: el carro no arranca (parte eléctrica)
1. **¿Se encienden las luces del tablero al dar contacto?**
   - **No o muy débiles** → batería muy descargada o **borne flojo/sulfatado**. Revisa y aprieta los bornes; mide el voltaje; pasa corriente.
   - **Sí, normales** → sigue.
2. **¿Qué pasa al dar marcha?**
   - **Nada, ni un clic** → ¿estás en P o N y con el freno/embrague pisado? ¿El testigo del **inmovilizador** parpadea? Fusible o relevador de arranque, switch.
   - **Un clic fuerte** → batería débil, **mala conexión** en los cables gruesos o la tierra, solenoide o marcha.
   - **Clic-clic-clic rápido** → batería **descargada**.
   - **Gira lento** → batería débil, bornes o cables malos, marcha gastada.
   - **Gira normal pero no prende** → no es eléctrico de arranque: combustible, chispa, inmovilizador o sensor (lección [19.8](#/leccion/19.8)).

## Árbol: la batería amanece descargada
1. ¿Quedó algo encendido (luz interior, cajuela, faros, accesorio)?
2. ¿La batería tiene más de 3–4 años? → prueba de carga.
3. ¿El alternador carga (13,8–14,7 V con el motor encendido)?
4. ¿Haces solo viajes muy cortos?
5. Si todo lo anterior está bien → **consumo parásito** (lección [14.6](#/leccion/14.6)).

## Otras fallas comunes
| Síntoma | Causas probables |
|---|---|
| **Luces que bajan** en ralentí y suben al acelerar | Alternador débil, banda patinando, batería al final de su vida |
| **Luces que parpadean** con los baches | Conexión floja en la batería o en una tierra |
| **Varios testigos encendidos a la vez**, fallas raras | Batería baja, **tierra mala**, alternador |
| Un **foco** no funciona | Foco fundido, fusible, conector sulfatado, tierra del faro |
| **Direccionales** parpadean muy rápido | Un foco de las direccionales fundido (o focos LED sin la resistencia adecuada) |
| Un **accesorio** (ventana, seguro) no funciona | Fusible, relevador, interruptor, motor, cable roto en la bisagra de la puerta |
| **Olor a plástico quemado** | Cortocircuito o cable sobrecalentado 🔴 |
| La **batería se hincha** o huele a huevo podrido | Sobrecarga del alternador o batería dañada 🔴 |

## Las tierras: la causa escondida
Muchas fallas eléctricas «misteriosas» se deben a **tierras** oxidadas o flojas: entre el negativo de la batería y la carrocería, entre el motor y la carrocería, o la tierra de un faro. Revisarlas, limpiarlas y apretarlas resuelve más problemas de lo que parece.

## Accesorios mal instalados
Alarmas, radios, luces y equipos de audio mal instalados (empalmes con cinta, cables sin fusible, conexiones a circuitos de seguridad) son una causa frecuente de consumos parásitos, cortos y hasta **incendios**. Exige siempre una instalación profesional con fusible propio (lección [22.9](#/leccion/22.9)).`,
      asi: `Repasa el árbol con tu carro: al dar contacto, ¿se encienden bien las luces del tablero? Al arrancar, ¿la marcha gira con fuerza? Revisa que los bornes estén apretados (no deben girar con la mano) y busca las tierras del motor a la carrocería: deben estar firmes y sin óxido.`,
      ej: `**Fallas raras y una tierra.** El carro de Luis enciende a veces el testigo del ABS y del airbag, las luces bajan al frenar y una mañana la marcha solo hizo clic. Batería nueva, alternador bien. El electricista sigue el cable negativo: el **perno de la tierra** a la carrocería está oxidado bajo la pintura. Lo limpia hasta el metal, lo aprieta y protege con grasa. Todos los síntomas desaparecen: los módulos recibían un voltaje inestable.`,
      prac: { s:"v", t:"Recorre el árbol de fallas de arranque", tiempo:"15 min", h:"Tu carro, la simulación S19.", pasos:["Al dar contacto, observa las luces del tablero y anota su intensidad.", "Al arrancar, escucha la marcha: ¿gira con fuerza?", "Revisa con la mano (motor apagado) que los bornes y las tierras principales estén firmes.", "Resuelve los casos eléctricos de la simulación [Diagnóstico por síntomas](#/simulacion/S19)."], obs:"Puedes ubicar cualquier síntoma eléctrico en el árbol.", sim:"S19" },
      mitos: ["«Si hay muchas fallas eléctricas, el carro no tiene arreglo.» A menudo es una tierra, la batería o el alternador.", "«Las direccionales rápidas son una falla del relevador.» Casi siempre es un foco fundido.", "«Un accesorio bien hecho no necesita fusible.» Todo circuito agregado debe tener su fusible."],
      taller: `Busca un **electricista automotriz** para consumos parásitos, cortos que funden fusibles, fallas intermitentes o cualquier olor a quemado. Si hay humo o olor a plástico quemado, apaga el motor, desconecta el negativo de la batería si es seguro y aléjate del carro.`,
      res: ["Diagnostica en orden: luces del tablero, sonido de la marcha y voltajes.", "Clic-clic rápido = batería descargada; gira normal y no prende = no es el arranque.", "La batería que amanece descargada: algo encendido, batería vieja, alternador o consumo parásito.", "Las tierras malas causan fallas raras en varios sistemas.", "Los accesorios mal instalados causan consumos, cortos e incendios."],
      q: [
        { t:"om", p:"Al dar contacto, las luces del tablero casi no encienden. ¿Qué revisas primero?", o:["La batería y los bornes", "Las bujías", "El combustible", "Las llantas"], c:0, e:"Sin voltaje, nada funciona." },
        { t:"om", p:"Varias fallas eléctricas raras a la vez suelen deberse a…", o:["Una tierra mala, la batería o el alternador", "El aceite", "Los frenos", "El filtro de aire"], c:0, e:"Los módulos reciben un voltaje inestable." },
        { t:"vf", p:"Las direccionales que parpadean muy rápido suelen indicar un foco fundido.", c:true, e:"El relevador detecta menos consumo." },
        { t:"om", p:"Hueles plástico quemado y ves humo bajo el tablero. ¿Qué haces?", o:["Apagar el motor, desconectar el negativo si es seguro y alejarte", "Seguir manejando", "Echar agua al tablero", "Encender el aire"], c:0, e:"Puede ser el inicio de un incendio eléctrico.", critica:true },
        { t:"om", p:"La batería amanece descargada, pero el alternador carga bien y la batería es nueva. ¿Qué sospechas?", o:["Un consumo parásito", "Llantas bajas", "Gasolina de mala calidad", "Aceite viejo"], c:0, e:"Algo consume con el carro apagado." }
      ]
    }
  ]
});
