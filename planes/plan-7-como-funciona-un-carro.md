# Plan 7: curso web «Cómo funciona un carro»

> Documento de planificación. No incluye código. **Solo en español.**
> Estado: **aprobado sin cambios y construido** en `sitios/como-funciona-un-carro/`. Al aprobarse se guardará como `planes/plan-7-como-funciona-un-carro.md`. El sitio irá en `sitios/como-funciona-un-carro/` (sitio 11), en la rama nueva `como-funciona-un-carro` creada desde `main`.

---

## 0. Contexto y decisiones tomadas

| Tema | Decisión |
|---|---|
| Público | Hispanohablantes desde 14 años, sin conocimientos previos: conductores nuevos, dueños de carro, estudiantes de mecánica que empiezan, aficionados a las pickups clásicas. |
| Matemáticas | Solo aritmética, porcentajes y despejes sencillos. Cada fórmula se resuelve paso a paso. |
| Formato | Coma decimal (1,6 L) y unidades SI. Al lado se dan las unidades de uso común en talleres: **psi**, **HP/CV**, **lb·ft**, **pulgadas** (rines). Las calculadoras aceptan coma o punto. |
| Terminología regional | Término principal y sus sinónimos, todos reconocidos por el buscador: **carro/coche/auto**, **llanta/neumático/goma** (con nota: en España «llanta» es el **rin**), **rin/aro**, **cofre/capó**, **cajuela/maletero/baúl**, **balatas/pastillas**, **clutch/embrague**, **mofle/silenciador**, **banda/correa**, **marcha/motor de arranque**, **afinación/puesta a punto**, **refacciones/repuestos**, **ponchadura/pinchazo**, **gato/crique**, **torres/burros/caballetes**. |
| Moneda y precios | Moneda genérica «$» y costos editables, porque los precios cambian según el país y el año. |
| Normativa | Se cita como referencia: verificación vehicular (México), ITV (España), RTV/RTO (Sudamérica), normas Euro/EPA, con la indicación «consulta la de tu país». |
| **Semáforo de seguridad** | 🟢 cualquiera puede hacerlo (observar, revisar niveles, presión de llantas) · 🟡 con precaución, herramientas adecuadas y de preferencia con alguien con experiencia (cambio de aceite, cambio de llanta, bujías) · 🔴 **solo un taller profesional**: se explica y se simula, pero sin pasos para hacerlo en casa (alto voltaje de híbridos y eléctricos, bolsas de aire, gas del aire acondicionado, abrir la caja automática, soldadura sin capacitación). |
| Regla de oro | **Nunca te metas bajo un carro sostenido solo por el gato**: siempre sobre torres o rampas, en piso firme y con las ruedas calzadas. Aparece en M0, M17 y en cada práctica 🟡 que levanta el carro. |
| Tuning | Solo modificaciones legales y seguras. No se enseña a quitar el catalizador ni a anular los controles de emisiones o de seguridad; se explica por qué. |
| Emergencias | 911 (gran parte de América) y 112 (Europa), además de los servicios de auxilio en carretera de cada país (Ángeles Verdes en México, entre otros). |
| Marcas y modelos | Se mencionan modelos reales solo como datos (Chevrolet C10, Ford F-100, Toyota Hilux…). Las ilustraciones son diagramas genéricos propios, sin logotipos. |
| Texto de lecciones | **Texto completo en cada lección**, como en los sitios 7 al 10. |

---

## 1. Estructura general

### 1.1 Niveles y módulos

| Nivel | Nombre | Módulos | Lecciones | Duración |
|---|---|---|---|---|
| 0 | Bienvenida | M0 | 3 | 1 h 05 min |
| 1 | Conoce tu carro y su motor | M1–M4 | 35 | 22 h 55 min |
| 2 | Los sistemas que hacen vivir al motor | M5–M8 | 31 | 20 h 50 min |
| 3 | Del motor a las ruedas: tren motriz y chasis | M9–M13 | 45 | 29 h 35 min |
| 4 | Electricidad, electrónica y carros eléctricos | M14–M16 | 23 | 15 h 10 min |
| 5 | Manos a la obra: mantenimiento, diagnóstico y seguridad | M17–M20 | 39 | 24 h 00 min |
| 6 | Comprar, modificar y restaurar | M21–M24 | 37 | 26 h 05 min |
| **Total** | | **25 módulos** | **213 lecciones** | **139 h 40 min** |

Las duraciones incluyen la lectura, el ejemplo resuelto, la práctica (simulación, calculadora o tarea en el carro) y el mini-quiz de cada lección, más el quiz o examen de cada módulo.

**Módulos añadidos a los 12 temas que pediste:** física para entender el carro (M2), combustible y admisión con turbo (M5), encendido y computadora del motor con OBD-II (M6), lubricación y refrigeración con aire acondicionado (M7), escape y emisiones (M8), automática, CVT, diferencial y 4x4 (M10), luces y electrónica de seguridad ADAS (M15), híbridos y eléctricos (M16), herramientas y seguridad en el taller (M17), diagnóstico por síntomas (M19) y proyecto final (M24).

### 1.2 Plantilla fija de cada lección

1. **Pregunta inicial** cotidiana (por ejemplo, «¿Por qué el carro jalonea en frío?»).
2. **Objetivos** (2–3, medibles).
3. **Explicación** con diagramas SVG y analogías.
4. **Así se ve en tu carro**: dónde está la pieza y cómo reconocerla.
5. **Datos y fórmulas** (cuando aplica), con unidades.
6. **Ejemplo resuelto** o **caso real** paso a paso.
7. **Práctica**: una simulación, una calculadora o una tarea en el carro marcada con el semáforo 🟢🟡🔴, con herramientas y materiales.
8. **Mitos y errores frecuentes**.
9. **¿Cuándo ir al taller?** Señales de alerta y rango de costo editable.
10. **Mini-quiz** de 5 preguntas con retroalimentación.
11. **Resumen** en 5 puntos y enlace a la siguiente lección.

### 1.3 Convenciones de prácticas

- **Ficha de práctica:** objetivo, semáforo, tiempo, herramientas, materiales con costo aproximado editable, preparación de seguridad (motor frío, freno de mano, calzas, guantes y lentes), pasos numerados con imagen, qué observar, cómo saber que quedó bien, errores, y cómo desechar los residuos (aceite, filtros, baterías, refrigerante).
- **Sin carro propio:** toda práctica 🟡 tiene una versión simulada u observada (por ejemplo, ordenar los pasos en el taller virtual), para que nadie se quede sin avanzar.

### 1.4 Rutas

- **Completa:** M0 → M24 en orden.
- **Exprés (≈ 45 h):** solo las lecciones ★.
- **Temáticas:**
  - «Dueño responsable»: M1, M11, M13, M14, M17, M18, M19 y M20.
  - «Mecánica a fondo»: M2 al M10, M12 y M14.
  - «Comprar bien»: M1, M13, M19 y M21.
  - «Tuning y clásicos»: M3, M4, M5, M9, M12, M22 y M23.
- **Modo libre:** sin bloqueos. Solo se recomienda hacer M17.1–M17.2 antes de cualquier práctica 🟡 (la web lo avisa).

---

## 2. Contenido por módulo

### NIVEL 0 · Bienvenida

#### M0. Bienvenida y cómo usar el curso — 1 h 05 min
**Objetivo:** conocer el curso, las herramientas de la web y las reglas de seguridad antes de meter mano al carro.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 0.1 ★ | Bienvenida: qué aprenderás | Mapa del curso, niveles, rutas, cómo se mide el progreso y qué podrás hacer al terminar. | 15 |
| 0.2 | Cómo estudiar con esta web | Buscador, progreso, quizzes, modo oscuro, calculadoras, simulaciones y «Mi garaje». | 15 |
| 0.3 ★ | Seguridad antes de meter mano | El semáforo 🟢🟡🔴, la regla de oro del gato y las torres, motor caliente, ventilador eléctrico, ropa y protección, y el compromiso de seguridad. | 20 |

- **Actividad:** registrar tu carro en «Mi garaje» (opcional), o elegir un carro de ejemplo; recorrido guiado por la web.
- **Evaluación:** quiz diagnóstico de 10 preguntas, sin calificación (15 min).

---

### NIVEL 1 · Conoce tu carro y su motor

