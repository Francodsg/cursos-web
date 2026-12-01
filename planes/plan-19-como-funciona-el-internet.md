# Plan del sitio 19: curso web «Cómo funciona el internet y la nube»

> **Estado: construido.** El sitio está en `sitios/como-funciona-el-internet/` (28 módulos, 222 lecciones, 140 h 25 min de lecciones y quizzes + 8 exámenes de nivel = ≈ 144 h 25 min). Solo en español.

## Contexto

Curso extenso que explica desde cero cómo funciona el internet y la nube, con el patrón de los cursos anteriores (en especial el sitio 10, «Cómo funciona la electricidad»): página única con rutas `#/…`, datos en archivos `.js` (uno por módulo, registrado con `registrarModulo`), textos de la interfaz en `datos/interfaz.js`, progreso en `localStorage` con versión y modo en memoria, buscador propio sin acentos y con sinónimos, quizzes por lección, por módulo, exámenes de nivel y examen final, tema claro/oscuro, barra inferior en el celular y pruebas automáticas. Funciona con doble clic en `index.html`, sin servidor ni internet.

## 0. Decisiones

| Tema | Decisión |
|---|---|
| Público | Hispanohablantes desde 13–14 años, sin conocimientos previos; útil para adultos, docentes y personas que empiezan en tecnología. |
| Matemáticas | Solo aritmética: binario, bits/bytes, Mbps ↔ MB/s, tiempo = tamaño / velocidad, latencia por distancia. |
| Formato | Coma decimal (2,5 GB). Las herramientas aceptan coma o punto. |
| Terminología | «el internet» y «la web» (aclarando que no son lo mismo). Sinónimos en el buscador: wifi/wi-fi, celular/móvil, enrutador/router, nube/cloud, contraseña/clave, correo/e-mail, liga/enlace. Términos en inglés comunes (router, streaming, phishing, hosting) con su explicación. |
| Cifras que cambian | Con año y fuente y la etiqueta «dato que cambia». Sin precios reales: moneda genérica «$». |
| Marcas | Se mencionan como ejemplos, sin publicidad; en simulaciones y ejercicios, todas las empresas y dominios son ficticios (`.ejemplo`). |
| Ciberseguridad | 100 % defensiva. Regla del curso: «solo se prueba en lo tuyo y con permiso». Mensajes de phishing ficticios. |
| Sin conexión | Todas las redes, DNS, correos y servidores son simulaciones. Las prácticas reales (prueba de velocidad, `tracert`, herramientas de desarrollador) son actividades opcionales en el equipo del estudiante. |
| Texto | Texto completo en cada lección. |

## 1. Estructura

### 1.1 Niveles

| Nivel | Nombre | Módulos |
|---|---|---|
| 0 | Bienvenida | M0 |
| 1 | Las bases del internet | M1–M3 |
| 2 | Cómo viajan los datos | M4–M7 |
| 3 | Conectarte: wifi y redes móviles | M8–M9 |
| 4 | Servidores, centros de datos y la nube | M10–M13 |
| 5 | Los servicios por dentro: correo, redes sociales y streaming | M14–M16 |
| 6 | Cómo funciona una página web | M17–M19 |
| 7 | Ciberseguridad básica | M20–M23 |
| 8 | El futuro del internet y proyecto final | M24–M27 |

### 1.2 Plantilla de cada lección

Pregunta inicial · objetivos · explicación con diagramas, tablas y analogías · ejemplo real o resuelto · práctica (simulación, herramienta o actividad) · en tu vida diaria · mitos y errores frecuentes · ejercicios con solución · mini-quiz de 5 preguntas · resumen en 5 puntos. ★ = lección esencial (ruta exprés). Los proyectos (18.10, 23.8, 27.2–27.5) incluyen rúbrica de 4 criterios × 4 niveles que se guarda en el progreso.

### 1.3 Rutas

Completa (M0 → M27), exprés (solo ★), temáticas («Usuario seguro», «Cómo viajan los datos», «La nube y los servidores», «Haz tu página web», «Por dentro de las apps») y modo libre.

## 2. Evaluaciones

- Mini-quiz de 5 preguntas en cada lección (1 110 preguntas).
- Quiz de módulo (15–30 preguntas al azar del banco de lecciones más preguntas propias del módulo), 70 %. M21 y M23 tienen **preguntas críticas** que deben acertarse todas.
- Exámenes de nivel N1–N8: 20 preguntas, 30 min, 70 %.
- Examen final: 50 preguntas, 60 min, 75 %; certificado imprimible.
- Tipos: opción múltiple, verdadero/falso, numérica con valores al azar, ordenar pasos, relacionar columnas.

## 3. Simulaciones (30, sin red real)

S1 Red de redes · S2 Texto e imagen a bits · S3 Ancho de banda contra latencia · S4 Viaje de un paquete · S5 Paquetes perdidos y desordenados · S6 Encapsular por capas · S7 TCP contra UDP · S8 Router de casa: DHCP y NAT · S9 Resolución DNS · S10 Fibra óptica · S11 Mapa esquemático de cables submarinos · S12 Cobertura wifi · S13 Celdas y traspaso 4G/5G · S14 Balanceador de carga · S15 Centro de datos · S16 Sincronización y conflictos · S17 ¿Quién administra qué? (IaaS/PaaS/SaaS) · S18 Viaje de un correo y filtro de spam · S19 Algoritmo del feed · S20 Streaming adaptativo · S21 Cascada de carga de una página · S22 Editor en vivo HTML/CSS/JS con 27 retos · S23 Dominio, DNS y hosting · S24 Propagación de un gusano · S25 ¿Real o engaño? (30 mensajes ficticios) · S26 Medidor de contraseñas · S27 Cifrado César y clave pública · S28 Casa inteligente · S29 Clasificador de spam que aprende · S30 Órbitas GEO contra LEO.

## 4. Herramientas (13, funciones puras probadas)

H1 Conversor de unidades · H2 Tiempo de descarga y subida · H3 Consumo del plan de datos · H4 Analizador de direcciones IP · H5 Latencia por distancia · H6 Ancho de banda de la casa · H7 Disponibilidad y tiempo de caída · H8 Espacio y costo de respaldos · H9 Servidor propio contra nube · H10 Analizador de URL · H11 Generador de frases de contraseña · H12 Mi plan de seguridad · H13 Huella de carbono digital.

## 5. Secciones extra

Glosario (273 términos con sinónimos y lección), 17 personajes, línea de tiempo (60 hitos), 32 mitos y verdades, «El viaje de un clic», «Qué hacer si te estafaron», insignias, certificados.

## 6. Estructura técnica

HTML + CSS + JavaScript sin frameworks ni CDN. Rutas con `#`. Progreso en `localStorage` (`internet-progreso-v1`, tema en `internet-tema`) con exportar/importar. Buscador con sinónimos y tolerancia a errores. Diseño móvil primero (sin desplazamiento horizontal a 390 px), modo claro/oscuro, accesibilidad (teclado, «saltar al contenido», `aria-live`, movimiento reducido). El editor en vivo usa un `iframe` con `sandbox="allow-scripts"` y `srcdoc`: el código del estudiante no puede leer la página del curso ni su almacenamiento; los retos se comprueban dentro de la vista previa y se comunican por `postMessage`.

Archivos principales: `index.html`, `estilos.css`, `js/` (app, progreso, buscador, quizzes, herramientas, diagramas, sims-base, sim-redes, sim-infra, sim-servicios, sim-seguridad, editor), `datos/` (interfaz, curso, modulo-00 … modulo-27, glosario, personajes, linea-de-tiempo, mitos, phishing, retos-web, extras) y `pruebas/`.

## 7. Verificación

