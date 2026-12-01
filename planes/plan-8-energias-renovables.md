# Plan 8: curso web «Energías renovables y paneles solares»

> Documento de planificación. No incluye código. **Solo en español.**
> Estado: **aprobado** (sin cambios) el 28 de noviembre de 2026 y **construido**. El sitio está en `sitios/energias-renovables/`.

---

## 0. Contexto y decisiones

| Tema | Decisión |
|---|---|
| Carpeta | `sitios/energias-renovables/`. |
| Público | Hispanohablantes desde unos 14 años, sin conocimientos previos: estudiantes, familias que piensan instalar paneles, dueños de negocios y técnicos que empiezan. |
| Enfoque | Primero se entiende cómo funciona, luego se aplica en México: pesos mexicanos, recibo bimestral de CFE y datos por estado. |
| Matemáticas | Solo aritmética y despejes; cada fórmula (P = ½ρAv³, P = ρgQHη, retorno de inversión, VPN) se explica paso a paso y tiene calculadora. |
| Formato | Coma decimal (5,5 kWh), unidades SI; las calculadoras aceptan coma o punto. |
| Sinónimos | El buscador reconoce CD/CC, panel/módulo fotovoltaico, recibo/factura, medición neta, entre otros. |
| **Aviso de vigencia** | Cada costo, tarifa, trámite, límite legal o cifra de la matriz energética lleva fecha de revisión y la nota «Verifica en la fuente oficial» (CFE, SENER, CNE —antes CRE—, CENACE, CONUEE, FIDE, DOF, SAT). Banner fijo en M10–M12 y página «Fuentes oficiales y vigencia». |
| Costos | Rangos ilustrativos con fecha, nunca precio fijo; calculadoras con valores editables. |
| Marco legal | Ley del Sector Eléctrico de 2025, generación distribuida, límite exento de permiso (antes 0,5 MW; la reforma lo modificó: confirmar en el DOF), esquemas de contraprestación y NOM-001-SEDE vigente. |
| Fiscal | Deducción del art. 34 de la LISR como orientación: «consulta a tu contador». |
| Regla de oro | En casa solo minipaneles de 12 V o menos y 10 W o menos, pilas, ventiladores y motores pequeños. Nunca se manipulan una instalación real, el inversor, un banco de baterías, el tablero ni el techo. |
| Emergencias | 911. |
| Texto de lecciones | Texto completo en cada lección. |

## 1. Estructura general

| Nivel | Nombre | Módulos | Lecciones | Duración |
|---|---|---|---|---|
| 0 | Bienvenida | M0 | 3 | 1 h 05 min |
| 1 | Fundamentos: energía y clima | M1–M2 | 18 | 11 h 30 min |
| 2 | Energía solar | M3–M5 | 24 | 16 h 15 min |
| 3 | Eólica, hidroeléctrica, geotérmica y otras | M6–M8 | 26 | 16 h 45 min |
| 4 | Baterías y almacenamiento | M9 | 10 | 6 h 45 min |
| 5 | Paneles solares en México: casa y negocio | M10–M12 | 31 | 22 h 00 min |
| 6 | El futuro y el proyecto final | M13–M14 | 16 | 11 h 55 min |
| **Total** | | **15 módulos** | **128 lecciones** | **86 h 15 min** |

### 1.1 Plantilla de cada lección
Pregunta inicial · objetivos · explicación · idea clave · recuadro «En México» · fórmulas · ejemplo resuelto · simulación/calculadora/experimento · errores frecuentes y mitos · actividad práctica · mini-quiz de 5 preguntas · resumen en 5 puntos y fuentes · aviso de vigencia donde aplica.

### 1.2 Experimentos
Semáforo 🟢 sin riesgo · 🟡 con un adulto · 🔴 nunca en casa (solo simulación). Ficha: objetivo, materiales y costo, pasos, qué observar, tabla, explicación, variaciones, seguridad y desecho.

### 1.3 Rutas
Completa (M0–M14) · Exprés (★, unas 30 h) · «Quiero paneles en mi casa» (M2, M3, M4, M9, M10, M11) · «Paneles para mi negocio» (M2, M4, M10, M11, M12) · «Entender la transición» (M1, M6, M7, M8, M13) · Modo libre (recomendado M11.7 antes de contratar).

## 2. Módulos y lecciones (minutos)

**M0. Bienvenida (1 h 05).** 0.1★ Qué aprenderás 15 · 0.2 Cómo estudiar con esta web 15 · 0.3★ Seguridad y vigencia de la información 20 · quiz diagnóstico 15.

