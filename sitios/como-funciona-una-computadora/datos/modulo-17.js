// M17. Más allá de la PC: otras computadoras y el futuro
registrarModulo({
  id: "m17", n: 17, nivel: 5, titulo: "Más allá de la PC: otras computadoras y el futuro", quizMin: 25, quizN: 15,
  objetivo: "Aplicar lo aprendido a laptops, celulares, servidores y la nube, y entender de forma sencilla la inteligencia artificial, el internet de las cosas y el futuro de la computación.",
  clave: "laptop bateria celular tablet soc servidor centro de datos nube virtualizacion inteligencia artificial red neuronal internet de las cosas iot computacion cuantica basura electronica",
  actividades: ["Comparar tu celular y tu computadora pieza por pieza: procesador, RAM, almacenamiento, pantalla, batería y sistema.", "Abrir una app de sensores (o la brújula y el nivel) y descubrir cuántos sensores tiene tu celular.", "Investigar cuántos años de actualizaciones recibirá tu celular y qué harás con él cuando termine su vida útil."],
  ejemplos: ["Un celular actual es millones de veces más potente que la computadora de guía del Apolo 11, que tenía unos 4 KB de memoria de trabajo.", "Un centro de datos grande puede tener cientos de miles de servidores y consumir tanta electricidad como una ciudad pequeña."],
  sims: ["S7"], calcs: ["C4"], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué tienen en común una laptop, un celular y un servidor?", o: ["Todos siguen la idea de entrada, proceso, almacenamiento y salida", "Todos usan Windows", "Todos tienen teclado físico", "Ninguno tiene procesador"], c: 0, e: "Cambian el tamaño y el uso, no la idea.", lec: "17-1" },
    { t: "vf", p: "Las baterías de litio prefieren cargas parciales a descargarse por completo.", c: true, e: "Las descargas completas y el calor las desgastan más.", lec: "17-1" },
    { t: "om", p: "¿Qué es la «nube» en realidad?", o: ["Servidores de otra empresa a los que accedes por internet", "Un satélite", "El aire", "Un tipo de RAM"], c: 0, e: "Computadoras en centros de datos.", lec: "17-4" }
  ],
  lecciones: [
    {
      id: "17-1", t: "Laptops por dentro", d: "Todo comprimido: batería, calor y piezas soldadas.", min: 35,
      preg: "Una laptop tiene las mismas piezas que una PC de escritorio, pero en un espacio diminuto. ¿Qué sacrifica para lograrlo?",
      obj: ["Describir las piezas de una laptop y sus diferencias con una PC.", "Cuidar la batería de litio.", "Saber qué se puede mejorar en una laptop."],
      txt: `Una **laptop** tiene [[CPU|procesador]], [[memoria RAM|RAM]], almacenamiento, tarjeta madre, gráficos, pantalla, teclado y fuente… todo comprimido en unos pocos centímetros de grosor y funcionando con **batería**.

## Las diferencias con una PC de escritorio
| Pieza | En la laptop |
|---|---|
| Procesador | Versiones de **bajo consumo** (15–45 W), casi siempre soldado |
| Gráficos | Integrados o una GPU móvil soldada |
| RAM | Módulos SO-DIMM o, cada vez más, **soldada** |
| Almacenamiento | SSD M.2 (a menudo se puede cambiar) |
| Fuente | El **cargador** externo, más la batería |
| Enfriamiento | Tubos de calor y ventiladores delgados |
| Pantalla, teclado y panel táctil | Integrados |

## El reto del calor
En una laptop delgada hay poco espacio para el disipador. Por eso los procesadores de laptop consumen menos y, en tareas largas y pesadas, **rinden menos** que sus equivalentes de escritorio: frenan para no calentarse. Mantén las rejillas despejadas y límpialas (lección 16.2).

## La batería de litio
Las laptops, los celulares y las tablets usan baterías de **iones de litio**. Para cuidarlas:
- Prefieren **cargas parciales**: entre el 20 y el 80 % es ideal. No hace falta descargarlas por completo (eso era para baterías antiguas).
- El **calor** las desgasta: no las dejes al sol ni cargues sobre la cama.
- Muchas laptops tienen una opción para **limitar la carga** al 80 % si casi siempre están conectadas.
- Con los años pierden capacidad: después de 2 a 4 años, una batería puede durar mucho menos. Se puede reemplazar.

!> Si la batería se **hincha** (la carcasa se levanta o el panel táctil se deforma), deja de usar y de cargar el equipo y llévalo a servicio. Nunca la perfores.

## ¿Qué se puede mejorar?
Depende del modelo; revisa su manual o la página del fabricante:
- **SSD:** casi siempre se puede cambiar o agregar.
- **RAM:** solo si tiene ranuras SO-DIMM (no si es soldada).
- **Batería:** reemplazable por un técnico.
- **Procesador y gráficos:** casi nunca.

## Al comprar una laptop
Elige la RAM y el almacenamiento pensando en el futuro (pueden no ampliarse), revisa el peso, la duración de batería, la calidad de la pantalla y el número de puertos.

?> Una laptop es una PC completa: todo lo que aprendiste del procesador, la RAM, el almacenamiento y el sistema operativo aplica igual.`,
      fig: "soc", figTxt: "En los equipos portátiles, muchas funciones se integran en un solo chip.",
      vida: "Si dejas tu laptop siempre conectada en el escritorio, activar la opción de limitar la carga al 80 % (si tu equipo la tiene) puede alargar años la vida de la batería.",
      ej: { enun: "Vas a comprar una laptop para 5 años de estudio y la RAM viene soldada. ¿Qué eliges: 8 GB o 16 GB?", pasos: ["La RAM soldada no se podrá ampliar después.", "8 GB ya es el mínimo hoy para estudio con navegador y videollamadas.", "En 5 años, los programas pedirán más memoria."], res: "16 GB: es la única oportunidad de tener suficiente RAM." },
      act: "Revisa la salud de la batería de tu laptop o celular (en el celular suele estar en Configuración → Batería; en Windows se puede generar un informe de batería). Anota su capacidad actual frente a la original.",
      err: ["Descargar la batería por completo «para calibrarla» cada vez.", "Usar la laptop sobre la cama o almohadas.", "Comprar una laptop con poca RAM soldada."],
      quiz: [
        { t: "om", p: "¿Qué cuida mejor una batería de litio?", o: ["Cargas parciales y evitar el calor", "Descargarla siempre al 0 %", "Dejarla al sol", "Cargarla sobre la cama"], c: 0, e: "Entre el 20 y el 80 % es ideal." },
        { t: "om", p: "¿Por qué una laptop delgada rinde menos en tareas largas?", o: ["Tiene poco espacio para enfriar y su procesador frena", "Porque tiene menos píxeles", "Porque no tiene sistema operativo", "Porque usa wifi"], c: 0, e: "Limitaciones de calor." },
        { t: "om", p: "¿Qué pieza de una laptop casi siempre se puede cambiar?", o: ["El SSD", "El procesador", "La tarjeta gráfica", "El chipset"], c: 0, e: "La RAM solo si no es soldada." },
        { t: "vf", p: "Una batería hinchada se puede seguir usando sin problema.", c: false, e: "Es peligrosa: deja de usarla y llévala a servicio." },
        { t: "om", p: "En una laptop, ¿qué hace las veces de fuente de poder?", o: ["El cargador externo y la batería", "El monitor", "El teclado", "La pila CMOS"], c: 0, e: "Convierte la corriente de la pared." }
      ],
      res: ["Una laptop tiene las mismas piezas que una PC, comprimidas y de bajo consumo.", "El calor limita su rendimiento en tareas largas.", "La batería de litio prefiere cargas parciales y poco calor.", "El SSD suele cambiarse; la RAM, solo si no es soldada.", "Elige RAM y almacenamiento pensando en el futuro."]
    },
    {
      id: "17-2", t: "Celulares y tablets", d: "Una computadora en tu bolsillo: el SoC, la batería y los sensores.", min: 35,
      preg: "Tu celular hace fotos, navega, juega y te ubica en un mapa. ¿Dónde están su procesador, su RAM y su tarjeta gráfica?",
      obj: ["Explicar qué es un SoC.", "Describir los sensores de un celular.", "Cuidar y alargar la vida de un celular."],
      txt: `Un celular es una computadora completa: tiene procesador, gráficos, memoria, almacenamiento, sistema operativo, entrada (pantalla táctil, micrófono, cámaras, sensores) y salida (pantalla, bocina, vibración).

## El SoC: todo en un chip
En lugar de piezas separadas, el celular usa un **[[SoC]]** (sistema en un chip): en un solo chip del tamaño de una uña están:
- El **procesador** (CPU), con núcleos de rendimiento y de eficiencia (lección 4.6), casi siempre de arquitectura **ARM**.
- La **GPU**, para gráficos y juegos.
- Una **unidad de IA** (NPU), para reconocer rostros, mejorar fotos o traducir.
- El procesador de **imagen** de las cámaras.
- El **módem** celular, y a veces wifi y bluetooth.
- Controladores de memoria y de seguridad.

La **RAM** (LPDDR) suele ir apilada encima o junto al SoC, y el almacenamiento es **memoria flash** interna (lo que el celular llama «almacenamiento»; lección 5.8).

## Los sensores
| Sensor | Para qué |
|---|---|
| Acelerómetro | Detecta movimiento e inclinación (girar la pantalla, contar pasos) |
| Giroscopio | Detecta rotación (juegos, estabilizar video) |
| Magnetómetro | Brújula |
| GPS | Ubicación por satélites |
| Proximidad | Apaga la pantalla al acercarla a la oreja |
| Luz ambiental | Ajusta el brillo |
| Huella y reconocimiento facial | Desbloqueo seguro |
| Barómetro | Altitud (pisos) |

## La computadora del Apolo 11
La computadora de guía que llevó a los astronautas a la Luna en 1969 —con software dirigido por [Margaret Hamilton](#/personajes/hamilton)— tenía unos 4 KB de memoria de trabajo y funcionaba a unos 2 MHz. Tu celular tiene **millones de veces** más memoria y potencia.

## Cuidar el celular
- **Actualizaciones:** instálalas y elige equipos con varios años de soporte (lección 11.9).
- **Batería:** cargas parciales, nada de calor extremo; activa la carga optimizada si existe.
- **Almacenamiento:** deja espacio libre; pasa fotos y videos a la computadora o a la nube.
- **Apps:** solo de la tienda oficial y revisa los permisos (lección 14.9).
- **Respaldos** automáticos activados.
- **Bloqueo** con PIN, huella o rostro, y la función de **localizar y borrar** a distancia activada.

?> Cerrar todas las apps a cada rato no ahorra batería: volver a abrirlas desde cero gasta más. Cierra solo las que fallan.`,
      fig: "soc", figTxt: "El SoC reúne CPU, GPU, IA, módem e imagen en un solo chip.",
      vida: "Cuando el celular gira la pantalla al ponerlo de lado, cuenta tus pasos o se oscurece al acercarlo a la oreja, está usando sus sensores: acelerómetro, giroscopio y sensor de proximidad.",
      ej: { enun: "Tu celular se queda sin espacio cada semana. ¿Qué haces?", pasos: ["Revisa en Configuración → Almacenamiento qué ocupa más.", "Activa el respaldo de fotos en la nube y libera las que ya están respaldadas.", "Borra videos y archivos de mensajería que no necesitas.", "Desinstala apps que no usas."], res: "Espacio libre y fotos a salvo en otro lugar." },
      act: "Revisa en tu celular: modelo y SoC, RAM y almacenamiento, versión del sistema, si tiene actualizaciones pendientes y qué apps tienen permiso de ubicación.",
      err: ["Pensar que un celular no es una computadora.", "Instalar apps fuera de la tienda oficial.", "No activar el bloqueo ni la localización a distancia."],
      quiz: [
        { t: "om", p: "¿Qué es un SoC?", o: ["Un chip con CPU, GPU, IA, módem y más", "Un tipo de pantalla", "Un cargador", "Una funda"], c: 0, e: "Sistema en un chip." },
        { t: "om", p: "¿Qué sensor detecta la inclinación para girar la pantalla?", o: ["El acelerómetro", "El GPS", "El micrófono", "El sensor de huella"], c: 0, e: "También cuenta pasos." },
        { t: "om", p: "¿Qué arquitectura usan casi todos los celulares?", o: ["ARM", "x86", "Válvulas", "Ninguna"], c: 0, e: "Por su eficiencia." },
        { t: "vf", p: "Cerrar todas las apps constantemente ahorra mucha batería.", c: false, e: "Reabrirlas gasta más." },
        { t: "om", p: "¿Qué función ayuda si pierdes el celular?", o: ["Localizar y borrar a distancia", "El modo avión", "El brillo automático", "El tono de llamada"], c: 0, e: "Actívala antes de necesitarla." }
      ],
      res: ["Un celular es una computadora completa.", "Su SoC reúne CPU, GPU, IA, imagen y módem.", "Tiene muchos sensores: acelerómetro, giroscopio, GPS, proximidad y más.", "Es millones de veces más potente que la computadora del Apolo 11.", "Actualízalo, cuida la batería, respáldalo y protégelo."]
    },
    {
      id: "17-3", t: "Servidores y centros de datos", d: "Las computadoras detrás de internet.", min: 30,
      preg: "Cuando ves un video, buscas algo o mandas un mensaje, otra computadora trabaja para ti. ¿Cómo es y dónde está?",
      obj: ["Explicar qué es un servidor y en qué se diferencia de una PC.", "Describir un centro de datos.", "Reconocer el costo energético y ambiental de los centros de datos."],
      txt: `Un **[[servidor]]** es una computadora que **ofrece servicios** a otras por la red: páginas web, correo, videos, archivos en la nube, partidas en línea, bases de datos.

## ¿En qué se diferencia de una PC?
Tiene las mismas piezas, pero pensadas para **funcionar las 24 horas, todos los días, durante años**:
| Característica | Servidor |
|---|---|
| Procesadores | Muchos núcleos (decenas o cientos), a veces dos o más procesadores |
| RAM | Cientos de GB o más, con corrección de errores (ECC) |
| Almacenamiento | Muchos discos, con copias espejo (RAID) para que la falla de uno no pierda datos |
| Fuentes | Dos fuentes redundantes: si una falla, la otra sigue |
| Formato | Delgados, en **armarios** (racks) apilados |
| Pantalla | Normalmente ninguna: se administran por la red |
| Sistema | Muy a menudo **[[Linux]]** |

## Los centros de datos
Los servidores viven en **centros de datos**: edificios con miles de armarios en filas. Necesitan:
- **Energía** constante, con baterías y generadores para los apagones.
- **Enfriamiento** enorme: aire acondicionado, pasillos fríos y calientes, a veces enfriamiento con agua.
- **Conexiones** de fibra óptica de altísima capacidad.
- **Seguridad física**: acceso controlado, cámaras, protección contra incendios.

Las grandes empresas tienen centros de datos en muchos países, para estar cerca de las personas (menos [[latencia]]) y para que, si uno falla, otro tome su lugar.

## La redundancia
En un centro de datos, **todo falla a diario**: con cientos de miles de discos, siempre hay alguno descomponiéndose. Por eso todo está duplicado o triplicado y los datos se guardan en varios lugares. Los servicios siguen funcionando aunque fallen piezas.

## El costo ambiental
Los centros de datos consumen una parte importante de la electricidad mundial, y el entrenamiento de inteligencia artificial ha aumentado mucho ese consumo. Las empresas buscan:
- Energías **renovables**.
- Ubicarlos en climas fríos para enfriar con aire exterior.
- Aprovechar el calor sobrante para calentar edificios.

## Tú también puedes tener un «servidor»
Una computadora vieja o una pequeña placa como Raspberry Pi pueden funcionar como servidor de archivos, de respaldos o de música en tu casa.

?> Cuando una aplicación «se cae» a nivel mundial, suele ser por un error de configuración o software en sus servidores, no porque se rompa una sola computadora.`,
      fig: "nube", figTxt: "Detrás de cada servicio en línea hay servidores en centros de datos.",
      vida: "Cada búsqueda, mensaje o video que usas activa servidores en algún centro de datos. Por eso, cuando un servicio grande falla, millones de personas se quedan sin él al mismo tiempo.",
      ej: { enun: "Un servicio de video quiere que sus usuarios de México y de España vean los videos sin esperas. ¿Qué hace?", pasos: ["Coloca servidores en centros de datos cercanos a cada región.", "Guarda copias de los videos más vistos en esos servidores.", "Cada persona recibe el video desde el servidor más cercano: menor latencia y menos tráfico internacional."], res: "Servidores distribuidos cerca de las personas (una red de distribución de contenido)." },
      act: "Busca imágenes de un centro de datos real y de un armario de servidores. Identifica servidores, cables de red y sistemas de enfriamiento.",
      err: ["Pensar que la nube no consume energía.", "Creer que un servidor es una supercomputadora misteriosa: es una computadora pensada para no parar.", "Suponer que un servicio grande depende de una sola máquina."],
      quiz: [
        { t: "om", p: "¿Qué es un servidor?", o: ["Una computadora que ofrece servicios a otras por la red", "Un mesero", "Un monitor grande", "Un tipo de cable"], c: 0, e: "Páginas, correo, video, archivos." },
        { t: "om", p: "¿Por qué los servidores tienen fuentes y discos duplicados?", o: ["Para seguir funcionando si una pieza falla", "Para verse mejor", "Para gastar más", "No los tienen"], c: 0, e: "Redundancia." },
        { t: "om", p: "¿Qué sistema operativo usan muchísimos servidores?", o: ["Linux", "MS-DOS", "Ninguno", "iOS"], c: 0, e: "Por su estabilidad y libertad." },
        { t: "vf", p: "Los centros de datos consumen una parte importante de la electricidad mundial.", c: true, e: "Por eso buscan energías renovables." },
        { t: "om", p: "¿Por qué hay centros de datos en muchos países?", o: ["Para estar cerca de las personas y tener respaldo", "Por decoración", "Por obligación de los routers", "No los hay"], c: 0, e: "Menos latencia y más resistencia." }
      ],
      res: ["Un servidor ofrece servicios a otras computadoras por la red.", "Está pensado para funcionar sin parar, con piezas duplicadas.", "Los centros de datos reúnen miles de servidores con energía, enfriamiento y red.", "Todo está duplicado porque las fallas son constantes.", "Consumen mucha energía: se buscan renovables y eficiencia."]
    },
    {
      id: "17-4", t: "La nube por dentro", d: "Virtualización y pago por uso.", min: 30,
      preg: "Una pequeña empresa puede tener su tienda en línea «en la nube» sin comprar ningún servidor. ¿Cómo es posible?",
      obj: ["Explicar cómo funciona la nube por dentro.", "Distinguir los tipos de servicios en la nube.", "Evaluar ventajas y riesgos de usarla."],
      txt: `La **[[nube]]** son servidores de grandes proveedores que alquilan su capacidad por internet. Ya la viste como almacenamiento (lección 6.8). Ahora veamos cómo funciona por dentro.

## La virtualización
Un servidor físico muy potente puede ejecutar **muchas [[máquina virtual|máquinas virtuales]]** a la vez (lección 12.9), cada una de un cliente distinto, aisladas entre sí. Un hipervisor reparte el procesador, la RAM y el disco. También se usan **contenedores**, más ligeros.

Así, una empresa no compra un servidor entero: alquila «una porción» del tamaño que necesita, y puede **crecer o reducir** en minutos.

## Pago por uso
Como la electricidad: pagas por lo que usas (horas de procesador, GB guardados, datos transferidos). Si tu tienda en línea recibe muchas visitas en una temporada, la nube agrega servidores automáticamente; cuando bajan, los quita.

## Tipos de servicios
| Tipo | Qué alquilas | Ejemplo |
|---|---|---|
| **Infraestructura (IaaS)** | Máquinas virtuales, discos y redes; tú instalas todo | Un servidor virtual con Linux |
| **Plataforma (PaaS)** | Un entorno listo para subir tu programa | Publicar una aplicación web sin administrar servidores |
| **Software (SaaS)** | Una aplicación lista para usar | Correo web, documentos en línea, videollamadas |

La mayoría de las personas usamos **SaaS** todos los días sin saberlo.

## Ventajas
- No hay que comprar ni mantener hardware.
- Se crece rápido según la demanda.
- Alta disponibilidad: copias en varios centros de datos.
- Acceso desde cualquier lugar.

## Riesgos y límites
- **Dependencia** de internet y del proveedor.
- **Privacidad:** los datos están en servidores ajenos, a veces en otro país con otras leyes.
- **Costos** que crecen si no se controlan.
- **Errores de configuración**: muchas filtraciones de datos ocurren por dejar abierto un almacenamiento en la nube por descuido.
- **Seguridad de la cuenta**: protege el acceso con verificación en dos pasos.

## Computación en el borde
Para tareas que necesitan responder al instante (autos, fábricas, videojuegos), se procesa parte de la información **cerca** de donde se genera, en lugar de enviarla a un centro de datos lejano.

?> «La nube» no es mágica ni etérea: son computadoras reales, conectadas por cables reales, que consumen energía real.`,
      fig: "nube", figTxt: "Muchas máquinas virtuales de distintos clientes comparten los mismos servidores.",
      vida: "Cuando una plataforma de streaming estrena una serie muy esperada, la nube le permite agregar miles de servidores esa noche y quitarlos después: pagan solo por el pico.",
      ej: { enun: "Una tienda en línea recibe 10 veces más visitas en diciembre. ¿Qué ventaja le da la nube?", pasos: ["En el resto del año usa pocos servidores virtuales y paga poco.", "En diciembre, la nube agrega servidores automáticamente al subir las visitas.", "En enero los quita y el costo vuelve a bajar."], res: "Paga solo por la capacidad que necesita en cada momento." },
      act: "Haz una lista de 10 servicios en la nube que usas (correo, fotos, documentos, música, juegos) y clasifícalos como almacenamiento o software como servicio.",
      err: ["Pensar que la nube es gratis e ilimitada.", "Dejar datos en la nube sin protección de la cuenta.", "Creer que la nube nunca falla."],
      quiz: [
        { t: "om", p: "¿Qué tecnología permite que muchos clientes compartan un servidor físico?", o: ["La virtualización", "El bluetooth", "La pasta térmica", "El HDMI"], c: 0, e: "Máquinas virtuales y contenedores." },
        { t: "om", p: "¿Qué tipo de servicio es el correo web?", o: ["Software como servicio (SaaS)", "Infraestructura", "Hardware", "Firmware"], c: 0, e: "Una aplicación lista para usar." },
        { t: "om", p: "¿Qué significa «pago por uso»?", o: ["Pagas según lo que consumes", "Pagas una sola vez para siempre", "Es gratis", "Pagas por cada clic del mouse"], c: 0, e: "Como la electricidad." },
        { t: "vf", p: "Muchas filtraciones ocurren por errores de configuración en la nube.", c: true, e: "Por ejemplo, dejar un almacenamiento abierto." },
        { t: "om", p: "¿Qué es la computación en el borde?", o: ["Procesar datos cerca de donde se generan", "Usar el borde de la pantalla", "Apagar servidores", "Un tipo de batería"], c: 0, e: "Para responder al instante." }
      ],
      res: ["La nube alquila capacidad de servidores por internet.", "La virtualización reparte un servidor entre muchos clientes.", "Se paga por uso y se crece según la demanda.", "Hay infraestructura, plataforma y software como servicio.", "Tiene riesgos de dependencia, privacidad, costos y configuración."]
    },
    {
      id: "17-5", t: "Inteligencia artificial", d: "Cómo «aprende» una computadora con ejemplos y para qué sirven las GPU.", min: 40,
      preg: "Si una computadora solo sigue instrucciones, ¿cómo puede «aprender» a reconocer un gato en una foto?",
      obj: ["Explicar la idea de aprender a partir de ejemplos.", "Describir una red neuronal de forma sencilla.", "Usar la inteligencia artificial con criterio."],
      txt: `La **[[inteligencia artificial]]** (IA) busca que las computadoras hagan tareas que asociamos con la inteligencia humana: reconocer imágenes y voz, traducir, recomendar, conversar, generar textos o imágenes.

## Programar reglas frente a aprender de ejemplos
Escribir reglas para reconocer un gato («si tiene orejas puntiagudas y bigotes…») es casi imposible: hay demasiadas excepciones. El **aprendizaje automático** sigue otro camino: en lugar de escribir las reglas, se le dan a la computadora **muchísimos ejemplos** (miles de fotos etiquetadas como «gato» o «no gato») y un programa **ajusta sus números internos** hasta acertar la mayoría de las veces.

## Las redes neuronales
La técnica más usada hoy es la **[[red neuronal]]**, inspirada muy libremente en el cerebro:
1. La **entrada** recibe los datos: por ejemplo, los valores de los píxeles de una foto.
2. Varias **capas** de «neuronas» matemáticas combinan esos números multiplicándolos por **pesos** y sumándolos.
3. La **salida** da una respuesta: «gato, 92 %».

## Cómo aprende
1. Se le muestra un ejemplo y responde (al principio, casi al azar).
2. Se compara su respuesta con la correcta: se mide el **error**.
3. Se ajustan un poquito los pesos para reducir ese error.
4. Se repite **millones de veces** con millones de ejemplos.

Al final, los pesos guardan patrones útiles: bordes, formas, orejas, texturas. A esto se le llama **entrenar** el modelo. Después, usarlo para responder es mucho más rápido.

## Por qué hacen falta GPU
Entrenar consiste en multiplicar tablas de números enormes una y otra vez: un trabajo **paralelo**, ideal para las **GPU** (lección 8.5). Los modelos más grandes se entrenan durante semanas en miles de GPU en centros de datos. Muchos celulares y laptops tienen además una **NPU** para usar modelos pequeños sin internet.

## IA en tu vida diaria
Recomendaciones de videos, filtro de correo no deseado, desbloqueo facial, mejora de fotos de noche, traductores, subtítulos automáticos, asistentes de voz y asistentes que conversan y generan textos o imágenes.

## Usarla con criterio
- La IA **se puede equivocar** con mucha seguridad: verifica la información importante en fuentes confiables.
- Aprende de los datos: si los datos tienen **sesgos**, el modelo también.
- Cuida tu **privacidad**: no compartas datos personales o confidenciales con herramientas que no conoces.
- En la escuela, sigue las reglas sobre su uso y cita cuándo la usaste.

?> La IA no «piensa» como una persona: encuentra patrones estadísticos en enormes cantidades de datos. Es una herramienta poderosa, no un oráculo.`,
      fig: "neuronas", figTxt: "Una red neuronal sencilla: entrada, capas con pesos y respuesta.",
      vida: "El filtro que manda los correos de estafa a la carpeta de no deseados aprendió de millones de ejemplos marcados por personas: cada vez que marcas un correo como «spam», ayudas a entrenarlo.",
      ej: { enun: "Un modelo que reconoce frutas solo vio fotos de manzanas rojas. Le muestras una manzana verde y dice «pera». ¿Qué pasó?", pasos: ["El modelo aprende de los ejemplos que recibió.", "Nunca vio manzanas verdes: no aprendió ese patrón.", "Asoció «verde» con peras, que sí vio de ese color.", "Solución: entrenar con ejemplos más variados."], res: "Es un problema de datos de entrenamiento incompletos (un sesgo)." },
      act: "Identifica en tu celular o computadora cinco funciones que usan inteligencia artificial. Para una de ellas, piensa con qué ejemplos pudo haber aprendido.",
      err: ["Creer todo lo que responde una IA sin verificar.", "Pensar que la IA entiende como una persona.", "Compartir datos personales con herramientas desconocidas."],
      quiz: [
        { t: "om", p: "¿Cómo aprende un modelo de aprendizaje automático?", o: ["Ajustando sus pesos con muchos ejemplos", "Leyendo un manual", "Copiando el disco duro", "Preguntando al usuario cada vez"], c: 0, e: "Mide el error y lo reduce poco a poco." },
        { t: "om", p: "¿Por qué se usan GPU para entrenar IA?", o: ["Porque hacen muchas multiplicaciones en paralelo", "Porque tienen pantalla", "Porque son baratas", "Porque no se calientan"], c: 0, e: "El entrenamiento es trabajo paralelo." },
        { t: "om", p: "¿Qué es un sesgo en un modelo de IA?", o: ["Un error aprendido de datos incompletos o desequilibrados", "Un tipo de cable", "Un virus", "Una pantalla"], c: 0, e: "Los datos importan mucho." },
        { t: "vf", p: "Una IA puede equivocarse con mucha seguridad.", c: true, e: "Verifica lo importante." },
        { t: "om", p: "¿Qué es una NPU?", o: ["Un chip especializado en IA en celulares y laptops", "Un tipo de RAM", "Una fuente", "Un puerto"], c: 0, e: "Permite usar modelos pequeños sin internet." }
      ],
      res: ["La IA hace tareas como reconocer, traducir y generar contenido.", "El aprendizaje automático aprende de muchos ejemplos en lugar de reglas escritas.", "Una red neuronal ajusta sus pesos para reducir el error.", "Entrenar requiere muchas GPU; usar modelos pequeños, una NPU.", "Úsala con criterio: verifica, cuida tu privacidad y considera los sesgos."]
    },
    {
      id: "17-6", t: "Internet de las cosas", d: "Computadoras embebidas en casa y en la ciudad.", min: 30,
      preg: "Focos que se encienden desde el celular, relojes que miden el pulso y semáforos conectados. ¿Qué tienen en común?",
      obj: ["Explicar qué es el internet de las cosas.", "Reconocer sus usos en casa y en la ciudad.", "Usar aparatos conectados con seguridad."],
      txt: `El **[[internet de las cosas]]** (IoT) son objetos cotidianos con una pequeña computadora [[embebida]], sensores y conexión a la red, que pueden enviar datos o recibir órdenes.

## Cómo funciona un aparato conectado
1. **Sensores** miden algo: temperatura, movimiento, luz, consumo eléctrico, pulso.
2. Un **[[microcontrolador]]** procesa los datos.
3. Una **conexión** (wifi, bluetooth u otras redes de bajo consumo) los envía a una app o a la nube.
4. **Actuadores** hacen algo: encender un foco, abrir una cerradura, regar el jardín.

Es la misma idea de entrada, proceso, salida y almacenamiento del primer módulo, en miniatura.

## En casa
- Focos, enchufes y termostatos inteligentes.
- Cámaras y timbres con video.
- Asistentes de voz y bocinas inteligentes.
- Aspiradoras robot.
- Electrodomésticos que avisan cuando terminan.

## En el cuerpo
Relojes y pulseras que miden pasos, pulso, sueño y, en algunos casos, oxígeno en sangre.

## En la ciudad y la industria
- Semáforos que se ajustan al tráfico.
- Contenedores de basura que avisan cuando están llenos.
- Sensores de calidad del aire y de agua.
- Agricultura que riega según la humedad del suelo.
- Fábricas con máquinas que avisan antes de fallar (mantenimiento predictivo).

## Riesgos
Los aparatos conectados son **computadoras**, y algunos tienen poca seguridad:
- Contraseñas de fábrica que nadie cambia.
- Pocas o ninguna actualización.
- Cámaras y micrófonos que podrían espiarse.
- Se han usado millones de aparatos IoT mal protegidos para lanzar ataques masivos.

## Usarlos con seguridad
1. Compra marcas que publiquen **actualizaciones** y cuánto tiempo darán soporte.
2. **Cambia la contraseña** de fábrica y activa la verificación en dos pasos de la app.
3. Conéctalos a la **red de invitados** del router, separados de tus computadoras (lección 14.8).
4. Revisa qué **datos** recopilan y desactiva lo que no necesites.
5. Desconecta los que ya no uses.

?> Antes de comprar un aparato «inteligente», pregúntate si de verdad necesitas que esté conectado: a veces un foco normal es la opción más segura y duradera.`,
      fig: "red", figTxt: "Los aparatos inteligentes se conectan a la red de la casa como cualquier computadora.",
      vida: "Una cámara de seguridad barata con la contraseña de fábrica puede terminar transmitiendo su imagen a desconocidos. Cambiar la contraseña y actualizarla es tan importante como en tu computadora.",
      ej: { enun: "Vas a instalar una cámara wifi en casa. ¿Qué pasos de seguridad sigues?", pasos: ["Elige una marca que publique actualizaciones.", "Cambia la contraseña de fábrica y activa la verificación en dos pasos de su app.", "Conéctala a la red de invitados del router.", "Actualiza su firmware y revisa sus opciones de privacidad."], res: "La cámara funciona aislada y protegida." },
      act: "Cuenta los aparatos conectados de tu casa que no son computadoras ni celulares. Para cada uno, revisa si cambiaste su contraseña y si tiene actualizaciones.",
      err: ["Dejar contraseñas de fábrica.", "Conectar aparatos inteligentes a la misma red que tus computadoras sin necesidad.", "Comprar aparatos sin soporte de actualizaciones."],
      quiz: [
        { t: "om", p: "¿Qué es el internet de las cosas?", o: ["Objetos cotidianos con computadora, sensores y conexión", "Una red social", "Un tipo de cable", "Un videojuego"], c: 0, e: "Focos, relojes, cámaras, sensores." },
        { t: "om", p: "¿Qué hace un actuador?", o: ["Realiza una acción, como encender un foco", "Mide la temperatura", "Guarda archivos", "Muestra anuncios"], c: 0, e: "Los sensores miden; los actuadores actúan." },
        { t: "om", p: "¿Dónde conviene conectar los aparatos inteligentes?", o: ["En la red de invitados del router", "En la misma red que el banco", "Sin contraseña", "A cualquier red pública"], c: 0, e: "Así quedan separados de tus computadoras." },
        { t: "vf", p: "Muchos aparatos IoT mal protegidos se han usado para ataques masivos.", c: true, e: "Por contraseñas de fábrica y falta de actualizaciones." },
        { t: "om", p: "¿Qué debes hacer primero con un aparato conectado nuevo?", o: ["Cambiar su contraseña de fábrica", "Ponerlo en una red abierta", "Desactivar sus actualizaciones", "Nada"], c: 0, e: "Y actualizarlo." }
      ],
      res: ["El IoT son objetos con computadora embebida, sensores y conexión.", "Siguen la idea de entrada, proceso, salida y almacenamiento.", "Se usan en casa, en el cuerpo, en la ciudad y en la industria.", "Sus riesgos: contraseñas de fábrica, falta de actualizaciones y espionaje.", "Cambia contraseñas, actualiza y usa una red de invitados."]
    },
    {
      id: "17-7", t: "El futuro de la computación", d: "Computación cuántica, chips más pequeños, energía y basura electrónica.", min: 35,
      preg: "Si los transistores ya miden casi lo mismo que unos pocos átomos, ¿cómo seguirán mejorando las computadoras?",
      obj: ["Explicar los límites de la ley de Moore.", "Describir las tendencias de la computación.", "Reflexionar sobre la energía y la basura electrónica."],
      txt: `Durante más de 50 años, las computadoras mejoraron sobre todo porque los transistores se hacían más pequeños ([[ley de Moore]]). Ese camino se está volviendo más lento y caro: los transistores ya miden decenas de átomos.

## Cómo siguen mejorando
- **Chips en 3D:** apilar capas de transistores o chips uno sobre otro (como la caché extra apilada de algunos procesadores).
- **Chiplets:** en lugar de un chip gigante, varios chips pequeños unidos en el mismo encapsulado. Más barato y flexible.
- **Chips especializados:** GPU, NPU para IA, chips para video o criptografía, que hacen una tarea mucho más eficientemente que un procesador general.
- **Nuevos materiales** y nuevas formas de transistor.
- **Mejor software:** programas más eficientes que aprovechan los muchos núcleos.

## La computación cuántica
Una **computadora cuántica** usa **[[computación cuántica|cúbits]]** en lugar de bits. Gracias a fenómenos de la física cuántica (superposición y entrelazamiento), un conjunto de cúbits puede explorar muchas posibilidades a la vez para **ciertos problemas muy específicos**:
- Simular moléculas para nuevos medicamentos y materiales.
- Algunos problemas de optimización.
- Romper algunos métodos de cifrado actuales (por eso ya se diseña criptografía resistente).

No reemplazará a tu computadora para navegar o jugar: es un acelerador especializado, todavía experimental, que funciona a temperaturas cercanas al cero absoluto y comete muchos errores.

## Otras tendencias
- **IA en todas partes:** en celulares, laptops y aparatos, funcionando sin internet.
- **Realidad virtual y aumentada:** computadoras que se llevan en la cabeza.
- **Computación en el borde** (lección 17.4).
- Investigación en **computación neuromórfica** (chips inspirados en el cerebro) y **óptica** (con luz).

## Energía
Los centros de datos y la IA consumen cada vez más electricidad. El futuro depende también de hacer computadoras más **eficientes** y de usar energías renovables. Tú también ayudas: suspende el equipo cuando no lo usas y no lo cambies sin necesidad.

## Basura electrónica
Cada año se generan decenas de millones de toneladas de basura electrónica, y solo una parte se recicla correctamente. Contiene metales valiosos (oro, cobre, cobalto) y sustancias tóxicas.
- **Repara y mejora** antes de reemplazar (lección 16.10).
- **Dona o vende** lo que funciona.
- **Recicla** en centros autorizados.
- Elige equipos **reparables** y con años de actualizaciones.

## Tu papel
Ahora entiendes cómo funciona una computadora por dentro. Eso te permite elegir mejor, cuidar tus equipos, protegerte y, quién sabe, quizás construir las computadoras del futuro.

?> Las personas que cambiaron la historia de la computación empezaron, como tú, preguntándose cómo funcionaba una máquina por dentro.`,
      fig: "historia", figTxt: "De la Pascalina a la computación cuántica: la historia continúa.",
      vida: "Cuando decides reparar tu laptop en lugar de comprar otra, o donar tu celular viejo en lugar de guardarlo en un cajón, reduces la basura electrónica y la extracción de nuevos materiales.",
      ej: { enun: "¿Reemplazaría una computadora cuántica a tu laptop para estudiar?", pasos: ["Las computadoras cuánticas sirven para problemas muy específicos.", "Son experimentales, enormes y funcionan casi en el cero absoluto.", "Para navegar, escribir o jugar, una computadora normal es mucho más adecuada."], res: "No: será un acelerador especializado, no un reemplazo de tu laptop." },
      act: "Busca cuántos años de soporte tiene tu celular o laptop y qué harías con él al final de su vida útil. Busca el punto de reciclaje electrónico más cercano a tu casa.",
      err: ["Creer que las computadoras cuánticas harán todo más rápido.", "Pensar que la ley de Moore seguirá igual para siempre.", "Guardar o tirar aparatos viejos en lugar de reciclarlos o donarlos."],
      quiz: [
        { t: "om", p: "¿Por qué la ley de Moore avanza más despacio?", o: ["Los transistores ya miden pocas decenas de átomos", "Porque nadie compra computadoras", "Porque el silicio se acabó", "Por una ley del gobierno"], c: 0, e: "Hacerlos más pequeños es cada vez más difícil y caro." },
        { t: "om", p: "¿Qué usa una computadora cuántica en lugar de bits?", o: ["Cúbits", "Bytes", "Píxeles", "Transistores de válvula"], c: 0, e: "Aprovechan la física cuántica." },
        { t: "om", p: "¿Qué son los chiplets?", o: ["Varios chips pequeños unidos en un mismo encapsulado", "Papas fritas", "Un tipo de pantalla", "Un virus"], c: 0, e: "Más baratos y flexibles que un chip gigante." },
        { t: "vf", p: "La computación cuántica reemplazará pronto a todas las laptops.", c: false, e: "Será un acelerador para problemas específicos." },
        { t: "om", p: "¿Qué puedes hacer contra la basura electrónica?", o: ["Reparar, donar y reciclar en centros autorizados", "Tirar los aparatos a la basura común", "Quemarlos", "Guardarlos para siempre en un cajón"], c: 0, e: "Y elegir equipos reparables." }
      ],
      res: ["Los transistores se acercan a su límite de tamaño.", "Las mejoras vienen de chips en 3D, chiplets, chips especializados y mejor software.", "La computación cuántica es un acelerador especializado y experimental.", "La energía y la basura electrónica son retos importantes.", "Reparar, donar y reciclar ayuda; entender la computadora te da poder para elegir."]
    }
  ]
});