Desde `sitios/como-funciona-el-internet/`:

1. `node pruebas/pruebas-herramientas.js` — casos de control de H1–H13.
2. `node pruebas/pruebas-datos.js` — 28 módulos, 222 lecciones, 140 h 25 min, preguntas válidas, enlaces internos y del glosario, simulaciones y herramientas citadas.
3. `node pruebas/revisar-idioma.js` — sin textos en inglés fuera de la lista de términos técnicos.
4. `node pruebas/pruebas-navegador.js` — Playwright: rutas sin errores, celular y PC, tema, progreso, buscador, quizzes, las 30 simulaciones, herramientas y editor aislado.

## 8. Contenido por módulo

(Tabla generada a partir de los datos del sitio construido.)

### Nivel 0 · Bienvenida

#### M0. Bienvenida y cómo usar el curso — 1 h 05
**Objetivo:** Conocer el curso, las herramientas de la web y tu punto de partida.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 0.1 ★ | Bienvenida: el viaje de un clic | Lo que pasa en un segundo al abrir un video; mapa de niveles y rutas. | 15 |
| 0.2 | Cómo estudiar con esta web | Buscador, progreso, quizzes, modo oscuro, laboratorio y copia de tu progreso. | 15 |
| 0.3 ★ | ¿Cuánto sabes del internet? | Diagnóstico y reglas del curso: seguridad defensiva y todo se simula. | 20 |

- **Actividades:** Anota en una libreta (o en las notas del celular) 10 cosas que haces en internet en un día normal. Guárdala: la usarás en el proyecto final (M27). · Recorre la web: abre el buscador, cambia al modo oscuro, entra al laboratorio y mira tu progreso.
- **Evaluación:** Quiz diagnóstico de 10 preguntas (15 min) sin calificación: sirve para saber desde dónde empiezas y qué ruta te conviene.

### Nivel 1 · Las bases del internet

#### M1. Qué es el internet — 4 h 45
**Objetivo:** Explicar qué es una red, qué es el internet como «red de redes», diferenciarlo de la web y reconocer quién lo administra.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 1.1 ★ | El internet en tu día | Todo lo que usa internet sin que lo notes: mapas, pagos, semáforos, TV. | 30 |
| 1.2 ★ | Qué es una red | Nodos y enlaces; PAN, LAN, MAN y WAN; red de la casa, de la escuela, del país. | 35 |
| 1.3 ★ | Internet: la red de redes | Miles de redes independientes que acuerdan un idioma común. | 35 |
| 1.4 ★ | Internet y la web no son lo mismo | Internet es la infraestructura; la web es un servicio encima, como el correo o los juegos. | 30 |
| 1.5 | Clientes y servidores | Quién pide y quién responde; P2P como alternativa. | 35 |
| 1.6 | ¿Quién es el dueño del internet? | ISP, ICANN, IANA, IETF, W3C y gobiernos: la gobernanza multiactor. | 35 |
| 1.7 | La brecha digital | Quién está conectado y quién no; acceso, costo, habilidades; Latinoamérica. | 30 |
| 1.8 | El internet en números | Usuarios, datos por minuto, sitios y correos, con fuente y fecha. | 30 |

- **Actividades:** Dibuja la red de tu casa: anota todos los aparatos que se conectan (celulares, computadoras, tele, consola, bocina…) y cómo se conectan (wifi, cable, datos móviles). Marca cuál es el router. · Clasifica 15 servicios en «es la web» o «usa internet pero no es la web»: por ejemplo, Wikipedia, WhatsApp, un juego en línea, el correo en una app, una tienda en línea, una videollamada, una página de noticias… · Usa la simulación Red de redes: corta enlaces y comprueba que el mensaje busca otro camino.
- **Práctica:** S1 Red de redes
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min), al azar de las lecciones. Se aprueba con el 70 %.

#### M2. Historia del internet — 5 h 35
**Objetivo:** Narrar la evolución del internet desde el telégrafo hasta hoy y explicar por qué se diseñó como se diseñó.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 2.1 | Antes del internet | Telégrafo, teléfono, el cable trasatlántico de 1858 y las primeras computadoras. | 35 |
| 2.2 ★ | ARPANET y la conmutación de paquetes | Baran, Davies y Kleinrock; el primer mensaje «LO» de 1969. | 40 |
| 2.3 ★ | TCP/IP: nace el internet | Cerf y Kahn (1974); el «día de la bandera» del 1 de enero de 1983. | 35 |
| 2.4 | Correo, Usenet y las primeras comunidades | Ray Tomlinson y la @; los BBS; el DNS de 1983. | 30 |
| 2.5 ★ | Tim Berners-Lee y la World Wide Web | CERN, 1989–1991: HTML, HTTP, URL y la primera página. | 40 |
| 2.6 | Navegadores, buscadores y la burbuja puntocom | Mosaic, Netscape, la guerra de navegadores, Yahoo, Google y la crisis de 2000. | 35 |
| 2.7 ★ | Web 2.0, redes sociales y el teléfono inteligente | Wikipedia, YouTube, Facebook; el iPhone de 2007 y las apps. | 35 |
| 2.8 | La nube, el streaming y el internet de hoy | AWS en 2006, Netflix en streaming, 4G, la pandemia y el trabajo remoto. | 30 |
| 2.9 | El internet en Latinoamérica y en español | Primeras conexiones de la región, dominios de país y el español en la red. | 30 |

- **Actividades:** Línea de tiempo personal: ¿en qué año llegó internet a tu casa, a tu escuela, al celular de tus padres o abuelos? Ponlo junto a la línea de tiempo del curso. · Entrevista a un adulto mayor: ¿cómo se comunicaba con alguien de otra ciudad cuando era joven? ¿Cuánto tardaba una carta, cuánto costaba una llamada de larga distancia? · Lee las fichas de personajes y elige a uno: escribe en 5 líneas qué problema resolvió.
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min), con preguntas de ordenar hitos. Se aprueba con el 70 %.

#### M3. Bits, bytes y velocidad — 5 h 15
**Objetivo:** Explicar cómo toda la información se vuelve bits, calcular tamaños y tiempos de descarga y distinguir ancho de banda de latencia.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 3.1 ★ | Todo es información: bits y binario | 0 y 1, contar en binario y por qué las máquinas usan dos estados. | 40 |
| 3.2 ★ | Bytes, KB, MB, GB y TB | Tamaños típicos de mensajes, fotos, canciones y películas; kB contra KiB. | 35 |
| 3.3 | De texto, imagen y sonido a bits | ASCII y Unicode, píxeles y RGB, muestreo del sonido. | 40 |
| 3.4 | Compresión | Con y sin pérdida: ZIP, PNG, JPG, MP3 y video. | 35 |
| 3.5 ★ | Ancho de banda: Mbps no es MB/s | Bits por segundo, dividir entre 8, subida y bajada. | 40 |
| 3.6 ★ | Latencia, ping y jitter | Tiempo de ida y vuelta y por qué importa en juegos y videollamadas. | 35 |
| 3.7 | Señales: cobre, luz y ondas de radio | Cómo se representan los bits en cada medio; ruido y errores. | 35 |
| 3.8 | Mide tu conexión | Interpretar una prueba de velocidad, por qué varía y cuándo reclamar. | 30 |

- **Actividades:** Tu nombre en binario: usa la simulación Texto e imagen a bits y anota cuántos bits ocupa. · Calcula cuánto tarda en bajar una película de 4 GB con 20, 100 y 500 Mbps usando la herramienta Tiempo de descarga. · Mide tu conexión (opcional, fuera de esta web): haz una prueba de velocidad en tres lugares de tu casa y anota bajada, subida y ping. ¿Dónde es mejor y por qué?
- **Práctica:** S2 Texto e imagen a bits · S3 Ancho de banda y latencia · H1 Conversor de unidades · H2 Tiempo de descarga y subida
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min) con preguntas numéricas de valores aleatorios (binario, conversiones y tiempos de descarga). Se aprueba con el 70 %.

