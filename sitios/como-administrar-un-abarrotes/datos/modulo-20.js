// M20. Acomodo de la tienda y listas de apertura
registrarModulo({
  id: "m20", n: 20, nivel: 5, titulo: "Acomodo de la tienda y listas de apertura", quizMin: 25, quizN: 20,
  objetivo: "Diseñar el recorrido del cliente y las zonas calientes, acomodar por categorías, aplicar planogramas a la altura de los ojos, manejar refrigeradores y exhibidores en comodato, aprovechar la caja con productos de impulso, cuidar limpieza e iluminación y usar listas de apertura y cierre.",
  clave: "acomodo layout recorrido del cliente zonas calientes frias categorias planograma altura de los ojos refrigeradores exhibidores comodato caja impulso limpieza iluminacion letreros lista de apertura lista de cierre",
  actividades: ["Dibuja el plano de tu tienda y marca las zonas calientes y frías (o usa el [simulador S7](#/simulacion/S7)).", "Usa durante una semana las [listas de apertura](#/formatos/apertura) y [de cierre](#/formatos/cierre)."],
  sims: ["S7"], herr: ["C15"], gen: ["ticket"],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "¿Dónde conviene poner los productos básicos de compra diaria (leche, huevo, tortilla)?", ["Junto a la puerta", "Al fondo, para que el cliente recorra la tienda", "Fuera de la tienda", "Escondidos"], 1, "Así pasa frente a otros productos."],
    ["vf", "Los productos de impulso funcionan mejor junto a la caja.", true, "El cliente los ve mientras paga."],
    ["om", "La «altura de los ojos» en el anaquel es…", ["La zona que más vende", "La que menos vende", "Igual que el piso", "Solo para bodega"], 0, "Lo que se ve primero se vende más."]
  ]),
  lecciones: [
    {
      id: "20-1", e: true, t: "Recorrido del cliente y zonas calientes", d: "Por dónde camina el cliente y dónde mira.", min: 40,
      preg: "Si un cliente entra por leche, ¿frente a cuántos productos pasa antes de pagar?",
      obj: ["Dibujar el recorrido del cliente en tu tienda.", "Identificar zonas calientes y frías.", "Ubicar categorías según su papel."],
      txt: `El **acomodo** (o *layout*) decide qué ve el cliente y, por lo tanto, qué compra además de lo que vino a buscar.

!!dia recorrido

## Zonas
| Zona | Qué es | Qué poner |
|---|---|---|
| **Entrada** | Los primeros pasos; el cliente se ubica | Promociones de temporada, frutas y verduras (si tienes), productos de alto margen visibles |
| **Zona caliente** | Por donde pasa casi todo el mundo | Productos de margen e impulso |
| **Fondo** | El punto más lejano | **Básicos de destino** (leche, huevo, tortilla, refrescos fríos): obligan a recorrer |
| **Caja** | Donde todos esperan | Impulso: dulces, chicles, pilas, encendedores, botanas pequeñas |
| **Zonas frías** | Rincones poco visitados | Productos que el cliente busca a propósito (limpieza pesada, mascotas) o rediseñar el flujo |

## En una tiendita de mostrador
Si el cliente no recorre (atiendes desde el mostrador), el «recorrido» es su **mirada**:
- Lo que se ve **detrás de ti** y en la **vitrina** se vende más.
- Pon a la vista los productos de margen y de impulso.
- Los básicos pueden estar más atrás porque el cliente los pide de todas formas.

## Pasos
1. Dibuja el plano (puertas, mostrador, refrigeradores, anaqueles).
2. Observa a 20 clientes: por dónde caminan, dónde se detienen.
3. Marca zonas calientes y frías.
4. Mueve los básicos al fondo y el impulso a la caja.
5. Mide ventas por categoría antes y después (lección 6.4).

Practica con [S7](#/simulacion/S7).`,
      dentro: `Los supermercados ponen frutas y verduras a la entrada y lácteos y carnes al fondo; las tiendas de conveniencia ponen los refrigeradores de bebidas al fondo y la caja cerca de la puerta, con productos de impulso alrededor. Son diseños estudiados para que el cliente recorra la tienda. La tiendita puede aplicar la misma idea con pocos metros.`,
      ej: { tit: "El cambio en el acomodo de Doña Lupe", txt: `Antes: refrigerador de lácteos junto a la puerta. Los clientes de leche entraban, tomaban y pagaban. Después: lácteos y refrescos al fondo; botanas, galletas y limpieza en el camino; dulces en la caja. En un mes el ticket promedio sube de $78 a **$84** (+7.7 %).` },
      sim: "S7", herr: "C15",
      vida: "Observa a 20 clientes hoy y dibuja sus recorridos en el plano. ¿Hay zonas a las que nadie llega?",
      err: ["Poner los básicos junto a la puerta.", "Llenar la entrada de cajas y obstáculos.", "No medir el efecto del cambio."],
      ejer: [["¿Dónde pones los productos de impulso?", "Junto a la caja."], ["¿Por qué los básicos van al fondo?", "Para que el cliente recorra la tienda y vea otros productos."]],
      quiz: qz([
        ["om", "¿Qué es una zona caliente?", ["Por donde pasa casi todo el mundo", "Donde está el calentador", "Un rincón vacío", "La bodega"], 0, "Alta visibilidad."],
        ["vf", "En una tiendita de mostrador, lo que está a la vista detrás del tendero se vende más.", true, "Es la «mirada» del cliente."],
        ["om", "¿Qué conviene poner a la entrada?", ["Promociones de temporada", "Cajas vacías", "Productos de limpieza pesada", "La basura"], 0, "Lo que llama la atención."],
        ["vf", "Mover el acomodo puede subir el ticket promedio.", true, "El cliente ve más productos."],
        ["om", "Para saber si funcionó un cambio de acomodo hay que…", ["Medir ventas antes y después", "Preguntar al proveedor", "No hacer nada", "Esperar un año"], 0, "Datos."]
      ]),
      res: ["El acomodo decide qué ve el cliente.", "Básicos al fondo, impulso en la caja.", "Margen e impulso en las zonas calientes.", "En mostrador, cuida lo que el cliente ve.", "Mide antes y después."]
    },
    {
      id: "20-2", t: "Acomodo por categorías", d: "Que el cliente encuentre todo fácil.", min: 30,
      preg: "¿El cliente encuentra el cloro junto al detergente o junto al jamón?",
      obj: ["Agrupar productos por categoría y uso.", "Separar alimentos de químicos.", "Ubicar productos complementarios juntos."],
      txt: `## Reglas
1. **Agrupar por categoría**: lácteos con lácteos, limpieza con limpieza.
2. **Separar alimentos de químicos**: limpieza y productos para plagas lejos de alimentos (también lo pide la NOM-251; lección 3.5).
3. **Complementarios juntos**: pasta + salsa de tomate; café + azúcar + galletas; tortilla + crema.
4. **Del más vendido al menos vendido**: dentro de la categoría, la marca líder en el mejor lugar.
5. **Pesados abajo**: garrafones, bultos y paquetes grandes en la parte baja (seguridad y comodidad).
6. **Señalización**: letreros sencillos de categoría si el cliente recorre la tienda.

## Bloques sugeridos para una tienda pequeña
| Bloque | Categorías |
|---|---|
| Fríos | Lácteos, carnes frías, bebidas, hielo |
| Despensa | Granos, aceite, enlatados, pastas, salsas, café, azúcar |
| Pan y dulces | Pan de caja, galletas, pastelillos, dulces |
| Botanas | Papas, cacahuates, palomitas |
| Limpieza | Detergentes, cloro, jabones, papel |
| Higiene personal | Pasta dental, shampoo, toallas |
| Urgencia | Pilas, focos, encendedores, medicamentos de venta libre |

## Revisar cada temporada
Algunas categorías crecen por temporada (útiles, fiesta, Día de Muertos): dales un espacio temporal visible y regrésalo a su tamaño después.`,
      dentro: `Los supermercados organizan los pasillos por «misiones de compra»: desayuno, limpieza del hogar, cuidado personal. En los planogramas de las cadenas, cada categoría tiene un lugar fijo y la marca líder suele estar en la mejor posición, a veces por acuerdos con el fabricante. La tiendita puede ordenar por misión con unos cuantos anaqueles.`,
      ej: { tit: "El rincón del desayuno", txt: `Doña Lupe junta en un solo anaquel: café, azúcar, galletas, pan de caja, mermelada y cajeta. Las ventas del café suben 12 % y las de mermelada 25 %, porque el cliente que va por pan ve lo demás.` },
      sim: "S7",
      vida: "Revisa si tienes químicos junto a alimentos y corrígelo hoy. Elige una pareja de productos complementarios y ponlos juntos.",
      err: ["Mezclar limpieza con alimentos.", "Poner productos pesados arriba.", "Cambiar todo de lugar seguido y confundir a los clientes."],
      ejer: [["Menciona dos parejas de productos complementarios.", "Pasta y salsa de tomate; tortilla y crema (también café y azúcar)."], ["¿Dónde van los productos pesados?", "En la parte baja del anaquel."]],
      quiz: qz([
        ["vf", "Los productos de limpieza pueden ir junto al jamón.", false, "Se separan de los alimentos."],
        ["om", "¿Qué conviene juntar?", ["Productos complementarios", "Cloro y leche", "Insecticida y pan", "Nada"], 0, "Venden juntos."],
        ["om", "Los productos pesados van…", ["Abajo", "Arriba", "En el techo", "En la caja"], 0, "Seguridad y comodidad."],
        ["vf", "Dentro de una categoría, la marca líder suele ir en el mejor lugar.", true, "Es la más buscada."],
        ["om", "¿Qué es una «misión de compra»?", ["Agrupar por la necesidad del cliente (desayuno, limpieza)", "Un impuesto", "Un proveedor", "Un tipo de caja"], 0, "Organización por uso."]
      ]),
      res: ["Agrupa por categoría y por uso.", "Separa alimentos y químicos.", "Pon complementarios juntos.", "Pesados abajo, líderes en el mejor lugar.", "Ajusta espacios por temporada."]
    },
    {
      id: "20-3", t: "Planograma: a la altura de los ojos", d: "Qué va en cada nivel del anaquel.", min: 30,
      preg: "¿Qué producto pones en el estante que el cliente ve primero?",
      obj: ["Explicar qué es un planograma.", "Usar los niveles del anaquel según su efecto.", "Mantener frentes llenos y ordenados."],
      txt: `Un **planograma** es un dibujo de cómo va acomodado cada anaquel: qué producto, en qué nivel y con cuántos **frentes** (cuántas piezas se ven al frente).

## Los niveles
| Nivel | Altura aproximada | Qué poner |
|---|---|---|
| **Superior** | Arriba de los ojos | Productos ligeros, de marca conocida que el cliente busca, o de reserva |
| **Altura de los ojos** | El que se ve primero | Productos de **margen** y alta rotación que quieres impulsar |
| **Altura de las manos** | A la mano | Productos de compra frecuente |
| **Inferior** | Abajo | Pesados, grandes, económicos o de compra planeada |

La frase común es: **«lo que se ve se vende»**.

## Frentes
- Más frentes = más visibilidad. Da más frentes a los productos A y de margen.
- Mantén los frentes **llenos** («fronteo»): jala el producto hacia adelante cuando se vende.
- Etiqueta de precio **debajo** de cada producto.

## Un planograma sencillo
Toma una foto de cada anaquel bien acomodado y pégala en la bodega: así quien surte sabe cómo dejarlo.

## Acuerdos con fabricantes
Algunos fabricantes piden espacios o niveles específicos a cambio de apoyos. Acepta si te conviene, pero **tú decides** dónde van tus productos de margen.`,
      dentro: `En las cadenas, el planograma de cada categoría se diseña en oficinas centrales y se envía a todas las tiendas; los fabricantes negocian su posición en el anaquel. Las tiendas de conveniencia cambian planogramas por temporada. La foto del anaquel bien acomodado es la versión de la tiendita.`,
      ej: { tit: "El anaquel de limpieza de Doña Lupe", txt: `Puso a la altura de los ojos el jabón de trastes y el limpiador multiusos (margen 30 %), a la mano el detergente (A), abajo los garrafones de cloro y suavizante (pesados) y arriba las esponjas (ligeras). Las ventas de la categoría suben 15 %.` },
      sim: "S7",
      vida: "Toma foto de tus 5 anaqueles principales después de acomodarlos. Pégalas en la bodega como planograma.",
      err: ["Productos pesados en el nivel superior.", "Frentes vacíos con producto en la bodega.", "Ceder todo el espacio a un fabricante sin calcular."],
      ejer: [["¿Qué productos van a la altura de los ojos?", "Los de margen y alta rotación que quieres impulsar."], ["¿Qué es «frontear»?", "Jalar el producto hacia adelante para que el frente se vea lleno."]],
      quiz: qz([
        ["om", "¿Qué nivel del anaquel vende más?", ["Altura de los ojos", "El piso", "El techo", "Todos igual"], 0, "Lo que se ve primero."],
        ["vf", "Un planograma indica qué producto va en cada nivel y con cuántos frentes.", true, "Es el dibujo del anaquel."],
        ["om", "¿Qué va en el nivel inferior?", ["Pesados y grandes", "Dulces de impulso", "Productos de margen", "Nada"], 0, "Seguridad."],
        ["vf", "Los frentes vacíos no afectan la venta.", false, "Lo que no se ve no se vende."],
        ["om", "¿Cómo se hace un planograma sencillo?", ["Con una foto del anaquel bien acomodado", "Con el recibo de luz", "No se puede", "Con un contador"], 0, "Guía para quien surte."]
      ]),
      res: ["El planograma dice qué va en cada nivel.", "A la altura de los ojos: margen y rotación.", "Pesados abajo, ligeros arriba.", "Mantén frentes llenos.", "Una foto puede ser tu planograma."]
    },
    {
      id: "20-4", t: "Refrigeradores y exhibidores del proveedor (comodato)", d: "Aprovecharlos sin perder el control.", min: 30,
      preg: "Tienes tres refrigeradores de tres marcas distintas. ¿Te ayudan o te estorban?",
      obj: ["Ubicar refrigeradores y exhibidores en el plano.", "Cumplir y negociar condiciones de comodato.", "Evaluar si un exhibidor vale su espacio."],
      txt: `Los fabricantes prestan **refrigeradores**, **racks** de botanas y pan, **exhibidores** de dulces y **congeladores** de helado (lección 2.6).

## Ubicación
- **Refrigeradores de bebidas**: al fondo o en el camino natural (atraen al cliente).
- **Racks de botanas**: cerca de bebidas o de la caja.
- **Exhibidores de dulces**: en la caja, a la altura de los niños con cuidado.
- **Congelador de helados**: visible, lejos de fuentes de calor.

## Condiciones habituales
- El equipo es del fabricante (comodato) y se devuelve si se pide.
- Se llena con **sus productos**.
- Debe estar **conectado**, limpio y en lugar visible.
- A veces hay un **volumen mínimo** de compra.

## ¿Vale su espacio?
Calcula la **utilidad por metro** del exhibidor (lección 6.4). Un rack que deja $300 al mes en un metro de pasillo puede valer menos que un anaquel tuyo con productos de margen que dejarían $1,200.

## Mantenerlos
- Limpieza semanal y producto **fronteado**.
- Aviso al fabricante si falla (es su responsabilidad repararlo).
- Revisa el **consumo de luz**: la luz la pagas tú.`,
      dentro: `En las tiendas de conveniencia, la distribución de refrigeradores por marca suele negociarse con los fabricantes, y estos pagan por espacio o exhibición. Para el tendero, cada equipo en comodato tiene un valor (lo que vende) y un costo (espacio y luz). Medir ambos permite negociar mejor.`,
      ej: { tit: "El tercer refrigerador de Doña Lupe", txt: `Tenía un refrigerador de una bebida energética que vendía 2 cajas al mes ($240 de utilidad) y gastaba unos $350 de luz. Pidió al fabricante retirarlo y en su lugar puso un anaquel de limpieza que deja $1,100 al mes.` },
      sim: "S7",
      vida: "Haz una tabla de tus equipos en comodato: qué vende cada uno al mes, cuánta luz gasta y cuánto espacio ocupa.",
      err: ["Aceptar todo equipo que ofrecen.", "Llenar un refrigerador de una marca con otra sin permiso.", "No calcular la luz de cada equipo."],
      ejer: [["Un rack deja $400 al mes en un metro; un anaquel tuyo dejaría $900 en ese metro. ¿Qué conviene?", "El anaquel propio, salvo que haya un apoyo que compense la diferencia."]],
      quiz: qz([
        ["vf", "La luz del refrigerador en comodato la paga normalmente el tendero.", true, "Hay que considerarla."],
        ["om", "¿Dónde conviene el refrigerador de bebidas?", ["Al fondo o en el camino natural", "Bloqueando la puerta", "En la bodega", "En la calle"], 0, "Atrae al cliente."],
        ["vf", "Conviene aceptar todo exhibidor que ofrezcan los proveedores.", false, "Evalúa utilidad por metro."],
        ["om", "Si el refrigerador en comodato falla, ¿quién lo repara normalmente?", ["El fabricante dueño", "El tendero siempre", "El SAT", "Nadie"], 0, "Es su equipo."],
        ["om", "¿Qué compara la utilidad por metro?", ["Lo que deja cada espacio", "El precio del equipo", "El IVA", "Nada"], 0, "Decide qué va en cada lugar."]
      ]),
      res: ["Los equipos en comodato son del fabricante.", "Ubícalos según el recorrido.", "Cumple condiciones y pide reparaciones.", "Calcula la utilidad por metro y la luz.", "Retira lo que no vale su espacio."]
    },
    {
      id: "20-5", t: "Caja y productos de impulso", d: "El metro cuadrado más valioso de la tienda.", min: 30,
      preg: "¿Qué compra un cliente mientras espera a que le den el cambio?",
      obj: ["Elegir productos de impulso para la caja.", "Ordenar la zona de caja.", "Usar la sugerencia de venta."],
      txt: `La **caja** es por donde pasan **todos** los clientes. Es el lugar ideal para los productos de **impulso**: los que el cliente no planeaba comprar pero compra al verlos.

## Buenos productos de impulso
- Dulces, chicles, chocolates pequeños.
- Pilas, encendedores, rastrillos (¡vigilados, son de robo frecuente!).
- Botanas pequeñas, cacahuates.
- Bebidas frías individuales (refrigerador pequeño cerca de la caja).
- Productos de temporada (paraguas en lluvia, cubrebocas, protector solar).

## Ordenar la caja
- Espacio para que el cliente ponga sus productos.
- **Terminal** de tarjeta a la mano.
- **Cajón** cerrado y fuera de la vista.
- Exhibidores **pequeños** que no estorben ni tapen la vista del tendero.
- Productos de alto valor **detrás del mostrador** o en exhibidor cerrado.

## Sugerir
Una pregunta sencilla sube el ticket:
- «¿Algo más? ¿Ya lleva tortillas?»
- «Tenemos el pan recién llegado.»
- «Con el refresco, ¿le doy unas papas?»
Sugerir no es presionar: es recordar.

## Medir
Compara el **ticket promedio** antes y después de ordenar la caja y empezar a sugerir.`,
      dentro: `Las tiendas de conveniencia y los supermercados diseñan la zona de cajas con productos de impulso de alto margen, muchas veces con espacios pagados por los fabricantes. El cajero suele estar capacitado para sugerir productos complementarios. Es el mismo principio en la tiendita.`,
      ej: { tit: "La caja de Doña Lupe", txt: `Agrega un exhibidor de dulces y chicles, un pequeño refrigerador de agua y jugos individuales y entrena a Toño a preguntar «¿algo más?». En un mes las ventas de impulso pasan de $3,200 a $5,100 y el ticket sube $3.` },
      sim: "S7", herr: "C15",
      vida: "Ordena tu caja hoy: quita lo que estorba, pon dos exhibidores de impulso y practica una frase de sugerencia.",
      err: ["Saturar la caja de exhibidores que tapan la vista.", "Dejar productos caros sin vigilancia.", "Presionar al cliente en lugar de sugerir."],
      ejer: [["Menciona cuatro productos de impulso.", "Dulces, chicles, pilas, encendedores (también botanas pequeñas y bebidas individuales)."], ["Escribe una frase para sugerir sin presionar.", "«¿Algo más? ¿Ya lleva tortillas?»"]],
      quiz: qz([
        ["om", "¿Por qué la caja es valiosa?", ["Pasan todos los clientes", "Es oscura", "Está lejos", "Nadie la ve"], 0, "Máxima visibilidad."],
        ["vf", "Los productos pequeños de alto valor deben estar vigilados.", true, "Son de robo frecuente."],
        ["om", "¿Qué sube el ticket en la caja?", ["Sugerir productos complementarios", "Quitar los dulces", "Cerrar el cajón con llave", "Apagar la luz"], 0, "Recordar sin presionar."],
        ["vf", "Conviene que los exhibidores de la caja tapen la vista del tendero.", false, "Debe poder ver la tienda."],
        ["om", "¿Cómo mides si funcionó el cambio en la caja?", ["Ticket promedio antes y después", "Preguntando al vecino", "No se mide", "Con el IVA"], 0, "Datos."]
      ]),
      res: ["Por la caja pasan todos los clientes.", "Pon impulso: dulces, pilas, bebidas individuales.", "Cuida la vista del tendero y los productos caros.", "Sugiere sin presionar.", "Mide el ticket promedio."]
    },
    {
      id: "20-6", t: "Limpieza, iluminación y letreros", d: "Lo que el cliente percibe antes de comprar.", min: 30,
      preg: "Si entras a una tienda oscura y con polvo, ¿confías en su jamón?",
      obj: ["Mantener la tienda limpia con una rutina.", "Mejorar la iluminación con bajo costo.", "Usar letreros claros."],
      txt: `## Limpieza
| Frecuencia | Qué limpiar |
|---|---|
| Diario | Piso, mostrador, báscula, rebanadora, refrigeradores por fuera, baño (si hay) |
| Semanal | Anaqueles (por secciones), refrigeradores por dentro, vidrios |
| Mensual | Bodega, techos, detrás de equipos |
Usa un **calendario de limpieza** con firma (lo pide también la autoridad sanitaria; lección 3.5).

## Iluminación
- Luz **blanca** y pareja; sin rincones oscuros (además de vender más, reduce robos).
- Focos **LED**: gastan menos.
- Iluminación especial en frescos y refrigeradores.
- Fachada iluminada en la noche: atrae y da seguridad.

## Letreros
- **Fachada**: nombre, giro y horario visibles desde la calle (el anuncio puede requerir permiso municipal; lección 3.3).
- **Precios** claros (lección 17.8).
- **Promociones** con vigencia.
- **Avisos** obligatorios o útiles: no venta de alcohol y tabaco a menores, formas de pago, «conserve en refrigeración».
- Letra grande, pocos colores, sin faltas de ortografía.

## La primera impresión
El cliente decide en segundos si la tienda es confiable. Limpieza, luz y orden comunican **higiene, frescura y precio justo**.`,
      dentro: `Las cadenas tienen manuales de imagen: limpieza a horas fijas, iluminación estándar, letreros con diseño uniforme. Por eso un OXXO se ve igual en cualquier ciudad. La tiendita puede tener su propio «manual» de una hoja con la rutina de limpieza y el formato de letreros.`,
      ej: { tit: "Una inversión pequeña de Doña Lupe", txt: `Cambió 8 focos viejos por LED ($1,100), pintó la fachada de blanco con letras rojas ($2,400) y puso un horario visible. Su recibo de luz bajó unos $180 al bimestre y los vecinos empezaron a comentar «se ve más bonita la tienda».` },
      sim: "S7",
      vida: "Haz un calendario de limpieza con tareas diarias, semanales y mensuales y pégalo en la bodega con espacio para firmar.",
      err: ["Rincones oscuros.", "Letreros escritos a mano ilegibles o con faltas.", "Limpiar solo cuando «se ve sucio»."],
      ejer: [["Menciona tres tareas de limpieza diarias.", "Piso, mostrador y báscula (también rebanadora y refrigeradores por fuera)."]],
      quiz: qz([
        ["vf", "Los rincones oscuros pueden aumentar los robos.", true, "Menos visibilidad."],
        ["om", "¿Qué foco conviene para ahorrar luz?", ["LED", "Incandescente", "Ninguno", "Velas"], 0, "Gasta menos."],
        ["vf", "El anuncio de la fachada puede requerir permiso municipal.", true, "Lección 3.3."],
        ["om", "¿Qué comunican la limpieza y la luz?", ["Higiene y confianza", "Precios altos", "Nada", "Desorden"], 0, "Primera impresión."],
        ["om", "¿Cada cuánto se limpian los refrigeradores por dentro?", ["Cada semana", "Cada año", "Nunca", "Cada 5 años"], 0, "Rutina semanal."]
      ]),
      res: ["Usa un calendario de limpieza con firma.", "Luz blanca, pareja y LED.", "Letreros claros, legibles y sin faltas.", "La fachada iluminada atrae y da seguridad.", "La primera impresión decide la confianza."]
    },
    {
      id: "20-7", e: true, t: "Lista de apertura", d: "Todo lo que se revisa antes de abrir la cortina.", min: 30,
      preg: "¿Qué revisas antes de vender el primer producto del día?",
      obj: ["Seguir una lista de apertura.", "Detectar problemas antes de que lleguen los clientes.", "Estandarizar la apertura para cualquier persona."],
      txt: `Una **lista de apertura** hace que la tienda abra igual cada día, la abra quien la abra.

## Lista sugerida (15–20 minutos)
**Seguridad**
- [ ] Revisar desde afuera que no haya señales de entrada forzada.
- [ ] Abrir, encender luces y desactivar alarma (si hay).

**Equipo**
- [ ] Revisar refrigeradores y congeladores: temperatura en la bitácora (lección 14.4).
- [ ] Encender punto de venta, impresora, terminal; revisar que haya papel.
- [ ] Revisar báscula: en cero y nivelada.

**Caja**
- [ ] Contar el **fondo de caja** y anotarlo (lección 4.1).
- [ ] Revisar que haya cambio suficiente.

**Mercancía**
- [ ] Frontear anaqueles y refrigeradores.
- [ ] Revisar fechas de los productos del día (calendario, lección 14.2).
- [ ] Retirar frescos dañados.
- [ ] Revisar productos bajo mínimo y faltantes (lección 15.8).

**Imagen**
- [ ] Barrer la entrada y limpiar el mostrador.
- [ ] Revisar etiquetas de promociones vigentes.

**Plan del día**
- [ ] Revisar qué proveedores llegan hoy y qué hay que pagar.

Imprime el [formato de apertura](#/formatos/apertura).`,
      dentro: `En las tiendas de cadena, la apertura sigue un procedimiento escrito que incluye arqueo del fondo, revisión de equipos y fronteo. Algunas cadenas lo registran en una aplicación. La ventaja de la lista es que no depende de la memoria ni del ánimo de quien abre.`,
      ej: { tit: "Lo que la lista evitó", txt: `Un lunes, al revisar la bitácora en la apertura, Toño encuentra el congelador a −8 °C. Llama a Doña Lupe y al técnico antes de abrir y pasan los helados al congelador de casa. Sin la lista, se habrían echado a perder $2,800 de producto.` },
      sim: "S1",
      vida: "Imprime la lista de apertura, plastifícala y úsala con un plumón borrable cada mañana durante una semana.",
      err: ["Abrir sin contar el fondo.", "No revisar temperaturas.", "Depender de la memoria de una persona."],
      ejer: [["Menciona cinco puntos de la lista de apertura.", "Revisar seguridad, temperaturas, contar fondo, frontear y revisar fechas (también encender sistema y revisar bajo mínimo)."]],
      quiz: qz([
        ["vf", "La lista de apertura sirve para que la tienda abra igual sin importar quién abre.", true, "Estandariza."],
        ["om", "¿Qué se cuenta en la apertura?", ["El fondo de caja", "Toda la mercancía", "Los clientes", "Nada"], 0, "Para el arqueo del día."],
        ["om", "¿Qué se anota en la bitácora en la apertura?", ["Temperatura de refrigeradores", "El clima", "La venta", "El IVA"], 0, "Cadena de frío."],
        ["vf", "Revisar señales de entrada forzada es parte de la apertura.", true, "Seguridad primero."],
        ["om", "¿Qué se revisa sobre la mercancía al abrir?", ["Fronteo, fechas y frescos dañados", "Solo el precio", "Nada", "El color de los empaques"], 0, "Tienda lista para vender."]
      ]),
      res: ["La apertura sigue una lista escrita.", "Seguridad, equipo, caja, mercancía, imagen y plan.", "Cuenta el fondo y revisa temperaturas.", "Frontea y revisa fechas.", "No dependas de la memoria."]
    },
    {
      id: "20-8", t: "Lista de cierre", d: "Cerrar seguro, ordenado y con la caja cuadrada.", min: 30,
      preg: "¿Qué pasa si cierras con prisa y dejas el congelador abierto?",
      obj: ["Seguir una lista de cierre.", "Asegurar efectivo, equipo y local.", "Dejar la tienda lista para el día siguiente."],
      txt: `## Lista sugerida (20–30 minutos)
**Caja**
- [ ] Corte Z y arqueo (lección 4.8).
- [ ] Separar el fondo de mañana.
- [ ] Guardar el efectivo en la caja fuerte o preparar el depósito.
- [ ] Firmar el formato de arqueo.

**Mercancía**
- [ ] Guardar en refrigeración lo que se exhibió afuera (jamón, queso, crema).
- [ ] Tapar granel y productos abiertos.
- [ ] Anotar mermas del día (lección 16.1).
- [ ] Actualizar la lista de faltantes.

**Equipo**
- [ ] Temperatura de refrigeradores en la bitácora.
- [ ] Puertas de refrigeradores y congeladores **cerradas**.
- [ ] Apagar lo que no debe quedar encendido (rebanadora, luces interiores innecesarias, computadora si aplica).
- [ ] Respaldar el sistema si toca (lección 19.7).

**Limpieza**
- [ ] Barrer, limpiar mostrador, báscula y rebanadora.
- [ ] Sacar la basura.

**Seguridad**
- [ ] Revisar baño y bodega: que no haya nadie.
- [ ] Cerrar ventanas y puertas traseras.
- [ ] Luz de fachada encendida (si es seguro).
- [ ] Activar alarma y cerrar cortina.

Imprime el [formato de cierre](#/formatos/cierre).

!> Cierra acompañado si es posible y varía tu rutina de salida cuando llevas efectivo (lección 4.5).`,
      dentro: `Las cadenas cierran (o hacen el cambio de turno nocturno) con procedimientos escritos que incluyen el arqueo, el resguardo de efectivo y la revisión de seguridad. Muchos incidentes ocurren al cierre, cuando hay efectivo y menos gente. La lista ayuda a no saltarse pasos por cansancio.`,
      ej: { tit: "El cierre de Doña Lupe en 25 minutos", txt: `20:40 corte Z y arqueo (10 min) · 20:50 guarda jamón y queso, tapa granel, anota mermas (5 min) · 20:55 bitácora y puertas (3 min) · 20:58 limpieza rápida y basura (5 min) · 21:03 revisión de bodega, alarma y cortina (2 min).` },
      sim: "S1",
      vida: "Imprime la lista de cierre y úsala una semana. Anota cuánto tiempo te toma y qué paso olvidabas antes.",
      err: ["Dejar puertas de refrigeradores abiertas.", "Cerrar sin revisar baño y bodega.", "Salir siempre a la misma hora con el efectivo."],
      ejer: [["Menciona tres pasos de caja en el cierre.", "Corte Z y arqueo, separar el fondo y guardar el efectivo (también firmar)."], ["¿Por qué revisar el baño y la bodega antes de cerrar?", "Para asegurarte de que no se quede nadie escondido."]],
      quiz: qz([
        ["om", "¿Qué se hace con el jamón exhibido al cierre?", ["Guardarlo en refrigeración", "Dejarlo afuera", "Tirarlo siempre", "Venderlo a cero"], 0, "Cadena de frío."],
        ["vf", "Revisar baño y bodega antes de cerrar es una medida de seguridad.", true, "Que no se quede nadie."],
        ["om", "¿Qué se anota en el cierre?", ["Mermas del día y faltantes", "El clima", "Los cumpleaños", "Nada"], 0, "Para el control."],
        ["vf", "Conviene salir siempre a la misma hora y por la misma ruta con el efectivo.", false, "Varía la rutina."],
        ["om", "¿Qué se revisa en los refrigeradores al cierre?", ["Temperatura y que las puertas estén cerradas", "El color", "Nada", "El precio"], 0, "Equipo."]
      ]),
      res: ["El cierre también sigue una lista.", "Corte, arqueo, fondo y resguardo del efectivo.", "Guardar refrigerados, tapar granel y anotar mermas.", "Puertas cerradas y bitácora.", "Revisión de seguridad antes de bajar la cortina."]
    }
  ]
});
