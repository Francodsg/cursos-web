# Plan 7: curso web «Cómo funciona la bolsa de valores»

> Documento de planificación. No incluye código. **Solo en español.**
> Estado: **aprobado** (sin cambios) el 28 de noviembre de 2026 y **construido**. El sitio está en `sitios/como-funciona-la-bolsa-de-valores/` (sitio 11).

---

## 0. Contexto y revisión del repositorio

- `LEEME.md` y `README.md` (idénticos) contienen la tabla de sitios y la lista de planes. Este curso es el **sitio 11**.
- Los sitios recientes (`como-funciona-un-negocio`, `hablar-sin-miedo`, `robotica-electronica`, `como-funciona-la-electricidad`) son webs estáticas hechas a mano, con texto completo: `index.html` con doble clic, sin servidor ni internet; rutas `#/…`; datos en `.js`; progreso en `localStorage` con exportar/importar; tema claro/oscuro con `data-theme` + `prefers-color-scheme`; barra inferior en móvil; pruebas en Node y Playwright.
- **Decisión:** se sigue la estructura del sitio más reciente (`como-funciona-la-electricidad`: carpetas `js/`, `datos/`, `pruebas/`, `LEEME.md` propio, buscador con sinónimos) y se toman del sitio de Negocio los exámenes de nivel y el formato numérico mexicano.

## 1. Decisiones de diseño

| Tema | Decisión |
|---|---|
| Público | Desde 16 años, sin conocimientos previos: estudiantes, empleados, principiantes que quieren invertir por primera vez. |
| País de referencia | **México**: BMV, BIVA, CNBV, CONDUSEF, Banxico, SAT, Indeval, AMIB, Cetesdirecto. Recuadros «Y en Estados Unidos» para NYSE, NASDAQ y SEC. |
| Moneda y formato | MXN y USD; números `1,234.56`. Las calculadoras aceptan coma o punto. |
| Matemáticas | Porcentajes, regla de tres y potencias; todo paso a paso. |
| Personaje ficticio | **Diego, 24 años, de Guadalajara, empieza con $5,000 MXN**: ahorra → CETES → ETFs → analiza empresas → arma su plan. Siempre marcado como ficticio. |
| Mercado ficticio | **«Bolsa Escuela»**: 12 empresas inventadas con precios simulados para los simuladores (nunca precios reales que se vuelvan viejos). |
| Datos reales | Solo hechos históricos públicos con fuente (fechas, quiebras, caídas aproximadas); sin precios actuales. |
| Brokers | Se nombran solo como ejemplos, nunca como recomendación; se enseña a verificar en el padrón de la CNBV y en el SIPRES de CONDUSEF; comisiones en rangos con «verifica en el sitio oficial». |

### 1.1 Aviso visible «Educación, no asesoría financiera»

1. Franja fija bajo la cabecera en todas las páginas: «Contenido educativo. No es asesoría financiera ni recomendación de inversión. Verifica cifras y datos en fuentes oficiales actuales.»
2. Ventana en la primera visita con botón «Entiendo» (se guarda).
3. Recuadro «Antes de decidir» en cada lección con números, impuestos, brokers o productos.
4. Etiqueta «⚠ Verifica: dato de [año]» junto a cada cifra que puede cambiar, con enlace a la fuente oficial.
5. Página `#/aviso` completa (qué es y qué no es el curso, rendimientos pasados no garantizan futuros, consulta a un asesor certificado AMIB o a un contador).
6. Pie de página. 7. Certificado.

## 2. Estructura general

| Nivel | Nombre | Módulos | Lecciones | Duración |
|---|---|---|---|---|
| 0 | Bienvenida | M0 | 3 | 1 h 05 min |
| 1 | Qué es la bolsa y qué se compra en ella | M1–M3 | 26 | 18 h 10 min |
| 2 | Cómo funciona el mercado y cómo se gana o pierde | M4–M6 | 27 | 19 h 15 min |
| 3 | Analizar: fundamental y técnico | M7–M10 | 34 | 24 h 35 min |
| 4 | Invertir en la práctica: brokers, riesgo, errores y psicología | M11–M14 | 35 | 24 h 35 min |
| 5 | Casos reales y proyecto final | M15–M16 | 15 | 14 h 05 min |
| — | Exámenes de nivel 1–4 (40 min c/u) | — | — | 2 h 40 min |
| **Total** | | **17 módulos** | **140 lecciones** | **104 h 25 min** |