### Nivel 2 · Cómo viajan los datos

#### M4. Paquetes y direcciones IP — 5 h 50
**Objetivo:** Explicar por qué los datos viajan en paquetes, qué es una dirección IP (v4 y v6, pública y privada) y cómo los routers deciden el camino.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 4.1 ★ | Por qué los datos viajan en paquetes | Conmutación de circuitos contra conmutación de paquetes; el libro enviado en postales. | 35 |
| 4.2 ★ | Anatomía de un paquete | Encabezado (origen, destino, TTL) y contenido; tamaño máximo (MTU). | 35 |
| 4.3 ★ | La dirección IP | El «domicilio» de cada aparato y el formato de IPv4. | 35 |
| 4.4 | IPv4 y el fin de las direcciones | 4 300 millones de direcciones, agotamiento y reparto regional. | 35 |
| 4.5 | IPv6 | 128 bits, formato hexadecimal y adopción actual. | 35 |
| 4.6 | IP pública, privada y NAT | 192.168.x.x y cómo tu casa comparte una sola IP pública. | 40 |
| 4.7 ★ | Routers y enrutamiento | Tablas de rutas, saltos y rutas alternativas. | 40 |
| 4.8 | Traceroute: sigue el camino | Leer una traza: saltos, tiempos y asteriscos. | 35 |
| 4.9 | Puertos: las puertas de cada servicio | 80, 443, 25…; IP más puerto es un socket. | 30 |

- **Actividades:** Descubre la IP privada de tu celular y de tu computadora (Ajustes → Wifi → detalles de la red; en Windows, comando `ipconfig`; en Mac o Linux, `ip addr` o los ajustes de red). Analízala con la herramienta H4. · Sigue un camino real (opcional): en una computadora ejecuta `tracert wikipedia.org` (Windows) o `traceroute wikipedia.org` (Mac y Linux) y cuenta los saltos. Compáralo con la simulación S4. · En la simulación S8, conecta cuatro aparatos y observa cómo comparten una sola IP pública.
- **Práctica:** S4 Viaje de un paquete · S5 Paquetes perdidos y desordenados · S8 Router de casa: DHCP y NAT · H4 Analizador de direcciones IP
- **Evaluación:** Quiz de módulo de 20 preguntas (30 min), con preguntas numéricas sobre direcciones. Se aprueba con el 70 %.

#### M5. Protocolos y capas — 5 h 50
**Objetivo:** Explicar qué es un protocolo, el modelo de capas y el papel de TCP, UDP, HTTP, HTTPS y BGP.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 5.1 ★ | Qué es un protocolo | Reglas acordadas: el ejemplo de una llamada telefónica. | 30 |
| 5.2 ★ | Las capas de red | Modelo TCP/IP de 4 capas y OSI de 7 como mapa; encapsular es meter sobres dentro de sobres. | 40 |
| 5.3 ★ | TCP: entrega confiable | Saludo de tres vías, acuses de recibo, reenvío y control de congestión. | 40 |
| 5.4 | UDP: rápido y sin garantías | Videollamadas, juegos y DNS: cuándo conviene perder datos. | 30 |
| 5.5 ★ | HTTP: el idioma de la web | Petición y respuesta, métodos GET y POST, encabezados y códigos. | 40 |
| 5.6 ★ | HTTPS y TLS: el candado | Qué protege y qué no; certificados; por qué «candado» no significa «sitio confiable». | 40 |
| 5.7 | Otros protocolos | DHCP, ARP, FTP, SSH, NTP y QUIC/HTTP/3. | 35 |
| 5.8 | BGP: cómo se ponen de acuerdo las redes | Sistemas autónomos y caídas famosas por errores de BGP. | 35 |
| 5.9 | Estándares abiertos | La IETF y los RFC, el W3C; por qué nadie paga por usar TCP/IP. | 30 |

- **Actividades:** El saludo TCP con tarjetas: con dos compañeros (o tú solo con tres tarjetas) representa SYN, SYN-ACK y ACK, y luego envía un «mensaje» en tres tarjetas numeradas. Pierde una a propósito: ¿cómo se da cuenta el receptor? · Revisa el candado en 5 sitios que uses: toca el ícono junto a la dirección y mira a nombre de quién está el certificado y quién lo emitió. · En la simulación S7, compara TCP y UDP con 20 % de pérdida: ¿cuál termina antes y cuál entrega todo?
- **Práctica:** S6 Encapsular por capas · S7 TCP contra UDP
- **Evaluación:** Quiz de módulo de 20 preguntas (30 min), con preguntas de ordenar capas y pasos del saludo TCP. Se aprueba con el 70 %.

#### M6. El DNS: la agenda del internet — 4 h 25
**Objetivo:** Explicar cómo un nombre de dominio se convierte en una dirección IP y por qué el DNS es crítico.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 6.1 ★ | El problema de los nombres | Recordar números es difícil; el archivo HOSTS original. | 30 |
| 6.2 ★ | Qué es el DNS | Una base de datos distribuida y jerárquica. | 35 |
| 6.3 ★ | Cómo se resuelve un nombre paso a paso | Resolutor, raíz, TLD y autoritativo; consultas recursivas e iterativas. | 40 |
| 6.4 | Servidores raíz, TLD y autoritativos | Las 13 identidades raíz y sus copias; .com, .mx, .org. | 35 |
| 6.5 | Tipos de registros | A, AAAA, CNAME, MX, TXT y NS. | 35 |
| 6.6 | Caché, TTL y propagación | Por qué un cambio de DNS tarda en verse. | 30 |
| 6.7 | Ataques y privacidad del DNS | Suplantación, secuestro, DNSSEC y DNS cifrado (DoH y DoT). | 35 |

- **Actividades:** Completa la cadena de resolución de tres dominios inventados (por ejemplo, `tienda.ejemplo.mx`): ¿a qué servidores pregunta el resolutor y qué responde cada uno? Comprueba con la simulación S9. · Consulta un dominio real (opcional): en una computadora ejecuta `nslookup wikipedia.org` y anota la IP que responde. Vuelve a hacerlo: ¿la respuesta llegó más rápido? (Pista: caché.) · Revisa en los ajustes de wifi de tu celular qué servidor DNS usas.
- **Práctica:** S9 Resolución DNS paso a paso
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min), con preguntas de ordenar los pasos de una resolución. Se aprueba con el 70 %.

#### M7. El internet es físico: fibra, cables submarinos y proveedores — 5 h 40
**Objetivo:** Describir la infraestructura física del internet: fibra óptica, cables submarinos, proveedores, puntos de intercambio, última milla y CDN.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 7.1 ★ | El internet es físico | La nube está en la tierra (y bajo el mar): un recorrido de tu celular al servidor. | 30 |
| 7.2 ★ | La fibra óptica | Luz por un hilo de vidrio; reflexión total interna; Charles Kao. | 40 |
| 7.3 ★ | Cables submarinos | Cuántos hay, qué llevan y cómo son por dentro. | 40 |
| 7.4 | Cómo se tiende y repara un cable submarino | Barcos cableros, estaciones de aterrizaje y cortes por anclas y sismos. | 35 |
| 7.5 ★ | Proveedores de internet (ISP) | Niveles 1, 2 y 3; tránsito y peering. | 35 |
| 7.6 | Puntos de intercambio (IXP) | Dónde se conectan las redes; IXP de la región. | 30 |
| 7.7 | La última milla | ADSL, cable coaxial, fibra al hogar (FTTH) y radioenlaces. | 35 |
| 7.8 | CDN: el contenido cerca de ti | Copias en servidores locales; por qué los videos populares cargan rápido. | 35 |
| 7.9 | Cuando se corta un cable | Redundancia, rutas alternativas y casos reales de cortes. | 30 |

