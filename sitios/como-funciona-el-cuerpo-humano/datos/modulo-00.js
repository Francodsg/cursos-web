// M0. Bienvenida y cómo usar el curso
registrarModulo({
  id: "m0", n: 0, nivel: 0, titulo: "Bienvenida y cómo usar el curso", quizMin: 15, quizN: 10,
  objetivo: "Conocer el curso y sus herramientas, y entender qué significa que sea educación general y no consejo médico.",
  vida: ["Cuando buscas un síntoma en internet y encuentras respuestas que dan miedo: aquí aprenderás a distinguir información general de un diagnóstico."],
  actividades: ["Llenar [Mi punto de partida](#/herramienta/H0): una autoevaluación de sueño, energía, comida, agua, movimiento, estrés y pantallas que compararás al final del curso.", "Hacer el quiz diagnóstico para elegir tu ruta."],
  herrs: ["H0"],
  evaluacion: "Quiz diagnóstico de 10 preguntas sin calificación (15 min). Sirve para elegir ruta.",
  diagnostico: [
    { t: "om", p: "¿Qué molécula usan directamente tus células como «moneda» de energía?", o: ["El ATP", "El agua", "La sal", "El colesterol"], c: 0, e: "El ATP (trifosfato de adenosina) es la moneda de energía de la célula. Lo verás en el M5.", lec: "5-3" },
    { t: "vf", p: "Durante el sueño el cerebro se apaga por completo.", c: false, e: "El cerebro sigue muy activo: ordena recuerdos, limpia desechos y en la fase REM está casi tan activo como despierto.", lec: "3-6" },
    { t: "om", p: "¿Qué sustancia del cerebro bloquea la cafeína?", o: ["La adenosina", "La insulina", "La hemoglobina", "La vitamina C"], c: 0, e: "La cafeína ocupa los receptores de adenosina, la sustancia que acumula «presión de sueño».", lec: "8-2" },
    { t: "mito", p: "«Comer grasa siempre engorda y hay que eliminarla de la dieta.»", c: false, e: "Es un mito: las grasas son necesarias (hormonas, membranas, vitaminas A, D, E y K). Importa el tipo y la cantidad.", lec: "7-2" },
    { t: "om", p: "¿Cuántas horas de sueño se recomiendan para un adolescente de 13 a 18 años?", o: ["8 a 10 horas", "5 a 6 horas", "6 a 7 horas", "12 a 14 horas"], c: 0, e: "La recomendación para adolescentes es de 8 a 10 horas por noche.", lec: "3-8" },
    { t: "om", p: "¿Qué hormona sube con el estrés y prepara al cuerpo para «luchar o huir»?", o: ["La adrenalina", "La melatonina", "La insulina", "La hormona del crecimiento"], c: 0, e: "La adrenalina (y luego el cortisol) aceleran el corazón y liberan energía rápida.", lec: "10-2" },
    { t: "vf", p: "La fibra de las frutas, verduras y legumbres alimenta a las bacterias buenas del intestino.", c: true, e: "Correcto: la microbiota fermenta la fibra y produce sustancias que cuidan el intestino.", lec: "7-3" },
    { t: "om", p: "¿Cuántos minutos de actividad física al día recomienda la OMS para niños y adolescentes?", o: ["60 minutos en promedio", "10 minutos", "3 horas", "Ninguno si comen bien"], c: 0, e: "La OMS recomienda un promedio de 60 minutos diarios de actividad moderada a intensa entre los 5 y los 17 años.", lec: "9-6" },
    { t: "om", p: "Un refresco de 600 mL suele tener unos 60 g de azúcar. ¿Cuántas cucharaditas son aproximadamente?", o: ["15", "3", "40", "1"], c: 0, e: "60 g ÷ 4 g por cucharadita ≈ 15 cucharaditas.", lec: "6-5" },
    { t: "om", p: "¿Qué sistema del cuerpo lleva el oxígeno a todas las células?", o: ["El circulatorio", "El óseo", "El digestivo", "El tegumentario"], c: 0, e: "El corazón bombea sangre que lleva oxígeno a cada célula.", lec: "2-4" }
  ],
  lecciones: [
    {
      id: "0-1", e: true, t: "Bienvenida: un viaje por tu cuerpo", d: "Ubicar los 6 niveles, las rutas y cómo se mide el progreso.", min: 15,
      preg: "¿Alguna vez te has preguntado por qué te da sueño a la misma hora cada noche, por qué un refresco te da energía y luego te deja cansado, o por qué el corazón te late fuerte antes de un examen?",
      obj: ["Describir los seis niveles del curso y lo que aprenderás en cada uno.", "Elegir una ruta de aprendizaje según tus intereses.", "Explicar cómo se registra tu progreso."],
      txt: `Tu cuerpo es la máquina más complicada que vas a manejar en tu vida, y nadie te dio el manual. Este curso es ese manual, escrito en lenguaje sencillo y pensado para usarlo en la vida diaria: en la escuela, en el trabajo, en casa, en una fiesta o antes de un examen.

## El mapa del curso
| Nivel | Tema | Qué aprenderás |
|---|---|---|
| 0 | Bienvenida | Cómo usar la web y qué significa que sea educación general |
| 1 | El cuerpo por dentro | Células, órganos y los sistemas que trabajan juntos |
| 2 | El sueño | Por qué dormimos, las fases del sueño y cómo dormir mejor |
| 3 | Energía, alimentación y estimulantes | Metabolismo, ATP, calorías, azúcar, nutrientes, agua y cafeína |
| 4 | Movimiento y mente | Ejercicio, estrés, ansiedad y emociones |
| 5 | Hábitos | Rutinas diarias y tu plan personal de 30 días |

En total son 12 módulos y 92 lecciones, unas 61 horas si haces todas las actividades.

## Cómo es cada lección
Cada lección empieza con una **pregunta de la vida diaria**, te dice qué vas a poder hacer al terminar (**objetivos**), lo explica paso a paso y cierra con una **idea clave**. Después vienen ejemplos cotidianos, una **actividad práctica** segura, mitos frecuentes, errores comunes, cuándo consultar a un profesional, ejercicios con solución y un **mini-quiz de 5 preguntas**.

## Las rutas
No tienes que seguir un orden fijo. Puedes tomar la **ruta completa**, la **exprés** (solo lecciones ★) o una ruta temática: «Duermo mal», «Siempre cansado», «Comer mejor» o «Estrés y ánimo». Elige la tuya en el [mapa del curso](#/curso).

## Tu progreso
Una lección queda completada cuando llegas al final y respondes su mini-quiz. Cada módulo tiene un quiz que se aprueba con el 70 % y te da una insignia. Al final hay una evaluación de 40 preguntas y un certificado. Todo se guarda en tu navegador.`,
      idea: { t: "Entender cómo funciona tu cuerpo te ayuda a tomar mejores decisiones cada día, pero no reemplaza la atención de un profesional de la salud.", ev: "solida" },
      vida: "- Si solo quieres dormir mejor, empieza por la ruta «Duermo mal».\n- Si estudias o trabajas muchas horas y te sientes sin energía, prueba «Siempre cansado».\n- Si quieres comer mejor sin hacer dietas raras, ve a «Comer mejor».",
      act: { t: "Elige tu ruta", seg: "verde", pasos: ["Abre el [mapa del curso](#/curso).", "Lee la descripción de cada ruta.", "Escribe en un papel las tres cosas que más te gustaría mejorar de tu salud.", "Elige la ruta que mejor encaje con esas tres cosas."], obs: "No hay ruta equivocada: puedes cambiarla cuando quieras." },
      mitos: [["Para entender el cuerpo hay que estudiar medicina.", "Los conceptos básicos (sueño, energía, nutrientes, estrés) se pueden entender con explicaciones sencillas y ejemplos."]],
      err: ["Querer leer todo en un día: rinde más estudiar 20–40 minutos al día.", "Saltarse las actividades: es ahí donde se aprende de verdad."],
      ejer: [["¿Cuántos niveles y módulos tiene el curso?", "6 niveles (0 a 5) y 12 módulos (M0 a M11)."], ["¿Qué necesitas para que una lección se marque como completada?", "Llegar al final de la lección y responder su mini-quiz (o marcarla a mano)."]],
      quiz: [
        { t: "om", p: "¿Qué nivel del curso trata el sueño?", o: ["Nivel 2", "Nivel 1", "Nivel 4", "Nivel 5"], c: 0, e: "El Nivel 2 (M3 y M4) está dedicado al sueño." },
        { t: "om", p: "¿Con qué porcentaje se aprueba el quiz de un módulo?", o: ["70 %", "50 %", "100 %", "30 %"], c: 0, e: "Los quizzes de módulo se aprueban con el 70 %; la evaluación final con el 75 %." },
        { t: "vf", p: "Es obligatorio estudiar los módulos en orden.", c: false, e: "El curso tiene modo libre: puedes estudiar en el orden que quieras." },
        { t: "om", p: "¿Qué ruta conviene si tu problema principal es el cansancio?", o: ["Siempre cansado", "Comer mejor", "Estrés y ánimo", "Ninguna"], c: 0, e: "«Siempre cansado» reúne los módulos de sueño, energía, azúcar y cafeína." },
        { t: "om", p: "¿Dónde se guarda tu progreso?", o: ["En tu navegador, en este dispositivo", "En un servidor de internet", "En tu correo", "No se guarda"], c: 0, e: "Se guarda en tu navegador (localStorage). Puedes exportarlo en «Mi progreso»." }
      ],
      res: ["El curso tiene 6 niveles, 12 módulos y 92 lecciones (unas 61 h).", "Cada lección sigue la misma plantilla y termina con un mini-quiz.", "Hay rutas completa, exprés y temáticas.", "Los quizzes de módulo dan insignias; la evaluación final da un certificado.", "El progreso se guarda en tu navegador."]
    },
    {
      id: "0-2", t: "Cómo estudiar con esta web", d: "Usar buscador, progreso, quizzes, modo oscuro y herramientas.", min: 15,
      preg: "Si a las 11 de la noche quieres saber rápido qué hace la cafeína, ¿cómo lo encuentras sin leer todo el curso?",
      obj: ["Usar el buscador para encontrar lecciones, términos y mitos.", "Usar las simulaciones, calculadoras y herramientas personales.", "Cambiar entre modo claro y oscuro y exportar tu progreso."],
      txt: `## El buscador
Arriba está el buscador. Escribe una palabra y verás sugerencias al momento: lecciones, términos del glosario, mitos, simulaciones y calculadoras. Entiende palabras sin acento, tolera un error de escritura y reconoce sinónimos regionales: si escribes «gaseosa» encontrará «refresco», y «zumo» encontrará «jugo». La tecla «/» te lleva directo al buscador.

## Herramientas
En [Herramientas](#/herramientas) hay tres tipos:
- **Simulaciones**: modelos que puedes mover, como el hipnograma de una noche o la cafeína en sangre.
- **Calculadoras**: dan una **estimación general** (por ejemplo, a qué hora acostarte según los ciclos de sueño). Siempre explican cómo calculan.
- **Herramientas personales**: tu diario de sueño, tu registro de estrés o tu plan de 30 días. Lo que escribes se queda solo en tu navegador.

## Modo claro y oscuro
El botón ☾/☀ cambia el tema. De noche, el modo oscuro molesta menos a la vista (aunque lo que más ayuda al sueño es dejar la pantalla un rato antes de dormir; lo verás en la lección 4.4).

## Progreso y copia de seguridad
En [Mi progreso](#/progreso) ves barras de avance por módulo y del curso completo, tus insignias y tus quizzes. Si cambias de celular o computadora, exporta tu progreso a un archivo y luego impórtalo.

## En el celular
La barra de abajo te da acceso rápido a Inicio, Curso, Buscar, Herramientas y Progreso. El menú ☰ muestra todas las secciones.`,
      idea: { t: "Usar el buscador, las simulaciones y las herramientas personales convierte la lectura en práctica, que es donde se aprende.", ev: "probable" },
      vida: "- Antes de dormir: busca «cafeína» y abre la simulación para ver cuánto queda en tu cuerpo.\n- En el súper: abre el lector de etiquetas desde el celular.",
      act: { t: "Recorrido de 5 minutos", seg: "verde", pasos: ["Escribe «zumo» en el buscador y mira qué encuentra.", "Abre la simulación [Hipnograma de una noche](#/simulacion/S3) y mueve la hora de dormir.", "Cambia a modo oscuro y vuelve al claro.", "Abre [Mi progreso](#/progreso)."], obs: "Fíjate en que el buscador reconoce sinónimos." },
      err: ["Tomar el resultado de una calculadora como una indicación médica: son estimaciones generales.", "Borrar los datos del navegador sin exportar antes el progreso."],
      ejer: [["¿Qué tecla te lleva al buscador?", "La tecla «/»."], ["¿Por qué las calculadoras dicen «estimación general»?", "Porque usan fórmulas promedio; cada persona es distinta y no sustituyen una valoración profesional."]],
      quiz: [
        { t: "vf", p: "El buscador encuentra «refresco» aunque escribas «gaseosa».", c: true, e: "Reconoce sinónimos regionales como gaseosa, soda y refresco." },
        { t: "om", p: "¿Dónde se guarda lo que escribes en el diario de sueño?", o: ["Solo en tu navegador", "En la nube del curso", "Se envía a un médico", "En redes sociales"], c: 0, e: "Todo se guarda localmente en tu navegador." },
        { t: "om", p: "¿Qué debes hacer antes de cambiar de dispositivo para no perder el progreso?", o: ["Exportarlo a un archivo", "Nada", "Borrar el navegador", "Cambiar a modo oscuro"], c: 0, e: "Exporta el progreso en «Mi progreso» y luego impórtalo en el otro dispositivo." },
        { t: "om", p: "Una calculadora del curso te da…", o: ["Una estimación general con su explicación", "Un diagnóstico", "Una receta médica", "Una dosis personal de medicamentos"], c: 0, e: "Las calculadoras son educativas: estimaciones generales." },
        { t: "vf", p: "El modo oscuro elimina por completo el efecto de las pantallas en el sueño.", c: false, e: "Ayuda un poco, pero el contenido estimulante y las notificaciones también quitan sueño." }
      ],
      res: ["El buscador entiende acentos, errores y sinónimos.", "Hay simulaciones, calculadoras y herramientas personales.", "Las calculadoras dan estimaciones generales, no indicaciones.", "Puedes cambiar el tema y exportar tu progreso.", "En el celular usa la barra inferior y el menú ☰."]
    },
    {
      id: "0-3", e: true, t: "Educación, no consejo médico", d: "Distinguir información general de consejo médico; reconocer señales de alarma y saber a quién acudir.", min: 20,
      preg: "Si te duele el pecho al subir las escaleras, ¿deberías buscar la respuesta en este curso o llamar a alguien?",
      obj: ["Explicar la diferencia entre información general y consejo médico.", "Reconocer señales de alarma que requieren atención urgente.", "Saber cuándo y con quién consultar."],
      txt: `## Qué es este curso y qué no es
Este curso es **educación general**: explica cómo funciona el cuerpo de una persona promedio y qué dice la ciencia sobre hábitos saludables. **No es consejo médico.** Un profesional de la salud te examina a ti, conoce tu historia, tus medicamentos y tus análisis, y por eso puede decir qué te conviene. Un curso no puede hacer eso.

> **Regla del curso:** usa lo que aprendas para entender y cuidarte mejor, no para diagnosticarte ni para cambiar un tratamiento. Ante cualquier problema de salud, consulta a un profesional de la salud.

## Señales de alarma: emergencia ahora
!> Llama al número de emergencias (911 en gran parte de América, 112 en Europa) o ve a urgencias si tú u otra persona tienen:
!> dolor fuerte u opresión en el pecho, sobre todo si se extiende al brazo, cuello o mandíbula · falta de aire intensa · desmayo · confusión repentina, cara caída, brazo débil o dificultad para hablar · sangrado que no para · reacción alérgica con hinchazón de cara o garganta · pensamientos de hacerte daño o de quitarte la vida.

## Cuándo pedir cita (sin urgencia)
- Un síntoma que dura más de 2–3 semanas o empeora (cansancio, insomnio, tristeza, dolor).
- Cambios de peso grandes sin buscarlos.
- Ronquidos fuertes con pausas en la respiración y mucho sueño de día.
- Ansiedad o tristeza que no te deja estudiar, trabajar o convivir.

En cada lección encontrarás un recuadro **«Cuándo consultar»** con señales específicas del tema, y la página [Cuándo ir al médico](#/cuando-consultar) las reúne todas.

## Cómo leer información de salud
1. **¿Quién lo dice?** Organismos como la OMS o sociedades médicas son más fiables que un video viral.
2. **¿Vende algo?** Desconfía si la información termina en un producto «milagroso».
3. **¿Promete demasiado?** «Cura todo», «sin esfuerzo» o «en 3 días» son señales de alerta.
4. **¿Qué tan fuerte es la evidencia?** En este curso cada idea clave lleva 🟢, 🟡 o ⚪.`,
      idea: { t: "Este curso explica; un profesional de la salud diagnostica y trata. Ante señales de alarma, la respuesta no está en internet: llama a emergencias.", ev: "solida" },
      vida: "- Tu amigo se siente mareado y con dolor en el pecho tras una bebida energética: no esperes, pide ayuda.\n- Llevas un mes durmiendo mal: este curso te da ideas, pero vale la pena comentarlo con un profesional.",
      act: { t: "Tu tarjeta de emergencia", seg: "verde", pasos: ["Busca el número de emergencias de tu país y guárdalo en tu celular.", "Anota el nombre y teléfono de tu centro de salud más cercano.", "Escribe tus alergias y medicamentos (si tienes) en una nota del celular.", "Llena [Mi punto de partida](#/herramienta/H0)."], obs: "Tener esto listo ahorra minutos valiosos en una emergencia." },
      mitos: [["Si lo leí en internet y suena científico, es cierto.", "Mucha información de salud en internet es incompleta o vende algo. Revisa quién la publica y qué evidencia tiene."]],
      err: ["Esperar a que «se pase» un dolor de pecho intenso.", "Dejar un medicamento recetado porque leíste algo en internet sin consultar.", "Pensar que pedir ayuda por ansiedad o tristeza es exagerar."],
      consultar: "Si tienes dudas sobre si algo es urgente, es mejor llamar: el personal de emergencias puede orientarte por teléfono.",
      ejer: [["Menciona tres señales de alarma que requieren llamar a emergencias.", "Por ejemplo: dolor fuerte en el pecho, falta de aire intensa, desmayo, cara caída o dificultad para hablar, pensamientos de hacerse daño."], ["¿Por qué un curso no puede darte un diagnóstico?", "Porque no te examina ni conoce tu historia, medicamentos o análisis; solo da información general."]],
      quiz: [
        { t: "om", p: "Este curso es…", o: ["Educación general, no consejo médico", "Un diagnóstico personal", "Un tratamiento", "Una receta"], c: 0, e: "Es educación general: ante problemas de salud, consulta a un profesional." },
        { t: "om", p: "¿Cuál de estas es una señal de emergencia?", o: ["Dolor fuerte en el pecho que se extiende al brazo", "Un poco de sueño después de comer", "Sed después de correr", "Bostezar de noche"], c: 0, e: "El dolor de pecho intenso puede ser un infarto: llama a emergencias." },
        { t: "vf", p: "Tener pensamientos de hacerte daño es motivo para pedir ayuda de inmediato.", c: true, e: "Sí. Habla con alguien de confianza y llama a emergencias o a una línea de ayuda." },
        { t: "om", p: "¿Qué frase es una señal de alerta en un anuncio de salud?", o: ["«Cura todo en 3 días sin esfuerzo»", "«Consulta a tu médico»", "«Según la OMS…»", "«Los resultados varían»"], c: 0, e: "Promesas exageradas suelen indicar información poco fiable." },
        { t: "om", p: "Un síntoma que dura más de 2–3 semanas o empeora…", o: ["Es motivo para pedir una cita", "Siempre se quita solo", "Se trata con lo que diga un video", "No importa"], c: 0, e: "Los síntomas persistentes merecen una valoración profesional." }
      ],
      res: ["El curso es educación general, no consejo médico.", "Ante señales de alarma, llama al 911 o al 112.", "Los síntomas que duran semanas merecen una consulta.", "Revisa quién publica la información y si vende algo.", "Cada idea clave indica su nivel de evidencia."]
    }
  ]
});
