// M10. Paneles solares en casa: diagnosticar, dimensionar y calcular
registrarModulo({
  id: "m10", n: 10, nivel: 5, titulo: "Paneles solares en casa: diagnosticar, dimensionar y calcular", quizMin: 30, quizN: 20, minEsperado: 425,
  vig: "tarifas, límites de DAC, precios por kWp, financiamientos y programas de CFE, FIDE o bancos",
  objetivo: "Decidir si conviene instalar paneles en una casa, dimensionar el sistema a partir del recibo, estimar costo, ahorro y retorno de inversión, y cotizar sin caer en fraudes.",
  clave: "paneles casa dimensionar cuantos paneles necesito costo ahorro recibo dac retorno inversion cotizar proveedor fraude financiamiento",
  actividades: ["Leer tu recibo y tu historial con el [experimento del recibo](#/experimento/e-recibo).", "Hacer el [mapa de sombras de tu techo](#/experimento/e-techo) con un adulto.", "Dimensionar tu casa con [C6](#/calculadora/C6) y calcular el retorno con [C9](#/calculadora/C9)."],
  ejemplos: ["Una casa en Jalisco con 600 kWh por bimestre necesita unos 2,1 kWp (4 paneles de 550 W) para cubrir el 100 %.", "Una casa en DAC que baja su promedio por debajo del límite puede recuperar su inversión en 3 a 4 años."],
  sims: ["S12"], calcs: ["C3", "C5", "C6", "C7", "C9"], gen: ["dimension", "paneles", "produccion", "payback", "costoEnergia"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min) con problemas numéricos de dimensionamiento y retorno con valores aleatorios. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena los pasos para dimensionar un sistema solar residencial.", o: ["Reunir el historial de 6 bimestres", "Calcular el consumo anual", "Dividir entre HSP × 365 × PR", "Dividir los W entre la potencia del panel y redondear hacia arriba", "Comprobar que caben en el techo sin sombras"], e: "Consumo → kWp → número de paneles → área.", lec: "10-5" },
    { t: "om", p: "Antes de firmar con un proveedor, lo más importante es…", o: ["Tener al menos tres cotizaciones por escrito comparables", "Pagar todo por adelantado", "Elegir al que promete «cero pesos para siempre»", "Firmar el mismo día"], c: 0, e: "Compara equipo, garantías y producción estimada.", lec: "10-10" }
  ],
  lecciones: [
    {
      id: "10-1", t: "¿Me conviene?", d: "Diagnóstico por tarifa, consumo, techo, sombras, propiedad o renta.", min: 35, e: true,
      preg: "Dos familias quieren paneles: una paga 250 $ al bimestre en tarifa 1 y la otra 4 500 $ en DAC. ¿A cuál le conviene más?",
      obj: ["Evaluar con una lista de criterios si conviene instalar paneles en una casa.", "Identificar los casos con mejor y peor retorno de inversión."],
      txt: `Antes de pedir cotizaciones, haz un **diagnóstico** sencillo. Los paneles casi siempre «funcionan», pero no siempre **convienen** económicamente.

## 1. Tu tarifa y tu consumo
Es el factor más importante, porque define **cuánto vale cada kWh** que dejas de comprar.
| Situación | Precio de los kWh que ahorras | Conveniencia |
|---|---|---|
| Tarifa **DAC** | Muy alto (sin subsidio) | **Excelente**: recuperación de 2 a 4 años |
| Tarifa 1 a 1F con mucho consumo en **excedente** | Alto | **Muy buena**: 3 a 6 años |
| Cerca del límite de DAC (riesgo de pasar) | Alto a futuro | **Buena**: evita caer en DAC |
| Consumo bajo, solo escalones básico e intermedio | Bajo (subsidiado) | **Baja**: más de 10 años |

En la pregunta inicial, a la familia en **DAC** le conviene muchísimo más: cada kWh que deja de comprar vale varias veces más.

## 2. Tu techo
- **Espacio:** cada kWp ocupa unos 5 a 6 m² (lección 10.4).
- **Orientación:** ideal al sur; este u oeste también sirven con algo menos de producción.
- **Sombras:** tinacos, árboles, edificios. Las sombras entre 9 y 15 h son un problema serio.
- **Estado:** si la losa o la impermeabilización necesitan reparación, hazla **antes** de instalar; quitar y volver a poner los paneles cuesta.
- **Estructura:** techos de lámina vieja o muy ligera pueden necesitar refuerzo.

## 3. La propiedad
- **Casa propia:** lo ideal.
- **Renta:** necesitas permiso del dueño; quizá no te convenga si te mudarás pronto (aunque algunos sistemas se pueden desinstalar y llevar).
- **Condominio o departamento:** necesitas acuerdo del condominio y espacio en la azotea común; a veces se instalan sistemas compartidos.

## 4. Tus planes
- ¿Piensas vivir ahí al menos 5 años? El retorno típico está en ese rango.
- ¿Vas a aumentar el consumo (aire acondicionado, auto eléctrico)? Considéralo al dimensionar.
- ¿Tienes apagones frecuentes? Quizá te interese un sistema híbrido (lección 4.6).

## 5. Tu dinero
- ¿Puedes pagar de contado o necesitas financiamiento? (lección 10.9).
- Compara la inversión con otras opciones: un buen sistema puede «rendir» más que una inversión bancaria (lección 10.8).

## Lista rápida
✅ Tarifa DAC o mucho excedente · ✅ Techo propio, soleado y en buen estado · ✅ Vas a vivir ahí 5 años o más → **Muy probablemente te conviene**.
❌ Consumo bajo subsidiado · ❌ Techo con mucha sombra · ❌ Te mudas pronto → **Probablemente no te conviene todavía**; empieza por ahorrar energía (lección 10.3) o un calentador solar (módulo 5).`,
      idea: "Conviene más quien paga los kWh más caros (DAC o mucho excedente), tiene techo propio, soleado y en buen estado, y vivirá ahí 5 años o más. Con consumo bajo subsidiado, el retorno puede pasar de 10 años.",
      mx: "El subsidio a las tarifas domésticas 1 a 1F hace que los primeros kWh sean muy baratos en México; por eso los paneles convienen sobre todo a quien consume mucho o está en DAC. Verifica tu tarifa y el límite de DAC en tu recibo y en la página de CFE.",
      calc: "C3",
      vida: "Aplica la lista rápida a tu casa: tarifa, consumo, techo, propiedad y planes. Escribe tu conclusión: ¿te conviene, te conviene con condiciones o todavía no?",
      err: ["Pensar que los paneles convienen igual a todos.", "Instalar sobre un techo que necesita impermeabilización.", "No considerar si te mudarás pronto."],
      ejer: [["¿Qué tarifa da el mejor retorno a los paneles?", "La DAC."], ["¿Qué hay que hacer antes si la impermeabilización está mal?", "Repararla antes de instalar los paneles."], ["¿Qué necesitas si rentas la casa?", "Permiso del dueño."]],
      quiz: [
        { t: "om", p: "¿A quién le convienen más los paneles?", o: ["A una casa en tarifa DAC", "A una casa con consumo muy bajo subsidiado", "A una casa con techo totalmente sombreado", "A quien se muda el próximo mes"], c: 0, e: "Ahorra los kWh más caros." },
        { t: "vf", p: "Conviene reparar la impermeabilización antes de instalar paneles.", c: true, e: "Quitar y volver a poner los paneles cuesta." },
        { t: "om", p: "Cada kWp ocupa aproximadamente…", o: ["5 a 6 m² de techo", "50 m²", "0,5 m²", "100 m²"], c: 0, e: "Con paneles modernos y pasillos." },
        { t: "om", p: "Si tienes consumo bajo subsidiado, conviene primero…", o: ["Ahorrar energía o considerar un calentador solar", "Instalar 20 paneles", "Pasar a DAC", "Comprar baterías"], c: 0, e: "El retorno de paneles sería largo." },
        { t: "om", p: "En un condominio, para instalar paneles necesitas…", o: ["Acuerdo del condominio y espacio en la azotea", "Solo comprarlos", "Permiso del SAT", "Nada"], c: 0, e: "La azotea suele ser área común." }
      ],
      res: ["La tarifa y el consumo definen cuánto vale cada kWh ahorrado.", "DAC y excedente dan los mejores retornos.", "El techo debe ser propio, soleado, sin sombras y en buen estado.", "Considera tus planes: vivir ahí 5 años o más.", "Si no conviene todavía, empieza por ahorrar energía."]
    },
    {
      id: "10-2", t: "Tu historial de consumo", d: "Los 6 bimestres del recibo, promedio y estacionalidad (verano en zonas cálidas).", min: 40, e: true,
      preg: "En tu recibo de mayo consumiste 900 kWh y en el de enero solo 350. ¿Con cuál dimensionas los paneles?",
      obj: ["Reunir y analizar el historial de consumo de 12 meses.", "Calcular el consumo anual, el promedio bimestral y el promedio mensual para DAC."],
      txt: `## Por qué un solo recibo no basta
El consumo de una casa cambia con las **estaciones**: en zonas calurosas, el aire acondicionado dispara el consumo en verano; en zonas frías, a veces sube en invierno por calefactores. Si dimensionas con el bimestre más alto, el sistema queda **sobrado** (y caro); si usas el más bajo, queda **corto**. Por eso se usa el **historial de 12 meses** (6 bimestres).

## Dónde está el historial
Tu recibo de CFE trae una **gráfica o tabla** con el consumo de los últimos bimestres. También puedes consultarlo en la aplicación o la página de CFE con tu número de servicio. Si no tienes los 12 meses, junta los recibos que puedas y estima los que falten.

## Los cálculos
Con los 6 bimestres:
1. **Consumo anual** = suma de los 6 bimestres.
2. **Promedio bimestral** = consumo anual ÷ 6.
3. **Promedio mensual** = consumo anual ÷ 12 (es el que usa CFE para decidir si pasas a DAC).

Ejemplo de una casa en Hermosillo:
| Bimestre | kWh |
|---|---|
| Ene–feb | 350 |
| Mar–abr | 480 |
| May–jun | 900 |
| Jul–ago | 1 100 |
| Sep–oct | 850 |
| Nov–dic | 420 |
| **Total anual** | **4 100** |

- Promedio bimestral: 4 100 ÷ 6 ≈ **683 kWh**.
- Promedio mensual: 4 100 ÷ 12 ≈ **342 kWh**.

## La estacionalidad y la medición neta
Con **medición neta** (lección 11.2), lo que tus paneles producen de más en primavera (mucho sol, poco aire acondicionado) se guarda como **saldo a favor** y se usa en los bimestres de más consumo. Por eso se dimensiona con el **consumo anual** y no con el bimestre más alto. Verifica con CFE cuánto tiempo dura el saldo a favor en tu contrato.

## Cuidado con la DAC
Si tu promedio mensual está **cerca o por encima** del límite de DAC de tu tarifa, el objetivo puede ser **bajar el promedio** de lo que tomas de la red por debajo de ese límite. Ojo: para el cálculo de DAC cuenta la energía que **recibes de la red**, que con paneles se reduce.

## Cambios previstos
Si piensas comprar un aire acondicionado, una alberca con bomba o un auto eléctrico, súmalo al consumo anual antes de dimensionar. Un auto eléctrico que recorre 12 000 km al año puede sumar unos 2 000 kWh.

## Respuesta a la pregunta
Con ninguno de los dos: se dimensiona con el **consumo anual** (la suma de los 6 bimestres), aprovechando la medición neta.`,
      idea: "Dimensiona con el consumo de 12 meses (6 bimestres), no con un solo recibo. Consumo anual = suma; promedio bimestral = anual ÷ 6; promedio mensual = anual ÷ 12, que es el que define la DAC.",
      mx: "En la app y la página de CFE puedes consultar tu historial de consumo con tu número de servicio. En el norte del país es normal que el consumo de verano sea el doble o el triple que el de invierno.",
      vig: true,
      form: [["E anual = suma de los 6 bimestres", "Consumo anual."], ["Promedio bimestral = E anual ÷ 6", "Para dimensionar."], ["Promedio mensual = E anual ÷ 12", "Para comparar con el límite de DAC."]],
      ej: { enun: "Los bimestres de una casa fueron 400, 520, 780, 840, 610 y 450 kWh. ¿Cuál es el consumo anual y el promedio mensual?", pasos: ["Suma = 400 + 520 + 780 + 840 + 610 + 450 = 3 600 kWh.", "Promedio mensual = 3 600 ÷ 12 = 300 kWh."], res: "3 600 kWh al año y 300 kWh al mes: en la tarifa 1 ya superaría el límite de 250 kWh y estaría en riesgo de DAC." },
      calc: "C3", exp: "e-recibo",
      vida: "Copia el historial de tu recibo en una tabla como la de la lección. Calcula el consumo anual, el promedio bimestral y el mensual, y compáralo con el límite de DAC de tu tarifa.",
      err: ["Dimensionar con el bimestre más alto o con el más bajo.", "Usar el total en pesos en lugar de los kWh.", "Olvidar sumar consumos futuros previstos (aire acondicionado, auto eléctrico)."],
      ejer: [["¿Cuántos bimestres hay en un año?", "Seis."], ["Si el consumo anual es 3 000 kWh, ¿cuál es el promedio mensual?", "250 kWh."], ["¿Por qué se puede dimensionar con el consumo anual?", "Porque con medición neta los excedentes de un bimestre se usan en otros."]],
      quiz: [
        { t: "om", p: "Para dimensionar paneles se usa…", o: ["El consumo de 12 meses", "Solo el recibo más alto", "Solo el recibo más bajo", "El número de focos"], c: 0, e: "Así se consideran todas las estaciones." },
        { t: "num", p: "Bimestres: 300, 350, 500, 550, 400 y 300 kWh. ¿Consumo anual en kWh?", r: 2400, u: "kWh", e: "300 + 350 + 500 + 550 + 400 + 300 = 2 400 kWh." },
        { t: "num", p: "Con un consumo anual de 4 200 kWh, ¿cuál es el promedio mensual?", r: 350, u: "kWh", e: "4 200 ÷ 12 = 350 kWh." },
        { t: "vf", p: "El promedio mensual de 12 meses es el que CFE usa para decidir si pasas a DAC.", c: true, e: "Verifica el límite de tu tarifa." },
        { t: "om", p: "Un auto eléctrico que recorre 12 000 km al año puede sumar unos…", o: ["2 000 kWh al año", "20 kWh al año", "200 000 kWh al año", "Nada"], c: 0, e: "Hay que considerarlo al dimensionar." }
      ],
      res: ["Usa el historial de 6 bimestres, no un solo recibo.", "Consumo anual = suma de los 6 bimestres.", "Promedio mensual = anual ÷ 12; define la DAC.", "Con medición neta se dimensiona con el consumo anual.", "Suma los consumos futuros previstos."]
    },
    {
      id: "10-3", t: "Ahorra antes de instalar", d: "Reducir consumo baja el costo del sistema.", min: 30,
      preg: "Si con 1 500 $ en focos LED y un empaque nuevo para el refrigerador bajas tu consumo 15 %, ¿cuánto te ahorras en el sistema solar?",
      obj: ["Priorizar las medidas de ahorro que más reducen el tamaño del sistema solar.", "Calcular cuánto se reduce el costo del sistema al bajar el consumo."],
      txt: `En la lección 2.8 vimos la regla **«primero eficiencia, luego renovables»**. Aquí la aplicamos con números al dimensionar.

## El ahorro se multiplica
Cada kWh que dejas de consumir al año es un kWh que no tienes que producir con paneles. Si un kWp produce unos 1 600 kWh al año (con 5,5 HSP y PR 0,8) y cuesta, por ejemplo, entre 18 000 y 25 000 $ instalado (rango orientativo; verifica), entonces:
> **Cada 1 600 kWh/año que ahorras = 1 kWp menos ≈ 18 000 a 25 000 $ menos de inversión**

## Las medidas con mejor relación costo-beneficio
| Medida | Costo aproximado | Ahorro típico |
|---|---|---|
| Cambiar todos los focos a LED | Bajo | 5 – 10 % del consumo si había incandescentes o ahorradores |
| Desconectar aparatos en espera (regletas) | Muy bajo | 3 – 8 % |
| Aire acondicionado a 24–25 °C y mantenimiento de filtros | Gratis o bajo | 10 – 25 % del consumo del aire |
| Empaque y limpieza del refrigerador | Bajo | 10 – 20 % del consumo del refrigerador |
| Temporizador y reparación de fugas de la bomba | Bajo | Variable |
| Impermeabilizante reflectivo o aislamiento del techo | Medio | 10 – 30 % del consumo de aire acondicionado |
| Cambiar refrigerador de más de 10 años | Alto | 80 – 100 kWh por bimestre |
| Cambiar aire acondicionado convencional por uno de velocidad variable | Alto | 30 – 50 % de su consumo |

## Un orden práctico
1. **Medidas gratis:** hábitos, temperatura del aire, desconectar.
2. **Medidas baratas:** LED, regletas, empaques, temporizadores.
3. **Medidas de inversión:** cambiar equipos viejos cuando ya están por fallar, aislamiento.
4. **Luego, dimensionar los paneles** con el consumo ya reducido.

## Ejemplo: la pregunta inicial
Una casa consume 4 800 kWh al año. Con LED y empaque nuevo baja 15 %: 720 kWh menos.
- Sistema antes: 4 800 ÷ (5,5 × 365 × 0,8) ≈ 2,99 kWp.
- Sistema después: 4 080 ÷ 1 606 ≈ 2,54 kWp.
- Diferencia: ≈ 0,45 kWp ≈ **8 000 a 11 000 $ menos** de inversión, por un gasto de 1 500 $.

## Cuidado con el efecto rebote
A veces, al tener paneles, la gente consume más («ahora la luz es gratis»): deja el aire encendido todo el día o compra más aparatos. El recibo vuelve a subir. Si planeas consumir más, dimensiona para eso; si no, mantén los buenos hábitos.

## Bonus: salir de DAC sin paneles
Si estás apenas por encima del límite de DAC, a veces las medidas de ahorro bastan para bajar tu promedio y volver a la tarifa subsidiada, sin invertir en paneles (aunque tarda hasta que el promedio de 12 meses baje).`,
      idea: "Cada kWh ahorrado al año reduce el sistema solar necesario: unos 1 600 kWh/año menos equivalen a 1 kWp menos. Aplica primero las medidas gratis y baratas (LED, regletas, aire a 24–25 °C, empaques) y después dimensiona.",
      mx: "La CONUEE publica recomendaciones de ahorro y el FIDE ha tenido programas de financiamiento para cambiar refrigeradores y aires acondicionados por eficientes. Verifica si hay programas vigentes en tu estado.",
      vig: true,
      ej: { enun: "Una casa consume 6 000 kWh al año y un kWp produce 1 600 kWh al año. Si reduce su consumo 20 %, ¿cuántos kWp menos necesita?", pasos: ["Ahorro = 6 000 × 0,20 = 1 200 kWh al año.", "kWp menos = 1 200 ÷ 1 600 = 0,75 kWp."], res: "Necesita 0,75 kWp menos, alrededor de uno o dos paneles menos." },
      calc: "C2",
      vida: "Elige tres medidas de ahorro de la tabla para tu casa, estima cuántos kWh al año ahorrarías y calcula cuántos kWp menos necesitarías.",
      err: ["Dimensionar los paneles con el consumo actual sin revisar el ahorro posible.", "Caer en el efecto rebote después de instalar.", "Cambiar equipos que todavía funcionan bien sin evaluar su consumo real."],
      ejer: [["¿Cuántos kWp menos necesitas si ahorras 3 200 kWh al año (1 kWp = 1 600 kWh/año)?", "2 kWp."], ["¿Qué es el efecto rebote?", "Consumir más energía después de instalar paneles porque se siente «gratis»."], ["¿Cuál es el orden práctico de las medidas?", "Gratis, baratas, de inversión y luego dimensionar."]],
      quiz: [
        { t: "num", p: "Si ahorras 800 kWh al año y cada kWp produce 1 600 kWh/año, ¿cuántos kWp menos necesitas?", r: 0.5, u: "kWp", e: "800 ÷ 1 600 = 0,5 kWp." },
        { t: "om", p: "¿Qué medida es gratis?", o: ["Poner el aire acondicionado a 24–25 °C", "Cambiar el refrigerador", "Aislar el techo", "Comprar un aire acondicionado nuevo"], c: 0, e: "Solo cambia un hábito." },
        { t: "vf", p: "Instalar paneles y luego consumir mucho más puede volver a subir el recibo.", c: true, e: "Es el efecto rebote." },
        { t: "om", p: "Antes de dimensionar los paneles conviene…", o: ["Aplicar las medidas de ahorro", "Comprar más aparatos", "Pasar a DAC", "Quitar el medidor"], c: 0, e: "Primero eficiencia, luego renovables." },
        { t: "om", p: "El impermeabilizante reflectivo ayuda sobre todo a…", o: ["Reducir el consumo del aire acondicionado", "Producir más electricidad", "Limpiar los paneles", "Cambiar de tarifa"], c: 0, e: "Reduce el calor que entra por el techo." }
      ],
      res: ["Primero eficiencia, luego renovables.", "Cada 1 600 kWh/año ahorrados ≈ 1 kWp menos.", "Empieza por medidas gratis y baratas.", "Dimensiona con el consumo ya reducido.", "Evita el efecto rebote."]
    },
    {
      id: "10-4", t: "Revisa tu techo", d: "Área útil, orientación, sombra (tinacos, árboles), losa o lámina, impermeabilización.", min: 40, e: true,
      preg: "Tu azotea mide 10 × 6 m, pero tiene un tinaco, un tendedero y un pretil. ¿Cuántos paneles caben realmente?",
      obj: ["Calcular el área útil de un techo y cuántos paneles caben.", "Evaluar la orientación, las sombras, el tipo de techo y su estado."],
      txt: `## El área útil
No todo el techo sirve. Hay que descontar:
- **Tinacos, calentadores, antenas, tendederos, domos, chimeneas.**
- **Pretiles** (bardas pequeñas en el borde) y la **sombra** que proyectan.
- **Bordes:** se deja una franja libre (por ejemplo, 50 cm a 1 m) para mantenimiento, viento y seguridad.
- **Pasillos** entre filas para limpiar e inspeccionar.
- **Zonas con sombra** entre 9 y 15 h.

Como regla práctica, en una azotea típica se aprovecha del **50 al 75 %** del área total.

## Cuántos paneles caben
Un panel moderno de 550 W mide cerca de **2,28 × 1,13 m (≈ 2,6 m²)**. Con estructuras inclinadas y pasillos, cada kWp ocupa unos **5 a 6 m²**.
> **Paneles ≈ área útil ÷ área de un panel** (y comprobar la distribución real)

En la pregunta inicial: 10 × 6 = 60 m²; con 65 % de aprovechamiento quedan unos 39 m²; 39 ÷ 2,6 ≈ 15 paneles, pero la forma del espacio libre y la separación entre filas pueden reducirlo a unos 12–14. La calculadora [C7](#/calculadora/C7) hace la estimación.

## La separación entre filas
En techos planos con estructuras inclinadas, cada fila proyecta sombra sobre la siguiente, sobre todo en **invierno**, cuando el Sol está bajo. La distancia necesaria crece con la inclinación y con la latitud. Por eso en techos planos muchos instaladores usan inclinaciones bajas (10–15°) para poner las filas más juntas.

## Orientación
- **Sur:** lo ideal.
- **Sureste o suroeste:** pierde poco (2–5 %).
- **Este u oeste:** pierde 10–20 %, pero puede convenir si es el único espacio (con dos orientaciones, dos entradas MPPT o microinversores).
- **Norte con inclinación:** pérdida grande; normalmente no conviene.

## Tipo de techo
| Techo | Consideraciones |
|---|---|
| Losa de concreto | El más común; anclajes sellados o estructuras con lastre; cuidar la impermeabilización |
| Lámina metálica | Fijación a las crestas con tornillería y sellos; revisar que la lámina y la estructura estén en buen estado |
| Teja | Ganchos especiales; más laborioso |
| Lámina de asbesto o fibrocemento vieja | Puede no soportar; **no** perforar asbesto sin protocolo: consulta a un profesional |

## Carga y estado
Los paneles con estructura añaden unos **15 a 25 kg por m²**. Una losa en buen estado lo soporta sin problema; techos ligeros pueden requerir revisión estructural. Repara grietas, humedades e impermeabilización **antes** de instalar.

## Seguridad al revisar
Sube solo si el acceso es seguro, con barandal y acompañado de un adulto; si no, usa fotos, planos o una imagen satelital. Las mediciones finales las hace el instalador.`,
      idea: "Del techo se aprovecha 50–75 %: descuenta tinacos, pretiles, bordes, pasillos y sombras. Un panel de 550 W ocupa ≈ 2,6 m² y cada kWp unos 5–6 m². Orienta al sur (este u oeste pierden 10–20 %) y revisa el tipo de techo, su carga y su impermeabilización.",
      mx: "En México la mayoría de las casas tienen losa de concreto plana con tinaco, lo que facilita la instalación. En las costas con huracanes, la estructura y los anclajes deben diseñarse para vientos muy fuertes.",
      vig: true,
      form: [["Área útil = área total × aprovechamiento", "Normalmente 50–75 %."], ["Paneles ≈ área útil ÷ área de un panel", "Estimación del número de paneles."], ["kWp = paneles × W ÷ 1 000", "Potencia que cabe."]],
      ej: { enun: "Un techo de 8 × 7 m con 60 % de aprovechamiento. Paneles de 2,6 m² y 550 W. ¿Cuántos caben y qué potencia suman?", pasos: ["Área total = 56 m².", "Área útil = 56 × 0,6 = 33,6 m².", "Paneles = 33,6 ÷ 2,6 ≈ 12,9 → 12 paneles.", "Potencia = 12 × 550 = 6 600 W = 6,6 kWp."], res: "Caben unos 12 paneles (6,6 kWp), suficiente para un consumo de unos 10 500 kWh al año con 5,5 HSP." },
      calc: "C7", exp: "e-techo",
      vida: "Con un adulto y solo si es seguro, haz el [mapa de sombras](#/experimento/e-techo) de tu techo. Si no es seguro subir, usa una imagen satelital de tu casa para medir el área y marcar los obstáculos.",
      err: ["Calcular con el área total del techo sin descontar obstáculos.", "Olvidar la sombra de las filas en invierno.", "Perforar techos de asbesto sin protocolo."],
      ejer: [["¿Qué porcentaje de una azotea suele aprovecharse?", "Del 50 al 75 %."], ["¿Cuánto pesan los paneles con estructura por m²?", "Unos 15 a 25 kg/m²."], ["¿Cuánto se pierde orientando al este u oeste?", "Entre 10 y 20 %."]],
      quiz: [
        { t: "num", p: "Un techo de 50 m² con 70 % de aprovechamiento, ¿cuántos m² útiles tiene?", r: 35, u: "m²", e: "50 × 0,7 = 35 m²." },
        { t: "num", p: "Con 26 m² útiles y paneles de 2,6 m², ¿cuántos paneles caben como máximo?", r: 10, u: "", tol: 0, e: "26 ÷ 2,6 = 10 paneles." },
        { t: "om", p: "¿Cuándo hacen más sombra las filas de paneles entre sí?", o: ["En invierno", "En verano", "A mediodía de junio", "Nunca"], c: 0, e: "El Sol pasa más bajo." },
        { t: "vf", p: "Un techo orientado al este puede servir aunque produzca algo menos.", c: true, e: "Pierde 10–20 %." },
        { t: "om", p: "Antes de instalar en una losa con humedades conviene…", o: ["Repararla e impermeabilizar", "Instalar de todos modos", "Pintar los paneles", "Quitar el tinaco siempre"], c: 0, e: "Después es más caro." }
      ],
      res: ["Se aprovecha 50–75 % del techo.", "Un panel de 550 W ocupa ≈ 2,6 m²; un kWp, 5–6 m².", "En techos planos cuida la sombra entre filas en invierno.", "Sur es lo ideal; este u oeste pierden 10–20 %.", "Revisa tipo de techo, carga e impermeabilización."]
    },
    {
      id: "10-5", t: "Dimensionar paso a paso", d: "kWh/año → kWp = consumo ÷ (HSP × 365 × rendimiento) → número de paneles → área.", min: 50, e: true,
      preg: "Tu casa consume 500 kWh por bimestre y vives en Guanajuato. ¿Cuántos paneles de 550 W necesitas para pagar casi nada?",
      obj: ["Dimensionar un sistema fotovoltaico residencial paso a paso.", "Decidir qué porcentaje del consumo conviene cubrir según la tarifa."],
      txt: `Este es el cálculo central del curso. Lo haremos con un ejemplo y después lo podrás repetir con la calculadora [C6](#/calculadora/C6).

## Los datos
- Consumo promedio: **500 kWh por bimestre** (de tu historial de 12 meses).
- Ubicación: **Guanajuato**, unas **5,7 HSP** (orientativo; lección 3.4).
- Rendimiento del sistema: **PR = 0,8**.
- Panel: **550 W**, 2,6 m².

## Paso 1: consumo anual
> **Consumo anual = promedio bimestral × 6**

500 × 6 = **3 000 kWh al año**.

## Paso 2: ¿cuánto cubrir?
- **100 %:** el recibo baja casi al mínimo (cargos fijos e IVA, según tu tarifa).
- **Menos de 100 %:** si tu tarifa es 1–1F, a veces conviene cubrir solo los kWh **caros** (excedente e intermedio) y dejar que la red te dé los **básicos** baratos y subsidiados. Así el sistema es más pequeño y se recupera más rápido.
- **En DAC:** conviene cubrir lo suficiente para que el promedio de lo que tomas de la red quede **por debajo del límite** de DAC y regreses a tu tarifa subsidiada.
En el ejemplo cubriremos el **100 %**.

## Paso 3: potencia necesaria
> **kWp = energía a cubrir ÷ (HSP × 365 × PR)**

3 000 ÷ (5,7 × 365 × 0,8) = 3 000 ÷ 1 664,4 ≈ **1,80 kWp**.

## Paso 4: número de paneles
> **Paneles = kWp × 1 000 ÷ W del panel** (redondea hacia arriba)

1 800 ÷ 550 = 3,27 → **4 paneles** (2,2 kWp).

## Paso 5: producción estimada
2,2 × 5,7 × 365 × 0,8 ≈ **3 662 kWh al año** (≈ 610 por bimestre). Produce un poco más del consumo: habrá un pequeño saldo a favor, útil si el consumo crece o por la degradación de los paneles.

## Paso 6: área de techo
4 × 2,6 = 10,4 m², más pasillos (× 1,15) ≈ **12 m²**.

## Paso 7: el inversor
Para 2,2 kWp, un inversor de **2 a 2,5 kW** (relación CD/CA de 0,9 a 1,1) o 4 microinversores. El instalador revisa voltajes y cadenas (lección 10.6).

## Respuesta a la pregunta
Con 4 paneles de 550 W (2,2 kWp) pagarías casi solo el mínimo. Si quisieras cubrir solo los kWh caros, quizá bastarían 3.

## Comprueba con varias fuentes
Para un proyecto real, compara tu cálculo con:
- La propuesta del instalador (debe mostrar la producción estimada en kWh al año).
- Herramientas como **PVWatts** o el **Global Solar Atlas**, que usan datos de tu ubicación exacta.
Si las cifras difieren mucho, pregunta por qué.`,
      idea: "Dimensionar: consumo anual = bimestral × 6; kWp = energía a cubrir ÷ (HSP × 365 × PR); paneles = kWp × 1 000 ÷ W (hacia arriba); comprueba producción, área e inversor. En tarifas subsidiadas puede convenir cubrir solo los kWh caros.",
      mx: "En la tarifa 1 los primeros 150 kWh del bimestre son muy baratos; por eso muchos instaladores dimensionan para cubrir el consumo por encima del básico. En DAC, el objetivo suele ser bajar el promedio de lo que tomas de la red por debajo del límite.",
      vig: true,
      form: [["E anual = kWh bimestral × 6", "Consumo anual."], ["kWp = E ÷ (HSP × 365 × PR)", "Potencia necesaria."], ["Paneles = kWp × 1 000 ÷ W panel", "Redondear hacia arriba."], ["Área ≈ paneles × área del panel × 1,15", "Con pasillos."]],
      ej: { enun: "Una casa en Yucatán (5,4 HSP) consume 900 kWh por bimestre. Con PR 0,8 y paneles de 550 W, ¿cuántos paneles necesita para el 100 %?", pasos: ["Anual = 900 × 6 = 5 400 kWh.", "kWp = 5 400 ÷ (5,4 × 365 × 0,8) = 5 400 ÷ 1 576,8 ≈ 3,42 kWp.", "Paneles = 3 420 ÷ 550 = 6,2 → 7 paneles (3,85 kWp).", "Área ≈ 7 × 2,6 × 1,15 ≈ 21 m²."], res: "7 paneles de 550 W (3,85 kWp) en unos 21 m² de techo." },
      calc: "C6", sim: "S12",
      vida: "Dimensiona tu propia casa con [C6](#/calculadora/C6) usando tu consumo y tu estado. Luego compara con la simulación [S12](#/simulacion/S12): ¿queda saldo a favor en el bimestre?",
      err: ["Redondear hacia abajo el número de paneles.", "Olvidar el rendimiento del sistema (PR).", "Usar el consumo de un solo bimestre."],
      ejer: [["Consumo de 400 kWh por bimestre, 6 HSP, PR 0,8. ¿kWp?", "2 400 ÷ 1 752 ≈ 1,37 kWp."], ["Si necesitas 2,9 kWp con paneles de 450 W, ¿cuántos paneles?", "2 900 ÷ 450 = 6,4 → 7 paneles."], ["¿Por qué podría convenir cubrir menos del 100 %?", "Para no pagar paneles que sustituyen kWh básicos muy baratos y subsidiados."]],
      quiz: [
        { t: "num", p: "Una casa consume 3 600 kWh al año en un lugar con 5 HSP y PR 0,8. ¿Cuántos kWp necesita?", r: 2.47, u: "kWp", tol: 0.03, e: "3 600 ÷ (5 × 365 × 0,8) = 2,47 kWp." },
        { t: "num", p: "Necesitas 3,1 kWp con paneles de 550 W. ¿Cuántos paneles?", r: 6, u: "", tol: 0, e: "3 100 ÷ 550 = 5,6 → 6 paneles." },
        { t: "om", p: "El número de paneles se redondea…", o: ["Hacia arriba", "Hacia abajo", "Al cero", "No se redondea"], c: 0, e: "Para cubrir el consumo." },
        { t: "vf", p: "En DAC conviene dimensionar para bajar el promedio de lo que tomas de la red por debajo del límite.", c: true, e: "Así regresas a la tarifa subsidiada." },
        { t: "om", p: "¿Qué herramienta gratuita sirve para comparar tu cálculo?", o: ["PVWatts", "Un calendario", "El recibo del agua", "Un termómetro"], c: 0, e: "Usa datos de tu ubicación." }
      ],
      res: ["Consumo anual = promedio bimestral × 6.", "kWp = energía ÷ (HSP × 365 × PR).", "Paneles = kWp × 1 000 ÷ W, redondeado hacia arriba.", "Comprueba la producción, el área y el inversor.", "Decide cuánto cubrir según tu tarifa."]
    },
    {
      id: "10-6", t: "Elegir el inversor y la configuración", d: "Central frente a microinversores para tu caso.", min: 40,
      preg: "Tu techo tiene una parte que mira al sur y otra al oeste, y un tinaco que da sombra en la mañana. ¿Qué inversor conviene?",
      obj: ["Elegir entre inversor de cadena, microinversores u optimizadores según el techo.", "Revisar la potencia, las entradas MPPT y la conexión del inversor."],
      txt: `El inversor es el «cerebro» del sistema (lección 4.5). Para una casa hay tres opciones principales.

## Opción 1: inversor de cadena
Un solo inversor (de 2 a 10 kW) recibe una o dos cadenas de paneles en serie.
- ✅ El más económico por kW y fácil de mantener (está en la pared, a la mano).
- ✅ Bueno para techos **sin sombras** y con **una o dos orientaciones** (si tiene dos entradas MPPT, cada orientación va en una entrada).
- ❌ Si un panel se sombrea o falla, baja la producción de su cadena.
- ❌ Voltajes de CD de cientos de voltios en el techo.
- ❌ Si falla, se detiene todo el sistema hasta repararlo.
- Garantía típica: 5 a 10 años (ampliable).

## Opción 2: microinversores
Un pequeño inversor detrás de cada uno, dos o cuatro paneles.
- ✅ Cada panel trabaja por separado: excelente con **sombras parciales** y **varias orientaciones**.
- ✅ Voltaje de CD bajo en el techo (más seguro).
- ✅ Monitoreo panel por panel; si uno falla, los demás siguen.
- ✅ Fácil de ampliar después.
- ❌ Más caro por kW.
- ❌ Más equipos en el techo, expuestos al calor (aunque con garantías largas, de 15 a 25 años).

## Opción 3: inversor de cadena con optimizadores
Un optimizador por panel y un inversor central.
- ✅ Combina buena tolerancia a sombras y monitoreo por panel con un inversor central.
- ❌ Más costo y más componentes.

## Cómo elegir
| Tu techo | Recomendación |
|---|---|
| Sin sombras, una orientación | Inversor de cadena |
| Dos orientaciones, sin sombras | Inversor de cadena con 2 MPPT (o microinversores) |
| Sombras parciales (tinaco, árbol, antena) | Microinversores u optimizadores |
| Quieres ampliar poco a poco | Microinversores |
| Quieres respaldo con baterías | Inversor híbrido (lección 4.6) |

Respuesta a la pregunta: con dos orientaciones y sombra de un tinaco, convienen **microinversores** u **optimizadores**.

## Datos que debes revisar
1. **Potencia:** cercana a la de los paneles (relación CD/CA de 1,0 a 1,3 es normal).
2. **Tipo de conexión:** monofásico 127 V o bifásico 220 V, según tu servicio de CFE (aparece en el recibo o en el medidor).
3. **Entradas MPPT** y rango de voltaje (el instalador diseña las cadenas; lección 4.5 y [C8](#/calculadora/C8)).
4. **Certificaciones** para conexión a la red y protección anti-isla.
5. **Monitoreo** por wifi o datos.
6. **Garantía** y si hay **servicio técnico en México**.
7. **Ubicación:** en un lugar a la sombra y ventilado, porque el calor reduce su vida y su potencia.

## Pensar en el futuro
Si planeas agregar paneles o baterías después, elige un inversor que lo permita (con margen de potencia, o un híbrido) o microinversores.`,
      idea: "Inversor de cadena: el más barato, ideal sin sombras y con una o dos orientaciones. Microinversores u optimizadores: mejores con sombras, varias orientaciones y para ampliar. Revisa potencia, tipo de conexión, MPPT, certificaciones, monitoreo y garantía con servicio en México.",
      mx: "En el recibo de CFE o en el medidor puedes ver si tu servicio es monofásico (127 V) o bifásico (127/220 V). El inversor debe coincidir con tu tipo de servicio y cumplir los requisitos de conexión de CFE.",
      vig: true,
      calc: "C8",
      vida: "Describe tu techo (orientaciones, sombras, espacio) y elige el tipo de inversor con la tabla de la lección. Justifica tu elección en tres líneas.",
      err: ["Elegir un inversor de cadena para un techo con muchas sombras.", "Instalar el inversor al sol directo.", "Comprar un inversor sin servicio técnico en México."],
      ejer: [["¿Qué inversor conviene sin sombras y con una sola orientación?", "Un inversor de cadena."], ["¿Qué ventaja de seguridad tienen los microinversores?", "Que el voltaje de CD en el techo es bajo."], ["¿Dónde se ve si tu servicio es monofásico o bifásico?", "En el recibo de CFE o en el medidor."]],
      quiz: [
        { t: "om", p: "Con sombras parciales en el techo conviene…", o: ["Microinversores u optimizadores", "Un inversor de cadena sin MPPT", "Ningún inversor", "Un controlador PWM"], c: 0, e: "Cada panel trabaja por separado." },
        { t: "om", p: "Un inversor con dos entradas MPPT permite…", o: ["Conectar dos orientaciones distintas", "Guardar energía", "No pagar IVA", "Cambiar de tarifa"], c: 0, e: "Cada orientación tiene su propio seguimiento." },
        { t: "vf", p: "El inversor debe coincidir con el tipo de servicio de CFE (monofásico o bifásico).", c: true, e: "Si no, no se puede conectar." },
        { t: "om", p: "¿Dónde conviene instalar el inversor?", o: ["A la sombra y en un lugar ventilado", "Al sol directo", "Dentro del tinaco", "Enterrado"], c: 0, e: "El calor reduce su vida y su potencia." },
        { t: "om", p: "Si quieres ampliar el sistema poco a poco conviene…", o: ["Microinversores", "Un inversor muy pequeño sin margen", "No usar inversor", "Un generador"], c: 0, e: "Se agregan paneles con su microinversor." }
      ],
      res: ["Inversor de cadena: barato, ideal sin sombras.", "Microinversores: mejores con sombras y varias orientaciones.", "Optimizadores: combinación de ambos.", "Revisa potencia, conexión, MPPT, certificaciones y garantía.", "Piensa en futuras ampliaciones o baterías."]
    },
    {
      id: "10-7", t: "Costos aproximados", d: "Equipo, mano de obra, estructura, trámites; rangos por kWp con fecha.", min: 40, e: true,
      preg: "Un amigo pagó 60 000 $ por su sistema y otro 110 000 $. ¿Alguno pagó de más?",
      obj: ["Identificar los componentes del costo de un sistema solar residencial.", "Comparar cotizaciones con el costo por kWp y por kWh producido."],
      txt: `> ⚠ **Los precios de esta lección son rangos ilustrativos (revisión: {{FECHA}}).** Cambian con el tipo de cambio, la marca, la ciudad y el mercado. Pide **al menos tres cotizaciones por escrito** antes de decidir.

## De qué se compone el costo
| Componente | Parte aproximada del costo |
|---|---|
| Paneles | 25 – 35 % |
| Inversor o microinversores | 15 – 25 % |
| Estructura de montaje | 8 – 12 % |
| Cableado, protecciones, tierra física, tubería | 8 – 12 % |
| Mano de obra e ingeniería | 15 – 25 % |
| Trámite de interconexión, verificación (si aplica), monitoreo | 3 – 8 % |
| Utilidad e IVA (16 %) | Incluidos en el precio final |

## El costo por kWp
Para comparar cotizaciones de distinto tamaño, divide el precio total entre los kWp:
> **Costo por kWp = precio total ÷ kWp**

En México, para sistemas residenciales interconectados sin baterías, un rango **orientativo** en años recientes ha sido de unos **16 000 a 28 000 $ por kWp instalado con IVA**, según el tamaño, la marca y la ciudad. Los sistemas pequeños cuestan más por kWp (hay costos fijos), y los grandes, menos. **Verifica con cotizaciones actuales.**

Ejemplo: un sistema de 3 kWp a 22 000 $/kWp ≈ **66 000 $**.

## Respuesta a la pregunta
No se puede saber sin conocer los kWp. Si el de 60 000 $ era de 2,5 kWp (24 000 $/kWp) y el de 110 000 $ de 6 kWp (18 300 $/kWp), el segundo pagó **menos** por kWp. Compara siempre por kWp y por equipo.

## El costo por kWh producido
Todavía mejor es comparar el costo por cada kWh que producirá el sistema en su vida:
> **Costo por kWh ≈ precio ÷ (producción anual × años)**

Un sistema de 66 000 $ que produce 4 800 kWh al año durante 25 años (con degradación, unos 113 000 kWh en total) cuesta unos **0,58 $ por kWh**, mucho menos que el escalón excedente o la DAC.

## Lo que encarece (con razón)
- Paneles e inversores de **marca reconocida** con garantías largas y soporte en México.
- **Microinversores** u optimizadores.
- Estructuras especiales (lámina, teja, techos altos, zonas de huracanes).
- Distancias largas entre los paneles y el tablero.
- Necesidad de cambiar el tablero o la acometida.
- Baterías (si quieres respaldo): pueden duplicar el costo.

## Lo que abarata (con riesgo)
- Paneles o inversores sin marca, sin ficha técnica o sin garantía en México.
- Estructuras de acero sin galvanizar o tornillería que se oxida.
- Cableado común en lugar de cable fotovoltaico, sin protecciones.
- Instaladores sin experiencia ni certificación.
Lo barato puede salir caro: un incendio, goteras o un inversor que falla al año.

## Costos que no siempre aparecen
- **Mantenimiento** (limpiezas): poco, pero constante.
- **Reemplazo del inversor** a los 10–15 años.
- **Seguro** (revisar si tu póliza de casa los cubre).`,
      idea: "El costo incluye paneles, inversor, estructura, cableado y protecciones, mano de obra y trámites. Compara cotizaciones por costo por kWp (rango orientativo de 16 000 a 28 000 $/kWp con IVA, a verificar) y por costo por kWh producido en 25 años. Lo barato sin marca ni garantía puede salir caro.",
      mx: "Los precios en México dependen mucho del tipo de cambio del dólar, porque casi todos los equipos se importan. En ciudades grandes suele haber más competencia y mejores precios que en poblaciones pequeñas.",
      vig: "los rangos de costo por kWp son orientativos; pide al menos tres cotizaciones actuales",
      form: [["$/kWp = precio total ÷ kWp", "Para comparar cotizaciones."], ["$/kWh ≈ precio ÷ (kWh/año × años)", "Costo de cada kWh en la vida del sistema."]],
      ej: { enun: "Cotización A: 3,3 kWp por 78 000 $. Cotización B: 4,4 kWp por 92 000 $. ¿Cuál es más barata por kWp?", pasos: ["A: 78 000 ÷ 3,3 ≈ 23 636 $/kWp.", "B: 92 000 ÷ 4,4 ≈ 20 909 $/kWp."], res: "B es más barata por kWp, pero antes de decidir compara marcas, garantías y la producción estimada de cada una." },
      calc: "C9",
      vida: "Busca dos cotizaciones reales o anuncios de sistemas solares en tu ciudad. Calcula su costo por kWp y anota qué marcas de paneles e inversor incluyen.",
      err: ["Comparar cotizaciones solo por el precio total.", "Elegir la más barata sin revisar marcas y garantías.", "Olvidar el reemplazo del inversor en el costo de largo plazo."],
      ejer: [["Un sistema de 5 kWp cuesta 100 000 $. ¿Costo por kWp?", "20 000 $/kWp."], ["¿Qué componente suele ser el más caro?", "Los paneles (25–35 %), seguidos del inversor y la mano de obra."], ["¿Por qué los sistemas pequeños cuestan más por kWp?", "Por los costos fijos de trámite, ingeniería e instalación."]],
      quiz: [
        { t: "num", p: "Un sistema de 4 kWp cuesta 84 000 $. ¿Cuál es su costo por kWp en pesos?", r: 21000, u: "", e: "84 000 ÷ 4 = 21 000 $/kWp." },
        { t: "om", p: "Para comparar cotizaciones de distinto tamaño conviene usar…", o: ["El costo por kWp", "Solo el precio total", "El color de los paneles", "El número de tornillos"], c: 0, e: "Así se comparan peras con peras." },
        { t: "vf", p: "Los precios de los sistemas solares en México dependen del tipo de cambio del dólar.", c: true, e: "Casi todo el equipo es importado." },
        { t: "om", p: "Agregar baterías a un sistema residencial suele…", o: ["Aumentar mucho el costo", "Bajar el costo", "No cambiar el costo", "Eliminar el inversor"], c: 0, e: "Pueden duplicarlo." },
        { t: "om", p: "Una señal de una cotización riesgosa es…", o: ["Equipo sin marca ni ficha técnica", "Garantías claras por escrito", "Producción estimada en kWh", "Instalador certificado"], c: 0, e: "Lo barato puede salir caro." }
      ],
      res: ["El costo incluye equipo, estructura, cableado, mano de obra y trámites.", "Compara por costo por kWp y por kWh producido.", "Rango orientativo: 16 000–28 000 $/kWp con IVA (verifica).", "Marcas, microinversores y estructuras especiales encarecen con razón.", "Lo barato sin garantía puede salir caro."]
    },
    {
      id: "10-8", t: "Ahorro y retorno de inversión", d: "Recibo antes y después, salir de DAC, años de recuperación.", min: 45, e: true,
      preg: "Si inviertes 70 000 $ en paneles y ahorras 20 000 $ al año, ¿en cuántos años recuperas tu dinero? ¿Y cuánto ganas en 25 años?",
      obj: ["Calcular el ahorro anual en el recibo y el periodo de recuperación.", "Interpretar el VPN y la TIR de un sistema solar."],
      txt: `## Paso 1: el recibo antes
Calcula cuánto pagas **al año** con tu consumo actual. Usa tus recibos reales (suma de 6 bimestres) o la calculadora [C3](#/calculadora/C3).

## Paso 2: el recibo después
Con medición neta, por cada bimestre pagarás aproximadamente: **(kWh recibidos − kWh entregados)** a tu tarifa, más cargos mínimos e IVA. Si el sistema cubre el 100 %, pagarás casi solo el **mínimo** (verifica los cargos mínimos de tu tarifa con CFE).

## Paso 3: el ahorro
> **Ahorro anual = recibo anual antes − recibo anual después**

Lo más importante: los paneles ahorran primero los **kWh más caros**. Por eso el ahorro es mucho mayor en DAC o con mucho excedente.

## El caso especial de la DAC
Si tu casa está en DAC y los paneles bajan tu promedio por debajo del límite, después de que tu promedio de 12 meses baje, CFE te regresa a tu tarifa subsidiada. El ahorro es **doble**: generas tu energía y los kWh que todavía tomas de la red vuelven a ser baratos. Ojo: la reclasificación puede tardar varios bimestres.

## Paso 4: periodo de recuperación simple
> **Años de recuperación ≈ inversión ÷ ahorro anual**

En la pregunta: 70 000 ÷ 20 000 = **3,5 años**.

Rangos típicos (orientativos):
- DAC: 2 a 4 años.
- Mucho excedente: 3 a 6 años.
- Consumo moderado en tarifa subsidiada: 6 a 12 años o más.

## Paso 5: el largo plazo
Un análisis más completo considera:
- **Aumento de las tarifas** con los años (supuesto; por ejemplo, 3 a 6 % anual).
- **Degradación** de los paneles (≈ 0,5 % anual).
- **Mantenimiento** y el **reemplazo del inversor** hacia el año 12–15.
- El valor del dinero en el tiempo (**tasa de descuento**).

Con la calculadora [C9](#/calculadora/C9) puedes obtener:
- **VPN (valor presente neto):** cuánto ganas hoy, en pesos de hoy, después de recuperar la inversión. Si es **positivo**, instalar es mejor que invertir el dinero a la tasa de descuento.
- **TIR (tasa interna de retorno):** el rendimiento anual equivalente de tu inversión. Una TIR de 20 % significa que los paneles «rinden» como una inversión al 20 % anual, mucho más que la mayoría de los ahorros bancarios.

## Respuesta a la pregunta
Se recupera en unos 3,5 años. En 25 años, con tarifas que suben 5 % al año y 0,5 % de degradación, el ahorro total podría pasar de **800 000 $**, aunque es una estimación que depende de supuestos.

## Lo que no es dinero
También ganas **estabilidad** (te proteges de aumentos de tarifa), **menos emisiones** (lección 1.6) y, en muchos casos, **mayor valor** de tu casa.`,
      idea: "Ahorro anual = recibo antes − recibo después; los paneles ahorran primero los kWh más caros. Recuperación simple ≈ inversión ÷ ahorro anual (2–4 años en DAC, 3–6 con excedente). VPN positivo y una TIR alta indican una buena inversión.",
      mx: "Salir de la DAC es el caso de mejor retorno en México: además de generar tu energía, los kWh que tomas de la red vuelven a ser subsidiados. Verifica en CFE cuánto tarda la reclasificación y cuáles son los cargos mínimos de tu tarifa.",
      vig: "el aumento futuro de tarifas es un supuesto; los cargos mínimos y la reclasificación de DAC deben verificarse con CFE",
      form: [["Ahorro = recibo antes − recibo después", "Ahorro anual."], ["Recuperación ≈ inversión ÷ ahorro anual", "Años para recuperar la inversión."], ["VPN = Σ flujo ÷ (1 + tasa)ᵗ", "Valor presente neto."]],
      ej: { enun: "Una casa pagaba 18 000 $ al año y con paneles paga 1 500 $. El sistema costó 66 000 $. ¿Ahorro anual y recuperación?", pasos: ["Ahorro = 18 000 − 1 500 = 16 500 $ al año.", "Recuperación = 66 000 ÷ 16 500 = 4 años."], res: "Ahorra 16 500 $ al año y recupera la inversión en unos 4 años; después, el ahorro es ganancia." },
      calc: "C9", sim: "S12",
      vida: "Con tus recibos, calcula tu pago anual actual. Con [C9](#/calculadora/C9), estima la recuperación, el VPN y la TIR del sistema que dimensionaste en la lección 10.5.",
      err: ["Calcular el ahorro con el precio promedio del kWh en lugar del de los kWh que realmente se ahorran.", "Creer que el recibo llega en cero absoluto.", "Olvidar el reemplazo del inversor en el largo plazo."],
      ejer: [["Inversión de 90 000 $ y ahorro de 30 000 $ al año. ¿Recuperación?", "3 años."], ["¿Qué significa un VPN positivo?", "Que instalar es mejor que invertir el dinero a la tasa de descuento."], ["¿Por qué el ahorro es doble al salir de DAC?", "Porque generas tu energía y lo que tomas de la red vuelve a ser subsidiado."]],
      quiz: [
        { t: "num", p: "Un sistema cuesta 80 000 $ y ahorra 25 000 $ al año. ¿En cuántos años se recupera?", r: 3.2, u: "años", e: "80 000 ÷ 25 000 = 3,2 años." },
        { t: "om", p: "Los paneles ahorran primero…", o: ["Los kWh más caros", "Los kWh más baratos", "El IVA solamente", "El cargo fijo"], c: 0, e: "Por eso convienen más en DAC." },
        { t: "vf", p: "Una TIR de 20 % significa que la inversión rinde como una al 20 % anual.", c: true, e: "Es el rendimiento equivalente." },
        { t: "om", p: "Si el VPN es negativo con tus supuestos…", o: ["No conviene instalar con esos supuestos", "Conviene muchísimo", "El sistema produce más", "Pasas a DAC"], c: 0, e: "Revisa tamaño o cotización." },
        { t: "om", p: "En un análisis de 25 años hay que considerar…", o: ["Aumento de tarifas, degradación, mantenimiento y cambio de inversor", "Solo el precio de los paneles", "Solo el IVA", "Nada más"], c: 0, e: "Todo eso cambia el resultado." }
      ],
      res: ["Ahorro anual = recibo antes − recibo después.", "Los paneles ahorran primero los kWh más caros.", "Recuperación simple ≈ inversión ÷ ahorro anual.", "VPN positivo y TIR alta = buena inversión.", "Salir de DAC da el mejor retorno."]
    },
    {
      id: "10-9", t: "Formas de pago", d: "Contado, crédito, arrendamiento, programas oficiales; la letra chica.", min: 35,
      preg: "Un banco te ofrece un crédito para paneles con pagos de 1 800 $ al mes durante 5 años. Hoy pagas 2 500 $ de luz al mes. ¿Te conviene?",
      obj: ["Comparar las formas de pago de un sistema solar: contado, crédito, arrendamiento y programas.", "Leer la letra chica de un financiamiento: tasa, CAT, plazo, comisiones y seguros."],
      txt: `## 1. De contado
- ✅ El mejor retorno: no pagas intereses.
- ✅ El sistema es tuyo desde el primer día.
- ❌ Requiere tener el dinero disponible.
Puedes negociar descuento por pago de contado, pero **paga por avances** (anticipo, entrega de equipo, instalación terminada, conexión con CFE), nunca todo por adelantado.

## 2. Crédito
Bancos, financieras, tiendas y algunos programas ofrecen créditos para sistemas solares.
- ✅ Empiezas a ahorrar sin tener todo el dinero.
- ✅ Si el pago mensual es **menor** que tu ahorro mensual, el sistema «se paga solo» desde el inicio.
- ❌ Pagas intereses: el costo total sube.

### La letra chica
- **Tasa de interés** anual y si es **fija o variable**.
- **CAT (costo anual total):** incluye intereses, comisiones y seguros. Es el número para comparar créditos; en México los bancos están obligados a informarlo.
- **Plazo** (años) y **pago mensual**.
- **Comisiones** por apertura, por pago anticipado o por atraso.
- **Seguros** obligatorios.
- Qué pasa si **dejas de pagar** (garantías, embargo del equipo).
- Si el crédito está ligado a un proveedor específico.

## 3. Arrendamiento (renta) y contratos de servicio
Una empresa instala el sistema y tú pagas una **renta mensual** o un **precio por kWh** producido (contrato tipo PPA). Al final del plazo, a veces puedes comprarlo.
- ✅ Poca o ninguna inversión inicial; la empresa suele dar el mantenimiento.
- ❌ A largo plazo pagas más que comprándolo.
- ❌ Contratos largos (10–20 años): revisa qué pasa si vendes la casa o te mudas, quién responde por daños y cómo se ajusta el precio.

## 4. Programas oficiales y de fomento
Han existido programas de financiamiento y apoyo a la eficiencia y a la energía solar, como los del **FIDE**, créditos de vivienda (por ejemplo, componentes «verdes» o de ecotecnologías en créditos de vivienda) y programas estatales o municipales. **Cambian con frecuencia:** verifica si hay alguno vigente y desconfía de quien te ofrezca «paneles gratis del gobierno» a cambio de tus datos o un pago.

## Respuesta a la pregunta
Con un sistema que cubra tu consumo, tu recibo bajaría a casi el mínimo. Si hoy pagas 2 500 $ al mes y con paneles pagas, por ejemplo, 200 $ más 1 800 $ del crédito (2 000 $ en total), **ahorras desde el primer mes**, y después de 5 años te quedas con el ahorro completo. Pero revisa el CAT, las comisiones y compáralo con pagar de contado.

## Una regla sencilla
> **Si el pago mensual del crédito + lo que seguirás pagando de luz < lo que pagas hoy de luz, el financiamiento «se paga solo».**

Aun así, compara el **costo total** (suma de todos los pagos) con el precio de contado.`,
      idea: "De contado se obtiene el mejor retorno (pagando por avances). Un crédito conviene si su pago más el nuevo recibo es menor que el recibo actual; compara el CAT y revisa comisiones, seguros y qué pasa si dejas de pagar. El arrendamiento requiere poca inversión pero cuesta más a largo plazo.",
      mx: "En México los créditos deben informar el CAT; úsalo para compararlos. La CONDUSEF orienta sobre productos financieros y quejas. Desconfía de anuncios de «paneles gratis del gobierno» y verifica cualquier programa en los canales oficiales.",
      vig: "créditos, tasas, CAT y programas de apoyo cambian con frecuencia",
      form: [["Conviene si: pago del crédito + nuevo recibo < recibo actual", "Regla del financiamiento que se paga solo."], ["Costo total = pago mensual × número de pagos", "Lo que pagarás en total."]],
      ej: { enun: "Crédito: 24 pagos de 3 600 $. Precio de contado: 72 000 $. ¿Cuánto pagas de más por financiar?", pasos: ["Costo total = 24 × 3 600 = 86 400 $.", "Diferencia = 86 400 − 72 000 = 14 400 $."], res: "Pagas 14 400 $ más por financiar; conviene si no tienes el dinero y el ahorro mensual es mayor que el pago." },
      calc: "C9",
      vida: "Busca un crédito para paneles solares de un banco o tienda. Anota tasa, CAT, plazo, pago mensual y comisiones. Calcula el costo total y compáralo con el precio de contado.",
      err: ["Comparar créditos solo por la tasa y no por el CAT.", "Pagar todo el sistema por adelantado.", "Firmar un arrendamiento largo sin revisar qué pasa si vendes la casa."],
      ejer: [["¿Qué incluye el CAT?", "Intereses, comisiones y seguros: el costo anual total del crédito."], ["¿Cuándo un crédito «se paga solo»?", "Cuando su pago más el nuevo recibo es menor que el recibo actual."], ["¿Cómo conviene pagar de contado?", "Por avances: anticipo, equipo, instalación y conexión."]],
      quiz: [
        { t: "om", p: "Para comparar créditos conviene usar…", o: ["El CAT", "El color del folleto", "Solo el pago mensual", "La marca del panel"], c: 0, e: "Incluye intereses, comisiones y seguros." },
        { t: "num", p: "Un crédito tiene 36 pagos de 2 500 $. ¿Cuánto pagas en total?", r: 90000, u: "", e: "36 × 2 500 = 90 000 $." },
        { t: "vf", p: "Pagar todo el sistema antes de recibir el equipo es lo más seguro.", c: false, e: "Paga por avances." },
        { t: "om", p: "El arrendamiento de paneles…", o: ["Requiere poca inversión pero cuesta más a largo plazo", "Siempre es más barato que comprar", "No tiene contrato", "Lo regala el gobierno"], c: 0, e: "Revisa el contrato." },
        { t: "om", p: "Si alguien ofrece «paneles gratis del gobierno» pidiendo un pago…", o: ["Desconfía y verifica en canales oficiales", "Paga de inmediato", "Da tus datos bancarios", "Firma sin leer"], c: 0, e: "Es una señal de fraude." }
      ],
      res: ["De contado: mejor retorno, pagando por avances.", "Crédito: conviene si su pago + el nuevo recibo < el recibo actual.", "Compara créditos por el CAT y revisa la letra chica.", "Arrendamiento: poca inversión, más caro a largo plazo.", "Verifica los programas oficiales; desconfía de ofertas «gratis»."]
    },
    {
      id: "10-10", t: "Cotizar y comparar proveedores", d: "15 preguntas obligatorias, garantías, certificación del instalador, señales de fraude.", min: 40, e: true,
      preg: "Tienes tres cotizaciones: una muy barata, una carísima y una en medio. ¿Cómo eliges sin ser experto?",
      obj: ["Pedir y comparar cotizaciones con criterios claros.", "Reconocer señales de fraude y elegir un instalador confiable."],
      txt: `## Pide al menos tres cotizaciones
Pide que todas sean **por escrito**, para el **mismo tamaño** de sistema (kWp) o justificando si proponen otro, y basadas en una **visita técnica** a tu casa (desconfía de quien cotiza sin ver el techo ni el recibo).

## Las 15 preguntas obligatorias
1. ¿Cuántos **kWp** y cuántos paneles propone, y por qué ese tamaño?
2. ¿Qué **marca y modelo** de paneles? (pide la ficha técnica)
3. ¿Qué **marca y modelo** de inversor o microinversores? (ficha técnica)
4. ¿Cuál es la **producción estimada** en kWh al año y cómo la calculó?
5. ¿Cuánto pagaré de luz **después**, con qué supuestos?
6. ¿Qué tipo de **estructura** usará y cómo la fija sin dañar la impermeabilización?
7. ¿Incluye **cableado fotovoltaico, protecciones de CD y CA, supresores y tierra física**?
8. ¿Quién hace el **trámite de interconexión** con CFE y cuánto tarda?
9. ¿Incluye la **verificación** (UVIE) si se requiere?
10. ¿Qué **garantías** da: producto y producción de paneles, inversor, estructura y **mano de obra**?
11. ¿Quién atiende las garantías en **México**?
12. ¿Tiene **certificación** el instalador (por ejemplo, el estándar EC0586 de CONOCER) y experiencia comprobable?
13. ¿Puedo ver **instalaciones anteriores** o hablar con clientes?
14. ¿Cuál es el **calendario de pagos** y qué pasa si se retrasa la obra?
15. ¿Incluye **monitoreo** y mantenimiento? ¿Cuánto cuesta el mantenimiento después?

## Cómo comparar
Haz una tabla con las tres cotizaciones:
| | A | B | C |
|---|---|---|---|
| kWp | | | |
| Precio total | | | |
| $ por kWp | | | |
| Producción estimada (kWh/año) | | | |
| $ por kWh producido en 25 años | | | |
| Marca de paneles / inversor | | | |
| Garantías | | | |
| Trámite CFE incluido | | | |
| Certificación del instalador | | | |

Respuesta a la pregunta: no elijas solo por precio. La **muy barata** puede tener equipo sin garantía o faltarle protecciones; la **carísima** quizá incluye cosas que no necesitas (o simplemente cobra de más). La mejor suele ser la que da **la información más clara**, equipo de marca con garantías y un precio por kWh razonable.

## Señales de fraude o de mal servicio
- «Vas a pagar **cero pesos** para siempre».
- Te piden **pagar todo** por adelantado.
- No te dan **marca, modelo ni ficha técnica**.
- Dicen ser **CFE** o tener un «convenio» con CFE (CFE no vende paneles de puerta en puerta).
- Te **presionan** para firmar hoy.
- No incluyen el **trámite de interconexión**.
- No tienen domicilio fiscal, factura ni referencias.
Revisa también la página [Antes de contratar](#/antes-de-contratar).

## El contrato
Debe tener: descripción del equipo (marcas, modelos, cantidades), precio total con IVA, calendario de pagos por avance, fechas de inicio y fin, garantías por escrito, responsabilidades por daños, y qué pasa si algo falla. Pide **factura**.`,
      idea: "Pide al menos tres cotizaciones por escrito tras una visita técnica, con las 15 preguntas obligatorias. Compara por kWp, producción estimada, costo por kWh, marcas, garantías, trámite con CFE y certificación del instalador. Desconfía del «cero pesos», del pago total por adelantado y de quien dice ser CFE.",
      mx: "El CONOCER tiene un directorio de personas certificadas en el estándar EC0586 de instalación fotovoltaica. La PROFECO recibe quejas de consumidores, y CFE advierte que no vende paneles ni tiene convenios de puerta en puerta: verifica en sus canales oficiales.",
      vig: true,
      calc: "C9",
      vida: "Prepara tu propia lista con las 15 preguntas y una tabla para comparar tres cotizaciones. Llena la [lista de verificación de Antes de contratar](#/antes-de-contratar).",
      err: ["Elegir solo por el precio más bajo.", "Aceptar una cotización sin visita técnica.", "Firmar sin un contrato con equipo, pagos, plazos y garantías."],
      ejer: [["¿Cuántas cotizaciones conviene pedir como mínimo?", "Tres, por escrito."], ["Nombra tres señales de fraude.", "Prometer pagar cero, pedir todo por adelantado, no dar ficha técnica, decir ser CFE, presionar para firmar."], ["¿Qué estándar de CONOCER certifica a instaladores fotovoltaicos?", "El EC0586."]],
      quiz: [
        { t: "om", p: "Una cotización seria se basa en…", o: ["Una visita técnica y tu recibo", "Solo una llamada", "Un mensaje sin datos", "El tamaño de tu casa sin ver el techo"], c: 0, e: "Hay que ver techo, sombras y consumo." },
        { t: "om", p: "¿Cuál es una señal de fraude?", o: ["Prometer «cero pesos para siempre»", "Dar la ficha técnica", "Ofrecer factura", "Incluir el trámite con CFE"], c: 0, e: "Siempre hay cargos mínimos." },
        { t: "vf", p: "CFE vende paneles solares de puerta en puerta.", c: false, e: "Verifica cualquier supuesto convenio en canales oficiales." },
        { t: "om", p: "Para comparar cotizaciones lo mejor es…", o: ["Una tabla con kWp, precio, producción, marcas y garantías", "Elegir la más barata", "Elegir la más cara", "Elegir por el logotipo"], c: 0, e: "Así comparas lo mismo." },
        { t: "om", p: "El contrato debe incluir…", o: ["Equipo, precio, pagos por avance, plazos y garantías", "Solo la firma", "Solo el precio", "Nada por escrito"], c: 0, e: "Y pide factura." }
      ],
      res: ["Pide al menos tres cotizaciones por escrito tras visita técnica.", "Usa las 15 preguntas obligatorias.", "Compara por kWp, producción, costo por kWh, marcas y garantías.", "Desconfía del «cero pesos», del pago total adelantado y de «ser CFE».", "Firma un contrato completo y pide factura."]
    }
  ]
});