- **Actividades:** Experimento casero 🟢 (con un adulto): en un cuarto oscuro, haz un agujero en una botella de plástico transparente con agua y apunta una linterna desde el otro lado: verás que la luz «sigue» el chorro de agua al caer. Es la reflexión total interna, el mismo principio de la fibra óptica. Seca bien todo y no uses aparatos conectados a la corriente cerca del agua. · Traza el camino probable de tus datos hasta un servidor en otro continente: tu casa → proveedor → ciudad de salida → cable submarino → país de destino. Calcula la latencia mínima con la herramienta H5. · En el mapa de cables, corta dos rutas y observa qué regiones quedan más expuestas.
- **Práctica:** S10 Fibra óptica · S11 Mapa de cables submarinos · H5 Latencia por distancia
- **Evaluación:** Quiz de módulo de 20 preguntas (30 min), con preguntas numéricas de latencia por distancia. Al terminar el módulo, presenta el examen del Nivel 2. Se aprueba con el 70 %.

### Nivel 3 · Conectarte: wifi y redes móviles

#### M8. Tu red en casa: módem, router y wifi — 5 h 35
**Objetivo:** Distinguir módem, router y punto de acceso; explicar el wifi; mejorar la cobertura; calcular el ancho de banda necesario y proteger el router.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 8.1 ★ | Módem, router y punto de acceso | Qué hace cada uno y el aparato «todo en uno» del proveedor. | 35 |
| 8.2 ★ | Qué es el wifi | Ondas de radio, nombre de la red, canales; Hedy Lamarr y el espectro ensanchado. | 35 |
| 8.3 | Bandas de 2,4, 5 y 6 GHz | Alcance contra velocidad; cuál elegir. | 35 |
| 8.4 | Generaciones de wifi | Wifi 4, 5, 6, 6E y 7: qué cambia en la práctica. | 30 |
| 8.5 ★ | Cobertura e interferencias | Paredes, espejos, microondas; dónde poner el router. | 35 |
| 8.6 | Repetidores y redes malla | Cuándo sirven y cuándo empeoran las cosas. | 30 |
| 8.7 | Cable Ethernet o wifi | Estabilidad, latencia y categorías de cable. | 30 |
| 8.8 ★ | Ancho de banda en casa: cuánto necesitas | Personas por usos simultáneos; compartir la conexión. | 35 |
| 8.9 ★ | Configura y protege tu router | Contraseña de administración, WPA2/WPA3, red de invitados, firmware y DHCP. | 40 |

- **Actividades:** Mapa de cobertura wifi de tu casa: dibuja el plano, marca el router y haz una prueba de velocidad (o mira las barras de señal) en cada cuarto. Anota bajada y ping. ¿Dónde es peor y qué hay en medio (paredes, espejos, cocina)? · Lista de revisión del router (solo mirar, sin cambiar nada sin permiso de quien lo administra): ¿la red usa WPA2 o WPA3? ¿Hay red de invitados? ¿La contraseña de administración sigue siendo la de fábrica? Usa la lección 8.9. · Calcula con la herramienta H6 cuántos Mbps necesita tu casa en el peor momento del día.
- **Práctica:** S12 Cobertura wifi · S8 Router de casa: DHCP y NAT · H6 Ancho de banda que necesita tu casa
- **Evaluación:** Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %.

#### M9. Redes móviles: de 1G a 5G — 4 h 50
**Objetivo:** Explicar cómo funciona una red celular, comparar las generaciones y entender el consumo de datos móviles.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 9.1 ★ | Cómo funciona una red celular | Celdas, antenas, traspaso, la SIM y la eSIM. | 35 |
| 9.2 | De 1G a 3G | Voz analógica, SMS y los primeros datos. | 30 |
| 9.3 ★ | 4G LTE | Todo es IP, velocidades reales y VoLTE. | 35 |
| 9.4 ★ | 5G: qué cambia de verdad | Bandas baja, media y milimétrica; latencia; usos industriales. | 40 |
| 9.5 | Espectro y antenas | Frecuencias, licitaciones y por qué más alta significa menos alcance. | 35 |
| 9.6 | Datos móviles: planes y consumo | GB por hora de video, música y mapas; roaming y compartir datos. | 30 |
| 9.7 | Mitos y salud | Radiación no ionizante: qué dicen la OMS y los estudios. | 30 |
| 9.8 | Bluetooth, NFC y otras redes | Corto alcance, pagos sin contacto y LoRa. | 30 |

- **Actividades:** Revisa tu consumo: en los ajustes de tu celular busca «uso de datos móviles» y anota las tres apps que más gastaron el último mes. Calcula con la herramienta H3 si tu plan te alcanza. · Compara redes (opcional): haz una prueba de velocidad con datos móviles en dos lugares distintos (por ejemplo, en la calle y dentro de un edificio) y anota si dice 4G, 5G o LTE. · En la simulación S13, camina por la calle con 4G y con 5G milimétrico: ¿cuántas antenas necesita cada uno?
- **Práctica:** S13 Celdas y traspaso (4G y 5G) · H3 Consumo del plan de datos
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min). Al terminar, presenta el examen del Nivel 3. Se aprueba con el 70 %.

### Nivel 4 · Servidores, centros de datos y la nube

#### M10. Qué es un servidor — 5 h 00
**Objetivo:** Explicar qué es un servidor, sus tipos y cómo los servicios crecen para atender a millones de personas.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 10.1 ★ | Qué es un servidor | Una computadora que «sirve»: hardware y programa. | 35 |
| 10.2 ★ | Por dentro de un servidor | Procesadores, memoria, discos, fuentes redundantes y formato de rack. | 35 |
| 10.3 | Sistemas operativos de servidor | Linux y Windows Server; por qué casi todo internet corre en Linux. | 30 |
| 10.4 ★ | Tipos de servidores | Web, correo, archivos, bases de datos, juegos y DNS. | 35 |
| 10.5 | Bases de datos | Tablas y consultas: dónde viven tus mensajes y tus fotos. | 35 |
| 10.6 | Máquinas virtuales y contenedores | Un servidor físico, muchos servidores virtuales. | 40 |
| 10.7 | Escalar: balanceadores de carga | Qué pasa cuando millones entran a la vez, como en una venta de boletos. | 35 |
| 10.8 | Un servidor en casa | Raspberry Pi, NAS y servidor de juegos; riesgos de abrir puertos. | 30 |

- **Actividades:** ¿Qué servidores usé hoy? Haz una lista de 10 cosas que hiciste en internet y relaciona cada una con el tipo de servidor que la atendió (web, correo, base de datos, archivos, juego, DNS…). · En la simulación S14, atiende una venta de boletos con miles de usuarios: ¿cuántos servidores necesitas para que no se caiga? · Investiga (sin instalar nada) qué es una Raspberry Pi y para qué la usan algunas personas como servidor en casa.
- **Práctica:** S14 Balanceador de carga
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.

