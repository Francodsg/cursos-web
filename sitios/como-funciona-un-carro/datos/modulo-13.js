// M13. Llantas, rines y alineación
registrarModulo({
  id: "m13", n: 13, nivel: 3, t: "Llantas, rines y alineación", quizMin: 30, quizN: 20, gen: ["llanta"],
  obj: "Leer una llanta, mantener la presión correcta, interpretar el desgaste y entender la alineación y el balanceo.",
  acts: ["Leer el costado de tus llantas y su fecha de fabricación (lección 13.2).", "Medir y ajustar la presión en frío (lección 13.3).", "Medir la profundidad de la banda de rodadura (lección 13.5).", "Inspeccionar la llanta de refacción (lección 13.3).", "Ajustar los ángulos en la simulación [S15](#/simulacion/S15) y observar el desgaste."],
  sims: ["S15"], calcs: ["C5", "C8"],
  eval: "Quiz de módulo de 20 preguntas (30 min), con un cálculo del diámetro de una llanta con valores aleatorios. Se aprueba con el 70 %. Al aprobar M9 a M13 obtienes el **certificado del Nivel 3**.",
  extra: [
    { t:"om", p:"En «225/45 R17 94W», ¿qué indica el 17?", o:["El diámetro del rin en pulgadas", "El ancho en milímetros", "El índice de carga", "La edad de la llanta"], c:0, e:"225 es el ancho, 45 el perfil, R radial y 17 el rin.", lec:"13.2" },
    { t:"vf", p:"La presión correcta de las llantas es la que viene grabada en su costado.", c:false, e:"Esa es la máxima; la correcta está en la etiqueta del poste de la puerta.", lec:"13.3", critica:true }
  ],
  lecciones: [
    {
      id: "13.1", e: true, t: "Anatomía de la llanta", min: 30,
      d: "Banda de rodadura, costado, talón, cinturones, radial contra diagonal.",
      preg: "Lo único que une tu carro de más de una tonelada con el piso son cuatro superficies del tamaño de una mano. ¿De qué están hechas?",
      obj: ["Identificar las partes de una llanta.", "Explicar la construcción radial.", "Entender por qué la llanta es una pieza de seguridad."],
      txt: `La **llanta** (neumático, goma, cubierta) es la única pieza del carro que toca el piso. Todo lo que hace el carro —acelerar, frenar, girar— pasa por las cuatro **huellas de contacto**, cada una más o menos del tamaño de la palma de una mano. Por eso las llantas son una **pieza de seguridad**, no un accesorio.

## Las partes
- **Banda de rodadura:** la zona que toca el piso, con el **dibujo** (surcos, bloques y laminillas). Los **surcos** evacuan el agua; las **laminillas** (cortes finos) dan agarre en mojado y nieve.
- **Hombros:** los bordes de la banda, donde empieza el costado.
- **Costado (flanco):** la pared lateral. Es **flexible** y absorbe golpes, pero es la parte más **delgada y vulnerable**: un corte o un chichón aquí no se repara. Trae toda la **información** grabada (lección [13.2](#/leccion/13.2)).
- **Talón (ceja):** el borde interior que se asienta en el rin. Tiene un **aro de alambre de acero** que lo mantiene firme y sellado.
- **Carcasa:** las capas de cuerdas textiles (poliéster, nylon) que dan forma y resistencia y que soportan la presión del aire.
- **Cinturones:** capas de **acero** bajo la banda que la mantienen plana y firme.
- **Revestimiento interior (*liner*):** una goma especial que retiene el aire (en las llantas sin cámara, *tubeless*).

## Radial frente a diagonal
- **Radial (R):** las cuerdas de la carcasa van **de talón a talón en línea recta** (como los radios de una rueda), con cinturones de acero bajo la banda. El costado y la banda trabajan por separado: la banda se mantiene plana en el piso, con más agarre, menos calor y menos consumo. **Casi todas las llantas de carro actuales son radiales.**
- **Diagonal (convencional):** las cuerdas se cruzan en diagonal. Costados más rígidos, más calor y desgaste; se usan en algunos remolques, maquinaria y en restauraciones de clásicos que buscan autenticidad.

## La goma
El **compuesto** de la goma (mezcla de caucho natural y sintético, sílice, negro de humo y aceites) define el agarre, el desgaste y el comportamiento con el frío. Una goma **blanda** agarra más pero se gasta antes; una **dura** dura más pero agarra menos. Por eso hay llantas de verano, de invierno y todo clima (lección [13.4](#/leccion/13.4)).

## Las llantas envejecen
La goma se **endurece y agrieta** con el sol, el ozono y el tiempo, aunque la llanta casi no se use. Muchos fabricantes recomiendan revisar las llantas a partir de los **5 años** y cambiarlas a más tardar a los **10 años** de fabricación, sin importar cuánto dibujo tengan. Esto incluye la **refacción**.`,
      asi: `Mira de cerca una llanta de tu carro: la banda con sus surcos y laminillas, los hombros y el costado con las letras grabadas. Busca pequeñas **grietas** en el costado o entre los bloques de la banda: si las hay, la goma está envejecida. Revisa también la llanta de **refacción**: muchas veces es la más vieja del carro.`,
      ej: `**La refacción olvidada.** Al ponchar una llanta en carretera, Laura saca la refacción. Se ve casi nueva, pero el código DOT dice que se fabricó hace 13 años, y su costado tiene grietas finas. Aunque sirve para llegar despacio al siguiente pueblo, no es segura para seguir el viaje a velocidad de carretera. Una llanta vieja puede **desprender la banda** o reventar. Desde entonces, Laura revisa la refacción cada seis meses.`,
      prac: { s:"v", t:"Inspecciona tus llantas y la refacción", tiempo:"15 min", h:"Lámpara.", seg:"Carro estacionado; cuidado al sacar la refacción (pesa).", pasos:["Recorre cada llanta mirando la banda y el costado.", "Busca grietas, cortes, chichones (bultos), clavos o piedras incrustadas.", "Saca y revisa la llanta de refacción de la misma forma.", "Anota cualquier daño y si la refacción parece vieja."], obs:"Ninguna llanta tiene chichones, cortes profundos ni grietas notables.", alt:"Busca fotos de llantas con chichón, grietas y desgaste, y clasifícalas." },
      mitos: ["«Una llanta con mucho dibujo siempre es segura.» Si es vieja, la goma se endurece y puede fallar.", "«Un chichón en el costado se puede parchar.» Indica cuerdas rotas: hay que cambiar la llanta.", "«La refacción no envejece porque no se usa.» Envejece igual con el tiempo."],
      taller: `Cambia de inmediato una llanta con un **chichón** (bulto) en el costado, un corte que deja ver las cuerdas, o grietas profundas. Un chichón puede reventar en cualquier momento, sobre todo en carretera.`,
      res: ["La llanta es la única pieza que toca el piso: es una pieza de seguridad.", "Tiene banda, hombros, costado, talón, carcasa y cinturones.", "Casi todas las llantas de carro son radiales.", "El costado es la parte más delgada y no se repara.", "Las llantas envejecen: revísalas desde los 5 años y cámbialas a más tardar a los 10."],
      q: [
        { t:"om", p:"¿Qué parte de la llanta evacua el agua?", o:["Los surcos de la banda de rodadura", "El talón", "El costado", "El rin"], c:0, e:"Las laminillas además dan agarre en mojado." },
        { t:"om", p:"Un chichón en el costado de una llanta significa…", o:["Cuerdas rotas: hay que cambiar la llanta", "Que está bien inflada", "Que es nueva", "Que hay que inflarla más"], c:0, e:"Puede reventar.", critica:true },
        { t:"vf", p:"Una llanta puede ser peligrosa por vieja aunque tenga mucho dibujo.", c:true, e:"La goma se endurece y agrieta con los años." },
        { t:"om", p:"¿Qué tipo de construcción tienen casi todas las llantas de carro actuales?", o:["Radial", "Diagonal", "De cámara de bicicleta", "De madera"], c:0, e:"Por eso llevan una R en la medida." },
        { t:"om", p:"¿Qué mantiene el talón de la llanta firme en el rin?", o:["Un aro de alambre de acero", "Pegamento", "Tornillos", "Clavos"], c:0, e:"También ayuda a sellar el aire." }
      ]
    },
    {
      id: "13.2", e: true, t: "Leer el costado", min: 40,
      d: "205/55 R16 91V: ancho, perfil, construcción, rin, índice de carga y de velocidad; código DOT y fecha.",
      preg: "En el costado de tu llanta hay una línea como «205/55 R16 91V». Cada número tiene un significado concreto. ¿Puedes descifrarlo?",
      obj: ["Interpretar la medida de una llanta.", "Leer los índices de carga y de velocidad.", "Encontrar la fecha de fabricación en el código DOT."],
      txt: `{{dia:llanta-costado|Cómo leer la medida y la fecha en el costado de una llanta.}}

## La medida: 205/55 R16 91V
| Parte | Significado |
|---|---|
| **205** | **Ancho** de la llanta en **milímetros**, de costado a costado |
| **55** | **Perfil** o serie: la **altura del costado** como **porcentaje del ancho** (55 % de 205 mm = 113 mm) |
| **R** | Construcción **radial** |
| **16** | **Diámetro del rin** en **pulgadas** |
| **91** | **Índice de carga**: el peso máximo que soporta **cada** llanta |
| **V** | **Índice de velocidad**: la velocidad máxima para la que está certificada |

A veces hay una letra delante: **P** (pasajeros, medida estadounidense) o **LT** (camioneta ligera, para pickups de carga). En las pickups y 4x4 también se ven medidas en pulgadas, como **31x10.50R15**: 31 pulgadas de diámetro total, 10,5 de ancho y rin de 15.

## El diámetro total
> **Diámetro = rin × 25,4 + 2 × ancho × perfil / 100**

Para 205/55 R16: 16 × 25,4 = 406,4 mm; costado = 205 × 0,55 = 112,75 mm; total = 406,4 + 2 × 112,75 = **631,9 mm**. Calcúlalo con la [calculadora C5](#/calculadora/C5).

## El índice de carga
| Índice | kg por llanta |
|---|---|
| 82 | 475 |
| 86 | 530 |
| 88 | 560 |
| 91 | 615 |
| 94 | 670 |
| 98 | 750 |
| 104 | 900 |
| 110 | 1060 |
| 116 | 1250 |

Las llantas de reemplazo deben tener un índice **igual o mayor** al original. En las pickups es crítico: una llanta de carga insuficiente se calienta y puede reventar con peso. Las llantas **XL** o *reinforced* soportan más carga a mayor presión.

## El índice de velocidad
| Letra | km/h |
|---|---|
| Q | 160 |
| S | 180 |
| T | 190 |
| H | 210 |
| V | 240 |
| W | 270 |
| Y | 300 |

Indica la velocidad máxima sostenida a la carga indicada. Usa una letra **igual o mayor** a la original (las llantas de invierno pueden tener una menor, con una etiqueta en el tablero).

## La fecha: código DOT
Cerca del rin, en un costado, hay un código que empieza por **DOT** seguido de letras y números (fábrica, medida…). Los **últimos cuatro dígitos** son la fecha de fabricación: **semana y año**. **2423** = semana 24 del año 2023 (junio de 2023). Si el código tiene solo tres dígitos, la llanta es anterior al año 2000: cámbiala.

## Otras marcas
- **TWI** o un pequeño triángulo en el hombro: indica dónde están los **testigos de desgaste** (lección [13.5](#/leccion/13.5)).
- **M+S** (barro y nieve) y el **copo de nieve en una montaña**: aptitud para invierno (lección [13.4](#/leccion/13.4)).
- **Treadwear, Traction, Temperature** (calificación UTQG en algunas llantas): desgaste relativo, tracción en mojado (AA, A, B, C) y resistencia al calor (A, B, C).
- **MAX PRESS** o **MAX LOAD**: la presión y la carga **máximas**, no la presión recomendada.
- Flechas de **ROTATION** (sentido de giro) u **OUTSIDE** (lado exterior) en llantas direccionales o asimétricas.`,
      asi: `Lee ahora el costado de tus cuatro llantas y de la refacción: anota la medida completa, los índices de carga y velocidad y los cuatro últimos dígitos del DOT. Compara con la medida original que aparece en la etiqueta del poste de la puerta. ¿Son todas iguales? ¿Qué edad tiene cada una?`,
      ej: `**Leer una llanta de pickup.** «LT265/70R17 121/118S» y «DOT … 0821».
- **LT:** llanta de camioneta ligera, para carga.
- **265** mm de ancho; perfil **70** % (costado de 185,5 mm); **R** radial; rin de **17** pulgadas. Diámetro: 431,8 + 2 × 185,5 = **802,8 mm** (unas 31,6 pulgadas).
- **121/118:** índice de carga en uso **sencillo** (1450 kg) y en **doble** rodado (1320 kg).
- **S:** hasta 180 km/h.
- **0821:** fabricada en la semana 8 de 2021.`,
      prac: { s:"v", t:"Lee el costado de tus llantas", tiempo:"15 min", h:"Lámpara, libreta, la calculadora C5.", pasos:["Anota la medida, los índices y el código DOT de cada llanta.", "Calcula la edad de cada una con los últimos cuatro dígitos del DOT.", "Calcula el diámetro total con la [calculadora C5](#/calculadora/C5).", "Compara con la medida original de la etiqueta del poste de la puerta."], obs:"Sabes la medida exacta, la carga, la velocidad y la edad de cada llanta.", calc:"C5" },
      mitos: ["«El 55 de la medida es la altura en milímetros.» Es un porcentaje del ancho.", "«El índice de velocidad no importa si no corro.» También indica la resistencia al calor y la construcción.", "«MAX PRESS es la presión a la que hay que inflar.» Es la presión máxima de la llanta."],
      taller: `Al comprar llantas, pide que te muestren el **DOT** antes de montarlas: algunas tiendas venden llantas «nuevas» con años en bodega. Para una llanta de uso diario, lo razonable es que no tenga más de 1–2 años de fabricación al comprarla.`,
      res: ["205/55 R16: ancho en mm, perfil en %, radial y rin en pulgadas.", "Diámetro = rin × 25,4 + 2 × ancho × perfil / 100.", "El índice de carga y el de velocidad deben ser iguales o mayores a los originales.", "Los últimos cuatro dígitos del DOT son semana y año de fabricación.", "MAX PRESS es la presión máxima, no la recomendada."],
      q: [
        { t:"om", p:"En «195/65 R15», ¿qué significa 65?", o:["La altura del costado es el 65 % del ancho", "El ancho en mm", "La velocidad máxima", "La edad de la llanta"], c:0, e:"Es el perfil o serie." },
        { t:"om", p:"El código DOT termina en 3622. ¿Cuándo se fabricó la llanta?", o:["En la semana 36 de 2022", "En marzo de 2026", "En 1936", "En el día 36 del año"], c:0, e:"Semana y año." },
        { t:"num", p:"¿Cuál es el diámetro total en mm de una llanta 205/60 R16? (redondea a un decimal)", r:652.4, tol:0.002, u:"mm", e:"406,4 + 2 × 205 × 0,6 = 406,4 + 246 = 652,4 mm." },
        { t:"vf", p:"Una llanta de reemplazo debe tener un índice de carga igual o mayor al original.", c:true, e:"Con menos carga puede sobrecalentarse y reventar." },
        { t:"om", p:"¿Qué indica la letra de la velocidad «V»?", o:["Hasta 240 km/h", "Hasta 120 km/h", "Hasta 300 km/h", "Que es de verano"], c:0, e:"H = 210, V = 240, W = 270." }
      ]
    },
    {
      id: "13.3", e: true, t: "Presión correcta y TPMS", min: 35,
      d: "Dónde está la presión correcta, medir en frío, efectos de baja y alta presión, sensores TPMS.",
      preg: "Una llanta pierde naturalmente unos 1–2 psi al mes, aunque no tenga ninguna fuga. ¿Cuándo fue la última vez que mediste las tuyas?",
      obj: ["Encontrar la presión correcta para tu carro.", "Medir y ajustar la presión en frío.", "Explicar los efectos de una presión incorrecta y el TPMS."],
      txt: `## Dónde está la presión correcta
**No** en el costado de la llanta (ese número es el **máximo** que soporta). La presión correcta para **tu carro** la indica el fabricante en:
- La **etiqueta** del poste de la puerta del conductor (o en la tapa del tanque o la guantera).
- El **manual del propietario**.

A menudo hay dos valores: uno para **carga normal** y otro, mayor, para **carga completa** o viajes en carretera. Puede ser distinta adelante y atrás. Valores típicos en carros: **30–36 psi** (205–250 kPa); en pickups, más atrás con carga.

## Medir en frío
La presión aumenta con la temperatura (lección [2.6](#/leccion/2.6)): una llanta que acaba de rodar puede marcar 3–4 psi más. Por eso:
- Mide con las llantas **frías**: el carro parado al menos 3 horas o recorridos menos de 2–3 km.
- Si mides en caliente, **no desinfles**: la presión bajará al enfriarse.
- Usa un **manómetro** propio y confiable (los de las gasolineras a menudo están descalibrados).
- Mide **una vez al mes** y antes de un viaje largo, incluida la **refacción**.

Convierte unidades con la [calculadora C8](#/calculadora/C8): 32 psi = 220 kPa = 2,2 bar.

## Presión baja
- La llanta se **aplasta** más, se **calienta** y se gastan los **hombros**.
- Aumenta el **consumo** (más resistencia a la rodadura).
- La dirección se vuelve **pesada** e imprecisa y aumenta la distancia de frenado.
- Con poca presión y velocidad, puede **sobrecalentarse y reventar**. Es la causa más común de reventones en carretera.

## Presión alta
- La llanta se pone **dura**: menos superficie en el piso, **menos agarre** (sobre todo en mojado) y desgaste en el **centro** de la banda.
- Viaje más incómodo y más riesgo de daño en baches.

## El TPMS (sistema de monitoreo de presión)
Muchos carros lo tienen (obligatorio en algunos países). Hay dos tipos:
- **Directo:** un **sensor** dentro de cada llanta, montado en la válvula, mide la presión y la temperatura y la envía por radio. El tablero puede mostrar la presión de cada llanta. Su batería dura unos 5–10 años. Al cambiar llantas, hay que tener cuidado de no dañarlo.
- **Indirecto:** usa los **sensores del ABS**: una llanta baja tiene un diámetro menor y gira un poco más rápido. Necesita **reiniciarse** (con un botón o desde el menú) después de inflar las llantas o rotarlas.

El testigo del TPMS (una llanta en corte con un signo de exclamación) **fijo** indica una llanta baja; **parpadeando** al arrancar y luego fijo, suele indicar una falla del sistema. El TPMS avisa cuando la presión ya bajó un **20–25 %**: no sustituye la revisión mensual.

## Nitrógeno
Inflar con nitrógeno hace que la presión baje un poco más lento, pero la diferencia en la vida real es pequeña. Lo importante es **medir la presión con regularidad**, sea aire o nitrógeno; se pueden mezclar sin problema.`,
      asi: `Busca ahora la etiqueta de presiones en el poste de la puerta del conductor de tu carro y anota los valores para carga normal y completa, adelante y atrás. Si tu carro tiene TPMS directo, busca en la pantalla o el menú del tablero la presión de cada llanta.`,
      ej: `**Un mes sin medir, un viaje largo.** Las llantas de Pablo deberían ir a 32 psi; hace cuatro meses que no las mide y están a 25 psi. Sale a carretera cargado con su familia a 110 km/h. La llanta trasera derecha, la más baja, se calienta tanto que la banda se separa y revienta. Por suerte, Pablo sujeta firme el volante y se orilla con calma (lección [20.2](#/leccion/20.2)). Medir la presión cinco minutos antes del viaje lo habría evitado.`,
      prac: { s:"v", t:"Mide y ajusta la presión en frío", tiempo:"15 min", h:"Manómetro, compresor o aire de la gasolinera, la etiqueta de presiones.", seg:"Llantas frías; no infles por encima del máximo del costado.", pasos:["Con las llantas frías, quita el tapón de la válvula de una llanta.", "Coloca el manómetro firme sobre la válvula y lee la presión.", "Infla o desinfla hasta la presión de la etiqueta (desinfla presionando el centro de la válvula).", "Repite en las cuatro llantas y en la refacción, y vuelve a poner los tapones.", "Si tu carro tiene TPMS indirecto, reinícialo según el manual."], obs:"Las cuatro llantas y la refacción quedan a la presión de la etiqueta.", alt:"Calcula con la [calculadora C8](#/calculadora/C8) cuánto cambia la presión de 25 a 5 °C.", calc:"C8" },
      mitos: ["«La presión correcta está en la llanta.» Esa es la máxima; la correcta, en el poste de la puerta.", "«Si el TPMS no avisa, las llantas están bien.» Avisa tarde, con un 20–25 % menos.", "«Se puede saber la presión mirando la llanta.» Una llanta radial puede verse normal con 20 % menos de presión."],
      taller: `Si una llanta pierde presión de forma repetida (más de 2–3 psi por semana), tiene una **fuga**: un clavo, la válvula, el talón o un rin dañado. Llévala a revisar; un pinchazo en la banda se repara con un **parche por dentro** (no solo con un tapón externo). Las reparaciones en el costado no son seguras.`,
      res: ["La presión correcta está en el poste de la puerta o el manual.", "Mide en frío, una vez al mes y antes de los viajes, incluida la refacción.", "La presión baja calienta la llanta, aumenta el consumo y puede causar un reventón.", "La presión alta reduce el agarre y desgasta el centro.", "El TPMS avisa tarde: no sustituye la revisión mensual."],
      q: [
        { t:"om", p:"¿Dónde está la presión correcta para tu carro?", o:["En la etiqueta del poste de la puerta o en el manual", "En el costado de la llanta", "En la tapa del motor", "En el volante"], c:0, e:"El costado indica la máxima.", critica:true },
        { t:"om", p:"¿Cuándo se debe medir la presión?", o:["Con las llantas frías", "Justo después de un viaje largo", "Al mediodía después de manejar", "Nunca"], c:0, e:"En caliente marca de más." },
        { t:"vf", p:"Una presión baja aumenta el consumo de combustible y el riesgo de reventón.", c:true, e:"La llanta se deforma y se calienta." },
        { t:"om", p:"Una llanta con presión alta se desgasta más…", o:["En el centro de la banda", "En los hombros", "En el costado", "En el talón"], c:0, e:"Se abomba y apoya más el centro." },
        { t:"num", p:"Una llanta marca 26 psi y la etiqueta pide 32. ¿Cuántos psi le faltan?", r:6, tol:0.01, u:"psi", e:"32 − 26 = 6 psi." }
      ]
    },
    {
      id: "13.4", t: "Tipos de llanta", min: 35,
      d: "De verano, de invierno, todo clima, AT y MT para pickups, run-flat, de bajo consumo.",
      preg: "Una llanta de invierno en verano y una de lodo en carretera tienen algo en común: no son la mejor opción. ¿Por qué?",
      obj: ["Distinguir los tipos de llantas por su uso.", "Elegir la llanta adecuada para tu clima y tu uso.", "Conocer las llantas especiales (run-flat, bajo consumo)."],
      txt: `No existe una llanta perfecta para todo: cada tipo hace un compromiso entre **agarre**, **duración**, **ruido**, **confort**, **consumo** y **capacidad en terreno**.

## Por clima
| Tipo | Goma y dibujo | Ideal para | Inconvenientes |
|---|---|---|---|
| **De verano** | Goma que agarra con calor, dibujo con pocos cortes | Climas cálidos, máximo agarre en seco y mojado | Por debajo de unos **7 °C** la goma se endurece y agarra mucho menos |
| **Todo clima (*all season*)** | Compromiso | La mayoría de los climas templados | No es la mejor ni en mucho calor ni en nieve |
| **Todo clima con símbolo de nieve** | Compromiso con laminillas | Inviernos suaves con nieve ocasional | Se gasta algo más en verano |
| **De invierno** | Goma blanda que sigue flexible con frío, muchas **laminillas** y surcos profundos | Frío, nieve, hielo | En calor se gasta muy rápido y frena peor |

**Símbolos:** **M+S** (barro y nieve) lo pone el fabricante, sin prueba obligatoria. El **copo de nieve dentro de una montaña de tres picos** (3PMSF) indica que pasó una prueba de tracción en nieve: es la verdadera llanta para invierno.

## Por terreno (pickups y SUV)
- **H/T (carretera):** silenciosas, cómodas y duraderas en asfalto. Para pickups que casi no salen del pavimento.
- **A/T (todo terreno):** bloques más grandes y separados: buena tracción en terracería, grava y lodo ligero, con un comportamiento aceptable en carretera. El compromiso más popular.
- **M/T (lodo):** bloques enormes muy separados y costados reforzados: excelentes en lodo y piedras, pero **ruidosas**, gastan más combustible, frenan peor en asfalto mojado y se desgastan rápido en carretera.

## Llantas especiales
- **Run-flat (antiponchaduras):** con costados **reforzados** que sostienen el carro sin aire unos **80 km a un máximo de 80 km/h**. Necesitan TPMS (no notarías la ponchadura). Son más duras e incómodas y caras; algunas no se pueden reparar.
- **De bajo consumo (baja resistencia a la rodadura):** compuestos y construcciones que reducen la energía perdida al rodar; comunes en híbridos y eléctricos.
- **Para eléctricos:** soportan más peso y par instantáneo, con menos ruido.
- **De alto desempeño (UHP):** máximo agarre, perfiles bajos; duran menos.
- **Llanta de refacción temporal («galleta»):** angosta y ligera, solo para llegar al taller: **máximo 80 km/h** y distancias cortas, con la presión indicada en ella (a menudo **60 psi**).

## Reglas al elegir
1. Respeta la **medida**, el **índice de carga** y el de **velocidad** del fabricante.
2. Monta **cuatro llantas iguales** (o al menos iguales en cada eje). En carros **AWD**, las cuatro deben tener **el mismo diámetro y desgaste parecido**: diferencias pueden dañar la transmisión.
3. Si cambias solo dos, pon las **nuevas atrás** (en casi todos los carros): así la parte trasera, que es la más difícil de controlar si derrapa, tiene más agarre en mojado.`,
      asi: `Mira el costado de tus llantas: busca **M+S**, el **símbolo de la montaña con copo de nieve**, o las palabras A/T, M/T, H/T o *run-flat* (a veces «RFT», «ROF», «ZP» o un símbolo especial). Si tienes una pickup, piensa qué porcentaje de tu manejo es asfalto y qué porcentaje terracería.`,
      ej: `**Elegir llantas para una pickup.** Mario usa su pickup el 85 % del tiempo en carretera y el 15 % en caminos de terracería hacia su rancho. Le gustan las M/T por su aspecto, pero en su caso le darían más ruido, más consumo, peor frenado en lluvia y menos duración, sin ventaja real. Una **A/T** es la mejor opción: buen agarre en terracería y un comportamiento correcto en carretera. Si su camino fuera de lodo profundo varios meses al año, las M/T sí tendrían sentido.`,
      prac: { s:"v", t:"Elige la llanta adecuada para tu uso", tiempo:"15 min", h:"Datos de tu carro y tu uso.", pasos:["Escribe cómo es tu clima (temperaturas mínimas en invierno) y qué tipo de caminos recorres.", "Identifica el tipo de llanta que llevas ahora.", "Decide qué tipo te conviene y qué medida, carga y velocidad debe tener.", "Revisa si tu carro es AWD (requiere cuatro llantas iguales)."], obs:"Tienes una lista clara para tu próxima compra de llantas.", alt:"Hazlo para una pickup de trabajo y para un carro de ciudad." },
      mitos: ["«Las llantas de lodo son mejores en todo.» En asfalto son ruidosas, gastan más y frenan peor en mojado.", "«M+S significa que es una llanta de invierno.» Solo el símbolo de la montaña con copo de nieve lo garantiza.", "«Las nuevas van adelante porque ahí está la tracción.» En casi todos los carros conviene ponerlas atrás para evitar derrapes."],
      taller: `Pide consejo en una tienda de llantas seria, con tu uso real, y exige la medida, la carga y la velocidad correctas. En carros AWD, consulta el manual sobre las diferencias máximas de desgaste permitidas entre llantas.`,
      res: ["Las llantas de verano pierden agarre por debajo de unos 7 °C; las de invierno se gastan rápido con calor.", "Para pickups: H/T carretera, A/T compromiso, M/T lodo.", "Las run-flat permiten unos 80 km sin aire y necesitan TPMS.", "La galleta es temporal: máximo 80 km/h.", "Monta llantas iguales por eje; en AWD, las cuatro iguales."],
      q: [
        { t:"om", p:"¿Qué símbolo indica una verdadera llanta de invierno certificada?", o:["El copo de nieve dentro de una montaña de tres picos", "M+S", "La letra V", "Una flecha"], c:0, e:"Indica que pasó una prueba de tracción en nieve." },
        { t:"om", p:"¿Qué llanta conviene a una pickup que va 85 % por carretera y 15 % por terracería?", o:["A/T", "M/T", "De invierno", "Galleta"], c:0, e:"Es el mejor compromiso." },
        { t:"vf", p:"Una llanta run-flat permite recorrer una distancia limitada sin aire.", c:true, e:"Unos 80 km a 80 km/h como máximo." },
        { t:"om", p:"Si cambias solo dos llantas, ¿dónde conviene poner las nuevas en la mayoría de los carros?", o:["Atrás", "Adelante siempre", "Una adelante y otra atrás", "Da igual"], c:0, e:"Así se evita que la parte trasera derrape en mojado." },
        { t:"om", p:"¿A qué velocidad máxima se usa normalmente una refacción temporal (galleta)?", o:["80 km/h", "180 km/h", "Sin límite", "20 km/h"], c:0, e:"Solo para llegar al taller." }
      ]
    },
    {
      id: "13.5", e: true, t: "Desgaste y qué significa", min: 35,
      d: "Centro, orillas, un lado, en escalón; testigo de desgaste y profundidad mínima legal; prueba de la moneda.",
      preg: "Tus llantas son como un diario: el patrón de desgaste cuenta cómo está la presión, la alineación y la suspensión. ¿Sabes leerlo?",
      obj: ["Medir la profundidad de la banda de rodadura.", "Interpretar los patrones de desgaste.", "Saber cuándo cambiar una llanta."],
      txt: `## La profundidad de la banda
Una llanta nueva de carro tiene unos **7–9 mm** de profundidad en los surcos (las A/T y M/T, más). A medida que se gasta, evacua **menos agua**, y en mojado el agarre cae mucho. El riesgo de **aquaplaning** (la llanta «flota» sobre el agua, lección [20.9](#/leccion/20.9)) aumenta muchísimo por debajo de unos **3 mm**.

- **Mínimo legal** en muchos países: **1,6 mm** (en otros, 1,6 a 2 mm; consulta la normativa de tu país).
- **Recomendado** para cambiarlas: **3 mm** en llantas de verano y todo clima, **4 mm** en llantas de invierno.

### Cómo medir
- **Testigos de desgaste (TWI):** pequeñas barras de goma dentro de los surcos principales, a 1,6 mm de altura. Su ubicación está marcada con **TWI** o un **triángulo** en el hombro. Si la banda está al nivel del testigo, la llanta llegó al límite legal.
- **Medidor de profundidad:** barato y preciso.
- **Prueba de la moneda:** mete en el surco una moneda cuyo borde (o un detalle del diseño) sepas que está a unos 3 mm del canto; si ves todo ese borde, la llanta está por debajo de 3 mm. (Mide primero tu moneda con una regla).

Mide en **varios puntos**: adentro, al centro y afuera de la banda, y en varios lugares de la circunferencia.

## Patrones de desgaste
| Patrón | Causa probable |
|---|---|
| **Centro** gastado, orillas bien | **Presión alta** |
| **Ambos hombros** gastados, centro bien | **Presión baja** (o mucha carga) |
| **Un solo hombro** (interior o exterior) | **Camber** incorrecto (alineación, resortes vencidos, bujes, rebaje) |
| **En escalón o «dientes de sierra»** (los bloques gastados en rampa, se siente al pasar la mano en un sentido) | **Convergencia** incorrecta |
| **Copas o valles** (manchas gastadas alternadas) | **Amortiguadores** gastados, llanta desbalanceada, rótulas |
| **Mancha plana** en un punto | **Frenazo** con ruedas bloqueadas (sin ABS) |
| **Desgaste rápido y parejo en las delanteras** | Normal en tracción delantera: por eso se **rotan** (lección [13.6](#/leccion/13.6)) |

Compruébalo en la simulación [S15](#/simulacion/S15).

## Otras razones para cambiar una llanta
- **Chichón** o bulto en el costado.
- Cortes que dejan ver las cuerdas.
- **Grietas** profundas por edad.
- Más de **10 años** de fabricación.
- Separación de la banda (ondulaciones), vibraciones que no se corrigen con balanceo.
- Una ponchadura en el **costado** o en el hombro, o un agujero mayor de unos 6 mm.`,
      asi: `Mide la profundidad de tus cuatro llantas en tres puntos de la banda (adentro, centro y afuera). Pasa la mano por la banda de las delanteras en un sentido y en el otro: si en un sentido se siente lisa y en el otro como una sierra, hay desgaste en escalón por convergencia. Anota los resultados en [Mi garaje](#/garaje).`,
      ej: `**Leer el desgaste.** Las llantas delanteras de Emilio tienen 6 mm en el centro y afuera, pero solo 2 mm en el hombro **interior**. Es desgaste por **camber negativo** o **convergencia**: la llanta trabaja inclinada. Su carro tiene los resortes vencidos (está bajo) y nunca lo han alineado. Cambiar solo las llantas no resolvería nada: las nuevas se gastarían igual. Primero revisa la suspensión, luego alinea, y después cambia las llantas.`,
      prac: { s:"v", t:"Mide la profundidad y lee el desgaste", tiempo:"15 min", h:"Medidor de profundidad o una moneda medida con regla, lámpara.", pasos:["Busca la marca TWI o el triángulo en el hombro y localiza el testigo en el surco.", "Mide la profundidad en el hombro interior, el centro y el hombro exterior de cada llanta.", "Compara las medidas para identificar el patrón de desgaste.", "Anota los resultados y decide si alguna llanta necesita cambio o si hay que revisar la alineación o la presión."], obs:"Todas las llantas tienen más de 3 mm y un desgaste parejo.", alt:"Ajusta los ángulos en la simulación [S15](#/simulacion/S15) y observa cada patrón.", sim:"S15" },
      mitos: ["«Mientras tenga dibujo, sirve.» Por debajo de 3 mm el agarre en mojado cae muchísimo.", "«El desgaste de un solo lado es normal.» Indica un problema de alineación o suspensión.", "«Cambiar las llantas corrige el desgaste irregular.» Si no se corrige la causa, las nuevas se gastarán igual."],
      taller: `Lleva el carro a revisar si encuentras desgaste en un hombro, en escalón o en copas: puede ser la alineación, los amortiguadores o la suspensión. Cambia las llantas que estén por debajo de 3 mm, especialmente antes de la temporada de lluvias.`,
      res: ["Mínimo legal habitual: 1,6 mm; recomendado para cambiar: 3 mm.", "Los testigos TWI marcan el límite de 1,6 mm.", "Centro gastado = presión alta; hombros = presión baja.", "Un hombro = camber; escalón = convergencia; copas = amortiguadores.", "Corrige la causa antes de montar llantas nuevas."],
      q: [
        { t:"om", p:"Una llanta gastada en ambos hombros y bien en el centro indica…", o:["Presión baja", "Presión alta", "Llanta nueva", "Frenos gastados"], c:0, e:"La llanta se aplasta y apoya en los hombros." },
        { t:"om", p:"¿Qué profundidad mínima se recomienda para cambiar las llantas de verano?", o:["3 mm", "0,5 mm", "8 mm", "Ninguna"], c:0, e:"El mínimo legal suele ser 1,6 mm." },
        { t:"vf", p:"Las manchas gastadas alternadas (copas) pueden indicar amortiguadores gastados.", c:true, e:"La rueda rebota y golpea el piso." },
        { t:"om", p:"Desgaste solo en el hombro interior indica…", o:["Un problema de camber o alineación", "Presión alta", "Llantas nuevas", "Nada"], c:0, e:"La llanta trabaja inclinada." },
        { t:"om", p:"¿Qué indica la marca TWI en el hombro de la llanta?", o:["La ubicación de los testigos de desgaste", "La presión máxima", "La edad", "El índice de velocidad"], c:0, e:"Los testigos están a 1,6 mm." }
      ]
    },
    {
      id: "13.6", t: "Rotación y balanceo", min: 30,
      d: "Patrones de rotación; balanceo con pesas; vibración en el volante a cierta velocidad.",
      preg: "¿Por qué tu carro vibra a 100 km/h pero no a 60 ni a 130?",
      obj: ["Explicar por qué se rotan las llantas.", "Conocer los patrones de rotación.", "Explicar qué es el balanceo y cuándo hacerlo."],
      txt: `## La rotación
Las llantas no se gastan igual en las cuatro posiciones: en un carro de **tracción delantera**, las delanteras se gastan mucho más (empujan, giran y hacen la mayor parte del frenado). **Rotar** las llantas (cambiarlas de posición) cada **8 000–10 000 km** hace que se gasten parejo y que las cuatro duren más y se cambien juntas.

### Patrones
- **Tracción delantera:** las delanteras pasan **atrás en el mismo lado**; las traseras pasan **adelante cruzadas** (la trasera izquierda a la delantera derecha, y al revés).
- **Tracción trasera y 4x4:** las traseras pasan **adelante en el mismo lado**; las delanteras pasan **atrás cruzadas**.
- **Llantas direccionales** (con flecha de rotación): solo **adelante–atrás del mismo lado**, para no invertir el sentido de giro.
- **Medidas distintas adelante y atrás** (algunos deportivos): no se rotan entre ejes.
- **Con refacción de tamaño completo:** se puede incluir en la rotación (en patrón de 5 llantas) para que también se use y no envejezca sin uso.

Si tu carro tiene **TPMS directo**, después de rotar puede ser necesario que el sistema «aprenda» la nueva posición de cada sensor (según el modelo).

## El balanceo
Una llanta montada en su rin nunca tiene el peso **perfectamente repartido**: hay zonas un poco más pesadas. Al girar a velocidad, esa diferencia (unas decenas de gramos) produce una fuerza que hace **vibrar** la rueda. A 100 km/h una rueda gira unas 14 veces por segundo, y un desbalance de 30 g puede generar una fuerza de varios kilos.

El **balanceo** se hace en una máquina que gira la rueda, mide dónde está el desbalance y le indica al técnico dónde poner **contrapesos** (pequeñas pesas de plomo, zinc o acero, adheridas o con un clip en el borde del rin).

### Síntomas de desbalance
- **Vibración en el volante** (si es una rueda delantera) o en el asiento y el piso (trasera).
- Aparece en un **rango de velocidad** concreto (a menudo entre 80 y 110 km/h), donde la vibración entra en resonancia con la suspensión, y disminuye por encima o por debajo.
- Desgaste en copas a largo plazo.

### Cuándo balancear
- Siempre que se **monta una llanta** nueva o se desmonta del rin (reparación).
- Si notas vibración a cierta velocidad.
- Si se cae un contrapeso (se ve una marca limpia en el rin).
- Algunos talleres lo recomiendan con cada rotación.

## Otras causas de vibración
Si después del balanceo sigue vibrando: rin **doblado** o llanta deformada (con separación de cinturones), tuercas mal apretadas, discos de freno irregulares (vibra al frenar), flechas o crucetas, soportes del motor.`,
      asi: `Mira los bordes de tus rines: verás pequeños **contrapesos** pegados por dentro o con un clip en el borde. Si ves una marca limpia con restos de adhesivo donde falta uno, puede ser la causa de una vibración. Revisa en tu bitácora cuándo fue la última rotación.`,
      ej: `**Una vibración en un rango.** Desde que pasó por un bache fuerte, el carro de Pilar vibra en el volante entre 95 y 110 km/h; a 80 y a 120 casi no. En el taller ponen la rueda delantera derecha en la balanceadora: le faltan 40 g (se cayó un contrapeso) y el rin está ligeramente doblado. Enderezan el rin, balancean y la vibración desaparece. Como el golpe pudo afectar la alineación, también la revisan.`,
      prac: { s:"v", t:"Planea la rotación de tus llantas", tiempo:"10 min", h:"Manual (sección de llantas), [Mi garaje](#/garaje).", pasos:["Identifica si tu carro es de tracción delantera, trasera o 4x4.", "Dibuja el patrón de rotación que le corresponde.", "Revisa si tus llantas son direccionales (flecha ROTATION en el costado).", "Anota en [Mi garaje](#/garaje) la próxima rotación según tu kilometraje."], obs:"Tienes el patrón de rotación correcto y la fecha del próximo servicio.", alt:"Dibuja los patrones para tracción delantera y para una pickup 4x4." },
      mitos: ["«Rotar las llantas no sirve de nada.» Hace que se gasten parejo y duren más.", "«Si vibra, es la alineación.» La alineación no causa vibraciones; casi siempre es el balanceo o un rin.", "«El balanceo se hace una sola vez cuando las llantas son nuevas.» Se repite si se cae un contrapeso, tras reparaciones o si aparece vibración."],
      taller: `La rotación con el carro sobre torres es una tarea 🟡 que puedes hacer con cuidado (y apretando las tuercas en cruz con torquímetro, lección [17.4](#/leccion/17.4)). El balanceo necesita una máquina: es trabajo de taller.`,
      res: ["Rotar cada 8 000–10 000 km hace que las llantas se gasten parejo.", "El patrón depende de la tracción y de si las llantas son direccionales.", "El balanceo corrige el reparto desigual de peso con contrapesos.", "El desbalance vibra en un rango de velocidad concreto.", "La alineación no causa vibraciones; el balanceo o un rin doblado, sí."],
      q: [
        { t:"om", p:"¿Por qué se rotan las llantas?", o:["Para que se gasten parejo y duren más", "Para inflarlas", "Para alinearlas", "Para cambiar de color"], c:0, e:"Las de cada posición se gastan distinto." },
        { t:"om", p:"Llantas direccionales: ¿cómo se rotan?", o:["Solo adelante–atrás del mismo lado", "Cruzadas", "No se rotan nunca", "De cualquier forma"], c:0, e:"Así no se invierte su sentido de giro." },
        { t:"vf", p:"Una vibración en el volante entre 90 y 110 km/h suele deberse al balanceo de las llantas.", c:true, e:"Es el síntoma típico de desbalance." },
        { t:"om", p:"¿Qué se pone en el rin para balancear una llanta?", o:["Pequeños contrapesos", "Más aire", "Grasa", "Tornillos extra"], c:0, e:"La máquina indica dónde y cuánto." },
        { t:"om", p:"Después de balancear, la vibración sigue. ¿Qué podría ser?", o:["Un rin doblado o una llanta deformada", "Aceite nuevo", "Batería nueva", "El radio"], c:0, e:"También tuercas flojas o piezas de la suspensión." }
      ]
    },
    {
      id: "13.7", e: true, t: "Alineación", min: 45,
      d: "Convergencia y divergencia, camber y caster con diagramas; cuándo alinear.",
      preg: "¿Sabías que tus ruedas delanteras no apuntan exactamente hacia adelante ni están perfectamente verticales, y que eso es a propósito?",
      obj: ["Definir convergencia, camber y caster.", "Relacionar cada ángulo con el comportamiento y el desgaste.", "Saber cuándo hacer una alineación."],
      txt: `La **alineación** es el ajuste de los **ángulos** de las ruedas respecto a la carrocería y al piso. Son ángulos pequeños (décimas de grado o milímetros), pero tienen un efecto enorme en el desgaste de las llantas, la estabilidad y el consumo. Se hace en una máquina de alineación con sensores o cámaras.

## 1. Convergencia y divergencia (*toe*)
Es si las ruedas apuntan un poco **hacia adentro** o **hacia afuera** vistas desde arriba, como los pies de una persona.
- **Convergencia (*toe-in*):** las ruedas apuntan ligeramente hacia adentro por delante. Da estabilidad en línea recta.
- **Divergencia (*toe-out*):** apuntan hacia afuera. Da una respuesta más rápida al girar, pero el carro se vuelve «nervioso».
- Se mide en milímetros (diferencia entre adelante y atrás de las llantas) o en grados.
- **Es el ángulo que más desgasta las llantas** cuando está mal: desgaste en **escalón** o en un hombro, y además aumenta el consumo (las llantas «se arrastran»). Es el que más se desajusta con golpes en baches o topes, y se ajusta girando los **terminales** de dirección.

## 2. Camber (caída)
Es la **inclinación** de la rueda vista desde el frente.
- **Negativo:** la parte de arriba se inclina **hacia adentro** (hacia el carro). Un poco de camber negativo mejora el agarre en curvas, porque al inclinarse la carrocería la llanta exterior queda más plana.
- **Positivo:** la parte de arriba se inclina hacia afuera.
- Un camber excesivo gasta **un hombro** de la llanta (el interior si es negativo, el exterior si es positivo).
- Muchos carros con McPherson **no tienen ajuste** de camber de fábrica: si está mal, suele haber una pieza doblada o gastada (brazo, strut, rótula, base) o el carro está muy rebajado o levantado.

## 3. Caster (avance)
Es la inclinación del **eje de giro** de la rueda visto de lado, como la horquilla de una bicicleta, que está inclinada hacia atrás.
- Un caster **positivo** hace que el volante **regrese solo al centro** después de una curva y da **estabilidad** a alta velocidad. Casi todos los carros lo tienen.
- Poco caster: el volante no regresa, el carro «vaga».
- Caster **distinto** entre los dos lados: el carro **se va hacia el lado** con menos caster.
- Afecta poco al desgaste de las llantas.

## Otros ángulos
- **Ángulo de empuje:** la dirección hacia la que «empuja» el eje trasero. Si no está alineado con el centro del carro, el carro va «de lado» (como un cangrejo) y el volante queda torcido. Por eso se recomienda la **alineación de las cuatro ruedas**.
- **Inclinación del eje del pivote (KPI)** y otros: los revisa la máquina para detectar piezas dobladas.

## Cuándo alinear
- Si el carro **se va hacia un lado** en recta (habiendo descartado presión de llantas y frenos).
- Si el **volante no queda derecho** al ir en línea recta.
- Si hay **desgaste irregular** de las llantas.
- Después de un **golpe fuerte** (bache, banqueta, tope a velocidad).
- Después de cambiar piezas de la **suspensión o la dirección**.
- Al montar llantas **nuevas**.
- Como prevención, cada 15 000–20 000 km o una vez al año.

Experimenta con los tres ángulos en la simulación [S15](#/simulacion/S15).`,
      asi: `En una recta plana y sin tráfico, maneja a velocidad constante y afloja un poco la presión de las manos sobre el volante (sin soltarlo): el carro debe seguir derecho y el volante debe estar centrado (el logotipo horizontal). Si se va hacia un lado o el volante queda girado, puede necesitar alineación. Recuerda que las calles tienen un ligero bombeo hacia los lados que también influye.`,
      ej: `**Un tope tomado rápido.** Después de pasar un tope a 40 km/h, el volante del carro de Teresa quedó girado unos 10° a la izquierda para ir derecho. En la máquina de alineación, la convergencia delantera izquierda estaba en +4 mm (antes, +1 mm): el golpe había desplazado un terminal de dirección. Se ajusta la convergencia y el volante queda centrado. Si hubiera seguido así, en pocos miles de kilómetros las llantas delanteras se habrían gastado en escalón.`,
      prac: { s:"v", t:"Prueba de manejo en recta y simulación de alineación", tiempo:"20 min", h:"La simulación S15, una recta plana y segura.", seg:"Haz la prueba sin tráfico; no sueltes por completo el volante.", pasos:["En una recta plana, observa si el volante está centrado y si el carro se va hacia un lado.", "Revisa que las presiones de las llantas sean correctas (lección 13.3) y repite.", "En la simulación [S15](#/simulacion/S15), cambia la convergencia, el camber y el caster y observa el desgaste y los avisos.", "Anota en [Mi garaje](#/garaje) cuándo fue tu última alineación."], obs:"El carro va derecho con el volante centrado, o sabes que necesita alineación.", sim:"S15" },
      mitos: ["«La alineación corrige las vibraciones.» Las vibraciones son de balanceo o piezas; la alineación corrige la dirección y el desgaste.", "«Con alinear las ruedas delanteras basta.» El eje trasero también influye: conviene la alineación de las cuatro ruedas.", "«Si el carro va derecho, está bien alineado.» Puede ir derecho con la convergencia mal y gastar las llantas."],
      taller: `Pide la **hoja impresa** de la alineación con los valores «antes» y «después» y los rangos del fabricante. Si el camber o el caster están fuera de rango y no se pueden ajustar, hay una pieza doblada o gastada que hay que cambiar.`,
      res: ["Convergencia: si las ruedas apuntan hacia adentro o hacia afuera; la que más desgasta las llantas.", "Camber: la inclinación vista de frente; mal ajustado gasta un hombro.", "Caster: la inclinación del eje de giro; hace que el volante regrese solo.", "Alinea tras golpes, cambios de piezas, llantas nuevas o si el carro se va de lado.", "Conviene la alineación de las cuatro ruedas."],
      q: [
        { t:"om", p:"¿Qué ángulo de alineación desgasta más las llantas cuando está mal?", o:["La convergencia", "El caster", "El ángulo del volante", "La altura del carro"], c:0, e:"Hace que las llantas se arrastren." },
        { t:"om", p:"¿Qué hace un caster positivo?", o:["Que el volante regrese solo al centro y el carro sea estable", "Que el carro gaste menos", "Que las llantas se inflen", "Que el carro frene mejor"], c:0, e:"Como la horquilla de una bicicleta." },
        { t:"vf", p:"El camber negativo excesivo desgasta el hombro interior de la llanta.", c:true, e:"La parte de arriba se inclina hacia el carro." },
        { t:"om", p:"Después de pasar un tope fuerte, el volante quedó torcido. ¿Qué necesitas?", o:["Una alineación", "Un balanceo", "Cambiar el aceite", "Inflar las llantas al máximo"], c:0, e:"El golpe pudo mover la convergencia." },
        { t:"om", p:"¿Qué es la divergencia?", o:["Cuando las ruedas apuntan ligeramente hacia afuera por delante", "Cuando apuntan hacia adentro", "La inclinación vista de frente", "La altura de la suspensión"], c:0, e:"Da respuesta rápida pero menos estabilidad." }
      ]
    },
    {
      id: "13.8", t: "Rines", min: 35,
      d: "Diámetro, ancho, offset (ET), barrenación (PCD), centro; acero contra aluminio; tuercas de seguridad.",
      preg: "Te ofrecen unos rines usados «que son del mismo tamaño». ¿Qué otras medidas tienen que coincidir para que sirvan en tu carro?",
      obj: ["Interpretar las medidas de un rin.", "Comparar rines de acero y de aluminio.", "Saber qué revisar antes de comprar rines."],
      txt: `El **rin** (en España, *llanta*; en otros países, *aro*) es la pieza metálica sobre la que se monta la llanta y que se atornilla al cubo de la rueda.

## Las medidas de un rin
Un rin se describe así, por ejemplo: **7J × 17 ET45 5×114,3 CB 60,1**.

| Medida | Ejemplo | Significado |
|---|---|---|
| **Ancho** | 7 | Ancho entre los bordes donde se asienta la llanta, en **pulgadas**. Determina qué anchos de llanta caben |
| **Perfil del borde** | J | Forma del borde (J es lo normal en carros) |
| **Diámetro** | 17 | Diámetro en **pulgadas**; debe coincidir con la llanta |
| **Offset (ET)** | 45 | Distancia en **mm** entre el centro del rin y la cara que se apoya en el cubo. **Positivo**: la cara de apoyo está hacia afuera (el rin queda «metido»); **negativo**: el rin sobresale |
| **Barrenación (PCD)** | 5 × 114,3 | **Número de birlos** y **diámetro del círculo** que forman, en mm |
| **Centro (CB)** | 60,1 | Diámetro del orificio central que se centra en el cubo |

### Por qué importan
- **Barrenación:** si no coincide, el rin **no se puede montar** (o, con adaptadores mal hechos, se monta descentrado y peligroso). 5×114,3 y 5×112, por ejemplo, se parecen pero **no son iguales**.
- **Offset:** cambia dónde queda la rueda. Un offset muy distinto al original puede hacer que la llanta **roce** la salpicadera o la suspensión, que cambie el comportamiento de la dirección (radio de pivote), y que los **baleros** de la rueda trabajen con más esfuerzo.
- **Centro:** si el orificio es mayor que el cubo, hacen falta **anillos centradores**; si no, el rin puede quedar descentrado y vibrar.
- **Carga:** cada rin tiene una carga máxima; en pickups y SUV importa mucho.

## Acero frente a aluminio
| | Acero | Aluminio (aleación) |
|---|---|---|
| Precio | **Barato** | Más caro |
| Peso | Más pesado | **Más ligero** (menos masa no suspendida) |
| Resistencia a golpes | Se **dobla** (se puede enderezar) | Puede **rajarse** con un golpe fuerte |
| Disipación del calor de los frenos | Menor | **Mejor** |
| Estética | Sencilla (a menudo con tapón) | **Variada** |
| Corrosión | Se oxida si se raya | Puede corroerse con sal; en climas con sal se protegen |

## Tuercas y birlos
- Las tuercas (o tornillos en algunos carros europeos) tienen un **asiento** (cónico, esférico o plano) que debe coincidir con el del rin. Usar el asiento equivocado hace que se **aflojen**.
- **Tuercas de seguridad:** una por rueda con una forma especial que solo se abre con su **llave** (guárdala en el carro: sin ella no podrás cambiar una llanta ponchada).
- Aprieta siempre **en cruz** y con **torquímetro** al par del manual (lección [17.4](#/leccion/17.4)). Revisa el apriete a los 50–100 km después de montar rines.`,
      asi: `Mira el interior del rin de tu refacción (o del rin cuando cambies una llanta): muchos traen grabadas sus medidas, como «7Jx17 ET45». Cuenta los birlos de tu rueda (4, 5, 6 u 8). Busca en la guantera o la cajuela la **llave de la tuerca de seguridad**, si la tienes.`,
      ej: `**Rines de oferta.** Andrés encuentra unos rines de 17 pulgadas baratos. Son de 5 birlos, como los suyos, pero su carro es 5×114,3 y los rines son 5×112: «casi igual», le dicen. Si los forzara, los birlos no centrarían bien, el rin quedaría descentrado y las tuercas podrían aflojarse. Además, su offset es ET35 contra el ET45 original: la rueda quedaría 10 mm más afuera y podría rozar la salpicadera al girar. No los compra.`,
      prac: { s:"v", t:"Identifica las medidas de tus rines", tiempo:"15 min", h:"Lámpara, manual o ficha técnica.", pasos:["Busca en el manual o en el interior del rin las medidas: diámetro, ancho, offset, barrenación y centro.", "Cuenta los birlos de cada rueda.", "Identifica si tus rines son de acero o de aluminio.", "Busca la llave de la tuerca de seguridad (si tienes) y guárdala con la herramienta de la refacción."], obs:"Sabes las medidas de tus rines y tienes la llave de seguridad localizada.", alt:"Busca la ficha técnica de rines de un carro común." },
      mitos: ["«Si el rin tiene el mismo diámetro, sirve.» También deben coincidir barrenación, offset, centro y carga.", "«Los rines de aluminio son irrompibles.» Pueden rajarse con un golpe fuerte.", "«Las tuercas de cualquier rin sirven.» El asiento debe coincidir con el del rin."],
      taller: `Un rin de aluminio **rajado** debe cambiarse: no lo uses aunque no pierda aire. Si cambias de rines, pide al taller que verifique el **roce** girando la dirección a tope y que aprieten con torquímetro.`,
      res: ["Un rin se describe por ancho, diámetro, offset, barrenación y centro.", "La barrenación debe coincidir exactamente.", "El offset cambia dónde queda la rueda y puede causar roces.", "El acero se dobla y es barato; el aluminio es ligero pero puede rajarse.", "Guarda la llave de la tuerca de seguridad con la herramienta."],
      q: [
        { t:"om", p:"¿Qué significa «5 × 114,3» en un rin?", o:["5 birlos en un círculo de 114,3 mm de diámetro", "5 pulgadas de ancho", "Offset de 114,3 mm", "Rin de 14 pulgadas"], c:0, e:"Es la barrenación (PCD)." },
        { t:"om", p:"¿Qué es el offset (ET)?", o:["La distancia entre el centro del rin y la cara de apoyo en el cubo", "El peso del rin", "El ancho de la llanta", "El número de birlos"], c:0, e:"Cambia qué tan adentro o afuera queda la rueda." },
        { t:"vf", p:"Un rin de aluminio rajado puede seguir usándose si no pierde aire.", c:false, e:"Puede romperse: hay que cambiarlo." },
        { t:"om", p:"¿Qué ventaja tienen los rines de aluminio?", o:["Son más ligeros y disipan mejor el calor de los frenos", "Son los más baratos", "No se pueden dañar", "No necesitan tuercas"], c:0, e:"Reducen la masa no suspendida." },
        { t:"om", p:"Si el centro del rin es mayor que el cubo, ¿qué se usa?", o:["Anillos centradores", "Más tuercas", "Pegamento", "Arandelas de goma"], c:0, e:"Evitan que el rin quede descentrado." }
      ]
    },
    {
      id: "13.9", t: "Cambiar de medida", min: 30,
      d: "Diámetro total, error del velocímetro, roce con la salpicadera, consumo.",
      preg: "Quieres poner llantas más grandes a tu pickup. ¿Qué cambia además del aspecto?",
      obj: ["Calcular el efecto de cambiar de medida de llanta.", "Conocer los límites recomendados.", "Prever las consecuencias en la mecánica y la seguridad."],
      txt: `Cambiar la medida de las llantas (o de los rines) es una de las modificaciones más comunes. Puede hacerse bien, pero hay que entender qué cambia.

## Mantener el diámetro total
La regla básica: el **diámetro total** de la llanta nueva debe ser **parecido** al original, con una diferencia de **±3 %** como máximo (algunos fabricantes y normativas exigen menos). Si se cambian rines más grandes, se compensa con un **perfil más bajo**. Esto se llama a veces «plus sizing»:

| Medida | Diámetro | Diferencia |
|---|---|---|
| 205/55 R16 (original) | 631,9 mm | — |
| 225/45 R17 | 634,3 mm | +0,4 % ✓ |
| 225/40 R18 | 637,2 mm | +0,8 % ✓ |
| 215/65 R16 | 685,9 mm | **+8,5 %** ✗ |

Calcula cualquier combinación con la [calculadora C5](#/calculadora/C5).

## Qué cambia si el diámetro es mayor
- **El velocímetro marca menos** de la velocidad real: si la llanta es un 5 % más grande, cuando el velocímetro marca 100 km/h vas a **105 km/h** (multas, distancias de frenado mal calculadas).
- El **odómetro** cuenta menos kilómetros: afecta los intervalos de mantenimiento.
- La transmisión se vuelve **«más larga»**: menos fuerza al arrancar y en subidas (lección [9.5](#/leccion/9.5)). En pickups con llantas mucho más grandes se cambia a veces la relación final del diferencial.
- **ABS, control de estabilidad y transmisión automática** usan la velocidad de las ruedas: con diferencias grandes pueden actuar mal. En muchos carros se puede **reprogramar** el tamaño de llanta.
- Más **peso** y **masa no suspendida**: más consumo, frenadas más largas y más esfuerzo de frenos, baleros y dirección.

## Llantas más anchas y perfil bajo
- **Más ancha:** más agarre en seco, pero más riesgo de **aquaplaning**, más ruido y consumo, y puede **rozar** la salpicadera o la suspensión.
- **Perfil más bajo:** dirección más precisa, pero **menos confort**, más riesgo de dañar el rin en baches y de que la llanta se dañe con golpes.

## Comprobaciones antes de cambiar
1. **Diámetro total** dentro de ±3 %.
2. **Índice de carga** igual o mayor; índice de velocidad igual o mayor.
3. El **ancho de la llanta** debe ser compatible con el **ancho del rin** (cada llanta tiene un rango de rines permitidos).
4. **Roce:** girar la dirección a tope a ambos lados y comprimir la suspensión (con carga) sin que toque nada.
5. **Legalidad:** en muchos países las medidas permitidas son las que aparecen en la documentación del carro o en la homologación; algunas inspecciones técnicas rechazan medidas no autorizadas. Consulta la normativa de tu país.
6. **Seguro:** informa a tu aseguradora de las modificaciones.

## Pickups y llantas grandes
Poner llantas mucho más altas en una pickup (por ejemplo, de 31 a 33 pulgadas) suele requerir **levantar** la suspensión (lección [22.5](#/leccion/22.5)), revisar el roce, cambiar la relación del diferencial para recuperar fuerza y reprogramar el velocímetro. Y eleva el centro de gravedad: más balanceo y riesgo de volcadura.`,
      asi: `Compara la medida de tus llantas actuales con la original de la etiqueta del poste de la puerta. Si alguna vez te cambiaron la medida, calcula con la [calculadora C5](#/calculadora/C5) cuánto se desvía tu velocímetro. Puedes comprobarlo con una aplicación de GPS del teléfono a velocidad constante.`,
      ej: `**Llantas grandes en una pickup.** Una pickup trae 245/75 R16 (777 mm). El dueño quiere 265/75 R16 (803 mm): **+3,4 %**. A 100 km/h marcados irá a 103,4 km/h reales. Las llantas son más pesadas y anchas: el consumo sube un 3–5 %, la pickup pierde algo de fuerza en subidas cargada, y hay que comprobar que no rocen al girar con la suspensión comprimida. Es un cambio razonable si se revisa el roce y se acepta el error del velocímetro; uno más grande requeriría más modificaciones.`,
      prac: { s:"v", t:"Evalúa un cambio de medida", tiempo:"15 min", h:"La calculadora C5, la medida original de tu carro.", pasos:["Escribe la medida original de tus llantas.", "Propón dos medidas alternativas con rin más grande y perfil más bajo.", "Calcula con la [calculadora C5](#/calculadora/C5) la diferencia de diámetro y el error del velocímetro.", "Decide cuál cumple el ±3 % y qué más tendrías que revisar."], obs:"Encuentras una medida alternativa dentro del ±3 %.", calc:"C5" },
      mitos: ["«Unas llantas más grandes no afectan la mecánica.» Cambian la relación de la transmisión, el velocímetro y el esfuerzo de frenos y baleros.", "«Más ancho siempre es más seguro.» En agua acumulada puede ser peor.", "«Si no roza estacionado, no rozará manejando.» Hay que comprobar con la dirección a tope y la suspensión comprimida."],
      taller: `Pide a una tienda de llantas seria que verifique el roce y la compatibilidad del rin, y que te diga si tu carro permite reprogramar el tamaño de llanta. Consulta la normativa de tu país antes de una inspección técnica.`,
      res: ["Mantén el diámetro total dentro de ±3 % del original.", "Una llanta más grande hace que el velocímetro marque menos.", "Cambia la relación efectiva de la transmisión y puede afectar ABS y control de estabilidad.", "Comprueba carga, velocidad, rin compatible, roce y legalidad.", "Las llantas grandes en pickups suelen requerir más modificaciones."],
      q: [
        { t:"om", p:"¿Qué diferencia máxima de diámetro se recomienda al cambiar de medida?", o:["±3 %", "±20 %", "±50 %", "Ninguna"], c:0, e:"Algunos fabricantes exigen incluso menos." },
        { t:"om", p:"Con llantas un 5 % más grandes, cuando el velocímetro marca 100 km/h vas a…", o:["105 km/h", "95 km/h", "100 km/h", "150 km/h"], c:0, e:"La rueda recorre más por vuelta." },
        { t:"vf", p:"Unas llantas más grandes hacen que la transmisión se comporte como si fuera más larga.", c:true, e:"El carro pierde fuerza al arrancar y en subidas." },
        { t:"om", p:"¿Cómo se compensa un rin más grande para mantener el diámetro total?", o:["Con un perfil de llanta más bajo", "Con más presión", "Con una llanta más ancha solamente", "No se puede"], c:0, e:"Es el «plus sizing»." },
        { t:"om", p:"¿Qué debes comprobar para evitar roces?", o:["Girar la dirección a tope y comprimir la suspensión sin que la llanta toque nada", "Solo mirarla estacionada", "El color del rin", "La marca de la llanta"], c:0, e:"Los roces aparecen al girar y al cargar el carro." }
      ]
    }
  ]
});
