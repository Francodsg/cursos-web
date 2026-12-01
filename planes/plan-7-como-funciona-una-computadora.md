# Plan 7: curso web «Cómo funciona una computadora por dentro»

> Documento de planificación. No incluye código. **Solo en español.**
> Estado: **aprobado** (sin cambios) el 29 de noviembre de 2026. Construido: el sitio está en `sitios/como-funciona-una-computadora/` (sitio 18).

---

## 0. Contexto y decisiones tomadas

| Tema | Decisión |
|---|---|
| Público | Hispanohablantes desde 12–13 años, sin conocimientos previos: estudiantes, adultos que quieren entender su equipo, futuros técnicos y autodidactas. |
| Nivel | De cero a intermedio práctico: al terminar, el estudiante explica cómo funciona cada pieza, elige piezas compatibles, arma una PC, la mantiene y resuelve fallas comunes. |
| Matemáticas | Solo aritmética. El binario y el hexadecimal se explican paso a paso, con los dedos y con interruptores. |
| Idioma | Todo en español claro. Los términos técnicos usados en inglés (USB, SSD, wifi, BIOS) se explican siempre la primera vez. El buscador reconoce sinónimos: computadora/ordenador/computador, tarjeta madre/placa base/motherboard, mouse/ratón, celular/móvil, disco duro/HDD. |
| Ejemplos | De la vida diaria: la cocina (CPU = cocinero, RAM = mesa de trabajo, disco = alacena), el correo postal (paquetes de red) y el edificio (sistema operativo = administrador). |
| Precios | Sin precios reales (cambian): gamas básica, media y alta, y porcentajes del presupuesto. |
| Marcas | Se mencionan como ejemplos neutrales (Intel, AMD, Apple, NVIDIA, Windows, Linux). |
| Seguridad física | Regla de oro: **desenchufar siempre antes de abrir y descargarse de electricidad estática**. Nunca se abre la fuente de poder, un monitor ni una batería hinchada; lo peligroso solo en simulación. |
| Texto de lecciones | **Texto completo en cada lección**, como en Electricidad. |
| Número de sitio | **18** en la tabla del README (el 11 lo ocupó otro curso publicado antes). |

## 1. Objetivos del curso

1. Explicar qué es una computadora (entrada → proceso → almacenamiento → salida) y su historia, del ábaco a la IA.
2. Entender cómo se representa la información: binario, bits, bytes, texto, imagen, sonido y compresión.
3. Comprender cómo «piensa»: transistores, puertas lógicas y el ciclo del procesador.
4. Conocer cada pieza por dentro: CPU, RAM, almacenamiento (HDD, SSD, NVMe), tarjeta madre, tarjeta gráfica, fuente, refrigeración y periféricos.
5. Entender el arranque, el sistema operativo (Windows, Linux y otros) y el software.
6. Entender redes, internet, wifi y bluetooth.
7. Protegerse: virus, phishing, contraseñas, verificación en dos pasos y respaldos.
8. Elegir piezas compatibles y **armar una PC paso a paso**.
9. Dar mantenimiento, limpiar y resolver las fallas más comunes.

**Duración total: 99 h 35 min** — 19 módulos (M0–M18), 156 lecciones, en 6 niveles más un cierre (≈ 20 semanas a 5 h por semana).

## 2. Estructura general

### 2.1 Niveles

| Nivel | Nombre | Módulos | Lecciones | Duración |
|---|---|---|---|---|
| 0 | Bienvenida | M0 | 3 | 1 h 05 |
| 1 | Fundamentos: qué es y cómo representa la información | M1–M3 | 25 | 15 h 40 |
| 2 | El hardware por dentro | M4–M10 | 59 | 36 h 35 |
| 3 | El software | M11–M12 | 19 | 12 h 05 |
| 4 | Conectados y seguros | M13–M14 | 19 | 11 h 55 |
| 5 | Manos a la obra | M15–M17 | 27 | 17 h 35 |
| Cierre | Proyecto final y evaluación general | M18 | 4 | 4 h 40 |
| **Total** | | **19 módulos** | **156** | **99 h 35** |

### 2.2 Plantilla fija de cada lección

