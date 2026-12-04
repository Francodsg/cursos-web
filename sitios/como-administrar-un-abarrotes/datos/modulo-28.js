// M28. ¿Franquicia, comisionista o independiente?
registrarModulo({
  id: "m28", n: 28, nivel: 7, titulo: "¿Franquicia, comisionista o independiente?", quizMin: 25, quizN: 20,
  objetivo: "Comparar inversión, riesgo, libertad y ganancia de cada modelo; calcular la recuperación de la inversión; preparar las preguntas antes de firmar; evaluar convertir una tiendita en minisúper; y tomar una decisión guiada con el simulador.",
  clave: "comparar modelos franquicia comisionista independiente inversion riesgo libertad recuperacion de la inversion payback escenarios preguntas antes de firmar convertir tiendita en minisuper decision",
  actividades: ["Compara tres opciones reales o de ejemplo en el [simulador S14](#/simulacion/S14).", "Calcula con [C14](#/herramienta/C14) tres escenarios (malo, esperado, bueno) de la opción que más te interese."],
  sims: ["S14"], herr: ["C14", "C6"], gen: ["equilibrio"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["num", "Inversión de $400,000 y utilidad de $20,000 al mes. ¿Meses para recuperar?", 20, "meses", "400,000 ÷ 20,000."],
    ["vf", "Conviene evaluar cada opción con un escenario de ventas más bajas.", true, "Riesgo."],
    ["om", "Rendimiento anual = …", ["utilidad anual ÷ inversión", "ventas ÷ inversión", "inversión ÷ utilidad", "regalía × 12"], 0, "En porcentaje."],
    ["vf", "Convertir una tiendita en minisúper siempre aumenta la utilidad.", false, "Suben gastos y riesgo; hay que calcular."],
    ["om", "¿Qué conviene hacer antes de firmar cualquier contrato con una marca?", ["Revisarlo con abogado y contador", "Firmar rápido", "No leerlo", "Pagar un anticipo"], 0, "Siempre."]
  ]),
  lecciones: [
    {
      id: "28-1", e: true, t: "Comparar inversión, riesgo, libertad y ganancia", d: "Una matriz para decidir con criterio.", min: 40,
      preg: "¿Qué pesa más para ti: ganar más, arriesgar menos o decidir tú?",
      obj: ["Construir una matriz de decisión con pesos.", "Calificar opciones con datos.", "Interpretar el resultado sin olvidar los números."],
      txt: `## La matriz de decisión
1. **Elige criterios** (ejemplo): utilidad esperada, inversión requerida, riesgo de perder, libertad, patrimonio (poder vender o heredar), tiempo de dedicación.
2. **Pon un peso** a cada criterio según tus prioridades (que sumen 100 %).
3. **Califica** cada opción del 1 al 5 en cada criterio, con datos.
4. **Multiplica** calificación × peso y suma.

## Ejemplo
| Criterio | Peso | Independiente | Comisionista | Franquicia |
|---|---|---|---|---|
| Utilidad esperada | 30 % | 3 | 2 | 4 |
| Inversión baja | 20 % | 3 | 5 | 1 |
| Riesgo bajo | 20 % | 3 | 3 | 2 |
| Libertad | 15 % | 5 | 1 | 2 |
| Patrimonio | 15 % | 5 | 1 | 3 |
| **Puntaje** | | **3.6** | **2.5** | **2.6** |

Cálculo de independiente: 3×0.30 + 3×0.20 + 3×0.20 + 5×0.15 + 5×0.15 = 0.9 + 0.6 + 0.6 + 0.75 + 0.75 = **3.6**.

## Cuidados
- Las calificaciones deben salir de **números** (C14, circular de oferta, contrato), no de impresiones.
- Si una opción tiene un **riesgo inaceptable** (por ejemplo, perder tu casa), descártala aunque tenga buen puntaje.
- La matriz es para **pensar con orden**, no reemplaza el juicio ni la asesoría.`,
      dentro: `Las empresas toman decisiones de inversión con análisis parecidos: comparan rendimiento, riesgo y fit estratégico. FEMSA, por ejemplo, decidió operar tanto OXXO (conveniencia) como Bara (descuento) porque atienden clientes distintos {secundaria}. Una persona también puede tener prioridades que cambian la mejor opción.`,
      ej: { tit: "La matriz de Toño", txt: `Toño (22 años, sin capital) pone peso 40 % a «inversión baja» y 30 % a «aprendizaje». Para él, ser comisionista o empleado de una cadena unos años saca el mejor puntaje. Doña Lupe, con tienda propia, pone peso alto a libertad y patrimonio: para ella gana seguir independiente.` },
      sim: "S14",
      vida: "Haz tu matriz con tus pesos y califica al menos dos opciones con datos reales.",
      err: ["Calificar por impresión.", "No asignar pesos según tus prioridades.", "Ignorar riesgos inaceptables."],
      ejer: [["Opción A: 4 en utilidad (peso 50 %) y 2 en riesgo bajo (peso 50 %). ¿Puntaje?", "3.0."], ["¿Qué haces con una opción con riesgo inaceptable?", "Descartarla aunque tenga buen puntaje."]],
      quiz: qz([
        ["num", "Calificaciones 5 (peso 40 %) y 3 (peso 60 %). ¿Puntaje?", 3.8, "", "2 + 1.8."],
        ["vf", "Los pesos de la matriz dependen de las prioridades de cada persona.", true, "Por eso cambia la mejor opción."],
        ["om", "¿De dónde deben salir las calificaciones?", ["De números y documentos", "De impresiones", "De anuncios", "De rumores"], 0, "Datos."],
        ["vf", "La matriz reemplaza la asesoría legal y contable.", false, "Solo ordena el pensamiento."],
        ["om", "¿Qué criterio mide poder vender o heredar el negocio?", ["Patrimonio", "Libertad", "Inversión", "Riesgo"], 0, "Propiedad."]
      ]),
      res: ["Elige criterios y ponles peso según tus prioridades.", "Califica cada opción con datos.", "Suma calificación × peso.", "Descarta riesgos inaceptables.", "La matriz ordena, no reemplaza el juicio."]
    },
    {
      id: "28-2", t: "Calcular la recuperación de la inversión", d: "Meses para recuperar y rendimiento anual en tres escenarios.", min: 40,
      preg: "¿En cuánto tiempo recuperarías lo que inviertas en una tienda?",
      obj: ["Calcular utilidad mensual, meses de recuperación y rendimiento anual.", "Hacer tres escenarios.", "Comparar con otras opciones de inversión."],
      txt: `## Las fórmulas (calculadora [C14](#/herramienta/C14))
- **Utilidad bruta** = ventas × margen bruto.
- **Pagos a la marca** = ventas × (regalía + publicidad).
- **Utilidad mensual** = utilidad bruta − gastos fijos − pagos a la marca.
- **Meses de recuperación** = inversión ÷ utilidad mensual.
- **Rendimiento anual** = utilidad mensual × 12 ÷ inversión × 100.

## Tres escenarios
| Escenario | Ventas | Para qué |
|---|---|---|
| **Malo** | 20 % abajo de lo esperado | ¿Sobrevivo? |
| **Esperado** | Tu mejor estimación con datos | ¿Conviene? |
| **Bueno** | 15–20 % arriba | ¿Cuánto podría ganar? |

## Ejemplo: tienda independiente nueva
Inversión $600,000; ventas esperadas $450,000/mes; margen 24 %; gastos fijos $80,000 (con tu sueldo).
| Escenario | Ventas | Utilidad | Meses |
|---|---|---|---|
| Malo | $360,000 | $6,400 | 94 |
| Esperado | $450,000 | $28,000 | 21 |
| Bueno | $540,000 | $49,600 | 12 |

## Comparar con otras opciones
Un rendimiento anual de 56 % (escenario esperado: 28,000 × 12 ÷ 600,000) parece alto, pero incluye tu riesgo y tu trabajo (aunque tu sueldo ya está en gastos). Compáralo con lo que ganaría ese dinero en una inversión segura y regulada, y pregúntate si el escenario malo te deja sobrevivir.

## No olvides
- Tu **sueldo** dentro de los gastos fijos.
- La **depreciación** del equipo.
- El **capital de trabajo** dentro de la inversión.
- Los **impuestos** (la utilidad del cálculo es antes de ISR).`,
      dentro: `Las cadenas evalúan cada apertura con análisis de recuperación y comparan contra su costo de capital; las tiendas que no alcanzan sus metas se cierran o se cambian (Soriana y OXXO lo hicieron en 2025–2026 {secundaria}). El franquiciante serio debería mostrarte datos de recuperación de su red; si no los tiene o no los comparte, es una señal de cautela.`,
      ej: { tit: "La misma inversión en franquicia", txt: `Con regalía 3 % y publicidad 1.5 % y ventas esperadas 10 % mayores por la marca ($495,000): utilidad bruta $118,800 − 80,000 − 22,275 = **$16,525** → 36 meses. En el escenario malo con marca ($396,000): 95,040 − 80,000 − 17,820 = **−$2,780**: pérdida. La marca tendría que traer más ventas para compensar.` },
      herr: "C14", sim: "S14",
      vida: "Calcula los tres escenarios de tu tienda actual o de la opción que evalúas. ¿El malo te deja sobrevivir?",
      err: ["Calcular solo el escenario esperado.", "Olvidar tu sueldo o la depreciación.", "Comparar rendimientos sin considerar el riesgo."],
      ejer: [["Inversión $300,000 y utilidad $15,000 al mes. ¿Meses y rendimiento anual?", "20 meses; 60 % anual."], ["¿Qué escenario responde «¿sobrevivo?»", "El escenario malo."]],
      quiz: qz([
        ["num", "Inversión $500,000 y utilidad $25,000 al mes. ¿Meses para recuperar?", 20, "meses", "500,000 ÷ 25,000."],
        ["num", "Utilidad $10,000 al mes e inversión $400,000. ¿Rendimiento anual en %?", 30, "%", "120,000 ÷ 400,000."],
        ["vf", "Si el escenario malo da pérdida, la opción tiene un riesgo importante.", true, "Hay que considerarlo."],
        ["om", "¿Qué debe incluir la inversión?", ["El capital de trabajo", "Solo el letrero", "Solo el local", "Nada"], 0, "Inventario y colchón."],
        ["vf", "La utilidad del cálculo C14 es después de impuestos.", false, "Es antes de ISR."]
      ]),
      res: ["Utilidad = bruta − fijos − pagos a la marca.", "Meses = inversión ÷ utilidad mensual.", "Rendimiento anual = utilidad × 12 ÷ inversión.", "Calcula escenarios malo, esperado y bueno.", "Incluye sueldo, depreciación, capital de trabajo e impuestos."]
    },
    {
      id: "28-3", t: "Preguntas antes de firmar", d: "La lista final para cualquier modelo.", min: 30,
      preg: "¿Qué pregunta, si no la haces, puede costarte años?",
      obj: ["Usar una lista completa de preguntas antes de firmar.", "Pedir respuestas por escrito.", "Reconocer respuestas que son señales de alerta."],
      txt: `## La lista
**Sobre el dinero**
1. ¿Cuánto es la inversión total (cuota, local, equipo, inventario, capital de trabajo)?
2. ¿Cuáles son todos los pagos periódicos y cómo se calculan? ¿Pueden subir?
3. ¿Cómo se calcula mi ingreso (utilidad o comisión) y cuándo se paga?
4. ¿Hay datos de ventas y recuperación de tiendas parecidas?

**Sobre la operación**
5. ¿Qué decido yo y qué decide la marca (surtido, precios, horarios, proveedores)?
6. ¿Estoy obligado a comprar a ciertos proveedores? ¿A qué precios?
7. ¿Quién es el patrón del personal?
8. ¿Qué apoyo recibo (capacitación, supervisión, sistemas)?

**Sobre los riesgos**
9. ¿Quién responde por faltantes, mermas y robos? ¿Qué documentos firmo?
10. ¿Qué pasa si las ventas no llegan?
11. ¿Hay exclusividad de territorio?
12. ¿Qué apoyo hay ante asaltos o extorsión?

**Sobre la salida**
13. ¿Cuánto dura el contrato y cómo se renueva?
14. ¿Cómo y por qué se puede terminar? ¿Cuánto me cuesta salir?
15. ¿Puedo vender o heredar? ¿Hay no competencia después?

## Señales de alerta en las respuestas
- «Eso lo vemos después.»
- «Todos ganan mucho, no te preocupes.»
- «No te puedo dar el contrato hasta que pagues.»
- «Los pagos pueden cambiar según la política vigente» (sin límites).

## Pide todo por escrito
Las respuestas verbales no te protegen. Compara las respuestas con la **circular de oferta** y el **contrato** (lecciones 25.4 y 25.5).`,
      dentro: `Las propias marcas suelen tener áreas de expansión con respuestas preparadas; las buenas marcas responden con documentos. Preguntar no te hace ver desconfiado: te hace ver como un socio serio, que es lo que una buena franquicia o cadena busca.`,
      ej: { tit: "Las respuestas que recibió un conocido de Doña Lupe", txt: `Pregunta 9 (faltantes): «Eso se ve en el contrato, no te preocupes» — y no le dan el contrato antes de pagar. Pregunta 14 (terminación): «Nunca hemos terminado a nadie». Con dos señales de alerta, decide no seguir hasta tener el contrato completo.` },
      sim: "S14",
      vida: "Imprime la lista de 15 preguntas y guárdala. Si algún día evalúas una franquicia o comisión, llénala por escrito.",
      err: ["Aceptar respuestas verbales.", "No preguntar por la salida.", "Pagar antes de tener el contrato."],
      ejer: [["Menciona tres preguntas sobre la salida.", "¿Cuánto dura y cómo se renueva? ¿Cómo se termina y cuánto cuesta salir? ¿Puedo vender o heredar?"], ["Menciona dos respuestas que son señales de alerta.", "«Eso lo vemos después» y «No te doy el contrato hasta que pagues»."]],
      quiz: qz([
        ["vf", "Las respuestas verbales son suficientes para firmar.", false, "Pide todo por escrito."],
        ["om", "¿Cuál es una señal de alerta?", ["«No te doy el contrato hasta que pagues»", "«Aquí está la circular de oferta»", "«Te presento a tres franquiciatarios»", "«Revísalo con tu abogado»"], 0, "Presión sin documentos."],
        ["om", "¿Qué pregunta es sobre riesgos?", ["¿Quién responde por faltantes y mermas?", "¿De qué color es el letrero?", "¿Cuál es tu comida favorita?", "Ninguna"], 0, "Riesgo de inventario."],
        ["vf", "Preguntar mucho te hace ver como un socio serio.", true, "Las buenas marcas lo valoran."],
        ["om", "¿Con qué documentos comparas las respuestas?", ["Circular de oferta y contrato", "El recibo de luz", "La factura global", "Nada"], 0, "Documentos formales."]
      ]),
      res: ["Pregunta sobre dinero, operación, riesgos y salida.", "Pide respuestas por escrito.", "Detecta señales de alerta.", "Compara con la circular y el contrato.", "Preguntar es parte de ser un socio serio."]
    },
    {
      id: "28-4", t: "Convertir una tiendita en minisúper", d: "Crecer en el mismo lugar o cerca, con números.", min: 40,
      preg: "¿Te conviene más ampliar tu tienda que comprar una franquicia?",
      obj: ["Evaluar la conversión de tiendita a minisúper.", "Calcular inversión, nuevo equilibrio y escenarios.", "Planear la transición por etapas."],
      txt: `Para muchos tenderos, la alternativa más realista a una franquicia es **crecer su propia tienda**: pasar a minisúper (lección 1.2).

## Qué cambia
| | Tiendita | Minisúper |
|---|---|---|
| Atención | Mostrador | Autoservicio |
| Productos | 300–1,500 | 1,500–5,000 |
| Personal | Familia | 3–10 personas |
| Sistema | Opcional | Indispensable |
| Gastos fijos | Bajos | Altos |
| Merma por robo | Baja | Más alta |

## Inversión típica (rubros)
Ampliación o cambio de local, anaqueles y góndolas, refrigeración propia, punto de venta con varios cajeros, cámaras, inventario mucho mayor, capital de trabajo y colchón.

## Los números
1. **Nuevo punto de equilibrio** con los gastos fijos nuevos (lección 6.3).
2. **Ventas esperadas** con datos: clientes actuales, lista de productos que piden y no tienes, tráfico de la zona.
3. **Tres escenarios** con C14 (lección 28.2).
4. **Flujo de efectivo** de los primeros 6 meses (lección 5.3).

## Por etapas
| Etapa | Acción | Riesgo |
|---|---|---|
| 1 | Ordenar la tienda actual: caja, inventario, precios, punto de venta | Bajo |
| 2 | Ampliar surtido en el mismo espacio y medir | Bajo |
| 3 | Pasar a autoservicio parcial (algunas categorías) | Medio |
| 4 | Ampliar local o mudarse a uno más grande | Alto |

Cada etapa se hace **solo si la anterior funciona**.`,
      dentro: `Chedraui empezó como un negocio familiar en Xalapa y creció hasta ser una de las cadenas más grandes del país {secundaria}. Muchas cadenas regionales empezaron así. El camino de tiendita a minisúper es el mismo que recorrieron, con una diferencia clave: crecer por etapas medidas reduce el riesgo.`,
      ej: { tit: "El plan de Doña Lupe", txt: `Etapa 1 (ya hecha en el curso). Etapa 2: amplía surtido de 650 a 900 productos y ventas suben 12 %. Etapa 3: renta el local de junto (40 m² más) y pasa limpieza, botanas y despensa a autoservicio. Inversión $280,000; gastos fijos de $28,100 a $52,000; equilibrio de $127,727 a $226,087. Ventas a los 6 meses: $310,000 (margen de seguridad 27 %). Etapa 4 (segunda sucursal): M30.` },
      herr: "C14", sim: "S14",
      vida: "Escribe en qué etapa está tu tienda y qué condición debe cumplirse para pasar a la siguiente.",
      err: ["Saltarse etapas.", "Ampliar sin sistema ni control de inventario.", "No recalcular el equilibrio."],
      ejer: [["Gastos fijos nuevos de $50,000 y margen 23 %. ¿Nuevo equilibrio?", "$217,391."], ["¿Cuál es la primera etapa antes de crecer?", "Ordenar la tienda actual: caja, inventario, precios y punto de venta."]],
      quiz: qz([
        ["num", "Gastos fijos de $45,000 y margen 25 %. ¿Equilibrio?", 180000, "$", "45,000 ÷ 0.25."],
        ["vf", "Al pasar a autoservicio suele subir la merma por robo.", true, "El cliente toca la mercancía."],
        ["om", "¿Qué etapa tiene más riesgo?", ["Ampliar o mudarse a un local más grande", "Ordenar la caja", "Ampliar surtido en el mismo espacio", "Medir"], 0, "Más inversión y gastos fijos."],
        ["vf", "Conviene pasar a la siguiente etapa solo si la anterior funciona.", true, "Crecimiento medido."],
        ["om", "¿Qué herramienta es indispensable en un minisúper?", ["Punto de venta con control de inventario", "Libreta", "Calculadora solamente", "Ninguna"], 0, "Miles de productos."]
      ]),
      res: ["Crecer la propia tienda es alternativa a la franquicia.", "El minisúper exige sistema, personal y control de merma.", "Calcula equilibrio, escenarios y flujo.", "Crece por etapas.", "Avanza solo si la etapa anterior funciona."]
    },
    {
      id: "28-5", t: "Decisión guiada (simulador S14)", d: "Comparar a cinco años y decidir.", min: 40,
      preg: "Con todo lo aprendido, ¿qué camino elegirías y por qué?",
      obj: ["Comparar opciones a cinco años con el simulador.", "Integrar números, riesgos y prioridades.", "Escribir una decisión fundamentada."],
      txt: `## El ejercicio
En el [simulador S14](#/simulacion/S14) compararás tres caminos con **datos de ejemplo** que puedes cambiar:
1. **Seguir independiente** y crecer por etapas.
2. **Ser comisionista** de una cadena (sin inversión, con comisión y responsabilidad por faltantes).
3. **Comprar una franquicia** (inversión, regalías, marca).

Para cada uno, el simulador calcula en **cinco años**:
- Dinero invertido.
- Ingreso o utilidad acumulada.
- Patrimonio al final (valor del negocio que es tuyo).
- Resultado en un escenario malo.

## Cómo decidir
1. **Usa tus datos** (o los de la circular de oferta y el contrato).
2. **Revisa el escenario malo** de cada camino.
3. **Aplica tu matriz** de prioridades (lección 28.1).
4. **Escribe tu decisión** en un párrafo:
   - Qué elijo.
   - Por qué (números y prioridades).
   - Qué condición me haría cambiar de opinión.
   - Próximos tres pasos.

## No hay respuesta única
Una persona sin capital y con ganas de aprender puede elegir ser comisionista unos años. Una persona con tienda propia y familia puede preferir crecer su tienda. Alguien con capital y poca experiencia puede valorar el sistema de una franquicia. Lo importante es que la decisión sea **informada**.`,
      dentro: `Las empresas toman decisiones de expansión con modelos parecidos a este simulador y las revisan con datos reales cada trimestre. La diferencia de un tendero informado es que puede hacer lo mismo con su propio dinero y sus propias prioridades.`,
      ej: { tit: "La decisión escrita de Doña Lupe", txt: `«Elijo seguir independiente y abrir una segunda sucursal en 2027. Razones: en el simulador, mi patrimonio a 5 años es mayor y el escenario malo no me hace perder la tienda actual; valoro la libertad y heredar a mis hijos. Cambiaría de opinión si las ventas de la sucursal 1 bajan más de 15 % por 3 meses. Próximos pasos: estudiar locales (M3), preparar el manual (M22) y ahorrar el colchón (M5).»` },
      sim: "S14", herr: "C14",
      vida: "Haz el ejercicio en S14 con tus datos y escribe tu decisión en un párrafo con sus cuatro partes.",
      err: ["Decidir sin revisar el escenario malo.", "Copiar la decisión de otra persona.", "No escribir qué te haría cambiar de opinión."],
      ejer: [["¿Qué cuatro partes tiene la decisión escrita?", "Qué elijo, por qué, qué me haría cambiar de opinión y próximos tres pasos."]],
      quiz: qz([
        ["vf", "Existe una respuesta única correcta para todas las personas.", false, "Depende de datos y prioridades."],
        ["om", "¿Qué conviene revisar de cada camino?", ["El escenario malo", "Solo el bueno", "El color de la marca", "Nada"], 0, "Riesgo."],
        ["om", "¿Qué mide el patrimonio al final?", ["El valor del negocio que es tuyo", "Las ventas del último día", "El IVA", "La merma"], 0, "Lo que construiste."],
        ["vf", "Escribir qué te haría cambiar de opinión ayuda a revisar la decisión a tiempo.", true, "Condición de salida."],
        ["om", "¿Con qué datos se hace el ejercicio?", ["Tus datos o los de la circular y el contrato", "Rumores", "Anuncios", "Ninguno"], 0, "Información real."]
      ]),
      res: ["Compara a cinco años: inversión, ingreso, patrimonio y escenario malo.", "Usa datos reales.", "Aplica tu matriz de prioridades.", "Escribe tu decisión en cuatro partes.", "No hay respuesta única: decide informado."]
    }
  ]
});
