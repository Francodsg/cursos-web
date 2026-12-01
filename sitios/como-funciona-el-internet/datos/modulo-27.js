// M27. Repaso y proyecto final
registrarModulo({
  id: "m27", n: 27, nivel: 8, titulo: "Repaso y proyecto final", quizMin: 60, quizN: 30,
  objetivo: "Integrar todo el curso en un proyecto propio y repasar el viaje completo de los datos.",
  clave: "repaso proyecto final viaje de un clic mapa de datos publicar pagina auditoria vida digital nube para un negocio carreras redes nube ciberseguridad desarrollo web certificaciones rubrica",
  actividades: ["Elige **al menos uno** de los proyectos A, B o C (o más, si quieres) y evalúalo con su rúbrica: se guarda en tu progreso.", "Retoma tu lista de las **10 cosas que haces en internet** del módulo 0 y, para cada una, escribe qué partes del internet se usan (aparato, wifi, DNS, cables, servidor, nube…).", "Presenta tu proyecto a alguien de tu familia o de tu escuela y explícale el viaje de un clic."],
  sims: ["S21", "S22"], herr: ["H12"], gen: [],
  evaluacion: "Rúbrica de cada proyecto (4 criterios × 4 niveles), quiz de repaso de 30 preguntas (60 min, 70 %), **examen del Nivel 8** (20 preguntas, 30 min) y **examen final** de 50 preguntas de todo el curso (60 min, 75 %). Al aprobarlo puedes imprimir tu [certificado](#/certificado).",
  extra: [
    { t: "ord", p: "Ordena lo que pasa al abrir un video en tu celular.", o: ["El DNS traduce el nombre a una IP", "Se abre la conexión segura (TCP/QUIC y TLS)", "El navegador o la app pide el video por HTTP", "Un servidor cercano de la CDN envía los segmentos", "El reproductor los guarda en el búfer y los muestra"], e: "El viaje de un clic, resumido.", lec: "27-1" },
    { t: "rel", p: "Relaciona cada parte con su papel en el viaje.", pares: [["Router de casa", "Reparte la conexión y traduce direcciones (NAT)"], ["Cable submarino", "Lleva los datos entre continentes"], ["Centro de datos", "Aloja los servidores del servicio"], ["Navegador", "Convierte HTML, CSS y JS en la página"]], e: "Un repaso de todo el curso.", lec: "27-1" },
    { t: "om", p: "Para un negocio pequeño que solo necesita correo, documentos compartidos y videollamadas, ¿qué modelo de nube conviene?", o: ["SaaS", "IaaS con servidores propios configurados a mano", "Un centro de datos propio", "Ninguno"], c: 0, e: "Aplicaciones listas para usar.", lec: "27-5" },
    { t: "vf", p: "Una auditoría de tu vida digital debe incluir respaldos, contraseñas y verificación en dos pasos.", c: true, e: "Son los pilares del nivel 7.", lec: "27-4" },
    { t: "om", p: "¿Qué área profesional se dedica a proteger sistemas y redes de ataques?", o: ["Ciberseguridad", "Diseño gráfico", "Contabilidad", "Logística"], c: 0, e: "Una de las carreras con más demanda.", lec: "27-6" }
  ],
  lecciones: [
    {
      id: "27-1", t: "Repaso: el viaje completo de un clic", d: "Del dedo a la pantalla, a la fibra, al centro de datos y de regreso.", min: 40,
      preg: "Al empezar el curso viste «el viaje de un clic» como una caja negra. ¿Ahora puedes contarlo paso a paso?",
      obj: ["Narrar el viaje completo de una petición por internet.", "Relacionar cada paso con los módulos del curso.", "Identificar qué puede fallar en cada paso."],
      txt: `Imagina que tocas un video en tu celular, en tu casa, y el servidor está en otro continente. Esto pasa en **menos de un segundo** (repásalo también en [El viaje de un clic](#/viaje-de-un-clic)):

## 1. En tu aparato
- Tu toque se convierte en una orden de la app o del navegador (módulos 17–18).
- La app arma una dirección: \`https://video.ejemplo/ver?v=…\` (lección 17.2).
- Todo será **bits** (módulo 3).

## 2. Encontrar la dirección: DNS
- El nombre \`video.ejemplo\` se traduce a una **dirección IP** consultando la caché, el resolutor y, si hace falta, los servidores raíz, del TLD y autoritativos (módulo 6).

## 3. Salir de casa
- El celular envía los datos por **wifi** al **router** (módulo 8), que usa **NAT** para salir con la IP pública de tu casa (lección 4.6).
- Si estás fuera, viaja por la **red celular** 4G/5G (módulo 9).

## 4. Abrir la conexión
- **TCP** (o QUIC) hace su saludo y **TLS** acuerda el cifrado y verifica el certificado: el candado (módulo 5, módulo 22).

## 5. El viaje físico
- Los datos se dividen en **paquetes** con dirección de origen y destino (módulo 4).
- Pasan por la **última milla** (fibra o cable) hasta tu **proveedor**, luego por puntos de intercambio y redes troncales, saltando de **router** en router según las rutas que acuerdan con **BGP** (módulos 5 y 7).
- Si el servidor está en otro continente, cruzan el océano por un **cable submarino** de fibra óptica, como pulsos de luz (módulo 7).
- Con suerte, ni siquiera viajan tan lejos: una **CDN** tiene una copia del video cerca de ti (lección 7.8).

## 6. En el centro de datos
- Un **balanceador** reparte tu petición entre muchos **servidores** (módulo 10), en un **centro de datos** con energía y enfriamiento redundantes (módulo 11), quizá en la **nube** de un gran proveedor (módulos 12–13).
- Los servidores consultan **bases de datos** (lección 10.5) y, quizá, un sistema de **IA** que elige qué video recomendarte después (módulo 25).

## 7. El regreso
- El servidor responde con HTTP (\`200 OK\`) y envía el video en **segmentos** comprimidos con un **códec**; el reproductor ajusta la calidad según tu ancho de banda y llena el **búfer** (módulo 16).
- Los paquetes regresan, se **reordenan** y los perdidos se reenvían (TCP) o se ignoran (en tiempo real).
- Tu pantalla muestra el video.

## Qué puede fallar en cada paso
| Paso | Falla típica |
|---|---|
| Aparato | sin batería, app desactualizada, malware |
| DNS | nombre mal escrito, DNS caído |
| Wifi / router | mala cobertura, interferencias, router sin actualizar |
| Conexión segura | certificado vencido o sitio falso |
| Red | congestión, corte de cable, caída de un proveedor |
| Servidor | sobrecarga, error 500, caída de la nube |
| Regreso | ancho de banda bajo → baja la calidad o se detiene |`,
      ej: { tit: "Diagnóstico con todo el curso", txt: `«Mi video carga lentísimo, pero los mensajes de texto funcionan.»
1. ¿Es mi wifi? Pruebo con datos móviles → mejora. **El problema está en casa.**
2. ¿Es la cobertura? Me acerco al router → mejora. **Era la distancia y las paredes** (lección 8.5).
3. Solución: mover el router a un lugar central o agregar un punto de acceso en malla.
Cada pregunta usa un módulo distinto del curso.` },
      sim: "S21",
      vida: "Explícale a alguien de tu familia, con tus palabras, qué pasa cuando abre un video. Si puedes explicarlo, lo aprendiste.",
      err: ["Pensar que «la nube» está en el cielo.", "Creer que un solo aparato o empresa controla todo el viaje.", "Olvidar que el viaje es de ida y vuelta."],
      ejer: [["¿Qué traduce el nombre de un sitio a una dirección IP?", "El DNS."], ["¿Por dónde cruzan los datos el océano?", "Por cables submarinos de fibra óptica."], ["¿Qué hace el reproductor si baja tu ancho de banda?", "Baja la calidad del video para que no se detenga (streaming adaptativo)."]],
      quiz: [
        { t: "om", p: "¿Qué ocurre primero al abrir un sitio por su nombre?", o: ["La consulta al DNS", "La descarga del video", "El dibujo de la página", "La compresión"], c: 0, e: "Hay que saber a qué IP ir." },
        { t: "om", p: "¿Qué hace el router de tu casa con la IP privada de tu celular?", o: ["La traduce a la IP pública (NAT)", "La borra", "La cifra con César", "Nada"], c: 0, e: "Lección 4.6." },
        { t: "om", p: "¿Qué protege la conexión con el candado?", o: ["TLS", "DHCP", "ARP", "FTP"], c: 0, e: "Cifra y verifica el certificado." },
        { t: "vf", p: "Una CDN puede evitar que tus datos crucen el océano.", c: true, e: "Tiene copias cerca de ti." },
        { t: "om", p: "Si el video se ve borroso al bajar tu velocidad, ¿qué está trabajando?", o: ["El streaming adaptativo", "Un virus", "El DNS", "La fibra óptica"], c: 0, e: "Ajusta la calidad." }
      ],
      res: ["El viaje: aparato → DNS → wifi/router → conexión segura → paquetes por la red física → centro de datos → regreso.", "Cada paso corresponde a módulos del curso.", "La CDN acerca el contenido.", "Cada paso puede fallar y se diagnostica por partes.", "Todo ocurre en menos de un segundo."]
    },
    {
      id: "27-2", e: true, t: "Proyecto A: el mapa del viaje de tus datos", d: "Diagrama de lo que pasa al ver un video o enviar un mensaje.", min: 60,
      preg: "¿Podrías dibujar todo lo que pasa cuando envías un mensaje a un amigo que está en otro país?",
      obj: ["Elaborar un diagrama completo del viaje de los datos de una acción cotidiana.", "Señalar protocolos, aparatos, infraestructura y riesgos.", "Comunicar el resultado con claridad."],
      txt: `## La tarea
Elige **una acción** que hagas a menudo y dibuja su **viaje completo**:
- Ver un video en una plataforma.
- Enviar un mensaje con foto a alguien en otro país.
- Pagar con el celular en una tienda.
- Hacer una videollamada.
- Subir una foto a la nube.

## Plantilla
Puedes hacerlo en papel, en una presentación o como página web (con el editor S22). Incluye estas **capas**:
| Capa | Qué marcar |
|---|---|
| **Aparatos** | tu celular, router, antena, servidores, aparato del destinatario |
| **Conexiones físicas** | wifi o red móvil, última milla, fibra, cable submarino, satélite si aplica |
| **Servicios** | DNS, CDN, centro de datos, nube, base de datos |
| **Protocolos** | IP, TCP/UDP/QUIC, TLS, HTTP, SMTP (si es correo) |
| **Datos** | qué viaja: texto, foto comprimida, video en segmentos; cuántos MB aproximados |
| **Tiempo** | latencia estimada de cada tramo (usa H5) |
| **Seguridad** | dónde está cifrado (HTTPS, extremo a extremo) y qué riesgo hay en cada punto |
| **Privacidad** | quién puede ver qué (tu proveedor, la plataforma, el destinatario) |

## Pasos sugeridos
1. Escribe la acción y el escenario (dónde estás tú, dónde está el servidor o la otra persona).
2. Haz una lista ordenada de pasos (usa la lección 27.1).
3. Dibuja el diagrama con flechas numeradas.
4. Agrega etiquetas de protocolo, tiempos y datos.
5. Marca con un color los puntos de **riesgo** y escribe una defensa para cada uno.
6. Escribe un párrafo de conclusión: ¿qué fue lo que más te sorprendió?

## Ejemplo de fragmento
\`\`\`
[Mi celular] --wifi--> [Router: NAT] --fibra--> [Proveedor] --(IXP)--> [Red troncal]
     |                                                                        |
  App cifra el mensaje (extremo a extremo)                     [Cable submarino ~70 ms]
                                                                              |
                                      [Servidor de mensajería] --> [Celular de mi amiga]
Riesgo: wifi falso en la cafetería → defensa: datos móviles / HTTPS.
\`\`\`

## Evaluación
Usa la rúbrica de abajo; se guarda en tu progreso junto con tus notas.`,
      ej: { tit: "Ideas para lucirte", txt: `- Una **versión interactiva** en HTML: al pasar el ratón por cada paso aparece la explicación.
- Una **línea de tiempo** en milisegundos de cada tramo.
- Comparar el mismo viaje por **fibra** y por **satélite GEO** (usa S30 y H5).
- Un **glosario** en el margen con 10 términos del curso.` },
      sim: "S21",
      rubrica: [
        ["Completitud del viaje", "Faltan muchos pasos", "Pasos principales sin detalle", "Todas las capas: aparatos, conexiones, servicios y protocolos", "Además tiempos estimados y cantidad de datos de cada tramo"],
        ["Precisión técnica", "Errores importantes", "Algunos errores o confusiones", "Términos y protocolos correctos", "Además explica por qué se usa cada protocolo"],
        ["Seguridad y privacidad", "No se mencionan", "Se mencionan sin relacionarlas con pasos", "Riesgos y defensas en los puntos clave", "Además quién ve qué en cada tramo"],
        ["Comunicación", "Confuso", "Se entiende con esfuerzo", "Claro, ordenado y con buen diseño", "Además lo presentó a otra persona y lo mejoró con sus preguntas"]
      ],
      vida: "Cuando termines, presenta tu mapa a alguien que no tomó el curso. Sus preguntas te dirán qué parte explicar mejor.",
      err: ["Olvidar el DNS o el regreso de los datos.", "Poner «la nube» como una caja mágica sin servidores ni centro de datos.", "No señalar dónde están cifrados los datos."],
      ejer: [["Menciona las capas que debe tener tu mapa.", "Aparatos, conexiones físicas, servicios, protocolos, datos, tiempo, seguridad y privacidad."], ["¿Qué herramienta te ayuda a estimar la latencia de cada tramo?", "H5, latencia por distancia."], ["En un mensaje cifrado de extremo a extremo, ¿quién puede leer el contenido?", "Solo el remitente y el destinatario."]],
      quiz: [
        { t: "om", p: "¿Qué capa del mapa incluye TLS y HTTP?", o: ["Protocolos", "Aparatos", "Datos", "Tiempo"], c: 0, e: "Reglas de comunicación." },
        { t: "vf", p: "En el mapa conviene marcar dónde los datos viajan cifrados.", c: true, e: "Capa de seguridad." },
        { t: "om", p: "¿Qué infraestructura cruza el océano en tu mapa?", o: ["Cable submarino", "Router de casa", "Bluetooth", "Cable USB"], c: 0, e: "Módulo 7." },
        { t: "om", p: "¿Qué servicio acerca el contenido de video al usuario?", o: ["La CDN", "El DHCP", "El cortafuegos", "El teclado"], c: 0, e: "Lección 7.8." },
        { t: "vf", p: "El regreso de los datos no necesita aparecer en el mapa.", c: false, e: "El viaje es de ida y vuelta." }
      ],
      res: ["Elige una acción cotidiana y dibuja su viaje completo.", "Incluye aparatos, conexiones, servicios, protocolos, datos y tiempos.", "Marca riesgos, defensas y quién ve qué.", "Comunica con claridad y preséntalo.", "Evalúalo con la rúbrica."]
    },
    {
      id: "27-3", e: true, t: "Proyecto B: publica tu página", d: "Página personal o informativa con HTML, CSS y JS, publicada o descargada.", min: 60,
      preg: "Con todo lo que sabes de HTML, CSS, JavaScript, dominios y hosting, ¿qué página construirías para explicar algo del internet a otras personas?",
      obj: ["Construir una página web completa, accesible y adaptable.", "Publicarla en un servicio gratuito o entregarla como archivo.", "Aplicar seguridad y privacidad al publicar."],
      txt: `## La tarea
Construye una **página web** con HTML, CSS y JavaScript sobre uno de estos temas:
1. **Tu página personal** mejorada (continúa el taller de la lección 18.10).
2. Una **guía informativa** para tu familia o escuela: «Cómo protegerte del phishing», «Cómo funciona el wifi de casa», «Tu plan de respaldos».
3. Un **minijuego o cuestionario** sobre el internet (con JavaScript).

## Requisitos
- **Estructura:** \`header\`, \`main\` con al menos 3 secciones, \`footer\`; encabezados en orden.
- **Diseño:** CSS propio, adaptable al celular (media queries o Flexbox) y, de preferencia, modo oscuro (lección 18.6).
- **Interacción:** al menos una función con JavaScript (lección 18.8).
- **Accesibilidad:** \`alt\` en imágenes, buen contraste, usable con teclado, \`lang="es"\` (lección 18.9).
- **SEO básico:** \`title\` y \`meta description\` claros (lección 19.8).
- **Privacidad:** sin datos personales sensibles (lección 15.8).
- **Créditos:** fuentes de la información e imágenes con permiso.

## Construir
Usa el **editor en vivo** de abajo (S22, opción «Práctica libre» o el reto «Tu página personal») o un editor de texto en tu computadora. Descarga el archivo con **«Descargar mi página»**.

## Publicar (opcional)
Sigue la guía de la lección [19.6](#/leccion/19-6):
1. Prepara la carpeta con \`index.html\`.
2. Crea una cuenta en un servicio de hosting estático gratuito (con permiso de un adulto si eres menor y con verificación en dos pasos).
3. Sube los archivos y obtén tu dirección.
4. Prueba en el celular y en la computadora.
Si no quieres o no puedes publicar, entrega el archivo \`.html\`: funciona con doble clic.

## Revisión final
- [ ] Se ve bien a 390 px de ancho (celular) y en computadora.
- [ ] Navegable con Tab y Enter.
- [ ] Sin errores en la consola (F12).
- [ ] Textos revisados (ortografía).
- [ ] Sin datos privados.`,
      ej: { tit: "Esqueleto de una guía informativa", txt: `\`\`\`
<header><h1>¿Real o falso? Guía contra el phishing</h1></header>
<main>
  <section><h2>Las 5 señales</h2><ol>…</ol></section>
  <section><h2>Pon a prueba tu ojo</h2>
    <p id="msg">«Tu paquete está retenido, paga $19 aquí»</p>
    <button id="real">Real</button> <button id="falso">Falso</button>
    <p id="resultado" aria-live="polite"></p>
  </section>
  <section><h2>Si caíste</h2><p>…</p></section>
</main>
<footer><p>Fuente: curso «Cómo funciona el internet».</p></footer>
\`\`\`` },
      sim: "S22",
      rubrica: [
        ["Contenido", "Escaso o con errores", "Correcto pero breve", "Completo, correcto y útil para su público", "Además cita fuentes y explica con ejemplos propios"],
        ["HTML y CSS", "Estructura incompleta, sin diseño propio", "Estructura básica y estilos simples", "Semántica correcta, adaptable al celular", "Además modo oscuro, diseño cuidado y sin errores"],
        ["JavaScript", "Sin interacción", "Interacción con errores", "Al menos una interacción que funciona", "Varias interacciones útiles y sin errores en la consola"],
        ["Accesibilidad, privacidad y publicación", "Sin alt, mal contraste o datos privados", "Algunos cuidados", "Accesible, sin datos privados y descargable", "Además publicada con HTTPS y probada en celular y PC"]
      ],
      vida: "Si publicas tu guía, compártela con tu familia o tu escuela. Una página útil hecha por ti es un gran comienzo de portafolio.",
      err: ["Publicar datos personales en la página.", "Olvidar probar en el celular.", "Copiar contenido sin citar la fuente."],
      ejer: [["Menciona cuatro requisitos del proyecto.", "Estructura semántica, CSS adaptable, interacción con JS, accesibilidad, SEO básico, privacidad, créditos."], ["¿Cómo compruebas que no hay errores de JavaScript?", "Abriendo la consola de las herramientas de desarrollador (F12)."], ["¿Qué haces si no puedes publicar la página?", "Entregarla como archivo .html descargado, que funciona con doble clic."]],
      quiz: [
        { t: "om", p: "¿Qué etiqueta define el título que aparece en la pestaña y en los buscadores?", o: ["<title>", "<h6>", "<footer>", "<br>"], c: 0, e: "Lección 19.8." },
        { t: "om", p: "¿Cómo debe llamarse el archivo principal para publicarlo?", o: ["index.html", "pagina.txt", "inicio.exe", "main.css"], c: 0, e: "Lección 19.6." },
        { t: "vf", p: "Una página accesible se puede usar con el teclado.", c: true, e: "Tab y Enter." },
        { t: "om", p: "¿Qué hace que la página se adapte al celular?", o: ["La etiqueta viewport y las media queries o Flexbox", "Un dominio caro", "Más imágenes", "Nada"], c: 0, e: "Lección 18.6." },
        { t: "vf", p: "Conviene incluir tu dirección y teléfono en tu página pública.", c: false, e: "Cuida tu privacidad." }
      ],
      res: ["Construye una página con HTML, CSS y JS sobre un tema útil.", "Debe ser semántica, adaptable, interactiva y accesible.", "Agrega título, descripción y créditos.", "Publícala gratis o entrégala como archivo.", "Revisa celular, teclado, consola, ortografía y privacidad."]
    },
    {
      id: "27-4", e: true, t: "Proyecto C: auditoría de tu vida digital", d: "Contraseñas, 2FA, respaldos, privacidad, router y aparatos IoT.", min: 60,
      preg: "Después de todo el curso, ¿qué tan protegida está realmente tu vida digital? Es hora de revisarla a fondo.",
      obj: ["Realizar una auditoría completa de tus cuentas, aparatos y datos.", "Corregir los problemas de mayor prioridad.", "Documentar el antes y el después."],
      txt: `## La tarea
Haz una **auditoría** (revisión ordenada) de tu vida digital, corrige lo más importante y documenta los resultados. **Solo revisa lo tuyo** o lo de tu casa **con permiso** de quien administra cada aparato.

!> No escribas contraseñas, códigos ni datos sensibles en tu informe: anota solo si cumplen o no («la contraseña del correo es única y larga: sí»).

## Las 7 áreas
### 1. Cuentas y contraseñas (módulo 22)
- Lista tus cuentas importantes: correo, banco, redes, nube, tiendas, escuela.
- ¿Cuáles repiten contraseña? ¿Usas un gestor?
- ¿Tu correo apareció en alguna fuga conocida? (lección 20.7)

### 2. Verificación en dos pasos (lección 22.4)
- ¿En cuáles está activa? ¿Con qué método? ¿Tienes los códigos de respaldo?

### 3. Aparatos (módulo 23)
- Celular y computadora: ¿actualizados?, ¿bloqueo seguro?, ¿cifrado?, ¿«encontrar mi dispositivo»?
- Apps: ¿permisos razonables?, ¿apps que no usas?

### 4. Respaldos (lecciones 12.4 y 23.7)
- ¿Regla 3-2-1? ¿Cuándo probaste restaurar por última vez?

### 5. Privacidad (lecciones 15.8 y 23.5)
- Búscate en internet. ¿Qué aparece?
- Revisa la privacidad de tus redes, ubicación y apps.

### 6. Red de casa (lección 8.9) — con permiso
- Router: contraseña de administración cambiada, WPA2/WPA3, firmware al día, red de invitados.

### 7. Aparatos IoT (módulo 24) — con permiso
- Inventario, contraseñas de fábrica, actualizaciones, red separada.

## Informe
1. **Tabla de diagnóstico** con cada punto: cumple / no cumple / no aplica.
2. **Puntaje inicial** con tu [plan de seguridad](#/plan-seguridad) (H12).
3. **Acciones realizadas** (con fecha).
4. **Puntaje final** y pendientes con fecha.
5. **Reflexión:** ¿qué riesgo no conocías?, ¿qué te costó más corregir?

## Bonus
Ayuda a un familiar a hacer su propia auditoría (lección 21.8), con paciencia y sin regaños.`,
      ej: { tit: "Fragmento de un informe", txt: `| Área | Punto | Antes | Después |
|---|---|---|---|
| Contraseñas | Contraseña del correo única y larga | ✗ | ✓ (frase de 6 palabras) |
| 2FA | Correo con app autenticadora | ✗ | ✓ + códigos impresos |
| Aparatos | Celular actualizado | ✓ | ✓ |
| Respaldo | Copia desconectada de fotos | ✗ | ✓ disco externo mensual |
| Privacidad | Ubicación «siempre» en 9 apps | ✗ | ✓ solo 2 «mientras se usa» |
| IoT | Cámara con contraseña de fábrica | ✗ | ✓ (con permiso de mi mamá) |
**Puntaje H12:** 38 % → 81 %.` },
      herr: "H12",
      rubrica: [
        ["Cobertura de la auditoría", "Menos de 3 áreas", "3–4 áreas", "Las 7 áreas revisadas", "Además ayudé a otra persona con su auditoría"],
        ["Acciones correctivas", "Ninguna", "Algunas menores", "Todas las de prioridad alta", "Además las de prioridad media, con fechas para el resto"],
        ["Documentación", "Sin informe", "Informe incompleto", "Tabla antes/después y puntaje inicial y final", "Además reflexión y plan de revisión periódica"],
        ["Ética y privacidad", "Expuse datos sensibles o revisé aparatos ajenos sin permiso", "Algunos descuidos", "Sin datos sensibles en el informe y con permisos", "Además expliqué los riesgos a mi familia con respeto"]
      ],
      vida: "Agenda una revisión de seguridad cada seis meses. Tu informe de hoy será tu punto de comparación.",
      err: ["Escribir contraseñas o códigos en el informe.", "Revisar aparatos de otros sin permiso.", "Hacer el diagnóstico pero no corregir nada."],
      ejer: [["Menciona las 7 áreas de la auditoría.", "Cuentas y contraseñas, 2FA, aparatos, respaldos, privacidad, red de casa e IoT."], ["¿Qué nunca debe incluir tu informe?", "Contraseñas, códigos ni datos sensibles."], ["¿Qué herramienta del curso te da un puntaje de seguridad?", "H12, Mi plan de seguridad."]],
      quiz: [
        { t: "om", p: "¿Qué debe revisarse primero en una auditoría de cuentas?", o: ["El correo principal", "Un juego viejo", "El fondo de pantalla", "Nada"], c: 0, e: "Es la llave de las demás." },
        { t: "vf", p: "Está bien escribir tus contraseñas en el informe de auditoría para que quede completo.", c: false, e: "Anota solo si cumplen o no." },
        { t: "om", p: "¿Qué necesitas para revisar el router de tu casa?", o: ["Permiso de quien lo administra", "Nada", "Un virus", "Un dominio"], c: 0, e: "Solo en lo tuyo y con permiso." },
        { t: "vf", p: "Una auditoría útil incluye acciones correctivas, no solo el diagnóstico.", c: true, e: "Del papel a la práctica." },
        { t: "om", p: "¿Qué indica comparar el puntaje inicial y final de H12?", o: ["Cuánto mejoró tu seguridad", "Tu velocidad de internet", "Cuántos datos gastas", "Nada"], c: 0, e: "Antes y después." }
      ],
      res: ["Audita 7 áreas: cuentas, 2FA, aparatos, respaldos, privacidad, red e IoT.", "Solo en lo tuyo y con permiso.", "Corrige primero lo de prioridad alta.", "Documenta antes y después sin datos sensibles.", "Repite la auditoría periódicamente."]
    },
    {
      id: "27-5", t: "Proyecto D (opcional): la nube para un negocio", d: "Recomendación IaaS, PaaS o SaaS, respaldos y seguridad para un negocio ficticio.", min: 45,
      preg: "Una panadería con 3 sucursales quiere vender en línea, compartir documentos y no perder su información. ¿Qué le recomendarías?",
      obj: ["Analizar las necesidades digitales de un negocio.", "Recomendar servicios de nube con su justificación.", "Diseñar un plan de respaldos y seguridad para el negocio."],
      txt: `## El caso (ficticio)
**Panadería La Espiga** tiene 3 sucursales y 15 empleados. Hoy:
- Cada sucursal guarda las ventas en una hoja de cálculo en una computadora vieja.
- Usan correos personales gratuitos para hablar con proveedores.
- Quieren **vender pasteles por encargo en línea** y que los clientes paguen con tarjeta.
- Una sucursal perdió todos sus datos el año pasado cuando se descompuso el disco.
- Presupuesto ajustado; nadie en el equipo programa.

(También puedes inventar tu propio negocio: un consultorio, un taller, una escuela de idiomas.)

## Tu entregable
Un **informe de recomendación** (2–4 páginas o una presentación) con:

### 1. Necesidades
Lista lo que el negocio necesita: correo, documentos, ventas, tienda en línea, pagos, respaldos, comunicación interna, página web.

### 2. Propuesta por necesidad
| Necesidad | Modelo | Tipo de servicio | Por qué |
|---|---|---|---|
| Correo con dominio propio | SaaS | suite de oficina en la nube | profesional, sin servidores |
| … | … | … | … |
Recuerda la «pizza como servicio» (módulo 13): para un negocio sin programadores, casi todo conviene que sea **SaaS**.

### 3. Dominio y página
Qué dominio registrar, dónde alojar la página (estático o tienda en línea, módulo 19) y quién lo administrará.

### 4. Respaldos
Regla 3-2-1 aplicada al negocio, versiones, quién revisa y cada cuánto se prueba la restauración (lección 23.7).

### 5. Seguridad
- Cuentas individuales para cada empleado (no compartir contraseñas), gestor de contraseñas y **2FA obligatoria**.
- Capacitación contra **phishing** y el fraude del «proveedor que cambió su cuenta bancaria» (módulo 21).
- Actualizaciones, equipos con soporte, red de invitados para clientes (módulos 8 y 23).
- Pagos con proveedores certificados: la panadería **no** debe guardar datos de tarjetas.

### 6. Costos y riesgos
Estima costos mensuales (usa [H9](#/herramienta/H9) y valores ficticios), riesgos de dependencia de proveedores y plan si un servicio falla.

### 7. Plan de implementación
Qué hacer en el mes 1, 2 y 3, en orden de prioridad.`,
      ej: { tit: "Inicio de una recomendación", txt: `**Prioridad 1 (mes 1):** suite de oficina SaaS con correo @laespiga.ejemplo, documentos y videollamadas; 2FA obligatoria; migrar las hojas de ventas a una hoja compartida con versiones. *Resuelve la pérdida de datos y la comunicación.*
**Prioridad 2 (mes 2):** tienda en línea SaaS con pagos integrados y el dominio conectado (registros DNS, lección 19.4).
**Prioridad 3 (mes 3):** respaldo semanal exportado a un segundo servicio + simulacro de restauración; capacitación contra phishing.` },
      herr: "H9",
      rubrica: [
        ["Análisis de necesidades", "Incompleto", "Necesidades principales", "Todas las necesidades del caso", "Además prioriza según impacto y presupuesto"],
        ["Recomendación de nube", "Sin justificar", "Modelos con poca justificación", "IaaS/PaaS/SaaS justificados para cada necesidad", "Además compara alternativas y riesgos de dependencia"],
        ["Respaldos y seguridad", "Ausentes", "Mencionados sin plan", "Plan 3-2-1, 2FA, cuentas individuales y capacitación", "Además plan de respuesta ante incidentes"],
        ["Costos e implementación", "Ausentes", "Estimación vaga", "Costos estimados y plan de 3 meses", "Además indicadores para medir el éxito"]
      ],
      vida: "Piensa en un negocio de tu colonia: ¿qué le recomendarías? Muchas personas que aprenden esto ayudan a negocios familiares a organizarse.",
      err: ["Recomendar servidores propios (IaaS) a un negocio sin personal técnico.", "Olvidar los respaldos y la 2FA.", "Guardar datos de tarjetas en el propio negocio."],
      ejer: [["¿Qué modelo de nube conviene a un negocio sin programadores?", "Principalmente SaaS."], ["¿Por qué cada empleado debe tener su propia cuenta?", "Para no compartir contraseñas, controlar accesos y quitarlos cuando alguien se va."], ["¿Por qué usar un proveedor de pagos certificado?", "Para no guardar datos de tarjetas y reducir riesgos legales y de seguridad."]],
      quiz: [
        { t: "om", p: "¿Qué modelo de nube es una tienda en línea lista para usar?", o: ["SaaS", "IaaS", "Hardware propio", "Ninguno"], c: 0, e: "Software como servicio." },
        { t: "vf", p: "Un negocio debe tener respaldos aunque use servicios en la nube.", c: true, e: "La nube también puede fallar o borrarse por error." },
        { t: "om", p: "Un «proveedor» escribe que cambió su cuenta bancaria. ¿Qué haces?", o: ["Verificar por teléfono a un número conocido antes de pagar", "Pagar a la nueva cuenta", "Responder el correo con datos", "Ignorar a todos los proveedores"], c: 0, e: "Fraude común a negocios." },
        { t: "om", p: "¿Qué herramienta del curso compara servidor propio y nube?", o: ["H9", "H1", "H4", "H11"], c: 0, e: "Con valores editables." },
        { t: "vf", p: "Compartir una sola contraseña entre todos los empleados es una buena práctica.", c: false, e: "Cada quien su cuenta y 2FA." }
      ],
      res: ["Analiza las necesidades del negocio.", "Recomienda modelos de nube justificados (casi todo SaaS si no hay técnicos).", "Planea dominio, página y tienda.", "Respaldos 3-2-1, cuentas individuales, 2FA y capacitación.", "Estima costos y un plan de implementación por etapas."]
    },
    {
      id: "27-6", t: "Cierre y siguientes pasos", d: "Carreras en redes, nube, ciberseguridad y desarrollo web; certificaciones.", min: 25,
      preg: "Terminaste un recorrido de más de 140 horas por el internet. ¿Y ahora qué?",
      obj: ["Repasar los grandes aprendizajes del curso.", "Conocer carreras y caminos de estudio relacionados.", "Planear tus siguientes pasos."],
      txt: `## Lo que aprendiste
- El internet es una **red de redes** física, con cables bajo el mar, antenas, satélites y centros de datos.
- Los datos viajan en **paquetes** con direcciones IP, guiados por **protocolos** y por el **DNS**.
- La **nube** son computadoras de otros en centros de datos, ofrecidas como IaaS, PaaS y SaaS.
- Sabes cómo funcionan el **correo**, las **redes sociales**, el **streaming** y una **página web**, y hasta construiste una.
- Sabes **protegerte**: phishing, contraseñas, 2FA, actualizaciones, respaldos y privacidad.
- Conoces lo que viene: IoT, IA, satélites, 6G, cuántica, y los debates sobre un internet abierto y sostenible.

## Carreras relacionadas
| Área | Qué hace | Para empezar |
|---|---|---|
| **Redes y telecomunicaciones** | diseña y opera redes, wifi, fibra, telefonía | carreras de ingeniería en telecomunicaciones, electrónica o sistemas; certificaciones de redes |
| **Nube e infraestructura** | administra servidores, nubes y automatización | sistemas, Linux, certificaciones de proveedores de nube |
| **Ciberseguridad** | protege sistemas, responde a incidentes, hacking ético | redes y sistemas primero; competencias tipo CTF; certificaciones de seguridad |
| **Desarrollo web y de apps** | crea páginas, aplicaciones y servicios | HTML, CSS, JavaScript, un lenguaje de servidor, bases de datos |
| **Ciencia de datos e IA** | analiza datos y crea modelos | matemáticas, estadística, programación |
| **Soporte técnico** | ayuda a personas y empresas con sus equipos | gran puerta de entrada al sector |
| **Política y derecho digital** | regulación, privacidad, gobernanza | derecho, relaciones internacionales, comunicación |
Muchas de estas áreas tienen **alta demanda** y permiten trabajar a distancia. Varias certificaciones técnicas de nivel inicial pueden prepararse con material gratuito {dato}.

## Cómo seguir aprendiendo
- **Practica:** monta una red en casa con permiso, haz páginas, participa en retos de seguridad **legales** (competencias CTF), contribuye a proyectos de software libre.
- **Lee fuentes de calidad:** documentación oficial, organismos de estándares, sitios de divulgación serios.
- **Comunidades:** clubes escolares, grupos de usuarios, eventos de tecnología.
- **Ética siempre:** solo en lo tuyo y con permiso.

## Tu certificado
1. Aprueba los **exámenes de nivel** (sección [Exámenes](#/examenes)).
2. Aprueba el **examen final** de 50 preguntas con el 75 %.
3. Escribe tu nombre e imprime tu [certificado](#/certificado).

## Gracias
Ahora cada vez que abras un video, envíes un mensaje o veas el candado del navegador, sabrás el **viaje extraordinario** que hay detrás. Comparte lo que aprendiste: el internet es más seguro cuando más personas lo entienden.`,
      ej: { tit: "Un plan de 3 meses (ejemplo)", txt: `- **Mes 1:** publicar mi página (proyecto B) y aprender más CSS.
- **Mes 2:** hacer la auditoría de seguridad de mi familia (proyecto C) y explicar el phishing a mis abuelos.
- **Mes 3:** unirme a un club de programación o hacer un curso gratuito de redes; probar una competencia CTF para principiantes.` },
      sim: "S22",
      vida: "Escribe tus tres siguientes pasos y compártelos con alguien que te ayude a cumplirlos.",
      err: ["Pensar que para trabajar en tecnología hay que ser un genio de las matemáticas (hay caminos muy diversos).", "Practicar hacking en sistemas ajenos «para aprender».", "Dejar de aprender: la tecnología cambia rápido."],
      ejer: [["Menciona tres carreras relacionadas con este curso.", "Redes y telecomunicaciones, nube, ciberseguridad, desarrollo web, ciencia de datos e IA, soporte técnico, derecho digital."], ["¿Qué es una competencia CTF?", "Un reto legal de ciberseguridad donde se resuelven desafíos para encontrar «banderas»."], ["¿Qué necesitas para obtener tu certificado?", "Aprobar los exámenes de nivel y el examen final con el 75 %."]],
      quiz: [
        { t: "om", p: "¿Qué área profesional diseña y opera redes y fibra?", o: ["Redes y telecomunicaciones", "Contabilidad", "Diseño de moda", "Gastronomía"], c: 0, e: "Módulos 3–9." },
        { t: "vf", p: "Practicar hacking en sistemas ajenos sin permiso es una forma legítima de aprender.", c: false, e: "Usa retos legales como los CTF." },
        { t: "om", p: "¿Qué porcentaje necesitas en el examen final para el certificado?", o: ["75 %", "50 %", "100 %", "10 %"], c: 0, e: "50 preguntas." },
        { t: "vf", p: "Muchas carreras de tecnología permiten trabajar a distancia.", c: true, e: "Gracias al mismo internet." },
        { t: "om", p: "¿Cuál es la regla ética que acompaña todo el aprendizaje de seguridad?", o: ["Solo en lo tuyo y con permiso", "Todo vale si no te descubren", "Probar en la escuela sin avisar", "Ninguna"], c: 0, e: "La regla de oro del curso." }
      ],
      res: ["Entiendes el internet de punta a punta: física, protocolos, nube, servicios y seguridad.", "Hay carreras en redes, nube, ciberseguridad, desarrollo, datos y derecho digital.", "Sigue practicando con ética: solo en lo tuyo y con permiso.", "Aprueba los exámenes e imprime tu certificado.", "Comparte lo que aprendiste."]
    }
  ]
});