#### M1. Qué es un carro y sus sistemas principales — 4 h 55 min
**Objetivo:** identificar los sistemas del carro, cómo se relacionan y dónde está cada componente principal.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 1.1 ★ | Qué es un carro: de la carreta al automóvil | Definición, Benz 1886, Bertha Benz, Ford T y la línea de montaje, el carro moderno como suma de sistemas. | 30 |
| 1.2 ★ | Mapa de los sistemas del carro | Motor, alimentación, encendido, lubricación, refrigeración, escape, transmisión, frenos, suspensión, dirección, eléctrico y carrocería: qué hace cada uno y cómo se conectan. | 40 |
| 1.3 | Tipos de carrocería y de vehículo | Sedán, hatchback, SUV, crossover, pickup, van y coupé; monocasco frente a chasis de largueros, y por qué importa en pickups y 4x4. | 35 |
| 1.4 | Cómo viaja la energía: del tanque a las ruedas | Química → calor → movimiento → ruedas; pérdidas y eficiencia real (≈ 25–35 % en gasolina). | 35 |
| 1.5 | Partes por fuera | Recorrido alrededor del carro: defensas, faros, espejos, tapón de gasolina, llantas, escape y placas. | 30 |
| 1.6 ★ | Bajo el cofre | Cómo abrir el cofre con seguridad; identificar la batería, los depósitos (aceite, refrigerante, frenos, limpiadores), el filtro de aire, el radiador, la caja de fusibles y las bandas. | 40 |
| 1.7 | El tablero e instrumentos | Tacómetro, velocímetro, odómetro, temperatura, combustible; introducción a los testigos. | 30 |
| 1.8 | Manual del propietario y número VIN | Qué buscar en el manual; leer los 17 caracteres del VIN (país, fabricante, año, número de serie); placa de presiones en el poste de la puerta. | 30 |

- **Prácticas:** 🟢 recorrido por tu carro con lista de verificación; 🟢 localizar el VIN y la placa de presiones.
- **Simulaciones:** S1 Mapa interactivo del carro. **Calculadoras:** C12 Conversor de unidades, C16 Decodificador de VIN.
- **Evaluación:** quiz de 15 preguntas (25 min), con señalar piezas bajo el cofre.

#### M2. Física para entender el carro — 5 h 05 min
**Objetivo:** usar los conceptos físicos (energía, fuerza, par, potencia, presión y calor) que explican el resto del curso.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 2.1 | Energía y sus transformaciones | Energía química, térmica, cinética y eléctrica; conservación; energía cinética ½·m·v² y por qué duplicar la velocidad cuadruplica la energía. | 35 |
| 2.2 | Fuerza, masa y aceleración | F = m·a; peso; por qué un carro cargado acelera y frena peor. | 35 |
| 2.3 | Fricción: amiga y enemiga | Agarre de la llanta, frenos y embrague contra el desgaste y las pérdidas; coeficiente μ en seco y en mojado. | 30 |
| 2.4 ★ | Par (torque) y potencia | Par = fuerza × brazo; potencia = par × velocidad de giro; HP = lb·ft × rpm / 5252 y kW = N·m × rpm / 9549; por qué un diésel «jala» y un deportivo «corre». | 45 |
| 2.5 | Presión y fluidos | Pascal y la hidráulica de los frenos; presión de llantas; vacío en la admisión. | 35 |
| 2.6 | Calor, temperatura y expansión | Por qué el motor tiene una temperatura ideal (≈ 90 °C); dilatación; tapón del radiador presurizado. | 30 |
| 2.7 | Palancas, engranes y relaciones | Relación de engranes, multiplicación de par a cambio de velocidad, poleas. | 40 |
| 2.8 | Unidades del mundo automotriz | HP, CV, kW, N·m, lb·ft, psi, bar, kPa, cc, L, pulgadas cúbicas, km/L, L/100 km y mpg. | 30 |

- **Prácticas:** 🟢 medir el brazo de la llave y calcular el par aplicado; 🟢 empujar un carro en neutral en piso plano (con ayuda) para sentir la inercia.
- **Calculadoras:** C3 Par y potencia, C12 Conversor, C14 Relación peso/potencia.
- **Evaluación:** quiz de 15 preguntas con problemas numéricos (25 min).

#### M3. El motor de combustión I: cómo funciona — 6 h 30 min
**Objetivo:** explicar las partes del motor, el ciclo de 4 tiempos, la distribución y la combustión, y leer una ficha técnica.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 3.1 ★ | Qué es un motor de combustión interna | Combustión interna frente a externa; Lenoir, Otto (1876) y Daimler; idea general: explosiones controladas que empujan pistones. | 30 |
| 3.2 ★ | Partes fijas | Bloque, camisas o cilindros, cabeza (culata), cárter, empaques, tapa de punterías. | 40 |
| 3.3 ★ | Partes móviles | Pistón, anillos (compresión y aceite), perno, biela, cigüeñal, volante; cómo el vaivén se convierte en giro. | 40 |
| 3.4 ★ | El ciclo de 4 tiempos | Admisión, compresión, explosión y escape, paso a paso; dos vueltas de cigüeñal por ciclo; PMS y PMI. | 50 |
| 3.5 ★ | La distribución | Árbol de levas (SOHC/DOHC), válvulas, resortes, buzos; banda o cadena de tiempo; qué pasa si se rompe (motores de interferencia); distribución variable (VVT). | 45 |
| 3.6 | Cilindrada y relación de compresión | Diámetro × carrera × cilindros; relación típica en gasolina (9–13:1) y en diésel (15–22:1); ejemplos resueltos. | 40 |
| 3.7 | Combustión y mezcla aire-combustible | Mezcla estequiométrica 14,7:1, lambda, mezcla rica y pobre, y sus efectos. | 40 |
| 3.8 | Detonación, preencendido y octanaje | El «cascabeleo», qué mide el octanaje (RON/AKI), cuándo vale la pena la gasolina premium y cuándo no. | 35 |
| 3.9 | Curvas de par y potencia | Leer una ficha técnica y una gráfica de dinamómetro; rango útil de rpm; zona roja. | 40 |

- **Prácticas:** 🟢 identificar la tapa de punterías, la cabeza y el múltiple en tu carro; 🟢 escuchar el ralentí y contar las rpm en el tacómetro.
- **Simulaciones:** S2 Motor de 4 tiempos animado (rpm ajustables, vista en corte, chispa, válvulas). **Calculadoras:** C1 Cilindrada, C2 Relación de compresión, C3 Par y potencia.
- **Evaluación:** quiz de 20 preguntas (30 min), con ordenar los tiempos del ciclo y señalar piezas en el corte.

#### M4. El motor de combustión II: tipos de motor — 6 h 25 min
**Objetivo:** comparar configuraciones, motores de gasolina y diésel, y otros tipos de motor y de combustible.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 4.1 ★ | Configuraciones | En línea, V, bóxer y W; ventajas, tamaño, vibración y dónde se usan. | 40 |
| 4.2 | Cilindros, orden de encendido y balance | 3, 4, 6 y 8 cilindros; orden 1-3-4-2; ejes de balance; por qué suena distinto un V8. | 35 |
| 4.3 ★ | El motor de gasolina en detalle | Encendido por chispa, mezcla controlada por mariposa, rango de rpm y usos. | 35 |
| 4.4 ★ | El motor diésel | Encendido por compresión, inyección directa a alta presión, bujías incandescentes, ausencia de mariposa y par a bajas rpm. | 45 |
| 4.5 ★ | Gasolina frente a diésel | Tabla comparativa de par, consumo, costo, mantenimiento, ruido, emisiones y uso ideal (ciudad, carretera, carga). | 35 |
| 4.6 | El motor de 2 tiempos | Lumbreras, mezcla con aceite; motos, podadoras y por qué casi desapareció en los carros. | 35 |
| 4.7 | El motor rotativo Wankel | Rotor triangular, ventajas (suavidad, tamaño) y problemas (sellos de vértice, consumo). | 30 |
| 4.8 | Aspirado frente a sobrealimentado | Introducción al turbo y al supercargador; *downsizing*. | 30 |
| 4.9 | Otros combustibles | Gas LP, gas natural vehicular (GNV), etanol y motores flex, biodiésel e hidrógeno de combustión. | 35 |
| 4.10 ★ | Híbridos y eléctricos: la idea | Presentación general y comparación con los motores de combustión; se profundiza en M16. | 35 |

- **Prácticas:** 🟢 identificar la configuración y el combustible de tu motor (manual o ficha técnica); 🟢 comparar dos fichas técnicas.
- **Simulaciones:** S3 Gasolina frente a diésel, S4 Configuraciones y orden de encendido. **Calculadoras:** C1, C3, C6 Rendimiento y costo de combustible.
- **Evaluación:** quiz de 20 preguntas (30 min) + **certificado de Nivel 1**.

---

### NIVEL 2 · Los sistemas que hacen vivir al motor