### 2.1 Plantilla fija de cada lección

1. Situación inicial con Diego. 2. Objetivos (2–3, medibles). 3. Explicación (800–1,500 palabras) con subtítulos, tablas y diagramas. 4. Concepto clave. 5. En México. 6. Ejemplo resuelto paso a paso. 7. Dato o caso real con fuente y etiqueta «Verifica». 8. Errores frecuentes (3–5). 9. Actividad práctica con solución. 10. Mini-quiz de 5 preguntas con explicación. 11. Resumen en 5 puntos, glosario enlazado y siguiente lección.

### 2.2 Rutas y dependencias

- Completa: M0 → M16. Exprés (≈ 45 h): lecciones ★. Temáticas: «Quiero empezar a invertir» (M1, M2, M3, M6, M11, M12, M13), «Analista» (M7–M10), «Mente de inversionista» (M13, M14, M15).
- Modo libre: nada se bloquea; se recomienda M6 y M12 antes de M11, y M7 antes de M8. El certificado exige aprobar quizzes y exámenes.

---

## 3. Contenido por módulo

### NIVEL 0 · Bienvenida

#### M0. Bienvenida y cómo usar el curso — 1 h 05 min
**Objetivo:** conocer el curso y la web, y entender que es educación y no asesoría.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 0.1 ★ | Qué aprenderás | Mapa de niveles, rutas, progreso; presentación de Diego (ficticio). | 15 |
| 0.2 | Cómo estudiar con esta web | Buscador, progreso, quizzes, simuladores, calculadoras, modo oscuro. | 15 |
| 0.3 ★ | Educación, no asesoría | Qué puede y no puede hacer un curso; por qué verificar datos; quién sí puede asesorarte. | 20 |

- **Actividad:** recorrido guiado y aceptar el aviso. **Evaluación:** quiz diagnóstico de 10 preguntas sin calificación (15 min).

### NIVEL 1 · Qué es la bolsa y qué se compra en ella

#### M1. Qué es la bolsa de valores y su historia — 6 h 20 min
**Objetivos:** explicar para qué sirve la bolsa, distinguir mercado primario y secundario, ubicar hitos históricos e identificar a los actores del mercado mexicano.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 1.1 ★ | Qué es un mercado y qué es una bolsa | Del tianguis al mercado de valores. | 35 |
| 1.2 ★ | Para qué sirve la bolsa | Empresas, ahorradores y economía; mercado primario y secundario. | 40 |
| 1.3 | Los orígenes: Brujas y Ámsterdam | Van der Beurse, la VOC (1602) y la primera acción. | 40 |
| 1.4 | Londres y Nueva York | Cafés de Londres, Acuerdo de Buttonwood (1792), NYSE. | 40 |
| 1.5 ★ | NASDAQ y la bolsa electrónica | 1971, fin del piso de remates, comercio algorítmico. | 35 |
| 1.6 ★ | La bolsa en México | De 1894 a la BMV (1975), su salida a bolsa (2008), BIVA (2018) e Indeval. | 45 |
| 1.7 | Bolsas del mundo | Tokio, Shanghái, Hong Kong, Londres, Euronext, B3, BME. | 35 |
| 1.8 | Las grandes crisis | 1929, 1987, 2000, 2008, 2020. | 45 |
| 1.9 ★ | Los actores | Emisoras, inversionistas, casas de bolsa, CNBV, Banxico, SEC, Indeval, calificadoras. | 40 |

Actividades: línea de tiempo (ordenar 12 hitos), mapa de actores. Evaluación: 15 de un banco de 20 (25 min).

#### M2. Acciones y bonos — 6 h 20 min
**Objetivos:** explicar qué es una acción y un bono, sus derechos y riesgos, y por qué los bonos bajan cuando suben las tasas.

