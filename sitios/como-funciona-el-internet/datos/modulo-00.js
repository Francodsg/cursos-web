// M0. Bienvenida y cómo usar el curso
registrarModulo({
  id: "m0", n: 0, nivel: 0, titulo: "Bienvenida y cómo usar el curso", quizMin: 15, quizN: 10,
  objetivo: "Conocer el curso, las herramientas de la web y tu punto de partida.",
  clave: "bienvenida inicio diagnostico como usar",
  actividades: ["Anota en una libreta (o en las notas del celular) **10 cosas que haces en internet en un día normal**. Guárdala: la usarás en el proyecto final (M27).", "Recorre la web: abre el buscador, cambia al modo oscuro, entra al laboratorio y mira tu progreso."],
  sims: [], herr: [],
  evaluacion: "Quiz diagnóstico de 10 preguntas (15 min) sin calificación: sirve para saber desde dónde empiezas y qué ruta te conviene.",
  extra: [
    { t: "vf", p: "Internet y la web son exactamente lo mismo.", c: false, e: "Internet es la red física y lógica que une a millones de redes; la web es uno de los servicios que funcionan encima (como el correo o los videojuegos en línea). Lo verás en la lección 1.4." },
    { t: "om", p: "¿Qué hace el DNS?", o: ["Traduce nombres como «wikipedia.org» a direcciones IP", "Acelera el wifi", "Guarda tus fotos", "Bloquea los virus"], c: 0, e: "El DNS es como la agenda de contactos del internet: convierte nombres fáciles de recordar en los números que usan las máquinas (M6)." },
    { t: "om", p: "La mayor parte del tráfico de internet entre continentes viaja por…", o: ["satélites", "cables submarinos de fibra óptica", "ondas de radio de alta potencia", "líneas telefónicas de cobre"], c: 1, e: "Cerca del 99 % del tráfico intercontinental viaja por cables de fibra óptica tendidos en el fondo del mar (M7)." },
    { t: "vf", p: "«La nube» significa que tus archivos flotan en el aire o en el espacio.", c: false, e: "La nube son computadoras (servidores) en centros de datos de alguna empresa, conectadas por internet (M12)." },
    { t: "om", p: "Un plan de internet de 100 Mbps descarga como máximo…", o: ["100 megabytes por segundo", "12,5 megabytes por segundo", "1 gigabyte por segundo", "100 archivos por segundo"], c: 1, e: "Mbps son megabits por segundo; un byte tiene 8 bits: 100 ÷ 8 = 12,5 MB/s (lección 3.5)." },
    { t: "om", p: "¿Cuál de estas contraseñas es más difícil de adivinar?", o: ["Pa$$w0rd!", "Maria1990", "nube-tigre-faro-cacao-ruta", "123456789"], c: 2, e: "Una frase de varias palabras al azar es larga, fácil de recordar y muy difícil de adivinar. Cambiar letras por símbolos en palabras comunes casi no ayuda (M22)." },
    { t: "om", p: "Te llega un SMS: «Tu paquete está retenido, paga 25 pesos aquí: bit.ly/…». ¿Qué haces?", o: ["Pago rápido para no perder el paquete", "No abro el enlace; si espero un paquete, entro yo a la página oficial de la paquetería", "Respondo pidiendo más información", "Reenvío el mensaje a mis contactos para avisarles"], c: 1, e: "Es un caso típico de *smishing* (phishing por SMS). Nunca entres desde el enlace del mensaje (M21)." },
    { t: "om", p: "¿Qué es un servidor?", o: ["Una computadora que ofrece un servicio a otras a través de la red", "Una persona que trabaja en soporte técnico", "Un cable especial", "Un tipo de virus"], c: 0, e: "Un servidor es una computadora (con su programa) que responde peticiones: páginas, correos, videos, archivos (M10)." },
    { t: "vf", p: "El 5G es la quinta generación de redes de telefonía móvil.", c: true, e: "Así es: 1G, 2G, 3G, 4G y 5G son generaciones de redes celulares; cada una trajo más velocidad y nuevos usos (M9)." },
    { t: "om", p: "¿Qué tienen en común Gmail, Netflix y Google Drive?", o: ["Son SaaS: programas que usas por internet sin instalarlos ni administrar servidores", "Son tipos de hardware", "Funcionan sin internet", "Son redes sociales"], c: 0, e: "Son ejemplos de software como servicio (SaaS), uno de los modelos de la nube (M13)." }
  ],
  lecciones: [
    {
      id: "0-1", e: true, t: "Bienvenida: el viaje de un clic", d: "Lo que pasa en un segundo al abrir un video; mapa de niveles y rutas.", min: 15,
      preg: "Tocas un video en tu celular y empieza a reproducirse en menos de un segundo. ¿Cuántas máquinas, cables y países crees que participaron?",
      obj: ["Describir a grandes rasgos qué ocurre cuando usas internet.", "Conocer la organización del curso en niveles, módulos y lecciones.", "Elegir una ruta de aprendizaje."],
      txt: `Haz la prueba mental. Tocas un video. En ese instante tu celular:

1. Envía una señal de radio al **router wifi** de tu casa (o a una **antena celular**).
2. El router la pasa a tu **proveedor de internet** por fibra óptica o cable.
3. Tu proveedor pregunta al **DNS** en qué dirección está el servicio de video.
4. La petición viaja, partida en **paquetes**, de **router en router** —a veces por **cables submarinos** que cruzan océanos— hasta un **servidor** dentro de un **centro de datos**, o hasta una copia cercana del video en una **CDN**.
5. El servidor responde y miles de paquetes regresan por el mismo tipo de camino. Tu app los ordena, los descomprime y los muestra.

Todo eso ocurre en milisegundos (milésimas de segundo), millones de veces por segundo en todo el planeta, y casi nadie lo nota. Este curso te enseña **qué es cada una de esas piezas y cómo funciona por dentro**.

!!dia viaje

## Cómo está organizado
El curso tiene **9 niveles**, **28 módulos** y **222 lecciones**, con una duración estimada de unas 144 horas (incluye lectura, actividades, simulaciones y quizzes):

| Nivel | De qué trata |
|---|---|
| 0 | Bienvenida (este módulo) |
| 1 | Las bases: qué es el internet, su historia, bits y velocidad |
| 2 | Cómo viajan los datos: paquetes, IP, protocolos, DNS, fibra y cables submarinos |
| 3 | Conectarte: wifi, router y redes móviles 4G y 5G |
| 4 | Servidores, centros de datos y la nube (IaaS, PaaS, SaaS) |
| 5 | Por dentro: correo, redes sociales, mensajería y streaming |
| 6 | Cómo funciona una página web y cómo publicar la tuya |
| 7 | Ciberseguridad básica: hackers, phishing, contraseñas y cifrado |
| 8 | El futuro: IoT, inteligencia artificial, satélites, 6G y proyecto final |

Cada lección sigue la misma plantilla: una **pregunta inicial**, **objetivos**, la **explicación**, un recuadro **«Por dentro»** con el detalle técnico (opcional), un **ejemplo**, una **práctica** (simulación o herramienta), **«En tu vida diaria»**, **mitos y errores frecuentes**, **ejercicios** con solución, un **mini-quiz** de 5 preguntas y un **resumen**. Las lecciones marcadas con ★ son esenciales.

## Elige tu ruta
- **Ruta completa:** todos los módulos en orden. Recomendada si quieres entender el internet a fondo.
- **Ruta exprés (≈ 45 h):** solo las lecciones ★.
- **Rutas temáticas:** «Usuario seguro», «Cómo viajan los datos», «La nube y los servidores», «Haz tu página web» y «Por dentro de las apps».

Puedes cambiar de ruta cuando quieras en el [mapa del curso](#/curso). No hay bloqueos: puedes estudiar en cualquier orden.

> No necesitas saber nada de tecnología para empezar. Solo curiosidad y ganas de preguntarte «¿y esto cómo funciona?».`,
      ej: { tit: "Un mensaje de WhatsApp de México a España", txt: `Cuando una persona en Monterrey envía un mensaje a su prima en Sevilla, el mensaje se **cifra** en su celular, sale por el wifi o por la red 4G, entra a la red de su proveedor, cruza Estados Unidos por fibra, atraviesa el Atlántico por un cable submarino, llega a un centro de datos de la empresa de mensajería y de ahí se reenvía al celular de la prima. Recorre más de 9 000 km y, en condiciones normales, tarda una fracción de segundo. En el [viaje de un clic](#/viaje-de-un-clic) verás este recorrido paso a paso.` },
      vida: "La próxima vez que algo «cargue lento», piensa en que hay muchas piezas en el camino: tu wifi, tu proveedor, el servidor… Al terminar el curso sabrás identificar en cuál está el problema.",
      err: ["Pensar que internet es «una cosa» en un solo lugar: es una red de miles de redes repartidas por todo el mundo.", "Creer que hay que saber programar para entender cómo funciona: este curso empieza desde cero.", "Pensar que «la nube» no tiene nada físico: son edificios llenos de computadoras."],
      ejer: [["Nombra tres piezas que participan cuando abres un video.", "Por ejemplo: el router wifi, el proveedor de internet, el DNS, los routers del camino, los cables de fibra, el servidor en un centro de datos."], ["¿Qué ruta te conviene si solo quieres aprender a protegerte en internet?", "La ruta temática «Usuario seguro»."]],
      quiz: [
        { t: "om", p: "¿Cuántos niveles tiene el curso (contando la bienvenida)?", o: ["3", "9", "28", "222"], c: 1, e: "Son 9 niveles (del 0 al 8), con 28 módulos y 222 lecciones." },
        { t: "om", p: "¿Qué significa la estrella ★ junto a una lección?", o: ["Que es difícil", "Que es esencial y forma parte de la ruta exprés", "Que es opcional", "Que tiene video"], c: 1, e: "Las lecciones ★ son las esenciales; la ruta exprés solo incluye esas." },
        { t: "vf", p: "Para seguir este curso necesitas saber programar.", c: false, e: "El curso empieza desde cero; la programación aparece solo en el Nivel 6 y se explica paso a paso." },
        { t: "om", p: "En el viaje de un clic, ¿dónde suele estar el servidor que responde?", o: ["En tu bolsillo", "En un centro de datos (o en una copia cercana de una CDN)", "Dentro del router", "En un satélite siempre"], c: 1, e: "Los servicios grandes tienen sus servidores en centros de datos y copias cercanas en redes de distribución de contenido (CDN)." },
        { t: "vf", p: "En este curso puedes estudiar los módulos en cualquier orden.", c: true, e: "Es «modo libre»: no hay bloqueos, aunque la ruta completa sigue un orden recomendado." }
      ],
      res: ["Usar internet implica muchas piezas: wifi o antena, proveedor, DNS, routers, cables, servidores.", "Todo ocurre en milisegundos.", "El curso tiene 9 niveles, 28 módulos y 222 lecciones.", "Las lecciones ★ forman la ruta exprés.", "Puedes elegir una ruta temática según lo que te interese."]
    },
    {
      id: "0-2", t: "Cómo estudiar con esta web", d: "Buscador, progreso, quizzes, modo oscuro, laboratorio y copia de tu progreso.", min: 15,
      preg: "¿Dónde se guarda tu avance en este curso si nunca creaste una cuenta?",
      obj: ["Usar el buscador, el mapa del curso y el laboratorio.", "Entender cómo se guarda tu progreso y cómo respaldarlo.", "Saber cómo se completa una lección y cómo se aprueba un módulo."],
      txt: `## El buscador
Arriba está el buscador (en la computadora puedes pulsar la tecla **/** para ir directo). Busca lecciones, términos del glosario, simulaciones y herramientas. Entiende sinónimos —«clave» encuentra «contraseña», «wi-fi» encuentra «wifi»— y tolera pequeños errores de escritura. Si escribes una pregunta como «qué es el DNS», te muestra una **respuesta rápida** del glosario.

## Tu progreso
Tu avance se guarda **en tu navegador** (en una memoria llamada *almacenamiento local*). Eso tiene ventajas y riesgos, como verás en el módulo de la nube:
- **Ventaja:** no necesitas cuenta, nada se envía a ningún servidor y funciona sin internet.
- **Riesgo:** si borras los datos del navegador o cambias de aparato, el progreso no te sigue.

Por eso en [Mi progreso](#/progreso) puedes **exportar** tu progreso a un archivo e **importarlo** en otro aparato. Es tu primera aplicación de la regla de oro de los respaldos (lección 12.4).

## Cómo se completa una lección
Una lección queda **completada** cuando llegas al final y respondes su **mini-quiz** de 5 preguntas (también puedes marcarla a mano). Cada módulo tiene un **quiz de módulo** de 15 o 20 preguntas al azar que se aprueba con el 70 %. Cada nivel termina con un **examen de nivel**, y el curso con un **examen final** de 50 preguntas que se aprueba con el 75 % y da un certificado.

## El laboratorio
En el [laboratorio](#/laboratorio) están las **30 simulaciones** (paquetes viajando, DNS, wifi, nube, phishing…) y las **13 herramientas** (conversor de bits y bytes, tiempo de descarga, analizador de direcciones IP y de URL, generador de frases de contraseña…). Ninguna se conecta a internet: todo ocurre en tu navegador.

## Modo claro y oscuro
El botón ☾/☀ de arriba cambia el tema. Si no eliges, la web sigue la preferencia de tu sistema.

?> En el celular, la barra de abajo te lleva a Inicio, Curso, Buscar, Laboratorio y Progreso. El menú ☰ tiene todo lo demás.`,
      dentro: `El progreso se guarda con la interfaz **localStorage** del navegador, bajo la clave \`internet-progreso-v1\`. Es un texto en formato JSON (un formato de datos muy usado en la web). La «v1» es la versión: si en el futuro cambia la forma de guardar los datos, la web sabe convertir los datos antiguos. Si el navegador no permite guardar (por ejemplo, en algunas ventanas privadas), la web funciona igual pero solo en memoria, y te avisa arriba.`,
      ej: { tit: "Pasar tu progreso de la computadora al celular", txt: `1. En la computadora, entra a [Mi progreso](#/progreso) y pulsa **Exportar progreso**: se descarga un archivo \`progreso-internet.json\`.
2. Envíate ese archivo (por correo, por una carpeta en la nube o por un cable).
3. En el celular, abre el curso, entra a Mi progreso y pulsa **Importar progreso**. Elige el archivo.` },
      vida: "Muchas apps guardan datos solo en tu aparato. Pregúntate siempre: si pierdo este celular, ¿pierdo también esto? Si la respuesta es sí, necesitas un respaldo.",
      err: ["Creer que el progreso está «en internet»: está solo en este navegador.", "Usar el modo incógnito y esperar que el progreso se conserve al cerrarlo.", "Olvidar exportar el progreso antes de borrar los datos del navegador."],
      ejer: [["¿Qué pasa con tu progreso si abres el curso en otro navegador?", "No aparece, porque cada navegador tiene su propio almacenamiento. Debes exportarlo e importarlo."], ["¿Qué necesitas para que una lección cuente como completada?", "Llegar al final y responder su mini-quiz (o marcarla a mano)."]],
      quiz: [
        { t: "om", p: "¿Dónde se guarda tu progreso?", o: ["En un servidor del curso", "En tu navegador, en este aparato", "En tu correo", "En la nube automáticamente"], c: 1, e: "Se guarda en el almacenamiento local del navegador; no se envía a ningún lado." },
        { t: "om", p: "¿Con qué porcentaje se aprueba un quiz de módulo?", o: ["50 %", "70 %", "90 %", "100 %"], c: 1, e: "Los quizzes de módulo y los exámenes de nivel se aprueban con el 70 %; el examen final, con el 75 %." },
        { t: "vf", p: "Las simulaciones del laboratorio se conectan a servidores reales.", c: false, e: "Todas funcionan dentro de tu navegador, sin conexión." },
        { t: "om", p: "¿Para qué sirve exportar el progreso?", o: ["Para compartirlo en redes sociales", "Para tener un respaldo y pasarlo a otro aparato", "Para borrar el curso", "Para cambiar de idioma"], c: 1, e: "Exportar crea un archivo con tu avance que puedes importar en otro aparato o guardar como respaldo." },
        { t: "om", p: "En la computadora, ¿qué tecla te lleva al buscador?", o: ["Enter", "/", "Esc", "F5"], c: 1, e: "La tecla «/» pone el cursor en el buscador." }
      ],
      res: ["El buscador entiende sinónimos, tolera errores y da respuestas rápidas.", "El progreso se guarda solo en tu navegador.", "Exporta tu progreso para respaldarlo o cambiar de aparato.", "Una lección se completa al terminar su mini-quiz.", "El laboratorio tiene 30 simulaciones y 13 herramientas sin conexión."]
    },
    {
      id: "0-3", e: true, t: "¿Cuánto sabes del internet?", d: "Diagnóstico y reglas del curso: seguridad defensiva y todo se simula.", min: 20,
      preg: "Si alguien te pregunta «¿qué es el internet?», ¿qué responderías en una sola frase?",
      obj: ["Reconocer lo que ya sabes y lo que te falta.", "Conocer las reglas éticas del curso sobre ciberseguridad.", "Hacer el quiz diagnóstico."],
      txt: `Antes de empezar, conviene saber desde dónde partes. Al final de este módulo hay un **quiz diagnóstico** de 10 preguntas que no cuenta para nada: solo te dice qué ruta te conviene.

## Lo que muchas personas creen (y lo que verás)
| Idea común | Lo que aprenderás |
|---|---|
| «Internet llega por el aire.» | La mayor parte viaja por **fibra óptica**, incluso bajo el mar (M7). |
| «La nube está en el cielo.» | Son **centros de datos**: edificios llenos de servidores (M11–M12). |
| «Internet es lo mismo que Google o que la web.» | La web es solo **un servicio** del internet (M1). |
| «Si tiene candado, la página es segura.» | El candado solo dice que la conexión va **cifrada**, no que el sitio sea honesto (M5, M21). |
| «Más megas siempre arreglan el wifi lento.» | Muchas veces el problema es la **cobertura** del wifi (M8). |
| «A mí no me van a hackear, no soy importante.» | La mayoría de los ataques son **automáticos y masivos** (M20). |

## Las reglas del curso
1. **Todo se simula.** Las redes, servidores, correos y ataques son simulaciones dentro de tu navegador. No necesitas internet y nada sale de tu aparato.
2. **Ciberseguridad defensiva.** El Nivel 7 explica cómo funcionan los ataques **para que puedas reconocerlos y defenderte**. Entrar sin permiso a una cuenta, un aparato o una red ajena es un delito en casi todos los países, aunque «solo sea para probar».
3. **Solo con lo tuyo y con permiso.** Las actividades prácticas se hacen en tus propios aparatos y cuentas. Si un aparato no es tuyo (el router de la casa, la computadora de la escuela), pide permiso a quien lo administra antes de cambiar algo.
4. **Las cifras cambian.** Usuarios, velocidades o número de cables cambian cada año. Cuando veas la etiqueta {dato}, la cifra viene con su fuente y su año.

!> Nunca compartas contraseñas, códigos de verificación ni datos bancarios durante una actividad del curso. Ninguna actividad te los pide.

## Tu compromiso
Antes de seguir, piensa en esta frase: *«Uso lo que aprendo para entender y protegerme, y para ayudar a otros a protegerse»*. Si estás de acuerdo, ¡empecemos!`,
      ej: { tit: "Por qué importa el orden", txt: `Una persona que no sabe qué es un dominio no puede detectar que «banco-seguro.com.ofertas.xyz» **no** es la página de su banco. Por eso el curso primero explica cómo funciona el internet (direcciones, DNS, dominios) y después la ciberseguridad: entender el funcionamiento es la mejor defensa.` },
      vida: "Pregunta a dos personas de tu familia qué creen que es «la nube». Anota sus respuestas: al terminar el Nivel 4 podrás explicárselo.",
      err: ["Pensar que probar contraseñas en cuentas ajenas «no es para tanto»: es acceso no autorizado y es delito.", "Creer que el candado del navegador garantiza que un sitio es legítimo.", "Pensar que hay que tener equipo caro para aprender redes: basta con este curso y un celular."],
      ejer: [["¿Por qué el curso enseña cómo funcionan los ataques?", "Para que puedas reconocerlos y defenderte, no para atacar a otros."], ["¿Qué significa la etiqueta «dato que cambia»?", "Que la cifra cambia con el tiempo y viene acompañada de su fuente y su año."]],
      quiz: [
        { t: "vf", p: "Probar contraseñas en la cuenta de otra persona sin su permiso es legal si no le robas nada.", c: false, e: "Entrar sin autorización a una cuenta o sistema ajeno es un delito en casi todos los países, aunque no se robe nada." },
        { t: "om", p: "¿Qué indica el candado junto a la dirección de una página?", o: ["Que el sitio es de una empresa honesta", "Que la conexión entre tu navegador y el sitio va cifrada", "Que el sitio no tiene virus", "Que el sitio es del gobierno"], c: 1, e: "El candado indica cifrado (HTTPS), no honestidad. Los sitios falsos también pueden tenerlo." },
        { t: "om", p: "¿Por dónde viaja la mayor parte del internet?", o: ["Por el aire", "Por cables, sobre todo de fibra óptica", "Por satélites", "Por la red eléctrica"], c: 1, e: "Aunque la última parte sea inalámbrica (wifi o celular), casi todo el recorrido es por cables de fibra óptica." },
        { t: "om", p: "Si quieres cambiar la configuración del router de tu casa y no eres quien lo administra, ¿qué haces?", o: ["Lo cambio sin avisar", "Pido permiso a quien lo administra", "Busco la contraseña en internet", "Reinicio el router de fábrica"], c: 1, e: "Regla del curso: solo con lo tuyo y con permiso." },
        { t: "vf", p: "Las actividades del curso nunca te pedirán contraseñas ni códigos de verificación.", c: true, e: "Exacto. Si algo te pide esos datos, desconfía." }
      ],
      res: ["El quiz diagnóstico no cuenta: solo orienta tu ruta.", "Muchas ideas comunes sobre internet son mitos.", "Todo en el curso se simula, sin conexión.", "La ciberseguridad se aprende para defenderse; atacar sin permiso es delito.", "Practica solo con lo tuyo y con permiso."]
    }
  ]
});