#### M5. Sistema de combustible y admisión — 5 h 25 min
**Objetivo:** explicar cómo llegan el combustible y el aire al motor, en sistemas antiguos y modernos, incluido el turbo.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 5.1 ★ | Del tanque al motor | Tanque, bomba eléctrica sumergida, filtro, líneas, riel y regulador de presión. | 35 |
| 5.2 | El carburador | Venturi, chiclés, flotador, ahogador (choke); por qué importa para los clásicos. | 40 |
| 5.3 ★ | Inyección electrónica de gasolina | Monopunto, multipunto e inyección directa; cómo decide la ECU cuánto inyectar. | 45 |
| 5.4 | Inyección diésel | Bomba rotativa, inyector-bomba, *common rail*; presiones de más de 1 500 bar; peligro de los chorros a alta presión 🔴. | 40 |
| 5.5 | Admisión de aire | Filtro, ductos, sensor MAF, cuerpo de aceleración (mariposa) y múltiple de admisión. | 35 |
| 5.6 ★ | El turbocompresor | Turbina y compresor movidos por los gases de escape, presión de soplado, válvula de alivio (wastegate), *lag*, enfriamiento y cuidados (no apagar de golpe tras exigirlo). | 40 |
| 5.7 | Supercargador e intercooler | Compresor movido por banda; por qué enfriar el aire da más potencia. | 30 |
| 5.8 | Fallas comunes del sistema de combustible | Bomba débil, filtro tapado, inyectores sucios, gasolina contaminada; síntomas. | 35 |

- **Prácticas:** 🟢 localizar el filtro de aire, el MAF y el cuerpo de aceleración; 🟡 inspeccionar el filtro de aire; 🟢 escuchar el cebado de la bomba al girar la llave.
- **Simulaciones:** S5 Mezcla aire-combustible y lambda, S6 Turbo. **Calculadoras:** C6.
- **Evaluación:** quiz de 15 preguntas (25 min).

#### M6. Encendido y computadora del motor — 5 h 35 min
**Objetivo:** explicar el encendido, la ECU, los sensores y actuadores, y leer códigos OBD-II.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 6.1 ★ | La bujía y la chispa | Partes de la bujía, grado térmico, calibración y lectura de bujías usadas. | 35 |
| 6.2 | Del distribuidor a la bobina por cilindro | Platinos, distribuidor, encendido electrónico y bobinas individuales; tiempo de encendido y avance. | 35 |
| 6.3 ★ | La computadora del motor (ECU) | Entradas, procesamiento, salidas; mapas; por qué un carro moderno es una red de computadoras. | 40 |
| 6.4 ★ | Sensores principales | MAF, MAP, TPS, CKP, CMP, sensor de O₂, ECT, IAT y sensor de detonación: qué miden y qué pasa cuando fallan. | 50 |
| 6.5 | Actuadores | Inyectores, bobinas, mariposa electrónica, válvula IAC, VVT y ventiladores. | 35 |
| 6.6 ★ | OBD-II y el testigo «Check Engine» | Qué es OBD-II, conector de 16 pines, testigo fijo o parpadeante (¡parpadeante = detenerse pronto!). | 40 |
| 6.7 | Leer códigos con un escáner | Estructura P0xxx, B, C y U; datos en vivo; *freeze frame*; borrar códigos no es reparar. | 40 |
| 6.8 | Ciclo cerrado, ajustes de combustible y modo de emergencia | Ajustes de corto y largo plazo (STFT/LTFT), monitores de preparación, modo de emergencia (limp mode). | 35 |

- **Prácticas:** 🟢 localizar el conector OBD-II; 🟢 leer códigos con un escáner económico o con el escáner virtual; 🟡 revisar una bujía (motor frío).
- **Simulaciones:** S7 ECU y sensores (mover sensores y ver la respuesta), S17 Escáner OBD-II virtual.
- **Extra:** fichas de 60 códigos OBD-II comunes.
- **Evaluación:** quiz de 15 preguntas (25 min).

#### M7. Lubricación y refrigeración — 5 h 20 min
**Objetivo:** explicar cómo se lubrica y se enfría el motor, elegir el aceite y el refrigerante correctos y actuar ante un sobrecalentamiento.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 7.1 ★ | Por qué el motor necesita aceite | Lubricar, enfriar, limpiar, sellar y proteger; qué pasa sin aceite (motor «desvielado»). | 30 |
| 7.2 ★ | El sistema de lubricación | Cárter, bomba, filtro, conductos, sensor de presión y testigo de aceite. | 35 |
| 7.3 ★ | Tipos de aceite y cómo leer la etiqueta | Viscosidad SAE (5W-30), normas API, ACEA e ILSAC; mineral, semisintético y sintético; especificación del fabricante. | 40 |
| 7.4 ★ | El sistema de refrigeración | Radiador, bomba de agua, termostato, ventilador, depósito, mangueras y tapón presurizado. | 40 |
| 7.5 | Refrigerante (anticongelante) | Tipos (IAT, OAT, HOAT), colores que no significan nada por sí solos, mezcla 50/50, toxicidad (sabe dulce: peligro para niños y mascotas). | 35 |
| 7.6 ★ | Sobrecalentamiento: causas y qué hacer | Fugas, termostato, ventilador, bomba; **nunca abrir el radiador caliente** 🔴; pasos seguros. | 40 |
| 7.7 | Junta de cabeza y otras fallas graves | Síntomas (humo blanco, aceite «achocolatado», burbujas), pruebas y costos. | 35 |
| 7.8 | Calefacción y aire acondicionado | Núcleo de calefacción, compresor, condensador, evaporador; gas refrigerante solo en el taller 🔴. | 40 |

- **Prácticas:** 🟢 revisar el nivel de aceite con la bayoneta (varilla); 🟢 revisar el nivel de refrigerante en frío; 🟢 leer la etiqueta de un aceite.
- **Simulaciones:** S8 Termostato y circulación del refrigerante. **Calculadoras:** C9 Mezcla de anticongelante.
- **Evaluación:** quiz de 15 preguntas (25 min).

#### M8. Escape y emisiones — 4 h 30 min
**Objetivo:** explicar el recorrido de los gases, los sistemas anticontaminantes y lo que dicen el humo y el sonido del escape.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 8.1 ★ | Recorrido del escape | Múltiple, tubos, resonador, silenciador (mofle), soportes y empaques. | 35 |
| 8.2 ★ | El convertidor catalítico | Catalizador de tres vías, temperatura de trabajo, por qué se roba y por qué no se debe quitar. | 35 |
| 8.3 | Sensores de oxígeno | Sensor antes y después del catalizador; señal en vivo; cómo controlan la mezcla. | 30 |
| 8.4 | EGR, PCV y EVAP | Recirculación de gases, ventilación del cárter y control de vapores (tapón de gasolina mal cerrado = Check Engine). | 40 |
| 8.5 | Emisiones del diésel | Filtro de partículas (DPF) y regeneración, SCR y urea (AdBlue/DEF). | 40 |
| 8.6 ★ | Contaminantes y normas | CO, HC, NOx, partículas y CO₂; normas Euro y EPA; verificación vehicular, ITV y RTV. | 35 |
| 8.7 | Leer el humo y el sonido | Humo blanco, azul y negro; fugas de escape; ruidos metálicos. Se profundiza en M19. | 30 |

- **Prácticas:** 🟢 observar el humo en un arranque en frío; 🟢 revisar el tapón de gasolina.
- **Simulaciones:** S7 (lectura del sensor O₂). **Calculadoras:** C6 (CO₂ por km).
- **Evaluación:** quiz de 15 preguntas (25 min) + **certificado de Nivel 2**.

---

### NIVEL 3 · Del motor a las ruedas: tren motriz y chasis

#### M9. Transmisión manual y embrague — 5 h 20 min
**Objetivo:** explicar el embrague y la caja manual por dentro, calcular las relaciones y manejar estándar cuidando la transmisión.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 9.1 ★ | Por qué un carro necesita transmisión | Rango útil de rpm contra rango de velocidades; multiplicación de par; reversa. | 35 |
| 9.2 ★ | El embrague (clutch) | Volante, disco, plato de presión, collarín; cómo une y separa el motor de la caja. | 40 |
| 9.3 | Mando del embrague | Por cable o hidráulico (cilindro maestro y esclavo); ajuste del pedal. | 30 |
| 9.4 ★ | La caja manual por dentro | Eje primario, intermedio y secundario; engranes helicoidales; sincronizadores; horquillas; reversa. | 45 |
| 9.5 | Relaciones de marcha y velocidad | Relación de cada marcha × relación final; velocidad a ciertas rpm; ejemplos resueltos. | 40 |
| 9.6 ★ | Manejar estándar bien | Arrancar, cambiar suave, pendientes, freno de motor, punta-talón; malos hábitos (pie en el clutch). | 40 |
| 9.7 | Fallas del embrague y la caja manual | Patina, vibra, rechina, cuesta meter cambios, se bota la marcha; cuánto suele durar un clutch. | 35 |
| 9.8 | Volante bimasa y embragues de alto desempeño | Para qué sirve el bimasa, sus fallas; discos cerámicos y de doble disco. | 30 |

- **Prácticas:** 🟢 identificar el punto de fricción en un carro estándar (estacionado, en piso plano); 🟢 revisar el nivel del líquido de embrague (si es hidráulico).
- **Simulaciones:** S9 Embrague y caja manual (palanca en H, engranes en vivo). **Calculadoras:** C4 Relaciones y velocidad por marcha.
- **Evaluación:** quiz de 15 preguntas (25 min).