**M1. Qué son las energías renovables y por qué importan (6 h 20).** 1.1 La energía en tu vida diaria 25 · 1.2★ Renovables y no renovables 35 · 1.3★ Los tipos de energías renovables 35 · 1.4★ Cómo se genera la electricidad 35 · 1.5★ Efecto invernadero y cambio climático 40 · 1.6 Huella de carbono de la electricidad 35 · 1.7★ Ventajas y desventajas reales 40 · 1.8 La matriz energética del mundo 35 · 1.9★ La matriz energética de México 45 · 1.10 Mitos y verdades 30 · quiz 15 preguntas 25. S1, S2 · C1, C4.

**M2. Conceptos clave para entender la energía (5 h 10).** 2.1★ Energía y potencia 35 · 2.2 Unidades 30 · 2.3★ Leer tu recibo de CFE 45 · 2.4★ Cuánto consume cada aparato 40 · 2.5 Eficiencia y pérdidas 30 · 2.6★ Factor de planta 40 · 2.7 Demanda, intermitencia y la curva del pato 35 · 2.8★ Primero ahorrar 30 · quiz 25 · certificado de Nivel 1. S13 · C1, C2, C3.

**M3. Del Sol a la electricidad (6 h 20).** 3.1 El Sol, una fábrica de energía 30 · 3.2★ La radiación solar 35 · 3.3★ Irradiancia e irradiación 40 · 3.4★ Horas solares pico y el recurso en México 40 · 3.5★ Inclinación, orientación y sombras 45 · 3.6 Semiconductores y silicio 35 · 3.7★ El efecto fotovoltaico paso a paso 45 · 3.8★ La celda solar 45 · 3.9 Temperatura, sombra y eficiencia 35 · quiz 20 preguntas 30. S3–S6 · C5.

**M4. El sistema fotovoltaico completo (6 h 20).** 4.1★ De celda a módulo y a arreglo 40 · 4.2★ Tipos de paneles 45 · 4.3★ Leer la ficha técnica 45 · 4.4★ Corriente continua y alterna 35 · 4.5★ El inversor 45 · 4.6★ Interconectado, aislado e híbrido 40 · 4.7 Estructuras, cableado y protecciones 40 · 4.8 Medidor bidireccional y monitoreo 30 · 4.9 Degradación, vida útil y reciclaje 30 · quiz 30. S7, S12 · C7, C8.

**M5. Energía solar térmica (3 h 35).** 5.1★ Térmica frente a fotovoltaica 25 · 5.2★ Calentadores solares de agua 40 · 5.3★ Dimensionar un calentador 40 · 5.4 Secadores, cocinas y destiladores solares 30 · 5.5 Concentración solar a gran escala 30 · 5.6 Instalación y mantenimiento 30 · quiz 12 preguntas 20 · certificado de Nivel 2. C11.

**M6. Energía eólica (6 h 30).** 6.1 Qué es el viento 30 · 6.2 De los molinos a los aerogeneradores 25 · 6.3★ Cómo funciona un aerogenerador 40 · 6.4★ Partes del aerogenerador 45 · 6.5★ La potencia del viento 45 · 6.6 Curva de potencia 35 · 6.7★ Parques eólicos en tierra y en el mar 35 · 6.8★ Eólica en México 40 · 6.9★ Ventajas, retos e impactos 35 · 6.10 Miniaerogeneradores para casa 30 · quiz 30. S8 · C12.

**M7. Energía hidroeléctrica (5 h 10).** 7.1 El ciclo del agua como batería natural 25 · 7.2★ Cómo funciona una central hidroeléctrica 40 · 7.3★ Presas y tipos de centrales 40 · 7.4 Turbinas Pelton, Francis y Kaplan 40 · 7.5★ Potencia hidráulica 40 · 7.6 Mini y microhidráulica 30 · 7.7★ Hidroeléctricas en México 35 · 7.8★ Impactos y retos 35 · quiz 25. S9 · C13.

**M8. Geotermia, bioenergía y energía del mar (5 h 05).** 8.1 El calor de la Tierra 30 · 8.2★ Cómo funciona una planta geotérmica 45 · 8.3★ Geotermia en México 35 · 8.4 Bombas de calor y usos directos 30 · 8.5★ Biomasa, biogás y biodigestores 40 · 8.6 Biocombustibles 30 · 8.7 Energía del mar 30 · 8.8★ Comparar las renovables 40 · quiz 25 · certificado de Nivel 3. S10 · C15.

