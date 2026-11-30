// M2. La información: sistema binario, bits y bytes
registrarModulo({
  id: "m2", n: 2, nivel: 1, titulo: "La información: sistema binario, bits y bytes", quizMin: 30, quizN: 20,
  objetivo: "Convertir entre decimal, binario y hexadecimal y explicar cómo se guardan textos, imágenes, sonido y video con bits y bytes.",
  clave: "binario bit byte hexadecimal ascii unicode utf8 pixel rgb muestreo compresion kb mb gb tb kib gib",
  actividades: ["Escribir tu nombre en binario usando el simulador [Texto a binario](#/simulacion/S2) y comprobar cuántos bytes ocupa.", "Mezclar tu color favorito en el [mezclador RGB](#/simulacion/S3) y anotar su código hexadecimal.", "Calcular con la [calculadora C5](#/calculadora/C5) cuánto pesa una foto de tu celular sin comprimir y compararlo con lo que ocupa realmente."],
  ejemplos: ["La letra «A» es el número 65, que en binario es 01000001.", "Una foto de 12 megapíxeles sin comprimir ocupa 12 000 000 × 3 = 36 000 000 bytes (36 MB); en JPG, unos 3 a 5 MB."],
  sims: ["S1", "S2", "S3", "S18"], calcs: ["C1", "C5"], gen: ["dec2bin", "bin2dec", "hex2dec", "dec2hex", "combinaciones", "bytesBits", "gib", "imagen"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min). Incluye conversiones a binario y hexadecimal con números distintos en cada intento. Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Cuántos valores distintos puede guardar un byte?", o: ["256", "8", "255", "1024"], c: 0, e: "Con 8 bits hay 2⁸ = 256 combinaciones: del 0 al 255.", lec: "2-4" },
    { t: "om", p: "¿Qué color es #00FF00 en código hexadecimal?", o: ["Verde", "Rojo", "Azul", "Negro"], c: 0, e: "Rojo 00, verde FF (255) y azul 00: verde puro.", lec: "2-5" },
    { t: "vf", p: "Un archivo ZIP pierde parte de la información al comprimir.", c: false, e: "ZIP es compresión sin pérdida: al descomprimir recuperas todo exactamente.", lec: "2-9" },
    { t: "om", p: "¿Por qué un emoji puede ocupar 4 bytes en UTF-8?", o: ["Porque su número en Unicode es muy grande", "Porque es una imagen JPG", "Porque tiene color", "Porque los emojis no existen en Unicode"], c: 0, e: "UTF-8 usa más bytes para los números de Unicode más altos.", lec: "2-6" }
  ],
  lecciones: [
    {
      id: "2-1", t: "¿Por qué solo 0 y 1?", d: "El apagador: encendido o apagado. La fiabilidad de dos estados.", min: 30,
      preg: "Si las computadoras pueden mostrar millones de colores, ¿por qué dicen que solo entienden ceros y unos?",
      obj: ["Explicar por qué las computadoras usan dos estados.", "Definir qué es un bit.", "Relacionar el 0 y el 1 con fenómenos físicos."],
      txt: `Una computadora está hecha de miles de millones de interruptores diminutos, los transistores. Un interruptor solo tiene **dos posiciones**: encendido o apagado. Igual que el apagador de la luz de tu cuarto.

## El bit
A cada uno de esos dos estados le damos un número: **apagado = 0** y **encendido = 1**. Un dígito que solo puede valer 0 o 1 se llama **[[bit]]** (de *binary digit*, «dígito binario»). Es la unidad más pequeña de información: responde a una sola pregunta de sí o no.

Un solo bit dice poco: «¿la luz está prendida?». Pero con muchos bits juntos podemos representar cualquier cosa. Con 2 bits hay 4 combinaciones (00, 01, 10, 11); con 3 bits, 8; con 8 bits, 256. Cada bit que agregas **duplica** las posibilidades: con n bits hay **2ⁿ** combinaciones.

| Bits | Combinaciones | Alcanza para… |
|---|---|---|
| 1 | 2 | sí o no |
| 2 | 4 | los cuatro palos de la baraja |
| 4 | 16 | un dígito hexadecimal |
| 8 | 256 | una letra |
| 24 | 16 777 216 | un color de pantalla |

## ¿Por qué no usar diez estados, como nuestros dedos?
Se podría intentar que un cable tuviera diez niveles de voltaje para representar del 0 al 9. Pero la electricidad nunca es perfecta: hay ruido, calor y pequeñas variaciones. Distinguir entre 10 niveles muy juntos provocaría errores constantes. En cambio, distinguir entre **«casi nada de voltaje» y «bastante voltaje»** es fácil y muy confiable, incluso si la señal llega un poco deformada.

Imagina que te comunicas con un amigo a lo lejos con una linterna. Distinguir «encendida» o «apagada» es facilísimo; distinguir diez brillos distintos, imposible. Por eso el sistema de dos estados ganó.

## El 0 y el 1 en el mundo físico
El bit es una idea; la computadora lo guarda de muchas formas:

| Dónde | 0 | 1 |
|---|---|---|
| Cable o transistor | voltaje bajo | voltaje alto |
| Memoria RAM | capacitor descargado | capacitor cargado |
| Disco duro | imán hacia un lado | imán hacia el otro |
| CD o DVD | superficie plana | hoyito |
| Fibra óptica | sin luz | pulso de luz |
| Memoria flash (SSD) | celda con poca carga | celda con más carga |

## Todo se convierte en números
Letras, colores, sonidos, videos: todo se traduce a números, y los números se escriben en [[sistema binario|binario]]. En las siguientes lecciones aprenderás a contar en binario y verás cómo se codifica cada tipo de información.

?> [Claude Shannon](#/personajes/shannon) definió en 1948 el bit como la unidad de información. Su idea es la base de todas las telecomunicaciones modernas.`,
      form: [["Combinaciones = 2ⁿ", "Con n bits hay 2ⁿ valores distintos: 8 bits → 256 valores (del 0 al 255)."]],
      fig: "focos", figTxt: "Ocho focos, ocho bits: encendido es 1, apagado es 0.",
      vida: "Un código QR, el código de barras de un producto y la tira magnética de una tarjeta guardan información con dos estados: cuadro negro o blanco, barra o espacio, imán hacia un lado o hacia el otro.",
      ej: { enun: "¿Cuántos bits necesitas para darle un número distinto a cada uno de 30 estudiantes?", pasos: ["Con 4 bits hay 2⁴ = 16 combinaciones: no alcanzan.", "Con 5 bits hay 2⁵ = 32 combinaciones: sí alcanzan para 30.", "Sobran 2 combinaciones sin usar."], res: "Necesitas 5 bits." },
      act: "Abre el simulador de interruptores y enciende un solo bit a la vez. Anota qué número aparece con cada uno: verás la serie 1, 2, 4, 8, 16, 32, 64, 128.", sim: "S1",
      err: ["Creer que la computadora «no entiende» números grandes: los forma con muchos bits.", "Pensar que 0 significa «nada»: es un valor tan válido como el 1.", "Confundir bit con byte: un byte son 8 bits."],
      quiz: [
        { t: "om", p: "¿Qué es un bit?", o: ["Un dígito que vale 0 o 1", "Un grupo de 8 números", "Una pieza del procesador", "Un tipo de archivo"], c: 0, e: "Es la unidad más pequeña de información." },
        { t: "om", p: "¿Por qué las computadoras usan dos estados y no diez?", o: ["Porque dos estados se distinguen con mucha fiabilidad aunque haya ruido", "Porque es más bonito", "Porque no existen diez voltajes", "Porque Babbage lo ordenó"], c: 0, e: "Distinguir alto y bajo es fácil y confiable." },
        { t: "num", p: "¿Cuántas combinaciones hay con 3 bits?", r: 8, tol: 0, e: "2³ = 8: 000, 001, 010, 011, 100, 101, 110, 111." },
        { t: "om", p: "En un disco duro, un bit se guarda como…", o: ["La dirección de un pequeño imán", "Un hoyito", "Un pulso de luz", "Una tarjeta perforada"], c: 0, e: "El cabezal magnetiza zonas del plato hacia un lado o hacia el otro." },
        { t: "vf", p: "Cada bit que agregas duplica el número de combinaciones posibles.", c: true, e: "Con n bits hay 2ⁿ combinaciones." }
      ],
      res: ["Un bit es un dígito binario: 0 o 1.", "Las computadoras usan dos estados porque son fáciles de distinguir y confiables.", "Con n bits hay 2ⁿ combinaciones posibles.", "Los bits se guardan como voltajes, cargas, imanes, hoyitos o pulsos de luz.", "Toda la información se convierte en números escritos en binario."]
    },
    {
      id: "2-2", t: "Contar en binario", d: "Valor posicional y contar con los dedos.", min: 40,
      preg: "¿Sabías que con los dedos de una mano puedes contar hasta 31, y con las dos, hasta 1023?",
      obj: ["Explicar el valor posicional en decimal y en binario.", "Contar del 0 al 15 en binario.", "Leer un número binario de 8 bits."],
      txt: `Para entender el binario, primero hay que mirar con otros ojos el sistema que ya usas: el **[[decimal]]**.

## El valor posicional en decimal
En el número **352**, el 3 no vale 3: vale 300, porque está en la posición de las centenas. Cada posición vale **10 veces más** que la de su derecha:

| Centenas (10²) | Decenas (10¹) | Unidades (10⁰) |
|---|---|---|
| 3 | 5 | 2 |
| 300 | 50 | 2 |

352 = 300 + 50 + 2. Usamos 10 dígitos (0–9) porque contamos en **base 10**, seguramente porque tenemos diez dedos.

## El valor posicional en binario
El binario es igual, pero en **base 2**: solo hay dos dígitos (0 y 1) y cada posición vale **el doble** que la de su derecha:

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |

Para saber qué número es, **suma los valores de las posiciones donde hay un 1**: 32 + 8 + 4 + 1 = **45**. Así que 00101101 en binario es 45 en decimal.

## Contar paso a paso
Contar en binario es como el cuentakilómetros de un auto que solo tuviera 0 y 1: cuando una posición «se llena», vuelve a 0 y se lleva 1 a la siguiente.

| Decimal | Binario | | Decimal | Binario |
|---|---|---|---|---|
| 0 | 0000 | | 8 | 1000 |
| 1 | 0001 | | 9 | 1001 |
| 2 | 0010 | | 10 | 1010 |
| 3 | 0011 | | 11 | 1011 |
| 4 | 0100 | | 12 | 1100 |
| 5 | 0101 | | 13 | 1101 |
| 6 | 0110 | | 14 | 1110 |
| 7 | 0111 | | 15 | 1111 |

Fíjate en los patrones: el último bit alterna 0, 1, 0, 1 (los impares terminan en 1); el penúltimo cambia cada 2; el siguiente, cada 4.

## Contar con los dedos
Asigna a cada dedo de una mano un valor: pulgar 1, índice 2, medio 4, anular 8, meñique 16. Un dedo levantado es 1 y uno doblado es 0. Para formar 13, levanta el meñique… no: levanta **anular (8), medio (4) y pulgar (1)**: 8 + 4 + 1 = 13. Con los cinco dedos levantados llegas a 1 + 2 + 4 + 8 + 16 = **31**. ¡Con dos manos, hasta 1 023!

## Cómo se escribe
Para no confundir 10 (diez) con 10 (dos en binario), a veces se agrega un subíndice o un prefijo: 10₂ o 0b10. En este curso diremos «en binario» cuando haga falta. También es costumbre escribir los números de 8 bits completos, con ceros a la izquierda: 00001101. Los ceros a la izquierda no cambian el valor, igual que 0013 sigue siendo 13.`,
      form: [["Valor decimal = suma de (bit × 2^posición)", "Las posiciones se cuentan desde 0 a la derecha: 128, 64, 32, 16, 8, 4, 2, 1 en un byte."]],
      fig: "focos", figTxt: "Cada posición vale el doble que la de su derecha: 128, 64, 32, 16, 8, 4, 2, 1.",
      vida: "Algunos relojes «binarios» muestran la hora con columnas de lucecitas encendidas y apagadas. Con lo que aprendiste hoy ya podrías leerlos.",
      ej: { enun: "Lee el número binario 10010110.", pasos: ["Escribe los valores de cada posición: 128 64 32 16 8 4 2 1.", "Debajo pon los bits: 1 0 0 1 0 1 1 0.", "Suma los valores donde hay 1: 128 + 16 + 4 + 2."], res: "10010110 = 150." },
      act: "Cuenta con los dedos de una mano del 0 al 31 (pulgar = 1, índice = 2, medio = 4, anular = 8, meñique = 16). Después, en el simulador, forma el número de tu edad.", sim: "S1",
      err: ["Leer el binario de izquierda a derecha con valores 1, 2, 4…: la posición de valor 1 es la de la derecha.", "Sumar todas las posiciones en lugar de solo las que tienen 1.", "Pensar que 10 en binario es diez: es dos."],
      quiz: [
        { t: "num", p: "¿Qué número decimal es 1011 en binario?", r: 11, tol: 0, e: "8 + 2 + 1 = 11." },
        { t: "num", p: "¿Qué número decimal es 00010000 en binario?", r: 16, tol: 0, e: "Solo está encendida la posición de valor 16." },
        { t: "om", p: "En binario, cada posición vale…", o: ["El doble que la de su derecha", "Diez veces la de su derecha", "Lo mismo que todas", "La mitad que la de su derecha"], c: 0, e: "Es base 2: 1, 2, 4, 8, 16…" },
        { t: "txt", p: "Escribe el 6 en binario con 4 bits.", r: "0110", alt: ["110"], e: "6 = 4 + 2 → 0110." },
        { t: "num", p: "Con los 5 dedos de una mano, ¿hasta qué número puedes contar en binario?", r: 31, tol: 0, e: "1 + 2 + 4 + 8 + 16 = 31." }
      ],
      res: ["En decimal cada posición vale 10 veces más; en binario, el doble.", "Los valores de las posiciones de 8 bits son 128, 64, 32, 16, 8, 4, 2 y 1.", "Para leer un binario, suma los valores donde hay un 1.", "Los números impares terminan en 1 en binario.", "Con una mano puedes contar hasta 31 en binario."]
    },
    {
      id: "2-3", t: "Convertir decimal ↔ binario", d: "Restas de potencias y divisiones entre 2, paso a paso.", min: 45,
      preg: "Ya sabes leer un número binario. ¿Cómo escribirías el 200 en binario sin probar al azar?",
      obj: ["Convertir de decimal a binario por restas de potencias.", "Convertir de decimal a binario por divisiones entre 2.", "Comprobar la conversión de regreso a decimal."],
      txt: `Hay dos métodos para pasar de [[decimal]] a [[sistema binario|binario]]. Los dos dan el mismo resultado; usa el que te resulte más cómodo.

## Método 1: restar potencias de 2
Escribe la tabla de posiciones (128, 64, 32, 16, 8, 4, 2, 1). Empieza por la izquierda y pregunta: **«¿cabe esta potencia en lo que me queda?»**. Si cabe, escribe 1 y réstala; si no, escribe 0.

Convertir **200**:

| Potencia | ¿Cabe en lo que queda? | Bit | Queda |
|---|---|---|---|
| 128 | 200 ≥ 128, sí | 1 | 72 |
| 64 | 72 ≥ 64, sí | 1 | 8 |
| 32 | 8 < 32, no | 0 | 8 |
| 16 | no | 0 | 8 |
| 8 | 8 ≥ 8, sí | 1 | 0 |
| 4 | no | 0 | 0 |
| 2 | no | 0 | 0 |
| 1 | no | 0 | 0 |

Resultado: **200 = 11001000**. Es como pagar una cantidad con billetes de 128, 64, 32… usando siempre el billete más grande posible.

## Método 2: dividir entre 2
Divide el número entre 2 y anota el **residuo** (0 o 1). Divide el cociente otra vez entre 2, y así hasta llegar a 0. Luego **lee los residuos de abajo hacia arriba**.

Convertir **13**:

| División | Cociente | Residuo |
|---|---|---|
| 13 ÷ 2 | 6 | 1 |
| 6 ÷ 2 | 3 | 0 |
| 3 ÷ 2 | 1 | 1 |
| 1 ÷ 2 | 0 | 1 |

Leyendo de abajo hacia arriba: **1101**. Comprueba: 8 + 4 + 1 = 13. ✓

¿Por qué funciona? El residuo de dividir entre 2 dice si el número es par (0) o impar (1): ese es el último bit. Al dividir entre 2, todos los bits se recorren un lugar a la derecha, y el siguiente residuo da el siguiente bit.

## Siempre comprueba
Después de convertir, vuelve a decimal sumando las posiciones con 1. Si da el número original, está bien. Es la misma idea de «comprobar» una resta sumando.

## Números más grandes
Con 8 bits llegas hasta 255 (11111111). Para números mayores agregas posiciones: 256, 512, 1 024, 2 048… Por ejemplo, 300 = 256 + 32 + 8 + 4 = **100101100** (9 bits).

?> Truco: un número que es una potencia de 2 (1, 2, 4, 8, 16…) tiene un solo 1 en binario. Y una potencia de 2 menos uno (3, 7, 15, 31, 255) es todo unos: 255 = 11111111.

## ¿Y de binario a decimal?
Ya lo sabes: suma los valores de las posiciones con 1. 01100100 = 64 + 32 + 4 = 100.`,
      form: [["Decimal → binario: dividir entre 2 y leer los residuos de abajo hacia arriba", "También se puede restar la mayor potencia de 2 que quepa, de mayor a menor."], ["Máximo con n bits = 2ⁿ − 1", "Con 8 bits el máximo es 255 (11111111)."]],
      fig: "focos", figTxt: "Para convertir, decide qué focos (potencias de 2) se encienden.",
      vida: "Las direcciones de red usan estas conversiones: la máscara 255.255.255.0 que verás en la configuración de tu wifi es, en binario, 24 unos seguidos de 8 ceros (módulo 13).",
      ej: { enun: "Convierte 77 a binario con los dos métodos.", pasos: ["Restas: 77 − 64 = 13 (1); 32 no (0); 16 no (0); 13 − 8 = 5 (1); 5 − 4 = 1 (1); 2 no (0); 1 − 1 = 0 (1) → 01001101.", "Divisiones: 77 ÷ 2 = 38 r1; 38 ÷ 2 = 19 r0; 19 ÷ 2 = 9 r1; 9 ÷ 2 = 4 r1; 4 ÷ 2 = 2 r0; 2 ÷ 2 = 1 r0; 1 ÷ 2 = 0 r1.", "Residuos de abajo hacia arriba: 1001101.", "Comprobación: 64 + 8 + 4 + 1 = 77."], res: "77 = 1001101 (01001101 con 8 bits)." },
      act: "Convierte a binario tu edad, el día de tu cumpleaños y el número 100 con los dos métodos. Comprueba cada resultado en el simulador de interruptores.", sim: "S1",
      err: ["Leer los residuos de arriba hacia abajo: se leen de abajo hacia arriba.", "Olvidar escribir los ceros de las potencias que no caben.", "No comprobar el resultado volviendo a decimal."],
      quiz: [
        { t: "txt", p: "Escribe 10 en binario.", r: "1010", e: "10 = 8 + 2 → 1010." },
        { t: "txt", p: "Escribe 255 en binario.", r: "11111111", e: "255 = 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1: ocho unos." },
        { t: "om", p: "En el método de divisiones, los residuos se leen…", o: ["De abajo hacia arriba", "De arriba hacia abajo", "En cualquier orden", "Solo el primero"], c: 0, e: "El último residuo es el bit de mayor valor." },
        { t: "num", p: "¿Qué número es 01100100 en decimal?", r: 100, tol: 0, e: "64 + 32 + 4 = 100." },
        { t: "vf", p: "Un número que es potencia de 2 tiene un solo 1 en binario.", c: true, e: "Por ejemplo, 16 = 10000 y 64 = 1000000." }
      ],
      res: ["Método de restas: recorre las potencias de 2 de mayor a menor y resta las que caben.", "Método de divisiones: divide entre 2 y lee los residuos de abajo hacia arriba.", "El residuo de dividir entre 2 indica si el número es par o impar.", "Siempre comprueba volviendo a decimal.", "Con 8 bits llegas hasta 255; para más, agrega posiciones de 256, 512…"]
    },
    {
      id: "2-4", t: "Bits, bytes y sus múltiplos", d: "KB, MB, GB, TB; KB frente a KiB: por qué tu USB de 64 GB marca unos 59.", min: 40,
      preg: "Compraste una memoria USB de 64 GB y tu computadora dice que tiene 59,6 GB. ¿Te engañaron?",
      obj: ["Usar las unidades byte, KB, MB, GB y TB.", "Explicar la diferencia entre unidades decimales y binarias.", "Calcular cuánto espacio mostrará el sistema para un disco."],
      txt: `Un bit es muy poca información, así que casi siempre trabajamos con grupos de 8 bits: el **[[byte]]**. Un byte puede guardar 256 valores distintos (del 0 al 255), suficiente para una letra.

## Los múltiplos
| Unidad | Símbolo | Equivale a | Ejemplo aproximado |
|---|---|---|---|
| byte | B | 8 bits | una letra |
| kilobyte | KB | 1 000 bytes | un párrafo de texto |
| megabyte | MB | 1 000 KB | una canción en MP3 (3–5 MB) |
| gigabyte | GB | 1 000 MB | una película (1–4 GB) |
| terabyte | TB | 1 000 GB | unas 250 000 fotos |
| petabyte | PB | 1 000 TB | los datos de un centro de datos |

?> Cuidado con la **b** minúscula: **Mb** (megabit) no es lo mismo que **MB** (megabyte). Las velocidades de internet se dan en megabits por segundo (Mbps); un megabyte son 8 megabits (lección 13.10).

## El problema del 1 000 y el 1 024
Las computadoras cuentan en binario, y las potencias de 2 más cercanas a 1 000 son 2¹⁰ = **1 024**. Por eso durante mucho tiempo se usó «1 KB = 1 024 bytes». Para acabar con la confusión se crearon unidades binarias con nombre propio:

| Decimal (fabricantes) | Binario | Diferencia |
|---|---|---|
| 1 KB = 1 000 bytes | 1 KiB (kibibyte) = 1 024 bytes | 2,4 % |
| 1 MB = 1 000 000 bytes | 1 MiB = 1 048 576 bytes | 4,9 % |
| 1 GB = 1 000 000 000 bytes | 1 [[GiB]] = 1 073 741 824 bytes | 7,4 % |
| 1 TB = 10¹² bytes | 1 TiB = 1 099 511 627 776 bytes | 10 % |

Los fabricantes de discos y memorias usan las **unidades decimales** (1 GB = mil millones de bytes). Windows, en cambio, cuenta en **unidades binarias**, pero escribe «GB» en lugar de «GiB». De ahí el «misterio».

## Tu USB de 64 GB
64 GB = 64 000 000 000 bytes. Dividido entre 1 073 741 824 (un GiB) da **59,6**. Windows muestra «59,6 GB», pero son 59,6 GiB: **exactamente la misma cantidad de bytes**. No te robaron nada. Un disco de 1 TB aparece como unos 931 «GB».

Además, el sistema de archivos ocupa un poquito de espacio y algunos equipos reservan una parte para el sistema operativo, así que el espacio libre real es algo menor.

## ¿Cuánto ocupa cada cosa?
| Archivo | Tamaño típico |
|---|---|
| Mensaje de texto | 100 bytes |
| Documento de texto de 10 páginas | 50–200 KB |
| Foto de celular (JPG) | 2–6 MB |
| Canción MP3 | 3–5 MB |
| Película en alta definición | 2–8 GB |
| Videojuego moderno | 50–150 GB |
| Sistema operativo | 15–40 GB |`,
      form: [["1 byte = 8 bits", "Bits = bytes × 8; bytes = bits ÷ 8."], ["1 KB = 1 000 bytes · 1 MB = 1 000 KB · 1 GB = 1 000 MB · 1 TB = 1 000 GB", "Unidades decimales: las que usan los fabricantes."], ["1 KiB = 1 024 bytes · 1 MiB = 1 024 KiB · 1 GiB = 1 073 741 824 bytes", "Unidades binarias: GiB = bytes ÷ 1 073 741 824. Por eso 1 TB ≈ 931 GiB."]],
      fig: "unidades", figTxt: "Cada unidad es mil veces la anterior (en las unidades decimales).",
      vida: "Antes de comprar un celular con 64 GB, recuerda que el sistema operativo y las apps de fábrica pueden ocupar 15 GB o más. El espacio libre para tus fotos será bastante menor que lo anunciado.",
      ej: { enun: "¿Cuántos «GB» mostrará Windows para un disco de 500 GB?", pasos: ["500 GB = 500 × 1 000 000 000 = 500 000 000 000 bytes.", "Un GiB = 1 073 741 824 bytes.", "500 000 000 000 ÷ 1 073 741 824 ≈ 465,7."], res: "Windows mostrará unos 465 «GB» (en realidad, GiB)." },
      act: "Abre las propiedades de tu disco o tu memoria USB y anota la capacidad que muestra. Compárala con la anunciada usando la calculadora.", calc: "C1",
      err: ["Confundir Mb (megabits) con MB (megabytes).", "Pensar que el disco «trae menos» de lo anunciado: es otra forma de contar.", "Creer que 1 KB son siempre 1 024 bytes: con la norma actual, 1 KB = 1 000 bytes y 1 KiB = 1 024."],
      quiz: [
        { t: "num", p: "¿Cuántos bits hay en 4 bytes?", r: 32, tol: 0, e: "4 × 8 = 32 bits." },
        { t: "om", p: "¿Cuántos bytes tiene 1 KiB?", o: ["1 024", "1 000", "8", "100"], c: 0, e: "1 KiB = 2¹⁰ = 1 024 bytes." },
        { t: "om", p: "¿Por qué un disco de 1 TB aparece como unos 931 GB?", o: ["El sistema cuenta en unidades binarias (GiB)", "El fabricante miente", "El disco está dañado", "Hay un virus"], c: 0, e: "Son los mismos bytes contados de otra forma." },
        { t: "om", p: "¿Qué unidad es mayor?", o: ["1 TB", "1 GB", "1 MB", "1 KB"], c: 0, e: "1 TB = 1 000 GB." },
        { t: "vf", p: "1 Mb (megabit) y 1 MB (megabyte) son la misma cantidad.", c: false, e: "1 MB = 8 Mb." }
      ],
      res: ["Un byte son 8 bits y guarda 256 valores.", "KB, MB, GB y TB: cada uno es mil veces el anterior (unidades decimales).", "Las unidades binarias (KiB, MiB, GiB) usan 1 024 en lugar de 1 000.", "Los fabricantes usan decimales y Windows binarias: por eso 1 TB se ve como 931 GB.", "Mb (megabits) no es lo mismo que MB (megabytes)."]
    },
    {
      id: "2-5", t: "Hexadecimal", d: "El atajo de los programadores; colores web como #FF0000.", min: 35,
      preg: "¿Has visto códigos como #FF5733 al elegir un color? ¿Qué significan esas letras mezcladas con números?",
      obj: ["Contar y convertir en hexadecimal.", "Explicar por qué un dígito hexadecimal equivale a 4 bits.", "Leer un color web."],
      txt: `Escribir binario es largo y fácil de equivocarse: 11010110 10101111 00111100… Por eso los programadores usan un atajo: el sistema **[[hexadecimal]]**, en **base 16**.

## Dieciséis dígitos
Necesitamos 16 símbolos, así que después del 9 se usan letras:

| Decimal | 0–9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|
| Hexadecimal | 0–9 | A | B | C | D | E | F |

Cada posición vale 16 veces la anterior: unidades, «dieciseisavos» (16), 256, 4 096…

## La gran ventaja: 1 dígito = 4 bits
Con 4 bits hay exactamente 16 combinaciones (0000 a 1111), así que **cada dígito hexadecimal representa 4 bits**, y **un byte se escribe con 2 dígitos**:

| Binario | Hex | | Binario | Hex |
|---|---|---|---|---|
| 0000 | 0 | | 1000 | 8 |
| 0001 | 1 | | 1001 | 9 |
| 0010 | 2 | | 1010 | A |
| 0011 | 3 | | 1011 | B |
| 0100 | 4 | | 1100 | C |
| 0101 | 5 | | 1101 | D |
| 0110 | 6 | | 1110 | E |
| 0111 | 7 | | 1111 | F |

Para pasar de binario a hexadecimal, **separa en grupos de 4 bits** y traduce cada grupo: 1101 0110 → D6.

## Convertir hexadecimal a decimal
Multiplica el dígito de la izquierda por 16 y súmale el de la derecha:
- 2F = 2 × 16 + 15 = **47**
- FF = 15 × 16 + 15 = **255**
- A0 = 10 × 16 + 0 = **160**

## De decimal a hexadecimal
Divide entre 16: el cociente es el primer dígito y el residuo el segundo. 200 ÷ 16 = 12 (C) y sobran 8 → **C8**.

## Los colores web
Los colores de las páginas se escriben como **#RRGGBB**: dos dígitos hexadecimales para el rojo, dos para el verde y dos para el azul, cada uno de 00 (nada) a FF (máximo, 255). Lo verás a fondo en la lección 2.7.

| Código | Color |
|---|---|
| #FF0000 | rojo puro |
| #00FF00 | verde puro |
| #0000FF | azul puro |
| #FFFFFF | blanco |
| #000000 | negro |
| #FFFF00 | amarillo (rojo + verde) |

## Dónde más verás hexadecimal
- En las **[[dirección MAC|direcciones MAC]]** de las tarjetas de red: 3C:52:82:A1:7F:0B.
- En los códigos de error de una [[pantalla azul]]: 0x0000007B (el «0x» indica que es hexadecimal).
- En las direcciones de memoria que usan los programadores.`,
      form: [["Hexadecimal a decimal = d₁ × 16 + d₀", "Con A = 10, B = 11, C = 12, D = 13, E = 14 y F = 15. Ejemplo: 2F = 2 × 16 + 15 = 47."], ["1 dígito hexadecimal = 4 bits · 1 byte = 2 dígitos hexadecimales", "Para pasar de binario a hexadecimal, agrupa de 4 en 4 bits desde la derecha."]],
      fig: "focos", figTxt: "Un byte (8 bits) se escribe con dos dígitos hexadecimales: 0100 0001 = 41.",
      vida: "En los programas de dibujo y en las presentaciones puedes escribir un color con su código hexadecimal para usar exactamente el mismo tono en todos lados, por ejemplo el color de tu escuela o tu equipo.",
      ej: { enun: "Convierte el binario 10111110 a hexadecimal y a decimal.", pasos: ["Separa en grupos de 4: 1011 1110.", "1011 = B y 1110 = E → BE.", "BE = 11 × 16 + 14 = 176 + 14 = 190.", "Comprueba en binario: 128 + 32 + 16 + 8 + 4 + 2 = 190."], res: "10111110 = BE = 190." },
      act: "En el simulador, forma el número 255 y luego el 160, y fíjate en su valor hexadecimal. Después busca el código hexadecimal de tu color favorito en un programa de dibujo.", sim: "S1",
      err: ["Pensar que «10» en hexadecimal es diez: es dieciséis.", "Olvidar que A vale 10 y F vale 15.", "Agrupar los bits de izquierda a derecha cuando el número no tiene múltiplo de 4 bits: se agrupa desde la derecha."],
      quiz: [
        { t: "num", p: "¿Cuánto vale en decimal el hexadecimal 1F?", r: 31, tol: 0, e: "1 × 16 + 15 = 31." },
        { t: "om", p: "¿Cuántos bits representa un dígito hexadecimal?", o: ["4", "8", "2", "16"], c: 0, e: "Porque 2⁴ = 16." },
        { t: "om", p: "¿Qué color es #FFFFFF?", o: ["Blanco", "Negro", "Rojo", "Gris"], c: 0, e: "Rojo, verde y azul al máximo: blanco." },
        { t: "txt", p: "Escribe 1010 1100 (binario) en hexadecimal.", r: "AC", e: "1010 = A y 1100 = C." },
        { t: "om", p: "¿Qué valor tiene la letra D en hexadecimal?", o: ["13", "4", "14", "12"], c: 0, e: "A = 10, B = 11, C = 12, D = 13." }
      ],
      res: ["El hexadecimal es base 16, con los dígitos 0–9 y A–F.", "Un dígito hexadecimal equivale a 4 bits; un byte, a 2 dígitos.", "Para convertir binario a hex, agrupa de 4 en 4 desde la derecha.", "Los colores web se escriben #RRGGBB en hexadecimal.", "El hexadecimal aparece en direcciones MAC, errores y memoria."]
    },
    {
      id: "2-6", t: "Cómo se guardan las letras", d: "ASCII, Unicode y UTF-8; acentos, «ñ» y emojis.", min: 35,
      preg: "Cuando escribes «Hola», ¿qué guarda realmente la computadora? ¿Y cuando escribes «ñ» o 😀?",
      obj: ["Explicar cómo se codifican las letras con números.", "Distinguir ASCII, Unicode y UTF-8.", "Explicar por qué a veces aparecen caracteres raros."],
      txt: `La computadora no guarda letras: guarda números. Para que todos los equipos se entiendan, se acordaron **tablas** que asignan un número a cada carácter.

## ASCII (1963)
La tabla **[[ASCII]]** asigna un número del 0 al 127 a las letras inglesas, los dígitos, los signos de puntuación y algunos códigos de control:

| Carácter | Decimal | Binario | Hex |
|---|---|---|---|
| A | 65 | 01000001 | 41 |
| B | 66 | 01000010 | 42 |
| a | 97 | 01100001 | 61 |
| 0 | 48 | 00110000 | 30 |
| espacio | 32 | 00100000 | 20 |

Así, «Hola» se guarda como 72 111 108 97. Fíjate en un detalle ingenioso: las minúsculas están exactamente **32 lugares** después de las mayúsculas, así que cambiar entre una y otra es cambiar un solo bit.

## El problema: el mundo no solo habla inglés
ASCII no tenía «ñ», vocales con acento, «¿» ni «¡», y mucho menos letras griegas, árabes, chinas o japonesas. Cada país inventó su propia tabla extendida, y un texto escrito con una tabla se veía mal con otra. ¿Has visto «CorazÃ³n» en lugar de «Corazón»? Es un texto leído con la tabla equivocada.

## Unicode: un número para cada carácter del mundo
**[[Unicode]]** es una tabla gigantesca que asigna un número único a casi **150 000 caracteres**: todos los alfabetos, símbolos matemáticos, notas musicales y **emojis**. Los primeros 128 coinciden con ASCII, así que «A» sigue siendo 65.

| Carácter | Número Unicode |
|---|---|
| ñ | 241 |
| é | 233 |
| € | 8 364 |
| あ | 12 354 |
| 😀 | 128 512 |

## UTF-8: cómo guardar esos números
Unicode dice **qué número** tiene cada carácter; falta decidir **cómo guardarlo en bytes**. La forma más usada es **[[UTF-8]]**, que usa una cantidad variable de bytes:

| Caracteres | Bytes en UTF-8 |
|---|---|
| Inglés básico (ASCII) | 1 |
| ñ, acentos, griego, árabe | 2 |
| Chino, japonés, €, la mayoría de los símbolos | 3 |
| Emojis y caracteres poco comunes | 4 |

Por eso «año» ocupa 4 bytes (a = 1, ñ = 2, o = 1) y un emoji ocupa 4 bytes él solo. Más del 98 % de las páginas web usan UTF-8.

?> Los mensajes SMS tienen un límite de caracteres que se reduce si usas emojis o ciertos acentos: el teléfono cambia a una codificación que necesita más bytes por carácter.`,
      form: [["Bytes de un texto en UTF-8 = suma de los bytes de cada carácter", "1 byte en letras sin acento, 2 en «ñ» y vocales acentuadas, 3 en «€» y la mayoría de los símbolos, 4 en muchos emojis."]],
      fig: "focos", figTxt: "La letra «A» se guarda como el número 65: 01000001.",
      vida: "Cuando un correo o un archivo muestra símbolos raros como «Ã±» en lugar de «ñ», el programa está leyendo bytes de UTF-8 como si fueran de otra tabla. Elegir la codificación «UTF-8» al abrirlo suele arreglarlo.",
      ej: { enun: "¿Cuántos bytes ocupa la palabra «Niño» en UTF-8?", pasos: ["N, i y o son caracteres ASCII: 1 byte cada uno → 3 bytes.", "La ñ (Unicode 241) necesita 2 bytes en UTF-8.", "Total: 3 + 2."], res: "«Niño» ocupa 5 bytes (40 bits)." },
      act: "Escribe tu nombre completo en el simulador y anota cuántos bytes ocupa. Después agrega un acento y un emoji y observa cómo cambia.", sim: "S2",
      err: ["Pensar que cada carácter ocupa siempre 1 byte.", "Confundir Unicode (la lista de números) con UTF-8 (la forma de guardarlos).", "Creer que los emojis son pequeñas imágenes dentro del texto: son caracteres con su número; cada sistema los dibuja con su estilo."],
      quiz: [
        { t: "num", p: "¿Qué número tiene la letra «A» en ASCII?", r: 65, tol: 0, e: "A = 65, B = 66…" },
        { t: "om", p: "¿Qué es Unicode?", o: ["Una tabla con un número para casi cualquier carácter del mundo", "Un tipo de letra", "Un programa de dibujo", "Un virus"], c: 0, e: "Incluye alfabetos, símbolos y emojis." },
        { t: "om", p: "¿Cuántos bytes ocupa la «ñ» en UTF-8?", o: ["2", "1", "4", "8"], c: 0, e: "Los caracteres latinos con acento o tilde usan 2 bytes." },
        { t: "vf", p: "Los primeros 128 caracteres de Unicode coinciden con ASCII.", c: true, e: "Por eso un texto ASCII es también UTF-8 válido." },
        { t: "om", p: "Ver «CorazÃ³n» en lugar de «Corazón» se debe a…", o: ["Leer el texto con la codificación equivocada", "Un virus", "Un disco dañado", "Falta de RAM"], c: 0, e: "Los bytes de UTF-8 se interpretaron con otra tabla." }
      ],
      res: ["La computadora guarda cada carácter como un número.", "ASCII asigna números del 0 al 127 a letras inglesas, dígitos y signos.", "Unicode da un número a casi 150 000 caracteres, incluidos los emojis.", "UTF-8 guarda Unicode con 1 a 4 bytes por carácter.", "Los caracteres raros aparecen al leer bytes con la codificación equivocada."]
    },
    {
      id: "2-7", t: "Cómo se guardan las imágenes", d: "Píxeles, RGB, profundidad de color y resolución.", min: 35,
      preg: "Si haces zoom muchísimo en una foto, terminas viendo cuadritos de colores. ¿Qué son?",
      obj: ["Explicar qué es un píxel y cómo se guarda su color.", "Calcular el tamaño de una imagen sin comprimir.", "Relacionar resolución y calidad."],
      txt: `Una imagen digital es una **cuadrícula de puntos de color** llamados **[[píxel|píxeles]]** (de *picture element*, «elemento de imagen»). Si te acercas lo suficiente, ves los cuadritos; de lejos, tu ojo los mezcla y ves una foto continua.

## La resolución
La **[[resolución]]** es cuántos píxeles tiene la imagen de ancho por alto:

| Nombre | Resolución | Píxeles |
|---|---|---|
| HD | 1280 × 720 | 921 600 |
| Full HD | 1920 × 1080 | 2 073 600 |
| 4K | 3840 × 2160 | 8 294 400 |
| Foto de 12 megapíxeles | 4000 × 3000 | 12 000 000 |

Más píxeles permiten más detalle, sobre todo si vas a imprimir en grande o recortar.

## El color de cada píxel: RGB
Las pantallas forman los colores mezclando **luz roja, verde y azul** ([[RGB]]). Cada píxel guarda tres números, uno por color, normalmente de 0 a 255 (un byte cada uno):

| Color | R | G | B |
|---|---|---|---|
| Negro | 0 | 0 | 0 |
| Blanco | 255 | 255 | 255 |
| Rojo | 255 | 0 | 0 |
| Amarillo | 255 | 255 | 0 |
| Morado | 128 | 0 | 128 |
| Gris medio | 128 | 128 | 128 |

Mezclar luz es distinto de mezclar pinturas: rojo + verde da **amarillo**, y los tres al máximo dan **blanco**.

## Profundidad de color
Con 8 bits por canal (24 bits por píxel) hay 256 × 256 × 256 = **16 777 216 colores**: más de los que el ojo distingue en la mayoría de las situaciones. Por eso se le llama «color verdadero». Algunas cámaras y pantallas usan 10 bits por canal (más de mil millones de colores) para degradados más suaves. Las imágenes con transparencia agregan un cuarto canal, «alfa».

## ¿Cuánto ocupa una imagen?
Sin comprimir: **ancho × alto × bytes por píxel**.

Una foto de 4000 × 3000 a 24 bits: 12 000 000 píxeles × 3 bytes = **36 000 000 bytes (36 MB)**. Tu celular la guarda en unos 3 a 5 MB gracias a la compresión (lección 2.9).

## Mapas de bits y vectores
Las fotos son imágenes de **mapa de bits** (cuadrícula de píxeles): si las amplías, se ven pixeladas. Los logotipos y tipografías suelen guardarse como **vectores**: instrucciones del tipo «dibuja un círculo de este tamaño aquí». Se pueden ampliar sin perder calidad. Los diagramas de este curso son vectores (formato SVG).`,
      form: [["Bytes de una imagen = ancho × alto × bits por píxel ÷ 8", "A 24 bits (color verdadero) cada píxel ocupa 3 bytes. Ejemplo: 4 000 × 3 000 × 3 = 36 MB."], ["Colores posibles = 2^(bits por píxel)", "Con 24 bits: 2²⁴ = 16 777 216 colores."]],
      fig: "pixeles", figTxt: "Cada píxel guarda tres bytes: rojo, verde y azul.",
      vida: "Cuando una app de mensajería «reduce la calidad» de tus fotos para enviarlas, baja la resolución y aumenta la compresión. Por eso, si quieres imprimir una foto, conviene pasar el archivo original.",
      ej: { enun: "¿Cuánto ocupa sin comprimir una captura de pantalla Full HD?", pasos: ["Píxeles: 1920 × 1080 = 2 073 600.", "Bytes por píxel en color verdadero: 3.", "2 073 600 × 3 = 6 220 800 bytes."], res: "Unos 6,2 MB. En PNG (compresión sin pérdida) suele quedar en 1 a 3 MB." },
      act: "En el mezclador RGB, crea el amarillo (rojo y verde al máximo) y después el color de tu playera. Pinta tu inicial en la cuadrícula de 8 × 8 píxeles.", sim: "S3",
      err: ["Creer que más megapíxeles siempre dan mejores fotos: importan también el sensor y la lente.", "Pensar que la luz se mezcla como la pintura: rojo + verde da amarillo con luz.", "Ampliar una imagen pequeña esperando que gane detalle: solo se ven píxeles más grandes."],
      quiz: [
        { t: "om", p: "¿Qué es un píxel?", o: ["Cada punto de color de una imagen", "Un tipo de cable", "Una parte del procesador", "Un archivo de música"], c: 0, e: "Viene de *picture element*." },
        { t: "om", p: "¿Qué color se obtiene con R = 255, G = 255, B = 0?", o: ["Amarillo", "Blanco", "Morado", "Negro"], c: 0, e: "Rojo + verde de luz = amarillo." },
        { t: "num", p: "¿Cuántos bytes ocupa sin comprimir una imagen de 100 × 100 píxeles a 24 bits?", r: 30000, tol: 0, e: "100 × 100 × 3 = 30 000 bytes." },
        { t: "om", p: "¿Cuántos colores hay con 24 bits por píxel?", o: ["Unos 16,7 millones", "256", "1 000", "24"], c: 0, e: "256 × 256 × 256 = 16 777 216." },
        { t: "vf", p: "Una imagen vectorial se puede ampliar sin pixelarse.", c: true, e: "Guarda formas, no píxeles." }
      ],
      res: ["Una imagen es una cuadrícula de píxeles.", "La resolución es el número de píxeles de ancho por alto.", "Cada píxel guarda rojo, verde y azul, de 0 a 255 cada uno.", "Tamaño sin comprimir = ancho × alto × bytes por píxel.", "Las fotos son mapas de bits; los logotipos suelen ser vectores."]
    },
    {
      id: "2-8", t: "Cómo se guardan el sonido y el video", d: "Muestreo, 44,1 kHz y cuadros por segundo.", min: 35,
      preg: "El sonido es una vibración del aire. ¿Cómo puede convertirse en ceros y unos y volver a sonar igual?",
      obj: ["Explicar el muestreo del sonido.", "Explicar cómo se forma un video con cuadros.", "Calcular el tamaño de audio y video sin comprimir."],
      txt: `## El sonido: una onda
El sonido es una **vibración del aire**. Un micrófono convierte esa vibración en un voltaje que sube y baja igual que la onda. Esa señal es **analógica**: varía de forma continua. Para guardarla en una computadora hay que convertirla en números.

## El muestreo
El convertidor de la tarjeta de sonido mide el voltaje **muchísimas veces por segundo** y anota cada medida como un número. Cada medida es una **muestra**.

- **Frecuencia de muestreo:** cuántas muestras por segundo. El estándar del CD es **44 100 por segundo** (44,1 kHz).
- **Bits por muestra:** con qué precisión se anota cada medida. El CD usa **16 bits** (65 536 niveles).
- **Canales:** 2 para estéreo (izquierdo y derecho).

¿Por qué 44 100? El oído humano escucha hasta unos 20 000 vibraciones por segundo, y para captar una onda se necesitan al menos **dos muestras por vibración**. 44 100 es poco más del doble de 20 000.

## ¿Cuánto ocupa un minuto de audio?
Muestras por segundo × bytes por muestra × canales × segundos:
44 100 × 2 bytes × 2 canales × 60 s = **10 584 000 bytes ≈ 10,6 MB por minuto**.

Una canción de 4 minutos en calidad de CD sin comprimir ocupa unos 42 MB; en MP3, unos 4 MB.

## Al reproducir
El proceso se invierte: un convertidor transforma los números otra vez en un voltaje que sube y baja, y la bocina lo convierte en vibración del aire (lección 10.4).

## El video: muchas imágenes por segundo
Un video es una serie de imágenes fijas (**cuadros**) mostradas tan rápido que el ojo percibe movimiento, como un folioscopio que hojeas rápido.

| Uso | Cuadros por segundo ([[fps]]) |
|---|---|
| Cine | 24 |
| Televisión y video común | 30 |
| Videojuegos y video fluido | 60 |
| Monitores para juegos | 120–240 |

## ¿Cuánto ocupa un video sin comprimir?
Un cuadro Full HD ocupa 1920 × 1080 × 3 = 6 220 800 bytes (≈ 6,2 MB). A 30 fps, **un segundo** ocupa ≈ 187 MB y **un minuto, más de 11 GB**. ¡Una película de dos horas pasaría de 1 300 GB! Por eso el video siempre se guarda comprimido: en la práctica, un minuto de video Full HD ocupa unos 60 MB.

?> Un archivo de video contiene dos «pistas» (la imagen y el sonido) más información para mantenerlas sincronizadas.`,
      form: [["Bytes de audio = muestras por segundo × bits por muestra ÷ 8 × canales × segundos", "Calidad de CD: 44 100 × 16 ÷ 8 × 2 = 176 400 bytes por segundo (≈ 10,6 MB por minuto)."], ["Bytes de video sin comprimir = ancho × alto × 3 × fps × segundos", "Un segundo Full HD a 30 fps: 1920 × 1080 × 3 × 30 ≈ 187 MB."]],
      fig: "muestreo", figTxt: "La onda continua se convierte en una serie de muestras (números).",
      vida: "Al grabar un video con tu celular puedes elegir entre 30 y 60 fps y entre Full HD y 4K. Grabar en 4K a 60 fps se ve mejor, pero ocupa unas 4 a 6 veces más espacio que Full HD a 30 fps.",
      ej: { enun: "¿Cuánto ocupa sin comprimir un audio en calidad de CD de 3 minutos?", pasos: ["Segundos: 3 × 60 = 180.", "Bytes por segundo: 44 100 × 2 bytes × 2 canales = 176 400.", "176 400 × 180 = 31 752 000 bytes."], res: "Unos 31,8 MB; en MP3 a 128 kbps, unos 2,9 MB." },
      act: "Usa la calculadora para comparar cuánto ocupa un minuto de audio, un minuto de video Full HD y una foto, sin comprimir y comprimidos.", calc: "C5",
      err: ["Pensar que más frecuencia de muestreo siempre se oye mejor: por encima de lo que capta el oído, la mejora es mínima.", "Creer que un video guarda cada cuadro completo: la compresión aprovecha que los cuadros seguidos se parecen.", "Confundir los fps del video con los Hz de la pantalla (lección 8.6)."],
      quiz: [
        { t: "om", p: "¿Qué es una muestra de audio?", o: ["Una medida del sonido en un instante, guardada como número", "Un pedazo de canción gratis", "Un tipo de bocina", "Un archivo de video"], c: 0, e: "El convertidor toma miles de muestras por segundo." },
        { t: "num", p: "¿Cuántas muestras por segundo usa el audio de CD?", r: 44100, tol: 0, e: "44,1 kHz = 44 100 muestras por segundo." },
        { t: "om", p: "¿Por qué el muestreo debe ser de más del doble de 20 000?", o: ["Se necesitan al menos dos muestras por cada vibración", "Por costumbre", "Para ocupar más espacio", "Porque el CD es redondo"], c: 0, e: "Así se puede reconstruir la onda más aguda que oímos." },
        { t: "om", p: "¿Cuántos cuadros por segundo usa el cine tradicional?", o: ["24", "60", "1", "1 000"], c: 0, e: "El cine usa 24 fps." },
        { t: "vf", p: "Un minuto de video Full HD sin comprimir ocupa más de 10 GB.", c: true, e: "Unos 11,2 GB a 30 fps; por eso se comprime." }
      ],
      res: ["El sonido se digitaliza midiendo la onda miles de veces por segundo (muestreo).", "El audio de CD usa 44 100 muestras por segundo, 16 bits y 2 canales.", "Un minuto de audio de CD ocupa unos 10,6 MB sin comprimir.", "Un video es una serie de imágenes mostradas a 24, 30 o 60 cuadros por segundo.", "El video sin comprimir es enorme; siempre se comprime."]
    },
    {
      id: "2-9", t: "Compresión", d: "Con pérdida y sin pérdida; ZIP, JPG, MP3 y MP4.", min: 30,
      preg: "Si una foto debería ocupar 36 MB, ¿cómo es que tu celular la guarda en 4 MB y se ve casi igual?",
      obj: ["Distinguir la compresión con pérdida y sin pérdida.", "Explicar la idea de la compresión RLE.", "Elegir el formato adecuado para cada tipo de archivo."],
      txt: `La **[[compresión]]** reduce el tamaño de los datos para que ocupen menos espacio y viajen más rápido por internet. Hay dos grandes familias.

## Compresión sin pérdida
Al descomprimir se recupera **exactamente** el original, bit por bit. Se aprovechan las repeticiones y los patrones.

La idea más sencilla es **RLE** (codificación por longitud de series): en lugar de guardar «BBBBBBBBNNNN», se guarda «8B 4N». Funciona muy bien cuando hay muchas repeticiones (un dibujo con grandes zonas de un color) y muy mal cuando no las hay.

Los métodos reales son más ingeniosos: buscan **frases que se repiten** y las sustituyen por referencias cortas («repite lo que había 50 letras atrás, durante 12 letras»), y usan códigos más cortos para los símbolos más frecuentes (como el código Morse, donde la E, la letra más común en inglés, es un solo punto).

Formatos sin pérdida: **ZIP**, **PNG** (imágenes), **FLAC** (audio). Son obligatorios para documentos y programas: un solo bit cambiado podría arruinar un archivo.

## Compresión con pérdida
Se **descarta información que los sentidos casi no perciben**. El archivo resultante no es idéntico al original, pero se ve o se oye casi igual y ocupa muchísimo menos.

- **JPG** (fotos): el ojo es más sensible al brillo que al color y no nota detalles muy finos; se guardan con menos precisión.
- **MP3 y AAC** (audio): se eliminan sonidos tapados por otros más fuertes y frecuencias que casi no oímos.
- **MP4 con H.264, H.265 o AV1** (video): además de comprimir cada cuadro, guarda solo **lo que cambia** entre un cuadro y el siguiente. En una entrevista, el fondo no se mueve: no hace falta guardarlo 30 veces por segundo.

| Formato | Tipo | Reducción típica |
|---|---|---|
| ZIP | Sin pérdida | depende mucho del contenido |
| PNG | Sin pérdida | 2 a 5 veces |
| JPG | Con pérdida | 10 veces |
| MP3 a 128 kbps | Con pérdida | 11 veces |
| Video H.264 | Con pérdida | 100 a 200 veces |

## Cuidado con recomprimir
Cada vez que guardas un JPG o reenvías un video comprimido, se pierde un poco más de calidad. Por eso los memes muy compartidos se ven borrosos y con bloques. Guarda siempre el **original**.

?> Comprimir un JPG o un MP4 dentro de un ZIP casi no reduce su tamaño: ya están comprimidos y quedan pocas repeticiones que aprovechar.`,
      form: [["Ahorro de compresión (%) = (1 − tamaño comprimido ÷ tamaño original) × 100", "Con RLE: original de 24 datos y comprimido de 6 → ahorro del 75 %."]],
      fig: "pixeles", figTxt: "Las zonas grandes de un mismo color se comprimen muy bien.",
      vida: "Si una página te pide subir un documento de menos de 2 MB y tu PDF pesa 8 MB, puedes reducir la resolución de las imágenes que contiene. Para fotos, conviene JPG; para capturas con texto, PNG.",
      ej: { enun: "Comprime con RLE la fila de píxeles BBBBBNNBBBBBBRRR.", pasos: ["Cuenta las repeticiones: 5 B, 2 N, 6 B, 3 R.", "Escribe cada serie como número y color: 5B 2N 6B 3R.", "Original: 16 datos; comprimido: 8 datos."], res: "Se ahorra el 50 % del espacio, y al descomprimir se recupera la fila exacta." },
      act: "En el simulador RLE, prueba una fila con muchas repeticiones y otra sin ninguna. ¿En cuál ahorras espacio? ¿En cuál la «compresión» ocupa más?", sim: "S18",
      err: ["Pensar que comprimir siempre reduce el tamaño: sin repeticiones, puede incluso crecer.", "Usar JPG para documentos con texto o capturas: aparecen manchas alrededor de las letras.", "Volver a comprimir un archivo ya comprimido esperando una gran reducción."],
      quiz: [
        { t: "om", p: "¿Qué formato usa compresión sin pérdida?", o: ["ZIP", "JPG", "MP3", "MP4"], c: 0, e: "ZIP recupera exactamente el original." },
        { t: "om", p: "¿Qué hace la compresión con pérdida?", o: ["Descarta detalles que casi no se perciben", "Borra el archivo", "Agrega información", "Cambia el nombre del archivo"], c: 0, e: "Por eso el resultado no es idéntico al original." },
        { t: "om", p: "¿Cómo se comprime «AAAAABBB» con RLE?", o: ["5A 3B", "AB", "8A", "A5B3B"], c: 0, e: "Cinco A y tres B." },
        { t: "vf", p: "Un video comprimido guarda solo lo que cambia entre cuadros seguidos.", c: true, e: "Es una de las razones por las que se reduce tanto." },
        { t: "om", p: "¿Por qué los memes reenviados muchas veces se ven borrosos?", o: ["Cada nueva compresión con pérdida quita más calidad", "Por un virus", "Porque la pantalla se gasta", "Porque internet es lento"], c: 0, e: "Conviene guardar siempre el original." }
      ],
      res: ["Comprimir reduce el tamaño de los datos.", "Sin pérdida (ZIP, PNG, FLAC) recupera exactamente el original.", "Con pérdida (JPG, MP3, MP4) descarta detalles que casi no se perciben.", "RLE guarda cuántas veces se repite cada valor.", "Recomprimir con pérdida degrada la calidad: guarda el original."]
    }
  ]
});