1. **Pregunta inicial** cotidiana.
2. **Objetivos** (2–3, medibles).
3. **Explicación** con analogía de la vida diaria.
4. **«Así se ve»**: diagrama SVG (claro y oscuro).
5. **En la vida diaria**.
6. **Ejemplo resuelto o recorrido paso a paso**.
7. **«Pruébalo»**: simulador de la web o actividad en tu propio equipo.
8. **Errores y mitos frecuentes**.
9. **Palabras clave** enlazadas al glosario.
10. **Mini-quiz de 5 preguntas** con explicación.
11. **Resumen en 5 puntos** y enlace a la siguiente lección.

### 2.3 Rutas

- **Completa:** M0 → M18.
- **«Quiero armar mi PC»:** M4–M10, M15, M16.
- **«Quiero usar mejor mi computadora»:** M1, M11, M12, M14, M16.
- **«Quiero entender a fondo»:** M2–M5, M11.
- **Modo libre:** sin bloqueos; se recomienda M0.3 antes de M15 y M16 (aviso en la web).

### 2.4 Señales de seguridad en actividades

🟢 sin riesgo (software, papel, observar) · 🟡 con precaución (abrir el gabinete desenchufado, con pulsera antiestática o supervisión) · 🔴 nunca en casa, solo simulación (abrir fuente, monitor o batería).

---

## 3. Contenido por módulo

### NIVEL 0 · Bienvenida

#### M0. Bienvenida y cómo usar el curso — 1 h 05 min
**Objetivo:** conocer el curso, las herramientas de la web y las reglas de seguridad antes de tocar hardware.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 0.1 | Bienvenida: qué aprenderás | Mapa del curso, niveles, rutas, progreso y certificado. | 15 |
| 0.2 | Cómo estudiar con esta web | Buscador, progreso, quizzes, modo oscuro, simuladores y glosario. | 15 |
| 0.3 | Seguridad antes de abrir una computadora | Desenchufar, estática, qué nunca se abre, cuidar tus datos antes de experimentar. | 20 |

- **Actividad:** inventario de «computadoras» de tu casa; compromiso de seguridad.
- **Ejemplo:** la descarga estática de una perilla y por qué puede dañar una RAM.
- **Evaluación:** quiz diagnóstico de 10 preguntas sin calificación (15 min).

### NIVEL 1 · Fundamentos

#### M1. Qué es una computadora y su historia — 5 h 00 min
**Objetivo:** definir una computadora por sus cuatro funciones, distinguir hardware y software y recorrer su historia.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 1.1 | ¿Qué es una computadora? | Entrada, proceso, almacenamiento y salida; la receta como programa. | 30 |
| 1.2 | Computadoras escondidas a tu alrededor | Microondas, auto, cajero, lavadora, celular, consola. | 25 |
| 1.3 | Hardware y software | El cuerpo y las ideas; el firmware en medio. | 25 |
| 1.4 | Antes de la electricidad | Ábaco, Pascalina, Leibniz, telar de Jacquard. | 30 |
| 1.5 | Babbage y Ada Lovelace | Máquina analítica y el primer programa. | 30 |
| 1.6 | Turing, Zuse y la guerra | Máquina de Turing, Z3, Colossus, ENIAC, von Neumann. | 35 |
| 1.7 | Del transistor al chip | Generaciones; ley de Moore. | 35 |
| 1.8 | La computadora personal e internet | Altair, Apple II, IBM PC, Windows, la web, el teléfono inteligente. | 35 |
| 1.9 | Tipos de computadoras hoy | Escritorio, laptop, tablet, celular, servidor, supercomputadora, embebidas. | 30 |

- **Actividades:** clasificar 15 aparatos según las 4 funciones; ordenar la línea de tiempo.
- **Ejemplos:** el ENIAC pesaba unas 27 toneladas; un cajero automático como entrada-proceso-salida.
- **Evaluación:** quiz de 15 preguntas (25 min), 70 %.

#### M2. La información: sistema binario, bits y bytes — 5 h 55 min
**Objetivo:** convertir entre decimal, binario y hexadecimal y explicar cómo se guardan texto, imágenes, sonido y video.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 2.1 | ¿Por qué solo 0 y 1? | El apagador; fiabilidad de dos estados. | 30 |
| 2.2 | Contar en binario | Valor posicional; contar con los dedos. | 40 |
| 2.3 | Convertir decimal ↔ binario | Restas de potencias y divisiones entre 2. | 45 |
| 2.4 | Bits, bytes y sus múltiplos | KB, MB, GB, TB; KB frente a KiB. | 40 |
| 2.5 | Hexadecimal | El atajo de los programadores; colores web. | 35 |
| 2.6 | Cómo se guardan las letras | ASCII, Unicode, UTF-8, ñ y emojis. | 35 |
| 2.7 | Cómo se guardan las imágenes | Píxeles, RGB, profundidad de color. | 35 |
| 2.8 | Cómo se guardan el sonido y el video | Muestreo, 44,1 kHz, cuadros por segundo. | 35 |
| 2.9 | Compresión | Con y sin pérdida; ZIP, JPG, MP3, MP4. | 30 |

