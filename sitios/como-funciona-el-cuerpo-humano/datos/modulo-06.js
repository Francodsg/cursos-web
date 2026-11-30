// M6. Carbohidratos y azúcar
registrarModulo({
  id: "m6", n: 6, nivel: 3, titulo: "Carbohidratos y azúcar", quizMin: 25, quizN: 15,
  objetivo: "Explicar qué hace el azúcar en el cuerpo, los picos de glucosa y cómo reducir el azúcar añadido sin dietas extremas.",
  vida: ["Desayuno de pan dulce con jugo vs huevo con tortilla o pan integral y fruta.", "Cuánta azúcar tiene un refresco de 600 mL.", "El «bajón» de media mañana después de un cereal azucarado."],
  actividades: ["Comparar desayunos en [Glucosa en sangre según la comida](#/simulacion/S6).", "Convertir el azúcar de tus bebidas con la calculadora [Azúcar en bebidas](#/calculadora/C5).", "🟢 Auditoría de azúcar de la despensa (lección 6.5)."],
  sims: ["S6"], calcs: ["C5"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena el viaje de la glucosa después de comer.", o: ["Digestión del almidón en el intestino", "Glucosa pasa a la sangre", "El páncreas libera insulina", "La glucosa entra a las células", "El exceso se guarda como glucógeno o grasa"], e: "Así se procesa la glucosa de una comida.", lec: "6-3" },
    { t: "om", p: "Una bebida tiene 30 g de azúcar por cada 250 mL y la botella es de 500 mL. ¿Cuánta azúcar tiene la botella?", o: ["60 g", "30 g", "15 g", "120 g"], c: 0, e: "Hay dos porciones de 250 mL: 2 × 30 = 60 g (unas 15 cucharaditas).", lec: "6-5" },
    { t: "mito", p: "«La miel y el azúcar morena son mucho más sanas que el azúcar blanca.»", c: false, e: "Aportan casi la misma energía y cuentan igual como azúcares libres; las diferencias de minerales son mínimas.", lec: "6-5" }
  ],
  lecciones: [
    {
      id: "6-1", e: true, t: "Los nutrientes: macro y micro", d: "Clasificar los nutrientes y su función.", min: 30,
      preg: "Si comieras solo arroz durante un mes tendrías energía, pero te enfermarías. ¿Qué te faltaría?",
      obj: ["Distinguir macronutrientes de micronutrientes.", "Asignar a cada nutriente su función principal.", "Explicar por qué la variedad es clave."],
      txt: `Los **nutrientes** son las sustancias de los alimentos que el cuerpo usa para obtener energía, construir y regular.

## Macronutrientes (se necesitan en gramos)
| Nutriente | Función principal | Ejemplos |
|---|---|---|
| Carbohidratos | Energía rápida, sobre todo para el cerebro y el músculo | Tortilla, arroz, pan, frutas, frijoles |
| Proteínas | Construir y reparar (músculo, enzimas, defensas) | Huevo, frijoles, pollo, pescado, lácteos |
| Grasas | Energía de reserva, membranas, hormonas, vitaminas A, D, E, K | Aceites, aguacate, nueces, pescado |
| Agua | Transporte, temperatura, reacciones químicas | Agua, frutas, sopas |

## Micronutrientes (se necesitan en miligramos o microgramos)
- **Vitaminas:** reguladores (lección 7.4).
- **Minerales:** hierro, calcio, yodo, zinc, sodio, potasio (lección 7.5).

## Y la fibra
No es un nutriente que se absorba, pero alimenta a la microbiota y regula el intestino y la glucosa (lección 7.3).

## La clave es la variedad
Ningún alimento tiene todos los nutrientes en la cantidad necesaria. Por eso se recomienda comer de **varios grupos** cada día: verduras, frutas, cereales (de preferencia integrales), leguminosas, alimentos de origen animal o vegetales con proteína y grasas saludables. Las cocinas tradicionales a menudo ya combinan bien: frijoles con maíz, lentejas con arroz.`,
      idea: { t: "Los macronutrientes dan energía y material de construcción; los micronutrientes regulan; ningún alimento lo tiene todo, por eso la variedad es clave.", ev: "solida" },
      vida: "- Unos tacos de frijoles con verdura combinan carbohidratos, proteína, fibra y vitaminas.\n- Un día solo de pan y refresco da energía pero casi sin proteína, fibra ni vitaminas.",
      act: { t: "Clasifica tu comida de ayer", seg: "verde", pasos: ["Escribe todo lo que comiste ayer.", "Al lado de cada alimento anota su nutriente principal (carbohidrato, proteína, grasa).", "Marca los que aportan fibra, vitaminas o minerales (verduras, frutas, leguminosas).", "¿Qué grupo faltó?"], obs: "Lo más común es que falten verduras y leguminosas." },
      mitos: [["Los carbohidratos son malos.", "Son la principal fuente de energía; importa el tipo (integrales, frutas, leguminosas) y la cantidad."]],
      err: ["Eliminar un grupo completo de nutrientes sin indicación.", "Pensar que un solo alimento «súper» compensa una dieta pobre."],
      ejer: [["¿Qué diferencia hay entre macro y micronutrientes?", "Los macronutrientes se necesitan en gramos y dan energía o material; los micronutrientes se necesitan en cantidades muy pequeñas y regulan."], ["¿Por qué frijoles con tortilla es una buena combinación?", "Juntos aportan proteína más completa, carbohidratos y fibra."]],
      quiz: [
        { t: "om", p: "¿Cuál es un macronutriente?", o: ["Proteína", "Vitamina C", "Hierro", "Yodo"], c: 0, e: "Proteínas, carbohidratos y grasas son macronutrientes." },
        { t: "om", p: "¿Para qué sirven principalmente las proteínas?", o: ["Construir y reparar", "Solo dar sabor", "Solo energía rápida", "Nada"], c: 0, e: "Forman músculo, enzimas y defensas." },
        { t: "vf", p: "Ningún alimento tiene todos los nutrientes en la cantidad necesaria.", c: true, e: "Por eso importa la variedad." },
        { t: "mito", p: "«Los carbohidratos son malos para la salud.»", c: false, e: "Son la principal fuente de energía; importa el tipo." },
        { t: "om", p: "¿Qué nutriente ayuda a absorber las vitaminas A, D, E y K?", o: ["Las grasas", "El agua", "La fibra", "El azúcar"], c: 0, e: "Son vitaminas liposolubles." }
      ],
      res: ["Los macronutrientes son carbohidratos, proteínas, grasas y agua.", "Los micronutrientes son vitaminas y minerales.", "La fibra cuida el intestino y la glucosa.", "Cada nutriente tiene una función.", "La variedad de alimentos es la clave."]
    },
    {
      id: "6-2", e: true, t: "Carbohidratos: almidón, azúcares y fibra", d: "Distinguir simples y complejos; integrales vs refinados.", min: 35,
      preg: "La tortilla, el refresco y la manzana tienen carbohidratos. ¿Son iguales?",
      obj: ["Clasificar los carbohidratos en azúcares, almidones y fibra.", "Distinguir granos integrales de refinados.", "Explicar la diferencia entre azúcar natural y azúcar libre."],
      txt: `## Tres tipos de carbohidratos
| Tipo | Qué son | Ejemplos |
|---|---|---|
| Azúcares (simples) | Una o dos unidades: glucosa, fructosa, sacarosa (azúcar de mesa), lactosa | Fruta, miel, refresco, leche, dulces |
| Almidones (complejos) | Cadenas largas de glucosa | Maíz, arroz, trigo, papa, frijoles |
| Fibra | Carbohidratos que no digerimos | Cáscaras, salvado, leguminosas, verduras |

## Integral vs refinado
Un grano entero tiene tres partes: **salvado** (fibra, vitaminas B, minerales), **germen** (grasas buenas, vitamina E) y **endospermo** (almidón). Al refinarlo se quitan salvado y germen: queda el almidón casi solo, que se digiere rápido. Los granos **integrales** (avena, tortilla de maíz nixtamalizado, pan y arroz integral) dan más fibra y saciedad.

## Azúcar natural vs azúcar libre
- **Azúcares intrínsecos:** dentro de la fruta entera o la leche, acompañados de fibra, agua, vitaminas o proteína. No preocupan.
- **[[Azúcares libres]]:** los añadidos por el fabricante o por ti (azúcar, miel, jarabes) **más** los de jugos y néctares (incluso «100 % natural»). Son los que conviene limitar (lección 6.5).

## La glucosa es el combustible preferido del cerebro
El cerebro usa unos 120 g de glucosa al día. Se puede obtener de cualquier carbohidrato, y el hígado también la fabrica. No necesitas azúcar añadida para dar energía al cerebro.`,
      idea: { t: "Los carbohidratos incluyen azúcares, almidones y fibra; los integrales y la fruta entera son mejores que los refinados y los azúcares libres.", ev: "solida" },
      vida: "- Un jugo de naranja tiene el azúcar de 3–4 naranjas pero sin casi nada de la fibra: llena menos.\n- La tortilla de maíz nixtamalizado aporta fibra y calcio.",
      act: { t: "Detective de granos integrales", seg: "verde", pasos: ["Toma el pan o cereal que hay en casa.", "Lee la lista de ingredientes: ¿el primero es «harina integral» o «grano entero»?", "Revisa los gramos de fibra por porción.", "Compara con otro producto similar."], obs: "Si dice «harina de trigo» sin «integral», es refinado aunque el color sea oscuro." },
      mitos: [["El pan oscuro siempre es integral.", "Algunos panes se oscurecen con colorantes o melaza; revisa que el primer ingrediente sea harina integral."]],
      err: ["Pensar que el jugo natural equivale a la fruta entera.", "Eliminar la fruta por tener azúcar."],
      ejer: [["¿Qué partes del grano se quitan al refinarlo?", "El salvado y el germen."], ["¿El azúcar de una manzana entera es azúcar libre?", "No: es azúcar intrínseco, acompañado de fibra y agua."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de carbohidrato es el almidón?", o: ["Complejo", "Simple", "Grasa", "Proteína"], c: 0, e: "Es una cadena larga de glucosas." },
        { t: "om", p: "¿Qué parte del grano tiene más fibra?", o: ["El salvado", "El endospermo", "El almidón", "El azúcar"], c: 0, e: "El salvado es la capa externa rica en fibra." },
        { t: "vf", p: "El azúcar de los jugos 100 % naturales cuenta como azúcar libre.", c: true, e: "Al exprimir la fruta se pierde la fibra y el azúcar queda libre." },
        { t: "om", p: "¿Cuál es un grano integral?", o: ["Avena", "Pan blanco", "Galletas de harina refinada", "Azúcar"], c: 0, e: "La avena conserva el grano entero." },
        { t: "mito", p: "«Hay que dejar de comer fruta porque tiene azúcar.»", c: false, e: "La fruta entera tiene fibra, vitaminas y agua; es recomendable." }
      ],
      res: ["Hay azúcares, almidones y fibra.", "Los granos integrales conservan salvado y germen.", "Los azúcares libres incluyen los añadidos y los de jugos.", "La fruta entera no es el problema.", "El cerebro obtiene glucosa de cualquier carbohidrato."]
    },
    {
      id: "6-3", e: true, t: "El viaje de la glucosa", d: "Seguir el azúcar del intestino a la sangre, la célula, el hígado y la grasa.", min: 40,
      preg: "Te comes un plátano. ¿A dónde va su azúcar en la siguiente hora?",
      obj: ["Seguir el recorrido de la glucosa en el cuerpo.", "Explicar qué es el glucógeno y dónde se guarda.", "Explicar qué pasa con el exceso de glucosa."],
      txt: `## Paso a paso
1. **Digestión:** las enzimas rompen el almidón y la sacarosa en glucosa (y fructosa) en el intestino delgado.
2. **Absorción:** la glucosa pasa a la sangre. Primero llega al **hígado** por la vena porta.
3. **Subida de glucosa:** la glucosa en sangre sube (en una persona sana, de unos 80–90 a menos de 140 mg/dL).
4. **Insulina:** el páncreas lo detecta y libera [[insulina]].
5. **Uso:** las células (músculo, cerebro, órganos) usan la glucosa para fabricar [[ATP]].
6. **Almacén rápido:** el hígado y los músculos guardan glucosa como **[[glucógeno]]**: unos 100 g en el hígado y 300–500 g en los músculos.
7. **Almacén a largo plazo:** si los depósitos de glucógeno están llenos y sigue sobrando energía, el hígado convierte el exceso en grasa.
8. **Regreso:** en 2–3 horas la glucosa vuelve a su nivel normal.

## Entre comidas y de noche
El **glucagón** pide al hígado que suelte glucógeno como glucosa. Tras unas 12–24 horas sin comer, el hígado también fabrica glucosa nueva y el cuerpo usa más grasa.

## El glucógeno del músculo
Es solo para el propio músculo: es el combustible de los esfuerzos intensos. Los deportistas de resistencia lo cuidan comiendo suficientes carbohidratos.

## La fructosa toma otro camino
La fructosa (de la fruta, el azúcar de mesa y los jarabes) va casi toda al **hígado**. En pequeñas cantidades, como en la fruta entera, no es problema. En grandes cantidades, sobre todo en bebidas, el hígado convierte más en grasa (lección 6.6).`,
      idea: { t: "La glucosa pasa del intestino a la sangre; la insulina la lleva a las células, el exceso se guarda como glucógeno y, cuando este se llena, como grasa.", ev: "solida" },
      vida: "- Por eso antes de una competencia larga conviene comer carbohidratos: llenan el glucógeno.\n- Si cenas y no comes hasta el día siguiente, tu hígado mantiene la glucosa de noche con el glucógeno.",
      act: { t: "Dibuja el viaje", seg: "verde", pasos: ["Dibuja el cuerpo con el intestino, la sangre, el hígado, el páncreas, un músculo y el tejido graso.", "Traza con flechas el camino de la glucosa de un plátano.", "Marca dónde actúa la insulina y dónde se guarda el glucógeno.", "Compara tu dibujo con la lista de esta lección."], obs: "El hígado aparece varias veces: es el centro de control de la glucosa." },
      mitos: [["Cualquier carbohidrato que comes se convierte en grasa.", "Primero se usa como energía y se guarda como glucógeno; solo el exceso sostenido se convierte en grasa."]],
      err: ["Pensar que la insulina solo existe en personas con diabetes.", "Creer que el glucógeno muscular puede ayudar a otros órganos: solo lo usa el músculo."],
      ejer: [["¿Dónde se guarda el glucógeno?", "En el hígado y en los músculos."], ["¿Qué pasa con la glucosa cuando el glucógeno está lleno y sigue sobrando energía?", "El hígado la convierte en grasa."]],
      quiz: [
        { t: "om", p: "¿Qué órgano recibe primero la glucosa absorbida?", o: ["El hígado", "El cerebro", "El corazón", "Los riñones"], c: 0, e: "Llega por la vena porta." },
        { t: "om", p: "¿Cómo se llama la forma en que se guarda la glucosa?", o: ["Glucógeno", "Glucagón", "Grelina", "Glicerina"], c: 0, e: "Glucógeno = almacén; glucagón = hormona." },
        { t: "vf", p: "El glucógeno del músculo puede liberar glucosa a la sangre para el cerebro.", c: false, e: "Solo lo usa el propio músculo; el hígado es el que libera glucosa a la sangre." },
        { t: "om", p: "¿Qué hormona libera el páncreas cuando sube la glucosa?", o: ["Insulina", "Glucagón", "Cortisol", "Melatonina"], c: 0, e: "La insulina permite la entrada de glucosa a las células." },
        { t: "om", p: "La fructosa en grandes cantidades va sobre todo…", o: ["Al hígado", "Al cerebro", "A los huesos", "A la piel"], c: 0, e: "El hígado procesa casi toda la fructosa." }
      ],
      res: ["La glucosa se absorbe en el intestino y llega al hígado.", "La insulina la lleva a las células.", "Se guarda como glucógeno en hígado y músculo.", "El exceso sostenido se convierte en grasa.", "La fructosa se procesa sobre todo en el hígado."]
    },
    {
      id: "6-4", e: true, t: "Picos de glucosa, insulina y el «bajón»", d: "Explicar por qué un refresco da energía rápida y luego cansancio.", min: 40,
      preg: "Tomas un refresco a las 10:00, te sientes con energía… y a las 11:30 tienes hambre y sueño. ¿Qué pasó?",
      obj: ["Explicar qué es un pico de glucosa.", "Describir el «bajón» después de un azúcar rápido.", "Aplicar estrategias para tener energía estable."],
      txt: `## El pico
Los azúcares libres y los harinas refinadas, sobre todo en líquido y solos, se absorben muy rápido: la glucosa sube en poco tiempo. El páncreas responde con mucha insulina.

## El «bajón»
Con tanta insulina, la glucosa puede bajar en 1–2 horas **hasta por debajo del nivel inicial** (en personas sanas, sin llegar a una hipoglucemia peligrosa). El cerebro lo interpreta como «falta combustible»: aparecen hambre, antojos de más dulce, cansancio, irritabilidad o dificultad para concentrarse. Así se forma un ciclo de **subidas y bajadas**.

## Qué aplana la curva
| Estrategia | Por qué funciona |
|---|---|
| Comer la fruta entera en vez de jugo | La fibra frena la absorción |
| Acompañar los carbohidratos con proteína y grasa | Retrasan el vaciado del estómago |
| Elegir granos integrales y leguminosas | Se digieren más despacio |
| Comer primero las verduras | La fibra llega antes al intestino |
| Agua en vez de bebidas azucaradas | El azúcar líquido es el que sube más rápido |
| Caminar 10–15 minutos después de comer | El músculo capta glucosa |

## Índice glucémico (IG)
El IG compara qué tanto sube la glucosa un alimento frente a la glucosa pura. Es una guía útil, pero cambia según la porción, la combinación y la preparación. Más práctico: **cuánto, con qué y de qué forma**.

## ¿Y los dispositivos que miden la glucosa?
Los monitores continuos son muy útiles para personas con diabetes. En personas sanas, las subidas después de comer son normales y no hay que obsesionarse con «aplanar» cada curva: basta con comer de forma equilibrada.`,
      idea: { t: "El azúcar rápido produce un pico de glucosa y mucha insulina, y luego un «bajón» con hambre y cansancio; la fibra, la proteína y el movimiento lo suavizan.", ev: "probable" },
      vida: "- Un desayuno de cereal azucarado con jugo suele dejar hambre a media mañana; avena con leche y fruta da energía más estable.\n- Antes de un examen, mejor una comida con proteína y carbohidrato integral que una bebida energética.",
      act: { t: "Compara dos desayunos", seg: "verde", pasos: ["Abre [Glucosa en sangre según la comida](#/simulacion/S6).", "Compara «Pan dulce y jugo» con «Huevo con tortilla o pan integral y fruta».", "Anota el pico y el mínimo de cada uno.", "Durante dos días prueba en la vida real cada desayuno y anota tu hambre y energía a las 11:00."], obs: "La simulación es ilustrativa; tu experiencia real es la mejor prueba." },
      sim: "S6",
      mitos: [["El azúcar da energía duradera para estudiar.", "Da energía rápida pero de corta duración, y luego un bajón."], ["Las personas sanas deben evitar cualquier subida de glucosa.", "Subir un poco después de comer es normal; lo que conviene es evitar picos muy grandes y frecuentes."]],
      err: ["Combatir el bajón con más azúcar.", "Saltarse comidas y luego comer mucho azúcar de golpe."],
      consultar: "Si tienes temblores, sudor frío, confusión o desmayos cuando pasas tiempo sin comer, consulta. Si tienes diabetes, sigue las indicaciones de tu equipo de salud.",
      ejer: [["¿Por qué el bajón provoca más antojos de dulce?", "Porque la glucosa baja y el cerebro pide combustible rápido."], ["Menciona tres formas de aplanar la curva de glucosa.", "Fruta entera en vez de jugo, acompañar con proteína y grasa, granos integrales, verduras primero, caminar después de comer, agua en vez de bebidas azucaradas."]],
      quiz: [
        { t: "om", p: "¿Qué alimento suele subir más rápido la glucosa?", o: ["Un refresco", "Frijoles", "Nueces", "Brócoli"], c: 0, e: "El azúcar líquido se absorbe muy rápido." },
        { t: "om", p: "¿Qué suele pasar 1–2 horas después de un pico de azúcar?", o: ["Hambre y cansancio", "Energía estable por horas", "Fiebre", "Más músculo"], c: 0, e: "Es el «bajón» por la respuesta de insulina." },
        { t: "vf", p: "Acompañar los carbohidratos con proteína ayuda a que la glucosa suba más despacio.", c: true, e: "Retrasa el vaciado del estómago." },
        { t: "om", p: "Caminar después de comer…", o: ["Ayuda a los músculos a captar glucosa", "Sube la glucosa", "No tiene efecto", "Causa diabetes"], c: 0, e: "El músculo activo usa glucosa." },
        { t: "mito", p: "«El azúcar da energía duradera para todo el día.»", c: false, e: "Da energía rápida y breve." }
      ],
      res: ["El azúcar rápido produce un pico de glucosa y de insulina.", "Después puede venir un bajón con hambre y cansancio.", "La fibra, la proteína y la grasa suavizan la curva.", "Caminar después de comer ayuda.", "El índice glucémico es una guía, no una regla absoluta."]
    },
    {
      id: "6-5", e: true, t: "Azúcar añadido y bebidas azucaradas", d: "Aplicar la recomendación de la OMS (< 10 %, ideal < 5 %) y convertir gramos en cucharaditas.", min: 40,
      preg: "¿Cuántas cucharaditas de azúcar crees que tiene un refresco de 600 mL? ¿Y un jugo de caja?",
      obj: ["Aplicar la recomendación de la OMS sobre azúcares libres.", "Convertir gramos de azúcar en cucharaditas.", "Identificar fuentes escondidas de azúcar."],
      txt: `## La recomendación
La **Organización Mundial de la Salud** recomienda que los [[azúcares libres]] sean **menos del 10 %** de la energía diaria y, de preferencia, **menos del 5 %**.
- En una dieta de 2 000 kcal: 10 % = 200 kcal = **50 g ≈ 12 cucharaditas**; 5 % = **25 g ≈ 6 cucharaditas**.
- En niños las cantidades son menores. Para menores de 2 años se recomienda no añadir azúcar.

## Convertir
> Cucharaditas = gramos de azúcar ÷ 4

| Producto (porción típica) | Azúcar aproximada | Cucharaditas |
|---|---|---|
| Refresco de cola 600 mL | 63 g | ≈ 16 |
| Jugo de caja 250 mL | 25 g | ≈ 6 |
| Bebida energética 473 mL | 50–55 g | ≈ 13 |
| Té frío embotellado 500 mL | 40 g | ≈ 10 |
| Yogur bebible saborizado 250 mL | 25–30 g | ≈ 7 |
| Cereal azucarado 40 g | 12–15 g | ≈ 3–4 |
| Salsa catsup 1 cucharada | 4 g | 1 |

*Valores aproximados; revisa la etiqueta de tu marca.*

## Las bebidas, el primer lugar a revisar
Las **bebidas azucaradas** son la principal fuente de azúcar añadida en muchos países. El azúcar líquido casi no da saciedad: no comes menos después de tomarlo. Se asocian con más riesgo de caries, aumento de peso y diabetes tipo 2. Muchos países les aplican impuestos o sellos de advertencia.

## Nombres del azúcar en las etiquetas
Azúcar, sacarosa, jarabe de maíz (alto en fructosa), glucosa, dextrosa, fructosa, maltosa, miel, melaza, jarabe de agave, concentrado de jugo, piloncillo, azúcar morena…

## Cambios sin extremos
- Agua natural o agua de fruta sin azúcar como bebida diaria.
- Si tomas refresco, pasa de diario a ocasional, o a porciones pequeñas.
- Reduce poco a poco el azúcar del café o del agua: el paladar se adapta en 2–3 semanas.`,
      idea: { t: "La OMS recomienda menos de 50 g (ideal 25 g) de azúcares libres al día; un solo refresco de 600 mL ya supera ese límite.", ev: "solida" },
      vida: "- Un refresco al día durante un año son unos 23 kg de azúcar.\n- Las bebidas «deportivas» tienen azúcar; para la mayoría de actividades cotidianas basta con agua.",
      act: { t: "Auditoría de azúcar de la despensa", seg: "verde", pasos: ["Elige 5 productos de tu casa (bebidas, cereales, yogures, salsas).", "Busca en la etiqueta los gramos de azúcar por porción y cuántas porciones tiene el envase.", "Usa la calculadora [Azúcar en bebidas](#/calculadora/C5) para convertir a cucharaditas.", "Ordena de más a menos y elige uno para reemplazar."], obs: "Fíjate en el tamaño de la porción: a veces el envase tiene 2 o 3." },
      calc: "C5",
      mitos: [["Los jugos naturales no tienen problema porque son de fruta.", "Cuentan como azúcares libres; es mejor la fruta entera."], ["La miel y el agave no cuentan como azúcar.", "Son azúcares libres igual que el azúcar de mesa."]],
      err: ["Leer los gramos de una porción y olvidar que el envase tiene varias.", "Cambiar refresco por jugo pensando que es mucho mejor."],
      consultar: "Si te cuesta mucho controlar la cantidad de dulces o bebidas que consumes y eso te causa malestar, habla con un profesional de la salud o de la nutrición.",
      ejer: [["Un té frío tiene 20 g de azúcar por 250 mL y la botella es de 500 mL. ¿Cuántas cucharaditas tiene la botella?", "40 g ÷ 4 = 10 cucharaditas."], ["¿Cuántos gramos de azúcares libres son el 5 % de 2 000 kcal?", "100 kcal ÷ 4 = 25 g."]],
      quiz: [
        { t: "om", p: "¿Cuánto azúcar aproximado tiene una cucharadita?", o: ["4 g", "1 g", "20 g", "50 g"], c: 0, e: "Una cucharadita tiene unos 4 g de azúcar." },
        { t: "om", p: "La OMS recomienda que los azúcares libres sean, de preferencia, menos de…", o: ["5 % de la energía", "50 %", "30 %", "0,1 %"], c: 0, e: "Menos del 10 %, idealmente menos del 5 %." },
        { t: "om", p: "Un refresco de 600 mL con 63 g de azúcar tiene unas…", o: ["16 cucharaditas", "2 cucharaditas", "40 cucharaditas", "6 cucharaditas"], c: 0, e: "63 ÷ 4 ≈ 16." },
        { t: "vf", p: "El azúcar en líquido produce poca saciedad.", c: true, e: "No hace que comas menos después." },
        { t: "om", p: "¿Cuál es otro nombre del azúcar en las etiquetas?", o: ["Jarabe de maíz", "Proteína", "Fibra", "Calcio"], c: 0, e: "Hay muchos nombres: jarabe, dextrosa, sacarosa…" }
      ],
      res: ["La OMS recomienda menos de 50 g de azúcares libres al día, ideal 25 g.", "Cucharaditas = gramos ÷ 4.", "Las bebidas azucaradas son la principal fuente.", "El azúcar tiene muchos nombres en las etiquetas.", "Reducir poco a poco funciona: el paladar se adapta."]
    },
    {
      id: "6-6", t: "El exceso de azúcar a largo plazo", d: "Relacionar azúcar con caries, hígado graso y diabetes tipo 2 sin alarmismo.", min: 35,
      preg: "Si un poco de azúcar no hace daño, ¿por qué los médicos se preocupan tanto por ella?",
      obj: ["Explicar cómo el azúcar causa caries.", "Relacionar el exceso de azúcar con el hígado graso y la diabetes tipo 2.", "Distinguir el consumo ocasional del habitual."],
      txt: `El problema no es un pastel de cumpleaños: es el consumo **frecuente y abundante**, sobre todo en bebidas.

## Caries
Las bacterias de la boca fermentan el azúcar y producen ácidos que disuelven el esmalte. Lo que más importa es la **frecuencia**: tomar sorbos de refresco durante horas mantiene la boca ácida todo el tiempo. Cepillarse con pasta con flúor y limitar el azúcar entre comidas protege.

## Hígado graso
Con mucha fructosa (bebidas azucaradas, jarabes), el hígado fabrica más grasa y una parte se queda en él: **hígado graso no alcohólico** (hoy llamado enfermedad hepática asociada a disfunción metabólica). Es cada vez más común, también en adolescentes, y suele no dar síntomas al principio.

## Diabetes tipo 2
No la causa «comer azúcar» de forma directa, pero el exceso de azúcar y de energía, junto con el sedentarismo, el exceso de grasa abdominal, dormir poco y la herencia, favorece la **resistencia a la insulina**. Con los años el páncreas no alcanza a compensar y sube la glucosa. Las bebidas azucaradas se asocian claramente con mayor riesgo.

| Tipo de diabetes | Causa principal |
|---|---|
| Tipo 1 | El sistema inmunitario destruye las células que fabrican insulina; no se debe a los hábitos |
| Tipo 2 | Resistencia a la insulina y agotamiento del páncreas; los hábitos influyen mucho |
| Gestacional | Durante el embarazo |

## Corazón
Una dieta alta en azúcares libres se asocia con más triglicéridos y peor salud del corazón.

## Sin alarmismo
El azúcar no es veneno ni «adictivo» como una droga en el sentido médico, pero sí es fácil consumir de más porque está en muchos productos y es muy agradable. La meta es **reducir el azúcar habitual**, no eliminarlo con culpa.`,
      idea: { t: "El consumo frecuente y abundante de azúcar, sobre todo en bebidas, se asocia con caries, hígado graso y diabetes tipo 2; el ocasional no es el problema.", ev: "solida" },
      vida: "- Tomar un refresco a sorbos durante toda la tarde daña más los dientes que tomarlo con la comida.\n- La diabetes tipo 1 de un compañero no es culpa de lo que comió.",
      act: { t: "Frecuencia vs cantidad", seg: "verde", pasos: ["Anota durante un día cada vez que comes o bebes algo con azúcar.", "Cuenta cuántas veces fue entre comidas.", "Piensa cómo agrupar los dulces con las comidas para reducir la frecuencia.", "Revisa si te cepillas con pasta con flúor dos veces al día."], obs: "Reducir la frecuencia protege los dientes aunque no cambies todo." },
      mitos: [["La diabetes la causa comer mucha azúcar, y punto.", "La tipo 2 resulta de varios factores (resistencia a la insulina, herencia, sedentarismo, sueño); la tipo 1 es autoinmune."], ["El azúcar es tan adictivo como la cocaína.", "Es muy placentero y fácil de consumir de más, pero no se ha demostrado una adicción equivalente en personas."]],
      err: ["Culpar a las personas con diabetes tipo 1.", "Pensar que si no tienes síntomas, el hígado graso no existe."],
      consultar: "Consulta si hay sed y orina excesivas, cansancio y pérdida de peso sin explicación, antecedentes familiares de diabetes con sobrepeso, o manchas oscuras en el cuello o las axilas (posible resistencia a la insulina).",
      ejer: [["¿Por qué la frecuencia importa en las caries?", "Porque cada vez que comes azúcar las bacterias producen ácido durante un rato; muchas veces al día mantienen la boca ácida."], ["¿Qué diferencia hay entre diabetes tipo 1 y tipo 2?", "La tipo 1 es autoinmune (no se produce insulina); la tipo 2 es por resistencia a la insulina y en ella influyen los hábitos."]],
      quiz: [
        { t: "om", p: "¿Qué factor importa más en las caries?", o: ["La frecuencia con que comes azúcar", "El color del azúcar", "La temperatura", "La hora del día"], c: 0, e: "Comer azúcar muchas veces mantiene la boca ácida." },
        { t: "om", p: "El exceso de fructosa en bebidas se asocia con…", o: ["Hígado graso", "Huesos más fuertes", "Mejor sueño", "Más memoria"], c: 0, e: "El hígado convierte el exceso de fructosa en grasa." },
        { t: "vf", p: "La diabetes tipo 1 se debe principalmente a malos hábitos.", c: false, e: "Es autoinmune." },
        { t: "om", p: "¿Qué protege los dientes del azúcar?", o: ["Pasta con flúor y menos azúcar entre comidas", "Enjuagarse con refresco", "Comer dulces todo el día", "No cepillarse"], c: 0, e: "El flúor fortalece el esmalte." },
        { t: "mito", p: "«Un pastel en un cumpleaños daña tu salud.»", c: false, e: "Lo que importa es el consumo habitual, no el ocasional." }
      ],
      res: ["El problema es el consumo frecuente y abundante.", "El azúcar frecuente favorece las caries.", "El exceso de fructosa favorece el hígado graso.", "Las bebidas azucaradas aumentan el riesgo de diabetes tipo 2.", "La meta es reducir sin culpa, no eliminar."]
    },
    {
      id: "6-7", t: "Comidas que dan energía estable", d: "Combinar carbohidrato + proteína + fibra; índice glucémico como guía.", min: 35,
      preg: "¿Qué puedes desayunar que te mantenga con energía hasta la hora de la comida?",
      obj: ["Combinar carbohidratos, proteína, fibra y grasa en una comida.", "Diseñar desayunos y colaciones con energía estable.", "Adaptar las opciones a tu presupuesto y tus costumbres."],
      txt: `## La fórmula de la energía estable
> Carbohidrato (de preferencia integral) + proteína + fibra (verdura o fruta) + un poco de grasa saludable + agua.

## Desayunos ejemplo
| Rápido | Con más tiempo |
|---|---|
| Avena con leche, plátano y cacahuates | Huevos con nopales y tortilla de maíz, frijoles |
| Pan integral con queso y jitomate, una fruta | Chilaquiles con pollo y frijoles (porción moderada) |
| Yogur natural con fruta y avena | Arepa integral con queso y aguacate |
| Tortilla con frijoles y queso | Molletes integrales con pico de gallo |

## Colaciones (refrigerios)
Fruta con un puñado de nueces o cacahuates; jícama, pepino o zanahoria con limón; palomitas naturales; yogur natural; un huevo cocido; garbanzos tostados.

## Antes de entrenar o de un examen
- 2–3 horas antes: una comida normal equilibrada.
- 30–60 minutos antes, si tienes hambre: algo ligero con carbohidrato (un plátano, pan con un poco de crema de cacahuate).

## Leer el plato, no solo el índice glucémico
El índice glucémico de un alimento cambia con lo que lo acompaña. El arroz blanco solo sube rápido la glucosa; con frijoles, verdura y pollo, mucho menos. Por eso es más útil pensar en **combinaciones** que en listas de alimentos «prohibidos».

## Presupuesto
Las leguminosas (frijoles, lentejas, garbanzos), el huevo, la avena, la tortilla de maíz y las frutas y verduras de temporada son baratas y nutritivas. Comer bien no requiere productos caros ni «superalimentos».`,
      idea: { t: "Combinar carbohidrato integral, proteína, fibra y un poco de grasa da energía estable; importan las combinaciones más que los alimentos aislados.", ev: "probable" },
      vida: "- Un taco de frijoles con queso y verdura en la escuela da más energía estable que unas galletas con jugo.\n- En el trabajo, una colación de fruta y cacahuates evita el bajón de las 17:00.",
      act: { t: "Diseña 3 desayunos y 3 colaciones", seg: "verde", pasos: ["Con alimentos que haya en tu casa, diseña 3 desayunos con la fórmula de esta lección.", "Diseña 3 colaciones para la escuela o el trabajo.", "Prueba uno nuevo cada día durante 3 días.", "Anota tu energía y tu hambre a media mañana."], obs: "Elige las opciones que te gusten y sean fáciles: así las mantendrás." },
      herr: "H2",
      mitos: [["Hay que dejar de comer arroz, pan y tortilla para tener energía.", "Se pueden comer en porciones razonables y acompañados; la tortilla de maíz y los integrales aportan fibra."]],
      err: ["Desayunar solo café o nada y luego comer de más.", "Creer que comer bien es caro."],
      ejer: [["Mejora este desayuno: pan dulce con jugo.", "Por ejemplo: pan integral con huevo o queso, una fruta entera y agua o leche."], ["¿Por qué el arroz con frijoles y verdura sube menos la glucosa que el arroz solo?", "Porque la fibra y la proteína frenan la absorción del almidón."]],
      quiz: [
        { t: "om", p: "¿Qué desayuno da energía más estable?", o: ["Huevo con tortilla y fruta", "Refresco y galletas", "Solo café con azúcar", "Pan dulce con jugo"], c: 0, e: "Combina proteína, carbohidrato y fibra." },
        { t: "om", p: "¿Qué colación es más equilibrada?", o: ["Fruta con un puñado de cacahuates", "Una bebida energética", "Dulces", "Papas fritas y refresco"], c: 0, e: "Aporta fibra, proteína y grasas saludables." },
        { t: "vf", p: "Comer bien requiere productos caros o «superalimentos».", c: false, e: "Leguminosas, huevo, avena, tortilla y fruta de temporada son baratos y nutritivos." },
        { t: "om", p: "El índice glucémico de un alimento…", o: ["Cambia según lo que lo acompaña", "Nunca cambia", "Solo importa en los dulces", "Mide las proteínas"], c: 0, e: "Las combinaciones cambian la respuesta de glucosa." },
        { t: "om", p: "Si tienes hambre 45 minutos antes de entrenar, conviene…", o: ["Algo ligero como un plátano", "Una comida muy grasosa", "Nada nunca", "Un litro de refresco"], c: 0, e: "Un carbohidrato ligero da energía sin pesadez." }
      ],
      res: ["La fórmula: carbohidrato integral + proteína + fibra + grasa saludable + agua.", "Hay desayunos rápidos y económicos que dan energía estable.", "Las colaciones con fruta y frutos secos evitan el bajón.", "Las combinaciones importan más que el índice glucémico aislado.", "Comer bien no requiere productos caros."]
    }
  ]
});
