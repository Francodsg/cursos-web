registrarModulo({
  id: 18, nivel: 4, quizMin: 25,
  titulo: "Cómo elegir una tarjeta gráfica",
  desc: "Todo lo aprendido se junta aquí: definir tu uso y tu presupuesto, revisar la compatibilidad con tu equipo, leer reseñas sin dejarte engañar, elegir el monitor adecuado, instalar la tarjeta paso a paso y mantenerla en buen estado.",
  objetivos: ["Definir necesidades y presupuesto antes de comprar.", "Comprobar la compatibilidad física, eléctrica y de rendimiento.", "Interpretar reseñas y pruebas de rendimiento.", "Elegir un monitor que aproveche la tarjeta.", "Instalar y mantener una tarjeta gráfica de forma segura."],
  actividad: { min: 60, titulo: "Asistente de elección: 3 configuraciones justificadas", herramienta: "asistente",
    texto: "Con la herramienta «Asistente de elección», crea y guarda tres configuraciones: un gamer de presupuesto bajo, un creador de contenido y alguien que quiere IA local. Para cada una, busca dos tarjetas reales en tiendas de tu país (al menos una de AMD o Intel), revisa compatibilidad y escribe una justificación de 5 líneas con una reseña citada.",
    pasos: ["Configura y guarda las tres opciones en el asistente.", "Busca dos tarjetas reales para cada perfil, con precio en pesos o euros.", "Revisa fuente, tamaño y resolución del monitor.", "Cita una reseña con fecha para cada recomendación.", "Escribe la justificación final."],
    solucion: "Ejemplo orientativo (2025): Gamer de presupuesto bajo (1080p): RTX 5060 o Radeon RX 9060 XT 8 GB / Arc B580 12 GB; fuente de 550 W. Creador de contenido (edición 4K, streaming): RTX 5070 Ti 16 GB o RX 9070 XT 16 GB; revisar codificador AV1 y drivers Studio; fuente de 750 W. IA local: RTX 5060 Ti 16 GB como mínimo económico, RTX 5090 32 GB o una tarjeta usada de 24 GB para modelos grandes; priorizar VRAM y soporte CUDA. Las justificaciones deben citar pruebas con fecha y considerar el precio real en el país." },
  lecciones: [
["18.1", "Define tu uso y tu presupuesto", 35, true, `
? ¿Qué es lo primero que deberías decidir antes de comprar una tarjeta gráfica?
> Definir el uso principal y la resolución objetivo.
> Fijar un presupuesto realista para la tarjeta y el resto del equipo.
> Priorizar características según el uso.
## Empieza por el «para qué»
La mejor tarjeta no es la más cara, sino la que **cumple tu necesidad** al menor costo razonable. Responde primero:
- **¿Qué vas a hacer?** Juegos (¿cuáles?, ¿competitivos o de mundo abierto?), edición de video, 3D, transmisiones, IA local, trabajo de oficina.
- **¿En qué resolución y frecuencia?** 1080p a 60 Hz no exige lo mismo que 1440p a 165 Hz o 4K a 120 Hz.
- **¿Cuánto tiempo quieres que te dure?** Comprar con algo de margen (más VRAM) alarga la vida útil.
## Prioridades según el uso
- **Juegos competitivos** (shooters, MOBA): muchos FPS y baja latencia; importa también una CPU rápida.
- **Juegos de un jugador con gráficos altos:** potencia, VRAM y trazado de rayos con DLSS/FSR.
- **Creadores de video:** codificador AV1, VRAM y estabilidad (drivers Studio).
- **3D y render:** núcleos RT, VRAM y compatibilidad con OptiX o el motor que uses.
- **IA local:** **VRAM** sobre todo, y compatibilidad con CUDA (lección 22.7).
- **Oficina y estudio:** probablemente una GPU integrada sea suficiente.
## El presupuesto
- Decide un **monto máximo** para la tarjeta, sin olvidar que quizá necesites una **fuente nueva** o un **gabinete** más grande.
- Una regla común en PC para juegos: la tarjeta gráfica suele llevarse entre el **30 y el 45 %** del presupuesto total del equipo.
- No conviene poner una tarjeta muy cara en una PC con una CPU muy vieja (cuello de botella, lección 18.2).
- Considera el **costo eléctrico** a lo largo de los años (herramienta «Fuente y costo eléctrico»).
## Nuevo, usado o generación anterior
Con el mismo dinero puedes elegir una tarjeta nueva de gama menor, una de generación anterior en oferta o una usada de gama mayor. Cada opción tiene ventajas: garantía y funciones nuevas (nuevo), precio (generación anterior) o potencia por dinero con más riesgo (usado, lección 17.3).
## Evita la «mejora infinita»
Siempre habrá una tarjeta un poco mejor por un poco más. Fija tu meta (por ejemplo, «1440p a más de 90 FPS en estos tres juegos») y elige la tarjeta más barata que la cumpla con margen.
! Elegir por necesidad | Antes de comprar, define el uso, la resolución y frecuencia del monitor, cuánto quieres que dure y el presupuesto total (incluida la fuente). La mejor tarjeta es la más barata que cumple tu meta con algo de margen.
@ Ana, estudiante de diseño en Ciudad de México, define su meta: editar video 4K y jugar en 1440p. Con 14.000 pesos de presupuesto para la tarjeta, la «RTX Ejemplo» de 16 GB cumple con margen.
# El peso de la GPU en una PC gamer | Las guías de armado de PC de medios especializados (por ejemplo, Tom's Hardware y PC Gamer) suelen recomendar destinar a la tarjeta gráfica entre un tercio y casi la mitad del presupuesto de una PC para juegos, porque es la pieza que más influye en los FPS. | Guías de armado de PC de medios especializados (2024–2025).
% Qué priorizar según el uso | 2025 | Recomendaciones generales de reseñas especializadas
| Uso | Prioridad principal | Prioridad secundaria |
| Juegos competitivos | FPS altos y baja latencia | CPU rápida |
| Juegos de mundo abierto | Potencia y VRAM | Trazado de rayos con DLSS/FSR |
| Edición de video | Codificador AV1 y VRAM | Drivers estables |
| 3D y render | Núcleos RT y VRAM | Compatibilidad del programa |
| IA local | VRAM | Soporte de CUDA |
~ «La tarjeta más cara siempre es la mejor compra.» La mejor es la que cumple tu meta al menor costo.
~ «Solo importa el precio de la tarjeta.» También la fuente, el gabinete, el monitor y la electricidad.
~ «Para trabajar en oficina necesito una tarjeta potente.» Una GPU integrada suele bastar.
* Escribe tu «ficha de necesidades»: uso principal, tres programas o juegos, resolución y Hz del monitor, años de uso esperados y presupuesto máximo. Luego decide la gama (entrada, media, alta o entusiasta). | Ejemplo: uso: juegos y edición; programas: un juego competitivo, uno de mundo abierto y DaVinci Resolve; monitor 1440p a 144 Hz; 4 años; presupuesto 9.000 pesos o 450 euros → gama media (5060 Ti 16 GB, RX 9060 XT 16 GB).
Q: ¿Qué deberías decidir primero al elegir una tarjeta? | El color | *El uso principal y la resolución objetivo | La marca de la caja | El número de ventiladores | El uso define todo lo demás.
Q: Para IA local, ¿qué característica suele importar más? | Las luces RGB | *La cantidad de VRAM | El tamaño de la caja | El número de salidas de video | El modelo debe caber en la memoria.
VF: En una PC gamer, la tarjeta gráfica suele llevarse entre un tercio y casi la mitad del presupuesto. | V | Es la pieza que más influye en los FPS.
Q: ¿Qué riesgo tiene poner una tarjeta muy cara en una PC con una CPU muy vieja? | Que se queme | *Un cuello de botella que impide aprovecharla | Que no encienda la pantalla | Ninguno | La CPU limita el rendimiento.
N: Si tu PC gamer cuesta 25.000 pesos y destinas el 40 % a la tarjeta, ¿cuánto puedes gastar en ella? | 10000 | 0 | MXN | 25.000 × 0,40 = 10.000.
= Define uso, resolución, duración esperada y presupuesto.
= Las prioridades cambian según juegos, creación, 3D o IA.
= Incluye la fuente, el gabinete y la electricidad en el presupuesto.
= Considera nuevo, generación anterior o usado.
= Elige la tarjeta más barata que cumpla tu meta con margen.
& presupuesto, resolución, uso, VRAM, cuello de botella, vida útil
`],
["18.2", "Compatibilidad: PCIe, tamaño, fuente y cuello de botella con la CPU", 45, true, `
? ¿Qué puede impedir que una tarjeta nueva funcione bien en tu computadora?
> Comprobar la compatibilidad física (tamaño, ranuras, conectores).
> Comprobar la compatibilidad eléctrica (fuente).
> Detectar posibles cuellos de botella con la CPU, la RAM y PCIe.
## 1. ¿Cabe?
- **Largo:** el manual del gabinete indica el largo máximo de tarjeta (por ejemplo, 330 mm). Las tarjetas de gama alta pueden medir más de 340 mm.
- **Grosor:** cuántas **ranuras** ocupa (2, 2,5, 3 o 4). Revisa que no tape otras tarjetas o conectores.
- **Altura:** algunas tarjetas son más altas que el soporte; con el conector de energía y el cable, pueden chocar con el panel lateral.
- **Peso:** tarjetas de más de 1,5–2 kg necesitan un **soporte** para no doblar la ranura (muchas lo incluyen).
- En gabinetes pequeños (mini-ITX), busca modelos **compactos**.
## 2. ¿La fuente aguanta?
- Calcula la potencia recomendada (lección 9.3) y compara con tu fuente.
- Revisa que la fuente tenga los **conectores** necesarios (8 pines o 12V-2x6) o usa el adaptador incluido.
- Una fuente vieja o de mala calidad puede causar reinicios aunque tenga suficientes watts.
## 3. PCIe
Las tarjetas modernas usan **PCIe 4.0 o 5.0** de 16 líneas, pero son compatibles con versiones anteriores. En una placa con PCIe 3.0, una tarjeta de gama alta pierde un poco de rendimiento (normalmente pocos puntos porcentuales). El problema mayor es con tarjetas de **8 líneas** (x8), como algunas de gama de entrada, en placas PCIe 3.0: ahí la pérdida puede ser mayor, sobre todo si la VRAM se llena.
## 4. ¿La CPU frena a la GPU?
Un **cuello de botella de CPU** ocurre cuando el procesador no prepara los fotogramas tan rápido como la GPU puede dibujarlos. Se nota más:
- a **resoluciones bajas** (1080p) y con muchos FPS;
- en juegos con mucha simulación (estrategia, mundos abiertos con muchos personajes).
Cómo detectarlo: si la GPU está al 60–70 % de uso y los FPS no suben al bajar los gráficos, la CPU probablemente limita. Una tarjeta tope de gama con una CPU de hace muchos años desperdicia parte de su potencia; en 4K el efecto es menor.
## 5. RAM, almacenamiento y sistema
- **RAM:** 16 GB es lo mínimo razonable para juegos en 2025; 32 GB para creación e IA.
- **Almacenamiento:** un SSD acelera la carga de juegos y texturas.
- **Sistema operativo y BIOS:** algunas tarjetas nuevas requieren activar **UEFI** o actualizar el BIOS de la placa base en equipos viejos. Funciones como **Resizable BAR** (que permite a la CPU acceder a toda la VRAM) mejoran el rendimiento en algunas tarjetas, sobre todo en Intel Arc, que casi la exige.
## 6. Monitor y salidas
Comprueba que tu monitor tenga **DisplayPort** o **HDMI** compatible con la resolución y frecuencia que quieres (lección 18.4).
! Compatibilidad | Antes de comprar, verifica que la tarjeta quepa (largo, ranuras, altura, peso), que la fuente tenga potencia y conectores suficientes, la versión de PCIe, que la CPU y la RAM no sean un cuello de botella, y que la placa y el monitor la soporten.
@ Antes de comprar la «RTX Ejemplo» (285 mm, 2,5 ranuras, 250 W), Ana mide su gabinete (máximo 320 mm), revisa su fuente (650 W con dos conectores de 8 pines) y su CPU (de seis núcleos de 2023). Todo es compatible.
# Resizable BAR en Intel Arc | Intel indicó desde el lanzamiento de sus GPU Arc (2022) que la función Resizable BAR debía estar activada en el sistema para obtener el rendimiento esperado, y las reseñas mostraron caídas importantes de FPS en equipos sin ella. | Guías de Intel para GPU Arc (2022–2024) y reseñas de medios especializados.
% Lista de compatibilidad | 2025 | Recomendaciones de fabricantes y guías de armado
| Revisar | Cómo |
| Largo y ranuras | Manual del gabinete y ficha de la tarjeta |
| Fuente | Potencia recomendada y conectores |
| PCIe | Versión de la placa base (3.0, 4.0, 5.0) |
| CPU | Comparar con pruebas que usan CPU similares |
| RAM | 16 GB mínimo para juegos; 32 GB para creación |
| BIOS | UEFI y Resizable BAR activados |
~ «Si entra en la ranura, es compatible.» También importan el tamaño, la fuente, la CPU y el BIOS.
~ «PCIe 3.0 hace inútil una tarjeta moderna.» Normalmente se pierde poco, salvo en tarjetas x8 con poca VRAM.
~ «Una GPU tope de gama compensa una CPU vieja.» Puede quedar limitada por la CPU.
* Revisa tu equipo (o uno de ejemplo): largo máximo del gabinete, potencia y conectores de la fuente, versión de PCIe y modelo de CPU. Elige una tarjeta y verifica los seis puntos de la tabla. | Ejemplo: gabinete hasta 330 mm, fuente de 650 W con 2 × 8 pines, PCIe 4.0, CPU de 6 núcleos de 2022, 16 GB de RAM. Una tarjeta de 300 mm y 250 W es compatible; una de 357 mm y 575 W no (no cabe y la fuente no alcanza).
Q: ¿Qué dato del gabinete hay que comparar con la tarjeta? | Su color | *El largo máximo de tarjeta | El número de USB | El peso del gabinete | Las tarjetas de gama alta pueden medir más de 340 mm.
Q: ¿Cuándo se nota más un cuello de botella de CPU? | En 4K con pocos FPS | *En resoluciones bajas y con muchos FPS | Nunca | Solo en laptops | La CPU no prepara fotogramas tan rápido.
VF: Las tarjetas PCIe 4.0 funcionan en placas PCIe 3.0, normalmente con poca pérdida de rendimiento. | V | El problema es mayor en tarjetas x8.
Q: ¿Qué función casi exigen las GPU Intel Arc para rendir bien? | Optimus | *Resizable BAR | SLI | Max-Q | Permite a la CPU acceder a toda la VRAM.
Q: ¿Para qué sirve el soporte que incluyen algunas tarjetas pesadas? | Para enfriar | *Para evitar que la tarjeta se doble o dañe la ranura | Para conectar el monitor | Es decorativo | Las tarjetas de más de 1,5–2 kg lo necesitan.
= Comprueba que la tarjeta quepa: largo, ranuras, altura y peso.
= Comprueba la fuente: potencia, calidad y conectores.
= PCIe es compatible hacia atrás, con poca pérdida en general.
= Evita un cuello de botella con la CPU y ten suficiente RAM.
= Revisa BIOS, UEFI, Resizable BAR y las salidas del monitor.
& compatibilidad, PCIe, ranura, fuente de poder, cuello de botella, Resizable BAR, UEFI
`],
["18.3", "Leer reseñas y pruebas de rendimiento (benchmarks)", 45, true, `
? Si una reseña dice que una tarjeta da «120 FPS», ¿qué preguntas deberías hacerte antes de creerle?
> Interpretar una prueba de rendimiento: FPS promedio, 1 % bajo y condiciones.
> Distinguir pruebas con y sin escalado o generación de fotogramas.
> Identificar fuentes confiables y señales de alerta.
## Qué es un benchmark
Un **benchmark** (prueba de rendimiento) mide cómo rinde una tarjeta en condiciones controladas: un juego o programa, una escena fija, una resolución y unos ajustes. Las buenas reseñas prueban muchas tarjetas con el **mismo equipo** (misma CPU, RAM, drivers) para que la comparación sea justa.
## Qué mirar en los resultados
- **FPS promedio:** la cifra principal.
- **1 % bajo** (o 0,1 % bajo): el promedio del 1 % de los fotogramas más lentos. Indica tirones; dos tarjetas con el mismo promedio pueden sentirse distintas si una tiene un 1 % bajo mucho peor.
- **Tiempo por fotograma** (*frametime*): la gráfica de cuánto tardó cada fotograma; una línea plana es mejor.
- **Resolución y ajustes:** 1080p, 1440p o 4K; bajos, altos o ultra; con o sin trazado de rayos.
- **Escalado y generación de fotogramas:** ¿se usó DLSS, FSR o XeSS? ¿En qué modo? ¿Con generación de fotogramas? Los FPS con generación de fotogramas **no son comparables** directamente con FPS nativos, porque parte de las imágenes las genera la IA y la latencia no mejora igual (lección 22.4).
- **Consumo, temperaturas y ruido:** importantes para la experiencia y el costo.
- **Promedio de muchos juegos:** un juego puede favorecer a una marca; el promedio de 15–25 juegos es más confiable.
## Rendimiento por dinero
Muchas reseñas calculan **FPS por cada dólar** (o «costo por fotograma»): divide el precio entre los FPS promedio. Hazlo con los **precios de tu país**, porque los de EE. UU. pueden no aplicarse.
## Fuentes confiables
Busca medios con métodos públicos y muchas pruebas, por ejemplo: **TechPowerUp**, **Digital Foundry**, **Gamers Nexus**, **Hardware Unboxed**, **ComputerBase**, **Tom's Hardware**, y en español, medios y creadores que muestren su metodología. Compara **varias** reseñas.
## Señales de alerta
- Pruebas sin especificar el equipo, la resolución o los ajustes.
- Comparar FPS con generación de fotogramas contra FPS nativos de otra tarjeta, como si fueran iguales.
- Usar solo uno o dos juegos elegidos.
- Gráficas con el eje cortado que exageran las diferencias.
- «Reseñas» que en realidad son publicidad pagada sin aclararlo.
- Las presentaciones de los fabricantes, que eligen las condiciones más favorables.
! Leer un benchmark | Mira el FPS promedio y el 1 % bajo, la resolución, los ajustes, si se usó escalado o generación de fotogramas, el equipo de prueba y el promedio de muchos juegos. Compara varias reseñas independientes y calcula el rendimiento por dinero con precios de tu país.
@ Ana lee cuatro reseñas de la «RTX Ejemplo»: en 1440p promedia 98 FPS sin DLSS en 20 juegos, con un 1 % bajo de 76. Con generación de fotogramas, 170 FPS, pero sabe que esa cifra no es comparable con la de una tarjeta sin esa función.
# La polémica de «5070 = 4090» | En CES 2025, Jensen Huang afirmó que la RTX 5070 ofrecía rendimiento de RTX 4090 «gracias a la IA», comparación basada en la generación múltiple de fotogramas de DLSS 4. Las reseñas independientes mostraron que sin generación de fotogramas la 5070 rinde muy por debajo de la 4090, lo que generó críticas sobre las comparaciones de marketing. | Presentación de NVIDIA en CES (6 de enero de 2025) y reseñas de la RTX 5070 (marzo de 2025).
% Cómo calcular el costo por fotograma | Ejemplo del curso | Precios y FPS ficticios para practicar
| Tarjeta | Precio | FPS promedio en 1440p | Costo por fotograma |
| Tarjeta A | 11.000 MXN | 95 | 116 MXN |
| Tarjeta B | 9.000 MXN | 82 | 110 MXN |
| Tarjeta C | 15.000 MXN | 120 | 125 MXN |
~ «Más FPS con generación de fotogramas es lo mismo que más FPS reales.» No es comparable directamente; la latencia no mejora igual.
~ «Una sola reseña basta.» Conviene comparar varias.
~ «Los números del fabricante son la mejor referencia.» Eligen las condiciones más favorables.
* Con la tabla, ¿qué tarjeta tiene el mejor costo por fotograma? ¿Cuál elegirías si necesitas al menos 90 FPS? Explica. | Mejor costo por fotograma: B (110 MXN por FPS). Pero si necesitas al menos 90 FPS, B (82) no llega; A (95) cumple con menor costo por fotograma que C, así que A sería la elección.
N: Una tarjeta cuesta 12.000 pesos y da 100 FPS. ¿Cuál es su costo por fotograma en pesos? | 120 | 0 | MXN | 12.000 ÷ 100 = 120.
Q: ¿Qué indica el «1 % bajo» de FPS? | El FPS máximo | *El promedio del 1 % de los fotogramas más lentos, que revela tirones | El consumo | La temperatura | Es clave para la fluidez.
VF: Los FPS con generación de fotogramas no son directamente comparables con FPS nativos. | V | Parte de las imágenes las genera la IA y la latencia no mejora igual.
Q: ¿Por qué es mejor un promedio de muchos juegos? | Porque es más bonito | *Porque un solo juego puede favorecer a una marca | Porque es obligatorio | Porque mide la temperatura | 15–25 juegos dan una idea más fiable.
Q: ¿Cuál es una señal de alerta en una reseña? | Usar muchos juegos | *No especificar el equipo, la resolución ni los ajustes | Publicar el método | Mostrar el 1 % bajo | Sin condiciones, no se puede comparar.
= Un benchmark mide el rendimiento en condiciones controladas.
= Mira FPS promedio, 1 % bajo, resolución, ajustes y escalado.
= La generación de fotogramas no es comparable con FPS nativos.
= Compara varias reseñas y calcula el costo por fotograma con precios locales.
= Desconfía de pruebas sin método y del marketing.
& benchmark, FPS, 1 % bajo, frametime, costo por fotograma, generación de fotogramas, reseña
`],
["18.4", "Monitor: 1080p, 1440p, 4K, Hz, G-SYNC y FreeSync", 40, false, `
? ¿De qué sirve una tarjeta capaz de dar 200 FPS si tu monitor solo muestra 60?
> Elegir la resolución y la frecuencia de monitor adecuadas para una tarjeta.
> Explicar el tiempo de respuesta, los tipos de panel y el HDR.
> Configurar G-SYNC o FreeSync y las conexiones correctas.
## La tarjeta y el monitor van juntos
El monitor decide cuánto aprovechas la tarjeta. Dos datos principales:
- **Resolución:** 1080p, 1440p o 4K (lección 1.5). En un monitor de 24 pulgadas, 1080p se ve bien; en 27 pulgadas, 1440p es el punto ideal para muchos; en 32 pulgadas o más, 4K.
- **Frecuencia de actualización (Hz):** 60, 144, 165, 240 Hz o más. Más Hz = movimiento más fluido, siempre que la tarjeta produzca esos FPS.
Regla práctica: elige el monitor según la tarjeta (o al revés) para que la GPU pueda acercarse a los Hz del monitor en tus juegos.
## Tiempo de respuesta y paneles
- **Tiempo de respuesta:** lo que tarda un píxel en cambiar de color; si es lento, aparecen estelas en el movimiento.
- **Tipos de panel:**
- **IPS:** buenos colores y ángulos de visión; muy común en monitores para juegos.
- **VA:** buen contraste (negros profundos), a veces más lento.
- **TN:** rápido y barato, con peores colores (cada vez menos usado).
- **OLED:** negros perfectos, contraste infinito y respuesta casi instantánea; más caro y con riesgo de desgaste por imágenes fijas.
## HDR
El **alto rango dinámico** (HDR) muestra luces más brillantes y sombras más detalladas. Un buen HDR necesita mucho brillo y control local de la luz (OLED o retroiluminación por zonas). Muchos monitores baratos dicen «HDR» pero lo hacen mal; revisa certificaciones como **DisplayHDR** y las reseñas.
## G-SYNC y FreeSync
Si los FPS de la tarjeta no coinciden con los Hz del monitor, aparecen desgarros o tirones. La **frecuencia de actualización variable** hace que el monitor espere a la GPU:
- **G-SYNC** (NVIDIA): con módulo propio en algunos monitores, o **G-SYNC Compatible**, que funciona con el estándar abierto.
- **FreeSync** (AMD): basado en el estándar abierto VESA Adaptive-Sync; las tarjetas NVIDIA también pueden usarlo como «G-SYNC Compatible».
Para jugar, conviene activar la sincronización variable y, a menudo, **limitar los FPS** un poco por debajo de los Hz del monitor.
## Conexiones
- **DisplayPort 1.4** o **2.1:** el preferido para PC; DP 2.1 (soportado por las RTX 50 y las Radeon recientes) permite altas resoluciones y frecuencias.
- **HDMI 2.1:** necesario para 4K a 120 Hz en televisores y consolas.
- Usa cables certificados de la versión correcta y conecta el monitor a la **tarjeta gráfica**, no a la salida de la placa base (un error muy común).
! Monitor adecuado | Elige resolución y frecuencia que tu tarjeta pueda aprovechar (1080p a 144 Hz para gama de entrada, 1440p a 144–165 Hz para gama media, 4K para gama alta). Activa G-SYNC o FreeSync, usa DisplayPort o HDMI 2.1 y conecta el cable a la tarjeta, no a la placa base.
@ Ana combina la «RTX Ejemplo» con un monitor IPS de 27 pulgadas, 1440p y 165 Hz, compatible con G-SYNC. Conecta el cable DisplayPort a la tarjeta y limita los FPS a 160.
# El estándar Adaptive-Sync | VESA añadió Adaptive-Sync a DisplayPort 1.2a en 2014; AMD lo popularizó con la marca FreeSync. En 2019 NVIDIA empezó a permitir G-SYNC en monitores compatibles con este estándar abierto (G-SYNC Compatible), además de los que usan su módulo propio. | Comunicados de VESA (2014), AMD y NVIDIA (CES 2019).
% Combinaciones recomendadas | 2025 | Recomendaciones generales de reseñas
| Gama de tarjeta | Monitor sugerido |
| Entrada | 1080p, 144–165 Hz |
| Media | 1440p, 144–165 Hz |
| Alta | 1440p a 240 Hz o 4K a 120–144 Hz |
| Entusiasta | 4K a 144–240 Hz, OLED |
~ «Más Hz siempre se nota.» Solo si la tarjeta produce esos FPS.
~ «Cualquier monitor con HDR se ve espectacular.» Muchos HDR baratos se ven mal.
~ «Da igual dónde conecte el cable.» Debe ir a la tarjeta, no a la placa base.
* Calcula cuántos FPS necesitas para aprovechar un monitor de 165 Hz y cuántos milisegundos tiene la GPU por fotograma. ¿Qué gama de tarjeta elegirías para 1440p en juegos exigentes? | 165 FPS → 1.000 ÷ 165 ≈ 6,1 ms por fotograma. Para 1440p en juegos exigentes a esos FPS, gama media-alta o alta (5070 Ti, 9070 XT), o gama media con DLSS/FSR.
Q: ¿Qué resolución suele ser ideal en un monitor de 27 pulgadas para juegos? | 720p | *1440p | 8K | 480p | Es un buen equilibrio entre nitidez y exigencia.
Q: ¿Qué hacen G-SYNC y FreeSync? | Aumentan la resolución | *Ajustan la frecuencia del monitor a los FPS de la GPU | Enfrían el monitor | Comprimen video | Evitan desgarros y tirones.
VF: Un error común es conectar el monitor a la salida de video de la placa base en lugar de a la tarjeta. | V | Así no se usa la tarjeta gráfica.
Q: ¿Qué tipo de panel ofrece negros perfectos y respuesta casi instantánea? | TN | IPS | VA | *OLED | Es más caro y puede desgastarse con imágenes fijas.
N: ¿Cuántos milisegundos hay por fotograma a 144 Hz? (1.000 ÷ 144, redondea a un decimal) | 6,9 | 2 | ms | 1.000 ÷ 144 ≈ 6,9 ms.
= La resolución y los Hz del monitor deben ir con la potencia de la tarjeta.
= El tiempo de respuesta y el tipo de panel afectan la experiencia.
= El buen HDR exige brillo y control local de la luz.
= G-SYNC y FreeSync sincronizan monitor y GPU.
= Usa DisplayPort o HDMI 2.1 conectado a la tarjeta.
& monitor, frecuencia de actualización, Hz, G-SYNC, FreeSync, OLED, HDR, DisplayPort, HDMI 2.1
`],
["18.5", "Instalación paso a paso", 45, false, `
? ¿Qué puede salir mal al instalar una tarjeta gráfica y cómo evitarlo?
> Instalar físicamente una tarjeta gráfica de forma segura.
> Preparar el software antes y después de la instalación.
> Resolver los problemas más comunes del primer arranque.
## Antes de empezar
- Descarga el **driver** más reciente para tu tarjeta desde la página oficial (NVIDIA, AMD o Intel) y guárdalo.
- Si cambias de marca (por ejemplo, de AMD a NVIDIA), considera desinstalar el driver anterior; en casos de problemas, la herramienta gratuita **DDU** (*Display Driver Uninstaller*) limpia los restos (lección 19.4).
- Ten a mano un **destornillador** de cruz, buena luz y una superficie despejada.
- **Apaga** la computadora, desconecta el cable de corriente y presiona el botón de encendido unos segundos para descargar la energía residual.
- Toca una parte metálica del gabinete para descargar la **electricidad estática** de tu cuerpo (o usa una pulsera antiestática). Evita trabajar sobre alfombras.
## Instalación física
- Abre el panel lateral del gabinete.
- Si hay una tarjeta vieja: desconecta sus cables de energía, quita los tornillos del soporte, libera la **traba** de la ranura PCIe y sácala con cuidado.
- Retira las tapas metálicas de las ranuras traseras que ocupará la nueva tarjeta.
- Inserta la tarjeta en la **ranura PCIe x16 superior** (la más cercana al procesador, normalmente la que tiene todas las líneas), presionando de manera uniforme hasta que la traba haga clic.
- Atornilla el soporte al gabinete.
- Conecta los **cables de energía** hasta el fondo (con el 12V-2x6, sin doblar el cable justo a la salida, lección 9.3).
- Coloca el **soporte antipandeo** si la tarjeta es pesada.
- Revisa que ningún cable toque los ventiladores. Cierra el gabinete.
- Conecta el monitor a la **tarjeta** (no a la placa base).
## Primer arranque y software
- Enciende el equipo. Si no hay imagen, revisa el cable del monitor, los conectores de energía y que la tarjeta esté bien insertada.
- Instala el **driver** descargado (o desde la NVIDIA App o el software de AMD o Intel) y reinicia.
- Comprueba en el administrador de dispositivos o en GPU-Z que la tarjeta se detecta correctamente y funciona en PCIe x16.
- En el panel de Windows, revisa que la **frecuencia del monitor** esté en su valor máximo (por ejemplo, 165 Hz, no 60).
- Activa G-SYNC o FreeSync y prueba un juego.
## Problemas frecuentes
- **Sin imagen:** monitor conectado a la placa base, conector de energía flojo o tarjeta mal insertada.
- **Reinicios al jugar:** fuente insuficiente o de mala calidad, o un cable en cadena.
- **Rendimiento bajo:** driver viejo, monitor a 60 Hz, tarjeta en una ranura x4 o modo de energía limitado.
- **Pitidos al arrancar:** la placa avisa de un problema; consulta su manual.
! Instalar una tarjeta | Descarga el driver, apaga y desconecta el equipo, descarga la estática, inserta la tarjeta en la ranura PCIe x16 superior hasta el clic, atorníllala, conecta la energía hasta el fondo, coloca el soporte, conecta el monitor a la tarjeta, instala el driver y revisa la frecuencia del monitor.
@ Ana instala su «RTX Ejemplo» en 25 minutos. Al principio no hay imagen: había conectado el monitor a la placa base. Lo cambia a la tarjeta, instala el driver y pone el monitor a 165 Hz.
# El monitor en la placa base | Los foros de soporte de NVIDIA, AMD y de los fabricantes de placas base incluyen entre las primeras recomendaciones para «tarjeta nueva sin imagen» o «rendimiento bajo» comprobar que el cable del monitor esté conectado a la tarjeta gráfica y no a la salida de video de la placa base. | Guías de solución de problemas de NVIDIA, AMD y fabricantes de placas base.
% Lista de instalación | 2025 | Guías de instalación de NVIDIA, AMD e Intel
| Paso | Hecho |
| Descargar el driver | ☐ |
| Apagar, desconectar y descargar estática | ☐ |
| Insertar en la ranura PCIe x16 superior | ☐ |
| Atornillar y conectar energía hasta el fondo | ☐ |
| Conectar el monitor a la tarjeta | ☐ |
| Instalar el driver y revisar los Hz | ☐ |
~ «Se puede instalar con el equipo encendido.» Siempre apagado y desconectado.
~ «Cualquier ranura PCIe da lo mismo.» La superior x16 suele ser la que tiene todas las líneas.
~ «Si no hay imagen, la tarjeta está dañada.» Casi siempre es el cable, la energía o la inserción.
* Ordena los pasos de instalación y escribe qué revisarías primero si después de instalar no hay imagen. | Orden: descargar driver → apagar y desconectar → descargar estática → retirar la tarjeta vieja → insertar la nueva → atornillar → conectar energía → soporte → cerrar → monitor a la tarjeta → encender → instalar driver → revisar Hz. Sin imagen: cable del monitor en la tarjeta, conectores de energía firmes, tarjeta bien insertada.
O: Ordena los pasos para instalar una tarjeta. | Apagar y desconectar el equipo ; Insertar la tarjeta en la ranura PCIe ; Conectar los cables de energía ; Conectar el monitor a la tarjeta ; Instalar el driver | Siempre con el equipo apagado.
Q: ¿Por qué hay que tocar una parte metálica del gabinete antes de manipular la tarjeta? | Para limpiarla | *Para descargar la electricidad estática del cuerpo | Para enfriarla | Por costumbre | La estática puede dañar componentes.
VF: Si la tarjeta es pesada, conviene usar un soporte para evitar que se doble. | V | Muchas tarjetas lo incluyen.
Q: ¿Cuál es una causa común de reinicios al jugar tras instalar una tarjeta? | El color del gabinete | *Una fuente insuficiente o de mala calidad | Un monitor de 144 Hz | Demasiada RAM | Los picos de consumo la superan.
Q: ¿Qué hay que revisar en Windows después de instalar el driver? | El fondo de pantalla | *Que la frecuencia del monitor esté en su valor máximo | El volumen | La hora | Muchos monitores quedan a 60 Hz por defecto.
= Prepara el driver y apaga y desconecta el equipo.
= Descarga la estática y usa la ranura PCIe x16 superior.
= Conecta la energía hasta el fondo y usa el soporte si es pesada.
= Conecta el monitor a la tarjeta e instala el driver.
= Revisa los Hz del monitor y resuelve los problemas comunes.
& instalación, ranura PCIe, electricidad estática, driver, DDU, soporte antipandeo
`],
["18.6", "Mantenimiento, temperaturas y garantía", 35, false, `
? ¿Qué hay que hacer para que una tarjeta gráfica dure muchos años?
> Monitorear temperaturas y comportamiento de la tarjeta.
> Hacer un mantenimiento básico seguro.
> Saber cuándo y cómo usar la garantía.
## Vigilar la salud de la tarjeta
Con programas como **GPU-Z**, **HWiNFO**, **MSI Afterburner** o la superposición de la **NVIDIA App** puedes ver la temperatura del chip, la del punto más caliente (*hotspot*), la de la memoria, el uso, la frecuencia y la velocidad de los ventiladores. Orientación general:
- **Chip** jugando: entre 60 y 80 °C es habitual; muchas tarjetas aceptan más, pero sostener temperaturas cercanas a su límite indica mala ventilación.
- **Hotspot**: suele estar 10–20 °C por encima de la temperatura del chip.
- **Memoria GDDR6X/GDDR7**: puede llegar a 80–95 °C sin problema según el fabricante.
Si las temperaturas suben con los meses, probablemente hay **polvo** o la pasta térmica envejeció.
## Limpieza
- Cada **3 a 6 meses** (más si hay mascotas o mucho polvo), limpia los filtros del gabinete.
- Con el equipo apagado y desconectado, usa **aire comprimido** en ráfagas cortas para quitar el polvo de las aletas, **sujetando los ventiladores** para que no giren demasiado rápido (podría dañarlos).
- No uses aspiradoras directamente sobre los componentes (generan estática).
- Mantén un buen **flujo de aire** en el gabinete: entrada de aire fresco al frente o abajo y salida arriba o atrás.
## Pasta térmica y ventiladores
Después de varios años, cambiar la pasta térmica puede bajar varios grados la temperatura, pero implica **desarmar** la tarjeta: en muchos casos anula la garantía y hay riesgo de dañar las almohadillas térmicas. Si la tarjeta todavía tiene garantía, mejor contactar al fabricante. Los ventiladores ruidosos se pueden cambiar por repuestos del mismo modelo.
## Software
- Actualiza el **driver** cuando haya mejoras para tus juegos o correcciones de seguridad, pero no es obligatorio instalar cada versión.
- Evita modificar el BIOS de la tarjeta.
- Si haces overclock y aparecen fallas, vuelve a los valores de fábrica.
## La garantía
- Guarda la **factura** y la caja.
- Lee las condiciones: duración (de 2 a 3 años en general; 3 años legales en la UE), si es con la tienda o con la marca, si es transferible y qué la anula (abrir la tarjeta, modificar el BIOS, daños físicos).
- Si hay un problema (artefactos, apagones, ventiladores que no giran), documenta con fotos o videos, prueba en otro equipo si puedes y contacta primero a la tienda o al fabricante.
## Fin de vida
Cuando la tarjeta ya no te sirva, puedes **venderla**, regalarla o llevarla a un centro de **reciclaje de electrónicos**: contiene metales valiosos y materiales que no deben ir a la basura común.
! Mantenimiento de una tarjeta | Vigila temperaturas con programas como GPU-Z o HWiNFO, limpia el polvo cada pocos meses con aire comprimido y el equipo apagado, mantén buen flujo de aire, actualiza drivers con criterio, guarda la factura para la garantía y recicla la tarjeta al final de su vida útil.
@ Tres años después, la «RTX Ejemplo» de Ana se calienta 8 °C más que al principio. Limpia el polvo de las aletas con aire comprimido y la temperatura vuelve casi a la normalidad.
# Temperaturas de la memoria | Micron, fabricante de la GDDR6X, indicó que su memoria puede operar con temperaturas de unión del orden de 95 °C o más, y medios especializados observaron temperaturas de memoria de 90–100 °C en algunas tarjetas RTX 30 durante minería, lo que llevó a varias marcas a mejorar las almohadillas térmicas. | Hojas técnicas de Micron y reportes de medios especializados (2021).
% Calendario de mantenimiento | 2025 | Recomendaciones generales de fabricantes
| Tarea | Frecuencia |
| Revisar temperaturas | Cuando notes ruido o caídas de FPS |
| Limpiar filtros y polvo | Cada 3–6 meses |
| Actualizar drivers | Cuando haya mejoras o correcciones importantes |
| Cambiar pasta térmica | Tras varios años, fuera de garantía |
~ «Las tarjetas no necesitan mantenimiento.» El polvo eleva las temperaturas con el tiempo.
~ «Se puede limpiar con aspiradora.» Genera estática; es mejor el aire comprimido.
~ «Abrir la tarjeta no afecta la garantía.» En muchas marcas la anula.
* Instala GPU-Z o HWiNFO (o usa la NVIDIA App) y registra temperatura, uso y frecuencia de tu GPU en reposo y tras 15 minutos de juego. ¿Están en rangos normales? | Respuesta según tu equipo. En reposo suele estar entre 30 y 50 °C; jugando, entre 60 y 80 °C en el chip, con el hotspot 10–20 °C más alto. Si el chip supera de forma sostenida los 85 °C, revisa el polvo y el flujo de aire.
Q: ¿Cada cuánto conviene limpiar el polvo del equipo? | Cada 10 años | *Cada 3 a 6 meses | Cada día | Nunca | Más seguido si hay mascotas o mucho polvo.
Q: ¿Por qué hay que sujetar los ventiladores al usar aire comprimido? | Para que no se ensucien | *Para que no giren demasiado rápido y se dañen | Para enfriarlos | Por estética | Las ráfagas pueden hacerlos girar muy rápido.
VF: Abrir la tarjeta para cambiar la pasta térmica puede anular la garantía en muchas marcas. | V | Si tiene garantía, mejor contactar al fabricante.
Q: ¿Qué indica que las temperaturas suban con los meses? | Que la tarjeta es más rápida | *Que probablemente hay polvo o la pasta térmica envejeció | Que el monitor es nuevo | Nada | Conviene limpiar.
Q: ¿Qué hacer con una tarjeta que ya no sirve? | Tirarla a la basura común | *Venderla, regalarla o llevarla a reciclaje de electrónicos | Quemarla | Enterrarla | Contiene metales valiosos.
= Vigila temperaturas con GPU-Z, HWiNFO o la NVIDIA App.
= Limpia el polvo cada 3–6 meses con el equipo apagado.
= Mantén buen flujo de aire y actualiza drivers con criterio.
= Cuida la garantía: factura, condiciones y no abrir la tarjeta.
= Recicla la tarjeta al final de su vida útil.
& mantenimiento, temperatura, hotspot, polvo, aire comprimido, garantía, reciclaje
`]
  ],
  extra: ``
});