- **Actividades:** tu nombre en binario; mezclador RGB; peso de una foto sin comprimir.
- **Ejemplos:** «A» = 65 = 01000001; foto de 12 MP sin comprimir ≈ 36 MB.
- **Evaluación:** 20 preguntas (30 min) con conversiones aleatorias.

#### M3. De la electricidad a la lógica — 4 h 45 min
**Objetivo:** explicar cómo los transistores forman puertas lógicas que suman y recuerdan.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 3.1 | Electricidad mínima | Voltaje y corriente; hay voltaje = 1. | 30 |
| 3.2 | El transistor | Interruptor sin partes móviles. | 35 |
| 3.3 | Puertas NOT, AND, OR | La alarma, la puerta con dos llaves. | 40 |
| 3.4 | NAND, NOR, XOR y tablas de verdad | Leer y llenar tablas. | 35 |
| 3.5 | Sumar con puertas | Medio sumador y sumador completo. | 45 |
| 3.6 | Recordar con puertas | Biestable y reloj. | 40 |
| 3.7 | Cómo se fabrica un chip | Silicio, obleas, litografía, nanómetros. | 35 |

- **Actividades:** puertas en el simulador; sumador de 4 bits.
- **Ejemplos:** interruptor de escalera como XOR; alarma del auto como AND/OR.
- **Evaluación:** 15 preguntas (25 min).

### NIVEL 2 · El hardware por dentro

#### M4. El procesador (CPU): cómo piensa — 6 h 30 min
**Objetivo:** explicar las partes de la CPU, su ciclo de trabajo y cómo comparar procesadores.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 4.1 | ¿Qué es el procesador? | El cocinero de la computadora. | 30 |
| 4.2 | Por dentro: control, ALU y registros | Quién dirige, calcula y anota. | 40 |
| 4.3 | Buscar, decodificar, ejecutar | El ciclo de instrucción. | 40 |
| 4.4 | Lenguaje máquina | Programa de juguete en la CPU simulada. | 45 |
| 4.5 | El reloj y los GHz | Qué significa 3,5 GHz. | 30 |
| 4.6 | Núcleos e hilos | Varios cocineros. | 35 |
| 4.7 | La caché | L1, L2, L3. | 35 |
| 4.8 | Arquitecturas: x86 y ARM; 32 y 64 bits | Chips distintos para celular y PC. | 35 |
| 4.9 | Calor, consumo y turbo | Throttling. | 30 |
| 4.10 | Cómo leer y comparar procesadores | Nombres, generaciones y pruebas de rendimiento. | 40 |

- **Actividades:** 3 programas en la CPU de juguete; ver núcleos y velocidad de tu CPU.
- **Ejemplos:** sumar dos números en 4 instrucciones; 8 núcleos no es 8 veces más rápido.
- **Evaluación:** 20 preguntas (30 min).

#### M5. La memoria RAM — 4 h 55 min
**Objetivo:** distinguir RAM de almacenamiento, explicar la jerarquía de memoria y decidir cuánta RAM hace falta.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 5.1 | ¿Qué es la RAM? | La mesa de trabajo. | 30 |
| 5.2 | RAM frente a almacenamiento | Por qué se borra al apagar. | 30 |
| 5.3 | Por dentro | Celdas, capacitores, direcciones, refresco. | 40 |
| 5.4 | Jerarquía de memoria | Tiempos a escala humana. | 35 |
| 5.5 | Tipos y generaciones | DDR4, DDR5, LPDDR, DIMM, SO-DIMM. | 35 |
| 5.6 | Velocidad, latencia y doble canal | MT/s, CL, pares. | 35 |
| 5.7 | ¿Cuánta RAM necesito? | Memoria virtual y paginación. | 35 |
| 5.8 | ROM, firmware y memoria flash | La memoria que no se borra. | 30 |

