// M22. Empleados
registrarModulo({
  id: "m22", n: 22, nivel: 6, titulo: "Empleados", quizMin: 25, quizN: 20,
  aviso: "Educación general, no asesoría laboral. Las leyes laborales cambian (por ejemplo, la reducción gradual de la jornada a 40 horas a partir de 2027). Consulta a un abogado laboral, a tu contador y a la Procuraduría Federal de la Defensa del Trabajo (Profedet).",
  objetivo: "Decidir cuándo contratar, seleccionar y probar candidatos, formalizar con contrato y alta en el IMSS, pagar al menos el salario mínimo con sus prestaciones de ley, organizar turnos y jornadas (incluida la transición a 40 horas), capacitar con un manual, trabajar con familia y terminar relaciones laborales conforme a la ley.",
  clave: "empleados contratar entrevista contrato imss alta salario minimo 2026 315.04 440.87 aguinaldo vacaciones prima vacacional jornada 48 horas 40 horas turnos horario manual capacitacion familia despido profedet nomina",
  actividades: ["Calcula con [C12](#/herramienta/C12) el costo mensual de contratar a una persona.", "Arma el horario de la semana con el [simulador S12](#/simulacion/S12).", "Escribe la primera versión del manual de tu tienda (lección 22.6)."],
  sims: ["S12"], herr: ["C12", "C6"], gen: ["costoEmpleado", "equilibrio"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["num", "Salario mínimo general 2026 (pesos diarios):", 315.04, "$", "Conasami; en la Zona Libre de la Frontera Norte es de $440.87."],
    ["om", "¿Cuántos días de aguinaldo mínimo establece la ley?", ["5", "15", "30", "Ninguno"], 1, "Al menos 15 días de salario."],
    ["vf", "Desde la reforma de 2023, el primer año de trabajo da al menos 12 días de vacaciones.", true, "Y aumentan con la antigüedad."],
    ["om", "¿Cuántas horas semanales máximas marca el calendario para 2027?", ["48", "46", "44", "40"], 1, "48 en 2026, 46 en 2027, 44 en 2028, 42 en 2029 y 40 en 2030."]
  ]),
  lecciones: [
    {
      id: "22-1", e: true, t: "Cuándo contratar a la primera persona", d: "Señales, números y alternativas.", min: 35,
      preg: "Trabajas 14 horas al día los 7 días. ¿Ya es momento de contratar?",
      obj: ["Reconocer las señales de que se necesita ayuda.", "Calcular si la tienda puede pagar un empleado.", "Considerar alternativas antes de contratar."],
      txt: `## Señales
- Filas frecuentes en horas pico; clientes que se van.
- No hay tiempo para comprar bien, contar inventario o hacer cuentas.
- El dueño no descansa ningún día.
- Se quieren ampliar horarios o abrir entrega a domicilio.

## Los números
1. Calcula el **costo total** de una persona (no solo el sueldo): aguinaldo, vacaciones, prima, cuotas (calculadora [C12](#/herramienta/C12)).
2. Recalcula tu **punto de equilibrio** con ese gasto fijo nuevo (lección 6.3).
3. Estima qué **ventas o ahorros** traerá: horas más de apertura, menos filas, entregas, compras mejor hechas, menos merma.

Ejemplo: una persona que cuesta $11,500 al mes con margen de 22 % necesita **$52,273 de ventas adicionales** al mes, o una combinación de ventas y ahorros que deje $11,500 de utilidad bruta.

## Alternativas antes de contratar tiempo completo
| Alternativa | Cuándo sirve |
|---|---|
| **Medio tiempo** en horas pico | Si el problema es de 2–4 horas al día |
| **Ordenar procesos** (punto de venta, pedidos por app) | Si el tiempo se va en tareas que se pueden simplificar |
| **Ajustar horario** | Si hay horas casi sin ventas |
| **Familia con acuerdo formal** | Lección 22.7 |

## Contratar también es crecer
Con ayuda, el dueño puede dedicar tiempo a lo que más valor genera: comprar mejor, negociar, controlar y atender clientes clave.`,
      dentro: `En el modelo de comisionista de OXXO, el líder de tienda dirige un equipo (alrededor de seis personas, según la empresa) y, según la prensa, paga la nómina con su comisión {secundaria}/{nv}. Ahí se ve la lógica: el equipo es un costo que se cubre con las ventas de la tienda. En una tiendita es igual, a menor escala.`,
      ej: { tit: "La decisión de contratar a Mari", txt: `Doña Lupe calcula: Mari con salario de $350 diarios cuesta ≈ $14,000 al mes con prestaciones y cuotas estimadas. Con Mari abre de 7:00 a 22:00 (antes 8:00 a 21:00) y Toño hace entregas. Estima $45,000 más de ventas al mes ($9,900 de utilidad bruta) y $2,000 menos de merma por tener tiempo de revisar fechas. Total: $11,900. No alcanza al inicio; decide contratar **medio tiempo** de 16:00 a 22:00 y revisar en tres meses.` },
      herr: "C12", sim: "S12",
      vida: "Anota durante una semana en qué horas hay fila y en qué horas casi no hay clientes. Ese mapa dice si necesitas ayuda y en qué horario.",
      err: ["Contratar sin calcular el costo total.", "Contratar tiempo completo cuando el problema es de dos horas.", "Pensar que contratar es solo un gasto."],
      ejer: [["Una persona cuesta $10,000 al mes y tu margen es 25 %. ¿Cuántas ventas adicionales necesitas para cubrirla?", "$40,000 al mes."]],
      quiz: qz([
        ["num", "Un empleado cuesta $12,000 al mes y tu margen es 20 %. ¿Ventas adicionales necesarias?", 60000, "$", "12,000 ÷ 0.20."],
        ["vf", "El costo de un empleado es solo su sueldo.", false, "Incluye aguinaldo, vacaciones, prima y cuotas."],
        ["om", "Si el problema son 3 horas pico al día, conviene…", ["Medio tiempo en horas pico", "Contratar a tres personas", "Cerrar", "Nada"], 0, "Ajustar a la necesidad."],
        ["vf", "Contratar puede liberar tiempo del dueño para comprar y controlar mejor.", true, "Genera valor."],
        ["om", "¿Qué se recalcula al contratar?", ["El punto de equilibrio", "El IVA", "La merma", "El ticket"], 0, "Sube el gasto fijo."]
      ]),
      res: ["Filas, falta de tiempo y cero descanso son señales.", "Calcula el costo total y el nuevo equilibrio.", "Estima ventas y ahorros que traerá.", "Considera medio tiempo y mejores procesos.", "Contratar libera tiempo para crecer."]
    },
    {
      id: "22-2", t: "Perfil, entrevista y prueba", d: "Elegir bien a quien manejará tu caja y tu mercancía.", min: 30,
      preg: "¿Qué es más importante en alguien que trabajará en tu tienda: experiencia o confianza?",
      obj: ["Definir el perfil del puesto.", "Hacer una entrevista estructurada.", "Evaluar con un periodo de prueba legal."],
      txt: `## El perfil
| Requisito | Por qué |
|---|---|
| Honestidad y referencias verificables | Manejará dinero y mercancía |
| Trato amable | Atiende clientes |
| Operaciones básicas (sumar, dar cambio) | Caja |
| Disponibilidad de horario | Turnos |
| Vivir cerca | Puntualidad y estabilidad |
| Experiencia (deseable) | Aprende más rápido |

## La entrevista (20–30 minutos)
1. Experiencia: ¿dónde ha trabajado?, ¿qué hacía?
2. Situaciones: «¿Qué harías si un cliente dice que le diste mal el cambio?», «¿si un amigo te pide fiado?».
3. Prueba práctica: dar cambio de un billete de $500 por una compra de $137; acomodar un anaquel con PEPS.
4. Horarios y expectativas de pago.
5. Referencias: pide dos y **llámalas**.

## Lo que no debes preguntar ni considerar
No discrimines por sexo, edad, religión, embarazo, estado civil, origen, preferencias, discapacidad u otras condiciones: la ley prohíbe la discriminación en el empleo {oficial}. Elige por la capacidad para el puesto.

## Menores de edad
Hay restricciones legales para contratar menores: edad mínima, horarios, permisos y tipo de trabajo (por ejemplo, no deben vender alcohol ni tabaco ni trabajar de noche) {nv}. Revísalas antes de contratar a alguien menor de 18 años.

## Periodo de prueba
La Ley Federal del Trabajo permite periodos de prueba en ciertos contratos, con límites de duración y por escrito {nv}. Úsalo para confirmar que la persona cumple; durante ese periodo también tiene sus derechos (salario, IMSS).`,
      dentro: `Las cadenas tienen procesos de reclutamiento con solicitudes, pruebas y verificación de referencias, y periodos de capacitación antes de dejar a alguien solo en caja. Las vacantes de tiendas de conveniencia se anuncian en bolsas de trabajo con requisitos claros. Una tienda pequeña puede tener un proceso sencillo pero igual de ordenado.`,
      ej: { tit: "La prueba práctica de Mari", txt: `Doña Lupe le pide a Mari: dar cambio de $500 por $137 (correcto: $363, contando en voz alta), acomodar leche con fechas distintas (lo hizo con PEPS) y atender a un «cliente» que se queja. Llama a sus dos referencias: confirman puntualidad y honestidad.` },
      sim: "S12",
      vida: "Escribe el perfil del puesto y 5 preguntas de situación para tu próxima entrevista.",
      err: ["Contratar sin verificar referencias.", "Preguntar cosas discriminatorias.", "No hacer prueba práctica de caja."],
      ejer: [["Un cliente compra $137 y paga con $500. ¿Cambio?", "$363."], ["Escribe una pregunta de situación para la entrevista.", "«¿Qué harías si un amigo te pide fiado sin autorización?»"]],
      quiz: qz([
        ["num", "Compra de $86 pagada con $200. ¿Cambio?", 114, "$", "200 − 86."],
        ["vf", "Se puede rechazar a una candidata por estar embarazada.", false, "Es discriminación prohibida."],
        ["om", "¿Qué conviene hacer con las referencias?", ["Llamarlas", "Ignorarlas", "Inventarlas", "No pedirlas"], 0, "Verificar."],
        ["vf", "Hay restricciones legales para contratar menores de edad.", true, "Edad, horarios y tipo de trabajo."],
        ["om", "¿Qué evalúa una prueba práctica?", ["Dar cambio y acomodar con PEPS", "Su ropa", "Su religión", "Nada"], 0, "Capacidad para el puesto."]
      ]),
      res: ["Define el perfil: honestidad, trato y operaciones básicas.", "Entrevista con preguntas de situación y prueba práctica.", "Llama a las referencias.", "No discrimines.", "Revisa reglas para menores y periodo de prueba."]
    },
    {
      id: "22-3", t: "Contrato, alta en el IMSS y obligaciones", d: "Formalizar la relación laboral desde el primer día.", min: 35,
      preg: "Si tu empleado se lastima cargando un garrafón, ¿quién paga el médico?",
      obj: ["Conocer las obligaciones básicas del patrón.", "Formalizar con contrato y alta en el IMSS.", "Emitir recibos de nómina."],
      txt: `## Obligaciones básicas del patrón (resumen)
| Obligación | Qué implica |
|---|---|
| **Contrato por escrito** | Puesto, salario, jornada, lugar, duración, prestaciones |
| **Registro patronal y alta en el IMSS** | Seguridad social: atención médica, incapacidades, riesgos de trabajo, pensión, guarderías |
| **Pago de cuotas** obrero-patronales | Mensual o bimestral según el ramo |
| **Infonavit** | Aportación para vivienda |
| **Recibos de nómina (CFDI de nómina)** | Comprobante de cada pago |
| **Retener ISR** cuando corresponda | Según el salario |
| **Impuesto sobre nómina** estatal | Depende del estado {nv} |
| **Salario mínimo y prestaciones** | Lección 22.4 |
| **Seguridad e higiene** | Condiciones seguras (M24) |

## Alta en el IMSS
El trabajador debe darse de **alta** en el IMSS en el plazo que marca la ley (la Ley del Seguro Social señala cinco días hábiles; conviene hacerlo **antes** de que empiece a trabajar) {nv}. Si no está dado de alta y sufre un accidente, el patrón puede tener que pagar todos los gastos y sanciones.

## El contrato
Debe incluir, al menos: datos de ambas partes, puesto y funciones, salario y forma de pago, jornada y días de descanso, duración (indeterminada, por obra, por tiempo determinado o con periodo de prueba), lugar de trabajo y prestaciones.

## Con un contador
Para la nómina, el IMSS y los impuestos, un contador ahorra errores (lección 11.6). El IMSS tiene herramientas en línea para trámites patronales.`,
      dentro: `Las cadenas tienen áreas de recursos humanos y nómina que dan de alta a cada persona antes de su primer día. En el modelo de comisionista, la prensa señala que el comisionista cubre los gastos laborales de su equipo con su comisión {nv}: es decir, asume las obligaciones de patrón. Quien evalúa ese modelo debe considerar este costo y responsabilidad (M26).`,
      ej: { tit: "El primer día formal de Mari", txt: `Antes de que empiece: contrato por escrito de medio tiempo indeterminado, alta en el IMSS con su contadora, cuenta para depositarle el salario y explicación del manual. Cada semana Mari recibe su pago con recibo de nómina timbrado.` },
      herr: "C12",
      vida: "Si tienes empleados sin alta en el IMSS, agenda esta semana una cita con un contador para regularizarlo.",
      err: ["Trabajar «de palabra» sin contrato.", "No dar de alta en el IMSS.", "Pagar en efectivo sin recibo."],
      ejer: [["Menciona cuatro obligaciones del patrón.", "Contrato, alta en el IMSS, pago de cuotas y recibos de nómina (también salario mínimo, prestaciones, seguridad)."]],
      quiz: qz([
        ["vf", "Un empleado sin alta en el IMSS que sufre un accidente puede generar gastos y sanciones para el patrón.", true, "Por eso el alta es oportuna."],
        ["om", "¿Qué comprobante se da por cada pago de sueldo?", ["Recibo de nómina (CFDI de nómina)", "Ticket de venta", "Factura global", "Nada"], 0, "CFDI de nómina."],
        ["om", "¿Qué debe incluir el contrato?", ["Puesto, salario, jornada y prestaciones", "Solo el nombre", "El IVA", "Nada"], 0, "Al menos esos datos."],
        ["vf", "Conviene dar de alta al trabajador en el IMSS antes de que empiece.", true, "Protege a ambos."],
        ["om", "¿Qué aportación es para la vivienda del trabajador?", ["Infonavit", "IEPS", "IVA", "ISR"], 0, "Instituto del Fondo Nacional de la Vivienda para los Trabajadores."]
      ]),
      res: ["Contrato por escrito desde el primer día.", "Alta en el IMSS antes de empezar.", "Cuotas, Infonavit y recibos de nómina.", "Retenciones e impuestos según el caso.", "Apóyate en un contador."]
    },
    {
      id: "22-4", e: true, t: "Salario mínimo 2026 y prestaciones de ley", d: "Lo mínimo que hay que pagar y cuánto cuesta realmente.", min: 40,
      preg: "Si pagas $300 diarios, ¿estás cumpliendo con la ley en 2026?",
      obj: ["Conocer el salario mínimo vigente.", "Calcular aguinaldo, vacaciones y prima vacacional.", "Estimar el costo total mensual de un empleado."],
      txt: `## Salario mínimo 2026
| Zona | Salario mínimo diario |
|---|---|
| General | **$315.04** |
| Zona Libre de la Frontera Norte | **$440.87** |

{oficial} (Conasami; [resumen de EY](https://www.ey.com/es_mx/technical/tax/boletines-fiscales/incremento-salarios-minimos-2026)). Entró en vigor el 1 de enero de 2026. Existen además **salarios mínimos profesionales** para algunos oficios.

Pagar $300 diarios en la zona general en 2026 está **por debajo del mínimo**.

## Prestaciones mínimas de ley
| Prestación | Mínimo |
|---|---|
| **Aguinaldo** | 15 días de salario, antes del 20 de diciembre (proporcional si trabajó menos del año) |
| **Vacaciones** | 12 días el primer año; aumentan 2 días por año hasta 20 en el quinto año; después 2 días más cada 5 años (reforma de 2023) |
| **Prima vacacional** | 25 % del salario de los días de vacaciones |
| **Día de descanso** | Al menos 1 por cada 6 trabajados, con goce de sueldo |
| **Días de descanso obligatorio** | 1 de enero, primer lunes de febrero, tercer lunes de marzo, 1 de mayo, 16 de septiembre, tercer lunes de noviembre, 25 de diciembre, entre otros; si se trabajan, se pagan con salario adicional |
| **Seguridad social** | IMSS e Infonavit |
| **Participación de utilidades (PTU)** | Puede aplicar según tu situación fiscal; revísalo con tu contador {nv} |

## Costo mensual aproximado
Con salario de $315.04 (calculadora [C12](#/herramienta/C12)):
- Sueldo: 315.04 × 30.4 = **$9,577**.
- Aguinaldo mensualizado: 315.04 × 15 ÷ 12 = **$394**.
- Prima vacacional mensualizada (12 días): 315.04 × 12 × 0.25 ÷ 12 = **$79**.
- Cuotas e impuestos estimados: varían; el curso usa un porcentaje de ejemplo que debes reemplazar por el de tu contador {nv}.`,
      dentro: `Las cadenas pagan nómina con prestaciones de ley y a veces superiores (vales, bonos). En el comercio pequeño es común la informalidad, pero tiene riesgos: demandas, multas, accidentes sin cobertura y rotación de personal. Pagar lo justo y formal suele salir más barato que perder a una persona de confianza.`,
      ej: { tit: "El costo de Mari (medio tiempo)", txt: `Medio tiempo (6 horas diarias, 6 días): el mínimo proporcional sería 315.04 ÷ 8 × 6 = $236.28 al día; Doña Lupe pacta **$240** diarios (las jornadas reducidas con pago proporcional deben revisarse con un abogado o contador {nv}).
- Sueldo mensual: 240 × 30.4 = $7,296.
- Aguinaldo: 240 × 15 ÷ 12 = $300.
- Prima vacacional: 240 × 12 × 0.25 ÷ 12 = $60.
- Cuotas estimadas (ejemplo 25 %): $1,824.
- **Total ≈ $9,480 al mes.**` },
      herr: "C12",
      vida: "Revisa que todos los que trabajan en tu tienda ganen al menos el mínimo vigente y calcula su aguinaldo de este año.",
      err: ["Pagar por debajo del mínimo.", "Olvidar el aguinaldo proporcional.", "No dar vacaciones o no pagar la prima."],
      ejer: [["Salario diario de $350. ¿Aguinaldo mínimo anual?", "$5,250."], ["¿Cuántos días de vacaciones corresponden en el tercer año?", "16 días."]],
      quiz: qz([
        ["num", "Salario diario de $315.04. ¿Aguinaldo mínimo (15 días)?", 4725.6, "$", "315.04 × 15."],
        ["om", "¿Cuál es el salario mínimo diario en la Zona Libre de la Frontera Norte en 2026?", ["$315.04", "$440.87", "$278.80", "$500"], 1, "Conasami."],
        ["num", "Días de vacaciones en el primer año (reforma 2023):", 12, "días", "12 días."],
        ["num", "Salario $300 diarios y 12 días de vacaciones. ¿Prima vacacional (25 %)?", 900, "$", "300 × 12 × 0.25."],
        ["vf", "El aguinaldo debe pagarse antes del 20 de diciembre.", true, "Al menos 15 días de salario."]
      ]),
      res: ["Salario mínimo 2026: $315.04 general y $440.87 en la frontera norte.", "Aguinaldo mínimo de 15 días antes del 20 de diciembre.", "Vacaciones: 12 días el primer año y aumentan.", "Prima vacacional de 25 %.", "Calcula el costo total con C12 y tu contador."]
    },
    {
      id: "22-5", t: "Turnos y horarios; la jornada de 40 horas gradual", d: "Cubrir la tienda respetando la jornada legal.", min: 35,
      preg: "Tu tienda abre 15 horas al día, 7 días. ¿Cuántas personas necesitas?",
      obj: ["Calcular horas de cobertura de la tienda.", "Armar turnos respetando la jornada legal.", "Preparar la transición a 40 horas (2027–2030)."],
      txt: `## La jornada en México
- Hoy la jornada máxima es de **48 horas** semanales en jornada diurna (8 horas diarias), con jornadas mixta y nocturna más cortas.
- Hay al menos **un día de descanso** por cada seis de trabajo.
- Las **horas extra** se pagan con recargo (dobles y, pasado cierto límite, triples) {nv}.

## La reforma de 40 horas
La reforma constitucional publicada en el DOF el **3 de marzo de 2026** reduce la jornada máxima de forma gradual, **sin bajar salarios** {oficial}/{secundaria} ([Expansión Política](https://politica.expansion.mx/mexico/2026/03/04/jornada-laboral-40-horas-publicada-dof-entra-en-vigor)):

| Año | Horas semanales |
|---|---|
| 2026 | 48 |
| 2027 | 46 |
| 2028 | 44 |
| 2029 | 42 |
| 2030 | 40 |

Faltan ajustes a la Ley Federal del Trabajo y criterios de aplicación {secundaria}. Revisa las reglas vigentes cada año.

## Calcular la cobertura
Tienda abierta 7:00–22:00 (15 h) × 7 días = **105 horas** a cubrir por semana. Con jornadas de 48 horas, una persona no alcanza ni la mitad. Si el dueño cubre 60 horas, faltan 45 horas: una persona de jornada completa (con su día de descanso), o dos de medio tiempo.

Con 40 horas (2030), las mismas 45 horas necesitarán más organización.

## Armar el horario
1. Mapa de ventas por hora (lección 19.5): más personas en horas pico.
2. Turnos sin pasar la jornada legal y con día de descanso.
3. **Cambio de turno con arqueo** (lección 4.1).
4. Publicar el horario con una semana de anticipación.

Practica con [S12](#/simulacion/S12).`,
      dentro: `Las tiendas de conveniencia que abren 24 horas trabajan con tres turnos y equipos de varias personas; la reducción de jornada les exige reorganizar o contratar. Las tienditas familiares, donde el dueño trabaja muchas más horas, también deben planear: los empleados sí están protegidos por el límite legal.`,
      ej: { tit: "El horario de Abarrotes Doña Lupe", txt: `| Turno | Lun–Sáb | Domingo |
|---|---|---|
| 7:00–15:00 | Doña Lupe | Toño |
| 15:00–22:00 | Mari (medio tiempo 16–22) + Doña Lupe hasta las 18 | Doña Lupe |
Mari trabaja 6 h × 6 días = 36 h (dentro del límite de 2026 y de 2030). Descansa los domingos.` },
      sim: "S12",
      vida: "Calcula las horas que tu tienda está abierta por semana y cuántas cubre cada persona. Revisa que nadie pase de la jornada legal.",
      err: ["Hacer trabajar a un empleado más de la jornada sin pagar horas extra.", "No dar día de descanso.", "Cambiar turnos sin arqueo."],
      ejer: [["Tienda abierta 14 h × 6 días. ¿Horas a cubrir?", "84 horas."], ["¿Cuál es la jornada máxima semanal prevista para 2028?", "44 horas."]],
      quiz: qz([
        ["num", "Tienda abierta 15 h al día, 7 días. ¿Horas a cubrir por semana?", 105, "horas", "15 × 7."],
        ["om", "¿En qué fecha se publicó la reforma de 40 horas en el DOF?", ["3 de marzo de 2026", "1 de enero de 2025", "16 de septiembre de 2026", "No se publicó"], 0, "Reforma constitucional."],
        ["vf", "La reducción de jornada permite bajar salarios.", false, "El decreto lo prohíbe."],
        ["om", "¿Cuántas horas máximas por semana en 2030?", ["48", "44", "42", "40"], 3, "Meta final."],
        ["vf", "Debe darse al menos un día de descanso por cada seis de trabajo.", true, "Con goce de sueldo."]
      ]),
      res: ["Jornada máxima de 48 horas en 2026, con descanso semanal.", "Reforma: 46 h (2027), 44 (2028), 42 (2029), 40 (2030), sin bajar salarios.", "Calcula las horas de cobertura de tu tienda.", "Turnos según ventas por hora y con arqueo al cambiar.", "Revisa las reglas cada año."]
    },
    {
      id: "22-6", t: "Capacitación y manual de la tienda", d: "Que todos trabajen igual de bien.", min: 30,
      preg: "Si mañana te enfermas, ¿alguien puede abrir, cobrar, recibir y cerrar como tú?",
      obj: ["Escribir un manual sencillo de la tienda.", "Capacitar a una persona nueva en una semana.", "Evaluar el aprendizaje."],
      txt: `## El manual de la tienda (10–15 páginas)
| Sección | Contenido | Lección |
|---|---|---|
| Bienvenida y reglas | Horario, puntualidad, uniforme, celular | — |
| Atención al cliente | Estándares de servicio | 21.2 |
| Caja | Fondo, cobro, formas de pago, cancelaciones, arqueo | M4 |
| Punto de venta | Cómo vender, devolver, cortes | M19 |
| Recepción de mercancía | Contar, revisar, firmar | 12.5 |
| Acomodo | PEPS, fronteo, planogramas | M14, M20 |
| Apertura y cierre | Listas | 20.7, 20.8 |
| Fiado | Política | 7.4 |
| Alcohol y tabaco | No a menores, horarios | 3.4 |
| Seguridad | Qué hacer en un asalto, extorsión | M23 |
| Higiene | Limpieza, manos, cadena de frío | M24 |

## Plan de capacitación (primera semana)
| Día | Tema | Cómo |
|---|---|---|
| 1 | Bienvenida, recorrido, reglas, atención | Explicar y mostrar |
| 2 | Caja y punto de venta | Practicar en modo de prueba (S8) |
| 3 | Recepción y acomodo | Acompañar en una entrega |
| 4 | Apertura y cierre | Hacer la lista juntos |
| 5 | Cobro real acompañado | Supervisión |
| 6 | Evaluación | Prueba práctica y preguntas |

## Evaluar
Una pequeña prueba: dar cambio, cancelar con autorización, recibir un pedido con un error, hacer un arqueo. Si falla algo, se repite.`,
      dentro: `Las cadenas capacitan con manuales, videos y cursos en línea antes de que una persona trabaje sola; 7-Eleven, por ejemplo, ha difundido su programa de entrenamiento para franquiciatarios {secundaria}. En una franquicia, el manual de operación es una de las cosas más valiosas que entrega el franquiciante (M25). Tu propio manual es la «franquicia» de tu tienda.`,
      ej: { tit: "El manual de Doña Lupe", txt: `Escribe 12 páginas en el celular con fotos de anaqueles, de la caja y de las listas. Lo imprime y lo engrapa. Con él capacita a Mari en 6 días. Cuando Doña Lupe tiene una cirugía y falta dos semanas, Mari y Toño operan la tienda sin problemas.` },
      sim: "S8",
      vida: "Escribe hoy 2 páginas de tu manual: atención al cliente y caja. Agrega una sección por semana.",
      err: ["Capacitar «sobre la marcha» sin plan.", "Dejar sola a una persona nueva en la caja el primer día.", "No evaluar."],
      ejer: [["Menciona cinco secciones del manual de la tienda.", "Atención, caja, recepción, apertura y cierre, seguridad (también punto de venta, fiado, higiene)."]],
      quiz: qz([
        ["vf", "Un manual permite que la tienda funcione igual aunque falte el dueño.", true, "Estandariza."],
        ["om", "¿Qué día del plan se practica la caja en modo de prueba?", ["Día 2", "Día 6", "Nunca", "Día 10"], 0, "Antes de cobrar real."],
        ["vf", "Conviene dejar sola a una persona nueva en la caja desde el primer día.", false, "Primero capacitación y supervisión."],
        ["om", "¿Qué entrega valioso un franquiciante?", ["El manual de operación", "Nada", "El IVA", "Clientes gratis"], 0, "M25."],
        ["om", "¿Cómo se evalúa la capacitación?", ["Con una prueba práctica", "Con su ropa", "No se evalúa", "Con su edad"], 0, "Demostrar que sabe hacerlo."]
      ]),
      res: ["Escribe un manual sencillo de la tienda.", "Capacita en una semana con plan.", "Practica caja en modo de prueba.", "Evalúa con una prueba práctica.", "Tu manual es tu «franquicia»."]
    },
    {
      id: "22-7", t: "Trabajar con familia", d: "Ventajas, riesgos y reglas claras.", min: 30,
      preg: "Tu hijo cubre la tienda los fines de semana. ¿Le pagas? ¿Sabe las reglas?",
      obj: ["Reconocer ventajas y riesgos de trabajar con familia.", "Poner reglas, pago y funciones claras.", "Separar decisiones de la tienda de conflictos familiares."],
      txt: `## Ventajas
- Confianza y disponibilidad.
- Compromiso con el negocio.
- Costos más flexibles en momentos difíciles.

## Riesgos
- **Pago informal o inexistente**: resentimientos y discusiones.
- **Reglas que no aplican** «porque es mi hijo».
- **Dinero que se mezcla**: tomar de la caja, consumo sin anotar (lección 5.1).
- **Conflictos familiares** que afectan la tienda (y al revés).
- **Sucesión** no planeada (M30).

## Reglas claras
| Tema | Acuerdo |
|---|---|
| Funciones | Qué hace cada quien, por escrito |
| Pago | Monto y fecha, aunque sea simbólico; si es trabajador, con sus derechos |
| Horarios | Como cualquier empleado |
| Caja | Mismas reglas: usuario propio, arqueo, sin tomar dinero |
| Consumo | Se anota en la hoja de consumo familiar |
| Decisiones | Quién decide qué (compras, precios, contrataciones) |
| Reunión | Semanal o mensual, para hablar de la tienda (no de la familia) |

## Si trabajan como empleados
Si un familiar trabaja bajo tus órdenes con horario y pago, puede existir una **relación laboral** con sus derechos. Consulta a tu contador o abogado sobre cómo formalizarla {nv}.`,
      dentro: `Muchas grandes empresas mexicanas empezaron como negocios familiares (por ejemplo, Chedraui inició como un pequeño negocio familiar en Xalapa {secundaria}). Las que crecieron separaron con reglas la familia y la empresa. En una tiendita, una reunión mensual y un acuerdo escrito hacen esa separación.`,
      ej: { tit: "El acuerdo con Toño", txt: `Doña Lupe y Toño escriben: Toño cubre domingos y entregas de lunes a viernes de 17 a 20 h; recibe $1,800 a la semana (con recibo); usa su usuario en el punto de venta; lo que toma se anota; reunión cada primer domingo del mes. Las discusiones sobre «¿quién tomó dinero?» desaparecen.` },
      vida: "Escribe con tu familia un acuerdo de una página: funciones, pago, horarios, reglas de caja y una fecha de reunión.",
      err: ["No pagar a familiares que trabajan.", "Reglas distintas para la familia.", "Discutir problemas familiares en la tienda frente a clientes."],
      ejer: [["Menciona tres reglas para trabajar con familia.", "Funciones por escrito, pago definido y mismas reglas de caja (también consumo anotado y reunión periódica)."]],
      quiz: qz([
        ["vf", "Las reglas de caja deben ser las mismas para familiares y empleados.", true, "Usuario propio, arqueo, nada de tomar dinero."],
        ["om", "¿Qué riesgo es común al trabajar con familia?", ["Dinero que se mezcla", "Demasiado control", "Exceso de registros", "Ninguno"], 0, "Por eso se anota todo."],
        ["vf", "Un familiar con horario, órdenes y pago puede tener una relación laboral con derechos.", true, "Conviene asesorarse."],
        ["om", "¿Para qué sirve la reunión mensual?", ["Hablar de la tienda con orden", "Pelear", "Nada", "Pagar el IVA"], 0, "Separa tienda y familia."],
        ["vf", "Es mejor no pagar a la familia para ahorrar.", false, "Genera resentimientos y confusión."]
      ]),
      res: ["La familia aporta confianza y compromiso.", "Riesgos: pago informal, reglas que no aplican, dinero mezclado.", "Escribe funciones, pago, horarios y reglas.", "Mismas reglas de caja para todos.", "Reúnanse para hablar de la tienda."]
    },
    {
      id: "22-8", t: "Evaluar y terminar la relación laboral conforme a la ley", d: "Retroalimentación, faltas y despidos sin poner en riesgo la tienda.", min: 35,
      preg: "Tu empleado llega tarde seguido y hay faltantes en su turno. ¿Puedes despedirlo mañana?",
      obj: ["Evaluar el desempeño con criterios claros.", "Documentar faltas e incidentes.", "Conocer las opciones legales para terminar una relación laboral."],
      txt: `## Evaluar
Cada mes, una conversación corta con criterios claros:
| Criterio | Cómo se mide |
|---|---|
| Puntualidad | Registro de entradas |
| Caja | Diferencias en arqueos (lección 4.4) |
| Atención | Quejas y observación |
| Orden | Listas de apertura y cierre |
| Iniciativa | Faltantes anotados, sugerencias |

Reconoce lo que hace bien y acuerda **una** mejora con fecha.

## Documentar
- Registro de asistencia.
- Arqueos firmados.
- **Actas** o notas de incidentes con fecha, hechos y firma (y testigos si aplica).
Sin documentos, es difícil demostrar nada.

## Terminar la relación laboral
La Ley Federal del Trabajo distingue, entre otros casos {nv}:
- **Renuncia voluntaria**: el trabajador la presenta por escrito; se le paga el **finiquito** (salario pendiente, aguinaldo y vacaciones proporcionales, prima vacacional y, en ciertos casos, prima de antigüedad).
- **Despido con causa justificada** (rescisión): solo por las causas que marca la ley (por ejemplo, faltas de probidad, más de tres faltas en 30 días sin permiso ni causa justificada), con **aviso por escrito** de la causa. Si después no se demuestra, puede convertirse en despido injustificado.
- **Despido sin causa** (injustificado): además del finiquito, la ley contempla **indemnización** (comúnmente tres meses de salario, entre otros conceptos) {nv}.

!> Antes de despedir, consulta a un abogado laboral o a la **Procuraduría Federal de la Defensa del Trabajo (Profedet)**, que asesora gratuitamente. Un despido mal hecho puede costar mucho más que la indemnización.

## Descuentos por faltantes
Recuerda que los descuentos al salario tienen límites legales (lección 4.4).`,
      dentro: `Las cadenas tienen áreas legales y procesos de evaluación, actas administrativas y finiquitos estandarizados. Una tiendita no necesita esa estructura, pero sí documentar: el registro de asistencia y los arqueos firmados son la base de cualquier decisión justa.`,
      ej: { tit: "El caso de un empleado ficticio", txt: `Un empleado acumula retardos y dos faltantes de caja en un mes. Doña Lupe primero habla con él y documenta con un acta los hechos y los arqueos firmados. El empleado decide renunciar; Doña Lupe calcula con su contadora el finiquito (días trabajados, aguinaldo y vacaciones proporcionales y prima) y le paga con recibo firmado.` },
      herr: "C12",
      vida: "Empieza un registro de asistencia y guarda los arqueos firmados de cada turno. Agenda una conversación mensual de 10 minutos con cada persona.",
      err: ["Despedir de palabra y sin documentos.", "Retener el finiquito.", "Descontar faltantes del sueldo sin asesoría."],
      ejer: [["Menciona tres conceptos de un finiquito.", "Salario pendiente, aguinaldo proporcional y vacaciones con prima proporcionales."], ["¿Dónde puedes recibir asesoría laboral gratuita?", "En la Procuraduría Federal de la Defensa del Trabajo (Profedet)."]],
      quiz: qz([
        ["vf", "Un despido con causa justificada requiere aviso por escrito de la causa.", true, "Según la ley."],
        ["om", "¿Qué institución asesora gratuitamente en temas laborales?", ["Profedet", "SAT", "Profeco", "INEGI"], 0, "Procuraduría Federal de la Defensa del Trabajo."],
        ["vf", "Con una renuncia voluntaria no se paga nada.", false, "Se paga el finiquito."],
        ["om", "¿Qué documento ayuda a demostrar faltantes en un turno?", ["Arqueos firmados", "El recibo de luz", "La lista de precios", "Nada"], 0, "Documentación."],
        ["om", "Un despido sin causa justificada puede implicar…", ["Indemnización además del finiquito", "Nada", "Solo una disculpa", "Un premio"], 0, "Según la ley."]
      ]),
      res: ["Evalúa cada mes con criterios claros.", "Documenta asistencia, arqueos e incidentes.", "Renuncia: finiquito; despido: reglas e indemnización según el caso.", "Consulta a Profedet o a un abogado antes de despedir.", "Los descuentos al salario tienen límites."]
    }
  ]
});
