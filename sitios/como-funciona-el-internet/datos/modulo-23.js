// M23. Cómo protegerte: tu plan de seguridad
registrarModulo({
  id: "m23", n: 23, nivel: 7, titulo: "Cómo protegerte: tu plan de seguridad", quizMin: 30, quizN: 20, criticas: true,
  objetivo: "Aplicar medidas concretas en dispositivos, redes y privacidad, y armar un plan de seguridad personal.",
  clave: "actualizaciones parches antivirus proteccion del sistema tienda oficial wifi publico vpn celular bloqueo permisos encontrar mi dispositivo borrar a distancia privacidad rastreo ubicacion control parental acoso grooming respaldo ransomware plan de seguridad",
  actividades: ["**Completa tu [plan de seguridad](#/plan-seguridad)** (H12): marca lo que ya haces y elige tres pendientes para esta semana. Se guarda en tu progreso y se puede imprimir.", "Activa en tu celular la función para **encontrar y borrar a distancia** y prueba que funciona.", "Revisa los **permisos de ubicación** de tus apps y cambia a «solo mientras se usa» las que no necesitan más."],
  sims: [], herr: ["H12"], gen: [],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min) con **preguntas críticas** que deben acertarse todas, y examen del Nivel 7 (20 preguntas, 30 min). Se aprueban con el 70 %.",
  extra: [
    { t: "om", crit: true, p: "Tu celular te avisa que hay una actualización de seguridad del sistema. ¿Qué haces?", o: ["La instalo pronto (con batería y wifi)", "La pospongo meses", "Nunca actualizo para que no cambie nada", "Desactivo las actualizaciones"], c: 0, e: "Las actualizaciones cierran fallas que los atacantes ya conocen.", lec: "23-1" },
    { t: "om", crit: true, p: "Una página te dice que descargues una app desde un enlace porque «no está en la tienda». ¿Qué haces?", o: ["No la instalo; uso solo apps de la tienda oficial del sistema", "La instalo y le doy todos los permisos", "Desactivo la protección del sistema para instalarla", "La instalo en el celular de un familiar"], c: 0, e: "Las apps fuera de las tiendas oficiales son una vía común de malware.", lec: "23-2" },
    { t: "om", crit: true, p: "Estás en un café y necesitas entrar a tu banco. ¿Qué es lo más seguro?", o: ["Usar los datos móviles en la app oficial del banco", "Conectarme a cualquier wifi abierto con el nombre del café", "Pedir prestado el celular de un desconocido", "Entrar desde la computadora pública del lugar"], c: 0, e: "Datos móviles y la app oficial evitan redes falsas y equipos ajenos.", lec: "23-3" },
    { t: "om", crit: true, p: "Te roban el celular. ¿Qué haces primero?", o: ["Desde otro aparato, lo localizo o bloqueo y borro a distancia; aviso a mi compañía y a mi banco", "Espero a que me lo devuelvan", "Le escribo al ladrón", "Nada, tenía bloqueo de pantalla"], c: 0, e: "Actuar rápido protege tus cuentas y tus datos.", lec: "23-4" },
    { t: "om", crit: true, p: "Una persona adulta que conociste en un juego en línea te pide fotos y que lo mantengas en secreto. ¿Qué haces?", o: ["No envío nada, guardo pruebas, lo bloqueo y lo cuento a un adulto de confianza", "Envío una foto para no parecer grosero", "Lo mantengo en secreto como me pidió", "Le doy mi dirección"], c: 0, e: "Pedir secretos y fotos son señales de grooming.", lec: "23-6" },
    { t: "om", crit: true, p: "¿Qué respaldo te salva de un ransomware?", o: ["Una copia reciente que no esté conectada a tu equipo", "Un disco externo que siempre está conectado", "La papelera de reciclaje", "Ninguno"], c: 0, e: "Lo conectado también se cifra.", lec: "23-7" },
    { t: "ord", p: "Ordena por prioridad (de mayor a menor) estas medidas para una persona que no tiene ninguna.", o: ["Actualizaciones automáticas y 2FA en el correo", "Contraseñas únicas con un gestor", "Respaldo de fotos y archivos", "Revisar permisos de las apps"], e: "Primero lo que detiene más ataques con menos esfuerzo.", lec: "23-8" }
  ],
  lecciones: [
    {
      id: "23-1", e: true, t: "Actualizaciones", d: "Por qué son la medida más importante.", min: 30,
      preg: "«Actualizar después». ¿Cuántas veces has pulsado ese botón? ¿Qué arriesgas cada vez?",
      obj: ["Explicar qué es una vulnerabilidad y un parche.", "Justificar por qué las actualizaciones son la medida más importante.", "Configurar actualizaciones automáticas y reconocer equipos sin soporte."],
      txt: `Todo programa tiene **errores**. Algunos son **vulnerabilidades**: fallas que permiten a un atacante hacer algo indebido (entrar, robar datos, instalar malware). Cuando el fabricante descubre una, publica un **parche** en una **actualización**.

## La carrera contra el tiempo
1. Se descubre una vulnerabilidad (a veces la descubre un investigador; a veces, los atacantes).
2. El fabricante publica el parche.
3. **En cuanto se publica**, los atacantes estudian el parche para saber qué falla cerró… y atacan a quien **no** actualizó.
Por eso posponer una actualización es dejar una puerta que **todos saben que está abierta**. WannaCry (lección 20.8) aprovechó una falla cuyo parche tenía dos meses publicado.

Una **vulnerabilidad de día cero** es la que se ataca **antes** de que exista parche. Son raras y caras; la mayoría de los ataques usan fallas **ya parchadas**.

## Qué actualizar
- **Sistema operativo** del celular y la computadora.
- **Navegador** (la puerta a internet más expuesta).
- **Apps** (en las tiendas, con actualización automática).
- **Router** (firmware, lección 8.9) y aparatos IoT (lección 24.7).
- Programas de oficina, lectores de PDF, juegos con conexión.

## Cómo hacerlo sin pensar
- Activa las **actualizaciones automáticas** en todo lo que lo permita.
- Deja que el equipo **se reinicie** (muchas actualizaciones no se aplican hasta reiniciar). Elige un horario nocturno.
- Mantén algo de **espacio libre** en el celular: sin espacio, no se actualiza.

## Equipos sin soporte
Cuando un fabricante deja de dar actualizaciones a un modelo o sistema (**fin de soporte**), las nuevas fallas ya no se arreglan nunca. Un celular que ya no recibe actualizaciones de seguridad:
- Puede seguir usándose para cosas sin riesgo (música, cámara sin conexión).
- **No** debería usarse para el banco ni el correo principal.
Antes de comprar un aparato, revisa **cuántos años de actualizaciones** promete el fabricante.

## Mito: «Las actualizaciones hacen lento mi equipo»
A veces una actualización grande nota en un equipo viejo, pero el riesgo de no actualizar es mucho mayor. Si el equipo ya no da para más, es momento de pensar en uno con soporte (y reciclar el viejo, lección 26.8).`,
      ej: { tit: "Revisión de actualizaciones en 5 minutos", txt: `| Aparato | Dónde | Qué revisar |
|---|---|---|
| Celular | Ajustes → Sistema / General → Actualización | que esté al día y en automático |
| Tienda de apps | Perfil → Actualizaciones | activar actualización automática |
| Computadora | Configuración → Actualizaciones | instalar pendientes y reiniciar |
| Navegador | Menú → Ayuda → Acerca de | se actualiza solo al abrir esta página |
| Router | Panel de administración (con permiso) | versión del firmware |` },
      herr: "H12",
      vida: "Hoy mismo revisa si tu celular tiene una actualización pendiente y deja que se instale esta noche.",
      err: ["Posponer actualizaciones durante semanas o meses.", "Usar para el banco un celular que ya no recibe actualizaciones.", "Actualizar el sistema pero olvidar el navegador y las apps."],
      ejer: [["¿Qué es un parche?", "Una corrección que el fabricante publica para cerrar una falla."], ["¿Por qué es peligroso posponer una actualización publicada?", "Porque los atacantes estudian el parche y atacan a quien no lo instaló."], ["¿Qué es una vulnerabilidad de día cero?", "Una falla que se ataca antes de que exista un parche."]],
      quiz: [
        { t: "om", p: "¿Qué hace un parche de seguridad?", o: ["Cierra una vulnerabilidad", "Cambia el fondo de pantalla", "Borra tus fotos", "Acelera la conexión"], c: 0, e: "Por eso hay que instalarlo." },
        { t: "vf", p: "La mayoría de los ataques aprovechan fallas que ya tenían parche disponible.", c: true, e: "Los días cero son raros." },
        { t: "om", crit: true, p: "Tu computadora tiene una actualización de seguridad pendiente desde hace un mes. ¿Qué haces?", o: ["La instalo hoy y reinicio", "Espero otro mes", "La desactivo", "Solo actualizo el fondo"], c: 0, e: "Cada día sin parche es una puerta abierta." },
        { t: "om", p: "¿Qué significa que un aparato llegó al fin de soporte?", o: ["Ya no recibe actualizaciones de seguridad", "Que está nuevo", "Que tiene garantía", "Que es más seguro"], c: 0, e: "No lo uses para cuentas importantes." },
        { t: "vf", p: "Basta con actualizar el sistema operativo; el navegador y las apps no importan.", c: false, e: "Todo lo que se conecta debe actualizarse." }
      ],
      res: ["Las vulnerabilidades se cierran con parches.", "Al publicarse un parche, empieza la carrera contra los atacantes.", "Actualiza sistema, navegador, apps, router e IoT, en automático.", "Reinicia para que se apliquen.", "Equipos sin soporte: no para cuentas importantes."]
    },
    {
      id: "23-2", e: true, t: "Antivirus y protección del sistema", d: "Lo que ya trae tu sistema; apps de tiendas oficiales.", min: 30,
      preg: "¿Necesitas comprar un antivirus? ¿O tu computadora y tu celular ya traen protección?",
      obj: ["Describir las protecciones integradas de los sistemas actuales.", "Explicar qué hace (y qué no) un antivirus.", "Instalar apps y programas de forma segura."],
      txt: `## Lo que ya viene incluido
Los sistemas actuales traen protecciones **integradas** y gratuitas:
| Protección | Qué hace |
|---|---|
| **Antivirus del sistema** (por ejemplo, el de Windows) y escaneo de apps en las tiendas | detecta y bloquea malware conocido y comportamientos sospechosos |
| **Cortafuegos** (*firewall*) | bloquea conexiones entrantes no autorizadas |
| **Tiendas oficiales** con revisión | revisan las apps antes de publicarlas (no es perfecto, pero filtra mucho) |
| **Aislamiento de apps** (*sandbox*) | cada app solo accede a lo que le das permiso |
| **Cifrado del disco** | protege tus datos si roban el aparato |
| **Navegación segura** en el navegador | avisa de sitios de phishing y descargas peligrosas |
| **Arranque seguro** | impide que malware se cargue antes que el sistema |

Para la mayoría de las personas, **mantener activas y actualizadas** estas protecciones es suficiente. Un antivirus de pago puede agregar funciones, pero no es obligatorio.

## Qué hace un antivirus
- Compara archivos con **firmas** de malware conocido.
- Observa **comportamientos** sospechosos (un programa que cifra cientos de archivos de golpe).
- Revisa descargas y adjuntos.

Qué **no** hace:
- No te protege de **entregar tu contraseña** en una página falsa.
- No detecta todo el malware nuevo.
- No sustituye actualizaciones, respaldos ni sentido común.

!> Cuidado con los **falsos antivirus**: anuncios o ventanas que dicen «tu equipo tiene 5 virus, descarga este limpiador». Son malware (lección 20.3). Y no instales **varios** antivirus a la vez: chocan entre sí.

## Instalar de forma segura
1. **Celular:** solo apps de la **tienda oficial** del sistema. No actives la instalación desde «orígenes desconocidos» salvo que sepas exactamente lo que haces.
2. **Computadora:** descarga programas del **sitio del fabricante** o de la tienda del sistema. Evita sitios de descargas con botones engañosos («DESCARGAR» gigante que es un anuncio).
3. **Antes de instalar,** revisa: desarrollador, número de descargas, reseñas recientes, permisos que pide. Una linterna que pide tus contactos es sospechosa.
4. **Nada de programas «crackeados»** ni «activadores»: son la vía número uno de troyanos.
5. **Extensiones del navegador:** pocas y de desarrolladores confiables; pueden leer todo lo que haces en la web.
6. **Desinstala** lo que no usas: menos programas, menos fallas posibles.

## Cuenta de usuario normal
En la computadora, usa para el día a día una cuenta **sin permisos de administrador**. Si algo intenta instalarse, el sistema te pedirá la contraseña de administrador: una oportunidad para pensar «¿yo pedí esto?».`,
      ej: { tit: "Revisar la protección de tu computadora", txt: `1. Abre la sección de **seguridad** del sistema.
2. Comprueba que la **protección contra virus y amenazas** esté activa y actualizada.
3. Comprueba que el **cortafuegos** esté activo.
4. Activa la **protección contra ransomware** o «acceso controlado a carpetas» si tu sistema la ofrece.
5. Revisa la lista de **programas instalados** y desinstala lo que no reconozcas o no uses.` },
      herr: "H12",
      vida: "Revisa las extensiones de tu navegador: borra las que no usas o no recuerdas haber instalado.",
      err: ["Instalar apps desde enlaces fuera de la tienda oficial.", "Creer que el antivirus te protege de todo, incluso del phishing.", "Instalar varios antivirus a la vez."],
      ejer: [["Menciona tres protecciones que ya trae tu sistema.", "Antivirus integrado, cortafuegos, tiendas revisadas, aislamiento de apps, cifrado del disco, navegación segura."], ["¿Qué no puede hacer un antivirus?", "Impedir que entregues tu contraseña en una página falsa, detectar todo el malware nuevo, sustituir actualizaciones y respaldos."], ["¿Por qué conviene una cuenta sin permisos de administrador?", "Porque si algo intenta instalarse, el sistema pide confirmación y puedes detectarlo."]],
      quiz: [
        { t: "om", p: "¿Qué hace un cortafuegos?", o: ["Bloquea conexiones no autorizadas", "Enfría la computadora", "Cifra contraseñas", "Imprime documentos"], c: 0, e: "Filtra el tráfico de red." },
        { t: "vf", p: "Para la mayoría de las personas, la protección integrada del sistema, activa y actualizada, es suficiente.", c: true, e: "Junto con buenos hábitos." },
        { t: "om", crit: true, p: "Una ventana dice «Tu equipo tiene 5 virus, descarga este limpiador». ¿Qué haces?", o: ["Cierro la ventana y no descargo nada", "Descargo el limpiador", "Llamo al número que aparece", "Doy mi tarjeta para el limpiador"], c: 0, e: "Es un falso antivirus." },
        { t: "om", p: "¿De dónde conviene instalar apps en el celular?", o: ["De la tienda oficial del sistema", "De enlaces en mensajes", "De sitios de descargas", "De memorias USB"], c: 0, e: "Están revisadas." },
        { t: "vf", p: "Un antivirus te protege de escribir tu contraseña en una página falsa.", c: false, e: "Para eso sirven el gestor y la atención al dominio." }
      ],
      res: ["Los sistemas traen antivirus, cortafuegos, aislamiento y cifrado.", "Mantenlos activos y actualizados.", "El antivirus no detiene el phishing ni sustituye respaldos.", "Instala solo desde tiendas oficiales o sitios del fabricante.", "Desinstala lo que no usas y evita los «cracks»."]
    },
    {
      id: "23-3", t: "Wifi público y VPN", d: "Riesgos reales; qué hace (y qué no) una VPN.", min: 35,
      preg: "Los anuncios dicen que sin una VPN «los hackers ven todo lo que haces». ¿Es cierto?",
      obj: ["Evaluar los riesgos reales del wifi público hoy.", "Explicar qué hace y qué no hace una VPN.", "Decidir cuándo conviene usar una VPN."],
      txt: `## Wifi público hoy
Hace años, en un wifi abierto cualquiera podía leer lo que enviabas. Hoy, la mayoría de los sitios y apps usan **HTTPS** (lección 5.6), así que el contenido viaja **cifrado** aunque la red sea abierta. Aun así hay riesgos:
- **Redes falsas** (*evil twin*) que imitan el nombre del lugar (lección 20.6).
- Ver **qué dominios** visitas (no el contenido).
- **Portales cautivos** falsos que piden datos o instalar algo.
- Aparatos con fallas sin parchar expuestos a otros en la misma red.

Reglas prácticas (repaso):
- Confirma el **nombre exacto** de la red.
- Nunca ignores el aviso **«Tu conexión no es privada»**.
- Para el **banco**, prefiere los **datos móviles**.
- Desactiva la **conexión automática** a redes abiertas y el **compartir archivos** en redes públicas.
- No instales nada que te pida el portal de un wifi.

## Qué es una VPN
Una **VPN** (red privada virtual) crea un **túnel cifrado** entre tu aparato y un servidor de la empresa de VPN. Todo tu tráfico viaja cifrado hasta ese servidor y sale a internet desde ahí.

| Una VPN **sí** | Una VPN **no** |
|---|---|
| oculta a la red local (el wifi del café, tu proveedor) qué sitios visitas | te hace **anónimo**: el proveedor de VPN ve tu tráfico y los sitios te reconocen por tu cuenta y tus cookies |
| cambia la IP con la que te ven los sitios | te protege del **phishing** ni del malware |
| protege en redes públicas no confiables | sustituye HTTPS, actualizaciones ni 2FA |
| permite a empresas dar acceso a su red interna a distancia | es necesaria para la mayoría de las personas en casa |

## Cuidado al elegir
- Al usar una VPN **trasladas tu confianza** de tu proveedor de internet a la empresa de VPN: elige una **reconocida**, con política clara de no guardar registros y, de preferencia, auditada.
- Desconfía de las **VPN gratuitas** desconocidas: algunas venden tus datos, muestran anuncios o incluso contienen malware. «Si es gratis, el producto eres tú» (lección 15.4).
- Las VPN de tu **escuela o trabajo** sirven para entrar a su red interna; úsalas para eso.

## ¿Cuándo usarla?
- En wifi públicos o de hoteles si necesitas hacer algo sensible y no tienes datos móviles.
- Si tu trabajo o escuela lo pide.
- Para la mayoría de la gente, en casa, con HTTPS y un router seguro, **no es indispensable**.`,
      ej: { tit: "¿Qué ve cada quien?", txt: `Ana revisa su correo en el wifi de un aeropuerto:
| Quién | Sin VPN | Con VPN |
|---|---|---|
| El wifi del aeropuerto | que se conecta a \`correo.ejemplo\` (no el contenido, por HTTPS) | solo que se conecta al servidor de la VPN |
| La empresa de VPN | — | que se conecta a \`correo.ejemplo\` |
| El servicio de correo | su cuenta, su IP real | su cuenta, la IP de la VPN |
En ningún caso el contenido es visible para el wifi, gracias a HTTPS. La VPN agrega privacidad frente a la red local, pero **el correo sigue sabiendo que es Ana**.` },
      herr: "H12",
      vida: "En tu celular, revisa la lista de redes wifi guardadas y borra las públicas que ya no usas, para que no se conecte solo a redes con nombres repetidos.",
      err: ["Creer que una VPN te hace anónimo.", "Instalar cualquier VPN gratuita desconocida.", "Pensar que con VPN ya no importan el phishing ni las actualizaciones."],
      ejer: [["¿Qué protege HTTPS en un wifi público?", "El contenido de lo que envías y recibes, aunque la red sea abierta."], ["Menciona dos cosas que una VPN no hace.", "No te hace anónimo, no protege del phishing ni del malware, no sustituye actualizaciones ni 2FA."], ["¿Por qué desconfiar de una VPN gratuita desconocida?", "Porque puede vender tus datos, mostrar anuncios o tener malware; ve todo tu tráfico."]],
      quiz: [
        { t: "om", p: "¿Qué hace una VPN?", o: ["Crea un túnel cifrado hasta un servidor de la VPN", "Te hace totalmente anónimo", "Elimina virus", "Acelera siempre internet"], c: 0, e: "Traslada tu confianza a la empresa de VPN." },
        { t: "vf", p: "Con una VPN los sitios ya no saben quién eres aunque inicies sesión.", c: false, e: "Tu cuenta y tus cookies te identifican." },
        { t: "om", crit: true, p: "En el wifi de un hotel, al abrir tu correo aparece «Tu conexión no es privada». ¿Qué haces?", o: ["No continúo y uso datos móviles", "Hago clic en «Continuar de todos modos»", "Desactivo el antivirus", "Reinicio el router del hotel"], c: 0, e: "Puede haber un intermediario." },
        { t: "vf", p: "Gracias a HTTPS, en un wifi abierto el contenido de tus páginas viaja cifrado.", c: true, e: "Pero cuidado con las redes falsas." },
        { t: "om", p: "¿Qué riesgo tiene una VPN gratuita desconocida?", o: ["Que venda tus datos o contenga malware", "Ninguno", "Que sea demasiado segura", "Que no use internet"], c: 0, e: "Ve todo tu tráfico." }
      ],
      res: ["Hoy HTTPS cifra el contenido incluso en wifi abiertos.", "Los riesgos siguen: redes falsas, portales falsos, avisos ignorados.", "Una VPN crea un túnel cifrado y oculta tu tráfico a la red local.", "No da anonimato ni protege del phishing.", "Elige una VPN reconocida; en casa no suele ser indispensable."]
    },
    {
      id: "23-4", t: "Seguridad en el celular", d: "Bloqueo, permisos, encontrar y borrar a distancia.", min: 35,
      preg: "Tu celular tiene tus fotos, mensajes, correo, banco y redes. Si mañana lo pierdes en el transporte, ¿qué tan expuesto quedarías?",
      obj: ["Configurar un bloqueo de pantalla seguro.", "Revisar y limitar los permisos de las apps.", "Preparar el celular para perderlo o que lo roben."],
      txt: `El celular es la **llave** de tu vida digital: recibe los códigos de verificación, tiene sesiones abiertas y guarda tus fotos. Protegerlo es prioritario.

## 1. Bloqueo de pantalla
- Usa un **PIN de 6 dígitos o más**, una contraseña o un patrón largo; agrega **huella o cara** por comodidad.
- Evita \`123456\`, \`000000\`, tu fecha de nacimiento o patrones en forma de letra.
- Que la pantalla se **bloquee sola** en 30 segundos a 1 minuto.
- Oculta el **contenido de las notificaciones** en la pantalla bloqueada: los códigos de verificación se pueden leer sin desbloquear.
- No compartas tu código ni «como prueba de confianza» (lección 20.5).

## 2. Permisos de las apps
Cada app debe tener **solo** los permisos que necesita:
| Permiso | Pregunta |
|---|---|
| Ubicación | ¿necesita saber dónde estoy? ¿siempre o solo mientras la uso? |
| Cámara y micrófono | ¿tiene sentido para lo que hace? |
| Contactos | ¿por qué una linterna querría mis contactos? |
| Fotos | ¿todas o solo las que elijo? |
| Accesibilidad / administrador | muy poderosos: solo apps de total confianza |
Revisa en **Ajustes → Privacidad / Permisos** y quita lo que sobra. Muchos sistemas retiran permisos solos a las apps que no usas.

## 3. Prepárate para perderlo
- Activa la función de **encontrar mi dispositivo** del sistema: permite **localizarlo, hacerlo sonar, bloquearlo y borrarlo a distancia**.
- Prueba que funciona entrando desde otro aparato.
- Activa el **respaldo automático** de fotos y contactos (lección 12.4).
- Pide a tu compañía un **PIN de la SIM** para que no la usen en otro teléfono para recibir tus SMS.
- Anota el **IMEI** del teléfono (marca \`*#06#\`) para reportarlo si lo roban.

## Si lo pierdes o te lo roban
1. Desde otro aparato, **localízalo** y, si no lo recuperas, **bloquéalo** y **bórralo** a distancia.
2. Llama a tu **compañía telefónica** para suspender la línea y la SIM.
3. Avisa a tu **banco** si tenías apps bancarias.
4. Cambia las contraseñas del correo y cierra las sesiones de ese aparato en tus cuentas.
5. Denuncia el robo y reporta el IMEI.

## Otros hábitos
- Actualiza el sistema y las apps (lección 23.1).
- No cargues el celular en **puertos USB públicos** desconocidos: usa tu cargador o un cable solo de carga.
- Desactiva Bluetooth y wifi cuando no los uses en lugares públicos (ahorra batería y reduce exposición).
- Antes de **vender o regalar** tu celular: cierra sesión de tus cuentas, quita la cuenta del sistema (para desactivar el bloqueo antirrobo) y **restablece de fábrica**.`,
      ej: { tit: "La configuración de Pablo", txt: `| Antes | Después |
|---|---|
| Patrón en forma de L | PIN de 6 dígitos + huella |
| Notificaciones completas en pantalla bloqueada | contenido oculto |
| Linterna con permiso de ubicación y contactos | permisos retirados |
| «Encontrar mi dispositivo» apagado | encendido y probado |
| Sin respaldo de fotos | respaldo automático en la nube |
Tiempo total: 15 minutos.` },
      herr: "H12",
      vida: "Pide a alguien que te llame mientras tu celular está bloqueado: ¿se ve el contenido de los mensajes en la pantalla? Si sí, ocúltalo.",
      err: ["Usar un PIN obvio o no usar bloqueo.", "Dar todos los permisos que piden las apps sin pensar.", "No activar «encontrar mi dispositivo» hasta que ya se perdió."],
      ejer: [["¿Por qué ocultar el contenido de las notificaciones en la pantalla bloqueada?", "Porque los códigos de verificación y mensajes se podrían leer sin desbloquear."], ["¿Qué puedes hacer con «encontrar mi dispositivo»?", "Localizarlo, hacerlo sonar, bloquearlo y borrarlo a distancia."], ["¿Qué haces antes de vender tu celular?", "Cerrar sesiones, quitar la cuenta del sistema y restablecer de fábrica."]],
      quiz: [
        { t: "om", p: "¿Qué bloqueo de pantalla es más seguro?", o: ["PIN de 6 dígitos al azar + huella", "Sin bloqueo", "123456", "Patrón en forma de L"], c: 0, e: "Evita lo obvio." },
        { t: "om", p: "Una app de linterna pide acceso a tus contactos. ¿Qué haces?", o: ["Lo niego: no lo necesita", "Lo acepto", "Le doy también la ubicación", "Le doy acceso de administrador"], c: 0, e: "Solo los permisos necesarios." },
        { t: "om", crit: true, p: "Pierdes tu celular en el transporte. ¿Qué haces primero?", o: ["Desde otro aparato lo localizo o bloqueo y borro a distancia; suspendo la línea", "Espero una semana", "Publico mi contraseña para que me lo devuelvan", "Nada"], c: 0, e: "Cuanto antes, mejor." },
        { t: "vf", p: "Es buena idea cargar el celular en cualquier puerto USB público.", c: false, e: "Usa tu cargador o un cable solo de carga." },
        { t: "vf", p: "Conviene activar «encontrar mi dispositivo» antes de perder el celular.", c: true, e: "Después ya no se puede." }
      ],
      res: ["Bloqueo con PIN de 6+ dígitos y huella; notificaciones ocultas.", "Revisa permisos: solo lo necesario.", "Activa y prueba «encontrar mi dispositivo»; respalda fotos.", "Si lo pierdes: localizar, bloquear, borrar, suspender línea, avisar al banco.", "Antes de vender: cerrar sesiones y restablecer."]
    },
    {
      id: "23-5", e: true, t: "Privacidad", d: "Ajustes de privacidad, rastreo, ubicación y datos que regalas.", min: 35,
      preg: "«No tengo nada que esconder». ¿Entonces le darías tu celular desbloqueado a un desconocido por una hora?",
      obj: ["Explicar por qué la privacidad importa aunque «no tengas nada que esconder».", "Identificar cómo te rastrean las apps y los sitios.", "Aplicar ajustes de privacidad concretos."],
      txt: `**Privacidad** no es esconder algo malo: es **decidir tú** qué información compartes, con quién y para qué. Todos tenemos cosas que no queremos que cualquiera sepa: dónde vivimos, cuánto ganamos, nuestra salud, nuestras conversaciones.

## Cómo te rastrean
- **Cookies y rastreadores** en sitios web que siguen lo que visitas para mostrarte publicidad (lección 17.5).
- **Identificadores publicitarios** del celular que comparten las apps.
- **Ubicación:** apps que la piden «siempre»; fotos con coordenadas GPS en sus metadatos.
- **Huella del navegador:** combinación de tu navegador, pantalla, fuentes e idioma que te identifica aunque borres cookies.
- **Corredores de datos:** empresas que compran y combinan datos de muchas fuentes para crear perfiles.
- **Lo que tú publicas** (lección 15.8).

## Ajustes que puedes cambiar hoy
### En el celular
- **Ubicación:** «solo mientras se usa la app» o «nunca» para las que no la necesitan; desactiva la **ubicación precisa** donde no haga falta.
- **Rastreo entre apps:** desactívalo o pide que las apps no te rastreen; restablece o borra el **identificador de publicidad**.
- **Historial de ubicaciones** de tu cuenta: revísalo y bórralo o desactívalo si no lo usas.
- **Metadatos de fotos:** quita la ubicación antes de compartir fotos públicas.

### En el navegador
- Bloquea las **cookies de terceros** y activa la protección contra rastreo.
- Revisa los permisos de sitios (ubicación, cámara, notificaciones).
- Considera un **buscador** que no guarde tu historial.

### En tus cuentas
- Entra al panel de **privacidad** de tus cuentas grandes (correo, redes): revisa qué guardan (búsquedas, voz, ubicación) y bórralo o pausa lo que no quieras.
- **Personalización de anuncios:** desactívala si prefieres.
- Revisa qué **apps de terceros** tienen acceso a tu cuenta («Iniciar sesión con…») y quita las que no uses.

## Modo incógnito: lo que sí y lo que no
El modo incógnito **no guarda historial ni cookies en tu aparato** al cerrarlo. **No** te oculta de tu proveedor de internet, de la red de la escuela o el trabajo, ni de los sitios donde inicias sesión. Es útil en una computadora compartida, no para ser anónimo.

## Antes de dar tus datos
Pregúntate: ¿para qué los quieren?, ¿son necesarios?, ¿qué pasa si se filtran? Muchas veces puedes dejar campos opcionales vacíos o usar un **correo alternativo** para registros poco importantes.`,
      ej: { tit: "Lo que revela una foto", txt: `Lucía publica una foto de su perro en el parque.
- **Metadatos:** coordenadas GPS de su casa (la tomó en el patio), modelo de su celular, fecha y hora.
- **Fondo:** el número de su casa y el uniforme de su escuela.
Sin querer, publicó dónde vive y a qué escuela va. **Solución:** quitar la ubicación de las fotos en la configuración de la cámara y revisar el fondo antes de publicar.` },
      herr: "H12",
      vida: "Abre los ajustes de ubicación de tu celular y revisa cuántas apps tienen acceso «siempre». Cambia todas las que puedas a «mientras se usa» o «nunca».",
      err: ["Pensar que la privacidad solo importa a quien hace algo malo.", "Creer que el modo incógnito te hace anónimo.", "Publicar fotos sin revisar los metadatos ni el fondo."],
      ejer: [["¿Qué es la privacidad?", "Decidir tú qué información compartes, con quién y para qué."], ["Menciona tres formas en que te rastrean.", "Cookies y rastreadores, identificador publicitario, ubicación, huella del navegador, corredores de datos, lo que publicas."], ["¿De qué no te protege el modo incógnito?", "De tu proveedor de internet, de la red de la escuela o trabajo y de los sitios donde inicias sesión."]],
      quiz: [
        { t: "om", p: "¿Qué hace el modo incógnito?", o: ["No guarda historial ni cookies en tu aparato al cerrarlo", "Te hace anónimo en internet", "Bloquea todos los virus", "Oculta tu IP"], c: 0, e: "Útil en computadoras compartidas." },
        { t: "vf", p: "Una foto puede contener las coordenadas GPS de donde se tomó.", c: true, e: "En sus metadatos." },
        { t: "om", p: "¿Qué ajuste de ubicación es el más recomendable para la mayoría de las apps?", o: ["Solo mientras se usa, o nunca", "Siempre", "Ubicación precisa para todas", "Compartirla en público"], c: 0, e: "Menos datos regalados." },
        { t: "om", p: "¿Qué son los corredores de datos?", o: ["Empresas que compran y combinan datos para crear perfiles", "Atletas", "Cables de red", "Antivirus"], c: 0, e: "Venden perfiles detallados." },
        { t: "vf", p: "Si no tienes nada que esconder, la privacidad no te importa.", c: false, e: "Todos tenemos información que no queremos que cualquiera conozca." }
      ],
      res: ["Privacidad es decidir qué compartes y con quién.", "Te rastrean cookies, identificadores, ubicación, huella del navegador y corredores de datos.", "Ajusta ubicación, rastreo entre apps, cookies y paneles de privacidad.", "El modo incógnito no da anonimato.", "Antes de dar datos: ¿para qué y qué pasa si se filtran?"]
    },
    {
      id: "23-6", t: "Niños y adolescentes en línea", d: "Control parental, acoso, grooming y hablar en confianza.", min: 30,
      preg: "¿Qué protege más a un niño en internet: una app de control parental o un adulto con quien pueda hablar de todo?",
      obj: ["Reconocer los riesgos principales para niños y adolescentes.", "Usar el control parental adecuado a cada edad.", "Saber qué hacer ante acoso, grooming o sextorsión."],
      txt: `Internet es un lugar para aprender, crear y convivir, también para los más jóvenes. Los riesgos existen y se manejan mejor con **confianza y acompañamiento** que solo con prohibiciones.

## Riesgos principales
| Riesgo | Qué es |
|---|---|
| **Ciberacoso** | burlas, amenazas, exclusión, difusión de fotos o rumores por medios digitales, a menudo entre compañeros |
| **Grooming** | un adulto que se gana la confianza de un menor (a veces fingiendo ser otro menor) con fines sexuales |
| **Sextorsión** | amenazar con publicar fotos íntimas para conseguir más fotos o dinero |
| **Contenido inapropiado** | violencia, contenido sexual, retos peligrosos, autolesiones |
| **Sobreexposición** | publicar datos que permiten ubicar al menor (escuela, horarios, casa) |
| **Estafas** en juegos | «monedas gratis» que piden contraseñas o pagos |
| **Uso excesivo** | afecta el sueño, el estudio y el ánimo (lección 15.7) |

## Señales de grooming
- Un contacto que da **muchos halagos** y regalos (saldo, monedas de juegos).
- Pide **secretos**: «esto es solo entre tú y yo».
- Quiere pasar a una **app privada** o pide **fotos**.
- Intenta **aislar** al menor de su familia («ellos no te entienden»).
- Propone **verse en persona**.

## Control parental según la edad
| Edad | Enfoque |
|---|---|
| Niños pequeños | aparatos en espacios comunes, apps y contenidos elegidos por adultos, filtros activos, sin redes sociales |
| Preadolescentes | filtros y límites de tiempo acordados, aprobación de descargas, conversación frecuente |
| Adolescentes | más autonomía con acuerdos claros, privacidad respetada, revisión conjunta de ajustes de privacidad |
Las herramientas integradas del sistema y de las tiendas permiten **filtrar contenido, limitar tiempo y aprobar compras**. Úsalas **explicando por qué**, no en secreto: la vigilancia oculta rompe la confianza.

## La regla más importante
Que niños y adolescentes sepan: **«Si algo te incomoda, te da miedo o te pide secretos, cuéntamelo; no te vas a meter en problemas»**. Muchos no hablan por miedo a que les quiten el celular.

## Si pasa algo
1. **No borrar**: guardar capturas, nombres de usuario, enlaces y fechas.
2. **No responder** ni negociar con el agresor; **no pagar ni enviar más** en una sextorsión.
3. **Bloquear y reportar** en la plataforma.
4. **Contarle** a un adulto de confianza; en la escuela, al personal responsable.
5. **Denunciar** ante la autoridad: el grooming y la difusión de imágenes íntimas de menores son delitos graves en casi todos los países. Muchas plataformas tienen herramientas para **retirar imágenes íntimas** de menores.
6. **Cuidar el ánimo**: buscar apoyo emocional; la víctima nunca tiene la culpa.`,
      ej: { tit: "Un acuerdo familiar de uso", txt: `1. Los aparatos se cargan **fuera del cuarto** por la noche.
2. Antes de descargar un juego o app, lo platicamos.
3. Nada de compartir escuela, dirección ni fotos con uniforme.
4. Si alguien pide secretos o fotos, **se cuenta** (y nadie se enoja con quien lo cuenta).
5. Revisamos juntos los ajustes de privacidad cada inicio de ciclo escolar.
Firmado por todos (también los adultos cumplen el punto 1).` },
      herr: "H12",
      vida: "Si tienes hermanos o primos menores, platica con ellos sobre la regla «si algo te incomoda, me lo cuentas». Si eres menor, identifica a qué adulto le contarías.",
      err: ["Vigilar en secreto en lugar de acompañar.", "Castigar a quien cuenta un problema (deja de contar).", "Pagar o enviar más fotos ante una sextorsión."],
      ejer: [["¿Qué es el grooming?", "Un adulto que se gana la confianza de un menor con fines sexuales."], ["Menciona tres señales de grooming.", "Muchos halagos y regalos, pedir secretos, pasar a apps privadas, pedir fotos, aislar de la familia, proponer verse."], ["¿Qué se hace primero ante un caso de acoso?", "Guardar pruebas, no responder, bloquear y reportar, y contarlo a un adulto de confianza."]],
      quiz: [
        { t: "om", p: "Un contacto en línea le pide a un menor que guarde un secreto y le envíe fotos. ¿Qué es?", o: ["Una señal de grooming", "Una amistad normal", "Un concurso", "Publicidad"], c: 0, e: "Hay que contarlo y denunciar." },
        { t: "om", crit: true, p: "Alguien amenaza con publicar una foto íntima de un adolescente si no envía más. ¿Qué debe hacer?", o: ["No enviar ni pagar, guardar pruebas, bloquear, reportar y contarlo a un adulto", "Enviar más para que se calme", "Pagar en secreto", "Borrar todo y callar"], c: 0, e: "Ceder no detiene la extorsión." },
        { t: "vf", p: "El control parental funciona mejor si se explica y se acuerda que si se usa en secreto.", c: true, e: "La confianza es la mejor protección." },
        { t: "om", p: "¿Qué dato no conviene que un niño publique?", o: ["Su escuela y horarios", "Su color favorito", "Un dibujo", "Su libro favorito"], c: 0, e: "Permite ubicarlo." },
        { t: "vf", p: "La víctima de ciberacoso tiene la culpa por haber publicado algo.", c: false, e: "La culpa es de quien acosa." }
      ],
      res: ["Riesgos: ciberacoso, grooming, sextorsión, contenido inapropiado, sobreexposición.", "Señales de grooming: halagos, secretos, aislar, pedir fotos.", "Control parental según la edad, explicado y acordado.", "Regla de oro: si algo incomoda, se cuenta sin castigo.", "Ante un caso: pruebas, bloquear, reportar, contar y denunciar."]
    },
    {
      id: "23-7", t: "Respaldos contra ransomware", d: "Respaldo desconectado y probar restaurar.", min: 30,
      preg: "Dices que tienes respaldo. ¿Cuándo fue la última vez que intentaste recuperar un archivo desde él?",
      obj: ["Diseñar un respaldo resistente al ransomware.", "Distinguir sincronización, versiones y respaldo.", "Probar la restauración periódicamente."],
      txt: `El ransomware (lección 20.4) cifra **todo lo que alcanza**: tu disco, las carpetas sincronizadas, los discos conectados y las unidades de red. Un respaldo solo te salva si el ransomware **no puede tocarlo**.

## Repaso: 3-2-1
- **3** copias de tus datos (el original y dos respaldos).
- **2** tipos de medio distintos (por ejemplo, disco externo y nube).
- **1** copia **fuera de casa** o **desconectada** (lecciones 12.4 y 20.4).

## Lo que no es respaldo (o no basta)
| | ¿Protege del ransomware? |
|---|---|
| **Sincronización** en la nube | no por sí sola: sincroniza también los archivos cifrados |
| **Versiones anteriores** en la nube | ayuda: muchos servicios guardan versiones de 30 días o más y permiten restaurar |
| **Disco externo siempre conectado** | no: también se cifra |
| **Disco externo que conectas solo para respaldar** | sí, mientras esté desconectado |
| **Respaldo en la nube con versiones y protección contra borrado** | sí |
| **Papelera de reciclaje** | no |

## Un plan sencillo para casa
1. **Fotos del celular:** respaldo automático en la nube con versiones.
2. **Documentos de la computadora:** carpeta sincronizada en la nube **más** un respaldo semanal o mensual en un **disco externo** que se desconecta y se guarda en un cajón.
3. **Una vez al año**, una copia en otro lugar (casa de un familiar) o un segundo servicio en la nube.

## Para negocios y escuelas
- Respaldos **inmutables** (que no se pueden borrar ni cambiar durante un tiempo) o **fuera de línea**.
- Credenciales de respaldo **separadas** de las cuentas normales, con 2FA.
- **Plan de recuperación** por escrito: quién hace qué, en qué orden se restauran los sistemas.

## Probar restaurar
Un respaldo que nunca se probó es una **esperanza**, no un respaldo.
- **Cada mes o trimestre**, intenta recuperar algunos archivos al azar.
- Abre los archivos recuperados: ¿funcionan?
- Mide cuánto tardas: ¿cuánto tiempo estarías sin tus datos?
- Revisa que el respaldo automático **siga funcionando** (a veces se detiene por falta de espacio o una contraseña cambiada).

## Antes de restaurar tras un ataque
1. Limpia o reinstala el sistema (si no, el ransomware vuelve a cifrar).
2. Cambia contraseñas.
3. Conecta el disco de respaldo **solo** cuando el equipo esté limpio.`,
      ej: { tit: "Simulacro de restauración", txt: `Mariana hace un simulacro cada trimestre:
1. Elige 5 archivos al azar (una foto de 2023, un trabajo escolar, una hoja de cálculo…).
2. Los busca en el disco externo y en las versiones de la nube.
3. Los restaura en una carpeta de prueba y los abre.
4. Anota la fecha y lo que encontró.
**Resultado del último simulacro:** el respaldo del disco se había detenido hace 2 meses porque estaba lleno. Lo descubrió antes de necesitarlo.` },
      herr: "H12",
      vida: "Hoy, intenta recuperar una foto vieja desde tu respaldo (la nube o tu disco). Si no puedes, ya sabes qué arreglar.",
      err: ["Dejar el disco de respaldo siempre conectado.", "Confiar en la sincronización como único respaldo.", "No probar nunca la restauración."],
      ejer: [["¿Por qué un disco de respaldo siempre conectado no protege del ransomware?", "Porque el ransomware cifra todo lo que alcanza, incluido ese disco."], ["¿Qué diferencia hay entre sincronizar y respaldar?", "Sincronizar copia los cambios (incluidos los dañinos) a todos lados; respaldar guarda copias independientes que permiten volver atrás."], ["¿Qué haces antes de restaurar tras un ataque?", "Limpiar o reinstalar el sistema y cambiar contraseñas; luego conectar el respaldo."]],
      quiz: [
        { t: "om", p: "¿Qué significa el «1» de la regla 3-2-1?", o: ["Una copia fuera de casa o desconectada", "Un solo archivo", "Un disco siempre conectado", "Una contraseña"], c: 0, e: "La que el ransomware no alcanza." },
        { t: "vf", p: "La sincronización en la nube por sí sola es un respaldo completo contra ransomware.", c: false, e: "Sincroniza también lo cifrado; las versiones ayudan." },
        { t: "om", crit: true, p: "¿Cuál de estos respaldos sobrevive a un ransomware?", o: ["Un disco externo guardado desconectado en un cajón", "Una carpeta en el mismo disco", "Un disco siempre conectado", "La papelera"], c: 0, e: "Desconectado = fuera de alcance." },
        { t: "om", p: "¿Por qué conviene probar la restauración?", o: ["Para comprobar que el respaldo funciona antes de necesitarlo", "Para gastar espacio", "Porque borra virus", "No conviene"], c: 0, e: "Un respaldo sin probar es una esperanza." },
        { t: "vf", p: "Antes de restaurar tras un ataque hay que limpiar o reinstalar el sistema.", c: true, e: "Si no, se vuelve a cifrar." }
      ],
      res: ["El ransomware cifra todo lo que alcanza.", "3-2-1 con una copia desconectada o con versiones protegidas.", "Sincronizar no es respaldar; las versiones ayudan.", "Prueba restaurar cada mes o trimestre.", "Antes de restaurar: limpia el sistema y cambia contraseñas."]
    },
    {
      id: "23-8", e: true, t: "Tu plan de seguridad personal", d: "Lista de 20 puntos con prioridad y seguimiento.", min: 40,
      preg: "Aprendiste muchísimo en este nivel. ¿Por dónde empiezas para que no se quede en teoría?",
      obj: ["Evaluar tu situación de seguridad con una lista de revisión.", "Priorizar las medidas por impacto y esfuerzo.", "Crear un plan con fechas y revisión periódica."],
      txt: `La seguridad no es un producto que se compra, sino un conjunto de **hábitos**. Este plan convierte el nivel 7 en acciones.

## Paso 1: tu diagnóstico
Abre [Mi plan de seguridad](#/plan-seguridad) (herramienta H12). Tiene **20 puntos** con prioridad alta, media o baja. Marca **solo** lo que ya haces de verdad. Obtendrás un puntaje y una lista de pendientes ordenada.

## Paso 2: prioriza
No intentes todo en un día. Ordena por **impacto** (cuántos ataques detiene) y **esfuerzo**:
| Prioridad | Medidas | Por qué |
|---|---|---|
| **Primero** (esta semana) | actualizaciones automáticas; verificación en dos pasos en el correo principal; bloqueo de pantalla seguro; contraseña única del correo | detienen la mayoría de los ataques con poco esfuerzo |
| **Después** (este mes) | gestor de contraseñas y cambiar las repetidas; respaldo 3-2-1; encontrar mi dispositivo; 2FA en banco y redes | protegen tus cuentas y datos importantes |
| **Luego** (este trimestre) | revisar permisos y privacidad; router seguro; cerrar cuentas viejas; palabra clave familiar; aparatos IoT | reducen tu exposición |

## Paso 3: agenda
Escribe al lado de cada pendiente **cuándo** lo harás. Las tareas con fecha se cumplen mucho más que las «algún día».

## Paso 4: revisión periódica
- **Cada mes:** ¿hay actualizaciones pendientes? ¿funciona el respaldo?
- **Cada trimestre:** simulacro de restauración; revisión de permisos y sesiones abiertas.
- **Cada año:** revisión completa del plan; contraseñas de cuentas importantes; ayudar a un familiar con la suya.

## Paso 5: el plan de emergencia
Ten a la mano (en papel y en tu gestor):
- Número **oficial** de tu banco y cómo bloquear tus tarjetas desde la app.
- Cómo usar «encontrar mi dispositivo» desde otro aparato.
- Dónde están tus **códigos de respaldo** de la 2FA.
- A quién llamar en tu familia y la **palabra clave**.
- La sección [Qué hacer si te estafaron](#/si-te-estafaron).

## Las 10 ideas del nivel 7
1. La mayoría de los ataques engañan a personas o aprovechan descuidos.
2. Para y verifica por otro canal ante prisa + datos, códigos o dinero.
3. Nunca compartas códigos de verificación.
4. Actualiza todo, en automático.
5. Contraseñas largas, únicas y en un gestor.
6. Verificación en dos pasos, empezando por el correo.
7. Respaldos 3-2-1 con una copia desconectada, y pruébalos.
8. Instala solo desde fuentes oficiales.
9. Cuida tu privacidad y la de tu familia.
10. Si caes, actúa rápido, sin vergüenza, y denuncia.`,
      ej: { tit: "El plan de Daniel (puntaje inicial 21 %)", txt: `| Semana | Acción | Hecho |
|---|---|---|
| 1 | Actualizaciones automáticas en celular y laptop | ✓ |
| 1 | 2FA con app autenticadora en el correo; códigos de respaldo impresos | ✓ |
| 2 | Gestor de contraseñas; cambiar correo, banco y redes | ✓ |
| 3 | Respaldo de fotos en la nube + disco externo mensual | ✓ |
| 4 | Encontrar mi dispositivo, PIN de 6 dígitos, permisos | ✓ |
| Mes 2 | Router: contraseña de administración, WPA3, firmware (con permiso de sus papás) | pendiente |
Puntaje al mes: 74 %. **No se trata de llegar al 100 % el primer día, sino de avanzar.**` },
      herr: "H12",
      rubrica: [
        ["Diagnóstico", "No completé la lista", "Marqué algunos puntos", "Completé los 20 puntos con honestidad", "Además revisé cada aparato y cuenta para confirmar"],
        ["Prioridades", "Sin orden", "Elegí pendientes al azar", "Ordené por impacto y esfuerzo", "Además justifiqué cada prioridad con lo aprendido"],
        ["Acciones con fecha", "Ninguna", "Algunas sin fecha", "Pendientes con fecha y responsable", "Además ya completé las de prioridad alta"],
        ["Plan de emergencia", "No lo tengo", "Incompleto", "Tengo números oficiales, códigos de respaldo y contactos", "Además lo compartí con mi familia y acordamos la palabra clave"]
      ],
      vida: "Imprime tu plan desde H12 y pégalo donde lo veas. Programa en tu calendario un recordatorio mensual de «revisión de seguridad».",
      err: ["Intentar hacerlo todo en un día y abandonar.", "Marcar como hecho lo que solo «piensas hacer».", "No tener un plan de emergencia escrito."],
      ejer: [["¿Qué tres medidas harías primero?", "Actualizaciones automáticas, 2FA en el correo principal y bloqueo de pantalla seguro (y contraseña única del correo)."], ["¿Qué debe incluir tu plan de emergencia?", "Número oficial del banco, cómo bloquear tarjetas, encontrar mi dispositivo, códigos de respaldo, contactos y palabra clave."], ["¿Cada cuánto revisarías tu respaldo?", "Cada mes que funcione; cada trimestre un simulacro de restauración."]],
      quiz: [
        { t: "om", p: "¿Qué conviene hacer primero en un plan de seguridad?", o: ["Medidas de alto impacto y poco esfuerzo, como actualizaciones y 2FA", "Comprar un antivirus caro", "Cambiar de celular", "Nada"], c: 0, e: "Detienen la mayoría de los ataques." },
        { t: "vf", p: "La seguridad es un producto que se compra una vez.", c: false, e: "Es un conjunto de hábitos." },
        { t: "om", crit: true, p: "Alguien te pide por mensaje el código de verificación de tu cuenta «para ayudarte». ¿Qué haces?", o: ["No lo comparto nunca", "Lo comparto si parece amable", "Lo comparto con amigos", "Lo publico"], c: 0, e: "Regla de oro del nivel." },
        { t: "om", p: "¿Por qué ponerle fecha a cada pendiente?", o: ["Porque las tareas con fecha se cumplen más", "Por estética", "No sirve", "Para olvidarlas"], c: 0, e: "Del «algún día» al «el martes»." },
        { t: "vf", p: "Un plan de emergencia escrito ayuda a actuar rápido si te estafan o pierdes el celular.", c: true, e: "En crisis no se piensa bien." }
      ],
      res: ["Diagnostica con la lista de 20 puntos de H12.", "Prioriza por impacto y esfuerzo: actualizaciones y 2FA primero.", "Pon fechas y revisa cada mes, trimestre y año.", "Ten un plan de emergencia escrito.", "La seguridad es un hábito: avanza poco a poco."]
    }
  ]
});