- **Actividades:** medir RAM por programa; simulador «llena la mesa».
- **Ejemplos:** 40 pestañas y la memoria; caché en tu mano, disco a días de distancia.
- **Evaluación:** 15 preguntas (25 min).

#### M6. Almacenamiento: disco duro, SSD y NVMe — 5 h 25 min
**Objetivo:** explicar cómo funcionan HDD, SSD y NVMe, compararlos y cuidar los datos.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 6.1 | ¿Para qué sirve el almacenamiento? | La alacena. | 25 |
| 6.2 | El disco duro (HDD) | Platos, cabezal, RPM. | 40 |
| 6.3 | La unidad SSD | Flash sin partes móviles. | 35 |
| 6.4 | NVMe y M.2 | SATA frente a NVMe. | 35 |
| 6.5 | Comparar y elegir | Velocidad, precio por GB, durabilidad. | 35 |
| 6.6 | Particiones y sistemas de archivos | NTFS, FAT32, exFAT, ext4, APFS. | 40 |
| 6.7 | Almacenamiento externo | USB, SD, discos externos, NAS. | 30 |
| 6.8 | La nube | Ventajas y riesgos. | 30 |
| 6.9 | Vida útil y fallas | SMART, TBW, ruidos de alarma. | 30 |

- **Actividades:** ver tipo de disco y espacio; carrera HDD/SSD/NVMe.
- **Ejemplos:** arranque ≈ 1 min con HDD y ≈ 10 s con SSD; copia de 10 GB.
- **Evaluación:** 15 preguntas (25 min).

#### M7. La tarjeta madre y cómo se conectan las partes — 5 h 40 min
**Objetivo:** identificar cada zona de la placa, entender buses y compatibilidad y seguir el viaje de un dato.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 7.1 | La tarjeta madre | La ciudad de las piezas. | 30 |
| 7.2 | Recorrido por la placa | Zócalo, RAM, PCIe, M.2, SATA, energía. | 45 |
| 7.3 | Chipset y buses | Las carreteras de los datos. | 35 |
| 7.4 | PCI Express | Carriles y generaciones. | 35 |
| 7.5 | Formatos | ATX, Micro-ATX, Mini-ITX. | 25 |
| 7.6 | Conectores traseros y frontales | USB, red, audio, video, panel frontal. | 35 |
| 7.7 | BIOS/UEFI y la pila de la placa | Configuración y actualización. | 35 |
| 7.8 | Compatibilidad | Zócalo, chipset, RAM, tamaño, energía. | 40 |
| 7.9 | El viaje de un clic | Del mouse a la pantalla. | 35 |

- **Actividades:** placa interactiva; identificar el modelo de tu placa.
- **Ejemplos:** la muesca DDR4/DDR5; el recorrido de una tecla.
- **Evaluación:** 15 preguntas (25 min).

#### M8. La tarjeta gráfica y las pantallas — 5 h 00 min
**Objetivo:** explicar qué hace la GPU, cómo se dibuja una imagen y cómo elegir tarjeta y monitor.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 8.1 | ¿Para qué sirve la tarjeta gráfica? | Millones de píxeles por segundo. | 30 |
| 8.2 | Integrada o dedicada | Cuándo basta la integrada. | 30 |
| 8.3 | Por dentro | Miles de núcleos, VRAM; CPU frente a GPU. | 40 |
| 8.4 | Cómo se dibuja un videojuego | Vértices, triángulos, texturas, fps. | 40 |
| 8.5 | Más allá de los juegos | Video, 3D, IA. | 30 |
| 8.6 | Pantallas | Resolución, Hz, IPS/VA/OLED. | 40 |
| 8.7 | Conectar pantallas | HDMI, DisplayPort, USB-C. | 30 |
| 8.8 | Cómo elegir una tarjeta gráfica | Uso, fuente y cuello de botella. | 35 |

- **Actividades:** simulador de píxeles y fps; revisar tu resolución y Hz.
- **Ejemplos:** Full HD = 2 073 600 píxeles; a 60 fps ≈ 124 millones por segundo.
- **Evaluación:** 15 preguntas (25 min).

