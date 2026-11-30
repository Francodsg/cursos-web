// M21. Cómo revisar y elegir un carro usado
registrarModulo({
  id: "m21", n: 21, nivel: 6, t: "Cómo revisar y elegir un carro usado", quizMin: 30, quizN: 20,
  obj: "Elegir, revisar, probar y negociar un carro usado, evitando fraudes.",
  acts: ["Revisar un carro (de un familiar, de un lote o el virtual) con la [lista de 80 puntos](#/listas/usado).", "Decodificar su VIN con la [calculadora C16](#/calculadora/C16).", "Comparar el costo total de varias opciones con la [calculadora C10](#/calculadora/C10).", "Encontrar las fallas ocultas de tres carros en la [revisión virtual](#/simulacion/S18)."],
  sims: ["S18"], calcs: ["C10", "C16"],
  eval: "Quiz de módulo de 20 preguntas (30 min) y práctica evaluada con la simulación S18. Se aprueba con el 70 %.",
  extra: [
    { t:"om", p:"Encuentras lodo seco bajo la alfombra y óxido en los rieles de los asientos. ¿Qué indica?", o:["Que el carro estuvo inundado", "Que es de una zona seca", "Que tiene llantas nuevas", "Nada"], c:0, e:"Un carro inundado tiene problemas eléctricos y de corrosión.", lec:"21.9", critica:true },
    { t:"ord", p:"Ordena las etapas para comprar un usado:", o:["Definir necesidades y presupuesto", "Investigar modelos", "Revisar documentos", "Revisar el carro en frío", "Prueba de manejo", "Inspección profesional", "Negociar y cerrar"], e:"Cada etapa filtra opciones antes de gastar más tiempo o dinero.", lec:"21.1" }
  ],
  lecciones: [
    {
      id: "21.1", t: "Necesidades y presupuesto", min: 35,
      d: "Uso real, costo total de propiedad (compra, seguro, impuestos, combustible, mantenimiento, depreciación).",
      preg: "El carro más barato de comprar no siempre es el más barato de tener. ¿Cuánto te cuesta de verdad un carro al año?",
      obj: ["Definir las necesidades reales antes de buscar.", "Calcular el costo total de propiedad.", "Fijar un presupuesto realista."],
      txt: `## Empieza por el uso real
Antes de mirar anuncios, responde con honestidad:
- **¿Cuántos km** recorres al mes y **dónde**? (Ciudad, carretera, terracería.)
- **¿Cuántas personas** y cuánta **carga** llevas normalmente? (No la vez al año que te mudas.)
- **¿Dónde lo estacionas?** (Calle, cochera, tamaño.)
- **¿Hay talleres** y refacciones de esa marca cerca?
- ¿Necesitas **tracción 4x4** o te basta una buena llanta? ¿**Automático** o estándar?
- ¿Puedes **cargar** un eléctrico en casa? (Lección [16.8](#/leccion/16.8).)

Una lista de «indispensables» y otra de «deseables» evita comprar por impulso.

## El costo total de propiedad
El precio de compra es solo una parte. Suma, por año:
| Concepto | Qué incluye |
|---|---|
| **Depreciación** | Lo que el carro pierde de valor cada año (mayor en los primeros años y en marcas con poca demanda) |
| **Financiamiento** | Los intereses si compras a crédito |
| **Seguro** | Varía mucho por modelo, edad, zona y conductor: cotízalo **antes** de comprar |
| **Impuestos y trámites** | Tenencia o impuesto vehicular, placas, verificaciones, refrendos |
| **Combustible** | km al año ÷ rendimiento × precio (calculadora [C6](#/calculadora/C6)) |
| **Mantenimiento** | Servicios del plan, llantas, frenos, batería (lección [18.1](#/leccion/18.1)) |
| **Reparaciones** | Mayor en carros viejos o con fallas conocidas: aparta un fondo |
| **Estacionamiento y casetas** | Si aplica |

Usa la [calculadora C10](#/calculadora/C10) para comparar hasta tres opciones. A menudo un carro un poco más caro pero confiable y de bajo consumo cuesta **menos** al cabo de 5 años.

## Nuevo, seminuevo o usado
- **Nuevo:** garantía completa, pero la mayor **depreciación** en los primeros 3 años.
- **Seminuevo (2–4 años):** otro pagó la depreciación más fuerte; a menudo aún con garantía.
- **Usado mayor:** más barato, pero hace falta revisar con más cuidado y aparta más para reparaciones.

## El presupuesto
- Deja **10–15 %** del presupuesto para **lo que el carro necesitará al comprarlo**: servicio completo, llantas, frenos, batería, trámites.
- Si compras a crédito, mira el **costo total** pagado, no solo la mensualidad.
- Un consejo común: que el costo mensual del carro (pago, seguro, combustible y mantenimiento) no se coma una parte excesiva de tus ingresos.`,
      asi: `Escribe tu lista de indispensables y deseables. Luego, con la [calculadora C10](#/calculadora/C10), compara el costo de 5 años de dos carros que te interesen (por ejemplo, uno más barato con mayor consumo y uno más caro y eficiente).`,
      ej: `**El carro «barato».** Andrés duda entre una camioneta grande de 10 años a muy buen precio y un compacto de 5 años más caro. Con la calculadora C10 suma: la camioneta gasta casi el doble de combustible, su seguro es más alto y tiene fallas conocidas de transmisión. En 5 años, la camioneta le costaría bastante más que el compacto, a pesar del precio de compra. Además, su uso real es manejar solo en la ciudad: compra el compacto.`,
      prac: { s:"v", t:"Compara el costo total de dos opciones", tiempo:"30 min", h:"La [calculadora C10](#/calculadora/C10), cotizaciones de seguro, datos de consumo.", pasos:["Escribe tus necesidades indispensables y deseables.", "Elige dos o tres carros que las cumplan.", "Cotiza el seguro de cada uno.", "Compara el costo de 5 años con la calculadora C10.", "Elige la opción con mejor equilibrio entre costo y necesidades."], obs:"Sabes cuánto te costaría de verdad cada opción.", calc:"C10" },
      mitos: ["«El carro más barato de comprar es el más barato.» El costo total incluye combustible, seguro, reparaciones y depreciación.", "«Lo importante es la mensualidad.» Importa el total pagado.", "«Necesito una camioneta grande por si acaso.» Compra para el uso de todos los días."],
      taller: `Antes de decidir un modelo, pregunta a un mecánico de confianza por sus fallas típicas y el costo de sus refacciones.`,
      res: ["Define tu uso real: km, personas, carga, estacionamiento.", "El costo total incluye depreciación, seguro, impuestos, combustible y mantenimiento.", "Compara opciones con la calculadora C10.", "Aparta 10–15 % para lo que el carro necesitará al comprarlo.", "En un crédito, mira el costo total."],
      q: [
        { t:"om", p:"¿Qué incluye el costo total de propiedad?", o:["Compra, depreciación, seguro, impuestos, combustible y mantenimiento", "Solo el precio", "Solo el combustible", "Solo el seguro"], c:0, e:"Todo lo que pagas por tener el carro." },
        { t:"om", p:"¿Cuándo pierde más valor un carro nuevo?", o:["En los primeros años", "A los 15 años", "Nunca", "Solo si choca"], c:0, e:"Por eso un seminuevo puede convenir." },
        { t:"vf", p:"Conviene cotizar el seguro antes de comprar el carro.", c:true, e:"Varía mucho por modelo." },
        { t:"om", p:"¿Cuánto del presupuesto conviene apartar para lo que el carro necesitará al comprarlo?", o:["10–15 %", "0 %", "80 %", "100 %"], c:0, e:"Servicio, llantas, frenos y trámites." },
        { t:"om", p:"¿Para qué sirve la calculadora C10?", o:["Comparar el costo total de varios carros", "Calcular la cilindrada", "Medir la presión", "Leer el VIN"], c:0, e:"Hasta tres opciones." }
      ]
    },
    {
      id: "21.2", t: "Investigar modelos", min: 35,
      d: "Fiabilidad, fallas conocidas por modelo y año, disponibilidad y precio de refacciones, consumo y seguro.",
      preg: "Dos versiones del mismo modelo, con un año de diferencia, pueden tener motores y transmisiones distintas. ¿Cuál conviene?",
      obj: ["Investigar la fiabilidad de un modelo y año.", "Conocer las fallas típicas antes de revisar.", "Evaluar refacciones, consumo y seguro."],
      txt: `Con dos o tres modelos en mente, investiga **antes** de ver carros. Ir informado te permite revisar los puntos débiles conocidos y negociar mejor.

## Fiabilidad
- **Encuestas de fiabilidad** y estudios de organizaciones de consumidores de tu país o región.
- **Foros y grupos de dueños** del modelo: ahí se habla de las fallas reales («a los 100 000 km falla la bomba de agua», «la transmisión de doble embrague de tal año tiembla»). Lee con criterio: los que tienen problemas escriben más.
- **Llamados a revisión (recalls):** busca en el sitio oficial de tu país o del fabricante si el modelo y el año tuvieron campañas de seguridad, y pide al vendedor la constancia de que se hicieron (el VIN permite consultarlo).
- Diferencias entre **años y versiones**: un cambio de motor, de transmisión (por ejemplo, de automática convencional a CVT, lección [10.5](#/leccion/10.5)) o una actualización puede cambiar mucho la fiabilidad.

## Fallas conocidas
Anota las 3–5 fallas típicas de cada modelo y año, y **a qué kilometraje** suelen aparecer. Así sabrás:
- Qué revisar con más cuidado en la inspección.
- Si el carro ya tuvo esa reparación (pide la factura) o la tendrá pronto (y cuánto cuesta).
- Si la **banda de tiempo** ya toca cambio (lección [3.5](#/leccion/3.5)).

## Refacciones y talleres
- ¿Hay **refacciones** disponibles y a buen precio, originales y equivalentes? Las marcas con poca presencia en tu país pueden tener refacciones caras o tardadas.
- ¿Hay **talleres** que conozcan el modelo? ¿La agencia está cerca?
- Pide una **cotización** de un servicio mayor y de piezas típicas (pastillas, amortiguadores, embrague) para comparar modelos.

## Consumo y seguro
- Consumo real de dueños (no solo el oficial), con la [calculadora C6](#/calculadora/C6).
- **Seguro:** algunos modelos son muy robados o caros de reparar, y su seguro es alto.
- **Valor de reventa:** los modelos con buena fama se venden mejor y más rápido.

## Precio de mercado
Revisa **muchos anuncios** del mismo modelo, año, versión y kilometraje similares, y guías de precios de tu país. Anota el **rango** de precios: te servirá para detectar un precio demasiado bajo (posible fraude, lección [21.9](#/leccion/21.9)) y para negociar (lección [21.10](#/leccion/21.10)).`,
      asi: `Elige un modelo que te interese y busca: sus tres fallas más comentadas por los dueños, si tuvo llamados a revisión, el precio de unas pastillas y un amortiguador, y el rango de precios en anuncios para un año concreto. Anótalo en una ficha.`,
      ej: `**El año que conviene evitar.** Carmen busca un sedán mediano. En los foros descubre que los de cierto año tuvieron una transmisión con fallas frecuentes, corregida al año siguiente con una actualización. Los anuncios del año problemático son más baratos. Ella busca solo del año siguiente, paga un poco más y evita una reparación que muchos dueños tuvieron que pagar.`,
      prac: { s:"v", t:"Haz la ficha de investigación de un modelo", tiempo:"40 min", h:"Internet, foros de dueños, sitio oficial de llamados a revisión, la [calculadora C6](#/calculadora/C6).", pasos:["Elige un modelo, año y versión.", "Busca sus fallas típicas y a qué kilometraje aparecen.", "Consulta si tuvo llamados a revisión.", "Cotiza dos o tres refacciones comunes.", "Anota el rango de precios en al menos 10 anuncios."], obs:"Tienes una ficha con fallas, llamados, refacciones y precio de mercado." },
      mitos: ["«Todos los años de un modelo son iguales.» Cambian motores, transmisiones y correcciones.", "«Si una marca es buena, todos sus modelos lo son.» Cada modelo y año tiene su historia.", "«Las opiniones de un foro son la verdad.» Léelas con criterio y busca patrones."],
      taller: `Pregunta a un mecánico independiente qué modelos ve más seguido con fallas graves y cuáles casi nunca: su experiencia vale mucho.`,
      res: ["Investiga la fiabilidad del modelo, año y versión.", "Anota las fallas típicas y su kilometraje.", "Consulta los llamados a revisión con el VIN.", "Evalúa refacciones, talleres, consumo, seguro y reventa.", "Conoce el rango de precios de mercado."],
      q: [
        { t:"om", p:"¿Para qué sirve conocer las fallas típicas de un modelo?", o:["Para revisarlas con cuidado y negociar", "Para nada", "Para pagar más", "Para venderlo"], c:0, e:"Y saber si ya se repararon." },
        { t:"om", p:"¿Qué permite consultar los llamados a revisión de un carro?", o:["El VIN", "El color", "El radio", "La placa del tapete"], c:0, e:"En el sitio oficial de tu país o del fabricante." },
        { t:"vf", p:"Dos años del mismo modelo pueden tener transmisiones distintas.", c:true, e:"Investiga año y versión." },
        { t:"om", p:"Un anuncio tiene un precio muy por debajo del rango de mercado. ¿Qué piensas?", o:["Puede haber un fraude o un problema oculto", "Es una ganga segura", "Es normal", "Hay que comprarlo ya"], c:0, e:"Revísalo con el doble de cuidado." },
        { t:"om", p:"¿Por qué importa la disponibilidad de refacciones?", o:["Afecta el costo y el tiempo de cada reparación", "No importa", "Solo para carros nuevos", "Por estética"], c:0, e:"Las marcas con poca presencia pueden salir caras." }
      ]
    },
    {
      id: "21.3", t: "Documentos", min: 40,
      d: "Factura o título, impuestos y tenencias, verificaciones, VIN en carrocería y papeles, reporte de robo y adeudos (con la consulta oficial de cada país).",
      preg: "Un carro perfecto con papeles irregulares puede terminar en un corralón y sin tu dinero. ¿Qué documentos revisas primero?",
      obj: ["Revisar los documentos de propiedad y su cadena.", "Comprobar que el VIN coincide en el carro y los papeles.", "Consultar robo, adeudos y multas en las fuentes oficiales."],
      txt: `Revisa los documentos **antes** de enamorarte del carro y antes de pagar cualquier anticipo. Los nombres cambian de país a país (factura, título, tarjeta de propiedad, permiso de circulación), pero los principios son los mismos.

## El documento de propiedad
- **Factura original** o **título** a nombre del vendedor, o una **cadena completa** de endosos o cesiones desde la factura original hasta el vendedor.
- El **nombre** del vendedor debe coincidir con su **identificación oficial**. Si vende «un amigo del dueño», pide que el dueño esté presente o un poder notarial.
- Sospecha de **copias** o refacturas sin explicación. Una refactura de aseguradora puede indicar un carro **pérdida total** reparado (lección [21.9](#/leccion/21.9)).
- Si el carro tiene un **crédito** vigente, el título puede estar en manos del banco: el adeudo debe liquidarse antes o en la compra, con constancia.

## El VIN
El **número de identificación vehicular** (VIN) tiene 17 caracteres y es único para cada carro (lección [1.8](#/leccion/1.8)). Debe **coincidir** en:
- La **factura** o título y la tarjeta de circulación.
- La **placa** en la base del parabrisas (visible desde fuera).
- La **etiqueta** del poste de la puerta del conductor.
- Grabados en el chasis o la carrocería, y a veces en los vidrios.
Revisa que las placas y etiquetas **no tengan** remaches cambiados, rayones, pegamento o estén despegadas. Decodifica el VIN con la [calculadora C16](#/calculadora/C16): el **año** y el **país** deben coincidir con los papeles, y el **dígito verificador** (posición 9, en carros de Norteamérica) debe ser correcto.

## Consultas oficiales
Con el VIN y las placas, usa las **consultas oficiales de tu país** (el registro público vehicular, la secretaría o ministerio de transporte, la fiscalía o policía) para comprobar:
- Que **no tiene reporte de robo**.
- Que **no tiene adeudos** de impuestos o tenencias, ni **multas** pendientes.
- Que la **verificación** o inspección técnica esté vigente (si aplica).
- En algunos países, el **historial** de propietarios y de siniestros.

## Otros papeles
- **Tarjeta de circulación** vigente y placas.
- **Comprobantes de pago** de impuestos de los últimos años.
- **Verificaciones** o inspecciones técnicas.
- **Manual** y **bitácora de servicios** (lección [18.12](#/leccion/18.12)): no son obligatorios, pero dan mucha confianza.
- **Segundo juego de llaves** (reponer una llave con chip puede ser caro).
- Si es **importado**, el **pedimento** o los papeles de importación legal.

## Banderas rojas
- El vendedor tiene **prisa** o no quiere que consultes los papeles.
- Los documentos están a nombre de **otra persona** sin poder.
- **Papeles en trámite** o «se los doy después».
- El VIN **no coincide** o la placa está alterada.
- Solo hay **copias**.
Ante cualquiera de ellas: **no compres**.`,
      asi: `Busca cómo se llama en tu país la consulta oficial de robo y adeudos de vehículos y guárdala en tus favoritos. Luego localiza el VIN de tu propio carro en el parabrisas, el poste de la puerta y la tarjeta de circulación, y comprueba que coinciden.`,
      ej: `**El VIN que no cuadraba.** Al revisar una pickup, Ernesto compara el VIN de la factura con el del parabrisas y el del poste de la puerta: el de la puerta tiene un carácter distinto y la etiqueta parece pegada de nuevo. Decodificado con la calculadora, el año no coincide con el de la factura. La consulta oficial no muestra robo para el VIN de la factura… porque pertenece a otro vehículo: es una **clonación**. Ernesto se retira y avisa a las autoridades.`,
      prac: { s:"v", t:"Revisa los documentos y el VIN", tiempo:"20 min", h:"Los papeles de un carro (el tuyo o el que piensas comprar), la [calculadora C16](#/calculadora/C16), la consulta oficial de tu país.", pasos:["Localiza el VIN en el parabrisas, el poste de la puerta y los papeles.", "Comprueba que los 17 caracteres coinciden en todos.", "Decodifícalo con la calculadora C16 y compara año y país con los papeles.", "Haz la consulta oficial de robo y adeudos.", "Revisa la cadena de propiedad desde la factura original."], obs:"El VIN coincide en todas partes y no hay reportes ni adeudos.", calc:"C16" },
      mitos: ["«Los papeles se arreglan después.» Sin papeles en regla puedes perder el carro y el dinero.", "«Si el vendedor se ve honesto, no hace falta consultar.» La consulta oficial tarda minutos.", "«Una copia de la factura basta.» Exige el original."],
      taller: `Si tienes dudas sobre los papeles o el VIN, consulta con un gestor, la autoridad de tránsito o un notario antes de pagar. En algunos países la policía puede hacer una revisión física del VIN.`,
      res: ["Exige la factura o título original y la cadena completa de propiedad.", "El nombre del vendedor debe coincidir con su identificación.", "El VIN debe coincidir en carrocería y papeles, sin alteraciones.", "Consulta robo, adeudos y multas en las fuentes oficiales.", "Ante papeles irregulares o prisa, no compres."],
      q: [
        { t:"om", p:"¿Dónde debe coincidir el VIN?", o:["En los papeles, la placa del parabrisas y la etiqueta de la puerta", "Solo en la factura", "En el radio", "En las llantas"], c:0, e:"Y en los grabados del chasis." },
        { t:"om", p:"El vendedor dice «los papeles están en trámite, se los doy después». ¿Qué haces?", o:["No comprar hasta que estén en regla", "Pagar todo ya", "Dejar un anticipo grande", "Confiar"], c:0, e:"Es una bandera roja.", critica:true },
        { t:"vf", p:"Las consultas oficiales permiten comprobar si un carro tiene reporte de robo.", c:true, e:"Con el VIN y las placas." },
        { t:"om", p:"¿Qué indica una refactura de aseguradora?", o:["Que puede ser un carro pérdida total reparado", "Que es nuevo", "Que tiene garantía", "Nada"], c:0, e:"Investiga su historia." },
        { t:"num", p:"¿Cuántos caracteres tiene un VIN moderno?", r:17, tol:0, u:"caracteres", e:"Es único para cada carro." }
      ]
    },
    {
      id: "21.4", t: "Revisión exterior", min: 40,
      d: "Diferencias de tono en la pintura, separaciones irregulares entre paneles, masilla (prueba con imán), óxido, chasis, vidrios con fechas distintas, llantas.",
      preg: "Un carro chocado y bien maquillado puede verse perfecto en una foto. A la luz del día y con un imán, cuenta otra historia.",
      obj: ["Detectar reparaciones de carrocería.", "Encontrar óxido y daños en el chasis.", "Leer las llantas y los vidrios como pistas."],
      txt: `Revisa el exterior **de día**, con buena luz, con el carro **limpio y seco** (el agua y la noche esconden defectos). Lleva la [lista de 80 puntos](#/listas/usado), una **lámpara**, un **imán** envuelto en un trapo y un medidor de dibujo.

## Pintura y paneles
- **Párate en cada esquina** y mira a lo largo de los costados, con la luz reflejada: las ondas, los cambios de textura (piel de naranja distinta) y las diferencias de **tono** delatan pintura nueva.
- Compara el tono de paneles vecinos (puerta contra salpicadera, defensa contra cofre).
- **Separaciones entre paneles** (cofre, puertas, cajuela): deben ser **parejas** y simétricas a ambos lados. Una separación más ancha o desigual indica un panel desmontado o un golpe.
- **Prueba del imán:** un imán pequeño envuelto en un trapo se pega en la lámina con pintura normal; si en una zona **no se pega** o se pega débil, hay **masilla** (relleno) de un golpe reparado. (En paneles de aluminio o plástico no se pega en ningún lado: compara con el panel gemelo del otro lado.)
- **Rastros de pintura** en hules, molduras, vidrios o tornillos: indican que se pintó sin desmontar.
- **Tornillos** de cofre, salpicaderas y bisagras con la pintura raspada: el panel se desmontó.
Un golpe **bien reparado** no es motivo para descartar el carro, pero sí para **preguntar** y **negociar**. Un golpe **estructural** (largueros, postes, piso) sí es motivo de alarma.

## Estructura y óxido
- Abre el cofre y la cajuela: los **largueros** y los **refuerzos** deben estar rectos, sin arrugas, soldaduras nuevas ni pintura distinta.
- Mira **debajo** con la lámpara (sin meterte bajo el carro si no está sobre torres): chasis o piso con **óxido** profundo o perforado, soldaduras, partes dobladas.
- Revisa los **puntos típicos** de óxido: bordes inferiores de puertas, umbrales, salpicaderas traseras, alrededor del parabrisas y la cajuela, y el piso bajo las alfombras.
- **Óxido superficial** (manchas): se trata. **Óxido estructural** (agujeros, lámina que se deshace): muy caro de reparar.

## Vidrios y luces
- Los vidrios tienen una **marca** con el año de fabricación. Si uno tiene una fecha muy distinta a los demás, fue **cambiado** (puede ser solo una piedra, o un choque).
- Faros **opacos** o uno nuevo y otro viejo: posible golpe.

## Llantas
- **Dibujo** suficiente y **desgaste parejo**: un desgaste irregular indica alineación, suspensión o un chasis desalineado (lección [13.6](#/leccion/13.6)).
- Las cuatro de la **misma marca y medida**.
- **Fecha DOT**: más de 6 años, hay que presupuestar llantas.
- La **refacción** y la herramienta.

## Suspensión rápida
Empuja con fuerza cada esquina hacia abajo y suéltala: debe subir y **detenerse** en un rebote. Si rebota varias veces, los amortiguadores están gastados. Mira si el carro está **nivelado** (una esquina más baja indica un resorte roto o vencido).`,
      asi: `Practica con tu propio carro o el de un familiar: párate en cada esquina y busca ondas y tonos distintos; prueba el imán en varios paneles; busca la fecha de los vidrios; mide el dibujo de las llantas. Anota todo en la lista.`,
      ej: `**El imán delator.** Un hatchback se ve impecable en las fotos. En persona, Valeria nota que la salpicadera delantera derecha brilla un poco distinto. El imán no se pega en la parte baja de esa salpicadera ni en la puerta. Las separaciones del cofre son más anchas del lado derecho y el faro derecho es nuevo. Al preguntar, el vendedor admite un choque «pequeño». Valeria pide una inspección de la estructura en un taller: los largueros estaban rectos. Negocia el precio y compra sabiendo lo que compra.`,
      prac: { s:"v", t:"Revisa el exterior de un carro con la lista", tiempo:"30 min", h:"La [lista de 80 puntos](#/listas/usado), lámpara, imán envuelto en un trapo, medidor de dibujo.", seg:"No te metas bajo el carro si no está sobre torres o rampas.", pasos:["Revisa de día con el carro limpio y seco.", "Mira desde cada esquina buscando ondas y tonos distintos.", "Revisa las separaciones entre paneles.", "Prueba el imán en todos los paneles de lámina.", "Revisa óxido, vidrios, faros, llantas y la suspensión con el rebote."], obs:"Completaste la parte exterior de la lista y anotaste los hallazgos.", alt:"Haz la revisión en la [simulación S18](#/simulacion/S18).", sim:"S18" },
      mitos: ["«Si está recién pintado, está mejor.» Puede esconder golpes u óxido.", "«Un carro chocado nunca se debe comprar.» Un golpe leve bien reparado es aceptable; el estructural no.", "«Revisar de noche es igual.» La noche y el agua esconden defectos."],
      taller: `Si encuentras señales de un golpe, pide una revisión de la estructura y de la alineación en un taller de carrocería antes de decidir.`,
      res: ["Revisa de día con el carro limpio y seco.", "Tonos distintos, separaciones irregulares y pintura en hules indican reparaciones.", "El imán detecta masilla.", "El óxido estructural y los largueros dañados son motivo de alarma.", "Vidrios con fechas distintas y llantas con desgaste irregular son pistas."],
      q: [
        { t:"om", p:"El imán no se pega en una parte de la puerta de lámina. ¿Qué indica?", o:["Masilla de un golpe reparado", "Pintura original", "Que es aluminio siempre", "Nada"], c:0, e:"Compara con el panel gemelo." },
        { t:"om", p:"Un vidrio tiene una fecha de fabricación muy distinta a los demás. ¿Qué indica?", o:["Que fue cambiado", "Que el carro es nuevo", "Nada", "Que está polarizado"], c:0, e:"Por una piedra o un choque." },
        { t:"vf", p:"Las separaciones desiguales entre paneles pueden indicar un golpe reparado.", c:true, e:"Compara ambos lados." },
        { t:"om", p:"¿Qué tipo de daño es más preocupante?", o:["Óxido o daño estructural en largueros y piso", "Un rayón en la defensa", "Una moldura suelta", "Un tapón del rin perdido"], c:0, e:"Es caro y afecta la seguridad." },
        { t:"om", p:"Al empujar una esquina, el carro rebota varias veces. ¿Qué indica?", o:["Amortiguadores gastados", "Llantas nuevas", "Batería débil", "Frenos nuevos"], c:0, e:"Debe detenerse en un rebote." }
      ]
    },
    {
      id: "21.5", t: "Revisión bajo el cofre y en frío", min: 40,
      d: "Exigir el motor frío; aceite, refrigerante, fugas, humo al arrancar, ruidos, bandas y señales de reparaciones recientes.",
      preg: "Llegas a ver el carro y el vendedor ya lo tiene encendido «para que no batalles». ¿Por qué deberías preocuparte?",
      obj: ["Explicar por qué se revisa el motor en frío.", "Revisar fluidos, fugas, bandas y ruidos.", "Detectar señales de reparaciones o problemas ocultos."],
      txt: `## Exige el motor frío
Pide al vendedor que **no encienda** el carro antes de que llegues. Toca el cofre al llegar: si está **tibio**, alguien lo calentó. En frío se notan cosas que en caliente desaparecen:
- **Arranque difícil** (batería débil, falla de combustible).
- **Humo azul** al arrancar (sellos de válvulas) o **blanco espeso** (refrigerante) (lección [19.5](#/leccion/19.5)).
- **Ruidos** de cadena de tiempo, levantaválvulas o banda que se callan al calentar.
- **Ralentí** inestable en frío.

## Antes de arrancar (motor apagado)
- **Aceite:** nivel correcto y color razonable. Busca en el tapón de llenado una **pasta cremosa** tipo café con leche (refrigerante en el aceite: junta de cabeza). Un aceite **demasiado limpio** en un carro con muchos km puede significar un cambio reciente para esconder algo… o simplemente un buen dueño: pregunta y pide la factura.
- **Refrigerante:** nivel entre las marcas, color limpio, sin aceite flotando ni burbujas.
- **Líquido de frenos:** nivel y color (oscuro = viejo).
- **ATF** (si tiene bayoneta): rojo, sin olor a quemado.
- **Fugas:** manchas de aceite en el motor, en el piso, en la parte baja del motor y la transmisión.
- **Bandas** y **mangueras**: grietas, mangueras duras o blandas (lección [18.10](#/leccion/18.10)).
- **Batería:** fecha, bornes, sujeción.
- **Motor recién lavado** con mucho brillo: puede ser cuidado o un intento de **esconder fugas**.
- **Piezas nuevas** sueltas en un motor viejo (radiador nuevo, mangueras nuevas): pregunta por qué se cambiaron; un radiador nuevo y una junta de cabeza reciente sugieren un sobrecalentamiento.
- **Cables** cortados, empalmes con cinta, alarmas o accesorios mal instalados.

## Al arrancar
1. Gira la llave a ON sin arrancar: autoprueba de testigos (lección [19.2](#/leccion/19.2)).
2. Arranca: ¿prende **pronto**? ¿Hay **humo** por el escape (que alguien mire)?
3. Escucha con el cofre abierto (sin acercar manos a la banda o el ventilador): golpeteos, chillidos, tic-tic fuerte, silbidos.
4. Ralentí: ¿estable o tiembla?
5. Con el motor caliente (después de la prueba de manejo), vuelve a revisar: fugas, nivel de refrigerante (sin abrir), humo, el **ventilador** del radiador debe encender, olores.

## Señales de alarma graves
- Café con leche en el aceite o aceite en el refrigerante.
- Humo blanco espeso persistente o azul constante.
- Golpeteo grave del motor.
- Burbujas en el depósito del refrigerante.
- El motor ya estaba caliente y el vendedor se niega a esperar a que se enfríe.`,
      asi: `Practica con tu carro en frío por la mañana: revisa los niveles, mira dentro del tapón de llenado del aceite con una lámpara, arranca con el cofre abierto y escucha el sonido del motor en frío y luego en caliente.`,
      ej: `**El motor tibio.** Cuando Hugo llega a ver un sedán, el cofre está tibio. El vendedor dice que «lo movió para sacarlo de la cochera». Hugo pide volver al día siguiente temprano. En frío, el carro tarda en prender y echa una nube de humo azul durante unos segundos. En el tapón de aceite hay mucho carbón. Sellos de válvulas o anillos gastados: una reparación de motor que no estaba en el precio.`,
      prac: { s:"v", t:"Revisa un motor en frío con la lista", tiempo:"30 min", h:"La [lista de 80 puntos](#/listas/usado), lámpara, trapo, un acompañante.", seg:"Motor frío al revisar niveles. No acerques las manos a la banda ni al ventilador con el motor encendido.", pasos:["Toca el cofre para comprobar que el motor está frío.", "Revisa aceite (y el tapón de llenado), refrigerante, frenos y ATF.", "Busca fugas, bandas y mangueras en mal estado y reparaciones recientes.", "Arranca mientras alguien mira el escape; escucha el motor.", "Después de la prueba de manejo, revisa de nuevo fugas, humo y el ventilador."], obs:"Completaste la parte del motor de la lista y anotaste los hallazgos.", alt:"Haz la revisión en la [simulación S18](#/simulacion/S18).", sim:"S18" },
      mitos: ["«Si el vendedor lo calentó, me ahorra tiempo.» Esconde fallas que se ven en frío.", "«Un motor recién lavado es señal de buen cuidado.» Puede esconder fugas.", "«Aceite limpio = motor sano.» Solo indica un cambio reciente."],
      taller: `Si encuentras café con leche en el aceite, humo persistente o ruidos graves, no compres sin una inspección profesional con prueba de compresión.`,
      res: ["Exige ver el carro con el motor frío.", "Revisa aceite, tapón de llenado, refrigerante, frenos y ATF.", "Busca fugas, bandas y mangueras, piezas nuevas y motores recién lavados.", "Al arrancar, observa testigos, humo, ruidos y ralentí.", "Café con leche, humo persistente o golpeteo son alarmas graves."],
      q: [
        { t:"om", p:"¿Por qué se exige revisar el motor en frío?", o:["Porque en frío se notan fallas que en caliente desaparecen", "Para gastar menos gasolina", "Porque es más bonito", "No importa"], c:0, e:"Arranque, humo y ruidos." },
        { t:"om", p:"Ves una pasta cremosa tipo café con leche en el tapón del aceite. ¿Qué puede indicar?", o:["Refrigerante en el aceite (junta de cabeza)", "Aceite nuevo", "Nada", "Buen mantenimiento"], c:0, e:"Es una alarma grave." },
        { t:"vf", p:"Un radiador nuevo en un motor viejo puede sugerir un sobrecalentamiento previo.", c:true, e:"Pregunta y pide facturas." },
        { t:"om", p:"Llegas y el cofre está tibio. ¿Qué haces?", o:["Pedir volver con el motor frío", "Revisar igual sin decir nada", "Comprarlo", "Apagarlo y arrancarlo"], c:0, e:"Así no se esconden fallas." },
        { t:"om", p:"¿Qué haces con el carro caliente después de la prueba de manejo?", o:["Revisar fugas, humo y que encienda el ventilador", "Nada", "Abrir el radiador", "Apagarlo y irte"], c:0, e:"Sin abrir el sistema de enfriamiento." }
      ]
    },
    {
      id: "21.6", t: "Interior y electrónica", min: 30,
      d: "Desgaste congruente con el kilometraje, olor a humedad, testigos al arrancar, A/C, vidrios y todos los botones.",
      preg: "El odómetro dice 50 000 km, pero el volante está liso y el asiento hundido. ¿A quién le crees?",
      obj: ["Comparar el desgaste del interior con el kilometraje.", "Detectar humedad y olores sospechosos.", "Probar toda la electrónica."],
      txt: `## Desgaste congruente
El interior cuenta cuánto se ha usado el carro. Compara con el **kilometraje**:
- **Volante:** liso, brillante o pelado en las zonas donde se sujeta.
- **Palanca de cambios** y su funda.
- **Pedales:** las gomas gastadas hasta el metal o **nuevas** en un carro viejo (las cambiaron para disimular).
- **Asiento del conductor:** costura lateral rota, espuma hundida.
- **Alfombra** bajo los pedales.
- **Botones** muy usados (ventana del conductor, radio) con la pintura borrada.
Un carro con **50 000 km** normalmente no tiene el volante pelado ni el asiento hundido. Si el desgaste parece de 200 000 km, el **odómetro** puede estar alterado (lección [21.9](#/leccion/21.9)).

## Olores y humedad
- **Humedad o moho:** filtraciones, drenajes tapados o una **inundación** (lección [21.9](#/leccion/21.9)).
- **Aromatizante muy fuerte**: puede esconder humedad, tabaco o mascotas.
- Levanta las **alfombras** (o al menos las esquinas) y mira debajo: humedad, lodo seco, óxido.
- Revisa la **cajuela** bajo la alfombra y el hueco de la refacción: agua acumulada u óxido.

## Testigos y tablero
- Llave en ON: **todos** los testigos de advertencia deben encenderse en la **autoprueba** (lección [19.2](#/leccion/19.2)) y apagarse al arrancar. Si el de **bolsas de aire**, **ABS** o **Check Engine** no se enciende, alguien pudo **quitar el foco** o desconectarlo para ocultar una falla.
- El **odómetro** y los indicadores deben funcionar; mensajes de servicio pendientes.

## Prueba todo
Con el motor encendido, prueba **uno por uno**:
- **A/C:** debe enfriar en pocos minutos (el aire en la salida central debe salir bien frío); la **calefacción** debe calentar.
- **Ventilador** en todas las velocidades y todas las salidas.
- **Vidrios** eléctricos (todos, también con el control del conductor), **seguros**, **espejos** eléctricos.
- **Luces** interiores y exteriores, direccionales, intermitentes, luces de freno y reversa.
- **Limpiadores** y lavadores (delantero y trasero).
- **Claxon**, **radio**, pantalla, **cámara** de reversa, sensores de estacionamiento, **Bluetooth**.
- **Cinturones**: todos deben enrollarse y bloquearse al jalarlos de golpe.
- **Asientos**: ajustes manuales o eléctricos, calefacción si tiene.
- **Quemacocos**: abre y cierra, sin manchas de agua en el techo.
- **Llaves**: las dos, con su control remoto y la apertura sin llave.
- **Freno de mano** (también el eléctrico).

Cada cosa que no funcione es una **reparación** para tu presupuesto y un argumento para **negociar**. Algunas reparaciones eléctricas (A/C, módulos, pantallas) son caras.`,
      asi: `Siéntate en tu carro y haz la prueba completa de botones con la [lista de 80 puntos](#/listas/usado): anota cuánto tardas. Observa el desgaste de tu volante, pedales y asiento y compáralo con tu kilometraje.`,
      ej: `**Los pedales nuevos.** Un SUV de 8 años marca 70 000 km. Todo parece bien, pero las gomas de los pedales están **nuevas**, el volante tiene una funda y el asiento del conductor está hundido. Al quitar la funda, el volante está pelado. La bitácora de servicios que el vendedor no quería mostrar indica 180 000 km hace dos años. El odómetro fue alterado.`,
      prac: { s:"v", t:"Revisa el interior y prueba toda la electrónica", tiempo:"25 min", h:"La [lista de 80 puntos](#/listas/usado), lámpara.", seg:"Carro estacionado con el freno de mano puesto.", pasos:["Compara el desgaste del volante, pedales, palanca y asiento con el kilometraje.", "Huele y levanta las alfombras y la de la cajuela.", "Haz la autoprueba de testigos.", "Prueba el A/C, la calefacción y todos los botones uno por uno.", "Anota lo que no funcione."], obs:"Completaste la parte interior de la lista con todas las pruebas.", alt:"Haz la revisión en la [simulación S18](#/simulacion/S18).", sim:"S18" },
      mitos: ["«Un interior con fundas nuevas está cuidado.» Las fundas pueden esconder desgaste.", "«Si el A/C sopla, funciona.» Debe enfriar bien en pocos minutos.", "«Los botones son detalles.» Algunas reparaciones eléctricas son caras."],
      taller: `Si el A/C no enfría o hay fallas eléctricas, pide una cotización antes de comprar. Si el desgaste no cuadra con el kilometraje, pide la bitácora o un historial.`,
      res: ["El desgaste de volante, pedales y asiento debe cuadrar con el kilometraje.", "La humedad, el lodo o el aromatizante fuerte son señales de alerta.", "Todos los testigos deben encenderse en la autoprueba.", "Prueba A/C, calefacción y todos los botones uno por uno.", "Lo que no funcione es una reparación y un argumento para negociar."],
      q: [
        { t:"om", p:"Un carro con 40 000 km tiene el volante pelado y el asiento hundido. ¿Qué sospechas?", o:["Odómetro alterado", "Buen cuidado", "Que es nuevo", "Nada"], c:0, e:"El desgaste no cuadra." },
        { t:"om", p:"El testigo de ABS no enciende en la autoprueba. ¿Qué puede indicar?", o:["Que lo desconectaron para ocultar una falla", "Que el ABS es perfecto", "Que no tiene frenos", "Nada"], c:0, e:"Debe encenderse y luego apagarse." },
        { t:"vf", p:"Un aromatizante muy fuerte puede esconder humedad o tabaco.", c:true, e:"Levanta las alfombras." },
        { t:"om", p:"¿Cómo debe funcionar el A/C?", o:["Enfriar bien en pocos minutos", "Solo soplar", "Hacer ruido", "Oler a humedad"], c:0, e:"Mide en la salida central." },
        { t:"om", p:"¿Qué haces con lo que no funciona?", o:["Sumarlo al presupuesto y usarlo para negociar", "Ignorarlo", "Pagar más", "Nada"], c:0, e:"Cada falla tiene un costo." }
      ]
    },
    {
      id: "21.7", t: "Prueba de manejo", min: 40,
      d: "Arranque, cambios, frenos, dirección, ruidos en baches, vibraciones, temperatura tras 20 minutos.",
      preg: "Una vuelta a la manzana no basta. ¿Qué tiene que incluir una buena prueba de manejo?",
      obj: ["Planear una prueba de manejo completa.", "Evaluar motor, transmisión, frenos, dirección y suspensión.", "Detectar problemas que aparecen solo en caliente."],
      txt: `Una prueba de manejo útil dura **al menos 20–30 minutos** e incluye **calles con baches**, **avenida** o carretera, una **subida** si es posible y un lugar tranquilo para maniobrar. Lleva tu licencia y verifica que el carro tenga **seguro** vigente para la prueba. Maneja **tú** (no solo el vendedor) y con el radio apagado.

## Al arrancar y salir
- ¿El motor **prende** pronto y el ralentí es estable?
- En un automático, al pasar de P a R y a D: el cambio debe entrar **suave**, sin golpes fuertes ni retrasos.
- En un estándar: el **clutch** debe acoplar a una altura media del pedal, sin temblar ni patinar (lección [9.3](#/leccion/9.3)). Prueba de patinamiento: en 3.ª o 4.ª a baja velocidad, acelera a fondo: si las rpm suben sin que el carro acelere, el clutch patina.

## Motor y transmisión
- **Aceleración** pareja, sin jaloneos ni titubeos (fallos de encendido, lección [19.7](#/leccion/19.7)).
- Los **cambios** de una automática: suaves, a rpm lógicas, sin patinar (las rpm suben de golpe sin aumento de velocidad) ni golpes. Prueba también reduciendo (kickdown).
- En un estándar: todas las marchas entran sin **raspar**; ninguna se **bota** al acelerar o desacelerar.
- **Turbo** (si tiene): empuja de forma progresiva, sin silbidos excesivos ni humo.

## Frenos
- En un lugar seguro, frena **fuerte** desde unos 50 km/h: el carro debe frenar **recto**, sin jalar, sin vibraciones en el pedal ni ruidos.
- El pedal debe sentirse **firme**, no esponjoso, y no bajar poco a poco al mantenerlo pisado.
- Prueba el **freno de mano** en una pendiente.

## Dirección y suspensión
- En una recta plana, suelta un poco el volante: el carro debe ir **derecho** (lección [12.8](#/leccion/12.8)). El volante debe estar **centrado**.
- Gira el volante a fondo a ambos lados a baja velocidad: escucha **clics** (homocinéticas) o crujidos.
- Pasa **baches y topes**: golpes secos, rechinidos o rebotes indican bujes, rótulas o amortiguadores (lección [19.3](#/leccion/19.3)).
- A **velocidad de carretera**: vibraciones en el volante o el asiento (lección [19.7](#/leccion/19.7)), zumbidos de baleros, ruido de viento por sellos.

## Temperatura y final
- Tras **20 minutos**, la aguja de temperatura debe estar en su lugar **normal** y **estable**.
- Al terminar, deja el motor en ralentí y revisa bajo el cofre: fugas, olores, ventilador (lección [21.5](#/leccion/21.5)). Mira el **piso** donde estuvo estacionado.
- Vuelve a ver el **tablero**: ningún testigo encendido.

## Anota todo
Usa la [lista de 80 puntos](#/listas/usado) y anota en cuanto termines, antes de que se te olvide o el vendedor te distraiga.`,
      asi: `Planea una ruta de prueba de 20–30 minutos cerca de tu casa que incluya baches, una avenida rápida, una subida y un estacionamiento vacío. Pruébala con tu carro para conocer cómo se siente uno sano.`,
      ej: `**La prueba de 30 minutos.** En una vuelta de 5 minutos, la camioneta automática que Paula quiere comprar se siente perfecta. Ella pide una prueba más larga. A los 20 minutos, ya caliente, la transmisión empieza a **patinar** entre 2.ª y 3.ª (las rpm suben sin que la camioneta acelere). El vendedor dice que «es normal». Paula sabe que no lo es: una transmisión que patina en caliente necesita reparación. Se retira.`,
      prac: { s:"v", t:"Haz una prueba de manejo completa", tiempo:"40 min", h:"La [lista de 80 puntos](#/listas/usado), un acompañante que anote, licencia, seguro vigente.", seg:"Solo con seguro y licencia; la prueba de frenado fuerte, en un lugar vacío y seguro, comprobando que no venga nadie atrás.", pasos:["Arranca en frío y observa el ralentí y la entrada de las marchas.", "Recorre baches, avenida, subida y un estacionamiento.", "Prueba aceleración, cambios, frenos, dirección y suspensión.", "Revisa la temperatura a los 20 minutos.", "Al terminar, revisa bajo el cofre y el piso; anota todo."], obs:"Completaste la parte de manejo de la lista.", alt:"Haz la revisión en la [simulación S18](#/simulacion/S18).", sim:"S18" },
      mitos: ["«Una vuelta a la manzana basta.» Muchas fallas aparecen en caliente o a velocidad.", "«Que maneje el vendedor y yo observo.» Debes manejar tú.", "«Los golpes de la automática son normales en usados.» Pueden anunciar una reparación cara."],
      taller: `Si notas patinamiento, golpes en los cambios, vibraciones al frenar o ruidos en la suspensión, pide una inspección profesional y cotiza la reparación antes de negociar.`,
      res: ["Prueba de al menos 20–30 minutos con baches, avenida y subida.", "Revisa arranque, entrada de marchas y clutch.", "Frenado fuerte recto y pedal firme.", "Dirección recta, sin clics al girar ni golpes en baches.", "Temperatura estable y revisión final bajo el cofre."],
      q: [
        { t:"om", p:"¿Cuánto debe durar una prueba de manejo útil?", o:["Al menos 20–30 minutos", "1 minuto", "Una vuelta a la manzana", "No hace falta"], c:0, e:"Muchas fallas aparecen en caliente." },
        { t:"om", p:"En 4.ª a baja velocidad aceleras a fondo y las rpm suben sin que el carro acelere. ¿Qué indica?", o:["Clutch patinando", "Motor potente", "Llantas nuevas", "Frenos gastados"], c:0, e:"Hay que cambiarlo pronto." },
        { t:"vf", p:"Al frenar fuerte, el carro debe frenar recto y sin vibraciones.", c:true, e:"Si jala o vibra, hay que revisar frenos o suspensión." },
        { t:"om", p:"Al girar el volante a fondo y avanzar se oye clic-clic. ¿Qué es probable?", o:["Junta homocinética", "Motor", "Radio", "Escape"], c:0, e:"Revisa los cubrepolvos." },
        { t:"om", p:"¿Qué revisas después de la prueba?", o:["Fugas, olores, ventilador, temperatura y testigos", "Nada", "Solo la pintura", "El radio"], c:0, e:"Y el piso donde estuvo estacionado." }
      ]
    },
    {
      id: "21.8", t: "Escaneo y mecánico de confianza", min: 30,
      d: "Escaneo OBD-II (monitores recién borrados), inspección profesional antes de comprar.",
      preg: "El tablero está limpio, sin testigos. ¿Significa que el carro no tiene fallas? Un escáner puede decir que alguien las borró ayer.",
      obj: ["Escanear un carro usado e interpretar los monitores.", "Detectar códigos borrados recientemente.", "Saber qué incluye una inspección profesional."],
      txt: `## El escaneo OBD-II
Con un escáner barato (o una app con un adaptador) conectado al puerto **OBD-II** bajo el tablero (lección [6.6](#/leccion/6.6)), puedes:
1. Leer los **códigos de falla** guardados y **pendientes** (algunos aparecen como pendientes antes de encender el Check Engine).
2. Ver el estado de los **monitores de preparación** (*readiness*): son autopruebas que la ECU hace sobre el catalizador, el sensor de oxígeno, el sistema de vapores (EVAP), los fallos de encendido, etc.
3. Ver datos en vivo: temperatura, ajustes de combustible, rpm.

Practica en el [escáner virtual](#/simulacion/S17).

## La trampa de los códigos borrados
Si alguien **borra los códigos** (con un escáner o desconectando la batería), el Check Engine se apaga… pero los **monitores** quedan en **«no listo»** hasta que el carro se maneja varios días en distintas condiciones. Por eso:
- Si **varios monitores** aparecen **no listos**, alguien borró los códigos o desconectó la batería **recientemente**. Pregunta por qué (cambiar la batería es una razón legítima; ocultar una falla no).
- Algunos escáneres muestran la **distancia** o el **tiempo** desde que se borraron los códigos.
- En muchos lugares, la **verificación** de emisiones no se aprueba con monitores no listos.
Si sospechas, pide **volver en unos días** cuando el carro haya recorrido más, o haz que lo escanee tu mecánico.

## La inspección antes de comprar
Es la mejor inversión al comprar un usado: un **mecánico de confianza** (o un servicio de inspección independiente, **no** el que recomienda el vendedor) revisa el carro en un **elevador** por un costo pequeño comparado con el precio del carro. Suele incluir:
- Escaneo completo de todos los módulos (motor, transmisión, ABS, bolsas de aire).
- Inspección de **chasis**, suspensión, dirección, frenos, escape y fugas desde abajo.
- Revisión de la **estructura** y señales de choques.
- Estado de llantas, frenos (espesor de pastillas y discos), bandas y fluidos.
- **Prueba de compresión** o de fugas si hay sospechas en el motor.
- Prueba de manejo con ojo experto.
- Un **reporte** con lo que hay que reparar pronto y su costo aproximado.

Si el vendedor **se niega** a una inspección en el taller que tú elijas, es una **bandera roja**.

## Para eléctricos e híbridos
Pide además el **estado de salud de la batería** de alto voltaje (SOH), con el escáner adecuado o un reporte de la agencia (lección [16.4](#/leccion/16.4)).`,
      asi: `Si tienes un escáner o una app OBD-II, conéctalo a tu carro y revisa los monitores de preparación: ¿están todos listos? Si no tienes, recorre la [simulación S17](#/simulacion/S17) y busca el estado de los monitores.`,
      ej: `**Monitores no listos.** El sedán que revisa Gerardo no tiene ningún testigo encendido y el escáner no muestra códigos. Pero 5 de los 7 monitores aparecen **no listos** y el escáner indica que los códigos se borraron hace 12 km. El vendedor dice que «le cambió la batería». Gerardo pide volver en una semana. Al regresar, el Check Engine está encendido con un código de eficiencia del catalizador: una reparación costosa que el vendedor quería esconder.`,
      prac: { s:"v", t:"Escanea un carro y revisa los monitores", tiempo:"20 min", h:"Escáner OBD-II o app con adaptador, o el [escáner virtual](#/simulacion/S17).", seg:"Carro estacionado con el freno de mano puesto.", pasos:["Localiza el puerto OBD-II bajo el tablero.", "Conecta el escáner con el contacto encendido.", "Lee los códigos guardados y pendientes.", "Revisa el estado de los monitores de preparación.", "Anota si alguno está no listo y la distancia desde el borrado si aparece."], obs:"Sabes si hay códigos y si los monitores están listos.", sim:"S17" },
      mitos: ["«Sin testigo encendido no hay fallas.» Los códigos pueden haberse borrado.", "«El mecánico del vendedor es suficiente.» Elige tú el taller.", "«La inspección es un gasto innecesario.» Puede ahorrarte una reparación enorme."],
      taller: `Paga una inspección antes de comprar en un taller elegido por ti, con elevador y escaneo de todos los módulos. Pide un reporte escrito con costos.`,
      res: ["El escáner lee códigos guardados y pendientes, y los monitores.", "Varios monitores no listos indican un borrado reciente de códigos.", "Si sospechas, vuelve en unos días.", "La inspección profesional en un elevador es la mejor inversión.", "Si el vendedor se niega a la inspección, es una bandera roja."],
      q: [
        { t:"om", p:"Varios monitores aparecen «no listos». ¿Qué puede significar?", o:["Que se borraron los códigos o se desconectó la batería recientemente", "Que el carro es perfecto", "Que es eléctrico", "Nada"], c:0, e:"Pregunta por qué." },
        { t:"vf", p:"Si el vendedor se niega a una inspección en el taller que elijas, es una bandera roja.", c:true, e:"Un carro sano no tiene nada que ocultar." },
        { t:"om", p:"¿Dónde está normalmente el puerto OBD-II?", o:["Bajo el tablero, del lado del conductor", "En la cajuela", "En el motor", "En el techo"], c:0, e:"Es un conector de 16 pines." },
        { t:"om", p:"¿Qué incluye una buena inspección antes de comprar?", o:["Escaneo, revisión en elevador, estructura, frenos y reporte", "Solo lavar el carro", "Solo ver la pintura", "Nada"], c:0, e:"Con costos aproximados." },
        { t:"om", p:"¿Qué pides además en un eléctrico usado?", o:["El estado de salud de la batería de alto voltaje", "El color del motor", "El aceite", "Las bujías"], c:0, e:"Es su pieza más cara." }
      ]
    },
    {
      id: "21.9", t: "Señales de fraude", min: 35,
      d: "Odómetro alterado, carros inundados (lodo bajo la alfombra, óxido en los rieles de los asientos), carros rescatados o reconstruidos, clonación de VIN.",
      preg: "Algunos carros no tienen una falla: tienen una mentira. ¿Cómo reconocerla?",
      obj: ["Reconocer un odómetro alterado.", "Detectar un carro inundado o reconstruido.", "Identificar fraudes de documentos y de pago."],
      txt: `## Odómetro alterado
Bajar los km es ilegal pero frecuente, porque sube el precio. Señales:
- **Desgaste** del interior que no cuadra (lección [21.6](#/leccion/21.6)).
- **Bitácora** o facturas con km **mayores** que los actuales, o que «se perdieron».
- Etiquetas de cambio de aceite (en el parabrisas o bajo el cofre) con km mayores.
- Reportes de **verificación** o de historial (en algunos países) con km anteriores mayores.
- Kilometraje **muy bajo** para la edad (ej. 30 000 km en un carro de 12 años) sin una explicación creíble.
- Los km guardados en otros módulos (algunos escáneres los leen) no coinciden.

## Carro inundado
El agua daña la electrónica, los conectores y produce corrosión que aparece meses después. Señales:
- **Olor** a humedad o moho; aromatizante fuerte.
- **Lodo** seco o arena bajo las alfombras, en el hueco de la refacción, en las guías de los cinturones.
- **Óxido** en los **rieles de los asientos**, los tornillos bajo el tablero, los pedales y las bisagras **interiores** (lugares que normalmente no se oxidan).
- **Marca de nivel** de agua en los faros, calaveras o paneles de puertas.
- **Alfombra nueva** en un carro viejo.
- Fallas eléctricas intermitentes.
Un carro inundado puede venderse en otra región o país después de una tormenta. **No lo compres**, salvo que sepas lo que haces y el precio lo refleje por completo.

## Carro rescatado o reconstruido
Un carro declarado **pérdida total** por una aseguradora (choque, inundación, robo recuperado) que se reparó y volvió a venderse. A veces la reparación es buena; a menudo no. Señales: refactura de aseguradora, papeles con la marca de «salvamento» o «reconstruido», muchos paneles repintados, bolsas de aire desconectadas. Exige saberlo y que el precio lo refleje; una inspección profesional de la estructura es obligatoria.

## Clonación de VIN y carros robados
Un carro robado al que se le pone el VIN de otro carro legal (lección [21.3](#/leccion/21.3)). Señales:
- Placas o etiquetas del VIN alteradas, remaches distintos, rayones.
- VIN que no coincide entre lugares, o cuyo año o país no corresponde al carro.
- Precio muy bajo y prisa por vender.
- Vendedor que no puede mostrar su identificación o el carro está «a nombre de otro».

## Fraudes de venta y de pago
- **Anuncios trampa:** precio muy bajo, el vendedor «está fuera de la ciudad» y pide un **anticipo** o un depósito para «apartarlo» o enviarlo. **Nunca** pagues sin ver el carro y los papeles.
- **Comprobantes falsos** (si tú vendes): un comprador muestra una transferencia que no llegó. Verifica en tu banco antes de entregar.
- **Cheques** sin fondos o falsos.
- **Citas** en lugares solitarios: ve siempre acompañado, de día, a un lugar público (o al taller de la inspección).

## La regla de oro
Si es **demasiado bueno para ser verdad**, probablemente no lo es. Ante la duda, retírate: siempre habrá otro carro.`,
      asi: `Revisa las etiquetas de cambio de aceite de tu carro (parabrisas, puerta o cofre) y compara sus km con el odómetro. Levanta una esquina de la alfombra y mira los rieles de los asientos: así se ven sin óxido.`,
      ej: `**La ganga después de la tormenta.** Unas semanas después de una inundación en otra ciudad, aparecen en los anuncios varios carros casi nuevos a precios muy bajos. Gabriela revisa uno: huele a aromatizante, la alfombra es nueva y, al levantarla, hay arena en el piso; los rieles de los asientos tienen óxido naranja. Al consultar el VIN, aparece un reporte de pérdida total. Se retira. Un mes después, un conocido que compró uno parecido tiene fallas eléctricas que nadie puede reparar.`,
      prac: { s:"v", t:"Busca señales de fraude en un carro", tiempo:"20 min", h:"La [lista de 80 puntos](#/listas/usado), lámpara.", pasos:["Compara el desgaste del interior con el odómetro.", "Busca etiquetas de servicio y facturas con km.", "Levanta las alfombras y revisa rieles de asientos y tornillos bajo el tablero.", "Revisa las placas y etiquetas del VIN.", "Encuentra las fallas ocultas del carro 2 en la [simulación S18](#/simulacion/S18)."], obs:"Sabes reconocer las principales señales de fraude.", sim:"S18" },
      mitos: ["«Los odómetros digitales no se pueden alterar.» También se alteran.", "«Un carro inundado se seca y queda bien.» La corrosión y las fallas eléctricas aparecen después.", "«Un anticipo pequeño no es riesgo.» Es justo lo que buscan los estafadores."],
      taller: `Si sospechas de un carro inundado, reconstruido o con el VIN alterado, no lo compres sin una inspección profesional y una consulta oficial; ante señales de robo, avisa a las autoridades.`,
      res: ["Desgaste, facturas y etiquetas revelan un odómetro alterado.", "Lodo bajo la alfombra y óxido en los rieles indican inundación.", "Los carros reconstruidos requieren saber su historia e inspección estructural.", "Un VIN alterado o que no coincide indica clonación.", "Nunca pagues anticipos sin ver el carro y los papeles."],
      q: [
        { t:"om", p:"¿Qué señal indica un carro inundado?", o:["Óxido en los rieles de los asientos y lodo bajo la alfombra", "Llantas nuevas", "Pintura brillante", "Radio nuevo"], c:0, e:"Lugares que no deberían oxidarse." },
        { t:"om", p:"Una factura de hace dos años muestra más km que el odómetro actual. ¿Qué indica?", o:["Odómetro alterado", "Buen cuidado", "Error del taller siempre", "Nada"], c:0, e:"Es ilegal." },
        { t:"om", p:"Un vendedor «fuera de la ciudad» pide un anticipo para enviarte el carro. ¿Qué haces?", o:["No pagar nada sin ver el carro y los papeles", "Pagar el anticipo", "Enviar tus datos bancarios", "Pagar todo"], c:0, e:"Es un fraude típico.", critica:true },
        { t:"vf", p:"Un carro declarado pérdida total puede repararse y volver a venderse.", c:true, e:"Exige saberlo y una inspección estructural." },
        { t:"om", p:"¿Qué haces si encuentras señales de un VIN clonado?", o:["Retirarme y avisar a las autoridades", "Comprarlo barato", "Ignorarlo", "Cambiar el VIN"], c:0, e:"Podría ser robado." }
      ]
    },
    {
      id: "21.10", t: "Negociar y cerrar la compra", min: 35,
      d: "Usar los defectos encontrados, precio de mercado, pago seguro, contrato, traspaso y seguro desde el primer día.",
      preg: "Ya encontraste el carro. ¿Cómo pagas un precio justo y cierras la compra sin riesgos?",
      obj: ["Negociar con base en el precio de mercado y los defectos encontrados.", "Pagar de forma segura.", "Cerrar la compra con contrato, traspaso y seguro."],
      txt: `## Prepárate para negociar
- Conoce el **rango de precios** de mercado (lección [21.2](#/leccion/21.2)) para ese modelo, año, versión y kilometraje.
- Ten tu **lista de hallazgos** (lista de 80 puntos e inspección profesional) con el **costo aproximado** de cada reparación.
- Decide **antes** tu precio **máximo** y respétalo.

## Cómo negociar
- Sé **amable y concreto**: «El carro me gusta, pero necesita llantas (tanto), las pastillas están al final (tanto) y el embrague jalonea. Por eso ofrezco esto».
- Basa la oferta en **hechos** (defectos, precio de mercado), no en desprecio del carro.
- Haz una **primera oferta** razonable por debajo de tu máximo, con margen para subir.
- **Escucha**: el vendedor puede tener razones (prisa, otro comprador).
- Las **reparaciones** también se negocian: que el vendedor las haga antes de la entrega, o que baje el precio.
- Estar dispuesto a **retirarte** es tu mayor poder. Si no llegan a un acuerdo, agradece y sigue buscando.

## Pago seguro
- **Nunca** lleves grandes cantidades de **efectivo** a una cita.
- Prefiere una **transferencia bancaria** o un **cheque de caja**, hecha en la **sucursal del banco** con ambos presentes, o el método que recomienden las autoridades de tu país.
- Paga **al mismo tiempo** que recibes el carro, las llaves y los **documentos originales** firmados.
- Pide **recibo** con datos completos.
- Si compras en una agencia o lote, revisa el contrato y cualquier cargo extra («gastos de trámite», garantías extendidas que no pediste).

## El contrato de compraventa
Por escrito, con dos copias firmadas. Debe incluir:
- Nombres, identificaciones y domicilios de comprador y vendedor.
- Datos del carro: marca, modelo, año, **VIN**, número de motor, placas, color y **kilometraje**.
- **Precio** y forma de pago.
- **Fecha y hora** de la entrega (las multas e infracciones anteriores son del vendedor).
- Declaración de que el carro **no tiene adeudos** ni reporte de robo, y de los defectos conocidos.
- Firmas, y si aplica, testigos o notario.

## Traspaso y seguro
- Haz el **cambio de propietario** (endoso de la factura, alta en el registro, cambio de placas o tarjeta de circulación) en el plazo que pide la ley de tu país, idealmente **juntos** el mismo día.
- Contrata el **seguro** desde el **primer día**, **antes** de manejar el carro.
- Guarda copias de todo.

## Lo primero con tu carro nuevo
- Un **servicio completo** si no hay historial: aceite, filtros, revisión de frenos, fluidos (y banda de tiempo si no hay prueba de cambio).
- Registra el carro en [Mi garaje](#/garaje) con su kilometraje y los hallazgos de la revisión.
- Haz una **copia de las llaves** si solo tiene una.`,
      asi: `Con el carro que investigaste en la lección 21.2, prepara una oferta: precio de mercado, defectos encontrados (reales o del carro de la simulación) con su costo, tu primera oferta y tu precio máximo. Escribe también la lista de datos del contrato.`,
      ej: `**Una negociación con datos.** Tomás encuentra un hatchback que le gusta. La inspección encuentra pastillas al 20 %, dos llantas por cambiar y una fuga leve en el empaque de la tapa de punterías. Tomás muestra al vendedor el reporte con costos y ofrece un precio menor que el pedido, explicando cada descuento. El vendedor acepta un punto intermedio. Pagan con transferencia en la sucursal, firman el contrato y hacen el cambio de propietario esa misma tarde. Tomás contrata el seguro antes de manejar a casa.`,
      prac: { s:"v", t:"Prepara una oferta y un contrato", tiempo:"30 min", h:"Tu ficha de investigación, los hallazgos de la revisión, la [simulación S18](#/simulacion/S18).", pasos:["Anota el rango de precio de mercado.", "Lista los defectos encontrados con su costo aproximado.", "Define tu primera oferta y tu precio máximo.", "Escribe los datos que debe tener el contrato de compraventa.", "Decide en la simulación S18 si comprarías cada carro y a qué precio."], obs:"Tienes una oferta justificada y la lista del contrato.", sim:"S18" },
      mitos: ["«Negociar es pelear.» Es explicar con datos y llegar a un acuerdo.", "«Pagar en efectivo es lo más seguro.» Es un riesgo de robo y no deja comprobante.", "«El seguro lo contrato la semana siguiente.» Si chocas antes, no tendrás cobertura."],
      taller: `Haz un servicio completo en cuanto compres el carro si no tiene historial, y cambia la banda de tiempo si no hay comprobante.`,
      res: ["Negocia con el precio de mercado y el costo de los defectos encontrados.", "Fija tu precio máximo y está dispuesto a retirarte.", "Paga con un método seguro al mismo tiempo que recibes carro, llaves y papeles.", "Firma un contrato con datos completos, VIN, km, fecha y hora.", "Haz el traspaso y contrata el seguro desde el primer día."],
      q: [
        { t:"om", p:"¿En qué basas tu oferta?", o:["En el precio de mercado y el costo de los defectos encontrados", "En lo que tengas en la cartera", "En el color", "En nada"], c:0, e:"Los hechos dan fuerza a la oferta." },
        { t:"om", p:"¿Cuál es tu mayor poder al negociar?", o:["Estar dispuesto a retirarte", "Gritar", "Pagar en efectivo", "Decir que te encanta"], c:0, e:"Siempre hay otro carro." },
        { t:"vf", p:"El contrato debe incluir la fecha y la hora de la entrega.", c:true, e:"Las multas anteriores son del vendedor." },
        { t:"om", p:"¿Cuándo contratas el seguro?", o:["Desde el primer día, antes de manejar el carro", "Al mes", "Nunca", "Al siguiente año"], c:0, e:"Sin seguro no tienes cobertura." },
        { t:"om", p:"¿Cuál es una forma segura de pagar?", o:["Transferencia o cheque de caja en el banco con ambos presentes", "Efectivo en un lugar solitario", "Anticipo antes de ver el carro", "Depósito a un desconocido"], c:0, e:"Paga al recibir carro, llaves y papeles." }
      ]
    }
  ]
});
