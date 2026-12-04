// M27. Lo que la tiendita aprende de las cadenas
registrarModulo({
  id: "m27", n: 27, nivel: 7, titulo: "Lo que la tiendita aprende de las cadenas", quizMin: 25, quizN: 20,
  objetivo: "Extraer lecciones aplicables de Soriana, Chedraui y Supercito, Costco, Smart & Final, las tiendas de descuento (Neto, 3B, Bara) y los mercados públicos; aprender a competir sin pelear por precio y a aliarse con otros tenderos.",
  clave: "soriana formatos metros cuadrados chedraui supercito proximidad costco membresia smart final mayoreo neto 3b bara descuento mercados publicos locatarios competir sin pelear por precio alianzas compras en grupo",
  actividades: ["Elige la cadena más cercana a tu tienda y escribe tres cosas que hace mejor que tú y tres que tú haces mejor.", "Habla con dos tenderos de tu zona sobre la posibilidad de comprar juntos un producto A."],
  sims: ["S9", "S15"], herr: ["C15", "C17"], gen: ["ticket"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "¿Qué formato de Chedraui compite en proximidad con las tienditas?", ["Supercito", "City Club", "Express", "Bara"], 0, "335 tiendas al cierre de 2025."],
    ["vf", "Una tiendita debe competir con la tienda de descuento bajando todos sus precios.", false, "Debe competir en lo que el descuento no hace."],
    ["om", "Comprar en grupo con otros tenderos sirve para…", ["Conseguir mejores precios por volumen", "Pagar menos IVA", "Evitar el SAT", "Nada"], 0, "Poder de negociación."]
  ]),
  lecciones: [
    {
      id: "27-1", e: true, t: "Soriana: formatos y metros cuadrados", d: "Ganar más con menos espacio.", min: 35,
      preg: "¿Por qué una cadena grande cerraría tiendas si quiere ganar más?",
      obj: ["Conocer los formatos de Soriana y sus cambios recientes.", "Entender la lógica de ventas y utilidad por metro cuadrado.", "Aplicarla a los anaqueles de tu tienda."],
      txt: `## Los datos
Al cierre de 2025, Soriana operaba **820 tiendas** {oficial}: 372 Híper, 136 Súper, 165 Mercado, 106 Express y 41 City Club, con más de 4.1 millones de m² de piso de venta {secundaria}. En 2026 anunció el cierre de unas 20 tiendas y la reducción de otras 60; a septiembre tenía **801** {secundaria}. Reportó **ventas menores y utilidad mayor** {secundaria}.

Fuentes: [Soriana en la BMV](https://www.bmv.com.mx/docs-pub/eventemi/eventemi_1535499_1.pdf), [Expansión, 2026](https://expansion.mx/empresas/2026/10/30/soriana-recorta-superficie-comercial-reporte-trimestral-2026).

## La lógica
- Un metro cuadrado que **no vende** cuesta: renta, luz, limpieza, personal, inventario.
- Reducir superficie o cerrar tiendas débiles puede **subir la utilidad** aunque bajen las ventas.
- Cada formato tiene un cliente: híper para la compra grande, Express para la compra rápida, Mercado para precio, City Club para mayoreo con membresía.

## Para tu tienda
1. Calcula **ventas por metro de anaquel** de cada categoría (lección 6.4).
2. Identifica tus «metros muertos».
3. Reduce o elimina lo que no paga su espacio y dale ese lugar a productos A o de margen.
4. Define **tu formato**: ¿eres tienda de compra rápida, de despensa, de precio? No intentes ser todo.`,
      dentro: `Los informes de Soriana permiten ver cómo una empresa de cientos de tiendas ajusta su red: cierra lo que no rinde, achica lo que sobra y conserva los formatos que funcionan. Es la misma decisión que una tiendita toma con sus anaqueles, solo que a otra escala.`,
      ej: { tit: "Los metros muertos de Doña Lupe", txt: `Su anaquel de artículos para fiesta y juguetes (2.5 m) vende $1,800 al mes; su promedio es $7,500 por metro. Lo reduce a 0.5 m (solo lo más vendido) y usa 2 m para ampliar limpieza y botanas. Ventas por metro de esos 2 m en el primer mes: $6,900.` },
      herr: "C15",
      vida: "Mide cuánto vende cada metro de anaquel de tu tienda y elige el metro más débil para cambiarlo este mes.",
      err: ["Pensar que más espacio siempre es mejor.", "Querer ser todo para todos.", "No medir por metro."],
      ejer: [["¿Cuántas tiendas tenía Soriana al cierre de 2025?", "820."], ["¿Qué lección deja Soriana para una tiendita?", "Que ganar más puede requerir menos espacio: quitar lo que no paga su metro."]],
      quiz: qz([
        ["num", "¿Cuántos clubes City Club tenía Soriana al cierre de 2025?", 41, "clubes", "Según su reporte."],
        ["vf", "Soriana reportó en 2026 menores ventas y mayor utilidad.", true, "Según la prensa."],
        ["om", "Un «metro muerto» es…", ["Un espacio que no paga su costo", "Un metro de la báscula", "Un producto caducado", "Un pasillo de salida"], 0, "Bajo rendimiento."],
        ["vf", "Conviene que una tiendita intente ser híper, descuento y conveniencia a la vez.", false, "Define tu formato."],
        ["om", "¿Qué formato de Soriana atiende compras rápidas?", ["Express", "Híper", "City Club", "Mercado"], 0, "Proximidad."]
      ]),
      res: ["Soriana: 820 tiendas en 2025 y 801 en septiembre de 2026.", "Cerró y achicó tiendas para ganar más por metro.", "Cada formato atiende a un cliente.", "Mide ventas por metro de anaquel.", "Define tu formato y quita metros muertos."]
    },
    {
      id: "27-2", t: "Chedraui y Supercito: la proximidad", d: "Las cadenas grandes llegan a la colonia.", min: 35,
      preg: "Si abre un Supercito a dos cuadras, ¿qué cambia para ti?",
      obj: ["Conocer la estrategia de proximidad de Chedraui.", "Anticipar el efecto en una tiendita.", "Preparar una respuesta."],
      txt: `## Los datos
- Al 31 de diciembre de 2025, Grupo Comercial Chedraui operaba en México 218 tiendas Chedraui, 85 Súper Chedraui, 8 Súper Che, **335 Supercito** y 37 Arteli {oficial} ([perfil en la BMV](https://www.bmv.com.mx/es/emisoras/perfil/CHDRAUI-5209)).
- Para 2026 anunció 147 aperturas en México, **130 de ellas Supercito** {secundaria} ([Expansión, 2026](https://expansion.mx/empresas/2026/01/14/chedraui-se-muda-colonia-abrira-147-tiendas-mexico)).
- Chedraui empezó como un negocio familiar en Xalapa y en 2005 compró las tiendas Carrefour en México {secundaria}.

## Qué es un formato de proximidad
Tienda pequeña de supermercado en la colonia: frescos, abarrotes y básicos, horario amplio, precios de cadena. Compite con la tiendita, el minisúper y la conveniencia al mismo tiempo.

## Qué cambia para la tiendita
| Lo que trae el Supercito | Cómo responder |
|---|---|
| Precios de cadena en básicos | Precio competitivo en tus productos de tráfico (lección 17.4) |
| Frescos | Frescos bien cuidados o especializarte en otra cosa |
| Marca reconocida | Trato personal, fiado controlado, entregas |
| Horario amplio | Cubrir los horarios en que tus clientes te necesitan |
| Promociones de temporada | Tus propias promociones con apoyo de proveedores |

## Prepararse antes de que llegue
Lee los anuncios de aperturas (lección 6.6), observa los locales en renta grandes de tu zona y fortalece desde ahora tus ventajas: servicio, surtido de urgencia, entrega a domicilio, venta por pieza.`,
      dentro: `Expansión describió la estrategia como «Chedraui se muda a la colonia» {secundaria}. Las grandes cadenas (Chedraui, Soriana Express, OXXO, Bara) compiten por la misma esquina. Para la tiendita esto es una amenaza, pero también una señal: la proximidad tiene valor, y la tiendita ya está ahí.`,
      ej: { tit: "Cuando abrió el Supercito (caso ficticio)", txt: `A tres cuadras de la tienda de Don Beto abre un Supercito. En el primer mes sus ventas bajan 12 %. Don Beto revisa: perdió clientes de despensa quincenal. Responde con precios competitivos en 15 básicos, entrega a domicilio y fiado controlado a sus clientes de siempre. A los tres meses recupera la mitad de lo perdido y su ticket de entregas es más alto que antes.` },
      sim: "S9",
      vida: "Escribe tu plan de respuesta por si abre una cadena de proximidad cerca: 5 acciones concretas.",
      err: ["Ignorar la llegada de una cadena.", "Bajar todos los precios.", "Abandonar las ventajas propias (trato, fiado, entregas)."],
      ejer: [["¿Cuántos Supercito tenía Chedraui al cierre de 2025?", "335."], ["Menciona tres respuestas a la llegada de un formato de proximidad.", "Precio competitivo en tráfico, entregas a domicilio y trato personal (también horario y promociones)."]],
      quiz: qz([
        ["num", "¿Cuántas aperturas de Supercito anunció Chedraui para 2026 en México?", 130, "tiendas", "De 147 totales."],
        ["vf", "Un formato de proximidad compite con la tiendita y la conveniencia.", true, "Por la misma esquina."],
        ["om", "¿Qué ventaja de la tiendita conviene reforzar?", ["Trato personal y entregas", "Precio en toda la despensa", "Cerrar temprano", "Quitar el fiado a todos"], 0, "Lo que la cadena no hace igual."],
        ["vf", "Chedraui compró las tiendas Carrefour en México en 2005.", true, "Según la prensa."],
        ["om", "¿Dónde se anuncian los planes de aperturas de las cadenas?", ["En sus reportes e informes", "En el recibo de luz", "En ningún lado", "En el SAT"], 0, "Información pública."]
      ]),
      res: ["Chedraui crece con Supercito: 335 en 2025 y 130 aperturas planeadas en 2026.", "La proximidad lleva precios de cadena a la colonia.", "Responde con precio en tráfico, servicio y entregas.", "Prepárate antes de que llegue.", "La cercanía tiene valor: la tiendita ya lo tiene."]
    },
    {
      id: "27-3", t: "Costco: membresía y pocos productos", d: "Un modelo distinto: ganar con la cuota y el volumen.", min: 30,
      preg: "¿Cómo puede ganar dinero una tienda que vende casi al costo?",
      obj: ["Explicar el modelo de club de precio.", "Entender el papel de la membresía y del surtido corto.", "Aplicar la idea a la tiendita."],
      txt: `## Los datos en México
| Dato | Valor | Estado |
|---|---|---|
| Membresía Dorada / Negocio | ≈ $600 al año | {secundaria} |
| Membresía Ejecutiva | $1,200 al año, con 2 % de recompensa (tope $10,000 al año) | {secundaria} |
| Clubes | ≈ 43 en 21 estados | {secundaria} |

Fuentes: [costco.com.mx/membresias](https://www.costco.com.mx/membresias), [ADN40, 2026](https://www.adn40.mx/mexico/2026-03-14/esto-cuesta-la-membresia-costco-en-marzo-en-mexico-precios-actualizados/).

## El modelo
1. **Membresía**: un ingreso fijo por cliente, casi pura utilidad.
2. **Margen muy bajo** en la mercancía: precios atractivos.
3. **Surtido corto** (pocos miles de productos): compra enormes volúmenes de cada uno.
4. **Rotación altísima**: vende antes de pagar.
5. **Presentaciones grandes**: tickets altos.

## Lo que la tiendita puede aprender
| Idea de Costco | Versión de la tiendita |
|---|---|
| Ingreso recurrente | Suscripción de entregas (garrafón semanal, despensa quincenal) |
| Surtido corto y rotación | Menos SKU lentos, más profundidad en productos A |
| Lealtad | Tarjeta de sellos, apartado de productos (lección 21.4) |
| Presentaciones grandes | Paquetes familiares para clientes de despensa |

## Y como proveedor
Muchos tenderos se surten en clubes de precio; calcula el costo puesto en tienda antes de hacerlo (lección 12.2).`,
      dentro: `El modelo de Costco se estudia en todo el mundo porque muestra que una tienda puede ganar poco por producto si tiene otra fuente de ingreso fija y una rotación muy alta. En México, Sam's Club (Walmart) y City Club (Soriana) siguen modelos parecidos.`,
      ej: { tit: "La suscripción de garrafón de Doña Lupe", txt: `Ofrece a 40 familias el «garrafón cada lunes» con entrega incluida. Le aseguran 40 garrafones semanales y, en promedio, cada entrega suma $35 de otros productos. Es su versión de ingreso recurrente: ventas aseguradas cada semana.` },
      herr: "C17",
      vida: "Diseña un servicio recurrente para tu tienda (garrafón, pan, despensa) y ofrécelo a 10 clientes.",
      err: ["Copiar precios de Costco sin su modelo de membresía.", "Tener muchos SKU lentos.", "Surtirse en el club sin calcular el costo puesto."],
      ejer: [["¿Cuál es la fuente de ingreso casi pura de un club de precio?", "La membresía."], ["Menciona una versión de ingreso recurrente para una tiendita.", "Suscripción de garrafón semanal o despensa quincenal con entrega."]],
      quiz: qz([
        ["num", "¿Cuánto cuesta aproximadamente la membresía Ejecutiva de Costco México al año?", 1200, "$", "Con 2 % de recompensa."],
        ["vf", "Costco gana sobre todo con márgenes muy altos en la mercancía.", false, "Margen bajo y membresía."],
        ["om", "¿Qué idea de Costco puede usar una tiendita?", ["Servicio recurrente como garrafón semanal", "Cobrar membresía por entrar", "Vender solo cajas grandes", "Cerrar temprano"], 0, "Ingreso recurrente."],
        ["vf", "Un surtido corto permite comprar más volumen de cada producto.", true, "Mejor precio y rotación."],
        ["om", "¿Cuántos clubes Costco hay aproximadamente en México?", ["4", "43", "430", "4,300"], 1, "En 21 estados."]
      ]),
      res: ["Costco gana con membresía, margen bajo y rotación alta.", "Surtido corto y volúmenes grandes.", "La tiendita puede crear ingresos recurrentes.", "Reduce SKU lentos.", "Calcula el costo puesto si te surtes ahí."]
    },
    {
      id: "27-4", t: "Smart & Final: mayoreo sin membresía", d: "El formato que atiende a pequeños negocios.", min: 30,
      preg: "¿Por qué un mayorista sin membresía es atractivo para tenderos?",
      obj: ["Conocer el formato de mayoreo sin membresía.", "Evaluarlo como proveedor.", "Identificar oportunidades de venta a negocios."],
      txt: `## Los datos
- **Smart & Final** entró a México en 1993 por Tijuana; tiene alrededor de **16–17 tiendas** en Baja California y Sonora {secundaria}.
- Desde **2021** pertenece a **Grupo Chedraui**, que también opera Smart & Final en Estados Unidos (254 tiendas allá al cierre de 2025, según la prensa) {secundaria}.
- Son almacenes de **mayoreo y medio mayoreo** sin membresía, útiles para pequeños negocios y familias numerosas {secundaria} ([Vanguardia](https://vanguardia.com.mx/noticias/una-tienda-como-costco-y-sam-s-club-pero-sin-membresia-smart-final-se-expandira-en-mexico-AI12928679)).

## Por qué atrae a los tenderos
- Sin cuota anual.
- Presentaciones de medio mayoreo (no tan grandes como un club).
- Factura y horarios amplios.

## Como proveedor
Compara con tus distribuidores (lección 12.2): precio, plazo, transporte, tiempo.

## Como idea para tu tienda
Si tienes negocios cerca (fondas, puestos, oficinas, talleres), puedes ser **su mayorista pequeño**:
- Precios por caja o paquete.
- Factura (M10).
- Entrega programada.
- Crédito controlado a negocios formales (lección 7.4).

Esto sube tu ticket y tu volumen sin competir en el mismo terreno que los clubes.`,
      dentro: `Chedraui compró Smart & Final en 2021 a través de su subsidiaria en Estados Unidos y combina formatos para distintos clientes: súper, proximidad, premium y mayoreo. Las cadenas no venden solo a familias: también a negocios. La tiendita puede hacer lo mismo con los negocios de su colonia.`,
      ej: { tit: "Los clientes de medio mayoreo de Doña Lupe", txt: `Doña Lupe ofrece a tres fondas y una papelería precios por caja en refrescos, desechables, aceite y servilletas, con factura y entrega los lunes. Venden $26,000 al mes adicionales con margen de 12 %: $3,120 de utilidad bruta, con muy poco trabajo extra.` },
      herr: "C17",
      vida: "Haz una lista de 5 negocios cerca de tu tienda y de lo que podrían comprarte por caja.",
      err: ["Dar precios de mayoreo sin calcular el margen.", "Dar crédito a negocios sin control.", "No ofrecer factura."],
      ejer: [["¿Desde cuándo pertenece Smart & Final a Chedraui?", "Desde 2021."], ["¿Qué ofreces para ser proveedor de negocios cercanos?", "Precios por caja, factura, entrega programada y crédito controlado."]],
      quiz: qz([
        ["vf", "Smart & Final en México cobra membresía.", false, "Es mayoreo sin membresía."],
        ["om", "¿Dónde se concentran las tiendas Smart & Final en México?", ["Baja California y Sonora", "Yucatán", "Ciudad de México", "Chiapas"], 0, "Noroeste."],
        ["om", "¿Qué puede ofrecer la tiendita a negocios cercanos?", ["Precios por caja con factura y entrega", "Nada", "Fiado ilimitado", "Precios de lista más altos"], 0, "Medio mayoreo local."],
        ["vf", "Vender a negocios cercanos puede subir el ticket y el volumen.", true, "Con margen menor por pieza."],
        ["num", "Ventas adicionales de $20,000 con margen de 12 %. ¿Utilidad bruta?", 2400, "$", "20,000 × 0.12."]
      ]),
      res: ["Smart & Final: mayoreo sin membresía en el noroeste, de Chedraui desde 2021.", "Atrae a pequeños negocios.", "Compáralo como proveedor.", "La tiendita puede ser mayorista de su colonia.", "Precios por caja, factura y entrega."]
    },
    {
      id: "27-5", t: "Neto, 3B y Bara: el descuento", d: "Lo que no puedes igualar y lo que sí puedes aprender.", min: 35,
      preg: "¿Puede una tiendita vender el aceite más barato que una tienda de descuento?",
      obj: ["Entender por qué el descuento crece en México.", "Identificar sus límites.", "Definir la respuesta de la tiendita."],
      txt: `## Los datos
| Cadena | Tiendas | Estado |
|---|---|---|
| Tiendas 3B | 3,624 (mediados de 2026) | {secundaria} |
| Tiendas Neto (Grupo Salinas) | Más de 1,700 en 21 estados | {secundaria} |
| Bara (FEMSA) | 786 (segundo trimestre de 2026) | {secundaria} |

La prensa describe su modelo: **surtido corto, marcas propias, locales sencillos y compras enormes** {secundaria}. Una nota de Xataka lo resume: «no es solo vender barato, es tener pocas opciones» {secundaria}.

## Por qué crecen
Muchas familias buscan estirar su gasto ante la inflación y los aumentos de impuestos (lección 2.7). El descuento ofrece la despensa básica más barata.

## Sus límites
- Pocas opciones por categoría (a veces una sola marca).
- No vende por pieza ni a granel en todo.
- No fía, no entrega a domicilio en todos los casos, horarios más cortos.
- Poco servicio personalizado.

## La respuesta de la tiendita
| No hagas | Haz |
|---|---|
| Pelear en precio en toda la despensa | Precio competitivo solo en tus productos gancho |
| Copiar su surtido | Ofrecer la marca que el cliente pide y una opción económica |
| Ignorarlas | Conocer sus precios en tus 15 productos de tráfico |
| Dejar de cuidar costos | Bajar costos con surtido corto en lo lento y compras en grupo |

## Una oportunidad
Muchos clientes hacen la despensa grande en el descuento y las compras de diario y urgencia en la tiendita. **Sé la mejor tienda de diario** de tu colonia.`,
      dentro: `FEMSA, dueña de OXXO, abrió Bara para competir en descuento {secundaria}: incluso la cadena de conveniencia más grande considera que necesita otro formato para el cliente que busca precio. Esto confirma que el descuento y la conveniencia atienden necesidades distintas, y que la tiendita puede ocupar el espacio de servicio y cercanía.`,
      ej: { tit: "Despensa en el descuento, diario en Doña Lupe", txt: `Doña Lupe nota que sus clientes compran aceite, arroz y papel en una tienda de descuento cercana, pero siguen yendo con ella por tortilla, pan, leche, refresco frío, recargas y lo que «se les olvidó». En vez de bajar el aceite, mejora la disponibilidad de lo diario y abre más temprano. Sus ventas se estabilizan.` },
      sim: "S9",
      vida: "Compara tus 15 productos de tráfico con la tienda de descuento más cercana. Decide en cuáles ser competitivo y en cuáles no.",
      err: ["Bajar todos los precios.", "Copiar su surtido corto en productos que tus clientes piden por marca.", "No conocer sus precios."],
      ejer: [["Menciona tres límites de la tienda de descuento.", "Pocas opciones por categoría, no fía y menos servicio (también horarios, sin venta por pieza)."], ["¿Qué posición puede ocupar la tiendita frente al descuento?", "Ser la mejor tienda de diario y de urgencia de la colonia."]],
      quiz: qz([
        ["om", "¿Qué cadena de descuento es de FEMSA?", ["Bara", "Neto", "3B", "City Club"], 0, "786 tiendas en 2T 2026."],
        ["vf", "La clave del descuento incluye tener pocas opciones por categoría.", true, "Surtido corto."],
        ["om", "¿Cuál es una buena respuesta de la tiendita?", ["Ser la mejor tienda de diario", "Bajar todo el surtido de precio", "Copiar marcas propias de Neto", "Cerrar"], 0, "Compite donde el descuento no."],
        ["num", "¿Cuántas tiendas tenía 3B a mediados de 2026?", 3624, "tiendas", "Según la prensa."],
        ["vf", "Conviene ignorar a las tiendas de descuento.", false, "Conoce sus precios en tus productos de tráfico."]
      ]),
      res: ["3B, Neto y Bara crecen con surtido corto y precios bajos.", "Tienen límites: poca variedad, sin fiado, menos servicio.", "No pelees en toda la despensa.", "Sé competitivo en tus ganchos y la mejor tienda de diario.", "Baja costos con surtido corto en lo lento."]
    },
    {
      id: "27-6", t: "Mercados públicos: puestos, locatarios y administración", d: "Administrar un puesto y aprender del mercado.", min: 35,
      preg: "¿En qué se parece administrar un puesto de mercado a administrar una tiendita?",
      obj: ["Aplicar el curso a un puesto de mercado.", "Entender la relación con la administración del mercado.", "Identificar acciones colectivas de los locatarios."],
      txt: `## Un puesto es una tienda
Todo lo del curso aplica: caja y arqueo (M4), flujo (M5), precios (M17), merma (M16), báscula (lección 3.6), higiene (M24). En los puestos de frescos, la **merma** y la **compra diaria** son lo más importante.

## La administración del mercado
Los mercados públicos suelen ser del municipio, con una **administración** que:
- cobra **cuotas** o derechos por los locales,
- se encarga de limpieza, vigilancia, baños, luz común,
- fija **reglas** (horarios, giros, uso de pasillos).

La relación con la administración y con la **organización de locatarios** afecta a todos: un mercado sucio o inseguro pierde clientes para todos los puestos.

## Retos típicos
| Reto | Respuesta |
|---|---|
| Competencia de súper y descuento | Frescura, trato, venta por pieza, especialidad |
| Clientes que ya no van al mercado | Horarios, entregas, redes sociales del mercado (lección 21.6) |
| Infraestructura deteriorada | Gestión colectiva ante la administración |
| Pagos solo en efectivo | Terminales o transferencias (M8) |

## Acción colectiva
Los locatarios pueden coordinarse para:
- **Promociones** del mercado (días temáticos).
- **Compras en grupo** a la central de abasto (lección 27.8).
- **Seguridad** coordinada.
- **Presencia en línea** del mercado completo.

## Precios a la vista
Profeco revisa la exhibición de precios y la calibración de básculas en mercados {secundaria} (lección 1.7).`,
      dentro: `Los supermercados nacieron, en parte, para reunir en un solo lugar lo que antes estaba en muchos puestos de mercado. Hoy algunos súper imitan la experiencia del mercado (frescos a granel, atención en mostrador). Los mercados que mejor compiten son los que se organizan como un solo «centro comercial» con promociones, limpieza y presencia en línea.`,
      ej: { tit: "El puesto de verduras de la familia Ruiz (ficticio)", txt: `Con registro diario de compras y merma, reducen su compra de jitomate de 50 a 35 kg diarios y su merma de 18 % a 7 %. Con otros cuatro puestos, compran juntos en la central de abasto con una camioneta compartida y bajan su costo de transporte a la mitad.` },
      sim: "S15",
      vida: "Si tienes un puesto, aplica esta semana el arqueo diario y el registro de merma. Si estás en un mercado, propón a dos vecinos una compra en grupo.",
      err: ["Pensar que el curso solo aplica a tiendas.", "No registrar la merma diaria en frescos.", "No participar en la organización del mercado."],
      ejer: [["Menciona tres funciones de la administración del mercado.", "Cobrar cuotas, limpieza y vigilancia (también reglas y servicios comunes)."], ["Menciona dos acciones colectivas de los locatarios.", "Promociones del mercado y compras en grupo (también seguridad y presencia en línea)."]],
      quiz: qz([
        ["vf", "Un puesto de mercado se administra con las mismas herramientas que una tienda.", true, "Caja, flujo, precios, merma."],
        ["om", "¿Qué es lo más importante en un puesto de frescos?", ["Merma y compra diaria", "La decoración", "El nombre", "El IVA"], 0, "Determina la ganancia."],
        ["om", "¿Quién cobra cuotas en un mercado público?", ["La administración del mercado", "Los clientes", "El SAT", "Los proveedores"], 0, "Por los locales y servicios."],
        ["vf", "Un mercado sucio o inseguro afecta a todos los puestos.", true, "Pierde clientes."],
        ["om", "¿Qué revisa Profeco en los mercados?", ["Precios a la vista y básculas", "El color de los puestos", "Nada", "El ISR"], 0, "Derechos del consumidor."]
      ]),
      res: ["Un puesto es una tienda: aplica todo el curso.", "En frescos, merma y compra diaria son clave.", "La administración del mercado afecta a todos.", "La acción colectiva fortalece al mercado.", "Precios visibles y básculas verificadas."]
    },
    {
      id: "27-7", e: true, t: "Cómo competir sin pelear por precio", d: "Las ventajas que una cadena no puede copiar fácilmente.", min: 40,
      preg: "Si no puedes ser el más barato, ¿por qué te elegiría un cliente?",
      obj: ["Identificar ventajas competitivas de la tiendita.", "Diseñar una propuesta de valor.", "Medir si la estrategia funciona."],
      txt: `## Tus ventajas
| Ventaja | Ejemplo | Lección |
|---|---|---|
| **Cercanía** | A un minuto de la casa | 3.1 |
| **Trato personal** | «Buenos días, Don Juan, ¿lo de siempre?» | 21.2 |
| **Fiado controlado** | Crédito a vecinos conocidos | 7.4 |
| **Venta por pieza y a granel** | Un huevo, medio kilo de frijol | 13.6 |
| **Entrega a domicilio** | Por WhatsApp, rápida | 21.3 |
| **Horario a la medida** | Abrir antes para los obreros | 3.8 |
| **Surtido local** | Productos de la región, tortillería, pan local | 18.5 |
| **Flexibilidad** | Pedidos por encargo, apartados | 21.4 |
| **Confianza** | Báscula exacta, precio justo, cambio correcto | 3.6, 17.8 |

## Tu propuesta de valor (en una frase)
Ejemplos:
- «La tienda de diario de la colonia: siempre hay lo básico, te lo llevamos y te conocemos.»
- «El minisúper con las mejores frutas y verduras de la zona.»
- «La tienda que abre a las 6 para los que trabajan temprano.»

Escríbela, compártela con tu equipo y úsala para decidir: ¿esto refuerza mi propuesta o la debilita?

## Precio: donde sí importa
No ignores el precio: sé **competitivo en tus productos gancho y de tráfico** (lección 17.4) y gana margen en lo demás con servicio.

## Medir
- Clientes por día y frecuencia de los clientes frecuentes.
- Ticket promedio.
- Ventas de entregas.
- Comentarios y reseñas (lección 21.6).`,
      dentro: `Las cadenas también compiten con servicio: OXXO con servicios financieros y conveniencia, Costco con membresía y experiencia, Soriana con formatos distintos. Pero ninguna conoce a sus clientes por su nombre en cada esquina. Esa es la ventaja que la tiendita debe cuidar y profesionalizar.`,
      ej: { tit: "La propuesta de Doña Lupe", txt: `«Abarrotes Doña Lupe: lo de diario, siempre fresco, a la vuelta y hasta tu puerta.» Con esa frase decide: más disponibilidad de básicos, frescos cuidados, entregas y horario 7–22. No compite en precio de despensa grande. En un año sus clientes frecuentes pasan de 120 a 170.` },
      sim: "S15", herr: "C15",
      vida: "Escribe tu propuesta de valor en una frase y revisa tres decisiones recientes: ¿la reforzaron o la debilitaron?",
      err: ["Competir solo en precio.", "No tener una propuesta clara.", "Descuidar las ventajas propias (trato, confianza)."],
      ejer: [["Menciona cinco ventajas de la tiendita frente a una cadena.", "Cercanía, trato personal, fiado controlado, venta por pieza y entregas (también horario, surtido local, flexibilidad, confianza)."], ["Escribe una propuesta de valor de ejemplo.", "«La tienda de diario de la colonia: siempre hay lo básico, te lo llevamos y te conocemos.»"]],
      quiz: qz([
        ["om", "¿Cuál es una ventaja difícil de copiar para una cadena?", ["Conocer a los clientes por su nombre", "Comprar en volumen", "Tener centros de distribución", "Hacer publicidad nacional"], 0, "Trato personal."],
        ["vf", "La tiendita debe ignorar el precio por completo.", false, "Competitiva en ganchos y tráfico."],
        ["om", "¿Para qué sirve la propuesta de valor?", ["Para decidir si una acción la refuerza o la debilita", "Para pagar menos IVA", "Para el inventario", "Nada"], 0, "Guía de decisiones."],
        ["vf", "Medir clientes frecuentes ayuda a saber si la estrategia funciona.", true, "Lealtad."],
        ["om", "¿Qué refuerza una propuesta de «tienda de diario»?", ["Disponibilidad de básicos y entregas", "Vender muebles", "Cerrar a las 5 p. m.", "Quitar la tortilla"], 0, "Coherencia."]
      ]),
      res: ["La tiendita tiene ventajas: cercanía, trato, fiado, pieza, entregas, horario.", "Escribe tu propuesta de valor en una frase.", "Úsala para decidir.", "Compite en precio solo en ganchos y tráfico.", "Mide clientes frecuentes, ticket y entregas."]
    },
    {
      id: "27-8", t: "Alianzas entre tenderos y compras en grupo", d: "Juntos, los pequeños negocian como grandes.", min: 35,
      preg: "Si cinco tiendas de tu zona compraran juntas, ¿qué precio conseguirían?",
      obj: ["Identificar formas de colaboración entre tenderos.", "Organizar una compra en grupo.", "Evitar los conflictos más comunes."],
      txt: `## Formas de colaborar
| Alianza | Qué logra |
|---|---|
| **Compras en grupo** | Mejor precio por volumen en productos A |
| **Transporte compartido** | Menos costo por vuelta al mayorista o a la central |
| **Información de precios** | Sondeos compartidos |
| **Seguridad** | Alertas de robos, extorsiones y fraudes (lecciones 23.6 y 23.7) |
| **Asociaciones y cámaras** | Representación ante autoridades y proveedores |
| **Promociones de zona** | «Día de la tienda de barrio» |

Las organizaciones de pequeños comerciantes, como ANPEC, levantan encuestas y representan al sector {secundaria}.

## Organizar una compra en grupo
1. **Elegir 5–10 productos A** comunes a todas las tiendas (aceite, azúcar, arroz, papel, detergente).
2. **Sumar volúmenes** mensuales.
3. **Cotizar** con 2–3 mayoristas o distribuidores.
4. **Acordar reglas**: quién pide, quién recibe, cómo se reparte, cómo se paga (idealmente cada tienda paga su parte al proveedor por transferencia).
5. **Reparto**: entrega en una tienda o reparto del proveedor a cada una.
6. **Revisar** cada mes: ahorro real, problemas, ajustes.

## Conflictos comunes y cómo evitarlos
| Problema | Prevención |
|---|---|
| Alguien no paga | Cada quien paga directo al proveedor |
| Repartos desiguales | Lista por escrito y conteo al recibir |
| Productos que no todos venden | Solo productos A comunes |
| Desconfianza | Reglas escritas y transparencia de precios |

## Formalizar
Si la alianza crece, pueden formar una **asociación** o una cooperativa de compras, con asesoría legal y fiscal {nv}.`,
      dentro: `Las cadenas negocian como un solo comprador para miles de tiendas. Las tiendas independientes que se agrupan recuperan parte de ese poder. Grupo Modelo y otros fabricantes ya ofrecen herramientas digitales a cientos de miles de tiendas {secundaria}; un grupo de compras también puede negociar promociones y apoyos con ellos.`,
      ej: { tit: "La compra en grupo de cinco tiendas", txt: `Doña Lupe y cuatro tenderos suman 120 cajas de aceite al mes. Un distribuidor les ofrece 5 % menos que lo que pagaba cada uno. Ahorro de Doña Lupe en su parte (28 cajas a $456 la caja): 28 × 456 × 0.05 = **$638 al mes**, y lo mismo en otros 4 productos: más de $2,000 al mes en total.` },
      herr: "C17",
      vida: "Habla con dos tenderos de tu zona: propón comparar precios de 5 productos A y cotizar juntos.",
      err: ["Hacer compras en grupo sin reglas escritas.", "Incluir productos que no todos venden.", "Que una sola persona pague por todos."],
      ejer: [["Menciona tres formas de colaborar entre tenderos.", "Compras en grupo, transporte compartido y alertas de seguridad (también información de precios, asociaciones)."], ["¿Cómo evitas que alguien no pague en una compra en grupo?", "Que cada tienda pague directo al proveedor."]],
      quiz: qz([
        ["num", "Compras 20 cajas de $500 y el grupo consigue 4 % de descuento. ¿Ahorro mensual?", 400, "$", "20 × 500 × 0.04."],
        ["vf", "Conviene incluir en la compra en grupo solo productos A comunes.", true, "Evita sobrantes."],
        ["om", "¿Qué alianza ayuda contra extorsiones y fraudes?", ["Alertas de seguridad compartidas", "Subir precios juntos", "No hablarse", "Ninguna"], 0, "Información."],
        ["vf", "Una compra en grupo funciona mejor sin reglas escritas.", false, "Las reglas evitan conflictos."],
        ["om", "Si la alianza crece, puede formalizarse como…", ["Asociación o cooperativa de compras", "Franquicia de OXXO", "Nada", "Banco"], 0, "Con asesoría."]
      ]),
      res: ["Los tenderos juntos negocian mejor.", "Compras en grupo, transporte, precios, seguridad y representación.", "Elige productos A comunes y reglas escritas.", "Cada tienda paga directo al proveedor.", "Formaliza si la alianza crece."]
    }
  ]
});
