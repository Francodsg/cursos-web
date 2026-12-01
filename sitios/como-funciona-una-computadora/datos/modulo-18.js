// M18. Proyecto final y evaluación general
registrarModulo({
  id: "m18", n: 18, nivel: 6, titulo: "Proyecto final y evaluación general", quizMin: 60, quizN: 40, aprobar: 75,
  objetivo: "Integrar todo lo aprendido con un repaso del viaje completo de un dato, realizar el proyecto final con su rúbrica y presentar el examen final.",
  clave: "proyecto final rubrica examen final repaso integrador certificado nota final",
  actividades: ["Elegir una opción del proyecto final (A, B o C) y completarla siguiendo la guía de la lección 18.2.", "Autoevaluar el proyecto con la rúbrica de la lección 18.3 (5 criterios de 0 a 4 puntos).", "Presentar el [examen final](#/examen-final) de 40 preguntas y revisar la [nota final](#/certificado)."],
  ejemplos: ["Proyecto A: una PC para una estudiante de diseño con su lista de piezas justificada, la revisión de compatibilidad, el cálculo de la fuente y un plan de mantenimiento.", "Proyecto C: una guía ilustrada de 4 páginas que explica a un familiar qué pasa desde que presiona una tecla hasta que su mensaje llega al otro lado del mundo."],
  sims: ["S10", "S11", "S16"], calcs: ["C3", "C6", "C7"], gen: [],
  evaluacion: "Examen final de 40 preguntas (60 min) de los módulos M1 a M17, que se aprueba con el 75 %. La nota final suma los quizzes de módulo (40 %), el examen final (40 %) y el proyecto (20 %). El certificado del curso requiere aprobar todos los quizzes de módulo, el examen y el proyecto (14 de 20 puntos).",
  lecciones: [
    {
      id: "18-1", t: "Repaso integrador: el viaje completo de un dato", d: "Desde que tecleas una letra hasta que llega a un servidor y vuelve.", min: 40,
      preg: "Escribes «Hola» en un chat y tu amiga lo lee al otro lado del mundo en menos de un segundo. ¿Puedes explicar ahora todo lo que pasó?",
      obj: ["Integrar los conocimientos de todos los módulos en un solo recorrido.", "Relacionar cada paso con la pieza o el concepto correspondiente."],
      txt: `Llegó el momento de unir todo lo que aprendiste siguiendo un solo dato en su viaje completo: la palabra **«Hola»** enviada por un chat.

## 1. La tecla (módulos 10 y 7)
Presionas «H». El microcontrolador del [[teclado]] detecta en su matriz qué tecla se cerró y envía un código por [[USB]]. El controlador USB genera una [[interrupción]] y el procesador la atiende.

## 2. El sistema y la aplicación (módulos 11 y 12)
El [[sistema operativo]], con el controlador del teclado y la distribución elegida, traduce el código a la letra «H» y se la entrega a la app de chat, que es un [[proceso]] con su memoria propia. El [[planificador]] le da turnos de procesador junto a todos los demás programas.

## 3. La información (módulo 2)
La palabra se guarda como números: H = 72, o = 111, l = 108, a = 97 en [[UTF-8]], es decir, bytes de 8 [[bit|bits]]: 01001000 01101111 01101100 01100001.

## 4. El procesador y la memoria (módulos 3, 4 y 5)
El procesador ejecuta millones de instrucciones de la app: en cada ciclo busca, decodifica y ejecuta, usando su [[ALU]], sus [[registro|registros]] y su [[caché]]. Los datos viven en la [[memoria RAM]]. Todo, al final, son [[transistor|transistores]] que forman [[puerta lógica|puertas lógicas]].

## 5. La pantalla (módulo 8)
La app pide dibujar la letra en el cuadro de texto y la [[GPU]] calcula los [[píxel|píxeles]], que salen por HDMI o por la pantalla del celular en el siguiente refresco.

## 6. La seguridad (módulo 14)
Al presionar «Enviar», la app **cifra** el mensaje. Tu cuenta está protegida con una [[contraseña]] única y [[verificación en dos pasos]].

## 7. La red (módulo 13)
El mensaje se divide en [[paquete|paquetes]] con la [[dirección IP]] del [[servidor]] del chat (obtenida por [[DNS]]). Viajan por [[wifi]] al [[router]], que los traduce a tu IP pública; el [[módem]] los envía al proveedor y, salto a salto, por routers y cables de [[fibra óptica]] (quizá submarinos) hasta un centro de datos.

## 8. El servidor y la nube (módulos 6 y 17)
Un servidor en un centro de datos recibe el mensaje, lo guarda en su [[almacenamiento]] (con copias en otros lugares) y lo reenvía al celular de tu amiga, que hace el camino inverso: red, procesador, memoria, GPU y pantalla.

## 9. La energía (módulo 9)
En todo el camino, [[fuente de poder|fuentes]] y baterías convierten la electricidad, y disipadores y ventiladores sacan el calor.

Todo en **menos de un segundo**. ¡Y ahora puedes explicarlo!`,
      fig: "ipo", figTxt: "Entrada, proceso, almacenamiento y salida: la idea que conecta todo el curso.",
      vida: "Cada mensaje, foto o video que compartes hace este viaje completo. Entenderlo te ayuda a diagnosticar fallas («¿es mi wifi o el servidor?») y a protegerte («¿quién podría leer esto en el camino?»).",
      ej: { enun: "Explica el viaje de una foto que subes a la nube desde tu celular, en 6 pasos.", pasos: ["La cámara (sensor) captura la luz y el SoC la procesa y comprime en JPG.", "Se guarda en la memoria flash del celular.", "La app de la nube la divide en paquetes cifrados con HTTPS.", "Viajan por wifi al router, al proveedor y por internet al centro de datos.", "El servidor la guarda en varios discos (redundancia).", "Te confirma la subida y aparece en tus otros dispositivos."], res: "Un recorrido que une los módulos 2, 6, 10, 13, 14 y 17." },
      act: "Recorre de nuevo el simulador «El viaje de un clic». Después escribe tu propio recorrido de un dato (un correo, un video o una búsqueda) mencionando al menos 8 conceptos del curso.", sim: "S10",
      err: ["Olvidar las capas invisibles: sistema operativo, controladores y cifrado.", "Pensar que el mensaje viaja directo de celular a celular.", "Confundir la red local (wifi) con internet."],
      quiz: [
        { t: "om", p: "¿Cómo se guarda la letra «H» en la computadora?", o: ["Como el número 72 en binario", "Como un dibujo", "Como un sonido", "No se guarda"], c: 0, e: "01001000 en UTF-8 (igual que en ASCII)." },
        { t: "om", p: "¿Qué hace el DNS en el viaje del mensaje?", o: ["Traduce el nombre del servidor a su dirección IP", "Dibuja la letra", "Enfría el router", "Cifra la contraseña"], c: 0, e: "Como una agenda de contactos." },
        { t: "om", p: "¿Qué pieza calcula los píxeles de la letra en la pantalla?", o: ["La GPU", "La fuente", "El módem", "El disco"], c: 0, e: "Y los envía en el siguiente refresco." },
        { t: "vf", p: "El mensaje viaja dividido en paquetes por varios routers hasta el servidor.", c: true, e: "Y luego hasta el celular de tu amiga." },
        { t: "om", p: "¿Qué protege tu cuenta del chat si roban tu contraseña?", o: ["La verificación en dos pasos", "El monitor", "La pasta térmica", "El ventilador"], c: 0, e: "Pide un segundo factor." }
      ],
      res: ["Un solo mensaje usa casi todo lo que aprendiste en el curso.", "Teclado, USB, interrupción, sistema operativo y aplicación reciben la letra.", "La información se guarda en binario; el procesador y la RAM la procesan.", "La red la lleva en paquetes, con DNS, router, proveedor y servidores.", "Seguridad y energía están presentes en todo el viaje."]
    },
    {
      id: "18-2", t: "El proyecto final: guía y rúbrica", d: "Opciones, entregables y criterios.", min: 30,
      preg: "¿Cómo puedes demostrar, con un trabajo propio, que entiendes cómo funciona una computadora?",
      obj: ["Elegir una opción de proyecto adecuada a tus intereses.", "Conocer los entregables y los criterios de la rúbrica.", "Planear el trabajo en etapas."],
      txt: `El proyecto final vale el **20 %** de tu nota y es la oportunidad de aplicar lo aprendido sobre [[hardware]] y [[software]] a algo real. Elige **una** de tres opciones.

## Opción A: «Mi PC ideal»
Diseña una computadora para un caso real: la tuya, la de un familiar o un caso inventado con uso y presupuesto claros.
**Entregables:**
1. El **uso** y el **presupuesto** en una frase (lección 15.1).
2. La **lista de piezas** con una justificación de cada una (procesador, placa, RAM, almacenamiento, gráfica si aplica, fuente, gabinete, disipador).
3. La **revisión de compatibilidad** con los 12 puntos (lección 15.2).
4. El **cálculo de la fuente** con la [calculadora C3](#/calculadora/C3) y el reparto del presupuesto con la [C7](#/calculadora/C7).
5. El **orden de armado** practicado en el [ensamblador virtual](#/simulacion/S11).
6. Un **plan de mantenimiento y seguridad**: calendario, respaldo 3-2-1 y protecciones.

## Opción B: «Diagnóstico y rescate»
Revisa una computadora real (tuya o de tu familia, con permiso) o, si no tienes una, el caso simulado de la lección 18.3.
**Entregables:**
1. **Inventario** de hardware y software (procesador, RAM, discos, sistema, versión) con capturas del Administrador de tareas o de la información del sistema.
2. **Diagnóstico** con el método de 6 pasos (lección 16.5): síntomas, hipótesis, pruebas.
3. **Mantenimiento realizado:** limpieza documentada con fotos (respetando la seguridad), programas de inicio, espacio liberado, actualizaciones.
4. **Revisión de seguridad:** antivirus, actualizaciones, contraseñas y verificación en dos pasos de las cuentas principales.
5. **Plan de respaldos 3-2-1** con la [calculadora C6](#/calculadora/C6) y un primer respaldo hecho.
6. **Informe** con mejoras recomendadas (por ejemplo, SSD o RAM) y su justificación.

## Opción C: «Explica cómo funciona»
Crea una **guía ilustrada** (4 a 8 páginas) o un **video** (5 a 10 minutos) que explique a un familiar o amigo, sin conocimientos previos, el viaje de un dato por la computadora e internet.
**Entregables:**
1. Un guion o borrador con las ideas principales.
2. La guía o el video terminado, con ejemplos de la vida diaria y al menos un diagrama propio.
3. Al menos **10 conceptos** del curso explicados correctamente.
4. La reacción de la persona a quien se lo explicaste: ¿qué entendió? ¿qué preguntó?

## La rúbrica (20 puntos)
Cada criterio vale de 0 a 4 puntos. Se aprueba con **14**:
| Criterio | Qué se evalúa |
|---|---|
| Exactitud técnica | Los conceptos están bien usados y explicados |
| Compatibilidad o coherencia | Las piezas son compatibles (A), el diagnóstico sigue el método (B) o la explicación sigue un orden lógico (C) |
| Claridad | Se entiende, está organizado y usa ejemplos |
| Seguridad | Incluye medidas de seguridad física y digital |
| Presentación | Completo, cuidado y con fuentes o capturas |

## Etapas sugeridas
1. Elegir la opción.
2. Planear y reunir datos.
3. Desarrollar.
4. Autoevaluar con la rúbrica.
5. Presentar o compartir.`,
      fig: "proyecto", figTxt: "Las etapas del proyecto final.",
      vida: "Estos proyectos tienen uso real: con la opción A puedes ayudar a alguien a comprar bien; con la B, rescatar la computadora de tu familia; con la C, enseñar a otros lo que aprendiste.",
      ej: { enun: "Te interesa armar una PC para jugar, pero no tienes presupuesto este año. ¿Qué opción eliges y cómo empiezas?", pasos: ["La opción A no requiere comprar nada: es un diseño.", "Define el uso («jugar en Full HD a 60 fps») y un presupuesto de referencia.", "Busca precios de referencia en tiendas de tu país.", "Arma tu lista y revísala con los 12 puntos."], res: "Opción A: un diseño completo que te servirá cuando puedas comprar." },
      act: "Elige tu opción de proyecto y escribe en tus notas cuál es, por qué la elegiste y qué entregables harás primero.", calc: "C7",
      err: ["Elegir una opción sin pensar en tus recursos y tiempo.", "Olvidar la seguridad en el proyecto.", "No usar la rúbrica hasta el final."],
      quiz: [
        { t: "om", p: "¿Cuánto vale el proyecto en la nota final?", o: ["20 %", "40 %", "100 %", "5 %"], c: 0, e: "Quizzes 40 %, examen 40 % y proyecto 20 %." },
        { t: "om", p: "¿Con cuántos puntos de 20 se aprueba el proyecto?", o: ["14", "10", "20", "5"], c: 0, e: "La rúbrica tiene 5 criterios de 0 a 4." },
        { t: "om", p: "¿Qué opción consiste en diseñar una computadora para un caso real?", o: ["Opción A: Mi PC ideal", "Opción B", "Opción C", "Ninguna"], c: 0, e: "Con lista de piezas, compatibilidad y fuente." },
        { t: "vf", p: "La opción C pide explicar al menos 10 conceptos del curso a alguien sin conocimientos.", c: true, e: "En una guía ilustrada o un video." },
        { t: "om", p: "¿Qué criterio de la rúbrica revisa las medidas de protección?", o: ["Seguridad", "Presentación", "Claridad", "Ninguno"], c: 0, e: "Seguridad física y digital." }
      ],
      res: ["El proyecto vale el 20 % de la nota final.", "Opción A: Mi PC ideal; B: Diagnóstico y rescate; C: Explica cómo funciona.", "Cada opción tiene entregables claros.", "La rúbrica tiene 5 criterios de 0 a 4; se aprueba con 14.", "Trabaja en etapas y autoevalúate desde el principio."]
    },
    {
      id: "18-3", t: "Taller del proyecto", d: "Desarrollo guiado con lista de verificación y autoevaluación con la rúbrica.", min: 120,
      preg: "Ya elegiste tu proyecto. ¿Cómo avanzas paso a paso sin perderte y sabiendo si va bien?",
      obj: ["Desarrollar el proyecto elegido con una lista de verificación.", "Autoevaluar el trabajo con la rúbrica.", "Mejorar el proyecto a partir de la autoevaluación."],
      txt: `Este taller es tu espacio para **desarrollar** el proyecto, ya sea sobre una [[computadora]] real o sobre un caso simulado. Dedica unas dos horas, en una o varias sesiones. Al final, usa la **rúbrica interactiva** de esta página: tus puntos se guardan y cuentan para tu nota final.

## Lista de verificación de la opción A: «Mi PC ideal»
- [ ] Escribí el uso y el presupuesto en una frase.
- [ ] Elegí procesador y placa compatibles (zócalo, chipset, lista de compatibles).
- [ ] Elegí RAM de la generación correcta, en kit de dos módulos.
- [ ] Elegí almacenamiento (de preferencia SSD NVMe) del tamaño adecuado.
- [ ] Decidí si hace falta tarjeta gráfica y revisé sus medidas y conectores.
- [ ] Calculé la fuente con la calculadora y elegí una de calidad.
- [ ] Revisé el gabinete (formato, largo de la gráfica, altura del disipador).
- [ ] Repartí el presupuesto y lo comparé con precios de referencia.
- [ ] Practiqué el armado en el ensamblador virtual.
- [ ] Escribí el plan de mantenimiento y de seguridad con respaldo 3-2-1.

## Lista de verificación de la opción B: «Diagnóstico y rescate»
- [ ] Pedí permiso y respaldé lo importante antes de tocar nada.
- [ ] Hice el inventario con capturas.
- [ ] Apliqué el método de 6 pasos y lo documenté.
- [ ] Limpié de forma segura (desenchufado, sin abrir la fuente) y tomé fotos.
- [ ] Revisé programas de inicio, espacio, actualizaciones y antivirus.
- [ ] Revisé contraseñas y verificación en dos pasos de las cuentas principales.
- [ ] Hice el plan 3-2-1 y un primer respaldo.
- [ ] Escribí el informe con mejoras recomendadas y su costo aproximado.

**Caso simulado** (si no tienes una computadora para revisar): «Laptop de 6 años con disco duro de 500 GB al 95 % de uso, 4 GB de RAM, Windows sin actualizar desde hace 8 meses, se calienta y se apaga al ver videos, el navegador abre páginas de anuncios y la dueña usa la misma contraseña para todo y no tiene respaldos». Diagnostica cada problema, propón soluciones en orden de prioridad y un plan de seguridad.

## Lista de verificación de la opción C: «Explica cómo funciona»
- [ ] Elegí el dato que seguiré (mensaje, foto, video o búsqueda).
- [ ] Escribí un guion con al menos 10 conceptos del curso.
- [ ] Usé ejemplos de la vida diaria (cocina, correo, edificio…).
- [ ] Hice al menos un diagrama propio.
- [ ] Revisé que cada concepto esté bien explicado (con las lecciones).
- [ ] Se lo expliqué a alguien y anoté su reacción y sus preguntas.
- [ ] Mejoré lo que no se entendió.

## Autoevaluación honesta
Usa la rúbrica de abajo. Para cada criterio pregúntate:
- **4 puntos:** excelente, completo y sin errores.
- **3 puntos:** bien, con detalles menores por mejorar.
- **2 puntos:** suficiente, con varios huecos.
- **1 punto:** incompleto o con errores importantes.
- **0 puntos:** no está presente.

Si algún criterio quedó en 2 o menos, vuelve a las lecciones relacionadas y mejora antes de dar el proyecto por terminado. Puedes cambiar tus puntos cuantas veces quieras.

?> Comparte tu proyecto con alguien de confianza o con tu docente para recibir comentarios: una mirada externa siempre ayuda.`,
      fig: "proyecto", figTxt: "Planear, desarrollar, autoevaluar y presentar.",
      vida: "Una buena autoevaluación es una habilidad para toda la vida: los profesionales revisan su trabajo con listas de verificación antes de entregarlo, desde pilotos de avión hasta técnicos de computadoras.",
      ej: { enun: "Tu proyecto C tiene buena explicación, pero no mencionaste nada de seguridad. ¿Cómo lo puntúas y qué haces?", pasos: ["Exactitud técnica: 4; coherencia: 4; claridad: 3; presentación: 3.", "Seguridad: 1, porque no está casi presente.", "Total: 15 puntos: aprobado, pero con un punto débil.", "Agrega una sección sobre el cifrado del mensaje y la protección de la cuenta, y vuelve a puntuar."], res: "Mejora el criterio débil antes de darlo por terminado." },
      act: "Desarrolla tu proyecto siguiendo la lista de verificación de tu opción. Al terminar, puntúa cada criterio en la rúbrica de esta página y anota en «Mis notas» qué mejorarías.", sim: "S11", calc: ["C3", "C6"],
      err: ["Puntuarse con 4 en todo sin revisar.", "Hacer la opción B sin pedir permiso o sin respaldar.", "No revisar las lecciones cuando un criterio sale bajo."],
      rubrica: ["**Exactitud técnica:** los conceptos están bien usados y explicados.", "**Compatibilidad o coherencia:** piezas compatibles (A), diagnóstico con método (B) o explicación en orden lógico (C).", "**Claridad:** se entiende, está organizado y usa ejemplos de la vida diaria.", "**Seguridad:** incluye medidas de seguridad física (desenchufar, estática) y digital (actualizaciones, contraseñas, respaldos).", "**Presentación:** completo, cuidado y con capturas, fotos o fuentes."],
      quiz: [
        { t: "om", p: "En la opción B, ¿qué haces antes de tocar el equipo?", o: ["Pedir permiso y respaldar lo importante", "Formatearlo", "Abrir la fuente", "Desinstalar el antivirus"], c: 0, e: "Primero seguridad y respaldo." },
        { t: "om", p: "Un criterio de tu rúbrica salió con 2 puntos. ¿Qué haces?", o: ["Repaso las lecciones relacionadas y mejoro ese criterio", "Lo dejo así", "Me pongo 4", "Borro el proyecto"], c: 0, e: "La autoevaluación sirve para mejorar." },
        { t: "om", p: "En el caso simulado, ¿qué problema atenderías primero?", o: ["La falta de respaldos y la contraseña repetida", "El color del fondo de pantalla", "El tamaño de la fuente de letra", "El sonido del teclado"], c: 0, e: "Proteger los datos y las cuentas es lo urgente." },
        { t: "vf", p: "Los puntos de la rúbrica de este taller cuentan para la nota final.", c: true, e: "Valen el 20 %." },
        { t: "om", p: "¿Cuántos puntos significa «excelente, completo y sin errores»?", o: ["4", "2", "0", "10"], c: 0, e: "La escala va de 0 a 4." }
      ],
      res: ["El taller es para desarrollar el proyecto con una lista de verificación.", "Cada opción tiene su propia lista.", "Hay un caso simulado para la opción B.", "La rúbrica de 5 criterios se guarda y cuenta para la nota final.", "Si un criterio sale bajo, repasa y mejora."]
    },
    {
      id: "18-4", t: "Preparación para el examen", d: "Hoja de repaso y preguntas de práctica.", min: 30,
      preg: "El examen final tiene 40 preguntas de todo el curso. ¿Cómo repasas sin volver a leer las 156 lecciones?",
      obj: ["Repasar las ideas clave de cada módulo.", "Identificar los temas que necesitas reforzar.", "Prepararte con estrategia para el examen."],
      txt: `El **examen final** tiene **40 preguntas** sobre todo lo que viste, del [[bit]] a la [[nube]], de los módulos M1 a M17 (dos de cada módulo, más preguntas con números al azar). Dura unos **60 minutos** y se aprueba con el **75 %**. Vale el **40 %** de tu nota final.

## Hoja de repaso: una idea por módulo
| Módulo | Idea clave |
|---|---|
| M1 | Una computadora tiene entrada, proceso, almacenamiento y salida; hardware y software se necesitan |
| M2 | Todo se guarda en binario: 8 bits = 1 byte; texto, imagen, sonido y video son números |
| M3 | Los transistores forman puertas lógicas que suman (XOR y AND) y recuerdan (biestables) |
| M4 | La CPU busca, decodifica y ejecuta; GHz, núcleos y caché influyen en la velocidad |
| M5 | La RAM es la mesa de trabajo, rápida y volátil; jerarquía de memoria |
| M6 | HDD (imanes), SSD y NVMe (flash); sistemas de archivos; cuidar los datos |
| M7 | La tarjeta madre conecta todo; zócalo, chipset, PCIe, UEFI y compatibilidad |
| M8 | La GPU dibuja píxeles en paralelo; resolución, Hz y conexiones de video |
| M9 | La fuente convierte CA en CD; watts con margen; calor y refrigeración |
| M10 | Periféricos, puertos USB (forma ≠ versión) y controladores |
| M11 | Arranque, sistema operativo, procesos, multitarea, permisos, Windows y Linux |
| M12 | Programas, lenguajes, algoritmos, instalación segura, extensiones y licencias |
| M13 | Paquetes, IP, router, wifi, DNS, HTTPS y velocidad (Mbps ÷ 8 = MB/s) |
| M14 | Actualizaciones, phishing, contraseñas únicas, verificación en dos pasos y 3-2-1 |
| M15 | Elegir piezas compatibles y armar en orden: CPU, disipador, RAM, M.2, fuente, placa, cables, gráfica |
| M16 | Mantenimiento preventivo y método de 6 pasos para diagnosticar |
| M17 | Laptops, celulares (SoC), servidores, nube, IA, IoT y futuro |

## Cálculos que conviene dominar
- Convertir decimal ↔ binario ↔ hexadecimal (lecciones 2.3 y 2.5).
- Bytes y bits; GB y GiB (lección 2.4).
- Tamaño de una imagen: ancho × alto × 3 bytes (lección 2.7).
- Píxeles de una pantalla (lección 8.1).
- Watts de la fuente con margen (lección 9.3) y kWh al mes (lección 9.4).
- Mbps a MB/s y tiempo de descarga (lección 13.10).
- Puertas lógicas con entradas dadas (lección 3.4).

## Estrategia
1. Revisa tus **quizzes de módulo** en «Mi progreso»: repasa los módulos con menor nota.
2. Vuelve a hacer los **mini-quizzes** de las lecciones donde fallaste.
3. Lee los **resúmenes** de 5 puntos de cada lección: son un repaso rápido.
4. Usa el **glosario** para las palabras que no recuerdes.
5. En el examen: lee con calma, descarta opciones absurdas, responde todo y revisa antes de calificar.
6. Si no apruebas, revisa los temas que te indica el resultado y vuelve a intentarlo: las preguntas cambian.

?> Puedes hacer el examen las veces que quieras; se guarda tu mejor resultado.`,
      form: [["Nota final = 0,4 × promedio de quizzes + 0,4 × examen + 0,2 × (puntos del proyecto ÷ 20 × 100)", "Ejemplo: 0,4 × 90 + 0,4 × 85 + 0,2 × 85 = 87."]],
      fig: "ipo", figTxt: "Todo el curso se apoya en la idea de entrada, proceso, almacenamiento y salida.",
      vida: "Repasar con resúmenes y preguntas de práctica (en lugar de volver a leer todo) es una de las técnicas de estudio más eficaces: obliga a recordar activamente.",
      ej: { enun: "En «Mi progreso» ves estas notas: M2 65 %, M4 90 %, M13 70 %, M14 72 %. ¿Qué repasas primero?", pasos: ["M2 tiene la nota más baja: repasa binario, hexadecimal y unidades.", "Después M13 (redes) y M14 (seguridad), que están justo en el límite.", "M4 está bien: un repaso rápido del resumen basta."], res: "Orden de repaso: M2, M13, M14 y luego un vistazo general." },
      act: "Revisa tu página de progreso, anota tus tres módulos más débiles y repasa sus resúmenes y mini-quizzes. Cuando te sientas listo, presenta el [examen final](#/examen-final).",
      err: ["Releer todo sin hacer preguntas de práctica.", "No revisar los temas que indica el resultado del examen.", "Dejar preguntas sin responder."],
      quiz: [
        { t: "om", p: "¿Con qué porcentaje se aprueba el examen final?", o: ["75 %", "50 %", "100 %", "60 %"], c: 0, e: "Y vale el 40 % de la nota final." },
        { t: "num", p: "¿Cuántas preguntas tiene el examen final?", r: 40, tol: 0, e: "Dos por módulo de M1 a M17, más preguntas con valores al azar." },
        { t: "om", p: "¿Qué técnica de repaso es más eficaz?", o: ["Hacer preguntas de práctica y leer resúmenes", "Releer todo en voz alta", "Dormir sobre el libro", "No repasar"], c: 0, e: "Obliga a recordar activamente." },
        { t: "vf", p: "Puedes presentar el examen final varias veces y se guarda tu mejor resultado.", c: true, e: "Las preguntas cambian en cada intento." },
        { t: "om", p: "¿Cuánto es 100 Mbps en MB/s?", o: ["12,5 MB/s", "100 MB/s", "800 MB/s", "1 MB/s"], c: 0, e: "100 ÷ 8 = 12,5." }
      ],
      res: ["El examen final tiene 40 preguntas, dura 60 minutos y se aprueba con 75 %.", "Repasa con la hoja de ideas clave por módulo.", "Domina los cálculos principales: binario, bytes, píxeles, watts y Mbps.", "Empieza por los módulos con menor nota.", "Puedes repetir el examen; se guarda tu mejor resultado."]
    }
  ]
});
