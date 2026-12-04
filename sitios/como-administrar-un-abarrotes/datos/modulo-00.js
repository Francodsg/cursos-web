// M0. Cómo usar el curso
registrarModulo({
  id: "m0", n: 0, nivel: 0, titulo: "Cómo usar el curso", quizMin: 15, quizN: 15,
  objetivo: "Conocer la estructura del curso, la tienda ficticia que nos acompaña, las rutas de aprendizaje y cómo leer los datos reales con su fuente y su estado.",
  clave: "bienvenida rutas diagnostico doña lupe como usar el curso etiquetas oficial secundaria no verificado",
  actividades: ["Haz el [quiz diagnóstico](#/quiz/m0) para saber por dónde empezar.", "Anota en un cuaderno los tres problemas que más te preocupan de tu tienda (o de la tienda que quieres abrir). Al final del curso vuelve a leerlos."],
  sims: ["S1"], herr: [],
  evaluacion: "Quiz diagnóstico de 15 preguntas, sin calificación: solo te recomienda una ruta.",
  extra: qz([
    ["om", "¿Qué es el «arqueo de caja»?", ["Contar el dinero de la caja y compararlo con lo que debería haber", "Pintar la caja registradora", "Pedir mercancía al proveedor", "Pagar impuestos"], 0, "Se estudia en el módulo M4."],
    ["om", "Si compras un refresco en $15 y lo vendes en $20, ¿cuál es tu margen sobre el precio?", ["25 %", "20 %", "33 %", "5 %"], 0, "Margen = 5 ÷ 20 = 25 %. Se estudia en M17."],
    ["vf", "En el RESICO de personas físicas se pueden restar los gastos de la tienda para pagar menos ISR.", false, "En RESICO el ISR se paga sobre lo cobrado, sin deducciones (M9 y M11)."],
    ["om", "¿Qué significa PEPS?", ["Primeras entradas, primeras salidas", "Precio estándar por servicio", "Pago en efectivo por semana", "Productos en promoción semanal"], 0, "Es la regla para vender primero lo que llegó primero (M14)."],
    ["vf", "OXXO vende franquicias a cualquier persona que pague una cuota inicial.", false, "OXXO no vende franquicias: la mayoría de sus tiendas las opera un comisionista con contrato de comisión mercantil (M26)."],
    ["om", "¿Qué es la merma?", ["Mercancía que se pierde por caducidad, daño, robo o errores", "Un tipo de proveedor", "Un impuesto", "Una promoción"], 0, "Se estudia en M16."],
    ["vf", "Una tienda puede cobrarle al cliente una comisión extra por pagar con tarjeta.", false, "Profeco señala que no: el precio exhibido es el que se cobra (M8)."],
    ["om", "¿Para qué sirve el punto de reorden?", ["Para saber cuándo pedir mercancía", "Para acomodar los anaqueles", "Para calcular el aguinaldo", "Para facturar"], 0, "Es la existencia en la que debes hacer el pedido (M15)."]
  ]),
  lecciones: [
    {
      id: "0-1", e: true, t: "Bienvenida y la historia de Doña Lupe", d: "Qué vas a aprender y la tienda ficticia que nos acompaña.", min: 20,
      preg: "¿Por qué hay tiendas que venden mucho y aun así cierran, y tienditas pequeñas que duran cuarenta años?",
      obj: ["Conocer qué incluye el curso y cómo está organizado.", "Conocer a «Abarrotes Doña Lupe», la tienda ficticia del curso.", "Identificar las cuatro áreas que hay que administrar en cualquier tienda: dinero, mercancía, personas y clientes."],
      txt: `Administrar una tienda no es solo «vender cosas». Es cuidar cuatro cosas al mismo tiempo, todos los días:

| Área | Qué hay que cuidar | Dónde se estudia |
|---|---|---|
| **El dinero** | Que la caja cuadre, que alcance el efectivo, que la tienda gane y que se paguen los impuestos | Niveles 2 y 3 |
| **La mercancía** | Comprar bien, que no falte lo que más se vende, que no se caduque ni se pierda | Nivel 4 |
| **Los clientes** | Precios correctos, buen surtido, tienda limpia y bien acomodada, buen trato | Nivel 5 |
| **Las personas** | Contratar, capacitar, pagar conforme a la ley y cuidar la seguridad de todos | Nivel 6 |

Después, en el Nivel 7, verás cómo hacen todo esto las cadenas grandes (OXXO, 7-Eleven, Circle K, Soriana, Chedraui, Costco) y cómo funcionan sus modelos de franquicia o de comisionista. En el Nivel 8 juntas todo en un plan para tu propia tienda.

## Conoce a Doña Lupe
**Guadalupe Hernández**, «Doña Lupe», abrió hace tres años una tiendita en la cochera de su casa, en una colonia de una ciudad mediana de México. Vende refrescos, botanas, pan, leche, huevo, tortillas, abarrotes básicos, artículos de limpieza y recargas. Atiende ella, a veces su hijo **Toño**, y sus ventas van bien… pero:

- Al final del mes **no sabe cuánto ganó**: el dinero de la tienda y el de la casa están en la misma bolsa.
- Le **faltan** productos que piden mucho y le **sobran** otros que se caducan.
- No sabe si le conviene **facturar** ni qué es el **RESICO**.
- Un vendedor le ofreció «una franquicia» y no sabe si es buena idea.

!!dia lupe

A lo largo del curso, Doña Lupe ordena su caja, separa sus cuentas, se da de alta en el SAT, controla su inventario, fija bien sus precios, contrata a su primera empleada, convierte la tiendita en **minisúper** y abre una **segunda sucursal**. Todo lo que le pasa a ella es **ficticio**, pero son situaciones reales que viven miles de tenderos.

## Cómo es cada lección
1. **Situación** y pregunta inicial.
2. **Objetivos**.
3. **Explicación** con tablas y fórmulas.
4. **Así lo hacen las cadenas**: ejemplos de empresas reales con su fuente.
5. **Ejemplo resuelto** con números.
6. **Practica aquí**: un simulador o una calculadora.
7. **En tu tiendita**: cómo aplicarlo con poco dinero, papel y lápiz.
8. **Errores frecuentes**, **actividad** con solución, **mini-quiz** de 5 preguntas y **resumen**.

+> Una lección queda completada cuando llegas al final y respondes su mini-quiz.`,
      dentro: `Las cadenas grandes administran exactamente las mismas cuatro áreas, pero con sistemas y personas dedicadas a cada una. OXXO, por ejemplo, tiene **24,297 tiendas en México** al cierre de 2025 {oficial} ([FEMSA, Informe Anual 2025](https://www.femsa.com/en/press-room/press-release/femsa-presents-2025-integrated-annual-report-and-reaffirms-focus-on-profitability-discipline-and-sustainable-growth/)), y cada una tiene un «líder de tienda» que hace arqueos, recibe mercancía y acomoda anaqueles con reglas iguales en todo el país. La diferencia con una tiendita no es lo que se hace, sino **qué tan ordenado y medido** está.`,
      ej: { tit: "Las cuatro áreas en un día de Doña Lupe", txt: `| Hora | Lo que pasa | Área |
|---|---|---|
| 7:00 | Abre la cortina y cuenta el fondo de caja | Dinero |
| 8:30 | Llega el repartidor del pan; revisa piezas y fechas | Mercancía |
| 12:00 | Un cliente se queja de que el precio del anaquel no coincide con el de la caja | Clientes |
| 16:00 | Toño cubre el turno de la tarde | Personas |
| 21:00 | Corte de caja y lista de faltantes | Dinero y mercancía |` },
      sim: "S1",
      vida: "Si ya tienes tienda, anota hoy las cuatro áreas en una hoja y pon una calificación del 1 al 5 a cada una. Esa hoja es tu punto de partida.",
      err: ["Pensar que si «hay movimiento» la tienda gana dinero: se puede vender mucho y perder.", "Querer arreglar todo al mismo tiempo: empieza por la caja y el control del dinero.", "Copiar a las cadenas sin adaptar: lo que sirve en OXXO no siempre sirve en una tienda de colonia."],
      ejer: [["¿Cuáles son las cuatro áreas que hay que administrar en una tienda?", "El dinero, la mercancía, los clientes y las personas."], ["Doña Lupe no sabe cuánto ganó el mes pasado. ¿Cuál es la causa principal según la lección?", "Que mezcla el dinero de la tienda con el de la casa, así que no puede separar ingresos, gastos y ganancia."]],
      quiz: qz([
        ["om", "¿Cuál NO es una de las cuatro áreas que administra una tienda?", ["El dinero", "La mercancía", "Los clientes", "El clima"], 3, "Las cuatro áreas son dinero, mercancía, clientes y personas."],
        ["vf", "Abarrotes Doña Lupe es una tienda real.", false, "Es una tienda ficticia que acompaña el curso."],
        ["om", "¿En qué nivel se estudian los impuestos?", ["Nivel 1", "Nivel 3", "Nivel 6", "Nivel 8"], 1, "El Nivel 3 trata el SAT, el RESICO, las facturas, el IVA y el IEPS."],
        ["vf", "Se puede vender mucho y aun así perder dinero.", true, "Si el margen es bajo o los gastos son altos, las ventas no alcanzan."],
        ["om", "¿Qué sección de cada lección muestra ejemplos de empresas reales?", ["En tu tiendita", "Así lo hacen las cadenas", "Errores frecuentes", "Resumen"], 1, "«Así lo hacen las cadenas» usa empresas reales con su fuente."]
      ]),
      res: ["Administrar una tienda es cuidar dinero, mercancía, clientes y personas.", "Doña Lupe es una tienda ficticia que crece a lo largo del curso.", "Las cadenas hacen lo mismo que una tiendita, pero medido y ordenado.", "Cada lección tiene explicación, ejemplo, práctica, actividad y mini-quiz.", "Vender mucho no garantiza ganar dinero."]
    },
    {
      id: "0-2", t: "Rutas de aprendizaje", d: "Completa, exprés, «tengo tienda», «quiero una franquicia», «súper o mercado» e impuestos.", min: 15,
      preg: "Si mañana tienes que arreglar tu tienda, ¿por dónde empiezas?",
      obj: ["Elegir la ruta de aprendizaje adecuada.", "Saber qué lecciones son esenciales (★).", "Planear un horario de estudio realista."],
      txt: `El curso tiene **32 módulos**, pero no tienes que estudiarlos en orden. Elige una ruta en el [mapa del curso](#/curso):

| Ruta | Para quién | Módulos |
|---|---|---|
| **Completa** | Quien quiere dominar todo | M0 a M31 |
| **Exprés** | Quien tiene poco tiempo | Solo lecciones ★ y los quizzes |
| **Tengo una tiendita** | Quien ya atiende una tienda | Caja, cuentas, inventario, precios, personal y seguridad |
| **Quiero una franquicia o ser comisionista** | Quien evalúa OXXO, 7-Eleven, Circle K u otra marca | Tipos de tienda, números básicos, impuestos y franquicias |
| **Súper o mercado** | Quien administra un súper o un puesto de mercado | Compras, inventario, merma, precios, acomodo y cadenas |
| **En regla con el SAT** | Quien quiere formalizarse | Trámites, régimen fiscal, facturas, IVA e IEPS |

## Cuánto tiempo
Cada lección dura entre 15 y 45 minutos. Si estudias **30 minutos al día**, la ruta exprés te toma unas semanas y la completa unos meses. Más importante que la velocidad es **aplicar** cada lección en tu tienda antes de seguir.

## Modo libre
Puedes abrir cualquier lección en cualquier momento. El progreso se guarda en tu navegador; si cambias de teléfono, usa **Exportar progreso** en [Mi progreso](#/progreso).

?> Si ya tienes tienda y hay un problema urgente (te falta dinero, te roban, te llegó una carta del SAT), ve directo a ese módulo: el curso está pensado para consultarse.`,
      ej: { tit: "El plan de estudio de Doña Lupe", txt: `Doña Lupe elige la ruta **Tengo una tiendita** y estudia 30 minutos después del corte de caja:
- Semana 1–2: caja y arqueo (M4) y flujo de efectivo (M5).
- Semana 3–4: inventario (M13) y merma (M16).
- Semana 5: precios (M17).
Después vuelve a los impuestos (M9–M11) antes de darse de alta en el RESICO.` },
      dentro: `Las cadenas también tienen «rutas»: un nuevo líder de tienda de una cadena de conveniencia no aprende todo a la vez. Primero domina la caja y la apertura, luego el pedido y el inventario, y al final los indicadores de la tienda. Ese orden es el mismo que sigue la ruta exprés de este curso: lo urgente primero (el dinero), lo importante después (la mercancía y los números).`,
      vida: "Pega en la pared de la trastienda una hoja con tu ruta y marca cada módulo que termines.",
      err: ["Saltarse la parte de dinero: casi todos los problemas de una tienda terminan ahí.", "Estudiar sin aplicar: cada lección tiene una actividad para hacer en tu tienda."],
      ejer: [["Tienes una tiendita y te preocupa que te falte efectivo cada quincena. ¿Qué módulos estudias primero?", "M4 (caja y arqueo), M5 (flujo de efectivo) y M7 (capital de trabajo, crédito y fiado)."]],
      quiz: qz([
        ["om", "¿Qué ruta conviene a quien evalúa ser comisionista de OXXO?", ["Súper o mercado", "Quiero una franquicia o ser comisionista", "En regla con el SAT", "Ninguna"], 1, "Esa ruta incluye los módulos de franquicias y comparación de modelos."],
        ["vf", "La ruta exprés incluye solo las lecciones marcadas con ★.", true, "Más los quizzes de módulo."],
        ["vf", "El progreso se guarda en un servidor del curso.", false, "Se guarda solo en tu navegador; puedes exportarlo."],
        ["om", "¿Qué conviene hacer después de cada lección?", ["Nada", "Aplicar la actividad en la tienda", "Saltar al examen final", "Borrar el progreso"], 1, "Aplicar es lo que cambia los resultados."],
        ["vf", "Se pueden estudiar los módulos en cualquier orden.", true, "Existe el modo libre."]
      ]),
      res: ["Hay seis rutas: completa, exprés, tiendita, franquicia, súper o mercado y SAT.", "Las lecciones ★ son las esenciales.", "Media hora diaria es suficiente si aplicas lo aprendido.", "Ante un problema urgente, ve directo al módulo que lo trata.", "Exporta tu progreso si cambias de aparato."]
    },
    {
      id: "0-3", t: "Diagnóstico de tu tienda", d: "Una autoevaluación de 20 puntos para saber dónde estás.", min: 25,
      preg: "Del 1 al 10, ¿qué tan bien administrada está tu tienda? ¿En qué te basas para decirlo?",
      obj: ["Evaluar tu tienda en 20 puntos concretos.", "Identificar las tres áreas más débiles.", "Fijar una meta medible para los próximos 90 días."],
      txt: `Un diagnóstico honesto ahorra meses. Marca **sí** o **no** en cada punto (si aún no tienes tienda, úsalo como lista de lo que tendrás que hacer):

### Dinero
1. Separo el dinero de la tienda del de la casa.
2. Hago corte y arqueo de caja todos los días.
3. Sé cuánto vendí el mes pasado.
4. Sé cuánto gané (utilidad) el mes pasado.
5. Tengo un sueldo fijo como dueño o dueña.

### Impuestos y trámites
6. Estoy dado de alta en el SAT en el régimen correcto.
7. Presento mis declaraciones a tiempo.
8. Tengo licencia o aviso de funcionamiento y lo que pide Protección Civil.

### Mercancía
9. Sé cuáles son mis 20 productos más vendidos.
10. Rara vez me faltan esos productos.
11. Aplico PEPS: vendo primero lo que llegó primero.
12. Mido la merma (lo que se pierde).
13. Comparo precios de al menos dos proveedores.

### Clientes
14. Todos los productos tienen el precio visible.
15. Conozco el precio de la competencia en mis productos principales.
16. La tienda está limpia, iluminada y ordenada por categorías.

### Personas y seguridad
17. Si tengo empleados, están dados de alta en el IMSS.
18. Tengo reglas claras para la caja (quién cobra, quién retira dinero).
19. Sé qué hacer en caso de asalto o extorsión.
20. Tengo extintor y botiquín.

## Cómo leer el resultado
| «Sí» | Situación | Qué hacer |
|---|---|---|
| 16–20 | Tienda bien administrada | Ruta completa para crecer |
| 10–15 | Base aceptable con huecos | Ruta «Tengo una tiendita» |
| 0–9 | Riesgo alto | Empieza ya por M4, M5 y M13 |

## Una meta para 90 días
Elige **un** número que quieras mejorar y escríbelo así: «En 90 días quiero que mi caja cuadre al menos 25 de 30 días» o «quiero bajar mi merma de pan a la mitad». Una meta concreta se puede medir; «quiero que me vaya mejor», no.`,
      ej: { tit: "El diagnóstico de Doña Lupe", txt: `Doña Lupe obtuvo **9 «sí»**: hace corte de caja, tiene precios visibles y conoce a la competencia, pero no separa su dinero, no sabe su utilidad, no está en el SAT y no mide la merma. Su meta a 90 días: **«separar el dinero de la tienda y saber mi utilidad de cada mes»**.` },
      sim: "S1",
      dentro: `Las cadenas evalúan cada tienda con listas de verificación periódicas: limpieza, exhibición, faltantes, temperatura de refrigeradores y cuadre de caja. Un supervisor visita la tienda, califica cada punto y deja tareas. Tu diagnóstico de 20 puntos es la versión casera de esa auditoría: la clave no es la calificación del primer día, sino repetirla y ver que mejora.`,
      vida: "Haz el diagnóstico hoy, guarda la hoja y repítelo cuando termines el curso. Comparar los dos resultados es la mejor prueba de lo que aprendiste.",
      err: ["Contestar como «debería ser» y no como es: el diagnóstico solo sirve si es honesto.", "Elegir muchas metas a la vez.", "Poner metas que no se pueden medir."],
      ejer: [["Escribe una meta medible para la merma.", "Por ejemplo: «Bajar la merma de pan y lácteos de $1,200 a $600 al mes en 90 días»."], ["Una tienda obtuvo 12 «sí». ¿Qué ruta le recomienda la lección?", "La ruta «Tengo una tiendita»."]],
      quiz: qz([
        ["vf", "Un diagnóstico sirve más si se contesta como «debería ser» la tienda.", false, "Debe contestarse con honestidad, como está hoy."],
        ["om", "¿Cuál es una meta medible?", ["Que me vaya mejor", "Vender más", "Que la caja cuadre 25 de 30 días", "Tener buena suerte"], 2, "Tiene número y plazo."],
        ["om", "Con 0 a 9 «sí», ¿por dónde conviene empezar?", ["Franquicias", "Caja, flujo de efectivo e inventario", "Redes sociales", "Segunda sucursal"], 1, "M4, M5 y M13 atacan los riesgos más grandes."],
        ["vf", "Tener un sueldo fijo como dueño es parte de una buena administración.", true, "Si no, la utilidad real de la tienda se confunde con el gasto de la casa."],
        ["om", "¿Cada cuánto conviene repetir el diagnóstico?", ["Nunca", "Al terminar el curso o cada 90 días", "Cada hora", "Solo si cierras"], 1, "Así mides tu avance."]
      ]),
      res: ["El diagnóstico tiene 20 puntos en cinco áreas.", "Contéstalo con honestidad.", "Según tus «sí», elige una ruta.", "Fija una sola meta medible a 90 días.", "Repite el diagnóstico al final para medir tu avance."]
    },
    {
      id: "0-4", t: "Cómo leer los datos reales y sus etiquetas", d: "Fuentes oficiales, secundarias y datos no verificados.", min: 20,
      preg: "Leíste en redes que «poner un OXXO cuesta 2 millones». ¿Cómo sabes si es cierto?",
      obj: ["Distinguir una fuente oficial de una secundaria.", "Entender las etiquetas de estado de los datos del curso.", "Verificar una cifra antes de tomar una decisión."],
      txt: `En este curso hay muchas cifras reales: número de tiendas de OXXO, tasas del RESICO, salario mínimo, cuotas del IEPS, membresía de Costco. Cada una lleva su **fuente**, su **fecha** y una **etiqueta**:

| Etiqueta | Significa | Ejemplos de fuente |
|---|---|---|
| {oficial} | Viene del gobierno, de la ley o del informe de la propia empresa | DOF, SAT, Conasami, INEGI, informe anual de FEMSA, reporte de Soriana a la Bolsa |
| {secundaria} | Viene de prensa o de una firma especializada que cita a otros | Expansión, El Financiero, IDC, despachos contables |
| {nv} | No se pudo confirmar; se muestra solo como referencia | Notas sin fecha, blogs, foros, cifras contradictorias |

## Reglas para verificar una cifra
1. **¿Quién lo dice?** El SAT sobre impuestos o FEMSA sobre OXXO valen más que un video en redes.
2. **¿De cuándo es?** Una tasa de 2022 puede ya no aplicar en 2026.
3. **¿Coincide con otras fuentes?** Si dos notas dicen cosas distintas, el dato se marca {nv}.
4. **¿Te lo dice alguien que te quiere vender algo?** Un vendedor de franquicias o de software tiene interés en que creas sus números.

## Ejemplo: «poner un OXXO cuesta 2 millones»
Las fuentes oficiales de FEMSA dicen otra cosa: OXXO **no vende franquicias** y para ser líder de tienda (comisionista) **no se pide inversión monetaria** {oficial}. Es decir, la frase de las redes es falsa o confunde a OXXO con 7-Eleven, que sí es franquicia. Lo verás en la lección [26.1](#/leccion/26-1).

## Dónde están todos los datos
La página [Datos que debes verificar](#/datos) reúne todas las cifras del curso con su estado. La fecha de revisión del curso es **diciembre de 2026**; algunos datos ya tienen cambios publicados para 2027 ([Qué cambia en 2027](#/cambios-2027)).`,
      ej: { tit: "Dos fuentes sobre el salario mínimo", txt: `| Fuente | Dice | Etiqueta |
|---|---|---|
| Resolución de la Conasami (citada por EY) | $315.04 diarios en 2026; $440.87 en la frontera norte | {oficial} |
| Un video en redes | «El mínimo ya es de 350 pesos» | Falso: no coincide con la fuente oficial |` },
      dentro: `Las empresas que cotizan en bolsa, como FEMSA (dueña de OXXO) o Walmart de México, publican informes anuales auditados: por eso sus cifras de tiendas y ventas se marcan como oficiales. En cambio, lo que se dice de inversiones para abrir una franquicia suele venir de notas de prensa o de la propia marca en ferias, y puede cambiar cada año; por eso en este curso esas cifras llevan la etiqueta de secundaria o de no verificado.`,
      vida: "Antes de firmar un contrato, contratar un software o cambiarte de régimen fiscal, pide el dato por escrito y búscalo en la fuente oficial: sat.gob.mx, imss.gob.mx, dof.gob.mx o el informe de la empresa.",
      err: ["Creer una cifra porque la repite mucha gente.", "Usar datos viejos para decidir hoy.", "Confiar ciegamente en los números de quien te quiere vender algo."],
      ejer: [["Un blog dice que el margen promedio de los refrescos en una tiendita es de 45 %. ¿Qué etiqueta le pondrías?", "{nv}: es un blog comercial, otras fuentes dan rangos distintos y no hay fuente oficial. Lo correcto es calcular tu propio margen con tus costos."]],
      quiz: qz([
        ["om", "¿Cuál es una fuente oficial?", ["Un video viral", "El Diario Oficial de la Federación (DOF)", "Un foro de internet", "Un vendedor"], 1, "El DOF publica las leyes y reformas."],
        ["vf", "Si dos fuentes dan cifras contradictorias, el dato se marca como no verificado.", true, "Hasta confirmarlo en una fuente oficial."],
        ["om", "¿Qué dice FEMSA sobre abrir un OXXO?", ["Que la franquicia cuesta 2 millones", "Que no vende franquicias y el líder de tienda no hace inversión monetaria", "Que solo abre tiendas en EE. UU.", "Nada"], 1, "Es un modelo de comisión mercantil, no de franquicia."],
        ["vf", "Una cifra de 2019 siempre sigue siendo válida en 2026.", false, "Hay que revisar la fecha."],
        ["om", "¿Qué etiqueta lleva una nota de prensa que cita a una empresa?", ["Oficial", "Secundaria", "No verificado", "Ninguna"], 1, "La prensa es fuente secundaria."]
      ]),
      res: ["Cada dato real del curso tiene fuente, fecha y etiqueta.", "Oficial: gobierno, ley o informe de la empresa.", "Secundaria: prensa o firmas especializadas.", "No verificado: solo referencia.", "Verifica antes de decidir, sobre todo si te quieren vender algo."]
    }
  ]
});
