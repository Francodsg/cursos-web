// M24. Higiene, protección civil y salud
registrarModulo({
  id: "m24", n: 24, nivel: 6, titulo: "Higiene, protección civil y salud", quizMin: 25, quizN: 20,
  objetivo: "Aplicar la NOM-251 en la tienda, controlar plagas, cumplir con medidas de protección civil, vender de forma responsable productos restringidos y entender el etiquetado de advertencia de alimentos y bebidas.",
  clave: "higiene nom-251 limpieza manos plagas fumigacion proteccion civil extintor botiquin ruta de evacuacion venta responsable menores alcohol tabaco bebidas energeticas etiquetado de advertencia sellos nom-051",
  actividades: ["Haz una autoverificación de higiene con la tabla de la lección 24.1.", "Revisa tu extintor (fecha y presión) y tu botiquín."],
  sims: ["S4"], herr: [], gen: [],
  evaluacion: "Quiz de módulo de 20 preguntas (25 min). Se aprueba con el 70 %.",
  extra: qz([
    ["vf", "El comprobante de fumigación es útil en una verificación sanitaria.", true, "Demuestra control de plagas."],
    ["om", "¿Qué hacer con productos químicos de limpieza?", ["Guardarlos separados de los alimentos", "Junto al pan", "En el refrigerador", "En la caja"], 0, "Evita contaminación."],
    ["vf", "Los sellos octagonales de advertencia indican excesos de nutrimentos como azúcares o sodio.", true, "Etiquetado frontal de advertencia."],
    ["om", "¿Cada cuánto conviene revisar el extintor?", ["Cada mes (vista) y recargarlo según su vigencia", "Nunca", "Solo si hay incendio", "Cada 20 años"], 0, "Revisión visual mensual."],
    ["vf", "Un botiquín básico es parte de las medidas de protección civil de un comercio.", true, "Junto con el extintor y la señalización."],
    ["om", "¿Qué conviene hacer ante una duda sobre vender un producto restringido a un menor?", ["Pedir identificación y, si no acredita la edad, no vender", "Vender", "Vender la mitad", "Pedir que regrese con un amigo"], 0, "Venta responsable."]
  ]),
  lecciones: [
    {
      id: "24-1", e: true, t: "NOM-251 en la tienda", d: "Autoverificación de higiene paso a paso.", min: 35,
      preg: "Si mañana llega una verificación sanitaria, ¿qué encontrarían?",
      obj: ["Aplicar los puntos principales de la NOM-251 a una tienda.", "Hacer una autoverificación.", "Corregir lo que pone en riesgo la salud."],
      txt: `La **NOM-251-SSA1-2009** establece prácticas de higiene para quien procesa o vende alimentos y bebidas {oficial}. En la lección 3.5 viste qué revisa una verificación; aquí haces tu **autoverificación**.

## Autoverificación (sí / no)
**Instalaciones**
- [ ] Pisos, paredes y techos limpios, sin grietas ni humedad.
- [ ] Buena iluminación y ventilación.
- [ ] Lavabo con agua, jabón y toallas desechables (si manipulas alimentos sin envase).

**Almacenamiento**
- [ ] Nada en el piso: tarimas o anaqueles.
- [ ] Químicos separados de alimentos.
- [ ] Rotación PEPS y fechas revisadas.
- [ ] Productos abiertos (granel, jamón) tapados y con fecha.

**Refrigeración**
- [ ] Termómetro y bitácora al día (lección 14.4).
- [ ] Letrero «Conserve en refrigeración» donde aplique.

**Personal**
- [ ] Manos limpias, uñas cortas; cubrebocas y cofia al rebanar o manipular alimentos sin envase.
- [ ] No comer ni fumar en el área de venta o almacén de alimentos.

**Control de plagas**
- [ ] Sin rastros de plagas; comprobante de fumigación (lección 24.2).

**Productos**
- [ ] Ningún producto caducado ni con empaque dañado a la venta.

## Prioriza
Corrige primero lo que **pone en riesgo la salud**: caducados, refrigeración, químicos junto a alimentos y plagas. Después lo demás.`,
      dentro: `Las cadenas hacen auditorías internas de higiene y tienen calendarios de limpieza firmados en cada tienda. Las autoridades sanitarias de los estados publican guías para tiendas de abarrotes basadas en la NOM-251, como la de la Agencia de Protección Sanitaria de la Ciudad de México {oficial}. Usar sus formatos te prepara para cualquier visita.`,
      ej: { tit: "La autoverificación de Doña Lupe", txt: `Resultados: 17 «sí» y 4 «no» (no tenía lavabo junto a la rebanadora, guardaba el cloro junto al azúcar, faltaba el letrero de refrigeración y no tenía comprobante de fumigación). Corrige los 4 en dos semanas con un gasto de $1,350.` },
      sim: "S4",
      vida: "Haz la autoverificación hoy y corrige primero lo que pone en riesgo la salud.",
      err: ["Pensar que la norma solo aplica a restaurantes.", "Rebanar jamón sin lavarse las manos.", "Guardar químicos junto a alimentos."],
      ejer: [["Menciona tres puntos de almacenamiento de la autoverificación.", "Nada en el piso, químicos separados, PEPS (también productos abiertos tapados)."]],
      quiz: qz([
        ["vf", "La NOM-251 aplica también a tiendas de abarrotes.", true, "A quien vende alimentos."],
        ["om", "¿Qué se corrige primero?", ["Lo que pone en riesgo la salud", "La pintura", "Los letreros de promoción", "El color de las bolsas"], 0, "Prioridad sanitaria."],
        ["vf", "Se puede comer en el área donde se rebanan alimentos.", false, "No se debe."],
        ["om", "¿Qué se usa al rebanar jamón?", ["Manos limpias, cubrebocas y cofia", "Guantes sucios", "Nada", "Joyería"], 0, "Higiene personal."],
        ["vf", "Los productos abiertos deben estar tapados y con fecha.", true, "Control de frescura."]
      ]),
      res: ["La NOM-251 aplica a la venta de alimentos.", "Autoverifica instalaciones, almacenamiento, refrigeración, personal, plagas y productos.", "Corrige primero lo que pone en riesgo la salud.", "Usa termómetro, bitácora y letreros.", "Prepárate con las guías de tu autoridad sanitaria."]
    },
    {
      id: "24-2", t: "Control de plagas", d: "Prevenir antes que fumigar.", min: 30,
      preg: "¿Has visto alguna vez excremento de roedor detrás de un anaquel?",
      obj: ["Identificar señales de plagas.", "Aplicar medidas preventivas.", "Contratar y documentar el control de plagas."],
      txt: `Cucarachas, roedores, moscas y gorgojos contaminan alimentos, dañan empaques y pueden causar una clausura.

## Señales
- Excremento, manchas o pelos detrás de anaqueles y refrigeradores.
- Empaques roídos o perforados.
- Gorgojos o polilla en granos y harinas.
- Olor extraño en bodega.

## Prevención
| Medida | Cómo |
|---|---|
| **Limpieza** | Sin restos de comida; limpieza detrás de equipos cada mes |
| **Sellar** | Huecos en paredes, puertas sin espacio abajo, rejillas en drenajes |
| **Almacenamiento** | Granos en recipientes cerrados; nada en el piso; separación de la pared |
| **Basura** | Botes con tapa; sacarla cada día |
| **Rotación** | PEPS: lo viejo atrae plagas |
| **Recepción** | Revisar cajas antes de meterlas (pueden traer plagas) |

## Control profesional
- Contrata una **empresa de control de plagas** autorizada.
- Pide **comprobante** de cada servicio (fecha, productos usados, áreas tratadas).
- Frecuencia según el riesgo (por ejemplo, mensual o bimestral).
- **Nunca** uses venenos cerca de alimentos ni al alcance de clientes y niños.

## Si encuentras una plaga
1. Retira y desecha el producto afectado (regístralo como merma).
2. Limpia y desinfecta el área.
3. Llama al servicio de control de plagas.
4. Busca y sella la entrada.`,
      dentro: `Las cadenas tienen contratos permanentes de control de plagas con bitácoras en cada tienda, porque una plaga en una sucursal puede afectar la imagen de toda la marca. Para la tiendita, un servicio periódico con comprobante y una limpieza disciplinada dan la misma protección.`,
      ej: { tit: "El gorgojo de la bodega", txt: `Doña Lupe encuentra gorgojo en dos bultos de arroz. Desecha 12 kg ($290 de merma), limpia la bodega, pasa todo el granel a botes con tapa y contrata fumigación bimestral ($450 por servicio) con comprobante. En los siguientes seis meses no vuelve a tener problema.` },
      vida: "Revisa hoy detrás de tus anaqueles y refrigeradores. Si no tienes comprobante de fumigación reciente, agenda un servicio.",
      err: ["Usar venenos cerca de alimentos.", "Dejar granos en costales abiertos.", "No pedir comprobante del servicio."],
      ejer: [["Menciona tres señales de plagas.", "Excremento, empaques roídos y gorgojos en granos (también olor extraño)."], ["¿Qué pides a la empresa de control de plagas?", "Comprobante de cada servicio con fecha, productos y áreas tratadas."]],
      quiz: qz([
        ["vf", "Es seguro poner veneno para roedores junto a los alimentos.", false, "Nunca."],
        ["om", "¿Cómo se guardan los granos para evitar plagas?", ["En recipientes cerrados", "En costales abiertos", "En el piso", "Al sol"], 0, "Protección."],
        ["om", "¿Qué haces con un producto con plaga?", ["Desecharlo y registrarlo como merma", "Venderlo con descuento", "Dejarlo", "Mezclarlo"], 0, "Salud primero."],
        ["vf", "Las cajas que llegan del proveedor pueden traer plagas.", true, "Revisa al recibir."],
        ["om", "¿Qué documento demuestra el control de plagas?", ["Comprobante del servicio", "El ticket de venta", "La factura global", "Nada"], 0, "Evidencia."]
      ]),
      res: ["Las plagas contaminan y pueden causar clausura.", "Previene con limpieza, sellado y almacenamiento cerrado.", "Contrata control profesional con comprobante.", "Nunca venenos cerca de alimentos.", "Ante una plaga: desecha, limpia, llama y sella."]
    },
    {
      id: "24-3", t: "Protección civil: extintor, rutas y botiquín", d: "Estar preparado para una emergencia.", min: 30,
      preg: "¿Sabes usar el extintor de tu tienda? ¿Está vigente?",
      obj: ["Cumplir las medidas básicas de protección civil.", "Usar un extintor correctamente.", "Preparar un plan de emergencia sencillo."],
      txt: `Protección Civil del municipio revisa que tu tienda sea segura para clientes y trabajadores (lección 3.3). Los requisitos varían por municipio y tamaño {nv}; lo básico suele incluir:

## Equipo y señalización
| Elemento | Detalle |
|---|---|
| **Extintor** | Tipo adecuado (comúnmente polvo químico seco «ABC»), vigente, visible, a una altura accesible y con señalamiento |
| **Botiquín** | Gasas, vendas, antiséptico, guantes, cinta, tijeras; revisa caducidades |
| **Señalización** | Ruta de evacuación, salida, extintor, botiquín, «no fumar» |
| **Instalación eléctrica** | Sin cables expuestos ni contactos sobrecargados |
| **Gas** (si usas) | Tanque en lugar ventilado y revisado |
| **Salidas** | Libres de cajas y obstáculos |

## Usar un extintor (método PASE común)
1. **Jala** el seguro.
2. **Apunta** la boquilla a la base del fuego.
3. **Aprieta** la palanca.
4. **Barre** de lado a lado.
Si el fuego crece o hay humo denso, **sal** y llama al **911**.

## Plan de emergencia sencillo
- Quién llama al 911.
- Quién apaga la luz y el gas si es seguro.
- Punto de reunión afuera.
- Simulacro una o dos veces al año con el personal.

## Sismos
- Anaqueles **anclados** a la pared.
- Productos pesados abajo (lección 20.2).
- Durante un sismo: alejarse de anaqueles y vidrios; salir cuando sea seguro.`,
      dentro: `Las cadenas tienen programas internos de protección civil con brigadas, simulacros y revisiones periódicas en cada tienda. En comercios pequeños, Protección Civil municipal suele pedir lo básico (extintor, botiquín, señalización, instalación segura). Cumplirlo protege vidas y evita multas.`,
      ej: { tit: "La revisión de Doña Lupe", txt: `Su extintor estaba vencido hace un año y tapado por cajas. Lo recarga ($350), lo cuelga a la vista con señalamiento, ancla los anaqueles altos a la pared ($600) y hace un simulacro de 10 minutos con Mari y Toño.` },
      vida: "Revisa hoy tu extintor (vigencia, presión, que esté visible) y tu botiquín. Ancla tus anaqueles altos.",
      err: ["Extintor vencido o tapado.", "Salidas bloqueadas con cajas.", "Anaqueles altos sin anclar."],
      ejer: [["¿Qué significan las letras del método PASE?", "Jalar el seguro, apuntar a la base, apretar la palanca y barrer."], ["Menciona tres elementos de protección civil.", "Extintor, botiquín y señalización (también instalación eléctrica segura y salidas libres)."]],
      quiz: qz([
        ["om", "¿A dónde se apunta el extintor?", ["A la base del fuego", "A las llamas altas", "Al techo", "A la gente"], 0, "Base del fuego."],
        ["vf", "Si el fuego crece, hay que salir y llamar al 911.", true, "La vida primero."],
        ["vf", "Las salidas pueden usarse para guardar cajas.", false, "Deben estar libres."],
        ["om", "¿Qué conviene hacer con los anaqueles altos por los sismos?", ["Anclarlos a la pared", "Ponerlos en el centro", "Llenarlos de pesados arriba", "Nada"], 0, "Evita que caigan."],
        ["om", "¿Cada cuánto conviene un simulacro?", ["Una o dos veces al año", "Nunca", "Cada 10 años", "Cada hora"], 0, "Práctica del plan."]
      ]),
      res: ["Extintor vigente y visible, botiquín y señalización.", "Instalación eléctrica segura y salidas libres.", "Aprende el método PASE.", "Plan de emergencia y simulacros.", "Ancla anaqueles y pon pesados abajo."]
    },
    {
      id: "24-4", t: "Venta responsable a menores", d: "Alcohol, tabaco, bebidas energéticas y productos peligrosos.", min: 30,
      preg: "Un niño de 12 años pide una caja de cigarros «para su papá». ¿Se la vendes?",
      obj: ["Conocer las restricciones de venta a menores.", "Aplicar una política clara en la tienda.", "Manejar situaciones difíciles con respeto."],
      txt: `## Productos con restricción
| Producto | Regla |
|---|---|
| **Alcohol** | Prohibida la venta a menores de 18 años {oficial} |
| **Tabaco** (cigarros, otros productos) | Prohibida la venta a menores de edad; prohibida la venta de cigarros sueltos {oficial}/{nv} |
| **Bebidas energéticas** | Se han aprobado o propuesto restricciones de venta a menores; verifica la regla vigente {nv} |
| **Solventes, pegamentos, aerosoles** | Por su posible uso como inhalantes, muchas autoridades locales restringen su venta a menores {nv} |
| **Medicamentos** | Solo los de venta libre; nunca antibióticos sin receta |

## No importa «para quién es»
Aunque el menor diga que es «para su papá», **no se vende**. La responsabilidad es de quien vende.

## Política de la tienda
1. Letrero visible: «No vendemos alcohol ni tabaco a menores de 18 años».
2. **Pedir identificación** si la persona parece menor de 25 años.
3. Si no acredita la mayoría de edad, **no se vende**, con amabilidad.
4. Capacitar a todo el personal (manual, lección 22.6).
5. Marcar estos productos en el punto de venta para que aparezca un recordatorio.

## Frases útiles
- «Disculpa, por ley necesito ver tu identificación.»
- «Lo siento, no puedo venderte cigarros; si tu papá viene, con gusto se los vendo.»

## Cerca de escuelas
Existen regulaciones sobre la venta de ciertos alimentos y bebidas en escuelas y en sus alrededores, que cambian con el tiempo {nv}. Si tu tienda está junto a una escuela, revisa las reglas de tu estado.`,
      dentro: `Las cadenas configuran sus cajas para pedir confirmación de edad al escanear alcohol y tabaco y bloquean la venta fuera de horario. Su personal tiene la instrucción de pedir identificación. La tiendita puede aplicar lo mismo con un letrero, una regla y el recordatorio del sistema.`,
      ej: { tit: "El recordatorio en el sistema", txt: `Doña Lupe marca en su punto de venta la cerveza, los cigarros y los solventes con el aviso «¿Mayor de 18? Pide identificación». Mari dice que le ayuda a no olvidar en horas de mucha gente.` },
      vida: "Pon el letrero de no venta a menores y practica con tu equipo cómo pedir identificación con amabilidad.",
      err: ["Vender cigarros a un menor «porque son para su papá».", "Vender cigarros sueltos.", "No capacitar a quien cubre la caja."],
      ejer: [["¿Qué haces si un menor pide cerveza «para su mamá»?", "No vender, con amabilidad, y ofrecer venderla si viene un adulto."], ["¿A partir de qué edad aparente conviene pedir identificación?", "Si parece menor de 25 años."]],
      quiz: qz([
        ["vf", "Se puede vender tabaco a un menor si dice que es para un adulto.", false, "La responsabilidad es de quien vende."],
        ["om", "¿Qué conviene si alguien parece menor de 25?", ["Pedir identificación", "Vender", "Vender la mitad", "Ignorar"], 0, "Política de la tienda."],
        ["vf", "Está prohibido vender cigarros sueltos.", true, "Según la regulación del tabaco."],
        ["om", "¿Qué medicamentos se pueden vender en una tienda?", ["Solo los de venta libre", "Antibióticos sin receta", "Cualquiera", "Controlados"], 0, "Nunca antibióticos sin receta."],
        ["vf", "Marcar los productos restringidos en el sistema ayuda a recordar pedir identificación.", true, "Recordatorio al cobrar."]
      ]),
      res: ["Prohibido vender alcohol y tabaco a menores.", "No importa para quién dicen que es.", "Pide identificación si parece menor de 25.", "Capacita y usa recordatorios en el sistema.", "Revisa reglas de bebidas energéticas, solventes y cerca de escuelas."]
    },
    {
      id: "24-5", t: "Etiquetado de advertencia y lo que debe revisar el tendero", d: "Sellos, leyendas y productos que deben cumplir.", min: 30,
      preg: "¿Qué significan los octágonos negros en los empaques de tus productos?",
      obj: ["Interpretar el etiquetado frontal de advertencia.", "Revisar que los productos que vendes estén correctamente etiquetados.", "Cuidar el etiquetado de productos propios o locales."],
      txt: `## Etiquetado frontal de advertencia
La **NOM-051** (etiquetado de alimentos y bebidas no alcohólicas preenvasados) establece, desde 2020, **sellos octagonales** negros que advierten excesos {oficial}:
- **EXCESO CALORÍAS**
- **EXCESO AZÚCARES**
- **EXCESO GRASAS SATURADAS**
- **EXCESO GRASAS TRANS**
- **EXCESO SODIO**

y **leyendas** como «Contiene cafeína, evitar en niños» o «Contiene edulcorantes, no recomendable en niños».

## Lo que debe revisar el tendero
| Revisión | Por qué |
|---|---|
| Productos de proveedores formales con etiqueta completa en español | Evitar productos ilegales o de dudosa procedencia |
| Fecha de caducidad o consumo preferente visible | Lección 14.2 |
| Empaques íntegros | Sin golpes, abiertos ni reetiquetados |
| Productos importados con etiqueta en español | Requisito de comercialización {nv} |

## Productos propios o locales
Si empacas granel o vendes productos locales (lección 18.5):
- Etiqueta con **nombre del producto, contenido neto, fecha** de empaque o caducidad y **datos del responsable**.
- Si son alimentos preenvasados para venta, pueden aplicar requisitos de la NOM-051; asesórate antes de vender en volumen {nv}.

## Para el cliente
Los sellos ayudan a elegir. Una tienda que ofrece **alternativas** (agua natural, frutas, productos sin sellos) responde a clientes que buscan opciones más saludables.`,
      dentro: `Los fabricantes y las cadenas cambiaron empaques y reformularon productos tras el etiquetado de advertencia. Algunas tiendas organizaron secciones de productos sin sellos. Para la tiendita, lo principal es vender solo productos con etiqueta correcta y de proveedores formales.`,
      ej: { tit: "La sección «sin sellos»", txt: `Doña Lupe agrupa en un anaquel pequeño agua natural, galletas sin sellos, frutas deshidratadas y yogur natural. Lo llama «Opciones sin sellos». Las mamás de la escuela cercana empiezan a comprar ahí para el lunch.` },
      vida: "Revisa que todos tus productos tengan etiqueta en español y fecha visible. Si empacas granel, mejora tu etiqueta con contenido neto y fecha.",
      err: ["Vender productos sin etiqueta o de procedencia dudosa.", "Empacar granel sin fecha ni contenido.", "Reetiquetar fechas."],
      ejer: [["Menciona tres sellos de advertencia.", "Exceso calorías, exceso azúcares y exceso sodio (también grasas saturadas y trans)."], ["¿Qué datos lleva la etiqueta de tu granel empacado?", "Nombre, contenido neto, fecha y datos del responsable."]],
      quiz: qz([
        ["om", "¿Qué norma establece los sellos de advertencia?", ["NOM-051", "NOM-251", "NOM-010", "LFPC"], 0, "Etiquetado de alimentos preenvasados."],
        ["vf", "Reetiquetar fechas de caducidad es aceptable si el producto se ve bien.", false, "Es engañoso y riesgoso."],
        ["om", "¿Qué leyenda puede aparecer en productos con cafeína?", ["Contiene cafeína, evitar en niños", "Producto mágico", "Sin calorías", "Hecho a mano"], 0, "Leyenda precautoria."],
        ["vf", "Ofrecer alternativas sin sellos puede atraer a ciertos clientes.", true, "Respuesta a la demanda."],
        ["om", "¿Qué revisas en productos importados?", ["Etiqueta en español", "Nada", "El color", "El precio en dólares"], 0, "Requisito de comercialización."]
      ]),
      res: ["La NOM-051 establece sellos y leyendas de advertencia.", "Vende solo productos con etiqueta completa en español.", "Revisa fechas y empaques íntegros.", "Etiqueta bien tu granel y productos propios.", "Ofrece alternativas sin sellos."]
    }
  ]
});