| # | Lección | Descripción | Min |
|---|---|---|---|
| 2.1 ★ | Qué es una acción | Ser dueño de una parte; capital social. | 40 |
| 2.2 | Tipos de acciones | Comunes, preferentes, series, ADR, SIC. | 35 |
| 2.3 ★ | Derechos del accionista | Voto, asamblea, dividendos, información. | 35 |
| 2.4 ★ | Salir a bolsa | OPI, prospecto, colocador, precio. | 40 |
| 2.5 | Splits, recompras y dilución | Qué cambia y qué no. | 40 |
| 2.6 ★ | Qué es un bono | Valor nominal, cupón, plazo. | 40 |
| 2.7 ★ | Bonos del gobierno de México | CETES, Bonos M, Udibonos, Bondes. | 45 |
| 2.8 | Bonos corporativos y calificaciones | AAA, BB, impago. | 35 |
| 2.9 ★ | Precio y tasa | Relación inversa; duración. | 45 |

Herramientas: S6, C10. Evaluación: 15 de 20 (25 min).

#### M3. Fondos de inversión, ETFs y otros instrumentos — 5 h 30 min
| # | Lección | Min |
|---|---|---|
| 3.1 ★ | Fondos de inversión | 40 |
| 3.2 | Fondos en México | 35 |
| 3.3 ★ | ETFs | 40 |
| 3.4 ★ | Gestión pasiva y gestión activa | 40 |
| 3.5 | Los costos de un fondo | 35 |
| 3.6 | FIBRAs | 35 |
| 3.7 | Derivados en una lección | 40 |
| 3.8 ★ | Comparativo final | 40 |

Evaluación: 15 de 20 (25 min). **Examen del Nivel 1:** 25 preguntas (40 min).

### NIVEL 2 · Cómo funciona el mercado y cómo se gana o pierde

#### M4. Oferta, demanda y órdenes — 6 h 20 min
| # | Lección | Min |
|---|---|---|
| 4.1 ★ | Oferta y demanda | 40 |
| 4.2 ★ | Postura de compra, de venta y diferencial | 40 |
| 4.3 ★ | El libro de órdenes | 45 |
| 4.4 ★ | Orden a mercado | 35 |
| 4.5 ★ | Orden limitada | 40 |
| 4.6 | Stop y stop limitada | 45 |
| 4.7 | Vigencia y órdenes especiales | 35 |
| 4.8 | La sesión de remates | 40 |
| 4.9 | Después de comprar | 35 |

Herramientas: S1, S2, S3. Evaluación: 15 de 20 (25 min).

#### M5. Precio, liquidez, volatilidad e índices — 5 h 40 min
| # | Lección | Min |
|---|---|---|
| 5.1 ★ | Precio y valor de mercado | 40 |
| 5.2 ★ | Liquidez | 40 |
| 5.3 ★ | Volatilidad | 45 |
| 5.4 | Por qué se mueven los precios | 40 |
| 5.5 ★ | Índices bursátiles | 40 |
| 5.6 | Mercados alcistas y bajistas | 35 |
| 5.7 | Tasas, Banxico, la Fed y el tipo de cambio | 40 |
| 5.8 | Lo que la ley prohíbe | 35 |

Evaluación: 15 de 20 (25 min).

#### M6. Cómo se gana y cómo se pierde dinero — 7 h 15 min
| # | Lección | Min |
|---|---|---|
| 6.1 ★ | Plusvalía y minusvalía | 35 |
| 6.2 ★ | Dividendos | 40 |
| 6.3 ★ | Rendimiento total y anualizado | 45 |
| 6.4 ★ | Interés compuesto y reinversión | 40 |
| 6.5 ★ | Comisiones e IVA | 40 |
| 6.6 ★ | Impuestos en México I | 45 |
| 6.7 | Impuestos en México II | 45 |
| 6.8 ★ | Inflación y rendimiento real | 40 |
| 6.9 | Invertir en dólares | 35 |
| 6.10 | Cómo se pierde | 40 |

Evaluación: 20 de 25 (30 min). **Examen del Nivel 2:** 25 preguntas (40 min).

### NIVEL 3 · Analizar: fundamental y técnico

#### M7. Análisis fundamental I: estados financieros — 6 h 35 min
| # | Lección | Min |
|---|---|---|
| 7.1 ★ | Qué es el análisis fundamental | 35 |
| 7.2 ★ | Dónde están los reportes | 35 |
| 7.3 ★ | Estado de resultados | 45 |
| 7.4 ★ | Balance general | 45 |
| 7.5 ★ | Flujo de efectivo | 45 |
| 7.6 | Márgenes | 40 |
| 7.7 | Rentabilidad | 40 |
| 7.8 | Deuda | 45 |
| 7.9 | Señales de alerta | 35 |

