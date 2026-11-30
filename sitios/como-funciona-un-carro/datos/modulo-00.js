// M0. Bienvenida y cómo usar el curso
registrarModulo({
  id: "m0", n: 0, nivel: 0, t: "Bienvenida y cómo usar el curso", quizMin: 15, quizN: 10, diag: true,
  obj: "Conocer el curso, las herramientas de la web y las reglas de seguridad antes de meter mano al carro.",
  acts: ["Registrar tu carro en [Mi garaje](#/garaje) (opcional) o elegir un carro de ejemplo para seguir el curso.", "Hacer un recorrido guiado por la web: buscador, simulaciones, calculadoras, progreso y modo oscuro.", "Leer y aceptar el compromiso de seguridad de la lección 0.3."],
  sims: ["S1"], calcs: [],
  eval: "Quiz diagnóstico de 10 preguntas (15 min), **sin calificación**: sirve para saber de dónde partes.",
  extra: [
    { t:"vf", p:"Si el carro está sobre el gato hidráulico, es seguro meterse debajo un momento para ver una fuga.", c:false, e:"Nunca. El gato sirve para levantar, no para sostener. Para meterte debajo, el carro debe estar sobre torres o rampas.", lec:"0.3", critica:true },
    { t:"om", p:"¿Qué sistema del carro se encarga de convertir la energía del combustible en movimiento?", o:["El motor", "La suspensión", "Los frenos", "La dirección"], c:0, e:"El motor quema el combustible y convierte el calor en giro.", lec:"0.1" },
    { t:"om", p:"¿Qué hace la transmisión?", o:["Adapta la fuerza y la velocidad del motor a lo que necesitan las ruedas", "Enfría el motor", "Detiene el carro", "Guarda la energía eléctrica"], c:0, e:"La transmisión multiplica el par al arrancar y permite ir rápido con el motor a pocas vueltas.", lec:"0.1" },
    { t:"vf", p:"Un testigo rojo en el tablero indica que se puede seguir manejando sin problema.", c:false, e:"El rojo indica peligro: hay que detenerse en cuanto sea seguro y revisar.", lec:"0.3" },
    { t:"om", p:"¿Qué líquido NO se debe revisar con el motor caliente abriendo su tapón?", o:["El refrigerante del radiador", "El líquido de los limpiadores", "El nivel del depósito de frenos (sin abrirlo)", "La presión de las llantas"], c:0, e:"El sistema de refrigeración está presurizado y muy caliente: abrirlo en caliente puede causar quemaduras graves.", lec:"0.3", critica:true }
  ],
  lecciones: [
    {
      id: "0.1", e: true, t: "Bienvenida: qué aprenderás", min: 15,
      d: "Mapa del curso, niveles, rutas, cómo se mide el progreso y qué podrás hacer al terminar.",
      preg: "Cada día millones de personas giran una llave o aprietan un botón y su carro arranca. ¿Sabes qué pasa en ese segundo, desde la batería hasta las ruedas?",
      obj: ["Describir los 7 niveles del curso y lo que se aprende en cada uno.", "Elegir la ruta de estudio que mejor encaja con tu objetivo.", "Saber qué podrás hacer al terminar el curso."],
      txt: `Un carro es una de las máquinas más complejas que una persona común usa todos los días. Tiene miles de piezas, pero se entiende muy bien si lo miras como un **conjunto de sistemas** que trabajan juntos: uno quema combustible, otro lo enfría, otro lleva la fuerza a las ruedas, otro las detiene, otro las mantiene pegadas al piso. Este curso te lleva por todos ellos, **desde cero**, en español y sin matemáticas difíciles.

{{dia:flujo-energia|La idea central del curso: la energía viaja del tanque a las ruedas, y cada sistema tiene un papel.}}

## Los 7 niveles
| Nivel | Qué aprendes |
|---|---|
| 0. Bienvenida | Cómo usar la web y las reglas de seguridad. |
| 1. Conoce tu carro y su motor | Los sistemas del carro, la física básica (par, potencia, presión) y el motor de combustión por dentro: el ciclo de 4 tiempos, gasolina, diésel y otros tipos. |
| 2. Los sistemas que hacen vivir al motor | Combustible e inyección, turbo, encendido, la computadora y el OBD-II, aceite, refrigeración y escape. |
| 3. Del motor a las ruedas | Embrague, cajas manuales y automáticas, CVT, diferencial, 4x4, frenos, suspensión, dirección, llantas y alineación. |
| 4. Electricidad y electrónica | Batería, arranque, alternador, fusibles, luces, bolsas de aire, asistentes de manejo, híbridos y eléctricos. |
| 5. Manos a la obra | Herramientas, mantenimiento que tú puedes hacer, diagnóstico por síntomas y qué hacer ante una emergencia en el camino. |
| 6. Comprar, modificar y restaurar | Cómo revisar un carro usado, tuning legal y seguro, restauración de pickups clásicas y proyecto final. |

En total son **25 módulos, 213 lecciones y unas 139 horas** de estudio. Puedes ir a tu ritmo: 30 minutos al día te llevan a terminar en menos de un año, y la [ruta exprés](#/rutas) recorre lo esencial en unas 45 horas.

## Cómo es cada lección
Todas siguen la misma plantilla, para que sepas siempre dónde está cada cosa:
1. Una **pregunta inicial** de la vida diaria.
2. Los **objetivos** de la lección.
3. La **explicación**, con diagramas y comparaciones sencillas.
4. **Así se ve en tu carro**: dónde está la pieza y cómo reconocerla.
5. **Datos y fórmulas**, cuando hacen falta, siempre con un ejemplo.
6. Un **ejemplo resuelto** o un caso real.
7. Una **práctica**: una simulación, una calculadora o algo que puedes hacer en tu carro, con su semáforo de seguridad.
8. **Mitos y errores frecuentes**.
9. **¿Cuándo ir al taller?**: señales de alerta.
10. Un **mini-quiz** de 5 preguntas.
11. Un **resumen** en 5 puntos.

## Las rutas
- **Ruta completa:** todo, de M0 a M24.
- **Ruta exprés:** solo las lecciones marcadas con ★.
- **Dueño responsable:** para cuidar tu carro y manejar seguro.
- **Mecánica a fondo:** para entender cada sistema por dentro.
- **Comprar bien:** para elegir un carro usado sin sorpresas.
- **Tuning y clásicos:** para modificar con cabeza y restaurar una pickup.

Puedes cambiar de ruta cuando quieras en [Rutas](#/rutas). Nada queda bloqueado: el curso está en **modo libre**.

## ¿Qué podrás hacer al terminar?
- Explicar cómo funciona cada sistema de un carro, de gasolina, diésel, híbrido o eléctrico.
- Hacer el mantenimiento básico con seguridad: revisar niveles, cambiar el aceite, una llanta, filtros, focos y bujías.
- Interpretar testigos del tablero, códigos OBD-II, ruidos, olores y humos, y hablar con el mecánico con datos.
- Revisar un carro usado punto por punto y negociar su precio.
- Planear modificaciones legales y seguras, o la restauración de una pickup clásica con presupuesto.`,
      asi: `Mira tu carro (o el de alguien de tu familia) con otros ojos: cada cosa que ves pertenece a un sistema. El tapón de gasolina es parte del **sistema de combustible**; el tubo que sale atrás, del **escape**; lo que ves detrás de los rines, de los **frenos**. Al final del Nivel 1 podrás señalar dónde está cada sistema sin dudar.`,
      ej: `**Elegir una ruta.** Ana tiene un carro de 8 años y quiere gastar menos en el taller. No le interesa el tuning. Su mejor opción es la ruta **«Dueño responsable»** (M1, M11, M13, M14, M17, M18, M19 y M20): aprende los sistemas básicos, frenos, llantas, batería, herramientas, mantenimiento, diagnóstico y emergencias. Si después quiere saber más, puede cambiar a la ruta completa sin perder nada de lo que ya hizo.`,
      prac: { s:"v", t:"Elige tu ruta y explora el mapa del carro", tiempo:"10 min", h:"Solo esta web.", pasos:["Abre [Rutas](#/rutas) y elige la ruta que mejor encaje con tu objetivo.", "Abre la simulación [Mapa interactivo del carro](#/simulacion/S1) y toca cada sistema.", "Anota en un papel tres sistemas que no conocías."], obs:"Tu ruta aparece en la portada y en «Mi progreso».", sim:"S1" },
      mitos: ["«Para entender de carros hay que ser mecánico.» Falso: los principios son sencillos y este curso empieza desde cero.", "«Los carros modernos ya no se pueden revisar en casa.» Falso: muchas revisiones y tareas básicas siguen siendo sencillas; lo que cambia es que algunas requieren escáner.", "«Saber de carros sirve solo para arreglarlos.» También sirve para manejar más seguro, gastar menos y no dejarte engañar."],
      taller: `Este curso no sustituye a un mecánico. Te enseña a **entender**, a hacer tareas básicas con seguridad y a **saber cuándo** dejar el trabajo a un profesional. En cada lección encontrarás esta sección con las señales de alerta.`,
      res: ["El curso tiene 7 niveles, 25 módulos y 213 lecciones (unas 139 h).", "Un carro se entiende como un conjunto de sistemas que trabajan juntos.", "Cada lección sigue la misma plantilla de 11 partes.", "Puedes elegir entre seis rutas y cambiar cuando quieras.", "Al terminar podrás entender, mantener, diagnosticar, comprar y modificar con criterio."],
      q: [
        { t:"om", p:"¿Cuántos niveles tiene el curso, contando la bienvenida?", o:["7", "4", "12", "25"], c:0, e:"Son 7 niveles (del 0 al 6) con 25 módulos." },
        { t:"om", p:"¿Qué ruta conviene a alguien que solo quiere cuidar su carro y manejar seguro?", o:["Dueño responsable", "Tuning y clásicos", "Mecánica a fondo", "Ninguna, debe hacer todo"], c:0, e:"«Dueño responsable» reúne frenos, llantas, batería, mantenimiento, diagnóstico y emergencias." },
        { t:"vf", p:"En el modo libre puedes abrir cualquier lección aunque no hayas terminado las anteriores.", c:true, e:"Nada queda bloqueado; solo se recomienda hacer 17.1 y 17.2 antes de las prácticas 🟡." },
        { t:"om", p:"¿Qué parte de la lección te dice dónde está la pieza en un carro real?", o:["Así se ve en tu carro", "Mitos y errores", "Resumen", "Pregunta inicial"], c:0, e:"Esa sección conecta la explicación con lo que ves al abrir el cofre." },
        { t:"ord", p:"Ordena el recorrido de la energía en un carro de combustión:", o:["Tanque de combustible", "Motor", "Transmisión", "Ruedas"], e:"La energía química del combustible se convierte en giro en el motor; la transmisión la adapta y las ruedas mueven el carro." }
      ]
    },
    {
      id: "0.2", t: "Cómo estudiar con esta web", min: 15,
      d: "Buscador, progreso, quizzes, modo oscuro, calculadoras, simulaciones y «Mi garaje».",
      preg: "¿Sabías que puedes buscar «balatas» o «pastillas» y la web entiende que hablas de lo mismo?",
      obj: ["Usar el buscador, las simulaciones y las calculadoras.", "Entender cómo se guarda tu progreso y cómo respaldarlo.", "Registrar un carro en «Mi garaje»."],
      txt: `Esta web funciona **sin internet** una vez abierta y **sin crear cuenta**. Todo lo que haces se guarda en tu navegador.

## El buscador
Está arriba en todas las páginas (en la computadora, también con la tecla \`/\`). Entiende:
- **Sinónimos regionales:** «balatas» y «pastillas», «cofre» y «capó», «llanta» y «neumático», «clutch» y «embrague», «mofle» y «silenciador», «gato» y «crique».
- **Errores pequeños de escritura** y palabras a medias: «amortig» encuentra «amortiguador».
- **Códigos OBD-II:** escribe «P0300» y verás una respuesta rápida con su significado.
- **Términos del glosario y testigos del tablero**, también con respuesta rápida.

En la página de resultados puedes filtrar por lecciones, prácticas, herramientas, glosario, testigos, códigos y fallas.

## Tu progreso
- Una lección se marca como **completada** cuando terminas su mini-quiz. También puedes marcarla a mano con el botón del final.
- En [Mi progreso](#/progreso) ves cuántas lecciones llevas, tus resultados en cada quiz, tus **certificados** e **insignias**.
- El progreso vive **solo en este navegador**. Si cambias de equipo o borras los datos del navegador, se pierde. Para evitarlo, usa **Exportar progreso**: descarga un archivo que luego puedes **importar** en otro equipo.
- La portada tiene el botón **«Continuar donde me quedé»**.

## Quizzes
- **Mini-quiz** de 5 preguntas al final de cada lección.
- **Quiz de módulo** de 15 a 20 preguntas elegidas al azar: cada intento es distinto. Se aprueba con el 70 %. Algunos módulos tienen **preguntas críticas de seguridad** que hay que acertar sí o sí.
- **Examen final** de 50 preguntas de todo el curso, al 75 %.
- Hay preguntas de opción múltiple, verdadero o falso, numéricas (acepta coma o punto: «1,6» o «1.6»), de ordenar pasos, de relacionar y de **señalar la pieza en un diagrama**.

## Herramientas
- **[Simulaciones](#/simulaciones):** 20 modelos interactivos, del motor de 4 tiempos al escáner OBD-II.
- **[Calculadoras](#/calculadoras):** 17, todas con el **paso a paso**.
- **[Mi garaje](#/garaje):** tus carros, su kilometraje, tus servicios y los próximos mantenimientos.
- **Consulta:** [testigos del tablero](#/testigos), [códigos OBD-II](#/obd), [fallas resueltas](#/fallas), [listas imprimibles](#/listas), [glosario](#/glosario), [fórmulas](#/formulas), [personajes](#/personajes) y [línea de tiempo](#/linea-de-tiempo).

## Modo claro y oscuro
El botón ☾/☀ de arriba cambia el tema. Si no eliges, la web sigue el tema de tu teléfono o computadora. En [Ajustes](#/ajustes) puedes volver al modo automático y elegir el símbolo de tu moneda.`,
      asi: `En **Mi garaje** registra tu carro con su kilometraje y el tipo de uso. Si manejas sobre todo en ciudad, con tráfico, polvo o viajes cortos, elige **uso severo**: casi todos los fabricantes acortan los intervalos de mantenimiento en esas condiciones.`,
      ej: `**Buscar un problema.** Luis oye un chillido al frenar. Escribe «rechina al frenar» en el buscador. Aparecen la lección 11.8 (señales de desgaste de frenos), la ficha de falla «Rechinido al frenar» y la práctica de revisar las pastillas a través del rin. En dos minutos sabe que probablemente es el **testigo de desgaste** de las pastillas y que debe cambiarlas pronto.`,
      prac: { s:"v", t:"Registra tu carro y haz tres búsquedas", tiempo:"10 min", h:"Los datos de tu carro: marca, modelo, año y kilometraje (los ves en la tarjeta de circulación y en el tablero).", pasos:["Abre [Mi garaje](#/garaje) y agrega tu carro con su kilometraje actual.", "Busca «balatas», luego «P0420» y luego «testigo de aceite». Observa la respuesta rápida.", "Cambia el tema a oscuro y regresa al claro.", "En [Mi progreso](#/progreso) exporta tu progreso a un archivo."], obs:"Tu carro aparece en Mi garaje con la tabla de próximos mantenimientos.", alt:"Registra un carro de ejemplo: «Compacto 2018, 60 000 km, gasolina, uso severo»." },
      mitos: ["«Si borro el historial del navegador no pasa nada.» Puede borrar tu progreso: exporta un respaldo de vez en cuando.", "«Las calculadoras dan el valor exacto de mi carro.» Dan estimaciones con fórmulas reales; los datos de fábrica de tu carro mandan."],
      taller: `Los intervalos de «Mi garaje» son **de referencia**. Si el manual de tu carro dice otra cosa, el manual manda. Ante cualquier duda de seguridad, consulta a un mecánico de confianza.`,
      res: ["El buscador entiende sinónimos regionales, errores pequeños y códigos OBD-II.", "El progreso se guarda en el navegador; expórtalo para respaldarlo.", "Hay mini-quizzes, quizzes de módulo con preguntas críticas y un examen final.", "Simulaciones y calculadoras se usan dentro de las lecciones y por separado.", "«Mi garaje» calcula tus próximos mantenimientos según el tipo de uso."],
      q: [
        { t:"vf", p:"Si busco «pastillas de freno», el buscador también encuentra lecciones que dicen «balatas».", c:true, e:"El buscador reconoce los sinónimos regionales." },
        { t:"om", p:"¿Dónde se guarda tu progreso?", o:["Solo en tu navegador", "En un servidor de internet", "En tu cuenta de correo", "En el carro"], c:0, e:"Nada se envía a internet. Por eso conviene exportar un respaldo." },
        { t:"om", p:"¿Con qué porcentaje se aprueba un quiz de módulo?", o:["70 %", "50 %", "90 %", "100 %"], c:0, e:"70 %, y en algunos módulos además hay que acertar todas las preguntas críticas." },
        { t:"om", p:"Manejas casi siempre en ciudad con mucho tráfico. ¿Qué uso eliges en Mi garaje?", o:["Severo", "Normal", "Deportivo", "Da igual"], c:0, e:"Tráfico, viajes cortos, polvo y carga se consideran uso severo." },
        { t:"num", p:"En una pregunta numérica la respuesta es 1,6. ¿Qué número escribirías? (puedes usar coma o punto)", r:1.6, tol:0.001, e:"La web acepta «1,6» y «1.6»." }
      ]
    },
    {
      id: "0.3", e: true, t: "Seguridad antes de meter mano", min: 20,
      d: "El semáforo 🟢🟡🔴, la regla de oro del gato y las torres, motor caliente, ventilador, ropa y protección; compromiso de seguridad.",
      preg: "Un gato de tijera cuesta poco y levanta un carro de más de una tonelada. ¿Qué pasa si se resbala mientras tu brazo está debajo?",
      obj: ["Explicar el semáforo de seguridad de las prácticas.", "Aplicar la regla de oro del gato y las torres.", "Reconocer los cinco peligros principales al trabajar en un carro."],
      txt: `Un carro tiene **peso**, **calor**, **piezas que giran**, **líquidos tóxicos o inflamables** y **electricidad**. Con buenas costumbres, el mantenimiento básico es muy seguro. Sin ellas, un descuido puede costar una mano, una quemadura grave o algo peor. Por eso esta lección va antes de cualquier práctica.

## El semáforo de las prácticas
| Color | Significa | Ejemplos |
|---|---|---|
| 🟢 Verde | Cualquiera puede hacerlo: observar, revisar, medir. | Revisar niveles, medir la presión de las llantas, leer el costado de una llanta, revisar las luces. |
| 🟡 Amarillo | Con precaución, herramientas adecuadas y de preferencia con alguien con experiencia. | Cambiar el aceite, una llanta, las bujías o los filtros; limpiar los bornes de la batería. |
| 🔴 Rojo | **Solo taller profesional.** Se explica y se simula, pero no se hace en casa. | Alto voltaje de híbridos y eléctricos, bolsas de aire, gas del aire acondicionado, abrir una caja automática, soldar sin capacitación. |

## La regla de oro
> **Nunca te metas bajo un carro sostenido solo por el gato.** El gato sirve para **levantar**; para **sostener** se usan **torres** (también llamadas burros o caballetes) o **rampas**, siempre en **piso firme y plano**, con el **freno de mano** puesto, la transmisión en **P** o en primera, y las ruedas que quedan en el piso **calzadas**.

Los gatos hidráulicos pueden perder presión poco a poco, y los de tijera se vencen o resbalan si el piso no es firme o si alguien empuja el carro. Cada año hay personas aplastadas por confiar en un gato «solo un minuto».

## Los cinco peligros principales
1. **Peso:** carros que caen, llantas que se ruedan, piezas pesadas (rines, baterías de 15–20 kg).
2. **Calor:** el escape puede pasar de 300 °C; el refrigerante está a unos 90 °C y **bajo presión**. Nunca abras el tapón del radiador con el motor caliente.
3. **Piezas que giran:** bandas, poleas y el **ventilador eléctrico**, que puede arrancar solo aunque el motor esté apagado. Nada de ropa suelta, cabello largo suelto, collares ni anillos.
4. **Líquidos:** la gasolina es muy inflamable (nunca fumes ni uses llama cerca); el refrigerante y el líquido de frenos son tóxicos; el ácido de la batería quema la piel y los ojos.
5. **Electricidad y gases:** una batería en cortocircuito puede fundir una llave y explotar por el hidrógeno que libera; el motor encendido en un lugar cerrado produce **monóxido de carbono**, un gas sin olor que mata.

## Equipo mínimo de protección
- **Lentes de seguridad** (los ojos son lo primero que se lastima).
- **Guantes de nitrilo** para líquidos y guantes de trabajo para piezas.
- Ropa de algodón ajustada y **calzado cerrado**.
- Un **extintor** tipo ABC cerca.
- Buena ventilación y buena luz.

## Tu compromiso de seguridad
Antes de las prácticas 🟡 lee las lecciones [17.1](#/leccion/17.1) y [17.2](#/leccion/17.2). Y comprométete a esto:
- Trabajaré con el motor **frío** salvo que la práctica diga lo contrario.
- Nunca me meteré bajo un carro sostenido solo por el gato.
- Usaré lentes y guantes.
- Si algo no sale como dice la práctica, **me detengo** y pido ayuda.
- Las prácticas 🔴 las dejo a un profesional.`,
      asi: `Busca en el manual de tu carro la sección **«Gato y herramientas»** o **«Llanta ponchada»**: ahí vienen dibujados los **puntos de apoyo** del gato (normalmente unas muescas o refuerzos en el borde inferior de la carrocería, detrás de las ruedas delanteras y delante de las traseras). Apoyar el gato en otro lugar puede doblar el piso o hacer que resbale.`,
      ej: `**Un caso real (muy común).** Pedro levanta su pickup con un gato hidráulico de patín para ver una fuga de aceite. «Es solo un vistazo», piensa, y se mete debajo. El sello del gato falla y la pickup baja de golpe: por suerte, la llanta que había quitado estaba acostada bajo el estribo y frenó la caída. **Lo correcto:** levantar, colocar dos torres en los puntos de apoyo, bajar el gato hasta que el peso quede en las torres, mover el carro con la mano para comprobar que está firme, y dejar la llanta bajo el carro como respaldo adicional.`,
      prac: { s:"v", t:"Prepara tu zona y tu equipo de seguridad", tiempo:"10 min", h:"Manual del carro, lentes de seguridad, guantes de nitrilo, calzas o dos ladrillos o tacos de madera, extintor si tienes.", pasos:["Busca en el manual los puntos de apoyo del gato y la ubicación de la herramienta.", "Encuentra en tu casa un lugar plano y firme (concreto, no tierra ni pasto) y ventilado.", "Reúne lentes, guantes y algo para calzar las ruedas.", "Lee el compromiso de seguridad y practica en la simulación [Taller virtual](#/simulacion/S20) dónde se colocan el gato y las torres."], obs:"Sabes dónde se apoya el gato en tu carro y tienes un lugar seguro para trabajar.", alt:"Haz solo el paso 4 en la simulación.", sim:"S20" },
      mitos: ["«Un gato hidráulico bueno no se baja.» Todos pueden perder presión o resbalar: el gato no es un soporte.", "«El ventilador solo gira con el motor encendido.» El eléctrico puede arrancar con el motor apagado si el motor sigue caliente.", "«El refrigerante es solo agua.» Es tóxico y, en caliente, sale a presión: quema."],
      taller: `Detente y busca ayuda profesional si: el carro no queda firme sobre las torres, ves cables **naranjas** (alto voltaje en híbridos y eléctricos), hay olor fuerte a gasolina, la batería está hinchada o rota, o la práctica requiere herramientas que no tienes.`,
      res: ["🟢 cualquiera puede hacerlo, 🟡 con precaución, 🔴 solo taller profesional.", "El gato levanta; las torres o las rampas sostienen.", "Los cinco peligros son peso, calor, piezas que giran, líquidos y electricidad o gases.", "Lentes, guantes, calzado cerrado y extintor son el equipo mínimo.", "Nunca abras el radiador caliente ni enciendas el motor en un lugar cerrado."],
      q: [
        { t:"om", p:"¿Para qué sirve el gato del carro?", o:["Solo para levantar el carro", "Para sostener el carro mientras trabajas debajo", "Para apretar las tuercas", "Para medir la presión"], c:0, e:"El gato levanta; para trabajar debajo se usan torres o rampas.", critica:true },
        { t:"om", p:"¿Qué color del semáforo tiene trabajar en el sistema de alto voltaje de un híbrido?", o:["🔴 Solo taller profesional", "🟡 Con precaución", "🟢 Cualquiera", "Depende del carro"], c:0, e:"El alto voltaje (200–800 V) puede matar: solo personal capacitado y con equipo especial." },
        { t:"vf", p:"El ventilador eléctrico del radiador puede encenderse aunque el motor esté apagado.", c:true, e:"Si el motor sigue caliente, el ventilador puede arrancar solo. Mantén las manos lejos." },
        { t:"om", p:"¿Por qué no se debe dejar el motor encendido en un garaje cerrado?", o:["Porque produce monóxido de carbono, un gas sin olor que mata", "Porque gasta mucha gasolina", "Porque se calienta la batería", "Porque se desgasta el aceite"], c:0, e:"El monóxido de carbono no huele y puede matar en minutos en un lugar cerrado.", critica:true },
        { t:"ord", p:"Ordena los pasos para trabajar con seguridad bajo un carro:", o:["Estacionar en piso firme, freno de mano y calzas", "Levantar con el gato en el punto de apoyo", "Colocar las torres en los puntos indicados", "Bajar el gato hasta que el peso quede en las torres", "Comprobar que el carro está firme antes de meterse"], e:"El peso debe quedar sobre las torres, nunca solo sobre el gato." }
      ]
    }
  ]
});
