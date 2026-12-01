// M6. El DNS: la agenda del internet
registrarModulo({
  id: "m6", n: 6, nivel: 2, titulo: "El DNS: la agenda del internet", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo un nombre de dominio se convierte en una dirección IP y por qué el DNS es crítico.",
  clave: "dns dominio resolucion raiz tld autoritativo registros cache ttl dnssec doh",
  actividades: ["**Completa la cadena de resolución** de tres dominios inventados (por ejemplo, `tienda.ejemplo.mx`): ¿a qué servidores pregunta el resolutor y qué responde cada uno? Comprueba con la simulación [S9](#/simulacion/S9).", "**Consulta un dominio real (opcional):** en una computadora ejecuta `nslookup wikipedia.org` y anota la IP que responde. Vuelve a hacerlo: ¿la respuesta llegó más rápido? (Pista: caché.)", "Revisa en los ajustes de wifi de tu celular qué servidor DNS usas."],
  sims: ["S9"], herr: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con preguntas de ordenar los pasos de una resolución. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena los servidores a los que pregunta un resolutor para encontrar www.ejemplo.com sin caché.", o: ["Servidor raíz", "Servidor del TLD .com", "Servidor autoritativo de ejemplo.com"], e: "Raíz → TLD → autoritativo.", lec: "6-3" },
    { t: "rel", p: "Relaciona cada registro DNS con lo que indica.", pares: [["A", "Dirección IPv4"], ["AAAA", "Dirección IPv6"], ["MX", "Servidor de correo"], ["CNAME", "Alias de otro nombre"]], e: "Cada tipo de registro guarda una clase distinta de dato.", lec: "6-5" },
    { t: "vf", p: "Si el DNS de una empresa falla, sus servicios pueden volverse inaccesibles aunque sus servidores funcionen.", c: true, e: "Nadie podría averiguar sus direcciones IP.", lec: "6-2" },
    { t: "om", p: "¿Qué indica el TTL de un registro DNS?", o: ["Cuánto tiempo se puede guardar en caché", "Cuántos routers cruza", "La velocidad del servidor", "El precio del dominio"], c: 0, e: "En DNS, el TTL dice cuántos segundos puede guardarse la respuesta.", lec: "6-6" }
  ],
  lecciones: [
    {
      id: "6-1", e: true, t: "El problema de los nombres", d: "Recordar números es difícil; el archivo HOSTS original.", min: 30,
      preg: "¿Cuántos números de teléfono te sabes de memoria? ¿Y cuántos nombres de páginas web?",
      obj: ["Explicar por qué se necesitan nombres además de direcciones IP.", "Describir la solución original del archivo HOSTS y sus límites.", "Identificar los requisitos de un buen sistema de nombres."],
      txt: `Las computadoras se encuentran por **direcciones IP**, como \`198.51.100.7\` o \`2001:db8::7\`. Pero las personas recordamos mucho mejor **nombres**: «wikipedia.org», «unam.mx», «correo.ejemplo.com». Además, las IP de los servidores **cambian** (se mudan a otro centro de datos o a otro proveedor) mientras que el nombre debe seguir siendo el mismo.

Por eso hace falta un sistema que **traduzca nombres a direcciones**, como la agenda de contactos de tu celular: tú tocas «Mamá» y el teléfono marca el número.

## La solución original: un solo archivo
En los primeros años de ARPANET, la traducción estaba en un **único archivo** llamado **HOSTS.TXT**, mantenido a mano en el Instituto de Investigación de Stanford (SRI). Cada línea tenía un nombre y su dirección. Las computadoras descargaban el archivo completo cada cierto tiempo.

Funcionó mientras había unos cientos de máquinas. Con miles, aparecieron los problemas:
1. **Tamaño:** el archivo crecía sin parar y descargarlo saturaba la red.
2. **Actualización:** cada cambio debía enviarse a SRI y esperar la siguiente versión.
3. **Nombres repetidos:** dos organizaciones querían el mismo nombre.
4. **Punto único de falla:** todo dependía de una sola oficina.

## Lo que se necesitaba
Un sistema que fuera:
- **Distribuido:** que cada organización administrara **sus propios nombres**.
- **Jerárquico:** para evitar choques (puede haber un «correo» en cada organización: \`correo.unam.mx\` y \`correo.uba.ar\`).
- **Rápido y resistente:** con copias y memoria (caché) para no preguntar siempre lo mismo.

Esa solución es el **DNS**, diseñado por **Paul Mockapetris** en **1983** (lección 2.4), y que hoy responde **billones** de consultas al día.

## Un recuerdo del pasado
Tu computadora todavía tiene un archivo **hosts** (en Windows, en \`C:\\Windows\\System32\\drivers\\etc\\hosts\`; en Mac y Linux, en \`/etc/hosts\`). Se consulta **antes** que el DNS. Algunos programas maliciosos lo modifican para redirigir sitios de bancos a páginas falsas, así que es un lugar que los antivirus vigilan.`,
      ej: { tit: "¿Por qué no basta con recordar la IP?", txt: `Un periódico tiene su sitio en el servidor \`203.0.113.10\`. Un día se muda a la nube y su nueva IP es \`198.51.100.44\`. Si los lectores guardaran la IP, todos los enlaces y marcadores dejarían de funcionar. Con DNS, el periódico solo actualiza su registro: «periodico.ejemplo → 198.51.100.44», y nadie nota la mudanza.` },
      vida: "Cada vez que escribes una dirección web o tocas un enlace, tu aparato hace primero una consulta DNS. Si el DNS falla, verás errores como «No se encontró la dirección» aunque tengas internet.",
      err: ["Pensar que las páginas «viven» en su nombre: viven en servidores con IP; el nombre es un alias.", "Creer que la IP de un sitio nunca cambia.", "Pensar que el archivo hosts ya no existe: sigue ahí y tiene prioridad."],
      ejer: [["Da dos razones para usar nombres en lugar de IP.", "Son más fáciles de recordar y permiten cambiar la IP del servidor sin cambiar la dirección que usan las personas."], ["¿Qué problemas tenía el archivo HOSTS.TXT?", "Crecía demasiado, se actualizaba lento, había nombres repetidos y dependía de una sola oficina."], ["¿Qué tres características debía tener el nuevo sistema?", "Distribuido, jerárquico y rápido/resistente (con copias y caché)."]],
      quiz: [
        { t: "om", p: "¿Qué traduce el DNS?", o: ["Idiomas", "Nombres de dominio a direcciones IP", "Bits a bytes", "Correos a mensajes"], c: 1, e: "Como la agenda de contactos del internet." },
        { t: "om", p: "¿Cómo se resolvían los nombres antes del DNS?", o: ["Con un único archivo HOSTS.TXT", "Por teléfono", "Con satélites", "No había nombres"], c: 0, e: "Lo mantenía SRI y todos lo descargaban." },
        { t: "vf", p: "Gracias al DNS, un sitio puede cambiar de servidor (y de IP) sin cambiar su nombre.", c: true, e: "Solo se actualiza el registro." },
        { t: "om", p: "¿Quién diseñó el DNS en 1983?", o: ["Paul Mockapetris", "Tim Berners-Lee", "Ray Tomlinson", "Hedy Lamarr"], c: 0, e: "Paul Mockapetris." },
        { t: "om", p: "¿Por qué el DNS es jerárquico?", o: ["Para que sea más caro", "Para que cada organización administre sus nombres y no choquen", "Para que sea más lento", "Por moda"], c: 1, e: "La jerarquía reparte la administración y evita repeticiones." }
      ],
      res: ["Las máquinas usan IP; las personas, nombres.", "Antes del DNS había un solo archivo HOSTS.TXT.", "Ese archivo no escalaba: tamaño, actualización, choques y punto único de falla.", "El DNS (1983) es distribuido, jerárquico y con caché.", "El archivo hosts local todavía existe y tiene prioridad."]
    },
    {
      id: "6-2", e: true, t: "Qué es el DNS", d: "Una base de datos distribuida y jerárquica.", min: 35,
      preg: "Si el DNS es una agenda, ¿quién la escribe? ¿Una sola empresa, o cada quien escribe su propia página?",
      obj: ["Describir el DNS como una base de datos distribuida y jerárquica.", "Leer un nombre de dominio de derecha a izquierda.", "Identificar los tipos de servidores DNS."],
      txt: `El **DNS** (sistema de nombres de dominio) es una **base de datos gigante, distribuida y jerárquica**. Nadie tiene la agenda completa: está **repartida** entre millones de servidores, y cada organización mantiene **su parte**.

## Los nombres son un árbol
Un nombre de dominio se lee **de derecha a izquierda**, del más general al más específico:

\`\`\`
www . biblioteca . unam . mx .
 ↑        ↑         ↑     ↑  ↑
equipo  subdominio dominio TLD raíz
\`\`\`
- **La raíz** (un punto invisible al final) es la cima del árbol.
- **TLD** (dominio de nivel superior): \`.mx\`, \`.com\`, \`.org\`, \`.es\`…
- **Dominio** registrado por una organización: \`unam.mx\`.
- **Subdominios**, que la organización crea a su gusto: \`biblioteca.unam.mx\`, \`www.biblioteca.unam.mx\`.

!!dia dns

## Cada nivel delega en el siguiente
La raíz no sabe la IP de \`www.biblioteca.unam.mx\`, pero sabe **quién se encarga de \`.mx\`**. El servidor de \`.mx\` no la sabe, pero sabe **quién se encarga de \`unam.mx\`**. Y el servidor de la UNAM sí la sabe. A esto se le llama **delegación**: cada nivel dice «pregúntale a este otro».

## Los tipos de servidores DNS
| Servidor | Qué hace | Analogía |
|---|---|---|
| **Resolutor** (recursivo) | Hace todo el trabajo de preguntar por ti y guarda las respuestas | un asistente que busca por ti |
| **Raíz** | Sabe quién administra cada TLD | el índice general |
| **De TLD** | Sabe quién administra cada dominio de su extensión | el directorio de una ciudad |
| **Autoritativo** | Tiene la respuesta final de un dominio | la recepción de la empresa |

Tu celular normalmente pregunta al **resolutor de tu proveedor** (o del router), aunque puedes elegir resolutores públicos de otras empresas u organizaciones.

## Mucho más que páginas web
El DNS no solo da la IP de un sitio. También dice **qué servidor recibe el correo** de un dominio, guarda verificaciones contra el correo falso (lección 14.6) y datos para muchos otros servicios. Por eso, cuando el DNS de una empresa falla, **todo** lo de esa empresa puede volverse inaccesible, como pasó en la caída de Facebook de 2021 (lección 5.8).

> El DNS es una de las piezas más críticas y menos conocidas del internet: casi todo lo que haces empieza con una consulta DNS.`,
      ej: { tit: "Leer tres nombres", txt: `| Nombre | TLD | Dominio registrado | Subdominio |
|---|---|---|---|
| \`www.rtve.es\` | .es | rtve.es | www |
| \`mail.google.com\` | .com | google.com | mail |
| \`portal.sat.gob.mx\` | .mx (y .gob.mx) | sat.gob.mx | portal |

En \`.gob.mx\`, el registro de México reserva \`gob.mx\` para el gobierno: \`sat.gob.mx\` es el dominio que administra esa institución.` },
      vida: "Fíjate en el dominio de los enlaces que recibes: lee de derecha a izquierda hasta el dominio registrado. Esa es la organización que realmente controla la página (lección 21.4).",
      err: ["Leer los dominios de izquierda a derecha y creer que «banco.com.estafa.xyz» es del banco.", "Pensar que una sola empresa tiene toda la agenda del DNS.", "Creer que el DNS solo sirve para páginas web."],
      ejer: [["En `noticias.radio.ejemplo.co`, ¿cuál es el TLD y cuál el dominio registrado?", "TLD: .co; dominio registrado: ejemplo.co."], ["¿Qué significa que el DNS delegue?", "Que cada nivel no tiene la respuesta final pero sabe a qué servidor del siguiente nivel preguntar."], ["¿Qué servidor hace el trabajo de preguntar por ti?", "El resolutor recursivo (normalmente del proveedor o del router)."]],
      quiz: [
        { t: "om", p: "¿Cómo se lee un nombre de dominio, de lo general a lo específico?", o: ["De izquierda a derecha", "De derecha a izquierda", "Al azar", "Solo la primera palabra"], c: 1, e: "Raíz → TLD → dominio → subdominios." },
        { t: "om", p: "En «www.unam.mx», ¿cuál es el TLD?", o: ["www", "unam", "mx", "unam.mx"], c: 2, e: ".mx es el dominio de nivel superior de México." },
        { t: "om", p: "¿Qué servidor tiene la respuesta final sobre un dominio?", o: ["El raíz", "El de TLD", "El autoritativo", "El router"], c: 2, e: "El autoritativo es la fuente oficial de ese dominio." },
        { t: "vf", p: "Toda la información del DNS está guardada en un solo servidor central.", c: false, e: "Está distribuida entre millones de servidores." },
        { t: "om", p: "¿Para qué más sirve el DNS además de dar la IP de un sitio?", o: ["Para indicar qué servidor recibe el correo de un dominio", "Para cargar la batería", "Para comprimir fotos", "Para nada más"], c: 0, e: "Los registros MX indican los servidores de correo, entre otros usos." }
      ],
      res: ["El DNS es una base de datos distribuida y jerárquica.", "Los nombres se leen de derecha a izquierda: raíz, TLD, dominio, subdominios.", "Cada nivel delega en el siguiente.", "Hay resolutores, servidores raíz, de TLD y autoritativos.", "Si el DNS falla, todo un servicio puede volverse inaccesible."]
    },
    {
      id: "6-3", e: true, t: "Cómo se resuelve un nombre paso a paso", d: "Resolutor, raíz, TLD y autoritativo; consultas recursivas e iterativas.", min: 40,
      preg: "Escribes www.ejemplo.com por primera vez en el día. ¿A cuántos servidores se pregunta antes de que la página empiece a cargar?",
      obj: ["Describir los pasos de una resolución DNS completa.", "Distinguir consultas recursivas e iterativas.", "Estimar el tiempo de una resolución con y sin caché."],
      txt: `Sigamos una consulta completa para \`www.ejemplo.com\`, suponiendo que **nadie** la tiene guardada.

## Los pasos
1. **Tu aparato** revisa su propia memoria (caché) y el archivo hosts. No está. Pregunta a su **resolutor** (el del proveedor o el router): «¿cuál es la IP de www.ejemplo.com?». Esta es una consulta **recursiva**: «dame la respuesta final, haz lo que tengas que hacer».
2. **El resolutor** tampoco la tiene. Pregunta a un **servidor raíz**: «¿www.ejemplo.com?».
3. **La raíz** responde: «no lo sé, pero los servidores de **.com** son estos» (una lista de nombres e IP).
4. **El resolutor** pregunta a un servidor de **.com**.
5. **El servidor de .com** responde: «no lo sé, pero los servidores **autoritativos** de **ejemplo.com** son ns1.ejemplo.com y ns2.ejemplo.com, con estas IP».
6. **El resolutor** pregunta al **autoritativo** de ejemplo.com.
7. **El autoritativo** responde: «www.ejemplo.com = **198.51.100.7**, y puedes guardarlo **3 600 segundos**».
8. **El resolutor** guarda la respuesta en su caché y te la entrega. Tu aparato también la guarda.

Las preguntas del resolutor a la raíz, al TLD y al autoritativo son **iterativas**: cada uno responde «no lo sé, pregúntale a este otro».

## ¿Cuánto tarda?
- Sin caché: unas 3 o 4 consultas de ida y vuelta, típicamente entre **20 y 200 ms** en total.
- Con caché: el resolutor responde al momento, en **1 a 20 ms**, o tu aparato ni siquiera pregunta.

En la práctica, los nombres populares casi siempre están en la caché del resolutor, y los datos de la raíz y de los TLD se guardan durante días. Por eso la mayoría de las consultas son rapidísimas.

## Por qué UDP
Las consultas DNS son pequeñas (una pregunta y una respuesta cortas), así que normalmente usan **UDP** en el **puerto 53**: si no llega respuesta, simplemente se pregunta de nuevo (lección 5.4). Para respuestas grandes se usa TCP.

## Prefijos, nombres con varios niveles
Si el nombre fuera \`portal.sat.gob.mx\`, habría un paso más por cada delegación: raíz → \`.mx\` → \`gob.mx\` → \`sat.gob.mx\`.

> Pruébalo en la simulación: ¿cuántos pasos se ahorran con la caché?`,
      dentro: `Los resolutores modernos usan varias técnicas para ser más rápidos y privados: **minimización de consultas** (a la raíz solo le preguntan por «.com», no por el nombre completo), **prebúsqueda** (renuevan las respuestas populares antes de que venzan) y **respuestas vencidas** (si el autoritativo no responde, pueden dar la última respuesta conocida por un rato). Algunos resolutores públicos usan direcciones **anycast**: la misma IP está en cientos de lugares y respondes al más cercano.`,
      ej: { tit: "La cadena para correo.colegio.edu.ar", txt: `1. Tu aparato → resolutor: «¿correo.colegio.edu.ar?»
2. Resolutor → raíz: «los de **.ar** son estos»
3. Resolutor → servidor de .ar: «los de **edu.ar** son estos»
4. Resolutor → servidor de edu.ar: «los de **colegio.edu.ar** son estos»
5. Resolutor → autoritativo de colegio.edu.ar: «**192.0.2.45**, guárdalo 1 hora»
6. Resolutor → tu aparato: «192.0.2.45»` },
      sim: "S9",
      vida: "La primera vez que entras a un sitio poco conocido puede tardar un poquito más en empezar a cargar: parte de ese tiempo es la resolución DNS completa.",
      err: ["Pensar que tu aparato pregunta directamente a la raíz: lo hace el resolutor.", "Creer que cada vez que abres una página se hace la cadena completa: casi siempre hay caché.", "Pensar que el servidor raíz conoce las IP de todos los sitios: solo sabe quién administra cada TLD."],
      ejer: [["¿Qué diferencia hay entre una consulta recursiva y una iterativa?", "En la recursiva pides la respuesta final (tu aparato al resolutor); en la iterativa cada servidor responde «pregúntale a este otro» (resolutor a raíz, TLD y autoritativo)."], ["¿Qué responde un servidor raíz cuando le preguntan por www.ejemplo.com?", "La lista de servidores del TLD .com."], ["¿Qué protocolo y puerto usan normalmente las consultas DNS?", "UDP, puerto 53."]],
      quiz: [
        { t: "ord", p: "Ordena a quién pregunta el resolutor (sin caché).", o: ["Servidor raíz", "Servidor del TLD", "Servidor autoritativo"], e: "Raíz → TLD → autoritativo." },
        { t: "om", p: "¿Quién da la respuesta final con la IP?", o: ["La raíz", "El servidor del TLD", "El servidor autoritativo del dominio", "Tu router siempre"], c: 2, e: "El autoritativo conoce los registros de su dominio." },
        { t: "om", p: "¿Qué tipo de consulta hace tu aparato al resolutor?", o: ["Recursiva", "Iterativa", "Ninguna", "Por correo"], c: 0, e: "Le pide la respuesta final." },
        { t: "vf", p: "Gracias a la caché, la mayoría de las consultas DNS se responden en pocos milisegundos.", c: true, e: "Los nombres populares ya están guardados." },
        { t: "om", p: "¿Qué puerto usa el DNS?", o: ["53", "80", "443", "25"], c: 0, e: "El puerto 53, normalmente con UDP." }
      ],
      res: ["Tu aparato pregunta al resolutor (consulta recursiva).", "El resolutor pregunta a raíz, TLD y autoritativo (iterativas).", "El autoritativo da la IP y el tiempo de caché.", "Sin caché, 20–200 ms; con caché, casi instantáneo.", "DNS usa normalmente UDP en el puerto 53."]
    },
    {
      id: "6-4", t: "Servidores raíz, TLD y autoritativos", d: "Las 13 identidades raíz y sus copias; .com, .mx, .org.", min: 35,
      preg: "Si todo el DNS empieza en la raíz, ¿qué pasaría si alguien apagara los servidores raíz?",
      obj: ["Describir la organización de los servidores raíz.", "Clasificar los dominios de nivel superior.", "Explicar quién opera los servidores autoritativos."],
      txt: `## Los servidores raíz
Hay **13 identidades** de servidores raíz, nombradas con letras de la **A** a la **M** (\`a.root-servers.net\` … \`m.root-servers.net\`). ¿Solo 13 para todo el mundo? No: cada identidad tiene **muchas copias** repartidas por el planeta usando una técnica llamada **anycast** (la misma IP en muchos lugares; te responde la copia más cercana). En total hay **más de 1 900 instancias** {dato} (root-servers.org, 2025), incluidas varias en Latinoamérica y España.

Las operan **12 organizaciones distintas** (universidades, agencias, empresas y organizaciones sin fines de lucro), y la **lista de la raíz** (qué servidores administran cada TLD) la coordina **IANA**.

¿Y si se apagaran? Sería grave, pero no inmediato: los resolutores guardan los datos de la raíz y de los TLD durante días. Además, por su redundancia, los ataques contra la raíz han tenido poco efecto.

## Los dominios de nivel superior (TLD)
| Tipo | Ejemplos | Quién los usa |
|---|---|---|
| **Genéricos (gTLD)** | .com, .org, .net, .info | cualquiera |
| **Nuevos genéricos** (desde 2013) | .app, .tienda, .shop, .blog, .lat | cualquiera, según reglas |
| **De país (ccTLD)** | .mx, .ar, .es, .co, .cl, .pe | según las reglas de cada país |
| **Patrocinados / restringidos** | .gov, .edu, .mil | instituciones específicas (EE. UU.) |
| **De infraestructura** | .arpa | usos técnicos (como la resolución inversa) |

Hay **más de 1 400 TLD** {dato} (IANA, 2025). Cada TLD tiene un **registro** que lo administra y opera sus servidores: por ejemplo, Verisign para .com, NIC México para .mx o Red.es para .es.

## Los servidores autoritativos
Cuando registras un dominio, debes indicar qué **servidores autoritativos** lo atenderán (registros **NS**). Pueden ser:
- Los del **registrador** donde compraste el dominio (lo más común).
- Los de tu **proveedor de hosting** o de **nube**.
- Los tuyos propios, si administras servidores.

Las organizaciones serias tienen **al menos dos** autoritativos, en redes distintas, por si uno falla.

## Dominios internacionalizados
Hoy hay dominios con letras de otros alfabetos y con acentos o ñ, como \`ñandú.ejemplo\`. Por dentro se convierten a una forma solo con letras básicas llamada **punycode** (empieza con \`xn--\`). Los estafadores a veces los usan para imitar dominios con letras parecidas (lección 21.4).`,
      ej: { tit: "Un paseo por la jerarquía", txt: `Para \`www.ejemplo.lat\`:
- La **raíz** delega \`.lat\` a sus servidores.
- El registro de **.lat** (un TLD genérico para Latinoamérica) delega \`ejemplo.lat\` a los servidores que indicó quien lo registró.
- El **autoritativo** de ejemplo.lat responde la IP de \`www\`.` },
      sim: "S9",
      vida: "Antes de registrar un dominio para un proyecto, compara: un .com, un dominio de tu país o uno nuevo (.tienda, .lat). Cada uno tiene reglas y precios distintos (lección 19.2).",
      err: ["Pensar que solo hay 13 servidores raíz físicos: son 13 identidades con cientos de copias.", "Creer que .com significa que el sitio es de Estados Unidos.", "Pensar que un TLD «serio» garantiza que el sitio sea legítimo."],
      ejer: [["¿Cuántas identidades de servidores raíz hay y cómo se llaman?", "13, nombradas de la A a la M."], ["Clasifica: .es, .org, .tienda.", "ccTLD (España); gTLD genérico; nuevo gTLD."], ["¿Por qué conviene tener al menos dos servidores autoritativos?", "Para que el dominio siga respondiendo si uno falla."]],
      quiz: [
        { t: "om", p: "¿Cuántas identidades de servidores raíz existen?", o: ["1", "13", "130", "1 300"], c: 1, e: "De la A a la M, con muchas copias cada una." },
        { t: "om", p: "¿Qué técnica permite que una misma IP de servidor raíz esté en muchos lugares?", o: ["NAT", "Anycast", "DHCP", "FTP"], c: 1, e: "Con anycast responde la copia más cercana." },
        { t: "om", p: "¿Qué tipo de TLD es .mx?", o: ["Genérico", "De código de país", "De infraestructura", "Patrocinado"], c: 1, e: "Es el ccTLD de México." },
        { t: "vf", p: "Un dominio .com significa que el sitio es de una empresa de Estados Unidos.", c: false, e: ".com es genérico: lo usa cualquiera en el mundo." },
        { t: "om", p: "¿Con qué empiezan los dominios internacionalizados convertidos a punycode?", o: ["www-", "xn--", "http", "123"], c: 1, e: "La forma interna empieza con xn--." }
      ],
      res: ["Hay 13 identidades raíz (A–M) con más de 1 900 copias por anycast.", "Las operan 12 organizaciones y las coordina IANA.", "TLD genéricos, de país, nuevos y restringidos; más de 1 400.", "Cada dominio indica sus servidores autoritativos (NS).", "Los dominios con acentos usan punycode (xn--)."]
    },
    {
      id: "6-5", t: "Tipos de registros", d: "A, AAAA, CNAME, MX, TXT y NS.", min: 35,
      preg: "Un mismo dominio puede tener página web, correo y verificaciones. ¿Cómo guarda el DNS tantos datos distintos?",
      obj: ["Identificar los registros DNS más comunes.", "Interpretar una zona DNS sencilla.", "Relacionar cada registro con su uso."],
      txt: `La información de un dominio se guarda en su **zona DNS**, como filas de una tabla. Cada fila es un **registro** con un **tipo**, que dice qué clase de dato contiene.

## Los registros más usados
| Tipo | Qué guarda | Ejemplo |
|---|---|---|
| **A** | una dirección **IPv4** | \`www → 198.51.100.7\` |
| **AAAA** | una dirección **IPv6** | \`www → 2001:db8::7\` |
| **CNAME** | un **alias**: «este nombre es igual a ese otro» | \`tienda → tiendas.proveedor.com\` |
| **MX** | qué servidor **recibe el correo**, con prioridad | \`ejemplo.com → 10 correo.ejemplo.com\` |
| **NS** | qué servidores son **autoritativos** | \`ejemplo.com → ns1.registrador.net\` |
| **TXT** | **texto** libre: verificaciones y políticas | \`"v=spf1 include:… -all"\` |
| **PTR** | lo contrario de A: de IP a nombre (resolución inversa) | \`7.100.51.198.in-addr.arpa → www.ejemplo.com\` |

## Una zona de ejemplo
\`\`\`
ejemplo.com.        3600  NS     ns1.registrador.net.
ejemplo.com.        3600  A      198.51.100.7
www.ejemplo.com.    3600  CNAME  ejemplo.com.
ejemplo.com.        3600  MX     10 correo.ejemplo.com.
correo.ejemplo.com. 3600  A      198.51.100.25
ejemplo.com.        3600  TXT    "v=spf1 ip4:198.51.100.25 -all"
\`\`\`
El número **3600** es el **TTL**: cuántos segundos se puede guardar esa respuesta en caché (siguiente lección).

## Para qué sirve cada uno en la vida real
- **A y AAAA:** que tu sitio cargue. Si tu hosting cambia de IP, actualizas el A.
- **CNAME:** apuntar un subdominio a un servicio externo (una tienda en línea, un blog, una CDN) sin saber su IP.
- **MX:** que te lleguen correos. Si los cambias mal, dejas de recibir correo.
- **TXT:** demostrar que el dominio es tuyo (los servicios te piden poner un texto) y publicar las reglas antifalsificación de correo (**SPF**, **DKIM**, **DMARC**, lección 14.6).
- **NS:** decir quién administra todo lo anterior.

?> Cuando configures un dominio con un hosting (lección 19.4), estarás editando exactamente estos registros.`,
      ej: { tit: "Un correo que no llega", txt: `Una pequeña empresa cambió su página a un nuevo hosting y, al copiar la zona, **olvidó el registro MX**. Resultado: la página funcionaba, pero los correos que les enviaban rebotaban con «no se encontró servidor de correo para el dominio». Al agregar de nuevo \`MX 10 correo.ejemplo.com\`, el correo volvió… después de que venció la caché (lección 6.6).` },
      sim: "S9",
      vida: "Si alguna vez administras un dominio, guarda una copia de su zona DNS antes de hacer cambios: es fácil olvidar un registro importante como el MX o un TXT.",
      err: ["Pensar que un dominio solo tiene «su IP»: tiene muchos registros con funciones distintas.", "Borrar el MX al mudar una página y quedarse sin correo.", "Confundir CNAME con redirección web: CNAME es un alias en el DNS, no cambia la dirección que ves."],
      ejer: [["¿Qué registro indica la dirección IPv6 de un nombre?", "AAAA."], ["Quieres que tienda.tudominio.com apunte a un servicio externo. ¿Qué registro usas?", "Un CNAME hacia el nombre que te indique el servicio."], ["¿Para qué sirve un registro TXT?", "Para guardar texto: verificaciones de propiedad y políticas antifalsificación de correo (SPF, DKIM, DMARC)."]],
      quiz: [
        { t: "rel", p: "Relaciona cada tipo de registro con lo que guarda.", pares: [["A", "Dirección IPv4"], ["MX", "Servidor de correo"], ["NS", "Servidores autoritativos"], ["TXT", "Texto y verificaciones"]], e: "Cada tipo guarda un dato distinto." },
        { t: "om", p: "¿Qué registro es un alias de otro nombre?", o: ["CNAME", "MX", "AAAA", "PTR"], c: 0, e: "CNAME = nombre canónico (alias)." },
        { t: "om", p: "Si borras el registro MX de tu dominio, ¿qué deja de funcionar?", o: ["La página web", "Recibir correos", "El wifi", "Nada"], c: 1, e: "Los demás servidores no sabrían a dónde entregar tu correo." },
        { t: "vf", p: "El número que aparece en cada registro (por ejemplo, 3600) es el TTL en segundos.", c: true, e: "Indica cuánto se puede guardar en caché." },
        { t: "om", p: "¿Qué registro hace la resolución inversa (de IP a nombre)?", o: ["A", "PTR", "CNAME", "NS"], c: 1, e: "PTR, en la zona especial in-addr.arpa." }
      ],
      res: ["La zona DNS es la tabla de registros de un dominio.", "A (IPv4), AAAA (IPv6), CNAME (alias), MX (correo), NS (autoritativos), TXT (texto), PTR (inversa).", "Cada registro tiene un TTL.", "TXT sirve para verificaciones y para SPF, DKIM y DMARC.", "Al mudar un sitio, no olvides el MX."]
    },
    {
      id: "6-6", t: "Caché, TTL y propagación", d: "Por qué un cambio de DNS tarda en verse.", min: 30,
      preg: "Cambiaste tu página a un servidor nuevo, pero tu amiga sigue viendo la versión vieja y tú la nueva. ¿Por qué?",
      obj: ["Explicar cómo funciona la caché DNS en varios niveles.", "Interpretar el TTL de un registro.", "Planear un cambio de DNS para que se note rápido."],
      txt: `Si cada consulta DNS recorriera toda la cadena (raíz → TLD → autoritativo), la red se saturaría y todo sería más lento. Por eso las respuestas se **guardan** temporalmente en **cachés**.

## Dónde se guarda
1. En el **navegador** (algunos minutos).
2. En el **sistema operativo** de tu aparato.
3. En el **router** de tu casa (a veces).
4. En el **resolutor** de tu proveedor o el resolutor público que uses (el más importante: lo comparten miles o millones de usuarios).

## El TTL manda
Cada registro trae su **TTL** (tiempo de vida) en segundos, que pone el dueño del dominio:
- TTL **300** → se puede guardar 5 minutos.
- TTL **3 600** → 1 hora.
- TTL **86 400** → 1 día.

Mientras el TTL no venza, los resolutores **responden con lo que tienen guardado**, aunque el dueño ya haya cambiado el registro.

## La «propagación»
Se suele decir que un cambio de DNS «tarda en propagarse», como si viajara por el mundo. En realidad **no se propaga**: el cambio está en el autoritativo al instante, pero **cada caché tiene una copia vieja** que vence en momentos distintos. Por eso tú (cuyo resolutor ya renovó) ves lo nuevo y tu amiga (cuyo resolutor aún tiene la copia vieja) ve lo viejo. Tarda, como máximo, lo que dure el TTL anterior.

## Cómo planear un cambio
1. **Días antes**, baja el TTL del registro (por ejemplo, de 86 400 a 300).
2. Espera a que venza el TTL viejo (un día).
3. Haz el cambio de IP: ahora las cachés lo renovarán en máximo 5 minutos.
4. Cuando todo funcione, vuelve a subir el TTL.

## Ventajas y riesgos de la caché
- ✓ Rapidez y menos carga para los autoritativos; el sitio responde aunque el autoritativo tenga una falla breve.
- ✗ Los cambios tardan en verse.
- ✗ Si alguien logra **envenenar** una caché con una respuesta falsa, todos los que usen ese resolutor irán al sitio equivocado hasta que venza (lección 6.7).

?> ¿Necesitas ver un cambio ya en tu aparato? Cierra y abre el navegador o reinicia la conexión; en una computadora también puedes vaciar la caché DNS del sistema.`,
      ej: { tit: "Calcular la espera", txt: `Un registro tenía TTL de 14 400 s. A las 10:00 cambias la IP.
- 14 400 s = **4 horas**.
- En el peor caso, un resolutor que lo guardó a las 9:59 lo seguirá dando hasta las **13:59**.
- Si unos días antes hubieras bajado el TTL a 300 s, la espera máxima habría sido de **5 minutos**.` },
      sim: "S9",
      vida: "Si una página «no carga para ti pero sí para otros» justo después de una mudanza o un cambio del sitio, suele ser caché DNS: espera un rato o reinicia el navegador.",
      err: ["Creer que los cambios de DNS viajan lentamente por el mundo: es la caché que vence.", "Cambiar una IP importante con un TTL de un día sin bajarlo antes.", "Pensar que un TTL muy bajo no tiene costo: genera más consultas y depende más del autoritativo."],
      ejer: [["Un registro tiene TTL 600. ¿Cuánto tiempo puede guardarse en caché?", "600 segundos = 10 minutos."], ["¿Por qué dos personas ven versiones distintas de un sitio tras un cambio de DNS?", "Porque sus resolutores tienen copias guardadas que vencen en momentos distintos."], ["Describe cómo preparar un cambio de IP.", "Bajar el TTL con anticipación, esperar a que venza el TTL viejo, hacer el cambio y luego subir el TTL de nuevo."]],
      quiz: [
        { t: "om", p: "¿Qué indica el TTL de un registro DNS?", o: ["Cuántos segundos puede guardarse en caché", "El número de saltos", "El precio", "El tamaño de la página"], c: 0, e: "Es el tiempo de vida de la respuesta en caché." },
        { t: "num", p: "Un registro tiene TTL de 7 200 segundos. ¿Cuántas horas son?", r: 2, tol: 0, e: "7 200 ÷ 3 600 = 2 horas." },
        { t: "vf", p: "La «propagación» DNS es un cambio que viaja de servidor en servidor por el mundo.", c: false, e: "El cambio está al instante en el autoritativo; lo que tarda es que venzan las cachés." },
        { t: "om", p: "¿Qué conviene hacer días antes de cambiar la IP de un sitio importante?", o: ["Subir el TTL", "Bajar el TTL", "Borrar el dominio", "Apagar el sitio"], c: 1, e: "Así las cachés se renovarán rápido después del cambio." },
        { t: "om", p: "¿Qué caché DNS comparten más usuarios?", o: ["La del navegador", "La del resolutor del proveedor", "La de tu celular", "La del archivo hosts"], c: 1, e: "El resolutor da servicio a miles o millones de usuarios." }
      ],
      res: ["Las respuestas DNS se guardan en cachés (navegador, sistema, router, resolutor).", "El TTL dice cuántos segundos dura cada copia.", "La «propagación» es esperar a que venzan las cachés.", "Para cambios importantes, baja el TTL con anticipación.", "La caché acelera, pero un envenenamiento afecta a muchos."]
    },
    {
      id: "6-7", t: "Ataques y privacidad del DNS", d: "Suplantación, secuestro, DNSSEC y DNS cifrado (DoH y DoT).", min: 35,
      preg: "Si alguien lograra cambiar la «agenda» para que el nombre de tu banco apunte a otra IP, ¿te darías cuenta?",
      obj: ["Describir ataques comunes contra el DNS.", "Explicar qué protege DNSSEC.", "Explicar qué protegen DNS sobre HTTPS y DNS sobre TLS."],
      txt: `Como casi todo empieza con una consulta DNS, **engañar al DNS** es una forma muy eficaz de llevar a alguien a un sitio falso. Por eso es un objetivo de ataque.

## Ataques comunes
1. **Envenenamiento de caché:** el atacante logra que un resolutor guarde una respuesta **falsa** («mibanco.com = IP del atacante»). Todos los que usan ese resolutor van al sitio falso hasta que vence el TTL.
2. **Secuestro del router:** malware o una contraseña de fábrica permiten cambiar el **DNS configurado en el router** de una casa. Todos los aparatos de la casa usan un resolutor malicioso. (Por eso importa cambiar la contraseña de administración del router, lección 8.9.)
3. **Malware en el equipo** que modifica el archivo **hosts** o la configuración DNS.
4. **Secuestro del dominio:** el atacante entra a la cuenta del **registrador** (con una contraseña robada) y cambia los registros NS o A del dominio real. Por eso las empresas protegen esas cuentas con verificación en dos pasos.
5. **Ataques de denegación de servicio** contra servidores DNS: si el DNS de un proveedor de servicios cae, muchos sitios se vuelven inaccesibles. En 2016, un ataque con miles de cámaras y aparatos IoT infectados (botnet **Mirai**) contra un proveedor de DNS dejó sin acceso a varios sitios muy populares durante horas (lección 24.6).

## Defensa 1: DNSSEC (autenticidad)
**DNSSEC** agrega **firmas digitales** a las respuestas DNS. El resolutor puede comprobar que la respuesta viene realmente del dueño del dominio y no fue alterada. Protege contra el envenenamiento, pero **no cifra** nada: cualquiera puede seguir viendo qué consultas haces. Su adopción avanza lentamente.

## Defensa 2: DNS cifrado (privacidad)
Las consultas DNS tradicionales viajan **sin cifrar**: tu proveedor, el dueño del wifi o alguien en el camino pueden ver **qué dominios consultas** (aunque luego uses HTTPS). Para evitarlo existen:
- **DoT** (DNS sobre TLS), en el puerto 853.
- **DoH** (DNS sobre HTTPS): las consultas viajan dentro de HTTPS, en el puerto 443, mezcladas con el resto del tráfico web.

Muchos navegadores y sistemas operativos ya permiten activarlos. Ojo: el resolutor que elijas **sí** ve tus consultas, así que elige uno en el que confíes.

| | Protege contra respuestas falsas | Oculta tus consultas en el camino |
|---|---|---|
| DNS tradicional | ✗ | ✗ |
| DNSSEC | ✓ | ✗ |
| DoH / DoT | ✓ en el tramo hasta el resolutor | ✓ |

## Bloqueos por DNS
Algunos países, escuelas o filtros parentales **bloquean** sitios haciendo que el DNS no responda o dé otra IP. Es un método sencillo, aunque fácil de evitar cambiando de resolutor.`,
      ej: { tit: "Por qué HTTPS te salva aunque el DNS mienta", txt: `Un atacante envenena el DNS: \`mibanco.com\` ahora apunta a su servidor. Tu navegador se conecta ahí y pide HTTPS. El servidor falso **no tiene** un certificado válido para \`mibanco.com\` (una autoridad de certificación no se lo daría), así que el navegador muestra una **advertencia de seguridad**. Si no la ignoras, estás a salvo. Por eso las advertencias de certificado son tan importantes (lección 5.6).` },
      vida: "Revisa en tu navegador si tiene activada la opción «DNS seguro» (DoH). Y si administras el router de casa, verifica qué DNS tiene configurado: debería ser el de tu proveedor u otro que tú hayas elegido.",
      err: ["Creer que HTTPS oculta qué sitios visitas: sin DNS cifrado, las consultas se ven.", "Pensar que DNSSEC cifra las consultas: solo las firma.", "Ignorar una advertencia de certificado «porque el sitio es el de siempre»: puede ser un DNS manipulado."],
      ejer: [["¿Qué es el envenenamiento de caché DNS?", "Lograr que un resolutor guarde una respuesta falsa para enviar a los usuarios a un sitio del atacante."], ["¿Qué diferencia hay entre DNSSEC y DoH?", "DNSSEC firma las respuestas para comprobar que son auténticas; DoH cifra las consultas para que no se vean en el camino."], ["¿Por qué un DNS falso no basta para robar tu contraseña en un sitio con HTTPS?", "Porque el servidor falso no tiene un certificado válido para ese dominio y el navegador muestra una advertencia."]],
      quiz: [
        { t: "om", p: "¿Qué protege DNSSEC?", o: ["La privacidad de tus consultas", "La autenticidad de las respuestas DNS", "Tu contraseña del wifi", "La velocidad"], c: 1, e: "Firma las respuestas; no las cifra." },
        { t: "om", p: "¿Qué protege DoH (DNS sobre HTTPS)?", o: ["Que no se vean tus consultas DNS en el camino", "Que el sitio sea honesto", "Que no haya virus", "Que el router no se caliente"], c: 0, e: "Cifra las consultas dentro de HTTPS." },
        { t: "vf", p: "Cambiar la contraseña de fábrica del router ayuda a evitar que alguien cambie su configuración DNS.", c: true, e: "El secuestro del router es un ataque común." },
        { t: "om", p: "Tras un posible envenenamiento DNS, al entrar a tu banco el navegador muestra una advertencia de certificado. ¿Qué haces?", o: ["La ignoro porque es el sitio de siempre", "No continúo y no escribo datos", "Desactivo el antivirus", "Pruebo con otra contraseña"], c: 1, e: "La advertencia es justo lo que te protege.", crit: true },
        { t: "om", p: "¿Qué botnet atacó en 2016 a un proveedor de DNS usando cámaras y aparatos IoT infectados?", o: ["Mirai", "ILOVEYOU", "WannaCry", "Morris"], c: 0, e: "Mirai usó aparatos con contraseñas de fábrica." }
      ],
      res: ["Engañar al DNS lleva a sitios falsos: envenenamiento, router o dominio secuestrado, malware.", "Los ataques a proveedores de DNS pueden tumbar muchos sitios.", "DNSSEC firma las respuestas (autenticidad).", "DoH y DoT cifran las consultas (privacidad).", "HTTPS y sus advertencias te protegen aunque el DNS mienta."]
    }
  ]
});
