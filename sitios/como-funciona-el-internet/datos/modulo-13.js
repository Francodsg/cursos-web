// M13. La nube para empresas: IaaS, PaaS y SaaS
registrarModulo({
  id: "m13", n: 13, nivel: 4, titulo: "La nube para empresas: IaaS, PaaS y SaaS", quizMin: 30, quizN: 20,
  objetivo: "Distinguir los modelos de servicio y de despliegue de la nube con ejemplos y elegir el adecuado para un caso.",
  clave: "iaas paas saas serverless nube publica privada hibrida multinube proveedores regiones zonas costos responsabilidad compartida nist",
  actividades: ["**La pizza como servicio:** compara hacer pizza en casa (todo tú), comprar una congelada (tú la horneas), pedir a domicilio (tú pones la mesa) y comer en un restaurante (no haces nada). Relaciona cada opción con servidor propio, IaaS, PaaS y SaaS.", "**Clasifica 20 servicios reales** como IaaS, PaaS o SaaS (por ejemplo: correo web, máquinas virtuales, plataformas para publicar apps, bases de datos administradas, videollamadas, almacenamiento de objetos…).", "**Recomienda la nube** para tres negocios ficticios (una papelería con tienda en línea, una app de entregas que crece rápido y un hospital con datos sensibles) y calcula costos con la herramienta [H9](#/herramienta/H9)."],
  sims: ["S17"], herr: ["H9"], gen: [],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min), con preguntas de relacionar servicios y modelos. Al terminar, presenta el examen del Nivel 4. Se aprueba con el 70 %.",
  extra: [
    { t: "rel", p: "Relaciona cada servicio con su modelo de nube.", pares: [["Rentar una máquina virtual", "IaaS"], ["Subir tu app y que la plataforma la ejecute", "PaaS"], ["Usar correo web listo", "SaaS"], ["Ejecutar una función solo cuando llega un evento", "Sin servidor (FaaS)"]], e: "Cuanto más «listo» es el servicio, menos administras tú.", lec: "13-3" },
    { t: "om", p: "En SaaS, ¿qué administras tú?", o: ["Solo tus datos, tus usuarios y la configuración de la app", "Los servidores", "El sistema operativo", "La red del centro de datos"], c: 0, e: "El proveedor administra todo lo demás.", lec: "13-5" },
    { t: "vf", p: "En la nube, la seguridad es responsabilidad exclusiva del proveedor.", c: false, e: "Es un modelo de responsabilidad compartida: el cliente siempre responde por sus datos, accesos y configuración.", lec: "13-9" },
    { t: "om", p: "¿Qué es una nube híbrida?", o: ["Una combinación de nube pública y servidores propios o privados", "Una nube con autos eléctricos", "Una nube gratis", "Dos cuentas de correo"], c: 0, e: "Se usan juntas según cada necesidad.", lec: "13-7" },
    { t: "om", p: "¿Qué característica de la nube permite crecer o reducir recursos en minutos según la demanda?", o: ["Elasticidad", "Latencia", "Paridad", "Multiplexación"], c: 0, e: "Es una de las cinco características esenciales.", lec: "13-2" }
  ],
  lecciones: [
    {
      id: "13-1", e: true, t: "Antes de la nube", d: "Servidores propios: compra, instalación y mantenimiento.", min: 30,
      preg: "En 2005, una empresa que quería lanzar una tienda en línea tenía que comprar servidores. ¿Qué problemas crees que enfrentaba?",
      obj: ["Describir cómo operaban las empresas con servidores propios.", "Identificar los costos y problemas de ese modelo.", "Entender qué problema vino a resolver la nube."],
      txt: `Antes de la nube, si una empresa necesitaba un sistema (una tienda en línea, un sistema de nómina, correo para sus empleados), tenía que montar su **propia infraestructura**: un modelo llamado ***on-premises*** (en las instalaciones propias).

## Los pasos
1. **Estimar** cuántos servidores harían falta… para los próximos 3 a 5 años.
2. **Comprar** el hardware (servidores, discos, switches) y las **licencias** de software.
3. Esperar **semanas o meses** a que llegaran.
4. Preparar un **cuarto de servidores** o rentar espacio en un centro de datos, con energía, aire acondicionado y conexión.
5. **Instalar**, configurar y probar.
6. **Mantener** todo: actualizaciones, discos que fallan, respaldos, seguridad, personal de guardia por las noches.
7. **Reemplazar** todo a los 4 o 5 años.

## Los problemas
- **Inversión inicial grande:** mucho dinero antes de vender nada.
- **Adivinar la demanda:** si compras de menos, en las temporadas altas el sistema se cae; si compras de más, pagas máquinas que trabajan al 10 %.
- **Lentitud:** para probar una idea nueva había que esperar meses.
- **Personal especializado** para tareas que no son el negocio principal.
- **Riesgo:** un incendio o una inundación en el cuarto de servidores podía acabar con todo.

## Lo que sí tenía a favor
- **Control total** sobre el hardware y los datos.
- Costo **predecible** una vez hecha la compra.
- Para cargas **constantes y grandes**, a la larga podía salir **más barato**.

Por eso muchas organizaciones (bancos, gobiernos, hospitales) todavía mantienen parte de sus sistemas en servidores propios, combinados con nube (lección 13.7).

## La idea de la nube
¿Y si, en lugar de comprar servidores, pudieras **rentarlos por horas**, como quien paga la electricidad, y tener más o menos **en minutos**? Esa es la idea que Amazon Web Services convirtió en negocio en **2006** (lección 2.8) y que hoy usan casi todas las empresas.`,
      ej: { tit: "El problema de la temporada alta", txt: `Una tienda en línea vende 100 pedidos por hora todo el año, pero 2 000 por hora en la semana de ofertas de fin de año.
- **Con servidores propios:** compra capacidad para 2 000 pedidos por hora… que el resto del año trabaja al 5 %. O compra para 300 y su sitio se cae justo en la mejor semana de ventas.
- **Con nube:** usa poca capacidad todo el año y la multiplica solo esa semana, pagando solo por esos días.` },
      herr: "H9",
      vida: "Pregunta en tu escuela o en un negocio que conozcas si tienen un «cuarto de servidores» o si todo lo usan en la nube (correo, documentos, sistema de cobro).",
      err: ["Pensar que antes de la nube no había servidores en internet: los tenían las propias empresas o se rentaban en centros de datos.", "Creer que los servidores propios ya no tienen sentido en ningún caso.", "Olvidar los costos ocultos del modelo propio: personal, energía, reemplazos."],
      ejer: [["¿Qué significa on-premises?", "Tener la infraestructura en las instalaciones propias de la organización."], ["Menciona tres problemas del modelo de servidores propios.", "Inversión inicial grande, tener que adivinar la demanda, lentitud para empezar, personal especializado y riesgo de desastres."], ["¿Qué ventaja puede tener todavía el modelo propio?", "Control total y, para cargas constantes y grandes, un costo menor a largo plazo."]],
      quiz: [
        { t: "om", p: "¿Qué era necesario antes de la nube para lanzar un sistema?", o: ["Comprar e instalar servidores propios", "Solo abrir una cuenta", "Nada", "Un celular"], c: 0, e: "Con semanas o meses de anticipación." },
        { t: "om", p: "¿Cuál era el problema de «adivinar la demanda»?", o: ["Comprar de más (desperdicio) o de menos (caídas)", "Que los servidores se veían feos", "Que no había internet", "Ninguno"], c: 0, e: "La nube permite ajustar la capacidad." },
        { t: "vf", p: "Muchos bancos y gobiernos todavía mantienen parte de sus sistemas en servidores propios.", c: true, e: "Por control, leyes o costos." },
        { t: "om", p: "¿Qué empresa convirtió la renta de servidores por uso en un negocio en 2006?", o: ["Amazon Web Services", "Netscape", "Nokia", "Kodak"], c: 0, e: "Con S3 y EC2." },
        { t: "om", p: "¿Qué ventaja tiene el modelo de servidores propios?", o: ["Control total sobre el hardware y los datos", "No requiere personal", "No requiere energía", "Escala en minutos"], c: 0, e: "A cambio de inversión y mantenimiento." }
      ],
      res: ["Antes, las empresas compraban y mantenían sus propios servidores (on-premises).", "Problemas: inversión inicial, adivinar demanda, lentitud, personal, riesgo.", "Ventaja: control total y, a veces, menor costo a largo plazo.", "La nube permite rentar capacidad por uso y ajustarla en minutos.", "AWS inició ese modelo en 2006."]
    },
    {
      id: "13-2", e: true, t: "Las 5 características de la nube", d: "Autoservicio, acceso por red, recursos compartidos, elasticidad y pago por uso (NIST).", min: 35,
      preg: "Si un proveedor te renta un servidor, pero tienes que llamarle por teléfono y esperar una semana a que lo instale, ¿eso es «nube»?",
      obj: ["Enumerar las cinco características esenciales de la nube según el NIST.", "Explicar cada una con un ejemplo.", "Distinguir un servicio de nube de un hosting tradicional."],
      txt: `En **2011**, el **NIST** (Instituto Nacional de Estándares y Tecnología de Estados Unidos) publicó una definición de computación en la nube que se volvió la referencia mundial. Según ella, un servicio es «nube» si tiene **cinco características esenciales**:

## 1. Autoservicio bajo demanda
Tú mismo creas los recursos (un servidor, una base de datos, espacio) **desde una página o un programa**, sin hablar con nadie y en **minutos**.

## 2. Acceso amplio por la red
Los recursos se usan **por internet** (o por la red de la empresa) desde cualquier tipo de aparato: computadora, celular, otros servidores.

## 3. Recursos compartidos (*pooling*)
El proveedor tiene un **gran conjunto** de servidores, discos y redes que reparte entre **muchos clientes** (con virtualización, lección 10.6). No sabes en qué máquina exacta están tus cosas; solo eliges, por ejemplo, la **región**.

## 4. Elasticidad rápida
Los recursos **crecen o se reducen** rápidamente, incluso **solos**, según la demanda (escalado automático, lección 10.7). Desde tu punto de vista, la capacidad parece ilimitada.

## 5. Servicio medido
Todo se **mide** (horas de servidor, GB guardados, peticiones, datos transferidos) y **pagas por lo que usas**, como la luz o el agua. También puedes ver tu consumo en un tablero.

## Lo que lo hace distinto del hosting tradicional
| | Hosting tradicional | Nube |
|---|---|---|
| Contratar | llamar, firmar, esperar días | en minutos, tú solo |
| Capacidad | fija, contratada por meses o años | crece y baja cuando quieras |
| Pago | cuota fija | por uso (por segundo, hora o GB) |

## Además, según el NIST…
La misma definición describe **tres modelos de servicio** (IaaS, PaaS y SaaS, lecciones 13.3–13.5) y **cuatro modelos de despliegue** (pública, privada, comunitaria e híbrida, lección 13.7).

> La nube no es solo «servidores en otro lado»: es poder obtenerlos **tú mismo, al instante, en la cantidad que necesites y pagando solo lo que usas**.`,
      ej: { tit: "Las cinco características en un caso", txt: `Una estudiante lanza una app para su escuela:
1. **Autoservicio:** crea una máquina virtual desde el panel del proveedor en 3 minutos.
2. **Acceso por red:** la administra desde su laptop y sus compañeros usan la app desde el celular.
3. **Recursos compartidos:** su máquina vive en un servidor que comparte con otros clientes, sin que lo note.
4. **Elasticidad:** en la semana de exámenes la app se usa 10 veces más y configura que se agreguen servidores automáticamente.
5. **Servicio medido:** al final del mes paga solo las horas usadas.` },
      vida: "Si alguna vez usas una prueba gratuita de un servicio de nube, fíjate en el tablero de consumo: verás el «servicio medido» en acción.",
      err: ["Pensar que cualquier servidor rentado es nube: sin autoservicio, elasticidad y pago por uso, es hosting tradicional.", "Creer que en la nube la capacidad es literalmente infinita: es muy grande, pero tiene límites y cuotas.", "Olvidar que «pago por uso» también significa que un error de configuración puede costar mucho (lección 13.9)."],
      ejer: [["Enumera las cinco características esenciales de la nube.", "Autoservicio bajo demanda, acceso amplio por red, recursos compartidos, elasticidad rápida y servicio medido."], ["¿Qué organismo publicó la definición más usada de nube?", "El NIST de Estados Unidos, en 2011."], ["¿Qué diferencia a la nube del hosting tradicional?", "En la nube contratas tú solo en minutos, la capacidad cambia cuando quieras y pagas por uso."]],
      quiz: [
        { t: "om", p: "¿Qué característica de la nube significa pagar solo lo que usas?", o: ["Servicio medido", "Recursos compartidos", "Acceso por red", "Autoservicio"], c: 0, e: "Como la luz o el agua." },
        { t: "om", p: "¿Qué característica permite crear un servidor tú mismo en minutos?", o: ["Autoservicio bajo demanda", "Elasticidad", "Servicio medido", "Paridad"], c: 0, e: "Sin hablar con nadie." },
        { t: "vf", p: "La elasticidad permite aumentar y reducir recursos según la demanda.", c: true, e: "Incluso automáticamente." },
        { t: "om", p: "¿Cuántas características esenciales define el NIST?", o: ["3", "4", "5", "7"], c: 2, e: "Cinco." },
        { t: "om", p: "Un proveedor te renta un servidor fijo por un año y tarda una semana en entregarlo. ¿Es nube según el NIST?", o: ["No: le faltan autoservicio, elasticidad y pago por uso", "Sí, cualquier servidor rentado es nube", "Solo si está en otro país", "Solo si es gratis"], c: 0, e: "Es hosting tradicional." }
      ],
      res: ["El NIST (2011) definió la nube con cinco características.", "Autoservicio bajo demanda y acceso amplio por red.", "Recursos compartidos entre muchos clientes.", "Elasticidad rápida, incluso automática.", "Servicio medido: pagas por uso."]
    },
    {
      id: "13-3", e: true, t: "IaaS: infraestructura como servicio", d: "Máquinas virtuales y discos: rentar el «terreno y la casa vacía».", min: 40,
      preg: "Quieres un servidor en la nube para instalarle lo que tú quieras, con control total. ¿Qué tipo de servicio contratas?",
      obj: ["Definir IaaS e identificar sus servicios típicos.", "Delimitar qué administra el cliente y qué el proveedor en IaaS.", "Reconocer cuándo conviene IaaS."],
      txt: `En **IaaS** (infraestructura como servicio), el proveedor te renta los **bloques básicos** de un centro de datos: **máquinas virtuales**, **almacenamiento** y **redes**. Tú decides qué sistema operativo instalar y qué programas poner encima.

!!dia nube

## Lo que administra cada quien
| El proveedor | Tú |
|---|---|
| Edificio, energía, enfriamiento | Sistema operativo (instalarlo, actualizarlo, protegerlo) |
| Servidores físicos, discos, red física | Programas y bases de datos que instales |
| Virtualización (el hipervisor) | Tus aplicaciones y tus datos |
| | Usuarios, contraseñas y reglas de acceso (cortafuegos) |

Es como **rentar un terreno con una casa vacía**: el dueño garantiza la estructura, el agua y la luz; tú amueblas, cierras con llave y haces el mantenimiento por dentro.

## Servicios típicos de IaaS
- **Máquinas virtuales:** eliges número de núcleos, memoria y sistema operativo (por ejemplo, los servicios EC2 de AWS, Compute Engine de Google Cloud o Azure Virtual Machines).
- **Discos virtuales** para esas máquinas.
- **Almacenamiento de objetos:** guardar archivos de cualquier tamaño, casi sin límite (como S3).
- **Redes virtuales**, direcciones IP, cortafuegos y balanceadores.

## Cuándo conviene
- Cuando necesitas **control total** (un sistema operativo o programa especial).
- Para **mudar** a la nube sistemas que ya funcionaban en servidores propios, casi sin cambios (*lift and shift*).
- Para cargas de trabajo variables: pruebas, procesamiento por lotes, temporadas altas.

## Lo que implica
Tienes que hacer tú lo que antes hacía tu equipo de sistemas con los servidores propios: **actualizar** el sistema, **respaldar**, **vigilar** y **proteger**. Una máquina virtual de la nube con un sistema sin actualizar o una contraseña débil se puede hackear igual que una en tu oficina.

## Pago
Normalmente por **segundo u hora** de máquina encendida, más el almacenamiento y los datos que salen hacia internet. Si la apagas cuando no la usas, **dejas de pagar** el cómputo (pero no el disco).`,
      ej: { tit: "Una agencia que procesa video", txt: `Una pequeña agencia edita videos y una vez por semana debe convertir 200 horas de video a varios formatos.
- **Con IaaS:** cada viernes enciende 40 máquinas virtuales potentes durante 3 horas, procesa todo y las apaga.
- Paga unas 120 horas-máquina a la semana, en lugar de tener 40 computadoras potentes paradas el resto del tiempo.
- Pero debe preparar las máquinas, instalar el programa de conversión y mantenerlo actualizado.` },
      sim: "S17",
      vida: "Muchos sitios y apps que usas corren en máquinas virtuales de IaaS que alguien administra; cuando leas sobre una fuga por un «servidor mal configurado en la nube», casi siempre fue un error del cliente, no del proveedor.",
      err: ["Pensar que en IaaS el proveedor actualiza tu sistema operativo: eso te toca a ti.", "Dejar máquinas virtuales encendidas que nadie usa (y pagarlas).", "Creer que estar en la nube hace seguro un servidor mal configurado."],
      ejer: [["¿Qué renta el cliente en IaaS?", "Máquinas virtuales, almacenamiento y redes."], ["¿Qué administra el cliente en IaaS?", "El sistema operativo, los programas, las aplicaciones, los datos y los accesos."], ["¿Qué es «lift and shift»?", "Mudar sistemas existentes a máquinas virtuales de la nube casi sin cambios."]],
      quiz: [
        { t: "om", p: "¿Qué es IaaS?", o: ["Rentar máquinas virtuales, almacenamiento y redes", "Usar una app lista como el correo web", "Subir tu código para que la plataforma lo ejecute", "Comprar servidores propios"], c: 0, e: "Infraestructura como servicio." },
        { t: "om", p: "En IaaS, ¿quién actualiza el sistema operativo de la máquina virtual?", o: ["El cliente", "El proveedor", "Nadie", "El fabricante del celular"], c: 0, e: "El proveedor solo cuida lo que está debajo." },
        { t: "vf", p: "En IaaS, si apagas una máquina virtual, normalmente dejas de pagar el cómputo.", c: true, e: "Aunque sigues pagando el disco." },
        { t: "om", p: "¿A qué se parece IaaS en la analogía de la vivienda?", o: ["Rentar un terreno con una casa vacía", "Vivir en un hotel con todo incluido", "Comprar un terreno y construir", "Acampar"], c: 0, e: "Tú amueblas y mantienes el interior." },
        { t: "om", p: "¿Cuándo conviene IaaS?", o: ["Cuando necesitas control total o mudar sistemas existentes", "Cuando no quieres administrar nada", "Cuando solo necesitas correo", "Nunca"], c: 0, e: "A cambio de más responsabilidad." }
      ],
      res: ["IaaS renta máquinas virtuales, almacenamiento y redes.", "El proveedor cuida hardware, edificio y virtualización.", "El cliente administra sistema, programas, datos y accesos.", "Conviene para control total, mudanzas y cargas variables.", "Se paga por tiempo de uso; apaga lo que no uses."]
    },
    {
      id: "13-4", e: true, t: "PaaS: plataforma como servicio", d: "Subes tu aplicación y la plataforma hace el resto.", min: 35,
      preg: "Escribiste una app y no quieres preocuparte por sistemas operativos, actualizaciones ni servidores. Solo quieres que funcione. ¿Existe algo así?",
      obj: ["Definir PaaS e identificar servicios típicos.", "Comparar PaaS con IaaS.", "Reconocer ventajas y limitaciones de PaaS."],
      txt: `En **PaaS** (plataforma como servicio), el proveedor administra **también el sistema operativo y el entorno de ejecución**. Tú solo **subes tu aplicación** (tu código) y tus datos; la plataforma se encarga de ejecutarla, actualizarla, escalarla y mantenerla disponible.

Es como **rentar una cocina profesional equipada**: no compras estufas ni das mantenimiento al gas; llegas con tus ingredientes y tu receta, y cocinas.

## Lo que administra cada quien
| El proveedor | Tú |
|---|---|
| Todo lo de IaaS (edificio, servidores, red, virtualización) | Tu código |
| Sistema operativo y sus actualizaciones | Tus datos |
| Lenguajes y entornos de ejecución | La configuración de tu aplicación |
| Escalado automático, balanceo, certificados | Los usuarios y permisos de tu app |

## Servicios típicos de PaaS
- **Plataformas de aplicaciones:** subes tu código (por ejemplo, en Python, JavaScript o Java) y obtienes una dirección web funcionando: Google App Engine, Azure App Service, Heroku, entre otras.
- **Bases de datos administradas:** una base de datos lista, con respaldos, réplicas y actualizaciones automáticas, sin instalar nada (lección 10.5).
- **Plataformas para sitios estáticos:** subes tu página y queda publicada con HTTPS (lección 19.6).
- **Servicios de inteligencia artificial** listos para usar desde tu código.

## Ventajas
1. **Rapidez:** de tener el código a tener la app en línea en minutos.
2. **Menos trabajo de operación:** nada de actualizar sistemas ni cambiar discos.
3. **Escalado** más sencillo, a menudo automático.
4. **Menos errores de seguridad** en capas que ya no administras.

## Limitaciones
- **Menos control:** solo puedes usar los lenguajes, versiones y configuraciones que la plataforma permita.
- **Dependencia:** cuanto más uses funciones propias de una plataforma, más difícil será cambiarte.
- **Costo:** a gran escala puede salir más caro que IaaS, porque pagas por la comodidad.

> Regla práctica: si tu equipo quiere dedicarse a **programar la aplicación** y no a **administrar servidores**, PaaS suele ser buena opción.`,
      ej: { tit: "IaaS contra PaaS para la misma app", txt: `Una app de reservas para un gimnasio:
- **Con IaaS:** crear una máquina virtual, instalar Linux, el servidor web, el lenguaje, la base de datos, configurar HTTPS, respaldos y actualizaciones. Un fin de semana de trabajo y mantenimiento mensual.
- **Con PaaS:** subir el código a una plataforma de aplicaciones y crear una base de datos administrada. Una tarde de trabajo; la plataforma actualiza y respalda.` },
      sim: "S17",
      vida: "Si algún día publicas una página o una app pequeña, probablemente empieces con un PaaS: es la forma más rápida de tenerla en línea.",
      err: ["Pensar que en PaaS no tienes ninguna responsabilidad: tu código, tus datos y tus accesos siguen siendo tuyos.", "Creer que PaaS siempre es más barato: a gran escala puede no serlo.", "Usar muchas funciones exclusivas sin pensar en lo difícil que será cambiarse."],
      ejer: [["¿Qué agrega PaaS respecto a IaaS?", "El proveedor también administra el sistema operativo y el entorno de ejecución; tú solo subes tu código y tus datos."], ["Da un ejemplo de servicio PaaS.", "Una plataforma de aplicaciones donde subes tu código o una base de datos administrada."], ["Menciona una limitación de PaaS.", "Menos control sobre versiones y configuraciones, dependencia de la plataforma y posible mayor costo a gran escala."]],
      quiz: [
        { t: "om", p: "¿Qué es PaaS?", o: ["Una plataforma donde subes tu código y ella lo ejecuta", "Rentar una máquina virtual vacía", "Usar una app lista", "Comprar un servidor"], c: 0, e: "Plataforma como servicio." },
        { t: "om", p: "En PaaS, ¿quién actualiza el sistema operativo?", o: ["El proveedor", "El cliente", "Nadie", "El usuario final"], c: 0, e: "Es una de las grandes ventajas." },
        { t: "vf", p: "Una base de datos administrada, con respaldos automáticos, es un ejemplo de PaaS.", c: true, e: "Tú la usas; el proveedor la mantiene." },
        { t: "om", p: "En la analogía de la cocina, PaaS es…", o: ["rentar una cocina profesional equipada", "construir tu cocina", "ir a un restaurante", "comer en la calle"], c: 0, e: "Llevas tus ingredientes y tu receta." },
        { t: "om", p: "¿Cuál es una desventaja de PaaS?", o: ["Menos control sobre lenguajes y configuraciones", "Hay que cambiar discos", "Hay que instalar el sistema operativo", "Nunca escala"], c: 0, e: "A cambio de comodidad." }
      ],
      res: ["PaaS: subes tu código; la plataforma lo ejecuta.", "El proveedor administra hasta el sistema operativo y el entorno.", "Ejemplos: plataformas de apps, bases de datos administradas, sitios estáticos.", "Ventajas: rapidez y menos operación.", "Limitaciones: menos control, dependencia y costo a escala."]
    },
    {
      id: "13-5", e: true, t: "SaaS: software como servicio", d: "Usas la aplicación lista: correo web, ofimática en línea, videollamadas.", min: 35,
      preg: "Tu escuela usa correo, documentos en línea y videollamadas sin tener un solo servidor. ¿Qué tipo de nube es esa?",
      obj: ["Definir SaaS con ejemplos cotidianos.", "Identificar lo que el cliente sigue administrando en SaaS.", "Evaluar ventajas y riesgos de SaaS para una organización."],
      txt: `En **SaaS** (software como servicio) usas una **aplicación completa y lista**, por internet, normalmente desde el navegador o una app. El proveedor administra **todo**: servidores, sistema, la aplicación, sus actualizaciones y su disponibilidad. Tú solo la usas y configuras.

Es como **comer en un restaurante**: no cocinas, no lavas platos; solo eliges del menú (y pagas).

## Ejemplos
| Tipo | Ejemplos |
|---|---|
| Correo y ofimática | Gmail y Google Workspace, Outlook y Microsoft 365 |
| Videollamadas | Zoom, Google Meet, Microsoft Teams |
| Diseño | Canva, Figma |
| Almacenamiento y fotos | Google Drive, Dropbox, iCloud |
| Entretenimiento | Netflix, Spotify |
| Empresas | sistemas de ventas (CRM), contabilidad, nómina, atención al cliente |

Probablemente usas **decenas** de servicios SaaS sin llamarlos así.

## Lo que el cliente sigue administrando
Aunque el proveedor haga casi todo, **siempre** te toca:
- **Tus datos:** qué subes, quién puede verlos, respaldos adicionales si son críticos.
- **Los usuarios y accesos:** dar de alta y de baja a personas, contraseñas, **verificación en dos pasos**.
- **La configuración:** permisos para compartir, reglas de seguridad.

Muchos incidentes en SaaS vienen de cuentas robadas sin verificación en dos pasos o de archivos compartidos públicamente por error.

## Ventajas para una organización
1. **Nada que instalar** ni mantener.
2. Siempre la **última versión**.
3. Pago por **usuario al mes**: fácil de presupuestar y de crecer.
4. Acceso desde cualquier lugar (ideal para trabajo remoto).

## Riesgos
- **Dependencia total** del proveedor: si falla, cambia precios o funciones, te afecta directamente.
- **Datos en manos de otra empresa** (y a veces en otro país): revisa privacidad y leyes aplicables.
- **Difícil salir:** exportar años de información y migrarla a otro servicio puede ser complicado.
- **«TI en la sombra»:** empleados que contratan apps SaaS por su cuenta, sin que la organización sepa dónde están sus datos.

## IaaS, PaaS y SaaS: resumen
| Modelo | Tú administras | Analogía |
|---|---|---|
| **Propio** | todo | construir y amueblar tu casa |
| **IaaS** | sistema, programas, datos | rentar una casa vacía |
| **PaaS** | tu código y tus datos | rentar una cocina equipada |
| **SaaS** | tus datos y usuarios | comer en un restaurante |`,
      ej: { tit: "Una escuela 100 % SaaS", txt: `Una secundaria de 600 estudiantes usa:
- Correo y documentos en línea (SaaS) con una cuenta por estudiante.
- Videollamadas (SaaS) para clases a distancia.
- Una plataforma de calificaciones (SaaS).

No tiene servidores. Pero sí debe: dar de baja las cuentas de quienes se gradúan, activar la verificación en dos pasos para el personal, revisar qué se comparte públicamente y exportar las calificaciones cada ciclo como respaldo.` },
      sim: "S17",
      vida: "Revisa cuántos servicios SaaS usas (correo, mensajería con versión web, documentos, música, video, diseño). En todos, la verificación en dos pasos es tu responsabilidad.",
      err: ["Pensar que en SaaS no tienes ninguna responsabilidad de seguridad.", "Creer que lo que está en un SaaS está respaldado para siempre.", "Contratar SaaS sin revisar dónde y cómo se guardan los datos."],
      ejer: [["¿Qué es SaaS? Da dos ejemplos.", "Software como servicio: usar una aplicación lista por internet; por ejemplo, correo web y videollamadas."], ["¿Qué sigue administrando el cliente en SaaS?", "Sus datos, sus usuarios y accesos, y la configuración (permisos para compartir, seguridad)."], ["Completa la analogía: propio = construir tu casa; IaaS = …; PaaS = …; SaaS = …", "IaaS = rentar una casa vacía; PaaS = rentar una cocina equipada; SaaS = comer en un restaurante."]],
      quiz: [
        { t: "om", p: "¿Cuál de estos es un ejemplo de SaaS?", o: ["Correo web", "Una máquina virtual vacía", "Un servidor propio", "Un cable de red"], c: 0, e: "Usas la aplicación lista." },
        { t: "om", p: "En SaaS, ¿qué es responsabilidad del cliente?", o: ["Sus datos, usuarios y accesos", "Actualizar los servidores", "Enfriar el centro de datos", "Instalar el sistema operativo"], c: 0, e: "Y la configuración de seguridad." },
        { t: "vf", p: "En SaaS siempre tienes la versión más reciente de la aplicación sin instalar nada.", c: true, e: "El proveedor la actualiza." },
        { t: "rel", p: "Relaciona cada modelo con su analogía.", pares: [["IaaS", "Rentar una casa vacía"], ["PaaS", "Rentar una cocina equipada"], ["SaaS", "Comer en un restaurante"]], e: "Cuanto más listo, menos haces tú." },
        { t: "om", p: "¿Qué es la «TI en la sombra»?", o: ["Empleados que usan apps SaaS sin que la organización lo sepa", "Servidores sin luz", "Un tipo de cifrado", "Una nube privada"], c: 0, e: "Los datos quedan donde nadie los controla." }
      ],
      res: ["SaaS: usas una aplicación lista por internet.", "Ejemplos: correo, ofimática, videollamadas, música, diseño, sistemas empresariales.", "El cliente siempre responde por datos, usuarios y configuración.", "Ventajas: nada que mantener, última versión, pago por usuario.", "Riesgos: dependencia, privacidad, dificultad para salir."]
    },
    {
      id: "13-6", t: "Sin servidor (serverless)", d: "Funciones que solo corren cuando se usan.", min: 30,
      preg: "¿Y si pudieras ejecutar un pedacito de código solo cuando alguien lo necesita, pagando por milisegundos, sin tener ningún servidor encendido esperando?",
      obj: ["Explicar el modelo sin servidor y las funciones como servicio.", "Identificar casos de uso adecuados.", "Reconocer sus limitaciones."],
      txt: `El nombre engaña: **sin servidor** (*serverless*) **sí** usa servidores, pero **tú nunca los ves ni los administras**, y no hay ninguno «encendido esperando» por ti.

## Funciones como servicio (FaaS)
La forma más conocida es **FaaS** (funciones como servicio): escribes una **función** pequeña (un pedazo de código que hace una sola cosa) y defines **qué evento** la activa:
- Alguien sube una foto → la función crea una miniatura.
- Llega una petición a cierta dirección → la función responde con datos.
- Son las 3:00 a. m. → la función genera el reporte del día.
- Llega un mensaje a una cola → la función lo procesa.

El proveedor **ejecuta la función solo cuando ocurre el evento**, en algún servidor de su elección, y la apaga al terminar. Ejemplos: AWS Lambda, Google Cloud Functions o Azure Functions.

## Cómo se paga
Por **número de ejecuciones** y por **tiempo de ejecución** (en milisegundos). Si nadie usa tu función, **pagas casi nada**. Si de pronto la usan un millón de veces, el proveedor ejecuta **muchas copias en paralelo** automáticamente.

## Ventajas
- **Cero administración** de servidores.
- **Escala automática**, desde cero hasta miles de ejecuciones simultáneas.
- **Muy barato** para cargas irregulares o pequeñas.

## Limitaciones
- **Arranque en frío:** si la función no se ha usado en un rato, la primera ejecución tarda un poco más (de milisegundos a algunos segundos) mientras el proveedor la prepara.
- **Tiempo máximo:** cada ejecución tiene un límite (por ejemplo, unos minutos); no sirve para procesos larguísimos.
- **Sin memoria entre ejecuciones:** todo lo que deba recordarse va a una base de datos o almacenamiento.
- **Más difícil de depurar** y de mover a otro proveedor.
- Con mucho uso constante, puede salir **más caro** que tener servidores encendidos.

## Otros servicios «sin servidor»
La idea se extendió: bases de datos sin servidor, almacenamiento de objetos o colas de mensajes, que también escalan solos y se cobran por uso.`,
      ej: { tit: "Miniaturas de fotos", txt: `Una red social escolar recibe fotos subidas por estudiantes y necesita una versión pequeña de cada una.
- **Con un servidor:** una máquina encendida 24 horas esperando fotos, aunque solo lleguen 200 al día.
- **Sin servidor:** una función que se activa cada vez que llega una foto y tarda 300 ms en crear la miniatura. 200 fotos × 0,3 s = **1 minuto de cómputo al día**. El costo es casi cero, y si un día llegan 50 000 fotos, escala sola.` },
      sim: "S17",
      vida: "Muchas acciones automáticas de las apps (redimensionar una foto, enviar una notificación, procesar un pago) probablemente corren como funciones sin servidor.",
      err: ["Pensar que «sin servidor» significa que no hay servidores.", "Usar funciones para procesos que duran horas.", "Creer que siempre es lo más barato: con uso constante y alto puede no serlo."],
      ejer: [["¿Qué es una función como servicio?", "Un pedazo de código que el proveedor ejecuta solo cuando ocurre un evento, sin que administres servidores."], ["Da dos ejemplos de eventos que activan funciones.", "Subir un archivo, recibir una petición web, una hora programada, un mensaje en una cola."], ["¿Qué es el arranque en frío?", "El retraso extra de la primera ejecución de una función que no se usaba, mientras el proveedor la prepara."]],
      quiz: [
        { t: "vf", p: "En el modelo sin servidor no existen servidores.", c: false, e: "Existen, pero los administra el proveedor y no hay ninguno esperando por ti." },
        { t: "om", p: "¿Cómo se paga una función sin servidor?", o: ["Por ejecuciones y milisegundos de ejecución", "Por mes, aunque no se use", "Por número de pantallas", "Es siempre gratis"], c: 0, e: "Si nadie la usa, casi no pagas." },
        { t: "om", p: "¿Para qué es poco adecuado el modelo sin servidor?", o: ["Procesos que duran horas sin parar", "Crear miniaturas de fotos", "Responder peticiones esporádicas", "Tareas programadas cortas"], c: 0, e: "Tiene límites de tiempo por ejecución." },
        { t: "om", p: "¿Qué activa una función sin servidor?", o: ["Un evento, como subir una foto", "Encender el monitor", "Nada, corre siempre", "El usuario final la instala"], c: 0, e: "Se ejecuta solo cuando ocurre el evento." },
        { t: "om", p: "¿Qué hace el proveedor si una función se usa un millón de veces de golpe?", o: ["Ejecuta muchas copias en paralelo automáticamente", "La bloquea para siempre", "Te pide comprar servidores", "Nada"], c: 0, e: "Escala automáticamente." }
      ],
      res: ["Sin servidor: el proveedor administra todo y no hay nada esperando encendido.", "FaaS: funciones que se ejecutan ante eventos.", "Se paga por ejecución y milisegundos; escala automáticamente.", "Limitaciones: arranque en frío, tiempo máximo, sin memoria entre ejecuciones.", "Ideal para cargas pequeñas o irregulares."]
    },
    {
      id: "13-7", t: "Nube pública, privada, híbrida y multinube", d: "Ventajas, ejemplos y soberanía de datos.", min: 35,
      preg: "Un hospital quiere las ventajas de la nube, pero la ley le exige proteger muchísimo los expedientes médicos. ¿Qué tipo de nube le conviene?",
      obj: ["Distinguir los modelos de despliegue de la nube.", "Relacionar cada modelo con casos de uso.", "Explicar la soberanía de datos y su efecto en las decisiones."],
      txt: `Además del **modelo de servicio** (IaaS, PaaS, SaaS), hay que decidir **dónde** y **para quién** está la nube: el **modelo de despliegue**.

## Nube pública
Los recursos pertenecen a un **proveedor** y los comparten **muchos clientes** (cada uno aislado de los demás), por internet. Es lo que ofrecen AWS, Azure, Google Cloud y otros.
- ✓ Sin inversión inicial, escala enorme, pago por uso, muchos servicios listos.
- ✗ Menos control; los datos están en infraestructura de otra empresa.

## Nube privada
Una nube **para una sola organización**: sus propios centros de datos (o espacio dedicado en el de un proveedor) con las mismas tecnologías de la nube (autoservicio, virtualización, elasticidad).
- ✓ Más control y aislamiento; útil para datos muy sensibles o requisitos legales estrictos.
- ✗ Requiere inversión y personal; la elasticidad está limitada a lo que la organización compró.

## Nube comunitaria
Compartida por **un grupo de organizaciones** con necesidades parecidas (por ejemplo, varias universidades o dependencias de gobierno).

## Nube híbrida
**Combina** nube pública y privada (o servidores propios), conectadas entre sí, y usa cada una para lo que mejor sabe hacer. Es el modelo **más común** en empresas grandes.
- Ejemplo: los expedientes médicos en la nube privada; la página web, las citas en línea y el análisis de datos anonimizados en la nube pública.

## Multinube
Usar **varios proveedores** de nube pública a la vez (por ejemplo, uno para máquinas virtuales y otro para inteligencia artificial), para aprovechar lo mejor de cada uno o no depender de uno solo. A cambio, es más complejo de administrar.

## Soberanía de datos
Muchos países tienen leyes que exigen que ciertos datos (de gobierno, salud, finanzas o personales) se guarden **dentro del país** o cumplan reglas especiales (como el Reglamento General de Protección de Datos en la Unión Europea, que aplica en España). Por eso los proveedores abren **regiones** en distintos países (lección 13.8) y algunas organizaciones eligen nubes privadas o «soberanas».

| Modelo | Para quién | Ejemplo |
|---|---|---|
| Pública | muchos clientes | una startup |
| Privada | una organización | un banco |
| Comunitaria | un grupo con necesidades comunes | red de universidades |
| Híbrida | combinación | un hospital |
| Multinube | varios proveedores públicos | una empresa global |`,
      ej: { tit: "El hospital", txt: `- **Nube privada** (o servidores propios en el país): expedientes clínicos, por ley y por sensibilidad.
- **Nube pública** (región del mismo país): portal de citas en línea, que en temporada de vacunación recibe 20 veces más visitas; escala sin comprar servidores.
- **SaaS:** correo y videollamadas para el personal.
- **Conexión segura** entre todo: es una **nube híbrida**.` },
      vida: "Cuando aceptes las condiciones de una app de salud o de un banco, busca en qué país dicen guardar tus datos: es la soberanía de datos en la práctica.",
      err: ["Pensar que nube privada significa «más segura» automáticamente: depende de cómo se administre.", "Creer que una empresa debe elegir un solo modelo: lo común es el híbrido.", "Ignorar las leyes de datos al elegir dónde guardar información sensible."],
      ejer: [["¿Qué diferencia hay entre nube pública y privada?", "La pública es de un proveedor y la comparten muchos clientes; la privada es para una sola organización."], ["¿Qué es una nube híbrida?", "La combinación conectada de nube pública con nube privada o servidores propios."], ["¿Qué es la multinube?", "Usar varios proveedores de nube pública a la vez."]],
      quiz: [
        { t: "om", p: "¿Qué modelo de despliegue es más común en empresas grandes?", o: ["Híbrido", "Solo privado", "Ninguno", "Solo servidores en casa"], c: 0, e: "Combinan lo mejor de cada uno." },
        { t: "om", p: "¿Qué es la nube pública?", o: ["Recursos de un proveedor compartidos por muchos clientes aislados", "Una nube donde todos ven tus datos", "Una nube del gobierno", "Una red social"], c: 0, e: "«Pública» no significa que tus datos sean públicos." },
        { t: "vf", p: "En la nube pública, tus datos pueden verlos los demás clientes.", c: false, e: "Cada cliente está aislado." },
        { t: "om", p: "¿Qué es la soberanía de datos?", o: ["Leyes que exigen guardar ciertos datos en el país o bajo reglas especiales", "Un tipo de virus", "Un proveedor", "Una contraseña"], c: 0, e: "Influye en dónde se guardan los datos." },
        { t: "om", p: "Una empresa usa un proveedor para máquinas virtuales y otro para IA. ¿Qué modelo es?", o: ["Multinube", "Privada", "Comunitaria", "On-premises"], c: 0, e: "Varios proveedores públicos." }
      ],
      res: ["Pública: de un proveedor, compartida por muchos clientes aislados.", "Privada: para una sola organización.", "Comunitaria: para un grupo con necesidades comunes.", "Híbrida: combinación conectada (la más común); multinube: varios proveedores.", "La soberanía de datos influye en dónde se guarda la información."]
    },
    {
      id: "13-8", t: "Grandes proveedores y regiones", d: "AWS, Azure, Google Cloud y otros; zonas de disponibilidad.", min: 30,
      preg: "Al crear un servidor en la nube te preguntan: «¿En qué región?». ¿Qué cambia si eliges São Paulo, Querétaro o Madrid?",
      obj: ["Conocer a los principales proveedores de nube pública.", "Explicar qué son las regiones y las zonas de disponibilidad.", "Elegir una región según latencia, leyes y costo."],
      txt: `## Los grandes proveedores
El mercado de la nube pública está dominado por pocas empresas {dato} (Synergy Research Group, 2025):
| Proveedor | Participación aproximada |
|---|---|
| **Amazon Web Services (AWS)** | alrededor de 30 % |
| **Microsoft Azure** | alrededor de 20 % |
| **Google Cloud** | alrededor de 12 % |
| Otros (Alibaba Cloud, Oracle, IBM, proveedores regionales…) | el resto |

Además hay proveedores más pequeños y regionales, y muchos de **hosting** que ofrecen servicios de nube sencillos.

## Regiones
Una **región** es una zona geográfica (normalmente una ciudad o área metropolitana) donde el proveedor tiene **varios centros de datos**. Por ejemplo, regiones en **São Paulo**, **Querétaro**, **Santiago**, **Madrid** y muchas otras en el mundo. Al crear un recurso, eliges la región.

## Zonas de disponibilidad
Dentro de cada región hay **varias zonas de disponibilidad**: grupos de centros de datos **separados físicamente** (a varios kilómetros), con energía, enfriamiento y red **independientes**, pero conectados con fibra de muy baja latencia. Si un centro de datos sufre un incendio o un corte, los servicios distribuidos en **otra zona** siguen funcionando (lección 11.5).

## Cómo elegir la región
1. **Latencia:** lo más **cerca de tus usuarios**. Para usuarios en México, una región en Querétaro tendrá menos latencia que una en Virginia.
2. **Leyes:** si los datos deben quedarse en el país o en cierta región (soberanía de datos).
3. **Servicios disponibles:** no todas las regiones tienen todos los servicios.
4. **Precio:** el mismo servidor puede costar distinto según la región.
5. **Recuperación ante desastres:** para servicios críticos, una **segunda región** de respaldo lejos de la primera.

## Estructura en capas
\`\`\`
Proveedor
 └ Región (ciudad)
    └ Zonas de disponibilidad (2 a 6 grupos de centros de datos)
       └ Centros de datos
          └ Racks → servidores → máquinas virtuales
\`\`\`

## Más allá de las regiones
Los proveedores también tienen **ubicaciones de borde** (CDN, lección 7.8) en muchas más ciudades, para entregar contenido cerca de los usuarios, y **zonas locales** pequeñas para servicios de muy baja latencia.`,
      ej: { tit: "Elegir región para una app chilena", txt: `Una app de pagos con usuarios en Chile:
- **Región principal:** Santiago (latencia baja para sus usuarios y cumplimiento de normas locales).
- **Dos zonas de disponibilidad** dentro de Santiago, con la base de datos replicada entre ellas.
- **Región de respaldo:** São Paulo, con copias de los datos, por si un desastre afecta toda la región principal.
- **CDN** para las imágenes de la app.` },
      vida: "Algunas apps muestran en su política de privacidad en qué regiones guardan los datos. Si vives en Latinoamérica o España, es probable que sea en alguna de las regiones mencionadas.",
      err: ["Elegir una región lejana a tus usuarios sin necesidad.", "Pensar que una región es un solo edificio: son varios centros de datos en zonas separadas.", "Poner todo en una sola zona de disponibilidad y creer que es tolerante a fallas."],
      ejer: [["¿Qué es una región de nube?", "Una zona geográfica donde el proveedor tiene varios centros de datos, que se elige al crear recursos."], ["¿Qué es una zona de disponibilidad?", "Un grupo de centros de datos dentro de una región, físicamente separado y con energía y red independientes."], ["Menciona tres criterios para elegir región.", "Latencia hacia los usuarios, leyes de datos, servicios disponibles, precio y recuperación ante desastres."]],
      quiz: [
        { t: "om", p: "¿Qué proveedor tiene la mayor participación del mercado de nube pública?", o: ["Amazon Web Services", "Una empresa de telefonía", "Un banco", "Una red social"], c: 0, e: "Alrededor del 30 % (2025)." },
        { t: "om", p: "¿Para qué sirven las zonas de disponibilidad?", o: ["Para que una falla en un centro de datos no detenga el servicio si está repartido en otra zona", "Para cobrar más", "Para tener más pantallas", "Para el wifi"], c: 0, e: "Son centros separados con recursos independientes." },
        { t: "vf", p: "Elegir una región cercana a tus usuarios reduce la latencia.", c: true, e: "La distancia importa (lección 7.1)." },
        { t: "om", p: "¿Qué criterio legal puede obligarte a elegir cierta región?", o: ["La soberanía de datos", "El color del logo", "El idioma del panel", "Ninguno"], c: 0, e: "Algunas leyes exigen guardar datos en el país." },
        { t: "om", p: "¿Qué hay dentro de una región?", o: ["Varias zonas de disponibilidad con centros de datos", "Un solo servidor", "Solo cables submarinos", "Usuarios"], c: 0, e: "Proveedor → región → zonas → centros de datos." }
      ],
      res: ["AWS, Azure y Google Cloud dominan la nube pública.", "Región: zona geográfica con varios centros de datos.", "Zonas de disponibilidad: centros separados e independientes dentro de una región.", "Elige región por latencia, leyes, servicios, precio y respaldo.", "Para servicios críticos: varias zonas y una región de respaldo."]
    },
    {
      id: "13-9", t: "Costos y cómo elegir", d: "Pago por uso, sorpresas en la factura y responsabilidad compartida.", min: 40,
      preg: "Una estudiante dejó una prueba en la nube encendida durante las vacaciones y le llegó una factura de cientos de dólares. ¿Cómo pudo evitarlo?",
      obj: ["Identificar los componentes del costo de la nube.", "Aplicar medidas para controlar el gasto.", "Explicar el modelo de responsabilidad compartida y usar criterios para elegir un modelo."],
      txt: `## De qué se compone la factura
1. **Cómputo:** horas o segundos de máquinas virtuales, funciones o contenedores.
2. **Almacenamiento:** GB guardados al mes (discos, objetos, respaldos).
3. **Transferencia de datos:** normalmente **entrar** datos es gratis, pero **sacarlos** hacia internet se cobra por GB (*egress*). Para servicios con mucho video o descargas, puede ser el costo principal.
4. **Servicios administrados:** bases de datos, IA, balanceadores… cada uno con su tarifa.
5. **Soporte** y licencias.

## Las sorpresas más comunes
- Recursos **olvidados encendidos** (máquinas de prueba, discos, IP reservadas).
- **Tráfico de salida** no previsto (un archivo que se volvió viral).
- **Escalado automático sin límite** ante un pico o un ataque.
- **Credenciales robadas:** atacantes que usan tu cuenta para minar criptomonedas.

## Cómo controlar el gasto
- **Presupuestos y alertas:** que te avise al llegar al 50 %, 80 % y 100 % de lo previsto.
- **Apagar o borrar** lo que no se usa; programar el apagado nocturno de entornos de prueba.
- **Etiquetar** cada recurso con su proyecto y responsable.
- **Elegir el tamaño adecuado** (no la máquina más grande «por si acaso»).
- **Compromisos o reservas** para cargas constantes (descuentos por comprometerse uno o tres años).
- **Proteger la cuenta** con verificación en dos pasos.

## Responsabilidad compartida
La seguridad en la nube es **compartida**:
| Modelo | Responsabilidad del proveedor | Responsabilidad del cliente |
|---|---|---|
| IaaS | edificio, hardware, red física, virtualización | sistema operativo, programas, datos, accesos, configuración |
| PaaS | lo anterior + sistema y entorno | código, datos, accesos, configuración |
| SaaS | casi todo | **datos, usuarios, accesos y configuración** |

En **todos** los modelos, el cliente responde por sus **datos** y por **quién puede entrar**. La mayoría de las fugas en la nube se deben a **configuraciones del cliente** (almacenamientos públicos por error, contraseñas débiles), no a fallas del proveedor.

## Cómo elegir
1. **¿Existe ya un SaaS** que haga lo que necesito? Úsalo.
2. Si debo crear mi aplicación, **¿un PaaS** la soporta? Empieza ahí.
3. Si necesito control total o tengo sistemas existentes, **IaaS**.
4. Si la carga es constante, grande y predecible, compara con **servidores propios** (herramienta [H9](#/herramienta/H9)).
5. Considera **leyes, latencia, costo total y facilidad para salir**.`,
      ej: { tit: "La factura de vacaciones", txt: `Una máquina virtual potente de prueba (2 $/hora) quedó encendida 3 semanas:
- 21 días × 24 h × 2 $ = **1 008 $**.
Con una **alerta de presupuesto** de 50 $ y un **apagado automático** programado a las 20:00, la prueba habría costado unos 40 $. Calcula escenarios propios con la herramienta de abajo.` },
      herr: "H9",
      vida: "Si alguna vez abres una cuenta de prueba en la nube, lo primero que debes hacer es crear una alerta de presupuesto y activar la verificación en dos pasos.",
      err: ["Dejar recursos de prueba encendidos.", "Olvidar el costo de sacar datos hacia internet.", "Creer que la seguridad es solo responsabilidad del proveedor."],
      ejer: [["¿Qué es el costo de egress?", "El cobro por los datos que salen de la nube hacia internet."], ["Da tres formas de controlar el gasto en la nube.", "Alertas de presupuesto, apagar lo que no se usa, elegir el tamaño adecuado, etiquetar recursos, compromisos para cargas constantes."], ["En SaaS, ¿de qué sigue siendo responsable el cliente?", "De sus datos, usuarios, accesos y configuración."]],
      quiz: [
        { t: "num", p: "Una máquina virtual cuesta 1,5 $ por hora y queda encendida 10 días completos. ¿Cuánto cuesta?", r: 360, e: "10 × 24 × 1,5 = 360 $." },
        { t: "om", p: "¿Qué suele cobrarse en la nube: meter datos o sacarlos hacia internet?", o: ["Sacarlos (egress)", "Meterlos", "Ninguno", "Ambos siempre igual"], c: 0, e: "La salida de datos suele tener costo." },
        { t: "vf", p: "La mayoría de las fugas de datos en la nube se deben a configuraciones del cliente.", c: true, e: "Por eso importa la responsabilidad compartida.", crit: true },
        { t: "om", p: "¿Qué medida evita sorpresas en la factura?", o: ["Alertas de presupuesto", "Usar siempre la máquina más grande", "Compartir la contraseña", "No revisar el consumo"], c: 0, e: "Te avisan antes de gastar de más." },
        { t: "om", p: "Para un nuevo sistema, ¿cuál es un buen orden para considerar opciones?", o: ["SaaS → PaaS → IaaS → servidores propios", "Siempre servidores propios primero", "IaaS siempre", "Al azar"], c: 0, e: "Empieza por lo que menos tengas que administrar." }
      ],
      res: ["La factura: cómputo, almacenamiento, salida de datos, servicios y soporte.", "Sorpresas: recursos olvidados, tráfico inesperado, escalado sin límite, cuentas robadas.", "Controla con alertas, apagados, tamaños adecuados y etiquetas.", "Responsabilidad compartida: el cliente siempre responde por datos y accesos.", "Elige empezando por SaaS, luego PaaS, IaaS y propio."]
    }
  ]
});
