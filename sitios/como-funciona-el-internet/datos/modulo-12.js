// M12. La nube en tu vida diaria
registrarModulo({
  id: "m12", n: 12, nivel: 4, titulo: "La nube en tu vida diaria", quizMin: 25, quizN: 15,
  objetivo: "Explicar qué es la nube y usarla bien para guardar archivos, sincronizar, respaldar y proteger la privacidad.",
  clave: "nube cloud guardar archivos drive onedrive icloud dropbox sincronizacion respaldo backup 3-2-1 privacidad compartir enlace vida digital",
  actividades: ["**Diseña tu plan de respaldo 3-2-1:** ¿dónde está hoy cada copia de tus fotos y documentos importantes? ¿Qué te falta para tener 3 copias, en 2 tipos de soporte y 1 fuera de casa? Usa la herramienta [H8](#/herramienta/H8).", "**Revisa lo que compartes:** en tu servicio de nube busca los archivos o carpetas compartidos «con cualquiera que tenga el enlace» y deja de compartir los que ya no hagan falta.", "En la simulación [S16](#/simulacion/S16), edita el mismo archivo en dos aparatos sin conexión y observa el conflicto."],
  sims: ["S16"], herr: ["H8"], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "vf", p: "Si borras una foto en tu celular y la carpeta está sincronizada, también puede borrarse en la nube.", c: true, e: "Sincronizar no es respaldar: los cambios (incluidos los borrados) se copian.", lec: "12-4" },
    { t: "om", p: "¿Qué significa el «3» de la regla 3-2-1?", o: ["Tres copias de tus datos", "Tres contraseñas", "Tres nubes distintas obligatorias", "Tres años de garantía"], c: 0, e: "El original y dos respaldos.", lec: "12-4" },
    { t: "om", p: "¿Qué riesgo tiene compartir una carpeta «con cualquiera que tenga el enlace»?", o: ["Si el enlace se reenvía o publica, cualquiera puede verla", "Ninguno", "Que se borra sola", "Que ocupa más espacio"], c: 0, e: "Comparte con personas específicas cuando se trate de algo privado.", lec: "12-7" },
    { t: "om", p: "¿Qué es la herencia digital?", o: ["Decidir qué pasará con tus cuentas y archivos si te ocurre algo", "Heredar un celular", "Un virus", "Un tipo de nube"], c: 0, e: "Muchos servicios permiten designar contactos de confianza.", lec: "12-8" }
  ],
  lecciones: [
    {
      id: "12-1", e: true, t: "Qué es la nube (y qué no es)", d: "«La computadora de otra persona»: servidores en centros de datos.", min: 35,
      preg: "Cuando dices «lo subí a la nube», ¿a dónde se fue exactamente tu archivo?",
      obj: ["Definir la nube en lenguaje sencillo.", "Reconocer servicios de nube que usas a diario.", "Distinguir lo que la nube es de lo que se cree que es."],
      txt: `La **nube** es la forma de usar **almacenamiento, programas y capacidad de cómputo** que están en **servidores de otra empresa**, a los que accedes **por internet**, en lugar de en tu propio aparato.

Una frase popular lo resume con humor: **«La nube es la computadora de otra persona»**. Tus fotos «en la nube» están en discos dentro de **centros de datos** (M11), probablemente con **varias copias** en distintos edificios.

## ¿Por qué «nube»?
En los diagramas de redes de los años setenta a noventa, se dibujaba internet como una **nube** para decir «aquí hay una red complicada cuyos detalles no importan». El nombre se quedó para los servicios que funcionan «allá, en internet», sin que sepas en qué máquina exacta.

## La nube que ya usas
| Servicio | Lo que hace la nube |
|---|---|
| Correo web | tus correos viven en servidores del proveedor |
| Respaldo de fotos del celular | tus fotos se copian a centros de datos |
| Documentos en línea | el documento y el programa están en la nube; tú solo usas el navegador |
| Música y series | el contenido está en servidores y CDN (M16) |
| Mensajería | los mensajes pasan (y a veces se guardan) en servidores |
| Asistentes de voz e IA | el procesamiento se hace en centros de datos (M25) |

## Lo que la nube es
- Servidores reales, en edificios reales, con energía, agua y personas que los cuidan.
- Un **servicio**: alguien más compra, instala, mantiene y protege el hardware.
- Algo que se paga (con dinero, con publicidad o con tus datos), aunque parezca gratis.

## Lo que la nube no es
- No es un lugar en el cielo ni algo inmaterial.
- No es «automáticamente segura» ni «automáticamente insegura»: depende del servicio y de cómo lo uses.
- No es un **respaldo** por sí sola (lección 12.4).
- No es «para siempre»: los servicios cierran, cambian sus condiciones o pueden **cerrar tu cuenta**.

## Ventaja clave
Tus archivos están disponibles **desde cualquier aparato**, y si pierdes o se rompe tu celular, **no** pierdes lo que estaba en la nube.`,
      ej: { tit: "Seguir una foto «a la nube»", txt: `Tomas una foto y tu celular la respalda:
1. La app de fotos la comprime y la envía por wifi, cifrada con HTTPS.
2. Llega a un servidor del servicio de nube en un centro de datos (quizá en otro país).
3. El servicio la guarda en **varios discos** y, a menudo, en **otro centro de datos** más.
4. Cuando la abres desde la computadora, el navegador la pide a ese servicio, que puede entregarla desde una CDN cercana.` },
      vida: "Haz una lista de los servicios de nube que usas sin pensarlo (correo, fotos, música, documentos, mensajería). ¿Sabes en qué empresa y, aproximadamente, en qué región están tus datos?",
      err: ["Pensar que la nube es algo inmaterial o que está «en el cielo».", "Creer que lo que está en la nube está respaldado para siempre.", "Pensar que los servicios gratuitos no cobran nada: a veces el pago es con publicidad o datos."],
      ejer: [["Explica la nube en una frase.", "Usar almacenamiento, programas y cómputo en servidores de otra empresa a través de internet."], ["¿De dónde viene el nombre «nube»?", "De los diagramas de red donde internet se dibujaba como una nube para ocultar su complejidad."], ["Nombra tres servicios de nube que uses.", "Por ejemplo: correo web, respaldo de fotos, documentos en línea, música o series en streaming, mensajería."]],
      quiz: [
        { t: "om", p: "¿Dónde están físicamente tus archivos «en la nube»?", o: ["En servidores dentro de centros de datos", "En el cielo", "En tu router", "En ningún lado"], c: 0, e: "La nube es la computadora de otra persona." },
        { t: "vf", p: "La nube es automáticamente un respaldo seguro de todo lo que guardas.", c: false, e: "Depende de cómo funcione el servicio; sincronizar no es respaldar." },
        { t: "om", p: "¿Cuál es una ventaja clave de la nube?", o: ["Acceso a tus archivos desde cualquier aparato", "No necesita internet nunca", "Es siempre gratis", "Nunca cambia sus condiciones"], c: 0, e: "Y no los pierdes si se rompe tu celular." },
        { t: "om", p: "¿Por qué se le llamó «nube»?", o: ["Por cómo se dibujaba internet en los diagramas", "Porque usa satélites", "Por el clima", "Porque es blanca"], c: 0, e: "Una nube ocultaba los detalles de la red." },
        { t: "om", p: "¿Cuál de estos es un riesgo de la nube?", o: ["Que el servicio cierre o cierre tu cuenta", "Que tus archivos se vuelvan más pesados", "Que tu celular se haga más lento por tenerla", "Ninguno"], c: 0, e: "Por eso conviene tener otras copias." }
      ],
      res: ["La nube es usar servidores de otra empresa por internet.", "«La computadora de otra persona», en centros de datos reales.", "La usas en correo, fotos, documentos, música y mensajería.", "No es inmaterial, ni automáticamente segura, ni un respaldo garantizado.", "Su gran ventaja: acceso desde cualquier aparato."]
    },
    {
      id: "12-2", e: true, t: "Guardar archivos en la nube", d: "Drive, OneDrive, iCloud, Dropbox y alternativas; espacio y planes.", min: 35,
      preg: "Te llega el aviso «tu almacenamiento está casi lleno». ¿Pagas más espacio, borras cosas o cambias de servicio?",
      obj: ["Comparar servicios de almacenamiento en la nube.", "Administrar el espacio disponible.", "Elegir un servicio según tus necesidades."],
      txt: `Los servicios de **almacenamiento en la nube** te dan un espacio en sus servidores para guardar archivos y acceder a ellos desde cualquier aparato.

## Los más usados
| Servicio | De quién | Cuenta gratuita {dato} (2025) | Notas |
|---|---|---|---|
| **Google Drive** | Google | 15 GB compartidos con Gmail y Fotos | se integra con Android y los documentos de Google |
| **OneDrive** | Microsoft | 5 GB | se integra con Windows y Office |
| **iCloud** | Apple | 5 GB | respalda iPhone y se integra con Mac |
| **Dropbox** | Dropbox | 2 GB | pionero de la sincronización (2008) |
| Otros | varias empresas | variable | algunos se enfocan en privacidad con **cifrado de extremo a extremo** |

Las cantidades gratuitas y los precios **cambian** con frecuencia: revísalos en el sitio oficial.

## Cómo se acaba el espacio
Lo que más ocupa casi siempre:
1. **Videos** del celular (un minuto en 4K puede pesar 350 MB, lección 3.2).
2. **Fotos** respaldadas automáticamente, incluidas capturas de pantalla y fotos repetidas.
3. **Archivos adjuntos** del correo (en servicios donde el correo comparte el espacio).
4. **Respaldos** de celulares viejos que ya no usas.

## Cómo liberar espacio
- Usa la herramienta de **administración de almacenamiento** del servicio: muestra los archivos más grandes.
- Borra videos largos que no necesites, capturas de pantalla viejas y fotos repetidas.
- Elimina **respaldos de aparatos** que ya no tienes.
- Revisa la **papelera**: en muchos servicios, lo borrado sigue ocupando espacio hasta que vacías la papelera (o pasan 30 días).
- Considera guardar videos grandes en un **disco externo** (que además sirve de respaldo).

## ¿Pagar más espacio?
Puede valer la pena, pero antes pregúntate:
- ¿Cuánto espacio necesito de verdad (calcula con [H8](#/herramienta/H8))?
- ¿Ya pago otro servicio que incluye espacio (por ejemplo, con una suscripción familiar)?
- ¿El plan permite compartir con mi familia?

## Elegir un servicio
Piensa en: con qué aparatos lo usarás, cuánto espacio necesitas, cuánto cuesta, si te importa la **privacidad** (cifrado de extremo a extremo) y si es fácil **sacar** tus archivos si decides irte.`,
      ej: { tit: "¿Qué llenó los 15 GB?", txt: `El administrador de almacenamiento muestra:
- Fotos y videos: 11,2 GB (de ellos, 6 GB son 40 videos largos de un viaje).
- Correo: 2,3 GB (correos con adjuntos de años atrás).
- Documentos: 1,1 GB.
- Papelera: 0,4 GB.

**Plan:** pasar los videos del viaje a un disco externo (y dejar una copia en la nube solo de los mejores), borrar correos con adjuntos grandes y vaciar la papelera. Resultado: 8 GB libres sin pagar.` },
      herr: "H8",
      vida: "Abre el administrador de almacenamiento de tu servicio de nube y mira qué ocupa más. Probablemente sean videos.",
      err: ["Pagar más espacio sin revisar qué lo está llenando.", "Olvidar vaciar la papelera de la nube.", "Elegir un servicio sin pensar cómo sacarás tus archivos si quieres cambiarte."],
      ejer: [["¿Qué suele ocupar más espacio en la nube?", "Los videos del celular."], ["Menciona tres formas de liberar espacio.", "Borrar videos largos innecesarios, eliminar respaldos de aparatos viejos, vaciar la papelera, borrar correos con adjuntos grandes, pasar archivos a un disco externo."], ["¿Qué criterios usarías para elegir un servicio de nube?", "Compatibilidad con tus aparatos, espacio, precio, privacidad y facilidad para sacar tus archivos."]],
      quiz: [
        { t: "om", p: "¿Qué suele llenar más rápido el almacenamiento en la nube?", o: ["Videos", "Contactos", "Notas de texto", "Contraseñas"], c: 0, e: "Los videos pesan muchísimo." },
        { t: "vf", p: "En muchos servicios, los archivos en la papelera siguen ocupando espacio.", c: true, e: "Hasta que vacías la papelera o pasan unos días." },
        { t: "om", p: "Antes de pagar más espacio, ¿qué conviene hacer?", o: ["Revisar qué ocupa el espacio y liberar lo innecesario", "Borrar todo", "Crear otra cuenta con otro correo cada mes", "Nada"], c: 0, e: "A menudo se libera mucho espacio." },
        { t: "om", p: "¿Qué característica protege más la privacidad de tus archivos en la nube?", o: ["Cifrado de extremo a extremo", "Un logo bonito", "Más espacio gratis", "Que sea muy conocido"], c: 0, e: "Así ni el proveedor puede leer tus archivos." },
        { t: "om", p: "¿Qué servicio de nube se integra con iPhone y Mac?", o: ["iCloud", "OneDrive", "Ninguno", "LoRa"], c: 0, e: "Es el de Apple." }
      ],
      res: ["Los servicios de nube dan espacio para guardar y acceder a archivos.", "Drive, OneDrive, iCloud y Dropbox son los más usados (precios cambian).", "Los videos son lo que más ocupa.", "Revisa, borra y vacía la papelera antes de pagar más.", "Elige pensando en aparatos, precio, privacidad y salida."]
    },
    {
      id: "12-3", e: true, t: "Sincronización", d: "El mismo archivo en varios aparatos; conflictos de versiones.", min: 30,
      preg: "Editas un documento en la computadora y, al abrirlo en el celular, ya tiene los cambios. ¿Cómo «se entera» el celular?",
      obj: ["Explicar cómo funciona la sincronización.", "Identificar qué es un conflicto de versiones y cómo evitarlo.", "Distinguir la edición en tiempo real de la sincronización de archivos."],
      txt: `**Sincronizar** es mantener **la misma versión** de tus archivos en **varios aparatos** y en la nube. Cuando cambias un archivo en un lugar, el cambio se **copia** a los demás.

## Cómo funciona
1. Un programa de sincronización en cada aparato vigila una carpeta.
2. Cuando detecta un cambio, **sube** el archivo nuevo (o solo la parte que cambió) a la nube.
3. La nube **avisa** a tus otros aparatos, que **descargan** el cambio.
4. Si un aparato está sin conexión, se pone al día en cuanto vuelve a conectarse.

Muchos servicios no descargan todo a cada aparato: muestran el archivo y lo bajan **solo cuando lo abres** (archivos «a petición»), para ahorrar espacio.

## Conflictos de versiones
¿Qué pasa si editas el mismo archivo en **dos aparatos a la vez**, sin conexión, y luego ambos se conectan? La nube no sabe cuál versión es la buena. Normalmente guarda **las dos**, y una aparece con un nombre como \`informe (copia en conflicto de Laptop).docx\`. Tendrás que revisarlas y unir los cambios a mano.

Para evitarlo:
- Cierra el archivo en un aparato antes de abrirlo en otro.
- Espera a que termine de sincronizar (el ícono suele mostrar una ✓).
- Para trabajar varias personas, usa **edición en tiempo real**.

## Edición en tiempo real
En los documentos en línea (procesadores de texto y hojas de cálculo en el navegador) varias personas escriben **a la vez** y ven los cambios de las demás al instante, con sus cursores de colores. Aquí no se sincronizan archivos completos: cada pequeño cambio (una letra, una celda) se envía al servidor, que lo combina y lo reparte. No hay conflictos de copias, y el servicio guarda un **historial de versiones**.

## Ojo: sincronizar no es respaldar
Si borras un archivo, el borrado **también se sincroniza** y desaparece de todos lados. Si un virus cifra tus archivos, los archivos cifrados **también se suben**. Por eso la sincronización **no reemplaza** a un respaldo (siguiente lección). Muchos servicios guardan versiones anteriores o una papelera por unos días, lo que ayuda, pero tiene límites.`,
      ej: { tit: "Un conflicto típico", txt: `- 10:00, en el autobús (sin internet), cambias la diapositiva 3 de una presentación en tu tableta.
- 10:15, en la escuela, tu compañera cambia la diapositiva 5 del mismo archivo en la computadora del salón, que está sincronizada.
- 11:00, tu tableta se conecta: la nube detecta dos versiones distintas.
- Resultado: dos archivos, \`presentacion.pptx\` y \`presentacion (copia en conflicto).pptx\`. Hay que unir los cambios a mano. Con edición en tiempo real en línea, esto no habría pasado.` },
      sim: "S16",
      vida: "Fíjate en el ícono del programa de sincronización de tu computadora o celular: aprende a reconocer cuándo está «al día» (✓) y cuándo está subiendo cambios.",
      err: ["Pensar que sincronizar equivale a respaldar.", "Editar el mismo archivo en dos aparatos sin conexión.", "Apagar la computadora antes de que termine de sincronizar."],
      ejer: [["¿Qué es sincronizar?", "Mantener la misma versión de los archivos en varios aparatos y en la nube, copiando cada cambio."], ["¿Cuándo se produce un conflicto de versiones?", "Cuando el mismo archivo se modifica en dos lugares antes de que se sincronicen entre sí."], ["¿Por qué la sincronización no es un respaldo?", "Porque los borrados y los daños (como los de un ransomware) también se sincronizan."]],
      quiz: [
        { t: "om", p: "¿Qué hace la sincronización?", o: ["Mantiene la misma versión de tus archivos en todos tus aparatos", "Borra archivos viejos", "Cifra tu celular", "Acelera el wifi"], c: 0, e: "Copia cada cambio a los demás aparatos." },
        { t: "om", p: "¿Qué causa una «copia en conflicto»?", o: ["Editar el mismo archivo en dos aparatos antes de que se sincronicen", "Tener poco espacio", "Usar wifi", "Un virus siempre"], c: 0, e: "La nube guarda ambas versiones." },
        { t: "vf", p: "Si borras un archivo de una carpeta sincronizada, se borra también en tus otros aparatos.", c: true, e: "Por eso no es un respaldo." },
        { t: "om", p: "¿Qué evita los conflictos cuando varias personas trabajan a la vez?", o: ["La edición en tiempo real en línea", "Enviar el archivo por correo", "Imprimirlo", "Apagar el wifi"], c: 0, e: "Cada cambio se combina en el servidor." },
        { t: "om", p: "¿Qué son los archivos «a petición»?", o: ["Archivos que se ven en el aparato pero se descargan solo al abrirlos", "Archivos pedidos por la policía", "Archivos borrados", "Archivos de música"], c: 0, e: "Ahorran espacio en el aparato." }
      ],
      res: ["Sincronizar copia cada cambio a todos tus aparatos y a la nube.", "Editar sin conexión en dos lugares crea conflictos de versiones.", "La edición en tiempo real evita conflictos y guarda historial.", "Los archivos «a petición» ahorran espacio.", "Sincronizar no es respaldar: los borrados también se copian."]
    },
    {
      id: "12-4", e: true, t: "Respaldos: la regla 3-2-1", d: "Sincronizar no es respaldar; respaldo del celular y de la computadora.", min: 40,
      preg: "Si mañana se te cae el celular al agua, ¿qué perderías para siempre?",
      obj: ["Distinguir un respaldo de la sincronización.", "Aplicar la regla 3-2-1.", "Configurar y comprobar respaldos del celular y la computadora."],
      txt: `Un **respaldo** (o copia de seguridad, *backup*) es una **copia independiente** de tus datos que te permite **recuperarlos** si el original se pierde, se daña, se borra por error o lo secuestra un ransomware.

## Por qué pierdes datos
- El aparato se **pierde**, se **rompe** o te lo **roban**.
- Un disco **falla** (todos fallan tarde o temprano).
- **Borras algo por error** (y el borrado se sincroniza).
- Un **ransomware** cifra tus archivos (lección 20.4).
- Una cuenta en la nube **se cierra** o la **roban**.

## La regla 3-2-1
Es la regla de oro de los respaldos:
- **3 copias** de tus datos (el original y dos respaldos).
- En **2 tipos de soporte** distintos (por ejemplo, la computadora y un disco externo; o el celular y la nube).
- **1 copia fuera de casa** (en la nube o en casa de un familiar), por si hay robo, incendio o inundación.

Hoy se recomienda además que **una copia esté desconectada** o sea **inmutable** (que no se pueda modificar), para que un ransomware no la alcance (lección 23.7).

## Sincronización contra respaldo
| | Sincronización | Respaldo |
|---|---|---|
| Copia los cambios al instante | sí | cada cierto tiempo |
| Copia los borrados y los daños | **sí** | no (conserva versiones anteriores) |
| Te protege de borrar algo por error | poco (papelera) | **sí** |
| Te protege del ransomware | no | **sí**, si la copia está aislada |

## Respaldo del celular
- **Android:** respaldo de Google (aplicaciones, ajustes, mensajes) y de fotos en el servicio de nube que elijas.
- **iPhone:** respaldo de iCloud o respaldo en la computadora.
- Además, una copia de las **fotos** en otro lugar (disco externo o computadora).
- Las apps de **mensajería** tienen su propio respaldo de chats: actívalo.

## Respaldo de la computadora
- Herramientas incluidas en el sistema (Historial de archivos en Windows, Time Machine en Mac) con un **disco externo**.
- Un servicio de respaldo en la nube que guarde **versiones**.

## Un respaldo que no se prueba no es un respaldo
Al menos una vez, **intenta recuperar** un archivo de tu respaldo. Muchas personas descubren que su respaldo no funcionaba justo el día que lo necesitaban.`,
      ej: { tit: "Un plan 3-2-1 para una familia", txt: `- **Copia 1:** las fotos en los celulares y en la computadora (original).
- **Copia 2:** respaldo automático en la nube (soporte distinto, fuera de casa ✓).
- **Copia 3:** cada mes, copia de todo a un **disco externo** que se desconecta y se guarda en un cajón (soporte distinto, desconectado ✓).

3 copias ✓, 2 soportes ✓, 1 fuera de casa ✓, 1 desconectada ✓. Revisa tu caso con la herramienta de abajo.` },
      herr: "H8",
      vida: "Hoy mismo revisa: ¿está activado el respaldo de tu celular? ¿Cuándo fue el último? (Ajustes → Respaldo o Copia de seguridad.)",
      err: ["Creer que tener los archivos sincronizados es tener respaldo.", "Tener el único respaldo conectado todo el tiempo a la computadora (un ransomware puede cifrarlo).", "Nunca probar recuperar un archivo del respaldo."],
      ejer: [["Explica la regla 3-2-1.", "3 copias de los datos, en 2 tipos de soporte distintos, con 1 copia fuera de casa."], ["¿Por qué conviene una copia desconectada?", "Para que un ransomware o un borrado sincronizado no la alcance."], ["Tus fotos están solo en tu celular y sincronizadas en una nube. ¿Cumples 3-2-1?", "No del todo: tienes 2 copias; falta una tercera (por ejemplo, en un disco externo), idealmente desconectada."]],
      quiz: [
        { t: "om", p: "¿Qué dice la regla 3-2-1?", o: ["3 copias, 2 soportes distintos, 1 fuera de casa", "3 contraseñas, 2 correos, 1 celular", "3 nubes, 2 discos, 1 USB obligatorios", "3 días, 2 horas, 1 minuto"], c: 0, e: "Es la regla de oro de los respaldos.", crit: true },
        { t: "vf", p: "La sincronización protege contra el ransomware.", c: false, e: "Los archivos cifrados también se sincronizan." },
        { t: "om", p: "¿Por qué hay que probar un respaldo?", o: ["Para comprobar que realmente se pueden recuperar los archivos", "Para gastar espacio", "Porque lo exige la ley", "No hace falta"], c: 0, e: "Un respaldo que no se prueba no es confiable." },
        { t: "om", p: "¿Qué copia protege contra un robo o incendio en tu casa?", o: ["La que está fuera de casa", "La que está en la misma computadora", "Ninguna", "La de la papelera"], c: 0, e: "Por eso el «1» de la regla." },
        { t: "om", p: "¿Qué ventaja tiene un respaldo con versiones?", o: ["Permite recuperar cómo estaba un archivo antes de un error", "Ocupa menos espacio", "No necesita internet", "Cifra el celular"], c: 0, e: "Puedes volver atrás en el tiempo." }
      ],
      res: ["Un respaldo es una copia independiente para recuperar tus datos.", "Regla 3-2-1: 3 copias, 2 soportes, 1 fuera de casa.", "Mejor aún: 1 copia desconectada o inmutable.", "Sincronizar no es respaldar.", "Prueba recuperar un archivo de tu respaldo."]
    },
    {
      id: "12-5", t: "Apps en la nube", d: "Documentos en línea, fotos, correo web y colaboración en tiempo real.", min: 30,
      preg: "Escribes un trabajo en un procesador de textos dentro del navegador, sin haber instalado nada. ¿Dónde está el programa?",
      obj: ["Explicar cómo funcionan las aplicaciones que corren en la nube.", "Identificar ventajas de la colaboración en línea.", "Reconocer sus limitaciones, como el uso sin conexión."],
      txt: `Muchas aplicaciones ya no se instalan: se usan **desde el navegador** o desde una app ligera, y el trabajo pesado y los archivos están **en la nube**. Es un ejemplo de **software como servicio** (SaaS, lección 13.5).

## Ejemplos
- **Ofimática en línea:** procesadores de texto, hojas de cálculo y presentaciones en el navegador.
- **Correo web:** leer y escribir correos sin un programa instalado.
- **Fotos:** organizar, buscar («playa», «perro») y editar fotos que están en la nube.
- **Diseño:** editores de imágenes y presentaciones en línea.
- **Mapas, traductores, videollamadas…**

## ¿Dónde está el programa?
Una parte se descarga a tu navegador cada vez que abres la página (HTML, CSS y JavaScript, M18) y se ejecuta en tu aparato. Otra parte corre en los **servidores**: guarda los cambios, busca, convierte formatos o reconoce caras en las fotos. Tu aparato y la nube **colaboran**.

## Ventajas
1. **Nada que instalar ni actualizar:** siempre tienes la última versión.
2. **Desde cualquier aparato:** empiezas en la escuela y terminas en casa.
3. **Colaboración en tiempo real:** varias personas en el mismo documento, con comentarios y sugerencias.
4. **Historial de versiones:** puedes volver a cómo estaba ayer.
5. **Guardado automático:** no pierdes el trabajo si se apaga la computadora.

## Limitaciones
- **Dependes de internet.** Algunas permiten un **modo sin conexión** que hay que activar con anticipación; luego sincronizan al volver.
- **Dependes del proveedor:** si cambia el precio, las funciones o cierra tu cuenta, te afecta.
- **Privacidad:** tus documentos están en servidores de otra empresa; revisa la configuración y qué datos usa (lección 12.7).
- **Formatos:** al descargar a otro formato a veces se pierde el diseño.

## Compartir y permisos
Al compartir un documento en línea puedes dar permiso para:
- **Ver** solamente.
- **Comentar** (sugerir sin cambiar).
- **Editar.**
Elige el mínimo necesario. Y recuerda revisar a quién le diste acceso cuando el proyecto termine.`,
      ej: { tit: "Un trabajo en equipo sin «versión_final_final2.docx»", txt: `Cuatro estudiantes hacen un reporte:
- Uno crea el documento en línea y lo comparte con los otros tres con permiso de **edición**, y con la maestra con permiso de **comentar**.
- Cada quien escribe su sección a la vez; ven los cursores de los demás.
- La maestra deja comentarios; ellos los resuelven.
- Si alguien borra un párrafo por error, lo recuperan del **historial de versiones**.
Nada de enviar archivos por correo con nombres como «version_final_AHORA_SI.docx».` },
      vida: "Si vas a viajar o a estar sin internet, activa el modo sin conexión de tus documentos en línea antes de salir.",
      err: ["Pensar que lo que está en el navegador no está guardado: suele guardarse automáticamente.", "Compartir con permiso de edición cuando bastaba con ver.", "Contar con una app en línea para un examen en un lugar sin internet."],
      ejer: [["Menciona tres ventajas de las apps en la nube.", "Nada que instalar, acceso desde cualquier aparato, colaboración en tiempo real, historial de versiones y guardado automático."], ["¿Qué tres niveles de permiso suelen existir al compartir un documento?", "Ver, comentar y editar."], ["¿Qué hacer si sabes que estarás sin internet?", "Activar con anticipación el modo sin conexión del servicio."]],
      quiz: [
        { t: "om", p: "¿Qué modelo de nube es un procesador de textos en el navegador?", o: ["SaaS (software como servicio)", "IaaS", "Un servidor casero", "Un cable de red"], c: 0, e: "Usas la aplicación lista por internet." },
        { t: "om", p: "¿Qué permite el historial de versiones?", o: ["Volver a cómo estaba un documento antes", "Borrar el documento", "Imprimir más rápido", "Usar menos internet"], c: 0, e: "Útil si alguien borra algo por error." },
        { t: "vf", p: "Las apps en la nube siempre funcionan sin internet sin preparar nada.", c: false, e: "Algunas tienen modo sin conexión, pero hay que activarlo antes." },
        { t: "om", p: "¿Qué permiso darías a un maestro que solo debe dejar observaciones?", o: ["Comentar", "Editar", "Ser propietario", "Ninguno"], c: 0, e: "El mínimo necesario." },
        { t: "om", p: "¿Dónde se ejecuta una app en la nube?", o: ["Una parte en tu navegador y otra en los servidores", "Solo en tu celular", "Solo en un satélite", "En el router"], c: 0, e: "Colaboran tu aparato y la nube." }
      ],
      res: ["Muchas apps se usan desde el navegador: el trabajo y los archivos están en la nube.", "Ventajas: nada que instalar, acceso desde cualquier lugar, colaboración y versiones.", "Limitaciones: dependencia de internet y del proveedor, privacidad.", "Activa el modo sin conexión antes de quedarte sin internet.", "Comparte con el mínimo permiso necesario."]
    },
    {
      id: "12-6", t: "Ventajas y riesgos", d: "Acceso, costo, dependencia, caídas y cuentas cerradas.", min: 35,
      preg: "Si tu servicio de nube decidiera cerrar mañana o bloqueara tu cuenta por error, ¿qué perderías?",
      obj: ["Analizar las ventajas de usar la nube.", "Identificar los riesgos de depender de un servicio de nube.", "Proponer medidas para reducir esos riesgos."],
      txt: `La nube resuelve muchos problemas, pero también crea **dependencias**. Conviene usarla con los ojos abiertos.

## Ventajas
| Ventaja | Ejemplo |
|---|---|
| **Acceso desde cualquier lugar** | ves tus fotos desde el celular de un amigo |
| **Protección ante pérdida del aparato** | se rompe el celular y tus contactos y fotos siguen ahí |
| **Sin mantenimiento** | no tienes que cambiar discos ni actualizar servidores |
| **Seguridad profesional** | los centros de datos tienen protección que tu casa no tiene |
| **Colaboración** | documentos compartidos en tiempo real |
| **Costo bajo o gratis** para empezar | 5–15 GB sin pagar |

## Riesgos
1. **Caídas del servicio:** si el proveedor falla, no puedes acceder durante horas (lección 11.5).
2. **Sin internet, sin datos:** si dependes solo de la nube y no hay conexión, no hay acceso.
3. **Cierre o bloqueo de la cuenta:** por un error, por un supuesto incumplimiento de las reglas o por un robo de la cuenta. Recuperarla puede ser muy difícil.
4. **Cambios de precio y condiciones:** el espacio gratuito puede reducirse o el precio subir.
5. **El servicio cierra:** ha pasado con varios servicios a lo largo de los años.
6. **Privacidad:** la empresa (o quien hackee la cuenta) podría acceder a tus archivos (lección 12.7).
7. **Dependencia (*lock-in*):** cuanto más usas un servicio, más difícil es irte (formatos propios, miles de archivos).

## Cómo reducir los riesgos
- Ten **otra copia** fuera de ese servicio (regla 3-2-1).
- **Protege tu cuenta:** contraseña única y **verificación en dos pasos** (lección 22.4); mantén al día tus datos de recuperación.
- **Exporta** de vez en cuando tus datos: muchos servicios tienen una opción para **descargar todo** (fotos, correos, documentos).
- Prefiere **formatos abiertos** (PDF, JPG, DOCX, ODT) que puedas abrir con otros programas.
- Activa el **modo sin conexión** de lo que necesites siempre.

## Un equilibrio
La pregunta no es «nube sí o no», sino **qué** poner en la nube, **en qué servicio** y **con qué copias**. Para la mayoría de las personas, la nube con un respaldo adicional es mucho más segura que tener todo en un solo celular.`,
      ej: { tit: "Una cuenta bloqueada", txt: `Una fotógrafa guardaba 10 años de trabajo en una sola cuenta de nube. Un día, la cuenta fue bloqueada por un aviso automático equivocado. Tardó semanas en recuperarla. Desde entonces:
- Exporta su archivo completo cada tres meses a dos discos externos.
- Tiene la verificación en dos pasos y un correo de recuperación actualizado.
- Usa la nube para trabajar y compartir, pero ya no como **única** copia.` },
      vida: "Busca en tu servicio de nube la opción para «descargar tus datos» o «exportar». Aunque no la uses hoy, saber dónde está te da tranquilidad.",
      err: ["Tener una sola copia de todo en una sola cuenta de nube.", "No proteger la cuenta con verificación en dos pasos.", "Pensar que los servicios grandes nunca cierran ni cambian sus condiciones."],
      ejer: [["Menciona tres ventajas y tres riesgos de la nube.", "Ventajas: acceso desde cualquier lugar, protección ante pérdida del aparato, sin mantenimiento. Riesgos: caídas, cierre o bloqueo de cuenta, cambios de precio, privacidad, dependencia."], ["¿Qué es el lock-in o dependencia?", "La dificultad de cambiarse de servicio por la cantidad de datos y formatos propios."], ["Da dos medidas para reducir los riesgos.", "Tener otra copia fuera del servicio y proteger la cuenta con verificación en dos pasos (también exportar datos y usar formatos abiertos)."]],
      quiz: [
        { t: "om", p: "¿Cuál es un riesgo de tener todo en una sola cuenta de nube?", o: ["Que un bloqueo de la cuenta te deje sin acceso", "Que tu celular pese más", "Que se descarguen virus siempre", "Ninguno"], c: 0, e: "Por eso conviene otra copia." },
        { t: "vf", p: "Exportar tus datos de vez en cuando reduce tu dependencia de un servicio.", c: true, e: "Así tienes una copia propia." },
        { t: "om", p: "¿Qué medida protege mejor tu cuenta de nube contra robos?", o: ["Verificación en dos pasos", "Un nombre de usuario largo", "Usar la misma contraseña en todo", "Desactivar las alertas"], c: 0, e: "Y una contraseña única." },
        { t: "om", p: "¿Por qué conviene usar formatos abiertos?", o: ["Porque se pueden abrir con otros programas si cambias de servicio", "Porque pesan más", "Porque son de pago", "No conviene"], c: 0, e: "Reducen la dependencia." },
        { t: "om", p: "¿Cuál es una ventaja de la nube frente a tener todo solo en el celular?", o: ["Si se rompe el celular, no pierdes tus datos", "No necesitas contraseña", "Nunca hay caídas", "Es más privado siempre"], c: 0, e: "Pero no basta como única copia." }
      ],
      res: ["Ventajas: acceso, protección ante pérdida, sin mantenimiento, colaboración.", "Riesgos: caídas, bloqueos, cierres, cambios de precio, privacidad, dependencia.", "Ten otra copia fuera del servicio.", "Protege la cuenta con 2FA y datos de recuperación.", "Exporta tus datos y usa formatos abiertos."]
    },
    {
      id: "12-7", t: "Privacidad en la nube", d: "Quién puede ver tus archivos; cifrado; compartir con enlaces.", min: 35,
      preg: "La empresa que guarda tus fotos, ¿puede verlas? ¿Y alguien que tenga el enlace que compartiste hace dos años?",
      obj: ["Identificar quién puede acceder a tus archivos en la nube.", "Distinguir los tipos de cifrado que usan los servicios.", "Compartir archivos de forma segura."],
      txt: `Guardar algo en la nube significa confiarlo a **otra empresa**. ¿Quién puede ver tus archivos?

## Quién podría acceder
1. **Tú**, desde tus aparatos.
2. **Las personas con las que compartiste**, y cualquiera a quien ellas reenvíen el enlace (si es «cualquiera con el enlace»).
3. **El proveedor**: técnicamente puede acceder si tiene las claves de cifrado. Normalmente lo hace de forma **automática** (para buscar «playa» en tus fotos, detectar virus o contenido ilegal) y sus políticas limitan el acceso de empleados.
4. **Autoridades**, con una orden legal según las leyes del país donde opera el proveedor.
5. **Atacantes** que roben tu contraseña o hackeen el servicio.

## Tres niveles de cifrado
| Tipo | Qué protege | ¿Puede leer el proveedor? |
|---|---|---|
| **En tránsito** (HTTPS) | mientras viaja por internet | sí |
| **En reposo** | los discos del centro de datos (si alguien roba un disco) | sí, el proveedor tiene las claves |
| **De extremo a extremo** (o «conocimiento cero») | todo: solo tú tienes la clave | **no** |

La mayoría de los servicios populares usan los dos primeros. Algunos ofrecen **cifrado de extremo a extremo** como opción (por ejemplo, la «protección de datos avanzada» de algunos servicios) o como característica principal. La contraparte: si pierdes tu clave, **nadie** puede recuperar tus archivos.

## Compartir con cuidado
- **«Cualquiera con el enlace»:** cómodo, pero el enlace puede reenviarse, publicarse o filtrarse. Úsalo solo para cosas no sensibles.
- **Personas específicas:** solo las cuentas que elijas pueden abrirlo. Mejor para documentos privados.
- **Fecha de vencimiento** y **contraseña** en el enlace, si el servicio lo permite.
- **Revisa** periódicamente qué tienes compartido y deja de compartir lo que ya no haga falta.

## Lo que no deberías subir sin pensarlo
Copias de identificaciones, pasaportes, estados de cuenta, contraseñas en un archivo de texto o fotos íntimas. Si necesitas guardarlas, usa un servicio con cifrado de extremo a extremo o una **carpeta cifrada**, y protege la cuenta con verificación en dos pasos.

## Lee las condiciones (aunque sea lo principal)
Busca en la política de privacidad: ¿usan mis archivos para publicidad o para entrenar inteligencia artificial? ¿En qué país se guardan? ¿Cómo borro todo? (lección 23.5).`,
      ej: { tit: "Un enlace olvidado", txt: `Un estudiante compartió en 2023 una carpeta con «cualquiera con el enlace» para un trabajo en equipo. En la carpeta, después, guardó fotos de su credencial y de su pasaporte para un trámite. El enlace seguía activo y estaba en el chat del grupo de clase de 40 personas. **Solución:** revisar los elementos compartidos, cambiar la carpeta a «solo personas específicas» y mover los documentos personales a una carpeta privada (mejor aún, cifrada).` },
      vida: "Entra hoy al apartado «Compartido» de tu servicio de nube y revisa qué carpetas tienen acceso por enlace. Quita las que ya no necesites.",
      err: ["Pensar que «cualquiera con el enlace» es privado porque el enlace es largo.", "Guardar copias de identificaciones o contraseñas en carpetas compartidas.", "Creer que el proveedor no puede ver nada aunque no haya cifrado de extremo a extremo."],
      ejer: [["¿Qué diferencia hay entre cifrado en reposo y de extremo a extremo?", "En reposo, el proveedor tiene las claves y puede leer los archivos; de extremo a extremo, solo tú tienes la clave."], ["¿Cuándo usarías «cualquiera con el enlace»?", "Para contenido no sensible que no importa que se reenvíe, como un cartel de un evento público."], ["¿Qué desventaja tiene el cifrado de extremo a extremo?", "Si pierdes tu clave, nadie puede recuperar tus archivos."]],
      quiz: [
        { t: "om", p: "Con cifrado de extremo a extremo, ¿quién puede leer tus archivos?", o: ["Solo tú (y quien tenga tu clave)", "El proveedor", "Cualquiera", "Nadie, ni tú"], c: 0, e: "El proveedor no tiene las claves." },
        { t: "om", p: "¿Qué opción de compartir es más privada?", o: ["Con personas específicas", "Cualquiera con el enlace", "Publicarlo en redes", "Imprimirlo"], c: 0, e: "Solo esas cuentas pueden abrirlo." },
        { t: "vf", p: "Un enlace de «cualquiera con el enlace» puede reenviarse y abrirlo cualquier persona que lo tenga.", c: true, e: "Por eso no sirve para documentos sensibles." },
        { t: "om", p: "¿Qué protege el cifrado en tránsito (HTTPS)?", o: ["Los datos mientras viajan por internet", "Los datos guardados en los discos", "Que el proveedor no pueda leer", "Tu celular si lo roban"], c: 0, e: "Solo protege el viaje." },
        { t: "om", p: "¿Qué no conviene guardar en una carpeta compartida por enlace?", o: ["Copias de identificaciones o pasaportes", "Un cartel de un evento público", "Una receta de cocina", "La foto de un paisaje"], c: 0, e: "Son datos sensibles." }
      ],
      res: ["Pueden acceder: tú, con quien compartes, el proveedor, autoridades con orden y atacantes.", "Cifrado en tránsito, en reposo y de extremo a extremo.", "Solo el de extremo a extremo impide que el proveedor lea.", "Comparte con personas específicas; revisa los enlaces viejos.", "Protege especialmente los documentos sensibles."]
    },
    {
      id: "12-8", t: "Organiza tu vida digital", d: "Carpetas, nombres, limpieza y herencia digital.", min: 35,
      preg: "Tienes 30 000 fotos, 2 000 archivos en «Descargas» y cuentas en 80 sitios. ¿Encontrarías un documento importante en 5 minutos?",
      obj: ["Aplicar un sistema sencillo de carpetas y nombres de archivo.", "Planear una limpieza digital periódica.", "Conocer las opciones de herencia digital."],
      txt: `Con tantos archivos y cuentas, el desorden digital es casi inevitable. Unos hábitos sencillos lo evitan.

## 1. Carpetas con lógica
Usa pocas carpetas principales y siempre las mismas, por ejemplo:
\`\`\`
Documentos/
  Escuela/  Trabajo/  Personal/  Trámites/
Fotos/
  2025/  2026/
Proyectos/
\`\`\`
Regla útil: no más de **tres niveles** de profundidad; si hay que abrir siete carpetas para llegar a algo, nadie lo encontrará.

## 2. Nombres que se entiendan
Un buen nombre de archivo dice **qué es** y **cuándo**:
- ✗ \`documento1.pdf\`, \`final_FINAL2.docx\`, \`IMG_4823.jpg\`
- ✓ \`2026-03-15_recibo-luz.pdf\`, \`2026-05_tarea-historia-revolucion.docx\`

Poner la fecha al inicio en formato **año-mes-día** hace que los archivos se ordenen solos cronológicamente. Evita caracteres raros (\`/ \\ : * ?\`) que algunos sistemas no aceptan.

## 3. Limpieza periódica
Una vez al mes o cada tres meses:
- Vacía **Descargas**: mueve lo importante a su carpeta y borra lo demás.
- Borra **capturas de pantalla** y fotos repetidas o borrosas.
- Revisa el **almacenamiento** de la nube (lección 12.2).
- **Desinstala apps** que no uses (y cierra las cuentas que ya no necesites).

## 4. Tus cuentas
- Haz una lista (en un **gestor de contraseñas**, lección 22.3) de tus cuentas importantes: correo, banco, nube, redes, trabajo.
- Cierra cuentas viejas que ya no uses: cada cuenta olvidada es un riesgo si hay una fuga de datos.

## 5. Herencia digital
¿Qué pasará con tus fotos, correos y cuentas si un día te pasa algo? Es un tema delicado pero importante:
- Varios servicios permiten designar **contactos de confianza** o un **administrador de la cuenta** que podrá acceder o recibir tus datos tras un periodo de inactividad.
- Algunas redes sociales permiten convertir el perfil en **conmemorativo**.
- Deja instrucciones a una persona de confianza sobre dónde están tus cosas importantes (sin escribir contraseñas en papel a la vista).
- Las leyes sobre herencia digital varían por país: en algunos ya se reconoce como parte del testamento.

## La recompensa
Un orden mínimo hace que tus **respaldos** sean más fáciles, que encuentres las cosas a tiempo y que tu vida digital sea más **segura**.`,
      ej: { tit: "Antes y después", txt: `**Antes:** «Descargas» con 2 143 archivos; el recibo para un trámite urgente se llama \`descarga (17).pdf\`.
**Después de una tarde de orden:**
- \`Documentos/Trámites/2026-01-10_recibo-luz.pdf\`
- \`Documentos/Escuela/2026-02_boleta-primer-semestre.pdf\`
- \`Fotos/2026/2026-04_viaje-oaxaca/\`
- 1 800 archivos borrados (instaladores viejos y duplicados).
Ahora encontrar el recibo toma 10 segundos.` },
      vida: "Dedica 20 minutos esta semana a vaciar tu carpeta de Descargas y a renombrar los cinco documentos más importantes con el formato año-mes-día.",
      err: ["Guardar todo en Descargas o en el escritorio.", "Usar nombres como «final_final2».", "No pensar en la herencia digital hasta que es tarde."],
      ejer: [["Renombra «IMG_2041.jpg», una foto de la boda de tu prima del 20 de junio de 2026.", "Por ejemplo: 2026-06-20_boda-prima.jpg"], ["¿Por qué conviene poner la fecha en formato año-mes-día al inicio del nombre?", "Porque así los archivos se ordenan solos cronológicamente."], ["¿Qué es la herencia digital?", "Decidir qué pasará con tus cuentas, archivos y datos si te ocurre algo, y quién podrá acceder a ellos."]],
      quiz: [
        { t: "om", p: "¿Cuál es el mejor nombre para un archivo?", o: ["documento1.pdf", "final_FINAL2.docx", "2026-03-15_recibo-luz.pdf", "asdfgh.pdf"], c: 2, e: "Dice qué es y cuándo." },
        { t: "vf", p: "Poner la fecha año-mes-día al inicio hace que los archivos se ordenen cronológicamente.", c: true, e: "El orden alfabético coincide con el cronológico." },
        { t: "om", p: "¿Por qué conviene cerrar cuentas viejas que ya no usas?", o: ["Porque cada cuenta olvidada es un riesgo en una fuga de datos", "Para ganar espacio en el celular", "Porque lo exige la ley", "No conviene"], c: 0, e: "Menos cuentas, menos riesgo." },
        { t: "om", p: "¿Qué ofrecen algunos servicios para la herencia digital?", o: ["Designar contactos de confianza o administradores de la cuenta", "Duplicar el espacio", "Borrar todo al instante", "Nada"], c: 0, e: "Acceden o reciben datos tras un periodo de inactividad." },
        { t: "om", p: "¿Cada cuánto conviene una limpieza digital?", o: ["Cada mes o cada tres meses", "Cada diez años", "Nunca", "Cada hora"], c: 0, e: "Un hábito periódico evita el desorden." }
      ],
      res: ["Usa pocas carpetas principales y no más de tres niveles.", "Nombres con fecha año-mes-día y una descripción clara.", "Limpia Descargas, capturas y apps periódicamente.", "Lleva una lista de tus cuentas y cierra las que no uses.", "Planea tu herencia digital con contactos de confianza."]
    }
  ]
});
