// M14. Rotación, PEPS y caducidades
registrarModulo({
  id: "m14", n: 14, nivel: 4, titulo: "Rotación, PEPS y caducidades", quizMin: 25, quizN: 20,
  objetivo: "Aplicar PEPS en anaqueles y refrigeradores, distinguir fecha de caducidad y de consumo preferente, cuidar la cadena de frío, llevar bitácora de temperatura, calcular rotación y días de inventario, resolver los productos «hueso» y administrar frutas y verduras.",
  clave: "peps fifo primeras entradas primeras salidas caducidad consumo preferente cadena de frio refrigeracion bitacora de temperatura rotacion dias de inventario productos hueso frutas verduras",
  actividades: ["Reacomoda un refrigerador y dos anaqueles con PEPS y revisa fechas.", "Lleva la [bitácora de temperatura](#/formatos/temperatura) durante dos semanas.", "Juega el [simulador S4](#/simulacion/S4) y compara la merma con y sin PEPS."],
  sims: ["S4"], herr: ["C8"], gen: ["rotacion", "mermaPct"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "PEPS significa que…", ["Se vende primero lo que entró primero", "Se vende primero lo más caro", "Se vende primero lo nuevo", "Se vende al azar"], 0, "Primeras entradas, primeras salidas."],
    ["vf", "Un producto caducado puede venderse con descuento.", false, "No debe venderse."],
    ["num", "Rotación anual de 24 veces. ¿Cuántos días de inventario (365 días)?", 15.21, "días", "365 ÷ 24."]
  ]),
  lecciones: [
    {
      id: "14-1", e: true, t: "PEPS: primeras entradas, primeras salidas", d: "Vender primero lo que llegó primero.", min: 35,
      preg: "Cuando llega leche nueva, ¿dónde la pones: adelante o atrás?",
      obj: ["Aplicar PEPS al acomodar mercancía.", "Identificar productos donde PEPS es crítico.", "Combinar PEPS con revisión de fechas."],
      txt: `**PEPS** (en inglés **FIFO**, *first in, first out*) es la regla de **vender primero lo que entró primero**. Es la defensa más simple contra la caducidad. La NOM-251 la incluye entre las buenas prácticas de almacenamiento {oficial}.

!!dia peps

## Cómo aplicarla
1. Al recibir, **saca** lo que hay en el anaquel o refrigerador.
2. Coloca lo **nuevo atrás** (o abajo).
3. Regresa lo **anterior adelante** (o arriba).
4. Revisa fechas mientras acomodas: lo que esté por caducar, **al frente** y quizá con promoción (lección 14.6).

## Mejor que PEPS: PCPS
En productos con fecha, la regla más precisa es **«primero caduca, primero sale»**: a veces un lote nuevo trae fecha **más corta** que el anterior. Revisa la fecha, no solo el orden de llegada.

## Dónde es crítico
| Producto | Vida típica |
|---|---|
| Pan dulce y de caja | Días |
| Leche, yogur, crema, quesos frescos | Días a semanas |
| Carnes frías | Días después de abrir |
| Tortilla | Horas a un día |
| Huevo | Semanas |
| Refrescos y botanas | Meses (pero también caducan) |
| Medicamentos | Meses o años |

## Señalización
- Marca la **fecha de recepción** en cajas de bodega.
- En refrigeradores, una línea o etiqueta para «vender primero».
- Revisión semanal de fechas por categoría (calendario en la bodega).`,
      dentro: `En las cadenas, el personal rota la mercancía cada vez que surte; en lácteos y pan, los proveedores con reparto diario suelen retirar y reponer producto. Aun así, los supermercados reportan la sección de frescos como la de mayor merma. PEPS es una regla barata que reduce esa merma desde el primer día.`,
      ej: { tit: "Un mes con y sin PEPS en el yogur", txt: `| | Sin PEPS | Con PEPS |
|---|---|---|
| Botes recibidos | 120 | 120 |
| Botes caducados | 14 | 3 |
| Costo de la merma ($31 c/u) | $434 | $93 |

Doña Lupe ahorra **$341 al mes** solo en yogur por acomodar al recibir.` },
      sim: "S4",
      vida: "Hoy, al surtir un refrigerador, saca todo, pon lo nuevo atrás y lo anterior adelante. Haz lo mismo con el pan y los lácteos cada día.",
      err: ["Poner lo nuevo adelante porque es más rápido.", "No revisar fechas: un lote nuevo puede caducar antes.", "Olvidar PEPS en la bodega."],
      ejer: [["Llega leche con caducidad 20/05 y en el refrigerador hay de 15/05. ¿Cuál va adelante?", "La de 15/05."], ["¿Qué regla es más precisa que PEPS en productos con fecha?", "Primero caduca, primero sale."]],
      quiz: qz([
        ["om", "Al surtir un refrigerador con PEPS, lo nuevo va…", ["Adelante", "Atrás", "Arriba siempre", "En la bodega"], 1, "Lo anterior sale primero."],
        ["vf", "Un lote nuevo puede traer una fecha de caducidad más corta que el anterior.", true, "Por eso se revisa la fecha."],
        ["om", "¿Qué norma incluye PEPS entre las buenas prácticas?", ["NOM-251-SSA1-2009", "NOM-010", "LFPC", "LISR"], 0, "Prácticas de higiene."],
        ["num", "Sin PEPS caducan 20 piezas de $25; con PEPS, 5. ¿Cuánto ahorras?", 375, "$", "15 × 25."],
        ["vf", "PEPS también se aplica en la bodega.", true, "Con fecha de recepción en las cajas."]
      ]),
      res: ["PEPS: vender primero lo que entró primero.", "Al surtir, lo nuevo atrás y lo anterior adelante.", "Mejor aún: primero caduca, primero sale.", "Es crítico en pan, lácteos y carnes frías.", "Marca fechas y revisa cada semana."]
    },
    {
      id: "14-2", t: "Fechas de caducidad y consumo preferente", d: "Qué significa cada fecha y qué hacer con productos próximos a caducar.", min: 30,
      preg: "¿Es lo mismo «caducidad» que «consumir preferentemente antes de»?",
      obj: ["Distinguir fecha de caducidad y de consumo preferente.", "Definir reglas de retiro de productos.", "Prevenir la venta de productos caducados."],
      txt: `## Dos fechas distintas
| Fecha | Qué indica | Qué hacer después |
|---|---|---|
| **Fecha de caducidad** | Hasta cuándo el producto es seguro, conservado como indica la etiqueta | **No vender** después de esa fecha |
| **Consumo preferente** | Hasta cuándo conserva su mejor calidad (sabor, textura) | Después puede perder calidad; la decisión de venderlo debe ser prudente y, por política de tienda, lo más sano es no ofrecerlo como nuevo {nv} |

Los productos perecederos (lácteos, carnes frías) suelen llevar **caducidad**; los no perecederos (galletas, enlatados, botanas) suelen llevar **consumo preferente**. La regulación de etiquetado define estos conceptos; consulta la norma vigente si tienes dudas.

## Reglas para tu tienda
1. **Revisión semanal** de fechas por categoría, con un calendario: lunes lácteos, martes carnes frías, miércoles galletas…
2. **Retiro anticipado**: retira del anaquel productos perecederos con X días antes de caducar (por ejemplo, 1–2 días en lácteos) y decide: promoción, cambio con el proveedor o merma.
3. **Nunca vender caducados**: además de riesgo para la salud, es motivo de sanción (lección 3.5).
4. **Etiquetas de «precio especial por fecha próxima»** solo antes de la fecha de caducidad y con la fecha visible.

## Acuerdos con proveedores
Muchos proveedores de pan, lácteos y botanas **cambian producto** próximo a caducar o caducado si se avisa a tiempo. Negócialo (lección 12.4) y aprovecha: es merma que no pagas.

## Las latas
Una lata **inflada, oxidada o muy golpeada** no se vende aunque tenga fecha vigente: puede indicar contaminación.`,
      dentro: `Las cadenas tienen sistemas que alertan sobre lotes próximos a caducar y bajan su precio de forma automática unos días antes. Muchos súper muestran etiquetas de descuento en carnes y lácteos el último día. La tiendita puede hacer lo mismo con un calendario de revisión y etiquetas a mano.`,
      ej: { tit: "El calendario de fechas de Doña Lupe", txt: `| Día | Revisa |
|---|---|
| Lunes | Leche, yogur, crema |
| Martes | Jamón, salchicha, quesos |
| Miércoles | Pan de caja, galletas, pastelillos |
| Jueves | Botanas, dulces |
| Viernes | Enlatados, salsas, cereales |
| Sábado | Medicamentos y productos de higiene |
Resultado: la merma por caducidad baja de $1,350 a $620 al mes.` },
      sim: "S4",
      vida: "Arma tu calendario de revisión de fechas por día de la semana y pégalo en la bodega.",
      err: ["Confundir consumo preferente con caducidad.", "Vender caducados con descuento.", "No avisar a tiempo al proveedor para el cambio."],
      ejer: [["¿Qué fecha suelen tener los lácteos?", "Fecha de caducidad."], ["Encuentras una lata inflada con fecha vigente. ¿Qué haces?", "Retirarla y no venderla."]],
      quiz: qz([
        ["vf", "Un producto caducado puede venderse si tiene buen aspecto.", false, "Nunca se vende caducado.", true],
        ["om", "¿Qué indica la fecha de consumo preferente?", ["Hasta cuándo conserva su mejor calidad", "Que ya es peligroso", "El precio", "La fecha de fabricación"], 0, "Calidad, no seguridad."],
        ["om", "Una lata inflada se debe…", ["Vender rápido", "Retirar", "Poner al frente", "Regalar"], 1, "Puede estar contaminada.", true],
        ["vf", "Muchos proveedores cambian producto próximo a caducar si se avisa a tiempo.", true, "Conviene negociarlo."],
        ["om", "¿Cada cuánto conviene revisar fechas?", ["Cada año", "Cada semana por categoría", "Nunca", "Solo en inventario"], 1, "Con calendario."]
      ]),
      res: ["Caducidad = seguridad; consumo preferente = calidad.", "Nunca vendas productos caducados.", "Revisa fechas cada semana por categoría.", "Retira con anticipación y negocia cambios con proveedores.", "Latas infladas o muy golpeadas no se venden."]
    },
    {
      id: "14-3", t: "Cadena de frío: lácteos, carnes frías y hielo", d: "Mantener la temperatura desde el camión hasta el cliente.", min: 35,
      preg: "Se fue la luz tres horas en la noche. ¿Qué haces con el jamón?",
      obj: ["Explicar qué es la cadena de frío.", "Identificar puntos donde se rompe.", "Actuar ante cortes de luz o fallas del refrigerador."],
      txt: `La **cadena de frío** es mantener los productos refrigerados o congelados a la temperatura correcta **desde que salen del fabricante hasta que los compra el cliente**. Si se rompe en algún punto, el producto puede echarse a perder aunque no se note.

## Dónde se rompe en una tienda
| Momento | Riesgo |
|---|---|
| **Recepción** | Producto que llega tibio o que se queda afuera mientras se cuenta |
| **Acomodo** | Refrigerados que esperan en el piso |
| **Refrigerador sobrecargado** | El aire frío no circula |
| **Puertas abiertas** | Sube la temperatura |
| **Cortes de luz** | Horas sin frío |
| **Equipo descompuesto** | Temperatura que sube poco a poco sin que nadie lo note |

## Temperaturas de referencia
Una presentación oficial sobre la NOM-251 indica que la refrigeración debe mantener una **temperatura máxima de 7 °C** {secundaria}; muchas guías de buenas prácticas recomiendan 4 °C o menos para lácteos y carnes frías {nv}. Para congelados, la referencia habitual es **−18 °C** o menos {nv}. Usa un **termómetro** en cada equipo.

## Buenas prácticas
1. **Refrigerados primero**: al recibir, son lo primero que se guarda.
2. **No sobrecargar**: deja espacio para que circule el aire.
3. **Termómetro y bitácora** (lección 14.4).
4. **Mantenimiento**: limpia el condensador y revisa empaques de puertas.
5. **Plan de corte de luz**: mantener puertas cerradas; si el corte es largo, revisar temperatura y retirar lo que haya pasado mucho tiempo fuera de rango.

## Ante la duda
Si un producto perecedero estuvo varias horas fuera de temperatura, **no lo vendas**. La merma es más barata que enfermar a un cliente.`,
      dentro: `Las cadenas monitorean la temperatura de sus refrigeradores con sensores que mandan alertas si sube. Los fabricantes de lácteos y bebidas también revisan los equipos en comodato. Para una tienda pequeña, un termómetro de bajo costo y una bitácora diaria dan una protección parecida.`,
      ej: { tit: "El corte de luz", txt: `Una noche se va la luz 4 horas. A las 7:00 Doña Lupe mide: refrigerador de lácteos 11 °C. Retira jamón rebanado, queso fresco y crema abiertos (merma de $640) y conserva la leche UHT cerrada (no necesita refrigeración antes de abrir). Anota todo en la bitácora y en la merma.` },
      sim: "S4",
      vida: "Pon un termómetro en cada refrigerador y congelador. Revisa hoy que no estén sobrecargados y que las puertas cierren bien.",
      err: ["Dejar los refrigerados en el piso mientras se cuenta el pedido.", "Sobrecargar el refrigerador.", "Vender productos que estuvieron horas sin frío."],
      ejer: [["Menciona tres puntos donde se rompe la cadena de frío en una tienda.", "Recepción, refrigerador sobrecargado y cortes de luz (también puertas abiertas y equipo descompuesto)."]],
      quiz: qz([
        ["om", "¿Qué temperatura máxima de refrigeración indica una presentación oficial sobre la NOM-251?", ["2 °C", "7 °C", "15 °C", "25 °C"], 1, "7 °C máximo."],
        ["vf", "Al recibir un pedido, los refrigerados se guardan primero.", true, "Para no romper la cadena de frío."],
        ["vf", "Un refrigerador lleno hasta el tope enfría mejor.", false, "El aire debe circular."],
        ["om", "Si un perecedero estuvo varias horas sin frío, lo correcto es…", ["Venderlo con descuento", "No venderlo", "Congelarlo y venderlo", "Mezclarlo con lo nuevo"], 1, "Ante la duda, merma.", true],
        ["om", "¿Qué herramienta barata ayuda a cuidar la cadena de frío?", ["Un termómetro", "Una calculadora", "Un letrero", "Una báscula"], 0, "Con bitácora."]
      ]),
      res: ["La cadena de frío va del fabricante al cliente.", "Se rompe en recepción, sobrecarga, puertas y cortes de luz.", "Usa termómetro en cada equipo.", "Guarda primero los refrigerados.", "Ante la duda, no vendas el producto."]
    },
    {
      id: "14-4", t: "Bitácora de temperatura", d: "Medir dos veces al día y actuar a tiempo.", min: 25,
      preg: "Si el refrigerador sube poco a poco a 12 °C durante una semana, ¿cuándo te das cuenta?",
      obj: ["Llevar una bitácora de temperatura.", "Definir límites y acciones.", "Usarla como evidencia en una verificación."],
      txt: `La **bitácora de temperatura** es una hoja por equipo donde se anota la temperatura dos veces al día.

## El formato
| Fecha | Hora | Temperatura | Dentro del rango (sí/no) | Acción | Firma |
|---|---|---|---|---|---|
| 12/03 | 08:00 | 5 °C | Sí | — | L. H. |
| 12/03 | 20:00 | 9 °C | No | Puerta mal cerrada; se corrigió; 21:00 → 6 °C | L. H. |

Imprime el [formato de bitácora](#/formatos/temperatura).

## Cómo usarla
1. **Mide al abrir y al cerrar**, siempre a la misma hora.
2. Define el **rango** de cada equipo (por ejemplo, lácteos de 1 a 5 °C; máximo absoluto 7 °C; congelador −18 °C o menos {nv}).
3. Si está fuera de rango: revisa puerta, carga, condensador y vuelve a medir en una hora.
4. Si no baja: llama al técnico o al proveedor del comodato y **mueve** los productos sensibles.
5. Guarda las hojas (son evidencia en una verificación sanitaria).

## Qué te dice
- Una temperatura que sube poco a poco indica **falla del equipo**.
- Subidas a ciertas horas indican **puertas abiertas** o sobrecarga después del pedido.
- Una semana sin anotar indica que **nadie revisa**.`,
      dentro: `En las cadenas, las bitácoras de temperatura y de limpieza se revisan en auditorías internas y por la autoridad sanitaria. La disciplina de anotar a la misma hora todos los días es la misma en una tiendita, y cuesta solo dos minutos.`,
      ej: { tit: "La alerta que salvó $3,000", txt: `La bitácora del congelador de Doña Lupe marca −18, −17, −15, −13 °C en cuatro días. Llama al técnico: el ventilador estaba fallando. Lo repara por $650 antes de que se descongelen $3,000 de helados y hielo.` },
      vida: "Imprime una bitácora por equipo, pégala en la puerta con un plumón amarrado y anota hoy mismo.",
      err: ["Anotar sin mirar el termómetro.", "No actuar cuando la temperatura está fuera de rango.", "Tirar las hojas."],
      ejer: [["¿Cada cuánto se mide la temperatura en la bitácora?", "Dos veces al día: al abrir y al cerrar."], ["Una temperatura que sube cada día un poco, ¿qué indica?", "Una posible falla del equipo."]],
      quiz: qz([
        ["vf", "La bitácora sirve como evidencia en una verificación sanitaria.", true, "Muestra el control diario."],
        ["om", "Si el refrigerador está fuera de rango, primero…", ["Revisas puerta, carga y condensador y vuelves a medir", "Lo apagas", "Vendes todo", "Nada"], 0, "Y si no baja, llamas al técnico."],
        ["om", "¿Cuántas veces al día se sugiere medir?", ["Una vez al mes", "Dos veces al día", "Cada minuto", "Nunca"], 1, "Al abrir y al cerrar."],
        ["vf", "Subidas a ciertas horas pueden indicar puertas abiertas o sobrecarga.", true, "Después de surtir o en horas de mucha venta."],
        ["vf", "Es buena idea anotar la temperatura sin mirar el termómetro si «siempre está bien».", false, "La bitácora solo sirve si es real."]
      ]),
      res: ["Mide la temperatura al abrir y al cerrar.", "Define un rango por equipo.", "Actúa si está fuera de rango.", "Una subida gradual indica falla del equipo.", "Guarda las hojas como evidencia."]
    },
    {
      id: "14-5", e: true, t: "Rotación y días de inventario", d: "Cuántas veces al año se vende tu inventario.", min: 35,
      preg: "Si tu inventario rota 20 veces al año, ¿cuántos días tarda en venderse?",
      obj: ["Calcular la rotación del inventario.", "Convertirla a días de inventario.", "Comparar rotación por categoría y producto."],
      txt: `## Las fórmulas
**Rotación = costo de lo vendido del periodo ÷ inventario promedio a costo**

**Inventario promedio = (inventario inicial + inventario final) ÷ 2**

**Días de inventario = días del periodo ÷ rotación**

## Ejemplo anual
- Costo de lo vendido del año: $1,416,000.
- Inventario inicial: $85,000; final: $95,000 → promedio $90,000.
- Rotación = 1,416,000 ÷ 90,000 = **15.7 veces al año**.
- Días = 365 ÷ 15.7 = **23.2 días**.

## Por producto
Con el punto de venta puedes calcular la rotación de cada producto:
| Producto | Venta anual a costo | Inventario promedio | Rotación | Días |
|---|---|---|---|---|
| Refresco 600 ml | $118,000 | $1,600 | 73.8 | 4.9 |
| Leche 1 L | $97,000 | $1,100 | 88.2 | 4.1 |
| Aceite 1 L | $18,000 | $1,400 | 12.9 | 28.4 |
| Cloro 2 L | $3,600 | $900 | 4.0 | 91.3 |
| Foco | $600 | $700 | 0.9 | **426** |

## Interpretar
- Rotación **alta**: buen uso del dinero; cuida que no falte.
- Rotación **baja**: dinero detenido; revisa precio, ubicación, si vale la pena tenerlo (lección 14.6).
- Compara la **misma categoría** contigo mismo en el tiempo; no compares refrescos con focos.

Calcula con [C8](#/herramienta/C8).`,
      dentro: `Las tiendas de descuento y los clubes de precio logran rotaciones muy altas con surtidos cortos; parte de su modelo es vender la mercancía antes de pagarla (lección 7.3). Las tiendas departamentales, con ropa o electrónica, rotan mucho más lento. La tiendita de abarrotes está entre ambos.`,
      ej: { tit: "La rotación de Doña Lupe", txt: `Doña Lupe calcula 15.7 veces al año (23 días). Al separar por categoría descubre que refrescos, leche, pan y tortilla rotan en menos de una semana, pero limpieza, enlatados y artículos varios tardan de 1 a 4 meses. Decide reducir el inventario de los lentos y usar el dinero en los rápidos.` },
      herr: "C8",
      vida: "Calcula la rotación de tus 10 productos más vendidos y de 10 que sospechas que no se mueven.",
      err: ["Usar precio de venta en lugar de costo.", "Comparar rotaciones de categorías muy distintas.", "Celebrar una rotación alta si el producto se agota seguido."],
      ejer: [["Costo de lo vendido $600,000 y inventario promedio $50,000. ¿Rotación y días (365)?", "12 veces; 30.4 días."], ["Inventario inicial $40,000 y final $60,000. ¿Promedio?", "$50,000."]],
      quiz: qz([
        ["num", "Costo de lo vendido $900,000 e inventario promedio $60,000. ¿Rotación?", 15, "veces", "900,000 ÷ 60,000."],
        ["num", "Rotación de 10 veces al año. ¿Días de inventario?", 36.5, "días", "365 ÷ 10."],
        ["vf", "La rotación se calcula con el costo, no con el precio de venta.", true, "Ambos números deben estar a costo."],
        ["om", "Un producto con 400 días de inventario es…", ["Muy rentable", "Dinero detenido", "Ideal", "Imposible"], 1, "Rota muy lento."],
        ["vf", "Conviene comparar la rotación de refrescos con la de focos.", false, "Compara la misma categoría en el tiempo."]
      ]),
      res: ["Rotación = costo de lo vendido ÷ inventario promedio.", "Días de inventario = días del periodo ÷ rotación.", "Calcúlala por producto y categoría.", "Rotación baja = dinero detenido.", "Compara contigo mismo en la misma categoría."]
    },
    {
      id: "14-6", t: "Productos «hueso»: qué hacer con lo que no se vende", d: "Liquidar, cambiar, reubicar o dejar de comprar.", min: 30,
      preg: "¿Cuántos productos de tu tienda tienen polvo?",
      obj: ["Identificar productos hueso con datos.", "Elegir la acción adecuada para cada uno.", "Evitar volver a comprarlos."],
      txt: `Un **producto hueso** es el que casi no se vende: lleva meses en el anaquel, ocupa espacio y detiene dinero.

## Cómo encontrarlos
- Reporte del punto de venta: productos **sin venta** en 60 o 90 días.
- Días de inventario muy altos (lección 14.5).
- Polvo, empaques decolorados, fechas próximas.

## Qué hacer (en orden)
| Acción | Cuándo |
|---|---|
| **Reubicar** | Si está escondido; dale una semana en un lugar visible |
| **Cambiar con el proveedor** | Si hay acuerdo de devolución o cambio |
| **Promoción o combo** | Precio especial, «lleva el segundo a mitad de precio», combo con un producto A (M18) |
| **Liquidar a costo o menos** | Si ya no hay otra opción y no está caducado: recuperas efectivo |
| **Donar** (si es legal y seguro) | Productos en buen estado que no vas a vender |
| **Dar de baja como merma** | Si se dañó o caducó |

## No volver a comprar
- Márcalo en el sistema como **descontinuado**.
- Anótalo en la lista de «no comprar» junto al teléfono de pedidos.
- Si un cliente lo pide, cómpralo **por encargo** (pagado por adelantado).

## Por qué duele liquidar
Vender a costo «parece» pérdida, pero el dinero ya estaba perdido mientras el producto no se vendía. Recuperarlo para comprar productos A sí genera utilidad.`,
      dentro: `Las cadenas revisan constantemente su surtido y eliminan productos de baja venta («delistar»). Las tiendas de descuento llevan esa disciplina al extremo con su surtido corto {secundaria}. La tiendita puede hacer una revisión trimestral con el reporte de productos sin venta.`,
      ej: { tit: "Los huesos de Doña Lupe", txt: `El reporte muestra 46 productos sin venta en 90 días con $5,900 a costo. Acciones: 12 reubicados (vendió 5 en dos semanas), 9 cambiados con el proveedor ($1,100), 15 en una mesa de «ofertas» a costo ($2,300 recuperados en un mes) y 10 dados de baja por daño ($480). Recupera **$3,400** en efectivo y libera un anaquel.` },
      sim: "S4", herr: "C8",
      vida: "Saca el reporte de productos sin venta en 90 días (o recorre la tienda buscando polvo) y aplica una acción a cada uno este mes.",
      err: ["Dejar los productos hueso «por si alguien los pide».", "Seguir comprándolos por costumbre.", "Esperar a que caduquen para actuar."],
      ejer: [["Menciona tres acciones para un producto hueso.", "Reubicar, promoción o combo y liquidar a costo (también cambiar con el proveedor o dar de baja)."], ["¿Cómo evitas volver a comprarlo?", "Marcándolo como descontinuado y en la lista de «no comprar»; comprarlo solo por encargo."]],
      quiz: qz([
        ["om", "¿Qué es un producto hueso?", ["Uno que casi no se vende", "Uno que se vende mucho", "Uno caro", "Uno importado"], 0, "Detiene dinero y espacio."],
        ["vf", "Liquidar un producto hueso a costo puede ser buena decisión.", true, "Recuperas efectivo para productos que sí rotan."],
        ["om", "¿Cuál es la primera acción sugerida?", ["Tirarlo", "Reubicarlo en un lugar visible", "Comprar más", "Subir el precio"], 1, "A veces solo estaba escondido."],
        ["vf", "Si un cliente pide un producto hueso, conviene volver a llenar el anaquel.", false, "Mejor por encargo pagado."],
        ["om", "¿Cada cuánto revisar productos sin venta?", ["Cada 10 años", "Cada trimestre", "Nunca", "Cada hora"], 1, "Revisión periódica."]
      ]),
      res: ["Los productos hueso detienen dinero y espacio.", "Encuéntralos con el reporte de productos sin venta.", "Reubica, cambia, promueve, liquida o da de baja.", "No los vuelvas a comprar; usa pedidos por encargo.", "Recuperar efectivo es mejor que esperar."]
    },
    {
      id: "14-7", t: "Frutas y verduras: el producto más difícil", d: "Comprar, exhibir y vender frescos sin perder dinero.", min: 35,
      preg: "¿Por qué muchas tienditas no venden frutas y verduras… y por qué las que lo hacen bien atraen más clientes?",
      obj: ["Calcular el margen real de frescos con la merma.", "Comprar la cantidad adecuada.", "Exhibir y rotar frescos para vender más."],
      txt: `Frutas y verduras atraen clientes todos los días, pero tienen **merma alta** y precios que cambian diario.

## Comprar
- Compra **poco y seguido** (cada 2–3 días o diario en jitomate, aguacate, plátano).
- Lleva un registro de **cuánto vendes por día** de cada producto y cuánto tiras.
- Elige **madurez**: para vender hoy, maduro; para dentro de 3 días, un poco verde.
- Compara precios de la central de abasto o del proveedor cada semana.

## Exhibir
- Limpio, ordenado, con **precio por kilo** visible.
- Lo más fresco a la vista, pero aplicando PEPS (lo anterior adelante, si está en buen estado).
- Retira **cada mañana** lo dañado: una pieza podrida acelera las demás.
- Algunos productos no se mezclan (por ejemplo, plátano y aguacate maduran más rápido juntos por el etileno) {nv}.

## Precio con merma
**Precio = costo por kilo ÷ (1 − merma esperada) ÷ (1 − margen meta)**

Jitomate a $14/kg, merma esperada 12 %, margen meta 30 %:
14 ÷ 0.88 ÷ 0.70 = **$22.73** → $23 el kilo.

## Aprovechar lo maduro
- «Fruta para agua» o «para licuado» a precio menor.
- Bolsas de verdura picada para sopa (cuidando higiene).
- Precio especial al final del día.

## Medir
Registra cada semana: compras, ventas y merma por producto. Si un producto tiene merma mayor a la que soporta su precio, cómpralo menos o cambia su precio.`,
      dentro: `Los supermercados tienen la sección de frutas y verduras al inicio del recorrido porque transmite frescura y atrae, aunque es la de mayor merma. En México, muchas tiendas de descuento también la incluyen en formatos pequeños. La tiendita que la maneja bien se convierte en la «tienda de diario» de su colonia.`,
      ej: { tit: "El aguacate de Doña Lupe", txt: `Compraba 20 kg los lunes y tiraba 5 kg cada semana (25 %). Ahora compra 7 kg lunes, miércoles y viernes, y vende los maduros como «para hoy» con $5 de descuento. Merma: 1.5 kg por semana (7 %). Con el mismo precio, su utilidad semanal en aguacate pasa de $95 a **$310**.` },
      sim: "S4",
      vida: "Durante dos semanas anota de cada fruta y verdura: kilos comprados, vendidos y tirados. Calcula la merma de cada una.",
      err: ["Comprar mucho una vez por semana.", "No retirar lo dañado cada mañana.", "Fijar precio sin considerar la merma."],
      ejer: [["Costo $20/kg, merma 10 %, margen meta 25 %. ¿Precio?", "20 ÷ 0.90 ÷ 0.75 = $29.63."], ["Compras 30 kg y tiras 6 kg. ¿Merma?", "20 %."]],
      quiz: qz([
        ["num", "Costo $10/kg, merma 20 %, margen 20 %. ¿Precio por kilo?", 15.625, "$", "10 ÷ 0.8 ÷ 0.8."],
        ["vf", "En frescos conviene comprar poco y seguido.", true, "Reduce la merma."],
        ["om", "¿Qué se hace cada mañana con los frescos?", ["Nada", "Retirar lo dañado", "Mezclar todo", "Subir precios"], 1, "Una pieza podrida acelera las demás."],
        ["num", "Compras 25 kg y tiras 5 kg. ¿Merma en %?", 20, "%", "5 ÷ 25."],
        ["vf", "Los supermercados ponen frutas y verduras al inicio porque atraen y transmiten frescura.", true, "Aunque es la sección de mayor merma."]
      ]),
      res: ["Frutas y verduras atraen clientes pero tienen merma alta.", "Compra poco y seguido, según tus ventas.", "Exhibe limpio y retira lo dañado a diario.", "Precio = costo ÷ (1 − merma) ÷ (1 − margen).", "Mide compras, ventas y merma por producto."]
    }
  ]
});
