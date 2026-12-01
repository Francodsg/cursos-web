registrarModulo({
  id: 17, nivel: 4, quizMin: 25,
  titulo: "Mercado, precios y canales",
  desc: "Cómo se lanza una tarjeta gráfica, por qué el precio de lista casi nunca es el precio real, qué riesgos y oportunidades tiene el mercado de segunda mano, cómo se reparten el mercado NVIDIA, AMD e Intel, y qué hay que saber para comprar en Latinoamérica y España.",
  objetivos: ["Describir las etapas de un lanzamiento.", "Explicar la diferencia entre precio de lista y precio real.", "Evaluar una tarjeta usada con una lista de revisión.", "Interpretar las cuotas de mercado.", "Calcular el costo de importar o comprar una tarjeta en tu país."],
  actividad: { min: 40, titulo: "Lista de revisión para comprar usado",
    texto: "Escribe tu propia lista de revisión para comprar una tarjeta gráfica usada, con al menos 12 puntos agrupados en: antes de ir, durante la prueba y al pagar. Luego aplícala a un anuncio real de un sitio de compraventa de tu país (sin comprar) y decide si la tarjeta valdría la pena.",
    pasos: ["Antes de ir: modelo exacto, precio de mercado nuevo y usado, historial del vendedor.", "Durante la prueba: revisión física, conectores, ventiladores, prueba de estrés, temperaturas, artefactos.", "Al pagar: factura o comprobante, garantía restante, método de pago seguro.", "Aplica la lista a un anuncio y anota tu decisión."],
    solucion: "Una buena lista incluye: confirmar el modelo con fotos de la etiqueta y número de serie; comparar el precio con nuevas y con otras usadas; preguntar por el uso (juegos, minería, IA); revisar pines PCIe y conectores de energía (sin quemaduras ni plástico derretido), tornillos con marcas, polvo y olor a quemado; probar en persona con un juego o una prueba de estrés de 15–20 minutos vigilando temperaturas y frecuencias (GPU-Z, HWiNFO); comprobar que los ventiladores giren sin ruidos; buscar artefactos en pantalla; verificar si la garantía es transferible; pagar con un método que permita reclamar y nunca por adelantado a desconocidos." },
  lecciones: [
["17.1", "Cómo se lanza una GPU: anuncio, embargo de reseñas, existencias", 40, false, `
? ¿Por qué las tarjetas gráficas nuevas se agotan en minutos el día de su lanzamiento?
> Describir las etapas de un lanzamiento de una GPU.
> Explicar qué es el embargo de reseñas y para qué sirve.
> Analizar por qué hay escasez en los primeros días.
## Antes del anuncio
Un lanzamiento empieza **meses antes**. NVIDIA fabrica chips en TSMC (lección 13.3), entrega a las marcas socias información técnica, chips de muestra y luego chips de producción. Las marcas diseñan sus modelos, fabrican y envían cajas a distribuidores en todo el mundo. Todo esto se hace bajo **acuerdos de confidencialidad**. Aun así, suele haber **filtraciones** de nombres, especificaciones y fotos.
## El anuncio
NVIDIA suele presentar sus nuevas GeForce en un **evento**: una conferencia en línea o en ferias como **CES** (Las Vegas, enero) o **Computex** (Taipéi, mayo-junio). Jensen Huang presenta la arquitectura, los modelos, los precios de lista y las fechas. Las presentaciones destacan mejoras con **DLSS y generación de fotogramas**, lo que a veces genera polémica cuando se compara rendimiento con y sin esas técnicas.
## El embargo de reseñas
Los medios especializados (sitios web y canales de video) reciben tarjetas **antes** del lanzamiento para probarlas, pero se comprometen a no publicar hasta una fecha y hora fijas: el **embargo**. Así, todos publican al mismo tiempo, con suficiente tiempo de prueba. Algunas veces hay dos embargos: uno para los modelos Founders Edition (o de precio de lista) y otro para los modelos personalizados. Las reseñas independientes son la mejor fuente para saber el rendimiento real (lección 18.3).
## El día de la venta
En la fecha de lanzamiento, las tiendas abren la venta a una hora exacta. Con modelos muy esperados:
- la **demanda inicial** supera las existencias (muchos aficionados quieren ser los primeros);
- los **revendedores** usan programas automáticos (*bots*) para comprar muchas unidades;
- las tiendas aplican límites por persona, filas virtuales o sorteos;
- los modelos a **precio de lista** se agotan primero, porque las marcas suelen enviar más unidades de modelos caros.
En las semanas siguientes llegan más envíos y la situación suele normalizarse, aunque en 2020–2021 tardó más de un año.
## Lanzamientos escalonados
NVIDIA no lanza toda la serie a la vez: primero los modelos de gama alta (con más margen y más interés) y después, a lo largo de meses, los de gama media y de entrada. La serie RTX 50 empezó con la 5090 y la 5080 en enero de 2025 y terminó con la 5050 en julio.
! Embargo de reseñas | Acuerdo por el cual los medios reciben las tarjetas antes del lanzamiento para probarlas, pero no pueden publicar sus resultados hasta una fecha y hora fijas. Permite que las reseñas independientes salgan al mismo tiempo, normalmente uno o dos días antes de la venta.
@ La «RTX Ejemplo» se anuncia en Computex, en Taipéi. Tres semanas después termina el embargo y salen 50 reseñas el mismo día; al día siguiente, a las 8 de la mañana, se abre la venta y los modelos a precio de lista se agotan en 20 minutos.
# El lanzamiento de la RTX 5090 | NVIDIA anunció la RTX 5090 en CES el 6 de enero de 2025, el embargo de las reseñas de la Founders Edition terminó el 23 de enero y la venta empezó el 30 de enero. Muchas tiendas reportaron existencias muy limitadas y la tarjeta se agotó en minutos en varios países. | Comunicados de NVIDIA y cobertura de medios especializados (enero de 2025).
% Etapas de un lanzamiento | 2025 | Práctica habitual de la industria
| Etapa | Cuándo |
| Fabricación de chips y tarjetas | Meses antes |
| Anuncio oficial | Semanas antes (CES, Computex o evento propio) |
| Fin del embargo de reseñas | Días antes de la venta |
| Inicio de la venta | Fecha y hora fijas |
| Lanzamiento de modelos menores | Semanas o meses después |
~ «Si se agotó, es porque fabricaron muy pocas.» Influyen la demanda inicial, los revendedores y la distribución.
~ «El rendimiento del anuncio es el real.» Las presentaciones eligen las mejores condiciones; las reseñas independientes son más confiables.
~ «Todos los modelos salen el mismo día.» Los lanzamientos son escalonados.
* Busca cuándo se anunciaron y salieron a la venta dos tarjetas recientes. Calcula los días entre el anuncio, el fin del embargo y la venta. | Ejemplo con la RTX 5090: anuncio el 6 de enero de 2025, fin del embargo el 23 de enero (17 días después) y venta el 30 de enero (24 días después del anuncio y 7 después del embargo).
Q: ¿Qué es el embargo de reseñas? | Una prohibición de vender | *El compromiso de los medios de no publicar sus pruebas hasta una fecha fija | Un impuesto | Una garantía | Permite que todos publiquen al mismo tiempo.
Q: ¿En qué ferias suele presentar NVIDIA sus productos? | Mundial de fútbol | *CES y Computex | Feria del libro | Festival de Cannes | CES en Las Vegas y Computex en Taipéi.
VF: Los modelos a precio de lista suelen agotarse primero en un lanzamiento. | V | Las marcas envían más unidades de modelos caros.
Q: ¿Por qué NVIDIA lanza primero la gama alta? | Porque es más barata | *Porque tiene más margen y más interés de los aficionados | Porque es más fácil de fabricar | Por costumbre | Luego vienen los modelos menores.
O: Ordena las etapas de un lanzamiento. | Fabricación de chips y tarjetas ; Anuncio oficial ; Fin del embargo de reseñas ; Inicio de la venta | De meses antes al día de la venta.
= Un lanzamiento se prepara meses antes, en secreto.
= NVIDIA anuncia en eventos como CES o Computex.
= El embargo hace que las reseñas salgan al mismo tiempo.
= El día de venta, la demanda y los revendedores agotan las existencias.
= Los modelos se lanzan de forma escalonada.
& lanzamiento, embargo de reseñas, CES, Computex, revendedor, bot, filtración
`],
["17.2", "Precio de lista (MSRP) frente a precio real; revendedores", 40, true, `
? Si NVIDIA dice que una tarjeta cuesta 549 dólares, ¿por qué en la tienda está a 650?
> Definir el precio de lista (MSRP) y diferenciarlo del precio real.
> Explicar por qué los precios reales suben o bajan.
> Analizar el fenómeno de la reventa y cómo protegerse.
## Precio de lista
El **precio de lista** o **precio sugerido** (en inglés MSRP, *Manufacturer's Suggested Retail Price*) es el precio que el fabricante **recomienda**. NVIDIA anuncia un precio de lista para cada modelo (sin impuestos, en EE. UU.) y vende sus Founders Edition a ese precio donde las vende. Pero las tiendas y las marcas socias son libres de vender a otro precio.
## Por qué el precio real cambia
- **Modelos de marcas socias:** muchos cuestan más que el precio de lista por tener mejor disipador o diseño. Solo algunos modelos básicos se venden al precio de lista.
- **Oferta y demanda:** si hay pocas unidades y mucha demanda, el precio sube; si sobran, baja (con ofertas).
- **Costos:** aranceles, tipo de cambio, transporte y el costo de la memoria cambian lo que cuesta producir y traer la tarjeta.
- **Impuestos:** en EE. UU. el precio de lista no incluye el impuesto a las ventas; en México (16 % de IVA) y España (21 % de IVA) el precio de la tienda ya lo incluye, así que siempre parece más alto.
- **Márgenes locales** de distribuidores y tiendas.
En 2025, varias tarjetas RTX 50 y Radeon RX 9000 se vendieron durante meses por encima de su precio de lista, sobre todo en los primeros días; después fueron acercándose o bajando en algunos países.
## La reventa
En épocas de escasez aparecen los **revendedores** (*scalpers*): compran tarjetas al precio de tienda y las revenden mucho más caras en sitios de compraventa. En 2020–2021 se revendieron tarjetas al **doble** o más. Usan **bots** que compran en milisegundos cuando una tienda pone existencias. Las tiendas respondieron con límites por persona, verificación, filas virtuales, sorteos y ventas solo a clientes registrados. NVIDIA también vendió Founders Edition por sistemas de invitación en algunos lanzamientos.
## Cómo protegerte
- Compara el precio con el de lista **más impuestos** y con otras tiendas.
- Revisa el **historial de precios** de la tarjeta (hay sitios que lo registran).
- Desconfía de ofertas demasiado buenas en sitios desconocidos (pueden ser **fraudes**).
- Si no tienes prisa, espera unas semanas después del lanzamiento: suele haber más existencias.
- Considera la **generación anterior** o la competencia si sus precios son mejores.
! Precio de lista (MSRP) | Precio sugerido por el fabricante, sin impuestos en EE. UU. El precio real depende de la marca socia, la oferta y la demanda, los aranceles, el tipo de cambio, los impuestos y los márgenes locales. En épocas de escasez, los revendedores venden muy por encima.
@ La «RTX Ejemplo» tiene un precio de lista de 549 dólares. En su primera semana se vende en México a unos 13.500 pesos (con IVA) y en España a unos 665 euros; dos meses después baja a unos 11.500 pesos y 590 euros.
# La reventa en 2020–2021 | Durante el lanzamiento de las RTX 30 y las consolas PS5 y Xbox Series, medios como The Verge y Tom's Hardware documentaron reventas al doble del precio de lista o más en sitios de subastas, y el uso de bots para comprar en tiendas en línea. Algunas tiendas empezaron a vender por sorteo o invitación. | Reportes de medios especializados (2020–2021).
% Del precio de lista al precio en tienda (ejemplo) | Ejemplo del curso | Supuestos: precio de lista de 549 USD; tipos de cambio de ejemplo (18,5 MXN y 0,87 € por dólar)
| Paso | México | España |
| Precio de lista convertido | 10.157 MXN | 478 € |
| + margen de marca, distribución y tienda (≈ 15 %) | 11.680 MXN | 550 € |
| + IVA (16 % / 21 %) | 13.549 MXN | 665 € |
~ «El precio de lista incluye impuestos.» En EE. UU. no; en México y España el precio de tienda sí.
~ «Comprar a un revendedor es la única opción.» Esperar unas semanas suele bastar.
~ «Si es muy barato en un sitio desconocido, es una ganga.» Puede ser un fraude.
* Calcula el precio en tu país de una tarjeta de 749 dólares de lista, usando el tipo de cambio actual, un 15 % de margen local y el IVA de tu país. Compáralo con el precio real en una tienda. | Ejemplo con 18,5 MXN/USD: 749 × 18,5 = 13.857 MXN; × 1,15 = 15.935; × 1,16 = 18.485 MXN. Con 0,87 €/USD: 749 × 0,87 = 652 €; × 1,15 = 750; × 1,21 = 907 €. Compara con la tienda: si es mucho más caro, puede haber escasez o un margen alto.
N: Una tarjeta cuesta 10.000 pesos antes de IVA. ¿Cuánto cuesta con el 16 % de IVA? | 11600 | 0 | MXN | 10.000 × 1,16 = 11.600.
Q: ¿Qué es el MSRP? | El precio mínimo legal | *El precio sugerido por el fabricante | El precio de la reventa | El costo de fabricación | Manufacturer's Suggested Retail Price.
VF: En EE. UU., el precio de lista de una tarjeta no incluye el impuesto a las ventas. | V | En México y España el precio de tienda incluye el IVA.
Q: ¿Qué hacían los revendedores en 2020–2021? | Reparaban tarjetas | *Compraban con bots y revendían al doble o más | Fabricaban tarjetas | Donaban equipos | Fue muy difícil comprar a precio normal.
Q: ¿Cuál es una buena forma de evitar pagar de más? | Comprar en el primer minuto a cualquier precio | *Comparar con el precio de lista más impuestos y esperar unas semanas si no hay prisa | Comprar a desconocidos por adelantado | Pagar al revendedor | Las existencias suelen aumentar.
= El precio de lista es sugerido; el real puede ser mayor o menor.
= Influyen la marca, la demanda, los aranceles, el tipo de cambio, los impuestos y los márgenes.
= En México y España el precio de tienda incluye IVA (16 % y 21 %).
= En escasez, los revendedores venden muy caro.
= Compara, revisa historial de precios y desconfía de ofertas sospechosas.
& precio de lista, MSRP, revendedor, IVA, tipo de cambio, arancel, fraude
`],
["17.3", "Segunda mano y tarjetas que se usaron para minar", 40, false, `
? ¿Comprarías una tarjeta usada que estuvo encendida día y noche minando criptomonedas?
> Evaluar ventajas y riesgos de comprar una tarjeta usada.
> Explicar qué desgaste sufre una tarjeta y por qué.
> Aplicar una revisión antes de comprar.
## Por qué comprar usado
Una tarjeta usada puede costar mucho menos que una nueva, sobre todo cuando sale una generación nueva y muchos jugadores venden la anterior. Es una buena opción para presupuestos ajustados, siempre que se compre con cuidado.
## ¿Qué se desgasta?
Los chips casi no se «gastan» con el uso normal: un chip bien enfriado puede durar muchos años. Lo que más sufre es:
- **Ventiladores:** tienen rodamientos que se desgastan; hacen ruido o dejan de girar. Suelen poder reemplazarse.
- **Pasta y almohadillas térmicas:** se secan con los años; la tarjeta se calienta más. Se pueden cambiar (con cuidado).
- **Condensadores y componentes de energía:** el calor constante los envejece.
- **Conectores:** pueden dañarse por mal uso.
- **Daños por overclock extremo** o por modificaciones del BIOS.
## ¿Y las tarjetas de minería?
Tras la Fusión de Ethereum (2022) aparecieron muchas tarjetas que se usaron para minar. Mitos y realidades:
- Muchos mineros **bajaban el voltaje** y la potencia para ahorrar electricidad, y mantenían temperaturas estables: eso es **menos dañino** que los ciclos de calentar y enfriar de un uso de juegos.
- Pero estuvieron encendidas **24 horas al día**, a veces en lugares con polvo o humedad, y sus **ventiladores** suelen estar muy gastados.
- A veces les cambiaban el BIOS para minar mejor, lo que puede causar problemas si no se restaura.
Pruebas de medios como Linus Tech Tips y otros encontraron que muchas tarjetas de minería rendían igual que nuevas en juegos, aunque con ventiladores o pasta térmica más gastados. La clave es **revisar cada tarjeta**.
## Revisión antes de comprar
- Pide el **modelo exacto** y fotos de la etiqueta con el número de serie.
- Revisa físicamente: pines dorados del PCIe sin rayas fuertes, conectores de energía **sin quemaduras**, tornillos sin marcas de haber sido abiertos (si no lo dice el vendedor), sin polvo excesivo ni olor a quemado.
- **Pruébala** en persona: un juego o una prueba de estrés de 15–20 minutos, con programas como **GPU-Z** o **HWiNFO** para ver temperaturas, frecuencias y que el modelo coincida.
- Busca **artefactos**: puntos, líneas o colores raros en pantalla (señal de problemas en la memoria o el chip).
- Pregunta por la **garantía**: algunas marcas permiten transferirla con la factura.
- Paga con un método seguro y nunca por adelantado a desconocidos.
! Comprar una tarjeta usada | Puede ahorrar mucho dinero. Los chips casi no se gastan, pero sí los ventiladores, la pasta térmica, los componentes de energía y los conectores. Las tarjetas de minería no son necesariamente malas, pero cada una debe revisarse y probarse antes de pagar.
@ Dos años después de su lanzamiento, una «RTX Ejemplo» usada aparece en un sitio de compraventa de Santiago de Chile al 55 % de su precio original. El comprador la prueba 20 minutos, revisa temperaturas y conectores, y la compra con su factura para conservar la garantía.
# Pruebas con tarjetas de minería | Tras la Fusión de Ethereum en 2022, varios medios especializados compararon tarjetas usadas en minería con tarjetas nuevas del mismo modelo y encontraron, en muchos casos, un rendimiento en juegos muy similar, con diferencias principalmente en el estado de los ventiladores y de la pasta térmica. | Pruebas publicadas por Linus Tech Tips y otros medios (2022).
% Qué revisar en una tarjeta usada | 2025 | Recomendaciones habituales de técnicos y reseñas
| Parte | Qué revisar |
| Ventiladores | Que giren sin ruidos ni vibraciones |
| Conectores de energía | Sin quemaduras ni plástico derretido |
| Pines PCIe | Limpios, sin daños |
| Temperaturas | Normales en una prueba de 15–20 minutos |
| Imagen | Sin artefactos (puntos, líneas, colores raros) |
| Garantía | Si queda y si es transferible |
~ «Una tarjeta de minería siempre está arruinada.» Muchas funcionan bien; hay que revisarlas.
~ «Los chips se desgastan rápido con el uso.» Con buena refrigeración duran muchos años; se desgastan más otras piezas.
~ «Si enciende, está bien.» Hay que probarla bajo carga y revisar temperaturas y artefactos.
* Calcula el ahorro: una tarjeta nueva cuesta 12.000 pesos y una usada del mismo modelo 7.500. Si tuvieras que cambiarle los ventiladores (800 pesos) y la pasta térmica (300), ¿cuánto ahorrarías? ¿Vale la pena sin garantía? | Costo total usada: 7.500 + 800 + 300 = 8.600 pesos. Ahorro: 12.000 − 8.600 = 3.400 pesos (28 %). Vale la pena si la prueba fue buena y aceptas el riesgo de no tener garantía; si la diferencia fuera pequeña, convendría la nueva.
Q: ¿Qué parte de una tarjeta usada suele desgastarse más? | El chip | *Los ventiladores | El logotipo | La caja | Sus rodamientos se gastan.
Q: ¿Por qué algunas tarjetas de minería no están tan dañadas como se cree? | Porque no se usaron | *Porque muchos mineros bajaban el voltaje y mantenían temperaturas estables | Porque eran de otro material | Porque no tenían ventiladores | Los ciclos de calor dañan más.
VF: Los artefactos en pantalla pueden indicar problemas en la memoria o en el chip. | V | Puntos, líneas o colores raros.
Q: ¿Qué programa ayuda a revisar temperaturas, frecuencias y el modelo de una tarjeta? | Un procesador de texto | *GPU-Z o HWiNFO | Un navegador | Un reproductor de música | Muestran sensores y datos del chip.
Q: ¿Cuál es una práctica segura al comprar usado? | Pagar por adelantado a un desconocido | *Probar la tarjeta en persona y pagar con un método que permita reclamar | Comprar sin ver fotos | No pedir factura | Evita fraudes.
= Comprar usado puede ahorrar mucho dinero.
= Se desgastan más los ventiladores, la pasta térmica, la energía y los conectores.
= Las tarjetas de minería no son necesariamente malas, pero hay que revisarlas.
= Prueba la tarjeta bajo carga, revisa temperaturas y artefactos.
= Pide factura, revisa la garantía y paga de forma segura.
& segunda mano, minería, artefacto, GPU-Z, HWiNFO, pasta térmica, garantía
`],
["17.4", "Cuotas de mercado: NVIDIA, AMD e Intel", 35, false, `
? De cada 10 tarjetas gráficas dedicadas que se venden para PC, ¿cuántas son de NVIDIA?
> Interpretar las cuotas de mercado de GPU dedicadas.
> Diferenciar cuota de unidades, de ingresos y de base instalada.
> Explicar por qué NVIDIA domina y cómo intentan crecer AMD e Intel.
## Qué es la cuota de mercado
La **cuota de mercado** es el porcentaje de un mercado que tiene una empresa. Puede medirse de varias formas:
- **Por unidades enviadas:** cuántas GPU vendió cada fabricante a las marcas y armadores en un periodo.
- **Por ingresos:** cuánto dinero facturó cada uno.
- **Por base instalada:** cuántos equipos en uso tienen cada marca (como la encuesta de Steam, lección 2.1).
Cada medición cuenta una historia distinta: por ejemplo, NVIDIA tiene más cuota por ingresos que por unidades, porque vende muchas tarjetas caras.
## GPU dedicadas para PC
Según la firma **Jon Peddie Research** (JPR), que publica datos trimestrales, NVIDIA ha tenido en los últimos años alrededor del **80–90 %** de los envíos de GPU dedicadas para PC (de escritorio y de laptops), AMD alrededor del **10–20 %** e Intel una pequeña parte que creció desde 2022. Las cifras cambian cada trimestre: por ejemplo, se reportaron trimestres de 2025 en que NVIDIA superó el 90 %.
## GPU en general (incluidas las integradas)
Si se cuentan **todas** las GPU de PC, incluidas las integradas en los procesadores, **Intel** es el mayor fabricante por unidades, porque casi todos sus procesadores incluyen gráficos; AMD tiene una parte importante por sus procesadores con gráficos Radeon, y NVIDIA, solo las dedicadas.
## Centros de datos
En aceleradores para IA, NVIDIA tiene una posición dominante; muchos analistas estiman su participación en más del **80–90 %** de los ingresos de GPU para centros de datos en 2023–2025, con AMD (serie Instinct) creciendo y los chips propios de las nubes (TPU, Trainium) como otra competencia (lección 25.4).
## Por qué domina NVIDIA
- Liderazgo en **rendimiento** en gama alta.
- **Software**: DLSS, drivers, NVIDIA App, CUDA.
- **Marca** fuerte entre jugadores.
- Relaciones con **fabricantes de laptops** (gran parte del mercado son laptops gamer, donde NVIDIA es casi la única opción).
## Cómo intentan crecer AMD e Intel
- **Precios** más bajos y **más VRAM** en gama media.
- Tecnologías abiertas (FSR de AMD funciona en tarjetas de otras marcas).
- Mejoras de drivers (Intel mejoró mucho los suyos desde 2022).
- Para AMD, sus chips de **consolas** y sus procesadores con buenos gráficos integrados.
! Cuota de mercado | Porcentaje de un mercado que tiene una empresa, medido por unidades, ingresos o base instalada. En GPU dedicadas para PC, NVIDIA ha tenido alrededor del 80–90 % de los envíos en los últimos años; AMD la mayor parte del resto e Intel una porción pequeña.
@ En nuestra historia, la «RTX Ejemplo» se vende más que sus rivales de AMD e Intel en el mismo precio, en parte por la marca y por DLSS, aunque en algunas reseñas la Radeon equivalente rinde más por peso.
# Datos de Jon Peddie Research | Jon Peddie Research publica cada trimestre la participación de NVIDIA, AMD e Intel en los envíos de GPU dedicadas para PC. En varios trimestres de 2024 y 2025 informó participaciones de NVIDIA de entre el 80 y más del 90 %, con AMD como segunda e Intel con una cuota pequeña. | Jon Peddie Research, informes trimestrales del mercado de tarjetas gráficas (2024–2025).
% Participación aproximada en GPU dedicadas para PC (envíos) | 2025 | Jon Peddie Research; varía cada trimestre
| Fabricante | Participación aproximada |
| NVIDIA | alrededor de 80–90 % o más |
| AMD | alrededor de 8–17 % |
| Intel | alrededor de 0–4 % |
~ «Intel no fabrica GPU.» Es el mayor fabricante de GPU de PC si se cuentan las integradas.
~ «Cuota de mercado es solo una cifra.» Cambia según se mida por unidades, ingresos o base instalada.
~ «AMD no vende tarjetas.» Es la segunda en GPU dedicadas y domina las consolas.
* Si en un trimestre se envían 9 millones de GPU dedicadas para PC y NVIDIA tiene el 88 %, AMD el 10 % e Intel el 2 %, ¿cuántas envió cada una? | NVIDIA: 9 × 0,88 = 7,92 millones. AMD: 0,9 millones. Intel: 0,18 millones.
N: Si se envían 10 millones de GPU dedicadas y NVIDIA tiene el 85 %, ¿cuántos millones envió NVIDIA? | 8,5 | 1 | millones | 10 × 0,85 = 8,5.
Q: ¿Qué firma publica datos trimestrales de cuotas de GPU? | Steam | *Jon Peddie Research | ASML | JEDEC | JPR mide envíos de GPU.
VF: Si se cuentan también las GPU integradas, Intel es el mayor fabricante de GPU de PC por unidades. | V | Casi todos sus procesadores las incluyen.
Q: ¿Por qué NVIDIA tiene más cuota por ingresos que por unidades? | Porque vende más barato | *Porque vende muchas tarjetas caras | Porque no vende tarjetas | Porque lo calcula distinto | Sus modelos de gama alta elevan los ingresos.
Q: ¿Cuál es una estrategia de AMD e Intel para crecer? | Subir precios | *Ofrecer precios más bajos y más VRAM en gama media | Dejar de hacer drivers | Vender solo en EE. UU. | También tecnologías abiertas como FSR.
= La cuota de mercado se mide por unidades, ingresos o base instalada.
= NVIDIA tiene alrededor del 80–90 % de las GPU dedicadas para PC.
= Con las integradas, Intel es el mayor por unidades.
= NVIDIA domina también los aceleradores de centros de datos.
= AMD e Intel compiten con precio, VRAM y tecnologías abiertas.
& cuota de mercado, Jon Peddie Research, base instalada, GPU dedicada, GPU integrada
`],
["17.5", "Comprar en Latinoamérica y España: importación, impuestos y garantía", 40, false, `
? ¿Conviene comprar una tarjeta en EE. UU. y traerla, o comprarla en tu país?
> Calcular el costo de comprar en el extranjero frente a comprar localmente.
> Explicar el papel de los impuestos, aranceles y tipo de cambio.
> Valorar la importancia de la garantía y los derechos del consumidor.
## Por qué los precios cambian tanto entre países
Una misma tarjeta puede costar muy distinto en México, Colombia, Argentina, Chile, Perú o España. Influyen:
- **El tipo de cambio:** las tarjetas se cotizan en dólares; si la moneda local se debilita, sube el precio.
- **Impuestos al consumo:** IVA del **16 %** en México, **21 %** en España, **19 %** en Colombia y en Chile, **18 %** en Perú (IGV), **21 %** en Argentina, entre otros; algunos países tienen impuestos adicionales a la electrónica o a las compras en el exterior.
- **Aranceles de importación:** varían por país y tipo de producto.
- **Logística y distribuidores:** más intermediarios y menos competencia elevan los precios.
- **Disponibilidad:** algunos modelos llegan tarde o no llegan.
## ¿Comprar en el extranjero?
Puede parecer más barato comprar en EE. UU., pero hay que sumar:
- el **impuesto a las ventas** del estado donde se compra;
- el **envío** internacional o el costo de traerla en un viaje;
- los **impuestos y aranceles** al ingresar al país (en México hay una franquicia para viajeros con un monto máximo y reglas de la aduana; en compras por paquetería se aplican impuestos según el valor);
- el riesgo de **daños** en el transporte;
- y, sobre todo, la **garantía**: muchas marcas solo dan garantía en el país de compra, o exigen enviar la tarjeta al extranjero para hacerla válida.
## La garantía y tus derechos
- En **España** y la Unión Europea, la ley obliga a una **garantía mínima de 3 años** para productos nuevos comprados desde 2022 (antes eran 2), que se reclama primero a la tienda.
- En **México**, la **Profeco** protege al consumidor y exige que los productos tengan garantía por escrito y que se respete; las marcas suelen ofrecer de 1 a 3 años.
- En otros países de Latinoamérica existen leyes de protección al consumidor con plazos y procedimientos distintos.
Guarda siempre la **factura** o el comprobante, registra el producto si la marca lo pide y no lo abras ni lo modifiques si eso anula la garantía.
## Comprar en línea
Las grandes tiendas en línea y los sitios de comercio electrónico ofrecen buenos precios, pero:
- revisa que el **vendedor** sea confiable (calificaciones, años de actividad);
- verifica si el producto es **nuevo, reacondicionado o usado**;
- confirma si la garantía es **local**;
- desconfía de precios muy por debajo del mercado.
! Comprar en tu país o en el extranjero | El precio final depende del tipo de cambio, los impuestos (IVA del 16 % en México, 21 % en España), los aranceles, la logística y la garantía. Comprar fuera puede parecer barato, pero al sumar impuestos, envío y riesgos de garantía, muchas veces conviene comprar localmente.
@ Un estudiante de Monterrey piensa comprar la «RTX Ejemplo» en Texas a 549 dólares más impuestos, pero al sumar el impuesto de Texas, el costo de llevarla y el riesgo de que la garantía solo valga en EE. UU., decide comprarla en México con factura.
# La garantía de 3 años en España | Desde el 1 de enero de 2022, la reforma de la Ley General para la Defensa de los Consumidores y Usuarios en España amplió de 2 a 3 años la garantía legal de los productos nuevos comprados a partir de esa fecha. | Real Decreto-ley 7/2021 (España); Ministerio de Consumo.
% Impuesto al consumo en algunos países | 2025 | Autoridades fiscales de cada país; tasas generales, pueden cambiar
| País | Impuesto general |
| México | IVA 16 % |
| España | IVA 21 % |
| Colombia | IVA 19 % |
| Chile | IVA 19 % |
| Perú | IGV 18 % |
| Argentina | IVA 21 % |
~ «Siempre es más barato comprar en EE. UU.» Al sumar impuestos, envío y garantía, muchas veces no.
~ «La garantía es igual en todos los países.» Depende de la marca y de la ley de cada país.
~ «Sin factura también hay garantía.» Casi siempre necesitas el comprobante.
* Compara: una tarjeta cuesta 549 USD en EE. UU. con 8 % de impuesto de venta; traerla te cuesta 30 USD de envío y en tu país pagarías 16 % de impuestos sobre su valor. En tu país cuesta 12.900 pesos con IVA. Con 18,5 pesos por dólar, ¿qué conviene? | EE. UU.: 549 × 1,08 = 592,9 + 30 = 622,9 USD; × 1,16 = 722,6 USD ≈ 13.368 pesos. En el país: 12.900 pesos con garantía local. Conviene comprar localmente.
N: Una tarjeta cuesta 500 euros antes de IVA en España. ¿Cuánto cuesta con el 21 % de IVA? | 605 | 0 | € | 500 × 1,21 = 605 €.
Q: ¿Qué tasa general de IVA tiene México? | 10 % | *16 % | 21 % | 25 % | En España es del 21 %.
VF: En España la garantía legal de los productos nuevos comprados desde 2022 es de 3 años. | V | Antes era de 2 años.
Q: ¿Qué institución protege a los consumidores en México? | SAT | *Profeco | IMSS | Banxico | La Procuraduría Federal del Consumidor.
Q: ¿Qué riesgo tiene comprar una tarjeta en el extranjero? | Que sea más rápida | *Que la garantía no sea válida en tu país | Que sea demasiado barata | Ninguno | Además de impuestos y envío.
= El precio varía por tipo de cambio, impuestos, aranceles, logística y disponibilidad.
= IVA: 16 % en México, 21 % en España, 19 % en Colombia y Chile, 18 % en Perú.
= Comprar fuera exige sumar impuestos, envío y riesgos de garantía.
= En España la garantía legal es de 3 años; en México protege la Profeco.
= Guarda la factura y compra a vendedores confiables.
& IVA, arancel, tipo de cambio, garantía, Profeco, derechos del consumidor, importación
`]
  ],
  extra: `
Q: ¿Qué es un «bot» de compra? | Un robot de limpieza | *Un programa que compra automáticamente en tiendas en línea en cuanto hay existencias | Un tipo de tarjeta | Un ventilador | Los revendedores los usan.
VF: El precio real de una tarjeta puede bajar por debajo del precio de lista cuando sobran existencias. | V | Hay ofertas cuando la demanda baja.
N: Una tarjeta usada cuesta el 55 % de una nueva de 12.000 pesos. ¿Cuánto cuesta? | 6600 | 0 | MXN | 12.000 × 0,55 = 6.600.
Q: ¿Qué medición de cuota de mercado usa la encuesta de hardware de Steam? | Envíos | Ingresos | *Base instalada entre sus usuarios | Precio | Mide qué GPU tienen los jugadores que la usan.
O: Ordena del precio más bajo al más alto (ejemplo típico). | Precio de lista en EE. UU. sin impuestos ; Precio con márgenes locales ; Precio con IVA en tienda ; Precio de un revendedor en escasez | Cada paso suma costos o márgenes.
`
});
