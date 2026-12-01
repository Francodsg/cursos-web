// M21. Phishing, ingeniería social y estafas
registrarModulo({
  id: "m21", n: 21, nivel: 7, titulo: "Phishing, ingeniería social y estafas", quizMin: 30, quizN: 20, criticas: true,
  objetivo: "Reconocer engaños por correo, SMS, llamada y redes sociales, y saber qué hacer si caes.",
  clave: "phishing ingenieria social urgencia autoridad smishing vishing suplantacion enlace falso dominio parecido qr estafa compras empleo inversion romance familiar en apuros premio deepfake voz clonada palabra clave denunciar banco",
  actividades: ["**Detector de phishing:** resuelve los 30 mensajes ficticios de S25 y anota qué señales se te escaparon.", "**Acuerda una palabra clave familiar** para verificar llamadas o audios de emergencia (lección 21.6).", "Guarda en tus contactos el número oficial de tu banco, tomado de tu tarjeta o de su app oficial."],
  sims: ["S25"], herr: ["H10"], gen: [],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 % **y acertando todas las preguntas críticas** (marcadas), porque un error en ellas puede costarte dinero o tus cuentas.",
  extra: [
    { t: "om", crit: true, p: "Te llama alguien «del banco» y te pide el código que te acaba de llegar por SMS para «cancelar un cargo». ¿Qué haces?", o: ["Cuelgo y llamo yo al número oficial de mi tarjeta; nunca doy códigos", "Le doy el código porque es del banco", "Le doy solo la mitad del código", "Le pido que me lo repita y se lo doy"], c: 0, e: "Ningún banco te pide códigos de verificación. Quien lo pide es un estafador.", lec: "21-3" },
    { t: "om", crit: true, p: "Un SMS dice que tu paquete está retenido y que pagues $25 en un enlace. No esperas ningún paquete. ¿Qué haces?", o: ["No abro el enlace; si dudo, reviso en la app o sitio oficial escribiendo yo la dirección", "Pago, es poco dinero", "Abro el enlace para ver qué es", "Reenvío el mensaje a mis contactos"], c: 0, e: "Es smishing clásico: buscan tus datos de tarjeta.", lec: "21-3" },
    { t: "om", crit: true, p: "Un correo de «Soporte» dice que tu cuenta se cerrará hoy si no confirmas tu contraseña en un enlace. ¿Qué haces?", o: ["No hago clic; entro a la cuenta escribiendo la dirección oficial y reviso si hay avisos", "Hago clic y confirmo rápido", "Respondo con mi contraseña", "Le pido a un amigo que lo haga por mí"], c: 0, e: "Urgencia + pedir contraseña = phishing.", lec: "21-2" },
    { t: "om", crit: true, p: "Recibes un audio de un familiar que llora y pide que le deposites ya porque tuvo un accidente. ¿Qué haces primero?", o: ["Cuelgo y le llamo a su número de siempre o pregunto la palabra clave familiar", "Deposito de inmediato", "Mando mis datos bancarios", "Comparto el audio en redes"], c: 0, e: "La voz puede estar clonada o ser otra persona: verifica por otro canal.", lec: "21-6" },
    { t: "om", crit: true, p: "Acabas de escribir tu contraseña del banco en una página falsa. ¿Qué haces primero?", o: ["Cambio la contraseña desde la app o sitio oficial y llamo al banco por su número oficial", "Espero a ver si pasa algo", "Me da vergüenza y no hago nada", "Borro el historial del navegador y ya"], c: 0, e: "Actuar rápido limita el daño.", lec: "21-7" },
    { t: "om", crit: true, p: "¿Cuál de estas direcciones pertenece de verdad a «bancoejemplo.mx»?", o: ["https://www.bancoejemplo.mx/acceso", "https://bancoejemplo.mx.acceso-seguro.ejemplo/", "https://bancoejemp1o.mx/", "https://bancoejemplo-mx.ejemplo/"], c: 0, e: "El dominio real es lo que va justo antes de la primera / (las partes de la derecha mandan).", lec: "21-4" },
    { t: "om", crit: true, p: "En una compraventa te ofrecen un celular nuevo a la mitad de precio si pagas por adelantado con transferencia a una cuenta personal. ¿Qué haces?", o: ["No pago por adelantado; uso un medio con protección al comprador o en persona en lugar seguro", "Pago rápido antes de que se lo lleve otro", "Pago la mitad", "Le mando foto de mi tarjeta"], c: 0, e: "Precio demasiado bueno + presión + pago sin protección = estafa.", lec: "21-5" },
    { t: "om", crit: true, p: "Una persona que conociste en línea hace semanas y nunca has visto en video te pide dinero para un boleto de avión para conocerte. ¿Qué haces?", o: ["No envío dinero y hablo con alguien de confianza; es una señal clásica de estafa romántica", "Le envío el dinero por amor", "Le envío la mitad", "Le doy mis datos bancarios para que se pague él"], c: 0, e: "Las estafas románticas construyen confianza durante semanas antes de pedir dinero.", lec: "21-5" },
    { t: "vf", p: "Si un correo viene de la dirección de un amigo, es seguro abrir su adjunto.", c: false, e: "Su cuenta pudo ser robada o el remitente falsificado.", lec: "21-2" },
    { t: "ord", p: "Ordena los pasos si caíste en una estafa con tu tarjeta.", o: ["Llamar al banco por su número oficial y bloquear la tarjeta", "Cambiar contraseñas afectadas", "Guardar capturas y datos del engaño", "Denunciar ante la autoridad"], e: "Primero cortar el daño; luego reunir pruebas y denunciar.", lec: "21-7" }
  ],
  lecciones: [
    {
      id: "21-1", e: true, t: "Ingeniería social", d: "Urgencia, autoridad, miedo y curiosidad: hackear a la persona.", min: 35,
      preg: "¿Por qué un atacante intentaría romper un cifrado si puede simplemente pedirte la contraseña de forma convincente?",
      obj: ["Definir ingeniería social.", "Reconocer los disparadores psicológicos que usan los estafadores.", "Aplicar la regla de «parar y verificar por otro canal»."],
      txt: `La **ingeniería social** es manipular a las personas para que hagan algo que no les conviene: dar una contraseña, un código, dinero, abrir un archivo o dejar entrar a alguien. Es **hackear a la persona**, no a la máquina. La mayoría de los ataques exitosos empiezan así.

## Los botones que aprietan
Los estafadores usan **disparadores** que nos hacen actuar sin pensar:
| Disparador | Ejemplo | Qué buscan |
|---|---|---|
| **Urgencia** | «Tu cuenta se cerrará en 2 horas» | que no tengas tiempo de pensar |
| **Miedo** | «Detectamos un cargo de $8 000», «Tienes una multa» | que reacciones asustado |
| **Autoridad** | «Habla el gerente del banco», «la policía», «tu jefe» | que obedezcas sin cuestionar |
| **Codicia** | «Ganaste un premio», «inversión que duplica tu dinero» | que ignores lo raro |
| **Curiosidad** | «Mira estas fotos tuyas», «¿Eres tú en este video?» | que hagas clic |
| **Ayuda y cariño** | «Mamá, cambié de número, necesito un favor» | que quieras ayudar |
| **Escasez** | «Solo quedan 3», «oferta solo hoy» | que decidas rápido |
| **Reciprocidad y confianza** | primero te ayudan o te halagan durante días | que bajes la guardia |

## La señal más importante
Cuando un mensaje te hace sentir **prisa, miedo o emoción fuerte**, y te pide **datos, códigos, dinero o instalar algo**, detente. Esa combinación es la firma de casi todas las estafas.

## La regla: parar y verificar por otro canal
1. **Para.** Ninguna institución seria te exige actuar en minutos.
2. **No uses** el enlace, número o contacto que viene en el mensaje.
3. **Verifica por otro canal** que tú controlas: la app oficial, el número de tu tarjeta, el sitio escrito por ti, llamar a tu familiar a su número de siempre.
4. **Pregunta** a alguien de confianza. Contarlo rompe el hechizo de la urgencia.

## No es cuestión de inteligencia
Cualquiera puede caer: los estafadores son profesionales, practican guiones y atacan cuando estás cansado, distraído o preocupado. Caer **no es motivo de vergüenza**; lo importante es actuar rápido (lección 21.7) y contarlo para proteger a otros.

## Ingeniería social fuera de la pantalla
- Alguien con chaleco y casco que dice ser «técnico» y pide entrar a la oficina.
- Una persona que te sigue por la puerta con acceso de tarjeta (*tailgating*).
- Mirar por encima del hombro cuando escribes tu PIN.
- Una memoria USB «olvidada» en el estacionamiento con la etiqueta «Sueldos 2026».`,
      ej: { tit: "Desarmar un mensaje", txt: `> «URGENTE: Soy el director. Estoy en una junta y no puedo hablar. Necesito que compres 5 tarjetas de regalo de $500 para un cliente y me mandes los códigos en foto. Te lo reembolso hoy. No le comentes a nadie.»
- **Autoridad:** «soy el director».
- **Urgencia:** «urgente», «hoy».
- **Aislamiento:** «no puedo hablar», «no le comentes a nadie».
- **Pago difícil de rastrear:** tarjetas de regalo.
**Verificación:** llamar al director a su número conocido o preguntar en persona. Era una estafa.` },
      sim: "S25",
      vida: "Pega en tu refrigerador o en tu celular la frase: «Si me apuran y me piden datos, códigos o dinero: paro y verifico por otro canal».",
      err: ["Creer que solo caen personas descuidadas o mayores.", "Usar el número o enlace del mismo mensaje para «verificar».", "Avergonzarse y no contar lo que pasó."],
      ejer: [["¿Qué es la ingeniería social?", "Manipular a las personas para que den información, dinero o acceso."], ["Menciona cuatro disparadores que usan los estafadores.", "Urgencia, miedo, autoridad, codicia, curiosidad, cariño, escasez, confianza."], ["¿Qué significa verificar por otro canal?", "Comprobar usando un medio que tú controlas (app oficial, número conocido), no el del mensaje."]],
      quiz: [
        { t: "om", p: "¿Qué es la ingeniería social?", o: ["Manipular personas para obtener información o acceso", "Diseñar puentes", "Programar redes sociales", "Un tipo de cable"], c: 0, e: "Hackear a la persona." },
        { t: "om", p: "«Tu cuenta se bloqueará en 1 hora». ¿Qué disparador usa?", o: ["Urgencia", "Reciprocidad", "Aburrimiento", "Ninguno"], c: 0, e: "Para que no pienses." },
        { t: "om", crit: true, p: "Un mensaje te apura y te pide un código que te llegó por SMS. ¿Qué haces?", o: ["No lo doy y verifico por otro canal", "Lo doy si el mensaje parece oficial", "Lo doy si me lo pide amablemente", "Lo publico"], c: 0, e: "Un código de verificación nunca se comparte." },
        { t: "vf", p: "Caer en una estafa significa que eres poco inteligente.", c: false, e: "Los estafadores son profesionales; cualquiera puede caer." },
        { t: "vf", p: "Para verificar un mensaje sospechoso conviene llamar al número que aparece en el mismo mensaje.", c: false, e: "Usa un número que tú ya conozcas." }
      ],
      res: ["La ingeniería social engaña a la persona, no a la máquina.", "Disparadores: urgencia, miedo, autoridad, codicia, curiosidad, cariño.", "Prisa + pedir datos, códigos o dinero = alerta.", "Para y verifica por otro canal que tú controlas.", "Cualquiera puede caer: cuéntalo y actúa rápido."]
    },
    {
      id: "21-2", e: true, t: "Anatomía de un correo de phishing", d: "Remitente, enlace, tono y adjuntos: 10 señales.", min: 40,
      preg: "Un correo tiene el logotipo de tu banco, colores correctos y hasta un aviso legal al final. ¿Cómo sabes si es falso?",
      obj: ["Reconocer las 10 señales de un correo de phishing.", "Revisar el remitente real y el destino de un enlace sin hacer clic.", "Decidir qué hacer con un correo sospechoso."],
      txt: `**Phishing** (de *fishing*, pescar) es enviar mensajes que **imitan** a una empresa o persona de confianza para que entregues datos, dinero o instales malware. El correo es su forma clásica (lección 14.6).

## Las 10 señales
1. **Remitente raro:** el nombre dice «Banco Nacional», pero la dirección es \`avisos@bnacional-seguridad.ejemplo\` o un correo gratuito. Mira la **dirección completa**, no solo el nombre.
2. **Saludo genérico:** «Estimado cliente» en lugar de tu nombre (aunque algunos ya usan tu nombre sacado de fugas).
3. **Urgencia o amenaza:** «en 24 horas», «suspensión», «acción legal».
4. **Te pide datos sensibles:** contraseña, PIN, código de verificación, número completo de tarjeta. **Ninguna empresa seria los pide por correo.**
5. **Enlace que no coincide:** el texto dice «bancoejemplo.mx» pero al pasar el ratón (o mantener presionado en el celular) el destino es otro (lección 21.4).
6. **Adjuntos inesperados:** facturas, «comprobantes» o documentos comprimidos (\`.zip\`, \`.exe\`, \`.html\`, documentos que piden «habilitar macros»).
7. **Errores** de ortografía o redacción extraña (aunque hoy, con IA, muchos están bien escritos: no confíes en que haya errores).
8. **Algo que no esperabas:** un premio de un sorteo en el que no participaste, un paquete que no pediste, una factura de un servicio que no usas.
9. **Ofertas demasiado buenas.**
10. **Avisos del propio correo:** «Este mensaje no pasó la verificación», «Ten cuidado con este mensaje», remitente externo (SPF/DKIM, lección 14.6).

## Phishing dirigido
- **Spear phishing:** un correo preparado **para ti**, con datos reales (tu nombre, tu escuela, tu jefe), sacados de redes sociales.
- **Fraude del CEO:** se hace pasar por un directivo para pedir transferencias urgentes.
- **Suplantación de proveedor:** «cambiamos nuestra cuenta bancaria, págame aquí».

## Qué hacer con un correo sospechoso
- **No** hagas clic, no descargues adjuntos, no respondas.
- Si crees que puede ser real, **entra tú** a la app o al sitio escribiendo la dirección, o llama al número oficial.
- **Repórtalo** con el botón «Reportar phishing» o «Marcar como spam» de tu correo; en el trabajo o la escuela, avisa al área de sistemas.
- Bórralo.

?> Si ya hiciste clic pero **no escribiste nada**, normalmente el riesgo es bajo: cierra la página, no descargues nada y mantén el sistema actualizado. Si escribiste datos, ve a la lección 21.7.`,
      ej: { tit: "Un correo ficticio con sus señales", txt: `\`\`\`
De: Banco Nacional <alertas@bnacional-verificacion.ejemplo>     ← (1) dominio raro
Asunto: ⚠ Su cuenta será SUSPENDIDA hoy                         ← (3) urgencia
Estimado cliente:                                                ← (2) genérico
Detectamos actividad inusual. Para evitar la suspensión,
confirme su usuario, contraseña y el código que recibirá:        ← (4) datos sensibles
[ Verificar mi cuenta ]  → http://bnacional.verificar-cuenta.ejemplo/login   ← (5)
Adjunto: Comprobante_movimiento.zip                              ← (6)
\`\`\`
Siete señales en un solo correo. Verdict: **phishing**. Se reporta y se borra.` },
      sim: "S25", herr: "H10",
      vida: "Abre tu carpeta de spam y busca un correo de phishing real. Sin hacer clic, encuentra al menos tres de las diez señales.",
      err: ["Fijarse solo en el nombre del remitente y no en la dirección.", "Pensar que un correo bien escrito y con logotipo es real.", "Abrir adjuntos «por curiosidad»."],
      ejer: [["¿Cómo ves a dónde lleva un enlace sin abrirlo?", "Pasando el ratón por encima (en PC) o manteniéndolo presionado (en el celular) para ver la dirección real."], ["¿Qué datos nunca te pedirá una empresa seria por correo?", "Contraseña, PIN, códigos de verificación, número completo de tarjeta."], ["¿Qué es el spear phishing?", "Un phishing preparado para una persona concreta con datos reales sobre ella."]],
      quiz: [
        { t: "om", p: "El nombre del remitente es «Banco Nacional» pero la dirección es de un dominio extraño. ¿Qué indica?", o: ["Probable phishing", "Que el banco cambió de nombre", "Nada", "Que es spam legítimo"], c: 0, e: "Revisa siempre la dirección completa." },
        { t: "om", crit: true, p: "Un correo te pide confirmar tu contraseña en un enlace para evitar el cierre de tu cuenta. ¿Qué haces?", o: ["No uso el enlace; entro yo al sitio oficial", "Confirmo rápido", "Respondo con la contraseña", "Reenvío el correo a mis amigos"], c: 0, e: "Ninguna empresa seria pide la contraseña por correo." },
        { t: "vf", p: "Un correo sin errores de ortografía y con logotipo es seguro.", c: false, e: "Hoy muchos phishing están muy bien hechos." },
        { t: "om", p: "¿Qué adjunto es más sospechoso?", o: ["Factura.zip que no esperabas", "Una foto que pediste a un amigo", "Un PDF de tu escuela que esperabas", "Ninguno"], c: 0, e: "Comprimidos inesperados suelen esconder malware." },
        { t: "om", p: "¿Qué haces con un correo de phishing?", o: ["Reportarlo y borrarlo sin hacer clic", "Responder insultando", "Abrir el enlace para investigar", "Reenviarlo a todos"], c: 0, e: "Así ayudas a los filtros." }
      ],
      res: ["El phishing imita a alguien de confianza para robarte.", "Revisa la dirección real del remitente y el destino de los enlaces.", "Ninguna empresa seria pide contraseñas o códigos por correo.", "Desconfía de urgencias, adjuntos inesperados y premios.", "No hagas clic: entra tú al sitio oficial, reporta y borra."]
    },
    {
      id: "21-3", e: true, t: "Smishing y vishing", d: "SMS falsos de paquetería y bancos; llamadas de «soporte técnico».", min: 35,
      preg: "«Su paquete no pudo entregarse. Pague $19 de reprogramación aquí: …». Te llega justo cuando esperas una compra. ¿Coincidencia?",
      obj: ["Reconocer el smishing (SMS y mensajería) y el vishing (llamadas).", "Identificar los guiones más comunes.", "Responder sin exponer datos ni dinero."],
      txt: `El phishing también llega por **SMS y apps de mensajería** (**smishing**) y por **llamadas** (**vishing**, de *voice*). Funcionan muy bien porque el celular siempre está a la mano y los mensajes son cortos y urgentes.

## Smishing: los clásicos
| Guion | Ejemplo | Qué buscan |
|---|---|---|
| **Paquetería** | «Tu envío está retenido, paga $19 aquí» | datos de tarjeta |
| **Banco** | «Se bloqueó tu tarjeta, ingresa aquí para reactivarla» | usuario, contraseña y códigos |
| **Multas e impuestos** | «Tienes una multa pendiente, evita recargos» | pagos falsos |
| **«Mamá, cambié de número»** | un supuesto hijo pide dinero o un favor | transferencias |
| **Premios** | «Ganaste un celular, paga el envío» | dinero y datos |
| **Código de WhatsApp** | «Te envié un código por error, ¿me lo pasas?» | **robar tu cuenta** de mensajería |

Los estafadores envían millones de mensajes al azar; algunos coinciden con que esperabas un paquete o tienes ese banco.

## Vishing: las llamadas
- **«Del banco»:** «Detectamos un cargo sospechoso. Para cancelarlo, dime el código que te llegó». Ese código **autoriza** una compra o el acceso a tu cuenta.
- **Soporte técnico falso:** «Llamamos de Microsoft/tu proveedor, tu equipo tiene virus; instala este programa para ayudarte». El programa le da **control remoto** de tu computadora.
- **Secuestro virtual:** gritos de fondo y «tenemos a tu familiar»; buscan que pagues rápido sin comprobar.
- **Suplantación del número:** el número que aparece puede **falsificarse** y mostrar el de tu banco. Que aparezca el número oficial **no prueba nada**.

## Reglas de oro
1. **Nunca compartas códigos** de verificación (SMS, correo, app). Son como la llave de tu casa: nadie legítimo te los pide.
2. **Cuelga y llama tú** al número que viene en tu tarjeta o en la app oficial.
3. **No instales** programas de control remoto por indicación de alguien que te llamó.
4. **No abras enlaces** de SMS sobre pagos, paquetes o cuentas; entra por la app o el sitio oficial.
5. Ante un supuesto secuestro: cuelga, **llama directamente** a tu familiar y avisa a la policía.

## Reportar
- Muchos países tienen un número o canal para reportar SMS fraudulentos; tu compañía telefónica también recibe reportes.
- En las apps de mensajería: **bloquear y reportar** el contacto.`,
      ej: { tit: "Una llamada, paso a paso", txt: `**Falso ejecutivo:** «Buenas tardes, le hablamos del área de seguridad de su banco. Detectamos un cargo de $6 499 en una tienda en línea. ¿Usted lo realizó?»
**Tú:** «No.»
**Falso ejecutivo:** «Para cancelarlo le enviaremos un código. Por favor díctemelo.»
→ **Aquí está la trampa:** el código es para **aprobar** el cargo o entrar a tu cuenta.
**Respuesta correcta:** «Gracias, voy a llamar yo al número de mi tarjeta.» Cuelgas y llamas. Si el cargo existe, el banco real lo atiende sin pedirte códigos.` },
      sim: "S25",
      vida: "Guarda hoy en tus contactos el número oficial de tu banco (el de la tarjeta) con el nombre «Banco OFICIAL». Cuando dudes, llama a ese.",
      err: ["Dictar un código de verificación a quien te llama.", "Confiar en el número que aparece en pantalla.", "Abrir enlaces de SMS sobre paquetes o cuentas."],
      ejer: [["¿Qué es el smishing?", "Phishing por SMS o apps de mensajería."], ["¿Por qué no basta con que aparezca el número del banco en pantalla?", "Porque el número que aparece se puede falsificar."], ["Alguien te escribe: «te mandé un código por error, ¿me lo pasas?». ¿Qué quiere?", "Robar tu cuenta de mensajería con ese código."]],
      quiz: [
        { t: "om", p: "¿Qué es el vishing?", o: ["Phishing por llamadas de voz", "Un virus de video", "Un tipo de wifi", "Una red social"], c: 0, e: "De voice, voz." },
        { t: "om", crit: true, p: "Te piden por WhatsApp el código de 6 dígitos que «te enviaron por error». ¿Qué haces?", o: ["No lo comparto nunca", "Lo comparto si es un conocido", "Lo comparto rápido para ayudar", "Lo publico en mi estado"], c: 0, e: "Ese código da acceso a tu cuenta." },
        { t: "vf", p: "Si en la pantalla aparece el número oficial del banco, la llamada es real.", c: false, e: "El número mostrado se puede falsificar." },
        { t: "om", crit: true, p: "Un «técnico» te llama y te pide instalar un programa de control remoto para quitarte un virus. ¿Qué haces?", o: ["Cuelgo y no instalo nada", "Lo instalo", "Le doy mi contraseña también", "Le pido que espere y lo instalo luego"], c: 0, e: "El control remoto le da tu computadora." },
        { t: "om", p: "¿Qué buscan los SMS de «paquete retenido, paga aquí»?", o: ["Tus datos de tarjeta", "Entregarte un regalo", "Mejorar el servicio", "Nada"], c: 0, e: "Smishing clásico." }
      ],
      res: ["Smishing = SMS y mensajería; vishing = llamadas.", "Guiones: paquetes, banco, multas, «cambié de número», premios, códigos.", "Nunca compartas códigos de verificación.", "Cuelga y llama tú al número oficial; el número en pantalla puede ser falso.", "No instales control remoto por indicación de quien te llama."]
    },
    {
      id: "21-4", t: "Enlaces y sitios falsos", d: "Leer bien una URL, dominios parecidos, acortadores y códigos QR.", min: 35,
      preg: "«bancoejemplo.mx.seguro-acceso.ejemplo» contiene el nombre de tu banco. ¿Es del banco?",
      obj: ["Encontrar el dominio real dentro de una URL.", "Reconocer dominios parecidos, acortadores y QR falsos.", "Aplicar hábitos seguros para llegar a los sitios importantes."],
      txt: `Para engañarte, los atacantes crean páginas que **copian** a la perfección el diseño de un banco, una tienda o una red social. El diseño se copia fácil; lo que **no** pueden copiar es el **dominio** (lección 19.1).

## Cómo encontrar el dominio real
En una dirección web, el dominio que manda es el que está **justo antes de la primera barra \`/\`**, leyendo las últimas partes:
\`\`\`
https://bancoejemplo.mx.seguro-acceso.ejemplo/login
        └───────────────┬────────────────────┘
       dominio real: seguro-acceso.ejemplo   (lo de la izquierda son subdominios que el estafador inventó)
\`\`\`
- \`https://www.bancoejemplo.mx/acceso\` → dominio **bancoejemplo.mx** ✓
- \`https://bancoejemplo.mx.seguro-acceso.ejemplo/\` → dominio **seguro-acceso.ejemplo** ✗
- \`https://seguro.ejemplo/bancoejemplo.mx/\` → dominio **seguro.ejemplo** ✗ (lo demás es la ruta)
- \`https://usuario@bancoejemplo.mx@sitio-falso.ejemplo/\` → lo que va antes de \`@\` se ignora: dominio **sitio-falso.ejemplo** ✗

La herramienta [H10](#/herramienta/H10) separa una URL y señala el dominio real.

## Trucos comunes
| Truco | Ejemplo |
|---|---|
| **Letras parecidas** | \`bancoejemp1o.mx\` (1 en vez de l), \`rnercado\` (rn parece m) |
| **Caracteres de otros alfabetos** | una «а» cirílica idéntica a la «a» latina |
| **Palabras extra** | \`bancoejemplo-seguridad.ejemplo\`, \`bancoejemplo-mx.ejemplo\` |
| **Otra extensión** | \`bancoejemplo.co\` en lugar de \`.mx\` |
| **Acortadores** | \`acortado.ejemplo/x7Kp\` esconde el destino |
| **QR falsos** | etiquetas pegadas sobre el QR real de un parquímetro o menú |
| **Anuncios en buscadores** | un anuncio pagado arriba de los resultados que imita a tu banco |

## El candado no basta
Los sitios falsos también tienen **HTTPS** y candado: cualquiera puede obtener un certificado gratis para **su** dominio (lección 19.5). El candado dice «conexión cifrada con este dominio», no «este sitio es honesto».

## Hábitos seguros
1. Para tu banco, tu correo y tus compras, entra **desde la app oficial** o desde un **marcador** guardado, no desde enlaces.
2. Antes de escribir una contraseña, **mira la barra de direcciones** y localiza el dominio.
3. Usa un **gestor de contraseñas** (lección 22.3): no rellena tus datos en un dominio falso, aunque la página sea idéntica. ¡Es una gran alarma!
4. Para acortadores y QR: si el destino importa, desconfía y escribe tú la dirección.
5. Revisa los QR físicos: ¿hay una etiqueta pegada encima?`,
      ej: { tit: "Encuentra el dominio real", txt: `| URL | Dominio real | ¿Es del banco «bancoejemplo.mx»? |
|---|---|---|
| \`https://app.bancoejemplo.mx/inicio\` | bancoejemplo.mx | ✓ (app es un subdominio del banco) |
| \`https://bancoejemplo.mx-acceso.ejemplo/\` | mx-acceso.ejemplo | ✗ |
| \`https://www.bancoejemplo.mx.ejemplo/\` | mx.ejemplo | ✗ |
| \`http://bancoejemp1o.mx/\` | bancoejemp1o.mx | ✗ (1 por l y sin HTTPS) |` },
      sim: "S25", herr: "H10",
      vida: "Crea marcadores en tu navegador para tu banco, tu correo y tus tiendas favoritas, y úsalos siempre en lugar de buscar o hacer clic en enlaces.",
      err: ["Creer que si la URL contiene el nombre del banco es del banco.", "Confiar en el candado como prueba de honestidad.", "Escanear cualquier QR pegado en la calle sin revisar."],
      ejer: [["¿Cuál es el dominio real de https://tienda.ejemplo.com.ofertas.ejemplo/compra?", "ofertas.ejemplo."], ["¿Por qué un gestor de contraseñas ayuda contra sitios falsos?", "Porque solo rellena la contraseña en el dominio real; si no la ofrece, es una alarma."], ["¿Qué riesgo tiene un QR en un parquímetro?", "Pueden pegar un QR falso encima que lleve a una página para robar datos de pago."]],
      quiz: [
        { t: "om", crit: true, p: "¿Cuál es el dominio real de https://bancoejemplo.mx.verifica.ejemplo/login?", o: ["verifica.ejemplo", "bancoejemplo.mx", "login", "https"], c: 0, e: "Manda lo que está justo antes de la primera /." },
        { t: "vf", p: "Un sitio con candado (HTTPS) es siempre legítimo.", c: false, e: "Los sitios falsos también pueden tener certificado." },
        { t: "om", p: "¿Qué truco usa «bancoejemp1o.mx»?", o: ["Letras parecidas (1 en vez de l)", "Otra extensión", "Acortador", "Ninguno"], c: 0, e: "Fácil de pasar por alto." },
        { t: "om", p: "¿Cuál es la forma más segura de entrar a tu banco?", o: ["Desde la app oficial o un marcador guardado", "Desde un enlace de SMS", "Desde un anuncio del buscador", "Desde un QR en la calle"], c: 0, e: "Evitas enlaces falsos." },
        { t: "vf", p: "Un acortador de enlaces puede esconder el destino real.", c: true, e: "Por eso conviene desconfiar." }
      ],
      res: ["El diseño se copia; el dominio no.", "El dominio real está justo antes de la primera barra.", "Trucos: letras parecidas, palabras extra, otras extensiones, acortadores y QR.", "El candado no prueba honestidad.", "Entra desde apps oficiales o marcadores y usa un gestor de contraseñas."]
    },
    {
      id: "21-5", t: "Estafas comunes", d: "Compras, empleos, inversiones, romance, familiar en apuros y premios.", min: 35,
      preg: "Un anuncio ofrece tenis de marca a un tercio del precio, otro un trabajo desde casa que paga muchísimo por poco. ¿Qué tienen en común?",
      obj: ["Reconocer los tipos de estafa más frecuentes.", "Identificar las señales comunes a todas.", "Elegir medios de pago y comportamientos que protegen."],
      txt: `Las estafas cambian de disfraz, pero repiten un patrón: **algo demasiado bueno o demasiado urgente**, **presión** para decidir ya y un **pago difícil de recuperar**.

## Las más frecuentes
| Estafa | Cómo funciona | Señal clave |
|---|---|---|
| **Compras falsas** | tiendas o vendedores que no entregan, o productos falsificados | precio demasiado bajo; solo aceptan transferencia o depósito |
| **Compraventa entre personas** | te piden anticipo; o como vendedor te mandan un «comprobante» falso | pago por adelantado sin protección; comprobantes editados |
| **Empleo** | trabajos fáciles muy bien pagados; te cobran «capacitación» o te usan para mover dinero robado | te piden dinero para trabajar o recibir y reenviar transferencias |
| **Inversiones y criptomonedas** | promesas de ganancias altas y seguras; plataformas falsas que muestran ganancias ficticias | «sin riesgo», «duplica tu dinero», testimonios de famosos falsos |
| **Romance** | perfiles falsos que construyen una relación durante semanas y luego piden dinero | nunca puede hacer videollamada; una emergencia tras otra |
| **Familiar en apuros** | «mamá, cambié de número», «tu nieto tuvo un accidente» | urgencia emocional + pedir dinero + secreto |
| **Premios y sorteos** | ganaste algo, pero debes pagar envío o impuestos | no participaste; te piden pagar para recibir |
| **Préstamos exprés** | apps de préstamos que piden acceso a tus contactos y luego extorsionan | permisos excesivos; cobros abusivos y amenazas |
| **Rentas vacacionales** | publicaciones de casas que no existen | anticipo por transferencia sin ver el lugar |

## Señales comunes
1. **Demasiado bueno para ser verdad.**
2. **Presión de tiempo:** «solo hoy», «otro comprador ya se interesó».
3. **Pago sin protección:** transferencia a cuenta personal, depósito en tienda, tarjetas de regalo, criptomonedas.
4. **Secreto:** «no le digas a nadie».
5. **Imposible verificar:** no hay dirección física, no hay videollamada, no hay reseñas reales.

## Cómo protegerte
- **Investiga** al vendedor o la tienda: reseñas de otras fuentes, antigüedad del dominio, datos de contacto reales.
- **Paga con medios con protección al comprador** (tarjeta de crédito, plataformas con garantía); evita transferencias a desconocidos.
- En compraventas en persona: lugar **público y seguro**, de día y acompañado.
- **Nunca pagues para recibir** un premio, un empleo o un préstamo.
- Ninguna inversión legítima garantiza ganancias altas sin riesgo; verifica que la empresa esté **registrada ante la autoridad financiera** de tu país.
- **Habla** con alguien de confianza antes de enviar dinero.`,
      ej: { tit: "Analizar una oferta de empleo", txt: `> «¡Trabaja desde casa! Gana $2 000 diarios solo dando «me gusta» a videos. Sin experiencia. Para activar tu cuenta deposita $300 de registro. Cupo limitado.»
- Demasiado bueno: $2 000 diarios por dar «me gusta».
- Te cobran para trabajar.
- Urgencia: cupo limitado.
**Veredicto:** estafa. A veces te pagan las primeras tareas pequeñas para ganar tu confianza y luego piden depósitos cada vez mayores.` },
      sim: "S25",
      vida: "Antes de tu próxima compra en una tienda en línea que no conoces, busca su nombre + «opiniones» o «estafa» en el buscador y revisa cuánto tiempo lleva su dominio.",
      err: ["Pagar por adelantado con transferencia a desconocidos.", "Creer en ganancias altas y seguras.", "Pagar «impuestos» o «envío» para recibir un premio."],
      ejer: [["Menciona tres señales comunes a casi todas las estafas.", "Demasiado bueno, presión de tiempo, pago sin protección, secreto, imposible verificar."], ["¿Por qué conviene pagar con tarjeta de crédito o plataformas con garantía?", "Porque ofrecen protección al comprador y se puede reclamar."], ["¿Qué señal delata una estafa romántica?", "Nunca hace videollamada y, tras semanas de confianza, surge una emergencia que requiere dinero."]],
      quiz: [
        { t: "om", p: "¿Qué medio de pago ofrece más protección en compras en línea?", o: ["Tarjeta de crédito o plataforma con garantía", "Transferencia a cuenta personal", "Tarjetas de regalo", "Depósito en efectivo"], c: 0, e: "Permiten reclamar." },
        { t: "vf", p: "Una inversión que garantiza duplicar tu dinero sin riesgo es una señal de estafa.", c: true, e: "Toda inversión real tiene riesgo." },
        { t: "om", crit: true, p: "Te dicen que ganaste un premio, pero debes pagar el envío para recibirlo. ¿Qué haces?", o: ["No pago: nunca se paga para recibir un premio", "Pago, es poco", "Pago con tarjeta de regalo", "Doy mis datos bancarios"], c: 0, e: "Señal clásica de estafa." },
        { t: "om", p: "¿Qué pide típicamente una falsa oferta de empleo?", o: ["Dinero para registrarte o capacitarte", "Tu currículum por correo oficial", "Una entrevista presencial en la empresa", "Nada"], c: 0, e: "Un empleo real no te cobra." },
        { t: "vf", p: "Si un vendedor te presiona porque «hay otro comprador», conviene pagar de inmediato.", c: false, e: "La presión es una táctica de estafa." }
      ],
      res: ["Estafas comunes: compras, empleos, inversiones, romance, familiar en apuros, premios, préstamos.", "Patrón: demasiado bueno, urgencia, pago sin protección, secreto.", "Investiga y paga con protección al comprador.", "Nunca pagues para recibir un premio, empleo o préstamo.", "Habla con alguien de confianza antes de enviar dinero."]
    },
    {
      id: "21-6", t: "Deepfakes y estafas con IA", d: "Voces y videos clonados; la palabra clave familiar.", min: 30,
      preg: "Recibes un audio con la voz exacta de tu hermano pidiendo dinero urgente. ¿Puede ser falso aunque suene igual?",
      obj: ["Explicar qué son los deepfakes de voz e imagen.", "Reconocer cómo la IA mejora las estafas.", "Aplicar la palabra clave familiar y la verificación por otro canal."],
      txt: `La **inteligencia artificial generativa** (lección 25.4) permite crear **imágenes, audios y videos falsos** muy realistas, llamados **deepfakes**. Con unos segundos de grabación de una voz (de un video en redes, por ejemplo) se puede **clonar** y hacer que «diga» cualquier cosa.

## Cómo se usa en estafas
- **Voz clonada de un familiar:** audios o llamadas pidiendo dinero urgente.
- **Videollamadas falsas** con la cara de un directivo: en un caso conocido de 2024, un empleado transfirió unos **25 millones de dólares** después de una videollamada donde todos los «colegas» eran falsos {dato} (reportes de prensa, 2024).
- **Famosos falsos** que recomiendan inversiones, productos o sorteos en anuncios.
- **Mensajes de phishing** sin errores, traducidos perfectamente y personalizados.
- **Perfiles falsos** con fotos generadas que no aparecen en ninguna búsqueda inversa.
- **Imágenes íntimas falsas** para extorsionar o acosar (un delito grave en muchos países).

## Señales (cada vez menos visibles)
- En video: parpadeo extraño, bordes borrosos en el rostro, labios que no coinciden con el audio, luz incoherente.
- En audio: entonación plana, pausas raras, ruido de fondo que no cambia.
- Pero **no confíes en detectarlo a simple vista**: la tecnología mejora rápido. Confía en el **proceso**.

## La defensa: proceso, no ojo
1. **Palabra clave familiar:** acuerden en persona una palabra o pregunta que solo ustedes conozcan («¿cómo se llamaba el perro de la abuela?»). Ante una emergencia por teléfono, pídanla.
2. **Cuelga y llama** al número de siempre de esa persona, o contacta a alguien que esté con ella.
3. **Haz una pregunta** que un impostor no sepa responder.
4. En el trabajo: ninguna transferencia urgente se aprueba solo por llamada o video; se confirma por **un segundo canal** y con otra persona.
5. **Cuida tu voz e imagen públicas:** perfiles privados, menos videos con tu voz al público si te preocupa.

## Si te hacen un deepfake
- No es tu culpa. Guarda pruebas (capturas, enlaces).
- Repórtalo a la plataforma: la mayoría prohíbe estas imágenes y tiene formularios para retirarlas.
- Denuncia ante la autoridad; en muchos países la difusión de imágenes íntimas sin consentimiento, aun falsas, es delito.
- Busca apoyo de alguien de confianza.`,
      ej: { tit: "La palabra clave en acción", txt: `**Llamada:** voz idéntica a la de Sofía: «¡Papá, me asaltaron, necesito que me deposites $5 000 ya a esta cuenta!»
**Papá:** «Tranquila. ¿Cuál es nuestra palabra?»
**Voz:** «¡No hay tiempo para eso, por favor!»
**Papá** cuelga y llama al celular de Sofía. Ella contesta tranquila desde la escuela.
Sin la palabra clave, el miedo habría ganado.` },
      sim: "S25",
      vida: "Esta semana, acuerda en persona una palabra clave con tu familia. No la escriban en el chat familiar.",
      err: ["Confiar en que reconocerás una voz falsa.", "Escribir la palabra clave en mensajes o redes.", "Aprobar pagos solo porque «lo vi en videollamada»."],
      ejer: [["¿Qué es un deepfake?", "Una imagen, audio o video falso creado con inteligencia artificial que imita a una persona real."], ["¿Para qué sirve la palabra clave familiar?", "Para verificar que quien llama en una emergencia es realmente tu familiar."], ["¿Por qué no basta con fijarse en los detalles del video?", "Porque la tecnología mejora rápido; es mejor confiar en un proceso de verificación."]],
      quiz: [
        { t: "om", p: "¿Qué es un deepfake?", o: ["Contenido falso creado con IA que imita a una persona", "Una contraseña larga", "Un cable submarino", "Un tipo de wifi"], c: 0, e: "Puede ser imagen, audio o video." },
        { t: "vf", p: "Con unos segundos de audio se puede clonar una voz.", c: true, e: "Por eso la voz ya no prueba identidad." },
        { t: "om", crit: true, p: "Recibes una llamada con la voz de tu mamá pidiendo dinero urgente. ¿Qué haces?", o: ["Cuelgo y la llamo a su número de siempre o pido la palabra clave", "Deposito de inmediato", "Doy mis datos bancarios", "Le paso el código de mi banco"], c: 0, e: "Verifica por otro canal." },
        { t: "om", p: "¿Cuál es la mejor defensa contra estafas con voz clonada?", o: ["Un proceso de verificación (palabra clave, llamar de vuelta)", "Escuchar con audífonos", "Subir el volumen", "No contestar nunca el teléfono"], c: 0, e: "Proceso, no ojo ni oído." },
        { t: "vf", p: "Conviene escribir la palabra clave familiar en el grupo de chat para no olvidarla.", c: false, e: "Si roban una cuenta, la verían." }
      ],
      res: ["Los deepfakes imitan voces, caras y videos con IA.", "Se usan para estafas de familiares, directivos y famosos falsos.", "Detectarlos a simple vista es cada vez más difícil.", "Defensa: palabra clave familiar y verificar por otro canal.", "Ante un deepfake tuyo: guarda pruebas, reporta y denuncia."]
    },
    {
      id: "21-7", e: true, t: "Qué hacer si caíste", d: "Pasos inmediatos: banco, contraseñas, denunciar; sin vergüenza.", min: 35,
      preg: "Te diste cuenta cinco minutos después de escribir tus datos en una página falsa. ¿Todavía puedes hacer algo? ¡Sí, y mucho!",
      obj: ["Ejecutar los pasos inmediatos según lo que entregaste.", "Recuperar cuentas robadas.", "Denunciar y reunir pruebas."],
      txt: `Si caíste, **actúa rápido y sin vergüenza**. Cada minuto cuenta y los estafadores apuestan a que te quedes callado.

## 1. Corta el daño según lo que diste
| Si diste… | Haz de inmediato |
|---|---|
| **Datos de tarjeta o banca** | llama al banco **por el número oficial** (el de tu tarjeta), **bloquea** la tarjeta y reporta cargos; cambia la contraseña de la banca en línea |
| **Una contraseña** | cámbiala en ese sitio **y en todos donde la repetías**; cierra sesiones abiertas; activa la verificación en dos pasos |
| **Un código de verificación** | entra a la cuenta, cambia contraseña, revisa dispositivos conectados y correos de recuperación; si ya no puedes entrar, usa la recuperación oficial |
| **Dinero por transferencia** | llama a tu banco **de inmediato** para intentar detener o revertir; en algunos casos se logra si es rápido |
| **Instalaste un programa** (control remoto) | desconecta internet, desinstálalo, pasa el antivirus y cambia contraseñas **desde otro equipo** |
| **Datos personales** (identificación, dirección) | vigila movimientos y solicitudes de crédito a tu nombre; considera reportar la posible suplantación |

## 2. Recupera tus cuentas
- Usa **solo** las páginas oficiales de recuperación («¿Olvidaste tu contraseña?», «Mi cuenta fue hackeada»).
- **Cuidado** con supuestos «recuperadores de cuentas» que te escriben ofreciendo ayuda: es una segunda estafa.
- Avisa a tus **contactos** desde otro medio que no hagan caso a mensajes enviados desde tu cuenta robada.

## 3. Reúne pruebas
Capturas de pantalla de mensajes, números, perfiles, direcciones web, comprobantes de pago, fechas y horas. No borres las conversaciones.

## 4. Denuncia
- Ante la **autoridad de tu país** encargada de delitos informáticos o la policía. Ejemplos: la **policía cibernética** en México, la línea **017 de INCIBE** en España (ayuda en ciberseguridad); en otros países, busca la unidad de cibercrimen o la fiscalía. Revisa la sección [Qué hacer si te estafaron](#/si-te-estafaron).
- Ante la **plataforma** donde ocurrió (red social, tienda, app de mensajería).
- Ante tu **banco**, por escrito si te lo piden.
Denunciar ayuda a que bloqueen cuentas de los estafadores y a proteger a otros.

## 5. Cuídate después
- Estarás en listas de «víctimas»: espera **más intentos**, incluidos falsos abogados o «agencias que recuperan tu dinero» por una cuota. Es otra estafa.
- Habla con alguien de confianza. Sentir vergüenza, enojo o tristeza es normal; no estás solo ni sola.

!> Si eres menor de edad, **cuéntale a un adulto de confianza** lo antes posible. No te van a regañar por pedir ayuda: es lo más inteligente que puedes hacer.`,
      ej: { tit: "Un caso con final feliz", txt: `**10:02** Carmen escribe usuario, contraseña y código en una página falsa de su banco.
**10:07** Nota que la dirección era rara. Llama al número de su tarjeta.
**10:10** El banco bloquea la cuenta; había un intento de transferencia de $12 000 **pendiente**: se cancela.
**10:20** Cambia contraseñas desde la app oficial y activa alertas de movimientos.
**Tarde:** guarda capturas y presenta una denuncia en línea.
Actuar en minutos evitó la pérdida.` },
      sim: "S25",
      vida: "Escribe en una nota de tu celular: el número oficial de tu banco, cómo bloquear tu tarjeta desde la app y el enlace de la sección «Qué hacer si te estafaron» de este curso.",
      err: ["Quedarse callado por vergüenza.", "Usar los datos de contacto del mensaje estafador para «reclamar».", "Pagar a «recuperadores» de dinero o de cuentas que te contactan."],
      ejer: [["¿Qué es lo primero que haces si diste los datos de tu tarjeta?", "Llamar al banco por el número oficial y bloquearla."], ["¿Por qué debes desconfiar de quien te ofrece recuperar tu dinero por una cuota?", "Porque suele ser una segunda estafa dirigida a víctimas."], ["Menciona tres pruebas que conviene guardar.", "Capturas de mensajes, números y perfiles, direcciones web, comprobantes de pago, fechas y horas."]],
      quiz: [
        { t: "om", crit: true, p: "Diste los datos de tu tarjeta en una página falsa. ¿Qué haces primero?", o: ["Llamar al banco por el número oficial y bloquearla", "Esperar a ver si hay cargos", "Escribir al estafador para que devuelva el dinero", "Cambiar el fondo de pantalla"], c: 0, e: "Cortar el daño rápido." },
        { t: "om", crit: true, p: "Instalaste un programa de control remoto por indicación de un falso técnico. ¿Qué haces?", o: ["Desconecto internet, lo desinstalo y cambio contraseñas desde otro equipo", "Lo dejo instalado", "Le llamo para que lo quite él", "Nada"], c: 0, e: "Pueden seguir controlando tu equipo." },
        { t: "vf", p: "Si alguien te escribe ofreciendo recuperar tu dinero estafado por una cuota, es probable que sea otra estafa.", c: true, e: "Las víctimas reciben más intentos." },
        { t: "om", p: "¿Qué debes guardar para denunciar?", o: ["Capturas, números, direcciones web y comprobantes", "Nada, mejor borrar todo", "Solo tu enojo", "La contraseña nueva"], c: 0, e: "Son pruebas." },
        { t: "vf", p: "Caer en una estafa es motivo de vergüenza y conviene no contarlo.", c: false, e: "Contarlo ayuda a actuar rápido y a proteger a otros." }
      ],
      res: ["Actúa rápido y sin vergüenza.", "Banco por el número oficial; cambia contraseñas; cierra sesiones.", "Recupera cuentas solo por canales oficiales.", "Guarda pruebas y denuncia ante la autoridad y la plataforma.", "Desconfía de «recuperadores» y espera más intentos."]
    },
    {
      id: "21-8", t: "Protege a tu familia", d: "Cómo explicarlo a niños y adultos mayores.", min: 30,
      preg: "Tú ya reconoces el phishing. ¿Y tu abuela? ¿Y tu primo de 9 años? ¿Cómo se los explicas sin asustarlos?",
      obj: ["Adaptar los consejos de seguridad a niños y adultos mayores.", "Crear acuerdos familiares de seguridad.", "Acompañar sin regañar ni avergonzar."],
      txt: `Las estafas buscan a quien tiene **menos experiencia digital** o está más expuesto emocionalmente: niños, adolescentes y adultos mayores. Tú puedes ser el **puente**.

## Con adultos mayores
Son blanco frecuente de llamadas «del banco», del «nieto en apuros», de premios y de soporte técnico falso.
- **Habla con ejemplos concretos**, no con términos técnicos: «Si te llaman del banco y te piden un número que te llegó por mensaje, cuelga y llámame».
- **Tres reglas simples** escritas en una tarjeta junto al teléfono:
  1. Nunca des códigos, contraseñas ni datos de tarjeta por teléfono o mensaje.
  2. Si te apuran o piden dinero, cuelga y llama a [nombre de confianza].
  3. Los premios que piden pagar son mentira.
- **Configura** con su permiso: bloqueo de pantalla, actualizaciones automáticas, filtro de llamadas, alertas de movimientos del banco.
- **Guarda** en su teléfono los números oficiales (banco, familia) con nombres claros.
- **Sin regaños:** si caen, que sepan que pueden contarte sin vergüenza. El miedo a ser regañados hace que oculten las estafas.

## Con niños
- **Acuerdos claros** en vez de solo prohibiciones: «Si algo te da miedo, te incomoda o te pide secretos, me lo cuentas y no te vas a meter en problemas».
- **No compartir** datos personales: nombre completo, escuela, dirección, fotos con uniforme.
- **Nadie de internet** pide fotos, regalos de saldo o secretos: si pasa, se avisa.
- Cuidado con **trucos en juegos**: «monedas gratis», «skins gratis» que piden la contraseña.
- Control parental y tiempo de pantalla según la edad (lección 23.6), siempre explicando por qué.

## Con adolescentes
- Hablar de **sextorsión** (amenazas para conseguir fotos o dinero), perfiles falsos y retos peligrosos.
- Que sepan que **si los extorsionan, no deben pagar ni enviar más**, sino contarlo y guardar pruebas.
- Respetar su privacidad y construir confianza más que vigilar.

## Acuerdos familiares
- **Palabra clave** para emergencias (lección 21.6).
- Un **chat familiar** para avisar de estafas que circulan («Ojo: están llegando SMS de paquetería falsos»).
- **Revisión anual** de seguridad juntos: contraseñas, respaldos, actualizaciones (lección 23.8).
- Números de emergencia y de denuncia a la mano.`,
      ej: { tit: "Tarjeta para el teléfono de la abuela", txt: `\`\`\`
┌──────────────────────────────────────────────┐
│  ANTES DE DAR DATOS O DINERO                  │
│  1. Nunca digo códigos ni contraseñas.        │
│  2. Si me apuran: cuelgo y llamo a Lucía.     │
│     Lucía: 55 0000 0000                       │
│  3. Banco (el de mi tarjeta): 800 000 0000    │
│  4. Si gané un premio que debo pagar: ES FALSO│
│  Palabra familiar: (la sabemos de memoria)    │
└──────────────────────────────────────────────┘
\`\`\`
(Números ficticios: usa los reales de tu familia.)` },
      sim: "S25",
      vida: "Esta semana, enséñale a un familiar mayor a reconocer un SMS de paquetería falso con un ejemplo de S25 y déjale su tarjeta de tres reglas.",
      err: ["Regañar o ridiculizar a quien cayó.", "Usar palabras técnicas que confunden.", "Prohibir sin explicar, lo que lleva a ocultar problemas."],
      ejer: [["Escribe tres reglas simples para un adulto mayor.", "No dar códigos ni datos; si apuran, colgar y llamar a alguien de confianza; los premios que piden pago son falsos."], ["¿Por qué es importante no regañar a quien cayó en una estafa?", "Porque el miedo al regaño hace que oculten los problemas y se pierda tiempo para actuar."], ["¿Qué debe hacer un adolescente si lo extorsionan con fotos?", "No pagar ni enviar más, guardar pruebas y contarlo a un adulto de confianza."]],
      quiz: [
        { t: "om", p: "¿Cuál es la mejor forma de explicar las estafas a un adulto mayor?", o: ["Con ejemplos concretos y pocas reglas claras", "Con términos técnicos", "Asustándolo mucho", "No explicándole"], c: 0, e: "Claro y práctico." },
        { t: "vf", p: "Si un niño cuenta algo incómodo que pasó en internet, conviene castigarlo.", c: false, e: "Así deja de contar; mejor acompañar." },
        { t: "om", crit: true, p: "Alguien amenaza a un adolescente con publicar fotos si no paga. ¿Qué debe hacer?", o: ["No pagar, guardar pruebas y contarlo a un adulto de confianza", "Pagar en silencio", "Enviar más fotos", "Borrar todo y no decir nada"], c: 0, e: "Pagar no detiene la extorsión." },
        { t: "om", p: "¿Para qué sirve un chat familiar de avisos?", o: ["Para alertarse sobre estafas que circulan", "Para compartir contraseñas", "Para guardar la palabra clave", "Para nada"], c: 0, e: "Información compartida protege." },
        { t: "vf", p: "Configurar alertas de movimientos del banco ayuda a detectar fraudes rápido.", c: true, e: "Y permite actuar en minutos." }
      ],
      res: ["Niños, adolescentes y adultos mayores son blancos frecuentes.", "Usa ejemplos concretos y pocas reglas claras.", "Configura protecciones con su permiso.", "Acompaña sin regañar: que puedan contarte.", "Acuerdos familiares: palabra clave, avisos y revisión anual."]
    }
  ]
});