#### M9. Fuente de poder, energía y temperatura — 4 h 25 min
**Objetivo:** explicar cómo llega la energía a las piezas, calcular la potencia y mantener las temperaturas.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 9.1 | La fuente de poder | De CA a CD; nunca se abre. | 35 |
| 9.2 | Voltajes y conectores | 12, 5 y 3,3 V; 24 pines, EPS, PCIe, SATA. | 35 |
| 9.3 | ¿Cuántos watts necesitas? | Suma y margen; calculadora. | 40 |
| 9.4 | Eficiencia y 80 PLUS | Calor y factura. | 30 |
| 9.5 | Por qué se calientan las piezas | Temperaturas normales. | 30 |
| 9.6 | Refrigeración | Disipador, ventiladores, pasta, líquida, flujo de aire. | 40 |
| 9.7 | Protección eléctrica | Regulador, no-break, supresor de picos. | 30 |

- **Actividades:** fuente para 3 PC; ver temperatura de tu CPU.
- **Ejemplos:** PC de oficina 65–150 W, de juegos 450–650 W; costo mensual.
- **Evaluación:** 15 preguntas (25 min).

#### M10. Periféricos, puertos y controladores — 4 h 40 min
**Objetivo:** explicar cómo se comunican los aparatos de entrada y salida y para qué sirven los controladores.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 10.1 | Entrada y salida | Cómo habla con el mundo. | 25 |
| 10.2 | El teclado | Matriz; mecánico y membrana. | 35 |
| 10.3 | Mouse y pantallas táctiles | Sensor óptico, DPI, capacitiva. | 30 |
| 10.4 | Sonido | DAC, micrófono, bocinas, audífonos. | 35 |
| 10.5 | Cámaras y escáneres | El sensor de píxeles. | 25 |
| 10.6 | Impresoras | Tinta, láser y 3D. | 35 |
| 10.7 | Puertos y cables | USB A/C y versiones, Thunderbolt, jack. | 40 |
| 10.8 | Controladores (drivers) | El traductor. | 30 |

- **Actividades:** guía visual de puertos; Administrador de dispositivos.
- **Ejemplos:** la impresora sin controlador; USB 2.0 frente a 3.2.
- **Evaluación:** 15 preguntas (25 min).

### NIVEL 3 · El software

#### M11. El arranque y el sistema operativo (Windows y Linux) — 6 h 45 min
**Objetivo:** explicar qué pasa al encender, qué hace el sistema operativo y usar lo básico de Windows y Linux.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 11.1 | ¿Qué pasa al presionar el botón de encendido? | POST, UEFI, gestor de arranque. | 40 |
| 11.2 | ¿Qué es un sistema operativo? | El administrador del edificio. | 30 |
| 11.3 | El núcleo y los procesos | Programas en ejecución. | 40 |
| 11.4 | Multitarea | Turnos rapidísimos. | 35 |
| 11.5 | Gestión de memoria y archivos | Quién decide qué va en la RAM. | 35 |
| 11.6 | Usuarios, permisos y administrador | Por qué pide permiso. | 30 |
| 11.7 | Windows por dentro | Explorador, Administrador de tareas, Configuración, actualizaciones. | 45 |
| 11.8 | Linux | Distribuciones, software libre, terminal básica. | 45 |
| 11.9 | macOS, Android, iOS y ChromeOS | Parecidos y diferencias. | 30 |
| 11.10 | Instalar un sistema operativo | USB de arranque; máquina virtual. | 45 |

- **Actividades:** terminal Linux simulada; cerrar un programa congelado; planificador de procesos.
- **Ejemplos:** el arranque en 10 pasos; 200 procesos «sin nada abierto».
- **Evaluación:** 20 preguntas (30 min).

#### M12. Software, aplicaciones y archivos — 5 h 20 min
**Objetivo:** entender qué es un programa, cómo se crea, cómo se instala de forma segura y cómo organizar archivos.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 12.1 | ¿Qué es un programa? | La app como receta. | 30 |
| 12.2 | Lenguajes de programación | Compilador e intérprete. | 40 |
| 12.3 | Tu primer algoritmo | Pseudocódigo. | 40 |
| 12.4 | Tipos de software | Sistema, aplicaciones, utilidades, firmware. | 25 |
| 12.5 | Instalar, actualizar y desinstalar bien | Fuentes oficiales. | 35 |
| 12.6 | Archivos, carpetas y extensiones | Organizar tu información. | 35 |
| 12.7 | Licencias | Libre, gratuito, de pago; piratería. | 30 |
| 12.8 | Aplicaciones web y en la nube | El navegador como plataforma. | 30 |
| 12.9 | Máquinas virtuales y emuladores | Una computadora dentro de otra. | 30 |

