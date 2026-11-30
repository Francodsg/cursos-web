// M6. Redes neuronales
registrarModulo({
  id: "m6", n: 6, nivel: 2, titulo: "Redes neuronales", quizMin: 30, quizN: 20,
  objetivo: "Explicar la neurona artificial, las capas y cómo aprende una red con la retropropagación.",
  clave: "red neuronal neurona pesos sesgo activacion relu sigmoide capas propagacion retropropagacion epocas",
  labs: ["L11", "L12"], calcs: [],
  actividades: ["Calcula a mano la salida de una red de 2 entradas, 2 neuronas ocultas y 1 salida (lección 6.6).", "En el [patio de redes](#/lab/L12), encuentra el número mínimo de neuronas ocultas que resuelve el círculo."],
  extra: [
    { t: "ord", p: "Ordena el ciclo de entrenamiento de una red neuronal.", o: ["Propagación hacia adelante: calcular la salida", "Calcular la pérdida", "Retropropagación: calcular las pendientes", "Actualizar los pesos con el descenso del gradiente"], e: "Se repite millones de veces.", lec: "6-8" },
    { t: "om", p: "¿Cuántos parámetros tiene una neurona con 3 entradas?", o: ["3", "4 (3 pesos y un sesgo)", "1", "6"], c: 1, e: "Un peso por entrada más el sesgo.", lec: "6-3" }
  ],
  lecciones: [
    {
      id: "6-1", t: "La neurona biológica como inspiración", d: "Qué se copió del cerebro y qué no.", min: 30, k: "neurona biologica cerebro sinapsis",
      preg: "Tu cerebro tiene unos 86 mil millones de neuronas. ¿Las redes neuronales artificiales funcionan igual?",
      obj: ["Describir de forma simple una neurona biológica.", "Identificar qué idea se copió para la IA.", "Reconocer las grandes diferencias entre cerebro y redes artificiales."],
      txt: `## La neurona biológica
Una neurona recibe señales de otras por sus **dendritas**, las «suma» en el cuerpo celular y, si la señal total supera un **umbral**, dispara un impulso eléctrico por su **axón** hacia otras neuronas. La conexión entre neuronas se llama **sinapsis**, y su fuerza cambia con la experiencia: así aprendemos. Una idea famosa de Donald Hebb (1949) lo resume: «neuronas que se activan juntas, se conectan más».

## La idea que se copió
En 1943, **Warren McCulloch y Walter Pitts** propusieron una neurona matemática: recibe entradas, las suma con ciertos pesos y se «activa» si pasa un umbral. Rosenblatt (1958) le agregó el aprendizaje: ajustar los pesos con la experiencia.

## Lo que NO se parece
| Cerebro | Red artificial |
|---|---|
| ~86 mil millones de neuronas, ~100 billones de sinapsis | Desde decenas hasta miles de millones de parámetros |
| Pulsos eléctricos en el tiempo | Números que fluyen capa por capa |
| Consume unos 20 watts | Entrenar un modelo grande consume megawatts-hora |
| Aprende continuamente y con pocos ejemplos | Suele entrenarse una vez con muchísimos datos |
| Miles de tipos de neuronas y química compleja | Unidades matemáticas muy simples |

Las redes artificiales están **inspiradas** en el cerebro, como un avión está inspirado en los pájaros: el avión no aletea, pero aprovecha el mismo principio.`,
      clave: "Las redes artificiales copian una idea del cerebro: **sumar señales con pesos y activarse si pasan un umbral**, y aprender cambiando la fuerza de las conexiones. Más allá de eso, son muy distintas.",
      ej: `**Una neurona biológica decidiendo.** Tres neuronas le envían señales con fuerzas distintas:
1. Señal A (fuerte): +3.
2. Señal B (débil): +1.
3. Señal C (inhibidora): −2.
4. Suma = 3 + 1 − 2 = 2. Si su umbral es 1,5 → **dispara**. Si C fuera −3, la suma sería 1 → no dispara. La neurona artificial hace exactamente esta cuenta.`,
      real: "El cerebro humano funciona con unos 20 watts, menos que un foco viejo. Esa eficiencia inspira la investigación en chips «neuromórficos» que imitan el funcionamiento por pulsos.",
      aba: "Doña Mary decide si abre temprano el domingo «sumando señales»: hay partido (+), es quincena (+), llueve (−). No escribe la cuenta, pero su cerebro hace algo parecido.",
      mitos: ["«Una red neuronal es un cerebro digital.» Solo toma una idea muy simplificada.", "«Más neuronas artificiales = más consciencia.» No hay relación demostrada."],
      act: ["Escribe una decisión cotidiana como una neurona: 3 señales con su peso (positivo o negativo), la suma y un umbral.", "Ejemplo: ¿salgo a correr? Buen clima (+2), cansancio (−2), día libre (+1); umbral 0,5. Suma 1 → sí salgo. Cambiar un peso cambia la decisión: eso es aprender."],
      quiz: [
        { t: "om", p: "La conexión entre dos neuronas se llama…", o: ["Sinapsis", "Axón", "Píxel", "Token"], c: 0, e: "Su fuerza cambia con el aprendizaje." },
        { t: "om", p: "¿Quiénes propusieron la primera neurona matemática en 1943?", o: ["McCulloch y Pitts", "Turing y Lovelace", "Hinton y LeCun", "Minsky y Papert"], c: 0, e: "Warren McCulloch y Walter Pitts." },
        { t: "vf", p: "Las redes neuronales artificiales funcionan exactamente igual que el cerebro.", c: false, e: "Solo se inspiran en una idea simple." },
        { t: "om", p: "Aproximadamente, ¿cuánta energía usa el cerebro humano?", o: ["20 watts", "20 megawatts", "2 000 watts", "0 watts"], c: 0, e: "Mucho más eficiente que las computadoras." },
        { t: "om", p: "La idea de Hebb dice que…", o: ["Neuronas que se activan juntas se conectan más", "El cerebro no aprende", "Las neuronas son digitales", "Solo hay un tipo de neurona"], c: 0, e: "La base biológica del aprendizaje." }
      ],
      res: ["Una neurona suma señales y dispara si pasa un umbral.", "El aprendizaje cambia la fuerza de las sinapsis.", "McCulloch y Pitts (1943) crearon la neurona matemática.", "Las redes artificiales son una simplificación muy grande del cerebro.", "Inspiración no es copia: como el avión y el pájaro."]
    },
    {
      id: "6-2", t: "La neurona artificial", d: "Entradas × pesos + sesgo → activación.", min: 40, e: true, lab: "L11", k: "neurona artificial perceptron pesos suma activacion",
      preg: "¿Cómo se escribe una neurona en una sola línea de matemáticas?",
      obj: ["Calcular la salida de una neurona artificial.", "Identificar entradas, pesos, sesgo y activación.", "Entrenar un perceptrón en el laboratorio."],
      txt: `Una **neurona artificial** hace dos cosas:

1. **Suma ponderada**: multiplica cada entrada por su peso, suma todo y le agrega un sesgo.

> z = w₁·x₁ + w₂·x₂ + … + b

2. **Activación**: pasa z por una función que decide la salida.

> salida = f(z)

## Las piezas
| Pieza | Qué es | Analogía |
|---|---|---|
| Entradas (x) | Los datos | Las señales que llegan |
| Pesos (w) | Importancia de cada entrada | Volumen de cada señal |
| Sesgo (b) | Ajuste base | Qué tan fácil se activa |
| Activación (f) | Función que transforma la suma | El umbral de disparo |

## El perceptrón
Con activación **escalón** (sale 1 si z ≥ 0, si no 0), la neurona es un **perceptrón**. Aprende así: cuando se equivoca, mueve cada peso un poco en la dirección que corrige el error:

> w ← w + tasa × (correcto − predicho) × x

## Qué puede hacer una sola neurona
Separar dos clases con **una línea recta** (o un plano). Por eso aprende AND y OR, pero no XOR (lección 2.4).`,
      clave: "Una neurona calcula **z = Σ pesos × entradas + sesgo** y la pasa por una **activación**. Sola, solo puede separar con una línea recta.",
      ej: `**Neurona que decide si reponer un producto.**
- Entradas: x₁ = 1 si quedan menos de 5 piezas; x₂ = 1 si es fin de semana.
- Pesos: w₁ = 2, w₂ = 1; sesgo b = −1,5; activación escalón.
1. Quedan 3 piezas y es martes: z = 2·1 + 1·0 − 1,5 = 0,5 ≥ 0 → **reponer**.
2. Quedan 20 y es sábado: z = 0 + 1 − 1,5 = −0,5 → no reponer.
3. Quedan 3 y es sábado: z = 2 + 1 − 1,5 = 1,5 → reponer.`,
      dentro: "Abajo está el perceptrón del laboratorio L11. Entrena con AND paso a paso y mira cómo cambian los pesos y la línea de decisión.",
      real: "El Mark I Perceptron de 1958 implementaba los pesos con potenciómetros que se ajustaban con motores eléctricos durante el aprendizaje.",
      aba: "La regla de reposición del ejemplo es una neurona. Si Doña Mary nota que repone de más en fin de semana, bajar el peso w₂ es «aprender».",
      mitos: ["«Una neurona sola puede aprender cualquier cosa.» Solo separaciones rectas.", "«Los pesos los pone el programador.» Se aprenden con los datos."],
      act: ["Calcula la salida de una neurona con x = (1, 0), w = (0,5; −1), b = 0,2 y activación escalón. Luego con x = (0, 1).", "Para (1, 0): z = 0,5 + 0 + 0,2 = 0,7 → 1. Para (0, 1): z = 0 − 1 + 0,2 = −0,8 → 0."],
      quiz: [
        { t: "om", p: "La suma ponderada de una neurona es…", o: ["Σ pesos × entradas + sesgo", "El promedio de las entradas", "El mayor peso", "La entrada más grande"], c: 0, e: "z = w·x + b." },
        { t: "om", p: "Con x = (1, 1), w = (2, −1) y b = 0, z vale…", o: ["1", "3", "−1", "0"], c: 0, e: "2 − 1 + 0 = 1." },
        { t: "om", p: "El perceptrón usa una activación de tipo…", o: ["Escalón", "Coseno", "Lineal infinita", "Logarítmica"], c: 0, e: "Sale 0 o 1." },
        { t: "vf", p: "Una sola neurona puede aprender la función XOR.", c: false, e: "XOR necesita al menos dos capas." },
        { t: "om", p: "En el perceptrón, si acierta un ejemplo, sus pesos…", o: ["No cambian", "Se duplican", "Se borran", "Cambian al azar"], c: 0, e: "El error es 0, así que no hay ajuste." }
      ],
      res: ["La neurona calcula una suma ponderada más un sesgo.", "Después aplica una función de activación.", "Con activación escalón es un perceptrón.", "Aprende ajustando pesos cuando se equivoca.", "Sola, solo separa con una línea recta."]
    },
    {
      id: "6-3", t: "Pesos y sesgo", d: "Ajustar «perillas»; cálculo a mano.", min: 35, e: true, k: "pesos sesgo parametros perillas",
      preg: "Si una red neuronal es una máquina con millones de perillas, ¿qué hace cada perilla?",
      obj: ["Interpretar el efecto de cambiar un peso o el sesgo.", "Contar los parámetros de una capa.", "Relacionar pesos con lo que la red «sabe»."],
      txt: `## El peso: importancia y signo
- Un peso **grande positivo** hace que esa entrada empuje fuerte hacia activarse.
- Un peso **negativo** la frena.
- Un peso **cerca de 0** significa que esa entrada casi no importa.

## El sesgo: el punto de partida
El sesgo b desplaza el umbral. Con un sesgo muy negativo, la neurona necesita mucha evidencia para activarse; con uno positivo, se activa casi siempre. En la gráfica de una sola neurona, los pesos **giran** la línea de decisión y el sesgo la **desplaza**.

## Contar parámetros
Una capa con **n entradas** y **m neuronas** tiene:

> parámetros = n × m (pesos) + m (sesgos)

Ejemplo: una imagen de 28 × 28 = 784 píxeles conectada a 100 neuronas → 784 × 100 + 100 = **78 500 parámetros**, solo en la primera capa.

## Lo que la red «sabe» vive en los pesos
Después del entrenamiento, todo lo aprendido está guardado en esos números. Un archivo de modelo descargable es, básicamente, una lista gigantesca de pesos. Por eso compartir los pesos de un modelo («modelo de pesos abiertos») es compartir el modelo entrenado.

## Al empezar, pesos al azar
Si todos los pesos empezaran iguales, todas las neuronas aprenderían lo mismo. Se inicializan con valores pequeños al azar para que cada una tome un camino distinto.`,
      clave: "Cada **peso** dice cuánto y en qué sentido importa una entrada; el **sesgo** mueve el punto de partida. Una capa tiene **entradas × neuronas + neuronas** parámetros. Todo lo aprendido vive en esos números.",
      ej: `**Contar los parámetros de una red pequeña.** 4 entradas → 8 neuronas ocultas → 3 salidas.
1. Capa oculta: 4 × 8 + 8 = 40.
2. Capa de salida: 8 × 3 + 3 = 27.
3. Total: **67 parámetros**.
4. Un modelo de lenguaje de 7 mil millones de parámetros tiene unos cien millones de veces más.`,
      real: "Cuando una empresa publica un modelo de «pesos abiertos» (como algunas familias de Llama, Mistral, Qwen o Gemma), cualquiera puede descargar esos números y ejecutar el modelo en sus propias computadoras.",
      aba: "En la regla de reposición de Doña Mary, el peso de «es fin de semana» es su experiencia: ella ya sabe cuánto importa. Un modelo aprende ese mismo número de los datos.",
      mitos: ["«Los pesos guardan copias de los datos.» Guardan patrones, aunque a veces memorizan fragmentos repetidos.", "«El sesgo de la neurona es lo mismo que el sesgo injusto.» Son conceptos distintos con el mismo nombre."],
      act: ["Calcula los parámetros de una red con 10 entradas, dos capas ocultas de 16 neuronas y 1 salida.", "Capa 1: 10 × 16 + 16 = 176. Capa 2: 16 × 16 + 16 = 272. Salida: 16 × 1 + 1 = 17. Total: 465."],
      quiz: [
        { t: "om", p: "Un peso cercano a 0 significa que esa entrada…", o: ["Importa mucho", "Casi no importa", "Es negativa", "Está mal"], c: 1, e: "Contribuye muy poco a la suma." },
        { t: "om", p: "¿Cuántos parámetros tiene una capa de 3 entradas y 2 neuronas?", o: ["5", "6", "8", "3"], c: 2, e: "3 × 2 + 2 = 8." },
        { t: "om", p: "En una neurona, el sesgo…", o: ["Desplaza el umbral de activación", "Es una entrada de datos", "Siempre vale 1", "No existe"], c: 0, e: "Mueve la línea de decisión." },
        { t: "vf", p: "Lo que aprende una red queda guardado en sus pesos.", c: true, e: "Un modelo es, en esencia, sus pesos." },
        { t: "om", p: "¿Por qué los pesos iniciales se eligen al azar?", o: ["Para que las neuronas aprendan cosas distintas", "Por error", "Para que sea más lento", "No se eligen al azar"], c: 0, e: "Si empezaran iguales, aprenderían lo mismo." }
      ],
      res: ["El peso indica importancia y signo de una entrada.", "El sesgo desplaza el umbral.", "Parámetros por capa = entradas × neuronas + neuronas.", "Lo aprendido vive en los pesos.", "Los pesos empiezan al azar."]
    },
    {
      id: "6-4", t: "Funciones de activación", d: "Escalón, sigmoide y ReLU.", min: 35, k: "activacion relu sigmoide tanh escalon no lineal",
      preg: "Si una neurona solo sumara, ¿qué pasaría al apilar muchas?",
      obj: ["Comparar las funciones de activación más comunes.", "Explicar por qué se necesita una activación no lineal."],
      txt: `## ¿Por qué hace falta?
Si cada neurona solo sumara (función lineal), apilar 100 capas equivaldría a **una sola** capa lineal: combinar rectas da otra recta. La **activación no lineal** es lo que permite a las redes aprender curvas, fronteras complicadas y patrones complejos.

## Las más usadas
| Función | Fórmula simple | Salida | Uso |
|---|---|---|---|
| **Escalón** | 1 si z ≥ 0, si no 0 | 0 o 1 | Perceptrón histórico |
| **Sigmoide** | 1 / (1 + e^(−z)) | Entre 0 y 1 | Probabilidades de sí/no en la salida |
| **Tanh** | (e^z − e^(−z)) / (e^z + e^(−z)) | Entre −1 y 1 | Redes recurrentes antiguas |
| **ReLU** | máx(0, z) | 0 o positivo | **La más usada** en capas ocultas |
| **Softmax** | Convierte varias puntuaciones en probabilidades que suman 1 | Probabilidades | Salida de clasificación con muchas clases y de los modelos de lenguaje |

## ¿Por qué ReLU ganó?
La sigmoide se «aplana» en los extremos: su pendiente es casi 0 y el aprendizaje se detiene en redes profundas (el problema del **gradiente que se desvanece**). ReLU tiene pendiente 1 para valores positivos y es muy barata de calcular. Fue uno de los trucos de AlexNet (2012). Los modelos de lenguaje actuales usan variantes suaves como **GELU** o **SwiGLU**.`,
      clave: "Sin activación **no lineal**, apilar capas no sirve de nada. **ReLU** (máx(0, z)) domina en capas ocultas; **sigmoide** y **softmax** convierten puntuaciones en probabilidades.",
      ej: `**Aplicar activaciones a z = −2, 0 y 3.**
| z | Escalón | Sigmoide | ReLU |
|---|---|---|---|
| −2 | 0 | 0,12 | 0 |
| 0 | 1 | 0,50 | 0 |
| 3 | 1 | 0,95 | 3 |
**Softmax** de las puntuaciones (2, 1, 0): e² ≈ 7,39, e¹ ≈ 2,72, e⁰ = 1 → suma 11,11 → probabilidades ≈ 0,67; 0,24; 0,09.`,
      real: "La salida de un chatbot en cada paso es un softmax sobre todo su vocabulario: decenas o cientos de miles de probabilidades, una por token posible.",
      aba: "La decisión de Doña Mary «si quedan menos de 5, reponer» es una activación escalón. Una decisión con sigmoide sería: «la probabilidad de reponer sube poco a poco a medida que bajan las existencias».",
      mitos: ["«La activación es un detalle sin importancia.» Sin ella, las redes profundas no aprenden patrones complejos.", "«Siempre se usa sigmoide.» En capas ocultas se prefiere ReLU o sus variantes."],
      act: ["Calcula ReLU y sigmoide para z = −1, 0,5 y 5. Explica cuál «se aplana» para valores grandes.", "ReLU: 0; 0,5; 5. Sigmoide: 0,27; 0,62; 0,99. La sigmoide casi no cambia entre 5 y 10 (pendiente casi 0); ReLU sigue creciendo."],
      quiz: [
        { t: "om", p: "ReLU de −3 vale…", o: ["−3", "0", "3", "1"], c: 1, e: "máx(0, −3) = 0." },
        { t: "om", p: "¿Por qué se necesitan activaciones no lineales?", o: ["Para que apilar capas sirva y se aprendan patrones complejos", "Para que sea más lenta", "Por estética", "No se necesitan"], c: 0, e: "Combinar funciones lineales da otra lineal." },
        { t: "om", p: "La salida de softmax…", o: ["Son probabilidades que suman 1", "Es siempre 0", "Es un solo número negativo", "Es una imagen"], c: 0, e: "Se usa para elegir entre muchas clases." },
        { t: "vf", p: "La sigmoide puede frenar el aprendizaje en redes profundas porque su pendiente es casi 0 en los extremos.", c: true, e: "Gradiente que se desvanece." },
        { t: "om", p: "La activación más usada en capas ocultas modernas es…", o: ["Escalón", "ReLU o sus variantes", "Coseno", "Ninguna"], c: 1, e: "Simple y eficaz." }
      ],
      res: ["La activación transforma la suma de la neurona.", "Sin no linealidad, muchas capas equivalen a una.", "ReLU domina en capas ocultas.", "Sigmoide y softmax dan probabilidades.", "Las sigmoides causan gradientes que se desvanecen."]
    },
    {
      id: "6-5", t: "Capas y redes multicapa", d: "Entrada, ocultas, salida; el problema XOR resuelto.", min: 40, e: true, k: "capas ocultas multicapa mlp xor",
      preg: "Si una neurona solo traza una línea recta, ¿cuántas necesitas para dibujar un círculo?",
      obj: ["Describir la estructura de una red multicapa.", "Explicar cómo dos capas resuelven XOR.", "Entender qué aprenden las capas ocultas."],
      txt: `Una **red multicapa** (o perceptrón multicapa) organiza las neuronas en capas:

| Capa | Función |
|---|---|
| **Entrada** | Recibe los datos (no calcula nada) |
| **Ocultas** | Transforman los datos en nuevas representaciones |
| **Salida** | Da la respuesta final |

Cada neurona de una capa se conecta con todas las de la siguiente (capa **densa** o totalmente conectada).

## XOR con dos capas
Recuerda: XOR da 1 si exactamente una entrada es 1.
- Neurona oculta 1: detecta «x₁ OR x₂» (al menos una).
- Neurona oculta 2: detecta «x₁ AND x₂» (ambas).
- Neurona de salida: «OR y NO AND» → exactamente una.

Cada neurona oculta traza una línea; la salida las **combina**. Con suficientes neuronas ocultas se pueden formar regiones de cualquier forma.

## Lo que aprenden las capas ocultas
Las capas ocultas crean **características** útiles que nadie programó. En una red que reconoce caras, las primeras capas detectan bordes, las intermedias ojos y narices, y las últimas caras completas. A esto se le llama **aprendizaje de representaciones**.

## Profundidad
- **Ancha**: muchas neuronas por capa.
- **Profunda**: muchas capas.

En la práctica, las redes profundas aprenden de forma más eficiente patrones con estructura jerárquica (bordes → formas → objetos).`,
      clave: "Una red multicapa tiene **entrada, capas ocultas y salida**. Las capas ocultas combinan líneas simples en formas complejas y **aprenden sus propias características**.",
      ej: `**Verificar la red XOR.** Oculta 1 = OR, oculta 2 = AND, salida = 1 si (OR = 1 y AND = 0).
| x₁ | x₂ | OR | AND | Salida |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 |
Coincide con XOR: dos capas resuelven lo que una no podía.`,
      real: "Un estudio clásico de 2013 (Zeiler y Fergus) visualizó qué detectaba cada capa de una red de visión: bordes y colores en las primeras, texturas y partes de objetos en las intermedias, y objetos completos en las últimas.",
      aba: "Para decidir si un cliente es «de confianza», Doña Mary combina señales intermedias («paga puntual», «compra seguido») en una conclusión. Las capas ocultas hacen eso: crean conceptos intermedios.",
      mitos: ["«Las capas ocultas son secretas.» Se llaman así porque no son ni la entrada ni la salida.", "«Más capas siempre es mejor.» Sin datos ni buen entrenamiento, empeora."],
      act: ["En el patio de redes (L12), con los datos XOR, prueba con 1, 2 y 4 neuronas ocultas. ¿Cuántas necesitas para separarlos bien?", "Con 1 neurona no puede; con 2 a veces lo logra; con 4 casi siempre. Coincide con la teoría: hacen falta al menos dos líneas."],
      quiz: [
        { t: "om", p: "Las capas entre la entrada y la salida se llaman…", o: ["Capas ocultas", "Capas secretas", "Capas de datos", "Capas finales"], c: 0, e: "Transforman los datos." },
        { t: "om", p: "XOR se puede resolver con…", o: ["Una sola neurona", "Una red de dos capas", "Ninguna red", "Solo con árboles"], c: 1, e: "Combinando OR y AND." },
        { t: "vf", p: "Las capas ocultas pueden aprender características que nadie programó.", c: true, e: "Aprendizaje de representaciones." },
        { t: "om", p: "En una red de visión, las primeras capas suelen detectar…", o: ["Caras completas", "Bordes y colores", "Nombres de personas", "Emociones"], c: 1, e: "Patrones simples primero." },
        { t: "om", p: "Una capa densa conecta cada neurona con…", o: ["Una sola neurona", "Todas las neuronas de la capa siguiente", "Ninguna", "La entrada solamente"], c: 1, e: "Totalmente conectada." }
      ],
      res: ["Red multicapa: entrada, ocultas y salida.", "Dos capas resuelven XOR.", "Las capas ocultas combinan líneas en formas complejas.", "Aprenden características propias (representaciones).", "Las redes profundas aprenden jerarquías."]
    },
    {
      id: "6-6", t: "Propagación hacia adelante", d: "Seguir los números capa por capa.", min: 40, e: true, k: "propagacion hacia adelante forward calculo",
      preg: "Cuando le das una foto a una red, ¿qué cuentas hace exactamente para responder?",
      obj: ["Calcular a mano la salida de una red pequeña.", "Explicar la propagación hacia adelante como multiplicación de matrices."],
      txt: `La **propagación hacia adelante** es el cálculo que hace la red para producir una respuesta: los números fluyen de la entrada a la salida, capa por capa.

## Paso a paso
Para cada capa:
1. Cada neurona calcula su suma ponderada z = Σ w·x + b.
2. Aplica su activación: a = f(z).
3. Las salidas de esta capa son las entradas de la siguiente.

## Como matrices
Si ordenamos los pesos de una capa en una **matriz** W, toda la capa se calcula de un golpe:

> a = f(W · x + b)

Por eso las GPU, que multiplican matrices muy rápido, son tan útiles. Un modelo de lenguaje hace esta operación miles de veces por cada token que genera.

## Inferencia = propagación hacia adelante
Cuando usas un modelo ya entrenado (inferencia), **solo** ocurre la propagación hacia adelante. El entrenamiento agrega el paso de regreso (lección 6.7).`,
      clave: "En la **propagación hacia adelante**, cada capa calcula **a = f(W·x + b)** y pasa su resultado a la siguiente. Es todo lo que ocurre cuando usas un modelo ya entrenado.",
      ej: `**Red 2 → 2 → 1 con ReLU en la oculta y sigmoide en la salida.** Entrada x = (1, 2).
- Oculta 1: w = (0,5; −1), b = 1 → z = 0,5 − 2 + 1 = −0,5 → ReLU = **0**.
- Oculta 2: w = (1; 0,5), b = 0 → z = 1 + 1 = 2 → ReLU = **2**.
- Salida: w = (1,5; 0,8), b = −1 → z = 1,5·0 + 0,8·2 − 1 = 0,6 → sigmoide(0,6) ≈ **0,65**.
La red responde 65 % de probabilidad de «sí».`,
      real: "Un modelo de lenguaje de 7 mil millones de parámetros hace del orden de 14 mil millones de operaciones (multiplicaciones y sumas) por cada token generado: aproximadamente 2 por parámetro.",
      aba: "Cada vez que Doña Mary le pregunta algo al chatbot, en un centro de datos se ejecutan miles de millones de multiplicaciones por cada palabra de la respuesta. Por eso los servicios de IA tienen límites de uso.",
      mitos: ["«La red piensa la respuesta.» Calcula multiplicaciones y sumas, capa por capa.", "«Usar el modelo lo vuelve a entrenar.» La inferencia no cambia los pesos."],
      act: ["Repite el ejemplo con la entrada x = (2, 0).", "Oculta 1: 1 − 0 + 1 = 2 → 2. Oculta 2: 2 + 0 = 2 → 2. Salida: 1,5·2 + 0,8·2 − 1 = 3,6 → sigmoide ≈ 0,97."],
      quiz: [
        { t: "om", p: "En la propagación hacia adelante, los datos fluyen…", o: ["De la salida a la entrada", "De la entrada a la salida, capa por capa", "Al azar", "No fluyen"], c: 1, e: "Capa por capa hacia la salida." },
        { t: "om", p: "Una capa completa se puede calcular como…", o: ["a = f(W·x + b)", "a = x²", "a = W − x", "a = 0"], c: 0, e: "Multiplicación de matriz, sesgo y activación." },
        { t: "vf", p: "Durante la inferencia los pesos del modelo cambian.", c: false, e: "Solo se calcula hacia adelante." },
        { t: "om", p: "Con ReLU, una neurona con z = −0,5 produce…", o: ["−0,5", "0", "0,5", "1"], c: 1, e: "ReLU de un negativo es 0." },
        { t: "om", p: "¿Por qué las GPU ayudan en la propagación hacia adelante?", o: ["Multiplican matrices muy rápido", "Tienen pantalla", "Guardan fotos", "No ayudan"], c: 0, e: "Hacen muchas operaciones en paralelo." }
      ],
      res: ["Cada capa calcula a = f(W·x + b).", "La salida de una capa es la entrada de la siguiente.", "Se implementa como multiplicaciones de matrices.", "La inferencia es solo propagación hacia adelante.", "Cada token generado exige miles de millones de operaciones."]
    },
    {
      id: "6-7", t: "Retropropagación", d: "Repartir la culpa del error hacia atrás.", min: 50, e: true, k: "retropropagacion backpropagation regla de la cadena culpa gradiente",
      preg: "Un equipo pierde el partido. ¿Cómo repartes la culpa entre los jugadores para que cada uno mejore?",
      obj: ["Explicar la idea de la retropropagación.", "Calcular la actualización de un peso en un caso sencillo.", "Relacionar retropropagación con descenso del gradiente."],
      txt: `Para aplicar el descenso del gradiente necesitamos la **pendiente de la pérdida respecto a cada peso**. En una red con millones de pesos, la **retropropagación** las calcula todas de forma eficiente.

## La idea: repartir la culpa
1. Hacia adelante: calcula la salida y la pérdida.
2. En la salida: ¿cuánto contribuyó cada neurona de salida al error?
3. **Hacia atrás**: cada neurona reparte «su culpa» entre las neuronas de la capa anterior, **en proporción a los pesos** que las conectan.
4. Con la culpa de cada neurona se obtiene la pendiente de cada peso.
5. Se actualizan todos los pesos: w ← w − tasa × pendiente.

## La regla de la cadena
Matemáticamente usa la **regla de la cadena** del cálculo: si A afecta a B y B afecta a C, el efecto de A sobre C es (efecto de A sobre B) × (efecto de B sobre C). Se multiplican los efectos capa por capa, de atrás hacia adelante.

## Un caso de una sola neurona
Salida y = w·x (sin activación), pérdida L = (y − real)². Entonces la pendiente es:

> dL/dw = 2 × (y − real) × x

Es decir: **error × entrada**. Si la entrada era grande y el error grande, ese peso tiene mucha culpa.

## Por qué fue clave
Calcula todas las pendientes en aproximadamente el mismo tiempo que una propagación hacia adelante. Sin ella, entrenar redes grandes sería imposible. Hoy las bibliotecas la hacen automáticamente.`,
      clave: "La **retropropagación** calcula, de la salida hacia la entrada, cuánta **culpa** del error tiene cada peso (regla de la cadena). Con esas pendientes, el descenso del gradiente ajusta todos los pesos.",
      ej: `**Actualizar un peso a mano.** Neurona y = w·x, con w = 2, entrada x = 3, valor real 4, tasa 0,01.
1. Hacia adelante: y = 2 × 3 = 6. Error = 6 − 4 = 2. Pérdida = 4.
2. Pendiente: dL/dw = 2 × 2 × 3 = 12.
3. Actualizar: w = 2 − 0,01 × 12 = 1,88.
4. Comprobar: y = 1,88 × 3 = 5,64 → error 1,64, pérdida ≈ 2,69. Bajó de 4 a 2,69.`,
      real: "PyTorch, la biblioteca más usada en investigación, construye automáticamente el «camino» de las operaciones y ejecuta la retropropagación con una sola instrucción (backward).",
      aba: "Si un pedido sale mal, Doña Mary repasa hacia atrás: ¿falló el pronóstico?, ¿el proveedor?, ¿el registro de ventas? Y corrige más lo que más influyó. Eso es repartir la culpa.",
      mitos: ["«La retropropagación es otra forma de usar el modelo.» Solo se usa para entrenar.", "«Cada peso se ajusta por separado probando valores.» Se calculan todas las pendientes a la vez."],
      act: ["Repite el ejemplo un paso más, desde w = 1,88.", "y = 5,64; error 1,64; pendiente = 2 × 1,64 × 3 = 9,84; w = 1,88 − 0,0984 ≈ 1,78. Se acerca a 4/3 ≈ 1,33, el peso que daría error 0."],
      quiz: [
        { t: "om", p: "La retropropagación calcula…", o: ["La pendiente de la pérdida respecto a cada peso", "La salida de la red", "El número de capas", "Los datos de prueba"], c: 0, e: "Para el descenso del gradiente." },
        { t: "om", p: "Se llama «retro» porque avanza…", o: ["De la salida hacia la entrada", "De la entrada hacia la salida", "Al azar", "En círculo"], c: 0, e: "Reparte la culpa hacia atrás." },
        { t: "om", p: "La herramienta matemática que usa es…", o: ["La regla de la cadena", "El teorema de Pitágoras", "La regla de tres", "La raíz cuadrada"], c: 0, e: "Multiplica efectos capa por capa." },
        { t: "om", p: "Con y = w·x, w = 1, x = 2, real = 5 y L = (y − real)², la pendiente es…", o: ["−12", "12", "−3", "6"], c: 0, e: "2 × (2 − 5) × 2 = −12." },
        { t: "vf", p: "Sin retropropagación sería impráctico entrenar redes grandes.", c: true, e: "Calcula todas las pendientes eficientemente." }
      ],
      res: ["La retropropagación reparte la culpa del error hacia atrás.", "Usa la regla de la cadena.", "En una neurona simple, pendiente = error × entrada (× 2).", "Calcula todas las pendientes de forma eficiente.", "Junto con el descenso del gradiente, es cómo aprenden las redes."]
    },
    {
      id: "6-8", t: "Entrenar una red paso a paso", d: "Épocas, lotes y curva de aprendizaje.", min: 45, lab: "L12", k: "entrenar red curva aprendizaje epocas lotes",
      preg: "¿Cómo sabes si una red está aprendiendo o solo perdiendo el tiempo?",
      obj: ["Describir el ciclo completo de entrenamiento.", "Leer una curva de aprendizaje.", "Diagnosticar problemas comunes."],
      txt: `## El ciclo completo
Para cada **lote** de datos:
1. **Adelante**: calcular las salidas.
2. **Pérdida**: medir el error.
3. **Atrás**: retropropagación para obtener las pendientes.
4. **Actualizar**: mover los pesos con el optimizador.

Al terminar todos los lotes se completa una **época**. Se repiten muchas épocas.

## La curva de aprendizaje
Se grafica la pérdida (en entrenamiento y validación) a lo largo de las épocas.
| Lo que ves | Diagnóstico | Qué hacer |
|---|---|---|
| Ambas bajan y se estabilizan juntas | Va bien | Seguir o parar |
| Entrenamiento baja, validación sube | Sobreajuste | Parar antes, regularizar, más datos |
| Ninguna baja | No aprende | Revisar tasa, datos, errores |
| La pérdida salta o explota | Tasa demasiado grande | Bajar la tasa |
| Baja lentísimo | Tasa pequeña o red pequeña | Subir tasa o capacidad |

## Hiperparámetros típicos
- Tasa de aprendizaje.
- Tamaño del lote.
- Número de capas y neuronas.
- Épocas y regularización.

Ajustarlos es parte ciencia, parte experiencia. Los equipos grandes hacen experimentos pequeños antes del entrenamiento grande.`,
      clave: "Entrenar = repetir **adelante → pérdida → atrás → actualizar** por lotes y épocas. La **curva de aprendizaje** dice si va bien, si sobreajusta o si la tasa está mal.",
      ej: `**Leer una curva.**
| Época | Pérdida entrenamiento | Pérdida validación |
|---|---|---|
| 1 | 0,90 | 0,92 |
| 5 | 0,40 | 0,45 |
| 10 | 0,20 | 0,30 |
| 20 | 0,05 | 0,42 |
Hasta la época 10 ambas bajan. Después, entrenamiento sigue bajando y validación sube: **sobreajuste**. Conviene quedarse con el modelo de la época 10.`,
      dentro: "En el patio de redes de abajo, pulsa «Entrenar» y observa la pérdida y el fondo de colores. Prueba una tasa de 3 (se vuelve inestable) y una de 0,05 (lentísimo).",
      real: "Los informes técnicos de grandes modelos muestran curvas de pérdida de meses de entrenamiento. Cuando aparece un salto brusco, los equipos suelen regresar a un punto guardado anterior (checkpoint) y continuar con otros ajustes.",
      aba: "La «curva de aprendizaje» de Doña Mary es su error de pedido semana a semana. Si sigue bajando, su método mejora; si de pronto sube, algo cambió (proveedor, competencia, temporada).",
      mitos: ["«Más épocas siempre mejoran el modelo.» Después de un punto, sobreajusta.", "«Si la pérdida de entrenamiento es baja, el modelo es bueno.» Hay que ver la de validación."],
      act: ["En el laboratorio L12, con el círculo y 4 neuronas, entrena con tasa 0,1; 0,5 y 3. Anota la pérdida después de unas 600 iteraciones.", "Con 0,1 baja lento; con 0,5 baja bien; con 3 puede bajar rápido al principio pero oscilar. La tasa es el hiperparámetro más importante."],
      quiz: [
        { t: "ord", p: "Ordena un paso de entrenamiento.", o: ["Calcular la salida (adelante)", "Medir la pérdida", "Calcular pendientes (atrás)", "Actualizar los pesos"], e: "Se repite por cada lote." },
        { t: "om", p: "Si la pérdida de validación sube mientras la de entrenamiento baja, hay…", o: ["Sobreajuste", "Subajuste", "Fuga de datos segura", "Buen ajuste"], c: 0, e: "Memoriza en vez de generalizar." },
        { t: "om", p: "Si la pérdida salta o explota, probablemente…", o: ["La tasa de aprendizaje es demasiado grande", "Hay pocos datos", "El modelo es perfecto", "Falta una capa"], c: 0, e: "Los pasos son demasiado grandes." },
        { t: "vf", p: "Una época es recorrer una vez todos los datos de entrenamiento.", c: true, e: "Formada por muchos lotes." },
        { t: "om", p: "La curva de aprendizaje grafica…", o: ["La pérdida a lo largo del entrenamiento", "El precio del modelo", "Los datos de entrada", "La temperatura de la GPU"], c: 0, e: "Para entrenamiento y validación." }
      ],
      res: ["Ciclo: adelante, pérdida, atrás, actualizar.", "Se trabaja por lotes y épocas.", "La curva de aprendizaje muestra el progreso.", "Sirve para detectar sobreajuste y tasas mal elegidas.", "Los hiperparámetros se ajustan con experimentos."]
    },
    {
      id: "6-9", t: "Por qué funcionan", d: "Representaciones, aproximador universal y límites.", min: 35, k: "aproximador universal representaciones caja negra limites",
      preg: "Si una red es solo multiplicaciones y sumas, ¿cómo puede reconocer caras o escribir poemas?",
      obj: ["Explicar el teorema del aproximador universal en términos simples.", "Entender el papel de las representaciones.", "Reconocer los límites de las redes."],
      txt: `## El aproximador universal
Un resultado matemático (Cybenko, 1989; Hornik, 1991) dice que una red con **una sola capa oculta suficientemente grande** puede aproximar **cualquier función continua** tan bien como se quiera. Es decir: en principio, una red puede representar casi cualquier relación entre entradas y salidas.

Pero el teorema no dice **cuántas** neuronas harían falta ni **cómo encontrar** los pesos. En la práctica, las redes **profundas** lo logran con muchas menos neuronas y se entrenan mejor.

## Representaciones
La clave es que cada capa **transforma** los datos en una representación más útil. Al final, problemas difíciles se vuelven fáciles: en la última capa, «gato» y «perro» quedan en zonas separables con una línea. El aprendizaje profundo es, en buena parte, **aprendizaje de representaciones**.

## ¿Por qué generalizan siendo tan grandes?
Las redes enormes deberían sobreajustar según la teoría clásica, y sin embargo generalizan bien con muchos datos. Es un área de investigación activa; el descenso del gradiente parece preferir soluciones «simples», y los datos reales tienen mucha estructura.

## Límites
- **Caja negra**: es difícil saber por qué decidió algo (aunque la interpretabilidad avanza, lección 9.9).
- **Necesitan muchos datos** y cómputo.
- **Fragilidad**: pequeños cambios diseñados a propósito (ejemplos adversarios) pueden engañarlas: una imagen de un panda con ruido invisible clasificada como gibón con alta confianza.
- **Correlaciones, no causas**: aprenden atajos si los datos los permiten.`,
      clave: "Las redes pueden aproximar casi cualquier función (**aproximador universal**) y aprenden **representaciones** que vuelven fáciles problemas difíciles. Pero son cajas negras, necesitan muchos datos y pueden ser frágiles.",
      ej: `**Aproximar una curva con «escalones».**
1. Queremos aproximar la curva de ventas de un día (sube en la mañana, baja a mediodía, sube en la tarde).
2. Cada neurona oculta con ReLU aporta un «quiebre» en una recta.
3. Con 3 neuronas: una curva quebrada que sigue la forma a grandes rasgos.
4. Con 30 neuronas: muchos quiebres pequeños que siguen la curva casi exacta. Esa es la intuición del aproximador universal.`,
      real: "En 2014, Szegedy y sus colegas mostraron los ejemplos adversarios: cambios invisibles en una imagen hacían que redes de visión de primer nivel se equivocaran con mucha confianza. Desde entonces es un campo de investigación en seguridad de IA.",
      aba: "Si un sistema de reconocimiento de productos falla con una etiqueta un poco despegada, no es que «no vea»: aprendió patrones que no incluían ese caso. Por eso conviene probar cualquier sistema con casos reales del negocio.",
      mitos: ["«Si una red puede aproximar cualquier función, siempre encontrará la correcta.» Encontrar los pesos y tener datos suficientes es el problema real.", "«Nadie sabe nada de lo que pasa dentro.» La interpretabilidad ya identifica muchas características internas, aunque falta mucho."],
      act: ["Busca un ejemplo de error extraño de la IA (en noticias o en tu experiencia) y explica qué «atajo» pudo haber aprendido.", "Ejemplos típicos: detectar el hospital por la marca de agua de la radiografía en vez de la enfermedad, o el lobo por la nieve. El modelo aprende lo que mejor predice en sus datos, aunque no sea la causa."],
      quiz: [
        { t: "om", p: "El teorema del aproximador universal dice que…", o: ["Una red suficientemente grande puede aproximar casi cualquier función continua", "Las redes siempre aciertan", "Las redes son conscientes", "Una neurona basta para todo"], c: 0, e: "Pero no dice cómo encontrar los pesos." },
        { t: "om", p: "Un ejemplo adversario es…", o: ["Un cambio diseñado para engañar a una red", "Un dato mal etiquetado por error", "Un modelo rival", "Un tipo de capa"], c: 0, e: "Puede ser invisible para un humano." },
        { t: "vf", p: "El aprendizaje profundo es en buena parte aprendizaje de representaciones.", c: true, e: "Cada capa transforma los datos." },
        { t: "om", p: "Se dice que las redes son «caja negra» porque…", o: ["Es difícil saber por qué deciden algo", "Son de color negro", "No tienen salida", "No usan datos"], c: 0, e: "Sus razones no son evidentes." },
        { t: "om", p: "Las redes aprenden principalmente…", o: ["Correlaciones presentes en los datos", "Causas verdaderas siempre", "Reglas escritas", "Nada"], c: 0, e: "Pueden aprender atajos." }
      ],
      res: ["Una red suficientemente grande puede aproximar casi cualquier función.", "En la práctica, la profundidad ayuda.", "Las capas aprenden representaciones útiles.", "Son cajas negras y pueden ser frágiles ante ejemplos adversarios.", "Aprenden correlaciones y a veces atajos."]
    }
  ]
});