#### M10. Transmisión automática, CVT, diferencial y tracción — 6 h 40 min
**Objetivo:** explicar las transmisiones automáticas, el diferencial y los sistemas de tracción, y usarlos correctamente.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 10.1 ★ | El convertidor de par | Bomba, turbina, estator; acoplamiento hidráulico; embrague de bloqueo. | 40 |
| 10.2 ★ | Engranes planetarios | Sol, satélites, portasatélites, corona; cómo se obtienen varias relaciones; embragues y bandas. | 40 |
| 10.3 | Control hidráulico y electrónico | Cuerpo de válvulas, solenoides, módulo TCM; aprendizaje adaptativo. | 35 |
| 10.4 ★ | La CVT | Poleas variables y banda o cadena; ventajas, límites y cuidados. | 35 |
| 10.5 | Doble embrague y manual automatizada | DCT en seco y en aceite; comportamiento en tráfico. | 35 |
| 10.6 ★ | Usar bien una automática | P, R, N, D y modo manual; no poner P en movimiento; uso en bajadas y remolque. | 30 |
| 10.7 ★ | El diferencial | Por qué las ruedas giran distinto en curva; diferencial abierto, autoblocante (LSD) y bloqueable. | 40 |
| 10.8 | Flechas, homocinéticas y cardán | Juntas homocinéticas (CV) y sus cubrepolvos; crucetas; el clic al dar vuelta. | 35 |
| 10.9 ★ | Tracción delantera, trasera, 4x4 y AWD | Caja de transferencia, 4H/4L, *hubs*, diferencial central; cuándo usar cada modo. | 45 |
| 10.10 | Fallas de la automática y aceite ATF | Patina, golpea, tarda en entrar; revisar y cambiar el ATF; cuándo es la computadora y cuándo la mecánica. | 35 |

- **Prácticas:** 🟢 revisar el aceite ATF (si tu carro tiene bayoneta), según el manual; 🟢 identificar el tipo de tracción de tu carro; 🟡 inspeccionar los cubrepolvos de las homocinéticas (carro sobre rampas o torres).
- **Simulaciones:** S10 Automática planetaria, S11 Diferencial en curva. **Calculadoras:** C4.
- **Evaluación:** quiz de 20 preguntas (30 min).

#### M11. Frenos — 5 h 50 min
**Objetivo:** explicar cómo funcionan los frenos hidráulicos, de disco y de tambor, el ABS y el ESC, y reconocer el desgaste y las fallas.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 11.1 ★ | Cómo se detiene un carro | Energía cinética convertida en calor; por qué los frenos se calientan y se cristalizan. | 30 |
| 11.2 ★ | El sistema hidráulico | Pedal, servofreno (booster), cilindro maestro, líneas, circuito en diagonal; principio de Pascal. | 40 |
| 11.3 ★ | Frenos de disco | Caliper flotante y fijo, pastillas (balatas), discos ventilados; materiales. | 40 |
| 11.4 | Frenos de tambor | Zapatas, cilindro de rueda, resortes, autoajuste; dónde se siguen usando. | 35 |
| 11.5 ★ | Líquido de frenos | DOT 3, 4, 5.1 y 5 (no se mezcla con los demás); absorbe humedad; cambio cada 2 años como referencia. | 30 |
| 11.6 ★ | ABS, control de tracción y ESC | Cómo funcionan, cómo se sienten al actuar (pedal que vibra), cómo frenar con ABS. | 40 |
| 11.7 | Freno de mano y freno de motor | Mecánico y eléctrico; freno de motor en bajadas. | 30 |
| 11.8 ★ | Señales de desgaste y fallas | Rechinido (testigo de desgaste), vibración (disco alabeado), pedal esponjoso o que se va al fondo, jala hacia un lado; cuándo es urgente. | 40 |
| 11.9 | Distancia de frenado | Distancia de reacción más distancia de frenado (v²/2μg); efecto de la velocidad, la lluvia y las llantas. | 35 |

- **Prácticas:** 🟢 revisar el nivel y el color del líquido de frenos; 🟢 ver el grosor de las pastillas a través del rin; 🟡 cambio de pastillas explicado paso a paso, con revisión final por un profesional; 🔴 purgado con escáner en sistemas ABS (se explica).
- **Simulaciones:** S12 Frenos hidráulicos y ABS. **Calculadoras:** C7 Distancia de frenado.
- **Evaluación:** quiz de 20 preguntas (30 min), con preguntas críticas de seguridad.

#### M12. Suspensión y dirección — 6 h 00 min
**Objetivo:** explicar los tipos de suspensión y dirección, la geometría básica y las fallas más comunes.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 12.1 ★ | Para qué sirve la suspensión | Confort, agarre y control; masa suspendida y no suspendida. | 30 |
| 12.2 ★ | Resortes | Helicoidales, muelles de hojas (pickups), barras de torsión, neumática; dureza. | 40 |
| 12.3 ★ | Amortiguadores y struts | Cómo controlan el rebote; McPherson; de gas y de aceite; la prueba del rebote. | 40 |
| 12.4 | Tipos de suspensión | Eje rígido, eje de torsión, independiente, doble horquilla, multilink; ventajas en carretera y fuera de ella. | 40 |
| 12.5 | Estabilizadoras, bujes y rótulas | Barra estabilizadora y sus tornillos (links), bujes de goma o poliuretano, rótulas y terminales. | 35 |
| 12.6 ★ | Mecanismos de dirección | Cremallera y piñón; caja de recirculación de bolas (pickups y clásicos); columna. | 35 |
| 12.7 | Dirección asistida | Hidráulica (bomba, líquido) contra eléctrica (EPS); fallas típicas. | 35 |
| 12.8 | Geometría y comportamiento | Ackermann, subviraje y sobreviraje, transferencia de peso. | 35 |
| 12.9 ★ | Fallas de suspensión y dirección | Golpeteos en baches, carro que se va de lado, volante con juego, desgaste irregular de llantas. | 40 |

- **Prácticas:** 🟢 prueba del rebote en cada esquina; 🟢 revisar el líquido de dirección hidráulica; 🟡 revisar el juego de las ruedas (carro sobre torres).
- **Simulaciones:** S13 Suspensión en baches (resorte y amortiguador ajustables), S14 Dirección y Ackermann.
- **Evaluación:** quiz de 20 preguntas (30 min).

#### M13. Llantas, rines y alineación — 5 h 45 min
**Objetivo:** leer una llanta, mantener la presión correcta, interpretar el desgaste y entender la alineación y el balanceo.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 13.1 ★ | Anatomía de la llanta | Banda de rodadura, costado, talón, cinturones, radial contra diagonal. | 30 |
| 13.2 ★ | Leer el costado | Ejemplo «205/55 R16 91V»: ancho, perfil, construcción, rin, índice de carga y de velocidad; código DOT y fecha (semana/año); llantas viejas aunque estén nuevas. | 40 |
| 13.3 ★ | Presión correcta y TPMS | Dónde está la presión correcta (no la del costado), medir en frío, efectos de baja y alta presión, sensores TPMS. | 35 |
| 13.4 | Tipos de llanta | De verano, de invierno, todo clima, AT y MT para pickups, run-flat, de bajo consumo. | 35 |
| 13.5 ★ | Desgaste y qué significa | Centro, orillas, un lado, en escalón; testigo de desgaste (TWI) y profundidad mínima legal (≈ 1,6 mm); prueba de la moneda. | 35 |
| 13.6 | Rotación y balanceo | Patrones de rotación; balanceo con pesas; vibración en el volante a cierta velocidad. | 30 |
| 13.7 ★ | Alineación | Convergencia y divergencia, camber y caster con diagramas; cuándo alinear. | 45 |
| 13.8 | Rines | Diámetro, ancho, *offset* (ET), barrenación (PCD), centro; acero contra aluminio; tuercas de seguridad. | 35 |
| 13.9 | Cambiar de medida | Diámetro total, error del velocímetro, roce con la salpicadera, consumo. | 30 |

- **Prácticas:** 🟢 leer el costado de tus llantas y su fecha; 🟢 medir y ajustar la presión; 🟢 medir la profundidad de la banda; 🟢 inspeccionar la llanta de refacción.
- **Simulaciones:** S15 Alineación (ajustar ángulos y ver el desgaste resultante). **Calculadoras:** C5 Medida de llanta y velocímetro, C8 Presión psi/kPa/bar.
- **Evaluación:** quiz de 20 preguntas (30 min) + **certificado de Nivel 3**.

---

### NIVEL 4 · Electricidad, electrónica y carros eléctricos

