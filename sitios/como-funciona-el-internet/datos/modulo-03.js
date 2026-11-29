// M3. Bits, bytes y velocidad
registrarModulo({
  id: "m3", n: 3, nivel: 1, titulo: "Bits, bytes y velocidad", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo toda la información se vuelve bits, calcular tamaños y tiempos de descarga y distinguir ancho de banda de latencia.",
  clave: "bits bytes binario megabytes megabits ancho de banda latencia ping compresion velocidad",
  actividades: ["**Tu nombre en binario:** usa la simulación [Texto e imagen a bits](#/simulacion/S2) y anota cuántos bits ocupa.", "**Calcula** cuánto tarda en bajar una película de 4 GB con 20, 100 y 500 Mbps usando la herramienta [Tiempo de descarga](#/herramienta/H2).", "**Mide tu conexión** (opcional, fuera de esta web): haz una prueba de velocidad en tres lugares de tu casa y anota bajada, subida y ping. ¿Dónde es mejor y por qué?"],
  sims: ["S2", "S3"], herr: ["H1", "H2"], gen: ["binario", "aBinario", "bytesBits", "mbpsMBs", "descarga", "potencias"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min) con preguntas numéricas de valores aleatorios (binario, conversiones y tiempos de descarga). Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué abreviatura corresponde a megabytes?", o: ["Mb", "MB", "mb", "MBps"], c: 1, e: "La «B» mayúscula es byte; la «b» minúscula, bit.", lec: "3-2" },
    { t: "vf", p: "Una conexión con mucho ancho de banda siempre tiene poca latencia.", c: false, e: "Son cosas distintas: puedes tener mucha capacidad y aun así un retraso alto (por ejemplo, por satélite geoestacionario).", lec: "3-6" },
    { t: "om", p: "¿Qué formato comprime con pérdida?", o: ["ZIP", "PNG", "JPG", "TXT"], c: 2, e: "JPG descarta detalles que el ojo casi no nota; ZIP y PNG no pierden información.", lec: "3-4" },
    { t: "om", p: "¿Qué estándar permite representar letras de casi todos los idiomas, incluida la ñ y los emojis?", o: ["ASCII", "Unicode", "Morse", "HTML"], c: 1, e: "Unicode (normalmente codificado en UTF-8) incluye todos los alfabetos y los emojis.", lec: "3-3" }
  ],
  lecciones: [
    {
      id: "3-1", e: true, t: "Todo es información: bits y binario", d: "0 y 1, contar en binario y por qué las máquinas usan dos estados.", min: 40,
      preg: "Un foco solo puede estar encendido o apagado. ¿Cuántos focos necesitarías para enviar un mensaje con cualquier número del 0 al 255?",
      obj: ["Definir qué es un bit.", "Contar y convertir números entre decimal y binario.", "Explicar por qué las computadoras usan el sistema binario."],
      txt: `Un **bit** (de *binary digit*, dígito binario) es la unidad más pequeña de información: solo puede valer **0 o 1**. Parece muy poco, pero combinando bits se puede representar **cualquier cosa**: números, letras, colores, sonidos y videos.

## ¿Por qué dos estados?
Las computadoras están hechas de millones de interruptores electrónicos diminutos (**transistores**). Es muy fácil y confiable distinguir dos estados: **hay corriente o no hay**, **luz o no luz**, **voltaje alto o bajo**. Si usáramos diez niveles distintos, el ruido eléctrico haría que se confundieran. Con dos, el margen de error es enorme.

En los cables, en la fibra y en el wifi pasa lo mismo: los bits se representan con cambios de voltaje, pulsos de luz o cambios en una onda de radio (lección 3.7).

## Contar en binario
En decimal usamos diez cifras (0–9) y cada posición vale **diez veces** la anterior: unidades, decenas, centenas. En binario hay solo dos cifras y cada posición vale **el doble** de la anterior:

| Posición | 8.ª | 7.ª | 6.ª | 5.ª | 4.ª | 3.ª | 2.ª | 1.ª |
|---|---|---|---|---|---|---|---|---|
| Valor | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

Para leer un número binario, **suma los valores de las posiciones que tienen 1**. Por ejemplo, \`1101\` = 8 + 4 + 0 + 1 = **13**.

Para escribir un número en binario, busca las potencias de 2 que suman ese número. El 6 = 4 + 2 → \`110\`.

## Cuántas combinaciones dan los bits
- 1 bit: 2 combinaciones (0, 1).
- 2 bits: 4 (00, 01, 10, 11).
- 3 bits: 8.
- **8 bits: 256** combinaciones (del 0 al 255).
- 32 bits: más de 4 300 millones (verás este número en las direcciones IP, lección 4.4).

La regla: con **n bits** hay **2ⁿ** combinaciones. Cada bit que agregas **duplica** las posibilidades.

> Todo lo que viaja por internet —este texto, tus fotos, tu voz— son largas filas de ceros y unos.`,
      dentro: `En electrónica digital, un «1» puede ser, por ejemplo, cualquier voltaje por encima de 2 V y un «0» cualquiera por debajo de 0,8 V. La zona intermedia se evita. Gracias a ese margen, una señal digital se puede **regenerar** perfectamente en cada repetidor: si llega un 1 un poco débil, se vuelve a emitir como un 1 limpio. Con señales analógicas, el ruido se acumula en cada paso; con digitales, no. Esa es una de las grandes razones del éxito de lo digital.`,
      ej: { tit: "Convertir 45 a binario", txt: `1. La potencia de 2 más grande que cabe en 45 es **32** → queda 13.
2. ¿Cabe 16 en 13? No → 0.
3. ¿Cabe 8? Sí → queda 5.
4. ¿Cabe 4? Sí → queda 1.
5. ¿Cabe 2? No → 0.
6. ¿Cabe 1? Sí → queda 0.

Resultado: posiciones 32, 16, 8, 4, 2, 1 → \`101101\`. Comprobación: 32 + 8 + 4 + 1 = 45. ✓` },
      sim: "S2",
      vida: "Cuenta en binario con los dedos: cada dedo es un bit (arriba = 1, abajo = 0). ¡Con una mano llegas hasta 31 y con dos hasta 1 023!",
      err: ["Leer el binario de izquierda a derecha con valores 1, 2, 4…: la posición de la derecha vale 1.", "Pensar que «10» en binario es diez: vale dos.", "Creer que los bits son algo físico pequeño, como granos: son estados (voltaje, luz) que representan 0 o 1."],
      ejer: [["¿Cuánto vale 1010 en decimal?", "8 + 2 = 10."], ["Escribe 20 en binario.", "16 + 4 = 20 → 10100."], ["¿Cuántas combinaciones hay con 10 bits?", "2¹⁰ = 1 024."]],
      quiz: [
        { t: "om", p: "¿Qué valores puede tener un bit?", o: ["Del 0 al 9", "0 o 1", "Del 1 al 8", "Cualquier letra"], c: 1, e: "Un bit es un dígito binario: 0 o 1." },
        { t: "num", p: "¿Cuánto vale el número binario 111 en decimal?", r: 7, tol: 0, e: "4 + 2 + 1 = 7." },
        { t: "om", p: "¿Cuántas combinaciones distintas se pueden formar con 8 bits?", o: ["8", "16", "256", "1 000"], c: 2, e: "2⁸ = 256 (del 0 al 255)." },
        { t: "om", p: "¿Por qué las computadoras usan binario?", o: ["Porque es más bonito", "Porque es muy confiable distinguir solo dos estados (hay o no hay corriente)", "Porque así lo exige la ley", "Porque no saben sumar"], c: 1, e: "Dos estados son fáciles de distinguir aun con ruido." },
        { t: "vf", p: "Al agregar un bit, el número de combinaciones posibles se duplica.", c: true, e: "Con n bits hay 2ⁿ combinaciones." }
      ],
      res: ["Un bit vale 0 o 1: es la unidad mínima de información.", "Las máquinas usan dos estados porque es confiable.", "En binario cada posición vale el doble: 1, 2, 4, 8, 16…", "Con n bits hay 2ⁿ combinaciones; con 8 bits, 256.", "Todo lo digital son secuencias de bits."]
    },
    {
      id: "3-2", e: true, t: "Bytes, KB, MB, GB y TB", d: "Tamaños típicos de mensajes, fotos, canciones y películas; kB contra KiB.", min: 35,
      preg: "Tu celular dice «almacenamiento: 128 GB». ¿Cuántas fotos o canciones caben ahí?",
      obj: ["Definir el byte y sus múltiplos.", "Estimar el tamaño de archivos comunes.", "Distinguir prefijos decimales (kB, MB) de binarios (KiB, MiB)."],
      txt: `Un bit es muy poco para casi cualquier cosa. Por eso se agrupan de **8 en 8**: a un grupo de 8 bits se le llama **byte** (también *octeto*). Un byte puede guardar 256 valores distintos, suficiente para una letra, un número pequeño o un nivel de color.

?> Ojo con la abreviatura: **b minúscula = bit**, **B mayúscula = byte**. 8 Mb (megabits) = 1 MB (megabyte).

## Los múltiplos
| Unidad | Símbolo | Equivale a | Ejemplo aproximado |
|---|---|---|---|
| byte | B | 8 bits | una letra |
| kilobyte | kB | 1 000 bytes | un mensaje de texto largo |
| megabyte | MB | 1 000 kB | una foto de celular (2–5 MB), una canción (3–5 MB) |
| gigabyte | GB | 1 000 MB | una película en HD (2–5 GB) |
| terabyte | TB | 1 000 GB | el disco de una computadora |
| petabyte | PB | 1 000 TB | lo que guarda un gran centro de datos en unos racks |

Con estos números puedes hacer cuentas: en **128 GB** caben, por ejemplo, unas **30 000 fotos** de 4 MB (128 000 MB ÷ 4 MB), si no hubiera nada más.

## kB o KiB: el lío de los 1 000 y los 1 024
Como las computadoras trabajan en binario, durante años se usó «kilo» para **1 024** (2¹⁰) y no para 1 000. Para evitar la confusión, se crearon los **prefijos binarios**:

| Decimal (SI) | Binario |
|---|---|
| 1 kB = 1 000 B | 1 KiB (kibibyte) = 1 024 B |
| 1 MB = 1 000 000 B | 1 MiB = 1 048 576 B |
| 1 GB = 1 000 000 000 B | 1 GiB = 1 073 741 824 B |

Por eso, cuando compras un disco de **1 TB** (fabricante: 1 000 000 000 000 bytes), la computadora puede mostrar **931 GB**: en realidad está contando en GiB y escribiendo «GB». No te robaron espacio: es la diferencia entre unidades.

## ¿Qué ocupa más?
Más o menos, de menos a más: texto < fotos < audio < video. Un libro completo en texto ocupa menos de 1 MB; una hora de video en 4K puede ocupar 7 GB o más.`,
      ej: { tit: "Calcula el espacio", txt: `Tienes 64 GB libres. ¿Cuántos videos de 1 minuto en Full HD (≈ 100 MB cada uno) puedes grabar?
1. Pasa a la misma unidad: 64 GB = 64 000 MB.
2. Divide: 64 000 ÷ 100 = **640 minutos** ≈ 10 horas y 40 minutos.

Si grabas en 4K (≈ 350 MB por minuto): 64 000 ÷ 350 ≈ **183 minutos**, unas 3 horas.` },
      herr: "H1",
      vida: "Revisa en los ajustes de tu celular qué ocupa más espacio. Casi siempre son los videos y las apps de mensajería (por las fotos y videos recibidos).",
      err: ["Confundir MB (megabytes) con Mb (megabits): hay un factor de 8.", "Pensar que te faltan gigas en un disco nuevo: es la diferencia entre GB y GiB.", "Creer que todas las fotos ocupan lo mismo: depende de la resolución y la compresión."],
      ejer: [["¿Cuántos bytes son 3 kB (prefijo decimal)?", "3 000 bytes."], ["¿Cuántas canciones de 4 MB caben en 2 GB?", "2 000 MB ÷ 4 MB = 500 canciones."], ["Un disco de 500 GB del fabricante, ¿cuántos GiB muestra la computadora aproximadamente?", "500 000 000 000 ÷ 1 073 741 824 ≈ 465,7 GiB."]],
      quiz: [
        { t: "om", p: "¿Cuántos bits tiene un byte?", o: ["2", "8", "10", "1 000"], c: 1, e: "1 byte = 8 bits." },
        { t: "om", p: "¿Qué ocupa típicamente unos 2 a 5 GB?", o: ["Un mensaje de texto", "Una foto", "Una película en HD", "Una letra"], c: 2, e: "Las películas en alta definición suelen ocupar varios gigabytes." },
        { t: "num", p: "¿Cuántos MB hay en 3 GB (prefijos decimales)?", r: 3000, tol: 0, e: "1 GB = 1 000 MB → 3 000 MB." },
        { t: "vf", p: "1 KiB (kibibyte) son 1 024 bytes.", c: true, e: "Los prefijos binarios usan potencias de 2: 2¹⁰ = 1 024." },
        { t: "om", p: "¿Por qué un disco de 1 TB aparece como unos 931 GB?", o: ["Porque está dañado", "Porque la computadora cuenta en unidades binarias (GiB)", "Porque el fabricante miente", "Porque el sistema ocupa el resto"], c: 1, e: "1 TB decimal ≈ 931 GiB; muchos sistemas escriben «GB» cuando cuentan en GiB." }
      ],
      res: ["1 byte = 8 bits; B mayúscula es byte y b minúscula es bit.", "kB, MB, GB, TB: cada uno es 1 000 veces el anterior.", "Texto ocupa poco; video, muchísimo.", "KiB, MiB, GiB usan 1 024 en lugar de 1 000.", "Para calcular, pasa todo a la misma unidad y divide."]
    },
    {
      id: "3-3", t: "De texto, imagen y sonido a bits", d: "ASCII y Unicode, píxeles y RGB, muestreo del sonido.", min: 40,
      preg: "La letra «ñ», un emoji, una foto y tu voz terminan siendo ceros y unos. ¿Cómo se ponen de acuerdo las máquinas sobre qué número es cada cosa?",
      obj: ["Explicar cómo se codifica el texto con ASCII y Unicode.", "Describir cómo una imagen se convierte en píxeles y números.", "Explicar el muestreo del sonido."],
      txt: `Para convertir algo en bits hace falta un **acuerdo**: una tabla que diga qué número representa qué. A esos acuerdos se les llama **codificaciones**.

## Texto: ASCII y Unicode
En los años sesenta se creó **ASCII**: una tabla de 128 caracteres (letras inglesas, números y signos). Por ejemplo, la «A» es el **65** (\`01000001\`) y la «a» el **97**. ASCII no tenía la **ñ**, ni acentos, ni letras de otros alfabetos.

Hoy se usa **Unicode**, una tabla gigante con más de **150 000 caracteres** de casi todas las escrituras del mundo, símbolos y **emojis**. La forma más común de guardarlo es **UTF-8**: las letras básicas ocupan 1 byte, la «ñ» y las vocales con acento 2 bytes, y los emojis 4 bytes.

?> ¿Alguna vez viste «MÃ©xico» en lugar de «México»? Es un texto guardado en UTF-8 y leído con otra codificación: los bytes son los mismos, pero la tabla no.

## Imágenes: píxeles
Una imagen digital es una **cuadrícula de puntos** llamados **píxeles**. Cada píxel guarda su color como **tres números**: cuánto **rojo**, **verde** y **azul** tiene (**RGB**), de 0 a 255 cada uno (1 byte por color).
- Negro = (0, 0, 0); blanco = (255, 255, 255); rojo puro = (255, 0, 0).
- Con 3 bytes por píxel hay más de **16 millones** de colores posibles.

Una foto de 12 megapíxeles (4 000 × 3 000) **sin comprimir** ocuparía 12 000 000 × 3 = **36 MB**. En el celular ocupa unos 3 MB gracias a la **compresión** (siguiente lección).

## Sonido: muestreo
El sonido es una onda de presión del aire. Para digitalizarla, un micrófono la convierte en voltaje y un circuito **mide** ese voltaje miles de veces por segundo: cada medición es una **muestra**.
- La música en CD usa **44 100 muestras por segundo**, con 16 bits por muestra, en 2 canales (estéreo).
- Eso da 44 100 × 16 × 2 = **1 411 200 bits por segundo** (≈ 1,4 Mbps) sin comprimir.

Con suficientes muestras, el oído no nota la diferencia entre la onda original y su versión en escalones.

## Video
Un video es una **sucesión de imágenes** (cuadros), normalmente 24, 30 o 60 por segundo, más el sonido. Sin comprimir, un minuto de video Full HD ocuparía más de 10 GB. Sin compresión, el streaming sería imposible.`,
      ej: { tit: "Tu nombre en bits", txt: `«Ana» en UTF-8:
- A = 65 = \`01000001\`
- n = 110 = \`01101110\`
- a = 97 = \`01100001\`

Son 3 bytes = **24 bits**. «Ñoño» ocuparía más: la «Ñ» y la «ñ» necesitan 2 bytes cada una → 6 bytes en total. Pruébalo en la simulación de abajo.` },
      sim: "S2",
      vida: "Si ves símbolos raros en un correo o un archivo (Ã©, ï¿½), el problema es de codificación: el texto se guardó con una tabla y se leyó con otra.",
      err: ["Pensar que todos los caracteres ocupan 1 byte: en UTF-8, la ñ, los acentos y los emojis ocupan más.", "Creer que una imagen guarda «dibujos»: guarda números por cada píxel.", "Pensar que el sonido digital es una copia exacta: es una aproximación con muchas muestras."],
      ejer: [["¿Qué número ASCII corresponde a la «B» si la «A» es 65?", "66."], ["¿Cuánto ocuparía sin comprimir una imagen de 100 × 100 píxeles en RGB?", "100 × 100 × 3 bytes = 30 000 bytes = 30 kB."], ["¿Cuántas muestras por segundo usa el audio de CD?", "44 100."]],
      quiz: [
        { t: "om", p: "¿Qué codificación permite escribir ñ, acentos y emojis?", o: ["ASCII", "Unicode (UTF-8)", "Morse", "RGB"], c: 1, e: "Unicode incluye casi todos los alfabetos y los emojis." },
        { t: "om", p: "¿Qué significa RGB?", o: ["Rojo, verde y azul", "Rápido, grande y brillante", "Red, gateway, bit", "Resolución general básica"], c: 0, e: "Cada píxel guarda la cantidad de rojo, verde y azul." },
        { t: "num", p: "¿Cuántos bytes ocupa sin comprimir un píxel en RGB con 1 byte por color?", r: 3, tol: 0, e: "Un byte por cada color: 3 bytes." },
        { t: "vf", p: "Para digitalizar el sonido, se mide la onda miles de veces por segundo.", c: true, e: "Cada medición es una muestra; el CD usa 44 100 por segundo." },
        { t: "om", p: "¿Por qué una foto de 12 megapíxeles ocupa unos 3 MB y no 36 MB?", o: ["Porque pierde píxeles", "Porque está comprimida", "Porque se guarda en blanco y negro", "Porque el celular miente"], c: 1, e: "La compresión reduce mucho el tamaño (lección 3.4)." }
      ],
      res: ["Codificar es acordar qué número representa cada cosa.", "ASCII tenía 128 caracteres; Unicode (UTF-8) incluye todos los alfabetos y emojis.", "Las imágenes son cuadrículas de píxeles con valores RGB.", "El sonido se digitaliza tomando muestras miles de veces por segundo.", "Sin compresión, fotos y videos serían enormes."]
    },
    {
      id: "3-4", t: "Compresión", d: "Con y sin pérdida: ZIP, PNG, JPG, MP3 y video.", min: 35,
      preg: "¿Cómo es posible que una canción de 3 minutos pase de 30 MB a 3 MB y casi suene igual?",
      obj: ["Explicar qué es comprimir y para qué sirve.", "Distinguir la compresión sin pérdida de la compresión con pérdida.", "Asociar formatos comunes con cada tipo."],
      txt: `**Comprimir** es representar la misma información (o casi la misma) con **menos bits**. Sin compresión, internet sería unas diez a cien veces más lento para fotos, música y video.

## Compresión sin pérdida
Al descomprimir se recupera **exactamente** el original, bit por bit. Funciona buscando **repeticiones** y patrones. Una idea sencilla: en lugar de escribir «AAAAAAAAAABBBB», escribir «10A4B».
- **ZIP**, **7z**: archivos de todo tipo.
- **PNG**: imágenes con áreas de color plano (capturas de pantalla, logotipos).
- **FLAC**: audio sin pérdida.

Se usa cuando **no puede cambiar nada**: documentos, programas, hojas de cálculo. Un solo bit cambiado en un programa lo puede arruinar.

## Compresión con pérdida
Se **descarta información** que los sentidos humanos casi no perciben. Lo que se pierde ya no se recupera, pero el archivo queda muchísimo más pequeño.
- **JPG** (fotos): reduce detalles finos de color, porque el ojo es más sensible al brillo que al color.
- **MP3, AAC, Opus** (audio): elimina sonidos que quedan tapados por otros más fuertes o que están fuera de lo que oímos bien.
- **H.264, H.265, AV1** (video): además de comprimir cada cuadro, guarda **solo lo que cambia** de un cuadro al siguiente. Si en una escena solo se mueve una persona y el fondo queda igual, el fondo no se vuelve a enviar (lección 16.2).

## El precio de comprimir mucho
Cuanto más se comprime con pérdida, más se notan los **artefactos**: cuadritos en las fotos, sonido metálico en la música o imágenes borrosas en el video. Las plataformas eligen un equilibrio entre **calidad** y **tamaño**, y muchas veces lo ajustan según tu conexión (streaming adaptativo, lección 16.3).

## Comprimir lo ya comprimido
Si metes un video o una foto JPG en un ZIP, **casi no se reduce**: la información ya no tiene repeticiones que aprovechar. Y si reenvías una foto muchas veces por redes sociales, cada plataforma la vuelve a comprimir con pérdida y la calidad empeora poco a poco.

| | Sin pérdida | Con pérdida |
|---|---|---|
| ¿Se recupera el original exacto? | Sí | No |
| Reducción típica | 2 a 3 veces | 10 a 100 veces |
| Ejemplos | ZIP, PNG, FLAC | JPG, MP3, H.264 |
| Úsalo para | Documentos, programas, capturas | Fotos, música, video |`,
      ej: { tit: "Cuánto ahorra el MP3", txt: `Audio de CD sin comprimir: 1 411 kbps (lección 3.3). Un MP3 de buena calidad usa 128 a 320 kbps.
- Con 128 kbps: 1 411 ÷ 128 ≈ **11 veces más pequeño**.
- Una canción de 3 minutos: sin comprimir ≈ 31,8 MB; en MP3 a 128 kbps ≈ **2,9 MB**.

Por eso la música en streaming usa muy pocos datos comparada con el video.` },
      vida: "Si una app de mensajería te deja enviar fotos «en calidad original» o como «documento», es para evitar la compresión con pérdida que aplica de forma automática.",
      err: ["Pensar que comprimir siempre pierde calidad: ZIP y PNG no pierden nada.", "Creer que puedes «descomprimir» una foto JPG para recuperar los detalles perdidos.", "Meter fotos o videos en un ZIP esperando que ocupen mucho menos."],
      ejer: [["¿Qué formato usarías para enviar un documento de contrato? ¿Y para una foto de vacaciones?", "Para el contrato, uno sin pérdida (PDF o ZIP); para la foto, JPG está bien."], ["¿Por qué el video se comprime tanto?", "Porque además de comprimir cada cuadro, solo guarda lo que cambia entre un cuadro y el siguiente."], ["¿Qué son los artefactos de compresión?", "Defectos visibles o audibles (cuadritos, borrosidad, sonido metálico) por comprimir demasiado con pérdida."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de compresión permite recuperar el archivo original exacto?", o: ["Con pérdida", "Sin pérdida", "Ninguna", "Solo la de video"], c: 1, e: "La compresión sin pérdida (ZIP, PNG, FLAC) recupera cada bit." },
        { t: "om", p: "¿Cuál de estos formatos es de audio con pérdida?", o: ["FLAC", "MP3", "ZIP", "PNG"], c: 1, e: "MP3 elimina sonidos que casi no se perciben." },
        { t: "vf", p: "Si comprimes una foto JPG en un ZIP, se reduce a la décima parte.", c: false, e: "El JPG ya está comprimido; el ZIP casi no lo reduce." },
        { t: "om", p: "¿Qué hace especial a la compresión de video?", o: ["Guarda solo lo que cambia entre cuadros", "Convierte el video en texto", "Elimina el sonido", "No usa bits"], c: 0, e: "Aprovecha que muchos cuadros consecutivos son casi iguales." },
        { t: "om", p: "¿Para qué tipo de archivo NO conviene la compresión con pérdida?", o: ["Una foto de paisaje", "Una canción", "Un programa o documento", "Un video de vacaciones"], c: 2, e: "Un programa o documento debe quedar exactamente igual." }
      ],
      res: ["Comprimir es usar menos bits para la misma información.", "Sin pérdida (ZIP, PNG, FLAC): se recupera todo.", "Con pérdida (JPG, MP3, H.264): se descarta lo que casi no se percibe.", "El video guarda solo lo que cambia entre cuadros.", "Comprimir demasiado produce artefactos."]
    },
    {
      id: "3-5", e: true, t: "Ancho de banda: Mbps no es MB/s", d: "Bits por segundo, dividir entre 8, subida y bajada.", min: 40,
      preg: "Contrataste 100 «megas», pero al descargar un juego la barra dice 11 MB/s. ¿Te están robando?",
      obj: ["Definir ancho de banda y sus unidades.", "Convertir entre Mbps y MB/s.", "Calcular tiempos de descarga y distinguir subida de bajada."],
      txt: `El **ancho de banda** es la **cantidad máxima de datos que una conexión puede transmitir cada segundo**. Popularmente se le llama «velocidad» o «megas», aunque no mide qué tan rápido viaja cada dato, sino **cuántos caben** a la vez (como el número de carriles de una carretera).

## Las unidades
Se mide en **bits por segundo**:
- **kbps** (kilobits por segundo) = 1 000 bits/s
- **Mbps** (megabits por segundo) = 1 000 000 bits/s
- **Gbps** (gigabits por segundo) = 1 000 Mbps

Los planes de internet se venden en **Mbps** (megabits), pero los programas de descarga suelen mostrar **MB/s** (megabytes por segundo). Como **1 byte = 8 bits**:

> **MB/s = Mbps ÷ 8**

Así, un plan de **100 Mbps** baja como máximo **12,5 MB/s**. En la práctica verás algo menos (10–12 MB/s), porque parte de la capacidad se usa en encabezados de los paquetes, reenvíos y otros aparatos de la casa. Así que los 11 MB/s del ejemplo **son normales**.

## Calcular el tiempo de descarga
> **tiempo = tamaño en bits ÷ velocidad en bits por segundo**

Pasos: convierte el tamaño a megabits (MB × 8) y divide entre los Mbps.

## Bajada y subida
- **Bajada** (*download*): lo que recibes (ver videos, abrir páginas, descargar).
- **Subida** (*upload*): lo que envías (videollamadas, subir fotos a la nube, transmitir en vivo).

Muchos planes son **asimétricos**: por ejemplo, 100 Mbps de bajada y 10 de subida. La fibra óptica suele ofrecer planes **simétricos** (igual en ambos sentidos), útiles para trabajar desde casa o respaldar en la nube.

## El ancho de banda se comparte
Los Mbps contratados se reparten entre **todos** los aparatos y personas que usan la conexión al mismo tiempo. Si en tu casa alguien ve una película en 4K (25 Mbps) y otra persona descarga un juego, tu videollamada tendrá menos. Lo verás con la herramienta [Ancho de banda que necesita tu casa](#/herramienta/H6) en el módulo 8.`,
      ej: { tit: "Una película de 4 GB con 100 Mbps", txt: `1. Tamaño en megabits: 4 GB = 4 000 MB → 4 000 × 8 = **32 000 Mb**.
2. Tiempo ideal: 32 000 ÷ 100 = **320 s** = **5 min 20 s**.
3. Con una eficiencia real del 90 %: 32 000 ÷ 90 ≈ 356 s ≈ **5 min 56 s**.

Con 20 Mbps tardaría 26 min 40 s; con 500 Mbps, poco más de 1 minuto. Comprueba con la herramienta de abajo.` },
      herr: ["H2", "H1"],
      vida: "Revisa tu contrato o tu recibo: ¿cuántos Mbps de bajada y de subida tienes? Divide la bajada entre 8 para saber cuántos MB por segundo puedes esperar como máximo.",
      err: ["Confundir Mbps con MB/s y creer que el proveedor da 8 veces menos de lo prometido.", "Olvidar la velocidad de subida: es clave para videollamadas y respaldos.", "Pensar que «más megas» siempre arregla todo: si el wifi llega débil o el servidor está lejos, no basta (lecciones 3.6 y 8.5)."],
      ejer: [["¿Cuántos MB/s son 40 Mbps?", "40 ÷ 8 = 5 MB/s."], ["¿Cuánto tarda en subir un video de 600 MB con 10 Mbps de subida?", "600 × 8 = 4 800 Mb; 4 800 ÷ 10 = 480 s = 8 minutos."], ["Tu plan es de 50 Mbps y dos personas ven video HD (5 Mbps cada una). ¿Cuánto queda aproximadamente?", "50 − 10 = 40 Mbps para lo demás."]],
      quiz: [
        { t: "num", p: "¿Cuántos MB/s como máximo baja una conexión de 80 Mbps?", r: 10, e: "80 ÷ 8 = 10 MB/s." },
        { t: "om", p: "¿Qué mide el ancho de banda?", o: ["Qué tan lejos llega el wifi", "Cuántos datos se pueden transmitir por segundo", "Cuánto tarda un dato en llegar", "Cuántos aparatos hay en la red"], c: 1, e: "Es la capacidad: bits por segundo." },
        { t: "om", p: "¿Qué velocidad importa más para subir fotos a la nube?", o: ["La de bajada", "La de subida", "Ninguna", "La del celular de otra persona"], c: 1, e: "Subir es enviar: depende de la velocidad de subida." },
        { t: "vf", p: "Si contratas 100 Mbps y descargas a 11 MB/s, tu proveedor te está dando mucho menos de lo prometido.", c: false, e: "11 MB/s son 88 Mbps: es lo normal por las pérdidas de la red." },
        { t: "num", p: "¿Cuántos segundos tarda en bajar un archivo de 500 MB con 100 Mbps (caso ideal)?", r: 40, e: "500 × 8 = 4 000 Mb; 4 000 ÷ 100 = 40 s." }
      ],
      res: ["Ancho de banda = datos por segundo; se mide en Mbps.", "MB/s = Mbps ÷ 8.", "Tiempo = tamaño en bits ÷ velocidad.", "Bajada y subida son distintas; la fibra suele ser simétrica.", "El ancho de banda se reparte entre todos los aparatos."]
    },
    {
      id: "3-6", e: true, t: "Latencia, ping y jitter", d: "Tiempo de ida y vuelta y por qué importa en juegos y videollamadas.", min: 35,
      preg: "Tienes 500 Mbps y aun así, en el juego en línea, tu personaje reacciona tarde. ¿Qué está pasando?",
      obj: ["Definir latencia, ping y jitter.", "Distinguir latencia de ancho de banda.", "Identificar qué actividades dependen más de la latencia."],
      txt: `Si el ancho de banda es **cuántos carriles** tiene la carretera, la **latencia** es **cuánto tarda el viaje** de un auto de un punto a otro. Son cosas distintas: una carretera de diez carriles muy larga sigue tardando mucho.

## Las definiciones
- **Latencia:** el tiempo que tarda un dato en llegar de un punto a otro. Se mide en **milisegundos (ms)**.
- **Ping:** una prueba que envía un mensaje pequeño y mide cuánto tarda en **ir y volver** (tiempo de ida y vuelta, o RTT). En la práctica, cuando alguien dice «tengo 30 de ping», se refiere a 30 ms de ida y vuelta.
- **Jitter (variación):** qué tanto **cambia** la latencia de un paquete a otro. Si un paquete tarda 20 ms y el siguiente 90 ms, el jitter es alto y el audio o el video se entrecortan.

## ¿De dónde viene la latencia?
1. **La distancia:** ni la luz es instantánea. En la fibra viaja a unos 200 000 km/s; 10 000 km toman como mínimo 50 ms de ida (lección 7.1 y herramienta H5).
2. **Cada router** del camino tarda un poco en procesar el paquete.
3. **Las colas:** si un router está saturado, los paquetes esperan su turno.
4. **El último tramo:** el wifi y las redes móviles agregan algunos milisegundos; el wifi congestionado, muchos más.

## ¿Cuándo importa?
| Actividad | Importa más… | Latencia cómoda |
|---|---|---|
| Descargar un archivo grande | el ancho de banda | casi cualquiera |
| Ver una serie | el ancho de banda (hay búfer) | casi cualquiera |
| Videollamada | latencia y jitter | menos de 150 ms |
| Juego en línea competitivo | latencia | menos de 50 ms |
| Controlar algo a distancia (cirugía, robots) | latencia | pocos ms |

## Cómo bajar la latencia
- Conectar por **cable** en lugar de wifi, o acercarse al router.
- Elegir servidores de juego **cercanos**.
- Evitar que otros aparatos saturen la conexión (descargas grandes).
- Las empresas ponen servidores cerca de los usuarios (CDN, lección 7.8).

> Más megas no bajan el ping. Si tu problema es el retraso, el remedio es otro.`,
      ej: { tit: "Leer una prueba de ping", txt: `Una prueba muestra: *Bajada 300 Mbps · Subida 150 Mbps · Ping 12 ms · Jitter 2 ms.* Excelente para todo.

Otra: *Bajada 300 Mbps · Ping 640 ms · Jitter 40 ms.* Mucho ancho de banda, pero una latencia altísima: típico de un satélite **geoestacionario** (lección 26.1). Sirve para ver series, pero no para jugar en línea ni para videollamadas fluidas.` },
      sim: "S3",
      vida: "En una videollamada, si las personas se interrumpen sin querer porque la voz llega con retraso, el problema es la latencia, no los megas.",
      err: ["Creer que más ancho de banda baja el ping.", "Confundir ping con velocidad de descarga.", "Pensar que la latencia se puede bajar a cero: la distancia impone un mínimo físico."],
      ejer: [["¿Qué diferencia hay entre latencia y ancho de banda?", "La latencia es cuánto tarda un dato en llegar; el ancho de banda, cuántos datos caben por segundo."], ["¿Qué es el jitter y qué provoca?", "La variación de la latencia entre paquetes; provoca cortes en audio y video en tiempo real."], ["Para un juego en línea, ¿qué es mejor: 50 Mbps con 15 ms o 500 Mbps con 120 ms?", "50 Mbps con 15 ms: los juegos necesitan poca latencia y poco ancho de banda."]],
      quiz: [
        { t: "om", p: "¿En qué unidad se mide la latencia?", o: ["Mbps", "Milisegundos", "Gigabytes", "Píxeles"], c: 1, e: "Es un tiempo: milisegundos." },
        { t: "om", p: "¿Qué mide el ping?", o: ["La velocidad de descarga", "El tiempo de ida y vuelta de un mensaje pequeño", "El número de aparatos", "La memoria del celular"], c: 1, e: "Es el tiempo de ida y vuelta (RTT)." },
        { t: "vf", p: "Contratar más megas siempre baja el ping.", c: false, e: "El ping depende de la distancia, los routers y las colas, no de los megas." },
        { t: "om", p: "¿Qué actividad sufre más con una latencia alta?", o: ["Descargar una película", "Un juego en línea competitivo", "Leer un correo", "Subir una foto"], c: 1, e: "Los juegos necesitan respuesta inmediata." },
        { t: "om", p: "Si el audio de tu videollamada se entrecorta aunque el promedio de ping es bajo, probablemente hay…", o: ["mucho jitter", "poco almacenamiento", "un virus", "demasiada subida"], c: 0, e: "El jitter (variación de la latencia) entrecorta el audio y el video." }
      ],
      res: ["Latencia = tiempo de viaje; se mide en ms.", "Ping = ida y vuelta; jitter = variación de la latencia.", "Viene de la distancia, los routers, las colas y el último tramo.", "Juegos y videollamadas dependen de la latencia; descargas, del ancho de banda.", "Más megas no bajan el ping."]
    },
    {
      id: "3-7", t: "Señales: cobre, luz y ondas de radio", d: "Cómo se representan los bits en cada medio; ruido y errores.", min: 35,
      preg: "Un cable de cobre, una fibra de vidrio y el aire son tan distintos… ¿cómo llevan todos los mismos ceros y unos?",
      obj: ["Describir cómo se transmiten bits por cobre, fibra y radio.", "Comparar ventajas y límites de cada medio.", "Explicar qué es el ruido y cómo se detectan errores."],
      txt: `Un bit es una idea; para viajar necesita un **medio físico** y una forma de **señal**. Al proceso de convertir bits en señal se le llama **modulación**, y el aparato que lo hace en tu casa se llama **módem** (de *modulador-demodulador*).

## Por cobre: electricidad
En los cables de cobre (el cable de red Ethernet, la línea telefónica, el cable coaxial de la tele) los bits viajan como **cambios de voltaje**. Formas sencillas: voltaje alto = 1, bajo = 0; formas avanzadas combinan varios niveles y frecuencias para enviar varios bits a la vez.
- **Ventajas:** barato, fácil de instalar, ya existía en muchas casas.
- **Límites:** la señal se **debilita** con la distancia y le afectan las **interferencias** eléctricas. Por eso el ADSL por línea telefónica pierde velocidad si vives lejos de la central (lección 7.7).

## Por fibra óptica: luz
En la fibra, un láser envía **pulsos de luz** por un hilo de vidrio: luz = 1, oscuridad = 0 (y técnicas más avanzadas con intensidad, fase y varios colores a la vez).
- **Ventajas:** muchísimo ancho de banda, poca pérdida (decenas de kilómetros sin amplificar) y no le afectan las interferencias eléctricas.
- **Límites:** instalarla cuesta más y el vidrio no tolera curvas bruscas (M7).

## Por el aire: ondas de radio
El wifi, el Bluetooth y las redes celulares usan **ondas electromagnéticas**. Los bits se codifican cambiando la **amplitud**, la **frecuencia** o la **fase** de la onda.
- **Ventajas:** movilidad, sin cables.
- **Límites:** las ondas se **comparten** con todos los aparatos cercanos, las paredes las atenúan y hay interferencias (M8 y M9).

| Medio | Señal | Alcance sin repetir | Interferencias |
|---|---|---|---|
| Cobre | voltaje | cientos de metros a pocos km | sí |
| Fibra | luz | decenas a cientos de km | casi ninguna |
| Radio | ondas electromagnéticas | metros a kilómetros | muchas |

## Ruido y errores
Ningún medio es perfecto: el **ruido** puede cambiar un 0 por un 1. Para detectarlo, los datos llevan **códigos de verificación**: números calculados a partir del contenido. Si al llegar el cálculo no coincide, el paquete está dañado y se descarta o se pide de nuevo (lección 5.3). Algunas técnicas incluso **corrigen** errores sin pedir reenvío, agregando información redundante.`,
      dentro: `La capacidad máxima de un canal depende de su **ancho de banda en hercios** y de la **relación señal/ruido**, según el teorema de **Shannon** (1948): C = B · log₂(1 + S/N). Por eso hay dos caminos para ir más rápido: usar más espectro (más hercios) o mejorar la señal frente al ruido. El wifi y el 5G combinan modulaciones como **QAM**, que envían varios bits por símbolo (por ejemplo, 1024-QAM envía 10 bits a la vez), pero solo funcionan cuando la señal es muy limpia.`,
      ej: { tit: "Paridad: el verificador más sencillo", txt: `Quieres enviar \`1011001\`. Cuentas los unos: hay 4 (par). Agregas un bit de **paridad** 0 para que el total siga siendo par: envías \`10110010\`.

Si en el camino un bit cambia y llega \`10010010\`, el receptor cuenta 3 unos (impar) y sabe que hubo un error. Es una idea simple; las redes usan versiones mucho más potentes (como CRC).` },
      vida: "Si tu internet por cable telefónico va lento y vives lejos de la central, no es tu imaginación: el cobre pierde señal con la distancia. La fibra no tiene ese problema en distancias de una ciudad.",
      err: ["Pensar que por la fibra viaja electricidad: viaja luz.", "Creer que el wifi es «otro internet»: es solo el medio del último tramo.", "Pensar que los errores de transmisión son raros: ocurren constantemente y los protocolos los corrigen sin que lo notes."],
      ejer: [["¿Qué significa módem?", "Modulador-demodulador: convierte bits en señal y señal en bits."], ["Da una ventaja de la fibra frente al cobre.", "Mucho más ancho de banda, menos pérdida con la distancia y sin interferencias eléctricas."], ["Agrega un bit de paridad par a 1100101.", "Tiene 4 unos (par) → se agrega 0: 11001010."]],
      quiz: [
        { t: "om", p: "¿Qué viaja por una fibra óptica?", o: ["Corriente eléctrica", "Pulsos de luz", "Sonido", "Agua"], c: 1, e: "Un láser envía pulsos de luz por el vidrio." },
        { t: "om", p: "¿Qué medio sufre más interferencias?", o: ["Fibra óptica", "Ondas de radio", "Ninguno", "Todos igual"], c: 1, e: "Las ondas de radio se comparten y se atenúan con paredes y otros aparatos." },
        { t: "om", p: "¿Qué hace un módem?", o: ["Guarda archivos", "Convierte bits en señal y viceversa", "Bloquea virus", "Da electricidad"], c: 1, e: "Modula y demodula la señal." },
        { t: "vf", p: "Los datos llevan códigos de verificación para detectar errores causados por el ruido.", c: true, e: "Si el cálculo no coincide, el paquete se descarta o se pide de nuevo." },
        { t: "om", p: "¿Por qué el ADSL pierde velocidad lejos de la central telefónica?", o: ["Porque el cobre debilita la señal con la distancia", "Porque hay más personas", "Porque la luz se apaga", "Porque el router es viejo"], c: 0, e: "La atenuación del cobre aumenta con la distancia." }
      ],
      res: ["Los bits viajan como voltaje (cobre), luz (fibra) u ondas de radio.", "Modular es convertir bits en señal; el módem lo hace.", "La fibra tiene más capacidad y no sufre interferencias eléctricas.", "La radio da movilidad pero se comparte y se atenúa.", "Los códigos de verificación detectan (y a veces corrigen) errores."]
    },
    {
      id: "3-8", t: "Mide tu conexión", d: "Interpretar una prueba de velocidad, por qué varía y cuándo reclamar.", min: 30,
      preg: "Haces una prueba de velocidad y sale la mitad de lo contratado. ¿Llamas al proveedor ya o revisas algo antes?",
      obj: ["Interpretar los resultados de una prueba de velocidad.", "Identificar factores que hacen variar la medición.", "Seguir un procedimiento para medir bien antes de reclamar."],
      txt: `Una **prueba de velocidad** es una página o app que descarga y sube datos de prueba a un servidor cercano y mide cuánto tarda. Suele mostrar cuatro números:

| Dato | Qué es | Bueno para uso típico |
|---|---|---|
| **Bajada** | Mbps que recibes | según tu plan |
| **Subida** | Mbps que envías | según tu plan |
| **Ping** | ms de ida y vuelta al servidor de prueba | < 30 ms con cable o fibra |
| **Jitter** | variación del ping | < 10 ms |

## Por qué el resultado varía
1. **El wifi:** es lo más común. A dos paredes del router, o con muchos aparatos, la velocidad puede caer a la mitad o menos. El problema no es tu proveedor sino tu red de casa (M8).
2. **El aparato:** un celular o computadora viejos, o con una tarjeta de red lenta, no alcanzan la velocidad del plan.
3. **Otros usos:** alguien viendo video o una actualización descargándose en otro aparato.
4. **La hora:** en las noches, cuando todos usan internet, la red del proveedor puede congestionarse.
5. **El servidor de prueba:** si está lejos o saturado, mide menos.

## Cómo medir bien (procedimiento)
1. Conecta una computadora **por cable** directamente al router (si no puedes, ponte junto al router).
2. **Cierra** otras apps y pausa descargas en todos los aparatos.
3. Haz **tres mediciones** en distintos horarios (mañana, tarde y noche) y anótalas.
4. Compara con lo contratado: es normal obtener entre el 80 y el 95 % de la velocidad.
5. Si **por cable** obtienes mucho menos de forma repetida, reinicia el módem/router y vuelve a medir.

## Cuándo reclamar
Si por cable y en varias mediciones obtienes bastante menos de lo contratado, **reclama** a tu proveedor con tus anotaciones (fecha, hora, resultados). En muchos países hay una autoridad de telecomunicaciones o de protección al consumidor que recibe quejas si el proveedor no lo resuelve (por ejemplo, la Profeco en México).

?> En algunos planes se promete una velocidad «hasta» cierto valor y otra «mínima garantizada»: revisa tu contrato.

## Medir sin reclamar
Medir también sirve para **mejorar tu red**: si por cable va bien pero por wifi va mal en tu cuarto, ya sabes que la solución está en la ubicación del router, un cable o un sistema en malla (lecciones 8.5 y 8.6).`,
      ej: { tit: "Tres mediciones, un diagnóstico", txt: `| Lugar y conexión | Bajada | Ping |
|---|---|---|
| Junto al router, por cable | 93 Mbps | 9 ms |
| Sala, wifi 5 GHz | 81 Mbps | 14 ms |
| Recámara del fondo, wifi | 18 Mbps | 45 ms |

Plan contratado: 100 Mbps. **Diagnóstico:** el proveedor cumple (93 % por cable). El problema es la **cobertura del wifi** en la recámara. Solución: mover el router a un lugar central o agregar un punto de acceso (M8).` },
      herr: "H2",
      vida: "Haz tu propia tabla de tres mediciones en casa (actividad del módulo). Guárdala: la usarás en el módulo 8.",
      err: ["Medir por wifi lejos del router y culpar al proveedor.", "Hacer una sola medición y sacar conclusiones.", "Olvidar que otros aparatos usando la red bajan el resultado."],
      ejer: [["¿Por qué conviene medir por cable?", "Porque así se elimina el efecto del wifi y se mide lo que realmente entrega el proveedor."], ["Contrataste 50 Mbps y por cable mides 44 Mbps. ¿Es razonable?", "Sí: es el 88 %, dentro de lo normal (80–95 %)."], ["Por cable mides 95 Mbps y en tu cuarto por wifi 20 Mbps. ¿Dónde está el problema?", "En la cobertura del wifi de tu casa, no en el proveedor."]],
      quiz: [
        { t: "om", p: "¿Cuál es la causa más común de que una prueba de velocidad salga baja en casa?", o: ["El wifi débil o saturado", "Que el internet está apagado", "Que el servidor está en la Luna", "Que la pantalla es pequeña"], c: 0, e: "El wifi es el cuello de botella más frecuente." },
        { t: "om", p: "Para comprobar si tu proveedor cumple, ¿cómo conviene medir?", o: ["Por wifi desde la calle", "Por cable, junto al router, varias veces", "Una sola vez en la noche", "Con muchos videos abiertos"], c: 1, e: "Por cable y en varios horarios." },
        { t: "num", p: "Contrataste 200 Mbps. ¿Cuántos Mbps es el 90 % (un resultado normal)?", r: 180, e: "200 × 0,9 = 180 Mbps." },
        { t: "vf", p: "La velocidad puede bajar en las noches porque más personas usan la red del proveedor.", c: true, e: "Es la congestión en horas pico." },
        { t: "om", p: "¿Qué debes guardar antes de reclamar?", o: ["Nada", "Fecha, hora y resultados de varias mediciones por cable", "Solo una captura por wifi", "La contraseña del router"], c: 1, e: "Las anotaciones respaldan tu reclamo." }
      ],
      res: ["Una prueba mide bajada, subida, ping y jitter.", "El wifi, el aparato, otros usos y la hora cambian el resultado.", "Mide por cable, junto al router, varias veces.", "Lo normal es obtener 80–95 % de lo contratado.", "Si no cumple de forma repetida, reclama con tus registros."]
    }
  ]
});
