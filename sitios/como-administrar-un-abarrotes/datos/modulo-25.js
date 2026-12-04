// M25. Qué es una franquicia
registrarModulo({
  id: "m25", n: 25, nivel: 7, titulo: "Qué es una franquicia", quizMin: 25, quizN: 20,
  aviso: "Educación general, no asesoría legal. Antes de firmar una franquicia, una comisión mercantil o cualquier contrato con una marca, revisa el documento con un abogado y un contador.",
  objetivo: "Distinguir franquicia, licencia, comisión mercantil y distribución; saber qué da el franquiciante y qué paga el franquiciatario; conocer la circular de oferta de franquicia y la ley; revisar un contrato; detectar fraudes y saber dónde informarse.",
  clave: "franquicia franquiciante franquiciatario licencia comision mercantil distribucion cuota inicial regalias fondo de publicidad circular de oferta de franquicia cof 30 dias ley federal de proteccion a la propiedad industrial contrato asociacion mexicana de franquicias fraude",
  actividades: ["Pide a una marca que te interese su circular de oferta de franquicia y revísala con la lista de la lección 25.5.", "Calcula con [C14](#/herramienta/C14) la recuperación de la inversión de una franquicia de ejemplo."],
  sims: ["S14"], herr: ["C14"], gen: [],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "¿Qué es la regalía?", ["Un pago periódico del franquiciatario al franquiciante", "Un regalo del proveedor", "Un impuesto", "Un premio"], 0, "Puede ser fija o un porcentaje de ventas."],
    ["vf", "La ley mexicana pide entregar la circular de oferta de franquicia al menos 30 días antes de firmar.", true, "Ley Federal de Protección a la Propiedad Industrial."],
    ["rel", "Relaciona cada modelo con su característica.", [["Franquicia", "Pagas por la marca y el sistema y operas tu negocio"], ["Comisión mercantil", "Administras por cuenta de la empresa a cambio de una comisión"], ["Licencia de marca", "Usas la marca sin el sistema completo de operación"], ["Distribución", "Compras y revendes productos de un fabricante"]], "Cuatro relaciones distintas."],
    ["vf", "Ser comisionista de OXXO es lo mismo que comprar una franquicia.", false, "OXXO opera con comisión mercantil, no con franquicias."]
  ]),
  lecciones: [
    {
      id: "25-1", e: true, t: "Franquicia, licencia, comisión mercantil y distribución", d: "Cuatro formas de trabajar con una marca.", min: 40,
      preg: "Cuando alguien dice «tengo un OXXO», ¿qué tiene realmente?",
      obj: ["Distinguir los cuatro modelos de relación con una marca.", "Identificar quién es dueño de qué en cada modelo.", "Clasificar ejemplos reales."],
      txt: `## Los modelos
| Modelo | Qué es | Quién es dueño del negocio | Ejemplo |
|---|---|---|---|
| **Franquicia** | El franquiciante te da el derecho de usar su **marca** y su **sistema** de operación, con asistencia técnica, a cambio de pagos | Tú operas tu negocio (con reglas de la marca) | 7-Eleven en México (Iconn) {secundaria} |
| **Comisión mercantil** | Administras una tienda **por cuenta de la empresa** y recibes una **comisión** | La empresa (local, equipo, mercancía) | OXXO, según FEMSA {oficial}; Circle K México {secundaria} |
| **Licencia de marca** | Usas la marca, sin el sistema completo | Tú | Algunas marcas de productos o tiendas |
| **Distribución / tienda de fabricante** | Compras y revendes productos de un fabricante con apoyo de imagen | Tú (o un socio del fabricante) | Modelorama con socios {secundaria} |

## La definición legal de franquicia
La **Ley Federal de Protección a la Propiedad Industrial** (vigente desde noviembre de 2020) regula la franquicia: existe cuando, con la licencia de uso de una marca, se transmiten **conocimientos técnicos** o se proporciona **asistencia técnica** para que el franquiciatario venda productos o preste servicios de manera **uniforme** y con los métodos del franquiciante {oficial} ([WIPO Lex](https://www.wipo.int/wipolex/es/legislation/details/20034)).

## Por qué importa la diferencia
| Pregunta | Franquicia | Comisión mercantil |
|---|---|---|
| ¿Pones inversión? | Sí (cuota, equipo, inventario) | Según la empresa; OXXO dice que no se requiere inversión monetaria {oficial} |
| ¿Eres dueño del inventario? | Sí | No; respondes por él según contrato {nv} |
| ¿Cómo ganas? | Utilidad del negocio | Comisión |
| ¿Quién paga la nómina? | Tú | Según contrato; la prensa reporta que el comisionista de OXXO la paga con su comisión {nv} |
| ¿Puedes vender el negocio? | A veces, con autorización | No es tuyo |

Muchas personas dicen «franquicia» para todo. Antes de decidir, **pregunta qué modelo es**.`,
      dentro: `FEMSA aclara que OXXO no es una franquicia: la mayoría de sus tiendas las opera un líder bajo contrato de comisión mercantil y otras son operadas por empleados directos {oficial}. 7-Eleven México, en cambio, se presenta como franquicia {secundaria}. Circle K en México opera con comisionistas según la prensa {secundaria}. Tres cadenas de conveniencia, tres esquemas distintos.`,
      ej: { tit: "Tres ofertas que recibe Doña Lupe", txt: `1. «Pon tu franquicia de minisúper por $350,000 más regalía de 4 %.» → Franquicia.
2. «Opera una tienda nuestra y recibe una comisión sobre ventas.» → Comisión mercantil.
3. «Pinta tu tienda con nuestra marca y te damos refrigeradores si vendes solo nuestros productos.» → Distribución con apoyo del fabricante (no es franquicia).` },
      sim: "S14",
      vida: "Si alguien te ofrece «una franquicia», pregunta por escrito: ¿es franquicia, comisión, licencia o distribución? ¿Quién es dueño del inventario?",
      err: ["Llamar franquicia a cualquier relación con una marca.", "No preguntar quién es dueño del inventario.", "No leer el contrato completo."],
      ejer: [["¿Bajo qué modelo opera la mayoría de las tiendas OXXO?", "Comisión mercantil."], ["¿Qué transmite el franquiciante además de la marca?", "Conocimientos técnicos o asistencia técnica para operar de manera uniforme."]],
      quiz: qz([
        ["om", "¿Cuál es el modelo de 7-Eleven en México?", ["Franquicia", "Comisión mercantil", "Empleados únicamente", "Cooperativa"], 0, "Operado por Iconn."],
        ["vf", "En la comisión mercantil, el comisionista es dueño de la mercancía.", false, "Administra por cuenta de la empresa."],
        ["om", "¿Qué ley regula la franquicia en México?", ["Ley Federal de Protección a la Propiedad Industrial", "Ley del IVA", "Ley del Seguro Social", "Ley de Aguas"], 0, "Vigente desde 2020."],
        ["vf", "Un acuerdo de refrigeradores a cambio de exclusividad es una franquicia.", false, "Es distribución con apoyo del fabricante."],
        ["om", "En una franquicia, ¿cómo gana el franquiciatario?", ["Con la utilidad de su negocio", "Con un sueldo fijo de la marca", "Con una comisión siempre", "No gana"], 0, "Después de pagar regalías y gastos."]
      ]),
      res: ["Franquicia: marca + sistema + asistencia, a cambio de pagos.", "Comisión mercantil: administras por cuenta de la empresa.", "Licencia: marca sin sistema completo.", "Distribución: compras y revendes con apoyo.", "Pregunta siempre qué modelo es."]
    },
    {
      id: "25-2", t: "Lo que da el franquiciante: marca, sistema, proveedores y capacitación", d: "Qué compras realmente al comprar una franquicia.", min: 35,
      preg: "Si pagas una franquicia, ¿qué recibes además del letrero?",
      obj: ["Listar lo que normalmente entrega un franquiciante.", "Evaluar el valor real de cada elemento.", "Identificar lo que no está incluido."],
      txt: `## Lo que suele dar el franquiciante
| Elemento | Qué es | Pregunta clave |
|---|---|---|
| **Marca** | Nombre, logotipo, imagen | ¿Qué tan conocida es en mi zona? |
| **Sistema de operación** | Manuales de procesos (caja, inventario, servicio, higiene) | ¿Puedo ver el índice del manual? |
| **Capacitación** | Inicial y continua | ¿Cuántos días, dónde, quién paga viáticos? |
| **Proveedores** | Acuerdos de compra, a veces obligatorios | ¿Los precios son mejores que los míos? |
| **Tecnología** | Punto de venta, reportes, apps | ¿Costo mensual? |
| **Ubicación y diseño** | Estudio de mercado, diseño del local | ¿Quién elige el local? |
| **Publicidad** | Campañas de marca (con fondo de publicidad) | ¿Qué se hace en mi ciudad? |
| **Apoyo continuo** | Supervisión, consultoría | ¿Cada cuánto visitan? |

## Lo que normalmente NO incluye
- **Garantía de ganancias**: nadie puede prometer utilidades.
- El **local** (salvo algunos esquemas).
- Tu **capital de trabajo** e inventario inicial.
- Tus **impuestos**, nómina y obligaciones legales.

## El valor real
Una franquicia vale si su sistema hace que tu tienda **gane más o arriesgue menos** que una tienda independiente bien administrada. Si después de este curso ya sabes administrar caja, inventario, precios y personal, compara: ¿qué te da la marca que no puedas hacer tú?`,
      dentro: `Según la prensa, 7-Eleven ofrece a sus franquiciatarios un programa de entrenamiento («C.O.O.L. Training») para preparar a los socios en todas las áreas del negocio {secundaria}. Los franquiciantes grandes suelen dar manuales detallados, sistemas de punto de venta propios y proveedores negociados. Esa es la parte valiosa; la marca sola no vende si la operación falla.`,
      ej: { tit: "La tabla de valor de Doña Lupe", txt: `Doña Lupe evalúa una franquicia de minisúper (ficticia): marca conocida en la ciudad (valor alto), manual de operación (valor medio: ya tiene el suyo), proveedores con precios 3 % mejores (valor alto en su volumen), punto de venta incluido (valor bajo: ya lo tiene), publicidad local (valor medio). Concluye que lo más valioso son los precios de compra y la marca, y calcula si compensan la regalía.` },
      sim: "S14",
      vida: "Haz una tabla con lo que te ofrece una marca y califica cada elemento: ¿cuánto vale para ti?, ¿ya lo tienes?",
      err: ["Pagar por una marca desconocida en tu zona.", "Creer promesas de ganancias garantizadas.", "No preguntar qué está fuera del paquete."],
      ejer: [["Menciona cinco cosas que suele dar un franquiciante.", "Marca, manual de operación, capacitación, proveedores y tecnología (también ubicación, publicidad y apoyo)."], ["¿Qué no incluye normalmente una franquicia?", "Garantía de ganancias, capital de trabajo, impuestos y obligaciones propias."]],
      quiz: qz([
        ["vf", "Un franquiciante serio garantiza ganancias.", false, "Nadie puede garantizarlas."],
        ["om", "¿Qué es el sistema de operación?", ["Manuales de procesos", "El letrero", "El precio del local", "El IVA"], 0, "Cómo se opera la tienda."],
        ["om", "¿Qué conviene preguntar sobre los proveedores de la franquicia?", ["Si sus precios son mejores que los tuyos", "Su color favorito", "Nada", "Su edad"], 0, "Valor real."],
        ["vf", "El capital de trabajo e inventario inicial normalmente los pone el franquiciatario.", true, "No van incluidos."],
        ["om", "Una franquicia vale si…", ["Hace que la tienda gane más o arriesgue menos", "Tiene logotipo bonito", "Es cara", "Es nueva"], 0, "Compara con tu operación independiente."]
      ]),
      res: ["El franquiciante da marca, sistema, capacitación, proveedores y apoyo.", "No garantiza ganancias.", "Normalmente no incluye local, capital de trabajo ni impuestos.", "Evalúa el valor de cada elemento para ti.", "Compara con una tienda independiente bien administrada."]
    },
    {
      id: "25-3", e: true, t: "Lo que pagas: cuota inicial, regalías y publicidad", d: "Todos los pagos de una franquicia y su efecto en la utilidad.", min: 40,
      preg: "Una regalía de 5 % parece poco. ¿Cuánto es de tu utilidad?",
      obj: ["Identificar los pagos de una franquicia.", "Calcular el efecto de regalías sobre la utilidad.", "Estimar la inversión total."],
      txt: `## Los pagos típicos
| Pago | Qué es | Forma |
|---|---|---|
| **Cuota inicial** (o de franquicia) | Derecho a entrar a la red | Pago único |
| **Regalías** | Pago periódico por usar la marca y el sistema | % de ventas o cuota fija mensual |
| **Fondo de publicidad** | Aportación para campañas | % de ventas |
| **Tecnología** | Sistema, licencias, soporte | Mensual |
| **Capacitación** | Cursos iniciales o continuos | A veces incluida |
| **Renovación** | Al terminar el plazo del contrato | Pago único |
| **Inversión del local** | Adaptación, equipo, imagen | Tu inversión |
| **Inventario inicial y capital de trabajo** | Para operar | Tu inversión |

Las regalías pueden fijarse en **cantidad fija** o en **porcentaje de ventas** {secundaria} ([Justia México](https://mexico.justia.com/derecho-corporativo/contrato-de-franquicia/preguntas-y-respuestas-sobre-contrato-de-franquicia)).

## El efecto de una regalía sobre ventas
La regalía se calcula sobre **ventas**, pero se paga con **utilidad**. Si tu margen neto antes de regalías es de 8 %:
- Regalía 4 % + publicidad 1 % = 5 % de las ventas.
- Tu margen neto baja de 8 % a **3 %**: **la marca se lleva más de la mitad de tu utilidad**.

Por eso una regalía «baja» en porcentaje puede ser alta comparada con la utilidad de un negocio de margen moderado como los abarrotes.

## Ejemplo con la calculadora C14
Inversión $600,000; ventas $450,000 al mes; margen bruto 24 %; gastos fijos $80,000; regalía 3 %; publicidad 1.5 %:
- Utilidad bruta: $108,000.
- Regalías y publicidad: $20,250.
- Utilidad: 108,000 − 80,000 − 20,250 = **$7,750 al mes**.
- Recuperación: 600,000 ÷ 7,750 = **77 meses** (más de 6 años).

Sin regalías la utilidad sería $28,000 y la recuperación 21 meses. Calcula con [C14](#/herramienta/C14).

## Cifras reales
Para 7-Eleven México la prensa reporta una cuota única de 100 mil a 1 millón de dólares según ventas proyectadas, sin porcentaje de regalías público {nv}. Para Circle K en Estados Unidos (no México), una fuente reporta regalía de 3 % más 1.5 % de publicidad {secundaria}. Pide siempre las cifras **por escrito** en la circular de oferta (lección 25.4).`,
      dentro: `En los modelos de comisión, en lugar de pagar regalías, el operador recibe una comisión sobre ventas; la prensa reporta alrededor de 3 % para OXXO, con la que cubre la nómina, mientras la empresa paga renta y luz {nv}. Es otra forma de repartir el margen entre la marca y quien opera. Compararlos exige poner todo en una misma tabla (M28).`,
      ej: { tit: "La regalía vista como parte de la utilidad", txt: `| | Sin franquicia | Con franquicia (4 % + 1 %) |
|---|---|---|
| Ventas | $300,000 | $300,000 |
| Utilidad antes de pagos a la marca | $24,000 (8 %) | $24,000 |
| Regalía y publicidad | — | $15,000 |
| **Utilidad** | **$24,000** | **$9,000** |
La franquicia solo conviene si sus beneficios suben las ventas o el margen lo suficiente para compensar esos $15,000.` },
      herr: "C14", sim: "S14",
      vida: "Si evalúas una franquicia, calcula con C14 tu utilidad con y sin regalías, y en un escenario 20 % más bajo de ventas.",
      err: ["Comparar la regalía con las ventas y no con la utilidad.", "Olvidar el fondo de publicidad y la tecnología.", "No calcular la recuperación en un escenario malo."],
      ejer: [["Ventas $200,000, regalía 5 %. ¿Cuánto pagas al mes?", "$10,000."], ["Margen neto 6 % antes de regalía y regalía de 4 %. ¿Margen neto después?", "2 %."]],
      quiz: qz([
        ["num", "Ventas de $400,000 y regalía de 3 %. ¿Regalía mensual?", 12000, "$", "400,000 × 0.03."],
        ["num", "Margen neto 9 % antes de pagos a la marca; regalía 4 % y publicidad 1 %. ¿Margen neto después?", 4, "%", "9 − 5."],
        ["vf", "La regalía puede ser una cantidad fija o un porcentaje de ventas.", true, "Según el contrato."],
        ["om", "¿Qué conviene calcular además del escenario esperado?", ["Un escenario con ventas más bajas", "Nada", "Solo el mejor caso", "El clima"], 0, "Riesgo."],
        ["vf", "El porcentaje de regalías de 7-Eleven México está publicado y verificado en este curso.", false, "No se encontró cifra pública."]
      ]),
      res: ["Pagos: cuota inicial, regalías, publicidad, tecnología y renovación.", "Además: local, equipo, inventario y capital de trabajo.", "La regalía se cobra sobre ventas pero sale de la utilidad.", "Calcula con y sin regalías y en un escenario malo.", "Pide todas las cifras por escrito."]
    },
    {
      id: "25-4", t: "La circular de oferta de franquicia y la ley", d: "El documento que debes recibir 30 días antes de firmar.", min: 35,
      preg: "¿Tienes derecho a conocer los detalles de una franquicia antes de firmar?",
      obj: ["Conocer la obligación de entregar la circular de oferta de franquicia.", "Saber qué información suele contener.", "Usarla para comparar y decidir."],
      txt: `## La obligación legal
La Ley Federal de Protección a la Propiedad Industrial establece que quien ofrezca una franquicia debe proporcionar a los interesados una **circular de oferta de franquicia (COF)** al menos **30 días antes** de firmar el contrato {oficial} ([Justia México](https://mexico.justia.com/derecho-corporativo/contrato-de-franquicia/)). Una fuente ubica esta obligación en el artículo 245 de la ley {secundaria}.

El propósito del plazo es que el interesado **decida con calma**, no bajo presión.

## Qué suele contener (según la regulación y la práctica)
- Datos del franquiciante y su historia.
- Descripción de la franquicia y del modelo de negocio.
- Antigüedad de la empresa y de la red; número de unidades.
- Derechos de propiedad industrial (marcas registradas).
- Montos y conceptos de pagos: cuota, regalías, publicidad, otros.
- Asistencia técnica y servicios que da el franquiciante.
- Zona o territorio y si hay exclusividad.
- Obligaciones del franquiciatario.
- Condiciones de terminación, renovación y transmisión.
- Estados financieros del franquiciante, en algunos casos {nv}.

## Cómo usarla
1. **Exígela por escrito** y antes de pagar cualquier anticipo.
2. Léela con un **abogado** y un **contador**.
3. Compara con otras opciones.
4. Habla con **franquiciatarios actuales** (y, si puedes, con quienes salieron de la red).
5. Verifica que la **marca esté registrada** a nombre del franquiciante.

!> Si alguien te presiona para pagar «hoy» sin entregarte la circular ni el contrato, es una señal de alerta (lección 25.6).`,
      dentro: `Las franquicias serias entregan la circular, aceptan preguntas y facilitan el contacto con franquiciatarios. La Asociación Mexicana de Franquicias (AMF) recuerda este requisito en sus materiales {secundaria}. La circular es el documento que permite comparar opciones con información y no con publicidad.`,
      ej: { tit: "Lo que encontró Doña Lupe en una circular", txt: `La circular de una franquicia de minisúper (ficticia) muestra: 38 unidades, 9 cerradas en los últimos dos años, regalía de 4 % sobre ventas más 1 % de publicidad, compras obligatorias a proveedores de la marca y territorio sin exclusividad. Con esos datos, llama a tres franquiciatarios: dos dicen que los precios de los proveedores son más altos que en el mercado. Decide no seguir.` },
      sim: "S14",
      vida: "Si una marca no te da la circular de oferta antes de firmar, no avances. Escribe tus preguntas para la marca y para franquiciatarios actuales.",
      err: ["Pagar anticipos sin la circular.", "No hablar con franquiciatarios actuales.", "No verificar el registro de la marca."],
      ejer: [["¿Con cuántos días de anticipación debe entregarse la circular de oferta?", "Al menos 30 días antes de firmar."], ["Menciona cuatro contenidos de la circular.", "Datos del franquiciante, número de unidades, pagos y asistencia técnica (también territorio, obligaciones, terminación)."]],
      quiz: qz([
        ["num", "¿Cuántos días antes de firmar debe entregarse la circular de oferta de franquicia?", 30, "días", "Según la ley."],
        ["vf", "Conviene pagar un anticipo antes de recibir la circular para «apartar» la franquicia.", false, "Señal de alerta."],
        ["om", "¿A quién conviene llamar antes de firmar?", ["A franquiciatarios actuales", "A nadie", "Solo al vendedor", "Al SAT"], 0, "Experiencia real."],
        ["om", "¿Qué conviene verificar sobre la marca?", ["Que esté registrada a nombre del franquiciante", "Su color", "Su tipografía", "Nada"], 0, "Propiedad industrial."],
        ["vf", "El plazo de 30 días busca que el interesado decida sin presión.", true, "Propósito de la norma."]
      ]),
      res: ["La COF se entrega al menos 30 días antes de firmar.", "Incluye datos del franquiciante, pagos, asistencia, territorio y condiciones.", "Léela con abogado y contador.", "Habla con franquiciatarios actuales.", "Sin circular, no avances."]
    },
    {
      id: "25-5", t: "Cómo revisar un contrato", d: "Las cláusulas que más pesan en tu negocio.", min: 40,
      preg: "¿Qué pasa si quieres salirte de la franquicia a los tres años?",
      obj: ["Identificar las cláusulas clave de un contrato de franquicia o comisión.", "Formular preguntas antes de firmar.", "Reconocer cláusulas de alto riesgo."],
      txt: `## Cláusulas clave
| Cláusula | Qué revisar |
|---|---|
| **Plazo y renovación** | ¿Cuántos años? ¿Se renueva automáticamente? ¿Cuesta renovar? |
| **Pagos** | Cuota, regalías, publicidad, tecnología; cómo se calculan; si pueden subir |
| **Territorio** | ¿Hay exclusividad? ¿Pueden abrir otra tienda de la marca enfrente? |
| **Proveedores** | ¿Estás obligado a comprarles? ¿Precios revisables? |
| **Inventario y faltantes** | En comisión: ¿quién responde por faltantes y mermas? ¿Firmas pagarés? |
| **Operación** | Horarios, surtido, precios: ¿quién decide? |
| **Supervisión y auditorías** | ¿Cada cuánto? ¿Qué pasa si no cumples? |
| **Terminación** | ¿Por qué causas pueden terminar el contrato? ¿Cuánto te cuesta salir? |
| **No competencia** | ¿Te prohíben abrir otra tienda después? ¿Por cuánto tiempo y en qué zona? |
| **Transmisión** | ¿Puedes vender o heredar el negocio? |
| **Equipo y local** | ¿De quién son al terminar? |
| **Solución de conflictos** | ¿Tribunales, arbitraje, qué ciudad? |

## Cláusulas de alto riesgo
- Pagos que la marca puede **aumentar a su criterio**.
- Responsabilidad **ilimitada** por faltantes o mermas.
- **Terminación** sin causa por parte de la marca, sin compensación.
- No competencia **muy amplia** que te impida trabajar en el giro.
- Obligación de comprar a proveedores **sin control de precios**.

## Antes de firmar
1. Pide el contrato completo con anticipación.
2. Revísalo con un **abogado** especializado.
3. Escribe preguntas y pide respuestas **por escrito**.
4. Negocia lo que se pueda.
5. Guarda copia de todo lo firmado.`,
      dentro: `En el modelo de comisión de OXXO, un reportaje de Forbes recogió que el comisionista firma pagarés sobre los inventarios y que uno de ellos describió estas responsivas como «una trampa» {nv}. Sea cierto o no en cada caso, ilustra la importancia de leer las cláusulas de inventario y responsabilidad antes de firmar cualquier contrato con una cadena.`,
      ej: { tit: "Las preguntas de Doña Lupe al abogado", txt: `1. ¿Pueden abrir otra tienda de la marca a 300 metros? (Sí, no hay exclusividad.)
2. ¿La regalía puede subir? (Sí, «según política vigente».)
3. Si cierro antes de 5 años, ¿qué pago? (La regalía restante del plazo.)
4. ¿Puedo heredar la tienda? (Solo con autorización.)
Con estas respuestas, decide que el riesgo es demasiado alto.` },
      sim: "S14",
      vida: "Si tienes o vas a firmar cualquier contrato con una marca (franquicia, comisión, comodato), revisa estas cláusulas y marca las que no entiendas.",
      err: ["Firmar sin abogado.", "Aceptar pagos que pueden subir sin límite.", "Ignorar la cláusula de no competencia."],
      ejer: [["Menciona cuatro cláusulas clave.", "Plazo, pagos, territorio y terminación (también proveedores, inventario, no competencia, transmisión)."], ["¿Qué es una cláusula de no competencia?", "La que prohíbe abrir un negocio similar después de terminar, por un tiempo y en una zona."]],
      quiz: qz([
        ["vf", "Una cláusula que permite a la marca subir pagos a su criterio es de alto riesgo.", true, "Pierdes control de tu utilidad."],
        ["om", "¿Qué revisas en la cláusula de territorio?", ["Si hay exclusividad", "El color", "El IVA", "Nada"], 0, "Protección contra competencia de la misma marca."],
        ["om", "En comisión mercantil, ¿qué cláusula es clave?", ["Responsabilidad por faltantes y mermas", "El logotipo", "La música", "Nada"], 0, "Puede costarte mucho."],
        ["vf", "Las respuestas del franquiciante conviene tenerlas por escrito.", true, "Evidencia."],
        ["om", "¿Quién debe revisar el contrato contigo?", ["Un abogado", "Solo el vendedor", "Nadie", "Un amigo"], 0, "Especialista."]
      ]),
      res: ["Revisa plazo, pagos, territorio, proveedores, inventario y terminación.", "Atención a no competencia y transmisión.", "Alerta con pagos que suben a criterio y responsabilidad ilimitada.", "Revisa con abogado y pide respuestas por escrito.", "Guarda copia de todo."]
    },
    {
      id: "25-6", t: "Fraudes y «franquicias» falsas", d: "Señales de engaño y cómo protegerte.", min: 30,
      preg: "Te ofrecen «la franquicia de un OXXO» por $200,000 en un anuncio de redes. ¿Es real?",
      obj: ["Reconocer señales de fraude en ofertas de negocio.", "Verificar a una marca antes de pagar.", "Saber qué hacer si ya pagaste."],
      txt: `## Fraudes comunes
| Fraude | Señal |
|---|---|
| Venta de «franquicias» de marcas que **no venden franquicias** | Por ejemplo, ofrecer «franquicias de OXXO», cuando FEMSA dice que OXXO no es franquicia {oficial} |
| «Franquicias» de marcas inexistentes o sin registro | Marca nueva sin unidades reales |
| Promesas de ganancias garantizadas | «Recupera tu inversión en 6 meses, garantizado» |
| Presión para pagar ya | «Solo quedan 2 lugares» |
| Pagos a cuentas personales | Depósitos a nombre de una persona, no de la empresa |
| Sin circular ni contrato | «Te lo mando después» |
| Venta de «paquetes» de equipo e inventario sobrevaluados | Precios muy por encima del mercado |

## Cómo verificar
1. **Busca a la empresa** en sus canales oficiales y confirma que ofrece franquicias.
2. Verifica el **registro de la marca** en las bases públicas del instituto de propiedad industrial.
3. **Visita unidades** y habla con franquiciatarios.
4. Pide la **circular de oferta** y el contrato antes de pagar.
5. Paga solo a **cuentas de la empresa**, con factura.
6. Consulta organizaciones del sector (lección 25.7).

## Si ya pagaste
- Reúne evidencias: anuncios, mensajes, comprobantes.
- Reporta a tu banco.
- Presenta denuncia ante el Ministerio Público.
- Consulta a un abogado y, según el caso, a Profeco.`,
      dentro: `Las cadenas grandes publican avisos para que el público no caiga en ofertas falsas a su nombre. La regla general: si una cadena no ofrece franquicias, cualquier persona que te «venda» una franquicia de esa marca te está engañando. En el caso de OXXO, la información oficial dice que no se requiere inversión monetaria para ser líder de tienda {oficial}.`,
      ej: { tit: "El anuncio que vio Toño", txt: `Toño ve en redes: «Tu propio OXXO por $180,000, ganancias de $40,000 al mes garantizadas. Deposita hoy para apartar». Revisa la información oficial: OXXO no vende franquicias. Reporta el anuncio y avisa en el grupo de comerciantes de la colonia.` },
      sim: "S14",
      vida: "Si ves o recibes una oferta de franquicia, aplica los 6 pasos de verificación antes de dar cualquier dato o dinero.",
      err: ["Pagar a cuentas personales.", "Creer en ganancias garantizadas.", "Pagar sin circular ni contrato."],
      ejer: [["Menciona cuatro señales de fraude.", "Ganancias garantizadas, presión para pagar ya, pagos a cuentas personales y sin contrato (también marcas que no venden franquicias)."], ["¿Qué haces si ya pagaste a un estafador?", "Reunir evidencias, reportar al banco, denunciar y consultar a un abogado."]],
      quiz: qz([
        ["vf", "Un anuncio que vende «franquicias de OXXO» es confiable.", false, "OXXO no vende franquicias según FEMSA."],
        ["om", "¿A qué cuenta debes pagar a un franquiciante legítimo?", ["A una cuenta de la empresa, con factura", "A una cuenta personal", "En efectivo sin recibo", "Por tarjeta de regalo"], 0, "Pagos formales."],
        ["vf", "Las ganancias garantizadas son una señal de alerta.", true, "Nadie puede garantizarlas."],
        ["om", "¿Qué verificas sobre la marca?", ["Su registro y si ofrece franquicias en canales oficiales", "Su número de seguidores", "Su color", "Nada"], 0, "Verificación."],
        ["om", "Si ya pagaste a un estafador, ¿qué haces?", ["Reportas al banco y denuncias", "Pagas más", "Esperas", "Nada"], 0, "Actuar rápido."]
      ]),
      res: ["Desconfía de marcas que no venden franquicias pero «te venden una».", "Alerta con ganancias garantizadas y presión.", "Verifica empresa, marca, unidades, circular y contrato.", "Paga solo a cuentas de la empresa con factura.", "Si caíste: banco, denuncia y abogado."]
    },
    {
      id: "25-7", t: "La Asociación Mexicana de Franquicias y otras fuentes", d: "Dónde informarse antes de decidir.", min: 30,
      preg: "¿A quién le preguntarías si una franquicia es seria?",
      obj: ["Conocer fuentes de información sobre franquicias.", "Distinguir información publicitaria de información útil.", "Armar un expediente de investigación."],
      txt: `## Fuentes
| Fuente | Qué aporta | Cuidado |
|---|---|---|
| **Asociación Mexicana de Franquicias (AMF)** | Información del sector, eventos, directorio de miembros {secundaria} | Ser miembro no garantiza rentabilidad |
| **Ferias de franquicias** | Conocer muchas marcas en un día | Ambiente de venta: no firmes ahí |
| **Instituto de propiedad industrial** | Registro de marcas | Solo dice quién es dueño de la marca |
| **Circular de oferta y contrato** | Condiciones reales | Revisar con abogado |
| **Franquiciatarios actuales y anteriores** | Experiencia real | Busca más de uno |
| **Informes de empresas en bolsa** | Datos de cadenas grandes (FEMSA, Soriana, Chedraui) | No aplican directamente a tu caso |
| **Prensa de negocios** | Contexto y noticias | Verifica fuente y fecha (lección 0.4) |
| **Contador y abogado** | Análisis de tu caso | Elegir profesionales confiables |

## Tu expediente de investigación
Para cada marca que evalúes, junta en una carpeta:
1. Circular de oferta y contrato.
2. Registro de la marca.
3. Notas de llamadas con 3 franquiciatarios.
4. Visitas a 2 unidades (ventas observadas, limpieza, clientes).
5. Cálculo con C14 en 3 escenarios.
6. Opinión del abogado y del contador.

## Preguntas para franquiciatarios
- ¿Cuánto tardaste en recuperar tu inversión?
- ¿El apoyo es el que prometieron?
- ¿Los proveedores obligatorios tienen buenos precios?
- ¿Volverías a firmar?`,
      dentro: `Los grandes franquiciantes tienen áreas de expansión que presentan su mejor cara; es normal. La información más valiosa viene de quienes ya operan la marca y de los documentos formales. Una decisión de cientos de miles de pesos merece semanas de investigación.`,
      ej: { tit: "El expediente de Doña Lupe", txt: `Doña Lupe arma expedientes de dos marcas de minisúper (ficticias). En una, 3 de 3 franquiciatarios volverían a firmar; en la otra, solo 1 de 3. Los números con C14 en el escenario malo son mejores en la primera. Aun así, decide seguir independiente un año más y volver a evaluar (M28).` },
      sim: "S14",
      vida: "Si te interesa una franquicia, abre hoy una carpeta y empieza el expediente con los 6 puntos.",
      err: ["Decidir en una feria.", "Confiar solo en la información del vendedor.", "Hablar con un solo franquiciatario."],
      ejer: [["Menciona cuatro preguntas para un franquiciatario actual.", "¿Cuánto tardaste en recuperar la inversión? ¿El apoyo es el prometido? ¿Los proveedores tienen buenos precios? ¿Volverías a firmar?"]],
      quiz: qz([
        ["vf", "Ser miembro de una asociación garantiza que la franquicia es rentable.", false, "Es información, no garantía."],
        ["om", "¿Dónde no conviene firmar?", ["En una feria, bajo presión", "Con tu abogado", "Después de investigar", "Con la circular revisada"], 0, "Ambiente de venta."],
        ["om", "¿Qué fuente da la experiencia real?", ["Franquiciatarios actuales y anteriores", "El anuncio", "El logotipo", "Una feria"], 0, "Experiencia."],
        ["vf", "Conviene evaluar cada franquicia en varios escenarios con la calculadora C14.", true, "Bueno, esperado y malo."],
        ["om", "¿Qué dice el registro de marca?", ["Quién es dueño de la marca", "Si gana dinero", "Las ventas", "El IVA"], 0, "Solo propiedad."]
      ]),
      res: ["Consulta AMF, registro de marcas, circular y contrato.", "Habla con varios franquiciatarios.", "Visita unidades.", "Calcula escenarios con C14.", "Arma un expediente y decide con calma."]
    }
  ]
});
