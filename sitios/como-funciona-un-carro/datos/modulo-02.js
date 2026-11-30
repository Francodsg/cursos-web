// M2. Física para entender el carro
registrarModulo({
  id: "m2", n: 2, nivel: 1, t: "Física para entender el carro", quizMin: 25, quizN: 15, gen: ["potencia", "rendimiento", "frenado"],
  obj: "Usar los conceptos físicos de energía, fuerza, par, potencia, presión y calor que explican el resto del curso.",
  acts: ["Medir el brazo de tu llave de cruz y calcular el par que aplicas al aflojar una tuerca (lección 2.4).", "Empujar un carro en neutral en piso plano, con ayuda, para sentir la inercia (lección 2.2).", "Medir el rendimiento real de tu carro con el método de tanque lleno a tanque lleno (lección 2.8)."],
  sims: [], calcs: ["C3", "C12", "C14"],
  eval: "Quiz de módulo de 15 preguntas (25 min) con problemas numéricos de valores aleatorios (potencia, rendimiento y frenado). Se aprueba con el 70 %.",
  extra: [
    { t:"om", p:"¿Por qué un carro cargado tarda más en frenar?", o:["Porque tiene más masa y, a igual velocidad, más energía de movimiento", "Porque las llantas se calientan menos", "Porque el motor empuja más", "No tarda más"], c:0, e:"La energía cinética es ½·m·v²: más masa, más energía que disipar.", lec:"2.2" },
    { t:"vf", p:"A 5252 rpm, el par en lb·ft y la potencia en HP tienen el mismo valor.", c:true, e:"Porque HP = lb·ft × rpm / 5252.", lec:"2.4" }
  ],
  lecciones: [
    {
      id: "2.1", t: "Energía y sus transformaciones", min: 35,
      d: "Energía química, térmica, cinética y eléctrica; conservación; por qué duplicar la velocidad cuadruplica la energía.",
      preg: "¿Por qué un choque a 100 km/h es mucho más que el doble de grave que uno a 50 km/h?",
      obj: ["Distinguir las formas de energía que aparecen en un carro.", "Aplicar la fórmula de la energía cinética.", "Explicar por qué la velocidad es tan peligrosa."],
      txt: `La **energía** es la capacidad de hacer un trabajo: mover algo, calentarlo, iluminarlo. No se crea ni se destruye: **se transforma**. En un carro aparecen casi todas sus formas:

| Forma | Dónde aparece en el carro |
|---|---|
| **Química** | En el combustible y en la batería. |
| **Térmica (calor)** | En la combustión, el escape, el radiador y los frenos. |
| **Mecánica de movimiento (cinética)** | En el carro que avanza, en el cigüeñal que gira. |
| **Potencial** | Al subir una cuesta: el carro «guarda» energía que recupera al bajar. |
| **Eléctrica** | En la batería, el alternador, las luces y la computadora. |
| **Sonora y luminosa** | El claxon, los faros… y el ruido del motor, que también es energía perdida. |

## La energía cinética
Un cuerpo en movimiento tiene energía cinética:

> **E = ½ · m · v²**

donde **m** es la masa en kilogramos y **v** la velocidad en metros por segundo. El resultado está en **julios (J)**. Lo importante es el **cuadrado** de la velocidad: si duplicas la velocidad, la energía se **cuadruplica**; si la triplicas, se multiplica por nueve.

Para pasar de km/h a m/s divide entre 3,6: 50 km/h = 13,9 m/s; 100 km/h = 27,8 m/s.

## Por qué importa tanto
Toda esa energía tiene que ir a alguna parte cuando el carro se detiene:
- En una **frenada**, se convierte en calor en los frenos. Por eso frenar desde 100 km/h necesita **cuatro veces** más distancia de frenado que desde 50 km/h (lección [11.9](#/leccion/11.9)).
- En un **choque**, se convierte en deformación de la carrocería… y de las personas. Por eso los carros modernos tienen zonas que se deforman a propósito para absorberla (lección [15.4](#/leccion/15.4)).
- Al **acelerar**, el motor tiene que «darle» al carro toda esa energía. Por eso acelerar de 80 a 120 km/h gasta mucho más combustible que de 0 a 40.

## La energía potencial
Al subir una cuesta, el motor le da al carro **energía potencial**: E = m · g · h (g = 9,81 m/s², h = altura en metros). Al bajar, esa energía se convierte otra vez en velocidad. Si bajas frenando todo el tiempo, la conviertes en calor en los frenos y pueden **sobrecalentarse**; por eso en bajadas largas se usa el **freno de motor** (lección [11.7](#/leccion/11.7)).`,
      asi: `Fíjate en tus frenos después de bajar una montaña: los rines pueden quedar tan calientes que no se pueden tocar. Ahí está la energía potencial de la subida convertida en calor. Y en un carro híbrido o eléctrico, el indicador de energía muestra cómo, en las bajadas, la batería **se carga**: está recuperando parte de esa energía.`,
      form: `- Energía cinética: **E = ½ · m · v²** (J), con v en m/s.
- Energía potencial: **E = m · g · h** (J), con g = 9,81 m/s².
- km/h → m/s: **dividir entre 3,6**.
- 1 kWh = 3 600 000 J (3,6 MJ).`,
      ej: `**Un carro de 1200 kg a 50 y a 100 km/h.**
1. A 50 km/h: v = 50 / 3,6 = 13,9 m/s → E = ½ × 1200 × 13,9² = 0,5 × 1200 × 193 ≈ **115 700 J** (116 kJ).
2. A 100 km/h: v = 27,8 m/s → E = ½ × 1200 × 27,8² = 0,5 × 1200 × 772 ≈ **463 000 J** (463 kJ).
3. Comprobación: 463 / 116 ≈ **4**. El doble de velocidad, cuatro veces la energía.

Esa energía a 100 km/h equivale a dejar caer el carro desde unos **39 m** de altura (un edificio de 13 pisos): h = E / (m·g) = 463 000 / (1200 × 9,81) ≈ 39 m.`,
      prac: { s:"v", t:"Calcula la energía de tu carro a distintas velocidades", tiempo:"15 min", h:"Peso de tu carro (manual o tarjeta), calculadora.", pasos:["Busca el peso de tu carro y súmale 75 kg por persona.", "Calcula la energía cinética a 30, 60, 90 y 120 km/h.", "Calcula a qué altura de caída equivale cada una (h = E / (m × 9,81)).", "Haz una tabla y observa cómo crece."], obs:"Verás que de 60 a 120 km/h la energía se multiplica por cuatro.", alt:"Usa 1300 kg como peso de ejemplo." },
      mitos: ["«Ir a 120 en vez de 100 es solo un poco más peligroso.» La energía crece un 44 % (1,2² = 1,44).", "«Un carro pesado frena igual que uno ligero si tiene buenos frenos.» Tiene más energía que disipar; los frenos y las llantas trabajan más.", "«La energía se pierde al frenar.» No desaparece: se convierte en calor que ya no puedes usar (salvo con frenado regenerativo)."],
      taller: `Si después de una bajada larga notas olor a quemado, humo en una rueda o el pedal del freno se siente largo o débil, detente con seguridad y deja enfriar los frenos. Puede ser **fatiga de frenos** por sobrecalentamiento; si se repite, revisa pastillas y líquido de frenos.`,
      res: ["La energía no se crea ni se destruye: se transforma.", "En el carro hay energía química, térmica, cinética, potencial y eléctrica.", "La energía cinética es ½·m·v²: depende del cuadrado de la velocidad.", "Duplicar la velocidad cuadruplica la energía y la distancia de frenado.", "En bajadas largas, el freno de motor evita sobrecalentar los frenos."],
      q: [
        { t:"om", p:"Si duplicas la velocidad, ¿cuánto aumenta la energía cinética?", o:["Se multiplica por 4", "Se duplica", "Se triplica", "No cambia"], c:0, e:"E depende de v²: 2² = 4." },
        { t:"num", p:"¿Cuántos m/s son 72 km/h?", r:20, tol:0.01, u:"m/s", e:"72 / 3,6 = 20 m/s." },
        { t:"om", p:"Al frenar con frenos convencionales, la energía cinética se convierte sobre todo en…", o:["Calor", "Electricidad", "Combustible", "Presión de aceite"], c:0, e:"La fricción de pastillas y discos la convierte en calor." },
        { t:"vf", p:"Al subir una cuesta, el carro gana energía potencial que puede convertirse en velocidad al bajar.", c:true, e:"E = m·g·h." },
        { t:"num", p:"Un carro de 1000 kg va a 10 m/s. ¿Cuál es su energía cinética en julios?", r:50000, tol:0.01, u:"J", e:"½ × 1000 × 10² = 50 000 J." }
      ]
    },
    {
      id: "2.2", t: "Fuerza, masa y aceleración", min: 35,
      d: "F = m·a; peso; por qué un carro cargado acelera y frena peor.",
      preg: "Empujar un carro detenido cuesta muchísimo; una vez que se mueve, cuesta menos. ¿Por qué?",
      obj: ["Aplicar la segunda ley de Newton a un carro.", "Distinguir entre masa y peso.", "Explicar el efecto de la carga sobre la aceleración y el frenado."],
      txt: `Isaac Newton describió hace más de 300 años tres leyes del movimiento que explican cómo se comporta un carro.

## 1. Inercia
Un cuerpo en reposo tiende a seguir en reposo, y uno en movimiento tiende a seguir moviéndose en línea recta, si nada lo obliga a cambiar. Por eso cuesta tanto **empezar a empujar** un carro y por eso, en una frenada brusca, tu cuerpo sigue hacia adelante: el **cinturón de seguridad** es lo que te detiene junto con el carro.

## 2. Fuerza = masa × aceleración
> **F = m · a**

- **F** es la fuerza en **newtons (N)**.
- **m** es la masa en **kilogramos (kg)**.
- **a** es la aceleración en **m/s²**: cuánto cambia la velocidad cada segundo.

Si un carro de 1200 kg acelera de 0 a 100 km/h (27,8 m/s) en 10 s, su aceleración media es 2,78 m/s², y la fuerza neta que lo empuja es 1200 × 2,78 ≈ **3300 N**. Con 300 kg más de carga (cuatro personas y equipaje), la misma fuerza produce menos aceleración: 3300 / 1500 = 2,2 m/s², y tardaría unos **12,6 s**.

Lo mismo ocurre al **frenar**: la fuerza máxima que pueden hacer las llantas contra el piso es limitada, así que un carro más pesado **desacelera menos** y necesita más distancia.

## 3. Acción y reacción
Toda fuerza tiene una reacción igual y opuesta. Las llantas empujan el piso **hacia atrás**, y el piso empuja el carro **hacia adelante**. Si no hay agarre (lodo, hielo, aceite), la llanta patina y el carro no avanza: no importa cuánta fuerza tenga el motor.

## Masa y peso
- La **masa** (kg) es la cantidad de materia: igual en la Tierra que en la Luna.
- El **peso** es la fuerza con que la Tierra atrae esa masa: **P = m · g**, con g = 9,81 m/s². Un carro de 1200 kg pesa unos 11 800 N.

En la vida diaria decimos «pesa 1200 kilos», y está bien, pero en los cálculos de fuerza hay que multiplicar por 9,81.

## Transferencia de peso
Cuando frenas, el carro «se va de nariz»: parte del peso pasa a las ruedas **delanteras**. Cuando aceleras, se pasa a las **traseras**. En las curvas, se va hacia el lado **exterior**. Por eso:
- Los frenos delanteros son más grandes: hacen hasta el 70 % del trabajo.
- Un carro de tracción trasera tracciona mejor al acelerar fuerte.
- Una pickup vacía patina con facilidad atrás: tiene poco peso sobre las ruedas que empujan.`,
      asi: `Observa una pickup vacía y una cargada: la cargada «se sienta» atrás porque los muelles se comprimen con el peso. En tu propio carro, frena fuerte (en un lugar seguro y sin tráfico) y sentirás cómo se hunde el frente: es la transferencia de peso hacia adelante.`,
      form: `- **F = m · a** (N = kg · m/s²).
- **Peso = m · g**, g = 9,81 m/s².
- Aceleración media: **a = (velocidad final − velocidad inicial) / tiempo**.`,
      ej: `**¿Qué fuerza frena un carro?** Un carro de 1400 kg frena de 90 km/h (25 m/s) a 0 en 3,5 s.
1. a = (0 − 25) / 3,5 = −7,1 m/s² (el signo menos indica que es una desaceleración).
2. F = 1400 × 7,1 ≈ **9 900 N**.
3. Comprobación: es parecido al peso del carro (1400 × 9,81 ≈ 13 700 N); un carro con buenas llantas en asfalto seco puede frenar con una fuerza de hasta unas 0,8–0,9 veces su peso.`,
      prac: { s:"v", t:"Siente la inercia empujando un carro", tiempo:"10 min", h:"Un carro, dos o tres personas, un lugar plano y sin tráfico.", seg:"Una persona al volante con el motor apagado y lista para frenar. Nunca empujes en pendiente ni cerca de la calle.", pasos:["Con el carro en neutral (N) y sin freno de mano, una persona sube al volante.", "Dos personas empujan desde atrás, con las manos en la cajuela o la defensa (no en el vidrio).", "Noten cuánto cuesta arrancar y cuánto menos cuesta mantenerlo en movimiento.", "Quien maneja frena suavemente después de unos metros."], obs:"Arrancar cuesta mucho más que mantener el movimiento: eso es la inercia.", alt:"Empuja un carrito de supermercado vacío y luego lleno." },
      mitos: ["«En un choque puedo detenerme con los brazos.» A 50 km/h, una persona de 70 kg necesitaría hacer una fuerza de más de 2 toneladas: imposible. Solo el cinturón y la bolsa de aire lo logran.", "«Un motor más potente siempre frena mejor el carro.» El motor no frena: lo hacen los frenos y las llantas.", "«Poner peso atrás en una pickup es inútil.» Un poco de peso sobre el eje trasero mejora la tracción con piso mojado o en lodo, siempre bien sujeto."],
      taller: `No excedas la **capacidad de carga** de tu carro (en la etiqueta del poste de la puerta). Con sobrecarga, los frenos, las llantas y la suspensión trabajan por encima de lo diseñado. Si el carro queda muy hundido atrás con carga normal, revisa resortes y amortiguadores.`,
      res: ["La inercia es la tendencia a seguir en reposo o en movimiento.", "F = m · a: con más masa, la misma fuerza da menos aceleración.", "Las llantas empujan el piso y el piso empuja el carro.", "El peso es m · g; un carro de 1200 kg pesa unos 11 800 N.", "Al frenar el peso pasa al frente; al acelerar, atrás; en curva, afuera."],
      q: [
        { t:"om", p:"¿Por qué te vas hacia adelante en una frenada brusca?", o:["Por la inercia: tu cuerpo tiende a seguir moviéndose", "Porque el asiento te empuja", "Porque el carro acelera", "Por el viento"], c:0, e:"El cinturón te detiene junto con el carro." },
        { t:"num", p:"¿Qué fuerza (N) se necesita para acelerar 1000 kg a 2 m/s²?", r:2000, tol:0.01, u:"N", e:"F = m · a = 1000 × 2 = 2000 N." },
        { t:"om", p:"Al frenar, ¿hacia dónde se transfiere el peso?", o:["Hacia las ruedas delanteras", "Hacia las traseras", "Hacia el techo", "No se transfiere"], c:0, e:"Por eso los frenos delanteros son más grandes." },
        { t:"vf", p:"Si las llantas no tienen agarre, la potencia del motor no sirve para avanzar.", c:true, e:"Sin fricción contra el piso, la llanta patina." },
        { t:"om", p:"¿Qué diferencia hay entre masa y peso?", o:["La masa es la cantidad de materia; el peso es la fuerza con que la Tierra la atrae", "Son lo mismo", "El peso no cambia nunca", "La masa se mide en newtons"], c:0, e:"Peso = masa × 9,81 m/s²." }
      ]
    },
    {
      id: "2.3", t: "Fricción: amiga y enemiga", min: 30,
      d: "Agarre de la llanta, frenos y embrague contra el desgaste y las pérdidas; coeficiente μ en seco y en mojado.",
      preg: "Sin fricción no podrías ni caminar, ni frenar, ni girar el volante. Pero también es la razón por la que el motor necesita aceite. ¿Cómo puede ser buena y mala a la vez?",
      obj: ["Explicar qué es la fricción y de qué depende.", "Distinguir dónde la fricción es necesaria y dónde es una pérdida.", "Usar el coeficiente de fricción para comparar pisos."],
      txt: `La **fricción** es la fuerza que se opone a que dos superficies se deslicen una sobre otra. Depende de dos cosas: **qué materiales** están en contacto y **con cuánta fuerza** se aprietan. Se resume así:

> **Fuerza de fricción máxima = μ · fuerza normal**

donde **μ** (letra griega «mi») es el **coeficiente de fricción**, un número sin unidades, y la fuerza normal es la que aprieta una superficie contra la otra (en una llanta, la parte del peso del carro que carga).

## Valores típicos de μ entre llanta y piso
| Piso | μ aproximado |
|---|---|
| Asfalto seco, llantas buenas | 0,8 – 0,9 |
| Asfalto mojado | 0,4 – 0,6 |
| Grava suelta | 0,4 – 0,5 |
| Nieve compacta | 0,2 – 0,3 |
| Hielo | 0,05 – 0,15 |

En mojado, el agarre puede bajar **a la mitad**, y con llantas gastadas todavía más. Por eso en lluvia hay que duplicar la distancia con el carro de adelante.

## Fricción amiga: donde la necesitamos
- **Llantas:** sin agarre no hay tracción, ni frenado, ni curvas.
- **Frenos:** las pastillas aprietan el disco y la fricción convierte el movimiento en calor.
- **Embrague:** el disco de clutch transmite el giro del motor a la caja por fricción.
- **Bandas:** la banda no patina sobre las poleas gracias a la fricción.
- **Tuercas y tornillos:** se quedan apretados por la fricción de la rosca.

## Fricción enemiga: donde la combatimos
- **Dentro del motor:** pistones, anillos, cigüeñal y árbol de levas rozan miles de veces por minuto. Sin **aceite** se calentarían hasta soldarse.
- **En la transmisión y los baleros:** se usan aceites, grasas y rodamientos.
- **Resistencia a la rodadura:** la llanta se deforma al rodar y eso gasta energía. Una llanta baja se deforma más y aumenta el consumo.

## Fricción estática y dinámica
Cuesta más **empezar** a deslizar algo que mantenerlo deslizando: la fricción estática es mayor que la dinámica. Una llanta que **rueda** sin patinar usa la fricción estática (la parte de la llanta que toca el piso está quieta respecto a él en ese instante). Una llanta **bloqueada** que se arrastra usa la dinámica, que es menor: **frena menos** y además no se puede dirigir. Esa es la razón de ser del **ABS** (lección [11.6](#/leccion/11.6)).`,
      asi: `Toca la banda de rodadura de tus llantas: si las marcas (las «rayas» del dibujo) son muy poco profundas, el agua no se puede evacuar y en mojado el agarre baja mucho. Lo medirás en la lección [13.5](#/leccion/13.5). También puedes notar la fricción en el freno de mano: con el carro en una pendiente, lo que lo sostiene es la fricción de las zapatas o pastillas traseras.`,
      form: `- **Fricción máxima = μ · N** (N = fuerza normal).
- Desaceleración máxima posible al frenar ≈ **μ · g**: en seco con μ = 0,8, unos 7,8 m/s².`,
      ej: `**¿Cuánto puede frenar un carro?** Carro de 1300 kg. En asfalto seco (μ = 0,8): fuerza máxima de frenado = 0,8 × 1300 × 9,81 ≈ **10 200 N**; desaceleración = 0,8 × 9,81 ≈ **7,8 m/s²**. En mojado (μ = 0,5): **6 400 N** y **4,9 m/s²**. A 80 km/h (22,2 m/s), la distancia de frenado sin contar la reacción pasa de v²/(2a) = 493 / 15,7 ≈ **31 m** en seco a 493 / 9,8 ≈ **50 m** en mojado. Compruébalo con la [calculadora C7](#/calculadora/C7).`,
      prac: { s:"v", t:"Compara el agarre en seco y en mojado", tiempo:"10 min", h:"La calculadora C7.", pasos:["Abre la [calculadora C7](#/calculadora/C7).", "Calcula la distancia total a 60, 80 y 100 km/h en asfalto seco.", "Repite con «asfalto mojado» y con «mojado con llantas gastadas».", "Anota cuántos carros de largo (unos 4,5 m cada uno) necesitas en cada caso."], obs:"En mojado con llantas gastadas la distancia puede duplicarse.", calc:"C7" },
      mitos: ["«Las llantas anchas siempre agarran más.» En seco ayudan, pero en agua acumulada o nieve una llanta más angosta puede ser mejor porque aprieta más por centímetro cuadrado.", "«Frenar bloqueando las ruedas detiene antes.» Una rueda bloqueada patina, frena menos y no se puede dirigir.", "«El aceite elimina toda la fricción.» La reduce muchísimo; algo de fricción y desgaste siempre queda."],
      taller: `Si el carro se va hacia un lado al frenar, si sientes que patina con facilidad o si notas olor a embrague quemado, hay un problema de fricción: pastillas contaminadas con aceite o líquido, llantas cristalizadas, presiones desiguales o un embrague que patina.`,
      res: ["La fricción máxima es μ por la fuerza normal.", "En mojado el agarre puede bajar a la mitad; en hielo, a una décima parte.", "La necesitamos en llantas, frenos, embrague y bandas.", "La combatimos con aceite en el motor y la transmisión.", "Una llanta que rueda agarra más que una bloqueada: por eso existe el ABS."],
      q: [
        { t:"om", p:"¿Qué valor aproximado tiene μ en asfalto mojado?", o:["0,4 – 0,6", "0,9 – 1,0", "0,05", "2,0"], c:0, e:"El agua reduce el agarre casi a la mitad." },
        { t:"om", p:"¿Dónde la fricción es una pérdida que se combate con aceite?", o:["Dentro del motor", "En los frenos", "En las llantas", "En el embrague"], c:0, e:"Sin aceite, las piezas internas se soldarían por el calor." },
        { t:"vf", p:"Una llanta bloqueada que se arrastra frena más que una que sigue rodando al límite.", c:false, e:"La fricción dinámica es menor que la estática; además, bloqueada no se puede dirigir." },
        { t:"num", p:"Con μ = 0,8 y g = 9,81 m/s², ¿cuál es la desaceleración máxima aproximada en m/s²?", r:7.85, tol:0.02, u:"m/s²", e:"a = μ · g = 0,8 × 9,81 ≈ 7,85 m/s²." },
        { t:"om", p:"Una llanta con poca presión…", o:["Se deforma más y aumenta el consumo", "Agarra siempre mejor", "Reduce la resistencia a la rodadura", "No afecta nada"], c:0, e:"Más deformación significa más energía perdida y más desgaste." }
      ]
    },
    {
      id: "2.4", e: true, t: "Par (torque) y potencia", min: 45,
      d: "Par = fuerza × brazo; potencia = par × velocidad de giro; HP = lb·ft × rpm / 5252 y kW = N·m × rpm / 9549.",
      preg: "Un diésel de 150 HP arrastra un remolque con facilidad y un deportivo de 150 HP no. Si tienen la misma potencia, ¿qué los hace distintos?",
      obj: ["Definir par y potencia y sus unidades.", "Calcular la potencia a partir del par y las rpm.", "Interpretar por qué un diésel «jala» y un motor de gasolina «corre»."],
      txt: `Son las dos cifras más famosas de una ficha técnica, y las que más se confunden.

## El par (torque)
El **par** es la fuerza que hace girar algo. Imagina que aflojas una tuerca de rueda con una llave de cruz: si empujas con 200 N en el extremo de un brazo de 0,4 m, aplicas un par de

> **Par = fuerza × brazo = 200 N × 0,4 m = 80 N·m** (newton-metro).

Con un brazo el doble de largo y la misma fuerza, el par se duplica: por eso un tubo en la llave ayuda tanto a aflojar tuercas duras. En un motor, la fuerza la hacen los gases sobre el pistón y el «brazo» es el codo del cigüeñal. El par se mide en **N·m** o en **lb·ft** (libra-pie): 1 lb·ft = 1,356 N·m.

## La potencia
La **potencia** es la **rapidez** con que se hace un trabajo. Subir una caja por la escalera es el mismo trabajo despacio o corriendo, pero corriendo necesitas más potencia. En algo que gira:

> **Potencia = par × velocidad de giro**

En las unidades del taller:
- **kW = N·m × rpm / 9549**
- **HP = lb·ft × rpm / 5252**

Un **HP** (caballo de fuerza) son 0,746 kW; un **CV** (caballo de vapor, usado en Europa) son 0,735 kW. La diferencia es pequeña (1 HP ≈ 1,014 CV).

## ¿Qué significan en la práctica?
- El **par** es el «empujón»: cuánto puede **jalar** el motor en un momento dado. Mucho par a bajas rpm significa que el carro sale con fuerza sin necesidad de revolucionar el motor, sube cuestas cargado y remolca bien.
- La **potencia** decide la **velocidad máxima** y qué tan rápido acelera el carro cuando el motor va alto de vueltas.

Un **diésel** de pickup puede dar 450 N·m a 1800 rpm pero apenas girar hasta 4500 rpm. Un motor de gasolina deportivo puede dar 300 N·m a 5000 rpm y girar hasta 7500. Ambos pueden tener potencias parecidas (porque potencia = par × rpm), pero se sienten muy distintos: el diésel empuja abajo, el deportivo «despierta» arriba.

## La transmisión cambia el par, no la potencia
La caja de cambios **multiplica el par** a cambio de reducir la velocidad de giro (y al revés). En primera, el par que llega a las ruedas puede ser 12 o 15 veces el del motor, pero las ruedas giran mucho más lento. La potencia se conserva (menos las pérdidas por fricción). Lo verás en el [módulo 9](#/modulo/m9).

> **Idea clave:** el par es la fuerza de giro; la potencia es par por velocidad. El par te dice cómo empuja el motor; la potencia, qué tan rápido puede hacer el trabajo.`,
      asi: `Busca en el manual o en la ficha técnica de tu carro su **par máximo** y a qué rpm lo entrega, y su **potencia máxima** y a qué rpm. Por ejemplo: «115 HP a 6000 rpm, 155 N·m a 4000 rpm». En el tacómetro, la zona entre esas dos cifras es donde el motor trabaja con más fuerza.`,
      form: `- **Par = fuerza × brazo** (N·m).
- **kW = N·m × rpm / 9549** · **HP = lb·ft × rpm / 5252**.
- 1 HP = 0,746 kW · 1 CV = 0,735 kW · 1 lb·ft = 1,356 N·m.
- Despeje del par: **N·m = kW × 9549 / rpm**.`,
      ej: `**De la ficha técnica a la potencia.** Un motor entrega 250 N·m a 4000 rpm.
1. kW = 250 × 4000 / 9549 = 1 000 000 / 9549 ≈ **104,7 kW**.
2. HP = 104,7 / 0,746 ≈ **140 HP**; CV = 104,7 / 0,735 ≈ **142 CV**.
3. Comprobación con lb·ft: 250 N·m = 184 lb·ft → 184 × 4000 / 5252 ≈ 140 HP. ✓

Si ese mismo motor a 6000 rpm todavía da 220 N·m, su potencia allí sería 220 × 6000 / 9549 ≈ 138 kW (185 HP): **menos par pero más potencia**, porque gira más rápido.`,
      prac: { s:"v", t:"Calcula el par que aplicas con la llave de cruz", tiempo:"15 min", h:"Llave de cruz o de tuercas del carro, cinta métrica, una báscula de baño (opcional).", pasos:["Mide la distancia (en metros) desde el centro de la llave hasta donde pones la mano: ese es el brazo.", "Estima tu fuerza: si empujas con el peso de medio cuerpo, unos 300–400 N (puedes medir cuánto «pesa» tu empujón apretando con la mano sobre una báscula).", "Calcula el par: fuerza × brazo.", "Compara con el par de apriete de las tuercas de tu carro (en el manual, suele ser 100–140 N·m).", "Calcula en la [calculadora C3](#/calculadora/C3) la potencia de tu motor con los datos de la ficha técnica."], obs:"Sabrás si con tu llave puedes aflojar una tuerca apretada al valor de fábrica.", calc:"C3" },
      mitos: ["«El que tiene más HP siempre acelera más.» También importan el par en todo el rango de rpm, el peso, la caja y la tracción.", "«El par y la potencia son lo mismo.» La potencia es par por velocidad de giro.", "«Los diésel son lentos porque tienen poco par.» Tienen mucho par, pero a pocas rpm; su límite es que no giran tan alto."],
      taller: `Una pérdida notable de fuerza (el carro «no jala» en subidas que antes subía sin problema) indica una falla del motor o de la transmisión: filtro de aire o de combustible tapado, sensor de flujo de aire, turbo, catalizador obstruido o un embrague que patina. Consulta las lecciones [19.7](#/leccion/19.7) y [9.7](#/leccion/9.7).`,
      res: ["El par es fuerza por brazo y se mide en N·m o lb·ft.", "La potencia es par por velocidad de giro: kW = N·m × rpm / 9549.", "1 HP = 0,746 kW; 1 CV = 0,735 kW.", "Mucho par a pocas rpm = empuje y capacidad de remolque; mucha potencia = velocidad.", "La transmisión multiplica el par a cambio de reducir la velocidad de giro."],
      q: [
        { t:"num", p:"Empujas con 250 N en una llave de 0,4 m. ¿Qué par aplicas (N·m)?", r:100, tol:0.01, u:"N·m", e:"Par = 250 × 0,4 = 100 N·m." },
        { t:"num", p:"Un motor da 200 N·m a 4775 rpm. ¿Cuántos kW entrega? (redondea)", r:100, tol:0.02, u:"kW", e:"200 × 4775 / 9549 ≈ 100 kW." },
        { t:"om", p:"¿Qué describe mejor el par?", o:["La fuerza de giro del motor", "La velocidad máxima", "El consumo de combustible", "La temperatura del motor"], c:0, e:"La potencia combina el par con la velocidad de giro." },
        { t:"vf", p:"La caja de cambios multiplica el par a cambio de reducir la velocidad de giro.", c:true, e:"La potencia se conserva, salvo las pérdidas." },
        { t:"om", p:"¿Por qué un diésel de pickup remolca bien?", o:["Porque da mucho par a bajas rpm", "Porque gira a 8000 rpm", "Porque no tiene caja de cambios", "Porque pesa poco"], c:0, e:"Su par máximo llega a 1500–2500 rpm." }
      ]
    },
    {
      id: "2.5", t: "Presión y fluidos", min: 35,
      d: "Pascal y la hidráulica de los frenos; presión de llantas; vacío en la admisión.",
      preg: "¿Cómo es posible que tu pie, con unos 30 kg de fuerza, detenga un carro de más de una tonelada?",
      obj: ["Definir presión y sus unidades.", "Explicar el principio de Pascal aplicado a los frenos.", "Reconocer los sistemas del carro que trabajan con presión o vacío."],
      txt: `La **presión** es una fuerza repartida sobre una superficie:

> **Presión = fuerza / área**

Se mide en **pascales** (1 Pa = 1 N/m²), pero como es una unidad muy pequeña se usan **kilopascales (kPa)**, **bar** (1 bar = 100 kPa, casi la presión del aire al nivel del mar) o, en llantas, **libras por pulgada cuadrada (psi)**: 1 psi = 6,9 kPa.

## El principio de Pascal
Blaise Pascal descubrió en el siglo XVII que la presión aplicada a un **líquido encerrado** se transmite **igual a todos los puntos** del líquido. Los líquidos casi no se comprimen, así que funcionan como una barra rígida que puede ir por tubos y doblar esquinas. Y si el pistón que recibe la presión es **más grande** que el que la aplica, la fuerza se **multiplica**:

> **F₂ = F₁ × (A₂ / A₁)**

Así funcionan los **frenos hidráulicos**: el pedal empuja un pistón pequeño en el **cilindro maestro**; la presión viaja por las líneas de freno hasta los **calipers**, cuyos pistones son mucho más grandes y aprietan las pastillas con una fuerza muchas veces mayor. A eso se suma la **palanca del pedal** (que multiplica tu fuerza unas 4 veces) y el **servofreno**, que la vuelve a multiplicar (lección [11.2](#/leccion/11.2)). También es el principio del **gato hidráulico** y del embrague hidráulico.

Por eso es tan peligroso que entre **aire** al sistema de frenos: el aire sí se comprime, el pedal se va «esponjoso» y la presión no llega completa a las ruedas.

## Presión en las llantas
Una llanta es un globo resistente: el aire a presión sostiene el peso del carro. Con 32 psi (220 kPa), cada centímetro cuadrado del aire empuja con unos 2,2 kg. Una llanta que apoya unos 130 cm² en el piso sostiene así unos 290 kg. Si la presión baja, la llanta se aplasta más para sostener el mismo peso: se calienta, gasta más combustible y se desgasta en las orillas.

## Presión y vacío en el motor
- **Aceite:** la bomba de aceite empuja el aceite a 1–5 bar por los conductos del motor (el testigo rojo de la aceitera avisa si la presión cae).
- **Combustible:** la bomba lo envía a 3–5 bar en inyección indirecta y a más de 100 bar en inyección directa.
- **Refrigerante:** el sistema trabaja a 1–1,5 bar por encima de la atmósfera, lo que eleva su punto de ebullición por encima de 120 °C.
- **Vacío en la admisión:** en un motor de gasolina sin turbo, con el acelerador poco abierto, la admisión queda por **debajo** de la presión atmosférica (vacío). Ese vacío es el que usa el **servofreno** para ayudarte a frenar.
- **Turbo:** hace lo contrario: mete aire por **encima** de la presión atmosférica (lección [5.6](#/leccion/5.6)).`,
      asi: `Mira el tapón del radiador o del depósito presurizado: suele tener grabada la presión de apertura (por ejemplo, «1,1 bar» o «16 psi»). Y en la etiqueta del poste de la puerta verás la presión de las llantas en kPa y en psi. Usa la [calculadora C8](#/calculadora/C8) para convertirlas.`,
      form: `- **Presión = fuerza / área** · 1 bar = 100 kPa · 1 psi = 6,895 kPa.
- Pascal: **F₂ = F₁ × A₂ / A₁**.
- Área de un pistón circular: **A = π × d² / 4**.`,
      ej: `**Multiplicación de fuerza en un freno.** El cilindro maestro tiene un pistón de 2 cm de diámetro (área = 3,14 cm²) y cada caliper tiene un pistón de 5 cm (área = 19,6 cm²). Si el pedal (con su palanca y el servofreno) empuja el cilindro maestro con 1500 N:
1. Presión = 1500 N / 3,14 cm² ≈ 478 N/cm² (unos 48 bar).
2. Fuerza en cada caliper = 478 × 19,6 ≈ **9 400 N**.
3. Comprobación: A₂ / A₁ = 19,6 / 3,14 = 6,25; 1500 × 6,25 ≈ 9 400 N. ✓`,
      prac: { s:"v", t:"Convierte y compara presiones de tu carro", tiempo:"10 min", h:"Etiqueta de presiones de tu carro, la calculadora C8.", pasos:["Anota la presión recomendada de tus llantas delanteras y traseras.", "Conviértela a kPa y bar con la [calculadora C8](#/calculadora/C8).", "Lee la presión de apertura grabada en el tapón del radiador (con el motor frío y sin abrirlo).", "Compara: ¿qué sistema trabaja a más presión, las llantas o el refrigerante?"], obs:"Las llantas trabajan a unos 2,2 bar; el sistema de refrigeración, a algo más de 1 bar sobre la atmósfera.", calc:"C8" },
      mitos: ["«Un pedal de freno esponjoso es normal en carros viejos.» Indica aire o humedad en el líquido, o pastillas muy gastadas: revísalo pronto.", "«Las llantas se inflan a la presión máxima para gastar menos.» Con demasiada presión el carro agarra menos y se desgasta el centro de la banda.", "«El vacío del motor no sirve para nada.» Mueve el servofreno y otros sistemas."],
      taller: `Lleva el carro al taller **de inmediato** si el pedal de freno se hunde poco a poco al mantenerlo pisado, se siente esponjoso o el nivel del depósito de frenos baja. Son señales de una fuga o de aire en el sistema hidráulico.`,
      res: ["Presión = fuerza / área; se usa kPa, bar o psi.", "Pascal: la presión en un líquido encerrado se transmite igual a todos lados.", "Un pistón grande recibe más fuerza que uno pequeño: así funcionan los frenos y el gato hidráulico.", "El aire en los frenos los vuelve esponjosos porque se comprime.", "El motor usa presión (aceite, combustible, refrigerante, turbo) y vacío (servofreno)."],
      q: [
        { t:"om", p:"¿En qué principio se basan los frenos hidráulicos?", o:["El principio de Pascal", "La ley de Ohm", "La inercia", "El efecto Doppler"], c:0, e:"La presión se transmite igual a todo el líquido encerrado." },
        { t:"num", p:"¿Cuántos kPa son 2 bar?", r:200, tol:0.01, u:"kPa", e:"1 bar = 100 kPa." },
        { t:"om", p:"¿Por qué es peligroso que entre aire al sistema de frenos?", o:["Porque el aire se comprime y el pedal pierde eficacia", "Porque el aire es inflamable", "Porque oxida los discos", "No es peligroso"], c:0, e:"El pedal se vuelve esponjoso y la presión no llega completa.", critica:true },
        { t:"vf", p:"Si el pistón del caliper es más grande que el del cilindro maestro, la fuerza se multiplica.", c:true, e:"F₂ = F₁ × A₂ / A₁." },
        { t:"om", p:"¿Qué aprovecha el servofreno de un motor de gasolina sin turbo?", o:["El vacío de la admisión", "La presión del aceite", "El calor del escape", "La batería"], c:0, e:"Ese vacío ayuda a empujar el cilindro maestro." }
      ]
    },
    {
      id: "2.6", t: "Calor, temperatura y expansión", min: 30,
      d: "Por qué el motor tiene una temperatura ideal (≈ 90 °C); dilatación; tapón del radiador presurizado.",
      preg: "¿Por qué el motor funciona mejor caliente que frío, pero se destruye si se calienta de más?",
      obj: ["Distinguir calor y temperatura.", "Explicar la dilatación de los metales en el motor.", "Justificar la temperatura ideal de trabajo del motor."],
      txt: `**Temperatura** y **calor** no son lo mismo. La temperatura mide qué tan caliente está algo (en °C). El calor es la **energía** que pasa de un cuerpo caliente a uno frío. Un vaso de agua hirviendo y una olla de agua hirviendo tienen la misma temperatura (100 °C), pero la olla guarda mucho más calor.

## Cómo viaja el calor
- **Conducción:** a través de los materiales, de la cámara de combustión a las paredes del cilindro y de ahí al refrigerante.
- **Convección:** un líquido o un gas en movimiento se lleva el calor: el refrigerante que circula y el aire que atraviesa el radiador.
- **Radiación:** el calor que emite un objeto muy caliente, como el múltiple de escape al rojo vivo en una prueba de potencia.

## La dilatación
Casi todos los materiales **se expanden al calentarse**. Un bloque de aluminio de 40 cm crece unas décimas de milímetro entre frío y caliente. Parece poco, pero los motores se fabrican con **holguras** de centésimas de milímetro:
- El pistón (de aluminio) se dilata más que el cilindro (a menudo de hierro): por eso en frío hay un poco más de juego y el motor puede sonar distinto hasta calentarse.
- Las **válvulas** necesitan una pequeña holgura (calibración de punterías) que en caliente casi desaparece.
- La **junta de cabeza** sella dos piezas que se dilatan distinto; un sobrecalentamiento la puede deformar y romper (lección [7.7](#/leccion/7.7)).

## ¿Por qué unos 90 °C?
Los motores están diseñados para trabajar con el refrigerante a unos **85–105 °C**:
- **En frío**, el combustible se evapora mal, parte de él moja las paredes y se desperdicia, el aceite está espeso y el desgaste aumenta. Por eso el motor gasta más y contamina más los primeros minutos.
- **En caliente de más**, el aceite pierde viscosidad, las piezas se dilatan por encima de las holguras, aparece la detonación y pueden deformarse la cabeza o la junta.

El **termostato** (lección [7.4](#/leccion/7.4)) mantiene esa temperatura: permanece cerrado mientras el motor se calienta y se abre cuando llega a su temperatura de trabajo.

## Presión y punto de ebullición
El agua hierve a 100 °C al nivel del mar, pero a **mayor presión hierve a mayor temperatura**. El sistema de refrigeración está cerrado con un tapón que mantiene 1–1,5 bar de presión extra; junto con el anticongelante, eso eleva el punto de ebullición a unos **120–130 °C**. Por la misma razón, si abres el tapón en caliente, la presión cae de golpe, el refrigerante hierve al instante y sale disparado: **quemaduras graves**.`,
      asi: `Arranca tu carro en frío y observa la aguja de temperatura: tarda unos minutos en llegar a la mitad. En ese tiempo, algunos motores mantienen el ralentí un poco más alto para calentarse antes. Fíjate también en el depósito de refrigerante: el nivel en caliente es algo más alto que en frío, porque el líquido se dilata (por eso tiene marcas MIN y MAX y se revisa en frío).`,
      form: `- Dilatación lineal: **ΔL = α · L · ΔT** (α del aluminio ≈ 0,000023 por °C; del acero ≈ 0,000012 por °C).
- °F = °C × 9/5 + 32.`,
      ej: `**¿Cuánto crece un pistón?** Un pistón de aluminio de 80 mm de diámetro pasa de 20 °C a 220 °C (ΔT = 200 °C).
ΔL = 0,000023 × 80 × 200 = **0,37 mm**. Un cilindro de hierro del mismo diámetro que pasa de 20 a 120 °C crece solo 0,000011 × 80 × 100 ≈ 0,09 mm. Por eso los pistones se fabrican ligeramente más pequeños y con forma especial: en frío tienen holgura y en caliente quedan justos.`,
      prac: { s:"v", t:"Observa el calentamiento de tu motor", tiempo:"15 min", h:"Tu carro, un reloj.", seg:"No abras ningún tapón. Haz la prueba al aire libre, nunca en un garaje cerrado.", pasos:["Con el motor frío, anota el nivel del depósito de refrigerante.", "Arranca y mide cuántos minutos tarda la aguja de temperatura en llegar a su posición normal.", "Anota las rpm de ralentí en frío y en caliente.", "Apaga el motor y, sin abrir nada, compara el nivel del depósito en caliente."], obs:"El ralentí baja al calentarse y el nivel del refrigerante sube un poco.", alt:"Observa el mismo fenómeno al calentar agua en una olla tapada." },
      mitos: ["«Hay que calentar el motor 10 minutos en ralentí antes de salir.» En carros con inyección basta con 30–60 segundos y luego manejar suave unos minutos: se calienta más rápido y gasta menos.", "«Un motor que trabaja frío dura más.» Trabajar frío aumenta el desgaste y el consumo; por eso existe el termostato.", "«Si el refrigerante hierve, se le echa agua fría al motor caliente.» El choque térmico puede rajar la cabeza o el bloque."],
      taller: `Si la aguja de temperatura sube más de lo normal, tarda muchísimo en subir (termostato abierto) o se mueve sin parar, revisa el sistema de refrigeración. Detente de inmediato si la aguja llega a la zona roja (lección [20.3](#/leccion/20.3)).`,
      res: ["Temperatura y calor son cosas distintas.", "El calor viaja por conducción, convección y radiación.", "Los metales se dilatan; los motores tienen holguras calculadas.", "La temperatura ideal del refrigerante es de unos 85–105 °C.", "La presión del sistema eleva el punto de ebullición; por eso nunca se abre en caliente."],
      q: [
        { t:"om", p:"¿A qué temperatura aproximada trabaja el refrigerante de un motor en condiciones normales?", o:["85–105 °C", "20–30 °C", "200 °C", "0 °C"], c:0, e:"El termostato mantiene ese rango." },
        { t:"om", p:"¿Por qué un motor frío gasta más combustible?", o:["Porque el combustible se evapora mal y el aceite está espeso", "Porque la batería está fría", "Porque las llantas están duras", "No gasta más"], c:0, e:"Parte del combustible moja las paredes y se desperdicia." },
        { t:"vf", p:"A mayor presión, el refrigerante hierve a mayor temperatura.", c:true, e:"Por eso el sistema está presurizado." },
        { t:"om", p:"¿Qué le pasa a un pistón de aluminio al calentarse?", o:["Se dilata más que un cilindro de hierro", "Se contrae", "No cambia", "Se vuelve magnético"], c:0, e:"El aluminio se dilata casi el doble que el hierro." },
        { t:"om", p:"¿Cuál es la forma recomendada de calentar un carro moderno con inyección?", o:["Arrancar, esperar 30–60 s y manejar suave unos minutos", "Dejarlo 15 minutos en ralentí", "Acelerar a fondo en neutral", "No hace falta nada y se puede exigir de inmediato"], c:0, e:"Se calienta más rápido y gasta menos que en ralentí." }
      ]
    },
    {
      id: "2.7", t: "Palancas, engranes y relaciones", min: 40,
      d: "Relación de engranes, multiplicación de par a cambio de velocidad, poleas.",
      preg: "En una bicicleta, ¿por qué subes una cuesta con el plato chico adelante y el piñón grande atrás?",
      obj: ["Calcular una relación de engranes.", "Explicar el intercambio entre par y velocidad.", "Identificar engranes y poleas en el carro."],
      txt: `Una **máquina simple** cambia la forma en que aplicas una fuerza. La palanca, la polea y el engrane hacen lo mismo: te dejan elegir entre **más fuerza y menos velocidad** o **más velocidad y menos fuerza**. Nunca regalan energía.

## La palanca
Con una palanca, si tu mano está 4 veces más lejos del punto de apoyo que la carga, haces 4 veces más fuerza… pero tu mano recorre 4 veces más distancia. Ejemplos en el carro: el **pedal del freno** (multiplica unas 4 veces), la **palanca del gato** y la **llave de cruz**.

## Los engranes
Dos engranes que se acoplan giran a velocidades distintas según su número de dientes. La **relación de engranes** es:

> **Relación = dientes del engrane conducido / dientes del engrane motriz**

Si un engrane de 12 dientes (motriz) mueve uno de 36 (conducido), la relación es **36 / 12 = 3 : 1**:
- El engrane grande gira **3 veces más lento**.
- Pero recibe **3 veces más par** (sin contar pérdidas).

Si es al revés (36 mueve a 12), la relación es 1 : 3 (0,33 : 1): el pequeño gira 3 veces más rápido con un tercio del par. Una relación menor que 1 se llama **sobremarcha**.

## Relaciones en serie
Cuando hay varios pares de engranes uno detrás de otro, las relaciones **se multiplican**. En un carro:
- La **caja de cambios** tiene una relación distinta en cada marcha: por ejemplo, 3,6 : 1 en primera y 0,8 : 1 en quinta.
- El **diferencial** tiene una relación final fija: por ejemplo, 4,1 : 1.
- En primera: 3,6 × 4,1 = **14,8 : 1**. El motor da casi 15 vueltas por cada vuelta de las ruedas, y el par que llega a ellas es casi 15 veces el del motor.
- En quinta: 0,8 × 4,1 = **3,3 : 1**.

## Poleas y bandas
Las poleas unidas por una banda funcionan igual que los engranes, usando los **diámetros**. La polea del cigüeñal mueve, con la banda de accesorios, poleas más pequeñas (el alternador gira 2 o 3 veces más rápido que el motor) o más grandes.

## Tipos de engranes en el carro
- **Rectos:** dientes rectos, sencillos pero ruidosos (en la reversa de muchas cajas manuales: por eso «chilla»).
- **Helicoidales:** dientes inclinados, más silenciosos y fuertes (marchas de avance).
- **Cónicos e hipoidales:** cambian la dirección del giro 90° (en el diferencial).
- **Planetarios:** un engrane central con otros alrededor (cajas automáticas, híbridos), lección [10.2](#/leccion/10.2).
- **Cremallera y piñón:** convierten el giro en movimiento lineal (dirección), lección [12.6](#/leccion/12.6).`,
      asi: `Mira la banda de accesorios de tu motor (con el motor apagado): compara el tamaño de la polea del cigüeñal (abajo, la más grande casi siempre) con la del alternador (pequeña). Por la diferencia de diámetros, el alternador gira mucho más rápido que el motor, y así puede cargar la batería incluso en ralentí.`,
      form: `- **Relación = dientes conducido / dientes motriz** (o diámetro conducido / diámetro motriz).
- Velocidad de salida = velocidad de entrada / relación.
- Par de salida ≈ par de entrada × relación.
- Relaciones en serie: **se multiplican**.`,
      ej: `**Par en las ruedas en primera.** Un motor da 150 N·m. Primera: 3,5 : 1. Relación final: 4,0 : 1. Eficiencia de la transmisión: 90 %.
1. Relación total = 3,5 × 4,0 = **14 : 1**.
2. Par en las ruedas (entre las dos) ≈ 150 × 14 × 0,9 = **1 890 N·m**.
3. Si el motor gira a 3000 rpm, las ruedas giran a 3000 / 14 ≈ **214 rpm**.
Con una llanta de 0,63 m de diámetro, eso es 214 × π × 0,63 × 60 / 1000 ≈ 25 km/h. Puedes hacer el cálculo de todas las marchas con la [calculadora C4](#/calculadora/C4).`,
      prac: { s:"v", t:"Calcula relaciones con una bicicleta", tiempo:"15 min", h:"Una bicicleta con cambios.", pasos:["Cuenta los dientes del plato delantero (el que mueven los pedales) y del piñón trasero en dos combinaciones.", "Calcula la relación de cada una (dientes del piñón / dientes del plato).", "Da una vuelta al pedal y cuenta cuántas vueltas da la rueda en cada combinación.", "Relaciona: ¿cuál combinación usarías para subir una cuesta y cuál en plano?"], obs:"Con más dientes atrás que adelante, pedaleas con menos fuerza pero avanzas menos por vuelta.", alt:"Usa la [calculadora C4](#/calculadora/C4) con las relaciones de un carro.", calc:"C4" },
      mitos: ["«Los engranes crean fuerza de la nada.» Ganan par a cambio de velocidad; la potencia nunca aumenta.", "«La quinta marcha es la más fuerte porque es la más alta.» Es la de menos par en las ruedas; la primera es la de más fuerza.", "«Una polea más chica en el alternador da más potencia al motor.» Lo hace girar más rápido, pero no le da potencia al motor; al contrario, le pide algo más."],
      taller: `Si oyes un zumbido o aullido que cambia con la velocidad (no con las rpm), puede ser un engrane o un balero gastado en la caja o el diferencial. Si el ruido cambia con las rpm del motor aunque el carro esté detenido, puede ser una polea o un tensor de la banda de accesorios.`,
      res: ["Las máquinas simples cambian fuerza por velocidad, nunca regalan energía.", "Relación = dientes conducido / dientes motriz.", "Más relación significa más par y menos velocidad.", "Las relaciones en serie se multiplican: caja × diferencial.", "Hay engranes rectos, helicoidales, cónicos, planetarios y de cremallera."],
      q: [
        { t:"num", p:"Un engrane de 15 dientes mueve uno de 45. ¿Cuál es la relación (x : 1)?", r:3, tol:0.01, e:"45 / 15 = 3 : 1." },
        { t:"num", p:"Primera de 3,8 : 1 y relación final de 4,2 : 1. ¿Cuál es la relación total?", r:15.96, tol:0.01, e:"3,8 × 4,2 = 15,96 : 1." },
        { t:"om", p:"¿Qué marcha entrega más par a las ruedas?", o:["Primera", "Quinta", "Sexta", "Todas igual"], c:0, e:"Tiene la relación más alta." },
        { t:"vf", p:"Una relación menor que 1 : 1 se llama sobremarcha.", c:true, e:"El eje de salida gira más rápido que el de entrada." },
        { t:"om", p:"¿Qué tipo de engrane convierte el giro del volante en movimiento lineal?", o:["Cremallera y piñón", "Planetario", "Helicoidal", "Cónico"], c:0, e:"El piñón gira y empuja la cremallera hacia un lado." }
      ]
    },
    {
      id: "2.8", t: "Unidades del mundo automotriz", min: 30,
      d: "HP, CV, kW, N·m, lb·ft, psi, bar, kPa, cc, L, pulgadas cúbicas, km/L, L/100 km y mpg.",
      preg: "Un amigo dice que su pickup tiene «un 350 que da 300 caballos y hace 8 kilómetros por litro». ¿Puedes traducirlo a otras unidades?",
      obj: ["Convertir entre las unidades más usadas en el mundo automotriz.", "Interpretar el rendimiento en km/L, L/100 km y mpg.", "Medir el rendimiento real de un carro."],
      txt: `En los talleres de habla hispana se mezclan unidades métricas, inglesas y costumbres de cada país. Conocerlas evita errores caros (como apretar una tuerca a 100 lb·ft cuando el manual decía 100 N·m).

## Tabla de equivalencias
| Magnitud | Unidades comunes | Equivalencias |
|---|---|---|
| **Potencia** | kW, HP, CV | 1 HP = 0,746 kW · 1 CV = 0,735 kW · 1 kW = 1,34 HP |
| **Par** | N·m, lb·ft, kgf·m | 1 lb·ft = 1,356 N·m · 1 kgf·m = 9,81 N·m |
| **Presión** | kPa, bar, psi, kgf/cm² | 1 bar = 100 kPa = 14,5 psi · 1 psi = 6,9 kPa |
| **Cilindrada** | cc (cm³), L, pulgadas cúbicas | 1 L = 1000 cc · 1 pulg³ = 16,39 cc |
| **Volumen de líquidos** | L, galones, cuartos | 1 galón EE. UU. = 3,785 L · 1 cuarto = 0,946 L |
| **Longitud** | mm, pulgadas | 1 pulgada = 25,4 mm (los rines se miden en pulgadas) |
| **Velocidad** | km/h, mph | 1 mph = 1,609 km/h |
| **Temperatura** | °C, °F | °F = °C × 9/5 + 32 |

## Rendimiento de combustible: tres formas
- **km/L** (México y gran parte de Latinoamérica): cuántos kilómetros recorres con un litro. **Más es mejor.**
- **L/100 km** (España, Europa, fichas técnicas): cuántos litros gastas en 100 km. **Menos es mejor.**
- **mpg** (millas por galón, Estados Unidos). Más es mejor.

Conversiones: **L/100 km = 100 / (km/L)** · **mpg ≈ km/L × 2,35**.
Ejemplo: 12,5 km/L = 8 L/100 km ≈ 29 mpg.

## Medir el rendimiento real: tanque lleno a tanque lleno
1. Llena el tanque hasta que la pistola se dispare sola (sin «redondear»).
2. Pon el odómetro parcial en cero.
3. Maneja normalmente hasta gastar al menos medio tanque.
4. Vuelve a llenar en la misma gasolinera, de la misma forma.
5. Divide los kilómetros del parcial entre los litros que cargaste.

Haz la prueba dos o tres veces y promedia: el rendimiento en ciudad, carretera y con aire acondicionado cambia mucho.

## La cilindrada en pulgadas cúbicas
Los motores estadounidenses clásicos se conocían por su cilindrada en pulgadas cúbicas: un «**350**» es un V8 de 350 pulg³ = 350 × 16,39 ≈ **5,7 L**. Un «302» ≈ 4,9 L; un «454» ≈ 7,4 L. Lo verás mucho en pickups clásicas ([módulo 23](#/modulo/m23)).`,
      asi: `Revisa tres sitios de tu carro y anota en qué unidades vienen: la etiqueta de presiones (kPa y psi), el manual (par de apriete en N·m y a veces lb·ft; aceite en L y cuartos) y el tablero (km/h y a veces mph). Si tu carro tiene computadora de viaje, mira si muestra el consumo en km/L o en L/100 km; casi siempre se puede cambiar en el menú.`,
      form: `- **L/100 km = 100 / (km/L)** · **km/L = km recorridos / litros cargados**.
- **mpg ≈ km/L × 2,352**.
- 1 L = 1000 cc · 1 pulg³ = 16,387 cc · 1 pulgada = 25,4 mm.`,
      ej: `**Traducir la frase del amigo.** «Un 350 que da 300 caballos y hace 8 km/L»:
1. 350 pulg³ × 16,39 = **5 736 cc ≈ 5,7 L**.
2. 300 HP × 0,746 = **224 kW** (unos 304 CV).
3. 8 km/L → 100 / 8 = **12,5 L/100 km**; en mpg: 8 × 2,35 ≈ **18,8 mpg**.
Comprueba todas las conversiones con la [calculadora C12](#/calculadora/C12).`,
      prac: { s:"v", t:"Mide el rendimiento real de tu carro", tiempo:"1 semana (5 min de trabajo)", h:"Odómetro parcial, tickets de gasolina, la calculadora C6.", pasos:["Llena el tanque hasta el primer disparo de la pistola y pon el parcial en cero.", "Maneja como siempre hasta gastar al menos medio tanque.", "Vuelve a llenar igual y anota los litros.", "Calcula km/L, L/100 km y el costo por km con la [calculadora C6](#/calculadora/C6).", "Anótalo en [Mi garaje](#/garaje) para comparar en el futuro."], obs:"Tienes el rendimiento real, que suele ser peor que el de la ficha técnica.", alt:"Usa 420 km y 35 L como datos de ejemplo.", calc:"C6" },
      mitos: ["«El rendimiento de la ficha técnica es el que tendré.» Se mide en laboratorio con un ciclo estándar; en la vida real suele ser entre un 10 y un 30 % peor.", "«HP y CV son lo mismo.» Casi: 1 HP ≈ 1,014 CV. La diferencia es pequeña, pero existe.", "«Una pulgada son 2,5 cm exactos.» Son 25,4 mm: en una medida de rin, el error se nota."],
      taller: `Cuando un taller te diga un par de apriete, una presión o una capacidad, pregunta **en qué unidad**. Y cuando compres aceite o refrigerante, fíjate si el envase está en litros o en cuartos de galón.`,
      res: ["1 HP = 0,746 kW; 1 lb·ft = 1,356 N·m; 1 bar = 14,5 psi.", "km/L: más es mejor; L/100 km: menos es mejor.", "L/100 km = 100 / km/L; mpg ≈ km/L × 2,35.", "El rendimiento real se mide de tanque lleno a tanque lleno.", "Un «350» son 350 pulgadas cúbicas, unos 5,7 L."],
      q: [
        { t:"num", p:"Un carro rinde 10 km/L. ¿Cuántos L/100 km gasta?", r:10, tol:0.01, u:"L/100 km", e:"100 / 10 = 10 L/100 km." },
        { t:"num", p:"¿Cuántos litros son 302 pulgadas cúbicas? (redondea a un decimal)", r:4.9, tol:0.02, u:"L", e:"302 × 16,39 ≈ 4 950 cc ≈ 4,9 L." },
        { t:"om", p:"En L/100 km, ¿qué es mejor?", o:["Un número menor", "Un número mayor", "Da igual", "Depende del color del carro"], c:0, e:"Significa que gastas menos litros cada 100 km." },
        { t:"om", p:"¿Cuántos psi son aproximadamente 1 bar?", o:["14,5", "1", "100", "6,9"], c:0, e:"1 bar ≈ 14,5 psi." },
        { t:"ord", p:"Ordena el método para medir el rendimiento real:", o:["Llenar el tanque hasta el primer disparo", "Poner el odómetro parcial en cero", "Manejar al menos medio tanque", "Volver a llenar igual y anotar los litros", "Dividir los km entre los litros"], e:"Así se obtiene el rendimiento real en km/L." }
      ]
    }
  ]
});
