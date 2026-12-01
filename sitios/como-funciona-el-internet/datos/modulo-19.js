// M19. Dominio, hosting y publicar tu página
registrarModulo({
  id: "m19", n: 19, nivel: 6, titulo: "Dominio, hosting y publicar tu página", quizMin: 25, quizN: 15,
  objetivo: "Explicar qué son el dominio y el hosting, cómo se conectan y publicar una página gratis.",
  clave: "dominio hosting registrador whois renovacion servidor compartido vps dedicado estatico registros a cname ns certificado lets encrypt publicar github pages netlify wordpress cms seo buscadores analitica",
  actividades: ["**Publica tu página** del taller del módulo 18 en un servicio gratuito siguiendo la guía de la lección [19.6](#/leccion/19-6) (opcional; necesitas una cuenta propia y permiso de un adulto si eres menor de edad).", "Busca en un servicio WHOIS público un dominio conocido y anota su fecha de creación y de vencimiento (sin buscar datos de personas).", "Resuelve las cuatro misiones de la simulación S23: haz que un sitio roto vuelva a cargar."],
  sims: ["S23"], herr: ["H10"], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min) y examen del Nivel 6 (20 preguntas, 30 min). Se aprueban con el 70 %.",
  extra: [
    { t: "om", p: "Tienes el dominio pero el sitio dice «no se encontró el servidor». ¿Qué revisas primero?", o: ["Los registros DNS del dominio (A o CNAME)", "El color del CSS", "La velocidad del wifi", "El tamaño de las imágenes"], c: 0, e: "Si el nombre no lleva a una IP, el navegador no sabe a qué servidor ir.", lec: "19-4" },
    { t: "vf", p: "Comprar un dominio no incluye automáticamente un lugar donde guardar los archivos de tu sitio.", c: true, e: "Dominio (la dirección) y hosting (la casa) son servicios distintos.", lec: "19-1" },
    { t: "rel", p: "Relaciona cada registro DNS con su uso.", pares: [["A", "Nombre → dirección IPv4"], ["CNAME", "Nombre → otro nombre"], ["NS", "Qué servidores responden por el dominio"], ["MX", "A dónde llega el correo"]], e: "Lección 6.5 en la práctica.", lec: "19-4" },
    { t: "ord", p: "Ordena los pasos para publicar un sitio con dominio propio.", o: ["Registrar el dominio", "Contratar o elegir el hosting", "Subir los archivos", "Configurar los registros DNS", "Activar el certificado TLS"], e: "Primero la dirección y la casa; luego los muebles, el camino y el candado.", lec: "19-6" },
    { t: "om", p: "¿Qué tipo de hosting es ideal para una página hecha solo con HTML, CSS y JavaScript?", o: ["Hosting estático", "Servidor dedicado", "Centro de datos propio", "Ninguno: no se puede publicar"], c: 0, e: "Solo sirve archivos: rápido, barato y muchas veces gratis.", lec: "19-3" }
  ],
  lecciones: [
    {
      id: "19-1", e: true, t: "Qué es un dominio", d: "Nombre, extensión y subdominio; dominio no es hosting.", min: 30,
      preg: "Si quieres que tu página tenga una dirección como «mipanaderia.com», ¿qué tienes que conseguir y qué es exactamente?",
      obj: ["Explicar qué es un nombre de dominio y sus partes.", "Distinguir dominio de nivel superior, dominio y subdominio.", "Diferenciar el dominio (la dirección) del hosting (la casa)."],
      txt: `Un **nombre de dominio** es la **dirección fácil de recordar** de un sitio en internet: \`wikipedia.org\`, \`unam.mx\`, \`rae.es\`. Detrás, el DNS lo traduce a una dirección IP (módulo 6).

## Las partes, de derecha a izquierda
\`\`\`
   blog . mipanaderia . com . mx
   └┬─┘   └────┬────┘   └──┬───┘
subdominio   nombre     extensión (TLD)
\`\`\`
- **Extensión o dominio de nivel superior (TLD):** lo último. Puede ser **genérico** (\`.com\`, \`.org\`, \`.net\`, \`.edu\`, y cientos nuevos como \`.app\` o \`.tienda\`) o **de país** (\`.mx\`, \`.ar\`, \`.co\`, \`.es\`, \`.cl\`, \`.pe\`). Algunos países ofrecen segundos niveles: \`.com.mx\`, \`.gob.mx\`, \`.edu.ar\`.
- **Nombre:** lo que eliges tú (\`mipanaderia\`). Debe estar **libre**: dos personas no pueden tener el mismo nombre con la misma extensión.
- **Subdominio:** lo que el dueño agrega a la izquierda sin pagar más: \`blog.mipanaderia.com.mx\`, \`tienda.mipanaderia.com.mx\`. El famoso \`www\` es solo un subdominio.

## Reglas del nombre
- Letras, números y guiones; sin espacios. Hasta 63 caracteres por parte.
- No distingue mayúsculas: \`MiPanaderia.com\` = \`mipanaderia.com\`.
- Existen **dominios con acentos y ñ** (dominios internacionalizados, como \`españa.es\`); por dentro se guardan en una forma especial que empieza con \`xn--\`. Funcionan, pero conviene tener también la versión sin acentos.

## Dominio ≠ hosting
Es la confusión más común:

| | Dominio | Hosting |
|---|---|---|
| Qué es | la **dirección** | la **casa** donde viven los archivos |
| Dónde se consigue | un **registrador** | un **proveedor de hosting** |
| Qué contiene | un nombre y su configuración DNS | los archivos (HTML, CSS, imágenes, bases de datos) |

Puedes tener un dominio sin sitio (estacionado) o un sitio sin dominio propio (por ejemplo, \`usuario.github.io\`). Para que \`mipanaderia.com\` muestre tu página, hay que **conectar** los dos (lección 19.4). Muchas empresas venden ambos juntos, pero siguen siendo dos servicios.

## ¿Quién organiza todo esto?
La **ICANN** coordina el sistema de nombres a nivel mundial (lección 1.6). Cada extensión tiene un **registro** que la administra (por ejemplo, el de \`.mx\` lo opera una organización mexicana), y los **registradores** te venden los nombres.`,
      ej: { tit: "Desarmar direcciones", txt: `| Dirección | Extensión | Nombre | Subdominio |
|---|---|---|---|
| \`www.rae.es\` | \`.es\` | \`rae\` | \`www\` |
| \`tienda.ejemplo.com.mx\` | \`.com.mx\` | \`ejemplo\` | \`tienda\` |
| \`es.wikipedia.org\` | \`.org\` | \`wikipedia\` | \`es\` |
| \`ana.github.io\` | \`.io\` | \`github\` | \`ana\` (lo asigna el servicio) |

Fíjate en el último: la página de Ana vive en un **subdominio del servicio**, no en un dominio propio.` },
      sim: "S23", herr: "H10",
      vida: "Cuando veas un anuncio con una dirección web, identifica la extensión y el nombre. Si el nombre es raro o la extensión no coincide con la marca, desconfía (lección 21.4).",
      err: ["Creer que comprar el dominio incluye la página.", "Pensar que www es obligatorio o que es parte del nombre.", "Confundir el dominio de un servicio (usuario.servicio.com) con un dominio propio."],
      ejer: [["En «clases.mi-escuela.edu.mx», ¿cuál es el subdominio?", "clases."], ["¿Qué diferencia hay entre dominio y hosting?", "El dominio es la dirección (el nombre); el hosting es el lugar donde se guardan los archivos del sitio."], ["¿Es lo mismo MiEscuela.MX que miescuela.mx?", "Sí: los dominios no distinguen mayúsculas."]],
      quiz: [
        { t: "om", p: "En «www.ejemplo.org», ¿qué es «.org»?", o: ["La extensión (TLD)", "El subdominio", "El hosting", "La IP"], c: 0, e: "Dominio de nivel superior." },
        { t: "om", p: "¿Qué es el hosting?", o: ["El lugar donde se guardan los archivos del sitio", "El nombre del sitio", "Un tipo de virus", "El navegador"], c: 0, e: "La casa; el dominio es la dirección." },
        { t: "vf", p: "Dos personas pueden registrar exactamente el mismo dominio con la misma extensión.", c: false, e: "Cada nombre con su extensión es único." },
        { t: "om", p: "¿Cuál es un dominio de país?", o: [".mx", ".com", ".org", ".app"], c: 0, e: "Los de país tienen dos letras." },
        { t: "vf", p: "www es un subdominio.", c: true, e: "Es una convención, no es obligatorio." }
      ],
      res: ["Un dominio es la dirección fácil de recordar de un sitio.", "Partes: subdominio, nombre y extensión (genérica o de país).", "Cada nombre con su extensión es único y no distingue mayúsculas.", "Dominio (dirección) y hosting (casa) son servicios distintos.", "ICANN coordina; los registros administran extensiones; los registradores venden."]
    },
    {
      id: "19-2", e: true, t: "Registrar un dominio", d: "Registradores, renovación, WHOIS, privacidad y estafas.", min: 35,
      preg: "¿Un dominio se compra para siempre? ¿Qué pasa si olvidas pagarlo?",
      obj: ["Describir cómo se registra y renueva un dominio.", "Explicar qué es WHOIS y la protección de privacidad.", "Reconocer estafas relacionadas con dominios."],
      txt: `## Se renta, no se compra
Un dominio no se compra para siempre: se **registra por un periodo** (de 1 a 10 años) y se **renueva**. Si no renuevas, después de un periodo de gracia el nombre queda **libre** y cualquiera puede registrarlo.

## Pasos para registrar
1. **Buscar** si el nombre está libre en el sitio de un **registrador** (empresa acreditada para vender dominios). Algunas extensiones de país se registran directamente en su registro nacional.
2. **Elegir** la extensión y el periodo; comparar el precio de **renovación**, no solo el del primer año (las ofertas suelen subir después).
3. **Dar los datos del titular** (nombre, correo). Usa datos reales y un correo que revises: ahí llegan los avisos de renovación.
4. **Pagar** y activar la **renovación automática** si es un dominio importante.
5. **Proteger la cuenta** del registrador con contraseña fuerte y verificación en dos pasos (módulo 22): quien entra a tu cuenta puede robarte el dominio.

## WHOIS y privacidad
**WHOIS** (y su sucesor, **RDAP**) es una consulta pública que muestra datos de un dominio: registrador, fechas de creación y vencimiento, servidores de nombres y, a veces, el titular. Hoy, por leyes de protección de datos, la mayoría de los registradores **ocultan** los datos personales o ofrecen **protección de privacidad**.

## Cómo elegir un buen nombre
- Corto, fácil de decir y de escribir.
- Sin guiones ni números confusos («cero» u «0»).
- Revisa que no sea una **marca registrada** de otra persona.
- Considera la extensión de tu país si tu público es local.

## Estafas comunes
- **Falsas facturas de renovación:** correos o cartas que parecen de tu registrador y piden pagar a otra empresa. Paga solo desde el panel de tu registrador.
- **«Alguien quiere registrar tu nombre en China/otro país»:** presión para que compres decenas de extensiones caras.
- **Dominios parecidos** registrados por estafadores para engañar a tus clientes (\`mipanaderla.com\`); por eso las empresas grandes registran variantes.
- **Dominios vencidos** comprados por otros para aprovechar su tráfico o recibir correos destinados al dueño anterior.

?> Un dominio también es tu **correo** (\`ana@mipanaderia.com\`). Si lo pierdes, pierdes las direcciones de correo y las cuentas ligadas a ellas.`,
      ej: { tit: "Leer una consulta WHOIS (ficticia)", txt: `\`\`\`
Dominio:            mipanaderia.ejemplo
Registrador:        Registros del Sur S. A.
Creado:             2021-03-14
Vence:              2027-03-14
Servidores DNS:     ns1.registrosdelsur.ejemplo, ns2.registrosdelsur.ejemplo
Titular:            Datos protegidos por privacidad
Estado:             clientTransferProhibited
\`\`\`
- Vence en marzo de 2027: hay que renovar antes.
- Los DNS los da el registrador.
- \`clientTransferProhibited\` es un **candado** que impide transferirlo a otro registrador sin desbloquearlo: una buena protección.` },
      sim: "S23",
      vida: "Si tu familia o la escuela tienen un dominio, pregunta quién lo administra, cuándo vence y si la renovación es automática. Muchos sitios se caen solo porque nadie renovó.",
      err: ["Pensar que el dominio es tuyo para siempre.", "Registrar el dominio con un correo que ya no se revisa.", "Pagar facturas de renovación que llegan por correo sin comprobar en el panel del registrador."],
      ejer: [["¿Qué pasa si no renuevas un dominio?", "Tras un periodo de gracia queda libre y cualquiera puede registrarlo."], ["¿Qué información muestra WHOIS?", "Registrador, fechas de creación y vencimiento, servidores de nombres y, si no está oculto, el titular."], ["Menciona dos medidas para proteger tu dominio.", "Renovación automática, correo vigente, contraseña fuerte y verificación en dos pasos en el registrador, candado de transferencia."]],
      quiz: [
        { t: "vf", p: "Un dominio se registra por un periodo y hay que renovarlo.", c: true, e: "De 1 a 10 años." },
        { t: "om", p: "¿Qué es un registrador?", o: ["Una empresa acreditada que vende dominios", "Un virus", "Un tipo de cable", "Un navegador"], c: 0, e: "Te registra el nombre." },
        { t: "om", p: "¿Qué consulta muestra el vencimiento de un dominio?", o: ["WHOIS / RDAP", "ping", "HTML", "CSS"], c: 0, e: "Es pública." },
        { t: "om", p: "Te llega una carta para «renovar tu dominio» de una empresa que no conoces. ¿Qué haces?", o: ["Verificar en el panel de tu registrador y no pagar a desconocidos", "Pagar rápido", "Responder con tus datos bancarios", "Ignorar todos los avisos de renovación para siempre"], c: 0, e: "Es una estafa común." },
        { t: "vf", p: "Si pierdes tu dominio, también puedes perder tus correos con ese dominio.", c: true, e: "El correo depende del dominio." }
      ],
      res: ["Los dominios se registran por periodos y se renuevan.", "Compara el precio de renovación y activa la renovación automática.", "WHOIS/RDAP muestra datos públicos; hoy se protege la privacidad.", "Protege la cuenta del registrador con 2FA.", "Cuidado con falsas facturas y dominios parecidos."]
    },
    {
      id: "19-3", e: true, t: "Qué es el hosting", d: "Compartido, VPS, dedicado, nube y estático.", min: 35,
      preg: "Tus archivos están en tu computadora. ¿Por qué no basta con dejarla prendida para que todo el mundo vea tu página?",
      obj: ["Explicar qué ofrece un servicio de hosting.", "Comparar hosting compartido, VPS, dedicado, en la nube y estático.", "Elegir el tipo de hosting adecuado para un proyecto."],
      txt: `El **hosting** (alojamiento web) es un servicio que guarda los archivos de tu sitio en un **servidor** conectado a internet las 24 horas (módulo 10), con IP fija, buena conexión, energía de respaldo y seguridad. Podrías usar tu computadora, pero tendrías que dejarla prendida siempre, abrir puertos del router (riesgoso, lección 10.8) y tu conexión de casa no aguantaría muchas visitas.

## Tipos de hosting
| Tipo | Cómo es | Ventajas | Desventajas | Para quién |
|---|---|---|---|---|
| **Estático** | solo sirve archivos (HTML, CSS, JS, imágenes) desde una CDN | muy rápido, seguro, muchas veces **gratis** | no ejecuta código en el servidor | portafolios, páginas personales, documentación, **este curso** |
| **Compartido** | muchos sitios en el mismo servidor | barato, fácil, con panel de control | recursos limitados; si un vecino abusa, te afecta | blogs y negocios pequeños |
| **VPS** (servidor privado virtual) | una máquina virtual para ti (lección 10.6) | más control y recursos garantizados | requiere saber administrar | proyectos medianos |
| **Dedicado** | un servidor físico entero | máximo rendimiento y control | caro; tú administras todo | sitios con mucho tráfico |
| **En la nube** (IaaS/PaaS) | recursos que crecen o bajan según la demanda (módulo 13) | escalable, pago por uso | la factura puede sorprender | apps que crecen |

## Qué revisar al elegir
- **Qué necesita tu sitio:** ¿solo archivos (estático) o un programa y una base de datos (dinámico, lección 17.6)?
- **Espacio y transferencia:** cuántos GB de archivos y de tráfico al mes incluye.
- **Disponibilidad:** 99,9 % o más (lección 11.5).
- **Certificado TLS** incluido (lección 19.5).
- **Respaldos** automáticos.
- **Ubicación** de los servidores (cerca de tu público, o con CDN).
- **Soporte** en tu idioma.
- **Precio de renovación** (igual que con los dominios).

## Hosting gratuito
Para páginas estáticas existen servicios gratuitos muy buenos (lección 19.6). Para sitios dinámicos, los planes gratis suelen tener límites, anuncios o «dormir» el sitio cuando no hay visitas.`,
      ej: { tit: "Elegir hosting para tres casos", txt: `| Proyecto | Recomendación | Por qué |
|---|---|---|
| Tu página personal del módulo 18 | **Estático gratuito** | solo HTML, CSS y JS |
| El blog de la panadería con WordPress | **Compartido** con WordPress instalado | necesita PHP y base de datos; tráfico bajo |
| Una app de pedidos que en diciembre recibe 10 veces más visitas | **Nube (PaaS)** | escala en temporada alta y se paga por uso |` },
      sim: "S23",
      vida: "Si alguien te ofrece «hacerte una página», pregunta dónde quedará alojada, a nombre de quién estarán el dominio y el hosting, y cuánto cuesta renovarlos.",
      err: ["Contratar un servidor dedicado para una página sencilla.", "Elegir solo por el precio del primer año.", "Pensar que el hosting gratuito sirve para cualquier sitio dinámico grande."],
      ejer: [["¿Qué tipo de hosting conviene para una página hecha solo con HTML, CSS y JS?", "Hosting estático (muchas veces gratuito)."], ["¿Qué desventaja tiene el hosting compartido?", "Recursos limitados; otros sitios del mismo servidor pueden afectar el tuyo."], ["Menciona tres cosas que revisarías al elegir hosting.", "Espacio y transferencia, disponibilidad, TLS, respaldos, ubicación, soporte, precio de renovación."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de hosting pone muchos sitios en el mismo servidor?", o: ["Compartido", "Dedicado", "VPS", "Estático en CDN exclusiva"], c: 0, e: "Por eso es barato." },
        { t: "om", p: "¿Qué hosting da un servidor físico completo para ti?", o: ["Dedicado", "Compartido", "Estático", "Gratuito"], c: 0, e: "Máximo control y costo." },
        { t: "vf", p: "Un hosting estático no ejecuta programas en el servidor.", c: true, e: "Solo entrega archivos." },
        { t: "om", p: "¿Qué es un VPS?", o: ["Una máquina virtual con recursos garantizados", "Un dominio", "Un antivirus", "Un tipo de cable"], c: 0, e: "Servidor privado virtual." },
        { t: "vf", p: "Usar tu computadora de casa como servidor público es tan fácil y seguro como un hosting.", c: false, e: "Requiere abrir puertos, estar siempre prendida y tener buena conexión." }
      ],
      res: ["El hosting guarda tu sitio en un servidor conectado siempre.", "Tipos: estático, compartido, VPS, dedicado y nube.", "El estático es ideal (y gratis) para páginas HTML/CSS/JS.", "Revisa espacio, disponibilidad, TLS, respaldos y renovación.", "Elige según lo que necesita el sitio, no por moda."]
    },
    {
      id: "19-4", t: "Conectar dominio y hosting", d: "Registros A, CNAME y NS en la práctica.", min: 35,
      preg: "Ya tienes el dominio y el hosting. ¿Cómo le dices al mundo que «mipanaderia.com» vive en ese servidor?",
      obj: ["Configurar registros A, AAAA y CNAME para un sitio.", "Explicar qué son los servidores de nombres (NS) y cuándo cambiarlos.", "Diagnosticar por qué un dominio no carga."],
      txt: `Conectar el dominio con el hosting es escribir los **registros DNS** correctos (lecciones 6.5 y 6.6). Hay dos caminos.

## Camino 1: apuntar con registros (lo más común)
En el **panel DNS** de tu registrador agregas:
| Nombre | Tipo | Valor | Para qué |
|---|---|---|---|
| \`@\` (el dominio solo) | **A** | \`203.0.113.25\` | la IPv4 del servidor que te dio el hosting |
| \`@\` | **AAAA** | \`2001:db8::25\` | su IPv6, si la tiene |
| \`www\` | **CNAME** | \`mipanaderia.com\` o \`usuario.hosting.ejemplo\` | que www lleve al mismo lugar |

- \`@\` significa «el dominio sin subdominio».
- Un **CNAME** dice «este nombre es un alias de este otro nombre». No se puede poner un CNAME en \`@\` (algunos proveedores ofrecen un truco llamado ALIAS o ANAME).
- Los servicios estáticos suelen pedirte un **CNAME** a su dirección (\`usuario.github.io\`) y unos registros **A** que te indican.

## Camino 2: cambiar los servidores de nombres (NS)
Los **NS** dicen **quién responde** por tu dominio. Si cambias los NS al del hosting (\`ns1.hosting.ejemplo\`), el hosting administrará todos tus registros y deberás configurarlos **allá**.

!> Error clásico: cambiar los NS al hosting y seguir editando los registros en el panel del registrador. Esos cambios **ya no cuentan**: solo valen los registros de quien indican los NS.

## Propagación
Tras un cambio, los resolutores que guardaron la respuesta anterior la usan hasta que vence su **TTL** (lección 6.6). Por eso puede tardar de minutos a horas en verse en todas partes. Consejo: baja el TTL (por ejemplo, a 300 s) un día antes de un cambio importante.

## No olvides el correo
Si usas correo con tu dominio, los registros **MX**, SPF y DKIM (módulo 14) deben seguir en su lugar. Cambiar los NS sin copiarlos deja de recibir correos.

## Diagnóstico rápido
| Síntoma | Causa probable |
|---|---|
| «No se encontró el servidor» | falta el registro A/CNAME, NS mal escritos o dominio vencido |
| Carga la página de otro sitio o «dominio estacionado» | el A apunta a otra IP |
| Funciona \`mipanaderia.com\` pero no \`www.\` | falta el CNAME de www |
| «Tu conexión no es privada» | falta el certificado o no cubre ese nombre (lección 19.5) |
| Error 404 en la raíz | no subiste \`index.html\` o está en otra carpeta |`,
      ej: { tit: "Conectar con un hosting estático", txt: `El servicio te dice: «Crea un CNAME de \`www\` a \`ana.static-host.ejemplo\` y registros A de \`@\` a 192.0.2.10 y 192.0.2.11».
| Nombre | Tipo | Valor | TTL |
|---|---|---|---|
| \`@\` | A | 192.0.2.10 | 3600 |
| \`@\` | A | 192.0.2.11 | 3600 |
| \`www\` | CNAME | ana.static-host.ejemplo | 3600 |
Dos registros A dan **redundancia**: si un servidor falla, se usa el otro. En el panel del servicio escribes tu dominio para que sepa que debe responder por él.` },
      sim: "S23",
      vida: "Si cambias de proveedor de internet o de hosting y «se cae» el correo de tu negocio, lo primero es revisar los registros MX y los NS.",
      err: ["Editar registros en el panel equivocado después de cambiar los NS.", "Olvidar el CNAME de www.", "Desesperarse antes de que pase el TTL: la propagación toma tiempo."],
      ejer: [["¿Qué registro usarías para que tu dominio apunte a la IP 203.0.113.25?", "Un registro A en @ con valor 203.0.113.25."], ["¿Qué pasa si cambias los NS al hosting pero editas los registros en el registrador?", "Los cambios no tienen efecto: responden los servidores del hosting."], ["Tu sitio carga sin www pero no con www. ¿Qué falta?", "Un registro CNAME (o A) para www."]],
      quiz: [
        { t: "om", p: "¿Qué registro asocia un nombre con una dirección IPv4?", o: ["A", "MX", "TXT", "NS"], c: 0, e: "AAAA es para IPv6." },
        { t: "om", p: "¿Qué registro crea un alias de un nombre a otro?", o: ["CNAME", "A", "MX", "SOA"], c: 0, e: "Canonical name." },
        { t: "om", p: "¿Qué indican los registros NS?", o: ["Qué servidores responden por el dominio", "La IP del sitio", "El correo", "El certificado"], c: 0, e: "Servidores de nombres." },
        { t: "vf", p: "Un cambio de DNS puede tardar en verse por el TTL de las cachés.", c: true, e: "Es la propagación." },
        { t: "om", p: "En el panel DNS, ¿qué significa el nombre @?", o: ["El dominio sin subdominio", "Un correo", "Todos los subdominios", "Un error"], c: 0, e: "La raíz del dominio." }
      ],
      res: ["Se conecta dominio y hosting con registros DNS.", "A/AAAA apuntan a IP; CNAME es un alias (útil para www).", "Los NS deciden quién responde: edita los registros donde indican los NS.", "Los cambios tardan según el TTL (propagación).", "Cuida los MX si usas correo con tu dominio."]
    },
    {
      id: "19-5", t: "Certificados TLS", d: "Let's Encrypt, renovación y el candado en tu sitio.", min: 30,
      preg: "Publicaste tu sitio y el navegador dice «No seguro». ¿Qué falta y cómo se consigue gratis?",
      obj: ["Explicar por qué todo sitio debe usar HTTPS.", "Describir cómo se obtiene y renueva un certificado.", "Resolver errores comunes de certificados."],
      txt: `Recuerda (lección 5.6): **HTTPS** cifra la comunicación y el **certificado** prueba que el servidor responde por ese dominio. Hoy **todo** sitio debe usarlo, aunque no tenga formularios:
- Los navegadores marcan como **«No seguro»** los sitios con HTTP.
- Evita que alguien en la red (por ejemplo, un wifi público) lea o **modifique** la página.
- Los buscadores lo prefieren.
- Funciones modernas (ubicación, cámara, instalar como app) solo funcionan con HTTPS.

## Let's Encrypt: certificados gratis
Desde **2015**, la autoridad de certificación sin fines de lucro **Let's Encrypt** emite certificados **gratuitos y automáticos**. Gracias a ella, el porcentaje de páginas cargadas con HTTPS pasó de menos de la mitad a más del 80 % en pocos años {dato} (Let's Encrypt / Mozilla, 2024).

## Cómo se obtiene
1. Tu servidor (o tu hosting) pide un certificado para \`mipanaderia.com\` y \`www.mipanaderia.com\`.
2. La autoridad comprueba que **controlas** el dominio: te pide poner un archivo en el sitio o un registro TXT en el DNS.
3. Si la prueba pasa, emite el certificado (válido unos 90 días).
4. Un programa lo **renueva automáticamente** antes de que venza.

En la mayoría de los hostings y servicios estáticos solo tienes que **activar una casilla** («Forzar HTTPS»).

## Tipos de certificado
- **DV** (validación de dominio): solo prueba el control del dominio. Es el más común y basta para casi todo.
- **OV/EV** (organización/extendida): además verifican a la empresa. Los navegadores ya no muestran diferencias visibles.
- **Comodín** (\`*.mipanaderia.com\`): cubre todos los subdominios.

## Errores comunes
| Mensaje | Causa | Solución |
|---|---|---|
| «El certificado expiró» | no se renovó | activar la renovación automática |
| «El certificado no es válido para este nombre» | cubre \`mipanaderia.com\` pero no \`www.\` | incluir ambos nombres |
| «Contenido mixto» | la página HTTPS carga imágenes o scripts con \`http://\` | usar \`https://\` o rutas relativas |
| Sigue entrando por HTTP | falta redirigir | activar «Forzar HTTPS» (redirección 301) |

?> Recuerda: el candado dice que la conexión está cifrada y que hablas con el dueño de **ese dominio**, no que el sitio sea honesto (lección 5.6).`,
      ej: { tit: "Arreglar el contenido mixto", txt: `La página \`https://mipanaderia.com\` muestra el candado tachado. En la consola aparece: *Mixed Content: … http://mipanaderia.com/fotos/pan.jpg*.
- Antes: \`<img src="http://mipanaderia.com/fotos/pan.jpg">\`
- Después: \`<img src="/fotos/pan.jpg">\` (ruta relativa) o con \`https://\`.
Con eso, todos los archivos viajan cifrados y el candado vuelve.` },
      sim: "S23",
      vida: "Fíjate en el candado de los sitios pequeños que visitas (la tienda del barrio, el sitio de tu escuela). Si alguno dice «No seguro», no escribas datos ahí.",
      err: ["Pensar que una página sin formularios no necesita HTTPS.", "Pagar por un certificado cuando uno gratuito DV basta.", "Olvidar incluir www en el certificado."],
      ejer: [["¿Qué hace Let's Encrypt?", "Emite certificados TLS gratuitos y automáticos."], ["¿Cómo prueba la autoridad que controlas el dominio?", "Te pide un archivo en el sitio o un registro TXT en el DNS."], ["¿Qué es el contenido mixto?", "Una página HTTPS que carga recursos por HTTP sin cifrar."]],
      quiz: [
        { t: "om", p: "¿Qué organización emite certificados TLS gratuitos desde 2015?", o: ["Let's Encrypt", "ICANN", "W3C", "IEEE"], c: 0, e: "Sin fines de lucro." },
        { t: "vf", p: "Un sitio sin formularios no necesita HTTPS.", c: false, e: "HTTPS también evita que modifiquen la página." },
        { t: "om", p: "¿Cuánto duran típicamente los certificados de Let's Encrypt?", o: ["Unos 90 días, con renovación automática", "100 años", "Un día", "Para siempre"], c: 0, e: "Cortos y automáticos." },
        { t: "om", p: "El navegador dice «certificado no válido para este nombre» en www. ¿Qué falta?", o: ["Incluir www en el certificado", "Cambiar el color", "Borrar el dominio", "Usar HTTP"], c: 0, e: "Debe cubrir ambos nombres." },
        { t: "vf", p: "El candado garantiza que el sitio es honesto.", c: false, e: "Solo garantiza la conexión cifrada con ese dominio." }
      ],
      res: ["Todo sitio debe usar HTTPS.", "Let's Encrypt da certificados gratis y automáticos (2015).", "La autoridad verifica que controlas el dominio.", "Activa la renovación y «Forzar HTTPS».", "Evita el contenido mixto e incluye www en el certificado."]
    },
    {
      id: "19-6", t: "Publicar gratis", d: "Servicios de hosting estático, paso a paso.", min: 40,
      preg: "¿Puedes publicar la página que hiciste en el módulo 18 sin pagar nada? Sí. ¿Cómo?",
      obj: ["Conocer servicios gratuitos para publicar sitios estáticos.", "Seguir los pasos generales para publicar una página.", "Aplicar cuidados de privacidad y seguridad al publicar."],
      txt: `Para páginas hechas con HTML, CSS y JavaScript hay servicios de **hosting estático gratuito**. Algunos conocidos: **GitHub Pages**, **Netlify**, **Cloudflare Pages**, **Vercel** y **GitLab Pages** (los nombres y planes cambian; revisa sus condiciones) {dato}. Este mismo curso puede publicarse así.

!> Requisitos: una **cuenta propia** con correo; si eres menor de edad, revisa la edad mínima del servicio y pide **permiso** a un adulto. Nunca publiques datos privados (lección 15.8).

## Pasos generales
1. **Prepara la carpeta:** la página principal debe llamarse \`index.html\`; usa rutas relativas y nombres de archivo sin espacios ni acentos.
2. **Prueba en tu computadora:** abre \`index.html\` con doble clic y revisa que todo cargue.
3. **Crea una cuenta** en el servicio y **activa la verificación en dos pasos**.
4. **Sube los archivos:** muchos servicios permiten **arrastrar la carpeta** al navegador; otros usan un repositorio de código (por ejemplo, Git).
5. **Obtén tu dirección:** el servicio te da un subdominio gratis, como \`usuario.servicio.ejemplo\`.
6. **(Opcional) Conecta tu dominio** propio con los registros que te indique (lección 19.4) y activa HTTPS.
7. **Comprueba** en el celular y en la computadora.

## Ejemplo: GitHub Pages
1. Crea un repositorio público.
2. Sube \`index.html\` (y tus otros archivos).
3. En *Settings → Pages*, elige la rama principal como origen.
4. En uno o dos minutos tu sitio está en \`https://usuario.github.io/repositorio/\`.

## Actualizar
Cada vez que cambias un archivo y lo vuelves a subir, el servicio publica la nueva versión en segundos. Si no ves el cambio, recarga sin caché (Ctrl + F5) (lección 17.3).

## Cuidados
- Lo que publicas es **público**: cualquiera puede verlo y copiarlo, incluido el código.
- No subas contraseñas, claves de API ni archivos personales en la carpeta.
- Si usas un repositorio de código, revisa que no tenga archivos ocultos con datos privados.
- Respeta derechos de autor: usa tus propias fotos o imágenes con licencia libre y da crédito.`,
      ej: { tit: "Lista de revisión antes de publicar", txt: `- [ ] El archivo principal se llama \`index.html\`.
- [ ] Todas las rutas son relativas y los nombres no tienen espacios.
- [ ] Las imágenes tienen \`alt\` y pesan poco.
- [ ] Se ve bien en el celular.
- [ ] No hay datos personales, contraseñas ni claves.
- [ ] Las imágenes son mías o tienen permiso de uso.
- [ ] La cuenta del servicio tiene verificación en dos pasos.` },
      sim: "S23",
      vida: "Muchos estudiantes y profesionales tienen un portafolio publicado gratis así. Es una buena forma de mostrar tus proyectos sin pagar hosting.",
      err: ["Llamar a la página principal inicio.html en lugar de index.html.", "Subir archivos con datos privados o claves.", "Pensar que hace falta pagar para publicar una página sencilla."],
      ejer: [["¿Cómo debe llamarse el archivo de la página principal?", "index.html."], ["Menciona dos servicios gratuitos de hosting estático.", "GitHub Pages, Netlify, Cloudflare Pages, Vercel, GitLab Pages."], ["¿Qué NO debes subir con tu página?", "Contraseñas, claves de API, datos personales o archivos privados."]],
      quiz: [
        { t: "om", p: "¿Cómo se llama normalmente el archivo de la página principal?", o: ["index.html", "inicio.txt", "main.css", "pagina.exe"], c: 0, e: "El servidor lo entrega al pedir la carpeta." },
        { t: "vf", p: "Para publicar una página estática sencilla hace falta pagar un servidor dedicado.", c: false, e: "Hay servicios gratuitos." },
        { t: "om", p: "¿Qué te da un servicio estático gratuito si no tienes dominio propio?", o: ["Un subdominio del servicio", "Una IP privada", "Un correo", "Nada"], c: 0, e: "Como usuario.servicio.ejemplo." },
        { t: "vf", p: "Lo que publicas en un sitio público lo puede ver cualquiera, incluido el código.", c: true, e: "Por eso no subas datos privados." },
        { t: "om", p: "¿Qué conviene activar en la cuenta del servicio?", o: ["Verificación en dos pasos", "Contraseña 1234", "Compartir la contraseña", "Nada"], c: 0, e: "Protege tu sitio de robos de cuenta." }
      ],
      res: ["Hay hosting estático gratuito para páginas HTML/CSS/JS.", "Prepara la carpeta con index.html y rutas relativas.", "Sube los archivos y obtén un subdominio; opcionalmente conecta tu dominio.", "Activa HTTPS y la verificación en dos pasos.", "Todo lo publicado es público: nada de datos privados."]
    },
    {
      id: "19-7", t: "Gestores de contenido y creadores de sitios", d: "WordPress, creadores visuales y tiendas en línea.", min: 30,
      preg: "La panadería quiere publicar sus precios cada semana, pero nadie ahí sabe HTML. ¿Qué pueden usar?",
      obj: ["Explicar qué es un gestor de contenido (CMS).", "Comparar CMS, creadores visuales, tiendas en línea y código propio.", "Elegir una opción según el proyecto y sus riesgos."],
      txt: `No todos los sitios se escriben a mano. Hay herramientas que permiten publicar **sin programar**.

## Gestores de contenido (CMS)
Un **CMS** es un programa instalado en el servidor que separa el **contenido** (textos, fotos) del **diseño** (plantillas). Escribes en un panel parecido a un procesador de textos y el CMS genera las páginas.
- **WordPress** es el más usado: impulsa **alrededor del 40 % de todos los sitios web** {dato} (W3Techs, 2025). Es libre y gratuito; se instala en un hosting compartido.
- Otros: Joomla, Drupal, Ghost.
- Se amplían con **plantillas** (temas) y **complementos** (plugins).

!> Riesgo: un CMS es un programa que hay que **actualizar** (lección 23.1). Los complementos viejos o descargados de sitios piratas son una de las principales vías de ataque a sitios web.

## Creadores visuales de sitios
Servicios en línea donde **arrastras bloques** (textos, fotos, botones) y el servicio aloja el sitio: Wix, Squarespace, Google Sites, Canva Sites, entre otros.
- Muy fáciles; incluyen hosting y certificado.
- Menos control y, a veces, difícil **llevarte tu sitio** a otro lugar.

## Tiendas en línea
Plataformas para vender: catálogo, carrito y pagos (Shopify, Tiendanube, WooCommerce para WordPress, Mercado Shops, entre otras). Cobran mensualidad o comisión por venta.

## Generadores de sitios estáticos
Herramientas que convierten textos sencillos (en formato Markdown) en un sitio estático: Hugo, Jekyll, Eleventy. Combinan la facilidad de escribir con la seguridad y rapidez del hosting estático.

## Comparación
| Opción | Dificultad | Control | Costo típico | Ideal para |
|---|---|---|---|---|
| Código propio (HTML/CSS/JS) | media | total | gratis (estático) | aprender, portafolios |
| Creador visual | baja | bajo | mensualidad | negocios pequeños que quieren rapidez |
| CMS (WordPress) | media | alto | hosting + dominio | blogs, sitios que se actualizan seguido |
| Tienda en línea | baja | medio | mensualidad o comisión | vender productos |
| Generador estático | media | alto | gratis | documentación, blogs técnicos |`,
      ej: { tit: "Recomendaciones", txt: `- **La panadería** (publicar precios cada semana, sin saber código): un **creador visual** o **WordPress** con alguien que lo mantenga actualizado.
- **Una artesana que vende por internet:** una **tienda en línea** que incluya pagos y envíos.
- **Tú, que aprendiste HTML:** **código propio** en hosting estático gratuito.
- **Un club escolar con noticias:** **Google Sites** o similar, administrado por un docente.` },
      sim: "S23",
      vida: "Fíjate en el pie de página de los sitios que visitas: a veces dice «Hecho con…» y te dice qué herramienta usaron.",
      err: ["Instalar plantillas o complementos piratas «gratis».", "No actualizar el CMS durante años.", "Construir el sitio de un negocio en una plataforma de la que no puedes exportar tu contenido."],
      ejer: [["¿Qué es un CMS?", "Un programa que permite crear y editar el contenido de un sitio desde un panel, sin programar."], ["¿Qué riesgo tiene un WordPress sin actualizar?", "Vulnerabilidades en el sistema o en los complementos que los atacantes aprovechan."], ["¿Qué opción recomiendas para vender productos en línea?", "Una plataforma de tienda en línea (o WooCommerce sobre WordPress)."]],
      quiz: [
        { t: "om", p: "¿Qué es WordPress?", o: ["Un gestor de contenido (CMS)", "Un navegador", "Un antivirus", "Un tipo de cable"], c: 0, e: "El más usado del mundo." },
        { t: "vf", p: "Los complementos piratas de un CMS pueden traer malware.", c: true, e: "Descarga solo de fuentes oficiales." },
        { t: "om", p: "¿Qué ventaja tiene un creador visual de sitios?", o: ["Es muy fácil e incluye hosting", "Da control total del código", "Es siempre gratis y sin límites", "No necesita internet"], c: 0, e: "A cambio, menos control." },
        { t: "om", p: "¿Qué hace un generador de sitios estáticos?", o: ["Convierte textos sencillos en páginas HTML", "Genera virus", "Crea dominios", "Cifra discos"], c: 0, e: "Como Hugo o Jekyll." },
        { t: "vf", p: "Un CMS no necesita actualizaciones.", c: false, e: "Es software y debe actualizarse." }
      ],
      res: ["Un CMS separa contenido y diseño; WordPress es el más usado.", "Los creadores visuales son fáciles pero dan menos control.", "Las tiendas en línea incluyen catálogo, carrito y pagos.", "Los generadores estáticos combinan facilidad y seguridad.", "Elige según el proyecto y mantén todo actualizado."]
    },
    {
      id: "19-8", t: "Velocidad, buscadores y analítica", d: "Cómo indexa un buscador, SEO básico y medir con respeto a la privacidad.", min: 35,
      preg: "Publicaste tu página, pero si la buscas en un buscador no aparece. ¿Cómo la encuentra un buscador?",
      obj: ["Explicar cómo un buscador rastrea e indexa páginas.", "Aplicar prácticas básicas de SEO y velocidad.", "Medir visitas respetando la privacidad."],
      txt: `## Cómo funciona un buscador
1. **Rastreo:** programas llamados **rastreadores** (*crawlers* o arañas) visitan páginas y siguen sus enlaces para descubrir otras.
2. **Indexación:** guardan el contenido en un **índice** gigante, como el índice al final de un libro: qué palabras aparecen en qué páginas.
3. **Clasificación:** cuando buscas, un algoritmo ordena los resultados según cientos de señales: relevancia del texto, calidad, enlaces de otros sitios, velocidad, si funciona en el celular, tu idioma y ubicación…

Una página nueva sin enlaces desde otras puede tardar días o semanas en aparecer. Ayuda que otros sitios la enlacen y registrarla en las herramientas para propietarios de sitios que ofrecen los buscadores.

## SEO básico (optimización para buscadores)
- Un \`<title>\` claro y único por página (lo que se ve en el resultado).
- \`<meta name="description" content="…">\`: el resumen que suele mostrarse.
- Encabezados en orden y texto útil escrito para personas.
- \`alt\` en imágenes (también ayuda a la accesibilidad, lección 18.9).
- Direcciones legibles: \`/recetas/pan-de-muerto\` mejor que \`/p?id=4821\`.
- Que funcione bien en el celular y cargue rápido.
- Enlaces desde otros sitios reales (no comprados).

!> Desconfía de quien promete «el primer lugar en Google garantizado»: nadie puede garantizarlo y las trampas (texto oculto, enlaces comprados) hacen que los buscadores castiguen el sitio.

## Velocidad
Una página lenta pierde visitas. Medidas sencillas:
- **Imágenes** del tamaño adecuado y en formatos modernos (WebP, AVIF), con compresión (lección 3.4).
- Menos archivos y más pequeños; quitar lo que no se usa.
- Aprovechar la **caché** y una **CDN** (lecciones 7.8 y 17.3).
- Herramientas como **Lighthouse** (en las herramientas de desarrollador) miden la velocidad, la accesibilidad y las buenas prácticas.

## Analítica respetuosa
La **analítica** cuenta visitas: cuántas personas, de qué país, qué páginas leen. Hay herramientas que rastrean mucho a las personas (con cookies de terceros) y alternativas más respetuosas que **no usan cookies** ni guardan datos personales.
- Mide solo lo que necesitas.
- Avisa en una **política de privacidad** qué datos recoges.
- En muchos países la ley exige **consentimiento** para cookies de seguimiento (lección 17.5).`,
      ej: { tit: "Mejorar la cabecera de tu página", txt: `**Antes:**
\`\`\`
<title>Página</title>
\`\`\`
**Después:**
\`\`\`
<title>Ana López · Dibujos de astronomía</title>
<meta name="description" content="Dibujos y notas sobre la Luna y los planetas hechos por una estudiante de secundaria.">
<meta name="viewport" content="width=device-width, initial-scale=1">
\`\`\`
Ahora el resultado del buscador muestra un título y un resumen que invitan a entrar.` },
      sim: "S23",
      vida: "Cuando busques algo, observa los resultados: el título azul es el <title> de la página y el texto gris muchas veces es su meta description.",
      err: ["Creer que una página aparece en los buscadores en cuanto se publica.", "Repetir palabras clave sin sentido para «engañar» al buscador.", "Instalar herramientas de analítica invasivas sin avisar."],
      ejer: [["¿Qué hacen los rastreadores de un buscador?", "Visitan páginas y siguen enlaces para descubrir y guardar contenido en el índice."], ["Menciona tres prácticas de SEO básico.", "Título claro, meta description, encabezados en orden, alt en imágenes, URLs legibles, buena versión móvil, velocidad."], ["¿Cómo puedes medir visitas respetando la privacidad?", "Con herramientas sin cookies que no guardan datos personales, midiendo solo lo necesario y avisando en una política de privacidad."]],
      quiz: [
        { t: "om", p: "¿Cómo descubre un buscador las páginas nuevas?", o: ["Con rastreadores que siguen enlaces", "Leyendo tu mente", "Llamando por teléfono", "No las descubre nunca"], c: 0, e: "Rastreo, indexación y clasificación." },
        { t: "om", p: "¿Qué etiqueta define el título que aparece en el resultado del buscador?", o: ["<title>", "<h6>", "<footer>", "<br>"], c: 0, e: "Uno claro y único por página." },
        { t: "vf", p: "Alguien puede garantizarte el primer lugar en un buscador.", c: false, e: "Nadie controla el algoritmo." },
        { t: "om", p: "¿Qué ayuda más a que una página cargue rápido?", o: ["Imágenes de tamaño adecuado y comprimidas", "Fotos de 20 MB", "Más fuentes tipográficas", "Videos que se reproducen solos"], c: 0, e: "Las imágenes suelen ser lo más pesado." },
        { t: "vf", p: "Existen herramientas de analítica que no usan cookies ni datos personales.", c: true, e: "Son una alternativa respetuosa." }
      ],
      res: ["Los buscadores rastrean, indexan y clasifican páginas.", "SEO básico: title, description, encabezados, alt, URLs legibles, móvil y velocidad.", "Nadie garantiza el primer lugar; las trampas se castigan.", "Optimiza imágenes y usa caché y CDN.", "Mide visitas respetando la privacidad y avisa qué recoges."]
    }
  ]
});
