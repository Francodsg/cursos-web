// M6. Energía eólica
registrarModulo({
  id: "m6", n: 6, nivel: 3, titulo: "Energía eólica", quizMin: 30, quizN: 20, minEsperado: 390,
  objetivo: "Explicar cómo funciona un aerogenerador y sus partes, calcular la potencia del viento con el límite de Betz y evaluar ventajas, retos e impactos, incluido el caso del Istmo de Tehuantepec.",
  clave: "viento eolica aerogenerador aspas gondola rotor betz curva de potencia parque eolico istmo tehuantepec oaxaca",
  actividades: ["Construir un [anemómetro casero](#/experimento/e-anemometro) y medir el viento en tres lugares.", "Hacer el [miniaerogenerador](#/experimento/e-mini-eolico) y comprobar que el voltaje sube con el viento.", "Explorar en [S8](#/simulacion/S8) qué pasa al duplicar la velocidad del viento o el diámetro del rotor."],
  ejemplos: ["Un rotor de 120 m con viento de 9 m/s capta unos 5 MW del viento; con Cp = 0,45 genera unos 2,3 MW.", "Si el viento pasa de 5 a 10 m/s, la potencia se multiplica por 8."],
  sims: ["S8"], calcs: ["C12"], gen: ["eolica", "cubo", "factorPlanta"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min), con cálculos de potencia eólica y una pregunta para señalar las partes del aerogenerador. Se aprueba con el 70 %.",
  extra: [
    { t: "diag", p: "Toca la **góndola** del aerogenerador.", dia: "aerogenerador", c: "gondola", cTexto: "la parte 3, la góndola", e: "La góndola está en lo alto de la torre y guarda el eje, la multiplicadora y el generador.", lec: "6-4" },
    { t: "diag", p: "Toca el **buje**, donde se unen las aspas.", dia: "aerogenerador", c: "buje", cTexto: "la parte 2, el buje", e: "El buje es el centro del rotor.", lec: "6-4" },
    { t: "om", p: "¿Qué pasa con un aerogenerador cuando el viento supera unos 25 m/s?", o: ["Se detiene para protegerse", "Produce el doble", "Gira al revés", "Explota"], c: 0, e: "Es la velocidad de corte.", lec: "6-6" }
  ],
  lecciones: [
    {
      id: "6-1", t: "Qué es el viento", d: "Diferencias de temperatura y presión, brisas, vientos del Istmo.", min: 30,
      preg: "En la playa, de día el viento sopla del mar hacia la tierra y de noche al revés. ¿Por qué cambia?",
      obj: ["Explicar el origen del viento a partir del calentamiento desigual y la presión.", "Describir vientos locales y regionales importantes para la energía eólica."],
      txt: `El **viento** es aire en movimiento. Se produce porque el Sol calienta la Tierra de forma **desigual**: el suelo, el agua, las montañas y los desiertos se calientan y enfrían a ritmos distintos.

## Del calor a la presión y al viento
1. El aire sobre una zona caliente se calienta, se expande, se vuelve **menos denso** y **sube**.
2. Ahí queda una zona de **baja presión**.
3. El aire más frío y denso de zonas cercanas, con **alta presión**, se mueve para ocupar ese lugar.
4. Ese movimiento horizontal del aire, de alta a baja presión, es el **viento**.

Cuanto mayor es la diferencia de presión entre dos lugares, más fuerte sopla el viento.

## Brisas de mar y de tierra
- **De día:** la tierra se calienta más rápido que el mar; el aire sube sobre la tierra y la brisa sopla **del mar hacia la tierra**.
- **De noche:** la tierra se enfría más rápido; el aire sobre el mar queda más tibio y la brisa sopla **de la tierra hacia el mar**.
Esa es la respuesta a la pregunta inicial.

## Vientos de montaña y valle
De día, el aire de los valles sube por las laderas calientes; de noche, el aire frío baja de las montañas. Los pasos entre montañas pueden **acelerar** el viento, como cuando aprietas una manguera.

## Los grandes vientos del planeta
A escala mundial, el calentamiento del ecuador y la rotación de la Tierra crean cinturones de viento permanentes, como los **alisios**, que soplan del este hacia el ecuador en las zonas tropicales, incluido gran parte de México.

## El viento del Istmo de Tehuantepec
El Istmo es la parte más angosta de México: unos 200 km separan el Golfo de México del océano Pacífico, y la Sierra Madre tiene ahí un paso bajo. Cuando hay alta presión en el Golfo (sobre todo con los «nortes» de otoño e invierno), el aire se canaliza por ese paso y sale con mucha fuerza hacia el Pacífico: es el viento llamado **tehuano** o **tehuantepecano**, que puede superar los 100 km/h. Por eso el Istmo tiene uno de los mejores recursos eólicos del mundo.

## Cómo se mide el viento
- **Velocidad:** en metros por segundo (m/s) o km/h (1 m/s = 3,6 km/h), con **anemómetros**.
- **Dirección:** con una **veleta**, indicando de dónde viene.
- **Altura:** el viento es más fuerte y constante a mayor altura, lejos de la fricción con el suelo y los obstáculos. Por eso las torres eólicas miden más de 100 m.
Antes de construir un parque, se mide el viento al menos uno o dos años con torres meteorológicas.`,
      idea: "El viento es aire que se mueve de zonas de alta a baja presión, porque el Sol calienta la Tierra de forma desigual. Es más fuerte en altura y en pasos entre montañas, como el Istmo de Tehuantepec.",
      mx: "Además del Istmo de Tehuantepec (Oaxaca), México tiene buen viento en Tamaulipas, Nuevo León, Coahuila, Baja California (La Rumorosa), Yucatán y Zacatecas. El atlas AZEL de SENER muestra el potencial eólico del país.",
      exp: "e-anemometro",
      vida: "Construye el anemómetro casero y mide el viento en tres lugares (patio, azotea con barandal y calle) a la misma hora. ¿Dónde sopla más? ¿Por qué?",
      err: ["Pensar que el viento sopla de baja a alta presión: es al revés.", "Creer que el viento es igual a cualquier altura.", "Decir la dirección del viento hacia dónde va: se indica de dónde viene."],
      ejer: [["¿Por qué existe el viento?", "Porque el Sol calienta la Tierra de forma desigual y se forman diferencias de presión."], ["¿Hacia dónde sopla la brisa de día en la playa?", "Del mar hacia la tierra."], ["¿Cuántos km/h son 10 m/s?", "36 km/h."]],
      quiz: [
        { t: "om", p: "El viento se mueve de…", o: ["Alta a baja presión", "Baja a alta presión", "Norte a sur siempre", "Abajo hacia arriba siempre"], c: 0, e: "Como el agua que baja de lo alto a lo bajo." },
        { t: "om", p: "De noche, en la costa, la brisa sopla…", o: ["De la tierra hacia el mar", "Del mar hacia la tierra", "Hacia arriba", "No hay brisa"], c: 0, e: "La tierra se enfría más rápido que el mar." },
        { t: "num", p: "¿Cuántos km/h son 15 m/s?", r: 54, u: "km/h", e: "15 × 3,6 = 54 km/h." },
        { t: "vf", p: "El viento suele ser más fuerte a mayor altura.", c: true, e: "Hay menos fricción con el suelo." },
        { t: "om", p: "¿Por qué el Istmo de Tehuantepec tiene tanto viento?", o: ["Por un paso bajo entre el Golfo y el Pacífico que canaliza el aire", "Por los volcanes", "Por los ríos", "Por la ciudad"], c: 0, e: "El aire se acelera al pasar por la parte angosta." }
      ],
      res: ["El viento nace del calentamiento desigual de la Tierra.", "El aire va de alta a baja presión.", "Las brisas cambian de sentido entre el día y la noche.", "El viento es más fuerte en altura y en pasos de montaña.", "El Istmo de Tehuantepec tiene uno de los mejores vientos del mundo."]
    },
    {
      id: "6-2", t: "De los molinos a los aerogeneradores", d: "Historia breve.", min: 25,
      preg: "Los molinos de viento de Don Quijote molían trigo. ¿Cuándo empezamos a usar el viento para hacer electricidad?",
      obj: ["Describir la evolución del uso del viento desde los molinos hasta los aerogeneradores modernos.", "Identificar a los pioneros de la energía eólica."],
      txt: `El ser humano usa el viento desde hace miles de años.

## Las primeras velas y molinos
- Hace más de **5 000 años**, los egipcios ya navegaban por el Nilo con velas.
- Hacia el **siglo VII**, en Persia (actual Irán) se construyeron **molinos de eje vertical** con velas de tela o juncos para moler grano y bombear agua.
- En la **Edad Media**, los molinos llegaron a Europa. Los **Países Bajos** construyeron miles para moler grano, aserrar madera y, sobre todo, **sacar agua** de las tierras bajas y ganar terreno al mar.
- En los siglos XIX y XX, millones de **molinos de bombeo** con muchas aspas metálicas se instalaron en granjas de Estados Unidos, Argentina, Australia y México para sacar agua de pozos. Todavía se ven en muchos ranchos del norte de México.

## Los primeros aerogeneradores
- En **1887**, James Blyth construyó en Escocia una turbina de tela para cargar baterías e iluminar su casa.
- En **1888**, [Charles Brush](#/personajes/brush) levantó en Ohio un enorme rotor de 17 m con 144 aspas de madera que alimentó su casa durante 20 años.
- En **Dinamarca**, [Poul la Cour](#/personajes/lacour) estudió en túneles de viento cómo diseñar aspas más eficientes y descubrió que **pocas aspas que giran rápido** funcionan mejor que muchas aspas lentas. Usó la electricidad para producir hidrógeno y formó a los primeros técnicos eólicos.
- En **1919**, [Albert Betz](#/personajes/betz) calculó el máximo de energía que se puede extraer del viento (lección 6.5).

## Del olvido al auge
Con el petróleo barato del siglo XX, la energía eólica quedó casi olvidada. Las **crisis del petróleo de 1973 y 1979** hicieron que Dinamarca, Alemania y Estados Unidos (California) volvieran a invertir. Así nació el diseño «danés»: **tres aspas**, rotor de cara al viento y torre tubular, que hoy domina el mundo.

## El crecimiento de tamaño
| Época | Diámetro típico del rotor | Potencia típica |
|---|---|---|
| 1985 | 15 m | 0,05 MW |
| 2000 | 50 – 70 m | 1 – 1,5 MW |
| 2010 | 90 – 100 m | 2 – 3 MW |
| Hoy (en tierra) | 130 – 170 m | 4 – 7 MW |
| Hoy (en el mar) | más de 220 m | 12 – 20 MW |

Rotores más grandes y torres más altas captan más viento: un aerogenerador marino moderno puede abastecer a miles de casas.

## En México
En **1994** CFE inauguró la central [La Venta](#/centrales/laventa) en Oaxaca, la primera del país. Desde 2006 se construyeron decenas de parques en el Istmo y luego en el noreste.`,
      idea: "Del barco de vela y los molinos persas y holandeses a los aerogeneradores de Brush y La Cour, la energía eólica renació con las crisis del petróleo. Hoy dominan los rotores de tres aspas, cada vez más grandes.",
      mx: "En los ranchos del norte de México todavía funcionan molinos de bombeo de muchas aspas. En 1994 CFE abrió La Venta, la primera central eólica del país, en el Istmo de Tehuantepec.",
      vida: "Busca una foto de un molino de bombeo de un rancho mexicano y una de un aerogenerador moderno. Escribe tres diferencias (número de aspas, uso, tamaño).",
      err: ["Pensar que la energía eólica es una invención reciente.", "Creer que más aspas siempre producen más electricidad.", "Confundir los molinos de bombeo con aerogeneradores eléctricos."],
      ejer: [["¿Para qué usaban los holandeses los molinos?", "Para moler grano, aserrar madera y sobre todo sacar agua de las tierras bajas."], ["¿Qué construyó Charles Brush en 1888?", "Un aerogenerador de 17 m con 144 aspas para alimentar su casa."], ["¿Qué crisis impulsaron el regreso de la energía eólica?", "Las crisis del petróleo de 1973 y 1979."]],
      quiz: [
        { t: "om", p: "¿Dónde se construyeron los primeros molinos de viento conocidos?", o: ["Persia", "México", "Japón", "Australia"], c: 0, e: "Hacia el siglo VII, con eje vertical." },
        { t: "om", p: "¿Qué descubrió Poul la Cour?", o: ["Que pocas aspas rápidas funcionan mejor", "El efecto fotovoltaico", "La turbina Pelton", "El hidrógeno del Sol"], c: 0, e: "Probó aspas en túneles de viento." },
        { t: "vf", p: "El diseño moderno más común tiene tres aspas.", c: true, e: "Es el llamado diseño danés." },
        { t: "om", p: "¿Cuál fue la primera central eólica de México?", o: ["La Venta, Oaxaca", "Cerro Prieto", "Chicoasén", "Villanueva"], c: 0, e: "Abrió en 1994." },
        { t: "om", p: "La potencia de un aerogenerador moderno en tierra es de unos…", o: ["4 – 7 MW", "50 W", "500 MW", "1 kW"], c: 0, e: "En el mar llegan a 12–20 MW." }
      ],
      res: ["El viento se usa desde hace miles de años en velas y molinos.", "Brush y La Cour fueron pioneros de la electricidad eólica.", "Las crisis del petróleo impulsaron la eólica moderna.", "El diseño de tres aspas domina hoy.", "Los rotores crecieron de 15 m a más de 200 m."]
    },
    {
      id: "6-3", t: "Cómo funciona un aerogenerador", d: "Del viento al rotor, al generador y a la red.", min: 40, e: true,
      preg: "Las aspas de un aerogenerador parecen girar lento. ¿Cómo producen electricidad suficiente para miles de casas?",
      obj: ["Explicar paso a paso cómo un aerogenerador convierte el viento en electricidad.", "Describir la fuerza de sustentación que hace girar las aspas."],
      txt: `## Paso 1: el viento empuja… o mejor dicho, «levanta»
Las aspas de un aerogenerador moderno no funcionan como una vela que el viento empuja. Tienen forma de **ala de avión** (perfil aerodinámico): un lado más curvo y otro más plano. Cuando el aire pasa, va más rápido por el lado curvo y crea una diferencia de presión que produce una fuerza llamada **sustentación**, perpendicular al viento. Esa fuerza hace **girar** el rotor, como la que levanta a un avión. Por eso las puntas de las aspas pueden girar a más de **250 km/h**, mucho más rápido que el propio viento.

## Paso 2: el rotor gira
Las tres aspas están unidas al **buje** y forman el **rotor**. En un aerogenerador grande, el rotor gira **despacio**: de 5 a 15 vueltas por minuto. Aunque parece lento, la punta de un aspa de 80 m recorre una circunferencia de 500 m en cada vuelta.

## Paso 3: el eje y la multiplicadora
El rotor mueve un **eje principal** dentro de la **góndola**. Muchos aerogeneradores tienen una **multiplicadora** (caja de engranes) que aumenta la velocidad de giro a unas 1 000 a 1 800 vueltas por minuto, la que necesita un generador convencional. Otros diseños, llamados de **accionamiento directo**, usan generadores grandes con muchos imanes que funcionan a baja velocidad, sin multiplicadora.

## Paso 4: el generador
El eje rápido mueve el **generador**, que convierte el giro en electricidad por inducción electromagnética, como en cualquier central (lección 1.4).

## Paso 5: la electrónica y el transformador
La electricidad pasa por un **convertidor electrónico** que ajusta la frecuencia a 60 Hz y luego por un **transformador** (en la base o en la góndola) que sube el voltaje a 20–35 kV para enviarla por cables a la subestación del parque. Ahí se eleva a 115, 230 o 400 kV para la red de transmisión.

## Paso 6: el control
Un sistema de control con sensores (anemómetro y veleta en la góndola) hace que el aerogenerador:
- **Gire la góndola** para mirar siempre de frente al viento (control de **orientación**).
- **Ajuste el ángulo de las aspas** (control de **paso**) para sacar la máxima energía o limitar la potencia con vientos fuertes.
- **Arranque** cuando hay suficiente viento y **se detenga** si sopla demasiado fuerte.

## Respuesta a la pregunta
Aunque giran lento, las aspas son enormes y capturan el viento de un área de miles de metros cuadrados; la multiplicadora o el generador de accionamiento directo convierten ese giro lento y poderoso en electricidad.`,
      idea: "Las aspas funcionan como alas: la sustentación hace girar el rotor. El eje, a veces con multiplicadora, mueve el generador; la electrónica y el transformador adaptan la electricidad para la red, y el control orienta la góndola y ajusta el paso de las aspas.",
      mx: "En los parques del Istmo de Tehuantepec, cada aerogenerador envía su electricidad por cables subterráneos a una subestación del parque, que la eleva y la entrega a la red nacional de transmisión de CFE.",
      sim: "S8",
      vida: "Pon una hoja de papel bajo tus labios y sopla sobre ella: la hoja sube. Es la sustentación. Dibuja el perfil de un aspa y marca por dónde pasa el aire más rápido.",
      err: ["Pensar que el viento solo «empuja» las aspas como a una vela.", "Creer que un rotor que gira lento produce poca electricidad.", "Confundir la multiplicadora con el generador."],
      ejer: [["¿Qué fuerza hace girar las aspas?", "La sustentación, como en un ala de avión."], ["¿Para qué sirve la multiplicadora?", "Para aumentar la velocidad de giro del eje para el generador."], ["¿Qué hace el control de paso?", "Ajusta el ángulo de las aspas para aprovechar el viento o limitar la potencia."]],
      quiz: [
        { t: "om", p: "Las aspas modernas tienen forma de…", o: ["Ala de avión", "Vela plana", "Cuchara", "Tubo"], c: 0, e: "Para producir sustentación." },
        { t: "om", p: "¿A qué velocidad típica gira el rotor de un aerogenerador grande?", o: ["5 – 15 vueltas por minuto", "3 000 vueltas por minuto", "1 vuelta por hora", "100 vueltas por segundo"], c: 0, e: "Gira lento, pero con mucha fuerza." },
        { t: "vf", p: "Las puntas de las aspas pueden moverse más rápido que el viento.", c: true, e: "Pueden pasar de 250 km/h." },
        { t: "ord", p: "Ordena el camino de la energía en un aerogenerador.", o: ["El viento crea sustentación en las aspas", "El rotor gira", "El eje y la multiplicadora aumentan la velocidad", "El generador produce electricidad", "El transformador sube el voltaje para la red"], e: "Viento → rotor → eje → generador → transformador." },
        { t: "om", p: "El control de orientación sirve para…", o: ["Que la góndola mire de frente al viento", "Cambiar el color de las aspas", "Medir la lluvia", "Encender luces"], c: 0, e: "Gira la góndola sobre la torre." }
      ],
      res: ["Las aspas funcionan como alas: la sustentación las hace girar.", "El rotor gira lento pero con mucha fuerza.", "La multiplicadora o el accionamiento directo adaptan la velocidad.", "El generador produce electricidad y el transformador sube el voltaje.", "El control orienta la góndola y ajusta el paso de las aspas."]
    },
    {
      id: "6-4", t: "Partes del aerogenerador", d: "Aspas, buje, góndola, multiplicadora, generador, torre, control de orientación y de paso, anemómetro.", min: 45, e: true,
      preg: "Un aerogenerador moderno es tan alto como un edificio de 50 pisos. ¿Qué hay dentro de esa caja que está en lo alto?",
      obj: ["Identificar y describir cada parte de un aerogenerador.", "Relacionar cada parte con su función y sus dimensiones típicas."],
      txt: `## 1. Las aspas (palas)
Generalmente **tres**, de **fibra de vidrio** o **fibra de carbono** con resina, huecas por dentro y muy ligeras para su tamaño. En tierra miden de 60 a 85 m; en el mar, más de 100 m. Tienen forma de ala y están **torcidas** (cambian de ángulo de la base a la punta) porque la punta se mueve mucho más rápido que la base. Llevan un **pararrayos** interno.

## 2. El buje
Pieza central de hierro fundido donde se unen las tres aspas. Contiene los **motores del sistema de paso**, que giran cada aspa sobre su propio eje.

## 3. La góndola
La «caja» en lo alto de la torre, del tamaño de un autobús. Contiene:
- El **eje principal** (eje lento) con sus rodamientos.
- La **multiplicadora** (en los modelos que la usan).
- El **generador**.
- El **freno mecánico** para emergencias y mantenimiento.
- El **convertidor** electrónico y, a veces, el transformador.
- El **sistema de control** (una computadora).
- **Ventilación y enfriamiento**.
Pesa de 50 a más de 300 toneladas.

## 4. El sistema de orientación (yaw)
Motores y una gran corona dentada entre la góndola y la torre que **giran la góndola** para que el rotor mire de frente al viento.

## 5. El anemómetro y la veleta
Sobre la góndola, miden la **velocidad** y la **dirección** del viento y envían los datos al control.

## 6. La torre
Tubular de **acero** (en secciones atornilladas), de concreto o mixta. Mide de 80 a más de 160 m. Por dentro tiene una escalera o un pequeño elevador para los técnicos, cables de potencia y de control. Cuanto más alta, más viento y más constante.

## 7. La cimentación
Una enorme base de **concreto armado** enterrada, de unos 20 m de diámetro y 3 m de profundidad, que puede llevar más de 600 m³ de concreto. En el mar, se usan pilotes clavados en el fondo, estructuras de celosía o plataformas flotantes.

## 8. El transformador y los cables
En la base de la torre (o en la góndola), el transformador sube el voltaje. Los cables enterrados llevan la electricidad a la **subestación** del parque.

## Dimensiones de ejemplo (aerogenerador en tierra de unos 5 MW)
| Parte | Dimensión aproximada |
|---|---|
| Diámetro del rotor | 150 m |
| Altura del buje | 120 m |
| Altura total (punta arriba) | 195 m |
| Área de barrido | ≈ 17 700 m² (más de dos campos de futbol) |`,
      idea: "Un aerogenerador tiene aspas de fibra, buje con sistema de paso, góndola con eje, multiplicadora, generador, freno y control, sistema de orientación, anemómetro y veleta, torre de más de 100 m y una enorme cimentación de concreto.",
      mx: "Muchos de los aerogeneradores del Istmo y del noreste se transportaron por partes desde puertos como Salina Cruz o Altamira por carreteras especiales: un aspa de 60 m necesita camiones extralargos y escoltas.",
      vida: "Dibuja un aerogenerador y rotula sus 8 partes. Luego responde la pregunta de señalar del quiz del módulo.",
      err: ["Pensar que la góndola solo es una cubierta vacía.", "Creer que las aspas son de metal macizo.", "Olvidar la cimentación: es una de las partes más grandes."],
      ejer: [["¿De qué material son las aspas?", "De fibra de vidrio o de carbono con resina."], ["¿Qué hay dentro de la góndola?", "Eje, multiplicadora, generador, freno, convertidor, control y enfriamiento."], ["¿Para qué sirve el sistema de orientación?", "Para girar la góndola de frente al viento."]],
      quiz: [
        { t: "om", p: "¿Dónde está el generador de un aerogenerador?", o: ["En la góndola", "En la cimentación", "En las aspas", "En la subestación"], c: 0, e: "Junto al eje y la multiplicadora." },
        { t: "om", p: "La pieza donde se unen las aspas es…", o: ["El buje", "La torre", "La veleta", "El transformador"], c: 0, e: "Contiene los motores del sistema de paso." },
        { t: "vf", p: "Las aspas están torcidas porque la punta se mueve más rápido que la base.", c: true, e: "Así cada parte del aspa recibe el viento con el ángulo adecuado." },
        { t: "om", p: "¿Qué mide el anemómetro de la góndola?", o: ["La velocidad del viento", "El voltaje", "La temperatura del generador", "La lluvia"], c: 0, e: "Junto con la veleta, que mide la dirección." },
        { t: "diag", p: "Toca la **torre** del aerogenerador.", dia: "aerogenerador", c: "torre", cTexto: "la parte 4, la torre", e: "Sostiene la góndola a más de 100 m de altura." }
      ],
      res: ["Las aspas son de fibra, con forma de ala y torcidas.", "El buje une las aspas y contiene el sistema de paso.", "La góndola guarda eje, multiplicadora, generador, freno y control.", "El sistema de orientación gira la góndola hacia el viento.", "La torre mide más de 100 m y se apoya en una gran cimentación."]
    },
    {
      id: "6-5", t: "La potencia del viento", d: "P = ½ρAv³, el cubo de la velocidad y el límite de Betz (59,3 %).", min: 45, e: true,
      preg: "Si un día sopla el doble de viento, ¿el aerogenerador produce el doble de electricidad?",
      obj: ["Calcular la potencia del viento que cruza un rotor con P = ½ρAv³.", "Aplicar el límite de Betz y el coeficiente de potencia."],
      txt: `## La fórmula
La potencia que lleva el viento al atravesar el área de un rotor es:
> **P = ½ × ρ × A × v³**

- **ρ** (rho): densidad del aire, ≈ **1,225 kg/m³** al nivel del mar y 15 °C. Baja con la altitud y el calor (en el altiplano mexicano, a 2 000 m, ronda 1,0 kg/m³).
- **A**: área barrida por el rotor = π × d² ÷ 4 (o π × r²).
- **v**: velocidad del viento en m/s.
- P sale en **watts**.

## El cubo de la velocidad: lo más importante
La velocidad está **al cubo**. Si el viento se duplica, la potencia se multiplica por **2³ = 8**. Si el viento sube 10 %, la potencia sube 33 % (1,1³ = 1,33). Por eso:
- Es crucial elegir sitios con **buen viento**: una diferencia de 6 a 8 m/s en promedio cambia mucho la producción.
- Las torres altas valen la pena: un poco más de viento da mucha más energía.
- Respuesta a la pregunta: con el doble de viento hay **8 veces** más potencia disponible, aunque el aerogenerador está limitado por su potencia nominal (lección 6.6).

## El área: el diámetro al cuadrado
El área crece con el **cuadrado** del diámetro: un rotor de doble diámetro capta **4 veces** más viento. Por eso los rotores son cada vez más grandes.

## El límite de Betz
Un rotor no puede sacar **toda** la energía del viento: si lo hiciera, el aire se detendría por completo detrás del rotor y no dejaría pasar al aire nuevo. [Albert Betz](#/personajes/betz) demostró en 1919 que el máximo teórico es **16/27 ≈ 59,3 %** de la potencia del viento.

## El coeficiente de potencia (Cp)
En la práctica, por pérdidas aerodinámicas, mecánicas y eléctricas, los mejores aerogeneradores convierten en electricidad alrededor de **40 a 50 %** de la potencia del viento. Esa fracción es el **coeficiente de potencia** Cp:
> **P eléctrica = Cp × ½ × ρ × A × v³**

## Ejemplo completo
Rotor de 100 m de diámetro, viento de 8 m/s, ρ = 1,225, Cp = 0,45:
1. A = π × 100² ÷ 4 = 7 854 m².
2. P viento = 0,5 × 1,225 × 7 854 × 8³ = 0,5 × 1,225 × 7 854 × 512 ≈ **2,46 MW**.
3. Límite de Betz: 2,46 × 0,593 ≈ 1,46 MW.
4. P eléctrica con Cp 0,45: 2,46 × 0,45 ≈ **1,11 MW**.

## Energía en el año
La potencia cambia todo el tiempo con el viento. Para la energía anual se usa la distribución de velocidades del sitio o, de forma simple, el **factor de planta** (lección 2.6): en buenos sitios de tierra, 30 a 45 %.`,
      idea: "P = ½ρAv³: la potencia del viento crece con el cubo de la velocidad (doble viento = 8 veces la potencia) y con el cuadrado del diámetro. Ningún rotor supera el límite de Betz (59,3 %); los reales logran 40–50 %.",
      mx: "En el altiplano mexicano el aire es menos denso por la altitud (≈ 1,0 kg/m³ a 2 000 m), así que con el mismo viento un aerogenerador produce cerca de 20 % menos que al nivel del mar. En el Istmo, cerca del nivel del mar y con vientos promedio altos, la producción es excelente.",
      form: [["P = ½ × ρ × A × v³", "Potencia del viento (W)."], ["A = π × d² ÷ 4", "Área barrida por el rotor."], ["P máx = 16/27 × P viento", "Límite de Betz (≈ 59,3 %)."], ["P eléctrica = Cp × P viento", "Con el coeficiente de potencia real (0,40–0,50)."]],
      ej: { enun: "Un pequeño aerogenerador de 3 m de diámetro recibe viento de 6 m/s (ρ = 1,225) y tiene Cp = 0,35. ¿Qué potencia eléctrica produce?", pasos: ["A = π × 3² ÷ 4 = 7,07 m².", "P viento = 0,5 × 1,225 × 7,07 × 6³ = 0,5 × 1,225 × 7,07 × 216 = 935 W.", "P eléctrica = 935 × 0,35 = 327 W."], res: "Unos 327 W con ese viento; si el viento bajara a 3 m/s, solo unos 41 W." },
      calc: "C12", sim: "S8",
      vida: "Con la calculadora [C12](#/calculadora/C12), calcula la potencia de un rotor de 120 m con vientos de 4, 8 y 12 m/s. Haz una tabla y comprueba la regla del cubo.",
      err: ["Pensar que la potencia es proporcional a la velocidad (es al cubo).", "Usar el radio en lugar del diámetro en A = π × d² ÷ 4.", "Creer que se puede extraer el 100 % de la energía del viento."],
      ejer: [["¿Por cuánto se multiplica la potencia si el viento pasa de 4 a 12 m/s?", "3³ = 27 veces."], ["¿Por cuánto se multiplica el área si el diámetro se duplica?", "Por 4."], ["¿Qué es el límite de Betz?", "El máximo teórico de energía que un rotor extrae del viento: 59,3 %."]],
      quiz: [
        { t: "num", p: "Si el viento se triplica, ¿por cuánto se multiplica su potencia?", r: 27, u: "", e: "3³ = 27." },
        { t: "om", p: "El límite de Betz es de…", o: ["≈ 59,3 %", "100 %", "≈ 20 %", "≈ 90 %"], c: 0, e: "16/27." },
        { t: "num", p: "¿Cuál es el área barrida (m²) de un rotor de 10 m de diámetro? (usa π = 3,1416)", r: 78.54, u: "m²", e: "3,1416 × 10² ÷ 4 = 78,54 m²." },
        { t: "vf", p: "Un rotor del doble de diámetro capta cuatro veces más viento.", c: true, e: "El área depende del cuadrado del diámetro." },
        { t: "om", p: "Un aerogenerador real convierte en electricidad del viento alrededor de…", o: ["40 – 50 %", "99 %", "5 %", "70 – 80 %"], c: 0, e: "Es su coeficiente de potencia." }
      ],
      res: ["P = ½ρAv³.", "La potencia crece con el cubo de la velocidad del viento.", "El área crece con el cuadrado del diámetro.", "El límite de Betz es 59,3 %.", "Los aerogeneradores reales logran un Cp de 0,40–0,50."]
    },
    {
      id: "6-6", t: "Curva de potencia", d: "Velocidades de arranque, nominal y de corte.", min: 35,
      preg: "Si la potencia crece con el cubo del viento, ¿por qué un aerogenerador de 5 MW no produce 40 MW cuando el viento se duplica?",
      obj: ["Interpretar la curva de potencia de un aerogenerador.", "Explicar las velocidades de arranque, nominal y de corte y cómo se controla la potencia."],
      txt: `La **curva de potencia** muestra cuánta potencia eléctrica entrega un aerogenerador según la velocidad del viento. La publica el fabricante y es clave para calcular la producción de un sitio.

## Las cuatro zonas de la curva
1. **Por debajo de la velocidad de arranque** (≈ 3 m/s, unos 11 km/h): el viento no tiene suficiente energía; el rotor no gira o gira sin producir. Potencia 0.
2. **Zona de crecimiento** (de unos 3 a 12 m/s): la potencia sube rápidamente, siguiendo aproximadamente el cubo de la velocidad. Aquí el control busca el máximo Cp.
3. **Zona nominal** (de unos 12 a 25 m/s): el aerogenerador alcanza su **potencia nominal** (por ejemplo, 5 MW) y se mantiene ahí aunque el viento aumente. El **control de paso** gira las aspas para que «dejen pasar» parte del viento y no sobrecargar el generador.
4. **Por encima de la velocidad de corte** (≈ 25 m/s, unos 90 km/h): el aerogenerador se **detiene** por seguridad. Pone las aspas «en bandera» (de canto al viento), aplica el freno y espera a que el viento baje.

## Respuesta a la pregunta
El generador, la multiplicadora y la estructura están diseñados para una **potencia máxima**. Por arriba de la velocidad nominal, el control limita la potencia a ese valor; y si el viento es demasiado fuerte, el aerogenerador se apaga para protegerse.

## La velocidad nominal
Es la velocidad a la que se alcanza la potencia nominal. Los diseñadores eligen el tamaño del generador y del rotor según el viento típico del sitio:
- En sitios de **viento fuerte** (como el Istmo) conviene un rotor más pequeño respecto al generador.
- En sitios de **viento moderado** conviene un rotor grande respecto al generador, para producir más con vientos bajos.

## Huracanes
En zonas con huracanes se usan aerogeneradores de **clase** especial, diseñados para soportar ráfagas extremas con las aspas en bandera. Las clases (I, II, III y T para tifones) indican para qué viento se diseñan.

## Cómo se estima la producción anual
Se combina la curva de potencia con la **distribución de velocidades** del sitio (cuántas horas al año sopla a cada velocidad, medida con torres durante uno o más años). Se multiplica, para cada velocidad, la potencia por las horas, y se suman. Luego se restan pérdidas: disponibilidad, efecto estela entre aerogeneradores (lección 6.7), pérdidas eléctricas y paradas.`,
      idea: "La curva de potencia tiene cuatro zonas: sin producción bajo ≈ 3 m/s, crecimiento rápido hasta ≈ 12 m/s, potencia nominal constante gracias al control de paso, y paro por seguridad sobre ≈ 25 m/s.",
      mx: "En el Istmo de Tehuantepec los vientos son tan fuertes que los aerogeneradores pasan muchas horas en su potencia nominal y, en los nortes más intensos, se detienen por velocidad de corte. Por eso se eligen modelos de clase I, para vientos fuertes.",
      sim: "S8",
      vida: "En la simulación [S8](#/simulacion/S8) sube el viento de 0 a 28 m/s y anota en qué velocidad empieza a producir, cuándo llega a su potencia nominal y cuándo se detiene.",
      err: ["Pensar que la potencia sigue creciendo sin límite con el viento.", "Creer que un aerogenerador detenido en un huracán está descompuesto.", "Calcular la producción anual con el viento máximo en vez de la distribución de velocidades."],
      ejer: [["¿Qué pasa por debajo de la velocidad de arranque?", "El aerogenerador no produce."], ["¿Qué hace el control de paso en la zona nominal?", "Gira las aspas para limitar la potencia a la nominal."], ["¿Qué significa poner las aspas «en bandera»?", "Ponerlas de canto al viento para que casi no reciban fuerza."]],
      quiz: [
        { t: "om", p: "La velocidad de arranque típica es de unos…", o: ["3 m/s", "25 m/s", "50 m/s", "0,1 m/s"], c: 0, e: "Por debajo no hay suficiente energía." },
        { t: "om", p: "Por encima de la velocidad nominal, la potencia…", o: ["Se mantiene en la nominal", "Sigue creciendo al cubo", "Se vuelve cero", "Se duplica"], c: 0, e: "El control de paso la limita." },
        { t: "vf", p: "Con vientos de más de 25 m/s el aerogenerador se detiene por seguridad.", c: true, e: "Es la velocidad de corte." },
        { t: "om", p: "Para estimar la producción anual se combina la curva de potencia con…", o: ["La distribución de velocidades del viento del sitio", "El precio del acero", "El color de la torre", "El recibo de luz"], c: 0, e: "Se mide con torres durante al menos un año." },
        { t: "om", p: "En sitios con huracanes se usan aerogeneradores…", o: ["De clase especial para vientos extremos", "Sin aspas", "De madera", "Más pequeños sin control"], c: 0, e: "Diseñados para ráfagas extremas." }
      ],
      res: ["La curva de potencia relaciona viento y potencia eléctrica.", "Bajo ≈ 3 m/s no hay producción.", "Entre 3 y 12 m/s la potencia crece rápido.", "Arriba de la nominal, el control de paso limita la potencia.", "Sobre ≈ 25 m/s se detiene por seguridad."]
    },
    {
      id: "6-7", t: "Parques eólicos en tierra y en el mar", d: "Distancias, efecto estela, eólica marina.", min: 35, e: true,
      preg: "¿Por qué los aerogeneradores de un parque no se ponen uno junto al otro, pegaditos, para aprovechar mejor el terreno?",
      obj: ["Describir cómo se diseña un parque eólico y el efecto estela.", "Comparar la eólica en tierra con la eólica marina."],
      txt: `Un **parque eólico** es un conjunto de aerogeneradores conectados entre sí y a la red mediante una subestación. Puede tener desde unos pocos hasta cientos de aerogeneradores.

## El efecto estela
Detrás de cada rotor, el viento sale **más lento y turbulento**: el aerogenerador ya le quitó parte de su energía. Esa zona se llama **estela**. Si otro aerogenerador queda en la estela del primero, produce menos y sufre más desgaste por la turbulencia. Esa es la respuesta a la pregunta.

Por eso se dejan distancias:
- **En la dirección del viento dominante:** de 5 a 10 diámetros del rotor entre filas.
- **Perpendicular al viento:** de 3 a 5 diámetros entre aerogeneradores.
Con rotores de 150 m, eso significa cientos de metros entre cada máquina. El terreno entre ellas se puede seguir usando para agricultura o ganadería: los aerogeneradores ocupan solo 2 a 5 % del área del parque (caminos, cimentaciones, subestación).

## Las partes de un parque
- Los **aerogeneradores**.
- **Caminos** de acceso para grúas y mantenimiento.
- **Red de cables** subterráneos en media tensión.
- **Subestación elevadora** que sube el voltaje para la red de transmisión.
- **Edificio de control** y almacén.
- **Torres meteorológicas**.

## Eólica en tierra (onshore)
- ✅ Más barata de construir y mantener.
- ✅ Es una de las formas más baratas de generar electricidad nueva.
- ❌ Limitaciones de transporte de aspas enormes y de espacio.
- ❌ Impactos en paisaje, ruido cerca de casas y uso de tierras (lección 6.9).

## Eólica marina (offshore)
Los aerogeneradores se instalan en el mar, con cimentaciones en el fondo (en aguas de hasta unos 50–60 m) o en **plataformas flotantes** ancladas (en aguas profundas).
- ✅ Viento más fuerte y constante, sin obstáculos: factores de planta de 40 a 55 %.
- ✅ Se pueden usar aerogeneradores gigantes (12–20 MW) sin problemas de transporte por carretera.
- ✅ Lejos de las casas, menos impacto visual y de ruido.
- ❌ Mucho más cara de construir, conectar y mantener (barcos, cables submarinos, corrosión por sal).
- ❌ Efectos sobre la pesca, las aves marinas y los ecosistemas que deben estudiarse.

Europa (Reino Unido, Alemania, Dinamarca, Países Bajos) y China lideran la eólica marina.

## Repotenciación
Los parques viejos se pueden **repotenciar**: se cambian muchos aerogeneradores pequeños por pocos grandes, que producen más con menos máquinas en el mismo terreno.`,
      idea: "En un parque eólico se separan los aerogeneradores de 5 a 10 diámetros en la dirección del viento por el efecto estela. La eólica marina tiene más viento y máquinas mayores, pero cuesta más que la de tierra.",
      mx: "México todavía no tiene parques eólicos marinos, aunque estudios señalan potencial en el Golfo de México frente a Tamaulipas y Veracruz y en el Golfo de Tehuantepec. Todos los parques actuales son en tierra.",
      vida: "Con una regla, dibuja la distribución de 9 aerogeneradores de 100 m de diámetro en un terreno, dejando 7 diámetros en la dirección del viento y 4 en la perpendicular. ¿Cuánto mide el terreno?",
      err: ["Pensar que los aerogeneradores pueden ponerse muy juntos sin perder producción.", "Creer que un parque eólico impide usar el terreno para otra cosa.", "Pensar que la eólica marina es más barata porque hay más viento."],
      ejer: [["¿Qué es el efecto estela?", "La zona de viento más lento y turbulento detrás de un aerogenerador."], ["¿Qué distancia se deja en la dirección del viento?", "De 5 a 10 diámetros del rotor."], ["Da una ventaja y una desventaja de la eólica marina.", "Ventaja: más viento y constante; desventaja: es más cara."]],
      quiz: [
        { t: "om", p: "El efecto estela hace que un aerogenerador detrás de otro…", o: ["Produzca menos", "Produzca más", "Gire al revés", "No tenga cambio"], c: 0, e: "Recibe viento más lento y turbulento." },
        { t: "om", p: "¿Qué porcentaje del terreno de un parque ocupan realmente las instalaciones?", o: ["2 – 5 %", "100 %", "50 %", "80 %"], c: 0, e: "El resto se puede usar para cultivos o ganado." },
        { t: "vf", p: "La eólica marina tiene factores de planta mayores que la de tierra.", c: true, e: "El viento es más fuerte y constante." },
        { t: "om", p: "La repotenciación consiste en…", o: ["Cambiar aerogeneradores viejos por pocos más grandes", "Pintar las torres", "Apagar el parque", "Agregar baterías"], c: 0, e: "Se produce más con menos máquinas." },
        { t: "om", p: "La subestación de un parque sirve para…", o: ["Subir el voltaje para la red de transmisión", "Guardar las aspas", "Medir el viento", "Dar de comer al ganado"], c: 0, e: "Conecta el parque a la red." }
      ],
      res: ["Un parque tiene aerogeneradores, caminos, cables y subestación.", "El efecto estela obliga a separar las máquinas 5–10 diámetros.", "Las instalaciones ocupan solo 2–5 % del terreno.", "La eólica marina tiene más viento pero cuesta más.", "La repotenciación cambia muchas máquinas pequeñas por pocas grandes."]
    },
    {
      id: "6-8", t: "Eólica en México", d: "Istmo de Tehuantepec (La Venta), Tamaulipas, Nuevo León; consulta a comunidades indígenas.", min: 40, e: true,
      preg: "Si el Istmo de Tehuantepec tiene uno de los mejores vientos del mundo, ¿por qué algunos de sus habitantes se oponen a nuevos parques eólicos?",
      obj: ["Describir el desarrollo de la energía eólica en México y sus principales regiones.", "Analizar los aspectos sociales: tierra, consulta indígena y beneficios para las comunidades."],
      txt: `## Las etapas
1. **1994:** CFE inaugura [La Venta](#/centrales/laventa), la primera central eólica del país, en Juchitán, Oaxaca, con 7 aerogeneradores pequeños; luego se amplía.
2. **2006 – 2015:** gracias a permisos de **autoabastecimiento** (empresas que se asociaban para producir su propia electricidad), se construyen decenas de parques en el **Istmo de Tehuantepec**, que llega a más de 2 500 MW.
3. **2016 – 2019:** con las **subastas de largo plazo**, crecen los parques en **Tamaulipas, Nuevo León, Coahuila, Zacatecas, Jalisco, Yucatán y Puebla**, con precios muy bajos.
4. **2019 – 2024:** cambios de política frenan los nuevos permisos privados; casi no se construyen parques nuevos.
5. **Desde 2025:** la nueva Ley del Sector Eléctrico y los planes de SENER prevén nuevos proyectos con participación de CFE y privados (verifica el avance en el PRODESEN).

Hoy México tiene alrededor de **7 000 MW** de capacidad eólica, que generan cerca de **5 a 6 %** de la electricidad del país (cifras aproximadas; verifica en SENER y en la Asociación Mexicana de Energía Eólica).

## Las regiones
| Región | Por qué |
|---|---|
| Istmo de Tehuantepec (Oaxaca) | Viento canalizado entre el Golfo y el Pacífico; factores de planta de 40 % o más |
| Noreste (Tamaulipas, Nuevo León, Coahuila) | Vientos del Golfo; buena conexión a la red industrial de Monterrey |
| Baja California (La Rumorosa) | Viento de montaña; se exporta electricidad a California |
| Yucatán | Brisas costeras constantes |
| Altiplano (Zacatecas, San Luis Potosí, Jalisco) | Vientos de meseta |

## La dimensión social
El Istmo es territorio de pueblos **zapotecos (binnizá)**, **ikoots (huaves)** y otros. Muchas tierras son **comunales o ejidales**. Los conflictos se han debido a:
- **Contratos de arrendamiento** de tierra con pagos que algunos consideraron bajos y plazos muy largos (30 años o más), firmados a veces sin información suficiente.
- **Falta de consulta previa, libre e informada**, a la que los pueblos indígenas tienen derecho según el Convenio 169 de la OIT, que México ratificó.
- **Beneficios desiguales:** la electricidad se usa en otras regiones o empresas, mientras las comunidades no ven mejoras en sus servicios.
- **Impactos** en sitios sagrados, pesca y aves migratorias.

Algunos proyectos se cancelaron por estos conflictos (por ejemplo, un gran parque en la barra de Santa Teresa, en San Dionisio del Mar).

## Hacia una eólica justa
- Consulta indígena real y con tiempo.
- Pagos justos y transparentes, y participación de las comunidades en las ganancias.
- Empleos y capacitación local.
- Proyectos **comunitarios**, donde la comunidad sea dueña de una parte del parque, como ocurre en Dinamarca o Alemania.

## Respuesta a la pregunta
Porque el buen viento no basta: la oposición viene de cómo se han negociado las tierras, de la falta de consulta y de que los beneficios no siempre llegan a la comunidad.`,
      idea: "México tiene unos 7 000 MW eólicos, concentrados en el Istmo de Tehuantepec y el noreste. El reto no es técnico sino social: arrendamientos justos, consulta indígena previa, libre e informada y beneficios para las comunidades.",
      mx: "El derecho a la consulta indígena está reconocido en la Constitución y en el Convenio 169 de la OIT. La Ley del Sector Eléctrico también contempla evaluaciones de impacto social para los proyectos de energía; verifica los requisitos vigentes.",
      vig: "capacidad instalada, generación y planes de nuevos parques cambian; verifica en SENER y PRODESEN",
      vida: "Busca una noticia sobre un parque eólico en Oaxaca. Identifica qué actores aparecen (empresa, comunidad, gobierno) y qué piden. Escribe tres propuestas para que el proyecto sea justo.",
      err: ["Pensar que basta con tener buen viento para que un proyecto sea aceptado.", "Creer que toda oposición es «contra las renovables»: muchas veces es por cómo se hace el proyecto.", "Ignorar el derecho a la consulta de los pueblos indígenas."],
      ejer: [["¿Cuál fue la primera central eólica de México y en qué año?", "La Venta, en 1994."], ["¿Qué regiones de México concentran la eólica?", "El Istmo de Tehuantepec y el noreste (Tamaulipas, Nuevo León, Coahuila)."], ["¿Qué convenio internacional reconoce la consulta a los pueblos indígenas?", "El Convenio 169 de la OIT."]],
      quiz: [
        { t: "om", p: "¿Qué región de México tiene más capacidad eólica?", o: ["El Istmo de Tehuantepec", "La Ciudad de México", "Tabasco", "Querétaro"], c: 0, e: "Más de 2 500 MW." },
        { t: "om", p: "¿Qué porcentaje aproximado de la electricidad de México es eólica?", o: ["5 – 6 %", "50 %", "0,1 %", "90 %"], c: 0, e: "Verifica la cifra del último año en SENER." },
        { t: "vf", p: "Los pueblos indígenas tienen derecho a una consulta previa, libre e informada sobre proyectos en sus territorios.", c: true, e: "Lo reconoce el Convenio 169 de la OIT." },
        { t: "om", p: "¿Cuál ha sido una causa de conflicto en el Istmo?", o: ["Arrendamientos de tierra y falta de consulta", "Que no hay viento", "Que los aerogeneradores no funcionan", "El frío"], c: 0, e: "El reto es social." },
        { t: "om", p: "Un parque eólico comunitario es aquel en que…", o: ["La comunidad es dueña de una parte", "No hay aerogeneradores", "Solo hay molinos de bombeo", "Lo maneja una sola persona"], c: 0, e: "Así los beneficios se quedan en la región." }
      ],
      res: ["La eólica en México empezó en 1994 con La Venta.", "Hoy hay unos 7 000 MW, sobre todo en el Istmo y el noreste.", "Las subastas de 2016–2018 impulsaron muchos parques.", "Los conflictos se deben a la tierra, la consulta y los beneficios.", "Una eólica justa incluye consulta, pagos justos y participación local."],
      fue: ["SENER, PRODESEN", "Asociación Mexicana de Energía Eólica (AMDEE)"]
    },
    {
      id: "6-9", t: "Ventajas, retos e impactos", d: "Aves y murciélagos, ruido, paisaje, reciclaje de aspas.", min: 35, e: true,
      preg: "¿Es cierto que los aerogeneradores matan a muchas aves y hacen un ruido insoportable?",
      obj: ["Evaluar las ventajas de la energía eólica.", "Analizar sus impactos ambientales y sociales y las medidas para reducirlos."],
      txt: `## Ventajas
1. **Casi sin emisiones:** 10 a 15 g de CO₂ por kWh en su ciclo de vida (lección 1.6).
2. **Sin combustible ni agua** para funcionar.
3. **Muy barata:** en buenos sitios, de las fuentes más baratas de electricidad nueva.
4. **Recupera la energía** de su fabricación en 6 a 12 meses de operación.
5. **Complementa a la solar:** en muchas regiones sopla más de noche o en temporadas con menos sol.
6. **El terreno se sigue usando** para agricultura o ganadería, y los dueños reciben una renta.
7. **Se desmantela** al final de su vida y el terreno puede recuperarse.

## Impactos y cómo se reducen
### Aves y murciélagos
Los aerogeneradores causan muertes por choque con las aspas, sobre todo de aves rapaces y murciélagos. El impacto depende mucho de la **ubicación**: es grave en rutas migratorias y zonas de anidación. Medidas:
- Estudios de fauna antes de construir y monitoreo después.
- No construir en corredores migratorios críticos.
- **Detener** las máquinas en temporadas o horas de migración, con radares que detectan parvadas.
- Pintar una de las aspas de negro (en estudios en Noruega redujo los choques).
Por comparación, los ventanales de edificios, los gatos domésticos, los tendidos eléctricos y, sobre todo, la pérdida de hábitat y el cambio climático matan a muchas más aves.

### Ruido
Producen un «zumbido» aerodinámico de las aspas. A **300 m** el sonido es parecido al de un refrigerador (35–45 dB). Por eso se respetan distancias mínimas a las casas.

### Paisaje y sombras
Son muy visibles y a algunas personas les molesta. Con el Sol bajo, las aspas pueden proyectar **sombras parpadeantes** sobre casas cercanas; se controla con la distancia y deteniendo la máquina en esas horas.

### Uso del suelo y caminos
Requiere caminos para grúas, que pueden fragmentar ecosistemas. Se planean para usar el mínimo y restaurar.

### Reciclaje de las aspas
Las aspas de fibra de vidrio y resina son difíciles de reciclar. Hoy se trituran y se usan en la fabricación de cemento, o se reutilizan en puentes, techos y mobiliario. Los fabricantes ya prueban **aspas reciclables** con nuevas resinas.

### Impactos sociales
Tierras, consulta y beneficios (lección 6.8).

## Respuesta a la pregunta
Sí causan muertes de aves y algo de ruido, pero el impacto se reduce mucho con buena ubicación, estudios y control. Comparado con las centrales fósiles que sustituye (contaminación, cambio climático), el balance es favorable.`,
      idea: "La eólica casi no emite, no usa agua ni combustible y es barata. Sus impactos (aves y murciélagos, ruido, paisaje, reciclaje de aspas, conflictos sociales) se reducen con buena ubicación, estudios, paros en migración y proyectos justos.",
      mx: "El Istmo de Tehuantepec es una de las rutas migratorias de aves rapaces más importantes de América: millones de aves pasan cada otoño. Los parques ahí deben monitorear y, si es necesario, detener las turbinas durante la migración.",
      vida: "Organiza un debate en tu grupo: la mitad defiende un nuevo parque eólico y la otra mitad presenta sus impactos. Al final, escriban juntos las condiciones para que el proyecto sea aceptable.",
      err: ["Decir que la eólica no tiene ningún impacto.", "Exagerar los impactos sin compararlos con las alternativas.", "Pensar que las aspas no se pueden reciclar de ninguna forma."],
      ejer: [["¿Cuánto tarda un aerogenerador en recuperar la energía de su fabricación?", "De 6 a 12 meses."], ["Nombra dos medidas para reducir la muerte de aves.", "Ubicar bien los parques y detener las turbinas en migración (también radares o pintar un aspa)."], ["¿Cómo se maneja hoy el reciclaje de las aspas?", "Se trituran para fabricar cemento o se reutilizan; se desarrollan aspas reciclables."]],
      quiz: [
        { t: "om", p: "¿Cuál es la principal medida para reducir el impacto en aves?", o: ["Elegir bien la ubicación y detener las turbinas en migración", "Pintar la torre de rojo", "Apagar el parque para siempre", "Poner música"], c: 0, e: "La ubicación es lo más importante." },
        { t: "om", p: "A 300 m, el ruido de un aerogenerador se parece al de…", o: ["Un refrigerador", "Un avión despegando", "Un concierto", "Un taladro"], c: 0, e: "De 35 a 45 dB." },
        { t: "vf", p: "La energía eólica casi no usa agua para generar electricidad.", c: true, e: "A diferencia de las centrales térmicas." },
        { t: "om", p: "¿Qué parte del aerogenerador es más difícil de reciclar?", o: ["Las aspas de fibra y resina", "La torre de acero", "El cobre del generador", "Los cables"], c: 0, e: "Se están desarrollando aspas reciclables." },
        { t: "om", p: "Las sombras parpadeantes se controlan…", o: ["Con distancia a las casas y deteniendo la turbina en esas horas", "Con más aspas", "Con baterías", "No se pueden controlar"], c: 0, e: "Ocurren con el Sol bajo." }
      ],
      res: ["La eólica casi no emite y no usa agua ni combustible.", "Recupera su energía de fabricación en menos de un año.", "Puede afectar aves y murciélagos: la ubicación es clave.", "Ruido y sombras se controlan con distancia.", "Las aspas se reciclan cada vez mejor."]
    },
    {
      id: "6-10", t: "Miniaerogeneradores para casa", d: "Cuándo conviene y por qué casi nunca en la ciudad.", min: 30,
      preg: "En internet venden aerogeneradores pequeños para el techo. ¿Te convienen más que los paneles solares?",
      obj: ["Evaluar cuándo conviene un miniaerogenerador.", "Comparar un miniaerogenerador con paneles solares para una casa."],
      txt: `Los **miniaerogeneradores** (de 400 W a 10 kW) se venden para casas, ranchos y embarcaciones. Funcionan igual que los grandes, pero a pequeña escala. Antes de comprar uno, hay que entender por qué casi nunca convienen en una ciudad.

## El problema de la ciudad
1. **Poco viento y turbulento:** los edificios, árboles y techos frenan el viento y lo vuelven turbulento. En la mayoría de las colonias, el viento promedio a la altura de un techo es de 2 a 4 m/s, apenas sobre la velocidad de arranque.
2. **La regla del cubo juega en contra:** con 3 m/s, la potencia es 8 veces menor que con 6 m/s. Un aparato «de 1 kW» (potencia a 12 m/s) puede producir solo 20 a 50 W en promedio.
3. **Altura:** para tener buen viento, el rotor debe estar al menos **9 m por encima** de cualquier obstáculo en 150 m a la redonda. Eso exige torres altas.
4. **Ruido y vibraciones** en el techo y molestias a los vecinos.
5. **Mantenimiento** de piezas móviles (rodamientos, aspas).
6. **Permisos** del condominio o del municipio por la altura.

## Comparación con paneles solares
| | Miniaerogenerador en ciudad | Paneles solares |
|---|---|---|
| Recurso | Viento débil y turbulento | Sol abundante en casi todo México |
| Producción | Muy incierta | Predecible |
| Piezas móviles | Sí | No |
| Ruido | Sí | No |
| Mantenimiento | Mayor | Mínimo |
| Costo por kWh | Alto | Bajo |

Para una casa en una ciudad mexicana, los **paneles solares** casi siempre son la mejor opción.

## Cuándo sí conviene
- **Ranchos o casas aisladas** en zonas con **viento promedio de 5 m/s o más**, en terreno abierto, costa o lomas.
- **Sistemas aislados híbridos:** combinar paneles y un miniaerogenerador con baterías, porque el viento suele soplar de noche o en días nublados, cuando no hay sol.
- **Embarcaciones**, estaciones meteorológicas o antenas en sitios remotos.

## Antes de comprar
1. **Mide el viento** en el lugar y a la altura donde iría el rotor durante varios meses (o consulta datos de una estación cercana o del atlas AZEL).
2. Pide la **curva de potencia** del fabricante y calcula la energía con **tu** viento, no con la potencia nominal.
3. Desconfía de modelos «milagrosos» de eje vertical que prometen mucha energía con poco viento.

## Respuesta a la pregunta
En la ciudad, casi nunca: los paneles producen más, son silenciosos y no tienen piezas móviles. En un rancho con buen viento, un miniaerogenerador puede complementar a los paneles.`,
      idea: "En la ciudad, el viento es débil y turbulento y la regla del cubo hace que un miniaerogenerador produzca muy poco; los paneles casi siempre convienen más. Solo vale la pena en sitios abiertos con viento promedio de 5 m/s o más, sobre todo combinado con paneles.",
      mx: "En ranchos de Zacatecas, Coahuila, la costa de Yucatán o Baja California hay lugares con buen viento donde un sistema híbrido panel–aerogenerador con baterías tiene sentido para bombear agua o alimentar una casa aislada.",
      exp: "e-mini-eolico",
      vida: "Haz el [miniaerogenerador](#/experimento/e-mini-eolico) y mide el voltaje con el ventilador a 50 cm, 1 m y 2 m. ¿Qué pasa con la producción cuando el «viento» baja?",
      err: ["Elegir un miniaerogenerador por su potencia nominal sin conocer el viento del lugar.", "Instalarlo en el techo de una casa rodeada de edificios.", "Creer en modelos que prometen mucha energía con poco viento."],
      ejer: [["¿Por qué el viento de la ciudad es malo para un aerogenerador?", "Porque es débil y turbulento por los edificios y árboles."], ["¿A qué altura mínima sobre los obstáculos debe estar el rotor?", "Al menos 9 m por encima de lo que haya en 150 m a la redonda."], ["¿Cuándo sí conviene un miniaerogenerador?", "En sitios abiertos con viento promedio de 5 m/s o más, sobre todo en sistemas aislados con paneles."]],
      quiz: [
        { t: "om", p: "Para una casa en una ciudad de México, normalmente conviene más…", o: ["Paneles solares", "Un miniaerogenerador", "Un generador de diésel", "Nada"], c: 0, e: "El sol es abundante y predecible." },
        { t: "num", p: "Si el viento baja de 6 a 3 m/s, ¿por cuánto se divide la potencia?", r: 8, u: "", e: "(6 ÷ 3)³ = 8." },
        { t: "vf", p: "Un miniaerogenerador de «1 kW» produce 1 kW con cualquier viento.", c: false, e: "Esa potencia es solo con vientos fuertes, como 12 m/s." },
        { t: "om", p: "Antes de comprar un miniaerogenerador hay que…", o: ["Medir el viento en el lugar varios meses", "Comprar el más grande", "Fijarse solo en el precio", "Pintarlo"], c: 0, e: "La producción depende del viento real." },
        { t: "om", p: "Combinar paneles y un miniaerogenerador es útil porque…", o: ["El viento suele soplar cuando no hay sol", "Los dos usan gasolina", "Así no hacen falta baterías nunca", "Se ven bonitos"], c: 0, e: "Se complementan." }
      ],
      res: ["Los miniaerogeneradores funcionan igual que los grandes.", "En la ciudad el viento es débil y turbulento: producen muy poco.", "La regla del cubo castiga mucho el viento bajo.", "Conviene en sitios abiertos con viento de 5 m/s o más.", "Mide el viento y usa la curva de potencia antes de comprar."]
    }
  ]
});
