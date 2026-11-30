// M9. Transmisión manual y embrague
registrarModulo({
  id: "m9", n: 9, nivel: 3, t: "Transmisión manual y embrague", quizMin: 25, quizN: 15, gen: ["marcha"],
  obj: "Explicar el embrague y la caja manual por dentro, calcular las relaciones y manejar estándar cuidando la transmisión.",
  acts: ["Identificar el punto de fricción en un carro estándar estacionado en piso plano (lección 9.6).", "Revisar el nivel del líquido de embrague si es hidráulico (lección 9.3).", "Calcular las velocidades de tu carro en cada marcha con la [calculadora C4](#/calculadora/C4).", "Practicar cambios en la simulación [S9](#/simulacion/S9)."],
  sims: ["S9"], calcs: ["C4"],
  eval: "Quiz de módulo de 15 preguntas (25 min), con un cálculo de velocidad por marcha con valores aleatorios. Se aprueba con el 70 %.",
  extra: [
    { t:"sen", p:"Señala el disco de embrague.", dia:"embrague", c:"disco", cn:"el disco", e:"El disco va entre el volante motor y el plato de presión.", lec:"9.2" },
    { t:"sen", p:"Señala el collarín (balero de empuje).", dia:"embrague", c:"collarin", cn:"el collarín", e:"Empuja los resortes del plato al pisar el pedal.", lec:"9.2" }
  ],
  lecciones: [
    {
      id: "9.1", e: true, t: "Por qué un carro necesita transmisión", min: 35,
      d: "Rango útil de rpm contra rango de velocidades; multiplicación de par; reversa.",
      preg: "Un motor gira entre 800 y 6500 rpm, pero las ruedas necesitan girar desde 0 hasta unas 1500 rpm. ¿Cómo se conectan dos cosas tan distintas?",
      obj: ["Explicar por qué el motor no puede conectarse directo a las ruedas.", "Describir las tres funciones de la transmisión.", "Distinguir los tipos de transmisión."],
      txt: `Un motor de combustión tiene tres limitaciones:
1. **No puede girar a 0 rpm** con carga: por debajo del ralentí se apaga. Pero el carro necesita estar detenido con el motor encendido.
2. Tiene un **rango útil estrecho** de rpm (más o menos de 1500 a 6000 en gasolina) en el que da buen par.
3. Su par es **limitado**: para arrancar cuesta arriba con carga hace falta muchísima más fuerza en las ruedas de la que da el motor directamente.

Las ruedas, en cambio, necesitan ir desde **0** hasta unas **1200–1500 rpm** (a 150–180 km/h con una llanta normal) y, al arrancar, mucho **par**.

## Las tres funciones de la transmisión
1. **Desconectar** el motor de las ruedas: con el **embrague** (manual) o el **convertidor de par** (automática), para poder estar detenido, arrancar suavemente y cambiar de marcha.
2. **Cambiar la relación** entre las vueltas del motor y las de las ruedas: marchas cortas (mucho par, poca velocidad) para arrancar y subir; marchas largas (poco par, mucha velocidad) para la carretera con el motor a pocas vueltas.
3. **Invertir el giro**: la **reversa**.

Además, el **diferencial** (lección [10.7](#/leccion/10.7)) da una reducción final fija y reparte el giro entre las dos ruedas.

## Un ejemplo con números
Un motor da 150 N·m. Si lo conectaras directo a ruedas de 0,32 m de radio, la fuerza de empuje sería 150 / 0,32 ≈ 470 N: apenas para mover un carro en plano y nunca cuesta arriba. Con una primera de 3,6 y un diferencial de 4,1 (14,8 en total), el par en las ruedas es de unos **2000 N·m** y el empuje de unos **6200 N**: suficiente para subir una pendiente fuerte.

## Tipos de transmisión
| Tipo | Cómo se cambia | Lección |
|---|---|---|
| **Manual (estándar)** | Tú con el pedal de embrague y la palanca | [9.4](#/leccion/9.4) |
| **Automática con convertidor** | Sola, con engranes planetarios | [10.1](#/leccion/10.1)–[10.3](#/leccion/10.3) |
| **CVT** | Sola, sin marchas fijas, con poleas | [10.4](#/leccion/10.4) |
| **Doble embrague (DCT)** | Sola, con dos embragues | [10.5](#/leccion/10.5) |
| **Manual automatizada** | Una manual con actuadores | [10.5](#/leccion/10.5) |
| **Una sola relación** | Los carros eléctricos | [16.2](#/leccion/16.2) |

> **Idea clave:** la transmisión adapta lo que el motor puede dar (pocas rpm útiles, par limitado) a lo que las ruedas necesitan (de 0 a mucha velocidad, con mucho par al arrancar).`,
      asi: `Fíjate en el tacómetro al acelerar suave de 0 a 100 km/h en un carro estándar: el motor sube a unas 2500–3000 rpm, cambias, baja a 1500–2000, vuelve a subir… Las rpm van y vienen dentro de un rango estrecho mientras la velocidad sube sin parar. En una automática verás lo mismo, sin que tú hagas nada.`,
      ej: `**¿Por qué tantas marchas?** Con solo dos marchas (una muy corta para arrancar y una muy larga para carretera), entre ellas el motor tendría que pasar de 6500 a 1500 rpm de golpe: fuera de su zona útil, sin fuerza. Con cinco o seis marchas, cada cambio baja las rpm solo un 25–35 %, y el motor siempre está en su zona de buen par. Por eso las automáticas modernas tienen 8, 9 o 10 marchas: el motor va siempre en su punto más eficiente.`,
      prac: { s:"v", t:"Observa la relación entre rpm y velocidad", tiempo:"15 min", h:"Tu carro (como pasajero o conductor en un lugar seguro) o la calculadora C4.", seg:"Si manejas, hazlo con calma y sin distraerte; mejor que otra persona anote.", pasos:["Como pasajero, anota a qué rpm va el motor a 50, 80 y 100 km/h en la marcha más alta.", "Anota en qué rpm cambia la marcha una automática al acelerar suave.", "Calcula con la [calculadora C4](#/calculadora/C4) la velocidad en cada marcha a 3000 rpm.", "Compara tus anotaciones con el cálculo."], obs:"Ves que el motor se mantiene en un rango de rpm estrecho mientras la velocidad cambia mucho.", calc:"C4" },
      mitos: ["«La transmisión da potencia.» Cambia el par y la velocidad; la potencia viene del motor y la transmisión pierde un poco.", "«Más marchas es solo moda.» Permiten que el motor trabaje más cerca de su punto eficiente.", "«Los eléctricos no tienen transmisión.» Tienen una reducción de una sola relación y un diferencial."],
      taller: `Cualquier ruido nuevo que cambie con la marcha engranada, dificultad para meter cambios o un carro que «patina» (el motor sube de rpm pero el carro no acelera) indica un problema en el tren motriz: revísalo pronto.`,
      res: ["El motor no puede girar a 0 rpm y tiene un rango útil estrecho.", "La transmisión desconecta, cambia la relación e invierte el giro.", "Las marchas cortas multiplican el par; las largas permiten velocidad con pocas rpm.", "Existen manuales, automáticas, CVT y doble embrague.", "Más marchas mantienen el motor en su zona eficiente."],
      q: [
        { t:"om", p:"¿Cuál NO es una función de la transmisión?", o:["Enfriar el motor", "Desconectar el motor de las ruedas", "Cambiar la relación de giro", "Dar reversa"], c:0, e:"Enfriar es trabajo del sistema de refrigeración." },
        { t:"om", p:"¿Por qué no se conecta el motor directamente a las ruedas?", o:["Porque no puede girar a 0 rpm y su par es insuficiente para arrancar", "Porque es ilegal", "Porque gira al revés", "Porque se mojaría"], c:0, e:"La transmisión adapta rpm y par." },
        { t:"vf", p:"Una marcha corta da más par en las ruedas que una larga.", c:true, e:"Tiene una relación mayor." },
        { t:"om", p:"¿Qué tipo de transmisión usan normalmente los carros eléctricos?", o:["Una sola relación", "Manual de 6 marchas", "CVT", "Doble embrague"], c:0, e:"El motor eléctrico tiene par desde 0 rpm y gira muy alto." },
        { t:"num", p:"Primera de 3,6 y diferencial de 4,1. ¿Cuál es la reducción total (x : 1)?", r:14.76, tol:0.01, e:"3,6 × 4,1 = 14,76 : 1." }
      ]
    },
    {
      id: "9.2", e: true, t: "El embrague (clutch)", min: 40,
      d: "Volante, disco, plato de presión, collarín; cómo une y separa el motor de la caja.",
      preg: "Al soltar el pedal del clutch muy rápido el carro se apaga o da un tirón; muy despacio, huele a quemado. ¿Qué pasa ahí abajo?",
      obj: ["Identificar las partes del embrague.", "Explicar cómo transmite el giro por fricción.", "Entender qué es el punto de fricción."],
      txt: `El **embrague** (clutch) conecta y desconecta el motor de la caja de cambios usando **fricción**, como cuando aprietas dos discos uno contra otro.

{{dia:embrague|Partes de un embrague de disco seco.}}

## Las partes
- **Volante motor:** el disco pesado atornillado al cigüeñal; gira siempre con el motor. Su cara es lisa y es una de las superficies de fricción.
- **Disco de embrague:** un disco con **material de fricción** (parecido al de las pastillas de freno) en ambas caras, montado sobre la **flecha de entrada** de la caja mediante unas estrías: puede deslizarse a lo largo de ella, pero gira con ella. Tiene **resortes** amortiguadores para suavizar el acople.
- **Plato de presión (prensa):** atornillado al volante, con un **diafragma** (un gran resorte en forma de plato) que **aprieta el disco contra el volante**.
- **Collarín (balero de empuje):** al pisar el pedal, empuja el centro del diafragma; el diafragma se dobla y **deja de apretar** el disco.
- **Horquilla y mando:** transmiten el movimiento del pedal al collarín (lección [9.3](#/leccion/9.3)).

## Cómo funciona
- **Pedal suelto:** el diafragma aprieta el disco entre el plato y el volante. Todo gira junto: el motor está **conectado** a la caja.
- **Pedal pisado a fondo:** el collarín empuja el diafragma, el disco queda libre y la caja **se desconecta** del motor. Puedes cambiar de marcha o detenerte sin apagar el motor.
- **Punto de fricción (punto de embrague):** a medio recorrido, el disco toca y **patina** contra el volante: transmite parte del par. Es lo que permite **arrancar suavemente** desde parado: el embrague patina a propósito mientras el carro gana velocidad hasta que el disco y el volante giran a la misma velocidad.

## Por qué se gasta
Cada vez que el embrague patina, el material de fricción se desgasta y se calienta. Un embrague dura normalmente **80 000–150 000 km**, pero puede durar mucho menos si:
- Se arranca con muchas rpm o se patina mucho (pendientes, tráfico).
- Se maneja con el pie **descansando en el pedal** (el collarín trabaja y el disco puede patinar).
- Se arrastran remolques pesados o se usa el carro con mucha carga.
- Se mantiene el carro detenido en una pendiente con el embrague en vez de con el freno.

El olor a quemado (como a pastilla de freno caliente) después de una subida difícil es el embrague sobrecalentado.`,
      asi: `En un carro estándar, el embrague está **entre el motor y la caja**, dentro de una campana metálica: no se ve sin desmontar la caja. Lo que sí puedes observar: el recorrido del pedal (dónde empieza a «agarrar») y, si el mando es hidráulico, el depósito del líquido (lección [9.3](#/leccion/9.3)).`,
      ej: `**¿Embrague que patina?** El carro de Rodrigo, con 130 000 km, en una subida en cuarta: pisa el acelerador, las rpm suben de 2500 a 4000, pero la velocidad casi no cambia, y huele a quemado. Es el síntoma clásico de un **embrague que patina**: el disco gastado ya no tiene fuerza para transmitir el par. Prueba: en una calle plana, a unos 50 km/h en cuarta, acelera a fondo; si las rpm suben sin que el carro acelere al mismo ritmo, el embrague está al final de su vida.`,
      prac: { s:"v", t:"Explora el embrague en la simulación", tiempo:"15 min", h:"La simulación S9.", pasos:["En la simulación [S9](#/simulacion/S9), con el pedal pisado (valor bajo), mete primera.", "Suelta el pedal despacio y observa el punto de fricción y la velocidad.", "Prueba a meter una marcha sin pisar el embrague y lee el mensaje.", "Explica con tus palabras qué hace el diafragma cuando pisas el pedal."], obs:"Entiendes qué pasa en cada posición del pedal.", sim:"S9" },
      mitos: ["«Hay que dejar el pie en el pedal del clutch por si acaso.» Desgasta el collarín y puede hacer patinar el disco.", "«Detener el carro en subida con el clutch es más rápido.» Quema el embrague; usa el freno o el freno de mano.", "«El embrague solo se gasta con kilómetros.» Se gasta sobre todo con el uso: tráfico, pendientes y malos hábitos."],
      taller: `Lleva el carro al taller si el embrague patina, «agarra» muy arriba en el recorrido del pedal, vibra al arrancar, rechina al pisar o soltar el pedal, o cuesta meter las marchas con el pedal a fondo. Cambiar el embrague implica bajar la caja: es trabajo de taller.`,
      res: ["El embrague conecta y desconecta motor y caja por fricción.", "El disco va entre el volante motor y el plato de presión.", "El collarín empuja el diafragma para liberar el disco al pisar el pedal.", "En el punto de fricción el disco patina a propósito para arrancar suave.", "Dura 80 000–150 000 km, menos con malos hábitos."],
      q: [
        { t:"om", p:"¿Qué pieza aprieta el disco contra el volante?", o:["El plato de presión con su diafragma", "El collarín", "La flecha de entrada", "El volante de dirección"], c:0, e:"Al pisar el pedal, el collarín hace que deje de apretar." },
        { t:"om", p:"Con el pedal del embrague pisado a fondo…", o:["El motor queda desconectado de la caja", "El motor se apaga", "El carro acelera", "Se engrana la reversa"], c:0, e:"Por eso se pisa para cambiar de marcha." },
        { t:"vf", p:"Descansar el pie sobre el pedal del embrague mientras manejas lo desgasta.", c:true, e:"El collarín trabaja y el disco puede patinar." },
        { t:"om", p:"Las rpm suben al acelerar pero el carro casi no acelera y huele a quemado. ¿Qué sospechas?", o:["Embrague que patina", "Llantas bajas", "Batería débil", "Filtro de cabina sucio"], c:0, e:"El disco gastado ya no transmite todo el par." },
        { t:"om", p:"¿Qué es el punto de fricción?", o:["La posición del pedal donde el disco empieza a transmitir par patinando", "El punto donde se apaga el motor", "La marcha más alta", "El tope del pedal del freno"], c:0, e:"Permite arrancar suave." }
      ]
    },
    {
      id: "9.3", t: "Mando del embrague", min: 30,
      d: "Por cable o hidráulico (cilindro maestro y esclavo); ajuste del pedal.",
      preg: "Algunos pedales de clutch se sienten «de cable», con tirones, y otros suaves como mantequilla. ¿Por qué?",
      obj: ["Distinguir el mando por cable del hidráulico.", "Revisar el líquido del embrague hidráulico.", "Reconocer fallas del mando."],
      txt: `El **mando** del embrague lleva el movimiento del pedal hasta el collarín. Hay dos tipos.

## Mando por cable
Un cable de acero dentro de una funda va del pedal a la **horquilla** del embrague. Es sencillo y barato.
- Puede necesitar **ajuste**: con el desgaste del disco, cambia la altura a la que «agarra». Muchos tienen ajuste automático.
- Con los años el cable se **estira**, se oxida dentro de la funda o se **rompe** (de repente no puedes pisar o el pedal se queda en el piso).
- Pedal duro o con tirones: cable sin lubricar o funda doblada.

## Mando hidráulico
Funciona igual que los frenos (principio de Pascal, lección [2.5](#/leccion/2.5)):
1. El pedal empuja un **cilindro maestro** (bomba) con un pequeño depósito de líquido.
2. La presión viaja por una línea hasta el **cilindro esclavo** (bombín), junto a la caja.
3. El esclavo empuja la horquilla o, en muchos carros modernos, es un **collarín hidráulico concéntrico** dentro de la campana.

Ventajas: más suave, se ajusta solo, permite poner el pedal lejos de la caja.
- Usa **líquido de frenos** (normalmente el mismo depósito que los frenos o uno pequeño al lado, con la misma especificación DOT).
- Si hay una **fuga**, entra **aire** o falta líquido: el pedal se va al piso o se queda abajo, y cuesta meter las marchas.
- El líquido absorbe humedad con los años, igual que el de frenos.

## Señales de falla del mando
| Síntoma | Causa probable |
|---|---|
| Pedal que se va al piso y no regresa | Fuga hidráulica, aire, cilindro maestro o esclavo dañados; cable roto |
| Cuesta meter las marchas con el pedal a fondo | El embrague no se libera del todo: aire, fuga, ajuste del cable |
| Pedal duro | Cable seco o plato de presión duro |
| Líquido en la alfombra o bajo la campana | Fuga del cilindro maestro o del esclavo |
| Chillido al pisar el pedal | Collarín o bujes del pedal |

## Revisar el líquido
Si tu embrague es hidráulico, revisa el nivel del depósito (entre MIN y MAX) junto con el de frenos. Si baja, **hay una fuga**: llévalo a revisar.`,
      asi: `En un carro estándar, busca junto al depósito del líquido de frenos (frente al conductor) un **segundo depósito pequeño** o una manguera que sale del depósito de frenos hacia el pedal: es el del embrague hidráulico. Si no hay nada y ves un cable que llega a la caja, tu mando es por cable.`,
      ej: `**Un pedal que se queda abajo.** En el tráfico, el pedal del clutch de Elisa se queda pegado abajo y regresa lentamente. Cuesta meter primera. Al revisar, el depósito del embrague está casi vacío y hay líquido en la alfombra, bajo el pedal: el **cilindro maestro** tiene una fuga interna y externa. El taller lo cambia, purga el sistema y el pedal vuelve a la normalidad. Si se hubiera ignorado, el carro se habría quedado sin poder cambiar de marcha.`,
      prac: { s:"v", t:"Identifica tu mando y revisa el líquido", tiempo:"10 min", h:"Lámpara, manual.", pasos:["Abre el cofre y busca el depósito del embrague (si es hidráulico).", "Revisa que el nivel esté entre MIN y MAX y el color del líquido (debe ser claro, no café oscuro).", "Revisa la alfombra bajo el pedal: debe estar seca.", "Pisa el pedal con el motor apagado: debe bajar y subir suave, sin tirones ni quedarse abajo."], obs:"El nivel es correcto, no hay fugas y el pedal regresa solo.", alt:"Si tu carro es automático, busca un carro estándar de un familiar." },
      mitos: ["«El embrague hidráulico no necesita mantenimiento.» El líquido absorbe humedad y conviene cambiarlo junto con el de frenos.", "«Si el pedal se va al piso, el embrague está gastado.» Más probablemente es el mando: fuga, aire o cable roto.", "«Cualquier líquido sirve para el depósito del embrague.» Debe ser el líquido de frenos de la especificación indicada."],
      taller: `Si el pedal del embrague se queda en el piso o no puedes meter las marchas, **no sigas manejando**: podrías quedarte sin control de la caja en un cruce. Si debes moverlo unos metros, el motor apagado en primera y la marcha permiten moverlo con la marcha… mejor pide grúa.`,
      res: ["El mando del embrague puede ser por cable o hidráulico.", "El hidráulico funciona como los frenos y usa líquido de frenos.", "Una fuga o aire hacen que el pedal se vaya al piso.", "Si cuesta meter marchas con el pedal a fondo, el embrague no se libera del todo.", "Revisa el nivel del depósito junto con el de frenos."],
      q: [
        { t:"om", p:"¿Qué líquido usa un embrague hidráulico normalmente?", o:["Líquido de frenos", "Aceite de motor", "Refrigerante", "Agua"], c:0, e:"Muchas veces comparte depósito con los frenos." },
        { t:"om", p:"El pedal del embrague se queda en el piso. ¿Qué causa es probable?", o:["Fuga o aire en el mando hidráulico, o cable roto", "Llantas bajas", "Aceite viejo del motor", "Batería descargada"], c:0, e:"El mando no transmite el movimiento." },
        { t:"vf", p:"Si cuesta meter las marchas con el pedal pisado a fondo, el embrague puede no estar liberando del todo.", c:true, e:"El disco sigue rozando y la caja recibe giro." },
        { t:"om", p:"¿Cómo se llama la pieza que recibe la presión junto a la caja?", o:["Cilindro esclavo", "Cilindro maestro", "Diferencial", "Termostato"], c:0, e:"El maestro está en el pedal; el esclavo, en la caja." },
        { t:"om", p:"Encuentras líquido en la alfombra bajo el pedal del embrague. ¿Qué indica?", o:["Fuga en el cilindro maestro", "Lluvia", "Aceite del motor", "Refrigerante del radiador"], c:0, e:"El cilindro maestro está detrás del pedal." }
      ]
    },
    {
      id: "9.4", e: true, t: "La caja manual por dentro", min: 45,
      d: "Ejes primario, intermedio y secundario; engranes helicoidales; sincronizadores; horquillas; reversa.",
      preg: "En una caja manual todos los engranes están siempre engranados entre sí. Entonces, ¿cómo «cambias» de marcha?",
      obj: ["Describir los ejes y engranes de una caja manual.", "Explicar cómo funcionan los sincronizadores.", "Explicar por qué la reversa a veces rechina."],
      txt: `Una caja manual moderna es una caja de aluminio llena de aceite, con varios **ejes** y **engranes** de acero. Hay dos diseños principales:
- **Tres ejes** (típica de tracción trasera y pickups): **primario** (entrada, del embrague), **intermedio** (o contraeje) y **secundario** (salida, hacia la flecha cardán).
- **Dos ejes** (típica de tracción delantera, con el diferencial integrado: un **transeje**): primario y secundario.

## El gran secreto: los engranes siempre están engranados
En una caja moderna de **engranes siempre engranados**, cada pareja de engranes de cada marcha está **permanentemente acoplada**. Uno de los dos engranes de cada pareja va **fijo** a su eje y el otro va **loco** (gira libre sobre su eje, sobre rodamientos). Mientras el engrane loco gira libre, no transmite nada.

Para **meter una marcha**, la palanca mueve una **horquilla** que desliza un **collarín de acople** (manguito) sobre el eje, hasta engancharlo en los dientes laterales del engrane loco. Entonces ese engrane queda **unido** a su eje y transmite el giro. Cada collarín sirve para dos marchas (una a cada lado): 1.ª–2.ª, 3.ª–4.ª, 5.ª–6.ª.

## Los sincronizadores
Para que el collarín se enganche sin chocar, el engrane loco y el eje deben girar **a la misma velocidad**. El **sincronizador** lo consigue: un anillo cónico de latón o carbono que, al empezar a mover la palanca, **frota** contra el cono del engrane y lo frena o acelera hasta igualar velocidades. Solo entonces el collarín pasa. Por eso hay un pequeño «freno» al meter cada marcha.

Si los sincronizadores se desgastan, la marcha **rechina** («crrr») al entrar rápido, sobre todo de 2.ª a 3.ª o al bajar de marcha.

## Tipo de engranes
- **Helicoidales** (dientes inclinados) en las marchas de avance: silenciosos y fuertes.
- La **reversa** suele usar engranes **rectos** y un **engrane intermedio** que invierte el giro, y en muchas cajas **no tiene sincronizador**. Por eso:
  - Chilla con el carro en reversa («ese silbido»).
  - Si la metes con el carro todavía moviéndose hacia adelante, o sin esperar un segundo después de pisar el embrague, **rechina**. Detente por completo, pisa el embrague, espera un segundo y métela.

## Otras piezas
- **Selector y varillaje (o cables):** de la palanca a las horquillas.
- **Bolas de bloqueo y retenes:** evitan que se metan dos marchas a la vez o que una marcha se salga.
- **Aceite de la caja:** lubrica y enfría; tiene su especificación (no es aceite de motor) y algunos fabricantes indican cambiarlo, otros lo consideran «de por vida».

Juégalo en la simulación [S9](#/simulacion/S9).`,
      asi: `La caja manual está unida al motor por la campana del embrague. En tracción delantera, está a un lado del motor y de ella salen las dos flechas a las ruedas; en tracción trasera, detrás del motor, y de ella sale la flecha cardán. Tiene un **tapón de llenado** en un costado (el nivel correcto suele ser el borde del agujero) y un tapón de drenaje abajo.`,
      ej: `**¿Por qué rechina la segunda?** El carro de Fernanda, con 180 000 km, rechina al pasar rápido de primera a segunda, pero si lo hace despacio no. El **sincronizador de segunda** está gastado: no alcanza a igualar las velocidades a tiempo. Mientras tanto, puede compensarlo cambiando con calma (o haciendo un doble embrague). La reparación definitiva implica abrir la caja y cambiar el anillo sincronizador.`,
      prac: { s:"v", t:"Recorre las marchas en la simulación", tiempo:"15 min", h:"La simulación S9.", pasos:["En [S9](#/simulacion/S9), pisa el embrague y mete cada marcha de 1.ª a 5.ª.", "Anota la relación y la reducción total de cada una.", "Intenta meter reversa con el carro moviéndose y lee la advertencia.", "Dibuja una caja de tres ejes indicando el engrane fijo y el loco de una marcha."], obs:"Entiendes que el collarín une el engrane loco a su eje.", sim:"S9" },
      mitos: ["«Al cambiar de marcha se mueven los engranes para engranar.» Están siempre engranados; lo que se mueve es el collarín de acople.", "«Que chille la reversa es una falla.» Es normal en muchas cajas por sus engranes rectos.", "«Forzar la palanca ayuda a que entre la marcha.» Daña el sincronizador; espera a que iguale velocidades."],
      taller: `Lleva la caja a revisar si una marcha **se bota** (se sale sola), si rechinan varias marchas, si hay ruidos de zumbido que cambian con la marcha o si gotea aceite de la caja. Abrir una caja manual es trabajo de taller especializado.`,
      res: ["Los engranes de una caja moderna están siempre engranados.", "Uno de cada pareja va loco; el collarín de acople lo une al eje.", "El sincronizador iguala velocidades antes de enganchar.", "La reversa suele usar engranes rectos sin sincronizador: se mete con el carro detenido.", "La caja tiene su propio aceite con su especificación."],
      q: [
        { t:"om", p:"¿Qué une el engrane loco a su eje para meter una marcha?", o:["El collarín de acople movido por la horquilla", "El embrague", "El diferencial", "El volante motor"], c:0, e:"Los engranes no se mueven: el collarín sí." },
        { t:"om", p:"¿Qué hace el sincronizador?", o:["Iguala las velocidades del engrane y del eje antes de enganchar", "Enfría el aceite", "Cuenta las marchas", "Mide la velocidad del carro"], c:0, e:"Por fricción, con un anillo cónico." },
        { t:"vf", p:"La reversa puede rechinar si la metes con el carro todavía moviéndose hacia adelante.", c:true, e:"Suele no tener sincronizador." },
        { t:"om", p:"Una marcha que rechina al entrar rápido indica…", o:["Sincronizador desgastado", "Llantas nuevas", "Batería baja", "Frenos gastados"], c:0, e:"No alcanza a igualar velocidades a tiempo." },
        { t:"om", p:"¿Qué tipo de engranes usan normalmente las marchas de avance?", o:["Helicoidales", "Rectos", "De cremallera", "Planetarios"], c:0, e:"Son más silenciosos y fuertes." }
      ]
    },
    {
      id: "9.5", t: "Relaciones de marcha y velocidad", min: 40,
      d: "Relación de cada marcha × relación final; velocidad a ciertas rpm; ejemplos resueltos.",
      preg: "¿A cuántas rpm va tu motor a 100 km/h en la marcha más alta, y por qué ese número importa para el consumo?",
      obj: ["Calcular la velocidad del carro a partir de las rpm y las relaciones.", "Calcular las rpm a una velocidad dada.", "Interpretar una caja «corta» o «larga»."],
      txt: `Con tres datos puedes calcular la velocidad del carro a cualquier rpm:
1. La **relación de la marcha** (por ejemplo, 3,58 : 1 en primera).
2. La **relación final** del diferencial (por ejemplo, 4,06 : 1).
3. El **diámetro de la llanta** (por ejemplo, 205/55 R16 ≈ 632 mm; lección [13.2](#/leccion/13.2)).

## La fórmula
> **Velocidad (km/h) = rpm / (relación de marcha × relación final) × π × diámetro (m) × 60 / 1000**

Paso a paso:
- rpm de las ruedas = rpm del motor / (marcha × final).
- Metros por vuelta de la rueda = π × diámetro.
- Metros por minuto = rpm de la rueda × metros por vuelta.
- km/h = metros por minuto × 60 / 1000.

Y al revés, para saber las rpm a una velocidad:
> **rpm = velocidad × 1000 / 60 / (π × diámetro) × marcha × final**

## Caja corta y caja larga
- **Relaciones cortas** (números grandes): mucho par en las ruedas y aceleración, pero el motor va muy revolucionado en carretera (más ruido y consumo). Típico de pickups de trabajo, 4x4 y carros deportivos pequeños.
- **Relaciones largas** (números pequeños, sobremarchas por debajo de 1): el motor va a pocas rpm en carretera (silencio y ahorro), pero hay que bajar de marcha para rebasar o subir.

Cambiar la **relación final** o el **tamaño de las llantas** cambia todas las velocidades a la vez. Por eso, al poner llantas más grandes a una pickup, el carro se vuelve «más largo»: pierde fuerza y el velocímetro marca menos de lo real (lección [13.9](#/leccion/13.9)).

## La velocidad máxima
La velocidad máxima es la menor de dos:
- La que permite la **potencia** del motor contra la resistencia del aire.
- La que da la **marcha más alta en la zona roja** del motor.
En muchos carros, la máxima se alcanza en la **penúltima** marcha; la última es una sobremarcha para ahorrar.`,
      asi: `Busca en la ficha técnica de tu carro las relaciones de la caja y la relación final (a veces aparecen en el manual, en «especificaciones de la transmisión»). La medida de las llantas está en su costado. Con eso, calcula las rpm a 100 km/h en tu marcha más alta y compáralo con lo que marca tu tacómetro en carretera.`,
      form: `- **km/h = rpm / (marcha × final) × π × D(m) × 0,06**
- **rpm = km/h / 0,06 / (π × D) × marcha × final**
- Reducción total = marcha × final.`,
      ej: `**Calcular las velocidades.** Marchas: 3,58 · 2,02 · 1,35 · 1,03 · 0,81. Final: 4,06. Llanta: 0,632 m. A 3000 rpm:
1. Primera: 3000 / (3,58 × 4,06) = 206 rpm de rueda → 206 × π × 0,632 × 0,06 ≈ **24,5 km/h**.
2. Quinta: 3000 / (0,81 × 4,06) = 912 rpm de rueda → 912 × 1,9855 × 0,06 ≈ **109 km/h**.
3. A 100 km/h en quinta: 100 / 0,06 / 1,9855 × 0,81 × 4,06 ≈ **2760 rpm**.
Compruébalo en la [calculadora C4](#/calculadora/C4).`,
      prac: { s:"v", t:"Calcula las velocidades de tu carro", tiempo:"20 min", h:"Ficha técnica de tu caja, medida de llantas, calculadora C4.", pasos:["Calcula el diámetro de tu llanta con la [calculadora C5](#/calculadora/C5).", "Introduce las relaciones en la [calculadora C4](#/calculadora/C4).", "Anota la velocidad en cada marcha a 2000 y a 6000 rpm.", "Calcula a mano las rpm a 100 km/h en la última marcha y compáralas con tu tacómetro en carretera."], obs:"Tu cálculo coincide con el tacómetro con un margen pequeño.", calc:"C4" },
      mitos: ["«La última marcha es la de la velocidad máxima.» A menudo es una sobremarcha de ahorro; la máxima se logra en la penúltima.", "«Cambiar la relación final da más potencia.» Da más par en las ruedas a cambio de velocidad.", "«Unas llantas más grandes no cambian nada.» Alargan todas las relaciones y engañan al velocímetro."],
      taller: `Si después de cambiar llantas o la relación final el velocímetro marca distinto, el ABS o la transmisión automática pueden verse afectados. En muchos carros se puede **reprogramar** el tamaño de llanta en el taller.`,
      res: ["Velocidad = rpm / (marcha × final) × π × diámetro × 0,06.", "Las relaciones cortas dan aceleración; las largas, ahorro en carretera.", "La relación final afecta a todas las marchas.", "Las llantas más grandes alargan la transmisión.", "La velocidad máxima suele alcanzarse en la penúltima marcha."],
      q: [
        { t:"num", p:"Motor a 2000 rpm, marcha 1,0, final 4,0, llanta de 0,64 m. ¿Velocidad en km/h? (redondea)", r:60, tol:0.03, u:"km/h", e:"2000 / 4 = 500 rpm de rueda × π × 0,64 × 0,06 ≈ 60 km/h." },
        { t:"om", p:"Una caja de relaciones cortas…", o:["Acelera más pero lleva el motor más revolucionado en carretera", "Siempre gasta menos", "Tiene más velocidad máxima", "No usa diferencial"], c:0, e:"Típica de pickups de trabajo." },
        { t:"vf", p:"Cambiar la relación final del diferencial afecta a todas las marchas.", c:true, e:"Multiplica a todas las relaciones." },
        { t:"om", p:"Si pones llantas más grandes, el velocímetro…", o:["Marca menos de la velocidad real", "Marca más", "No cambia", "Se apaga"], c:0, e:"La rueda recorre más por vuelta." },
        { t:"om", p:"¿Qué es una sobremarcha?", o:["Una marcha con relación menor que 1:1", "La primera marcha", "La reversa", "El neutral"], c:0, e:"La salida gira más rápido que la entrada." }
      ]
    },
    {
      id: "9.6", e: true, t: "Manejar estándar bien", min: 40,
      d: "Arrancar, cambiar suave, pendientes, freno de motor, punta-talón; malos hábitos.",
      preg: "Dos personas manejan el mismo carro estándar: a una el embrague le dura 200 000 km y a la otra 50 000. ¿Qué hace distinto?",
      obj: ["Arrancar y cambiar de marcha con suavidad.", "Arrancar en pendiente sin quemar el embrague.", "Evitar los hábitos que dañan embrague y caja."],
      txt: `Manejar estándar bien no es solo cuestión de comodidad: alarga muchísimo la vida del embrague y de la caja.

## Arrancar desde parado (en plano)
1. Pisa el embrague a fondo y mete **primera**.
2. Suelta el freno.
3. Suelta el embrague **despacio** hasta el **punto de fricción** (notas que el motor baja un poco de rpm y el carro quiere moverse).
4. Al mismo tiempo, **acelera suavemente** (unas 1200–1500 rpm en gasolina).
5. Mantén un instante y termina de soltar el embrague cuando el carro ya avanza.

Errores: soltar de golpe (tirón o se apaga), acelerar demasiado mientras patina (desgaste y olor a quemado).

## Cambiar de marcha
- Pisa el embrague **a fondo**, mueve la palanca **sin forzar** (deja que el sincronizador trabaje), suelta el embrague **con suavidad** mientras aceleras.
- **Cuándo cambiar:** para manejar normal y económico, en gasolina entre 2000 y 3000 rpm; en diésel, entre 1800 y 2500. No hace falta llevar el motor muy alto.
- **No lleves el motor «ahogado»:** por debajo de unas 1200–1500 rpm con carga, el motor vibra y sufre (y la caja también). Si al acelerar el motor tiembla, baja una marcha.
- Puedes **saltar marchas** (de 2.ª a 4.ª, de 5.ª a 3.ª) sin problema si las rpm resultantes son adecuadas.

## Arrancar en pendiente
- **Con el freno de mano** (palanca): con primera metida, sube el embrague al punto de fricción, acelera un poco y **suelta el freno de mano** mientras sigues soltando el embrague.
- **Con asistente de arranque en pendiente** (muchos carros modernos): el carro mantiene el freno 1–2 segundos al soltar el pedal.
- **Nunca** te mantengas detenido en una cuesta «sosteniendo» el carro con el embrague: lo quemas en minutos.

## Frenar y bajar de marcha
- En una frenada normal, puedes frenar en la marcha que llevas y **pisar el embrague** cuando las rpm bajan a unas 1000–1200, antes de que el motor tiemble.
- En **bajadas largas**, baja a una marcha corta para usar el **freno de motor** (lección [11.7](#/leccion/11.7)): el motor frena el carro y los frenos no se sobrecalientan. Regla práctica: baja con la misma marcha con la que subirías.
- **Punta-talón** (técnica avanzada): al bajar de marcha mientras frenas, das un golpe de acelerador con el talón para igualar las rpm del motor a la nueva marcha. Hace los cambios suaves y cuida el embrague; se usa en manejo deportivo.

## Malos hábitos que dañan
- Pie apoyado en el pedal del embrague.
- Mano apoyada en la palanca mientras manejas (presiona las horquillas).
- Detenerse en cuesta con el embrague.
- Meter reversa con el carro en movimiento.
- Dejar el carro en neutral bajando una pendiente (pierdes el freno de motor y el control).
- Al estacionar: deja una **marcha metida** (primera cuesta arriba, reversa cuesta abajo) además del freno de mano.`,
      asi: `En un carro estándar, encuentra tu punto de fricción: en un lugar plano y seguro, con el motor encendido y el freno de mano puesto, mete primera y suelta el embrague muy despacio hasta notar que el motor baja un poco de rpm y el carro empuja contra el freno. Recuerda esa altura del pedal y vuelve a pisarlo. (No mantengas esa posición más de un segundo).`,
      ej: `**El costo de un hábito.** Manuel vive en una ciudad con muchas pendientes y siempre se detiene en las cuestas «jugando» con el embrague. Su embrague dura 45 000 km. Su hermana, con el mismo carro y la misma ciudad, usa el freno de mano para arrancar en pendiente y nunca se queda sosteniendo el carro con el embrague: el suyo pasa de 150 000 km. Un cambio de embrague cuesta lo mismo que varios meses de gasolina.`,
      prac: { s:"a", t:"Practica el punto de fricción y el arranque en pendiente", tiempo:"30 min", h:"Un carro estándar, un lugar amplio, plano y sin tráfico (estacionamiento vacío), un acompañante con licencia.", seg:"Solo si ya sabes manejar o con un instructor; lugar sin peatones ni otros carros; cinturón puesto.", pasos:["En plano, arranca 5 veces buscando el punto de fricción con muy poco acelerador.", "Cambia de 1.ª a 2.ª y de 2.ª a 3.ª a unas 2500 rpm, de forma suave.", "En una pendiente suave y sin tráfico, practica arrancar con el freno de mano.", "Detente y comenta con tu acompañante qué arranques fueron más suaves."], obs:"Arrancas sin tirones y sin que el motor suba mucho de rpm.", alt:"Practica en la simulación [S9](#/simulacion/S9) y repasa los pasos por escrito.", sim:"S9" },
      mitos: ["«Hay que cambiar siempre muy revolucionado para no dañar el motor.» Entre 2000 y 3000 rpm es suficiente en manejo normal.", "«En las bajadas se ahorra gasolina en neutral.» Con una marcha puesta y sin acelerar, la inyección se corta; en neutral gasta y pierdes el freno de motor.", "«Bajar de marcha desgasta más el embrague que los frenos.» Hecho con suavidad, el desgaste del embrague es mínimo y evita sobrecalentar los frenos."],
      taller: `Si el embrague empieza a agarrar cada vez más arriba, huele a quemado con frecuencia o el carro vibra al arrancar, revisa tu forma de manejar y lleva el carro a revisar: puede que el disco ya esté gastado o contaminado con aceite.`,
      res: ["Arranca soltando el embrague despacio hasta el punto de fricción con poco acelerador.", "Cambia entre 2000 y 3000 rpm en manejo normal; no lleves el motor ahogado.", "En pendiente usa el freno de mano o el asistente, nunca el embrague para sostener.", "En bajadas usa el freno de motor con una marcha corta.", "Evita el pie en el pedal, la mano en la palanca y la reversa en movimiento."],
      q: [
        { t:"om", p:"¿Cómo se arranca correctamente en una pendiente con un carro estándar?", o:["Con el freno de mano: punto de fricción, un poco de acelerador y soltar el freno de mano", "Acelerando a fondo y soltando el embrague de golpe", "Sosteniendo el carro con el embrague", "En neutral"], c:0, e:"Así no se quema el embrague." },
        { t:"om", p:"¿Qué haces si el motor tiembla al acelerar en una marcha alta y pocas rpm?", o:["Bajar una marcha", "Acelerar a fondo", "Pisar el embrague a medias", "Apagar el motor"], c:0, e:"El motor va ahogado." },
        { t:"vf", p:"Apoyar la mano en la palanca de cambios mientras manejas puede desgastar las horquillas.", c:true, e:"La palanca transmite esa presión a las horquillas." },
        { t:"om", p:"En una bajada larga, ¿qué conviene?", o:["Usar una marcha corta para aprovechar el freno de motor", "Ir en neutral", "Frenar todo el tiempo a fondo", "Apagar el motor"], c:0, e:"Evita el sobrecalentamiento de los frenos.", critica:true },
        { t:"om", p:"¿Qué es la técnica punta-talón?", o:["Dar un golpe de acelerador con el talón mientras frenas para igualar rpm al bajar de marcha", "Frenar con el talón", "Arrancar en segunda", "Usar el freno de mano en curvas"], c:0, e:"Hace más suaves las reducciones." }
      ]
    },
    {
      id: "9.7", t: "Fallas del embrague y la caja manual", min: 35,
      d: "Patina, vibra, rechina, cuesta meter cambios, se bota la marcha; cuánto suele durar un clutch.",
      preg: "Al soltar el embrague se oye un chillido que desaparece al pisarlo. ¿Qué pieza está fallando?",
      obj: ["Relacionar los síntomas con las piezas del embrague y la caja.", "Hacer pruebas sencillas de diagnóstico.", "Decidir la urgencia de cada falla."],
      txt: `## Fallas del embrague
| Síntoma | Causa probable | Urgencia |
|---|---|---|
| **Patina:** suben las rpm pero no la velocidad, olor a quemado | Disco gastado, contaminado con aceite, plato débil | 🟡 Pronto (empeora rápido) |
| **Agarra muy arriba** en el recorrido del pedal | Disco gastado | 🟡 Planea el cambio |
| **Vibra o tiembla al arrancar** (*juddering*) | Disco contaminado o con material cristalizado, volante disparejo, soportes de motor rotos | 🟡 |
| **Ruido al pisar el pedal** (chillido o zumbido) que cambia al pisar | **Collarín** (balero de empuje) gastado | 🟡 Antes de que se rompa |
| **Ruido con el pedal suelto** en neutral que desaparece al pisarlo | Balero del eje primario de la caja | 🟡 |
| **Cuesta meter las marchas** con el pedal a fondo, rechina | El embrague no libera: aire o fuga en el mando, cable, disco pegado | 🟡/🔴 |
| **Pedal se queda en el piso** | Mando hidráulico o cable roto | 🔴 No manejes |

### Prueba de embrague que patina
En plano y en un lugar seguro, a unos 50 km/h en 4.ª, acelera a fondo un momento: si las rpm suben más rápido que la velocidad, patina.

## Fallas de la caja manual
| Síntoma | Causa probable |
|---|---|
| **Una marcha rechina** al entrar rápido | Sincronizador de esa marcha gastado |
| **La marcha se bota** (se sale sola), sobre todo al acelerar o desacelerar | Collarín o dientes de acople gastados, retenes, soportes del motor o de la caja rotos |
| **Zumbido** que cambia con la marcha engranada | Rodamientos o engranes gastados |
| **Zumbido en todas las marchas y en neutral** | Rodamientos del eje primario o intermedio |
| **Palanca dura o imprecisa** | Varillaje o cables, bujes de la palanca, aceite incorrecto o frío |
| **Goteo de aceite** de la caja | Retenes de las flechas o del eje de salida, empaques |

## Cuánto dura un embrague
Normalmente **80 000–150 000 km**, aunque en manos cuidadosas y en carretera puede superar los 200 000, y en ciudad con malos hábitos puede quedarse en 40 000. Al cambiarlo, se cambian **disco, plato y collarín** (el «kit de embrague») y se revisa el **volante** (se rectifica o, si es bimasa, se evalúa, lección [9.8](#/leccion/9.8)). También se revisa el **retén trasero del cigüeñal**: si gotea aceite, contamina el disco nuevo.

## El aceite de la caja
Una caja manual usa un aceite específico (a menudo un 75W-90 o un líquido especial según el fabricante). Con un nivel bajo, la caja se calienta, se vuelve ruidosa y se desgasta. Revisar el nivel es un trabajo sencillo en el taller (se quita el tapón de llenado: el aceite debe llegar al borde).`,
      asi: `Con el motor encendido en neutral y el freno de mano puesto, escucha con el pedal del embrague **suelto** y luego **pisado**. Si un ruido aparece o desaparece al pisar, te dice si viene del collarín (aparece al pisar) o de la caja (desaparece al pisar). Observa bajo la caja si hay goteo de aceite.`,
      ej: `**Un ruido que cambia con el pedal.** El carro de Sofía hace un zumbido en ralentí en neutral. Al pisar el embrague, el zumbido **desaparece**. Al pisar el embrague, la flecha de entrada de la caja deja de girar; si el ruido desaparece, viene de algo que gira con ella: el **balero del eje primario**. Si el ruido apareciera solo al pisar el pedal, sería el **collarín**. Esta prueba de 10 segundos ayuda al mecánico a ir directo a la pieza.`,
      prac: { s:"v", t:"Prueba de ruidos del embrague", tiempo:"10 min", h:"Un carro estándar.", seg:"Carro estacionado en plano, freno de mano, en neutral. Manos lejos de la banda si abres el cofre.", pasos:["Arranca y deja el motor en ralentí en neutral.", "Escucha con el pedal suelto durante 10 segundos.", "Pisa el embrague a fondo y escucha de nuevo.", "Anota si algún ruido aparece o desaparece y compara con la tabla."], obs:"Si no hay ruidos en ninguna posición, embrague y baleros están bien.", alt:"Resuelve los casos de la tabla: ¿qué pieza falla en cada uno?" },
      mitos: ["«Un embrague que patina se arregla ajustando el cable.» Solo si el cable estaba mal ajustado; si el disco está gastado, hay que cambiarlo.", "«Si cambias el disco, no hace falta cambiar el plato y el collarín.» Se cambian en kit: la mano de obra es la parte cara y no conviene repetirla.", "«La caja manual no necesita aceite nunca.» Tiene aceite que se revisa y, según el fabricante, se cambia."],
      taller: `Lleva el carro al taller pronto si el embrague patina, la marcha se bota, cuesta meter los cambios o hay goteo de aceite de la caja. Si el pedal se queda en el piso, pide una grúa.`,
      res: ["Patinar, agarrar muy arriba y vibrar indican un disco de embrague gastado o contaminado.", "Un ruido que aparece al pisar el pedal suele ser el collarín.", "Una marcha que rechina tiene el sincronizador gastado; una que se bota, el acople gastado.", "El embrague se cambia en kit: disco, plato y collarín.", "La caja manual tiene su propio aceite que hay que revisar."],
      q: [
        { t:"om", p:"Un ruido que aparece solo al pisar el pedal del embrague suele ser…", o:["El collarín", "Un sincronizador", "El diferencial", "Una llanta"], c:0, e:"El collarín gira cuando empuja el diafragma." },
        { t:"om", p:"Una marcha que se sale sola al acelerar indica…", o:["Acople gastado o soportes rotos", "Llantas bajas", "Aceite de motor viejo", "Frenos gastados"], c:0, e:"Los dientes de acople no sujetan bien." },
        { t:"vf", p:"Al cambiar el embrague conviene cambiar disco, plato y collarín juntos.", c:true, e:"La mano de obra es lo caro." },
        { t:"om", p:"¿Cuánto dura normalmente un embrague?", o:["80 000–150 000 km", "5 000 km", "1 000 000 km", "Un año"], c:0, e:"Depende mucho del uso y de los hábitos." },
        { t:"om", p:"Un retén del cigüeñal que gotea aceite puede…", o:["Contaminar el disco y hacer que patine", "Mejorar el embrague", "Inflar las llantas", "Cargar la batería"], c:0, e:"Por eso se revisa al cambiar el embrague." }
      ]
    },
    {
      id: "9.8", t: "Volante bimasa y embragues de alto desempeño", min: 30,
      d: "Para qué sirve el bimasa, sus fallas; discos cerámicos y de doble disco.",
      preg: "Te dicen que además del embrague hay que cambiar el «volante bimasa» y cuesta más que el kit completo. ¿Qué es y por qué existe?",
      obj: ["Explicar la función del volante bimasa.", "Reconocer sus fallas.", "Conocer los tipos de embrague de alto desempeño y sus inconvenientes."],
      txt: `## El volante bimasa
Muchos motores modernos, sobre todo **diésel** y motores turbo de mucho par, producen **vibraciones torsionales** fuertes a bajas rpm: cada explosión da un «golpe» de giro. Esas vibraciones llegan a la caja, hacen ruido (traqueteo de engranes) y fatigan las piezas.

El **volante bimasa** divide el volante en **dos masas** unidas por **resortes curvos** y amortiguadores internos:
- La masa primaria va atornillada al cigüeñal.
- La masa secundaria lleva la superficie del embrague.
- Los resortes absorben los golpes de giro entre una y otra.

Resultado: una marcha más suave y silenciosa, sobre todo a bajas rpm, y menos esfuerzo para la caja.

## Sus fallas
Con el tiempo, los resortes se desgastan y aparece **juego** entre las masas:
- **Golpeteo o traqueteo** al arrancar y al apagar el motor.
- **Vibración** a bajas rpm, sobre todo al acelerar desde 1200–1500 rpm en marchas altas.
- **Ruido metálico** en ralentí que cambia al pisar el embrague.
- El carro «tiembla» al soltar el embrague.

Lo aceleran los hábitos de manejar con el motor ahogado (rpm muy bajas en marchas altas), los arranques bruscos y remolcar. Un bimasa suele durar entre 150 000 y 250 000 km, a veces menos.

Al cambiar el embrague de un carro con bimasa, el taller mide el **juego** del volante: si está fuera de tolerancia, conviene cambiarlo a la vez (ahorra mano de obra). Existen kits que lo sustituyen por un volante **sólido** con un disco con más amortiguación: más baratos, pero más ruido y vibración; solo si el fabricante lo permite.

## Embragues de alto desempeño
Para motores modificados con mucho más par (lección [22.4](#/leccion/22.4)) hacen falta embragues que soporten más:
- **Plato reforzado:** más fuerza de apriete. El pedal se vuelve más duro.
- **Disco orgánico reforzado:** buen equilibrio, uso en calle.
- **Discos cerámicos o metálicos (sinterizados):** soportan mucho calor y par, pero **agarran de golpe** (difíciles en el tráfico), desgastan más el volante y hacen ruido. Para competencia.
- **Doble disco (bidisco):** dos discos para más superficie sin aumentar el diámetro; caros.

> Regla práctica: un embrague debe soportar el par del motor con margen, pero **no mucho más**. Un embrague de competencia en un carro de calle lo hace incómodo y no aporta nada.`,
      asi: `En la ficha técnica o el catálogo de refacciones de tu carro, revisa si el kit de embrague incluye «volante bimasa» (*dual mass flywheel*, DMF). Muchos diésel y carros europeos lo llevan. Escucha al apagar el motor: un golpe seco o traqueteo cada vez puede ser el bimasa.`,
      ej: `**Decidir con el taller.** El kit de embrague de la van diésel de Ana cuesta 9 000 y el bimasa, 14 000. El taller mide el juego del bimasa: está al límite de la tolerancia y el carro ya traquetea al apagar. Si no lo cambia ahora y falla en un año, pagará otra vez la mano de obra de bajar la caja (unos 6 000). Ana decide cambiar los dos juntos. Si el bimasa hubiera estado bien, lo razonable habría sido conservarlo.`,
      prac: { s:"v", t:"Investiga el volante de tu carro", tiempo:"10 min", h:"Catálogo de refacciones en línea o manual.", pasos:["Busca si tu carro tiene volante bimasa o sólido.", "Anota el precio aproximado del kit de embrague y, si aplica, del bimasa.", "Escucha al arrancar y apagar el motor: ¿hay golpes o traqueteos?", "Escribe qué hábitos de manejo cuidan el bimasa."], obs:"Sabes qué volante tiene tu carro y cuánto costaría su mantenimiento.", alt:"Busca la información de una van o pickup diésel común." },
      mitos: ["«El bimasa se cambia siempre con el embrague.» Solo si está fuera de tolerancia; se mide.", "«Un embrague de competencia mejora cualquier carro.» En la calle es incómodo y desgasta más.", "«El traqueteo al apagar el motor es normal en los diésel.» Un golpe seco y fuerte suele indicar un bimasa con juego."],
      taller: `La medición del juego del bimasa y su cambio requieren bajar la caja: es trabajo de taller. Si el traqueteo es muy fuerte, no lo dejes pasar: un bimasa roto puede soltar piezas dentro de la campana y dañar la caja.`,
      res: ["El bimasa tiene dos masas unidas por resortes que absorben vibraciones.", "Se usa en diésel y motores de mucho par.", "Su falla da golpes al arrancar y apagar y vibraciones a bajas rpm.", "Se mide su juego al cambiar el embrague para decidir si se cambia.", "Los embragues de alto desempeño soportan más par pero son menos cómodos."],
      q: [
        { t:"om", p:"¿Para qué sirve el volante bimasa?", o:["Para absorber las vibraciones torsionales del motor", "Para enfriar el embrague", "Para medir las rpm", "Para frenar el carro"], c:0, e:"Sus resortes amortiguan los golpes de giro." },
        { t:"om", p:"¿Qué hábito desgasta más el bimasa?", o:["Manejar con el motor ahogado a muy bajas rpm", "Revisar el aceite", "Usar el aire acondicionado", "Inflar las llantas"], c:0, e:"Las vibraciones son mayores a bajas rpm con carga." },
        { t:"vf", p:"Un disco de embrague cerámico es ideal para el tráfico de la ciudad.", c:false, e:"Agarra de golpe y es difícil de dosificar." },
        { t:"om", p:"Un golpe seco cada vez que apagas el motor diésel puede indicar…", o:["Un bimasa con juego", "Llantas bajas", "Un faro fundido", "Aceite nuevo"], c:0, e:"Las dos masas golpean entre sí." },
        { t:"om", p:"¿Qué se recomienda al cambiar el embrague en un carro con bimasa?", o:["Medir el juego del bimasa y decidir si cambiarlo", "Cambiar siempre el motor", "No revisar nada", "Quitar el bimasa siempre"], c:0, e:"Si está al límite, cambiarlo ahorra mano de obra." }
      ]
    }
  ]
});