#### M14. Sistema eléctrico, batería y arranque — 5 h 40 min
**Objetivo:** explicar la batería, el arranque y la carga, usar el multímetro en el carro y resolver fallas eléctricas comunes.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 14.1 ★ | Electricidad básica para el carro | Voltaje, corriente y resistencia; sistema de 12 V; tierra a chasis; circuito completo. Remite al sitio «Cómo funciona la electricidad». | 40 |
| 14.2 ★ | La batería | Plomo-ácido, AGM y EFB (start-stop); qué significan 12,6 V, Ah y CCA; vida útil; ácido y gases 🟡. | 40 |
| 14.3 ★ | El sistema de arranque | Marcha (motor de arranque), bendix, solenoide, relevador, switch; por qué consume más de 100 A. | 40 |
| 14.4 ★ | El sistema de carga | Alternador, regulador, banda; voltaje correcto con el motor encendido (≈ 13,8–14,7 V); testigo de batería. | 40 |
| 14.5 | Fusibles, relevadores y diagramas | Tipos de fusible, cajas de fusibles, cómo funciona un relevador, leer un diagrama sencillo. | 40 |
| 14.6 ★ | El multímetro en el carro | Voltaje en reposo y con el motor encendido, caída de tensión en los cables, consumo parásito. | 45 |
| 14.7 ★ | Pasar corriente con seguridad | Orden de conexión de los cables (el último a tierra del chasis, lejos de la batería), arrancador portátil, errores peligrosos. | 30 |
| 14.8 | Fallas eléctricas comunes | No arranca, solo hace clic, se descarga de noche, luces que bajan; árbol de decisiones. | 40 |

- **Prácticas:** 🟢 medir el voltaje de la batería en reposo y con el motor encendido; 🟢 localizar la caja de fusibles e identificar los fusibles con el diagrama de la tapa; 🟡 limpiar los bornes (desconectar primero el negativo).
- **Simulaciones:** S16 Circuito eléctrico del carro (batería, marcha, alternador y consumos). **Calculadoras:** C13 Batería y caída de tensión.
- **Evaluación:** quiz de 15 preguntas (25 min).

#### M15. Luces, confort y electrónica de seguridad — 4 h 20 min
**Objetivo:** explicar la iluminación, los accesorios eléctricos, la red CAN y los sistemas de seguridad activa y pasiva.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 15.1 | Iluminación | Halógeno, xenón (HID) y LED; legalidad; alinear los faros contra una pared; faros opacos. | 35 |
| 15.2 | Accesorios eléctricos | Limpiaparabrisas (Mary Anderson), vidrios eléctricos, seguros, claxon, espejos. | 30 |
| 15.3 | Las redes del carro | Bus CAN, módulos (ECU, TCM, BCM, ABS), por qué un fallo «raro» puede venir de una red. | 35 |
| 15.4 ★ | Seguridad pasiva | Jaula de seguridad, zonas de deformación, cinturón de 3 puntos (Nils Bohlin), bolsas de aire y pretensores 🔴, cabeceras, sillas infantiles. | 40 |
| 15.5 ★ | Seguridad activa y ADAS | Frenado autónomo, alerta y mantenimiento de carril, crucero adaptativo, punto ciego, cámaras; sus límites y la calibración tras cambiar el parabrisas. | 40 |
| 15.6 | Inmovilizador, llaves y alarmas | Llaves con transpondedor, llave inteligente, robo por relevo y cómo protegerse. | 30 |
| 15.7 | Infoentretenimiento y conectividad | Pantallas, Android Auto/CarPlay, actualizaciones a distancia y privacidad de datos. | 25 |

- **Prácticas:** 🟢 revisar todas las luces con ayuda de otra persona; 🟢 verificar el testigo de la bolsa de aire al arrancar; 🟢 ajustar bien la cabecera y el cinturón.
- **Evaluación:** quiz de 15 preguntas (25 min).

#### M16. Híbridos y eléctricos — 5 h 10 min
**Objetivo:** explicar los tipos de electrificación, sus componentes, la carga y las reglas de seguridad con alto voltaje.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 16.1 ★ | Tipos de electrificación | Microhíbrido (MHEV), híbrido (HEV), híbrido enchufable (PHEV), eléctrico de batería (BEV) y de celda de hidrógeno (FCEV). | 35 |
| 16.2 ★ | Motor eléctrico e inversor | Motor síncrono y de inducción, inversor de CD a CA, par instantáneo, una sola marcha. | 40 |
| 16.3 ★ | Baterías de alto voltaje | Celdas de litio, kWh frente a kW, autonomía, gestión térmica, degradación y garantía. | 40 |
| 16.4 | Frenado regenerativo | Recuperar energía al frenar; conducción con un solo pedal; por qué duran más las pastillas. | 30 |
| 16.5 | Cómo funciona un híbrido | En serie, en paralelo y con divisor de potencia (planetario); modos de manejo. | 40 |
| 16.6 | La carga | Niveles 1, 2 y carga rápida en CD; conectores (Tipo 1, Tipo 2, CCS, NACS); tiempo y costo. | 35 |
| 16.7 ★ | Seguridad con alto voltaje | Cables naranjas de 200–800 V: **nunca tocar** 🔴; qué sí puede hacer el dueño; vehículos accidentados. | 30 |
| 16.8 | Mantenimiento y compra de un eléctrico usado | Qué cambia (menos aceite, más llantas), revisar el estado de salud de la batería (SOH). | 35 |

- **Prácticas:** 🟢 identificar los cables naranjas en un diagrama; 🟢 comparar el costo por km entre gasolina y eléctrico.
- **Calculadoras:** C6 (modo eléctrico: kWh/100 km), C17 Tiempo y costo de carga.
- **Evaluación:** quiz de 15 preguntas (25 min) + **certificado de Nivel 4**.

---

### NIVEL 5 · Manos a la obra: mantenimiento, diagnóstico y seguridad

#### M17. Herramientas y seguridad en el taller — 4 h 15 min
**Objetivo:** trabajar en el carro de forma segura y elegir las herramientas básicas.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 17.1 ★ | Reglas de seguridad en el garaje | Ventilación (monóxido de carbono), fuego, ventilador que arranca solo, partes calientes, ropa, joyas, extintor. | 35 |
| 17.2 ★ | Levantar el carro sin riesgo | Gato de tijera y de patín, puntos de apoyo, torres, rampas, calzas; **nunca bajo el gato solo**. | 40 |
| 17.3 ★ | Herramientas básicas | Llaves españolas y de estrías, dados y matraca, desarmadores, pinzas; medidas métricas y en pulgadas. | 35 |
| 17.4 | Torquímetro y apriete correcto | Por qué importa el par de apriete; apretar las tuercas de rueda en cruz. | 35 |
| 17.5 | Herramientas de diagnóstico | Multímetro, escáner OBD-II, probador de batería, manómetro de llantas, lámpara. | 30 |
| 17.6 | Fluidos peligrosos y residuos | Aceite usado, refrigerante, líquido de frenos y baterías: cómo guardarlos y dónde entregarlos. | 30 |
| 17.7 | Arma tu kit según tu presupuesto | Kit básico, intermedio y avanzado con costos editables. | 25 |

- **Prácticas:** 🟢 localizar los puntos de apoyo del gato en tu carro (manual); 🟡 levantar una esquina y colocar una torre (con supervisión).
- **Simulaciones:** S20 Taller virtual (colocar el gato y las torres en el punto correcto).
- **Evaluación:** quiz de 15 preguntas (25 min), con preguntas críticas de seguridad obligatorias.

#### M18. Mantenimiento básico que cualquiera puede hacer — 7 h 40 min
**Objetivo:** aplicar un plan de mantenimiento y hacer las tareas básicas con seguridad.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 18.1 ★ | El plan de mantenimiento | Servicio normal contra severo (ciudad, polvo, viajes cortos), intervalos por km y por tiempo. | 35 |
| 18.2 ★ | La revisión semanal de 10 minutos | Niveles, llantas, luces, limpiadores y fugas bajo el carro; lista imprimible. | 30 |
| 18.3 ★ | Revisar y rellenar fluidos | Aceite, refrigerante, frenos, dirección, embrague y limpiadores: qué líquido va en cada depósito y qué pasa si te equivocas. | 40 |
| 18.4 ★ | Cambio de aceite y filtro paso a paso 🟡 | Herramientas, motor tibio (no caliente), tapón, empaque, filtro, cantidad, revisión de fugas, reinicio del indicador, desecho. | 50 |
| 18.5 ★ | Filtro de aire y filtro de cabina 🟢 | Ubicación, cuándo cambiarlos, sentido de montaje. | 30 |
| 18.6 ★ | Cambiar una llanta ponchada 🟡 | Lugar seguro, triángulos, aflojar antes de levantar, apriete en cruz, refacción temporal (*galleta*) y su límite de velocidad. | 40 |
| 18.7 | Limpiadores, focos y fusibles 🟢 | Cambiar plumas, focos comunes y fusibles con el amperaje correcto. | 35 |
| 18.8 | Revisar y limpiar la batería 🟡 | Bornes, sulfato, sujeción, prueba de voltaje. | 30 |
| 18.9 | Bujías: revisar y cambiar 🟡 | Motor frío, calibración, par de apriete, no cruzar la rosca; cuándo dejarlo al taller. | 45 |
| 18.10 | Bandas y mangueras 🟢 | Grietas, tensión, ruidos; banda de tiempo (dejarla al taller). | 30 |
| 18.11 | Cuidado de la carrocería y el interior | Lavado, encerado, prevenir el óxido, limpiar el chasis tras sal o lodo, cuidar los plásticos. | 35 |
| 18.12 ★ | Bitácora y qué dejar al taller | Registrar cada servicio en «Mi garaje»; tabla «Hazlo tú / Taller». | 30 |

