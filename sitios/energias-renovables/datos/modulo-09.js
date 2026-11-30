// M9. Baterías y almacenamiento de energía
registrarModulo({
  id: "m9", n: 9, nivel: 4, titulo: "Baterías y almacenamiento de energía", quizMin: 30, quizN: 20, minEsperado: 405,
  objetivo: "Comparar tipos de baterías, calcular capacidad, autonomía y vida útil, diseñar un respaldo seguro para una casa y conocer el almacenamiento a gran escala.",
  clave: "bateria baterias litio lfp nmc plomo acido agm gel capacidad ah kwh profundidad de descarga ciclos autonomia respaldo bms controlador mppt pwm almacenamiento bombeo",
  actividades: ["Cargar una pila con una [lámpara solar](#/experimento/e-carga-pila) y medir su voltaje.", "Medir la [curva de descarga](#/experimento/e-descarga) de dos pilas AA con un LED.", "Dimensionar con [C10](#/calculadora/C10) un respaldo para refrigerador, focos y módem."],
  ejemplos: ["Para 3 kWh útiles con litio LFP (90 % de descarga, 90 % de eficiencia) se necesitan unos 3,7 kWh nominales, unos 77 Ah a 48 V.", "Una batería de 10 kWh con 500 W de cargas críticas dura unas 16 horas."],
  sims: ["S11"], calcs: ["C10"], gen: ["bateria", "autonomia", "ah"],
  criticas: false,
  evaluacion: "Quiz de módulo de 20 preguntas (30 min) con cálculos de capacidad y autonomía con valores aleatorios. Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "Una batería de 12 V y 100 Ah guarda aproximadamente…", o: ["1,2 kWh", "12 kWh", "100 kWh", "0,12 kWh"], c: 0, e: "12 × 100 = 1 200 Wh = 1,2 kWh.", lec: "9-4" },
    { t: "vf", p: "Las baterías de plomo-ácido duran más ciclos si no se descargan más de 50 %.", c: true, e: "Las descargas profundas las dañan.", lec: "9-5" },
    { t: "om", p: "Si una batería de litio se hincha o huele raro, lo correcto es…", o: ["Alejarse, no tocarla y llamar al instalador o al 911 si hay humo", "Perforarla para sacar el gas", "Meterla al agua", "Cargarla más"], c: 0, e: "Puede entrar en fuga térmica.", lec: "9-9", crit: true }
  ],
  lecciones: [
    {
      id: "9-1", t: "¿Por qué almacenar energía?", d: "El sol de día y el consumo de noche; apagones.", min: 30, e: true,
      preg: "Tus paneles producen más al mediodía, pero en tu casa se usa más energía en la noche. ¿Qué haces con la que sobra a las 12 y qué usas a las 9 de la noche?",
      obj: ["Explicar por qué se necesita almacenar energía con fuentes renovables variables.", "Distinguir cuándo conviene usar baterías y cuándo basta la red."],
      txt: `## El desfase entre producir y consumir
La energía solar se produce de día, con un máximo al mediodía. La demanda de una casa suele tener su pico en la **noche** (luces, cocina, televisión, aire acondicionado). La eólica sopla cuando sopla. Para usar la energía renovable cuando la necesitamos, hay dos caminos:
1. **Usar la red como «batería»:** entregar los excedentes y tomar energía después (medición neta).
2. **Almacenar** la energía en baterías u otros sistemas.

## Para qué sirve el almacenamiento
- **Desplazar energía en el tiempo:** guardar la del mediodía para la noche.
- **Respaldo:** tener electricidad durante un **apagón**.
- **Vivir sin red:** en ranchos, cabañas y comunidades aisladas (sistemas aislados).
- **Reducir costos en tarifas con horario:** en negocios con tarifas caras en «punta», usar baterías en esas horas (módulo 12).
- **Estabilizar la red:** a gran escala, las baterías responden en milisegundos para mantener la frecuencia y ayudan a integrar más solar y eólica (lección 9.10).

## ¿Necesita baterías una casa con red?
En una ciudad con red de CFE y **medición neta**, normalmente **no**:
- La red recibe tus excedentes y te los «devuelve» como saldo.
- Las baterías son caras: pueden costar tanto como el sistema solar o más.
- Alargan mucho el tiempo de recuperación de la inversión.

Las baterías **sí** se justifican cuando:
- Hay **apagones frecuentes** o largos (zonas con huracanes, redes débiles) y necesitas respaldo para refrigerador, bombas, equipo médico o un negocio.
- No hay red (sistema **aislado**).
- Tu esquema de contraprestación o tu tarifa hacen más rentable autoconsumir que entregar a la red.

## Formas de almacenar energía
| Forma | Ejemplo |
|---|---|
| Química | Baterías de litio, plomo-ácido, sodio, de flujo |
| Potencial | Centrales de bombeo, gravedad con bloques |
| Térmica | Agua caliente en un tanque, sales fundidas, hielo |
| Mecánica | Volantes de inercia, aire comprimido |
| Química en gas | Hidrógeno |

Un tanque de agua caliente de un calentador solar, o un tinaco lleno gracias a una bomba solar, también son formas de almacenamiento: guardan energía «útil» para después.

## Respuesta a la pregunta
Con un sistema interconectado, lo que sobra al mediodía se entrega a la red y en la noche se toma de la red; con baterías, se guarda en casa para la noche o para un apagón.`,
      idea: "La solar produce de día y la casa consume más de noche. Con red y medición neta, la red funciona como batería; las baterías se justifican para respaldo en apagones, sistemas sin red o tarifas con horario.",
      mx: "En la península de Yucatán, las costas con huracanes y algunas zonas rurales con redes débiles, los apagones son más frecuentes y muchas familias y negocios consideran sistemas híbridos con baterías. En la mayoría de las ciudades, el sistema interconectado sin baterías es lo más rentable.",
      sim: "S11",
      vida: "Haz una lista de qué aparatos de tu casa necesitarían seguir funcionando en un apagón de 8 horas (cargas críticas). Guárdala para la lección 9.6.",
      err: ["Instalar baterías en la ciudad «por si acaso» sin evaluar el costo.", "Pensar que un sistema interconectado guarda la energía en el inversor.", "Olvidar que un tanque de agua caliente también almacena energía."],
      ejer: [["¿Cuándo produce más la energía solar?", "Al mediodía."], ["Nombra dos casos en que convienen las baterías.", "Apagones frecuentes, zonas sin red o tarifas con horario."], ["¿Qué hace la red con medición neta?", "Recibe los excedentes y los descuenta de lo que tomas después."]],
      quiz: [
        { t: "om", p: "En una casa con red y medición neta, los excedentes de mediodía…", o: ["Se entregan a la red", "Se pierden", "Se guardan en el inversor", "Se queman"], c: 0, e: "La red funciona como batería." },
        { t: "vf", p: "Las baterías siempre hacen que un sistema solar se recupere más rápido.", c: false, e: "Son caras y normalmente alargan el retorno." },
        { t: "om", p: "¿Cuál es un buen motivo para instalar baterías?", o: ["Tener respaldo en apagones frecuentes", "Que se vean bonitas", "Que el panel produzca más", "Bajar el IVA"], c: 0, e: "Respaldo, zonas sin red o tarifas con horario." },
        { t: "om", p: "Una central de bombeo almacena energía en forma…", o: ["Potencial", "Química", "Nuclear", "Solar"], c: 0, e: "Agua en un embalse alto." },
        { t: "om", p: "Un tanque de agua caliente de un calentador solar almacena energía…", o: ["Térmica", "Eléctrica", "Nuclear", "Eólica"], c: 0, e: "Es almacenamiento térmico." }
      ],
      res: ["La solar produce de día y el consumo es mayor de noche.", "Con medición neta, la red actúa como batería.", "Las baterías sirven para respaldo, zonas sin red y tarifas con horario.", "En la ciudad, normalmente no convienen solo para ahorrar.", "Hay almacenamiento químico, potencial, térmico, mecánico y en hidrógeno."]
    },
    {
      id: "9-2", t: "Cómo funciona una batería", d: "Ánodo, cátodo, electrolito, reacción reversible.", min: 35, e: true,
      preg: "¿Qué pasa dentro de la batería de tu celular cuando la cargas y cuando la usas?",
      obj: ["Describir las partes de una batería y su funcionamiento durante la carga y la descarga.", "Explicar por qué una batería se calienta y se desgasta con el uso."],
      txt: `Una **batería** guarda energía en forma **química** y la entrega como **electricidad**. Está formada por una o varias **celdas** conectadas en serie o en paralelo.

## Las partes de una celda
1. **Ánodo (electrodo negativo):** en las de litio, normalmente de grafito.
2. **Cátodo (electrodo positivo):** un óxido metálico; por ejemplo, fosfato de hierro y litio (LFP) u óxido de níquel, manganeso y cobalto (NMC).
3. **Electrolito:** un líquido o gel que deja pasar **iones** (átomos con carga) pero no electrones.
4. **Separador:** una membrana porosa que impide que el ánodo y el cátodo se toquen (si se tocan, hay cortocircuito interno).
5. **Colectores** y **terminales** por donde salen los electrones al circuito.

## Descarga: cuando usas la batería
1. En el ánodo, el litio suelta electrones y se convierte en **iones de litio** (Li⁺).
2. Los **electrones** no pueden cruzar el electrolito: salen por la terminal negativa, recorren el circuito externo haciendo trabajo (encienden un foco) y llegan al cátodo.
3. Los **iones** viajan por dentro, a través del electrolito y el separador, hasta el cátodo.
4. En el cátodo, iones y electrones se reencuentran y quedan guardados.

## Carga: cuando la conectas al cargador o al panel
El cargador «empuja» en sentido contrario: los electrones regresan al ánodo por fuera y los iones regresan por dentro. La energía eléctrica se guarda otra vez como energía química. Por eso a las baterías de litio se les llama «de mecedora»: los iones van y vienen entre los electrodos.

## La reacción es reversible… casi
Cada ciclo de carga y descarga deja pequeños daños: se forman capas en el ánodo, el cátodo pierde estructura y una parte del litio queda atrapada. Por eso la **capacidad disminuye** con los años y los ciclos (lección 9.5). El desgaste aumenta con:
- El **calor** (más de 35–40 °C).
- Las **descargas muy profundas** y las **cargas al 100 %** mantenidas mucho tiempo.
- Las **corrientes muy altas**.

## Por qué se calientan
Ninguna batería es 100 % eficiente: parte de la energía se pierde como **calor** por la resistencia interna. Una batería de litio devuelve de **90 a 95 %** de la energía con que se cargó; una de plomo-ácido, de **75 a 85 %**.

## El voltaje de la celda
Depende de la química:
| Química | Voltaje nominal por celda |
|---|---|
| Litio LFP | 3,2 V |
| Litio NMC | 3,6 – 3,7 V |
| Plomo-ácido | 2,0 V |
| Níquel-hidruro (NiMH) | 1,2 V |
Para un banco de 48 V con LFP se conectan **16 celdas en serie** (16 × 3,2 = 51,2 V nominales).

Las baterías de iones de litio fueron posibles gracias al trabajo de [John Goodenough](#/personajes/goodenough) y otros científicos.`,
      idea: "Una batería tiene ánodo, cátodo, electrolito y separador. Al descargarse, los electrones salen por el circuito y los iones viajan por dentro; al cargarse, regresan. Cada ciclo la desgasta un poco, sobre todo con calor, descargas profundas y cargas al 100 %.",
      mx: "Las baterías de litio para casas que se venden en México suelen ser módulos LFP de 48 V y 5 a 15 kWh, de marcas asiáticas, europeas o estadounidenses. Pide la ficha técnica, la certificación de seguridad y la garantía en ciclos y años.",
      vida: "Revisa la batería de tu celular en la configuración (estado de la batería, si tu teléfono lo muestra). ¿Qué porcentaje de su capacidad original le queda?",
      err: ["Pensar que los electrones viajan por dentro de la batería: por dentro viajan iones.", "Creer que la batería «se llena de electricidad» como un tanque de agua.", "Dejar las baterías al sol o en lugares muy calientes."],
      ejer: [["¿Qué hace el separador?", "Impide que el ánodo y el cátodo se toquen."], ["¿Qué viaja por el electrolito?", "Los iones (por ejemplo, de litio)."], ["¿Cuántas celdas LFP de 3,2 V se necesitan para unos 48 V?", "16 celdas en serie (51,2 V)."]],
      quiz: [
        { t: "om", p: "Durante la descarga, los electrones…", o: ["Salen por el circuito externo", "Viajan por el electrolito", "Se quedan quietos", "Se convierten en luz"], c: 0, e: "Los iones van por dentro." },
        { t: "om", p: "¿Qué parte de la batería deja pasar iones pero no electrones?", o: ["El electrolito", "El terminal", "El cable", "La carcasa"], c: 0, e: "Por eso los electrones salen por fuera." },
        { t: "vf", p: "El calor excesivo acelera el desgaste de las baterías.", c: true, e: "Por encima de 35–40 °C." },
        { t: "num", p: "¿Qué voltaje nominal tienen 16 celdas LFP de 3,2 V en serie?", r: 51.2, u: "V", e: "16 × 3,2 = 51,2 V." },
        { t: "om", p: "¿Qué eficiencia típica tiene una batería de litio?", o: ["90 – 95 %", "50 %", "100 %", "20 %"], c: 0, e: "Pierde poco calor." }
      ],
      res: ["Una batería tiene ánodo, cátodo, electrolito y separador.", "Al descargarse, los electrones van por fuera y los iones por dentro.", "Al cargarse, el proceso se invierte.", "Cada ciclo la desgasta un poco.", "El litio devuelve 90–95 % de la energía; el plomo-ácido, 75–85 %."]
    },
    {
      id: "9-3", t: "Tipos de baterías", d: "Plomo-ácido (inundada, AGM, gel), litio (LFP, NMC), sodio, flujo.", min: 45, e: true,
      preg: "Un vendedor te ofrece baterías «de gel» muy baratas y otro, baterías de litio caras. ¿Cuál conviene a largo plazo?",
      obj: ["Comparar las principales tecnologías de baterías para sistemas solares.", "Calcular el costo por ciclo para elegir la mejor opción."],
      txt: `## Plomo-ácido
La tecnología más antigua (la de los autos). Usa placas de plomo en ácido sulfúrico.
- **Inundada (abierta):** necesita agregar agua destilada y ventilación; emite hidrógeno al cargarse. La más barata.
- **AGM:** el electrolito está absorbido en fibra de vidrio; sellada, sin mantenimiento.
- **Gel:** el electrolito es un gel; sellada, tolera mejor el calor y las descargas profundas que la AGM.
Características: **pesadas**, solo conviene usar ≈ **50 %** de su capacidad, de **300 a 1 500 ciclos** según el tipo y el uso, eficiencia de 75–85 %. Baratas al inicio. Se reciclan muy bien (más de 95 % del plomo).

## Litio ferrofosfato (LFP)
La más usada hoy en almacenamiento solar.
- **Muy segura:** química estable, mucho menor riesgo de incendio que otras de litio.
- **Larga vida:** de **3 000 a 8 000 ciclos** al 80–90 % de profundidad.
- Se puede usar el **80–100 %** de su capacidad.
- Eficiencia de 92–97 %, ligera y sin mantenimiento.
- Algo menos densa que la NMC (ocupa un poco más de espacio), lo que no importa en una casa.

## Litio NMC (níquel, manganeso, cobalto)
Muy densa en energía: la usan muchos autos eléctricos y algunas baterías domésticas. 1 000 a 3 000 ciclos. Más sensible al calor y con mayor riesgo de fuga térmica que la LFP; usa cobalto y níquel, con impactos de minería.

## Otras tecnologías
- **Sodio-ion:** usa sodio (de la sal, abundante y barato) en lugar de litio. Ya se fabrica en China; menos densa pero segura y buena en frío. Muy prometedora.
- **Baterías de flujo:** guardan la energía en dos líquidos en tanques (por ejemplo, de vanadio). Su capacidad crece con el tamaño de los tanques y duran más de 20 años; útiles a gran escala.
- **Níquel-hierro**, **sales fundidas**, **zinc**: nichos o en desarrollo.

## Comparación
| | Plomo-ácido (gel/AGM) | Litio LFP | Litio NMC |
|---|---|---|---|
| Profundidad de descarga útil | ≈ 50 % | 80 – 100 % | 80 – 90 % |
| Ciclos | 500 – 1 500 | 3 000 – 8 000 | 1 000 – 3 000 |
| Eficiencia | 75 – 85 % | 92 – 97 % | 90 – 95 % |
| Peso | Muy alto | Bajo | Muy bajo |
| Mantenimiento | Bajo a medio | Ninguno | Ninguno |
| Seguridad | Buena (ventilar) | Muy buena | Buena con BMS |
| Precio inicial | Bajo | Medio | Medio-alto |

## El costo por ciclo
Lo justo es comparar el costo por cada kWh **entregado** durante toda su vida:
> **Costo por kWh entregado ≈ precio ÷ (capacidad × profundidad × ciclos × eficiencia)**

Una batería de gel de 2,4 kWh que cuesta 5 000 $ y da 800 ciclos al 50 %: 5 000 ÷ (2,4 × 0,5 × 800 × 0,8) ≈ **6,5 $ por kWh**. Una LFP de 5 kWh que cuesta 30 000 $ y da 6 000 ciclos al 90 %: 30 000 ÷ (5 × 0,9 × 6 000 × 0,95) ≈ **1,2 $ por kWh**. (Precios ilustrativos; verifica cotizaciones actuales.)

## Respuesta a la pregunta
A largo plazo, la **LFP** suele salir mucho más barata por kWh entregado, aunque cueste más al inicio.`,
      idea: "Plomo-ácido: barata, pesada, ≈ 50 % útil y pocos ciclos. Litio LFP: segura, 80–100 % útil y 3 000–8 000 ciclos; la más usada en casas. NMC: muy densa, para autos. Compara por costo por kWh entregado, no por precio inicial.",
      mx: "En sistemas aislados rurales de México todavía se usan mucho las baterías de plomo-ácido por su bajo costo inicial, pero las LFP se están volviendo dominantes. Las baterías de plomo de auto se reciclan casi al 100 %; las de litio deben llevarse a centros autorizados.",
      vig: "precios de baterías orientativos: pide cotizaciones",
      form: [["Costo por kWh ≈ precio ÷ (kWh × DoD × ciclos × η)", "Costo por kWh entregado en la vida de la batería."]],
      ej: { enun: "Una batería LFP de 10 kWh cuesta 60 000 $, da 6 000 ciclos al 90 % con 95 % de eficiencia. ¿Cuál es su costo por kWh entregado?", pasos: ["Energía total = 10 × 0,9 × 6 000 × 0,95 = 51 300 kWh.", "Costo por kWh = 60 000 ÷ 51 300 ≈ 1,17 $."], res: "Unos 1,17 $ por kWh entregado (precio ilustrativo), sin contar el inversor ni la instalación." },
      vida: "Busca en internet una batería de gel y una LFP de capacidad parecida. Anota precio, ciclos y profundidad de descarga y calcula el costo por kWh entregado de cada una.",
      err: ["Elegir una batería solo por su precio inicial.", "Descargar una batería de plomo-ácido al 100 %: se daña rápidamente.", "Usar baterías de auto (arranque) para un sistema solar: no son de ciclo profundo."],
      ejer: [["¿Qué profundidad de descarga se recomienda en plomo-ácido?", "Alrededor de 50 %."], ["¿Cuántos ciclos da una LFP típica?", "De 3 000 a 8 000."], ["¿Qué ventaja tienen las baterías de sodio-ion?", "Usan sodio abundante y barato, son seguras y funcionan bien en frío."]],
      quiz: [
        { t: "om", p: "¿Qué batería es la más usada hoy en almacenamiento solar residencial?", o: ["Litio LFP", "Plomo de arranque de auto", "Níquel-cadmio", "Alcalina"], c: 0, e: "Por su seguridad y larga vida." },
        { t: "om", p: "Una batería de plomo-ácido conviene descargarla como máximo…", o: ["Alrededor de 50 %", "100 %", "5 %", "No se puede descargar"], c: 0, e: "Las descargas profundas la dañan." },
        { t: "vf", p: "La química LFP es más estable y segura que la NMC.", c: true, e: "Tiene menor riesgo de fuga térmica." },
        { t: "num", p: "Una batería de 2 kWh cuesta 4 000 $, da 1 000 ciclos al 50 % con 80 % de eficiencia. ¿Costo por kWh entregado ($)?", r: 5, u: "", e: "4 000 ÷ (2 × 0,5 × 1 000 × 0,8) = 5 $ por kWh." },
        { t: "om", p: "Las baterías de flujo guardan la energía en…", o: ["Líquidos en tanques", "Placas de plomo", "Grafito seco", "Aire"], c: 0, e: "Su capacidad crece con los tanques." }
      ],
      res: ["Plomo-ácido: barata, pesada, ≈ 50 % útil, pocos ciclos.", "LFP: segura, 80–100 % útil y miles de ciclos.", "NMC: muy densa, típica de autos eléctricos.", "Sodio-ion y flujo son tecnologías emergentes.", "Compara el costo por kWh entregado, no el precio inicial."]
    },
    {
      id: "9-4", t: "Capacidad", d: "Ah, Wh y kWh; voltaje del banco (12, 24, 48 V).", min: 40, e: true,
      preg: "Una batería dice «200 Ah» y otra «5 kWh». ¿Cuál guarda más energía?",
      obj: ["Convertir entre amperios-hora (Ah) y kWh usando el voltaje.", "Calcular la capacidad de bancos de baterías en serie y en paralelo."],
      txt: `## Amperios-hora y watts-hora
La **capacidad** de una batería se expresa de dos formas:
- **Amperios-hora (Ah):** cuánta **carga** puede entregar. Una batería de 100 Ah podría entregar, en teoría, 100 A durante una hora, o 10 A durante 10 horas.
- **Watts-hora (Wh) o kilowatts-hora (kWh):** cuánta **energía** guarda. Es la medida que realmente importa para comparar.

La relación entre ambas es el **voltaje**:
> **Energía (Wh) = capacidad (Ah) × voltaje (V)**

## Respuesta a la pregunta
Depende del voltaje de la de 200 Ah:
- Si es de **12 V:** 200 × 12 = 2 400 Wh = **2,4 kWh** → la de 5 kWh guarda más.
- Si es de **48 V:** 200 × 48 = 9 600 Wh = **9,6 kWh** → guarda casi el doble.
Por eso **los Ah solos no dicen nada**: siempre hay que saber el voltaje. Compara en kWh.

## Bancos de baterías
Las baterías se conectan para obtener el voltaje y la capacidad que necesita el sistema:
| Conexión | Voltaje | Ah | Energía |
|---|---|---|---|
| **Serie** | Se suman | Igual | Se suma |
| **Paralelo** | Igual | Se suman | Se suma |

Ejemplos con baterías de 12 V y 100 Ah (1,2 kWh cada una):
- 4 en **serie:** 48 V y 100 Ah → 4,8 kWh.
- 4 en **paralelo:** 12 V y 400 Ah → 4,8 kWh.
- 8 en **serie-paralelo** (2 ramas de 4 en serie): 48 V y 200 Ah → 9,6 kWh.
La energía total es la misma suma; lo que cambia es el voltaje y la corriente.

## ¿Por qué 48 V?
Para la misma potencia, a mayor voltaje, **menor corriente**:
> **I = P ÷ V**

Un inversor de 3 000 W a 12 V toma 250 A; a 48 V, solo 62,5 A. Menos corriente significa cables más delgados, menos calor y menos pérdidas. Por eso:
- **12 V:** sistemas pequeños (cabañas, lámparas, vehículos), hasta unos 1 000 W.
- **24 V:** sistemas medianos, hasta unos 2 500 W.
- **48 V:** casas y negocios; es el estándar de las baterías de litio domésticas.
- Algunas baterías modernas trabajan a **alto voltaje** (200 a 500 V) con inversores híbridos especiales.

## Capacidad nominal y capacidad útil
La capacidad **nominal** es la que dice la etiqueta. La **útil** es la que puedes usar sin dañarla: capacidad × profundidad de descarga (lección 9.5). Una LFP de 5 kWh con 90 % de profundidad da 4,5 kWh útiles; una de plomo de 5 kWh al 50 %, solo 2,5 kWh.

## La capacidad depende de cómo la uses
Si descargas una batería muy rápido (corriente alta) o en frío, entrega algo menos de su capacidad nominal. Las de plomo-ácido son más sensibles a esto que las de litio.`,
      idea: "Energía (Wh) = Ah × V: los Ah solos no dicen nada sin el voltaje; compara en kWh. En serie se suman los voltajes; en paralelo, los Ah. A 48 V la corriente es menor que a 12 V, por eso es el estándar en casas.",
      mx: "Muchas baterías de litio domésticas que se venden en México son módulos de 48 V (51,2 V nominales) de 100 Ah, es decir, unos 5 kWh cada uno, que se apilan para formar bancos de 10, 15 o 20 kWh.",
      form: [["Wh = Ah × V", "Energía de una batería."], ["I = P ÷ V", "Corriente para una potencia y un voltaje."], ["kWh útiles = kWh nominales × DoD", "Capacidad que se puede usar."]],
      ej: { enun: "Tienes 4 baterías de 12 V y 200 Ah. ¿Cómo las conectas para 24 V y cuánta energía tiene el banco?", pasos: ["Para 24 V: dos en serie (12 + 12 = 24 V).", "Con 4 baterías: 2 ramas de 2 en serie, en paralelo.", "Ah del banco = 200 × 2 ramas = 400 Ah a 24 V.", "Energía = 400 × 24 = 9 600 Wh = 9,6 kWh."], res: "Un banco de 24 V y 400 Ah, con 9,6 kWh nominales (4,8 kWh útiles si son de plomo-ácido al 50 %)." },
      calc: "C10",
      vida: "Busca la etiqueta de una batería (de auto, de motocicleta o de una lámpara solar) y calcula su energía en Wh multiplicando Ah por voltaje.",
      err: ["Comparar baterías solo por sus Ah.", "Conectar en serie baterías de distinta capacidad o antigüedad.", "Olvidar que la capacidad útil es menor que la nominal."],
      ejer: [["¿Cuántos kWh tiene una batería de 24 V y 150 Ah?", "24 × 150 = 3 600 Wh = 3,6 kWh."], ["¿Qué corriente toma un inversor de 2 400 W a 24 V?", "2 400 ÷ 24 = 100 A."], ["¿Cuántas baterías de 12 V se ponen en serie para 48 V?", "Cuatro."]],
      quiz: [
        { t: "num", p: "¿Cuántos kWh tiene una batería de 48 V y 100 Ah?", r: 4.8, u: "kWh", e: "48 × 100 = 4 800 Wh = 4,8 kWh." },
        { t: "om", p: "Al conectar baterías en paralelo…", o: ["Se suman los Ah y el voltaje es el mismo", "Se suman los voltajes", "Se pierde la energía", "Se duplica la eficiencia"], c: 0, e: "La energía total también se suma." },
        { t: "vf", p: "Con más voltaje, la misma potencia necesita menos corriente.", c: true, e: "I = P ÷ V." },
        { t: "num", p: "¿Qué corriente toma un inversor de 3 000 W conectado a 48 V?", r: 62.5, u: "A", e: "3 000 ÷ 48 = 62,5 A." },
        { t: "om", p: "Para comparar la energía de dos baterías conviene usar…", o: ["kWh", "Solo Ah", "Su peso", "Su color"], c: 0, e: "Los Ah dependen del voltaje." }
      ],
      res: ["Energía (Wh) = Ah × V.", "Compara baterías en kWh, no en Ah.", "En serie se suman voltajes; en paralelo, Ah.", "A 48 V la corriente es menor: es el estándar en casas.", "La capacidad útil = nominal × profundidad de descarga."]
    },
    {
      id: "9-5", t: "Descarga, ciclos y vida útil", d: "Profundidad de descarga, ciclos, temperatura, garantía.", min: 40, e: true,
      preg: "Una batería dice «6 000 ciclos». Si la usas todos los días, ¿cuántos años te durará?",
      obj: ["Explicar la profundidad de descarga, el estado de carga y los ciclos.", "Estimar la vida útil de una batería y leer su garantía."],
      txt: `## Estado de carga y profundidad de descarga
- **Estado de carga (SoC):** cuánta energía le queda a la batería, en %. 100 % = llena; 0 % = vacía.
- **Profundidad de descarga (DoD):** cuánto de su capacidad se usa en cada ciclo. Si va de 100 % a 20 %, la DoD es **80 %**.

## El ciclo
Un **ciclo** es una carga y una descarga completas (o la suma de varias parciales que equivalen a una). En un sistema solar con uso diario, hay aproximadamente **un ciclo por día**, unos **365 ciclos al año**.

## Profundidad de descarga y vida útil
Cuanto más profundo se descarga una batería, **menos ciclos** dura:
| DoD | Plomo-ácido (gel) | Litio LFP |
|---|---|---|
| 30 % | ≈ 2 000 ciclos | ≈ 10 000 ciclos o más |
| 50 % | ≈ 1 000 | ≈ 8 000 |
| 80 % | ≈ 500 | ≈ 6 000 |
| 100 % | ≈ 300 | ≈ 4 000 |
(Valores ilustrativos; cada fabricante publica su curva.)

Por eso en plomo-ácido se recomienda no pasar del **50 %**, y en LFP se puede usar el **80–90 %** sin problema.

## Fin de vida
Se considera que una batería llegó al final de su vida útil cuando conserva solo **70 a 80 %** de su capacidad original. No deja de funcionar: simplemente guarda menos.

## La temperatura
El calor es el gran enemigo:
- Por cada 10 °C por encima de 25 °C, la vida de una batería de plomo puede reducirse a la mitad.
- Las de litio también se degradan más rápido con calor y no deben cargarse bajo 0 °C.
- Por eso se instalan en **lugares frescos, ventilados y a la sombra**, nunca al sol ni en un cuarto cerrado y caliente.

## Vida por calendario
Aunque no se usen, las baterías envejecen con el tiempo (degradación por **calendario**). Una LFP de buena calidad dura de **10 a 15 años**; una de plomo-ácido de ciclo profundo, de **3 a 8 años**.

## Respuesta a la pregunta
Con un ciclo diario: 6 000 ÷ 365 ≈ **16 años** de ciclos, pero la vida por calendario (10–15 años) probablemente llegue antes. Además, los ciclos garantizados suelen ser a cierta DoD y temperatura.

## Cómo leer la garantía
Las garantías de baterías de litio suelen decir algo como: «10 años o 6 000 ciclos (o cierta cantidad de MWh entregados), lo que ocurra primero, con al menos 70 % de capacidad». Revisa:
- Años y ciclos (o energía total entregada).
- Capacidad mínima al final.
- Condiciones: temperatura, DoD, instalación certificada y conexión a internet para monitoreo.

## Cómo alargar su vida
1. No descargar más de lo recomendado.
2. Evitar el calor y la luz solar directa.
3. Usar un **BMS** y un controlador de calidad (lección 9.7).
4. No dejar una batería de plomo descargada: se sulfata.
5. Seguir las indicaciones del fabricante.`,
      idea: "La profundidad de descarga (DoD) es cuánto se usa en cada ciclo; cuanto más profunda, menos ciclos dura. Con un ciclo diario son 365 al año. Una LFP dura 10–15 años, el plomo-ácido 3–8; el calor acorta la vida. La garantía combina años, ciclos y capacidad mínima.",
      mx: "En climas calurosos de México (Mérida, Mexicali, Monterrey, Culiacán), instalar las baterías en un lugar fresco y ventilado puede alargar su vida varios años. Nunca las pongas en la azotea al sol.",
      form: [["DoD = 100 % − SoC mínimo", "Profundidad de descarga."], ["Años ≈ ciclos ÷ ciclos por año", "Vida por ciclos (con uso diario, 365 ciclos al año)."]],
      ej: { enun: "Una batería de plomo-ácido da 1 000 ciclos al 50 % y otra LFP 6 000 ciclos al 80 %. Con un ciclo diario, ¿cuántos años dura cada una por ciclos?", pasos: ["Plomo: 1 000 ÷ 365 ≈ 2,7 años.", "LFP: 6 000 ÷ 365 ≈ 16,4 años (limitada por calendario a 10–15)."], res: "La de plomo duraría menos de 3 años con uso diario; la LFP, más de 10." },
      exp: "e-descarga",
      vida: "Haz el experimento de la [curva de descarga](#/experimento/e-descarga). Anota en qué voltaje el LED empieza a brillar poco: es el punto en que una batería real ya no debería descargarse más.",
      err: ["Pensar que una batería de «6 000 ciclos» siempre dura 16 años.", "Instalar baterías en lugares calientes.", "Dejar descargada una batería de plomo-ácido."],
      ejer: [["Si una batería va de 100 % a 30 %, ¿cuál es su DoD?", "70 %."], ["¿Cuántos ciclos hace al año un sistema solar con uso diario?", "Unos 365."], ["¿Cuándo se considera que una batería llegó al fin de su vida?", "Cuando conserva solo 70–80 % de su capacidad original."]],
      quiz: [
        { t: "num", p: "Una batería se descarga de 100 % a 10 %. ¿Cuál es su profundidad de descarga (%)?", r: 90, u: "%", e: "100 − 10 = 90 %." },
        { t: "num", p: "Una batería de 3 650 ciclos con un ciclo diario, ¿cuántos años dura por ciclos?", r: 10, u: "años", e: "3 650 ÷ 365 = 10 años." },
        { t: "vf", p: "Cuanto más profunda es la descarga, más ciclos dura una batería.", c: false, e: "Es al revés." },
        { t: "om", p: "¿Cuál es el gran enemigo de la vida de las baterías?", o: ["El calor", "La sombra", "La humedad baja", "El silencio"], c: 0, e: "Acelera su degradación." },
        { t: "om", p: "Una garantía típica de batería de litio combina…", o: ["Años, ciclos y capacidad mínima", "Solo el color", "Solo el peso", "El número de paneles"], c: 0, e: "Lo que ocurra primero." }
      ],
      res: ["SoC es cuánta carga queda; DoD es cuánto se usa en cada ciclo.", "Con uso diario hay unos 365 ciclos al año.", "A mayor DoD, menos ciclos.", "El calor acorta mucho la vida de las baterías.", "LFP: 10–15 años; plomo-ácido: 3–8 años."]
    },
    {
      id: "9-6", t: "Calcular autonomía y respaldo", d: "Cargas críticas, días de autonomía, eficiencia.", min: 45, e: true,
      preg: "En tu colonia se va la luz varias horas cuando hay tormentas. ¿Qué batería necesitas para mantener el refrigerador, la luz y el internet durante 8 horas?",
      obj: ["Calcular la energía de las cargas críticas y el tamaño del banco de baterías.", "Calcular la autonomía de una batería para unas cargas dadas."],
      txt: `## Paso 1: elegir las cargas críticas
No tiene sentido respaldar toda la casa. Elige solo lo **esencial**:
| Carga | Potencia | Horas en el apagón (8 h) | Wh |
|---|---|---|---|
| Refrigerador (promedio, el compresor prende y apaga) | 150 W | 8 h × 50 % de tiempo | 600 |
| 4 focos LED de 9 W | 36 W | 5 h | 180 |
| Módem e internet | 12 W | 8 h | 96 |
| Carga de celulares | 20 W | 2 h | 40 |
| Ventilador | 60 W | 6 h | 360 |
| **Total** | | | **1 276 Wh ≈ 1,3 kWh** |

Evita en el respaldo cargas como aire acondicionado, plancha, horno o secadora: consumen muchísimo.

## Paso 2: la energía útil necesaria
> **Energía útil = consumo de las cargas × días (u horas) de autonomía**

Para un apagón de 8 horas: 1,3 kWh. Para un sistema **aislado** se calculan **días de autonomía** (1 a 3 días sin sol) con el consumo diario completo.

## Paso 3: la capacidad nominal
Hay que considerar la **profundidad de descarga** y la **eficiencia** de la batería y del inversor:
> **Capacidad nominal = energía útil ÷ (DoD × eficiencia)**

Con LFP (DoD 90 %, eficiencia total 90 %): 1,3 ÷ (0,9 × 0,9) ≈ **1,6 kWh**.
Con plomo-ácido (DoD 50 %, eficiencia 80 %): 1,3 ÷ (0,5 × 0,8) ≈ **3,25 kWh**.

Se suele agregar un **margen** de 10 a 25 % por envejecimiento y por si el apagón dura más. Con LFP, una batería de 2,4 a 5 kWh sería cómoda.

## Paso 4: la potencia del inversor
El inversor debe soportar la **potencia máxima** de las cargas encendidas al mismo tiempo, incluido el **pico de arranque** del refrigerador o la bomba (que puede ser 3 a 5 veces su potencia normal unos segundos). Para este ejemplo, un inversor híbrido de 2 a 3 kW alcanza.

## Paso 5: la autonomía
Para saber cuánto dura una batería con ciertas cargas:
> **Horas = kWh nominales × DoD × eficiencia × 1 000 ÷ W de las cargas**

Una batería de 5 kWh LFP con 400 W de cargas: 5 × 0,9 × 0,9 × 1 000 ÷ 400 ≈ **10 horas**.

## Paso 6: ¿cómo se recarga?
En un sistema híbrido, los paneles recargan la batería de día (incluso durante el apagón) y la red cuando regresa. Asegúrate de que el sistema solar produzca más de lo que gastan las cargas críticas para no quedarte sin energía en apagones largos.

## Respuesta a la pregunta
Para refrigerador, luces e internet durante 8 horas (≈ 1,3 kWh), basta una batería LFP de unos 2 a 3 kWh con un inversor híbrido, o 4 a 5 kWh si quieres margen o agregar un ventilador.`,
      idea: "Para un respaldo: elige las cargas críticas, calcula su energía, divídela entre DoD × eficiencia para obtener la capacidad nominal, agrega margen y elige un inversor que soporte los picos de arranque. Autonomía = kWh × DoD × η × 1 000 ÷ W.",
      mx: "En zonas de huracanes (Quintana Roo, Yucatán, Baja California Sur, Veracruz, Tamaulipas), los apagones pueden durar días: ahí conviene más capacidad o combinar la batería con paneles que la recarguen durante el día. Nunca conectes un generador o un inversor al tablero sin un interruptor de transferencia: puedes electrocutar a los trabajadores de CFE.",
      form: [["E útil = consumo × autonomía", "Energía que deben dar las baterías."], ["C nominal = E útil ÷ (DoD × η)", "Capacidad nominal del banco."], ["Horas = kWh × DoD × η × 1 000 ÷ W", "Autonomía con unas cargas."]],
      ej: { enun: "Un rancho aislado consume 4 kWh al día y quiere 2 días de autonomía con baterías LFP (DoD 90 %, eficiencia 90 %) a 48 V. ¿Qué banco necesita?", pasos: ["Energía útil = 4 × 2 = 8 kWh.", "Capacidad nominal = 8 ÷ (0,9 × 0,9) = 9,9 kWh.", "Ah a 48 V = 9 900 ÷ 48 ≈ 206 Ah."], res: "Un banco de unos 10 kWh (≈ 206 Ah a 48 V), por ejemplo dos módulos de 5 kWh." },
      calc: "C10", sim: "S11",
      vida: "Con tu lista de cargas críticas de la lección 9.1, llena una tabla como la de esta lección y usa [C10](#/calculadora/C10) para calcular la batería necesaria para 8 horas.",
      err: ["Querer respaldar toda la casa, incluido el aire acondicionado.", "Olvidar la profundidad de descarga y la eficiencia.", "No considerar el pico de arranque del refrigerador o la bomba."],
      ejer: [["¿Cuántos Wh consume un módem de 12 W en 10 horas?", "120 Wh."], ["Necesitas 2 kWh útiles con LFP (DoD 0,9, η 0,9). ¿Capacidad nominal?", "2 ÷ 0,81 ≈ 2,5 kWh."], ["¿Cuántas horas dura una batería de 10 kWh (DoD 0,9, η 0,9) con 600 W?", "10 × 0,81 × 1 000 ÷ 600 = 13,5 h."]],
      quiz: [
        { t: "om", p: "¿Qué carga NO conviene en un respaldo con batería pequeña?", o: ["Aire acondicionado", "Módem", "Focos LED", "Cargador de celular"], c: 0, e: "Consume demasiado." },
        { t: "num", p: "Necesitas 1,8 kWh útiles con LFP (DoD 0,9 y eficiencia 0,9). ¿Qué capacidad nominal en kWh?", r: 2.22, u: "kWh", e: "1,8 ÷ 0,81 = 2,22 kWh." },
        { t: "num", p: "¿Cuántas horas dura una batería de 5 kWh (DoD 0,9, η 0,9) con 300 W de cargas?", r: 13.5, u: "h", e: "5 × 0,81 × 1 000 ÷ 300 = 13,5 h." },
        { t: "vf", p: "El inversor debe soportar el pico de arranque del refrigerador.", c: true, e: "Puede ser 3 a 5 veces su potencia normal." },
        { t: "om", p: "Conectar un generador o inversor al tablero sin interruptor de transferencia…", o: ["Puede electrocutar a los trabajadores de la red", "Es lo recomendado", "Mejora el recibo", "No tiene riesgo"], c: 0, e: "Puede energizar la red durante un apagón.", crit: true }
      ],
      res: ["Elige solo cargas críticas para el respaldo.", "Energía útil = consumo × autonomía.", "Capacidad nominal = energía útil ÷ (DoD × eficiencia).", "El inversor debe soportar los picos de arranque.", "Autonomía = kWh × DoD × η × 1 000 ÷ W."]
    },
    {
      id: "9-7", t: "BMS y controladores de carga", d: "PWM frente a MPPT; protección del banco.", min: 40,
      preg: "Si conectas un panel directo a una batería y la dejas al sol todo el día, ¿qué le pasa a la batería?",
      obj: ["Explicar la función de un controlador de carga y comparar PWM con MPPT.", "Describir qué hace un sistema de gestión de baterías (BMS)."],
      txt: `## El controlador de carga
En un sistema aislado, entre los paneles y las baterías va un **controlador de carga** (o regulador). Sin él, el panel seguiría empujando corriente aunque la batería esté llena: la **sobrecargaría**, la calentaría y la dañaría (en plomo-ácido, la haría perder agua y emitir hidrógeno; en litio, podría ser peligroso). Esa es la respuesta a la pregunta.

El controlador:
1. **Regula la carga** por etapas: carga rápida, absorción y flotación (en plomo-ácido), o los límites de voltaje del litio.
2. **Evita la sobrecarga.**
3. **Evita la descarga profunda:** desconecta las cargas si la batería baja demasiado (desconexión por bajo voltaje).
4. **Evita que la batería se descargue hacia el panel** de noche.
5. Muestra información (voltaje, corriente, energía del día).

## PWM
El controlador **PWM** (modulación por ancho de pulso) conecta el panel a la batería con pulsos rápidos. Es sencillo y barato, pero obliga al panel a trabajar al **voltaje de la batería** (por ejemplo, 13 V), muy por debajo de su punto de máxima potencia (≈ 18 V en un panel de 12 V nominales o más de 40 V en uno moderno). Se pierde de **20 a 30 %** de la energía, o más con paneles de alto voltaje.
- Conviene solo en sistemas muy pequeños con paneles de voltaje adecuado (paneles «de 12 V» con baterías de 12 V).

## MPPT
El controlador **MPPT** tiene un convertidor electrónico que hace trabajar al panel en su **punto de máxima potencia** (lección 3.8) y convierte ese voltaje alto al de la batería, aumentando la corriente.
- Aprovecha de **10 a 30 %** más energía que un PWM, sobre todo con frío o con paneles de alto voltaje.
- Permite conectar **cadenas de paneles en serie** a voltajes altos con baterías de 12, 24 o 48 V, con cables más delgados.
- Es más caro, pero casi siempre vale la pena. Los **inversores híbridos** ya traen uno o varios MPPT integrados.

Ejemplo: un panel de 550 W (Vmp 41,8 V) con batería de 12 V:
- Con PWM, el panel trabaja a unos 13 V × 13 A ≈ 170 W. ¡Se desperdicia más de dos tercios!
- Con MPPT, entrega cerca de 520 W a la batería (≈ 40 A a 13 V).

## El BMS (sistema de gestión de baterías)
Las baterías de litio necesitan un **BMS**, un circuito electrónico que vigila cada celda:
- **Voltaje de cada celda:** evita la sobrecarga y la sobredescarga.
- **Corriente:** corta si hay sobrecorriente o cortocircuito.
- **Temperatura:** impide cargar con frío extremo y corta con calor excesivo.
- **Balanceo:** iguala la carga de las celdas para que ninguna se desgaste más que las otras.
- **Comunicación:** informa al inversor el estado de carga para que ajuste la carga y la descarga.
Las baterías de litio de calidad traen el BMS integrado. **Nunca** se debe usar una batería de litio sin BMS.

## Compatibilidad
El inversor o controlador y la batería deben ser **compatibles** (voltajes, protocolos de comunicación). Revisa la lista de compatibilidad del fabricante.`,
      idea: "El controlador de carga protege a las baterías de sobrecarga y descarga profunda. El PWM es barato pero desperdicia energía; el MPPT hace trabajar al panel en su máxima potencia y aprovecha 10–30 % más. Las baterías de litio necesitan un BMS que vigile cada celda.",
      mx: "En comunidades rurales de México se ven muchos sistemas aislados pequeños con controladores PWM baratos que desperdician energía. Cambiar a un MPPT puede dar mucha más energía con los mismos paneles.",
      vida: "Busca la ficha técnica de un controlador PWM y una de un MPPT. Compara su voltaje máximo de entrada, corriente máxima y precio. ¿Cuál elegirías para 4 paneles de 550 W?",
      err: ["Conectar un panel directo a una batería sin controlador.", "Usar un PWM con paneles modernos de alto voltaje.", "Usar baterías de litio sin BMS."],
      ejer: [["¿Qué hace un controlador cuando la batería está llena?", "Reduce o corta la carga para no sobrecargarla."], ["¿Por qué un MPPT aprovecha más energía?", "Porque hace trabajar al panel en su punto de máxima potencia y convierte el voltaje."], ["Nombra tres funciones del BMS.", "Vigilar voltaje de cada celda, corriente y temperatura; balancear; comunicarse con el inversor."]],
      quiz: [
        { t: "om", p: "Sin controlador de carga, una batería al sol todo el día…", o: ["Se sobrecarga y se daña", "Se carga mejor", "Se vuelve más grande", "No pasa nada"], c: 0, e: "El panel sigue empujando corriente." },
        { t: "om", p: "¿Qué controlador aprovecha más energía de los paneles?", o: ["MPPT", "PWM", "Ninguno", "Un fusible"], c: 0, e: "Hasta 30 % más." },
        { t: "vf", p: "Las baterías de litio deben tener un BMS.", c: true, e: "Protege cada celda." },
        { t: "om", p: "El balanceo del BMS sirve para…", o: ["Igualar la carga de las celdas", "Pesar la batería", "Medir el viento", "Cambiar CD a CA"], c: 0, e: "Así ninguna se desgasta más." },
        { t: "om", p: "Un PWM conviene sobre todo…", o: ["En sistemas muy pequeños con paneles de voltaje adecuado", "Con paneles de 550 W y baterías de 12 V", "En parques solares", "Nunca"], c: 0, e: "Con paneles de alto voltaje desperdicia mucho." }
      ],
      res: ["El controlador de carga evita sobrecarga y descarga profunda.", "El PWM es barato pero desperdicia 20–30 % o más.", "El MPPT aprovecha 10–30 % más y permite cadenas de alto voltaje.", "El BMS vigila voltaje, corriente y temperatura de cada celda.", "Inversor, controlador y batería deben ser compatibles."]
    },
    {
      id: "9-8", t: "Sistemas de respaldo", d: "Qué cargas proteger, apagones.", min: 35, e: true,
      preg: "Se fue la luz en toda la colonia. Tu vecino con paneles sin baterías también se quedó sin luz, pero otro vecino con un sistema híbrido sigue con el refrigerador funcionando. ¿Qué tiene distinto?",
      obj: ["Describir cómo funciona un sistema de respaldo híbrido durante un apagón.", "Diseñar un tablero de cargas críticas y conocer las reglas de seguridad del respaldo."],
      txt: `## Cómo funciona el respaldo
Un sistema **híbrido** tiene paneles, baterías, inversor híbrido y conexión a la red. Cuando hay un **apagón**:
1. El inversor detecta que falta la red y **se separa** de ella en milisegundos (protección anti-isla), con un **interruptor de transferencia** interno o externo.
2. Forma su propia «microrred» y alimenta las **cargas críticas** con la energía de las baterías y de los paneles.
3. Si hay sol, los paneles siguen produciendo y **recargan** las baterías.
4. Cuando la red regresa, el inversor se **sincroniza** y vuelve a conectarse.
El cambio puede ser tan rápido (10–20 ms) que las computadoras y el módem no se apagan, según el equipo.

Respuesta a la pregunta: el vecino con el sistema híbrido tiene **baterías** y un inversor que puede funcionar **separado de la red**. El sistema interconectado sin baterías se apaga por seguridad.

## El tablero de cargas críticas
Lo usual es separar en el tablero los circuitos esenciales en un **subtablero de respaldo**:
- Refrigerador y congelador.
- Algunos focos.
- Contactos para módem, celulares y computadora.
- Bomba de agua (si el inversor la soporta).
- Equipo médico (concentradores de oxígeno, por ejemplo).
- Portón eléctrico o alarma.
El resto de la casa (aire acondicionado, plancha, horno) queda fuera del respaldo para no agotar la batería en minutos. Esta separación la hace un **electricista calificado**.

## Respaldo con o sin paneles
- **Híbrido con paneles:** recarga con el Sol; ideal para apagones largos.
- **Solo baterías + inversor-cargador (UPS grande):** se cargan de la red y respaldan unas horas; no ahorran en el recibo.
- **Estación de energía portátil:** una batería de litio con inversor integrado (0,5 a 3 kWh) que se carga en el contacto o con un panel plegable. Útil para módem, focos y celulares; no requiere instalación.
- **Generador de gasolina o diésel:** barato al inicio, pero ruidoso, contamina y su gas de escape (monóxido de carbono) es **mortal** en lugares cerrados.

## Reglas de seguridad del respaldo
1. **Nunca** conectes un generador o un inversor a un contacto de la casa ni al tablero sin un **interruptor de transferencia**: la energía puede regresar a la red y **electrocutar a los trabajadores de CFE** que la reparan («retroalimentación»).
2. **Nunca** uses un generador dentro de la casa, la cochera o junto a ventanas: el monóxido de carbono mata.
3. Respeta la **potencia máxima** del inversor.
4. Las baterías deben estar en un lugar seguro y ventilado (lección 9.9).
5. Prueba el respaldo de vez en cuando bajando el interruptor principal (si el instalador lo autoriza).

## Respaldo y retorno de inversión
El respaldo **no ahorra dinero** por sí mismo: es un **seguro** contra apagones. Su valor depende de cuánto te cuestan los apagones (comida echada a perder, negocio cerrado, salud). Evalúalo así, no solo con el recibo.`,
      idea: "En un apagón, el inversor híbrido se separa de la red y alimenta las cargas críticas con baterías y paneles. Se separan los circuitos esenciales en un subtablero. Nunca conectes un generador o inversor sin interruptor de transferencia ni uses generadores en lugares cerrados.",
      mx: "Tras huracanes en Quintana Roo, Baja California Sur o Guerrero, hay apagones de días. CFE advierte sobre el riesgo de retroalimentación: la energía de un generador mal conectado puede electrocutar a sus trabajadores. En una emergencia llama al 911.",
      sim: "S11",
      vida: "Dibuja el tablero de tu casa (sin abrirlo) a partir de las etiquetas de los interruptores y marca qué circuitos irían al subtablero de cargas críticas.",
      err: ["Conectar un generador a un contacto de la casa («cable suicida»).", "Usar un generador en la cochera o dentro de la casa.", "Esperar que un sistema interconectado sin baterías dé luz en un apagón."],
      ejer: [["¿Qué hace el inversor híbrido al detectar un apagón?", "Se separa de la red y alimenta las cargas críticas con baterías y paneles."], ["¿Qué es la retroalimentación?", "Que la energía de un generador o inversor regrese a la red y ponga en peligro a los trabajadores."], ["¿Por qué no se usa un generador en lugares cerrados?", "Porque su escape tiene monóxido de carbono, que es mortal."]],
      quiz: [
        { t: "om", p: "En un apagón, un sistema híbrido…", o: ["Se separa de la red y alimenta las cargas críticas", "Se apaga por completo siempre", "Envía energía a toda la colonia", "Deja de cargar las baterías"], c: 0, e: "Forma una microrred propia." },
        { t: "om", p: "Conectar un generador al tablero sin interruptor de transferencia…", o: ["Puede electrocutar a los trabajadores de CFE", "Es seguro", "Mejora la red", "Baja el recibo"], c: 0, e: "La energía regresa a la red.", crit: true },
        { t: "vf", p: "Un generador de gasolina se puede usar de forma segura dentro de la cochera cerrada.", c: false, e: "El monóxido de carbono es mortal.", crit: true },
        { t: "om", p: "El respaldo con baterías es sobre todo…", o: ["Un seguro contra apagones", "Una forma de bajar el IVA", "Obligatorio por CFE", "Un panel solar"], c: 0, e: "No ahorra dinero por sí mismo." },
        { t: "om", p: "Una estación de energía portátil sirve para…", o: ["Módem, focos y celulares en un apagón", "Toda la casa con aire acondicionado", "Vender energía a CFE", "Cargar un camión"], c: 0, e: "Tiene de 0,5 a 3 kWh." }
      ],
      res: ["El inversor híbrido se separa de la red en un apagón.", "Alimenta cargas críticas con baterías y paneles.", "Las cargas críticas van en un subtablero separado.", "Nunca conectes generadores o inversores sin interruptor de transferencia.", "El respaldo es un seguro, no una fuente de ahorro."]
    },
    {
      id: "9-9", t: "Seguridad, ubicación y reciclaje", d: "Ventilación, incendio de litio, normas, dónde desechar.", min: 35, e: true,
      preg: "¿Dónde pondrías las baterías de un sistema solar: en la recámara, en la cochera o en la azotea al sol?",
      obj: ["Aplicar las reglas de seguridad y ubicación de un banco de baterías.", "Explicar qué hacer ante una batería dañada y cómo reciclarlas."],
      txt: `Un banco de baterías guarda mucha energía en poco espacio. Bien instalado es seguro, pero mal manejado puede causar **cortocircuitos, quemaduras, incendios o gases peligrosos**. Esta lección es para supervisar la instalación, no para manipular baterías (experimento 🔴 [Abrir o cortocircuitar baterías](#/experimento/e-banco-real)).

## Los riesgos
1. **Cortocircuito:** una herramienta metálica que toque dos bornes puede hacer circular cientos o miles de amperios: el metal se funde, salen chispas y hay quemaduras graves.
2. **Fuga térmica (litio):** si una celda de litio se daña, se sobrecarga o se calienta mucho, puede calentarse sola en cadena, emitir gases tóxicos e incendiarse. Las LFP son mucho más resistentes que las NMC, pero no invulnerables.
3. **Hidrógeno (plomo-ácido):** al cargarse, las baterías abiertas emiten **hidrógeno**, explosivo si se acumula en un cuarto cerrado.
4. **Ácido (plomo-ácido):** el electrolito quema la piel y los ojos.
5. **Voltaje:** un banco de 48 V no suele ser mortal al tocarlo, pero los de alto voltaje (200–500 V) sí lo son.

## Dónde instalarlas
- En un lugar **fresco** (idealmente 15 a 30 °C), **seco**, **ventilado** y **a la sombra**. Nunca al sol en la azotea.
- **No** en recámaras ni en lugares donde duerma gente, ni bajo escaleras que son ruta de escape.
- **Lejos** de materiales inflamables (gasolina, gas, cartón, ropa).
- Una **cochera** o un cuarto de servicio ventilado, sobre una superficie firme, suelen ser buenos lugares, a la altura que indique el fabricante y protegidas de golpes de auto.
- Con **acceso restringido** para niños y mascotas.
- Respetando las distancias, protecciones (fusibles, interruptores de CD) y señalización que pide el fabricante y la norma.

Respuesta a la pregunta: en la **cochera o un cuarto de servicio ventilado y fresco**, nunca en la recámara ni al sol.

## Señales de alerta
- La batería está **hinchada** o deformada.
- Huele a químico, a «huevo podrido» (plomo-ácido) o a quemado.
- Sale humo o se oyen chasquidos o silbidos.
- Está mucho más caliente de lo normal.
- El BMS o el inversor muestran alarmas.

**Qué hacer:** no la toques ni intentes moverla; **aléjate** con todos; si hay humo o fuego, **llama al 911** y explica que es una batería de litio; corta la energía solo si puedes hacerlo con seguridad desde el interruptor; avisa al instalador. Un incendio de litio es difícil de apagar: deja que actúen los bomberos.

## El reciclaje
- **Plomo-ácido:** se recicla en más de 95 %; los distribuidores suelen recibirlas a cambio de un descuento. **Nunca** se tiran a la basura ni se abren.
- **Litio:** contiene litio, cobalto, níquel, cobre y aluminio valiosos. Se deben llevar a **centros autorizados** o devolver al proveedor; la industria del reciclaje de litio está creciendo.
- **Pilas pequeñas** (AA, AAA, de botón): a los contenedores de acopio de pilas de tu ciudad.
En México, las baterías se consideran residuos de manejo especial o peligrosos según su tipo: verifica el programa de acopio de tu municipio y la regulación de SEMARNAT.`,
      idea: "Las baterías pueden causar cortocircuitos, fuga térmica, hidrógeno o quemaduras por ácido. Instálalas en un lugar fresco, seco, ventilado, a la sombra, lejos de inflamables y fuera de recámaras. Si una batería se hincha, humea o huele raro, aléjate y llama al 911. Recíclalas en centros autorizados.",
      mx: "Muchas ciudades de México tienen contenedores para pilas y programas de acopio de residuos electrónicos. Las baterías de auto se devuelven donde compras la nueva. Verifica el programa de tu municipio y las reglas de SEMARNAT para residuos peligrosos.",
      vig: "las normas de instalación y de manejo de residuos cambian; verifica con el fabricante, la NOM vigente y SEMARNAT",
      exp: ["e-carga-pila", "e-banco-real"],
      vida: "Recorre tu casa y elige el mejor lugar para un banco de baterías aplicando las reglas de esta lección. Escribe por qué descartaste los demás lugares.",
      err: ["Instalar baterías en la recámara o al sol en la azotea.", "Tirar baterías a la basura común.", "Intentar apagar con agua o mover una batería de litio que humea."],
      ejer: [["¿Qué gas emiten las baterías de plomo-ácido abiertas al cargarse?", "Hidrógeno, que es explosivo."], ["Nombra tres señales de alerta de una batería.", "Hinchazón, olor raro, humo, calor excesivo o alarmas."], ["¿Qué haces si una batería de litio humea?", "Alejarse, no tocarla y llamar al 911."]],
      quiz: [
        { t: "om", p: "¿Dónde NO se deben instalar baterías?", o: ["En una recámara", "En un cuarto de servicio ventilado", "En una cochera fresca", "En un gabinete técnico ventilado"], c: 0, e: "Nunca donde duerme gente." },
        { t: "om", p: "Si una batería de litio se hincha y humea, lo correcto es…", o: ["Alejarse y llamar al 911", "Perforarla", "Echarle agua y moverla", "Cargarla"], c: 0, e: "Puede incendiarse.", crit: true },
        { t: "vf", p: "Las baterías de plomo-ácido se reciclan en más de 95 %.", c: true, e: "El plomo se recupera casi por completo." },
        { t: "om", p: "La fuga térmica es…", o: ["Un calentamiento descontrolado de una celda de litio", "Una fuga de agua", "Un ahorro de energía", "Un tipo de panel"], c: 0, e: "Puede provocar incendio." },
        { t: "om", p: "Una herramienta metálica que toca los dos bornes de una batería grande…", o: ["Provoca un cortocircuito peligroso", "La carga", "No hace nada", "Mide el voltaje"], c: 0, e: "Puede fundirse y causar quemaduras.", crit: true }
      ],
      res: ["Riesgos: cortocircuito, fuga térmica, hidrógeno, ácido y voltaje.", "Lugar fresco, seco, ventilado, a la sombra y lejos de inflamables.", "Nunca en recámaras ni al sol.", "Ante hinchazón, humo u olor raro: alejarse y llamar al 911.", "Recicla en centros autorizados; nunca a la basura."]
    },
    {
      id: "9-10", t: "Almacenamiento a gran escala", d: "Bombeo, aire comprimido, baterías de red, almacenamiento térmico.", min: 30,
      preg: "Si un país quiere que casi toda su electricidad sea solar y eólica, ¿cómo guarda energía para millones de casas durante la noche?",
      obj: ["Describir las tecnologías de almacenamiento a gran escala.", "Explicar los servicios que el almacenamiento da a la red."],
      txt: `## Por qué la red necesita almacenamiento
Con mucha solar y eólica, la red necesita guardar energía en distintas escalas de tiempo:
- **Segundos a minutos:** para estabilizar la frecuencia cuando una central falla o cambia la producción.
- **Horas:** para mover la energía del mediodía a la noche (aplanar la curva del pato, lección 2.7).
- **Días a semanas:** para periodos sin sol ni viento.
- **Estaciones:** para guardar energía del verano al invierno (lo más difícil).

## Las tecnologías
| Tecnología | Cómo guarda | Duración típica | Eficiencia |
|---|---|---|---|
| **Centrales de bombeo** | Agua subida a un embalse alto | 6 – 24 h | 70 – 80 % |
| **Baterías de red (litio)** | Química | 1 – 8 h | 85 – 92 % |
| **Baterías de flujo** | Líquidos en tanques | 4 – 12 h | 65 – 80 % |
| **Aire comprimido** | Aire a presión en cavernas | 6 – 24 h | 50 – 70 % |
| **Térmico (sales fundidas)** | Calor | 6 – 15 h | Alta, dentro de plantas termosolares |
| **Volantes de inercia** | Rueda que gira muy rápido | Segundos a minutos | 85 – 90 % |
| **Hidrógeno** | Gas producido por electrólisis | Días a estaciones | 30 – 40 % (de electricidad a electricidad) |

## Las centrales de bombeo
Son más de **90 %** del almacenamiento de energía de las redes del mundo. Usan dos embalses a distinta altura (lección 7.3). Son baratas por kWh almacenado y duran más de 50 años, pero necesitan geografía adecuada y años de construcción.

## Las baterías de red
Son grandes contenedores con miles de celdas de litio (sobre todo LFP), inversores y sistemas de enfriamiento y de protección contra incendio. Se instalan en meses, a menudo junto a parques solares o en subestaciones. Su costo bajó muchísimo en la última década, y hoy son la tecnología de almacenamiento que más crece. California, Texas, Australia, China y Chile tienen grandes instalaciones de cientos de MW.

## Los servicios a la red
1. **Arbitraje:** comprar energía cuando es barata (mediodía) y entregarla cuando es cara (noche).
2. **Regulación de frecuencia:** responder en milisegundos para mantener los 60 Hz.
3. **Reserva:** cubrir de inmediato la falla de una central.
4. **Evitar recortes** de energía solar o eólica que sobra.
5. **Aplazar inversiones** en líneas y subestaciones.
6. **Arranque en negro:** ayudar a restablecer la red tras un apagón general.

## El almacenamiento «escondido»
- La **gestión de la demanda** (cargar autos eléctricos, bombear agua o enfriar edificios al mediodía) funciona como almacenamiento.
- Los **autos eléctricos** conectados a la red podrían devolver energía (V2G, lección 13.4).
- Los **calentadores** de agua y el hielo para aire acondicionado guardan energía térmica.

## Respuesta a la pregunta
Con una combinación: centrales de bombeo y baterías de red para las horas de la noche, hidroeléctricas y geotermia firmes, interconexiones con otras regiones, gestión de la demanda y, para periodos largos, hidrógeno u otras tecnologías en desarrollo.`,
      idea: "La red necesita almacenamiento de segundos a estaciones. Las centrales de bombeo son más de 90 % del almacenamiento mundial; las baterías de litio de red son las que más crecen. También hay baterías de flujo, aire comprimido, almacenamiento térmico, volantes e hidrógeno.",
      mx: "En México ya se instalan baterías junto a parques solares (por ejemplo, en el proyecto de CFE en Puerto Peñasco y en Baja California Sur) y los planes de SENER incluyen almacenamiento para integrar más renovables. Verifica el avance en el PRODESEN.",
      vig: "los proyectos de almacenamiento en México avanzan: consulta el PRODESEN",
      sim: "S13",
      vida: "En la simulación [S13](#/simulacion/S13), con 40 % de solar, aumenta el almacenamiento de 0 a 30 %. Describe cómo cambia la curva y qué servicio da a la red.",
      err: ["Pensar que las baterías de litio son la única forma de almacenar energía.", "Creer que el hidrógeno es eficiente para guardar y devolver electricidad.", "Olvidar que la gestión de la demanda también funciona como almacenamiento."],
      ejer: [["¿Qué tecnología es la mayor parte del almacenamiento mundial?", "Las centrales de bombeo."], ["¿Qué es el arbitraje?", "Comprar o guardar energía cuando es barata y entregarla cuando es cara."], ["¿Para qué escalas de tiempo sirve el hidrógeno?", "Para días o estaciones."]],
      quiz: [
        { t: "om", p: "¿Qué tecnología de almacenamiento crece más rápido hoy?", o: ["Baterías de litio de red", "Volantes de madera", "Carbón", "Aire caliente en globos"], c: 0, e: "Su costo bajó muchísimo." },
        { t: "om", p: "La eficiencia de guardar electricidad como hidrógeno y volver a electricidad es de…", o: ["30 – 40 %", "95 %", "100 %", "5 %"], c: 0, e: "Se pierde mucho en cada conversión." },
        { t: "vf", p: "Las baterías de red pueden responder en milisegundos para mantener la frecuencia.", c: true, e: "Es la regulación de frecuencia." },
        { t: "om", p: "Las centrales de bombeo guardan energía en…", o: ["Agua elevada en un embalse", "Baterías químicas", "Sales fundidas", "Hidrógeno"], c: 0, e: "Energía potencial." },
        { t: "om", p: "Cargar autos eléctricos al mediodía con exceso solar es un ejemplo de…", o: ["Gestión de la demanda", "Fuga térmica", "Factor de planta", "Albedo"], c: 0, e: "Funciona como almacenamiento." }
      ],
      res: ["La red necesita almacenamiento de segundos a estaciones.", "El bombeo es más de 90 % del almacenamiento mundial.", "Las baterías de litio de red son las que más crecen.", "El almacenamiento da arbitraje, frecuencia, reserva y menos recortes.", "La gestión de la demanda también funciona como almacenamiento."]
    }
  ]
});
