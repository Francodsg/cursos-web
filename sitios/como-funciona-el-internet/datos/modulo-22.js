// M22. Contraseñas, verificación en dos pasos y cifrado
registrarModulo({
  id: "m22", n: 22, nivel: 7, titulo: "Contraseñas, verificación en dos pasos y cifrado", quizMin: 25, quizN: 15,
  objetivo: "Crear y gestionar contraseñas seguras, activar la verificación en dos pasos y entender la idea del cifrado.",
  clave: "contrasena clave password fuerza bruta diccionario reutilizar frase de contrasena gestor de contrasenas verificacion en dos pasos 2fa autenticador llave fisica codigos de respaldo passkey llave de acceso cifrado cesar simetrico clave publica clave privada firma digital hash sal",
  actividades: ["**Activa la verificación en dos pasos** en tu correo principal (con una app autenticadora si puedes) y guarda los códigos de respaldo en papel.", "Haz un **inventario de tus cuentas importantes** (correo, banco, redes, nube, tiendas): cuáles repiten contraseña y cuáles tienen 2FA.", "Genera una frase de contraseña con [H11](#/herramienta/H11) y compárala con tu contraseña actual en S26 (escribe una **parecida**, nunca la real)."],
  sims: ["S26", "S27"], herr: ["H11"], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué contraseña es más difícil de adivinar?", o: ["tortuga-volcan-mango-faro-lluvia", "P@ssw0rd!", "Ana2009", "qwerty123"], c: 0, e: "La longitud y el azar ganan a los símbolos predecibles.", lec: "22-2" },
    { t: "om", p: "Pierdes tu celular con la app autenticadora. ¿Qué te permite entrar a tus cuentas?", o: ["Los códigos de respaldo que guardaste", "Adivinar los códigos", "Llamar al atacante", "Nada, se pierden para siempre"], c: 0, e: "Por eso se guardan en un lugar seguro al activar 2FA.", lec: "22-4" },
    { t: "rel", p: "Relaciona cada concepto con su analogía.", pares: [["Clave pública", "Un candado abierto que repartes"], ["Clave privada", "La única llave que abre tu candado"], ["Hash", "Una huella digital de los datos"], ["Sal", "Un ingrediente distinto para cada contraseña"]], e: "Lecciones 22.7 y 22.8.", lec: "22-7" },
    { t: "vf", p: "Un sitio bien hecho guarda tu contraseña tal cual, para poder enviártela si la olvidas.", c: false, e: "Guarda solo un hash; por eso te pide crear una nueva.", lec: "22-8" },
    { t: "num", p: "Con un alfabeto de 26 letras, ¿cuántas claves distintas tiene el cifrado César (sin contar el desplazamiento 0)?", r: 25, tol: 0, e: "Solo 25: se prueban todas en segundos.", lec: "22-6" }
  ],
  lecciones: [
    {
      id: "22-1", e: true, t: "Cómo se roban contraseñas", d: "Fuerza bruta, diccionario, reutilización, phishing y fugas.", min: 35,
      preg: "Si tu contraseña es «Lupita2010», ¿cuánto crees que tardaría una computadora en adivinarla? ¿Y cómo la conseguiría sin adivinar?",
      obj: ["Describir las principales formas de robar contraseñas.", "Explicar por qué la reutilización es el riesgo más grande.", "Relacionar cada ataque con su defensa."],
      txt: `Las contraseñas siguen siendo la puerta de casi todas las cuentas. Los atacantes tienen varias formas de conseguirlas, y **adivinar** es solo una.

## 1. Pedírtela: phishing
La forma más barata: una página o mensaje falso que te la pide (módulo 21). No importa lo larga que sea tu contraseña si tú la escribes en el sitio equivocado. **Defensa:** gestor de contraseñas (no rellena en dominios falsos) y verificación en dos pasos.

## 2. Comprarla: fugas de datos
Millones de correos y contraseñas filtradas (lección 20.7) circulan en listas. **Defensa:** contraseña **única** por sitio.

## 3. Probarla en otros sitios: relleno de credenciales
Con la lista de una fuga, programas automáticos prueban cada par correo-contraseña en bancos, correos, redes y tiendas. Si la **repetiste**, entran. Es la causa número uno de cuentas robadas. **Defensa:** nunca repetir contraseñas.

## 4. Adivinarla
- **Fuerza bruta:** probar **todas** las combinaciones posibles: a, b, c… aa, ab… Una computadora con tarjetas gráficas puede probar **miles de millones** de combinaciones por segundo contra contraseñas robadas mal protegidas.
- **Diccionario:** probar primero palabras, nombres, contraseñas comunes («123456», «contraseña», «teamo») y sus variantes («Contraseña1!», «c0ntr4s3ña»). Cambiar letras por números **no engaña** a estos programas: ya conocen esos trucos.
- **Datos personales:** nombres de mascotas, fechas de nacimiento, equipos de futbol, que se encuentran en tus redes sociales.

## 5. Espiarla
- **Keyloggers** (lección 20.3) que registran lo que tecleas.
- Mirar por encima del hombro, notas pegadas en el monitor.
- Wifi falso sin HTTPS (lección 20.6).

## Cuánto cuesta adivinar
| Contraseña | Tipo | Tiempo aproximado (ataque fuera de línea rápido) |
|---|---|---|
| \`lupita\` | palabra común | instantáneo |
| \`Lupita2010\` | nombre + año | segundos o minutos (está en los diccionarios) |
| \`xK9#mQ2\` | 7 caracteres al azar | horas |
| \`tortuga-volcan-mango-faro\` | 4 palabras al azar | siglos |
| \`tortuga-volcan-mango-faro-lluvia\` | 5 palabras al azar | millones de años |
(Valores orientativos; dependen del atacante y de cómo guarda el sitio las contraseñas.)

## La lección
Una contraseña **larga, al azar y única**, guardada en un **gestor**, más la **verificación en dos pasos**, detiene casi todos estos ataques.`,
      ej: { tit: "Un solo descuido, muchas cuentas", txt: `Andrés usa \`Pumas2008!\` en un foro de juegos, en su correo y en su banco.
1. El foro sufre una fuga en 2024.
2. Un programa prueba \`andres@…\` + \`Pumas2008!\` en 300 sitios.
3. Entra a su correo y desde ahí pide «olvidé mi contraseña» de sus otras cuentas.
**Con contraseñas únicas**, la fuga del foro solo afectaba al foro.` },
      sim: "S26", herr: "H11",
      vida: "Piensa: ¿cuántas cuentas tienes con la misma contraseña o una casi igual? Esas son tu primer pendiente.",
      err: ["Cambiar letras por números y creer que eso hace segura una palabra común.", "Usar datos personales (nombres, fechas, equipos).", "Repetir la misma contraseña «buena» en todas partes."],
      ejer: [["¿Qué es el relleno de credenciales?", "Probar automáticamente en muchos sitios los pares correo-contraseña de una fuga."], ["¿Por qué «C0ntr4s3ña» no es segura?", "Porque los programas de diccionario ya prueban esas sustituciones de letras por números."], ["¿Qué defensa sirve aunque tu contraseña sea robada?", "La verificación en dos pasos."]],
      quiz: [
        { t: "om", p: "¿Cuál es la causa más común de cuentas robadas?", o: ["Reutilizar contraseñas que aparecen en fugas", "Contraseñas muy largas", "Usar un gestor de contraseñas", "Actualizar el celular"], c: 0, e: "Relleno de credenciales." },
        { t: "om", p: "¿Qué es un ataque de fuerza bruta?", o: ["Probar todas las combinaciones posibles", "Golpear la computadora", "Pedir la contraseña por teléfono", "Apagar el servidor"], c: 0, e: "Por eso importa la longitud." },
        { t: "vf", p: "Cambiar la «a» por «@» convierte una palabra común en una contraseña segura.", c: false, e: "Los diccionarios ya incluyen esas variantes." },
        { t: "om", p: "¿Qué ataque no depende de lo fuerte que sea tu contraseña?", o: ["Phishing", "Fuerza bruta", "Diccionario", "Ninguno"], c: 0, e: "Si la escribes en un sitio falso, la entregas completa." },
        { t: "vf", p: "Una contraseña larga, al azar y única detiene la mayoría de los intentos de adivinar.", c: true, e: "Y con 2FA, aún más." }
      ],
      res: ["Roban contraseñas con phishing, fugas, relleno de credenciales, adivinanza y espionaje.", "Reutilizar contraseñas es el riesgo número uno.", "Fuerza bruta prueba todo; diccionario prueba lo común y sus variantes.", "Cambiar letras por números no engaña a nadie.", "Larga + al azar + única + 2FA = protección real."]
    },
    {
      id: "22-2", e: true, t: "Una contraseña fuerte", d: "Longitud antes que símbolos; frases de contraseña.", min: 35,
      preg: "¿Qué es más difícil de adivinar: «Tr0ub4dor&3» o «caballo-correcto-pila-grapa»? La respuesta sorprende a mucha gente.",
      obj: ["Explicar por qué la longitud pesa más que la complejidad.", "Crear frases de contraseña al azar.", "Aplicar las recomendaciones actuales sobre contraseñas."],
      txt: `## La matemática de la fuerza
El número de combinaciones posibles es **(tamaño del alfabeto) ^ (longitud)**. Agregar **longitud** multiplica mucho más que agregar tipos de caracteres:
| Contraseña | Alfabeto | Longitud | Combinaciones (aprox.) |
|---|---|---|---|
| 8 caracteres con mayúsculas, minúsculas, números y símbolos | 94 | 8 | 6 × 10¹⁵ |
| 12 letras minúsculas al azar | 26 | 12 | 9 × 10¹⁶ |
| 16 letras minúsculas al azar | 26 | 16 | 4 × 10²² |
| 5 palabras al azar de una lista de 7 776 | 7 776 | 5 | 3 × 10¹⁹ |
| 6 palabras al azar | 7 776 | 6 | 2 × 10²³ |

Cada **bit** de seguridad duplica el trabajo del atacante. Cinco palabras al azar dan unos 64 bits; seis, unos 77.

## Frases de contraseña
Una **frase de contraseña** son 4–6 **palabras elegidas al azar**, separadas por guiones o espacios: \`tortuga-volcan-mango-faro-lluvia\`.
- **Fácil de recordar:** puedes imaginar una escena (una tortuga en un volcán comiendo un mango junto a un faro bajo la lluvia).
- **Difícil de adivinar,** si las palabras son **realmente al azar** (con dados o un generador como [H11](#/herramienta/H11)), no una frase conocida («en-un-lugar-de-la-mancha») ni palabras relacionadas contigo.
- Ideal para las pocas contraseñas que debes **memorizar**: la del gestor de contraseñas, la del correo principal y la de la computadora.

## Recomendaciones actuales
Las guías de organismos como el NIST de Estados Unidos {dato} (NIST SP 800-63B) recomiendan:
- **Longitud** antes que reglas raras (al menos 12–15 caracteres; mejor más).
- **No** obligar a cambiar contraseñas cada cierto tiempo sin motivo: solo cuando hay sospecha de robo o fuga.
- Revisar contra listas de contraseñas filtradas y comunes.
- Permitir pegar contraseñas (para que funcionen los gestores).

## Qué evitar
- Palabras comunes, nombres, fechas, equipos, mascotas, el nombre del sitio.
- Patrones de teclado (\`qwerty\`, \`1qaz2wsx\`).
- Variaciones predecibles de una misma contraseña (\`Correo2025!\`, \`Banco2025!\`).
- Compartirla, aunque sea con tu mejor amigo o pareja.
- Escribirla en notas del celular sin protección o en un papel pegado al monitor.

## ¿Y las preguntas de seguridad?
«¿Nombre de tu primera mascota?» se averigua en redes. Si un sitio te obliga a usarlas, responde con **algo falso y al azar** y guárdalo en tu gestor.`,
      ej: { tit: "Mejorar una contraseña", txt: `| Antes | Problema | Después |
|---|---|---|
| \`Sofia2010\` | nombre + año | \`grillo-cometa-tapiz-nieve-bahia\` |
| \`Contraseña1!\` | la más común con adornos | frase de 5 palabras del generador |
| \`MiBanco#2024\` (y \`MiCorreo#2024\`) | patrón repetido | una contraseña aleatoria distinta para cada sitio en el gestor |` },
      sim: "S26", herr: "H11",
      vida: "Genera ahora una frase de 5 palabras con H11 e imagina la escena. Mañana intenta recordarla: verás que es más fácil de lo que crees.",
      err: ["Creer que los símbolos importan más que la longitud.", "Usar una frase famosa o una canción como frase de contraseña.", "Cambiar la contraseña cada mes agregando un número al final."],
      ejer: [["¿Por qué la longitud importa más que los símbolos?", "Porque cada carácter extra multiplica las combinaciones; agregar tipos de caracteres multiplica menos."], ["¿Qué hace segura a una frase de contraseña?", "Que las palabras se elijan realmente al azar y sean varias (4 a 6)."], ["¿Cómo responderías a una pregunta de seguridad obligatoria?", "Con una respuesta falsa y al azar guardada en el gestor."]],
      quiz: [
        { t: "om", p: "¿Qué aumenta más la fuerza de una contraseña?", o: ["Hacerla más larga", "Cambiar la «o» por «0»", "Ponerle tu año de nacimiento", "Usar tu nombre"], c: 0, e: "Cada carácter multiplica las combinaciones." },
        { t: "om", p: "¿Cuál es una buena frase de contraseña?", o: ["grillo-cometa-tapiz-nieve-bahia", "en-un-lugar-de-la-mancha", "ana-te-amo-mucho", "123-456-789"], c: 0, e: "Palabras al azar, no frases conocidas." },
        { t: "vf", p: "Las guías actuales recomiendan cambiar la contraseña cada mes aunque no haya pasado nada.", c: false, e: "Solo cuando hay sospecha de robo o fuga." },
        { t: "vf", p: "Las respuestas a preguntas de seguridad pueden averiguarse en redes sociales.", c: true, e: "Usa respuestas falsas y guárdalas." },
        { t: "om", p: "¿Para qué contraseñas conviene una frase memorizable?", o: ["La del gestor, el correo principal y la computadora", "Para todas las cuentas", "Para ninguna", "Solo para juegos"], c: 0, e: "Las demás las genera y guarda el gestor." }
      ],
      res: ["Combinaciones = alfabeto ^ longitud: la longitud gana.", "Frases de 4–6 palabras al azar: fáciles de recordar, difíciles de adivinar.", "Recomendación actual: largo, sin cambios forzados, sin contraseñas filtradas.", "Evita datos personales, patrones y variaciones.", "Preguntas de seguridad: respuestas falsas guardadas."]
    },
    {
      id: "22-3", e: true, t: "Gestores de contraseñas", d: "Una contraseña maestra y cómo elegir uno.", min: 35,
      preg: "Si cada cuenta necesita una contraseña larga y distinta, y tienes 80 cuentas, ¿cómo vas a recordarlas todas?",
      obj: ["Explicar qué es y cómo funciona un gestor de contraseñas.", "Comparar tipos de gestores y criterios para elegir.", "Migrar tus cuentas al gestor de forma ordenada."],
      txt: `Un **gestor de contraseñas** es un programa que **genera, guarda y rellena** tus contraseñas. Tú solo recuerdas **una contraseña maestra** (una buena frase, lección 22.2).

## Cómo funciona
1. Las contraseñas se guardan en una **bóveda cifrada** con una clave derivada de tu contraseña maestra.
2. En los buenos gestores, el cifrado ocurre **en tu aparato**: la empresa no puede leer tu bóveda (diseño de «conocimiento cero»).
3. Al visitar un sitio, el gestor **reconoce el dominio** y ofrece rellenar el usuario y la contraseña.
4. Se sincroniza entre tu celular y tu computadora.

## Ventajas
- Una contraseña **distinta, larga y al azar** para cada sitio, sin esfuerzo.
- **Protección contra phishing:** si el dominio es falso (\`bancoejemplo.mx.seguro.ejemplo\`), el gestor **no rellena**. Si «no aparece» tu contraseña, ¡alerta!
- Avisos de contraseñas **repetidas, débiles o filtradas**.
- Guarda también notas seguras, códigos de respaldo y respuestas falsas de preguntas de seguridad.

## Tipos
| Tipo | Ejemplos | Comentario |
|---|---|---|
| **Integrado** en el navegador o sistema | el del navegador, el llavero del sistema del teléfono | gratuito y cómodo; protégelo con el bloqueo del aparato |
| **Dedicado** | Bitwarden, 1Password, KeePassXC, Proton Pass, entre otros | funciones extra, funciona en cualquier navegador y sistema |
Cualquiera de ellos es **mucho mejor** que repetir contraseñas o anotarlas en un cuaderno sin cuidado.

## ¿Y si roban el gestor?
- La bóveda está cifrada: sin tu contraseña maestra es inútil.
- Activa la **verificación en dos pasos** en el gestor.
- Si la empresa sufriera una fuga, una contraseña maestra **fuerte** mantiene tu bóveda a salvo.
- «Todos los huevos en una canasta», sí, pero una canasta **blindada** es mucho más segura que 80 canastas de papel.

## Cómo empezar (plan de una semana)
1. Elige un gestor y crea una **contraseña maestra** (frase de 5–6 palabras). Escríbela en papel y guárdala en un lugar seguro de tu casa hasta memorizarla.
2. Activa la 2FA del gestor.
3. Cambia primero la contraseña del **correo principal** (es la llave de todo).
4. Luego banco, redes, nube y tiendas con tarjeta guardada.
5. Las demás cuentas, conforme las uses.

## Contraseña maestra olvidada
En la mayoría de los gestores **no se puede recuperar** (justo por el diseño de conocimiento cero). Guarda un **kit de emergencia** en papel en un lugar seguro o designa un contacto de emergencia si el gestor lo permite.`,
      ej: { tit: "El gestor detecta el engaño", txt: `Valeria recibe un correo «de su red social» y entra al enlace. La página es idéntica, pero su gestor **no ofrece rellenar** la contraseña.
Mira la barra de direcciones: \`redsocial.com.acceso-verificado.ejemplo\`.
Sin gestor, quizá habría escrito su contraseña de memoria. **El gestor no se deja engañar por el diseño: solo mira el dominio.**` },
      sim: "S26",
      vida: "Si ya usas el gestor del navegador o del celular, abre su sección de «revisión de contraseñas» y mira cuántas están repetidas o filtradas.",
      err: ["Usar como contraseña maestra una débil o repetida.", "No activar la verificación en dos pasos del gestor.", "Escribir la contraseña a mano cuando el gestor «no la encuentra» sin revisar el dominio."],
      ejer: [["¿Qué es la contraseña maestra?", "La única contraseña que recuerdas; abre la bóveda cifrada del gestor."], ["¿Cómo protege un gestor contra el phishing?", "Solo rellena contraseñas en el dominio real; en uno falso no las ofrece."], ["¿Por qué conviene cambiar primero la contraseña del correo?", "Porque el correo permite recuperar casi todas las demás cuentas."]],
      quiz: [
        { t: "om", p: "¿Qué hace un gestor de contraseñas?", o: ["Genera, guarda y rellena contraseñas", "Borra virus", "Acelera internet", "Envía correos"], c: 0, e: "Tú solo recuerdas la maestra." },
        { t: "vf", p: "Un gestor de contraseñas puede ayudar a detectar páginas falsas.", c: true, e: "No rellena en dominios que no coinciden." },
        { t: "om", p: "¿Qué cuenta conviene proteger primero?", o: ["El correo principal", "Un foro viejo", "Un juego que ya no usas", "Ninguna"], c: 0, e: "Es la llave de las demás." },
        { t: "vf", p: "En la mayoría de los gestores la empresa puede ver tus contraseñas.", c: false, e: "Los buenos cifran en tu aparato (conocimiento cero)." },
        { t: "om", p: "¿Qué pasa si olvidas la contraseña maestra en un gestor de conocimiento cero?", o: ["Normalmente no se puede recuperar", "Te la mandan por correo", "Se reinicia sola", "La adivinan por ti"], c: 0, e: "Guarda un kit de emergencia." }
      ],
      res: ["El gestor genera, guarda y rellena contraseñas únicas.", "Solo recuerdas una contraseña maestra fuerte.", "Ayuda contra el phishing: solo rellena en el dominio real.", "Protégelo con 2FA y un kit de emergencia.", "Empieza por el correo principal."]
    },
    {
      id: "22-4", e: true, t: "Verificación en dos pasos", d: "SMS, app autenticadora, llave física y códigos de respaldo.", min: 35,
      preg: "Un atacante consiguió tu contraseña. ¿Qué podría detenerlo todavía?",
      obj: ["Explicar los factores de autenticación.", "Comparar SMS, app autenticadora, notificaciones y llaves físicas.", "Activar la 2FA y guardar códigos de respaldo."],
      txt: `La **verificación en dos pasos** (2FA, o autenticación multifactor) pide **algo más** que la contraseña. Aunque roben tu contraseña, sin el segundo factor no entran. Según estudios de grandes plataformas, bloquea la **gran mayoría** de los ataques automatizados de robo de cuentas {dato} (Google, 2019; Microsoft, 2023).

## Los tres factores
| Factor | Ejemplo |
|---|---|
| **Algo que sabes** | contraseña, PIN |
| **Algo que tienes** | tu celular, una llave física |
| **Algo que eres** | huella, cara |
La 2FA combina dos de **distinto** tipo.

## Métodos, del menos al más seguro
| Método | Cómo funciona | Ventajas | Riesgos |
|---|---|---|---|
| **SMS** | te llega un código por mensaje | fácil, cualquiera lo tiene | **duplicado de SIM** (un estafador convence a la compañía de pasarle tu número); phishing del código |
| **Correo** | código por correo | fácil | si roban el correo, roban todo |
| **App autenticadora** | una app genera un código de 6 dígitos que cambia cada 30 s, sin red | no depende de la línea; funciona sin señal | phishing en tiempo real del código; perder el celular sin respaldo |
| **Notificación** («¿Eres tú? Sí/No») | toca «Sí» en tu celular | muy cómodo | **fatiga de notificaciones**: el atacante envía muchas hasta que alguien toca «Sí» por cansancio |
| **Llave física** o **llave de acceso** | un dispositivo USB/NFC o una passkey (lección 22.5) | resiste el phishing: solo funciona en el dominio real | hay que tener una de reserva |

**Cualquier 2FA es mucho mejor que ninguna.** Si solo hay SMS, actívalo; si hay app o llave, mejor.

## Cómo funciona la app autenticadora
Al activarla, el sitio te muestra un **código QR** con un secreto compartido. La app y el servidor calculan el código con ese secreto y la **hora actual**, así que coinciden sin comunicarse (por eso conviene que el reloj del celular esté en hora automática).

## Códigos de respaldo: no los olvides
Al activar 2FA, el sitio te da **códigos de respaldo** de un solo uso. Sirven si pierdes el celular. **Imprímelos o escríbelos** y guárdalos en un lugar seguro (o en tu gestor de contraseñas, si no es la misma cuenta).

## Reglas
- Un código de verificación **nunca se comparte** (lección 21.3).
- Si te llega un código o una notificación que **no pediste**, alguien tiene tu contraseña: **cámbiala**.
- Nunca toques «Sí, soy yo» si no estás iniciando sesión en ese momento.
- Protege tu línea con un **PIN de SIM** o un bloqueo de portabilidad que ofrezca tu compañía.`,
      ej: { tit: "Activarla en tu correo (pasos generales)", txt: `1. Entra a la configuración de **seguridad** de tu cuenta de correo.
2. Busca «Verificación en dos pasos» o «Autenticación en dos factores».
3. Elige **app autenticadora** (o llave de acceso si la ofrece); si no, SMS.
4. Escanea el QR con la app y escribe el código para confirmar.
5. **Guarda los códigos de respaldo** en papel o en tu gestor.
6. Revisa los **métodos de recuperación**: teléfono y correo alternativo actualizados.` },
      sim: "S26",
      vida: "Activa hoy la verificación en dos pasos en tu correo principal. Es la acción de seguridad más útil de todo este módulo.",
      err: ["No guardar los códigos de respaldo.", "Aceptar notificaciones de inicio de sesión que no pediste.", "Pensar que la 2FA por SMS es inútil y no activar ninguna."],
      ejer: [["¿Qué tres tipos de factores existen?", "Algo que sabes, algo que tienes y algo que eres."], ["¿Qué significa recibir un código que no pediste?", "Que alguien tiene tu contraseña: debes cambiarla."], ["¿Qué es la fatiga de notificaciones?", "Enviar muchas solicitudes de aprobación hasta que la persona toca «Sí» por cansancio."]],
      quiz: [
        { t: "om", p: "¿Qué factor es una app autenticadora en tu celular?", o: ["Algo que tienes", "Algo que sabes", "Algo que eres", "Ninguno"], c: 0, e: "El celular es algo que posees." },
        { t: "om", p: "¿Qué método de 2FA resiste mejor el phishing?", o: ["Llave física o llave de acceso", "SMS", "Correo", "Ninguno"], c: 0, e: "Solo funciona en el dominio real." },
        { t: "vf", p: "Cualquier verificación en dos pasos es mejor que ninguna.", c: true, e: "Aunque sea por SMS." },
        { t: "om", p: "Te llega una notificación «¿Eres tú iniciando sesión?» y no estás haciendo nada. ¿Qué haces?", o: ["Toco «No» y cambio mi contraseña", "Toco «Sí»", "La ignoro para siempre", "La comparto"], c: 0, e: "Alguien tiene tu contraseña." },
        { t: "om", p: "¿Para qué sirven los códigos de respaldo?", o: ["Para entrar si pierdes el celular", "Para acelerar el internet", "Para cifrar fotos", "Para nada"], c: 0, e: "Guárdalos en lugar seguro." }
      ],
      res: ["La 2FA pide un segundo factor además de la contraseña.", "Factores: algo que sabes, que tienes y que eres.", "SMS < app autenticadora < llave física o passkey (pero cualquiera ayuda).", "Guarda los códigos de respaldo.", "Nunca compartas códigos ni aceptes notificaciones que no pediste."]
    },
    {
      id: "22-5", t: "Llaves de acceso (passkeys)", d: "Iniciar sesión sin contraseña.", min: 30,
      preg: "¿Y si no tuvieras que escribir contraseñas nunca más? Ya es posible en muchos sitios.",
      obj: ["Explicar qué es una llave de acceso (passkey).", "Describir por qué resiste el phishing y las fugas.", "Usar y respaldar llaves de acceso."],
      txt: `Una **llave de acceso** (*passkey*) reemplaza la contraseña por un par de **claves criptográficas** (lección 22.7) guardadas en tu aparato. Para entrar, desbloqueas tu celular o computadora con tu **huella, cara o PIN**, y listo.

## Cómo funciona
1. Al crear la llave, tu aparato genera **dos claves**: una **privada** (se queda en tu aparato, nunca sale) y una **pública** (se envía al sitio).
2. Al iniciar sesión, el sitio te manda un **reto** (un número al azar).
3. Tu aparato lo **firma** con la clave privada, después de que tú lo desbloqueas.
4. El sitio comprueba la firma con la clave pública. Si coincide, entras.

## Por qué es más segura
- **No hay nada que robar en una fuga:** el sitio solo guarda la clave pública, que no sirve para entrar.
- **Resiste el phishing:** la llave está ligada al **dominio** real; en \`bancoejemplo.mx.seguro.ejemplo\` simplemente no funciona.
- **No se puede adivinar ni reutilizar:** cada sitio tiene su propia llave.
- **No hay que recordar nada.**
- Tu huella o tu cara **no se envían** al sitio: solo sirven para desbloquear tu aparato.

## Dónde se guardan
- En el **llavero** de tu sistema (se sincroniza cifrado entre tus aparatos del mismo sistema).
- En muchos **gestores de contraseñas**.
- En **llaves físicas** USB/NFC.
Si usas un aparato ajeno, muchos sitios permiten iniciar sesión escaneando un **QR** con tu celular, que hace la firma por Bluetooth cerca de la computadora.

## Cuidados
- Mantén un **método de recuperación** (otra llave, códigos de respaldo, otro aparato).
- Protege el desbloqueo de tu celular: si alguien conoce tu PIN y tiene tu teléfono, puede usar tus llaves.
- Aún conviven con contraseñas: no todos los sitios las aceptan todavía.

## Contraseña vs llave de acceso
| | Contraseña | Llave de acceso |
|---|---|---|
| ¿Se puede adivinar? | sí, si es débil | no |
| ¿Sirve una fuga del sitio? | sí, si está mal guardada o la repetiste | no |
| ¿Funciona en un sitio falso? | sí (la escribes) | no |
| ¿Hay que recordarla? | sí | no |`,
      ej: { tit: "Crear una llave de acceso (pasos generales)", txt: `1. En la configuración de seguridad de una cuenta que lo permita, elige «Crear llave de acceso».
2. Tu aparato pide tu huella, cara o PIN.
3. Listo: la próxima vez, al iniciar sesión, eliges «Usar llave de acceso» y desbloqueas.
4. Crea una segunda llave en otro aparato o guarda tus códigos de respaldo.` },
      sim: "S27",
      vida: "Revisa si tu correo o tu cuenta del sistema del teléfono ofrecen «llaves de acceso» en la configuración de seguridad. Si es así, prueba crear una.",
      err: ["Creer que el sitio recibe tu huella o tu cara.", "No tener un método de recuperación.", "Pensar que las passkeys solo sirven en un aparato."],
      ejer: [["¿Qué guarda el sitio cuando creas una llave de acceso?", "Solo la clave pública."], ["¿Por qué una passkey no funciona en un sitio falso?", "Porque está ligada al dominio real del sitio."], ["¿Qué hace tu huella en el proceso?", "Solo desbloquea tu aparato para que firme; no se envía al sitio."]],
      quiz: [
        { t: "om", p: "¿Qué reemplaza una llave de acceso?", o: ["La contraseña", "El navegador", "El wifi", "El correo"], c: 0, e: "Usa claves criptográficas." },
        { t: "vf", p: "Con una passkey, el sitio recibe tu huella digital.", c: false, e: "La huella solo desbloquea tu aparato." },
        { t: "om", p: "¿Por qué una fuga de datos no compromete tus passkeys?", o: ["El sitio solo guarda la clave pública", "Porque son cortas", "Porque cambian cada día", "Sí las compromete"], c: 0, e: "La clave pública no sirve para entrar." },
        { t: "vf", p: "Una passkey creada para bancoejemplo.mx no funciona en un dominio falso.", c: true, e: "Resiste el phishing." },
        { t: "om", p: "¿Qué conviene tener además de tu passkey?", o: ["Un método de recuperación", "La misma contraseña en todos lados", "Nada", "Un virus"], c: 0, e: "Por si pierdes el aparato." }
      ],
      res: ["Las passkeys reemplazan contraseñas con claves criptográficas.", "La privada se queda en tu aparato; el sitio guarda la pública.", "Resisten fugas y phishing; no se adivinan ni se repiten.", "Tu huella o cara no salen del aparato.", "Ten siempre un método de recuperación."]
    },
    {
      id: "22-6", e: true, t: "Cifrado: la idea", d: "Del cifrado César a los algoritmos actuales.", min: 40,
      preg: "Julio César enviaba mensajes secretos cambiando cada letra por otra. ¿Seguiría funcionando su truco hoy?",
      obj: ["Explicar qué es cifrar y descifrar.", "Aplicar el cifrado César y mostrar por qué es débil.", "Describir el cifrado simétrico moderno y dónde se usa."],
      txt: `**Cifrar** es transformar un mensaje legible (**texto claro**) en uno ilegible (**texto cifrado**) usando un **algoritmo** y una **clave**. **Descifrar** es lo contrario. Quien no tiene la clave ve solo «basura».

## El cifrado César
Hace más de 2 000 años, Julio César **desplazaba** cada letra un número fijo de posiciones en el alfabeto. Con desplazamiento 3:
\`\`\`
Claro:   A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z
Cifrado: D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z A B C
HOLA → KRÑD
\`\`\`
- El **algoritmo**: desplazar letras.
- La **clave**: el número (3).

## Por qué es débil
1. **Pocas claves:** con 27 letras solo hay 26 desplazamientos posibles; se prueban todos en segundos (**fuerza bruta**).
2. **Análisis de frecuencia:** en español la **E** y la **A** son las letras más comunes. Si en el mensaje cifrado la letra más frecuente es la H, probablemente la clave es 3. Así se rompieron muchos cifrados históricos, incluidas máquinas como **Enigma** en la Segunda Guerra Mundial (Alan Turing y su equipo, con ayuda previa de criptógrafos polacos).

## El principio de Kerckhoffs
Un buen sistema de cifrado debe ser seguro **aunque todos conozcan el algoritmo**; el secreto está solo en la **clave**. Por eso los algoritmos modernos son **públicos** y revisados por expertos de todo el mundo.

## Cifrado simétrico moderno
En el **cifrado simétrico** se usa **la misma clave** para cifrar y descifrar (como César, pero mucho más complejo).
- El estándar actual es **AES** (*Advanced Encryption Standard*), elegido en un concurso público en 2001.
- Con claves de **128 o 256 bits** hay tantas combinaciones (2²⁵⁶ ≈ 10⁷⁷) que probarlas todas tomaría más que la edad del universo, aun con todas las computadoras del mundo.
- Mezcla los bits en muchas rondas de sustituciones y permutaciones, así que el análisis de frecuencia no sirve.

## Dónde se usa (sin que lo notes)
- **HTTPS**: después del saludo inicial, los datos viajan con cifrado simétrico (lección 5.6).
- **Wifi WPA2/WPA3** (lección 8.9).
- **Cifrado del disco** del celular y la computadora: si te roban el aparato, sin tu PIN no leen nada.
- **Mensajería de extremo a extremo** (lección 15.5).
- Archivos comprimidos con contraseña, gestores de contraseñas.

## El problema de la clave
Si los dos usan la misma clave, ¿cómo se la pasas a alguien al otro lado del mundo sin que nadie la vea? Si la mandas por internet, la pueden interceptar. La solución llegó en 1976 y es la siguiente lección.`,
      ej: { tit: "Descifrar a mano", txt: `Mensaje cifrado con César: \`FLIUDGR\`. Probamos desplazamientos hacia atrás:
- Atrás 1: EKHTCFQ ✗
- Atrás 2: DJGSBEP ✗
- Atrás 3: **CIFRADO** ✓
Con solo 26 claves posibles, en minutos lo rompes a mano. Prueba en S27.` },
      sim: "S27",
      vida: "Revisa en la configuración de tu celular que el cifrado del dispositivo esté activo (en la mayoría viene activado al poner un PIN o contraseña de bloqueo).",
      err: ["Pensar que un algoritmo secreto es más seguro que uno público.", "Creer que el cifrado César sirve para proteger algo hoy.", "Confundir cifrar (reversible con la clave) con borrar."],
      ejer: [["Cifra «SOL» con César desplazamiento 3.", "VRÑ (S→V, O→R, L→Ñ en el alfabeto con Ñ)."], ["¿Por qué el cifrado César es fácil de romper?", "Tiene muy pocas claves (fuerza bruta) y conserva las frecuencias de las letras."], ["¿Qué dice el principio de Kerckhoffs?", "Que el sistema debe ser seguro aunque se conozca el algoritmo; solo la clave es secreta."]],
      quiz: [
        { t: "om", p: "¿Qué es cifrar?", o: ["Transformar un mensaje para que solo lo lea quien tiene la clave", "Borrar un mensaje", "Comprimir un archivo", "Enviar un correo"], c: 0, e: "Descifrar es lo contrario." },
        { t: "om", p: "Con César y desplazamiento 3, ¿en qué letra se convierte la A?", o: ["D", "C", "B", "Z"], c: 0, e: "A + 3 = D." },
        { t: "om", p: "¿Qué técnica usa que la E sea la letra más común del español para romper cifrados?", o: ["Análisis de frecuencia", "Fuerza bruta de contraseñas", "DNS", "Compresión"], c: 0, e: "Rompe cifrados de sustitución." },
        { t: "vf", p: "En el cifrado simétrico se usa la misma clave para cifrar y descifrar.", c: true, e: "Como AES." },
        { t: "vf", p: "Los algoritmos modernos de cifrado son secretos para ser seguros.", c: false, e: "Son públicos; el secreto es la clave." }
      ],
      res: ["Cifrar transforma texto claro en cifrado con un algoritmo y una clave.", "César desplaza letras; se rompe por fuerza bruta y frecuencias.", "Principio de Kerckhoffs: solo la clave es secreta.", "AES es el cifrado simétrico estándar; sus claves son imposibles de probar todas.", "El reto: cómo compartir la clave."]
    },
    {
      id: "22-7", t: "Clave pública y clave privada", d: "El candado y la llave; firmas digitales; la base de HTTPS.", min: 40,
      preg: "¿Cómo puedes enviar un secreto a alguien que nunca has visto, por un canal que todos pueden espiar, sin haber acordado antes una clave?",
      obj: ["Explicar el cifrado asimétrico con la analogía del candado.", "Describir las firmas digitales.", "Relacionar la clave pública con HTTPS, mensajería y passkeys."],
      txt: `En **1976**, **Whitfield Diffie** y **Martin Hellman** publicaron una idea revolucionaria: la **criptografía de clave pública** (o asimétrica). Poco después, Rivest, Shamir y Adleman crearon el algoritmo **RSA** (1977). (Años más tarde se supo que criptógrafos del gobierno británico habían llegado a ideas parecidas en secreto.)

## La analogía del candado
Cada persona tiene **dos claves** relacionadas matemáticamente:
- **Clave pública:** como un **candado abierto** del que repartes copias a todo el mundo. Cualquiera puede cerrar una caja con él.
- **Clave privada:** la **única llave** que abre ese candado. Nunca se comparte.

Para enviarle un secreto a Ana:
1. Ana publica su candado (clave pública).
2. Tú metes el mensaje en una caja y la **cierras con el candado de Ana**.
3. Envías la caja por cualquier canal; quien la intercepte **no puede abrirla**.
4. Solo Ana, con su **llave privada**, la abre.
No hizo falta acordar ninguna clave secreta antes.

## Por qué funciona: problemas difíciles
La seguridad se basa en operaciones fáciles en un sentido y muy difíciles al revés. En RSA: multiplicar dos números primos enormes es fácil; a partir del resultado, encontrar esos dos primos es tan difícil que llevaría miles de años con las computadoras actuales (lección 26.6 sobre las computadoras cuánticas).

## Firmas digitales: al revés
Si Ana **firma** un documento con su **clave privada**, cualquiera puede **verificar** la firma con su **clave pública**. Eso prueba:
- **Autenticidad:** lo firmó quien tiene la clave privada de Ana.
- **Integridad:** no se cambió ni una coma desde que se firmó.
Se usan en actualizaciones de software (para que nadie las altere), documentos oficiales electrónicos, certificados y passkeys (lección 22.5).

## Así funciona HTTPS
1. El sitio envía su **certificado**: su clave pública **firmada** por una autoridad de certificación en la que tu navegador confía (lección 5.6).
2. Tu navegador verifica la firma.
3. Con criptografía de clave pública (por ejemplo, el intercambio de Diffie-Hellman), los dos acuerdan una **clave simétrica** nueva, sin que viaje por la red.
4. El resto de la conversación usa **cifrado simétrico** (AES), que es mucho más rápido.
Lo mejor de los dos mundos: asimétrico para presentarse y acordar la clave; simétrico para el volumen de datos.

## Y en la mensajería de extremo a extremo
Cada teléfono tiene su par de claves; los mensajes se cifran con claves que solo los teléfonos de los participantes pueden obtener. Ni la empresa de mensajería puede leerlos (lección 15.5).`,
      ej: { tit: "Firmar y verificar", txt: `| Paso | Quién | Con qué clave |
|---|---|---|
| Cifrar un secreto para Ana | tú | la **pública** de Ana |
| Abrir el secreto | Ana | su **privada** |
| Firmar un documento | Ana | su **privada** |
| Verificar la firma | cualquiera | la **pública** de Ana |
Regla para recordar: **la privada nunca sale de tu poder**; la pública se reparte.` },
      sim: "S27",
      vida: "Haz clic en el candado de un sitio con HTTPS y abre el certificado: verás la clave pública del sitio y quién la firmó.",
      err: ["Pensar que la clave pública debe mantenerse en secreto.", "Creer que todo HTTPS usa solo cifrado asimétrico (es lento; se combina con simétrico).", "Confundir firmar (con la privada) con cifrar para alguien (con su pública)."],
      ejer: [["¿Con qué clave cifras un mensaje para Ana?", "Con la clave pública de Ana."], ["¿Qué prueba una firma digital?", "Que el documento lo firmó quien tiene la clave privada y que no fue modificado."], ["¿Por qué HTTPS combina cifrado asimétrico y simétrico?", "El asimétrico permite acordar la clave sin compartirla; el simétrico es mucho más rápido para los datos."]],
      quiz: [
        { t: "om", p: "En la analogía, ¿qué es la clave pública?", o: ["Un candado abierto que repartes", "La única llave", "Una contraseña", "Un virus"], c: 0, e: "Cualquiera cierra con él; solo tú abres." },
        { t: "om", p: "¿Con qué clave se firma un documento?", o: ["Con la clave privada", "Con la pública", "Sin clave", "Con la del navegador"], c: 0, e: "Y se verifica con la pública." },
        { t: "om", p: "¿Quiénes publicaron la idea de la criptografía de clave pública en 1976?", o: ["Diffie y Hellman", "Cerf y Kahn", "Berners-Lee y Cailliau", "Turing y Shannon"], c: 0, e: "Personajes del curso." },
        { t: "vf", p: "La clave privada debe compartirse con el sitio web.", c: false, e: "Nunca sale de tu poder." },
        { t: "vf", p: "HTTPS usa clave pública para acordar una clave y luego cifrado simétrico para los datos.", c: true, e: "Lo mejor de los dos mundos." }
      ],
      res: ["Diffie y Hellman (1976) y RSA (1977): criptografía de clave pública.", "Pública = candado que repartes; privada = la única llave.", "Firmar con la privada; verificar con la pública.", "Se basa en problemas matemáticos muy difíciles de revertir.", "HTTPS combina asimétrico (presentarse) y simétrico (datos)."]
    },
    {
      id: "22-8", t: "Hash: cómo se guardan las contraseñas", d: "Huella digital de los datos; sal; por qué el sitio no sabe tu contraseña.", min: 30,
      preg: "Cuando olvidas tu contraseña, el sitio no te la recuerda: te pide crear una nueva. ¿Por qué no te la manda y ya?",
      obj: ["Explicar qué es una función hash.", "Describir cómo se guardan correctamente las contraseñas (hash con sal).", "Reconocer señales de un sitio que guarda mal las contraseñas."],
      txt: `Una **función hash** convierte cualquier dato (una palabra, un archivo, una película) en una **huella digital** de tamaño fijo.
\`\`\`
hash("hola")  → b221d9dbb083a7f33428d7c2a3c3198a…
hash("Hola")  → e633f4fc79badea1dc5db970cf397c82…   (¡un solo cambio, otra huella!)
\`\`\`
(Ejemplos con el algoritmo SHA-256, recortados.)

## Propiedades
1. **Siempre igual:** el mismo dato da la misma huella.
2. **Un solo sentido:** con la huella **no** se puede reconstruir el dato original.
3. **Efecto avalancha:** un cambio mínimo cambia toda la huella.
4. **Sin choques prácticos:** es casi imposible encontrar dos datos distintos con la misma huella.

## Cómo se guardan las contraseñas
Un sitio bien hecho **no guarda tu contraseña**, sino su **hash**:
1. Al registrarte, calcula \`hash(tu contraseña)\` y guarda solo eso.
2. Al iniciar sesión, calcula el hash de lo que escribes y lo **compara** con el guardado.
3. Si coinciden, entras. El sitio **nunca necesita** saber tu contraseña.
Por eso, si la olvidas, **no te la pueden enviar**: no la tienen. Te dejan crear una nueva.

!> Si un sitio te **envía tu contraseña** por correo tal cual, la guarda sin protección: usa ahí una contraseña única y considera dejar de usarlo.

## La sal
Si dos personas usan \`teamo123\`, tendrían el mismo hash, y los atacantes tienen tablas gigantes de hashes de contraseñas comunes. Para evitarlo, el sitio agrega a cada contraseña una **sal**: un valor al azar distinto para cada usuario, guardado junto al hash.
\`\`\`
hash("teamo123" + "x7Q9")  ≠  hash("teamo123" + "kP2m")
\`\`\`
Así, las tablas precalculadas no sirven y cada contraseña debe atacarse por separado.

## Hashes lentos a propósito
Para contraseñas se usan funciones de hash **lentas** a propósito (bcrypt, scrypt, Argon2): tardan, digamos, una décima de segundo. Para ti no se nota al iniciar sesión, pero un atacante que robó la base de datos solo puede probar unas pocas combinaciones por segundo, en lugar de miles de millones.

## Otros usos del hash
- **Verificar descargas:** el sitio publica el hash del archivo; si el tuyo coincide, no fue alterado.
- **Firmas digitales:** se firma el hash del documento (lección 22.7).
- **Detectar duplicados** de archivos en la nube.
- **Cadenas de bloques** (blockchain) enlazan bloques con hashes.`,
      ej: { tit: "Un ataque a una base de datos robada", txt: `Un atacante roba la tabla de usuarios de un sitio:
| Usuario | Sal | Hash (Argon2) |
|---|---|---|
| ana | x7Q9 | 9f1c… |
| luis | kP2m | 44ab… |
- No hay contraseñas, solo hashes con sal.
- Para encontrar la de Ana debe probar contraseñas **una por una** con su sal y con un hash lento.
- Si Ana usó \`teamo123\`, la encontrará pronto (está en los diccionarios).
- Si usó \`grillo-cometa-tapiz-nieve-bahia\`, nunca.
**Conclusión:** el buen almacenamiento del sitio y tu buena contraseña se suman.` },
      sim: "S26",
      vida: "Si alguna vez un sitio te mandó tu contraseña por correo en texto claro, cambia esa contraseña y asegúrate de no usarla en otro lado.",
      err: ["Pensar que el sitio «sabe» tu contraseña y puede mandártela.", "Confundir hash (un solo sentido) con cifrado (reversible).", "Creer que el hash protege una contraseña débil."],
      ejer: [["¿Por qué un sitio no puede enviarte tu contraseña olvidada?", "Porque solo guarda su hash, que no se puede revertir."], ["¿Para qué sirve la sal?", "Para que contraseñas iguales tengan hashes distintos y las tablas precalculadas no sirvan."], ["¿Por qué se usan hashes lentos para contraseñas?", "Para que el atacante pueda probar muy pocas combinaciones por segundo."]],
      quiz: [
        { t: "om", p: "¿Qué es un hash?", o: ["Una huella digital de tamaño fijo de unos datos", "Un tipo de virus", "Una contraseña larga", "Un cable"], c: 0, e: "De un solo sentido." },
        { t: "vf", p: "A partir del hash se puede reconstruir la contraseña original directamente.", c: false, e: "Es de un solo sentido; solo se puede adivinar probando." },
        { t: "om", p: "¿Qué es la sal en el almacenamiento de contraseñas?", o: ["Un valor al azar distinto para cada usuario", "Un ingrediente de cocina", "La contraseña maestra", "Un virus"], c: 0, e: "Hace inútiles las tablas precalculadas." },
        { t: "om", p: "Un sitio te envía tu contraseña por correo tal cual. ¿Qué indica?", o: ["Que la guarda sin la protección adecuada", "Que es muy seguro", "Nada", "Que usa passkeys"], c: 0, e: "Usa ahí una contraseña única." },
        { t: "vf", p: "Cambiar una sola letra cambia por completo el hash.", c: true, e: "Efecto avalancha." }
      ],
      res: ["Un hash es una huella digital de un solo sentido.", "Los sitios guardan el hash de tu contraseña, no la contraseña.", "La sal hace que contraseñas iguales tengan hashes distintos.", "Se usan hashes lentos (bcrypt, Argon2) contra los atacantes.", "Si un sitio te manda tu contraseña, la guarda mal."]
    }
  ]
});