- **Prácticas:** todas las anteriores, con ficha y versión simulada para quien no tenga carro.
- **Simulaciones:** S20 Taller virtual (ordenar los pasos del cambio de aceite y del cambio de llanta). **Calculadoras:** C11 Plan de mantenimiento personal.
- **Evaluación:** quiz de 20 preguntas (30 min).

#### M19. Diagnóstico por síntomas — 6 h 10 min
**Objetivo:** seguir un método para diagnosticar fallas por testigos, ruidos, olores, humo, fugas y vibraciones, y hablar con el mecánico con datos.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 19.1 ★ | El método de diagnóstico | Observar, preguntar (cuándo, cómo, desde cuándo), aislar, probar, confirmar; no cambiar piezas «a ver si es eso». | 35 |
| 19.2 ★ | Testigos del tablero | Rojo = detente; amarillo = revisa pronto; verde o azul = informativo; los 40 testigos más comunes. | 35 |
| 19.3 | Ruidos | Chillido (banda), rechinido (frenos), golpeteo (suspensión), zumbido que crece con la velocidad (balero), clic al girar (homocinética), cascabeleo. | 40 |
| 19.4 | Olores | Quemado (aceite, clutch, frenos), dulce (refrigerante), gasolina (fuga 🔴), huevo podrido (catalizador), plástico quemado (corto circuito). | 30 |
| 19.5 ★ | El humo del escape | Blanco (vapor normal o refrigerante), azul (aceite), negro (mezcla rica); diésel. | 30 |
| 19.6 | Fugas | Identificar el líquido por color, olor, textura y lugar; prueba del cartón bajo el carro. | 30 |
| 19.7 | Vibraciones y jaloneos | En el volante, en el asiento, al frenar, al acelerar, en ralentí; fallo de encendido (misfire). | 35 |
| 19.8 ★ | El carro no arranca | Árbol de diagnóstico: no hace nada / hace clic / gira y no prende / prende y se apaga. | 40 |
| 19.9 | Consumo excesivo | De combustible (presión de llantas, sensores, hábitos) y de aceite (anillos, sellos, fugas). | 35 |
| 19.10 | Cómo hablar con el mecánico | Describir síntomas, pedir el presupuesto por escrito, pedir las piezas viejas, segundas opiniones, señales de abuso. | 30 |

- **Prácticas:** 🟢 prueba del cartón durante una noche; 🟢 grabar un ruido y describirlo con la plantilla.
- **Simulaciones:** S19 Diagnóstico por síntomas (árbol interactivo con 30 casos), S17 Escáner OBD-II.
- **Extra:** 40 fichas de fallas (síntoma, causas probables de la más a la menos común, prueba, urgencia y costo editable).
- **Evaluación:** quiz de 20 preguntas (30 min) basado en casos.

#### M20. Seguridad y qué hacer ante fallas comunes — 5 h 55 min
**Objetivo:** actuar con seguridad ante emergencias en el camino y manejar de forma defensiva y eficiente.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 20.1 ★ | El kit de emergencia | Triángulos o chaleco, gato y llave, cables o arrancador, linterna, botiquín, extintor, agua, manómetro; lista imprimible. | 25 |
| 20.2 ★ | Ponchadura o reventón | Sujetar el volante, no frenar de golpe, salir del camino, señalizar; cuándo no cambiarla tú (autopista sin acotamiento). | 35 |
| 20.3 ★ | Sobrecalentamiento en el camino | Apagar el A/C, encender la calefacción, detenerse, esperar, no abrir el radiador caliente 🔴. | 30 |
| 20.4 ★ | Falla de frenos | Bombear, bajar marchas, freno de mano gradual, rampas de emergencia, rozar contra un obstáculo como último recurso. | 35 |
| 20.5 | Otras fallas graves | Pérdida de la dirección asistida, acelerador trabado (neutral y frenar), el motor se apaga en marcha, fallo de luces de noche. | 35 |
| 20.6 ★ | Batería muerta lejos de casa | Pasar corriente, arrancador portátil, empujar un estándar (cuándo sí y cuándo no), servicio de asistencia. | 25 |
| 20.7 ★ | Qué hacer en un accidente | Asegurar el lugar, señalizar, llamar al 911 o al 112, no mover a los heridos salvo peligro, datos y fotos, seguro y ajustador. | 40 |
| 20.8 | Incendio en el carro | Detenerse, apagar el motor, sacar a todos, alejarse; no abrir el cofre si sale humo; uso del extintor (PAS). | 30 |
| 20.9 | Manejar con lluvia, niebla y de noche | Aquaplaning, distancia de seguimiento, luces correctas, cruzar agua (no si no ves el fondo). | 35 |
| 20.10 | Conducción defensiva y eficiente | Regla de los 3 segundos, puntos ciegos, fatiga y alcohol, ahorro de combustible al manejar. | 35 |

- **Prácticas:** 🟢 armar el kit de emergencia con la lista; 🟢 ensayar en seco dónde está cada cosa en tu carro.
- **Simulaciones:** escenarios «¿Qué harías?» (12 situaciones con decisiones y consecuencias). **Calculadoras:** C7 Distancia de frenado.
- **Evaluación:** quiz de 20 preguntas con preguntas críticas obligatorias (30 min) + **certificado de Nivel 5**.

---

### NIVEL 6 · Comprar, modificar y restaurar

#### M21. Cómo revisar y elegir un carro usado — 6 h 30 min
**Objetivo:** elegir, revisar, probar y negociar un carro usado, evitando fraudes.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 21.1 ★ | Necesidades y presupuesto | Uso real, costo total de propiedad (compra, seguro, impuestos, combustible, mantenimiento, depreciación). | 35 |
| 21.2 | Investigar modelos | Fiabilidad, fallas conocidas por modelo y año, disponibilidad y precio de refacciones, consumo y seguro. | 35 |
| 21.3 ★ | Documentos | Factura o título, impuestos y tenencias, verificaciones, VIN en carrocería y papeles, reporte de robo y adeudos (con la consulta oficial de cada país). | 40 |
| 21.4 ★ | Revisión exterior | Diferencias de tono en la pintura, separaciones irregulares entre paneles, masilla (prueba con imán), óxido, chasis, vidrios con fechas distintas, llantas. | 40 |
| 21.5 ★ | Revisión bajo el cofre y en frío | Exigir el motor frío; aceite, refrigerante, fugas, humo al arrancar, ruidos, bandas y señales de reparaciones recientes. | 40 |
| 21.6 | Interior y electrónica | Desgaste congruente con el kilometraje, olor a humedad, testigos al arrancar, A/C, vidrios y todos los botones. | 30 |
| 21.7 ★ | Prueba de manejo | Arranque, cambios, frenos, dirección, ruidos en baches, vibraciones, temperatura tras 20 minutos. | 40 |
| 21.8 | Escaneo y mecánico de confianza | Escaneo OBD-II (monitores recién borrados), inspección profesional antes de comprar. | 30 |
| 21.9 | Señales de fraude | Odómetro alterado, carros inundados (lodo bajo la alfombra, óxido en los rieles de los asientos), carros rescatados o reconstruidos, clonación de VIN. | 35 |
| 21.10 ★ | Negociar y cerrar la compra | Usar los defectos encontrados, precio de mercado, pago seguro, contrato, traspaso y seguro desde el primer día. | 35 |

- **Prácticas:** 🟢 revisar un carro (de un familiar, de un lote o el virtual) con la lista imprimible de 80 puntos; 🟢 decodificar su VIN.
- **Simulaciones:** S18 Revisión de carro usado virtual (tres carros con fallas ocultas que hay que encontrar). **Calculadoras:** C10 Costo total de propiedad y comparador de opciones, C16 VIN.
- **Evaluación:** quiz de 20 preguntas (30 min) + práctica evaluada con S18.