- **Actividades:** algoritmo «preparar un café»; ordenar una carpeta de descargas.
- **Ejemplos:** mismo programa en Python y lenguaje máquina; .exe disfrazado de .pdf.
- **Evaluación:** 15 preguntas (25 min).

### NIVEL 4 · Conectados y seguros

#### M13. Redes, internet, wifi y bluetooth — 6 h 25 min
**Objetivo:** explicar cómo viajan los datos en una red y en internet y mejorar tu conexión.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 13.1 | ¿Qué es una red? | LAN y WAN. | 30 |
| 13.2 | Paquetes | Un libro en muchas cartas. | 35 |
| 13.3 | IP, MAC y puertos | Domicilio, número de serie, departamento. | 40 |
| 13.4 | Módem, router y switch | Qué hace cada aparato. | 35 |
| 13.5 | Cable de red y fibra óptica | Ethernet y luz. | 30 |
| 13.6 | Wifi | 2,4/5/6 GHz, estándares, ubicación del router. | 45 |
| 13.7 | Bluetooth y NFC | Conexiones cercanas. | 30 |
| 13.8 | Internet y DNS | La agenda de contactos. | 40 |
| 13.9 | ¿Qué pasa al abrir una página web? | HTTP/HTTPS. | 35 |
| 13.10 | Velocidad | Megabits y megabytes, latencia. | 35 |

- **Actividades:** viaje de un paquete; ver tu IP local; mapa de cobertura wifi.
- **Ejemplos:** 100 Mbps ≈ 12,5 MB/s; descargar 50 GB.
- **Evaluación:** 20 preguntas (30 min).

#### M14. Seguridad básica: virus, contraseñas y respaldos — 5 h 30 min
**Objetivo:** reconocer amenazas, protegerse y respaldar con la regla 3-2-1.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 14.1 | ¿Por qué cuidar tu seguridad digital? | Qué buscan los atacantes. | 25 |
| 14.2 | Virus y otros programas maliciosos | Gusanos, troyanos, ransomware, spyware. | 40 |
| 14.3 | Antivirus y actualizaciones | La mejor defensa. | 30 |
| 14.4 | Phishing y engaños | Señales de alarma. | 40 |
| 14.5 | Contraseñas seguras | Frases largas, gestores. | 35 |
| 14.6 | Verificación en dos pasos | App, SMS, llave física. | 30 |
| 14.7 | Respaldos: la regla 3-2-1 | Probar la restauración. | 40 |
| 14.8 | Wifi público y navegación segura | HTTPS, WPA2/WPA3. | 30 |
| 14.9 | Privacidad y familia | Permisos y control parental. | 30 |

- **Actividades:** medidor de contraseñas local; detector de phishing; plan 3-2-1.
- **Ejemplos:** «perro123» frente a una frase larga; ransomware sin respaldo.
- **Evaluación:** 20 preguntas (30 min) con preguntas críticas obligatorias.

### NIVEL 5 · Manos a la obra

#### M15. Cómo armar una PC paso a paso — 6 h 35 min
**Objetivo:** elegir piezas compatibles y armar una PC en orden seguro.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 15.1 | ¿Para qué la quieres? | Uso y presupuesto por porcentajes. | 35 |
| 15.2 | Elegir piezas compatibles | Lista de 12 puntos. | 45 |
| 15.3 | Herramientas y área de trabajo | Antiestática y orden. | 25 |
| 15.4 | Paso 1: CPU y disipador | Triángulo y pasta. | 40 |
| 15.5 | Paso 2: RAM y SSD M.2 | Doble canal. | 30 |
| 15.6 | Paso 3: preparar el gabinete y la fuente | Separadores, ventiladores. | 35 |
| 15.7 | Paso 4: montar la placa y conectar cables | 24 pines, EPS, panel frontal. | 45 |
| 15.8 | Paso 5: tarjeta gráfica, discos y orden de cables | Flujo de aire. | 35 |
| 15.9 | Primer encendido | POST, BIOS, XMP/EXPO. | 35 |
| 15.10 | Sistema, controladores y pruebas | Estabilidad. | 40 |

