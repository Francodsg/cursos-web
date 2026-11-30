// M14. Laboratorio y proyecto final
registrarModulo({
  id: "m14", n: 14, nivel: 6, titulo: "Laboratorio y proyecto final", quizMin: 60, quizN: 20, minEsperado: 370, final: true, aprobar: 75,
  objetivo: "Integrar lo aprendido con talleres seguros, un proyecto final evaluado con rúbrica (casa, negocio o escuela y comunidad) y el examen final del curso.",
  clave: "laboratorio taller proyecto final rubrica auditoria energetica propuesta solar negocio escuela comunidad examen final certificado",
  actividades: ["Hacer el [taller de la curva I–V](#/experimento/e-taller-panel) con tu minipanel.", "Comparar fuentes caseras en el [taller de comparación](#/experimento/e-taller-comparar).", "Elegir y completar uno de los tres proyectos finales con su rúbrica.", "Presentar el [examen final](#/examen-final)."],
  ejemplos: ["Proyecto A: una casa de 520 kWh por bimestre en Jalisco necesita unos 1,8 kWp para cubrir el 100 %.", "Proyecto B: una papelería que paga 4 000 $ al mes podría recuperar 8 kWp en unos 4 años (ilustrativo)."],
  sims: ["S5", "S12"], calcs: ["C2", "C6", "C9", "C14"], gen: ["dimension", "payback", "produccion"],
  proyecto: "Elige **uno** de los tres proyectos (A: tu casa, B: un negocio, C: tu escuela o comunidad), complétalo con los pasos de su lección y autoevalúalo con la rúbrica de 5 criterios y 4 niveles. Al marcar los 5 criterios en el nivel «Sobresaliente» ganas la insignia «Proyecto entregado».",
  evaluacion: "**Examen final** de 40 preguntas de todo el curso (60 min), con preguntas numéricas de valores aleatorios. Se aprueba con el **75 %** y da el certificado del curso. Los proyectos se autoevalúan con su rúbrica.",
  extra: [
    { t: "om", p: "En un proyecto final, ¿qué hace creíble una propuesta solar?", o: ["Datos del recibo, supuestos claros y fuentes con fecha", "Prometer pagar cero pesos", "Usar el bimestre más alto", "No mostrar cálculos"], c: 0, e: "La rúbrica premia datos, cálculos, justificación y vigencia.", lec: "14-4" },
    { t: "vf", p: "Los talleres del laboratorio usan solo minipaneles y motores de 12 V o menos.", c: true, e: "Es la regla de oro del curso.", lec: "14-2" }
  ],
  lecciones: [
    {
      id: "14-1", t: "Cómo usar el laboratorio y las calculadoras", d: "Recorrido por las herramientas.", min: 25,
      preg: "Tienes 14 simulaciones, 15 calculadoras y 24 experimentos. ¿Cuáles usarás para tu proyecto final?",
      obj: ["Elegir las herramientas del laboratorio adecuadas para cada tipo de pregunta.", "Usar las calculadoras de forma crítica, revisando supuestos y unidades."],
      txt: `El **laboratorio virtual** reúne todo lo que necesitas para practicar y para tu proyecto final. Aquí tienes un mapa para usarlo bien.

## Las simulaciones (para entender)
| Si quieres entender… | Usa |
|---|---|
| La matriz energética y el clima | [S1](#/simulacion/S1), [S2](#/simulacion/S2) |
| Cómo llega el Sol al panel | [S3](#/simulacion/S3) |
| Cómo funciona la celda y su curva | [S4](#/simulacion/S4), [S5](#/simulacion/S5), [S6](#/simulacion/S6) |
| El inversor | [S7](#/simulacion/S7) |
| Eólica, hidráulica y geotermia | [S8](#/simulacion/S8), [S9](#/simulacion/S9), [S10](#/simulacion/S10) |
| Baterías y la casa solar en 24 h | [S11](#/simulacion/S11), [S12](#/simulacion/S12) |
| La red y el hidrógeno | [S13](#/simulacion/S13), [S14](#/simulacion/S14) |

## Las calculadoras (para decidir)
| Pregunta | Calculadora |
|---|---|
| ¿Cuánto consumen mis aparatos? | [C2](#/calculadora/C2) |
| ¿Cuánto pago por escalones? | [C3](#/calculadora/C3) |
| ¿Cuánto CO₂ emito? | [C4](#/calculadora/C4) |
| ¿Cuánto sol tiene mi estado? | [C5](#/calculadora/C5) |
| ¿Cuántos paneles necesito? | [C6](#/calculadora/C6), [C7](#/calculadora/C7) |
| ¿Cuándo recupero la inversión? | [C9](#/calculadora/C9) (casa), [C14](#/calculadora/C14) (negocio) |
| ¿Qué batería necesito? | [C10](#/calculadora/C10) |
| ¿Qué calentador solar? | [C11](#/calculadora/C11) |
| ¿Cuánta potencia da el viento o el agua? | [C12](#/calculadora/C12), [C13](#/calculadora/C13) |
| ¿Qué fuente es más barata por kWh? | [C15](#/calculadora/C15) |
| Conversión de unidades | [C1](#/calculadora/C1) |

## Usar las calculadoras con criterio
1. **Revisa las unidades** de cada campo (kWh por bimestre o por año, W o kW, % o fracción).
2. **Lee los pasos**: si un resultado parece raro, revisa qué número escribiste.
3. **Cambia los supuestos** (tarifa, HSP, PR, aumento de tarifa) y observa cuánto cambia el resultado: así sabes qué datos son más importantes.
4. **Anota la fecha** de los precios y tarifas que uses: son orientativos y cambian.
5. **Compara** con otra fuente (una cotización real, PVWatts, un recibo).

## Los experimentos (para tocar con seguridad)
Los experimentos del catálogo usan **minipaneles de 12 V o menos**, pilas y motores pequeños. Los marcados 🔴 se hacen solo con simulación. Marca los que completes: cuentan para tus insignias.

## Tu portafolio
Para el proyecto final, guarda en una carpeta (física o digital):
- Fotos y tablas de tus experimentos.
- Capturas de las simulaciones con tus conclusiones.
- Los resultados de las calculadoras con sus pasos.
- Tus recibos o datos del caso.

## Respuesta a la pregunta
Depende del proyecto: para la casa, C2, C3, C5, C6, C7 y C9 con S12; para un negocio, C14 y C15; para la escuela, C2, C4, C6 y C11.`,
      idea: "Las simulaciones sirven para entender, las calculadoras para decidir y los experimentos para tocar con seguridad. Usa las calculadoras con criterio: revisa unidades, lee los pasos, cambia supuestos, anota fechas y compara con otra fuente.",
      mx: "Para tu proyecto, usa los datos reales de tu recibo de CFE y las HSP de tu estado (calculadora C5), y anota la fecha de las tarifas que consultes.",
      calc: "C5",
      vida: "Arma la carpeta de tu portafolio con cuatro secciones (experimentos, simulaciones, calculadoras y datos del caso) y elige cuál de los tres proyectos harás.",
      err: ["Copiar el resultado de una calculadora sin revisar las unidades.", "Usar precios sin fecha.", "Hacer experimentos 🔴 en casa."],
      ejer: [["¿Qué calculadora usas para saber cuántos paneles necesitas?", "La C6 (y la C7 para el techo)."], ["¿Qué simulación muestra la casa solar en 24 horas?", "La S12."], ["¿Por qué conviene cambiar los supuestos en una calculadora?", "Para ver qué datos influyen más en el resultado."]],
      quiz: [
        { t: "om", p: "Para calcular el retorno de un negocio usas…", o: ["C14", "C1", "C12", "C4"], c: 0, e: "Retorno para negocio." },
        { t: "om", p: "Para entender la curva de un panel usas…", o: ["S5", "S2", "S9", "S14"], c: 0, e: "Curva I–V." },
        { t: "vf", p: "Conviene anotar la fecha de las tarifas y precios que uses.", c: true, e: "Cambian con el tiempo." },
        { t: "om", p: "Si el resultado de una calculadora parece raro, primero…", o: ["Revisa las unidades y los pasos", "Cámbialo a mano", "Ignóralo", "Borra la página"], c: 0, e: "Muchos errores son de unidades." },
        { t: "om", p: "Los experimentos 🔴 se hacen…", o: ["Solo como simulación", "En la cocina", "Con un amigo", "En el techo"], c: 0, e: "Nunca en casa." }
      ],
      res: ["Simulaciones para entender, calculadoras para decidir, experimentos para tocar.", "Elige las herramientas según tu proyecto.", "Revisa unidades, pasos, supuestos y fechas.", "Compara con otra fuente.", "Arma un portafolio con todo tu trabajo."]
    },
    {
      id: "14-2", t: "Taller con minipanel solar", d: "Voc, Isc, potencia contra inclinación y sombra; gráfica propia.", min: 50, e: true,
      preg: "Con un minipanel, un multímetro y unas resistencias, ¿puedes construir la misma curva que usan los ingenieros para diseñar parques solares?",
      obj: ["Medir y graficar la curva I–V de un minipanel y encontrar su punto de máxima potencia.", "Comprobar experimentalmente el efecto de la inclinación, la sombra y la temperatura."],
      txt: `Este taller reúne los experimentos de los módulos 3 y 4 en una práctica completa. **Usa solo un minipanel de 12 V o menos (10 W o menos).**

## Material
- Minipanel de 6 V (o hasta 12 V) y 1 a 5 W.
- Multímetro (de preferencia dos: uno para voltaje y otro para corriente).
- Resistencias de 10, 22, 47, 100, 220, 470 y 1 000 Ω (de 1 W si el panel es de más de 2 W).
- Cables con caimanes, transportador, cartón y cinta negra.
- Un día soleado y despejado, cerca del mediodía.

## Parte 1: la curva I–V
1. Coloca el panel de frente al Sol y espera a que su temperatura se estabilice.
2. Mide **Voc** (sin carga) e **Isc** (multímetro en mA conectado directo; en un minipanel es seguro).
3. Conecta cada resistencia y mide el **voltaje** y la **corriente**.
4. Calcula la **potencia** P = V × I para cada caso.
5. Haz una tabla y una **gráfica** de I contra V; marca el punto de mayor potencia (**MPP**).
6. Calcula el **factor de forma**: FF = Pmax ÷ (Voc × Isc).

Ejemplo de tabla:
| R (Ω) | V (V) | I (mA) | P (mW) |
|---|---|---|---|
| 0 (Isc) | 0 | 180 | 0 |
| 22 | 3,9 | 176 | 686 |
| 47 | 5,6 | 119 | 666 |
| ∞ (Voc) | 6,8 | 0 | 0 |
(Valores ilustrativos; tus números dependerán de tu panel y del sol.)

## Parte 2: inclinación
Con la resistencia más cercana al MPP, mide la potencia con el panel a 0°, 20°, 40°, 60° y 90° mirando al sur. Grafica potencia contra ángulo y compáralo con la simulación [S3](#/simulacion/S3).

## Parte 3: sombra
Tapa media celda, una celda y luego la misma área repartida en varias celdas. Mide la potencia en cada caso y compáralo con [S6](#/simulacion/S6).

## Parte 4: temperatura (con un adulto)
Mide Voc con el panel caliente y después de enfriarlo por detrás con una bolsa de hielo (sin mojar los contactos). Calcula cuánto cambió el voltaje por grado.

## Análisis
Responde por escrito:
1. ¿Dónde está el MPP de tu panel? ¿Cuánta potencia da y qué % de su potencia nominal?
2. ¿Qué ángulo dio más potencia? ¿Se parece a la latitud de tu ciudad?
3. ¿Cuánto bajó la potencia con una sola celda sombreada? ¿Por qué?
4. ¿Qué pasó con el voltaje al enfriar el panel?
5. ¿Qué aprendiste que aplicarías al diseñar un sistema real?

## Seguridad
- Solo minipaneles de 12 V o menos; nunca paneles de techo.
- No mires al Sol ni a reflejos intensos.
- Cuidado con el panel caliente.
- Recicla las pilas y guarda los componentes.`,
      idea: "Con un minipanel, un multímetro y resistencias puedes trazar la curva I–V, encontrar el punto de máxima potencia y el factor de forma, y comprobar con tus propios datos el efecto de la inclinación, la sombra y la temperatura.",
      mx: "Los minipaneles de 6 V se consiguen en tiendas de electrónica y en lámparas solares de jardín. Haz el taller cerca del mediodía en un día despejado; en temporada de lluvias, busca una mañana soleada.",
      sim: "S5", exp: "e-taller-panel",
      vida: "Realiza las cuatro partes del taller, haz tus tablas y gráficas y responde las cinco preguntas de análisis. Guárdalo en tu portafolio.",
      err: ["Medir con nubes pasando: los datos cambian entre mediciones.", "Usar resistencias de poca potencia que se calientan.", "Usar un panel de techo en lugar de un minipanel."],
      ejer: [["¿Cómo se calcula la potencia de cada medición?", "P = V × I."], ["¿Qué es el factor de forma?", "Pmax ÷ (Voc × Isc)."], ["¿Qué debería pasar con el voltaje al enfriar el panel?", "Debería subir un poco."]],
      quiz: [
        { t: "num", p: "En tu taller mediste 5,6 V y 120 mA. ¿Cuál es la potencia en mW?", r: 672, u: "mW", e: "5,6 × 120 = 672 mW." },
        { t: "num", p: "Voc = 7 V, Isc = 0,2 A y Pmax = 1 W. ¿Cuál es el factor de forma? (2 decimales)", r: 0.71, u: "", e: "1 ÷ (7 × 0,2) = 0,71." },
        { t: "vf", p: "Medir la corriente de cortocircuito de un minipanel de 6 V con el multímetro es seguro.", c: true, e: "La corriente es muy pequeña; nunca lo hagas con un panel de techo." },
        { t: "om", p: "¿Por qué conviene medir cerca del mediodía en un día despejado?", o: ["Porque la luz es más estable e intensa", "Porque el panel produce de noche", "Porque hace frío", "No importa"], c: 0, e: "Los datos son comparables." },
        { t: "om", p: "Si una sola celda sombreada baja mucho la potencia, se debe a que…", o: ["Las celdas están en serie", "El panel está roto", "El multímetro falla", "Hay mucha luz"], c: 0, e: "La celda más débil limita la corriente." }
      ],
      res: ["La curva I–V se traza midiendo V e I con distintas resistencias.", "El MPP es el punto de mayor V × I.", "La inclinación cambia la potencia; el mejor ángulo se acerca a la latitud.", "Una celda sombreada limita a todo el grupo.", "El frío sube el voltaje; el calor lo baja."]
    },
    {
      id: "14-3", t: "Taller: miniaerogenerador y turbina de agua", d: "Comparar las fuentes caseras.", min: 45,
      preg: "En tu casa, ¿qué produce más energía: un minipanel al sol, un minimolino frente a un ventilador o una ruedita en la llave del agua?",
      obj: ["Construir y medir un miniaerogenerador y una miniturbina de agua.", "Comparar fuentes caseras con la misma carga y relacionarlo con las fuentes reales."],
      txt: `Este taller junta los experimentos de los módulos 6 y 7 y los compara con el minipanel. **Solo motores de juguete y voltajes de 12 V o menos.**

## Material
- Minipanel de 6 V (del taller anterior).
- Miniaerogenerador: motor de CD de 3 a 6 V con hélice ([experimento](#/experimento/e-mini-eolico)).
- Miniturbina: motor de CD con rueda de paletas protegido con plástico ([experimento](#/experimento/e-turbina)).
- Resistencia de 100 Ω, LED rojo, multímetro, ventilador de mesa con rejilla, agua de la llave (en el fregadero o al aire libre).

## Procedimiento
1. Conecta cada fuente a la **misma resistencia de 100 Ω**.
2. Mide el **voltaje** en la resistencia y calcula la **potencia**: P = V² ÷ R.
3. Repite en distintas condiciones:
   - **Minipanel:** sol pleno, sombra, nublado.
   - **Miniaerogenerador:** ventilador en velocidad baja, media y alta, a 50 cm y a 1 m.
   - **Miniturbina:** chorro pequeño y grande, desde 10 y 30 cm.
4. Prueba si cada fuente enciende el **LED**.
5. Haz una tabla comparativa.

| Fuente | Condición | V (V) | P (mW) | ¿Enciende el LED? |
|---|---|---|---|---|
| Panel | Sol pleno | | | |
| Panel | Sombra | | | |
| Viento | Alta, 50 cm | | | |
| Viento | Baja, 1 m | | | |
| Agua | Chorro grande | | | |
| Agua | Chorro pequeño | | | |

## Análisis
1. ¿Qué fuente dio más potencia en su mejor condición? ¿Y en su peor?
2. Para el viento: al acercar el ventilador al doble de cerca, ¿cuánto cambió la potencia? ¿Se acerca a la regla del cubo (lección 6.5)?
3. Para el agua: ¿qué influyó más, la altura o el caudal? Relaciónalo con P = ρ·g·Q·H·η.
4. ¿Qué fuente funcionaría de noche? ¿Cuál con mal clima?
5. Si tuvieras que dar electricidad a un pueblo de montaña con arroyo, sol y viento, ¿qué combinación propondrías y por qué?

## Lo que aprendes
- Cada fuente depende de un **recurso distinto** (luz, viento, agua) que varía con el clima y la hora.
- Por eso las redes reales **combinan** fuentes y usan almacenamiento (lecciones 1.7, 2.7 y 9.10).
- La regla del cubo del viento y la proporcionalidad del agua se notan incluso con juguetes.

## Seguridad
- No metas los dedos en las aspas; usa ventiladores con rejilla; con un adulto.
- Mantén el agua lejos de los contactos de la casa; usa el fregadero o el patio.
- Solo motores y paneles de 12 V o menos.
- Seca los motores antes de guardarlos.`,
      idea: "Comparar un minipanel, un miniaerogenerador y una miniturbina con la misma resistencia muestra que cada fuente depende de un recurso distinto y variable: por eso las redes reales combinan fuentes y almacenamiento. Las reglas del viento (cubo) y del agua (altura y caudal) se ven incluso con juguetes.",
      mx: "Muchas comunidades rurales de México combinan paneles con microhidráulicas o aerogeneradores pequeños: este taller es una versión de juguete de esas decisiones.",
      sim: "S8", exp: "e-taller-comparar",
      vida: "Haz el taller, llena la tabla comparativa y responde las cinco preguntas de análisis. Añádelo a tu portafolio con fotos.",
      err: ["Usar distintas resistencias para cada fuente: así no se pueden comparar.", "Mojar los contactos eléctricos de la casa.", "Acercar los dedos a las aspas."],
      ejer: [["¿Por qué se usa la misma resistencia para todas las fuentes?", "Para comparar su potencia en las mismas condiciones."], ["¿Cómo se calcula la potencia con el voltaje y la resistencia?", "P = V² ÷ R."], ["¿Qué fuente casera podría funcionar de noche?", "La turbina de agua (o el viento si sopla)."]],
      quiz: [
        { t: "num", p: "Mides 2 V en una resistencia de 100 Ω. ¿Qué potencia en mW?", r: 40, u: "mW", e: "2² ÷ 100 = 0,04 W = 40 mW." },
        { t: "om", p: "Si acercas el ventilador y la velocidad del aire se duplica, la potencia del miniaerogenerador idealmente…", o: ["Se multiplica por unas 8", "Se duplica", "No cambia", "Baja"], c: 0, e: "Regla del cubo." },
        { t: "vf", p: "Para comparar fuentes hay que usar la misma carga.", c: true, e: "Así la comparación es justa." },
        { t: "om", p: "En la miniturbina, si el agua cae desde más altura…", o: ["Aumenta la potencia", "Baja la potencia", "No cambia", "Se detiene"], c: 0, e: "P es proporcional a la altura." },
        { t: "om", p: "La conclusión principal del taller es que…", o: ["Conviene combinar fuentes porque cada una depende de un recurso variable", "Una sola fuente siempre gana", "Ninguna sirve", "Solo sirve el gas"], c: 0, e: "Como en las redes reales." }
      ],
      res: ["Cada fuente casera depende de un recurso distinto.", "Se comparan con la misma resistencia: P = V² ÷ R.", "El viento sigue aproximadamente la regla del cubo.", "En el agua influyen la altura y el caudal.", "Conviene combinar fuentes y almacenamiento."]
    },
    {
      id: "14-4", t: "Proyecto A: auditoría energética y propuesta solar para mi casa", d: "Inventario, ahorro, dimensionamiento, costo, retorno y lista de trámites.", min: 60, e: true,
      preg: "Con todo lo que aprendiste, ¿puedes entregar a tu familia un documento que diga cuánto consumen, cómo ahorrar y si les conviene poner paneles?",
      obj: ["Realizar una auditoría energética completa de una casa.", "Elaborar una propuesta solar justificada con cálculos, supuestos, fuentes con fecha y plan de trámites."],
      txt: `Este proyecto integra los niveles 1, 2 y 5. Trabaja con **tu casa** (o con una casa real de un familiar, con su permiso). **No** subas al techo sin seguridad ni manipules la instalación eléctrica.

## Entregable
Un documento de 4 a 8 páginas (o una presentación) con estas secciones:

### 1. Diagnóstico del consumo
- Tarifa, número de personas y ciudad.
- Historial de 6 bimestres, consumo anual, promedio bimestral y mensual (lección 10.2).
- ¿Cerca del límite de DAC?
- Huella de carbono (lección 1.6, [C4](#/calculadora/C4)).

### 2. Inventario de aparatos
- Tabla con potencia, horas y kWh por bimestre ([C2](#/calculadora/C2)).
- Comparación con el recibo y los tres mayores consumidores.

### 3. Plan de ahorro
- Al menos cinco medidas (gratis, baratas y de inversión), con su ahorro estimado en kWh y pesos (lecciones 2.8 y 10.3).
- Consumo esperado después del ahorro.

### 4. Evaluación del techo
- Área útil, orientación, sombras (mapa de sombras), tipo de techo y estado (lección 10.4). Usa fotos o una imagen satelital si no es seguro subir.

### 5. Dimensionamiento
- HSP de tu estado ([C5](#/calculadora/C5)), kWp, número de paneles, área y producción estimada (lección 10.5, [C6](#/calculadora/C6)).
- Justifica cuánto cubrir según tu tarifa.
- Tipo de inversor recomendado (lección 10.6).
- Opcional: calentador solar ([C11](#/calculadora/C11)).

### 6. Costo y retorno
- Costo estimado con rango y **fecha** (lección 10.7), o una cotización real.
- Ahorro anual, recuperación, VPN y TIR con tres escenarios ([C9](#/calculadora/C9)).

### 7. Trámites, seguridad y mantenimiento
- Lista de documentos para la interconexión con CFE (lección 11.3).
- Las preguntas para cotizar (lección 10.10) y la lista de supervisión (lección 11.6).
- Calendario de mantenimiento (lección 11.8).

### 8. Conclusión y fuentes
- Recomendación clara: ¿conviene, con qué condiciones?
- Fuentes consultadas **con fecha** (CFE, SENER, atlas solar, cotizaciones).

## Rúbrica (5 criterios × 4 niveles)
| Criterio | Inicial (1) | En desarrollo (2) | Logrado (3) | Sobresaliente (4) |
|---|---|---|---|---|
| **Datos** | Datos inventados o incompletos | Algunos datos reales | Recibo e historial reales | Datos reales completos y verificados |
| **Cálculos** | Con errores graves | Con algunos errores | Correctos | Correctos, con pasos y escenarios |
| **Justificación** | Sin explicar decisiones | Explicación parcial | Decisiones explicadas | Decisiones explicadas y comparadas con alternativas |
| **Seguridad y vigencia** | No menciona | Menciona de forma general | Incluye reglas de seguridad y fechas | Seguridad, fechas y fuentes oficiales en cada dato que cambia |
| **Presentación** | Desordenada | Comprensible | Clara y ordenada | Clara, con tablas y gráficas, lista para compartir |

Marca abajo los criterios en los que alcanzaste el nivel **Sobresaliente**.`,
      idea: "El proyecto A integra diagnóstico del consumo, inventario, plan de ahorro, evaluación del techo, dimensionamiento, costo y retorno, trámites, seguridad y mantenimiento, con una conclusión clara y fuentes con fecha. Se autoevalúa con una rúbrica de 5 criterios y 4 niveles.",
      mx: "Usa tu recibo de CFE real, las HSP de tu estado y, si puedes, una cotización real de un instalador. Anota la fecha de cada tarifa y precio que consultes.",
      vig: "tarifas, costos y trámites que uses en el proyecto deben llevar fecha y fuente",
      calc: ["C2", "C6", "C9"],
      rubrica: ["**Datos:** uso datos reales completos y verificados (recibo, historial, techo).", "**Cálculos:** son correctos, muestran pasos y prueban escenarios.", "**Justificación:** explico cada decisión y la comparo con alternativas.", "**Seguridad y vigencia:** incluyo reglas de seguridad y cada dato que cambia lleva fecha y fuente oficial.", "**Presentación:** es clara, con tablas y gráficas, lista para compartir con mi familia."],
      vida: "Elabora el proyecto A con las 8 secciones y preséntalo a tu familia. Pide su opinión y anota qué preguntas te hicieron.",
      err: ["Usar un solo recibo en lugar del historial.", "Dar un costo sin fecha ni fuente.", "Recomendar paneles sin revisar antes el ahorro posible."],
      ejer: [["¿Cuántas secciones tiene el entregable del proyecto A?", "Ocho."], ["¿Qué calculadoras usarías para el dimensionamiento y el retorno?", "C5 y C6 para dimensionar; C9 para el retorno."], ["¿Qué debe llevar cada dato que cambia?", "Fecha y fuente oficial."]],
      quiz: [
        { t: "om", p: "La primera sección del proyecto A es…", o: ["El diagnóstico del consumo", "El contrato con CFE", "La compra de paneles", "La instalación"], c: 0, e: "Sin datos no hay propuesta." },
        { t: "num", p: "Una casa consume 520 kWh por bimestre en Jalisco (5,8 HSP) con PR 0,8. ¿kWp para el 100 %? (2 decimales)", r: 1.84, u: "kWp", tol: 0.03, e: "3 120 ÷ (5,8 × 365 × 0,8) = 1,84 kWp." },
        { t: "vf", p: "En el proyecto, los costos deben presentarse con fecha y fuente.", c: true, e: "Cambian con el tiempo." },
        { t: "om", p: "En la rúbrica, el nivel «Sobresaliente» de cálculos pide…", o: ["Cálculos correctos con pasos y escenarios", "Solo el resultado final", "Cálculos aproximados sin pasos", "No calcular"], c: 0, e: "Así se pueden revisar." },
        { t: "om", p: "Si no es seguro subir al techo para evaluarlo…", o: ["Usa fotos o una imagen satelital", "Sube de todos modos", "Inventa las medidas", "Omite la sección"], c: 0, e: "La seguridad es primero." }
      ],
      res: ["El proyecto A evalúa tu casa de principio a fin.", "Incluye consumo, inventario, ahorro, techo y dimensionamiento.", "Incluye costo, retorno, trámites, seguridad y mantenimiento.", "Termina con una recomendación clara y fuentes con fecha.", "Se autoevalúa con 5 criterios en 4 niveles."]
    },
    {
      id: "14-5", t: "Proyecto B: propuesta solar para un negocio", d: "Perfil de consumo, sistema, VPN, TIR y recomendación.", min: 60, e: true,
      preg: "La tiendita de la esquina paga mucho de luz. ¿Puedes prepararle al dueño una propuesta profesional que lo ayude a decidir?",
      obj: ["Elaborar una propuesta solar para un negocio con perfil de consumo, dimensionamiento y análisis financiero.", "Presentar la recomendación con escenarios, riesgos y opciones de financiamiento."],
      txt: `Este proyecto integra el módulo 12. Trabaja con un **negocio real** (con permiso del dueño) o con un caso ficticio bien documentado.

## Entregable
Una propuesta de 5 a 10 páginas (o presentación) con:

### 1. Resumen ejecutivo (media página)
Recomendación, tamaño del sistema, inversión, ahorro anual, recuperación y TIR. El dueño debe entender la decisión en un minuto.

### 2. Datos del negocio
Giro, ubicación, horario, tarifa (PDBT, GDBT, GDMTH…), consumo de 12 meses, precio promedio por kWh, demanda máxima y factor de potencia si aplica (lección 12.1).

### 3. Perfil de consumo
Gráfica o descripción hora por hora; autoconsumo esperado; cargas que se pueden mover a mediodía (lección 12.2).

### 4. Medidas de eficiencia
Iluminación, refrigeración, motores, aire acondicionado, factor de potencia, con ahorro estimado.

### 5. Dimensionamiento
kWp, paneles, área, límites (techo, subestación, red), inversor y producción estimada (lección 12.3). Si conviene, calentador solar (lección 12.9) o bombeo solar (lección 12.10).

### 6. Costos
Rango por kWp con fecha o cotización real; costos especiales (estructura, obras eléctricas) (lección 12.4).

### 7. Análisis financiero
- Ahorro por energía y, si aplica, por demanda.
- Recuperación, VPN y TIR en escenarios **pesimista, base y optimista** ([C14](#/calculadora/C14), [C9](#/calculadora/C9)) (lección 12.5).
- Beneficio fiscal **orientativo**, con la nota «confirmar con el contador» (lección 12.6).
- Costo nivelado del sistema comparado con el precio de CFE ([C15](#/calculadora/C15)).

### 8. Financiamiento
Comparación de contado, crédito, arrendamiento y PPA (lección 12.7).

### 9. Riesgos y mitigación
Cambios de tarifa, sombras futuras, clima extremo, fallas del inversor, trámites; cómo mitigarlos (garantías, seguros, monitoreo).

### 10. Emisiones y comunicación
Toneladas de CO₂ evitadas y un mensaje honesto para clientes (lección 12.11).

### 11. Siguientes pasos y fuentes
Cotizaciones a pedir, trámite con CFE, consulta fiscal. Fuentes con fecha.

## Rúbrica (5 criterios × 4 niveles)
| Criterio | Inicial (1) | En desarrollo (2) | Logrado (3) | Sobresaliente (4) |
|---|---|---|---|---|
| **Datos** | Inventados | Parciales | Reales del negocio | Reales, completos, con perfil horario |
| **Cálculos** | Con errores graves | Algunos errores | Correctos | Correctos con VPN, TIR y tres escenarios |
| **Justificación** | Sin argumentos | Parcial | Decisión argumentada | Argumentada y comparada con alternativas de financiamiento |
| **Seguridad y vigencia** | No menciona | General | Fechas y advertencias | Fechas, fuentes oficiales y nota fiscal en cada dato sensible |
| **Presentación** | Desordenada | Comprensible | Clara | Profesional, con resumen ejecutivo y gráficas |

Marca abajo los criterios en los que alcanzaste el nivel **Sobresaliente**.`,
      idea: "El proyecto B es una propuesta profesional para un negocio: resumen ejecutivo, datos y perfil, eficiencia, dimensionamiento, costos, análisis financiero con escenarios, financiamiento, riesgos, emisiones y siguientes pasos. Se autoevalúa con una rúbrica de 5 criterios y 4 niveles.",
      mx: "Para un negocio real, pide permiso al dueño, usa sus recibos de CFE de 12 meses, consulta las tarifas comerciales vigentes y deja claro que la parte fiscal debe confirmarla su contador.",
      vig: "tarifas comerciales, costos y reglas fiscales del proyecto deben llevar fecha y fuente",
      calc: ["C14", "C9", "C15"],
      rubrica: ["**Datos:** uso datos reales y completos del negocio, incluido el perfil horario.", "**Cálculos:** calculo correctamente la recuperación, el VPN y la TIR en tres escenarios.", "**Justificación:** argumento la decisión y comparo las opciones de financiamiento.", "**Seguridad y vigencia:** cada dato sensible lleva fecha, fuente oficial y, en lo fiscal, la nota de consultar al contador.", "**Presentación:** es profesional, con resumen ejecutivo y gráficas."],
      vida: "Elabora el proyecto B y preséntalo al dueño del negocio (o a tu grupo). Anota sus preguntas y mejora la propuesta con ellas.",
      err: ["Prometer ahorros sin escenarios ni supuestos.", "Presentar el beneficio fiscal como seguro.", "Olvidar el resumen ejecutivo."],
      ejer: [["¿Qué debe contener el resumen ejecutivo?", "Recomendación, tamaño, inversión, ahorro, recuperación y TIR."], ["¿Qué tres escenarios se analizan?", "Pesimista, base y optimista."], ["¿Qué nota debe acompañar al beneficio fiscal?", "Que es orientativo y debe confirmarse con un contador."]],
      quiz: [
        { t: "om", p: "La sección que el dueño debe entender en un minuto es…", o: ["El resumen ejecutivo", "El anexo de fichas técnicas", "Las fuentes", "El calendario"], c: 0, e: "Resume la decisión." },
        { t: "num", p: "Un negocio invierte 300 000 $ y ahorra 75 000 $ al año. ¿Recuperación simple en años?", r: 4, u: "años", e: "300 000 ÷ 75 000 = 4 años." },
        { t: "vf", p: "En la propuesta conviene comparar contado, crédito, arrendamiento y PPA.", c: true, e: "El dueño elige con información." },
        { t: "om", p: "Un riesgo que debe aparecer en la propuesta es…", o: ["Cambios de tarifa o sombras futuras", "Que el Sol se apague", "Que el techo se vuelva líquido", "Ninguno"], c: 0, e: "Y cómo mitigarlo." },
        { t: "om", p: "Para comunicar las emisiones evitadas a los clientes, la propuesta debe…", o: ["Usar datos verificables sin exagerar", "Decir 100 % verde siempre", "Inventar cifras", "No mencionarlas"], c: 0, e: "Evita el greenwashing." }
      ],
      res: ["El proyecto B es una propuesta profesional para un negocio.", "Empieza con un resumen ejecutivo claro.", "Incluye perfil, eficiencia, dimensionamiento y costos.", "Analiza VPN, TIR y escenarios, financiamiento y riesgos.", "Se autoevalúa con 5 criterios en 4 niveles."]
    },
    {
      id: "14-6", t: "Proyecto C: plan de transición para mi escuela o comunidad", d: "Diagnóstico, mezcla de tecnologías y presupuesto.", min: 45,
      preg: "¿Cómo sería tu escuela, tu colonia o tu pueblo si usaran energía limpia? ¿Puedes diseñar un plan realista?",
      obj: ["Diagnosticar el uso de energía de una escuela o comunidad.", "Proponer un plan de transición con una mezcla de tecnologías, presupuesto, beneficios y participación."],
      txt: `Este proyecto integra todo el curso con un enfoque **social**. Trabaja con tu escuela, tu colonia, un centro comunitario o un pueblo (con permiso de las autoridades o responsables).

## Entregable
Un plan de 4 a 8 páginas (o presentación o cartel) con:

### 1. Diagnóstico
- Qué energía se usa: electricidad (recibos, tarifa), gas, leña, gasolina, agua.
- Consumos principales: iluminación, computadoras, bombas, refrigeración, cocina, transporte.
- Problemas: recibos altos, apagones, falta de agua caliente, humo de leña, falta de red.
- Huella de carbono aproximada.

### 2. Recursos disponibles
- Sol (HSP de tu estado), viento, agua (arroyos), biomasa (residuos orgánicos), techos y terrenos disponibles.

### 3. Medidas de eficiencia
LED, apagar equipos, mantenimiento, cambios de hábitos, aislamiento.

### 4. Mezcla de tecnologías
Elige y justifica una combinación, por ejemplo:
- **Paneles** en techos de la escuela o del centro comunitario.
- **Calentador solar** para regaderas o cocina.
- **Biodigestor** con residuos de comedor o de granjas.
- **Bombeo solar** para agua.
- **Microrred** o **sistemas aislados** si no hay red.
- **Movilidad**: bicicletas, transporte público, rutas seguras.
Dimensiona cada una con las calculadoras del curso.

### 5. Presupuesto y financiamiento
Rangos de costo con fecha, posibles fuentes de financiamiento (cooperación, programas públicos, empresas locales, comunidad energética) y ahorro esperado.

### 6. Beneficios
Ahorro en dinero, CO₂ evitado, salud (menos humo), educación (laboratorio vivo), resiliencia ante apagones, empleos locales.

### 7. Participación y mantenimiento
Quién decide, quién opera, quién da mantenimiento, cómo se capacitan y cómo se financia el reemplazo de equipos (lección 13.5). Considera la transición justa (lección 13.9).

### 8. Calendario y siguientes pasos
Etapas en meses y años; qué se puede hacer ya (eficiencia) y qué requiere inversión.

## Rúbrica (5 criterios × 4 niveles)
| Criterio | Inicial (1) | En desarrollo (2) | Logrado (3) | Sobresaliente (4) |
|---|---|---|---|---|
| **Datos** | Sin diagnóstico | Diagnóstico parcial | Diagnóstico con datos reales | Diagnóstico completo de energía, recursos y problemas |
| **Cálculos** | Sin cálculos | Algunos cálculos | Dimensionamiento de las tecnologías | Dimensionamiento, presupuesto y beneficios calculados |
| **Justificación** | Sin argumentos | Parcial | Mezcla de tecnologías justificada | Justificada y adaptada a los recursos y a la comunidad |
| **Seguridad y vigencia** | No menciona | General | Seguridad y fechas | Seguridad, fechas, fuentes y plan de mantenimiento |
| **Presentación** | Desordenada | Comprensible | Clara | Clara, atractiva y presentada a la comunidad |

Marca abajo los criterios en los que alcanzaste el nivel **Sobresaliente**.`,
      idea: "El proyecto C diseña la transición de una escuela o comunidad: diagnóstico, recursos, eficiencia, mezcla de tecnologías dimensionada, presupuesto, beneficios, participación y mantenimiento, y calendario. Se autoevalúa con 5 criterios en 4 niveles.",
      mx: "Muchas escuelas de México tienen techos amplios y recibos altos, y muchas comunidades rurales tienen sol, agua y biomasa. Un plan bien hecho puede presentarse a autoridades escolares, municipales o a organizaciones que apoyan proyectos comunitarios.",
      vig: "costos, programas de apoyo y tarifas del plan deben llevar fecha y fuente",
      calc: ["C4", "C6", "C11"],
      rubrica: ["**Datos:** hice un diagnóstico completo de energía, recursos y problemas.", "**Cálculos:** dimensioné las tecnologías y calculé presupuesto y beneficios.", "**Justificación:** la mezcla de tecnologías está justificada y adaptada a la comunidad.", "**Seguridad y vigencia:** incluí seguridad, fechas, fuentes y un plan de mantenimiento.", "**Presentación:** es clara y atractiva, y la presenté a la comunidad."],
      vida: "Elabora el proyecto C y preséntalo en tu escuela o comunidad (en una asamblea, una feria de ciencias o una reunión de padres).",
      err: ["Proponer tecnologías sin considerar los recursos reales del lugar.", "Olvidar quién dará mantenimiento.", "No involucrar a la comunidad en las decisiones."],
      ejer: [["¿Qué debe incluir el diagnóstico?", "Qué energía se usa, consumos principales, problemas y huella."], ["Nombra tres tecnologías posibles para una escuela.", "Paneles, calentador solar, biodigestor, bombeo solar, microrred."], ["¿Por qué es importante el plan de mantenimiento?", "Porque sin él los equipos dejan de funcionar con el tiempo."]],
      quiz: [
        { t: "om", p: "Antes de proponer tecnologías, el proyecto C debe…", o: ["Hacer un diagnóstico y conocer los recursos del lugar", "Comprar paneles", "Pedir dinero", "Elegir la más cara"], c: 0, e: "Las soluciones dependen del lugar." },
        { t: "om", p: "Un biodigestor en una escuela puede usar…", o: ["Residuos orgánicos del comedor", "Pilas usadas", "Plástico", "Vidrio"], c: 0, e: "Produce biogás y fertilizante." },
        { t: "vf", p: "La participación de la comunidad ayuda a que el proyecto dure.", c: true, e: "Lo cuidan quienes lo deciden." },
        { t: "om", p: "Un beneficio educativo de paneles en una escuela es…", o: ["Usarlos como laboratorio vivo", "Que no haya clases", "Más ruido", "Nada"], c: 0, e: "Los alumnos aprenden con datos reales." },
        { t: "om", p: "El calendario del plan debe distinguir…", o: ["Lo que se puede hacer ya y lo que requiere inversión", "Solo el día de la inauguración", "Los cumpleaños", "Nada"], c: 0, e: "La eficiencia puede empezar de inmediato." }
      ],
      res: ["El proyecto C diseña la transición de una escuela o comunidad.", "Empieza con diagnóstico y recursos disponibles.", "Propone una mezcla de tecnologías dimensionada.", "Incluye presupuesto, beneficios, participación y mantenimiento.", "Se autoevalúa con 5 criterios en 4 niveles."]
    },
    {
      id: "14-7", t: "Presentar resultados y siguiente paso", d: "Cómo exponer el proyecto y qué estudiar después.", min: 25,
      preg: "Terminaste el curso. ¿Cómo presentas tu proyecto para que convenza y qué haces después?",
      obj: ["Presentar un proyecto de energía de forma clara y convincente.", "Planear los siguientes pasos de aprendizaje y certificarse en el curso."],
      txt: `## Cómo presentar tu proyecto
1. **Empieza por la conclusión:** «Recomiendo instalar 4 paneles: se recuperan en 4 años y bajan el recibo 85 %».
2. **Cuenta el problema:** el recibo, los apagones, el humo, el gasto en gas.
3. **Muestra los datos clave** en una o dos gráficas sencillas: consumo por bimestre, producción contra consumo (como en [S12](#/simulacion/S12)), ahorro acumulado.
4. **Explica los supuestos** y los escenarios: qué pasa si la tarifa no sube o si produce 10 % menos.
5. **Habla de seguridad y vigencia:** quién instala, qué trámites, dónde verificar los precios.
6. **Termina con los siguientes pasos:** pedir tres cotizaciones, consultar al contador, hacer el trámite.
7. **Prepara respuestas** para preguntas típicas: «¿y si se va la luz?», «¿y si me cambio de casa?», «¿y el granizo?» (página [Preguntas frecuentes](#/preguntas)).

## Consejos
- Usa **pocas palabras** y números redondos en las diapositivas; los detalles van en el documento.
- Muestra **fotos** del techo, del recibo y de tus experimentos.
- Evita prometer «cero pesos para siempre»: la honestidad convence más.
- Practica en voz alta: 5 a 10 minutos.

## El examen final y los certificados
- Presenta el **[examen final](#/examen-final)**: 40 preguntas de todo el curso, 60 minutos, se aprueba con el **75 %**. Puedes repetirlo; cada intento tiene preguntas distintas.
- Al aprobar obtienes el **certificado del curso** (en [Certificados](#/certificado)).
- En cualquier momento puedes imprimir tu **certificado de avance**, y cada nivel aprobado tiene su **certificado de nivel**.
- Revisa tus **insignias** en [Mi progreso](#/progreso).
Recuerda: son constancias de **autoaprendizaje sin valor oficial**.

## Qué estudiar después
| Si te interesó… | Siguiente paso |
|---|---|
| Instalar sistemas | Curso técnico presencial con prácticas y la certificación **EC0586** del CONOCER |
| Diseñar proyectos | Software de diseño fotovoltaico, normas (NOM-001-SEDE), una ingeniería o TSU |
| Electricidad en general | El curso «Cómo funciona la electricidad» de este mismo proyecto (carpeta sitios/como-funciona-la-electricidad) |
| Negocios y finanzas | Evaluación de proyectos, finanzas verdes |
| Ciencia e investigación | Física, química de materiales, baterías, hidrógeno |
| Comunidades y política | Planeación energética, transición justa, derecho energético |

## Mantente al día
La energía cambia rápido. Revisa una vez al año:
- Los informes de la **IEA**, **IRENA** y **Ember**.
- El **PRODESEN** de SENER y los datos del **CENACE**.
- Las tarifas y reglas de **CFE** y la **CNE**.
- La página [Fuentes oficiales y vigencia](#/fuentes) de este curso.

## Gracias
Llegaste al final de 128 lecciones. Ahora sabes de dónde viene la energía, cómo funciona un panel, un aerogenerador, una presa y una batería, cómo calcular un sistema para una casa o un negocio y cómo hacerlo con seguridad y honestidad. Úsalo para ayudar a tu familia, a tu comunidad y, quizá, para construir tu futuro profesional.`,
      idea: "Presenta empezando por la conclusión, con pocos datos clave, supuestos y escenarios, seguridad y vigencia, y siguientes pasos. Aprueba el examen final (75 %) para el certificado, y sigue aprendiendo: formación técnica, ingeniería o investigación, y mantente al día con fuentes oficiales.",
      mx: "Si quieres trabajar instalando sistemas en México, el siguiente paso es un curso técnico presencial con prácticas supervisadas y, después, la certificación EC0586 del CONOCER.",
      sim: "S12",
      vida: "Presenta tu proyecto final en 5 a 10 minutos a tu familia, tu grupo o tu comunidad. Después, presenta el examen final y descarga tu certificado.",
      err: ["Empezar la presentación con detalles técnicos y no con la conclusión.", "Llenar las diapositivas de texto.", "Dejar de actualizarse después del curso."],
      ejer: [["¿Con qué conviene empezar una presentación?", "Con la conclusión o recomendación."], ["¿Con qué porcentaje se aprueba el examen final?", "Con el 75 %."], ["Nombra dos fuentes para mantenerte al día.", "IEA, IRENA, Ember, PRODESEN, CENACE, CFE o CNE."]],
      quiz: [
        { t: "om", p: "Una buena presentación de un proyecto empieza con…", o: ["La conclusión", "Una lista de fórmulas", "Los agradecimientos de 10 minutos", "Las fuentes"], c: 0, e: "Así la audiencia sabe a dónde vas." },
        { t: "om", p: "El examen final tiene…", o: ["40 preguntas y se aprueba con 75 %", "5 preguntas", "100 preguntas al 50 %", "Ninguna pregunta"], c: 0, e: "60 minutos." },
        { t: "vf", p: "Los certificados del curso tienen validez oficial.", c: false, e: "Son constancias de autoaprendizaje." },
        { t: "om", p: "Para trabajar como instalador, el siguiente paso recomendado es…", o: ["Un curso técnico presencial y la certificación EC0586", "Instalar sistemas sin supervisión", "Solo ver videos", "Nada"], c: 0, e: "Con práctica supervisada." },
        { t: "om", p: "Para mantenerte al día conviene revisar cada año…", o: ["Informes de IEA, IRENA, Ember, PRODESEN y tarifas de CFE", "Solo redes sociales", "Nada", "Anuncios de paneles"], c: 0, e: "La energía cambia rápido." }
      ],
      res: ["Presenta empezando por la conclusión.", "Muestra pocos datos clave, supuestos y escenarios.", "Incluye seguridad, vigencia y siguientes pasos.", "Aprueba el examen final (75 %) para el certificado.", "Sigue aprendiendo y mantente al día con fuentes oficiales."]
    }
  ]
});