#### M22. Modificaciones y tuning — 6 h 40 min
**Objetivo:** planear modificaciones legales, seguras y equilibradas, con expectativas realistas.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 22.1 ★ | Qué es el tuning y sus reglas de oro | Estilos (JDM, *street*, *off-road*, *restomod*, *lowrider*), legalidad, seguro, garantía, verificación; primero mantenimiento, luego potencia. | 35 |
| 22.2 | Admisión y escape | Qué ganan de verdad (pocos HP sin reprogramar), ruido y legalidad; por qué no se quita el catalizador. | 35 |
| 22.3 | Reprogramación de la ECU | Remap por etapas, márgenes del fabricante, riesgos (temperatura, detonación, transmisión), talleres serios con dinamómetro. | 35 |
| 22.4 | Turbo y sobrealimentación añadida | Kits de turbo y supercargador, motor reforzado, combustible, enfriamiento; costo real. | 35 |
| 22.5 ★ | Suspensión: bajar o levantar | Resortes cortos, coilovers, suspensión de aire; *lift kits* y su efecto en la estabilidad, los frenos y la alineación. | 40 |
| 22.6 ★ | Frenos de mejor desempeño | Pastillas y discos de alto desempeño, líneas de acero trenzado, calipers mayores; frenar más antes de correr más. | 30 |
| 22.7 | Rines y llantas más grandes | Peso no suspendido, perfil bajo, roce, velocímetro (enlace a C5). | 30 |
| 22.8 | Estética | Vinil, polarizado legal, alerones y difusores, iluminación permitida. | 30 |
| 22.9 | Audio y electrónica | Consumo de amplificadores, calibre del cable, fusible cerca de la batería, capacidad del alternador. | 30 |
| 22.10 ★ | Planear un proyecto equilibrado | Objetivo, presupuesto por etapas, orden correcto (llantas → frenos → suspensión → potencia), registro en «Mi garaje». | 35 |
| 22.11 | Preparar una pickup o 4x4 para terreno | Llantas AT/MT, protecciones, eslinga y puntos de rescate, *snorkel*, winch; manejo en terreno y seguridad. | 35 |

- **Prácticas:** 🟢 diseñar en papel el plan de modificación de un carro con presupuesto; 🟢 calcular el efecto de unos rines nuevos.
- **Calculadoras:** C3, C5, C14 Peso/potencia y aceleración estimada, C13 (consumo del audio).
- **Evaluación:** quiz de 20 preguntas (30 min).

#### M23. Restauración de pickups clásicas — 8 h 15 min
**Objetivo:** planear y ejecutar, por etapas, la restauración de una pickup clásica con presupuesto, orden y seguridad.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 23.1 ★ | Por qué las pickups clásicas | Chevrolet C10, Ford F-100, Dodge D100, Datsun 620 y Toyota Hilux de primeras generaciones: mecánica sencilla, refacciones y comunidad. | 30 |
| 23.2 ★ | Elegir el proyecto | Óxido estructural contra cosmético, chasis torcido, documentos en regla, número de motor, piezas faltantes; «lo barato sale caro». | 40 |
| 23.3 ★ | Planear la restauración | Original, *restomod* o *pro-touring*; presupuesto realista (+30 % de imprevistos), tiempos, espacio y herramientas. | 40 |
| 23.4 | Documentar y desarmar | Fotos de todo, etiquetas, bolsas por sistema, inventario, tornillería. | 35 |
| 23.5 | El chasis | Inspección, limpieza con chorro de arena o químicos, tratamiento del óxido, pintura de chasis. | 40 |
| 23.6 ★ | Carrocería y óxido | Reparar con paneles de reemplazo, láminas, soldadura MIG (introducción, con equipo de protección; 🔴 sin capacitación), alineación de puertas y cofre. | 45 |
| 23.7 | Pintura | Preparación, lijado, primario, *fondeo*, color, transparente; pintar en casa o en taller; seguridad con solventes (mascarilla con filtro). | 45 |
| 23.8 | El motor: reconstruir o cambiar | Reconstrucción (rectificado, anillos, metales), cambio de motor (*swap*) y su papelería; ejemplos típicos en pickups. | 45 |
| 23.9 | Carburador, encendido y parte eléctrica | Afinar el carburador, encendido electrónico de reemplazo, arnés eléctrico nuevo, alternador en lugar de dínamo. | 40 |
| 23.10 | Frenos, suspensión y dirección | Pasar de tambores a discos delanteros, doble circuito, dirección asistida, bujes nuevos: modernizar sin perder seguridad. | 40 |
| 23.11 | Interiores, vidrios y cromados | Tapicería, aislamiento térmico y acústico, empaques, cromado y alternativas. | 35 |
| 23.12 | Registro, placas y seguro | Placas de auto antiguo o histórico según el país, avalúo, seguro de clásicos, documentar el proceso. | 30 |

- **Prácticas:** 🟢 evaluar una pickup clásica (real o la virtual) con la ficha de 60 puntos; 🟢 hacer un plan de restauración con presupuesto por etapas.
- **Calculadoras:** C15 Presupuesto de restauración (por sistema, con imprevistos y tiempo estimado).
- **Extra:** galería con diagramas de las 5 pickups (dimensiones, motores originales y puntos típicos de óxido).
- **Evaluación:** quiz de 20 preguntas (30 min).

#### M24. Proyecto final y examen — 4 h 40 min
**Objetivo:** integrar lo aprendido en un proyecto práctico y aprobar el examen final.

| # | Lección | Contenido | Min |
|---|---|---|---|
| 24.1 | Repaso integral: el carro como sistema | Mapa de todos los sistemas y cómo una falla en uno afecta a los demás; 10 casos integradores. | 40 |
| 24.2 ★ | Proyecto A: plan de mantenimiento de tu carro | Ficha completa en «Mi garaje», calendario de 2 años, kit de herramientas y presupuesto. | 60 |
| 24.3 ★ | Proyecto B: informe de revisión de un carro usado | Revisión con la lista de 80 puntos, decisión de comprar o no, y oferta justificada. | 60 |
| 24.4 | Proyecto C: plan de restauración o modificación | Objetivo, etapas, presupuesto con C15 o C10, riesgos y legalidad. | 60 |

- **Evaluación:** examen final de 50 preguntas tomadas al azar de todo el curso (60 min, aprobado con 75 %), rúbrica de cada proyecto (autoevaluación con criterios claros) y **certificado del curso** imprimible. Basta con elegir uno de los tres proyectos.

---

### 2.1 Resumen de duraciones

| Módulo | Lecciones | Min lecciones | Quiz | Total |
|---|---|---|---|---|
| M0 | 3 | 50 | 15 | 1 h 05 |
| M1 | 8 | 270 | 25 | 4 h 55 |
| M2 | 8 | 280 | 25 | 5 h 05 |
| M3 | 9 | 360 | 30 | 6 h 30 |
| M4 | 10 | 355 | 30 | 6 h 25 |
| M5 | 8 | 300 | 25 | 5 h 25 |
| M6 | 8 | 310 | 25 | 5 h 35 |
| M7 | 8 | 295 | 25 | 5 h 20 |
| M8 | 7 | 245 | 25 | 4 h 30 |
| M9 | 8 | 295 | 25 | 5 h 20 |
| M10 | 10 | 370 | 30 | 6 h 40 |
| M11 | 9 | 320 | 30 | 5 h 50 |
| M12 | 9 | 330 | 30 | 6 h 00 |
| M13 | 9 | 315 | 30 | 5 h 45 |
| M14 | 8 | 315 | 25 | 5 h 40 |
| M15 | 7 | 235 | 25 | 4 h 20 |
| M16 | 8 | 285 | 25 | 5 h 10 |
| M17 | 7 | 230 | 25 | 4 h 15 |
| M18 | 12 | 430 | 30 | 7 h 40 |
| M19 | 10 | 340 | 30 | 6 h 10 |
| M20 | 10 | 325 | 30 | 5 h 55 |
| M21 | 10 | 360 | 30 | 6 h 30 |
| M22 | 11 | 370 | 30 | 6 h 40 |
| M23 | 12 | 465 | 30 | 8 h 15 |
| M24 | 4 | 220 | 60 | 4 h 40 |
| **Total** | **213** | **7 670** | **710** | **139 h 40 min** |

**Totales del curso:** 7 niveles, 25 módulos, 213 lecciones y 139 h 40 min.

### 2.2 Simulaciones (20)
S1 Mapa interactivo del carro · S2 Motor de 4 tiempos · S3 Gasolina frente a diésel · S4 Configuraciones y orden de encendido · S5 Mezcla aire-combustible · S6 Turbo · S7 ECU y sensores · S8 Termostato y refrigeración · S9 Embrague y caja manual · S10 Automática planetaria · S11 Diferencial en curva · S12 Frenos hidráulicos y ABS · S13 Suspensión en baches · S14 Dirección y Ackermann · S15 Alineación · S16 Circuito eléctrico del carro · S17 Escáner OBD-II virtual · S18 Revisión de carro usado · S19 Diagnóstico por síntomas · S20 Taller virtual (gato, torres, cambio de aceite y de llanta). Además, los escenarios «¿Qué harías?» de M20.

### 2.3 Calculadoras (17)
C1 Cilindrada · C2 Relación de compresión · C3 Par y potencia · C4 Relaciones de marcha y velocidad · C5 Medida de llanta y error del velocímetro · C6 Rendimiento, costo y CO₂ (gasolina, diésel y eléctrico) · C7 Distancia de frenado · C8 Presión psi/kPa/bar · C9 Mezcla de anticongelante · C10 Costo total de propiedad y comparador · C11 Plan de mantenimiento · C12 Conversor de unidades · C13 Batería y caída de tensión · C14 Peso/potencia y aceleración estimada · C15 Presupuesto de restauración · C16 Decodificador de VIN (año, país y fabricante, con dígito verificador) · C17 Tiempo y costo de carga de un eléctrico. Todas muestran el **paso a paso** del cálculo y su interpretación.

