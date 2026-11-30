// M17. Herramientas y seguridad en el taller
registrarModulo({
  id: "m17", n: 17, nivel: 5, t: "Herramientas y seguridad en el taller", quizMin: 25, quizN: 15,
  obj: "Trabajar en el carro de forma segura y elegir las herramientas básicas.",
  acts: ["Localizar en el manual los puntos de apoyo del gato de tu carro (lección 17.2).", "Levantar una esquina y colocar una torre con supervisión (lección 17.2).", "Hacer la lista de tu kit de herramientas según tu presupuesto (lección 17.7).", "Practicar en el [taller virtual](#/simulacion/S20) dónde se apoyan el gato y las torres."],
  sims: ["S20"], calcs: [],
  eval: "Quiz de módulo de 15 preguntas (25 min) con **preguntas críticas de seguridad** que hay que acertar todas. Se aprueba con el 70 %.",
  extra: [
    { t:"vf", p:"Para trabajar bajo un carro basta con que esté bien levantado con un gato hidráulico de buena marca.", c:false, e:"El gato solo levanta: hay que apoyar el carro en torres o rampas.", lec:"17.2", critica:true },
    { t:"om", p:"¿Qué tipo de extintor conviene llevar en el carro y tener en el garaje?", o:["Tipo ABC de polvo químico", "De agua", "De espuma solo para papel", "Ninguno"], c:0, e:"Sirve para fuegos de sólidos, líquidos inflamables y eléctricos.", lec:"17.1" }
  ],
  lecciones: [
    {
      id: "17.1", e: true, t: "Reglas de seguridad en el garaje", min: 35,
      d: "Ventilación, fuego, ventilador que arranca solo, partes calientes, ropa, joyas, extintor.",
      preg: "La mayoría de los accidentes al reparar un carro en casa no son por falta de conocimiento, sino por un descuido de segundos. ¿Cuáles son los más comunes?",
      obj: ["Aplicar las reglas básicas de seguridad al trabajar en un carro.", "Preparar un espacio de trabajo seguro.", "Usar el equipo de protección adecuado."],
      txt: `Antes de tocar una herramienta, prepara el lugar y a ti mismo. Esta lección amplía la regla de seguridad de la lección [0.3](#/leccion/0.3).

## El lugar de trabajo
- **Piso firme y plano:** concreto o asfalto. Nunca tierra, pasto, grava suelta ni pendientes para levantar un carro.
- **Ventilación:** nunca enciendas el motor en un garaje cerrado. El **monóxido de carbono** no huele y en un espacio pequeño puede alcanzar niveles mortales en pocos minutos. Si necesitas el motor encendido, hazlo al aire libre o con la puerta del garaje totalmente abierta y el escape hacia afuera.
- **Luz:** una lámpara LED de trabajo; nunca una lámpara de vidrio con foco caliente cerca de combustible.
- **Orden:** herramientas a mano, piso sin derrames (el aceite derramado hace resbalar), nada de cables atravesados.
- **Lejos de llamas:** calentadores, pilotos de boiler o estufas: los vapores de gasolina pueden encenderse a varios metros.
- **Niños y mascotas lejos.**

## El equipo de protección
| Riesgo | Protección |
|---|---|
| Salpicaduras (líquidos, ácido, óxido que cae) | **Lentes de seguridad** siempre que trabajes bajo el carro o con líquidos |
| Aceites, refrigerante, líquido de frenos, gasolina | **Guantes de nitrilo** |
| Golpes, cortes, piezas calientes | Guantes de trabajo |
| Polvo de frenos, lijado | **Mascarilla** (y nunca soplar el polvo de los frenos) |
| Ruido de herramientas neumáticas | Protección auditiva |
| Caída de piezas | **Calzado cerrado** (de seguridad si es posible) |

## Peligros del propio carro
- **Calor:** el escape, el múltiple y el turbo pueden pasar de 300 °C; el refrigerante y el aceite, de 90 °C. Trabaja con el motor **frío** salvo que la tarea diga otra cosa.
- **Piezas que giran:** banda, poleas y **ventilador eléctrico** (puede arrancar solo con el motor caliente aunque esté apagado). Sin ropa suelta, sin collares, pulseras ni anillos (un anillo que hace contacto entre el + de la batería y la carrocería puede quemar el dedo), cabello recogido.
- **Batería:** desconecta el **negativo** si vas a trabajar cerca de cables o del sistema eléctrico.
- **Sistemas presurizados:** refrigerante, combustible (sobre todo diésel de alta presión), aire acondicionado y resortes comprimidos.
- **Bolsas de aire:** no trabajes cerca de ellas ni de sus conectores amarillos 🔴.
- **Alto voltaje** en híbridos y eléctricos: cables naranjas 🔴.
- **Carro en marcha:** si el motor debe estar encendido, freno de mano, P o neutral y **nadie delante ni detrás** del carro.

## Fuego
- Ten un **extintor ABC** de al menos 1–2 kg a mano y aprende a usarlo: **quitar el seguro, apuntar a la base del fuego, apretar y barrer** de lado a lado.
- Limpia los derrames de gasolina de inmediato; deja secar antes de encender nada.
- Los **trapos con aceite** pueden calentarse solos: guárdalos en un recipiente metálico con tapa.

## Tu propio estado
- No trabajes cansado, con prisa, bajo el efecto del alcohol o de medicamentos que dan sueño.
- Si algo no sale como esperabas, **detente** y pregunta.
- Trabaja **acompañado** cuando vayas a meterte bajo el carro: alguien que pueda ayudarte si algo sale mal.
- Ten un **botiquín** y un teléfono a mano.`,
      asi: `Mira tu garaje o el lugar donde trabajarías en tu carro: ¿es plano y firme? ¿Hay ventilación? ¿Dónde pondrías el extintor? ¿Hay llamas cerca (boiler, calentador)? Haz una lista de lo que te falta del equipo de protección.`,
      ej: `**Un descuido de cinco minutos.** Un invierno, Alberto calienta el motor de su carro en el garaje con la puerta cerrada «solo cinco minutos» mientras ajusta algo en el cofre. Empieza a sentir dolor de cabeza y mareo: es el monóxido de carbono. Por suerte su esposa abre la puerta y lo saca al aire libre. Desde entonces, siempre trabaja con el portón abierto y el escape hacia afuera, y no deja el motor encendido en el garaje.`,
      prac: { s:"v", t:"Prepara tu zona de trabajo", tiempo:"20 min", h:"Lentes, guantes de nitrilo, extintor ABC (si tienes), lámpara, botiquín.", pasos:["Elige un lugar plano, firme y ventilado.", "Retira de la zona combustibles, llamas y objetos que estorben.", "Reúne lentes, guantes, lámpara, extintor y botiquín.", "Practica en seco el uso del extintor: seguro, apuntar a la base, apretar y barrer.", "Haz una lista de lo que te falta."], obs:"Tienes un lugar y un equipo listos para trabajar con seguridad.", alt:"Haz la lista del equipo y del lugar ideal aunque no tengas carro." },
      mitos: ["«Unos minutos con el motor encendido en el garaje no hacen daño.» El monóxido de carbono puede llegar a niveles peligrosos muy rápido.", "«Los lentes de seguridad son exagerados.» Las salpicaduras y el óxido que cae van directo a los ojos.", "«El ventilador solo gira con el motor encendido.» El eléctrico puede arrancar solo."],
      taller: `Si algo de la tarea requiere herramientas o condiciones que no tienes (elevador, compresor de resortes, equipo de alto voltaje), déjala al taller. La seguridad no se negocia.`,
      res: ["Trabaja en piso firme, plano, ventilado y lejos de llamas.", "Lentes, guantes, calzado cerrado y mascarilla según la tarea.", "Cuidado con el calor, las piezas que giran, la batería y los sistemas presurizados.", "Ten un extintor ABC y sabe usarlo.", "Nunca trabajes cansado, con prisa ni solo bajo el carro."],
      q: [
        { t:"om", p:"¿Por qué no se debe encender el motor en un garaje cerrado?", o:["Por el monóxido de carbono, que no huele y puede matar", "Porque se calienta el garaje", "Porque se gasta gasolina", "Porque hace ruido"], c:0, e:"Trabaja siempre con ventilación.", critica:true },
        { t:"om", p:"¿Qué protección es imprescindible al trabajar bajo el carro?", o:["Lentes de seguridad", "Guantes de cocina", "Sombrero", "Ninguna"], c:0, e:"Cae óxido y líquidos." },
        { t:"vf", p:"Un anillo metálico puede quemarte si hace contacto entre el borne positivo y la carrocería.", c:true, e:"Por eso se quitan joyas." },
        { t:"ord", p:"Ordena el uso del extintor:", o:["Quitar el seguro", "Apuntar a la base del fuego", "Apretar la palanca", "Barrer de lado a lado"], e:"Recuerda: seguro, apuntar, apretar, barrer." },
        { t:"om", p:"¿Dónde se guardan los trapos con aceite?", o:["En un recipiente metálico con tapa", "En una bolsa de plástico junto al calentador", "En el piso", "En el cofre del carro"], c:0, e:"Pueden calentarse solos." }
      ]
    },
    {
      id: "17.2", e: true, t: "Levantar el carro sin riesgo", min: 40,
      d: "Gato de tijera y de patín, puntos de apoyo, torres, rampas, calzas; nunca bajo el gato solo.",
      preg: "Cada año hay personas aplastadas por un carro que cayó del gato «solo un momento». ¿Cómo se levanta un carro de forma segura?",
      obj: ["Usar el gato en los puntos de apoyo correctos.", "Apoyar el carro sobre torres o rampas.", "Comprobar que el carro está firme antes de meterte debajo."],
      txt: `> **Regla de oro: nunca te metas bajo un carro sostenido solo por el gato.** Ni siquiera «un segundo».

## Las herramientas
- **Gato de tijera:** el que trae el carro. Sirve para **cambiar una llanta** en una emergencia. Es inestable, se apoya en un punto pequeño y no está hecho para trabajar debajo.
- **Gato hidráulico de patín (de piso):** con ruedas, una palanca larga y una base ancha. Levanta más rápido y más estable. Elige uno con capacidad de sobra (al menos 2 toneladas para carros; 3 o más para pickups).
- **Gato de botella:** compacto y potente, típico de pickups; su base es pequeña.
- **Torres (burros, caballetes):** soportes de acero con altura ajustable y un **seguro**. Son las que **sostienen** el carro. Siempre por **pares** y con capacidad suficiente.
- **Rampas:** para subir el frente o la parte trasera sobre las ruedas. Muy estables para cambiar el aceite.
- **Calzas:** cuñas para las ruedas que quedan en el piso.

## Los puntos de apoyo
El manual indica dónde apoyar el gato y las torres. En la mayoría de los carros (monocasco) hay unos **refuerzos** en el borde inferior, bajo las puertas (los umbrales), cerca de cada rueda, a veces marcados con muescas o flechas. En pickups y carros con chasis, se usan el **chasis** y los **ejes**. **Nunca** apoyes el gato en:
- El cárter del motor o de la caja (se abolla y pierde aceite).
- La defensa, el piso de lámina o los tubos del escape.
- Los brazos de la suspensión si el manual no lo autoriza.
- La batería de un eléctrico (en el piso): usa solo los puntos indicados.

## Paso a paso (una esquina con gato de patín y torre)
1. Carro en **piso firme y plano**, motor apagado, **freno de mano**, P o primera.
2. **Calza** la rueda diagonalmente opuesta (adelante y atrás de ella).
3. Coloca el gato en el **punto de apoyo** del manual y sube despacio, observando que no resbale.
4. Sube un poco **más** de la altura que necesitas.
5. Coloca la **torre** en su punto (larguero, chasis o punto indicado), a la altura adecuada, con el **seguro** puesto.
6. **Baja el gato despacio** hasta que el peso quede sobre la torre. Deja el gato ligeramente en contacto como respaldo (sin cargar).
7. **Prueba de firmeza:** empuja el carro con la mano con fuerza moderada. No debe moverse ni tambalearse. Si se mueve, levántalo de nuevo y recoloca.
8. Si quitas una rueda, ponla **acostada bajo el carro** como respaldo adicional.
9. Al terminar: sube el carro con el gato, retira la torre, baja despacio y retira el gato.

Practica dónde se apoyan el gato y la torre en el [taller virtual](#/simulacion/S20).

## Rampas
Sube despacio y en línea recta, con alguien que te guíe; detente al llegar al tope (muchas tienen un tope al final). Freno de mano, P o primera, y **calza** las ruedas que quedaron en el piso.

## Nunca
- Bloques de concreto, ladrillos o pilas de madera (se rompen de golpe).
- Gato sobre el gato, o una torre sobre algo para ganar altura.
- Levantar con alguien dentro del carro.
- Trabajar debajo con el motor encendido.`,
      asi: `Saca el manual de tu carro y busca el dibujo de los **puntos de apoyo**. Luego, agachado junto al carro, encuéntralos en el umbral bajo las puertas (muescas, una zona reforzada o una flecha). Si tienes pickup, identifica el chasis y los ejes. Localiza el gato y la llave de tuercas que trae tu carro.`,
      ej: `**El respaldo que salvó una mano.** Sofía cambia las pastillas delanteras con el carro sobre una torre y el gato de patín apenas tocando como respaldo, y la rueda quitada acostada bajo el carro. Un vecino, jugando, empuja el carro. La torre, mal asentada en una grieta del piso, se inclina; el carro baja unos centímetros y queda sobre el gato y la rueda. Sofía tenía la mano junto al disco: sin los dos respaldos, el carro habría caído hasta el piso. Desde entonces revisa siempre el piso donde apoya las torres.`,
      prac: { s:"a", t:"Levanta una esquina y colócala sobre una torre", tiempo:"30 min", h:"Gato de patín o el gato del carro, una torre (mejor dos), calzas, guantes, manual.", seg:"Piso firme y plano, freno de mano, P o primera, calzas en la rueda opuesta. Hazlo con alguien con experiencia la primera vez. Nunca te metas bajo el carro sostenido solo por el gato.", pasos:["Lee en el manual los puntos de apoyo del gato y de las torres.", "Calza la rueda diagonalmente opuesta.", "Coloca el gato en el punto de apoyo y levanta la esquina despacio.", "Coloca la torre en su punto con el seguro y baja el gato hasta que el peso quede en ella.", "Empuja el carro para comprobar que está firme.", "Sube el carro con el gato, retira la torre y bájalo despacio."], obs:"El carro queda firme sobre la torre y no se mueve al empujarlo.", alt:"Hazlo en el [taller virtual](#/simulacion/S20).", sim:"S20" },
      mitos: ["«Un gato hidráulico bueno no se baja nunca.» Todos pueden perder presión o resbalar.", "«Unos ladrillos sirven como torres.» Se rompen de golpe sin aviso.", "«Cualquier punto bajo el carro sirve para el gato.» El cárter, el piso o la defensa se dañan y el gato puede resbalar."],
      taller: `Si no tienes torres, piso firme o no encuentras los puntos de apoyo, no trabajes bajo el carro: usa un taller con elevador. Para tareas largas o pesadas (escape, transmisión), el elevador es lo más seguro.`,
      res: ["El gato levanta; las torres o rampas sostienen.", "Usa los puntos de apoyo del manual; nunca el cárter ni el piso de lámina.", "Calza la rueda opuesta y trabaja en piso firme y plano.", "Baja el carro sobre la torre y comprueba que esté firme empujándolo.", "Nunca ladrillos, bloques ni el gato solo."],
      q: [
        { t:"om", p:"¿Qué sostiene el carro mientras trabajas debajo?", o:["Torres o rampas", "El gato de tijera", "Unos ladrillos", "Una llanta parada"], c:0, e:"El gato solo sirve para levantar.", critica:true },
        { t:"om", p:"¿Dónde NO se debe apoyar el gato?", o:["En el cárter del motor", "En el punto de apoyo del manual", "En el chasis de una pickup", "En el refuerzo del umbral"], c:0, e:"El cárter se abolla y pierde aceite." },
        { t:"vf", p:"Después de colocar la torre conviene empujar el carro para comprobar que está firme.", c:true, e:"Si se mueve, hay que recolocarla." },
        { t:"ord", p:"Ordena cómo levantar una esquina con seguridad:", o:["Freno de mano y calzas en la rueda opuesta", "Gato en el punto de apoyo y levantar", "Colocar la torre con el seguro", "Bajar el gato hasta que el peso quede en la torre", "Empujar el carro para comprobar que está firme"], e:"Solo entonces se trabaja debajo.", critica:true },
        { t:"om", p:"¿Para qué sirve dejar la rueda quitada acostada bajo el carro?", o:["Como respaldo adicional si el carro cae", "Para que no se ensucie", "Para inflarla", "Por estética"], c:0, e:"Puede frenar la caída." }
      ]
    },
    {
      id: "17.3", e: true, t: "Herramientas básicas", min: 35,
      d: "Llaves españolas y de estrías, dados y matraca, desarmadores, pinzas; medidas métricas y en pulgadas.",
      preg: "Un tornillo redondeado por usar la llave equivocada puede convertir una tarea de 10 minutos en una de 3 horas. ¿Qué herramienta va con cada tornillo?",
      obj: ["Conocer las herramientas manuales básicas.", "Elegir la herramienta correcta para cada tornillo.", "Usarlas sin dañar las piezas ni lastimarte."],
      txt: `## Llaves
- **Llave española (de boca abierta):** dos bocas abiertas. Práctica en espacios estrechos, pero agarra solo dos caras de la tuerca: puede **redondearla** si está muy apretada.
- **Llave de estrías (de corona):** un anillo cerrado que agarra los seis lados. Mucho más firme: úsala para **aflojar** tornillos apretados.
- **Llave combinada:** una boca abierta y una de estrías del mismo tamaño. La más útil.
- **Llave de tubo para líneas de freno (*flare nut*):** una corona con una ranura para pasar por el tubo; no redondea las tuercas blandas de los frenos.
- **Llave ajustable (perica):** de emergencia; tiende a resbalar y redondear.

## Dados y matraca
- **Matraca (trinquete):** gira el dado en un sentido y regresa libre: rapidísimo.
- **Dados** de **6 puntas** (agarran mejor, para tornillos duros) o de 12 puntas.
- Tamaños de mando: **1/4"** (tornillos pequeños), **3/8"** (lo más usado en carros) y **1/2"** (tuercas de rueda, suspensión).
- **Extensiones** y **junta universal** para llegar a lugares difíciles.
- **Dado de bujías** (con goma interior) y **dados de impacto** (negros) para herramientas de impacto.
- **Maneral** (*breaker bar*): una palanca larga sin trinquete para aflojar tornillos muy duros.

## Medidas
- Los carros modernos usan medidas **métricas** (8, 10, 12, 13, 14, 17, 19 mm…). Las tuercas de rueda suelen ser de **17, 19 o 21 mm**.
- Las pickups y carros clásicos estadounidenses usan **pulgadas** (SAE): 3/8", 7/16", 1/2", 9/16", 3/4"…
- Una llave de una medida que «casi» entra redondea el tornillo: usa la **exacta**.

## Otras herramientas
- **Desarmadores** (destornilladores) planos y de cruz (Phillips) de varios tamaños; y llaves **Torx** (estrella) y **Allen** (hexagonales), muy comunes en carros europeos y en interiores.
- **Pinzas:** de punta, de presión (tipo Vise-Grip), de corte, para abrazaderas de mangueras.
- **Martillo** de goma o de bola, y un **punzón**.
- **Cepillo de alambre**, **lubricante penetrante** (para tornillos oxidados) y **grasa**.
- **Lámpara** de trabajo y un **espejo** con mango.
- **Embudos**, **recipiente para drenar aceite**, **trapos** y **guantes**.

## Usarlas bien
1. **Empuja con la palma abierta o jala hacia ti**, no empujes la llave hacia afuera con los dedos cerrados: si se suelta, te golpeas los nudillos.
2. Para aflojar, usa **estrías o dado de 6 puntas**; la española al final.
3. **Derecha aprieta, izquierda afloja** (vista desde la cabeza del tornillo), salvo roscas inversas, que son raras.
4. Tornillos oxidados: cepilla, aplica **lubricante penetrante**, espera 10–15 minutos, golpea suave el tornillo y vuelve a intentar. A veces ayuda apretar un poquito antes de aflojar.
5. **No alargues** la llave con un tubo si puedes evitarlo: puedes romper el tornillo o la herramienta. Usa el maneral.
6. Al apretar, **no exageres**: usa el torquímetro (lección [17.4](#/leccion/17.4)).`,
      asi: `Revisa la bolsa de herramientas de tu carro (gato, llave de tuercas, a veces un desarmador y un gancho de remolque). Mide con una llave qué tamaño tienen las tuercas de tus ruedas y el tapón de drenaje del aceite (consulta el manual). Anota si tu carro usa medidas métricas o en pulgadas.`,
      ej: `**El tapón redondeado.** Juan quiere cambiar el aceite y afloja el tapón de drenaje con una llave española de 13 mm. El tapón está muy apretado (alguien lo apretó de más) y la llave resbala: redondea las esquinas. Ahora ninguna llave lo agarra. Termina en el taller, que lo saca con un dado extractor y cambia el tapón. Con un **dado de 6 puntas** y una matraca, habría salido a la primera.`,
      prac: { s:"v", t:"Identifica y ordena tus herramientas", tiempo:"20 min", h:"Las herramientas que tengas en casa y las del carro.", pasos:["Reúne todas tus herramientas y sepáralas por tipo (llaves, dados, desarmadores, pinzas).", "Identifica si tus llaves son métricas o en pulgadas.", "Comprueba qué tamaño de dado necesitas para las tuercas de rueda y el tapón de drenaje.", "Haz una lista de lo que te falta para el mantenimiento básico."], obs:"Sabes qué herramientas tienes y cuáles te faltan.", alt:"Haz la lista con la [lección 17.7](#/leccion/17.7)." },
      mitos: ["«Una llave ajustable sirve para todo.» Resbala y redondea los tornillos.", "«Si el tornillo no sale, ponle un tubo a la llave.» Puede romper el tornillo o la herramienta; usa un maneral y lubricante penetrante.", "«Los dados de 12 puntas agarran mejor.» Los de 6 puntas agarran mejor los tornillos duros."],
      taller: `Si redondeas un tornillo o se rompe dentro de una pieza (sobre todo en el bloque o la cabeza), detente y llévalo al taller: hay extractores y técnicas especiales. Forzar más suele empeorar el daño.`,
      res: ["La llave de estrías y el dado de 6 puntas agarran mejor que la española.", "Los carros modernos usan medidas métricas; los clásicos estadounidenses, pulgadas.", "Usa la medida exacta para no redondear el tornillo.", "Jala la llave hacia ti con la palma abierta.", "Para tornillos oxidados: cepillo, lubricante penetrante y paciencia."],
      q: [
        { t:"om", p:"¿Qué llave conviene para aflojar un tornillo muy apretado?", o:["De estrías o dado de 6 puntas", "Española", "Ajustable", "Pinzas"], c:0, e:"Agarran todas las caras." },
        { t:"om", p:"¿Qué medidas usan la mayoría de los carros modernos?", o:["Métricas (mm)", "Solo pulgadas", "No usan tornillos", "Medidas en kg"], c:0, e:"Las pickups y clásicos estadounidenses suelen usar pulgadas." },
        { t:"vf", p:"Es más seguro jalar la llave hacia ti con la palma abierta que empujarla con los dedos cerrados.", c:true, e:"Si se suelta, no te golpeas los nudillos." },
        { t:"om", p:"¿Qué haces con un tornillo oxidado que no afloja?", o:["Cepillarlo, aplicar lubricante penetrante y esperar", "Golpear la llave con un martillo grande", "Ponerle un tubo de 2 metros", "Calentarlo con un encendedor junto al tanque"], c:0, e:"La paciencia evita romperlo." },
        { t:"om", p:"¿Qué tamaño de mando de matraca es el más usado en carros?", o:["3/8 de pulgada", "1 pulgada", "3/4 de pulgada", "1/8 de pulgada"], c:0, e:"Para tuercas de rueda se usa 1/2." }
      ]
    },
    {
      id: "17.4", t: "Torquímetro y apriete correcto", min: 35,
      d: "Por qué importa el par de apriete; apretar las tuercas de rueda en cruz.",
      preg: "Una rueda puede soltarse si las tuercas quedan flojas, y un tornillo puede romperse o deformar un disco si se aprieta de más. ¿Cómo se aprieta «lo justo»?",
      obj: ["Explicar por qué importa el par de apriete.", "Usar un torquímetro correctamente.", "Apretar las tuercas de rueda en cruz."],
      txt: `Un tornillo apretado funciona como un **resorte**: se estira un poquito y esa tensión mantiene unidas las piezas. Si queda **flojo**, las piezas se mueven y se aflojan más con la vibración. Si queda **demasiado apretado**, el tornillo se estira de más (puede romperse), la rosca se daña (sobre todo en aluminio) o las piezas se deforman. El fabricante indica el **par de apriete** correcto, en **N·m** (o lb·ft), para cada tornillo importante (lección [2.4](#/leccion/2.4)).

## Valores típicos (siempre manda el manual)
| Tornillo | Par aproximado |
|---|---|
| Tuercas de rueda de carro | 100–140 N·m |
| Tuercas de rueda de pickup | 140–200 N·m |
| Tapón de drenaje del aceite | 25–45 N·m |
| Bujías (cabeza de aluminio) | 18–30 N·m |
| Tornillos del caliper | 25–120 N·m (según cuál) |

## El torquímetro
Es una llave que **mide** o **limita** el par aplicado.
- **De clic (el más común):** ajustas el valor girando el mango; al alcanzarlo, hace **clic** y cede un poco. **Detente** en el primer clic.
- **De carátula o de aguja:** una aguja indica el par.
- **Digital:** pantalla y aviso sonoro.

### Cómo usar uno de clic
1. Ajusta el valor y, si tiene seguro, bloquéalo.
2. Primero aprieta el tornillo **a mano** o con la matraca hasta que asiente, sin apretar de más.
3. Toma el torquímetro **por el mango** (no por el cuerpo) y jala de forma **suave y continua**, perpendicular a la llave.
4. Al oír el clic, **detente**. No sigas apretando ni des «otro clic más».
5. Al terminar, **regresa el ajuste al mínimo** de la escala para que el resorte no pierda calibración.
6. No uses el torquímetro para **aflojar** tornillos: se descalibra.

## Las tuercas de rueda: en cruz
Si aprietas las tuercas de una rueda una tras otra en círculo, el rin puede quedar **ladeado** y mal asentado, se deforma el disco y la rueda puede **aflojarse**. Siempre en **cruz** (o en estrella):
- **4 tuercas:** 1 → 3 → 2 → 4 (alternando opuestas).
- **5 tuercas:** como una estrella: 1 → 3 → 5 → 2 → 4.
- **6 tuercas:** 1 → 4 → 2 → 5 → 3 → 6.

Y en **dos pasadas**: primero todas a mano o a la mitad del par, y después todas al par final en el mismo orden. **Revisa el apriete** después de 50–100 km si cambiaste la rueda o montaste rines nuevos.

## La pistola de impacto
Las pistolas neumáticas o eléctricas del taller aprietan rapidísimo, pero sin control pueden pasar de 300 N·m: deforman discos, estiran birlos y hacen imposible aflojar la tuerca en la carretera con la llave del carro. Lo correcto es acercar con la pistola y **apretar al final con torquímetro**. Pídelo así en el taller.`,
      asi: `Busca en el manual el **par de apriete de las tuercas de rueda** de tu carro. Cuenta cuántas tuercas tiene cada rueda y dibuja el orden en cruz. Si la próxima vez que cambies llantas ves que usan solo la pistola de impacto, pide que den el apriete final con torquímetro.`,
      ej: `**La rueda que se aflojó.** Después de cambiar una llanta ponchada, Tomás aprieta las tuercas en círculo y «a ojo». A los 30 km nota una vibración y un golpeteo: dos tuercas se aflojaron porque el rin no asentó parejo. Se detiene, las aprieta en cruz y llega al taller, donde las aprietan con torquímetro a 110 N·m. Si hubiera seguido, la rueda podría haberse salido.`,
      prac: { s:"v", t:"Aprende el orden en cruz y el par de tu carro", tiempo:"10 min", h:"Manual, papel.", pasos:["Busca el par de apriete de las tuercas de rueda en el manual.", "Dibuja el orden en cruz para el número de tuercas de tu carro.", "Si tienes torquímetro, ajústalo al valor del manual y practica el clic en una tuerca que ya esté apretada (sin pasar del valor).", "Regresa el torquímetro al mínimo al guardarlo."], obs:"Sabes el par y el orden de apriete de tus ruedas.", alt:"Dibuja el orden para 4, 5 y 6 tuercas." },
      mitos: ["«Más apretado es más seguro.» Un exceso de par estira los birlos y deforma los discos.", "«El torquímetro sirve para aflojar.» Se descalibra: para aflojar usa una matraca o un maneral.", "«Se aprietan las tuercas en círculo.» Siempre en cruz o en estrella."],
      taller: `Si un birlo de rueda está estirado, roto o con la rosca dañada, cámbialo antes de manejar. Revisa el apriete de las ruedas 50–100 km después de un cambio de llantas.`,
      res: ["El par de apriete correcto evita que los tornillos se aflojen o se rompan.", "Las tuercas de rueda de carro suelen ir a 100–140 N·m.", "Detente en el primer clic del torquímetro y guárdalo en el mínimo.", "Aprieta las tuercas de rueda en cruz y en dos pasadas.", "Pide el apriete final con torquímetro, no solo con pistola de impacto."],
      q: [
        { t:"om", p:"¿En qué orden se aprietan las tuercas de una rueda?", o:["En cruz o en estrella", "En círculo", "Al azar", "Solo la de arriba"], c:0, e:"Así el rin asienta parejo." },
        { t:"om", p:"¿Qué haces al oír el clic del torquímetro?", o:["Detenerte", "Dar otro clic para asegurar", "Seguir hasta que no gire", "Aflojar"], c:0, e:"El clic indica que llegaste al par." },
        { t:"vf", p:"El torquímetro se debe guardar en el valor mínimo de su escala.", c:true, e:"Así el resorte conserva su calibración." },
        { t:"ord", p:"Orden en cruz para 4 tuercas numeradas en el sentido del reloj:", o:["1", "3", "2", "4"], e:"Siempre alternando tuercas opuestas." },
        { t:"om", p:"¿Qué problema causa apretar las tuercas de rueda solo con una pistola de impacto sin control?", o:["Estirar los birlos, deformar discos y no poder aflojarlas en carretera", "Ninguno", "Que se infle la llanta", "Que se apague el motor"], c:0, e:"El apriete final debe hacerse con torquímetro." }
      ]
    },
    {
      id: "17.5", t: "Herramientas de diagnóstico", min: 30,
      d: "Multímetro, escáner OBD-II, probador de batería, manómetro de llantas, lámpara.",
      preg: "Con unas pocas herramientas baratas puedes saber más de tu carro que muchos conductores con años al volante. ¿Cuáles son?",
      obj: ["Conocer las herramientas de diagnóstico básicas.", "Saber qué mide cada una.", "Elegir las que convienen según tu nivel."],
      txt: `Antes de reparar hay que **diagnosticar**. Estas herramientas te dan datos en lugar de suposiciones.

## Las básicas (cualquier dueño)
| Herramienta | Qué te dice | Lección |
|---|---|---|
| **Manómetro de llantas** | La presión exacta de cada llanta | [13.3](#/leccion/13.3) |
| **Medidor de profundidad de banda** | Cuánto le queda a cada llanta | [13.5](#/leccion/13.5) |
| **Lámpara** de trabajo (mejor LED y de cabeza) | Ver fugas, desgaste y piezas en lugares oscuros | — |
| **Multímetro digital** | Voltaje de la batería, del alternador, fusibles y continuidad | [14.6](#/leccion/14.6) |
| **Escáner OBD-II** básico o adaptador para el teléfono | Códigos de falla, datos en vivo, monitores | [6.7](#/leccion/6.7) |

## Intermedias (aficionado)
- **Probador de batería** (de carga o de conductancia): estima la salud real de la batería y su CCA, no solo el voltaje.
- **Probador de líquido de frenos:** mide la humedad del líquido.
- **Densímetro o refractómetro** para refrigerante: indica la protección contra congelación.
- **Estetoscopio mecánico:** localiza ruidos (baleros, inyectores, poleas) apoyando la punta en la pieza (con mucho cuidado con las piezas que giran).
- **Probador de chispa** y **lámpara de pruebas** de 12 V.
- **Espejo y cámara de inspección** (boroscopio) para ver dentro de huecos o incluso de los cilindros por el orificio de la bujía.

## De taller (profesional)
- **Escáner profesional:** lee todos los módulos, activa actuadores, programa piezas y calibra.
- **Medidor de compresión** y de **fugas de cilindros**.
- **Manómetro de presión de combustible** y de **aceite**.
- **Máquina de humo** para encontrar tomas de aire falsas y fugas del EVAP.
- **Analizador de gases** del escape.
- **Osciloscopio** para ver las señales de sensores y redes.
- **Equipo de alineación**, **balanceadora** y **equipo de A/C**.

## Cómo usarlas con criterio
1. **Primero los sentidos:** mira, escucha, huele, siente (lección [19.1](#/leccion/19.1)).
2. **Después los datos:** códigos, voltajes, presiones.
3. **Confirma antes de cambiar piezas:** un código o una lectura dicen dónde mirar, no qué comprar.
4. **Anota** los valores normales de tu carro cuando funciona bien: te servirán para comparar.

Con un manómetro, un multímetro, un escáner básico y una buena lámpara (todo por un precio parecido al de un servicio pequeño) puedes detectar la mayoría de los problemas comunes a tiempo.`,
      asi: `Haz un inventario: ¿tienes manómetro de llantas? ¿multímetro? ¿escáner o adaptador OBD-II? Si tienes escáner, conéctalo y guarda una captura de los datos en vivo de tu carro con el motor caliente (temperatura, rpm, ajustes de combustible): esos son tus valores normales.`,
      ej: `**El escáner que ahorró una visita.** Se enciende el Check Engine en el carro de Paula. Con su adaptador de 15 dólares y el teléfono lee [P0455](#/obd/P0455) (fuga grande del EVAP): el tapón de gasolina estaba suelto desde la última carga. Lo aprieta, borra el código y no vuelve. Sin escáner, habría ido al taller sin saber si era grave.`,
      prac: { s:"v", t:"Arma tu kit de diagnóstico", tiempo:"15 min", h:"Las herramientas que tengas.", pasos:["Haz una lista de las herramientas de diagnóstico que tienes.", "Marca cuáles de las básicas te faltan.", "Si tienes escáner, guarda los datos en vivo de tu carro como valores normales.", "Si tienes multímetro, mide la batería y anótalo en [Mi garaje](#/garaje)."], obs:"Tienes al menos el manómetro y sabes qué herramienta comprar primero.", alt:"Ordena las herramientas básicas de la más útil a la menos útil para tu caso." },
      mitos: ["«Un escáner te dice qué pieza cambiar.» Te dice dónde mirar; hay que confirmar.", "«Las herramientas de diagnóstico son solo para mecánicos.» Las básicas son baratas y fáciles de usar.", "«El voltaje basta para saber si la batería está bien.» Un probador de carga dice mucho más."],
      taller: `Las pruebas de compresión, presión de combustible, humo, gases y alineación requieren equipo de taller. Pide los valores medidos por escrito: son tu historial.`,
      res: ["Manómetro, medidor de banda, lámpara, multímetro y escáner son el kit básico.", "Probador de batería, de líquido de frenos y estetoscopio son útiles para aficionados.", "El equipo de taller incluye compresión, humo, gases, osciloscopio y alineación.", "Primero los sentidos, luego los datos, y confirmar antes de cambiar piezas.", "Anota los valores normales de tu carro para comparar."],
      q: [
        { t:"om", p:"¿Qué herramienta lee los códigos de falla de la computadora?", o:["El escáner OBD-II", "El torquímetro", "El manómetro", "El gato"], c:0, e:"Se conecta bajo el tablero." },
        { t:"om", p:"¿Qué mide un probador de líquido de frenos?", o:["La humedad del líquido", "La presión de las llantas", "El voltaje", "El aceite"], c:0, e:"Indica si toca cambiarlo." },
        { t:"vf", p:"Un código OBD-II indica dónde mirar, pero hay que confirmar antes de cambiar piezas.", c:true, e:"Evita cambiar piezas a ciegas." },
        { t:"om", p:"¿Qué herramienta encuentra tomas de aire falsas y fugas del EVAP en el taller?", o:["La máquina de humo", "La balanceadora", "El torquímetro", "El densímetro"], c:0, e:"Introduce humo y se ve por dónde sale." },
        { t:"om", p:"¿Por qué conviene anotar los valores normales de tu carro?", o:["Para comparar cuando algo falle", "Por obligación legal", "Para venderlo más caro", "No sirve"], c:0, e:"Un cambio respecto a lo normal ayuda a diagnosticar." }
      ]
    },
    {
      id: "17.6", t: "Fluidos peligrosos y residuos", min: 30,
      d: "Aceite usado, refrigerante, líquido de frenos y baterías: cómo guardarlos y dónde entregarlos.",
      preg: "Un solo litro de aceite usado puede contaminar hasta un millón de litros de agua. ¿Qué haces con el aceite que sacas de tu carro?",
      obj: ["Reconocer los riesgos de los fluidos del carro.", "Guardar y manipular los residuos con seguridad.", "Entregar cada residuo en el lugar correcto."],
      txt: `El mantenimiento genera residuos **tóxicos** para las personas, los animales y el ambiente. Manejarlos bien es parte del trabajo.

## Los fluidos y sus riesgos
| Fluido | Riesgo | Cómo manejarlo |
|---|---|---|
| **Aceite de motor usado** | Contiene metales y sustancias cancerígenas; contamina muchísima agua | Guantes; en recipiente cerrado; **centro de acopio** o taller |
| **Filtros de aceite** | Conservan aceite | Escúrrelos 12–24 h boca abajo y entrégalos con el aceite |
| **Refrigerante** | **Muy tóxico** y de **sabor dulce**: atrae a niños y animales | Recipiente cerrado y etiquetado; limpiar derrames de inmediato |
| **Líquido de frenos** | Tóxico, corrosivo para la pintura, absorbe humedad | Guantes y lentes; recipiente cerrado |
| **Gasolina y diésel** | **Inflamables**, vapores tóxicos | Solo en recipientes aprobados para combustible, al aire libre, lejos de llamas |
| **ATF y aceites de caja** | Como el aceite de motor | Igual que el aceite |
| **Ácido de batería** | Quemaduras en piel y ojos | Lentes y guantes; neutralizar derrames con bicarbonato |
| **Baterías** | Plomo y ácido | Se **reciclan** casi al 100 %: entrégalas al comprar la nueva |
| **Llantas** | Acumulan agua y mosquitos, arden con humo tóxico | Déjalas en la llantera o en centros de reciclaje |
| **Gas del A/C** | Daña la atmósfera; quemaduras por frío | Solo taller con equipo de recuperación 🔴 |
| **Polvo de frenos** | Partículas finas dañinas | Limpiador de frenos, mascarilla, nunca soplar |

## Reglas de oro
1. **Nunca** tires aceite, refrigerante ni ningún fluido al **drenaje**, a la tierra, al pasto o a la basura.
2. **No mezcles** residuos: el aceite mezclado con refrigerante o gasolina ya no se puede reciclar fácilmente.
3. Usa **recipientes cerrados y etiquetados**, nunca botellas de refresco o de agua (alguien podría beberlas).
4. Guárdalos lejos de niños, mascotas, calor y llamas.
5. Ten a mano **arena, aserrín o material absorbente** para derrames, y un recipiente para los trapos sucios.

## Dónde entregarlos
- Muchas **refaccionarias** y **talleres** reciben aceite usado y filtros.
- Las tiendas que venden **baterías** reciben la vieja (a veces te descuentan algo).
- Las **llanteras** reciben llantas usadas al comprar nuevas.
- Muchas ciudades tienen **centros de acopio** de residuos peligrosos o jornadas de recolección. Pregunta en tu municipio.

## Si hay un accidente
- **Salpicadura en los ojos:** lava con agua limpia durante 15 minutos y busca atención médica.
- **En la piel:** lava con agua y jabón; quítate la ropa contaminada.
- **Ingestión** (sobre todo refrigerante): llama de inmediato a emergencias o a un centro de toxicología. No provoques el vómito salvo que te lo indiquen.
- **Derrame grande de combustible:** aleja a las personas, nada de chispas, absorbe con arena y ventila.`,
      asi: `Busca en tu ciudad dónde reciben aceite usado, baterías y llantas: pregunta en la refaccionaria o la llantera más cercana. Prepara un recipiente cerrado y etiquetado para el próximo cambio de aceite y una caja con arena o aserrín para derrames.`,
      ej: `**La botella equivocada.** Después de cambiar el refrigerante, Daniel guarda el sobrante en una botella de refresco sin etiqueta y la deja en el garaje. Su hijo pequeño, con sed, la encuentra y le da un trago porque «sabía dulce». Por suerte su madre lo ve y llaman de inmediato a toxicología: el niño recibe tratamiento a tiempo. Un recipiente original, cerrado y fuera del alcance de los niños habría evitado el susto.`,
      prac: { s:"v", t:"Prepara tu plan de residuos", tiempo:"15 min", h:"Teléfono o internet, recipientes con tapa, etiquetas.", pasos:["Investiga dónde entregar aceite usado, filtros, baterías y llantas en tu ciudad.", "Prepara un recipiente cerrado y etiquetado para el aceite usado.", "Prepara material absorbente para derrames.", "Anota los lugares en tu bitácora de [Mi garaje](#/garaje)."], obs:"Sabes dónde entregar cada residuo y tienes lo necesario para guardarlos.", alt:"Haz la tabla de residuos de tu colonia o ciudad." },
      mitos: ["«Un poco de aceite en la tierra no hace daño.» Contamina el suelo y el agua durante años.", "«El refrigerante es solo agua con color.» Es muy tóxico y sabe dulce.", "«Se puede guardar el aceite en botellas de refresco.» Alguien podría beberlo: usa recipientes etiquetados."],
      taller: `Si no tienes dónde entregar los residuos, deja el cambio de aceite y de líquidos al taller: está obligado a manejarlos correctamente. El gas del aire acondicionado siempre debe recuperarlo un taller certificado.`,
      res: ["Aceite, refrigerante, líquido de frenos y combustible son tóxicos o inflamables.", "Nunca los tires al drenaje, la tierra o la basura.", "Usa recipientes cerrados y etiquetados, nunca botellas de bebidas.", "Entrega aceite, filtros, baterías y llantas en centros de acopio o comercios.", "Ante una ingestión de refrigerante, llama de inmediato a emergencias."],
      q: [
        { t:"om", p:"¿Dónde debe ir el aceite usado?", o:["A un centro de acopio o un taller que lo reciba", "Al drenaje", "A la tierra del jardín", "A la basura"], c:0, e:"Se recicla o se trata." },
        { t:"om", p:"¿Por qué el refrigerante es tan peligroso para niños y mascotas?", o:["Porque es tóxico y tiene sabor dulce", "Porque es inflamable", "Porque es radiactivo", "No es peligroso"], c:0, e:"Guárdalo cerrado y fuera de su alcance.", critica:true },
        { t:"vf", p:"Las baterías de plomo-ácido se reciclan casi en su totalidad.", c:true, e:"Entrégala al comprar la nueva." },
        { t:"om", p:"¿Qué no debes hacer con los residuos?", o:["Mezclarlos", "Etiquetarlos", "Guardarlos cerrados", "Entregarlos en un centro de acopio"], c:0, e:"Mezclados ya no se reciclan fácilmente." },
        { t:"om", p:"Te salpica líquido de frenos en un ojo. ¿Qué haces?", o:["Lavar con agua limpia 15 minutos y buscar atención médica", "Frotarlo", "Nada", "Ponerle aceite"], c:0, e:"Es corrosivo." }
      ]
    },
    {
      id: "17.7", t: "Arma tu kit según tu presupuesto", min: 25,
      d: "Kit básico, intermedio y avanzado con costos editables.",
      preg: "No necesitas un taller completo para empezar. ¿Qué compras primero si solo puedes gastar poco?",
      obj: ["Elegir las herramientas por prioridad.", "Armar un kit básico, intermedio y avanzado.", "Comprar con criterio de calidad."],
      txt: `Compra las herramientas **a medida que las necesites** para tareas concretas. Es mejor pocas herramientas buenas que muchas malas.

## Kit 1: básico (para todo dueño)
Para revisar el carro y resolver emergencias.
- Manómetro de llantas.
- Lámpara LED (de cabeza ideal).
- Guantes de nitrilo y de trabajo, lentes de seguridad.
- Cables para pasar corriente de buen calibre o un **arrancador portátil**.
- Juego pequeño de desarmadores (plano, cruz) y pinzas.
- Fusibles de repuesto del tipo de tu carro.
- Trapos, embudo, líquido limpiaparabrisas.
- Medidor de profundidad de banda (o la moneda medida).
- Triángulos, chaleco reflejante y extintor (kit de emergencia, lección [20.1](#/leccion/20.1)).

## Kit 2: intermedio (mantenimiento básico)
Para cambiar aceite, filtros, llantas, bujías y focos (lecciones [18.4](#/leccion/18.4) a [18.9](#/leccion/18.9)).
- Juego de **dados** (de 3/8" con matraca, extensiones y dado de bujías), métrico (y en pulgadas si tienes un clásico).
- Juego de **llaves combinadas**.
- Llave para **filtro de aceite** y recipiente de drenaje.
- **Gato de patín** y dos **torres** (o un par de rampas).
- **Calzas**.
- **Torquímetro** de clic (el rango de 20–200 N·m cubre ruedas, bujías y tapón).
- **Multímetro** digital.
- **Escáner OBD-II** o adaptador para el teléfono.
- Llaves Torx y Allen si tu carro las usa.
- Cepillo de alambre, lubricante penetrante, grasa dieléctrica.

## Kit 3: avanzado (aficionado)
Para frenos, suspensión ligera y proyectos (lecciones de los módulos 11, 12 y 23).
- Dados de 1/2" y **maneral**.
- Llave de tubo para líneas de freno.
- Compresor de pistones de caliper.
- Probador de batería y de líquido de frenos.
- Estetoscopio mecánico, espejo y cámara de inspección.
- Pinzas de presión y para abrazaderas.
- Compresor de aire pequeño (para inflar y limpiar).
- Banco de trabajo y una buena caja de herramientas.

## Consejos de compra
- **Calidad:** en dados, llaves y torres, la calidad importa (seguridad y durabilidad). En organizadores o trapos, no tanto.
- **Garantía:** muchas marcas buenas tienen garantía de por vida en herramientas manuales.
- Revisa la **capacidad** de gatos y torres (mayor que el peso del carro).
- Compra **juegos** cuando salgan más baratos que piezas sueltas, pero solo si usarás la mayoría.
- Una herramienta de **préstamo** o de **renta** (algunas refaccionarias rentan herramientas especiales) puede ser mejor que comprar una que usarás una vez.

## ¿Cuánto cuesta? ¿Vale la pena?
Haz tu propio cálculo con los precios de tu país: suma el costo del **kit 2** y compáralo con lo que cobra un taller por **dos o tres cambios de aceite** y una **revisión de llantas**. Muchas veces el kit se paga en uno o dos años, y además aprendes a conocer tu carro.`,
      asi: `Revisa qué herramientas ya tienes en casa (de la lección [17.3](#/leccion/17.3)) y marca en las listas de esta lección cuáles te faltan para el kit 1 y para el kit 2. Pon precios de tu país junto a cada una.`,
      ej: `**Un presupuesto realista.** Marta quiere hacer ella misma los cambios de aceite de su carro. El taller cobra la mano de obra de cada cambio, y ella hace tres al año. Arma el kit 2 parcial: dados y matraca, llave de filtro, recipiente, rampas, guantes y lentes. Con la mano de obra que se ahorra, el kit se paga en algo más de un año, y además revisa ella misma frenos, llantas y fugas en cada cambio.`,
      prac: { s:"v", t:"Haz la lista y el presupuesto de tu kit", tiempo:"20 min", h:"Las listas de la lección, precios de tu país.", pasos:["Marca lo que ya tienes del kit 1 y del kit 2.", "Pon precio a lo que te falta.", "Calcula cuánto cobra un taller por las tareas que harías tú en un año.", "Decide qué comprar primero según las tareas que harás."], obs:"Tienes un presupuesto y un orden de compra.", alt:"Haz el presupuesto para un estudiante con muy poco dinero." },
      mitos: ["«Hay que comprar todas las herramientas de una vez.» Mejor a medida que las necesites.", "«Las herramientas baratas sirven igual.» En dados, llaves, gatos y torres, la calidad es seguridad.", "«Hacer tu propio mantenimiento no ahorra.» Las tareas básicas pagan las herramientas en poco tiempo."],
      taller: `Para tareas que harás una sola vez y requieren herramientas especiales (compresor de resortes, extractor de rótulas, escáner profesional), es mejor pagar al taller o rentar la herramienta.`,
      res: ["Kit 1: revisión y emergencias.", "Kit 2: aceite, filtros, llantas, bujías y focos, con gato, torres y torquímetro.", "Kit 3: frenos, suspensión ligera y proyectos.", "Calidad donde importa la seguridad: dados, llaves, gatos y torres.", "Compra a medida que lo necesites o renta herramientas especiales."],
      q: [
        { t:"om", p:"¿Qué herramienta del kit básico te sirve más en una emergencia de batería?", o:["Cables para pasar corriente o un arrancador portátil", "Un torquímetro", "Una cámara de inspección", "Un compresor de resortes"], c:0, e:"Resuelve una de las averías más comunes." },
        { t:"om", p:"¿Qué debe incluir el kit para trabajar bajo el carro?", o:["Gato de patín y torres o rampas", "Solo el gato de tijera", "Ladrillos", "Una cuerda"], c:0, e:"Las torres sostienen el carro.", critica:true },
        { t:"vf", p:"Conviene comprar todas las herramientas de golpe aunque no las vayas a usar.", c:false, e:"Mejor a medida que las necesites." },
        { t:"om", p:"¿En qué herramientas la calidad es más importante?", o:["Dados, llaves, gatos y torres", "Trapos", "Organizadores", "Etiquetas"], c:0, e:"Son seguridad y durabilidad." },
        { t:"om", p:"¿Qué rango de torquímetro cubre ruedas, bujías y tapón de drenaje?", o:["Unos 20–200 N·m", "1–5 N·m", "500–1000 N·m", "No hace falta torquímetro"], c:0, e:"Es el más útil para empezar." }
      ]
    }
  ]
});
