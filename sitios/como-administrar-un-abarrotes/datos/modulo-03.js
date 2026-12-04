// M3. Abrir y ordenar la tienda
registrarModulo({
  id: "m3", n: 3, nivel: 1, titulo: "Abrir y ordenar la tienda", quizMin: 20, quizN: 20,
  aviso: "Los trámites cambian según el estado y el municipio. Esta guía es general: confirma los requisitos en la ventanilla de tu municipio (muchos tienen un SARE, Sistema de Apertura Rápida de Empresas) y en las páginas oficiales.",
  objetivo: "Elegir una buena ubicación, calcular la inversión inicial y el capital de trabajo, conocer los trámites para abrir (SAT, municipio, Protección Civil, salud, alcohol y tabaco, básculas), elegir el equipo y planear los primeros 90 días.",
  clave: "abrir tienda ubicacion local inversion inicial capital de trabajo tramites rfc uso de suelo licencia de funcionamiento proteccion civil alcohol tabaco aviso de funcionamiento cofepris nom-251 bascula profeco equipo anaqueles refrigerador 90 dias",
  actividades: ["Haz un conteo de personas que pasan frente al local en tres horarios (7–8, 13–14 y 19–20 h) durante dos días.", "Llama o visita la ventanilla de tu municipio y pide la lista de requisitos para abrir una tienda de abarrotes. Compárala con la lección 3.3."],
  sims: ["S14"], herr: ["C6", "C14"], gen: ["equilibrio"],
  evaluacion: "Quiz de módulo de 20 preguntas (20 min). Se aprueba con el 70 %.",
  extra: qz([
    ["om", "¿Qué es el capital de trabajo al abrir una tienda?", ["El dinero para el inventario inicial y para operar mientras la tienda arranca", "El costo de la pintura", "El sueldo del contador", "Un préstamo obligatorio"], 0, "Sin capital de trabajo, la tienda se queda sin mercancía."],
    ["vf", "La venta de alcohol requiere un permiso especial, distinto de la licencia de funcionamiento general, en la mayoría de los municipios.", true, "Suele ser un permiso o licencia específica."],
    ["vf", "Está prohibido vender tabaco y alcohol a menores de edad.", true, "Es una prohibición legal en todo México."],
    ["om", "¿Qué autoridad federal protege al consumidor y verifica precios y básculas?", ["SAT", "Profeco", "IMSS", "Conasami"], 1, "La Procuraduría Federal del Consumidor."],
    ["ord", "Ordena los pasos para abrir una tienda.", ["Estudiar la zona y elegir el local", "Calcular inversión y capital de trabajo", "Hacer trámites (SAT, municipio, Protección Civil)", "Instalar equipo y surtir", "Abrir y medir los primeros 90 días"], "Primero decidir con números, luego tramitar y equipar."]
  ]),
  lecciones: [
    {
      id: "3-1", e: true, t: "Ubicación y estudio de la zona", d: "Contar personas, mirar la competencia y entender quién vive alrededor.", min: 40,
      preg: "¿Es mejor un local barato en una calle tranquila o uno caro en una esquina con mucho paso?",
      obj: ["Hacer un conteo de tráfico peatonal.", "Mapear la competencia en un radio de 500 metros.", "Estimar las ventas posibles de una ubicación."],
      txt: `La ubicación es la decisión más difícil de corregir: el anaquel se cambia en una tarde; el local, no.

## Qué buscar
| Factor | Por qué importa |
|---|---|
| **Paso de personas** | Más gente frente a la puerta = más clientes posibles |
| **Esquina** | Se ve desde dos calles |
| **Generadores de tráfico** | Escuelas, paradas de transporte, fábricas, hospitales, mercados |
| **Densidad de vivienda** | Muchas casas o departamentos cerca = compras de diario |
| **Competencia** | Cuántas tiendas hay y de qué formato |
| **Seguridad** | Iluminación, historial de robos o extorsión en la zona |
| **Costo** | Renta, depósito, adaptaciones |

## El conteo de tráfico
1. Elige tres horarios: mañana (7–8 h), mediodía (13–14 h) y noche (19–20 h).
2. Cuenta durante una hora las personas que pasan **por tu banqueta**.
3. Repite dos días entre semana y uno de fin de semana.
4. Estima: si pasan 600 personas al día y 5 % compran, tendrías unos **30 clientes** del paso, más los vecinos que vengan a propósito.

## El mapa de la competencia
Dibuja un círculo de 500 metros (unos 6–7 minutos caminando). Marca cada comercio de alimentos con su formato (M1): tiendita, OXXO, descuento, minisúper, mercado. Pregúntate: **¿qué necesidad no está cubierta?** Puede ser horario (nadie abre a las 6), surtido (nadie vende frutas), servicio (nadie entrega a domicilio) o precio.

## Estimar ventas
Ventas al mes ≈ clientes al día × ticket promedio esperado × 30. Usa un ticket conservador (por ejemplo $60–$80) y compara con tu punto de equilibrio (M6). Si las ventas posibles apenas igualan el equilibrio, la ubicación es riesgosa.

?> Un local barato en una calle sin paso puede salir caro: ahorras $3,000 de renta y dejas de vender $60,000 al mes.`,
      dentro: `Las cadenas tienen áreas completas de expansión que estudian cada esquina. OXXO tiene un área de inmuebles que publica los requisitos de los locales que busca {secundaria} ([Expansión, 2025](https://expansion.mx/empresas/2025/08/06/que-necesitas-para-poner-oxxo-no-es-dinero)). Aun así, FEMSA reportó el cierre neto de 158 ubicaciones en México en 2025 {secundaria}: incluso con estudios, algunas ubicaciones fallan. Si a ellos les pasa, el tendero independiente debe estudiar todavía con más cuidado.`,
      ej: { tit: "Dos locales para la segunda sucursal de Doña Lupe", txt: `| | Local A (calle interior) | Local B (esquina frente a primaria) |
|---|---|---|
| Renta | $6,000 | $11,000 |
| Personas que pasan al día | 350 | 1,400 |
| Clientes estimados (5 %) + vecinos | 18 + 40 = 58 | 70 + 40 = 110 |
| Ventas estimadas ($70 × 30) | $121,800 | $231,000 |
| Utilidad bruta (22 %) | $26,796 | $50,820 |
| Utilidad bruta − renta | $20,796 | **$39,820** |

El local caro deja casi el doble después de pagar la renta.` },
      herr: "C6",
      vida: "Aunque ya tengas tienda, haz el mapa de competencia de tu zona cada año: abren y cierran tiendas, y tu estrategia debe cambiar con ellas.",
      err: ["Elegir el local por la renta más barata.", "No contar el tráfico en distintos horarios.", "Abrir justo donde ya hay tres tiendas iguales sin ofrecer nada distinto."],
      ejer: [["Pasan 800 personas al día y estimas que compra 4 %. ¿Cuántos clientes de paso tendrías?", "800 × 0.04 = 32 clientes al día."], ["Con 60 clientes al día y ticket de $70, ¿cuánto venderías al mes (30 días)?", "60 × 70 × 30 = $126,000."]],
      quiz: qz([
        ["om", "¿Qué radio se sugiere para mapear la competencia?", ["50 metros", "500 metros", "50 kilómetros", "Toda la ciudad"], 1, "Unos 6–7 minutos caminando."],
        ["vf", "Un local más caro puede dejar más utilidad si tiene mucho más paso de personas.", true, "Lo que importa es la utilidad después de la renta."],
        ["om", "¿Cuál es un generador de tráfico?", ["Una escuela", "Un terreno baldío", "Una calle cerrada", "Una bodega vacía"], 0, "Atrae personas todos los días."],
        ["num", "Pasan 1,000 personas al día y compra 3 %. ¿Clientes?", 30, "clientes", "1,000 × 0.03 = 30."],
        ["vf", "El conteo de tráfico debe hacerse en un solo horario.", false, "En varios horarios y días."]
      ]),
      res: ["La ubicación es la decisión más difícil de corregir.", "Cuenta personas en tres horarios y varios días.", "Mapea la competencia en 500 metros y busca la necesidad no cubierta.", "Estima ventas y compáralas con tu punto de equilibrio.", "Lo barato en renta puede salir caro en ventas."]
    },
    {
      id: "3-2", e: true, t: "Cuánto cuesta poner una tienda: inversión y capital de trabajo", d: "Equipo, adaptaciones, inventario inicial y el colchón para los primeros meses.", min: 40,
      preg: "Si tienes $150,000 ahorrados, ¿cuánto puedes gastar en anaqueles y refrigeradores?",
      obj: ["Listar los rubros de la inversión inicial.", "Calcular el capital de trabajo necesario.", "Evitar el error de invertirlo todo en equipo."],
      txt: `La inversión para abrir una tienda tiene dos partes:

## 1. Inversión fija (se queda en la tienda)
| Rubro | Qué incluye |
|---|---|
| Adaptación del local | Pintura, piso, electricidad, iluminación, cortina, rejas |
| Mobiliario | Anaqueles, mostrador, vitrina, bodega |
| Equipo | Refrigeradores propios, congelador, báscula, rebanadora |
| Punto de venta | Computadora o tableta, lector de código, impresora de tickets, cajón de dinero, software (M19) |
| Seguridad | Cámaras, extintor, botiquín, señalización |
| Trámites | Licencias, permisos, avisos, depósito y renta adelantada |

## 2. Capital de trabajo (lo que hace funcionar la tienda)
- **Inventario inicial**: la mercancía para llenar los anaqueles.
- **Fondo de caja** para dar cambio.
- **Colchón de operación**: dinero para pagar gastos fijos mientras las ventas crecen. Una regla prudente es tener **al menos 2 o 3 meses de gastos fijos** apartados.

## El error clásico
Gastar casi todo en el local y el equipo, y abrir con anaqueles medio vacíos. El cliente que no encuentra lo que busca no vuelve, las ventas no llegan y no hay dinero para surtir. **El inventario y el colchón no son opcionales.**

## Reduce la inversión fija
- Refrigeradores en **comodato** de los fabricantes (lección 2.6).
- Anaqueles usados en buen estado.
- Punto de venta gratuito para empezar (lección 19.2).
- Exhibidores de los proveedores de pan, botanas y dulces.

## Cuánto inventario inicial
Depende del tamaño: para una tiendita de 30 m² puede ser del orden de decenas de miles de pesos; para un minisúper, cientos de miles. Lo importante es surtir **completo lo básico** (los productos A, M15) y poco de lo demás, y reponer con lo que vendes.`,
      dentro: `En el modelo de comisionista de OXXO, la empresa pone el local, el equipo y la mercancía, y quien opera la tienda no hace una inversión monetaria inicial {oficial}. En una franquicia como 7-Eleven, en cambio, la prensa reporta una cuota única de 100 mil a 1 millón de dólares según las ventas proyectadas, más inventario y fondos de caja {nv}. Lo estudiarás en M26. Para una tienda independiente, todo sale de tu bolsa o de un crédito.`,
      ej: { tit: "Presupuesto de una tiendita de 30 m² (valores de ejemplo)", txt: `| Rubro | Monto |
|---|---|
| Adaptación (pintura, luz, cortina) | $25,000 |
| Anaqueles y mostrador (usados) | $18,000 |
| Báscula y congelador | $14,000 |
| Punto de venta básico | $9,000 |
| Extintor, botiquín, cámaras sencillas | $6,000 |
| Trámites, depósito y primer mes de renta | $14,000 |
| **Inversión fija** | **$86,000** |
| Inventario inicial | $55,000 |
| Fondo de caja | $1,500 |
| Colchón (3 meses de fijos de $9,000) | $27,000 |
| **Capital de trabajo** | **$83,500** |
| **Total** | **$169,500** |

Con $150,000 no alcanza: hay que bajar la inversión fija (comodatos, equipo usado), no el inventario ni el colchón.` },
      herr: "C14",
      vida: "Si ya tienes tienda, calcula cuántos meses de gastos fijos podrías pagar hoy con tu dinero apartado. Si es menos de uno, ese es tu primer objetivo de ahorro.",
      err: ["Gastar todo en equipo y abrir con poco inventario.", "No apartar un colchón para los primeros meses.", "Comprar equipo nuevo que el proveedor presta en comodato."],
      ejer: [["Gastos fijos de $12,000 al mes. ¿Cuánto colchón necesitas para 3 meses?", "$36,000."], ["Inversión fija $70,000, inventario $50,000, fondo $1,000, colchón $30,000. ¿Total?", "$151,000."]],
      quiz: qz([
        ["om", "¿Cuál es parte del capital de trabajo?", ["Pintura del local", "Inventario inicial", "Anaqueles", "Cortina"], 1, "El inventario es capital de trabajo."],
        ["num", "Gastos fijos de $15,000 al mes. ¿Colchón para 3 meses?", 45000, "$", "15,000 × 3 = $45,000."],
        ["vf", "Si falta dinero, conviene reducir el inventario inicial.", false, "Conviene reducir la inversión fija."],
        ["vf", "En el modelo de comisionista de OXXO, quien opera la tienda no hace una inversión monetaria inicial, según la empresa.", true, "La empresa pone local, equipo y mercancía."],
        ["om", "¿Cómo reducir la inversión fija?", ["Refrigeradores en comodato y anaqueles usados", "Abrir sin inventario", "No tramitar licencias", "No tener fondo de caja"], 0, "Sin poner en riesgo la operación ni la ley."]
      ]),
      res: ["La inversión tiene una parte fija y un capital de trabajo.", "El capital de trabajo incluye inventario, fondo de caja y colchón.", "Aparta al menos 2 o 3 meses de gastos fijos.", "No abras con anaqueles medio vacíos.", "Baja la inversión fija con comodatos y equipo usado."]
    },
    {
      id: "3-3", t: "Trámites: RFC, uso de suelo, licencia y Protección Civil", d: "Los permisos básicos para operar en regla.", min: 40,
      preg: "¿Puedes abrir una tienda en la cochera de tu casa sin avisar a nadie?",
      obj: ["Conocer los trámites federales y municipales típicos.", "Ubicar la ventanilla de apertura rápida de tu municipio.", "Ordenar los trámites en una lista de verificación."],
      txt: `Abrir en regla protege tu tienda de multas, clausuras y extorsiones de falsos inspectores. Los trámites se dividen en tres niveles:

## Federal
| Trámite | Ante quién | Para qué |
|---|---|---|
| **RFC y régimen fiscal** | SAT | Darte de alta como persona física con actividad empresarial (por ejemplo en RESICO) o como persona moral (M9) |
| **e.firma** | SAT | Firmar trámites y facturas en línea |
| **Registro patronal** | IMSS | Solo si contratas empleados (M22) |

## Municipal
| Trámite | Para qué |
|---|---|
| **Uso de suelo** | Confirmar que en ese domicilio se permite un comercio |
| **Licencia o aviso de funcionamiento** | El permiso para operar el giro (abarrotes) |
| **Protección Civil** | Revisión de riesgos: extintor, instalación eléctrica, gas, rutas de salida |
| **Anuncio** | Si pones un letrero en la fachada |
| **Recolección de basura comercial** | En algunos municipios se paga aparte |

Muchos municipios tienen un **SARE** (Sistema de Apertura Rápida de Empresas) para giros de **bajo riesgo** como abarrotes sin alcohol, donde se tramita en pocos días. Los requisitos y costos **varían por municipio** {nv}: pregunta en tu ventanilla.

## Estatal y sanitario
- **Aviso de funcionamiento sanitario**: para establecimientos que venden alimentos, en muchos casos se presenta un aviso ante la autoridad sanitaria (estatal o federal) {nv}. Lección 3.5.
- **Permiso de venta de alcohol**: es un trámite aparte (lección 3.4).

## Cómo protegerte de falsos inspectores
- Un inspector verdadero se identifica con credencial y **orden de visita por escrito** con tu domicilio.
- Pide su nombre y verifica llamando a la dependencia.
- No pagues multas en efectivo en el momento: las multas se pagan en ventanilla o en el banco con un recibo oficial.
- Ten tus permisos en una carpeta visible y copias digitales.`,
      dentro: `Las cadenas tienen áreas legales que tramitan los permisos de cada tienda antes de abrirla, y auditan que estén vigentes. Para la tiendita, la mejor práctica es la misma: una **carpeta de permisos** con fecha de vencimiento de cada uno y un recordatorio en el calendario.`,
      ej: { tit: "La carpeta de permisos de Doña Lupe", txt: `| Documento | Vence | Dónde está |
|---|---|---|
| Constancia de situación fiscal (SAT) | No vence; se actualiza | Carpeta + celular |
| Licencia de funcionamiento | Refrendo anual | Carpeta, a la vista |
| Dictamen de Protección Civil | Anual | Carpeta |
| Aviso de funcionamiento sanitario | Según la autoridad | Carpeta |
| Comprobante de verificación de báscula | Según el calendario de verificación | Pegado en la báscula |` },
      vida: "Arma hoy tu carpeta de permisos y una lista con las fechas de vencimiento. Pon recordatorios un mes antes de cada una.",
      err: ["Abrir «mientras salen los permisos».", "Pagar a un inspector en efectivo sin recibo oficial.", "Olvidar refrendos anuales."],
      ejer: [["¿Qué tres niveles de gobierno intervienen en los trámites de una tienda?", "Federal (SAT, IMSS), estatal (salud, alcohol en algunos estados) y municipal (uso de suelo, licencia, Protección Civil)."], ["¿Qué pides a un inspector antes de dejarlo revisar?", "Su credencial y la orden de visita por escrito con tu domicilio."]],
      quiz: qz([
        ["om", "¿Ante quién se tramita el RFC?", ["Municipio", "SAT", "Profeco", "IMSS"], 1, "El Servicio de Administración Tributaria."],
        ["om", "¿Qué es el SARE?", ["Un impuesto", "El Sistema de Apertura Rápida de Empresas de muchos municipios", "Un banco", "Un proveedor"], 1, "Sirve para giros de bajo riesgo."],
        ["vf", "El registro patronal del IMSS se necesita aunque no tengas empleados.", false, "Solo si contratas trabajadores."],
        ["vf", "Las multas legítimas se pagan con recibo oficial, no en efectivo al inspector.", true, "Pagar en efectivo en el momento es una señal de engaño."],
        ["om", "¿Qué revisa Protección Civil?", ["Tus precios", "Riesgos como extintor, instalación eléctrica y rutas de salida", "Tus impuestos", "Tu publicidad"], 1, "Seguridad de las personas."]
      ]),
      res: ["Hay trámites federales, estatales y municipales.", "Federal: RFC, e.firma e IMSS si contratas.", "Municipal: uso de suelo, licencia y Protección Civil.", "Los requisitos varían por municipio; pregunta en la ventanilla.", "Protégete de falsos inspectores: credencial, orden escrita y recibo oficial."]
    },
    {
      id: "3-4", t: "Venta de alcohol y tabaco: permisos y reglas", d: "Productos que venden mucho, pero con reglas estrictas.", min: 35,
      preg: "La cerveza y los cigarros atraen clientes. ¿Qué puede salir mal?",
      obj: ["Saber que el alcohol requiere un permiso específico.", "Conocer las prohibiciones de venta a menores.", "Diseñar reglas internas para vender de forma responsable."],
      txt: `## Alcohol
- La venta de bebidas alcohólicas en envase cerrado requiere, en casi todos los municipios y estados, una **licencia o permiso específico**, distinto de la licencia general {nv}. Suele tener costo anual y requisitos (distancia a escuelas o templos, horarios).
- Hay **horarios** de venta y días de **ley seca** (por ejemplo en elecciones o eventos), definidos por la autoridad local.
- Está **prohibido vender a menores de 18 años**. Si hay duda, pide identificación.
- Vender sin permiso puede llevar a multas, decomiso y **clausura** de toda la tienda, no solo del alcohol.

## Tabaco
La Ley General para el Control del Tabaco y su reglamento establecen reglas para los puntos de venta. Entre las principales:
- **Prohibido vender a menores de edad.**
- **Prohibido vender cigarros sueltos** o en empaques con menos piezas de las permitidas {nv}.
- Restricciones a la **exhibición y publicidad** de productos de tabaco en el punto de venta (reforma al reglamento de 2023) {nv}.

Consulta el texto vigente: las reglas se han endurecido en los últimos años.

## El impuesto pesa
Los cigarros pagan IEPS de **200 %** más **$0.8516 por cigarro** en 2026 {oficial} (DOF, 7 de noviembre de 2025). Por eso su precio sube cada año y su **margen para el tendero es bajo**; aun así atraen clientes frecuentes (M11).

## Reglas internas recomendadas
1. Letrero visible: «No vendemos alcohol ni tabaco a menores de 18 años».
2. Pedir identificación si la persona parece menor de 25.
3. Nunca vender a alguien visiblemente intoxicado.
4. Respetar horarios y ley seca, aunque el cliente insista.
5. Capacitar a todo el personal y anotar en el manual de la tienda (M22).`,
      dentro: `Las cadenas de conveniencia aplican estas reglas de forma estandarizada: la caja pide confirmar la edad al escanear alcohol o tabaco, y bloquea la venta en horarios no permitidos. Puedes copiar la idea: en tu punto de venta (M19) marca esos productos para que aparezca un recordatorio al cobrarlos.`,
      ej: { tit: "Cuánto deja realmente la cerveza", txt: `Doña Lupe vende 30 cajas de cerveza al mes con una utilidad de $55 por caja: **$1,650**. Su permiso cuesta (ejemplo) $9,000 al año = $750 al mes. Utilidad después del permiso: **$900**. Además, quienes compran cerveza suelen llevar botanas y hielo. La cuenta completa incluye el permiso, el riesgo y las ventas que arrastra.` },
      vida: "Pega el letrero de «no vendemos a menores» y ensaya con tu familia o empleados cómo pedir identificación sin ofender: «Disculpa, por ley tengo que pedir identificación».",
      err: ["Vender alcohol sin el permiso específico.", "Vender cigarros sueltos o a menores «porque son conocidos».", "Ignorar la ley seca."],
      ejer: [["¿Qué riesgo corre una tienda que vende alcohol sin permiso?", "Multa, decomiso y clausura de toda la tienda."], ["Escribe una frase amable para pedir identificación.", "«Disculpa, por ley tengo que pedirte una identificación para venderte cerveza»."]],
      quiz: qz([
        ["vf", "La licencia general de abarrotes siempre incluye la venta de alcohol.", false, "Normalmente se requiere un permiso específico."],
        ["vf", "Está prohibido vender alcohol y tabaco a menores de 18 años.", true, "En todo México.", true],
        ["om", "¿Cuál es el IEPS de los cigarros en 2026?", ["16 %", "200 % más $0.8516 por cigarro", "8 %", "No pagan IEPS"], 1, "Según el DOF del 7 de noviembre de 2025."],
        ["om", "¿Qué hacer si un cliente que parece menor pide cerveza?", ["Venderle si es conocido", "Pedir identificación", "Venderle solo una", "Pedir que regrese después"], 1, "Si no acredita la mayoría de edad, no se vende.", true],
        ["vf", "En días de ley seca se puede vender alcohol si el cliente insiste.", false, "La ley seca se respeta siempre."]
      ]),
      res: ["El alcohol requiere un permiso específico y tiene horarios.", "Prohibido vender alcohol y tabaco a menores.", "Prohibido vender cigarros sueltos.", "El IEPS hace que el margen del tabaco sea bajo.", "Pon reglas internas y capacita a todo el personal."]
    },
    {
      id: "3-5", t: "Aviso de funcionamiento sanitario y NOM-251", d: "La norma de higiene para quien vende alimentos.", min: 35,
      preg: "Si vendes jamón rebanado, ¿qué te puede revisar la autoridad sanitaria?",
      obj: ["Conocer la NOM-251-SSA1-2009 y su alcance.", "Identificar lo que revisa una verificación sanitaria en una tienda.", "Preparar la tienda para cumplir."],
      txt: `La **NOM-251-SSA1-2009** «Prácticas de higiene para el proceso de alimentos, bebidas o suplementos alimenticios» está **vigente** y se publicó en el DOF el 1 de marzo de 2010 {oficial} ([texto en gob.mx](https://www.gob.mx/cms/uploads/attachment/file/130964/NOM-251.pdf)). Aplica a quien procesa o vende alimentos, incluidas las tiendas de abarrotes.

## Lo que revisa una verificación (resumen)
Las guías de autoridades sanitarias como la de la Ciudad de México para tiendas de abarrotes incluyen {oficial}:

| Área | Qué se revisa |
|---|---|
| **Instalaciones** | Pisos, paredes y techos limpios y en buen estado; buena iluminación; sin humedad |
| **Equipo** | Refrigeradores limpios y funcionando a la temperatura adecuada; rebanadoras limpias |
| **Almacenamiento** | Productos sobre tarimas o anaqueles, no en el piso; separados de químicos y limpieza; rotación **PEPS** |
| **Control de plagas** | Sin rastros de fauna nociva; servicio de fumigación con comprobante |
| **Personal** | Higiene, manos limpias, cubrebocas o cofia si manipula alimentos sin envase |
| **Productos** | Sin caducados a la venta; letrero «Conserve en refrigeración» donde aplique |

## La temperatura del refrigerador
Una presentación oficial sobre la NOM-251 indica que los equipos de refrigeración deben mantener una **temperatura máxima de 7 °C** {secundaria}. Muchas guías de buenas prácticas recomiendan 4 °C o menos para lácteos y carnes frías, pero esa cifra **no se pudo confirmar** como requisito de la norma {nv}. Usa un termómetro y anota la temperatura cada día (bitácora, lección 14.4).

## El aviso de funcionamiento
Para muchos giros de alimentos se presenta un **aviso de funcionamiento** ante la autoridad sanitaria; en otros casos se requiere licencia sanitaria. Depende del giro y del estado {nv}. Pregunta en la oficina de regulación sanitaria de tu estado o municipio.

!> Vender un producto caducado o mal refrigerado no solo arriesga una multa: puede enfermar a un cliente.`,
      dentro: `Las cadenas usan **bitácoras** de temperatura, limpieza y fumigación firmadas cada día, porque en una auditoría hay que demostrar lo que se hizo. La tiendita puede usar los mismos formatos: en la sección [Formatos](#/formatos) está la bitácora de temperatura lista para imprimir.`,
      ej: { tit: "La revisión de Doña Lupe", txt: `Doña Lupe hace su propia revisión antes de una posible visita: encuentra cajas de refresco en el piso (las sube a una tarima), cloro junto a la tortilla (lo cambia a un anaquel aparte) y un yogur caducado al fondo del refrigerador (lo retira y lo anota como merma). Compra un termómetro de $120 y empieza su bitácora.` },
      vida: "Haz hoy una revisión de 10 minutos con la tabla de la lección. Corrige primero lo que pone en riesgo la salud: caducados, químicos junto a alimentos y refrigeración.",
      err: ["Dejar mercancía en el piso.", "Guardar cloro y detergente junto a alimentos.", "No tener comprobante de fumigación."],
      ejer: [["¿Cómo se llama la norma de higiene para alimentos?", "NOM-251-SSA1-2009."], ["Menciona tres cosas que revisa una verificación sanitaria.", "Por ejemplo: productos sobre tarimas, rotación PEPS, control de plagas (también temperatura, limpieza, caducados)."]],
      quiz: qz([
        ["om", "¿En qué año se publicó la NOM-251-SSA1-2009 en el DOF?", ["2001", "2010", "2020", "2026"], 1, "El 1 de marzo de 2010."],
        ["vf", "La mercancía puede guardarse directamente en el piso.", false, "Debe estar sobre tarimas o anaqueles."],
        ["om", "¿Qué regla de rotación pide la norma?", ["UEPS", "PEPS", "Al azar", "Por color"], 1, "Primeras entradas, primeras salidas."],
        ["vf", "El límite de 4 °C para refrigeración está confirmado como requisito de la NOM-251 en este curso.", false, "Una guía oficial indica 7 °C máximo; 4 °C no se pudo confirmar."],
        ["vf", "Los productos de limpieza deben guardarse separados de los alimentos.", true, "Evita contaminación."]
      ]),
      res: ["La NOM-251 regula la higiene en la venta de alimentos.", "Revisan instalaciones, equipo, almacenamiento, plagas, personal y productos.", "Usa PEPS y nunca vendas caducados.", "Mide la temperatura de los refrigeradores cada día.", "El aviso de funcionamiento depende del giro y del estado."]
    },
    {
      id: "3-6", t: "Básculas verificadas y Profeco", d: "Si vendes por kilo, tu báscula tiene que ser confiable.", min: 30,
      preg: "Tu báscula marca 50 gramos de más. ¿Quién pierde?",
      obj: ["Explicar por qué la báscula debe estar verificada.", "Conocer los derechos del consumidor relacionados con el peso y el precio.", "Mantener la báscula en buen estado."],
      txt: `Si vendes jamón, queso, frijol, azúcar, tortilla o fruta por kilo, la **báscula** es tu caja registradora: un error de gramos es dinero.

## Lo que dice la autoridad
- La **Ley Federal de Protección al Consumidor** obliga a informar y respetar precios y a mostrar el **precio total** de los productos (art. 7 y 7 Bis) {oficial}.
- **Profeco** revisa precios y **básculas** en mercados y centros de abasto; en 2017 inició un programa nacional de exhibición de precios y calibración de básculas {secundaria}.
- Los instrumentos de medición que se usan para vender deben estar **verificados** periódicamente; la verificación se acredita con un comprobante o holograma {nv} (consulta el calendario de verificación de instrumentos de medición en Profeco).

## Por qué te conviene
| Si la báscula pesa de más | Si la báscula pesa de menos |
|---|---|
| El cliente paga de más → queja, multa, pérdida de confianza | Regalas mercancía todos los días → merma invisible |

Una báscula que pesa **20 g de menos** en cada venta de jamón de 250 g regala 8 % del producto. Si vendes 30 kg al mes a $200 el kilo, son **$480 al mes** regalados.

## Cuidados diarios
1. Colócala en una superficie **firme y nivelada** (muchas tienen una burbuja de nivel).
2. **Tárala** (ponla en cero) antes de pesar, con el recipiente o el papel.
3. Límpiala sin mojar el mecanismo.
4. Compruébala de vez en cuando con una **pesa** o un producto de peso conocido (por ejemplo un paquete sellado de 1 kg).
5. No la golpees ni pongas más peso del máximo que indica.

## Precios por kilo
Exhibe el precio **por kilo** de cada producto a granel y, si vendes en porciones, el precio de la porción. La báscula con impresora de etiquetas ayuda a evitar errores.`,
      dentro: `Los supermercados usan básculas conectadas al punto de venta que imprimen una etiqueta con código de barras: el peso y el precio pasan directo a la caja, sin capturarlos a mano. Así eliminan errores y robos (cambiar la etiqueta). Las básculas con impresora también están al alcance de un minisúper.`,
      ej: { tit: "El queso de Doña Lupe", txt: `Doña Lupe compara su báscula con un paquete sellado de 1 kg de azúcar: marca 970 g. Pesa 3 % de menos. Vende 40 kg de queso al mes a $180: regala 1.2 kg = **$216 al mes**, $2,592 al año. Recalibrar la báscula le cuesta mucho menos.` },
      vida: "Compra o separa un objeto de peso conocido y revisa tu báscula cada lunes. Anota el resultado en una hoja pegada junto a la báscula.",
      err: ["No tarar la báscula antes de pesar.", "Ponerla en una superficie inclinada.", "No exhibir el precio por kilo."],
      ejer: [["Tu báscula pesa 5 % de menos y vendes 20 kg de jamón al mes a $220 el kilo. ¿Cuánto regalas?", "20 × 0.05 = 1 kg → $220 al mes."]],
      quiz: qz([
        ["om", "¿Qué institución revisa básculas y precios a la vista?", ["SAT", "Profeco", "IMSS", "INEGI"], 1, "La Procuraduría Federal del Consumidor."],
        ["vf", "Tarar la báscula significa ponerla en cero antes de pesar.", true, "Con el recipiente o papel encima."],
        ["num", "Una báscula pesa 10 % de menos. Vendes 10 kg al mes a $150. ¿Cuánto regalas en pesos?", 150, "$", "1 kg × $150."],
        ["vf", "Si la báscula pesa de menos, no hay ningún problema para la tienda.", false, "Regalas mercancía: es merma."],
        ["om", "¿Qué precio debe exhibirse en productos a granel?", ["Ninguno", "El precio por kilo", "Solo el de mayoreo", "El costo"], 1, "Así el cliente puede comparar."]
      ]),
      res: ["La báscula es tu caja registradora en los productos a granel.", "La ley obliga a mostrar y respetar el precio total.", "Profeco revisa precios y básculas.", "Una báscula imprecisa genera quejas o merma invisible.", "Nivela, tara, limpia y comprueba con un peso conocido."]
    },
    {
      id: "3-7", t: "Equipo: anaqueles, refrigeradores, báscula y caja", d: "Qué comprar primero y qué puede esperar.", min: 30,
      preg: "Con dinero limitado, ¿compras un refrigerador nuevo o un punto de venta?",
      obj: ["Listar el equipo básico de una tienda.", "Priorizar compras según su impacto en ventas y control.", "Calcular el costo mensual del equipo (depreciación y luz)."],
      txt: `## Equipo básico
| Equipo | Para qué | Prioridad |
|---|---|---|
| **Anaqueles** | Exhibir la mercancía ordenada por categoría | Alta |
| **Mostrador** con vitrina | Atender, cobrar y proteger productos de valor | Alta |
| **Refrigeración** | Lácteos, carnes frías, bebidas | Alta (bebidas: comodato del fabricante) |
| **Congelador** | Hielo, helados, productos congelados | Media |
| **Báscula** | Venta por kilo | Alta si vendes a granel |
| **Cajón de dinero** con llave | Separar el efectivo | Alta |
| **Punto de venta** (tableta o PC, lector, impresora) | Cobrar rápido, controlar inventario y ventas | Media-alta (M19) |
| **Rebanadora** | Jamón y queso | Media |
| **Cámaras** | Seguridad y control | Media |
| **Extintor y botiquín** | Protección Civil | Obligatorio |

## Cómo priorizar
1. **Lo obligatorio** (extintor, botiquín, instalación segura).
2. **Lo que vende**: anaqueles y refrigeración. Un producto que no se ve o no está frío no se vende.
3. **Lo que controla**: cajón con llave y punto de venta. Sin control, el dinero se escapa.
4. **Lo que ahorra trabajo**: rebanadora, congelador grande, impresora de etiquetas.

## El costo mensual del equipo
Cada equipo tiene dos costos mensuales:
- **Depreciación**: precio ÷ meses de vida útil. Un refrigerador de $24,000 que dura 8 años cuesta $250 al mes.
- **Luz**: los equipos de refrigeración trabajan todo el día. Revisa la etiqueta de consumo y prefiere equipos eficientes.

## Comprar usado
Anaqueles, mostradores y básculas usados en buen estado ahorran mucho. Revisa:
- Que la báscula se pueda verificar.
- Que el refrigerador enfríe parejo y el compresor no haga ruidos raros.
- Que los anaqueles no estén oxidados ni chuecos.`,
      dentro: `Las cadenas diseñan el equipo de toda la tienda en un **plano estándar**: cada OXXO tiene un acomodo de refrigeradores, café y caja muy parecido. Eso abarata compras (compran miles de equipos iguales) y facilita la capacitación. Una tiendita puede aplicar la idea a escala: elegir un solo tipo de anaquel para que todo se vea ordenado.`,
      ej: { tit: "Las compras de Doña Lupe con $40,000", txt: `1. Extintor y botiquín: $1,500.
2. Dos anaqueles metálicos usados: $6,000.
3. Vitrina-mostrador: $9,000.
4. Tableta, lector y cajón para punto de venta: $8,500.
5. Congelador para hielo: $9,000.
6. Cámara sencilla con grabación: $2,500.
Le sobran $3,500 que aparta como colchón. El refrigerador de bebidas lo consigue en comodato.` },
      vida: "Haz la lista de tu equipo actual con su año de compra. Calcula cuánto deberías apartar al mes para reponerlo y empieza a hacerlo.",
      err: ["Comprar equipo de lujo antes de tener control de caja.", "No revisar el consumo de luz de los refrigeradores.", "No apartar dinero para reponer equipo."],
      ejer: [["Un congelador de $9,600 dura 8 años. ¿Depreciación mensual?", "9,600 ÷ 96 = $100."], ["Ordena por prioridad: punto de venta, extintor, anaqueles.", "Extintor (obligatorio), anaqueles (vende), punto de venta (controla)."]],
      quiz: qz([
        ["om", "¿Qué equipo es obligatorio por Protección Civil?", ["Rebanadora", "Extintor", "Congelador", "Cámara"], 1, "El extintor y el botiquín."],
        ["num", "Un refrigerador de $18,000 dura 6 años. ¿Depreciación mensual?", 250, "$", "18,000 ÷ 72 = $250."],
        ["vf", "El refrigerador de bebidas puede conseguirse en comodato del fabricante.", true, "Es lo más común."],
        ["om", "¿Qué se compra antes, según la prioridad de la lección?", ["Lo que ahorra trabajo", "Lo que vende y lo obligatorio", "Lo más caro", "Lo que está de moda"], 1, "Obligatorio, luego lo que vende, luego lo que controla."],
        ["vf", "Al comprar una báscula usada conviene confirmar que se pueda verificar.", true, "Si no, no sirve para vender por kilo."]
      ]),
      res: ["El equipo básico incluye anaqueles, mostrador, refrigeración, báscula, cajón y punto de venta.", "Prioriza: obligatorio, lo que vende, lo que controla, lo que ahorra trabajo.", "Cada equipo cuesta depreciación y luz cada mes.", "Comprar usado ahorra, revisando su estado.", "Aparta dinero para reponer el equipo."]
    },
    {
      id: "3-8", t: "Plan de los primeros 90 días", d: "Qué medir y qué ajustar en los primeros tres meses.", min: 30,
      preg: "Llevas un mes abierto y vendes menos de lo que esperabas. ¿Cierras, esperas o cambias algo?",
      obj: ["Definir los indicadores de los primeros 90 días.", "Planear ajustes semanales con base en datos.", "Saber cuándo una tienda nueva va por buen camino."],
      txt: `Los primeros tres meses deciden si la tienda se queda. No es tiempo de esperar: es tiempo de **medir y ajustar**.

## Qué medir cada semana
| Indicador | Cómo | Meta orientativa |
|---|---|---|
| Clientes por día | Número de tickets | Subiendo semana con semana |
| Ticket promedio | Ventas ÷ tickets | Estable o subiendo |
| Ventas de la semana | Corte de caja | Camino al punto de equilibrio |
| Productos pedidos que no tenías | Libreta junto a la caja | Bajando |
| Merma | Lo que se tiró o se perdió | Bajo control desde el inicio |
| Efectivo disponible | Saldo del colchón | No gastar más de lo planeado |

## Plan por etapas
**Días 1–30: darse a conocer**
- Volantes en la colonia, letrero claro, horario visible.
- Anotar cada producto que te pidan y no tengas.
- Precios competitivos en los productos de tráfico (leche, huevo, refresco, tortilla).

**Días 31–60: ajustar el surtido**
- Agregar lo más pedido; dejar de comprar lo que no se movió.
- Revisar precios con la competencia (M17).
- Empezar el control de inventario de los productos A (M15).

**Días 61–90: ordenar la operación**
- Fijar horarios y, si es necesario, contratar ayuda (M22).
- Medir la merma por categoría (M16).
- Comparar ventas con el punto de equilibrio y decidir: seguir igual, ajustar gastos o cambiar estrategia.

## Señales de buen camino
- Los clientes regresan (reconoces caras).
- Las ventas suben cada semana aunque sea poco.
- Tu lista de productos pedidos se acorta.
- El colchón baja al ritmo que planeaste, no más rápido.

?> Si a los 90 días las ventas están lejos del equilibrio y no suben, toma decisiones de fondo (horario, surtido, gastos) antes de agotar el colchón.`,
      dentro: `Las cadenas evalúan cada tienda nueva con metas de venta por mes; si después de un tiempo una tienda no alcanza sus números, la cierran o la cambian de formato. FEMSA y Soriana reportaron cierres en 2025–2026 {secundaria}. La lección para el tendero: **poner fecha** a la evaluación evita gastar todo esperando un milagro.`,
      ej: { tit: "Las primeras 12 semanas de la sucursal 2 de Doña Lupe", txt: `| Semana | Clientes/día | Ticket | Ventas semana |
|---|---|---|---|
| 1 | 38 | $62 | $16,492 |
| 4 | 55 | $66 | $25,410 |
| 8 | 71 | $70 | $34,790 |
| 12 | 84 | $73 | **$42,924** |

Su punto de equilibrio es de $38,000 por semana: lo pasó en la semana 11. El plan funcionó porque cada semana agregó lo que le pedían y ajustó precios de los básicos.` },
      sim: "S14",
      vida: "Haz una hoja con las 12 semanas y llena cada domingo los cuatro números: clientes por día, ticket, ventas y productos pedidos que no tenías.",
      err: ["Esperar sin medir.", "Agregar productos sin quitar los que no se venden.", "Gastar el colchón en cosas que no ayudan a vender."],
      ejer: [["¿Qué cuatro números conviene anotar cada semana en una tienda nueva?", "Clientes por día, ticket promedio, ventas de la semana y productos pedidos que no tenías (también merma y efectivo)."]],
      quiz: qz([
        ["om", "¿Qué conviene hacer en los días 1–30?", ["Cerrar si no hay ganancia", "Darse a conocer y anotar lo que piden", "Subir todos los precios", "Contratar a cinco personas"], 1, "Es la etapa de atraer clientes y aprender."],
        ["vf", "Una lista de productos pedidos que no tenías ayuda a ajustar el surtido.", true, "Es la mejor información sobre tus clientes."],
        ["om", "¿Cuál es una señal de buen camino?", ["El colchón se acaba más rápido de lo planeado", "Las ventas suben cada semana", "La lista de faltantes crece", "Nadie regresa"], 1, "Crecimiento sostenido."],
        ["vf", "Ponerle fecha a la evaluación ayuda a no gastar todo el colchón esperando.", true, "Decidir a tiempo."],
        ["num", "55 clientes al día, ticket de $66, 7 días. ¿Ventas de la semana?", 25410, "$", "55 × 66 × 7 = $25,410."]
      ]),
      res: ["Los primeros 90 días son para medir y ajustar.", "Mide clientes, ticket, ventas, faltantes, merma y efectivo.", "Etapas: darse a conocer, ajustar surtido, ordenar la operación.", "Compara con el punto de equilibrio.", "Pon fecha a las decisiones de fondo."]
    }
  ]
});