- **Actividades:** ensamblador virtual; 3 configuraciones; 🟡 reconocer piezas de una PC real desenchufada.
- **Ejemplos:** configuración para estudiante; los 10 errores más comunes.
- **Evaluación:** 20 preguntas (30 min) con ordenar pasos.

#### M16. Mantenimiento, limpieza y solución de problemas — 6 h 40 min
**Objetivo:** mantener una computadora en buen estado y diagnosticar fallas con método.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 16.1 | Mantenimiento preventivo | Calendario. | 30 |
| 16.2 | Limpieza física | Polvo, ventiladores, teclado, pantalla. | 40 |
| 16.3 | Cambiar la pasta térmica | Cuándo y cómo. | 35 |
| 16.4 | Mantenimiento del software | Actualizaciones, espacio, inicio. | 35 |
| 16.5 | El método de 6 pasos | Observar a documentar. | 35 |
| 16.6 | No enciende, no da imagen o pita | Árbol de decisiones. | 40 |
| 16.7 | Está lenta, se congela o se reinicia | RAM, disco, temperatura, malware. | 40 |
| 16.8 | Pantalla azul y arranque fallido | Modo seguro, recuperación. | 40 |
| 16.9 | Internet, wifi, sonido e impresora | Soluciones comunes. | 40 |
| 16.10 | Mejorar una PC vieja | SSD, RAM, reparar o cambiar, reciclaje. | 35 |

- **Actividades:** asistente de diagnóstico; 10 casos; bitácora de mantenimiento.
- **Ejemplos:** laptop que se apaga por polvo; PC de 8 años con SSD.
- **Evaluación:** 20 preguntas (30 min) por casos.

#### M17. Más allá de la PC: otras computadoras y el futuro — 4 h 20 min
**Objetivo:** aplicar lo aprendido a laptops, celulares, servidores y la nube y entender la IA y el futuro.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 17.1 | Laptops por dentro | Batería, calor, piezas soldadas. | 35 |
| 17.2 | Celulares y tablets | SoC, batería, sensores. | 35 |
| 17.3 | Servidores y centros de datos | Detrás de internet. | 30 |
| 17.4 | La nube por dentro | Virtualización y pago por uso. | 30 |
| 17.5 | Inteligencia artificial | Aprender con ejemplos; GPU. | 40 |
| 17.6 | Internet de las cosas | Embebidas en casa y ciudad. | 30 |
| 17.7 | El futuro | Cuántica, chips más pequeños, energía y basura electrónica. | 35 |

- **Actividades:** comparar celular y PC; sensores del celular.
- **Ejemplos:** un celular frente a la computadora del Apolo.
- **Evaluación:** 15 preguntas (25 min).

### CIERRE

#### M18. Proyecto final y evaluación general — 4 h 40 min

| # | Lección | Contenido | Min |
|---|---|---|---|
| 18.1 | Repaso integrador: el viaje completo de un dato | De la tecla al servidor y de regreso. | 40 |
| 18.2 | El proyecto final: guía y rúbrica | Opciones, entregables, criterios. | 30 |
| 18.3 | Taller del proyecto | Desarrollo guiado. | 120 |
| 18.4 | Preparación para el examen | Repaso y práctica. | 30 |
| — | **Examen final** | 40 preguntas. | 60 |

## 4. Proyecto final y evaluación general

**Proyecto (una opción):** A. «Mi PC ideal» · B. «Diagnóstico y rescate» · C. «Explica cómo funciona».
**Rúbrica:** 5 criterios × 4 puntos = 20 (exactitud técnica, compatibilidad o coherencia, claridad, seguridad, presentación); aprueba con 14.

**Evaluación:** mini-quiz de 5 preguntas por lección (156); 17 quizzes de módulo (M1–M17) al 70 % (M14 con críticas obligatorias); diagnóstico en M0; examen final de 40 preguntas al 75 %. **Nota final:** quizzes 40 % + examen 40 % + proyecto 20 %. Certificados por nivel y del curso; insignias.

## 5. La web

`sitios/como-funciona-una-computadora/` — HTML + CSS + JS sin frameworks ni CDN; doble clic o GitHub Pages; rutas `#/…`; datos en `.js`.

