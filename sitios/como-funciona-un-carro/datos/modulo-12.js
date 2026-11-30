// M12. Suspensión y dirección
registrarModulo({
  id: "m12", n: 12, nivel: 3, t: "Suspensión y dirección", quizMin: 30, quizN: 20,
  obj: "Explicar los tipos de suspensión y dirección, la geometría básica y las fallas más comunes.",
  acts: ["Hacer la prueba del rebote en cada esquina del carro (lección 12.3).", "Revisar el líquido de la dirección hidráulica si tu carro la tiene (lección 12.7).", "Revisar el juego de las ruedas con el carro sobre torres (lección 12.9).", "Ajustar resorte y amortiguador en la simulación [S13](#/simulacion/S13)."],
  sims: ["S13", "S14"], calcs: [],
  eval: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %.",
  extra: [
    { t:"rel", p:"Relaciona cada pieza con su función:", pares:[["Resorte", "Sostiene el peso del carro"], ["Amortiguador", "Controla el rebote"], ["Barra estabilizadora", "Reduce el balanceo en curvas"], ["Rótula", "Articula el brazo con la mangueta"]], e:"Cada pieza tiene un trabajo distinto en la suspensión.", lec:"12.5" },
    { t:"om", p:"¿Qué tipo de resorte es típico del eje trasero de una pickup?", o:["Muelle de hojas (ballesta)", "Resorte neumático siempre", "Barra de torsión trasera", "Ninguno"], c:0, e:"Soporta mucha carga y sirve de guía del eje.", lec:"12.2" }
  ],
  lecciones: [
    {
      id: "12.1", e: true, t: "Para qué sirve la suspensión", min: 30,
      d: "Confort, agarre y control; masa suspendida y no suspendida.",
      preg: "Si un carro no tuviera suspensión, ¿solo sería incómodo… o también sería peligroso?",
      obj: ["Explicar las tres funciones de la suspensión.", "Distinguir masa suspendida y no suspendida.", "Relacionar la suspensión con el frenado y la estabilidad."],
      txt: `La **suspensión** une las ruedas con la carrocería. Mucha gente cree que solo sirve para ir cómodo, pero su trabajo más importante es otro.

## Sus tres funciones
1. **Mantener las llantas en contacto con el piso.** Es la más importante: solo la parte de la llanta que toca el piso (más o menos del tamaño de una mano) frena, acelera y gira. Si una rueda «vuela» sobre un bache, en ese instante no frena ni dirige.
2. **Controlar los movimientos de la carrocería:** limitar el **balanceo** en curvas, el **cabeceo** al frenar (se va de nariz) y al acelerar (se sienta atrás) y el **rebote** después de un bache.
3. **Dar confort:** aislar a los ocupantes de los golpes y vibraciones del camino.

Las tres se contradicen un poco: una suspensión **muy blanda** es cómoda pero se balancea mucho; una **muy dura** controla bien la carrocería pero transmite golpes y, en caminos malos, puede hacer que la rueda rebote y pierda contacto. Cada carro busca su equilibrio: una pickup de trabajo, un deportivo y una van familiar tienen suspensiones muy distintas.

## Las piezas básicas
- **Resortes:** sostienen el peso y absorben los golpes (lección [12.2](#/leccion/12.2)).
- **Amortiguadores:** controlan la velocidad del movimiento del resorte para que no rebote (lección [12.3](#/leccion/12.3)).
- **Brazos, bujes y rótulas:** guían el movimiento de la rueda (lección [12.5](#/leccion/12.5)).
- **Barras estabilizadoras:** reducen el balanceo.
- **Llantas:** son también parte de la suspensión: su aire y su goma absorben pequeñas irregularidades.

## Masa suspendida y no suspendida
- **Masa suspendida:** todo lo que va **encima** de los resortes (carrocería, motor, pasajeros).
- **Masa no suspendida:** lo que va **debajo** (ruedas, llantas, frenos, manguetas y parte de los brazos y de los ejes).

Cuanto **menor** sea la masa no suspendida, más rápido sigue la rueda las irregularidades del piso y mejor agarre hay. Por eso los rines de aluminio ligeros ayudan, y por eso unos rines enormes y pesados pueden empeorar el manejo (lección [22.7](#/leccion/22.7)). Un **eje rígido** (con el diferencial) tiene mucha masa no suspendida; una suspensión independiente, menos.

Observa todo esto en la simulación [S13](#/simulacion/S13).`,
      asi: `Párate frente a tu carro y obsérvalo de lado: la distancia entre la llanta y la salpicadera debe ser **pareja** de los dos lados. Si una esquina está más baja, puede haber un resorte vencido o roto. Siéntate dentro y fíjate cómo la carrocería baja un poco con tu peso: eso son los resortes trabajando.`,
      ej: `**Suspensión y frenado.** Dos carros iguales frenan a fondo en un camino con baches. Uno tiene los amortiguadores en buen estado; el otro, gastados. En cada bache, las ruedas del segundo **rebotan** y pierden contacto con el piso durante fracciones de segundo: el ABS detecta ruedas que se frenan de golpe y suelta la presión. Resultado: el carro con amortiguadores gastados necesita varios metros más para detenerse. Una suspensión en mal estado es un problema de **seguridad**, no solo de comodidad.`,
      prac: { s:"v", t:"Observa la altura y la postura de tu carro", tiempo:"10 min", h:"Cinta métrica.", seg:"Carro estacionado en piso plano.", pasos:["Con el carro en piso plano y sin carga, mide la distancia del centro de cada rueda al borde de la salpicadera.", "Compara las cuatro esquinas: no deberían diferir más de 1–2 cm entre lados del mismo eje.", "Observa el carro de lado: debe estar nivelado (o ligeramente más alto atrás en pickups).", "En la simulación [S13](#/simulacion/S13), pasa un bache con amortiguación baja y luego normal."], obs:"Las alturas son parejas y entiendes qué hace el amortiguador.", sim:"S13" },
      mitos: ["«La suspensión solo es para ir cómodo.» Su función principal es mantener las llantas en el piso.", "«Más dura siempre es mejor para manejar.» Demasiado dura puede hacer rebotar la rueda en caminos malos.", "«Los rines grandes mejoran siempre el manejo.» Si son pesados, aumentan la masa no suspendida."],
      taller: `Lleva el carro a revisar si una esquina está más baja, si el carro se balancea mucho, golpea en los baches, se va de lado o si notas desgaste irregular en las llantas.`,
      res: ["La suspensión mantiene las llantas en el piso, controla la carrocería y da confort.", "Resortes, amortiguadores, brazos, bujes, rótulas y estabilizadoras la forman.", "Muy blanda o muy dura tiene inconvenientes: cada carro busca un equilibrio.", "Menos masa no suspendida significa mejor agarre.", "Una suspensión gastada alarga la frenada."],
      q: [
        { t:"om", p:"¿Cuál es la función más importante de la suspensión?", o:["Mantener las llantas en contacto con el piso", "Hacer que el carro se vea bien", "Ahorrar gasolina", "Cargar la batería"], c:0, e:"Sin contacto no hay frenado ni dirección." },
        { t:"om", p:"¿Qué es la masa no suspendida?", o:["Lo que va debajo de los resortes: ruedas, frenos, manguetas", "El motor", "Los pasajeros", "La carrocería"], c:0, e:"Cuanto menor, mejor sigue la rueda el piso." },
        { t:"vf", p:"Unos amortiguadores gastados pueden aumentar la distancia de frenado.", c:true, e:"Las ruedas rebotan y pierden contacto." },
        { t:"om", p:"¿Qué movimiento de la carrocería ocurre al frenar?", o:["El cabeceo hacia adelante", "El balanceo hacia atrás", "Ninguno", "Sube el frente"], c:0, e:"El peso se transfiere al frente." },
        { t:"om", p:"Una esquina del carro está más baja que las otras. ¿Qué sospechas?", o:["Un resorte vencido o roto", "Aceite viejo", "Batería baja", "Filtro de aire sucio"], c:0, e:"Revisa resortes y soportes." }
      ]
    },
    {
      id: "12.2", e: true, t: "Resortes", min: 40,
      d: "Helicoidales, muelles de hojas, barras de torsión, neumática; dureza.",
      preg: "Las pickups clásicas tienen «muelles» de hojas de acero y los carros modernos tienen espirales. ¿Por qué?",
      obj: ["Distinguir los tipos de resortes.", "Explicar la dureza (constante del resorte).", "Relacionar cada tipo con su uso."],
      txt: `El **resorte** sostiene el peso del carro y se comprime para absorber los golpes. Su característica principal es su **dureza** o **constante** (k): cuánta fuerza hace falta para comprimirlo cada centímetro. Un resorte de 30 N/mm necesita 30 N (unos 3 kg) por cada milímetro.

## Tipos de resortes
| Tipo | Cómo es | Ventajas | Dónde |
|---|---|---|---|
| **Helicoidal (espiral)** | Una barra de acero enrollada | Compacto, ligero, barato, buena calidad de marcha | Casi todos los carros y SUV modernos |
| **Muelle de hojas (ballesta)** | Varias láminas de acero curvas, unidas por un abrazadera | Soporta **mucha carga**, sirve también para **ubicar el eje** (no necesita brazos) | Eje trasero de pickups, camiones y carros antiguos |
| **Barra de torsión** | Una barra recta que se **tuerce** | Compacta y ajustable en altura | Eje delantero de algunas pickups y 4x4 |
| **Neumático (de aire)** | Un fuelle de goma lleno de aire a presión | **Altura y dureza ajustables**, nivela la carga, muy cómodo | Carros de lujo, camionetas, camiones, autobuses |
| **Hidroneumático** | Esferas con gas y aceite | Muy cómodo y autonivelable | Algunos carros históricos europeos |

## Los muelles de hojas
Son el símbolo de las pickups y vale la pena entenderlos:
- Cada **hoja** es más corta que la anterior; la principal tiene **ojos** en los extremos que se unen al chasis con un perno y una **gemela** (grillete) que permite que el muelle se alargue al comprimirse.
- Al comprimirse, las hojas **rozan** entre sí: esa fricción también amortigua algo.
- Muchas pickups tienen **hojas auxiliares** (sobremuelle) que solo trabajan con mucha carga: vacía es suave y cargada aguanta peso.
- Con los años **se vencen** (se aplanan): la pickup queda baja atrás, golpea en los topes y la caja apunta hacia abajo.

## Resortes progresivos
Algunos resortes helicoidales tienen las espiras **más juntas** en un extremo: primero se comprimen las espiras juntas (suave, cómodo) y luego las demás (más duro con carga). Son **progresivos**.

## Los topes
Al final del recorrido hay unos **topes** de goma o poliuretano que evitan el golpe metálico cuando la suspensión llega al límite. Si los oyes golpear con frecuencia («toca fondo»), los resortes pueden estar vencidos o el carro sobrecargado.

## Qué no se debe hacer
- **Cortar los resortes** para bajar el carro: cambia su dureza, puede hacer que se salgan de su asiento y reduce el recorrido de la suspensión. Si quieres bajar el carro, usa resortes diseñados para eso (lección [22.5](#/leccion/22.5)).
- **Calentar** los resortes para «aflojarlos»: destruye el temple del acero.
- Desmontar un resorte helicoidal comprimido **sin compresor de resortes**: guarda muchísima energía y puede salir disparado 🔴.`,
      asi: `Agachado detrás de una rueda (con el carro estacionado y sin meterte debajo), identifica el resorte: en un carro moderno verás un **espiral** alrededor del amortiguador (adelante) o separado (atrás). En una pickup, atrás verás un **muelle de hojas** que va a lo largo del chasis, sujeto al eje con dos abrazaderas en U.`,
      ej: `**Una pickup vencida.** La pickup de trabajo de don Felipe, con 20 años cargando material, queda «sentada» atrás aun vacía, y con carga golpea los topes en los baches. Los muelles se **vencieron**. Opciones: reemplazar los muelles, rearquearlos en un taller especializado o añadir una hoja (si el fabricante lo permite y no se excede la carga). Además de comodidad, recupera la altura de los faros (que con la pickup baja atrás deslumbran a los demás) y la estabilidad al frenar.`,
      prac: { s:"v", t:"Identifica los resortes de tu carro", tiempo:"10 min", h:"Lámpara.", seg:"Carro estacionado, sin meterte debajo.", pasos:["Identifica qué tipo de resorte tiene tu carro adelante y atrás.", "Busca resortes rotos (una espira partida) o muelles con hojas desplazadas o rotas.", "Revisa los topes de goma: no deben estar rotos o desaparecidos.", "Anota en [Mi garaje](#/garaje) el tipo de suspensión de tu carro."], obs:"No hay resortes rotos ni topes dañados.", alt:"Busca fotos de los cuatro tipos de resortes." },
      mitos: ["«Cortar los resortes es una forma barata de bajar el carro.» Es peligroso y empeora el manejo.", "«Los muelles de hojas son anticuados e inútiles.» Siguen siendo la mejor solución para cargar mucho peso.", "«Un resorte más duro siempre es mejor.» Depende del uso: en la calle puede ser incómodo y menos seguro en baches."],
      taller: `Cambiar resortes helicoidales o amortiguadores tipo strut requiere un **compresor de resortes** profesional: un resorte comprimido puede causar lesiones graves si se suelta 🔴. Lleva el carro al taller si encuentras un resorte roto (el carro puede quedar inclinado y la llanta rozar).`,
      res: ["El resorte sostiene el peso y absorbe golpes; su dureza se mide en N/mm.", "Los helicoidales son los más comunes; los muelles de hojas, típicos de pickups.", "Las barras de torsión se tuercen; los neumáticos permiten ajustar la altura.", "Los muelles se vencen con los años y la carga.", "Nunca cortes ni calientes los resortes."],
      q: [
        { t:"om", p:"¿Qué resorte se usa típicamente en el eje trasero de una pickup?", o:["Muelle de hojas", "Helicoidal progresivo siempre", "Hidroneumático", "Ninguno"], c:0, e:"Soporta mucha carga y ubica el eje." },
        { t:"om", p:"¿Qué ventaja tiene la suspensión neumática?", o:["Altura y dureza ajustables", "Es la más barata", "No necesita aire", "No tiene mantenimiento"], c:0, e:"Además nivela la carga." },
        { t:"vf", p:"Cortar los resortes para bajar el carro es una práctica segura.", c:false, e:"Cambia la dureza, reduce el recorrido y el resorte puede salirse." },
        { t:"om", p:"¿Qué es un resorte progresivo?", o:["Uno que se endurece a medida que se comprime", "Uno que se afloja con el tiempo", "Uno de aire", "Uno de goma"], c:0, e:"Tiene espiras más juntas en un extremo." },
        { t:"om", p:"Una pickup vacía queda baja atrás y golpea los topes. ¿Qué pasa?", o:["Los muelles se vencieron", "Las llantas están nuevas", "El motor está frío", "El aceite está bajo"], c:0, e:"Se aplanaron con los años y la carga." }
      ]
    },
    {
      id: "12.3", e: true, t: "Amortiguadores y struts", min: 40,
      d: "Cómo controlan el rebote; McPherson; de gas y de aceite; la prueba del rebote.",
      preg: "Si quitas los amortiguadores, el carro sigue en pie sobre sus resortes. Entonces, ¿para qué sirven?",
      obj: ["Explicar cómo un amortiguador controla el rebote.", "Distinguir amortiguador y strut.", "Hacer la prueba del rebote y reconocer amortiguadores gastados."],
      txt: `Un resorte, cuando se comprime y se suelta, **rebota** varias veces, como una pelota. Sin control, el carro seguiría subiendo y bajando después de cada bache. El **amortiguador** frena ese movimiento.

## Cómo funciona
Es un **cilindro lleno de aceite** con un **pistón** que tiene pequeños orificios y válvulas. Cuando la suspensión se mueve, el pistón tiene que empujar el aceite a través de esos orificios: eso cuesta trabajo y **convierte el movimiento en calor**. Cuanto **más rápido** es el movimiento, más se resiste.
- **Compresión:** cuando la rueda sube (bache).
- **Extensión (rebote):** cuando la rueda baja; suele estar más «frenada» para controlar el rebote.

Así, el resorte absorbe el golpe y el amortiguador evita que la carrocería siga rebotando. Mira la diferencia en la simulación [S13](#/simulacion/S13).

## Tipos
- **Hidráulicos (de aceite):** los más sencillos.
- **De gas (presurizados):** además del aceite tienen **nitrógeno a presión** que evita que el aceite haga espuma en uso intenso y mantiene el efecto amortiguador. La mayoría de los actuales.
- **Ajustables:** con perillas o control electrónico para cambiar la dureza (deportivos, coilovers).
- **Adaptativos o magnéticos:** la computadora cambia la dureza en milisegundos según el camino.

## Strut (McPherson)
En muchos carros, el amortiguador delantero es parte de la estructura de la suspensión: el **strut** (columna McPherson) es un amortiguador reforzado con el **resorte** alrededor, una **base superior** (con un rodamiento para que gire con la dirección) atornillada a la carrocería, y abajo unido a la mangueta. Es barato y compacto, por eso es el más usado en carros de tracción delantera.

## Cómo saber si están gastados
Los amortiguadores se desgastan poco a poco y uno se acostumbra, así que conviene revisarlos:
- **Prueba del rebote:** empuja con fuerza hacia abajo una esquina del carro y suéltala. Debe subir y **detenerse** después de **una o, como mucho, una oscilación y media**. Si rebota dos o más veces, ese amortiguador está gastado.
- **Fugas de aceite:** el cuerpo del amortiguador húmedo o con polvo pegado a aceite.
- **Síntomas al manejar:** el carro «flota» o se balancea después de un tope, cabecea mucho al frenar, se mueve con el viento lateral, la rueda rebota en baches (ruido sordo).
- **Desgaste en «valles»** (copas) en las llantas: manchas gastadas alternadas en la banda.

Duran normalmente **60 000–100 000 km**, menos en caminos malos o con carga. Se cambian **por pares** del mismo eje.`,
      asi: `Haz la prueba del rebote en las cuatro esquinas de tu carro (empuja sobre la defensa o el borde de la salpicadera, no sobre la lámina delgada). Luego, con una lámpara, mira el cuerpo del amortiguador detrás de la rueda: debe estar seco.`,
      ej: `**Los amortiguadores que «nunca fallaron».** El carro de Hugo tiene 140 000 km con sus amortiguadores originales. «Nunca han fallado», dice. En la prueba del rebote, las esquinas traseras suben y bajan tres veces. En carretera, el carro se balancea con el viento y, en una curva con un bache, la parte trasera «salta». Al cambiarlos, Hugo descubre que su carro frena y gira como nuevo: el desgaste había sido tan lento que no lo notaba.`,
      prac: { s:"v", t:"Prueba del rebote en las cuatro esquinas", tiempo:"10 min", h:"Lámpara.", seg:"Carro estacionado en P o en primera con freno de mano; empuja en partes firmes (defensa), no en la lámina.", pasos:["Empuja con fuerza hacia abajo una esquina del carro dos o tres veces y suéltala cuando esté abajo.", "Cuenta las oscilaciones hasta que se detiene.", "Repite en las otras tres esquinas.", "Revisa con la lámpara si hay aceite en el cuerpo de cada amortiguador."], obs:"Cada esquina se detiene en una oscilación o una y media, sin fugas.", alt:"En la simulación [S13](#/simulacion/S13), baja la amortiguación y cuenta las oscilaciones.", sim:"S13" },
      mitos: ["«Los amortiguadores sostienen el carro.» Lo sostienen los resortes; el amortiguador controla el movimiento.", "«Si no gotean, están bien.» Pueden perder eficacia sin fugas visibles.", "«Basta con cambiar el amortiguador que está peor.» Se cambian por pares del mismo eje."],
      taller: `El cambio de amortiguadores (sobre todo los struts, que requieren comprimir el resorte) es trabajo de taller 🔴 si no tienes un compresor de resortes profesional. Después de cambiar struts delanteros, conviene una **alineación**.`,
      res: ["El amortiguador frena el movimiento del resorte convirtiéndolo en calor.", "Los de gas evitan la espuma del aceite y son los más comunes.", "El strut McPherson integra amortiguador y resorte en la suspensión delantera.", "Prueba del rebote: más de una oscilación y media indica desgaste.", "Duran 60 000–100 000 km y se cambian por pares."],
      q: [
        { t:"om", p:"¿Qué hace el amortiguador?", o:["Frena el rebote del resorte", "Sostiene el peso del carro", "Gira las ruedas", "Infla las llantas"], c:0, e:"Convierte el movimiento en calor." },
        { t:"om", p:"En la prueba del rebote, una esquina oscila tres veces. ¿Qué indica?", o:["Amortiguador gastado", "Resorte nuevo", "Llanta perfecta", "Nada"], c:0, e:"Debe detenerse en una oscilación o una y media." },
        { t:"vf", p:"Los amortiguadores se cambian por pares del mismo eje.", c:true, e:"Así el carro se comporta parejo." },
        { t:"om", p:"¿Qué es un strut McPherson?", o:["Un amortiguador que forma parte de la estructura de la suspensión con el resorte alrededor", "Un tipo de llanta", "Un freno", "Un tipo de diferencial"], c:0, e:"Es el más común en tracción delantera." },
        { t:"om", p:"¿Qué desgaste de llanta pueden causar los amortiguadores gastados?", o:["Manchas en forma de copas o valles", "Desgaste parejo", "Desgaste en el centro", "Ninguno"], c:0, e:"La rueda rebota y golpea el piso." }
      ]
    },
    {
      id: "12.4", t: "Tipos de suspensión", min: 40,
      d: "Eje rígido, eje de torsión, independiente, doble horquilla, multilink; ventajas en carretera y fuera de ella.",
      preg: "¿Por qué los todoterreno más famosos siguen usando un eje rígido, si los carros modernos usan suspensión independiente?",
      obj: ["Distinguir las suspensiones dependientes e independientes.", "Describir los diseños más comunes.", "Relacionar cada diseño con su uso."],
      txt: `Las suspensiones se dividen en dos grandes grupos según si las ruedas de un mismo eje están **unidas** o no.

## Suspensiones dependientes
### Eje rígido
Las dos ruedas están unidas por un **eje macizo** (a menudo con el diferencial dentro). Si una rueda sube, la otra se inclina.
- **Ventajas:** muy **robusto**, sencillo y barato; soporta **mucha carga**; en terreno muy irregular, cuando una rueda sube, la otra baja y se mantiene en contacto con el piso (gran **articulación**); la distancia al piso del diferencial no cambia. Por eso lo usan pickups, camiones y muchos todoterreno.
- **Desventajas:** mucha **masa no suspendida**, menos confort y menos agarre en asfalto con baches; un golpe en una rueda afecta a la otra.
- Se ubica con **muelles de hojas** o con **brazos** (barras de remolque, barra Panhard).

### Eje de torsión (semirrígido)
Típico del eje **trasero** de los carros de tracción delantera: una viga que une los dos brazos de las ruedas traseras y puede **torcerse** un poco. Barato, compacto y suficientemente bueno para un compacto.

## Suspensiones independientes
Cada rueda se mueve **por su cuenta**.
- **McPherson:** el strut hace de guía y amortiguador, con un brazo inferior. Compacta y barata: la más común adelante.
- **Doble horquilla (doble brazo, *double wishbone*):** dos brazos en forma de A, uno arriba y otro abajo. Controla muy bien la posición de la llanta (el camber) durante el recorrido: excelente agarre. En deportivos, carros de lujo y en la **delantera de muchas pickups y SUV**.
- **Multilink (multibrazo):** 3, 4 o 5 brazos que permiten ajustar por separado cada movimiento de la rueda. Gran confort y estabilidad; más cara y compleja. En carros medianos y de lujo, sobre todo atrás.
- **Brazos tirados o semitirados:** en algunos carros antiguos.

| Diseño | Costo | Confort y agarre | Robustez y carga | Uso típico |
|---|---|---|---|---|
| Eje rígido | Bajo | Regular | **Muy alta** | Pickups, camiones, 4x4 extremos |
| Eje de torsión | **Muy bajo** | Bueno | Media | Atrás en compactos FWD |
| McPherson | Bajo | Bueno | Media | Adelante en la mayoría |
| Doble horquilla | Medio-alto | **Muy bueno** | Alta | Pickups adelante, deportivos |
| Multilink | Alto | **Excelente** | Media | Medianos y de lujo |

## La combinación típica
- **Carro compacto:** McPherson adelante y eje de torsión atrás.
- **Carro mediano:** McPherson adelante y multilink atrás.
- **Pickup moderna:** doble horquilla con resortes o barras de torsión adelante, eje rígido con muelles atrás.
- **Pickup clásica:** a menudo eje rígido también adelante (con muelles o resortes).`,
      asi: `Agáchate detrás de una rueda trasera de tu carro (sin meterte debajo). Si ves una viga que cruza de un lado a otro uniendo las dos ruedas y nada más, es un eje de torsión (o un eje rígido si tiene diferencial en el centro). Si ves varios brazos separados para cada rueda, es independiente (multilink). Adelante, si el amortiguador sube hasta una torre en el compartimento del motor, es McPherson.`,
      ej: `**Eje rígido en el campo.** Una pickup con eje rígido atrás cruza un camino con una zanja diagonal. Cuando la rueda izquierda sube a un montículo, el eje hace que la rueda derecha **baje** y siga tocando el piso: la pickup mantiene la tracción. Un SUV con suspensión independiente y poco recorrido, en el mismo lugar, deja una rueda en el aire. Por eso, para el campo extremo, el eje rígido sigue siendo muy apreciado; en asfalto, la independiente es más cómoda y agarra mejor.`,
      prac: { s:"v", t:"Identifica la suspensión de tu carro", tiempo:"15 min", h:"Lámpara, manual o ficha técnica.", seg:"Carro estacionado; no te metas debajo.", pasos:["Observa la suspensión delantera: ¿McPherson, doble horquilla o eje rígido?", "Observa la trasera: ¿eje de torsión, eje rígido o multilink?", "Confírmalo con la ficha técnica.", "Explica qué ventaja tiene tu combinación para el uso que le das al carro."], obs:"Sabes qué suspensión tiene tu carro adelante y atrás.", alt:"Busca la ficha técnica de un compacto y una pickup y compáralas." },
      mitos: ["«La suspensión independiente es siempre mejor.» En asfalto sí; para carga y terreno extremo, el eje rígido tiene ventajas.", "«El eje de torsión es un eje rígido.» Es semirrígido: se puede torcer un poco.", "«McPherson es una marca.» Es el apellido del ingeniero que la diseñó."],
      taller: `Las suspensiones multilink y de doble horquilla tienen muchos bujes y rótulas: cuando se desgastan, aparecen golpeteos y desalineación. Pide una revisión de la suspensión cada 20 000 km o si notas ruidos.`,
      res: ["Las suspensiones dependientes unen las ruedas; las independientes no.", "El eje rígido es robusto y tiene gran articulación, pero mucha masa no suspendida.", "El eje de torsión es barato y común atrás en compactos.", "McPherson es la más común adelante; doble horquilla y multilink dan mejor agarre.", "Las pickups suelen combinar independiente adelante y eje rígido atrás."],
      q: [
        { t:"om", p:"¿Qué suspensión es más común en la parte delantera de los carros compactos?", o:["McPherson", "Eje rígido", "Muelles de hojas", "Neumática"], c:0, e:"Es compacta y barata." },
        { t:"om", p:"¿Qué ventaja tiene el eje rígido en terreno muy irregular?", o:["Gran articulación: si una rueda sube, la otra baja y mantiene contacto", "Menos peso", "Más confort en asfalto", "Más velocidad"], c:0, e:"Por eso lo usan muchos todoterreno." },
        { t:"vf", p:"En una suspensión independiente, cada rueda se mueve por su cuenta.", c:true, e:"Un bache en una rueda no afecta directamente a la otra." },
        { t:"om", p:"¿Qué suspensión usa varios brazos para controlar cada movimiento de la rueda?", o:["Multilink", "Eje de torsión", "Eje rígido", "Muelle de hojas"], c:0, e:"Da gran confort y estabilidad." },
        { t:"om", p:"La combinación típica de una pickup moderna es…", o:["Independiente adelante y eje rígido con muelles atrás", "Multilink en las cuatro ruedas", "Eje de torsión adelante", "Neumática siempre"], c:0, e:"Adelante confort; atrás carga." }
      ]
    },
    {
      id: "12.5", t: "Estabilizadoras, bujes y rótulas", min: 35,
      d: "Barra estabilizadora y sus tornillos (links), bujes de goma o poliuretano, rótulas y terminales.",
      preg: "Al pasar un tope despacio oyes un «toc-toc» que viene de adelante. ¿Qué pequeña pieza suele ser la culpable?",
      obj: ["Explicar la función de la barra estabilizadora.", "Describir bujes, rótulas y terminales.", "Reconocer los ruidos de estas piezas gastadas."],
      txt: `Además de resortes y amortiguadores, la suspensión tiene muchas piezas pequeñas que la **guían** y la **articulan**. Son las que más ruidos producen cuando se gastan.

## La barra estabilizadora (antibalanceo)
Una barra de acero en forma de U que une las suspensiones izquierda y derecha de un eje, atravesando el carro.
- En **recta**, cuando las dos ruedas suben a la vez (un tope), la barra gira sin oponerse.
- En una **curva**, la carrocería se inclina: la rueda exterior se comprime y la interior se extiende. La barra se **tuerce** y se opone, **reduciendo el balanceo**.

Se une a la suspensión con dos **tornillos estabilizadores** (*links* o bieletas) con pequeñas rótulas o bujes en los extremos. Son piezas baratas que se desgastan y producen un **«toc-toc»** o traqueteo al pasar topes despacio o en caminos irregulares. Es uno de los ruidos de suspensión más comunes.

## Los bujes
Son piezas de **goma** (o de poliuretano) dentro de un casquillo metálico que van en las articulaciones de los brazos, en la barra estabilizadora, en los muelles y en los soportes. Permiten que las piezas **giren un poco** y **absorben vibraciones**.
- Con los años, la goma se **agrieta**, se endurece o se separa del metal.
- Síntomas: **golpeteos**, el carro se siente «suelto» o impreciso, la llanta cambia de ángulo al frenar o acelerar, desgaste irregular, la dirección se va de lado al frenar.
- Los de **poliuretano** son más firmes y duran más, pero transmiten más vibración y ruido (se usan en preparación).

## Las rótulas
Son **articulaciones de bola**, como la cadera humana: una bola dentro de una cavidad con grasa, protegida por un **guardapolvo** de goma. Unen los brazos de la suspensión con la **mangueta** (la pieza que sostiene la rueda) y permiten que esta suba, baje y gire con la dirección.
- Una rótula gastada tiene **juego**: golpes, imprecisión en la dirección, desgaste de llantas.
- Una rótula **muy gastada puede separarse**: la rueda se suelta de la suspensión y se dobla hacia afuera, con pérdida total de control 🔴. Por eso se revisan en cada servicio.

## Los terminales de dirección
Son rótulas especiales en los extremos de la cremallera (lección [12.6](#/leccion/12.6)) que unen la dirección con la mangueta. Con juego, el volante tiene holgura, el carro «vaga» en la carretera y las llantas se desgastan.

## Cómo se revisan
Con el carro levantado y las ruedas en el aire (sobre torres), se toma la rueda por arriba y por abajo (posiciones 12 y 6 del reloj) y se intenta moverla: **juego** indica rótulas o baleros. Tomándola por los lados (3 y 9), juego indica **terminales** de dirección. Con una barra se revisan los bujes. Lo hace bien un mecánico en un elevador.`,
      asi: `Gira el volante a tope y, con una lámpara, mira detrás de la rueda delantera: verás el **terminal de dirección** (una pieza con un guardapolvo de goma unido a la mangueta) y, abajo, la **rótula** del brazo inferior. Revisa que sus guardapolvos no estén rotos. Busca también el **tornillo estabilizador**: una varilla corta vertical que va de la barra al amortiguador o al brazo.`,
      ej: `**El toc-toc de los topes.** El carro de Lorena hace «toc-toc» en los topes y en las calles empedradas, pero no al frenar. En el taller, con el carro levantado, mueven a mano los **tornillos estabilizadores** delanteros: uno tiene juego. Se cambian los dos (son baratos) y el ruido desaparece. Si el ruido hubiera aparecido al frenar o al girar con un golpe seco, habrían revisado rótulas y bujes del brazo.`,
      prac: { s:"a", t:"Revisa el juego de las ruedas (con el carro sobre torres)", tiempo:"30 min", h:"Gato, dos torres, calzas, lámpara, guantes.", seg:"Piso firme y plano; freno de mano y calzas en las ruedas que quedan en el piso; levanta con el gato y apoya el carro sobre torres en los puntos de apoyo; nunca te metas bajo un carro sostenido solo por el gato.", pasos:["Levanta el frente con el gato en el punto indicado y colócalo sobre torres; baja el gato.", "Toma una rueda delantera por arriba y por abajo e intenta moverla hacia adentro y afuera: no debe tener juego.", "Tómala por los lados (izquierda y derecha) y repite: juego aquí indica terminales.", "Revisa con la lámpara los guardapolvos de rótulas y terminales y los tornillos estabilizadores.", "Levanta el carro con el gato, retira las torres y bájalo con cuidado."], obs:"Ninguna rueda tiene juego y los guardapolvos están enteros.", alt:"Pide en el taller que te muestren la prueba en el elevador." },
      mitos: ["«Un golpeteo en la suspensión es solo un ruido molesto.» Puede ser una rótula gastada, que es peligrosa.", "«Los bujes de poliuretano son mejores en todo.» Son más firmes, pero transmiten más ruido y vibración.", "«Los tornillos estabilizadores son piezas grandes y caras.» Son pequeños y baratos, y una causa muy común de ruidos."],
      taller: `Una rótula o un terminal con juego deben cambiarse **pronto**: si se separan, pierdes el control de la rueda 🔴. Después de cambiar piezas de la suspensión o la dirección, haz una **alineación**.`,
      res: ["La barra estabilizadora reduce el balanceo en curvas.", "Sus tornillos (links) gastados producen el «toc-toc» en topes.", "Los bujes absorben vibraciones y se agrietan con los años.", "Las rótulas articulan la mangueta; si se separan, la rueda se suelta.", "El juego se revisa con el carro sobre torres moviendo la rueda."],
      q: [
        { t:"om", p:"¿Qué reduce la barra estabilizadora?", o:["El balanceo en las curvas", "El consumo", "La altura del carro", "El ruido del motor"], c:0, e:"Se tuerce cuando la carrocería se inclina." },
        { t:"om", p:"Un «toc-toc» al pasar topes despacio suele ser…", o:["Un tornillo estabilizador gastado", "El motor", "El escape", "Una bujía"], c:0, e:"Es una pieza barata y muy común." },
        { t:"vf", p:"Una rótula muy gastada puede separarse y dejar la rueda sin control.", c:true, e:"Por eso se revisan en cada servicio.", critica:true },
        { t:"om", p:"Al mover la rueda tomándola por los lados (3 y 9 del reloj) notas juego. ¿Qué sospechas?", o:["Terminales de dirección", "Amortiguadores", "Frenos", "Escape"], c:0, e:"Arriba y abajo (12 y 6) indica rótulas o baleros." },
        { t:"om", p:"¿Para qué sirven los bujes?", o:["Para permitir giros pequeños y absorber vibraciones en las articulaciones", "Para frenar", "Para inflar llantas", "Para enfriar el motor"], c:0, e:"Son de goma o poliuretano." }
      ]
    },
    {
      id: "12.6", e: true, t: "Mecanismos de dirección", min: 35,
      d: "Cremallera y piñón; caja de recirculación de bolas (pickups y clásicos); columna.",
      preg: "Cuando giras el volante una vuelta y media, las ruedas solo giran unos 30°. ¿Dónde se queda el resto del giro?",
      obj: ["Describir la dirección de cremallera y la de caja.", "Explicar la relación de dirección.", "Identificar las partes de la columna de dirección."],
      txt: `La **dirección** convierte el giro del volante en el giro de las ruedas delanteras, con una **reducción** que hace que puedas girarlas con poca fuerza.

## La columna
Del volante baja la **columna de dirección**, con:
- Un eje con una o dos **crucetas** que permiten cambiar de ángulo.
- Un tramo **colapsable** que se acorta en un choque para que el volante no golpee al conductor.
- En el volante: la **bolsa de aire** y la **cinta del reloj** (*clock spring*), un cable plano enrollado que conecta los botones y la bolsa mientras el volante gira.
- A menudo, ajuste de **altura y profundidad**.

## Cremallera y piñón (la más común)
Al final de la columna hay un **piñón** (engrane pequeño) que engrana con una **cremallera** (una barra dentada) que va de lado a lado del carro.
- Al girar el volante, el piñón **desplaza** la cremallera hacia la izquierda o la derecha.
- En cada extremo, los **terminales** (rótulas) empujan los **brazos** de las manguetas y las ruedas giran.
- Unos **fuelles** de goma protegen los extremos de la cremallera del polvo.

Es **precisa, ligera y compacta**: la usan casi todos los carros y muchas pickups modernas.

## Caja de dirección de recirculación de bolas
Típica de **pickups, camiones, 4x4 con eje rígido delantero y carros clásicos**:
- Dentro de una **caja** atornillada al chasis, un **tornillo sinfín** mueve una tuerca con **bolas** de acero que circulan (de ahí el nombre), lo que reduce la fricción.
- La tuerca mueve un **sector** que gira el **brazo Pitman**, y este mueve un sistema de **varillas** (barra de acoplamiento, brazo loco y terminales).
- Es muy **robusta** y aguanta golpes de terreno, pero es menos precisa y tiene más piezas con posible juego.

## La relación de dirección
Es cuántos grados giras el volante por cada grado que giran las ruedas: de **12 : 1** (deportivos, dirección «rápida») a **20 : 1** (pickups, más suave). Con una relación de 16 : 1, girar el volante 160° hace girar las ruedas unos 10°. De **tope a tope**, un carro suele necesitar entre **2,5 y 3,5 vueltas** del volante. Pruébalo en la simulación [S14](#/simulacion/S14).

## Fallas típicas
- **Juego en el volante** (gira un poco sin que las ruedas respondan): terminales, cremallera o caja gastadas.
- **Ruido de golpeteo** al girar o en caminos malos: bujes de la cremallera, terminales.
- **Fuelle de la cremallera roto**: entra polvo y la cremallera se desgasta; si es hidráulica, puede haber fuga de líquido.
- **El volante no queda derecho** al ir en línea recta: alineación (lección [13.7](#/leccion/13.7)).`,
      asi: `Con el motor encendido (si tu dirección es asistida) y el carro detenido, gira el volante de tope a tope y **cuenta las vueltas**. Abre el cofre o mira detrás de las ruedas delanteras: en un carro con cremallera verás los **fuelles** de goma a cada lado, cerca de los terminales. En una pickup con caja de dirección, verás la caja atornillada al chasis, detrás de la rueda delantera izquierda.`,
      ej: `**Juego en el volante de una pickup clásica.** Una pickup de 1978 tiene casi 5 cm de juego en el borde del volante: hay que corregir todo el tiempo para ir derecho. Al revisar con el motor encendido y alguien moviendo el volante de un lado a otro, el mecánico ve que la caja de dirección mueve bien el brazo Pitman, pero el **brazo loco** y dos **terminales** tienen juego. Cambiándolos (y ajustando la caja si tiene tornillo de ajuste), el juego baja a menos de 1 cm.`,
      prac: { s:"v", t:"Cuenta las vueltas y revisa los fuelles", tiempo:"10 min", h:"Lámpara.", seg:"Carro detenido; si giras el volante con el motor encendido, no mantengas el tope forzado más de unos segundos.", pasos:["Gira el volante de tope a tope y cuenta las vueltas.", "Con el volante a tope, revisa con la lámpara el fuelle de la cremallera del lado opuesto: no debe estar roto.", "Con el carro detenido, mueve el volante suavemente a izquierda y derecha y observa si las ruedas responden de inmediato.", "Compara tu relación con la simulación [S14](#/simulacion/S14)."], obs:"Las ruedas responden sin juego y los fuelles están enteros.", sim:"S14" },
      mitos: ["«La caja de dirección de bolas es anticuada e inútil.» Es robusta y adecuada para pickups y 4x4 con eje rígido.", "«Un poco de juego en el volante es normal en cualquier carro.» Un juego notable indica piezas gastadas.", "«El fuelle de la cremallera es solo un adorno.» Protege la cremallera del polvo y el agua."],
      taller: `La reparación de la cremallera, de la caja de dirección o de la columna (y cualquier trabajo cerca de la bolsa de aire del volante, 🔴) es de taller. Lleva el carro si hay juego, ruidos al girar o fugas de líquido de dirección.`,
      res: ["La columna lleva el giro del volante y es colapsable en un choque.", "La cremallera y piñón es la dirección más común: precisa y compacta.", "La caja de recirculación de bolas es robusta: pickups, camiones y clásicos.", "La relación de dirección va de 12:1 a 20:1.", "El juego en el volante indica terminales, cremallera o caja gastados."],
      q: [
        { t:"om", p:"¿Qué dirección usan la mayoría de los carros?", o:["Cremallera y piñón", "Recirculación de bolas", "Por cables", "Por cadena"], c:0, e:"Es precisa, ligera y compacta." },
        { t:"om", p:"¿Dónde es típica la caja de recirculación de bolas?", o:["En pickups, camiones y carros clásicos", "En carros eléctricos pequeños", "En motos", "En bicicletas"], c:0, e:"Es muy robusta." },
        { t:"vf", p:"Con una relación de dirección de 16:1, girar el volante 160° gira las ruedas unos 10°.", c:true, e:"160 / 16 = 10°." },
        { t:"om", p:"¿Por qué la columna de dirección es colapsable?", o:["Para que el volante no golpee al conductor en un choque", "Para guardarla", "Para ajustar la altura", "Para ahorrar peso"], c:0, e:"Se acorta en un impacto frontal." },
        { t:"om", p:"Un fuelle de la cremallera roto deja entrar…", o:["Polvo y agua que desgastan la cremallera", "Aire al motor", "Gasolina", "Refrigerante"], c:0, e:"Hay que cambiarlo pronto." }
      ]
    },
    {
      id: "12.7", t: "Dirección asistida", min: 35,
      d: "Hidráulica (bomba, líquido) frente a eléctrica (EPS); fallas típicas.",
      preg: "Estacionar sin dirección asistida requiere los dos brazos y mucha fuerza. ¿Qué te ayuda en los carros modernos?",
      obj: ["Explicar cómo funciona la dirección hidráulica.", "Describir la dirección eléctrica.", "Reconocer las fallas de cada una."],
      txt: `Mover las ruedas delanteras con el carro detenido cuesta mucho: todo el peso del frente descansa sobre ellas. La **dirección asistida** ayuda con una fuerza extra.

## Dirección hidráulica
- Una **bomba** movida por la banda del motor envía **líquido de dirección** a presión (hasta 80–100 bar).
- En la cremallera (o la caja) hay una **válvula** que detecta hacia dónde giras el volante y manda la presión al lado correcto de un **pistón**, que empuja la cremallera.
- El líquido vuelve a un **depósito** (con tapón con el dibujo de un volante).
- Usa líquido de dirección específico o ATF, según el fabricante.

**Ventajas:** muy buena sensación del camino. **Inconvenientes:** la bomba consume potencia del motor todo el tiempo (un poco más de combustible), y tiene mangueras y sellos que pueden fugar.

**Fallas típicas:**
| Síntoma | Causa |
|---|---|
| **Chillido al girar**, sobre todo a tope | Banda patinando, nivel bajo de líquido, bomba |
| **Dirección dura** de repente | Banda rota, sin líquido, bomba dañada |
| **Gemido** al girar | Nivel bajo o aire en el sistema |
| **Goteo** rojizo o ámbar bajo el frente | Fuga en mangueras, bomba o cremallera |
| Dirección dura en frío que mejora | Líquido viejo, bomba desgastada |

> No mantengas el volante **a tope** varios segundos con el motor encendido: la bomba trabaja a presión máxima y se calienta.

## Dirección electrohidráulica
Igual que la hidráulica, pero la bomba la mueve un **motor eléctrico**, que solo trabaja cuando hace falta.

## Dirección eléctrica (EPS)
Es la de casi todos los carros nuevos. Un **motor eléctrico** ayuda directamente sobre la columna o sobre la cremallera. Un **sensor de par** en la columna mide cuánta fuerza haces y la computadora decide cuánta ayuda dar.
- **Ventajas:** no consume energía en línea recta (ahorra combustible), sin líquido ni mangueras, la ayuda cambia con la velocidad (mucha al estacionar, poca en carretera) y permite **asistentes**: mantenimiento de carril, estacionamiento automático (lección [15.5](#/leccion/15.5)).
- **Inconvenientes:** algo menos de sensación del camino.
- **Fallas:** con la **batería baja** o falla del sistema eléctrico, la asistencia puede desaparecer y se enciende un **testigo** (volante con signo de exclamación). Los sensores pueden necesitar **calibración** con escáner tras cambiar la batería o alinear.

## Si se pierde la asistencia
El carro **sigue teniendo dirección**: solo se pone **mucho más dura**. Sujeta el volante con firmeza, reduce la velocidad y estaciona con cuidado (lección [20.5](#/leccion/20.5)).`,
      asi: `Abre el cofre y busca un **depósito** con el dibujo de un volante: si existe, tu dirección es hidráulica o electrohidráulica; revisa su nivel (algunos tienen bayoneta en el tapón, con marcas en frío y en caliente). Si no lo encuentras y tu carro es moderno, probablemente es eléctrica.`,
      ej: `**Chillido al estacionar.** Cada mañana, al estacionar con el volante a tope, el carro de Ramón chilla. Revisa: el nivel del líquido de dirección está un poco bajo y la banda de accesorios tiene grietas. Completa con el líquido correcto y cambia la banda: el chillido desaparece. Si el nivel vuelve a bajar en pocas semanas, buscará la fuga (mangueras o sellos de la cremallera).`,
      prac: { s:"v", t:"Revisa tu dirección asistida", tiempo:"10 min", h:"Lámpara, manual.", seg:"Motor apagado para revisar el depósito; si giras el volante con el motor encendido, no lo mantengas a tope.", pasos:["Busca el depósito de dirección hidráulica; si existe, revisa el nivel según las marcas (frío o caliente).", "Revisa las mangueras de la bomba buscando humedad.", "Con el motor encendido, gira el volante a ambos lados y escucha si hay chillidos o gemidos.", "Si tu dirección es eléctrica, comprueba que el testigo de la dirección se apague al arrancar."], obs:"Nivel correcto, sin fugas ni ruidos; testigo apagado.", alt:"Lee en el manual qué tipo de dirección tiene tu carro." },
      mitos: ["«Si se pierde la dirección asistida, no se puede girar.» Se puede, pero con mucha más fuerza.", "«Cualquier aceite sirve para la dirección hidráulica.» Usa el líquido de la especificación del manual.", "«La dirección eléctrica no tiene fallas.» Puede fallar con la batería baja o un sensor."],
      taller: `Lleva el carro al taller si la dirección se pone dura de repente, si hay fugas o si se enciende el testigo de la dirección eléctrica. Si la dirección se endurece manejando, reduce la velocidad y estaciona en un lugar seguro.`,
      res: ["La dirección hidráulica usa una bomba de la banda del motor y líquido a presión.", "Chillidos y gemidos al girar suelen ser banda o nivel bajo.", "La dirección eléctrica usa un motor y un sensor de par, y ahorra combustible.", "La eléctrica permite asistentes como el mantenimiento de carril.", "Sin asistencia hay dirección, pero mucho más dura."],
      q: [
        { t:"om", p:"¿Qué mueve la bomba de la dirección hidráulica?", o:["La banda del motor", "La batería solamente", "El volante directamente", "El escape"], c:0, e:"Por eso consume un poco de potencia siempre." },
        { t:"om", p:"Un chillido al girar el volante a tope suele indicar…", o:["Banda patinando o nivel bajo de líquido", "Frenos gastados", "Llantas nuevas", "Aceite de motor nuevo"], c:0, e:"Revisa banda y nivel." },
        { t:"vf", p:"Si se pierde la asistencia, el carro sigue teniendo dirección, aunque más dura.", c:true, e:"Sujeta firme y reduce la velocidad." },
        { t:"om", p:"¿Qué ventaja tiene la dirección eléctrica?", o:["No consume energía en línea recta y permite asistentes de manejo", "No necesita electricidad", "Es hidráulica", "No tiene sensores"], c:0, e:"Ahorra combustible y habilita el mantenimiento de carril." },
        { t:"om", p:"¿Por qué no conviene mantener el volante a tope con el motor encendido?", o:["La bomba trabaja a presión máxima y se calienta", "Se apaga el motor", "Se descarga el aire acondicionado", "No pasa nada"], c:0, e:"Es un esfuerzo innecesario para la bomba." }
      ]
    },
    {
      id: "12.8", t: "Geometría y comportamiento", min: 35,
      d: "Ackermann, subviraje y sobreviraje, transferencia de peso.",
      preg: "En una curva tomada demasiado rápido, unos carros «se van de frente» y otros «se van de cola». ¿Por qué, y qué haces en cada caso?",
      obj: ["Explicar la geometría de Ackermann.", "Distinguir subviraje y sobreviraje.", "Relacionar la transferencia de peso con el agarre."],
      txt: `## La geometría de Ackermann
En una curva, la rueda delantera **interior** recorre un círculo **más pequeño** que la exterior, así que debe girar **más grados**. Si las dos giraran igual, una de ellas se arrastraría. Los brazos de dirección están inclinados de forma que, al girar, la rueda interior gire más que la exterior: es la **geometría de Ackermann**. Compruébalo en la simulación [S14](#/simulacion/S14).

## El agarre es limitado
Cada llanta tiene un **límite de agarre** (μ × peso que carga, lección [2.3](#/leccion/2.3)) que se reparte entre **frenar o acelerar** y **girar**. Si le pides frenar al máximo, no le queda agarre para girar, y al revés. Por eso se frena **antes** de la curva y no dentro de ella.

## La transferencia de peso
- **Al frenar:** el peso pasa adelante. Las delanteras ganan agarre; las traseras pierden.
- **Al acelerar:** el peso pasa atrás.
- **En curva:** el peso pasa a las ruedas **exteriores**.
Las maniobras **bruscas** transfieren peso de golpe y pueden dejar a un eje sin agarre.

## Subviraje: el carro se va de frente
El carro **gira menos** de lo que indica el volante: las llantas **delanteras** llegaron a su límite. Es lo típico de los carros de **tracción delantera** y de la mayoría de los carros de calle (los fabricantes los ajustan así porque es más fácil de controlar).
- **Causas:** entrar demasiado rápido, acelerar en la curva (en tracción delantera), llantas delanteras gastadas o bajas.
- **Qué hacer:** **suelta un poco el acelerador** (el peso pasa adelante y las delanteras recuperan agarre), **no gires más el volante** (empeora) y, si hace falta, **frena con suavidad**. El control de estabilidad ayuda frenando la rueda trasera interior.

## Sobreviraje: el carro se va de cola
El carro **gira más** de lo que indica el volante: las llantas **traseras** perdieron agarre y la cola se desliza hacia afuera. Típico de carros de **tracción trasera** que aceleran fuerte en la curva, de pickups **vacías** en mojado y de levantar el pie de golpe a mitad de una curva rápida.
- **Qué hacer:** **mira y gira el volante hacia donde quieres ir** (contravolante: hacia el lado al que se va la cola), sin exagerar; **no frenes de golpe**; deja de acelerar con suavidad (en tracción trasera) y espera a que el carro recupere. El control de estabilidad frena la rueda delantera exterior.

## Prevenir es mejor
- Velocidad adecuada **antes** de la curva.
- Movimientos **suaves** del volante, el acelerador y el freno.
- Llantas en buen estado y con la presión correcta, iguales por eje.
- Carga bien repartida y sujeta (en una pickup vacía, cuidado en mojado).`,
      asi: `En un estacionamiento vacío, gira el volante a tope y avanza despacio en círculo: mira las ruedas delanteras desde afuera (o pide a alguien que te diga): la interior está más girada que la exterior. Esa es la geometría de Ackermann trabajando.`,
      ej: `**Subviraje en una salida de autopista.** Juan toma una salida en curva a 80 km/h cuando el límite era 40, con piso mojado. El carro no gira y se dirige hacia el borde. Su reacción instintiva es girar más el volante: las llantas delanteras, ya en su límite, siguen sin agarrar. Lo correcto habría sido **soltar el acelerador**, mantener el volante en el ángulo que lleva (o incluso abrirlo un poco) y frenar suave para recuperar agarre. Lo mejor: haber frenado **antes** de entrar a la curva.`,
      prac: { s:"v", t:"Observa Ackermann y repasa las reacciones", tiempo:"15 min", h:"La simulación S14, una tarjeta.", pasos:["En la simulación [S14](#/simulacion/S14), gira el volante y anota los ángulos de cada rueda.", "Escribe en una tarjeta qué hacer ante un subviraje y ante un sobreviraje.", "Explica a otra persona por qué se frena antes de la curva.", "Revisa que las llantas de tu carro tengan la misma presión y desgaste por eje."], obs:"Sabes reconocer y corregir el subviraje y el sobreviraje.", sim:"S14" },
      mitos: ["«Si el carro se va de frente, hay que girar más.» Empeora el subviraje: suelta el acelerador.", "«Frenar fuerte en plena curva es lo más seguro.» Gasta el agarre que necesitas para girar.", "«Los carros con control de estabilidad no derrapan.» Ayuda mucho, pero no vence las leyes de la física."],
      taller: `Si tu carro tiende a irse de frente o de cola con facilidad, revisa las llantas (presión, desgaste y que sean iguales por eje), los amortiguadores y la alineación. Los cursos de manejo defensivo en pista permiten practicar estas situaciones con seguridad.`,
      res: ["Ackermann hace que la rueda interior gire más en una curva.", "El agarre se reparte entre frenar o acelerar y girar.", "Subviraje: el carro se va de frente; suelta el acelerador y no gires más.", "Sobreviraje: se va de cola; contravolante suave y sin frenar de golpe.", "Frena antes de la curva y maneja con suavidad."],
      q: [
        { t:"om", p:"El carro se va de frente en una curva. ¿Qué haces?", o:["Soltar un poco el acelerador y no girar más el volante", "Girar más el volante", "Acelerar a fondo", "Jalar el freno de mano"], c:0, e:"El peso pasa adelante y las delanteras recuperan agarre.", critica:true },
        { t:"om", p:"¿Qué es el sobreviraje?", o:["Cuando la parte trasera pierde agarre y la cola se desliza", "Cuando el carro va muy lento", "Cuando gira menos de lo que indica el volante", "Cuando se apaga el motor"], c:0, e:"Típico de tracción trasera acelerando en curva." },
        { t:"vf", p:"En la geometría de Ackermann, la rueda interior gira más grados que la exterior.", c:true, e:"Recorre un círculo más pequeño." },
        { t:"om", p:"¿Por qué se frena antes de la curva y no dentro?", o:["Porque frenar consume el agarre que necesitas para girar", "Porque es más divertido", "Porque los frenos funcionan mejor en recta siempre", "No importa"], c:0, e:"El agarre de cada llanta es limitado." },
        { t:"om", p:"¿Hacia dónde se transfiere el peso en una curva?", o:["Hacia las ruedas exteriores", "Hacia las interiores", "Hacia el techo", "No se transfiere"], c:0, e:"Por eso las llantas exteriores trabajan más." }
      ]
    },
    {
      id: "12.9", e: true, t: "Fallas de suspensión y dirección", min: 40,
      d: "Golpeteos en baches, carro que se va de lado, volante con juego, desgaste irregular de llantas.",
      preg: "Tu carro hace un ruido nuevo en los baches. ¿Cómo averiguas de dónde viene antes de llevarlo al taller?",
      obj: ["Relacionar síntomas con piezas de la suspensión y la dirección.", "Aplicar pruebas sencillas de diagnóstico.", "Decidir la urgencia de cada falla."],
      txt: `## Tabla de síntomas
| Síntoma | Causas probables | Urgencia |
|---|---|---|
| **Toc-toc** en topes y empedrado, a baja velocidad | Tornillos estabilizadores, bujes de la barra | 🟡 |
| **Golpe seco** en baches fuertes | Amortiguadores gastados, topes rotos, bases de strut | 🟡 |
| **Golpe o clac** al frenar o al arrancar | Bujes de los brazos, rótulas, soportes | 🟡/🔴 |
| **Crujido** al girar el volante con el carro detenido o despacio | Bases de los struts (rodamiento superior), rótulas secas | 🟡 |
| **Rechinido** al pasar topes | Bujes secos o agrietados, muelles de hojas secos | Baja |
| **El carro se balancea** o «flota» después de un tope | Amortiguadores gastados | 🟡 |
| **El carro se va hacia un lado** en recta | Alineación, presiones desiguales, llanta defectuosa, un freno que no suelta, bujes | 🟡 |
| **El volante tiene juego** o el carro «vaga» | Terminales, rótulas, cremallera, caja de dirección | 🔴 si es mucho |
| **Vibración en el volante** a cierta velocidad (por ejemplo, 90–110 km/h) | Llantas desbalanceadas (lección [13.6](#/leccion/13.6)), rin doblado | 🟡 |
| **Vibración al frenar** | Discos irregulares | 🟡 |
| **Una esquina más baja** | Resorte roto o vencido | 🔴 si el resorte está roto |
| **Llanta con desgaste irregular** | Alineación, amortiguadores, bujes, presión | 🟡 |
| **Dirección dura** | Asistencia (lección [12.7](#/leccion/12.7)), rótulas secas, presión baja de llantas | 🟡 |

## Pruebas sencillas
1. **Escucha con la ventana abierta** en una calle con topes, despacio: ¿el ruido es adelante o atrás, a la izquierda o a la derecha?
2. **Prueba del rebote** en cada esquina (lección [12.3](#/leccion/12.3)).
3. **Con el carro detenido y el motor encendido**, gira el volante de lado a lado: ¿hay crujidos (bases de strut) o golpes?
4. **Observa el desgaste de las llantas** (lección [13.5](#/leccion/13.5)): el patrón dice mucho.
5. **Con el carro sobre torres**, revisa el juego de cada rueda (lección [12.5](#/leccion/12.5)).
6. **Revisa visualmente** fugas en amortiguadores, guardapolvos rotos, resortes rotos y fuelles de la cremallera.

## Cómo describir el ruido al mecánico
Ayuda mucho decir: **qué** ruido es (golpe seco, toc-toc, crujido, rechinido), **dónde** (adelante izquierda…), **cuándo** (en topes, al frenar, al girar, en frío, solo a cierta velocidad) y **desde cuándo**. Una grabación con el teléfono también ayuda.

## Después de reparar
Cualquier cambio de piezas de la suspensión delantera o de la dirección (struts, brazos, rótulas, terminales, cremallera) cambia la geometría: hay que hacer una **alineación**.`,
      asi: `Haz una «ronda de ruidos»: en una calle tranquila con topes, pasa a 10–15 km/h con la ventana abierta, luego frena suave y gira el volante en un estacionamiento. Anota cada ruido con la plantilla de la lección (qué, dónde, cuándo).`,
      ej: `**Un ruido bien descrito.** Ana le dice al mecánico: «Un toc-toc adelante a la derecha, al pasar topes despacio, desde hace un mes; no suena al frenar ni al girar». Con esa información, el mecánico va directo al **tornillo estabilizador derecho**, lo encuentra con juego y lo cambia en media hora. Sin la descripción, habría tenido que revisar toda la suspensión.`,
      prac: { s:"v", t:"Haz una ronda de ruidos y anótalos", tiempo:"20 min", h:"Tu carro, una libreta o el teléfono para grabar.", seg:"Calle tranquila, sin tráfico detrás; atención al camino.", pasos:["Pasa topes despacio con la ventana abierta y anota cualquier ruido.", "En un estacionamiento, gira el volante a ambos lados con el carro detenido y luego avanzando despacio.", "Frena suave y luego más firme en una recta tranquila.", "Escribe cada ruido con la plantilla: qué, dónde, cuándo y desde cuándo."], obs:"Tienes una descripción clara para el mecánico o confirmas que no hay ruidos.", alt:"Usa la simulación [S19](#/simulacion/S19) con casos de suspensión.", sim:"S19" },
      mitos: ["«Todos los ruidos de suspensión son caros.» Muchos son piezas baratas como los tornillos estabilizadores.", "«Si el carro se va de lado, es la alineación.» También puede ser la presión de las llantas, un freno o una llanta defectuosa.", "«La vibración a 100 km/h es del motor.» Casi siempre es el balanceo de las llantas."],
      taller: `Acude pronto si hay juego notable en el volante, un resorte roto, golpes al frenar o el carro se va mucho de lado. Después de cualquier reparación de suspensión delantera o dirección, pide una alineación.`,
      res: ["Toc-toc en topes suele ser tornillos estabilizadores.", "Balanceo y golpes en baches indican amortiguadores gastados.", "Juego en el volante: terminales, rótulas o cremallera.", "Vibración a cierta velocidad: balanceo de llantas.", "Describe el ruido: qué, dónde, cuándo y desde cuándo."],
      q: [
        { t:"om", p:"Una vibración en el volante solo entre 90 y 110 km/h suele ser…", o:["Llantas desbalanceadas", "El motor", "El aire acondicionado", "La batería"], c:0, e:"Un balanceo lo corrige." },
        { t:"om", p:"Un crujido al girar el volante con el carro detenido suele indicar…", o:["Bases de los struts o rótulas secas", "Frenos gastados", "Aceite viejo", "Filtro de aire"], c:0, e:"El rodamiento superior del strut gira con la dirección." },
        { t:"vf", p:"Después de cambiar terminales o rótulas conviene hacer una alineación.", c:true, e:"Cambian la geometría de la dirección." },
        { t:"om", p:"¿Qué información ayuda más al mecánico a encontrar un ruido?", o:["Qué ruido es, dónde, cuándo y desde cuándo", "El color del carro", "La marca de la gasolina", "Nada"], c:0, e:"Una grabación también ayuda." },
        { t:"om", p:"Una esquina del carro está más baja y ves un resorte partido. ¿Qué haces?", o:["Llevarlo al taller pronto y manejar con cuidado", "Ignorarlo", "Inflar más esa llanta", "Cambiar el aceite"], c:0, e:"El resorte puede dañar la llanta o salirse de su asiento." }
      ]
    }
  ]
});
