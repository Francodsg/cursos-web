// M21. Clientes y servicio
registrarModulo({
  id: "m21", n: 21, nivel: 5, titulo: "Clientes y servicio", quizMin: 20, quizN: 20,
  objetivo: "Conocer a los clientes de la tienda, dar un servicio que haga volver, vender por WhatsApp con entrega a domicilio, crear programas de lealtad sencillos, atender quejas y devoluciones y usar redes sociales y mapas en una tienda de barrio.",
  clave: "clientes servicio atencion whatsapp entrega a domicilio lealtad tarjeta de sellos quejas devoluciones redes sociales mapas google facebook tienda de barrio",
  actividades: ["Durante una semana anota quiénes son tus 20 clientes más frecuentes y qué compran.", "Crea tu catálogo de WhatsApp con 30 productos y una lista de difusión."],
  sims: ["S15"], herr: ["C15"], gen: ["ticket"],
  evaluacion: "Quiz de módulo de 20 preguntas (20 min). Se aprueba con el 70 %.",
  extra: qz([
    ["vf", "Conseguir un cliente nuevo suele costar más que conservar uno actual.", true, "Por eso el servicio importa."],
    ["om", "¿Qué se hace con los datos personales de los clientes (teléfono, dirección)?", ["Cuidarlos y usarlos solo para lo que el cliente aceptó", "Venderlos", "Publicarlos", "Compartirlos con todos"], 0, "Privacidad."],
    ["om", "Una tarjeta de sellos sirve para…", ["Premiar compras repetidas", "Pagar impuestos", "Contar inventario", "Fiar"], 0, "Lealtad."]
  ]),
  lecciones: [
    {
      id: "21-1", e: true, t: "Conocer a tus clientes", d: "Quiénes son, qué compran y cuándo vienen.", min: 35,
      preg: "¿Podrías nombrar a tus 10 mejores clientes y lo que compran?",
      obj: ["Identificar los tipos de clientes de la tienda.", "Registrar información útil sin invadir su privacidad.", "Usar ese conocimiento para surtir y atender mejor."],
      txt: `## Tipos de clientes en una tienda de barrio
| Tipo | Qué busca | Cómo atenderlo |
|---|---|---|
| **Diario** (vecinos) | Básicos: tortilla, leche, pan, huevo | Que nunca falte lo básico; trato por su nombre |
| **De paso** (trabajadores, estudiantes) | Bebidas, botanas, almuerzo | Rapidez, refrigerados, combos |
| **De urgencia** | Lo que se le acabó en casa | Horario amplio, surtido de urgencia |
| **De despensa** | Compra grande quincenal | Precios competitivos en básicos, entrega a domicilio |
| **Negocios cercanos** | Agua, desechables, limpieza | Factura, crédito controlado, entrega |

## Qué observar
- **Horarios** de cada tipo de cliente (reporte por hora, lección 19.5).
- **Qué piden y no tienes** (lista de faltantes).
- **Ticket** por tipo de cliente.
- **Quejas y comentarios**.

## Una ficha sencilla para clientes frecuentes
Nombre, teléfono (si lo da para pedidos), qué compra seguido, preferencias (por ejemplo, «pan integral»), si tiene fiado.

## Privacidad
Los datos personales (teléfono, dirección) se **protegen**: úsalos solo para lo que el cliente aceptó (pedidos, avisos), no los compartas y guárdalos en un lugar seguro. Si haces una lista de difusión, el cliente debe **aceptar** estar en ella.`,
      dentro: `Las cadenas conocen a sus clientes con datos: programas de lealtad, tarjetas, compras por app. La tiendita tiene una ventaja que las cadenas envidian: **conoce a sus clientes en persona**. Unir ese conocimiento con un poco de registro es una ventaja competitiva real.`,
      ej: { tit: "Los clientes de Doña Lupe", txt: `En una semana identifica: 45 clientes diarios (vecinos), 30 de paso por la mañana (obreros de una fábrica cercana), 15 de despensa en quincena y 4 negocios. Decide abrir 30 minutos antes para los obreros (café y pan) y ofrecer entrega de despensa en quincena.` },
      sim: "S15",
      vida: "Escribe tus 20 clientes más frecuentes, qué compran y en qué horario. Elige una acción para cada tipo de cliente.",
      err: ["Tratar a todos los clientes igual.", "No preguntar qué buscan y no tienes.", "Compartir datos de clientes sin permiso."],
      ejer: [["Menciona tres tipos de clientes de una tienda de barrio.", "Diario, de paso y de urgencia (también de despensa y negocios)."], ["¿Qué cuidado tienes con el teléfono de un cliente?", "Usarlo solo para lo que aceptó, protegerlo y no compartirlo."]],
      quiz: qz([
        ["om", "¿Qué busca el cliente de paso?", ["Rapidez, bebidas y botanas", "Despensa grande", "Crédito", "Factura siempre"], 0, "Tiene prisa."],
        ["vf", "La tiendita conoce a sus clientes en persona, una ventaja frente a las cadenas.", true, "Trato directo."],
        ["vf", "Se puede agregar a un cliente a una lista de difusión sin preguntarle.", false, "Debe aceptar."],
        ["om", "¿Qué reporte muestra el horario de los clientes?", ["Ventas por hora", "Inventario", "ABC", "Merma"], 0, "Lección 19.5."],
        ["om", "Un negocio cercano como cliente suele necesitar…", ["Factura y entrega", "Fiado sin límite", "Nada", "Precio de lista más alto"], 0, "Atención especial."]
      ]),
      res: ["Hay clientes diarios, de paso, de urgencia, de despensa y negocios.", "Observa horarios, faltantes y tickets.", "Lleva una ficha sencilla de clientes frecuentes.", "Protege sus datos personales.", "Ajusta horario y surtido a cada tipo."]
    },
    {
      id: "21-2", t: "Servicio que hace volver", d: "Lo que hace que el cliente elija tu tienda y no la de enfrente.", min: 30,
      preg: "¿Por qué vuelves siempre a la misma tienda aunque haya otra más cerca?",
      obj: ["Identificar los elementos del buen servicio.", "Definir estándares de atención para la tienda.", "Capacitar al personal en servicio."],
      txt: `## Lo que el cliente valora
1. **Que haya lo que busca** (disponibilidad, M15).
2. **Rapidez** (sin filas largas, cobro ágil).
3. **Trato amable** (saludo, nombre, sonrisa).
4. **Precio justo y claro** (M17).
5. **Limpieza y orden** (M20).
6. **Confianza** (peso exacto, cambio correcto, producto fresco).
7. **Soluciones** (encargos, entregas, factura).

## Estándares sencillos
| Momento | Estándar |
|---|---|
| Llega el cliente | Saludar en menos de 5 segundos, aunque estés ocupado |
| Pregunta por un producto | Llevarlo o señalarlo; si no hay, anotar en faltantes y ofrecer alternativa |
| Cobro | Decir el total, contar el cambio en voz alta |
| Se va | Agradecer y despedirse |
| Fila | Si hay más de 3 personas, pedir apoyo |

## Pequeños detalles que fidelizan
- Recordar el nombre y lo que compra seguido.
- Apartar el pan integral para quien siempre lo pide.
- Avisar cuando llega un producto que preguntó.
- Una bolsa extra en día de lluvia.

## Capacitar
Escribe los estándares en el **manual de la tienda** (lección 22.6) y practica con el personal. El servicio no depende del humor del día: depende de los hábitos.`,
      dentro: `Las cadenas tienen protocolos de atención (saludo, frases, tiempos) y miden la satisfacción con encuestas. Algunas incluyen en los tickets invitaciones a calificar el servicio. La tiendita gana con calidez y memoria, pero puede copiar la disciplina de los estándares.`,
      ej: { tit: "El estándar de Doña Lupe", txt: `Doña Lupe escribe 5 reglas: saludar, decir el total, contar el cambio en voz alta, ofrecer alternativa si no hay producto y despedirse. Las pega junto a la caja y las practica con Toño. Las quejas por cambio mal dado desaparecen.` },
      sim: "S15",
      vida: "Escribe 5 estándares de atención para tu tienda y pégalos junto a la caja.",
      err: ["Atender mirando el celular.", "Decir «no hay» sin ofrecer alternativa ni anotar.", "No contar el cambio en voz alta."],
      ejer: [["Menciona tres cosas que valora el cliente.", "Que haya lo que busca, rapidez y trato amable (también precio justo, limpieza, confianza)."], ["¿Qué haces si no tienes lo que pide un cliente?", "Anotarlo en faltantes y ofrecer una alternativa."]],
      quiz: qz([
        ["vf", "Contar el cambio en voz alta evita errores y genera confianza.", true, "Transparencia."],
        ["om", "Si hay fila de más de 3 personas…", ["Pedir apoyo", "Ignorarla", "Cerrar", "Atender más lento"], 0, "Estándar de rapidez."],
        ["om", "¿Qué detalle fideliza?", ["Avisar cuando llega un producto que preguntó", "Subir precios", "No saludar", "Esconder productos"], 0, "Atención personal."],
        ["vf", "El buen servicio depende solo del humor del día.", false, "Depende de hábitos y estándares."],
        ["om", "¿Dónde se escriben los estándares de atención?", ["En el manual de la tienda", "En ningún lado", "En la factura", "En el recibo de luz"], 0, "Para capacitar."]
      ]),
      res: ["El cliente valora disponibilidad, rapidez, trato, precio y limpieza.", "Define estándares concretos de atención.", "Los detalles personales fidelizan.", "Ofrece alternativas y anota faltantes.", "Capacita con el manual de la tienda."]
    },
    {
      id: "21-3", t: "Pedidos por WhatsApp y entrega a domicilio", d: "Vender sin que el cliente salga de su casa.", min: 35,
      preg: "¿Cuántos de tus vecinos te comprarían más si les llevaras el pedido?",
      obj: ["Organizar pedidos por WhatsApp.", "Calcular si conviene la entrega a domicilio.", "Cobrar y entregar con control."],
      txt: `## Cómo organizarlo
1. **Número exclusivo** de la tienda (WhatsApp Business permite catálogo, horarios y respuestas rápidas).
2. **Catálogo** de 30–50 productos con precio (los más pedidos).
3. **Horario de pedidos y de entregas** (por ejemplo, entregas de 10 a 14 y de 17 a 20 h).
4. **Zona de entrega** (por ejemplo, 5 cuadras alrededor).
5. **Pedido mínimo** o costo de entrega.
6. **Formas de pago**: efectivo al entregar, transferencia (verificada antes de salir) o terminal móvil.

## Proceso
1. Recibes el pedido y confirmas: productos, total, dirección, forma de pago.
2. Armas el pedido y lo **cobras en el sistema** (ticket).
3. Entregas con el ticket.
4. Si es transferencia, **verifica en tu cuenta** antes de salir (lección 23.7).

## ¿Conviene?
| Costo por entrega | Ejemplo |
|---|---|
| Tiempo de quien entrega (20 min a $60 la hora) | $20 |
| Gasolina o desgaste (bicicleta o moto) | $5 |
| **Total** | **$25** |

Si el ticket de entrega es de $180 con margen de 22 %: utilidad bruta $39.60 − 25 = **$14.60**. Con pedido mínimo de $200 o un cargo de $10 por entrega, mejora. Además, los pedidos a domicilio suelen ser **más grandes** y fidelizan.

## Seguridad
- Entregas en horario de día cuando sea posible.
- No llevar mucho cambio.
- Pedidos de números desconocidos a direcciones lejanas: confirmar.`,
      dentro: `Las cadenas y los fabricantes impulsan las entregas: Modelorama Now superó los 100 mil pedidos al mes {secundaria} y los súper tienen apps con entrega. Las apps de reparto también llevan productos de tiendas de conveniencia. La tiendita puede ofrecer un servicio más personal con WhatsApp y un vecino que conoce las calles.`,
      ej: { tit: "La entrega de Doña Lupe", txt: `Con catálogo en WhatsApp y entregas de Toño en bicicleta, en el primer mes recibe 9 pedidos diarios con ticket promedio de $210. Utilidad bruta adicional: 9 × 210 × 0.22 = $416 diarios menos el costo de entrega (9 × $25 = $225): **$191 diarios** más.` },
      sim: "S15", herr: "C15",
      vida: "Crea un catálogo con tus 30 productos más vendidos y compártelo con 20 clientes que acepten recibirlo.",
      err: ["Entregar sin cobrar en el sistema.", "Salir con una transferencia «en proceso» sin verificar.", "Entregar lejos sin calcular el costo."],
      ejer: [["Ticket $150, margen 22 %, costo de entrega $25. ¿Utilidad por entrega?", "$33 − 25 = $8."], ["¿Qué tres datos confirmas al recibir un pedido?", "Productos, total y dirección (también forma de pago)."]],
      quiz: qz([
        ["num", "Ticket de entrega $200, margen 22 %, costo de entrega $25. ¿Utilidad por entrega?", 19, "$", "44 − 25."],
        ["vf", "Antes de salir con un pedido pagado por transferencia, hay que verificar que llegó.", true, "Evita fraudes."],
        ["om", "¿Qué mejora la rentabilidad de las entregas?", ["Pedido mínimo o cargo de entrega", "Entregar a cualquier distancia", "No cobrar", "Fiar todo"], 0, "Cubre el costo."],
        ["vf", "Los pedidos a domicilio deben registrarse en el sistema con su ticket.", true, "Control de inventario y caja."],
        ["om", "¿Qué app ofrece catálogo y respuestas rápidas para negocios?", ["WhatsApp Business", "Calculadora", "Reloj", "Linterna"], 0, "Herramienta gratuita."]
      ]),
      res: ["Número exclusivo, catálogo, horarios y zona.", "Confirma pedido, cobra en el sistema y entrega con ticket.", "Calcula el costo de cada entrega.", "Pedido mínimo o cargo mejoran el resultado.", "Verifica transferencias y cuida la seguridad."]
    },
    {
      id: "21-4", t: "Programas de lealtad sencillos", d: "Premiar a quien vuelve, sin regalar el margen.", min: 30,
      preg: "¿Qué ganas si un cliente viene 4 veces por semana en lugar de 3?",
      obj: ["Diseñar un programa de lealtad sencillo.", "Calcular su costo.", "Medir si funciona."],
      txt: `## Opciones sencillas
| Programa | Ejemplo | Costo |
|---|---|---|
| **Tarjeta de sellos** | 10 cafés = 1 gratis | 1 café cada 10 (≈ 10 % del precio en ese producto) |
| **Compra acumulada** | Por cada $500 de compras, $20 de descuento | 4 % |
| **Día del cliente** | Martes: 5 % en limpieza | 5 % solo un día y una categoría |
| **Regalo de temporada** | Calendario o vaso en diciembre para clientes frecuentes | Fijo y pequeño |
| **Apartado de producto** | Te guardo el pan integral | Casi nada |

## Cómo diseñarlo
1. **Objetivo**: ¿que vengan más seguido?, ¿que compren una categoría?
2. **Producto o categoría** con buen margen (café, tortas, limpieza), no cigarros ni recargas.
3. **Costo máximo**: que no supere una parte razonable del margen.
4. **Reglas claras** escritas en la tarjeta: vigencia, qué cuenta, qué no.
5. **Registro**: tarjeta física sellada o anotación en el sistema.

## Medir
- Clientes con tarjeta activa.
- Frecuencia de compra antes y después.
- Costo de los premios entregados contra la utilidad adicional.

## Cuidados
- No prometas lo que no puedes cumplir.
- Las reglas deben ser claras para evitar quejas (lección 21.5).`,
      dentro: `Las cadenas tienen programas de puntos con app y tarjeta; los clubes de precio dan recompensas por compra (Costco ofrece 2 % en su membresía Ejecutiva, con tope anual) {secundaria}. La tiendita puede hacer algo mucho más simple y personal con una tarjeta de sellos.`,
      ej: { tit: "La tarjeta de café de Doña Lupe", txt: `Café de olla a $15 (costo $4). Tarjeta: 10 cafés, el 11 gratis. Costo del premio: $4 cada 11 cafés (2.4 % de las ventas de café). Los obreros que vienen por café pasan de 3 a 4.5 veces por semana en promedio, y muchos llevan pan.` },
      sim: "S15",
      vida: "Diseña una tarjeta de sellos para un producto de buen margen. Escribe las reglas y prueba un mes.",
      err: ["Programas en productos de margen bajo.", "Reglas confusas.", "No medir si el programa trajo más compras."],
      ejer: [["Premio de $20 por cada $500 de compras. ¿Qué porcentaje cuesta?", "4 %."], ["¿En qué producto conviene una tarjeta de sellos?", "En uno de buen margen y compra frecuente, como café o tortas."]],
      quiz: qz([
        ["num", "Tarjeta: 10 compras y la 11 gratis. Producto con costo de $5. ¿Costo del premio por cada 11 piezas?", 5, "$", "Una pieza gratis."],
        ["vf", "Conviene hacer programas de lealtad en cigarros y recargas.", false, "Tienen margen muy bajo."],
        ["om", "¿Qué se mide en un programa de lealtad?", ["Frecuencia de compra antes y después", "El clima", "El IVA", "Nada"], 0, "Y el costo de los premios."],
        ["vf", "Las reglas del programa deben estar escritas.", true, "Evita quejas."],
        ["om", "¿Qué programa casi no cuesta?", ["Apartar el producto que el cliente compra siempre", "Descuento de 20 % en todo", "Regalar refrescos", "Fiado sin límite"], 0, "Servicio personal."]
      ]),
      res: ["Programas sencillos: sellos, acumulado, día del cliente.", "Elige productos de buen margen.", "Define objetivo, costo máximo y reglas.", "Registra y mide frecuencia y costo.", "No prometas lo que no puedes cumplir."]
    },
    {
      id: "21-5", t: "Quejas y devoluciones", d: "Convertir un problema en un cliente más leal.", min: 30,
      preg: "Un cliente vuelve molesto porque la leche estaba agria. ¿Qué haces?",
      obj: ["Atender quejas con un método.", "Definir una política de devoluciones.", "Usar las quejas para mejorar."],
      txt: `## Método para atender una queja
1. **Escucha** sin interrumpir.
2. **Agradece** que te lo diga (prefieres saberlo a que se vaya sin decir nada).
3. **Discúlpate** por la molestia.
4. **Resuelve**: cambio, devolución o solución.
5. **Registra** la queja y su causa.
6. **Corrige** la causa (por ejemplo, revisar refrigerador o PEPS).

## Política de devoluciones (por escrito)
| Caso | Qué hacer |
|---|---|
| Producto caducado o en mal estado | Cambio o devolución inmediata |
| Producto equivocado (error de la tienda) | Cambio |
| Cliente cambió de opinión (producto cerrado, en buen estado) | Según tu política: cambio en X días con ticket |
| Producto abierto que no es defectuoso | Generalmente no se acepta |
| Productos de higiene o perecederos abiertos | No se aceptan (salvo defecto) |

Regístralo en el sistema (lección 19.8) y, si es defectuoso de origen, devuélvelo al proveedor (lección 16.5).

## Derechos del consumidor
La Ley Federal de Protección al Consumidor protege, entre otras cosas, el derecho a recibir productos en buen estado y a que se respeten precios y condiciones {oficial}. Ante un producto defectuoso, lo correcto es reponerlo o devolver el dinero.

## Las quejas como información
Lleva una lista de quejas del mes. Si se repiten («el pan llega duro», «no hay cambio», «la fila es larga»), son problemas de proceso que vale la pena corregir.`,
      dentro: `Las cadenas tienen líneas de atención y encuestas para recibir quejas, y las analizan por tienda. Un cliente cuya queja se resolvió bien suele volverse más leal que uno que nunca tuvo problema. En la tiendita, la queja llega en persona: es la oportunidad de demostrar la confianza que una cadena no puede dar.`,
      ej: { tit: "La leche agria", txt: `Doña Lupe escucha, se disculpa, cambia la leche y regala un pan. Revisa el refrigerador: marcaba 9 °C por la tarde porque el exhibidor de pan tapaba la ventilación. Lo mueve. Anota la queja. El cliente sigue comprando leche con ella.` },
      vida: "Escribe tu política de devoluciones en 5 líneas y pégala junto a la caja. Abre una hoja de quejas del mes.",
      err: ["Discutir con el cliente.", "No registrar la queja ni su causa.", "Aceptar devoluciones sin ticket ni control."],
      ejer: [["Ordena los pasos para atender una queja.", "Escuchar, agradecer, disculparse, resolver, registrar y corregir la causa."], ["¿Qué haces con un producto defectuoso de origen que devolvió el cliente?", "Devolverlo al proveedor según el acuerdo de cambio."]],
      quiz: qz([
        ["ord", "Ordena los pasos para atender una queja.", ["Escuchar", "Agradecer", "Disculparse", "Resolver", "Registrar y corregir la causa"], "Método."],
        ["vf", "Un producto caducado vendido por la tienda se cambia o se devuelve el dinero.", true, "Derecho del consumidor."],
        ["om", "¿Para qué sirve la lista de quejas del mes?", ["Detectar problemas que se repiten", "Nada", "Castigar clientes", "Subir precios"], 0, "Información."],
        ["vf", "Conviene discutir con el cliente para defender a la tienda.", false, "Primero escuchar y resolver."],
        ["om", "¿Qué devolución generalmente no se acepta?", ["Producto de higiene abierto sin defecto", "Producto caducado", "Producto equivocado por error de la tienda", "Producto en mal estado"], 0, "Salvo defecto."]
      ]),
      res: ["Escucha, agradece, discúlpate, resuelve, registra y corrige.", "Ten una política de devoluciones escrita.", "Respeta los derechos del consumidor.", "Devuelve al proveedor lo defectuoso de origen.", "Las quejas repetidas son problemas de proceso."]
    },
    {
      id: "21-6", t: "Redes sociales y mapas para una tienda de barrio", d: "Que te encuentren y te recuerden.", min: 30,
      preg: "Si alguien busca en su celular «tienda abierta cerca», ¿aparece la tuya?",
      obj: ["Registrar la tienda en mapas en línea.", "Usar redes sociales de forma sencilla y constante.", "Medir si traen clientes."],
      txt: `## Mapas
Registra tu tienda en los mapas en línea más usados (perfil de negocio):
- Nombre, dirección exacta, teléfono, horario, fotos de fachada y de interior.
- Categoría: tienda de abarrotes o minisúper.
- Formas de pago y si tienes entrega a domicilio.
- Responde reseñas con amabilidad.

Así apareces cuando alguien busca «tienda abierta cerca», «abarrotes» o «agua garrafón».

## Redes sociales
No necesitas publicar todos los días. Lo útil para una tienda de barrio:
| Publicación | Ejemplo |
|---|---|
| Producto del día o llegada | «Ya llegó el pan de muerto» |
| Promoción con vigencia | «Martes de limpieza: 5 %» |
| Horario especial | «Abrimos el 16 de septiembre de 8 a 14 h» |
| Catálogo y pedidos | Enlace a WhatsApp |
| Comunidad | Felicitar a la escuela, avisos de la colonia |

Úsalas en **grupos de la colonia** (respetando sus reglas) y en tu propio perfil.

## Reglas
- Fotos **reales** y precios **correctos** (lo publicado también se respeta).
- No publiques datos de clientes ni fotos sin permiso.
- Constancia: 2–3 publicaciones por semana bien hechas valen más que 20 un mes y nada el siguiente.

## Medir
Pregunta a clientes nuevos cómo te conocieron y anota: «mapa», «Facebook», «WhatsApp», «pasaba por aquí».`,
      dentro: `Las cadenas invierten en publicidad masiva; la tiendita compite en lo local. Los mapas en línea son hoy la «guía de teléfonos» del barrio: muchos clientes de paso eligen la tienda que aparece abierta y con buenas reseñas. Estar bien registrado cuesta tiempo, no dinero.`,
      ej: { tit: "Doña Lupe aparece en el mapa", txt: `Registra su tienda con fotos y horario. En un mes recibe 14 reseñas de vecinos y empieza a recibir llamadas de personas que buscaban «garrafón de agua a domicilio». Pregunta a cada cliente nuevo cómo la encontró: 1 de cada 5 dice «en el mapa».` },
      vida: "Busca tu tienda en el mapa de tu celular. Si no aparece o tiene datos viejos, regístrala o corrígela hoy.",
      err: ["Datos viejos de horario en los mapas.", "Publicar precios que luego no se respetan.", "Publicar fotos de clientes sin permiso."],
      ejer: [["Menciona cuatro datos del perfil de negocio en un mapa.", "Nombre, dirección, horario y teléfono (también fotos, categoría, formas de pago)."], ["¿Cómo mides si las redes traen clientes?", "Preguntando a clientes nuevos cómo te conocieron y anotándolo."]],
      quiz: qz([
        ["vf", "Registrar la tienda en mapas en línea ayuda a que te encuentren clientes de paso.", true, "Búsquedas locales."],
        ["om", "¿Qué conviene publicar?", ["Promociones con vigencia y avisos de horario", "Datos de clientes", "Precios falsos", "Nada"], 0, "Información útil."],
        ["vf", "Un precio publicado en redes no tiene que respetarse en la tienda.", false, "Lo publicado se respeta."],
        ["om", "¿Qué vale más?", ["Constancia de pocas publicaciones bien hechas", "Muchas publicaciones un mes y nada después", "No publicar nunca", "Publicar datos personales"], 0, "Constancia."],
        ["om", "¿Cómo respondes una reseña negativa?", ["Con amabilidad y una solución", "Con insultos", "Borrándola sin leer", "Ignorándola siempre"], 0, "Muestra servicio."]
      ]),
      res: ["Registra la tienda en mapas con datos y fotos reales.", "Publica 2–3 veces por semana información útil.", "Respeta precios publicados y la privacidad.", "Responde reseñas con amabilidad.", "Mide cómo te conocen los clientes nuevos."]
    }
  ]
});
