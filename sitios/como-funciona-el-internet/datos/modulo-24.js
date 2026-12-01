// M24. El internet de las cosas (IoT)
registrarModulo({
  id: "m24", n: 24, nivel: 8, titulo: "El internet de las cosas (IoT)", quizMin: 25, quizN: 15,
  objetivo: "Explicar qué es el internet de las cosas, cómo se conectan los objetos y cómo usarlos con seguridad.",
  clave: "internet de las cosas iot sensor actuador casa inteligente asistente de voz foco inteligente camara zigbee thread matter lorawan nb-iot ciudad inteligente agricultura wearable reloj inteligente botnet mirai contrasena de fabrica red de invitados",
  actividades: ["**Inventario de aparatos conectados** de tu casa: anota cada uno (tele, bocina, cámara, foco, consola, impresora…), cómo se conecta, si cambiaste su contraseña de fábrica y si recibe actualizaciones. Califica su riesgo: bajo, medio o alto.", "Juega con S28: arma reglas para la casa y observa qué pasa si se cae internet o si alguien entra con la contraseña de fábrica."],
  sims: ["S28"], herr: [], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "rel", p: "Relaciona cada parte de un sistema IoT con su función.", pares: [["Sensor", "Mide algo del mundo (temperatura, movimiento)"], ["Actuador", "Hace algo en el mundo (encender, abrir)"], ["Conectividad", "Envía y recibe datos"], ["Nube o central", "Guarda datos y decide con reglas"]], e: "Lección 24.1.", lec: "24-1" },
    { t: "om", p: "¿Qué hizo famosa a la botnet Mirai en 2016?", o: ["Usó cámaras y routers con contraseñas de fábrica para un gran DDoS", "Cifró hospitales", "Robó contraseñas de bancos por correo", "Apagó satélites"], c: 0, e: "Probaba contraseñas como admin/admin.", lec: "24-6" },
    { t: "om", p: "¿Qué es lo primero que haces al instalar una cámara conectada nueva?", o: ["Cambiar la contraseña de fábrica y actualizarla", "Apuntarla a la calle", "Compartir su enlace en redes", "Nada"], c: 0, e: "Las contraseñas de fábrica están publicadas en internet.", lec: "24-7" },
    { t: "vf", p: "Matter es un estándar para que aparatos de distintas marcas de la casa inteligente funcionen juntos.", c: true, e: "Usa wifi, Ethernet y Thread.", lec: "24-2" },
    { t: "om", p: "¿Qué tecnología conviene para un sensor en el campo que envía pocos datos a kilómetros de distancia con una batería que dura años?", o: ["LoRaWAN", "Wifi 6", "Bluetooth", "Fibra óptica"], c: 0, e: "Largo alcance y bajo consumo.", lec: "24-2" }
  ],
  lecciones: [
    {
      id: "24-1", e: true, t: "Qué es el internet de las cosas", d: "Sensores, actuadores, conexión y nube.", min: 35,
      preg: "Un foco, un reloj, un refrigerador y un semáforo se conectan a internet. ¿Para qué querría internet un foco?",
      obj: ["Definir el internet de las cosas.", "Identificar sensores, actuadores, conectividad y plataforma.", "Reconocer beneficios y costos del IoT."],
      txt: `El **internet de las cosas** (IoT, del inglés *Internet of Things*) es la conexión a internet de **objetos cotidianos** que no son computadoras: focos, cerraduras, relojes, medidores de luz, sensores de cultivo, autos, semáforos. Se calcula que hay **más de 15 000 millones** de aparatos IoT conectados en el mundo, más que personas {dato} (estimaciones de la industria, 2024).

El término lo popularizó **Kevin Ashton** en 1999. Un antecedente divertido: a principios de los años ochenta, en la Universidad Carnegie Mellon, una máquina de refrescos conectada a la red avisaba si había latas frías; y en 1991, en Cambridge, una cámara mostraba en la red si había café en la cafetera.

## Las cuatro piezas
1. **Sensores:** miden algo del mundo físico: temperatura, humedad, luz, movimiento, ubicación, ritmo cardiaco, consumo de electricidad.
2. **Actuadores:** hacen algo en el mundo: encender un foco, abrir una válvula de riego, cerrar una puerta, mover un motor.
3. **Conectividad:** wifi, Bluetooth, redes celulares, Zigbee, LoRa… (lección 24.2).
4. **Plataforma:** una **app**, una **central** en casa o un servicio en la **nube** que guarda datos, muestra gráficas y ejecuta **reglas** («si hay movimiento y es de noche, enciende el foco»).

## Del dato a la acción
\`\`\`
Sensor (mide) → Conexión → Plataforma (decide con reglas o IA) → Conexión → Actuador (actúa)
                                     ↓
                              App en tu celular (ves y controlas)
\`\`\`

## Beneficios
- **Comodidad:** controlar la casa con la voz o desde lejos.
- **Ahorro:** termostatos y riego que se ajustan solos; medidores que detectan fugas.
- **Seguridad y salud:** alarmas de humo conectadas, relojes que detectan caídas.
- **Eficiencia en ciudades e industria:** semáforos que se adaptan al tráfico, máquinas que avisan antes de fallar (mantenimiento predictivo).

## Costos y riesgos
- **Seguridad:** muchos aparatos baratos tienen contraseñas débiles y nunca se actualizan (lección 24.6).
- **Privacidad:** cámaras, micrófonos y sensores recogen datos muy íntimos.
- **Dependencia:** si se cae internet o la empresa cierra el servicio, el aparato puede quedar inútil.
- **Basura electrónica:** aparatos que se desechan cuando dejan de recibir soporte (lección 26.8).`,
      ej: { tit: "Un riego inteligente", txt: `- **Sensor:** humedad del suelo = 18 %.
- **Plataforma:** regla «si la humedad baja de 25 % y no va a llover en las próximas 12 horas, regar 10 minutos». Consulta el pronóstico en internet.
- **Actuador:** abre la válvula de riego.
- **App:** te avisa «Se regó la zona 2 a las 6:00 (ahorro estimado: 30 % de agua)».` },
      sim: "S28",
      vida: "Cuenta cuántos aparatos conectados hay en tu casa además de celulares y computadoras. Muchas personas se sorprenden: tele, bocinas, consola, impresora, focos…",
      err: ["Pensar que el IoT es solo «la casa inteligente».", "Creer que todos los aparatos IoT necesitan internet para funcionar (algunos trabajan en local).", "Ignorar la privacidad de los datos que recogen los sensores."],
      ejer: [["¿Cuál es la diferencia entre un sensor y un actuador?", "El sensor mide algo del mundo; el actuador hace algo en el mundo."], ["Da un ejemplo de regla de una casa inteligente.", "Si hay movimiento en el pasillo y es de noche, encender el foco al 30 %."], ["Menciona dos riesgos del IoT.", "Seguridad débil, privacidad, dependencia de internet o de la empresa, basura electrónica."]],
      quiz: [
        { t: "om", p: "¿Qué es el internet de las cosas?", o: ["Objetos cotidianos conectados a internet", "Una red social", "Un tipo de cable", "Un navegador"], c: 0, e: "Focos, relojes, sensores…" },
        { t: "om", p: "Un termómetro conectado es un…", o: ["Sensor", "Actuador", "Router", "Servidor DNS"], c: 0, e: "Mide algo." },
        { t: "om", p: "Una cerradura que se abre desde la app es un…", o: ["Actuador", "Sensor", "Cable", "Navegador"], c: 0, e: "Hace algo en el mundo." },
        { t: "vf", p: "Hoy hay más aparatos IoT conectados que personas en el mundo.", c: true, e: "Más de 15 000 millones (dato que cambia)." },
        { t: "vf", p: "El IoT no tiene riesgos de privacidad.", c: false, e: "Cámaras, micrófonos y sensores recogen datos íntimos." }
      ],
      res: ["IoT: objetos cotidianos conectados a internet.", "Piezas: sensores, actuadores, conectividad y plataforma con reglas.", "Beneficios: comodidad, ahorro, salud, eficiencia.", "Riesgos: seguridad, privacidad, dependencia y basura electrónica.", "Hay más aparatos IoT que personas."]
    },
    {
      id: "24-2", t: "Cómo se conecta un objeto", d: "Wifi, Bluetooth, Zigbee, Thread, Matter, LoRaWAN y NB-IoT.", min: 35,
      preg: "Un foco necesita poca energía y pocos datos; una cámara, muchos datos. Un sensor en el campo está a kilómetros del router. ¿Sirve la misma conexión para todos?",
      obj: ["Comparar las tecnologías de conexión del IoT.", "Elegir la conexión según alcance, consumo y datos.", "Explicar qué resuelve el estándar Matter."],
      txt: `Cada aparato IoT necesita un equilibrio distinto entre **alcance**, **consumo de energía** y **cantidad de datos**. Por eso existen muchas tecnologías.

## Las principales
| Tecnología | Alcance | Consumo | Datos | Usos típicos |
|---|---|---|---|---|
| **Wifi** (lección 8.2) | casa | alto | muchos | cámaras, bocinas, teles, enchufes |
| **Bluetooth / BLE** (lección 9.8) | metros | muy bajo | pocos | relojes, pulseras, audífonos, etiquetas de rastreo |
| **Zigbee** | casa (red en malla) | muy bajo | pocos | focos, sensores de puertas, interruptores |
| **Thread** | casa (red en malla, usa IPv6) | muy bajo | pocos | sensores y aparatos compatibles con Matter |
| **LoRaWAN** | kilómetros | muy bajo | muy pocos | sensores de campo, medidores de agua, ciudades |
| **NB-IoT / LTE-M** (celular) | kilómetros (red celular) | bajo | pocos | medidores, rastreadores, contenedores de basura |
| **5G** (lección 9.4) | celular | variable | muchos | industria, autos, cámaras de alta calidad |
| **Ethernet** | cable | — | muchos | aparatos fijos que necesitan estabilidad |

## Redes en malla
En **Zigbee** y **Thread**, cada aparato conectado a la luz (como un foco o un enchufe) **repite** la señal para los demás, formando una **malla**: cuantos más aparatos, más alcance y más caminos alternativos (como en la lección 8.6).

## Puentes y centrales
Los aparatos Zigbee o Thread no hablan directamente con el wifi: necesitan un **puente** o **central** (*hub*), o un aparato que haga ese papel (algunas bocinas inteligentes o routers lo incluyen).

## Matter: un idioma común
Durante años, cada marca tenía su propio sistema y sus aparatos no se entendían entre sí. **Matter** (2022) es un estándar abierto impulsado por las principales empresas del sector para que aparatos de distintas marcas funcionen juntos y con los distintos asistentes de voz. Funciona sobre **wifi, Ethernet y Thread**, y permite el control **local** (sin pasar por la nube), lo que mejora la rapidez y la privacidad.

## Batería de años
Un sensor de puerta con Zigbee o un medidor con LoRaWAN pueden funcionar **años con una pila** porque:
- «Duermen» casi todo el tiempo y despiertan solo para enviar un dato.
- Envían mensajes diminutos (unos cuantos bytes).
- Usan radios de bajo consumo.`,
      ej: { tit: "Elegir la conexión", txt: `| Aparato | Conexión recomendada | Por qué |
|---|---|---|
| Cámara de la entrada | wifi (o Ethernet) | video: muchos datos |
| Sensor de ventana | Zigbee o Thread | pila de años, pocos datos |
| Medidor de humedad en una parcela a 3 km | LoRaWAN | largo alcance, bajo consumo |
| Collar de rastreo de una vaca | NB-IoT o LoRaWAN | ubicación cada hora en zona rural |
| Reloj inteligente | Bluetooth con el celular | bajo consumo, cerca del teléfono |` },
      sim: "S28",
      vida: "Revisa la caja o la app de algún aparato inteligente de tu casa: ¿usa wifi, Bluetooth, Zigbee, Thread o es compatible con Matter?",
      err: ["Pensar que todos los aparatos inteligentes usan wifi.", "Comprar aparatos de ecosistemas incompatibles sin revisar.", "Esperar que un sensor de pila use wifi y dure años."],
      ejer: [["¿Por qué un sensor de puerta Zigbee dura años con una pila?", "Porque duerme casi siempre, envía pocos datos y usa una radio de bajo consumo."], ["¿Qué es una red en malla?", "Una red donde los aparatos repiten la señal para los demás, extendiendo el alcance."], ["¿Qué problema resuelve Matter?", "Que aparatos de distintas marcas funcionen juntos con distintos asistentes, incluso de forma local."]],
      quiz: [
        { t: "om", p: "¿Qué tecnología usarías para una cámara de video?", o: ["Wifi o Ethernet", "LoRaWAN", "Zigbee", "NFC"], c: 0, e: "Necesita muchos datos." },
        { t: "om", p: "¿Qué tecnología tiene alcance de kilómetros con bajo consumo?", o: ["LoRaWAN", "Bluetooth", "Wifi", "USB"], c: 0, e: "Ideal para el campo." },
        { t: "vf", p: "En Zigbee y Thread los aparatos pueden repetir la señal formando una malla.", c: true, e: "Más aparatos, más alcance." },
        { t: "om", p: "¿Qué es Matter?", o: ["Un estándar para que aparatos de distintas marcas funcionen juntos", "Un virus", "Una red social", "Un satélite"], c: 0, e: "Lanzado en 2022." },
        { t: "vf", p: "Todos los aparatos IoT se conectan por wifi.", c: false, e: "Hay muchas tecnologías según la necesidad." }
      ],
      res: ["Cada aparato equilibra alcance, consumo y datos.", "Wifi para muchos datos; BLE, Zigbee y Thread para bajo consumo en casa.", "LoRaWAN y NB-IoT para kilómetros con poca energía.", "Zigbee y Thread forman mallas y usan una central.", "Matter busca que todas las marcas se entiendan."]
    },
    {
      id: "24-3", t: "La casa inteligente", d: "Focos, cámaras, asistentes de voz y rutinas.", min: 35,
      preg: "«Oye, apaga las luces». ¿Qué viaje hace esa frase antes de que se apague el foco?",
      obj: ["Describir los aparatos típicos de una casa inteligente.", "Explicar cómo funciona un asistente de voz.", "Diseñar rutinas útiles y respetuosas de la privacidad."],
      txt: `Una **casa inteligente** combina aparatos conectados que se controlan desde el celular, con la voz o con **rutinas** automáticas.

## Aparatos comunes
| Aparato | Qué hace |
|---|---|
| Focos y enchufes inteligentes | encender, apagar, atenuar, cambiar color, programar horarios; medir consumo |
| Termostatos y aires acondicionados | ajustar la temperatura según horario y presencia |
| Cámaras y timbres con video | ver quién está en la puerta, grabar movimiento |
| Cerraduras | abrir con el celular o un código; registro de entradas |
| Sensores | puertas, ventanas, movimiento, humo, fugas de agua |
| Asistentes de voz y bocinas | responder preguntas, controlar aparatos, recordatorios |
| Aspiradoras robot | limpiar con mapa de la casa |
| Electrodomésticos | lavadoras que avisan al terminar, refrigeradores con cámara |

## Cómo funciona un asistente de voz
1. La bocina escucha **localmente** solo una **palabra de activación** («Oye…»). No envía audio mientras no la detecta.
2. Al oírla, graba tu petición y la **envía a la nube**.
3. En la nube, un sistema de **reconocimiento de voz** la convierte en texto y otro entiende la intención («apagar», «luces», «sala»).
4. La nube envía la orden al foco (o a la central de tu casa).
5. Te responde con voz sintética.
Todo en uno o dos segundos. Algunos asistentes nuevos procesan parte de las órdenes en el propio aparato.

**Privacidad:** a veces se activan por error con palabras parecidas. Puedes **revisar y borrar** las grabaciones en la app y usar el botón para **silenciar el micrófono**.

## Rutinas
Una **rutina** es una regla que combina disparadores y acciones:
- **Buenos días:** a las 6:30 entre semana, encender la luz de la cocina al 50 % y leer el clima.
- **Salí de casa:** al cerrar la puerta con llave, apagar todas las luces y el aire.
- **Vacaciones:** encender y apagar luces a horas variadas para simular presencia.
- **Ahorro:** si una ventana está abierta más de 5 minutos, apagar el aire.

## Local o en la nube
- Si todo pasa por la **nube**, cuando se cae internet o el servicio, la rutina puede fallar.
- Las centrales con control **local** (y Matter) siguen funcionando sin internet.
- Para lo crítico (cerraduras, alarmas), revisa qué pasa **sin internet** y **sin luz**, y ten siempre una alternativa (una llave física).

## Accesibilidad
La casa inteligente ayuda mucho a personas mayores o con discapacidad: controlar luces y puertas con la voz, recordatorios de medicinas, alertas de caídas.`,
      ej: { tit: "Diseñar una rutina con cuidado", txt: `**Rutina «Llegué a casa»:** cuando mi celular entra a la zona de la casa después de las 18:00 → encender la luz de la entrada y el foco de la sala al 70 %.
**Preguntas de seguridad:**
- ¿Abre la cerradura automáticamente? **Mejor no:** si alguien roba el celular, entraría.
- ¿Qué pasa si se cae internet? La luz se enciende con el interruptor normal.
- ¿Quién ve el historial de mi ubicación? Revisar la privacidad de la app.` },
      sim: "S28",
      vida: "Si en tu casa hay un asistente de voz, busca en su app el historial de grabaciones y revisa qué ha guardado. Puedes configurarlo para que se borre solo.",
      err: ["Abrir cerraduras automáticamente con la ubicación del celular.", "Depender de la nube para funciones críticas sin alternativa.", "No revisar las grabaciones guardadas por el asistente de voz."],
      ejer: [["¿Cuándo envía audio a la nube un asistente de voz?", "Después de detectar la palabra de activación (o por una activación por error)."], ["Escribe una rutina de ahorro de energía.", "Si una ventana queda abierta más de 5 minutos, apagar el aire acondicionado."], ["¿Por qué importa el control local?", "Porque permite que las rutinas sigan funcionando si se cae internet o el servicio."]],
      quiz: [
        { t: "om", p: "¿Qué detecta localmente un asistente de voz antes de enviar audio?", o: ["La palabra de activación", "Todas las conversaciones", "Tu contraseña", "Nada"], c: 0, e: "Luego envía la petición a la nube." },
        { t: "om", p: "¿Qué es una rutina en la casa inteligente?", o: ["Una regla con disparadores y acciones", "Un virus", "Una contraseña", "Un cable"], c: 0, e: "Si pasa esto, haz aquello." },
        { t: "vf", p: "Puedes revisar y borrar las grabaciones de muchos asistentes de voz.", c: true, e: "Desde su app." },
        { t: "om", p: "¿Qué conviene tener para una cerradura inteligente?", o: ["Una alternativa como una llave física", "Ninguna alternativa", "Abrirla siempre con la ubicación", "Compartir el código en redes"], c: 0, e: "Por si falla internet, la luz o la batería." },
        { t: "vf", p: "Si se cae internet, todas las casas inteligentes dejan de funcionar por completo.", c: false, e: "Las que tienen control local siguen funcionando." }
      ],
      res: ["Casa inteligente: focos, enchufes, termostatos, cámaras, cerraduras, sensores y asistentes.", "El asistente detecta la palabra localmente y envía la petición a la nube.", "Las rutinas combinan disparadores y acciones.", "El control local da rapidez, privacidad y funciona sin internet.", "Para lo crítico, ten siempre una alternativa."]
    },
    {
      id: "24-4", t: "Ciudades, industria y campo", d: "Semáforos, medidores, riego y logística.", min: 30,
      preg: "¿Cómo sabe una aplicación de transporte cuántos minutos faltan para que llegue el autobús?",
      obj: ["Describir usos del IoT en ciudades, industria, campo y logística.", "Explicar el mantenimiento predictivo.", "Analizar beneficios y riesgos a gran escala."],
      txt: `El IoT tiene su mayor impacto **fuera de casa**.

## Ciudades inteligentes
- **Transporte:** autobuses con GPS que envían su ubicación; las apps calculan la llegada. Semáforos que ajustan sus tiempos según el tráfico medido por sensores o cámaras.
- **Estacionamiento:** sensores en cada lugar indican cuáles están libres.
- **Alumbrado:** luminarias LED que se atenúan cuando no pasa nadie y avisan cuando fallan.
- **Agua:** sensores que detectan **fugas** en tuberías (en muchas ciudades se pierde una parte importante del agua por fugas) y medidores que se leen a distancia.
- **Basura:** contenedores que avisan cuando están llenos para optimizar las rutas.
- **Ambiente:** estaciones que miden la calidad del aire y el ruido; alertas de sismos e inundaciones.

## Industria (industria 4.0)
- **Mantenimiento predictivo:** sensores de vibración y temperatura en motores detectan anomalías **antes** de que se descompongan; se reparan en el momento adecuado, sin paros inesperados.
- **Gemelos digitales:** una copia virtual de una fábrica o máquina que se alimenta de datos reales para probar cambios sin riesgo.
- **Control de calidad** con cámaras e IA.
- **Energía:** medidores inteligentes y redes eléctricas que equilibran oferta y demanda.

## Campo (agricultura de precisión)
- Sensores de **humedad del suelo** y estaciones meteorológicas que deciden cuándo regar (ahorro de agua).
- **Drones** y satélites que detectan zonas con plagas o falta de nutrientes.
- Collares y etiquetas para **ganado**: ubicación, salud, celo.
- Tractores guiados por GPS con centímetros de precisión.
Muchas zonas rurales tienen poca cobertura; por eso se usan **LoRaWAN**, NB-IoT y satélites (lección 26.3).

## Logística
- Rastreadores en **contenedores, camiones y paquetes**: ubicación, temperatura (vacunas, alimentos), golpes.
- Almacenes con robots y estanterías conectadas.

## Riesgos a gran escala
- **Seguridad:** un ataque a sistemas de agua, electricidad o semáforos afecta a millones (infraestructura crítica).
- **Privacidad y vigilancia:** cámaras y sensores en espacios públicos plantean debates sobre quién ve los datos y para qué.
- **Brecha digital:** las mejoras pueden llegar solo a algunas zonas.
- **Dependencia** de proveedores y de la conectividad.`,
      ej: { tit: "Mantenimiento predictivo en números", txt: `Una planta embotelladora tiene 40 motores. Antes, se reparaban cuando fallaban: cada falla paraba la línea 6 horas.
Con sensores de vibración:
- El sistema detecta que el motor 17 vibra un 30 % más de lo normal.
- Se programa el cambio de un rodamiento el domingo, sin parar la producción.
- Las paradas inesperadas bajan, por ejemplo, de 12 a 2 al año.
(Ejemplo ilustrativo.)` },
      sim: "S28",
      vida: "Busca si tu ciudad tiene una app de transporte con llegada en tiempo real o un mapa de calidad del aire: son servicios IoT.",
      err: ["Pensar que el IoT solo sirve para la casa.", "Ignorar los riesgos de seguridad en infraestructura crítica.", "Olvidar el debate sobre la vigilancia en espacios públicos."],
      ejer: [["¿Qué es el mantenimiento predictivo?", "Usar sensores para detectar señales de falla y reparar antes de que la máquina se descomponga."], ["Menciona dos usos del IoT en una ciudad.", "Transporte en tiempo real, semáforos adaptativos, estacionamiento, alumbrado, fugas de agua, contenedores, calidad del aire."], ["¿Por qué en el campo se usa LoRaWAN o satélite?", "Porque hay poca cobertura y los sensores están lejos y necesitan bajo consumo."]],
      quiz: [
        { t: "om", p: "¿Qué permite saber cuándo llega el autobús?", o: ["GPS en el autobús que envía su ubicación", "Adivinación", "El horario impreso únicamente", "El DNS"], c: 0, e: "IoT en transporte." },
        { t: "om", p: "¿Qué es un gemelo digital?", o: ["Una copia virtual alimentada con datos reales", "Un hermano gemelo", "Un respaldo de fotos", "Un virus"], c: 0, e: "Para probar cambios sin riesgo." },
        { t: "vf", p: "Los sensores de humedad del suelo ayudan a ahorrar agua en el riego.", c: true, e: "Agricultura de precisión." },
        { t: "om", p: "¿Por qué la seguridad del IoT en infraestructura es crítica?", o: ["Un ataque puede afectar a millones de personas", "No es crítica", "Solo afecta a una persona", "Porque es caro"], c: 0, e: "Agua, energía, transporte." },
        { t: "vf", p: "Las cámaras en espacios públicos no generan debates sobre privacidad.", c: false, e: "Sí: quién ve los datos y para qué." }
      ],
      res: ["Ciudades: transporte, semáforos, alumbrado, agua, basura y ambiente.", "Industria: mantenimiento predictivo, gemelos digitales, calidad.", "Campo: riego, drones, ganado, tractores con GPS.", "Logística: rastreo y temperatura de envíos.", "Riesgos: infraestructura crítica, vigilancia, brecha y dependencia."]
    },
    {
      id: "24-5", t: "Relojes y salud", d: "Wearables, datos de salud y privacidad.", min: 30,
      preg: "Tu reloj cuenta tus pasos, mide tu pulso y sabe cuánto dormiste. ¿Quién más puede ver esos datos?",
      obj: ["Describir qué miden los dispositivos portátiles.", "Valorar sus beneficios y límites para la salud.", "Proteger la privacidad de los datos de salud."],
      txt: `Los **dispositivos portátiles** (*wearables*) son aparatos que llevas puestos: relojes y pulseras inteligentes, anillos, audífonos, lentes. Se conectan al celular por **Bluetooth** y este a la nube.

## Qué miden
| Sensor | Qué estima |
|---|---|
| Acelerómetro y giroscopio | pasos, movimiento, caídas, calidad del sueño |
| Sensor óptico (luz verde) | ritmo cardiaco, a veces oxígeno en sangre |
| Electrodos | electrocardiograma de una derivación (algunos modelos) |
| GPS | rutas al correr o en bicicleta |
| Temperatura | variaciones de temperatura de la piel |

## Beneficios
- Motivación para moverte y dormir mejor.
- **Detección de caídas** con llamada automática a emergencias (útil para adultos mayores).
- Algunos modelos alertan de **ritmos cardiacos irregulares** que conviene revisar con un médico.
- Seguimiento de enfermedades crónicas con aparatos médicos conectados (por ejemplo, medidores continuos de glucosa).
- Investigación médica con datos de muchas personas (con consentimiento).

## Límites
- Son **estimaciones**: pueden equivocarse (el sueño y las calorías son especialmente imprecisos).
- La mayoría **no son aparatos médicos**; una alerta es una invitación a consultar, no un diagnóstico. Y la ausencia de alerta no garantiza que todo esté bien.
- Pueden generar **ansiedad** o una relación obsesiva con los números.

## Privacidad de los datos de salud
Los datos de salud son de los **más sensibles**: revelan hábitos, enfermedades, embarazo, dónde estuviste.
- Revisa con quién comparte la app: algunas apps de ejercicio publicaban rutas que revelaron la ubicación de casas y hasta de bases militares (un caso conocido de 2018).
- Haz **privadas** tus actividades y oculta el inicio y fin de tus rutas (zona de privacidad alrededor de tu casa).
- Lee qué hace la empresa con tus datos: ¿los vende?, ¿los comparte con aseguradoras o anunciantes?
- Protege la cuenta con **2FA**.
- Al vender el aparato, desvincúlalo y borra los datos.
- En muchos países los datos de salud tienen **protección legal especial**, pero no siempre cubren a las apps de bienestar.`,
      ej: { tit: "Configurar la privacidad de una app de ejercicio", txt: `1. Perfil → **Privado** (solo seguidores aprobados).
2. Actividades → visibles **solo para mí** por defecto.
3. **Zona de privacidad**: ocultar 500 m alrededor de casa y escuela.
4. Desactivar la aparición en tablas de clasificación públicas.
5. Revisar apps conectadas y quitar las que no uses.` },
      sim: "S28",
      vida: "Si usas una app de ejercicio, revisa si tus rutas son públicas y activa una zona de privacidad alrededor de tu casa.",
      err: ["Tomar la alerta del reloj como un diagnóstico médico.", "Publicar rutas de ejercicio que empiezan en tu casa.", "No revisar con quién comparte datos la app."],
      ejer: [["¿Qué mide el acelerómetro de un reloj?", "Movimiento: pasos, caídas y estimación del sueño."], ["¿Por qué una alerta del reloj no es un diagnóstico?", "Porque la mayoría no son aparatos médicos y sus mediciones son estimaciones; hay que consultar a un médico."], ["¿Qué es una zona de privacidad en una app de ejercicio?", "Un área alrededor de tu casa u otros lugares donde no se muestra el inicio ni el fin de tus rutas."]],
      quiz: [
        { t: "om", p: "¿Cómo se conecta normalmente un reloj inteligente al celular?", o: ["Bluetooth", "Fibra óptica", "Cable coaxial", "LoRaWAN"], c: 0, e: "Bajo consumo y corto alcance." },
        { t: "vf", p: "La estimación del sueño de una pulsera es exacta como un estudio médico.", c: false, e: "Es una estimación." },
        { t: "om", p: "¿Qué riesgo tiene publicar tus rutas de ejercicio?", o: ["Revelar dónde vives o tus horarios", "Ninguno", "Gastar batería", "Que corras más lento"], c: 0, e: "Usa zonas de privacidad." },
        { t: "vf", p: "Los datos de salud están entre los más sensibles.", c: true, e: "Revelan hábitos y enfermedades." },
        { t: "om", p: "Tu reloj marca un ritmo cardiaco irregular. ¿Qué haces?", o: ["Consulto a un médico", "Lo ignoro siempre", "Me autodiagnostico en redes", "Tiro el reloj"], c: 0, e: "Es una invitación a revisar." }
      ],
      res: ["Los wearables miden movimiento, ritmo cardiaco, sueño y rutas.", "Ayudan con motivación, caídas y alertas cardiacas.", "Son estimaciones, no diagnósticos.", "Los datos de salud son muy sensibles: configura la privacidad.", "Oculta tus rutas cerca de casa y protege la cuenta con 2FA."]
    },
    {
      id: "24-6", e: true, t: "Riesgos del IoT", d: "Contraseñas de fábrica, botnets (Mirai) y cámaras expuestas.", min: 35,
      preg: "En 2016, grandes sitios de internet se cayeron por un ataque lanzado desde… cámaras de vigilancia y routers caseros. ¿Cómo es posible?",
      obj: ["Explicar por qué muchos aparatos IoT son inseguros.", "Describir el caso Mirai.", "Reconocer los riesgos de cámaras y aparatos expuestos."],
      txt: `## Por qué el IoT suele ser inseguro
- **Contraseñas de fábrica** iguales para miles de aparatos (\`admin/admin\`), publicadas en manuales en internet.
- **Sin actualizaciones:** muchos fabricantes baratos nunca publican parches, o el aparato no se actualiza solo.
- **Servicios expuestos** a internet sin necesidad (paneles de administración, acceso remoto).
- **Vida larga:** un foco o una cámara se usan 10 años, más que el soporte del fabricante.
- **Nadie los vigila:** no tienen pantalla ni antivirus; si se infectan, nadie lo nota.
- **Datos sensibles:** cámaras, micrófonos y cerraduras.

## El caso Mirai (2016)
**Mirai** era un programa que recorría internet buscando cámaras, grabadoras de video y routers, y probaba una lista de **unas 60 contraseñas de fábrica**. Infectó **cientos de miles** de aparatos y los convirtió en una **botnet**.
- En octubre de 2016 lanzó un enorme ataque **DDoS** (lección 20.6) contra un proveedor de DNS (lección 6.2); durante horas, muchos sitios y servicios populares fueron inaccesibles para millones de personas en Estados Unidos y Europa.
- Sus autores, jóvenes estudiantes, publicaron el código y aparecieron muchas variantes que siguen activas.
- **Lección:** un aparato barato con contraseña de fábrica no solo te pone en riesgo a ti: puede usarse para atacar a todo internet.

## Cámaras expuestas
Existen buscadores que indexan aparatos conectados a internet, y en el pasado se encontraron miles de cámaras de casas, negocios y hasta de bebés **sin contraseña** o con la de fábrica, visibles para cualquiera. Además del robo de imágenes, ha habido casos de desconocidos que **hablaban** a través de monitores de bebé.

## Otros riesgos
- **Puerta de entrada:** un aparato vulnerable puede ser el primer paso para atacar el resto de la red de la casa o la empresa (en un caso conocido, unos atacantes entraron a un casino por un termómetro conectado del acuario).
- **Privacidad:** datos de uso (cuándo estás en casa) que pueden venderse o filtrarse.
- **Fin del servicio:** cuando una empresa cierra su nube, aparatos que dependían de ella dejan de funcionar.
- **Seguridad física:** cerraduras, alarmas y autos conectados.

## Leyes y etiquetas
Algunos países ya **prohíben las contraseñas de fábrica iguales** y exigen informar cuántos años de actualizaciones tendrá un aparato (por ejemplo, Reino Unido desde 2024), y hay programas de **etiquetas de ciberseguridad** para aparatos conectados {dato}.`,
      ej: { tit: "La cámara de la tienda", txt: `Un negocio instala una cámara barata y abre un puerto del router para verla desde el celular. Nunca cambia la contraseña \`admin\`.
- Un escáner automático la encuentra en horas.
- Entra con \`admin/admin\`, la agrega a una botnet y además transmite las imágenes de la caja registradora.
**Lo correcto:** contraseña única, actualizar el firmware, no abrir puertos (usar la app oficial del fabricante con 2FA) y colocar la cámara en una red separada.` },
      sim: "S28",
      vida: "Pregunta en tu casa: ¿alguien cambió la contraseña de la cámara, el router o la impresora conectada? Si nadie sabe, es momento de revisarlo (con permiso del responsable).",
      err: ["Dejar la contraseña de fábrica en cámaras y routers.", "Abrir puertos del router para ver una cámara desde fuera.", "Comprar aparatos de marcas que no publican actualizaciones."],
      ejer: [["¿Cómo infectaba Mirai a los aparatos?", "Probando una lista de contraseñas de fábrica en aparatos expuestos a internet."], ["¿Por qué un aparato tuyo inseguro afecta a otros?", "Porque puede formar parte de una botnet que ataca a sitios y servicios de todo internet."], ["Menciona tres razones por las que el IoT suele ser inseguro.", "Contraseñas de fábrica, falta de actualizaciones, servicios expuestos, vida larga, nadie los vigila."]],
      quiz: [
        { t: "om", p: "¿Qué aprovechaba la botnet Mirai?", o: ["Contraseñas de fábrica de aparatos IoT", "Fallas de los cables submarinos", "El cifrado de HTTPS", "Contraseñas largas"], c: 0, e: "Unas 60 combinaciones comunes." },
        { t: "om", p: "¿Contra qué atacó Mirai en octubre de 2016?", o: ["Un proveedor de DNS, tumbando muchos sitios", "Un satélite", "Una red eléctrica", "Un cable submarino"], c: 0, e: "Un gran DDoS." },
        { t: "vf", p: "Un aparato IoT vulnerable puede ser la puerta de entrada al resto de la red.", c: true, e: "Por eso conviene separarlo." },
        { t: "om", crit: true, p: "Instalas una cámara nueva en casa. ¿Qué haces primero?", o: ["Cambio la contraseña de fábrica y la actualizo", "La dejo como viene", "Abro un puerto del router para verla", "Comparto su acceso en redes"], c: 0, e: "La contraseña de fábrica es pública." },
        { t: "vf", p: "Los aparatos IoT siempre reciben actualizaciones durante toda su vida útil.", c: false, e: "Muchos nunca se actualizan." }
      ],
      res: ["El IoT es inseguro por contraseñas de fábrica, falta de parches y exposición.", "Mirai (2016) formó una botnet con aparatos IoT y tumbó grandes sitios.", "Cámaras expuestas han filtrado imágenes de casas y negocios.", "Un aparato vulnerable puede ser la puerta a toda la red.", "Algunas leyes ya prohíben contraseñas de fábrica iguales."]
    },
    {
      id: "24-7", t: "Asegura tus aparatos", d: "Red separada, actualizaciones y qué comprar.", min: 30,
      preg: "Quieres una casa inteligente, pero sin convertirla en una puerta abierta. ¿Qué haces antes, durante y después de comprar?",
      obj: ["Aplicar una lista de seguridad para aparatos IoT.", "Separar los aparatos en una red de invitados o IoT.", "Elegir aparatos con buen soporte."],
      txt: `## Antes de comprar
- **¿Lo necesito conectado?** Si no aporta mucho, un aparato «tonto» no tiene riesgos digitales.
- **Marca con historial de actualizaciones:** ¿cuántos años de soporte promete? ¿publica parches?
- **Compatible con estándares** (Matter) y con **control local**, para no depender de una sola nube.
- **Política de privacidad:** ¿qué datos recoge y con quién los comparte?
- Desconfía de aparatos de marcas desconocidas extremadamente baratos.

## Al instalar
1. **Cambia la contraseña de fábrica** por una única y larga (guárdala en tu gestor).
2. **Actualiza** el firmware y activa las actualizaciones automáticas.
3. Activa la **verificación en dos pasos** en la cuenta de la app del fabricante.
4. **Desactiva** lo que no uses: acceso remoto, micrófono, UPnP, compartir datos de uso.
5. **No abras puertos** del router para verlo desde fuera: usa la app oficial.
6. Revisa los **permisos** de la app en tu celular.

## Separa la red
Muchos routers permiten una **red de invitados** o una red **IoT** aparte (lección 8.9). Conecta ahí los aparatos inteligentes:
- Si uno se infecta, **no ve** tus computadoras ni tus archivos.
- Tus visitas tampoco ven tus aparatos.
\`\`\`
Router ─┬─ Red principal: celulares, computadoras
        ├─ Red IoT: focos, cámaras, bocinas, tele
        └─ Red de invitados: visitas
\`\`\`

## Mantenimiento
- Revisa cada pocos meses si hay actualizaciones y si sigue funcionando bien.
- Si el fabricante **deja de dar soporte**, considera reemplazar el aparato (sobre todo cámaras y cerraduras).
- Revisa quién tiene acceso compartido (familiares, exparejas, antiguos inquilinos) y quítalo si ya no corresponde.

## Al deshacerte de un aparato
- **Restablece de fábrica** y desvincúlalo de tu cuenta.
- Si es una cámara, asegúrate de borrar las grabaciones de la nube.
- Recíclalo en un punto de residuos electrónicos (lección 26.8).

## Cámaras: cuidado extra
- Ubícalas donde sea **necesario**, no en baños ni recámaras ajenas.
- Respeta la **privacidad de otros**: vecinos, trabajadoras del hogar, visitas; en muchos lugares hay reglas sobre grabar en espacios públicos o a empleados.
- Usa la **tapa** o el modo privacidad cuando estás en casa.`,
      ej: { tit: "Inventario con nivel de riesgo", txt: `| Aparato | Conexión | ¿Contraseña cambiada? | ¿Se actualiza? | Riesgo |
|---|---|---|---|---|
| Router | cable | ✓ | ✓ | bajo |
| Cámara de la entrada | wifi | ✗ | no sé | **alto** → cambiar contraseña, actualizar, red IoT |
| Bocina con asistente | wifi | cuenta con 2FA | ✓ | medio (micrófono) |
| Focos | Zigbee con central | — | ✓ (central) | bajo |
| Impresora | wifi | ✗ | ✗ | medio → contraseña y red IoT |` },
      sim: "S28",
      vida: "Haz el inventario de aparatos conectados de tu casa con la tabla del ejemplo y elige el de mayor riesgo para arreglarlo esta semana (con permiso del responsable).",
      err: ["Conectar todo a la misma red que las computadoras.", "No revisar quién tiene acceso compartido a cámaras y cerraduras.", "Tirar un aparato sin restablecerlo de fábrica."],
      ejer: [["¿Por qué conectar los aparatos IoT a una red separada?", "Para que, si uno se infecta, no pueda ver ni atacar las computadoras y archivos de la red principal."], ["Menciona tres pasos al instalar un aparato nuevo.", "Cambiar la contraseña de fábrica, actualizar, activar 2FA, desactivar lo que no se usa, no abrir puertos."], ["¿Qué haces antes de regalar una cámara inteligente?", "Restablecerla de fábrica, desvincularla de tu cuenta y borrar grabaciones de la nube."]],
      quiz: [
        { t: "om", p: "¿Para qué sirve una red de invitados o IoT?", o: ["Separar los aparatos de tus computadoras", "Acelerar el internet", "Cifrar contraseñas", "Nada"], c: 0, e: "Contiene los daños." },
        { t: "om", p: "¿Qué conviene revisar antes de comprar un aparato inteligente?", o: ["Cuántos años de actualizaciones promete", "Solo el color", "Que sea el más barato", "Nada"], c: 0, e: "El soporte importa." },
        { t: "vf", p: "Abrir un puerto del router para ver la cámara desde fuera es la opción más segura.", c: false, e: "Mejor la app oficial con 2FA." },
        { t: "om", p: "¿Qué haces si el fabricante deja de dar soporte a tu cámara?", o: ["Considero reemplazarla", "Nada, es para siempre", "Abro más puertos", "La comparto"], c: 0, e: "Sin parches, las fallas quedan abiertas." },
        { t: "vf", p: "Conviene revisar y quitar accesos compartidos que ya no correspondan.", c: true, e: "Exparejas, antiguos inquilinos…" }
      ],
      res: ["Antes: ¿lo necesito conectado? ¿tiene soporte y control local?", "Al instalar: contraseña única, actualizar, 2FA, desactivar lo que sobra.", "Separa los aparatos en una red IoT o de invitados.", "Mantén, revisa accesos y reemplaza lo que no tiene soporte.", "Restablece antes de deshacerte de un aparato."]
    }
  ]
});
