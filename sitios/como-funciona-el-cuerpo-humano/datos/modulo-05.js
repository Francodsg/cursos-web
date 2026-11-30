// M5. Energía y metabolismo
registrarModulo({
  id: "m5", n: 5, nivel: 3, titulo: "Energía y metabolismo", quizMin: 25, quizN: 15,
  objetivo: "Explicar de dónde sale la energía del cuerpo, qué son las calorías, el ATP y el metabolismo, y cuáles son las causas comunes del cansancio.",
  vida: ["Por qué te cansas en la clase de después del almuerzo.", "«Tengo el metabolismo lento»: qué hay de cierto.", "Por qué después de correr 100 m te falta el aire aunque solo hayan sido 12 segundos."],
  actividades: ["Estimar tu gasto diario con la calculadora [Gasto energético estimado](#/calculadora/C2) (solo adultos).", "Comparar actividades en [Sistemas de energía en el ejercicio](#/simulacion/S5).", "Registrar tu energía cada 2 horas durante un día (lección 5.8)."],
  sims: ["S5"], calcs: ["C2"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena el camino de la energía.", o: ["Sol", "Planta (fotosíntesis)", "Alimento", "Glucosa en la sangre", "ATP en la mitocondria"], e: "La energía del sol queda guardada en los alimentos y tus células la convierten en ATP.", lec: "5-1" },
    { t: "rel", p: "Relaciona cada nutriente con su energía aproximada.", pares: [["Carbohidratos", "4 kcal por gramo"], ["Proteínas", "4 kcal por gramo"], ["Grasas", "9 kcal por gramo"], ["Alcohol", "7 kcal por gramo"]], e: "Las grasas son el nutriente con más energía por gramo.", lec: "5-2" },
    { t: "om", p: "Una barra tiene 10 g de grasa, 20 g de carbohidratos y 5 g de proteína. ¿Cuántas kcal aporta aproximadamente?", o: ["190 kcal", "35 kcal", "500 kcal", "90 kcal"], c: 0, e: "10 × 9 + 20 × 4 + 5 × 4 = 90 + 80 + 20 = 190 kcal.", lec: "5-2" }
  ],
  lecciones: [
    {
      id: "5-1", t: "De la luz del sol a tu plato", d: "Seguir la energía desde la fotosíntesis hasta tus músculos.", min: 30,
      preg: "Cuando levantas la mano, ¿de dónde salió la energía para moverla?",
      obj: ["Explicar que la energía de los alimentos viene del sol.", "Describir la idea de fotosíntesis y respiración como procesos opuestos.", "Reconocer que la energía no se crea: se transforma."],
      txt: `## La energía no se crea, se transforma
La primera ley de la termodinámica dice que la energía no se crea ni se destruye: solo cambia de forma. Tu cuerpo no «fabrica» energía; la **transforma** desde la comida.

## El camino de la energía
1. **El sol** envía luz.
2. **Las plantas** hacen [[fotosíntesis]]: usan luz, agua y CO₂ para fabricar glucosa y liberan oxígeno. La energía del sol queda guardada en los enlaces químicos de la glucosa.
3. **Los animales** comen plantas (o a otros animales) y obtienen esa energía.
4. **Tú** comes y digieres: la glucosa, las grasas y las proteínas llegan a tus células.
5. **Tus mitocondrias** hacen la **respiración celular**: usan oxígeno para romper esos combustibles y guardar la energía en [[ATP]], liberando CO₂ y agua.

Fíjate: la respiración celular es casi la fotosíntesis al revés. Las plantas fabrican glucosa y oxígeno; nosotros los usamos y devolvemos CO₂ y agua.

## ¿Y el calor?
Ninguna transformación es perfecta. Cerca del **60 % de la energía** de la comida se convierte en calor; por eso tu cuerpo está tibio, y por eso al hacer ejercicio sudas.

## En qué gastas la energía
| Uso | Porcentaje aproximado del gasto diario |
|---|---|
| Mantenerte vivo en reposo (metabolismo basal): corazón, cerebro, hígado, riñones, temperatura | 60–70 % |
| Digerir la comida | ≈ 10 % |
| Moverte (ejercicio y actividad diaria) | 15–30 % |`,
      idea: { t: "La energía de tu cuerpo viene del sol, guardada por las plantas en los alimentos y convertida por tus mitocondrias en ATP y calor.", ev: "solida" },
      vida: "- Cuando hace frío, tienes más hambre: parte de la energía se usa para producir calor.\n- Al hacer ejercicio sientes calor porque gran parte de la energía se convierte en calor.",
      act: { t: "Rastrea la energía de tu desayuno", seg: "verde", pasos: ["Elige un alimento de tu desayuno (por ejemplo, una tortilla).", "Escribe de qué planta viene y qué necesitó para crecer.", "Escribe cómo llega su energía a tus músculos.", "Repite con un alimento de origen animal (por ejemplo, un huevo)."], obs: "Toda la energía, también la del huevo, empezó como luz del sol." },
      mitos: [["Algunos alimentos tienen «calorías negativas» (gastas más al digerirlos de lo que aportan).", "Digerir gasta una fracción de la energía del alimento; no existen alimentos con calorías negativas, aunque el apio y el pepino aportan muy poca."]],
      err: ["Pensar que el cuerpo «crea» energía de la nada.", "Creer que la mayoría de la energía se gasta haciendo ejercicio: la mayor parte se gasta en mantenerte vivo."],
      ejer: [["¿Qué proceso guarda la energía del sol en la glucosa?", "La fotosíntesis de las plantas."], ["¿Qué porcentaje aproximado del gasto diario es el metabolismo basal?", "Entre el 60 y el 70 %."]],
      quiz: [
        { t: "om", p: "¿De dónde viene originalmente la energía de los alimentos?", o: ["Del sol", "Del agua", "De la sal", "De la tierra"], c: 0, e: "Las plantas guardan la energía de la luz solar." },
        { t: "vf", p: "La respiración celular es casi el proceso contrario de la fotosíntesis.", c: true, e: "Una fabrica glucosa y oxígeno; la otra los usa y libera CO₂ y agua." },
        { t: "om", p: "¿En qué se gasta la mayor parte de la energía diaria?", o: ["En mantenerte vivo en reposo", "En hacer ejercicio", "En pensar en comida", "En dormir de lado"], c: 0, e: "El metabolismo basal es el 60–70 %." },
        { t: "om", p: "¿En qué se convierte gran parte de la energía de la comida?", o: ["En calor", "En agua pura", "En luz", "En sonido"], c: 0, e: "Cerca del 60 % termina como calor." },
        { t: "mito", p: "«El apio tiene calorías negativas.»", c: false, e: "Tiene muy pocas, pero no son negativas." }
      ],
      res: ["La energía no se crea: se transforma.", "Las plantas guardan la energía del sol en la glucosa.", "Tus mitocondrias la convierten en ATP.", "Gran parte termina como calor.", "La mayor parte del gasto diario es el metabolismo basal."]
    },
    {
      id: "5-2", e: true, t: "Qué es una caloría", d: "Definir kcal y kJ; cuánta energía aportan carbohidratos, proteínas y grasas (4/4/9).", min: 35,
      preg: "Una etiqueta dice «250 kcal». ¿Qué significa ese número exactamente?",
      obj: ["Definir caloría y kilocaloría.", "Convertir entre kcal y kJ.", "Calcular la energía de un alimento a partir de sus nutrientes."],
      txt: `## Definición
Una **caloría** es la energía necesaria para subir 1 °C la temperatura de 1 gramo de agua. Es muy poca, así que en nutrición se usa la **[[kilocaloría]] (kcal)**: 1 000 calorías. Cuando una etiqueta dice «calorías» en realidad son kilocalorías.

En el Sistema Internacional la unidad de energía es el **julio (J)**. Por eso muchas etiquetas dan también **kilojulios (kJ)**:
> 1 kcal = 4,184 kJ

## Energía de cada nutriente
| Nutriente | kcal por gramo |
|---|---|
| Carbohidratos | 4 |
| Proteínas | 4 |
| Grasas | 9 |
| Alcohol | 7 |
| Fibra | ≈ 2 (parcialmente aprovechable) |
| Agua, vitaminas, minerales | 0 |

## Ejemplo resuelto
Un yogur tiene 12 g de carbohidratos, 5 g de proteína y 3 g de grasa.
1. Carbohidratos: 12 × 4 = 48 kcal
2. Proteínas: 5 × 4 = 20 kcal
3. Grasas: 3 × 9 = 27 kcal
4. Total ≈ 95 kcal ≈ 397 kJ

## ¿Cuántas kcal necesito?
Depende de la edad, el tamaño, el sexo, el crecimiento y la actividad. Como referencia general, las etiquetas usan **2 000 kcal al día**, pero hay quien necesita 1 600 y quien necesita 3 000 (por ejemplo, un adolescente muy activo).

## La caloría no lo es todo
Dos alimentos con las mismas kcal pueden tener efectos muy distintos: 200 kcal de refresco no llenan, suben rápido la glucosa y no aportan nada más; 200 kcal de frijoles con tortilla dan fibra, proteína, hierro y saciedad. Por eso este curso **no** propone contar calorías obsesivamente, sino entenderlas.`,
      idea: { t: "Una kilocaloría es una unidad de energía; carbohidratos y proteínas aportan 4 kcal/g y las grasas 9 kcal/g, pero la calidad del alimento importa tanto como el número.", ev: "solida" },
      vida: "- Una lata de refresco de 355 mL tiene unas 150 kcal, casi todas de azúcar.\n- Un puñado de nueces tiene muchas kcal por la grasa, pero también fibra, proteína y grasas saludables.",
      act: { t: "Calcula las kcal de una etiqueta", seg: "verde", pasos: ["Toma un empaque de tu casa con etiqueta nutrimental.", "Anota los gramos de carbohidratos, proteínas y grasas por porción.", "Calcula: carbohidratos × 4 + proteínas × 4 + grasas × 9.", "Compara con las kcal que dice la etiqueta."], obs: "Suele coincidir aproximadamente; las diferencias vienen de la fibra y el redondeo." },
      mitos: [["Todas las calorías son iguales para la salud.", "Como energía sí, pero los alimentos tienen efectos muy distintos en la saciedad, la glucosa y los nutrientes que aportan."]],
      err: ["Confundir calorías con kilocalorías.", "Elegir alimentos solo por tener «pocas calorías» aunque no nutran."],
      consultar: "Si contar calorías te genera ansiedad, culpa o te lleva a comer muy poco, habla con un profesional de la salud.",
      ejer: [["¿Cuántos kJ son 500 kcal?", "500 × 4,184 ≈ 2 092 kJ."], ["Un alimento tiene 20 g de carbohidratos, 10 g de proteína y 5 g de grasa. ¿Cuántas kcal?", "20 × 4 + 10 × 4 + 5 × 9 = 80 + 40 + 45 = 165 kcal."]],
      quiz: [
        { t: "om", p: "¿Cuántas kcal aporta 1 g de grasa?", o: ["9", "4", "7", "0"], c: 0, e: "Las grasas aportan 9 kcal por gramo." },
        { t: "om", p: "1 kcal equivale a…", o: ["4,184 kJ", "1 000 kJ", "1 J", "100 kJ"], c: 0, e: "1 kcal = 4,184 kJ." },
        { t: "om", p: "¿Cuántas kcal tienen 25 g de azúcar?", o: ["100", "25", "225", "4"], c: 0, e: "25 × 4 = 100 kcal." },
        { t: "vf", p: "El agua y las vitaminas aportan calorías.", c: false, e: "No aportan energía." },
        { t: "mito", p: "«Para comer bien hay que contar todas las calorías.»", c: false, e: "Entender las calorías ayuda, pero la calidad del alimento importa mucho." }
      ],
      res: ["Una kilocaloría es una unidad de energía.", "1 kcal = 4,184 kJ.", "Carbohidratos y proteínas: 4 kcal/g; grasas: 9 kcal/g; alcohol: 7 kcal/g.", "2 000 kcal es solo una referencia de las etiquetas.", "La calidad del alimento importa tanto como sus calorías."]
    },
    {
      id: "5-3", e: true, t: "ATP: la moneda de energía", d: "Explicar cómo el ATP guarda y libera energía en la célula.", min: 40,
      preg: "Si la glucosa es el «dinero en el banco», ¿cuál es el «dinero en efectivo» que usan tus células para pagar cada movimiento?",
      obj: ["Describir qué es el ATP.", "Explicar cómo libera energía.", "Relacionar el ATP con la contracción muscular, el cerebro y el transporte en las células."],
      txt: `## La moneda de la célula
El **[[ATP]]** (trifosfato de adenosina) es una molécula con tres grupos fosfato. Cuando la célula rompe el enlace del último fosfato, libera energía y queda **ADP** (difosfato) más un fosfato. Después, la mitocondria vuelve a pegar ese fosfato usando la energía de la comida: ADP + fosfato → ATP.

Es como una batería recargable: se descarga al usarla y se recarga con la comida.

## ¿Para qué se usa?
- **Contraer músculos** (actina y miosina, lección 1.6).
- **Bombas de la membrana** que mueven sodio, potasio y otras sustancias: el cerebro gasta gran parte de su ATP en esto.
- **Fabricar** proteínas, ADN y otras moléculas.
- **Enviar señales** entre neuronas.

## Cifras sorprendentes
- En un momento dado tienes solo unos **250 gramos** de ATP en todo el cuerpo: alcanza para unos segundos de esfuerzo.
- Pero lo reciclas tan rápido que en un día fabricas y usas aproximadamente **tu propio peso en ATP**.

## Los combustibles
El cuerpo recarga ATP a partir de:
| Combustible | Dónde se guarda | Velocidad |
|---|---|---|
| Fosfocreatina | Músculo | Inmediata (segundos) |
| Glucosa y glucógeno | Sangre, músculo, hígado | Rápida |
| Grasas | Tejido adiposo, músculo | Lenta pero casi ilimitada |
| Proteínas | Músculo y otros tejidos | Solo en pequeña medida (ayuno largo, ejercicio muy prolongado) |

## Sin ATP no hay vida
Algunos venenos (como el cianuro) bloquean la fabricación de ATP en la mitocondria: las células se quedan sin energía en minutos. Esto muestra lo vital que es esta molécula.`,
      idea: { t: "El ATP es la moneda de energía de la célula: se usa y se recarga continuamente; en un día reciclas cerca de tu peso en ATP.", ev: "solida" },
      vida: "- Al hacer una sentadilla, cada fibra de tus muslos gasta ATP en cada contracción.\n- Pensar también gasta ATP: el cerebro lo usa para mantener sus bombas de iones.",
      act: { t: "La batería que se agota", seg: "amarillo", pasos: ["Aprieta el puño con toda tu fuerza durante 10 segundos.", "Descansa 10 segundos y repite 5 veces sin descanso largo.", "Nota cuándo empieza a costar.", "Descansa 2 minutos y vuelve a apretar."], obs: "Al principio usas ATP y fosfocreatina; se agotan rápido. Tras el descanso se recargan." },
      mitos: [["Los suplementos de ATP dan energía extra.", "El ATP tomado por boca se digiere; el cuerpo fabrica su propio ATP a partir de la comida."]],
      err: ["Pensar que la glucosa se usa directamente en el músculo: primero se convierte en ATP.", "Creer que el cuerpo guarda grandes cantidades de ATP."],
      ejer: [["¿Qué queda cuando el ATP libera energía?", "ADP y un fosfato."], ["¿Por qué decimos que el ATP es como una batería recargable?", "Porque se descarga al usarse (ATP → ADP) y se recarga con la energía de la comida (ADP → ATP)."]],
      quiz: [
        { t: "om", p: "¿Qué significa ATP?", o: ["Trifosfato de adenosina", "Ácido total proteico", "Agua, tierra y proteína", "Alimento tipo pan"], c: 0, e: "Tiene tres grupos fosfato." },
        { t: "om", p: "¿Dónde se recarga la mayor parte del ATP?", o: ["En las mitocondrias", "En el núcleo", "En los huesos", "En la piel"], c: 0, e: "La respiración celular ocurre en las mitocondrias." },
        { t: "vf", p: "En un día reciclas aproximadamente tu propio peso en ATP.", c: true, e: "Aunque en cada momento solo tienes unos 250 g." },
        { t: "om", p: "¿Qué combustible da ATP de forma inmediata en el músculo?", o: ["La fosfocreatina", "La grasa", "La proteína", "La fibra"], c: 0, e: "Dura solo unos segundos." },
        { t: "mito", p: "«Tomar suplementos de ATP te da más energía.»", c: false, e: "Se digieren; el cuerpo fabrica su propio ATP." }
      ],
      res: ["El ATP es la moneda de energía de la célula.", "Libera energía al convertirse en ADP.", "Se recarga en las mitocondrias con la energía de la comida.", "Se usa para contraer músculos, mover sustancias y fabricar moléculas.", "Se recicla constantemente: casi tu peso al día."]
    },
    {
      id: "5-4", e: true, t: "Respiración celular y mitocondrias", d: "Describir glucólisis, ciclo de Krebs y cadena respiratoria sin fórmulas complejas.", min: 40,
      preg: "¿Por qué necesitas respirar oxígeno para tener energía?",
      obj: ["Describir las tres etapas de la respiración celular.", "Explicar el papel del oxígeno.", "Explicar cómo el ejercicio aumenta las mitocondrias."],
      txt: `La **respiración celular** es la forma en que tus células sacan la energía de la glucosa (y de las grasas) para fabricar [[ATP]]. Ocurre en tres etapas:

## 1. Glucólisis (en el citoplasma)
La glucosa (6 carbonos) se parte en dos moléculas de **piruvato** (3 carbonos). Produce un poco de ATP (2) y **no necesita oxígeno**. Es rápida.
- Si hay poco oxígeno o el esfuerzo es muy intenso, el piruvato se convierte en **lactato** para que la glucólisis siga funcionando (lección 5.5).

## 2. Ciclo de Krebs (dentro de la mitocondria)
El piruvato entra a la [[mitocondria]] y se desarma paso a paso. Se libera **CO₂** (el que exhalas) y se cargan «transportadores» de electrones con energía. Las grasas también entran aquí, cortadas en pedazos de 2 carbonos.

## 3. Cadena respiratoria (en la membrana interna de la mitocondria)
Los transportadores llevan su energía a una cadena de proteínas que funciona como una presa hidroeléctrica: bombea partículas y luego las deja pasar por una «turbina» (la ATP sintasa) que fabrica muchísimo ATP. Al final, el **oxígeno** recibe los electrones y se forma **agua**.

**Sin oxígeno, la cadena se detiene.** Por eso respirar es vital: de una glucosa con oxígeno se obtienen unos **30–32 ATP**; sin oxígeno, solo 2.

## La mitocondria se entrena
Las mitocondrias tienen su propio ADN y se multiplican cuando las necesitas. El ejercicio aeróbico regular aumenta su número y su eficiencia: por eso con entrenamiento te cansas menos haciendo lo mismo. La inactividad hace lo contrario.

## Resumen en una línea
Glucosa + oxígeno → CO₂ + agua + ATP + calor.`,
      idea: { t: "Con oxígeno, la mitocondria saca unos 30 ATP de cada glucosa; sin oxígeno solo 2. El ejercicio regular multiplica las mitocondrias.", ev: "solida" },
      vida: "- El CO₂ que exhalas viene del ciclo de Krebs de tus células.\n- Una persona entrenada sube escaleras sin cansarse porque sus músculos tienen más mitocondrias.",
      act: { t: "Comprueba el CO₂", seg: "verde", pasos: ["Cuenta tus respiraciones por minuto en reposo.", "Haz 30 segundos de sentadillas o salta en el lugar.", "Cuenta otra vez tus respiraciones.", "Explica con lo aprendido por qué respiras más rápido."], obs: "Tus músculos hicieron más respiración celular, produjeron más CO₂ y el cerebro aceleró la respiración." },
      mitos: [["Sudar es la forma en que se elimina la grasa.", "La grasa usada se elimina sobre todo como CO₂ por los pulmones y como agua."]],
      err: ["Pensar que el oxígeno se convierte en CO₂ directamente: el carbono del CO₂ viene de la glucosa y las grasas.", "Creer que las mitocondrias no cambian con el ejercicio."],
      ejer: [["¿En qué etapa se produce el CO₂ que exhalas?", "En el ciclo de Krebs."], ["¿Cuántos ATP aproximados da una glucosa con y sin oxígeno?", "Con oxígeno unos 30–32; sin oxígeno, 2."]],
      quiz: [
        { t: "ord", p: "Ordena las etapas de la respiración celular.", o: ["Glucólisis", "Ciclo de Krebs", "Cadena respiratoria"], e: "Primero la glucólisis en el citoplasma, luego Krebs y la cadena en la mitocondria." },
        { t: "om", p: "¿Qué etapa no necesita oxígeno?", o: ["La glucólisis", "El ciclo de Krebs", "La cadena respiratoria", "Ninguna"], c: 0, e: "La glucólisis ocurre sin oxígeno." },
        { t: "om", p: "¿Qué forma el oxígeno al final de la cadena respiratoria?", o: ["Agua", "Glucosa", "Grasa", "Sal"], c: 0, e: "El oxígeno recibe electrones y forma agua." },
        { t: "vf", p: "La grasa que «quemas» sale del cuerpo principalmente como CO₂ al respirar.", c: true, e: "La mayor parte de su masa sale como CO₂." },
        { t: "om", p: "¿Qué hace el ejercicio aeróbico regular con las mitocondrias?", o: ["Aumenta su número y eficiencia", "Las elimina", "Las vuelve más lentas", "Nada"], c: 0, e: "Por eso mejora la resistencia." }
      ],
      res: ["La respiración celular tiene tres etapas.", "La glucólisis no necesita oxígeno y da poco ATP.", "Krebs produce el CO₂ que exhalas.", "La cadena respiratoria usa oxígeno y fabrica mucho ATP.", "El ejercicio multiplica las mitocondrias."]
    },
    {
      id: "5-5", t: "Tres sistemas de energía", d: "Distinguir fosfocreatina, sistema anaeróbico (lactato) y aeróbico con ejemplos deportivos.", min: 40,
      preg: "¿Por qué un velocista no puede correr 10 km a la misma velocidad que corre 100 m?",
      obj: ["Distinguir los tres sistemas de energía.", "Relacionar cada sistema con tipos de ejercicio.", "Explicar qué es el lactato y aclarar mitos sobre él."],
      txt: `Tu cuerpo tiene tres formas de recargar [[ATP]]. Funcionan **a la vez**, pero según la intensidad y la duración domina una u otra.

| Sistema | Combustible | Velocidad | Dura a tope | Ejemplos |
|---|---|---|---|---|
| Fosfocreatina | Fosfocreatina del músculo | Inmediata | ≈ 10 s | Salto, lanzamiento, 100 m |
| Glucolítico (anaeróbico) | Glucosa y glucógeno sin oxígeno | Rápida | ≈ 30 s – 2 min | 400 m, subir corriendo varios pisos |
| Aeróbico (oxidativo) | Glucosa y grasas con oxígeno | Lenta | Horas | Caminar, 5 km, partido de fútbol |

## El lactato: no es el villano
En esfuerzos muy intensos, el piruvato se convierte en **lactato** para que la glucólisis siga. Durante años se culpó al «ácido láctico» de la fatiga y del dolor del día siguiente, pero:
- El lactato **es un combustible**: el corazón, el hígado y otros músculos lo usan.
- La sensación de «quemazón» durante el esfuerzo se debe a la acumulación de iones de hidrógeno y otros cambios, no al lactato en sí.
- El **dolor muscular de 1–2 días después** (agujetas) se debe a microdaños en las fibras y la inflamación de reparación, no al lactato.

## Grasa como combustible
En reposo y a intensidad baja, una gran parte del combustible es grasa. A intensidad alta se usa más glucosa. Pero para perder grasa corporal importa sobre todo el balance de energía total y la constancia, no «quemar grasa» durante el ejercicio.

## Aplicación
- Para la salud cardiovascular: actividad aeróbica casi todos los días.
- Para la fuerza y los huesos: esfuerzos cortos e intensos (fuerza, saltos) 2–3 veces por semana.
- Lo mejor es combinar (M9).`,
      idea: { t: "Fosfocreatina, glucólisis y sistema aeróbico recargan ATP a distintas velocidades; el lactato es un combustible, no el culpable de las agujetas.", ev: "solida" },
      vida: "- En un partido de fútbol usas los tres: sprints (fosfocreatina), jugadas intensas (glucólisis) y trote constante (aeróbico).\n- Si subes 10 pisos corriendo, a la mitad sientes quemazón y tienes que bajar el ritmo.",
      act: { t: "Compara actividades", seg: "verde", pasos: ["Abre [Sistemas de energía en el ejercicio](#/simulacion/S5).", "Compara el 100 m, el 400 m y los 5 km.", "Anota qué sistema domina en cada uno.", "Piensa en tu deporte o actividad favorita y estima qué sistema usa más."], obs: "Cuanto más dura el esfuerzo, más domina el sistema aeróbico." },
      sim: "S5",
      mitos: [["El ácido láctico causa las agujetas del día siguiente.", "Las agujetas se deben a microdaños musculares y su reparación; el lactato se elimina en una o dos horas."], ["Solo se quema grasa después de 30 minutos de ejercicio.", "Se usa grasa desde el principio, en distinta proporción según la intensidad."]],
      err: ["Pensar que un solo sistema funciona a la vez.", "Hacer siempre el mismo tipo de ejercicio."],
      ejer: [["¿Qué sistema domina en un salto de longitud?", "La fosfocreatina."], ["¿Por qué un maratonista no puede ir a ritmo de sprint?", "Porque los sistemas rápidos se agotan en segundos o minutos; en distancias largas domina el sistema aeróbico, que es más lento."]],
      quiz: [
        { t: "om", p: "¿Qué sistema domina en una carrera de 100 m?", o: ["Fosfocreatina", "Aeróbico", "Proteínas", "Fibra"], c: 0, e: "Es inmediato y dura unos 10 segundos." },
        { t: "om", p: "¿Qué sistema puede funcionar durante horas?", o: ["El aeróbico", "La fosfocreatina", "El glucolítico a tope", "Ninguno"], c: 0, e: "Usa glucosa y grasas con oxígeno." },
        { t: "mito", p: "«El ácido láctico causa las agujetas del día siguiente.»", c: false, e: "Se deben a microdaños y su reparación." },
        { t: "vf", p: "El lactato puede usarse como combustible por el corazón.", c: true, e: "Es un combustible útil." },
        { t: "om", p: "En un partido de fútbol se usan…", o: ["Los tres sistemas", "Solo el aeróbico", "Solo la fosfocreatina", "Ninguno"], c: 0, e: "Hay sprints, jugadas intensas y trote." }
      ],
      res: ["Hay tres sistemas: fosfocreatina, glucolítico y aeróbico.", "Funcionan a la vez; domina uno según la intensidad y duración.", "El lactato es combustible, no la causa de las agujetas.", "La grasa se usa más a intensidad baja.", "Conviene combinar ejercicio aeróbico y de fuerza."]
    },
    {
      id: "5-6", e: true, t: "Metabolismo: cuánta energía gastas", d: "Explicar metabolismo basal, efecto térmico y actividad; estimar el gasto diario.", min: 40,
      preg: "Tu amigo come el doble que tú y no sube de peso. ¿Tiene un «metabolismo rápido»?",
      obj: ["Definir metabolismo y metabolismo basal.", "Describir los componentes del gasto energético diario.", "Explicar qué influye en el metabolismo y qué es mito."],
      txt: `El [[metabolismo]] es el conjunto de todas las reacciones químicas del cuerpo: las que construyen (anabolismo) y las que rompen (catabolismo). En lenguaje diario, «metabolismo» suele referirse a **cuánta energía gastas**.

## Componentes del gasto diario
1. **Metabolismo basal** (60–70 %): la energía para mantenerte vivo en reposo. Los órganos que más gastan son el hígado, el cerebro, el corazón y los riñones; el músculo también.
2. **Efecto térmico de los alimentos** (≈ 10 %): digerir y procesar la comida. Las proteínas tienen el efecto mayor.
3. **Actividad física** (15–30 %, a veces más): el ejercicio y, sobre todo, el **movimiento cotidiano** (caminar, estar de pie, hacer quehaceres), que puede variar cientos de kcal entre personas.

## Qué influye en el metabolismo basal
| Factor | Efecto |
|---|---|
| Tamaño corporal | Cuerpos más grandes gastan más |
| Masa muscular | Más músculo, algo más de gasto |
| Edad | Gasto alto en la infancia y adolescencia (crecimiento); estable en la adultez; baja poco a poco después de los 60 |
| Sexo | En promedio, los hombres gastan algo más por su mayor tamaño y masa muscular |
| Hormonas tiroideas | Pocas → metabolismo más lento (hipotiroidismo) |
| Dietas muy restrictivas | El cuerpo se adapta y gasta un poco menos |

## Estimar el gasto
Hay fórmulas para adultos como la de **Mifflin-St Jeor**, que usa peso, estatura, edad y sexo, multiplicada por un factor de actividad. Puedes probarla en la calculadora [Gasto energético estimado](#/calculadora/C2). Es solo una **estimación**: dos personas con los mismos datos pueden variar un 10 % o más. En niños y adolescentes las necesidades son distintas por el crecimiento.

## ¿Metabolismo rápido o lento?
Las diferencias reales de metabolismo basal entre personas parecidas son pequeñas. Las grandes diferencias suelen venir de cuánto se mueven sin darse cuenta, cuánto duermen, qué comen realmente y su masa muscular.`,
      idea: { t: "La mayor parte del gasto diario es el metabolismo basal; las diferencias entre personas vienen sobre todo del tamaño, el músculo y el movimiento cotidiano.", ev: "solida" },
      vida: "- Una persona que camina a todos lados y está de pie en su trabajo puede gastar 300–500 kcal más al día que alguien que pasa el día sentado.\n- Durante el estirón de la adolescencia el hambre aumenta porque el crecimiento gasta mucha energía.",
      act: { t: "Movimiento cotidiano", seg: "verde", pasos: ["Si tienes podómetro o un celular que cuente pasos, revisa tus pasos de 3 días.", "Si no, anota cuántos minutos caminas o estás de pie cada día.", "Piensa en dos formas de moverte más sin «hacer ejercicio» (escaleras, caminar a la tienda).", "(Solo adultos) Estima tu gasto con la [calculadora](#/calculadora/C2) con dos niveles de actividad distintos."], obs: "La diferencia entre «sedentario» y «ligero» suele ser de varios cientos de kcal." },
      calc: "C2",
      mitos: [["Comer de noche hace que todo se convierta en grasa.", "Lo que más importa es cuánto y qué comes en total; aunque cenar muy tarde puede afectar el sueño y la digestión."], ["Comer poco a poco muchas veces al día «acelera» el metabolismo.", "El efecto térmico depende de cuánto comes en total, no de cuántas veces."]],
      err: ["Culpar siempre al «metabolismo lento».", "Hacer dietas muy restrictivas: el cuerpo se adapta y gastas menos."],
      consultar: "Consulta si hay cansancio intenso, frío constante, piel seca y aumento de peso sin explicación (podría ser la tiroides), o pérdida de peso sin buscarla.",
      ejer: [["¿Cuáles son los tres componentes del gasto energético diario?", "Metabolismo basal, efecto térmico de los alimentos y actividad física."], ["¿Por qué la calculadora de gasto no sirve para adolescentes?", "Porque la fórmula está hecha para adultos; en la adolescencia el crecimiento cambia las necesidades."]],
      quiz: [
        { t: "om", p: "¿Qué componente es la mayor parte del gasto diario?", o: ["Metabolismo basal", "Efecto térmico", "Ejercicio intenso", "Pensar"], c: 0, e: "Es el 60–70 %." },
        { t: "om", p: "¿Qué nutriente tiene mayor efecto térmico?", o: ["Proteína", "Grasa", "Azúcar", "Agua"], c: 0, e: "Procesar proteínas gasta más energía." },
        { t: "vf", p: "El movimiento cotidiano (caminar, estar de pie) puede cambiar cientos de kcal al día.", c: true, e: "Es el componente más variable entre personas." },
        { t: "mito", p: "«Comer 6 veces al día acelera el metabolismo.»", c: false, e: "Depende del total, no del número de comidas." },
        { t: "om", p: "¿Qué glándula, si funciona poco, hace el metabolismo más lento?", o: ["La tiroides", "La pineal", "La vejiga", "El bazo"], c: 0, e: "El hipotiroidismo reduce el gasto." }
      ],
      res: ["Metabolismo es el conjunto de reacciones químicas del cuerpo.", "El gasto diario = basal + efecto térmico + actividad.", "El tamaño, el músculo, la edad y las hormonas influyen.", "Las fórmulas solo estiman y son para adultos.", "El movimiento cotidiano explica muchas diferencias entre personas."]
    },
    {
      id: "5-7", t: "Hormonas del metabolismo", d: "Explicar insulina, glucagón, tiroides y cortisol.", min: 35,
      preg: "¿Quién decide si la energía de tu comida se usa ahora o se guarda para después?",
      obj: ["Explicar el papel de la insulina y el glucagón.", "Describir el efecto de las hormonas tiroideas y del cortisol en la energía.", "Relacionar el sueño y el estrés con estas hormonas."],
      txt: `## Insulina: la hormona de «guardar»
Después de comer sube la glucosa en la sangre. El páncreas libera [[insulina]], que:
- Abre las «puertas» de las células del músculo y la grasa para que entre la glucosa.
- Ordena al hígado y al músculo guardar glucosa como **glucógeno**.
- Favorece que el exceso se guarde como grasa.
Cuando las células responden poco a la insulina hablamos de **resistencia a la insulina**, que favorecen el sedentarismo, el exceso de grasa abdominal, dormir poco y el estrés crónico. Puede llevar a la diabetes tipo 2.

## Glucagón: la hormona de «sacar»
Entre comidas y durante la noche, el páncreas libera [[glucagón]], que ordena al hígado soltar glucosa y al tejido graso liberar ácidos grasos. Así el cerebro nunca se queda sin combustible.

## Hormonas tiroideas: el acelerador
La tiroides regula la **velocidad** del metabolismo. Si produce poco (hipotiroidismo): cansancio, frío, lentitud, piel seca, aumento de peso. Si produce mucho (hipertiroidismo): pulso rápido, calor, nerviosismo, pérdida de peso. Se necesita **yodo** (por eso la sal yodada). Solo un análisis confirma un problema.

## Cortisol: energía para el estrés
El [[cortisol]] sube al despertar y ante el estrés. Libera glucosa y grasas para tener energía disponible. Es útil a corto plazo; si está alto mucho tiempo (estrés crónico, poco sueño), favorece la acumulación de grasa abdominal, la resistencia a la insulina y el mal sueño.

## Adrenalina
En un susto o un esfuerzo intenso libera glucosa y grasas en segundos.

## Todo conectado
Dormir poco → más cortisol y peor respuesta a la insulina. Estrés crónico → más cortisol. Ejercicio → los músculos captan glucosa incluso sin mucha insulina. Por eso sueño, estrés y movimiento influyen en tu energía.`,
      idea: { t: "La insulina guarda energía, el glucagón la saca, la tiroides fija la velocidad y el cortisol libera energía ante el estrés; el sueño y el ejercicio las regulan.", ev: "solida" },
      vida: "- Después de una comida con mucha azúcar, la insulina sube mucho; un rato después puede venir el «bajón».\n- Caminar 10–15 minutos después de comer ayuda a los músculos a captar glucosa.",
      act: { t: "Caminata después de comer", seg: "verde", pasos: ["Dos días, después de la comida principal, quédate sentado una hora.", "Otros dos días, camina 10–15 minutos después de comer.", "Anota tu energía y tu sueño de la tarde (1–5)."], obs: "Muchas personas notan menos modorra con la caminata." },
      mitos: [["La insulina es «mala» y engorda.", "La insulina es imprescindible para vivir; el problema es la resistencia a la insulina sostenida."]],
      err: ["Tomar suplementos «para la tiroides» sin diagnóstico.", "Pensar que el cortisol siempre es malo: también te ayuda a despertar."],
      consultar: "Consulta si tienes mucha sed, orinas mucho y bajas de peso sin explicación (posible diabetes), o síntomas de tiroides lenta o acelerada.",
      ejer: [["¿Qué hormona ordena al hígado soltar glucosa entre comidas?", "El glucagón."], ["¿Por qué el ejercicio ayuda a controlar la glucosa?", "Porque los músculos activos captan glucosa incluso con poca insulina."]],
      quiz: [
        { t: "om", p: "¿Qué hormona ayuda a que la glucosa entre a las células?", o: ["Insulina", "Glucagón", "Melatonina", "Grelina"], c: 0, e: "La insulina abre las puertas de las células." },
        { t: "om", p: "¿Qué mineral necesita la tiroides?", o: ["Yodo", "Hierro", "Calcio", "Flúor"], c: 0, e: "Por eso existe la sal yodada." },
        { t: "vf", p: "Dormir poco puede empeorar la respuesta a la insulina.", c: true, e: "El sueño corto aumenta la resistencia a la insulina." },
        { t: "rel", p: "Relaciona la hormona con su papel.", pares: [["Insulina", "Guardar energía"], ["Glucagón", "Sacar energía del hígado"], ["Hormona tiroidea", "Velocidad del metabolismo"]], e: "Cada hormona tiene una tarea." },
        { t: "om", p: "El cortisol alto por mucho tiempo favorece…", o: ["Grasa abdominal y mal sueño", "Mejor sueño", "Más músculo siempre", "Nada"], c: 0, e: "Es útil a corto plazo, dañino si es crónico." }
      ],
      res: ["La insulina guarda la energía de la comida.", "El glucagón saca energía entre comidas.", "La tiroides fija la velocidad del metabolismo.", "El cortisol y la adrenalina liberan energía ante el estrés.", "Sueño, estrés y ejercicio regulan estas hormonas."]
    },
    {
      id: "5-8", e: true, t: "¿Por qué me siento sin energía?", d: "Revisar causas comunes (sueño, comida, agua, sedentarismo, estrés) y señales para el médico (anemia, tiroides).", min: 40,
      preg: "Duermes, comes y aun así te sientes sin energía. ¿Por dónde empezar a buscar la causa?",
      obj: ["Enumerar las causas más comunes del cansancio.", "Usar una lista de revisión para identificar posibles causas.", "Reconocer cuándo el cansancio requiere consulta."],
      txt: `El cansancio es una de las molestias más frecuentes. Casi siempre tiene **varias causas a la vez**.

## Las 8 causas más comunes (revisa en este orden)
| Causa | Pregunta clave |
|---|---|
| 1. Sueño | ¿Duermo las horas recomendadas, con horario regular? |
| 2. Cafeína | ¿Dependo del café o de bebidas energéticas y me «bajo» después? |
| 3. Comidas | ¿Me salto el desayuno o como mucha azúcar rápida? |
| 4. Agua | ¿Tomo poca agua? (incluso una deshidratación leve causa fatiga) |
| 5. Movimiento | ¿Paso casi todo el día sentado? (moverse da energía) |
| 6. Estrés y ánimo | ¿Estoy preocupado, triste o agobiado? |
| 7. Pantallas | ¿Uso el celular hasta tarde y no descanso de verdad? |
| 8. Salud | ¿Podría haber anemia, tiroides, una infección u otra condición? |

## La paradoja del movimiento
Cuando estás cansado, moverte parece lo último que quieres. Pero en personas sanas, una caminata de 10 minutos suele **aumentar** la energía más que una botana dulce, y el ejercicio regular reduce la fatiga.

## Cansancio vs somnolencia
- **Somnolencia:** te quedas dormido si te sientas tranquilo (falta de sueño, apnea).
- **Fatiga:** te sientes sin fuerzas o sin ganas, aunque no te duermas (anemia, estrés, depresión, sedentarismo, infecciones).

## Señales de alarma: consulta
- Cansancio que dura más de **2–3 semanas** sin explicación clara.
- Con **palidez, falta de aire, mareos** (posible anemia).
- Con **frío, piel seca, aumento de peso** (posible tiroides).
- Con **mucha sed y orina abundante** (posible diabetes).
- Con **tristeza, pérdida de interés o pensamientos negativos** (posible depresión).
- Con **fiebre, pérdida de peso o sudores nocturnos**.

Un profesional puede pedir análisis sencillos (hemoglobina, glucosa, tiroides) para descartar causas médicas.`,
      idea: { t: "El cansancio suele tener varias causas: revisa sueño, cafeína, comida, agua, movimiento, estrés y pantallas; si dura semanas, consulta.", ev: "probable" },
      vida: "- Muchos estudiantes «cansados» duermen 6 horas, toman 2 bebidas energéticas y casi no se mueven.\n- Un trabajador de oficina puede tener más energía con pausas activas cada hora.",
      act: { t: "Registro de energía de un día", seg: "verde", pasos: ["Durante un día, cada 2 horas anota tu energía del 1 al 5.", "Anota al lado qué comiste o bebiste, cuánto te moviste y cómo dormiste la noche anterior.", "Revisa la tabla de las 8 causas y marca las que podrían aplicarte.", "Elige una para cambiar esta semana."], obs: "Busca momentos de «bajón» y qué pasó justo antes." },
      mitos: [["Si estás cansado, lo mejor es descansar y no moverte.", "En personas sanas, moverse un poco suele dar más energía."], ["Las vitaminas quitan el cansancio a cualquiera.", "Solo ayudan si hay una deficiencia confirmada."]],
      err: ["Tapar el cansancio con más cafeína.", "Ignorar un cansancio que dura semanas."],
      consultar: "Pide cita si el cansancio dura más de 2–3 semanas, aparece con palidez, falta de aire, cambios de peso, mucha sed, fiebre o tristeza persistente.",
      ejer: [["¿Cuál es la primera causa de cansancio que conviene revisar?", "El sueño."], ["¿Qué diferencia hay entre somnolencia y fatiga?", "Somnolencia es tendencia a quedarse dormido; fatiga es falta de fuerzas o ganas aunque no te duermas."]],
      quiz: [
        { t: "om", p: "¿Qué suele dar más energía a una persona sana cansada?", o: ["Una caminata de 10 minutos", "Un pastelito", "Otra bebida energética", "Acostarse toda la tarde"], c: 0, e: "El movimiento suave suele aumentar la energía." },
        { t: "om", p: "Cansancio con palidez y falta de aire puede indicar…", o: ["Anemia", "Exceso de sueño", "Buena salud", "Exceso de agua"], c: 0, e: "Es motivo de consulta y análisis." },
        { t: "vf", p: "Incluso una deshidratación leve puede causar fatiga.", c: true, e: "El agua influye en la energía y la concentración." },
        { t: "mito", p: "«Las vitaminas quitan el cansancio a cualquiera.»", c: false, e: "Solo ayudan si hay una deficiencia." },
        { t: "om", p: "¿Cuándo conviene consultar por cansancio?", o: ["Si dura más de 2–3 semanas sin explicación", "Nunca", "Solo si es de un día", "Solo después de los 80 años"], c: 0, e: "El cansancio persistente merece valoración." }
      ],
      res: ["El cansancio suele tener varias causas.", "Revisa primero sueño, cafeína, comida, agua y movimiento.", "Moverte un poco suele dar energía.", "Distingue somnolencia de fatiga.", "Si dura semanas o hay señales de alarma, consulta."]
    }
  ]
});
