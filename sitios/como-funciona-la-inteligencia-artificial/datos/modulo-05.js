// M5. Algoritmos clásicos
registrarModulo({
  id: "m5", n: 5, nivel: 2, titulo: "Algoritmos clásicos", quizMin: 25, quizN: 15,
  objetivo: "Entender cómo deciden los algoritmos clásicos más usados y cuándo conviene cada uno.",
  clave: "regresion lineal logistica vecinos knn arbol decision bosque aleatorio boosting kmedias naive bayes",
  labs: ["L7", "L8", "L9", "L10"], calcs: [],
  actividades: ["Prueba los cuatro laboratorios del módulo (L7 a L10) y escribe en una línea cuándo usarías cada algoritmo.", "Agrupa a tus clientes (o a tus contactos) con el método de k-medias hecho a mano: elige 2 variables y 3 grupos."],
  extra: [
    { t: "emp", p: "Relaciona cada algoritmo con su idea central.", pares: [["k vecinos", "Votan los ejemplos más parecidos"], ["Árbol de decisión", "Preguntas en cadena"], ["Regresión lineal", "La recta que mejor ajusta"], ["k-medias", "Centros que se mueven al promedio de su grupo"]], e: "Cada algoritmo tiene una intuición distinta.", lec: "5-8" },
    { t: "om", p: "Si necesitas explicarle a un cliente por qué se le negó un crédito, ¿qué modelo es más fácil de explicar?", o: ["Un árbol de decisión pequeño", "Una red neuronal gigante", "Un bosque de 500 árboles", "Ninguno"], c: 0, e: "Un árbol pequeño se lee como reglas.", lec: "5-8" }
  ],
  lecciones: [
    {
      id: "5-1", t: "Regresión lineal", d: "La recta que mejor ajusta; predecir ventas.", min: 45, e: true, lab: "L7", k: "regresion lineal minimos cuadrados recta",
      preg: "Si cada grado de calor más vende 3 refrescos, ¿cómo encuentra una máquina ese «3» a partir de los datos?",
      obj: ["Explicar la idea de mínimos cuadrados.", "Interpretar la pendiente y la ordenada de una recta ajustada.", "Reconocer los límites de la regresión lineal."],
      txt: `La **regresión lineal** busca la recta **y = m·x + b** que mejor describe la relación entre una variable de entrada (x) y una salida (y).

## ¿Qué es «la mejor» recta?
La que hace más pequeña la suma de los **errores al cuadrado** entre los puntos reales y la recta: el método de **mínimos cuadrados**, que usó Gauss hace más de 200 años. Para una sola variable hay fórmulas directas para m y b; con muchas variables se usa álgebra de matrices o descenso del gradiente.

## Varias variables
Con más entradas, el modelo es:

> ventas = b + m₁·temperatura + m₂·(es_fin_de_semana) + m₃·(es_quincena)

Cada coeficiente dice cuánto cambia la salida si esa variable aumenta 1 y las demás quedan igual.

## Interpretación
- La **pendiente** es la relación: «cada grado suma 3 refrescos».
- El **R²** (de 0 a 1) indica qué parte de la variación explica el modelo.
- Los **residuos** (errores) deberían verse como ruido sin patrón; si tienen forma curva, la relación no es lineal.

## Límites
- Solo capta relaciones en línea recta (salvo que transformes las variables).
- Los **valores atípicos** la jalan mucho (el día de la fiesta del pueblo).
- **Extrapolar** fuera del rango de los datos es arriesgado: a 50 °C no venderás 130 refrescos; quizá nadie salga a la calle.
- Encuentra correlación, no causa.`,
      clave: "La **regresión lineal** encuentra la recta con el menor error cuadrático. Su pendiente se interpreta directo («cada grado suma 3»). Cuidado con atípicos y con predecir fuera del rango de los datos.",
      ej: `**Recta de mínimos cuadrados con 3 puntos.** (temperatura, refrescos): (20, 40), (25, 55), (30, 70).
1. Promedios: x̄ = 25, ȳ = 55.
2. m = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)² = [(−5)(−15) + 0 + (5)(15)] / (25 + 0 + 25) = 150/50 = 3.
3. b = ȳ − m·x̄ = 55 − 75 = −20.
4. Recta: refrescos = 3 × temperatura − 20. A 28 °C: 64 refrescos.`,
      dentro: "En el laboratorio toca la gráfica para agregar puntos y mira cómo cambia la recta. Agrega un dato atípico y observa cuánto la jala.",
      real: "La regresión lineal es probablemente el modelo más usado del mundo: en economía, medicina, ingeniería y negocios. Muchos pronósticos que parecen «IA» son regresiones bien hechas.",
      aba: "Con sus tickets y el pronóstico del clima, Doña Mary puede estimar cuántos refrescos pedir para el fin de semana usando una regresión en una hoja de cálculo (función de tendencia).",
      mitos: ["«La regresión lineal es demasiado simple para ser IA.» Es aprendizaje automático y suele ganarle a modelos complejos con pocos datos.", "«Si R² es alto, una variable causa la otra.» Solo indica buen ajuste."],
      act: ["En el laboratorio L7 pulsa «Agregar un dato atípico» y anota cómo cambian la pendiente y la predicción a 30 °C.", "Un solo punto extremo puede cambiar varias unidades la predicción. Por eso conviene revisar los atípicos antes de ajustar: ¿son errores o días especiales?"],
      quiz: [
        { t: "om", p: "La regresión lineal busca…", o: ["La recta que minimiza los errores al cuadrado", "Grupos de clientes", "La palabra siguiente", "Un árbol de preguntas"], c: 0, e: "Mínimos cuadrados." },
        { t: "om", p: "Con refrescos = 3 × temperatura − 20, a 25 °C se predicen…", o: ["55", "75", "45", "35"], c: 0, e: "3 × 25 − 20 = 55." },
        { t: "vf", p: "Predecir muy lejos del rango de los datos es confiable con regresión lineal.", c: false, e: "Extrapolar es arriesgado." },
        { t: "om", p: "Los valores atípicos en una regresión lineal…", o: ["No afectan", "Pueden jalar mucho la recta", "Mejoran siempre el modelo", "Se borran solos"], c: 1, e: "Los errores al cuadrado los hacen pesar mucho." },
        { t: "om", p: "El coeficiente de una variable indica…", o: ["Cuánto cambia la salida si esa variable aumenta 1", "El número de datos", "El error total", "La fecha"], c: 0, e: "Manteniendo las demás iguales." }
      ],
      res: ["La regresión lineal ajusta y = m·x + b.", "Usa mínimos cuadrados.", "Admite varias variables con un coeficiente cada una.", "Es sensible a atípicos y mala para extrapolar.", "Es simple, explicable y muy usada."]
    },
    {
      id: "5-2", t: "Regresión logística", d: "Probabilidad de sí o no.", min: 40, k: "regresion logistica sigmoide probabilidad clasificacion binaria",
      preg: "¿Cómo se convierte una recta, que puede dar cualquier número, en una probabilidad entre 0 y 1?",
      obj: ["Explicar la función sigmoide.", "Describir la regresión logística como clasificador.", "Interpretar la salida como probabilidad."],
      txt: `A pesar de su nombre, la **regresión logística** se usa para **clasificar** en dos clases (sí/no).

## La idea
1. Calcula una puntuación como en la regresión lineal: z = b + m₁·x₁ + m₂·x₂ + …
2. La pasa por la función **sigmoide**, que convierte cualquier número en una probabilidad entre 0 y 1:

> σ(z) = 1 / (1 + e^(−z))

| z | σ(z) |
|---|---|
| −4 | 0,02 |
| 0 | 0,50 |
| 2 | 0,88 |
| 4 | 0,98 |

3. Si la probabilidad pasa de un umbral (por ejemplo 0,5), predice «sí».

## Entrenamiento
Se ajustan los coeficientes con descenso del gradiente minimizando la **entropía cruzada** (lección 4.6).

## Por qué es tan usada
- Da **probabilidades**, no solo un sí o no.
- Sus coeficientes se interpretan: un coeficiente positivo aumenta la probabilidad.
- Es rápida y funciona bien con pocos datos.

## Una neurona disfrazada
Una regresión logística es exactamente **una neurona artificial** con activación sigmoide (lección 6.2). Las redes neuronales son, en cierto sentido, muchas regresiones logísticas conectadas.`,
      clave: "La **regresión logística** calcula una puntuación lineal y la pasa por la **sigmoide** para obtener una **probabilidad** de sí/no. Es, en esencia, una sola neurona.",
      ej: `**¿Pagará el fiado?** Modelo: z = −2 + 0,1 × (meses como cliente) − 1,5 × (atrasos).
1. Cliente con 30 meses y 0 atrasos: z = −2 + 3 − 0 = 1 → σ(1) ≈ 0,73 → 73 % de que pague.
2. Cliente con 30 meses y 2 atrasos: z = −2 + 3 − 3 = −2 → σ(−2) ≈ 0,12 → 12 %.
3. Cada atraso resta 1,5 a la puntuación: en el modelo, es la variable que más pesa.`,
      real: "Durante décadas, muchos sistemas de puntaje de crédito bancario se construyeron con regresión logística, en parte porque los reguladores exigen poder explicar qué factores pesaron en una decisión.",
      aba: "Doña Mary no necesita programar esto: basta entender que un buen modelo de fiado da una probabilidad, y que la decisión final (y la excepción para la vecina enferma) es de ella.",
      mitos: ["«La regresión logística sirve para predecir números.» Sirve para clasificar.", "«Una probabilidad de 70 % significa que ocurrirá.» Significa que ocurre en aproximadamente 7 de cada 10 casos parecidos."],
      act: ["Con el modelo del ejemplo, calcula la probabilidad para un cliente nuevo de 5 meses y 0 atrasos.", "z = −2 + 0,5 − 0 = −1,5 → σ(−1,5) ≈ 0,18. Un cliente nuevo tiene baja probabilidad en este modelo, no por malo sino por falta de historial: una limitación a considerar."],
      quiz: [
        { t: "om", p: "La regresión logística se usa sobre todo para…", o: ["Clasificar en sí/no", "Predecir precios", "Generar imágenes", "Agrupar"], c: 0, e: "Clasificación binaria." },
        { t: "om", p: "La sigmoide convierte cualquier número en…", o: ["Un valor entre 0 y 1", "Un entero", "Una palabra", "Un vector"], c: 0, e: "Por eso sirve como probabilidad." },
        { t: "om", p: "σ(0) vale…", o: ["0", "0,5", "1", "−1"], c: 1, e: "En cero, la sigmoide vale exactamente la mitad." },
        { t: "vf", p: "Una regresión logística equivale a una neurona artificial con activación sigmoide.", c: true, e: "Las redes son muchas de estas conectadas." },
        { t: "om", p: "Un coeficiente negativo en una variable significa que…", o: ["Aumentarla reduce la probabilidad del «sí»", "La variable no importa", "Hay un error", "Aumenta la probabilidad"], c: 0, e: "Resta a la puntuación." }
      ],
      res: ["Clasifica en dos clases dando una probabilidad.", "Puntuación lineal → sigmoide → probabilidad.", "Se entrena minimizando la entropía cruzada.", "Sus coeficientes se pueden interpretar.", "Es una sola neurona artificial."]
    },
    {
      id: "5-3", t: "k vecinos más cercanos", d: "«Dime con quién andas».", min: 35, e: true, lab: "L8", k: "knn vecinos cercanos distancia votacion",
      preg: "Si un cliente nuevo se parece mucho a tres clientes que siempre vuelven, ¿qué apostarías sobre él?",
      obj: ["Explicar el algoritmo de k vecinos.", "Entender el efecto de k.", "Reconocer sus ventajas y desventajas."],
      txt: `El algoritmo de **k vecinos más cercanos** (k-NN) es quizá el más intuitivo de todos: **«dime con quién andas y te diré quién eres»**.

## Cómo funciona
1. Guarda todos los ejemplos de entrenamiento (no «entrena» nada más).
2. Para un caso nuevo, mide su **distancia** a todos los ejemplos (lección 3.3).
3. Toma los **k** más cercanos.
4. **Clasificación**: votan; gana la clase más común. **Regresión**: se promedia su valor.

## El efecto de k
| k | Comportamiento |
|---|---|
| 1 | Muy sensible: un solo vecino raro cambia la decisión (sobreajuste) |
| Intermedio (5, 7) | Más estable |
| Muy grande | Demasiado general: termina votando la clase mayoritaria (subajuste) |

Se suele elegir con validación y usar números **impares** para evitar empates.

## Ventajas
- Simple y sin suposiciones sobre la forma de los datos.
- Se explica fácil: «se parece a estos 5 casos».

## Desventajas
- Lento con muchos datos: compara contra todos.
- Necesita **normalizar** variables (si no, la de números grandes domina).
- Sufre con muchas dimensiones: en espacios enormes «todo está lejos de todo».

## Pariente moderno
La **búsqueda por similitud** en bases vectoriales (módulo 13) es un k vecinos a gran escala: dada tu pregunta, busca los k fragmentos de documento más cercanos.`,
      clave: "**k vecinos**: para un caso nuevo, busca los k ejemplos más parecidos y deja que **voten**. k pequeño es nervioso; k grande, demasiado general. Normaliza las variables.",
      ej: `**Clasificar un cliente nuevo con k = 3.** Distancias del cliente nuevo a 5 clientes conocidos:
| Cliente | Distancia | ¿Volvió? |
|---|---|---|
| A | 1,2 | sí |
| B | 0,8 | sí |
| C | 3,5 | no |
| D | 1,0 | no |
| E | 4,1 | no |
1. Los 3 más cercanos: B (0,8), D (1,0), A (1,2).
2. Votos: sí = 2 (B, A), no = 1 (D).
3. Predicción: **volverá**. Con k = 5 los votos serían 2 sí y 3 no: la predicción cambia.`,
      dentro: "En el laboratorio toca la gráfica para colocar un cliente nuevo. Verás los vecinos marcados y el círculo que los contiene. Activa «Pintar el mapa» para ver las fronteras según k.",
      real: "Los sistemas de recomendación tempranos usaban la idea de vecinos: «usuarios parecidos a ti compraron esto». Las búsquedas vectoriales actuales aplican la misma idea con miles de millones de elementos.",
      aba: "Para decidir si dar fiado a alguien nuevo, Doña Mary piensa «se parece a la familia de enfrente, que siempre paga». Es un k vecinos con k = 1… y por eso a veces se equivoca.",
      mitos: ["«k vecinos aprende un modelo.» Solo guarda los ejemplos y compara al momento.", "«Más vecinos siempre es mejor.» Con k muy grande gana siempre la mayoría."],
      act: ["En el laboratorio L8 coloca un punto en la frontera entre los dos grupos y prueba k = 1, 5 y 15. Anota la clase que sale en cada caso.", "En la frontera la decisión cambia con k. Con k = 15 casi siempre gana el grupo con más puntos en esa zona; con k = 1, el vecino más cercano decide solo."],
      quiz: [
        { t: "om", p: "En k vecinos, la clase de un caso nuevo se decide…", o: ["Por votación de los k ejemplos más cercanos", "Al azar", "Con una recta", "Con un árbol"], c: 0, e: "Votan los vecinos." },
        { t: "om", p: "Con k = 1, el modelo tiende a…", o: ["Subajustar", "Sobreajustar (ser muy sensible)", "No funcionar", "Ser muy general"], c: 1, e: "Un solo vecino raro decide." },
        { t: "vf", p: "Conviene normalizar las variables antes de usar k vecinos.", c: true, e: "Si no, domina la variable de números grandes." },
        { t: "om", p: "¿Por qué se suele usar k impar?", o: ["Para evitar empates en la votación", "Por superstición", "Porque es más rápido", "No importa"], c: 0, e: "Con dos clases, un número impar evita empates." },
        { t: "om", p: "Una desventaja de k vecinos es…", o: ["Es difícil de explicar", "Es lento con muchos datos porque compara contra todos", "No usa datos", "Solo sirve para texto"], c: 1, e: "Debe medir distancias a todos los ejemplos." }
      ],
      res: ["k vecinos clasifica por votación de los más parecidos.", "No entrena: guarda ejemplos y compara.", "k pequeño sobreajusta; k grande subajusta.", "Hay que normalizar variables.", "La búsqueda vectorial moderna es su pariente."]
    },
    {
      id: "5-4", t: "Árboles de decisión", d: "Preguntas en cadena, explicables.", min: 40, e: true, lab: "L9", k: "arbol decision gini preguntas explicable",
      preg: "¿Cómo jugarías «adivina quién» para descubrir algo con el menor número de preguntas?",
      obj: ["Describir cómo un árbol hace preguntas en cadena.", "Explicar cómo elige la mejor pregunta (impureza de Gini).", "Reconocer el sobreajuste en árboles profundos."],
      txt: `Un **árbol de decisión** clasifica haciendo **preguntas de sí o no** en cadena, como el juego de «adivina quién».

\`\`\`
¿Atrasos > 1?
 ├─ sí → NO DAR FIADO
 └─ no → ¿Meses como cliente > 6?
          ├─ sí → DAR FIADO
          └─ no → DAR FIADO HASTA $200
\`\`\`

## ¿Cómo aprende las preguntas?
En cada paso prueba muchas preguntas posibles («¿meses > 3?», «¿meses > 4?», «¿atrasos > 0?»…) y elige la que **mejor separa** las clases. Para medir qué tan mezclado queda cada grupo usa la **impureza de Gini**:

> Gini = 1 − Σ (proporción de cada clase)²

- Grupo puro (todos «paga»): Gini = 1 − 1² = 0.
- Mitad y mitad: Gini = 1 − (0,5² + 0,5²) = 0,5.

La mejor pregunta es la que deja los grupos con menor Gini promedio. Luego repite en cada rama.

## Ventajas
- **Explicable**: se lee como reglas.
- Acepta variables numéricas y categóricas sin normalizar.
- Rápido.

## Desventajas
- Si crece mucho, **memoriza** (sobreajuste): termina con una hoja por cliente.
- Es **inestable**: cambiar unos pocos datos puede cambiar todo el árbol.
- Por eso se controla la **profundidad máxima** o se combinan muchos árboles (lección 5.5).`,
      clave: "Un **árbol de decisión** aprende preguntas sí/no que separan mejor las clases (menor **Gini**). Es muy **explicable**, pero si crece demasiado **memoriza**.",
      ej: `**Elegir la primera pregunta.** 10 clientes: 6 pagan y 4 no.
- Pregunta A, «¿atrasos > 1?»: sí → 0 pagan, 3 no; no → 6 pagan, 1 no.
  - Gini(sí) = 0. Gini(no) = 1 − (6/7)² − (1/7)² ≈ 0,24. Promedio ponderado = (3 × 0 + 7 × 0,24) / 10 ≈ 0,17.
- Pregunta B, «¿meses > 12?»: sí → 4 pagan, 2 no; no → 2 pagan, 2 no.
  - Gini(sí) ≈ 0,44; Gini(no) = 0,5. Promedio ≈ 0,47.
- Gana la **pregunta A** (0,17 < 0,47): separa mucho mejor.`,
      dentro: "En el laboratorio cambia la profundidad del árbol: verás las regiones de decisión y el árbol escrito como texto. Con profundidad alta, el acierto en clientes nuevos baja.",
      real: "Muchos protocolos médicos de urgencias tienen forma de árbol de decisión (por ejemplo, preguntas para decidir si un dolor de cabeza requiere tomografía). Algunos se construyeron analizando datos de miles de pacientes.",
      aba: "Las reglas de fiado de Doña Mary ya son un árbol pequeño. Con sus datos, un algoritmo podría sugerir el mejor punto de corte («¿más de 6 meses?» o «¿más de 4?»).",
      mitos: ["«Un árbol más profundo siempre es más preciso.» Acierta más con lo visto y menos con lo nuevo.", "«Los árboles solo sirven para problemas simples.» Combinados en bosques son de lo mejor con datos en tablas."],
      act: ["Diseña a mano un árbol de 3 preguntas para decidir qué llevar a una fiesta (refrescos, botana, pastel) según el tipo de fiesta y la cantidad de personas.", "Lo importante es que la primera pregunta sea la que más separa los casos. Si la primera pregunta divide mal, el árbol necesita más niveles."],
      quiz: [
        { t: "om", p: "Un árbol de decisión clasifica mediante…", o: ["Preguntas sí/no en cadena", "Una recta", "Votación de vecinos", "Probabilidades de palabras"], c: 0, e: "Como «adivina quién»." },
        { t: "om", p: "La impureza de Gini de un grupo donde todos son de la misma clase es…", o: ["0", "0,5", "1", "100"], c: 0, e: "Un grupo puro tiene Gini 0." },
        { t: "om", p: "Un árbol muy profundo tiende a…", o: ["Subajustar", "Sobreajustar", "No funcionar", "Ser más estable"], c: 1, e: "Memoriza casos sueltos." },
        { t: "vf", p: "Los árboles de decisión son fáciles de explicar.", c: true, e: "Se leen como reglas." },
        { t: "om", p: "Gini de un grupo mitad y mitad (dos clases):", o: ["0", "0,25", "0,5", "1"], c: 2, e: "1 − (0,25 + 0,25) = 0,5." }
      ],
      res: ["Un árbol clasifica con preguntas sí/no.", "Elige la pregunta que más reduce la impureza (Gini).", "Es explicable y no necesita normalizar.", "Si crece mucho, sobreajusta y es inestable.", "Se controla la profundidad o se combinan árboles."]
    },
    {
      id: "5-5", t: "Bosques aleatorios y boosting", d: "Muchos árboles votan.", min: 35, k: "bosque aleatorio random forest boosting xgboost ensamble",
      preg: "¿Quién adivina mejor el número de dulces de un frasco: un experto o el promedio de 100 personas?",
      obj: ["Explicar la idea de los conjuntos de modelos (ensambles).", "Distinguir bosques aleatorios y boosting.", "Reconocer cuándo son la mejor opción."],
      txt: `## La sabiduría de la multitud
En 1906, Francis Galton observó una feria donde unas 800 personas adivinaban el peso de un buey. El **promedio** de las respuestas quedó a menos de 1 % del peso real, mejor que la mayoría de los expertos. Los errores individuales se cancelaron. Los **ensambles** aplican esa idea a los modelos.

## Bosques aleatorios (random forest)
1. Se entrenan cientos de árboles, cada uno con una **muestra al azar** de los datos y considerando solo **algunas variables al azar** en cada pregunta.
2. Cada árbol sale distinto (y algo sobreajustado).
3. Para un caso nuevo, **votan** (o se promedian).

Los errores de cada árbol se compensan y el bosque es mucho más estable y preciso que un solo árbol.

## Boosting
En lugar de árboles independientes, se entrenan **en secuencia**: cada árbol nuevo se concentra en **corregir los errores** de los anteriores. Bibliotecas como XGBoost, LightGBM o CatBoost implementan esta idea (**gradient boosting**).

| | Bosque aleatorio | Boosting |
|---|---|---|
| Árboles | Independientes, en paralelo | En secuencia, corrigiendo errores |
| Fortaleza | Robusto, fácil de ajustar | Suele ser el más preciso |
| Riesgo | Menos preciso que boosting a veces | Sobreajusta si no se cuida |

## Cuándo usarlos
Con **datos en tablas** (ventas, clientes, riesgos), los métodos de árboles con boosting suelen ganarle a las redes neuronales, según muchas comparaciones y competencias. Las redes brillan con imágenes, audio y texto.`,
      clave: "Muchos modelos imperfectos que votan pueden superar a uno solo. **Bosque aleatorio**: árboles independientes al azar. **Boosting**: árboles en cadena que corrigen errores. Reyes de los **datos en tabla**.",
      ej: `**Votación de 5 árboles** sobre si un cliente pagará: sí, sí, no, sí, no.
1. Votos: 3 sí, 2 no.
2. Predicción del bosque: **sí**, con «confianza» de 3/5 = 60 %.
3. Si cada árbol acierta el 70 % de las veces y sus errores fueran independientes, la mayoría de 5 acertaría cerca del 84 %. En la práctica los errores están algo correlacionados y la mejora es menor, pero real.`,
      real: "En las competencias de Kaggle con datos en tabla, durante años los equipos ganadores usaron casi siempre gradient boosting (XGBoost o LightGBM), a menudo combinado con otros modelos.",
      aba: "Si Doña Mary pide consejo sobre cuánto pan pedir a tres personas (su hija, el repartidor y su propio cálculo) y promedia, está haciendo un pequeño ensamble. Suele funcionar mejor que fiarse de una sola opinión.",
      mitos: ["«Las redes neuronales son siempre lo mejor.» Con tablas, los árboles con boosting suelen ganar.", "«Un ensamble es más fácil de explicar que un árbol.» Cientos de árboles ya no se leen fácilmente."],
      act: ["Pide a 10 personas que adivinen cuántos dulces o frijoles hay en un frasco. Compara el promedio con el número real y con la mejor respuesta individual.", "Muy a menudo el promedio queda más cerca que la mayoría de las respuestas individuales: los errores hacia arriba y hacia abajo se compensan."],
      quiz: [
        { t: "om", p: "Un bosque aleatorio combina…", o: ["Muchos árboles que votan", "Una sola recta", "Neuronas de una capa", "Reglas escritas a mano"], c: 0, e: "Árboles distintos al azar." },
        { t: "om", p: "En el boosting, cada modelo nuevo…", o: ["Se entrena igual que los demás", "Se concentra en corregir los errores de los anteriores", "Se elige al azar", "Borra a los anteriores"], c: 1, e: "Trabajan en secuencia." },
        { t: "vf", p: "Con datos en tabla, los métodos de árboles con boosting suelen ser muy competitivos.", c: true, e: "Muchas veces superan a las redes neuronales." },
        { t: "om", p: "El experimento del buey de Galton muestra que…", o: ["Los expertos siempre aciertan", "El promedio de muchas estimaciones puede ser muy preciso", "Las ferias son divertidas", "Nadie sabe pesar"], c: 1, e: "Los errores individuales se cancelan." },
        { t: "om", p: "XGBoost es un ejemplo de…", o: ["Red convolucional", "Gradient boosting", "Chatbot", "Base de datos"], c: 1, e: "Biblioteca de boosting con árboles." }
      ],
      res: ["Combinar modelos (ensambles) reduce errores.", "Bosque aleatorio: árboles independientes al azar que votan.", "Boosting: árboles en cadena que corrigen errores.", "Son excelentes con datos en tabla.", "Ganan precisión, pierden facilidad de explicación."]
    },
    {
      id: "5-6", t: "k-medias", d: "Agrupar clientes.", min: 35, lab: "L10", k: "kmedias kmeans clustering centroides agrupamiento",
      preg: "Si quisieras repartir a tus clientes en 3 grupos parecidos, sin que nadie te diga cuáles son, ¿cómo lo harías?",
      obj: ["Describir los pasos del algoritmo k-medias.", "Interpretar los grupos resultantes.", "Reconocer sus limitaciones."],
      txt: `**k-medias** (k-means) es el algoritmo de agrupamiento más conocido. Divide los datos en **k grupos** alrededor de **centros** (centroides).

## Los pasos
1. Elige k (por ejemplo, 3) y coloca k centros al azar.
2. **Asignar**: cada punto se une al centro más cercano.
3. **Mover**: cada centro se mueve al **promedio** de los puntos de su grupo.
4. Repite 2 y 3 hasta que los centros casi no se muevan.

En cada vuelta baja la **inercia**: la suma de las distancias al cuadrado de cada punto a su centro.

## ¿Cuántos grupos?
k lo eliges tú. Una ayuda es el **método del codo**: se calcula la inercia para k = 1, 2, 3… y se elige el k donde deja de bajar mucho (la gráfica forma un «codo»). Pero la mejor respuesta suele ser práctica: ¿cuántos grupos puedes atender de forma distinta?

## Limitaciones
- El resultado depende de dónde empiezan los centros: se recomienda repetir varias veces.
- Supone grupos más o menos redondos y de tamaño parecido.
- Hay que **normalizar** variables.
- Le pone número a los grupos, no nombre: interpretarlos es trabajo tuyo.

## Usos
Segmentar clientes, agrupar productos, comprimir imágenes (reducir colores), organizar documentos por tema.`,
      clave: "**k-medias** repite dos pasos: **asignar** cada punto al centro más cercano y **mover** cada centro al promedio de su grupo. Tú eliges k e interpretas qué significa cada grupo.",
      ej: `**Una vuelta de k-medias a mano** (gasto en cientos): puntos 1, 2, 9, 10 · centros iniciales A = 1, B = 2.
1. Asignar: 1 → A; 2, 9, 10 → B (más cerca de 2 que de 1).
2. Mover: A = 1; B = (2 + 9 + 10)/3 = 7.
3. Asignar de nuevo: 1 y 2 → A (2 está más cerca de 1 que de 7); 9 y 10 → B.
4. Mover: A = 1,5; B = 9,5. Ya no cambia: dos grupos claros, «gasto bajo» y «gasto alto».`,
      dentro: "En el laboratorio pulsa «Un paso» varias veces y mira cómo los cuadrados (centros) viajan hasta estabilizarse. Prueba «Nuevos centros al azar»: a veces llega a otra solución.",
      real: "Muchas cadenas comerciales segmentan a sus clientes con métodos como k-medias usando la frecuencia, el monto y qué tan reciente fue la última compra (análisis RFM).",
      aba: "Con 3 grupos (de diario, de quincena y ocasionales), Doña Mary puede decidir: tarjeta de puntos para los de diario, paquete de despensa para los de quincena, y una promoción para atraer a los ocasionales.",
      mitos: ["«k-medias descubre el número correcto de grupos.» Tú eliges k.", "«Siempre da el mismo resultado.» Depende de los centros iniciales."],
      act: ["En el laboratorio L10 prueba k = 2, 3, 4 y 5. ¿Con cuál los grupos tienen más sentido para un negocio?", "Con estos datos k = 3 suele mostrar tres tipos claros. Con más grupos aparecen divisiones artificiales que no ayudan a tomar decisiones."],
      quiz: [
        { t: "ord", p: "Ordena los pasos de k-medias.", o: ["Elegir k y poner centros iniciales", "Asignar cada punto al centro más cercano", "Mover cada centro al promedio de su grupo", "Repetir hasta que no cambie"], e: "Asignar y mover se repiten." },
        { t: "om", p: "En k-medias, ¿quién elige k?", o: ["El algoritmo", "La persona", "Los datos", "Nadie"], c: 1, e: "Es un hiperparámetro." },
        { t: "vf", p: "k-medias necesita datos etiquetados.", c: false, e: "Es no supervisado." },
        { t: "om", p: "El método del codo sirve para…", o: ["Elegir un número razonable de grupos", "Limpiar datos", "Medir la precisión", "Etiquetar"], c: 0, e: "Busca donde la inercia deja de bajar mucho." },
        { t: "om", p: "Centros en 2 y 8: el punto 4 se asigna al grupo de…", o: ["2", "8", "Ninguno", "Ambos"], c: 0, e: "Está a 2 del primero y a 4 del segundo." }
      ],
      res: ["k-medias agrupa en k grupos alrededor de centros.", "Repite: asignar al centro más cercano y mover al promedio.", "La inercia baja en cada vuelta.", "k lo elige la persona (método del codo).", "Depende del inicio; hay que interpretar los grupos."]
    },
    {
      id: "5-7", t: "Naive Bayes: el filtro de spam", d: "Probabilidades de palabras.", min: 35, k: "naive bayes spam bayes probabilidad palabras",
      preg: "Un correo dice «GRATIS», «premio» y «urgente». ¿Qué tan probable es que sea spam?",
      obj: ["Explicar la regla de Bayes con un ejemplo.", "Describir cómo Naive Bayes combina palabras.", "Entender por qué se llama «ingenuo»."],
      txt: `## La regla de Bayes
Permite **actualizar** una probabilidad cuando llega nueva evidencia:

> P(spam | palabra) = P(palabra | spam) × P(spam) / P(palabra)

En la lección 3.4 lo hicimos con conteos: si «gratis» aparece mucho más en spam que en correos normales, verla sube la probabilidad de spam.

## Naive Bayes: combinar muchas palabras
Un correo tiene muchas palabras. **Naive Bayes** multiplica la evidencia de cada una:

> puntuación(spam) ∝ P(spam) × P(«gratis» | spam) × P(«premio» | spam) × …

y hace lo mismo para «normal». Gana la clase con mayor puntuación.

## ¿Por qué «ingenuo»?
Porque **supone que las palabras son independientes** entre sí, lo cual es falso («Ciudad» y «México» suelen ir juntas). Aun así, funciona sorprendentemente bien para clasificar textos, es muy rápido y necesita pocos datos.

## Un detalle práctico
Si una palabra nunca apareció en spam, su probabilidad sería 0 y anularía todo el producto. Se usa el **suavizado de Laplace**: sumar 1 a todos los conteos.

## Hoy
Los filtros modernos combinan muchas técnicas (reputación del remitente, enlaces, redes neuronales), pero Naive Bayes sigue siendo un ejemplo clásico y una base útil.`,
      clave: "**Naive Bayes** combina la evidencia de cada palabra con la regla de Bayes. Supone, «ingenuamente», que las palabras son independientes, y aun así clasifica textos muy bien.",
      ej: `**Clasificar «premio gratis».** De 100 correos: 40 spam, 60 normales.
- «premio» aparece en 20 spam y 3 normales; «gratis» en 24 spam y 6 normales.
1. P(premio | spam) = 20/40 = 0,5; P(gratis | spam) = 24/40 = 0,6.
2. P(premio | normal) = 3/60 = 0,05; P(gratis | normal) = 6/60 = 0,1.
3. Spam: 0,4 × 0,5 × 0,6 = 0,12. Normal: 0,6 × 0,05 × 0,1 = 0,003.
4. Normalizando: P(spam) = 0,12 / (0,12 + 0,003) ≈ 97,6 %.`,
      real: "Desde principios de los años 2000, filtros como SpamAssassin y los clientes de correo incorporaron clasificadores bayesianos que cada usuario podía entrenar marcando correos como spam.",
      aba: "Doña Mary podría clasificar los mensajes de WhatsApp en «pedido», «pregunta de precio» y «otro» con un método así, para responder primero los pedidos.",
      mitos: ["«Un método ingenuo no puede funcionar.» Para texto funciona muy bien en la práctica.", "«Ver una palabra sospechosa significa spam seguro.» Solo sube la probabilidad."],
      act: ["Con los datos del ejemplo, calcula la probabilidad de spam de un correo que solo dice «gratis».", "Spam: 0,4 × 0,6 = 0,24. Normal: 0,6 × 0,1 = 0,06. P(spam) = 0,24 / 0,30 = 80 %. Con una sola palabra la certeza es menor que con dos."],
      quiz: [
        { t: "om", p: "La regla de Bayes sirve para…", o: ["Actualizar una probabilidad con nueva evidencia", "Ordenar números", "Dibujar rectas", "Agrupar clientes"], c: 0, e: "Combina la probabilidad previa con la evidencia." },
        { t: "om", p: "Naive Bayes se llama «ingenuo» porque…", o: ["Es un programa para niños", "Supone que las palabras son independientes", "No usa datos", "Siempre se equivoca"], c: 1, e: "Es una suposición simplificadora." },
        { t: "vf", p: "Naive Bayes funciona bien para clasificar textos a pesar de su suposición.", c: true, e: "Es rápido y eficaz." },
        { t: "om", p: "El suavizado de Laplace evita que…", o: ["Una palabra nunca vista anule todo con probabilidad 0", "El correo llegue tarde", "Haya demasiados datos", "Se use la regla de Bayes"], c: 0, e: "Suma 1 a los conteos." },
        { t: "om", p: "Si «oferta» aparece en 30 de 50 correos spam, P(oferta | spam) es…", o: ["0,6", "0,3", "30", "1,6"], c: 0, e: "30/50 = 0,6." }
      ],
      res: ["La regla de Bayes actualiza probabilidades con evidencia.", "Naive Bayes multiplica la evidencia de cada palabra.", "Supone independencia entre palabras.", "Usa suavizado para palabras nunca vistas.", "Es un clásico de la clasificación de textos."]
    },
    {
      id: "5-8", t: "Cómo elegir algoritmo", d: "Datos, tamaño, explicabilidad y costo.", min: 30, k: "elegir algoritmo criterios explicabilidad",
      preg: "Con tantos algoritmos, ¿cómo sabes cuál usar en un problema real?",
      obj: ["Aplicar criterios prácticos para elegir un algoritmo.", "Empezar siempre con una línea base simple."],
      txt: `No hay un algoritmo mejor para todo (en aprendizaje automático hasta existe un teorema con ese nombre: *no free lunch*, «no hay almuerzo gratis»). Estos criterios ayudan:

## Preguntas guía
| Pregunta | Si la respuesta es… | Considera |
|---|---|---|
| ¿Qué tipo de datos? | Tabla | Regresión, árboles, boosting |
| | Imágenes, audio, texto | Redes neuronales profundas (o modelos ya entrenados) |
| ¿Qué quiero predecir? | Un número | Regresión lineal, árboles de regresión |
| | Una categoría | Logística, árboles, k vecinos, Naive Bayes |
| | Grupos sin etiquetas | k-medias |
| ¿Cuántos datos? | Pocos (cientos) | Modelos simples |
| | Muchos (millones) | Boosting, redes |
| ¿Debo explicar las decisiones? | Sí (crédito, salud) | Lineales, árboles pequeños |
| ¿Importa la velocidad o el costo? | Mucho | Modelos pequeños |

## La regla de oro: empieza simple
1. Define una **línea base** tonta: «predecir el promedio» o «predecir lo de la semana pasada».
2. Prueba un modelo simple (regresión, árbol pequeño).
3. Solo si hace falta, sube a modelos complejos.
4. Compara todos con el **mismo** conjunto de validación.

Muchas veces el modelo simple gana o queda muy cerca, y es más barato, rápido y explicable.

## ¿Y los modelos de lenguaje?
Hoy muchas tareas de texto (clasificar mensajes, extraer datos de facturas) se resuelven pidiéndoselo a un modelo de lenguaje ya entrenado, sin entrenar nada. Pero para pronosticar ventas con tus números, una regresión o un boosting suelen ser mejores y mucho más baratos.`,
      clave: "Elige según el **tipo de datos**, lo que quieres predecir, cuántos datos tienes y si debes **explicar** la decisión. **Empieza siempre con una línea base simple.**",
      ej: `**Elegir para tres problemas del abarrotes.**
1. Pronosticar pan del sábado con 1 año de ventas → empezar con promedio de los últimos sábados (línea base); luego regresión con quincena y clima.
2. Clasificar mensajes de WhatsApp en «pedido» o «pregunta» → modelo de lenguaje ya entrenado con buenas instrucciones.
3. Decidir el fiado y poder explicarlo a la vecina → árbol pequeño o reglas claras.`,
      real: "Un estudio muy citado de 2022 («Why do tree-based models still outperform deep learning on tabular data?») comparó modelos en decenas de conjuntos de datos en tabla y encontró que los árboles con boosting seguían siendo, en general, mejores que las redes neuronales para ese tipo de datos.",
      aba: "La línea base de Doña Mary es «pido lo mismo que el sábado pasado». Cualquier método nuevo debe ganarle a esa regla para valer la pena.",
      mitos: ["«Siempre hay que usar el modelo más nuevo.» Muchas veces uno simple es suficiente.", "«Los modelos de lenguaje sirven para todo.» Para números en tablas suelen ser peores y más caros."],
      act: ["Elige un problema de tu vida o tu trabajo y responde las preguntas guía de la tabla. ¿Qué algoritmo probarías primero y cuál sería tu línea base?", "Una buena respuesta siempre incluye una línea base sencilla. Si no puedes ganarle a «lo mismo que la semana pasada», no vale la pena complicarse."],
      quiz: [
        { t: "om", p: "Para datos en imágenes, lo más indicado suele ser…", o: ["Redes neuronales profundas", "Regresión lineal", "Naive Bayes", "k-medias"], c: 0, e: "Las redes profundas dominan en imágenes." },
        { t: "om", p: "Una «línea base» es…", o: ["Un modelo muy simple para comparar", "El mejor modelo posible", "La primera línea del código", "Un tipo de red"], c: 0, e: "Cualquier modelo debe ganarle." },
        { t: "vf", p: "Si hay que explicar las decisiones, convienen modelos simples como árboles pequeños.", c: true, e: "Se pueden leer como reglas." },
        { t: "om", p: "El teorema «no free lunch» sugiere que…", o: ["No hay un algoritmo mejor para todos los problemas", "Los algoritmos son gratis", "Hay que pagar por cada dato", "Los árboles siempre ganan"], c: 0, e: "Depende del problema." },
        { t: "om", p: "Para pronosticar ventas con números de una tabla, suele ser mejor…", o: ["Un modelo de lenguaje gigante", "Una regresión o un boosting", "Un generador de imágenes", "Un traductor"], c: 1, e: "Son más precisos y baratos para tablas." }
      ],
      res: ["No existe un algoritmo mejor para todo.", "Elige según datos, objetivo, tamaño y explicabilidad.", "Empieza con una línea base simple.", "Compara todo con el mismo conjunto de validación.", "Los modelos de lenguaje ayudan con texto, no tanto con números en tabla."]
    }
  ]
});