Evaluación: 20 de 25 (30 min).

#### M8. Análisis fundamental II: valuación y calidad — 6 h 50 min
| # | Lección | Min |
|---|---|---|
| 8.1 ★ | Precio contra valor | 35 |
| 8.2 ★ | Utilidad por acción y PER | 45 |
| 8.3 | Otros múltiplos | 45 |
| 8.4 ★ | Crecimiento | 40 |
| 8.5 ★ | Ventajas competitivas | 45 |
| 8.6 | La dirección y el gobierno corporativo | 35 |
| 8.7 | Flujos descontados sencillos | 50 |
| 8.8 | Margen de seguridad | 35 |
| 8.9 ★ | Taller: ficha fundamental | 50 |

Evaluación: 20 de 25 (30 min).

#### M9. Análisis técnico I — 5 h 40 min
| # | Lección | Min |
|---|---|---|
| 9.1 ★ | Qué es el análisis técnico | 35 |
| 9.2 ★ | Tipos de gráficas | 40 |
| 9.3 ★ | Velas japonesas | 40 |
| 9.4 | Patrones de velas | 40 |
| 9.5 ★ | Tendencias | 40 |
| 9.6 ★ | Soportes y resistencias | 45 |
| 9.7 | Volumen | 35 |
| 9.8 | Figuras chartistas | 40 |

Herramienta: S4. Evaluación: 15 de 20 con «señala en la gráfica» (25 min).

#### M10. Análisis técnico II: indicadores — 5 h 30 min
| # | Lección | Min |
|---|---|---|
| 10.1 ★ | Medias móviles | 45 |
| 10.2 | Cruces de medias | 35 |
| 10.3 ★ | RSI | 40 |
| 10.4 | MACD | 40 |
| 10.5 | Bandas de Bollinger | 35 |
| 10.6 | Indicadores de volumen | 30 |
| 10.7 ★ | Los límites | 35 |
| 10.8 ★ | Taller: fundamental y técnico juntos | 45 |

Herramienta: S5. Evaluación: 15 de 20 (25 min). **Examen del Nivel 3:** 25 preguntas + ficha (40 min).

### NIVEL 4 · Invertir en la práctica

#### M11. Brokers y cómo empezar en México — 6 h 40 min
| # | Lección | Min |
|---|---|---|
| 11.1 ★ | Quién puede ser tu intermediario | 40 |
| 11.2 ★ | Cómo verificar que esté regulado | 45 |
| 11.3 | Brokers extranjeros | 40 |
| 11.4 ★ | Abrir una cuenta | 40 |
| 11.5 | Mínimos, comisiones y costos | 40 |
| 11.6 | Cetesdirecto como primer paso | 35 |
| 11.7 ★ | Cómo leer la app | 40 |
| 11.8 ★ | Fraudes y señales de alerta | 45 |
| 11.9 ★ | Tu primera compra simulada | 45 |

Herramientas: S9, comparador de costos, detector de fraudes. Evaluación: 20 de 25 (30 min).

#### M12. Diversificación y manejo del riesgo — 6 h 30 min
| # | Lección | Min |
|---|---|---|
| 12.1 ★ | Riesgo y rendimiento | 40 |
| 12.2 ★ | Tipos de riesgo | 40 |
| 12.3 ★ | Perfil de riesgo y horizonte | 40 |
| 12.4 ★ | Primero, el fondo de emergencia | 30 |
| 12.5 ★ | Diversificación | 45 |
| 12.6 | Asignación de activos | 45 |
| 12.7 ★ | Rebalanceo | 40 |
| 12.8 | Aportaciones periódicas contra suma única | 40 |
| 12.9 | Tamaño de posición y stop | 40 |

Herramientas: S7, C13–C15, cuestionario de perfil. Evaluación: 20 de 25 (30 min).

#### M13. Errores comunes de principiantes — 5 h 15 min
| # | Lección | Min |
|---|---|---|
| 13.1 ★ | Sin colchón o con dinero prestado | 35 |
| 13.2 ★ | Consejos de redes | 35 |
| 13.3 ★ | Intentar adivinar el momento | 35 |
| 13.4 | Operar demasiado | 35 |
| 13.5 ★ | Todo en una sola acción | 35 |
| 13.6 | Pánico y euforia | 35 |
| 13.7 | Ignorar costos, impuestos e inflación | 35 |
| 13.8 ★ | Taller: 20 errores, 20 casos | 45 |

