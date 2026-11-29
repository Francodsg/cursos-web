# Plan 11: curso web «Cómo funciona el cuerpo humano: sueño, energía y salud»

> Documento de planificación. **Solo en español** (interfaz, textos, quizzes, comentarios del código y mensajes).
> Sesión verificada: modelo `claude-opus-5-5`, esfuerzo **medio** (sin cambios).
> Estado: **pendiente de aprobación**. No se ha creado ni modificado ningún archivo del repositorio.

---

## 0. Contexto y decisiones

El repositorio `Francodsg/cursos-web` tiene 10 sitios en `sitios/` y un catálogo en `LEEME.md` y `README.md` (idénticos: tabla «Carpeta | Sitio | Estado» + lista de planes en `planes/`). El modelo más reciente y completo es **sitios/como-funciona-la-electricidad/** (plan en `planes/plan-7-electricidad.md`): página única con rutas `#/…`, datos en `datos/modulo-XX.js` registrados con una función, `js/` separado por responsabilidad (app, progreso, buscador, quizzes, calculadoras, simulaciones), carpeta `pruebas/` con pruebas de datos, idioma y navegador. **Este curso seguirá esa misma estructura y convenciones**, adaptadas a salud.

| Tema | Decisión |
|---|---|
| Público | Hispanohablantes desde 13–14 años, sin conocimientos previos de biología. |
| Nivel científico | Divulgación rigurosa: cada «idea clave» lleva nivel de evidencia (🟢 sólida · 🟡 probable · ⚪ en estudio) como en «Hablar sin miedo». |
| **Aviso médico** | Visible siempre: franja en el encabezado de cada lección, pie de página, ventana de bienvenida que se acepta la primera vez, lección 0.3 y página «Acerca». Texto: «Este curso es educación general y no sustituye el consejo médico. Ante cualquier problema de salud, consulta a un profesional de la salud». Cada lección sensible (sueño, energía baja, cafeína, ejercicio, ansiedad) termina con «Cuándo consultar». |
| Sin diagnósticos ni dosis personales | Las herramientas dan **estimaciones generales** con aviso; nunca dicen «tienes X». No se recomiendan suplementos ni medicamentos. |
| Temas delicados | Peso y comida sin culpa ni conteo obsesivo; no se publica IMC como juicio; trastornos de la conducta alimentaria y crisis emocionales remiten a ayuda profesional. Página «Pedir ayuda» con números de emergencia (911 / 112) y la indicación de buscar la línea de salud mental de su país. |
| Unidades | Sistema métrico, coma decimal (1,5 L), kcal y kJ, mg de cafeína, g de azúcar (y cucharaditas de 4 g). |
| Sinónimos regionales | refresco/gaseosa/soda, jugo/zumo, frijol/judía/poroto, siesta, mate; el buscador los reconoce. |
| Fuentes | Organismos de referencia (OMS, sociedades de sueño y de cardiología, agencias de seguridad alimentaria) citados por nombre en cada lección y en la página «Fuentes». |
| Texto de lecciones | **Texto completo en cada lección** (como electricidad). |

---

## 1. Estructura general

### 1.1 Niveles y módulos

| Nivel | Nombre | Módulos | Lecciones | Duración |
|---|---|---|---|---|
| 0 | Bienvenida | M0 | 3 | 1 h 05 min |
| 1 | El cuerpo por dentro | M1–M2 | 17 | 11 h 15 min |
| 2 | El sueño | M3–M4 | 16 | 10 h 45 min |
| 3 | Energía, alimentación y estimulantes | M5–M8 | 31 | 20 h 45 min |
| 4 | Movimiento y mente | M9–M10 | 17 | 11 h 10 min |
| 5 | Hábitos para la vida diaria | M11 | 8 | 6 h 05 min |
| **Total** | | **12 módulos** | **92 lecciones** | **61 h 05 min** |

Las duraciones incluyen lectura, actividad, ejercicios y mini-quiz de cada lección, más el quiz de cada módulo y la evaluación final.

### 1.2 Plantilla fija de cada lección
1. **Pregunta inicial** de la vida diaria («¿Por qué después de comer pan dulce me da sueño?»).
2. **Objetivos de aprendizaje** (2–3, medibles: «podrás explicar…», «podrás identificar…»).
3. **Explicación** con diagramas SVG y analogías.
4. **Idea clave** con nivel de evidencia.
5. **En la vida diaria**: 2–3 ejemplos cotidianos (escuela, trabajo, casa, fiestas, exámenes).
6. **Actividad práctica** (observación, registro, experimento seguro con el propio cuerpo, herramienta o simulación).
7. **Mitos y realidades** (1–2).
8. **Errores frecuentes**.
9. **Cuándo consultar** (en lecciones de salud).
10. **Ejercicios** (3–5) con solución desplegable.
11. **Mini-quiz de 5 preguntas** con retroalimentación inmediata y explicación.
12. **Resumen** en 5 puntos y enlace a la siguiente lección.

### 1.3 Actividades seguras con el propio cuerpo
Solo actividades sin riesgo: tomarse el pulso, contar respiraciones, diario de sueño, leer etiquetas, registrar agua o cafeína, caminar, estiramientos suaves, respiración guiada. Marcadas 🟢 (sin riesgo) o 🟡 (con precaución: ejercicio con esfuerzo; «si tienes una condición de salud, consulta antes»). No hay ayunos, privación de sueño ni retos extremos.

### 1.4 Rutas
- **Completa:** M0 → M11.
- **Exprés (≈ 22 h):** lecciones ★.
- **Temáticas:** «Duermo mal» (M3, M4, M8, M11) · «Siempre cansado» (M4, M5, M6, M8) · «Comer mejor» (M5, M6, M7) · «Estrés y ánimo» (M9, M10, M11).
- **Modo libre:** sin bloqueos.

---

## 2. Contenido por módulo

### NIVEL 0 · Bienvenida

#### M0. Bienvenida y cómo usar el curso — 1 h 05 min
**Objetivo:** conocer el curso y sus herramientas y entender el alcance del aviso médico.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 0.1 ★ | Bienvenida: un viaje por tu cuerpo | Ubicar los 6 niveles, las rutas y cómo se mide el progreso. | 15 |
| 0.2 | Cómo estudiar con esta web | Usar buscador, progreso, quizzes, modo oscuro y herramientas. | 15 |
| 0.3 ★ | Educación, no consejo médico | Distinguir información general de consejo médico; reconocer señales de alarma (dolor de pecho, falta de aire, desmayo, pensamientos de hacerse daño) y saber a quién acudir. | 20 |

- **Actividad:** «Mi punto de partida»: autoevaluación de sueño, energía, comida, movimiento y estrés (escala 1–5), que se guarda para compararla al final.
- **Evaluación:** quiz diagnóstico de 10 preguntas sin calificación (15 min).

### NIVEL 1 · El cuerpo por dentro

#### M1. De la célula a los sistemas — 4 h 30 min
**Objetivo:** explicar cómo se organiza el cuerpo (célula → tejido → órgano → sistema), qué es la homeostasis y cómo funcionan el sistema óseo, el muscular y la piel.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 1.1 | Tu cuerpo, una ciudad de 30 billones de células | Describir el cuerpo como un sistema de «barrios» que cooperan. | 30 |
| 1.2 ★ | La célula: la unidad de la vida | Nombrar membrana, núcleo, ADN y mitocondria y su función. | 40 |
| 1.3 ★ | Tejidos, órganos y sistemas | Clasificar los 4 tipos de tejido y relacionar órganos con su sistema. | 30 |
| 1.4 ★ | Homeostasis: el termostato del cuerpo | Explicar la retroalimentación negativa con temperatura, agua y glucosa. | 40 |
| 1.5 | El sistema óseo | Explicar sostén, protección, médula ósea y por qué el hueso se renueva. | 35 |
| 1.6 ★ | El sistema muscular | Distinguir músculo esquelético, liso y cardiaco; cómo se contrae una fibra. | 40 |
| 1.7 | La piel: el órgano más grande | Explicar barrera, sudor, temperatura y vitamina D. | 30 |

- **Vida diaria:** por qué sudas al correr y tiritas al salir de la alberca; por qué se te «duerme» una pierna.
- **Actividades:** S1 Mapa interactivo del cuerpo; S2 Termostato de la homeostasis; contar huesos y articulaciones de la mano.
- **Evaluación:** quiz de módulo de 15 preguntas (25 min, 70 %).

#### M2. Los sistemas en acción y cómo trabajan juntos — 6 h 45 min
**Objetivo:** explicar la función de los sistemas nervioso, endocrino, circulatorio, respiratorio, digestivo, excretor, inmunitario y reproductor, y cómo cooperan.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 2.1 ★ | Sistema nervioso: neuronas y señales | Describir neurona, sinapsis y neurotransmisor; reflejo vs acción voluntaria. | 40 |
| 2.2 ★ | El cerebro: regiones y funciones | Ubicar corteza, hipotálamo, tronco y cerebelo y sus tareas. | 40 |
| 2.3 ★ | Sistema endocrino: hormonas mensajeras | Explicar qué es una hormona y las glándulas principales (incluye sistema reproductor y pubertad). | 40 |
| 2.4 ★ | Sistema circulatorio: corazón y vasos | Seguir el recorrido de la sangre; pulso y presión arterial. | 40 |
| 2.5 | La sangre | Distinguir glóbulos rojos, blancos, plaquetas y plasma; anemia como idea. | 30 |
| 2.6 ★ | Sistema respiratorio | Explicar el intercambio de oxígeno y CO₂ en los alvéolos. | 35 |
| 2.7 ★ | Sistema digestivo: del bocado a la célula | Seguir la comida de la boca al intestino; enzimas y absorción. | 40 |
| 2.8 | Los filtros: riñones, hígado y sistema urinario | Explicar cómo se limpian la sangre y se eliminan desechos («detox» real vs mito). | 35 |
| 2.9 ★ | Sistema inmunitario y linfático | Distinguir defensa innata y adaptativa; vacunas, fiebre e inflamación. | 40 |
| 2.10 ★ | Todo junto: un día en la vida de tu cuerpo | Integrar los sistemas en una escena: correr para alcanzar el autobús. | 35 |

- **Vida diaria:** por qué te late el corazón antes de un examen; qué pasa al resfriarte; por qué al comer mucho te da sueño.
- **Actividades:** 🟢 tomarse el pulso en reposo y tras 20 sentadillas; 🟢 contar respiraciones por minuto; S1 con vista «sistemas conectados».
- **Evaluación:** quiz de 20 preguntas (30 min) + **examen de Nivel 1** (opcional, 20 preguntas).

### NIVEL 2 · El sueño

#### M3. Por qué y cómo dormimos — 5 h 20 min
**Objetivo:** explicar las funciones del sueño, el ritmo circadiano, la presión de sueño y las fases del sueño.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 3.1 ★ | ¿Por qué dormimos? | Resumir las funciones del sueño: restauración, memoria, limpieza cerebral, hormonas. | 35 |
| 3.2 ★ | El reloj biológico: ritmo circadiano | Explicar el núcleo supraquiasmático y el papel de la luz. | 40 |
| 3.3 ★ | Adenosina y melatonina: los dos interruptores | Explicar el modelo de dos procesos (presión de sueño + reloj). | 40 |
| 3.4 ★ | Las fases del sueño: N1, N2, N3 y REM | Describir qué pasa en cerebro, músculos y respiración en cada fase. | 40 |
| 3.5 | Ciclos de 90 minutos y el hipnograma | Leer un hipnograma de una noche e identificar ciclos. | 35 |
| 3.6 ★ | Qué hace el cuerpo mientras duermes | Explicar hormona del crecimiento, sistema glinfático, reparación e inmunidad. | 40 |
| 3.7 | Los sueños y el sueño REM | Explicar qué se sabe (y qué no) de los sueños y las pesadillas. | 30 |
| 3.8 ★ | Cuánto dormir según la edad y cronotipos | Usar las recomendaciones por edad; por qué los adolescentes se duermen tarde. | 35 |

- **Vida diaria:** despertar en medio de un ciclo y sentirse peor; por qué el lunes cuesta tanto («jet lag social»).
- **Actividades:** S3 Hipnograma de una noche; S4 Reloj circadiano y presión de sueño; C1 Calculadora de hora para dormir por ciclos.
- **Evaluación:** quiz de 15 preguntas (25 min).

#### M4. Falta de sueño y cómo dormir mejor — 5 h 25 min
**Objetivo:** describir los efectos de dormir poco, reconocer trastornos que requieren consulta y aplicar higiene del sueño.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 4.1 ★ | Qué pasa si no duermes | Describir efectos tras 1 noche, 1 semana y la deuda de sueño. | 40 |
| 4.2 ★ | Sueño, memoria, atención y emociones | Explicar por qué desvelarse antes de un examen es contraproducente. | 35 |
| 4.3 | Sueño, apetito, corazón e inmunidad | Relacionar dormir poco con grelina/leptina, presión arterial y resfriados. | 35 |
| 4.4 ★ | Pantallas, luz y sueño | Explicar luz, estimulación y notificaciones; qué funciona de verdad. | 35 |
| 4.5 ★ | Trastornos frecuentes y cuándo consultar | Reconocer señales de insomnio, apnea, piernas inquietas y somnolencia excesiva. | 40 |
| 4.6 ★ | Higiene del sueño: ambiente y rutina | Aplicar horario regular, oscuridad, temperatura, ritual de 30 min. | 40 |
| 4.7 | Siestas, turnos, viajes y desvelos | Usar siestas cortas y estrategias para turnos nocturnos y jet lag. | 35 |
| 4.8 ★ | Taller: diario de sueño de 7 días | Registrar, analizar y crear un plan de sueño personal. | 40 |

- **Vida diaria:** maratón de series, estudiar de madrugada, el bebé que despierta a la familia, el trabajador de turno nocturno.
- **Actividades:** H1 Diario de sueño (7 días, con gráfica); C8 Deuda de sueño semanal; lista de revisión del dormitorio.
- **Evaluación:** quiz de 15 preguntas (25 min) + examen de Nivel 2 (opcional).

### NIVEL 3 · Energía, alimentación y estimulantes

#### M5. Energía y metabolismo — 5 h 25 min
**Objetivo:** explicar de dónde sale la energía del cuerpo, qué son las calorías, el ATP y el metabolismo, y causas comunes de cansancio.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 5.1 | De la luz del sol a tu plato | Seguir la energía desde la fotosíntesis hasta tus músculos. | 30 |
| 5.2 ★ | Qué es una caloría | Definir kcal y kJ; cuánta energía aportan carbohidratos, proteínas y grasas (4/4/9). | 35 |
| 5.3 ★ | ATP: la moneda de energía | Explicar cómo el ATP guarda y libera energía en la célula. | 40 |
| 5.4 ★ | Respiración celular y mitocondrias | Describir glucólisis, ciclo de Krebs y cadena respiratoria sin fórmulas complejas. | 40 |
| 5.5 | Tres sistemas de energía | Distinguir fosfocreatina, sistema anaeróbico (lactato) y aeróbico con ejemplos deportivos. | 40 |
| 5.6 ★ | Metabolismo: cuánta energía gastas | Explicar metabolismo basal, efecto térmico y actividad; estimar el gasto diario. | 40 |
| 5.7 | Hormonas del metabolismo | Explicar insulina, glucagón, tiroides y cortisol. | 35 |
| 5.8 ★ | ¿Por qué me siento sin energía? | Revisar causas comunes (sueño, comida, agua, sedentarismo, estrés) y señales para el médico (anemia, tiroides). | 40 |

- **Vida diaria:** por qué te cansas en la clase de después del almuerzo; «metabolismo lento» como mito parcial.
- **Actividades:** C2 Gasto energético estimado (con aviso); S5 Sistemas de energía en una carrera de 100 m vs 5 km; registro de energía por horas durante un día.
- **Evaluación:** quiz de 15 preguntas (25 min).

#### M6. Carbohidratos y azúcar — 4 h 40 min
**Objetivo:** explicar qué hace el azúcar en el cuerpo, los picos de glucosa y cómo reducir el azúcar añadido.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 6.1 ★ | Los nutrientes: macro y micro | Clasificar los nutrientes y su función. | 30 |
| 6.2 ★ | Carbohidratos: almidón, azúcares y fibra | Distinguir simples y complejos; integrales vs refinados. | 35 |
| 6.3 ★ | El viaje de la glucosa | Seguir el azúcar del intestino a la sangre, la célula, el hígado y la grasa. | 40 |
| 6.4 ★ | Picos de glucosa, insulina y el «bajón» | Explicar por qué un refresco da energía rápida y luego cansancio. | 40 |
| 6.5 ★ | Azúcar añadido y bebidas azucaradas | Aplicar la recomendación de la OMS (< 10 %, ideal < 5 %) y convertir gramos en cucharaditas. | 40 |
| 6.6 | El exceso de azúcar a largo plazo | Relacionar azúcar con caries, hígado graso y diabetes tipo 2 sin alarmismo. | 35 |
| 6.7 | Comidas que dan energía estable | Combinar carbohidrato + proteína + fibra; índice glucémico como guía. | 35 |

- **Vida diaria:** desayuno de pan dulce vs huevo con tortilla/pan integral; cuánta azúcar tiene un refresco de 600 mL.
- **Actividades:** S6 Glucosa en sangre según la comida; C5 Azúcar en bebidas; 🟢 «auditoría» de azúcar de la despensa.
- **Evaluación:** quiz de 15 preguntas (25 min).

#### M7. Proteínas, grasas, fibra, vitaminas e hidratación — 6 h 05 min
**Objetivo:** explicar la función de cada nutriente y comer mejor sin dietas extremas.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 7.1 ★ | Proteínas | Explicar aminoácidos, fuentes animales y vegetales y cuánta se necesita. | 40 |
| 7.2 ★ | Grasas: tipos y mitos | Distinguir insaturadas, saturadas y trans; por qué la grasa no es «el enemigo». | 40 |
| 7.3 ★ | Fibra y microbiota | Explicar cómo la fibra alimenta a las bacterias intestinales. | 35 |
| 7.4 | Vitaminas | Relacionar las vitaminas principales con su función y alimentos. | 40 |
| 7.5 | Minerales: hierro, calcio, sodio y potasio | Explicar su papel; exceso de sal y presión arterial. | 35 |
| 7.6 ★ | Agua e hidratación | Explicar cuánta agua se necesita, señales de deshidratación y bebidas. | 35 |
| 7.7 | Ultraprocesados y etiquetas | Leer una etiqueta nutrimental y sellos de advertencia. | 35 |
| 7.8 ★ | El plato saludable | Armar platos equilibrados con alimentos locales y económicos. | 40 |
| 7.9 ★ | Dietas extremas y mitos | Explicar por qué las dietas extremas fallan (efecto rebote) y cómo cambiar poco a poco. | 35 |

- **Vida diaria:** la lonchera escolar, comer en la calle, fiestas, presupuesto ajustado.
- **Actividades:** C3 Agua diaria aproximada; C6 Lector de etiquetas guiado; H2 Constructor de plato; 🟢 color de la orina como indicador.
- **Evaluación:** quiz de 20 preguntas (30 min).

#### M8. Cafeína y estimulantes — 4 h 35 min
**Objetivo:** explicar cómo actúa la cafeína, por qué da energía y luego cansancio, y usar estimulantes con criterio.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 8.1 | Qué es la cafeína y dónde está | Identificar fuentes: café, té, mate, cola, chocolate, bebidas energéticas, medicamentos. | 30 |
| 8.2 ★ | Cómo funciona: bloquear la adenosina | Explicar el mecanismo con el «modelo de la cerradura». | 40 |
| 8.3 ★ | Energía y luego cansancio | Explicar vida media (~5 h), rebote de adenosina y efecto en el sueño. | 40 |
| 8.4 | Café, té y mate | Comparar contenido de cafeína y otras sustancias (L-teanina, antioxidantes). | 30 |
| 8.5 ★ | Bebidas energéticas | Analizar su contenido (cafeína + azúcar) y riesgos, especialmente en adolescentes y con alcohol. | 35 |
| 8.6 ★ | Tolerancia, dependencia y abstinencia | Reconocer dolor de cabeza y cansancio por abstinencia; cómo reducir poco a poco. | 35 |
| 8.7 | Otros estimulantes y límites | Explicar nicotina y estimulantes sin receta (por qué no); límites orientativos (adultos ≤ 400 mg/día, adolescentes mucho menos, embarazo). | 40 |

- **Vida diaria:** el café de las 5 p. m. y el insomnio; la lata energética antes del examen.
- **Actividades:** S7 Cafeína en sangre a lo largo del día; C4 Contador de cafeína del día; 🟢 experimento personal: sin cafeína después de las 2 p. m. durante 5 días y anotar el sueño.
- **Evaluación:** quiz de 15 preguntas (25 min) + examen de Nivel 3 (opcional).

### NIVEL 4 · Movimiento y mente

#### M9. Ejercicio — 5 h 20 min
**Objetivo:** explicar qué hace el ejercicio en corazón, músculos, huesos, cerebro y sueño, y empezar a moverse de forma segura.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 9.1 ★ | Qué le pasa al cuerpo cuando te mueves | Describir los cambios inmediatos: pulso, respiración, temperatura, energía. | 35 |
| 9.2 ★ | Corazón y pulmones: ejercicio aeróbico | Explicar cómo se adapta el corazón; zonas de frecuencia cardiaca. | 40 |
| 9.3 ★ | Músculos y huesos: fuerza | Explicar hipertrofia, recuperación y salud ósea. | 40 |
| 9.4 | Ejercicio y cerebro | Explicar endorfinas, BDNF, ánimo, memoria y concentración. | 35 |
| 9.5 | Ejercicio y sueño | Relacionar actividad, horario y calidad del sueño. | 30 |
| 9.6 ★ | Cuánto ejercicio se recomienda | Aplicar las recomendaciones de la OMS por edad (60 min/día jóvenes; 150–300 min/semana adultos). | 35 |
| 9.7 ★ | Empezar sin lesionarse | Aplicar calentamiento, progresión del 10 %, técnica, descanso; dolor vs molestia. | 40 |
| 9.8 ★ | Taller: tu rutina de inicio de 4 semanas | Diseñar una rutina realista sin gimnasio. | 40 |

- **Vida diaria:** subir escaleras, ir caminando a la escuela, bailar, jugar fútbol con amigos.
- **Actividades:** C7 Zonas de frecuencia cardiaca; 🟡 prueba de la conversación al caminar rápido; H3 Generador de rutina de 4 semanas con temporizador.
- **Evaluación:** quiz de 15 preguntas (25 min).

#### M10. Estrés y salud mental — 5 h 50 min
**Objetivo:** explicar qué es el estrés y qué hace en el cuerpo, distinguir ansiedad normal de la que requiere ayuda y practicar técnicas sencillas.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 10.1 ★ | Qué es el estrés | Distinguir estrés agudo útil del crónico. | 30 |
| 10.2 ★ | Lucha o huida: adrenalina y cortisol | Explicar el eje hipotálamo–hipófisis–suprarrenal y los síntomas físicos. | 40 |
| 10.3 ★ | Estrés crónico y el cuerpo | Relacionar estrés con sueño, digestión, inmunidad y corazón. | 40 |
| 10.4 ★ | Ansiedad: normal y cuándo pedir ayuda | Reconocer señales de ansiedad que interfieren con la vida y ataques de pánico. | 40 |
| 10.5 | Emociones: qué son y para qué sirven | Nombrar emociones y su función; el cuerpo en cada emoción. | 35 |
| 10.6 ★ | Respiración y relajación | Practicar respiración lenta (exhalación larga), relajación muscular progresiva y anclaje 5-4-3-2-1. | 40 |
| 10.7 | Pensamientos y preocupaciones | Aplicar la técnica de preguntar al pensamiento y resolución de problemas en 5 pasos. | 35 |
| 10.8 | Conexión social, naturaleza y descanso mental | Explicar por qué las relaciones y el tiempo al aire libre protegen. | 30 |
| 10.9 ★ | Pedir ayuda | Saber con quién hablar, cómo pedir ayuda y qué hacer en una crisis. | 30 |

- **Vida diaria:** exámenes, problemas familiares, redes sociales, presión del trabajo.
- **Actividades:** S8 Respiración guiada con temporizador animado; S9 Lucha o huida (qué órganos se activan); H4 Registro de estrés y ánimo (no diagnóstico).
- **Evaluación:** quiz de 20 preguntas (30 min) + examen de Nivel 4 (opcional).

### NIVEL 5 · Hábitos para la vida diaria

#### M11. Hábitos saludables y plan de 30 días — 6 h 05 min
**Objetivo:** aplicar la ciencia de los hábitos para construir rutinas de sueño, alimentación, movimiento, descanso y pantallas, y crear un plan personal de 30 días.

| # | Lección | Objetivo de aprendizaje | Min |
|---|---|---|---|
| 11.1 ★ | Cómo se forma un hábito | Explicar señal–rutina–recompensa, hábitos pequeños y apilar hábitos. | 35 |
| 11.2 ★ | Tu rutina de sueño | Diseñar horario fijo y ritual de desconexión. | 35 |
| 11.3 ★ | Tu rutina de alimentación | Planear desayunos, colaciones y agua sin dietas extremas. | 35 |
| 11.4 | Movimiento diario y menos tiempo sentado | Integrar pausas activas y pasos. | 30 |
| 11.5 ★ | Pantallas y descanso digital | Crear reglas propias: horario, notificaciones, cuarto sin celular. | 35 |
| 11.6 | Descanso, pausas y ocio | Distinguir descanso real de «scroll»; pausas en estudio y trabajo. | 30 |
| 11.7 ★ | Diseña tu plan de 30 días | Elegir 3 hábitos, metas por semana y obstáculos previstos. | 45 |
| 11.8 ★ | Seguimiento, recaídas y revisión | Medir avance, recuperarse de un mal día y comparar con «Mi punto de partida». | 35 |

- **Actividades:** H5 **Plan de 30 días** (calendario con casillas diarias, racha, notas y gráfica semanal, guardado en el navegador e imprimible); comparación antes/después con la autoevaluación de M0.
- **Evaluación:** quiz de 15 preguntas (25 min) + **evaluación final** de 40 preguntas de todo el curso (60 min, aprobada con 75 %) + **certificado** imprimible.

### 2.1 Resumen de duraciones

| Módulo | Lecciones | Min lecciones | Quiz / examen | Total |
|---|---|---|---|---|
| M0 | 3 | 50 | 15 | 1 h 05 |
| M1 | 7 | 245 | 25 | 4 h 30 |
| M2 | 10 | 375 | 30 | 6 h 45 |
| M3 | 8 | 295 | 25 | 5 h 20 |
| M4 | 8 | 300 | 25 | 5 h 25 |
| M5 | 8 | 300 | 25 | 5 h 25 |
| M6 | 7 | 255 | 25 | 4 h 40 |
| M7 | 9 | 335 | 30 | 6 h 05 |
| M8 | 7 | 250 | 25 | 4 h 35 |
| M9 | 8 | 295 | 25 | 5 h 20 |
| M10 | 9 | 320 | 30 | 5 h 50 |
| M11 | 8 | 280 | 25 + 60 (final) | 6 h 05 |
| **Total** | **92** | **3 300** | **365** | **61 h 05 min** |

### 2.2 Evaluaciones
- **Mini-quiz por lección:** 5 preguntas (92 × 5 = 460 preguntas), retroalimentación inmediata con explicación.
- **Quiz por módulo:** 15–20 preguntas al azar de un banco de 25–30 por módulo; 70 % para aprobar; reintentos ilimitados con orden nuevo.
- **Exámenes de nivel** (opcionales): 20 preguntas.
- **Evaluación final:** 40 preguntas (todas las áreas, con casos de la vida diaria), 75 %, certificado.
- **Tipos de pregunta:** opción múltiple, verdadero/falso, «mito o realidad», ordenar pasos (p. ej., el viaje de la glucosa), relacionar (órgano ↔ sistema), señalar en el diagrama del cuerpo y caso práctico.

### 2.3 Simulaciones e interactivos (9)
S1 Mapa interactivo del cuerpo (SVG; clic en cada sistema) · S2 Termostato de la homeostasis · S3 Hipnograma de una noche (cambia hora de dormir, cafeína, alcohol, pantallas) · S4 Reloj circadiano y presión de sueño · S5 Sistemas de energía según el ejercicio · S6 Glucosa en sangre según la comida · S7 Cafeína en sangre (vida media) · S8 Respiración guiada · S9 Lucha o huida.

### 2.4 Calculadoras (8) — siempre con aviso «estimación general»
C1 Hora para dormir/despertar por ciclos · C2 Gasto energético estimado · C3 Agua diaria aproximada · C4 Contador de cafeína · C5 Azúcar en bebidas (g → cucharaditas y % del límite) · C6 Lector de etiquetas · C7 Zonas de frecuencia cardiaca · C8 Deuda de sueño semanal.

### 2.5 Herramientas personales (5)
H1 Diario de sueño · H2 Constructor de plato · H3 Rutina de 4 semanas · H4 Registro de estrés y ánimo · H5 Plan de 30 días.

### 2.6 Secciones extra
Glosario (~130 términos) · Mitos y realidades (~40) · «Cuándo ir al médico» (señales de alarma por tema) · «Pedir ayuda» · Fuentes · Acerca del curso (con el aviso completo).

---

## 3. Funciones de la web
HTML + CSS + JavaScript sin frameworks ni CDN; funciona con doble clic en `index.html` y en GitHub Pages. Rutas con `#/…`. Todos los textos de la interfaz en `datos/interfaz.js`; código y comentarios en español.

- **Buscador de lecciones y temas:** índice en memoria (títulos, objetivos, texto, glosario, mitos, herramientas); minúsculas, sin acentos, sin palabras vacías; sinónimos regionales; prefijos y tolerancia a 1 error; sugerencias en vivo y página de resultados con filtros por módulo y tipo; tecla `/`.
- **Progreso (localStorage):** clave `cuerpo-humano-progreso-v1` con versión; guardado automático; `try/catch` con modo en memoria y aviso; lección completada al terminar el mini-quiz (o a mano); **barra de progreso por módulo y del curso** en inicio, índice del curso y cabecera de cada módulo; panel «Mi progreso» con quizzes aprobados, insignias (~12) y herramientas; exportar/importar/reiniciar. Los diarios y el plan de 30 días se guardan en claves propias.
- **Quizzes interactivos:** motor común; retroalimentación inmediata (correcta/incorrecta + explicación + enlace a la lección); resultados con repaso de errores; certificado imprimible.
- **Responsive:** móvil primero, cortes 600/960 px, menú desplegable, barra inferior (Inicio, Curso, Buscar, Herramientas, Progreso), tablas con desplazamiento interno, botones ≥ 44 px, SVG escalables, hoja de impresión.
- **Modo claro y oscuro:** variables en `:root`, `prefers-color-scheme` + `data-theme`, script en `<head>` sin destello (clave `cuerpo-humano-tema`), SVG con `currentColor`.
- **Accesibilidad:** `lang="es"`, saltar al contenido, teclado, `aria-live` en quizzes, contraste AA, `prefers-reduced-motion` (la respiración guiada tiene versión sin animación).
- **Aviso médico:** franja fija en lecciones, pie de página, ventana de primera visita y página «Acerca».

## 4. Estructura de archivos (nueva carpeta)

```
sitios/como-funciona-el-cuerpo-humano/
├── index.html · estilos.css · LEEME.md · icono.svg
├── js/ app.js · progreso.js · buscador.js · quizzes.js · calculadoras.js · herramientas.js · sim-cuerpo.js · sim-sueno.js · sim-energia.js
├── datos/ interfaz.js · curso.js · modulo-00.js … modulo-11.js · glosario.js · mitos.js · examen-final.js
└── pruebas/ cargar.js · pruebas-datos.js · pruebas-calculos.js · revisar-idioma.js · pruebas-navegador.js
```

Formato de datos igual que electricidad: `registrarModulo({ id, n, nivel, titulo, objetivo, quizMin, quizN, actividades, ejemplos, extra:[…banco…], lecciones:[{ id, t, d, min, preg, obj, txt, idea, vida, act, mitos, err, consultar, ejer, quiz }] })`.

Otros archivos del repositorio:
- `planes/plan-7-cuerpo-humano.md` (este plan, marcado como aprobado y construido).
- `LEEME.md` y `README.md`: nueva fila «11. Cómo funciona el cuerpo humano: sueño, energía y salud» y entrada en «Planes», sin tocar las demás filas.

## 5. Pruebas antes de subir
1. `node pruebas/pruebas-datos.js`: 12 módulos, 92 lecciones, 5 preguntas por mini-quiz, bancos de módulo completos, 40 preguntas finales, suma de duraciones = 61 h 05 min, enlaces internos válidos, todas las lecciones con objetivos, vida diaria, actividad y resumen, y aviso «Cuándo consultar» donde corresponde.
2. `node pruebas/pruebas-calculos.js`: casos de control de las 8 calculadoras y casos límite (vacíos, negativos, coma decimal).
3. `node pruebas/revisar-idioma.js`: sin palabras en inglés en datos, interfaz y comentarios (lista blanca de términos científicos aceptados como ATP, REM, ADN).
4. `node pruebas/pruebas-navegador.js` (Playwright con el Chromium preinstalado): todas las rutas sin errores de consola; móvil 390×844 y PC 1366×768 sin desplazamiento horizontal; tema claro/oscuro; progreso persiste al recargar; buscador; un quiz completo; calculadoras y herramientas.

## 6. Fases de construcción
1. Base de la web (HTML, CSS, app, progreso, buscador, quizzes, aviso médico), M0 y pruebas.
2. Nivel 1 (M1–M2) + S1–S2.
3. Nivel 2 (M3–M4) + S3–S4, C1, C8, H1.
4. Nivel 3 (M5–M8) + S5–S7, C2–C6, H2.
5. Niveles 4 y 5 (M9–M11) + S8–S9, C7, H3–H5, glosario, mitos, examen final y certificado.
6. Pruebas completas, revisión manual y publicación.

Se hará un commit por fase en la rama de trabajo.

## 7. Publicación y fusión a `main`
1. `git fetch origin main` y crear la rama de trabajo desde `origin/main` actualizado. Rama: **`claude/magical-brown-74ksxr`** (la asignada a esta sesión; cumple el papel de «rama nueva»). Si prefieres el nombre `cuerpo-humano`, dímelo al aprobar y la uso.
2. Commits por fase; `git push -u origin <rama>`.
3. Actualizar `LEEME.md` y `README.md` (fila 11 + plan).
4. Crear el pull request a `main` con la herramienta de GitHub (título y descripción en español).
5. Si hay conflicto en `LEEME.md`/`README.md`: `git merge origin/main` en la rama, resolver **conservando las filas de TODOS los cursos** (las 10 existentes + la nueva, sin borrar nada), comprobar que ambos archivos quedan iguales, commit «Fusionar main en la rama cuerpo humano (conflicto LEEME.md resuelto conservando todas las filas)» y push.
6. Fusionar el PR a `main`.
7. Verificar en GitHub (lectura de `main`) que existen `sitios/como-funciona-el-cuerpo-humano/index.html`, la carpeta `datos/`, y que `LEEME.md` en `main` contiene las 11 filas.

## 8. Verificación final
- Las 4 pruebas pasan sin errores.
- Abrir `index.html` con Playwright, recorrer inicio → lección → mini-quiz → quiz de módulo → progreso, en móvil y PC, modo claro y oscuro; capturas de comprobación.
- Revisar que el aviso médico aparece en inicio, lecciones, pie y «Acerca».
- Pendiente recomendado (se anotará en el catálogo): revisión por un profesional de la salud.
