// M3. El motor de combustión I: cómo funciona
registrarModulo({
  id: "m3", n: 3, nivel: 1, t: "El motor de combustión I: cómo funciona", quizMin: 30, quizN: 20, gen: ["cilindrada", "compresion", "potencia"],
  obj: "Explicar las partes del motor, el ciclo de 4 tiempos, la distribución y la combustión, y leer una ficha técnica.",
  acts: ["Identificar en tu carro la tapa de punterías, la cabeza y el múltiple de admisión (lección 3.2).", "Recorrer el ciclo de 4 tiempos paso a paso en la simulación [S2](#/simulacion/S2) y explicarlo con tus palabras.", "Calcular la cilindrada y la relación de compresión de tu motor con las calculadoras [C1](#/calculadora/C1) y [C2](#/calculadora/C2)."],
  sims: ["S2"], calcs: ["C1", "C2", "C3"],
  eval: "Quiz de módulo de 20 preguntas (30 min) con preguntas de ordenar los tiempos del ciclo, señalar piezas en el corte del motor y cálculos de cilindrada con valores aleatorios. Se aprueba con el 70 %.",
  extra: [
    { t:"sen", p:"Señala el pistón en el corte del cilindro.", dia:"motor-corte", c:"piston", cn:"el pistón", e:"El pistón sube y baja dentro del cilindro y lleva anillos.", lec:"3.3" },
    { t:"sen", p:"Señala el cigüeñal.", dia:"motor-corte", c:"ciguenal", cn:"el cigüeñal", e:"Está abajo, en el cárter, y convierte el vaivén en giro.", lec:"3.3" },
    { t:"sen", p:"Señala la válvula de escape.", dia:"motor-corte", c:"valvula-esc", cn:"la válvula de escape", e:"Se abre en el cuarto tiempo para dejar salir los gases.", lec:"3.5" },
    { t:"sen", p:"Señala la bujía.", dia:"motor-corte", c:"bujia", cn:"la bujía", e:"Está en la cabeza, en el centro de la cámara de combustión.", lec:"3.4" },
    { t:"ord", p:"Ordena los cuatro tiempos del motor:", o:["Admisión", "Compresión", "Explosión", "Escape"], e:"Cada ciclo completo ocupa dos vueltas del cigüeñal.", lec:"3.4" }
  ],
  lecciones: [
    {
      id: "3.1", e: true, t: "Qué es un motor de combustión interna", min: 30,
      d: "Combustión interna frente a externa; Lenoir, Otto y Daimler; explosiones controladas que empujan pistones.",
      preg: "Dentro de tu motor ocurren unas 100 explosiones por segundo en carretera. ¿Cómo es posible que eso no lo destruya?",
      obj: ["Distinguir la combustión interna de la externa.", "Describir la idea básica de un motor de pistones.", "Conocer a los pioneros del motor."],
      txt: `Un **motor térmico** convierte calor en movimiento. Hay dos grandes familias:
- **Combustión externa:** el combustible se quema **fuera** del motor para calentar otra cosa, normalmente agua que se convierte en vapor. Así funcionaban las locomotoras de vapor: una caldera enorme y pesada.
- **Combustión interna:** el combustible se quema **dentro** del motor, en un espacio cerrado, y los propios gases de la combustión empujan las piezas. Es más compacto, más ligero y arranca en segundos. Es el motor de casi todos los carros, motos, pickups, camiones y barcos pequeños.

## La idea básica
Imagina un **cañón** apuntando hacia arriba con una bala que no puede salir: la bala es el **pistón** y el cañón es el **cilindro**. Si dentro del cilindro haces una explosión pequeña, los gases calientes se expanden y empujan el pistón hacia abajo. Si el pistón está unido a una manivela (el **cigüeñal**), lo hace girar. Luego hay que sacar los gases quemados, meter mezcla nueva, comprimirla y volver a encenderla. Repetido decenas de veces por segundo y en varios cilindros a la vez, eso produce un giro continuo.

En realidad no es una «explosión» violenta, sino una **combustión muy rápida y controlada**: la llama recorre la cámara en milésimas de segundo, y la presión sube de forma progresiva. Cuando la combustión se vuelve una explosión descontrolada (detonación), sí daña el motor (lección [3.8](#/leccion/3.8)).

## Los pioneros
| Año | Persona | Aportación |
|---|---|---|
| 1860 | Étienne Lenoir | Primer motor de combustión interna comercial, a gas, sin compresión. Muy ineficiente. |
| 1876 | [Nicolaus Otto](#/personajes/otto) | Motor de **cuatro tiempos con compresión**: la base de todos los motores de gasolina actuales. Por eso se llama **ciclo Otto**. |
| 1883–1885 | [Gottlieb Daimler](#/personajes/daimler) y Wilhelm Maybach | Motor de gasolina pequeño y rápido, ideal para vehículos; carburador. |
| 1892–1897 | [Rudolf Diesel](#/personajes/diesel) | Motor de encendido por compresión, más eficiente. |

## ¿Por qué no se destruye?
Porque todo está calculado: las piezas son de metales resistentes; el **aceite** forma una película entre las superficies que se mueven; el **refrigerante** se lleva el calor sobrante; la **computadora** controla con precisión cuánto combustible entra y cuándo salta la chispa. Si falla alguno de esos sistemas, el motor sí se daña, y rápido.

> **Idea clave:** un motor de combustión interna quema la mezcla dentro de un cilindro cerrado; los gases empujan el pistón, y el cigüeñal convierte ese empuje en giro.`,
      asi: `Con el motor apagado y frío, abre el cofre y localiza el **bloque** (la pieza más grande y pesada), la **cabeza** (encima, con la tapa de punterías y los cables o bobinas de las bujías) y el **múltiple de admisión**, que llega a la cabeza desde el filtro de aire. Cuenta cuántas bobinas o cables de bujía hay: ese es, casi siempre, el número de cilindros.`,
      ej: `**¿Cuántas explosiones por segundo?** Un motor de 4 cilindros y 4 tiempos a 3000 rpm: cada cilindro hace una explosión cada 2 vueltas, así que cada cilindro explota 3000 / 2 = 1500 veces por minuto. Con 4 cilindros: 4 × 1500 = **6000 explosiones por minuto**, es decir, **100 por segundo**. A 6000 rpm serían 200 por segundo.`,
      prac: { s:"v", t:"Cuenta los cilindros de tu motor", tiempo:"10 min", h:"Manual del propietario, lámpara.", seg:"Motor frío y apagado, llave fuera.", pasos:["Abre el cofre y localiza el bloque, la cabeza y el múltiple de admisión.", "Cuenta las bobinas o los cables de bujía.", "Confírmalo en el manual o en la ficha técnica (por ejemplo, «4 cilindros en línea, 1,6 L»).", "Calcula cuántas explosiones por segundo hace tu motor a 3000 rpm."], obs:"Sabes cuántos cilindros tiene tu motor y cuántas combustiones hace por segundo.", alt:"Usa la simulación [S2](#/simulacion/S2) para ver un cilindro por dentro.", sim:"S2" },
      mitos: ["«El motor funciona con explosiones violentas.» Es una combustión rápida pero controlada; la explosión violenta (detonación) es una falla.", "«Los motores de combustión ya no evolucionan.» Los actuales tienen inyección directa, distribución variable, turbo y control electrónico, y son mucho más eficientes que los de hace 30 años.", "«El motor de vapor y el de gasolina funcionan igual.» El de vapor quema afuera (combustión externa)."],
      taller: `Si oyes golpeteos metálicos que aumentan con las rpm, ves humo azul o blanco abundante, o notas pérdida de potencia con el testigo de Check Engine, el problema puede estar dentro del motor. No lo fuerces y llévalo a revisar.`,
      res: ["La combustión interna quema el combustible dentro del motor.", "Los gases empujan el pistón y el cigüeñal convierte el empuje en giro.", "Otto inventó en 1876 el ciclo de cuatro tiempos con compresión.", "Un motor de 4 cilindros a 3000 rpm hace 100 combustiones por segundo.", "Aceite, refrigeración y control electrónico evitan que el motor se destruya."],
      q: [
        { t:"om", p:"¿Qué distingue a un motor de combustión interna?", o:["El combustible se quema dentro del motor", "Usa vapor de agua", "Funciona con electricidad", "No tiene pistones"], c:0, e:"Los propios gases de la combustión empujan el pistón." },
        { t:"om", p:"¿Quién creó el motor de cuatro tiempos con compresión en 1876?", o:["Nicolaus Otto", "Karl Benz", "Henry Ford", "Felix Wankel"], c:0, e:"Por eso se llama ciclo Otto." },
        { t:"num", p:"Un motor de 4 cilindros y 4 tiempos gira a 3000 rpm. ¿Cuántas combustiones hace por segundo?", r:100, tol:0.01, e:"(3000 / 2) × 4 / 60 = 100 por segundo." },
        { t:"vf", p:"La combustión normal en un motor es una explosión violenta y descontrolada.", c:false, e:"Es una combustión rápida y controlada; la descontrolada se llama detonación." },
        { t:"om", p:"¿Qué pieza convierte el empuje del pistón en giro?", o:["El cigüeñal", "La bujía", "El radiador", "El carburador"], c:0, e:"La biela une el pistón al cigüeñal." }
      ]
    },
    {
      id: "3.2", e: true, t: "Partes fijas", min: 40,
      d: "Bloque, camisas o cilindros, cabeza (culata), cárter, empaques y tapa de punterías.",
      preg: "Un motor pesa entre 100 y 200 kg. ¿Qué piezas forman su «esqueleto»?",
      obj: ["Identificar las partes fijas del motor.", "Explicar la función de cada una.", "Reconocer los empaques y por qué fallan."],
      txt: `Las **partes fijas** forman la estructura del motor: no se mueven, pero soportan presiones enormes, calor y vibración, y contienen los conductos por donde circulan el aceite y el refrigerante.

{{dia:motor-corte|Corte de un cilindro: la cabeza arriba, el bloque al centro y el cigüeñal en el cárter.}}

## El bloque
Es la pieza más grande, fundida en **hierro** (más pesado y resistente, típico de pickups y diésel) o en **aluminio** (más ligero, común en carros modernos). Dentro tiene:
- Los **cilindros**: los tubos donde suben y bajan los pistones. En bloques de aluminio se colocan **camisas** de hierro o se recubren con un material duro.
- Las **galerías de agua**: conductos por donde circula el refrigerante alrededor de los cilindros.
- Las **galerías de aceite**: conductos que llevan el aceite a presión a los cojinetes.
- Los **apoyos del cigüeñal** (bancadas), con sus tapas atornilladas.

## La cabeza (culata)
Se atornilla encima del bloque y cierra los cilindros por arriba. Contiene:
- Las **cámaras de combustión**, donde se quema la mezcla.
- Los **conductos de admisión y escape**.
- Las **válvulas**, sus resortes y, casi siempre, el **árbol de levas** (lección [3.5](#/leccion/3.5)).
- Los orificios para las **bujías** (o los inyectores y las bujías incandescentes en un diésel).
- Más galerías de agua y de aceite.

## La junta (empaque) de cabeza
Entre el bloque y la cabeza va una **junta** multicapa de acero que sella tres cosas a la vez: la **compresión** de los cilindros, el **refrigerante** y el **aceite**. Es una pieza delgada que soporta presiones de más de 60 bar y temperaturas de cientos de grados. Si el motor se sobrecalienta, la cabeza puede deformarse y la junta romperse: entonces se mezclan aceite y agua o los gases pasan al refrigerante (lección [7.7](#/leccion/7.7)).

## La tapa de punterías (de válvulas)
Cubre la parte superior de la cabeza, donde están el árbol de levas y las válvulas. Tiene el **tapón de llenado de aceite** y una junta de goma que, con los años, se endurece y deja escapar aceite: es una de las fugas más comunes.

## El cárter
Es la «charola» de lámina o aluminio atornillada debajo del bloque. Guarda el aceite del motor cuando no circula. Tiene el **tapón de drenaje**, que se quita para cambiar el aceite (lección [18.4](#/leccion/18.4)).

## Otros
- **Múltiple de admisión:** reparte el aire a cada cilindro.
- **Múltiple de escape:** recoge los gases de cada cilindro hacia el escape.
- **Tapa de distribución:** cubre la banda o cadena de tiempo, al frente o a un lado del motor.`,
      asi: `En tu motor, la **tapa de punterías** es la tapa de arriba (a menudo de plástico o aluminio, a veces escondida bajo una cubierta decorativa), con el tapón del aceite. Justo debajo está la **cabeza** y debajo de ella el **bloque**. Si miras debajo del carro (sin meterte bajo él, solo agachado), verás el **cárter** con su tapón de drenaje. Las manchas de aceite seco en la unión de la tapa de punterías con la cabeza son señal de que su junta empieza a fallar.`,
      ej: `**Fuga en la tapa de punterías.** El carro de Toño huele a quemado después de manejar y deja una gota de aceite en el piso. Con el motor frío, ve aceite seco y polvo pegado alrededor de la tapa de punterías, que gotea sobre el múltiple de escape caliente: de ahí el olor. La reparación es sencilla y barata: cambiar la junta de la tapa. Si se ignora, puede haber humo, riesgo de incendio y pérdida de aceite.`,
      prac: { s:"v", t:"Identifica las partes fijas y busca fugas", tiempo:"15 min", h:"Lámpara, guantes.", seg:"Motor frío. No te metas bajo el carro.", pasos:["Abre el cofre y localiza la tapa de punterías, la cabeza, el bloque y los múltiples de admisión y escape.", "Revisa con la lámpara la unión de la tapa de punterías con la cabeza buscando aceite.", "Agáchate a un lado y mira el cárter desde afuera: ¿está seco o húmedo?", "Anota dónde encontraste humedad o aceite seco."], obs:"Un motor sano está seco o solo un poco polvoriento; el aceite fresco indica una fuga.", alt:"Señala las piezas en el diagrama del corte del cilindro." },
      mitos: ["«Un motor de aluminio es más frágil.» Es más ligero y disipa mejor el calor; con buen mantenimiento dura tanto como uno de hierro, aunque es más sensible a sobrecalentamientos.", "«Una mancha de aceite en el motor es normal en carros viejos.» Es común, pero indica una junta que hay que cambiar.", "«La junta de cabeza se rompe sola.» Casi siempre se rompe por un sobrecalentamiento o una detonación fuerte."],
      taller: `Lleva el carro al taller si encuentras aceite **«achocolatado»** (con aspecto de café con leche) en la bayoneta o en el tapón, refrigerante que baja sin fugas visibles o humo blanco abundante y dulce: son señales de una junta de cabeza dañada.`,
      res: ["El bloque contiene los cilindros y las galerías de agua y aceite.", "La cabeza cierra los cilindros y contiene válvulas, cámaras y árbol de levas.", "La junta de cabeza sella compresión, aceite y refrigerante.", "La tapa de punterías cubre las válvulas y su junta es una fuente común de fugas.", "El cárter guarda el aceite y tiene el tapón de drenaje."],
      q: [
        { t:"om", p:"¿Dónde están los cilindros?", o:["En el bloque", "En el cárter", "En el radiador", "En la tapa de punterías"], c:0, e:"El bloque es la pieza principal y contiene los cilindros." },
        { t:"om", p:"¿Qué sella la junta de cabeza?", o:["La compresión, el refrigerante y el aceite", "Solo el aceite", "Solo la gasolina", "El escape"], c:0, e:"Por eso, si falla, pueden mezclarse los fluidos." },
        { t:"vf", p:"El tapón de drenaje del aceite está en el cárter.", c:true, e:"Se quita para vaciar el aceite viejo." },
        { t:"om", p:"Aceite con aspecto de café con leche en la bayoneta puede indicar…", o:["Una junta de cabeza dañada", "Aceite nuevo", "Llantas bajas", "Batería descargada"], c:0, e:"El refrigerante se está mezclando con el aceite." },
        { t:"om", p:"¿Qué contiene la cabeza del motor?", o:["Las cámaras de combustión y las válvulas", "El cigüeñal", "La caja de cambios", "El tanque de gasolina"], c:0, e:"También el árbol de levas en la mayoría de los motores." }
      ]
    },
    {
      id: "3.3", e: true, t: "Partes móviles", min: 40,
      d: "Pistón, anillos, perno, biela, cigüeñal y volante; cómo el vaivén se convierte en giro.",
      preg: "A 6000 rpm, cada pistón sube y baja 100 veces por segundo, frenando y arrancando en cada extremo. ¿Cómo aguanta?",
      obj: ["Identificar las partes móviles principales del motor.", "Explicar la función de los anillos.", "Describir cómo el movimiento lineal se convierte en giro."],
      txt: `Las **partes móviles** reciben la fuerza de la combustión y la convierten en giro. Trabajan con aceleraciones enormes, así que deben ser ligeras y muy resistentes a la vez.

## El pistón
Un cilindro hueco de **aluminio** que sube y baja dentro del cilindro. Su cabeza (la «corona») recibe la presión de los gases, de más de 60 bar en un motor de gasolina y de más de 150 bar en un diésel. Su forma está calculada al milímetro, y a veces tiene huecos para que las válvulas no lo toquen.

## Los anillos (aros)
Son aros de acero que van en ranuras del pistón. Normalmente hay tres:
1. **Anillo de compresión superior:** sella la cámara para que los gases no se escapen hacia el cárter.
2. **Segundo anillo:** ayuda a sellar y raspa el aceite.
3. **Anillo de aceite (rascador):** limpia el aceite de la pared del cilindro y lo devuelve al cárter, para que no se queme.

Cuando los anillos se gastan, el motor **pierde compresión** (menos potencia) y **quema aceite** (humo azul, lección [19.5](#/leccion/19.5)).

## El perno y la biela
El **perno** une el pistón con la **biela**, una barra de acero forjado. La biela tiene dos «ojos»: el pequeño, en el perno, y el grande, que abraza un codo del cigüeñal con unos **cojinetes** (metales) lubricados por aceite a presión. Cuando falta aceite, esos metales se gastan y la biela empieza a golpear: es el famoso «**desvielado**», una de las averías más caras.

## El cigüeñal
Un eje de acero con **codos** (muñequillas) descentrados, uno por biela (o compartidos en motores en V). Funciona como los pedales de una bicicleta: el empuje de arriba hacia abajo de cada biela hace girar el eje. Lleva **contrapesos** para equilibrar las masas y gira apoyado en las bancadas del bloque, también sobre cojinetes lubricados.

## El volante (volante motor)
Un disco pesado atornillado al final del cigüeñal. Tiene dos funciones:
- **Almacenar inercia:** como solo hay una combustión cada cierto ángulo, el volante «suaviza» el giro entre una y otra.
- En los manuales, es la superficie contra la que aprieta el **embrague**; en los automáticos, sostiene el **convertidor de par**. En su borde tiene la **corona dentada** donde engrana la marcha para arrancar.

## Del vaivén al giro
Cada vez que un pistón baja empujado por los gases, la biela empuja el codo del cigüeñal hacia abajo y lo hace girar. El impulso del volante y de los otros cilindros lleva el cigüeñal a dar la vuelta, y en esa vuelta el pistón vuelve a subir. Míralo en la simulación [S2](#/simulacion/S2).`,
      asi: `Las partes móviles no se ven sin desarmar el motor, pero puedes reconocer el extremo del **cigüeñal**: es la polea más grande y más baja de la banda de accesorios, al frente o al lado del motor. Cuando el motor gira, esa polea gira exactamente a las rpm que marca el tacómetro.`,
      ej: `**Velocidad del pistón.** Un motor tiene una **carrera** (lo que recorre el pistón de arriba abajo) de 86 mm y gira a 6000 rpm. En cada vuelta el pistón recorre 2 carreras: 2 × 0,086 = 0,172 m. Por minuto: 0,172 × 6000 = 1032 m. Velocidad media del pistón = 1032 / 60 ≈ **17,2 m/s**, unos 62 km/h… pero frenando a cero y arrancando 200 veces por segundo. Por eso los pistones deben ser ligeros y el aceite, de calidad.`,
      prac: { s:"v", t:"Sigue el movimiento en la simulación", tiempo:"15 min", h:"La simulación S2.", pasos:["Abre la simulación [S2](#/simulacion/S2) y pausa la animación.", "Avanza de 45° en 45° y dibuja en un papel la posición del pistón, la biela y el codo del cigüeñal.", "Marca en qué posiciones el pistón está arriba del todo (PMS) y abajo del todo (PMI).", "Calcula la velocidad media del pistón de tu motor si conoces su carrera (ficha técnica)."], obs:"Verás que el pistón está casi quieto en los extremos y va más rápido a mitad del recorrido.", sim:"S2" },
      mitos: ["«Un motor desvielado se arregla con aceite más espeso.» El aceite espeso puede disimular el ruido unos días, pero el daño ya está hecho: hay que reparar el motor.", "«Los anillos solo sellan la compresión.» También controlan el aceite: su desgaste hace que el motor queme aceite.", "«El volante del motor es el del conductor.» Son cosas distintas: el volante motor es el disco pesado del cigüeñal."],
      taller: `Un **golpeteo metálico grave** que aumenta con las rpm, sobre todo al acelerar, puede ser una biela. Apaga el motor y no lo sigas usando: cada kilómetro aumenta el daño. Revisa también el nivel y la presión del aceite.`,
      res: ["El pistón recibe la presión de los gases y sube y baja en el cilindro.", "Los anillos sellan la compresión y raspan el aceite.", "La biela une el pistón con el cigüeñal sobre cojinetes lubricados.", "El cigüeñal convierte el vaivén en giro, como los pedales de una bicicleta.", "El volante suaviza el giro y sirve al embrague o al convertidor."],
      q: [
        { t:"om", p:"¿Qué función tiene el anillo de aceite?", o:["Raspar el aceite de la pared del cilindro y devolverlo al cárter", "Encender la mezcla", "Medir el nivel de aceite", "Enfriar el radiador"], c:0, e:"Evita que el aceite suba a la cámara y se queme." },
        { t:"om", p:"¿Qué es «desvielarse»?", o:["Que se dañen los cojinetes de una biela por falta de lubricación", "Cambiar las bujías", "Que se rompa una llanta", "Perder el tapón de gasolina"], c:0, e:"Es una avería grave causada casi siempre por falta de aceite." },
        { t:"vf", p:"El volante motor almacena inercia y suaviza el giro entre combustiones.", c:true, e:"También es la superficie del embrague en los carros manuales." },
        { t:"num", p:"La carrera es de 80 mm y el motor gira a 3000 rpm. ¿Cuál es la velocidad media del pistón en m/s?", r:8, tol:0.02, u:"m/s", e:"2 × 0,08 × 3000 / 60 = 8 m/s." },
        { t:"om", p:"Los anillos gastados producen…", o:["Pérdida de compresión y consumo de aceite", "Más potencia", "Frenos más suaves", "Menos ruido"], c:0, e:"Los gases se escapan y el aceite sube a la cámara." }
      ]
    },
    {
      id: "3.4", e: true, t: "El ciclo de 4 tiempos", min: 50,
      d: "Admisión, compresión, explosión y escape paso a paso; dos vueltas de cigüeñal por ciclo; PMS y PMI.",
      preg: "Admisión, compresión, explosión y escape: cuatro palabras que describen lo que pasa dentro de casi todos los motores de carro del mundo. ¿Sabes en qué orden y por qué?",
      obj: ["Describir los cuatro tiempos del ciclo Otto.", "Indicar la posición de válvulas y pistón en cada tiempo.", "Explicar por qué un ciclo completo ocupa dos vueltas del cigüeñal."],
      txt: `Un **tiempo** es un recorrido completo del pistón, de arriba abajo o de abajo arriba. Las dos posiciones extremas se llaman:
- **PMS (punto muerto superior):** el pistón está arriba del todo.
- **PMI (punto muerto inferior):** el pistón está abajo del todo.

Cada tiempo ocupa **media vuelta** del cigüeñal (180°). Cuatro tiempos = **dos vueltas** (720°).

{{dia:cuatro-tiempos|Los cuatro tiempos. Azul: válvula y aire de admisión. Naranja: escape y combustión.}}

## 1. Admisión
- El pistón **baja** del PMS al PMI.
- La **válvula de admisión** está **abierta**; la de escape, cerrada.
- Al bajar, el pistón crea un vacío y entra la **mezcla de aire y combustible** (en los motores de inyección directa entra solo aire y el combustible se inyecta después dentro del cilindro).

## 2. Compresión
- Las **dos válvulas** se cierran.
- El pistón **sube** del PMI al PMS y **comprime** la mezcla a una décima parte de su volumen o menos. La presión sube a 10–20 bar y la temperatura a unos 400 °C.
- Comprimir la mezcla antes de quemarla es lo que hace eficiente al motor: el gran invento de Otto.

## 3. Explosión (trabajo o expansión)
- Un poco **antes** de que el pistón llegue al PMS, la **bujía** lanza una chispa (avance del encendido).
- La mezcla se quema, la temperatura pasa de 2000 °C y la presión sube a 50–70 bar.
- Los gases empujan el pistón **hacia abajo** con fuerza: es el **único tiempo que produce trabajo**. Los otros tres consumen un poco de la energía que guardan el volante y los demás cilindros.

## 4. Escape
- Cerca del PMI se abre la **válvula de escape**.
- El pistón **sube** y empuja los gases quemados hacia el múltiple de escape.
- Al llegar al PMS, se cierra la válvula de escape, se abre la de admisión y el ciclo vuelve a empezar.

## Detalles que hacen funcionar el ciclo
- Las válvulas no se abren y cierran exactamente en los puntos muertos: se adelantan y se retrasan unos grados para aprovechar la inercia de los gases. Hay un momento, al final del escape y al inicio de la admisión, en que **las dos están algo abiertas** (cruce de válvulas).
- En un motor de **varios cilindros**, cada uno está en un tiempo distinto, de modo que siempre hay alguno en explosión y el giro es continuo. En un 4 cilindros hay una explosión cada 180°.

| Tiempo | Pistón | Admisión | Escape | Qué pasa |
|---|---|---|---|---|
| 1. Admisión | Baja | Abierta | Cerrada | Entra la mezcla |
| 2. Compresión | Sube | Cerrada | Cerrada | Se comprime |
| 3. Explosión | Baja | Cerrada | Cerrada | Chispa, los gases empujan |
| 4. Escape | Sube | Cerrada | Abierta | Salen los gases |

> **Idea clave:** admisión, compresión, explosión y escape; dos vueltas de cigüeñal por ciclo; solo la explosión produce trabajo.`,
      asi: `Escucha el escape de tu carro en ralentí: el «pof-pof-pof» rápido que oyes son los tiempos de escape de cada cilindro, uno detrás de otro. En un motor de 4 cilindros a 800 rpm hay 800 / 2 × 4 = 1600 escapes por minuto, unos 27 por segundo: por eso suena como un zumbido grave y no como golpes separados.`,
      ej: `**¿Cuánto dura cada tiempo?** A 3000 rpm el cigüeñal da 50 vueltas por segundo, es decir, una vuelta cada 0,02 s (20 milisegundos). Cada tiempo ocupa media vuelta: **10 milisegundos**. En ese tiempo la mezcla tiene que entrar, comprimirse, quemarse o salir. A 6000 rpm, cada tiempo dura solo **5 milisegundos**. La combustión misma tarda unos 2 ms: por eso el encendido debe adelantarse más a altas rpm.`,
      prac: { s:"v", t:"Recorre el ciclo paso a paso", tiempo:"20 min", h:"La simulación S2, papel.", pasos:["Abre la simulación [S2](#/simulacion/S2) y pon la velocidad en cero.", "Avanza de 45° en 45° y anota en cada paso: el tiempo en que está, la posición del pistón y qué válvulas están abiertas.", "Marca el momento exacto de la chispa.", "Explícale el ciclo a otra persona usando solo tu dibujo."], obs:"Tu tabla coincide con la de la lección.", sim:"S2" },
      mitos: ["«Cada vuelta del cigüeñal tiene una explosión en cada cilindro.» En un motor de 4 tiempos, cada cilindro explota una vez cada **dos** vueltas.", "«La chispa salta justo cuando el pistón llega arriba.» Salta unos grados antes, para que la presión máxima llegue justo después del PMS.", "«Las válvulas se abren por la presión.» Las abre el árbol de levas, mecánicamente."],
      taller: `Si el motor tiembla en ralentí y el Check Engine parpadea, probablemente un cilindro no está completando bien su ciclo (falla de encendido o **misfire**): bujía, bobina, inyector o compresión. Sigue manejando lo mínimo indispensable: el combustible sin quemar puede dañar el catalizador (código [P0300](#/obd/P0300)).`,
      res: ["Un tiempo es un recorrido completo del pistón; cuatro tiempos son dos vueltas.", "Admisión: baja el pistón y entra la mezcla con la válvula de admisión abierta.", "Compresión: suben el pistón y la presión con las válvulas cerradas.", "Explosión: la chispa enciende la mezcla y los gases empujan el pistón; es el único tiempo útil.", "Escape: sube el pistón y salen los gases por la válvula de escape."],
      q: [
        { t:"ord", p:"Ordena los cuatro tiempos:", o:["Admisión", "Compresión", "Explosión", "Escape"], e:"Ese orden se repite en cada cilindro cada dos vueltas." },
        { t:"om", p:"¿En qué tiempo están cerradas las dos válvulas y el pistón sube?", o:["Compresión", "Admisión", "Escape", "Ninguno"], c:0, e:"En la compresión se comprime la mezcla con las válvulas cerradas." },
        { t:"om", p:"¿Cuántas vueltas del cigüeñal ocupa un ciclo completo?", o:["Dos", "Una", "Cuatro", "Media"], c:0, e:"Cuatro tiempos de 180° = 720° = dos vueltas." },
        { t:"vf", p:"Solo el tiempo de explosión produce trabajo útil.", c:true, e:"Los otros tres consumen energía del volante y de los demás cilindros." },
        { t:"om", p:"¿Qué significa PMS?", o:["Punto muerto superior: el pistón arriba del todo", "Presión máxima del sistema", "Potencia media sostenida", "Punto medio de salida"], c:0, e:"El PMI es el punto muerto inferior." }
      ]
    },
    {
      id: "3.5", e: true, t: "La distribución", min: 45,
      d: "Árbol de levas (SOHC/DOHC), válvulas, resortes, buzos; banda o cadena de tiempo; motores de interferencia; distribución variable.",
      preg: "Si la banda de tiempo se rompe a 100 km/h, algunos motores simplemente se apagan y otros quedan destrozados por dentro. ¿De qué depende?",
      obj: ["Explicar cómo se abren y cierran las válvulas.", "Distinguir banda y cadena de tiempo y su mantenimiento.", "Explicar qué es un motor de interferencia y la distribución variable."],
      txt: `La **distribución** es el conjunto de piezas que abre y cierra las válvulas en el momento exacto, **sincronizadas** con la posición de los pistones.

## El árbol de levas
Es un eje con **levas**: salientes con forma de huevo. Al girar, cada leva empuja una válvula y la abre; cuando la leva pasa, un **resorte** cierra la válvula. Como cada válvula debe abrirse una vez por ciclo (cada dos vueltas del cigüeñal), el árbol de levas gira a **la mitad de la velocidad** del cigüeñal: su engrane o polea tiene el doble de dientes.

Según dónde esté el árbol de levas:
- **OHV (varillas, árbol en el bloque):** el árbol está abajo, en el bloque, y mueve las válvulas mediante **varillas** y **balancines**. Es el diseño de muchos V8 clásicos de pickup. Sencillo y compacto, pero gira menos rpm.
- **SOHC (un árbol en la cabeza):** un solo árbol en la cabeza mueve las válvulas de admisión y de escape.
- **DOHC (doble árbol en la cabeza):** un árbol para las de admisión y otro para las de escape. Permite **4 válvulas por cilindro** (dos de admisión y dos de escape), más aire, más rpm y más potencia. Es lo más común hoy.

## Las válvulas
Tienen forma de **hongo**: un vástago largo y una cabeza que cierra contra un **asiento** en la cabeza del motor. Las de escape trabajan más calientes (pueden pasar de 700 °C). Entre la leva y la válvula hay un **buzo** o taqué; los motores modernos suelen tener **buzos hidráulicos** que se ajustan solos, mientras que otros necesitan **calibrar la holgura** (calibración de punterías) cada cierto kilometraje.

## Banda o cadena de tiempo
El cigüeñal mueve el árbol de levas mediante:
- **Banda (correa) de tiempo:** de goma con refuerzos y dientes. Silenciosa y ligera, pero **se cambia periódicamente**: cada 60 000 a 160 000 km o cada 5–10 años según el fabricante. Normalmente se cambian a la vez el tensor y, a menudo, la bomba de agua.
- **Cadena de tiempo:** de acero, lubricada por el aceite del motor. Está pensada para durar mucho, pero se **estira** con los años y con aceite viejo, y entonces suena (un traqueteo al arrancar) y puede saltar un diente.
- **Engranes:** en algunos diésel y motores clásicos.

## Motores de interferencia
En muchos motores, cuando una válvula está abierta, el pistón, al subir, ocupa parte del espacio que ella usa. Mientras todo está sincronizado nunca se tocan. Pero si la banda o la cadena se rompen, el árbol de levas se detiene y algunas válvulas quedan abiertas mientras el cigüeñal sigue girando: **los pistones golpean las válvulas** y las doblan. Son los **motores de interferencia**, y en ellos una banda rota puede costar una reparación de la cabeza o de todo el motor. En los **no interferentes**, el motor simplemente se apaga.

> **Idea clave:** si tu motor tiene banda de tiempo, cambiarla a tiempo es uno de los mantenimientos más importantes. Consulta el intervalo en el manual.

## Distribución variable (VVT)
Los motores modernos pueden **adelantar o retrasar** el árbol de levas (y a veces cambiar cuánto se abren las válvulas) mientras funcionan. A bajas rpm buscan suavidad y bajo consumo; a altas rpm, potencia. Tienen nombres comerciales distintos según la marca, y dependen de que el **aceite** esté limpio y en su nivel, porque se accionan con su presión.`,
      asi: `Busca en el manual o en el plan de mantenimiento si tu motor tiene **banda** o **cadena** de tiempo: si en la lista de servicios aparece «reemplazar la banda de distribución a los X km», es banda. Al frente o al lado del motor verás una **tapa de plástico** (banda) o una tapa metálica atornillada al bloque (cadena). No la confundas con la **banda de accesorios**, que está a la vista y mueve el alternador.`,
      ej: `**Calcular cuándo toca la banda.** El manual del carro de Mario dice: «Banda de tiempo cada 100 000 km o 6 años, lo que ocurra primero». Su carro es de 2018, tiene 72 000 km y estamos en 2025. Por kilometraje le faltan 28 000 km, pero por tiempo ya cumplió 7 años: **debe cambiarla ya**. La goma envejece aunque el carro se use poco. Es un motor de interferencia, así que una rotura podría dañar las válvulas.`,
      prac: { s:"v", t:"Averigua el tipo de distribución de tu motor", tiempo:"15 min", h:"Manual del propietario o ficha técnica, [Mi garaje](#/garaje).", pasos:["Busca en el manual si tu motor usa banda o cadena de tiempo y su intervalo de cambio.", "Averigua si es un motor de interferencia (búscalo por el código del motor).", "Si es banda, anota el kilometraje y la fecha del último cambio en [Mi garaje](#/garaje).", "Cuenta si tu motor es SOHC, DOHC u OHV según su ficha técnica."], obs:"Sabes cuándo toca el próximo cambio de banda o qué ruido vigilar si es cadena.", alt:"Busca la ficha técnica de un motor común de tu país." },
      mitos: ["«La cadena de tiempo dura para siempre.» Está diseñada para durar mucho, pero se estira, sobre todo con aceite viejo o de mala calidad.", "«Si la banda se ve bien, no hay que cambiarla.» Se degrada por dentro: se cambia por kilometraje o por tiempo, lo que llegue primero.", "«La banda de accesorios y la de tiempo son la misma.» La de accesorios mueve el alternador y otros equipos; la de tiempo sincroniza las válvulas y suele estar oculta."],
      taller: `El cambio de banda de tiempo es un trabajo de taller (🔴 para la mayoría de las personas): hay que **sincronizar** el cigüeñal y los árboles de levas con marcas precisas o herramientas especiales; un diente de error puede dañar el motor. Acude también si oyes un **traqueteo metálico** al arrancar en frío que dura unos segundos: puede ser una cadena estirada o su tensor.`,
      res: ["El árbol de levas abre las válvulas y gira a la mitad de la velocidad del cigüeñal.", "OHV usa varillas; SOHC, un árbol en la cabeza; DOHC, dos árboles y 4 válvulas por cilindro.", "La banda de tiempo se cambia por km o por años; la cadena dura más pero se estira.", "En un motor de interferencia, una banda rota hace que los pistones golpeen las válvulas.", "La distribución variable ajusta las válvulas según las rpm y depende de un aceite limpio."],
      q: [
        { t:"om", p:"¿A qué velocidad gira el árbol de levas respecto al cigüeñal?", o:["A la mitad", "Al doble", "A la misma", "A una cuarta parte"], c:0, e:"Cada válvula se abre una vez cada dos vueltas del cigüeñal." },
        { t:"om", p:"¿Qué pasa en un motor de interferencia si se rompe la banda de tiempo?", o:["Los pistones pueden golpear y doblar las válvulas", "Solo se apaga sin daños", "Sube la potencia", "Se descarga la batería"], c:0, e:"Las válvulas quedan abiertas en el camino del pistón." },
        { t:"vf", p:"La banda de tiempo se cambia por kilometraje o por años, lo que ocurra primero.", c:true, e:"La goma envejece aunque el carro se use poco." },
        { t:"om", p:"¿Qué significa DOHC?", o:["Doble árbol de levas en la cabeza", "Diésel con orden de encendido alto", "Distribución de una sola válvula", "Dirección hidráulica"], c:0, e:"Un árbol para la admisión y otro para el escape." },
        { t:"om", p:"La distribución variable se acciona normalmente con…", o:["La presión del aceite del motor", "El refrigerante", "La gasolina", "El aire acondicionado"], c:0, e:"Por eso un aceite sucio o bajo puede causar fallas de VVT." }
      ]
    },
    {
      id: "3.6", t: "Cilindrada y relación de compresión", min: 40,
      d: "Diámetro × carrera × cilindros; relación típica en gasolina (9–13:1) y en diésel (15–22:1); ejemplos resueltos.",
      preg: "¿Qué significa exactamente que un motor sea «de 1,6 litros»? ¿Tiene 1,6 litros de gasolina dentro?",
      obj: ["Calcular la cilindrada a partir del diámetro, la carrera y los cilindros.", "Calcular la relación de compresión.", "Interpretar estos valores en una ficha técnica."],
      txt: `## La cilindrada
La **cilindrada** es el volumen que **barren** todos los pistones al ir del PMS al PMI. No tiene nada que ver con la gasolina: es un volumen de aire. Un motor de 1,6 L aspira, en teoría, 1,6 litros de aire cada dos vueltas (un ciclo completo).

Para un cilindro, el volumen desplazado es el de un cilindro geométrico:

> **Volumen de un cilindro = π/4 × D² × C**

donde **D** es el diámetro del cilindro (en inglés se dice *bore*) y **C** la carrera del pistón. Multiplicado por el número de cilindros da la **cilindrada total**. Si D y C están en centímetros, el resultado sale en cm³ (cc).

- **Cuadrado:** diámetro igual a la carrera.
- **Supercuadrado:** diámetro mayor que la carrera: pistones anchos y carrera corta, gira alto (deportivos, motos).
- **Carrera larga:** carrera mayor que el diámetro: buen par a bajas rpm (diésel, motores de bajo consumo).

## La relación de compresión
Indica **cuántas veces** se comprime la mezcla. Se compara el volumen total cuando el pistón está abajo (volumen desplazado de un cilindro + cámara de combustión) con el volumen que queda cuando está arriba (solo la cámara):

> **RC = (Vd + Vc) / Vc**

donde **Vd** es el volumen desplazado por un cilindro y **Vc** el volumen de la cámara de combustión.

| Motor | Relación típica |
|---|---|
| Gasolina antiguo o turbo | 8 – 10 : 1 |
| Gasolina moderno aspirado | 10 – 13 : 1 |
| Gasolina de ciclo Atkinson (híbridos) | 12 – 14 : 1 |
| Diésel | 15 – 22 : 1 |

Más compresión da **más eficiencia** (se aprovecha mejor la energía), pero en gasolina aumenta el riesgo de **detonación**: por eso necesita más octanaje (lección [3.8](#/leccion/3.8)). El diésel necesita mucha compresión para que el aire se caliente tanto que el combustible se encienda solo (lección [4.4](#/leccion/4.4)).

## ¿Más cilindrada es mejor?
Con la misma tecnología, más cilindrada da más par y potencia, pero también más peso, más fricción y más consumo. Por eso hoy se usan motores más pequeños con turbo (*downsizing*): un 1,0 L turbo puede dar lo mismo que un 1,6 L aspirado.`,
      asi: `Busca en la ficha técnica de tu motor: «cilindrada», «diámetro × carrera» y «relación de compresión». Por ejemplo: «1598 cc, 78 × 83,6 mm, 10,7:1». Con esos datos puedes comprobar la cilindrada con la [calculadora C1](#/calculadora/C1).`,
      form: `- **Cilindrada = π/4 × D² × C × número de cilindros** (en cm, resultado en cc).
- **RC = (Vd + Vc) / Vc**, con Vd por cilindro.
- 1 L = 1000 cc.`,
      ej: `**Motor de 4 cilindros, 81 mm × 77,4 mm.**
1. D = 8,1 cm; C = 7,74 cm.
2. Un cilindro: 0,7854 × 8,1² × 7,74 = 0,7854 × 65,61 × 7,74 ≈ **398,8 cc**.
3. Cuatro cilindros: 398,8 × 4 ≈ **1595 cc ≈ 1,6 L**.
4. Si la cámara de combustión mide 40 cc: RC = (398,8 + 40) / 40 ≈ **11 : 1**.
Comprueba con las calculadoras [C1](#/calculadora/C1) y [C2](#/calculadora/C2).`,
      prac: { s:"v", t:"Calcula la cilindrada de tu motor", tiempo:"15 min", h:"Ficha técnica de tu motor, las calculadoras C1 y C2.", pasos:["Busca el diámetro y la carrera de tu motor.", "Calcula a mano la cilindrada de un cilindro y la total.", "Compruébalo con la [calculadora C1](#/calculadora/C1).", "Si conoces la relación de compresión, calcula con [C2](#/calculadora/C2) qué volumen de cámara le corresponde."], obs:"Tu resultado coincide (con unos pocos cc de diferencia por redondeos) con la cilindrada oficial.", alt:"Usa el V8 de 101,6 × 88,4 mm de una pickup clásica.", calc:"C1" },
      mitos: ["«Un motor de 2 L gasta 2 litros por vuelta.» La cilindrada es volumen de aire, no de combustible.", "«Más compresión siempre es mejor.» En gasolina, más compresión exige más octanaje o aparece la detonación.", "«Un motor pequeño con turbo dura menos.» Bien mantenido dura mucho; es más exigente con el aceite y el enfriamiento."],
      taller: `Si sospechas que un cilindro tiene poca compresión (tiembla, consume aceite, no tiene fuerza), un taller puede hacer una **prueba de compresión**: se mide la presión de cada cilindro al girar el motor con la marcha. Las lecturas deben ser parecidas entre sí; una diferencia de más de un 10–15 % indica anillos, válvulas o junta dañados.`,
      res: ["La cilindrada es el volumen que barren los pistones, no combustible.", "Cilindrada = π/4 × D² × C × cilindros.", "RC = (Vd + Vc) / Vc.", "Gasolina: 9–13:1; diésel: 15–22:1.", "Más compresión da más eficiencia, pero en gasolina exige más octanaje."],
      q: [
        { t:"om", p:"¿Qué es la cilindrada?", o:["El volumen que barren los pistones", "La cantidad de gasolina del tanque", "El peso del motor", "La potencia máxima"], c:0, e:"Es un volumen de aire, en cc o litros." },
        { t:"num", p:"Un cilindro desplaza 500 cc y el motor tiene 4. ¿Cuál es la cilindrada en litros?", r:2, tol:0.01, u:"L", e:"500 × 4 = 2000 cc = 2,0 L." },
        { t:"num", p:"Vd = 450 cc y Vc = 50 cc. ¿Cuál es la relación de compresión (x : 1)?", r:10, tol:0.01, e:"(450 + 50) / 50 = 10 : 1." },
        { t:"om", p:"¿Qué motor tiene normalmente la relación de compresión más alta?", o:["Diésel", "Gasolina turbo", "Gasolina antiguo", "Todos igual"], c:0, e:"El diésel necesita 15–22 : 1 para encenderse por compresión." },
        { t:"vf", p:"Un motor con diámetro mayor que la carrera (supercuadrado) suele girar a más rpm.", c:true, e:"La carrera corta permite más rpm con menos velocidad del pistón." }
      ]
    },
    {
      id: "3.7", t: "Combustión y mezcla aire-combustible", min: 40,
      d: "Mezcla estequiométrica 14,7:1, lambda, mezcla rica y pobre, y sus efectos.",
      preg: "Para quemar 1 kg de gasolina hacen falta casi 15 kg de aire, unos 12 000 litros. ¿Cómo sabe el motor cuánto aire está entrando?",
      obj: ["Explicar la mezcla estequiométrica y el factor lambda.", "Describir los efectos de una mezcla rica y una pobre.", "Relacionar la mezcla con el consumo, la potencia y las emisiones."],
      txt: `La gasolina está formada sobre todo por **hidrocarburos**: moléculas de carbono e hidrógeno. Al quemarse con el **oxígeno** del aire producen, idealmente, **dióxido de carbono (CO₂)** y **agua (H₂O)**, y liberan calor.

## La mezcla estequiométrica
Para que **todo** el combustible se queme con **todo** el oxígeno, sin que sobre nada, hace falta una proporción exacta: la **mezcla estequiométrica**. Para la gasolina es de unos

> **14,7 kg de aire por cada kg de gasolina (14,7 : 1)**

Para el diésel es de unos 14,5 : 1 y para el etanol puro, 9 : 1. Como el aire pesa poco (1,2 g por litro), 14,7 kg de aire son unos **12 000 litros** por cada kilo de gasolina (1,35 L).

## El factor lambda (λ)
Lambda compara la mezcla real con la ideal:

> **λ = mezcla real / mezcla estequiométrica**

| Lambda | Mezcla | Efectos |
|---|---|---|
| **λ = 1** | Estequiométrica | Lo que busca la computadora casi siempre; el catalizador trabaja al máximo. |
| **λ < 1** (por ejemplo, 0,85) | **Rica**: sobra combustible | Más potencia máxima y motor más frío, pero más consumo, hollín, humo negro y CO. |
| **λ > 1** (por ejemplo, 1,1) | **Pobre**: sobra aire | Menos consumo, pero menos potencia, más temperatura, más NOx y riesgo de detonación y de dañar válvulas o pistones. |

La computadora del motor (ECU) mide el aire que entra (sensor MAF o MAP), calcula cuánto combustible inyectar y luego **comprueba** el resultado con el **sensor de oxígeno** del escape, corrigiendo continuamente (lección [6.8](#/leccion/6.8)).

## ¿Cuándo enriquece la mezcla la computadora?
- **En frío:** parte del combustible se condensa en las paredes frías; hay que inyectar más.
- **A plena carga:** acelerando a fondo, la ECU enriquece un poco para obtener la máxima potencia y proteger el motor del calor.
- **En aceleraciones bruscas.**
Y la empobrece o corta la inyección al **desacelerar** con una marcha puesta.

## Lo que sale del escape
Incluso con λ = 1 la combustión nunca es perfecta. Además de CO₂ y agua salen pequeñas cantidades de:
- **CO (monóxido de carbono):** combustión incompleta; muy tóxico.
- **HC (hidrocarburos sin quemar).**
- **NOx (óxidos de nitrógeno):** se forman cuando el nitrógeno del aire reacciona a altas temperaturas.
El **catalizador** convierte la mayor parte de esos tres en sustancias menos dañinas (lección [8.2](#/leccion/8.2)).`,
      asi: `Mira la salida del escape de tu carro con el motor caliente: debe estar limpia o con un poco de hollín gris claro. Un hollín **negro y aceitoso** o humo negro al acelerar indica mezcla rica; manchas blancas muy limpias pueden indicar mezcla pobre. En un día frío, el agua de la combustión sale como vapor blanco que desaparece en segundos: eso es normal.`,
      ej: `**¿Cuánto aire necesita el motor?** Un motor consume 8 litros de gasolina por hora en carretera. La gasolina pesa unos 0,74 kg/L.
1. Masa de gasolina = 8 × 0,74 = **5,9 kg/h**.
2. Aire necesario con λ = 1 = 5,9 × 14,7 ≈ **87 kg/h**.
3. En volumen (1,2 kg por cada 1000 L): 87 / 1,2 ≈ **72 500 litros de aire por hora**, unos 20 litros por segundo. Por eso el filtro de aire limpio es tan importante (lección [18.5](#/leccion/18.5)).`,
      prac: { s:"v", t:"Experimenta con la mezcla en la simulación", tiempo:"15 min", h:"La simulación S5.", pasos:["Abre la simulación [Mezcla aire-combustible](#/simulacion/S5).", "Pon lambda en 1 y anota la potencia, la temperatura y las emisiones.", "Enriquece la mezcla a 0,85 y luego empobrécela a 1,15; anota los cambios.", "Explica por qué la computadora busca λ = 1 casi todo el tiempo."], obs:"Con mezcla rica sube el CO y el humo; con pobre sube la temperatura y los NOx.", sim:"S5" },
      mitos: ["«Una mezcla más rica siempre da más potencia.» Solo un poco; más allá, la potencia baja y el motor se ahoga.", "«El vapor blanco del escape en frío es una falla.» Es agua de la combustión condensada; si desaparece al calentarse, es normal.", "«El CO₂ y el CO son lo mismo.» El CO₂ es el producto normal de la combustión; el CO es tóxico y señal de combustión incompleta."],
      taller: `Si el carro huele mucho a gasolina, echa humo negro, consume más de lo normal o el escape tiene hollín negro aceitoso, la mezcla está rica: puede ser un sensor (de oxígeno, MAF, temperatura), un inyector que gotea o un regulador de presión. Si tienes el Check Engine encendido, lee el código (lección [6.7](#/leccion/6.7)).`,
      res: ["La mezcla ideal para la gasolina es de 14,7 kg de aire por kg de combustible.", "λ = 1 es la mezcla ideal; menor que 1 es rica y mayor que 1 es pobre.", "La mezcla rica gasta más y contamina; la pobre calienta el motor y produce NOx.", "La ECU ajusta la mezcla con los sensores de aire y de oxígeno.", "El catalizador reduce CO, HC y NOx."],
      q: [
        { t:"om", p:"¿Cuál es la mezcla estequiométrica de la gasolina?", o:["14,7 : 1", "1 : 1", "50 : 1", "7 : 1"], c:0, e:"14,7 kg de aire por cada kg de gasolina." },
        { t:"om", p:"¿Qué significa λ = 0,85?", o:["Mezcla rica: sobra combustible", "Mezcla pobre: sobra aire", "Mezcla ideal", "Motor apagado"], c:0, e:"Lambda menor que 1 indica mezcla rica." },
        { t:"vf", p:"Una mezcla pobre aumenta la temperatura de combustión y los óxidos de nitrógeno.", c:true, e:"Por eso puede dañar válvulas y pistones." },
        { t:"om", p:"¿Qué sensor comprueba la mezcla en el escape?", o:["El sensor de oxígeno", "El sensor de temperatura del aceite", "El sensor de velocidad", "El sensor de lluvia"], c:0, e:"Indica a la ECU si la mezcla salió rica o pobre." },
        { t:"num", p:"¿Cuántos kg de aire hacen falta para quemar 2 kg de gasolina con λ = 1?", r:29.4, tol:0.01, u:"kg", e:"2 × 14,7 = 29,4 kg." }
      ]
    },
    {
      id: "3.8", t: "Detonación, preencendido y octanaje", min: 35,
      d: "El «cascabeleo», qué mide el octanaje (RON/AKI), cuándo vale la pena la gasolina premium.",
      preg: "¿La gasolina premium tiene «más energía» que la regular? ¿Vale la pena ponérsela a cualquier carro?",
      obj: ["Explicar qué son la detonación y el preencendido.", "Definir el octanaje y sus escalas.", "Decidir qué gasolina usar en un carro."],
      txt: `## La combustión normal
Después de la chispa, la llama avanza desde la bujía como una ola que recorre la cámara de forma ordenada en unas 2 milésimas de segundo. La presión sube de manera progresiva y empuja el pistón.

## La detonación (cascabeleo)
A veces, mientras la llama avanza, la mezcla que todavía no se ha quemado (en las orillas de la cámara) se calienta y se comprime tanto que **explota sola**, de golpe. Dos frentes de llama chocan y producen una onda de presión que golpea el pistón como un martillo. Se oye como un **cascabeleo** o un tintineo metálico al acelerar con el motor cargado (subiendo una cuesta en marcha alta). Una detonación fuerte y repetida puede **romper anillos, perforar pistones** y dañar la junta de cabeza.

Causas: compresión alta, gasolina de **bajo octanaje**, motor muy caliente, exceso de carbón en la cámara, encendido demasiado adelantado, mezcla pobre o mucha carga a bajas rpm.

Los motores modernos tienen un **sensor de detonación** (un micrófono atornillado al bloque): cuando «oye» la detonación, la computadora **retrasa el encendido** para eliminarla. El motor queda protegido, pero pierde algo de potencia y eficiencia.

## El preencendido
Es parecido pero distinto: la mezcla se enciende **antes** de la chispa por un punto caliente (una bujía demasiado caliente, un depósito de carbón al rojo). Es todavía más destructivo. En motores turbo pequeños existe un preencendido a bajas rpm (LSPI) que los fabricantes combaten con aceites especiales.

## El octanaje
El **octanaje** mide la **resistencia de la gasolina a la detonación**. **No** mide la energía: una gasolina de 91 octanos tiene prácticamente la misma energía por litro que una de 87.

Hay dos escalas principales:
- **RON** (método de investigación): la que se usa en Europa y gran parte de Sudamérica. Valores típicos: 95 y 98.
- **AKI = (RON + MON) / 2**: la que se usa en Estados Unidos, Canadá y México. Valores típicos: 87 (regular) y 91–93 (premium). Un 87 AKI equivale más o menos a un 91–92 RON.

Por eso «95» en España y «87» en México pueden ser gasolinas parecidas: están medidas con escalas distintas.

## ¿Qué gasolina debo usar?
- Usa el octanaje **mínimo que indica el manual** (o la tapa del tanque).
- Si el manual dice **«regular»**, poner premium **no da más potencia ni rinde más**: es gastar de más.
- Si dice **«premium requerida»** (motores de alta compresión o turbo), usar regular hace que el sensor retrase el encendido: menos potencia, más consumo y, en casos extremos, daños.
- Si dice **«premium recomendada»**, funciona con regular, pero rinde un poco mejor con premium.`,
      asi: `Abre la tapita del tanque de tu carro: muchas veces trae una etiqueta con el octanaje mínimo («87 AKI», «95 RON» o «sólo gasolina sin plomo»). Si no, búscalo en el manual en la sección de combustible. Anótalo en tu ficha de [Mi garaje](#/garaje).`,
      ej: `**¿Vale la pena la premium?** El carro de Elena pide gasolina regular de 87. La premium cuesta un 12 % más. Ella la usa pensando que «rinde más». En la práctica, su motor está diseñado para 87: no hay detonación que evitar y la energía por litro es la misma. Su rendimiento no cambia y gasta un 12 % más en combustible. En cambio, el carro turbo de su hermano dice «premium requerida»: con regular, el sensor de detonación retrasa el encendido, pierde fuerza en las subidas y gasta más; para él, la premium sí es lo correcto.`,
      prac: { s:"v", t:"Averigua qué gasolina necesita tu carro", tiempo:"10 min", h:"Manual del propietario, tapita del tanque.", pasos:["Busca en la tapita o en el manual el octanaje mínimo y si es «requerido» o «recomendado».", "Averigua si en tu país se mide en RON o en AKI.", "Calcula cuánto gastarías de más al año con premium si tu carro no la necesita (usa tus litros por mes).", "Anótalo en [Mi garaje](#/garaje)."], obs:"Sabes qué gasolina necesitas y cuánto ahorras usando la correcta.", alt:"Usa un carro de ejemplo que gasta 120 L al mes." },
      mitos: ["«La premium tiene más energía.» Tiene más resistencia a la detonación, no más energía.", "«La premium limpia el motor.» Los aditivos limpiadores existen en todas las gasolinas de buena calidad; el octanaje no limpia nada.", "«Un poco de cascabeleo es normal.» Un cascabeleo audible y frecuente indica un problema: revisa la gasolina, el sensor de detonación y la temperatura del motor."],
      taller: `Si oyes cascabeleo frecuente al acelerar, aunque uses el octanaje correcto, revisa: depósitos de carbón (limpieza), bujías de grado térmico equivocado, sensor de detonación, sobrecalentamiento o mezcla pobre (un sensor o una toma de aire falsa).`,
      res: ["La detonación es una explosión espontánea de la mezcla que golpea el pistón.", "El sensor de detonación hace que la ECU retrase el encendido para proteger el motor.", "El octanaje mide la resistencia a la detonación, no la energía.", "RON (Europa) y AKI (Norteamérica) son escalas distintas: 87 AKI ≈ 91–92 RON.", "Usa el octanaje que pide el manual: más no rinde más si no lo necesita."],
      q: [
        { t:"om", p:"¿Qué mide el octanaje?", o:["La resistencia de la gasolina a la detonación", "La energía por litro", "El precio", "La cantidad de aditivos"], c:0, e:"Una premium tiene la misma energía que una regular." },
        { t:"om", p:"¿Cómo suena la detonación?", o:["Como un cascabeleo metálico al acelerar con carga", "Como un chillido al frenar", "Como un zumbido de llantas", "No suena"], c:0, e:"Por eso también se llama cascabeleo." },
        { t:"vf", p:"Poner gasolina premium a un carro que pide regular aumenta claramente la potencia y el rendimiento.", c:false, e:"Si el motor no detona con regular, la premium no aporta nada." },
        { t:"om", p:"¿Qué hace la computadora cuando el sensor detecta detonación?", o:["Retrasa el encendido", "Apaga el motor", "Enciende el aire acondicionado", "Aumenta la presión de las llantas"], c:0, e:"Así elimina la detonación, a cambio de algo de potencia." },
        { t:"om", p:"Una gasolina de 87 AKI (México) equivale más o menos a…", o:["91–92 RON", "87 RON", "98 RON", "75 RON"], c:0, e:"Las escalas son distintas; la AKI es el promedio de RON y MON." }
      ]
    },
    {
      id: "3.9", t: "Curvas de par y potencia", min: 40,
      d: "Leer una ficha técnica y una gráfica de dinamómetro; rango útil de rpm; zona roja.",
      preg: "Dos carros tienen 150 HP, pero uno se siente mucho más «fuerte» en la ciudad. ¿Cómo se ve eso en una gráfica?",
      obj: ["Interpretar una curva de par y una de potencia.", "Identificar el rango útil de rpm de un motor.", "Usar la información para manejar mejor."],
      txt: `Las cifras de la ficha técnica («150 HP a 6000 rpm, 200 N·m a 4000 rpm») son solo los **picos**. Para saber cómo se comporta un motor hay que ver sus **curvas**: el par y la potencia en **todo** el rango de rpm, medidos en un **dinamómetro**.

## Cómo se lee la gráfica
- En el eje horizontal están las **rpm**.
- La **curva de par** suele subir rápido, mantenerse plana en una zona y caer a altas rpm (el motor ya no alcanza a llenar bien los cilindros).
- La **curva de potencia** sube casi en línea recta y llega a su máximo **después** del par máximo, porque potencia = par × rpm: aunque el par empiece a bajar, las rpm siguen subiendo.
- Las dos curvas (en HP y lb·ft) **se cruzan siempre en 5252 rpm**, por la forma en que se definen esas unidades.

## Tres tipos de motor
| Tipo | Forma de la curva de par | Cómo se siente |
|---|---|---|
| **Gasolina aspirado** | Sube poco a poco, máximo a 4000–5000 rpm | Hay que revolucionarlo para sentirlo fuerte. |
| **Gasolina turbo moderno** | Plana desde 1500–2000 rpm hasta 4500 | Empuja fuerte desde abajo, ideal para la ciudad. |
| **Diésel** | Muy alta entre 1500 y 2500 rpm, cae pronto | Fuerza enorme abajo, poco interés en revolucionarlo. |

Un motor con una curva de par **plana y ancha** es «elástico»: responde bien en casi cualquier marcha y obliga a cambiar menos.

## El rango útil y la zona roja
- Para **ahorrar combustible**, conviene circular cerca del **inicio de la zona de par alto** con poca aceleración (en muchos motores de gasolina, entre 1800 y 2500 rpm).
- Para **acelerar al máximo** (incorporarte a una autopista, rebasar), conviene mantener el motor entre el **par máximo y la potencia máxima**.
- La **zona roja** del tacómetro marca las rpm máximas seguras. La computadora corta la inyección poco antes (limitador), pero en un carro manual, **bajar de marcha a alta velocidad** puede llevar el motor por encima de la zona roja de forma mecánica: se pueden dañar las válvulas.

## Potencia «en el motor» y «en la rueda»
Las fichas técnicas dan la potencia **en el cigüeñal**. En un dinamómetro de rodillos se mide **en las ruedas**, y sale entre un **10 y un 20 % menos** por las pérdidas de la transmisión. No es que el fabricante mienta: se mide en lugares distintos.`,
      asi: `Fíjate en el tacómetro de tu carro cuando subes una cuesta en una marcha alta: si el motor «se ahoga» por debajo de cierto número de rpm, estás por debajo de su zona de par útil; baja una marcha. Anota a cuántas rpm empieza a «despertar» tu motor: esa es la zona baja de su curva de par alto.`,
      ej: `**Leer la ficha.** Un motor: 150 HP a 6000 rpm; 200 N·m a 4000 rpm.
1. Potencia en el par máximo: 200 × 4000 / 9549 ≈ 83,8 kW ≈ **112 HP**. A 4000 rpm todavía no da la potencia máxima.
2. Par en la potencia máxima: 150 HP = 111,9 kW → 111,9 × 9549 / 6000 ≈ **178 N·m**. A 6000 rpm el par ya bajó de 200 a 178 N·m, pero la potencia es mayor porque gira más rápido.
3. Rango para acelerar al máximo: entre 4000 y 6000 rpm. Rango económico: unas 2000–2500 rpm con el acelerador suave.`,
      prac: { s:"v", t:"Compara curvas de par en la simulación", tiempo:"15 min", h:"La simulación S3 y la calculadora C3.", pasos:["Abre la simulación [S3](#/simulacion/S3) y compara la curva de un motor de gasolina con la de un diésel.", "Anota en qué rpm tiene cada uno su par máximo.", "Con la [calculadora C3](#/calculadora/C3), calcula la potencia de cada uno en su par máximo con datos reales de dos fichas técnicas.", "Decide cuál prefieres para la ciudad, para remolcar y para carretera."], obs:"El diésel tiene su par máximo mucho más abajo que el de gasolina.", sim:"S3" },
      mitos: ["«El que tiene más HP siempre es más rápido.» Importan también el par a bajas y medias rpm, el peso y las relaciones de la caja.", "«Hay que llevar el motor siempre en la zona roja para que no se carbone.» Basta con usarlo de vez en cuando en todo su rango y con buen mantenimiento.", "«Si el dinamómetro da menos que la ficha, me engañaron.» El dinamómetro de rodillos mide en las ruedas, con las pérdidas de la transmisión."],
      taller: `Si notas que el motor perdió fuerza en todo el rango (no solo en una marcha), puede haber una restricción: filtro de aire, catalizador obstruido, presión de combustible baja, turbo que no sopla o un sensor con lecturas falsas. Un taller puede comparar la potencia en un dinamómetro antes y después de una reparación.`,
      res: ["La ficha técnica da solo los picos; las curvas muestran todo el rango.", "La potencia máxima llega a más rpm que el par máximo.", "En HP y lb·ft las curvas se cruzan en 5252 rpm.", "Para ahorrar, conviene el inicio de la zona de par alto; para acelerar, entre el par y la potencia máximos.", "La potencia en la rueda es un 10–20 % menor que en el cigüeñal."],
      q: [
        { t:"om", p:"¿Por qué la potencia máxima llega a más rpm que el par máximo?", o:["Porque potencia = par × rpm, y las rpm siguen subiendo", "Porque el turbo se apaga", "Porque el aceite se calienta", "Es un error de medición"], c:0, e:"Aunque el par baje un poco, las rpm compensan." },
        { t:"om", p:"Un motor «elástico» tiene una curva de par…", o:["Plana y ancha", "Muy estrecha y alta", "Que solo sube en la zona roja", "Que baja desde el ralentí"], c:0, e:"Responde bien en casi cualquier marcha." },
        { t:"vf", p:"La potencia medida en un dinamómetro de rodillos suele ser menor que la de la ficha técnica.", c:true, e:"Se mide en las ruedas, después de las pérdidas de la transmisión." },
        { t:"num", p:"Un motor da 180 N·m a 5305 rpm. ¿Cuántos kW entrega? (redondea)", r:100, tol:0.02, u:"kW", e:"180 × 5305 / 9549 ≈ 100 kW." },
        { t:"om", p:"¿En qué rango conviene acelerar al máximo para rebasar?", o:["Entre el par máximo y la potencia máxima", "En ralentí", "Siempre en la zona roja", "Por debajo de 1000 rpm"], c:0, e:"Ahí el motor entrega más potencia." }
      ]
    }
  ]
});
