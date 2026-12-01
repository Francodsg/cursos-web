// M7. Lubricación y refrigeración
registrarModulo({
  id: "m7", n: 7, nivel: 2, t: "Lubricación y refrigeración", quizMin: 25, quizN: 15,
  obj: "Explicar cómo se lubrica y se enfría el motor, elegir el aceite y el refrigerante correctos y actuar ante un sobrecalentamiento.",
  acts: ["Revisar el nivel de aceite con la bayoneta (lección 7.1).", "Revisar el nivel de refrigerante en frío (lección 7.4).", "Leer la etiqueta de un aceite y comprobar si sirve para tu carro (lección 7.3).", "Provocar fallas en la simulación [S8](#/simulacion/S8) y observar cómo se calienta el motor."],
  sims: ["S8"], calcs: ["C9"],
  eval: "Quiz de módulo de 15 preguntas (25 min), con preguntas críticas sobre el sobrecalentamiento. Se aprueba con el 70 %.",
  extra: [
    { t:"om", p:"¿Qué significa el «5W» de un aceite 5W-30?", o:["Su viscosidad en frío (W = invierno)", "Que tiene 5 % de aditivos", "Que sirve 5000 km", "Que es para motores de 5 cilindros"], c:0, e:"Cuanto menor es el número antes de la W, más fluye en frío.", lec:"7.3" },
    { t:"vf", p:"El refrigerante concentrado debe mezclarse normalmente al 50 % con agua destilada.", c:true, e:"Salvo que sea premezclado; revisa la etiqueta.", lec:"7.5" }
  ],
  lecciones: [
    {
      id: "7.1", e: true, t: "Por qué el motor necesita aceite", min: 30,
      d: "Lubricar, enfriar, limpiar, sellar y proteger; qué pasa sin aceite.",
      preg: "Si un motor se queda sin aceite a 100 km/h, ¿cuánto crees que aguanta? (La respuesta es: muy poco).",
      obj: ["Explicar las cinco funciones del aceite.", "Revisar correctamente el nivel con la bayoneta.", "Reconocer las consecuencias de la falta de aceite."],
      txt: `El aceite es la «sangre» del motor. Sin él, las piezas metálicas que se mueven a gran velocidad rozarían entre sí, se calentarían en segundos y terminarían **soldándose**: el motor se «engrana» o se «desviela».

## Las cinco funciones del aceite
1. **Lubricar:** forma una película finísima (de unas pocas micras) entre las piezas, de modo que no se tocan: el cigüeñal «flota» sobre aceite dentro de sus cojinetes.
2. **Enfriar:** se lleva calor de los pistones, los cojinetes y el turbo. En algunos motores hay chorros de aceite que enfrían la parte inferior de los pistones.
3. **Limpiar:** sus **detergentes** y **dispersantes** atrapan el hollín, el polvo fino y los restos de la combustión y los llevan al filtro. Por eso el aceite usado se ve negro: está haciendo su trabajo.
4. **Sellar:** ayuda a los anillos a sellar la compresión.
5. **Proteger:** evita la corrosión y neutraliza los ácidos que se forman en la combustión.

## Por qué se cambia
Con el uso, el aceite se **degrada**: el calor rompe sus moléculas, los aditivos se agotan, se contamina con hollín, combustible y humedad y pierde viscosidad. Un aceite viejo protege mucho peor, forma **lodos** que tapan conductos y daña el turbo, la cadena de tiempo y la distribución variable. Por eso hay que cambiarlo **por kilometraje o por tiempo**, lo que ocurra primero (lección [18.4](#/leccion/18.4)).

## Revisar el nivel: la bayoneta
1. Carro en **piso plano**, motor apagado **5–10 minutos** (para que el aceite baje al cárter). Algunos fabricantes piden revisarlo en frío: mira el manual.
2. Saca la bayoneta (mango amarillo o naranja), límpiala con un trapo sin pelusa.
3. Métela **hasta el fondo** y sácala de nuevo.
4. Lee el nivel: debe estar **entre las dos marcas** (MIN y MAX, o L y H, o una zona rayada). Entre una marca y otra suele haber **1 litro**.
5. Si está cerca del mínimo, agrega el aceite **de la especificación correcta** por el tapón de llenado, poco a poco (un cuarto de litro cada vez), esperando y volviendo a medir. **No lo pases del máximo**: demasiado aceite hace espuma y puede dañar sellos y el catalizador.

Algunos carros modernos no tienen bayoneta: el nivel se ve en el tablero o en la pantalla.

## Qué dice el aspecto del aceite
| Aspecto | Puede indicar |
|---|---|
| Ámbar o café transparente | Aceite nuevo o reciente ✓ |
| Negro | Normal en uso (y en diésel, casi enseguida) |
| Lechoso, «café con leche» | **Refrigerante en el aceite**: junta de cabeza 🔴 |
| Huele mucho a gasolina | Combustible en el aceite (muchos arranques en frío, inyector) |
| Con partículas brillantes | Desgaste metálico interno |`,
      asi: `Revisa ahora el aceite de tu carro con la bayoneta siguiendo los pasos. Busca en el manual: la especificación (por ejemplo, 0W-20 API SP), la capacidad con filtro (por ejemplo, 4,2 L) y si debe revisarse en frío o en caliente. Anótalo en [Mi garaje](#/garaje).`,
      ej: `**El testigo que llegó tarde.** Andrés nunca revisa el aceite porque «el testigo avisa». Su motor consume un poco de aceite (algo normal en muchos motores: hasta 1 litro cada 5 000 km o más, según el fabricante) y en 8 000 km bajó casi 2 litros. El testigo rojo de **presión** se enciende cuando el nivel ya es tan bajo que la bomba aspira aire. Para entonces, los cojinetes ya sufrieron. **El testigo no es un indicador de nivel**: es una alarma de emergencia. La bayoneta se revisa cada semana o cada vez que cargas gasolina.`,
      prac: { s:"v", t:"Revisa el nivel de aceite con la bayoneta", tiempo:"10 min", h:"Trapo limpio sin pelusa, guantes, el aceite correcto si hace falta completar, un embudo.", seg:"Motor apagado; si está caliente, cuidado con el múltiple de escape y el radiador.", pasos:["Estaciona en piso plano y espera 5–10 min con el motor apagado (o lo que indique el manual).", "Saca la bayoneta, límpiala, métela hasta el fondo y sácala.", "Lee el nivel entre las marcas y observa el color del aceite.", "Si está bajo, agrega un poco del aceite correcto, espera y vuelve a medir.", "Coloca la bayoneta y el tapón de llenado bien cerrados."], obs:"El nivel queda entre las marcas, nunca por encima del máximo.", residuos:"Si derramaste aceite, límpialo con papel o aserrín; nunca lo tires al drenaje.", alt:"Hazlo con la ayuda de un video del manual de tu modelo." },
      mitos: ["«Si el testigo de aceite no se enciende, el nivel está bien.» El testigo mide **presión**, no nivel; se enciende cuando ya es una emergencia.", "«Aceite negro es aceite que hay que cambiar ya.» Se pone negro al limpiar; se cambia por kilometraje o tiempo.", "«Más aceite protege más.» Por encima del máximo, el cigüeñal lo bate, hace espuma y protege peor."],
      taller: `Si el testigo rojo de aceite se enciende con el motor en marcha: **detente y apaga el motor** en cuanto sea seguro. Revisa el nivel; si está bien y el testigo sigue, no arranques: puede ser la bomba de aceite o el sensor. Si el aceite es lechoso, llévalo al taller sin manejar más.`,
      res: ["El aceite lubrica, enfría, limpia, sella y protege.", "Se degrada con el uso y el tiempo: se cambia por kilometraje o por fecha.", "El nivel se revisa con la bayoneta, en piso plano, entre las marcas.", "El testigo de aceite mide presión: es una alarma, no un indicador de nivel.", "Aceite lechoso indica refrigerante en el aceite: problema grave."],
      q: [
        { t:"om", p:"¿Por qué el aceite usado se ve negro?", o:["Porque sus detergentes atrapan hollín y suciedad", "Porque se quemó", "Porque tiene refrigerante", "Porque es de mala calidad"], c:0, e:"Es señal de que está limpiando el motor." },
        { t:"om", p:"Se enciende el testigo rojo de presión de aceite mientras manejas. ¿Qué haces?", o:["Detenerte y apagar el motor en cuanto sea seguro", "Seguir hasta casa", "Acelerar", "Apagar el radio"], c:0, e:"Sin presión, el motor se daña en minutos.", critica:true },
        { t:"vf", p:"El testigo de aceite avisa cuando el nivel está un poco por debajo del máximo.", c:false, e:"Mide presión: se enciende cuando ya falta muchísimo aceite o falla la bomba." },
        { t:"om", p:"Aceite con aspecto de «café con leche» indica…", o:["Refrigerante mezclado con el aceite", "Aceite nuevo", "Aceite sintético", "Nivel correcto"], c:0, e:"Suele ser la junta de cabeza." },
        { t:"ord", p:"Ordena la revisión del nivel de aceite:", o:["Estacionar en piso plano y esperar unos minutos", "Sacar la bayoneta y limpiarla", "Meterla hasta el fondo", "Sacarla y leer el nivel entre las marcas"], e:"Así la lectura es confiable." }
      ]
    },
    {
      id: "7.2", e: true, t: "El sistema de lubricación", min: 35,
      d: "Cárter, bomba, filtro, conductos, sensor de presión y testigo de aceite.",
      preg: "¿Cómo llega el aceite desde el cárter, abajo, hasta el árbol de levas, arriba del motor?",
      obj: ["Describir el recorrido del aceite.", "Explicar la función de la bomba y del filtro.", "Interpretar la presión de aceite."],
      txt: `## El recorrido del aceite
1. **Cárter:** el aceite descansa en la charola de abajo.
2. **Coladera (chupón):** un tubo con una malla que aspira el aceite del fondo del cárter.
3. **Bomba de aceite:** movida por el cigüeñal o por la cadena, impulsa el aceite. Puede ser de engranes o de rotor; en motores modernos, a menudo es de **caudal variable** para no gastar energía de más.
4. **Válvula de alivio:** limita la presión máxima (con el aceite frío y espeso, la presión sube mucho).
5. **Filtro de aceite:** retiene partículas. Tiene una **válvula de paso** (*bypass*): si el filtro está tapado, deja pasar el aceite sin filtrar para que el motor no se quede sin lubricación (mejor aceite sucio que nada). Y una **válvula antirretorno** que evita que se vacíe al apagar el motor.
6. **Galería principal:** un conducto taladrado a lo largo del bloque.
7. Desde ahí, por conductos más pequeños, a los **cojinetes de bancada** del cigüeñal, a través del cigüeñal hasta los **cojinetes de biela**, hasta la **cabeza** (árboles de levas, buzos hidráulicos, distribución variable), al **turbo**, a la **cadena de tiempo** y a los **chorros** que enfrían los pistones.
8. Por gravedad, el aceite **vuelve al cárter**.

## La presión de aceite
Es lo que mantiene la película entre las piezas. Valores típicos (varían según el motor):
- **Ralentí en caliente:** 0,7–2 bar.
- **A 3000 rpm:** 2,5–5 bar.
- **En frío:** más alta, porque el aceite está espeso.

El **sensor de presión** (un interruptor en la mayoría de los carros) enciende el testigo rojo si la presión baja de unos **0,3–0,5 bar**. Algunos carros tienen un manómetro real en el tablero.

## Causas de presión baja
| Causa | Comentario |
|---|---|
| **Nivel muy bajo** | La más común: revisa la bayoneta |
| Aceite muy delgado, diluido o de viscosidad incorrecta | Usa la especificación del manual |
| Coladera tapada con lodos | Por cambios de aceite atrasados |
| Bomba de aceite desgastada | Poco común |
| Cojinetes gastados | El aceite «se escapa» por las holguras: motor muy desgastado |
| Sensor o cable defectuoso | Testigo que parpadea con nivel y motor bien |

## El arranque en frío
La mayor parte del desgaste del motor ocurre en los **primeros segundos** después de un arranque en frío, antes de que el aceite llegue a todas partes. Por eso los aceites de baja viscosidad en frío (0W, 5W) protegen tanto, y por eso conviene manejar suave los primeros minutos.`,
      asi: `En tu motor puedes ver el **filtro de aceite**: un cilindro metálico (normalmente negro, azul, naranja o blanco) atornillado al bloque, o una tapa de plástico con un cartucho dentro en motores más modernos. El **sensor de presión** es un pequeño interruptor atornillado al bloque, con un solo cable, cerca del filtro.`,
      ej: `**Lodo por descuido.** Un carro con 140 000 km tuvo cambios de aceite cada 20 000 km con aceite barato y mucho tráfico (uso severo). Al abrir el cárter por una fuga, el mecánico encuentra **lodo** negro espeso y la **coladera medio tapada**. En ralentí y caliente, el testigo de aceite parpadeaba a veces. La limpieza del cárter y la coladera recupera la presión, pero el desgaste acumulado en cojinetes y turbo ya no se recupera. El lodo se evita con aceite de la especificación correcta y cambios a tiempo.`,
      prac: { s:"v", t:"Localiza el filtro y el sensor de presión de aceite", tiempo:"10 min", h:"Lámpara, manual.", seg:"Motor frío. No te metas bajo el carro.", pasos:["Busca en el manual dónde está el filtro de aceite de tu motor.", "Localízalo desde arriba o desde un lado (agachado, sin meterte bajo el carro).", "Busca el sensor de presión cerca del filtro.", "Anota el tipo de filtro (de rosca o de cartucho) en [Mi garaje](#/garaje)."], obs:"Sabes dónde está el filtro y de qué tipo es para el próximo cambio.", alt:"Busca un diagrama del sistema de lubricación de un motor común y sigue el recorrido del aceite." },
      mitos: ["«Un filtro barato filtra igual.» Puede tener peor papel, sin válvula antirretorno o con una válvula de paso mal calibrada.", "«La presión alta en frío es una falla.» Es normal: el aceite frío es espeso.", "«Si el filtro se tapa, el motor se queda sin aceite.» La válvula de paso deja pasar aceite sin filtrar para evitarlo."],
      taller: `Si el testigo de aceite parpadea en ralentí con el motor caliente pero el nivel es correcto, pide al taller una **prueba de presión** con manómetro: dirá si es el sensor o un problema real (bomba, coladera o desgaste).`,
      res: ["La bomba aspira el aceite del cárter y lo manda por el filtro a la galería principal.", "El aceite llega a cojinetes, árboles de levas, turbo y cadena.", "La presión típica es de 1–2 bar en ralentí y 2,5–5 bar a 3000 rpm.", "La causa más común de presión baja es el nivel bajo.", "La mayor parte del desgaste ocurre en los arranques en frío."],
      q: [
        { t:"ord", p:"Ordena el recorrido del aceite:", o:["Cárter", "Coladera", "Bomba de aceite", "Filtro", "Galería principal", "Cojinetes y cabeza"], e:"Después vuelve al cárter por gravedad." },
        { t:"om", p:"¿Para qué sirve la válvula de paso del filtro?", o:["Para dejar pasar aceite sin filtrar si el filtro se tapa", "Para drenar el aceite", "Para medir el nivel", "Para enfriar el aceite"], c:0, e:"Mejor aceite sucio que ninguno." },
        { t:"vf", p:"Es normal que la presión de aceite sea más alta con el motor frío.", c:true, e:"El aceite frío es más espeso." },
        { t:"om", p:"¿Cuál es la causa más común de presión de aceite baja?", o:["Nivel de aceite muy bajo", "Bomba de aceite rota", "Llantas bajas", "Batería débil"], c:0, e:"Siempre revisa primero la bayoneta." },
        { t:"om", p:"¿Cuándo ocurre la mayor parte del desgaste del motor?", o:["En los primeros segundos tras un arranque en frío", "En carretera a velocidad constante", "Con el motor apagado", "Al frenar"], c:0, e:"El aceite aún no llega a todas partes." }
      ]
    },
    {
      id: "7.3", e: true, t: "Tipos de aceite y cómo leer la etiqueta", min: 40,
      d: "Viscosidad SAE (5W-30), normas API, ACEA e ILSAC; mineral, semisintético y sintético; especificación del fabricante.",
      preg: "En la tienda hay 40 aceites distintos. ¿Cómo eliges el correcto en un minuto?",
      obj: ["Interpretar el grado de viscosidad SAE.", "Reconocer las normas de calidad del aceite.", "Elegir el aceite correcto para un carro."],
      txt: `La regla de oro es sencilla: **usa el aceite que pide el manual de tu carro** (viscosidad y especificación). Para entender por qué, hay que saber leer la etiqueta.

## La viscosidad: el número SAE
La **viscosidad** es qué tan «espeso» es el aceite, es decir, cuánto le cuesta fluir. Un aceite **multigrado** como **5W-30** tiene dos números:
- **5W:** su comportamiento en **frío** (W = *winter*, invierno). Cuanto **menor** es el número, **mejor fluye en frío** y antes llega a todas las piezas al arrancar. 0W fluye mejor que 5W, y 5W mejor que 10W.
- **30:** su viscosidad a la **temperatura de trabajo** (100 °C). Cuanto **mayor**, más espeso en caliente.

Los motores modernos, con holguras pequeñas, suelen pedir aceites **delgados** (0W-20, 0W-16, 5W-30) para reducir la fricción y el consumo. Los motores antiguos o muy desgastados usan más gruesos (15W-40, 20W-50). Poner un aceite **más grueso** que el especificado en un motor moderno puede afectar la distribución variable y la lubricación al arrancar.

## La calidad: normas
La etiqueta trae una o varias normas. Las más comunes:
- **API** (Estados Unidos): para gasolina, letras con **S** (SN, **SP** es la más reciente en uso); para diésel, con **C** (CK-4, CJ-4). Cuanto más avanzada la segunda letra, más exigente la prueba.
- **ILSAC** (GF-6): similar a API para gasolina, con énfasis en ahorro de combustible.
- **ACEA** (Europa): **A/B** gasolina y diésel ligero (A3/B4), **C** para motores con catalizador y filtro de partículas, con **bajo contenido de cenizas** (C2, C3), **E** para camiones.
- **Normas de los fabricantes:** muchas marcas europeas y algunas asiáticas exigen su propia aprobación, que aparece en la etiqueta con un código (por ejemplo, «aprobado VW 504 00»). Si tu manual pide una, búscala.

## Mineral, semisintético y sintético
| Tipo | Base | Características |
|---|---|---|
| **Mineral** | Petróleo refinado | Barato, para motores antiguos y cambios frecuentes |
| **Semisintético** | Mezcla | Intermedio |
| **Sintético** | Bases sintetizadas | Fluye mejor en frío, resiste más el calor, dura más; necesario en la mayoría de los motores modernos y turbo |

## Los diésel con filtro de partículas
Necesitan aceite **de bajas cenizas** (ACEA C, o la norma del fabricante): las cenizas de los aditivos tapan el filtro de partículas para siempre ([P242F](#/obd/P242F)).

## Cómo elegir en un minuto
1. Mira en el manual: **viscosidad** y **norma** (por ejemplo, «0W-20, API SP / ILSAC GF-6»).
2. En la tienda, busca una botella que diga **exactamente esa viscosidad** y **al menos esa norma**.
3. Si el manual pide una aprobación del fabricante, verifica que aparezca.
4. La marca importa menos que cumplir la especificación.`,
      asi: `Toma la botella del aceite que usa tu carro (o busca en tu factura del último servicio) y localiza: la viscosidad (por ejemplo, 5W-30), el tipo (sintético, semisintético) y las normas (API, ACEA, ILSAC o del fabricante). Compáralo con lo que dice el manual de tu carro.`,
      ej: `**Una etiqueta.** «Aceite sintético 5W-30 · API SP · ACEA C3 · aprobado por el fabricante X».
- **5W:** fluye bien en frío. **30:** viscosidad media en caliente.
- **API SP:** norma moderna para gasolina.
- **ACEA C3:** bajas cenizas, apto para catalizadores y filtros de partículas.
- Si tu manual pide 5W-30 con ACEA C3, este aceite **sirve**. Si pide 0W-20 API SP, **no** es el ideal: es más grueso de lo especificado.`,
      prac: { s:"v", t:"Elige el aceite correcto para tu carro", tiempo:"15 min", h:"Manual del propietario, una botella de aceite o fotos de etiquetas de una tienda.", pasos:["Copia del manual la viscosidad y la norma que pide tu motor (y la capacidad con filtro).", "Busca tres aceites en una tienda o en línea y lee sus etiquetas.", "Marca cuáles cumplen exactamente la viscosidad y la norma.", "Anota tu elección en [Mi garaje](#/garaje)."], obs:"Encontraste al menos un aceite que cumple la especificación.", alt:"Usa la etiqueta del ejemplo de la lección y un motor que pida 0W-20 API SP." },
      mitos: ["«Un aceite más grueso protege mejor.» En un motor moderno puede lubricar peor al arrancar y afectar la distribución variable.", "«Si empezaste con mineral no puedes cambiar a sintético.» Puedes cambiar siempre que cumpla la especificación.", "«El sintético causa fugas en motores viejos.» Puede hacer visibles fugas que ya existían, porque fluye mejor; no las causa."],
      taller: `Cuando el taller cambie el aceite, pide ver la botella o la factura con la viscosidad y la norma. Desconfía si te ponen «el que tenemos» sin revisar la especificación, sobre todo en motores turbo, diésel con filtro de partículas o carros en garantía.`,
      res: ["Usa la viscosidad y la norma que pide el manual.", "En 5W-30, el 5W es la fluidez en frío y el 30 la viscosidad en caliente.", "Las normas API, ILSAC, ACEA y del fabricante indican la calidad.", "Los diésel con filtro de partículas necesitan aceite de bajas cenizas.", "Cumplir la especificación importa más que la marca."],
      q: [
        { t:"om", p:"¿Qué aceite fluye mejor en frío?", o:["0W-20", "10W-40", "20W-50", "15W-40"], c:0, e:"El número antes de la W más bajo fluye mejor en frío." },
        { t:"om", p:"¿Qué indica el «30» de un 5W-30?", o:["La viscosidad a temperatura de trabajo", "La temperatura máxima", "Los miles de km que dura", "El porcentaje de sintético"], c:0, e:"Se mide a 100 °C." },
        { t:"vf", p:"Un diésel con filtro de partículas necesita aceite de bajas cenizas.", c:true, e:"Las cenizas tapan el filtro de forma permanente." },
        { t:"om", p:"¿Cuál es la mejor regla para elegir aceite?", o:["Usar la viscosidad y la norma del manual", "Usar el más caro", "Usar el más espeso", "Usar el que tenga la botella más bonita"], c:0, e:"Cada motor está diseñado para una especificación." },
        { t:"om", p:"En la norma API para motores de gasolina, ¿qué letra va primero?", o:["S", "C", "A", "E"], c:0, e:"S para gasolina (SN, SP); C para diésel." }
      ]
    },
    {
      id: "7.4", e: true, t: "El sistema de refrigeración", min: 40,
      d: "Radiador, bomba de agua, termostato, ventilador, depósito, mangueras y tapón presurizado.",
      preg: "Un motor genera tanto calor como varias estufas encendidas. ¿Cómo lo mantiene a 90 °C?",
      obj: ["Describir los componentes del sistema de refrigeración.", "Explicar el funcionamiento del termostato.", "Revisar el nivel de refrigerante con seguridad."],
      txt: `Casi un tercio de la energía del combustible se convierte en calor que hay que sacar del motor (lección [1.4](#/leccion/1.4)). El **sistema de refrigeración** lo hace circulando un líquido (el **refrigerante**) por el motor y enfriándolo en el **radiador**.

## Los componentes
- **Camisas de agua:** conductos dentro del bloque y la cabeza que rodean los cilindros y las cámaras.
- **Bomba de agua:** una bomba centrífuga, movida por la banda de accesorios, la banda de tiempo o un motor eléctrico, que hace circular el refrigerante.
- **Termostato:** una válvula que se abre con la temperatura (lee abajo).
- **Radiador:** un panel de tubos y aletas finas al frente del carro; el aire que pasa entre las aletas enfría el refrigerante.
- **Ventilador:** empuja aire por el radiador cuando el carro va despacio o está detenido. Puede ser **eléctrico** (lo enciende la ECU según la temperatura) o **mecánico** con embrague viscoso (en pickups y carros de tracción trasera).
- **Mangueras:** de goma reforzada, unen el motor con el radiador y la calefacción.
- **Depósito de expansión (recuperador):** absorbe el refrigerante que se dilata al calentarse y lo devuelve al enfriarse. Tiene marcas **MIN** y **MAX**.
- **Tapón presurizado:** mantiene el sistema a 1–1,5 bar, lo que eleva el punto de ebullición a unos 120–130 °C.
- **Núcleo de la calefacción:** un pequeño radiador dentro del tablero: la calefacción usa el calor del motor.
- **Sensor de temperatura (ECT):** informa a la ECU y al tablero.

## El termostato
Es una válvula con una **cápsula de cera** que se expande con el calor.
- **Motor frío:** el termostato está **cerrado**: el refrigerante circula solo por el motor (y por la calefacción), sin pasar por el radiador. Así el motor se calienta rápido.
- **Al llegar a su temperatura** (unos **85–95 °C**, según el motor), la cera se expande y la válvula **se abre**: el refrigerante pasa por el radiador.
- La apertura se ajusta sola para mantener la temperatura estable.

Si se pega **cerrado**, el motor se **sobrecalienta**; si se pega **abierto**, el motor tarda mucho en calentarse o no llega nunca a su temperatura (más consumo, calefacción débil, [P0128](#/obd/P0128)).

## Revisar el nivel (en frío)
1. Motor **frío** (mejor por la mañana, antes de arrancar).
2. Mira el **depósito de expansión**: el nivel debe estar entre MIN y MAX.
3. Si está bajo, completa **en frío** con el refrigerante correcto (lección [7.5](#/leccion/7.5)) por el tapón del depósito.
4. Si tienes que completar con frecuencia, hay una **fuga** (revisa mangueras, radiador, bomba de agua) o un consumo interno (junta de cabeza).

!! Nunca abras el tapón del radiador ni del depósito presurizado con el motor caliente: el refrigerante sale a más de 100 °C y a presión.

Simula todo en [S8](#/simulacion/S8).`,
      asi: `Con el motor frío, localiza el **depósito de expansión** (plástico translúcido con MIN y MAX) y mira el nivel. Sigue con la vista las **mangueras** gruesas que van del motor al radiador. Si tu carro tiene ventilador eléctrico, lo verás detrás del radiador con su conector; si es mecánico, está montado en la polea de la bomba de agua.`,
      ej: `**Un sobrecalentamiento solo en el tráfico.** El carro de Gabriela se calienta en los semáforos pero en carretera va normal. En carretera, el aire que entra por la parrilla basta para enfriar el radiador; detenido, el trabajo lo hace solo el **ventilador**. Al revisar, el ventilador no gira: su fusible está fundido porque el motor del ventilador está trabado. Un ventilador que no funciona da exactamente ese síntoma.`,
      prac: { s:"v", t:"Revisa el nivel de refrigerante en frío", tiempo:"10 min", h:"Lámpara, el refrigerante correcto si hace falta completar.", seg:"**Motor frío** (al menos 2–3 horas apagado). Nunca abras el sistema en caliente.", pasos:["Con el motor frío, localiza el depósito de expansión.", "Lee el nivel entre MIN y MAX.", "Revisa visualmente las mangueras: no deben tener grietas, hinchazones ni manchas de refrigerante seco (polvo blanco o de color).", "Si el nivel está bajo, completa con el refrigerante correcto hasta MAX y anótalo en [Mi garaje](#/garaje)."], obs:"El nivel está entre las marcas y no hay rastros de fugas.", residuos:"El refrigerante es tóxico y dulce: limpia cualquier derrame y guárdalo lejos de niños y mascotas.", alt:"Observa en la simulación [S8](#/simulacion/S8) el efecto de una fuga.", sim:"S8" },
      mitos: ["«Quitar el termostato evita que el motor se caliente.» El motor trabaja frío, gasta más, se desgasta y en algunos casos se calienta igual porque el refrigerante circula demasiado rápido.", "«El ventilador tiene que estar siempre girando.» El eléctrico solo se enciende cuando hace falta.", "«Si falta refrigerante, se le echa agua de la llave.» En una emergencia sirve agua, pero luego hay que restablecer la mezcla correcta; el agua sola hierve antes, se congela y oxida."],
      taller: `Lleva el carro al taller si el nivel baja con frecuencia, ves refrigerante goteando, la aguja de temperatura sube más de lo normal o el ventilador no se enciende. Cambiar la bomba de agua o el termostato implica vaciar y **purgar** el sistema de aire: si queda aire, el motor puede sobrecalentarse.`,
      res: ["La bomba hace circular el refrigerante por el motor y el radiador.", "El termostato se mantiene cerrado en frío y se abre a unos 85–95 °C.", "El ventilador enfría el radiador cuando el carro va despacio.", "El tapón presurizado eleva el punto de ebullición a unos 120–130 °C.", "El nivel se revisa en frío en el depósito de expansión."],
      q: [
        { t:"om", p:"¿Qué hace el termostato con el motor frío?", o:["Permanece cerrado para que el motor se caliente rápido", "Se abre al máximo", "Enciende el ventilador", "Apaga el motor"], c:0, e:"Se abre al llegar a la temperatura de trabajo." },
        { t:"om", p:"El carro se calienta solo en el tráfico, pero en carretera va bien. ¿Qué sospechas?", o:["El ventilador", "La bomba de gasolina", "Los frenos", "La batería"], c:0, e:"Detenido, solo el ventilador hace pasar aire por el radiador." },
        { t:"vf", p:"El nivel de refrigerante se revisa con el motor frío.", c:true, e:"En caliente el líquido está dilatado y el sistema presurizado.", critica:true },
        { t:"om", p:"Un termostato pegado abierto provoca…", o:["Que el motor tarde mucho en calentarse", "Sobrecalentamiento inmediato", "Más potencia", "Que la batería se descargue"], c:0, e:"Además, más consumo y calefacción débil." },
        { t:"om", p:"¿Para qué sirve el tapón presurizado?", o:["Para elevar el punto de ebullición del refrigerante", "Para medir el aceite", "Para filtrar el aire", "Para enfriar los frenos"], c:0, e:"A mayor presión, el líquido hierve a más temperatura." }
      ]
    },
    {
      id: "7.5", t: "Refrigerante (anticongelante)", min: 35,
      d: "Tipos (IAT, OAT, HOAT), colores que no significan nada por sí solos, mezcla 50/50, toxicidad.",
      preg: "Si vives donde nunca hiela, ¿para qué necesitas «anticongelante»?",
      obj: ["Explicar las funciones del refrigerante.", "Distinguir los tipos de refrigerante.", "Preparar la mezcla correcta con seguridad."],
      txt: `El **refrigerante** (llamado también anticongelante) es una mezcla de **agua** y **glicol** (normalmente etilenglicol) con **aditivos**. Aunque vivas en un lugar sin heladas, es indispensable.

## Sus funciones
1. **No congelarse:** al 50 %, protege hasta unos −37 °C. El agua sola, al congelarse, se expande y puede **rajar el bloque o el radiador**.
2. **Hervir más tarde:** con la presión del sistema, una mezcla al 50 % hierve a unos 125–130 °C, frente a unos 120 °C del agua sola presurizada.
3. **Proteger contra la corrosión:** sus aditivos protegen el aluminio, el hierro, el cobre y las gomas. **Esta es la razón principal en climas cálidos.** El agua sola oxida el sistema por dentro, tapa el radiador y daña la bomba de agua.
4. **Lubricar** el sello de la bomba de agua.

## Los tipos
| Tipo | Tecnología de aditivos | Duración típica | Comentario |
|---|---|---|---|
| **IAT** (tradicional) | Inorgánicos (silicatos) | 2 años o 40 000 km | Carros antiguos; solía ser verde |
| **OAT** | Ácidos orgánicos | 5 años o 150 000 km o más | Muchos carros modernos |
| **HOAT** y variantes (P-HOAT, Si-OAT) | Híbridos | 5 años o más | Según la marca |

> **El color no basta.** Hubo una época en que verde = tradicional y naranja = larga duración, pero hoy cada fabricante usa colores distintos (rosa, azul, morado, amarillo…). Lo que importa es la **especificación** que pide el manual.

Mezclar tipos incompatibles puede formar **geles** o lodos que tapan el radiador y reducen la protección.

## Concentrado o premezclado
- **Concentrado:** se mezcla normalmente **50 % con agua destilada** (en climas muy fríos, hasta 60 %, nunca más: con más concentración protege **menos** y enfría peor).
- **Premezclado (50/50):** listo para usar.
- Usa **agua destilada o desmineralizada**: el agua de la llave tiene minerales que forman sarro.

Calcula la mezcla con la [calculadora C9](#/calculadora/C9).

## Toxicidad 🔴
El etilenglicol es **muy tóxico** si se ingiere: unos pocos tragos pueden ser mortales para un niño, y basta mucho menos para un perro o un gato. Lo peor es que tiene **sabor dulce**. Por eso:
- Guárdalo cerrado, etiquetado y fuera del alcance de niños y mascotas.
- Limpia cualquier derrame de inmediato.
- Nunca lo tires al drenaje ni al suelo: llévalo a un centro de acopio o a un taller.
- Si alguien lo traga, es una **emergencia**: llama al 911 o 112 o a un centro de toxicología.`,
      asi: `Mira el color del refrigerante en tu depósito de expansión y busca en el manual qué tipo pide (por ejemplo, «refrigerante tipo OAT, 50 % concentrado») y cada cuánto se cambia. Si alguien le ha estado agregando agua de la llave, el color puede verse pálido o con óxido: conviene un cambio completo.`,
      ej: `**Preparar 6 litros al 50 %.** El sistema de tu carro lleva 6 L. Compraste refrigerante **concentrado**. Necesitas 6 × 50 / 100 = **3 L de concentrado** y **3 L de agua destilada**. Si compraste **premezclado 50/50**, usas 6 L tal cual. Si vives en una zona con inviernos de −30 °C, podrías subir al 55–60 %: 3,6 L de concentrado y 2,4 L de agua (protección hasta unos −45 °C). Compruébalo en la [calculadora C9](#/calculadora/C9).`,
      prac: { s:"v", t:"Calcula y planea tu refrigerante", tiempo:"10 min", h:"Manual, la calculadora C9.", pasos:["Busca en el manual la capacidad del sistema y el tipo de refrigerante.", "Calcula con la [calculadora C9](#/calculadora/C9) cuánto concentrado y agua necesitas para un cambio.", "Anota en [Mi garaje](#/garaje) el intervalo de cambio.", "Busca dónde puedes llevar el refrigerante usado en tu ciudad."], obs:"Sabes qué refrigerante comprar, cuánto y dónde desecharlo.", calc:"C9" },
      mitos: ["«En climas cálidos basta con agua.» El agua sola oxida el sistema; el refrigerante protege contra la corrosión y eleva el punto de ebullición.", "«Más concentrado protege más.» Por encima del 60–70 % protege menos contra el congelamiento y enfría peor.", "«El color dice el tipo.» Los fabricantes usan colores distintos: guíate por la especificación."],
      taller: `El cambio completo de refrigerante requiere vaciar, a veces lavar el sistema y **purgar el aire** (algunos carros tienen tornillos de purga o necesitan un procedimiento especial). Si no sabes purgar, déjalo al taller: una burbuja de aire puede causar un sobrecalentamiento.`,
      res: ["El refrigerante es agua, glicol y aditivos.", "Evita la congelación, eleva el punto de ebullición y protege contra la corrosión.", "Hay tipos IAT, OAT y HOAT: usa el que pide el manual; el color no basta.", "El concentrado se mezcla al 50 % con agua destilada.", "Es tóxico y dulce: guárdalo lejos de niños y mascotas."],
      q: [
        { t:"om", p:"¿Por qué se usa refrigerante en un clima donde nunca hiela?", o:["Para proteger contra la corrosión y elevar el punto de ebullición", "No hace falta", "Para que huela bien", "Para dar color"], c:0, e:"El agua sola oxida el sistema." },
        { t:"num", p:"Tu sistema lleva 8 L y quieres una mezcla al 50 % con concentrado. ¿Cuántos litros de concentrado necesitas?", r:4, tol:0.01, u:"L", e:"8 × 50 / 100 = 4 L." },
        { t:"vf", p:"El color del refrigerante basta para saber qué tipo es.", c:false, e:"Hoy los fabricantes usan colores distintos: guíate por la especificación." },
        { t:"om", p:"Un niño bebió refrigerante. ¿Qué haces?", o:["Llamar de inmediato a emergencias o a toxicología", "Darle leche y esperar", "No hacer nada si se ve bien", "Darle más agua y ya"], c:0, e:"El etilenglicol es muy tóxico.", critica:true },
        { t:"om", p:"¿Qué agua se usa para mezclar el refrigerante?", o:["Destilada o desmineralizada", "De la llave", "De lluvia", "Mineral con gas"], c:0, e:"Los minerales forman sarro." }
      ]
    },
    {
      id: "7.6", e: true, t: "Sobrecalentamiento: causas y qué hacer", min: 40,
      d: "Fugas, termostato, ventilador, bomba; nunca abrir el radiador caliente; pasos seguros.",
      preg: "La aguja de temperatura sube a la zona roja y sale vapor del cofre. Tienes 30 segundos para decidir qué hacer. ¿Lo sabes?",
      obj: ["Identificar las causas de un sobrecalentamiento.", "Actuar con seguridad cuando ocurre.", "Prevenirlo."],
      txt: `Un sobrecalentamiento ocurre cuando el sistema de refrigeración **no puede sacar todo el calor** que produce el motor. Si se ignora, puede **deformar la cabeza**, romper la **junta de cabeza**, dañar pistones y anillos, y en casos extremos **trabar el motor**.

## Señales
- La aguja de temperatura sube por encima de su posición normal (o se enciende el testigo rojo del termómetro).
- Vapor blanco que sale del cofre, olor dulce (refrigerante caliente).
- Pérdida de potencia, cascabeleo.
- La calefacción echa aire frío de repente (falta refrigerante).

## Qué hacer, paso a paso
1. **Apaga el aire acondicionado** (le quita carga al motor y calor al radiador).
2. **Enciende la calefacción al máximo y el ventilador al máximo**, con las ventanas abiertas: el núcleo de la calefacción funciona como un segundo radiador.
3. **Reduce la velocidad** y busca un lugar **seguro** para detenerte (no en una curva ni en el carril). Enciende las intermitentes.
4. Detente y **apaga el motor**. (Si la aguja ya está en rojo, no lo dejes en ralentí.)
5. **No abras el cofre si sale mucho vapor**; espera a que disminuya. Luego ábrelo con cuidado, para que se ventile.
6. **NUNCA abras el tapón del radiador o del depósito en caliente.** Espera **al menos 30–45 minutos**, hasta que la manguera superior del radiador se pueda tocar.
7. En frío, revisa el nivel del depósito, busca fugas evidentes (charco, manguera rota) y si el ventilador estaba girando.
8. Si falta refrigerante y no hay una fuga grande, completa (con refrigerante o, en emergencia, con agua) **en frío** y lentamente, y maneja con calma hasta un taller vigilando la aguja. Si vuelve a subir o hay una fuga grande, **pide remolque**.

## Causas comunes
| Causa | Pista |
|---|---|
| **Falta de refrigerante (fuga)** | Charco, manchas, depósito vacío |
| **Ventilador que no funciona** | Se calienta en el tráfico, no en carretera |
| **Termostato pegado cerrado** | Se calienta pronto; manguera inferior del radiador fría |
| **Bomba de agua dañada** | Fuga por su orificio de alivio, ruido, banda rota |
| **Banda rota** (si mueve la bomba) | Además, testigo de batería encendido |
| **Radiador tapado** (por dentro con sarro o por fuera con insectos y polvo) | Se calienta con carga o calor |
| **Junta de cabeza dañada** | Burbujas en el depósito, humo blanco, refrigerante que desaparece |
| **Aire en el sistema** | Tras un cambio de refrigerante mal purgado |

## Prevención
- Revisa el nivel del refrigerante cada semana o cada mes.
- Cambia el refrigerante según el manual.
- Revisa mangueras y banda en cada servicio.
- Limpia el frente del radiador de insectos y hojas (con agua a poca presión, desde atrás hacia adelante si es posible).`,
      asi: `Ubica en tu carro la **manguera superior** del radiador (la que va de la parte alta del motor, donde suele estar el termostato, a la parte alta del radiador). Es la que se usa para saber si el sistema ya se enfrió: con el motor frío se puede apretar con la mano; en caliente está dura y quema.`,
      ej: `**Lo que no hay que hacer.** En una carretera de montaña, la camioneta de Jorge se sobrecalienta. Él, con prisa, abre el tapón del radiador de inmediato. El refrigerante sale disparado a más de 100 °C y le quema la cara y los brazos. **Lo correcto** habría sido: calefacción al máximo, detenerse, apagar, esperar 45 minutos, revisar en frío. La quemadura de Jorge tardó semanas en sanar; la causa era solo una manguera floja.`,
      prac: { s:"v", t:"Ensaya el protocolo de sobrecalentamiento", tiempo:"15 min", h:"La simulación S8, papel.", pasos:["En la simulación [S8](#/simulacion/S8), arranca el motor, elige «ventilador sin funcionar» y velocidad 0.", "Observa cuándo empieza a subir la temperatura y anota el mensaje.", "Escribe en una tarjeta los 8 pasos del protocolo y guárdala en la guantera.", "Repite con «fuga de refrigerante» y «termostato pegado cerrado»."], obs:"Sabes reconocer cada causa por su comportamiento y tienes el protocolo a mano.", sim:"S8" },
      mitos: ["«Hay que echar agua fría al motor caliente para enfriarlo rápido.» El choque térmico puede rajar la cabeza o el bloque.", "«Se puede seguir manejando con la aguja en rojo si es poco.» Cada minuto aumenta el riesgo de dañar la junta de cabeza.", "«Si el motor se calentó una vez y volvió a la normalidad, ya está.» Busca la causa: suele repetirse y puede dejar daños."],
      taller: `Después de un sobrecalentamiento fuerte, pide al taller una **prueba de presión del sistema** y una **prueba de gases de combustión en el refrigerante** (detecta una junta de cabeza dañada). Si el motor se calentó hasta la zona roja, revisa también el aceite (lechoso = problema grave).`,
      res: ["Primero: aire acondicionado apagado, calefacción al máximo, reducir la velocidad.", "Detente en un lugar seguro y apaga el motor.", "Nunca abras el radiador en caliente; espera 30–45 minutos.", "Las causas más comunes son fugas, ventilador, termostato, bomba y banda.", "Revisar el nivel y las mangueras con frecuencia lo previene."],
      q: [
        { t:"ord", p:"Ordena lo que haces al ver que el motor se sobrecalienta:", o:["Apagar el aire acondicionado y poner la calefacción al máximo", "Reducir la velocidad y buscar un lugar seguro", "Detenerte y apagar el motor", "Esperar 30–45 minutos a que se enfríe", "Revisar el nivel y las fugas en frío"], e:"Nunca abras el radiador caliente." },
        { t:"om", p:"¿Por qué conviene encender la calefacción al máximo si el motor se calienta?", o:["Porque el núcleo de la calefacción saca calor del motor", "Para estar más cómodo", "Para cargar la batería", "Para enfriar los frenos"], c:0, e:"Funciona como un segundo radiador." },
        { t:"vf", p:"Si el motor está muy caliente, abrir el tapón del radiador ayuda a que se enfríe más rápido.", c:false, e:"El refrigerante sale disparado y causa quemaduras graves.", critica:true },
        { t:"om", p:"Burbujas en el depósito de refrigerante y humo blanco pueden indicar…", o:["Una junta de cabeza dañada", "Un filtro de aire sucio", "Llantas bajas", "Aceite nuevo"], c:0, e:"Los gases de combustión pasan al refrigerante." },
        { t:"om", p:"¿Cómo sabes que el sistema ya se enfrió lo suficiente?", o:["La manguera superior del radiador se puede apretar con la mano sin quemar", "La aguja está en la mitad", "Pasaron 2 minutos", "Ya no sale vapor"], c:0, e:"Sin presión, la manguera está blanda." }
      ]
    },
    {
      id: "7.7", t: "Junta de cabeza y otras fallas graves", min: 35,
      d: "Síntomas (humo blanco, aceite achocolatado, burbujas), pruebas y costos.",
      preg: "«Se le quemó el empaque de cabeza.» ¿Qué significa exactamente y por qué cuesta tanto?",
      obj: ["Reconocer los síntomas de una junta de cabeza dañada.", "Conocer las pruebas para confirmarla.", "Valorar las opciones de reparación."],
      txt: `La **junta de cabeza** sella la unión entre el bloque y la cabeza, separando tres cosas: la **compresión** de cada cilindro, los conductos de **refrigerante** y los de **aceite** (lección [3.2](#/leccion/3.2)). Cuando falla, esas tres cosas empiezan a mezclarse.

## Por qué falla
- **Sobrecalentamiento** (la causa número uno): la cabeza de aluminio se dilata, se **deforma** y la junta pierde su sellado.
- **Detonación** fuerte y repetida.
- Junta vieja, mal instalada o tornillos de cabeza mal apretados.
- Aumentos de potencia excesivos (turbo, reprogramación) sin reforzar el motor.

## Síntomas según por dónde se rompa
| Fuga entre… | Síntomas |
|---|---|
| **Cilindro y conducto de refrigerante** | Burbujas en el depósito, refrigerante que desaparece, sobrecalentamiento, mangueras muy duras por la presión, **humo blanco con olor dulce** en el escape |
| **Refrigerante y aceite** | **Aceite lechoso** («café con leche») en la bayoneta o bajo el tapón; refrigerante que baja |
| **Dos cilindros vecinos** | Pérdida de potencia, fallos de encendido en dos cilindros juntos |
| **Cilindro y exterior** | Ruido de soplido, manchas de hollín en la unión |

Ojo: un poco de **vapor blanco** al arrancar en frío y algo de «crema» bajo el tapón de aceite en un carro que hace viajes muy cortos en invierno pueden ser **condensación normal**. La diferencia es que el humo de una junta rota **no desaparece** al calentarse y huele dulce, y el refrigerante **baja**.

## Cómo se confirma
- **Prueba de gases de combustión en el refrigerante:** un líquido que cambia de color si hay CO₂ en el depósito.
- **Prueba de presión del sistema de refrigeración:** se presuriza en frío y se observa si la presión cae.
- **Prueba de compresión o de fuga de cilindros:** detecta cilindros que pierden.
- **Análisis de aceite.**

## La reparación
Implica desmontar la cabeza: múltiples, distribución, árboles de levas… Además, casi siempre hay que **rectificar la cabeza** (aplanarla en un taller de maquinado) y comprobar que no esté **rajada**. Se cambian la junta, los tornillos de cabeza (muchos son de un solo uso) y otros empaques, y se ajusta la distribución. Por eso es cara: mucha mano de obra. En carros viejos y de poco valor, a veces conviene cambiar el motor completo por uno usado en buen estado.

## Otras fallas graves del motor
- **Cabeza o bloque rajado:** por sobrecalentamiento extremo o congelación (sin anticongelante).
- **Motor desvielado:** cojinetes de biela dañados por falta de aceite (golpeteo grave).
- **Válvulas dobladas:** por la rotura de una banda de tiempo en un motor de interferencia.
- **Anillos o pistones dañados:** por detonación, sobrecalentamiento o polvo.

Todas tienen algo en común: se **previenen** con lo básico: nivel de aceite, refrigerante, cambios a tiempo y atención a la aguja de temperatura.`,
      asi: `Revisa la parte de abajo del **tapón de llenado de aceite** y la bayoneta: deben verse limpios o con aceite oscuro, nunca con una crema clara abundante. Mira también el depósito de refrigerante con el motor encendido y frío (sin abrirlo): no debería haber burbujas que suban de forma continua.`,
      ej: `**¿Reparar o cambiar el motor?** Un carro de 15 años vale 60 000 en buen estado. La reparación de la junta de cabeza con rectificado cuesta 22 000. Un motor usado instalado, con garantía de 3 meses, cuesta 28 000. Si el resto del motor está sano (buena compresión, sin consumo de aceite), la reparación tiene sentido. Si además el motor ya consumía aceite y tiene 280 000 km, el motor de reemplazo puede ser mejor inversión. Siempre pide dos presupuestos por escrito.`,
      prac: { s:"v", t:"Busca señales de una junta de cabeza dañada", tiempo:"10 min", h:"Lámpara, trapo.", seg:"Motor frío para abrir el tapón del aceite; no abras el sistema de refrigeración en caliente.", pasos:["Con el motor frío, quita el tapón de llenado de aceite y mira su parte inferior.", "Saca la bayoneta y observa el color y la textura del aceite.", "Arranca el motor en frío y observa el escape: el vapor debe desaparecer al calentarse.", "Con el motor encendido, observa (sin abrir) el depósito de refrigerante buscando burbujas continuas."], obs:"El aceite no está lechoso, el vapor desaparece y no hay burbujas continuas.", alt:"Analiza el caso de la lección y decide qué pruebas pedirías." },
      mitos: ["«Un sellador mágico en el radiador arregla la junta de cabeza.» A veces disimula una fuga pequeña un tiempo, pero puede tapar el radiador y la calefacción; no es una reparación.", "«Cualquier humo blanco es la junta de cabeza.» El vapor en frío es normal; preocupa si persiste en caliente y huele dulce.", "«Un motor que se sobrecalentó una vez ya está dañado.» Si se detuvo a tiempo, a menudo no pasa nada; las pruebas lo confirman."],
      taller: `Si tienes aceite lechoso, humo blanco persistente con olor dulce o pierdes refrigerante sin fugas visibles, **no sigas manejando**: el refrigerante en el aceite destruye los cojinetes en poco tiempo. Llévalo al taller (en grúa si es necesario).`,
      res: ["La junta de cabeza separa compresión, refrigerante y aceite.", "Su causa principal es el sobrecalentamiento.", "Síntomas: humo blanco dulce persistente, aceite lechoso, burbujas, refrigerante que baja.", "Se confirma con pruebas de gases, presión y compresión.", "La reparación es cara por la mano de obra y el rectificado de la cabeza."],
      q: [
        { t:"om", p:"¿Cuál es la causa más común de que falle una junta de cabeza?", o:["El sobrecalentamiento", "Las llantas bajas", "La batería", "El aceite nuevo"], c:0, e:"La cabeza se deforma y la junta pierde su sellado." },
        { t:"om", p:"Aceite lechoso en la bayoneta indica que…", o:["Se está mezclando refrigerante con el aceite", "El aceite es sintético", "Falta gasolina", "Todo está bien"], c:0, e:"Es una falla grave: no sigas manejando." },
        { t:"vf", p:"Un poco de vapor blanco que desaparece cuando el motor se calienta es normal.", c:true, e:"Es condensación del agua de la combustión." },
        { t:"om", p:"¿Qué prueba detecta gases de combustión en el refrigerante?", o:["La prueba química de CO₂ en el depósito", "La prueba de luces", "La prueba de frenado", "La medición de llantas"], c:0, e:"Un líquido cambia de color si hay gases." },
        { t:"om", p:"¿Por qué es cara la reparación de la junta de cabeza?", o:["Por la mano de obra de desmontar la cabeza y el rectificado", "Porque la junta es de oro", "Porque hay que cambiar las llantas", "Porque se cambia la transmisión"], c:0, e:"La pieza es barata; el trabajo no." }
      ]
    },
    {
      id: "7.8", t: "Calefacción y aire acondicionado", min: 40,
      d: "Núcleo de calefacción, compresor, condensador, evaporador; el gas refrigerante solo en el taller.",
      preg: "La calefacción es «gratis», pero el aire acondicionado gasta gasolina. ¿Por qué?",
      obj: ["Explicar cómo funciona la calefacción.", "Describir el ciclo del aire acondicionado.", "Reconocer fallas comunes y qué puede hacer el dueño."],
      txt: `## La calefacción
Usa el **calor sobrante del motor**. Parte del refrigerante caliente pasa por un pequeño radiador dentro del tablero, el **núcleo de la calefacción**. Un ventilador sopla aire a través de él hacia la cabina. Una **compuerta de mezcla** controla cuánto aire pasa por el núcleo y cuánto no, para regular la temperatura.

Por eso:
- La calefacción **no gasta combustible extra** (salvo el ventilador eléctrico): el calor se iba a tirar por el radiador de todos modos.
- En frío, tarda en calentar hasta que el motor se calienta.
- Si sale **aire frío** con el motor caliente, puede faltar refrigerante, haber aire en el sistema, un termostato abierto, un núcleo tapado o una compuerta trabada.
- Si hueles a **dulce** dentro del carro o los vidrios se empañan con una película grasosa, el núcleo puede tener una **fuga** de refrigerante.

En los eléctricos no hay calor sobrante: usan resistencias o una **bomba de calor**, y la calefacción sí consume autonomía.

## El aire acondicionado: mover calor de dentro hacia fuera
El aire acondicionado funciona como un refrigerador: no «crea frío», sino que **saca el calor** de la cabina y lo tira afuera, usando un **gas refrigerante** (hoy R-134a o R-1234yf, que es menos dañino para el clima) que circula en un circuito cerrado:

1. **Compresor:** movido por la banda del motor (o eléctrico en híbridos y eléctricos), comprime el gas: se calienta mucho. Tiene un **embrague electromagnético** que lo conecta cuando enciendes el A/C.
2. **Condensador:** un radiador delante del radiador del motor. El aire de afuera enfría el gas caliente, que se **condensa** en líquido y suelta su calor.
3. **Filtro deshidratador:** retiene la humedad y la suciedad.
4. **Válvula de expansión (o tubo de orificio):** el líquido a alta presión pasa por un orificio pequeño y su presión cae de golpe: se enfría muchísimo.
5. **Evaporador:** un radiador pequeño dentro del tablero. El refrigerante frío absorbe el calor del aire de la cabina y se **evapora**. El aire sale frío y **seco**: por eso el A/C también **desempaña** los vidrios.
6. El gas vuelve al compresor y el ciclo se repite.

## Por qué el A/C gasta combustible
El compresor necesita entre **2 y 7 HP** del motor. En ciudad puede aumentar el consumo un 10–20 %. En carretera, abrir las ventanas genera resistencia del aire, así que a más de unos 80 km/h el A/C suele gastar más o menos lo mismo que las ventanas abiertas.

## Lo que puede hacer el dueño 🟢
- Cambiar el **filtro de cabina** (lección [18.5](#/leccion/18.5)): un filtro tapado reduce el aire y da mal olor.
- Usar el A/C al menos 10 minutos cada semana, incluso en invierno, para lubricar los sellos del compresor.
- Mantener limpio el frente del condensador.
- El agua que gotea bajo el carro con el A/C encendido es **normal** (condensación del evaporador).

## Lo que es del taller 🔴
El gas refrigerante está a **alta presión** (más de 15 bar en el lado alto), puede causar **quemaduras por congelación** en la piel y los ojos, y por ley en muchos países debe recuperarse con equipo especial (no se puede liberar a la atmósfera). La carga, la búsqueda de fugas y las reparaciones del circuito son trabajo de un taller certificado.`,
      asi: `Mira por la parrilla: verás **dos radiadores**, uno delante del otro. El de adelante, más delgado, es el **condensador** del A/C. Con el motor encendido y el A/C prendido, observa la polea del **compresor**: su centro (el embrague) gira cuando el A/C está conectado y se queda quieto cuando lo apagas. Bajo el carro, del lado del pasajero, verás gotear agua: es normal.`,
      ej: `**Aire acondicionado que no enfría.** El A/C de Luisa echa aire, pero no frío. Revisa: el ventilador funciona, el filtro de cabina está razonable, pero el centro de la polea del compresor **no gira** al encender el A/C. Puede ser falta de gas (el sistema no deja conectar el compresor con presión baja para protegerlo), un fusible, un relevador o el embrague. En el taller encuentran una fuga pequeña en el condensador (golpeado por una piedra), la reparan, hacen vacío y cargan el gas con la cantidad exacta.`,
      prac: { s:"v", t:"Comprueba la calefacción y el aire acondicionado", tiempo:"15 min", h:"Tu carro, un termómetro de cocina (opcional).", seg:"Manos lejos de la banda y del ventilador con el motor encendido.", pasos:["Con el motor caliente, pon la calefacción al máximo y comprueba que sale aire caliente.", "Enciende el A/C y observa si el centro de la polea del compresor gira.", "Si tienes termómetro, mide el aire en la salida central: con el A/C funcionando bien, suele salir unos 15–20 °C más frío que el aire exterior.", "Comprueba que gotee agua bajo el carro después de unos minutos."], obs:"La calefacción calienta, el compresor se conecta y el aire sale frío.", alt:"Describe el ciclo del A/C dibujando sus cinco componentes.", },
      mitos: ["«Las latas de recarga de gas del supermercado arreglan el A/C.» Si hay una fuga, el gas se vuelve a perder; con exceso de gas el sistema enfría peor y puede dañar el compresor.", "«El A/C solo sirve en verano.» Desempaña los vidrios muy rápido porque seca el aire, y conviene usarlo un poco todo el año.", "«La calefacción gasta mucha gasolina.» Usa calor sobrante; solo el ventilador consume un poco."],
      taller: `Lleva el A/C a un taller certificado si no enfría, hace ruidos al encenderlo o huele mal aunque cambiaste el filtro de cabina (puede haber hongos en el evaporador: hay limpiezas específicas). No abras ninguna conexión del circuito: el gas a presión es 🔴.`,
      res: ["La calefacción usa el calor sobrante del motor con el núcleo de calefacción.", "El A/C saca el calor de la cabina con un gas que circula en un circuito cerrado.", "Compresor, condensador, válvula de expansión y evaporador forman el ciclo.", "El A/C gasta entre 2 y 7 HP del motor.", "El dueño cambia el filtro de cabina; el circuito del gas es trabajo de taller."],
      q: [
        { t:"om", p:"¿De dónde viene el calor de la calefacción en un carro de combustión?", o:["Del refrigerante caliente del motor", "De una resistencia eléctrica grande", "Del escape directamente", "Del aire acondicionado"], c:0, e:"Pasa por el núcleo de la calefacción." },
        { t:"om", p:"¿Qué componente del A/C está delante del radiador del motor?", o:["El condensador", "El evaporador", "El compresor", "La válvula de expansión"], c:0, e:"Allí el gas suelta el calor y se condensa." },
        { t:"vf", p:"Que gotee agua bajo el carro con el A/C encendido es normal.", c:true, e:"Es la condensación del evaporador." },
        { t:"om", p:"¿Por qué el A/C desempaña los vidrios rápidamente?", o:["Porque seca el aire", "Porque calienta los vidrios", "Porque limpia el polvo", "No los desempaña"], c:0, e:"El evaporador condensa la humedad del aire." },
        { t:"om", p:"¿Quién debe cargar o reparar el circuito del gas del A/C?", o:["Un taller certificado con equipo de recuperación", "Cualquiera con una lata del supermercado", "El dueño con una llave", "No necesita mantenimiento"], c:0, e:"Es gas a alta presión y su manejo está regulado: 🔴." }
      ]
    }
  ]
});
