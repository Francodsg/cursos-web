// M20. Hackers y amenazas
registrarModulo({
  id: "m20", n: 20, nivel: 7, titulo: "Hackers y amenazas", quizMin: 25, quizN: 15,
  objetivo: "Explicar qué es un hacker, por qué se ataca y cómo funcionan los principales tipos de malware y ataques, para reconocerlos y defenderte.",
  clave: "hacker sombrero blanco negro gris hacking etico ciberdelito malware virus gusano troyano ransomware spyware adware stalkerware ddos intermediario red falsa fuga de datos filtracion morris iloveyou wannacry botnet",
  actividades: ["**Revisa las apps instaladas** en tu celular y sus permisos (cámara, micrófono, ubicación, contactos). Desinstala las que no usas.", "(Opcional) Consulta en un servicio público y reconocido de fugas de datos si tu correo apareció en alguna filtración, y cambia las contraseñas afectadas.", "Juega con S24: compara cómo se propaga un gusano en una red con equipos actualizados y sin actualizar."],
  sims: ["S24"], herr: [], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "rel", p: "Relaciona cada amenaza con lo que hace.", pares: [["Virus", "Se pega a archivos y se activa al abrirlos"], ["Gusano", "Se copia solo de equipo en equipo por la red"], ["Troyano", "Se disfraza de programa útil"], ["Ransomware", "Cifra tus archivos y pide rescate"]], e: "Lección 20.3 y 20.4.", lec: "20-3" },
    { t: "om", p: "¿Cuál es la mejor defensa contra el ransomware?", o: ["Tener respaldos desconectados y probados", "Pagar el rescate", "Apagar el monitor", "Cambiar el fondo de pantalla"], c: 0, e: "Con un respaldo recuperas tus archivos sin pagar.", lec: "20-4" },
    { t: "vf", p: "Hackear la cuenta de otra persona «solo para ver» es legal si no borras nada.", c: false, e: "Entrar sin permiso a sistemas o cuentas ajenas es delito en casi todos los países.", lec: "20-1" },
    { t: "om", p: "¿Qué tienen en común WannaCry y muchos otros ataques masivos?", o: ["Aprovecharon equipos sin actualizar", "Solo atacaron celulares", "Necesitaban acceso físico", "Fueron inofensivos"], c: 0, e: "La actualización ya existía; muchos no la habían instalado.", lec: "20-8" },
    { t: "ord", p: "Ordena lo que conviene hacer si te avisan que tu correo apareció en una fuga de datos.", o: ["Cambiar la contraseña de esa cuenta", "Cambiarla en otros sitios donde la repetías", "Activar la verificación en dos pasos", "Estar atento a correos de phishing"], e: "Primero cierra la puerta; luego refuerza.", lec: "20-7" }
  ],
  lecciones: [
    {
      id: "20-1", e: true, t: "Qué es un hacker", d: "Origen de la palabra; sombrero blanco, gris y negro; el hacking ético y la ley.", min: 35,
      preg: "En las películas, un hacker teclea rápido en una pantalla verde y «entra al sistema» en segundos. ¿Así es en la realidad? ¿Todos los hackers son delincuentes?",
      obj: ["Explicar el origen y los significados de la palabra hacker.", "Distinguir sombrero blanco, gris y negro.", "Reconocer los límites legales y éticos de la seguridad informática."],
      txt: `## Una palabra con historia
En los años sesenta, en el Instituto Tecnológico de Massachusetts (MIT), **hacker** era una persona curiosa que disfrutaba entender a fondo cómo funcionan las cosas y encontrar soluciones ingeniosas. Muchos pioneros del internet y del software libre se llaman a sí mismos hackers en ese sentido.

Con el tiempo, los medios empezaron a usar la palabra para quien **entra sin permiso** a sistemas ajenos. Algunos prefieren llamar a estos últimos **ciberdelincuentes** o *crackers*. En este curso usamos «atacante» o «ciberdelincuente» para quien hace daño.

## Los «sombreros»
Por las películas del oeste (los buenos con sombrero blanco, los malos con negro):
| Tipo | Qué hace | ¿Tiene permiso? |
|---|---|---|
| **Sombrero blanco** (hacker ético) | busca fallas para **arreglarlas**: auditorías, pruebas de penetración, investigación | **sí**, por escrito |
| **Sombrero negro** | ataca para robar, extorsionar o dañar | no |
| **Sombrero gris** | entra sin permiso pero «avisa» de la falla, a veces pidiendo dinero | no (sigue siendo ilegal en muchos países) |

## El hacking ético es una profesión
Empresas, bancos y gobiernos **contratan** especialistas para que intenten entrar a sus sistemas **antes** que los delincuentes. Hay también **programas de recompensas por fallas** (*bug bounty*): las empresas pagan a quien les reporta una vulnerabilidad de forma responsable. Es una carrera bien pagada (lección 27.6) que exige estudio de redes, sistemas, programación y mucha ética.

## La regla de oro de este curso
!> **Solo se prueba en lo tuyo y con permiso.** Entrar a la cuenta de otra persona (aunque sea tu pareja, un amigo «de broma» o con una contraseña que adivinaste), a la red de la escuela o a cualquier sistema ajeno sin autorización es un **delito** en casi todos los países, aunque «no borres nada».

## Cómo atacan de verdad
La realidad es menos espectacular que en el cine. La mayoría de los ataques no rompen sistemas de alta tecnología: **engañan a personas** (phishing, módulo 21), usan **contraseñas robadas o repetidas** (módulo 22) o aprovechan equipos **sin actualizar** (módulo 23). Por eso, aprender lo básico te protege de la mayoría de los ataques reales.`,
      ej: { tit: "¿Ético o no?", txt: `| Situación | Valoración |
|---|---|
| Una empresa contrata a Laura para probar su sitio; firman un contrato con alcance y fechas | **Ético y legal** (sombrero blanco) |
| Pedro encuentra una falla en la plataforma de su escuela, entra a ver calificaciones ajenas y luego «avisa» | **Ilegal**, aunque avise (gris) |
| Ana descubre una falla en una app, la reporta por el programa de recompensas sin acceder a datos de nadie | **Ético**: divulgación responsable |
| Alguien adivina la contraseña de su ex y lee sus mensajes | **Delito** y violación de la privacidad |` },
      sim: "S24",
      vida: "Si encuentras algo raro en un sistema (por ejemplo, ves datos que no deberías), no sigas explorando: avisa al responsable (docente, empresa) y cuenta solo lo necesario.",
      err: ["Creer que todos los hackers son delincuentes.", "Pensar que «solo mirar» sin permiso no es delito.", "Creer que los ataques reales son como en las películas."],
      ejer: [["¿Qué diferencia a un hacker de sombrero blanco de uno de sombrero negro?", "El blanco tiene permiso y busca fallas para arreglarlas; el negro ataca sin permiso para dañar o lucrar."], ["¿Qué es un programa de recompensas por fallas?", "Un programa en el que una empresa paga a quien le reporta vulnerabilidades de forma responsable."], ["¿Cuál es la regla de oro de la seguridad en este curso?", "Solo se prueba en lo tuyo y con permiso."]],
      quiz: [
        { t: "om", p: "Originalmente, en el MIT, ¿qué era un hacker?", o: ["Una persona curiosa que encontraba soluciones ingeniosas", "Un ladrón de bancos", "Un virus", "Un tipo de computadora"], c: 0, e: "El sentido negativo vino después." },
        { t: "om", p: "¿Qué hace un hacker de sombrero blanco?", o: ["Busca fallas con permiso para que se arreglen", "Roba contraseñas", "Vende datos robados", "Borra sitios web"], c: 0, e: "Es el hacking ético." },
        { t: "vf", p: "Entrar sin permiso a un sistema es legal si no borras nada.", c: false, e: "El acceso sin autorización ya es delito." },
        { t: "om", p: "¿Cómo ocurren la mayoría de los ataques reales?", o: ["Engañando a personas, con contraseñas robadas o equipos sin actualizar", "Con superordenadores secretos", "Tecleando muy rápido", "Con ondas de radio mágicas"], c: 0, e: "Por eso lo básico protege mucho." },
        { t: "vf", p: "El hacking ético es una profesión con demanda.", c: true, e: "Empresas y gobiernos contratan especialistas." }
      ],
      res: ["Hacker significaba persona curiosa e ingeniosa.", "Blanco (con permiso), negro (delincuente), gris (sin permiso).", "El hacking ético y las recompensas por fallas son profesiones.", "Regla de oro: solo en lo tuyo y con permiso.", "La mayoría de los ataques engañan a personas o aprovechan descuidos."]
    },
    {
      id: "20-2", e: true, t: "Por qué atacan", d: "Dinero, datos, activismo y espionaje: tú también eres objetivo.", min: 30,
      preg: "«¿Quién querría hackearme a mí? No soy famoso ni tengo dinero.» ¿Es cierto que no le interesas a nadie?",
      obj: ["Identificar los motivos principales de los ataques.", "Explicar por qué las personas comunes también son objetivo.", "Reconocer qué tienes de valor para un atacante."],
      txt: `## Los motivos
| Motivo | Ejemplos |
|---|---|
| **Dinero** (el más común) | robar cuentas bancarias, ransomware, estafas, vender datos, usar tu equipo para minar criptomonedas |
| **Datos** | robar contraseñas, fotos, documentos, bases de clientes para venderlos |
| **Espionaje** | gobiernos o empresas que roban secretos |
| **Activismo** (*hacktivismo*) | derribar o alterar sitios por una causa política |
| **Venganza o acoso** | exparejas, compañeros que quieren dañar o vigilar |
| **Prestigio o diversión** | presumir ante otros, «porque se puede» |

## El ciberdelito es un negocio
Hoy el ciberdelito funciona como una **industria**: hay grupos que desarrollan malware y lo **rentan** a otros, mercados donde se venden contraseñas robadas por centavos, centros de llamadas para estafas y hasta «servicio al cliente» para víctimas de ransomware. Se estima que sus costos mundiales suman **billones de dólares al año** {dato} (estimaciones de la industria, 2024).

## ¿Por qué tú?
Casi nadie te ataca **a ti en particular**. Los atacantes lanzan **ataques masivos y automáticos** a millones de personas y aprovechan a quien cae. Lo que vales para ellos:
- **Tus cuentas:** tu correo da acceso a todas tus demás cuentas (con «olvidé mi contraseña»). Tus redes sociales sirven para estafar a tus contactos.
- **Tu dinero:** tarjetas, transferencias, billeteras digitales.
- **Tus datos:** nombre, teléfono y correo valen poco cada uno, pero millones juntos se venden.
- **Tu equipo:** puede volverse parte de una **botnet** (red de equipos infectados) para enviar spam o hacer ataques DDoS (lección 20.6).
- **Tus contactos:** desde tu cuenta, el engaño a tus amigos y familia es más creíble.
- **Tu información personal:** fotos íntimas o datos para extorsionar.

## Oportunidad, no fama
La mayoría de los ataques son como un ladrón que recorre la calle probando qué puertas están **abiertas**: no le importa de quién es la casa. Tu meta no es ser invencible, sino **no ser la puerta abierta**: actualizar, contraseñas únicas, verificación en dos pasos y desconfiar de mensajes urgentes.`,
      ej: { tit: "El valor de una cuenta de redes «sin importancia»", txt: `Un atacante roba la cuenta de Marta (16 años) con una contraseña repetida que apareció en una fuga.
1. Escribe a sus 400 contactos: «Estoy en un apuro, ¿me prestas para una recarga? Te pago mañana».
2. Tres personas le transfieren.
3. Usa la cuenta para publicar anuncios falsos de venta.
4. Pide a Marta un «rescate» para devolverle la cuenta.
La cuenta de Marta no era «importante»… pero valió dinero real. **Defensa:** contraseña única y verificación en dos pasos.` },
      sim: "S24",
      vida: "Pregúntate: si alguien tuviera mi correo principal, ¿a qué más podría entrar? Esa respuesta te dice qué cuenta proteger primero.",
      err: ["Creer que solo atacan a famosos o empresas.", "Pensar que «no tengo nada que esconder» significa «no tengo nada de valor».", "Subestimar el valor de una cuenta de redes sociales o de correo."],
      ejer: [["¿Cuál es el motivo más común de los ataques?", "El dinero."], ["Menciona tres cosas tuyas que tienen valor para un atacante.", "Cuentas, dinero, datos, el equipo (para una botnet), contactos, información personal."], ["¿Qué es una botnet?", "Una red de equipos infectados que el atacante controla a distancia."]],
      quiz: [
        { t: "om", p: "¿Cuál es el motivo más frecuente de los ciberataques?", o: ["Dinero", "Aburrimiento", "Errores de los programadores", "La fama"], c: 0, e: "El ciberdelito es un negocio." },
        { t: "vf", p: "La mayoría de los ataques son masivos y automáticos, no dirigidos a una persona.", c: true, e: "Aprovechan a quien cae." },
        { t: "om", p: "¿Por qué es tan valiosa tu cuenta de correo?", o: ["Permite recuperar el acceso a muchas otras cuentas", "No es valiosa", "Porque es gratis", "Por su color"], c: 0, e: "Es la llave maestra." },
        { t: "om", p: "¿Para qué puede usar un atacante tu computadora infectada?", o: ["Para formar parte de una botnet", "Para mejorarla", "Para limpiarla", "Para nada"], c: 0, e: "Spam, DDoS, minería…" },
        { t: "vf", p: "Si no eres famoso, nadie tiene interés en tus cuentas.", c: false, e: "Tus cuentas y contactos valen dinero." }
      ],
      res: ["Los atacantes buscan sobre todo dinero, y también datos, espionaje o venganza.", "El ciberdelito es una industria organizada.", "Casi todos los ataques son masivos: aprovechan puertas abiertas.", "Tus cuentas, equipo y contactos tienen valor.", "La meta: no ser la puerta abierta."]
    },
    {
      id: "20-3", e: true, t: "Malware: virus, gusanos y troyanos", d: "Cómo entran, qué hacen y en qué se diferencian.", min: 40,
      preg: "Descargaste un juego «gratis» de una página rara y ahora la computadora va lentísima y aparecen anuncios. ¿Qué entró y cómo?",
      obj: ["Definir malware y sus tipos principales.", "Distinguir virus, gusanos y troyanos por cómo se propagan.", "Identificar las vías de entrada y las señales de infección."],
      txt: `**Malware** (de *malicious software*, programa malicioso) es cualquier programa hecho para dañar, espiar, robar o tomar el control de un equipo sin permiso.

## Los tres clásicos
| Tipo | Cómo se propaga | Analogía |
|---|---|---|
| **Virus** | se **pega** a otros archivos o programas; se activa cuando **los abres** y se copia a más archivos | un virus biológico que necesita un huésped |
| **Gusano** | se **copia solo** de un equipo a otro por la **red**, aprovechando fallas, **sin que nadie haga clic** | una plaga que se extiende sola |
| **Troyano** | se **disfraza** de algo útil (un juego, un «crack», un lector de PDF) y tú mismo lo instalas | el caballo de Troya de la leyenda |

Otros tipos (lecciones 20.4 y 20.5): **ransomware**, **spyware**, **adware**, **keyloggers** (registran lo que tecleas), **rootkits** (se esconden en lo profundo del sistema) y **botnets**. Muchos programas maliciosos modernos combinan varias cosas: entran como troyano, se extienden como gusano y cifran como ransomware.

## Cómo entra
1. **Descargas de sitios no oficiales:** juegos, películas o programas «gratis» o «crackeados».
2. **Adjuntos y enlaces** en correos y mensajes (módulo 21).
3. **Fallas sin parchar** en el sistema, el navegador o los programas (los gusanos las aprovechan).
4. **Memorias USB** de origen desconocido.
5. **Extensiones del navegador** y apps con demasiados permisos.
6. **Anuncios engañosos:** «¡Tu equipo tiene 5 virus! Descarga este limpiador».

## Señales de infección
- El equipo va muy lento o el ventilador suena sin razón.
- Aparecen ventanas, anuncios o barras que no instalaste.
- La página de inicio del navegador cambió sola.
- Tus contactos reciben mensajes que no enviaste.
- El antivirus se desactivó solo.
- La batería del celular o los datos móviles se gastan mucho más.

Ninguna señal sola prueba una infección, pero varias juntas merecen revisión.

## Qué hacer
1. Desconecta el equipo de internet si sospechas algo grave.
2. Pasa el **antivirus** del sistema (lección 23.2) y desinstala lo sospechoso.
3. Desde **otro equipo limpio**, cambia las contraseñas importantes.
4. Si no se resuelve, pide ayuda a alguien de confianza o restaura el sistema desde un respaldo.

## Mito: «Mi celular / mi Mac no puede tener virus»
Todos los sistemas pueden tener malware. Algunos son más difíciles de atacar, pero las **apps falsas**, los perfiles de configuración maliciosos y el phishing funcionan en cualquier aparato.`,
      ej: { tit: "El juego «gratis»", txt: `Luis descarga «JuegoFamoso_FULL_crack.exe» de un sitio desconocido.
1. Al abrirlo, el juego sí funciona… pero también instala un **troyano**.
2. El troyano agrega un **adware** (anuncios) y un **keylogger** que registra lo que teclea.
3. Días después, alguien entra a su cuenta de juegos con su contraseña.
**Lección:** el «crack» era el caballo de Troya. Descargar solo de tiendas y sitios oficiales evita la mayoría de estos casos.` },
      sim: "S24",
      vida: "Antes de instalar algo, pregúntate: ¿viene de la tienda oficial o del sitio del fabricante? ¿Por qué sería gratis algo que normalmente cuesta?",
      err: ["Descargar programas «crackeados» o de sitios desconocidos.", "Creer que los celulares o ciertos sistemas no pueden tener malware.", "Hacer caso a anuncios que dicen que tu equipo tiene virus."],
      ejer: [["¿Qué diferencia a un gusano de un virus?", "El gusano se copia solo por la red sin que nadie haga clic; el virus necesita que abras un archivo infectado."], ["¿Por qué se llama troyano?", "Porque se disfraza de algo útil para que tú mismo lo instales, como el caballo de Troya."], ["Menciona tres vías de entrada del malware.", "Descargas no oficiales, adjuntos y enlaces, fallas sin parchar, USB desconocidas, extensiones, anuncios engañosos."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de malware se propaga solo por la red sin que nadie haga clic?", o: ["Gusano", "Troyano", "Adware", "Cookie"], c: 0, e: "Aprovecha fallas sin parchar." },
        { t: "om", p: "¿Qué tipo de malware se disfraza de programa útil?", o: ["Troyano", "Gusano", "Firewall", "Router"], c: 0, e: "Tú mismo lo instalas." },
        { t: "om", p: "¿Qué registra un keylogger?", o: ["Lo que tecleas", "La temperatura", "Tu ubicación del clima", "Nada"], c: 0, e: "Así roba contraseñas." },
        { t: "vf", p: "Un anuncio que dice «tu equipo tiene 5 virus, descarga este limpiador» suele ser un engaño.", c: true, e: "Es una forma de instalar malware." },
        { t: "vf", p: "Los celulares no pueden tener malware.", c: false, e: "Las apps falsas y el phishing funcionan en cualquier aparato." }
      ],
      res: ["Malware: programas hechos para dañar, espiar o robar.", "Virus (se pega a archivos), gusano (se copia solo por la red), troyano (se disfraza).", "Entran por descargas no oficiales, adjuntos, fallas sin parchar y USB.", "Señales: lentitud, anuncios, cambios solos, mensajes que no enviaste.", "Todos los sistemas pueden infectarse."]
    },
    {
      id: "20-4", e: true, t: "Ransomware", d: "El secuestro de archivos y por qué el respaldo es la mejor defensa.", min: 35,
      preg: "Enciendes la computadora y todas tus fotos tienen nombres raros y no abren. Un mensaje pide dinero para devolverlas. ¿Qué pasó y qué haces?",
      obj: ["Explicar cómo funciona un ataque de ransomware.", "Describir la doble extorsión.", "Aplicar las defensas clave: respaldo, actualizaciones y cuidado con adjuntos."],
      txt: `El **ransomware** (programa de secuestro) **cifra** tus archivos con una clave que solo conoce el atacante (lección 22.6) y pide un **rescate**, normalmente en criptomonedas, para devolverlos.

## Cómo ocurre un ataque
1. **Entrada:** un adjunto o enlace de phishing, una contraseña robada de acceso remoto o una falla sin parchar.
2. **Expansión:** en empresas, el atacante se mueve por la red durante días buscando servidores y **respaldos** conectados para borrarlos.
3. **Cifrado:** en minutos, miles de archivos quedan ilegibles.
4. **Nota de rescate:** instrucciones para pagar y un plazo («el precio se duplica en 72 horas»).
5. **Doble extorsión:** muchos grupos además **copian** los datos antes de cifrarlos y amenazan con **publicarlos** si no se paga.

## ¿Pagar?
Las autoridades recomiendan **no pagar**:
- No hay garantía de recuperar los archivos (a veces la herramienta de descifrado falla o nunca llega).
- Financia a los delincuentes y los anima a atacar de nuevo, a veces a la misma víctima.
- En algunos países puede tener problemas legales.
Para algunas familias de ransomware existen **descifradores gratuitos** publicados por empresas de seguridad y policías (por ejemplo, el proyecto internacional No More Ransom).

## Impacto real
El ransomware ha detenido hospitales, escuelas, gobiernos municipales, oleoductos y fábricas. En 2017, **WannaCry** afectó a más de 200 000 equipos en unos 150 países en pocos días (lección 20.8).

## La mejor defensa: el respaldo 3-2-1
Si tienes una **copia reciente y desconectada** de tus archivos, el ransomware pierde su poder: formateas, restauras y listo (lecciones 12.4 y 23.7).
- **3** copias, en **2** tipos de medio, **1** fuera de casa o **desconectada**.
- Un disco externo que se queda **siempre conectado** también se cifra.
- La sincronización en la nube **no es respaldo**: copia también los archivos cifrados (aunque muchos servicios guardan **versiones anteriores** que ayudan).
- **Prueba** restaurar de vez en cuando.

## Otras defensas
- **Actualizaciones** automáticas (lección 23.1).
- Desconfiar de **adjuntos** inesperados (sobre todo .zip, .exe, documentos que piden «habilitar macros»).
- **Verificación en dos pasos** en accesos remotos y correos.
- En empresas: separar redes, mínimos permisos, respaldos inmutables y un plan de respuesta.

## Si te pasa
1. **Desconecta** el equipo de la red (cable y wifi) para que no se extienda.
2. **No** borres la nota ni los archivos cifrados.
3. Toma foto de la nota y busca si existe un descifrador gratuito.
4. Denuncia ante la autoridad de tu país.
5. Restaura desde tu respaldo después de limpiar o reinstalar el sistema.`,
      ej: { tit: "Dos escuelas, el mismo ataque", txt: `| | Escuela A | Escuela B |
|---|---|---|
| Respaldos | disco conectado al servidor | copia diaria desconectada + versiones en la nube |
| Qué pasó | el ransomware cifró el servidor **y** el disco de respaldo | cifró el servidor; el respaldo estaba a salvo |
| Resultado | semanas sin calificaciones; pensaron en pagar | reinstalaron y restauraron en un día |
La diferencia no fue el antivirus: fue el **respaldo desconectado**.` },
      sim: "S24",
      vida: "Revisa hoy dónde están tus fotos más importantes. ¿Existe al menos una copia que no esté conectada a tu computadora todo el tiempo?",
      err: ["Pensar que sincronizar en la nube es lo mismo que respaldar.", "Dejar el disco de respaldo siempre conectado.", "Pagar el rescate esperando que todo se arregle."],
      ejer: [["¿Qué hace el ransomware?", "Cifra tus archivos y pide un rescate para devolverlos."], ["¿Qué es la doble extorsión?", "Además de cifrar, roban los datos y amenazan con publicarlos."], ["¿Por qué un respaldo siempre conectado no protege?", "Porque el ransomware también lo cifra."]],
      quiz: [
        { t: "om", p: "¿Qué hace el ransomware con tus archivos?", o: ["Los cifra y pide rescate", "Los ordena", "Los comprime para ahorrar espacio", "Los imprime"], c: 0, e: "Secuestro de archivos." },
        { t: "om", p: "¿Cuál es la mejor defensa contra el ransomware?", o: ["Un respaldo reciente y desconectado", "Pagar rápido", "Cambiar el fondo de pantalla", "Usar modo oscuro"], c: 0, e: "Con él recuperas todo sin pagar." },
        { t: "vf", p: "Las autoridades recomiendan pagar siempre el rescate.", c: false, e: "No hay garantía y financia el delito." },
        { t: "om", p: "¿Qué es lo primero que haces si ves una nota de rescate?", o: ["Desconectar el equipo de la red", "Pagar", "Reenviar la nota a todos", "Borrar todo"], c: 0, e: "Para que no se extienda." },
        { t: "vf", p: "La sincronización en la nube puede copiar también los archivos cifrados.", c: true, e: "Por eso no es un respaldo completo." }
      ],
      res: ["El ransomware cifra tus archivos y pide rescate.", "Muchos grupos además roban los datos (doble extorsión).", "No se recomienda pagar; busca descifradores gratuitos y denuncia.", "La mejor defensa es el respaldo 3-2-1 desconectado y probado.", "Actualiza, desconfía de adjuntos y usa verificación en dos pasos."]
    },
    {
      id: "20-5", t: "Spyware, adware y stalkerware", d: "Programas que te espían y señales de que tu teléfono te vigila.", min: 30,
      preg: "Tu pareja siempre sabe dónde estás y lo que escribiste, aunque no se lo contaste. ¿Puede haber algo en tu teléfono?",
      obj: ["Distinguir spyware, adware y stalkerware.", "Reconocer señales de vigilancia en el celular.", "Actuar con seguridad si sospechas que te espían."],
      txt: `## Tres primos que espían
| Tipo | Qué hace | Quién lo instala |
|---|---|---|
| **Adware** | llena el equipo de **anuncios**, cambia el buscador, recoge tus hábitos | suele venir escondido en programas «gratis» |
| **Spyware** | **espía** en secreto: lo que escribes, sitios que visitas, contraseñas | atacantes a distancia (troyanos, phishing) |
| **Stalkerware** | spyware comercial para **vigilar a una persona**: ubicación, mensajes, fotos, llamadas, micrófono | alguien **cercano** con acceso a tu teléfono (pareja, expareja, familiar) |

## Stalkerware: una forma de violencia
El stalkerware se vende como «control parental» o «para encontrar tu teléfono», pero se usa para **controlar a parejas**. Instalar vigilancia oculta en el aparato de otra persona adulta sin su consentimiento es **ilegal** en muchos países y una forma de **violencia digital**.

## Señales de que tu teléfono te vigila
- Alguien sabe cosas que solo estaban en tu teléfono.
- La **batería** se gasta muy rápido y el teléfono se calienta sin uso.
- Mucho consumo de **datos** sin explicación.
- Apps que no reconoces, o apps con nombres genéricos («Servicio del sistema», «Sync»).
- En Android, una app con permisos de **accesibilidad** o **administrador del dispositivo** que no instalaste.
- En iPhone, un **perfil de configuración** desconocido (Ajustes → General → VPN y administración de dispositivos).
- Alguien tuvo tu teléfono un rato y conoce tu código de desbloqueo.
- Indicadores del sistema de **cámara o micrófono** encendidos cuando no los usas.

Más común que una app espía: alguien que **conoce tu contraseña** de la nube o de redes y entra desde otro aparato. Revisa los **dispositivos con sesión iniciada** en tus cuentas.

## Qué hacer, con cuidado
!> Si sospechas que una pareja o expareja te vigila, **piensa en tu seguridad antes de borrar nada**: quitar la app de golpe puede alertar a la persona y escalar la violencia. Busca primero apoyo de alguien de confianza o de una línea de ayuda contra la violencia de tu país.

Pasos generales:
1. Desde **otro aparato seguro**, cambia las contraseñas de correo, nube y redes, y cierra las sesiones abiertas.
2. Activa la **verificación en dos pasos**.
3. Revisa las apps, permisos y perfiles; desinstala lo desconocido.
4. Actualiza el sistema.
5. Si sigue la sospecha, **restablece de fábrica** el teléfono (después de respaldar tus fotos, no las apps).
6. Cambia el **código de desbloqueo** y no lo compartas.

## Adware: la molestia que también es riesgo
Además de molestar, el adware recoge datos y a veces muestra anuncios engañosos que llevan a más malware. Desinstala programas y **extensiones del navegador** que no recuerdes haber instalado.`,
      ej: { tit: "Revisión de 10 minutos de tu celular", txt: `1. **Apps:** recorre la lista completa; desinstala lo que no uses o no reconozcas.
2. **Permisos:** Ajustes → Privacidad → revisa quién usa ubicación, cámara, micrófono y contactos.
3. **Accesibilidad / administración (Android)** o **perfiles (iPhone):** que no haya nada desconocido.
4. **Cuentas:** en tu correo y redes, revisa «dispositivos con sesión iniciada» y cierra los que no son tuyos.
5. **Bloqueo:** código de 6 dígitos o más, que nadie más conozca.` },
      sim: "S24",
      vida: "Hacer la revisión de 10 minutos una vez al mes es un buen hábito. También puedes ayudar a un familiar a hacerla.",
      err: ["Compartir el código de desbloqueo «como prueba de confianza».", "Pensar que el stalkerware es «control parental» inofensivo usado entre adultos.", "Borrar una app espía sin pensar en la propia seguridad cuando hay violencia de por medio."],
      ejer: [["¿Qué diferencia al stalkerware del spyware común?", "El stalkerware lo instala alguien cercano con acceso a tu teléfono para vigilarte a ti en particular."], ["Menciona tres señales de que el teléfono podría estar vigilado.", "Batería y datos que se gastan rápido, apps o perfiles desconocidos, alguien sabe cosas privadas, permisos de accesibilidad extraños."], ["¿Por qué conviene cambiar las contraseñas desde otro aparato?", "Porque si el teléfono está vigilado, el espía vería las nuevas contraseñas."]],
      quiz: [
        { t: "om", p: "¿Qué hace el adware?", o: ["Muestra anuncios y recoge hábitos", "Cifra archivos", "Repara el equipo", "Acelera internet"], c: 0, e: "Suele venir con programas gratis." },
        { t: "om", p: "¿Quién suele instalar el stalkerware?", o: ["Alguien cercano con acceso al teléfono", "El fabricante", "La compañía de telefonía", "Nadie"], c: 0, e: "Por eso es una forma de violencia." },
        { t: "vf", p: "Revisar los dispositivos con sesión iniciada en tus cuentas ayuda a detectar accesos ajenos.", c: true, e: "Y puedes cerrarlos." },
        { t: "vf", p: "Instalar vigilancia oculta en el teléfono de un adulto sin su consentimiento suele ser ilegal.", c: true, e: "Además de una violación de su privacidad." },
        { t: "om", p: "Si sospechas que tu expareja te vigila, ¿qué haces primero?", o: ["Pensar en tu seguridad y buscar apoyo de confianza", "Enfrentarla publicando todo", "Ignorarlo", "Darle tu nueva contraseña"], c: 0, e: "La seguridad personal va primero." }
      ],
      res: ["Adware muestra anuncios; spyware espía; stalkerware vigila a una persona.", "El stalkerware es violencia digital y suele ser ilegal.", "Señales: batería, datos, apps y perfiles desconocidos, información que se filtra.", "Cambia contraseñas desde otro aparato y cierra sesiones.", "Si hay violencia, prioriza tu seguridad y busca apoyo."]
    },
    {
      id: "20-6", t: "Ataques a redes", d: "DDoS, intermediario y redes falsas.", min: 35,
      preg: "Un sitio muy popular se cae justo el día de una venta especial. Y en el aeropuerto aparece un wifi gratis llamado «Aeropuerto_Gratis». ¿Qué tienen que ver?",
      obj: ["Explicar un ataque de denegación de servicio distribuido (DDoS).", "Describir el ataque de intermediario y las redes wifi falsas.", "Aplicar defensas personales ante ataques de red."],
      txt: `## Denegación de servicio (DoS y DDoS)
Un ataque de **denegación de servicio** busca **tumbar** un sitio o servicio inundándolo de peticiones basura, como si miles de personas llamaran a la vez a una pizzería para que los clientes reales no puedan pedir.
- **DoS:** desde un solo origen (fácil de bloquear).
- **DDoS** (distribuido): desde **miles o millones** de equipos a la vez, normalmente una **botnet** de computadoras, cámaras y routers infectados (lección 24.6).
- No roba datos, pero causa pérdidas y a veces sirve de **distracción** para otro ataque.
- Defensa (de las empresas): CDN y servicios de mitigación que absorben y filtran el tráfico (lección 7.8), balanceadores y capacidad de sobra.
- Tu parte: **no dejar que tus aparatos formen parte** de una botnet (actualiza el router y cambia contraseñas de fábrica).

## Ataque de intermediario
En un ataque de **intermediario** (*man in the middle*), el atacante se coloca **entre tú y el sitio** para leer o modificar lo que viaja. Es como un cartero que abre tus cartas, las lee y las vuelve a cerrar.

Cómo puede ponerse en medio:
- **Wifi falso** (*evil twin*): crea una red con un nombre creíble («Cafe_Centro_Gratis», «Aeropuerto_WiFi»). Te conectas y todo pasa por su equipo.
- Un **router comprometido** (con contraseña de fábrica).
- Envenenamiento de DNS o ARP en una red local (lecciones 5.7 y 6.7).

## Por qué HTTPS te salva
Si el sitio usa **HTTPS**, el intermediario solo ve datos **cifrados** y el dominio general; no puede leer tus contraseñas ni cambiar la página sin que el navegador lo note (lección 5.6). Por eso:
- Si el navegador muestra **«Tu conexión no es privada»** en un sitio conocido, especialmente en un wifi público, **no continúes**.
- Desconfía de redes públicas que te piden instalar un «certificado» o una app para conectarte.

## Redes wifi públicas: reglas prácticas
- Confirma con el personal el **nombre exacto** de la red.
- Prefiere los **datos móviles** para operaciones bancarias.
- Desactiva la conexión automática a redes abiertas.
- Mantén el sistema y el navegador actualizados.
- Una VPN confiable agrega una capa de cifrado (lección 23.3).

## Otros ataques de red
- **Escaneo de puertos:** programas que recorren internet buscando servicios expuestos (por eso no conviene abrir puertos del router sin necesidad, lección 10.8).
- **Fuerza bruta** contra accesos remotos: probar miles de contraseñas (módulo 22).`,
      ej: { tit: "Dos redes con casi el mismo nombre", txt: `En una cafetería aparecen:
- \`CafeLuna\` (con candado)
- \`CafeLuna_Gratis\` (abierta, señal muy fuerte)
Preguntas al personal: la red real es \`CafeLuna\` con la contraseña que está en el mostrador. La otra la creó alguien sentado a dos mesas con una computadora. Si te hubieras conectado y luego visto «Tu conexión no es privada» al entrar a tu banco, esa era la señal de un **intermediario**.` },
      sim: "S24",
      vida: "Ve al menú de redes wifi de tu celular y desactiva «conectarse automáticamente a redes abiertas». Borra redes públicas guardadas que ya no usas.",
      err: ["Ignorar el aviso «Tu conexión no es privada».", "Conectarse a cualquier wifi gratis con nombre creíble.", "Hacer operaciones bancarias en wifi público sin necesidad."],
      ejer: [["¿Qué es un ataque DDoS?", "Inundar un servicio con tráfico desde muchos equipos (una botnet) para tumbarlo."], ["¿Cómo te protege HTTPS de un intermediario?", "El contenido viaja cifrado y el certificado delata a quien se hace pasar por el sitio."], ["¿Qué es un evil twin?", "Una red wifi falsa con nombre creíble para que te conectes y pase todo por el equipo del atacante."]],
      quiz: [
        { t: "om", p: "¿Qué busca un ataque DDoS?", o: ["Tumbar un servicio inundándolo de tráfico", "Robar fotos", "Mejorar la velocidad", "Cifrar archivos"], c: 0, e: "Denegación de servicio distribuido." },
        { t: "om", p: "¿De dónde vienen normalmente las peticiones de un DDoS?", o: ["De una botnet de equipos infectados", "Del servidor atacado", "De los satélites", "Del DNS raíz"], c: 0, e: "Miles o millones de aparatos." },
        { t: "om", p: "En un wifi público ves «Tu conexión no es privada» al entrar a tu banco. ¿Qué haces?", o: ["No continuar y desconectarte de esa red", "Hacer clic en «continuar de todos modos»", "Escribir la contraseña más rápido", "Reiniciar el banco"], c: 0, e: "Puede ser un intermediario." },
        { t: "vf", p: "HTTPS impide que un intermediario lea tus contraseñas.", c: true, e: "El contenido viaja cifrado." },
        { t: "vf", p: "Una red wifi abierta con el nombre del lugar siempre es la oficial.", c: false, e: "Cualquiera puede crear una red con ese nombre." }
      ],
      res: ["DDoS: tumbar un servicio con tráfico de una botnet.", "Intermediario: alguien se pone entre tú y el sitio.", "Las redes wifi falsas imitan nombres creíbles.", "HTTPS y no ignorar avisos de certificado te protegen.", "En wifi público: confirma la red, prefiere datos móviles y actualiza."]
    },
    {
      id: "20-7", t: "Fugas de datos", d: "Qué se filtra y cómo saber si tu correo apareció.", min: 30,
      preg: "Te llega un aviso: «Tu contraseña apareció en una filtración de datos». Tú no hiciste nada mal. ¿Cómo pasó y qué haces?",
      obj: ["Explicar qué es una fuga o filtración de datos.", "Comprobar si tu correo apareció en una fuga.", "Actuar correctamente después de una filtración."],
      txt: `Una **fuga** o **filtración de datos** ocurre cuando información guardada por una empresa u organización queda expuesta o es robada: nombres, correos, teléfonos, contraseñas, direcciones, datos de tarjetas, historiales.

## Cómo ocurren
- **Ataques** a los servidores de la empresa.
- **Errores de configuración:** bases de datos o carpetas en la nube abiertas al público por descuido (lección 12.7).
- **Personas de dentro** que copian datos.
- **Equipos perdidos** o robados sin cifrar.
- **Proveedores** de la empresa que fueron atacados.

No necesitas haber hecho nada mal: si un sitio donde te registraste hace años sufre una fuga, **tus datos de ese sitio** quedan expuestos.

## ¿Qué tan grave es?
Depende de lo que se filtró:
| Dato filtrado | Riesgo | Qué hacer |
|---|---|---|
| Correo | más spam y phishing | estar atento |
| Contraseña (aunque esté protegida con hash) | entrar a esa cuenta y a **todas donde la repetiste** | cambiarla ya |
| Teléfono | smishing y llamadas de estafa | desconfiar de mensajes |
| Datos de tarjeta | cargos no reconocidos | avisar al banco |
| Datos de identidad | suplantación (créditos, cuentas a tu nombre) | vigilar, denunciar |

## El gran peligro: repetir contraseñas
Los atacantes toman las listas de correos y contraseñas filtradas y las **prueban automáticamente** en cientos de sitios (*relleno de credenciales*). Si usaste la misma contraseña en el foro filtrado y en tu correo, entran a tu correo. Por eso una contraseña **única** por sitio (módulo 22) es tan importante.

## Cómo saber si apareciste
- Servicios públicos y reconocidos de consulta de filtraciones permiten escribir tu correo y ver en qué fugas conocidas aparece (sin pedirte la contraseña). Usa solo servicios conocidos y escribe **solo tu correo**: nunca tu contraseña.
- Muchos **gestores de contraseñas** y navegadores avisan si una contraseña guardada apareció en una fuga.
- Las empresas, por ley en muchos países, deben avisar a los afectados.

## Qué hacer tras una fuga
1. **Cambia la contraseña** de la cuenta afectada.
2. Cámbiala también en **todos los sitios donde la repetías**.
3. Activa la **verificación en dos pasos**.
4. Desconfía de correos y mensajes que mencionan la fuga o tus datos («Tenemos tu contraseña…»): son phishing o extorsión.
5. Si se filtraron datos de tarjeta, avisa al banco; si fueron de identidad, considera denunciar.
6. Cierra cuentas viejas que ya no usas: menos cuentas, menos fugas posibles.`,
      ej: { tit: "El correo de extorsión con tu contraseña vieja", txt: `Llega un correo: «Hackeé tu cámara. Tu contraseña es *gatito2015*. Paga o publico tus videos».
- *gatito2015* es una contraseña que usaste hace años en un foro que sufrió una fuga.
- El atacante **no** tiene videos: solo copió la contraseña de la lista filtrada y envía el mismo correo a millones.
**Qué hacer:** no pagar, no responder, asegurarte de no usar esa contraseña en ningún sitio y marcarlo como spam.` },
      sim: "S24",
      vida: "Haz una lista de las cuentas que ya no usas (foros, tiendas, juegos viejos) y ciérralas. Cada cuenta abandonada es un riesgo de fuga.",
      err: ["Repetir la misma contraseña en varios sitios.", "Escribir tu contraseña en un sitio que «revisa si fue filtrada».", "Asustarse y pagar ante correos que citan una contraseña vieja."],
      ejer: [["¿Qué es el relleno de credenciales?", "Probar automáticamente en muchos sitios los correos y contraseñas de una fuga."], ["¿Qué es lo primero que haces si tu contraseña apareció en una fuga?", "Cambiarla en esa cuenta y en todas donde la repetías."], ["¿Qué nunca debes escribir en un servicio de consulta de fugas?", "Tu contraseña."]],
      quiz: [
        { t: "om", p: "¿Qué es una fuga de datos?", o: ["Información de una organización expuesta o robada", "Un cable roto", "Un virus de celular", "Una app de limpieza"], c: 0, e: "Puede incluir correos y contraseñas." },
        { t: "vf", p: "Puedes aparecer en una fuga aunque no hayas hecho nada mal.", c: true, e: "Basta con haberte registrado en el sitio afectado." },
        { t: "om", p: "¿Por qué es peligroso repetir contraseñas?", o: ["Una fuga en un sitio abre la puerta a los demás", "Es más difícil de recordar", "Gasta batería", "No es peligroso"], c: 0, e: "Relleno de credenciales." },
        { t: "om", p: "Un correo cita una contraseña tuya vieja y pide dinero. ¿Qué es lo más probable?", o: ["Una extorsión masiva con datos de una fuga", "Que de verdad grabaron tu cámara", "Un aviso del banco", "Un error del correo"], c: 0, e: "No pagues ni respondas." },
        { t: "vf", p: "Cerrar cuentas que ya no usas reduce el riesgo.", c: true, e: "Menos datos guardados en sitios ajenos." }
      ],
      res: ["Una fuga expone datos guardados por una organización.", "Ocurren por ataques, errores de configuración o personas de dentro.", "El mayor peligro es repetir contraseñas (relleno de credenciales).", "Consulta solo tu correo en servicios reconocidos.", "Tras una fuga: cambia contraseñas, activa 2FA y desconfía de mensajes."]
    },
    {
      id: "20-8", t: "Casos famosos", d: "Morris (1988), ILOVEYOU (2000), WannaCry (2017) y sus lecciones.", min: 35,
      preg: "¿Qué podemos aprender de los ataques más famosos de la historia? Spoiler: casi todos se habrían evitado con cosas sencillas.",
      obj: ["Narrar tres ataques históricos y su impacto.", "Extraer las lecciones de seguridad de cada caso.", "Relacionar los casos con las defensas del curso."],
      txt: `## 1988: el gusano Morris
Robert Tappan Morris, estudiante de posgrado, liberó un programa para «medir el tamaño del internet». Por un error en su diseño, se copiaba **una y otra vez** en los mismos equipos y los saturaba. Infectó alrededor de **6 000 computadoras**, cerca del **10 %** del internet de entonces, y obligó a desconectar universidades y centros militares durante días.
- Fue el primer gran **gusano** y la primera condena bajo la ley de fraude informático de Estados Unidos.
- Llevó a crear el primer **equipo de respuesta a emergencias informáticas** (CERT), en la Universidad Carnegie Mellon.
- **Lección:** los programas que se propagan solos se salen de control; las redes deben estar preparadas para responder.

## 2000: ILOVEYOU
Un correo con el asunto **«ILOVEYOU»** y un adjunto «LOVE-LETTER-FOR-YOU.TXT.vbs». Parecía una carta de amor de alguien conocido. Al abrirlo:
- Sobrescribía archivos (fotos, música, documentos).
- Se **reenviaba a todos los contactos** de la víctima, por eso llegaba de personas de confianza.
- En pocos días alcanzó a decenas de millones de computadoras; los daños se estimaron en **miles de millones de dólares**.
- El adjunto terminaba en **.vbs** (un programa), pero el sistema ocultaba esa extensión y se veía como .TXT.
- **Lección:** la **ingeniería social** (curiosidad, cariño) vence a la tecnología. Desconfía de adjuntos inesperados aunque vengan de alguien conocido y muestra las **extensiones** de los archivos.

## 2017: WannaCry
Un **ransomware con capacidades de gusano**: se propagaba solo por la red aprovechando una falla de Windows.
- Afectó a más de **200 000 equipos en unos 150 países** en un fin de semana: hospitales del sistema de salud británico, fábricas, empresas de telecomunicaciones, ferrocarriles.
- Microsoft había publicado la **actualización** que cerraba la falla **dos meses antes**. Los equipos afectados no la tenían instalada (o usaban sistemas sin soporte).
- Un investigador frenó su expansión al descubrir y registrar un dominio que funcionaba como «interruptor de apagado».
- **Lección:** **actualizar** a tiempo y no usar sistemas sin soporte; tener **respaldos**; separar redes.

## Otros casos que conviene conocer
- **Mirai (2016):** botnet de cámaras y routers con **contraseñas de fábrica** que tumbó grandes servicios con un DDoS (lección 24.6).
- **Fugas masivas de cuentas** de grandes plataformas: millones de contraseñas expuestas que después se usaron en relleno de credenciales (lección 20.7).

## El patrón
| Caso | Qué lo habría evitado |
|---|---|
| Morris | diseño responsable, preparación para responder |
| ILOVEYOU | desconfiar de adjuntos, mostrar extensiones |
| WannaCry | actualizaciones, respaldos |
| Mirai | cambiar contraseñas de fábrica |
| Fugas | contraseñas únicas y verificación en dos pasos |

Las defensas del módulo 23 no son teoría: son las lecciones de estos desastres.`,
      ej: { tit: "Mostrar las extensiones de archivo", txt: `ILOVEYOU funcionó en parte porque el sistema escondía la extensión real:
- Lo que se veía: \`LOVE-LETTER-FOR-YOU.TXT\`
- Lo que era: \`LOVE-LETTER-FOR-YOU.TXT.vbs\` (un programa)
**Hoy:** en el explorador de archivos de tu computadora activa «Mostrar extensiones de nombre de archivo». Así verás si una «factura.pdf» en realidad es \`factura.pdf.exe\`.` },
      sim: "S24",
      vida: "Activa en tu computadora la opción de mostrar extensiones de archivo y revisa que las actualizaciones automáticas estén encendidas. Son dos lecciones de la historia en dos minutos.",
      err: ["Creer que los grandes ataques usan técnicas imposibles de evitar.", "Posponer actualizaciones durante meses.", "Abrir adjuntos inesperados porque vienen de un conocido."],
      ejer: [["¿Por qué ILOVEYOU se propagó tan rápido?", "Se reenviaba a todos los contactos de la víctima, así que llegaba de personas de confianza, y explotaba la curiosidad."], ["¿Qué habría evitado gran parte de WannaCry?", "Instalar la actualización publicada dos meses antes (y tener respaldos)."], ["¿Qué se creó a raíz del gusano Morris?", "El primer equipo de respuesta a emergencias informáticas (CERT)."]],
      quiz: [
        { t: "om", p: "¿En qué año ocurrió el gusano Morris?", o: ["1988", "2000", "2017", "1969"], c: 0, e: "Infectó cerca del 10 % del internet de entonces." },
        { t: "om", p: "¿Qué explotaba principalmente ILOVEYOU?", o: ["La curiosidad y la confianza de las personas", "Una falla de los satélites", "El DNS raíz", "La fibra óptica"], c: 0, e: "Ingeniería social." },
        { t: "vf", p: "La actualización que cerraba la falla usada por WannaCry ya existía antes del ataque.", c: true, e: "Se publicó dos meses antes." },
        { t: "om", p: "¿Qué tipo de malware era WannaCry?", o: ["Ransomware con capacidad de gusano", "Adware", "Un antivirus", "Una cookie"], c: 0, e: "Cifraba y se propagaba solo." },
        { t: "ord", p: "Ordena los ataques del más antiguo al más reciente.", o: ["Gusano Morris", "ILOVEYOU", "Mirai", "WannaCry"], e: "1988, 2000, 2016, 2017." }
      ],
      res: ["Morris (1988): primer gran gusano; nació el CERT.", "ILOVEYOU (2000): ingeniería social y extensiones ocultas.", "WannaCry (2017): ransomware-gusano; la actualización ya existía.", "Mirai (2016): contraseñas de fábrica en aparatos IoT.", "Casi todos se habrían evitado con defensas básicas."]
    }
  ]
});
