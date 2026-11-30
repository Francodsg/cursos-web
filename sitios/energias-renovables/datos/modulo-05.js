// M5. Energía solar térmica
registrarModulo({
  id: "m5", n: 5, nivel: 2, titulo: "Energía solar térmica", quizMin: 20, quizN: 12, minEsperado: 215,
  objetivo: "Diferenciar la energía solar térmica de la fotovoltaica, dimensionar un calentador solar de agua y conocer otros usos térmicos del Sol, de la cocina solar a la concentración.",
  clave: "solar termica calentador solar tubos al vacio placa plana termosifon cocina solar concentracion csp gas lp",
  actividades: ["Construir una [cocina solar de cartón](#/experimento/e-cocina) y medir la temperatura.", "Comparar una [botella negra y una blanca](#/experimento/e-botellas) al sol.", "Dimensionar el calentador solar de tu casa con [C11](#/calculadora/C11)."],
  ejemplos: ["Una familia de 4 personas necesita unos 200 L de agua caliente al día; un calentador solar puede ahorrar alrededor de 180 kg de gas LP al año.", "Una planta termosolar con sales fundidas puede seguir generando varias horas después del atardecer."],
  sims: [], calcs: ["C11"], gen: ["calentador"],
  evaluacion: "Quiz de módulo de 12 preguntas (20 min). Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "Un calentador solar aprovecha la energía del Sol como…", o: ["Calor", "Electricidad", "Viento", "Gas"], c: 0, e: "Es energía solar térmica, no fotovoltaica.", lec: "5-1" },
    { t: "vf", p: "Conviene conservar el calentador de gas como respaldo para días nublados.", c: true, e: "El solar cubre la mayor parte del año, pero no el 100 %.", lec: "5-3" }
  ],
  lecciones: [
    {
      id: "5-1", t: "Térmica frente a fotovoltaica", d: "Calor frente a electricidad; eficiencias.", min: 25, e: true,
      preg: "En el techo de tu vecino hay unos tubos de vidrio con un tanque, y en el de otro vecino, paneles oscuros planos. ¿Hacen lo mismo?",
      obj: ["Distinguir la energía solar térmica de la fotovoltaica.", "Comparar sus eficiencias y usos."],
      txt: `El Sol entrega energía en forma de **luz** y de **calor**. Hay dos grandes formas de aprovecharla:

## Solar fotovoltaica
Convierte la **luz** directamente en **electricidad** con celdas de silicio (módulos 3 y 4). Sirve para cualquier aparato eléctrico, se puede mandar a la red y se mide en kWh eléctricos. Su eficiencia ronda **20 a 23 %**.

## Solar térmica
Convierte la radiación solar en **calor**, normalmente para calentar **agua** o **aire**. Usa superficies oscuras que absorben la radiación, vidrio que deja pasar la luz y atrapa el calor, y aislamiento para no perderlo. Su eficiencia para calentar agua es mucho mayor: **50 a 80 %** de la energía solar que llega se convierte en calor útil.

## ¿Por qué tanta diferencia?
Convertir luz en calor es «fácil»: casi cualquier superficie oscura lo hace. Convertir luz en electricidad es más difícil, porque solo los fotones con suficiente energía liberan electrones y el resto se pierde como calor (lección 3.7). Por eso, **si lo que necesitas es agua caliente**, un calentador solar aprovecha mucho mejor el techo que un panel fotovoltaico conectado a un calentador eléctrico.

## Comparación
| | Fotovoltaica | Térmica (calentador) |
|---|---|---|
| Produce | Electricidad | Agua caliente |
| Eficiencia típica | 20 – 23 % | 50 – 80 % |
| Sustituye | Electricidad de la red | Gas LP o natural, o electricidad |
| Se guarda en | La red o baterías | Un tanque de agua aislado |
| Costo para una casa | Mayor | Menor |
| Mantenimiento | Limpieza | Limpieza y revisión por sarro |

## Respuesta a la pregunta
No: los tubos de vidrio con tanque son un **calentador solar** (térmico) que calienta agua; los paneles planos oscuros son **fotovoltaicos** y producen electricidad. (Cuidado: algunos calentadores de placa plana también parecen paneles, pero tienen tubos de agua por dentro.)

## Otros usos térmicos del Sol
- **Secado** de granos, frutas, chiles, café o madera.
- **Cocinas solares** y hornos.
- **Destilación** de agua para obtener agua potable.
- **Calefacción** de espacios y albercas.
- **Calor industrial** para lavado, pasteurización o procesos a menos de 100 °C.
- **Concentración solar** para generar electricidad con vapor (lección 5.5).

Pionera de estas aplicaciones fue [Mária Telkes](#/personajes/telkes), que diseñó la primera casa calentada solo con energía solar.`,
      idea: "La fotovoltaica convierte luz en electricidad (20–23 %); la térmica convierte la radiación en calor (50–80 %). Para agua caliente, un calentador solar aprovecha mucho mejor el techo y cuesta menos.",
      mx: "En México, el calentamiento de agua es uno de los mayores gastos de gas LP de los hogares. Un calentador solar es de las inversiones en energía renovable con recuperación más rápida para una familia.",
      vida: "Recorre tu colonia o mira fotos de techos y cuenta cuántos tienen calentadores solares y cuántos paneles fotovoltaicos. ¿Cuál es más común?",
      err: ["Confundir un calentador solar de placa plana con un panel fotovoltaico.", "Usar paneles fotovoltaicos para alimentar un calentador eléctrico en lugar de un calentador solar.", "Pensar que la energía solar solo sirve para producir electricidad."],
      ejer: [["¿Qué produce un calentador solar?", "Agua caliente (calor)."], ["¿Qué eficiencia tiene un calentador solar comparado con un panel?", "50–80 % contra 20–23 %."], ["Da dos usos térmicos del Sol distintos del agua caliente.", "Secado de alimentos, cocinas solares, destilación, calefacción, calor industrial."]],
      quiz: [
        { t: "om", p: "La energía solar térmica convierte la radiación en…", o: ["Calor", "Electricidad", "Viento", "Hidrógeno directamente"], c: 0, e: "Normalmente para calentar agua o aire." },
        { t: "om", p: "¿Qué tecnología es más eficiente para calentar agua?", o: ["Calentador solar", "Panel fotovoltaico con resistencia", "Ambas iguales", "Ninguna"], c: 0, e: "50–80 % contra unos 20 %." },
        { t: "vf", p: "Un calentador solar sustituye sobre todo gas LP o natural.", c: true, e: "Es el combustible más común para calentar agua." },
        { t: "om", p: "En un calentador solar la energía se guarda en…", o: ["Un tanque de agua aislado", "Una batería", "La red de CFE", "El medidor"], c: 0, e: "El agua caliente es su «batería»." },
        { t: "om", p: "¿Quién diseñó la primera casa calentada solo con energía solar?", o: ["Mária Telkes", "Albert Betz", "Charles Fritts", "James Francis"], c: 0, e: "La casa Dover, en 1948." }
      ],
      res: ["La fotovoltaica produce electricidad; la térmica, calor.", "La térmica convierte 50–80 % de la radiación en calor útil.", "Para agua caliente, un calentador solar es lo más eficiente.", "El calor se guarda en un tanque aislado.", "Hay muchos usos térmicos: secado, cocina, destilación, calefacción e industria."]
    },
    {
      id: "5-2", t: "Calentadores solares de agua", d: "Tubos al vacío, placa plana, termosifón.", min: 40, e: true,
      preg: "Un calentador solar no tiene bomba ni motor, pero el agua caliente sube sola al tanque. ¿Cómo?",
      obj: ["Describir las partes y el funcionamiento de un calentador solar de termosifón.", "Comparar calentadores de tubos al vacío y de placa plana."],
      txt: `## Las partes
1. **Colector:** la parte que capta el Sol. Puede ser de tubos al vacío o de placa plana.
2. **Termotanque:** tanque de acero inoxidable o acero vitrificado con aislamiento de espuma, donde se guarda el agua caliente.
3. **Estructura** de soporte inclinada hacia el sur.
4. **Conexiones:** entrada de agua fría (desde el tinaco), salida de agua caliente hacia la casa y, a veces, una válvula de alivio de presión.

## El termosifón: el agua caliente sube sola
El agua caliente es **menos densa** (pesa menos por litro) que la fría. En el colector, el Sol calienta el agua, que **sube** por convección natural hacia el tanque, colocado más arriba; el agua fría del fondo del tanque **baja** al colector para calentarse. Se forma una circulación continua, sin bombas, mientras haya Sol. Por eso el tanque siempre va **por encima** del colector.

En sistemas grandes o donde el tanque no puede ir arriba se usan **bombas** pequeñas y un control (sistemas de circulación forzada).

## Tubos al vacío
Cada tubo tiene **dos capas de vidrio** con **vacío** entre ellas, como un termo. La capa interior tiene un recubrimiento oscuro que absorbe la radiación. El vacío casi elimina las pérdidas de calor, así que funcionan bien incluso con frío o viento.
- ✅ Muy buena eficiencia en clima frío; económicos; muy comunes en México.
- ❌ Los tubos de vidrio pueden romperse con granizo o golpes (se cambian por separado); en algunos modelos el agua circula dentro del tubo y el sarro puede acumularse.

## Placa plana
Una caja aislada con una **placa metálica oscura** (cobre o aluminio) con tubos por donde pasa el agua, cubierta con un **vidrio templado**.
- ✅ Muy resistente, buena para presión de agua, larga vida.
- ❌ Algo más cara; pierde más calor con frío que los tubos al vacío.

## Presión del agua
- **Calentadores de baja presión (gravedad):** funcionan con el agua del tinaco; son los más comunes y baratos.
- **Calentadores presurizados:** soportan la presión de la red o de un hidroneumático; tienen tanque reforzado e intercambiador.
Elige según la instalación de tu casa.

## Temperatura
En un día soleado, el agua puede llegar a **50–70 °C** o más. Por seguridad, muchas instalaciones agregan una **válvula mezcladora** para no quemarse.

## Respuesta a la pregunta
El agua caliente sube sola porque es menos densa: es el **termosifón**, una corriente de convección natural.`,
      idea: "Un calentador solar tiene colector, termotanque aislado y estructura. Por termosifón, el agua caliente (menos densa) sube sola al tanque. Los tubos al vacío funcionan bien con frío; la placa plana es más resistente.",
      mx: "En México son muy comunes los calentadores de tubos al vacío de baja presión, conectados al tinaco. Busca equipos con certificación y garantía, y verifica si existen programas o financiamientos vigentes para calentadores solares (por ejemplo, de FIDE o de programas de vivienda).",
      vida: "Dibuja un calentador solar de termosifón con flechas que muestren por dónde sube el agua caliente y por dónde baja la fría. Indica dónde va el tinaco.",
      err: ["Poner el tanque más abajo que el colector en un sistema de termosifón.", "Conectar un calentador de baja presión a la presión de la red o a un hidroneumático.", "Olvidar la válvula de alivio o la mezcladora."],
      ejer: [["¿Por qué sube el agua caliente al tanque sin bomba?", "Porque es menos densa que la fría (termosifón)."], ["¿Qué ventaja tienen los tubos al vacío?", "Pierden muy poco calor gracias al vacío, incluso con frío."], ["¿Qué tipo de calentador se conecta al tinaco?", "El de baja presión (por gravedad)."]],
      quiz: [
        { t: "om", p: "En un termosifón, el tanque debe ir…", o: ["Más arriba que el colector", "Más abajo que el colector", "Enterrado", "Dentro de la casa siempre"], c: 0, e: "Para que el agua caliente suba por convección." },
        { t: "om", p: "Los tubos al vacío tienen entre sus dos capas de vidrio…", o: ["Vacío", "Agua", "Aceite", "Arena"], c: 0, e: "Como un termo." },
        { t: "vf", p: "El agua caliente es más densa que la fría.", c: false, e: "Es menos densa, por eso sube." },
        { t: "om", p: "Un calentador de placa plana tiene…", o: ["Una placa metálica oscura con tubos bajo un vidrio", "Celdas de silicio", "Un generador", "Una turbina"], c: 0, e: "Absorbe la radiación y calienta el agua." },
        { t: "om", p: "¿Para qué sirve una válvula mezcladora?", o: ["Para evitar quemaduras con agua muy caliente", "Para producir electricidad", "Para limpiar los tubos", "Para medir el gas"], c: 0, e: "Mezcla agua fría con la caliente." }
      ],
      res: ["Un calentador solar tiene colector, termotanque y estructura.", "El termosifón hace subir el agua caliente sin bombas.", "Los tubos al vacío pierden poco calor; la placa plana es más resistente.", "Hay calentadores de baja presión (tinaco) y presurizados.", "El agua puede pasar de 60 °C: conviene una válvula mezcladora."]
    },
    {
      id: "5-3", t: "Dimensionar un calentador", d: "Litros por persona y ahorro de gas LP o natural.", min: 40, e: true,
      preg: "En tu casa viven cinco personas que se bañan diario. ¿De cuántos litros debe ser el calentador solar y cuánto gas dejarías de comprar?",
      obj: ["Calcular los litros de agua caliente y el tamaño del calentador para una familia.", "Estimar el ahorro anual de gas y el tiempo de recuperación."],
      txt: `## Paso 1: litros de agua caliente al día
Como regla práctica, cada persona usa de **40 a 60 litros** de agua caliente al día (baño de unos 8 a 10 minutos, más lavado de trastes). Usaremos **50 L por persona**.
> **Litros al día = personas × litros por persona**

Para 5 personas: 5 × 50 = **250 L**. Los calentadores se venden en tamaños como 120, 150, 180, 200, 240 o 300 L, así que elegiríamos uno de unos **240 a 300 L**. Si la familia se baña en la mañana, conviene un tanque algo mayor, porque el agua se calentó el día anterior.

## Paso 2: la energía que hace falta
Para calentar 1 litro de agua 1 °C se necesitan **1,163 Wh**. Si el agua fría está a 18 °C y la queremos a 45 °C (ΔT = 27 °C):
> **kWh al día = litros × ΔT × 1,163 ÷ 1 000**

250 × 27 × 1,163 ÷ 1 000 ≈ **7,85 kWh al día** (de calor).

## Paso 3: el gas que gasta hoy
Un kilogramo de gas LP tiene unos **13,8 kWh** de energía. Un calentador de gas común aprovecha alrededor de **70 %** (los de paso eficientes, más; los de depósito viejos con piloto, menos).
> **kg de gas al año = kWh al día × 365 ÷ (13,8 × eficiencia)**

7,85 × 365 ÷ (13,8 × 0,7) ≈ **297 kg de gas LP al año**.

## Paso 4: el ahorro
Un calentador solar bien dimensionado cubre de **60 a 85 %** del agua caliente del año (menos en días nublados y en invierno). Con 75 %:
- Gas ahorrado: 297 × 0,75 ≈ **223 kg al año**.
- Si el kg de gas cuesta unos 20 $ (precio orientativo, verifica el de tu región): 223 × 20 ≈ **4 460 $ al año**.

## Paso 5: la recuperación
Si el calentador instalado cuesta, por ejemplo, de 8 000 a 15 000 $ (rango orientativo; pide cotizaciones), se recupera en unos **2 a 4 años**, y dura más de 15.

## El respaldo
Conserva el calentador de gas conectado **en serie** después del solar: el agua llega ya tibia o caliente y el de gas solo completa la temperatura cuando hace falta. Así gastas mucho menos gas y nunca te quedas sin agua caliente.

## Respuesta a la pregunta
Para 5 personas: un calentador de unos 250 a 300 L, que ahorra alrededor de 220 kg de gas al año.`,
      idea: "Litros al día ≈ personas × 50. Energía = litros × ΔT × 1,163 Wh. Un calentador solar cubre 60–85 % del año y suele recuperarse en 2 a 4 años; el de gas se queda en serie como respaldo.",
      mx: "El precio del gas LP en México se publica por región y cambia con frecuencia: usa el vigente en tu ciudad en la calculadora. En zonas frías (sierra, altiplano), el ahorro es mayor porque el agua llega más fría.",
      vig: "los precios del gas LP y de los calentadores son orientativos",
      form: [["L/día = personas × L por persona", "Agua caliente diaria."], ["kWh/día = L × ΔT × 1,163 ÷ 1 000", "Energía para calentarla."], ["kg gas/año = kWh/día × 365 ÷ (13,8 × η)", "Gas LP equivalente."]],
      ej: { enun: "Una familia de 3 personas (50 L cada una), agua fría a 20 °C, deseada a 45 °C, calentador de gas con 70 % de eficiencia. ¿Cuánto gas gasta al año?", pasos: ["Litros = 3 × 50 = 150 L.", "kWh/día = 150 × 25 × 1,163 ÷ 1 000 = 4,36 kWh.", "kg/año = 4,36 × 365 ÷ (13,8 × 0,7) = 164,7 kg."], res: "Unos 165 kg de gas LP al año; con 75 % de cobertura solar se ahorrarían unos 124 kg." },
      calc: "C11",
      vida: "Calcula con [C11](#/calculadora/C11) el calentador para tu casa. Pregunta en casa cuánto gas compran al mes y compáralo con tu cálculo.",
      err: ["Comprar un calentador muy pequeño para la familia: el agua no alcanza.", "Quitar el calentador de gas: conviene dejarlo como respaldo.", "Usar el precio del gas de otra región o de hace años."],
      ejer: [["¿Cuántos litros al día necesitan 4 personas a 50 L cada una?", "200 L."], ["¿Cuánta energía se necesita para calentar 100 L de 20 a 45 °C?", "100 × 25 × 1,163 = 2 907,5 Wh ≈ 2,9 kWh."], ["¿Cuántos kWh tiene un kg de gas LP?", "Unos 13,8 kWh."]],
      quiz: [
        { t: "num", p: "¿Cuántos litros de agua caliente al día necesitan 6 personas con 50 L cada una?", r: 300, u: "L", e: "6 × 50 = 300 L." },
        { t: "num", p: "¿Cuántos Wh hacen falta para calentar 200 L en 10 °C? (1,163 Wh por L·°C)", r: 2326, u: "Wh", e: "200 × 10 × 1,163 = 2 326 Wh." },
        { t: "om", p: "Un calentador solar bien dimensionado cubre del agua caliente del año…", o: ["60 – 85 %", "100 % siempre", "5 %", "200 %"], c: 0, e: "Por eso se conserva el respaldo de gas." },
        { t: "vf", p: "Un calentador solar suele recuperarse en 2 a 4 años.", c: true, e: "Y dura más de 15 años." },
        { t: "om", p: "El calentador de gas de respaldo se conecta…", o: ["En serie, después del solar", "Antes del tinaco", "Al medidor de luz", "No se conecta"], c: 0, e: "Así solo completa la temperatura." }
      ],
      res: ["Cada persona usa de 40 a 60 L de agua caliente al día.", "Energía = litros × ΔT × 1,163 Wh.", "Un kg de gas LP tiene unos 13,8 kWh.", "El calentador solar cubre 60–85 % y se recupera en 2–4 años.", "El calentador de gas se deja en serie como respaldo."]
    },
    {
      id: "5-4", t: "Secadores, cocinas y destiladores solares", d: "Usos rurales y comunitarios.", min: 30,
      preg: "En muchos pueblos se cocina con leña y el humo daña los pulmones. ¿Podría el Sol cocinar los frijoles?",
      obj: ["Describir cómo funcionan las cocinas, los secadores y los destiladores solares.", "Valorar sus beneficios en comunidades rurales."],
      txt: `La energía solar térmica no necesita tecnología complicada. Con cartón, aluminio, vidrio y pintura negra se pueden hacer aparatos muy útiles, sobre todo en comunidades rurales.

## Cocinas y hornos solares
Usan tres principios:
1. **Concentrar** la luz con superficies reflejantes (aluminio, espejos).
2. **Absorber** con recipientes y superficies **negras**.
3. **Retener** el calor con vidrio o plástico transparente y aislamiento (efecto invernadero).

Tipos:
- **Caja:** una caja aislada con tapa de vidrio y reflectores; llega a 80–150 °C. Cocina lento, como una olla de cocción lenta: frijoles, arroz, verduras, pan.
- **Panel:** reflectores plegables alrededor de una olla dentro de una bolsa transparente; barata y ligera.
- **Parabólica:** un plato reflejante que concentra la luz en un punto; llega a más de 200 °C y permite freír o hervir rápido. Requiere cuidado: el punto focal quema.

Beneficios: ahorro de leña o gas, menos deforestación, **menos humo dentro de la casa** (que causa enfermedades respiratorias, sobre todo en mujeres y niños) y menos tiempo dedicado a juntar leña. Limitaciones: solo funciona con sol, cocina más lento y requiere cambiar costumbres.

## Secadores solares
Sirven para deshidratar frutas, chiles, café, cacao, granos, hierbas o pescado. El aire entra por abajo, se calienta en un colector negro y sube por **convección** a una cámara con charolas donde están los alimentos, protegidos del polvo, los insectos y la lluvia.
- Secan más rápido e higiénicamente que al aire libre.
- Conservan mejor el color y los nutrientes.
- Permiten a productores vender un producto de más valor.

## Destiladores solares
Producen agua potable a partir de agua salada o contaminada. El agua se pone en una charola negra bajo un vidrio inclinado; el Sol la evapora, el vapor se condensa en el vidrio frío y escurre a un canal de recolección. Las sales, el lodo y muchos contaminantes se quedan abajo.
- Producen de 3 a 5 litros por m² al día en buen sol.
- Son útiles en costas o zonas sin agua potable.
[Mária Telkes](#/personajes/telkes) diseñó destiladores solares para balsas salvavidas.

## Otros usos
Calefacción de albercas con colectores de plástico, invernaderos solares para cultivos en zonas frías y calentamiento de aire para edificios.`,
      idea: "Con reflectores, superficies negras y vidrio, el Sol cocina (80–200 °C), seca alimentos de forma higiénica y destila agua (3–5 L por m² al día). En comunidades rurales ahorra leña y reduce el humo dentro de la casa.",
      mx: "En México, millones de personas todavía cocinan con leña, sobre todo en zonas rurales del sur y centro. Programas de estufas ahorradoras y cocinas solares buscan reducir el humo y la deforestación. En la costa, los secadores solares ayudan a productores de café, cacao, chile y pescado.",
      exp: "e-cocina",
      vida: "Construye la [cocina solar de cartón](#/experimento/e-cocina) y calienta agua o derrite queso en un día soleado. Anota la temperatura cada 10 minutos.",
      err: ["Mirar directamente el punto focal de una cocina parabólica: puede dañar los ojos.", "Esperar que una cocina solar funcione igual de rápido que una estufa de gas.", "Pensar que el agua destilada al sol elimina absolutamente todos los contaminantes químicos volátiles."],
      ejer: [["¿Qué tres principios usa una cocina solar?", "Concentrar la luz, absorberla con superficies negras y retener el calor."], ["¿Qué ventaja tiene un secador solar frente a secar al aire libre?", "Seca más rápido, protege de polvo e insectos y conserva mejor el producto."], ["¿Cuánta agua produce un destilador solar por m² al día?", "De 3 a 5 litros con buen sol."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de cocina solar alcanza más temperatura?", o: ["Parabólica", "De caja", "De panel", "Todas igual"], c: 0, e: "Concentra la luz en un punto." },
        { t: "vf", p: "Cocinar con el Sol reduce el humo dentro de las casas.", c: true, e: "Y la deforestación por leña." },
        { t: "om", p: "En un destilador solar, el agua limpia se obtiene…", o: ["Al condensarse el vapor en el vidrio", "Filtrándola con arena", "Con electricidad", "Hirviéndola con gas"], c: 0, e: "Las sales se quedan abajo." },
        { t: "om", p: "En un secador solar el aire caliente sube por…", o: ["Convección", "Magnetismo", "Electricidad", "Presión del viento"], c: 0, e: "El aire caliente es menos denso." },
        { t: "om", p: "¿Por qué los recipientes de una cocina solar son negros?", o: ["Porque absorben más radiación", "Por estética", "Para reflejar la luz", "Para enfriar"], c: 0, e: "El negro absorbe casi toda la luz." }
      ],
      res: ["Las cocinas solares concentran, absorben y retienen el calor.", "Las de caja cocinan lento; las parabólicas llegan a más de 200 °C.", "Los secadores solares deshidratan alimentos de forma higiénica.", "Los destiladores producen 3–5 L de agua por m² al día.", "En comunidades rurales ahorran leña y reducen el humo."]
    },
    {
      id: "5-5", t: "Concentración solar a gran escala", d: "Torres, canales parabólicos, sales fundidas.", min: 30,
      preg: "¿Se puede producir electricidad con el Sol de noche sin baterías?",
      obj: ["Describir las tecnologías de concentración solar de potencia.", "Explicar cómo el almacenamiento térmico con sales fundidas permite generar de noche."],
      txt: `La **concentración solar de potencia** (CSP, o termosolar) usa miles de espejos para concentrar la luz del Sol, calentar un fluido a varios cientos de grados y producir **vapor que mueve una turbina** con un generador, igual que una central térmica, pero sin quemar combustible.

## Las tecnologías
1. **Canales parabólicos:** filas de espejos curvos en forma de canal que concentran la luz en un tubo por donde circula aceite térmico a unos 390 °C. Es la tecnología más usada.
2. **Torre central:** miles de espejos planos (**helióstatos**) que siguen al Sol reflejan la luz hacia un receptor en lo alto de una torre, que puede alcanzar más de 550 °C.
3. **Fresnel lineal:** espejos casi planos en filas que concentran la luz en un tubo elevado; más sencilla y barata, menos eficiente.
4. **Discos parabólicos:** platos con un motor en el foco; poco usados comercialmente.

## La gran ventaja: almacenar el calor
Guardar **calor** es más barato que guardar electricidad. Muchas plantas calientan **sales fundidas** (una mezcla de nitratos de sodio y potasio) a 290–565 °C y las guardan en enormes tanques aislados. Después del atardecer, las sales calientes producen vapor y la planta **sigue generando durante 6 a 15 horas**. Así responde a la pregunta inicial: sí, con almacenamiento térmico.

## Requisitos
- Necesita **radiación directa** muy alta y cielos despejados: desiertos (solo aprovecha la luz directa, no la difusa).
- Mucho terreno plano.
- Agua para limpiar espejos y, en algunos diseños, para enfriar (se pueden usar sistemas de enfriamiento en seco).

## Costo y comparación
Durante años fue más cara que la fotovoltaica. Con la caída del precio de paneles y baterías, la fotovoltaica con baterías compite con la CSP en muchos lugares. Aun así, la CSP con sales es interesante para dar energía **firme** de noche y para **calor industrial** de alta temperatura.

## Dónde existen
España, Estados Unidos, Marruecos (complejo Noor, en Ouarzazate), Chile (Cerro Dominador, en el desierto de Atacama), Emiratos Árabes Unidos, China y Sudáfrica tienen plantas comerciales.

## Calor solar para la industria
Además de electricidad, los concentradores pequeños pueden dar vapor o agua muy caliente a fábricas de alimentos, lácteos, textiles o químicas, sustituyendo gas o diésel.`,
      idea: "La concentración solar usa espejos para calentar un fluido, hacer vapor y mover una turbina. Con sales fundidas guarda el calor y genera de 6 a 15 horas después del atardecer, pero necesita desiertos con mucha radiación directa.",
      mx: "El noroeste de México (desiertos de Sonora y Chihuahua) tiene radiación directa excelente para concentración solar. Ha habido estudios y proyectos piloto, y empresas mexicanas fabrican concentradores para calor industrial; aún no hay grandes plantas comerciales de CSP.",
      vida: "Busca imágenes de la torre de Cerro Dominador (Chile) o del complejo Noor (Marruecos). Explica en un párrafo cómo pueden generar electricidad de noche.",
      err: ["Confundir la concentración solar con la fotovoltaica.", "Pensar que la CSP funciona bien en lugares nublados: necesita radiación directa.", "Creer que solo las baterías químicas pueden guardar energía solar."],
      ejer: [["¿Qué guarda el calor en una planta termosolar?", "Las sales fundidas en tanques aislados."], ["¿Cómo se llaman los espejos que siguen al Sol en una torre?", "Helióstatos."], ["¿Qué tipo de radiación aprovecha la CSP?", "Solo la directa."]],
      quiz: [
        { t: "om", p: "Una planta termosolar produce electricidad con…", o: ["Vapor que mueve una turbina", "Celdas de silicio", "Viento", "Baterías químicas"], c: 0, e: "Como una central térmica, pero sin combustible." },
        { t: "om", p: "Las sales fundidas sirven para…", o: ["Guardar calor y generar de noche", "Limpiar los espejos", "Enfriar la turbina", "Sazonar"], c: 0, e: "Permiten generar 6–15 horas después del atardecer." },
        { t: "vf", p: "La concentración solar funciona bien con luz difusa en días nublados.", c: false, e: "Necesita radiación directa." },
        { t: "om", p: "¿Qué tecnología concentra la luz en un receptor en lo alto de una torre?", o: ["Torre central con helióstatos", "Canal parabólico", "Panel bifacial", "Microinversor"], c: 0, e: "Puede pasar de 550 °C." },
        { t: "om", p: "¿Dónde conviene construir una planta de concentración solar?", o: ["En un desierto muy soleado", "En una selva lluviosa", "En una ciudad nublada", "Bajo tierra"], c: 0, e: "Requiere mucha radiación directa." }
      ],
      res: ["La CSP concentra luz con espejos para hacer vapor y mover turbinas.", "Tecnologías: canal parabólico, torre, Fresnel y disco.", "Con sales fundidas genera de noche durante horas.", "Necesita desiertos con mucha radiación directa.", "También sirve para calor industrial."]
    },
    {
      id: "5-6", t: "Instalación y mantenimiento", d: "Agua dura, sarro, heladas, presión.", min: 30,
      preg: "Tu calentador solar ya no calienta como antes. ¿Qué pudo haber pasado?",
      obj: ["Describir los requisitos de instalación de un calentador solar.", "Aplicar el mantenimiento básico y resolver problemas comunes."],
      txt: `## Instalación correcta
1. **Orientación al sur** e **inclinación** cercana a la latitud (la estructura suele venir fija a 35–45° para favorecer el invierno, cuando más agua caliente se necesita).
2. **Sin sombras** de 9 a 15 h.
3. **Tinaco por encima del termotanque** en los de baja presión, con al menos unos 50 cm de diferencia, para que el agua fluya.
4. **Tubería aislada** desde el tanque hasta la casa, y lo más corta posible, para no perder calor.
5. **Válvulas:** de paso para aislar el equipo, de alivio de presión y, de preferencia, una mezcladora.
6. **Anclaje** contra el viento, sobre todo en zonas de huracanes.
7. **Calentador de gas en serie** como respaldo (el agua solar entra a la entrada de agua fría del de gas).
8. Que la instale personal con experiencia y que respete las instrucciones del fabricante y la garantía.

## El enemigo: el sarro
En muchas ciudades de México el agua es **dura**: tiene mucho calcio y magnesio. Al calentarse, esos minerales se depositan como **sarro** dentro de los tubos y del tanque, reducen el paso de agua y la transferencia de calor. Prevención y solución:
- Purgar el tanque periódicamente (abrir la válvula de drenaje para sacar sedimentos).
- Usar **ánodos de sacrificio** (barras de magnesio que protegen el tanque de la corrosión), que se cambian cada 1 o 2 años.
- En agua muy dura, considerar un **suavizador** o equipos con intercambiador de calor (el agua de la casa no pasa por los tubos).
- Desincrustar con productos adecuados según el fabricante.

## Heladas
En zonas frías (norte, sierra, altiplano), el agua puede congelarse en las noches de invierno, expandirse y **romper tubos**. Soluciones: equipos con protección anticongelante, sistemas con intercambiador y líquido anticongelante, o vaciar el colector si hay helada fuerte.

## Mantenimiento básico
| Cada cuánto | Qué hacer |
|---|---|
| Cada 1–3 meses | Limpiar el polvo de los tubos o el vidrio (desde un lugar seguro) |
| Cada 6 meses | Revisar fugas, conexiones y aislamiento de la tubería |
| Cada 6–12 meses | Purgar el tanque y revisar el ánodo |
| Después de granizo | Revisar tubos rotos y cambiarlos |

## Problemas comunes
- **No calienta:** sombra nueva, tubos sucios o rotos, aire en la tubería, sarro, tinaco a poca altura.
- **Poca presión:** sarro, tinaco bajo, tubería larga o delgada.
- **Fugas:** empaques gastados, tubos rotos, heladas.
- **Agua tibia en la mañana:** tanque pequeño para la familia o mucho uso en la noche.

## Seguridad
Subir al techo tiene riesgo de caída: hazlo solo con acceso seguro y acompañado, o pide a un técnico. El agua del tanque puede salir a más de 60 °C: cuidado con las quemaduras.`,
      idea: "Un calentador solar se instala al sur, sin sombras, con el tinaco por encima y tubería aislada. El sarro del agua dura es su principal enemigo: purga el tanque, cambia el ánodo y limpia los tubos; en zonas frías protégelo de las heladas.",
      mx: "Muchas ciudades de México tienen agua dura (por ejemplo, partes del Bajío, el norte y la península de Yucatán). Pregunta al proveedor si el equipo es adecuado para el agua de tu zona y si incluye ánodo de sacrificio.",
      vida: "Haz un calendario de mantenimiento para un calentador solar con las tareas de la tabla y pégalo cerca del calentador de tu casa (o de un vecino).",
      err: ["Subir al techo a limpiar sin seguridad.", "No purgar nunca el tanque en zonas de agua dura.", "Instalar el tinaco más bajo que el calentador."],
      ejer: [["¿Qué es el sarro y por qué afecta al calentador?", "Depósitos de calcio y magnesio que reducen el paso de agua y la transferencia de calor."], ["¿Para qué sirve el ánodo de sacrificio?", "Para proteger el tanque de la corrosión."], ["¿Qué puede pasar con una helada?", "El agua se congela, se expande y rompe los tubos."]],
      quiz: [
        { t: "om", p: "¿Cuál es el principal enemigo de un calentador solar en zonas de agua dura?", o: ["El sarro", "El viento", "La luz ultravioleta", "La electricidad"], c: 0, e: "Se forma al calentar el agua con muchos minerales." },
        { t: "vf", p: "En un calentador de baja presión, el tinaco debe estar por encima del termotanque.", c: true, e: "El agua fluye por gravedad." },
        { t: "om", p: "En zonas frías, una helada puede…", o: ["Romper los tubos", "Mejorar el rendimiento", "Limpiar el sarro", "Producir electricidad"], c: 0, e: "El agua se expande al congelarse." },
        { t: "om", p: "¿Qué hay que hacer cada 6 a 12 meses?", o: ["Purgar el tanque y revisar el ánodo", "Cambiar todos los tubos", "Pintar el tanque", "Nada"], c: 0, e: "Así se sacan los sedimentos." },
        { t: "om", p: "Si el calentador deja de calentar, una causa posible es…", o: ["Una sombra nueva o tubos rotos", "Demasiado sol", "Que el gas está barato", "La hora de verano"], c: 0, e: "Revisa sombras, tubos, sarro y aire en la tubería." }
      ],
      res: ["Se instala al sur, sin sombras, con el tinaco por encima.", "La tubería debe ir aislada y ser corta.", "El sarro se combate purgando, con ánodo y suavizador.", "En zonas frías hay que protegerlo de heladas.", "Limpia, revisa fugas y cambia tubos rotos; sube al techo con seguridad."]
    }
  ]
});
