// M23. Restauración de pickups clásicas
registrarModulo({
  id: "m23", n: 23, nivel: 6, t: "Restauración de pickups clásicas", quizMin: 30, quizN: 20,
  obj: "Planear y ejecutar, por etapas, la restauración de una pickup clásica con presupuesto, orden y seguridad.",
  acts: ["Evaluar una pickup clásica (real o de fotos) con la [ficha de 60 puntos](#/listas/pickup) (lección 23.2).", "Hacer un plan de restauración con presupuesto por etapas con la [calculadora C15](#/calculadora/C15) (lección 23.3).", "Diseñar el sistema de etiquetas y fotos para desarmar (lección 23.4)."],
  sims: [], calcs: ["C15"],
  eval: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %.",
  extra: [
    { t:"ord", p:"Ordena las grandes etapas de una restauración completa:", o:["Evaluar y planear", "Documentar y desarmar", "Chasis", "Carrocería y óxido", "Pintura", "Mecánica, frenos y eléctrico", "Interiores y armado final", "Registro y seguro"], e:"Primero lo estructural, luego lo visible.", lec:"23.3" },
    { t:"om", p:"¿Qué tipo de óxido hace que una pickup sea un mal proyecto para principiantes?", o:["Óxido estructural en el chasis y los soportes", "Manchas superficiales en el cofre", "Cromo opaco", "Pintura descolorida"], c:0, e:"Repararlo es caro y exige soldadura experta.", lec:"23.2" }
  ],
  lecciones: [
    {
      id: "23.1", t: "Por qué las pickups clásicas", min: 30,
      d: "Chevrolet C10, Ford F-100, Dodge D100, Datsun 620 y Toyota Hilux de primeras generaciones: mecánica sencilla, refacciones y comunidad.",
      preg: "Hay miles de clásicos posibles. ¿Por qué tantos aficionados empiezan con una pickup vieja?",
      obj: ["Explicar por qué las pickups clásicas son buenos proyectos.", "Conocer los modelos más comunes y sus rasgos.", "Valorar la comunidad y las refacciones disponibles."],
      txt: `Las pickups de los años 60, 70 y 80 son de los proyectos de restauración más populares en América. Hay buenas razones.

## Por qué son buenos proyectos
- **Mecánica sencilla:** motores de carburador, encendido por platinos o electrónico simple, sin computadoras. Casi todo se puede entender y reparar con herramienta básica (lecciones [5.2](#/leccion/5.2) y [6.2](#/leccion/6.2)).
- **Chasis de escalera** separado de la carrocería (lección [1.2](#/leccion/1.2)): la cabina y la caja se desmontan para trabajar el chasis y el óxido por partes.
- **Mucho espacio** en el compartimento del motor: se trabaja cómodo.
- **Refacciones:** se fabricaron por millones; hay piezas nuevas de reproducción, usadas y de desarme, y catálogos completos para los modelos más populares.
- **Comunidad:** clubes, foros, grupos y exposiciones donde se comparte información, piezas y experiencia.
- **Utilidad:** una pickup restaurada sigue siendo útil para cargar y trabajar, además de bonita.
- **Valor:** las buenas restauraciones mantienen o aumentan su valor (aunque una restauración **rara vez** se recupera completa en la venta: se hace por gusto).

## Modelos comunes (generaciones clásicas)
| Modelo | Rasgos típicos | Puntos de óxido típicos |
|---|---|---|
| **Chevrolet C10** (1960–1987, varias generaciones) | Motores de 6 cilindros en línea y V8 de bloque pequeño; enorme oferta de piezas de reproducción | Pisos de la cabina, bases de los postes, salpicaderas traseras de la cabina, piso de la caja |
| **Ford F-100** (1953–1983) | 6 en línea y V8; suspensión delantera de doble viga en algunas generaciones | Bases de los postes, pisos, salpicaderas, bordes de puertas |
| **Dodge D100** (1961–1993 aprox.) | Motores de 6 en línea «inclinado» y V8; robustas | Pisos, umbrales, guardafangos traseros |
| **Datsun 620** (1972–1979) | Compacta, motor de 4 cilindros, ligera | Pisos, bordes de la caja, soportes de la cabina |
| **Toyota Hilux** de primeras generaciones (1968–1983) | Compacta, motor de 4 cilindros muy durable | Caja, pisos, marco del parabrisas |

Las fechas y versiones varían según el país (muchas se ensamblaron localmente con cambios). Investiga la **historia del modelo en tu país**: motores, cajas y acabados pueden ser distintos a los de otros mercados.

## Expectativas honestas
Una pickup clásica **no** tiene la seguridad de un carro moderno: sin bolsas de aire, sin ABS, a menudo con frenos de tambor y estructura sin zonas de deformación. Por eso muchas restauraciones incluyen **mejoras de seguridad** (lección [23.10](#/leccion/23.10)). Y una restauración completa lleva **mucho tiempo**: meses o años de fines de semana.`,
      asi: `Elige uno de los cinco modelos y busca su historia en tu país: qué años se vendieron, con qué motores y cuántos clubes o grupos de aficionados hay cerca de ti. Anota dónde conseguirías piezas.`,
      ej: `**La primera pickup de Mariano.** Mariano quería un deportivo clásico, pero las piezas eran escasas y caras. Un amigo del club le recomienda una C10 de los 70: hay catálogos completos, piezas de reproducción para casi todo y muchos mecánicos que conocen su motor. En el club encuentra a dos personas que ya restauraron una y le prestan herramientas especiales. Empieza su proyecto con información, piezas y ayuda.`,
      prac: { s:"v", t:"Investiga un modelo de pickup clásica", tiempo:"30 min", h:"Internet, foros y grupos de aficionados.", pasos:["Elige un modelo y una generación.", "Anota sus motores, cajas y años en tu país.", "Busca sus puntos de óxido típicos.", "Busca un catálogo de piezas y un club o grupo local."], obs:"Tienes una ficha del modelo con motores, óxido típico, piezas y comunidad." },
      mitos: ["«Una restauración siempre se recupera al vender.» Rara vez: se hace por gusto.", "«Una pickup clásica es tan segura como una moderna.» No tiene sus sistemas de seguridad.", "«Todas las C10 o F-100 son iguales.» Cambian mucho por generación y país."],
      taller: `Antes de comprar, busca en tu zona talleres especializados en clásicos, tapiceros y hojalateros con experiencia: te ayudarán en las etapas que no puedas hacer tú.`,
      res: ["Mecánica sencilla, chasis separado y espacio para trabajar.", "Muchas refacciones y una gran comunidad.", "C10, F-100, D100, Datsun 620 y Hilux son modelos comunes.", "Investiga la versión de tu país.", "Expectativas honestas de seguridad, tiempo y valor."],
      q: [
        { t:"om", p:"¿Por qué el chasis de escalera facilita una restauración?", o:["La cabina y la caja se desmontan para trabajar por partes", "Porque no se oxida", "Porque es de aluminio", "No la facilita"], c:0, e:"Permite tratar el chasis por separado." },
        { t:"vf", p:"Una restauración completa suele recuperarse con creces al vender.", c:false, e:"Rara vez se recupera completa." },
        { t:"om", p:"¿Qué ventaja tienen los modelos muy populares?", o:["Abundancia de refacciones y comunidad", "Son más rápidos", "No se oxidan", "Son eléctricos"], c:0, e:"Hay catálogos completos." },
        { t:"om", p:"¿Qué le falta a una pickup clásica frente a una moderna?", o:["Sistemas de seguridad como bolsas de aire y ABS", "Motor", "Ruedas", "Volante"], c:0, e:"Por eso se suelen mejorar los frenos." },
        { t:"om", p:"¿Por qué investigar la versión de tu país?", o:["Motores y acabados pueden ser distintos", "No hace falta", "Por estética", "Porque son iguales"], c:0, e:"Muchas se ensamblaron localmente." }
      ]
    },
    {
      id: "23.2", t: "Elegir el proyecto", min: 40,
      d: "Óxido estructural contra cosmético, chasis torcido, documentos en regla, número de motor, piezas faltantes; «lo barato sale caro».",
      preg: "La pickup más barata del anuncio puede ser la restauración más cara del mundo. ¿Cómo eliges bien el punto de partida?",
      obj: ["Evaluar el óxido y la estructura de una pickup clásica.", "Revisar documentos, números y piezas faltantes.", "Elegir el proyecto más conveniente para tu presupuesto."],
      txt: `## La regla de oro
**Compra la mejor pickup que puedas pagar.** Reparar óxido, conseguir piezas faltantes y arreglar trabajos mal hechos cuesta mucho más que la diferencia de precio entre una pickup «barata» y una en buen estado. Usa la [ficha de 60 puntos](#/listas/pickup).

## Óxido: cosmético o estructural
- **Cosmético o superficial:** manchas de óxido sobre la pintura, pequeñas burbujas en paneles exteriores. Se lija y trata.
- **Penetrante:** agujeros en pisos, salpicaderas, bordes de puertas, piso de la caja. Se reparan con **paneles de reemplazo** (lección [23.6](#/leccion/23.6)); es trabajo, pero existen piezas para modelos populares.
- **Estructural:** óxido que debilita el **chasis**, los **soportes** de la cabina, los postes, los travesaños o los puntos de anclaje de la suspensión. Es caro y requiere soldadura experta. Para un primer proyecto, es motivo para **descartar**.
Revisa con lámpara y un **destornillador** (presiona con cuidado: si atraviesa la lámina, hay óxido profundo) y un **imán** para detectar masilla.

## Chasis
- **Recto:** mide las diagonales del chasis (de un punto delantero de un lado a uno trasero del otro, y al revés): deben ser **iguales**. Diferencias indican un chasis **torcido** por un choque.
- Sin grietas ni soldaduras improvisadas, sobre todo cerca de los soportes de la suspensión y la dirección.
- Separaciones de puertas, cofre y caja parejas.

## Documentos
- **Factura o título** y la cadena de propiedad (lección [21.3](#/leccion/21.3)); en clásicos a veces hay papeles antiguos o incompletos: averigua **antes** cómo se regularizan en tu país, porque algunos casos son muy difíciles.
- **VIN o número de serie** en la placa de la cabina o del chasis, coincidente con los papeles.
- **Número de motor:** si quieres una restauración **original**, conviene que el motor sea el de fábrica (número coincidente, «matching numbers»). En un restomod importa menos.

## Piezas
- **Completa** vale mucho más que «le faltan cositas». Molduras, emblemas, cristales, tablero, piezas del interior y cromados de algunos modelos son **difíciles** o caros de conseguir.
- Pregunta qué piezas **vienen aparte** en cajas.

## Mecánica
- ¿El motor **gira** a mano? ¿Arranca? ¿Tiene compresión? Un motor trabado puede salvarse o no.
- Fugas, humo, ruidos (lección [21.5](#/leccion/21.5)).
- Caja, diferencial, frenos y dirección: aunque se vayan a reconstruir, su estado cambia el presupuesto.

## Dónde buscar
Clubes, foros, grupos de aficionados, subastas de clásicos y conocidos. Las pickups que estuvieron en **clima seco** suelen tener mucho menos óxido.`,
      asi: `Busca tres anuncios de una misma pickup clásica a precios distintos. Con las fotos y la [ficha de 60 puntos](#/listas/pickup), estima en cuál hay óxido estructural, cuál está más completa y cuál conviene más para tu presupuesto.`,
      ej: `**La barata y la buena.** Julián tiene dos opciones: una F-100 muy barata, completa en apariencia pero con el piso de la cabina y los soportes podridos, y otra al doble de precio, con piso sano, papeles en regla y motor que arranca. Con la calculadora C15, la barata necesitaría tanto trabajo de lámina y soldadura que costaría más del triple que la diferencia. Compra la buena y empieza con un proyecto que sí puede terminar.`,
      prac: { s:"v", t:"Evalúa una pickup con la ficha de 60 puntos", tiempo:"45 min", h:"La [ficha de 60 puntos](#/listas/pickup), lámpara, destornillador, imán envuelto en trapo, cinta métrica.", seg:"No te metas bajo la pickup si no está sobre torres o rampas. Presiona el óxido con cuidado.", pasos:["Revisa documentos, VIN y número de motor.", "Busca óxido en los puntos típicos y clasifícalo.", "Mide las diagonales del chasis si es posible.", "Revisa si está completa y anota las piezas faltantes.", "Revisa motor, caja, frenos y dirección.", "Decide si es un buen proyecto para ti."], obs:"Completaste la ficha y tienes una decisión justificada.", alt:"Evalúa una pickup con fotos de un anuncio." },
      mitos: ["«La más barata es el mejor negocio.» La reparación del óxido cuesta mucho más.", "«El óxido se arregla con masilla.» La masilla esconde, no repara.", "«Los papeles se arreglan después.» En clásicos puede ser muy difícil."],
      taller: `Lleva a un hojalatero o restaurador con experiencia a ver la pickup antes de comprarla: en una hora puede decirte si el óxido es estructural.`,
      res: ["Compra la mejor pickup que puedas pagar.", "Distingue óxido cosmético, penetrante y estructural.", "Mide las diagonales del chasis.", "Revisa documentos, VIN y número de motor.", "Completa vale más que barata."],
      q: [
        { t:"om", p:"¿Qué óxido es motivo para descartar un primer proyecto?", o:["Estructural en chasis y soportes", "Manchas superficiales", "Cromo opaco", "Pintura descolorida"], c:0, e:"Requiere soldadura experta." },
        { t:"om", p:"¿Cómo detectas un chasis torcido?", o:["Midiendo sus diagonales", "Por el color", "Por el sonido", "No se puede"], c:0, e:"Deben ser iguales." },
        { t:"vf", p:"Una pickup completa suele valer más que una barata con muchas piezas faltantes.", c:true, e:"Algunas piezas son difíciles de conseguir." },
        { t:"om", p:"¿Qué significa «números coincidentes»?", o:["Que el motor es el original de fábrica", "Que tiene placas nuevas", "Que es de un solo dueño", "Que es nueva"], c:0, e:"Importa en una restauración original." },
        { t:"om", p:"¿Dónde suelen tener menos óxido las pickups?", o:["En climas secos", "En la playa", "En zonas con sal", "En climas húmedos"], c:0, e:"La humedad y la sal aceleran el óxido." }
      ]
    },
    {
      id: "23.3", t: "Planear la restauración", min: 40,
      d: "Original, restomod o pro-touring; presupuesto realista (+30 % de imprevistos), tiempos, espacio y herramientas.",
      preg: "Muchas restauraciones se quedan a medias, desarmadas en una cochera por años. ¿Qué hace que un proyecto se termine?",
      obj: ["Elegir el estilo de la restauración.", "Hacer un presupuesto y un calendario realistas.", "Preparar el espacio y las herramientas."],
      txt: `## Elige el estilo
- **Original (de concurso):** la pickup como salió de fábrica, con piezas originales o reproducciones fieles, colores y acabados correctos. Máximo valor para coleccionistas; exige investigación y piezas caras.
- **Restomod:** apariencia clásica con mejoras modernas: frenos de disco, dirección asistida, encendido electrónico, A/C, mejor suspensión, a veces inyección (lección [22.1](#/leccion/22.1)). Más cómoda y segura para usar a diario.
- **Pro-touring:** más radical: motor moderno potente, suspensión y frenos de alto desempeño, llantas grandes. Una pickup que se maneja como un carro moderno deportivo. La más cara.
- **Pickup de trabajo:** mecánica confiable, carrocería sana, pintura sencilla. La más barata.
El estilo decide las piezas, el presupuesto y el valor final. **Decídelo antes de desarmar.**

## Restauración por etapas o completa
- **Completa (desarmar todo):** el mejor resultado, pero la pickup queda **inmóvil** meses o años; el riesgo de abandono es alto.
- **Por etapas, manteniéndola funcionando:** primero mecánica y seguridad (frenos, dirección, eléctrico), luego interior, luego carrocería y pintura. Puedes **disfrutarla** mientras avanzas y la motivación se mantiene.
Para un primer proyecto, la restauración **por etapas** suele ser más sensata.

## Presupuesto realista
Usa la [calculadora C15](#/calculadora/C15) por sistema: carrocería y óxido, pintura, motor, transmisión, frenos y suspensión, eléctrico, interior, cromados y detalles, llantas, trámites. Para cada uno: piezas, mano de obra (si no la haces tú), herramientas y consumibles (lijas, solventes, discos, tornillería).
Suma un **30 % de imprevistos** como mínimo: tornillos rotos, piezas que no ajustan, óxido escondido que aparece al desarmar, piezas mal reproducidas. La pintura y la lámina suelen ser las partidas más grandes.

## Tiempo
Calcula las horas por etapa y cuántas horas **reales** tienes por semana. Muchos proyectos tardan **2–4 veces** lo planeado. Un calendario con metas pequeñas («este mes: frenos») mantiene la motivación.

## Espacio
- Una cochera con espacio para la pickup **y** para las piezas desmontadas (una cabina, una caja, cofre, puertas ocupan mucho).
- **Ventilación** para pintar, soldar y usar solventes; buena **iluminación**; contactos eléctricos.
- Piso firme y plano para **torres** (lección [17.2](#/leccion/17.2)).
- Estantes y cajas para organizar.
- Respeta a los vecinos y los reglamentos (ruido, pintura).

## Herramientas
Básicas (lección [17.1](#/leccion/17.1)) más: **torres** y gato de piso, **torquímetro**, juego de dados completo (en pulgadas para muchas pickups americanas), extractores, esmeril angular, **compresor**, multímetro, y equipo de **protección** (lentes, guantes, mascarilla con filtros, careta de soldar). Algunas herramientas caras (soldadora, pistola de pintura, grúa de motor) pueden **rentarse** o pedirse prestadas en el club.`,
      asi: `Para la pickup que investigaste, decide el estilo y escribe por qué. Luego haz una lista de las etapas de restauración que harías, en orden, y estima cuántas horas reales por semana podrías dedicarle.`,
      ej: `**Dos maneras de empezar.** Fernando desarma su Hilux por completo el primer fin de semana: tres años después, las piezas siguen en cajas y la cabina en el patio. Patricia, con una Datsun 620, hace un plan por etapas: primero frenos y eléctrico (y la usa los fines de semana), luego el interior, luego la carrocería por secciones. Tarda tanto como Fernando, pero la disfruta todo el tiempo y la termina.`,
      prac: { s:"v", t:"Haz un plan de restauración con presupuesto", tiempo:"45 min", h:"La [calculadora C15](#/calculadora/C15), precios de referencia, libreta.", pasos:["Elige el estilo de restauración.", "Decide si será completa o por etapas.", "Presupuesta cada sistema con la calculadora C15 y suma un 30 % de imprevistos.", "Haz un calendario con metas mensuales.", "Lista el espacio y las herramientas que necesitas."], obs:"Tienes un plan con estilo, presupuesto por etapas y calendario.", calc:"C15" },
      mitos: ["«Lo planeo sobre la marcha.» Es la receta para un proyecto abandonado.", "«Imprevistos del 5 % son suficientes.» En restauraciones, el 30 % es lo mínimo.", "«Desarmar todo es más rápido.» Aumenta el riesgo de abandono."],
      taller: `Cotiza con un hojalatero y un pintor desde el principio: son las partidas más grandes. Decide qué harás tú y qué encargarás.`,
      res: ["Elige el estilo: original, restomod, pro-touring o de trabajo.", "Para un primer proyecto, la restauración por etapas suele ser más sensata.", "Presupuesta por sistema con la calculadora C15 y suma al menos 30 %.", "Calcula horas reales y metas pequeñas.", "Prepara espacio, ventilación, torres y herramientas."],
      q: [
        { t:"om", p:"¿Qué estilo conserva la apariencia clásica con frenos y dirección modernos?", o:["Restomod", "Original de concurso", "Ninguno", "Pickup de trabajo siempre"], c:0, e:"Más cómodo y seguro." },
        { t:"om", p:"¿Cuánto de imprevistos conviene sumar a una restauración?", o:["Al menos 30 %", "5 %", "0 %", "1 %"], c:0, e:"Siempre aparecen sorpresas." },
        { t:"vf", p:"La restauración por etapas permite usar la pickup mientras avanzas.", c:true, e:"Y mantiene la motivación." },
        { t:"om", p:"¿Cuándo decides el estilo de la restauración?", o:["Antes de desarmar", "Al final", "Al pintar", "Nunca"], c:0, e:"Define piezas y presupuesto." },
        { t:"om", p:"¿Qué partidas suelen ser las más grandes?", o:["Lámina y pintura", "Tapones de las válvulas", "Emblemas", "Tapetes"], c:0, e:"Cotízalas desde el principio." }
      ]
    },
    {
      id: "23.4", t: "Documentar y desarmar", min: 35,
      d: "Fotos de todo, etiquetas, bolsas por sistema, inventario, tornillería.",
      preg: "Desarmar una pickup lleva unos días. Volver a armarla, si no documentaste, puede llevar años de adivinanzas.",
      obj: ["Documentar con fotos y notas antes y durante el desarmado.", "Etiquetar y organizar piezas y tornillería.", "Desarmar con seguridad y sin dañar piezas."],
      txt: `## Antes de quitar un solo tornillo
- **Fotografía todo** desde muchos ángulos: exterior, interior, compartimento del motor, debajo, detalles (cableado, mangueras, molduras, cómo pasan los cables por la lámina, etiquetas, códigos de pintura).
- Anota **números**: VIN, motor, caja, diferencial, códigos en placas de identificación.
- Mide **alturas** y separaciones de paneles (cofre, puertas): te servirán al ajustar después.
- Haz un **inventario** inicial: qué hay, qué falta, en qué estado está cada pieza.

## Durante el desarmado
- **Fotos antes de cada paso**: un conector, una manguera, cómo va una moldura, la posición de las calzas (lainas) de las bisagras y de los soportes. Una foto de más no estorba; una de menos cuesta horas.
- **Bolsas con cierre** y **etiquetas** para cada pieza y su tornillería: «puerta izquierda, bisagra superior, 3 tornillos y 2 lainas». Escribe con marcador permanente y guarda la bolsa con la pieza o en cajas por **sistema** (frenos, eléctrico, interior…).
- **Cinta de enmascarar** en cada extremo de cables y mangueras, con un número o nombre: «A1 – sensor de temperatura».
- **Tornillería:** no la mezcles; anota tamaño y rosca (muchas pickups americanas usan medidas en **pulgadas**). Guarda las piezas pequeñas en recipientes con compartimentos.
- Lleva un **registro** (cuaderno u hoja de cálculo) con lo que desmontaste, dónde está guardado y su estado.

## Desarmar con seguridad
- **Batería desconectada** (negativo primero).
- Vacía y recoge **fluidos** (aceite, refrigerante, gasolina) en recipientes cerrados para reciclaje (lección [17.6](#/leccion/17.6)). El **tanque de gasolina**, aunque vacío, conserva vapores explosivos 🔴: nada de chispas ni soldadura cerca.
- La pickup sobre **torres** (lección [17.2](#/leccion/17.2)), nunca sobre el gato o bloques.
- Piezas pesadas (cofre, puertas, cabina, motor) entre **dos o más personas** o con **grúa** de motor; la cabina se levanta con equipo adecuado y la ayuda de varios.
- **Tornillos oxidados:** aceite penetrante, paciencia, calor con cuidado (lejos de combustible) y la herramienta correcta. Un tornillo roto o una cabeza redondeada cuestan más que esperar.
- **Resortes** a presión (suspensión): 🔴 no desarmes un amortiguador con resorte o un resorte comprimido sin el compresor adecuado.
- **Asbesto:** algunas balatas y embragues antiguos pueden contenerlo: no los soples ni lijes; humedece, usa mascarilla y deséchalos correctamente.

## Organizar el espacio
Estantes por sistema, piezas grandes en un lugar seco y cubiertas, cristales y cromados **envueltos** y fuera de los pasillos. Lo que se pierde o se rompe en el almacenamiento es parte del costo.`,
      asi: `Diseña tu sistema de etiquetas: qué escribirás en cada bolsa, cómo nombrarás los cables y cómo organizarás las fotos (carpetas por sistema y fecha). Pruébalo desmontando y volviendo a montar una pieza pequeña de cualquier aparato o del carro.`,
      ej: `**Las lainas que nadie anotó.** Ramón desarma las puertas y el cofre de su D100 sin fotografiar las **lainas** (calzas metálicas) de las bisagras. Al armar, las puertas no cierran bien y las separaciones son desparejas. Pasa semanas ajustando por prueba y error. En su segundo proyecto, fotografía cada bisagra, guarda las lainas en bolsas etiquetadas por posición y el ajuste final le lleva una tarde.`,
      prac: { s:"v", t:"Diseña y prueba tu sistema de documentación", tiempo:"30 min", h:"Bolsas con cierre, marcador, cinta de enmascarar, teléfono, una pieza sencilla para desmontar.", seg:"Si practicas en el carro, desconecta la batería y elige una pieza sencilla, como una tapa interior.", pasos:["Crea carpetas de fotos por sistema.", "Fotografía la pieza antes de desmontarla.", "Desmonta, etiqueta cada tornillo y conector en bolsas.", "Anota en un registro dónde guardaste todo.", "Vuelve a montarla solo con tus fotos y etiquetas."], obs:"Pudiste volver a montar la pieza solo con tu documentación." },
      mitos: ["«Me voy a acordar de cómo iba.» Después de meses, nadie se acuerda.", "«La tornillería es toda igual.» Hay medidas, roscas y largos distintos.", "«Un tanque vacío no es peligroso.» Los vapores son explosivos."],
      taller: `Para levantar la cabina, desmontar el motor o manejar resortes comprimidos, pide ayuda a personas con experiencia y usa el equipo adecuado; si no lo tienes, encarga esas tareas.`,
      res: ["Fotografía todo antes y durante el desarmado.", "Etiqueta cada pieza, cable y tornillo en bolsas por sistema.", "Lleva un registro de lo desmontado y dónde está.", "Seguridad: batería desconectada, fluidos recogidos, torres y ayuda para lo pesado.", "Cuidado con tanques de gasolina, resortes comprimidos y asbesto."],
      q: [
        { t:"om", p:"¿Qué haces antes de quitar cada pieza?", o:["Fotografiarla y anotar cómo va", "Nada", "Pintarla", "Lijarla"], c:0, e:"Una foto de más no estorba." },
        { t:"om", p:"¿Por qué un tanque de gasolina vacío es peligroso?", o:["Conserva vapores explosivos", "Es pesado", "Se oxida", "No lo es"], c:0, e:"Nada de chispas ni soldadura cerca.", critica:true },
        { t:"vf", p:"Las lainas de las bisagras se deben guardar identificadas por posición.", c:true, e:"Definen el ajuste de puertas y cofre." },
        { t:"om", p:"¿Cómo marcas los cables al desconectarlos?", o:["Con cinta y un nombre o número en cada extremo", "No se marcan", "Con pintura", "Cortándolos"], c:0, e:"Así se reconectan sin adivinar." },
        { t:"om", p:"¿Qué haces con unas balatas antiguas que podrían tener asbesto?", o:["Humedecerlas, usar mascarilla y desecharlas correctamente", "Soplarlas con aire", "Lijarlas", "Tirarlas a la basura común sin protección"], c:0, e:"El polvo de asbesto es muy dañino." }
      ]
    },
    {
      id: "23.5", t: "El chasis", min: 40,
      d: "Inspección, limpieza con chorro de arena o químicos, tratamiento del óxido, pintura de chasis.",
      preg: "El chasis es la base de toda la pickup. ¿Cómo se deja sano y protegido para otros 50 años?",
      obj: ["Inspeccionar el chasis desnudo.", "Elegir un método de limpieza y tratamiento del óxido.", "Proteger el chasis con el recubrimiento adecuado."],
      txt: `Con la cabina y la caja fuera (o al menos con acceso completo), el chasis queda expuesto. Es el momento de dejarlo perfecto, porque después será muy difícil volver a alcanzarlo.

## Inspección
- **Medidas y diagonales** (lección [23.2](#/leccion/23.2)): compara con las medidas del manual de carrocería del modelo.
- **Grietas**, sobre todo cerca de los soportes de la suspensión, la caja de dirección, los soportes del motor y los travesaños.
- **Óxido** profundo y **adelgazamiento** de la lámina: golpea con un martillo pequeño; un sonido sordo o que la lámina ceda indica pérdida de material.
- **Soldaduras** improvisadas, perforaciones adicionales, refuerzos mal hechos de dueños anteriores.
- **Soportes** de la cabina y de la caja: los aislantes (gomas) suelen estar destruidos; se cambian todos.
- **Remaches** y tornillos de los travesaños.
Las grietas y el óxido estructural se reparan con **soldadura** por un profesional, siguiendo el diseño original (lección [23.6](#/leccion/23.6)).

## Limpieza: quitar grasa, pintura vieja y óxido
| Método | Ventajas | Desventajas |
|---|---|---|
| **Chorro abrasivo** (arena, granalla, vidrio) | Deja el metal desnudo y con buena textura para pintar; rápido en un taller | Requiere equipo profesional y cabina; el polvo es dañino (sílice): no se hace en casa sin protección |
| **Decapado químico** (inmersión) | Llega a todos los huecos, incluso dentro de los largueros | Hay que neutralizar bien; pocos talleres lo hacen; caro |
| **Mecánico** (cepillos de alambre en esmeril, discos de desbaste) | Barato, en casa | Lento, no llega a los huecos; **muy peligroso** sin careta, guantes y ropa adecuada (los alambres salen disparados) |
| **Electrólisis** (para piezas pequeñas) | Barata, quita el óxido sin dañar el metal | Lenta, solo piezas pequeñas, produce gases: lugar ventilado |

Antes de cualquier método, **desengrasa** el chasis.

## Tratar el óxido restante
- El metal desnudo se oxida en **horas** si hay humedad: aplica el primer recubrimiento **cuanto antes**.
- **Convertidores de óxido** (ácido fosfórico o tánico): transforman el óxido superficial restante en una capa estable; útiles en zonas donde no llegas a metal limpio.
- **Primario epóxico** sobre metal limpio: excelente adherencia y protección.

## Pintura y protección
- **Esmalte para chasis** o pintura de **poliuretano** sobre el primario: resistentes a golpes de piedras, químicos y humedad. El acabado original de muchas pickups era **negro semibrillante**.
- **Recubrimiento con polvo** (electrostático, horneado): muy durable, pero requiere desmontar todo y un horno grande.
- **Cera o protector de cavidades** dentro de los largueros (por los orificios), para evitar el óxido por dentro.
- **Antes** de montar, protege las roscas y superficies de apoyo.

## Seguridad 🔴
El polvo del chorro y de la pintura vieja (que puede tener **plomo**) es muy dañino: usa **mascarilla con filtros** adecuados, lentes, guantes y ropa protectora, y trabaja en un lugar ventilado. Mantén a niños y mascotas lejos.`,
      asi: `Busca las medidas de chasis del modelo que investigaste (en manuales de carrocería o en foros) y cotiza en tu zona el chorro abrasivo y la pintura de un chasis. Anota los costos en la calculadora C15.`,
      ej: `**El refuerzo escondido.** Al limpiar con chorro de arena el chasis de su C10, Sergio descubre que bajo una gruesa capa de pintura negra había un larguero **agrietado** cerca del soporte de la caja de dirección, «reparado» con una placa soldada encima. Un taller de chasis corta la zona dañada, la reemplaza con lámina del mismo espesor y la refuerza según el diseño original. Si hubiera pintado sobre la pintura vieja, la grieta habría seguido creciendo bajo su pickup nueva.`,
      prac: { s:"v", t:"Planea la limpieza y protección del chasis", tiempo:"30 min", h:"Información del modelo, cotizaciones, la [calculadora C15](#/calculadora/C15).", pasos:["Anota las medidas y diagonales del chasis del modelo.", "Elige el método de limpieza según tu presupuesto y espacio.", "Elige el sistema de protección (primario, pintura, cera de cavidades).", "Cotiza y anota los costos en la calculadora C15.", "Lista el equipo de protección que necesitarás."], obs:"Tienes un plan completo para el chasis con costos.", calc:"C15" },
      mitos: ["«Pintar encima del óxido lo detiene.» El óxido sigue creciendo debajo.", "«Cualquier soldadura sirve para una grieta del chasis.» Debe seguir el diseño y hacerla un profesional.", "«El polvo de la pintura vieja no es peligroso.» Puede tener plomo y sílice."],
      taller: `Las grietas, el óxido estructural y el enderezado del chasis deben repararlos talleres especializados. Encarga el chorro abrasivo a un taller con cabina.`,
      res: ["Inspecciona medidas, grietas, óxido y soldaduras improvisadas.", "Limpia con chorro, químicos, medios mecánicos o electrólisis.", "Protege el metal desnudo de inmediato con primario epóxico.", "Pinta con esmalte de chasis y protege las cavidades.", "Usa protección contra polvo, plomo y sílice."],
      q: [
        { t:"om", p:"¿Qué método llega al interior de los largueros?", o:["El decapado químico por inmersión", "El cepillo de alambre", "El trapo", "La lija a mano"], c:0, e:"Pero es caro y hay que neutralizar bien." },
        { t:"om", p:"¿Por qué hay que proteger el metal desnudo pronto?", o:["Se oxida en horas con humedad", "Porque se ve feo", "No hace falta", "Por el peso"], c:0, e:"Usa primario epóxico." },
        { t:"vf", p:"El polvo de la pintura vieja puede contener plomo.", c:true, e:"Usa mascarilla con filtros." },
        { t:"om", p:"¿Qué haces con los aislantes de goma de los soportes de la cabina?", o:["Cambiarlos todos", "Reutilizarlos siempre", "Quitarlos", "Pintarlos"], c:0, e:"Suelen estar destruidos." },
        { t:"om", p:"¿Para qué sirve la cera de cavidades?", o:["Evitar el óxido dentro de los largueros", "Dar brillo", "Pegar piezas", "Enfriar el motor"], c:0, e:"Se aplica por los orificios." }
      ]
    },
    {
      id: "23.6", t: "Carrocería y óxido", min: 45,
      d: "Reparar con paneles de reemplazo, láminas, soldadura MIG (introducción, con equipo de protección; 🔴 sin capacitación), alineación de puertas y cofre.",
      preg: "La lámina oxidada no se «tapa»: se corta y se reemplaza. ¿Cómo se hace una reparación que dure?",
      obj: ["Elegir entre reparar, reemplazar un panel o hacer un parche.", "Conocer los fundamentos de la soldadura MIG y su seguridad.", "Ajustar puertas, cofre y caja."],
      txt: `## La regla: cortar hasta metal sano
El óxido penetrante **no se cubre con masilla**: sigue creciendo por debajo y en pocos años aparece de nuevo. La reparación correcta es **cortar** toda la zona dañada hasta llegar a **metal sano** y reemplazarla.

## Tres caminos
1. **Panel de reemplazo completo** (salpicadera, puerta, piso de la cabina, piso de la caja): existen reproducciones para los modelos populares. Calidad variable: algunos ajustan perfecto, otros requieren mucho trabajo. Compara opiniones.
2. **Parches de reparación** (secciones de un panel: la parte baja de una puerta, la esquina de una salpicadera): se cortan y sueldan en la zona dañada.
3. **Lámina hecha a mano:** para zonas sin piezas disponibles; se corta, dobla y forma lámina del **mismo calibre** que la original. Requiere habilidad.

## La soldadura MIG (introducción)
La soldadura **MIG** (con alambre y gas protector) es la más usada en carrocería: un alambre sale continuamente por la pistola y se funde con un arco eléctrico, mientras un gas protege el baño de soldadura del aire.
- En lámina **delgada**, se suelda por **puntos** o tramos cortos alternados para no **calentar** demasiado el panel: el calor excesivo lo **deforma** (ondula) y es difícil de corregir.
- Las uniones a **tope** (borde con borde) quedan mejor que las traslapadas, que atrapan humedad.
- Después se **esmerila** el cordón con cuidado, sin adelgazar la lámina.
- Se protege por dentro y por fuera (primario, sellador de juntas, cera de cavidades).

### Seguridad 🔴
La soldadura produce **radiación ultravioleta** intensa (quema la piel y los ojos: «ojo de soldador»), **chispas**, **humos tóxicos** (sobre todo con metal galvanizado o pintado) y **calor**.
- **Careta** de soldar con filtro (automática), **guantes** de cuero, **ropa** de algodón o especial sin partes sintéticas, **mascarilla** para humos, botas.
- **Ventilación** y **extintor** a la mano; retira combustibles, solventes y trapos; nunca cerca del **tanque** o de líneas de combustible; desconecta la **batería** (y protege módulos electrónicos si los hay).
- Revisa que no haya brasas al terminar (las chispas pueden quedar latentes en aislantes).
- **Sin capacitación, no suelde partes estructurales.** Toma un **curso** de soldadura antes de empezar y practica mucho en lámina de desecho. La soldadura de chasis y estructura debe hacerla un profesional.

## Detalles finales de lámina
- **Golpes** pequeños: martillo y tas, o reparación sin pintura (en abolladuras suaves).
- **Masilla:** solo en capas **delgadas** (pocos milímetros) para emparejar imperfecciones sobre metal sano, nunca para rellenar agujeros.
- **Sellador** de juntas donde lo tenía de fábrica.

## Ajustar puertas, cofre y caja
Monta las piezas **antes** de pintar para ajustar:
- Separaciones **parejas** y alineadas con los paneles vecinos.
- Puertas que **cierran** sin forzar y quedan al ras.
- Se ajusta con las **bisagras** (tornillos con holgura), las **lainas** (lección [23.4](#/leccion/23.4)), los **topes** de goma y los **pestillos**.
- Los soportes de la cabina nuevos cambian la altura: ajusta con ellos instalados.
Ajustar después de pintar arriesga **rayar** la pintura nueva.`,
      asi: `Busca un curso de soldadura en tu ciudad (escuelas técnicas, centros de capacitación). Para el modelo que investigaste, busca qué paneles de reemplazo existen y qué opinan los aficionados de su calidad.`,
      ej: `**La masilla de cinco centímetros.** Una pickup recién pintada llega al taller de Elena porque la salpicadera trasera «se está burbujeando» a los dos años. Al lijar, encuentra **cinco centímetros** de masilla sobre una malla de alambre que tapaba un agujero de óxido. Elena corta la zona hasta el metal sano, suelda un parche de reparación por puntos alternados, aplica primario epóxico y una capa delgada de masilla para emparejar. Esa reparación sí durará.`,
      prac: { s:"r", t:"Soldadura MIG en carrocería (solo con capacitación)", tiempo:"Curso de varias sesiones", h:"Curso formal de soldadura, equipo de protección completo.", seg:"La soldadura produce radiación UV, chispas y humos tóxicos. Hazla solo después de un curso, con equipo de protección completo, ventilación y extintor, y nunca cerca del tanque o líneas de combustible.", obs:"Un instructor certifica tus soldaduras de práctica antes de que trabajes en tu pickup.", alt:"Encarga la reparación de óxido a un hojalatero y obsérvalo trabajar.", porque:"Soldar sin capacitación puede causar quemaduras graves, lesiones oculares, incendios y reparaciones débiles en zonas de seguridad." },
      mitos: ["«La masilla repara el óxido.» Solo lo esconde.", "«Soldar es fácil, lo aprendo en un video.» Hace falta práctica y capacitación.", "«Se ajustan las puertas después de pintar.» Se arriesga a rayar la pintura."],
      taller: `Las reparaciones estructurales y las grandes áreas de lámina son trabajo de un hojalatero con experiencia. Pide ver trabajos anteriores y que te muestren la lámina antes de aplicar masilla.`,
      res: ["Corta el óxido hasta metal sano y reemplázalo.", "Panel completo, parche o lámina hecha a mano, del mismo calibre.", "MIG por puntos alternados para no deformar la lámina.", "Soldar exige curso, careta, guantes, ventilación y extintor.", "Ajusta puertas y cofre antes de pintar."],
      q: [
        { t:"om", p:"¿Cuál es la reparación correcta de un agujero de óxido?", o:["Cortar hasta metal sano y soldar lámina nueva", "Rellenarlo con masilla", "Taparlo con cinta", "Pintar encima"], c:0, e:"La masilla solo esconde." },
        { t:"om", p:"¿Por qué se suelda la lámina delgada por puntos alternados?", o:["Para no calentarla demasiado y deformarla", "Para gastar menos gas", "Por rapidez", "No importa"], c:0, e:"El calor ondula el panel." },
        { t:"vf", p:"La soldadura produce radiación ultravioleta que puede quemar los ojos.", c:true, e:"Usa careta con filtro.", critica:true },
        { t:"om", p:"¿Cuándo se ajustan puertas y cofre?", o:["Antes de pintar", "Después de pintar", "Nunca", "Al vender"], c:0, e:"Para no rayar la pintura." },
        { t:"om", p:"¿Para qué se usa la masilla correctamente?", o:["Capas delgadas para emparejar sobre metal sano", "Rellenar agujeros", "Pegar paneles", "Reemplazar soldadura"], c:0, e:"Pocos milímetros." }
      ]
    },
    {
      id: "23.7", t: "Pintura", min: 45,
      d: "Preparación, lijado, primario, fondeo, color, transparente; pintar en casa o en taller; seguridad con solventes (mascarilla con filtro).",
      preg: "El 80 % de una buena pintura es preparación. ¿Qué pasa antes de que salga el color de la pistola?",
      obj: ["Conocer las capas de un sistema de pintura.", "Entender la importancia de la preparación.", "Decidir entre pintar en casa o en un taller, con seguridad."],
      txt: `## Las capas
Un sistema de pintura automotriz moderno tiene varias capas, cada una con su función:
1. **Metal limpio** (desengrasado, sin óxido).
2. **Primario epóxico** (o de grabado ácido): adherencia y protección contra la corrosión.
3. **Masilla** (solo donde haga falta, en capas delgadas).
4. **Fondo o primario de relleno** («fondeo»): una capa gruesa que se **lija** para dejar la superficie perfectamente plana. Se suele aplicar una **guía** (una capa de otro color muy ligera) para ver al lijar dónde quedan bajos.
5. **Sellador** (opcional): uniformiza el color de fondo y la absorción.
6. **Color** (base): da el color. En sistemas bicapa, la base es mate y se cubre con transparente.
7. **Transparente** (barniz): brillo y protección contra rayos UV y químicos.
Las pintoras antiguas usaban **monocapa** (color y brillo en una sola capa); muchas restauraciones originales lo replican.

## Preparación: donde se gana o se pierde
- **Lijado progresivo:** de granos gruesos (para formar y quitar) a finos (para dejar la textura adecuada para la siguiente capa). Usa **tacos** de lijar largos en superficies planas para no hacer ondas.
- **Limpieza** entre capas con desengrasante adecuado y paño atrapapolvo.
- **Enmascarado** cuidadoso de lo que no se pinta.
- **Tiempos** de secado y de repintado de cada producto: respétalos según la ficha técnica.
- **Compatibilidad:** usa productos del **mismo sistema** (marca y línea); mezclar marcas puede causar arrugas, falta de adherencia o reacciones.

## Pintar en casa o en un taller
- **En casa:** posible en piezas pequeñas o con experiencia, pero el **polvo**, los **insectos**, la **temperatura** y la **humedad** afectan el resultado, y la seguridad es un reto. Necesitas compresor de buen caudal, **filtros** de agua y aceite, pistola de buena calidad y un área cerrada y ventilada.
- **En una cabina de pintura** (taller): controla el polvo, la ventilación, la temperatura y el horneado. El resultado es mucho mejor.
Una opción intermedia: hacer tú la preparación (lijado, desarmado) y que el taller aplique primarios, color y transparente.

## Color y código
Busca el **código de color** original en la placa de identificación o en catálogos del modelo y año. Las pinturas de entonces tenían tonos que hoy se igualan por fórmula o por medición con espectrofotómetro.

## Seguridad 🔴
Los **isocianatos** de los primarios y transparentes de poliuretano (2K) son **muy peligrosos** para los pulmones: pueden causar asma permanente con una sola exposición fuerte. Los **solventes** son inflamables y tóxicos.
- **Mascarilla** de cara completa con **filtros para vapores orgánicos y partículas** como mínimo; para productos con isocianatos, lo recomendado es un **equipo de aire suministrado**.
- **Overol**, guantes de nitrilo, protección de ojos.
- Ventilación con **extracción**, sin flamas ni chispas, extintor a la mano.
- Restos de pintura, solventes y trapos: residuos peligrosos (lección [17.6](#/leccion/17.6)).
Si no tienes el equipo, **no pintes con productos 2K**: encarga la aplicación.

## Después de pintar
Espera el **curado** completo antes de pulir o encerar (días o semanas según el producto). El **pulido** corrige pequeñas imperfecciones (polvo, piel de naranja).`,
      asi: `Busca el código de color de la pickup que te interesa y cómo se vería en un catálogo de pinturas. Cotiza la pintura completa en dos talleres y la opción de que tú hagas la preparación.`,
      ej: `**La pintura que se arrugó.** Para ahorrar, Gustavo usa un primario de una marca, un fondo de otra y una pintura de una tercera, y pinta sin respetar los tiempos de secado. A las pocas horas, la pintura se **arruga** en varias zonas: los solventes reaccionaron con las capas de abajo. Tiene que lijar todo hasta el primario. En el segundo intento usa un solo sistema, respeta las fichas técnicas y el resultado es excelente.`,
      prac: { s:"r", t:"Pintura con productos de dos componentes (solo en taller o con equipo profesional)", tiempo:"Curso o trabajo en taller", h:"Cabina de pintura, equipo de aire suministrado, overol, guantes.", seg:"Los isocianatos de los productos 2K pueden causar asma permanente. Solo con equipo de protección respiratoria adecuado, ventilación con extracción y capacitación.", obs:"El trabajo lo hace o supervisa un pintor capacitado con el equipo correcto.", alt:"Haz tú la preparación (lijado y desarmado) y encarga la aplicación a un taller con cabina; o practica con aerosoles de un componente en piezas pequeñas al aire libre con mascarilla.", porque:"Los productos de pintura automotriz modernos son muy tóxicos y algunos causan daños pulmonares permanentes." },
      mitos: ["«La pintura cubre los defectos.» Los resalta.", "«Cualquier mascarilla de polvo sirve para pintar.» Hace falta protección contra vapores e isocianatos.", "«Se pueden mezclar marcas sin problema.» Pueden reaccionar entre sí."],
      taller: `Elige un taller con cabina de pintura, que te muestre trabajos terminados, te explique el sistema que usará y te dé garantía. Pide ver la lámina preparada antes de pintar.`,
      res: ["Capas: primario epóxico, masilla, fondo, sellador, color y transparente.", "La preparación (lijado, limpieza, enmascarado) es la mayor parte del resultado.", "Usa un solo sistema de productos y respeta los tiempos.", "La cabina de un taller da el mejor resultado.", "Los isocianatos son muy peligrosos: protección respiratoria adecuada o encárgalo."],
      q: [
        { t:"om", p:"¿Qué capa da adherencia y protección contra la corrosión sobre el metal?", o:["Primario epóxico", "Transparente", "Color", "Cera"], c:0, e:"Va directo sobre el metal limpio." },
        { t:"om", p:"¿Por qué no conviene mezclar productos de distintas marcas?", o:["Pueden reaccionar y arrugarse", "Porque son caros", "No hay problema", "Por el color"], c:0, e:"Usa un solo sistema." },
        { t:"vf", p:"Los isocianatos de los productos 2K pueden causar asma permanente.", c:true, e:"Hace falta protección respiratoria adecuada.", critica:true },
        { t:"om", p:"¿Para qué sirve la «guía» al lijar el fondo?", o:["Ver los bajos de la superficie", "Dar color final", "Proteger del sol", "Pegar la masilla"], c:0, e:"Lo que queda con guía está bajo." },
        { t:"om", p:"¿Cuándo se pule la pintura nueva?", o:["Después del curado completo", "Inmediatamente", "Antes de pintar", "Nunca"], c:0, e:"Según la ficha técnica." }
      ]
    },
    {
      id: "23.8", t: "El motor: reconstruir o cambiar", min: 45,
      d: "Reconstrucción (rectificado, anillos, metales), cambio de motor y su papelería; ejemplos típicos en pickups.",
      preg: "El motor original está cansado. ¿Lo reconstruyes, lo cambias por otro igual o pones uno moderno?",
      obj: ["Diagnosticar el estado de un motor clásico.", "Entender qué incluye una reconstrucción.", "Evaluar un cambio de motor y su legalidad."],
      txt: `## Diagnosticar primero
Antes de decidir, mide el estado del motor:
- **Prueba de compresión** en todos los cilindros (y de **fugas** si hay dudas): valores bajos o muy distintos entre cilindros indican anillos, válvulas o junta de cabeza (lección [19.5](#/leccion/19.5)).
- **Presión de aceite** con un manómetro mecánico.
- **Humo**, consumo de aceite, ruidos de metales.
- Si el motor está **trabado**, aceite penetrante en los cilindros durante días y girarlo con suavidad; no lo fuerces.

## Reconstruir (rectificar)
Una reconstrucción completa en un taller de **rectificación** suele incluir:
- **Desarmar** y lavar (horno o químicos); revisar grietas en el bloque y la cabeza.
- **Rectificar** los cilindros (agrandarlos a una medida mayor) y usar **pistones** y **anillos** de esa sobremedida, o encamisarlos.
- **Rectificar el cigüeñal** y poner **metales** (cojinetes) de la medida correspondiente.
- **Cabeza:** asentar o cambiar **válvulas**, guías y sellos; cepillar la superficie si está deformada.
- Cambiar **árbol de levas** y levantaválvulas (o al menos revisarlos), **cadena o engranes** de tiempo, **bomba de aceite** y **bomba de agua**.
- Juntas y retenes nuevos, balanceo.
Después, un **asentamiento** cuidadoso (rodaje) según el taller: primeros kilómetros sin cargas extremas ni rpm altas sostenidas, y un cambio de aceite temprano.
**Aceite** con suficiente **zinc** (ZDDP) para motores con levantaválvulas planos de esa época: los aceites modernos tienen menos, y el árbol de levas puede desgastarse. Usa aceites para clásicos o aditivos recomendados.

## Cambiar de motor
- **Por otro igual o de la misma familia:** a menudo lo más sencillo: mismos soportes, transmisión y conexiones.
- **Por uno moderno con inyección** (un cambio popular en pickups: V8 modernos de inyección en C10 y F-100, 4 cilindros más recientes en compactas): más potencia, confiabilidad y menor consumo, pero requiere **soportes**, **ECU** y arnés, **bomba de combustible** de alta presión, **radiador**, transmisión compatible, cardán y frenos acordes a la potencia. Es un proyecto grande: cotízalo completo.
- **Eléctrico:** existen conversiones a motor eléctrico; son caras y requieren especialistas en alto voltaje (🔴).

## Papeles
En muchos países, el **número de motor** está en los documentos. Cambiar de motor puede requerir un **trámite** de registro, una factura del motor nuevo (para demostrar su origen legal) y, en algunos lugares, una inspección. Infórmate **antes**. Un motor sin factura puede ser robado.

## Qué conviene
- Para una restauración **original**: reconstruir el motor original (números coincidentes).
- Para un **restomod** de uso diario: reconstruir con mejoras moderadas o un cambio a un motor moderno bien documentado.
- Para presupuesto limitado: un motor usado de la misma familia en buen estado, revisado.
Calcula la potencia de cada opción con la [calculadora C3](#/calculadora/C3) y el costo con la [calculadora C15](#/calculadora/C15).`,
      asi: `Para el modelo que investigaste, busca qué motores tuvo de fábrica y cuáles son los cambios de motor más comunes entre los aficionados. Pregunta en un taller de rectificación cuánto cuesta reconstruir uno de esos motores.`,
      ej: `**El árbol de levas destruido.** Después de reconstruir el motor V8 de su pickup, Rafael usa un aceite moderno de baja viscosidad sin suficiente zinc. A los 800 km el motor empieza a fallar: los lóbulos del árbol de levas se desgastaron por completo. El taller le explica que los motores con levantaválvulas planos de esa época necesitan aceite con zinc y un asentamiento cuidadoso del árbol. Repite la reparación y usa aceite para clásicos.`,
      prac: { s:"a", t:"Haz una prueba de compresión", tiempo:"1 hora", h:"Compresómetro, dado de bujías, matraca, extensión, libreta, manual.", seg:"Motor tibio, encendido desactivado (desconecta la bobina o los fusibles de inyección) para evitar chispas y combustible; batería cargada; lentes.", pasos:["Calienta un poco el motor y apágalo.", "Desactiva el encendido y la inyección.", "Quita todas las bujías anotando su cilindro.", "Atornilla el compresómetro en el cilindro 1 y da marcha con el acelerador a fondo 4–6 compresiones.", "Anota la lectura y repite en cada cilindro.", "Compara los valores: diferencias de más del 10–15 % indican un problema."], obs:"Tienes la compresión de cada cilindro y sabes si son parejas.", residuos:"Ninguno.", alt:"Pide al taller que haga la prueba y te explique los resultados." },
      mitos: ["«Un motor viejo siempre hay que cambiarlo.» Muchos se reconstruyen muy bien.", "«Cualquier aceite moderno sirve para un clásico.» Los de levantaválvulas planos necesitan zinc.", "«Cambiar de motor es solo atornillarlo.» Requiere muchos cambios y papeles."],
      taller: `La reconstrucción se hace en un taller de rectificación con experiencia en el motor. Un cambio de motor moderno, en un taller especializado que entregue el proyecto completo y documentado.`,
      res: ["Diagnostica con compresión, presión de aceite, humo y ruidos.", "La reconstrucción rectifica cilindros, cigüeñal y cabeza con piezas nuevas.", "Usa aceite con zinc en motores de levantaválvulas planos.", "Un cambio de motor moderno es un proyecto grande con muchos cambios de apoyo.", "Revisa los trámites del número de motor y exige factura."],
      q: [
        { t:"om", p:"¿Qué prueba indica el estado de anillos y válvulas?", o:["La prueba de compresión", "La presión de llantas", "El color de la pintura", "El voltaje de la batería"], c:0, e:"Y la de fugas si hay dudas." },
        { t:"om", p:"¿Por qué usar aceite con zinc en un motor clásico de levantaválvulas planos?", o:["Para proteger el árbol de levas", "Para dar color", "Para enfriar", "No hace falta"], c:0, e:"Los aceites modernos tienen menos." },
        { t:"vf", p:"Cambiar de motor puede requerir un trámite de registro y la factura del motor.", c:true, e:"Un motor sin factura puede ser robado." },
        { t:"om", p:"¿Qué incluye rectificar los cilindros?", o:["Agrandarlos y usar pistones y anillos de sobremedida", "Pintarlos", "Cerrarlos", "Cambiar el radiador"], c:0, e:"O encamisarlos." },
        { t:"om", p:"Para una restauración original, ¿qué conviene?", o:["Reconstruir el motor original", "Poner un motor eléctrico", "Cambiar a cualquier motor", "Quitar el motor"], c:0, e:"Números coincidentes." }
      ]
    },
    {
      id: "23.9", t: "Carburador, encendido y parte eléctrica", min: 40,
      d: "Afinar el carburador, encendido electrónico de reemplazo, arnés eléctrico nuevo, alternador en lugar de dínamo.",
      preg: "Muchas fallas de los clásicos no son del motor, sino de un carburador mal ajustado o de cables de 50 años. ¿Cómo se ponen a punto?",
      obj: ["Entender los ajustes básicos de un carburador.", "Conocer las mejoras de encendido.", "Renovar el sistema eléctrico con seguridad."],
      txt: `## El carburador
El carburador mezcla aire y gasolina usando el vacío que genera el aire al pasar por un estrechamiento (venturi) (lección [5.2](#/leccion/5.2)). Tiene varios circuitos: ralentí, principal, bomba de aceleración, estrangulador (ahogador) para el arranque en frío.
### Antes de tocar los tornillos
Muchos problemas de «carburación» son otras cosas: **tomas de aire** en mangueras de vacío o en la base, **encendido** mal ajustado, **filtro** de combustible tapado, **bomba** débil. Revisa eso primero.
### Mantenimiento y ajuste
- **Limpieza o reconstrucción** con un **kit** (juntas, agujas, flotador) cuando lleva años parado: la gasolina vieja deja barniz que tapa los conductos.
- **Nivel del flotador** según las especificaciones.
- **Ralentí:** velocidad y mezcla con los tornillos, con el motor **caliente**, buscando el ralentí más alto y estable antes de ajustar la velocidad final.
- **Ahogador:** debe cerrarse en frío y abrirse por completo en caliente.
- La gasolina moderna con **etanol** puede dañar algunas gomas antiguas: usa juntas y mangueras compatibles.
Un **vacuómetro** conectado al múltiple ayuda mucho a diagnosticar y ajustar.

## El encendido
El sistema original de **platinos** (contactos que abren y cierran el circuito de la bobina, lección [6.2](#/leccion/6.2)) necesita ajustes frecuentes: abertura de los platinos (o ángulo de cierre), **tiempo** de encendido con lámpara estroboscópica, condensador.
**Mejoras comunes:**
- **Encendido electrónico de reemplazo** que se instala dentro del distribuidor original en lugar de los platinos: sin desgaste, chispa más estable, aspecto original.
- **Distribuidor electrónico** completo con módulo y bobina de mayor energía.
- **Cables de bujía** nuevos de buena calidad y **bujías** correctas.
- Después de cualquier cambio, ajustar el **tiempo** con lámpara.

## El sistema eléctrico
Los arneses de 40–50 años tienen el aislamiento **cristalizado**, conectores oxidados, empalmes de dueños anteriores y cables quemados: son una causa frecuente de **fallas** y de **incendios** (lección [20.8](#/leccion/20.8)).
- **Arnés nuevo:** existen arneses de reproducción completos para los modelos populares, o arneses universales con fusibles modernos. Instalarlo es un trabajo largo pero sistemático (con tus etiquetas de la lección [23.4](#/leccion/23.4)).
- **Fusibles** para cada circuito; caja de fusibles moderna si el original tiene pocos.
- **Tierras** limpias y firmes: motor a chasis, chasis a cabina, batería a chasis. Muchas fallas raras son tierras malas.
- **Relevadores** para los faros: alivian el interruptor del tablero y dan más luz.
- **Alternador en lugar de dínamo** (generador antiguo): el dínamo carga poco en ralentí; un alternador con regulador interno da más corriente, sobre todo si agregas luces, ventilador eléctrico o audio. Ajusta la **polea** y el calibre del cable de carga y su fusible.
- **Conversión de 6 a 12 V** en pickups muy antiguas: cambia bobina, focos, motor de arranque (o usa reductores), instrumentos y radio. Es un proyecto en sí.
- **Interruptor de corte** de batería: útil para guardar el clásico y para seguridad.`,
      asi: `Busca el sistema de encendido original del modelo que investigaste (platinos, electrónico) y si existe un encendido electrónico de reemplazo y un arnés de reproducción. Anota sus costos en la calculadora C15.`,
      ej: `**El carburador inocente.** La Datsun 620 de Andrea tiene un ralentí inestable y tironea. Ya cambió dos veces el carburador. Con un vacuómetro, un mecánico de clásicos encuentra que el vacío es bajo y oscila: hay una **toma de aire** por una manguera de vacío agrietada detrás del motor y los **platinos** están mal ajustados. Cambia la manguera, instala un encendido electrónico de reemplazo y ajusta el tiempo. El carburador original funciona perfecto.`,
      prac: { s:"v", t:"Planea la puesta a punto del encendido y el eléctrico", tiempo:"30 min", h:"Información del modelo, la [calculadora C15](#/calculadora/C15).", pasos:["Identifica el sistema de encendido original.", "Elige si conservarás platinos o instalarás un encendido electrónico de reemplazo.", "Decide si el arnés se repara o se cambia por uno nuevo.", "Lista los puntos de tierra que revisarías.", "Anota los costos en la calculadora C15."], obs:"Tienes un plan para el encendido y el sistema eléctrico.", calc:"C15" },
      mitos: ["«Si el motor falla, es el carburador.» A menudo son tomas de aire o el encendido.", "«Un arnés de 50 años está bien si funciona.» El aislamiento cristalizado puede causar incendios.", "«El dínamo carga igual que un alternador.» Carga poco en ralentí."],
      taller: `Un mecánico con experiencia en clásicos y un vacuómetro puede ajustar carburación y encendido en poco tiempo. Las conversiones de 6 a 12 V y los arneses completos requieren paciencia y conocimiento eléctrico.`,
      res: ["Revisa tomas de aire, encendido y combustible antes que el carburador.", "Limpia o reconstruye el carburador y ajústalo en caliente.", "El encendido electrónico de reemplazo elimina el ajuste de platinos.", "Un arnés nuevo con fusibles y buenas tierras evita fallas e incendios.", "Un alternador carga mejor que un dínamo."],
      q: [
        { t:"om", p:"El motor tironea y el ralentí es inestable. ¿Qué revisas antes del carburador?", o:["Tomas de aire y encendido", "La pintura", "Las llantas", "El radio"], c:0, e:"Un vacuómetro ayuda." },
        { t:"om", p:"¿Qué ventaja tiene el encendido electrónico de reemplazo?", o:["Elimina el desgaste y ajuste de los platinos", "Cambia el color", "Quita el carburador", "No tiene ventajas"], c:0, e:"Y conserva el aspecto original." },
        { t:"vf", p:"Un arnés eléctrico antiguo con aislamiento cristalizado puede causar incendios.", c:true, e:"Conviene reemplazarlo." },
        { t:"om", p:"¿Por qué cambiar el dínamo por un alternador?", o:["Carga más, sobre todo en ralentí", "Por el ruido", "Por el color", "No conviene"], c:0, e:"Útil si agregas consumos." },
        { t:"om", p:"¿Con qué se ajusta el tiempo de encendido?", o:["Con una lámpara estroboscópica", "Con una regla", "A ojo", "Con el radio"], c:0, e:"Después de cualquier cambio." }
      ]
    },
    {
      id: "23.10", t: "Frenos, suspensión y dirección", min: 40,
      d: "Pasar de tambores a discos delanteros, doble circuito, dirección asistida, bujes nuevos: modernizar sin perder seguridad.",
      preg: "Una pickup clásica bien restaurada puede verse perfecta y frenar como hace 50 años. ¿Qué mejoras la hacen segura en el tráfico de hoy?",
      obj: ["Conocer las mejoras de frenos para clásicos.", "Renovar suspensión y dirección.", "Equilibrar seguridad y autenticidad."],
      txt: `El tráfico de hoy es más rápido y denso que hace 50 años, y los demás conductores esperan que frenes como un carro moderno. Las mejoras de seguridad son de las más valiosas de una restauración, incluso en una original (muchas son reversibles).

## Frenos
### Lo mínimo: renovar todo
Aunque conserves el diseño original, **cambia** todo lo de goma y lo gastado: mangueras flexibles, cilindros de rueda o calipers (reconstruidos o nuevos), cilindro maestro, balatas o pastillas, líneas de acero oxidadas, y el **líquido** (lecciones [11.2](#/leccion/11.2) y [11.5](#/leccion/11.5)). Un sistema que estuvo parado años tiene sellos secos y corrosión interna.
### Mejoras
- **Discos delanteros** en lugar de tambores: hay **kits** para los modelos populares (y muchas pickups los tuvieron de fábrica en años posteriores). Frenan mejor, se desvanecen menos y se recuperan rápido tras mojarse (lección [11.3](#/leccion/11.3)).
- **Cilindro maestro de doble circuito:** las pickups más antiguas tenían un **solo circuito**: una fuga dejaba **sin frenos** las cuatro ruedas. Con doble circuito, si falla uno, el otro sigue frenando. Es una de las mejoras de seguridad **más importantes**.
- **Servofreno** (booster) si no lo tenía, sobre todo con discos.
- **Válvula proporcionadora** adecuada para el nuevo reparto entre discos y tambores.
- Usa kits completos y diseñados para tu modelo: mezclar piezas puede desequilibrar el frenado.

## Suspensión
- **Bujes** (de goma o poliuretano), **rótulas**, **terminales**, **amortiguadores** y **resortes** nuevos: los originales están vencidos y hacen que la pickup se sienta floja y peligrosa.
- **Barra estabilizadora** (si no la tenía) para reducir el balanceo.
- **Baleros** de rueda nuevos y bien ajustados.
- En proyectos restomod: suspensiones delanteras independientes modernas o kits de bajada (con cuidado, lección [22.5](#/leccion/22.5)).

## Dirección
- **Caja de dirección**: ajusta o reconstruye; un juego excesivo hace que la pickup «vague» en la carretera.
- **Terminales**, barra central, brazo pitman y brazo loco: nuevos.
- **Dirección asistida:** en pickups sin ella, existen conversiones (hidráulica o eléctrica en la columna) que hacen el manejo diario mucho más fácil.
- **Columna de dirección colapsable** (en modelos muy antiguos, era rígida): una mejora de seguridad en caso de choque.

## Llantas
Llantas **nuevas** de la medida correcta (las viejas pueden verse bien pero estar **cristalizadas** por la edad, lección [13.5](#/leccion/13.5)), y alineación al terminar.

## Otras mejoras de seguridad
- **Cinturones de tres puntos** donde la estructura lo permita (con anclajes adecuados).
- **Luces**: faros con mejor iluminación que respeten la apariencia, direccionales y luces de freno brillantes (LED en calaveras, si es legal).
- **Espejos** laterales adecuados.

## Autenticidad
Guarda las piezas originales. Muchas mejoras (discos, doble circuito, encendido electrónico) son **reversibles** o usan piezas de años posteriores del mismo modelo, lo que mantiene el carácter de la pickup.`,
      asi: `Para el modelo que investigaste, averigua si tenía frenos de tambor adelante, si el cilindro maestro era de un solo circuito y si existen kits de discos y de doble circuito. Anota sus costos en la calculadora C15.`,
      ej: `**El circuito único.** Bajando una calle, la F-100 de 1962 de Alberto pierde los frenos de golpe: una manguera flexible reventó y, con un cilindro maestro de **un solo circuito**, el pedal se fue al piso. Lo salvan el freno de mano y una marcha baja. En la reparación, instala un cilindro maestro de **doble circuito**, discos delanteros, mangueras y líneas nuevas. Su pickup sigue viéndose original, pero ahora frena como una moderna.`,
      prac: { s:"v", t:"Planea la modernización de seguridad", tiempo:"30 min", h:"Información del modelo, la [calculadora C15](#/calculadora/C15).", pasos:["Identifica el sistema de frenos original (tambores, circuitos, servofreno).", "Elige las mejoras de frenos en orden de prioridad.", "Lista las piezas de suspensión y dirección a renovar.", "Decide si agregas dirección asistida o cinturones de tres puntos.", "Anota todo en la calculadora C15."], obs:"Tienes un plan de seguridad priorizado con costos.", calc:"C15" },
      mitos: ["«Si es original, debe frenar como original.» La seguridad no debe sacrificarse; muchas mejoras son reversibles.", "«Unas llantas con buen dibujo están bien aunque tengan 20 años.» Se cristalizan con la edad.", "«El freno de un solo circuito es suficiente.» Una fuga deja sin frenos las cuatro ruedas."],
      taller: `Las conversiones de frenos y dirección deben instalarlas mecánicos con experiencia en clásicos, con kits diseñados para el modelo. Al terminar: purgado, prueba de frenado y alineación.`,
      res: ["Renueva todo lo de goma y lo gastado en los frenos.", "Discos delanteros y cilindro maestro de doble circuito son las mejoras clave.", "Bujes, rótulas, terminales, amortiguadores y baleros nuevos.", "Considera dirección asistida y columna colapsable.", "Llantas nuevas y alineación; guarda las piezas originales."],
      q: [
        { t:"om", p:"¿Por qué es peligroso un cilindro maestro de un solo circuito?", o:["Una fuga deja sin frenos las cuatro ruedas", "Frena demasiado", "Hace ruido", "No lo es"], c:0, e:"El doble circuito es clave.", critica:true },
        { t:"om", p:"¿Qué ventaja tienen los discos delanteros sobre los tambores?", o:["Frenan mejor y se desvanecen menos", "Son más antiguos", "No tienen ventajas", "Pesan más"], c:0, e:"Y se recuperan rápido al mojarse." },
        { t:"vf", p:"Unas llantas viejas con buen dibujo pueden estar cristalizadas por la edad.", c:true, e:"Cámbialas." },
        { t:"om", p:"¿Qué haces con las piezas originales que reemplazas?", o:["Guardarlas", "Tirarlas", "Venderlas siempre", "Nada"], c:0, e:"Muchas mejoras son reversibles." },
        { t:"om", p:"Una pickup «vaga» en la carretera. ¿Qué revisas?", o:["Caja de dirección y terminales", "La pintura", "El radio", "El escape"], c:0, e:"El juego excesivo la hace inestable." }
      ]
    },
    {
      id: "23.11", t: "Interiores, vidrios y cromados", min: 35,
      d: "Tapicería, aislamiento térmico y acústico, empaques, cromado y alternativas.",
      preg: "Es lo que ves y tocas cada vez que te subes. ¿Cómo dejar el interior de una pickup clásica cómodo, silencioso y sin goteras?",
      obj: ["Planear la restauración del interior.", "Renovar empaques y vidrios para evitar agua y ruido.", "Elegir entre cromar, restaurar o reemplazar piezas brillantes."],
      txt: `## Aislamiento: antes de la tapicería
Con la cabina pintada y antes de poner alfombras y tapicería:
- **Aislante térmico y acústico** en piso, pared de fuego, techo y puertas (láminas amortiguadoras de vibración y capas de espuma o fibra). Una pickup clásica sin aislamiento es **ruidosa** y **caliente**; el aislamiento moderno transforma la experiencia.
- **Sellador** en juntas y orificios.
- **Protección** de las cavidades de puertas y piso (lección [23.5](#/leccion/23.5)).

## Tapicería
- **Asiento:** muchas pickups tienen una **banca**: se renueva la espuma, los resortes y la funda. Existen fundas de reproducción con el diseño original de cada año; o un tapicero puede hacerla a medida.
- **Cielo** (techo interior), **paneles** de puertas, **tapete** o alfombra moldeada para el piso.
- **Tablero:** los tableros de lámina se pintan; las cubiertas acolchadas agrietadas se restauran o reemplazan.
- **Volante:** se restaura (las grietas se rellenan y pintan) o se cambia por una reproducción.
- **Instrumentos:** limpieza, focos, mica nueva; restauración de relojes. Algunos se convierten a mecanismos electrónicos con apariencia original.
- Materiales de **calidad automotriz** resisten el sol y el calor; los de tapicería casera se decoloran y rompen pronto.

## Vidrios y empaques
- **Empaques** (hules) nuevos para parabrisas, medallón, puertas, ventanillas y cofre: los viejos están endurecidos y dejan pasar **agua** y **ruido**. Hay juegos completos para los modelos populares.
- El **parabrisas** de muchas pickups clásicas se instala con un empaque y un cordón; es delicado: si no tienes experiencia, encárgalo a un vidriero (un parabrisas roto cuesta caro).
- **Canales** de las ventanillas (felpas), **reguladores** (elevadores) y **cerraduras**: se lubrican, reparan o cambian.
- Revisa la **fecha** y el estado de los vidrios (rayones, deslaminado en el parabrisas).
- Prueba con **agua** (manguera, sin presión) antes de poner la tapicería.

## Cromados y piezas brillantes
Defensas, parrillas, molduras, emblemas, manijas, tapones, marcos de faros.
- **Recromar:** el proceso deshace el cromo viejo, repara la base (cobre, níquel) y vuelve a cromar. Excelente resultado pero **caro**, y la calidad varía mucho entre talleres; el proceso usa químicos peligrosos y debe hacerse en talleres autorizados.
- **Reproducciones nuevas:** para modelos populares, muchas piezas existen nuevas; calidad variable.
- **Pulir** el acero inoxidable y el aluminio (muchas molduras no son cromadas sino inoxidables): se recuperan con lijas finas y pulido.
- **Alternativas:** pintura del color de la carrocería o negro (estilo «de trabajo»), o recubrimientos con aspecto metálico.

## Detalles que hacen la diferencia
Tornillería nueva o recubierta, grapas de reproducción, emblemas nuevos, etiquetas originales (de presión de llantas, de emisiones) reproducidas.`,
      asi: `Para el modelo que investigaste, busca si existe un juego completo de empaques, una funda de banca de reproducción y aislamiento precortado. Cotiza el recromado de una defensa en un taller de tu zona.`,
      ej: `**El agua en el piso.** Después de restaurar su C10, Beatriz pone tapicería y alfombra nuevas sin cambiar los empaques del parabrisas y las puertas. Con la primera lluvia, la alfombra se moja y huele a humedad; en meses, el piso nuevo empieza a oxidarse. Tiene que quitar la alfombra, cambiar todos los empaques y aplicar aislante y sellador. En su orden de trabajo, los empaques debían ir **antes** que la tapicería.`,
      prac: { s:"v", t:"Planea el interior y los acabados", tiempo:"30 min", h:"Catálogos del modelo, la [calculadora C15](#/calculadora/C15).", pasos:["Lista las piezas del interior y su estado.", "Elige aislamiento térmico y acústico.", "Lista los empaques a cambiar.", "Decide qué piezas recromar, reemplazar o pulir.", "Ordena los trabajos: aislamiento y empaques antes que la tapicería; anota costos en C15."], obs:"Tienes un plan de interior en el orden correcto con costos.", calc:"C15" },
      mitos: ["«El aislamiento es un lujo.» Cambia mucho el ruido y el calor.", "«Los empaques viejos sirven si no están rotos.» Endurecidos dejan pasar agua.", "«Todo lo brillante es cromo.» Muchas molduras son de acero inoxidable que se pule."],
      taller: `Encarga el parabrisas a un vidriero con experiencia en clásicos, la tapicería a un tapicero automotriz y el recromado a un taller autorizado con buenas referencias.`,
      res: ["Aislamiento térmico y acústico antes de la tapicería.", "Usa materiales de calidad automotriz.", "Empaques nuevos evitan agua y ruido; prueba con agua antes de tapizar.", "Recromar es caro; hay reproducciones y alternativas.", "Muchas molduras son de inoxidable y se pulen."],
      q: [
        { t:"om", p:"¿Qué se instala antes de la tapicería?", o:["Aislamiento, sellador y empaques", "Los emblemas", "La radio", "Las llantas"], c:0, e:"Y se prueba con agua." },
        { t:"vf", p:"Los empaques endurecidos pueden dejar pasar agua y ruido.", c:true, e:"Cámbialos." },
        { t:"om", p:"¿Qué se hace con muchas molduras de acero inoxidable?", o:["Se pulen", "Se recroman siempre", "Se pintan de negro siempre", "Se tiran"], c:0, e:"No todo lo brillante es cromo." },
        { t:"om", p:"¿Quién conviene que instale el parabrisas de una pickup clásica?", o:["Un vidriero con experiencia en clásicos", "Cualquiera", "Nadie", "El pintor"], c:0, e:"Es delicado y caro de romper." },
        { t:"om", p:"¿Por qué usar materiales de calidad automotriz en la tapicería?", o:["Resisten el sol y el calor", "Son más baratos", "Pesan más", "No importa"], c:0, e:"Los caseros se decoloran pronto." }
      ]
    },
    {
      id: "23.12", t: "Registro, placas y seguro", min: 30,
      d: "Placas de auto antiguo o histórico según el país, avalúo, seguro de clásicos, documentar el proceso.",
      preg: "La pickup está terminada. ¿Cómo la registras, la aseguras por lo que vale y conservas su historia?",
      obj: ["Conocer las opciones de registro para vehículos antiguos.", "Asegurar un clásico por su valor real.", "Documentar la restauración."],
      txt: `## Placas de antiguo o histórico
Muchos países y estados tienen un régimen especial para vehículos **antiguos**, **históricos** o **clásicos**: placas especiales, a veces exención de la verificación de emisiones o de algunos impuestos, y restricciones de uso (por ejemplo, solo para exposiciones, desfiles o un número limitado de días o kilómetros).
Requisitos típicos (varían mucho):
- **Antigüedad mínima** (por ejemplo, 25, 30 o más años).
- **Originalidad**: que conserve la mayor parte de sus piezas y apariencia originales; en algunos lugares, un restomod o un cambio de motor **no** califica.
- **Inspección** o dictamen de un club o perito reconocido.
- Documentos en regla.
Infórmate **antes** de empezar la restauración: si quieres esas placas, puede cambiar las decisiones (por ejemplo, conservar el motor original).
Si la pickup no califica o la usarás a diario, se registra con placas **normales**, cumpliendo verificaciones y requisitos de tu país.

## Avalúo
Un **avalúo** profesional (de un perito en clásicos) documenta el **valor** de la pickup restaurada. Sirve para:
- Contratar un seguro por el valor real.
- Venderla o heredarla con un valor justificado.
- Reclamar ante un siniestro.
Actualízalo cada pocos años, porque el valor de los clásicos cambia.

## Seguro de clásicos
Un seguro normal suele pagar el **valor comercial** de un vehículo viejo, que puede ser muy bajo frente a lo que invertiste. Los **seguros para clásicos** (de valor convenido o acordado) pagan el valor pactado según el avalúo, a menudo con primas razonables, pero con condiciones: uso limitado, guardado en cochera cerrada, conductor con experiencia, tener otro carro de uso diario. Lee bien la póliza y **declara** las modificaciones.

## Documenta la restauración
Junta en una carpeta (y una copia digital):
- **Fotos** del estado inicial y de cada etapa (lección [23.4](#/leccion/23.4)).
- **Facturas** de piezas y trabajos, con nombres de talleres.
- **Números** de chasis, motor, caja, códigos de pintura y tapicería.
- Hoja de **especificaciones**: motor, carburador, encendido, frenos, llantas y presiones, alineación, tipo de aceite.
- **Historia** de la pickup: dueños anteriores, origen, anécdotas.
Este registro aumenta el **valor**, facilita el mantenimiento, el seguro y los trámites. Usa [Mi garaje](#/garaje) para la bitácora de servicios.

## Cuidarla después
- **Mantenimiento** como cualquier vehículo: aceite (con zinc en motores antiguos), frenos, llantas (por edad), batería.
- Si estará **guardada**: cargador de mantenimiento, gasolina con estabilizador o tanque lleno, llantas a presión correcta (o sobre soportes en guardados largos), cubierta transpirable, protección contra roedores.
- **Úsala**: los clásicos que se mueven con regularidad tienen menos problemas que los que pasan años parados.
- Únete a un **club**: rutas, exposiciones, consejos y amigos.`,
      asi: `Busca en tu país o estado los requisitos de las placas de auto antiguo o histórico: antigüedad mínima, originalidad, inspección y restricciones de uso. Busca también si hay aseguradoras con pólizas de valor convenido para clásicos.`,
      ej: `**El valor que el seguro no conocía.** Tomás termina su Dodge D100 después de tres años y la asegura con una póliza normal. Meses después, un granizo fuerte daña el cofre y el techo. El seguro paga según el valor comercial de una pickup de 50 años: muy poco. Su amiga Lucía, en cambio, hizo un avalúo de su Hilux restaurada y contrató un seguro de valor convenido: cuando le robaron un faro y una moldura, la aseguradora pagó las piezas de reproducción sin discusión.`,
      prac: { s:"v", t:"Prepara la carpeta de tu proyecto", tiempo:"30 min", h:"Carpeta física o digital, la información de tu proyecto.", pasos:["Crea las secciones: fotos, facturas, números, especificaciones e historia.", "Investiga los requisitos de placas de antiguo en tu país.", "Busca aseguradoras de clásicos y sus condiciones.", "Anota cuándo harías el avalúo."], obs:"Tienes una carpeta lista y conoces las opciones de registro y seguro." },
      mitos: ["«Cualquier clásico puede tener placas de antiguo.» Hay requisitos de antigüedad y originalidad.", "«El seguro normal paga lo que invertí.» Suele pagar el valor comercial.", "«Un clásico se cuida dejándolo guardado sin moverlo.» Usarlo con regularidad lo mantiene mejor."],
      taller: `Contacta a un club de autos antiguos para conocer peritos, aseguradoras especializadas y el trámite de placas de tu país.`,
      res: ["Las placas de antiguo tienen requisitos de antigüedad, originalidad e inspección.", "Infórmate antes de restaurar si quieres esas placas.", "Un avalúo documenta el valor real.", "Los seguros de clásicos pagan un valor convenido con condiciones.", "Documenta la restauración y sigue usando y cuidando la pickup."],
      q: [
        { t:"om", p:"¿Qué suele exigirse para las placas de auto antiguo?", o:["Antigüedad mínima y originalidad", "Que sea eléctrico", "Que sea nueva", "Nada"], c:0, e:"Varía por país." },
        { t:"om", p:"¿Qué ventaja tiene un seguro de valor convenido?", o:["Paga el valor pactado según el avalúo", "Paga el valor comercial bajo", "No paga nada", "Es obligatorio"], c:0, e:"Con condiciones de uso." },
        { t:"vf", p:"Un restomod con motor moderno siempre califica para placas de antiguo.", c:false, e:"En muchos lugares exigen originalidad." },
        { t:"om", p:"¿Qué incluye la carpeta de la restauración?", o:["Fotos, facturas, números, especificaciones e historia", "Solo el precio de venta", "Nada", "Solo fotos del final"], c:0, e:"Aumenta el valor." },
        { t:"om", p:"¿Qué conviene para un clásico guardado mucho tiempo?", o:["Cargador de mantenimiento y gasolina con estabilizador", "Dejar las luces encendidas", "Vaciar el aceite", "Nada"], c:0, e:"Y protección contra roedores." }
      ]
    }
  ]
});
