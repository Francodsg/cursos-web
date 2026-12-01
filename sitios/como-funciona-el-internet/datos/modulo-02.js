// M2. Historia del internet
registrarModulo({
  id: "m2", n: 2, nivel: 1, titulo: "Historia del internet", quizMin: 25, quizN: 15,
  objetivo: "Narrar la evolución del internet desde el telégrafo hasta hoy y explicar por qué se diseñó como se diseñó.",
  clave: "historia arpanet tcp ip berners lee web navegadores puntocom redes sociales latinoamerica",
  actividades: ["**Línea de tiempo personal:** ¿en qué año llegó internet a tu casa, a tu escuela, al celular de tus padres o abuelos? Ponlo junto a la [línea de tiempo del curso](#/linea-de-tiempo).", "**Entrevista** a un adulto mayor: ¿cómo se comunicaba con alguien de otra ciudad cuando era joven? ¿Cuánto tardaba una carta, cuánto costaba una llamada de larga distancia?", "Lee las fichas de [personajes](#/personajes) y elige a uno: escribe en 5 líneas qué problema resolvió."],
  sims: [], herr: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con preguntas de ordenar hitos. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena estos hitos del más antiguo al más reciente.", o: ["Primer mensaje de ARPANET («LO»)", "Cambio de ARPANET a TCP/IP", "Nace la World Wide Web", "Aparece el iPhone"], e: "1969 → 1983 → 1991 → 2007.", lec: "2-3" },
    { t: "ord", p: "Ordena estos inventos de comunicación del más antiguo al más reciente.", o: ["Telégrafo eléctrico", "Teléfono", "Correo electrónico en red", "Navegador Mosaic"], e: "Década de 1840 → 1876 → 1971 → 1993.", lec: "2-1" },
    { t: "om", p: "¿En qué institución trabajaba Tim Berners-Lee cuando creó la web?", o: ["En el CERN, en Suiza", "En la NASA", "En una universidad de California", "En una empresa de teléfonos"], c: 0, e: "La web nació en el CERN, el laboratorio europeo de física de partículas.", lec: "2-5" },
    { t: "vf", p: "El correo electrónico es más antiguo que la web.", c: true, e: "El correo en red es de 1971; la web, de 1989–1991.", lec: "2-4" },
    { t: "om", p: "¿Qué empresa lanzó en 2006 servicios de nube que rentaban servidores y almacenamiento por uso?", o: ["Amazon Web Services", "Netscape", "Yahoo", "Nokia"], c: 0, e: "AWS lanzó S3 y EC2 en 2006, el inicio de la nube moderna.", lec: "2-8" }
  ],
  lecciones: [
    {
      id: "2-1", t: "Antes del internet", d: "Telégrafo, teléfono, el cable trasatlántico de 1858 y las primeras computadoras.", min: 35,
      preg: "Hace 200 años, una carta de Europa a América tardaba semanas en barco. ¿Qué invento cambió eso para siempre?",
      obj: ["Describir los sistemas de comunicación anteriores al internet.", "Explicar la importancia del telégrafo y del primer cable trasatlántico.", "Reconocer cómo las primeras computadoras prepararon el camino."],
      txt: `La historia del internet empieza mucho antes de las computadoras. Empieza con una pregunta muy humana: **¿cómo envío un mensaje lejos y rápido?**

## El telégrafo: la primera red eléctrica de mensajes
En la década de 1840, el **telégrafo eléctrico** permitió enviar mensajes por un cable usando pulsos de corriente. **Samuel Morse** creó un código de puntos y rayas (el **código Morse**) y en 1844 envió entre Washington y Baltimore el famoso mensaje «What hath God wrought» («Qué ha hecho Dios»). Pronto los cables cruzaron países enteros, y los mensajes que tardaban días llegaron en minutos.

Fíjate en algo: el código Morse ya convertía letras en **señales de dos tipos** (punto y raya), una idea muy parecida a los bits de hoy (lección 3.1).

## El primer cable bajo el océano
En **1858** se tendió el primer **cable telegráfico trasatlántico** entre Irlanda y Terranova. La reina Victoria envió un mensaje al presidente de Estados Unidos… y el cable dejó de funcionar a las pocas semanas. En **1866** se logró un cable duradero. Desde entonces, los cables submarinos no han dejado de crecer: los de hoy, de fibra óptica, son sus descendientes directos (lección 7.3).

## El teléfono
En **1876**, Alexander Graham Bell patentó el **teléfono** (aunque el italiano Antonio Meucci había trabajado antes en inventos parecidos). Ahora viajaba la **voz**. Las compañías telefónicas construyeron redes enormes con **centrales** donde operadoras conectaban a mano cada llamada.

Esa red telefónica usaba **conmutación de circuitos**: durante una llamada, se reservaba un camino completo solo para esas dos personas, aunque estuvieran en silencio. Funcionaba bien para la voz, pero desperdiciaba capacidad. El internet se diseñaría de otra manera.

## Las primeras computadoras
En la década de 1940 aparecieron las primeras computadoras electrónicas, como la **ENIAC** (1945), que ocupaba una sala completa. Eran enormes, carísimas y estaban aisladas: cada una en su edificio. En los años sesenta, varias personas podían usar una misma computadora desde terminales (tiempo compartido), pero **las computadoras no hablaban entre sí**.

## La chispa: la Guerra Fría
En **1957**, la Unión Soviética lanzó el satélite **Sputnik**. Estados Unidos respondió creando en 1958 la agencia **ARPA**, para financiar investigación científica avanzada. Una de sus ideas sería conectar las computadoras de las universidades para compartir recursos: el origen de **ARPANET** (siguiente lección).`,
      ej: { tit: "Cuánto tardaba un mensaje", txt: `| Época | Medio | Europa → América |
|---|---|---|
| 1800 | Carta en barco de vela | 4 a 6 semanas |
| 1850 | Carta en barco de vapor | ≈ 10 días |
| 1866 | Telegrama por cable submarino | minutos (pero caro, por palabra) |
| 1927 | Llamada telefónica por radio | inmediato, muy caro |
| Hoy | Mensaje por internet | menos de un segundo |` },
      vida: "El código Morse todavía se usa en radioaficionados y como señal de emergencia: SOS es «· · · — — — · · ·». Busca cómo se escribe tu nombre en Morse.",
      err: ["Pensar que internet surgió de la nada en los noventa: se apoya en más de un siglo de redes de comunicación.", "Creer que el primer cable trasatlántico funcionó bien desde el principio: falló en semanas.", "Pensar que las primeras computadoras estaban conectadas entre sí: estaban aisladas."],
      ejer: [["¿Qué tienen en común el código Morse y los bits?", "Ambos representan la información con señales de dos tipos (punto/raya, 0/1)."], ["¿Qué es la conmutación de circuitos?", "Reservar un camino completo y exclusivo durante toda una comunicación, como en las llamadas telefónicas clásicas."], ["¿Qué evento llevó a crear la agencia ARPA?", "El lanzamiento del satélite soviético Sputnik en 1957."]],
      quiz: [
        { t: "om", p: "¿En qué año se tendió el primer cable telegráfico trasatlántico?", o: ["1758", "1858", "1958", "1998"], c: 1, e: "En 1858; falló a las pocas semanas, y en 1866 se logró uno duradero." },
        { t: "om", p: "¿Qué sistema usaban las redes telefónicas clásicas?", o: ["Conmutación de paquetes", "Conmutación de circuitos", "Wifi", "Fibra óptica desde el inicio"], c: 1, e: "Se reservaba un circuito completo para cada llamada." },
        { t: "vf", p: "Las primeras computadoras de los años cuarenta ya estaban conectadas en red.", c: false, e: "Estaban aisladas, cada una en su edificio." },
        { t: "om", p: "¿Quién creó un código de puntos y rayas para el telégrafo?", o: ["Samuel Morse", "Tim Berners-Lee", "Alexander Graham Bell", "Vint Cerf"], c: 0, e: "El código Morse convierte letras en puntos y rayas." },
        { t: "om", p: "¿Qué agencia de Estados Unidos, creada en 1958, financió la red que daría origen al internet?", o: ["ARPA", "NASA", "FIFA", "OTAN"], c: 0, e: "ARPA (después DARPA) financió ARPANET." }
      ],
      res: ["El telégrafo (1840s) fue la primera red eléctrica de mensajes.", "El primer cable trasatlántico es de 1858; el duradero, de 1866.", "El teléfono usaba conmutación de circuitos.", "Las primeras computadoras estaban aisladas.", "El Sputnik (1957) llevó a crear ARPA, que financiaría ARPANET."]
    },
    {
      id: "2-2", e: true, t: "ARPANET y la conmutación de paquetes", d: "Baran, Davies y Kleinrock; el primer mensaje «LO» de 1969.", min: 40,
      preg: "¿Cómo diseñarías una red que siga funcionando aunque se destruyan algunas de sus partes?",
      obj: ["Explicar la idea de conmutación de paquetes y por qué fue revolucionaria.", "Narrar el nacimiento de ARPANET en 1969.", "Distinguir el mito y la realidad sobre su origen militar."],
      txt: `A principios de los años sesenta, tres investigadores llegaron, por separado, a una misma idea:

- **Paul Baran** (RAND, Estados Unidos) estudiaba cómo hacer una red de comunicaciones que sobreviviera a ataques. Propuso una red **distribuida**, con muchos caminos, en la que los mensajes se dividieran en bloques.
- **Donald Davies** (Laboratorio Nacional de Física, Reino Unido) llegó a lo mismo buscando una red eficiente para computadoras, y le dio el nombre que usamos hoy: **paquete**.
- **Leonard Kleinrock** (MIT y luego UCLA) desarrolló la teoría matemática de las colas que mostraba que una red así podía funcionar bien.

## La idea: conmutación de paquetes
En lugar de reservar un circuito completo (como el teléfono), **cada mensaje se divide en paquetes pequeños**. Cada paquete lleva la dirección de destino y viaja por su cuenta, compartiendo los cables con paquetes de otras personas. En el destino se vuelven a armar.

| Conmutación de circuitos (teléfono) | Conmutación de paquetes (internet) |
|---|---|
| Se reserva un camino completo | Los cables se comparten |
| Si estás en silencio, se desperdicia | Solo se usa capacidad cuando hay datos |
| Si el camino se rompe, se corta la llamada | Los paquetes pueden tomar otro camino |

## Nace ARPANET
ARPA financió una red para que las universidades compartieran sus costosas computadoras. Se llamó **ARPANET**. Las computadoras se conectaban a pequeñas máquinas llamadas **IMP** (procesadores de mensajes), los antepasados de los routers.

El **29 de octubre de 1969**, en la UCLA, el estudiante **Charley Kline**, en el laboratorio de Kleinrock, intentó iniciar sesión en una computadora del Instituto de Investigación de Stanford (SRI), a unos 550 km. Escribió «L», luego «O»… y el sistema se cayó al llegar a la «G» de «LOGIN». El primer mensaje de la historia del internet fue **«LO»**. Una hora después funcionó completo.

En diciembre de 1969, ARPANET tenía **4 nodos**: UCLA, SRI, la Universidad de California en Santa Bárbara y la Universidad de Utah. En 1971 ya eran 15, y en los años siguientes llegó a cruzar el Atlántico.

## ¿Se creó para sobrevivir a una guerra nuclear?
Es un mito a medias. Los estudios de Baran sí buscaban **resistencia a ataques**, y esa idea influyó en el diseño. Pero ARPANET se construyó sobre todo para **compartir recursos de cómputo** entre investigadores. Su diseño descentralizado, eso sí, la hizo resistente a fallas.`,
      ej: { tit: "La carta en postales", txt: `Quieres enviar un libro de 300 páginas por correo, pero solo puedes mandar postales. Lo divides en 300 postales numeradas, cada una con la dirección de destino. Unas van por avión, otras por camión; llegan desordenadas, y alguna se pierde. Tu amigo las ordena por número y te pide de nuevo la que falta. Eso es, en esencia, la conmutación de paquetes.` },
      vida: "Cada vez que envías una foto por mensajería, se divide en cientos de paquetes que pueden viajar por caminos distintos y se rearman en el celular de la otra persona.",
      err: ["Decir que internet se creó solo para resistir una guerra nuclear: la razón principal de ARPANET fue compartir recursos de cómputo.", "Pensar que el primer mensaje fue una frase famosa: fue «LO», porque el sistema se cayó.", "Creer que ARPANET ya era internet: era una sola red; internet nació al unir muchas redes con TCP/IP."],
      ejer: [["¿Quién le puso el nombre «paquete»?", "Donald Davies, del Laboratorio Nacional de Física del Reino Unido."], ["Da dos ventajas de la conmutación de paquetes.", "Los cables se comparten (no se desperdicia capacidad) y los paquetes pueden tomar otros caminos si uno falla."], ["¿Cuántos nodos tenía ARPANET a fines de 1969 y cuáles eran?", "Cuatro: UCLA, SRI (Stanford), UC Santa Bárbara y la Universidad de Utah."]],
      quiz: [
        { t: "om", p: "¿Cuál fue el primer mensaje enviado por ARPANET?", o: ["«HOLA»", "«LO»", "«LOGIN»", "«¿Me oyes?»"], c: 1, e: "El sistema se cayó al escribir la «G» de LOGIN: solo llegó «LO»." },
        { t: "om", p: "¿En qué año se envió ese mensaje?", o: ["1959", "1969", "1979", "1989"], c: 1, e: "El 29 de octubre de 1969, de UCLA a SRI." },
        { t: "om", p: "En la conmutación de paquetes…", o: ["se reserva un cable para cada conversación", "los mensajes se dividen en paquetes que comparten los cables", "solo se envía voz", "no se necesita dirección de destino"], c: 1, e: "Cada paquete lleva su dirección y comparte la red con otros." },
        { t: "vf", p: "ARPANET se construyó principalmente para que las universidades compartieran recursos de cómputo.", c: true, e: "La resistencia a ataques influyó en las ideas de Baran, pero el objetivo de ARPANET era compartir recursos." },
        { t: "om", p: "¿Cómo se llamaban las máquinas de ARPANET que eran antepasadas de los routers?", o: ["IMP", "CPU", "USB", "LED"], c: 0, e: "Los IMP (procesadores de mensajes de interfaz) dirigían los paquetes." }
      ],
      res: ["Baran, Davies y Kleinrock idearon la conmutación de paquetes.", "Los mensajes se dividen en paquetes que comparten los cables.", "ARPANET envió su primer mensaje («LO») el 29 de octubre de 1969.", "Empezó con 4 nodos universitarios.", "Su objetivo principal era compartir recursos de cómputo."]
    },
    {
      id: "2-3", e: true, t: "TCP/IP: nace el internet", d: "Cerf y Kahn (1974); el «día de la bandera» del 1 de enero de 1983.", min: 35,
      preg: "En los años setenta había varias redes de paquetes distintas, cada una con sus reglas. ¿Cómo hacer que se entendieran entre sí?",
      obj: ["Explicar el problema de interconectar redes diferentes.", "Describir el aporte de Vint Cerf y Bob Kahn.", "Narrar el paso de ARPANET a TCP/IP y el inicio del internet comercial."],
      txt: `A principios de los setenta, ARPANET funcionaba, pero no era la única red de paquetes. Había redes por radio, redes por satélite y redes en otros países, cada una con sus propias reglas. El problema: **no podían comunicarse entre sí**.

## La solución: un protocolo para unir redes
**Vint Cerf** y **Bob Kahn** publicaron en **1974** el artículo «Un protocolo para la intercomunicación de redes de paquetes». Su idea fue genial por sencilla:

1. Cada red puede ser como quiera por dentro.
2. Entre redes se ponen **pasarelas** (*gateways*, los futuros routers) que pasan los paquetes de una red a otra.
3. Todos usan un **protocolo común** para direccionar y entregar los datos de extremo a extremo.

Ese protocolo se dividió después en dos partes que trabajan juntas:
- **IP** (*Internet Protocol*): pone la **dirección** a cada paquete y lo hace llegar de red en red, sin garantías.
- **TCP** (*Transmission Control Protocol*): en los extremos, **numera** los paquetes, confirma que llegaron, pide los perdidos y los ordena.

A la combinación se le llama **TCP/IP**, y es el idioma común del internet hasta hoy (M5).

## El principio de extremo a extremo
Una decisión clave: la red solo mueve paquetes; la **inteligencia está en los extremos** (las computadoras). Por eso se pudieron inventar después la web, el correo moderno, el video o los juegos **sin cambiar la red**: bastaba con programas nuevos en los extremos.

## El «día de la bandera»: 1 de enero de 1983
Ese día, **todas** las computadoras de ARPANET dejaron el protocolo antiguo (NCP) y pasaron a **TCP/IP**. Muchos consideran esta fecha el **nacimiento del internet**. El mismo año apareció el **DNS** (lección 2.4).

## De la investigación al público
- **1986:** la Fundación Nacional de Ciencia de Estados Unidos crea **NSFNET**, una red troncal más rápida que conecta universidades de todo el país.
- **1990:** ARPANET se da de baja: ya no hacía falta.
- **Principios de los noventa:** aparecen los primeros **proveedores comerciales** que venden acceso a internet a empresas y personas.
- **1995:** NSFNET deja de ser la red troncal; el internet pasa a manos de redes comerciales.

Vint Cerf y Bob Kahn son llamados a menudo «padres del internet». Ellos mismos aclaran que fue obra de miles de personas.`,
      ej: { tit: "Por qué la web no necesitó una red nueva", txt: `Cuando Tim Berners-Lee inventó la web en 1989–1991, no tuvo que pedir permiso a nadie ni cambiar un solo router: escribió un **programa servidor** y un **navegador** que usaban TCP/IP. Gracias al principio de extremo a extremo, su invento funcionó sobre la red que ya existía. Lo mismo pasó después con las llamadas por internet, el streaming y las apps de mensajería.` },
      vida: "Tu celular, tu consola y tu tele inteligente, de marcas distintas, se entienden porque todas hablan TCP/IP, el protocolo de 1974.",
      err: ["Pensar que ARPANET y el internet son lo mismo: el internet es la unión de muchas redes con TCP/IP.", "Creer que TCP e IP hacen lo mismo: IP direcciona y entrega; TCP garantiza el orden y la llegada.", "Pensar que hubo que rediseñar la red para cada servicio nuevo: el principio de extremo a extremo lo evitó."],
      ejer: [["¿Qué problema resolvieron Cerf y Kahn?", "Cómo comunicar redes de paquetes diferentes entre sí, con pasarelas y un protocolo común."], ["¿Qué pasó el 1 de enero de 1983?", "ARPANET cambió por completo al protocolo TCP/IP («día de la bandera»), considerado el nacimiento del internet."], ["¿Qué hace IP y qué hace TCP?", "IP pone la dirección y lleva los paquetes de red en red; TCP los numera, confirma su llegada, pide los perdidos y los ordena."]],
      quiz: [
        { t: "om", p: "¿Quiénes publicaron en 1974 la propuesta de TCP/IP?", o: ["Vint Cerf y Bob Kahn", "Bill Gates y Paul Allen", "Tim Berners-Lee y Robert Cailliau", "Samuel Morse y Graham Bell"], c: 0, e: "Cerf y Kahn propusieron cómo interconectar redes de paquetes." },
        { t: "om", p: "¿Qué fecha se considera el nacimiento del internet?", o: ["29 de octubre de 1969", "1 de enero de 1983", "6 de agosto de 1991", "9 de enero de 2007"], c: 1, e: "Ese día ARPANET adoptó TCP/IP." },
        { t: "om", p: "¿Qué parte de TCP/IP se encarga de poner la dirección a cada paquete?", o: ["TCP", "IP", "HTML", "DNS"], c: 1, e: "IP direcciona; TCP controla la entrega confiable." },
        { t: "vf", p: "Según el principio de extremo a extremo, la inteligencia está en las computadoras de los extremos y la red solo mueve paquetes.", c: true, e: "Por eso se pudieron crear nuevos servicios sin cambiar la red." },
        { t: "om", p: "¿Qué red troncal académica creó la NSF en 1986?", o: ["NSFNET", "Netflix", "Usenet", "Ethernet"], c: 0, e: "NSFNET conectó universidades y fue la columna vertebral del internet hasta 1995." }
      ],
      res: ["El problema era unir redes de paquetes distintas.", "Cerf y Kahn propusieron TCP/IP en 1974.", "IP direcciona; TCP asegura la entrega en orden.", "El 1 de enero de 1983 ARPANET adoptó TCP/IP: nace el internet.", "En los noventa, internet pasó a redes comerciales."]
    },
    {
      id: "2-4", t: "Correo, Usenet y las primeras comunidades", d: "Ray Tomlinson y la @; los BBS; el DNS de 1983.", min: 30,
      preg: "¿Por qué crees que todas las direcciones de correo tienen una arroba (@)?",
      obj: ["Narrar el origen del correo electrónico en red y de la @.", "Describir las primeras comunidades en línea.", "Explicar por qué se creó el DNS."],
      txt: `Las redes se crearon para compartir computadoras, pero muy pronto las personas descubrieron su uso favorito: **comunicarse entre sí**.

## El correo electrónico y la arroba
En **1971**, el ingeniero **Ray Tomlinson** envió el primer correo entre dos computadoras distintas de ARPANET (que estaban, eso sí, una junto a la otra). Necesitaba separar el **nombre del usuario** del **nombre de la computadora**, y eligió un símbolo poco usado del teclado: la **@** (que en inglés se lee *at*, «en»). Así, \`usuario@computadora\` significa «este usuario, en esta computadora». Hoy usamos \`usuario@dominio\`.

Tomlinson ni recordaba qué decía el primer mensaje: era una prueba, probablemente algo como «QWERTYUIOP». En pocos años, **el correo era la mayor parte del tráfico** de ARPANET.

## Usenet y los grupos de noticias
En **1979–1980** nació **Usenet**, un sistema de foros de discusión organizados por temas (grupos como \`rec.cocina\` o \`comp.lenguajes\`). Los mensajes se copiaban de servidor en servidor. Ahí nacieron muchas costumbres de internet: los emoticones como \`:-)\` (propuestos en 1982 por Scott Fahlman), las «preguntas frecuentes» (FAQ), el **spam** y hasta las discusiones interminables.

## BBS: el internet de los módems
Fuera de las universidades, en los años ochenta, la gente con una computadora personal y un **módem** llamaba por teléfono a un **BBS** (tablón de anuncios electrónico): una computadora de un aficionado donde se dejaban mensajes, se compartían programas y se jugaba. Cada llamada ocupaba la línea telefónica de la casa.

## El problema de los nombres y el DNS
Al principio, la lista de todas las computadoras de la red y sus direcciones estaba en **un solo archivo** (HOSTS.TXT) que mantenía el Instituto de Investigación de Stanford, y cada computadora lo descargaba periódicamente. Con cientos y luego miles de máquinas, eso ya no funcionaba.

En **1983**, **Paul Mockapetris** diseñó el **DNS** (sistema de nombres de dominio): una base de datos **distribuida y jerárquica** donde cada organización administra sus propios nombres (M6). En **1985** se registró el primer dominio **.com**: *symbolics.com*. **Jon Postel**, que coordinaba los números del internet (la futura IANA), fue clave en esos años, y **Elizabeth Feinler** dirigía el centro de información que mantenía los registros de la red.`,
      ej: { tit: "Leer una dirección de correo", txt: `En \`ana.lopez@universidad.edu.mx\`:
- **ana.lopez** es el usuario (el buzón).
- **@** significa «en».
- **universidad.edu.mx** es el dominio: la organización que administra ese correo. El DNS sabe qué servidor recibe sus correos (lección 14.4).` },
      vida: "Cuando escribes un emoticón o un emoji, estás usando una costumbre nacida en los foros de Usenet en 1982.",
      err: ["Pensar que el correo nació con la web: es de 1971, veinte años antes.", "Creer que la @ se inventó para el correo: ya existía en las máquinas de escribir (para precios, «3 @ 5 pesos»).", "Pensar que siempre existió el DNS: antes había un solo archivo con todas las direcciones."],
      ejer: [["¿Por qué Tomlinson eligió la @?", "Porque casi no se usaba en nombres y significa «en»: usuario en computadora."], ["¿Qué problema resolvió el DNS?", "Que un solo archivo con todos los nombres y direcciones ya no alcanzaba; el DNS reparte esa información en una base de datos distribuida y jerárquica."], ["¿Qué era un BBS?", "Una computadora a la que la gente llamaba con un módem por teléfono para dejar mensajes, compartir programas y jugar."]],
      quiz: [
        { t: "om", p: "¿En qué año se envió el primer correo entre computadoras de ARPANET?", o: ["1961", "1971", "1981", "1991"], c: 1, e: "Ray Tomlinson lo envió en 1971." },
        { t: "om", p: "¿Qué significa la @ en una dirección de correo?", o: ["«arriba»", "«en»: usuario en un dominio", "«administrador»", "«anónimo»"], c: 1, e: "Separa el usuario del dominio: usuario «en» dominio." },
        { t: "om", p: "¿Quién diseñó el DNS en 1983?", o: ["Paul Mockapetris", "Ray Tomlinson", "Steve Jobs", "Paul Baran"], c: 0, e: "Paul Mockapetris diseñó el sistema de nombres de dominio." },
        { t: "vf", p: "Antes del DNS, los nombres y direcciones de todas las computadoras estaban en un solo archivo.", c: true, e: "Se llamaba HOSTS.TXT y lo mantenía SRI." },
        { t: "om", p: "¿Qué era Usenet?", o: ["Un sistema de foros de discusión por temas", "Un navegador", "Una marca de módems", "Una red social con fotos"], c: 0, e: "Usenet (1979–1980) organizaba la conversación en grupos temáticos." }
      ],
      res: ["Ray Tomlinson envió el primer correo en red en 1971 y eligió la @.", "El correo fue pronto el uso más popular de ARPANET.", "Usenet y los BBS formaron las primeras comunidades en línea.", "El DNS (1983) reemplazó al archivo único de nombres.", "El primer dominio .com se registró en 1985."]
    },
    {
      id: "2-5", e: true, t: "Tim Berners-Lee y la World Wide Web", d: "CERN, 1989–1991: HTML, HTTP, URL y la primera página.", min: 40,
      preg: "Imagina miles de científicos con documentos en computadoras distintas e incompatibles. ¿Cómo los conectarías para que cualquiera pudiera leerlos con un clic?",
      obj: ["Explicar el problema que la web resolvió.", "Describir sus tres piezas: HTML, URL y HTTP.", "Valorar la decisión de liberar la web sin patentes."],
      txt: `En los años ochenta, el **CERN** (el laboratorio europeo de física de partículas, en Ginebra) tenía un problema: miles de científicos de todo el mundo usaban computadoras de marcas distintas, con documentos en formatos distintos, y encontrar información era un laberinto.

## La propuesta de 1989
En marzo de **1989**, el informático británico **Tim Berners-Lee** escribió una propuesta llamada «Gestión de la información». Su jefe, Mike Sendall, anotó en la portada: «vaga, pero emocionante». Con el apoyo del ingeniero belga **Robert Cailliau**, Berners-Lee construyó el sistema en una computadora NeXT entre 1990 y 1991.

## Las tres piezas
1. **HTML** (lenguaje de marcado de hipertexto): una forma sencilla de escribir documentos con títulos, párrafos y, sobre todo, **enlaces** a otros documentos.
2. **URL** (localizador uniforme de recursos): una **dirección única** para cada documento, en cualquier servidor del mundo. Por ejemplo, \`http://info.cern.ch/hypertext/WWW/TheProject.html\`.
3. **HTTP** (protocolo de transferencia de hipertexto): las reglas con las que un **navegador** pide un documento y un **servidor web** lo entrega.

Además escribió el primer **navegador** (que también permitía editar páginas) y el primer **servidor web**. La primera página web, en \`info.cern.ch\`, explicaba qué era la web y cómo usarla. Se abrió al público en agosto de **1991**.

## La idea poderosa: el hipertexto en red
El hipertexto (texto con enlaces) ya existía dentro de un mismo programa. Lo nuevo fue que los enlaces pudieran llevar a **cualquier documento en cualquier computadora conectada a internet**. Cualquiera podía publicar y enlazar sin pedir permiso a nadie.

## El regalo de 1993
El **30 de abril de 1993**, el CERN puso el software de la web en el **dominio público**: cualquiera podía usarlo, copiarlo y mejorarlo **sin pagar**. Berners-Lee no patentó su invento. Muchos historiadores creen que, si la web hubiera tenido dueño y costo, otros sistemas cerrados habrían ganado y hoy tendríamos «varias webs» incompatibles.

En **1994**, Berners-Lee fundó el **W3C**, el consorcio que hasta hoy define los estándares de la web.

> «Esto es para todos» (*This is for everyone*): mensaje que Berners-Lee escribió en la ceremonia inaugural de los Juegos Olímpicos de Londres 2012.`,
      ej: { tit: "Una URL por partes", txt: `En \`http://info.cern.ch/hypertext/WWW/TheProject.html\`:
- **http://** → el protocolo con el que se pide.
- **info.cern.ch** → el servidor (dominio).
- **/hypertext/WWW/TheProject.html** → la ruta al documento dentro de ese servidor.

Hoy casi todas usan **https://**, la versión cifrada (lección 5.6). Lo verás a detalle en la lección 17.2.` },
      vida: "La primera página web sigue en línea, reconstruida por el CERN en `info.cern.ch`. Si la visitas desde tu navegador, verás lo sencilla que era: solo texto y enlaces.",
      err: ["Pensar que Berners-Lee inventó internet: inventó la web, que funciona sobre internet.", "Creer que la web siempre tuvo imágenes y colores: la primera página era solo texto.", "Pensar que la web es de una empresa: es un estándar abierto y libre."],
      ejer: [["¿Qué problema quería resolver Berners-Lee en el CERN?", "Que científicos con computadoras y formatos distintos pudieran compartir y encontrar información fácilmente."], ["Relaciona: HTML, URL, HTTP con «dirección», «lenguaje del documento» y «protocolo para pedirlo».", "HTML = lenguaje del documento; URL = dirección; HTTP = protocolo para pedirlo."], ["¿Por qué fue importante que el CERN liberara la web en 1993?", "Porque cualquiera pudo usarla y mejorarla gratis; eso evitó webs cerradas e incompatibles y permitió su crecimiento explosivo."]],
      quiz: [
        { t: "om", p: "¿En qué año escribió Berners-Lee su propuesta?", o: ["1969", "1983", "1989", "1999"], c: 2, e: "En marzo de 1989; la web se abrió al público en 1991." },
        { t: "rel", p: "Relaciona cada pieza de la web con lo que es.", pares: [["HTML", "Lenguaje de los documentos"], ["URL", "Dirección única de cada recurso"], ["HTTP", "Protocolo para pedir y entregar páginas"]], e: "Las tres piezas trabajan juntas." },
        { t: "vf", p: "Tim Berners-Lee patentó la web y cobraba por usarla.", c: false, e: "No la patentó, y el CERN la liberó en 1993 al dominio público." },
        { t: "om", p: "¿Qué fundó Berners-Lee en 1994?", o: ["El W3C", "Google", "La IETF", "ARPANET"], c: 0, e: "El W3C define los estándares de la web." },
        { t: "om", p: "¿Qué era lo nuevo de la web respecto al hipertexto que ya existía?", o: ["Que los enlaces podían llevar a documentos de cualquier computadora conectada", "Que tenía videos", "Que no necesitaba electricidad", "Que solo funcionaba en el CERN"], c: 0, e: "El hipertexto en red, sin permisos, fue la gran novedad." }
      ],
      res: ["La web nació en el CERN (1989–1991) por Tim Berners-Lee, con Robert Cailliau.", "Sus piezas: HTML, URL y HTTP, más el navegador y el servidor web.", "La primera página fue info.cern.ch, abierta en 1991.", "En 1993 el CERN la liberó sin costo.", "En 1994 se fundó el W3C."]
    },
    {
      id: "2-6", t: "Navegadores, buscadores y la burbuja puntocom", d: "Mosaic, Netscape, la guerra de navegadores, Yahoo, Google y la crisis de 2000.", min: 35,
      preg: "En 1993 había unos cientos de sitios web; en 2000, millones. ¿Qué hizo que la web explotara tan rápido?",
      obj: ["Describir la llegada de los navegadores gráficos.", "Explicar el papel de los buscadores.", "Entender qué fue la burbuja puntocom y qué dejó."],
      txt: `## El navegador que lo cambió todo
En **1993**, en el centro NCSA de la Universidad de Illinois, **Marc Andreessen** y **Eric Bina** crearon **Mosaic**, un navegador fácil de instalar que mostraba **imágenes dentro del texto**. Por primera vez la web era bonita y fácil para cualquier persona. En un año, el tráfico de la web se multiplicó.

En **1994**, Andreessen cofundó **Netscape**, cuyo navegador **Netscape Navigator** dominó el mercado. En **1995**, Microsoft lanzó **Internet Explorer** y lo incluyó gratis en Windows. Siguió la **guerra de los navegadores**: cada empresa inventaba funciones propias y las páginas a veces «solo funcionaban en un navegador». De esa época nació la importancia de los **estándares** del W3C. Netscape terminó liberando su código, que dio origen a **Firefox** (2004).

## Encontrar algo en millones de páginas
Al principio había directorios hechos a mano, como **Yahoo!** (1994), donde personas clasificaban sitios por temas. Pero la web creció demasiado. Llegaron los **motores de búsqueda** con programas (arañas) que recorren la web automáticamente. En **1998**, Larry Page y Sergey Brin fundaron **Google**, cuyo algoritmo **PageRank** ordenaba los resultados según cuántas páginas importantes enlazaban a cada una. Funcionó tan bien que «googlear» se volvió verbo.

## Las tiendas en línea
**Amazon** (1994) empezó vendiendo libros; **eBay** (1995) permitió subastas entre personas. Aparecieron los primeros pagos en línea y la pregunta: ¿es seguro dar mi tarjeta en internet? Para eso Netscape creó **SSL**, antecesor del **TLS** que protege HTTPS hoy (lección 5.6).

## La burbuja puntocom
A finales de los noventa, los inversionistas pusieron miles de millones en cualquier empresa con «.com» en el nombre, aunque no tuviera ganancias ni un plan claro. Las acciones subieron sin freno. En **marzo de 2000** la burbuja reventó: muchas empresas quebraron y millones perdieron dinero.

## Lo que quedó
La crisis no mató a internet. Las empresas con buen modelo de negocio sobrevivieron, y la **fibra óptica** tendida durante la burbuja (mucha más de la necesaria entonces) abarató el internet en los años siguientes. Sobre esas bases llegó la siguiente etapa: la **Web 2.0**.`,
      ej: { tit: "Cómo funciona un buscador (en tres pasos)", txt: `1. **Rastrear:** programas automáticos visitan páginas y siguen sus enlaces.
2. **Indexar:** guardan qué palabras aparecen en cada página, como el índice de un libro gigante.
3. **Ordenar:** cuando buscas, eligen y ordenan las páginas más útiles según cientos de señales (enlaces, frescura, relevancia).

El buscador de este curso hace algo parecido en pequeño: tiene un índice de todas las lecciones (lección 19.8).` },
      vida: "Cuando una página te dice «usa otro navegador», es un eco de la guerra de los navegadores. Hoy casi todos siguen los mismos estándares.",
      err: ["Pensar que Google fue el primer buscador: hubo muchos antes, como Yahoo! (directorio) o AltaVista.", "Creer que la crisis de 2000 fue el fin del comercio en línea: solo eliminó empresas sin modelo de negocio.", "Pensar que los navegadores siempre mostraron imágenes: Mosaic popularizó las imágenes junto al texto."],
      ejer: [["¿Qué novedad trajo Mosaic en 1993?", "Era fácil de usar y mostraba imágenes dentro del texto, lo que popularizó la web."], ["¿Qué diferencia hay entre un directorio como el primer Yahoo! y un buscador como Google?", "El directorio lo armaban personas clasificando sitios; el buscador rastrea e indexa la web automáticamente y ordena con algoritmos."], ["¿Qué dejó de positivo la burbuja puntocom?", "Mucha fibra óptica tendida, que abarató el internet, y empresas sólidas que sobrevivieron."]],
      quiz: [
        { t: "om", p: "¿Qué navegador popularizó las imágenes junto al texto en 1993?", o: ["Mosaic", "Chrome", "Safari", "Opera"], c: 0, e: "Mosaic, del NCSA, hizo la web fácil y visual." },
        { t: "om", p: "¿En qué año se fundó Google?", o: ["1990", "1994", "1998", "2004"], c: 2, e: "Larry Page y Sergey Brin la fundaron en 1998." },
        { t: "om", p: "¿Qué fue la burbuja puntocom?", o: ["Un virus de 1999", "Una época de inversión excesiva en empresas de internet que reventó en 2000", "Un tipo de dominio", "Un navegador"], c: 1, e: "Las acciones de empresas «.com» subieron sin sustento y cayeron en 2000." },
        { t: "vf", p: "Firefox tiene su origen en el código liberado de Netscape.", c: true, e: "Netscape liberó su código en 1998; de ahí nació el proyecto Mozilla y luego Firefox." },
        { t: "om", p: "¿Qué tecnología creó Netscape para proteger compras en línea, antecesora del candado actual?", o: ["SSL", "HTML", "FTP", "MP3"], c: 0, e: "SSL evolucionó en TLS, que protege HTTPS." }
      ],
      res: ["Mosaic (1993) y Netscape (1994) hicieron la web visual y popular.", "La guerra de navegadores mostró la importancia de los estándares.", "Los buscadores, como Google (1998), ordenan la web con algoritmos.", "Amazon y eBay iniciaron el comercio en línea; SSL lo hizo más seguro.", "La burbuja puntocom reventó en 2000, pero dejó fibra y empresas sólidas."]
    },
    {
      id: "2-7", e: true, t: "Web 2.0, redes sociales y el teléfono inteligente", d: "Wikipedia, YouTube, Facebook; el iPhone de 2007 y las apps.", min: 35,
      preg: "¿Cuándo pasaste de solo «leer» internet a también publicar en él: fotos, comentarios, videos?",
      obj: ["Explicar qué fue la Web 2.0.", "Describir el surgimiento de las redes sociales.", "Analizar el impacto del teléfono inteligente y las tiendas de apps."],
      txt: `## De leer a participar
En los noventa, la mayoría de las personas **leía** la web: unos pocos publicaban. A partir de los años 2000, las nuevas páginas permitieron que **cualquiera publicara** sin saber programar. Al cambio se le llamó **Web 2.0** (término popularizado por Tim O'Reilly en 2004):

- **2001:** nace **Wikipedia**, una enciclopedia escrita por voluntarios.
- **Blogs:** diarios en línea fáciles de crear.
- **2004:** **Facebook** (primero para universitarios).
- **2005:** **YouTube**: cualquiera puede subir videos.
- **2006:** **Twitter** (hoy X), mensajes cortos públicos.
- **2010:** **Instagram**; después vendrían **WhatsApp** (2009) como mensajería y **TikTok** (internacional desde 2017–2018).

Las páginas dejaron de ser documentos fijos para volverse **aplicaciones** que se actualizan solas, con comentarios, «me gusta» y contenido de millones de personas.

## El teléfono inteligente
El **9 de enero de 2007**, Apple presentó el **iPhone**: un teléfono con pantalla táctil grande y un navegador de verdad. En **2008** llegaron la **App Store** y el primer teléfono con **Android** (sistema de Google). Desde entonces:
- El internet se volvió **móvil**: está en el bolsillo todo el día.
- Aparecieron las **apps**: programas que se instalan desde una tienda y se conectan a servidores.
- La cámara, el GPS y los sensores del celular crearon servicios nuevos: mapas en tiempo real, transporte por app, fotos compartidas al instante.

Hoy, en muchos países de Latinoamérica, **la mayoría de las personas se conecta a internet principalmente por el celular**.

## Lo bueno y lo complicado
La Web 2.0 democratizó la publicación: cualquiera puede compartir conocimiento, arte o denunciar injusticias. Pero también trajo nuevos problemas: **desinformación**, acoso, adicción a las pantallas y un modelo de negocio basado en **datos personales** y publicidad (M15).

?> Una idea clave: en las redes sociales «gratuitas», el negocio está en la publicidad dirigida gracias a los datos de las personas usuarias.`,
      ej: { tit: "Wikipedia: millones de autores", txt: `Wikipedia tiene versiones en más de 300 idiomas y la edición en español supera los dos millones de artículos {dato} (Wikimedia, 2025). No tiene anuncios: se financia con donaciones y la escriben voluntarios. Cualquier persona puede editar, y otras revisan los cambios. Es el ejemplo más claro de la Web 2.0: el contenido lo crea la comunidad.` },
      vida: "Revisa la fecha en que creaste tu primera cuenta de red social o de correo. ¿Cuántos años de tu vida están registrados en internet?",
      err: ["Pensar que las redes sociales siempre existieron: la mayoría nació después de 2004.", "Creer que el celular solo agregó «internet en el bolsillo»: también trajo la cámara, el GPS y las apps como nuevos servicios.", "Pensar que la Web 2.0 es una versión nueva de la web técnica: es un cambio en la forma de usarla."],
      ejer: [["¿Qué significa Web 2.0?", "El cambio hacia una web donde cualquiera publica y participa (blogs, wikis, redes sociales, videos), con páginas que funcionan como aplicaciones."], ["¿Qué dos lanzamientos de 2007–2008 cambiaron el acceso a internet?", "El iPhone (2007) y las tiendas de apps junto con Android (2008)."], ["Nombra un beneficio y un problema de la Web 2.0.", "Beneficio: cualquiera puede publicar y compartir conocimiento. Problema: desinformación, acoso o el uso de datos personales para publicidad."]],
      quiz: [
        { t: "om", p: "¿Qué caracteriza a la Web 2.0?", o: ["Solo había páginas de texto", "Cualquiera puede publicar y participar", "Funciona sin internet", "Solo la usan empresas"], c: 1, e: "Blogs, wikis, redes sociales y videos subidos por usuarios." },
        { t: "om", p: "¿En qué año se presentó el iPhone?", o: ["1997", "2004", "2007", "2012"], c: 2, e: "El 9 de enero de 2007." },
        { t: "ord", p: "Ordena del más antiguo al más reciente.", o: ["Wikipedia", "Facebook", "YouTube", "iPhone"], e: "2001 → 2004 → 2005 → 2007." },
        { t: "vf", p: "En muchos países de Latinoamérica, la mayoría de las personas se conecta principalmente por el celular.", c: true, e: "El celular es la principal puerta de entrada a internet en la región." },
        { t: "om", p: "¿Cuál es el principal modelo de negocio de muchas redes sociales gratuitas?", o: ["Vender computadoras", "Publicidad dirigida con datos de las personas usuarias", "Cobrar por cada mensaje", "Donaciones únicamente"], c: 1, e: "Lo estudiarás en la lección 15.4." }
      ],
      res: ["La Web 2.0 (años 2000) permitió que cualquiera publicara.", "Nacieron Wikipedia, Facebook, YouTube, Twitter e Instagram.", "El iPhone (2007), Android y las tiendas de apps (2008) llevaron internet al bolsillo.", "Hoy el celular es la principal forma de conexión en muchos países.", "Trajo beneficios y problemas: desinformación y negocio con datos."]
    },
    {
      id: "2-8", t: "La nube, el streaming y el internet de hoy", d: "AWS en 2006, Netflix en streaming, 4G, la pandemia y el trabajo remoto.", min: 30,
      preg: "Hace 20 años la gente compraba películas en DVD y guardaba fotos en el disco duro. ¿Dónde están hoy tus películas y tus fotos?",
      obj: ["Describir el surgimiento de la nube y del streaming.", "Relacionar el 4G con el auge del video móvil.", "Analizar cómo la pandemia de 2020 transformó el uso de internet."],
      txt: `## La nube
En **2006**, Amazon, que había construido enormes centros de datos para su tienda, empezó a **rentar** almacenamiento (**S3**) y servidores virtuales (**EC2**) por uso, como quien paga la luz. Así nació **Amazon Web Services (AWS)**. Después llegaron **Google Cloud** y **Microsoft Azure**, entre otros. Una empresa nueva ya no necesitaba comprar servidores: los rentaba por minutos.

Para las personas, la nube llegó como servicios gratuitos o baratos: correo web con mucho espacio, **Dropbox** (2008), **Google Drive** (2012), **iCloud** (2011)… Tus fotos y documentos se fueron a **servidores en centros de datos** (Nivel 4).

## El streaming
En **2007**, **Netflix**, que rentaba DVD por correo, empezó a transmitir películas por internet. **Spotify** (2008) hizo lo mismo con la música. Ya no descargas el archivo completo: lo recibes **en pedacitos mientras lo ves o escuchas** (M16). Hoy el video es, por mucho, el contenido que más datos mueve en internet.

## El 4G y el video en el bolsillo
Las redes **4G LTE** se extendieron entre **2010 y 2015**: velocidades suficientes para ver video en el celular. Eso impulsó las historias, los videos cortos y las videollamadas desde cualquier lugar. Después llegó el **5G** (desde 2019) (M9).

## 2020: la pandemia
Con el confinamiento por COVID-19, millones de personas pasaron de un día para otro a **trabajar, estudiar, comprar y ver al médico por internet**. El tráfico de muchas redes creció entre un 20 y un 40 % en pocas semanas {dato} (reportes de proveedores y puntos de intercambio, 2020). Las redes, en general, **aguantaron**: un logro de la ingeniería del internet. Pero también se hizo evidente la **brecha digital** (lección 1.7).

## Hoy
El internet actual combina todo: la mayoría de las apps viven en la **nube**, consumimos **streaming**, nos conectamos por **celular**, y crecen los **aparatos conectados** (M24) y la **inteligencia artificial**, que se entrena y funciona en enormes centros de datos (M25). Lo que no ha cambiado desde 1974 es el idioma de fondo: **TCP/IP**.`,
      ej: { tit: "Del DVD al streaming", txt: `| Antes (≈ 2005) | Hoy |
|---|---|
| Compras o rentas un DVD | Pagas una suscripción o ves gratis con anuncios |
| La película está en un disco físico | Está en servidores de una CDN cerca de ti |
| Calidad fija | La calidad cambia según tu conexión |
| Puedes prestarlo | Depende de tu cuenta y de la licencia |` },
      vida: "Revisa cuántos servicios de nube usas sin pensarlo: respaldo de fotos, correo, documentos en línea, música, video. Los verás todos en el Nivel 4.",
      err: ["Pensar que la nube es algo nuevo de los últimos años: AWS empezó en 2006.", "Creer que durante la pandemia «internet se cayó»: las redes aguantaron, aunque hubo zonas saturadas.", "Pensar que con el streaming «posees» la película: tienes acceso mientras exista la licencia."],
      ejer: [["¿Qué cambió en 2006 con AWS?", "Empezó a rentarse almacenamiento y servidores por uso: el inicio de la nube moderna."], ["¿Qué diferencia hay entre descargar y hacer streaming?", "Al descargar recibes el archivo completo antes de usarlo; en streaming lo recibes en pedacitos mientras lo reproduces."], ["¿Qué reveló la pandemia sobre internet?", "Que las redes podían soportar grandes aumentos de tráfico, y también la gravedad de la brecha digital."]],
      quiz: [
        { t: "om", p: "¿En qué año lanzó Amazon sus servicios de nube S3 y EC2?", o: ["1996", "2006", "2016", "2020"], c: 1, e: "AWS empezó en 2006." },
        { t: "om", p: "¿Qué tipo de contenido mueve más datos en internet hoy?", o: ["Correo", "Texto", "Video", "Mapas"], c: 2, e: "El video domina el tráfico." },
        { t: "vf", p: "En el streaming recibes el contenido en pedacitos mientras lo reproduces.", c: true, e: "No necesitas el archivo completo para empezar." },
        { t: "om", p: "¿Qué generación de redes móviles hizo popular el video en el celular a partir de 2010?", o: ["2G", "3G", "4G", "6G"], c: 2, e: "El 4G LTE ofreció velocidades suficientes para video." },
        { t: "om", p: "¿Qué pasó con el tráfico de internet al inicio de la pandemia de 2020?", o: ["Bajó a la mitad", "Creció mucho en pocas semanas, y las redes en general aguantaron", "Se detuvo por completo", "No cambió"], c: 1, e: "Creció entre 20 y 40 % en muchas redes, que en general soportaron la carga." }
      ],
      res: ["AWS (2006) inició la nube moderna; luego Google Cloud y Azure.", "Netflix (2007) y Spotify (2008) popularizaron el streaming.", "El 4G (2010–2015) llevó el video al celular.", "La pandemia de 2020 llevó a internet el trabajo y la escuela.", "Hoy todo convive: nube, streaming, celular, IoT e IA, sobre TCP/IP."]
    },
    {
      id: "2-9", t: "El internet en Latinoamérica y en español", d: "Primeras conexiones de la región, dominios de país y el español en la red.", min: 30,
      preg: "¿Sabes en qué año llegó el internet a tu país y quién lo trajo?",
      obj: ["Conocer cómo llegó el internet a varios países de habla hispana.", "Explicar qué son los dominios de país y quién los administra.", "Valorar el lugar del español en internet."],
      txt: `El internet llegó a la región a finales de los ochenta y principios de los noventa, casi siempre **de la mano de universidades** y centros de investigación que querían conectarse con colegas de otros países.

## Algunas primeras conexiones
| País | Hito |
|---|---|
| **Chile** y **Argentina** | Sus dominios **.cl** y **.ar** se delegaron en 1987; universidades como la Universidad de Chile fueron pioneras. |
| **España** | **RedIRIS**, la red académica, nace en 1988; el dominio **.es** se delegó ese mismo año. |
| **México** | En **1989** el Tecnológico de Monterrey se conectó a internet (a través de la Universidad de Texas); ese año se delegó **.mx**. Después se sumó la UNAM. |
| **Uruguay** | La ingeniera **Ida Holz**, de la Universidad de la República, encabezó la conexión del país a inicios de los noventa; es una de las pioneras más reconocidas de la región. |
| **Colombia, Perú, Venezuela** y otros | Las primeras conexiones académicas llegaron entre 1990 y 1994, y pronto aparecieron los primeros proveedores comerciales. |

Las fechas exactas varían según la fuente (primera conexión de correo, primera conexión TCP/IP completa, delegación del dominio). Lo importante: en pocos años, toda la región estaba conectada.

## Los dominios de país
Cada país tiene un **dominio de nivel superior de código de país** (ccTLD) de dos letras: **.mx, .ar, .co, .cl, .pe, .es, .uy, .ve, .ec, .bo**… Los administra una organización de cada país (por ejemplo, NIC México o NIC Chile), con sus propias reglas y precios. Algunos se usan de formas curiosas: **.co** (Colombia) es popular como alternativa a .com en todo el mundo.

## LACNIC
En **2002** se creó **LACNIC**, con sede en Montevideo: el registro regional que reparte direcciones IP y números de sistema autónomo en **Latinoamérica y el Caribe**. Antes, la región dependía del registro de Norteamérica.

## El español en internet
El español es una de las lenguas más usadas en internet: según el **Instituto Cervantes**, ocupa el **tercer lugar** por número de usuarios, después del inglés y el chino {dato} (Instituto Cervantes, *El español en el mundo* 2024). Sin embargo, la cantidad de **contenido** en español es menor de lo que correspondería a sus hablantes. Cada artículo de Wikipedia, cada video educativo y cada curso en español —como este— ayuda a cerrar esa brecha.

?> Además del español, en la región se impulsa contenido en lenguas originarias como el náhuatl, el quechua, el guaraní o el maya.`,
      ej: { tit: "Leer un dominio de país", txt: `En \`www.uba.ar\`, **.ar** indica Argentina y **uba** es la Universidad de Buenos Aires. En \`www.gob.mx\`, **.mx** indica México y **gob** el gobierno. En \`www.rtve.es\`, **.es** indica España. Que un sitio use un dominio de país no garantiza que sea oficial: revisa siempre el dominio completo (lección 19.1).` },
      vida: "Busca la encuesta oficial de uso de internet de tu país (por ejemplo, la ENDUTIH en México o la del INE en España). ¿Qué porcentaje de la población se conecta y desde qué aparato?",
      err: ["Pensar que internet llegó a la región por las empresas: en casi todos los países lo trajeron las universidades.", "Creer que un dominio de país (.mx, .es) garantiza que el sitio es del gobierno.", "Pensar que el español es una lengua minoritaria en internet: está entre las más usadas."],
      ejer: [["¿Qué instituciones trajeron el internet a la mayoría de los países de la región?", "Las universidades y centros de investigación."], ["¿Qué hace LACNIC?", "Asigna direcciones IP y números de sistema autónomo en Latinoamérica y el Caribe."], ["¿Qué es un ccTLD? Da tres ejemplos.", "Un dominio de nivel superior de código de país: .mx, .ar, .es (también .co, .cl, .pe…)."]],
      quiz: [
        { t: "om", p: "¿Qué institución conectó a México a internet en 1989?", o: ["El Tecnológico de Monterrey", "Una empresa de telefonía", "El Banco de México", "Una estación de radio"], c: 0, e: "El Tecnológico de Monterrey se conectó en 1989 a través de la Universidad de Texas." },
        { t: "om", p: "¿Dónde tiene su sede LACNIC?", o: ["Montevideo", "Madrid", "Ciudad de México", "Lima"], c: 0, e: "LACNIC se fundó en 2002 con sede en Montevideo, Uruguay." },
        { t: "om", p: "¿Qué es .co?", o: ["El dominio de país de Colombia", "Una abreviatura de «comercial» en todo el mundo", "Un protocolo", "Un navegador"], c: 0, e: "Es el ccTLD de Colombia, aunque muchas empresas lo usan como alternativa a .com." },
        { t: "vf", p: "Según el Instituto Cervantes, el español es la tercera lengua por número de usuarios de internet.", c: true, e: "Después del inglés y el chino." },
        { t: "om", p: "¿Quién es Ida Holz?", o: ["Pionera que encabezó la conexión de Uruguay a internet", "Inventora del correo electrónico", "Fundadora de una red social", "Creadora del HTML"], c: 0, e: "Ingeniera de la Universidad de la República, una de las pioneras de internet en la región." }
      ],
      res: ["El internet llegó a la región por universidades, entre 1987 y 1994.", "Cada país tiene su dominio (.mx, .ar, .es…) administrado localmente.", "LACNIC (2002, Montevideo) reparte direcciones IP en la región.", "El español es la tercera lengua por usuarios de internet.", "Falta contenido en español y en lenguas originarias: crear contenido ayuda."]
    }
  ]
});
