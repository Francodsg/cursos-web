// M4. Paquetes y direcciones IP
registrarModulo({
  id: "m4", n: 4, nivel: 2, titulo: "Paquetes y direcciones IP", quizMin: 30, quizN: 20,
  objetivo: "Explicar por qué los datos viajan en paquetes, qué es una dirección IP (v4 y v6, pública y privada) y cómo los routers deciden el camino.",
  clave: "paquetes ip ipv4 ipv6 nat router enrutamiento traceroute puertos ttl",
  actividades: ["**Descubre la IP privada** de tu celular y de tu computadora (Ajustes → Wifi → detalles de la red; en Windows, comando `ipconfig`; en Mac o Linux, `ip addr` o los ajustes de red). Analízala con la herramienta [H4](#/herramienta/H4).", "**Sigue un camino real (opcional):** en una computadora ejecuta `tracert wikipedia.org` (Windows) o `traceroute wikipedia.org` (Mac y Linux) y cuenta los saltos. Compáralo con la simulación [S4](#/simulacion/S4).", "En la simulación [S8](#/simulacion/S8), conecta cuatro aparatos y observa cómo comparten una sola IP pública."],
  sims: ["S4", "S5", "S8"], herr: ["H4"], gen: ["ipv4", "binario"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min), con preguntas numéricas sobre direcciones. Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Cuál de estas direcciones es privada?", o: ["8.8.8.8", "192.168.0.15", "200.33.146.1", "151.101.1.140"], c: 1, e: "192.168.x.x es uno de los rangos privados.", lec: "4-6" },
    { t: "om", p: "¿Qué número de puerto usa normalmente HTTPS?", o: ["21", "25", "80", "443"], c: 3, e: "HTTPS usa el puerto 443; HTTP, el 80.", lec: "4-9" },
    { t: "ord", p: "Ordena lo que pasa con un mensaje grande que envías por internet.", o: ["Se divide en paquetes numerados", "Cada paquete recibe direcciones de origen y destino", "Los routers los llevan salto a salto", "El destino los reordena y arma el mensaje"], e: "Dividir, etiquetar, enrutar y reensamblar.", lec: "4-1" },
    { t: "vf", p: "El TTL de un paquete evita que dé vueltas para siempre si hay un error en las rutas.", c: true, e: "Cada router resta 1; al llegar a 0, el paquete se descarta.", lec: "4-2" },
    { t: "om", p: "¿Cuántos bits tiene una dirección IPv6?", o: ["32", "64", "128", "256"], c: 2, e: "IPv6 usa 128 bits; IPv4, 32.", lec: "4-5" },
    { t: "rel", p: "Relaciona cada dirección con su tipo.", pares: [["127.0.0.1", "Bucle local (el propio aparato)"], ["10.0.0.8", "Privada"], ["8.8.4.4", "Pública"], ["169.254.10.2", "Enlace local (sin DHCP)"]], e: "Puedes comprobarlas con la herramienta H4.", lec: "4-6" }
  ],
  lecciones: [
    {
      id: "4-1", e: true, t: "Por qué los datos viajan en paquetes", d: "Conmutación de circuitos contra conmutación de paquetes; el libro enviado en postales.", min: 35,
      preg: "Si una foto de 3 MB viajara «entera» por la red, ¿qué pasaría con los demás usuarios mientras pasa? ¿Y si se dañara un solo bit?",
      obj: ["Explicar qué es un paquete.", "Dar tres razones por las que internet divide los datos en paquetes.", "Comparar la conmutación de paquetes con la de circuitos."],
      txt: `Todo lo que envías por internet —un mensaje, una foto, una petición de página— se **divide en trozos pequeños** llamados **paquetes**, normalmente de hasta unos **1 500 bytes** cada uno. Una foto de 3 MB se convierte en unos **2 000 paquetes**.

## Tres razones para usar paquetes
1. **Compartir la red de forma justa.** Si un archivo enorme ocupara el cable hasta terminar, nadie más podría usarlo. Con paquetes, los de muchas personas se **intercalan**: un poco de tu foto, un poco del video de tu vecino, un poco de un correo… Todos avanzan a la vez.
2. **Recuperarse de errores.** Si el ruido daña un paquete, solo hay que **reenviar ese paquete** (1 500 bytes), no toda la foto.
3. **Esquivar fallas.** Cada paquete lleva la dirección de destino y puede tomar **otro camino** si un enlace se cae. No hace falta un camino reservado.

## La comparación con el teléfono antiguo
| | Conmutación de circuitos | Conmutación de paquetes |
|---|---|---|
| Ejemplo | Llamada telefónica clásica | Internet |
| Camino | Se reserva completo antes de hablar | Cada paquete se envía por separado |
| Uso de la red | Reservado aunque haya silencio | Solo cuando hay datos |
| Si falla un enlace | Se corta la comunicación | Los paquetes toman otra ruta |
| Retraso | Fijo y predecible | Puede variar (colas) |

## El libro en postales
Imagina que debes enviar un libro y solo puedes mandar **postales**. Escribes un pedazo en cada una, las **numeras** («postal 17 de 300») y pones la **dirección** en todas. Algunas viajan por avión y otras por camión; llegan en **desorden** y alguna se **pierde**. Tu amigo las ordena por número y te pide la que falta. Eso es exactamente lo que hacen IP (llevar cada postal) y TCP (numerarlas, ordenarlas y pedir las faltantes), como verás en el módulo 5.

## El precio
La conmutación de paquetes es eficiente, pero tiene un costo: como los paquetes comparten los cables, a veces deben **esperar en colas** en los routers. Por eso la latencia puede variar (jitter) y, si una cola se llena, algunos paquetes se **descartan**. Los protocolos están diseñados para manejar esas pérdidas.`,
      ej: { tit: "¿Cuántos paquetes son?", txt: `Envías un video de 30 MB. Si cada paquete lleva unos 1 400 bytes de datos (el resto del tamaño son encabezados):
- 30 MB = 30 000 000 bytes.
- 30 000 000 ÷ 1 400 ≈ **21 429 paquetes**.

Cada uno viaja por su cuenta y todos deben llegar para que el video se reconstruya. Si se pierde el 1 %, TCP reenvía unos 214.` },
      sim: "S5",
      vida: "Cuando una descarga «se pausa un segundo y sigue», a menudo es TCP esperando paquetes perdidos para reenviarlos.",
      err: ["Pensar que un archivo viaja «de una pieza» por la red.", "Creer que todos los paquetes de un mensaje siguen siempre el mismo camino: suelen hacerlo, pero pueden cambiar.", "Pensar que perder paquetes significa perder datos: en general se reenvían."],
      ejer: [["Da tres ventajas de dividir los datos en paquetes.", "Compartir la red entre muchos usuarios, reenviar solo lo dañado y poder esquivar enlaces caídos."], ["Aproximadamente, ¿cuántos paquetes de 1 500 bytes forman un archivo de 3 MB?", "3 000 000 ÷ 1 500 = 2 000 paquetes."], ["¿Cuál es una desventaja de la conmutación de paquetes?", "Los paquetes pueden esperar en colas, lo que hace variar la latencia, y se pueden perder si las colas se llenan."]],
      quiz: [
        { t: "om", p: "¿Qué tamaño máximo suelen tener los paquetes en internet?", o: ["Unos 15 bytes", "Unos 1 500 bytes", "Unos 15 MB", "Un gigabyte"], c: 1, e: "Alrededor de 1 500 bytes en la mayoría de las redes." },
        { t: "om", p: "Si un paquete se daña en el camino, ¿qué se reenvía?", o: ["Todo el archivo", "Solo ese paquete", "Nada", "La mitad del archivo"], c: 1, e: "Es una de las grandes ventajas de los paquetes." },
        { t: "vf", p: "En la conmutación de paquetes se reserva un camino completo antes de enviar.", c: false, e: "Eso es la conmutación de circuitos (teléfono clásico)." },
        { t: "om", p: "En la analogía del libro en postales, ¿para qué se numeran?", o: ["Para decorarlas", "Para ordenarlas al llegar y saber cuál falta", "Para cobrar más", "Para que lleguen más rápido"], c: 1, e: "El número permite reensamblar y pedir las faltantes." },
        { t: "num", p: "Un archivo de 15 000 bytes se divide en paquetes de 1 500 bytes de datos. ¿Cuántos paquetes son?", r: 10, tol: 0, e: "15 000 ÷ 1 500 = 10." }
      ],
      res: ["Los datos viajan en paquetes de hasta ~1 500 bytes.", "Los paquetes permiten compartir la red, reenviar solo lo dañado y esquivar fallas.", "El teléfono clásico reservaba circuitos; internet comparte los cables.", "Los paquetes se numeran para reensamblarlos.", "El costo: colas, latencia variable y pérdidas que se reenvían."]
    },
    {
      id: "4-2", e: true, t: "Anatomía de un paquete", d: "Encabezado (origen, destino, TTL) y contenido; tamaño máximo (MTU).", min: 35,
      preg: "Un sobre de carta tiene remitente, destinatario y estampilla. ¿Qué crees que lleva escrito «por fuera» un paquete de datos?",
      obj: ["Identificar las partes de un paquete IP.", "Explicar para qué sirven el origen, el destino y el TTL.", "Definir la MTU y qué pasa si un paquete es demasiado grande."],
      txt: `Un paquete tiene dos partes, como una carta:

1. **Encabezado** (el sobre): información para que la red lo lleve a su destino.
2. **Carga útil** (la carta): los datos que realmente quieres enviar, un pedazo de tu mensaje, foto o video.

## Lo que lleva el encabezado IP
| Campo | Qué es | Analogía |
|---|---|---|
| **Versión** | IPv4 o IPv6 | el formato del sobre |
| **Dirección de origen** | la IP de quien envía | remitente |
| **Dirección de destino** | la IP de quien recibe | destinatario |
| **TTL** (tiempo de vida) | cuántos saltos le quedan | fecha de caducidad |
| **Protocolo** | qué hay dentro (TCP, UDP…) | «contiene: documento» |
| **Longitud** | tamaño total del paquete | peso |
| **Suma de verificación** | detectar errores en el encabezado | sello de seguridad |

Un encabezado IPv4 ocupa normalmente **20 bytes**; uno IPv6, **40 bytes**. Dentro de la carga útil suele ir **otro encabezado** (el de TCP o UDP, con los puertos y el número de orden) y después los datos. Es como un sobre dentro de otro sobre (lección 5.2).

## El TTL: para que nadie dé vueltas eternas
Cada vez que un router reenvía un paquete, **le resta 1 al TTL**. Si llega a **0**, el router lo **descarta** y avisa al origen. ¿Para qué? Si por un error de configuración dos routers se mandaran el paquete uno al otro sin fin, el TTL lo detiene. Un valor inicial típico es 64 o 128. La herramienta *traceroute* aprovecha este mecanismo (lección 4.8).

## La MTU: el tamaño máximo
Cada tipo de red tiene una **MTU** (unidad máxima de transmisión): el paquete más grande que puede llevar de una vez. En Ethernet y wifi es **1 500 bytes**. Si un paquete más grande llega a una red con MTU menor, puede **fragmentarse** (partirse) o descartarse con un aviso para que el origen envíe paquetes más pequeños. Por eso las computadoras intentan descubrir la MTU del camino y no pasarse.

## Lo que NO lleva el paquete
El paquete **no lleva el camino completo**: solo origen y destino. Cada router decide el siguiente paso (lección 4.7), como un cartero que solo sabe a qué oficina mandar la carta después.

?> Con HTTPS, el **contenido** va cifrado, pero el **encabezado IP** (origen y destino) siempre es visible para los routers: si no, no podrían entregarlo.`,
      dentro: `En IPv4, el encabezado también tiene campos de **identificación**, **banderas** y **desplazamiento** para la fragmentación, y un campo de **tipo de servicio** (hoy DSCP) para dar prioridad a ciertos tráficos, como la voz. IPv6 simplificó el encabezado: quitó la suma de verificación (ya la hacen otras capas) y la fragmentación en los routers (solo el origen puede fragmentar).`,
      ej: { tit: "Un paquete visto de cerca", txt: `\`\`\`
Versión: 4        Longitud: 1500 bytes     TTL: 57
Protocolo: TCP    Origen: 192.0.2.25       Destino: 198.51.100.7
--- carga útil ---
Encabezado TCP: puerto origen 51734 → destino 443, número de orden 88213
Datos: (1 440 bytes cifrados)
\`\`\`
El TTL 57 indica que, si salió con 64, ya pasó por 7 routers. (Las direcciones son de las reservadas para ejemplos.)` },
      vida: "Si un juego o una app te dice «tiempo de espera agotado», puede que sus paquetes se estén perdiendo o descartando en el camino.",
      err: ["Pensar que el paquete lleva la ruta completa: solo lleva origen y destino.", "Creer que HTTPS oculta a quién te conectas por IP: el destino siempre es visible.", "Confundir TTL con tiempo en segundos: en la práctica cuenta saltos."],
      ejer: [["Nombra cuatro campos del encabezado IP.", "Versión, dirección de origen, dirección de destino, TTL (también protocolo, longitud, suma de verificación)."], ["Un paquete sale con TTL 64 y llega con TTL 50. ¿Cuántos routers cruzó?", "14."], ["¿Qué pasa con un paquete de 1 500 bytes al entrar a una red con MTU de 1 400?", "Se fragmenta en partes más pequeñas o se descarta y se avisa al origen para que envíe paquetes más chicos."]],
      quiz: [
        { t: "om", p: "¿Qué parte del paquete lleva las direcciones de origen y destino?", o: ["La carga útil", "El encabezado", "El cable", "El TTL"], c: 1, e: "El encabezado es como el sobre de la carta." },
        { t: "om", p: "¿Qué hace un router con el TTL de cada paquete?", o: ["Le suma 1", "Le resta 1, y si llega a 0 lo descarta", "Lo borra", "Lo cifra"], c: 1, e: "Así se evita que un paquete dé vueltas para siempre." },
        { t: "num", p: "Un paquete sale con TTL 128 y llega con TTL 116. ¿Cuántos routers cruzó?", r: 12, tol: 0, e: "128 − 116 = 12." },
        { t: "om", p: "¿Cuál es la MTU típica de Ethernet y wifi?", o: ["15 bytes", "150 bytes", "1 500 bytes", "15 000 bytes"], c: 2, e: "1 500 bytes." },
        { t: "vf", p: "Cada paquete lleva escrito el camino completo que debe seguir.", c: false, e: "Solo lleva origen y destino; cada router decide el siguiente salto." }
      ],
      res: ["Un paquete = encabezado (sobre) + carga útil (carta).", "El encabezado lleva versión, origen, destino, TTL, protocolo y longitud.", "Cada router resta 1 al TTL; en 0, se descarta.", "La MTU típica es 1 500 bytes.", "El paquete no lleva la ruta: cada router decide el siguiente paso."]
    },
    {
      id: "4-3", e: true, t: "La dirección IP", d: "El «domicilio» de cada aparato y el formato de IPv4.", min: 35,
      preg: "Para que un cartero entregue una carta necesita una dirección. ¿Cuál es la «dirección» de tu celular en internet?",
      obj: ["Definir qué es una dirección IP y para qué sirve.", "Leer el formato de una dirección IPv4.", "Explicar que una IP tiene una parte de red y una de aparato."],
      txt: `Una **dirección IP** es un número que identifica a un aparato (o, más exactamente, a una conexión de red) para que los paquetes sepan **a dónde ir** y **de dónde vienen**. Sin direcciones, los routers no sabrían a quién entregar nada.

## El formato de IPv4
La versión más usada todavía es **IPv4**. Una dirección IPv4 tiene **32 bits**, que se escriben como **4 números del 0 al 255** separados por puntos. Cada número representa 8 bits (un *octeto*):

\`\`\`
192.168.1.10
\`\`\`
En binario: \`11000000.10101000.00000001.00001010\`.

Algunas direcciones conocidas: \`8.8.8.8\` (un servicio público de DNS), \`127.0.0.1\` («yo mismo»), \`192.168.1.1\` (la dirección típica de un router de casa).

## Red y aparato: como calle y número
Una dirección IP tiene dos partes:
- La **parte de red**: identifica la red a la que pertenece (como la calle y la colonia).
- La **parte de aparato** (*host*): identifica al aparato dentro de esa red (como el número de casa).

Se indica con una **máscara** o con la notación **/n**, que dice cuántos bits son de red. Por ejemplo, \`192.168.1.10/24\` significa que los primeros 24 bits (\`192.168.1\`) son la red y los últimos 8 (\`.10\`) el aparato. En esa red caben 254 aparatos (del .1 al .254; el .0 y el .255 están reservados).

Gracias a esta división, un router lejano no necesita conocer cada aparato: le basta saber hacia dónde está **la red** \`192.168.1.x\`, igual que un cartero de otro país solo necesita saber a qué ciudad mandar la carta.

## ¿Quién te da tu IP?
- Dentro de tu casa, el **router** le da a cada aparato una **IP privada** automáticamente (con un servicio llamado **DHCP**, lección 5.7).
- Tu casa completa tiene una **IP pública** que le asigna tu **proveedor** (lección 4.6).
- Los proveedores reciben bloques de direcciones de los registros regionales (LACNIC, RIPE NCC…), que a su vez los reciben de **IANA**.

## IP fija y dinámica
La mayoría de los hogares tienen una **IP dinámica**: el proveedor puede cambiarla de vez en cuando. Los servidores suelen tener una **IP fija**, para que siempre se les encuentre en el mismo lugar (aunque en la práctica se les busca por nombre, con el DNS).`,
      ej: { tit: "¿Están en la misma red?", txt: `Con máscara /24:
- \`192.168.1.10\` y \`192.168.1.57\` → los primeros tres números coinciden: **misma red**. Se hablan directamente.
- \`192.168.1.10\` y \`192.168.2.10\` → el tercer número es distinto: **redes diferentes**. Para hablarse necesitan pasar por un router.` },
      herr: "H4",
      vida: "Si en algún aparato ves una IP que empieza con 169.254, significa que no recibió dirección del router: hay un problema con el wifi o el cable (compruébalo en H4).",
      err: ["Pensar que una IP identifica a una persona: identifica una conexión, que puede compartir mucha gente.", "Escribir números mayores de 255 en una IPv4.", "Creer que tu IP es la misma en casa y en la escuela: cambia según la red a la que te conectas."],
      ejer: [["¿Cuántos bits tiene una IPv4 y cuántos números la forman?", "32 bits, escritos como 4 números del 0 al 255."], ["¿Es válida 10.300.2.1? ¿Por qué?", "No: 300 es mayor que 255."], ["En 10.0.5.20/24, ¿cuál es la parte de red?", "Los primeros 24 bits: 10.0.5."]],
      quiz: [
        { t: "om", p: "¿Para qué sirve una dirección IP?", o: ["Para identificar a dónde enviar los paquetes y de dónde vienen", "Para cifrar los mensajes", "Para medir la velocidad", "Para dar electricidad"], c: 0, e: "Es el «domicilio» de cada conexión en la red." },
        { t: "om", p: "¿Cuál de estas es una IPv4 válida?", o: ["192.168.1.300", "10.0.0.1", "256.1.1.1", "1.2.3"], c: 1, e: "Debe tener 4 números del 0 al 255." },
        { t: "num", p: "¿Cuántos bits tiene una dirección IPv4?", r: 32, tol: 0, e: "4 octetos × 8 bits = 32 bits." },
        { t: "om", p: "En 192.168.1.10/24, ¿qué indica «/24»?", o: ["Que hay 24 aparatos", "Que los primeros 24 bits son la parte de red", "La velocidad", "La hora"], c: 1, e: "La notación /n indica cuántos bits son de red." },
        { t: "vf", p: "Dentro de tu casa, el router suele dar las IP privadas automáticamente.", c: true, e: "Lo hace con el servicio DHCP." }
      ],
      res: ["La IP es el «domicilio» de una conexión en la red.", "IPv4: 32 bits, 4 números del 0 al 255.", "Tiene parte de red y parte de aparato (máscara o /n).", "El router da IP privadas; el proveedor, la pública.", "Las IP domésticas suelen ser dinámicas; las de servidores, fijas."]
    },
    {
      id: "4-4", t: "IPv4 y el fin de las direcciones", d: "4 300 millones de direcciones, agotamiento y reparto regional.", min: 35,
      preg: "Hay más de 8 000 millones de personas y muchas tienen varios aparatos. ¿Alcanzan las direcciones de 32 bits para todos?",
      obj: ["Calcular cuántas direcciones IPv4 existen.", "Explicar por qué se agotaron.", "Describir las soluciones: NAT, reventa e IPv6."],
      txt: `Con 32 bits hay **2³² = 4 294 967 296** combinaciones: unos **4 300 millones** de direcciones IPv4. En 1981, cuando se definió IPv4, parecía infinito: había unos cientos de computadoras conectadas. Nadie imaginó celulares, relojes y focos con internet.

## No todas se pueden usar
De esos 4 300 millones, cientos de millones están **reservadas**: rangos privados, bucle local (\`127.x.x.x\`), multidifusión, documentación, usos futuros… Además, en los primeros años se regalaron **bloques enormes** (de 16 millones de direcciones) a algunas empresas y universidades que nunca los usaron completos.

## El agotamiento
- En **2011**, **IANA** entregó los últimos bloques libres a los cinco registros regionales.
- Los registros fueron agotando sus reservas en los años siguientes: **LACNIC** (Latinoamérica y el Caribe) llegó a su fase final de agotamiento en **2020**, y hoy solo da cantidades muy pequeñas a quienes cumplen requisitos especiales {dato} (LACNIC, 2020).

Es decir: **ya no hay direcciones IPv4 nuevas** para repartir de forma normal.

## Las soluciones
1. **NAT (traducción de direcciones):** muchos aparatos con **IP privadas** salen a internet compartiendo **una sola IP pública**. Es lo que hace el router de tu casa (lección 4.6). Algunos proveedores van más allá y comparten una IP pública entre **muchas casas** (**CGNAT**).
2. **Mercado de direcciones:** las organizaciones que tienen direcciones de sobra las **venden o rentan**. Una dirección IPv4 se ha llegado a pagar a decenas de dólares {dato} (subastas de direcciones, 2021–2024).
3. **IPv6:** la solución de fondo, con muchísimas más direcciones (siguiente lección).

## Consecuencias del NAT a gran escala
Compartir direcciones funciona, pero complica algunas cosas: es más difícil tener un **servidor en casa** o un juego que acepte conexiones entrantes, y cuando una IP compartida se usa para algo malo, **todos** los que la comparten pueden quedar bloqueados en algunos sitios.

| | IPv4 |
|---|---|
| Bits | 32 |
| Direcciones | ≈ 4 300 millones |
| Formato | 4 números decimales (\`203.0.113.5\`) |
| Situación | Agotada; se estira con NAT |`,
      ej: { tit: "El cálculo de 2³²", txt: `Cada bit duplica las combinaciones:
- 8 bits → 256
- 16 bits → 256 × 256 = 65 536
- 24 bits → 65 536 × 256 = 16 777 216
- 32 bits → 16 777 216 × 256 = **4 294 967 296**

Comparado con la población mundial (más de 8 000 millones), no alcanza ni para una dirección por persona.` },
      vida: "Si tu proveedor usa CGNAT, la IP pública que ves en una página de «cuál es mi IP» la comparten muchos clientes. Por eso a veces una página te pide resolver una prueba de «no soy un robot».",
      err: ["Pensar que las IPv4 se acabaron por mala administración reciente: el diseño de 1981 no previó el tamaño actual.", "Creer que el NAT es una medida de seguridad completa: ayuda, pero no sustituye a un cortafuegos.", "Pensar que IPv6 ya reemplazó por completo a IPv4: ambas conviven."],
      ejer: [["¿Cuántas direcciones IPv4 existen en teoría?", "2³² = 4 294 967 296, unos 4 300 millones."], ["¿En qué año entregó IANA los últimos bloques libres?", "En 2011."], ["Menciona dos soluciones al agotamiento de IPv4.", "NAT (incluido CGNAT), el mercado de direcciones y la adopción de IPv6."]],
      quiz: [
        { t: "om", p: "¿Cuántas direcciones IPv4 existen aproximadamente?", o: ["4 300", "4,3 millones", "4 300 millones", "4,3 billones"], c: 2, e: "2³² ≈ 4 300 millones." },
        { t: "om", p: "¿Qué hizo IANA en 2011?", o: ["Inventó IPv4", "Entregó los últimos bloques libres de IPv4 a los registros regionales", "Apagó internet", "Creó el wifi"], c: 1, e: "Desde entonces solo los registros regionales tenían reservas." },
        { t: "om", p: "¿Qué es el CGNAT?", o: ["Un virus", "Compartir una IP pública entre muchos clientes del proveedor", "Una IP privada", "Un tipo de cable"], c: 1, e: "Es NAT a gran escala, hecho por el proveedor." },
        { t: "vf", p: "Hoy un registro regional como LACNIC da direcciones IPv4 nuevas a cualquiera que las pida.", c: false, e: "Están agotadas; solo se dan cantidades muy pequeñas con requisitos especiales." },
        { t: "num", p: "¿Cuántas combinaciones hay con 16 bits?", r: 65536, tol: 0, e: "2¹⁶ = 65 536." }
      ],
      res: ["IPv4 tiene 2³² ≈ 4 300 millones de direcciones.", "Muchas están reservadas o se repartieron en bloques enormes.", "IANA entregó las últimas en 2011; LACNIC se agotó en 2020.", "NAT, CGNAT y el mercado de direcciones estiran IPv4.", "La solución de fondo es IPv6."]
    },
    {
      id: "4-5", t: "IPv6", d: "128 bits, formato hexadecimal y adopción actual.", min: 35,
      preg: "Si con 32 bits no alcanzan las direcciones, ¿cuántos bits pondrías para no tener nunca este problema?",
      obj: ["Describir el tamaño y el formato de las direcciones IPv6.", "Leer y abreviar una dirección IPv6.", "Explicar cómo conviven IPv4 e IPv6."],
      txt: `**IPv6** se diseñó en los años noventa para resolver el agotamiento de IPv4. Su cambio principal: las direcciones tienen **128 bits** en lugar de 32.

## Cuántas direcciones son
2¹²⁸ ≈ **340 sextillones** (un 34 seguido de 37 ceros). Es una cantidad tan grande que podrían darse miles de millones de direcciones a cada grano de arena de la Tierra. En la práctica, a una sola casa se le puede asignar un bloque con **millones de millones** de direcciones.

## El formato
Escribir 128 bits en decimal sería larguísimo, así que se usan **8 grupos de 4 cifras hexadecimales** (0–9 y a–f) separados por **dos puntos**:

\`\`\`
2001:0db8:0000:0000:0000:ff00:0042:8329
\`\`\`
Para abreviar:
1. Se pueden quitar los **ceros a la izquierda** de cada grupo: \`0db8\` → \`db8\`, \`0042\` → \`42\`.
2. Un tramo de **grupos seguidos de ceros** se puede cambiar por \`::\`, **una sola vez**.

Así, la dirección anterior queda: \`2001:db8::ff00:42:8329\`. Y la dirección de bucle local es simplemente \`::1\`.

?> \`2001:db8::/32\` es un bloque reservado para ejemplos y documentación, como los que verás en este curso.

## Otras mejoras
- **Autoconfiguración:** un aparato puede crear su propia dirección a partir del prefijo que anuncia el router.
- **Sin necesidad de NAT:** cada aparato puede tener una dirección pública propia (lo que hace aún más importante el **cortafuegos** del router).
- **Encabezado más simple** y procesamiento más eficiente en los routers.

## ¿Ya se usa?
Sí, y cada vez más. Según las mediciones de Google, más del **45 %** de los usuarios que llegan a sus servicios lo hacen por IPv6 {dato} (Google, estadísticas de IPv6, 2025), con grandes diferencias entre países y proveedores. Muchos celulares en redes 4G y 5G ya usan IPv6.

## Doble pila: conviven las dos
IPv4 e IPv6 **no son compatibles directamente**: un aparato que solo habla IPv4 no entiende IPv6. Por eso hoy casi todos los aparatos tienen **doble pila** (*dual stack*): hablan ambos y usan IPv6 cuando el otro lado también lo tiene. La transición completa llevará muchos años más.`,
      ej: { tit: "Abreviar paso a paso", txt: `Dirección completa: \`fe80:0000:0000:0000:0204:61ff:fe9d:f156\`
1. Quitar ceros a la izquierda: \`fe80:0:0:0:204:61ff:fe9d:f156\`
2. Cambiar los tres grupos de ceros seguidos por \`::\`: **\`fe80::204:61ff:fe9d:f156\`**

Empieza con \`fe80\`: es una dirección de **enlace local**. Compruébalo en la herramienta H4.` },
      herr: "H4",
      vida: "En los detalles de la red wifi de tu celular, busca si aparece una «dirección IPv6». Si empieza con 2 o 3, tu proveedor ya te da IPv6 público.",
      err: ["Usar «::» dos veces en una misma dirección: es ambiguo y no se permite.", "Pensar que IPv6 es más rápido por sí mismo: la mejora principal es la cantidad de direcciones.", "Creer que IPv6 eliminó a IPv4: conviven con doble pila."],
      ejer: [["¿Cuántos bits tiene una dirección IPv6?", "128 bits."], ["Abrevia 2001:0db8:0000:0000:0000:0000:0000:0001.", "2001:db8::1"], ["¿Por qué un aparato necesita doble pila hoy?", "Porque IPv4 e IPv6 no son compatibles entre sí y todavía hay muchos servicios solo con IPv4."]],
      quiz: [
        { t: "om", p: "¿Cuántos bits tiene una dirección IPv6?", o: ["32", "64", "128", "1 024"], c: 2, e: "128 bits." },
        { t: "om", p: "¿Cuál es la forma abreviada correcta de la dirección de bucle local en IPv6?", o: ["127.0.0.1", "::1", "1::", "0.0.0.1"], c: 1, e: "::1 equivale a siete grupos de ceros y un 1." },
        { t: "vf", p: "En una dirección IPv6 se puede usar «::» varias veces.", c: false, e: "Solo una vez; si no, no se sabría cuántos ceros hay en cada lugar." },
        { t: "om", p: "¿Qué significa que un aparato tenga «doble pila»?", o: ["Que tiene dos baterías", "Que habla IPv4 e IPv6", "Que tiene dos routers", "Que tiene dos pantallas"], c: 1, e: "Puede comunicarse con ambos tipos de red." },
        { t: "om", p: "¿Qué cifras se usan para escribir IPv6?", o: ["Solo 0 y 1", "Decimales del 0 al 255", "Hexadecimales (0–9 y a–f)", "Letras de la a a la z"], c: 2, e: "8 grupos de 4 cifras hexadecimales." }
      ],
      res: ["IPv6 usa 128 bits: unos 340 sextillones de direcciones.", "Se escribe en 8 grupos hexadecimales separados por «:».", "Se abrevia quitando ceros a la izquierda y con un solo «::».", "Más del 45 % de los usuarios de Google ya llega por IPv6.", "IPv4 e IPv6 conviven con doble pila."]
    },
    {
      id: "4-6", t: "IP pública, privada y NAT", d: "192.168.x.x y cómo tu casa comparte una sola IP pública.", min: 40,
      preg: "En tu casa hay diez aparatos conectados, pero las páginas de «¿cuál es mi IP?» muestran el mismo número en todos. ¿Cómo es posible?",
      obj: ["Distinguir direcciones IP públicas y privadas.", "Reconocer los rangos privados.", "Explicar cómo funciona el NAT del router."],
      txt: `## Públicas y privadas
- Una **IP pública** es **única en todo internet**. Cualquier router del mundo sabe cómo llegar a ella. La asigna tu proveedor.
- Una **IP privada** solo vale **dentro de una red local** (tu casa, tu escuela). Millones de redes usan las mismas direcciones privadas, y no pasa nada porque nunca salen a internet tal cual.

Los rangos privados de IPv4 son:
| Rango | Ejemplo típico |
|---|---|
| \`10.0.0.0\` a \`10.255.255.255\` | empresas grandes |
| \`172.16.0.0\` a \`172.31.255.255\` | empresas medianas |
| \`192.168.0.0\` a \`192.168.255.255\` | **casas** (192.168.0.x o 192.168.1.x) |

## NAT: el router como recepcionista
Tu router hace **NAT** (traducción de direcciones de red). Imagina un edificio de oficinas con **una sola dirección postal** y una **recepción**:
1. Tu celular (\`192.168.1.23\`) quiere abrir una página. Envía el paquete al router.
2. El router **cambia** la dirección de origen privada por la **IP pública** de tu casa y anota en una tabla: «la conversación que sale por el **puerto 40123** es del celular».
3. El servidor responde a la IP pública, puerto 40123.
4. El router mira su tabla, ve que corresponde al celular y le **reenvía** la respuesta a \`192.168.1.23\`.

!!dia casa

Así, todos tus aparatos salen a internet con **la misma IP pública**, y el router lleva la cuenta de qué respuesta es de quién.

## Un efecto secundario útil
Como desde afuera solo se ve la IP pública, **nadie puede iniciar una conexión** hacia un aparato de tu casa a menos que el router tenga una regla para eso. Esto da cierta **protección**: las conexiones entrantes no solicitadas se descartan. Pero no es un sustituto de las actualizaciones ni del cortafuegos.

## Cuando necesitas que entren
Si quieres tener un servidor de juegos o ver tu cámara desde fuera, se configura un **reenvío de puertos** (*port forwarding*): «todo lo que llegue al puerto 25565 mándalo a la consola». Hazlo solo si sabes lo que haces: abre una puerta hacia ese aparato (lección 10.8).

## Y en IPv6
Con IPv6 hay tantas direcciones que cada aparato puede tener una **pública propia**, sin NAT. La protección la da el **cortafuegos** del router, que por defecto bloquea las conexiones entrantes.`,
      ej: { tit: "La tabla del router", txt: `| Aparato (IP privada:puerto) | Sale como (IP pública:puerto) | Destino |
|---|---|---|
| 192.168.1.23:51000 | 203.0.113.7:40123 | servidor de video:443 |
| 192.168.1.40:51000 | 203.0.113.7:40124 | servidor de correo:993 |
| 192.168.1.40:51001 | 203.0.113.7:40125 | servidor de juego:3074 |

Dos aparatos pueden usar el mismo puerto interno (51000): el router los distingue por el puerto público que les asigna.` },
      sim: "S8",
      herr: "H4",
      vida: "Busca la dirección de tu router (suele ser 192.168.0.1 o 192.168.1.1; aparece como «puerta de enlace» en los detalles del wifi). Si administras el router, ahí verás la lista de aparatos conectados y sus IP privadas.",
      err: ["Pensar que tu IP privada (192.168.x.x) es la que ve una página web: ve la pública.", "Creer que dos casas no pueden usar la misma IP privada: millones de redes usan 192.168.1.x.", "Abrir puertos en el router «para que funcione mejor» sin saber qué se expone."],
      ejer: [["¿Cuál de estas es privada: 172.20.1.5 o 172.40.1.5?", "172.20.1.5 (el rango privado es de 172.16 a 172.31)."], ["¿Qué guarda el router en su tabla de NAT?", "Qué conversación (puerto público) corresponde a qué aparato interno (IP privada y puerto)."], ["¿Por qué el NAT da cierta protección?", "Porque desde internet no se puede iniciar una conexión a un aparato interno si no hay una regla que lo permita."]],
      quiz: [
        { t: "om", p: "¿Cuál es un rango de direcciones privadas?", o: ["8.8.8.0 – 8.8.8.255", "192.168.0.0 – 192.168.255.255", "200.0.0.0 – 200.255.255.255", "1.1.1.0 – 1.1.1.255"], c: 1, e: "192.168.x.x es el rango privado típico de las casas." },
        { t: "om", p: "¿Qué hace el NAT?", o: ["Cifra las contraseñas", "Cambia las IP privadas por la IP pública al salir y reparte las respuestas", "Aumenta los megas", "Bloquea todos los sitios"], c: 1, e: "Es la recepción del edificio." },
        { t: "vf", p: "Una página web ve la IP privada de tu celular (192.168.x.x).", c: false, e: "Ve la IP pública de tu casa." },
        { t: "om", p: "¿Para qué sirve el reenvío de puertos?", o: ["Para que conexiones de afuera lleguen a un aparato interno", "Para borrar el historial", "Para cambiar de proveedor", "Para cargar el celular"], c: 0, e: "Abre una puerta específica hacia un aparato de tu red." },
        { t: "om", p: "¿Cuál de estas IP es pública?", o: ["10.1.2.3", "192.168.100.1", "172.16.5.5", "8.8.8.8"], c: 3, e: "8.8.8.8 es un servidor público de DNS." }
      ],
      res: ["IP pública: única en internet; IP privada: solo dentro de una red local.", "Rangos privados: 10.x, 172.16–31.x y 192.168.x.", "El NAT del router hace que todos salgan con la IP pública.", "Lleva una tabla para repartir las respuestas.", "Bloquea conexiones entrantes no solicitadas; con IPv6, lo hace el cortafuegos."]
    },
    {
      id: "4-7", e: true, t: "Routers y enrutamiento", d: "Tablas de rutas, saltos y rutas alternativas.", min: 40,
      preg: "Un paquete sale de tu casa hacia un servidor en otro continente. Nadie le dio un mapa. ¿Cómo encuentra el camino?",
      obj: ["Explicar qué hace un router.", "Describir una tabla de rutas y la elección del siguiente salto.", "Explicar cómo se adaptan las rutas cuando falla un enlace."],
      txt: `Un **router** (enrutador) es un aparato que conecta **varias redes** y decide, para cada paquete, **por cuál de sus salidas** enviarlo. No conoce el camino completo: solo sabe cuál es el **siguiente salto** más conveniente. Es como un cartero que, al recibir una carta, solo decide a qué oficina mandarla después.

## La tabla de rutas
Cada router tiene una **tabla de rutas**: una lista de destinos (redes) y por qué salida enviarlos. Un ejemplo simplificado:

| Destino (red) | Enviar por | Siguiente salto |
|---|---|---|
| \`192.168.1.0/24\` | wifi y puertos de la casa | entrega directa |
| \`10.20.0.0/16\` | fibra 1 | router de la ciudad A |
| \`0.0.0.0/0\` (todo lo demás) | fibra al proveedor | router del proveedor |

La última línea es la **ruta por defecto**: «si no sé a dónde va, mándalo al proveedor». El router de tu casa casi solo tiene esa. Los routers grandes de internet tienen tablas con **más de un millón** de rutas {dato} (estadísticas de tablas BGP, 2025).

## La regla del prefijo más largo
Si un destino coincide con varias filas, el router elige la **más específica** (la que tiene más bits de red). Es como preferir «calle Hidalgo 45, Guadalajara» antes que «Jalisco».

## ¿Cómo aprenden las rutas?
Los routers **conversan entre sí** con **protocolos de enrutamiento**: se avisan qué redes pueden alcanzar y a qué costo. Dentro de una empresa o proveedor se usan protocolos como OSPF; entre las distintas redes de internet se usa **BGP** (lección 5.8).

## Cuando algo falla
Si un enlace se corta, los routers vecinos lo notan y **se avisan**. En segundos (o minutos, en los casos difíciles) recalculan y los paquetes empiezan a ir **por otro camino**. Mientras tanto se pueden perder algunos paquetes, que TCP reenvía.

## Velocidad de los routers
Los routers de los proveedores y de los centros de datos son máquinas especializadas que reenvían **cientos de millones de paquetes por segundo**. Para eso tienen chips diseñados solo para buscar en la tabla de rutas a toda velocidad.

> Ningún router conoce todo el camino. Cada uno hace una pequeña parte, y el paquete llega.`,
      ej: { tit: "Un paquete de México a Madrid, salto a salto (simplificado)", txt: `1. **Router de tu casa:** «no es de mi red» → ruta por defecto → proveedor.
2. **Router del proveedor en tu ciudad:** «España» → hacia el router de salida internacional.
3. **Router de salida (por ejemplo, en Miami o Nueva York):** → por un cable submarino hacia Europa.
4. **Router en Europa (Lisboa o Marsella):** → hacia la red del proveedor español.
5. **Router del proveedor en Madrid:** → hacia el centro de datos.
6. **Router del centro de datos:** → al servidor.

Cada uno solo decidió el siguiente paso.` },
      sim: "S4",
      vida: "Si una página carga lento solo desde tu casa pero rápido desde los datos móviles, a veces es porque la ruta de tu proveedor hacia ese servidor está congestionada.",
      err: ["Pensar que el router de tu casa conoce el camino a todos los sitios: solo envía todo al proveedor.", "Creer que la ruta siempre es la más corta en kilómetros: depende de acuerdos entre redes, costos y congestión.", "Confundir router con módem: el módem convierte la señal; el router dirige paquetes entre redes."],
      ejer: [["¿Qué es la ruta por defecto?", "La regla «todo lo que no sé dónde va, mándalo a este siguiente salto» (normalmente el proveedor)."], ["Si un destino coincide con 10.0.0.0/8 y con 10.20.0.0/16, ¿cuál elige el router?", "10.20.0.0/16, porque es el prefijo más largo (más específico)."], ["¿Qué pasa cuando se corta un enlace entre routers?", "Los routers vecinos se avisan, recalculan rutas y los paquetes toman otro camino."]],
      quiz: [
        { t: "om", p: "¿Qué decide un router para cada paquete?", o: ["Todo el camino hasta el destino", "El siguiente salto", "Su contenido", "Su contraseña"], c: 1, e: "Solo decide por dónde enviarlo a continuación." },
        { t: "om", p: "¿Qué es la ruta por defecto 0.0.0.0/0?", o: ["Una ruta que no existe", "La que se usa para todo lo que no coincide con otra ruta", "Una ruta de prueba", "La ruta a casa"], c: 1, e: "Es el «todo lo demás»." },
        { t: "om", p: "¿Qué protocolo usan las distintas redes de internet para intercambiar rutas?", o: ["HTTP", "BGP", "SMTP", "DHCP"], c: 1, e: "BGP conecta los sistemas autónomos (lección 5.8)." },
        { t: "vf", p: "Si un enlace se corta, los routers pueden recalcular y enviar los paquetes por otro camino.", c: true, e: "Es la base de la resistencia del internet." },
        { t: "om", p: "Ante dos rutas que coinciden con el destino, el router prefiere…", o: ["la más antigua", "la más específica (prefijo más largo)", "la que empieza con 0", "una al azar"], c: 1, e: "Es la regla del prefijo más largo." }
      ],
      res: ["Un router conecta redes y elige el siguiente salto de cada paquete.", "Usa una tabla de rutas; la ruta por defecto cubre «todo lo demás».", "Gana la ruta más específica (prefijo más largo).", "Los routers aprenden rutas conversando (OSPF, BGP).", "Si falla un enlace, recalculan y usan otro camino."]
    },
    {
      id: "4-8", t: "Traceroute: sigue el camino", d: "Leer una traza: saltos, tiempos y asteriscos.", min: 35,
      preg: "¿Se puede ver por qué routers pasa un paquete desde tu casa hasta un servidor? Sí, y con un truco muy ingenioso.",
      obj: ["Explicar cómo funciona traceroute usando el TTL.", "Interpretar una salida de traceroute.", "Usar traceroute para diagnosticar dónde hay retraso."],
      txt: `**Traceroute** (en Windows, \`tracert\`) es una herramienta que muestra **la lista de routers** por los que pasan los paquetes hacia un destino y cuánto tarda cada salto.

## El truco del TTL
Recuerda: cada router resta 1 al **TTL** de un paquete y, si llega a 0, lo descarta y **envía un aviso** al origen diciendo «aquí se acabó» (lección 4.2). Traceroute lo aprovecha:
1. Envía un paquete con **TTL = 1**. El primer router lo descarta y responde. Ya sabemos quién es el **salto 1** y cuánto tardó.
2. Envía otro con **TTL = 2**. Llega al segundo router, que responde. **Salto 2**.
3. Y así, aumentando el TTL, hasta llegar al destino.

Normalmente envía **tres paquetes** por salto, por eso verás tres tiempos en cada línea.

## Leer una traza
\`\`\`
 1   2 ms   1 ms   2 ms   192.168.1.1          (tu router)
 2   9 ms   8 ms  10 ms   10.120.0.1           (red del proveedor)
 3  12 ms  11 ms  12 ms   ciudad-core.isp.ejemplo
 4  31 ms  30 ms  32 ms   salida-intl.isp.ejemplo
 5   *      *      *      (no responde)
 6 118 ms 117 ms 119 ms   europa.transito.ejemplo
 7 121 ms 120 ms 122 ms   servidor.ejemplo.org
\`\`\`
- **Los tiempos** son de ida y vuelta hasta ese salto. El gran salto entre la línea 4 (31 ms) y la 6 (118 ms) delata un **cruce de océano** por cable submarino.
- **Los asteriscos** (\`*\`) no siempre son un problema: muchos routers están configurados para **no responder** a estos avisos, pero sí reenvían el tráfico. Si los saltos siguientes responden, todo va bien.
- **Los nombres** a veces dan pistas de la ciudad o del proveedor.

## Para qué sirve
- Ver **dónde** aparece el retraso: si ya es alto en el salto 1, el problema está en tu wifi o tu router; si aparece en medio, en alguna red del camino.
- Ver **cuántos saltos** hay (típicamente entre 8 y 20 hasta un sitio popular).
- Comprobar si una ruta **cambió**.

## Cómo hacerlo (opcional)
- **Windows:** abre «Símbolo del sistema» y escribe \`tracert wikipedia.org\`.
- **Mac o Linux:** abre «Terminal» y escribe \`traceroute wikipedia.org\`.
- En celulares hay apps de diagnóstico de red que lo incluyen.

?> Traceroute solo te muestra el camino de ida; el de regreso puede ser distinto.`,
      ej: { tit: "Diagnóstico con dos trazas", txt: `Desde la sala (wifi): salto 1 = **45 ms**. Desde junto al router (cable): salto 1 = **1 ms**. El resto de la traza es igual en ambos casos.

**Conclusión:** los 44 ms extra se pierden entre tu aparato y tu router: el wifi está saturado o la señal es débil. No es culpa del proveedor (M8).` },
      sim: "S4",
      vida: "Si un juego en línea va con mucho retraso, una traza te ayuda a ver si el problema está en tu casa (salto 1), en tu proveedor (saltos 2–4) o más lejos.",
      err: ["Pensar que un asterisco significa que el paquete se perdió: a menudo el router simplemente no responde a traceroute.", "Creer que el camino de vuelta es el mismo que el de ida.", "Leer los tiempos como acumulados de cada salto por separado: cada línea es la ida y vuelta completa hasta ese router."],
      ejer: [["¿Qué campo del paquete aprovecha traceroute?", "El TTL: aumenta de uno en uno para que cada router del camino responda."], ["En una traza, el tiempo pasa de 30 ms a 120 ms entre dos saltos. ¿Qué puede indicar?", "Un tramo muy largo, como un cable submarino entre continentes (o congestión en ese enlace)."], ["Si el salto 1 ya tiene 60 ms, ¿dónde está el problema probablemente?", "En tu red local: wifi débil o saturado, o el router."]],
      quiz: [
        { t: "om", p: "¿Qué muestra traceroute?", o: ["Las contraseñas guardadas", "Los routers por los que pasa un paquete y el tiempo de cada salto", "Los archivos descargados", "La batería"], c: 1, e: "Es el mapa del camino de ida." },
        { t: "om", p: "¿Cómo se llama el comando en Windows?", o: ["traceroute", "tracert", "ping-all", "route-me"], c: 1, e: "En Windows es tracert." },
        { t: "vf", p: "Un asterisco en una traza siempre significa que el internet está caído.", c: false, e: "Muchos routers no responden a estos avisos pero sí reenvían el tráfico." },
        { t: "om", p: "¿Qué hace traceroute para descubrir el segundo salto?", o: ["Envía un paquete con TTL 2", "Pregunta al DNS", "Reinicia el router", "Envía un correo"], c: 0, e: "El segundo router reduce el TTL a 0 y responde." },
        { t: "om", p: "Un salto grande en los tiempos de una traza a otro continente suele indicar…", o: ["un cruce de océano", "un virus", "un error de pantalla", "que el servidor está apagado"], c: 0, e: "Los cables submarinos agregan decenas de milisegundos." }
      ],
      res: ["Traceroute muestra los saltos hacia un destino.", "Funciona enviando paquetes con TTL 1, 2, 3…", "Cada línea muestra la ida y vuelta hasta ese router.", "Los asteriscos suelen ser routers que no responden.", "Sirve para ubicar dónde aparece el retraso."]
    },
    {
      id: "4-9", t: "Puertos: las puertas de cada servicio", d: "80, 443, 25…; IP más puerto es un socket.", min: 30,
      preg: "Un mismo servidor puede ofrecer páginas web, correo y transferencia de archivos. Si todo llega a la misma IP, ¿cómo sabe qué programa debe atender cada paquete?",
      obj: ["Explicar qué es un puerto.", "Reconocer puertos conocidos de servicios comunes.", "Definir un socket como la combinación de IP y puerto."],
      txt: `Si la dirección IP es el **edificio**, el **puerto** es el **número de departamento**. Indica **a qué programa** dentro del aparato va dirigido cada paquete. Los puertos son números del **0 al 65 535** y viajan en el encabezado de TCP o UDP.

## Puertos conocidos
Por convención, los servicios más comunes escuchan en puertos fijos (los registra la IANA):

| Puerto | Servicio |
|---|---|
| 80 | HTTP (web sin cifrar) |
| **443** | **HTTPS** (web cifrada) |
| 25 | SMTP (envío de correo entre servidores) |
| 587 | envío de correo desde tu app |
| 993 | IMAP cifrado (leer correo) |
| 53 | DNS |
| 22 | SSH (acceso remoto seguro) |
| 21 | FTP (transferencia de archivos) |
| 3389 | escritorio remoto de Windows |

Cuando escribes \`https://ejemplo.com\`, tu navegador sabe que debe ir al **puerto 443** sin que lo escribas. Si un sitio usara otro, verías \`https://ejemplo.com:8443\`.

## Puertos de origen
Tu aparato también usa un puerto en su lado de la conversación, elegido **al azar** de un rango alto (por ejemplo, 51734). Así tu navegador puede tener **muchas conversaciones a la vez** con el mismo servidor: cada una con su propio puerto de origen.

## Socket: la dirección completa de una conversación
La combinación **IP + puerto** se llama **socket**. Una conexión queda identificada por cuatro datos: IP de origen, puerto de origen, IP de destino y puerto de destino. Por ejemplo:

\`\`\`
192.168.1.23:51734  →  198.51.100.7:443
\`\`\`
Gracias a esos cuatro datos, tu aparato y el servidor nunca mezclan las respuestas de una pestaña con las de otra.

## Puertos y seguridad
Un puerto **abierto** es un programa esperando conexiones. Cada puerto abierto es una puerta posible para un atacante si el programa tiene fallas. Por eso:
- Los aparatos y servidores solo deben tener abiertos los puertos **necesarios**.
- El **cortafuegos** (*firewall*) bloquea los puertos que no deben recibir conexiones.
- Los atacantes usan programas que **escanean** puertos en millones de direcciones buscando servicios vulnerables (lección 20.6). Escanear redes ajenas sin permiso es ilegal en muchos países.`,
      ej: { tit: "Tres pestañas, un servidor", txt: `Abres tres pestañas del mismo sitio. Tu navegador crea tres conexiones:
- \`192.168.1.23:51734 → 198.51.100.7:443\`
- \`192.168.1.23:51735 → 198.51.100.7:443\`
- \`192.168.1.23:51736 → 198.51.100.7:443\`

El destino es igual; lo que cambia es el **puerto de origen**. Así cada respuesta vuelve a su pestaña.` },
      vida: "Si algún tutorial te pide «abrir el puerto 3389» o «desactivar el firewall» para que algo funcione, desconfía: esos pasos se usan mucho en estafas de falso soporte técnico (lección 21.3).",
      err: ["Pensar que el puerto es algo físico, como el puerto USB: aquí es solo un número.", "Creer que cambiar un servicio a otro puerto lo hace seguro: solo lo esconde un poco.", "Abrir puertos o desactivar el cortafuegos por recomendación de desconocidos."],
      ejer: [["¿Qué puerto usa HTTPS?", "El 443."], ["¿Qué cuatro datos identifican una conexión?", "IP de origen, puerto de origen, IP de destino y puerto de destino."], ["¿Por qué conviene tener abiertos solo los puertos necesarios?", "Porque cada puerto abierto es un programa que podría tener fallas aprovechables por atacantes."]],
      quiz: [
        { t: "om", p: "Si la IP es el edificio, ¿qué es el puerto?", o: ["La calle", "El número de departamento: el programa que atiende", "El cartero", "El código postal del país"], c: 1, e: "El puerto indica qué programa recibe el paquete." },
        { t: "om", p: "¿Qué puerto usa el DNS?", o: ["22", "53", "80", "443"], c: 1, e: "El DNS usa el puerto 53." },
        { t: "num", p: "¿Cuál es el número de puerto más alto posible?", r: 65535, tol: 0, e: "Los puertos van del 0 al 65 535 (16 bits)." },
        { t: "om", p: "¿Qué es un socket?", o: ["Un enchufe de pared", "La combinación de IP y puerto", "Un tipo de virus", "Una contraseña"], c: 1, e: "IP + puerto identifican un extremo de la conversación." },
        { t: "vf", p: "Tener muchos puertos abiertos sin necesidad aumenta el riesgo de ataques.", c: true, e: "Cada puerto abierto es un programa expuesto." }
      ],
      res: ["El puerto indica qué programa atiende el paquete (0–65 535).", "Puertos conocidos: 80 HTTP, 443 HTTPS, 53 DNS, 25 SMTP, 22 SSH.", "Tu aparato usa puertos de origen al azar para cada conexión.", "IP + puerto = socket; cuatro datos identifican una conexión.", "Solo deben abrirse los puertos necesarios; el cortafuegos bloquea el resto."]
    }
  ]
});
