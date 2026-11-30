// M1. De la célula a los sistemas
registrarModulo({
  id: "m1", n: 1, nivel: 1, titulo: "De la célula a los sistemas", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo se organiza el cuerpo (célula → tejido → órgano → sistema), qué es la homeostasis y cómo funcionan el sistema óseo, el muscular y la piel.",
  vida: ["Por qué sudas al correr y tiritas al salir de la alberca.", "Por qué se te «duerme» una pierna si te sientas sobre ella.", "Por qué una herida pequeña se cierra sola en unos días."],
  actividades: ["Usar la simulación [Mapa interactivo del cuerpo](#/simulacion/S1) para ubicar los órganos de cada sistema.", "Probar el [Termostato de la homeostasis](#/simulacion/S2) con frío, calor y ejercicio.", "Contar los huesos y articulaciones de tu mano moviendo cada dedo."],
  sims: ["S1", "S2"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min) sacadas de las lecciones. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena del nivel más pequeño al más grande.", o: ["Célula", "Tejido", "Órgano", "Sistema", "Organismo"], e: "Las células forman tejidos, los tejidos forman órganos, los órganos forman sistemas y todos juntos, el organismo.", lec: "1-3" },
    { t: "diag", p: "Señala en el diagrama un hueso.", c: "hueso", e: "El fémur, el hueso del muslo, es el más largo del cuerpo.", lec: "1-5" },
    { t: "rel", p: "Relaciona cada parte de la célula con su función.", pares: [["Núcleo", "Guarda el ADN"], ["Mitocondria", "Produce ATP"], ["Membrana", "Controla qué entra y sale"]], e: "Núcleo = información; mitocondria = energía; membrana = puerta.", lec: "1-2" },
    { t: "om", p: "Tienes fiebre y escalofríos aunque la habitación esté templada. ¿Qué está pasando?", o: ["El termostato del cerebro subió su punto de ajuste para combatir una infección", "La homeostasis dejó de existir", "Tienes demasiada agua", "Los huesos producen calor"], c: 0, e: "En la fiebre el hipotálamo sube el punto de ajuste; por eso sientes frío y tiemblas hasta alcanzar la nueva temperatura.", lec: "1-4" }
  ],
  lecciones: [
    {
      id: "1-1", t: "Tu cuerpo, una ciudad de 30 billones de células", d: "Describir el cuerpo como una ciudad de «barrios» que cooperan.", min: 30,
      preg: "Si tu cuerpo fuera una ciudad, ¿quién sería la central eléctrica, quién el correo y quién el servicio de limpieza?",
      obj: ["Estimar cuántas células tiene el cuerpo y de cuántos tipos.", "Explicar el cuerpo con la analogía de una ciudad.", "Nombrar los principales sistemas del cuerpo."],
      txt: `Un adulto tiene unos **30 billones de células** (30 000 000 000 000) de más de 200 tipos distintos. Casi 85 % de ellas son glóbulos rojos de la sangre. Además, en tu intestino viven unos 38 billones de bacterias: ¡hay más bacterias que células tuyas!

## La analogía de la ciudad
| En la ciudad | En el cuerpo | Sistema |
|---|---|---|
| Ayuntamiento y teléfonos | Cerebro y nervios | Nervioso |
| Mensajes por correo | Hormonas en la sangre | Endocrino |
| Calles y camiones repartidores | Corazón, arterias y venas | Circulatorio |
| Ventilación | Pulmones | Respiratorio |
| Mercado y cocina | Estómago e intestinos | Digestivo |
| Planta de tratamiento de agua | Riñones e hígado | Urinario / excretor |
| Policía y bomberos | Glóbulos blancos | Inmunitario |
| Edificios y grúas | Huesos y músculos | Óseo y muscular |
| Muralla | Piel | Tegumentario |
| Centrales eléctricas | Mitocondrias | (en cada célula) |

Ninguna parte trabaja sola. Cuando corres, el cerebro manda la orden, los músculos tiran de los huesos, los pulmones meten más oxígeno, el corazón lo reparte más rápido, el hígado suelta glucosa y la piel suda para enfriarte.

## Las células se renuevan
Muchas células se reemplazan constantemente: las del intestino duran pocos días, los glóbulos rojos unos 120 días y la piel se renueva en unas semanas. Otras, como la mayoría de las neuronas, te acompañan casi toda la vida. Por eso lo que comes, cómo duermes y cuánto te mueves importan: son la materia prima y el mantenimiento de tu ciudad.`,
      idea: { t: "El cuerpo es un conjunto de billones de células especializadas que cooperan en sistemas; ningún sistema funciona aislado.", ev: "solida" },
      vida: "- Al subir corriendo las escaleras sientes a la vez el corazón acelerado, la respiración agitada y calor: son varios sistemas trabajando juntos.\n- Después de comer te da sueño porque la sangre y la energía se concentran en la digestión y cambian algunas hormonas.",
      act: { t: "Dibuja tu ciudad", seg: "verde", pasos: ["En una hoja, dibuja una ciudad con 8 edificios.", "Ponle a cada edificio el nombre de un sistema del cuerpo.", "Traza flechas entre los que colaboran (por ejemplo, respiratorio → circulatorio).", "Compara con el [Mapa interactivo del cuerpo](#/simulacion/S1)."], obs: "Verás que casi todos los sistemas se conectan con el circulatorio y el nervioso." },
      sim: "S1",
      mitos: [["Solo usamos el 10 % del cerebro.", "Las imágenes del cerebro muestran actividad en todas sus regiones a lo largo del día; ninguna parte está «apagada»."]],
      err: ["Pensar que cada órgano trabaja por su cuenta.", "Creer que las bacterias del cuerpo siempre son dañinas: la mayoría son útiles."],
      ejer: [["¿Qué sistema sería el «correo» del cuerpo y por qué?", "El endocrino: envía mensajes (hormonas) por la sangre que llegan a órganos lejanos."], ["Nombra tres sistemas que se activan cuando corres.", "Nervioso, muscular, respiratorio, circulatorio (también el tegumentario por el sudor)."]],
      quiz: [
        { t: "om", p: "¿Aproximadamente cuántas células tiene un adulto?", o: ["30 billones", "30 mil", "30 millones", "300"], c: 0, e: "Se estima que unos 30 billones, la mayoría glóbulos rojos." },
        { t: "om", p: "En la analogía de la ciudad, ¿qué serían las mitocondrias?", o: ["Las centrales eléctricas", "La muralla", "La policía", "El correo"], c: 0, e: "Las mitocondrias producen el ATP, la energía de la célula." },
        { t: "vf", p: "En el cuerpo hay aproximadamente tantas bacterias como células humanas, o más.", c: true, e: "Se calcula que hay unos 38 billones de bacterias, sobre todo en el intestino." },
        { t: "om", p: "¿Qué sistema funciona como la «policía» del cuerpo?", o: ["El inmunitario", "El óseo", "El digestivo", "El respiratorio"], c: 0, e: "Los glóbulos blancos y otras defensas protegen contra microbios." },
        { t: "mito", p: "«Solo usamos el 10 % del cerebro.»", c: false, e: "Es un mito: todas las regiones del cerebro tienen funciones y se usan." }
      ],
      res: ["Tienes unos 30 billones de células de más de 200 tipos.", "Se organizan en sistemas con funciones distintas.", "Los sistemas cooperan constantemente.", "Muchas células se renuevan; por eso los hábitos importan.", "Viven más bacterias que células humanas en tu cuerpo, la mayoría útiles."]
    },
    {
      id: "1-2", e: true, t: "La célula: la unidad de la vida", d: "Nombrar membrana, núcleo, ADN y mitocondria y su función.", min: 40,
      preg: "Una célula es tan pequeña que caben unas 10 000 en la cabeza de un alfiler. ¿Cómo puede algo tan pequeño estar vivo?",
      obj: ["Nombrar las partes principales de una célula humana.", "Explicar la función de la membrana, el núcleo y la mitocondria.", "Relacionar el ADN con la fabricación de proteínas."],
      txt: `La [[célula]] es la unidad más pequeña que está viva: come, produce energía, se repara, se comunica y muchas se dividen.

## Las partes principales
- **Membrana celular:** una capa doble de grasa (fosfolípidos) con «puertas» de proteína. Decide qué entra (glucosa, oxígeno, agua) y qué sale (desechos). Por eso necesitamos grasas en la dieta.
- **Citoplasma:** el líquido gelatinoso donde ocurren miles de reacciones químicas.
- **Núcleo:** guarda el [[ADN]], las instrucciones para fabricar todas las proteínas del cuerpo. Si estiraras el ADN de una sola célula, mediría unos 2 metros.
- **[[Mitocondria|Mitocondrias]]:** las centrales de energía. Usan oxígeno y nutrientes para fabricar [[ATP]]. Una célula de músculo puede tener miles.
- **Ribosomas:** las «fábricas» que leen las instrucciones del ADN y arman proteínas.
- **Lisosomas:** el servicio de reciclaje: rompen piezas viejas.

## Del ADN a la proteína
El ADN es como un recetario. Cuando la célula necesita una proteína (por ejemplo, insulina o una fibra de músculo), copia la receta en una molécula llamada ARN mensajero, que viaja a los ribosomas. Allí se unen [[aminoácido|aminoácidos]] en el orden correcto. Por eso las proteínas de la comida importan: aportan esos aminoácidos.

## Células especializadas
| Célula | Forma | Para qué |
|---|---|---|
| Glóbulo rojo | Disco sin núcleo | Llevar oxígeno |
| Neurona | Larga, con ramas | Enviar señales eléctricas |
| Fibra muscular | Alargada, con muchas mitocondrias | Contraerse |
| Célula de grasa | Gota grande | Guardar energía |
| Célula del intestino | Con microvellosidades | Absorber nutrientes |`,
      idea: { t: "Cada célula tiene una membrana que controla lo que entra, un núcleo con instrucciones (ADN) y mitocondrias que fabrican energía (ATP).", ev: "solida" },
      vida: "- Cuando entrenas, tus músculos fabrican más mitocondrias: por eso con el tiempo te cansas menos.\n- Las proteínas que comes se rompen en aminoácidos que tus células usan para fabricar sus propias proteínas.",
      act: { t: "Célula comestible (o en dibujo)", seg: "verde", pasos: ["Toma un plato hondo con gelatina o dibuja un círculo grande.", "Pon una fruta redonda como núcleo.", "Usa uvas o frijoles como mitocondrias y granos de arroz como ribosomas.", "Etiqueta cada parte con su función."], obs: "Si la haces con gelatina, la gelatina representa el citoplasma y el plato, la membrana." },
      mitos: [["Las células son todas iguales.", "Hay más de 200 tipos con formas muy distintas según su trabajo."]],
      err: ["Confundir ADN con proteína: el ADN es la receta; la proteína es el platillo.", "Pensar que solo los músculos tienen mitocondrias: casi todas las células tienen."],
      ejer: [["¿Por qué un glóbulo rojo no tiene núcleo?", "Para dejar más espacio a la hemoglobina, que transporta oxígeno."], ["¿Qué parte de la célula decide qué entra y qué sale?", "La membrana celular."], ["¿Para qué sirven los ribosomas?", "Para fabricar proteínas siguiendo las instrucciones del ADN."]],
      quiz: [
        { t: "om", p: "¿Qué parte de la célula produce ATP?", o: ["La mitocondria", "El núcleo", "La membrana", "El lisosoma"], c: 0, e: "La mitocondria usa oxígeno y nutrientes para producir ATP." },
        { t: "om", p: "¿Dónde se guarda el ADN?", o: ["En el núcleo", "En la membrana", "En el sudor", "En los ribosomas"], c: 0, e: "El ADN está en el núcleo (y un poco en las mitocondrias)." },
        { t: "vf", p: "La membrana celular está hecha principalmente de grasas.", c: true, e: "Es una doble capa de fosfolípidos con proteínas." },
        { t: "rel", p: "Relaciona cada célula con su trabajo.", pares: [["Glóbulo rojo", "Lleva oxígeno"], ["Neurona", "Envía señales"], ["Fibra muscular", "Se contrae"]], e: "La forma de cada célula se adapta a su función." },
        { t: "om", p: "¿Qué usan los ribosomas para fabricar proteínas?", o: ["Aminoácidos", "Glucosa", "Sal", "Agua solamente"], c: 0, e: "Unen aminoácidos en el orden que indica el ADN." }
      ],
      res: ["La célula es la unidad básica de la vida.", "La membrana controla lo que entra y sale.", "El núcleo guarda el ADN; los ribosomas fabrican proteínas.", "Las mitocondrias producen ATP.", "Hay más de 200 tipos de células especializadas."]
    },
    {
      id: "1-3", e: true, t: "Tejidos, órganos y sistemas", d: "Clasificar los 4 tipos de tejido y relacionar órganos con su sistema.", min: 30,
      preg: "El corazón está hecho de músculo, pero también tiene nervios, grasa y una capa que lo envuelve. ¿Cómo se organizan tantas piezas?",
      obj: ["Nombrar los cuatro tipos de tejido.", "Explicar la diferencia entre tejido, órgano y sistema.", "Relacionar órganos con el sistema al que pertenecen."],
      txt: `## Los niveles de organización
1. **Célula:** una neurona, una fibra muscular.
2. **[[Tejido]]:** un grupo de células parecidas que trabajan juntas.
3. **Órgano:** una estructura formada por varios tejidos con una función (corazón, estómago, piel).
4. **Sistema:** un conjunto de órganos que cooperan (sistema digestivo).
5. **Organismo:** tú, con todos tus sistemas.

## Los cuatro tejidos
| Tejido | Qué hace | Ejemplo |
|---|---|---|
| Epitelial | Cubre y protege; absorbe y secreta | Piel, revestimiento del intestino |
| Conectivo | Une, sostiene, guarda | Hueso, cartílago, grasa, sangre, tendones |
| Muscular | Se contrae y produce movimiento | Bíceps, corazón, pared del estómago |
| Nervioso | Recibe y transmite señales | Cerebro, nervios |

Sí: la **sangre** es un tejido conectivo líquido.

## Un órgano, muchos tejidos
El estómago tiene epitelio por dentro (fabrica jugos), músculo liso que lo mueve, tejido conectivo que lo sostiene y nervios que lo controlan. Lo mismo pasa con casi todos los órganos.

## Los sistemas principales
Nervioso, endocrino, circulatorio, linfático-inmunitario, respiratorio, digestivo, urinario, muscular, óseo, tegumentario (piel) y reproductor. Algunos órganos pertenecen a dos sistemas: el **páncreas** produce jugos digestivos y también insulina (endocrino).`,
      idea: { t: "El cuerpo se organiza en niveles: células → tejidos → órganos → sistemas → organismo; cada órgano combina varios tejidos.", ev: "solida" },
      vida: "- Una cortada superficial solo daña epitelio y se cierra rápido; una profunda llega a tejido conectivo y vasos y tarda más.\n- Cuando te tuerces el tobillo se lastiman ligamentos: tejido conectivo con poca irrigación, por eso sana despacio.",
      act: { t: "Busca los cuatro tejidos en ti", seg: "verde", pasos: ["Toca tu piel: epitelial.", "Tócate la oreja y dóblala con cuidado: cartílago (conectivo).", "Aprieta el puño y siente el antebrazo: muscular.", "Cierra los ojos y toca tu mano con un lápiz: lo sientes gracias al tejido nervioso."], obs: "En menos de un minuto usaste los cuatro tejidos." },
      err: ["Pensar que la sangre no es un tejido.", "Creer que un órgano está hecho de un solo tejido."],
      ejer: [["¿A qué tipo de tejido pertenece la grasa?", "Al tejido conectivo (tejido adiposo)."], ["¿Por qué el páncreas pertenece a dos sistemas?", "Produce jugos digestivos (digestivo) y hormonas como la insulina (endocrino)."]],
      quiz: [
        { t: "om", p: "¿Cuál NO es uno de los cuatro tejidos básicos?", o: ["Tejido metálico", "Epitelial", "Conectivo", "Nervioso"], c: 0, e: "Los cuatro son epitelial, conectivo, muscular y nervioso." },
        { t: "vf", p: "La sangre es un tejido conectivo.", c: true, e: "Es tejido conectivo líquido: células suspendidas en plasma." },
        { t: "ord", p: "Ordena del más pequeño al más grande.", o: ["Célula", "Tejido", "Órgano", "Sistema"], e: "Célula → tejido → órgano → sistema." },
        { t: "om", p: "¿Qué tejido cubre la superficie del cuerpo y el interior del intestino?", o: ["Epitelial", "Muscular", "Óseo", "Nervioso"], c: 0, e: "El epitelio cubre y reviste superficies." },
        { t: "om", p: "¿Qué órgano pertenece al sistema digestivo y al endocrino?", o: ["El páncreas", "El pulmón", "El fémur", "La vejiga"], c: 0, e: "El páncreas produce enzimas digestivas e insulina." }
      ],
      res: ["Hay cinco niveles: célula, tejido, órgano, sistema y organismo.", "Los tejidos básicos son epitelial, conectivo, muscular y nervioso.", "Cada órgano combina varios tejidos.", "La sangre, el hueso y la grasa son tejido conectivo.", "Algunos órganos pertenecen a dos sistemas."]
    },
    {
      id: "1-4", e: true, t: "Homeostasis: el termostato del cuerpo", d: "Explicar la retroalimentación negativa con temperatura, agua y glucosa.", min: 40,
      preg: "Afuera puede hacer 0 °C o 40 °C, pero dentro de tu cuerpo casi siempre hay unos 37 °C. ¿Cómo lo logra?",
      obj: ["Definir homeostasis.", "Explicar la retroalimentación negativa con un ejemplo.", "Describir cómo se regulan la temperatura, el agua y la glucosa."],
      txt: `La [[homeostasis]] es la capacidad del cuerpo de mantener estable su interior aunque el exterior cambie. Mantiene dentro de rangos estrechos la temperatura, el agua, la sal, la glucosa, el oxígeno y la acidez de la sangre.

## Cómo funciona: un termostato
Todo sistema de homeostasis tiene tres partes:
1. **Sensor:** detecta el cambio (sensores de temperatura en piel y cerebro).
2. **Centro de control:** compara con el valor ideal, el «punto de ajuste» (el hipotálamo, en el cerebro).
3. **Efector:** corrige el cambio (glándulas del sudor, vasos sanguíneos, músculos).

Esto se llama **[[retroalimentación negativa]]**: la respuesta va en sentido contrario al cambio. Si sube la temperatura, el cuerpo la baja; si baja, la sube.

## Tres ejemplos
| Variable | Si sube… | Si baja… |
|---|---|---|
| Temperatura (≈ 37 °C) | Sudor y vasos de la piel abiertos (te pones rojo) | Escalofríos, piel de gallina, vasos cerrados (manos frías) |
| Agua | Orinas más y más claro | Sed y orina concentrada (hormona antidiurética) |
| Glucosa (≈ 70–100 mg/dL en ayunas) | El páncreas libera [[insulina]] y las células guardan glucosa | El páncreas libera [[glucagón]] y el hígado suelta glucosa |

## Cuando el termostato cambia o falla
- **Fiebre:** el hipotálamo sube el punto de ajuste para combatir una infección; por eso sientes frío al principio.
- **Golpe de calor:** con calor extremo y esfuerzo, el sistema se satura. Es una emergencia.
- **Diabetes:** la regulación de la glucosa no funciona bien y se necesita tratamiento médico.

Existe también la retroalimentación **positiva**, que amplifica un cambio hasta terminar un proceso (por ejemplo, las contracciones del parto o la coagulación), pero es la excepción.`,
      idea: { t: "La homeostasis usa retroalimentación negativa (sensor → control → efector) para mantener estables la temperatura, el agua y la glucosa.", ev: "solida" },
      vida: "- En verano orinas menos y más oscuro porque pierdes agua sudando.\n- Si te saltas el desayuno, el hígado suelta glucosa para mantenerte en pie, pero puedes sentirte irritable o con hambre intensa.",
      act: { t: "Experimento del termostato", seg: "verde", pasos: ["Toca tus manos y mejillas en una habitación templada.", "Mete las manos en agua fría (no helada) por 30 segundos.", "Observa el color de tus dedos y cómo se sienten.", "Espera 3 minutos y mira cómo recuperan el color.", "Prueba el [Termostato](#/simulacion/S2) en la web."], obs: "Primero se ponen pálidos (vasoconstricción) y después rojos (vuelve la sangre): homeostasis en acción." },
      sim: "S2",
      mitos: [["La temperatura normal es exactamente 37,0 °C para todos.", "Varía entre personas y a lo largo del día (más baja de madrugada, más alta en la tarde), en general entre 36,1 y 37,2 °C."]],
      err: ["Abrigar mucho a alguien con fiebre alta: puede subir aún más la temperatura.", "Pensar que sudar mucho significa «quemar grasa»: es perder agua para enfriarte."],
      consultar: "Busca atención urgente ante fiebre muy alta con confusión o rigidez de cuello, o ante síntomas de golpe de calor (piel caliente y seca, confusión, desmayo).",
      ejer: [["Identifica sensor, control y efector cuando tienes calor.", "Sensor: termorreceptores de la piel y del cerebro. Control: hipotálamo. Efector: glándulas del sudor y vasos de la piel."], ["¿Por qué tiritas al salir de la alberca?", "El agua al evaporarse te enfría; el hipotálamo activa los músculos para producir calor temblando."]],
      quiz: [
        { t: "om", p: "¿Qué es la homeostasis?", o: ["Mantener estable el interior del cuerpo", "Una enfermedad del hígado", "La división de las células", "El crecimiento de los huesos"], c: 0, e: "Es mantener estables la temperatura, el agua, la glucosa, etc." },
        { t: "om", p: "¿Qué parte del cerebro funciona como termostato?", o: ["El hipotálamo", "El cerebelo", "La corteza visual", "La médula espinal"], c: 0, e: "El hipotálamo compara la temperatura con su punto de ajuste." },
        { t: "om", p: "Si la glucosa en sangre baja, el páncreas libera…", o: ["Glucagón", "Insulina", "Melatonina", "Adrenalina solamente"], c: 0, e: "El glucagón ordena al hígado soltar glucosa." },
        { t: "vf", p: "En la retroalimentación negativa la respuesta va en sentido contrario al cambio.", c: true, e: "Si sube algo, el cuerpo lo baja, y al revés." },
        { t: "om", p: "Sudar sirve principalmente para…", o: ["Enfriar el cuerpo", "Quemar grasa", "Eliminar toxinas", "Ganar músculo"], c: 0, e: "El sudor se evapora y se lleva calor." }
      ],
      res: ["La homeostasis mantiene estable el interior del cuerpo.", "Usa sensor, centro de control y efector.", "La retroalimentación negativa corrige en sentido contrario.", "Regula temperatura, agua y glucosa, entre otras.", "Fiebre, golpe de calor y diabetes son ejemplos de cambios o fallas."]
    },
    {
      id: "1-5", t: "El sistema óseo", d: "Explicar sostén, protección, médula ósea y por qué el hueso se renueva.", min: 35,
      preg: "Los huesos parecen piedras secas, pero están vivos. ¿Cómo lo sabemos?",
      obj: ["Enumerar cinco funciones de los huesos.", "Explicar por qué el hueso se renueva.", "Relacionar el ejercicio, el calcio y la vitamina D con huesos fuertes."],
      txt: `Un adulto tiene **206 huesos**; un bebé nace con unos 300 que se van uniendo. Más de la mitad están en las manos y los pies.

## Cinco funciones
1. **Sostén:** son el armazón del cuerpo.
2. **Protección:** el cráneo protege el cerebro; las costillas, el corazón y los pulmones.
3. **Movimiento:** los músculos tiran de ellos como de palancas.
4. **Fábrica de sangre:** la [[médula ósea]] roja produce cada segundo unos 2 millones de glóbulos rojos.
5. **Almacén de minerales:** guardan el 99 % del calcio del cuerpo y lo prestan a la sangre cuando hace falta.

## El hueso está vivo
El hueso tiene vasos, nervios y dos tipos de células que trabajan sin parar: los **osteoclastos** destruyen hueso viejo y los **osteoblastos** fabrican hueso nuevo. Cada año se renueva cerca de un 10 % del esqueleto adulto. Por eso las fracturas sanan.

## Cómo se hacen fuertes
- **Carga y movimiento:** saltar, correr, subir escaleras y hacer fuerza estimulan a los osteoblastos. Los astronautas pierden hueso en el espacio porque no hay peso.
- **Calcio:** lácteos, tortilla de maíz nixtamalizado, sardinas, almendras, verduras de hoja verde.
- **[[Vitamina D]]:** se fabrica en la piel con el sol y ayuda a absorber calcio.
- **La adolescencia es clave:** cerca del 90 % de la masa ósea máxima se alcanza antes de los 20 años.

## Articulaciones
Donde se unen dos huesos hay una articulación. Las móviles (rodilla, hombro) tienen cartílago liso y líquido que lubrica. Los **ligamentos** unen hueso con hueso; los **tendones**, músculo con hueso.`,
      idea: { t: "El hueso es un tejido vivo que se renueva; el movimiento con carga, el calcio y la vitamina D lo fortalecen, sobre todo antes de los 20 años.", ev: "solida" },
      vida: "- Saltar la cuerda o jugar básquetbol fortalece los huesos más que nadar (que no tiene impacto).\n- Las bebidas no sustituyen a la leche ni al agua: un exceso de refresco desplaza alimentos con calcio.",
      act: { t: "Cuenta tus articulaciones", seg: "verde", pasos: ["Abre y cierra la mano despacio.", "Cuenta cuántas partes de cada dedo se doblan por separado.", "Mueve la muñeca en círculos.", "Anota: ¿cuántas articulaciones encontraste en una mano?"], obs: "Cada dedo tiene 3 huesos (el pulgar 2): en una mano y su muñeca hay 27 huesos." },
      mitos: [["Tronarse los dedos causa artritis.", "Los estudios no encuentran relación: el sonido son burbujas de gas en el líquido articular."]],
      err: ["Creer que los huesos dejan de importar después de crecer: se renuevan toda la vida.", "Pensar que solo la leche aporta calcio."],
      consultar: "Consulta si hay dolor de hueso intenso que no mejora, deformidad tras un golpe, o fracturas con golpes muy leves.",
      ejer: [["¿Por qué los astronautas pierden masa ósea?", "Sin gravedad no hay carga sobre los huesos y se estimula menos la formación de hueso nuevo."], ["¿Qué diferencia hay entre tendón y ligamento?", "El tendón une músculo con hueso; el ligamento une hueso con hueso."]],
      quiz: [
        { t: "om", p: "¿Cuántos huesos tiene un adulto?", o: ["206", "100", "500", "52"], c: 0, e: "Un adulto tiene 206; un bebé, unos 300 que se fusionan." },
        { t: "om", p: "¿Dónde se fabrican los glóbulos rojos?", o: ["En la médula ósea roja", "En el estómago", "En los pulmones", "En la piel"], c: 0, e: "La médula ósea roja produce las células de la sangre." },
        { t: "vf", p: "El hueso es un tejido muerto que no cambia.", c: false, e: "Está vivo: osteoclastos y osteoblastos lo renuevan continuamente." },
        { t: "om", p: "¿Qué actividad fortalece más los huesos?", o: ["Saltar y correr", "Estar acostado", "Ver televisión", "Dormir más de 12 horas"], c: 0, e: "El impacto y la carga estimulan la formación de hueso." },
        { t: "diag", p: "Señala el fémur, el hueso del muslo.", c: "hueso", e: "El fémur es el hueso más largo y fuerte del cuerpo." }
      ],
      res: ["Hay 206 huesos en el adulto.", "Sostienen, protegen, permiten moverse, fabrican sangre y guardan calcio.", "El hueso se renueva constantemente.", "Carga, calcio y vitamina D lo fortalecen.", "Antes de los 20 años se forma casi toda la masa ósea."]
    },
    {
      id: "1-6", e: true, t: "El sistema muscular", d: "Distinguir músculo esquelético, liso y cardiaco; cómo se contrae una fibra.", min: 40,
      preg: "Para sonreír usas varios músculos; para que tu corazón lata no tienes que pensar. ¿Por qué unos músculos obedecen y otros no?",
      obj: ["Distinguir los tres tipos de músculo.", "Explicar cómo se contrae una fibra muscular.", "Relacionar el músculo con la energía, la fuerza y la postura."],
      txt: `Tienes más de **600 músculos**, que forman cerca del 40 % de tu peso.

## Tres tipos de músculo
| Tipo | Dónde | ¿Lo controlas? | Ejemplo |
|---|---|---|---|
| Esquelético | Unido a los huesos | Sí (voluntario) | Bíceps, cuádriceps, músculos de la cara |
| Liso | Paredes de órganos y vasos | No | Estómago, intestino, arterias |
| Cardiaco | Solo en el corazón | No | Late unas 100 000 veces al día |

## Cómo se contrae una fibra
1. El cerebro manda una señal por un nervio motor.
2. En la unión con el músculo se libera un mensajero químico (acetilcolina).
3. La fibra libera calcio en su interior.
4. Dos proteínas, **actina** y **miosina**, se enganchan y deslizan una sobre otra, como cuerdas que se jalan.
5. Cada «jalón» gasta [[ATP]]. Sin ATP el músculo no puede ni contraerse ni relajarse bien.

Los músculos solo **jalan**, nunca empujan. Por eso trabajan en pares: el bíceps dobla el codo y el tríceps lo estira.

## Fibras rápidas y lentas
Las **lentas** tienen muchas mitocondrias, se cansan poco y sirven para caminar o mantener la postura. Las **rápidas** dan fuerza explosiva (saltar, sprintar) pero se fatigan pronto.

## Músculo y salud
El músculo no solo mueve: consume glucosa (ayuda a controlarla), protege las articulaciones y es una reserva de proteína. Desde los 30 años se pierde músculo poco a poco si no se usa; el ejercicio de fuerza lo frena a cualquier edad.

## ¿Por qué se «duerme» una pierna?
Al sentarte sobre ella aprietas nervios y vasos: llegan menos señales y menos sangre. Al moverte vuelve todo y sientes «hormigueo».`,
      idea: { t: "Los músculos se contraen cuando la actina y la miosina se deslizan usando ATP; solo jalan, por eso trabajan en pares.", ev: "solida" },
      vida: "- Los calambres al final de un partido se relacionan con fatiga muscular; estirar suavemente suele aliviarlos.\n- Pasar el día sentado debilita los glúteos y el abdomen y favorece el dolor de espalda.",
      act: { t: "Músculos en pareja", seg: "verde", pasos: ["Pon la mano izquierda sobre tu bíceps derecho.", "Dobla el codo derecho: siente cómo se endurece el bíceps.", "Pasa la mano al tríceps (atrás del brazo) y estira el codo.", "Repite contra resistencia: empuja hacia arriba una mesa desde abajo."], obs: "Cuando un músculo se contrae, su pareja se relaja." },
      mitos: [["El músculo se convierte en grasa si dejas de entrenar.", "Son tejidos distintos: si dejas de entrenar pierdes músculo y, si comes igual, puedes ganar grasa, pero uno no se transforma en otro."]],
      err: ["Pensar que solo los atletas necesitan músculo.", "Creer que el dolor muscular de 1–2 días después significa lesión: suele ser normal; el dolor agudo e inmediato no."],
      consultar: "Consulta si hay debilidad repentina en un lado del cuerpo (emergencia), dolor muscular intenso con orina oscura tras un esfuerzo extremo, o calambres muy frecuentes.",
      ejer: [["¿Por qué los músculos trabajan en pares?", "Porque solo pueden jalar; para regresar el hueso a su lugar se necesita otro músculo que jale en sentido contrario."], ["¿Qué tipo de músculo mueve la comida por el intestino?", "El músculo liso."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de músculo controlas a voluntad?", o: ["Esquelético", "Liso", "Cardiaco", "Ninguno"], c: 0, e: "El músculo esquelético es voluntario." },
        { t: "om", p: "¿Qué dos proteínas producen la contracción?", o: ["Actina y miosina", "Insulina y glucagón", "Hemoglobina y queratina", "Colágeno y elastina"], c: 0, e: "Se deslizan una sobre otra gastando ATP." },
        { t: "vf", p: "Los músculos pueden empujar y jalar.", c: false, e: "Solo jalan; por eso trabajan en parejas." },
        { t: "om", p: "¿Qué gasta cada ciclo de contracción?", o: ["ATP", "Calcio de los huesos", "Agua", "Vitamina C"], c: 0, e: "El ATP da la energía para cada «jalón»." },
        { t: "diag", p: "Señala un músculo grande de la pierna.", c: "musculo", e: "El cuádriceps del muslo es uno de los músculos más grandes." }
      ],
      res: ["Hay músculo esquelético, liso y cardiaco.", "La contracción ocurre por actina y miosina con ATP.", "Los músculos solo jalan y trabajan en pares.", "Hay fibras lentas (resistencia) y rápidas (fuerza).", "El músculo ayuda a controlar la glucosa y se mantiene con ejercicio de fuerza."]
    },
    {
      id: "1-7", t: "La piel: el órgano más grande", d: "Explicar barrera, sudor, temperatura y vitamina D.", min: 30,
      preg: "La piel de un adulto pesa unos 4 kilos y mide casi 2 metros cuadrados. ¿Qué hace un órgano tan grande?",
      obj: ["Describir las capas de la piel.", "Explicar cuatro funciones de la piel.", "Aplicar cuidados básicos de la piel."],
      txt: `La piel forma el **sistema tegumentario** junto con el pelo, las uñas y las glándulas del sudor y del sebo.

## Tres capas
- **Epidermis:** la capa externa, que se renueva cada 4–6 semanas. Tiene queratina (resistente) y melanina (el pigmento que protege del sol).
- **Dermis:** colágeno y elastina dan firmeza; aquí están los vasos, los nervios, las raíces del pelo y las glándulas.
- **Hipodermis:** grasa que aísla del frío y amortigua golpes.

## Funciones
1. **Barrera:** frena microbios, sustancias y la pérdida de agua.
2. **Temperatura:** el sudor enfría y los vasos se abren o cierran (lección 1.4). Puedes producir más de 1 litro de sudor por hora en un esfuerzo con calor.
3. **Sentidos:** millones de receptores de tacto, presión, dolor, frío y calor.
4. **[[Vitamina D]]:** la luz ultravioleta B la fabrica a partir del colesterol de la piel.
5. **Defensa:** tiene células inmunitarias y una capa ácida con bacterias útiles.

## El sol: amigo y riesgo
Un poco de sol ayuda a fabricar vitamina D, pero las quemaduras dañan el ADN de las células y aumentan el riesgo de cáncer de piel. Usa sombra, sombrero y protector solar, sobre todo entre las 11 y las 16 h.

## Piel y sueño
Durante el sueño profundo aumenta la reparación de tejidos: dormir poco se nota en la piel (ojeras, aspecto apagado), lo verás en el nivel 2.`,
      idea: { t: "La piel es una barrera viva que protege, siente, regula la temperatura y fabrica vitamina D; el sol en exceso daña su ADN.", ev: "solida" },
      vida: "- En la playa, aunque esté nublado, pasa la radiación ultravioleta: puedes quemarte.\n- Lavarte las manos con agua y jabón es una de las formas más eficaces de evitar infecciones.",
      act: { t: "Mapa del tacto", seg: "verde", pasos: ["Pide a alguien que toque tu piel con dos puntas de lápiz separadas 1 cm.", "Prueba en la yema del dedo, la palma, el antebrazo y la espalda.", "Di si sientes una o dos puntas.", "Anota dónde distingues mejor."], obs: "En la yema del dedo hay muchos más receptores que en la espalda." },
      mitos: [["Las personas de piel oscura no necesitan protegerse del sol.", "Tienen más protección natural, pero también pueden quemarse y desarrollar cáncer de piel."]],
      err: ["Usar protector solar solo en la playa.", "Rascar heridas o granos: abre la barrera a infecciones."],
      consultar: "Consulta por un lunar que cambia de tamaño, forma o color, sangra o pica; por heridas que no sanan en semanas, o por quemaduras grandes o con ampollas extensas.",
      ejer: [["¿Qué capa de la piel tiene la grasa que aísla del frío?", "La hipodermis."], ["¿Qué necesita la piel para fabricar vitamina D?", "Luz ultravioleta B del sol."]],
      quiz: [
        { t: "om", p: "¿Cuál es el órgano más grande del cuerpo?", o: ["La piel", "El hígado", "El cerebro", "El intestino delgado"], c: 0, e: "La piel mide unos 2 m² y pesa unos 4 kg en un adulto." },
        { t: "om", p: "¿Qué pigmento protege a la piel del sol?", o: ["La melanina", "La hemoglobina", "La insulina", "La queratina"], c: 0, e: "La melanina absorbe parte de la radiación ultravioleta." },
        { t: "vf", p: "La piel ayuda a fabricar vitamina D.", c: true, e: "Con luz ultravioleta B, la piel produce vitamina D." },
        { t: "om", p: "¿Qué capa de la piel se renueva cada pocas semanas?", o: ["La epidermis", "La hipodermis", "El hueso", "La dermis profunda"], c: 0, e: "La epidermis se renueva cada 4–6 semanas." },
        { t: "mito", p: "«En días nublados no hace falta protegerse del sol.»", c: false, e: "Gran parte de la radiación ultravioleta atraviesa las nubes." }
      ],
      res: ["La piel tiene epidermis, dermis e hipodermis.", "Es barrera, regula temperatura y tiene receptores.", "Fabrica vitamina D con el sol.", "El exceso de sol daña el ADN de sus células.", "Lavarse las manos previene infecciones."]
    }
  ]
});
