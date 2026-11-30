// M14. Seguridad básica: virus, contraseñas y respaldos
registrarModulo({
  id: "m14", n: 14, nivel: 4, titulo: "Seguridad básica: virus, contraseñas y respaldos", quizMin: 30, quizN: 20, criticas: true,
  objetivo: "Reconocer las amenazas más comunes, protegerse con actualizaciones, contraseñas únicas y verificación en dos pasos, evitar engaños y respaldar con la regla 3-2-1.",
  clave: "seguridad virus malware troyano gusano ransomware spyware antivirus actualizaciones phishing estafa contraseña gestor verificacion en dos pasos respaldo 3-2-1 wifi publico privacidad control parental",
  aviso: "Este módulo tiene **preguntas críticas** en su quiz: para aprobar, además del 70 %, hay que acertarlas todas. Son las que más te protegen en la vida real.",
  actividades: ["Probar ejemplos de contraseñas en el [medidor de contraseñas](#/simulacion/S14) (nunca tus contraseñas reales) y crear una frase larga y fácil de recordar.", "Resolver los 12 casos del [detector de phishing](#/simulacion/S15) y anotar las señales de alarma.", "Hacer tu plan de respaldo personal con la [calculadora 3-2-1](#/calculadora/C6) y realizar tu primer respaldo."],
  ejemplos: ["«perro123» se adivina en menos de un segundo; una frase como «Mi-perro-come-tacos-los-martes» tardaría millones de años con los métodos actuales.", "Una familia perdió años de fotos por un ransomware; quien tenía un respaldo en un disco desconectado las recuperó en una tarde."],
  sims: ["S14", "S15"], calcs: ["C6"], gen: [],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 % y acertando todas las preguntas críticas (phishing, contraseñas y respaldos).",
  extra: [
    { t: "om", p: "Te llega un SMS: «Su paquete está retenido, pague 25 pesos en este enlace». No esperabas ningún paquete. ¿Qué haces?", o: ["No abro el enlace y lo borro", "Pago rápido para no perder el paquete", "Respondo con mis datos", "Reenvío el mensaje a mis contactos"], c: 0, e: "Es una estafa muy común: cobro pequeño, urgencia y enlace extraño.", lec: "14-4", crit: true },
    { t: "om", p: "¿Qué harías si un desconocido te llama diciendo ser del banco y te pide el código que te llegó por SMS?", o: ["Colgar y no darlo nunca", "Dárselo si suena amable", "Dárselo solo la mitad", "Enviárselo por correo"], c: 0, e: "Ningún banco te pide códigos de verificación: con ellos roban tu cuenta.", lec: "14-6", crit: true },
    { t: "vf", p: "Un respaldo en un disco que siempre está conectado a la PC te protege del ransomware.", c: false, e: "El ransomware puede cifrar también los discos conectados; desconéctalo al terminar.", lec: "14-7", crit: true }
  ],
  lecciones: [
    {
      id: "14-1", t: "¿Por qué cuidar tu seguridad digital?", d: "Qué buscan los atacantes: datos, dinero y tu equipo.", min: 25,
      preg: "«No tengo nada importante, ¿quién querría atacarme a mí?». ¿Es cierto?",
      obj: ["Explicar qué buscan los atacantes.", "Reconocer que todas las personas son objetivo.", "Conocer las capas de protección del módulo."],
      txt: `El [[malware]], el [[phishing]] y el robo de [[contraseña|contraseñas]] no distinguen personas. Mucha gente piensa que los ataques solo les pasan a empresas o a personas famosas. En realidad, la mayoría de los ataques son **automáticos y masivos**: programas que prueban millones de contraseñas, envían millones de correos falsos o buscan equipos sin actualizar. No te eligen a ti en particular: **les sirve cualquiera**.

## Qué buscan
| Qué | Para qué |
|---|---|
| **Dinero** | Robar datos de tarjetas y cuentas bancarias, pedir rescates, estafas |
| **Cuentas** | Usar tu correo o tus redes para engañar a tus contactos o enviar spam |
| **Datos personales** | Venderlos, suplantar tu identidad, pedir créditos a tu nombre |
| **Tu equipo** | Usarlo para minar criptomonedas, enviar ataques o guardar contenido ilegal |
| **Tus archivos** | Cifrarlos y pedir un rescate (ransomware) |

Tu correo electrónico es especialmente valioso: con él se pueden **restablecer las contraseñas** de casi todas tus otras cuentas.

## Las tres grandes vías de ataque
1. **Engañarte** a ti: phishing, llamadas falsas, mensajes de supuestos conocidos. Es la más común.
2. **Aprovechar fallas** en programas sin actualizar.
3. **Adivinar o robar contraseñas**, sobre todo las débiles o repetidas.

## Las capas de protección
Ninguna medida es perfecta, pero juntas te hacen un objetivo difícil:
1. **Actualizaciones** del sistema y de las aplicaciones (lección 14.3).
2. **Antivirus** activo (lección 14.3).
3. **Desconfianza sana** ante mensajes urgentes o premios (lección 14.4).
4. **Contraseñas** únicas y largas, con un gestor (lección 14.5).
5. **Verificación en dos pasos** (lección 14.6).
6. **Respaldos** 3-2-1 (lección 14.7).
7. **Redes seguras y privacidad** (lecciones 14.8 y 14.9).

## No se trata de tener miedo
La seguridad digital es como cerrar la puerta de tu casa con llave: no vives con miedo, pero tampoco la dejas abierta. Con unos cuantos hábitos te proteges de la gran mayoría de los ataques.

?> Si alguna vez caes en un engaño, no te avergüences: le pasa a mucha gente. Actúa rápido: cambia contraseñas, avisa a tu banco y a tus contactos, y pide ayuda.`,
      fig: "escudo", figTxt: "Varias capas de protección hacen difícil cualquier ataque.",
      vida: "Si una amiga te escribe desde su cuenta pidiéndote dinero con urgencia, su cuenta puede haber sido robada. Confírmalo llamándola por teléfono antes de hacer cualquier cosa.",
      ej: { enun: "Alguien obtiene la contraseña de tu correo. ¿Qué más podría hacer?", pasos: ["Leer tus mensajes y conocer tus bancos, compras y contactos.", "Usar «olvidé mi contraseña» en tus otras cuentas: el enlace llega a tu correo.", "Escribir a tus contactos haciéndose pasar por ti.", "Por eso el correo necesita la mejor protección: contraseña única y verificación en dos pasos."], res: "El correo es la llave maestra de tu vida digital." },
      act: "Haz una lista de tus cuentas más importantes (correo, banco, redes sociales). Marca cuáles comparten contraseña y cuáles tienen verificación en dos pasos.",
      err: ["Pensar «a mí no me va a pasar».", "Usar la misma contraseña en el correo y en otros sitios.", "Avergonzarse y ocultar un incidente en lugar de actuar rápido."],
      quiz: [
        { t: "om", p: "¿Por qué los atacantes pueden interesarse en cualquier persona?", o: ["Porque sus ataques son automáticos y masivos", "Porque solo atacan a famosos", "Porque eligen al azar una sola persona al año", "No les interesa nadie"], c: 0, e: "Les sirve cualquier cuenta o equipo." },
        { t: "om", p: "¿Por qué tu correo es tan valioso?", o: ["Con él se restablecen las contraseñas de otras cuentas", "Porque ocupa mucho espacio", "Porque es gratis", "No es valioso"], c: 0, e: "Es la llave maestra.", crit: true },
        { t: "om", p: "¿Cuál es la vía de ataque más común?", o: ["Engañar a la persona", "Romper el gabinete", "Robar el monitor", "Cortar la luz"], c: 0, e: "Phishing y llamadas falsas." },
        { t: "vf", p: "Varias capas de protección juntas hacen mucho más difícil un ataque.", c: true, e: "Ninguna medida sola es perfecta." },
        { t: "om", p: "Si caes en un engaño, ¿qué haces?", o: ["Actuar rápido: cambiar contraseñas y avisar al banco y contactos", "Esconderlo", "Esperar a que se solucione solo", "Borrar la computadora sin decir nada"], c: 0, e: "La rapidez reduce el daño." }
      ],
      res: ["Los ataques son automáticos y masivos: cualquiera es objetivo.", "Buscan dinero, cuentas, datos, tu equipo o tus archivos.", "Tu correo es la llave maestra de tus cuentas.", "Las vías principales: engaño, fallas sin actualizar y contraseñas débiles.", "Varias capas de protección te hacen un objetivo difícil."]
    },
    {
      id: "14-2", t: "Virus y otros programas maliciosos", d: "Gusanos, troyanos, ransomware y spyware; cómo entran.", min: 40,
      preg: "¿Todos los programas maliciosos son «virus»?",
      obj: ["Distinguir los tipos de programas maliciosos.", "Explicar cómo entran a un equipo.", "Reconocer síntomas de infección."],
      txt: `**[[Malware]]** (programa malicioso) es cualquier programa hecho para dañar, robar o espiar. «Virus» es solo un tipo, aunque se usa como nombre general.

## Los tipos más comunes
| Tipo | Qué hace |
|---|---|
| **[[Virus]]** | Se pega a otros archivos o programas y se propaga cuando los abres |
| **[[Gusano]]** | Se copia solo de un equipo a otro por la red, sin que nadie lo abra |
| **[[Troyano]]** | Se disfraza de algo útil (un juego, un «crack», una factura) para que lo instales |
| **[[Ransomware]]** | Cifra tus archivos y pide un rescate para devolverlos |
| **[[Spyware]]** | Espía lo que haces: contraseñas, mensajes, ubicación |
| **[[Adware]]** | Llena el equipo de anuncios y cambia tu navegador |
| **Minero oculto** | Usa tu procesador para generar criptomonedas para otro |
| **Robo de credenciales** | Copia las contraseñas guardadas en el navegador |

## Cómo entran
- **Adjuntos y enlaces** en correos o mensajes (facturas falsas, «tu paquete», «mira estas fotos»).
- **Programas pirata**, «cracks» y «activadores».
- **Descargas** de sitios no oficiales o anuncios engañosos.
- **Memorias USB** desconocidas.
- **Fallas sin actualizar** en el sistema o el navegador.
- **Extensiones** del navegador y apps de fuera de las tiendas oficiales.

Casi siempre, el paso decisivo es que **la persona ejecuta algo**. Por eso el engaño es la herramienta favorita.

## El ransomware, la amenaza más dañina
Cifra documentos, fotos y videos con una clave que solo tienen los atacantes, y pide un pago para recuperarlos. Pagar **no garantiza** nada y financia el delito. La mejor defensa es tener **respaldos desconectados** (lección 14.7).

## Síntomas de infección
- El equipo está lento y el procesador trabaja aunque no hagas nada.
- Aparecen ventanas, anuncios o programas que no instalaste.
- El navegador cambió de página de inicio o buscador.
- Tus contactos reciben mensajes que tú no enviaste.
- El antivirus se desactivó solo.
- Archivos con extensiones raras que ya no abren y una nota de rescate.

## Qué hacer si sospechas
1. **Desconecta** el equipo de internet.
2. Ejecuta un **análisis completo** con el antivirus actualizado.
3. Desde **otro equipo limpio**, cambia tus contraseñas importantes.
4. Si es ransomware, no pagues: restaura desde un respaldo y pide ayuda profesional.
5. En casos graves, reinstala el sistema (lección 11.10).`,
      fig: "escudo", figTxt: "Distintas amenazas, mismas capas de defensa.",
      vida: "Los mensajes con «mira este video tuyo» o «¿eres tú en esta foto?» son un truco clásico para que abras un enlace o un archivo malicioso. Si te llega de un amigo, pregúntale por otro medio.",
      ej: { enun: "Encuentras en el estacionamiento una memoria USB con la etiqueta «Fotos privadas». ¿Qué haces?", pasos: ["No la conectes a tu computadora: es un truco conocido para infectar equipos.", "Puede contener malware que se ejecuta al abrir un archivo.", "Entrégala en objetos perdidos sin conectarla."], res: "Nunca conectes memorias USB desconocidas." },
      act: "Revisa las extensiones instaladas en tu navegador y elimina las que no reconozcas o no uses. Revisa también la página de inicio y el buscador predeterminados.",
      err: ["Instalar «cracks» o activadores.", "Conectar memorias USB desconocidas.", "Pagar un rescate creyendo que devolverán los archivos."],
      quiz: [
        { t: "om", p: "¿Qué tipo de malware se disfraza de algo útil?", o: ["Troyano", "Gusano", "Adware", "Ransomware"], c: 0, e: "Como el caballo de Troya." },
        { t: "om", p: "¿Qué hace el ransomware?", o: ["Cifra tus archivos y pide un rescate", "Muestra anuncios", "Acelera la PC", "Limpia el disco"], c: 0, e: "La defensa es un respaldo desconectado.", crit: true },
        { t: "om", p: "¿Cuál es la forma más común en que entra el malware?", o: ["La persona ejecuta algo engañada", "Por la pila CMOS", "Por el ventilador", "Por la luz del monitor"], c: 0, e: "Adjuntos, enlaces y descargas." },
        { t: "vf", p: "Un gusano puede propagarse por la red sin que nadie lo abra.", c: true, e: "Aprovecha fallas sin actualizar." },
        { t: "om", p: "Si sospechas una infección, ¿qué haces primero?", o: ["Desconectar el equipo de internet", "Seguir usándolo normal", "Enviar el archivo a tus amigos", "Desactivar el antivirus"], c: 0, e: "Luego analizar y cambiar contraseñas desde otro equipo." }
      ],
      res: ["Malware es cualquier programa malicioso; «virus» es un tipo.", "Hay virus, gusanos, troyanos, ransomware, spyware y adware.", "Casi siempre entran porque la persona ejecuta algo engañada.", "El ransomware se combate con respaldos desconectados.", "Ante una sospecha: desconectar, analizar y cambiar contraseñas."]
    },
    {
      id: "14-3", t: "Antivirus y actualizaciones", d: "Por qué actualizar es la mejor defensa.", min: 30,
      preg: "¿Por qué tu computadora y tu celular piden actualizarse tan seguido?",
      obj: ["Explicar cómo funciona un antivirus.", "Explicar por qué las actualizaciones protegen.", "Configurar actualizaciones automáticas."],
      txt: `## Las actualizaciones: tapar los agujeros
Todo programa tiene errores. Algunos son **fallas de seguridad** (vulnerabilidades): agujeros por los que un atacante podría colarse sin que hagas nada. Cuando el fabricante descubre una, publica una **[[actualización]]** (un «parche») que la cierra.

El problema: al publicarse el parche, los atacantes también se enteran de la falla y atacan a **quienes no han actualizado**. Por eso actualizar pronto es **la medida de seguridad más importante**, más que tener un antivirus caro.

## Qué actualizar
- El **sistema operativo** (Windows Update, actualizaciones de macOS, Android, iOS, Linux).
- El **navegador**: es la puerta a internet y se actualiza solo si lo dejas.
- Las **aplicaciones**, sobre todo las que abren archivos o se conectan a internet.
- El **firmware** del router y de otros aparatos conectados.

Activa las **actualizaciones automáticas** y programa los reinicios para cuando no uses el equipo.

## Fin del soporte
Cuando un sistema o un programa deja de recibir actualizaciones, sus fallas **ya no se corrigen**. Usar un celular o un sistema sin soporte es como tener una cerradura rota que nadie arreglará. Conviene actualizar a una versión soportada o cambiar de equipo.

## El antivirus
Un **[[antivirus]]** revisa archivos y programas buscando malware:
- **Firmas:** compara con una base de datos de malware conocido (por eso debe actualizarse a diario).
- **Comportamiento:** vigila acciones sospechosas, como un programa que empieza a cifrar muchos archivos de golpe.
- **Protección en tiempo real:** analiza cada archivo al descargarlo o abrirlo.
- **Protección web:** bloquea sitios peligrosos conocidos.

## ¿Necesito comprar uno?
En Windows, **Seguridad de Windows** (incluido) es suficiente para la mayoría si lo mantienes activo y actualizado. En macOS, iOS y Android el sistema incluye protecciones y las tiendas revisan las apps.

Reglas:
- Ten **un solo** antivirus activo: dos a la vez chocan y vuelven lento el equipo.
- Desconfía de anuncios que dicen «¡Tu PC tiene 37 virus!»: son engaños para que instales programas falsos.
- El antivirus es una capa más, **no** sustituye al sentido común: no detecta todo, sobre todo lo nuevo.

## El firewall
El **[[firewall]]** (cortafuegos) del sistema y del router decide qué conexiones de red se permiten. Mantenlo activado.`,
      fig: "escudo", figTxt: "Actualizaciones y antivirus son capas de la protección.",
      vida: "Muchos ataques famosos afectaron a cientos de miles de computadoras que no habían instalado un parche publicado semanas antes. Quien había actualizado no tuvo problemas.",
      ej: { enun: "Tu PC con Windows muestra «Reiniciar para actualizar» desde hace dos semanas. ¿Qué haces?", pasos: ["Guarda tu trabajo y reinicia para instalar las actualizaciones.", "Configura en Windows Update un horario activo para que reinicie cuando no la usas.", "Revisa que Seguridad de Windows esté activa y actualizada."], res: "El equipo queda con las fallas conocidas corregidas." },
      act: "Revisa ahora si tu computadora y tu celular tienen actualizaciones pendientes e instálalas. Comprueba que la protección antivirus y el firewall estén activos.",
      err: ["Posponer las actualizaciones indefinidamente.", "Instalar dos antivirus a la vez.", "Creer en anuncios que dicen que tu PC tiene virus."],
      quiz: [
        { t: "om", p: "¿Por qué actualizar es tan importante?", o: ["Las actualizaciones cierran fallas de seguridad conocidas", "Solo cambian colores", "Hacen la PC más pesada", "No sirven"], c: 0, e: "Es la medida más importante.", crit: true },
        { t: "om", p: "¿Cuántos antivirus conviene tener activos?", o: ["Uno", "Tres", "Ninguno", "Todos los que se pueda"], c: 0, e: "Dos a la vez chocan." },
        { t: "om", p: "Aparece un anuncio: «¡Tu PC tiene 37 virus! Descarga este limpiador». ¿Qué es?", o: ["Un engaño", "Un aviso oficial", "Una actualización", "Un regalo"], c: 0, e: "Busca que instales un programa falso." },
        { t: "vf", p: "Un sistema sin soporte deja de recibir parches de seguridad.", c: true, e: "Sus fallas ya no se corrigen." },
        { t: "om", p: "¿Qué hace un firewall?", o: ["Decide qué conexiones de red se permiten", "Enfría la PC", "Borra archivos", "Imprime"], c: 0, e: "Mantenlo activo." }
      ],
      res: ["Las actualizaciones cierran fallas de seguridad: instálalas pronto.", "Actualiza sistema, navegador, aplicaciones y router.", "Un sistema sin soporte es inseguro.", "El antivirus integrado suele bastar; ten solo uno.", "Desconfía de anuncios de «virus detectados»."]
    },
    {
      id: "14-4", t: "Phishing y engaños", d: "Correos, SMS, llamadas y redes sociales; señales de alarma.", min: 40,
      preg: "¿Por qué tanta gente cae en mensajes falsos de su «banco», aunque sepa que existen?",
      obj: ["Reconocer las señales de alarma del phishing.", "Revisar enlaces y remitentes.", "Actuar correctamente ante un mensaje sospechoso."],
      txt: `El **[[phishing]]** («pesca») es un engaño en el que alguien **se hace pasar** por una empresa, institución o persona de confianza para que le des datos, dinero o instales algo. Llega por correo, SMS, mensajería, redes sociales o llamadas (a veces se le llama *smishing* o *vishing* según el medio).

## Por qué funciona
No ataca a la computadora: ataca **a las emociones**. Usa:
- **Urgencia:** «Su cuenta será bloqueada en 24 horas».
- **Miedo:** «Detectamos un cargo de 8 000 pesos».
- **Ambición:** «¡Ganaste un celular!».
- **Autoridad:** «Somos del banco», «del gobierno», «de soporte técnico».
- **Confianza:** mensajes de supuestos amigos o familiares.

Con prisa o nervios, revisamos menos.

## Señales de alarma
1. **Urgencia o amenaza** para que actúes sin pensar.
2. **Remitente extraño:** el correo dice «Banco Nacional» pero la dirección es alertas@banco-nacional-seguridad.info.
3. **Enlaces raros:** dominios parecidos al real, acortadores (bit.ly), letras cambiadas («bancco»).
4. **Piden datos que nunca te pedirían:** contraseñas, códigos de verificación, número completo de tarjeta, NIP.
5. **Premios o cobros inesperados**, sobre todo pequeños («pague 25 pesos de envío»).
6. **Adjuntos inesperados:** «factura.zip», «documento.pdf.exe».
7. **Errores** de ortografía o saludos genéricos («Estimado cliente»).
8. **Piden discreción** o cambiar de canal («no le digas a nadie», «escríbeme por este número»).

## Cómo revisar un enlace
- En computadora, **pasa el mouse** sobre el enlace sin hacer clic y mira la dirección real abajo.
- Lee el **dominio** de derecha a izquierda (lección 13.8).
- Ante la duda, **no hagas clic**: escribe tú mismo la dirección oficial o usa la app oficial.

## Qué hacer
1. **No respondas, no hagas clic, no descargues.**
2. **Verifica por otro medio:** llama al número oficial del banco (el del reverso de tu tarjeta), o al familiar a su número de siempre.
3. **Reporta** el mensaje como phishing o spam y bórralo.
4. Si ya diste datos: **cambia la contraseña** de inmediato, avisa a tu banco para bloquear la tarjeta y revisa tus movimientos.

!> Regla de oro: **ningún banco, empresa ni gobierno te pedirá tu contraseña, tu NIP ni un código de verificación** por mensaje o llamada.

?> Practica con el [detector de phishing](#/simulacion/S15): 12 mensajes para distinguir engaños de mensajes legítimos.`,
      fig: "escudo", figTxt: "El sentido común es la capa de protección más importante.",
      vida: "El fraude del «familiar en apuros» es muy común: un mensaje de un número nuevo dice «Hola mamá, cambié de número, necesito que me transfieras urgente». Llama siempre al número que ya conoces.",
      ej: { enun: "Te llega un correo: «Apple: su cuenta fue bloqueada. Verifique aquí: http://apple-id.verificar-cuenta.co». ¿Cómo lo analizas?", pasos: ["Hay urgencia y amenaza (cuenta bloqueada).", "El dominio real es verificar-cuenta.co, no apple.com.", "Pide iniciar sesión desde un enlace del correo.", "Acción: no hacer clic; si tienes dudas, abre tú la app o el sitio oficial."], res: "Es phishing: lo reportas y lo borras." },
      act: "Resuelve los 12 casos del detector de phishing y anota las señales de alarma que te ayudaron a decidir.", sim: "S15",
      err: ["Hacer clic «solo para ver».", "Confiar en un mensaje porque trae el logotipo de la empresa.", "Dar un código de verificación por teléfono."],
      quiz: [
        { t: "om", p: "¿Qué es el phishing?", o: ["Un engaño en que alguien se hace pasar por alguien de confianza", "Un tipo de pesca deportiva", "Un antivirus", "Un cable de red"], c: 0, e: "Para obtener datos, dinero o instalar malware." },
        { t: "om", p: "Un correo con urgencia te pide tu contraseña del banco por un enlace. ¿Qué haces?", o: ["No hago clic y verifico con el banco por su canal oficial", "Doy la contraseña rápido", "Respondo con mis datos", "Lo reenvío a todos"], c: 0, e: "Ningún banco pide la contraseña por mensaje.", crit: true },
        { t: "om", p: "¿Cuál es una señal de alarma?", o: ["Un dominio parecido al real pero diferente", "Que el mensaje no pida nada", "Que lo abras en la app oficial", "Que venga de una persona que conoces y lo confirmes llamándola"], c: 0, e: "Como banco-nacional.verifica-ya.info." },
        { t: "vf", p: "Un mensaje con el logotipo del banco siempre es legítimo.", c: false, e: "Copiar un logotipo es facilísimo.", crit: true },
        { t: "om", p: "Si ya diste tu contraseña en un sitio falso, ¿qué haces?", o: ["Cambiarla de inmediato y avisar al banco si hubo datos de tarjeta", "Esperar", "Borrar el correo y olvidarlo", "Usar la misma contraseña en más sitios"], c: 0, e: "Actuar rápido reduce el daño." }
      ],
      res: ["El phishing se hace pasar por alguien de confianza.", "Juega con la urgencia, el miedo, la ambición y la autoridad.", "Revisa remitente, dominio, peticiones de datos y adjuntos.", "Verifica siempre por otro canal oficial.", "Nadie legítimo te pedirá contraseñas, NIP o códigos."]
    },
    {
      id: "14-5", t: "Contraseñas seguras", d: "Frases largas, una por sitio y gestores de contraseñas.", min: 35,
      preg: "¿Qué es más difícil de adivinar para una computadora: «P@ssw0rd!» o «tortuga cafe lluvia violin»?",
      obj: ["Explicar cómo se adivinan las contraseñas.", "Crear contraseñas largas y fáciles de recordar.", "Usar un gestor de contraseñas."],
      txt: `## Cómo se adivinan las contraseñas
Los atacantes no prueban a mano: usan programas que intentan **miles de millones de combinaciones por segundo**, empezando por:
1. Las **contraseñas más usadas** (123456, contraseña, qwerty).
2. **Palabras** del diccionario, nombres, fechas, equipos de fútbol.
3. **Variaciones** típicas: mayúscula al inicio, números al final, @ en lugar de a.
4. **Contraseñas filtradas** de otros sitios.

Este último punto es clave: cuando un sitio sufre una **filtración**, millones de correos y contraseñas se publican. Los atacantes prueban esas mismas combinaciones en otros sitios. Si **repites** contraseña, una filtración en un foro olvidado abre tu correo o tu banco.

## Qué hace fuerte a una [[contraseña]]
Lo que más importa es la **longitud** y que sea **impredecible**:
| Contraseña | Resistencia aproximada |
|---|---|
| perro123 | Segundos (es común) |
| P3rr0! | Minutos u horas (corta) |
| cafe-tortuga-lluvia-violin | Miles de millones de años |
| Mi-gato-Come-7-Tacos! | Muchísimo más |

Una **frase de 4 o más palabras al azar** es larga, difícil de adivinar y fácil de recordar. «P@ssw0rd!» parece compleja, pero es una variación muy conocida de «password».

## Las tres reglas
1. **Larga:** al menos 12 caracteres; mejor una frase de 4 palabras o más.
2. **Única:** una distinta para cada sitio importante. **Nunca** repitas la del correo.
3. **Secreta:** no la compartas ni la anotes en un papel pegado al monitor.

## El gestor de contraseñas
¿Cómo recordar decenas de contraseñas únicas? Con un **[[gestor de contraseñas]]**: un programa que las guarda **cifradas**, las genera largas y al azar, y las rellena por ti. Solo recuerdas **una contraseña maestra** muy fuerte. Los navegadores y los sistemas operativos incluyen gestores, y existen aplicaciones dedicadas.

## Otras recomendaciones
- Cambia de inmediato la contraseña de un sitio que avisa de una filtración.
- Usa **verificación en dos pasos** en las cuentas importantes (lección 14.6).
- Las preguntas de seguridad («¿nombre de tu mascota?») son fáciles de averiguar en redes: responde con algo que no sea cierto y guárdalo en el gestor.
- Considera las **llaves de acceso** (*passkeys*): inician sesión con tu huella o rostro sin contraseña y no se pueden robar con phishing.

?> Practica en el [medidor de contraseñas](#/simulacion/S14) con ejemplos, nunca con tus contraseñas reales.`,
      form: [["Combinaciones = (símbolos posibles)^(longitud)", "Por eso la longitud importa más que los símbolos raros."], ["Bits de entropía = longitud × log₂(símbolos posibles)", "Cada bit extra duplica las combinaciones que un atacante tendría que probar."]],
      fig: "escudo", figTxt: "Contraseñas largas, únicas y un gestor: una capa clave.",
      vida: "Algunos servicios te avisan si tu contraseña apareció en una filtración. Si te llega ese aviso de tu navegador o tu gestor, cámbiala en ese sitio y en cualquier otro donde la hayas repetido.",
      ej: { enun: "Crea una contraseña segura y memorable para tu correo.", pasos: ["Elige 4 o 5 palabras al azar que no formen una frase conocida: «lámpara», «canguro», «martes», «sopa».", "Únelas con guiones y agrega un número o símbolo: lampara-Canguro-martes-sopa-7.", "No la uses en ningún otro sitio.", "Guárdala en tu gestor y activa la verificación en dos pasos."], res: "Una contraseña larga, única y fácil de recordar." },
      act: "Prueba en el medidor contraseñas de ejemplo como «perro123» y una frase de cuatro palabras. Después revisa tus cuentas importantes y cambia las contraseñas que repites, empezando por el correo.", sim: "S14",
      err: ["Repetir la misma contraseña en varios sitios.", "Usar datos personales (nombre, fecha de nacimiento, mascota).", "Escribir tu contraseña real en sitios para «medir su fuerza»."],
      quiz: [
        { t: "om", p: "¿Qué hace más fuerte a una contraseña?", o: ["La longitud y que sea impredecible", "Que tenga tu nombre", "Que sea corta y con @", "Que sea igual en todos los sitios"], c: 0, e: "Una frase larga es ideal." },
        { t: "om", p: "¿Por qué no debes repetir contraseñas?", o: ["Una filtración en un sitio abriría tus otras cuentas", "Porque ocupan más espacio", "Porque el teclado se gasta", "No importa"], c: 0, e: "Los atacantes prueban las contraseñas filtradas en otros sitios.", crit: true },
        { t: "om", p: "¿Qué es un gestor de contraseñas?", o: ["Un programa que guarda contraseñas cifradas y las genera", "Una persona que adivina contraseñas", "Un virus", "Un tipo de RAM"], c: 0, e: "Solo recuerdas la contraseña maestra." },
        { t: "vf", p: "«P@ssw0rd!» es una contraseña muy segura.", c: false, e: "Es una variación muy conocida de la palabra inglesa *password* (contraseña)." },
        { t: "om", p: "¿Cuál es la contraseña más segura?", o: ["lampara-Canguro-martes-sopa-7", "123456", "Juan1990", "qwerty"], c: 0, e: "Larga, al azar y única." }
      ],
      res: ["Los atacantes prueban contraseñas comunes, palabras y filtraciones.", "La longitud y lo impredecible son lo más importante.", "Usa frases de 4 o más palabras al azar.", "Una contraseña distinta por sitio; nunca repitas la del correo.", "Un gestor de contraseñas guarda y genera contraseñas por ti."]
    },
    {
      id: "14-6", t: "Verificación en dos pasos", d: "Código por app, por SMS o con llave física.", min: 30,
      preg: "Si alguien roba tu contraseña, ¿hay forma de que aun así no pueda entrar a tu cuenta?",
      obj: ["Explicar qué es la verificación en dos pasos.", "Comparar sus métodos.", "Activarla y guardar los códigos de respaldo."],
      txt: `La **[[verificación en dos pasos]]** (2FA) pide **dos pruebas distintas** de que eres tú al iniciar sesión:
1. **Algo que sabes:** tu contraseña.
2. **Algo que tienes:** tu celular o una llave física. (O algo que eres: tu huella o tu rostro.)

Así, aunque un atacante robe tu contraseña, **no puede entrar** sin tu celular. Es una de las protecciones más efectivas que existen.

## Los métodos
| Método | Cómo funciona | Seguridad |
|---|---|---|
| **SMS** | Te llega un código por mensaje | Buena, pero vulnerable a robo de línea |
| **App de autenticación** | Una app genera un código de 6 dígitos que cambia cada 30 segundos | Muy buena |
| **Notificación** | Tocas «Sí, soy yo» en tu celular | Muy buena si lees bien qué apruebas |
| **Llave física** | Una pequeña llave USB o NFC que conectas o acercas | Excelente, resistente al phishing |
| **Llaves de acceso (passkeys)** | Tu celular o computadora confirma con huella o rostro | Excelente |

Cualquiera de ellos es **mucho mejor que ninguno**. Empieza por tu **correo**, tus **redes sociales** y tu **banco**.

## Cómo activarla
1. Entra a la configuración de **seguridad** de la cuenta.
2. Busca «Verificación en dos pasos» o «Autenticación de dos factores».
3. Elige el método (de preferencia una app de autenticación o una llave de acceso).
4. **Guarda los códigos de respaldo** que te da el sitio en un lugar seguro (tu gestor de contraseñas o impresos y guardados). Te sirven si pierdes el celular.

## La trampa: que te pidan el código
Los estafadores saben que la 2FA los detiene. Por eso intentan que **tú** les des el código: llaman diciendo ser del banco, de soporte o de una empresa de mensajería y te piden «el código que te acaba de llegar». Con ese código entran a tu cuenta.

!> **Nunca compartas un código de verificación con nadie**, aunque diga ser del banco, de la empresa o un familiar. Ese código es la llave de tu cuenta.

## Notificaciones que no pediste
Si te llega una notificación de inicio de sesión que tú no estás haciendo, **recházala** y cambia tu contraseña de inmediato: alguien la tiene.`,
      fig: "escudo", figTxt: "Contraseña más un segundo factor: dos llaves para entrar.",
      vida: "Una de las estafas más comunes en mensajería: «Te envié un código por error, ¿me lo reenvías?». Ese código es para robar tu cuenta de mensajería. Nunca lo reenvíes.",
      ej: { enun: "Activa la verificación en dos pasos en tu correo.", pasos: ["Entra a la configuración de seguridad de tu cuenta de correo.", "Activa la verificación en dos pasos con una app de autenticación o llave de acceso.", "Guarda los códigos de respaldo en tu gestor de contraseñas.", "Cierra sesión y vuelve a entrar para comprobar que funciona."], res: "Tu correo queda protegido aunque alguien descubra tu contraseña." },
      act: "Activa la verificación en dos pasos en tu correo principal y en al menos otra cuenta importante. Guarda los códigos de respaldo.",
      err: ["Dar un código de verificación por teléfono o mensaje.", "No guardar los códigos de respaldo y perder el acceso al cambiar de celular.", "Aprobar notificaciones de inicio de sesión sin leerlas."],
      quiz: [
        { t: "om", p: "¿Qué pide la verificación en dos pasos?", o: ["La contraseña y una segunda prueba, como un código del celular", "Dos contraseñas iguales", "Solo el correo", "Solo la huella del monitor"], c: 0, e: "Algo que sabes y algo que tienes." },
        { t: "om", p: "Alguien llama del «banco» y te pide el código que te llegó por SMS. ¿Qué haces?", o: ["No lo doy nunca y cuelgo", "Se lo doy", "Le doy la mitad", "Se lo mando por correo"], c: 0, e: "Ese código es la llave de tu cuenta.", crit: true },
        { t: "om", p: "¿Qué método es muy resistente al phishing?", o: ["Una llave física o llave de acceso", "No usar ninguno", "Una contraseña corta", "Compartir el código"], c: 0, e: "No se puede entregar a un sitio falso." },
        { t: "vf", p: "Los códigos de respaldo sirven si pierdes el celular.", c: true, e: "Guárdalos en un lugar seguro." },
        { t: "om", p: "Te llega una notificación de inicio de sesión que no pediste. ¿Qué haces?", o: ["La rechazo y cambio mi contraseña", "La apruebo", "La ignoro para siempre", "Apago el celular"], c: 0, e: "Alguien tiene tu contraseña." }
      ],
      res: ["La verificación en dos pasos pide contraseña y un segundo factor.", "Aunque roben tu contraseña, no pueden entrar.", "Las apps de autenticación y las llaves son más seguras que el SMS, pero todas ayudan.", "Guarda los códigos de respaldo.", "Nunca compartas un código de verificación."]
    },
    {
      id: "14-7", t: "Respaldos: la regla 3-2-1", d: "Tres copias, dos medios distintos y una fuera de casa; probar la restauración.", min: 40,
      preg: "Si mañana tu computadora se descompone, te la roban o un virus cifra todo, ¿qué perderías para siempre?",
      obj: ["Explicar la regla 3-2-1.", "Diseñar un plan de respaldo personal.", "Probar que los respaldos funcionan."],
      txt: `Un **[[respaldo]]** es una **copia** de tus archivos en otro lugar, para recuperarlos si los originales se pierden. Los discos fallan, los celulares se pierden, los virus cifran y las personas borramos por error: **no es cuestión de si pasará, sino de cuándo**.

## La regla 3-2-1
| Número | Significa | Por qué |
|---|---|---|
| **3** copias | El original y dos respaldos | Si falla una, quedan otras |
| **2** medios distintos | Por ejemplo, el SSD de la PC y un disco externo | Un mismo tipo de falla no afecta a ambos |
| **1** fuera de casa | La nube, o un disco en casa de un familiar | Protege de robo, incendio o inundación |

## Un plan sencillo para una persona
1. **Copia 1:** tus archivos en la computadora (el original).
2. **Copia 2:** un **disco externo** donde haces un respaldo automático cada semana. Al terminar, **desconéctalo**: así un ransomware no puede cifrarlo.
3. **Copia 3:** un servicio de **nube** con tus documentos y fotos importantes.

## Herramientas
- **Windows:** Historial de archivos o la herramienta de copia de seguridad.
- **macOS:** Time Machine.
- **Linux:** herramientas de copia como Déjà Dup.
- **Celulares:** respaldo automático de fotos y de la configuración en la nube.
- Programas de respaldo que guardan **versiones**: puedes recuperar un archivo como estaba la semana pasada.

## Qué respaldar
- Documentos, fotos y videos personales (lo irremplazable).
- Trabajos escolares y laborales.
- Contraseñas (en un gestor que también se respalda).
- No hace falta respaldar los programas: se pueden reinstalar.

## Sincronizar no es respaldar
Recuerda (lección 6.8): si una carpeta se sincroniza con la nube y borras un archivo o un virus lo cifra, el cambio se copia a la nube. Un buen respaldo guarda **versiones anteriores** y está **separado**.

## Probar la restauración
Un respaldo que no se puede restaurar no sirve. Cada pocos meses, **recupera un archivo** de prueba desde tu respaldo y comprueba que abre bien.

?> Usa la [calculadora 3-2-1](#/calculadora/C6) para saber de qué tamaño necesitas tu disco y tu espacio en la nube.`,
      form: [["Espacio por respaldo = datos × (1 + crecimiento anual)^años × 1,2", "300 GB creciendo 20 % durante 3 años: 518 GB × 1,2 ≈ 622 GB por copia."]],
      fig: "regla321", figTxt: "Tres copias, dos medios distintos y una fuera de casa.",
      vida: "Si tu celular guarda las fotos solo en su memoria interna y se cae al agua, las pierdes. Activar el respaldo automático en la nube y pasar las fotos a la computadora de vez en cuando cumple casi toda la regla 3-2-1.",
      ej: { enun: "Tienes 200 GB de fotos y documentos en tu laptop. Diseña tu plan 3-2-1.", pasos: ["Copia 1: los archivos en la laptop.", "Copia 2: un disco externo de 1 TB con respaldo automático semanal, que desconectas al terminar.", "Copia 3: un plan de nube de al menos 200 GB (mejor 2 TB para crecer).", "Cada 3 meses, restaurar un archivo para comprobar que funciona."], res: "Tus datos sobreviven a una falla, un robo o un ransomware." },
      act: "Calcula tu plan con la calculadora 3-2-1 y haz hoy tu primer respaldo de lo más importante (aunque sea en una USB y en la nube).", calc: "C6",
      err: ["Pensar que «a mí no me va a fallar el disco».", "Tener el respaldo siempre conectado a la PC.", "No probar nunca la restauración."],
      quiz: [
        { t: "om", p: "¿Qué dice la regla 3-2-1?", o: ["3 copias, 2 medios distintos, 1 fuera de casa", "3 contraseñas, 2 antivirus, 1 router", "3 discos iguales en la misma PC", "Respaldar 3 veces al año"], c: 0, e: "Protege de casi cualquier desastre.", crit: true },
        { t: "om", p: "¿Por qué desconectar el disco de respaldo al terminar?", o: ["Para que un ransomware no pueda cifrarlo", "Para que dure menos", "Para que no se vea", "No hace falta"], c: 0, e: "Un respaldo desconectado está a salvo.", crit: true },
        { t: "om", p: "¿Qué conviene respaldar sin falta?", o: ["Fotos, documentos y trabajos personales", "Los programas instalados", "La caché del navegador", "Los archivos temporales"], c: 0, e: "Lo irremplazable." },
        { t: "vf", p: "Conviene probar de vez en cuando que puedes restaurar un archivo.", c: true, e: "Un respaldo que no se restaura no sirve." },
        { t: "om", p: "¿Cuál cumple la «copia fuera de casa»?", o: ["Un servicio de nube", "Otra carpeta en el mismo disco", "La papelera", "La RAM"], c: 0, e: "O un disco en casa de un familiar." }
      ],
      res: ["Un respaldo es una copia de tus archivos en otro lugar.", "Regla 3-2-1: tres copias, dos medios, una fuera de casa.", "Desconecta el disco de respaldo para protegerlo del ransomware.", "Sincronizar no es respaldar: guarda versiones.", "Prueba la restauración cada pocos meses."]
    },
    {
      id: "14-8", t: "Wifi público y navegación segura", d: "HTTPS, descargas y wifi de casa con WPA2 o WPA3.", min: 30,
      preg: "En la cafetería hay wifi gratis sin contraseña. ¿Es seguro revisar tu banco ahí?",
      obj: ["Reconocer los riesgos del wifi público.", "Configurar un wifi de casa seguro.", "Navegar con hábitos seguros."],
      txt: `## Los riesgos del wifi público
En una red pública (cafeterías, aeropuertos, plazas):
- **Cualquiera** puede conectarse a la misma red que tú.
- Un atacante puede crear una red **falsa** con un nombre parecido («Cafeteria_Gratis») y ver tu tráfico.
- Si un sitio no usa HTTPS, tus datos viajan **sin cifrar**.

Hoy casi todo usa **[[HTTPS]]**, lo que reduce mucho el riesgo, pero conviene ser prudente.

## Cómo usar el wifi público con más seguridad
- Confirma con el personal el **nombre exacto** de la red.
- Revisa el **candado** y el dominio en el navegador.
- Evita operaciones sensibles (banco, compras) o usa los **datos móviles** para ellas.
- Desactiva el **uso compartido** de archivos e impresoras en redes públicas (Windows pregunta si la red es pública o privada: elige pública).
- Una **VPN** de confianza cifra todo tu tráfico hasta su servidor; útil en redes públicas.
- «Olvida» la red al irte para que tu equipo no se conecte solo.

## El wifi de tu casa
1. Cambia la **contraseña de administración** del router (lección 13.4).
2. Usa seguridad **[[WPA3]]**, o **WPA2** si tus aparatos no aceptan WPA3. Nunca dejes la red abierta ni uses WEP (antiguo e inseguro).
3. Pon una **contraseña wifi** larga.
4. Desactiva **WPS** (el botón de conexión rápida), que tiene fallas conocidas.
5. Crea una **red de invitados** para las visitas y los aparatos inteligentes (focos, cámaras): así no ven tus computadoras.
6. Mantén actualizado el **firmware** del router.

## Navegación segura
- Mantén el navegador **actualizado**.
- Descarga solo de sitios **oficiales** (lección 12.5).
- No aceptes **notificaciones** de sitios desconocidos: muchas se usan para mostrar anuncios engañosos.
- Revisa las **extensiones** del navegador.
- Desconfía de ventanas que dicen que tu equipo está infectado o que «ganaste un premio».
- El **modo incógnito** solo evita que se guarde el historial en tu equipo; **no te hace anónimo** ni más seguro.

?> Para tus compras en línea, prefiere tarjetas de crédito o virtuales con límite: si hay un problema, es más fácil reclamar y no exponen tu dinero en cuenta.`,
      fig: "ondas", figTxt: "Las ondas del wifi llegan a todos los que están cerca: por eso se cifran.",
      vida: "Si en un aeropuerto aparecen dos redes con nombres casi iguales, una puede ser falsa. Pregunta en información cuál es la oficial o usa tus datos móviles.",
      ej: { enun: "Revisa la seguridad del wifi de tu casa.", pasos: ["Entra a la configuración del router (la dirección suele venir en su etiqueta).", "Cambia la contraseña de administración de fábrica.", "Elige WPA3 o WPA2 con una contraseña wifi larga.", "Desactiva WPS y crea una red de invitados.", "Busca e instala actualizaciones de firmware."], res: "Una red de casa bien protegida." },
      act: "Revisa qué tipo de seguridad usa tu wifi de casa (aparece en la configuración de red del celular o la computadora). Si es WEP o abierta, cámbiala a WPA2 o WPA3.",
      err: ["Hacer operaciones bancarias en wifi público sin revisar nada.", "Dejar la contraseña del router de fábrica.", "Creer que el modo incógnito te hace anónimo."],
      quiz: [
        { t: "om", p: "¿Qué seguridad conviene en el wifi de casa?", o: ["WPA3 o WPA2", "Red abierta", "WEP", "Ninguna"], c: 0, e: "WEP es antiguo e inseguro." },
        { t: "om", p: "¿Qué hace el modo incógnito?", o: ["No guarda el historial en tu equipo", "Te hace anónimo en internet", "Elimina virus", "Cifra todo el wifi"], c: 0, e: "Tu proveedor y los sitios siguen viéndote." },
        { t: "om", p: "En un wifi público, ¿qué conviene para operaciones bancarias?", o: ["Usar los datos móviles", "Usar cualquier red abierta", "Desactivar HTTPS", "Compartir archivos"], c: 0, e: "O una VPN de confianza." },
        { t: "vf", p: "Una red de invitados separa las visitas y los aparatos inteligentes de tus computadoras.", c: true, e: "Es una buena práctica." },
        { t: "om", p: "¿Qué función del router conviene desactivar por tener fallas conocidas?", o: ["WPS", "WPA3", "DHCP", "El wifi completo"], c: 0, e: "El botón de conexión rápida." }
      ],
      res: ["En el wifi público cualquiera comparte tu red; puede haber redes falsas.", "Usa HTTPS, datos móviles o una VPN para lo sensible.", "En casa: WPA3 o WPA2, contraseña larga, sin WPS y con red de invitados.", "Actualiza el navegador y el firmware del router.", "El modo incógnito no te hace anónimo."]
    },
    {
      id: "14-9", t: "Privacidad y familia", d: "Redes sociales, permisos de apps y control parental.", min: 30,
      preg: "¿Cuánta información sobre ti podría reunir un desconocido solo con lo que publicas?",
      obj: ["Proteger tu información personal en redes sociales.", "Revisar los permisos de las aplicaciones.", "Configurar protecciones para niñas y niños."],
      txt: `## Tu información personal vale
Fecha de nacimiento, escuela, dirección, fotos de tu casa, horarios, nombres de familiares y mascotas… Juntos permiten **adivinar contraseñas**, responder preguntas de seguridad, **suplantarte** o saber cuándo no hay nadie en casa.

## En redes sociales
- Revisa la **privacidad**: que solo tus contactos vean tus publicaciones.
- No publiques **dirección, teléfono, horarios** ni fotos de documentos, boletos o tarjetas.
- Publica los viajes **al volver**, no mientras estás fuera.
- Desconfía de **perfiles desconocidos** y de mensajes con ofertas o premios.
- Piensa antes de publicar: lo que sube a internet es muy difícil de borrar del todo.

## Permisos de aplicaciones
El sistema operativo te deja decidir qué puede usar cada app (lección 11.6):
| Permiso | Pregúntate |
|---|---|
| Ubicación | ¿La necesita siempre o solo mientras la uso? |
| Cámara y micrófono | ¿Tiene sentido para esta app? |
| Contactos | ¿Por qué un juego querría tus contactos? |
| Fotos | ¿Todas o solo algunas? |

Revisa los permisos cada cierto tiempo y quita los que no tengan sentido. Desinstala apps que no uses.

## La [[cookie|cookies]] y el rastreo
Muchos sitios y apps registran lo que haces para mostrarte publicidad. Puedes limitarlo: rechazar cookies no esenciales, usar las opciones de privacidad del navegador y del celular (limitar el rastreo publicitario) y revisar los permisos de tu cuenta.

## Niñas y niños en línea
- Cuentas **infantiles** o **control parental** del sistema (Windows, Android, iOS y consolas lo incluyen): limitan contenido, compras y tiempo de pantalla.
- Equipos en **espacios comunes** de la casa.
- **Conversar** más que prohibir: explicar los riesgos (desconocidos, compartir fotos, retos peligrosos) y que siempre pueden contar a un adulto si algo los incomoda, sin miedo a ser castigados.
- Configurar juntos la privacidad de sus cuentas y juegos.

## Si algo sale mal
Ante acoso, extorsión o suplantación: **no respondas ni pagues**, guarda capturas como prueba, bloquea y **reporta** en la plataforma, y acude a un adulto de confianza y a las autoridades de tu país.

?> Una buena regla para publicar: «¿Me sentiría bien si esto lo viera mi familia, mi escuela o un desconocido dentro de 10 años?».`,
      fig: "escudo", figTxt: "La privacidad también es una capa de protección.",
      vida: "Una foto de tu boleto de avión o de tu credencial publicada «para presumir» puede revelar tu nombre completo, tu número de reservación o tu dirección. Tapa los datos o no la publiques.",
      ej: { enun: "Una app de linterna pide permiso para tu ubicación, contactos y micrófono. ¿Qué haces?", pasos: ["Una linterna solo necesita controlar el flash.", "Los permisos de ubicación, contactos y micrófono no tienen sentido.", "Niega esos permisos o, mejor, usa la linterna integrada del sistema y desinstala la app."], res: "Evitas que una app innecesaria recopile tus datos." },
      act: "Revisa en tu celular los permisos de ubicación, cámara, micrófono y contactos de cada app, y quita los que no tengan sentido. Después revisa la privacidad de tu red social principal.",
      err: ["Aceptar todos los permisos sin leer.", "Publicar en tiempo real que no estás en casa.", "Prohibir sin explicar: las niñas y niños necesitan confianza para pedir ayuda."],
      quiz: [
        { t: "om", p: "Un juego sencillo pide acceso a tus contactos. ¿Qué haces?", o: ["Niego el permiso o no instalo el juego", "Acepto siempre", "Le doy también la ubicación", "Comparto mis contactos con todos"], c: 0, e: "No tiene sentido para un juego." },
        { t: "om", p: "¿Cuándo conviene publicar las fotos de un viaje?", o: ["Al volver", "Mientras la casa está sola", "Con la dirección de tu casa", "Con tus horarios"], c: 0, e: "Así no anuncias que no hay nadie." },
        { t: "om", p: "¿Qué herramienta ayuda a proteger a niñas y niños?", o: ["El control parental del sistema", "Un monitor más grande", "Más RAM", "Desactivar las actualizaciones"], c: 0, e: "Limita contenido, compras y tiempo." },
        { t: "vf", p: "Ante una extorsión en línea conviene no pagar, guardar pruebas y reportar.", c: true, e: "Y buscar ayuda de un adulto de confianza o autoridades.", crit: true },
        { t: "om", p: "¿Para qué pueden servir tus datos personales a un atacante?", o: ["Adivinar contraseñas y suplantarte", "Para nada", "Para enfriar su PC", "Para mejorar tu internet"], c: 0, e: "Fecha, mascota, escuela…" }
      ],
      res: ["Tus datos personales sirven para adivinar contraseñas y suplantarte.", "Configura la privacidad y piensa antes de publicar.", "Revisa los permisos de cada app.", "Usa control parental y, sobre todo, conversa con niñas y niños.", "Ante acoso o extorsión: no pagues, guarda pruebas, reporta y pide ayuda."]
    }
  ]
});
