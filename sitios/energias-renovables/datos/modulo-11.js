// M11. Instalación, trámites con CFE, seguridad y mantenimiento
registrarModulo({
  id: "m11", n: 11, nivel: 5, titulo: "Instalación, trámites con CFE, seguridad y mantenimiento", quizMin: 30, quizN: 20, minEsperado: 410, criticas: true,
  vig: "el marco legal (Ley del Sector Eléctrico de 2025 y sus reglas), los requisitos de CFE, los esquemas de contraprestación y las normas cambian; verifica en CFE, CNE y el DOF",
  objetivo: "Conocer el marco de la generación distribuida en México, los esquemas de contraprestación y el trámite de interconexión con CFE, supervisar una instalación profesional, aplicar las reglas de seguridad y mantener el sistema.",
  clave: "generacion distribuida interconexion cfe contrato medicion neta facturacion neta venta total tramite nom-001-sede uvie seguridad mantenimiento limpieza fallas garantias granizo huracan",
  actividades: ["Preparar la lista de documentos para tu trámite de interconexión (lección 11.3).", "Preparar la lista de supervisión de la instalación (lección 11.6).", "Hacer un calendario de mantenimiento para tu sistema (lección 11.8)."],
  ejemplos: ["En medición neta: si en el bimestre recibes 420 kWh y entregas 380, se facturan 40 kWh.", "Una cadena de 10 paneles puede tener más de 500 V de CD en una mañana fría: solo personal capacitado la toca."],
  sims: ["S12"], calcs: ["C6", "C8"], gen: ["produccion"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min). Incluye **preguntas críticas de seguridad que deben acertarse todas** para aprobar, además del 70 % general.",
  extra: [
    { t: "om", p: "Durante un apagón, el inversor de un sistema interconectado sin baterías…", o: ["Se desconecta para no energizar la red", "Sigue mandando energía a la red", "Explota", "Cambia a CD"], c: 0, e: "Protección anti-isla: protege a los trabajadores de CFE.", lec: "11-7", crit: true },
    { t: "vf", p: "Puedes limpiar los paneles con una manguera a presión desde el techo mojado sin protección.", c: false, e: "Riesgo de caída y de dañar los paneles; limpia desde el suelo o con personal con equipo de seguridad.", lec: "11-8", crit: true },
    { t: "om", p: "Si ves un cable del lado de CD con el aislamiento quemado, lo correcto es…", o: ["No tocarlo y llamar al instalador", "Repararlo con cinta tú mismo", "Desconectarlo con las manos", "Mojarlo"], c: 0, e: "Puede tener cientos de voltios.", lec: "11-9", crit: true },
    { t: "om", p: "¿Quién debe hacer las conexiones eléctricas de un sistema solar?", o: ["Un instalador calificado", "Cualquier familiar con pinzas", "El vecino", "Nadie, se conectan solas"], c: 0, e: "Implica cientos de voltios y conexión a la red.", lec: "11-6", crit: true }
  ],
  lecciones: [
    {
      id: "11-1", t: "Generación distribuida en México", d: "Qué es y su marco legal vigente (LSE 2025, CNE); límite exento de permiso, a verificar.", min: 40, e: true,
      preg: "¿Necesitas un permiso especial del gobierno para poner paneles en tu casa y conectarlos a la red?",
      obj: ["Explicar qué es la generación distribuida y cómo se regula en México.", "Identificar las instituciones y documentos oficiales que hay que consultar."],
      txt: `> ⚠ Esta lección describe el marco general vigente según la revisión del curso ({{FECHA}}). Las leyes y reglas cambian: **verifica siempre en el DOF, la CNE y CFE**.

## Qué es la generación distribuida
La **generación distribuida** es la producción de electricidad **cerca de donde se consume**, con centrales pequeñas conectadas a las redes de **distribución** (las de media y baja tensión que llegan a casas y negocios), por ejemplo los paneles en techos. Es lo contrario de la generación **centralizada**, en grandes centrales lejanas.

## Un poco de historia en México
- **2007:** la entonces CRE publica el primer contrato de interconexión para **pequeña escala** con medición neta.
- **2013–2014:** la reforma energética crea el concepto legal de **generación distribuida** para centrales de menos de **0,5 MW** (500 kW), que no requerían permiso de generación, solo un **contrato de interconexión**.
- **2017:** la CRE publica las disposiciones administrativas de generación distribuida, con los tres esquemas de contraprestación (lección 11.2).
- **2025:** se publica la nueva **Ley del Sector Eléctrico**, la **Comisión Nacional de Energía (CNE)** sustituye a la CRE y se actualizan las reglas. La reforma **modificó el límite** de la generación distribuida exenta de permiso (antes 0,5 MW): **confirma la cifra vigente** en el DOF y en la CNE.

## Lo esencial para una casa
Para un sistema residencial típico (2 a 10 kW):
1. **No necesitas un permiso de generación**, porque está muy por debajo del límite.
2. **Sí necesitas un contrato de interconexión** con el suministrador (CFE Suministrador de Servicios Básicos) y que CFE instale un **medidor bidireccional**.
3. La instalación debe cumplir las **normas técnicas** (NOM-001-SEDE y las especificaciones de CFE).
4. Debes elegir un **esquema de contraprestación** (normalmente medición neta).

Respuesta a la pregunta: no necesitas un permiso de generación, pero **sí** un contrato de interconexión con CFE.

## Las instituciones
| Institución | Papel |
|---|---|
| **SENER** | Política energética y planeación |
| **CNE** (antes CRE) | Regula: reglas de generación distribuida, modelos de contrato, disposiciones técnicas |
| **CFE Distribución** | Revisa que la red pueda recibir tu sistema e instala o cambia el medidor |
| **CFE Suministrador de Servicios Básicos** | Firma el contrato y factura tu energía |
| **CENACE** | Opera el sistema eléctrico nacional |
| **DOF** | Publica las leyes, reglamentos y normas vigentes |

## Por qué importa conectarse legalmente
Conectar paneles a la red **sin contrato** puede hacer que el medidor viejo registre mal (o incluso cobre la energía que entregas), te expone a sanciones y, sobre todo, puede ser **peligroso** si el inversor no cumple las normas de protección. Hazlo siempre con un instalador y con el trámite completo.

## La generación distribuida colectiva
La regulación también contempla esquemas en los que **varios usuarios** comparten un sistema (por ejemplo, en un condominio o una plaza). Revisa las reglas vigentes si te interesa.`,
      idea: "La generación distribuida es producir electricidad cerca del consumo, como los paneles en techos. Una casa no necesita permiso de generación, pero sí un contrato de interconexión con CFE, un medidor bidireccional y cumplir las normas. La reforma de 2025 creó la CNE y modificó el límite exento: verifica la cifra vigente.",
      mx: "Consulta en la página de CFE la sección de generación distribuida y, en el DOF, la Ley del Sector Eléctrico vigente y las disposiciones de la CNE. Anota la fecha de los documentos que consultes.",
      vida: "Busca en la página de CFE la sección de interconexión de generación distribuida y en el DOF la Ley del Sector Eléctrico vigente. Anota: el límite actual de generación distribuida exenta de permiso, la fecha del documento y quién firma el contrato.",
      err: ["Conectar paneles a la red sin contrato de interconexión.", "Confiar en límites o reglas de un video o artículo viejo.", "Pensar que una casa necesita un permiso de generación como una central grande."],
      ejer: [["¿Qué es la generación distribuida?", "La generación de electricidad cerca de donde se consume, conectada a la red de distribución."], ["¿Qué necesita una casa para conectar sus paneles a la red?", "Un contrato de interconexión con CFE y un medidor bidireccional, cumpliendo las normas."], ["¿Qué institución sustituyó a la CRE en 2025?", "La Comisión Nacional de Energía (CNE)."]],
      quiz: [
        { t: "om", p: "Para conectar paneles de una casa a la red se necesita…", o: ["Un contrato de interconexión con CFE", "Un permiso de generación de una central grande", "Nada", "Un permiso del SAT"], c: 0, e: "Y un medidor bidireccional." },
        { t: "vf", p: "Antes de la reforma de 2025, el límite de la generación distribuida exenta de permiso era de 0,5 MW.", c: true, e: "La reforma lo modificó: verifica la cifra vigente." },
        { t: "om", p: "¿Dónde se publican las leyes y normas vigentes?", o: ["En el Diario Oficial de la Federación", "En redes sociales", "En el recibo", "En la ficha del panel"], c: 0, e: "El DOF publica las leyes y normas vigentes." },
        { t: "om", p: "¿Quién factura tu energía después de la interconexión?", o: ["CFE Suministrador de Servicios Básicos", "La CONUEE", "El instalador", "El SAT"], c: 0, e: "Es el suministrador." },
        { t: "om", p: "Conectar paneles a la red sin contrato…", o: ["Puede ser peligroso y causar problemas con el medidor", "Es lo recomendado", "Baja el IVA", "No tiene efecto"], c: 0, e: "Hazlo siempre con el trámite completo." }
      ],
      res: ["La generación distribuida produce cerca del consumo.", "Una casa no necesita permiso de generación.", "Sí necesita contrato de interconexión y medidor bidireccional.", "La CNE sustituyó a la CRE en 2025; el límite exento cambió: verifica.", "Consulta siempre el DOF, la CNE y CFE."],
      fue: ["DOF, Ley del Sector Eléctrico (2025)", "CNE y CFE, disposiciones de generación distribuida vigentes"]
    },
    {
      id: "11-2", t: "Esquemas de contraprestación", d: "Medición neta, facturación neta y venta total; cuál conviene.", min: 40, e: true,
      preg: "Si tus paneles entregan a la red 300 kWh en un bimestre y tú tomas 400 kWh, ¿cómo te cobra CFE?",
      obj: ["Distinguir los esquemas de medición neta, facturación neta y venta total.", "Elegir el esquema que conviene según el uso de la energía."],
      txt: `> ⚠ Los esquemas y sus reglas (por ejemplo, la vigencia de los saldos a favor o los precios de venta) pueden cambiar: verifica las disposiciones vigentes de la CNE y el contrato de CFE.

Cuando un sistema está interconectado, hay que decidir **cómo se compensa** la energía que entregas a la red. Las disposiciones de generación distribuida contemplan tres esquemas de **contraprestación**.

## 1. Medición neta (net metering)
Es el **más usado en casas** y pequeños negocios.
- Se resta la energía que **entregas** de la que **recibes** en cada periodo de facturación.
> **kWh facturados = kWh recibidos − kWh entregados**
- Si recibes más de lo que entregas, pagas la diferencia a tu tarifa normal.
- Si entregas más, queda un **saldo a favor** en kWh que se aplica en periodos siguientes, con una vigencia definida en el contrato (ha sido de hasta 12 meses; **verifica la vigente**).
- En la práctica, **la red funciona como tu batería**: lo que sobra al mediodía lo «recuperas» en la noche o en otro bimestre.

Respuesta a la pregunta (con medición neta): 400 − 300 = **100 kWh** facturados a tu tarifa.

## 2. Facturación neta (net billing)
- La energía que **recibes** se cobra a tu tarifa.
- La energía que **entregas** se te **paga** (o acredita) a un **precio distinto**, normalmente menor (relacionado con el precio de la energía en el mercado o un valor regulado).
- Como lo que entregas vale menos de lo que compras, conviene **autoconsumir** lo más posible y dimensionar sin muchos excedentes.

## 3. Venta total
- **Toda** la energía que produces se vende a la red con un medidor propio, y tu consumo se paga por separado a tu tarifa.
- Es más común en negocios o proyectos que buscan vender energía.

## Comparación
| | Medición neta | Facturación neta | Venta total |
|---|---|---|---|
| Lo entregado se compensa… | kWh por kWh | A otro precio (menor) | Se vende todo |
| Saldo a favor | Sí, en kWh | En dinero | No aplica |
| Conviene a… | Casas y pequeños negocios | Quien autoconsume de día | Proyectos de venta |
| Dimensionar para… | Cubrir el consumo anual | Cubrir el consumo diurno | La producción que se quiera vender |

## Cuál elegir
Para una casa, normalmente **medición neta**: es la más sencilla y la que da mejor retorno, porque cada kWh entregado vale lo mismo que uno comprado. En negocios con mucho consumo de día, la facturación neta también puede funcionar bien (módulo 12).

## Lo que no se compensa
Con medición neta, por lo general sigues pagando los **cargos mínimos** que aplique tu tarifa y el IVA correspondiente. Revisa en tu contrato qué conceptos se compensan y cuáles no.

## El saldo que no se usa
Si cada periodo entregas mucho más de lo que consumes, acumularás saldo que podrías no usar antes de que venza. Por eso no conviene **sobredimensionar** mucho el sistema en medición neta.`,
      idea: "Medición neta: kWh facturados = recibidos − entregados, con saldo a favor en kWh (la red funciona como batería); es lo usual en casas. Facturación neta: lo entregado se paga a otro precio, conviene autoconsumir. Venta total: se vende toda la producción. Verifica vigencias y reglas en el contrato.",
      mx: "La mayoría de los sistemas residenciales en México usan medición neta. El contrato de CFE indica cómo se aplica el saldo a favor y por cuánto tiempo; pide que te lo expliquen al firmar.",
      vig: "las reglas de los esquemas de contraprestación y la vigencia de los saldos deben verificarse en el contrato vigente",
      form: [["kWh facturados = kWh recibidos − kWh entregados", "Medición neta en un periodo."]],
      ej: { enun: "Con medición neta, en tres bimestres: recibes 500, 300 y 600 kWh y entregas 400, 450 y 350. ¿Cuánto se factura cada bimestre si el saldo pasa al siguiente?", pasos: ["Bimestre 1: 500 − 400 = 100 kWh facturados.", "Bimestre 2: 300 − 450 = −150 → 0 facturados y 150 kWh de saldo.", "Bimestre 3: 600 − 350 − 150 (saldo) = 100 kWh facturados."], res: "Se facturan 100, 0 y 100 kWh: el saldo del bimestre 2 se usa en el 3." },
      sim: "S12",
      vida: "En la simulación [S12](#/simulacion/S12) ajusta el sistema para que en el bimestre quede un saldo pequeño a favor. ¿Qué tamaño de sistema logra eso con tu consumo?",
      err: ["Pensar que con medición neta CFE te paga en dinero lo que entregas.", "Sobredimensionar mucho y acumular saldo que vence sin usarse.", "No preguntar qué cargos no se compensan."],
      ejer: [["Recibes 350 kWh y entregas 400 kWh. ¿Qué pasa con medición neta?", "Se facturan 0 kWh y quedan 50 kWh de saldo a favor."], ["¿Qué esquema conviene si lo entregado se paga a menos precio?", "La facturación neta, con mucho autoconsumo."], ["¿Qué esquema usan normalmente las casas?", "La medición neta."]],
      quiz: [
        { t: "num", p: "Con medición neta, recibes 520 kWh y entregas 380 kWh. ¿Cuántos kWh se facturan?", r: 140, u: "kWh", e: "520 − 380 = 140 kWh." },
        { t: "om", p: "En facturación neta, la energía que entregas…", o: ["Se paga a un precio distinto, normalmente menor", "Vale exactamente lo mismo que la comprada", "No se registra", "Se pierde"], c: 0, e: "Por eso conviene autoconsumir." },
        { t: "vf", p: "Con medición neta, si entregas más de lo que recibes queda un saldo a favor en kWh.", c: true, e: "Con la vigencia que marque el contrato." },
        { t: "om", p: "En la venta total…", o: ["Se vende toda la producción y el consumo se paga aparte", "No se vende nada", "Solo se usa de noche", "No hay medidor"], c: 0, e: "Común en proyectos de venta." },
        { t: "om", p: "Sobredimensionar mucho en medición neta puede provocar…", o: ["Saldo a favor que vence sin usarse", "Que CFE te pague mucho dinero", "Más subsidio", "Nada"], c: 0, e: "Dimensiona para tu consumo anual." }
      ],
      res: ["Medición neta: facturado = recibido − entregado, con saldo en kWh.", "Facturación neta: lo entregado se paga a otro precio.", "Venta total: se vende toda la producción.", "Las casas suelen usar medición neta.", "Verifica la vigencia del saldo y los cargos no compensables."]
    },
    {
      id: "11-3", t: "Solicitud de interconexión paso a paso", d: "Requisitos y documentos típicos, quién la tramita, tiempos aproximados (a verificar).", min: 45, e: true,
      preg: "Ya tienes instalador y cotización. ¿Qué papeles hay que presentar a CFE y cuánto tarda?",
      obj: ["Describir los pasos típicos del trámite de interconexión con CFE.", "Preparar la lista de documentos y saber qué preguntar al instalador."],
      txt: `> ⚠ **Los requisitos, formatos y tiempos cambian.** Lo que sigue es una guía **típica** según la revisión del curso ({{FECHA}}). Consulta siempre la versión vigente en la página de CFE (generación distribuida) o en tu centro de atención.

## Quién hace el trámite
Normalmente lo hace el **instalador** en tu nombre (con tu autorización), porque conoce los formatos técnicos. Aun así, es **tu** contrato: revisa todo y guarda copias. Pregunta en la cotización si el trámite está incluido.

## Pasos típicos
1. **Diseño del sistema:** el instalador define la potencia, los equipos y el diagrama.
2. **Solicitud de interconexión:** se llena el formato de solicitud para centrales de generación distribuida y se entrega a CFE (en línea o en ventanilla), con los documentos.
3. **Revisión técnica de CFE Distribución:** verifica que la red de tu zona puede recibir el sistema. Para sistemas residenciales pequeños suele ser sencilla; para sistemas más grandes puede requerir **estudios** o refuerzos de la red.
4. **Respuesta de CFE:** aprueba, pide correcciones o condiciones.
5. **Instalación** del sistema por el instalador (a veces se hace antes, pero **no se debe encender hacia la red** hasta tener autorización).
6. **Verificación:** en algunos casos (según potencia y reglas vigentes) se requiere un dictamen de una **unidad de verificación (UVIE)** que compruebe que la instalación cumple la NOM-001-SEDE.
7. **Firma del contrato de interconexión** y elección del esquema de contraprestación.
8. **Cambio del medidor** por uno **bidireccional**.
9. **Puesta en operación:** a partir de ahí, tu recibo reflejará la energía entregada y recibida.

## Documentos típicos (verifica la lista vigente)
- Formato de **solicitud de interconexión** firmado.
- **Identificación oficial** del titular del servicio.
- **Último recibo** de luz (número de servicio, titular).
- Comprobante de **propiedad** o autorización del propietario (si rentas).
- **Diagrama unifilar** del sistema (lo hace el instalador).
- **Fichas técnicas y certificados** de los paneles y el inversor.
- Datos del **instalador** (y, si aplica, de la UVIE).
- En personas morales: acta constitutiva, poder del representante y RFC.

El **titular** del contrato de luz debe ser quien firma, o hay que hacer antes un **cambio de titular**.

## Tiempos
Los tiempos dependen de la zona, la carga de trabajo de CFE y si el expediente está completo. Para sistemas residenciales han ido de **algunas semanas a unos meses**. Pregunta al instalador su experiencia reciente en tu ciudad y no lo tomes como garantía.

## Costos
El trámite en sí suele no tener costo o tener uno bajo, pero pueden existir costos por el **medidor**, por estudios (sistemas grandes) y por la **verificación**. Confirma qué incluye la cotización.

## Errores que retrasan
- Expediente incompleto o con datos distintos al recibo.
- Titular del servicio distinto de quien firma.
- Equipos sin certificación para conexión a la red.
- Encender el sistema hacia la red antes de la autorización.`,
      idea: "Trámite típico: diseño → solicitud de interconexión con documentos → revisión técnica de CFE → instalación → verificación si aplica → contrato → medidor bidireccional → operación. Lo suele hacer el instalador; el titular del recibo firma. Requisitos y tiempos cambian: verifica en CFE.",
      mx: "CFE publica en su página la información de generación distribuida y los formatos vigentes. Si tienes dudas, acude a tu centro de atención de CFE con tu número de servicio y pregunta por el trámite de interconexión de generación distribuida.",
      vig: "requisitos, formatos, costos y tiempos del trámite deben verificarse en CFE",
      vida: "Arma tu carpeta de trámite: identificación, recibo, comprobante de propiedad y la lista de lo que te debe entregar el instalador (diagrama unifilar, fichas técnicas, certificados). Verifica que el titular del recibo sea quien firmará.",
      err: ["Encender el sistema hacia la red antes de la autorización y del medidor bidireccional.", "Presentar el trámite con un titular distinto al del recibo.", "Dar por hecho un plazo sin confirmarlo."],
      ejer: [["¿Quién suele hacer el trámite?", "El instalador, en nombre del titular."], ["¿Qué hace CFE Distribución en la revisión técnica?", "Verifica que la red puede recibir el sistema."], ["¿Qué pasa al final del trámite con el medidor?", "Se cambia por uno bidireccional."]],
      quiz: [
        { t: "ord", p: "Ordena los pasos típicos del trámite.", o: ["Solicitud de interconexión con documentos", "Revisión técnica de CFE", "Instalación y, si aplica, verificación", "Firma del contrato", "Cambio a medidor bidireccional"], e: "Solicitud → revisión → instalación → contrato → medidor." },
        { t: "om", p: "¿Quién debe firmar el contrato de interconexión?", o: ["El titular del servicio de luz", "El vecino", "Cualquier persona", "El vendedor de paneles sin poder"], c: 0, e: "Si no, hay que cambiar de titular." },
        { t: "vf", p: "Se puede encender el sistema hacia la red antes de tener el contrato y el medidor bidireccional.", c: false, e: "Hay que esperar la autorización." },
        { t: "om", p: "¿Qué documento técnico hace el instalador para la solicitud?", o: ["El diagrama unifilar", "El acta de nacimiento", "La CURP del vecino", "El recibo del agua"], c: 0, e: "Muestra cómo se conecta el sistema." },
        { t: "om", p: "Una UVIE sirve para…", o: ["Verificar que la instalación cumple la norma", "Vender paneles", "Cobrar la luz", "Operar la red nacional"], c: 0, e: "Se pide en algunos casos." }
      ],
      res: ["El trámite lo suele hacer el instalador; el titular firma.", "Pasos: solicitud, revisión técnica, instalación, verificación, contrato y medidor.", "Documentos típicos: solicitud, identificación, recibo, propiedad, diagrama y fichas.", "No enciendas hacia la red antes de la autorización.", "Requisitos y tiempos cambian: verifica en CFE."]
    },
    {
      id: "11-4", t: "Contrato, medidor y primer recibo", d: "Cómo leer un recibo con energía entregada y recibida; saldos a favor.", min: 40, e: true,
      preg: "Llega tu primer recibo después de instalar paneles y aparecen tres números de kWh en lugar de uno. ¿Qué significa cada uno?",
      obj: ["Interpretar el recibo de CFE con generación distribuida.", "Calcular el consumo real de la casa a partir del recibo y del monitoreo."],
      txt: `## El contrato de interconexión
Al firmarlo con CFE Suministrador de Servicios Básicos, quedan establecidos:
- Los datos del **titular** y del **servicio**.
- La **potencia** del sistema instalado.
- El **esquema de contraprestación** (normalmente medición neta).
- Cómo se aplican los **saldos a favor** y su vigencia.
- Las **obligaciones** técnicas (mantener la instalación en buen estado, no aumentar la potencia sin avisar, permitir revisiones).
Guarda una copia y léela.

## El medidor bidireccional
Registra por separado (lección 4.8):
- **Energía recibida** (de CFE hacia tu casa).
- **Energía entregada** (de tu casa hacia la red).
La pantalla alterna códigos para cada lectura; el instalador o CFE te dicen cuál es cuál.

## El recibo con generación
En el recibo aparecerán, típicamente:
1. **Energía recibida** en el periodo (kWh).
2. **Energía entregada** en el periodo (kWh).
3. **Energía neta** o facturada (recibida − entregada, más o menos el saldo anterior).
4. **Saldo a favor** acumulado, si entregaste más de lo que recibiste.
5. Los importes por escalones de los kWh facturados, los cargos que apliquen y el IVA.
El formato exacto puede cambiar; si algo no es claro, acude a CFE con tu recibo.

## El consumo real de la casa
El medidor **no ve** la energía que produces y usas en el mismo momento (autoconsumo). Para conocer cuánto consume realmente tu casa:
> **Consumo real = energía recibida + producción de los paneles − energía entregada**

La **producción** la sacas del monitoreo del inversor.

Ejemplo de un bimestre:
- Recibida: 280 kWh. Entregada: 340 kWh. Producción (monitoreo): 650 kWh.
- Consumo real = 280 + 650 − 340 = **590 kWh**.
- Autoconsumo directo = producción − entregada = 650 − 340 = 310 kWh.
- Energía facturada (medición neta) = 280 − 340 = −60 → **0 kWh**, con **60 kWh de saldo** a favor.

## Respuesta a la pregunta
Los tres números suelen ser la energía **recibida**, la **entregada** y la **neta** (facturada), además del saldo.

## Revisa tus primeros recibos
- Que el **medidor nuevo** esté registrando ambas direcciones.
- Que la **energía entregada** sea razonable con lo que dice el monitoreo.
- Que el **saldo** se aplique en el siguiente periodo.
- Que tu **tarifa** sea la correcta (y si estabas en DAC, cuándo te reclasifican).
Si ves algo raro (por ejemplo, que te cobran la energía entregada como consumo), repórtalo a CFE de inmediato con tus datos de monitoreo.`,
      idea: "El contrato fija la potencia, el esquema y el manejo del saldo. El recibo muestra energía recibida, entregada, neta facturada y saldo a favor. Consumo real de la casa = recibida + producción (del monitoreo) − entregada.",
      mx: "Si después de la interconexión tu recibo no muestra la energía entregada o parece cobrarla como consumo, acude a tu centro de atención de CFE con el recibo, el contrato y los datos del monitoreo.",
      vig: "el formato del recibo y el manejo de saldos pueden cambiar; revisa tu contrato vigente",
      form: [["Consumo real = recibida + producción − entregada", "Lo que realmente consumió la casa."], ["Autoconsumo = producción − entregada", "Energía solar usada directamente."], ["Facturada (medición neta) = recibida − entregada − saldo previo", "Si es negativa, se vuelve saldo a favor."]],
      ej: { enun: "En un bimestre: recibida 410 kWh, entregada 250 kWh, producción 720 kWh. ¿Consumo real, autoconsumo y energía facturada?", pasos: ["Consumo real = 410 + 720 − 250 = 880 kWh.", "Autoconsumo = 720 − 250 = 470 kWh.", "Facturada = 410 − 250 = 160 kWh."], res: "La casa consumió 880 kWh, usó 470 directamente de sus paneles y se le facturan 160 kWh." },
      sim: "S12",
      vida: "Con los datos de la simulación [S12](#/simulacion/S12) para un día, multiplica por 60 y llena un «recibo simulado» con energía recibida, entregada, neta y saldo.",
      err: ["Pensar que el medidor registra toda la producción.", "No revisar los primeros recibos después de la interconexión.", "Perder el contrato de interconexión."],
      ejer: [["Recibida 300, entregada 200, producción 600. ¿Consumo real?", "300 + 600 − 200 = 700 kWh."], ["¿Qué datos registra el medidor bidireccional?", "Energía recibida y energía entregada."], ["¿De dónde sale la producción de los paneles?", "Del monitoreo del inversor."]],
      quiz: [
        { t: "num", p: "Recibida 350 kWh, entregada 300 kWh y producción 700 kWh. ¿Cuál fue el consumo real de la casa?", r: 750, u: "kWh", e: "350 + 700 − 300 = 750 kWh." },
        { t: "num", p: "Producción 600 kWh y entregada 250 kWh. ¿Cuál fue el autoconsumo?", r: 350, u: "kWh", e: "600 − 250 = 350 kWh." },
        { t: "vf", p: "El contrato de interconexión indica cómo se aplican los saldos a favor.", c: true, e: "Léelo y guárdalo." },
        { t: "om", p: "Si tu recibo parece cobrar la energía entregada como consumo…", o: ["Repórtalo a CFE con tus datos de monitoreo", "Ignóralo", "Desconecta el medidor", "Apaga los paneles para siempre"], c: 0, e: "Puede ser un error de lectura o configuración." },
        { t: "om", p: "El autoconsumo…", o: ["No pasa por el medidor", "Se cobra doble", "Lo registra CFE como entregado", "No existe"], c: 0, e: "Se usa en la casa directamente." }
      ],
      res: ["El contrato fija potencia, esquema y saldos.", "El recibo muestra energía recibida, entregada, neta y saldo.", "Consumo real = recibida + producción − entregada.", "El autoconsumo no pasa por el medidor.", "Revisa tus primeros recibos y reporta cualquier error."]
    },
    {
      id: "11-5", t: "Normas y certificaciones", d: "NOM-001-SEDE, certificación de equipos, UVIE cuando aplica, estándar CONOCER de instaladores.", min: 35,
      preg: "¿Cómo sabes si tu instalación cumple las reglas y si el instalador está capacitado?",
      obj: ["Identificar las normas y certificaciones que aplican a un sistema fotovoltaico en México.", "Verificar la certificación de equipos e instaladores."],
      txt: `> ⚠ Las normas y sus versiones cambian. Verifica la versión vigente en el **DOF** y con la autoridad correspondiente.

## La norma de instalaciones eléctricas
La **NOM-001-SEDE** (Instalaciones eléctricas, utilización) es la norma obligatoria para las instalaciones eléctricas en México. Incluye un **artículo específico para sistemas fotovoltaicos** (basado en el Código Eléctrico de Estados Unidos, NEC), que trata, entre otros temas:
- Tipos de **cable** y su calibre.
- **Protecciones** de sobrecorriente de CD y CA.
- **Medios de desconexión** (seccionadores).
- **Puesta a tierra** de marcos, estructuras y equipos.
- **Marcado y etiquetas** de advertencia.
- Requisitos para la **interconexión** con la red.
Verifica en el DOF qué versión está vigente.

## La certificación de los equipos
Los equipos deben cumplir normas de calidad y seguridad. Busca:
- **Paneles:** IEC 61215 (calidad y durabilidad) e IEC 61730 (seguridad), o sus equivalentes (UL 61730).
- **Inversores:** normas de seguridad (IEC 62109 o UL 1741) y de conexión a la red, con **protección anti-isla**; CFE pide que el inversor cumpla los requisitos técnicos de interconexión vigentes.
- **Baterías:** normas de seguridad como IEC 62619 o UL 9540.
- **Conectores, fusibles e interruptores de CD:** diseñados y certificados para CD al voltaje del sistema.
Pide los **certificados** al proveedor; están en las fichas técnicas o en la página del fabricante.

## La verificación de la instalación (UVIE)
Una **Unidad de Verificación de Instalaciones Eléctricas (UVIE)** es una persona o empresa acreditada que revisa que la instalación cumpla la NOM-001-SEDE y emite un **dictamen**. Según la potencia del sistema y las reglas vigentes, CFE puede pedirlo para la interconexión. Aunque no sea obligatorio en tu caso, una verificación independiente es una buena garantía de calidad.

## La certificación de los instaladores
- El **CONOCER** tiene el estándar de competencia **EC0586** («Instalación de sistemas fotovoltaicos en residencia, comercio e industria»). Una persona certificada demostró que sabe instalar de forma correcta y segura. Puedes buscarla en el **Registro Nacional de Estándares de Competencia** y en los listados de personas certificadas.
- Existen otros estándares relacionados (por ejemplo, para diseño o para calentadores solares).
- Algunas asociaciones del sector y fabricantes también capacitan y certifican a instaladores.
- El **FIDE** ha tenido programas de registro de instaladores para sus financiamientos.

## Qué pedirle al instalador
1. Su **certificado** EC0586 (o equivalente) y el de su personal.
2. Que el diseño cumpla la **NOM-001-SEDE** vigente.
3. Los **certificados** de los equipos.
4. Si aplica, el **dictamen de la UVIE**.
5. Un **expediente final**: diagrama, fichas, fotos de la instalación, pruebas y garantías.

## Respuesta a la pregunta
Pide la certificación del instalador (como el EC0586), los certificados de los equipos y, cuando aplique, el dictamen de una UVIE que confirme que la instalación cumple la NOM-001-SEDE.`,
      idea: "La NOM-001-SEDE rige las instalaciones eléctricas e incluye un artículo para sistemas fotovoltaicos. Pide certificados IEC o UL de paneles, inversores y baterías; un instalador con el estándar EC0586 de CONOCER; y, cuando aplique, el dictamen de una UVIE. Verifica las versiones vigentes en el DOF.",
      mx: "Puedes consultar en la página del CONOCER el estándar EC0586 y buscar personas certificadas. Las UVIE están acreditadas y aprobadas por la autoridad de energía; pide su número de acreditación.",
      vig: "versiones de normas y requisitos de verificación cambian; consulta el DOF",
      vida: "Busca en la página del CONOCER el estándar EC0586 y anota qué competencias evalúa. Revisa la ficha técnica de un panel y un inversor y encuentra sus certificaciones.",
      err: ["Contratar a un instalador sin certificación ni experiencia comprobable.", "Aceptar equipos sin certificados de calidad y seguridad.", "Usar una versión vieja de la norma."],
      ejer: [["¿Qué norma mexicana rige las instalaciones eléctricas?", "La NOM-001-SEDE."], ["¿Qué estándar de CONOCER certifica instaladores fotovoltaicos?", "El EC0586."], ["¿Qué hace una UVIE?", "Verifica que la instalación cumple la norma y emite un dictamen."]],
      quiz: [
        { t: "om", p: "¿Qué certificaciones debe tener un panel?", o: ["IEC 61215 e IEC 61730", "Ninguna", "ISO de alimentos", "NOM de juguetes"], c: 0, e: "Calidad y seguridad." },
        { t: "om", p: "El estándar EC0586 certifica…", o: ["A personas que instalan sistemas fotovoltaicos", "A los paneles", "A los medidores", "A CFE"], c: 0, e: "Lo emite el CONOCER." },
        { t: "vf", p: "La NOM-001-SEDE tiene requisitos específicos para sistemas fotovoltaicos.", c: true, e: "Cables, protecciones, desconexión, tierra y etiquetas." },
        { t: "om", p: "Un inversor para conectarse a la red debe tener…", o: ["Protección anti-isla y certificación de conexión", "Solo un buen precio", "Color negro", "Batería integrada siempre"], c: 0, e: "Para la seguridad de la red." },
        { t: "om", p: "Al terminar, el instalador debería entregarte…", o: ["Un expediente con diagrama, fichas, fotos, pruebas y garantías", "Solo la factura", "Nada", "Un volante"], c: 0, e: "Es tu respaldo." }
      ],
      res: ["La NOM-001-SEDE rige las instalaciones y tiene un artículo fotovoltaico.", "Pide certificados IEC o UL de paneles, inversores y baterías.", "Busca instaladores con el estándar EC0586 de CONOCER.", "Una UVIE verifica la instalación cuando aplica.", "Exige un expediente final completo."]
    },
    {
      id: "11-6", t: "Así es una instalación profesional", d: "Etapas: visita, proyecto, montaje, cableado, pruebas, entrega; lista para supervisar.", min: 40,
      preg: "El día que llegan los instaladores, ¿qué debería pasar, en qué orden y qué puedes revisar tú sin ponerte en riesgo?",
      obj: ["Describir las etapas de una instalación fotovoltaica profesional.", "Usar una lista de supervisión para revisar la calidad sin manipular nada."],
      txt: `Esta lección es para que **supervises** la instalación como cliente informado. **No** debes manipular paneles, cables, el inversor ni el tablero (experimento 🔴 [Conectar paneles reales al tablero](#/experimento/e-instalar-real)).

## Etapa 1: visita técnica
El instalador revisa tu recibo y tu historial, mide el techo, identifica sombras, revisa el tablero, la acometida y el tipo de servicio (monofásico o bifásico), y decide dónde irán el inversor y las canalizaciones.

## Etapa 2: proyecto
- Dimensionamiento (kWp, número de paneles).
- Selección de equipos (fichas técnicas).
- Diseño de cadenas o microinversores (voltajes en frío y calor).
- **Diagrama unifilar** con protecciones y calibres de cable.
- Plano de distribución de paneles en el techo.
- Producción estimada y propuesta económica.

## Etapa 3: montaje mecánico (1 a 2 días en una casa)
1. Trazo de la ubicación de las estructuras.
2. Fijación de anclajes con **sellado** de cada perforación para no dañar la impermeabilización (o estructuras con lastre).
3. Armado de las estructuras y los rieles.
4. Colocación y fijación de los paneles con sus abrazaderas.
El personal debe trabajar con **equipo de protección contra caídas** (arnés, línea de vida) en techos sin barandal.

## Etapa 4: cableado eléctrico
1. Conexión de los paneles en cadenas (o a los microinversores) con **conectores compatibles**.
2. Cables fotovoltaicos **sujetos** y protegidos; bajada en **tubería** metálica o adecuada.
3. Caja de protecciones de CD (fusibles, seccionador, supresor).
4. Montaje del **inversor** a la sombra y ventilado.
5. Conexión del inversor al **tablero** con un interruptor termomagnético dedicado y supresor de CA.
6. **Tierra física** de marcos, estructuras e inversor.
7. **Etiquetas** de advertencia.

## Etapa 5: pruebas
- Medición de **voltajes** y **corrientes** de cada cadena.
- Prueba de **polaridad** y de **aislamiento**.
- Comprobación de la **tierra física**.
- Configuración del inversor y del **monitoreo**.
- (Encender hacia la red **solo** con autorización de CFE.)

## Etapa 6: entrega
Expediente con diagrama, fichas, certificados, fotos, resultados de pruebas, garantías y explicación de cómo leer el monitoreo y qué hacer en una emergencia.

## Lista de supervisión (desde un lugar seguro)
- ☐ ¿El personal usa equipo contra caídas?
- ☐ ¿Los paneles e inversor son la **marca y modelo** cotizados? (compara números de serie)
- ☐ ¿Se sellaron las perforaciones del techo?
- ☐ ¿Los cables no cuelgan ni rozan bordes filosos?
- ☐ ¿Hay tubería en las bajadas?
- ☐ ¿El inversor está a la sombra y ventilado?
- ☐ ¿Hay interruptor dedicado en el tablero y etiquetas?
- ☐ ¿Te entregaron las pruebas y el expediente?
- ☐ ¿Te explicaron cómo apagar el sistema en una emergencia?

## Respuesta a la pregunta
Visita, proyecto, montaje, cableado, pruebas y entrega. Tú puedes revisar con la lista desde un lugar seguro, sin tocar nada eléctrico.`,
      idea: "Una instalación profesional pasa por visita técnica, proyecto, montaje mecánico con anclajes sellados, cableado con protecciones y tierra, pruebas y entrega de expediente. Supervisa con una lista desde un lugar seguro, sin manipular nada eléctrico.",
      mx: "En México los accidentes por caída en techos son una causa importante de lesiones en la construcción. Exige que el personal use protección contra caídas y que la empresa tenga seguro para sus trabajadores.",
      vig: true, exp: "e-instalar-real",
      vida: "Copia la lista de supervisión en tu cuaderno y agrega tres preguntas propias. Si conoces a alguien con paneles, pregúntale si su instalación cumplía estos puntos.",
      err: ["Tocar cables o conectores durante la instalación.", "No comparar la marca y el modelo instalados con los cotizados.", "Aceptar perforaciones sin sellar en la losa."],
      ejer: [["¿Qué es el diagrama unifilar?", "El esquema eléctrico del sistema con protecciones y calibres."], ["Nombra tres pruebas antes de la entrega.", "Voltajes y corrientes de cadenas, polaridad, aislamiento y tierra física."], ["¿Qué equipo debe usar el personal en techos sin barandal?", "Protección contra caídas: arnés y línea de vida."]],
      quiz: [
        { t: "ord", p: "Ordena las etapas de una instalación profesional.", o: ["Visita técnica", "Proyecto y diagrama", "Montaje mecánico", "Cableado y protecciones", "Pruebas y entrega"], e: "Visita → proyecto → montaje → cableado → pruebas." },
        { t: "om", p: "Durante la instalación, el cliente debe…", o: ["Supervisar desde un lugar seguro sin tocar nada eléctrico", "Ayudar a conectar las cadenas", "Subir al techo sin protección", "Abrir el tablero"], c: 0, e: "La parte eléctrica es solo para personal capacitado.", crit: true },
        { t: "vf", p: "Las perforaciones del techo deben sellarse para no dañar la impermeabilización.", c: true, e: "Si no, habrá goteras." },
        { t: "om", p: "El sistema se enciende hacia la red…", o: ["Solo con autorización de CFE", "En cuanto se termina de atornillar", "Antes de instalar", "Nunca"], c: 0, e: "Después del contrato y el medidor." },
        { t: "om", p: "Para comprobar que te instalaron lo cotizado, compara…", o: ["Marca, modelo y números de serie", "El color del cable", "El tamaño del camión", "El nombre del técnico"], c: 0, e: "Evita cambios por equipo más barato." }
      ],
      res: ["Etapas: visita, proyecto, montaje, cableado, pruebas y entrega.", "El montaje sella las perforaciones y usa protección contra caídas.", "El cableado incluye protecciones de CD y CA, tierra y etiquetas.", "Las pruebas verifican voltajes, polaridad, aislamiento y tierra.", "Supervisa con una lista sin tocar nada eléctrico."]
    },
    {
      id: "11-7", t: "Seguridad", d: "La CD no se apaga sola, arcos eléctricos, alturas, incendio, rayos; qué NO hacer nunca.", min: 40, e: true,
      preg: "Hubo un incendio en una casa con paneles. ¿Por qué los bomberos tienen precauciones especiales y qué deberías saber tú?",
      obj: ["Explicar los riesgos de un sistema fotovoltaico: CD, arcos, alturas, incendio y rayos.", "Aplicar las reglas de lo que nunca se debe hacer y cómo actuar en una emergencia."],
      txt: `Un sistema fotovoltaico bien instalado es muy seguro. Pero tiene **riesgos propios** que todos en casa deben conocer.

## Riesgo 1: la corriente continua no se apaga sola
**Mientras haya luz, los paneles producen voltaje.** Una cadena puede tener de 300 a más de 600 V de CD.
- Bajar el interruptor del tablero **solo corta el lado de CA**.
- El seccionador de CD separa el inversor, pero **los cables del techo siguen energizados** de día.
- Incluso con nubes o luz de reflectores, hay voltaje.
Por eso los bomberos y electricistas tratan los paneles como **energizados** y aplican procedimientos especiales.

## Riesgo 2: arcos eléctricos
Si un conector se separa con carga, un cable se daña o una conexión queda floja, puede formarse un **arco de CD**: una chispa continua a miles de grados que **no se apaga sola** como en CA. Es la principal causa de incendios en sistemas mal instalados. Se previene con conectores compatibles bien ensamblados, cables protegidos y, en algunos equipos, **detectores de arco**.

## Riesgo 3: alturas
Las **caídas** del techo son el accidente más frecuente en instalación y mantenimiento. Nadie debe subir sin acceso seguro, barandal o equipo contra caídas.

## Riesgo 4: rayos y sobretensiones
Los paneles en el techo pueden recibir sobretensiones por **rayos** cercanos. La **tierra física** y los **supresores de picos** protegen el sistema y la casa.

## Riesgo 5: baterías
Cortocircuitos, fuga térmica y gases (lección 9.9).

## Lo que NUNCA hay que hacer
1. ❌ **Nunca** desconectar o conectar conectores de paneles, ni abrir cajas de conexiones o el inversor.
2. ❌ **Nunca** tocar cables dañados, quemados o sueltos.
3. ❌ **Nunca** subir al techo sin acceso seguro ni protección contra caídas.
4. ❌ **Nunca** pisar ni caminar sobre los paneles: se rompen las celdas y se crean puntos calientes.
5. ❌ **Nunca** echar agua a un panel o un inversor que humea o está en llamas.
6. ❌ **Nunca** conectar un generador o un inversor a la casa sin interruptor de transferencia (lección 9.8).
7. ❌ **Nunca** dejar que niños jueguen cerca de los paneles, el inversor o las baterías.
8. ❌ **Nunca** modificar ni ampliar el sistema sin un instalador y sin avisar a CFE.

## En una emergencia
- **Incendio o humo:** sal de la casa con todos y **llama al 911**. Di que hay **paneles solares** (y baterías, si las hay) para que los bomberos actúen con precaución. Si puedes hacerlo con seguridad, apaga el interruptor del inversor en el tablero y el seccionador de CD, pero **no te pongas en riesgo**.
- **Persona electrocutada:** **no la toques** si sigue en contacto con la fuente; corta la energía si es posible con seguridad, llama al 911 y, si sabes, aplica primeros auxilios cuando ya no haya contacto.
- **Daño por tormenta o granizo:** no subas; aléjate de cables caídos y llama al instalador.

## La señalización ayuda
Las **etiquetas** en el tablero, el inversor y la fachada avisan a los servicios de emergencia que hay generación solar. Pide al instalador que las coloque y que expliquen a todos en casa dónde están los interruptores.`,
      idea: "Los paneles producen cientos de voltios de CD mientras haya luz y no se apagan con el interruptor de la casa; los arcos de CD causan incendios, y las caídas del techo son el accidente más común. Nunca toques conectores ni cables, no subas sin protección y, en una emergencia, sal y llama al 911 avisando que hay paneles.",
      mx: "En una emergencia en México llama al **911**. Avisa que la casa tiene paneles solares y, si es el caso, baterías. Si hay cables de CFE caídos en la calle, aléjate y repórtalo a CFE (071) o al 911.",
      vig: true,
      vida: "Haz un plan de emergencia para una casa con paneles: dónde están el interruptor del inversor y el seccionador de CD, a quién llamar y qué decir. Compártelo con tu familia.",
      err: ["Creer que al bajar el interruptor general los paneles quedan sin voltaje.", "Echar agua a un inversor o panel que humea.", "Caminar sobre los paneles para limpiarlos."],
      ejer: [["¿Por qué los paneles siguen energizados al bajar el interruptor del tablero?", "Porque producen voltaje mientras haya luz y el interruptor solo corta el lado de CA."], ["¿Qué es un arco de CD y por qué es peligroso?", "Una chispa continua que no se apaga sola y puede causar incendios."], ["¿Qué debes decir al llamar al 911 si se incendia una casa con paneles?", "Que hay paneles solares (y baterías si las hay)."]],
      quiz: [
        { t: "vf", p: "Al bajar el interruptor general, los cables de los paneles en el techo quedan sin voltaje durante el día.", c: false, e: "Siguen energizados mientras haya luz.", crit: true },
        { t: "om", p: "Si un inversor humea, lo correcto es…", o: ["Salir, llamar al 911 y avisar que hay paneles", "Echarle agua", "Abrirlo para ver qué pasa", "Desconectar los conectores del techo"], c: 0, e: "No te pongas en riesgo.", crit: true },
        { t: "om", p: "¿Cuál es el accidente más frecuente al trabajar con paneles?", o: ["Caídas del techo", "Quemaduras de sol", "Mordeduras", "Picaduras"], c: 0, e: "Por eso se usa protección contra caídas." },
        { t: "vf", p: "Se puede caminar sobre los paneles si se hace con cuidado.", c: false, e: "Se rompen las celdas y se forman puntos calientes.", crit: true },
        { t: "om", p: "Ante una persona electrocutada que sigue en contacto con la fuente…", o: ["No tocarla, cortar la energía si es seguro y llamar al 911", "Jalarla con las manos", "Echarle agua", "Esperar sin llamar"], c: 0, e: "Si la tocas, también te electrocutas.", crit: true }
      ],
      res: ["Los paneles producen voltaje de CD mientras haya luz.", "El interruptor del tablero no apaga el lado de CD.", "Los arcos de CD y las caídas son riesgos principales.", "Nunca toques conectores o cables ni pises los paneles.", "En una emergencia, sal y llama al 911 avisando que hay paneles."]
    },
    {
      id: "11-8", t: "Mantenimiento", d: "Limpieza segura (desde el suelo, sin químicos), inspección visual, monitoreo.", min: 35, e: true,
      preg: "Tus paneles llevan seis meses sin lluvia en una zona con mucho polvo. ¿Cuánto estarás perdiendo y cómo limpiarlos sin riesgo?",
      obj: ["Planear el mantenimiento preventivo de un sistema fotovoltaico.", "Limpiar los paneles de forma segura y usar el monitoreo para detectar problemas."],
      txt: `Un sistema fotovoltaico necesita **poco** mantenimiento, pero no **ninguno**.

## La limpieza
El polvo, las hojas, el excremento de aves y la contaminación reducen la producción. En zonas secas y polvosas (norte, zonas agrícolas, cerca de caminos de terracería) las pérdidas pueden llegar a **5 a 15 %** o más tras meses sin lluvia. Con lluvias frecuentes, la propia lluvia limpia gran parte.

### Cómo limpiar de forma segura
1. **Desde el suelo:** usa un cepillo suave con mango telescópico y agua, sin subir al techo.
2. Si hay que subir, que lo haga **personal con equipo contra caídas**.
3. Limpia temprano en la **mañana** o al **atardecer**, con los paneles fríos: el agua fría sobre un vidrio muy caliente puede causar estrés térmico.
4. Usa **agua limpia**, de preferencia suave (el agua muy dura deja manchas de sarro).
5. **Sin** detergentes abrasivos, solventes, esponjas duras ni fibras metálicas: rayan el vidrio y su capa antirreflejante.
6. **Sin** hidrolavadoras a alta presión: pueden dañar los sellos.
7. **Nunca** pises ni te apoyes en los paneles.
8. No mojes el inversor, las cajas de conexión ni los conectores.

Respuesta a la pregunta: podrías estar perdiendo de 5 a 15 %; una limpieza con agua y cepillo suave desde el suelo (o por personal capacitado) lo recupera.

## Inspección visual (cada 3–6 meses, desde un lugar seguro)
- Paneles **rotos**, manchas cafés (puntos calientes), burbujas (delaminación).
- **Sombras nuevas**: árboles que crecieron, construcciones vecinas.
- Estructura **floja** u oxidada, tornillos faltantes.
- **Cables** colgando, mordidos por animales o con aislamiento dañado (no los toques: llama al instalador).
- **Nidos** de aves o insectos bajo los paneles.
- **Inversor:** luces o mensajes de error, ventiladores tapados, polvo.

## El monitoreo (cada semana)
Revisa la aplicación:
- ¿La producción del día soleado es la esperada? (por ejemplo, ≈ kWp × HSP × 0,8).
- ¿Hay **alarmas**?
- ¿Algún panel (con microinversores) produce mucho menos que los demás?
- Compara cada mes con el mismo mes del año anterior.

## Mantenimiento profesional (cada 1–2 años)
Un técnico revisa: apriete de conexiones, termografía (cámara térmica para encontrar puntos calientes), medición de cadenas, protecciones, tierra física, estado del inversor y actualización de su software.

## Calendario sugerido
| Frecuencia | Tarea |
|---|---|
| Semanal | Revisar el monitoreo |
| Cada 1–3 meses (zonas secas) | Limpieza segura |
| Cada 3–6 meses | Inspección visual desde un lugar seguro |
| Cada 1–2 años | Mantenimiento profesional |
| Después de tormentas, granizo o sismos | Inspección y monitoreo |`,
      idea: "El polvo puede quitar 5–15 % de producción. Limpia con agua y cepillo suave desde el suelo (o con personal con equipo de seguridad), con paneles fríos y sin químicos ni presión. Inspecciona cada 3–6 meses, revisa el monitoreo cada semana y pide una revisión profesional cada 1–2 años.",
      mx: "En el norte de México (Chihuahua, Sonora, Coahuila) y en zonas agrícolas, el polvo se acumula rápido en temporada seca; en el sureste, las lluvias limpian más, pero el moho y las hojas pueden ser un problema.",
      vig: true,
      vida: "Haz un calendario de mantenimiento de un año para un sistema solar con la tabla de la lección. Incluye qué vas a revisar en el monitoreo cada semana.",
      err: ["Subir al techo a limpiar sin seguridad.", "Usar detergentes abrasivos o hidrolavadora a presión.", "No revisar nunca el monitoreo."],
      ejer: [["¿Cuánto puede perder un panel por polvo en zonas secas?", "De 5 a 15 % o más."], ["¿A qué hora conviene limpiar los paneles?", "Temprano en la mañana o al atardecer, con los paneles fríos."], ["¿Qué es una termografía?", "Una revisión con cámara térmica para encontrar puntos calientes."]],
      quiz: [
        { t: "om", p: "La forma más segura de limpiar paneles en una casa es…", o: ["Con cepillo suave y agua desde el suelo", "Caminando sobre ellos", "Con hidrolavadora a máxima presión", "Con fibra metálica"], c: 0, e: "Sin subir y sin rayar el vidrio.", crit: true },
        { t: "vf", p: "Conviene limpiar los paneles al mediodía, cuando están más calientes.", c: false, e: "El agua fría sobre vidrio caliente puede dañarlo." },
        { t: "om", p: "Si ves un cable mordido por animales bajo los paneles…", o: ["No lo toques y llama al instalador", "Repáralo con cinta", "Jálalo", "Échale agua"], c: 0, e: "Puede tener cientos de voltios.", crit: true },
        { t: "om", p: "¿Cada cuánto conviene revisar el monitoreo?", o: ["Cada semana", "Cada 10 años", "Nunca", "Solo si se va la luz"], c: 0, e: "Así detectas fallas pronto." },
        { t: "om", p: "Después de una granizada conviene…", o: ["Inspeccionar desde un lugar seguro y revisar el monitoreo", "Subir de inmediato al techo mojado", "Ignorarlo", "Desconectar los paneles a mano"], c: 0, e: "Y llamar al instalador si hay daños." }
      ],
      res: ["El polvo puede quitar 5–15 % de producción.", "Limpia desde el suelo, con agua, cepillo suave y paneles fríos.", "Nada de químicos abrasivos, presión ni pisar los paneles.", "Inspecciona cada 3–6 meses y revisa el monitoreo cada semana.", "Pide una revisión profesional cada 1–2 años."]
    },
    {
      id: "11-9", t: "Fallas comunes", d: "Bajo rendimiento, códigos del inversor, cuándo llamar al instalador.", min: 35,
      preg: "La aplicación dice que hoy, un día soleado, tus paneles produjeron la mitad de lo normal. ¿Qué pudo pasar?",
      obj: ["Identificar las causas más comunes de baja producción y fallas.", "Diagnosticar qué revisar uno mismo de forma segura y cuándo llamar al instalador."],
      txt: `## Primero: ¿realmente hay un problema?
Antes de alarmarte, compara:
- ¿Fue un día **realmente soleado** todo el día? Las nubes de la tarde o la neblina de la mañana bajan mucho la producción.
- ¿Es **invierno**? Con días más cortos y Sol más bajo, se produce menos.
- ¿Hubo **calor extremo**? El calor reduce la potencia (lección 3.9).
- Compara con el **mismo mes del año anterior** o con un vecino con paneles.

## Causas comunes de baja producción
| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| Baja poco a poco durante meses | Polvo y suciedad | Limpieza segura (lección 11.8) |
| Baja en cierta hora del día | Sombra nueva (árbol, construcción, antena) | Revisar sombras; podar o reubicar |
| Baja de un tercio o más de golpe | Una cadena desconectada, fusible fundido, panel dañado | Llamar al instalador |
| Producción cero en día soleado | Inversor apagado o en falla, interruptor del tablero bajado, sin red | Revisar el interruptor y la pantalla del inversor; llamar al instalador |
| Un panel produce menos (con microinversores) | Panel sucio, sombreado, dañado o microinversor fallando | Revisar desde el suelo; garantía |
| El inversor se apaga a mediodía en verano | Sobrecalentamiento o voltaje alto de la red | Ventilación; reportar al instalador y, si es la red, a CFE |
| Sin datos en la aplicación | Falla de wifi o del módulo de comunicación | Reiniciar el módem; revisar la conexión |

## Los códigos del inversor
Los inversores muestran **códigos o mensajes** de error en su pantalla o en la aplicación. Algunos típicos (los nombres cambian según la marca):
- **Falla de red / red fuera de rango:** voltaje o frecuencia de la red fuera de límites; el inversor se desconecta por seguridad. Suele resolverse solo; si se repite mucho, se reporta a CFE.
- **Falla de aislamiento (ISO):** posible cable dañado o humedad en el lado de CD. **Peligroso**: llama al instalador.
- **Falla de tierra:** problema en la puesta a tierra. Llama al instalador.
- **Sobretemperatura:** el inversor está muy caliente; revisa que tenga sombra y ventilación.
- **Sobretensión de CD:** voltaje de los paneles demasiado alto (diseño incorrecto en frío). Llama al instalador.
Consulta el **manual** del inversor para el significado exacto.

## Lo que sí puedes hacer tú (sin riesgo)
1. Revisar la **aplicación** y la **pantalla** del inversor.
2. Comprobar que el **interruptor** del inversor en el tablero esté arriba.
3. Reiniciar el sistema solo si el manual y el instalador lo indican (normalmente: apagar CA, apagar CD, esperar, encender CD, encender CA).
4. Revisar **sombras** y **suciedad** desde el suelo.
5. Anotar la **fecha**, el **código** y fotos para el instalador.

## Lo que NO debes hacer
Abrir el inversor, revisar conectores, medir voltajes en el lado de CD, cambiar fusibles o tocar cables (lección 11.7).

## Respuesta a la pregunta
Puede ser una cadena desconectada o un fusible, una sombra nueva, suciedad extrema o una falla del inversor. Revisa la aplicación y el inversor, anota el código y llama al instalador.`,
      idea: "Ante baja producción, primero descarta nubes, invierno y calor. Las causas comunes son suciedad, sombras nuevas, cadenas desconectadas o fallas del inversor. Puedes revisar la app, el interruptor y las sombras desde el suelo; las fallas de aislamiento, tierra o CD son para el instalador.",
      mx: "Si tu inversor marca a menudo «falla de red» por voltaje alto o bajo, puede deberse a la red de tu colonia. Repórtalo a CFE (071) con fechas y capturas del monitoreo.",
      vig: true,
      vida: "Imagina tres fallas distintas (producción baja poco a poco, cero de golpe, error de aislamiento) y escribe para cada una qué revisarías y a quién llamarías.",
      err: ["Abrir el inversor o tocar conectores para «revisar».", "Alarmarse por un día nublado.", "Ignorar una alarma de falla de aislamiento."],
      ejer: [["¿Qué indica una caída lenta de producción durante meses?", "Probablemente suciedad."], ["¿Qué hacer ante una falla de aislamiento?", "No tocar nada y llamar al instalador."], ["¿Qué puedes revisar tú sin riesgo?", "La aplicación, la pantalla del inversor, el interruptor del tablero y las sombras desde el suelo."]],
      quiz: [
        { t: "om", p: "Si la producción baja poco a poco durante varios meses secos, la causa más probable es…", o: ["Suciedad", "Una falla de red", "Que el Sol se apagó", "Un error del medidor"], c: 0, e: "Se resuelve con limpieza." },
        { t: "om", p: "Una alarma de falla de aislamiento indica…", o: ["Un posible cable dañado o humedad en el lado de CD", "Que todo está perfecto", "Que hay mucho sol", "Que el wifi falló"], c: 0, e: "Es peligrosa: llama al instalador.", crit: true },
        { t: "vf", p: "Un usuario puede abrir el inversor para revisar sus conexiones.", c: false, e: "Solo el personal capacitado.", crit: true },
        { t: "om", p: "Producción cero en un día soleado: lo primero que revisas es…", o: ["El interruptor del inversor en el tablero y la pantalla", "Los conectores del techo", "El interior del inversor", "Los fusibles de CD con las manos"], c: 0, e: "Sin tocar nada del lado de CD." },
        { t: "om", p: "Antes de llamar al instalador conviene…", o: ["Anotar fecha, código y fotos", "Desarmar el inversor", "Quitar un panel", "Esperar un año"], c: 0, e: "Le ayuda a diagnosticar." }
      ],
      res: ["Primero descarta nubes, invierno y calor.", "Suciedad, sombras, cadenas desconectadas e inversor son causas comunes.", "Aprende los códigos del inversor en su manual.", "Tú revisas app, interruptor y sombras; nada del lado de CD.", "Las fallas de aislamiento, tierra o CD son para el instalador."]
    },
    {
      id: "11-10", t: "Garantías, seguros y clima extremo", d: "Granizo, huracanes, sismos; qué cubre cada garantía.", min: 30,
      preg: "Una granizada rompió dos paneles. ¿Lo cubre la garantía del fabricante, la del instalador o tu seguro de casa?",
      obj: ["Distinguir las garantías de producto, producción, equipo y mano de obra.", "Preparar el sistema y los seguros para granizo, huracanes y sismos."],
      txt: `## Las garantías
| Garantía | Quién la da | Qué cubre | Duración típica |
|---|---|---|---|
| **De producto del panel** | Fabricante | Defectos de fabricación (delaminación, fallas de la caja de conexiones) | 10 – 25 años |
| **De producción del panel** | Fabricante | Que el panel mantenga cierto % de potencia (por ejemplo, 87 % a 30 años) | 25 – 30 años |
| **Del inversor** | Fabricante | Fallas del equipo | 5 – 12 años (microinversores 15 – 25) |
| **De la estructura** | Fabricante o instalador | Corrosión y defectos | 10 – 25 años |
| **De mano de obra** | Instalador | Errores de instalación (goteras, conexiones flojas) | 1 – 10 años |
| **De baterías** | Fabricante | Años o ciclos con capacidad mínima | 5 – 15 años |

### Lo que normalmente NO cubren
- Daños por **fenómenos naturales** (granizo extremo, huracanes, rayos, sismos).
- Daños por **mal uso** o por **manipulación** de personas no autorizadas.
- Instalación que no siguió el manual del fabricante.
- Robo o vandalismo.

## Cómo hacer válida una garantía
1. Conserva **factura, fichas, números de serie** y el expediente de instalación.
2. Registra el equipo con el fabricante si lo pide.
3. No permitas que personas no autorizadas manipulen el sistema.
4. Ten los datos del **monitoreo** que muestren la falla.
5. Verifica que el fabricante tenga **representación en México**; si no, la garantía puede ser difícil de cobrar.

## El seguro
Muchos seguros de **casa habitación** pueden cubrir los paneles como parte del inmueble o como «equipo», contra **granizo, huracán, rayo, incendio, sismo o robo**, si se declaran. Al instalar:
- Avisa a tu aseguradora y pide que incluya el sistema y su valor.
- Revisa deducibles y exclusiones.
En negocios, el seguro empresarial debería incluirlos.

## Clima extremo
- **Granizo:** los paneles certificados resisten bolas de 25 mm a unos 80 km/h (IEC 61215); el granizo más grande puede romperlos. Revisa el seguro.
- **Huracanes:** la estructura y los anclajes deben estar calculados para los vientos de la zona (costas de Quintana Roo, Yucatán, Baja California Sur, Sinaloa, Tamaulipas, Veracruz). Pide la memoria de cálculo. Después del huracán, no subas al techo: llama al instalador.
- **Sismos:** los paneles son ligeros; lo importante es que la estructura esté bien anclada y que el techo esté sano.
- **Inundaciones:** el inversor y las baterías deben estar en un lugar alto.
- **Rayos:** tierra física y supresores (lección 4.7).

## Respuesta a la pregunta
La garantía del fabricante **no** suele cubrir granizo extremo; la del instalador cubre errores de instalación, no clima. Lo más probable es que lo cubra tu **seguro de casa**, si incluiste los paneles.

## Antes de que pase
Toma **fotos** del sistema recién instalado, guarda el expediente y anota el valor del sistema. Te servirá para reclamar.`,
      idea: "Hay garantías de producto y producción del panel, del inversor, de la estructura, de mano de obra y de baterías; normalmente no cubren granizo extremo, huracanes ni mal uso. Declara el sistema en tu seguro de casa, guarda facturas y números de serie y pide estructuras calculadas para el clima de tu zona.",
      mx: "En México, la temporada de huracanes va de mayo a noviembre en el Pacífico y de junio a noviembre en el Atlántico. Antes de la temporada, revisa la estructura y el seguro. La CONDUSEF orienta sobre seguros y reclamaciones.",
      vig: true,
      vida: "Revisa si el seguro de tu casa (o el de un familiar) cubriría unos paneles solares contra granizo y huracán. Escribe qué tendrías que hacer para incluirlos.",
      err: ["Pensar que la garantía del fabricante cubre el granizo extremo.", "No declarar el sistema en el seguro.", "Perder la factura y los números de serie."],
      ejer: [["¿Qué cubre la garantía de producción del panel?", "Que mantenga cierto porcentaje de su potencia durante los años indicados."], ["¿Quién da la garantía de mano de obra?", "El instalador."], ["¿Qué resiste un panel certificado según la IEC 61215?", "Granizo de unos 25 mm a gran velocidad."]],
      quiz: [
        { t: "om", p: "Unos paneles rotos por una granizada extrema los cubre normalmente…", o: ["El seguro de casa, si se declararon", "La garantía de producción", "La garantía de mano de obra", "CFE"], c: 0, e: "Las garantías no cubren fenómenos naturales." },
        { t: "om", p: "Una gotera por un anclaje mal sellado la cubre…", o: ["La garantía de mano de obra del instalador", "La garantía del inversor", "El SAT", "Nadie"], c: 0, e: "Es un error de instalación." },
        { t: "vf", p: "Permitir que una persona no autorizada manipule el sistema puede anular la garantía.", c: true, e: "Usa siempre personal autorizado." },
        { t: "om", p: "En zonas de huracanes conviene pedir…", o: ["La memoria de cálculo de la estructura para los vientos de la zona", "Paneles sin marco", "Estructuras de madera", "Nada especial"], c: 0, e: "Los anclajes deben resistir." },
        { t: "om", p: "Para reclamar una garantía conviene tener…", o: ["Factura, números de serie, expediente y datos del monitoreo", "Solo una foto", "Nada", "El recibo del agua"], c: 0, e: "Facilita el trámite." }
      ],
      res: ["Garantías: producto, producción, inversor, estructura, mano de obra y baterías.", "Normalmente no cubren fenómenos naturales ni mal uso.", "Declara el sistema en tu seguro de casa.", "Pide estructuras calculadas para huracanes en zonas costeras.", "Guarda facturas, números de serie, fotos y el expediente."]
    }
  ]
});