**M9. Baterías y almacenamiento (6 h 45).** 9.1★ ¿Por qué almacenar energía? 30 · 9.2★ Cómo funciona una batería 35 · 9.3★ Tipos de baterías 45 · 9.4★ Capacidad 40 · 9.5★ Descarga, ciclos y vida útil 40 · 9.6★ Calcular autonomía y respaldo 45 · 9.7 BMS y controladores de carga 40 · 9.8★ Sistemas de respaldo 35 · 9.9★ Seguridad, ubicación y reciclaje 35 · 9.10 Almacenamiento a gran escala 30 · quiz 30 · certificado de Nivel 4. S11 · C10.

**M10. Paneles solares en casa (7 h 05).** 10.1★ ¿Me conviene? 35 · 10.2★ Tu historial de consumo 40 · 10.3 Ahorra antes de instalar 30 · 10.4★ Revisa tu techo 40 · 10.5★ Dimensionar paso a paso 50 · 10.6 Elegir el inversor y la configuración 40 · 10.7★ Costos aproximados 40 · 10.8★ Ahorro y retorno de inversión 45 · 10.9 Formas de pago 35 · 10.10★ Cotizar y comparar proveedores 40 · quiz 30. S12 · C3, C5, C6, C7, C9.

**M11. Instalación, trámites con CFE, seguridad y mantenimiento (6 h 50).** 11.1★ Generación distribuida en México 40 · 11.2★ Esquemas de contraprestación 40 · 11.3★ Solicitud de interconexión paso a paso 45 · 11.4★ Contrato, medidor y primer recibo 40 · 11.5 Normas y certificaciones 35 · 11.6 Así es una instalación profesional 40 · 11.7★ Seguridad 40 · 11.8★ Mantenimiento 35 · 11.9 Fallas comunes 35 · 11.10 Garantías, seguros y clima extremo 30 · quiz 30 con preguntas críticas obligatorias.

**M12. Paneles solares para un negocio (8 h 05).** 12.1★ Tarifas de negocio 45 · 12.2★ El perfil de consumo de un negocio 40 · 12.3★ Dimensionamiento comercial 45 · 12.4 Costos y economía de escala 35 · 12.5★ Retorno de inversión 50 · 12.6★ Facturación e impuestos 40 · 12.7 Financiamiento 35 · 12.8★ Caso práctico 1: tortillería o tienda 45 · 12.9★ Caso práctico 2: restaurante u hotel pequeño 45 · 12.10 Caso práctico 3: nave industrial o rancho 45 · 12.11 Imagen, certificaciones y reporte de emisiones 30 · quiz 30 · certificado de Nivel 5. C9, C14, C15.

**M13. El futuro de la energía limpia (5 h 45).** 13.1★ Tendencias 35 · 13.2★ Hidrógeno verde 40 · 13.3★ Redes inteligentes 40 · 13.4 Autos eléctricos y carga solar 35 · 13.5 Comunidades energéticas y electrificación rural 35 · 13.6 Tecnologías nuevas 35 · 13.7 Economía circular 30 · 13.8★ Empleos verdes 40 · 13.9 Transición justa y qué puedes hacer tú 30 · quiz 25. S13, S14.

**M14. Laboratorio y proyecto final (6 h 10).** 14.1 Cómo usar el laboratorio y las calculadoras 25 · 14.2★ Taller con minipanel solar 50 · 14.3 Taller: miniaerogenerador y turbina de agua 45 · 14.4★ Proyecto A: auditoría y propuesta solar para mi casa 60 · 14.5★ Proyecto B: propuesta solar para un negocio 60 · 14.6 Proyecto C: plan de transición para mi escuela o comunidad 45 · 14.7 Presentar resultados y siguiente paso 25 · examen final 40 preguntas 60 (75 %) · rúbrica 5 criterios × 4 niveles · certificado final.

### 2.1 Resumen de duraciones

