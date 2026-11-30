// M24. Proyecto final y examen
registrarModulo({
  id: "m24", n: 24, nivel: 6, t: "Proyecto final y examen", quizMin: 60, quizN: 50,
  obj: "Integrar lo aprendido en un proyecto práctico y aprobar el examen final.",
  acts: ["Resolver los 10 casos integradores de la lección 24.1.", "Elegir y completar al menos uno de los [tres proyectos finales](#/proyectos) con su rúbrica.", "Presentar el [examen final](#/examen) de 50 preguntas.", "Imprimir tu [certificado del curso](#/certificado/final)."],
  sims: [], calcs: ["C10", "C11", "C15"],
  eval: "Examen final de 50 preguntas tomadas al azar de todo el curso (60 min). Se aprueba con el 75 %. Además, entrega al menos uno de los tres proyectos y autoevalúalo con su rúbrica (se aprueba con el 70 % de los puntos). Al aprobar el examen obtienes el certificado del curso.",
  extra: [],
  lecciones: [
    {
      id: "24.1", t: "Repaso integral: el carro como sistema", min: 40,
      d: "Mapa de todos los sistemas y cómo una falla en uno afecta a los demás; 10 casos integradores.",
      preg: "Una banda rota puede encender un testigo de batería, sobrecalentar el motor y endurecer la dirección. ¿Puedes ver el carro completo como un solo sistema?",
      obj: ["Relacionar los sistemas del carro entre sí.", "Seguir la cadena de efectos de una falla.", "Resolver casos que combinan varios módulos."],
      txt: `{{dia:carro-sistemas|Los sistemas del carro trabajan juntos: toca cada uno para repasarlo.}}

## El mapa completo
- **Energía:** combustible (o batería de alto voltaje) → **motor** (M3–M5) → **tren motriz**: embrague o convertidor, **transmisión**, diferencial y flechas (M9–M10) → **llantas** (M13) → movimiento.
- **Control:** sensores → **ECU** → actuadores: inyección, encendido, turbo, transmisión (M6).
- **Soporte:** **lubricación** y **refrigeración** (M7), **admisión y escape** (M5, M8).
- **Chasis:** **frenos** (M11), **suspensión y dirección** (M12), **llantas** (M13).
- **Eléctrico:** batería, alternador, arranque, fusibles y módulos (M14), **luces y seguridad** (M15).
- **Tú:** mantenimiento (M18), diagnóstico (M19), manejo seguro (M20).

## Cadenas de efectos
Casi ninguna falla se queda en un solo sistema:
- **Banda de accesorios rota** → alternador sin girar (testigo de batería, M14) + bomba de agua parada (sobrecalentamiento, M7) + bomba de dirección parada (volante duro, M12).
- **Termostato abierto** → motor frío → la ECU enriquece la mezcla → más consumo (M19) y calefacción débil.
- **Sensor de oxígeno o MAF sucio** → mezcla incorrecta → humo negro o jaloneos → catalizador dañado (M8).
- **Llantas bajas** → más consumo, peor frenado, desgaste en los hombros, riesgo de reventón (M13, M20).
- **Batería débil** → voltaje bajo → fallas raras en módulos, dirección eléctrica que falla, start-stop inactivo (M14).
- **Fuga de aceite sobre el escape** → humo y olor → riesgo de incendio (M19, M20).

## Diez casos integradores
Resuelve cada uno con el método de la lección [19.1](#/leccion/19.1) antes de leer la pista.
1. **Testigo de batería + aguja de temperatura subiendo + volante duro.** Pista: un solo elemento mueve a los tres (lección [18.10](#/leccion/18.10)).
2. **Consumo alto, calefacción tibia, aguja baja en invierno.** Pista: lección [7.4](#/leccion/7.4).
3. **Check Engine parpadeando y temblor al subir, tras cargar en una gasolinera nueva.** Pista: fallos de encendido; ¿combustible o encendido? (lecciones [19.7](#/leccion/19.7) y [4.3](#/leccion/4.3)).
4. **Pedal de freno que baja poco a poco y nivel del depósito más bajo cada semana.** Pista: no manejes (lección [11.2](#/leccion/11.2)).
5. **Zumbido que crece con la velocidad y aumenta en curvas a la izquierda.** Pista: lección [19.3](#/leccion/19.3).
6. **Clic-clic-clic al arrancar en las mañanas frías y start-stop inactivo.** Pista: lección [18.8](#/leccion/18.8).
7. **Humo blanco espeso con olor dulce después de un sobrecalentamiento.** Pista: lección [19.5](#/leccion/19.5).
8. **Volante que vibra solo entre 90 y 110 km/h después de cambiar llantas.** Pista: lección [13.6](#/leccion/13.6).
9. **Automática que patina en caliente entre 2.ª y 3.ª y ATF oscuro con olor a quemado.** Pista: lección [10.10](#/leccion/10.10).
10. **Híbrido que no arranca con el testigo READY apagado y la batería de 12 V a 11,8 V.** Pista: la batería de 12 V también importa en un híbrido (lección [16.7](#/leccion/16.7)).

## Antes del examen
Repasa los resúmenes de cada lección, los [testigos](#/testigos), las [fallas resueltas](#/fallas) y la [hoja de fórmulas](#/formulas). El examen toma preguntas de **todo** el curso.`,
      asi: `Elige tres de los diez casos y escribe para cada uno: el síntoma, las preguntas que harías, la causa más probable, cómo la confirmarías y si es urgente. Después compara con las lecciones de las pistas.`,
      ej: `**Un caso real, varios sistemas.** El carro de Verónica tiene tres síntomas a la vez: testigo de batería, aguja de temperatura subiendo y la dirección dura. Ella podría pensar en tres averías distintas, pero recuerda el mapa: los tres dependen de la **banda de accesorios**. Se orilla, apaga el motor, confirma que la banda se rompió y pide una grúa. Una sola pieza explicaba todo; seguir manejando habría sobrecalentado el motor.`,
      prac: { s:"v", t:"Resuelve los casos integradores", tiempo:"40 min", h:"Libreta, las lecciones de las pistas, las [fichas de fallas](#/fallas).", pasos:["Lee cada caso y escribe tu hipótesis antes de ver la pista.", "Aplica el método: preguntas, aislar, prueba, confirmación.", "Compara con la lección de la pista.", "Marca los temas que necesitas repasar antes del examen."], obs:"Resolviste al menos 8 de los 10 casos y tienes tu lista de repaso." },
      mitos: ["«Cada síntoma es una avería distinta.» A menudo una sola falla produce varios síntomas.", "«Para el examen basta con memorizar.» Muchas preguntas son casos que se resuelven razonando.", "«Los sistemas del carro funcionan por separado.» Están conectados y se afectan entre sí."],
      taller: `Cuando varios síntomas aparecen a la vez, cuéntaselos todos al mecánico: juntos apuntan a la causa común.`,
      res: ["El carro es un sistema: energía, control, soporte, chasis y eléctrico.", "Una falla suele producir efectos en varios sistemas.", "La banda de accesorios, el termostato y la batería son ejemplos de efectos en cadena.", "Resuelve los casos con el método de diagnóstico.", "Repasa resúmenes, testigos, fallas y fórmulas antes del examen."],
      q: [
        { t:"om", p:"Testigo de batería, temperatura subiendo y volante duro a la vez. ¿Causa común probable?", o:["Banda de accesorios rota", "Tres fallas distintas", "Llanta baja", "Aceite viejo"], c:0, e:"La banda mueve alternador, bomba de agua y dirección." },
        { t:"om", p:"Un termostato trabado abierto produce…", o:["Motor frío, más consumo y calefacción débil", "Sobrecalentamiento", "Frenos duros", "Llantas bajas"], c:0, e:"La ECU enriquece la mezcla." },
        { t:"vf", p:"Las llantas bajas afectan el consumo, el frenado y el desgaste.", c:true, e:"Y aumentan el riesgo de reventón." },
        { t:"om", p:"¿Qué sistema conecta sensores y actuadores del motor?", o:["La ECU", "El radiador", "Las llantas", "El escape"], c:0, e:"Es el cerebro del motor." },
        { t:"om", p:"Un híbrido no enciende y la batería de 12 V está a 11,8 V. ¿Qué revisas?", o:["La batería de 12 V", "La batería de alto voltaje primero", "El aceite", "Las llantas"], c:0, e:"La de 12 V enciende los sistemas." }
      ]
    },
    {
      id: "24.2", t: "Proyecto A: plan de mantenimiento de tu carro", min: 60,
      d: "Ficha completa en «Mi garaje», calendario de 2 años, kit de herramientas y presupuesto.",
      preg: "¿Puedes convertir todo lo aprendido en un plan concreto para que tu carro dure muchos años con el menor gasto?",
      obj: ["Crear la ficha completa de un carro.", "Hacer un calendario de mantenimiento de 2 años.", "Armar un kit de herramientas y un presupuesto."],
      txt: `Este proyecto convierte el curso en un plan práctico para **tu** carro (o el de alguien de tu familia). Abre la página del [Proyecto A](#/proyectos/mantenimiento) para escribir tu entrega y autoevaluarte con la rúbrica.

## Qué entregar
### 1. La ficha del carro
En [Mi garaje](#/garaje) y en tu entrega:
- Marca, modelo, año, versión, **VIN** (decodificado con la [calculadora C16](#/calculadora/C16)), motor, transmisión, tracción.
- Kilometraje actual y **tipo de uso** (normal o severo, lección [18.1](#/leccion/18.1)).
- **Líquidos** con su especificación exacta: aceite (viscosidad y norma), refrigerante, frenos (DOT), transmisión, dirección (lección [18.3](#/leccion/18.3)).
- **Filtros**, **bujías**, **plumas**, **focos** y **batería** con sus referencias.
- **Llantas:** medida, índices, presión recomendada, fecha DOT.
- Historial de servicios conocido.

### 2. El calendario de 2 años
Usa la [calculadora C11](#/calculadora/C11) y el plan del manual:
- Qué servicios tocan, a qué **kilometraje** o **fecha**, lo que ocurra primero.
- La **revisión semanal** (lección [18.2](#/leccion/18.2)) como hábito.
- Servicios por **tiempo** (líquido de frenos, batería, llantas por edad).
- Si hay **banda de tiempo**, cuándo toca.

### 3. Hazlo tú o taller
Para cada tarea del calendario, decide si la harás tú (🟢 o 🟡 con las herramientas y la seguridad de M17) o en el taller (🔴), con base en la página [Hazlo tú / Taller](#/hazlo-tu).

### 4. El kit de herramientas
Lista las herramientas que necesitas para tus tareas (lección [17.1](#/leccion/17.1)) y el **kit de emergencia** (lección [20.1](#/leccion/20.1)), marcando las que ya tienes y las que comprarás.

### 5. El presupuesto
- Costo de cada servicio (piezas y mano de obra).
- Total por año y **cantidad mensual** a apartar (lección [18.12](#/leccion/18.12)).
- Costo total de propiedad con la [calculadora C10](#/calculadora/C10), opcional.

## Cómo se evalúa
La rúbrica valora: la **ficha** completa y correcta; el **calendario** con km y fechas; la **decisión** hazlo tú/taller con razones de seguridad; el **kit**; y el **presupuesto**. Se aprueba con el **70 %** de los puntos.`,
      asi: `Empieza hoy por lo más sencillo: registra tu carro en [Mi garaje](#/garaje) con su kilometraje y anota los líquidos de los tapones de los depósitos. Después abre la página del proyecto y escribe la ficha.`,
      ej: `**El plan de Sandra.** Sandra hace el proyecto con su compacto de 7 años y 95 000 km. Descubre en el manual que la banda de tiempo toca a los 100 000 km o 6 años, ¡y nunca se había cambiado! La incluye en el calendario como prioridad, decide hacer ella misma los filtros, las plumas y la revisión semanal, y dejar al taller la banda y el líquido de frenos. Calcula que debe apartar una cantidad mensual modesta. Un año después, no ha tenido ni una sorpresa.`,
      prac: { s:"v", t:"Completa el Proyecto A", tiempo:"2–3 horas", h:"Manual del carro, [Mi garaje](#/garaje), calculadoras C10, C11 y C16, la página del [Proyecto A](#/proyectos/mantenimiento).", pasos:["Completa la ficha del carro en Mi garaje.", "Arma el calendario de 2 años con la calculadora C11.", "Decide hazlo tú o taller para cada tarea.", "Lista el kit de herramientas y de emergencia.", "Calcula el presupuesto anual y mensual.", "Autoevalúate con la rúbrica."], obs:"Tu proyecto obtiene al menos el 70 % en la rúbrica.", calc:"C11" },
      mitos: ["«Un plan de mantenimiento es solo para carros nuevos.» Los usados lo necesitan aún más.", "«No hace falta presupuesto: pago cuando falla.» Las sorpresas salen más caras.", "«El taller se acuerda por mí.» Tú eres el responsable de tu carro."],
      taller: `Lleva tu calendario al taller de confianza y pide su opinión: puede advertirte de fallas típicas de tu modelo que convenga vigilar.`,
      res: ["Ficha completa con VIN, líquidos, filtros, llantas e historial.", "Calendario de 2 años por km y tiempo.", "Decisión hazlo tú o taller con base en la seguridad.", "Kit de herramientas y de emergencia.", "Presupuesto anual y cantidad mensual a apartar."],
      q: [
        { t:"om", p:"¿Qué calculadora ayuda a armar el calendario de mantenimiento?", o:["C11", "C1", "C7", "C14"], c:0, e:"Plan de mantenimiento personal." },
        { t:"om", p:"¿Qué información de los líquidos incluye la ficha?", o:["La especificación exacta de cada uno", "Solo el color", "Solo la marca", "Nada"], c:0, e:"Viscosidad, norma, DOT, tipo." },
        { t:"vf", p:"El calendario debe incluir servicios por tiempo, no solo por kilometraje.", c:true, e:"Lo que ocurra primero." },
        { t:"om", p:"¿Con qué base decides qué hacer tú y qué el taller?", o:["Seguridad, herramientas y saber comprobar el resultado", "El precio solamente", "Lo que diga un video", "Al azar"], c:0, e:"Ante la duda, taller." },
        { t:"om", p:"¿Con qué porcentaje de la rúbrica se aprueba el proyecto?", o:["70 %", "10 %", "100 %", "30 %"], c:0, e:"Autoevalúate con honestidad." }
      ]
    },
    {
      id: "24.3", t: "Proyecto B: informe de revisión de un carro usado", min: 60,
      d: "Revisión con la lista de 80 puntos, decisión de comprar o no, y oferta justificada.",
      preg: "Si mañana tuvieras que comprar un carro usado, ¿podrías revisarlo y decidir con datos en lugar de corazonadas?",
      obj: ["Revisar un carro usado de forma completa y ordenada.", "Tomar una decisión de compra justificada.", "Preparar una oferta basada en hallazgos y precio de mercado."],
      txt: `Este proyecto aplica todo el módulo 21 a un carro **real** (de un familiar, un amigo, un lote o un anuncio) o, si no tienes acceso a uno, a los carros de la [simulación S18](#/simulacion/S18). Abre la página del [Proyecto B](#/proyectos/usado) para escribir tu entrega y autoevaluarte.

## Qué entregar
### 1. El carro y su contexto
Modelo, año, versión, kilometraje, precio pedido. Tus **necesidades** y presupuesto (lección [21.1](#/leccion/21.1)): ¿este carro las cumple?

### 2. La investigación previa
- **Fallas conocidas** del modelo y año, y llamados a revisión (lección [21.2](#/leccion/21.2)).
- **Rango de precios** de mercado con al menos 10 anuncios comparables.

### 3. La revisión con la lista de 80 puntos
Usa la [lista de carro usado](#/listas/usado) e incluye en tu informe:
- **Documentos** y VIN (lección [21.3](#/leccion/21.3)).
- **Exterior** (lección [21.4](#/leccion/21.4)).
- **Motor en frío** (lección [21.5](#/leccion/21.5)).
- **Interior y electrónica** (lección [21.6](#/leccion/21.6)).
- **Prueba de manejo** (lección [21.7](#/leccion/21.7)).
- **Escaneo** OBD-II si es posible (lección [21.8](#/leccion/21.8)).
- **Señales de fraude** (lección [21.9](#/leccion/21.9)).
Para cada hallazgo: qué es, qué tan grave es y cuánto costaría repararlo. Agrega **fotos** si puedes.
**Seguridad:** no te metas bajo el carro si no está sobre torres o rampas; la prueba de manejo, con seguro y licencia.

### 4. La decisión
- **Comprar**, **comprar negociando** o **no comprar**, con razones.
- Qué revisaría un **mecánico** en la inspección profesional.

### 5. La oferta
Si decides comprar: precio de mercado, menos el costo de lo que hay que reparar, con tu **primera oferta** y tu **precio máximo** (lección [21.10](#/leccion/21.10)). Incluye los datos del **contrato** y el plan de los primeros servicios.

## Cómo se evalúa
La rúbrica valora: la **investigación** previa; la **revisión** completa con la lista; la **valoración** de cada hallazgo (gravedad y costo); la **decisión** justificada; y la **oferta** con números. Se aprueba con el **70 %**.`,
      asi: `Elige el carro para tu proyecto (real o de la simulación) e imprime la [lista de 80 puntos](#/listas/usado). Si es real, pide al dueño que no lo encienda antes de que llegues.`,
      ej: `**El informe de Daniel.** Daniel revisa con su papá un sedán que quieren comprar. Su informe encuentra: papeles en regla, un golpe reparado en la defensa trasera (bien hecho), llantas de 7 años, pastillas al 30 % y un leve consumo de aceite. Con el precio de mercado y el costo de llantas y pastillas, propone una oferta un 8 % menor que el precio pedido y una inspección profesional. El vendedor acepta un 6 %. Su rúbrica: 14 de 15 puntos.`,
      prac: { s:"v", t:"Completa el Proyecto B", tiempo:"3–4 horas", h:"La [lista de 80 puntos](#/listas/usado), lámpara, imán envuelto en un trapo, medidor de dibujo, escáner (opcional), la página del [Proyecto B](#/proyectos/usado) o la [simulación S18](#/simulacion/S18).", seg:"No te metas bajo el carro si no está sobre torres o rampas. Prueba de manejo solo con seguro y licencia.", pasos:["Define necesidades y presupuesto.", "Investiga fallas del modelo y precio de mercado.", "Revisa el carro con la lista de 80 puntos.", "Valora cada hallazgo con su gravedad y costo.", "Decide y, si compras, prepara la oferta con números.", "Autoevalúate con la rúbrica."], obs:"Tu informe obtiene al menos el 70 % en la rúbrica.", sim:"S18" },
      mitos: ["«Una revisión rápida es suficiente.» La lista de 80 puntos evita olvidos caros.", "«Si me gusta, lo compro.» La decisión se justifica con datos.", "«Negociar es regatear sin razones.» Se negocia con hallazgos y precios."],
      taller: `Incluye en tu informe la inspección profesional: es la última barrera antes de comprar.`,
      res: ["Define tus necesidades y presupuesto.", "Investiga fallas y precio de mercado.", "Revisa con la lista de 80 puntos y valora cada hallazgo.", "Decide con razones: comprar, negociar o no comprar.", "Haz una oferta con precio de mercado menos reparaciones."],
      q: [
        { t:"om", p:"¿Con qué lista se revisa el carro en el proyecto B?", o:["La de 80 puntos para carro usado", "La de 60 puntos de pickup", "La semanal", "Ninguna"], c:0, e:"Cubre documentos, exterior, motor, interior, manejo y escaneo." },
        { t:"om", p:"¿Cómo se calcula la oferta?", o:["Precio de mercado menos el costo de las reparaciones", "Lo que pida el vendedor", "La mitad siempre", "Al azar"], c:0, e:"Con tu primera oferta y tu máximo." },
        { t:"vf", p:"Cada hallazgo se valora por su gravedad y su costo.", c:true, e:"Así la decisión es objetiva." },
        { t:"om", p:"¿Qué puedes usar si no tienes acceso a un carro real?", o:["La simulación S18", "Nada", "Un juego de carreras", "Una foto cualquiera"], c:0, e:"Tiene tres carros con fallas ocultas." },
        { t:"om", p:"¿Qué haces antes de cerrar la compra, según el informe?", o:["Una inspección profesional", "Nada", "Pagar un anticipo", "Firmar sin leer"], c:0, e:"Es la última barrera." }
      ]
    },
    {
      id: "24.4", t: "Proyecto C: plan de restauración o modificación", min: 60,
      d: "Objetivo, etapas, presupuesto con C15 o C10, riesgos y legalidad.",
      preg: "Si tuvieras que presentar tu proyecto soñado a alguien que lo va a financiar, ¿lo convencerías con un plan sólido?",
      obj: ["Definir un objetivo claro para una restauración o modificación.", "Planear las etapas con presupuesto y calendario.", "Analizar los riesgos, la seguridad y la legalidad."],
      txt: `Este proyecto aplica los módulos 22 y 23. Puedes elegir **una modificación** (un carro de calle más capaz, una 4x4 para terreno, un sistema de audio) o **una restauración** (una pickup clásica u otro clásico). Abre la página del [Proyecto C](#/proyectos/restauracion) para escribir tu entrega y autoevaluarte.

## Qué entregar
### 1. El vehículo y el objetivo
- El vehículo de partida y su **estado** actual (evaluado con la [ficha de 60 puntos](#/listas/pickup) si es una pickup clásica, o con una revisión general).
- Un **objetivo medible** (lección [22.10](#/leccion/22.10)) o el **estilo** de la restauración (original, restomod, pro-touring o de trabajo, lección [23.3](#/leccion/23.3)).

### 2. Las etapas
- Lista ordenada de etapas con el **orden correcto**: mantenimiento y seguridad primero; en modificaciones, llantas → frenos → suspensión → potencia; en restauraciones, estructura antes que pintura, empaques antes que tapicería.
- Qué harás **tú** y qué encargarás a **profesionales**, con las razones de seguridad (soldadura, pintura 2K, alto voltaje y sistemas de seguridad son 🔴).

### 3. El presupuesto y el calendario
- Presupuesto por etapa con la [calculadora C15](#/calculadora/C15) (restauración) o con tus cotizaciones (modificación), con **imprevistos** del 20–30 %.
- Si comparas opciones (por ejemplo, convertir contra comprar uno de fábrica), usa la [calculadora C10](#/calculadora/C10).
- Calendario realista con tus horas disponibles.

### 4. Riesgos, seguridad y legalidad
- **Riesgos técnicos:** qué puede salir mal en cada etapa y cómo lo evitarás.
- **Seguridad** en el taller: equipo de protección, torres, ventilación, extintor (M17).
- **Legalidad:** reglamento de tu país (escape, altura, luces, polarizado, cambio de motor, placas de antiguo), **seguro** y **garantía** (lecciones [22.1](#/leccion/22.1) y [23.12](#/leccion/23.12)).

### 5. Cómo medirás el éxito
Dinamómetro, cronómetro, consumo, una prueba en terreno, el dictamen de un club, o la satisfacción de terminar cada etapa a tiempo y en presupuesto.

## Cómo se evalúa
La rúbrica valora: el **objetivo** claro; el **orden** de las etapas; el **presupuesto** con imprevistos; la **seguridad y legalidad**; y la **forma de medir** el resultado. Se aprueba con el **70 %**.`,
      asi: `Elige el vehículo y escribe en una frase el objetivo o el estilo. Luego haz una lista rápida de 5–8 etapas en orden y marca cuáles harías tú y cuáles un profesional.`,
      ej: `**El plan de Ricardo.** Ricardo plantea un restomod de una C10 de 1978 para usarla los fines de semana. Su plan: etapa 1, frenos de disco con doble circuito, dirección y llantas (seguridad primero); etapa 2, encendido electrónico y arnés nuevo; etapa 3, interior con aislamiento y empaques; etapa 4, lámina y pintura en un taller con cabina. Presupuesta con C15 y un 30 % de imprevistos, revisa los requisitos de placas de su estado y elige un seguro de valor convenido. Su rúbrica: 13 de 15.`,
      prac: { s:"v", t:"Completa el Proyecto C", tiempo:"3 horas", h:"Las calculadoras C10 y C15, la [ficha de 60 puntos](#/listas/pickup) (si aplica), el reglamento de tu país, la página del [Proyecto C](#/proyectos/restauracion).", pasos:["Elige el vehículo y define el objetivo o el estilo.", "Ordena las etapas y decide qué harás tú y qué encargarás.", "Presupuesta cada etapa con imprevistos y haz el calendario.", "Analiza riesgos, seguridad y legalidad.", "Define cómo medirás el éxito.", "Autoevalúate con la rúbrica."], obs:"Tu plan obtiene al menos el 70 % en la rúbrica.", calc:"C15" },
      mitos: ["«Un proyecto se planea sobre la marcha.» Sin plan, se abandona o se encarece.", "«La legalidad se revisa al final.» Puede cambiar decisiones desde el principio.", "«Los imprevistos no existen si planeo bien.» Siempre aparecen: presupuéstalos."],
      taller: `Presenta tu plan a un taller especializado antes de empezar: te ayudará a ajustar costos y tiempos y te dirá qué etapas conviene encargar.`,
      res: ["Define el vehículo, su estado y un objetivo o estilo claro.", "Ordena las etapas: seguridad y estructura primero.", "Presupuesta con imprevistos del 20–30 % y haz un calendario realista.", "Analiza riesgos, seguridad y legalidad.", "Define cómo medirás el éxito."],
      q: [
        { t:"om", p:"En una modificación, ¿qué orden siguen las etapas?", o:["Llantas, frenos, suspensión, potencia", "Potencia, estética, llantas", "Estética primero", "Al azar"], c:0, e:"Primero frenar y agarrar." },
        { t:"om", p:"¿Qué calculadora se usa para el presupuesto de una restauración?", o:["C15", "C1", "C8", "C12"], c:0, e:"Presupuesto de restauración." },
        { t:"vf", p:"La legalidad del proyecto se debe revisar desde el principio.", c:true, e:"Puede cambiar decisiones." },
        { t:"om", p:"¿Qué tareas son 🔴 y conviene encargar?", o:["Soldadura estructural, pintura 2K y alto voltaje", "Revisar la presión", "Lavar el carro", "Cambiar las plumas"], c:0, e:"Requieren capacitación y equipo." },
        { t:"om", p:"En una restauración, ¿qué va antes?", o:["La estructura antes que la pintura", "La pintura antes que el óxido", "La tapicería antes que los empaques", "Los emblemas primero"], c:0, e:"Primero lo estructural, luego lo visible." }
      ]
    }
  ]
});