#### M11. Centros de datos — 4 h 55
**Objetivo:** Describir cómo es y cómo funciona un centro de datos: energía, enfriamiento, redundancia, seguridad e impacto ambiental.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 11.1 ★ | Qué es un centro de datos | De un cuarto de servidores a los centros de hiperescala. | 35 |
| 11.2 ★ | Recorrido por dentro | Racks, pasillos fríos y calientes, cableado y sala de red. | 40 |
| 11.3 | Energía y respaldo | Subestación, UPS, generadores y PUE. | 35 |
| 11.4 | Enfriamiento | Aire, agua, enfriamiento líquido y clima frío. | 30 |
| 11.5 ★ | Redundancia y niveles Tier I–IV | N+1, 2N; disponibilidad «99,99 %» en minutos al año. | 35 |
| 11.6 | Seguridad física | Accesos, biometría, vigilancia y destrucción de discos. | 30 |
| 11.7 | Dónde se construyen y por qué | Energía, clima, fibra y leyes; regiones en Latinoamérica y España. | 30 |
| 11.8 | Impacto ambiental | Consumo eléctrico y de agua, renovables y reciclaje. | 35 |

- **Actividades:** Calcula la caída permitida: con la herramienta H7, ¿cuánto tiempo al año puede fallar un servicio con 99 %, 99,9 % y 99,99 % de disponibilidad? ¿Qué disponibilidad le exigirías a tu banco y cuál a un videojuego? · Diseña en papel un mini centro de datos para una escuela: dibuja dos racks, su energía (con UPS y generador), el enfriamiento y dos conexiones a internet de proveedores distintos. Marca qué pasa si falla cada pieza. · En la simulación S15, provoca un corte de luz y una falla del aire acondicionado: ¿qué te salva en cada caso?
- **Práctica:** S15 Centro de datos · H7 Disponibilidad y tiempo de caída
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min), con preguntas numéricas de disponibilidad. Se aprueba con el 70 %.

#### M12. La nube en tu vida diaria — 5 h 00
**Objetivo:** Explicar qué es la nube y usarla bien para guardar archivos, sincronizar, respaldar y proteger la privacidad.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 12.1 ★ | Qué es la nube (y qué no es) | «La computadora de otra persona»: servidores en centros de datos. | 35 |
| 12.2 ★ | Guardar archivos en la nube | Drive, OneDrive, iCloud, Dropbox y alternativas; espacio y planes. | 35 |
| 12.3 ★ | Sincronización | El mismo archivo en varios aparatos; conflictos de versiones. | 30 |
| 12.4 ★ | Respaldos: la regla 3-2-1 | Sincronizar no es respaldar; respaldo del celular y de la computadora. | 40 |
| 12.5 | Apps en la nube | Documentos en línea, fotos, correo web y colaboración en tiempo real. | 30 |
| 12.6 | Ventajas y riesgos | Acceso, costo, dependencia, caídas y cuentas cerradas. | 35 |
| 12.7 | Privacidad en la nube | Quién puede ver tus archivos; cifrado; compartir con enlaces. | 35 |
| 12.8 | Organiza tu vida digital | Carpetas, nombres, limpieza y herencia digital. | 35 |

- **Actividades:** Diseña tu plan de respaldo 3-2-1: ¿dónde está hoy cada copia de tus fotos y documentos importantes? ¿Qué te falta para tener 3 copias, en 2 tipos de soporte y 1 fuera de casa? Usa la herramienta H8. · Revisa lo que compartes: en tu servicio de nube busca los archivos o carpetas compartidos «con cualquiera que tenga el enlace» y deja de compartir los que ya no hagan falta. · En la simulación S16, edita el mismo archivo en dos aparatos sin conexión y observa el conflicto.
- **Práctica:** S16 Sincronización y conflictos · H8 Espacio y costo de respaldos
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.

#### M13. La nube para empresas: IaaS, PaaS y SaaS — 5 h 40
**Objetivo:** Distinguir los modelos de servicio y de despliegue de la nube con ejemplos y elegir el adecuado para un caso.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 13.1 ★ | Antes de la nube | Servidores propios: compra, instalación y mantenimiento. | 30 |
| 13.2 ★ | Las 5 características de la nube | Autoservicio, acceso por red, recursos compartidos, elasticidad y pago por uso (NIST). | 35 |
| 13.3 ★ | IaaS: infraestructura como servicio | Máquinas virtuales y discos: rentar el «terreno y la casa vacía». | 40 |
| 13.4 ★ | PaaS: plataforma como servicio | Subes tu aplicación y la plataforma hace el resto. | 35 |
| 13.5 ★ | SaaS: software como servicio | Usas la aplicación lista: correo web, ofimática en línea, videollamadas. | 35 |
| 13.6 | Sin servidor (serverless) | Funciones que solo corren cuando se usan. | 30 |
| 13.7 | Nube pública, privada, híbrida y multinube | Ventajas, ejemplos y soberanía de datos. | 35 |
| 13.8 | Grandes proveedores y regiones | AWS, Azure, Google Cloud y otros; zonas de disponibilidad. | 30 |
| 13.9 | Costos y cómo elegir | Pago por uso, sorpresas en la factura y responsabilidad compartida. | 40 |

- **Actividades:** La pizza como servicio: compara hacer pizza en casa (todo tú), comprar una congelada (tú la horneas), pedir a domicilio (tú pones la mesa) y comer en un restaurante (no haces nada). Relaciona cada opción con servidor propio, IaaS, PaaS y SaaS. · Clasifica 20 servicios reales como IaaS, PaaS o SaaS (por ejemplo: correo web, máquinas virtuales, plataformas para publicar apps, bases de datos administradas, videollamadas, almacenamiento de objetos…). · Recomienda la nube para tres negocios ficticios (una papelería con tienda en línea, una app de entregas que crece rápido y un hospital con datos sensibles) y calcula costos con la herramienta H9.
- **Práctica:** S17 ¿Quién administra qué? · H9 Servidor propio contra la nube
- **Evaluación:** Quiz de módulo de 20 preguntas (30 min), con preguntas de relacionar servicios y modelos. Al terminar, presenta el examen del Nivel 4. Se aprueba con el 70 %.

### Nivel 5 · Los servicios por dentro

#### M14. Correo electrónico — 4 h 50
**Objetivo:** Explicar el viaje de un correo, los protocolos que usa y cómo se combate el spam y la suplantación.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 14.1 ★ | Anatomía de un correo | Dirección, encabezados, cuerpo, adjuntos, CC y CCO. | 30 |
| 14.2 ★ | El viaje de un correo: SMTP | De tu app a tu servidor y al servidor del destinatario. | 40 |
| 14.3 | POP3 e IMAP | Descargar o sincronizar el buzón. | 35 |
| 14.4 | Registros MX y servidores de correo | Cómo sabe internet a dónde entregar. | 30 |
| 14.5 ★ | Spam y filtros | Cómo deciden qué es basura y por qué tu correo puede caer en spam. | 35 |
| 14.6 | SPF, DKIM y DMARC | Firmar y verificar remitentes; ver los encabezados. | 35 |
| 14.7 | Adjuntos, tamaños y cifrado | Límite de unos 25 MB, enlaces a la nube y cifrado. | 30 |
| 14.8 | Buenas prácticas | Asunto claro, CCO para listas, correo profesional y «responder a todos». | 30 |

- **Actividades:** Mira los encabezados de un correo tuyo: en tu correo web, abre un mensaje y busca «Mostrar original» o «Ver encabezados». Localiza las líneas «Received» (por qué servidores pasó) y los resultados de SPF, DKIM y DMARC (guía en la lección 14.6). · Envía un correo de prueba a una cuenta tuya en otro servicio y sigue su viaje con la simulación S18. · Revisa tu carpeta de spam: encuentra un correo legítimo que haya caído ahí y uno de spam. ¿Qué señales los distinguen?
- **Práctica:** S18 El viaje de un correo
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min), con preguntas de ordenar el viaje de un correo. Se aprueba con el 70 %.

