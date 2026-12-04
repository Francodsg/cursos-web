// M23. Prevención de robo y seguridad
registrarModulo({
  id: "m23", n: 23, nivel: 6, titulo: "Prevención de robo y seguridad", quizMin: 30, quizN: 20, criticas: true,
  aviso: "La regla principal de este módulo: la vida y la integridad de las personas valen más que cualquier mercancía o dinero. Las medidas son preventivas y legales; nunca retengas, revises ni enfrentes por la fuerza a nadie.",
  objetivo: "Prevenir el robo externo e interno, distinguir errores de robos, usar acomodo, cámaras y espejos, actuar con seguridad ante un asalto, responder a la extorsión y al cobro de piso, evitar fraudes con transferencias y billetes, y evaluar un seguro para el negocio.",
  clave: "robo hormiga robo externo robo interno control de caja errores camaras espejos asalto extorsion cobro de piso 089 911 denuncia transferencias falsas comprobantes falsos billetes falsos seguro para negocio",
  actividades: ["Resuelve los 12 casos del [simulador S11](#/simulacion/S11).", "Recorre tu tienda con la lista de la lección 23.4 y corrige tres puntos ciegos.", "Escribe y practica con tu equipo el protocolo de asalto y de extorsión."],
  sims: ["S11"], herr: ["C4"], gen: ["merma", "arqueo"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 % y acertando todas las preguntas críticas.",
  extra: qz([
    ["om", "Durante un asalto, lo correcto es…", ["Resistir para proteger el dinero", "No resistir, obedecer con calma y proteger la vida", "Perseguir al asaltante", "Gritar y forcejear"], 1, "Ningún dinero vale más que una vida.", true],
    ["om", "Recibes una llamada que exige dinero a cambio de «no hacerte daño». ¿Qué haces?", ["Pagar de inmediato", "No negociar solo, colgar, guardar datos y denunciar al 089 o 911", "Dar datos de tu familia", "Ir a entregar el dinero"], 1, "La extorsión se denuncia.", true],
    ["vf", "Si sospechas que un cliente escondió un producto, puedes retenerlo por la fuerza y revisar su bolsa.", false, "No: puede ser delito y es peligroso. Pide amablemente y, si es necesario, llama a la policía.", true],
    ["om", "Un cliente muestra en su celular una «transferencia» y quiere llevarse la mercancía. ¿Qué haces?", ["Entregar porque ya mostró el comprobante", "Verificar en tu cuenta que el dinero llegó antes de entregar", "Aceptar si parece real", "Pedir que regrese a pagar después"], 1, "Las capturas se falsifican.", true],
    ["vf", "La denuncia anónima en México puede hacerse al 089.", true, "Y las emergencias al 911.", true]
  ]),
  lecciones: [
    {
      id: "23-1", e: true, t: "Robo externo (robo hormiga)", d: "Prevenir que los clientes se lleven mercancía sin pagar.", min: 35,
      preg: "¿Qué productos de tu tienda desaparecen sin que nadie los vea salir?",
      obj: ["Reconocer las formas comunes de robo externo.", "Aplicar medidas de prevención en acomodo y atención.", "Actuar de forma segura y legal ante una sospecha."],
      txt: `El **robo hormiga** es el robo de productos pequeños, poco a poco, por personas que se hacen pasar por clientes. ANTAD lo ha estimado en alrededor de **1.6 % de las ventas** en las tiendas de sus socios (dato de 2019) {secundaria} y es una de las principales causas de pérdida en el comercio.

## Productos más robados
Pequeños, caros y fáciles de revender: **cigarros, licores, rastrillos, pilas, cremas y cosméticos, chocolates, medicamentos, latas de atún, cargadores**.

## Formas comunes
- Esconder en ropa, bolsa o mochila.
- Distraer al tendero (dos personas: una pregunta, otra toma).
- Consumir dentro de la tienda y pagar solo una parte.
- Cambiar etiquetas o esconder un producto dentro de otro.

## Prevención
| Medida | Cómo |
|---|---|
| **Atención** | Saludar a cada cliente: quien se siente visto roba menos |
| **Acomodo** | Productos de alto riesgo detrás del mostrador o a la vista de la caja (lección 20.5) |
| **Visibilidad** | Sin anaqueles altos que tapen; espejos en esquinas; buena luz |
| **Exhibidores cerrados** | Para licores y productos caros |
| **Mochilas** | Pedir amablemente dejarlas en un lugar visible (como política, no como acusación) |
| **Conteos** | Conteo semanal de productos de alto riesgo (lección 13.3) |
| **Cámaras** | Visibles y con aviso (lección 23.4) |

## Si sospechas de alguien
- Acércate y ofrece ayuda: «¿Le ayudo a encontrar algo?».
- **No acuses** ni toques a la persona.
- **No la retengas** por la fuerza ni revises sus pertenencias: puede ser ilegal y peligroso.
- Si estás seguro de que se lleva algo, puedes pedir amablemente que lo pague; si se niega o hay riesgo, **déjala ir**, anota detalles y llama al **911** si corresponde.`,
      dentro: `Las cadenas usan etiquetas antirrobo, cámaras con monitoreo, guardias y cajas con productos de alto valor bajo llave. Según notas de prensa, el robo hormiga crece en temporadas como diciembre y Semana Santa {secundaria}. La tiendita no necesita guardias: el acomodo y la atención personal son sus mejores herramientas.`,
      ej: { tit: "Los rastrillos de Doña Lupe", txt: `En el conteo semanal faltan 4 paquetes de rastrillos ($85 c/u) que estaban en un anaquel cerca de la puerta. Los pasa detrás del mostrador con su precio visible. En el siguiente mes no falta ninguno. Ahorro: alrededor de $1,300 al mes.` },
      sim: "S11", herr: "C4",
      vida: "Haz una lista de tus 15 productos más caros y pequeños. Revisa dónde están y cuéntalos cada semana.",
      err: ["Dejar productos caros cerca de la puerta.", "Acusar o retener a alguien por la fuerza.", "No contar los productos de alto riesgo."],
      ejer: [["Menciona cinco productos de alto riesgo de robo.", "Cigarros, licores, rastrillos, pilas y cosméticos (también chocolates, medicamentos, cargadores)."], ["¿Qué haces si sospechas que alguien esconde algo?", "Acercarte y ofrecer ayuda; no acusar ni retener; si hay riesgo, dejarlo ir y llamar al 911."]],
      quiz: qz([
        ["om", "¿Cuál es una medida eficaz y barata contra el robo hormiga?", ["Saludar y atender a cada cliente", "Apagar las luces", "Poner los cigarros junto a la puerta", "No contar inventario"], 0, "Quien se siente visto roba menos."],
        ["vf", "Puedes revisar a la fuerza la bolsa de un cliente sospechoso.", false, "Puede ser ilegal y peligroso.", true],
        ["om", "¿Dónde van los productos pequeños y caros?", ["Detrás del mostrador o a la vista de la caja", "Junto a la salida", "En el piso", "Afuera"], 0, "Menos oportunidad."],
        ["vf", "El robo hormiga puede crecer en temporadas como diciembre.", true, "Según reportes de prensa."],
        ["om", "Si alguien se lleva un producto y hay riesgo, lo correcto es…", ["Perseguirlo", "Dejarlo ir, anotar detalles y llamar al 911 si corresponde", "Golpearlo", "Cerrar la puerta con él adentro"], 1, "La seguridad primero.", true]
      ]),
      res: ["El robo hormiga se concentra en productos pequeños y caros.", "Atención, acomodo y visibilidad son la mejor prevención.", "Cuenta cada semana los productos de alto riesgo.", "No acuses, no retengas, no revises por la fuerza.", "Si hay riesgo, deja ir y llama al 911."]
    },
    {
      id: "23-2", e: true, t: "Robo interno y controles de caja", d: "Proteger la tienda con procesos, no con desconfianza.", min: 40,
      preg: "¿Quién tiene más oportunidad de tomar dinero o mercancía: un cliente o alguien que trabaja en la tienda?",
      obj: ["Reconocer formas de robo interno.", "Aplicar controles de caja y de mercancía.", "Investigar con respeto y documentación."],
      txt: `El **robo interno** lo comete alguien con acceso a la tienda: empleados, familiares, proveedores o repartidores. Suele ser más grande que el externo porque esa persona conoce los procesos.

## Formas comunes
| Forma | Cómo se detecta |
|---|---|
| Cobrar sin registrar y quedarse el dinero | Ventas bajas en ese turno; tickets no entregados |
| Cancelar ventas después de cobrar | Muchas cancelaciones por usuario (lección 4.3) |
| Abrir el cajón sin venta | Bitácora del sistema (lección 19.6) |
| «Precios de amigo» o regalar a conocidos | Descuentos o ventas bajo costo |
| Sacar mercancía por la bodega o con la basura | Conteos de productos de alto valor |
| Acuerdos con repartidores | Faltantes en recepción (lección 12.8) |
| Consumo sin pagar | Hoja de consumo vacía y merma alta |

## Controles (sin desconfianza, por proceso)
1. **Un usuario por persona** y permisos limitados.
2. **Fondo fijo y arqueo** por turno, firmado (M4).
3. **Ticket a cada cliente** (y un letrero: «Si no recibe ticket, su compra es gratis» —solo si estás dispuesto a cumplirlo).
4. **Cancelaciones con autorización**.
5. **Separación de funciones**: quien recibe mercancía no es quien paga al proveedor.
6. **Conteos cíclicos** de productos A y de alto valor.
7. **Bodega y puerta trasera** con control; la basura se revisa al sacarla.
8. **Cámara** apuntando a la caja (con aviso).

## Si sospechas
- Revisa datos: arqueos, bitácora, conteos, cámaras.
- **No acuses sin pruebas**; habla en privado.
- Documenta (lección 22.8) y busca asesoría antes de cualquier decisión laboral o denuncia.`,
      dentro: `Las cadenas tienen áreas de prevención de pérdidas que revisan reportes de excepción por cajero (cancelaciones, descuentos, aperturas de cajón) y cruzan con video. No parten de la desconfianza: parten de que los procesos claros protegen tanto a la empresa como al empleado honesto. En una tiendita, los mismos controles protegen también a la familia.`,
      ej: { tit: "Las cancelaciones de la tarde", txt: `El reporte por usuario muestra 18 cancelaciones en una semana en el turno de la tarde, contra 3 en la mañana. La cámara muestra que, en varias, el cliente se fue con su producto. Doña Lupe quita el permiso de cancelar a ese turno, documenta y habla con la persona con asesoría de su abogado.` },
      sim: "S11",
      vida: "Revisa hoy tres cosas en tu sistema: cancelaciones por usuario, aperturas de cajón sin venta y descuentos de la última semana.",
      err: ["Todos con el mismo usuario.", "No entregar ticket.", "Acusar sin pruebas."],
      ejer: [["Menciona cuatro controles contra el robo interno.", "Usuarios individuales, arqueo por turno, cancelaciones con autorización y conteos cíclicos (también separación de funciones, cámaras)."], ["¿Qué indica un usuario con muchas cancelaciones?", "Una posible forma de robo (cobrar y cancelar) que hay que investigar."]],
      quiz: qz([
        ["om", "Cobrar, no registrar y quedarse el dinero se detecta con…", ["Arqueos, tickets y ventas por turno", "El clima", "La lista de precios", "Nada"], 0, "Datos de caja."],
        ["vf", "La separación de funciones ayuda a prevenir acuerdos indebidos con repartidores.", true, "Quien recibe no paga."],
        ["om", "Si sospechas de un empleado, primero…", ["Revisas datos y documentas", "Lo acusas en público", "Lo retienes", "Le quitas su sueldo"], 0, "Pruebas antes de decisiones.", true],
        ["vf", "Los controles de caja también protegen al empleado honesto.", true, "Demuestran su buen trabajo."],
        ["om", "¿Qué conviene entregar a cada cliente?", ["Su ticket", "Nada", "Un vale", "Un descuento"], 0, "Registro de la venta."]
      ]),
      res: ["El robo interno suele ser mayor que el externo.", "Se detecta con arqueos, bitácoras, conteos y cámaras.", "Controles: usuarios, arqueo, ticket, autorizaciones, separación de funciones.", "Los controles protegen a todos.", "No acuses sin pruebas; documenta y asesórate."]
    },
    {
      id: "23-3", t: "Errores que parecen robo", d: "Antes de sospechar, revisa el proceso.", min: 30,
      preg: "Faltan 10 litros de leche en el conteo. ¿Alguien se los llevó?",
      obj: ["Distinguir errores de robos.", "Revisar las causas administrativas de faltantes.", "Corregir procesos antes de culpar a personas."],
      txt: `Muchos «robos» resultan ser **errores**. Investigar primero el proceso evita acusaciones injustas.

## Errores comunes
| Error | Cómo parece robo | Cómo se descubre |
|---|---|---|
| Recepción capturada de más | Faltante de producto | Comparar nota y captura |
| Venta cobrada con otro código | Faltante en un producto | Sobrante igual en un producto parecido (lección 13.5) |
| Merma no registrada | Faltante | Revisar basura, caja de devoluciones |
| Devolución al proveedor no capturada | Faltante | Notas de cambio |
| Consumo familiar sin anotar | Faltante | Hoja de consumo |
| Error de conteo | Faltante o sobrante | Recontar |
| Precio mal capturado | Caja con faltante | Comparar ventas y precios |
| Venta con tarjeta capturada como efectivo | Faltante en caja | Vouchers contra el corte |

## Orden de revisión
1. **Recontar**.
2. **Recepciones** recientes.
3. **Ventas** del producto y de parecidos.
4. **Mermas y devoluciones**.
5. **Consumo familiar**.
6. Solo después, **cámaras** y procesos de seguridad.

## Por qué importa
Acusar a alguien de un robo que fue un error destruye la confianza y puede tener consecuencias legales. Además, si el problema era de proceso, **seguirá pasando** aunque cambies de personal.`,
      dentro: `En las cadenas, una parte importante de la merma desconocida se explica con errores administrativos: recepciones, precios y códigos mal capturados. Por eso sus programas de prevención de pérdidas incluyen auditorías de procesos, no solo vigilancia.`,
      ej: { tit: "Los 10 litros de leche", txt: `Doña Lupe recuenta: siguen faltando 10. Revisa la recepción del martes: la nota dice 4 cajas de 12, pero se capturaron 5 cajas (60 en lugar de 48) → **12 litros de más en el sistema**. Ajusta: ahora sobran 2 litros, que eran de un conteo anterior mal hecho. No hubo robo.` },
      sim: "S11",
      vida: "La próxima vez que falte algo, sigue el orden de revisión de la lección antes de pensar en robo.",
      err: ["Acusar sin revisar recepciones y ventas.", "Cambiar de personal sin corregir el proceso.", "No recontar."],
      ejer: [["Hay faltante en un producto y sobrante igual en uno parecido. ¿Causa probable?", "Venta cobrada con el código equivocado."], ["¿Qué revisas primero ante un faltante?", "Recontar."]],
      quiz: qz([
        ["ord", "Ordena la revisión de un faltante.", ["Recontar", "Revisar recepciones", "Revisar ventas del producto y parecidos", "Revisar mermas, devoluciones y consumo", "Revisar cámaras y procesos de seguridad"], "Primero el proceso."],
        ["vf", "Una recepción capturada de más puede parecer un robo.", true, "El sistema espera más producto."],
        ["vf", "Si fue un error de proceso, cambiar de personal lo resuelve.", false, "Seguirá pasando."],
        ["om", "¿Qué error produce faltante en caja de efectivo?", ["Venta con tarjeta capturada como efectivo", "Saludar al cliente", "Usar PEPS", "Contar dos veces"], 0, "El sistema espera efectivo."],
        ["vf", "Acusar injustamente puede tener consecuencias legales.", true, "Y destruye la confianza.", true]
      ]),
      res: ["Muchos faltantes son errores, no robos.", "Revisa en orden: recontar, recepciones, ventas, mermas, consumo.", "Busca pares faltante–sobrante.", "Corrige el proceso.", "No acuses sin pruebas."]
    },
    {
      id: "23-4", t: "Cámaras, espejos y acomodo", d: "Ver la tienda completa desde la caja.", min: 30,
      preg: "Desde tu caja, ¿qué parte de la tienda no ves?",
      obj: ["Identificar puntos ciegos.", "Elegir y ubicar cámaras y espejos.", "Respetar la privacidad y avisar de la videovigilancia."],
      txt: `## Puntos ciegos
Párate en la caja y dibuja en el plano lo que **no ves**: esquinas, pasillos detrás de anaqueles altos, bodega, puerta trasera.

## Soluciones de menor a mayor costo
| Medida | Costo | Efecto |
|---|---|---|
| Reacomodar anaqueles (bajos al frente, altos al fondo) | Bajo | Elimina puntos ciegos |
| Buena iluminación | Bajo | Disuade |
| Espejos convexos en esquinas | Bajo | Ves pasillos desde la caja |
| Cámaras visibles con grabación | Medio | Disuaden y dan evidencia |
| Monitor visible para los clientes | Medio | «Le estamos viendo» |
| Alarma y botón de pánico | Medio | Respuesta en emergencias |

## Dónde poner cámaras
1. **Caja** (que se vea el cajón y el mostrador).
2. **Entrada** (rostros de quien entra).
3. **Pasillos** de productos de alto riesgo.
4. **Bodega y puerta trasera**.

Guarda la grabación al menos varios días y revisa cuando haya diferencias.

## Privacidad y avisos
- Coloca un **letrero de videovigilancia** visible.
- No pongas cámaras en baños ni en lugares donde se cambie el personal.
- Las imágenes son datos personales: úsalas solo para seguridad y no las publiques en redes {nv}.`,
      dentro: `Las tiendas de conveniencia combinan cámaras visibles, monitores, alarmas y acomodo con anaqueles bajos para que el personal vea toda la tienda desde la caja. Es un diseño que una tiendita puede imitar en pocos metros con espejos y reacomodo.`,
      ej: { tit: "Los cambios de Doña Lupe", txt: `Pone los anaqueles altos contra las paredes y los bajos al centro; instala un espejo convexo ($450) en la esquina de limpieza y dos cámaras (caja y entrada, $2,500) con letrero de aviso. El conteo de productos de alto riesgo pasa de 6 faltantes por semana a 1.` },
      sim: "S7",
      vida: "Párate en tu caja, dibuja los puntos ciegos y corrige al menos uno esta semana.",
      err: ["Anaqueles altos en el centro.", "Cámaras sin letrero de aviso.", "Publicar videos de clientes en redes."],
      ejer: [["¿Dónde va la primera cámara?", "Apuntando a la caja y el cajón."], ["Menciona una medida barata contra puntos ciegos.", "Espejo convexo o reacomodar anaqueles (también iluminación)."]],
      quiz: qz([
        ["om", "¿Dónde conviene poner los anaqueles altos?", ["Contra las paredes", "En el centro", "En la entrada", "Frente a la caja"], 0, "Para ver toda la tienda."],
        ["vf", "Es válido poner cámaras en el baño.", false, "Viola la privacidad."],
        ["om", "¿Qué ve un espejo convexo?", ["Pasillos y esquinas desde la caja", "El precio", "El IVA", "Nada"], 0, "Amplía la vista."],
        ["vf", "Conviene colocar un letrero de videovigilancia.", true, "Aviso visible."],
        ["vf", "Publicar en redes el video de un presunto ladrón es buena idea.", false, "Las imágenes son datos personales y puede traer problemas.", true]
      ]),
      res: ["Dibuja los puntos ciegos desde la caja.", "Reacomoda: anaqueles bajos al centro.", "Espejos, luz, cámaras y alarma según presupuesto.", "Cámara en caja, entrada, pasillos de riesgo y bodega.", "Aviso de videovigilancia y respeto a la privacidad."]
    },
    {
      id: "23-5", e: true, t: "Asaltos: cómo actuar para proteger la vida", d: "Qué hacer antes, durante y después.", min: 35,
      preg: "Si entra alguien armado, ¿qué es lo único que importa?",
      obj: ["Preparar la tienda para reducir el riesgo de asalto.", "Actuar durante un asalto protegiendo la vida.", "Saber qué hacer después."],
      txt: `!> **Regla de oro:** ningún dinero ni mercancía vale más que tu vida o la de otra persona. **No resistas.**

## Antes (prevención)
- **Poco efectivo** en caja; retiros parciales y caja fuerte con ranura (lecciones 4.5 y 8.7).
- **Buena visibilidad** desde la calle: vidrios sin carteles que tapen, buena luz.
- **Cámaras** visibles y letrero.
- **Rutinas variables** al abrir, cerrar y depositar.
- **Protocolo escrito** y practicado con todo el personal.
- Números de emergencia visibles: **911**.

## Durante
1. **Mantén la calma** y obedece.
2. **No hagas movimientos bruscos**; avisa antes de moverte («voy a abrir el cajón»).
3. **Entrega** lo que pidan.
4. **No mires fijamente**, pero observa detalles: estatura, ropa, voz, tatuajes, dirección en que huyen.
5. **No persigas** ni intentes detener a nadie.
6. **No actives** alarmas visibles si eso pone en riesgo a alguien.

## Después
1. Cuando sea seguro, **llama al 911**.
2. **Cierra** la tienda y no toques nada donde estuvo el asaltante.
3. **Escribe** lo que recuerdes mientras está fresco.
4. **Guarda** la grabación de las cámaras.
5. **Presenta la denuncia** ante el Ministerio Público (es necesaria para un seguro y ayuda a la policía).
6. **Atiende** a las personas: un asalto deja miedo; busca apoyo si lo necesitas.
7. **Revisa** qué cambiar en prevención.`,
      dentro: `Las cadenas capacitan a su personal con un mismo protocolo: no resistir, entregar, observar y llamar después. Por eso muchas tiendas de conveniencia anuncian que el personal no tiene acceso a la caja fuerte. La encuesta de ANPEC de 2026 señala la inseguridad como una de las principales preocupaciones de los tenderos {secundaria}.`,
      ej: { tit: "El protocolo de Doña Lupe, practicado", txt: `Doña Lupe escribe el protocolo en una hoja y lo practica con Mari y Toño una vez al mes durante 5 minutos: «calma, obedecer, avisar movimientos, entregar, observar, no perseguir, 911 después». También pega el 911 y el 089 junto a la caja.` },
      sim: "S11",
      vida: "Escribe tu protocolo de asalto en una hoja y practícalo con tu equipo esta semana.",
      err: ["Resistir o forcejear.", "Perseguir al asaltante.", "No denunciar."],
      ejer: [["Menciona cuatro acciones durante un asalto.", "Mantener la calma, obedecer, avisar antes de moverte y observar detalles sin mirar fijamente (también no perseguir)."], ["¿Qué haces después, cuando es seguro?", "Llamar al 911, cerrar, escribir lo que recuerdas, guardar el video y denunciar."]],
      quiz: qz([
        ["om", "¿Qué es lo más importante durante un asalto?", ["Proteger la vida", "Proteger el dinero", "Atrapar al asaltante", "Cuidar la mercancía"], 0, "Regla de oro.", true],
        ["vf", "Conviene avisar antes de moverte («voy a abrir el cajón»).", true, "Evita reacciones violentas.", true],
        ["vf", "Después del asalto conviene perseguir al asaltante.", false, "Nunca.", true],
        ["om", "¿A qué número llamas cuando ya es seguro?", ["911", "089 siempre primero", "Al proveedor", "A nadie"], 0, "Emergencias.", true],
        ["om", "¿Qué reduce el riesgo de asalto?", ["Poco efectivo en caja y buena visibilidad", "Más efectivo a la vista", "Carteles que tapan los vidrios", "Rutinas fijas"], 0, "Prevención."]
      ]),
      res: ["Regla de oro: no resistir; la vida primero.", "Antes: poco efectivo, visibilidad, cámaras, rutinas variables.", "Durante: calma, obedecer, avisar movimientos, observar.", "Después: 911, cerrar, anotar, guardar video, denunciar.", "Practica el protocolo con tu equipo."]
    },
    {
      id: "23-6", t: "Extorsión y cobro de piso: qué hacer y dónde denunciar", d: "No negociar solo y pedir ayuda.", min: 35,
      preg: "Te llaman diciendo que «están afuera» y que debes depositar o te harán daño. ¿Qué haces?",
      obj: ["Reconocer las formas de extorsión más comunes.", "Responder con seguridad.", "Denunciar y buscar apoyo."],
      txt: `La **extorsión** es exigir dinero o algo a cambio de no causar un daño. Puede ser **telefónica** (muchas veces desde lejos, con engaños) o **presencial** (el llamado «cobro de piso»). La encuesta de ANPEC de 2026 la menciona entre las amenazas que más afectan a los tenderos {secundaria}.

## Formas comunes
| Tipo | Señales |
|---|---|
| **Telefónica** | Dicen que «te vigilan», que tienen a un familiar o que son de un grupo criminal; presionan para depositar ya |
| **Falso funcionario** | Se presentan como inspectores o policías y piden dinero «para no clausurar» |
| **Cobro de piso** | Personas que llegan a exigir pagos periódicos con amenazas |
| **Por préstamos abusivos** | Cobranza con amenazas (lección 7.6) |

## Qué hacer ante una llamada
1. **No des información** (nombres, horarios, familiares).
2. **No negocies** ni prometas pagos.
3. **Cuelga**.
4. **Verifica** de inmediato que tus familiares estén bien llamándolos directamente.
5. **Anota** número, hora y lo que dijeron.
6. **Denuncia** al **089** (denuncia anónima) o al **911** si hay riesgo inmediato.

## Ante un falso inspector
Pide identificación y orden escrita; verifica con la dependencia; no pagues en efectivo (lección 3.3).

## Ante el cobro de piso
- **No enfrentes** a quienes amenazan.
- Busca apoyo: **911**, **089**, la fiscalía de tu estado y, donde exista, el consejo ciudadano de seguridad o las organizaciones de comerciantes.
- Habla con otros comerciantes de la zona: actuar juntos y denunciar juntos reduce el riesgo.

!> Tu seguridad y la de tu familia es primero. Denunciar es importante; hazlo por los canales oficiales y con apoyo.`,
      dentro: `Las cadenas tienen áreas de seguridad que reciben y canalizan estos casos; un comerciante independiente está más solo. Por eso las organizaciones de pequeños comerciantes y la coordinación entre vecinos son clave. Muchos estados tienen líneas y fiscalías especializadas; verifica las de tu estado {nv}.`,
      ej: { tit: "La llamada a Doña Lupe", txt: `Una voz dice que «tienen a Toño» y que deposite $20,000. Doña Lupe cuelga, llama a Toño (está en una entrega, bien), anota el número y la hora y denuncia al 089. Avisa a los comerciantes de la cuadra: dos recibieron la misma llamada. Ninguno pagó.` },
      sim: "S11",
      vida: "Pega junto a la caja: «Extorsión: no dar datos, no negociar, colgar, verificar familia, anotar, denunciar al 089 o 911». Repásalo con tu equipo.",
      err: ["Dar información por teléfono.", "Pagar sin verificar ni denunciar.", "Enfrentar solo a quienes amenazan."],
      ejer: [["Ordena qué hacer ante una llamada de extorsión.", "No dar información, no negociar, colgar, verificar a la familia, anotar datos y denunciar."], ["¿Qué número sirve para la denuncia anónima?", "El 089."]],
      quiz: qz([
        ["om", "Ante una llamada de extorsión, primero…", ["No dar información y colgar", "Depositar", "Dar el nombre de tus hijos", "Negociar el monto"], 0, "Protégete.", true],
        ["vf", "Conviene verificar llamando directamente a tu familiar.", true, "Muchas extorsiones son engaños.", true],
        ["om", "¿Dónde denuncias de forma anónima?", ["089", "Al extorsionador", "En redes sociales", "En ningún lado"], 0, "Denuncia anónima.", true],
        ["vf", "Un inspector verdadero puede pedirte dinero en efectivo para no clausurar.", false, "Las multas se pagan con recibo oficial.", true],
        ["om", "Ante el cobro de piso conviene…", ["No enfrentar, buscar apoyo y denunciar con otros comerciantes", "Enfrentarlos solo", "Pagar sin decir nada", "Publicar sus fotos"], 0, "Actuar juntos y por canales oficiales.", true]
      ]),
      res: ["La extorsión puede ser telefónica, por falsos funcionarios o cobro de piso.", "No des información ni negocies; cuelga y verifica.", "Anota los datos y denuncia al 089 o 911.", "No enfrentes solo; busca apoyo oficial y de otros comerciantes.", "Tu seguridad es primero."]
    },
    {
      id: "23-7", t: "Fraudes con transferencias falsas y billetes", d: "Engaños comunes en el cobro.", min: 30,
      preg: "Un cliente te muestra en su celular un comprobante de transferencia por $2,500. ¿Le entregas la mercancía?",
      obj: ["Reconocer fraudes comunes en el cobro.", "Verificar pagos digitales correctamente.", "Capacitar al personal para no caer."],
      txt: `## Fraudes comunes
| Fraude | Cómo funciona | Cómo evitarlo |
|---|---|---|
| **Comprobante falso** | Muestran una captura o PDF falso de una transferencia | Verifica en **tu** app o banca en línea que el dinero **llegó** |
| **Transferencia «programada» o «en proceso»** | Dicen que «ya salió» | Solo entrega con el depósito reflejado |
| **Pago con tarjeta robada** | Compras grandes de productos revendibles | Desconfía de compras atípicas; revisa identificación según las reglas de tu terminal |
| **Billete falso** | Billetes de alta denominación | Toca, mira y gira (lección 4.7) |
| **Truco del cambio** | «Te di de 500» | Billete a la vista hasta terminar (lección 4.7) |
| **Falso soporte** | Llaman «del banco» o «de la plataforma de recargas» pidiendo claves | Nunca des contraseñas ni códigos |
| **Pedido grande a domicilio** | Piden mucho, pagan con comprobante falso al recibir | Verificar antes de salir |
| **Devolución sin compra** | Traen un producto tomado del anaquel y piden el dinero | Devoluciones solo con ticket |

## Reglas para el personal
1. **Nadie entrega** mercancía pagada por transferencia sin que el dueño o encargado confirme en la cuenta.
2. Compras grandes **atípicas** (muchos cigarros, licores, tarjetas de regalo) se revisan con calma.
3. **Nadie da** contraseñas, códigos o datos por teléfono.

## Si caíste
- Reporta al banco de inmediato (si fue con tarjeta o transferencia).
- Guarda evidencias (capturas, números, videos).
- Denuncia ante el Ministerio Público.`,
      dentro: `Las cadenas tienen sistemas que validan pagos en línea antes de entregar y procedimientos para tarjetas. Los fraudes con comprobantes falsos afectan sobre todo a comercios pequeños que aceptan transferencias sin verificar. Una regla sencilla («sin depósito reflejado no hay entrega») evita la mayoría.`,
      ej: { tit: "El pedido de los $2,800", txt: `Llega un pedido por WhatsApp de cigarros y licores por $2,800 a una dirección que nadie conoce. El cliente manda un «comprobante» de transferencia. Doña Lupe revisa su banca: no hay depósito. No sale el pedido. Más tarde, otros comerciantes reportan el mismo número.` },
      sim: "S11",
      vida: "Escribe la regla «sin depósito reflejado no hay entrega» y explícala a todos los que cobran en tu tienda.",
      err: ["Entregar con una captura de pantalla.", "Dar claves por teléfono.", "Aceptar devoluciones sin ticket."],
      ejer: [["¿Cómo verificas una transferencia?", "En tu propia app o banca en línea, viendo el depósito reflejado."], ["Menciona tres fraudes comunes en el cobro.", "Comprobante falso, billete falso y truco del cambio (también falso soporte, tarjeta robada)."]],
      quiz: qz([
        ["vf", "Una captura de pantalla es prueba suficiente de una transferencia.", false, "Se falsifica fácil.", true],
        ["om", "¿Cuándo entregas un pedido pagado por transferencia?", ["Cuando el depósito aparece en tu cuenta", "Cuando el cliente dice que ya pagó", "Cuando envía una foto", "Nunca se aceptan transferencias"], 0, "Verificar.", true],
        ["om", "Alguien llama «del banco» pidiendo el código que te llegó por SMS. ¿Qué haces?", ["Lo das", "No lo das y llamas tú al número oficial", "Lo das a medias", "Lo publicas"], 1, "Es un fraude.", true],
        ["vf", "Las devoluciones solo se aceptan con ticket.", true, "Evita devoluciones de productos no comprados."],
        ["om", "Si caíste en un fraude con tarjeta, primero…", ["Reportas al banco de inmediato", "Esperas un mes", "No haces nada", "Cierras la tienda"], 0, "Hay plazos."]
      ]),
      res: ["Verifica cada transferencia en tu cuenta.", "Sin depósito reflejado no hay entrega.", "Revisa billetes y evita el truco del cambio.", "Nunca des claves por teléfono.", "Si caes, reporta al banco y denuncia."]
    },
    {
      id: "23-8", t: "Seguro para el negocio", d: "Qué cubre, qué no y cómo elegirlo.", min: 30,
      preg: "Si se incendia tu tienda mañana, ¿con qué dinero vuelves a abrir?",
      obj: ["Conocer coberturas comunes de un seguro para negocio.", "Leer exclusiones y condiciones.", "Decidir la suma asegurada."],
      txt: `## Coberturas comunes de un paquete para comercio
| Cobertura | Qué protege |
|---|---|
| **Incendio y riesgos** | Edificio (si es tuyo), mobiliario, equipo, mercancía |
| **Robo con violencia** | Mercancía y equipo robados con violencia; a veces efectivo en caja fuerte |
| **Dinero y valores** | Efectivo en caja fuerte o en tránsito al banco, con límites |
| **Responsabilidad civil** | Daños a terceros (un cliente que se resbala) |
| **Rotura de cristales** | Vidrios y aparadores |
| **Equipo electrónico** | Punto de venta, refrigeradores, según la póliza |
| **Pérdida de ingresos** | Ventas que dejas de tener por un siniestro cubierto |

## Lo que suele NO cubrir
- Robo **sin violencia** (robo hormiga).
- Faltantes de inventario sin explicación.
- Daños por falta de mantenimiento.
- Efectivo fuera de caja fuerte o arriba del límite.

Lee las **exclusiones** y las **condiciones** (por ejemplo, tener caja fuerte, alarma o denuncia).

## Cómo elegir
1. Haz tu **inventario valorizado** y la lista de equipo con su valor (lecciones 7.7 y 13.2).
2. Pide **dos o tres cotizaciones** a aseguradoras o agentes registrados.
3. Compara coberturas, **deducibles** (lo que pagas tú en cada siniestro), límites y prima.
4. Pregunta qué documentos piden para reclamar (facturas, denuncia, inventario).

## Si ocurre un siniestro
Reporta a la aseguradora en el plazo que marca la póliza, presenta denuncia si aplica y guarda evidencias.`,
      dentro: `Las cadenas tienen programas de seguros para todas sus tiendas y equipos, y protocolos para reclamar. Una tiendita puede contratar un «paquete PyME» de comercio a un costo accesible. La diferencia entre cerrar o reabrir después de un incendio puede ser una póliza.`,
      ej: { tit: "La póliza de Doña Lupe", txt: `Valor de mercancía: $78,000; equipo: $62,000; efectivo máximo en caja fuerte: $10,000. Compara tres cotizaciones y elige una con incendio, robo con violencia, dinero en caja fuerte hasta $15,000 y responsabilidad civil, con prima anual aproximada de algunos miles de pesos (varía según aseguradora y zona) {nv}. Requisito: caja fuerte anclada y denuncia en caso de robo.` },
      vida: "Calcula el valor de tu mercancía y equipo y pide al menos dos cotizaciones de seguro para comercio.",
      err: ["Asegurar por menos de lo que vale tu mercancía.", "No leer exclusiones.", "No guardar facturas e inventario para reclamar."],
      ejer: [["Menciona tres coberturas de un seguro para comercio.", "Incendio, robo con violencia y responsabilidad civil (también dinero y valores, cristales, equipo)."], ["¿Qué es el deducible?", "Lo que pagas tú en cada siniestro antes de que pague la aseguradora."]],
      quiz: qz([
        ["vf", "Los seguros para comercio suelen cubrir el robo hormiga sin violencia.", false, "Normalmente no."],
        ["om", "¿Qué documentos ayudan a reclamar un seguro?", ["Facturas, inventario y denuncia", "El ticket del cine", "Nada", "La lista de precios"], 0, "Evidencia."],
        ["om", "El deducible es…", ["Lo que pagas tú en cada siniestro", "Un descuento", "Un impuesto", "La prima"], 0, "Parte del costo del siniestro."],
        ["vf", "Conviene comparar varias cotizaciones de seguro.", true, "Coberturas, deducibles y prima."],
        ["om", "La responsabilidad civil cubre…", ["Daños a terceros", "Tu sueldo", "El IVA", "La merma"], 0, "Por ejemplo, un cliente lesionado."]
      ]),
      res: ["Un paquete para comercio cubre incendio, robo con violencia, dinero y responsabilidad civil.", "Revisa exclusiones y condiciones.", "Asegura el valor real de mercancía y equipo.", "Compara cotizaciones y deducibles.", "Guarda facturas e inventario para reclamar."]
    }
  ]
});
