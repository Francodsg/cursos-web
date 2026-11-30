// M3. Datos y matemáticas mínimas
registrarModulo({
  id: "m3", n: 3, nivel: 1, titulo: "Datos y matemáticas mínimas", quizMin: 30, quizN: 20,
  objetivo: "Explicar cómo todo se convierte en números para una máquina y por qué la calidad de los datos lo decide casi todo.",
  clave: "datos numeros vectores probabilidad estadistica correlacion causalidad funcion pendiente derivada sesgo etiquetado privacidad",
  labs: ["L2", "L3"], calcs: [],
  actividades: ["Limpia la tabla de ventas del abarrotes de la lección 3.8: encuentra duplicados, datos faltantes y errores de captura.", "En el laboratorio [L3](#/lab/L3) descubre la variable escondida detrás de una correlación."],
  extra: [
    { t: "om", p: "Si un modelo de pronóstico de ventas se entrena solo con datos de diciembre, ¿qué problema tendrá?", o: ["Ninguno", "No representa el resto del año: datos sesgados", "Será más rápido", "Tendrá menos parámetros"], c: 1, e: "Los datos deben representar las situaciones en que se usará el modelo.", lec: "3-8" },
    { t: "vf", p: "Un vector es una lista ordenada de números.", c: true, e: "Así representan las máquinas casi todo.", lec: "3-3" }
  ],
  lecciones: [
    {
      id: "3-1", t: "Qué son los datos", d: "Estructurados y no estructurados; filas, columnas y ejemplos.", min: 30, e: true, k: "datos estructurados no estructurados tabla",
      preg: "Tu libreta de fiado, las fotos de tu celular y los audios de WhatsApp: ¿todos son «datos»?",
      obj: ["Definir qué son los datos.", "Distinguir datos estructurados y no estructurados.", "Leer una tabla de datos: filas, columnas, ejemplos y variables."],
      txt: `**Datos** son registros de hechos: números, textos, imágenes, sonidos, clics. Son la materia prima de la IA. Sin datos, un modelo no tiene de qué aprender.

## Estructurados y no estructurados
| Tipo | Qué es | Ejemplos |
|---|---|---|
| **Estructurados** | Organizados en tablas con columnas fijas | Ventas por día, inventario, lista de clientes |
| **No estructurados** | Sin formato fijo | Fotos, audios, textos libres, videos |
| **Semiestructurados** | Con algo de orden | Correos (remitente, fecha + texto libre), mensajes de chat |

Se estima que la gran mayoría de los datos del mundo son no estructurados. El aprendizaje profundo fue clave porque aprendió a usarlos.

## Cómo se lee una tabla
| Fecha | Día | ¿Quincena? | Temperatura | Refrescos vendidos |
|---|---|---|---|---|
| 01/03 | viernes | no | 27 | 58 |
| 02/03 | sábado | no | 29 | 71 |
| 15/03 | viernes | sí | 31 | 96 |

- Cada **fila** es un **ejemplo** (un día).
- Cada **columna** es una **variable** o **característica**.
- Si queremos predecir los refrescos, esa columna es la **etiqueta** u objetivo; las demás son las **entradas**.

## Tipos de variables
- **Numéricas**: temperatura, cantidad, precio.
- **Categóricas**: día de la semana, tipo de producto.
- **Booleanas** (sí/no): ¿es quincena?
- **Fechas y horas**, que se suelen descomponer en día, mes y hora.

## ¿De dónde salen?
De sensores, sistemas de venta, formularios, encuestas, internet, cámaras… y de personas que los capturan o etiquetan. Cada fuente tiene errores típicos, que veremos en la lección 3.8.`,
      clave: "Los **datos** son registros de hechos. En una tabla, cada **fila es un ejemplo** y cada **columna una variable**. La columna que queremos predecir es la **etiqueta**.",
      ej: `**Convertir una libreta en tabla.** Doña Mary anota: «Lunes: Juan se llevó 2 leches, fiado. Martes: Ana pagó $80».
1. Columnas: fecha, cliente, producto, cantidad, monto, tipo (fiado/pago).
2. Fila 1: lunes, Juan, leche, 2, $56, fiado.
3. Fila 2: martes, Ana, —, —, $80, pago.
4. Ya es un dato **estructurado**: se puede sumar, filtrar y analizar.`,
      real: "Los sistemas de punto de venta de supermercados registran cada producto escaneado con fecha, hora y precio. Con esos datos estructurados, las cadenas grandes pronostican la demanda de cada tienda.",
      aba: "La libreta de Doña Mary tiene datos, pero desordenados. Pasarlos a una hoja de cálculo (aunque sea una vez por semana) es el primer paso para usar IA en su negocio.",
      mitos: ["«Datos son solo números.» También textos, imágenes y sonidos.", "«Tener muchos datos basta.» Importa más que sean correctos y representativos."],
      act: ["Toma una semana de tu negocio o tu casa (gastos, ventas, comidas) y conviértela en una tabla con al menos 5 columnas y 7 filas. Marca cuál columna sería la etiqueta.", "Una buena tabla tiene una fila por evento, columnas con un solo tipo de dato y fechas con formato uniforme. Evita celdas con dos datos («2 leches y pan»)."],
      quiz: [
        { t: "om", p: "Una foto es un ejemplo de dato…", o: ["Estructurado", "No estructurado", "Booleano", "Inexistente"], c: 1, e: "No tiene formato de tabla." },
        { t: "om", p: "En una tabla de datos, cada fila suele ser…", o: ["Una variable", "Un ejemplo", "Una etiqueta", "Un algoritmo"], c: 1, e: "Una fila es un caso o ejemplo." },
        { t: "om", p: "«¿Es quincena?» (sí/no) es una variable…", o: ["Numérica", "Booleana", "De imagen", "De audio"], c: 1, e: "Solo puede ser sí o no." },
        { t: "vf", p: "La etiqueta es la columna que queremos predecir.", c: true, e: "También se llama objetivo." },
        { t: "om", p: "Un correo con remitente, fecha y texto libre es…", o: ["Estructurado", "Semiestructurado", "No es dato", "Una imagen"], c: 1, e: "Tiene campos fijos y una parte libre." }
      ],
      res: ["Los datos son registros de hechos y la materia prima de la IA.", "Hay datos estructurados, no estructurados y semiestructurados.", "En una tabla: filas = ejemplos, columnas = variables.", "La etiqueta es lo que queremos predecir.", "Pasar una libreta a una tabla es el primer paso para usar IA."]
    },
    {
      id: "3-2", t: "Todo se vuelve números", d: "Texto, imágenes (píxeles RGB) y audio (ondas) como números.", min: 40, e: true, lab: "L2", k: "pixeles rgb audio texto codificacion numeros",
      preg: "Una computadora solo entiende números. ¿Cómo «ve» entonces una foto o «escucha» tu voz?",
      obj: ["Explicar cómo se representa una imagen con números.", "Explicar cómo se representan el sonido y el texto.", "Convertir variables categóricas en números."],
      txt: `Para un modelo de IA, **todo son números**. Lo interesante es cómo se hace la conversión.

## Imágenes: píxeles
Una imagen digital es una cuadrícula de **píxeles**.
- En blanco y negro, cada píxel es un número de 0 (negro) a 255 (blanco).
- En color, cada píxel son **tres números**: rojo, verde y azul (**RGB**), cada uno de 0 a 255. El morado del curso es (91, 63, 214).
- Una foto de 12 megapíxeles tiene 12 millones de píxeles × 3 colores = **36 millones de números**.

## Sonido: muestras
El sonido es una onda de presión. El micrófono la mide muchas veces por segundo; cada medición es un número. Un audio de calidad de CD toma **44 100 muestras por segundo**. Para reconocer voz, los modelos suelen convertir el audio en un **espectrograma**: una «imagen» que muestra qué frecuencias suenan en cada momento.

## Texto: tokens
El texto se corta en pedazos llamados **tokens** (palabras o partes de palabras), y cada token recibe un número de identificación. Después, cada número se convierte en un vector de significado (un **embedding**, módulo 8).

## Categorías: codificación
¿Cómo se convierte «lunes, martes, miércoles» en números?
- **Mal**: lunes = 1, martes = 2… porque el modelo podría creer que el miércoles es «el triple» del lunes.
- **Mejor**: **codificación one-hot** (una columna por categoría con 1 o 0).

| Día | es_lunes | es_martes | es_miércoles |
|---|---|---|---|
| martes | 0 | 1 | 0 |

## Normalizar
Si una columna va de 0 a 1 y otra de 0 a 100 000, conviene **escalar** ambas a rangos parecidos para que el modelo no le dé más importancia a la que tiene números grandes.`,
      clave: "Para la IA **todo es una lista de números**: los píxeles de una foto, las muestras de un audio, los tokens de un texto. Cómo hacemos esa conversión influye mucho en lo que el modelo puede aprender.",
      ej: `**Codificar un producto.** Tres categorías: lácteos, bebidas, abarrotes secos.
1. Lácteos → [1, 0, 0]
2. Bebidas → [0, 1, 0]
3. Abarrotes secos → [0, 0, 1]
4. Un refresco de $18 con 30 °C de calor queda como [0, 1, 0, 18, 30]. Si normalizamos precio (máximo $50) y temperatura (máximo 40 °C): [0, 1, 0, 0,36, 0,75].`,
      dentro: "En el laboratorio de abajo dibuja con el dedo y mira cómo cada cuadro se vuelve un número. Elige también un color y observa sus tres valores RGB.",
      real: "Los modelos de reconocimiento de voz como Whisper (OpenAI, 2022) convierten el audio en espectrogramas de 80 bandas de frecuencia y los procesan como si fueran imágenes en el tiempo.",
      aba: "Cuando Doña Mary toma una foto de la factura del proveedor y una app extrae los precios, primero la foto se convierte en millones de números, luego un modelo detecta las letras y otro las organiza en una tabla.",
      mitos: ["«La computadora ve la foto como nosotros.» Ve una gran tabla de números.", "«Asignar 1, 2, 3 a categorías siempre funciona.» Puede inventar un orden que no existe."],
      act: ["En el laboratorio L2 dibuja una letra o un número. Cuenta cuántos píxeles distintos de 0 usaste y escribe la primera fila de números.", "Con una cuadrícula de 12 × 12 son 144 números. Ahora imagina una foto real: millones. Por eso la IA de imágenes necesita tanto cómputo."],
      quiz: [
        { t: "om", p: "Un píxel de una foto a color se representa con…", o: ["Un número", "Tres números (rojo, verde, azul)", "Una palabra", "Un sonido"], c: 1, e: "Los valores RGB." },
        { t: "om", p: "¿Cuántos números tiene una foto en blanco y negro de 10 × 10 píxeles?", o: ["10", "20", "100", "300"], c: 2, e: "10 × 10 = 100 números." },
        { t: "om", p: "La codificación one-hot sirve para…", o: ["Comprimir fotos", "Convertir categorías en números sin inventar un orden", "Grabar audio", "Encender la computadora"], c: 1, e: "Una columna por categoría con 1 o 0." },
        { t: "vf", p: "El texto se suele cortar en tokens antes de dárselo a un modelo.", c: true, e: "Cada token recibe un número." },
        { t: "om", p: "Un espectrograma es…", o: ["Una foto de un fantasma", "Una representación de qué frecuencias suenan en cada momento", "Un tipo de tabla de precios", "Un virus"], c: 1, e: "Se usa mucho en reconocimiento de voz." }
      ],
      res: ["Para la IA todo se convierte en números.", "Imágenes: píxeles con valores RGB de 0 a 255.", "Sonido: muestras de la onda o espectrogramas.", "Texto: tokens con números y luego embeddings.", "Las categorías se codifican (one-hot) y los números se normalizan."]
    },
    {
      id: "3-3", t: "Vectores y tablas", d: "Listas de números como coordenadas de una cosa.", min: 35, k: "vector matriz dimension coordenadas distancia",
      preg: "¿Cómo se puede medir qué tan parecidos son dos clientes, dos fotos o dos frases?",
      obj: ["Definir vector y matriz.", "Calcular la distancia entre dos vectores.", "Interpretar un vector como un punto en un espacio."],
      txt: `## Vector: una lista ordenada
Un **vector** es una lista ordenada de números. Por ejemplo, un cliente del abarrotes puede ser:

> [visitas al mes, gasto promedio, años de cliente] = [12, 150, 3]

Cada posición es una **dimensión**. Este vector tiene 3 dimensiones.

## El vector como punto
Con 2 números podemos dibujar un punto en un plano (x, y). Con 3, un punto en el espacio. Con 768 números (típico de un embedding) no podemos dibujarlo, pero la idea es la misma: **cada cosa es un punto en un espacio de muchas dimensiones**, y las cosas parecidas quedan cerca.

## Distancia: medir el parecido
La **distancia euclidiana** generaliza el teorema de Pitágoras:

> distancia = √[(a₁ − b₁)² + (a₂ − b₂)² + …]

Otra medida muy usada es la **similitud coseno**, que compara la *dirección* de los vectores (lección 8.4).

## Matriz: una tabla de números
Una **matriz** es una tabla de números con filas y columnas. Una tabla de 1 000 clientes con 3 variables es una matriz de 1 000 × 3. Una foto en blanco y negro de 28 × 28 píxeles es una matriz de 28 × 28.

## ¿Por qué importa?
Casi todo lo que hace una red neuronal son **operaciones con vectores y matrices**: multiplicar y sumar. Por eso las GPU, que hacen millones de esas operaciones a la vez, son tan importantes.`,
      clave: "Un **vector** es una lista de números que representa algo como un **punto** en un espacio. Lo parecido queda **cerca**. Las redes neuronales trabajan multiplicando vectores y matrices.",
      ej: `**¿Qué cliente se parece más a Ana?** (visitas al mes, gasto en cientos de pesos)
- Ana = [12, 1,5] · Beto = [11, 1,8] · Carla = [2, 4,0]
1. Ana–Beto: √[(12 − 11)² + (1,5 − 1,8)²] = √(1 + 0,09) ≈ 1,04
2. Ana–Carla: √[(12 − 2)² + (1,5 − 4)²] = √(100 + 6,25) ≈ 10,3
3. Beto se parece mucho más a Ana. Este cálculo es la base de los recomendadores y de k vecinos (lección 5.3).`,
      real: "Las plataformas de música representan cada canción y cada usuario como vectores. Te recomiendan canciones cuyo vector queda cerca del tuyo.",
      aba: "Si Doña Mary describe a cada cliente con [visitas, gasto, días desde la última compra], puede detectar a quién no ha visto en un tiempo comparando con su vector habitual.",
      mitos: ["«Los vectores son solo flechas de física.» En IA son listas de números que describen cosas.", "«Más dimensiones siempre es mejor.» Dimensiones inútiles agregan ruido."],
      act: ["Describe a 4 personas que conozcas con un vector de 3 números (por ejemplo: edad, horas de celular al día, número de hermanos). Calcula qué par está más cerca.", "Cuidado con las escalas: la edad (decenas) pesará más que el número de hermanos (unidades). Si normalizas cada columna dividiendo entre su máximo, la comparación es más justa."],
      quiz: [
        { t: "om", p: "Un vector es…", o: ["Una lista ordenada de números", "Un tipo de virus", "Una foto", "Un programa"], c: 0, e: "Cada posición es una dimensión." },
        { t: "om", p: "La distancia entre [0, 0] y [3, 4] es…", o: ["5", "7", "1", "12"], c: 0, e: "√(9 + 16) = √25 = 5." },
        { t: "om", p: "Una foto en blanco y negro de 28 × 28 píxeles se puede ver como…", o: ["Un vector de 28 números", "Una matriz de 28 × 28", "Un solo número", "Una palabra"], c: 1, e: "Filas y columnas de píxeles." },
        { t: "vf", p: "En un buen espacio de vectores, las cosas parecidas quedan cerca.", c: true, e: "Es la idea detrás de embeddings y recomendadores." },
        { t: "om", p: "¿Por qué conviene normalizar antes de medir distancias?", o: ["Para que una variable con números grandes no domine", "Para borrar datos", "Para que la computadora sea más lenta", "No conviene"], c: 0, e: "Escalas distintas distorsionan la distancia." }
      ],
      res: ["Un vector es una lista de números; cada posición es una dimensión.", "Cada cosa puede verse como un punto en un espacio.", "La distancia mide el parecido; lo parecido queda cerca.", "Una matriz es una tabla de números.", "Las redes neuronales multiplican vectores y matrices."]
    },
    {
      id: "3-4", t: "Probabilidad básica", d: "Probabilidad, eventos y qué tan seguro está el modelo.", min: 40, e: true, k: "probabilidad azar condicional confianza",
      preg: "Cuando el modelo dice «es un gato con 92 % de confianza», ¿qué significa ese 92 %?",
      obj: ["Calcular probabilidades simples.", "Entender la probabilidad condicional.", "Interpretar la confianza de un modelo con cuidado."],
      txt: `## Probabilidad
La **probabilidad** mide qué tan posible es que algo ocurra, de 0 (imposible) a 1 (seguro), o de 0 % a 100 %.

> P(evento) = casos favorables / casos posibles

Si de 100 clientes 30 compran pan, la probabilidad estimada de que un cliente compre pan es 30/100 = 0,3 = 30 %.

## Reglas útiles
- La suma de las probabilidades de todos los resultados posibles es 1. Si P(lluvia) = 0,3, entonces P(no lluvia) = 0,7.
- Para eventos independientes, P(A y B) = P(A) × P(B). Lanzar dos monedas y que ambas salgan águila: 0,5 × 0,5 = 0,25.

## Probabilidad condicional
P(A | B) se lee «probabilidad de A **dado** B». Ejemplo: de 100 clientes, 40 compran café; de esos 40, 24 también compran pan.

> P(pan | café) = 24 / 40 = 0,6

Es la base de los recomendadores («quien compra café suele comprar pan») y de los filtros de spam (probabilidad de spam dado que el correo dice «gratis»).

## La confianza del modelo
Muchos modelos devuelven probabilidades: «gato 92 %, perro 6 %, otro 2 %». Pero cuidado:
- Ese 92 % es **lo que calcula el modelo**, no una garantía. Un modelo puede estar **muy seguro y equivocado**.
- Un modelo está **bien calibrado** si, de todas las veces que dice «90 %», acierta cerca del 90 %. Muchos modelos son demasiado confiados.

## Los modelos de lenguaje y la probabilidad
Un chatbot elige cada token según una distribución de probabilidades (módulo 8). No «sabe» la respuesta: estima qué es más probable que siga.`,
      clave: "La **probabilidad** va de 0 a 1. La **condicional** P(A | B) es la base de recomendadores y filtros. La «confianza» de un modelo es un cálculo suyo, **no una garantía**.",
      ej: `**Filtro de spam con probabilidades.** De 1 000 correos, 200 son spam. La palabra «gratis» aparece en 120 correos spam y en 40 correos normales.
1. P(spam) = 200/1000 = 0,2.
2. Correos con «gratis»: 120 + 40 = 160.
3. P(spam | «gratis») = 120 / 160 = 0,75.
4. Ver «gratis» sube la probabilidad de spam de 20 % a 75 %. Esta es la idea del clasificador Naive Bayes (lección 5.7).`,
      real: "Los pronósticos del clima son probabilísticos: «70 % de probabilidad de lluvia» significa que en días con condiciones parecidas llovió alrededor de 7 de cada 10 veces. Los servicios meteorológicos revisan su calibración constantemente.",
      aba: "Doña Mary sabe que el 60 % de quienes compran café también se llevan pan. Por eso pone el pan dulce junto a la cafetera. Sin saberlo, está usando probabilidad condicional.",
      mitos: ["«Si el modelo dice 99 %, no se equivoca.» Puede estar muy seguro y equivocado.", "«Si salió águila 5 veces, la próxima será sol.» En eventos independientes, el pasado no cambia la probabilidad."],
      act: ["Revisa 20 tickets (o 20 compras de tu casa) y calcula: P(pan), P(leche) y P(pan | leche). ¿Se compran juntos más de lo esperado?", "Si P(pan | leche) es mayor que P(pan), la leche «empuja» la compra de pan. Es justo lo que calcula el recomendador del laboratorio L28."],
      quiz: [
        { t: "om", p: "Si 25 de 100 clientes compran tortillas, P(tortillas) es…", o: ["0,25", "25", "0,75", "4"], c: 0, e: "25/100 = 0,25." },
        { t: "om", p: "Si P(lluvia) = 0,3, entonces P(no lluvia) es…", o: ["0,3", "0,7", "1,3", "0"], c: 1, e: "1 − 0,3 = 0,7." },
        { t: "om", p: "P(pan | café) significa…", o: ["Probabilidad de pan y de café por separado", "Probabilidad de que compre pan dado que compró café", "Precio del pan", "Ninguna"], c: 1, e: "Es probabilidad condicional." },
        { t: "vf", p: "Un modelo que dice «99 % de confianza» nunca se equivoca.", c: false, e: "La confianza es un cálculo, no una garantía." },
        { t: "om", p: "Un modelo bien calibrado es aquel que…", o: ["Siempre dice 100 %", "Acierta con la frecuencia que indica su confianza", "Tiene más parámetros", "Es más rápido"], c: 1, e: "Si dice 80 %, acierta cerca del 80 % de las veces." }
      ],
      res: ["La probabilidad va de 0 a 1 (o 0 % a 100 %).", "Todas las probabilidades posibles suman 1.", "P(A | B) es la probabilidad de A dado B.", "La confianza de un modelo no es garantía; importa la calibración.", "Los modelos de lenguaje eligen tokens por probabilidad."]
    },
    {
      id: "3-5", t: "Promedio, dispersión y correlación", d: "Correlación frente a causalidad, con ejemplos.", min: 40, lab: "L3", k: "promedio media mediana desviacion correlacion causalidad",
      preg: "En los meses que se venden más helados también hay más golpes de calor. ¿Los helados causan golpes de calor?",
      obj: ["Calcular promedio y mediana y entender la dispersión.", "Interpretar un coeficiente de correlación.", "Distinguir correlación de causalidad."],
      txt: `## Medidas de centro
- **Promedio (media)**: suma de los valores entre el número de valores.
- **Mediana**: el valor del medio al ordenarlos. Es más resistente a valores extremos.

Ventas de 5 días: 10, 12, 11, 13, 54 (el último fue la fiesta del pueblo). Promedio = 100/5 = 20. Mediana = 12. La mediana describe mejor un día normal.

## Dispersión
Dos tiendas venden en promedio 50 refrescos diarios. En una, siempre entre 45 y 55; en otra, entre 10 y 90. La **dispersión** (por ejemplo, la **desviación estándar**) mide cuánto se alejan los datos del promedio. Más dispersión = más incertidumbre = más stock de seguridad.

## Correlación
La **correlación** (r) mide si dos variables se mueven juntas, de −1 a 1:
| r | Significado |
|---|---|
| cerca de 1 | Suben juntas |
| cerca de 0 | Sin relación lineal |
| cerca de −1 | Cuando una sube, la otra baja |

## Correlación no es causalidad
Que dos cosas se muevan juntas **no prueba** que una cause la otra. Puede haber:
1. **Una variable escondida** (de confusión): el calor causa más helados y más golpes de calor.
2. **Causalidad al revés**: ¿más policías causan más delitos, o hay más policías donde hay más delitos?
3. **Casualidad**: con suficientes datos siempre aparecen coincidencias absurdas.

Los modelos de aprendizaje automático encuentran **correlaciones**, no causas. Por eso pueden fallar cuando las condiciones cambian, y por eso para saber causas se necesitan experimentos.`,
      clave: "Promedio y mediana resumen el centro; la dispersión mide la incertidumbre. La **correlación** dice que dos variables se mueven juntas, pero **no prueba causa**. Los modelos aprenden correlaciones.",
      ej: `**Revisar una afirmación.** «Las tiendas con más anuncios en redes venden más, así que los anuncios causan ventas».
1. Correlación observada: sí.
2. ¿Variable escondida? Las tiendas grandes tienen más presupuesto para anuncios **y** más clientes.
3. ¿Causalidad al revés? Las que venden más tienen más dinero para anunciarse.
4. Para saberlo: un **experimento** (anunciarse unas semanas sí y otras no, y comparar).`,
      dentro: "En el laboratorio verás una correlación de r ≈ 0,9 entre helados y golpes de calor. Al «descontar» la temperatura (correlación parcial), la relación casi desaparece.",
      real: "Un ejemplo famoso: entre 1999 y 2009, en Estados Unidos, el consumo de queso por persona se correlacionó fuertemente con las muertes por enredarse en las sábanas. Es pura casualidad; el sitio «Spurious Correlations» de Tyler Vigen colecciona cientos de ejemplos así.",
      aba: "Doña Mary notó que los días que pone música venden más. ¿Es la música? También los pone en fin de semana, cuando hay más gente. Para saberlo, puede alternar días con y sin música en fines de semana parecidos.",
      mitos: ["«Si dos cosas se correlacionan, una causa la otra.» Falso: puede haber variables escondidas.", "«El promedio siempre representa el día normal.» Los valores extremos lo distorsionan."],
      act: ["Abre el laboratorio L3 y explica con tus palabras por qué la correlación entre helados y golpes de calor no implica causa.", "La temperatura es la causa común. Cuando se controla (se compara a igual temperatura), helados y golpes de calor dejan de estar relacionados."],
      quiz: [
        { t: "om", p: "Ventas de 5 días: 4, 5, 5, 6, 30. La mediana es…", o: ["5", "10", "30", "6"], c: 0, e: "Ordenados, el del medio es 5." },
        { t: "om", p: "Una correlación de r = −0,9 indica que…", o: ["No hay relación", "Cuando una sube, la otra baja", "Suben juntas", "Una causa la otra"], c: 1, e: "Es una fuerte relación negativa." },
        { t: "vf", p: "Una correlación alta prueba que una variable causa la otra.", c: false, e: "Correlación no es causalidad." },
        { t: "om", p: "En el ejemplo de helados y golpes de calor, la variable escondida es…", o: ["El precio", "La temperatura", "La publicidad", "El día de la semana"], c: 1, e: "El calor causa ambas cosas." },
        { t: "om", p: "Para saber si algo causa un efecto, lo mejor es…", o: ["Calcular más correlaciones", "Hacer un experimento controlado", "Preguntar a un chatbot", "Promediar"], c: 1, e: "El experimento aísla la causa." }
      ],
      res: ["Promedio y mediana resumen el centro; la mediana resiste valores extremos.", "La dispersión mide incertidumbre.", "La correlación va de −1 a 1.", "Correlación no es causalidad: variables escondidas, causalidad inversa, casualidad.", "Los modelos aprenden correlaciones, no causas."]
    },
    {
      id: "3-6", t: "Funciones y gráficas", d: "Una entrada produce una salida; el modelo es una función.", min: 35, k: "funcion grafica entrada salida recta",
      preg: "Si sabes la temperatura de mañana, ¿podrías escribir una «fórmula» para estimar cuántos refrescos venderás?",
      obj: ["Definir una función como regla entrada → salida.", "Leer gráficas de funciones simples.", "Entender que un modelo de IA es una función con parámetros."],
      txt: `## ¿Qué es una función?
Una **función** es una regla que a cada **entrada** le asigna una **salida**.

> f(x) = 2x + 10

Si x = 5, f(5) = 2 × 5 + 10 = 20.

## La recta
La función más sencilla útil es la **recta**: y = m·x + b.
- **m** es la **pendiente**: cuánto cambia y cuando x aumenta 1.
- **b** es la **ordenada al origen**: el valor de y cuando x = 0.

Ejemplo: refrescos = 3 × temperatura − 20. Con 30 °C: 3 × 30 − 20 = 70 refrescos. Cada grado más suma 3 refrescos.

## Otras formas
| Función | Forma | Uso típico |
|---|---|---|
| Lineal | Recta | Tendencias simples |
| Cuadrática | Parábola (∪) | El error de un modelo (lección 4.6) |
| Exponencial | Crece cada vez más rápido | Contagios, interés compuesto |
| Sigmoide | Forma de S entre 0 y 1 | Probabilidades (lección 5.2) |

## Un modelo es una función con perillas
Un modelo de IA es una función, a veces gigantesca:

> salida = f(entrada; parámetros)

En la recta, los parámetros son **m** y **b**. En un modelo de lenguaje hay miles de millones de parámetros, pero la idea es la misma: **entrenar es encontrar los valores de las perillas que hacen que la función acierte con los datos.**`,
      clave: "Una **función** transforma entradas en salidas. Un modelo de IA es una función con **parámetros** (perillas). Entrenar = encontrar los valores de las perillas que mejor se ajustan a los datos.",
      ej: `**Ajustar la recta a mano.** Datos: a 20 °C se venden 40 refrescos; a 30 °C, 70.
1. Pendiente: m = (70 − 40) / (30 − 20) = 30/10 = 3 refrescos por grado.
2. Ordenada: 40 = 3 × 20 + b → b = 40 − 60 = −20.
3. Modelo: refrescos = 3 × temperatura − 20.
4. Predicción a 25 °C: 3 × 25 − 20 = 55 refrescos.`,
      real: "Las aseguradoras y los bancos usaron durante décadas modelos lineales (rectas con muchas variables) para estimar riesgos. Siguen siendo populares porque se entienden y se explican fácilmente.",
      aba: "Con dos días de datos, Doña Mary puede hacer la recta de refrescos contra temperatura. Con 30 días, el laboratorio L7 calcula la mejor recta automáticamente.",
      mitos: ["«Los modelos de IA no tienen nada que ver con las matemáticas de la escuela.» Son funciones, como las de la secundaria, solo que enormes.", "«Una recta sirve para todo.» Muchos patrones son curvos."],
      act: ["Con dos datos reales de tu vida (por ejemplo: horas de estudio y calificación), calcula la recta y úsala para predecir un tercer valor. ¿Se cumple?", "Casi nunca se cumple exacto: la realidad tiene ruido y otros factores. Por eso se usan muchos datos y se mide el error."],
      quiz: [
        { t: "om", p: "Si f(x) = 2x + 10, ¿cuánto vale f(3)?", o: ["16", "15", "23", "6"], c: 0, e: "2 × 3 + 10 = 16." },
        { t: "om", p: "En y = m·x + b, la pendiente es…", o: ["b", "m", "x", "y"], c: 1, e: "m indica cuánto cambia y por cada unidad de x." },
        { t: "om", p: "Con refrescos = 3 × temperatura − 20, a 30 °C se venden…", o: ["70", "90", "50", "10"], c: 0, e: "3 × 30 − 20 = 70." },
        { t: "vf", p: "Un modelo de IA puede verse como una función con muchos parámetros.", c: true, e: "Entrenar es ajustar esos parámetros." },
        { t: "om", p: "La función sigmoide sirve para…", o: ["Convertir un número en una probabilidad entre 0 y 1", "Sumar precios", "Dibujar rectas", "Nada"], c: 0, e: "Tiene forma de S entre 0 y 1." }
      ],
      res: ["Una función asigna una salida a cada entrada.", "La recta y = m·x + b tiene pendiente m y ordenada b.", "Hay funciones lineales, cuadráticas, exponenciales y sigmoides.", "Un modelo de IA es una función con parámetros.", "Entrenar es encontrar los mejores parámetros."]
    },
    {
      id: "3-7", t: "La pendiente: idea de derivada", d: "«Hacia dónde baja la colina», sin cálculo formal.", min: 40, k: "derivada pendiente gradiente colina",
      preg: "Si estás en una montaña con niebla y quieres bajar, ¿cómo decides hacia dónde caminar?",
      obj: ["Explicar la pendiente de una curva en un punto.", "Entender la derivada como «qué tanto cambia algo si muevo un poco la entrada».", "Relacionar la pendiente con cómo aprende un modelo."],
      txt: `## La pendiente en un punto
En una recta la pendiente es la misma en todas partes. En una curva, **cambia de un punto a otro**. La **derivada** mide la pendiente en un punto: qué tanto cambia la salida si movemos un poquito la entrada.

## Calcularla con números (sin fórmulas)
Para f(x) = x² en x = 3:
1. f(3) = 9.
2. Movemos un poquito: f(3,01) = 9,0601.
3. Cambio de la salida / cambio de la entrada = 0,0601 / 0,01 ≈ **6**.

La pendiente en x = 3 es aproximadamente 6: si x sube un poco, f sube unas 6 veces ese poco. (Con cálculo se obtiene exacto: la derivada de x² es 2x, y 2 × 3 = 6.)

## Bajar la colina con niebla
Imagina que el error de un modelo es una colina y tú estás parado en algún lugar con niebla. No ves el fondo, pero sientes la inclinación bajo tus pies.
- Si el suelo baja hacia la derecha (pendiente negativa) → camina a la derecha.
- Si baja hacia la izquierda (pendiente positiva) → camina a la izquierda.
- Si es plano (pendiente 0) → llegaste a un valle.

## El gradiente
Cuando hay muchos parámetros, hay una pendiente para cada uno. Al conjunto de todas esas pendientes se le llama **gradiente**: la flecha que apunta hacia donde la colina **sube** más. Para bajar, se camina en dirección contraria.

Esta idea, el **descenso del gradiente**, es cómo aprenden casi todos los modelos modernos (lección 4.7), desde una recta hasta un chatbot.`,
      clave: "La **derivada** es la pendiente en un punto: cuánto cambia la salida al mover un poco la entrada. El **gradiente** reúne las pendientes de todos los parámetros y dice hacia dónde **bajar el error**.",
      ej: `**¿Hacia dónde mover el precio?** La ganancia diaria de un producto según su precio p es G(p) = −2(p − 20)² + 400.
1. En p = 15: G(15) = −2 × 25 + 400 = 350. G(15,1) = −2 × 24,01 + 400 = 351,98.
2. Pendiente ≈ (351,98 − 350) / 0,1 ≈ 19,8 → positiva: **subir el precio aumenta la ganancia**.
3. En p = 20 la pendiente es 0: es el máximo (ganancia 400).
4. Así, sin probar todos los precios, la pendiente indica hacia dónde moverse.`,
      real: "Las bibliotecas de aprendizaje profundo, como PyTorch o TensorFlow, calculan millones de derivadas automáticamente en cada paso de entrenamiento con una técnica llamada diferenciación automática.",
      aba: "Doña Mary hace algo parecido a mano: subió el refresco un peso y vendió casi lo mismo, así que ganó más. Lo subió otro peso y las ventas cayeron mucho. Estaba «sintiendo la pendiente» de su ganancia.",
      mitos: ["«Para entender la IA hay que dominar el cálculo.» La idea de pendiente basta para entender cómo aprende.", "«La pendiente 0 siempre es el mejor punto.» Puede ser un valle local, no el más profundo."],
      act: ["Calcula la pendiente aproximada de f(x) = x² en x = 1, x = 2 y x = 5 usando el truco de mover 0,01. ¿Qué patrón ves?", "Obtendrás ≈ 2, 4 y 10: la pendiente es el doble de x. Cuanto más lejos del fondo (x = 0), más empinada la curva."],
      quiz: [
        { t: "om", p: "La derivada en un punto mide…", o: ["El valor máximo", "La pendiente en ese punto", "El área", "El promedio"], c: 1, e: "Cuánto cambia la salida al mover un poco la entrada." },
        { t: "om", p: "Si la pendiente del error es positiva, para bajar el error hay que…", o: ["Aumentar el parámetro", "Disminuir el parámetro", "No moverse", "Apagar la computadora"], c: 1, e: "Se camina en dirección contraria a la pendiente." },
        { t: "om", p: "La pendiente de f(x) = x² en x = 3 es aproximadamente…", o: ["3", "6", "9", "0"], c: 1, e: "La derivada de x² es 2x; en 3 vale 6." },
        { t: "vf", p: "El gradiente reúne las pendientes respecto de todos los parámetros.", c: true, e: "Apunta hacia donde la función sube más." },
        { t: "om", p: "Pendiente igual a 0 significa que…", o: ["Estás en un punto plano: un valle, una cima o una meseta", "El modelo es perfecto", "Hay un error", "La función no existe"], c: 0, e: "Puede ser un mínimo, un máximo o una meseta." }
      ],
      res: ["La derivada es la pendiente en un punto.", "Se puede aproximar moviendo un poco la entrada.", "Para bajar el error se camina contra la pendiente.", "El gradiente reúne todas las pendientes.", "El descenso del gradiente es cómo aprenden casi todos los modelos."]
    },
    {
      id: "3-8", t: "Calidad y sesgo de los datos", d: "«Basura entra, basura sale», datos faltantes y desbalance.", min: 35, e: true, k: "calidad datos sesgo faltantes duplicados desbalance limpieza",
      preg: "Si un modelo aprende de datos con errores, ¿puede salir bien?",
      obj: ["Identificar problemas comunes de calidad de datos.", "Explicar qué es un sesgo en los datos.", "Limpiar una tabla pequeña."],
      txt: `## Basura entra, basura sale
En inglés se dice *garbage in, garbage out*: si los datos son malos, el modelo será malo, por muy sofisticado que sea. En la práctica, los equipos de datos dedican gran parte de su tiempo a **preparar y limpiar datos**.

## Problemas típicos
| Problema | Ejemplo | Qué hacer |
|---|---|---|
| **Faltantes** | Días sin registrar ventas | Completar con cuidado o marcar como faltante |
| **Duplicados** | El mismo ticket capturado dos veces | Eliminar duplicados |
| **Errores de captura** | «1000» en vez de «10,00» | Revisar valores fuera de rango |
| **Formatos mezclados** | «01/03», «1 de marzo», «2026-03-01» | Unificar formato |
| **Valores atípicos** | La venta de la fiesta del pueblo | Decidir si es error o algo real y especial |
| **Etiquetas erróneas** | Un correo normal marcado como spam | Revisar etiquetas |

## Sesgo en los datos
Un **sesgo** aparece cuando los datos **no representan bien** la realidad en la que se usará el modelo:
- **Sesgo de muestreo**: solo se encuestó a gente con internet.
- **Desbalance de clases**: 990 correos normales y 10 de spam; el modelo «aprende» a decir siempre «normal» y acierta 99 %.
- **Sesgo histórico**: los datos reflejan injusticias pasadas (por ejemplo, contrataciones que discriminaban).
- **Sesgo de supervivencia**: solo vemos los casos que «sobrevivieron» (las tiendas que no cerraron).

## Representatividad
Pregunta clave: **¿los datos se parecen a las situaciones en que usaré el modelo?** Un pronóstico entrenado con datos de antes de que abriera un supermercado enfrente no servirá después.`,
      clave: "**Basura entra, basura sale.** Datos faltantes, duplicados, errores y sesgos estropean cualquier modelo. Pregunta siempre si los datos **representan** las situaciones donde se usará.",
      ej: `**Limpiar una tabla de ventas.**
| Fecha | Producto | Cantidad |
|---|---|---|
| 01/03 | Leche | 12 |
| 01/03 | Leche | 12 |
| 02/03 | leche | 120 |
| 2026-03-03 | Leche | — |
1. Fila 2 es duplicado de la 1 → eliminar.
2. «leche» y «Leche» → unificar nombre.
3. 120 parece error de captura (el promedio es 12) → verificar el ticket.
4. Fecha con formato distinto → unificar a 03/03.
5. Cantidad faltante → buscar el dato; si no existe, marcarlo, no inventarlo.`,
      real: "En 2018 se supo que Amazon había abandonado un sistema experimental para filtrar currículos: aprendió de 10 años de contrataciones mayoritariamente masculinas y penalizaba palabras como «femenil». Un ejemplo clásico de sesgo histórico.",
      aba: "Si Doña Mary solo registra las ventas cuando se acuerda (los días tranquilos), su pronóstico subestimará los días de mucho trabajo. Registrar todo, aunque sea con el ticket de la caja, evita ese sesgo.",
      mitos: ["«Un algoritmo bueno corrige datos malos.» No: los aprende.", "«99 % de exactitud siempre es excelente.» Con clases desbalanceadas puede no valer nada."],
      act: ["Revisa una lista real (tus contactos, tus gastos, tu inventario) y busca: duplicados, faltantes, formatos mezclados y errores. Cuenta cuántos encontraste.", "Casi siempre aparecen varios. Limpiar antes de analizar ahorra conclusiones equivocadas; en un negocio, una regla simple ayuda: una sola forma de escribir cada producto."],
      quiz: [
        { t: "om", p: "«Basura entra, basura sale» significa…", o: ["Hay que reciclar", "Con datos malos el modelo será malo", "Los modelos limpian los datos solos", "Borra todo"], c: 1, e: "La calidad de los datos limita al modelo." },
        { t: "om", p: "Con 990 correos normales y 10 de spam, un modelo que siempre dice «normal» acierta…", o: ["10 %", "50 %", "99 %", "0 %"], c: 2, e: "Acierta 99 % pero no detecta nada de spam: desbalance." },
        { t: "om", p: "Un modelo de contratación que aprende de decisiones pasadas discriminatorias tiene…", o: ["Sesgo histórico", "Exceso de parámetros", "Datos faltantes", "Buena calidad"], c: 0, e: "Repite las injusticias del pasado." },
        { t: "vf", p: "Si falta un dato, lo mejor es inventar un valor razonable sin anotarlo.", c: false, e: "Hay que buscarlo o marcarlo como faltante; inventar sin avisar distorsiona." },
        { t: "om", p: "La pregunta clave sobre representatividad es…", o: ["¿Los datos se parecen a donde usaré el modelo?", "¿Los datos son bonitos?", "¿Son muchos?", "¿Están en inglés?"], c: 0, e: "Si no se parecen, el modelo fallará al usarse." }
      ],
      res: ["Datos malos producen modelos malos.", "Problemas típicos: faltantes, duplicados, errores, formatos mezclados, atípicos.", "El sesgo aparece cuando los datos no representan la realidad.", "El desbalance de clases engaña a la exactitud.", "Limpiar datos es gran parte del trabajo real."]
    },
    {
      id: "3-9", t: "Recolección, etiquetado y privacidad", d: "Quién etiqueta, consentimiento y datos personales.", min: 30, k: "etiquetado privacidad consentimiento datos personales anotadores",
      preg: "¿Quién le dijo a la IA que en cierta foto había un gato? ¿Y te pidieron permiso para usar tus fotos?",
      obj: ["Describir cómo se recolectan y etiquetan datos.", "Reconocer el trabajo humano detrás de la IA.", "Identificar datos personales y la necesidad de consentimiento."],
      txt: `## Recolectar
Los datos se obtienen de sistemas propios (ventas, sensores), de fuentes públicas, de internet (recolección automática de páginas), de compra a terceros o de las propias personas usuarias. Cada fuente plantea preguntas: ¿es legal usarla?, ¿es representativa?, ¿tiene permiso?

## Etiquetar: el trabajo invisible
Para el aprendizaje supervisado alguien tiene que poner la **respuesta correcta** a miles o millones de ejemplos: «esto es spam», «aquí hay un peatón», «esta respuesta es mejor que aquella». Lo hacen:
- **Personas anotadoras**, muchas veces en otros países y con pagos bajos. Reportajes periodísticos han documentado trabajadores en Kenia, Filipinas, Venezuela y otros lugares etiquetando contenido, a veces muy perturbador, para empresas de IA.
- **Los propios usuarios**, sin darse cuenta: al marcar un correo como spam o resolver un captcha.
- **Otros modelos**: cada vez más se usan modelos para generar o revisar etiquetas, con supervisión humana.

## Datos personales y privacidad
Un **dato personal** es cualquier información que identifica o puede identificar a una persona: nombre, teléfono, dirección, foto de la cara, número de cliente. Hay datos **sensibles** que requieren más protección: salud, religión, orientación sexual, datos biométricos, finanzas.

Muchas leyes (por ejemplo, el Reglamento General de Protección de Datos de la Unión Europea y las leyes de protección de datos de México, Colombia, Argentina, Chile, Brasil y otros países) exigen, en general:
1. **Informar** para qué se usan los datos (aviso de privacidad).
2. Tener una **base legal**, como el consentimiento.
3. Usar **solo lo necesario** (minimización).
4. **Proteger** los datos y permitir que las personas los consulten, corrijan o pidan borrarlos.

Consulta la ley de tu país: los detalles cambian.`,
      clave: "Detrás de la IA hay mucho **trabajo humano** de etiquetado. Los **datos personales** requieren aviso, base legal (como el consentimiento), uso mínimo y protección.",
      ej: `**Revisar si un uso de datos es correcto.** Doña Mary quiere mandar promociones por WhatsApp a sus clientes.
1. ¿Qué datos usa? Nombre y teléfono: son datos personales.
2. ¿Tiene permiso? Debe preguntar: «¿Quieres recibir promociones por WhatsApp?».
3. ¿Usa solo lo necesario? No necesita la dirección ni la fecha de nacimiento.
4. ¿Puede el cliente darse de baja? Debe poder decir «ya no me mandes» y ella debe respetarlo.
5. ¿Pegaría la lista completa de clientes en un chatbot público? **No**: sería exponer datos personales.`,
      real: "En 2023 una investigación periodística de la revista Time documentó que trabajadores en Kenia, contratados por una empresa externa, etiquetaban textos tóxicos para mejorar la seguridad de ChatGPT por menos de 2 dólares la hora. El caso abrió un debate sobre las condiciones laborales en la cadena de la IA.",
      aba: "La libreta de fiado tiene datos personales y financieros de vecinos. Si Doña Mary la digitaliza, debe guardarla con contraseña y no compartirla ni pegarla en servicios de IA públicos.",
      mitos: ["«La IA aprende sola, sin personas.» Millones de personas etiquetan y corrigen datos.", "«Si un dato está en internet, se puede usar para cualquier cosa.» Que sea visible no significa que su uso sea legal o ético."],
      act: ["Revisa la configuración de privacidad de una app que uses (chatbot, red social o tienda). Busca: ¿usa tus conversaciones o fotos para entrenar modelos? ¿Se puede desactivar?", "Muchas plataformas permiten desactivar el uso de tus datos para entrenamiento, pero la opción suele estar escondida. Las cuentas empresariales a menudo tienen otras condiciones; léelas."],
      quiz: [
        { t: "om", p: "Etiquetar datos significa…", o: ["Ponerles precio", "Asignarles la respuesta correcta", "Borrarlos", "Comprimirlos"], c: 1, e: "Por ejemplo, marcar «spam» o «no spam»." },
        { t: "om", p: "¿Cuál es un dato personal sensible?", o: ["El color favorito", "Información de salud", "El clima", "El precio del pan"], c: 1, e: "La salud requiere protección especial." },
        { t: "vf", p: "Si una foto está publicada en internet, cualquiera puede usarla legalmente para entrenar una IA.", c: false, e: "Depende de leyes, licencias y permisos." },
        { t: "om", p: "Minimización de datos significa…", o: ["Usar solo los datos necesarios", "Hacer las fotos más pequeñas", "Borrar todo", "Comprar menos datos"], c: 0, e: "Recolectar y usar solo lo necesario." },
        { t: "om", p: "Al marcar un correo como spam, tú estás…", o: ["Hackeando el correo", "Ayudando a etiquetar datos", "Entrenando a un perro", "Nada"], c: 1, e: "Los usuarios también etiquetan sin darse cuenta." }
      ],
      res: ["Los datos se recolectan de sistemas propios, fuentes públicas, internet o usuarios.", "Etiquetar requiere mucho trabajo humano, a menudo invisible y mal pagado.", "Los datos personales identifican a una persona; algunos son sensibles.", "Las leyes exigen aviso, base legal, minimización y protección.", "No pegues datos de clientes en chatbots públicos."]
    }
  ]
});
