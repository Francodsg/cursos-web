// M4. El motor de combustión II: tipos de motor
registrarModulo({
  id: "m4", n: 4, nivel: 1, t: "El motor de combustión II: tipos de motor", quizMin: 30, quizN: 20, gen: ["cilindrada"],
  obj: "Comparar configuraciones, motores de gasolina y diésel, y otros tipos de motor y de combustible.",
  acts: ["Identificar la configuración y el combustible de tu motor con el manual o la ficha técnica (lección 4.1).", "Comparar dos fichas técnicas, una de gasolina y una de diésel, y decidir cuál conviene para tres usos distintos (lección 4.5).", "Observar en la simulación [S4](#/simulacion/S4) el orden de encendido de un 4 en línea, un V6 y un V8."],
  sims: ["S3", "S4"], calcs: ["C1", "C3", "C6"],
  eval: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %. Al aprobar M1 a M4 obtienes el **certificado del Nivel 1**.",
  extra: [
    { t:"rel", p:"Relaciona cada motor con su característica:", pares:[["Diésel", "Encendido por compresión"], ["Wankel", "Rotor triangular"], ["Dos tiempos", "Una explosión por vuelta en cada cilindro"], ["Bóxer", "Cilindros opuestos y horizontales"]], e:"Cada tipo de motor resuelve el ciclo de una forma distinta.", lec:"4.1" },
    { t:"om", p:"¿Qué combustible puede usar un motor «flex»?", o:["Gasolina, etanol o cualquier mezcla de ambos", "Solo diésel", "Solo hidrógeno", "Solo gas LP"], c:0, e:"Un sensor detecta la mezcla y la ECU ajusta la inyección.", lec:"4.9" }
  ],
  lecciones: [
    {
      id: "4.1", e: true, t: "Configuraciones del motor", min: 40,
      d: "En línea, V, bóxer y W; ventajas, tamaño, vibración y dónde se usan.",
      preg: "¿Por qué casi todos los compactos tienen 4 cilindros en fila, pero las pickups grandes tienen un V8?",
      obj: ["Distinguir las configuraciones más comunes.", "Comparar sus ventajas e inconvenientes.", "Relacionar cada configuración con el tipo de vehículo."],
      txt: `La **configuración** describe cómo están acomodados los cilindros. Influye en el tamaño del motor, su peso, su suavidad, su costo y hasta en cómo suena.

## En línea (L)
Todos los cilindros en una sola fila, de pie. Se nombran **L3, L4, L5, L6**.
- **Ventajas:** sencillo, barato, una sola cabeza, fácil de reparar. El **L6** es uno de los motores más suaves que existen, porque sus fuerzas se equilibran solas.
- **Inconvenientes:** se vuelve largo con muchos cilindros; un L6 no cabe atravesado en un carro pequeño.
- **Dónde:** el L4 está en la mayoría de los carros del mundo; el L3 en compactos y motores turbo pequeños; el L6 en pickups clásicas, camiones y algunos carros de lujo.

## En V
Dos filas (bancos) de cilindros que forman una «V», unidas por un solo cigüeñal. Lo más común es **V6** y **V8** (también V10 y V12).
- **Ventajas:** muy compacto en longitud: un V8 ocupa casi lo mismo que un L4. Mucha cilindrada en poco espacio.
- **Inconvenientes:** dos cabezas, más piezas, más caro y más ancho.
- **Dónde:** pickups y SUV grandes, deportivos, carros de lujo. El V8 de varillas (OHV) es el símbolo de las pickups y los «muscle cars» estadounidenses.

## Bóxer (opuestos)
Los cilindros están **acostados** a cada lado del cigüeñal, y los pistones de cada par se mueven **en direcciones opuestas**, como boxeadores dando golpes. Se usan bóxer de 4 y de 6.
- **Ventajas:** centro de gravedad muy bajo y buen equilibrio natural.
- **Inconvenientes:** muy ancho; cambiar las bujías puede ser laborioso.
- **Dónde:** algunas marcas japonesas y alemanas, y el clásico escarabajo de Volkswagen (con aire).

## W y otros
El **W** son, en esencia, dos motores en V pequeños unidos: muy compacto para 12 o 16 cilindros, pero muy complejo. Se usa en autos de lujo y superdeportivos. Existen también los motores **VR** (V muy cerrada con una sola cabeza).

## Posición en el carro
- **Transversal:** atravesado, típico de tracción delantera.
- **Longitudinal:** a lo largo, típico de tracción trasera y 4x4.

> **Idea clave:** en línea = sencillo; en V = compacto para muchos cilindros; bóxer = bajo y equilibrado.`,
      asi: `Abre el cofre y mira la tapa de punterías. Si hay **una sola** tapa alargada, tu motor es en línea. Si hay **dos** tapas que forman una V (una a cada lado), es en V. Si el motor es muy plano, ancho y con las bujías a los costados, es bóxer. Cuenta las bobinas para saber los cilindros.`,
      ej: `**Elegir la configuración por el espacio.** Un fabricante quiere 3,5 L en un sedán de tracción delantera. Un L6 de 3,5 L mide unos 75 cm de largo y no cabe atravesado entre las salpicaderas. Un V6 de la misma cilindrada mide unos 50 cm: cabe transversal sin problema. Por eso los sedanes grandes de tracción delantera usan V6, y las pickups de tracción trasera pueden usar tanto L6 como V8 longitudinales.`,
      prac: { s:"v", t:"Identifica la configuración de tu motor", tiempo:"10 min", h:"Manual o ficha técnica, lámpara.", seg:"Motor frío y apagado.", pasos:["Abre el cofre y cuenta las tapas de punterías y las bobinas o cables de bujía.", "Decide si es en línea, en V o bóxer, y si está transversal o longitudinal.", "Confírmalo en la ficha técnica.", "Observa en la simulación [S4](#/simulacion/S4) cómo enciende un motor como el tuyo."], obs:"Sabes la configuración, el número de cilindros y la posición de tu motor.", sim:"S4" },
      mitos: ["«Un V8 siempre es más potente que un L4.» Un L4 turbo moderno puede dar más potencia que un V8 antiguo.", "«Los motores en línea vibran mucho.» El L6 es de los más suaves; el L4 sí tiene vibraciones que se compensan con ejes de balance.", "«El bóxer es lo mismo que un V de 180°.» Se parecen por fuera, pero en el bóxer cada pistón tiene su propio codo del cigüeñal."],
      taller: `En los motores en V y bóxer, algunos trabajos sencillos en un L4 (cambiar bujías, la tapa de punterías del banco trasero) requieren desmontar más piezas. Pide el presupuesto sabiendo cuántas horas de mano de obra implica.`,
      res: ["En línea: cilindros en fila; sencillo y barato.", "En V: dos bancos; compacto con muchos cilindros.", "Bóxer: cilindros opuestos; bajo y equilibrado.", "El L6 es muy suave por naturaleza.", "Transversal en tracción delantera; longitudinal en trasera y 4x4."],
      q: [
        { t:"om", p:"¿Qué configuración tiene los cilindros acostados y opuestos?", o:["Bóxer", "En línea", "En V", "W"], c:0, e:"Los pistones de cada par se mueven en direcciones opuestas." },
        { t:"om", p:"¿Por qué un V6 cabe atravesado donde un L6 no?", o:["Porque es mucho más corto", "Porque es más ligero", "Porque tiene menos cilindros", "Porque no tiene cigüeñal"], c:0, e:"Los dos bancos reducen la longitud del motor." },
        { t:"vf", p:"Un motor con dos tapas de punterías formando una V es un motor en V.", c:true, e:"Cada banco tiene su propia cabeza y tapa." },
        { t:"om", p:"¿Cuál es la configuración más común en los carros del mundo?", o:["4 en línea", "V12", "W16", "Rotativo"], c:0, e:"Es sencilla, barata y compacta." },
        { t:"om", p:"Un motor longitudinal está…", o:["A lo largo del carro", "Atravesado", "Bajo el piso trasero", "En el techo"], c:0, e:"Es lo típico en tracción trasera y 4x4." }
      ]
    },
    {
      id: "4.2", t: "Cilindros, orden de encendido y balance", min: 35,
      d: "3, 4, 6 y 8 cilindros; orden 1-3-4-2; ejes de balance; por qué suena distinto un V8.",
      preg: "Si un motor de 4 cilindros enciende sus cilindros en orden 1, 2, 3, 4, ¿qué crees que pasaría?",
      obj: ["Explicar qué es el orden de encendido y por qué no es consecutivo.", "Relacionar el número de cilindros con la suavidad.", "Explicar para qué sirven los ejes de balance."],
      txt: `## El orden de encendido
Los cilindros se numeran (normalmente desde el frente del motor, donde está la banda), pero **no encienden en orden numérico**. El **orden de encendido** se elige para repartir los esfuerzos a lo largo del cigüeñal y que el motor no se «tuerza» ni vibre.

| Motor | Orden típico |
|---|---|
| 3 en línea | 1-2-3 |
| 4 en línea | **1-3-4-2** (a veces 1-2-4-3) |
| 6 en línea | 1-5-3-6-2-4 |
| V6 | 1-2-3-4-5-6 en muchos V6 de 60° (varía según el fabricante) |
| V8 clásico de pickup | 1-8-4-3-6-5-7-2 |
| Bóxer de 4 | 1-3-2-4 |

Es importante en el taller: si se conectan los cables de bujía en el orden equivocado (en motores con distribuidor), el motor no arranca o funciona muy mal.

## Explosiones por vuelta
En un motor de 4 tiempos, cada cilindro explota una vez cada **720°** (dos vueltas). Con más cilindros, las explosiones están más juntas:
- **4 cilindros:** una cada 180°.
- **6 cilindros:** una cada 120°.
- **8 cilindros:** una cada 90°.
Más explosiones por vuelta = **giro más suave** y entrega de par más continua.

## Vibraciones y balance
Las piezas que suben y bajan (pistones y bielas) generan fuerzas que el cigüeñal no siempre puede compensar:
- El **L4** tiene una vibración «secundaria» que aumenta con las rpm. Muchos L4 de más de 2 L usan **ejes de balance**: dos ejes con contrapesos que giran al doble de las rpm y anulan esa vibración.
- El **L3** tiene un cabeceo característico; se compensa con contrapesos y soportes de motor especiales. Por eso un 3 cilindros vibra un poco más en ralentí.
- El **L6** y el **V12** están **perfectamente equilibrados** por su propia geometría.
- El **V8 de cigüeñal en cruz** (el de las pickups y los muscle cars) se equilibra con contrapesos y produce ese sonido grave e irregular tan famoso, porque los dos bancos no alternan sus escapes.

## Los soportes del motor
El motor no va atornillado directo al chasis: descansa sobre **soportes de goma** (a veces con aceite) que absorben las vibraciones. Cuando un soporte se rompe, el motor se mueve demasiado: golpes al arrancar, al meter reversa o al cambiar de marcha, y más vibración en ralentí.`,
      asi: `Con el motor en ralentí, apoya la mano en el volante o en la palanca: notarás una vibración suave. Si es fuerte, irregular o aparece un golpe seco al meter Drive o reversa, revisa los **soportes del motor**. Con el carro estacionado, freno pisado y una persona mirando el motor (con el cofre abierto y a un lado, nunca al frente), al meter Drive o reversa el motor no debería moverse más de 1 o 2 cm.`,
      ej: `**Un cable equivocado.** Pablo cambia los cables de bujía de su pickup clásica V8 con distribuidor, pero los quita todos a la vez. Al conectarlos de nuevo, intercambia los de los cilindros 5 y 7. El motor arranca, pero tiembla y explota en el escape: dos cilindros reciben la chispa en el tiempo de escape en lugar del de compresión. La lección: **cambia los cables uno por uno** o marca cada uno antes de quitarlo, y consulta el orden de encendido (1-8-4-3-6-5-7-2) grabado en el múltiple o en el manual.`,
      prac: { s:"v", t:"Observa el orden de encendido y revisa los soportes", tiempo:"15 min", h:"La simulación S4, un ayudante.", seg:"Freno de mano y freno de servicio pisados; el observador a un lado del carro, nunca enfrente.", pasos:["En la simulación [S4](#/simulacion/S4), compara un L4, un L6 y un V8; anota sus órdenes de encendido.", "Busca el orden de encendido de tu motor en el manual.", "Con el carro encendido, el freno pisado y alguien observando desde un lado, mete Drive y reversa (o suelta el embrague en primera muy suave sin avanzar) y observa cuánto se mueve el motor."], obs:"El motor se mueve poco y sin golpes; si se mueve mucho, un soporte puede estar roto.", alt:"Haz solo la parte de la simulación.", sim:"S4" },
      mitos: ["«Los cilindros encienden en orden 1-2-3-4.» Casi nunca: el orden se elige para repartir esfuerzos.", "«Un 3 cilindros es un motor de mala calidad.» Es un diseño eficiente; vibra un poco más, pero los fabricantes lo compensan.", "«Un V8 suena así por el escape deportivo.» El sonido característico viene sobre todo del cigüeñal en cruz y del orden de encendido."],
      taller: `Si sientes golpes al arrancar, al cambiar de marcha o vibración excesiva en ralentí, revisa los soportes del motor y de la transmisión. Un soporte roto no es urgente como un freno, pero con el tiempo daña mangueras, escape y flechas.`,
      res: ["El orden de encendido reparte los esfuerzos; en un L4 suele ser 1-3-4-2.", "Más cilindros significa explosiones más juntas y giro más suave.", "El L4 usa ejes de balance; el L6 está equilibrado por su geometría.", "El sonido del V8 clásico viene de su cigüeñal en cruz.", "Los soportes de goma absorben las vibraciones del motor."],
      q: [
        { t:"om", p:"¿Cuál es el orden de encendido más común en un 4 en línea?", o:["1-3-4-2", "1-2-3-4", "4-3-2-1", "1-4-2-3"], c:0, e:"Reparte los esfuerzos a lo largo del cigüeñal." },
        { t:"num", p:"En un motor de 6 cilindros y 4 tiempos, ¿cada cuántos grados de giro del cigüeñal hay una explosión?", r:120, tol:0.01, u:"°", e:"720° / 6 = 120°." },
        { t:"vf", p:"El 6 en línea está equilibrado de forma natural por su geometría.", c:true, e:"Por eso es uno de los motores más suaves." },
        { t:"om", p:"¿Para qué sirven los ejes de balance?", o:["Para anular vibraciones del motor", "Para mover las ruedas", "Para enfriar el aceite", "Para abrir las válvulas"], c:0, e:"Giran con contrapesos que compensan las fuerzas de los pistones." },
        { t:"om", p:"Un golpe seco al meter reversa puede indicar…", o:["Un soporte de motor roto", "Llantas nuevas", "Aceite recién cambiado", "Batería cargada"], c:0, e:"El motor se mueve más de la cuenta." }
      ]
    },
    {
      id: "4.3", e: true, t: "El motor de gasolina en detalle", min: 35,
      d: "Encendido por chispa, mezcla controlada por mariposa, rango de rpm y usos.",
      preg: "¿Por qué el motor de gasolina necesita bujías y el diésel no?",
      obj: ["Describir las características del motor de gasolina.", "Explicar cómo se controla su potencia.", "Identificar sus ventajas y desventajas."],
      txt: `El motor de gasolina sigue el **ciclo Otto** que viste en la lección [3.4](#/leccion/3.4). Sus rasgos principales son tres.

## 1. Encendido por chispa
La gasolina es muy volátil (se evapora con facilidad) y, a la compresión de un motor de gasolina, **no se enciende sola** (o no debería: eso sería detonación). Necesita una **chispa** de la bujía, de 20 000 a 40 000 voltios, en el momento exacto. Por eso hay un sistema de encendido con bobinas (lección [6.1](#/leccion/6.1)).

## 2. Mezcla homogénea y control con la mariposa
En la mayoría de los motores de gasolina, el aire y el combustible se mezclan **antes** de la combustión (en el múltiple o dentro del cilindro durante la admisión), en una proporción cercana a 14,7 : 1.

Para controlar la potencia, se controla **cuánto aire entra**: el pedal del acelerador abre una válvula llamada **mariposa** (cuerpo de aceleración). Poco acelerador = mariposa casi cerrada = poco aire = poca potencia. La computadora agrega el combustible justo para ese aire.

La mariposa casi cerrada crea **vacío** en la admisión: el motor tiene que «aspirar» contra esa restricción, lo que se llama **pérdidas de bombeo**. Es una de las razones por las que el motor de gasolina es menos eficiente a carga parcial que el diésel.

## 3. Gira alto
Como la gasolina se quema muy rápido y las piezas pueden ser ligeras (presiones menores que en un diésel), el motor de gasolina **gira alto**: 6000–7000 rpm es normal y algunos deportivos pasan de 8000.

## Ventajas
- Más ligero y barato de fabricar que un diésel de la misma potencia.
- Más silencioso y con menos vibración.
- Gira alto: buena potencia por litro.
- Emisiones fáciles de limpiar con un catalizador de tres vías.
- Arranca bien en frío.

## Desventajas
- Menos eficiente: consume más que un diésel equivalente, sobre todo con carga.
- Menos par a bajas rpm (aunque el turbo moderno lo compensa).

## Inyección directa
Muchos motores modernos de gasolina inyectan el combustible **dentro del cilindro** a alta presión (100–350 bar). Permite más compresión, menos detonación y menos consumo, pero tiende a acumular **carbón en las válvulas de admisión**, porque el combustible ya no las «lava» (lección [5.3](#/leccion/5.3)).`,
      asi: `Busca el **cuerpo de aceleración** de tu carro: es la pieza donde termina el ducto que viene del filtro de aire y empieza el múltiple de admisión. Tiene un conector eléctrico (mariposa electrónica) o un cable que viene del pedal (en carros más antiguos). Con el motor **apagado**, si es de cable, puedes ver cómo se mueve la mariposa al pisar el acelerador.`,
      ej: `**Por qué gasta tanto en ciudad.** En ciudad, a 40 km/h, un motor de 2 L necesita muy poca potencia (unos 5 kW). La mariposa va casi cerrada, el motor pelea contra el vacío y su eficiencia baja a un 15–20 %. En carretera a 90 km/h necesita unos 15 kW, la mariposa va más abierta y la eficiencia sube a un 25–30 %. Por eso un carro de gasolina puede hacer 9 km/L en ciudad y 15 km/L en carretera, mientras que en un diésel la diferencia es menor.`,
      prac: { s:"v", t:"Localiza el cuerpo de aceleración", tiempo:"10 min", h:"Lámpara.", seg:"Motor apagado y frío, llave fuera.", pasos:["Sigue el ducto desde la caja del filtro de aire hasta el motor.", "Identifica el cuerpo de aceleración y si es de cable o electrónico.", "Si es de cable, con el motor apagado, pide a alguien que pise el acelerador y observa la mariposa."], obs:"La mariposa se abre al pisar el acelerador y se cierra sola al soltarlo.", alt:"Observa en la simulación [S7](#/simulacion/S7) cómo cambia el aire con el acelerador.", sim:"S7" },
      mitos: ["«El motor de gasolina no sirve para trabajo pesado.» Los V8 de gasolina han movido pickups de trabajo durante décadas; gastan más que un diésel con carga, pero son más baratos de mantener.", "«Acelerar a fondo un momento ayuda a limpiar el motor.» Usar el motor en todo su rango de vez en cuando ayuda; los acelerones en frío lo dañan.", "«Los motores de gasolina no tienen par.» Tienen menos a bajas rpm que un diésel, pero los turbo modernos tienen mucho par desde 1500 rpm."],
      taller: `Un ralentí inestable, tirones al acelerar o el carro que se apaga al soltar el acelerador pueden indicar un cuerpo de aceleración sucio o una falla del sensor de posición de la mariposa. La limpieza es un trabajo sencillo en el taller; en mariposas electrónicas, a veces hay que hacer una «reprogramación» con escáner.`,
      res: ["El motor de gasolina se enciende por chispa.", "La potencia se controla con la mariposa, que regula el aire.", "La mariposa casi cerrada causa pérdidas de bombeo a carga parcial.", "Gira alto y es más ligero, barato y silencioso que un diésel.", "La inyección directa mejora la eficiencia, pero acumula carbón en las válvulas."],
      q: [
        { t:"om", p:"¿Cómo se enciende la mezcla en un motor de gasolina?", o:["Con la chispa de la bujía", "Por compresión", "Con una llama piloto", "Con el escape"], c:0, e:"La gasolina no debe encenderse sola a la compresión de este motor." },
        { t:"om", p:"¿Qué controla el pedal del acelerador en un motor de gasolina?", o:["La apertura de la mariposa (cuánto aire entra)", "La cantidad de aceite", "La presión de las llantas", "La batería"], c:0, e:"La ECU añade el combustible justo para ese aire." },
        { t:"vf", p:"Los motores de gasolina suelen girar a más rpm que los diésel.", c:true, e:"6000–7000 rpm es normal en gasolina; los diésel rara vez pasan de 4500–5000." },
        { t:"om", p:"¿Qué inconveniente tiene la inyección directa de gasolina?", o:["Acumula carbón en las válvulas de admisión", "No funciona en frío", "No usa bujías", "Gasta más que la inyección indirecta"], c:0, e:"El combustible ya no pasa por las válvulas y no las limpia." },
        { t:"om", p:"¿Por qué un motor de gasolina gasta proporcionalmente más en ciudad?", o:["Por las pérdidas de bombeo con la mariposa casi cerrada", "Porque las llantas giran más", "Porque el aire es más caro", "No gasta más"], c:0, e:"Además, el tráfico obliga a acelerar y frenar mucho." }
      ]
    },
    {
      id: "4.4", e: true, t: "El motor diésel", min: 45,
      d: "Encendido por compresión, inyección directa a alta presión, bujías incandescentes, sin mariposa y par a bajas rpm.",
      preg: "En un diésel no hay chispa. Entonces, ¿qué enciende el combustible?",
      obj: ["Explicar el encendido por compresión.", "Describir las piezas propias del diésel.", "Explicar por qué es más eficiente y tiene tanto par."],
      txt: `[Rudolf Diesel](#/personajes/diesel) buscaba en la década de 1890 un motor mucho más eficiente que las máquinas de vapor. Su idea: **comprimir tanto el aire** que se caliente lo suficiente para encender el combustible por sí solo, sin chispa.

## Cómo funciona
También es un motor de **cuatro tiempos**, pero con diferencias clave:
1. **Admisión:** entra **solo aire**, sin combustible y casi sin restricción (no hay mariposa o va siempre abierta).
2. **Compresión:** el aire se comprime **15 a 22 veces**. Al comprimirse, se calienta a **500–800 °C**, como se calienta una bomba de bicicleta al inflar.
3. **Inyección y combustión:** cerca del PMS, un **inyector** rocía el diésel a presiones de **1500 a 2500 bar** en gotas finísimas. Al tocar el aire tan caliente, se enciende solo. Los gases empujan el pistón.
4. **Escape:** igual que en gasolina.

Compruébalo en la simulación [S3](#/simulacion/S3): con compresión de diésel, el aire supera la temperatura de autoencendido.

## Cómo se controla la potencia
No se controla el aire, sino **cuánto combustible se inyecta**. El motor siempre aspira todo el aire que puede y la mezcla es casi siempre **pobre** (sobra aire). Sin mariposa no hay pérdidas de bombeo: esa es una de las razones de su eficiencia.

## Las piezas propias del diésel
- **Bujías incandescentes (de precalentamiento):** no dan chispa; son resistencias que se ponen al rojo en cada cilindro para ayudar a arrancar en frío. El testigo de una **espiral** en el tablero indica que se están calentando: espera a que se apague antes de dar marcha.
- **Inyectores de alta presión** y una **bomba de alta presión** o **riel común** (*common rail*) (lección [5.4](#/leccion/5.4)).
- **Bloque, pistones y bielas más robustos**, porque las presiones de combustión llegan a 150–200 bar.
- **Turbo**: casi todos los diésel modernos lo llevan.
- **Sistemas de emisiones** propios: filtro de partículas (DPF) y SCR con urea (lección [8.5](#/leccion/8.5)).

## Por qué tiene tanto par y es eficiente
- Su **alta compresión** extrae más trabajo del calor (eficiencia de 35–45 % en carros y camiones).
- El diésel tiene unos **10–15 % más de energía por litro** que la gasolina.
- Su combustión es más lenta y su carrera larga: empuja con mucha fuerza a **bajas rpm**, pero no gira tan alto (4000–5000 rpm como máximo).

## Cuidados especiales
- **Nunca** cargar gasolina en un diésel (ni al revés): la gasolina no lubrica la bomba de alta presión y puede destruirla en minutos. Si te equivocas, **no arranques el motor**: hay que vaciar el tanque.
- Combustible limpio y **filtro de combustible** con separador de agua: el agua destruye los inyectores.
- Respetar el uso del filtro de partículas (necesita viajes largos de vez en cuando para regenerarse).`,
      asi: `Si tu carro o el de alguien cercano es diésel, al girar la llave verás el testigo de la **espiral** (bujías incandescentes) unos segundos antes de arrancar. El tapón del tanque suele ser negro o verde y dice «Diesel» o «Diésel». En el compartimento del motor, el filtro de combustible suele tener un purgador de agua abajo.`,
      ej: `**¿Cuánto más rinde un diésel?** Una pickup de gasolina 2,7 L rinde 8 km/L y la misma pickup con diésel 2,4 L rinde 11 km/L. En 25 000 km al año:
- Gasolina: 25 000 / 8 = **3125 L**.
- Diésel: 25 000 / 11 = **2273 L**.
El diésel gasta unos 850 L menos al año. Si el diésel cuesta lo mismo por litro, el ahorro es grande; pero el diésel suele costar más al comprar el vehículo y su mantenimiento (filtros, inyectores, DPF) puede ser más caro. La [calculadora C10](#/calculadora/C10) te ayuda a compararlos completos.`,
      prac: { s:"v", t:"Compara el encendido en la simulación", tiempo:"15 min", h:"La simulación S3.", pasos:["Abre la simulación [S3](#/simulacion/S3).", "Sube la relación de compresión de 8 a 22 y anota la temperatura del aire en 10, 14, 18 y 22.", "Marca a partir de qué relación el combustible se enciende solo.", "Explica por qué un diésel necesita bujías incandescentes en frío."], obs:"Por encima de unos 15–16 : 1 el aire supera la temperatura de autoencendido del diésel.", sim:"S3" },
      mitos: ["«El diésel es sucio por naturaleza.» Los diésel modernos con DPF y SCR emiten muy pocas partículas y NOx; los antiguos sí humeaban mucho.", "«Un diésel dura para siempre sin mantenimiento.» Dura mucho si se cuidan el combustible, los filtros y el aceite; los inyectores y la bomba son caros.", "«Se puede poner un poco de gasolina al diésel para que arranque en frío.» Puede dañar la bomba y los inyectores."],
      taller: `Si cargaste el combustible equivocado, **no arranques** y llama a asistencia: hay que vaciar el tanque. Acude también si un diésel arranca mal en frío (bujías incandescentes), echa humo negro abundante (inyectores, turbo, filtro de aire) o se enciende el testigo del filtro de partículas.`,
      res: ["El diésel comprime solo aire 15–22 veces hasta 500–800 °C.", "El combustible se inyecta a alta presión y se enciende solo.", "La potencia se controla con la cantidad de combustible, no con el aire.", "Es más eficiente y tiene más par a bajas rpm, pero gira menos.", "Nunca cargues gasolina en un diésel: destruye la bomba."],
      q: [
        { t:"om", p:"¿Qué enciende el combustible en un diésel?", o:["El calor del aire muy comprimido", "La chispa de una bujía", "Una llama piloto", "La batería"], c:0, e:"Es encendido por compresión." },
        { t:"om", p:"¿Para qué sirven las bujías incandescentes?", o:["Para calentar la cámara y ayudar a arrancar en frío", "Para dar la chispa en cada ciclo", "Para medir la temperatura", "Para cargar la batería"], c:0, e:"Se ponen al rojo antes del arranque." },
        { t:"vf", p:"En un diésel, el acelerador controla principalmente la cantidad de combustible inyectado.", c:true, e:"El motor aspira siempre todo el aire que puede." },
        { t:"om", p:"Cargaste gasolina por error en un diésel. ¿Qué haces?", o:["No arrancar el motor y pedir que vacíen el tanque", "Arrancar y manejar rápido para quemarla", "Agregar aceite al tanque", "Llenar con más diésel y seguir"], c:0, e:"La gasolina no lubrica la bomba de alta presión.", critica:true },
        { t:"om", p:"¿A qué presión inyecta aproximadamente un diésel moderno de riel común?", o:["1500–2500 bar", "3 bar", "30 psi", "1 bar"], c:0, e:"Las presiones tan altas pulverizan finísimo el combustible." }
      ]
    },
    {
      id: "4.5", e: true, t: "Gasolina frente a diésel", min: 35,
      d: "Tabla comparativa de par, consumo, costo, mantenimiento, ruido, emisiones y uso ideal.",
      preg: "Vas a comprar una pickup y te ofrecen la misma en gasolina o en diésel, con 15 % de diferencia de precio. ¿Cuál te conviene?",
      obj: ["Comparar los dos tipos de motor en varios criterios.", "Elegir el motor adecuado para un uso concreto.", "Considerar el costo total, no solo el consumo."],
      txt: `No hay un motor «mejor» en todo: cada uno gana en cosas distintas.

| Criterio | Gasolina | Diésel |
|---|---|---|
| **Encendido** | Chispa | Compresión |
| **Compresión** | 9–13 : 1 | 15–22 : 1 |
| **Par a bajas rpm** | Menor (salvo turbo) | **Muy alto** |
| **rpm máximas** | **6000–8000** | 4000–5000 |
| **Eficiencia** | 25–35 % | **35–45 %** |
| **Consumo** | Mayor | **15–30 % menor** |
| **Precio del vehículo** | **Menor** | Mayor |
| **Mantenimiento** | **Más sencillo y barato** | Filtros, inyectores, DPF y AdBlue más caros |
| **Ruido y vibración** | **Menor** | Mayor (menos en los modernos) |
| **Arranque en frío extremo** | **Mejor** | Necesita precalentamiento; el diésel se espesa con el frío |
| **Emisiones** | Más CO₂ por km | Menos CO₂, pero más NOx y partículas (controlados con DPF y SCR) |
| **Remolque y carga** | Bien | **Excelente** |
| **Viajes cortos en ciudad** | **Mejor** | El filtro de partículas sufre si no se calienta bien |
| **Vida útil del motor** | Larga | **Muy larga** (bien mantenido) |

## ¿Cuándo conviene cada uno?
**Diésel**, si:
- Recorres **muchos kilómetros al año** (más de 20 000–25 000), sobre todo en carretera.
- **Remolcas** o llevas **carga pesada** con frecuencia.
- Usas el vehículo para **trabajo** (pickup, van de reparto, taxi en carretera).

**Gasolina**, si:
- Recorres **pocos kilómetros** o haces sobre todo **viajes cortos en ciudad**.
- Quieres un vehículo más barato de comprar y de mantener.
- Valoras el silencio y la respuesta a altas rpm.

## No olvides el precio del combustible
En algunos países el diésel es más barato que la gasolina; en otros, más caro. Esa diferencia puede cambiar por completo la cuenta. Haz siempre los números con tus precios reales.

## Y piensa en el futuro
Algunas ciudades restringen la circulación de diésel antiguos por contaminación. Antes de comprar un diésel usado, revisa su **norma de emisiones** y si en tu ciudad hay zonas de bajas emisiones.`,
      asi: `Mira la ficha técnica de dos versiones del mismo modelo (gasolina y diésel) en la página de un fabricante: compara potencia, par, rpm del par máximo, consumo combinado y precio. Verás casi siempre que el diésel tiene **mucho más par**, una potencia parecida o menor y un consumo menor.`,
      ej: `**Hacer los números.** Pickup gasolina: precio 600 000; 8 km/L. Pickup diésel: precio 690 000 (+15 %); 11 km/L. Ambos combustibles cuestan 25 por litro. Uso: 30 000 km al año durante 5 años. El mantenimiento del diésel cuesta 4 000 más al año.
1. Combustible gasolina: 150 000 km / 8 × 25 = **468 750**.
2. Combustible diésel: 150 000 / 11 × 25 = **340 909**.
3. Ahorro de combustible con diésel: **127 841**.
4. Costo extra del diésel: 90 000 (compra) + 20 000 (mantenimiento) = **110 000**.
5. Resultado: el diésel ahorra unos **17 800** en 5 años, sin contar que suele revenderse mejor. Con solo 12 000 km al año, en cambio, la gasolina ganaría. Haz tu caso con la [calculadora C10](#/calculadora/C10).`,
      prac: { s:"v", t:"Decide entre gasolina y diésel con tus números", tiempo:"20 min", h:"Fichas técnicas de un modelo con las dos versiones, la calculadora C10.", pasos:["Anota precio, rendimiento y costo de mantenimiento aproximado de cada versión.", "Estima tus kilómetros al año y los precios de los combustibles en tu país.", "Introduce los datos en la [calculadora C10](#/calculadora/C10) (carro A gasolina, carro B diésel).", "Cambia los kilómetros por año y encuentra a partir de cuántos km conviene el diésel."], obs:"Sabes a partir de qué kilometraje conviene cada motor en tu caso.", calc:"C10" },
      mitos: ["«El diésel siempre ahorra dinero.» Solo si recorres muchos kilómetros; con poco uso, la gasolina suele salir más barata.", "«La gasolina no sirve para remolcar.» Sirve, pero gasta más con carga.", "«Los diésel modernos contaminan igual que los antiguos.» Con DPF y SCR emiten muchísimo menos humo y NOx."],
      taller: `Antes de comprar un diésel usado, haz revisar el estado de los inyectores, el turbo, el filtro de partículas y el sistema de AdBlue (si tiene). Son las reparaciones más caras de un diésel moderno.`,
      res: ["El diésel gana en par, eficiencia, consumo y remolque.", "La gasolina gana en precio, mantenimiento, silencio, rpm y viajes cortos.", "El diésel conviene con muchos km al año o trabajo pesado.", "Haz siempre los números con tus precios de combustible.", "Revisa las normas de emisiones y restricciones de tu ciudad."],
      q: [
        { t:"om", p:"¿Qué motor conviene más para remolcar con frecuencia?", o:["Diésel", "Gasolina", "Dos tiempos", "Rotativo"], c:0, e:"Su par a bajas rpm es muy alto." },
        { t:"om", p:"Recorres 8000 km al año, casi todo en viajes cortos de ciudad. ¿Qué motor conviene?", o:["Gasolina", "Diésel", "Da igual", "Ninguno"], c:0, e:"Con poco uso, el ahorro del diésel no compensa su costo y el DPF sufre." },
        { t:"vf", p:"Un diésel suele girar a menos rpm máximas que un motor de gasolina.", c:true, e:"4000–5000 rpm frente a 6000–8000." },
        { t:"om", p:"¿Qué sistema del diésel sufre con los viajes cortos?", o:["El filtro de partículas (DPF)", "El volante", "El tapón del tanque", "Las luces"], c:0, e:"Necesita temperatura alta para regenerarse." },
        { t:"num", p:"Con 20 000 km al año, ¿cuántos litros gasta un carro de 10 km/L?", r:2000, tol:0.01, u:"L", e:"20 000 / 10 = 2000 L." }
      ]
    },
    {
      id: "4.6", t: "El motor de 2 tiempos", min: 35,
      d: "Lumbreras, mezcla con aceite; motos, podadoras y por qué casi desapareció en los carros.",
      preg: "Las motosierras y algunas motos llevan gasolina mezclada con aceite. ¿Por qué no los carros?",
      obj: ["Explicar cómo funciona un motor de 2 tiempos.", "Comparar ventajas e inconvenientes con el de 4 tiempos.", "Explicar por qué casi desapareció de los carros."],
      txt: `El motor de **dos tiempos** completa todo el ciclo (admisión, compresión, explosión y escape) en **una sola vuelta** del cigüeñal: dos recorridos del pistón. En lugar de válvulas usa **lumbreras**: agujeros en la pared del cilindro que el propio pistón tapa y destapa al moverse.

## Cómo funciona (versión con cárter de barrido)
1. **Pistón subiendo:** comprime la mezcla en la cámara y, al mismo tiempo, crea vacío debajo, en el **cárter**, que aspira mezcla fresca de aire, gasolina y aceite.
2. **Cerca del PMS:** la bujía enciende la mezcla.
3. **Pistón bajando (trabajo):** los gases empujan el pistón. Al bajar, primero destapa la **lumbrera de escape** y salen los gases; luego destapa la **lumbrera de transferencia** y la mezcla que estaba en el cárter, ahora comprimida por el pistón, entra al cilindro y empuja los últimos gases hacia el escape (**barrido**).

Hay **una explosión por vuelta** en cada cilindro, el doble que en un 4 tiempos.

## Por qué lleva aceite en la gasolina
La mezcla pasa por el cárter, donde están el cigüeñal y la biela, así que no puede haber aceite guardado allí (se quemaría o ensuciaría la mezcla). La solución es mezclar **aceite especial de 2 tiempos** con la gasolina (por ejemplo, 50 : 1) o inyectarlo con una bomba. Ese aceite lubrica al pasar y luego **se quema** en la cámara: de ahí el humo azulado y el olor característico.

## Ventajas
- **Muy sencillo**: pocas piezas, sin válvulas ni árbol de levas.
- **Ligero y potente** para su tamaño: explota el doble de veces.
- Funciona en **cualquier posición** (de lado o de cabeza): ideal para motosierras.

## Inconvenientes
- **Contamina mucho**: quema aceite y parte de la mezcla fresca se escapa por el escape durante el barrido (más HC y humo).
- **Consume más** combustible por la misma razón.
- **Dura menos** y es más ruidoso.

## ¿Por qué ya no está en los carros?
Hubo carros de 2 tiempos famosos a mediados del siglo XX (por ejemplo, algunos sedanes pequeños de Europa del Este y de Escandinavia), pero las **normas de emisiones** de los años setenta en adelante los hicieron inviables. Hoy se usan en motosierras, desbrozadoras, motores fuera de borda pequeños, algunas motos de campo y en **grandes motores diésel de barco** de 2 tiempos, que son de los motores más eficientes del mundo.`,
      asi: `Si tienes una podadora, desbrozadora o motosierra, revisa si es de 2 o de 4 tiempos: si su tanque dice «mezcla 50:1» o «40:1» o lleva un solo tanque para gasolina mezclada, es de 2 tiempos. Las de 4 tiempos tienen una **bayoneta de aceite** aparte, como el carro.`,
      ej: `**Preparar mezcla 50 : 1.** Para 5 litros de gasolina con una relación de 50 : 1 necesitas 5 / 50 = **0,1 L = 100 mL** de aceite de 2 tiempos. Para 40 : 1 serían 5 / 40 = 125 mL. Poco aceite = el motor se «engrana» (se traba por falta de lubricación); demasiado = humo, bujía sucia y carbón. Nunca uses aceite de motor de carro: no está hecho para quemarse.`,
      prac: { s:"v", t:"Compara el número de explosiones", tiempo:"10 min", h:"Papel y lápiz.", pasos:["Calcula cuántas explosiones por minuto hace un motor de 1 cilindro de 2 tiempos a 6000 rpm.", "Haz lo mismo para uno de 4 tiempos.", "Si ves una herramienta de 2 tiempos, lee su etiqueta y calcula cuánto aceite lleva para 1 L de gasolina.", "Explica por qué el de 2 tiempos contamina más."], obs:"El de 2 tiempos hace el doble de explosiones por minuto (6000 frente a 3000).", alt:"Haz solo los cálculos." },
      mitos: ["«Los motores de 2 tiempos son antiguos e inútiles.» Siguen siendo ideales para herramientas portátiles y los diésel de barco de 2 tiempos son de lo más eficiente que existe.", "«Cualquier aceite sirve para la mezcla.» Debe ser aceite específico de 2 tiempos.", "«Más aceite en la mezcla protege más.» Ensucia la bujía, carbona el escape y humea."],
      taller: `Un motor de 2 tiempos que pierde fuerza, humea demasiado o no arranca suele tener la bujía sucia, el filtro de aire tapado, la mezcla equivocada o el escape carbonizado. Si se trabó por falta de aceite, probablemente el cilindro y el pistón estén rayados.`,
      res: ["El 2 tiempos completa el ciclo en una vuelta del cigüeñal.", "Usa lumbreras en el cilindro en lugar de válvulas.", "Lleva aceite mezclado con la gasolina, que se quema.", "Es sencillo y potente para su tamaño, pero contamina y consume más.", "Las normas de emisiones lo sacaron de los carros."],
      q: [
        { t:"om", p:"¿Cuántas vueltas del cigüeñal necesita un ciclo completo en un 2 tiempos?", o:["Una", "Dos", "Cuatro", "Media"], c:0, e:"Hay una explosión por vuelta." },
        { t:"om", p:"¿Por qué el motor de 2 tiempos lleva aceite mezclado con la gasolina?", o:["Porque la mezcla pasa por el cárter y no puede haber aceite guardado allí", "Para que huela mejor", "Para enfriar el escape", "Porque no tiene pistón"], c:0, e:"El aceite lubrica al pasar y luego se quema." },
        { t:"num", p:"¿Cuántos mililitros de aceite necesitas para 2 L de gasolina con mezcla 50 : 1?", r:40, tol:0.01, u:"mL", e:"2000 mL / 50 = 40 mL." },
        { t:"vf", p:"Los motores de 2 tiempos usan lumbreras en lugar de válvulas.", c:true, e:"El pistón tapa y destapa los agujeros del cilindro." },
        { t:"om", p:"¿Por qué desaparecieron de los carros?", o:["Por las normas de emisiones", "Porque eran muy caros", "Porque no tenían potencia", "Porque no existía el aceite"], c:0, e:"Queman aceite y dejan escapar mezcla sin quemar." }
      ]
    },
    {
      id: "4.7", t: "El motor rotativo Wankel", min: 30,
      d: "Rotor triangular, ventajas (suavidad, tamaño) y problemas (sellos de vértice, consumo).",
      preg: "¿Puede funcionar un motor sin pistones que suban y bajen?",
      obj: ["Describir cómo funciona el motor Wankel.", "Explicar sus ventajas y desventajas.", "Conocer dónde se ha usado."],
      txt: `El ingeniero alemán [Felix Wankel](#/personajes/wankel) desarrolló en la década de 1950 un motor **rotativo**: en lugar de pistones que suben y bajan, tiene un **rotor triangular** de lados curvos que gira dentro de una carcasa con forma de óvalo «apretado» en el centro (una figura llamada epitrocoide).

## Cómo funciona
El rotor gira de forma excéntrica sobre un eje (el equivalente al cigüeñal). Sus tres vértices tocan siempre la pared de la carcasa y forman **tres cámaras** que cambian de tamaño al girar. Cada cámara pasa por los cuatro tiempos a medida que el rotor da la vuelta:
1. **Admisión:** la cámara crece frente a la lumbrera de admisión y aspira la mezcla.
2. **Compresión:** al seguir girando, la cámara se achica.
3. **Explosión:** frente a las bujías (suele llevar dos por rotor), la mezcla se enciende y empuja el rotor.
4. **Escape:** la cámara se encoge frente a la lumbrera de escape y expulsa los gases.

Como hay tres cámaras, siempre hay alguna en explosión. El eje gira **tres veces** por cada vuelta del rotor.

## Ventajas
- **Muy compacto y ligero** para su potencia: un motor de 1,3 L de dos rotores cabe en un espacio pequeño.
- **Muy suave**: no hay piezas que suban y bajan, solo giran.
- **Pocas piezas móviles**: no hay válvulas, árbol de levas ni bielas.
- **Gira muy alto** (8000–9000 rpm) con facilidad.

## Desventajas
- **Sellos de vértice:** las tiras que sellan cada vértice del rotor contra la carcasa se desgastan y pierden compresión; es su punto débil.
- **Consume combustible y aceite:** la cámara alargada quema de forma poco eficiente y el motor inyecta aceite para lubricar los sellos.
- **Emisiones** difíciles de controlar.
- Poco par a bajas rpm.

## Dónde se ha usado
Una marca japonesa lo hizo famoso en deportivos durante décadas, y hoy se estudia como **generador** compacto en algunos carros eléctricos de autonomía extendida, donde trabaja a rpm constantes (su mejor condición). También se ha usado en avionetas pequeñas, karts y drones.`,
      asi: `Es muy poco probable que tu carro tenga motor Wankel; pero si ves un deportivo japonés con un motor de «1,3 L» que gira a más de 8000 rpm, probablemente sea rotativo. Fíjate también en la palabra «rotativo» o «rotary» en las fichas técnicas.`,
      ej: `**Comparar tamaños.** Un motor rotativo de dos rotores de 1,3 L puede dar unos 230 HP y pesar unos 110 kg. Un V6 de 3,0 L con potencia parecida puede pesar unos 160–180 kg y ocupar casi el doble de volumen. A cambio, el rotativo puede gastar un 20–30 % más de combustible y requiere vigilar el consumo de aceite, que es normal en él.`,
      prac: { s:"v", t:"Dibuja el ciclo del rotor", tiempo:"15 min", h:"Papel, compás o un objeto redondo, lápiz de colores.", pasos:["Dibuja una carcasa ovalada y un rotor triangular dentro.", "Marca las tres cámaras con colores distintos.", "Dibuja el rotor girando un tercio de vuelta y señala qué tiempo está haciendo cada cámara.", "Compara con el ciclo de un pistón en la simulación [S2](#/simulacion/S2)."], obs:"Cada cámara pasa por los cuatro tiempos en una vuelta del rotor.", sim:"S2" },
      mitos: ["«El Wankel no tiene ciclo de 4 tiempos.» Sí lo tiene: cada cámara hace los cuatro tiempos.", "«Consumir aceite es una falla en el Wankel.» En este motor es normal: el aceite lubrica los sellos de vértice.", "«Es un motor de 2 tiempos.» Su ciclo es de 4 tiempos, aunque usa lumbreras como el de 2."],
      taller: `Un motor rotativo requiere un taller especializado: la medición de compresión es distinta y los sellos de vértice son piezas delicadas. Si piensas comprar un carro con este motor, pide una prueba de compresión específica para rotativos.`,
      res: ["El Wankel usa un rotor triangular en lugar de pistones.", "Sus tres cámaras hacen los cuatro tiempos al girar.", "Es compacto, ligero, suave y gira muy alto.", "Sus puntos débiles son los sellos de vértice y el consumo de combustible y aceite.", "Hoy se estudia como generador en eléctricos de autonomía extendida."],
      q: [
        { t:"om", p:"¿Qué forma tiene el rotor del motor Wankel?", o:["Triangular con lados curvos", "Cuadrada", "Circular", "De hélice"], c:0, e:"Sus tres vértices forman tres cámaras." },
        { t:"om", p:"¿Cuál es el punto débil clásico del Wankel?", o:["Los sellos de vértice", "Las válvulas", "La banda de tiempo", "Las bielas"], c:0, e:"Se desgastan y pierden compresión." },
        { t:"vf", p:"El motor Wankel no tiene válvulas ni árbol de levas.", c:true, e:"Usa lumbreras, como un 2 tiempos." },
        { t:"om", p:"¿Por qué el Wankel es muy suave?", o:["Porque no tiene piezas que suban y bajen", "Porque tiene muchos cilindros", "Porque es de diésel", "Porque gira despacio"], c:0, e:"Todo gira; no hay vaivén de pistones." },
        { t:"om", p:"¿En qué uso moderno puede brillar un Wankel?", o:["Como generador de un eléctrico de autonomía extendida", "En camiones de carga pesada", "En tractores", "En barcos de carga"], c:0, e:"Trabaja a rpm constantes y ocupa poco espacio." }
      ]
    },
    {
      id: "4.8", t: "Aspirado frente a sobrealimentado", min: 30,
      d: "Introducción al turbo y al supercargador; downsizing.",
      preg: "¿Cómo puede un motor de 1,0 L dar la misma potencia que uno de 1,6 L?",
      obj: ["Distinguir motores aspirados y sobrealimentados.", "Explicar la idea de la sobrealimentación.", "Entender el *downsizing* y sus consecuencias."],
      txt: `## Motor aspirado
En un motor **atmosférico** o **aspirado**, el aire entra a los cilindros solo por el vacío que crea el pistón al bajar. Como mucho, puede llenar el cilindro hasta la **presión atmosférica** (y en la práctica, algo menos). La cantidad de aire que entra limita cuánto combustible se puede quemar y, por tanto, la potencia.

## Motor sobrealimentado
Si metes el aire **a presión**, en cada cilindro cabe más aire (más oxígeno) y puedes quemar más combustible: más potencia con la misma cilindrada. Hay dos formas principales:
- **Turbocompresor (turbo):** una turbina movida por los **gases de escape** hace girar un compresor que mete aire a presión. Aprovecha una energía que se iba a perder (lección [5.6](#/leccion/5.6)).
- **Supercargador (compresor mecánico):** un compresor movido por una **banda** desde el cigüeñal. Responde al instante, pero le quita algo de potencia al motor para moverse (lección [5.7](#/leccion/5.7)).

Con una presión de soplado de 1 bar (por encima de la atmosférica), en teoría el cilindro recibe el **doble** de aire. En la práctica, el aire se calienta al comprimirse, por eso se usa un **intercooler** que lo enfría.

## El *downsizing*
Desde hace unos 15 años, muchos fabricantes reemplazaron motores aspirados medianos por motores **más pequeños con turbo**: un 1,0 L de 3 cilindros turbo en lugar de un 1,6 L de 4 cilindros, o un 2,0 L de 4 cilindros turbo en lugar de un V6.

**Ventajas:**
- Menos fricción y peso: en uso normal, **menos consumo**.
- **Mucho par a bajas rpm** gracias al turbo: se siente fuerte en la ciudad.

**Inconvenientes:**
- Si se maneja exigiéndolo siempre, el consumo real puede ser parecido o mayor que el del motor grande.
- Más piezas y más calor: el turbo, el intercooler y las mangueras de presión pueden fallar.
- Más exigente con el **aceite** (calidad y cambios a tiempo) y con la gasolina (octanaje indicado).
- Puede haber un pequeño retraso en la respuesta (*turbo lag*).

| | Aspirado | Turbo (downsizing) |
|---|---|---|
| Respuesta | Inmediata y lineal | Muy fuerte desde bajas rpm, a veces con pequeño retraso |
| Consumo en uso suave | Normal | **Menor** |
| Consumo exigiéndolo | Normal | Puede ser mayor |
| Complejidad | **Menor** | Mayor |
| Cuidados | Normales | Aceite de calidad, calentar y enfriar con cuidado |`,
      asi: `Busca en tu motor un ducto grueso de aluminio o plástico que va del filtro de aire a una pieza metálica con forma de caracol cerca del múltiple de escape (el turbo), y de ahí a un radiador pequeño al frente (el intercooler). Si no hay nada de eso, tu motor es aspirado. La ficha técnica también lo dice: «turbo», «TSI», «TFSI», «EcoBoost», «T» o similares.`,
      ej: `**Más aire, más potencia.** Un motor aspirado de 1,0 L da unos 70 HP. Con un turbo que sopla 1 bar y un intercooler, entra cerca de 1,8 veces más aire (no el doble, por el calor y las pérdidas). Si la potencia crece casi en la misma proporción: 70 × 1,6 a 1,8 ≈ **110–125 HP**, lo mismo que un 1,6 L aspirado. Así es como un motor pequeño iguala a uno grande.`,
      prac: { s:"v", t:"¿Tu motor es aspirado o turbo?", tiempo:"10 min", h:"Ficha técnica, lámpara.", seg:"Motor frío; el turbo puede pasar de 600 °C con el motor caliente.", pasos:["Busca en la ficha técnica si tu motor es turbo.", "Con el motor frío, sigue el ducto de admisión desde el filtro de aire y busca el turbo y el intercooler.", "Si es turbo, anota en [Mi garaje](#/garaje) que necesita aceite de la especificación del manual.", "Observa en la simulación [S6](#/simulacion/S6) cómo sube la presión con las rpm."], obs:"Sabes si tu motor es aspirado o turbo y qué cuidados extra necesita.", sim:"S6" },
      mitos: ["«Los motores turbo duran poco.» Bien mantenidos duran mucho; lo que los mata es el aceite viejo o de mala calidad.", "«El turbo da potencia gratis.» Aprovecha energía del escape, pero también calienta el motor y aumenta los esfuerzos.", "«Hay que dejar el motor turbo en ralentí 5 minutos antes de apagarlo siempre.» Basta con manejar suave el último minuto o dejarlo 30–60 s en ralentí después de exigirlo mucho."],
      taller: `Si notas humo azul, silbidos fuertes, pérdida de potencia o aceite en las mangueras del intercooler, revisa el turbo. Una manguera de presión suelta da un síntoma típico: el carro «no jala» y se enciende el Check Engine.`,
      res: ["Un motor aspirado llena los cilindros solo por el vacío del pistón.", "Un sobrealimentado mete aire a presión para quemar más combustible.", "El turbo usa los gases de escape; el supercargador, una banda.", "El downsizing reemplaza motores grandes por pequeños con turbo.", "Los turbo piden aceite de calidad y cuidados al calentar y enfriar."],
      q: [
        { t:"om", p:"¿Qué mueve al turbocompresor?", o:["Los gases de escape", "Una banda del cigüeñal", "La batería", "El aire acondicionado"], c:0, e:"Aprovecha energía que se perdería por el escape." },
        { t:"om", p:"¿Qué es el downsizing?", o:["Usar motores más pequeños con turbo en lugar de grandes aspirados", "Bajar la suspensión", "Usar llantas más pequeñas", "Quitar cilindros a un motor"], c:0, e:"Busca menos consumo con la misma potencia." },
        { t:"vf", p:"El intercooler enfría el aire comprimido antes de que entre al motor.", c:true, e:"El aire frío es más denso: cabe más en el cilindro." },
        { t:"om", p:"¿Qué cuidado es más importante en un motor turbo?", o:["Usar aceite de la especificación correcta y cambiarlo a tiempo", "Poner gasolina de cualquier octanaje", "No usar nunca el aire acondicionado", "Inflar las llantas al máximo"], c:0, e:"El turbo gira a más de 100 000 rpm lubricado por el aceite del motor." },
        { t:"om", p:"¿Qué ventaja tiene el supercargador frente al turbo?", o:["Responde al instante", "No consume nada de potencia", "Es más silencioso siempre", "No necesita aceite"], c:0, e:"Está unido al cigüeñal por una banda: no espera a que suban los gases." }
      ]
    },
    {
      id: "4.9", t: "Otros combustibles", min: 35,
      d: "Gas LP, gas natural vehicular, etanol y motores flex, biodiésel e hidrógeno de combustión.",
      preg: "En muchos países hay taxis que funcionan con gas. ¿Es el mismo motor que uno de gasolina?",
      obj: ["Conocer los combustibles alternativos más usados.", "Comparar sus ventajas e inconvenientes.", "Reconocer qué cambia en el motor y en la seguridad."],
      txt: `Un motor de chispa puede funcionar con varios combustibles además de la gasolina, con algunas adaptaciones.

## Gas LP (gas licuado de petróleo, autogas)
Es una mezcla de **propano y butano**, la misma familia del gas de cocina. Se guarda **líquido** en un tanque a presión (unos 8–10 bar) y se evapora antes de entrar al motor.
- **Ventajas:** suele ser más barato por litro, quema limpio, menos depósitos en el motor.
- **Inconvenientes:** rinde un 20–30 % menos por litro que la gasolina; el tanque ocupa espacio (a menudo en la cajuela); requiere instalación certificada.
- Muchos carros convertidos son **bicombustible**: arrancan con gasolina y cambian a gas.

## Gas natural vehicular (GNV o GNC)
Es **metano**, el gas natural de las tuberías. Se guarda **comprimido** a unos **200 bar** en cilindros muy resistentes.
- **Ventajas:** muy barato en algunos países, emisiones bajas, octanaje muy alto (más de 120 RON).
- **Inconvenientes:** cilindros pesados y voluminosos, menos autonomía, red de estaciones limitada, algo de pérdida de potencia en motores convertidos.
- Muy usado en taxis, autobuses y flotas en Argentina, Brasil, Colombia, Perú e Italia, entre otros.

## Etanol y motores flex
El **etanol** es alcohol producido a partir de caña, maíz u otras plantas. Casi toda la gasolina del mundo lleva algo de etanol (E5 o E10: 5 o 10 %).
- Los motores **flex** pueden usar **gasolina, etanol puro (E100) o cualquier mezcla**: un sensor o la ECU detecta la mezcla y ajusta la inyección. Son muy comunes en Brasil.
- El etanol tiene **menos energía** (rinde un 25–30 % menos por litro), pero mucho octanaje.
- En motores no preparados, más de un 10–15 % de etanol puede dañar mangueras y sellos.

## Biodiésel
Diésel elaborado con aceites vegetales o grasas. Se mezcla con el diésel normal (B5, B20). Mezclas altas pueden afectar filtros y sellos y espesarse con el frío.

## Hidrógeno de combustión
El hidrógeno puede quemarse en un motor de chispa adaptado y su combustión produce sobre todo **agua** (y algo de NOx). Se almacena a 350–700 bar o líquido a −253 °C, lo que es caro y complejo. Hoy se usa sobre todo en pruebas y vehículos pesados. No confundir con los carros de **celda de combustible**, que usan hidrógeno para producir electricidad (lección [16.1](#/leccion/16.1)).

## La seguridad con gas
- La instalación de LP o GNV debe hacerla un taller **certificado** y revisarse periódicamente (en muchos países es obligatorio).
- El gas LP es **más pesado que el aire**: una fuga se acumula en el piso, en fosas o sótanos. No dejes un carro con fuga en un lugar cerrado.
- Los cilindros de GNV tienen fecha de vencimiento y deben revisarse con prueba de presión.`,
      asi: `Si tu carro tiene gas, verás un tanque o cilindro (en la cajuela o bajo el carro), una boquilla de carga extra (a menudo junto al tapón de gasolina o bajo la defensa) y un interruptor en el tablero para cambiar de combustible. Si no lo tiene, mira en la tapita del tanque qué porcentaje máximo de etanol admite (E10, E15, E85…).`,
      ej: `**¿Conviene convertir a gas LP?** Un taxi recorre 60 000 km al año y rinde 10 km/L con gasolina (precio 24 por litro): 6000 L = **144 000**. Con LP rinde un 25 % menos (7,5 km/L), pero el LP cuesta 13 por litro: 8000 L × 13 = **104 000**. Ahorro: **40 000 al año**. Si la conversión certificada cuesta 25 000, se paga en unos 7–8 meses. Para un carro particular de 12 000 km al año, el ahorro sería de unos 8 000 al año y tardaría unos 3 años en pagarse.`,
      prac: { s:"v", t:"Calcula si te conviene un combustible alternativo", tiempo:"15 min", h:"Precios de combustibles de tu país, la calculadora C6.", pasos:["Anota tu kilometraje anual y tu rendimiento con gasolina.", "Calcula el rendimiento con gas LP (resta un 25 %) o con etanol (resta un 28 %).", "Calcula el costo anual de cada opción con la [calculadora C6](#/calculadora/C6) o a mano.", "Divide el costo de la conversión entre el ahorro anual para saber en cuánto tiempo se paga."], obs:"Sabes si una conversión tiene sentido para tu uso.", calc:"C6" },
      mitos: ["«El gas daña el motor.» Una instalación bien hecha y calibrada no lo daña; en algunos motores conviene válvulas más resistentes.", "«Con etanol se gasta lo mismo.» Rinde menos por litro: hay que comparar el precio por kilómetro.", "«Un carro con gas no puede estacionarse en ningún lado.» Hay restricciones en algunos estacionamientos subterráneos; revisa las normas locales."],
      taller: `Si hueles **gas** (olor a huevo podrido o a gas de cocina) en un carro con LP o GNV: apaga el motor, no enciendas nada (ni cigarros ni interruptores), ventila y lleva el carro a un taller certificado. Las conversiones caseras son 🔴: nunca las hagas tú mismo.`,
      res: ["El gas LP es propano y butano líquido a presión; rinde menos pero es más barato.", "El GNV es metano comprimido a unos 200 bar; muy usado en taxis.", "Los motores flex usan gasolina, etanol o cualquier mezcla.", "El etanol y el biodiésel rinden menos por litro y pueden afectar sellos no preparados.", "Las instalaciones de gas deben ser certificadas y revisarse."],
      q: [
        { t:"om", p:"¿Qué es el GNV?", o:["Metano comprimido a unos 200 bar", "Gasolina sin plomo", "Propano líquido", "Aceite vegetal"], c:0, e:"Es el gas natural vehicular." },
        { t:"om", p:"¿Por qué una fuga de gas LP es peligrosa en un sótano?", o:["Porque el LP es más pesado que el aire y se acumula abajo", "Porque es más ligero y sube", "Porque es tóxico al tacto", "No es peligrosa"], c:0, e:"Puede formar una nube inflamable a ras del piso.", critica:true },
        { t:"vf", p:"Un litro de etanol tiene menos energía que un litro de gasolina.", c:true, e:"Rinde un 25–30 % menos por litro." },
        { t:"om", p:"¿Qué detecta un motor flex?", o:["La proporción de etanol en el combustible", "La presión de las llantas", "La temperatura del aceite", "El peso del carro"], c:0, e:"Así ajusta la inyección." },
        { t:"om", p:"¿Quién debe hacer una conversión a gas?", o:["Un taller certificado", "Cualquier persona con herramientas", "La gasolinera", "No hace falta instalar nada"], c:0, e:"Involucra alta presión y combustible: es 🔴." }
      ]
    },
    {
      id: "4.10", e: true, t: "Híbridos y eléctricos: la idea", min: 35,
      d: "Presentación general y comparación con los motores de combustión; se profundiza en M16.",
      preg: "Un carro eléctrico no tiene pistones, ni caja de cambios de varias marchas, ni cambio de aceite del motor. ¿Qué tiene entonces?",
      obj: ["Distinguir los tipos de carros electrificados.", "Comparar un motor eléctrico con uno de combustión.", "Saber qué cambia para el dueño."],
      txt: `Al final del Nivel 1 conviene mirar hacia el otro gran tipo de motor: el **eléctrico**. Lo estudiarás a fondo en el [módulo 16](#/modulo/m16); aquí está lo esencial.

## Tipos de carros electrificados
| Tipo | Qué tiene | Se enchufa |
|---|---|---|
| **Microhíbrido (MHEV)** | Motor de combustión + pequeño motor-generador de 12 o 48 V que ayuda al arrancar y acelerar. | No |
| **Híbrido (HEV)** | Motor de combustión + motor eléctrico + batería pequeña. Recarga al frenar; puede moverse solo en eléctrico distancias cortas. | No |
| **Híbrido enchufable (PHEV)** | Como el híbrido, pero con una batería más grande que se carga enchufándola: 40–100 km en eléctrico. | Sí |
| **Eléctrico de batería (BEV)** | Solo motor eléctrico y batería grande. | Sí |
| **De celda de combustible (FCEV)** | Motor eléctrico; la electricidad se produce con hidrógeno a bordo. | Se carga hidrógeno |

## Motor eléctrico frente a motor de combustión
| | Combustión | Eléctrico |
|---|---|---|
| Eficiencia | 25–40 % | **90 % o más** |
| Par | Crece con las rpm | **Máximo desde 0 rpm** |
| Piezas móviles | Cientos | **Muy pocas** |
| Caja de cambios | Varias marchas | Normalmente **una sola relación** |
| Mantenimiento del motor | Aceite, filtros, bujías, banda | **Casi nada** |
| Frenado | Solo frenos | **Recupera energía** (regenerativo) |
| «Tanque» | 5 minutos para llenar, 500–800 km | 20 min a horas para cargar, 250–600 km |
| Ruido | Sí | Casi silencioso |

## Lo que cambia para el dueño
- **Menos mantenimiento:** no hay aceite de motor, bujías, banda de tiempo ni escape. Siguen existiendo las llantas, los frenos (que duran más), la suspensión, el líquido de frenos, el refrigerante de la batería y el filtro de cabina.
- **Cargar en casa** sale mucho más barato por kilómetro que la gasolina, en general.
- **La batería** es la pieza más cara: su estado (salud o SOH) es lo primero que se revisa en uno usado.
- **Seguridad:** trabajan con **alto voltaje** (200–800 V). Los cables **naranjas** nunca se tocan: es 🔴 (lección [16.7](#/leccion/16.7)).

## ¿Y los motores de combustión desaparecerán?
En muchos países la venta de eléctricos crece rápido, pero los carros de combustión e híbridos seguirán circulando durante décadas: el parque de vehículos se renueva despacio y en muchas regiones la red de carga todavía es limitada. Entender ambos tipos de motor te será útil durante mucho tiempo.`,
      asi: `Si tienes acceso a un híbrido o eléctrico, fíjate en el tablero: un indicador de flujo de energía muestra cuándo mueve el carro el motor eléctrico, cuándo el de combustión y cuándo se carga la batería al frenar. Bajo el cofre de un eléctrico verás cables **naranjas**: son de alto voltaje. Míralos sin tocarlos.`,
      ej: `**Costo por kilómetro.** Un carro de gasolina que rinde 14 km/L con gasolina a 24 por litro: 24 / 14 = **1,71 por km**. Un eléctrico que gasta 16 kWh/100 km, cargado en casa a 2,5 por kWh: 16 × 2,5 / 100 = **0,40 por km**, más o menos una cuarta parte. Con carga rápida pública a 8 por kWh serían 1,28 por km. Compáralo con tus precios en la [calculadora C6](#/calculadora/C6) en modo eléctrico.`,
      prac: { s:"v", t:"Compara el costo por km de tu carro con un eléctrico", tiempo:"15 min", h:"Tu rendimiento real (lección 2.8), tarifa eléctrica de tu país, la calculadora C6.", pasos:["Calcula tu costo por km con tu rendimiento y el precio del combustible.", "Calcula el de un eléctrico de 16 kWh/100 km con la tarifa de tu casa.", "Multiplica ambos por tus km al año.", "Anota la diferencia y piensa qué más influiría en tu decisión (precio, autonomía, carga)."], obs:"Sabes cuánto gastarías al año en energía con cada tipo de carro.", calc:"C6" },
      mitos: ["«Los eléctricos no necesitan ningún mantenimiento.» Necesitan menos, pero siguen teniendo llantas, frenos, suspensión, refrigerante y filtros.", "«Un híbrido hay que enchufarlo.» Los híbridos normales (HEV) se cargan solos; solo los enchufables (PHEV) se enchufan.", "«La batería de un eléctrico dura 3 años.» Suelen tener garantía de 8 años o más y muchas duran bastante más con un buen uso."],
      taller: `Cualquier trabajo en el sistema de alto voltaje de un híbrido o eléctrico es 🔴: requiere personal capacitado, guantes dieléctricos y procedimientos para desconectar la batería. Ni siquiera desconectes la batería de 12 V sin seguir el manual, porque algunos sistemas tienen procedimientos especiales.`,
      res: ["Hay microhíbridos, híbridos, enchufables, eléctricos de batería y de celda de combustible.", "El motor eléctrico es más eficiente y tiene par máximo desde cero.", "Los eléctricos necesitan mucho menos mantenimiento del motor.", "Cargar en casa suele costar mucho menos por km que la gasolina.", "Los cables naranjas de alto voltaje nunca se tocan."],
      q: [
        { t:"om", p:"¿Qué tipo de carro electrificado se carga solo, sin enchufarlo?", o:["Híbrido (HEV)", "Eléctrico de batería (BEV)", "Híbrido enchufable (PHEV)", "Ninguno"], c:0, e:"Se recarga con el motor y al frenar." },
        { t:"om", p:"¿Qué eficiencia aproximada tiene un motor eléctrico?", o:["90 % o más", "25 %", "50 %", "10 %"], c:0, e:"Mucho mayor que la de un motor de combustión." },
        { t:"vf", p:"Un motor eléctrico entrega su par máximo desde 0 rpm.", c:true, e:"Por eso los eléctricos aceleran con tanta fuerza desde parado." },
        { t:"om", p:"¿Qué color tienen los cables de alto voltaje?", o:["Naranja", "Azul", "Verde", "Blanco"], c:0, e:"Nunca se tocan: es trabajo 🔴.", critica:true },
        { t:"num", p:"Un eléctrico gasta 15 kWh/100 km y el kWh cuesta 3. ¿Cuánto cuesta cada km?", r:0.45, tol:0.02, e:"15 × 3 / 100 = 0,45 por km." }
      ]
    }
  ]
});
