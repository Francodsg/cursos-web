// M7. Proteínas, grasas, fibra, vitaminas e hidratación
registrarModulo({
  id: "m7", n: 7, nivel: 3, titulo: "Proteínas, grasas, fibra, vitaminas e hidratación", quizMin: 30, quizN: 20,
  objetivo: "Explicar la función de cada nutriente, la hidratación y cómo comer mejor sin dietas extremas.",
  vida: ["La lonchera escolar y la comida del trabajo.", "Comer en la calle o en puestos.", "Las fiestas familiares.", "Comer bien con un presupuesto ajustado."],
  actividades: ["Calcular tu orientación de líquidos con [Agua diaria aproximada](#/calculadora/C3).", "Leer etiquetas reales con el [Lector de etiquetas](#/calculadora/C6).", "Armar comidas con el [Constructor de plato](#/herramienta/H2).", "🟢 Usar el color de la orina como indicador de hidratación."],
  calcs: ["C3", "C6"], herrs: ["H2"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %.",
  extra: [
    { t: "rel", p: "Relaciona cada vitamina con una función.", pares: [["Vitamina C", "Colágeno y absorción de hierro"], ["Vitamina D", "Absorción de calcio"], ["Vitamina B12", "Glóbulos rojos y nervios"], ["Vitamina A", "Visión"]], e: "Cada vitamina participa en procesos distintos.", lec: "7-4" },
    { t: "om", p: "En una etiqueta, el sodio es 800 mg por 100 g. ¿Cuánta sal es aproximadamente?", o: ["2 g de sal", "0,8 g de sal", "8 g de sal", "20 g de sal"], c: 0, e: "Sal = sodio × 2,5 → 800 mg × 2,5 = 2 000 mg = 2 g.", lec: "7-7" },
    { t: "om", p: "Una amiga quiere bajar 10 kg en un mes con una dieta de 800 kcal y solo jugos. ¿Qué le dirías?", o: ["Las dietas extremas suelen fallar y pueden dañar; mejor cambios pequeños y consultar a un profesional", "Es una gran idea", "Que lo haga en una semana", "Que deje también el agua"], c: 0, e: "Las dietas muy restrictivas causan pérdida de músculo, cansancio y efecto rebote.", lec: "7-9" }
  ],
  lecciones: [
    {
      id: "7-1", e: true, t: "Proteínas", d: "Explicar aminoácidos, fuentes animales y vegetales y cuánta se necesita.", min: 40,
      preg: "¿Necesitas batidos de proteína para crecer o para tener músculo?",
      obj: ["Explicar qué son las proteínas y los aminoácidos.", "Identificar fuentes animales y vegetales de proteína.", "Estimar cuánta proteína necesitas."],
      txt: `## Qué son
Las proteínas son cadenas de **[[aminoácido|aminoácidos]]**. Hay 20 aminoácidos; 9 son **esenciales** porque el cuerpo no los fabrica y deben venir de la comida.

## Para qué sirven
Músculo, piel, pelo y uñas (colágeno, queratina), enzimas digestivas, hemoglobina, anticuerpos, algunas hormonas (insulina) y transportadores en la sangre. El cuerpo las renueva todo el tiempo: unos 250–300 g de proteína propia se desarman y se rearman cada día.

## Fuentes
| Animales | Vegetales |
|---|---|
| Huevo, pollo, pescado, carne, leche, yogur, queso | Frijoles, lentejas, garbanzos, habas, soya, tofu, cacahuates, nueces, semillas, maíz y trigo (en menor cantidad) |

Las proteínas animales tienen todos los aminoácidos esenciales en buena proporción. Las vegetales también aportan todos, pero algunas tienen menos de alguno; **combinarlas** a lo largo del día (frijol + maíz, lentejas + arroz) resuelve esto. Las dietas vegetarianas bien planeadas cubren la proteína.

## ¿Cuánta?
Una referencia general para adultos es unos **0,8 g por kg de peso al día** (una persona de 60 kg: unos 48 g). Adolescentes en crecimiento, deportistas y personas mayores pueden necesitar algo más (1,0–1,6 g/kg). Ejemplos: un huevo ≈ 6 g; una taza de frijoles cocidos ≈ 15 g; 100 g de pollo ≈ 25–30 g; un vaso de leche ≈ 8 g.

## ¿Y los batidos?
Para la mayoría de las personas, la comida normal basta. Los suplementos de proteína no hacen crecer el músculo sin entrenamiento; el exceso se usa como energía o se guarda. Repartir la proteína entre las comidas (desayuno incluido) ayuda más que tomarla toda de una vez.`,
      idea: { t: "Las proteínas se forman con aminoácidos y construyen casi todo en el cuerpo; con comida variada (animal o vegetal combinada) suele bastar, sin suplementos.", ev: "solida" },
      vida: "- Un desayuno de solo pan y café tiene muy poca proteína; con huevo o frijoles cambia mucho.\n- Un plato de frijoles con tortilla da proteína de buena calidad a bajo costo.",
      act: { t: "Cuenta tu proteína", seg: "verde", pasos: ["Anota lo que comiste ayer.", "Estima los gramos de proteína con los ejemplos de esta lección.", "Calcula tu referencia: peso × 0,8 (o × 1,0–1,2 si eres adolescente o muy activo).", "Revisa si la proteína estuvo repartida en el día."], obs: "Lo más común es poca proteína en el desayuno y mucha en la cena." },
      mitos: [["Sin batidos de proteína no se puede ganar músculo.", "Con entrenamiento de fuerza y comida variada con suficiente proteína se gana músculo."], ["La proteína vegetal es incompleta y no sirve.", "Combinando fuentes vegetales a lo largo del día se cubren todos los aminoácidos."]],
      err: ["Concentrar toda la proteína en la cena.", "Tomar grandes cantidades de suplementos sin necesidad."],
      consultar: "Si tienes una enfermedad de los riñones, consulta antes de aumentar la proteína o tomar suplementos.",
      ejer: [["¿Cuánta proteína necesita como referencia un adulto de 70 kg?", "70 × 0,8 = 56 g al día."], ["¿Qué significa que un aminoácido sea esencial?", "Que el cuerpo no lo puede fabricar y debe venir de la comida."]],
      quiz: [
        { t: "om", p: "¿De qué están formadas las proteínas?", o: ["Aminoácidos", "Glucosa", "Ácidos grasos", "Minerales"], c: 0, e: "Son cadenas de aminoácidos." },
        { t: "om", p: "¿Cuántos aminoácidos son esenciales?", o: ["9", "20", "2", "50"], c: 0, e: "9 deben venir de la comida." },
        { t: "om", p: "¿Qué combinación vegetal da proteína completa?", o: ["Frijol con maíz", "Azúcar con agua", "Aceite con sal", "Café con pan dulce"], c: 0, e: "Se complementan sus aminoácidos." },
        { t: "vf", p: "Los batidos de proteína hacen crecer el músculo aunque no entrenes.", c: false, e: "Sin entrenamiento de fuerza el músculo no crece." },
        { t: "om", p: "La referencia general de proteína para adultos es de unos…", o: ["0,8 g por kg al día", "10 g por kg al día", "0,01 g por kg", "Nada"], c: 0, e: "Adolescentes y deportistas pueden necesitar un poco más." }
      ],
      res: ["Las proteínas son cadenas de aminoácidos; 9 son esenciales.", "Construyen músculo, enzimas, defensas y más.", "Hay fuentes animales y vegetales; combinar vegetales funciona.", "Referencia: unos 0,8 g/kg al día en adultos.", "La comida variada suele bastar sin suplementos."]
    },
    {
      id: "7-2", e: true, t: "Grasas: tipos y mitos", d: "Distinguir insaturadas, saturadas y trans; por qué la grasa no es «el enemigo».", min: 40,
      preg: "El aguacate y las papas fritas tienen grasa. ¿Son igual de saludables?",
      obj: ["Explicar las funciones de las grasas.", "Distinguir grasas insaturadas, saturadas y trans.", "Elegir fuentes de grasas saludables."],
      txt: `## Para qué sirven
- Energía de reserva (9 kcal/g).
- Forman las **membranas** de todas las células y gran parte del cerebro.
- Fabrican hormonas (como las sexuales) y transportan las vitaminas **A, D, E y K**.
- Aislan del frío y protegen órganos.

## Tipos
| Tipo | Dónde está | Efecto general |
|---|---|---|
| Insaturadas (mono y poli) | Aceite de oliva, de canola, aguacate, nueces, cacahuates, semillas, pescado | Favorables para el corazón |
| Omega-3 (poliinsaturada) | Pescados grasos (sardina, salmón, atún), linaza, chía, nueces | Esenciales; corazón y cerebro |
| Saturadas | Mantequilla, manteca, carnes grasas, queso, aceite de coco y de palma | Limitar (menos del 10 % de la energía) |
| Trans industriales | Algunos panes industriales, frituras y margarinas viejas («aceites parcialmente hidrogenados») | Las más dañinas; evitarlas |

## El colesterol
El cuerpo fabrica colesterol: lo necesita para membranas, hormonas y vitamina D. En la sangre viaja en «paquetes»: el **LDL** (lleva colesterol a las arterias; en exceso se acumula) y el **HDL** (lo regresa al hígado). Las grasas trans y el exceso de saturadas suben el LDL; las insaturadas y la fibra ayudan.

## La grasa no es el enemigo
Durante décadas se promovieron productos «bajos en grasa» que a menudo tenían más azúcar. Hoy se sabe que importa más el **tipo** de grasa y el patrón de alimentación completo. Las dietas mediterráneas, ricas en aceite de oliva, nueces y pescado, se asocian con mejor salud del corazón.

## Frituras
Freír agrega mucha grasa y, si el aceite se reutiliza muchas veces, se forman compuestos dañinos. Mejor asar, hornear, cocer al vapor o guisar con poco aceite.`,
      idea: { t: "Las grasas son necesarias; conviene preferir las insaturadas y el omega-3, limitar las saturadas y evitar las trans.", ev: "solida" },
      vida: "- Cambiar la manteca por aceite vegetal al cocinar es un cambio sencillo y beneficioso.\n- Un puñado de nueces como colación aporta grasas buenas, fibra y proteína.",
      act: { t: "Caza de grasas trans", seg: "verde", pasos: ["Revisa la lista de ingredientes de 3 productos industriales (galletas, pan, palomitas de microondas).", "Busca «parcialmente hidrogenado».", "Revisa la línea de «grasas trans» en la tabla nutrimental.", "Anota cuáles evitarías."], obs: "En muchos países ya se han prohibido o reducido mucho, pero conviene revisar." },
      mitos: [["Todos los alimentos bajos en grasa son saludables.", "Muchos compensan el sabor con azúcar; importa el producto completo."], ["El huevo es malo por su colesterol.", "En la mayoría de las personas sanas, comer huevo con moderación no empeora el colesterol de forma importante."]],
      err: ["Eliminar todas las grasas de la dieta.", "Reutilizar muchas veces el aceite de freír."],
      consultar: "Si en tu familia hay infartos a edades tempranas o colesterol muy alto, pregunta a un profesional si conviene medir tu colesterol.",
      ejer: [["¿Qué grasa conviene evitar por completo?", "Las grasas trans industriales (aceites parcialmente hidrogenados)."], ["Menciona dos fuentes de omega-3.", "Sardina, salmón, atún, linaza, chía, nueces."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de grasa es más dañina?", o: ["Trans industrial", "Monoinsaturada", "Omega-3", "Poliinsaturada"], c: 0, e: "Sube el LDL y baja el HDL." },
        { t: "om", p: "¿Qué alimento tiene grasas insaturadas?", o: ["Aguacate", "Manteca", "Tocino", "Mantequilla"], c: 0, e: "El aguacate tiene grasa monoinsaturada." },
        { t: "vf", p: "El cuerpo necesita grasa para absorber las vitaminas A, D, E y K.", c: true, e: "Son vitaminas liposolubles." },
        { t: "mito", p: "«Los productos bajos en grasa siempre son más sanos.»", c: false, e: "A menudo tienen más azúcar." },
        { t: "om", p: "¿Qué paquete de colesterol, en exceso, se acumula en las arterias?", o: ["LDL", "HDL", "ATP", "ADN"], c: 0, e: "El LDL lleva colesterol a las arterias." }
      ],
      res: ["Las grasas son necesarias para membranas, hormonas y vitaminas.", "Prefiere insaturadas y omega-3.", "Limita las saturadas y evita las trans.", "El LDL en exceso se acumula; el HDL lo retira.", "Importa el tipo de grasa y el patrón completo."]
    },
    {
      id: "7-3", e: true, t: "Fibra y microbiota", d: "Explicar cómo la fibra alimenta a las bacterias intestinales.", min: 35,
      preg: "¿Sabías que cuando comes frijoles también estás alimentando a billones de bacterias?",
      obj: ["Distinguir fibra soluble e insoluble.", "Explicar la relación entre fibra y microbiota.", "Aumentar la fibra de forma gradual."],
      txt: `La **fibra** son carbohidratos de las plantas que nuestras enzimas no pueden digerir.

## Dos tipos
| Tipo | Qué hace | Fuentes |
|---|---|---|
| Soluble | Forma un gel, frena la absorción de azúcar, baja el colesterol, alimenta a las bacterias | Avena, frijoles, lentejas, manzana, nopal, chía |
| Insoluble | Da volumen a las heces y acelera el tránsito (evita el estreñimiento) | Salvado, cáscaras, verduras, granos integrales |

## La [[microbiota]]
En tu intestino grueso viven unos **38 billones** de bacterias de cientos de especies. Fermentan la fibra y producen **ácidos grasos de cadena corta** (como el butirato), que:
- Alimentan a las células del intestino y fortalecen su barrera.
- Ayudan a regular la inflamación y el sistema inmunitario (cerca del 70 % de las defensas están en el intestino).
- Influyen en la saciedad y la glucosa.
- Se estudia su relación con el ánimo (eje intestino-cerebro, ⚪ en estudio).

Una dieta variada en plantas se asocia con una microbiota más diversa. Los antibióticos (cuando se necesitan) y las dietas pobres en fibra la reducen temporalmente.

## ¿Cuánta fibra?
Una referencia general es **25–30 g al día** para adultos. La mayoría come la mitad. Ejemplos: una taza de frijoles ≈ 15 g; una pera con cáscara ≈ 6 g; media taza de avena ≈ 4 g; una tortilla de maíz ≈ 1,5 g.

## Aumentarla poco a poco
Si subes la fibra de golpe puedes tener gases e hinchazón mientras tu microbiota se adapta. Aumenta durante 2–3 semanas y **toma agua**, porque la fibra necesita agua para funcionar.

## Fermentados
El yogur natural, el kéfir y otros alimentos fermentados aportan microorganismos vivos. Pueden ser útiles, pero lo más importante es alimentar a tu microbiota con fibra.`,
      idea: { t: "La fibra alimenta a la microbiota, que produce sustancias que cuidan el intestino, las defensas y la glucosa; conviene aumentarla poco a poco y con agua.", ev: "solida" },
      vida: "- El estreñimiento frecuente suele mejorar con más fibra, agua y movimiento.\n- Un plato de frijoles de la olla es de los alimentos con más fibra y más baratos.",
      act: { t: "Reto +10 g de fibra", seg: "verde", pasos: ["Estima cuánta fibra comes hoy con los ejemplos de esta lección.", "Durante una semana agrega una porción de leguminosas o una fruta con cáscara al día.", "Toma un vaso de agua extra.", "Anota cómo cambia tu digestión y tu saciedad."], obs: "Los primeros días puede haber algo de gases: es normal mientras se adapta la microbiota." },
      mitos: [["Todas las bacterias del cuerpo son dañinas.", "La gran mayoría de las bacterias intestinales son útiles para la salud."]],
      err: ["Aumentar mucho la fibra de golpe.", "Comer más fibra sin tomar más agua."],
      consultar: "Consulta si hay cambios persistentes en tus evacuaciones (más de 2–3 semanas), sangre en las heces, dolor abdominal fuerte o pérdida de peso sin explicación.",
      ejer: [["¿Qué tipo de fibra ayuda a bajar el colesterol?", "La fibra soluble."], ["¿Por qué conviene tomar agua al aumentar la fibra?", "Porque la fibra necesita agua para formar gel y dar volumen; sin agua puede empeorar el estreñimiento."]],
      quiz: [
        { t: "om", p: "¿Qué producen las bacterias al fermentar la fibra?", o: ["Ácidos grasos de cadena corta", "Azúcar", "Alcohol puro", "Colesterol"], c: 0, e: "Como el butirato, que nutre al intestino." },
        { t: "om", p: "¿Qué alimento tiene más fibra?", o: ["Frijoles", "Pan blanco", "Refresco", "Queso"], c: 0, e: "Una taza tiene unos 15 g." },
        { t: "vf", p: "Conviene aumentar la fibra poco a poco y con agua.", c: true, e: "Así se evitan gases e hinchazón." },
        { t: "om", p: "La referencia general de fibra para adultos es de…", o: ["25–30 g al día", "1 g al día", "200 g al día", "No se necesita"], c: 0, e: "La mayoría come la mitad." },
        { t: "mito", p: "«Todas las bacterias del intestino son dañinas.»", c: false, e: "La mayoría son útiles." }
      ],
      res: ["La fibra no se digiere pero es muy importante.", "La soluble frena el azúcar y baja el colesterol; la insoluble da volumen.", "La microbiota fermenta la fibra y produce sustancias útiles.", "Referencia: 25–30 g de fibra al día.", "Aumentarla poco a poco y con agua."]
    },
    {
      id: "7-4", t: "Vitaminas", d: "Relacionar las vitaminas principales con su función y alimentos.", min: 40,
      preg: "Hay vitaminas que se venden como si dieran energía. ¿Es cierto?",
      obj: ["Distinguir vitaminas liposolubles e hidrosolubles.", "Relacionar las vitaminas principales con su función y fuentes.", "Decidir de forma crítica sobre los suplementos."],
      txt: `Las **vitaminas** son sustancias que el cuerpo necesita en pequeñas cantidades para que funcionen miles de reacciones. **No dan energía** por sí mismas (no tienen calorías), pero sin ellas no se puede aprovechar bien la energía de la comida.

## Dos grupos
- **Liposolubles (A, D, E, K):** se disuelven en grasa y se guardan en el cuerpo; el exceso por suplementos puede acumularse y ser tóxico.
- **Hidrosolubles (C y grupo B):** se disuelven en agua; el exceso se elimina más fácil, aunque dosis muy altas también pueden dañar.

## Las principales
| Vitamina | Para qué sirve | Fuentes |
|---|---|---|
| A | Visión, piel, defensas | Zanahoria, camote, espinaca, mango, huevo, hígado |
| D | Absorción de calcio, huesos, defensas | Sol en la piel, pescados grasos, huevo, alimentos fortificados |
| E | Antioxidante de las membranas | Aceites, nueces, semillas |
| K | Coagulación, huesos | Verduras de hoja verde; la produce también la microbiota |
| C | Colágeno, defensas, absorción de hierro | Guayaba, naranja, limón, kiwi, pimiento, jitomate |
| B1, B2, B3 | Sacar energía de la comida | Cereales integrales, leguminosas, carnes |
| B9 (ácido fólico) | Formación de células; clave en el embarazo | Verduras verdes, frijoles, cereales fortificados |
| B12 | Glóbulos rojos y nervios | Solo en alimentos de origen animal o fortificados |

## ¿Suplementos?
Con una alimentación variada, la mayoría de las personas no necesita suplementos. Hay excepciones que se deciden con un profesional: ácido fólico antes y durante el embarazo, vitamina B12 en dietas veganas, vitamina D en algunas personas con poca exposición al sol, o deficiencias comprobadas.

## La vitamina C y los resfriados
Tomar vitamina C a diario no previene los resfriados en la población general; en algunos estudios acorta un poco su duración. Grandes dosis pueden causar molestias digestivas.`,
      idea: { t: "Las vitaminas regulan reacciones pero no dan energía; una alimentación variada suele cubrirlas y los suplementos se usan ante necesidades concretas.", ev: "solida" },
      vida: "- Una guayaba tiene más vitamina C que una naranja.\n- Si alguien es vegano, necesita una fuente de vitamina B12 (alimentos fortificados o suplemento indicado).",
      act: { t: "El arcoíris del plato", seg: "verde", pasos: ["Durante 3 días, intenta comer frutas y verduras de 5 colores distintos al día (rojo, naranja, amarillo, verde, morado).", "Anota cuáles comiste.", "Busca en la tabla qué vitaminas aporta cada una."], obs: "Los colores distintos suelen indicar vitaminas y sustancias distintas." },
      mitos: [["Las vitaminas dan energía.", "No tienen calorías; ayudan a aprovechar la energía de la comida."], ["Si una vitamina es buena, más es mejor.", "Las dosis altas, sobre todo de A y D, pueden ser tóxicas."]],
      err: ["Tomar varios suplementos a la vez sin indicación.", "Pensar que un multivitamínico compensa una mala alimentación."],
      consultar: "Consulta antes de tomar suplementos si estás embarazada, si tomas medicamentos o si sigues una dieta muy restringida.",
      ejer: [["¿Qué vitaminas se guardan en el cuerpo y pueden acumularse?", "Las liposolubles: A, D, E y K."], ["¿Por qué las personas veganas deben cuidar la B12?", "Porque solo está en alimentos de origen animal o fortificados."]],
      quiz: [
        { t: "om", p: "¿Qué vitamina ayuda a absorber el calcio?", o: ["Vitamina D", "Vitamina C", "Vitamina K", "Vitamina B1"], c: 0, e: "La vitamina D es clave para los huesos." },
        { t: "om", p: "¿Qué vitamina se encuentra casi solo en alimentos de origen animal?", o: ["B12", "C", "K", "E"], c: 0, e: "Por eso los veganos necesitan alimentos fortificados o suplemento." },
        { t: "mito", p: "«Las vitaminas dan energía como el azúcar.»", c: false, e: "No tienen calorías." },
        { t: "vf", p: "Las dosis muy altas de vitamina A pueden ser tóxicas.", c: true, e: "Es liposoluble y se acumula." },
        { t: "om", p: "¿Qué fruta es muy rica en vitamina C?", o: ["Guayaba", "Plátano", "Coco", "Dátil"], c: 0, e: "La guayaba tiene mucha vitamina C." }
      ],
      res: ["Las vitaminas regulan reacciones; no dan energía.", "A, D, E y K son liposolubles; C y B, hidrosolubles.", "Cada vitamina tiene funciones y fuentes.", "Una dieta variada suele cubrirlas.", "Los suplementos se usan ante necesidades concretas."]
    },
    {
      id: "7-5", t: "Minerales: hierro, calcio, sodio y potasio", d: "Explicar su papel; exceso de sal y presión arterial.", min: 35,
      preg: "La sal le da sabor a todo. ¿Por qué los médicos recomiendan usar menos?",
      obj: ["Explicar las funciones de los minerales principales.", "Relacionar el exceso de sodio con la presión arterial.", "Identificar fuentes de hierro, calcio y potasio."],
      txt: `Los **minerales** son elementos químicos que el cuerpo necesita y no puede fabricar.

## Los principales
| Mineral | Para qué sirve | Fuentes |
|---|---|---|
| Hierro | Hemoglobina: llevar oxígeno | Carnes, hígado, frijoles, lentejas, espinaca, cereales fortificados |
| Calcio | Huesos, dientes, músculos, nervios | Lácteos, tortilla de maíz nixtamalizado, sardinas, almendras, brócoli |
| Sodio | Agua del cuerpo, nervios, músculos | Sal y alimentos procesados |
| Potasio | Ritmo del corazón, presión arterial, músculos | Plátano, papa, frijoles, aguacate, jitomate, naranja |
| Yodo | Hormonas tiroideas | Sal yodada, pescados, lácteos |
| Zinc | Defensas, cicatrización, crecimiento | Carnes, mariscos, semillas, leguminosas |
| Magnesio | Músculos, nervios, energía | Nueces, semillas, verduras verdes, integrales |

## Sodio y presión arterial
El cuerpo necesita poco sodio. La **OMS recomienda menos de 2 000 mg de sodio al día** (unos **5 g de sal**, una cucharadita). La mayoría consume casi el doble. El exceso hace que el cuerpo retenga agua y aumenta la presión arterial. Cerca del **75 % de la sal** que comemos viene de productos procesados y comida de restaurante, no del salero: embutidos, pan, sopas instantáneas, botanas, salsas, quesos.

> Sal = sodio × 2,5. Si una etiqueta dice 400 mg de sodio, son 1 g de sal.

## El potasio equilibra
Una dieta rica en frutas, verduras y leguminosas aporta potasio, que ayuda a bajar la presión. Por eso comer más plantas y menos ultraprocesados ayuda doblemente.

## Hierro
Hay hierro **hemo** (carnes, se absorbe mejor) y **no hemo** (plantas, se absorbe mejor con vitamina C). El té y el café en la comida reducen su absorción.

## Calcio
La adolescencia es clave para los huesos (lección 1.5). Además del calcio, importan la vitamina D y el ejercicio con impacto.`,
      idea: { t: "Los minerales son esenciales; la mayoría come demasiado sodio (sobre todo de procesados), lo que sube la presión, y poco potasio.", ev: "solida" },
      vida: "- Una sopa instantánea puede tener más de la mitad del sodio recomendado para todo el día.\n- Cocinar con hierbas, limón, ajo y chile da sabor con menos sal.",
      act: { t: "Sodio escondido", seg: "verde", pasos: ["Revisa el sodio de 4 productos de tu casa (pan, embutido, sopa instantánea, botana).", "Convierte a gramos de sal (sodio × 2,5).", "Compara con el límite de 5 g de sal al día.", "Elige uno para comer con menos frecuencia."], obs: "El pan y los embutidos suelen sorprender por su sodio." },
      calc: "C6",
      mitos: [["La sal de mar o la sal rosa tienen menos sodio.", "Tienen casi el mismo sodio que la sal común."]],
      err: ["Poner sal sin probar la comida.", "Pensar que si no usas salero comes poca sal."],
      consultar: "Mide tu presión arterial al menos una vez al año desde la adultez (antes si hay antecedentes). Consulta si tienes calambres frecuentes, debilidad o palpitaciones.",
      ejer: [["Una botana tiene 600 mg de sodio. ¿Cuánta sal es?", "600 × 2,5 = 1 500 mg = 1,5 g de sal."], ["¿De dónde viene la mayor parte de la sal que comemos?", "De productos procesados y comida de restaurantes."]],
      quiz: [
        { t: "om", p: "¿Cuánta sal recomienda la OMS como máximo al día?", o: ["5 g", "50 g", "1 kg", "0 g"], c: 0, e: "Equivale a unos 2 000 mg de sodio." },
        { t: "om", p: "¿Qué mineral necesita la tiroides?", o: ["Yodo", "Calcio", "Potasio", "Zinc"], c: 0, e: "Para fabricar sus hormonas." },
        { t: "vf", p: "La mayor parte de la sal que comemos viene del salero.", c: false, e: "Cerca del 75 % viene de procesados y restaurantes." },
        { t: "om", p: "¿Qué mineral ayuda a bajar la presión arterial?", o: ["Potasio", "Sodio", "Hierro", "Flúor"], c: 0, e: "Frutas, verduras y leguminosas aportan potasio." },
        { t: "mito", p: "«La sal rosa del Himalaya casi no tiene sodio.»", c: false, e: "Tiene casi el mismo sodio que la sal común." }
      ],
      res: ["Hierro, calcio, sodio, potasio, yodo, zinc y magnesio son esenciales.", "Máximo recomendado: 5 g de sal al día.", "La mayor parte de la sal viene de procesados.", "El potasio de frutas y verduras ayuda a la presión.", "Sal = sodio × 2,5."]
    },
    {
      id: "7-6", e: true, t: "Agua e hidratación", d: "Explicar cuánta agua se necesita, señales de deshidratación y bebidas.", min: 35,
      preg: "¿De verdad hay que tomar 8 vasos de agua al día?",
      obj: ["Explicar las funciones del agua en el cuerpo.", "Reconocer señales de deshidratación.", "Estimar las necesidades de líquidos y elegir bebidas."],
      txt: `El agua es cerca del **60 % del peso** de un adulto (más en bebés, menos en personas mayores). El cerebro y la sangre son en su mayoría agua.

## Para qué sirve
- Transporta nutrientes, oxígeno y desechos.
- Regula la temperatura (sudor).
- Es el medio de casi todas las reacciones químicas.
- Lubrica articulaciones y ojos, y forma la saliva y los jugos digestivos.

## Entradas y salidas
Pierdes unos **2–2,5 L al día** por la orina, el sudor, la respiración y las heces (mucho más con calor o ejercicio). Los recuperas con bebidas (≈ 80 %) y alimentos (≈ 20 %: frutas, verduras, sopas).

## ¿Cuánto tomar?
No hay una cifra exacta para todos. Referencias generales para la ingesta total de agua (bebidas + alimentos): unos **2 L al día para mujeres y 2,5 L para hombres** adultos, más con calor, ejercicio, embarazo o lactancia. Una orientación práctica es **30–35 mL por kg de peso** de líquidos. Prueba la calculadora [Agua diaria aproximada](#/calculadora/C3).

La **sed** y el **color de la orina** son buenas guías para personas sanas: amarillo claro está bien; oscuro, falta agua.

## Deshidratación
- **Leve (1–2 % del peso):** sed, cansancio, dolor de cabeza, menos concentración, orina oscura.
- **Moderada o grave:** mareo, pulso rápido, muy poca orina, confusión. Es más peligrosa en bebés, personas mayores y con diarrea o vómitos.

## ¿Qué beber?
1. **Agua natural:** la mejor opción diaria.
2. Leche y bebidas vegetales sin azúcar, agua de fruta sin azúcar, té e infusiones sin azúcar.
3. Café y té: también hidratan; la cafeína en cantidades moderadas no deshidrata de forma importante.
4. Bebidas deportivas: solo en ejercicio intenso de más de 60–90 minutos o mucho calor.
5. Refrescos y jugos: ocasionalmente.

## Cuidado con el exceso
Beber cantidades enormes de agua en poco tiempo (por ejemplo, en retos) puede bajar peligrosamente el sodio de la sangre (hiponatremia). Bebe según la sed y la actividad.`,
      idea: { t: "El agua es la mayor parte del cuerpo; la sed y el color de la orina son buenas guías, y el agua natural es la mejor bebida diaria.", ev: "solida" },
      vida: "- Muchos dolores de cabeza de la tarde mejoran con un vaso de agua.\n- En un día de calor jugando fútbol necesitas mucho más líquido que en un día frío en casa.",
      act: { t: "Semáforo de la orina", seg: "verde", pasos: ["Durante 3 días, observa el color de tu orina por la mañana y por la tarde.", "Anota cuántos vasos de líquido tomaste.", "Usa la calculadora [Agua diaria aproximada](#/calculadora/C3) para tu peso.", "Ajusta: si la orina es oscura, agrega un vaso en la mañana y otro en la tarde."], obs: "Algunas vitaminas y alimentos (betabel) cambian el color; tenlo en cuenta." },
      calc: "C3",
      mitos: [["Hay que tomar 8 vasos de agua exactos al día.", "Las necesidades varían; los alimentos también aportan agua y la sed es una buena guía."], ["El café deshidrata.", "En cantidades moderadas, el café hidrata casi como el agua."]],
      err: ["Esperar a tener mucha sed en un día de calor y ejercicio.", "Tomar bebidas deportivas para cualquier actividad."],
      consultar: "Busca atención ante señales de deshidratación grave (confusión, casi no orinar, mareo intenso), sobre todo con diarrea o vómitos en niños pequeños o personas mayores.",
      ejer: [["¿Qué porcentaje del peso es agua en un adulto?", "Cerca del 60 %."], ["Una persona de 50 kg, ¿cuántos litros de líquidos necesita aproximadamente?", "50 × 30–35 mL = 1,5–1,75 L, más si hace calor o ejercicio."]],
      quiz: [
        { t: "om", p: "Una buena guía de hidratación es…", o: ["Orina amarillo claro", "Orina muy oscura", "No sentir nunca sed", "Tomar refresco"], c: 0, e: "Amarillo claro indica buena hidratación." },
        { t: "om", p: "¿Cuál es la mejor bebida para el día a día?", o: ["Agua natural", "Refresco", "Bebida energética", "Jugo de caja"], c: 0, e: "No tiene azúcar ni calorías." },
        { t: "vf", p: "Los alimentos aportan una parte del agua que necesitas.", c: true, e: "Cerca del 20 %." },
        { t: "mito", p: "«El café siempre deshidrata.»", c: false, e: "En cantidades moderadas hidrata casi como el agua." },
        { t: "om", p: "Una señal de deshidratación leve es…", o: ["Dolor de cabeza y cansancio", "Orina transparente", "Más energía", "Frío intenso"], c: 0, e: "Incluso una pérdida de 1–2 % causa síntomas." }
      ],
      res: ["El agua es cerca del 60 % del cuerpo.", "Pierdes 2–2,5 L al día; más con calor y ejercicio.", "La sed y el color de la orina guían la hidratación.", "El agua natural es la mejor bebida diaria.", "Beber cantidades extremas también es peligroso."]
    },
    {
      id: "7-7", t: "Ultraprocesados y etiquetas", d: "Leer una etiqueta nutrimental y sellos de advertencia.", min: 35,
      preg: "En el súper hay dos yogures: uno dice «ligero» o «bajo en calorías» y otro tiene sellos negros. ¿Cuál elegir?",
      obj: ["Distinguir alimentos naturales, procesados y ultraprocesados.", "Leer la tabla nutrimental y la lista de ingredientes.", "Interpretar los sellos de advertencia."],
      txt: `## Clasificación por procesamiento (sistema NOVA)
| Grupo | Ejemplos |
|---|---|
| 1. Sin procesar o mínimamente procesados | Frutas, verduras, frijoles, huevo, leche, carne, arroz, avena |
| 2. Ingredientes culinarios | Aceite, sal, azúcar, mantequilla |
| 3. Procesados | Queso, pan artesanal, conservas en lata, frutos secos salados |
| 4. Ultraprocesados | Refrescos, galletas, cereales azucarados, embutidos, sopas instantáneas, botanas, comida rápida |

Los **ultraprocesados** son fórmulas industriales con muchos ingredientes que no usarías en tu cocina (jarabes, aceites hidrogenados, saborizantes, colorantes, emulsionantes). Suelen ser muy sabrosos, baratos y fáciles de comer de más. Un consumo alto se asocia con más riesgo de obesidad, diabetes, enfermedades del corazón y depresión. No hace falta eliminarlos por completo, pero conviene que sean la minoría de lo que comes.

## Cómo leer una etiqueta
1. **Tamaño de la porción** y porciones por envase.
2. **Energía** (kcal) por porción y por 100 g.
3. **Azúcares** (y azúcares añadidos si aparecen), **grasa saturada**, **grasas trans** y **sodio**.
4. **Fibra** y **proteína**.
5. **Lista de ingredientes:** van de mayor a menor cantidad. Si el azúcar o un jarabe aparecen entre los primeros, tiene mucha.

## Sellos de advertencia
En varios países de América Latina, los productos llevan sellos negros como «EXCESO AZÚCARES», «EXCESO SODIO», «EXCESO GRASAS SATURADAS» o «CONTIENE CAFEÍNA – EVITAR EN NIÑOS». Un **sello menos** es mejor que más sellos, pero un producto sin sellos no es automáticamente saludable.

## Palabras engañosas
«Natural», «ligero» o «bajo en calorías», «sin azúcar añadida», «multigrano» o «con vitaminas» no garantizan que un producto sea saludable. Lee siempre la tabla y los ingredientes.`,
      idea: { t: "Los ultraprocesados conviene que sean la minoría de tu alimentación; la tabla nutrimental, la lista de ingredientes y los sellos ayudan a elegir.", ev: "probable" },
      vida: "- Un cereal «con vitaminas» puede tener 4 cucharaditas de azúcar por porción.\n- Comparar dos marcas del mismo producto con la etiqueta toma 30 segundos.",
      act: { t: "Compara dos productos", seg: "verde", pasos: ["Elige dos productos parecidos (dos yogures, dos cereales o dos panes).", "Copia los datos por 100 g en el [Lector de etiquetas](#/calculadora/C6).", "Compara los resultados y la lista de ingredientes.", "Decide cuál elegirías y por qué."], obs: "Comparar por 100 g evita el engaño de porciones distintas." },
      calc: "C6",
      mitos: [["Si dice «natural», es saludable.", "«Natural» no tiene una definición estricta en muchos países y no garantiza nada sobre azúcar o sal."]],
      err: ["Leer solo la parte delantera del empaque.", "Comparar productos con porciones distintas sin mirar los 100 g."],
      ejer: [["¿En qué orden aparecen los ingredientes?", "De mayor a menor cantidad."], ["Menciona tres ultraprocesados frecuentes.", "Refrescos, galletas, cereales azucarados, embutidos, sopas instantáneas, botanas."]],
      quiz: [
        { t: "om", p: "¿Cuál es un ultraprocesado?", o: ["Sopa instantánea", "Manzana", "Frijoles cocidos", "Huevo"], c: 0, e: "Es una fórmula industrial con muchos aditivos." },
        { t: "om", p: "En la lista de ingredientes, el primero es…", o: ["El que hay en mayor cantidad", "El más sano", "El más caro", "El que menos hay"], c: 0, e: "Van de mayor a menor." },
        { t: "vf", p: "Un producto sin sellos de advertencia es siempre saludable.", c: false, e: "Menos sellos es mejor, pero no lo garantiza." },
        { t: "mito", p: "«Si un producto dice “con vitaminas”, es saludable.»", c: false, e: "Puede tener mucha azúcar o sal." },
        { t: "om", p: "Para comparar dos productos conviene mirar los datos…", o: ["Por 100 g", "Solo el precio", "Solo el color del empaque", "Solo la porción del frente"], c: 0, e: "Así se comparan cantidades iguales." }
      ],
      res: ["Hay alimentos sin procesar, procesados y ultraprocesados.", "Los ultraprocesados deberían ser la minoría.", "Lee porción, energía, azúcar, grasas, sodio, fibra y proteína.", "Los ingredientes van de mayor a menor.", "Los sellos ayudan, pero no lo dicen todo."]
    },
    {
      id: "7-8", e: true, t: "El plato saludable", d: "Armar platos equilibrados con alimentos locales y económicos.", min: 40,
      preg: "Sin contar calorías ni pesar la comida, ¿cómo sabes si tu plato está equilibrado?",
      obj: ["Aplicar el modelo del plato saludable.", "Adaptarlo a comidas típicas y a distintos presupuestos.", "Usar señales de hambre y saciedad."],
      txt: `## El plato en cuatro partes
> **½ plato:** verduras y frutas (más verduras que frutas).
> **¼ plato:** cereales y tubérculos, de preferencia integrales (tortilla, arroz, pan integral, papa, pasta).
> **¼ plato:** proteínas (frijoles, lentejas, huevo, pollo, pescado, queso, carne de vez en cuando).
> **Más:** un poco de grasa saludable (aceite, aguacate, nueces) y **agua** para beber.

Este modelo se parece a las guías de muchos países (como el «Plato del Bien Comer» de México o el plato de Harvard).

## Ejemplos con comida típica
| Comida | Cómo equilibrarla |
|---|---|
| Tacos | Tortilla de maíz + frijoles o pollo + mucha cebolla, cilantro, nopales, salsa; agua |
| Arroz con pollo | Menos arroz, más verdura en el plato, ensalada aparte |
| Pasta | Pasta + salsa de jitomate con verdura + lentejas o pollo |
| Sopa y guisado | Sopa de verduras + guisado con frijoles + tortilla |
| Arepa o empanada | Rellena de frijoles, queso o pollo + ensalada |

## Con poco presupuesto
Frijoles, lentejas, garbanzos, huevo, avena, maíz, arroz, papa, plátano, zanahoria, calabacita, repollo, jitomate y fruta de temporada. Cocinar en casa y en cantidad (para varios días) ahorra dinero y tiempo.

## Hambre y saciedad
- Come despacio (20 minutos por comida) para dar tiempo a las señales de saciedad.
- Antes de servirte otra vez, espera unos minutos y pregúntate si tienes hambre real.
- Comer sin pantallas ayuda a notar la saciedad.
- Del 1 (muy hambriento) al 10 (demasiado lleno), intenta empezar a comer en 3–4 y terminar en 6–7.

## La regla del 80/20
Si la mayor parte del tiempo (≈ 80 %) comes según este modelo, el resto (fiestas, antojos) cabe sin culpa.`,
      idea: { t: "Medio plato de verduras y frutas, un cuarto de cereales integrales, un cuarto de proteínas y agua: un modelo sencillo que no requiere contar calorías.", ev: "solida" },
      vida: "- En una fiesta puedes servirte primero ensalada y verdura y luego lo demás.\n- Cocinar una olla de frijoles el domingo resuelve proteína y fibra para varios días.",
      act: { t: "Arma tu plato", seg: "verde", pasos: ["Abre el [Constructor de plato](#/herramienta/H2).", "Arma tu comida de hoy tal como fue.", "Lee qué le falta.", "Arma una versión mejorada con alimentos que tengas en casa."], obs: "Basta con un cambio por comida: agregar verdura o cambiar la bebida." },
      herr: "H2",
      mitos: [["Comer sano es aburrido y sin sabor.", "Las cocinas tradicionales tienen muchos platillos equilibrados y sabrosos; hierbas, chiles y especias dan sabor."]],
      err: ["Servir platos enormes y sentir la obligación de terminarlos.", "Comer frente a la pantalla sin notar la saciedad."],
      ejer: [["¿Qué fracción del plato deberían ser verduras y frutas?", "La mitad."], ["Equilibra un plato de arroz con salchicha.", "Por ejemplo: menos arroz, cambiar la salchicha por huevo o frijoles y agregar mucha verdura y agua."]],
      quiz: [
        { t: "om", p: "En el plato saludable, ¿qué ocupa la mitad?", o: ["Verduras y frutas", "Carne", "Pan", "Postre"], c: 0, e: "La mitad del plato son verduras y frutas." },
        { t: "om", p: "¿Qué bebida acompaña al plato saludable?", o: ["Agua", "Refresco", "Bebida energética", "Jugo de caja"], c: 0, e: "El agua es la mejor opción." },
        { t: "vf", p: "Comer despacio ayuda a notar la saciedad.", c: true, e: "Las señales tardan unos 20 minutos." },
        { t: "om", p: "Una proteína económica es…", o: ["Frijoles o lentejas", "Salmón importado", "Polvos de proteína caros", "Ninguna"], c: 0, e: "Las leguminosas son baratas y nutritivas." },
        { t: "om", p: "La regla del 80/20 significa…", o: ["Comer equilibrado la mayor parte del tiempo y permitir excepciones sin culpa", "Comer 80 % azúcar", "Comer solo 20 % del plato", "Ayunar el 80 % del día"], c: 0, e: "La constancia importa más que la perfección." }
      ],
      res: ["½ verduras y frutas, ¼ cereales, ¼ proteínas, agua.", "Se adapta a la comida típica de cada lugar.", "Leguminosas, huevo y granos son baratos y nutritivos.", "Come despacio y escucha la saciedad.", "La regla 80/20 evita la culpa."]
    },
    {
      id: "7-9", e: true, t: "Dietas extremas y mitos", d: "Explicar por qué las dietas extremas fallan (efecto rebote) y cómo cambiar poco a poco.", min: 35,
      preg: "Tu prima bajó 8 kg en un mes con una dieta de moda y luego subió 10. ¿Qué pasó?",
      obj: ["Explicar por qué las dietas extremas suelen fallar.", "Reconocer señales de una dieta o un producto poco fiable.", "Aplicar cambios pequeños y sostenibles."],
      txt: `## Qué es una dieta extrema
Eliminar grupos completos de alimentos sin indicación, comer muy pocas calorías, ayunos prolongados, «solo jugos», pastillas o tés para adelgazar, o promesas de bajar mucho peso muy rápido.

## Por qué suelen fallar
1. **Pérdida de agua y músculo:** al principio se pierde mucho peso porque se vacía el glucógeno (que guarda agua) y se pierde músculo, no solo grasa.
2. **Adaptación del cuerpo:** el gasto de energía baja un poco y aumentan las hormonas del hambre.
3. **Imposibles de mantener:** cansancio, irritabilidad, problemas para concentrarse, vida social complicada.
4. **Efecto rebote:** al dejar la dieta se recupera el peso, a menudo con más grasa y menos músculo.
5. **Riesgos:** deficiencias de nutrientes, cálculos biliares, mareos, pérdida de la menstruación, y en algunas personas, el inicio de un **trastorno de la conducta alimentaria**.

## Señales de alerta
- Promete resultados rápidos o «sin esfuerzo».
- Prohíbe grupos enteros sin razón médica.
- Vende un producto, té, pastilla o batido como parte esencial.
- Usa testimonios en lugar de estudios.
- Te hace sentir culpa o miedo a comer.

## Lo que sí funciona
- **Cambios pequeños y sostenibles:** agua en vez de refresco, una verdura más, menos ultraprocesados, porciones razonables.
- **Sueño, movimiento y manejo del estrés** (los otros pilares).
- **Paciencia:** los hábitos se construyen en semanas y meses (M11).
- **Acompañamiento profesional** si quieres cambiar tu peso por salud.

## La relación con la comida importa
Comer no debería causar culpa. El cuerpo de cada persona es distinto; la salud no se mide solo por el peso.

!> Si alguien que conoces come muy poco a propósito, vomita después de comer, hace ejercicio de forma compulsiva o siente mucho miedo a subir de peso, puede tener un trastorno de la conducta alimentaria. Es una condición seria y tratable: busquen ayuda profesional.`,
      idea: { t: "Las dietas extremas causan pérdida de músculo, adaptación del cuerpo y efecto rebote; los cambios pequeños y sostenibles funcionan mejor.", ev: "solida" },
      vida: "- Los retos de «bajar 5 kg en una semana» en redes sociales suelen ser peligrosos.\n- Cambiar el refresco diario por agua puede ser más efectivo a largo plazo que cualquier dieta de moda.",
      act: { t: "Analiza una dieta de moda", seg: "verde", pasos: ["Busca una dieta o producto de moda en redes o revistas.", "Revisa las 5 señales de alerta de esta lección.", "Anota cuántas cumple.", "Escribe un cambio pequeño y sostenible que tendría un efecto parecido sin riesgos."], obs: "La mayoría de las dietas de moda cumplen 3 o más señales de alerta." },
      mitos: [["Saltarse comidas ayuda a adelgazar.", "Suele aumentar el hambre después y llevar a comer de más."], ["Los tés y pastillas quemagrasa funcionan.", "No hay evidencia de que funcionen de forma segura; algunos contienen sustancias peligrosas."]],
      err: ["Buscar resultados rápidos en lugar de hábitos.", "Compararte con cuerpos de redes sociales editados."],
      consultar: "Busca ayuda profesional si tú o alguien cercano presenta miedo intenso a comer o a subir de peso, vómitos provocados, uso de laxantes para adelgazar o pérdida de la menstruación por comer poco.",
      ejer: [["¿Por qué al inicio de una dieta extrema se pierde mucho peso?", "Por la pérdida de agua (al vaciar el glucógeno) y de músculo, no solo de grasa."], ["Menciona tres señales de alerta de una dieta poco fiable.", "Promesas rápidas, prohibición de grupos sin razón, venta de productos, testimonios en lugar de estudios, culpa o miedo a comer."]],
      quiz: [
        { t: "om", p: "¿Qué es el efecto rebote?", o: ["Recuperar el peso perdido (o más) al dejar la dieta", "Bajar más peso", "Dormir mejor", "Ganar músculo"], c: 0, e: "Es muy frecuente tras dietas extremas." },
        { t: "om", p: "¿Qué funciona mejor a largo plazo?", o: ["Cambios pequeños y sostenibles", "Dietas de 500 kcal", "Solo jugos", "Pastillas quemagrasa"], c: 0, e: "Los hábitos sostenibles se mantienen." },
        { t: "vf", p: "Una dieta que vende un producto «milagro» es una señal de alerta.", c: true, e: "Suele priorizar la venta sobre la salud." },
        { t: "mito", p: "«Saltarse el desayuno siempre ayuda a adelgazar.»", c: false, e: "Puede aumentar el hambre más tarde." },
        { t: "om", p: "Ante señales de un trastorno de la conducta alimentaria, lo correcto es…", o: ["Buscar ayuda profesional", "Ignorarlo", "Recomendar otra dieta", "Burlarse"], c: 0, e: "Es una condición seria y tratable." }
      ],
      res: ["Las dietas extremas pierden agua y músculo, no solo grasa.", "El cuerpo se adapta y aumenta el hambre.", "El efecto rebote es frecuente.", "Promesas rápidas y productos milagro son señales de alerta.", "Los cambios pequeños, el sueño y el movimiento funcionan mejor."]
    }
  ]
});
