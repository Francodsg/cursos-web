// Páginas de consulta: «El viaje de un clic» y «Qué hacer si te estafaron o te hackearon».
window.VIAJE = {
  intro: "Todo lo que aprenderás en el curso cabe en un solo segundo: el que pasa entre que tocas «reproducir» y el video empieza. Aquí está ese segundo, paso a paso, con enlaces a las lecciones donde se explica cada pieza. Los tiempos son aproximados para una conexión típica.",
  pasos: [
    { t: "Tu dedo toca la pantalla", tiempo: "0 ms", d: "La app de video sabe qué quieres ver y prepara una **petición**: un mensaje que dice «dame este video». Tu celular ya tiene una **dirección IP privada** que le dio el router.", lec: ["1-5", "4-6"] },
    { t: "¿Dónde está el servidor? Pregunta al DNS", tiempo: "≈ 1–50 ms", d: "La app conoce un nombre (por ejemplo `video.ejemplo.com`), pero la red necesita una **dirección IP**. Pregunta al **DNS**; casi siempre la respuesta ya está en una **caché** cercana y llega en milisegundos.", lec: ["6-2", "6-3", "6-6"] },
    { t: "Por el aire hasta el router", tiempo: "≈ 2–5 ms", d: "La petición se parte en **paquetes** y viaja por **ondas de radio** (wifi en 2,4 o 5 GHz) hasta el **router** de tu casa. Si usas datos móviles, va a la **antena 4G o 5G** más cercana.", lec: ["4-1", "8-2", "9-1"] },
    { t: "El router traduce y envía", tiempo: "< 1 ms", d: "El router cambia tu IP privada por la **IP pública** de tu casa (**NAT**) y entrega los paquetes al **módem** u **ONT**, que los convierte en luz por la **fibra óptica** de tu proveedor.", lec: ["4-6", "8-1", "7-7"] },
    { t: "La red del proveedor y los routers del camino", tiempo: "≈ 5–30 ms", d: "Tu **proveedor de internet (ISP)** lleva los paquetes de **router en router**. Cada router mira la dirección de destino y elige el siguiente salto. Si el contenido está en otra red, los paquetes cruzan un **punto de intercambio (IXP)**.", lec: ["4-7", "7-5", "7-6", "5-8"] },
    { t: "La copia más cercana: una CDN", tiempo: "≈ 5–40 ms", d: "Los servicios grandes guardan copias de sus videos en servidores repartidos por el mundo (**CDN**), a menudo dentro de la red de tu propio proveedor. Si el video no está cerca, la petición viaja más lejos, a veces por un **cable submarino**.", lec: ["7-8", "16-4", "7-3"] },
    { t: "Un servidor en un centro de datos responde", tiempo: "≈ 1–20 ms", d: "Un **servidor** dentro de un **centro de datos** recibe la petición, revisa tu cuenta en una **base de datos** y empieza a enviar el video en pedacitos. Un **balanceador de carga** reparte a los millones de usuarios entre miles de servidores.", lec: ["10-1", "10-7", "11-2"] },
    { t: "Conexión cifrada y protocolos", tiempo: "incluido arriba", d: "Antes de pedir el video, tu app y el servidor se pusieron de acuerdo con **TCP** (o **QUIC**) y cifraron la conexión con **TLS** (el candado de **HTTPS**). Así nadie en el camino puede leer ni cambiar lo que viaja.", lec: ["5-3", "5-6", "5-7"] },
    { t: "El video regresa en pedacitos", tiempo: "continuo", d: "El video llega comprimido con un **códec**, en fragmentos de unos segundos. El reproductor llena un **búfer** y elige la **calidad** según tu **ancho de banda**: si la red baja, baja la calidad para no detenerse.", lec: ["16-2", "16-3", "3-5"] },
    { t: "Tu pantalla lo muestra", tiempo: "≈ 200–800 ms desde el toque", d: "El celular descomprime los cuadros y los dibuja. Mientras ves el video, el ciclo sigue: más paquetes, más fragmentos, más decisiones de calidad, miles de veces por minuto.", lec: ["16-1", "3-6"] }
  ]
};

window.AYUDA = `Si te robaron dinero, una cuenta o datos, **actúa rápido y sin vergüenza**: les pasa a millones de personas cada año, incluso a expertos. Estos pasos son generales; los teléfonos y sitios oficiales dependen de tu país.

## Si diste datos bancarios o te cobraron algo que no hiciste
1. **Llama de inmediato a tu banco** al número que aparece **en tu tarjeta** o en su app oficial (no al número que te dieron en el mensaje). Pide bloquear la tarjeta o la cuenta.
2. Revisa los movimientos recientes y **reporta cada cargo** que no reconozcas.
3. Cambia la contraseña de la banca en línea y activa la **verificación en dos pasos**.
4. Guarda pruebas: capturas de pantalla de mensajes, correos, números y comprobantes.

## Si te robaron una cuenta (correo, red social, mensajería)
1. Usa la opción **«¿Olvidaste tu contraseña?»** o **«Mi cuenta fue hackeada»** del servicio oficial.
2. Si recuperas el acceso: cambia la contraseña por una **nueva y única**, activa la **verificación en dos pasos**, cierra las sesiones abiertas en otros aparatos y revisa los datos de recuperación (correo y teléfono).
3. **Avisa a tus contactos** que no respondan mensajes que pidan dinero o códigos en tu nombre.
4. Si usabas esa contraseña en otros sitios, **cámbiala en todos**. Empieza por tu correo principal: quien controla tu correo puede recuperar casi todas tus cuentas.

## Si alguien te pide un código que te llegó por SMS
!> **Nunca compartas un código de verificación**, aunque te digan que es «del banco», «de soporte» o «para darte un premio». Ninguna empresa seria te lo pide. Si ya lo diste, cambia tu contraseña ahora y avisa al servicio.

## Si crees que tu computadora o celular tiene malware
1. Desconéctalo de internet (apaga el wifi y los datos).
2. Desde **otro aparato limpio**, cambia las contraseñas importantes.
3. Actualiza el sistema, desinstala apps que no reconozcas y pasa el antivirus del sistema.
4. Si aparece un mensaje de rescate (ransomware), **no pagues**: no garantiza que recuperes tus archivos. Restaura desde tu respaldo y busca ayuda profesional.

## Denuncia
Denunciar ayuda a que la policía detecte patrones y a veces a recuperar dinero. Busca la autoridad de tu país; algunos ejemplos:
- **México:** Policía Cibernética de tu estado o de la SSPC, y la CONDUSEF para problemas con bancos.
- **España:** INCIBE, línea de ayuda en ciberseguridad **017**, y denuncia en la Policía Nacional o la Guardia Civil.
- **Argentina, Colombia, Chile, Perú y otros países:** las unidades de delitos informáticos de la policía o la fiscalía.
- Las redes sociales y tiendas en línea tienen opciones para **reportar perfiles y anuncios falsos**.

?> Los nombres y teléfonos de las instituciones pueden cambiar: búscalos en el sitio oficial de tu gobierno escribiendo tú la dirección, no desde un enlace recibido.

## Para que no vuelva a pasar
Repasa el [Nivel 7](#/curso#nivel-7) y completa [tu plan de seguridad](#/plan-seguridad). Las tres medidas que más protegen son: **verificación en dos pasos**, **contraseñas únicas** (con un gestor) y **no abrir enlaces de mensajes inesperados**.`;
