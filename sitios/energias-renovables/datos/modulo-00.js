// M0. Bienvenida y cómo usar el curso
registrarModulo({
  id: "m0", n: 0, nivel: 0, titulo: "Bienvenida y cómo usar el curso", quizMin: 15, quizN: 10, minEsperado: 65,
  objetivo: "Conocer el curso, las herramientas de la web, la regla de seguridad y por qué los costos y trámites deben verificarse en fuentes oficiales.",
  clave: "bienvenida inicio como usar seguridad vigencia",
  actividades: ["Elegir tu estado en [Ajustes](#/ajustes) para que las calculadoras usen tus horas solares pico.", "Elegir una ruta de aprendizaje en el [mapa del curso](#/curso).", "Hacer el quiz diagnóstico para saber por dónde empezar."],
  ejemplos: ["Cómo se ve una lección completa: pregunta inicial, explicación, «En México», ejemplo resuelto, actividad, mini-quiz y resumen.", "Cómo encontrar con el buscador la palabra «DAC» aunque la escribas sin acento o con un error."],
  sims: [], calcs: ["C5"], gen: [],
  evaluacion: "Quiz diagnóstico de 10 preguntas (15 min) sin calificación: solo te recomienda una ruta.",
  extra: [
    { t: "om", p: "¿Qué tipo de energía produce un panel solar?", o: ["Corriente continua", "Corriente alterna", "Gas natural", "Vapor"], c: 0, e: "Los paneles fotovoltaicos entregan corriente continua; el inversor la convierte en alterna (módulo 4).", lec: "0-1" },
    { t: "vf", p: "Un kW y un kWh miden lo mismo.", c: false, e: "El kW mide potencia (rapidez) y el kWh mide energía (cantidad). Lo verás en la lección 2.1.", lec: "0-1" },
    { t: "om", p: "¿Cuál de estas fuentes es renovable?", o: ["El viento", "El carbón", "El gas natural", "El petróleo"], c: 0, e: "El viento se renueva constantemente gracias al Sol; los fósiles tardaron millones de años en formarse.", lec: "0-1" },
    { t: "om", p: "En México, el recibo de luz doméstico de CFE normalmente llega…", o: ["Cada dos meses (bimestral)", "Cada semana", "Cada año", "Cada día"], c: 0, e: "El recibo doméstico es bimestral en la mayoría de los casos (lección 2.3).", lec: "0-3" },
    { t: "vf", p: "Los paneles solares no producen nada en un día nublado.", c: false, e: "Producen menos, pero sí producen con la luz difusa (lección 3.2).", lec: "0-1" }
  ],
  lecciones: [
    {
      id: "0-1", t: "Qué aprenderás", d: "Mapa de niveles, rutas y cómo se mide el progreso.", min: 15, e: true,
      preg: "¿Por qué algunos vecinos casi no pagan luz, de dónde sale la electricidad de tu casa y qué tendría que pasar para que todo fuera energía limpia?",
      obj: ["Describir los siete niveles del curso y lo que se aprende en cada uno.", "Elegir la ruta de aprendizaje que mejor se ajusta a tu objetivo."],
      txt: `Bienvenido al curso **Energías renovables y paneles solares**. Está pensado para cualquier persona desde unos 14 años: estudiantes, familias que piensan instalar paneles, dueños de negocios y técnicos que empiezan. No necesitas saber nada antes; solo sumar, restar, multiplicar y dividir.

## De qué trata el curso
La forma en que producimos electricidad está cambiando más rápido que nunca. Hace veinte años, un panel solar era caro y raro; hoy es una de las formas más baratas de generar electricidad en el mundo, y México tiene uno de los mejores recursos solares del planeta. Al mismo tiempo, quemar carbón, petróleo y gas para producir energía es una de las principales causas del cambio climático. Entender las energías renovables te sirve para tomar mejores decisiones en tu casa, en tu negocio y como ciudadano.

## Los siete niveles
| Nivel | Qué aprenderás |
|---|---|
| 0. Bienvenida | Cómo usar la web, la regla de seguridad y el aviso de vigencia. |
| 1. Fundamentos | Qué son las renovables, el cambio climático, la matriz energética de México y del mundo, la diferencia entre kW y kWh y cómo leer tu recibo de CFE. |
| 2. Energía solar | Cómo la luz del Sol se convierte en electricidad paso a paso, todas las partes de un sistema fotovoltaico y los calentadores solares. |
| 3. Otras renovables | Aerogeneradores, presas hidroeléctricas, geotermia, biogás y energía del mar. |
| 4. Almacenamiento | Baterías: tipos, capacidad, autonomía, vida útil y seguridad. |
| 5. México: casa y negocio | Cómo dimensionar, cuánto cuesta, cuánto ahorras, trámites con CFE, seguridad, mantenimiento y casos de negocios. |
| 6. Futuro y proyecto | Hidrógeno verde, redes inteligentes, empleos verdes y tu proyecto final. |

En total son **15 módulos, 128 lecciones y unas 86 horas** de estudio, contando ejercicios y quizzes. No tienes que hacerlo todo de corrido: tu avance se guarda solo.

## Las rutas
- **Ruta completa:** todos los módulos en orden. Es la recomendada si quieres entender a fondo.
- **Ruta exprés:** solo las lecciones marcadas con ★ (unas 30 horas).
- **Quiero paneles en mi casa:** lo necesario para decidir, calcular, contratar y mantener un sistema.
- **Paneles para mi negocio:** tarifas comerciales, retorno de inversión, impuestos y casos.
- **Entender la transición energética:** clima, todas las fuentes y el futuro.

## Cómo se mide tu progreso
Cada lección se marca como **completada** cuando llegas al final y respondes su mini-quiz de 5 preguntas. Cada módulo tiene un **quiz** que se aprueba con el 70 %. Al aprobar los quizzes de un nivel obtienes su **certificado de nivel**, y al aprobar el **examen final** (75 %) obtienes el certificado del curso. En cualquier momento puedes imprimir un **certificado de avance** con lo que llevas. También ganarás **insignias** por logros como completar tu primera lección o leer tu recibo de luz.

## Qué hace diferente a este curso
1. **Primero entender, luego aplicar.** Antes de hablar de costos, verás por qué funciona un panel.
2. **Enfocado en México.** Recibo bimestral de CFE, tarifas domésticas, horas solares por estado, centrales reales como La Venta, Cerro Prieto o Chicoasén.
3. **Honesto con las cifras.** Los costos, tarifas y leyes cambian. Por eso cada dato de ese tipo lleva una fecha y te decimos dónde verificarlo.`,
      idea: "El curso va del «por qué funciona» al «cómo se aplica en tu casa o negocio en México», con 15 módulos, 128 lecciones y tu progreso guardado en el navegador.",
      mx: "México está entre los países con más sol del mundo: buena parte del territorio recibe de 5 a 6 kWh por metro cuadrado al día. Aun así, la mayor parte de su electricidad se genera con gas natural. Esa diferencia entre el potencial y la realidad es uno de los temas del curso.",
      vida: "Abre el [mapa del curso](#/curso), mira los siete niveles y elige una ruta. Escribe en una hoja qué quieres lograr al terminar: por ejemplo, «saber si me conviene poner paneles» o «entender cómo funciona un aerogenerador».",
      err: ["Pensar que hay que saber física o electricidad antes de empezar: el curso parte de cero.", "Saltarse directo al nivel 5 sin entender kW y kWh: los cálculos de la casa dependen de esos conceptos.", "Creer que el certificado del curso tiene validez oficial: es una constancia de autoaprendizaje."],
      ejer: [["¿Cuántos módulos y lecciones tiene el curso?", "15 módulos (M0 a M14) y 128 lecciones."], ["¿Qué ruta conviene a alguien que solo quiere saber si le conviene poner paneles en su casa?", "La ruta «Quiero paneles en mi casa»."], ["¿Con qué porcentaje se aprueba un quiz de módulo? ¿Y el examen final?", "Con el 70 % el quiz de módulo y con el 75 % el examen final."]],
      quiz: [
        { t: "om", p: "¿Cuántos niveles tiene el curso, contando la bienvenida?", o: ["Siete", "Cinco", "Tres", "Diez"], c: 0, e: "Del nivel 0 (bienvenida) al nivel 6 (futuro y proyecto final)." },
        { t: "om", p: "¿Cuándo se marca como completada una lección?", o: ["Al llegar al final y responder su mini-quiz", "Al abrirla", "Al aprobar el examen final", "Nunca"], c: 0, e: "Se necesita llegar al final y hacer el mini-quiz (también puedes marcarla a mano)." },
        { t: "vf", p: "El progreso del curso se guarda en tu propio navegador.", c: true, e: "Se guarda con localStorage; puedes exportarlo a un archivo." },
        { t: "om", p: "¿Qué ruta tiene solo las lecciones marcadas con ★?", o: ["La ruta exprés", "La ruta completa", "La ruta de negocio", "Ninguna"], c: 0, e: "La ruta exprés reúne las lecciones esenciales, unas 30 horas." },
        { t: "om", p: "¿En qué nivel se estudian los trámites con CFE?", o: ["Nivel 5", "Nivel 1", "Nivel 2", "Nivel 3"], c: 0, e: "El nivel 5 trata la aplicación en México: casa, trámites y negocio." }
      ],
      res: ["El curso tiene 7 niveles, 15 módulos, 128 lecciones y unas 86 horas.", "Va de los fundamentos a la aplicación práctica en México.", "Hay rutas completa, exprés y temáticas para casa, negocio y transición.", "Cada lección se completa con su mini-quiz; cada módulo tiene un quiz al 70 %.", "Hay certificados de avance, de nivel y del curso, todos sin validez oficial."]
    },
    {
      id: "0-2", t: "Cómo estudiar con esta web", d: "Buscador, progreso, quizzes, modo oscuro, calculadoras, exportar progreso.", min: 15,
      preg: "Si quieres encontrar en segundos qué es la «medición neta» o cuántos paneles necesita tu casa, ¿qué herramienta de esta web usarías?",
      obj: ["Usar el buscador, el menú y la navegación por lecciones.", "Usar las calculadoras, las simulaciones y el panel «Mi progreso», incluido exportar el avance."],
      txt: `Esta web funciona en computadora y en celular, con o sin internet. Todo lo que haces se guarda en tu navegador. Aquí tienes un recorrido por sus herramientas.

## El buscador
Arriba está el **buscador**. Escribe cualquier palabra y verás resultados al instante: lecciones, términos del glosario, calculadoras, simulaciones, centrales de México y preguntas frecuentes. Es tolerante: no importan los acentos («interconexion» encuentra «interconexión»), reconoce sinónimos («placa» encuentra «panel», «factura» encuentra «recibo») y tolera un error de escritura. Pulsa la tecla **/** para ir directo al buscador desde cualquier página.

## La navegación
- En la PC verás un **índice lateral** con las lecciones del módulo y las secciones de la lección actual.
- En el celular, el botón **☰** abre el menú con todas las secciones y la **barra inferior** te lleva a Inicio, Curso, Buscar, Laboratorio y Progreso.
- Al final de cada lección hay botones para ir a la **anterior** y a la **siguiente**.

## Las partes de cada lección
Todas las lecciones siguen la misma plantilla: una **pregunta inicial**, los **objetivos**, la **explicación**, la **idea clave**, un recuadro **«En México»**, a veces **fórmulas** y un **ejemplo resuelto**, una **simulación o calculadora** para practicar, la **actividad práctica**, los **errores frecuentes**, **ejercicios** con solución, el **mini-quiz** y un **resumen**. Cuando la lección habla de costos o trámites verás el **aviso de vigencia** en amarillo.

## El laboratorio
En el **laboratorio** hay 14 simulaciones (la trayectoria del Sol, la curva de un panel, un aerogenerador, una presa, la casa solar en 24 horas…), 15 calculadoras con pasos e interpretación y el catálogo de experimentos seguros. Las calculadoras aceptan coma o punto decimal y siempre muestran **cómo** llegaron al resultado.

## Quizzes
Hay preguntas de opción múltiple, de verdadero o falso, numéricas (escribe el número; acepta coma o punto y la unidad), de ordenar pasos y de señalar partes en un diagrama. Al responder ves si acertaste y por qué; si fallas, te sugerimos qué lección repasar.

## Mi progreso
En **Mi progreso** ves tu avance por nivel y módulo, tus insignias y tus mejores calificaciones. Ahí puedes **exportar** tu progreso a un archivo y luego **importarlo** en otro navegador o dispositivo. Si borras los datos del navegador sin exportar, el avance se pierde.

## Modo claro y oscuro
El botón ☾/☀ cambia el tema. La web recuerda tu elección; si no eliges, sigue la configuración de tu sistema.`,
      idea: "Buscador con «/», índice de lecciones, laboratorio con simulaciones y calculadoras, quizzes con retroalimentación y progreso que puedes exportar: con eso aprovechas toda la web.",
      mx: "En [Ajustes](#/ajustes) elige tu estado. Las calculadoras de paneles usarán las horas solares pico orientativas de tu estado; por ejemplo, Sonora tiene cerca de 6,2 y Veracruz cerca de 4,9.",
      calc: "C5",
      vida: "Haz estas cuatro pruebas: 1) busca «medicion neta» sin acento; 2) abre una calculadora y cambia un valor; 3) cambia entre modo claro y oscuro; 4) entra a [Mi progreso](#/progreso) y exporta tu avance aunque esté vacío.",
      err: ["Borrar los datos del navegador sin haber exportado el progreso.", "Creer que las calculadoras dan el precio exacto de una instalación: dan estimaciones para aprender.", "Usar un navegador en modo privado: al cerrarlo se borra el progreso."],
      ejer: [["¿Qué tecla te lleva directo al buscador?", "La tecla / (diagonal)."], ["¿Dónde puedes exportar tu progreso?", "En la página «Mi progreso»."], ["¿Qué significa el recuadro amarillo de vigencia?", "Que el dato (costo, tarifa, trámite o ley) cambia con el tiempo y debe verificarse en la fuente oficial."]],
      quiz: [
        { t: "vf", p: "El buscador encuentra resultados aunque escribas sin acentos.", c: true, e: "Normaliza las palabras: «interconexion» encuentra «interconexión»." },
        { t: "om", p: "¿Qué muestran siempre las calculadoras además del resultado?", o: ["Los pasos del cálculo y una interpretación", "Un precio exacto de proveedor", "Publicidad", "Nada más"], c: 0, e: "Todas muestran pasos e interpretación para que aprendas." },
        { t: "om", p: "Para pasar tu progreso a otro dispositivo debes…", o: ["Exportarlo e importarlo en el otro", "Copiar la dirección de la página", "Tomar una captura", "No se puede"], c: 0, e: "En Mi progreso hay botones para exportar e importar un archivo." },
        { t: "om", p: "¿Cuántas simulaciones tiene el laboratorio?", o: ["14", "4", "40", "Ninguna"], c: 0, e: "Hay 14 simulaciones y 15 calculadoras." },
        { t: "vf", p: "En el celular hay una barra inferior con accesos rápidos.", c: true, e: "Inicio, Curso, Buscar, Laboratorio y Progreso." }
      ],
      res: ["El buscador tolera acentos, sinónimos y un error; se abre con «/».", "Cada lección tiene la misma plantilla, del objetivo al resumen.", "El laboratorio reúne 14 simulaciones, 15 calculadoras y experimentos seguros.", "El progreso se guarda en el navegador y se puede exportar e importar.", "Puedes elegir modo claro u oscuro y tu estado en Ajustes."]
    },
    {
      id: "0-3", t: "Seguridad y vigencia de la información", d: "Regla de oro (12 V o menos), por qué los costos y trámites cambian y cómo verificarlos.", min: 20, e: true,
      preg: "Un panel solar parece una simple placa de vidrio al sol. ¿Por qué un instalador no lo toca sin herramientas aisladas, y por qué el precio que viste en un video de hace dos años ya no sirve?",
      obj: ["Explicar la regla de oro de seguridad del curso y los peligros de una instalación solar real.", "Explicar por qué los costos, tarifas y trámites deben verificarse en fuentes oficiales y dónde hacerlo."],
      txt: `Antes de empezar hay dos compromisos: uno de **seguridad** y otro de **honestidad con los datos**.

## La regla de oro de seguridad
> **En casa experimenta solo con minipaneles de 12 V o menos (10 W o menos), pilas, ventiladores y motores pequeños. Nunca toques una instalación solar real, el inversor, un banco de baterías ni el tablero eléctrico.**

¿Por qué tanta precaución si el Sol es «inofensivo»? Porque una instalación real no se parece a un minipanel:
- Los paneles se conectan **en serie** y una cadena de 10 paneles puede tener **más de 400 V de corriente continua**. Eso es mortal.
- **Un panel produce electricidad siempre que le da la luz.** No hay un interruptor que «apague el Sol»: aunque bajes el interruptor del tablero, los cables entre los paneles y el inversor siguen con voltaje durante el día.
- La corriente continua puede formar **arcos eléctricos**: si se separa un conector con carga, se forma una chispa continua muy caliente que puede iniciar un incendio.
- Un **banco de baterías** guarda mucha energía: un cortocircuito puede derretir una herramienta en segundos, y las baterías de litio dañadas pueden incendiarse.
- Trabajar en el **techo** implica riesgo de caídas.

Por eso, en este curso todo lo que tiene que ver con una instalación real se estudia con **simulaciones** y explicaciones, para que puedas **supervisar** a un instalador profesional y hacerle buenas preguntas. Los experimentos caseros usan un minipanel de juguete o de jardín, que no hace daño.

## El semáforo de los experimentos
- 🟢 **Sin riesgo:** puedes hacerlo solo.
- 🟡 **Precaución:** con un adulto (calor, aspas que giran, sol directo; nunca mires al Sol ni al punto de luz de una lupa).
- 🔴 **Nunca en casa:** solo como simulación.

## El compromiso con los datos: la vigencia
Las **leyes, trámites, tarifas y precios** de la energía cambian. En México, por ejemplo, en 2025 se aprobó una nueva Ley del Sector Eléctrico y la Comisión Reguladora de Energía (CRE) fue sustituida por la **Comisión Nacional de Energía (CNE)**. Las tarifas de CFE se actualizan cada mes y el precio de los paneles ha bajado mucho en pocos años. Un dato de un video o de un artículo viejo puede estar mal hoy.

Por eso, en este curso:
1. Cada costo, tarifa, trámite o límite legal lleva una **fecha de revisión** (la de este curso es {{FECHA}}).
2. Los costos se dan como **rangos ilustrativos**, nunca como un precio exacto.
3. Las calculadoras usan **valores que tú puedes cambiar**.
4. Siempre te decimos **dónde verificar**: CFE (tarifas y trámites), SENER (política y datos), CNE (regulación), CENACE (operación de la red), DOF (leyes y normas), SAT (impuestos) y CONUEE y FIDE (ahorro de energía).

## Cómo verificar un dato
- Busca la fuente **oficial**, no un anuncio o una red social.
- Fíjate en la **fecha** de publicación.
- Para una decisión de dinero, pide **varias cotizaciones por escrito** y compáralas.
- Para impuestos, consulta a un **contador**.`,
      idea: "En casa, solo minipaneles de 12 V o menos; una instalación real tiene cientos de voltios de CD que no se apagan con el interruptor. Y todo costo, tarifa o trámite se verifica en la fuente oficial con fecha.",
      mx: "Fuentes oficiales para México: **CFE** (tarifas, recibo, solicitud de interconexión), **SENER** (planeación y estadísticas), **CNE** (regulación, antes CRE), **CENACE** (operación de la red), **DOF** (leyes y NOM), **SAT** (deducciones y facturas), **CONUEE** y **FIDE** (ahorro de energía y financiamiento). Las direcciones están en la página [Fuentes oficiales](#/fuentes).",
      vig: true,
      vida: "Firma tu compromiso de seguridad: escribe en tu cuaderno la regla de oro y pégala junto a tu material de experimentos. Luego busca en la página de CFE la tarifa vigente de tu región y anota la fecha en que la consultaste.",
      err: ["Creer que al bajar el interruptor del tablero los paneles dejan de tener voltaje.", "Pensar que la corriente continua es «más segura» que la alterna: a cientos de voltios es igual de peligrosa y además forma arcos.", "Usar precios o requisitos de un video viejo sin comprobar que sigan vigentes."],
      ejer: [["¿Cuál es el voltaje máximo de los experimentos caseros del curso?", "12 V (y 10 W o menos)."], ["¿Por qué los cables entre los paneles y el inversor siguen peligrosos aunque bajes el interruptor del tablero?", "Porque los paneles generan voltaje siempre que les llega luz; el interruptor del tablero solo corta del lado de la corriente alterna."], ["Nombra tres fuentes oficiales para verificar datos de energía en México.", "Por ejemplo: CFE, SENER, CNE, CENACE, DOF, SAT, CONUEE o FIDE."]],
      quiz: [
        { t: "om", p: "¿Qué voltaje puede tener una cadena de 10 paneles en serie?", o: ["Más de 400 V de corriente continua", "12 V", "1,5 V", "No tiene voltaje"], c: 0, e: "Cada panel aporta unos 40–50 V en vacío; en serie se suman.", crit: true },
        { t: "vf", p: "Si bajas el interruptor general de la casa, los paneles dejan de producir voltaje.", c: false, e: "Los paneles producen voltaje mientras haya luz; el lado de CD sigue energizado.", crit: true },
        { t: "om", p: "Un experimento marcado con 🔴 significa…", o: ["Nunca en casa: solo simulación", "Con un adulto", "Sin riesgo", "Que es el más fácil"], c: 0, e: "Rojo = nunca en casa." },
        { t: "om", p: "¿Qué institución sustituyó a la CRE en la reforma de 2025?", o: ["La Comisión Nacional de Energía (CNE)", "El SAT", "La CONUEE", "El CENACE"], c: 0, e: "La CNE asumió la regulación del sector; verifica siempre su información vigente." },
        { t: "om", p: "La forma correcta de usar un costo de este curso es…", o: ["Como rango ilustrativo con fecha, verificando con cotizaciones actuales", "Como precio exacto garantizado", "Ignorarlo", "Como precio de hace diez años"], c: 0, e: "Los costos cambian: compara cotizaciones por escrito." }
      ],
      res: ["Regla de oro: en casa solo minipaneles de 12 V o menos, pilas y motores pequeños.", "Una instalación real tiene cientos de voltios de CD que no se apagan con el interruptor.", "La CD forma arcos, las baterías guardan mucha energía y el techo implica caídas.", "Costos, tarifas, trámites y leyes cambian: cada dato lleva fecha de revisión.", "Verifica en CFE, SENER, CNE, CENACE, DOF, SAT, CONUEE y FIDE."]
    }
  ]
});