| Módulo | Lecciones | Min lecciones | Quiz | Total |
|---|---|---|---|---|
| M0 | 3 | 50 | 15 | 1 h 05 |
| M1 | 10 | 355 | 25 | 6 h 20 |
| M2 | 8 | 285 | 25 | 5 h 10 |
| M3 | 9 | 350 | 30 | 6 h 20 |
| M4 | 9 | 350 | 30 | 6 h 20 |
| M5 | 6 | 195 | 20 | 3 h 35 |
| M6 | 10 | 360 | 30 | 6 h 30 |
| M7 | 8 | 285 | 25 | 5 h 10 |
| M8 | 8 | 280 | 25 | 5 h 05 |
| M9 | 10 | 375 | 30 | 6 h 45 |
| M10 | 10 | 395 | 30 | 7 h 05 |
| M11 | 10 | 380 | 30 | 6 h 50 |
| M12 | 11 | 455 | 30 | 8 h 05 |
| M13 | 9 | 320 | 25 | 5 h 45 |
| M14 | 7 | 310 | 60 | 6 h 10 |
| **Total** | **128** | **4 745** | **430** | **86 h 15 min** |

### 2.2 Simulaciones (14)
S1 Matriz energética interactiva · S2 Efecto invernadero · S3 Trayectoria del Sol · S4 Efecto fotovoltaico · S5 Curva I–V · S6 Sombras y diodos de derivación · S7 Inversor de CD a CA · S8 Aerogenerador · S9 Central hidroeléctrica · S10 Planta geotérmica flash · S11 Batería día y noche · S12 Casa solar en 24 h con medición neta · S13 Red con renovables (curva del pato) · S14 Electrolizador de hidrógeno.

### 2.3 Calculadoras (15)
C1 Conversor de unidades · C2 Consumo y costo por aparato · C3 Recibo CFE por escalones · C4 Huella de carbono · C5 Horas solares pico por estado · C6 Dimensionamiento residencial · C7 Paneles y área de techo · C8 Configuración de cadenas · C9 Ahorro y retorno (recuperación, VPN, TIR) · C10 Banco de baterías y autonomía · C11 Calentador solar · C12 Potencia eólica · C13 Potencia hidráulica · C14 Retorno para negocio · C15 Comparador de LCOE.

### 2.4 Secciones extra
Fuentes oficiales y vigencia · Centrales de México (~16) · Glosario (~150) · Personajes (12) · Línea de tiempo · Hoja de fórmulas · «Antes de contratar» y alertas de fraude · Preguntas frecuentes · ~25 experimentos (≤ 12 V).

### 2.5 Evaluaciones, certificados e insignias
Mini-quiz de 5 por lección (640), bancos de módulo, quizzes al 70 % (M11 con críticas obligatorias), examen final de 40 al 75 %, certificado de avance imprimible en cualquier momento, certificados de nivel 1–5 y final (sin validez oficial), unas 15 insignias.

## 3. Funciones de la web
HTML + CSS + JavaScript sin frameworks ni CDN; rutas con `#`. Buscador (sin acentos, sinónimos, prefijos, 1 error, tecla `/`); progreso en `localStorage` (`energias-renovables-progreso-v1`) con exportar/importar/reiniciar y modo en memoria; quizzes (opción múltiple, V/F, numérica ±2 %, ordenar, señalar en diagrama); móvil primero (600/960 px), barra inferior, impresión; modo claro/oscuro sin destello; navegación por niveles, módulos y lecciones; accesibilidad AA; campos `fecha` y `verificarEn` en datos con vigencia.

## 4. Estructura de archivos
```
sitios/energias-renovables/
├── index.html · estilos.css · LEEME.md · icono.svg
├── js/ app.js · progreso.js · buscador.js · quizzes.js · calculadoras.js · sim-solar.js · sim-fuentes.js · sim-red.js
├── datos/ interfaz.js · curso.js · modulo-00.js … modulo-14.js · experimentos.js · glosario.js · centrales.js · personajes.js · fuentes.js · estados-hsp.js
└── pruebas/ cargar.js · pruebas-calculos.js · pruebas-datos.js · revisar-idioma.js · pruebas-navegador.js
```

## 5. Pruebas
1. `pruebas-calculos.js` · 2. `pruebas-datos.js` (128 lecciones, 86 h 15 min, 5 preguntas y 5 puntos de resumen, enlaces, experimentos ≤ 12 V, vigencia con fecha y fuente) · 3. `revisar-idioma.js` · 4. `pruebas-navegador.js` (Playwright, 390×844 y 1366×768).

## 6. Fases
1. Base, M0 y pruebas · 2. Nivel 1 · 3. Nivel 2 · 4. Niveles 3 y 4 · 5. Nivel 5 y vigencia · 6. Nivel 6, extras, pruebas completas, LEEME y subida.

Pendiente tras construir: revisión por un instalador o ingeniero fotovoltaico certificado y revisión semestral de tarifas, trámites y costos.