#### M15. Redes sociales y mensajería — 5 h 00
**Objetivo:** Explicar cómo funcionan por dentro las redes sociales y la mensajería, su modelo de negocio y sus efectos.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 15.1 ★ | Una red social por dentro | Perfiles, grafo social, servidores y bases de datos. | 35 |
| 15.2 ★ | Qué pasa al publicar una foto | Compresión, copias, CDN y notificaciones a tus seguidores. | 35 |
| 15.3 ★ | El algoritmo del feed | Señales, predicción de interacción y burbujas. | 40 |
| 15.4 | El modelo de negocio | Publicidad segmentada, datos y la frase «si es gratis…». | 35 |
| 15.5 | Mensajería y cifrado de extremo a extremo | Cómo viaja un mensaje; las palomitas de enviado, entregado y leído. | 35 |
| 15.6 | Moderación y desinformación | Cómo se revisa el contenido y cómo verificar antes de compartir. | 35 |
| 15.7 | Bienestar digital | Diseño persuasivo, notificaciones y tiempo de pantalla. | 30 |
| 15.8 | Tu huella digital | Lo que queda de ti en internet; búscate a ti mismo. | 30 |

- **Actividades:** ¿Por qué veo este anuncio? En una red social que uses, toca los tres puntos de un anuncio y elige «¿Por qué veo este anuncio?». Anota qué datos usaron para mostrártelo. · Verifica 3 publicaciones virales con la técnica de lectura lateral (lección 15.6): sal de la publicación y busca qué dicen otras fuentes confiables. · En la simulación S19, cambia los pesos del algoritmo y observa cómo cambia tu feed.
- **Práctica:** S19 El algoritmo del feed
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.

#### M16. Streaming, videollamadas y juegos en línea — 4 h 50
**Objetivo:** Explicar cómo llega un video o una canción a tu pantalla, por qué cambia la calidad y cuántos datos consume.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 16.1 ★ | Descargar contra transmitir | Pedacitos que se reproducen mientras llegan. | 30 |
| 16.2 ★ | Códecs y compresión de video | Cuadros clave, H.264, H.265, AV1; resolución contra tasa de bits. | 40 |
| 16.3 ★ | Streaming adaptativo y búfer | La calidad baja para no detenerse. | 35 |
| 16.4 ★ | CDN y cachés del streaming | Servidores de video dentro de tu propio proveedor. | 35 |
| 16.5 | Música en streaming | Calidad, compresión, descargas sin conexión y recomendaciones. | 30 |
| 16.6 | En vivo y videollamadas | Baja latencia, UDP y WebRTC; por qué se congela la imagen. | 35 |
| 16.7 | Juegos en línea y en la nube | Ping, servidores de juego y lag. | 30 |
| 16.8 | Cuántos datos consume | SD, HD y 4K por hora; cómo ahorrar datos. | 30 |

- **Actividades:** Observa la calidad adaptativa (opcional): en una plataforma de video, activa las «estadísticas para nerds» o la información de reproducción (si existe) y mira la resolución y el búfer con wifi y luego con datos móviles. · Calcula cuántos GB consumirías al mes viendo tus series favoritas con la herramienta H3 y cuánto tardaría en descargarse un episodio con H2. · En la simulación S20, baja el ancho de banda a mitad de un video y observa el búfer.
- **Práctica:** S20 Streaming adaptativo · H2 Tiempo de descarga y subida · H3 Consumo del plan de datos
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min), con cálculos de consumo de datos. Al terminar, presenta el examen del Nivel 5. Se aprueba con el 70 %.

### Nivel 6 · Cómo funciona una página web

#### M17. El navegador y el viaje de una página — 5 h 05
**Objetivo:** Explicar todo lo que ocurre entre escribir una dirección y ver la página en pantalla.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 17.1 ★ | Qué pasa al escribir una dirección | DNS, conexión, cifrado, petición HTTP y dibujo: el resumen de todo el curso. | 40 |
| 17.2 ★ | La URL por partes | Protocolo, dominio, ruta, parámetros y ancla. | 30 |
| 17.3 ★ | El navegador por dentro | Motor de renderizado, motor de JavaScript, pestañas y caché. | 40 |
| 17.4 | Códigos de respuesta | 200, 301, 404, 500 y qué significan. | 35 |
| 17.5 | Cookies y sesiones | Por qué la página «te recuerda»; cookies de terceros y avisos. | 35 |
| 17.6 | Páginas estáticas y dinámicas | Archivos fijos contra páginas generadas al momento. | 30 |
| 17.7 | Front-end y back-end | Lo que ves y lo que corre en el servidor; las API. | 35 |
| 17.8 | Herramientas de desarrollador | Pestañas Elementos, Red y Consola (guía para computadora). | 35 |

- **Actividades:** Cuenta los archivos de una página: en una computadora, abre las herramientas de desarrollador (tecla F12), ve a la pestaña «Red» y recarga una página de noticias. ¿Cuántas peticiones hizo? ¿Cuántos MB bajó? ¿Cuánto tardó? (Guía en la lección 17.8.) · Desarma URL con el analizador de direcciones: prueba con tres direcciones reales que uses y con las direcciones sospechosas de ejemplo. · En la simulación S21, compara la carga de una página la primera vez y la segunda (con caché).
- **Práctica:** S21 Cascada de carga de una página · H10 Analizador de direcciones web (URL)
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min), con preguntas de ordenar los pasos de la carga de una página. Se aprueba con el 70 %.

#### M18. HTML, CSS y JavaScript — 7 h 10
**Objetivo:** Crear una página sencilla con HTML, darle estilo con CSS y agregarle interacción con JavaScript.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 18.1 ★ | Las tres capas de una página | Estructura, presentación y comportamiento: esqueleto, ropa y músculos. | 30 |
| 18.2 ★ | HTML: etiquetas y estructura | El documento mínimo, encabezados y párrafos. | 45 |
| 18.3 | HTML: enlaces, imágenes, listas y tablas | Atributos, rutas relativas y texto alternativo. | 40 |
| 18.4 | Formularios | Campos, botones y qué pasa al enviar. | 35 |
| 18.5 ★ | CSS: colores, fuentes y cajas | Selectores, propiedades y el modelo de caja. | 45 |
| 18.6 | CSS: diseño adaptable | Flexbox, media queries, PC y celular, modo oscuro. | 40 |
| 18.7 ★ | JavaScript: dar vida a la página | Variables, funciones y condiciones. | 45 |
| 18.8 | JavaScript: eventos y DOM | Reaccionar a clics y cambiar la página. | 40 |
| 18.9 | Accesibilidad | Contraste, lectores de pantalla y uso con teclado. | 30 |
| 18.10 ★ | Taller: tu primera página | Una página personal completa, paso a paso. | 50 |

- **Actividades:** Resuelve los retos del editor en cada lección: cada uno se comprueba solo y se guarda en tu progreso. Con 10 retos superados ganas la insignia «Creador web». · Construye tu página personal en el taller (lección 18.10) y descárgala como archivo `.html`. Ábrela con doble clic: ¡funciona sin internet! · Abre las herramientas de desarrollador (F12) en una página que te guste y busca qué etiquetas HTML y qué colores CSS usa.
- **Práctica:** S22 Editor en vivo de HTML, CSS y JavaScript
- **Evaluación:** Quiz de módulo de 20 preguntas (30 min), con preguntas de «encuentra el error en el código». Se aprueba con el 70 %.

