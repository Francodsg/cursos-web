// M11. Hábitos saludables y plan de 30 días
registrarModulo({
  id: "m11", n: 11, nivel: 5, titulo: "Hábitos saludables y plan de 30 días", quizMin: 25, quizN: 15, finalMin: 60,
  objetivo: "Aplicar la ciencia de los hábitos para construir rutinas de sueño, alimentación, movimiento, descanso y pantallas, y crear un plan personal de 30 días.",
  vida: ["Querer cambiar todo el 1 de enero y abandonar a las dos semanas.", "Las mañanas caóticas y las noches con el celular.", "Volver a la rutina después de vacaciones o de una enfermedad."],
  actividades: ["Diseñar y seguir tu [Plan de 30 días](#/herramienta/H5).", "Comparar tu [punto de partida](#/herramienta/H0) con cómo estás al final del curso.", "Hacer la [evaluación final](#/examen-final) y obtener tu certificado."],
  herrs: ["H5", "H0"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min, 70 %) y **evaluación final** de 40 preguntas de todo el curso (60 min, 75 %). Al aprobar la evaluación final obtienes el certificado.",
  extra: [
    { t: "ord", p: "Ordena el ciclo de un hábito.", o: ["Señal", "Rutina", "Recompensa", "Repetición en el mismo contexto"], e: "La señal dispara la rutina; la recompensa la refuerza; la repetición la vuelve automática.", lec: "11-1" },
    { t: "om", p: "Quieres caminar más. ¿Cuál es el mejor primer hábito?", o: ["«Después de comer, camino 10 minutos alrededor de la cuadra»", "«Voy a correr un maratón este mes»", "«Algún día haré ejercicio»", "«Caminaré 3 horas diarias desde mañana»"], c: 0, e: "Es pequeño, concreto y está anclado a una señal existente.", lec: "11-4" },
    { t: "vf", p: "Fallar un día del plan significa que hay que empezar de cero.", c: false, e: "La regla útil es «nunca dos días seguidos»: retoma al día siguiente.", lec: "11-8" }
  ],
  lecciones: [
    {
      id: "11-1", e: true, t: "Cómo se forma un hábito", d: "Explicar señal–rutina–recompensa, hábitos pequeños y apilar hábitos.", min: 35,
      preg: "¿Por qué cepillarte los dientes no te cuesta esfuerzo, pero salir a caminar sí?",
      obj: ["Explicar el ciclo señal–rutina–recompensa.", "Diseñar hábitos pequeños y apilados.", "Estimar cuánto tarda en formarse un hábito."],
      txt: `Un **hábito** es una conducta que se vuelve automática porque la repites en el mismo contexto. Liberan al cerebro: no tienes que decidir cada vez.

## El ciclo del hábito
1. **Señal:** algo que dispara la conducta (una hora, un lugar, una acción previa, una emoción).
2. **Rutina:** la conducta.
3. **Recompensa:** lo que te hace sentir bien o útil, y que el cerebro (con ayuda de la dopamina) aprende a buscar.
Con la **repetición en el mismo contexto**, la conexión señal → rutina se vuelve automática.

## ¿Cuánto tarda?
Un estudio de la University College London encontró que formar un hábito tardó en promedio unos **66 días**, con un rango muy amplio (de 18 a más de 250) según la persona y la dificultad. Lo importante: **saltarse un día no arruinó el proceso**.

## Cinco estrategias con evidencia
1. **Empieza pequeño:** «2 lagartijas» en vez de «una hora de gimnasio». Luego crece.
2. **Apila hábitos:** «Después de [hábito actual], haré [hábito nuevo]». Por ejemplo: «Después de lavarme los dientes en la noche, dejo el celular cargando fuera del cuarto».
3. **Intención de implementación:** «Cuando sea [situación], haré [acción]». Planear el **cuándo y dónde** duplica la probabilidad de cumplir.
4. **Diseña el ambiente:** hazlo fácil (botella de agua visible, ropa de ejercicio lista) y haz difícil lo que quieres evitar (dulces fuera de la vista, apps en otra pantalla).
5. **Recompensa inmediata:** marca una casilla, celebra, hazlo con alguien.

## Cambiar un hábito
Es más fácil **reemplazar** que eliminar: mantén la señal y la recompensa, cambia la rutina. Si a las 17:00 (señal) tomas un refresco por energía (recompensa), prueba una caminata corta y agua fría.`,
      idea: { t: "Los hábitos se forman repitiendo una conducta pequeña ante la misma señal; planear cuándo y dónde, apilar y diseñar el ambiente aumentan mucho el éxito.", ev: "solida" },
      vida: "- «Después de servirme el desayuno, tomo un vaso de agua» es un hábito apilado fácil.\n- Dejar la fruta a la vista en la mesa hace que la comas más.",
      act: { t: "Diseña un hábito apilado", seg: "verde", pasos: ["Escribe 5 cosas que haces todos los días a la misma hora (lavarte los dientes, desayunar…).", "Elige un hábito pequeño que quieras empezar.", "Escribe la frase: «Después de ___, haré ___».", "Cambia algo de tu ambiente para hacerlo más fácil.", "Pruébalo 7 días."], obs: "Si no lo cumples, hazlo aún más pequeño." },
      mitos: [["Un hábito se forma en 21 días exactos.", "En promedio tardó unos 66 días en un estudio, con mucha variación entre personas."], ["Todo depende de la fuerza de voluntad.", "El diseño del ambiente y las señales importan más que la fuerza de voluntad."]],
      err: ["Empezar con metas enormes.", "No definir cuándo y dónde.", "Abandonar al primer fallo."],
      ejer: [["Escribe una intención de implementación para tomar más agua.", "Por ejemplo: «Cuando me siente a comer, me serviré un vaso de agua antes que cualquier otra bebida»."], ["¿Cuánto tardó en promedio formar un hábito en el estudio de Londres?", "Unos 66 días, con un rango de 18 a más de 250."]],
      quiz: [
        { t: "ord", p: "Ordena el ciclo del hábito.", o: ["Señal", "Rutina", "Recompensa"], e: "La señal dispara la rutina y la recompensa la refuerza." },
        { t: "om", p: "«Después de lavarme los dientes, haré 2 minutos de respiración» es un ejemplo de…", o: ["Apilar hábitos", "Dieta extrema", "Fuerza de voluntad pura", "Recompensa tardía"], c: 0, e: "Se ancla a un hábito existente." },
        { t: "mito", p: "«Todo hábito se forma en exactamente 21 días.»", c: false, e: "Varía mucho; en promedio unos 66 días." },
        { t: "vf", p: "Planear cuándo y dónde harás algo aumenta la probabilidad de cumplirlo.", c: true, e: "Son las intenciones de implementación." },
        { t: "om", p: "Para comer más fruta, un cambio de ambiente útil es…", o: ["Dejarla a la vista", "Guardarla al fondo del refrigerador", "No comprarla", "Ponerla junto a los dulces escondida"], c: 0, e: "Lo visible y fácil se hace más." }
      ],
      res: ["Un hábito es una conducta automática ante una señal.", "Ciclo: señal, rutina, recompensa.", "Formarlo tarda semanas o meses; un fallo no lo arruina.", "Empieza pequeño, apila y planea cuándo y dónde.", "Diseña tu ambiente para facilitar lo que quieres."]
    },
    {
      id: "11-2", e: true, t: "Tu rutina de sueño", d: "Diseñar horario fijo y ritual de desconexión.", min: 35,
      preg: "Si solo pudieras cambiar un hábito para mejorar tu energía, ¿por qué el sueño sería un buen candidato?",
      obj: ["Diseñar un horario de sueño realista.", "Crear un ritual de desconexión.", "Aplicar estrategias para mantenerlo los fines de semana."],
      txt: `El sueño influye en casi todo lo que viste: energía, apetito, ánimo, estrés, memoria y defensas. Por eso suele ser el **hábito con más impacto**.

## Paso 1: tu hora de despertar
Elige una hora de despertar que puedas mantener **todos los días** (±1 hora el fin de semana). Es el ancla del reloj.

## Paso 2: tu hora de acostarte
Cuenta hacia atrás las horas que necesitas (adolescentes 8–10, adultos 7–9) más 15–20 minutos para dormirte. Usa la calculadora [Hora para dormir por ciclos](#/calculadora/C1).

## Paso 3: tu ritual de 30 minutos
Ejemplo:
| Hora | Acción |
|---|---|
| −60 min | Última comida ligera; preparar la mochila o la ropa de mañana |
| −45 min | Celular a cargar fuera del cuarto; luces bajas |
| −30 min | Ducha tibia o lavarse la cara y los dientes |
| −20 min | Leer en papel, estirarse, escribir pendientes |
| −10 min | Respiración lenta o relajación muscular |
| 0 | A la cama |

## Paso 4: la mañana
Al despertar: luz natural en los primeros 30 minutos, agua y algo de movimiento. Evita posponer la alarma muchas veces.

## Adelantar el horario poco a poco
Si hoy te duermes a la 1:00 y quieres dormirte a las 23:00, adelanta **15 minutos cada 2–3 días**, con luz por la mañana. Los cambios bruscos no suelen funcionar.

## Fines de semana
Puedes dormir un poco más, pero no más de 1 hora de diferencia en la hora de despertar. Si te falta sueño, mejor una siesta corta temprano en la tarde.`,
      idea: { t: "Una hora fija de despertar, una hora de acostarte calculada hacia atrás y un ritual de 30 minutos sin pantallas forman la base de una buena rutina de sueño.", ev: "solida" },
      vida: "- Preparar la mochila en la noche reduce el estrés de la mañana y ayuda a dormir tranquilo.\n- Si trabajas por turnos, adapta el mismo principio: horario de sueño estable dentro de tu turno.",
      act: { t: "Escribe tu rutina de sueño", seg: "verde", pasos: ["Elige tu hora de despertar fija.", "Calcula tu hora de acostarte.", "Escribe tu ritual de 30 minutos con horas.", "Elige un hábito de sueño para tu plan de 30 días.", "Registra 7 días en el [diario de sueño](#/herramienta/H1)."], obs: "Empieza solo con la hora fija de despertar si todo te parece mucho." },
      calc: "C1", herr: "H1",
      mitos: [["Si te acuestas más temprano de golpe, te dormirás enseguida.", "El reloj necesita ajustarse poco a poco; adelanta 15 minutos cada pocos días."]],
      err: ["Cambiar el horario 3 horas el fin de semana.", "Querer cambiar todo el ritual de una vez."],
      consultar: "Si después de varias semanas de rutina sigues sin poder dormir o con mucho sueño de día, consulta (lección 4.5).",
      ejer: [["Tienes 16 años y debes despertar a las 6:30. Con 9 horas de sueño y 15 minutos para dormirte, ¿a qué hora te acuestas?", "6:30 − 9 h − 15 min = 21:15."], ["¿Cuánto conviene adelantar el horario cada vez?", "Unos 15 minutos cada 2–3 días."]],
      quiz: [
        { t: "om", p: "¿Cuál es el ancla de una rutina de sueño?", o: ["La hora fija de despertar", "La hora de la cena", "El tipo de almohada", "La marca del celular"], c: 0, e: "Despertar a la misma hora sincroniza el reloj." },
        { t: "om", p: "Para adelantar tu horario conviene…", o: ["Adelantar 15 minutos cada 2–3 días", "Adelantar 3 horas de golpe", "Tomar café temprano en la noche", "No hacer nada"], c: 0, e: "El reloj se ajusta poco a poco." },
        { t: "vf", p: "Preparar las cosas de mañana en la noche puede reducir el estrés antes de dormir.", c: true, e: "Menos pendientes en la cabeza." },
        { t: "om", p: "En la mañana ayuda…", o: ["Luz natural en los primeros 30 minutos", "Quedarse a oscuras", "Posponer la alarma 6 veces", "Bebida energética"], c: 0, e: "La luz ajusta el reloj." },
        { t: "om", p: "La diferencia máxima recomendada en la hora de despertar el fin de semana es…", o: ["Alrededor de 1 hora", "5 horas", "Ninguna regla", "10 horas"], c: 0, e: "Así se evita el jet lag social." }
      ],
      res: ["El sueño es el hábito con más impacto.", "Fija la hora de despertar.", "Calcula la hora de acostarte hacia atrás.", "Crea un ritual de 30 minutos sin pantallas.", "Cambia el horario poco a poco."]
    },
    {
      id: "11-3", e: true, t: "Tu rutina de alimentación", d: "Planear desayunos, colaciones y agua sin dietas extremas.", min: 35,
      preg: "¿Cómo puedes comer mejor esta semana sin hacer ninguna dieta?",
      obj: ["Planear comidas y colaciones sencillas.", "Organizar la compra y la preparación.", "Elegir uno o dos cambios para tu plan."],
      txt: `## Los cambios con más impacto (elige 1 o 2)
1. **Agua como bebida principal** en lugar de bebidas azucaradas.
2. **Desayuno con proteína** (huevo, frijoles, leche o yogur, queso).
3. **Media porción de verduras** en la comida y la cena.
4. **Colaciones planeadas** (fruta con cacahuates, yogur, verdura con limón) en lugar de botanas de paquete.
5. **Cocinar una vez, comer varias:** una olla de frijoles o lentejas para la semana.
6. **Comer sin pantallas** al menos una comida al día.

## Planear la semana (15 minutos)
- Escribe 3 desayunos que te gusten y alterna.
- Piensa 2–3 comidas base (por ejemplo, guisado con frijoles, arroz con verdura y pollo, sopa de lentejas).
- Haz la lista de compras: verduras y frutas de temporada, leguminosas, huevo, avena, tortilla, lácteos o alternativas.

## Comer fuera
En la calle o en la escuela: prefiere opciones con verdura y proteína (tacos de guisado con frijoles, torta con más verdura, ensaladas), agua en lugar de refresco, y porciones razonables.

## Fiestas y antojos
Disfrútalos sin culpa (regla 80/20). Lo que construye la salud es lo que haces la mayoría de los días.

## Escucha tu cuerpo
Come cuando tengas hambre real, despacio, y para cuando estés satisfecho, no lleno a reventar. Si comes por estrés o aburrimiento, prueba primero agua, una caminata o hablar con alguien.`,
      idea: { t: "Uno o dos cambios concretos y sostenibles (agua, desayuno con proteína, verduras, colaciones planeadas) mejoran la alimentación sin dietas.", ev: "probable" },
      vida: "- Llevar una botella de agua y una fruta a la escuela evita comprar refresco y botanas.\n- Cocinar frijoles el domingo resuelve varias comidas.",
      act: { t: "Tu menú de 3 días", seg: "verde", pasos: ["Escribe 3 desayunos, 3 comidas y 3 colaciones que te gusten y sigan el plato saludable.", "Haz la lista de compras.", "Elige 1 cambio de alimentación para tu plan de 30 días.", "Arma uno de los platos en el [Constructor de plato](#/herramienta/H2)."], obs: "Elige lo que realmente comerías, no lo «perfecto»." },
      herr: "H2",
      mitos: [["Para comer bien hay que comprar productos especiales.", "Los alimentos básicos y locales son la base de una buena alimentación."]],
      err: ["Cambiar todo de golpe.", "Ir al súper con hambre y sin lista."],
      consultar: "Si tienes una enfermedad (diabetes, enfermedad renal, alergias) o te preocupa tu relación con la comida, busca a un profesional de la nutrición.",
      ejer: [["Elige el cambio con más impacto si tomas 2 refrescos al día.", "Cambiar los refrescos por agua (o reducirlos poco a poco)."], ["¿Qué hacer si comes por aburrimiento?", "Probar primero agua, una caminata o hablar con alguien, y notar si hay hambre real."]],
      quiz: [
        { t: "om", p: "Un cambio de alto impacto es…", o: ["Agua como bebida principal", "Saltarse el desayuno", "Comer solo una vez al día", "Eliminar todas las frutas"], c: 0, e: "Reduce mucho el azúcar libre." },
        { t: "vf", p: "Planear la semana en 15 minutos facilita comer mejor.", c: true, e: "Reduce las decisiones improvisadas." },
        { t: "om", p: "Una colación planeada es…", o: ["Fruta con cacahuates", "Una bolsa grande de papas", "Un refresco", "Dulces"], c: 0, e: "Combina fibra, proteína y grasas buenas." },
        { t: "om", p: "Si comes por estrés, primero puedes…", o: ["Tomar agua o caminar un poco", "Comer más rápido", "Comer frente a la pantalla", "Saltarte la cena"], c: 0, e: "Ayuda a distinguir el hambre real." },
        { t: "mito", p: "«Comer bien requiere comprar productos especiales y caros.»", c: false, e: "Los básicos locales son la base." }
      ],
      res: ["Elige 1 o 2 cambios concretos.", "Agua, desayuno con proteína y verduras tienen mucho impacto.", "Planear la semana ayuda.", "Disfruta las fiestas sin culpa (80/20).", "Come con hambre real y despacio."]
    },
    {
      id: "11-4", t: "Movimiento diario y menos tiempo sentado", d: "Integrar pausas activas y pasos.", min: 30,
      preg: "Si pasas 8 horas sentado en la escuela o el trabajo, ¿basta con 30 minutos de ejercicio al final del día?",
      obj: ["Integrar movimiento en la rutina diaria.", "Aplicar pausas activas.", "Elegir un hábito de movimiento para tu plan."],
      txt: `## Moverse durante el día
Además del ejercicio (M9), cuenta el **movimiento cotidiano**. Ideas:
- Caminar o ir en bicicleta a la escuela, al trabajo o a la tienda.
- Bajarte del transporte una parada antes.
- Escaleras en lugar del elevador.
- Hablar por teléfono caminando.
- Hacer quehaceres con energía (barrer, cargar, jardinería).
- Bailar mientras cocinas.

## Pausas activas
Cada **30–60 minutos sentado**, levántate 2–3 minutos:
1. Estírate hacia arriba y gira los hombros.
2. Haz 10 sentadillas o pasos en el lugar.
3. Gira el cuello suavemente y mira lejos (descanso para los ojos: regla 20-20-20, cada 20 minutos mira algo a 6 metros durante 20 segundos).
4. Llena tu botella de agua.

Interrumpir el tiempo sentado mejora la glucosa después de comer, la circulación de las piernas y la concentración.

## Pasos
No hay un número mágico, pero estudios de población muestran que pasar de pocos pasos a unos **7 000–8 000 al día** se asocia con menos riesgo de muerte; más allá, el beneficio sigue creciendo más despacio. Si hoy das 3 000, una meta inicial de 4 000–5 000 ya cuenta.

## Hábito ejemplo para el plan
«Después de comer, camino 10 minutos.» «Cada vez que termino una tarea, me levanto 2 minutos.»`,
      idea: { t: "Interrumpir el tiempo sentado cada 30–60 minutos y sumar movimiento cotidiano complementa el ejercicio y mejora la glucosa, la circulación y la concentración.", ev: "probable" },
      vida: "- En clases largas, ponerse de pie entre una y otra ayuda a concentrarse.\n- Ir caminando a la tienda en vez de en carro suma minutos sin «hacer ejercicio».",
      act: { t: "Reto de pausas activas", seg: "verde", pasos: ["Pon una alarma suave cada 45 minutos durante tu jornada de estudio o trabajo.", "En cada alarma haz una pausa activa de 2–3 minutos.", "Anota tu concentración al final del día (1–5).", "Repite 3 días y compara con un día sin pausas."], obs: "Muchas personas notan menos cansancio en la tarde." },
      mitos: [["Si haces ejercicio, no importa cuánto tiempo pasas sentado.", "El tiempo sentado prolongado tiene efectos propios; las pausas ayudan."]],
      err: ["Pensar que solo cuenta el gimnasio.", "Pasar 3–4 horas seguidas sin levantarse."],
      ejer: [["¿Qué es la regla 20-20-20?", "Cada 20 minutos, mirar algo a unos 6 metros (20 pies) durante 20 segundos."], ["Escribe un hábito de movimiento apilado.", "Por ejemplo: «Después de comer, camino 10 minutos»."]],
      quiz: [
        { t: "om", p: "¿Cada cuánto conviene interrumpir el tiempo sentado?", o: ["Cada 30–60 minutos", "Cada 6 horas", "Una vez al día", "Nunca"], c: 0, e: "Con 2–3 minutos de movimiento." },
        { t: "vf", p: "Interrumpir el tiempo sentado ayuda a controlar la glucosa después de comer.", c: true, e: "El músculo activo usa glucosa." },
        { t: "om", p: "Un ejemplo de movimiento cotidiano es…", o: ["Usar las escaleras", "Ver series acostado", "Usar el elevador para un piso", "Pedir todo a domicilio"], c: 0, e: "Pequeños movimientos suman." },
        { t: "om", p: "Si hoy das 3 000 pasos, una buena meta inicial es…", o: ["4 000–5 000", "30 000", "0", "100 000"], c: 0, e: "Algo más es mejor que nada." },
        { t: "mito", p: "«Si haces ejercicio, estar sentado todo el día no importa.»", c: false, e: "El sedentarismo prolongado tiene efectos propios." }
      ],
      res: ["El movimiento cotidiano también cuenta.", "Haz pausas activas cada 30–60 minutos.", "La regla 20-20-20 descansa los ojos.", "Aumentar los pasos poco a poco mejora la salud.", "Ancla un hábito de movimiento a una rutina existente."]
    },
    {
      id: "11-5", e: true, t: "Pantallas y descanso digital", d: "Crear reglas propias: horario, notificaciones, cuarto sin celular.", min: 35,
      preg: "¿Cuántas horas al día pasas frente a una pantalla sin contar la escuela o el trabajo? ¿Lo has medido?",
      obj: ["Medir tu tiempo de pantalla.", "Explicar por qué las apps capturan la atención.", "Crear reglas digitales personales."],
      txt: `## Por qué cuesta soltar el celular
Muchas aplicaciones usan **recompensas variables** (no sabes qué vas a encontrar: un mensaje, un video gracioso, un «me gusta»), como una máquina tragamonedas. Eso activa la dopamina y te impulsa a revisar una y otra vez. Además, la reproducción automática y el desplazamiento infinito eliminan los «puntos de parada».

## Qué dice la evidencia
El uso moderado no es dañino por sí mismo y puede conectar, informar y entretener. Los problemas aparecen cuando las pantallas **desplazan** el sueño, el movimiento, el estudio y la convivencia, o cuando el uso empeora el ánimo (comparación, acoso).

## Reglas digitales (elige las tuyas)
1. **Medir:** revisa el tiempo de pantalla de tu celular una semana.
2. **Notificaciones:** desactiva todas las que no sean de personas importantes.
3. **Zonas sin celular:** la cama, la mesa durante las comidas, el escritorio mientras estudias.
4. **Horario de corte:** 30–60 minutos antes de dormir.
5. **Primera hora del día:** no empezar el día con redes.
6. **Puntos de parada:** quita la reproducción automática; pon límites de tiempo en las apps.
7. **Pantalla en gris:** el modo de escala de grises vuelve el celular menos atractivo.
8. **Reemplazo:** ten algo que hacer en lugar de revisar (un libro, música, una caminata).

## Uso consciente
Antes de abrir una app, pregúntate: ¿para qué la abro? ¿Cómo me voy a sentir después? Si la respuesta es «por aburrimiento» o «me sentiré peor», elige otra cosa.

## Para familias
Acordar reglas para todos (también los adultos) funciona mejor que prohibir.`,
      idea: { t: "Las apps están diseñadas para capturar la atención; medir el uso, quitar notificaciones, crear zonas sin celular y un horario de corte protegen el sueño y el ánimo.", ev: "probable" },
      vida: "- Tener el celular en la mesa mientras estudias, aunque no lo uses, distrae.\n- Quitar las notificaciones de redes reduce mucho las veces que revisas el celular.",
      act: { t: "Tus reglas digitales", seg: "verde", pasos: ["Revisa tu tiempo de pantalla de la última semana.", "Elige 3 reglas de la lista.", "Configúralas hoy en tu celular (notificaciones, límites, modo no molestar).", "Elige una para tu plan de 30 días.", "Al final de la semana, compara el tiempo de pantalla."], obs: "Quitar notificaciones suele ser el cambio más fácil y con más efecto." },
      mitos: [["Todo uso de pantallas es dañino.", "El uso moderado puede ser útil; el problema es cuando desplaza el sueño, el movimiento y la convivencia o empeora el ánimo."]],
      err: ["Prohibirse todo de golpe y luego tener un «atracón» de pantalla.", "Dormir con el celular en la cama."],
      consultar: "Si el uso de pantallas o videojuegos te impide dormir, estudiar o convivir, o si sufres acoso en línea, habla con alguien de confianza o con un profesional.",
      ejer: [["¿Qué son las recompensas variables?", "Recompensas impredecibles (mensajes, likes, videos) que hacen que revises una y otra vez."], ["Menciona tres zonas sin celular.", "La cama, la mesa durante las comidas, el escritorio al estudiar."]],
      quiz: [
        { t: "om", p: "¿Por qué cuesta soltar el celular?", o: ["Por las recompensas variables y la falta de puntos de parada", "Porque pesa mucho", "Porque da sueño", "Por la batería"], c: 0, e: "Están diseñadas para capturar la atención." },
        { t: "om", p: "Un cambio fácil y eficaz es…", o: ["Desactivar notificaciones innecesarias", "Subir el brillo al máximo", "Dormir con el celular", "Activar la reproducción automática"], c: 0, e: "Reduce mucho las interrupciones." },
        { t: "vf", p: "Tener el celular cerca mientras estudias puede distraer aunque no lo uses.", c: true, e: "Parte de la atención se va hacia él." },
        { t: "om", p: "Antes de dormir conviene…", o: ["Dejar las pantallas 30–60 minutos antes", "Ver videos hasta dormirte", "Revisar redes en la cama", "Jugar en línea"], c: 0, e: "Protege el sueño." },
        { t: "mito", p: "«Cualquier uso de pantallas es dañino.»", c: false, e: "El problema es cuando desplaza otras cosas o empeora el ánimo." }
      ],
      res: ["Las apps usan recompensas variables.", "Mide tu tiempo de pantalla.", "Quita notificaciones y crea zonas sin celular.", "Ten un horario de corte antes de dormir.", "Pregúntate para qué abres una app."]
    },
    {
      id: "11-6", t: "Descanso, pausas y ocio", d: "Distinguir descanso real de «scroll»; pausas en estudio y trabajo.", min: 30,
      preg: "Después de un fin de semana de series y redes, ¿por qué a veces te sientes más cansado que descansado?",
      obj: ["Distinguir tipos de descanso.", "Planear pausas durante el estudio o el trabajo.", "Incluir ocio que recarga."],
      txt: `## Tipos de descanso
No basta con dormir: también necesitas descansar de distintas formas.
| Tipo | Qué lo recarga |
|---|---|
| Físico | Dormir, siestas cortas, estiramientos suaves |
| Mental | Pausas sin pantallas, caminar, mirar por la ventana |
| Emocional | Hablar con alguien de confianza, expresar lo que sientes |
| Social | Tiempo con quienes te hacen bien… y también tiempo a solas si lo necesitas |
| Sensorial | Silencio, menos luz y ruido, menos notificaciones |
| Creativo | Naturaleza, música, arte, juego |

## Pausas para estudiar o trabajar
- Trabaja en **bloques de 25–50 minutos** con **5–10 minutos** de pausa (técnica de bloques o pomodoro).
- En la pausa, **levántate y aléjate de la pantalla**; revisar redes no descansa a la mente.
- Cada 2–3 bloques, una pausa más larga (15–30 minutos).

## Ocio que recarga
Actividades que disfrutas por sí mismas: deporte, juegos con amigos, música, cocinar, leer, manualidades, voluntariado, naturaleza. Se asocian con mejor ánimo y menos estrés. El ocio pasivo (ver series) también está bien, pero si es **todo** tu ocio, puede no recargarte.

## Descanso sin culpa
Descansar no es ser flojo: es parte del rendimiento. Los atletas planean su descanso; tú también puedes. Programa en tu semana al menos un momento de ocio que te recargue.`,
      idea: { t: "Hay distintos tipos de descanso; las pausas sin pantallas durante el estudio y el ocio activo recargan más que el desplazamiento en redes.", ev: "probable" },
      vida: "- Un domingo con una caminata y una comida con amigos suele recargar más que un domingo entero de series.\n- En la oficina, una pausa de 5 minutos caminando mejora la tarde.",
      act: { t: "Tu menú de descanso", seg: "verde", pasos: ["Escribe 2 actividades para cada tipo de descanso de la tabla.", "Elige una para hacer hoy.", "Planea un bloque de estudio o trabajo con pausas de 5 minutos sin pantalla.", "Anota cómo te sentiste al final del día."], obs: "Tener una lista lista facilita elegir descansos reales." },
      mitos: [["Descansar es perder el tiempo.", "El descanso mejora el rendimiento, la memoria y el ánimo."]],
      err: ["Usar las pausas para revisar redes.", "Llenar el fin de semana de obligaciones sin ningún ocio."],
      consultar: "Si nada de lo que antes disfrutabas te produce placer desde hace semanas, puede ser una señal de depresión: consulta.",
      ejer: [["¿Qué tipo de descanso es hablar con alguien de confianza?", "Descanso emocional."], ["¿Cómo debería ser una pausa entre bloques de estudio?", "De 5–10 minutos, levantándose y lejos de la pantalla."]],
      quiz: [
        { t: "om", p: "¿Qué pausa descansa más la mente?", o: ["Caminar 5 minutos sin pantalla", "Revisar redes", "Leer comentarios", "Ver noticias alarmantes"], c: 0, e: "Reduce la estimulación." },
        { t: "om", p: "Un bloque de estudio recomendable dura…", o: ["25–50 minutos", "5 horas seguidas", "1 minuto", "Toda la noche"], c: 0, e: "Con pausas de 5–10 minutos." },
        { t: "vf", p: "Hay distintos tipos de descanso además del sueño.", c: true, e: "Físico, mental, emocional, social, sensorial y creativo." },
        { t: "om", p: "Perder el gusto por todo durante semanas puede ser…", o: ["Una señal de depresión", "Algo normal siempre", "Exceso de descanso", "Falta de cafeína"], c: 0, e: "Es motivo de consulta." },
        { t: "mito", p: "«Descansar es de flojos.»", c: false, e: "Es parte del rendimiento." }
      ],
      res: ["Hay varios tipos de descanso.", "Las pausas sin pantalla descansan la mente.", "Estudia o trabaja en bloques con pausas.", "El ocio activo recarga.", "Descansar sin culpa mejora el rendimiento."]
    },
    {
      id: "11-7", e: true, t: "Diseña tu plan de 30 días", d: "Elegir 3 hábitos, metas por semana y obstáculos previstos.", min: 45,
      preg: "Con todo lo que aprendiste, ¿qué tres cambios pequeños tendrían el mayor efecto en tu sueño, tu energía y tu salud?",
      obj: ["Elegir 3 hábitos prioritarios a partir de tu punto de partida.", "Escribir metas SMART y planes para obstáculos.", "Configurar tu plan en la herramienta de 30 días."],
      txt: `## Paso 1: revisa tu punto de partida
Abre [Mi punto de partida](#/herramienta/H0). Las áreas con puntuación más baja son tus candidatas.

## Paso 2: elige 3 hábitos (uno por área)
Sugerencia: **uno de sueño**, **uno de alimentación o agua** y **uno de movimiento, estrés o pantallas**. Ejemplos:
| Área | Hábito pequeño |
|---|---|
| Sueño | Acostarme a las 22:45 de domingo a jueves |
| Pantallas | Celular fuera del cuarto a las 22:15 |
| Cafeína | Sin cafeína después de las 14:00 |
| Agua | Un vaso de agua con cada comida |
| Alimentación | Desayunar algo con proteína |
| Azúcar | Sin bebidas azucaradas entre semana |
| Movimiento | Caminar 15 minutos después de comer |
| Estrés | 5 minutos de respiración lenta antes de dormir |

## Paso 3: escríbelos como intención de implementación
«**Cuando** [situación], **haré** [acción] **en** [lugar].»

## Paso 4: plan para obstáculos (si… entonces…)
- «**Si** tengo tarea tarde, **entonces** dejo el celular fuera y uso la computadora solo para la tarea.»
- «**Si** me ofrecen refresco en una reunión, **entonces** pido agua mineral con limón.»
- «**Si** llueve, **entonces** camino dentro de casa o bailo 15 minutos.»

## Paso 5: metas por semana
- Semana 1: cumplir al menos 4 de 7 días.
- Semana 2: 5 de 7.
- Semanas 3–4: 6 de 7, y si ya es automático, aumentar un poco.

## Paso 6: configúralo
Escribe tus 3 hábitos en el [Plan de 30 días](#/herramienta/H5): cada día marcarás las casillas, verás tu racha y una gráfica semanal. Puedes imprimirlo y pegarlo donde lo veas.

## Apoyo
Cuéntale tu plan a alguien de confianza o hazlo con un amigo o familiar: el apoyo social aumenta mucho el cumplimiento.`,
      idea: { t: "Un plan de 30 días con 3 hábitos pequeños, escritos como «cuando… haré…», con planes para obstáculos y metas semanales, tiene muchas más probabilidades de éxito.", ev: "probable" },
      vida: "- Un plan escrito y pegado en el refrigerador recuerda tus hábitos todos los días.\n- Hacer el plan con tu hermano o tu mejor amiga lo hace más divertido y constante.",
      act: { t: "Crea tu plan", seg: "verde", pasos: ["Revisa tu [punto de partida](#/herramienta/H0).", "Elige 3 hábitos pequeños, uno por área.", "Escribe cada uno como «cuando… haré…».", "Escribe un plan «si… entonces…» para el obstáculo más probable de cada uno.", "Configúralos en el [Plan de 30 días](#/herramienta/H5) y marca el día 1 hoy."], obs: "Si un hábito te parece difícil, hazlo más pequeño antes de empezar." },
      herr: "H5",
      err: ["Elegir más de 3 hábitos.", "Elegir hábitos que dependen de otras personas o de comprar cosas caras.", "No prever obstáculos."],
      ejer: [["Escribe un plan «si… entonces…» para el hábito «caminar 15 minutos después de comer».", "Por ejemplo: «Si llueve, entonces caminaré dentro de la casa o subiré y bajaré escaleras 15 minutos»."], ["¿Por qué elegir solo 3 hábitos?", "Porque pocos cambios a la vez son más fáciles de mantener y de convertir en automáticos."]],
      quiz: [
        { t: "om", p: "¿Cuántos hábitos conviene incluir en el plan de 30 días?", o: ["3", "15", "0", "30"], c: 0, e: "Pocos hábitos se mantienen mejor." },
        { t: "om", p: "«Si llueve, entonces bailo 15 minutos en casa» es un ejemplo de…", o: ["Plan para obstáculos", "Dieta extrema", "Recompensa variable", "Jet lag social"], c: 0, e: "Prepara una respuesta al obstáculo." },
        { t: "vf", p: "Contar tu plan a alguien de confianza aumenta las probabilidades de cumplirlo.", c: true, e: "El apoyo social ayuda." },
        { t: "om", p: "La meta de la semana 1 sugerida es…", o: ["Cumplir al menos 4 de 7 días", "7 de 7 sin fallar o empezar de cero", "1 de 7", "Ninguna"], c: 0, e: "Las metas crecen poco a poco." },
        { t: "om", p: "Para elegir tus hábitos conviene revisar…", o: ["Tu punto de partida", "La moda de redes", "Lo que hace un famoso", "Nada"], c: 0, e: "Las áreas más bajas son prioridad." }
      ],
      res: ["Revisa tu punto de partida para elegir prioridades.", "Elige 3 hábitos pequeños, uno por área.", "Escríbelos como «cuando… haré…».", "Prepara planes «si… entonces…» para obstáculos.", "Configúralos en el Plan de 30 días y busca apoyo."]
    },
    {
      id: "11-8", e: true, t: "Seguimiento, recaídas y revisión", d: "Medir avance, recuperarse de un mal día y comparar con «Mi punto de partida».", min: 35,
      preg: "Llevas 12 días cumpliendo tu plan y un día lo rompes todo. ¿Se arruinó?",
      obj: ["Medir el avance de tus hábitos.", "Aplicar estrategias para recuperarse de un mal día.", "Revisar tu plan al final de los 30 días y planear lo que sigue."],
      txt: `## Medir sin obsesionarse
Marca cada día en tu [Plan de 30 días](#/herramienta/H5). Mira la **racha** y la **gráfica semanal**: lo que importa es la tendencia, no la perfección.

## Las recaídas son parte del proceso
- Un mal día **no borra** los días anteriores: los hábitos se siguen formando aunque falles a veces.
- **Regla de oro: nunca dos días seguidos.** Si fallas hoy, mañana retoma.
- Evita el pensamiento **todo o nada** («ya lo arruiné, mejor lo dejo», lección 10.7).
- Pregúntate con curiosidad, sin culpa: ¿qué pasó? ¿Qué señal faltó? ¿Qué obstáculo no previ? Ajusta el plan.
- Sé amable contigo: la **autocompasión** (tratarte como tratarías a un amigo) se asocia con más constancia que la autocrítica dura.

## Revisión semanal (5 minutos)
1. ¿Cuántas casillas marqué de cada hábito?
2. ¿Qué me ayudó? ¿Qué me lo impidió?
3. ¿Hago el hábito más pequeño, lo mantengo o lo aumento?

## Al terminar los 30 días
1. Vuelve a llenar [Mi punto de partida](#/herramienta/H0) en la sección «al terminar» y compara.
2. Decide para cada hábito:
   - **Automático:** mantenlo y agrega uno nuevo.
   - **En proceso:** sigue otros 30 días.
   - **No funcionó:** cámbialo por otro más pequeño o con otra señal.
3. Haz la [evaluación final](#/examen-final) del curso y obtén tu certificado.

## Lo que aprendiste
Tu cuerpo es un sistema conectado: el sueño, la energía, la comida, la cafeína, el movimiento y el estrés se influyen entre sí. Mejorar uno ayuda a los demás. Y recuerda: este curso es educación general; ante cualquier problema de salud, consulta a un profesional.`,
      idea: { t: "Las recaídas son normales: la regla «nunca dos días seguidos», la revisión semanal y la autocompasión mantienen los hábitos a largo plazo.", ev: "probable" },
      vida: "- En vacaciones o cuando te enfermas es normal perder la rutina; lo importante es retomarla después.\n- Revisar el plan cada domingo ayuda a ajustar antes de abandonar.",
      act: { t: "Revisión y antes/después", seg: "verde", pasos: ["Revisa tu racha y gráfica en el [Plan de 30 días](#/herramienta/H5).", "Responde las 3 preguntas de la revisión semanal.", "Al terminar los 30 días, llena la sección final de [Mi punto de partida](#/herramienta/H0).", "Decide qué hábitos mantener, ajustar o cambiar.", "Haz la [evaluación final](#/examen-final)."], obs: "Compara tus números de antes y después: ¡celebra cualquier mejora!" },
      herr: ["H5", "H0"],
      mitos: [["Si fallas un día, el hábito se pierde.", "Los hábitos se siguen formando aunque falles ocasionalmente; lo importante es retomar."]],
      err: ["Abandonar tras un mal día.", "Castigarte en lugar de ajustar el plan."],
      consultar: "Si a pesar de mejorar tus hábitos sigues con cansancio, insomnio, tristeza o ansiedad persistentes, consulta a un profesional de la salud.",
      ejer: [["¿Qué significa «nunca dos días seguidos»?", "Que si fallas un día, retomas al siguiente para no encadenar fallos."], ["¿Qué tres opciones tienes para cada hábito al terminar los 30 días?", "Mantenerlo (y agregar uno nuevo), seguir 30 días más o cambiarlo por otro más pequeño."]],
      quiz: [
        { t: "om", p: "Si fallas un día de tu plan, conviene…", o: ["Retomar al día siguiente", "Abandonar todo", "Empezar de cero en un año", "Castigarte"], c: 0, e: "Nunca dos días seguidos." },
        { t: "vf", p: "La autocompasión se asocia con más constancia que la autocrítica dura.", c: true, e: "Tratarte como a un amigo ayuda a seguir." },
        { t: "om", p: "En la revisión semanal te preguntas…", o: ["Qué me ayudó y qué me lo impidió", "Por qué soy un fracaso", "Nada", "Cuánto pesan los demás"], c: 0, e: "Con curiosidad, para ajustar." },
        { t: "om", p: "Si un hábito ya es automático al día 30…", o: ["Mantenerlo y agregar uno nuevo", "Dejarlo", "Cambiarlo por cinco nuevos", "Borrar el plan"], c: 0, e: "Así se construye poco a poco." },
        { t: "mito", p: "«Un mal día arruina todo el progreso.»", c: false, e: "Los días anteriores siguen contando." }
      ],
      res: ["Mide la tendencia, no la perfección.", "Las recaídas son parte del proceso.", "Nunca dos días seguidos.", "Revisa cada semana y ajusta con curiosidad.", "Al terminar, compara con tu punto de partida y decide qué sigue."]
    }
  ]
});
