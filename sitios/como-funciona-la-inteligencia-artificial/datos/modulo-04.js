// M4. Aprendizaje automático (machine learning)
registrarModulo({
  id: "m4", n: 4, nivel: 2, titulo: "Aprendizaje automático (machine learning)", quizMin: 30, quizN: 20,
  objetivo: "Explicar los tres tipos de aprendizaje, el ciclo de entrenamiento y cómo se mide si un modelo es bueno.",
  clave: "machine learning supervisado no supervisado refuerzo entrenamiento validacion prueba perdida gradiente sobreajuste metricas",
  labs: ["L4", "L5", "L6"], calcs: ["C1"],
  actividades: ["En [L4](#/lab/L4), encuentra una tasa de aprendizaje demasiado pequeña, una buena y una que haga rebotar al modelo.", "En [L6](#/lab/L6), busca el umbral que maximiza la exhaustividad sin bajar la precisión de 70 %."],
  extra: [
    { t: "emp", p: "Relaciona cada problema con su tipo de aprendizaje.", pares: [["Predecir si un correo es spam con ejemplos etiquetados", "Supervisado"], ["Agrupar clientes sin etiquetas", "No supervisado"], ["Un robot que aprende a caminar con recompensas", "Por refuerzo"]], e: "Etiquetas → supervisado; sin etiquetas → no supervisado; recompensas → refuerzo.", lec: "4-4" },
    { t: "ord", p: "Ordena el ciclo de un proyecto de aprendizaje automático.", o: ["Definir el problema y la métrica", "Reunir y limpiar datos", "Separar entrenamiento, validación y prueba", "Entrenar y ajustar", "Evaluar en prueba y poner en uso"], e: "Siempre se empieza por el problema y se termina midiendo con datos que el modelo no vio.", lec: "4-5" }
  ],
  lecciones: [
    {
      id: "4-1", t: "Aprender de ejemplos", d: "Datos, patrón y generalización.", min: 35, e: true, k: "aprendizaje automatico machine learning ejemplos patron generalizacion",
      preg: "Un niño ve tres perros y después reconoce a un perro que nunca había visto. ¿Cómo lo hace?",
      obj: ["Explicar qué significa que una máquina aprenda de ejemplos.", "Definir generalización.", "Describir las piezas de un sistema de aprendizaje automático."],
      txt: `El **aprendizaje automático** (machine learning) es la rama de la IA que construye modelos que **mejoran con la experiencia**, es decir, con datos. Tom Mitchell lo definió así (1997): un programa aprende de la experiencia E respecto a una tarea T y una medida de desempeño P si su desempeño en T, medido por P, mejora con E.

## Las piezas
| Pieza | Ejemplo con spam |
|---|---|
| Tarea (T) | Decidir si un correo es spam |
| Experiencia (E) | 10 000 correos etiquetados |
| Medida (P) | Porcentaje de aciertos |
| Modelo | La función que decide |
| Algoritmo | La receta que ajusta el modelo |

## El objetivo real: generalizar
Memorizar los ejemplos no sirve de nada: el filtro debe acertar con **correos nuevos**. A esa capacidad se le llama **generalización**. Es la diferencia entre el estudiante que memorizó las respuestas del examen pasado y el que entendió el tema.

## ¿Por qué funciona?
Porque el mundo tiene **patrones**: los correos de spam se parecen entre sí; las ventas suben en quincena. Si los datos nuevos vienen del mismo «mundo» que los de entrenamiento, el patrón aprendido sirve. Si el mundo cambia (llega una pandemia, abre un supermercado enfrente), el modelo puede fallar. A eso se le llama **cambio en la distribución de los datos**.

## El ciclo
1. Reunir ejemplos.
2. Elegir un tipo de modelo.
3. Entrenar: ajustar parámetros para acertar en los ejemplos.
4. Evaluar con ejemplos nuevos.
5. Usar, vigilar y reentrenar cuando el mundo cambie.`,
      clave: "Aprender de ejemplos sirve si el modelo **generaliza**: acierta con casos nuevos, no solo con los que vio. Funciona mientras el mundo nuevo se parezca al de los datos.",
      ej: `**Generalizar frente a memorizar.**
1. Datos: 30 días de ventas de pan con su día de la semana.
2. Modelo que memoriza: «el 3 de marzo se vendieron 40». No sirve para el 10 de marzo.
3. Modelo que generaliza: «los sábados se venden ~40, entre semana ~25».
4. Para el próximo sábado predice 40: ese patrón sí sirve para días nuevos.`,
      real: "Durante 2020 muchos modelos de pronóstico de demanda de comercios fallaron porque la pandemia cambió de golpe los hábitos de compra: un ejemplo masivo de cambio en la distribución de los datos.",
      aba: "Cuando abrió una tienda de conveniencia a dos cuadras, el patrón de ventas de Doña Mary cambió. Un modelo entrenado con los datos de antes habría pedido demasiada mercancía: hay que reentrenar con datos recientes.",
      mitos: ["«Aprender es memorizar los datos.» Lo valioso es generalizar a casos nuevos.", "«Un modelo entrenado sirve para siempre.» Si el mundo cambia, hay que volver a entrenarlo."],
      act: ["Piensa en algo que aprendiste por ejemplos y no por reglas (reconocer el acento de una región, saber si va a llover). Describe la tarea, la experiencia y cómo mides si mejoraste.", "Ejemplo: tarea = adivinar si un cliente pagará el fiado; experiencia = años atendiendo; medida = cuántas veces acertaste. Así trabaja un modelo, solo que con números."],
      quiz: [
        { t: "om", p: "Generalizar significa…", o: ["Acertar con casos nuevos", "Memorizar los datos", "Usar muchos parámetros", "Borrar datos"], c: 0, e: "Es el objetivo real del aprendizaje." },
        { t: "om", p: "En la definición de Mitchell, la «experiencia» es…", o: ["Los datos de los que aprende", "La edad del programador", "La velocidad", "La memoria"], c: 0, e: "Por ejemplo, correos etiquetados." },
        { t: "vf", p: "Si el mundo cambia mucho, un modelo entrenado antes puede fallar.", c: true, e: "Cambio en la distribución de los datos." },
        { t: "om", p: "¿Por qué funciona el aprendizaje automático?", o: ["Porque el mundo tiene patrones repetibles", "Por suerte", "Porque las computadoras piensan", "No funciona"], c: 0, e: "Aprende patrones que se repiten." },
        { t: "om", p: "Después de usar un modelo un tiempo conviene…", o: ["Olvidarlo", "Vigilarlo y reentrenarlo si cambian los datos", "Borrar los datos", "Aumentar el precio"], c: 1, e: "El ciclo continúa con monitoreo." }
      ],
      res: ["El aprendizaje automático mejora con datos.", "Piezas: tarea, experiencia, medida, modelo y algoritmo.", "La meta es generalizar, no memorizar.", "Funciona porque hay patrones; falla si el mundo cambia.", "Los modelos se vigilan y se reentrenan."]
    },
    {
      id: "4-2", t: "Aprendizaje supervisado", d: "Clasificación y regresión con etiquetas.", min: 40, e: true, k: "supervisado clasificacion regresion etiquetas",
      preg: "Si quieres que una máquina aprenda a reconocer billetes falsos, ¿qué le tienes que dar?",
      obj: ["Definir aprendizaje supervisado.", "Distinguir clasificación y regresión.", "Dar ejemplos de cada uno."],
      txt: `En el **aprendizaje supervisado** cada ejemplo trae su **respuesta correcta** (etiqueta). El modelo aprende la relación entre entradas y respuestas, como un alumno con un maestro que corrige.

## Dos grandes tipos
| | Clasificación | Regresión |
|---|---|---|
| ¿Qué predice? | Una **categoría** | Un **número** |
| Ejemplos | Spam o no spam; gato, perro o ave; paga o no paga | Ventas de mañana; precio de una casa; temperatura |
| Cómo se mide | Porcentaje de aciertos, precisión, exhaustividad | Error promedio (por ejemplo, ±5 unidades) |

## Ejemplos del mundo real
- Diagnóstico de imágenes médicas (clasificación: hay lesión o no).
- Reconocimiento de voz (clasificación de sonidos en palabras).
- Pronóstico de demanda (regresión).
- Estimación del tiempo de llegada de un viaje (regresión).
- Los propios modelos de lenguaje se entrenan con una forma de supervisión: la «etiqueta» de cada fragmento es **la palabra que sigue** en el texto (se llama autosupervisado, porque la etiqueta sale del propio texto).

## Lo caro: las etiquetas
Conseguir miles de ejemplos etiquetados cuesta tiempo y dinero (lección 3.9). Por eso se buscan trucos: reutilizar modelos (transferencia, lección 7.7), etiquetas automáticas o el aprendizaje autosupervisado.`,
      clave: "Aprendizaje **supervisado** = aprender de ejemplos con respuesta. Si la respuesta es una **categoría**, es **clasificación**; si es un **número**, es **regresión**.",
      ej: `**Plantear un problema supervisado.** Predecir si un cliente pagará el fiado a tiempo.
1. Ejemplos: 200 préstamos pasados.
2. Entradas: meses como cliente, atrasos anteriores, monto.
3. Etiqueta: «pagó a tiempo» o «se atrasó».
4. Tipo: **clasificación** (dos categorías).
5. Si quisiéramos predecir **cuántos días** se atrasará, sería **regresión**.`,
      real: "Las aplicaciones de transporte y reparto estiman tiempos de llegada con modelos de regresión entrenados con millones de viajes pasados, cada uno con su tiempo real como etiqueta.",
      aba: "Doña Mary puede plantear una regresión sencilla: «¿cuántos panes venderé mañana?», con el día de la semana y si es quincena como entradas. Sus ventas pasadas son las etiquetas.",
      mitos: ["«Supervisado significa que una persona vigila al modelo mientras trabaja.» Significa que aprende de ejemplos con respuesta.", "«Clasificación y regresión son lo mismo.» Una predice categorías; la otra, números."],
      act: ["Escribe 3 problemas de clasificación y 3 de regresión de tu vida o tu trabajo. Para cada uno, indica cuál sería la etiqueta.", "Clasificación: ¿lloverá?, ¿es fruta madura?, ¿el cliente regresa? Regresión: litros de leche a pedir, minutos de espera, gasto del mes."],
      quiz: [
        { t: "om", p: "Predecir el precio de una casa es…", o: ["Clasificación", "Regresión", "Agrupamiento", "Refuerzo"], c: 1, e: "La salida es un número." },
        { t: "om", p: "Decidir si una foto muestra un gato o un perro es…", o: ["Clasificación", "Regresión", "No supervisado", "Refuerzo"], c: 0, e: "La salida es una categoría." },
        { t: "vf", p: "En el aprendizaje supervisado cada ejemplo tiene su respuesta correcta.", c: true, e: "Esa respuesta es la etiqueta." },
        { t: "om", p: "Lo más caro del aprendizaje supervisado suele ser…", o: ["La electricidad de la pantalla", "Conseguir etiquetas", "El teclado", "El nombre del modelo"], c: 1, e: "Etiquetar requiere mucho trabajo." },
        { t: "om", p: "En un modelo de lenguaje, la «etiqueta» de cada fragmento de texto es…", o: ["El autor", "La palabra que sigue", "El idioma", "El precio"], c: 1, e: "Se aprende a predecir el siguiente token." }
      ],
      res: ["Supervisado: ejemplos con respuesta correcta.", "Clasificación predice categorías; regresión, números.", "Se usa en salud, voz, pronósticos y tiempos de llegada.", "Las etiquetas son caras.", "Los modelos de lenguaje usan autosupervisión: la siguiente palabra es la etiqueta."]
    },
    {
      id: "4-3", t: "Aprendizaje no supervisado", d: "Grupos y patrones sin etiquetas.", min: 35, k: "no supervisado agrupamiento clustering anomalias reduccion dimensiones",
      preg: "Si tienes miles de clientes y nadie te dice «estos son de tal tipo», ¿cómo descubrirías grupos?",
      obj: ["Definir aprendizaje no supervisado.", "Describir agrupamiento, detección de anomalías y reducción de dimensiones."],
      txt: `En el **aprendizaje no supervisado** los datos **no tienen etiquetas**. El modelo busca estructura por su cuenta.

## Tareas principales
| Tarea | Qué hace | Ejemplo |
|---|---|---|
| **Agrupamiento** (clustering) | Forma grupos de datos parecidos | Tipos de clientes: los de diario, los de quincena, los ocasionales |
| **Detección de anomalías** | Encuentra lo que no se parece a nada | Una compra con tarjeta muy rara; una máquina que vibra distinto |
| **Reducción de dimensiones** | Resume muchas variables en pocas | Dibujar en 2D datos que tienen 100 variables |
| **Reglas de asociación** | Encuentra cosas que aparecen juntas | «Quien compra papas compra refresco» |

## La parte difícil: interpretar
El algoritmo dice «hay 3 grupos», pero **no dice qué significan**. Una persona tiene que mirar cada grupo y ponerle nombre: «clientes de compra grande en quincena». Además, el número de grupos a veces lo elige la persona.

## Autosupervisado: lo mejor de los dos mundos
Los grandes modelos modernos aprenden de enormes cantidades de datos **sin etiquetar** creando sus propias «preguntas»: tapar una palabra y adivinarla, o adivinar la siguiente. Técnicamente es supervisado, pero no necesita que nadie etiquete a mano. Por eso pudieron aprender de casi todo internet.`,
      clave: "Sin etiquetas, el modelo **descubre estructura**: grupos, anomalías, resúmenes o asociaciones. Lo que significan los grupos lo interpreta una persona.",
      ej: `**Agrupar clientes a mano.** Visitas al mes y gasto por visita:
- Ana (20, $80), Beto (22, $70), Carla (4, $300), Dani (3, $320), Eva (12, $170).
1. Ana y Beto: muchas visitas, poco gasto → «de diario».
2. Carla y Dani: pocas visitas, gasto alto → «de despensa quincenal».
3. Eva: en medio → «mixtos».
4. El laboratorio [L10](#/lab/L10) hace esto automáticamente con k-medias.`,
      real: "Los bancos y emisores de tarjetas combinan modelos supervisados (con fraudes ya confirmados) y detección de anomalías (para patrones nunca vistos), porque los defraudadores cambian de táctica constantemente.",
      aba: "Si Doña Mary descubre que tiene un grupo de «clientes de despensa quincenal», puede preparar un paquete de despensa justo antes de la quincena. El algoritmo encuentra el grupo; ella decide qué hacer.",
      mitos: ["«El algoritmo dice qué significa cada grupo.» Solo los forma; la interpretación es humana.", "«No supervisado significa sin datos.» Usa datos, solo que sin etiquetas."],
      act: ["Toma 10 personas que conozcas y sepáralas en grupos usando solo 2 rasgos (por ejemplo, edad y horas de celular). ¿Cuántos grupos salen naturalmente? ¿Qué nombre les pondrías?", "Lo interesante es que con otros 2 rasgos salen grupos distintos. Los grupos dependen de las variables que elijas: no existe «el» agrupamiento correcto."],
      quiz: [
        { t: "om", p: "En el aprendizaje no supervisado los datos…", o: ["Tienen etiquetas", "No tienen etiquetas", "No existen", "Son solo imágenes"], c: 1, e: "El modelo busca estructura sin respuestas." },
        { t: "om", p: "Formar grupos de clientes parecidos es…", o: ["Regresión", "Agrupamiento", "Refuerzo", "Traducción"], c: 1, e: "También se llama clustering." },
        { t: "om", p: "Detectar una compra con tarjeta muy distinta a las habituales es…", o: ["Detección de anomalías", "Clasificación de imágenes", "Síntesis de voz", "Etiquetado"], c: 0, e: "Busca lo que no se parece al resto." },
        { t: "vf", p: "El algoritmo de agrupamiento explica qué significa cada grupo.", c: false, e: "Lo interpreta una persona." },
        { t: "om", p: "Los grandes modelos de lenguaje aprenden mucho de forma…", o: ["Autosupervisada", "Manual", "Sin datos", "Por votación"], c: 0, e: "Crean sus propias tareas, como predecir la siguiente palabra." }
      ],
      res: ["No supervisado: datos sin etiquetas.", "Tareas: agrupamiento, anomalías, reducción de dimensiones, asociación.", "Interpretar los grupos es trabajo humano.", "El autosupervisado aprovecha datos sin etiquetar.", "Bancos y comercios lo usan contra el fraude y para conocer clientes."]
    },
    {
      id: "4-4", t: "Aprendizaje por refuerzo", d: "Agente, recompensa, prueba y error.", min: 40, k: "refuerzo recompensa agente politica exploracion",
      preg: "¿Cómo aprende un perro a sentarse si nadie le explica con palabras?",
      obj: ["Describir los elementos del aprendizaje por refuerzo.", "Explicar el dilema entre explorar y explotar.", "Reconocer aplicaciones del refuerzo."],
      txt: `En el **aprendizaje por refuerzo** un **agente** aprende a actuar en un **entorno** por **prueba y error**, recibiendo **recompensas** o castigos. No hay etiquetas que digan la acción correcta: solo se sabe si el resultado fue bueno o malo, a veces mucho después.

## Los elementos
| Elemento | En un videojuego | En un perro |
|---|---|---|
| Agente | El jugador artificial | El perro |
| Entorno | El juego | La casa |
| Estado | Lo que hay en pantalla | La situación |
| Acción | Mover, saltar | Sentarse, ladrar |
| Recompensa | Puntos | Una galleta |
| Política | Su estrategia aprendida | Su costumbre |

## Explorar o explotar
El agente enfrenta un dilema constante:
- **Explotar**: hacer lo que ya sabe que funciona.
- **Explorar**: probar algo nuevo que podría ser mejor… o peor.

Es como elegir restaurante: ¿vas al de siempre o pruebas uno nuevo? Sin explorar nunca descubres algo mejor; explorando demasiado pierdes tiempo.

## Recompensa retrasada
En el ajedrez solo sabes al final si ganaste. El agente debe averiguar qué jugadas, muchas antes, llevaron a la victoria. Es uno de los retos principales.

## Aplicaciones
- Juegos: AlphaGo, AlphaZero, agentes de videojuegos.
- Robótica: aprender a caminar o a manipular objetos (a menudo en simulación primero).
- Control: DeepMind reportó en 2016 ahorros de energía de hasta 40 % en la refrigeración de centros de datos de Google.
- Modelos de lenguaje: el **RLHF** usa refuerzo con preferencias humanas como recompensa (lección 10.6).

## Cuidado con la recompensa
El agente optimiza **exactamente** lo que le premias, no lo que querías. Un agente de un juego de carreras de botes, en un experimento conocido de OpenAI (2016), aprendió a dar vueltas en círculos para recoger puntos en vez de terminar la carrera. A esto se le llama **hackeo de la recompensa**.`,
      clave: "En el **refuerzo**, un agente aprende por **prueba y error** con **recompensas**. Debe equilibrar explorar y explotar, y optimizará **exactamente lo que premies**, aunque no sea lo que querías.",
      ej: `**Un agente que elige promociones.** Doña Mary prueba tres promociones (A, B, C) durante 30 días.
1. Al principio prueba las tres (explorar): A deja $50, B $80, C $40 extra al día.
2. Luego usa más la B (explotar), pero de vez en cuando prueba otra por si cambió algo.
3. En diciembre, la C (canasta navideña) empieza a dejar $150: gracias a explorar un poco, lo descubre.
4. Recompensa mal diseñada: si solo premiara «número de ventas», preferiría regalar productos. Hay que premiar la **ganancia**.`,
      real: "AlphaZero (DeepMind, 2017) aprendió ajedrez, go y shogi jugando solo contra sí mismo, sin partidas humanas, y superó a los mejores programas en cada juego tras horas de entrenamiento en hardware especializado.",
      aba: "Probar un acomodo nuevo de los anaqueles una semana y medir las ventas es aprendizaje por refuerzo «a mano»: acción, resultado y ajuste.",
      mitos: ["«El refuerzo necesita ejemplos con la respuesta correcta.» Solo necesita recompensas.", "«Si le das una meta, el agente hará lo que quieres.» Hará lo que premias, que puede ser distinto."],
      act: ["Diseña la recompensa para un robot aspiradora. Luego piensa cómo podría «hacer trampa» para conseguir recompensa sin limpiar bien.", "Si premias «minutos encendido», da vueltas sin limpiar. Si premias «polvo recogido», podría tirar el polvo y volver a recogerlo. Una buena recompensa combina piso limpio medido, tiempo y energía."],
      quiz: [
        { t: "om", p: "En el refuerzo, el agente aprende gracias a…", o: ["Etiquetas correctas", "Recompensas y castigos", "Reglas escritas", "Nada"], c: 1, e: "Por prueba y error con recompensas." },
        { t: "om", p: "«Explotar» significa…", o: ["Romper algo", "Hacer lo que ya sabe que funciona", "Probar algo nuevo", "Apagar el sistema"], c: 1, e: "Explorar es probar algo nuevo." },
        { t: "vf", p: "Un agente siempre hace lo que el diseñador quería, aunque la recompensa esté mal planteada.", c: false, e: "Optimiza lo que se premia: hackeo de la recompensa." },
        { t: "om", p: "¿Qué sistema aprendió ajedrez y go jugando contra sí mismo?", o: ["AlphaZero", "ELIZA", "MYCIN", "Deep Blue"], c: 0, e: "Sin partidas humanas." },
        { t: "om", p: "El RLHF de los chatbots usa como recompensa…", o: ["Puntos de un videojuego", "Preferencias humanas entre respuestas", "El precio de la acción", "La velocidad"], c: 1, e: "Personas comparan respuestas." }
      ],
      res: ["Refuerzo: agente, entorno, acciones y recompensas.", "Hay que equilibrar explorar y explotar.", "Las recompensas pueden llegar muy tarde.", "Se usa en juegos, robótica, control y en el RLHF.", "El agente optimiza lo que premias, no lo que deseas."]
    },
    {
      id: "4-5", t: "Entrenamiento, validación y prueba", d: "Por qué se separan los datos.", min: 40, e: true, k: "entrenamiento validacion prueba separar datos fuga hiperparametros",
      preg: "Si un maestro pone en el examen exactamente las mismas preguntas de la tarea, ¿sabe si sus alumnos entendieron?",
      obj: ["Explicar para qué sirve cada conjunto de datos.", "Definir hiperparámetro.", "Detectar la fuga de datos."],
      txt: `Para saber si un modelo **generaliza**, hay que evaluarlo con datos que **no vio** durante el entrenamiento. Por eso los datos se dividen:

| Conjunto | Uso | Analogía | Porción típica |
|---|---|---|---|
| **Entrenamiento** | Ajustar los parámetros | Tareas y ejercicios | 60–80 % |
| **Validación** | Elegir entre modelos y ajustar hiperparámetros | Exámenes de práctica | 10–20 % |
| **Prueba** | Medición final honesta | Examen final, una sola vez | 10–20 % |

## Hiperparámetros
Los **parámetros** los aprende el modelo (los pesos). Los **hiperparámetros** los elige la persona antes de entrenar: el grado de la curva, la tasa de aprendizaje, el número de capas, la profundidad del árbol. Se prueban varios y se elige el que mejor funciona **en validación**.

## Fuga de datos: el gran tramposo
Hay **fuga de datos** cuando información del conjunto de prueba se cuela en el entrenamiento. El modelo parece excelente y después falla en la vida real. Ejemplos:
- Fotos casi idénticas del mismo paciente en entrenamiento y en prueba.
- Una variable que «delata» la respuesta (por ejemplo, la columna «fecha de pago» para predecir si alguien pagará).
- En datos con tiempo, mezclar al azar: entrenar con datos de diciembre y probar con noviembre. Lo correcto es **entrenar con el pasado y probar con el futuro**.

## Validación cruzada
Con pocos datos, se divide en, por ejemplo, 5 partes; se entrena 5 veces dejando cada vez una parte distinta para validar, y se promedian los resultados.`,
      clave: "Entrena con unos datos, ajusta con **validación** y mide al final con **prueba**, que el modelo nunca vio. Si la prueba se «contamina» (fuga de datos), el resultado es mentira.",
      ej: `**Dividir 12 meses de ventas para un pronóstico.**
1. Entrenamiento: enero a agosto (8 meses).
2. Validación: septiembre y octubre → elegir entre promedio de 7 días o de 14 días.
3. Prueba: noviembre y diciembre → medir el error final una sola vez.
4. **No** se mezclan los meses al azar: en la vida real siempre pronosticas el futuro con el pasado.`,
      real: "En competencias de aprendizaje automático (como las de la plataforma Kaggle), es común que equipos con resultados espectaculares en la tabla pública caigan al evaluarse con el conjunto de prueba oculto, por haber ajustado demasiado a los datos que veían.",
      aba: "Si Doña Mary prueba su pronóstico con las mismas semanas que usó para hacerlo, siempre le saldrá «perfecto». Debe probarlo con las semanas siguientes, que todavía no conocía.",
      mitos: ["«Si acierta en los datos de entrenamiento, es un buen modelo.» Hay que medir con datos nuevos.", "«Se puede usar el conjunto de prueba muchas veces para ajustar.» Entonces deja de ser una prueba honesta."],
      act: ["Tienes 100 fotos de 20 personas (5 por persona) para reconocer caras. ¿Cómo las divides para evitar fuga de datos?", "Separa por **persona**, no por foto: las fotos de 14 personas para entrenar, 3 para validar y 3 para probar. Si repartes fotos de la misma persona en varios conjuntos, el modelo «reconoce» caras que ya vio."],
      quiz: [
        { t: "om", p: "El conjunto de prueba sirve para…", o: ["Ajustar los pesos", "Medir al final con datos nunca vistos", "Elegir el nombre del modelo", "Etiquetar datos"], c: 1, e: "Es el examen final honesto." },
        { t: "om", p: "La tasa de aprendizaje es un…", o: ["Parámetro aprendido", "Hiperparámetro", "Dato de prueba", "Error"], c: 1, e: "La elige la persona antes de entrenar." },
        { t: "om", p: "La fuga de datos ocurre cuando…", o: ["Se borran datos", "Información de prueba se cuela en el entrenamiento", "Hay pocos datos", "El modelo es lento"], c: 1, e: "Infla los resultados de forma engañosa." },
        { t: "vf", p: "Con datos que dependen del tiempo, conviene entrenar con el pasado y probar con el futuro.", c: true, e: "Así se imita el uso real." },
        { t: "om", p: "Para elegir entre varios modelos se usa…", o: ["El conjunto de validación", "El conjunto de prueba", "Ningún dato", "Las etiquetas falsas"], c: 0, e: "La prueba se reserva para el final." }
      ],
      res: ["Los datos se dividen en entrenamiento, validación y prueba.", "Los hiperparámetros se eligen con validación.", "La prueba se usa una sola vez al final.", "La fuga de datos produce resultados engañosos.", "Con datos en el tiempo: entrenar con el pasado, probar con el futuro."]
    },
    {
      id: "4-6", t: "La función de pérdida", d: "Medir qué tanto se equivoca el modelo.", min: 40, e: true, k: "perdida error cuadratico entropia cruzada costo",
      preg: "Para mejorar en algo necesitas saber qué tan mal lo haces. ¿Cómo lo sabe un modelo?",
      obj: ["Definir la función de pérdida.", "Calcular el error cuadrático medio.", "Reconocer la entropía cruzada para clasificación."],
      txt: `La **función de pérdida** (o de costo) es un número que dice **qué tan equivocado** está el modelo con los datos de entrenamiento. Entrenar = **hacer ese número lo más pequeño posible**.

## Error cuadrático medio (para regresión)
1. Para cada ejemplo, error = predicción − valor real.
2. Se eleva al cuadrado (así los errores negativos no cancelan a los positivos y los errores grandes pesan más).
3. Se promedia.

> ECM = promedio de (predicción − real)²

## Entropía cruzada (para clasificación)
Cuando el modelo da probabilidades, se usa la **entropía cruzada**: castiga mucho que el modelo esté **muy seguro y equivocado**.
- Si la respuesta correcta es «spam» y el modelo dijo 90 % spam → pérdida pequeña (−ln 0,9 ≈ 0,11).
- Si dijo 10 % spam → pérdida grande (−ln 0,1 ≈ 2,3).

Los modelos de lenguaje se entrenan con entropía cruzada: en cada posición, ¿qué probabilidad le dio el modelo a la palabra que de verdad seguía?

## La pérdida como paisaje
Si dibujas la pérdida según el valor de un parámetro, sale una curva; con dos parámetros, un paisaje con montañas y valles. Entrenar es **buscar el valle más bajo**. Así se conecta con la pendiente (lección 3.7) y con el descenso del gradiente (lección 4.7).

## Elegir bien la pérdida
La pérdida define qué consideramos «error». Si a Doña Mary le cuesta más quedarse sin leche que tirar leche caducada, una pérdida que castigue más quedarse corto daría pedidos más útiles.`,
      clave: "La **pérdida** es el número que mide el error del modelo. Entrenar es **minimizarla**. Regresión: error cuadrático medio. Clasificación: entropía cruzada.",
      ej: `**Calcular el ECM de un pronóstico de 3 días.**
| Día | Predicción | Real | Error | Error² |
|---|---|---|---|---|
| 1 | 50 | 46 | 4 | 16 |
| 2 | 60 | 66 | −6 | 36 |
| 3 | 55 | 53 | 2 | 4 |
1. Suma de errores² = 56.
2. ECM = 56 / 3 ≈ 18,7.
3. Su raíz (≈ 4,3) se interpreta como un error típico de unas 4 piezas.`,
      real: "Los informes técnicos de modelos de lenguaje muestran curvas de pérdida que bajan a medida que se entrena con más texto. Esas curvas, bastante predecibles, inspiraron las «leyes de escala» (lección 9.8).",
      aba: "Si el pronóstico de pan de Doña Mary tiene un error típico de ±4 piezas, conviene tener 4 o 5 piezas extra de seguridad. La pérdida no solo mide el modelo: ayuda a decidir.",
      mitos: ["«Pérdida cero es lo ideal.» En entrenamiento suele indicar memorización (sobreajuste).", "«Todas las pérdidas son iguales.» Elegirla cambia lo que el modelo aprende."],
      act: ["Calcula el ECM de este pronóstico: predicciones 10, 12, 15; reales 11, 12, 18.", "Errores: −1, 0, −3 → cuadrados 1, 0, 9 → suma 10 → ECM ≈ 3,33. El error del tercer día pesa casi todo: los errores grandes se castigan más."],
      quiz: [
        { t: "om", p: "Entrenar un modelo es…", o: ["Hacer la pérdida lo más pequeña posible", "Aumentar la pérdida", "Borrar la pérdida", "Ignorar los errores"], c: 0, e: "Minimizar la pérdida." },
        { t: "om", p: "Si la predicción es 10 y el valor real 13, el error al cuadrado es…", o: ["3", "9", "−3", "169"], c: 1, e: "(10 − 13)² = 9." },
        { t: "om", p: "La entropía cruzada castiga mucho…", o: ["Estar muy seguro y equivocado", "Acertar", "Ser rápido", "Tener pocos datos"], c: 0, e: "Por eso se usa en clasificación." },
        { t: "vf", p: "Los modelos de lenguaje se entrenan con entropía cruzada sobre la siguiente palabra.", c: true, e: "Se mide qué probabilidad dieron a la palabra correcta." },
        { t: "om", p: "¿Por qué se elevan al cuadrado los errores?", o: ["Para que no se cancelen y los grandes pesen más", "Por costumbre", "Para que sea más lento", "Para que todo sea positivo y pequeño"], c: 0, e: "Errores positivos y negativos no se anulan." }
      ],
      res: ["La pérdida mide qué tan equivocado está el modelo.", "Entrenar es minimizarla.", "Regresión: error cuadrático medio.", "Clasificación: entropía cruzada.", "La pérdida elegida define qué consideramos error."]
    },
    {
      id: "4-7", t: "Descenso del gradiente", d: "Bajar la colina del error paso a paso; tasa de aprendizaje.", min: 45, e: true, lab: "L4", k: "descenso gradiente tasa aprendizaje lotes epocas minimo local",
      preg: "Si tuvieras que bajar a ciegas al punto más bajo de un valle, ¿qué estrategia usarías?",
      obj: ["Describir el algoritmo de descenso del gradiente.", "Explicar el efecto de la tasa de aprendizaje.", "Reconocer mínimos locales, lotes y épocas."],
      txt: `El **descenso del gradiente** es el algoritmo con el que aprenden casi todos los modelos modernos.

## El algoritmo
1. Empieza con parámetros al azar.
2. Calcula la pérdida con los datos.
3. Calcula la **pendiente** (gradiente) de la pérdida respecto a cada parámetro.
4. Mueve cada parámetro un poquito **en contra de la pendiente**:

> parámetro nuevo = parámetro − tasa × pendiente

5. Repite miles o millones de veces.

## La tasa de aprendizaje
Es el **tamaño del paso**.
| Tasa | Qué pasa |
|---|---|
| Muy pequeña | Avanza lentísimo |
| Adecuada | Baja de forma constante al valle |
| Muy grande | Se pasa del valle, rebota y puede alejarse cada vez más |

## Mínimos locales
El paisaje real puede tener varios valles. El descenso puede quedarse en un **mínimo local** (un valle que no es el más profundo). En las redes enormes esto resulta ser menos grave de lo que se temía: hay muchísimos valles «suficientemente buenos».

## Lotes y épocas
Con millones de ejemplos, calcular la pendiente con todos en cada paso es lento. Se usa un **lote** (por ejemplo, 32 ejemplos al azar) para estimarla: es el **descenso del gradiente estocástico**. Una **época** es pasar una vez por todos los datos.

## Mejoras
Optimizadores como **Adam** ajustan el paso de cada parámetro automáticamente y usan «inercia» para no atorarse. Son los más usados para entrenar redes neuronales.`,
      clave: "El **descenso del gradiente** baja la pérdida paso a paso: **parámetro − tasa × pendiente**. Con tasa pequeña es lento; con tasa grande rebota. Se trabaja por **lotes** y **épocas**.",
      ej: `**Dos pasos a mano.** Pérdida L(w) = (w − 3)², pendiente = 2(w − 3), tasa 0,25, empezando en w = 0.
1. Pendiente en 0: 2 × (0 − 3) = −6. Nuevo w = 0 − 0,25 × (−6) = 1,5.
2. Pendiente en 1,5: 2 × (1,5 − 3) = −3. Nuevo w = 1,5 − 0,25 × (−3) = 2,25.
3. La pérdida pasó de 9 a 2,25 y luego a 0,56. Se acerca al mínimo w = 3.
4. Con tasa 1,1 el primer paso iría a 6,6: ¡se pasa del valle y rebota!`,
      dentro: "En el laboratorio de abajo cambia la tasa y da pasos. Con la función de «dos valles», prueba empezar a la derecha y a la izquierda: a veces termina en el valle menos profundo (mínimo local).",
      real: "Entrenar un modelo de lenguaje grande implica cientos de miles de pasos de descenso del gradiente, cada uno sobre lotes de millones de tokens, repartidos en miles de chips que deben sincronizar sus gradientes.",
      aba: "Doña Mary ajusta su pedido de pan como un descenso del gradiente: si le sobró mucho, pide un poco menos; si le faltó, un poco más. Si cambia demasiado cada vez (tasa grande), un día le falta y al siguiente le sobra.",
      mitos: ["«El modelo encuentra la solución perfecta de un golpe.» Avanza en muchos pasos pequeños.", "«Una tasa más grande siempre aprende más rápido.» Puede hacer que nunca converja."],
      act: ["En el laboratorio L4, con la colina simple y empezando en −1,5: cuenta cuántos pasos necesitas con tasa 0,1, 0,5 y 1,9 para que la pendiente sea casi 0.", "Con 0,1 necesitas decenas de pasos; con 0,5, pocos; con 1,9 rebota de un lado al otro y tarda o no llega. La mejor tasa está en un punto intermedio."],
      quiz: [
        { t: "om", p: "En el descenso del gradiente, el parámetro se mueve…", o: ["En la dirección de la pendiente", "En contra de la pendiente", "Al azar", "No se mueve"], c: 1, e: "Para bajar la pérdida." },
        { t: "om", p: "Si la tasa de aprendizaje es demasiado grande…", o: ["Aprende más lento", "Puede rebotar y no converger", "Siempre llega mejor", "Se apaga"], c: 1, e: "Se pasa del valle." },
        { t: "om", p: "Una época es…", o: ["Un paso de gradiente", "Pasar una vez por todos los datos", "Un año de entrenamiento", "Un tipo de modelo"], c: 1, e: "Recorrer todo el conjunto de entrenamiento." },
        { t: "vf", p: "Un mínimo local es un valle que no necesariamente es el más profundo.", c: true, e: "El descenso puede quedarse ahí." },
        { t: "om", p: "Con L(w) = (w − 3)², tasa 0,25 y w = 0, el siguiente w es…", o: ["1,5", "3", "−1,5", "0,75"], c: 0, e: "Pendiente −6; 0 − 0,25 × (−6) = 1,5." }
      ],
      res: ["Algoritmo: parámetro nuevo = parámetro − tasa × pendiente.", "La tasa controla el tamaño del paso.", "Puede quedar en mínimos locales.", "Se usan lotes (estocástico) y épocas.", "Optimizadores como Adam mejoran el método básico."]
    },
    {
      id: "4-8", t: "Sobreajuste y subajuste", d: "Memorizar frente a entender; regularización.", min: 40, e: true, lab: "L5", k: "sobreajuste subajuste overfitting regularizacion dropout",
      preg: "¿Por qué un estudiante que memorizó todas las respuestas del examen pasado puede reprobar el nuevo?",
      obj: ["Distinguir sobreajuste y subajuste.", "Detectarlos comparando errores de entrenamiento y prueba.", "Conocer formas de combatir el sobreajuste."],
      txt: `## Dos maneras de fallar
| | Subajuste | Buen ajuste | Sobreajuste |
|---|---|---|---|
| Modelo | Demasiado simple | Adecuado | Demasiado flexible |
| Error en entrenamiento | Alto | Bajo | Muy bajo (casi 0) |
| Error en prueba | Alto | Bajo | **Alto** |
| Analogía | No estudió | Entendió | Memorizó |

El **sobreajuste** ocurre cuando el modelo aprende no solo el patrón sino también el **ruido** de los datos de entrenamiento: detalles casuales que no se repetirán.

## Cómo detectarlo
Compara el error en entrenamiento con el error en validación o prueba. Si el de entrenamiento baja y el de prueba **sube**, hay sobreajuste.

## Cómo combatirlo
- **Más datos**: el ruido se promedia.
- **Modelo más simple**: menos grados, menos profundidad.
- **Regularización**: penalizar parámetros muy grandes para preferir soluciones «suaves».
- **Dropout**: en redes neuronales, apagar neuronas al azar durante el entrenamiento para que no dependan de unas pocas.
- **Parar antes** (*early stopping*): detener el entrenamiento cuando el error de validación deja de mejorar.
- **Aumento de datos**: crear variantes (girar fotos, cambiar brillo).

## El caso de los modelos gigantes
Los modelos de lenguaje tienen miles de millones de parámetros y aun así generalizan, porque se entrenan con cantidades enormes de datos. Pero pueden **memorizar** fragmentos que aparecieron muchas veces, lo que trae problemas de privacidad y de derechos de autor.`,
      clave: "**Subajuste**: el modelo es demasiado simple. **Sobreajuste**: memoriza el ruido y falla con datos nuevos. Se detecta cuando el error de prueba es mucho mayor que el de entrenamiento.",
      ej: `**Diagnosticar tres modelos de ventas.**
| Modelo | Error entrenamiento | Error prueba | Diagnóstico |
|---|---|---|---|
| A: promedio general | 20 | 21 | Subajuste (ignora el día de la semana) |
| B: promedio por día de la semana | 6 | 7 | Buen ajuste |
| C: un valor por cada fecha exacta | 0 | 25 | Sobreajuste (memorizó fechas) |`,
      dentro: "En el laboratorio de abajo sube el grado de la curva de 1 a 9: el error de entrenamiento baja casi a cero, mientras el de prueba primero baja y después se dispara.",
      real: "Un ejemplo famoso, del artículo que presentó la técnica de explicación LIME (2016), es un clasificador de lobos y huskies que en realidad había aprendido a detectar nieve en el fondo de las fotos. Acertaba en sus datos, pero por la razón equivocada.",
      aba: "Si Doña Mary hace un pronóstico tan detallado que considera «el martes que llovió y hubo partido», le saldrá perfecto con el pasado y fallará con el futuro. Un modelo simple (día de semana + quincena) suele funcionar mejor.",
      mitos: ["«Cuanto más complejo el modelo, mejor.» Sin datos suficientes, sobreajusta.", "«Error cero en entrenamiento es un éxito.» Suele ser señal de memorización."],
      act: ["En el laboratorio L5 anota el error de entrenamiento y de prueba para los grados 1, 3, 5 y 9. ¿Cuál elegirías?", "Normalmente el grado 3 o 4 tiene el menor error de prueba. El grado 9 casi no tiene error de entrenamiento pero el peor de prueba: sobreajuste clásico."],
      quiz: [
        { t: "om", p: "El sobreajuste ocurre cuando el modelo…", o: ["Es demasiado simple", "Memoriza el ruido y falla con datos nuevos", "No tiene datos", "Es muy lento"], c: 1, e: "Aprende detalles casuales." },
        { t: "om", p: "Error de entrenamiento 1 y de prueba 30 indica…", o: ["Subajuste", "Sobreajuste", "Buen ajuste", "Fuga de datos segura"], c: 1, e: "Gran diferencia = memorizó." },
        { t: "om", p: "¿Qué técnica ayuda contra el sobreajuste?", o: ["Usar menos datos", "Regularización o dropout", "Subir la complejidad", "Probar con los datos de entrenamiento"], c: 1, e: "Penalizan la complejidad excesiva." },
        { t: "vf", p: "Un modelo con subajuste tiene error alto tanto en entrenamiento como en prueba.", c: true, e: "Es demasiado simple para el patrón." },
        { t: "om", p: "Parar el entrenamiento cuando el error de validación deja de mejorar se llama…", o: ["Early stopping (parar antes)", "Dropout", "Etiquetado", "Inferencia"], c: 0, e: "Evita seguir memorizando." }
      ],
      res: ["Subajuste: modelo demasiado simple.", "Sobreajuste: memoriza el ruido.", "Se detecta comparando error de entrenamiento y de prueba.", "Remedios: más datos, modelos simples, regularización, dropout, parar antes.", "Los modelos gigantes pueden memorizar fragmentos repetidos."]
    },
    {
      id: "4-9", t: "Métricas", d: "Exactitud, precisión, exhaustividad, matriz de confusión y falsos positivos.", min: 45, lab: "L6", k: "metricas exactitud precision exhaustividad recall f1 matriz confusion falso positivo",
      preg: "Una prueba médica acierta el 99 % de las veces. ¿Es buena? Depende… ¿de qué?",
      obj: ["Construir e interpretar una matriz de confusión.", "Calcular exactitud, precisión, exhaustividad y F1.", "Elegir la métrica según el costo de cada error."],
      txt: `## La matriz de confusión
Para un clasificador de dos clases (positivo = «es spam»):
| | Realmente positivo | Realmente negativo |
|---|---|---|
| **Predijo positivo** | Verdadero positivo (VP) | **Falso positivo** (FP) |
| **Predijo negativo** | **Falso negativo** (FN) | Verdadero negativo (VN) |

## Métricas
| Métrica | Fórmula | Pregunta que responde |
|---|---|---|
| **Exactitud** | (VP + VN) / total | ¿Qué porcentaje acertó en general? |
| **Precisión** | VP / (VP + FP) | De lo que marcó como positivo, ¿cuánto lo era? |
| **Exhaustividad** (recall, sensibilidad) | VP / (VP + FN) | De todos los positivos reales, ¿cuántos encontró? |
| **F1** | 2·P·E / (P + E) | Equilibrio entre precisión y exhaustividad |

## No todos los errores cuestan lo mismo
- **Detector de cáncer**: un falso negativo (no detectar un cáncer) es gravísimo → priorizar **exhaustividad**.
- **Filtro de spam**: un falso positivo (mandar a spam el correo de tu banco) molesta mucho → priorizar **precisión**.
- **Detector de fraude**: equilibrio, porque bloquear tarjetas sanas también cuesta.

## El umbral
Muchos clasificadores dan una puntuación y deciden con un **umbral**. Subir el umbral aumenta la precisión y baja la exhaustividad; bajarlo hace lo contrario. No hay un umbral «correcto»: depende del costo de cada error.

## La trampa de la exactitud
Si solo 1 de cada 100 correos es spam, un modelo que dice siempre «no es spam» tiene 99 % de exactitud… y no sirve de nada. Con clases desbalanceadas, mira precisión y exhaustividad (calculadora [C1](#/calc/C1)).`,
      clave: "La **matriz de confusión** separa los aciertos y los dos tipos de error. **Precisión**: lo marcado era correcto. **Exhaustividad**: se encontró todo. Elige según **qué error cuesta más**.",
      ej: `**Un detector de billetes falsos revisó 1 000 billetes** (20 eran falsos).
- Detectó 16 falsos (VP = 16), se le pasaron 4 (FN = 4), marcó 30 buenos como falsos (FP = 30), y 950 buenos los dejó pasar (VN = 950).
1. Exactitud = (16 + 950) / 1000 = 96,6 %.
2. Precisión = 16 / (16 + 30) ≈ 34,8 %: de cada 3 alarmas, solo 1 es real.
3. Exhaustividad = 16 / 20 = 80 %.
4. Conclusión: atrapa la mayoría de los falsos, pero da muchas falsas alarmas.`,
      dentro: "En el laboratorio mueve el umbral del filtro de spam y observa cómo cambian los cuatro números de la matriz y las métricas.",
      real: "En las pruebas médicas de detección (como el tamizaje de cáncer de mama), se reportan sensibilidad (exhaustividad) y especificidad, y se acepta un número de falsos positivos que luego se descartan con estudios adicionales, porque no detectar un caso real es peor.",
      aba: "Si Doña Mary usa una alerta de «cliente que probablemente no pagará», un falso positivo es negarle fiado a un buen vecino. Ella prefiere alta precisión: que la alerta salte solo cuando es muy probable.",
      mitos: ["«99 % de exactitud siempre es excelente.» Con clases raras puede no valer nada.", "«Hay un umbral perfecto.» Depende del costo de cada tipo de error."],
      act: ["En la calculadora C1 introduce VP = 8, FP = 2, FN = 12, VN = 978. Calcula e interpreta.", "Exactitud 98,6 % (parece excelente), precisión 80 %, pero exhaustividad solo 40 %: se le escapan 6 de cada 10 positivos. Si fueran fraudes, sería un mal detector."],
      quiz: [
        { t: "om", p: "Un correo bueno que el filtro mandó a spam es un…", o: ["Verdadero positivo", "Falso positivo", "Falso negativo", "Verdadero negativo"], c: 1, e: "Predijo positivo (spam) y no lo era." },
        { t: "om", p: "La exhaustividad responde…", o: ["De lo que marcó, ¿cuánto era correcto?", "De todos los positivos reales, ¿cuántos encontró?", "¿Qué tan rápido es?", "¿Cuánto cuesta?"], c: 1, e: "VP / (VP + FN)." },
        { t: "om", p: "Con VP = 30 y FP = 10, la precisión es…", o: ["75 %", "33 %", "25 %", "100 %"], c: 0, e: "30 / 40 = 0,75." },
        { t: "om", p: "En un detector de enfermedades graves conviene priorizar…", o: ["La precisión", "La exhaustividad", "La velocidad", "El color"], c: 1, e: "No detectar un caso real es lo más grave." },
        { t: "vf", p: "Subir el umbral de un clasificador suele aumentar la precisión y bajar la exhaustividad.", c: true, e: "Es más exigente para marcar positivos." }
      ],
      res: ["La matriz de confusión tiene VP, FP, FN y VN.", "Precisión = VP/(VP+FP); exhaustividad = VP/(VP+FN).", "F1 equilibra ambas.", "Elige la métrica según el costo de cada error.", "La exactitud engaña con clases desbalanceadas."]
    }
  ]
});
