// M14. Correo electrónico
registrarModulo({
  id: "m14", n: 14, nivel: 5, titulo: "Correo electrónico", quizMin: 25, quizN: 15,
  objetivo: "Explicar el viaje de un correo, los protocolos que usa y cómo se combate el spam y la suplantación.",
  clave: "correo email smtp imap pop3 mx spam filtros spf dkim dmarc adjuntos cco encabezados",
  actividades: ["**Mira los encabezados de un correo tuyo:** en tu correo web, abre un mensaje y busca «Mostrar original» o «Ver encabezados». Localiza las líneas «Received» (por qué servidores pasó) y los resultados de SPF, DKIM y DMARC (guía en la lección [14.6](#/leccion/14-6)).", "Envía un correo de prueba a una cuenta tuya en otro servicio y sigue su viaje con la simulación [S18](#/simulacion/S18).", "Revisa tu carpeta de spam: encuentra un correo legítimo que haya caído ahí y uno de spam. ¿Qué señales los distinguen?"],
  sims: ["S18"], herr: [], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con preguntas de ordenar el viaje de un correo. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena el viaje de un correo.", o: ["Tu app lo envía a tu servidor de correo (SMTP)", "Tu servidor busca el registro MX del dominio destino", "Lo entrega al servidor de destino, que lo filtra", "El destinatario lo lee con IMAP o POP3"], e: "Envío, búsqueda del MX, entrega con filtro y lectura.", lec: "14-2" },
    { t: "om", p: "¿Qué campo usas para enviar un correo a muchas personas sin que vean las direcciones de las demás?", o: ["CCO (copia oculta)", "CC", "Para", "Asunto"], c: 0, e: "CCO oculta los destinatarios entre sí.", lec: "14-1" },
    { t: "rel", p: "Relaciona cada protocolo con su función.", pares: [["SMTP", "Enviar y transportar correos"], ["IMAP", "Leer correo sincronizado en varios aparatos"], ["POP3", "Descargar el correo a un solo aparato"]], e: "SMTP envía; IMAP y POP3 leen.", lec: "14-3" },
    { t: "vf", p: "El campo «De» de un correo puede falsificarse con facilidad si el dominio no tiene SPF, DKIM y DMARC.", c: true, e: "Por eso existen esas verificaciones.", lec: "14-6" }
  ],
  lecciones: [
    {
      id: "14-1", e: true, t: "Anatomía de un correo", d: "Dirección, encabezados, cuerpo, adjuntos, CC y CCO.", min: 30,
      preg: "Un correo parece solo «para quién, asunto y texto». ¿Qué más viaja escondido en cada mensaje?",
      obj: ["Identificar las partes de una dirección y de un mensaje de correo.", "Usar correctamente Para, CC y CCO.", "Reconocer que los encabezados guardan información técnica del viaje."],
      txt: `El **correo electrónico** es uno de los servicios más antiguos de internet (1971, lección 2.4) y sigue siendo la base de tu identidad digital: casi todas tus cuentas se recuperan con tu correo.

## La dirección
\`ana.lopez@ejemplo.com\`
- **ana.lopez:** el **buzón** (la parte local).
- **@:** «en».
- **ejemplo.com:** el **dominio** que administra ese correo. El DNS sabe qué servidor recibe sus mensajes (lección 14.4).

## Las partes de un mensaje
Un correo tiene dos grandes partes:
1. **Encabezados:** líneas de información como «De», «Para», «Asunto», «Fecha»… y muchas otras **técnicas** que normalmente no ves.
2. **Cuerpo:** el texto (simple o con formato HTML) y los **adjuntos**.

## Los campos que eliges
| Campo | Para qué |
|---|---|
| **Para** | destinatarios principales |
| **CC** (copia) | personas que deben estar enteradas; **todos ven** sus direcciones |
| **CCO** (copia oculta) | destinatarios que **nadie más ve**; ideal para enviar a muchas personas sin exponer sus correos |
| **Asunto** | de qué trata (claro y corto) |
| **Responder a** | a dónde irán las respuestas (puede ser distinto del remitente) |

## Los encabezados ocultos
Cada servidor por el que pasa un correo **agrega** una línea «Received» con su nombre, la hora y de quién lo recibió. También hay encabezados con el **identificador del mensaje**, el programa usado y los **resultados de verificación** (SPF, DKIM, DMARC, lección 14.6). Leerlos ayuda a detectar correos falsos.

\`\`\`
Received: from correo.ejemplo.com (198.51.100.25) by mx.destino.mx ... 10:41:03
From: Ana López <ana.lopez@ejemplo.com>
To: Luis <luis@destino.mx>
Subject: Notas de la reunión
Date: Mon, 2 Mar 2026 10:40:58 -0600
Authentication-Results: spf=pass dkim=pass dmarc=pass
\`\`\`

## El correo como identidad
Tu correo principal es la **llave maestra** de tu vida digital: quien lo controle puede usar «¿olvidaste tu contraseña?» en tus otras cuentas. Por eso merece la contraseña más fuerte y la **verificación en dos pasos** (lección 22.4).`,
      ej: { tit: "CC contra CCO en un aviso a padres de familia", txt: `Una maestra envía un aviso a 35 familias:
- **Con CC:** cada familia ve las 35 direcciones; alguien responde «a todos» y llegan 35 respuestas a todos; además, las direcciones pueden terminar en listas de spam.
- **Con CCO:** cada familia solo ve la dirección de la maestra. Las respuestas le llegan solo a ella. Mucho mejor.` },
      sim: "S18",
      vida: "Revisa la configuración de recuperación de tu correo principal: ¿tiene un número de teléfono y un correo alternativo actualizados?",
      err: ["Usar CC para enviar a muchas personas que no se conocen.", "Pensar que el campo «De» siempre dice la verdad: puede falsificarse.", "Tratar el correo principal como una cuenta cualquiera: es la llave de todas las demás."],
      ejer: [["¿Qué parte de ana.lopez@ejemplo.com es el dominio?", "ejemplo.com."], ["¿Cuándo usarías CCO?", "Para enviar a muchas personas sin que vean las direcciones de las demás."], ["¿Qué agrega cada servidor por el que pasa un correo?", "Una línea «Received» en los encabezados con su nombre, la hora y de quién lo recibió."]],
      quiz: [
        { t: "om", p: "¿Qué campo oculta los destinatarios entre sí?", o: ["CCO", "CC", "Para", "Asunto"], c: 0, e: "Copia oculta." },
        { t: "om", p: "¿Qué indica la parte después de la @?", o: ["El dominio que administra el correo", "La contraseña", "El nombre del usuario", "El asunto"], c: 0, e: "El DNS sabe qué servidor recibe sus correos." },
        { t: "vf", p: "Los encabezados de un correo muestran por qué servidores pasó.", c: true, e: "Con las líneas «Received»." },
        { t: "om", p: "¿Por qué tu correo principal es tan importante?", o: ["Porque permite recuperar casi todas tus otras cuentas", "Porque es gratis", "Porque tiene muchos colores", "No es importante"], c: 0, e: "Protégelo con 2FA." },
        { t: "om", p: "¿Qué son los encabezados?", o: ["Información técnica y de envío que viaja con el mensaje", "El texto del correo", "Las imágenes adjuntas", "La firma"], c: 0, e: "Incluyen De, Para, Asunto, Received y verificaciones." }
      ],
      res: ["Dirección = buzón @ dominio.", "Un correo tiene encabezados y cuerpo (con adjuntos).", "Para, CC (todos ven) y CCO (oculto).", "Los encabezados registran el viaje y las verificaciones.", "Tu correo principal es la llave de tus demás cuentas."]
    },
    {
      id: "14-2", e: true, t: "El viaje de un correo: SMTP", d: "De tu app a tu servidor y al servidor del destinatario.", min: 40,
      preg: "Pulsas «Enviar» y, segundos después, el correo está en el buzón de alguien en otro país, con otro proveedor. ¿Qué pasó en medio?",
      obj: ["Describir el recorrido de un correo entre servidores.", "Explicar el papel del protocolo SMTP.", "Entender por qué un correo puede retrasarse o rebotar."],
      txt: `El correo funciona como el **correo postal**: tu carta pasa por tu oficina de correos, que la envía a la oficina del destinatario, que la deja en su buzón. Los «carteros» del correo electrónico son los **servidores de correo**, y el protocolo con el que se pasan los mensajes es **SMTP** (protocolo simple de transferencia de correo, de 1982).

!!dia correo

## El recorrido
1. **Escribes y envías.** Tu app de correo (o el correo web) entrega el mensaje a **tu servidor de envío** usando SMTP (normalmente por el puerto 587, cifrado), después de comprobar tu usuario y contraseña.
2. **Tu servidor busca el destino.** Mira el dominio del destinatario (\`destino.mx\`) y pregunta al **DNS** por su registro **MX**: «¿qué servidor recibe el correo de destino.mx?» (lección 14.4).
3. **Entrega entre servidores.** Tu servidor se conecta por SMTP (puerto 25) al **servidor de recepción** del destino y le pasa el mensaje. Hoy esta conexión suele ir cifrada con TLS.
4. **Revisión.** El servidor de destino **verifica** el mensaje: ¿el remitente está autorizado (SPF, DKIM, DMARC)?, ¿parece spam?, ¿trae virus? (lecciones 14.5 y 14.6).
5. **Buzón.** Si lo acepta, lo guarda en el **buzón** del destinatario (o en la carpeta de spam).
6. **Lectura.** El destinatario lo lee con su app usando **IMAP** o **POP3**, o en el correo web (lección 14.3).

Todo suele tardar **unos segundos**.

## Una conversación SMTP (simplificada)
\`\`\`
Servidor A: HELO correo.ejemplo.com
Servidor B: 250 Hola
Servidor A: MAIL FROM:<ana.lopez@ejemplo.com>
Servidor A: RCPT TO:<luis@destino.mx>
Servidor B: 250 OK
Servidor A: DATA … (el mensaje) … .
Servidor B: 250 Aceptado
\`\`\`

## Retrasos y rebotes
- Si el servidor de destino **no responde**, el tuyo **reintenta** durante horas o días, y te avisa si no lo logra.
- Si la dirección **no existe** o el buzón está **lleno**, recibes un correo de **rebote** («Undeliverable», «no entregado») con el motivo.
- Si tu servidor está en **listas de bloqueo** por enviar spam, otros servidores pueden rechazar tus correos.

## Un detalle importante
SMTP se diseñó en una época de confianza: **no verificaba** quién enviaba. Por eso fue tan fácil falsificar remitentes y enviar spam, y por eso se agregaron después SPF, DKIM y DMARC.`,
      ej: { tit: "Leer un rebote", txt: `\`\`\`
No se pudo entregar el mensaje a luiz@destino.mx
Respuesta del servidor remoto: 550 5.1.1 El usuario no existe
\`\`\`
El código **550** indica un error permanente. «El usuario no existe»: probablemente escribiste mal la dirección («luiz» en lugar de «luis»). Corrígela y reenvía.` },
      sim: "S18",
      vida: "Si un correo «no llega», pídele a la otra persona que revise su carpeta de spam y revisa tú si recibiste un rebote con el motivo.",
      err: ["Pensar que el correo va directo de tu computadora a la del destinatario: pasa por servidores.", "Ignorar los mensajes de rebote: dicen exactamente qué falló.", "Creer que SMTP verificaba al remitente desde el principio."],
      ejer: [["¿Qué protocolo usan los servidores para pasarse los correos?", "SMTP."], ["¿Qué registro DNS consulta tu servidor para saber a dónde entregar un correo?", "El registro MX del dominio del destinatario."], ["¿Qué significa un rebote con código 550 «usuario no existe»?", "Un error permanente: la dirección no existe (probablemente está mal escrita)."]],
      quiz: [
        { t: "om", p: "¿Qué protocolo transporta los correos entre servidores?", o: ["SMTP", "IMAP", "HTTP", "FTP"], c: 0, e: "Protocolo simple de transferencia de correo." },
        { t: "om", p: "¿Qué consulta tu servidor en el DNS antes de entregar un correo?", o: ["El registro MX del dominio destino", "El registro A de tu computadora", "La hora", "El TTL"], c: 0, e: "MX dice qué servidor recibe el correo." },
        { t: "vf", p: "Si el servidor de destino no responde, el tuyo reintenta durante un tiempo.", c: true, e: "Y te avisa si no logra entregarlo." },
        { t: "om", p: "¿Qué hace el servidor de destino antes de poner el correo en el buzón?", o: ["Verifica al remitente y busca spam y virus", "Lo imprime", "Lo traduce", "Nada"], c: 0, e: "SPF, DKIM, DMARC y filtros." },
        { t: "om", p: "¿Por qué SMTP permitía falsificar remitentes con facilidad?", o: ["Porque se diseñó sin verificar quién envía", "Porque usa satélites", "Porque es de pago", "No lo permitía"], c: 0, e: "Por eso se agregaron verificaciones después." }
      ],
      res: ["El correo viaja de servidor en servidor, como el correo postal.", "SMTP transporta los mensajes; el DNS (MX) dice a dónde.", "El servidor destino verifica, filtra y guarda en el buzón.", "Si falla, se reintenta o llega un rebote con el motivo.", "SMTP nació sin verificar remitentes."]
    },
    {
      id: "14-3", t: "POP3 e IMAP", d: "Descargar o sincronizar el buzón.", min: 35,
      preg: "Lees un correo en el celular y, al abrir la computadora, aparece como «no leído». ¿Qué está mal configurado?",
      obj: ["Distinguir POP3 de IMAP.", "Elegir el protocolo adecuado según el uso.", "Reconocer que el correo web usa otro camino."],
      txt: `SMTP se encarga de **enviar** y **transportar** correos. Para **leer** tu buzón desde una app hay dos protocolos principales:

## POP3: descargar y (a veces) borrar
**POP3** (protocolo de oficina de correos, versión 3) **descarga** los correos del servidor a **un aparato**. En su forma clásica, los **borra del servidor** después de descargarlos.
- ✓ Funciona sin conexión una vez descargados; ocupa poco espacio en el servidor.
- ✗ Si usas varios aparatos, cada uno ve cosas distintas; si pierdes el aparato, pierdes los correos.
- Hoy se usa poco, salvo en casos especiales.

## IMAP: sincronizar
**IMAP** (protocolo de acceso a mensajes de internet) deja los correos **en el servidor** y **sincroniza** el estado en todos tus aparatos: leídos, carpetas, marcados, borrados.
- ✓ Lees en el celular y en la computadora aparece como leído; las carpetas son las mismas en todos lados.
- ✓ Si pierdes el aparato, el correo sigue en el servidor.
- ✗ Depende del espacio del servidor.
- Es lo **recomendado** hoy.

| | POP3 | IMAP |
|---|---|---|
| Dónde quedan los correos | en un aparato | en el servidor |
| Varios aparatos | descoordinados | sincronizados |
| Si pierdes el aparato | pierdes los correos (si no quedaron en el servidor) | no pierdes nada |
| Puerto cifrado | 995 | 993 |

## El correo web
Cuando lees en el navegador (o en la app oficial de algunos servicios), no usas IMAP ni POP3 directamente: la página o la app habla con el servidor por **HTTPS** con su propio sistema. El efecto es el de IMAP: todo está en el servidor y sincronizado.

## Configurar una app de correo
Si configuras a mano una cuenta en una app, te pedirá:
- **Servidor de entrada** (IMAP o POP3) y su puerto.
- **Servidor de salida** (SMTP) y su puerto (normalmente 587).
- Usuario, contraseña y tipo de cifrado (SSL/TLS).

Hoy casi todas las apps detectan la configuración solas, y muchos servicios piden iniciar sesión con su página (lo que permite usar verificación en dos pasos) en lugar de escribir la contraseña en la app.`,
      ej: { tit: "Arreglar los «no leídos»", txt: `Una persona configuró su correo de trabajo como **POP3** en la computadora y como **IMAP** en el celular. Resultado: la computadora descargaba (y borraba del servidor) los correos, que luego ya no aparecían en el celular. **Solución:** configurar la computadora también con **IMAP**. Ahora ambos aparatos muestran lo mismo.` },
      sim: "S18",
      vida: "Si usas una app de correo además del correo web, revisa en su configuración que la cuenta sea IMAP.",
      err: ["Configurar POP3 y usar varios aparatos.", "Creer que el correo web usa POP3.", "Pensar que IMAP descarga todo a tu aparato: lo sincroniza y lo deja en el servidor."],
      ejer: [["¿Qué diferencia principal hay entre POP3 e IMAP?", "POP3 descarga los correos a un aparato (y suele borrarlos del servidor); IMAP los deja en el servidor y sincroniza todos los aparatos."], ["¿Cuál recomendarías para alguien con celular, tableta y computadora?", "IMAP."], ["¿Qué puertos cifrados usan IMAP y POP3?", "IMAP 993 y POP3 995."]],
      quiz: [
        { t: "om", p: "¿Qué protocolo sincroniza el estado del correo en todos tus aparatos?", o: ["IMAP", "POP3", "SMTP", "FTP"], c: 0, e: "Deja los correos en el servidor." },
        { t: "om", p: "¿Qué hace POP3 en su forma clásica?", o: ["Descarga los correos a un aparato y los borra del servidor", "Envía correos", "Cifra los adjuntos", "Bloquea el spam"], c: 0, e: "Por eso no conviene con varios aparatos." },
        { t: "vf", p: "Con IMAP, si pierdes tu celular, pierdes tus correos.", c: false, e: "Siguen en el servidor." },
        { t: "om", p: "¿Qué protocolo se usa para enviar desde tu app?", o: ["SMTP", "IMAP", "POP3", "DNS"], c: 0, e: "Normalmente por el puerto 587." },
        { t: "om", p: "¿Cómo se comunica el correo web con el servidor?", o: ["Por HTTPS", "Por POP3", "Por Bluetooth", "No se comunica"], c: 0, e: "La página habla con el servidor por HTTPS." }
      ],
      res: ["SMTP envía; POP3 e IMAP leen.", "POP3 descarga a un aparato; IMAP sincroniza todos.", "IMAP es lo recomendado.", "El correo web usa HTTPS y funciona como IMAP.", "Una app necesita servidor de entrada y de salida."]
    },
    {
      id: "14-4", t: "Registros MX y servidores de correo", d: "Cómo sabe internet a dónde entregar.", min: 30,
      preg: "Tu escuela tiene correo con su propio dominio (@miescuela.edu), pero quizá lo administra una gran empresa. ¿Cómo sabe internet a qué servidor llevar los correos?",
      obj: ["Explicar el papel del registro MX.", "Interpretar las prioridades de varios MX.", "Entender cómo una organización usa correo con su dominio en un proveedor externo."],
      txt: `Cuando un servidor tiene un correo para \`luis@destino.mx\`, necesita saber **qué servidor** recibe el correo de \`destino.mx\`. La respuesta está en el **DNS**, en el registro **MX** (*mail exchanger*, lección 6.5).

## Cómo es un registro MX
\`\`\`
destino.mx.   3600   MX   10   mx1.proveedor-correo.com.
destino.mx.   3600   MX   20   mx2.proveedor-correo.com.
\`\`\`
- El número es la **prioridad**: **más bajo = preferido**. Primero se intenta \`mx1\` (10); si no responde, \`mx2\` (20).
- Tener **varios MX** da **redundancia**: si un servidor de recepción falla, el correo no se pierde.

## Tu dominio, otro proveedor
Muchas organizaciones tienen correo con **su dominio** (\`@miescuela.edu\`, \`@mitienda.mx\`) pero **no tienen servidores de correo**: contratan un servicio (SaaS, lección 13.5). Para que funcione, configuran sus registros **MX** apuntando a los servidores de ese proveedor. Para el mundo, el correo es de la escuela; por dentro, lo procesa el proveedor.

## Si el MX está mal
- Sin registro MX: los demás servidores no saben dónde entregar → los correos **rebotan**.
- MX apuntando a un servidor viejo: los correos llegan a un lugar donde nadie los lee.
- Al **mudar** el sitio web, es común olvidar el MX (lección 6.5).

## Los servidores de correo por dentro
Un servicio de correo tiene varias piezas:
| Pieza | Qué hace |
|---|---|
| **Recepción (MX)** | recibe correos de internet por SMTP |
| **Filtros** | spam, virus, verificaciones SPF/DKIM/DMARC |
| **Almacenamiento** | guarda los buzones |
| **Acceso** | IMAP/POP3 y correo web |
| **Envío** | recibe tus correos (puerto 587) y los entrega a otros servidores |

## Tener tu propio servidor de correo
Es posible, pero difícil: hay que mantenerlo seguro, que no lo usen para enviar spam, configurar bien SPF, DKIM y DMARC y lograr que los grandes servicios **confíen** en él (si no, tus correos caen en spam). Por eso la mayoría de las organizaciones usa un proveedor.`,
      ej: { tit: "Configurar el correo de un negocio", txt: `Una cafetería compra el dominio \`cafelaesquina.mx\` y contrata correo con un proveedor. En el panel DNS de su registrador agrega:
\`\`\`
cafelaesquina.mx.  MX  1   recibe1.proveedor.com.
cafelaesquina.mx.  MX  5   recibe2.proveedor.com.
cafelaesquina.mx.  TXT "v=spf1 include:proveedor.com -all"
\`\`\`
Desde ese momento (después de que venzan las cachés), \`hola@cafelaesquina.mx\` recibe correos.` },
      sim: "S18",
      vida: "Si algún día tienes un dominio propio, recuerda que la página web (registros A/CNAME) y el correo (registros MX) se configuran por separado.",
      err: ["Pensar que la página web y el correo de un dominio están siempre en el mismo servidor.", "Creer que el número del MX más alto tiene prioridad: es al revés.", "Olvidar el MX al cambiar de hosting."],
      ejer: [["¿Qué indica el número en un registro MX?", "La prioridad: el número más bajo es el servidor preferido."], ["¿Para qué sirve tener dos registros MX?", "Para redundancia: si un servidor de recepción falla, se usa el otro."], ["¿Qué pasa si un dominio no tiene registro MX?", "Los demás servidores no saben dónde entregar sus correos y rebotan."]],
      quiz: [
        { t: "om", p: "¿Qué indica el registro MX?", o: ["Qué servidor recibe el correo de un dominio", "La IP de la página web", "La contraseña del correo", "El tamaño del buzón"], c: 0, e: "Mail exchanger." },
        { t: "om", p: "Entre MX 10 y MX 20, ¿cuál se intenta primero?", o: ["El 10", "El 20", "Ambos a la vez siempre", "Ninguno"], c: 0, e: "El número más bajo tiene prioridad." },
        { t: "vf", p: "Una escuela puede tener correo con su dominio y que lo administre otra empresa.", c: true, e: "Apuntando sus MX al proveedor." },
        { t: "om", p: "¿Por qué es difícil tener tu propio servidor de correo?", o: ["Hay que mantenerlo seguro y lograr que otros servicios confíen en él", "Porque es ilegal", "Porque no existe el software", "No es difícil"], c: 0, e: "Si no, tus correos caen en spam." },
        { t: "om", p: "¿Qué pieza de un servicio de correo revisa SPF, DKIM y virus?", o: ["Los filtros", "El buzón", "El navegador", "El router"], c: 0, e: "Antes de guardar el mensaje." }
      ],
      res: ["El registro MX dice qué servidor recibe el correo de un dominio.", "Número más bajo = mayor prioridad; varios MX dan redundancia.", "Muchas organizaciones apuntan su MX a un proveedor externo.", "Sin MX o con MX equivocado, el correo rebota o se pierde.", "Un servicio de correo tiene recepción, filtros, almacenamiento, acceso y envío."]
    },
    {
      id: "14-5", e: true, t: "Spam y filtros", d: "Cómo deciden qué es basura y por qué tu correo puede caer en spam.", min: 35,
      preg: "Si la mayoría de los correos del mundo son spam, ¿por qué casi no ves spam en tu bandeja de entrada?",
      obj: ["Definir spam y su escala.", "Explicar cómo deciden los filtros qué es spam.", "Evitar que tus propios correos caigan en spam."],
      txt: `El **spam** (correo basura) son mensajes **no solicitados** enviados de forma **masiva**: publicidad, estafas, phishing o malware. Una parte muy grande del correo que circula por el mundo es spam {dato} (estimaciones de empresas de seguridad, 2024: alrededor de la mitad).

Casi no lo ves porque los **filtros** de tu servicio de correo lo detienen antes.

## Cómo decide un filtro
Combina **muchas señales** y calcula un **puntaje**; si pasa un límite, el correo va a la carpeta de spam (o se rechaza):
1. **Reputación del remitente:** ¿la IP o el dominio envían spam con frecuencia? ¿Están en **listas de bloqueo**?
2. **Autenticación:** ¿pasa SPF, DKIM y DMARC? (lección 14.6)
3. **Contenido:** palabras y frases típicas («¡GANASTE!», «haz clic aquí», «urgente»), enlaces a sitios sospechosos, archivos adjuntos peligrosos, imágenes sin texto.
4. **Comportamiento masivo:** el mismo mensaje enviado a miles de buzones a la vez.
5. **Aprendizaje automático:** modelos entrenados con miles de millones de correos marcados como spam o no spam (lección 25.3).
6. **Tus acciones:** cuando marcas «Es spam» o «No es spam», **enseñas** al filtro.

Pruébalo en la simulación de abajo.

## Falsos positivos y falsos negativos
Ningún filtro es perfecto:
- **Falso positivo:** un correo legítimo cae en spam (por eso hay que revisar esa carpeta de vez en cuando).
- **Falso negativo:** un spam llega a tu bandeja de entrada. Algunos phishing bien hechos lo logran (M21).

## Cómo evitar que TUS correos caigan en spam
- Usa un servicio de correo con buena reputación y, si tienes dominio propio, configura **SPF, DKIM y DMARC**.
- Evita asuntos gritones («¡¡¡URGENTE!!!») y textos que parezcan publicidad engañosa.
- No envíes adjuntos ejecutables; usa enlaces a la nube para archivos grandes.
- Para listas grandes, usa servicios de envío masivo que gestionen bajas y permisos.
- Incluye siempre una forma de **darse de baja** en boletines.

## Qué hacer con el spam
- **No respondas** ni abras enlaces o adjuntos.
- **Márcalo como spam** (ayuda al filtro).
- Cuidado con «darse de baja» en correos claramente fraudulentos: a veces solo confirma que tu dirección existe.`,
      ej: { tit: "Un puntaje de spam (simplificado)", txt: `| Señal | Puntos |
|---|---|
| Remitente sin SPF ni DKIM | +3 |
| Asunto «¡¡¡FELICIDADES, GANASTE!!!» | +2 |
| Enlace a un dominio registrado hace 2 días | +3 |
| Adjunto .zip | +2 |
| Enviado a 50 000 buzones en 10 minutos | +3 |
| **Total** | **13** |

Límite del filtro: 6 → **spam**. Un correo de tu escuela con SPF y DKIM correctos, sin enlaces raros, sumaría 0 o 1 punto.` },
      sim: "S18",
      vida: "Revisa tu carpeta de spam una vez a la semana: a veces cae ahí un correo legítimo (una confirmación de compra o un mensaje de la escuela).",
      err: ["Responder al spam o abrir sus enlaces para «ver qué es».", "No revisar nunca la carpeta de spam.", "Hacer clic en «darse de baja» en correos claramente fraudulentos."],
      ejer: [["¿Qué es un falso positivo en un filtro de spam?", "Un correo legítimo que el filtro manda a spam por error."], ["Menciona cuatro señales que usa un filtro.", "Reputación del remitente, autenticación SPF/DKIM/DMARC, contenido, envío masivo, aprendizaje automático y marcas de los usuarios."], ["¿Por qué conviene marcar los correos como spam en lugar de solo borrarlos?", "Porque así el filtro aprende y mejora para ti y para otros usuarios."]],
      quiz: [
        { t: "om", p: "¿Qué es el spam?", o: ["Correo no solicitado enviado de forma masiva", "Un correo de un amigo", "Un protocolo", "Un tipo de cable"], c: 0, e: "Publicidad, estafas, phishing o malware." },
        { t: "om", p: "¿Qué hace un filtro de spam?", o: ["Combina señales en un puntaje para decidir si un correo es basura", "Borra todos los correos", "Cifra los correos", "Cambia el asunto"], c: 0, e: "Reputación, autenticación, contenido y más." },
        { t: "vf", p: "Marcar un correo como spam ayuda a mejorar el filtro.", c: true, e: "Le enseñas qué es basura." },
        { t: "om", p: "¿Qué es un falso negativo?", o: ["Un spam que llega a tu bandeja de entrada", "Un correo legítimo en spam", "Un correo vacío", "Un rebote"], c: 0, e: "Algunos phishing bien hechos lo logran." },
        { t: "om", p: "Recibes un spam sospechoso. ¿Qué haces?", o: ["Lo marco como spam sin abrir enlaces ni adjuntos", "Respondo para pedir que no me escriban", "Abro el adjunto para ver qué es", "Lo reenvío a mis contactos"], c: 0, e: "No interactúes con él.", crit: true }
      ],
      res: ["El spam es correo masivo no solicitado; es una gran parte del correo mundial.", "Los filtros combinan reputación, autenticación, contenido, volumen y aprendizaje automático.", "Hay falsos positivos (revisa la carpeta de spam) y falsos negativos.", "Para que tus correos no caigan en spam: SPF, DKIM, DMARC y buenas prácticas.", "No respondas ni abras el spam; márcalo."]
    },
    {
      id: "14-6", t: "SPF, DKIM y DMARC", d: "Firmar y verificar remitentes; ver los encabezados.", min: 35,
      preg: "Te llega un correo que dice venir de «soporte@tubanco.com». ¿Cómo puede el servidor de correo saber si de verdad lo envió tu banco?",
      obj: ["Explicar qué verifican SPF, DKIM y DMARC.", "Interpretar los resultados de autenticación en los encabezados.", "Reconocer los límites de estas verificaciones."],
      txt: `Como SMTP no verificaba al remitente (lección 14.2), cualquiera podía enviar un correo diciendo ser de \`tubanco.com\`. Para combatirlo se crearon tres mecanismos que se publican en el **DNS** del dominio (registros TXT, lección 6.5).

## SPF: ¿quién puede enviar en mi nombre?
El dueño del dominio publica la **lista de servidores autorizados** para enviar sus correos:
\`\`\`
tubanco.com.  TXT  "v=spf1 ip4:198.51.100.0/24 include:proveedor.com -all"
\`\`\`
«Solo esos servidores pueden enviar correos de tubanco.com; rechaza los demás (-all)». El servidor que recibe un correo revisa si la IP de quien lo entrega está en la lista.

## DKIM: una firma digital
El servidor de envío **firma** cada correo con una **clave privada** (lección 22.7). La **clave pública** correspondiente está en el DNS del dominio. El servidor que recibe comprueba la firma: si coincide, sabe que el correo **viene de ese dominio** y que **no fue modificado** en el camino.

## DMARC: la política y los informes
El dueño del dominio publica qué hacer si un correo **no pasa** SPF ni DKIM (alineados con el dominio que aparece en «De»):
\`\`\`
_dmarc.tubanco.com.  TXT  "v=DMARC1; p=reject; rua=mailto:reportes@tubanco.com"
\`\`\`
- \`p=none\`: solo observar.
- \`p=quarantine\`: mandar a spam.
- \`p=reject\`: **rechazar**.
Además, los servidores receptores envían **informes** al dueño del dominio, que así descubre si alguien intenta suplantarlo.

## Verlo en tus correos
En «Mostrar original» o «Ver encabezados» busca una línea como:
\`\`\`
Authentication-Results: mx.tucorreo.com;
   spf=pass smtp.mailfrom=tubanco.com;
   dkim=pass header.d=tubanco.com;
   dmarc=pass header.from=tubanco.com
\`\`\`
Tres **pass**: el correo realmente viene de \`tubanco.com\`.

## Los límites
!> Estas verificaciones confirman que el correo viene del **dominio que dice**, pero **no** que ese dominio sea honesto. Un estafador puede registrar \`tubanco-seguridad.com\`, configurar SPF, DKIM y DMARC perfectos, y enviarte phishing con tres **pass**. Siempre revisa **el dominio** del remitente con cuidado (lección 21.2).

Desde 2024, los grandes servicios de correo **exigen** SPF, DKIM y DMARC a quienes envían grandes volúmenes, lo que redujo mucho la suplantación de dominios reales.`,
      ej: { tit: "Dos correos «del banco»", txt: `| | Correo A | Correo B |
|---|---|---|
| De | soporte@tubanco.com | soporte@tubanco.com |
| SPF | **fail** | pass |
| DKIM | **none** | pass (d=tubanco.com) |
| DMARC | **fail** (p=reject) | pass |
| Resultado | rechazado o en spam: suplantación | auténtico del dominio tubanco.com |

Aun así, ante cualquier correo que pida datos o pagos, entra al banco escribiendo tú la dirección o usando su app.` },
      sim: "S18",
      vida: "Abre los encabezados de un correo legítimo de un servicio que uses (una tienda, tu escuela) y busca «spf=pass», «dkim=pass» y «dmarc=pass».",
      err: ["Creer que «dmarc=pass» significa que el remitente es de confianza: solo confirma el dominio.", "Pensar que el campo «De» no puede falsificarse.", "Tener un dominio propio sin configurar SPF, DKIM y DMARC (tus correos caerán en spam y otros podrán suplantarte)."],
      ejer: [["¿Qué verifica SPF?", "Que el servidor que entrega el correo esté autorizado por el dominio a enviar en su nombre."], ["¿Qué garantiza DKIM?", "Que el correo fue firmado por el dominio y no se modificó en el camino."], ["¿Qué hace DMARC con p=reject?", "Indica a los servidores receptores que rechacen los correos que no pasen SPF ni DKIM alineados con el dominio."]],
      quiz: [
        { t: "rel", p: "Relaciona cada mecanismo con lo que hace.", pares: [["SPF", "Lista de servidores autorizados a enviar"], ["DKIM", "Firma digital del correo"], ["DMARC", "Política ante fallas e informes"]], e: "Trabajan juntos." },
        { t: "om", p: "¿Dónde se publican SPF, DKIM y DMARC?", o: ["En el DNS del dominio (registros TXT)", "En el cuerpo del correo", "En el navegador", "En el router"], c: 0, e: "Así cualquier servidor puede consultarlos." },
        { t: "vf", p: "Un correo con spf=pass, dkim=pass y dmarc=pass es necesariamente de una empresa honesta.", c: false, e: "Solo confirma el dominio; un estafador puede configurar su propio dominio falso.", crit: true },
        { t: "om", p: "¿Qué significa p=reject en DMARC?", o: ["Rechazar los correos que no pasen la verificación", "Aceptar todo", "Enviar a spam", "Solo observar"], c: 0, e: "Es la política más estricta." },
        { t: "om", p: "¿Qué tipo de criptografía usa DKIM?", o: ["Clave pública y privada (firma digital)", "Ninguna", "Contraseña compartida por correo", "Código Morse"], c: 0, e: "La clave pública está en el DNS." }
      ],
      res: ["SPF: qué servidores pueden enviar por un dominio.", "DKIM: firma digital que prueba origen e integridad.", "DMARC: qué hacer si fallan y envío de informes.", "Se publican en el DNS y se ven en los encabezados.", "Confirman el dominio, no la honestidad: revisa siempre el dominio."]
    },
    {
      id: "14-7", t: "Adjuntos, tamaños y cifrado", d: "Límite de unos 25 MB, enlaces a la nube y cifrado.", min: 30,
      preg: "Intentas enviar un video de 200 MB por correo y no te deja. ¿Por qué hay límites y qué alternativa tienes?",
      obj: ["Explicar los límites de tamaño de los adjuntos.", "Usar enlaces a la nube para archivos grandes.", "Distinguir el cifrado en tránsito del cifrado de extremo a extremo en el correo."],
      txt: `## Los adjuntos por dentro
El correo se diseñó para **texto**. Para enviar archivos (fotos, PDF), los adjuntos se convierten en texto con una codificación llamada **Base64**, que **aumenta su tamaño** en alrededor de un **33 %**. Un archivo de 15 MB viaja como unos 20 MB.

## El límite de tamaño
La mayoría de los servicios limita el mensaje total (con adjuntos) a unos **20 a 25 MB** {dato} (límites de los principales servicios de correo, 2025). Además, el servidor del **destinatario** puede tener un límite menor y rechazar el correo.

¿Por qué el límite? Porque cada correo se copia en varios servidores, se guarda en buzones y se respalda: correos gigantes saturarían todo.

## La alternativa: enlaces a la nube
Para archivos grandes, sube el archivo a un servicio de nube y envía un **enlace** (muchos servicios de correo lo hacen automáticamente):
- ✓ Sin límite práctico de tamaño.
- ✓ Puedes **quitar el acceso** después.
- ✓ No llenas el buzón de nadie.
- Cuidado con los permisos: comparte con las personas específicas cuando sea privado (lección 12.7).

## Adjuntos peligrosos
Los adjuntos son una vía clásica de **malware** (lección 20.3). Desconfía especialmente de:
- Archivos **comprimidos** (\`.zip\`, \`.rar\`) inesperados.
- **Documentos que piden «habilitar contenido» o «habilitar macros».**
- Ejecutables o scripts (\`.exe\`, \`.js\`, \`.bat\`, \`.scr\`) — la mayoría de los servicios ya los bloquean.
- Archivos con **doble extensión**: \`factura.pdf.exe\`.

## Cifrado del correo
| Tipo | Qué protege | ¿Lo ve tu proveedor? |
|---|---|---|
| **TLS entre servidores** | el viaje entre servidores (lo usan casi todos hoy) | sí |
| **Cifrado en reposo** | los buzones guardados en disco | sí, el proveedor tiene las claves |
| **De extremo a extremo** (S/MIME, OpenPGP o servicios especializados) | todo: solo el destinatario puede leer | **no** |

El correo normal **no** es de extremo a extremo: tu proveedor y el del destinatario pueden técnicamente leer los mensajes. Para información muy sensible, usa servicios con cifrado de extremo a extremo o mensajería cifrada (lección 15.5), o comparte el archivo cifrado y la contraseña **por otro canal**.`,
      ej: { tit: "Enviar las fotos de la graduación", txt: `120 fotos de 4 MB = 480 MB.
- Por adjunto: imposible (límite ≈ 25 MB por correo; harían falta unos 25 correos).
- Con un enlace: subes la carpeta a la nube, compartes con las 30 familias (con CCO, sus direcciones no se ven) y, al mes, quitas el acceso por enlace.` },
      vida: "Antes de abrir un adjunto inesperado, aunque venga de alguien conocido, pregúntale por otro medio si de verdad te lo envió.",
      err: ["Abrir adjuntos comprimidos o documentos que piden «habilitar contenido» sin verificar.", "Pensar que el correo normal está cifrado de extremo a extremo.", "Enviar datos muy sensibles por correo sin protección adicional."],
      ejer: [["¿Por qué un adjunto ocupa más al enviarlo?", "Porque se codifica en Base64, que aumenta el tamaño alrededor de un 33 %."], ["¿Qué alternativa tienes para enviar un archivo de 300 MB?", "Subirlo a la nube y enviar un enlace con permisos adecuados."], ["¿Qué es una doble extensión y por qué es peligrosa?", "Un nombre como factura.pdf.exe: parece PDF pero es un ejecutable que puede ser malware."]],
      quiz: [
        { t: "om", p: "¿Cuál es un límite típico de tamaño de un correo con adjuntos?", o: ["Unos 25 MB", "1 KB", "100 GB", "No hay límite"], c: 0, e: "Varía por servicio, alrededor de 20–25 MB." },
        { t: "om", p: "¿Qué adjunto es más sospechoso?", o: ["recibo.pdf.exe", "foto.jpg de un amigo que te avisó", "un PDF que esperabas", "una imagen de tu escuela"], c: 0, e: "La doble extensión oculta un ejecutable.", crit: true },
        { t: "vf", p: "El correo electrónico normal está cifrado de extremo a extremo.", c: false, e: "Suele ir cifrado entre servidores, pero los proveedores pueden leerlo." },
        { t: "num", p: "Un adjunto de 15 MB aumenta alrededor de 33 % al codificarse. ¿Cuántos MB viajan aproximadamente?", r: 20, tol: 0.05, e: "15 × 1,33 ≈ 20 MB." },
        { t: "om", p: "Un documento adjunto te pide «habilitar contenido» para verlo. ¿Qué haces?", o: ["No lo habilito y verifico con el remitente por otro medio", "Lo habilito", "Lo reenvío", "Desactivo el antivirus"], c: 0, e: "Es una técnica común para ejecutar malware." }
      ],
      res: ["Los adjuntos viajan en Base64 (+33 % de tamaño).", "El límite típico es de 20–25 MB por correo.", "Para archivos grandes, usa enlaces a la nube con buenos permisos.", "Desconfía de comprimidos, macros y dobles extensiones.", "El correo normal no es de extremo a extremo."]
    },
    {
      id: "14-8", t: "Buenas prácticas", d: "Asunto claro, CCO para listas, correo profesional y «responder a todos».", min: 30,
      preg: "Envías un correo para pedir trabajo desde «gatito_gamer_2009@…» con el asunto «hola». ¿Qué impresión das?",
      obj: ["Redactar correos claros y profesionales.", "Usar correctamente CC, CCO y «responder a todos».", "Mantener una bandeja de entrada ordenada."],
      txt: `El correo sigue siendo la herramienta principal de comunicación formal: escuelas, trabajos, trámites y empresas. Unas reglas sencillas hacen la diferencia.

## Una dirección adecuada
Ten una dirección **seria** para trámites, escuela y trabajo (por ejemplo, \`nombre.apellido@…\`) y, si quieres, otra para registros en sitios, juegos o boletines. Así tu correo principal recibe menos spam.

## La estructura de un buen correo
1. **Asunto claro y específico:** «Solicitud de constancia de estudios – Ana López, 3.º B», no «Hola» ni «Urgente».
2. **Saludo:** «Estimada maestra Ramírez:» o «Hola, Luis:».
3. **Mensaje breve:** primero lo importante (qué necesitas o qué informas), luego los detalles. Párrafos cortos.
4. **Acción clara:** qué esperas y para cuándo.
5. **Despedida y firma:** nombre completo y, si aplica, cargo o grupo, y un teléfono.

## Para, CC, CCO y «responder a todos»
- **Para:** a quien le pides algo.
- **CC:** a quien solo debe estar enterado.
- **CCO:** para listas grandes o personas que no se conocen entre sí.
- **Responder a todos:** úsalo solo si **todos** necesitan tu respuesta. Un «gracias» a 200 personas satura buzones.

## Adjuntos y enlaces
- Menciona en el texto que hay un adjunto («Adjunto mi constancia en PDF»).
- Usa nombres de archivo claros (lección 12.8).
- Para archivos grandes, enlace a la nube.

## Tono y cuidado
- Lo que escribes por correo **puede reenviarse** y queda guardado: escribe como si lo fuera a leer más gente.
- Evita escribir todo en MAYÚSCULAS (se lee como gritar).
- Relee antes de enviar: destinatarios, adjuntos, ortografía.
- Si estás molesto, espera antes de responder.

## Orden en la bandeja
- Usa **carpetas o etiquetas** y **filtros** automáticos.
- **Archiva** en lugar de dejar todo en la bandeja de entrada.
- **Date de baja** de boletines que no lees (si son legítimos).
- Revisa el correo en momentos definidos del día en lugar de cada minuto.`,
      ej: { tit: "Antes y después", txt: `**Antes:**
> De: gatito_gamer_2009@… · Asunto: hola
> oye ocupo lo de la escuela xfa

**Después:**
> De: ana.lopez.martinez@… · Asunto: Solicitud de constancia de estudios – Ana López, 3.º B
> Estimada Lic. Ramírez:
> Le escribo para solicitar una constancia de estudios para un trámite de beca. La necesito antes del 20 de marzo. Quedo atenta a cualquier dato que requiera.
> Saludos cordiales,
> Ana López Martínez · 3.º B · Tel. 55 0000 0000` },
      vida: "Crea (si no la tienes) una dirección de correo seria con tu nombre para escuela, trámites y trabajo, protegida con verificación en dos pasos.",
      err: ["Usar asuntos vagos o vacíos.", "«Responder a todos» sin necesidad.", "Escribir por correo algo que no te gustaría que se reenviara."],
      ejer: [["Escribe un buen asunto para pedir una cita con el orientador.", "Por ejemplo: «Solicitud de cita con orientación – Luis Pérez, 2.º A»."], ["¿Cuándo usarías «responder a todos»?", "Solo cuando todos los destinatarios necesitan tu respuesta."], ["Menciona tres hábitos para mantener la bandeja ordenada.", "Carpetas o etiquetas, filtros automáticos, archivar, darse de baja de boletines y revisar el correo en momentos definidos."]],
      quiz: [
        { t: "om", p: "¿Cuál es el mejor asunto para un correo a tu escuela?", o: ["«Hola»", "«URGENTE!!!»", "«Solicitud de constancia – Ana López, 3.º B»", "(vacío)"], c: 2, e: "Claro y específico." },
        { t: "om", p: "¿Cuándo usar CCO?", o: ["Para enviar a muchas personas que no se conocen entre sí", "Siempre", "Nunca", "Solo para adjuntos"], c: 0, e: "Protege las direcciones." },
        { t: "vf", p: "Escribir todo en mayúsculas se interpreta como gritar.", c: true, e: "Mejor escribe normal." },
        { t: "om", p: "¿Qué conviene hacer antes de enviar un correo importante?", o: ["Releer destinatarios, adjuntos y ortografía", "Enviarlo sin leer", "Agregar más destinatarios por si acaso", "Escribir en mayúsculas"], c: 0, e: "Evita errores." },
        { t: "om", p: "¿Por qué tener una dirección aparte para registros en sitios y juegos?", o: ["Para que el correo principal reciba menos spam y riesgos", "Porque es obligatorio", "Para tener más espacio", "No sirve"], c: 0, e: "Separa lo importante de lo demás." }
      ],
      res: ["Usa una dirección seria para escuela, trámites y trabajo.", "Asunto claro, mensaje breve, acción clara y firma.", "CC para enterar, CCO para listas; «responder a todos» con cuidado.", "Lo que escribes puede reenviarse: cuida el tono.", "Carpetas, filtros y archivado mantienen el orden."]
    }
  ]
});