#### M19. Dominio, hosting y publicar tu página — 4 h 55
**Objetivo:** Explicar qué son el dominio y el hosting, cómo se conectan y publicar una página gratis.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 19.1 ★ | Qué es un dominio | Nombre, extensión y subdominio; dominio no es hosting. | 30 |
| 19.2 ★ | Registrar un dominio | Registradores, renovación, WHOIS, privacidad y estafas. | 35 |
| 19.3 ★ | Qué es el hosting | Compartido, VPS, dedicado, nube y estático. | 35 |
| 19.4 | Conectar dominio y hosting | Registros A, CNAME y NS en la práctica. | 35 |
| 19.5 | Certificados TLS | Let's Encrypt, renovación y el candado en tu sitio. | 30 |
| 19.6 | Publicar gratis | Servicios de hosting estático, paso a paso. | 40 |
| 19.7 | Gestores de contenido y creadores de sitios | WordPress, creadores visuales y tiendas en línea. | 30 |
| 19.8 | Velocidad, buscadores y analítica | Cómo indexa un buscador, SEO básico y medir con respeto a la privacidad. | 35 |

- **Actividades:** Publica tu página del taller del módulo 18 en un servicio gratuito siguiendo la guía de la lección 19.6 (opcional; necesitas una cuenta propia y permiso de un adulto si eres menor de edad). · Busca en un servicio WHOIS público un dominio conocido y anota su fecha de creación y de vencimiento (sin buscar datos de personas). · Resuelve las cuatro misiones de la simulación S23: haz que un sitio roto vuelva a cargar.
- **Práctica:** S23 Dominio, DNS y hosting · H10 Analizador de direcciones web (URL)
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min) y examen del Nivel 6 (20 preguntas, 30 min). Se aprueban con el 70 %.

### Nivel 7 · Ciberseguridad básica

#### M20. Hackers y amenazas — 4 h 55
**Objetivo:** Explicar qué es un hacker, por qué se ataca y cómo funcionan los principales tipos de malware y ataques, para reconocerlos y defenderte.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 20.1 ★ | Qué es un hacker | Origen de la palabra; sombrero blanco, gris y negro; el hacking ético y la ley. | 35 |
| 20.2 ★ | Por qué atacan | Dinero, datos, activismo y espionaje: tú también eres objetivo. | 30 |
| 20.3 ★ | Malware: virus, gusanos y troyanos | Cómo entran, qué hacen y en qué se diferencian. | 40 |
| 20.4 ★ | Ransomware | El secuestro de archivos y por qué el respaldo es la mejor defensa. | 35 |
| 20.5 | Spyware, adware y stalkerware | Programas que te espían y señales de que tu teléfono te vigila. | 30 |
| 20.6 | Ataques a redes | DDoS, intermediario y redes falsas. | 35 |
| 20.7 | Fugas de datos | Qué se filtra y cómo saber si tu correo apareció. | 30 |
| 20.8 | Casos famosos | Morris (1988), ILOVEYOU (2000), WannaCry (2017) y sus lecciones. | 35 |

- **Actividades:** Revisa las apps instaladas en tu celular y sus permisos (cámara, micrófono, ubicación, contactos). Desinstala las que no usas. · (Opcional) Consulta en un servicio público y reconocido de fugas de datos si tu correo apareció en alguna filtración, y cambia las contraseñas afectadas. · Juega con S24: compara cómo se propaga un gusano en una red con equipos actualizados y sin actualizar.
- **Práctica:** S24 Cómo se propaga un gusano
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.

#### M21. Phishing, ingeniería social y estafas — 5 h 05
**Objetivo:** Reconocer engaños por correo, SMS, llamada y redes sociales, y saber qué hacer si caes.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 21.1 ★ | Ingeniería social | Urgencia, autoridad, miedo y curiosidad: hackear a la persona. | 35 |
| 21.2 ★ | Anatomía de un correo de phishing | Remitente, enlace, tono y adjuntos: 10 señales. | 40 |
| 21.3 ★ | Smishing y vishing | SMS falsos de paquetería y bancos; llamadas de «soporte técnico». | 35 |
| 21.4 | Enlaces y sitios falsos | Leer bien una URL, dominios parecidos, acortadores y códigos QR. | 35 |
| 21.5 | Estafas comunes | Compras, empleos, inversiones, romance, familiar en apuros y premios. | 35 |
| 21.6 | Deepfakes y estafas con IA | Voces y videos clonados; la palabra clave familiar. | 30 |
| 21.7 ★ | Qué hacer si caíste | Pasos inmediatos: banco, contraseñas, denunciar; sin vergüenza. | 35 |
| 21.8 | Protege a tu familia | Cómo explicarlo a niños y adultos mayores. | 30 |

- **Actividades:** Detector de phishing: resuelve los 30 mensajes ficticios de S25 y anota qué señales se te escaparon. · Acuerda una palabra clave familiar para verificar llamadas o audios de emergencia (lección 21.6). · Guarda en tus contactos el número oficial de tu banco, tomado de tu tarjeta o de su app oficial.
- **Práctica:** S25 ¿Real o engaño? · H10 Analizador de direcciones web (URL)
- **Evaluación:** Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 % y acertando todas las preguntas críticas (marcadas), porque un error en ellas puede costarte dinero o tus cuentas.

#### M22. Contraseñas, verificación en dos pasos y cifrado — 5 h 05
**Objetivo:** Crear y gestionar contraseñas seguras, activar la verificación en dos pasos y entender la idea del cifrado.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 22.1 ★ | Cómo se roban contraseñas | Fuerza bruta, diccionario, reutilización, phishing y fugas. | 35 |
| 22.2 ★ | Una contraseña fuerte | Longitud antes que símbolos; frases de contraseña. | 35 |
| 22.3 ★ | Gestores de contraseñas | Una contraseña maestra y cómo elegir uno. | 35 |
| 22.4 ★ | Verificación en dos pasos | SMS, app autenticadora, llave física y códigos de respaldo. | 35 |
| 22.5 | Llaves de acceso (passkeys) | Iniciar sesión sin contraseña. | 30 |
| 22.6 ★ | Cifrado: la idea | Del cifrado César a los algoritmos actuales. | 40 |
| 22.7 | Clave pública y clave privada | El candado y la llave; firmas digitales; la base de HTTPS. | 40 |
| 22.8 | Hash: cómo se guardan las contraseñas | Huella digital de los datos; sal; por qué el sitio no sabe tu contraseña. | 30 |

- **Actividades:** Activa la verificación en dos pasos en tu correo principal (con una app autenticadora si puedes) y guarda los códigos de respaldo en papel. · Haz un inventario de tus cuentas importantes (correo, banco, redes, nube, tiendas): cuáles repiten contraseña y cuáles tienen 2FA. · Genera una frase de contraseña con H11 y compárala con tu contraseña actual en S26 (escribe una parecida, nunca la real).
- **Práctica:** S26 Medidor de contraseñas · S27 Cifrado: de César a la clave pública · H11 Generador de frases de contraseña
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.

#### M23. Cómo protegerte: tu plan de seguridad — 4 h 55
**Objetivo:** Aplicar medidas concretas en dispositivos, redes y privacidad, y armar un plan de seguridad personal.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 23.1 ★ | Actualizaciones | Por qué son la medida más importante. | 30 |
| 23.2 ★ | Antivirus y protección del sistema | Lo que ya trae tu sistema; apps de tiendas oficiales. | 30 |
| 23.3 | Wifi público y VPN | Riesgos reales; qué hace (y qué no) una VPN. | 35 |
| 23.4 | Seguridad en el celular | Bloqueo, permisos, encontrar y borrar a distancia. | 35 |
| 23.5 ★ | Privacidad | Ajustes de privacidad, rastreo, ubicación y datos que regalas. | 35 |
| 23.6 | Niños y adolescentes en línea | Control parental, acoso, grooming y hablar en confianza. | 30 |
| 23.7 | Respaldos contra ransomware | Respaldo desconectado y probar restaurar. | 30 |
| 23.8 ★ | Tu plan de seguridad personal | Lista de 20 puntos con prioridad y seguimiento. | 40 |

