// M1. Tipos de tienda
registrarModulo({
  id: "m1", n: 1, nivel: 1, titulo: "Tipos de tienda", quizMin: 20, quizN: 20,
  objetivo: "Distinguir los formatos de comercio de alimentos y abarrotes en México —tiendita, minisúper, conveniencia, descuento, supermercado, club de precio, mayorista, mercado y tienda de fabricante— y qué implica administrar cada uno.",
  clave: "tipos de tienda formato abarrotes miscelanea minisuper conveniencia descuento hard discount supermercado hipermercado club de precio mayorista mercado tianguis central de abasto modelorama",
  actividades: ["Recorre 500 metros alrededor de tu tienda (o del local que piensas rentar) y clasifica cada comercio de alimentos que encuentres según los formatos de este módulo.", "Elige un competidor de cada formato y anota tres cosas que hace mejor que tú y tres que tú haces mejor."],
  sims: ["S1"], herr: ["C15"],
  evaluacion: "Quiz de módulo de 20 preguntas (20 min). Se aprueba con el 70 %.",
  extra: qz([
    ["rel", "Relaciona cada empresa con su formato.", [["OXXO", "Tienda de conveniencia"], ["Tiendas Neto", "Tienda de descuento"], ["Costco", "Club de precio con membresía"], ["Smart & Final", "Mayoreo sin membresía"]], "Cada formato tiene una forma distinta de ganar dinero."],
    ["om", "¿Qué formato tiene surtido corto, muchas marcas propias y precios bajos?", ["Conveniencia", "Descuento (hard discount)", "Hipermercado", "Tienda gourmet"], 1, "Neto, 3B y Bara usan ese modelo."],
    ["vf", "Un mercado público suele estar formado por muchos locatarios independientes.", true, "Cada puesto es un negocio, con una administración del mercado que cobra cuotas."],
    ["om", "¿Cuál es la principal ventaja de la tiendita de la esquina?", ["Precios más bajos que el súper", "Cercanía, horario y trato personal", "Surtido más grande", "Estacionamiento"], 1, "La cercanía y la confianza son su fuerza."],
    ["vf", "Soriana opera varios formatos con nombres distintos (Híper, Súper, Mercado, Express y City Club).", true, "Lo reporta a la Bolsa Mexicana de Valores."]
  ]),
  lecciones: [
    {
      id: "1-1", e: true, t: "La tiendita de abarrotes y la miscelánea", d: "El formato más numeroso de México: cómo es y cómo se administra.", min: 35,
      preg: "En tu calle probablemente hay más tienditas que farmacias, bancos y supermercados juntos. ¿Por qué sobreviven frente a las cadenas?",
      obj: ["Describir cómo es una tienda de abarrotes típica en México.", "Identificar sus fortalezas y sus debilidades.", "Conocer cifras del sector y su estado de verificación."],
      txt: `La **tienda de abarrotes** —también llamada miscelánea, tiendita, tienda de la esquina o de barrio— es un comercio pequeño, casi siempre familiar, que vende productos básicos de consumo diario: refrescos, botanas, pan, leche, huevo, tortillas, enlatados, granos, artículos de limpieza y de higiene personal. Muchas también venden recargas de celular, cobran servicios y venden cerveza y cigarros.

## Cuántas hay
Según el Censo Económico 2019 del INEGI, en México había **574,141 tiendas de abarrotes**, 53,553 minisúpers y 6,067 supermercados {secundaria} (cifra citada por el gobierno de Nuevo León; [ver fuente](https://www.nl.gob.mx/es/publicaciones/resultados-censos-economicos-2019)). Ese mismo censo indica que los abarrotes son **27.4 % de los establecimientos** del comercio al por menor, pero solo alrededor de **4.5 % de la producción** del sector {secundaria}: son muchos y pequeños. La Alianza Nacional de Pequeños Comerciantes (ANPEC) habla de unos **1.2 millones** de tienditas y pequeños negocios {nv}.

## Cómo es por dentro
| Característica | Lo típico |
|---|---|
| Tamaño | 15 a 60 m², a veces en la cochera de la casa |
| Personas | La familia: dueño o dueña, hijos, a veces un empleado |
| Productos | 300 a 1,500 diferentes |
| Ticket promedio | Bajo: alrededor de $100 en muchos comercios (encuesta de 2026) {secundaria} |
| Horario | Largo: de 7 a 22 h, todos los días |
| Proveedores | Preventa y reparto de los fabricantes (refrescos, pan, botanas, lácteos, cerveza) + compras en mayoreo |
| Control | Casi siempre de memoria y en libreta |

## Fortalezas
- **Cercanía**: el cliente camina dos minutos.
- **Confianza y trato**: conoce al cliente por su nombre; a veces fía.
- **Venta por pieza o por gramo**: medio kilo de azúcar, un huevo, una sola pila.
- **Horario**: abre temprano y cierra tarde.
- **Costos bajos**: local propio y trabajo familiar.

## Debilidades
- Compra en cantidades pequeñas, por eso **paga más caro** que una cadena.
- **Poco control**: no sabe su utilidad, su merma ni sus productos más rentables.
- Mezcla el dinero de la casa con el de la tienda.
- Depende de pocas personas: si el dueño se enferma, la tienda cierra.
- Es vulnerable a la **inseguridad** y a la **extorsión**.

En la encuesta «Pulso de la tienda de barrio 2026» de ANPEC, el 77.5 % de los comerciantes dijo sentir que su negocio está en riesgo {secundaria} ([El Imparcial, 2026](https://www.elimparcial.com/dinero/2026/08/05/la-inseguridad-y-la-inflacion-golpean-con-fuerza-a-la-tiendita-de-barrio-en-mexico-durante-2026-donde-el-alza-en-los-recibos-de-luz-y-la-extorsion-amenazan-con-el-cierre-al-77-de-estos-negocios/)). La buena noticia: casi todas las debilidades se corrigen con **administración**, que es lo que aprenderás en este curso.`,
      dentro: `Los grandes fabricantes viven de las tienditas: el «canal tradicional». Grupo Modelo recibe el 96 % de los pedidos de ese canal por su aplicación BEES {secundaria}, y cerca del 17 % de las ventas de Coca-Cola FEMSA pasan por su plataforma para tenderos Juntos+ {secundaria}. Por eso los fabricantes prestan refrigeradores, dan exhibidores y capacitan a los tenderos: les conviene que la tiendita sobreviva.`,
      ej: { tit: "La tienda de Doña Lupe en números", txt: `| Dato | Valor |
|---|---|
| Superficie | 28 m² (la cochera) |
| Productos distintos | ≈ 650 |
| Clientes al día | ≈ 90 |
| Ticket promedio | $78 |
| Ventas al mes | 90 × $78 × 30 = **$210,600** |

Con la calculadora [C15](#/herramienta/C15) puedes sacar el ticket promedio y los clientes al día de tu propia tienda.` },
      herr: "C15",
      vida: "Escribe en una tarjeta tus tres fortalezas frente a la cadena más cercana (por ejemplo: fío a clientes conocidos, vendo suelto, abro a las 6:30). Esas fortalezas son las que no debes perder cuando ordenes tu tienda.",
      err: ["Pensar que la tiendita no puede competir: compite en cercanía, trato y venta suelta, no en precio.", "Creer que «administrar» es solo para empresas grandes.", "Confiar todo a la memoria del dueño."],
      ejer: [["Una tienda atiende 120 clientes al día con un ticket de $65. ¿Cuánto vende en un mes de 30 días?", "120 × $65 × 30 = $234,000."], ["Menciona dos debilidades de la tiendita que se corrigen con administración.", "Por ejemplo: no saber la utilidad y mezclar el dinero de la casa; no medir la merma."]],
      quiz: qz([
        ["om", "Según el Censo Económico 2019, ¿cuántas tiendas de abarrotes había en México?", ["Unas 57 mil", "Unas 574 mil", "Unos 5.7 millones", "Unas 6 mil"], 1, "574,141, según la cifra citada por el gobierno de Nuevo León."],
        ["vf", "La tiendita suele pagar su mercancía más cara que una cadena.", true, "Porque compra en cantidades pequeñas."],
        ["om", "¿Cuál es una fortaleza de la tiendita?", ["Compra en enormes volúmenes", "Venta por pieza y cercanía", "Tiene estacionamiento", "Tiene más de 10,000 productos"], 1, "Vende un huevo o medio kilo de azúcar y está a dos minutos."],
        ["vf", "La cifra de 1.2 millones de tienditas de ANPEC está verificada en una fuente oficial.", false, "Se marca como no verificada."],
        ["num", "Una tienda atiende 80 clientes al día con un ticket de $90. ¿Cuánto vende en 30 días?", 216000, "$", "80 × 90 × 30 = $216,000."]
      ]),
      res: ["La tiendita es el formato más numeroso de México.", "Es pequeña, familiar, con ticket bajo y horario largo.", "Sus fortalezas: cercanía, confianza, venta por pieza y horario.", "Sus debilidades: compra cara, poco control y mezcla de dinero.", "La mayoría de sus debilidades se corrigen con administración."]
    },
    {
      id: "1-2", t: "El minisúper", d: "Más metros, más productos, más control: el siguiente paso de la tiendita.", min: 30,
      preg: "¿En qué momento una tiendita deja de serlo y se convierte en minisúper?",
      obj: ["Distinguir un minisúper de una tiendita.", "Identificar lo que cambia en la administración al crecer.", "Reconocer los costos nuevos que trae el formato."],
      txt: `Un **minisúper** es una tienda de autoservicio pequeña: el cliente toma los productos de los anaqueles y paga en una caja. No hay una definición legal única, pero suele tener:

| | Tiendita | Minisúper |
|---|---|---|
| Superficie | 15–60 m² | 60–400 m² |
| Atención | Mostrador: el tendero despacha | Autoservicio: el cliente toma |
| Productos | 300–1,500 | 1,500–5,000 |
| Personas | Familia | 3–10 empleados |
| Cobro | Calculadora o libreta | Punto de venta con lector de código |
| Perecederos | Pocos | Frutas, verduras, carnes frías, a veces carnicería |

## Lo que cambia al crecer
- **Inventario**: con miles de productos ya no se puede controlar de memoria: hace falta un **punto de venta** con existencias (M19).
- **Merma por robo**: en autoservicio el cliente toca la mercancía; la merma desconocida sube (M16 y M23).
- **Empleados**: hay turnos, nómina, IMSS (M22).
- **Impuestos**: más ventas, más facturas; quizá te acerques al tope del RESICO (M9).
- **Acomodo**: el cliente recorre la tienda; el orden de los anaqueles vende o no vende (M20).
- **Gastos fijos**: más renta, más luz (refrigeración), más sueldos. El **punto de equilibrio** sube (M6).

?> Muchas tienditas crecen a minisúper sin cambiar su forma de administrar, y terminan vendiendo más pero ganando menos. Crecer exige primero ordenar.

## Ejemplos
En México hay minisúpers independientes en casi todas las ciudades, y también cadenas regionales. Los grandes supermercados entraron al formato: Chedraui abrió su formato de proximidad **Supercito** y planea 130 aperturas en 2026 {secundaria}; Soriana tiene su formato **Express** (106 tiendas al cierre de 2025) {oficial}.`,
      dentro: `Chedraui reportó a la Bolsa Mexicana de Valores 335 tiendas Supercito al 31 de diciembre de 2025 {oficial} y anunció que de 147 aperturas previstas en México para 2026, 130 serían Supercito {secundaria} ([Expansión, enero 2026](https://expansion.mx/empresas/2026/01/14/chedraui-se-muda-colonia-abrira-147-tiendas-mexico)). Es una señal clara: las cadenas quieren estar **cerca** del cliente, el mismo terreno de la tiendita y el minisúper.`,
      ej: { tit: "Doña Lupe calcula si crecer", txt: `Si amplía a 80 m², Doña Lupe estima:
- Gastos fijos actuales: $18,000 al mes → nuevos: $46,000 (renta de un local más grande, dos empleadas, más luz).
- Margen bruto promedio: 22 %.
- Ventas de equilibrio actuales: 18,000 ÷ 0.22 = **$81,818**; nuevas: 46,000 ÷ 0.22 = **$209,091**.

Hoy vende $210,600 en la cochera. Para que el minisúper deje la **misma utilidad** necesita vender bastante más que su equilibrio. Lo verás con detalle en M6 y M28.` },
      herr: "C6",
      vida: "Antes de ampliar, mide durante un mes cuántos clientes se van sin comprar porque no tenías el producto. Si son muchos, es una señal de que el surtido (y quizá el espacio) se quedó corto.",
      err: ["Ampliar el local sin calcular el nuevo punto de equilibrio.", "Pasar a autoservicio sin cuidar la merma.", "Meter más productos sin saber cuáles se venden."],
      ejer: [["Gastos fijos de $30,000 y margen de 20 %. ¿Cuál es el punto de equilibrio?", "30,000 ÷ 0.20 = $150,000 al mes."]],
      quiz: qz([
        ["om", "¿Qué distingue principalmente al minisúper de la tiendita?", ["El color", "El autoservicio y más productos", "Que no vende refrescos", "Que no tiene caja"], 1, "El cliente toma los productos de los anaqueles."],
        ["vf", "Al pasar a autoservicio, la merma por robo suele subir.", true, "El cliente tiene acceso directo a la mercancía."],
        ["om", "¿Qué formato de proximidad abrió Chedraui?", ["Supercito", "Bara", "Express", "Neto"], 0, "Bara es de FEMSA, Express es de Soriana y Neto es de Grupo Salinas."],
        ["vf", "Crecer siempre aumenta la utilidad.", false, "Si los gastos fijos suben más que la utilidad bruta, se gana menos."],
        ["num", "Gastos fijos de $46,000 y margen de 23 %. ¿Ventas de equilibrio?", 200000, "$", "46,000 ÷ 0.23 = $200,000."]
      ]),
      res: ["El minisúper es autoservicio pequeño con más productos y empleados.", "Exige punto de venta, control de inventario y nómina.", "Sube la merma por robo y los gastos fijos.", "Las cadenas grandes también abren minisúpers de proximidad.", "Antes de crecer, calcula el nuevo punto de equilibrio."]
    },
    {
      id: "1-3", e: true, t: "La tienda de conveniencia de cadena", d: "OXXO, 7-Eleven y Circle K: qué venden, cómo se organizan y quién las opera.", min: 40,
      preg: "Un OXXO vende el mismo refresco más caro que el súper y aun así está lleno. ¿Qué le compra realmente el cliente?",
      obj: ["Describir el formato de conveniencia.", "Conocer el tamaño de las principales cadenas en México.", "Distinguir los tres modelos de operación: tienda propia, comisionista y franquicia."],
      txt: `La **tienda de conveniencia** vende **tiempo y cercanía**: está abierta muchas horas (a veces 24), en esquinas de mucho paso y gasolineras, con un surtido de impulso y de urgencia: bebidas frías, botanas, cigarros, café, comida lista, artículos básicos y **servicios** (pagos, depósitos, recargas).

## Las principales cadenas en México
| Cadena | Operador | Tiendas | Estado | Modelo |
|---|---|---|---|---|
| OXXO | FEMSA (Proximidad Américas) | 24,297 en México al cierre de 2025 | {oficial} | Comisionistas y empleados; **no** es franquicia |
| 7-Eleven | Iconn (Monterrey) | ≈ 1,800 | {secundaria} | Franquicia |
| Circle K | Comercializadora Círculo CCK | ≈ 1,189 (incluye Extra y Fiesta Market) | {nv} | Comisionistas |

Fuentes: [FEMSA 2025](https://www.femsa.com/en/press-room/press-release/femsa-presents-2025-integrated-annual-report-and-reaffirms-focus-on-profitability-discipline-and-sustainable-growth/), [El CEO](https://elceo.com/negocios/cuando-llego-seven-eleven-a-mexico-asi-aterrizo-la-cadena-en-el-pais/), [El Congresista 2026](https://elcongresista.mx/circle-k-mexico-modelo-operativo-2026).

## Tres modelos de operación
1. **Tienda propia**: la cadena pone todo y contrata empleados.
2. **Comisionista**: la cadena pone el local, el equipo y la mercancía; una persona administra la tienda y cobra una **comisión** sobre las ventas, con la que paga a su equipo. OXXO dice que la mayoría de sus tiendas funcionan así {oficial}.
3. **Franquicia**: un inversionista paga una cuota y regalías por usar la marca y el sistema, y es dueño de su operación. Es el caso de 7-Eleven en México {secundaria}.

Lo estudiarás a fondo en el Nivel 7.

## Cómo ganan dinero
- **Margen de impulso**: bebidas frías, botanas y comida preparada tienen buen margen.
- **Servicios**: cobran una comisión a bancos y empresas por recibir pagos y depósitos.
- **Volumen y compras centralizadas**: compran para miles de tiendas.
- **Estandarización**: misma distribución, mismos procesos, auditorías.`,
      dentro: `FEMSA reporta que OXXO cerró 2025 con 25,587 tiendas en América, de las cuales 24,297 están en México, 4.7 % más que en 2024 {oficial}. También reportó el cierre neto de 158 ubicaciones en México por un entorno difícil {secundaria}. Que incluso la cadena más grande cierre tiendas muestra algo importante: **la ubicación y la administración** deciden si una tienda vive o no.`,
      ej: { tit: "¿Por qué el cliente paga más en la conveniencia?", txt: `| El cliente compra… | Le cuesta en la conveniencia | En el súper |
|---|---|---|
| Un refresco frío a las 11 p. m. | Precio de lista | El súper está cerrado |
| Pagar la luz en la esquina | Comisión del servicio | Un trayecto de 20 minutos |
| Un café y un pan en 2 minutos | Algo más caro | Fila y estacionamiento |

El cliente no compra solo el producto: compra **tiempo, cercanía y horario**.` },
      vida: "Tu tiendita compite directo con la conveniencia en horario y cercanía. Revisa: ¿qué productos de urgencia vende el OXXO de tu zona que tú no tienes (hielo, pilas, medicinas de venta libre, café)?",
      err: ["Pensar que «poner un OXXO» es comprar una franquicia.", "Competir con la conveniencia en precio de refrescos fríos.", "Olvidar el ingreso por servicios, que atrae clientes."],
      ejer: [["Menciona los tres modelos de operación de una cadena de conveniencia.", "Tienda propia, comisionista y franquicia."], ["¿Cuál de las tres cadenas principales opera en México como franquicia?", "7-Eleven, operada por Iconn."]],
      quiz: qz([
        ["om", "¿Cuántas tiendas OXXO había en México al cierre de 2025, según FEMSA?", ["2,429", "24,297", "242,970", "1,800"], 1, "24,297 tiendas en México."],
        ["vf", "La mayoría de las tiendas OXXO las opera un comisionista con contrato de comisión mercantil.", true, "Según la propia empresa."],
        ["om", "¿Qué vende realmente una tienda de conveniencia?", ["Precios bajos", "Tiempo, cercanía y horario", "Productos a granel", "Muebles"], 1, "Por eso el cliente acepta pagar algo más."],
        ["om", "¿Quién opera 7-Eleven en México?", ["FEMSA", "Iconn", "Grupo Modelo", "Walmart"], 1, "Iconn, con sede en Monterrey."],
        ["vf", "Los servicios (pagos, depósitos) son una fuente de ingreso para las tiendas de conveniencia.", true, "Cobran una comisión por cada operación."]
      ]),
      res: ["La conveniencia vende cercanía, horario y rapidez.", "OXXO es la cadena más grande: 24,297 tiendas en México (2025).", "Hay tres modelos: tienda propia, comisionista y franquicia.", "7-Eleven en México es franquicia; OXXO y Circle K usan comisionistas.", "Los servicios y el impulso son clave en sus ingresos."]
    },
    {
      id: "1-4", t: "La tienda de descuento: Neto, 3B y Bara", d: "Surtido corto, marcas propias y costos mínimos.", min: 35,
      preg: "¿Cómo puede una tienda vender más barato que el súper si es más pequeña?",
      obj: ["Explicar el modelo de descuento (hard discount).", "Conocer a las principales cadenas en México.", "Identificar qué puede aprender una tiendita de este modelo."],
      txt: `La **tienda de descuento** (en inglés *hard discount*) vende productos básicos a precios bajos gracias a que **reduce todo lo demás**:

| Palanca | Cómo lo hace |
|---|---|
| **Surtido corto** | Pocas opciones por categoría (a veces una sola marca de aceite) |
| **Marcas propias** | Productos fabricados para la cadena, más baratos que las marcas famosas |
| **Local sencillo** | Mercancía en sus cajas, poca decoración |
| **Poco personal** | Equipos pequeños que reponen y cobran |
| **Compras enormes** | Negocia por volumen con pocos proveedores |

## Las cadenas en México
| Cadena | Dueño | Tiendas | Estado |
|---|---|---|---|
| Tiendas 3B | Grupo BBB | 3,624 (mediados de 2026) | {secundaria} |
| Tiendas Neto | Grupo Salinas | más de 1,700 en 21 estados | {secundaria} |
| Bara | FEMSA | 786 (segundo trimestre de 2026) | {secundaria} |

Fuentes: [El Imparcial, 2026](https://www.elimparcial.com/dinero/2026/09/03/tiendas-3b-abre-155-sucursales-en-tres-meses-y-llega-a-3624-tiendas-en-mexico/), [Expansión, 2026](https://expansion.mx/empresas/2026/08/10/duenos-tiendas-baratas-3b-neto-aurrera-chedraui), [ADN40](https://www.adn40.mx/especiales/como-son-y-cual-es-la-historia-tiendas-neto-en-mexico).

Tiendas Neto inició en **2009** y pasó de 586 tiendas en 2017 a más de 1,700 {secundaria}. Las tiendas de descuento crecen porque muchas familias buscan estirar su gasto.

## ¿Es una amenaza para la tiendita?
Sí, en los productos básicos de compra planeada (aceite, arroz, papel de baño, detergente). Pero el descuento **no** vende suelto, no fía, abre menos horas y tiene poco surtido. La tiendita no debe pelear en precio de la despensa grande, sino en lo que el descuento no hace.

## Lo que sí puedes copiar
- **Surtido corto en los productos que no se mueven**: si de una categoría vendes casi solo una marca, no tengas cinco.
- **Orden y bajo costo**: menos productos «hueso» = menos dinero detenido.
- **Comprar mejor**: unirte con otros tenderos para comprar en volumen (M27).`,
      dentro: `Un análisis de Xataka resume la clave del modelo: «no solo vender barato, es tener pocas opciones» {secundaria}. Con menos productos, la cadena compra cantidades enormes de cada uno, rota muy rápido su inventario y casi no tiene merma por productos olvidados. Es la misma lógica del análisis ABC que verás en M15.`,
      ej: { tit: "Doña Lupe y el aceite", txt: `Doña Lupe tiene 5 marcas de aceite de 1 L. En un mes vendió: marca A 46 botellas, B 9, C 4, D 2 y E 1. Tiene $2,100 invertidos en aceite, y $900 corresponden a las marcas C, D y E, que casi no se venden.

**Decisión:** se queda con A y B, y usa los $900 liberados para no quedarse nunca sin la marca A. Aplicó la lección del descuento sin bajar precios.` },
      vida: "Revisa una categoría (aceites, jabones o galletas). Si una o dos marcas hacen casi toda la venta, reduce las demás y usa ese dinero en los productos que sí rotan.",
      err: ["Competir en precio con el descuento en los productos de despensa grande.", "Tener muchas marcas de todo «para que no digan que no hay».", "Pensar que el descuento no tiene costos: los baja con disciplina."],
      ejer: [["Menciona tres palancas del modelo de descuento.", "Surtido corto, marcas propias y local sencillo (también: poco personal y compras enormes)."], ["¿Qué ventajas conserva la tiendita frente al descuento?", "Venta suelta, fiado, horario largo y cercanía."]],
      quiz: qz([
        ["om", "¿Qué empresa es dueña de Tiendas Neto?", ["FEMSA", "Grupo Salinas", "Walmart", "Chedraui"], 1, "Neto pertenece a Grupo Salinas."],
        ["om", "Bara es una tienda de descuento de…", ["FEMSA", "Soriana", "Grupo Modelo", "Iconn"], 0, "FEMSA, la misma empresa de OXXO."],
        ["vf", "La tienda de descuento baja precios gracias, entre otras cosas, a tener pocas opciones por categoría.", true, "Así compra más de cada producto y rota rápido."],
        ["vf", "La tiendita debe competir en precio con el descuento en toda la despensa.", false, "Debe competir en lo que el descuento no hace."],
        ["om", "¿Qué puede copiar la tiendita del descuento?", ["Cerrar a las 5 p. m.", "Reducir marcas que no se venden", "Quitar los precios", "No fiar a nadie"], 1, "Liberar dinero detenido en productos que no rotan."]
      ]),
      res: ["El descuento baja precios con surtido corto, marcas propias y costos mínimos.", "3B, Neto y Bara son las cadenas principales.", "Compite fuerte en la despensa planeada.", "No vende suelto, no fía y abre menos horas.", "La tiendita puede copiar el surtido corto en lo que no rota."]
    },
    {
      id: "1-5", t: "Supermercado e hipermercado: Soriana y Chedraui", d: "Formatos grandes, varios formatos por cadena y por qué achican tiendas.", min: 35,
      preg: "Si los supermercados venden de todo, ¿por qué Soriana está cerrando y achicando tiendas?",
      obj: ["Distinguir supermercado, hipermercado y sus formatos.", "Leer el número de tiendas por formato de Soriana y Chedraui.", "Entender la idea de ventas por metro cuadrado."],
      txt: `El **supermercado** es una tienda de autoservicio grande (de unos cientos a varios miles de m²) con alimentos frescos, abarrotes, limpieza y algo de mercancía general. El **hipermercado** agrega electrónica, ropa, hogar y más: puede superar los 8,000 m².

## Soriana: cinco formatos
Al cierre de 2025, Soriana operaba **820 tiendas** {oficial} ([reporte 4T25 en la BMV](https://www.bmv.com.mx/docs-pub/eventemi/eventemi_1535499_1.pdf)):

| Formato | Tiendas | Para qué |
|---|---|---|
| Soriana Híper | 372 | Compra grande, todo en un lugar |
| Soriana Súper | 136 | Súper de barrio |
| Soriana Mercado | 165 | Precios bajos, zonas populares |
| Soriana Express | 106 | Proximidad, compras rápidas |
| City Club | 41 | Club de precio con membresía |

A septiembre de 2026 tenía **801** tiendas {secundaria}: cerró algunas y redujo la superficie de otras para **ganar más por metro cuadrado** ([Expansión, 2026](https://expansion.mx/empresas/2026/10/30/soriana-recorta-superficie-comercial-reporte-trimestral-2026)).

## Chedraui: del súper a la proximidad
Al 31 de diciembre de 2025, Grupo Comercial Chedraui operaba en México 218 tiendas Chedraui, 85 Súper Chedraui, 8 Súper Che, 335 Supercito y 37 Arteli {oficial}. También tiene un formato premium, Selecto, y en Estados Unidos opera Smart & Final, El Super y Fiesta {secundaria}.

## Ventas por metro cuadrado
Una idea que sirve igual para el súper que para la tiendita:

**Ventas por m² = ventas del periodo ÷ metros cuadrados de piso de venta**

Si un espacio no vende, cuesta (renta, luz, limpieza). Soriana achica tiendas porque hay metros que no producen. Tú puedes hacer lo mismo con un anaquel lleno de productos que no se mueven.`,
      dentro: `Soriana reportó en 2026 menores ventas pero mayor utilidad, al cerrar tiendas y recortar superficie {secundaria}. Es una lección de administración: **vender más no es la meta; ganar más sí**. Una tienda grande con espacios muertos puede ganar menos que una más pequeña y bien acomodada.`,
      ej: { tit: "Ventas por m² en la tienda de Doña Lupe", txt: `Doña Lupe vende $210,600 al mes en 28 m²: **$7,521 por m²** al mes. Su anaquel de artículos de fiesta (2 m²) vende $1,400 al mes: **$700 por m²**, diez veces menos que el promedio. Ese anaquel es candidato a cambiar de uso.

La calculadora [C15](#/herramienta/C15) calcula las ventas por m².` },
      herr: "C15",
      vida: "Mide en pasos o con una cinta el largo de cada anaquel y estima cuánto vende cada categoría. Los metros que menos venden son los primeros a reacomodar.",
      err: ["Pensar que más grande siempre es mejor.", "Medir solo ventas y no utilidad.", "Dejar espacios muertos por costumbre."],
      ejer: [["Una tienda vende $360,000 al mes en 60 m². ¿Cuánto vende por m²?", "360,000 ÷ 60 = $6,000 por m² al mes."], ["¿Cuántos clubes City Club tenía Soriana al cierre de 2025?", "41."]],
      quiz: qz([
        ["om", "¿Cuántas tiendas tenía Soriana al cierre de 2025?", ["82", "820", "8,200", "1,800"], 1, "820 tiendas en cinco formatos."],
        ["om", "¿Cuál de estos es un formato de Soriana?", ["Supercito", "City Club", "Bara", "Arteli"], 1, "Supercito y Arteli son de Chedraui; Bara es de FEMSA."],
        ["vf", "Soriana redujo tiendas y superficie en 2026 para ganar más por metro cuadrado.", true, "Reportó menos ventas pero más utilidad."],
        ["num", "Una tienda vende $150,000 al mes en 50 m². ¿Ventas por m²?", 3000, "$", "150,000 ÷ 50 = $3,000."],
        ["vf", "Vender más siempre significa ganar más.", false, "Importa la utilidad, no solo la venta."]
      ]),
      res: ["Súper e híper son autoservicios grandes con muchos productos.", "Soriana tenía 820 tiendas en cinco formatos al cierre de 2025.", "Chedraui crece con su formato de proximidad Supercito.", "Las ventas por m² muestran qué espacios producen.", "Ganar más importa más que vender más."]
    },
    {
      id: "1-6", t: "Clubes de precio y mayoristas: Costco y Smart & Final", d: "Dónde se surten muchos tenderos y cómo ganan dinero estos formatos.", min: 30,
      preg: "Si Costco vende tan barato, ¿de dónde sale su ganancia?",
      obj: ["Distinguir club de precio con membresía y mayorista sin membresía.", "Entender el papel de la membresía en el modelo.", "Evaluar cuándo le conviene a una tienda surtirse ahí."],
      txt: `## Club de precio (con membresía)
Vende pocos productos (unos miles), en presentaciones grandes, a precios bajos. El cliente paga una **membresía anual**. En México: Costco, Sam's Club y City Club (de Soriana).

En Costco México, la **membresía Dorada** y la de **Negocio** cuestan alrededor de **$600 al año**, y las **Ejecutivas** **$1,200**, con una recompensa de 2 % de las compras (tope de $10,000 al año) {secundaria} ([costco.com.mx/membresias](https://www.costco.com.mx/membresias), [ADN40, 2026](https://www.adn40.mx/mexico/2026-03-14/esto-cuesta-la-membresia-costco-en-marzo-en-mexico-precios-actualizados/)). Opera alrededor de **43 clubes en 21 estados** {secundaria}.

La membresía es clave: es un ingreso casi puro que permite vender la mercancía con margen muy bajo.

## Mayorista sin membresía
Vende abarrotes y misceláneos a **mayoreo y medio mayoreo** sin cobrar membresía. **Smart & Final** entró a México en 1993 por Tijuana, tiene alrededor de 16–17 tiendas en Baja California y Sonora y pertenece a Grupo Chedraui desde 2021 {secundaria}. También son mayoristas las bodegas regionales de abarrotes y las **centrales de abasto** (lección 1.7).

## ¿Le conviene a la tiendita surtirse ahí?
| Ventaja | Cuidado |
|---|---|
| Precio por pieza más bajo en algunos productos | Presentaciones grandes que no siempre se venden sueltas |
| Pagas solo lo que necesitas, sin pedido mínimo del preventa | Tu tiempo y tu transporte también cuestan |
| Ofertas por temporada | Dinero detenido si compras de más (M12 y C17) |
| Factura disponible | La membresía es un costo fijo |

?> Regla práctica: compara el **costo por pieza puesta en tu tienda** (precio + transporte + tu tiempo) con el del proveedor que te entrega. A veces el repartidor sale más barato de lo que parece.`,
      dentro: `El modelo de Costco muestra cómo **un costo fijo** (la membresía) cambia toda la estrategia de precios. Algo parecido pasa con las tiendas que cobran servicios: el ingreso por comisión de pagos y recargas puede ser pequeño por operación, pero atrae clientes que compran otras cosas.`,
      ej: { tit: "¿Club o repartidor? Las papas de Doña Lupe", txt: `| | Repartidor | Club de precio |
|---|---|---|
| Precio por bolsa | $14.50 | $12.80 |
| Bolsas | 40 | 40 |
| Transporte y tiempo | $0 | $120 (gasolina y 2 horas) |
| Costo total | $580 | $512 + $120 = **$632** |

Para 40 bolsas, el repartidor es más barato. Si compra 200 bolsas junto con otros productos, el club podría convenir. Lo decide la cuenta, no la intuición.` },
      herr: "C17",
      vida: "Arma una lista de tus 10 productos A y compara, una vez al mes, el costo por pieza puesta en tu tienda con al menos dos proveedores.",
      err: ["Comparar solo el precio de etiqueta sin el transporte ni el tiempo.", "Comprar de más porque «está barato».", "Pagar la membresía y usarla poco."],
      ejer: [["Una caja de 24 latas cuesta $312 en el club y el preventa la deja en $336. Ir al club te cuesta $80 de transporte. Si compras 2 cajas, ¿qué conviene?", "Club: 624 + 80 = $704. Preventa: $672. Conviene el preventa."]],
      quiz: qz([
        ["om", "¿Cuánto cuesta aproximadamente la membresía Dorada de Costco México?", ["$60", "$600", "$6,000", "Es gratis"], 1, "Alrededor de $600 al año."],
        ["vf", "Smart & Final cobra membresía.", false, "Es mayoreo sin membresía."],
        ["om", "¿De qué empresa es Smart & Final desde 2021?", ["Soriana", "Chedraui", "FEMSA", "Costco"], 1, "Grupo Chedraui."],
        ["vf", "Para comparar proveedores hay que sumar el transporte y el tiempo.", true, "Es el costo por pieza puesta en tu tienda."],
        ["om", "¿Por qué la membresía es importante para un club de precio?", ["Es decorativa", "Es un ingreso que permite vender con margen muy bajo", "La paga el gobierno", "Sirve para entrar al estacionamiento"], 1, "Es una fuente de ingreso casi pura."]
      ]),
      res: ["Los clubes de precio cobran membresía y venden con margen bajo.", "Costco México: membresía ≈ $600 al año; ≈ 43 clubes.", "Smart & Final es mayoreo sin membresía, de Chedraui.", "Compara el costo por pieza puesta en tu tienda.", "No compres de más solo porque está barato."]
    },
    {
      id: "1-7", t: "Mercado público, tianguis y central de abasto", d: "Locatarios, cuotas y el corazón del abasto de frescos.", min: 30,
      preg: "En un mercado público hay cien puestos. ¿Quién lo administra: cada locatario o alguien más?",
      obj: ["Distinguir mercado público, tianguis y central de abasto.", "Conocer las dos administraciones de un mercado: la del puesto y la del mercado.", "Identificar los retos de administrar un puesto de frescos."],
      txt: `## Tres formatos tradicionales
| Formato | Qué es | Quién administra |
|---|---|---|
| **Mercado público** | Edificio con muchos locales (frutas, carnes, abarrotes, comida). Suele ser del municipio | Cada **locatario** administra su puesto; la **administración del mercado** cuida el edificio, cobra cuotas y pone reglas |
| **Tianguis** (mercado sobre ruedas) | Puestos que se instalan un día a la semana en una calle | Cada comerciante; una organización o el municipio asigna lugares |
| **Central de abasto** | Gran mercado mayorista donde se surten tiendas, mercados y restaurantes | Bodegueros mayoristas; un fideicomiso o administración general |

## Las dos administraciones de un mercado
1. **El puesto**: el locatario compra, vende, cuida su caja, su merma y sus precios, igual que cualquier tienda.
2. **El mercado**: la administración cobra **cuotas de mantenimiento**, paga limpieza, vigilancia y servicios, y fija horarios y reglas. Si se administra mal (basura, falta de luz, inseguridad), todos los puestos pierden clientes.

## El reto de los frescos
Frutas, verduras, carnes y lácteos tienen:
- **Merma alta**: se maltratan, se secan, se echan a perder en días (M14 y M16).
- **Precio que cambia cada día** según la central de abasto.
- **Venta por kilo**: la báscula debe estar verificada (lección 3.6).

## Los precios a la vista
La Ley Federal de Protección al Consumidor obliga a mostrar el **precio total** de los productos {oficial}. En 2017 Profeco inició un programa nacional para verificar la exhibición de precios y la calibración de básculas en mercados y centros de abasto {secundaria}.`,
      dentro: `Las cadenas también dependen de la central de abasto o de compradores que van directamente con los productores. Una cadena grande compra frutas y verduras en centros de distribución y las reparte a sus tiendas cada día; aun así, la sección de frescos suele ser la de **mayor merma** de un supermercado.`,
      ej: { tit: "El puesto de jitomate", txt: `Un locatario compra una caja de 25 kg de jitomate en $350 ($14 por kg) y lo vende en $22 el kilo.
- Si vende los 25 kg: 25 × 22 = $550 → utilidad bruta $200.
- Si se echan a perder 4 kg: vende 21 kg = $462 → utilidad bruta **$112**.

Cuatro kilos de merma (16 %) se comieron **44 %** de la ganancia. En frescos, la merma decide si se gana o se pierde.` },
      vida: "Si vendes frescos, anota cada día cuántos kilos tiras. En una semana sabrás cuánto pedir para no quedarte corto ni tirar de más.",
      err: ["Calcular el margen de los frescos sin contar la merma.", "No exhibir precios por kilo.", "Usar una báscula sin verificar."],
      ejer: [["Compras 20 kg de plátano a $12 y lo vendes a $20. Se echan a perder 3 kg. ¿Cuál es la utilidad bruta?", "Ventas: 17 × 20 = $340. Costo: 20 × 12 = $240. Utilidad: $100."]],
      quiz: qz([
        ["om", "¿Quién cobra las cuotas de mantenimiento en un mercado público?", ["Cada cliente", "La administración del mercado", "El SAT", "El proveedor"], 1, "Paga limpieza, vigilancia y servicios."],
        ["om", "¿Qué es la central de abasto?", ["Una tienda de conveniencia", "Un gran mercado mayorista", "Un tianguis semanal", "Un banco"], 1, "Ahí se surten tiendas, mercados y restaurantes."],
        ["vf", "Los productos frescos suelen tener merma alta.", true, "Se maltratan y se echan a perder pronto."],
        ["vf", "La ley obliga a mostrar el precio total de los productos.", true, "Ley Federal de Protección al Consumidor."],
        ["num", "Compras 10 kg a $15 y vendes 8 kg a $25 (2 kg se echan a perder). ¿Utilidad bruta?", 50, "$", "8 × 25 − 10 × 15 = 200 − 150 = $50."]
      ]),
      res: ["Mercado público, tianguis y central de abasto son formatos tradicionales.", "En el mercado hay dos administraciones: el puesto y el mercado.", "Los frescos tienen merma alta y precios que cambian.", "Los precios deben estar a la vista.", "La merma puede comerse gran parte de la ganancia."]
    },
    {
      id: "1-8", t: "La tienda de un fabricante: Modelorama y la historia de Extra", d: "Cuando el fabricante tiene sus propias tiendas.", min: 30,
      preg: "¿Por qué una cervecera tendría tiendas propias… y por qué después las vendería?",
      obj: ["Entender por qué algunos fabricantes tienen tiendas.", "Conocer el caso de Modelorama y la venta de Tiendas Extra.", "Evaluar las ventajas y límites de este modelo para un socio."],
      txt: `Algunos fabricantes abren o impulsan tiendas para **asegurar dónde se venden sus productos**. En México el ejemplo más conocido es la cerveza.

## Modelorama
Es la tienda especializada de **Grupo Modelo**: vende cerveza, botanas, hielo y productos complementarios, y funciona con **socios** que operan el punto de venta. Desde 2021 tiene la aplicación **Modelorama Now** para pedidos a domicilio, que llegó a más de 100 mil pedidos al mes {secundaria}. En 2026 la empresa planteó usar las tiendas como centros de distribución para el reparto {secundaria}.

El número de tiendas Modelorama **no se pudo verificar**: algunas fuentes hablan de 353 tiendas con cierto concepto y otras de 10 mil {nv}. Los requisitos y la inversión se consultan en el portal de empresarios de Modelorama {nv}.

## La historia de Tiendas Extra
Grupo Modelo tuvo su propia cadena de conveniencia, **Extra**. En **2014** la vendió a **Círculo K** (878 tiendas), operación autorizada por la autoridad de competencia, para **enfocarse en la cerveza** {secundaria} ([Expansión, 2014](https://expansion.mx/negocios/2014/07/22/cfce-autoriza-venta-de-tiendas-extra)). Las tiendas se convirtieron poco a poco a la marca Circle K.

La lección: administrar tiendas es un negocio **distinto** a fabricar productos. Un fabricante puede preferir que otros administren las tiendas.

## Si te ofrecen ser socio de una tienda de fabricante
| Ventaja | Pregunta que debes hacer |
|---|---|
| Marca conocida y abasto seguro | ¿Puedo vender productos de la competencia? |
| Apoyo en refrigeradores y anuncios | ¿Qué pasa si el contrato termina? ¿El equipo es mío? |
| Promociones del fabricante | ¿Cuánto margen me deja cada producto? |
| Pedidos por aplicación | ¿Quién fija los precios? |

En el Nivel 7 (M25 y M26) verás cómo revisar cualquier contrato de este tipo.`,
      dentro: `Grupo Modelo usa su plataforma BEES para recibir el 96 % de los pedidos del canal tradicional {secundaria}, y anunció una inversión de 3,600 millones de dólares para 2025–2027, parte de ella enfocada en apoyar a 300 mil pequeñas tiendas con tecnología y créditos {secundaria}. Para el fabricante, la tiendita es su cliente más importante.`,
      ej: { tit: "Exclusividad: la pregunta que Doña Lupe casi no hace", txt: `Un distribuidor le ofrece a Doña Lupe un refrigerador nuevo «gratis» si solo vende una marca de cerveza. Sus clientes piden dos marcas. Si deja de vender la segunda, estima perder 30 cajas al mes con $60 de utilidad cada una: **$1,800 al mes**. Un refrigerador gratis puede salir caro. Lo verás en la lección 20.4 (comodatos).` },
      vida: "Revisa qué te dejan firmar los fabricantes: comodato de refrigeradores, exhibidores, acuerdos de exclusividad. Guarda una copia de todo lo que firmes.",
      err: ["Firmar exclusividades sin calcular cuánto pierdes.", "Pensar que la tienda de un fabricante es igual que una franquicia.", "No preguntar quién es dueño del equipo."],
      ejer: [["¿A quién vendió Grupo Modelo las tiendas Extra y en qué año?", "A Círculo K, en 2014."], ["Menciona dos preguntas que harías antes de ser socio de una tienda de fabricante.", "¿Puedo vender productos de la competencia? ¿Quién fija los precios? (También: ¿qué pasa al terminar el contrato?)"]],
      quiz: qz([
        ["om", "Modelorama es la tienda especializada de…", ["FEMSA", "Grupo Modelo", "Bimbo", "Soriana"], 1, "Grupo Modelo."],
        ["om", "¿Por qué vendió Grupo Modelo las tiendas Extra?", ["Para enfocarse en la cerveza", "Porque se lo ordenó el SAT", "Porque cerró", "Para abrir supermercados"], 0, "Según la información de 2014, para enfocarse en su negocio cervecero."],
        ["vf", "El número de tiendas Modelorama está verificado en una fuente oficial.", false, "Las fuentes se contradicen; es un dato no verificado."],
        ["vf", "Un refrigerador «gratis» con exclusividad puede costarle ventas a la tienda.", true, "Hay que calcular lo que se deja de vender."],
        ["om", "¿Qué aplicación de pedidos a domicilio tiene Modelorama?", ["BEES", "Modelorama Now", "Juntos+", "Spin"], 1, "BEES es para pedidos de los tenderos al fabricante."]
      ]),
      res: ["Algunos fabricantes tienen tiendas para asegurar sus ventas.", "Modelorama funciona con socios y tiene pedidos por app.", "Grupo Modelo vendió Extra a Círculo K en 2014.", "Administrar tiendas es un negocio distinto a fabricar.", "Antes de ser socio, revisa exclusividades, precios y equipo."]
    }
  ]
});