### 2.4 Secciones extra
- **Mi garaje:** tus carros, kilometraje, bitácora de servicios, próximos mantenimientos calculados con C11 y avisos. Se guarda en el navegador.
- **Testigos del tablero:** 40 fichas con el dibujo, el color, el significado y qué hacer.
- **Códigos OBD-II:** 60 códigos comunes con su significado, causas y urgencia.
- **Fallas resueltas:** 40 fichas por síntoma.
- **Listas imprimibles:** revisión semanal, kit de emergencia, revisión de carro usado (80 puntos) y evaluación de pickup clásica (60 puntos).
- **Glosario:** ≈ 250 términos con sinónimos regionales.
- **Personajes (15):** Nicolaus Otto, Karl y Bertha Benz, Gottlieb Daimler, Rudolf Diesel, Henry Ford, Ferdinand Porsche, Felix Wankel, Soichiro Honda, Kiichiro Toyoda, Mary Anderson, Nils Bohlin, Charles Kettering (arranque eléctrico), Carroll Shelby y Colin Chapman.
- **Línea de tiempo:** de 1769 (Cugnot) a hoy.
- **Hoja de fórmulas**, **Catálogo de prácticas** filtrable por semáforo y la página **«Hazlo tú / Taller»**.

### 2.5 Banco de preguntas
- 213 mini-quizzes × 5 = **1 065 preguntas**.
- Bancos de módulo de ≈ 25 preguntas × 24 = **≈ 600**.
- **Total ≈ 1 665 preguntas**, más el examen final, que se toma al azar de todo el banco.

---

## 3. Funciones de la web

HTML, CSS y JavaScript **sin frameworks ni CDN**. Funciona con doble clic en `index.html` y en GitHub Pages. Las rutas usan `#` y los datos van en archivos `.js`, igual que el sitio 10.

- **Buscador:** índice en memoria; minúsculas, sin acentos y sin palabras vacías; **sinónimos regionales** (balatas = pastillas, cofre = capó…); puntuación por campo (título > idea clave > texto); prefijos y tolerancia a 1 error; resultados en vivo y página de resultados con filtros (lecciones, glosario, testigos, códigos OBD, fallas y prácticas); **recuadro de respuesta rápida** para búsquedas como «P0300» o «testigo de aceite»; atajo con la tecla `/`.
- **Progreso guardado:**
  - `localStorage` con la clave `carro-progreso-v1` (con número de versión) y `carro-garaje-v1` para «Mi garaje».
  - Guardado automático, con `try/catch` y modo en memoria si el navegador lo bloquea.
  - Una lección cuenta como completada al llegar al final y hacer el mini-quiz (o al marcarla a mano).
  - Panel «Mi progreso» por nivel y módulo, «Continuar donde me quedé», racha y 15 insignias.
  - Exportar, importar y reiniciar en JSON.
- **Quizzes interactivos:**
  - Tipos de pregunta: opción múltiple, verdadero/falso, numérica (acepta coma o punto, unidades, tolerancia de ±2 %), ordenar pasos, señalar la pieza en un diagrama, relacionar (testigo ↔ significado) y escenarios «¿Qué harías?».
  - Retroalimentación inmediata con explicación y enlace a la lección.
  - Mini-quiz de 5 preguntas por lección.
  - Quiz de módulo de 15–20 preguntas al azar, con valores numéricos aleatorios, aprobado con 70 %. En M11, M17 y M20 las preguntas críticas de seguridad son obligatorias.
  - Examen final de 50 preguntas, aprobado con 75 %.
  - Certificados por nivel y del curso, imprimibles.
- **Diseño para PC y celular:** móvil primero, cortes en 600 y 960 px, menú desplegable y barra inferior en el celular, índice lateral en PC, tablas con desplazamiento interno, botones de al menos 44 px, SVG escalables, *pointer events* (táctil y ratón) y hoja de impresión.
- **Modo claro y oscuro:** variables de color en `:root`; respeta `prefers-color-scheme` y guarda la elección en `data-theme`; un script en `<head>` evita el destello; los diagramas SVG usan `currentColor` y se ven bien en los dos modos.
- **Accesibilidad y solo español:** `lang="es"`, enlace para saltar al contenido, navegación con teclado, `aria-live` en quizzes y calculadoras, contraste AA y `prefers-reduced-motion` (las animaciones del motor se pueden pausar). Todos los textos de la interfaz están en `datos/interfaz.js`, y una prueba automática revisa que no haya inglés (salvo siglas técnicas permitidas como OBD, ABS o CVT, en una lista blanca).

## 4. Estructura de archivos

```
sitios/como-funciona-un-carro/
├── index.html · estilos.css · LEEME.md · icono.svg
├── js/ app.js · progreso.js · buscador.js · quizzes.js · calculadoras.js · garaje.js
│       sim-motor.js · sim-tren-motriz.js · sim-chasis.js · sim-electrico.js · sim-taller.js
├── datos/ interfaz.js · curso.js · modulo-00.js … modulo-24.js · simulaciones.js
│          testigos.js · codigos-obd.js · fallas.js · listas.js · glosario.js · personajes.js · linea-tiempo.js
└── pruebas/ cargar.js · pruebas-datos.js · pruebas-calculos.js · revisar-idioma.js · pruebas-navegador.js
```

Además, al terminar: una fila nueva (sitio 11) en `README.md` y en `LEEME.md`, y el plan en `planes/plan-7-como-funciona-un-carro.md`.

## 5. Pruebas antes de subir

1. `node pruebas/pruebas-calculos.js`: casos de control de las 17 calculadoras (por ejemplo, 205/55 R16 → 631,9 mm de diámetro; 1,6 L con 4 cilindros; dígito verificador del VIN) y casos límite.
2. `node pruebas/pruebas-datos.js`: integridad; 25 módulos y 213 lecciones; 5 preguntas en cada mini-quiz; duración total de 139 h 40 min; enlaces internos válidos; cada práctica con semáforo; **ninguna práctica 🔴 con pasos para hacerla en casa**; cada práctica 🟡 que levanta el carro menciona las torres.
3. `node pruebas/revisar-idioma.js`: sin textos en inglés.
4. `node pruebas/pruebas-navegador.js` (Playwright): todas las rutas sin errores de consola; móvil 390×844 y PC 1366×768 sin desplazamiento horizontal; tema claro y oscuro; progreso y «Mi garaje» persistentes; buscador; quizzes; calculadoras y simulaciones.
5. Revisión manual y subida a la rama.

## 6. Fases (un commit y un push por fase a la rama `como-funciona-un-carro`)

1. Base de la web (motor, buscador, progreso, quizzes, tema, «Mi garaje»), M0 y las pruebas.
2. Nivel 1 (M1–M4) y las simulaciones S1–S4.
3. Nivel 2 (M5–M8), S5–S8 y los códigos OBD.
4. Nivel 3 (M9–M13) y S9–S15.
5. Nivel 4 (M14–M16) y S16.
6. Nivel 5 (M17–M20), S17, S19, S20, testigos, fallas y escenarios.
7. Nivel 6 (M21–M24), S18, las listas imprimibles, el glosario, los personajes y la línea de tiempo.
8. Pruebas completas, `LEEME.md` del sitio, filas nuevas en `README.md` y `LEEME.md`, y el plan guardado en `planes/`.

**Notas:**
- La sesión tenía asignada por defecto la rama `claude/sharp-bardeen-ukpu9x`. Como pediste la rama `como-funciona-un-carro`, trabajaré y subiré solo a esa, creada desde `main`.
- No abriré un pull request salvo que me lo pidas.
- **Pendiente recomendado:** revisión técnica por un mecánico certificado, como en los sitios anteriores.

---

## Notas de la construcción

- **Número de sitio:** mientras se construía, entraron a `main` otros cursos que ocuparon los números 11 a 15; al fusionar, este curso quedó como **sitio 16** en `README.md` y `LEEME.md`, conservando las filas de todos los cursos.

- Se construyeron los 25 módulos (M0–M24) y las 213 lecciones con texto completo, 139 h 40 min en total, en la rama `como-funciona-un-carro` con un commit por fase.
- **Ruta exprés (★):** para cumplir el límite de 40–50 h de la ruta exprés, en la web se marcaron como esenciales 79 lecciones (≈ 50 h incluidos los quizzes) en lugar de todas las ★ de las tablas de este plan. Las demás lecciones siguen en la ruta completa.
- Pruebas (desde `sitios/como-funciona-un-carro/`): `node pruebas/pruebas-datos.js`, `node pruebas/pruebas-calculos.js`, `node pruebas/revisar-idioma.js` y `node pruebas/pruebas-navegador.js`.
- Pendiente recomendado: revisión técnica por un mecánico certificado.