Evaluación: 15 de 20 «¿Qué harías?» (25 min).

#### M14. Psicología del inversionista — 6 h 10 min
| # | Lección | Min |
|---|---|---|
| 14.1 ★ | La mente y el dinero | 35 |
| 14.2 ★ | Miedo y codicia | 40 |
| 14.3 ★ | Aversión a la pérdida | 40 |
| 14.4 | Exceso de confianza y sesgo de confirmación | 40 |
| 14.5 | Efecto manada y miedo a quedarse fuera | 35 |
| 14.6 | Anclaje, recencia y contabilidad mental | 40 |
| 14.7 ★ | Paciencia | 35 |
| 14.8 ★ | Disciplina | 40 |
| 14.9 | Lo que enseñaron los grandes | 40 |

Herramienta: S8. Evaluación: 15 de 20 (25 min). **Examen del Nivel 4:** 25 preguntas + minicaso (40 min).

### NIVEL 5 · Casos reales y proyecto final

#### M15. Casos reales: éxitos y fracasos — 8 h 05 min
| # | Lección | Min |
|---|---|---|
| 15.1 ★ | Cómo estudiar un caso | 30 |
| 15.2 ★ | Apple | 50 |
| 15.3 | Amazon | 50 |
| 15.4 | Éxitos mexicanos: Walmart de México y FEMSA | 50 |
| 15.5 ★ | Enron (2001) | 50 |
| 15.6 | Lehman Brothers (2008) | 50 |
| 15.7 | La burbuja de las puntocom | 45 |
| 15.8 | Fracasos en México: vivienderas, ICA y AHMSA | 50 |
| 15.9 | Manías recientes: Wirecard y GameStop | 45 |
| 15.10 ★ | Lo que tienen en común | 35 |

Evaluación: 20 de 25 (30 min).

#### M16. Proyecto final — 6 h 00 min
| # | Lección | Min |
|---|---|---|
| 16.1 ★ | Tu plan de inversión personal | 60 |
| 16.2 ★ | Simulador de 12 meses en la Bolsa Escuela | 90 |
| 16.3 | Ficha de análisis de una empresa real | 60 |
| 16.4 | Revisión y rebalanceo de la cartera simulada | 45 |
| 16.5 ★ | Autoevaluación con rúbrica | 45 |

Evaluación: examen final de 40 preguntas (60 min, 75 %), rúbrica (70 %) y certificado.

### 3.1 Resumen de duraciones

| Módulo | Lecciones | Min lecciones | Quiz | Total |
|---|---|---|---|---|
| M0 | 3 | 50 | 15 | 1 h 05 |
| M1 | 9 | 355 | 25 | 6 h 20 |
| M2 | 9 | 355 | 25 | 6 h 20 |
| M3 | 8 | 305 | 25 | 5 h 30 |
| M4 | 9 | 355 | 25 | 6 h 20 |
| M5 | 8 | 315 | 25 | 5 h 40 |
| M6 | 10 | 405 | 30 | 7 h 15 |
| M7 | 9 | 365 | 30 | 6 h 35 |
| M8 | 9 | 380 | 30 | 6 h 50 |
| M9 | 8 | 315 | 25 | 5 h 40 |
| M10 | 8 | 305 | 25 | 5 h 30 |
| M11 | 9 | 370 | 30 | 6 h 40 |
| M12 | 9 | 360 | 30 | 6 h 30 |
| M13 | 8 | 290 | 25 | 5 h 15 |
| M14 | 9 | 345 | 25 | 6 h 10 |
| M15 | 10 | 455 | 30 | 8 h 05 |
| M16 | 5 | 300 | 60 | 6 h 00 |
| Exámenes de nivel | — | — | 160 | 2 h 40 |
| **Total** | **140** | **5,625** | **640** | **104 h 25 min** |

## 4. Evaluaciones

| Evaluación | Formato | Aprobación | Intentos |
|---|---|---|---|
| Mini-quiz de lección | 5 preguntas | 80 % | Ilimitados |
| Quiz de módulo | 15–20 al azar de un banco de 20–25 | 70 % | Ilimitados |
| Examen de nivel | 25 preguntas | 70 % | Ilimitados |
| Examen final | 40 preguntas | 75 % | Ilimitados |
| Proyecto final | Rúbrica | 70 % | Reentrega |

