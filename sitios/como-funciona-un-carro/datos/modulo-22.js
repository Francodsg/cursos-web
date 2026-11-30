// M22. Modificaciones y tuning
registrarModulo({
  id: "m22", n: 22, nivel: 6, t: "Modificaciones y tuning", quizMin: 30, quizN: 20,
  obj: "Planear modificaciones legales, seguras y equilibradas, con expectativas realistas.",
  acts: ["Diseñar en papel el plan de modificación de un carro con presupuesto por etapas (lección 22.10).", "Calcular el efecto de unos rines nuevos en el velocímetro con la [calculadora C5](#/calculadora/C5).", "Estimar la aceleración con la [calculadora C14](#/calculadora/C14) antes y después de un cambio.", "Calcular la potencia con la [calculadora C3](#/calculadora/C3) y el consumo de un equipo de audio con la [calculadora C13](#/calculadora/C13)."],
  sims: [], calcs: ["C3", "C5", "C14", "C13"],
  eval: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %.",
  extra: [
    { t:"ord", p:"Ordena las mejoras de un proyecto equilibrado:", o:["Mantenimiento al día", "Llantas", "Frenos", "Suspensión", "Potencia"], e:"Primero que frene y agarre; después, que corra.", lec:"22.10" },
    { t:"vf", p:"Quitar el catalizador es una modificación legal en la mayoría de los países.", c:false, e:"Es ilegal en muchos lugares y aumenta mucho la contaminación.", lec:"22.2" }
  ],
  lecciones: [
    {
      id: "22.1", t: "Qué es el tuning y sus reglas de oro", min: 35,
      d: "Estilos (JDM, de calle, todoterreno, restomod, lowrider), legalidad, seguro, garantía, verificación; primero mantenimiento, luego potencia.",
      preg: "Modificar un carro puede hacerlo más divertido, más capaz o más tuyo… o más peligroso, ilegal y caro. ¿Dónde está la línea?",
      obj: ["Conocer los estilos de modificación más comunes.", "Entender las consecuencias legales, de seguro y de garantía.", "Aplicar las reglas de oro de una buena modificación."],
      txt: `**Tuning** (o «preparación») es modificar un carro para cambiar su desempeño, su comportamiento o su apariencia. Es una afición con una comunidad enorme y mucho ingenio, pero conviene hacerlo con conocimiento.

## Estilos
- **JDM** (inspirado en los carros del mercado japonés): compactos y deportivos japoneses, motores de alto régimen, turbo, estética limpia.
- **De calle:** mejoras moderadas para el día a día: llantas, frenos, suspensión, algo de potencia.
- **De pista:** carros preparados para circuitos, con jaula, asientos de competencia y arneses; a menudo poco prácticos en la calle.
- **Todoterreno (off-road):** pickups y 4x4 con suspensión elevada, llantas de terreno y protecciones (lección [22.11](#/leccion/22.11)).
- **Restomod:** un clásico con apariencia original y mecánica moderna (frenos de disco, inyección, A/C) (lección [23.3](#/leccion/23.3)).
- **Lowrider:** carros muy bajos, con suspensión hidráulica o de aire y estética muy elaborada; una cultura con historia propia.
- **Clásico original:** el extremo opuesto: conservar el carro como salió de fábrica.

## Antes de tocar una sola pieza
- **Legalidad:** cada país regula ruido del escape, emisiones, altura, luces, polarizado, tamaño de llantas y cambios de motor. Algunas modificaciones requieren una **homologación** o una inspección. Una modificación ilegal puede costar multas, retiro de placas o no pasar la verificación.
- **Seguro:** **declara** las modificaciones a tu aseguradora. Si no lo haces, pueden negarte el pago de un siniestro. Algunas modificaciones encarecen la póliza.
- **Garantía:** una modificación puede anular la garantía de las piezas relacionadas (por ejemplo, una reprogramación anula la del motor y la transmisión en muchas marcas).
- **Reventa:** muchas modificaciones **bajan** el valor del carro o reducen los compradores interesados. Guarda las piezas originales.

## Las reglas de oro
1. **Primero el mantenimiento.** Un carro con fugas, frenos gastados o la banda de tiempo vencida no se mejora: se repara. Más potencia en un motor cansado acelera su fin.
2. **Primero frenar y agarrar, luego correr.** Llantas, frenos y suspensión antes que potencia (lección [22.10](#/leccion/22.10)).
3. **Un objetivo claro.** «Más rápido en la pista», «más capaz en terracería», «más cómodo y con mejor sonido»: cada objetivo lleva a decisiones distintas.
4. **Equilibrio.** Cada cambio afecta a otros sistemas: más potencia pide mejores frenos, enfriamiento, embrague y llantas.
5. **Calidad y profesionales.** Piezas de marcas reconocidas e instalación correcta; lo barato en frenos, suspensión o electricidad puede ser peligroso.
6. **Legal y documentado.** Facturas, homologaciones y registro en [Mi garaje](#/garaje).
7. **Expectativas realistas.** Muchas piezas prometen más de lo que dan; el dinamómetro y el cronómetro dicen la verdad.`,
      asi: `Piensa en un carro que te gustaría modificar. Escribe en una línea tu objetivo y qué estilo se acerca más. Busca el reglamento de tránsito de tu país o estado sobre ruido de escape, altura, luces y polarizado.`,
      ej: `**El turbo antes que los frenos.** Luis instala un kit de turbo barato en su compacto de 180 000 km, que todavía tiene los frenos y las llantas de fábrica gastados. En la primera salida a carretera, la potencia extra lo sorprende en una curva y los frenos se desvanecen. Sale bien librado, pero el motor, cansado, se daña meses después. Su amigo Raúl, con el mismo carro, empezó por llantas, frenos y suspensión: es más rápido en las curvas que Luis con turbo.`,
      prac: { s:"v", t:"Define el objetivo y las reglas de tu proyecto", tiempo:"20 min", h:"Libreta, el reglamento de tránsito de tu país.", pasos:["Elige un carro y escribe el objetivo de la modificación en una línea.", "Elige el estilo que mejor lo describe.", "Busca qué dice tu reglamento sobre escape, altura, luces y polarizado.", "Anota qué tendrías que declarar a tu aseguradora."], obs:"Tienes un objetivo claro y conoces los límites legales." },
      mitos: ["«Lo que se vende en una tienda es legal.» Muchas piezas se venden «solo para competencia».", "«Si no le digo al seguro, no pasa nada.» Pueden negarte el pago de un siniestro.", "«Más potencia es siempre la primera mejora.» Primero frenar y agarrar."],
      taller: `Elige talleres especializados con experiencia comprobable, que expliquen lo que harán, den factura y garantía, y midan resultados.`,
      res: ["El tuning modifica desempeño, comportamiento o apariencia.", "Revisa legalidad, seguro, garantía y reventa antes de modificar.", "Primero el mantenimiento; primero frenar y agarrar, luego correr.", "Define un objetivo claro y busca el equilibrio.", "Usa piezas de calidad, profesionales y documenta todo."],
      q: [
        { t:"om", p:"¿Qué es lo primero en un proyecto de modificación?", o:["Tener el mantenimiento al día", "Instalar un turbo", "Poner un escape ruidoso", "Bajar la suspensión"], c:0, e:"Un carro cansado no se mejora: se repara." },
        { t:"vf", p:"Conviene declarar las modificaciones a la aseguradora.", c:true, e:"Si no, pueden negar el pago de un siniestro." },
        { t:"om", p:"¿Qué es un restomod?", o:["Un clásico con apariencia original y mecánica moderna", "Un carro de pista", "Un carro eléctrico", "Un carro sin modificar"], c:0, e:"Frenos de disco, inyección, A/C." },
        { t:"om", p:"¿Qué puede pasar con la garantía al reprogramar la ECU?", o:["Puede anularse la del motor y la transmisión", "Se duplica", "Nada", "Se extiende"], c:0, e:"Revisa las condiciones." },
        { t:"om", p:"¿Qué haces con las piezas originales que quitas?", o:["Guardarlas", "Tirarlas", "Venderlas siempre", "Nada"], c:0, e:"Ayudan a la reventa o a volver al original." }
      ]
    },
    {
      id: "22.2", t: "Admisión y escape", min: 35,
      d: "Qué ganan de verdad (pocos HP sin reprogramar), ruido y legalidad; por qué no se quita el catalizador.",
      preg: "Un filtro de aire de alto flujo y un escape deportivo prometen «+20 HP». ¿Cuánto ganan en realidad?",
      obj: ["Entender qué hacen las modificaciones de admisión y escape.", "Tener expectativas realistas de ganancia.", "Conocer los límites legales y ambientales."],
      txt: `Un motor es una **bomba de aire** (lección [5.5](#/leccion/5.5)): cuanto más aire entra y sale con facilidad, más combustible puede quemar. La admisión y el escape son las modificaciones más populares… y las más sobrevaloradas.

## Admisión
- **Filtro de alto flujo** (de algodón aceitado o espuma) en la caja original: deja pasar algo más de aire. Ganancia: muy pequeña en un motor atmosférico de calle, a menudo imposible de notar. Ojo: algunos filtran **menos**, y el aceite de los filtros de algodón puede ensuciar el sensor **MAF** si se aceitan de más.
- **Admisión abierta** (filtro cónico sin caja): suena más fuerte, pero a menudo toma aire **caliente** del compartimento del motor, lo que puede **reducir** la potencia. Las buenas admisiones toman aire frío del exterior y aíslan el filtro del calor.
- **Riesgo:** en caminos con agua, una admisión baja puede tragar agua (hidrobloqueo, lección [20.9](#/leccion/20.9)).

## Escape
- **Escape trasero (silenciador):** cambia sobre todo el **sonido**; ganancia pequeña.
- **Escape completo** (desde el catalizador) de mayor diámetro y curvas suaves: algo de ganancia, más en motores **turbo**, donde la contrapresión importa más.
- **Múltiple de escape (headers)** con tubos de igual longitud: mejora el «barrido» de los gases; ganancia moderada en motores atmosféricos, mayor si se reprograma la ECU.
- **Diámetro excesivo:** un tubo demasiado grande reduce la velocidad de los gases y puede **quitar par** a bajas rpm.

## Cuánto se gana de verdad
En un motor de calle **sin reprogramar**, admisión y escape juntos suelen dar **pocos HP** (a menudo un pequeño porcentaje). La ECU ajusta la mezcla dentro de sus márgenes, pero el gran salto viene cuando se **reprograma** (lección [22.3](#/leccion/22.3)) para aprovechar el aire extra. Desconfía de las promesas de «+30 HP» por un filtro.

## Ruido y legalidad
- Muchos países limitan los **decibeles** del escape y prohíben los escapes **sin silenciador** o con válvulas que lo anulan. Los vecinos y la policía lo notan.
- Un escape muy ruidoso cansa en viajes largos y puede generar **resonancia** (zumbido) a velocidad de crucero.

## El catalizador: no se quita
El **catalizador** convierte los gases más tóxicos (CO, HC y NOx) en otros menos dañinos (lección [8.2](#/leccion/8.2)). Quitarlo:
- Es **ilegal** en muchos países y hace imposible pasar la verificación.
- **Aumenta mucho** la contaminación que respiran todos.
- Enciende el **Check Engine** (sensor de oxígeno posterior) y algunos carros entran en modo de emergencia.
- La ganancia de potencia en un carro moderno es **pequeña**.
Lo mismo vale para el **filtro de partículas (DPF)** y el **EGR** en diésel, y para el sistema **AdBlue**: retirarlos es ilegal en muchos lugares y muy contaminante. Si un catalizador está tapado, se **reemplaza** por uno nuevo de buena calidad, incluso uno de alto flujo homologado.`,
      asi: `Mira el sistema de admisión de tu carro desde el filtro hasta el motor y el escape desde abajo (sin meterte bajo el carro). Localiza el catalizador. Busca el límite de ruido del escape en el reglamento de tu país.`,
      ej: `**El cono caliente.** Diego instala un filtro cónico abierto en lugar de la caja original de su compacto. El motor suena más agresivo y él siente que «empuja más». Su amigo lo lleva a un dinamómetro: en un día caluroso, después de 20 minutos de tráfico, el carro tiene **menos** potencia que con la caja original, porque el filtro toma aire caliente del motor. Diego instala un escudo térmico y un ducto que trae aire frío del frente: la potencia vuelve a la original, con un poco más de sonido.`,
      prac: { s:"v", t:"Recorre la admisión y el escape de tu carro", tiempo:"20 min", h:"Lámpara, manual.", seg:"Motor frío. No te metas bajo el carro si no está sobre torres o rampas.", pasos:["Sigue la admisión desde la toma de aire hasta el motor.", "Localiza el sensor MAF y el filtro.", "Mira el escape desde un costado: múltiple, catalizador, silenciadores.", "Anota qué modificaciones serían legales en tu país."], obs:"Conoces la ruta del aire de tu carro y sus límites legales." },
      mitos: ["«Un filtro de alto flujo da +20 HP.» En un motor de calle, la ganancia suele ser muy pequeña.", "«Cuanto más grande el escape, mejor.» Un diámetro excesivo puede quitar par.", "«Quitar el catalizador da mucha potencia.» Gana poco, es ilegal y contamina mucho."],
      taller: `Si el catalizador está tapado (pérdida de potencia, olor a azufre, código P0420), reemplázalo por uno nuevo homologado. Instala escapes con soportes y juntas correctas para evitar fugas de monóxido.`,
      res: ["El motor es una bomba de aire: admisión y escape afectan su respiración.", "Sin reprogramar, la ganancia suele ser pequeña.", "Una admisión abierta puede tomar aire caliente y perder potencia.", "El escape tiene límites de ruido legales.", "No se quitan el catalizador, el DPF ni el EGR."],
      q: [
        { t:"om", p:"¿Por qué un filtro cónico abierto puede reducir la potencia?", o:["Toma aire caliente del compartimento del motor", "Porque es más grande", "Por el color", "No la reduce nunca"], c:0, e:"El aire caliente es menos denso." },
        { t:"vf", p:"Quitar el catalizador aumenta mucho la contaminación y es ilegal en muchos países.", c:true, e:"Y enciende el Check Engine." },
        { t:"om", p:"¿Cuándo dan más ganancia la admisión y el escape?", o:["Cuando se reprograma la ECU para aprovecharlos", "Nunca", "Solo con lluvia", "Siempre mucho"], c:0, e:"Y más en motores turbo." },
        { t:"om", p:"¿Qué puede pasar con un tubo de escape demasiado grande?", o:["Pierdes par a bajas rpm", "Ganas siempre potencia", "Se silencia", "Nada"], c:0, e:"Los gases pierden velocidad." },
        { t:"om", p:"El catalizador está tapado. ¿Qué haces?", o:["Reemplazarlo por uno nuevo homologado", "Quitarlo", "Perforarlo", "Ignorarlo"], c:0, e:"Es lo legal y lo correcto." }
      ]
    },
    {
      id: "22.3", t: "Reprogramación de la ECU", min: 35,
      d: "Remap por etapas, márgenes del fabricante, riesgos (temperatura, detonación, transmisión), talleres serios con dinamómetro.",
      preg: "Algunos motores ganan un 20–30 % de potencia solo cambiando el programa de la ECU. ¿De dónde sale esa potencia y qué cuesta?",
      obj: ["Entender qué cambia una reprogramación.", "Conocer las etapas y sus requisitos.", "Evaluar los riesgos y elegir un taller serio."],
      txt: `La **ECU** decide cuánto combustible inyectar, cuándo hacer la chispa y, en motores turbo, cuánta **presión** dar (lecciones [6.3](#/leccion/6.3) y [5.6](#/leccion/5.6)). Sus mapas de fábrica dejan **márgenes** para proteger el motor en cualquier clima, combustible y uso, y para cumplir normas de emisiones y ruido. Una **reprogramación** (remap) modifica esos mapas.

## Qué se cambia
- **Presión del turbo** (la mayor fuente de ganancia en motores turbo).
- **Avance del encendido** (más avance = más potencia, hasta el límite de la detonación, lección [3.8](#/leccion/3.8)).
- **Mezcla** aire-combustible.
- **Limitadores**: de rpm, de velocidad, de par en ciertas marchas.
- En automáticas, a veces también el **programa de cambios** (TCU).

## Etapas
Los talleres suelen hablar de **etapas** (en inglés, stages), aunque cada uno las define a su manera:
- **Etapa 1:** solo programa, con piezas de fábrica. En motores **turbo** modernos, la ganancia puede ser notable (a menudo 15–30 %); en **atmosféricos**, pequeña (a menudo menos del 5–10 %).
- **Etapa 2:** programa más admisión, escape (sin quitar el catalizador), intercooler mejorado y a veces bujías más frías.
- **Etapa 3:** turbo más grande, inyectores, bomba de combustible, embrague reforzado y, a menudo, partes internas del motor reforzadas.

## Los riesgos
- **Temperatura:** más potencia = más calor en el motor, el turbo, el aceite y la transmisión. El sistema de enfriamiento de fábrica puede quedarse corto.
- **Detonación:** un mapa agresivo con combustible de menor octanaje puede dañar pistones (lección [4.3](#/leccion/4.3)). Un buen programa se calibra para el combustible que realmente usarás.
- **Transmisión y embrague:** el **par** extra puede hacer patinar el embrague o dañar una caja automática o de doble embrague que estaba al límite.
- **Durabilidad:** turbo, bielas y pistones trabajan más.
- **Garantía, seguro y emisiones:** casi siempre se anula la garantía del motor; hay que declararlo al seguro; un programa que desactiva controles de emisiones es ilegal.
- **Programas genéricos** descargados o «cajitas» que se conectan a un sensor y engañan a la ECU: resultados impredecibles.

## Un taller serio
- Mide el carro en un **dinamómetro** antes y después.
- **Registra datos** (temperaturas, detonación, ajustes de combustible) durante pruebas.
- Revisa el estado del motor **antes** (compresión, fugas, bujías).
- Ajusta el programa a **tu** carro y combustible, guarda una copia del **original** y puede regresarlo.
- No promete cifras milagrosas y da **garantía** de su trabajo.

Calcula la potencia con la [calculadora C3](#/calculadora/C3) a partir de los datos de par y rpm del dinamómetro.`,
      asi: `Busca la potencia y el par de fábrica de tu motor y si es turbo o atmosférico. Con la [calculadora C3](#/calculadora/C3), calcula cuánta potencia tendría con un 15 % más de par a las mismas rpm.`,
      ej: `**Dos reprogramaciones.** Ana y Carlos tienen el mismo hatchback turbo. Carlos compra un programa genérico en línea: el carro gana potencia, pero en verano el motor cascabelea y al poco tiempo el embrague patina. Ana va a un taller con dinamómetro: le revisan el motor, ajustan el programa al combustible que usa, controlan temperaturas y le recomiendan un embrague reforzado. Gana un poco menos que Carlos en papel, pero su carro funciona perfecto años después.`,
      prac: { s:"v", t:"Calcula una ganancia realista", tiempo:"20 min", h:"Ficha técnica de un motor, la [calculadora C3](#/calculadora/C3).", pasos:["Anota la potencia, el par y las rpm de un motor turbo y uno atmosférico.", "Calcula con C3 la potencia con un 20 % más de par (turbo) y un 5 % más (atmosférico).", "Lista los componentes que deberías revisar o reforzar en cada caso.", "Escribe tres preguntas para un taller de reprogramación."], obs:"Tienes una expectativa realista y sabes qué preguntar.", calc:"C3" },
      mitos: ["«La reprogramación es gratis en potencia.» Se paga en calor, desgaste y garantía.", "«Los atmosféricos ganan tanto como los turbo.» Ganan mucho menos.", "«Una cajita que se conecta a un sensor es igual a un remap.» Engaña a la ECU y es impredecible."],
      taller: `Elige un taller con dinamómetro, registro de datos y garantía. Pide que te entreguen una copia del programa original y que revisen el motor antes de modificarlo.`,
      res: ["La reprogramación cambia presión del turbo, avance, mezcla y limitadores.", "En motores turbo la ganancia puede ser notable; en atmosféricos, pequeña.", "Los riesgos son calor, detonación, desgaste, transmisión y garantía.", "Un taller serio usa dinamómetro y registra datos.", "Desactivar controles de emisiones es ilegal."],
      q: [
        { t:"om", p:"¿En qué motores da más ganancia una reprogramación de etapa 1?", o:["Turbo", "Atmosféricos", "Iguales", "Eléctricos"], c:0, e:"Se puede subir la presión del turbo." },
        { t:"om", p:"¿Cuál es un riesgo de una reprogramación agresiva?", o:["Detonación y sobrecalentamiento", "Más durabilidad", "Menos consumo siempre", "Ninguno"], c:0, e:"Y daños en la transmisión." },
        { t:"vf", p:"Un taller serio mide el carro en un dinamómetro antes y después.", c:true, e:"Y registra datos." },
        { t:"om", p:"¿Qué puede pasar con el embrague tras un aumento grande de par?", o:["Puede patinar", "Dura más", "Nada", "Se vuelve automático"], c:0, e:"A menudo se refuerza." },
        { t:"om", p:"¿Qué debe guardar el taller antes de reprogramar?", o:["Una copia del programa original", "Nada", "La batería", "El aceite viejo"], c:0, e:"Para poder regresarlo." }
      ]
    },
    {
      id: "22.4", t: "Turbo y sobrealimentación añadida", min: 35,
      d: "Kits de turbo y supercargador, motor reforzado, combustible, enfriamiento; costo real.",
      preg: "Poner un turbo a un motor que no lo tenía es el sueño de muchos. ¿Qué hace falta además del turbo?",
      obj: ["Comparar los kits de turbo y de supercargador.", "Saber qué partes del motor deben acompañar la sobrealimentación.", "Estimar el costo real de un proyecto."],
      txt: `**Sobrealimentar** es meter aire a **presión** en el motor para quemar más combustible en cada ciclo (lección [5.6](#/leccion/5.6)). Es la forma más efectiva de ganar mucha potencia… y la más exigente.

## Turbo contra supercargador
| | Turbo | Supercargador (compresor mecánico) |
|---|---|---|
| **Cómo se mueve** | Con los gases del escape | Con una banda desde el cigüeñal |
| **Respuesta** | Retraso (lag) a bajas rpm, mucho empuje después | Inmediata, lineal |
| **Eficiencia** | Aprovecha energía que se perdía | Consume parte de la potencia del motor |
| **Calor** | Mucho calor en el escape y el compresor | Calor en el aire comprimido |
| **Instalación** | Múltiple de escape, tuberías de aceite y agua, intercooler | Más sencilla en muchos motores |

## Lo que acompaña a un kit
Un kit **completo y de calidad** incluye o requiere:
- **Intercooler** (enfría el aire comprimido para que sea más denso y evitar detonación).
- **Inyectores** más grandes y **bomba de combustible** de mayor caudal: más aire exige más combustible.
- **Reprogramación** o una ECU programable: sin ella, la mezcla queda pobre y el motor se daña.
- **Bujías** más frías y un calibre menor.
- **Válvula de alivio** (wastegate) y válvula de descarga.
- **Líneas de aceite** y de refrigerante para el turbo.
- **Sensores** de presión, de temperatura y de la mezcla (banda ancha) para vigilar.

## El motor
- Un motor **atmosférico** tiene una **relación de compresión** alta (lección [3.6](#/leccion/3.6)); con presión extra puede **detonar**. Con poca presión (una sobrealimentación suave) suele aguantar; con mucha, hacen falta **pistones** de menor compresión, **bielas** forjadas, empaque de cabeza reforzado y tornillos más resistentes.
- El motor debe estar **sano**: compresión pareja, sin consumo de aceite.

## El resto del carro
- **Embrague** reforzado y una **transmisión** que aguante el par.
- **Frenos** y **llantas** a la altura de la nueva potencia (lección [22.6](#/leccion/22.6)).
- **Enfriamiento** mejorado: radiador y enfriador de aceite.

## El costo real
El kit suele ser **solo una parte** del costo total. Suma: piezas de apoyo, mano de obra, reprogramación en dinamómetro, embrague, frenos, imprevistos y el **mantenimiento** más frecuente. Muchas veces, comprar un carro que **ya venía** con turbo de fábrica (con su garantía, enfriamiento y transmisión diseñados para ello) sale **más barato y confiable** que convertir uno atmosférico.

## Legalidad
Un cambio de este tamaño puede requerir **homologación**, cambiar las condiciones del seguro y afectar la verificación de emisiones. Infórmate antes.`,
      asi: `Calcula con la [calculadora C14](#/calculadora/C14) cuánto mejoraría la relación peso/potencia y la aceleración de un carro si pasara de 120 a 180 HP. Luego piensa qué más tendrías que cambiar para que frene y agarre a la altura.`,
      ej: `**El presupuesto que se triplicó.** Óscar compra un kit de turbo para su compacto atmosférico y presupuesta el precio del kit. En el taller le explican: inyectores, bomba de combustible, reprogramación en dinamómetro, embrague, mejores frenos y un radiador más grande. El total es casi el triple de lo que pensaba. Al hacer cuentas, decide vender su carro y comprar la versión turbo de fábrica del mismo modelo: más barato, con garantía y más confiable.`,
      prac: { s:"v", t:"Haz el presupuesto real de un kit de turbo", tiempo:"30 min", h:"La [calculadora C14](#/calculadora/C14), precios de referencia.", pasos:["Elige un carro atmosférico y un kit de turbo de referencia.", "Lista todas las piezas de apoyo necesarias.", "Suma mano de obra, reprogramación e imprevistos (20–30 %).", "Calcula con C14 la mejora en aceleración.", "Compara el total con comprar la versión turbo de fábrica."], obs:"Conoces el costo real y lo comparas con una alternativa.", calc:"C14" },
      mitos: ["«El kit de turbo es todo lo que necesitas.» Hace falta combustible, programa, enfriamiento y refuerzos.", "«Un turbo siempre es mejor que un supercargador.» Cada uno tiene ventajas.", "«Cualquier motor aguanta un turbo.» Depende de la presión y de su estado."],
      taller: `Un proyecto de sobrealimentación debe hacerlo un taller especializado con dinamómetro, que revise el motor antes y te dé un presupuesto completo por escrito.`,
      res: ["El turbo usa los gases del escape; el supercargador, una banda del motor.", "Un kit necesita intercooler, combustible y reprogramación.", "Con presión alta, el motor necesita piezas internas reforzadas.", "Embrague, frenos, llantas y enfriamiento también deben mejorar.", "Comprar uno turbo de fábrica a menudo sale más barato."],
      q: [
        { t:"om", p:"¿Qué mueve a un supercargador?", o:["Una banda desde el cigüeñal", "Los gases del escape", "Un motor eléctrico siempre", "El viento"], c:0, e:"Por eso responde de inmediato." },
        { t:"om", p:"¿Para qué sirve el intercooler?", o:["Enfriar el aire comprimido", "Calentar el motor", "Filtrar el aceite", "Medir la presión"], c:0, e:"El aire frío es más denso." },
        { t:"vf", p:"Al agregar un turbo hace falta más combustible y una reprogramación.", c:true, e:"Sin ellas la mezcla queda pobre." },
        { t:"om", p:"¿Por qué un motor atmosférico puede detonar con mucha presión?", o:["Por su relación de compresión alta", "Porque es nuevo", "Por el color", "No puede"], c:0, e:"Se usan pistones de menor compresión." },
        { t:"om", p:"¿Qué alternativa conviene evaluar antes de convertir un motor?", o:["Comprar la versión turbo de fábrica", "Quitar el catalizador", "Poner llantas más grandes", "Nada"], c:0, e:"Suele ser más barata y confiable." }
      ]
    },
    {
      id: "22.5", t: "Suspensión: bajar o levantar", min: 40,
      d: "Resortes cortos, suspensión roscada, suspensión de aire; kits de elevación y su efecto en la estabilidad, los frenos y la alineación.",
      preg: "Un carro bajo se ve deportivo y una pickup levantada se ve imponente. ¿Qué pasa con la forma en que manejan?",
      obj: ["Conocer las formas de bajar o levantar un carro.", "Entender los efectos en el manejo, los frenos y la alineación.", "Planear un cambio de suspensión seguro."],
      txt: `Cambiar la altura cambia el **centro de gravedad**, la **geometría** de la suspensión y el **recorrido** de los amortiguadores (lecciones [12.1](#/leccion/12.1) a [12.3](#/leccion/12.3)).

## Bajar el carro
### Opciones
- **Resortes cortos:** la opción más barata. Bajan 20–40 mm. Deben combinarse con **amortiguadores** adecuados: los de fábrica, con menos recorrido, trabajan al límite, rebotan y se dañan pronto.
- **Suspensión roscada (coilover):** amortiguador y resorte en un conjunto con altura **ajustable** y, en muchos, dureza ajustable. Más cara, pero permite afinar.
- **Suspensión de aire:** bolsas de aire con un compresor: altura ajustable desde la cabina (bajo para estacionar, alto para topes). Cara y más compleja.
- ❌ **Cortar resortes** o calentarlos: el resorte puede salirse de su asiento o romperse; es peligroso y en muchos lugares ilegal.

### Efectos
- ✅ Centro de gravedad más bajo: menos balanceo en curvas, mejor aerodinámica.
- ⚠️ Menos **recorrido**: golpes contra los topes, el carro rebota en baches.
- ⚠️ **Geometría**: cambia la caída (camber) y la convergencia; sin alineación, las llantas se gastan por dentro (lección [12.8](#/leccion/12.8)).
- ⚠️ Roces de llantas con salpicaderas, defensas y bajos raspando en topes y rampas.
- ⚠️ **Más duro** en general; incómodo en calles en mal estado.
- ⚠️ La altura mínima puede estar regulada.

## Levantar el carro (kits de elevación)
### Opciones
- **Espaciadores** (separadores) sobre los resortes: levantan poco y barato, sin mejorar el recorrido.
- **Kits de suspensión** con resortes y amortiguadores más largos: más altura y, en buenos kits, más recorrido.
- **Elevación de carrocería** (body lift): bloques entre carrocería y chasis; permite llantas más grandes sin tocar la suspensión.
- **Llantas más grandes** (lección [22.7](#/leccion/22.7)).

### Efectos
- ✅ Más **altura libre** al piso y ángulos de ataque y salida para terracería.
- ⚠️ Centro de gravedad más alto: **más balanceo**, mayor riesgo de **volcadura**, menos estabilidad en curvas y viento lateral.
- ⚠️ **Frenos**: llantas más grandes y pesadas requieren más frenado (lección [22.6](#/leccion/22.6)).
- ⚠️ **Ángulos** de las flechas (cardán y homocinéticas) más pronunciados: vibraciones y desgaste.
- ⚠️ **Alineación**, **dirección** (más esfuerzo), **velocímetro** (calculadora C5) y **consumo** (más resistencia al aire).
- ⚠️ Los **sistemas de asistencia** (control de estabilidad, cámaras, radares) pueden necesitar recalibración.
- ⚠️ Faros apuntando alto: deslumbran.

## Siempre después de cambiar la altura
1. **Alineación** completa.
2. Ajustar la **altura de los faros**.
3. Revisar que no haya **roces** girando el volante a tope y comprimiendo la suspensión.
4. Revisar la **legalidad** y declarar el cambio al **seguro**.`,
      asi: `Mide la altura de tu carro: la distancia del centro de la rueda al borde de la salpicadera en las cuatro esquinas. Anótala. Así sabrás si está nivelado y tendrás una referencia antes de cualquier cambio.`,
      ej: `**Los resortes sin amortiguadores.** Ximena baja su hatchback con resortes cortos baratos y conserva los amortiguadores de fábrica. Se ve muy bien, pero en las calles con baches el carro **rebota** y golpea los topes, y en seis meses los amortiguadores revientan. Además, las llantas delanteras se gastaron por dentro porque no hizo la alineación. Termina comprando una suspensión completa (resortes y amortiguadores diseñados para trabajar juntos) y alineando: ahora el carro es bajo, firme y estable.`,
      prac: { s:"v", t:"Mide la altura y planea el cambio", tiempo:"20 min", h:"Cinta métrica, libreta, la [calculadora C5](#/calculadora/C5).", seg:"Carro en piso plano, con presión correcta en las llantas.", pasos:["Mide la altura del centro de la rueda al borde de la salpicadera en las cuatro esquinas.", "Decide si bajarías o levantarías tu carro y por qué.", "Elige la opción (resortes, roscada, aire, kit) y lista las piezas que la acompañan.", "Lista lo que harías después: alineación, faros, revisar roces y seguro."], obs:"Tienes las medidas actuales y un plan completo." },
      mitos: ["«Cortar los resortes es una forma barata de bajar el carro.» Es peligroso.", "«Una pickup levantada es más segura.» Es más propensa a volcar.", "«Después de bajar el carro no hace falta alinear.» La geometría cambia: hay que alinear."],
      taller: `Instala la suspensión en un taller especializado, haz la alineación completa y la calibración de los sistemas de asistencia si el carro los tiene.`,
      res: ["Bajar: resortes cortos con amortiguadores adecuados, suspensión roscada o de aire.", "Nunca cortes los resortes.", "Levantar aumenta la altura libre, pero también el riesgo de volcadura.", "Cambiar la altura afecta alineación, frenos, faros y asistencias.", "Siempre: alineación, faros, revisar roces, legalidad y seguro."],
      q: [
        { t:"om", p:"Instalas resortes cortos con los amortiguadores de fábrica. ¿Qué puede pasar?", o:["Rebotes y amortiguadores dañados pronto", "Nada", "Mejor comodidad", "Más altura"], c:0, e:"Deben trabajar juntos." },
        { t:"vf", p:"Cortar los resortes es una forma segura de bajar el carro.", c:false, e:"Pueden salirse de su asiento.", critica:true },
        { t:"om", p:"¿Qué efecto tiene levantar una pickup?", o:["Centro de gravedad más alto y más riesgo de volcadura", "Más estabilidad en curvas", "Menos consumo", "Frenado más corto"], c:0, e:"Maneja con más cuidado." },
        { t:"om", p:"¿Qué se hace siempre después de cambiar la altura?", o:["Alineación y ajuste de faros", "Cambio de aceite", "Lavado", "Nada"], c:0, e:"Y revisar roces." },
        { t:"om", p:"¿Qué ventaja tiene la suspensión de aire?", o:["Altura ajustable desde la cabina", "Es la más barata", "No necesita mantenimiento", "Es más simple"], c:0, e:"Es cara y compleja." }
      ]
    },
    {
      id: "22.6", t: "Frenos de mejor desempeño", min: 30,
      d: "Pastillas y discos de alto desempeño, líneas de acero trenzado, calipers mayores; frenar más antes de correr más.",
      preg: "Un carro que acelera de 0 a 100 en un segundo menos debe poder frenar de 100 a 0 al menos igual de bien. ¿Cómo se mejoran los frenos?",
      obj: ["Conocer las mejoras de frenos por orden de costo y efecto.", "Entender la importancia del líquido y del enfriamiento.", "Elegir mejoras equilibradas."],
      txt: `Los frenos **no** detienen el carro: lo que lo detiene es la **llanta** contra el piso. Los frenos convierten el movimiento en **calor** (lección [11.1](#/leccion/11.1)). Mejorar los frenos es, sobre todo, mejorar su capacidad de **soportar y disipar calor** sin desvanecerse.

## Mejoras, de la más sencilla a la más cara
1. **Líquido de frenos** de alto punto de ebullición (DOT 4 de alto desempeño o DOT 5.1, compatible con tu sistema; **nunca** DOT 5 de silicón en un sistema que no es para él). Cambiado con frecuencia. Es la mejora **más barata y efectiva** contra el desvanecimiento en uso intenso.
2. **Pastillas** de alto desempeño: más fricción y más resistencia al calor. Ojo: algunas pastillas de competencia necesitan **temperatura** para funcionar y frenan **peor en frío**, hacen ruido y mucho polvo: no son para la calle.
3. **Líneas de acero trenzado:** mangueras flexibles con una malla de acero que se hinchan menos: pedal más **firme** y preciso. Deben estar **homologadas** e instalarse bien.
4. **Discos** de mejor calidad: ranurados o perforados (ayudan a limpiar la pastilla y a disipar gases; los perforados de mala calidad se pueden agrietar), o discos de mayor diámetro.
5. **Calipers más grandes** (de varios pistones) con discos mayores: más fuerza de frenado y más masa para absorber calor. Pueden requerir **rines** más grandes.
6. **Ductos de enfriamiento** para uso en pista.

## Equilibrio
- Mejorar solo los frenos **delanteros** cambia el **reparto** de frenado; un exceso adelante o atrás afecta la estabilidad. Los kits buenos están diseñados para tu carro.
- El **ABS** y el control de estabilidad están calibrados para los frenos de fábrica; cambios grandes pueden alterar su funcionamiento.
- Unos frenos enormes con **llantas** baratas no frenan más: el límite es el agarre.

## Asentar las pastillas
Pastillas y discos nuevos necesitan un **asentamiento** (bedding): una serie de frenadas moderadas y progresivas, sin detenerse por completo con el freno pisado y caliente, para depositar una capa uniforme de material. Sigue las instrucciones del fabricante de las pastillas.

## La regla
**Frena más antes de correr más.** Cada caballo de potencia extra debe venir acompañado de la capacidad de detenerlo. Usa la [calculadora C7](#/calculadora/C7) para ver cuánto crece la distancia de frenado con la velocidad.`,
      asi: `Revisa en el tapón del depósito qué tipo de líquido DOT usa tu carro y cuándo se cambió por última vez. Mira tus frenos a través del rin: ¿discos ventilados, sólidos, tambores atrás?`,
      ej: `**Las pastillas de pista en la ciudad.** Eduardo instala pastillas de competencia en su carro de calle porque «frenan más». En la pista, después de dos vueltas, frenan increíble. Pero de camino al trabajo, en frío, frenan **menos** que las de fábrica, rechinan y ensucian los rines de polvo negro. Vuelve a unas pastillas de alto desempeño para calle y cambia el líquido por uno de alto punto de ebullición: es la combinación correcta para su uso.`,
      prac: { s:"v", t:"Revisa tus frenos y planea una mejora", tiempo:"20 min", h:"Lámpara, manual, la [calculadora C7](#/calculadora/C7).", seg:"Carro estacionado; no toques los frenos calientes.", pasos:["Lee el tipo de líquido en el tapón del depósito.", "Observa el tipo de discos y calipers a través del rin.", "Calcula con C7 la distancia de frenado a 100 y a 140 km/h.", "Ordena tres mejoras de frenos de la más sencilla a la más cara para tu uso."], obs:"Conoces tus frenos y tienes un plan de mejora equilibrado.", calc:"C7" },
      mitos: ["«Los frenos detienen el carro.» Lo detiene el agarre de las llantas.", "«Las pastillas de pista son mejores para todo.» En frío pueden frenar peor.", "«Los discos perforados siempre son mejores.» Los de mala calidad pueden agrietarse."],
      taller: `Las mejoras de frenos deben instalarlas profesionales, con piezas homologadas, purgado correcto y prueba. Pide el asentamiento de las pastillas.`,
      res: ["Mejorar los frenos es mejorar su resistencia al calor.", "El líquido de alto punto de ebullición es la mejora más barata y efectiva.", "Pastillas, líneas trenzadas, discos y calipers, en ese orden de costo.", "Cuida el equilibrio y no olvides las llantas.", "Frena más antes de correr más."],
      q: [
        { t:"om", p:"¿Cuál es la mejora de frenos más barata contra el desvanecimiento?", o:["Líquido de alto punto de ebullición", "Calipers gigantes", "Rines más grandes", "Escape deportivo"], c:0, e:"Y cambiarlo con frecuencia." },
        { t:"vf", p:"Algunas pastillas de competencia frenan peor en frío.", c:true, e:"Necesitan temperatura." },
        { t:"om", p:"¿Qué ventaja tienen las líneas de acero trenzado?", o:["Se hinchan menos y el pedal es más firme", "Pesan menos", "Son más baratas", "Hacen ruido"], c:0, e:"Deben estar homologadas." },
        { t:"om", p:"¿Qué limita al final la capacidad de frenar?", o:["El agarre de las llantas", "El color de los calipers", "El radio", "El escape"], c:0, e:"Frenos enormes con llantas malas no sirven." },
        { t:"om", p:"¿Qué es el asentamiento de las pastillas?", o:["Una serie de frenadas progresivas para depositar material uniforme", "Pintarlas", "Lijarlas", "Mojarlas"], c:0, e:"Sigue las instrucciones del fabricante." }
      ]
    },
    {
      id: "22.7", t: "Rines y llantas más grandes", min: 30,
      d: "Peso no suspendido, perfil bajo, roce, velocímetro (enlace a C5).",
      preg: "Unos rines de 19 pulgadas se ven espectaculares. ¿Qué pasa con la comodidad, la aceleración y el velocímetro?",
      obj: ["Calcular el efecto de cambiar la medida de llanta.", "Entender el peso no suspendido y el perfil bajo.", "Elegir rines y llantas compatibles y seguros."],
      txt: `## La medida exterior
Lo más importante al cambiar rines es mantener el **diámetro exterior** de la llanta casi igual al original (en general, dentro de un **±3 %**). Si cambias a un rin más grande, la llanta debe tener un **perfil más bajo** para compensar (estrategia «plus»: +1 pulgada de rin, menos perfil, más ancho).
Si el diámetro cambia:
- El **velocímetro** y el odómetro marcan mal (lección [13.2](#/leccion/13.2)).
- Cambian las **relaciones** efectivas: aceleración y consumo.
- El ABS y el control de estabilidad pueden confundirse.
- Puede haber **roce** con la salpicadera o la suspensión.
Calcúlalo con la [calculadora C5](#/calculadora/C5).

## Peso no suspendido
Todo lo que **no** está sostenido por los resortes (llantas, rines, frenos, parte de la suspensión) es **peso no suspendido**. Cuanto más pesa, más le cuesta a la suspensión mantener la llanta pegada al piso en los baches, y peor es la **comodidad** y el **agarre** en piso irregular. Además, una rueda pesada cuesta más **hacerla girar**: afecta la aceleración y el frenado más que el mismo peso en la carrocería. Por eso los rines **forjados** ligeros son caros y codiciados; los rines grandes y pesados baratos pueden empeorar el carro.

## Perfil bajo
Un perfil bajo (por ejemplo, 35 o 40) tiene un costado más corto y rígido:
- ✅ Respuesta más precisa de la dirección, menos deformación en curvas.
- ⚠️ **Menos comodidad**: transmite más los baches.
- ⚠️ Más riesgo de **dañar el rin** y de **chichones** en baches y topes.
- ⚠️ Llantas más **caras**.

## Compatibilidad del rin
Además del diámetro, el rin debe tener:
- El mismo **patrón de birlos** (número y círculo, por ejemplo 5×114,3).
- El **desplazamiento** (offset o ET) adecuado: indica qué tan adentro o afuera queda el rin. Uno incorrecto causa roces o cambia la geometría de la dirección.
- El **centro** del rin del tamaño del buje o con **anillos centradores**.
- La **capacidad de carga** suficiente para el peso del carro.
- Tuercas o birlos del **asiento** correcto (cónico, esférico o plano) según el rin.

## Llantas
- Índice de **carga** y de **velocidad** al menos como los originales (lección [13.2](#/leccion/13.2)).
- **Mismo tipo** en las cuatro (o al menos por eje).
- Ajusta la **presión** según la medida y la carga, con la tabla del fabricante de la llanta.

## Legalidad
Muchos países exigen que las llantas **no sobresalgan** de la carrocería y que las medidas estén entre las homologadas para el carro.`,
      asi: `Lee la medida de tus llantas (por ejemplo, 205/55 R16) y calcula con la [calculadora C5](#/calculadora/C5) qué medida en rin 17 mantendría el mismo diámetro. Mira el patrón de birlos de tu carro en el manual.`,
      ej: `**El velocímetro optimista.** Mauricio pone en su pickup llantas mucho más altas que las originales para que «se vea más ruda». Con la calculadora C5 descubre que el diámetro creció un 8 %: cuando el velocímetro marca 100 km/h, en realidad va a 108. Ya tuvo dos multas de radar sin entender por qué. Además, la pickup acelera peor, gasta más y las llantas rozan al girar a tope. Reprograma el velocímetro en la agencia y ajusta la suspensión para evitar el roce.`,
      prac: { s:"v", t:"Calcula el cambio de medida de llanta", tiempo:"20 min", h:"La medida de tus llantas, la [calculadora C5](#/calculadora/C5), el manual.", pasos:["Anota la medida de tus llantas y el patrón de birlos.", "Calcula con C5 dos medidas posibles con rin una pulgada mayor.", "Elige la que quede dentro del ±3 % de diámetro.", "Anota el error del velocímetro y el desplazamiento que deberías buscar."], obs:"Tienes una medida compatible y conoces su efecto en el velocímetro.", calc:"C5" },
      mitos: ["«Un rin más grande siempre mejora el manejo.» Puede empeorar la comodidad y el agarre en baches.", "«Si entra el rin, sirve.» Debe coincidir patrón, desplazamiento, centro y carga.", "«Llantas más altas no cambian nada.» Cambian velocímetro, aceleración y consumo."],
      taller: `Haz el cambio de rines en una llantera que revise patrón, desplazamiento, centro, tuercas y apriete con torquímetro. Después, alineación y balanceo.`,
      res: ["Mantén el diámetro exterior dentro de ±3 % del original.", "El peso no suspendido empeora comodidad, agarre y aceleración.", "El perfil bajo mejora la precisión pero reduce la comodidad y aumenta el riesgo de daños.", "El rin debe coincidir en patrón, desplazamiento, centro, carga y tuercas.", "Calcula el efecto con la calculadora C5."],
      q: [
        { t:"om", p:"Al pasar a un rin más grande, ¿qué haces con el perfil de la llanta?", o:["Bajarlo para mantener el diámetro", "Subirlo", "Igual", "No importa"], c:0, e:"Estrategia «plus»." },
        { t:"num", p:"Las llantas nuevas son un 5 % más grandes. El velocímetro marca 100 km/h. ¿A qué velocidad vas en realidad (aprox.)?", r:105, tol:1, u:"km/h", e:"100 × 1,05 = 105 km/h." },
        { t:"vf", p:"El peso no suspendido afecta la comodidad y el agarre.", c:true, e:"Cuanto más pesa la rueda, peor sigue el piso." },
        { t:"om", p:"¿Qué indica el desplazamiento (offset) de un rin?", o:["Qué tan adentro o afuera queda", "Su peso", "Su color", "Su precio"], c:0, e:"Uno incorrecto causa roces." },
        { t:"om", p:"¿Qué desventaja tiene una llanta de perfil muy bajo?", o:["Menos comodidad y más riesgo de dañar el rin", "Más comodidad", "Menos precisión", "Pesa menos siempre"], c:0, e:"Transmite más los baches." }
      ]
    },
    {
      id: "22.8", t: "Estética", min: 30,
      d: "Vinil, polarizado legal, alerones y difusores, iluminación permitida.",
      preg: "Cambiar el color del carro sin pintarlo, oscurecer los vidrios o poner luces de colores. ¿Qué se puede y qué no?",
      obj: ["Conocer las modificaciones estéticas más comunes.", "Respetar los límites legales y de seguridad.", "Distinguir la aerodinámica real de la decorativa."],
      txt: `## Vinil (rotulado)
Una película adhesiva que cambia el **color** o el acabado (mate, satinado, metálico) sin tocar la pintura.
- ✅ **Reversible** y protege la pintura de piedras y sol; mantiene el valor de reventa si la pintura original queda bien.
- ⚠️ Dura **5–7 años** según el clima y la calidad. Un vinil barato o mal instalado se despega, se agrieta o deja pegamento.
- ⚠️ En algunos países el cambio de **color** debe **registrarse** en la tarjeta de circulación.
- La **película de protección de pintura** (transparente) protege el frente de las piedras.

## Polarizado
- Reduce el **calor** y el **brillo**, y protege de los rayos UV.
- Cada país limita cuánta luz debe pasar (porcentaje de transmisión) por **cada vidrio**. El **parabrisas** y los vidrios **delanteros** suelen tener límites estrictos (o una franja superior permitida) porque afectan la visibilidad, sobre todo de **noche**.
- Un polarizado ilegal puede costar multas y es peligroso de noche y con lluvia.
- Instálalo con profesionales: un polarizado con burbujas o mal pegado distorsiona la vista.
- Al limpiar vidrios polarizados, usa productos **sin amoníaco**.

## Aerodinámica: alerones, difusores y faldones
- Un **alerón** o un difusor bien diseñados generan **carga aerodinámica** (empujan el carro hacia el piso) a **alta velocidad**: útiles en pista.
- A velocidades de calle, la mayoría de los alerones son **decorativos**, y un alerón mal diseñado puede **aumentar** la resistencia (más consumo) o desequilibrar el carro.
- Revisa que no tengan bordes filosos ni sobresalgan de lo permitido, y que estén **bien sujetos**.
- Faldones y spoilers delanteros muy bajos rasparán en topes y rampas.

## Iluminación
- Las luces exteriores tienen **colores** regulados: blanco adelante, rojo atrás, ámbar en direccionales y laterales. Luces **azules o rojas** al frente o destellantes están reservadas para emergencias en casi todos los países.
- Los **focos LED o de xenón** en faros diseñados para halógeno suelen deslumbrar porque el reflector no fue diseñado para ellos; en muchos lugares no son legales (lección [15.1](#/leccion/15.1)). Si quieres mejor iluminación, busca faros completos **homologados**.
- **Luces bajo el carro** (neón o LED): prohibidas en vía pública en muchos lugares.
- Oscurecer las **calaveras** o faros con película reduce su visibilidad y suele ser ilegal.
- Cualquier instalación eléctrica debe llevar **fusible** y buen cableado (lección [22.9](#/leccion/22.9)).

## Placas
No cubras, oscurezcas ni modifiques las **placas**: es ilegal en todas partes.`,
      asi: `Busca en el reglamento de tu país el porcentaje de polarizado permitido en cada vidrio y qué colores de luces están permitidos. Revisa si las luces de tu carro cumplen.`,
      ej: `**El polarizado de noche.** Marisol polariza todos los vidrios de su carro al 5 % (muy oscuro) porque se ve elegante y fresco. De noche, en una calle sin luz y con lluvia, no ve a un ciclista al dar vuelta en una esquina y lo esquiva por poco. Además, la detienen en un retén por exceder el límite legal. Cambia los vidrios delanteros a un polarizado permitido y conserva el oscuro solo atrás donde la ley lo permite.`,
      prac: { s:"v", t:"Revisa la legalidad estética de tu carro", tiempo:"20 min", h:"El reglamento de tránsito de tu país, tu carro.", pasos:["Busca los límites de polarizado por vidrio.", "Revisa qué colores de luces están permitidos.", "Revisa tu carro: polarizado, luces, placas y accesorios.", "Anota qué cambiarías para cumplir o qué mejora estética legal te gustaría."], obs:"Sabes si tu carro cumple y qué mejoras estéticas son legales." },
      mitos: ["«Cuanto más oscuro el polarizado, más seguro.» De noche reduce mucho la visibilidad.", "«Todos los alerones mejoran el manejo.» A velocidad de calle la mayoría son decorativos.", "«Un foco LED en un faro halógeno ilumina mejor sin problemas.» Suele deslumbrar a los demás."],
      taller: `Instala vinil y polarizado con profesionales que conozcan la ley y den garantía. Para mejorar la iluminación, usa faros completos homologados.`,
      res: ["El vinil cambia el color de forma reversible; el cambio de color puede tener que registrarse.", "El polarizado tiene límites legales por vidrio.", "La mayoría de los alerones son decorativos a velocidad de calle.", "Los colores de las luces están regulados; LED en faros halógenos suele deslumbrar.", "Nunca cubras ni modifiques las placas."],
      q: [
        { t:"om", p:"¿Qué ventaja tiene el vinil sobre la pintura?", o:["Es reversible y protege la pintura", "Dura para siempre", "Es más barato que nada", "No se despega nunca"], c:0, e:"Dura unos 5–7 años." },
        { t:"vf", p:"Los vidrios delanteros suelen tener límites de polarizado más estrictos.", c:true, e:"Afectan la visibilidad del conductor." },
        { t:"om", p:"¿Qué luces están reservadas para emergencias en casi todos los países?", o:["Azules o rojas destellantes al frente", "Blancas al frente", "Ámbar en direccionales", "Rojas atrás"], c:0, e:"Son para policía, ambulancias y bomberos." },
        { t:"om", p:"¿Cuándo genera un alerón una carga aerodinámica útil?", o:["A alta velocidad, en pista", "Estacionado", "En la ciudad siempre", "Nunca"], c:0, e:"A velocidad de calle suele ser decorativo." },
        { t:"om", p:"¿Qué no debes hacer con las placas?", o:["Cubrirlas, oscurecerlas o modificarlas", "Limpiarlas", "Iluminarlas con su foco", "Revisar su sujeción"], c:0, e:"Es ilegal en todas partes." }
      ]
    },
    {
      id: "22.9", t: "Audio y electrónica", min: 30,
      d: "Consumo de amplificadores, calibre del cable, fusible cerca de la batería, capacidad del alternador.",
      preg: "Un amplificador potente puede pedir más corriente que los faros, el A/C y el ventilador juntos. ¿Aguanta tu sistema eléctrico?",
      obj: ["Calcular el consumo de un equipo de audio.", "Elegir el calibre de cable y el fusible correctos.", "Evaluar la capacidad de la batería y el alternador."],
      txt: `El sistema eléctrico del carro se diseñó para sus consumos de fábrica (lección [14.1](#/leccion/14.1)). Un equipo de audio potente, luces extra o un refrigerador agregan cargas grandes.

## Cuánta corriente consume
**Corriente (A) ≈ potencia (W) ÷ voltaje (V) ÷ eficiencia.**
Un amplificador de **1 000 W** reales (RMS) con una eficiencia del 80 %, a 13,8 V con el motor encendido: 1 000 ÷ 13,8 ÷ 0,8 ≈ **90 A** en los picos. Es mucho: un alternador típico de un compacto da 90–150 A en total, y ya tiene que alimentar el resto del carro.
Ojo con los **«watts máximos»** de la publicidad: lo que cuenta es la potencia **RMS** (continua).

## El cable
- El cable de alimentación debe tener el **calibre** (grosor) adecuado para la **corriente** y la **longitud**: un cable delgado se **calienta** (riesgo de incendio) y provoca **caída de tensión** (el amplificador rinde menos). Calcula la caída con la [calculadora C13](#/calculadora/C13).
- Usa cable de **cobre** real (los de aluminio recubierto conducen peor).
- Pásalo por **pasacables** de goma al atravesar lámina, lejos del escape y de piezas móviles, y bien sujeto.
- La **tierra** (negativo) debe ser del **mismo calibre**, **corta**, a metal limpio y sin pintura del chasis.

## El fusible: lo más importante
Coloca un **fusible** (o un interruptor de circuito) en el cable positivo **a menos de 30–45 cm de la batería**. Protege el **cable**: si el cable se pela y toca la carrocería, el fusible se funde antes de que el cable se ponga al rojo y queme el carro. Un cable de alimentación **sin fusible** cerca de la batería es una de las causas típicas de **incendios** de carros (lección [20.8](#/leccion/20.8)). El valor del fusible depende del calibre del cable (el cable debe aguantar más que el fusible).

## Batería y alternador
- Con el motor **apagado**, el equipo descarga la batería rápido. Calcula la autonomía con la calculadora C13.
- Si las luces **bajan** con los golpes del bajo, el sistema se queda corto. Las soluciones, en orden: mejores cables y tierras (la «gran tres»: mejorar el cable del alternador a la batería, de la batería al chasis y del motor al chasis), una **batería** de mayor capacidad (AGM), y en sistemas grandes, un **alternador** de mayor amperaje.
- Los **capacitores** ayudan poco en los picos y no sustituyen a una buena alimentación.
- En carros con **start-stop** y batería registrada, consulta antes de cambiar la batería.

## Electrónica moderna
- Muchos carros modernos tienen el audio integrado a los **módulos** (CAN): cambiar el estéreo requiere **interfaces** para conservar los controles del volante, la cámara, los avisos y a veces funciones de seguridad.
- No empalmes cables al azar: usa arneses adaptadores y no cortes el arnés original.
- No conectes nada al circuito de las **bolsas de aire** (cables amarillos o con funda amarilla) 🔴.
- Un consumo **parásito** mal hecho (algo que queda encendido) descarga la batería en días.`,
      asi: `Busca el amperaje del alternador de tu carro (en el manual, en la etiqueta del alternador o con el modelo). Con la [calculadora C13](#/calculadora/C13), calcula la caída de tensión de un cable de 5 m para 60 A con dos calibres distintos.`,
      ej: `**El cable sin fusible.** Rodrigo instala él mismo un amplificador grande. Pasa el cable de alimentación desde la batería a la cajuela, a través de la lámina sin pasacables y sin fusible cerca de la batería. Meses después, el borde de la lámina pela el cable, que toca la carrocería: el cable se pone al rojo y la alfombra empieza a humear. Por suerte, lo detecta a tiempo. Un fusible a 30 cm de la batería y un pasacables de goma habrían evitado el riesgo.`,
      prac: { s:"v", t:"Calcula la alimentación de un equipo de audio", tiempo:"20 min", h:"Datos de un amplificador (potencia RMS), la [calculadora C13](#/calculadora/C13).", pasos:["Calcula la corriente del amplificador con la fórmula.", "Calcula con C13 la caída de tensión en el cable para dos calibres.", "Elige el calibre y el fusible adecuados.", "Compara la corriente con la capacidad de tu alternador."], obs:"Sabes qué cable, fusible y capacidad necesita el equipo.", calc:"C13" },
      mitos: ["«Los watts máximos son los que importan.» Cuenta la potencia RMS.", "«Un capacitor resuelve la falta de corriente.» Ayuda poco; hacen falta buenos cables, batería y alternador.", "«El fusible del amplificador basta.» Hace falta otro cerca de la batería para proteger el cable."],
      taller: `Las instalaciones de audio grandes deben hacerlas instaladores con experiencia, que usen cable de cobre del calibre correcto, fusible cerca de la batería, pasacables y arneses adaptadores.`,
      res: ["Corriente ≈ potencia ÷ voltaje ÷ eficiencia.", "El cable debe tener el calibre adecuado y ser de cobre.", "El fusible va a menos de 30–45 cm de la batería y protege el cable.", "Batería y alternador deben aguantar el consumo extra.", "Usa arneses adaptadores y no toques el circuito de las bolsas de aire."],
      q: [
        { t:"num", p:"Un amplificador de 690 W RMS con 100 % de eficiencia a 13,8 V. ¿Cuántos amperes consume?", r:50, tol:1, u:"A", e:"690 ÷ 13,8 = 50 A." },
        { t:"om", p:"¿Dónde va el fusible del cable de alimentación del amplificador?", o:["A menos de 30–45 cm de la batería", "En la cajuela solamente", "En el amplificador solamente", "No hace falta"], c:0, e:"Protege el cable.", critica:true },
        { t:"vf", p:"Un cable demasiado delgado se calienta y provoca caída de tensión.", c:true, e:"Usa el calibre correcto." },
        { t:"om", p:"Las luces bajan con cada golpe del bajo. ¿Qué indica?", o:["El sistema eléctrico se queda corto", "Que el audio es excelente", "Que la batería es nueva", "Nada"], c:0, e:"Mejora cables, batería o alternador." },
        { t:"om", p:"¿Qué cables no debes tocar nunca?", o:["Los del circuito de las bolsas de aire", "Los de las bocinas", "Los del encendedor", "Los de la radio"], c:0, e:"Suelen ser amarillos." }
      ]
    },
    {
      id: "22.10", t: "Planear un proyecto equilibrado", min: 35,
      d: "Objetivo, presupuesto por etapas, orden correcto (llantas → frenos → suspensión → potencia), registro en «Mi garaje».",
      preg: "Con el mismo dinero, un proyecto bien planeado hace un carro mejor que uno con muchas piezas al azar. ¿Cómo se planea?",
      obj: ["Definir un objetivo medible.", "Ordenar las mejoras por etapas.", "Hacer un presupuesto realista y registrar el proyecto."],
      txt: `## 1. Un objetivo medible
«Que sea mejor» no es un objetivo. Ejemplos útiles:
- «Más agarre y menos balanceo en carreteras de montaña, sin perder comodidad en la ciudad.»
- «Bajar 2 segundos el tiempo por vuelta en el circuito local.»
- «Poder llegar a los caminos de terracería de la sierra sin atorarme.»
- «Mejor sonido de audio sin afectar la batería.»
El objetivo define **qué** cambiar y, sobre todo, qué **no** cambiar.

## 2. El orden correcto
1. **Mantenimiento** completo: fluidos, filtros, bujías, banda de tiempo, bujes, amortiguadores sanos. Muchas veces el carro mejora mucho solo con esto.
2. **Llantas**: la mejora más efectiva por cada peso gastado. Todo pasa por esos cuatro contactos con el piso.
3. **Frenos**: líquido, pastillas, líneas (lección [22.6](#/leccion/22.6)).
4. **Suspensión**: amortiguadores y resortes de calidad, barras estabilizadoras, bujes de poliuretano, alineación (lección [22.5](#/leccion/22.5)).
5. **Peso**: quitar lo que no hace falta (sin quitar equipo de seguridad). Menos peso mejora todo a la vez (calculadora [C14](#/calculadora/C14)).
6. **Potencia**: admisión, escape y reprogramación (lecciones [22.2](#/leccion/22.2) y [22.3](#/leccion/22.3)), y solo después cambios mayores.
7. **Estética** cuando quieras, siempre legal.
Este orden asegura que el carro siempre **frene y agarre** más de lo que **corre**.

## 3. Presupuesto por etapas
Haz una tabla con cada etapa: piezas, mano de obra, alineaciones, trámites. Suma un **20–30 % de imprevistos** (tornillos rotos, piezas que no ajustan, cosas que se descubren al desarmar). Haz una etapa a la vez y **prueba** el resultado antes de pasar a la siguiente: a veces descubres que ya cumpliste el objetivo.

## 4. Medir antes y después
- **Dinamómetro** para potencia.
- **Cronómetro** (aplicaciones con GPS) para aceleración y tiempos por vuelta.
- **Consumo** de combustible (lección [19.9](#/leccion/19.9)).
- **Sensaciones** anotadas: comodidad, ruido, estabilidad.
Lo que no se mide se exagera.

## 5. Registrar todo
Anota cada cambio en [Mi garaje](#/garaje): fecha, kilometraje, pieza, marca, costo, taller, ajustes (alturas, presiones, alineación) y resultado. Guarda las facturas y las **piezas originales**. Te servirá para el seguro, la verificación, la venta y para no repetir errores.

## Ejemplo de plan (carro de calle para carreteras de montaña)
| Etapa | Qué | Por qué |
|---|---|---|
| 1 | Servicio completo, amortiguadores nuevos, alineación | Base sana |
| 2 | Llantas de alto desempeño | Más agarre en seco y mojado |
| 3 | Líquido DOT 4 de alto punto de ebullición, pastillas de calle de alto desempeño | Frenos que no se desvanecen en bajadas |
| 4 | Barra estabilizadora trasera más gruesa | Menos balanceo |
| 5 | (Opcional) Reprogramación suave en dinamómetro | Respuesta y potencia moderada |`,
      asi: `Escribe el objetivo de un proyecto para un carro que conozcas, en una frase medible. Luego haz una tabla de 3–5 etapas siguiendo el orden de la lección, con el costo aproximado de cada una y un 25 % de imprevistos.`,
      ej: `**Dos proyectos, mismo presupuesto.** Con el mismo dinero, Iván compra un escape, un filtro cónico, luces LED y un alerón. Su carro suena y se ve diferente, pero es igual de rápido (o un poco más lento) en curvas. Lucía, en cambio, hace el servicio, compra buenas llantas, cambia el líquido y las pastillas, y pone amortiguadores de calidad con alineación. En un día de pista, Lucía es varios segundos más rápida por vuelta y su carro es más seguro todos los días.`,
      prac: { s:"v", t:"Diseña en papel tu plan de modificación", tiempo:"40 min", h:"Libreta, precios de referencia, la [calculadora C14](#/calculadora/C14), [Mi garaje](#/garaje).", pasos:["Escribe un objetivo medible.", "Lista las mejoras en el orden correcto, solo las que sirven al objetivo.", "Haz un presupuesto por etapas con 20–30 % de imprevistos.", "Define cómo medirás el resultado de cada etapa.", "Registra el plan en Mi garaje."], obs:"Tienes un plan por etapas, con presupuesto y forma de medir.", calc:"C14" },
      mitos: ["«Más piezas = mejor carro.» Lo importante es el equilibrio y el objetivo.", "«La potencia es lo primero.» Primero llantas, frenos y suspensión.", "«No hace falta medir: se siente.» Las sensaciones engañan; mide."],
      taller: `Habla con un taller especializado sobre tu objetivo y tu plan por etapas; un buen preparador te dirá qué no vale la pena.`,
      res: ["Define un objetivo medible.", "Orden: mantenimiento, llantas, frenos, suspensión, peso, potencia.", "Presupuesta por etapas con 20–30 % de imprevistos.", "Mide antes y después de cada etapa.", "Registra todo en Mi garaje y guarda las piezas originales."],
      q: [
        { t:"ord", p:"Ordena las etapas de un proyecto equilibrado:", o:["Mantenimiento", "Llantas", "Frenos", "Suspensión", "Potencia"], e:"Que siempre frene y agarre más de lo que corre." },
        { t:"om", p:"¿Cuál es la mejora más efectiva por cada peso gastado?", o:["Llantas", "Alerón", "Luces LED", "Escape"], c:0, e:"Todo pasa por el contacto con el piso." },
        { t:"vf", p:"Conviene presupuestar un 20–30 % de imprevistos.", c:true, e:"Siempre aparecen sorpresas." },
        { t:"om", p:"¿Cuál es un objetivo medible?", o:["Bajar 2 segundos el tiempo por vuelta", "Que sea mejor", "Que se vea bonito", "Que suene"], c:0, e:"Define qué cambiar y qué no." },
        { t:"om", p:"¿Por qué hacer una etapa a la vez?", o:["Para probar el resultado antes de seguir", "Para gastar más", "Porque es obligatorio", "No hay razón"], c:0, e:"A veces ya cumpliste el objetivo." }
      ]
    },
    {
      id: "22.11", t: "Preparar una pickup o 4x4 para terreno", min: 35,
      d: "Llantas AT/MT, protecciones, eslinga y puntos de rescate, esnórquel, malacate; manejo en terreno y seguridad.",
      preg: "En terreno, la mayoría de las camionetas se atascan por llantas inadecuadas o por manejar mal, no por falta de potencia. ¿Qué preparar primero?",
      obj: ["Elegir las mejoras más útiles para terreno.", "Conocer el equipo de rescate y su uso seguro.", "Aplicar técnicas básicas de manejo fuera del camino."],
      txt: `## Primero, conoce tu 4x4
Lee la lección [10.9](#/leccion/10.9): ¿tienes **4x4 con caja de transferencia** y **baja** (4L), o una **tracción integral** sin reductora? ¿Bloqueo de diferencial? ¿Control de descenso? Cada sistema tiene límites distintos. Un SUV con tracción integral no es una 4x4 de terreno.

## Las mejoras, en orden de utilidad
1. **Llantas:** la mejora más importante.
   - **AT** (todo terreno): buen compromiso entre carretera y terracería, ruido moderado.
   - **MT** (para lodo): tacos grandes que se limpian solos en el lodo, pero más ruido, más consumo y menos agarre en mojado sobre asfalto.
   - Con **capas reforzadas** en el costado para resistir piedras.
   - Una **refacción** del mismo tamaño.
2. **Protecciones** (placas bajo el carro): para el cárter, la transmisión, la caja de transferencia y el tanque; y **estribos** reforzados (rock sliders).
3. **Puntos de rescate** certificados atornillados al chasis (nunca uses los ganchos de amarre del transporte para jalar).
4. **Equipo de recuperación:** eslinga **cinética** o correa de remolque certificada, grilletes de capacidad conocida, guantes, pala, **placas de tracción**, compresor y manómetro.
5. **Suspensión** con más recorrido y un levante moderado (lección [22.5](#/leccion/22.5)), solo si hace falta.
6. **Esnórquel:** lleva la toma de aire al techo para cruzar agua sin tragarla y tomar aire más limpio en caminos polvosos. No hace a la camioneta sumergible: los diferenciales, la transmisión y la electrónica también tienen límites.
7. **Malacate** (winch): muy útil, pero exige saber usarlo; añade peso al frente y debe montarse en una defensa adecuada.
8. **Iluminación** auxiliar (legal en caminos), comunicación (radio) y kit de primeros auxilios.

## Manejo en terreno: lo básico
- **Baja la presión** de las llantas (por ejemplo, un 20–30 % en arena o roca, según la llanta y la carga) para aumentar la huella; **vuelve a inflar** antes de la carretera.
- Usa la **baja (4L)** en pendientes fuertes, rocas y lodo profundo: más control a baja velocidad.
- **Tan lento como sea posible, tan rápido como sea necesario.**
- **Pulgares fuera del volante**: en rocas, un golpe de la dirección puede lastimarte los pulgares.
- Sube y baja pendientes **en línea recta**, nunca en diagonal (riesgo de volcadura).
- **Camina** primero los tramos dudosos y el agua (si no ves el fondo, no cruces, lección [20.9](#/leccion/20.9)).
- Nunca salgas **solo** a caminos difíciles: ve con otro vehículo y avisa tu ruta.

## Rescate seguro 🔴
- Una eslinga o cable que se rompe bajo tensión se convierte en un **látigo** mortal. Nunca uses **ganchos de bola** del enganche de remolque para jalar.
- Usa solo puntos y grilletes **certificados**, y coloca un **amortiguador** (una cobija o bolsa pesada) sobre la eslinga o el cable.
- Las personas deben estar **lejos**, a una distancia de al menos **1,5 veces** la longitud de la eslinga, fuera de la línea de tensión.
- Si nunca lo has hecho, toma un **curso** de manejo y rescate todoterreno.`,
      asi: `Revisa el manual de tu camioneta (o de una que conozcas): tipo de tracción, si tiene baja, bloqueos y dónde están los puntos de rescate. Mira las llantas: ¿son de carretera, AT o MT?`,
      ej: `**Atascados por las llantas.** Dos pickups iguales intentan subir un camino lodoso. La primera, con llantas de carretera infladas a presión de autopista, patina y se atasca. La segunda, con llantas AT a presión reducida y en baja, sube despacio y sin problemas. Rescata a la primera con una eslinga cinética entre puntos certificados, con la gente lejos y una cobija sobre la eslinga. La primera mejora del dueño de la pickup atascada fue, por supuesto, comprar llantas AT.`,
      prac: { s:"v", t:"Prepara la lista de una 4x4 para terreno", tiempo:"30 min", h:"Manual de la camioneta, libreta.", pasos:["Identifica el tipo de tracción y si tiene baja y bloqueos.", "Localiza los puntos de rescate certificados.", "Revisa las llantas y la refacción.", "Haz la lista del equipo de recuperación que falta.", "Escribe las reglas de seguridad para un rescate con eslinga."], obs:"Tienes la lista de preparación y las reglas de rescate." },
      mitos: ["«Más potencia saca a la camioneta de cualquier lado.» Las llantas y la técnica importan más.", "«Con esnórquel la camioneta es sumergible.» Otros componentes también se dañan con el agua.", "«Cualquier gancho sirve para jalar.» Solo puntos y grilletes certificados."],
      taller: `Instala protecciones, puntos de rescate, esnórquel y malacate en talleres especializados en todoterreno. Toma un curso de manejo y rescate antes de salir a caminos difíciles.`,
      res: ["Conoce el sistema de tracción de tu camioneta.", "Las llantas son la mejora más importante.", "Protecciones, puntos de rescate certificados y equipo de recuperación.", "En terreno: presión reducida, baja, despacio y pendientes en línea recta.", "Rescate: equipo certificado, amortiguador sobre la eslinga y gente lejos."],
      q: [
        { t:"om", p:"¿Cuál es la mejora más importante para terreno?", o:["Llantas adecuadas", "Luces LED", "Un escape ruidoso", "Un alerón"], c:0, e:"AT o MT según el uso." },
        { t:"om", p:"¿Cómo se suben y bajan las pendientes fuertes?", o:["En línea recta", "En diagonal", "En neutral", "De reversa siempre"], c:0, e:"En diagonal hay riesgo de volcadura." },
        { t:"vf", p:"Una eslinga que se rompe bajo tensión puede ser mortal.", c:true, e:"Gente lejos y amortiguador sobre ella.", critica:true },
        { t:"om", p:"¿Por qué se baja la presión de las llantas en arena?", o:["Para aumentar la huella y la flotación", "Para ir más rápido en carretera", "Para gastar menos", "No se baja"], c:0, e:"Vuelve a inflar antes del asfalto." },
        { t:"om", p:"¿Qué hace un esnórquel?", o:["Lleva la toma de aire del motor más alto", "Hace sumergible la camioneta", "Aumenta la potencia mucho", "Enfría el aceite"], c:0, e:"Ayuda a cruzar agua y en caminos polvosos." }
      ]
    }
  ]
});