- **Buscador** con sinónimos, sin acentos, prefijos y un error; en vivo y con filtros; tecla `/`.
- **Progreso** en `localStorage` (`computadora-progreso-v1`), modo en memoria, exportar/importar/reiniciar; se conserva al recargar.
- **Quizzes**: opción múltiple, V/F, numéricas aleatorias, ordenar pasos, señalar en diagrama.
- **Navegación** por niveles, módulos y lecciones; anterior/siguiente; menú y barra inferior.
- **Responsive**, **modo claro/oscuro**, **accesibilidad** (teclado, `aria-live`, contraste AA, movimiento reducido), impresión.

**Simuladores (18):** S1 Interruptores binarios · S2 Texto a binario · S3 Mezclador RGB y píxeles · S4 Puertas lógicas · S5 Sumador binario · S6 CPU de juguete · S7 Jerarquía de memoria a escala humana · S8 Carrera HDD/SSD/NVMe · S9 Tarjeta madre interactiva · S10 El viaje de un clic · S11 Ensamblador virtual de PC · S12 Viaje de un paquete · S13 Planificador de procesos · S14 Medidor de contraseñas · S15 Detector de phishing · S16 Asistente de diagnóstico · S17 Terminal Linux simulada · S18 Compresión RLE.

**Calculadoras (7):** C1 GB/GiB · C2 Tiempo de descarga · C3 Watts de la fuente · C4 Consumo y costo · C5 Tamaño de imagen, audio y video · C6 Plan de respaldo 3-2-1 · C7 Reparto de presupuesto.

**Extras:** glosario (≈ 200), personajes (≈ 16), línea de tiempo (≈ 40), mitos y verdades, lista de compra.

```
sitios/como-funciona-una-computadora/
├── index.html · estilos.css · icono.svg · LEEME.md
├── js/ app.js · progreso.js · buscador.js · quizzes.js · calculadoras.js · sim-datos.js · sim-logica.js · sim-hardware.js · sim-sistema-red.js
├── datos/ interfaz.js · curso.js · modulo-00.js … modulo-18.js · glosario.js · personajes.js · linea-tiempo.js
└── pruebas/ cargar.js · pruebas-datos.js · pruebas-calculos.js · revisar-idioma.js · pruebas-navegador.js
```

**Pruebas:** datos (156 lecciones, 5 preguntas por mini-quiz, 99 h 35 min, enlaces), cálculos, idioma y navegador (Playwright: rutas sin errores, 390×844 y 1366×768 sin desplazamiento horizontal, tema, progreso tras recargar, buscador, quizzes, simuladores).

**Fases:** 1. Base, M0 y pruebas · 2. Nivel 1 · 3. M4–M7 · 4. M8–M10 y Nivel 3 · 5. Niveles 4 y 5 · 6. M18, extras, pruebas y publicación.

## 6. Publicación

1. `git fetch origin main`. 2. Rama `como-funciona-una-computadora` desde `origin/main`. 3. Commits por fase y push. 4. Pull request a `main`. 5. Fusión; si hay conflicto en `README.md` o `LEEME.md`, conservar las filas de **todos** los cursos (1–10 y el 11). 6. Verificar en GitHub `main`: `sitios/como-funciona-una-computadora/index.html`, fila 11 y el plan.

## 7. Resumen

| Módulo | Lecciones | Horas | Quiz |
|---|---|---|---|
| M0 | 3 | 1 h 05 | Diagnóstico 10 |
| M1 | 9 | 5 h 00 | 15 |
| M2 | 9 | 5 h 55 | 20 |
| M3 | 7 | 4 h 45 | 15 |
| M4 | 10 | 6 h 30 | 20 |
| M5 | 8 | 4 h 55 | 15 |
| M6 | 9 | 5 h 25 | 15 |
| M7 | 9 | 5 h 40 | 15 |
| M8 | 8 | 5 h 00 | 15 |
| M9 | 7 | 4 h 25 | 15 |
| M10 | 8 | 4 h 40 | 15 |
| M11 | 10 | 6 h 45 | 20 |
| M12 | 9 | 5 h 20 | 15 |
| M13 | 10 | 6 h 25 | 20 |
| M14 | 9 | 5 h 30 | 20 (críticas) |
| M15 | 10 | 6 h 35 | 20 |
| M16 | 10 | 6 h 40 | 20 |
| M17 | 7 | 4 h 20 | 15 |
| M18 | 4 | 4 h 40 | Examen final 40 |
| **Total** | **156** | **99 h 35** | **19 + 156 mini-quizzes** |
