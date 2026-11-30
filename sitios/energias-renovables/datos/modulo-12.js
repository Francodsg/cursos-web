// M12. Paneles solares para un negocio
registrarModulo({
  id: "m12", n: 12, nivel: 5, titulo: "Paneles solares para un negocio", quizMin: 30, quizN: 20, minEsperado: 485,
  vig: "tarifas comerciales e industriales, cargos por demanda, reglas fiscales (LISR, IVA, CFDI) y financiamientos cambian; verifica con CFE, SAT y tu contador",
  objetivo: "Analizar las tarifas comerciales e industriales de CFE, dimensionar un sistema para un negocio, calcular su retorno con indicadores financieros, conocer los aspectos fiscales y de financiamiento y aplicarlo en tres casos prácticos.",
  clave: "negocio empresa comercio industria tarifa pdbt gdbt gdmto gdmth demanda punta retorno vpn tir deduccion isr factura cfdi financiamiento ppa caso tortilleria restaurante hotel nave industrial bombeo",
  actividades: ["Calcular el retorno de un negocio con [C14](#/calculadora/C14).", "Comparar el costo nivelado del sistema con el precio de la energía del negocio usando [C15](#/calculadora/C15).", "Preparar una propuesta solar para un negocio real (base del proyecto B de M14)."],
  ejemplos: ["Una tortillería que consume 3 000 kWh al mes con energía a 3,5 $/kWh puede recuperar un sistema de 20 kWp en unos 3 años.", "Una nave industrial en GDMTH reduce su cargo por demanda solo si el sistema produce durante su pico de consumo."],
  sims: ["S12"], calcs: ["C9", "C14", "C15"], gen: ["payback", "produccion", "dimension", "factorPlanta"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min) con cálculos de retorno y dimensionamiento comercial. Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Por qué la solar conviene mucho a un negocio que trabaja de día?", o: ["Porque usa la energía cuando se produce (autoconsumo)", "Porque de día no se cobra la luz", "Porque el sol da más de noche", "Porque CFE regala paneles"], c: 0, e: "El consumo coincide con la producción.", lec: "12-2" },
    { t: "vf", p: "La deducción fiscal del equipo solar aplica igual a una persona física sin actividad empresarial que a una empresa.", c: false, e: "Aplica a contribuyentes con actividad empresarial y con requisitos: consulta a tu contador.", lec: "12-6" }
  ],
  lecciones: [
    {
      id: "12-1", t: "Tarifas de negocio", d: "PDBT, GDBT, GDMTO, GDMTH; cargo por demanda y horarios base, intermedio y punta.", min: 45, e: true,
      preg: "¿Por qué una tiendita paga el kWh mucho más caro que una casa, y por qué una fábrica paga además por «demanda»?",
      obj: ["Distinguir las principales tarifas comerciales e industriales de CFE.", "Explicar los cargos por energía, por demanda y por horario."],
      txt: `> ⚠ Las tarifas de CFE para negocios cambian **cada mes** y varían por región. Los nombres y la lógica son los vigentes según la revisión del curso ({{FECHA}}); verifica los precios actuales en la página de tarifas de CFE.

## Por qué los negocios pagan más
Las tarifas **domésticas** (1 a 1F) tienen **subsidio** del gobierno en sus primeros escalones. Las tarifas de **negocios** (comerciales, de servicios e industriales) **no tienen subsidio**: pagan el costo completo de generar, transmitir y distribuir la energía. Por eso, cada kWh que un negocio genera con paneles vale mucho más que en una casa típica, y el retorno suele ser mejor.

## Las tarifas principales (lógica general)
| Tarifa | Para quién | Qué cobra |
|---|---|---|
| **PDBT** (pequeña demanda en baja tensión) | Comercios y servicios pequeños, hasta unos 25 kW de demanda | Energía (kWh) y cargos fijos |
| **GDBT** (gran demanda en baja tensión) | Negocios medianos en baja tensión, más de 25 kW | Energía y **demanda** (kW) |
| **GDMTO** (gran demanda en media tensión ordinaria) | Negocios con subestación propia, menos de cierta demanda | Energía y demanda |
| **GDMTH** (gran demanda en media tensión horaria) | Industrias y comercios grandes | Energía **por horario** (base, intermedio, punta) y demanda |
| **RABT / RAMT** | Riego agrícola | Energía (con esquemas especiales) |
| **APBT / APMT** | Alumbrado público | Energía |
(Hay otras para casos especiales; verifica la clasificación de tu servicio en el recibo.)

## Los tres tipos de cargo
1. **Energía (kWh):** lo que consumes. En GDMTH tiene **tres precios** según la hora:
   - **Base:** madrugada, el más barato.
   - **Intermedio:** buena parte del día.
   - **Punta:** las horas de mayor demanda de la red (generalmente al final de la tarde y la noche, según región y temporada), el más caro.
2. **Demanda (kW):** se cobra la **potencia máxima** que usó el negocio en un intervalo corto (por ejemplo, 15 minutos) durante el periodo, aunque sea un solo momento. Se paga por **capacidad** de la red reservada para ti.
3. **Cargos fijos, de distribución, de transmisión** y otros que aparecen desglosados en el recibo.

## El factor de potencia
Los negocios con motores también deben cuidar su **factor de potencia**: si es bajo (normalmente menos de 0,9), CFE aplica un recargo; si es alto, una bonificación. Se corrige con capacitores.

## Qué significa para los paneles
- **Energía:** los paneles reducen los kWh comprados, sobre todo en horas **intermedias** (de día).
- **Demanda:** los paneles **solo reducen la demanda** si el pico del negocio ocurre a horas de sol y el sol no está nublado en ese momento. Si el pico es en la noche, los paneles casi no la reducen; ahí ayudan las **baterías** (lección 12.3).
- **Punta:** en muchas regiones la punta es al anochecer, cuando ya no hay sol.

## Respuesta a la pregunta
La tiendita no tiene subsidio (PDBT), y la fábrica paga además por la potencia máxima que reserva en la red (demanda).`,
      idea: "Las tarifas de negocio no tienen subsidio: PDBT (comercios pequeños), GDBT, GDMTO y GDMTH (con horarios base, intermedio y punta). Se cobra energía, demanda (potencia máxima) y cargos fijos. Los paneles reducen sobre todo la energía de día; la demanda solo si el pico ocurre con sol.",
      mx: "En tu recibo comercial o industrial de CFE aparece la tarifa (PDBT, GDBT, GDMTO, GDMTH…), la demanda máxima en kW, los kWh por horario y el factor de potencia. Consulta los precios vigentes de tu región en la página de tarifas de CFE.",
      calc: "C14",
      vida: "Consigue el recibo de un negocio (de tu familia o uno ficticio). Identifica la tarifa, los kWh del periodo, la demanda máxima y el precio promedio por kWh (total ÷ kWh).",
      err: ["Usar las tarifas domésticas para calcular el ahorro de un negocio.", "Pensar que los paneles siempre reducen el cargo por demanda.", "Ignorar el factor de potencia."],
      ejer: [["¿Qué tarifa usan típicamente los comercios pequeños?", "La PDBT."], ["¿Qué se cobra en el cargo por demanda?", "La potencia máxima usada en un intervalo corto durante el periodo."], ["¿Cuál es el horario más caro en GDMTH?", "El de punta."]],
      quiz: [
        { t: "om", p: "Las tarifas de negocio en México…", o: ["No tienen subsidio", "Tienen más subsidio que las domésticas", "Son gratuitas", "Solo cobran demanda"], c: 0, e: "Pagan el costo completo." },
        { t: "om", p: "La tarifa GDMTH cobra la energía…", o: ["Por horario: base, intermedio y punta", "Con un solo precio", "Solo en la noche", "Por número de focos"], c: 0, e: "Es horaria." },
        { t: "vf", p: "Los paneles reducen el cargo por demanda aunque el pico del negocio sea a las 9 de la noche.", c: false, e: "A esa hora no hay sol." },
        { t: "om", p: "Un factor de potencia bajo provoca…", o: ["Un recargo en el recibo", "Una bonificación", "Más producción solar", "Menos IVA"], c: 0, e: "Se corrige con capacitores." },
        { t: "num", p: "Un negocio pagó 42 000 $ por 12 000 kWh. ¿Cuál es su precio promedio por kWh ($)?", r: 3.5, u: "", e: "42 000 ÷ 12 000 = 3,5 $/kWh." }
      ],
      res: ["Las tarifas de negocio no tienen subsidio.", "PDBT, GDBT, GDMTO y GDMTH son las principales.", "Se cobra energía, demanda y cargos fijos.", "GDMTH tiene precios base, intermedio y punta.", "Los paneles reducen la energía de día; la demanda, solo si el pico es con sol."]
    },
    {
      id: "12-2", t: "El perfil de consumo de un negocio", d: "Cuándo y cuánto consume; coincidencia con el sol.", min: 40, e: true,
      preg: "Una panadería trabaja de 4 a 10 de la mañana y un restaurante de 2 de la tarde a 11 de la noche. ¿A cuál le convienen más los paneles sin baterías?",
      obj: ["Construir y leer el perfil horario de consumo de un negocio.", "Evaluar cuánto coincide el consumo con la producción solar."],
      txt: `Para un negocio no basta saber **cuánto** consume: importa **cuándo**. El **perfil de consumo** muestra cómo cambia la demanda hora por hora y día por día.

## Cómo conocer el perfil
- **Recibo:** en tarifas horarias (GDMTH) aparecen los kWh por horario (base, intermedio, punta) y la demanda máxima.
- **Datos del medidor:** CFE puede proporcionar los registros de intervalos de 15 minutos del medidor en algunas tarifas; pídelos.
- **Medición propia:** un analizador de redes instalado por un electricista durante 1 a 2 semanas.
- **Inventario de equipos y horarios:** qué se enciende y a qué hora (como en la lección 2.4).

## Tres tipos de negocio
| Tipo | Horario de consumo | Coincidencia con el sol |
|---|---|---|
| **Diurno** (oficinas, escuelas, talleres, tortillerías, comercios de 9 a 19 h) | De día | **Alta**: gran autoconsumo |
| **Mixto** (supermercados, hoteles, hospitales, fábricas con turnos) | Todo el día, con pico variable | **Media** |
| **Nocturno** (bares, restaurantes de cena, panaderías de madrugada) | Noche o madrugada | **Baja**: depende de la medición neta o de baterías |

## La coincidencia y el esquema de contraprestación
- Con **medición neta**, lo que produces de día y no usas se guarda como saldo en kWh. La coincidencia importa menos (salvo por la demanda y las tarifas horarias).
- Con **facturación neta** o tarifas horarias, la coincidencia importa mucho: lo que entregas vale menos y lo que compras de noche (o en punta) vale más.

## Respuesta a la pregunta
A un negocio con consumo de día (más parecido a una oficina) le convienen más; entre los dos, la **panadería** tiene una parte de su consumo en la mañana con sol (7 a 10 h), mientras que el restaurante consume sobre todo de tarde y noche. Con medición neta ambos pueden aprovechar, pero en tarifas horarias el restaurante necesitaría baterías para mover energía a la noche.

## El autoconsumo
> **Autoconsumo (%) = energía solar usada directamente ÷ energía solar producida × 100**

Cuanto mayor es el autoconsumo, mejor el retorno en esquemas donde lo entregado vale menos.

## Mover consumos al sol
Muchos negocios pueden **mover** cargas a las horas de sol para aumentar el autoconsumo:
- Bombear agua o llenar cisternas a mediodía.
- Programar hornos, lavadoras industriales o compresores.
- Preenfriar cámaras frigoríficas antes de la tarde.
- Cargar vehículos eléctricos de reparto de día.

## Fines de semana y vacaciones
Si el negocio cierra los domingos o en vacaciones, la producción de esos días se entrega a la red. Considéralo al dimensionar.`,
      idea: "Importa cuándo consume el negocio: los de horario diurno coinciden con el sol y tienen alto autoconsumo; los nocturnos dependen de la medición neta o de baterías. Mover cargas a las horas de sol aumenta el autoconsumo y el retorno.",
      mx: "Muchos pequeños negocios mexicanos (tortillerías, talleres, tiendas, escuelas, consultorios) trabajan de día, lo que los hace muy buenos candidatos para paneles sin baterías.",
      vig: true,
      form: [["Autoconsumo (%) = solar usada directamente ÷ solar producida × 100", "Indicador de coincidencia."]],
      ej: { enun: "Un taller produce 1 200 kWh solares al mes y de ellos usa directamente 1 020 kWh. ¿Cuál es su autoconsumo?", pasos: ["Energía solar producida = 1 200 kWh; usada directamente = 1 020 kWh.", "Autoconsumo = 1 020 ÷ 1 200 × 100 = 85 %.", "Energía entregada a la red = 1 200 − 1 020 = 180 kWh."], res: "85 % de autoconsumo: casi toda la energía solar se usa en el taller." },
      sim: "S12",
      vida: "Elige un negocio de tu colonia y dibuja su perfil de consumo hora por hora (estimado) sobre la curva de producción solar. ¿Qué cargas podría mover a mediodía?",
      err: ["Dimensionar un negocio solo con el total de kWh sin ver los horarios.", "Olvidar los días en que el negocio cierra.", "Pensar que un negocio nocturno no puede usar paneles."],
      ejer: [["¿Qué tipo de negocio tiene mayor coincidencia con el sol?", "El de horario diurno."], ["Producción de 800 kWh y uso directo de 600 kWh. ¿Autoconsumo?", "75 %."], ["Nombra dos cargas que se pueden mover a mediodía.", "Bombeo de agua, hornos, lavadoras, compresores, preenfriado, carga de vehículos."]],
      quiz: [
        { t: "om", p: "¿Qué negocio coincide mejor con la producción solar?", o: ["Una oficina de 9 a 18 h", "Un bar nocturno", "Una panadería de madrugada", "Un antro"], c: 0, e: "Consume de día." },
        { t: "num", p: "Un negocio produce 2 000 kWh solares y usa directamente 1 500. ¿Cuál es su autoconsumo en %?", r: 75, u: "%", e: "1 500 ÷ 2 000 × 100 = 75 %." },
        { t: "vf", p: "Con facturación neta conviene un autoconsumo alto.", c: true, e: "Lo entregado vale menos que lo comprado." },
        { t: "om", p: "Para conocer el perfil horario de un negocio se puede…", o: ["Instalar un analizador de redes o pedir los datos del medidor", "Adivinar", "Contar los clientes", "Ver el color del local"], c: 0, e: "Así se ve el consumo cada 15 minutos." },
        { t: "om", p: "Bombear agua a mediodía en vez de en la noche sirve para…", o: ["Aumentar el autoconsumo solar", "Subir la demanda nocturna", "Pagar más", "Nada"], c: 0, e: "Usa la energía cuando se produce." }
      ],
      res: ["Importa cuándo consume el negocio, no solo cuánto.", "Los negocios diurnos tienen alta coincidencia con el sol.", "Autoconsumo = solar usada directamente ÷ producida.", "Mover cargas a mediodía mejora el retorno.", "Considera fines de semana y vacaciones."]
    },
    {
      id: "12-3", t: "Dimensionamiento comercial", d: "Autoconsumo diurno; límites del techo y de la subestación.", min: 45, e: true,
      preg: "Una bodega consume 8 000 kWh al mes, tiene un techo enorme y una subestación de 75 kVA. ¿Pones todos los paneles que quepan?",
      obj: ["Dimensionar un sistema fotovoltaico para un negocio considerando consumo, horario, techo y red.", "Evaluar cuándo conviene agregar baterías para reducir la demanda o la punta."],
      txt: `El dimensionamiento de un negocio sigue los mismos pasos que el de una casa (lección 10.5), pero con más límites y más opciones.

## Paso 1: el objetivo
- **Cubrir el consumo anual** (con medición neta).
- **Cubrir el consumo diurno** (con facturación neta o para maximizar autoconsumo).
- **Reducir la demanda** o el consumo en **punta** (requiere analizar horarios y, a veces, baterías).
- **Cumplir metas** de energía limpia o de reducción de emisiones de la empresa.

## Paso 2: el cálculo base
> **kWp = energía anual a cubrir ÷ (HSP × 365 × PR)**

Ejemplo: bodega de 8 000 kWh al mes (96 000 kWh al año), en Nuevo León (≈ 5,2 HSP), PR 0,8:
96 000 ÷ (5,2 × 365 × 0,8) = 96 000 ÷ 1 518 ≈ **63 kWp**.

## Paso 3: los límites
1. **Techo:** área útil, tipo de lámina, capacidad de carga de la estructura (las naves industriales a veces no soportan peso extra sin refuerzo).
2. **Transformador o subestación:** la potencia del sistema no debe superar lo que la instalación y la red pueden manejar. En el ejemplo, una subestación de 75 kVA no podría recibir mucho más de unos 60 a 70 kW de inyección sin estudio y, quizá, sin ampliarla.
3. **Red de CFE:** sistemas grandes requieren **estudios** de interconexión y pueden necesitar obras.
4. **Límite legal** de la generación distribuida (lección 11.1): si se supera, se requiere permiso de generación.
5. **Presupuesto.**

## Respuesta a la pregunta
No necesariamente: aunque el techo dé para 200 kWp, la subestación de 75 kVA y el consumo limitan el sistema a unos 60 kWp, salvo que se amplíe la subestación y convenga vender excedentes.

## Paso 4: la demanda y la punta
Para reducir el **cargo por demanda**, el sistema debe producir **justo cuando ocurre el pico**. Con nubes, la producción puede caer de golpe en ese momento y el pico se cobra de todos modos. Por eso:
- Los paneles solos suelen reducir la demanda **poco y de forma incierta**.
- Una **batería** con control inteligente puede «recortar picos» (*peak shaving*) y descargarse en **punta**; se justifica si los cargos por demanda o punta son altos. Se analiza con datos de intervalos de 15 minutos.

## Paso 5: autoconsumo e inversores
- Usa inversores trifásicos si el servicio es trifásico.
- Distribuye la potencia entre varios inversores para tener respaldo si uno falla.
- Considera **limitadores de inyección** si no se permite o no conviene entregar a la red (algunos esquemas o redes saturadas).

## Paso 6: producción y ahorro
Calcula la producción anual, la energía autoconsumida, la entregada y el ahorro por cada tipo de cargo (energía, demanda, punta), y después el retorno (lección 12.5 y [C14](#/calculadora/C14)).`,
      idea: "En un negocio, kWp = energía a cubrir ÷ (HSP × 365 × PR), pero hay límites: techo y su estructura, transformador o subestación, red de CFE, límite legal y presupuesto. Los paneles reducen poco y de forma incierta la demanda; para recortar picos o punta se agregan baterías con control.",
      mx: "Muchos negocios medianos en México tienen subestación propia (tarifas GDMTO o GDMTH). Antes de dimensionar, revisa su capacidad en kVA y los datos de demanda de 15 minutos que puede proporcionar CFE.",
      vig: true,
      form: [["kWp = E anual ÷ (HSP × 365 × PR)", "Potencia necesaria."], ["kVA de la subestación ≥ potencia del sistema (con margen)", "Límite de la instalación."]],
      ej: { enun: "Una oficina consume 2 500 kWh al mes en Jalisco (5,8 HSP). Quiere cubrir el 90 %. ¿Cuántos kWp y paneles de 550 W?", pasos: ["Anual = 2 500 × 12 = 30 000 kWh; 90 % = 27 000 kWh.", "kWp = 27 000 ÷ (5,8 × 365 × 0,8) = 27 000 ÷ 1 693,6 ≈ 15,9 kWp.", "Paneles = 15 900 ÷ 550 = 28,9 → 29 paneles (15,95 kWp)."], res: "Unos 16 kWp con 29 paneles de 550 W." },
      calc: "C14",
      vida: "Para un negocio ficticio de 5 000 kWh al mes en tu estado, calcula los kWp necesarios y el área de techo. Luego anota qué otros límites revisarías antes de decidir.",
      err: ["Llenar todo el techo sin revisar la subestación ni el consumo.", "Prometer una gran reducción de demanda solo con paneles.", "Olvidar el límite legal de la generación distribuida."],
      ejer: [["Un negocio consume 60 000 kWh al año con 5,5 HSP y PR 0,8. ¿kWp?", "60 000 ÷ 1 606 ≈ 37,4 kWp."], ["¿Qué limita la potencia que puede inyectar un negocio con subestación propia?", "La capacidad de la subestación (kVA) y la red."], ["¿Qué hace el recorte de picos con baterías?", "Descarga la batería en los momentos de máxima demanda para reducir el cargo por demanda."]],
      quiz: [
        { t: "num", p: "Un negocio necesita cubrir 48 000 kWh al año con 5 HSP y PR 0,8. ¿Cuántos kWp?", r: 32.88, u: "kWp", tol: 0.03, e: "48 000 ÷ (5 × 365 × 0,8) = 32,9 kWp." },
        { t: "om", p: "¿Qué puede limitar el tamaño del sistema de una nave industrial?", o: ["El techo, la subestación y la red", "El color de la lámina", "El número de empleados", "El logotipo"], c: 0, e: "Y el límite legal y el presupuesto." },
        { t: "vf", p: "Los paneles por sí solos garantizan reducir el cargo por demanda.", c: false, e: "Depende de que haya sol justo en el pico." },
        { t: "om", p: "Para reducir el consumo en punta (al anochecer) conviene…", o: ["Agregar baterías con control", "Más paneles orientados al norte", "Apagar el inversor", "Nada"], c: 0, e: "La punta suele ser sin sol." },
        { t: "om", p: "Un limitador de inyección sirve para…", o: ["Evitar entregar energía a la red cuando no conviene o no se permite", "Producir más", "Cobrar a CFE", "Medir el viento"], c: 0, e: "Ajusta la producción al consumo." }
      ],
      res: ["kWp = energía a cubrir ÷ (HSP × 365 × PR).", "Límites: techo, subestación, red, ley y presupuesto.", "Los paneles reducen poco y de forma incierta la demanda.", "Las baterías recortan picos y punta si conviene.", "Usa inversores adecuados y, si hace falta, limitadores de inyección."]
    },
    {
      id: "12-4", t: "Costos y economía de escala", d: "Precio por Wp según tamaño; estructuras para naves y estacionamientos.", min: 35,
      preg: "Si un sistema de 4 kWp para una casa cuesta unos 20 000 $ por kWp, ¿cuánto cuesta por kWp uno de 200 kWp para una fábrica?",
      obj: ["Explicar la economía de escala en los sistemas fotovoltaicos.", "Identificar los costos particulares de los proyectos comerciales e industriales."],
      txt: `> ⚠ Los precios son **rangos ilustrativos** (revisión: {{FECHA}}). Pide cotizaciones actuales.

## La economía de escala
Muchos costos de un proyecto son **fijos** o crecen menos que el tamaño: visita técnica, ingeniería, trámite, traslado de personal y equipo, monitoreo. Además, los equipos grandes (inversores trifásicos de 50 a 100 kW) cuestan menos por kW que los pequeños, y los volúmenes de compra permiten mejores precios. Por eso:
> **Mientras más grande el sistema, menor el costo por kWp.**

| Tamaño | Costo orientativo por kWp (con IVA) |
|---|---|
| Residencial (2 – 10 kWp) | ≈ 16 000 – 28 000 $ |
| Comercial pequeño (10 – 50 kWp) | ≈ 14 000 – 22 000 $ |
| Comercial e industrial (50 – 500 kWp) | ≈ 11 000 – 18 000 $ |
| Más grande (en suelo o naves enormes) | Menos aún |
(Ilustrativo; verifica con cotizaciones. Los negocios suelen recuperar el IVA, lección 12.6.)

Respuesta a la pregunta: probablemente bastante menos por kWp, quizá 12 000 a 16 000 $, aunque depende de la estructura, la marca y la ubicación.

## Costos particulares de los negocios
1. **Estructuras para naves industriales:** fijación a lámina (KR-18, zintro), a veces con refuerzo de la estructura del edificio, que puede ser caro. Hay que revisar la **capacidad de carga** con un ingeniero estructural.
2. **Estacionamientos solares (carports):** estructuras altas de acero que además dan **sombra** a los autos y a los clientes; cuestan más por kWp, pero aprovechan espacio y dan otro beneficio.
3. **Sistemas en suelo:** si hay terreno disponible; requieren cimentación, cerca y caminos.
4. **Obras eléctricas:** conexiones en media tensión, transformadores, tableros grandes, celdas de protección.
5. **Estudios de interconexión** y, en su caso, obras que pida CFE.
6. **Verificación** (UVIE), seguros y fianzas para proyectos grandes.
7. **Monitoreo avanzado** y, a veces, contratos de **operación y mantenimiento**.
8. **Ingeniería**: memoria de cálculo estructural y eléctrica.

## Tiempos de instalación
Un sistema comercial de 50 kWp puede instalarse en una a tres semanas; uno industrial de cientos de kWp, en uno a tres meses, sin contar los trámites. Planea la obra para no afectar la operación del negocio (trabajos en fin de semana o por zonas).

## Más allá del precio inicial
Compara siempre el **costo por kWh** producido en la vida del sistema (lección 10.7) y la calidad: en un negocio, una falla larga cuesta dinero. Pide garantías de desempeño y tiempos de respuesta en el contrato de mantenimiento.`,
      idea: "Por la economía de escala, los sistemas grandes cuestan menos por kWp (orientativo: 11 000–18 000 $/kWp en proyectos comerciales e industriales frente a 16 000–28 000 en casas). Los negocios tienen costos propios: estructuras para naves o estacionamientos, obras eléctricas, estudios, verificación y mantenimiento.",
      mx: "En México se han vuelto comunes los estacionamientos solares en plazas comerciales, universidades y oficinas: generan energía y dan sombra a los autos. Las naves industriales del Bajío y el norte tienen enormes techos de lámina aprovechables, si su estructura lo permite.",
      vig: "los rangos de costo por kWp son ilustrativos: pide cotizaciones actuales",
      form: [["$/kWp = precio ÷ kWp", "Comparación entre propuestas."]],
      ej: { enun: "Una propuesta de 120 kWp cuesta 1 680 000 $. Otra de 150 kWp cuesta 1 950 000 $. ¿Cuál es más barata por kWp?", pasos: ["A: 1 680 000 ÷ 120 = 14 000 $/kWp.", "B: 1 950 000 ÷ 150 = 13 000 $/kWp."], res: "B es más barata por kWp; revisa que el consumo y la subestación justifiquen 150 kWp." },
      calc: "C15",
      vida: "Busca fotos de un estacionamiento solar en México y describe dos beneficios además de la electricidad. Estima cuántos kWp caben en un estacionamiento de 40 cajones (≈ 12,5 m² por cajón).",
      err: ["Usar costos residenciales para estimar un proyecto industrial.", "No revisar la estructura de la nave antes de cargarla con paneles.", "Olvidar las obras eléctricas y los estudios de interconexión."],
      ejer: [["¿Por qué baja el costo por kWp en sistemas grandes?", "Porque los costos fijos se reparten y los equipos grandes cuestan menos por kW."], ["Nombra dos costos particulares de un proyecto industrial.", "Refuerzo de la estructura, obras en media tensión, estudios de interconexión, verificación, ingeniería."], ["¿Qué beneficio adicional da un estacionamiento solar?", "Sombra para los autos y los clientes."]],
      quiz: [
        { t: "om", p: "En sistemas más grandes, el costo por kWp…", o: ["Baja", "Sube siempre", "Es igual", "Se duplica"], c: 0, e: "Es la economía de escala." },
        { t: "num", p: "Un sistema de 80 kWp cuesta 1 120 000 $. ¿Cuál es su costo por kWp?", r: 14000, u: "", e: "1 120 000 ÷ 80 = 14 000 $/kWp." },
        { t: "vf", p: "Antes de instalar en una nave industrial hay que revisar la capacidad de carga de su estructura.", c: true, e: "Puede requerir refuerzo." },
        { t: "om", p: "Un estacionamiento solar…", o: ["Genera energía y da sombra", "Solo sirve de adorno", "No necesita estructura", "Funciona de noche sin baterías"], c: 0, e: "Aprovecha espacio y da otro beneficio." },
        { t: "om", p: "Para un negocio, además del precio, hay que comparar…", o: ["Costo por kWh, garantías y tiempos de respuesta del mantenimiento", "Solo el color de los paneles", "El número de camiones", "Nada"], c: 0, e: "Una falla larga cuesta dinero." }
      ],
      res: ["Los sistemas grandes cuestan menos por kWp.", "Rango orientativo comercial e industrial: 11 000–18 000 $/kWp.", "Las naves pueden requerir refuerzo estructural.", "Los estacionamientos solares dan energía y sombra.", "Compara costo por kWh, garantías y mantenimiento."]
    },
    {
      id: "12-5", t: "Retorno de inversión", d: "Periodo de recuperación, VPN, TIR, LCOE propio, sensibilidad a la tarifa.", min: 50, e: true,
      preg: "El dueño de una empresa pregunta: «¿esto me deja más que invertir el dinero en el banco al 10 %?». ¿Cómo le respondes con números?",
      obj: ["Calcular el periodo de recuperación, el VPN, la TIR y el costo nivelado de un sistema comercial.", "Hacer un análisis de sensibilidad a la tarifa, la producción y el costo."],
      txt: `## Los cuatro indicadores
### 1. Periodo de recuperación (payback)
> **Años ≈ inversión neta ÷ ahorro anual**
Fácil de entender, pero no considera lo que pasa después de recuperar ni el valor del dinero en el tiempo.

### 2. Valor presente neto (VPN)
Trae al presente todos los flujos de dinero (inversión negativa al inicio y ahorros positivos cada año), descontados con una **tasa de descuento** (el rendimiento que la empresa exige o podría obtener en otra inversión):
> **VPN = −inversión + Σ ahorroₜ ÷ (1 + tasa)ᵗ**
- **VPN > 0:** el proyecto rinde más que la tasa de descuento → **conviene**.
- **VPN < 0:** rinde menos → no conviene con esos supuestos.

### 3. Tasa interna de retorno (TIR)
Es la tasa de descuento que hace el VPN igual a cero: el **rendimiento anual** equivalente del proyecto.
- Si la **TIR > tasa que exige la empresa** (por ejemplo, 10 %), conviene.
Responde directamente al dueño de la pregunta inicial.

### 4. Costo nivelado propio (LCOE)
El costo de cada kWh que producirá tu sistema en su vida (lección 8.8 y [C15](#/calculadora/C15)). Si es mucho menor que lo que pagas a CFE por kWh, conviene.

## Los supuestos
Un buen análisis declara sus supuestos:
- **Producción** del primer año (kWh) y **degradación** (≈ 0,5 %/año).
- **Precio** de la energía y de la demanda evitadas, y su **aumento** anual esperado (supuesto, por ejemplo 3–6 %).
- **Mantenimiento** anual y **reemplazo de inversores** (año 12–15).
- **Beneficios fiscales** (lección 12.6).
- **Vida** del proyecto (25 años) y **tasa de descuento**.

## Ejemplo
Sistema de 30 kWp, costo 480 000 $ (sin IVA), produce 48 000 kWh el primer año, la energía cuesta 2,8 $/kWh: ahorro año 1 = 134 400 $. Mantenimiento 5 000 $/año, aumento de tarifa 4 %, degradación 0,5 %, tasa de descuento 10 %, 25 años.
- Recuperación simple ≈ 480 000 ÷ 129 400 ≈ **3,7 años**.
- La [calculadora C9](#/calculadora/C9) da, con esos supuestos, un **VPN** muy positivo y una **TIR** cercana a **30 %**: mucho más que el 10 % del banco.

## Análisis de sensibilidad
Los supuestos pueden fallar. Prueba escenarios:
| Escenario | Qué cambias | Pregunta |
|---|---|---|
| Pesimista | Tarifa sube 0 %, producción −10 % | ¿Sigue conviniendo? |
| Base | Supuestos normales | Resultado esperado |
| Optimista | Tarifa sube 6 %, producción +5 % | Potencial máximo |
Si el proyecto conviene incluso en el escenario pesimista, es una decisión sólida.

## Respuesta a la pregunta
Calcula la TIR del proyecto y compárala con el 10 % del banco (y el VPN a 10 %). Si la TIR es mayor (y el VPN positivo), el sistema deja más.`,
      idea: "Indicadores: recuperación simple (inversión ÷ ahorro), VPN (positivo = conviene a la tasa de descuento), TIR (rendimiento anual; compárala con la tasa exigida) y LCOE propio (costo de cada kWh). Declara los supuestos y prueba escenarios pesimista, base y optimista.",
      mx: "Muchas empresas mexicanas comparan la TIR de un sistema solar con su costo de capital o con las tasas de los instrumentos de inversión disponibles. Los sistemas comerciales suelen tener TIR de 15 a 35 % con las tarifas de negocio actuales (verifica con tus propios datos).",
      vig: "el aumento futuro de las tarifas es un supuesto: haz análisis de sensibilidad",
      form: [["Recuperación ≈ inversión ÷ ahorro anual", "Payback simple."], ["VPN = −I + Σ Aₜ ÷ (1 + r)ᵗ", "Valor presente neto."], ["TIR: r tal que VPN = 0", "Tasa interna de retorno."]],
      ej: { enun: "Inversión 300 000 $, ahorro de 60 000 $ al año constante durante 5 años, tasa de descuento 10 %. ¿VPN?", pasos: ["Factor de valor presente de 5 años al 10 % ≈ 3,791.", "Valor presente de los ahorros = 60 000 × 3,791 = 227 460 $.", "VPN = 227 460 − 300 000 = −72 540 $."], res: "En solo 5 años el VPN es negativo; con 25 años de ahorros (como dura el sistema) sería claramente positivo: el horizonte importa." },
      calc: ["C9", "C14"],
      vida: "Usa [C9](#/calculadora/C9) con un sistema comercial y prueba tres escenarios (aumento de tarifa 0 %, 4 % y 6 %). Anota la recuperación, el VPN y la TIR en una tabla.",
      err: ["Decidir solo con el periodo de recuperación.", "No declarar los supuestos del análisis.", "Usar un horizonte de análisis muy corto."],
      ejer: [["¿Qué significa un VPN positivo?", "Que el proyecto rinde más que la tasa de descuento."], ["¿Con qué se compara la TIR?", "Con la tasa que exige la empresa o su costo de capital."], ["¿Qué es un análisis de sensibilidad?", "Probar el resultado con distintos supuestos (pesimista, base, optimista)."]],
      quiz: [
        { t: "num", p: "Inversión 500 000 $ y ahorro anual 125 000 $. ¿Recuperación simple en años?", r: 4, u: "años", e: "500 000 ÷ 125 000 = 4 años." },
        { t: "om", p: "Si la TIR es 25 % y la empresa exige 12 %…", o: ["El proyecto conviene", "No conviene", "Es indiferente", "Hay que pagar más IVA"], c: 0, e: "Rinde más que lo exigido." },
        { t: "vf", p: "El VPN considera el valor del dinero en el tiempo.", c: true, e: "Descuenta los flujos futuros." },
        { t: "om", p: "Un proyecto que conviene incluso en el escenario pesimista…", o: ["Es una decisión sólida", "Es muy riesgoso", "No se debe hacer", "No tiene VPN"], c: 0, e: "Resiste supuestos desfavorables." },
        { t: "om", p: "El periodo de recuperación NO considera…", o: ["Lo que pasa después de recuperar ni el valor del dinero en el tiempo", "La inversión", "El ahorro anual", "Nada"], c: 0, e: "Por eso se complementa con VPN y TIR." }
      ],
      res: ["Recuperación simple = inversión ÷ ahorro anual.", "VPN positivo = conviene a la tasa de descuento.", "TIR = rendimiento anual; compárala con la tasa exigida.", "Declara los supuestos: producción, tarifa, degradación, mantenimiento.", "Haz análisis de sensibilidad."]
    },
    {
      id: "12-6", t: "Facturación e impuestos", d: "CFDI, IVA, deducción del art. 34 de la LISR (orientativo, consulta a tu contador).", min: 40, e: true,
      preg: "Un empresario escuchó que «los paneles se deducen al 100 %». ¿Qué significa eso y aplica a cualquier persona?",
      obj: ["Explicar en términos generales el tratamiento fiscal de un sistema solar en un negocio.", "Identificar qué documentos pedir y cuándo consultar a un contador."],
      txt: `> ⚠ **Esta lección es orientativa y no es asesoría fiscal.** Las leyes fiscales cambian y su aplicación depende de cada contribuyente. **Consulta a tu contador** y verifica la ley vigente en el **SAT** y el **DOF** (revisión: {{FECHA}}).

## La factura (CFDI)
Un negocio debe pedir **factura electrónica (CFDI)** del sistema, a su nombre y RFC, con el desglose de equipos y servicios. Sin factura no puede deducir ni acreditar el IVA, y además tiene menos protección de garantía. Verifica que el proveedor esté al corriente con el SAT.

## El IVA
El sistema paga **IVA del 16 %**. Una empresa o persona con actividad empresarial que cobra IVA en sus ventas normalmente puede **acreditar** el IVA de la compra contra el IVA que cobra, según las reglas fiscales. Por eso, en el análisis económico de un negocio, a veces se usa el costo **sin IVA**. Una persona física sin actividad empresarial (una casa) no puede acreditarlo.

## La deducción de la inversión
En general, las empresas deducen sus inversiones en activos **poco a poco**, con un porcentaje anual. Para la maquinaria y equipo de **generación de energía con fuentes renovables**, la **Ley del Impuesto sobre la Renta (LISR), artículo 34, fracción XIII**, ha permitido la **deducción del 100 %** en el ejercicio, con requisitos como:
- Que sea para contribuyentes con actividad empresarial o profesional que tributen en el régimen correspondiente.
- Que la maquinaria y equipo se mantengan **en operación** durante un periodo mínimo (la ley ha establecido 5 años siguientes al ejercicio de la deducción).
- Que se cumplan los requisitos de comprobación (CFDI, pago, registro).
Respuesta a la pregunta: «deducir al 100 %» significa restar todo el costo del sistema de los ingresos gravables en un año, lo que reduce el ISR a pagar. **No** aplica a una casa sin actividad empresarial, y tiene condiciones: confirma con tu contador si aplica a tu caso y cómo.

## Ejemplo ilustrativo
Una empresa que paga ISR a una tasa de 30 % invierte 500 000 $ (sin IVA) en paneles y puede deducirlos al 100 % ese año: su base gravable baja 500 000 $ y su ISR baja hasta **150 000 $** (30 %), si tiene utilidades suficientes. Eso reduce el costo neto del sistema a unos 350 000 $ y acorta la recuperación (calculadora [C14](#/calculadora/C14)). Es una ilustración: el efecto real depende de la situación fiscal de la empresa.

## El ahorro también tiene efecto fiscal
El ahorro en electricidad reduce un gasto deducible, así que aumenta la utilidad gravable. El efecto neto se analiza con el contador; en general el beneficio de los paneles sigue siendo positivo.

## Otros aspectos
- **Personas físicas con actividad empresarial** (por ejemplo, un consultorio o una tienda) pueden tener tratamientos similares si el sistema es para su actividad.
- **Régimen simplificado de confianza** y otros regímenes tienen reglas propias.
- **Arrendamiento o PPA:** los pagos se tratan como gasto, no como inversión (lección 12.7).
- Algunos estados o municipios han ofrecido **estímulos** locales (descuentos en predial o licencias); verifica si existen.

## Qué pedir
1. CFDI con desglose y uso correcto.
2. Contrato y comprobantes de pago.
3. Fichas técnicas y evidencia de que el equipo está en operación (monitoreo).
4. Una opinión de tu contador **antes** de comprar.`,
      idea: "Un negocio debe pedir CFDI; normalmente puede acreditar el IVA y, según el art. 34 de la LISR, deducir al 100 % el equipo de energía renovable en el ejercicio, con requisitos (como mantenerlo operando 5 años). No aplica igual a una casa. Es orientativo: consulta a tu contador y la ley vigente.",
      mx: "Verifica en la página del SAT y en el DOF el texto vigente de la LISR (art. 34) y de las reglas misceláneas. Pide a tu contador una opinión por escrito antes de invertir, sobre todo si el monto es alto.",
      vig: "reglas fiscales (LISR, IVA, CFDI) y estímulos cambian: consulta a tu contador y al SAT",
      form: [["Beneficio fiscal aproximado = inversión deducible × tasa de ISR", "Si se deduce al 100 % y hay utilidades suficientes."], ["Costo neto ≈ inversión − beneficio fiscal", "Para el análisis de recuperación."]],
      ej: { enun: "Una empresa con tasa de ISR de 30 % invierte 800 000 $ sin IVA y puede deducir el 100 %. Ahorra 200 000 $ al año. ¿Recuperación aproximada con y sin el beneficio?", pasos: ["Sin beneficio: 800 000 ÷ 200 000 = 4 años.", "Beneficio fiscal ≈ 800 000 × 0,30 = 240 000 $.", "Costo neto ≈ 560 000 $; recuperación ≈ 560 000 ÷ 200 000 = 2,8 años."], res: "El beneficio fiscal podría acortar la recuperación de 4 a unos 2,8 años (ilustrativo; confirma con tu contador)." },
      calc: "C14",
      vida: "Busca en la página del SAT o en el DOF el artículo 34 de la LISR y localiza la fracción sobre energía de fuentes renovables. Anota la fecha del documento y las condiciones que menciona.",
      err: ["Pensar que la deducción al 100 % aplica a cualquier persona.", "Comprar sin factura o con un proveedor que no está al corriente con el SAT.", "Tomar decisiones fiscales sin consultar a un contador."],
      ejer: [["¿Qué documento fiscal hay que pedir por el sistema?", "La factura electrónica (CFDI)."], ["¿Quién puede acreditar el IVA del sistema?", "Normalmente una empresa o persona con actividad empresarial que cobra IVA."], ["¿Qué condición importante ha tenido la deducción del art. 34?", "Mantener el equipo en operación durante 5 años."]],
      quiz: [
        { t: "om", p: "Deducir al 100 % un sistema solar significa…", o: ["Restar todo su costo de los ingresos gravables en un año", "Que el sistema es gratis", "No pagar IVA nunca", "Que CFE lo paga"], c: 0, e: "Reduce el ISR a pagar ese año." },
        { t: "vf", p: "Una casa sin actividad empresarial puede deducir los paneles al 100 % como una empresa.", c: false, e: "La deducción es para contribuyentes con actividad empresarial y requisitos." },
        { t: "num", p: "Con ISR de 30 % y una inversión deducible de 400 000 $, ¿cuál es el beneficio fiscal aproximado ($)?", r: 120000, u: "", e: "400 000 × 0,30 = 120 000 $." },
        { t: "om", p: "Antes de invertir por motivos fiscales conviene…", o: ["Pedir la opinión de un contador", "Solo creer al vendedor", "No pedir factura", "Esperar a que cambie la ley"], c: 0, e: "La aplicación depende de cada caso." },
        { t: "om", p: "Sin CFDI, un negocio…", o: ["No puede deducir ni acreditar el IVA", "Paga menos impuestos", "Recibe más garantía", "No tiene efecto"], c: 0, e: "Siempre pide factura." }
      ],
      res: ["Pide CFDI con desglose a nombre del negocio.", "Un negocio normalmente puede acreditar el IVA.", "El art. 34 de la LISR ha permitido deducir al 100 % con requisitos.", "No aplica igual a una casa sin actividad empresarial.", "Es orientativo: consulta a tu contador y verifica la ley vigente."],
      fue: ["DOF y SAT, Ley del Impuesto sobre la Renta, art. 34 (versión vigente)"]
    },
    {
      id: "12-7", t: "Financiamiento", d: "Créditos verdes, FIDE, arrendamiento, contratos PPA.", min: 35,
      preg: "Una empresa no quiere gastar su capital en paneles, pero sí quiere pagar menos luz. ¿Qué opciones tiene?",
      obj: ["Comparar las formas de financiar un sistema solar en un negocio.", "Explicar cómo funciona un contrato de compraventa de energía (PPA)."],
      txt: `> ⚠ Los programas, tasas y condiciones cambian; verifica las opciones vigentes y lee los contratos con asesoría.

## 1. Recursos propios (de contado)
- ✅ El mejor retorno y el beneficio fiscal completo (lección 12.6).
- ❌ Usa capital que la empresa podría necesitar para su operación.

## 2. Créditos
- **Bancarios** y **créditos verdes:** varios bancos ofrecen créditos para eficiencia energética y renovables, a veces con condiciones preferentes o apoyados por la banca de desarrollo (por ejemplo, NAFIN o FIRA para el sector agropecuario) y organismos internacionales.
- **FIDE:** ha tenido programas de financiamiento para eficiencia energética y sistemas fotovoltaicos en micro, pequeñas y medianas empresas, a veces con pago a través del recibo de CFE. Verifica si hay un programa vigente.
- **Proveedores:** algunos instaladores ofrecen pagos a plazos.
La regla: si el **pago del crédito es menor que el ahorro mensual**, el sistema genera flujo positivo desde el inicio. Compara el **CAT** y las comisiones.

## 3. Arrendamiento (leasing)
Una arrendadora compra el sistema y la empresa paga una **renta mensual** durante un plazo (por ejemplo, 3 a 7 años); al final puede comprarlo por un valor residual.
- ✅ Poca o ninguna inversión inicial; la renta puede ser deducible como gasto.
- ❌ Costo total mayor; contrato de largo plazo.
- Revisa: quién se encarga del mantenimiento y del seguro, qué pasa si la empresa se muda y la opción de compra.

## 4. Contrato de compraventa de energía (PPA)
Un **desarrollador** instala, paga, opera y mantiene el sistema en el techo o terreno de la empresa, y la empresa le **compra la energía producida** a un **precio por kWh** acordado, menor que el de CFE, durante un plazo largo (10 a 20 años).
- ✅ **Sin inversión** inicial y sin riesgo técnico: el desarrollador cobra solo por la energía que se produce.
- ✅ Ahorro desde el primer mes y precio predecible (a veces con un aumento anual pactado).
- ❌ El ahorro total es menor que si la empresa compra el sistema.
- ❌ Contratos largos: revisa la cláusula de salida, qué pasa si vendes el inmueble, los ajustes de precio y las garantías de producción.
- Al final del plazo, el sistema puede pasar a la empresa o retirarse.

## Comparación
| | Contado | Crédito | Arrendamiento | PPA |
|---|---|---|---|---|
| Inversión inicial | Toda | Enganche | Poca o nula | Nula |
| Dueño del sistema | La empresa | La empresa | La arrendadora (al inicio) | El desarrollador |
| Beneficio fiscal de inversión | Sí | Sí | Renta como gasto | Pago como gasto |
| Ahorro total | Máximo | Alto | Medio | Medio |
| Riesgo técnico | Empresa | Empresa | Compartido | Desarrollador |

## Respuesta a la pregunta
Puede usar un **crédito**, un **arrendamiento** o un **PPA**, según si quiere ser dueña del sistema y cuánto riesgo quiere asumir.`,
      idea: "Un negocio puede pagar de contado (mejor retorno), con crédito (si el pago < ahorro), con arrendamiento (poca inversión, más costo total) o con un PPA (sin inversión: compra la energía a un precio menor que CFE). Compara CAT, plazos, cláusulas de salida y quién asume el riesgo técnico.",
      mx: "En México operan desarrolladores que ofrecen PPA en techos de supermercados, fábricas y plazas. La banca de desarrollo (NAFIN, FIRA) y el FIDE han tenido líneas para eficiencia y renovables en pymes y en el campo: verifica las vigentes.",
      vig: "programas de financiamiento, tasas y condiciones cambian",
      form: [["Flujo mensual = ahorro mensual − pago mensual", "Si es positivo, el sistema se paga solo."]],
      ej: { enun: "Un PPA ofrece la energía a 2,10 $/kWh y la empresa paga a CFE 3,00 $/kWh. El sistema produce 5 000 kWh al mes. ¿Cuánto ahorra al mes?", pasos: ["Diferencia de precio = 3,00 − 2,10 = 0,90 $/kWh.", "Ahorro = 5 000 × 0,90 = 4 500 $ al mes."], res: "Unos 4 500 $ al mes sin invertir; comprando el sistema ahorraría más, pero tendría que invertir." },
      calc: "C14",
      vida: "Compara para un negocio ficticio el ahorro en 10 años comprando el sistema de contado y con un PPA. ¿Qué preferirías tú si fueras el dueño y por qué?",
      err: ["Firmar un PPA sin revisar la cláusula de salida ni los ajustes de precio.", "Comparar créditos solo por la tasa y no por el CAT.", "Olvidar quién paga el mantenimiento y el seguro en un arrendamiento."],
      ejer: [["¿Qué es un PPA?", "Un contrato en que el desarrollador pone el sistema y la empresa le compra la energía a un precio por kWh."], ["¿Qué opción da el mayor ahorro total?", "Pagar de contado."], ["¿Cuándo un crédito genera flujo positivo desde el inicio?", "Cuando el pago mensual es menor que el ahorro mensual."]],
      quiz: [
        { t: "om", p: "En un PPA, ¿quién es dueño del sistema durante el contrato?", o: ["El desarrollador", "La empresa cliente", "CFE", "El SAT"], c: 0, e: "La empresa solo compra la energía." },
        { t: "num", p: "Ahorro mensual 30 000 $ y pago del crédito 22 000 $. ¿Flujo mensual positivo ($)?", r: 8000, u: "", e: "30 000 − 22 000 = 8 000 $." },
        { t: "vf", p: "Con un PPA la empresa no necesita invertir al inicio.", c: true, e: "Paga solo por la energía producida." },
        { t: "om", p: "¿Qué opción da el mayor ahorro total si la empresa tiene el dinero?", o: ["Contado", "PPA", "Arrendamiento", "No instalar"], c: 0, e: "No hay intereses ni márgenes de terceros." },
        { t: "om", p: "En un contrato de PPA hay que revisar…", o: ["Plazo, ajustes de precio, cláusula de salida y garantías", "Solo el logotipo", "El color de los paneles", "Nada"], c: 0, e: "Son contratos largos." }
      ],
      res: ["Contado: mayor ahorro y beneficio fiscal.", "Crédito: conviene si el pago es menor que el ahorro.", "Arrendamiento: poca inversión, más costo total.", "PPA: sin inversión, se compra la energía a menor precio.", "Revisa CAT, plazos, salida y riesgo técnico."]
    },
    {
      id: "12-8", t: "Caso práctico 1: tortillería o tienda", d: "Datos completos, cálculo y decisión.", min: 45, e: true,
      preg: "Doña Lupe tiene una tortillería en Puebla que paga casi 9 000 $ de luz al mes. ¿Le conviene poner paneles? Hagamos todas las cuentas.",
      obj: ["Aplicar el proceso completo de evaluación solar a un pequeño negocio.", "Tomar una decisión justificada con números y supuestos claros."],
      txt: `> ⚠ Todos los números de este caso son **ilustrativos** (revisión: {{FECHA}}) para practicar el método. En un caso real, usa los recibos, las cotizaciones y las tarifas vigentes.

## Los datos
- **Negocio:** tortillería en Puebla (≈ 5,4 HSP), abierta de 6:00 a 15:00 de lunes a sábado.
- **Tarifa:** PDBT.
- **Consumo:** ≈ 2 800 kWh al mes (máquina tortilladora, molino de nixtamal, banda, refrigerador, iluminación). Pago promedio ≈ 8 900 $ al mes con IVA → **≈ 3,18 $/kWh** con IVA (≈ 2,74 sin IVA).
- **Techo:** losa de 12 × 9 m sin sombras, con un tinaco; aprovechamiento 65 %.
- **Régimen fiscal:** persona física con actividad empresarial (consultar al contador sobre deducción e IVA).

## Paso 1: perfil
Casi todo el consumo ocurre **de día**, con buen sol de 8:00 a 15:00: autoconsumo alto. La mañana temprana (6:00–8:00) toma de la red. Los domingos no hay consumo: esa producción se va a la red y se compensa con medición neta.

## Paso 2: dimensionamiento
- Consumo anual = 2 800 × 12 = 33 600 kWh.
- kWp = 33 600 ÷ (5,4 × 365 × 0,8) = 33 600 ÷ 1 576,8 ≈ **21,3 kWp**.
- Paneles de 550 W: 21 300 ÷ 550 ≈ 38,7 → **39 paneles (21,45 kWp)**.
- Área necesaria ≈ 39 × 2,6 × 1,15 ≈ 117 m².
- Área útil del techo = 108 × 0,65 ≈ **70 m²** → caben unos **24 paneles (13,2 kWp)**.

**Decisión:** el techo limita el sistema a unos **13,2 kWp**, que cubren cerca de 13,2 × 1 576,8 ≈ 20 800 kWh al año, alrededor de **62 %** del consumo.

## Paso 3: costo (ilustrativo)
13,2 kWp × 18 000 $/kWp ≈ **237 600 $** con IVA (≈ 204 800 sin IVA).

## Paso 4: ahorro
- Energía cubierta: 20 800 kWh al año × 2,74 $ (sin IVA) ≈ **57 000 $** al año sin IVA (≈ 66 100 con IVA).
- Mantenimiento: ≈ 2 000 $ al año.

## Paso 5: retorno
- Recuperación simple (sin IVA, si se acredita): 204 800 ÷ 55 000 ≈ **3,7 años**.
- Con aumento de tarifa de 4 % y degradación de 0,5 %, en 25 años el ahorro acumulado supera **2 millones de pesos** (con C9).
- Si se aplica la deducción del 100 % (consultar), el costo neto baja y la recuperación se acorta.

## Paso 6: riesgos y mejoras
- Revisar con el instalador la carga del techo y la impermeabilización.
- Pedir que el inversor sea trifásico si el servicio lo es.
- Mover al mediodía el molino de nixtamal si es posible (más autoconsumo).
- Cambiar la iluminación a LED y revisar el factor de potencia de los motores (ahorro adicional).
- Considerar una estructura elevada sobre el patio para agregar paneles después.

## Decisión
Con una recuperación de unos 4 años y un ahorro de más de 5 000 $ al mes, a doña Lupe **le conviene**, sobre todo si paga de contado o con un crédito cuyo pago sea menor que el ahorro. Le recomendamos pedir tres cotizaciones y la opinión de su contador.`,
      idea: "Método completo: datos → perfil (diurno, autoconsumo alto) → dimensionamiento (el techo limitó a 13,2 kWp, 62 % del consumo) → costo → ahorro → retorno (≈ 4 años) → riesgos y mejoras → decisión. Los números son ilustrativos: en un caso real usa recibos, cotizaciones y tarifas vigentes.",
      mx: "Las tortillerías son un negocio muy común en México, con alto consumo eléctrico de día y tarifas sin subsidio: suelen ser excelentes candidatas para paneles solares.",
      vig: true,
      calc: ["C14", "C9"],
      vida: "Repite el caso con tus propios supuestos en [C14](#/calculadora/C14): cambia el estado, el precio de la energía y el tamaño del sistema. ¿En qué escenario dejaría de convenir?",
      err: ["Dimensionar sin revisar si cabe en el techo.", "Calcular el ahorro con el precio con IVA si el negocio acredita el IVA, mezclando bases.", "Olvidar el mantenimiento en el retorno."],
      ejer: [["¿Por qué la tortillería tiene autoconsumo alto?", "Porque trabaja de día, cuando hay sol."], ["¿Qué limitó el tamaño del sistema en el caso?", "El área útil del techo."], ["Nombra una mejora adicional para el negocio.", "LED, mover el molino a mediodía, corregir el factor de potencia o agregar estructura sobre el patio."]],
      quiz: [
        { t: "num", p: "Si un negocio consume 2 800 kWh al mes, ¿cuál es su consumo anual en kWh?", r: 33600, u: "kWh", e: "2 800 × 12 = 33 600 kWh." },
        { t: "num", p: "Un negocio paga 8 900 $ al mes por 2 800 kWh. ¿Precio promedio por kWh ($)? (redondea a 2 decimales)", r: 3.18, u: "", e: "8 900 ÷ 2 800 = 3,18 $/kWh." },
        { t: "om", p: "En el caso, ¿qué porcentaje del consumo cubrió el sistema limitado por el techo?", o: ["Alrededor de 62 %", "100 %", "10 %", "200 %"], c: 0, e: "13,2 kWp producen ≈ 20 800 kWh de 33 600." },
        { t: "vf", p: "Mover el molino de nixtamal al mediodía puede aumentar el autoconsumo.", c: true, e: "Usa la energía cuando se produce." },
        { t: "om", p: "Antes de decidir, a doña Lupe le conviene…", o: ["Pedir tres cotizaciones y la opinión de su contador", "Firmar con el primero", "Pagar todo por adelantado", "Pasar a otra tarifa"], c: 0, e: "Así confirma los supuestos." }
      ],
      res: ["Un negocio diurno tiene autoconsumo alto.", "El techo puede limitar el tamaño del sistema.", "Calcula costo, ahorro y retorno con supuestos claros.", "Agrega mejoras de eficiencia y de horario.", "Decide con cotizaciones reales y asesoría fiscal."]
    },
    {
      id: "12-9", t: "Caso práctico 2: restaurante u hotel pequeño", d: "Fotovoltaica más calentador solar.", min: 45, e: true,
      preg: "Un hotel de 12 habitaciones en Mazatlán gasta mucho en luz (aire acondicionado) y en gas (agua caliente). ¿Paneles, calentador solar o ambos?",
      obj: ["Evaluar un negocio que necesita electricidad y calor: fotovoltaica y solar térmica juntas.", "Priorizar medidas según su retorno."],
      txt: `> ⚠ Números **ilustrativos** (revisión: {{FECHA}}) para practicar el método.

## Los datos
- **Negocio:** hotel pequeño de 12 habitaciones en Mazatlán, Sinaloa (≈ 5,8 HSP; clima cálido y húmedo).
- **Electricidad:** tarifa GDBT; ≈ 6 500 kWh al mes, con más consumo en verano por el aire acondicionado. Precio promedio ≈ 3,0 $/kWh sin IVA; demanda máxima ≈ 30 kW por la tarde.
- **Gas LP:** agua caliente para habitaciones, lavandería y cocina: ≈ 400 kg al mes a unos 20 $/kg (precio ilustrativo).
- **Techo:** losa de 300 m², con algo de sombra de una palapa en la mañana.
- **Ocupación:** 65 % promedio anual.

## Primero: eficiencia
Antes de generar, reducir:
- Tarjetas o sensores que apagan el aire acondicionado cuando la habitación está vacía (ahorro de 15 a 30 % del aire).
- Aires acondicionados de velocidad variable al reemplazar los viejos.
- Iluminación LED y regaderas ahorradoras (reducen también el agua caliente).
Supongamos que con esto el consumo baja a **5 600 kWh al mes** y el gas a **340 kg al mes**.

## Opción A: calentador solar (térmico)
- Agua caliente: ≈ 12 habitaciones × 2 personas × 65 % ocupación × 50 L ≈ 780 L al día, más lavandería y cocina: ≈ 1 200 L al día.
- Un sistema de calentadores solares de unos 1 200 a 1 500 L cubre ≈ 70 % del calentamiento en Mazatlán.
- Gas ahorrado ≈ 340 × 0,7 ≈ 238 kg al mes → ≈ 4 760 $ al mes ≈ **57 000 $ al año**.
- Costo ilustrativo ≈ 120 000 $ → recuperación ≈ **2,1 años**.

## Opción B: fotovoltaica
- Consumo anual ≈ 5 600 × 12 = 67 200 kWh.
- kWp para el 100 %: 67 200 ÷ (5,8 × 365 × 0,8) ≈ 39,7 kWp; ocuparía ≈ 240 m². Con la superficie usada por los calentadores (≈ 25 m²) y la sombra de la palapa, caben unos **30 kWp**.
- Producción ≈ 30 × 1 693,6 ≈ 50 800 kWh al año (≈ 76 % del consumo).
- Ahorro en energía ≈ 50 800 × 3,0 ≈ **152 000 $ al año**; la reducción de demanda es incierta (el pico es en la tarde, con algo de sol).
- Costo ilustrativo ≈ 30 kWp × 15 000 $ ≈ 450 000 $ sin IVA → recuperación ≈ **3 años**.

## Combinación y prioridad
| Medida | Inversión | Ahorro anual | Recuperación |
|---|---|---|---|
| Eficiencia (sensores, LED, regaderas) | Baja | Alta | < 2 años |
| Calentador solar | ≈ 120 000 $ | ≈ 57 000 $ | ≈ 2,1 años |
| Fotovoltaica 30 kWp | ≈ 450 000 $ | ≈ 152 000 $ | ≈ 3 años |
El orden recomendado: **eficiencia → calentador solar → fotovoltaica**. Juntas, reducen la mayor parte de los gastos de energía del hotel.

## Consideraciones del clima costero
- **Huracanes:** estructuras calculadas para vientos fuertes y anclajes revisados.
- **Salinidad:** tornillería de acero inoxidable, aluminio anodizado y equipos con protección contra corrosión; el inversor en un cuarto protegido.
- **Agua dura o salobre** para los calentadores: tanques con intercambiador o tratamiento.

## Bonus de imagen
Muchos turistas valoran los hoteles sustentables: se puede comunicar con un letrero y en las plataformas de reservación (lección 12.11).

## Respuesta a la pregunta
**Ambos**, en ese orden: el calentador solar tiene la recuperación más rápida y los paneles el mayor ahorro total.`,
      idea: "En un hotel o restaurante: primero eficiencia (sensores, LED, regaderas), luego calentador solar (recuperación ≈ 2 años) y después fotovoltaica (mayor ahorro total, ≈ 3 años). En la costa, estructuras para huracanes y materiales contra la corrosión.",
      mx: "En destinos de playa de México (Mazatlán, Puerto Vallarta, Cancún, Los Cabos, Huatulco) el aire acondicionado y el agua caliente son los mayores gastos de energía de los hoteles. La salinidad y los huracanes obligan a usar materiales y anclajes adecuados.",
      vig: true,
      calc: ["C11", "C14"],
      vida: "Para un restaurante de tu ciudad, haz una tabla con tres medidas (eficiencia, calentador solar, paneles) y estima su inversión, ahorro y recuperación con las calculadoras [C11](#/calculadora/C11) y [C14](#/calculadora/C14).",
      err: ["Instalar paneles para alimentar calentadores eléctricos en lugar de usar un calentador solar.", "Usar tornillería común en la costa: se oxida rápido.", "Saltarse la eficiencia y dimensionar de más."],
      ejer: [["¿Qué medida tuvo la recuperación más rápida en el caso?", "Las de eficiencia y, entre las solares, el calentador solar."], ["¿Por qué en la costa se usa tornillería de acero inoxidable?", "Por la corrosión que causa la sal."], ["¿En qué orden se recomiendan las medidas?", "Eficiencia → calentador solar → fotovoltaica."]],
      quiz: [
        { t: "om", p: "Para el agua caliente de un hotel conviene más…", o: ["Un calentador solar", "Paneles con resistencias eléctricas", "Más gas", "Baterías"], c: 0, e: "La solar térmica es más eficiente para calor." },
        { t: "num", p: "Un calentador solar cuesta 90 000 $ y ahorra 45 000 $ al año en gas. ¿Recuperación en años?", r: 2, u: "años", e: "90 000 ÷ 45 000 = 2 años." },
        { t: "vf", p: "En hoteles de playa conviene que la estructura esté calculada para huracanes.", c: true, e: "Y usar materiales contra la corrosión." },
        { t: "om", p: "Los sensores que apagan el aire en habitaciones vacías son una medida de…", o: ["Eficiencia", "Generación", "Almacenamiento", "Facturación"], c: 0, e: "Reducen el consumo antes de generar." },
        { t: "om", p: "Un beneficio no económico de un hotel solar es…", o: ["Mejor imagen ante turistas", "Más ruido", "Menos huéspedes", "Más gas"], c: 0, e: "Muchos turistas valoran la sustentabilidad." }
      ],
      res: ["Los hoteles necesitan electricidad y calor.", "Primero eficiencia: sensores, LED, regaderas.", "El calentador solar suele recuperarse en unos 2 años.", "La fotovoltaica da el mayor ahorro total.", "En la costa: anclajes para huracanes y materiales anticorrosión."]
    },
    {
      id: "12-10", t: "Caso práctico 3: nave industrial o rancho", d: "Media tensión y bombeo solar para riego.", min: 45,
      preg: "Un rancho en Zacatecas bombea agua de un pozo para riego con una bomba de 15 HP. ¿Puede hacerlo con el Sol, incluso lejos de la red?",
      obj: ["Analizar un caso industrial en media tensión y un caso de bombeo solar agrícola.", "Reconocer las particularidades del bombeo solar directo."],
      txt: `> ⚠ Números **ilustrativos** (revisión: {{FECHA}}).

## Parte A: nave industrial en GDMTH
**Datos:** fábrica de plásticos en Querétaro (≈ 5,6 HSP), tarifa GDMTH, subestación de 500 kVA, consumo de ≈ 90 000 kWh al mes (base 20 %, intermedio 65 %, punta 15 %), demanda máxima ≈ 320 kW, trabaja dos turnos de lunes a sábado. Techo de lámina de 3 000 m² (requiere revisar su estructura).

**Análisis:**
1. El consumo **intermedio** (de día) es el más alto: buen autoconsumo solar.
2. Un sistema de **300 kWp** ocupa ≈ 1 650 m² y produce ≈ 300 × 5,6 × 365 × 0,8 ≈ **490 000 kWh al año** (≈ 45 % del consumo), casi todo autoconsumido en horario intermedio.
3. La **demanda** máxima ocurre a media mañana con las máquinas: los paneles pueden reducirla algo en días soleados, pero de forma incierta.
4. La **punta** (al anochecer) no la cubren los paneles; se evaluaría una batería para recortar punta si su costo lo justifica (análisis con datos de 15 minutos).
5. La subestación de 500 kVA soporta los 300 kWp; se requiere estudio de interconexión con CFE.

**Resultado ilustrativo:** con costo de ≈ 12 000 $/kWp (3,6 millones sin IVA) y un ahorro de ≈ 1,1 millones al año (energía intermedia a ≈ 2,3 $/kWh), recuperación ≈ **3,3 años**, más corta con la deducción fiscal.

## Parte B: rancho con bombeo solar
**Datos:** rancho en Zacatecas (≈ 5,8 HSP), pozo de 60 m de profundidad dinámica, bomba sumergible de **15 HP (≈ 11 kW)**, riego de alfalfa y hortalizas, sin red cerca (o con tarifa de riego RABT).

### El bombeo solar directo
Es una de las aplicaciones más rentables de la energía solar:
- Los paneles alimentan la bomba a través de un **variador de frecuencia solar** (o controlador de bombeo) que ajusta la velocidad de la bomba según la luz.
- **No necesita baterías:** el agua se guarda en un **tanque, bordo o pila** elevada; el tanque **es la batería**.
- Se bombea de día, con más caudal al mediodía.

### Dimensionamiento simplificado
- Potencia de la bomba: 11 kW. Para bombeo directo se suele sobredimensionar el arreglo **1,3 a 1,5 veces**: ≈ **15 kWp** (27 paneles de 550 W).
- Con 5,8 HSP, la bomba trabaja a buen caudal unas 6 a 8 horas al día.
- Si la bomba entrega ≈ 6 L/s a plena potencia: 6 × 3 600 × 6,5 h ≈ **140 m³ al día**.

### Comparación con diésel
Una bomba con motor a diésel que trabaja 6,5 horas diarias consume decenas de litros al día; el costo anual del combustible y su mantenimiento suelen superar el costo del sistema solar en 2 a 4 años, sin contar el ruido, las emisiones y los robos de combustible.

### Requisitos
- **Concesión de agua** de CONAGUA vigente: el bombeo solar no cambia los volúmenes autorizados.
- Variador compatible con la bomba (o bomba nueva diseñada para solar).
- Estructura firme, cercado contra robo y animales.
- Tanque elevado o bordo para almacenar.

## Respuesta a la pregunta
Sí: un sistema de bombeo solar directo de unos 15 kWp puede mover la bomba de día sin baterías, guardando el agua en un tanque o bordo, y suele recuperarse rápido frente al diésel.`,
      idea: "En una nave en GDMTH, la solar cubre sobre todo el consumo intermedio diurno; la punta requiere baterías y la demanda baja de forma incierta. En el campo, el bombeo solar directo con variador y sin baterías (el tanque es la batería) es muy rentable frente al diésel.",
      mx: "El bombeo solar es muy común en ranchos del norte y centro de México. Programas de FIRA y de gobiernos estatales han apoyado sistemas de bombeo solar; verifica los vigentes y cumple siempre con la concesión de agua de CONAGUA.",
      vig: true,
      calc: ["C14", "C13"],
      vida: "Calcula para un pozo de tu región (o uno ficticio) los kWp de bombeo solar para una bomba de 7,5 kW con un factor de 1,4. ¿Cuántos paneles de 550 W serían?",
      err: ["Usar baterías en un bombeo solar que puede almacenar agua en un tanque.", "Bombear más agua de la concesión autorizada.", "Prometer que los paneles reducen la punta de la noche."],
      ejer: [["¿Qué guarda la energía en un bombeo solar directo?", "El agua en un tanque o bordo elevado."], ["¿Qué equipo adapta la bomba a la luz disponible?", "El variador de frecuencia solar o controlador de bombeo."], ["¿Qué horario de GDMTH cubre mejor la solar?", "El intermedio (de día)."]],
      quiz: [
        { t: "om", p: "En un bombeo solar directo, la «batería» es…", o: ["El tanque o bordo de agua", "Un banco de litio", "El variador", "El pozo vacío"], c: 0, e: "Se guarda agua en lugar de electricidad." },
        { t: "num", p: "Una bomba de 10 kW con sobredimensionamiento de 1,4 necesita, ¿cuántos kWp?", r: 14, u: "kWp", e: "10 × 1,4 = 14 kWp." },
        { t: "vf", p: "El bombeo solar permite extraer más agua de la autorizada por CONAGUA.", c: false, e: "Hay que respetar la concesión." },
        { t: "om", p: "En una fábrica en GDMTH, los paneles cubren sobre todo…", o: ["El consumo en horario intermedio de día", "La punta nocturna", "El consumo de madrugada", "Nada"], c: 0, e: "Es cuando hay sol." },
        { t: "num", p: "Una bomba entrega 5 L/s durante 6 horas. ¿Cuántos m³ bombea al día?", r: 108, u: "m³", e: "5 × 3 600 × 6 = 108 000 L = 108 m³." }
      ],
      res: ["En GDMTH la solar cubre el consumo intermedio de día.", "La punta nocturna requiere baterías; la demanda baja de forma incierta.", "El bombeo solar directo no necesita baterías.", "Se sobredimensiona el arreglo 1,3–1,5 veces la bomba.", "Respeta la concesión de agua de CONAGUA."]
    },
    {
      id: "12-11", t: "Imagen, certificaciones y reporte de emisiones", d: "Reportes ambientales y sociales, clientes, sellos.", min: 30,
      preg: "Un gran cliente le pide a una pequeña fábrica que reporte sus emisiones de CO₂ para seguir comprándole. ¿Cómo ayudan los paneles?",
      obj: ["Explicar cómo la energía solar mejora la imagen y los reportes ambientales de una empresa.", "Calcular las emisiones evitadas por un sistema solar y comunicarlas con honestidad."],
      txt: `Además del ahorro, la energía solar ayuda a las empresas con sus **clientes**, **inversionistas** y **comunidad**.

## Las cadenas de suministro piden datos
Muchas empresas grandes (automotrices, de alimentos, tiendas departamentales, exportadoras) se han comprometido a reducir sus emisiones y piden a sus **proveedores** que midan y reduzcan las suyas. Una pyme que reporta sus emisiones y muestra acciones concretas (como paneles solares) **conserva y gana clientes**. Esto es especialmente importante para quienes exportan a mercados con reglas ambientales estrictas.

## Los alcances de las emisiones (Protocolo de GEI)
- **Alcance 1:** emisiones directas (combustibles quemados en la empresa: gas, diésel).
- **Alcance 2:** emisiones por la **electricidad comprada**. ¡Aquí ayudan directamente los paneles!
- **Alcance 3:** emisiones de la cadena de valor (proveedores, transporte, uso de productos).

## Calcular las emisiones evitadas
> **CO₂ evitado (t) = kWh solares al año × factor de emisión ÷ 1 000**

Una fábrica con 300 kWp que produce 490 000 kWh al año, con un factor de ≈ 0,44 kg/kWh: 490 000 × 0,44 ÷ 1 000 ≈ **216 toneladas de CO₂ al año** (verifica el factor vigente).

## Reportes y marcos
- **Informes de sostenibilidad** o **ESG** (ambientales, sociales y de gobernanza).
- Marcos internacionales de reporte de emisiones y metas de reducción basadas en la ciencia.
- **Certificados de energía limpia** y garantías de origen.
- En México, las empresas con emisiones por encima de cierto umbral deben reportar al **Registro Nacional de Emisiones (RENE)** de SEMARNAT; verifica si aplica a tu empresa.

## Sellos y reconocimientos
- Programas de liderazgo ambiental y de industria limpia (por ejemplo, los de la PROFEPA).
- Distintivos de turismo sustentable para hoteles.
- Certificaciones de edificios sustentables (que dan puntos por energía renovable).
- El sello FIDE para equipos eficientes.

## Comunicar con honestidad (evitar el *greenwashing*)
El **lavado verde** o *greenwashing* es exagerar o inventar beneficios ambientales. Para evitarlo:
- Di **cuánta** energía cubren los paneles (por ejemplo, «el 45 % de nuestra electricidad es solar»), no «somos 100 % verdes» si no es cierto.
- Muestra **datos verificables** (monitoreo en tiempo real, informe anual).
- Usa el **factor de emisión oficial** y la fecha.
- Cuenta también lo que falta por hacer.

## Respuesta a la pregunta
Los paneles reducen las emisiones de **alcance 2** (electricidad comprada). La fábrica puede calcular las toneladas de CO₂ evitadas con su producción solar y el factor de emisión oficial, y reportarlas a su cliente con datos verificables.`,
      idea: "La energía solar reduce las emisiones de alcance 2 (electricidad comprada). CO₂ evitado = kWh solares × factor de emisión. Sirve para reportes ambientales, clientes y sellos; comunícalo con datos verificables y sin exagerar (greenwashing).",
      mx: "SEMARNAT opera el Registro Nacional de Emisiones (RENE) para establecimientos que superan ciertos umbrales. Muchas empresas exportadoras mexicanas ya reportan sus emisiones a sus clientes de Estados Unidos y Europa.",
      vig: "el factor de emisión y las obligaciones de reporte cambian: verifica con SEMARNAT",
      form: [["CO₂ evitado (t) = kWh solares × factor (kg/kWh) ÷ 1 000", "Emisiones evitadas al año."]],
      ej: { enun: "Un negocio produce 25 000 kWh solares al año. Con un factor de 0,44 kg/kWh, ¿cuántas toneladas de CO₂ evita?", pasos: ["25 000 × 0,44 = 11 000 kg.", "11 000 ÷ 1 000 = 11 t."], res: "Unas 11 toneladas de CO₂ al año, lo que absorberían unos 500 árboles adultos." },
      calc: "C4",
      vida: "Redacta un anuncio honesto de una línea para un negocio con paneles que cubren el 40 % de su electricidad, incluyendo las toneladas de CO₂ evitadas. Evita exageraciones.",
      err: ["Decir «somos 100 % verdes» cuando los paneles cubren solo una parte.", "Usar un factor de emisión viejo o de otro país.", "Confundir los alcances de emisiones."],
      ejer: [["¿Qué alcance de emisiones reducen los paneles?", "El alcance 2 (electricidad comprada)."], ["¿Qué es el greenwashing?", "Exagerar o inventar beneficios ambientales."], ["Una empresa produce 100 000 kWh solares al año. ¿CO₂ evitado con 0,44 kg/kWh?", "44 toneladas."]],
      quiz: [
        { t: "om", p: "Las emisiones por la electricidad comprada son de…", o: ["Alcance 2", "Alcance 1", "Alcance 3", "Alcance 0"], c: 0, e: "Los paneles las reducen directamente." },
        { t: "num", p: "¿Cuántas toneladas de CO₂ evitan 50 000 kWh solares con un factor de 0,44 kg/kWh?", r: 22, u: "t", e: "50 000 × 0,44 ÷ 1 000 = 22 t." },
        { t: "vf", p: "Decir «somos 100 % solares» cuando los paneles cubren el 30 % es greenwashing.", c: true, e: "Comunica con datos reales." },
        { t: "om", p: "Para comunicar los logros ambientales conviene…", o: ["Usar datos verificables y el factor oficial con fecha", "Inventar cifras grandes", "No dar datos", "Copiar otro anuncio"], c: 0, e: "La honestidad da credibilidad." },
        { t: "om", p: "¿Por qué una pyme proveedora debería reportar emisiones?", o: ["Porque sus clientes grandes lo piden para sus metas", "Porque baja el IVA", "Porque CFE lo exige siempre", "No sirve"], c: 0, e: "Conserva y gana clientes." }
      ],
      res: ["La solar reduce las emisiones de alcance 2.", "CO₂ evitado = kWh solares × factor de emisión.", "Los clientes grandes piden datos a sus proveedores.", "Hay reportes ESG, sellos y el RENE de SEMARNAT.", "Comunica con datos verificables y evita el greenwashing."]
    }
  ]
});