Tipos: opción múltiple, verdadero/falso, numérica (coma o punto, ±1 %, algunas con valores al azar), ordenar, emparejar, señalar en gráfica y minicaso. Volumen ≈ 1,200 preguntas.

## 5. Herramientas

- **Simuladores (10):** S1 Libro de órdenes · S2 Tipos de órdenes · S3 Oferta y demanda · S4 Gráfica de velas con dibujo · S5 Indicadores y probador de reglas · S6 Bono contra tasa · S7 Diversificación · S8 Ciclo emocional · S9 App de broker simulada · S10 Bolsa Escuela 12 meses.
- **Calculadoras (16):** C1 Rendimiento total y anualizado · C2 Interés compuesto con aportaciones · C3 Comisión + IVA · C4 ISR en BMV y dividendos · C5 Rendimiento real · C6 Rendimiento por dividendo · C7 UPA y PER · C8 Razones financieras · C9 Flujos descontados con margen de seguridad · C10 Precio de bono y CETE · C11 Volatilidad · C12 Valor de mercado · C13 Tamaño de posición · C14 Rebalanceo · C15 Aportaciones periódicas · C16 Tipo de cambio y regla del 72.
- **Otras:** cuestionario de perfil, comparador de costos, detector de fraudes, plan de inversión, diario de inversión.
- **Secciones extra:** glosario (~250 términos), línea de tiempo 1602–2024, 15 personajes, fuentes oficiales, hoja de fórmulas.

## 6. Funciones de la web

HTML + CSS + JavaScript sin frameworks ni CDN. Rutas `#/`, `#/curso`, `#/nivel/1`, `#/m/M4`, `#/m/M4/3`, `#/m/M4/quiz`, `#/examen/nivel-1`, `#/examen-final`, `#/proyecto`, `#/simuladores/…`, `#/calculadoras/…`, `#/casos`, `#/glosario/…`, `#/linea-de-tiempo`, `#/fuentes`, `#/buscar?q=`, `#/mi-progreso`, `#/certificado`, `#/aviso`.

- Buscador con sinónimos, sin acentos, tolerancia a 1 error, tecla `/`.
- Progreso en `localStorage` clave `bolsa-progreso-v1`, exportar/importar JSON, reiniciar, `try/catch` con modo en memoria.
- Insignias. Diseño móvil primero (600/960 px), barra inferior, sin desplazamiento horizontal, objetivos ≥ 44 px, impresión.
- Modo claro/oscuro con variables, sin destello; velas distinguibles sin color.
- Accesibilidad AA; solo español (prueba automática).

## 7. Archivos

```
sitios/como-funciona-la-bolsa-de-valores/
├── index.html · estilos.css · icono.svg · LEEME.md
├── js/ app.js · progreso.js · buscador.js · quizzes.js · calculadoras.js · graficas.js · simuladores.js · bolsa-escuela.js
├── datos/ interfaz.js · curso.js · modulo-00.js … modulo-16.js · glosario.js · empresas-ficticias.js · personajes.js · linea-tiempo.js · fuentes.js · examenes.js
└── pruebas/ pruebas-datos.js · pruebas-calculos.js · revisar-idioma.js · pruebas-navegador.js
```

## 8. Pruebas

1. `pruebas-datos.js`: 17 módulos, 140 lecciones, 104 h 25 min, plantilla completa, ≥ 800 palabras de explicación, 5 preguntas por mini-quiz, bancos, enlaces, glosario, etiquetas «Verifica».
2. `pruebas-calculos.js`: 16 calculadoras y motor del libro de órdenes.
3. `revisar-idioma.js`: sin inglés.
4. `pruebas-navegador.js`: todas las rutas en móvil y PC, claro y oscuro, sin errores ni desplazamiento horizontal; progreso, buscador, quizzes, calculadoras y simuladores.
5. `node --check` de todos los `.js`.

## 9. Fases

1. Base + M0. 2. Nivel 1. 3. Nivel 2. 4. Nivel 3. 5. Nivel 4. 6. Nivel 5 y secciones extra. 7. Pruebas, LEEME/README.