- **Actividades:** Completa tu plan de seguridad (H12): marca lo que ya haces y elige tres pendientes para esta semana. Se guarda en tu progreso y se puede imprimir. · Activa en tu celular la función para encontrar y borrar a distancia y prueba que funciona. · Revisa los permisos de ubicación de tus apps y cambia a «solo mientras se usa» las que no necesitan más.
- **Práctica:** H12 Mi plan de seguridad
- **Evaluación:** Quiz de módulo de 20 preguntas (30 min) con preguntas críticas que deben acertarse todas, y examen del Nivel 7 (20 preguntas, 30 min). Se aprueban con el 70 %.

### Nivel 8 · El futuro del internet y proyecto final

#### M24. El internet de las cosas (IoT) — 4 h 15
**Objetivo:** Explicar qué es el internet de las cosas, cómo se conectan los objetos y cómo usarlos con seguridad.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 24.1 ★ | Qué es el internet de las cosas | Sensores, actuadores, conexión y nube. | 35 |
| 24.2 | Cómo se conecta un objeto | Wifi, Bluetooth, Zigbee, Thread, Matter, LoRaWAN y NB-IoT. | 35 |
| 24.3 | La casa inteligente | Focos, cámaras, asistentes de voz y rutinas. | 35 |
| 24.4 | Ciudades, industria y campo | Semáforos, medidores, riego y logística. | 30 |
| 24.5 | Relojes y salud | Wearables, datos de salud y privacidad. | 30 |
| 24.6 ★ | Riesgos del IoT | Contraseñas de fábrica, botnets (Mirai) y cámaras expuestas. | 35 |
| 24.7 | Asegura tus aparatos | Red separada, actualizaciones y qué comprar. | 30 |

- **Actividades:** Inventario de aparatos conectados de tu casa: anota cada uno (tele, bocina, cámara, foco, consola, impresora…), cómo se conecta, si cambiaste su contraseña de fábrica y si recibe actualizaciones. Califica su riesgo: bajo, medio o alto. · Juega con S28: arma reglas para la casa y observa qué pasa si se cae internet o si alguien entra con la contraseña de fábrica.
- **Práctica:** S28 Casa inteligente
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.

#### M25. Inteligencia artificial e internet — 4 h 15
**Objetivo:** Explicar qué es la inteligencia artificial, dónde ya la usas, cómo depende del internet y la nube, y cómo usarla con criterio.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 25.1 ★ | Qué es la inteligencia artificial | Reglas frente a aprendizaje; tipos de IA. | 35 |
| 25.2 ★ | La IA que ya usas | Recomendaciones, filtros de spam, traductores, mapas y cámaras. | 30 |
| 25.3 | Cómo aprende una IA | Datos, entrenamiento y ejemplos; de dónde salen los datos. | 35 |
| 25.4 | IA generativa y asistentes | Texto, imagen y voz; cómo responde un asistente. | 35 |
| 25.5 | Dónde corre la IA | Centros de datos, chips especializados y energía; IA en el celular. | 30 |
| 25.6 ★ | Riesgos | Alucinaciones, sesgos, desinformación, privacidad y derechos de autor. | 35 |
| 25.7 | Usar la IA con criterio | Verificar, no compartir datos sensibles y citar. | 30 |

- **Actividades:** Compara una respuesta de IA con dos fuentes confiables (una enciclopedia y un sitio oficial) sobre un tema que estudies. Anota en qué coincide, en qué difiere y si inventó algo. · Entrena el clasificador de S29 con ejemplos buenos y luego con ejemplos sesgados, y explica qué cambió. · Haz una lista de 5 lugares donde ya usas IA sin pensarlo (lección 25.2).
- **Práctica:** S29 Un clasificador que aprende
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.

#### M26. Satélites, 6G y el internet de mañana — 4 h 50
**Objetivo:** Explicar el internet por satélite, las tendencias que vienen (6G, computación en el borde, cuántica) y los debates sobre un internet abierto y sostenible.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 26.1 ★ | Internet por satélite geoestacionario | 36 000 km de altura, latencia alta y antenas parabólicas. | 35 |
| 26.2 ★ | Constelaciones en órbita baja | Miles de satélites a unos 550 km; latencia, cobertura y basura espacial. | 35 |
| 26.3 | Conectar lugares remotos | Satélite directo al celular, globos, drones y redes comunitarias. | 30 |
| 26.4 ★ | 6G: qué se espera | Hacia 2030: terahercios, IA en la red y sensores. | 35 |
| 26.5 | Computación en el borde (edge) | Procesar cerca del usuario: autos y fábricas. | 30 |
| 26.6 | Computación cuántica y criptografía | Por qué podría romper cifrados actuales; criptografía poscuántica. | 35 |
| 26.7 | Un internet abierto | Neutralidad de la red, censura, apagones y fragmentación. | 35 |
| 26.8 | Internet sostenible | Huella de carbono digital, basura electrónica, reparar y reutilizar. | 30 |

- **Actividades:** Ensayo corto «El internet en 2040» (una página): describe un día de tu vida usando al menos tres tecnologías de este módulo y menciona un riesgo de cada una. · Calcula con H13 tu huella de carbono digital aproximada de una semana y propón dos cambios. · Compara en S30 la latencia de un satélite geoestacionario y de uno en órbita baja, y comprueba el resultado con H5.
- **Práctica:** S30 Órbitas: GEO contra LEO · H5 Latencia por distancia · H13 Huella de carbono digital
- **Evaluación:** Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.

#### M27. Repaso y proyecto final — 5 h 50
**Objetivo:** Integrar todo el curso en un proyecto propio y repasar el viaje completo de los datos.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 27.1 | Repaso: el viaje completo de un clic | Del dedo a la pantalla, a la fibra, al centro de datos y de regreso. | 40 |
| 27.2 ★ | Proyecto A: el mapa del viaje de tus datos | Diagrama de lo que pasa al ver un video o enviar un mensaje. | 60 |
| 27.3 ★ | Proyecto B: publica tu página | Página personal o informativa con HTML, CSS y JS, publicada o descargada. | 60 |
| 27.4 ★ | Proyecto C: auditoría de tu vida digital | Contraseñas, 2FA, respaldos, privacidad, router y aparatos IoT. | 60 |
| 27.5 | Proyecto D (opcional): la nube para un negocio | Recomendación IaaS, PaaS o SaaS, respaldos y seguridad para un negocio ficticio. | 45 |
| 27.6 | Cierre y siguientes pasos | Carreras en redes, nube, ciberseguridad y desarrollo web; certificaciones. | 25 |

- **Actividades:** Elige al menos uno de los proyectos A, B o C (o más, si quieres) y evalúalo con su rúbrica: se guarda en tu progreso. · Retoma tu lista de las 10 cosas que haces en internet del módulo 0 y, para cada una, escribe qué partes del internet se usan (aparato, wifi, DNS, cables, servidor, nube…). · Presenta tu proyecto a alguien de tu familia o de tu escuela y explícale el viaje de un clic.
- **Práctica:** S21 Cascada de carga de una página · S22 Editor en vivo de HTML, CSS y JavaScript · H12 Mi plan de seguridad
- **Evaluación:** Rúbrica de cada proyecto (4 criterios × 4 niveles), quiz de repaso de 30 preguntas (60 min, 70 %), examen del Nivel 8 (20 preguntas, 30 min) y examen final de 50 preguntas de todo el curso (60 min, 75 %). Al aprobarlo puedes imprimir tu certificado.

**Total de lecciones y quizzes de módulo:** 140 h 25 · más 8 exámenes de nivel de 30 min = 144 h 25.
