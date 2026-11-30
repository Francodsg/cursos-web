// M2. Conceptos clave para entender la energía
registrarModulo({
  id: "m2", n: 2, nivel: 1, titulo: "Conceptos clave para entender la energía", quizMin: 25, quizN: 15, minEsperado: 310,
  objetivo: "No confundir kW con kWh, leer el recibo de CFE, calcular el consumo de cada aparato y entender el factor de planta y la intermitencia.",
  clave: "kw kwh potencia energia recibo cfe tarifa dac factor de planta consumo",
  actividades: ["Hacer el [inventario de aparatos](#/experimento/e-consumo) de tu casa con la calculadora [C2](#/calculadora/C2).", "Simular tu recibo con [C3](#/calculadora/C3) usando los kWh de tu último bimestre.", "Explorar la [curva del pato](#/simulacion/S13) con 0 %, 25 % y 50 % de solar."],
  ejemplos: ["Un aire acondicionado de 900 W encendido 8 h al día consume 432 kWh al bimestre.", "Un parque solar de 100 MW con factor de planta de 25 % produce unos 219 000 MWh al año."],
  sims: ["S13"], calcs: ["C1", "C2", "C3"], gen: ["kwhAparato", "costoEnergia", "factorPlanta", "conversion"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min) con preguntas numéricas de consumo, costo y factor de planta con valores aleatorios. Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "Un foco LED de 9 W encendido 10 horas consume…", o: ["90 Wh", "9 kWh", "0,9 W", "90 kW"], c: 0, e: "9 W × 10 h = 90 Wh = 0,09 kWh.", lec: "2-1" },
    { t: "vf", p: "Duplicar la potencia de un aparato y usarlo la mitad del tiempo deja igual la energía consumida.", c: true, e: "Energía = potencia × tiempo: 2P × t/2 = P × t.", lec: "2-1" },
    { t: "om", p: "¿Qué tarifa doméstica no tiene subsidio?", o: ["DAC", "1", "1C", "1F"], c: 0, e: "La tarifa doméstica de alto consumo no está subsidiada.", lec: "2-3" }
  ],
  lecciones: [
    {
      id: "2-1", t: "Energía y potencia", d: "W frente a Wh, con analogía de velocidad y distancia.", min: 35, e: true,
      preg: "Un foco de 100 W y un ventilador de 100 W, ¿gastan lo mismo en el recibo?",
      obj: ["Distinguir potencia (W) de energía (Wh) con ejemplos.", "Calcular la energía de un aparato a partir de su potencia y su tiempo de uso."],
      txt: `Es la confusión número uno en el mundo de la energía, y entenderla bien te ahorrará muchos errores al leer tu recibo o una cotización de paneles.

## La analogía del auto
- La **velocidad** (km/h) dice qué tan rápido avanzas en un instante.
- La **distancia** (km) dice cuánto recorriste en total.
Si vas a 60 km/h durante 2 horas, recorres 120 km.

En energía pasa lo mismo:
- La **potencia** (watts, **W**) dice qué tan rápido se usa o se produce la energía en un instante.
- La **energía** (watts-hora, **Wh**) dice cuánta se usó o se produjo en total.

> **Energía = potencia × tiempo**

Un foco de 100 W encendido 2 horas usa 100 × 2 = **200 Wh** de energía.

## Las unidades
| Magnitud | Unidad | Equivale a |
|---|---|---|
| Potencia | watt (W) | 1 julio por segundo |
| Potencia | kilowatt (kW) | 1 000 W |
| Energía | watt-hora (Wh) | 3 600 julios |
| Energía | kilowatt-hora (kWh) | 1 000 Wh |

El **kWh** es la unidad del recibo de luz: es la energía que usa un aparato de 1 kW durante una hora, o uno de 100 W durante 10 horas.

## Respuesta a la pregunta
Un foco de 100 W y un ventilador de 100 W tienen la **misma potencia**. Gastan lo mismo **solo si se usan el mismo tiempo**. Si el foco está encendido 3 h y el ventilador 8 h, el ventilador consume más energía: 800 Wh contra 300 Wh.

## Por qué importa con los paneles
- La potencia de un panel o un sistema se mide en **kW** (o **kWp**, «kilowatts pico», en condiciones de prueba). Un sistema de 4 kWp puede entregar como máximo unos 4 kW al mediodía.
- Lo que produce en un día, un mes o un año se mide en **kWh**. Ese mismo sistema de 4 kWp produce unos 18 kWh en un día soleado en México.
- Lo que te ahorra en el recibo depende de los **kWh**, no de los kW.

## Potencia que «pide» la casa
Si enciendes al mismo tiempo un microondas (1 100 W), una plancha (1 200 W) y el refrigerador (150 W), tu casa pide **2 450 W** en ese momento. En las tarifas de negocio, esa **demanda** máxima en kW también se cobra (módulo 12). En las tarifas domésticas solo se cobra la energía en kWh.`,
      idea: "Potencia (W, kW) = rapidez; energía (Wh, kWh) = cantidad. Energía = potencia × tiempo. El recibo cobra energía (kWh); un panel se describe por su potencia (kWp) y su producción (kWh).",
      mx: "El recibo doméstico de CFE cobra los **kWh** consumidos en el bimestre. Las tarifas de negocio en media tensión cobran además la **demanda** máxima en kW.",
      form: [["E (Wh) = P (W) × t (h)", "Energía a partir de la potencia y el tiempo."], ["kWh = Wh ÷ 1 000", "De watts-hora a kilowatts-hora."]],
      ej: { enun: "Una televisión de 120 W se usa 5 horas al día. ¿Cuántos kWh consume en un mes de 30 días?", pasos: ["Energía diaria = 120 W × 5 h = 600 Wh.", "Energía mensual = 600 Wh × 30 = 18 000 Wh.", "En kWh: 18 000 ÷ 1 000 = 18 kWh."], res: "18 kWh al mes, o 36 kWh al bimestre." },
      calc: "C1",
      vida: "Busca la etiqueta de potencia (W) de tres aparatos de tu casa y calcula cuántos kWh consume cada uno al día según cuánto lo usas.",
      err: ["Decir «gasto 300 kW al mes»: debe ser kWh.", "Pensar que un aparato de más potencia siempre gasta más: depende del tiempo.", "Confundir los kWp de un sistema solar con los kWh que produce."],
      ejer: [["¿Cuánta energía usa un aparato de 2 kW durante 30 minutos?", "2 kW × 0,5 h = 1 kWh."], ["¿Qué potencia tiene un aparato que consume 3 kWh en 2 horas?", "P = 3 kWh ÷ 2 h = 1,5 kW."], ["Un sistema de 5 kWp, ¿cuánta potencia entrega como máximo?", "Unos 5 kW en condiciones ideales; en la práctica algo menos."]],
      quiz: [
        { t: "om", p: "¿Qué unidad usa el recibo de luz para cobrar?", o: ["kWh", "kW", "V", "A"], c: 0, e: "Se cobra la energía consumida." },
        { t: "num", p: "¿Cuántos Wh usa un foco de 60 W durante 5 horas?", r: 300, u: "Wh", e: "60 × 5 = 300 Wh." },
        { t: "num", p: "¿Cuántos kWh son 2 500 Wh?", r: 2.5, u: "kWh", e: "2 500 ÷ 1 000 = 2,5 kWh." },
        { t: "vf", p: "Un aparato de 100 W encendido 10 h consume 1 kWh.", c: true, e: "100 × 10 = 1 000 Wh = 1 kWh." },
        { t: "om", p: "La potencia es como…", o: ["La velocidad de un auto", "La distancia recorrida", "El peso del auto", "El color del auto"], c: 0, e: "Es la rapidez; la energía es la «distancia»." }
      ],
      res: ["Potencia = rapidez (W, kW); energía = cantidad (Wh, kWh).", "Energía = potencia × tiempo.", "1 kWh = 1 000 Wh.", "El recibo cobra kWh; los paneles se describen en kWp y producen kWh.", "Las tarifas de negocio también cobran la demanda en kW."]
    },
    {
      id: "2-2", t: "Unidades", d: "kW, kWh, MW, GWh, TWh, kWp; conversiones.", min: 30,
      preg: "Si un parque solar produce 500 GWh al año, ¿a cuántas casas que consumen 3 000 kWh al año podría abastecer?",
      obj: ["Convertir entre W, kW, MW, GW y entre Wh, kWh, MWh, GWh y TWh.", "Interpretar las cifras de las noticias de energía con su escala correcta."],
      txt: `En energía se manejan cifras de tamaños muy distintos: desde los miliwatts de un sensor hasta los teravatios-hora de un país. Los **prefijos** ayudan a escribirlas sin tantos ceros.

## Los prefijos
| Prefijo | Símbolo | Multiplica por |
|---|---|---|
| kilo | k | 1 000 (mil) |
| mega | M | 1 000 000 (millón) |
| giga | G | 1 000 000 000 (mil millones) |
| tera | T | 1 000 000 000 000 (billón) |

Cada escalón multiplica por **1 000**. Así:
- 1 kW = 1 000 W; 1 MW = 1 000 kW; 1 GW = 1 000 MW.
- 1 kWh = 1 000 Wh; 1 MWh = 1 000 kWh; 1 GWh = 1 000 MWh; 1 TWh = 1 000 GWh.

## Ojo con las mayúsculas
- **k** minúscula para kilo (kW, no KW).
- **M** mayúscula para mega; **m** minúscula es mili (milésima). 1 MW es un millón de veces más que 1 mW.
- **W** mayúscula para watt y **h** minúscula para hora.

## Escalas de referencia
| Qué | Potencia o energía típica |
|---|---|
| Foco LED | 9 W |
| Panel solar moderno | 400 – 600 W |
| Sistema solar de una casa | 2 – 6 kW |
| Consumo de una casa mexicana al año | 2 000 – 4 000 kWh |
| Aerogenerador moderno | 3 – 6 MW (en tierra) |
| Parque solar grande | 100 – 800 MW |
| Hidroeléctrica de Chicoasén | ≈ 2 400 MW |
| Consumo eléctrico de México al año | ≈ 350 TWh |

## El kWp
El **kilowatt pico (kWp)** es la potencia de un panel o arreglo en **condiciones estándar de prueba**: 1 000 W/m² de luz y 25 °C en la celda. Se convierte como un kW normal: 10 paneles de 550 Wp = 5 500 Wp = 5,5 kWp. En la vida real casi nunca se dan exactamente esas condiciones, por eso la producción se calcula con correcciones (módulo 10).

## El julio y otras unidades
El **julio (J)** es la unidad de energía del Sistema Internacional: 1 Wh = 3 600 J. En gas se usan otras unidades (m³, kg, BTU, MJ); para comparar fuentes conviene llevar todo a kWh.

## Resolviendo la pregunta
500 GWh = 500 000 000 kWh. Dividido entre 3 000 kWh por casa: 500 000 000 ÷ 3 000 ≈ **166 667 casas**.`,
      idea: "Cada prefijo multiplica por mil: k (mil), M (millón), G (mil millones), T (billón). Para comparar cifras de energía, llévalas a la misma unidad.",
      mx: "México consume alrededor de 350 TWh de electricidad al año. Una casa típica consume de 2 000 a 4 000 kWh al año, con mucho más consumo en las zonas calurosas por el aire acondicionado.",
      form: [["1 kWh = 1 000 Wh = 3 600 000 J", "Equivalencias de energía."], ["1 MW = 1 000 kW = 1 000 000 W", "Equivalencias de potencia."]],
      ej: { enun: "Convierte 2,4 MWh a kWh y 3 500 kW a MW.", pasos: ["2,4 MWh × 1 000 = 2 400 kWh.", "3 500 kW ÷ 1 000 = 3,5 MW."], res: "2 400 kWh y 3,5 MW." },
      calc: "C1",
      vida: "Busca una noticia sobre una central o un parque de energía y convierte sus cifras a «número de casas» que podría abastecer, usando 3 000 kWh por casa al año.",
      err: ["Escribir KW con K mayúscula o mw cuando quieres decir MW.", "Comparar MW con GWh como si fueran la misma cosa.", "Olvidar que cada prefijo multiplica por mil, no por diez."],
      ejer: [["¿Cuántos kW son 0,75 MW?", "750 kW."], ["¿Cuántos kWh son 1,2 GWh?", "1 200 000 kWh."], ["¿Cuántos kWp suman 12 paneles de 450 Wp?", "12 × 450 = 5 400 Wp = 5,4 kWp."]],
      quiz: [
        { t: "num", p: "¿Cuántos kW son 2,5 MW?", r: 2500, u: "kW", e: "2,5 × 1 000 = 2 500 kW." },
        { t: "num", p: "¿Cuántos MWh son 7 000 kWh?", r: 7, u: "MWh", e: "7 000 ÷ 1 000 = 7 MWh." },
        { t: "om", p: "El prefijo «G» significa…", o: ["Mil millones", "Mil", "Millón", "Una milésima"], c: 0, e: "Giga = 10⁹." },
        { t: "vf", p: "1 mW y 1 MW son la misma potencia.", c: false, e: "mW es una milésima de watt; MW, un millón de watts." },
        { t: "num", p: "¿Cuántos kWp suman 8 paneles de 500 W?", r: 4, u: "kWp", e: "8 × 500 = 4 000 W = 4 kWp." }
      ],
      res: ["Cada prefijo multiplica por mil: k, M, G, T.", "k minúscula, M mayúscula; m es mili.", "El kWp es la potencia en condiciones estándar de prueba.", "1 kWh = 3 600 000 J.", "Lleva todo a la misma unidad para comparar."]
    },
    {
      id: "2-3", t: "Leer tu recibo de CFE", d: "Periodo bimestral, escalones básico, intermedio y excedente, tarifas 1 a 1F, DAC, subsidio.", min: 45, e: true,
      preg: "Tu recibo dice 520 kWh y tu vecino pagó el doble que tú consumiendo solo un poco más. ¿Cómo es posible?",
      obj: ["Identificar en el recibo de CFE la tarifa, el periodo, el consumo, los escalones y el historial.", "Explicar cómo funcionan los escalones de precio y el riesgo de pasar a la tarifa DAC."],
      txt: `El recibo de luz es el documento más importante para decidir si te conviene instalar paneles. Vamos a leerlo parte por parte.

## Las partes del recibo doméstico
1. **Datos del servicio:** nombre, dirección, número de servicio y número de medidor.
2. **Tarifa:** por ejemplo 1, 1A, 1B, 1C, 1D, 1E, 1F o DAC.
3. **Periodo facturado:** normalmente **dos meses** (bimestral).
4. **Lecturas del medidor:** lectura anterior, lectura actual y la diferencia, que es tu **consumo en kWh**.
5. **Desglose por escalones:** básico, intermedio y excedente, con sus kWh y precios.
6. **Subtotal, IVA (16 %), otros cargos y total a pagar.**
7. **Gráfica de historial:** el consumo de los últimos bimestres. ¡Guárdala! Es la base para dimensionar paneles.

## Las tarifas domésticas regionales
Las tarifas **1 a 1F** dependen de la **temperatura media en verano** de tu localidad. Las regiones más calurosas tienen tarifas con más kWh a precio subsidiado en verano (por ejemplo, la 1F en zonas muy cálidas de Sonora, Sinaloa o Baja California).

## Los escalones
Los primeros kWh se cobran barato y los siguientes más caro. En la tarifa 1, por ejemplo, el bimestre se divide aproximadamente en:
| Escalón | kWh del bimestre (tarifa 1) | Precio por kWh (orientativo) |
|---|---|---|
| Básico | primeros 150 | ≈ 1,10 $ |
| Intermedio | siguientes 130 | ≈ 1,34 $ |
| Excedente | lo que pase de 280 | ≈ 3,92 $ |

Los precios cambian cada mes y varían por tarifa y temporada: verifica los vigentes en CFE. Lo importante es la lógica: **los kWh del escalón excedente cuestan casi tres veces más** que los básicos.

## La tarifa DAC
Si tu **consumo promedio mensual de los últimos 12 meses** supera el límite de alto consumo de tu tarifa (en la tarifa 1, 250 kWh al mes, o sea 500 al bimestre), CFE te reclasifica a la **tarifa DAC** (doméstica de alto consumo). La DAC **no tiene subsidio**: tiene un cargo fijo y un precio por kWh mucho más alto en todos los kWh. Para volver a tu tarifa normal, debes bajar tu promedio de 12 meses por debajo del límite.

## La respuesta a la pregunta
Tu vecino probablemente ya pasó a **DAC**, o tiene más kWh en el escalón excedente. Por eso un pequeño aumento de consumo puede disparar el recibo.

## Por qué el recibo importa para los paneles
Los paneles reducen primero los kWh más caros (excedente o DAC). Si estás en DAC, instalar paneles para bajar tu promedio puede devolverte a la tarifa subsidiada: es uno de los casos con mejor retorno de inversión (módulo 10).`,
      idea: "El recibo bimestral cobra los kWh por escalones (básico, intermedio, excedente) según tu tarifa regional. Si tu promedio de 12 meses supera el límite, pasas a DAC, sin subsidio y mucho más cara.",
      mx: "Los límites de consumo para DAC dependen de la tarifa regional: en la tarifa 1 es de 250 kWh al mes; en las tarifas de zonas cálidas el límite es mayor. Verifica el de tu tarifa en la página de tarifas de CFE.",
      vig: "precios de los escalones y límites de DAC de CFE",
      ej: { enun: "En la tarifa 1, con los precios orientativos de la tabla, ¿cuánto cuesta la energía de un bimestre de 400 kWh antes de IVA?", pasos: ["Básico: 150 × 1,10 = 165,00 $.", "Intermedio: 130 × 1,34 = 174,20 $.", "Excedente: 400 − 280 = 120 kWh × 3,92 = 470,40 $.", "Subtotal = 165,00 + 174,20 + 470,40 = 809,60 $."], res: "Unos 809,60 $ antes de IVA; con 16 % de IVA, unos 939 $. Los 120 kWh excedentes cuestan más que los 280 primeros." },
      calc: "C3", exp: "e-recibo",
      vida: "Toma tu último recibo e identifica: tarifa, periodo, consumo, kWh en cada escalón y el historial. Copia los datos en la calculadora [C3](#/calculadora/C3) con los precios de tu recibo.",
      err: ["Leer el total a pagar sin mirar los kWh: el total cambia con los precios, los kWh no.", "Ignorar el historial: un solo bimestre no basta para dimensionar paneles.", "Pensar que la DAC se quita bajando el consumo un solo bimestre: se calcula con el promedio de 12 meses."],
      ejer: [["¿Cada cuánto llega normalmente el recibo doméstico?", "Cada dos meses (bimestral)."], ["Con la tarifa 1, ¿cuántos kWh del bimestre entran en los escalones básico e intermedio juntos?", "150 + 130 = 280 kWh."], ["¿Qué pasa si tu promedio mensual de 12 meses supera el límite de tu tarifa?", "Pasas a la tarifa DAC, sin subsidio."]],
      quiz: [
        { t: "om", p: "¿Qué escalón tiene el precio más alto?", o: ["Excedente", "Básico", "Intermedio", "Todos cuestan igual"], c: 0, e: "Cuesta casi tres veces más que el básico." },
        { t: "om", p: "La tarifa DAC…", o: ["No tiene subsidio", "Es la más barata", "Solo aplica a negocios", "Es para zonas frías"], c: 0, e: "Doméstica de alto consumo, sin subsidio." },
        { t: "vf", p: "Las tarifas 1A a 1F se asignan según la temperatura media en verano de la localidad.", c: true, e: "Las zonas más calurosas tienen más kWh subsidiados en verano." },
        { t: "om", p: "Para dimensionar paneles conviene usar…", o: ["El historial de 12 meses", "Solo el último bimestre", "El total a pagar", "El número de medidor"], c: 0, e: "El consumo cambia con las estaciones." },
        { t: "num", p: "En la tarifa 1, si consumes 330 kWh en el bimestre, ¿cuántos kWh caen en el escalón excedente?", r: 50, u: "kWh", e: "330 − 280 = 50 kWh." }
      ],
      res: ["El recibo doméstico es bimestral y cobra kWh por escalones.", "Las tarifas 1 a 1F dependen del clima de tu localidad.", "El escalón excedente cuesta casi tres veces más que el básico.", "Si tu promedio de 12 meses supera el límite, pasas a DAC.", "Los paneles reducen primero los kWh más caros."]
    },
    {
      id: "2-4", t: "Cuánto consume cada aparato", d: "Refrigerador, aire acondicionado, bomba de agua; consumo fantasma.", min: 40, e: true,
      preg: "¿Qué crees que consume más en un bimestre: la televisión, el refrigerador o la plancha?",
      obj: ["Calcular el consumo bimestral de los aparatos de una casa.", "Identificar los aparatos que más pesan en el recibo y el consumo fantasma."],
      txt: `Para saber cuántos paneles necesitas, o cómo bajar tu recibo, tienes que saber **dónde** se va la energía de tu casa.

## La fórmula
> **kWh por bimestre = potencia (W) × horas de uso al día × días ÷ 1 000**

Usa 60 días si el aparato se usa a diario.

## Consumos típicos (orientativos)
| Aparato | Potencia | Uso típico | kWh por bimestre |
|---|---|---|---|
| Refrigerador moderno | 150 W (el compresor prende y apaga) | ≈ 10 h efectivas | ≈ 90 |
| Refrigerador viejo (más de 10 años) | 250 W | ≈ 12 h | ≈ 180 |
| Aire acondicionado 1 ton (de velocidad variable) | 900 W | 8 h | ≈ 430 |
| Aire acondicionado 1 ton (convencional) | 1 300 W | 8 h | ≈ 620 |
| Ventilador | 60 W | 8 h | ≈ 29 |
| Televisión LED | 100 W | 5 h | 30 |
| Lavadora | 500 W | 1 h, 16 días | 8 |
| Plancha | 1 200 W | 0,5 h, 16 días | ≈ 10 |
| Bomba de agua ½ HP | 375 W | 1 h | ≈ 23 |
| Focos LED (6 de 9 W) | 54 W | 6 h | ≈ 19 |
| Computadora portátil | 60 W | 6 h | ≈ 22 |
| Módem | 12 W | 24 h | ≈ 17 |

Respuesta a la pregunta: el **refrigerador**, porque funciona las 24 horas. La plancha es potente pero se usa poco.

## Los grandes consumidores
En casi todas las casas, tres o cuatro aparatos explican la mayor parte del consumo:
1. **Aire acondicionado** (en zonas calurosas, puede ser más de la mitad del recibo de verano).
2. **Refrigerador**, sobre todo si es viejo o tiene el empaque roto.
3. **Bomba de agua** o **calentador eléctrico**.
4. **Secadora** o **horno eléctrico**, si los hay.

## El consumo fantasma
Muchos aparatos siguen consumiendo apagados: televisores, decodificadores, microondas, cargadores, consolas. Cada uno gasta poco (1 a 10 W), pero juntos y las 24 horas pueden sumar de 20 a 40 kWh por bimestre. Una regleta con interruptor lo elimina.

## Cómo saber la potencia de un aparato
- En la **etiqueta** o placa de datos: busca «W» o «watts».
- Si solo dice voltaje y corriente: **P = V × I** (por ejemplo, 127 V × 2 A ≈ 254 W).
- En el **manual** o en la página del fabricante.
- Con un **medidor de enchufe** (wattímetro), que se conecta entre el contacto y el aparato.

## Compara con tu recibo
Suma todo. Si tu total es mucho menor que el recibo, olvidaste un aparato, el refrigerador está fallando o hay una fuga en la instalación. Si es parecido, ya sabes dónde ahorrar.`,
      idea: "kWh por bimestre = W × horas al día × días ÷ 1 000. Pocos aparatos (aire acondicionado, refrigerador, bomba) explican la mayor parte del recibo; el consumo fantasma también suma.",
      mx: "En el norte y las costas, el aire acondicionado puede triplicar el recibo de verano. Por eso la tarifa de esas regiones (1C a 1F) tiene más kWh subsidiados en verano y por eso muchas casas de esas zonas instalan paneles.",
      form: [["kWh = W × h/día × días ÷ 1 000", "Consumo de un aparato en el periodo."], ["P = V × I", "Potencia si solo conoces voltaje y corriente."]],
      ej: { enun: "Un aire acondicionado de 1 300 W se usa 8 h al día los 60 días del bimestre. ¿Cuántos kWh consume y cuánto cuesta si esos kWh se pagan a 3,92 $ (excedente)?", pasos: ["kWh = 1 300 × 8 × 60 ÷ 1 000 = 624 kWh.", "Costo = 624 × 3,92 = 2 446 $."], res: "Unos 624 kWh y casi 2 450 $ por bimestre: cambiarlo por uno de velocidad variable de 900 W ahorraría unos 192 kWh." },
      calc: "C2", exp: "e-consumo",
      vida: "Haz el inventario de tu casa con la calculadora [C2](#/calculadora/C2). Ordena los aparatos de mayor a menor consumo y compara el total con tu recibo.",
      err: ["Pensar que lo que más potencia tiene siempre es lo que más consume.", "Olvidar el refrigerador porque «siempre está ahí».", "Ignorar el consumo fantasma de los aparatos en espera."],
      ejer: [["¿Cuántos kWh por bimestre consume un módem de 12 W encendido siempre?", "12 × 24 × 60 ÷ 1 000 = 17,3 kWh."], ["Una bomba de 375 W funciona 1,5 h al día. ¿kWh por bimestre?", "375 × 1,5 × 60 ÷ 1 000 = 33,75 kWh."], ["¿Qué potencia tiene un aparato de 127 V y 3 A?", "127 × 3 = 381 W."]],
      quiz: [
        { t: "num", p: "¿Cuántos kWh por bimestre consume un ventilador de 60 W usado 8 h diarias?", r: 28.8, u: "kWh", e: "60 × 8 × 60 ÷ 1 000 = 28,8 kWh." },
        { t: "om", p: "¿Qué aparato suele consumir más en una casa de zona calurosa?", o: ["El aire acondicionado", "El cargador del celular", "El módem", "Un foco LED"], c: 0, e: "Puede ser más de la mitad del recibo de verano." },
        { t: "vf", p: "Un televisor apagado con el control puede seguir consumiendo energía.", c: true, e: "Es el consumo fantasma o en espera." },
        { t: "om", p: "¿Por qué el refrigerador consume tanto?", o: ["Porque funciona las 24 horas", "Porque tiene 5 000 W", "Porque usa gas", "No consume"], c: 0, e: "Su compresor prende y apaga todo el día." },
        { t: "om", p: "Si solo conoces el voltaje y la corriente, la potencia es…", o: ["V × I", "V ÷ I", "V + I", "I ÷ V"], c: 0, e: "P = V × I." }
      ],
      res: ["kWh = W × horas × días ÷ 1 000.", "Pocos aparatos explican la mayor parte del consumo.", "El refrigerador consume mucho porque funciona todo el día.", "El consumo fantasma puede sumar 20–40 kWh por bimestre.", "Compara tu inventario con el recibo para encontrar fugas."]
    },
    {
      id: "2-5", t: "Eficiencia y pérdidas", d: "Cadena de conversiones; por qué ninguna máquina llega al 100 %.", min: 30,
      preg: "Si un panel solar tiene «solo» 22 % de eficiencia, ¿significa que desperdicia el 78 % de la energía? ¿Es eso malo?",
      obj: ["Calcular la eficiencia de una conversión y de una cadena de conversiones.", "Comparar eficiencias típicas de tecnologías de energía."],
      txt: `La **eficiencia** es el porcentaje de la energía que entra a un aparato que sale convertida en energía útil. El resto se pierde, casi siempre como calor.

> **Eficiencia (%) = energía útil que sale ÷ energía que entra × 100**

## Ninguna máquina llega al 100 %
Siempre hay rozamiento, resistencia eléctrica, calor que escapa o luz que no se aprovecha. Algunas eficiencias típicas:
| Conversión | Eficiencia aproximada |
|---|---|
| Panel solar comercial (luz → electricidad) | 20 – 23 % |
| Fotosíntesis de las plantas (luz → química) | 1 – 2 % |
| Motor eléctrico grande | 90 – 96 % |
| Motor de gasolina de un auto | 25 – 35 % |
| Central de vapor (carbón, combustóleo) | 33 – 40 % |
| Ciclo combinado de gas | 55 – 60 % |
| Aerogenerador (viento → electricidad) | 40 – 50 % |
| Turbina hidráulica grande | 85 – 93 % |
| Inversor solar | 96 – 98 % |
| Batería de litio (carga y descarga) | 90 – 95 % |
| Foco incandescente (electricidad → luz) | ≈ 5 % |
| Foco LED | 30 – 40 % |

## La cadena de eficiencias
Cuando hay varias conversiones seguidas, las eficiencias se **multiplican**. Por ejemplo, la electricidad de una central de vapor que llega a un foco incandescente:
- Central: 35 % → transmisión y distribución: 90 % → foco: 5 %.
- Total: 0,35 × 0,90 × 0,05 = 0,016 → ¡solo 1,6 % de la energía del combustible se vuelve luz!

Con un foco LED y electricidad solar del techo (sin transmisión), la cadena es mucho mejor.

## Respuesta a la pregunta
Un panel de 22 % no «desperdicia» combustible: la luz del Sol que no convierte iba a llegar al techo de todos modos y convertirse en calor. Lo que importa en la práctica es **cuántos kWh produce por metro cuadrado y por peso invertido**. Por eso un panel de menor eficiencia pero más barato puede convenir si tienes techo de sobra; si tienes poco espacio, conviene uno más eficiente.

## La eficiencia como fuente de energía
Ahorrar energía con aparatos eficientes es la «fuente» más barata y limpia: un kWh que no se consume no hay que generarlo ni pagarlo. Por eso, antes de instalar paneles, conviene reducir el consumo (lección 2.8 y 10.3).`,
      idea: "Eficiencia = energía útil ÷ energía que entra. En una cadena de conversiones, las eficiencias se multiplican. En un panel, lo que importa es cuántos kWh produce por metro cuadrado y por peso invertido.",
      mx: "La CONUEE publica normas de eficiencia energética para refrigeradores, aires acondicionados, motores y focos. La etiqueta amarilla de eficiencia en los aparatos te dice cuánto consumen comparados con el límite de la norma.",
      form: [["η = E útil ÷ E entrada × 100", "Eficiencia en porcentaje."], ["η total = η₁ × η₂ × η₃ …", "Eficiencia de una cadena de conversiones."]],
      ej: { enun: "Un panel recibe 1 000 W de luz en 2 m² y entrega 440 W. ¿Cuál es su eficiencia?", pasos: ["Energía útil (potencia que sale) = 440 W.", "Energía que entra = 1 000 W/m² × 2 m² = 2 000 W.", "η = 440 ÷ 2 000 × 100 = 22 %."], res: "La eficiencia del panel es de 22 %." },
      vida: "Busca la etiqueta amarilla de eficiencia energética de tu refrigerador o del que venden en una tienda y anota su consumo anual en kWh. Compáralo con uno viejo.",
      err: ["Pensar que una eficiencia de 22 % hace inútil a un panel.", "Sumar las eficiencias de una cadena en lugar de multiplicarlas.", "Olvidar las pérdidas de transmisión y distribución de la red."],
      ejer: [["Un motor recibe 1 000 W y entrega 920 W de potencia mecánica. ¿Eficiencia?", "92 %."], ["Una cadena tiene eficiencias de 90 %, 95 % y 80 %. ¿Eficiencia total?", "0,9 × 0,95 × 0,8 = 0,684 → 68,4 %."], ["¿Qué foco es más eficiente: incandescente o LED?", "El LED (30–40 % contra ≈ 5 %)."]],
      quiz: [
        { t: "num", p: "Un aparato recibe 500 W y entrega 400 W útiles. ¿Cuál es su eficiencia en %?", r: 80, u: "%", e: "400 ÷ 500 × 100 = 80 %." },
        { t: "om", p: "En una cadena de conversiones, la eficiencia total se obtiene…", o: ["Multiplicando las eficiencias", "Sumando las eficiencias", "Tomando la mayor", "Restándolas"], c: 0, e: "Cada etapa aprovecha solo una fracción de la anterior." },
        { t: "om", p: "¿Qué eficiencia típica tiene un panel solar comercial actual?", o: ["20 – 23 %", "95 %", "1 %", "60 %"], c: 0, e: "Es mucho mayor que la fotosíntesis (1–2 %)." },
        { t: "vf", p: "Un inversor solar moderno tiene una eficiencia de 96 a 98 %.", c: true, e: "Pierde muy poca energía." },
        { t: "om", p: "¿Cuál es la «fuente» de energía más barata?", o: ["La que se ahorra con eficiencia", "El carbón", "El diésel", "Las baterías"], c: 0, e: "Un kWh que no se consume no se paga." }
      ],
      res: ["Eficiencia = energía útil ÷ energía que entra.", "Ninguna máquina llega al 100 %; lo que se pierde es sobre todo calor.", "En una cadena, las eficiencias se multiplican.", "En paneles importan los kWh por m² y por peso invertido.", "La eficiencia energética es la fuente más barata."]
    },
    {
      id: "2-6", t: "Capacidad frente a energía: el factor de planta", d: "Por qué 1 MW solar no produce lo mismo que 1 MW geotérmico.", min: 40, e: true,
      preg: "Un parque solar de 100 MW y una central geotérmica de 100 MW tienen la «misma potencia». ¿Producen lo mismo en un año?",
      obj: ["Calcular el factor de planta de una central.", "Comparar los factores de planta típicos de cada tecnología y usarlos para estimar la energía anual."],
      txt: `La **capacidad instalada** de una central es su potencia máxima, en MW. Pero ninguna central funciona al 100 % todo el año: el sol se oculta, el viento cambia, el agua escasea o hay mantenimiento. Para comparar centrales se usa el **factor de planta** (también llamado factor de capacidad).

> **Factor de planta = energía producida en un año ÷ (capacidad × 8 760 horas)**

Un año tiene 8 760 horas. Si una central de 100 MW funcionara a plena potencia todo el año, produciría 100 × 8 760 = 876 000 MWh. Si en realidad produjo 219 000 MWh, su factor de planta es 219 000 ÷ 876 000 = 0,25 = **25 %**.

## Factores de planta típicos
| Tecnología | Factor de planta aproximado |
|---|---|
| Solar fotovoltaica (sin seguidor) | 18 – 25 % |
| Solar con seguidor de un eje | 24 – 32 % |
| Eólica en tierra | 25 – 45 % |
| Eólica marina | 40 – 55 % |
| Hidroeléctrica | 30 – 60 % (depende del agua) |
| Geotérmica | 75 – 90 % |
| Nuclear | 85 – 93 % |
| Ciclo combinado de gas | 50 – 70 % (según se despache) |

## Respuesta a la pregunta
No. Con 25 % de factor de planta, el parque solar produce unos 219 000 MWh al año; la geotérmica, con 85 %, unos 745 000 MWh. La geotérmica produce **más de tres veces** la energía con la misma capacidad.

## Por qué la solar tiene un factor bajo
No es que funcione mal: simplemente **no hay sol de noche**, y en la mañana y la tarde la luz es más débil. Un factor de 25 % equivale a unas 6 horas al día a plena potencia, que es justamente el concepto de **horas solares pico** (lección 3.4).

## Factor de planta bajo no significa caro
Aunque la solar produce menos por MW, construir un MW solar es mucho más barato que uno geotérmico o nuclear. Lo que importa al final es el **costo por kWh** (costo nivelado, lección 8.8).

## Lee bien las noticias
- «México instaló 2 000 MW de solar» habla de **capacidad**.
- «La solar generó 6 % de la electricidad» habla de **energía**.
Si la solar tiene 12 % de la capacidad del país, puede generar solo 6 % de la energía por su factor de planta.`,
      idea: "Factor de planta = energía anual ÷ (capacidad × 8 760 h). La solar ronda 20–25 %, la eólica 25–45 %, la geotermia 75–90 %. Con la misma capacidad, producen cantidades muy distintas de energía.",
      mx: "Los campos geotérmicos de Cerro Prieto y Los Azufres tienen factores de planta altos porque producen día y noche. Los parques solares de Coahuila y Sonora rondan 25–30 % porque muchos usan seguidores que giran con el Sol.",
      form: [["FP = E anual ÷ (P × 8 760)", "Factor de planta."], ["E anual = P × 8 760 × FP", "Energía anual a partir de la capacidad."]],
      ej: { enun: "Un parque eólico de 50 MW tiene un factor de planta de 38 %. ¿Cuánta energía produce al año?", pasos: ["E = P × 8 760 × FP.", "E = 50 MW × 8 760 h × 0,38.", "E = 166 440 MWh."], res: "Unos 166 000 MWh al año, suficientes para unas 55 000 casas de 3 000 kWh." },
      vida: "Busca la capacidad y la generación anual de una central de la página [centrales de México](#/centrales) o de un informe de CFE y calcula su factor de planta.",
      err: ["Comparar centrales solo por sus MW.", "Pensar que un factor de planta bajo significa que la tecnología es mala o cara.", "Olvidar que el año tiene 8 760 horas."],
      ejer: [["¿Cuántas horas tiene un año?", "8 760 (365 × 24)."], ["Una central de 20 MW produjo 140 160 MWh en un año. ¿Factor de planta?", "140 160 ÷ (20 × 8 760) = 0,8 = 80 %."], ["¿A cuántas horas diarias a plena potencia equivale un factor de 25 %?", "0,25 × 24 = 6 horas."]],
      quiz: [
        { t: "num", p: "Una central de 10 MW con factor de planta de 50 %, ¿cuántos MWh produce al año?", r: 43800, u: "MWh", e: "10 × 8 760 × 0,5 = 43 800 MWh." },
        { t: "om", p: "¿Qué tecnología tiene el factor de planta más alto?", o: ["Geotérmica", "Solar", "Eólica en tierra", "Todas igual"], c: 0, e: "Produce casi todo el tiempo." },
        { t: "vf", p: "Un factor de planta bajo significa que una tecnología es cara.", c: false, e: "La solar tiene factor bajo y es de las más baratas." },
        { t: "om", p: "«La solar es 12 % de la capacidad instalada» se refiere a…", o: ["MW", "MWh", "Litros", "Toneladas"], c: 0, e: "La capacidad se mide en potencia." },
        { t: "om", p: "El factor de planta de la solar sin seguidor suele ser de…", o: ["18 – 25 %", "90 %", "1 %", "60 %"], c: 0, e: "No hay sol de noche y la luz es débil en la mañana y la tarde." }
      ],
      res: ["Capacidad (MW) no es lo mismo que energía (MWh).", "FP = energía anual ÷ (capacidad × 8 760 h).", "Solar 18–25 %, eólica 25–45 %, geotermia 75–90 %.", "Un FP bajo no significa que sea cara: importa el costo por kWh.", "Lee las noticias distinguiendo capacidad y generación."]
    },
    {
      id: "2-7", t: "Demanda, intermitencia y la curva del pato", d: "Cómo se equilibra la red hora por hora.", min: 35,
      preg: "A las 8 de la noche todos llegan a casa, prenden la luz y el aire acondicionado… y el sol ya se ocultó. ¿De dónde sale esa electricidad?",
      obj: ["Describir cómo cambia la demanda de electricidad durante el día y cómo se equilibra la red.", "Explicar la curva del pato y las soluciones a la intermitencia."],
      txt: `La electricidad tiene una característica especial: **casi no se almacena en la red**. En cada segundo, la generación tiene que ser igual al consumo. Si se genera de menos, la frecuencia de la red (60 Hz) baja y, si no se corrige, puede haber apagones. El **CENACE** se encarga de ese equilibrio en México.

## La curva de demanda
La demanda cambia durante el día:
- **Madrugada:** demanda baja (la mayoría duerme).
- **Mañana:** sube con oficinas, escuelas y comercios.
- **Tarde:** en verano, el aire acondicionado la eleva mucho.
- **Noche (19 a 22 h):** el **pico**: todos en casa, luces, cocina, televisión y aire acondicionado.

## Las centrales según su papel
- **Base:** funcionan casi siempre (nuclear, geotérmica, algunos ciclos combinados).
- **Intermedias y de pico:** se encienden y apagan según la demanda (turbinas de gas, hidroeléctricas, que pueden subir potencia en minutos).
- **Variables:** solar y eólica, que producen cuando hay recurso. Como su combustible es gratis, se usan primero cuando están disponibles.

## La curva del pato
Si a la demanda total le restas lo que producen la solar y la eólica, obtienes la **demanda neta**: lo que deben cubrir las demás centrales. Con mucha solar, la demanda neta:
1. Baja mucho al **mediodía** (la «panza» del pato).
2. Sube muy rápido al **atardecer**, cuando el sol se va y la gente llega a casa (el «cuello» del pato).
Esa subida rápida, llamada **rampa**, exige centrales capaces de arrancar rápido. El nombre viene de California, donde la gráfica se parece a un pato.

## Las soluciones a la intermitencia
1. **Almacenamiento:** baterías que se cargan al mediodía y descargan en la noche; centrales de bombeo.
2. **Mezcla de fuentes:** el viento suele soplar más de noche en algunas regiones y complementa a la solar.
3. **Hidroeléctricas:** guardan agua en el embalse y generan cuando hace falta.
4. **Redes más grandes e interconectadas:** si en un lugar está nublado, en otro hace sol.
5. **Respuesta a la demanda:** mover consumos a las horas de sol (bombear agua, cargar autos, enfriar edificios al mediodía).
6. **Buenas previsiones** del clima para planear.

## Respuesta a la pregunta
A las 8 de la noche, la electricidad sale sobre todo de centrales de gas, hidroeléctricas, eólicas (si hay viento) y, cada vez más, de baterías cargadas durante el día.`,
      idea: "La generación debe igualar el consumo en cada segundo. Con mucha solar, la demanda neta baja al mediodía y sube rápido al atardecer (curva del pato); se resuelve con almacenamiento, mezcla de fuentes, hidroeléctricas, redes interconectadas y respuesta a la demanda.",
      mx: "En México, el pico de demanda nacional ocurre en verano por el aire acondicionado, sobre todo en el norte y la península de Yucatán. El CENACE publica en su página la demanda y la generación casi en tiempo real.",
      sim: "S13",
      vida: "En la simulación [S13](#/simulacion/S13) pon la solar en 0, 25 y 50 %. Dibuja cómo cambia la demanda neta y luego agrega 20 % de baterías. Escribe qué pasa con la rampa de la tarde.",
      err: ["Pensar que la red guarda la electricidad que sobra como un tanque.", "Creer que la intermitencia hace imposible usar mucha solar: tiene soluciones conocidas.", "Pensar que el pico de demanda es al mediodía: en las casas suele ser en la noche."],
      ejer: [["¿Qué pasa con la frecuencia de la red si falta generación?", "Baja por debajo de 60 Hz; si no se corrige puede haber apagones."], ["¿Qué es la demanda neta?", "La demanda total menos la generación solar y eólica."], ["Nombra dos soluciones a la intermitencia.", "Por ejemplo: baterías, hidroeléctricas, mezcla con eólica, redes interconectadas, respuesta a la demanda."]],
      quiz: [
        { t: "om", p: "¿Quién equilibra la generación y la demanda en México?", o: ["El CENACE", "El SAT", "Cada casa", "La CONUEE"], c: 0, e: "Opera la red en tiempo real." },
        { t: "om", p: "En la curva del pato, la demanda neta…", o: ["Baja al mediodía y sube rápido al atardecer", "Es igual todo el día", "Sube al mediodía", "Solo cambia en invierno"], c: 0, e: "Por la producción solar del mediodía." },
        { t: "vf", p: "Las baterías pueden cargarse al mediodía con energía solar y descargarse en la noche.", c: true, e: "Así aplanan la curva del pato." },
        { t: "om", p: "¿Qué central puede subir su potencia en minutos para cubrir una rampa?", o: ["Una hidroeléctrica", "Una geotérmica de base", "Un panel solar", "Una nuclear"], c: 0, e: "Basta abrir más las compuertas." },
        { t: "om", p: "Mover el bombeo de agua a las horas de sol es un ejemplo de…", o: ["Respuesta a la demanda", "Factor de planta", "DAC", "Degradación"], c: 0, e: "Se ajusta el consumo a la oferta." }
      ],
      res: ["En la red, la generación debe igualar el consumo en cada segundo.", "La demanda tiene su pico en la noche y, en verano, en la tarde.", "Demanda neta = demanda − solar − eólica.", "La curva del pato baja al mediodía y sube rápido al atardecer.", "Soluciones: almacenamiento, mezcla, hidro, redes y respuesta a la demanda."]
    },
    {
      id: "2-8", t: "Primero ahorrar", d: "Focos LED, refrigerador, aislamiento: el kWh más barato es el que no se usa.", min: 30, e: true,
      preg: "Antes de gastar en paneles, ¿qué cambios baratos en tu casa podrían bajar tu recibo?",
      obj: ["Identificar medidas de ahorro de energía de bajo costo y alto impacto.", "Estimar el ahorro de cambiar un aparato por uno eficiente."],
      txt: `Los especialistas en energía tienen una regla: **primero eficiencia, luego renovables**. Cada kWh que dejas de consumir es un kWh que no tienes que generar con paneles, ni pagar, ni emitir. Además, un sistema solar más pequeño cuesta menos.

## Medidas sin costo
- Apaga luces y aparatos que no usas.
- Desconecta cargadores y aparatos en espera, o usa regletas con interruptor.
- Ajusta el aire acondicionado a **24–25 °C**; cada grado menos aumenta el consumo alrededor de 6 a 8 %.
- Cierra puertas y ventanas cuando el aire está encendido.
- No abras el refrigerador de más ni metas comida caliente.
- Lava con carga completa y plancha mucha ropa de una vez.
- Usa la luz natural del día.

## Medidas de bajo costo
- Cambia todos los focos a **LED**: consumen 80 % menos que los incandescentes y duran 15 veces más.
- Cambia el **empaque** del refrigerador si no sella (prueba con una hoja de papel: si sale fácil, está mal).
- Instala un **temporizador** a la bomba de agua y revisa fugas de agua (la bomba trabaja de más).
- Pon **cortinas o películas** reflejantes en ventanas al sol.
- Pinta el techo de **blanco** o con impermeabilizante reflectivo: en clima caluroso reduce varios grados la temperatura interior.

## Medidas de inversión
- Cambia el **refrigerador** de más de 10 años por uno eficiente: puede ahorrar 80 a 100 kWh por bimestre.
- Cambia el **aire acondicionado** convencional por uno **de velocidad variable**: ahorra 30 a 50 %.
- **Aísla** el techo y sella las rendijas.
- Cambia el calentador eléctrico por uno **solar** (módulo 5).

## Calcular el ahorro
> **Ahorro (kWh) = (potencia vieja − potencia nueva) × horas × días ÷ 1 000**

Cambiar 10 focos incandescentes de 60 W por LED de 9 W usados 5 horas al día: (600 − 90) × 5 × 60 ÷ 1 000 = **153 kWh por bimestre**.

## Por qué importa antes de los paneles
Si tu casa consume 800 kWh al bimestre y con eficiencia baja a 600, el sistema solar necesario es **25 % más pequeño**. Y si estás en DAC, el ahorro puede devolverte a tu tarifa subsidiada sin invertir en paneles.`,
      idea: "Primero eficiencia, luego renovables: apagar, desconectar, focos LED, buen empaque del refrigerador y aire acondicionado a 24–25 °C bajan el recibo y reducen el tamaño (y el costo) del sistema solar.",
      mx: "La CONUEE y el FIDE publican guías de ahorro de energía y programas para cambiar refrigeradores y aires acondicionados viejos por eficientes. Revisa si hay un programa vigente en tu estado.",
      form: [["Ahorro = (P vieja − P nueva) × h × días ÷ 1 000", "kWh ahorrados al cambiar un aparato."]],
      ej: { enun: "Cambias un refrigerador viejo de 250 W (12 h efectivas al día) por uno nuevo de 150 W (10 h). ¿Cuánto ahorras por bimestre y cuánto dinero si esos kWh costaban 1,34 $?", pasos: ["Viejo: 250 × 12 × 60 ÷ 1 000 = 180 kWh.", "Nuevo: 150 × 10 × 60 ÷ 1 000 = 90 kWh.", "Ahorro = 90 kWh por bimestre.", "Dinero = 90 × 1,34 = 120,60 $ por bimestre."], res: "Unos 90 kWh y 120 $ por bimestre, más de 700 $ al año, sin contar que el refrigerador viejo podría hacerte subir de escalón." },
      calc: "C2",
      vida: "Haz una lista de 5 medidas de ahorro para tu casa y calcula cuántos kWh ahorrarías con cada una. Aplica al menos una esta semana y compara tu siguiente recibo.",
      err: ["Instalar paneles sin revisar antes el consumo: pagas un sistema más grande de lo necesario.", "Poner el aire acondicionado a 18 °C pensando que enfría más rápido: solo gasta más.", "Creer que apagar y prender los focos LED los descompone."],
      ejer: [["¿Cuánto ahorras al cambiar 6 focos de 60 W por LED de 9 W usados 4 h al día (bimestre)?", "(360 − 54) × 4 × 60 ÷ 1 000 = 73,4 kWh."], ["¿A qué temperatura conviene poner el aire acondicionado?", "24–25 °C."], ["¿Cómo pruebas el empaque del refrigerador?", "Cierra la puerta sobre una hoja de papel: si sale fácil, el empaque no sella."]],
      quiz: [
        { t: "om", p: "La regla de los especialistas es…", o: ["Primero eficiencia, luego renovables", "Primero paneles, luego ahorro", "No ahorrar nunca", "Solo usar baterías"], c: 0, e: "El kWh más barato es el que no se usa." },
        { t: "num", p: "¿Cuántos kWh por bimestre ahorras al cambiar un foco de 60 W por uno LED de 9 W usado 5 h al día?", r: 15.3, u: "kWh", e: "(60 − 9) × 5 × 60 ÷ 1 000 = 15,3 kWh." },
        { t: "vf", p: "Un aire acondicionado de velocidad variable ahorra entre 30 y 50 % frente a uno convencional.", c: true, e: "Regula su velocidad en lugar de prender y apagar." },
        { t: "om", p: "Si reduces tu consumo de 800 a 600 kWh por bimestre, el sistema solar necesario…", o: ["Es 25 % más pequeño", "Es más grande", "Es igual", "Ya no hace falta nunca"], c: 0, e: "200 ÷ 800 = 25 %." },
        { t: "om", p: "Pintar el techo de blanco en clima caluroso…", o: ["Reduce la temperatura interior", "Aumenta el consumo", "Rompe los paneles", "No tiene efecto"], c: 0, e: "Refleja la radiación solar." }
      ],
      res: ["Primero eficiencia, luego renovables.", "Medidas sin costo: apagar, desconectar, aire a 24–25 °C.", "Medidas baratas: focos LED, empaque del refrigerador, temporizadores.", "Medidas de inversión: refrigerador y aire de velocidad variable, aislamiento, calentador solar.", "Ahorrar reduce el tamaño y el costo del sistema solar."]
    }
  ]
});
