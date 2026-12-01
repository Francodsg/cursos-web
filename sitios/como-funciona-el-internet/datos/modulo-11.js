// M11. Centros de datos
registrarModulo({
  id: "m11", n: 11, nivel: 4, titulo: "Centros de datos", quizMin: 25, quizN: 15,
  objetivo: "Describir cómo es y cómo funciona un centro de datos: energía, enfriamiento, redundancia, seguridad e impacto ambiental.",
  clave: "centro de datos data center racks pasillo frio caliente energia ups generador pue enfriamiento tier redundancia disponibilidad seguridad fisica ambiental agua",
  actividades: ["**Calcula la caída permitida:** con la herramienta [H7](#/herramienta/H7), ¿cuánto tiempo al año puede fallar un servicio con 99 %, 99,9 % y 99,99 % de disponibilidad? ¿Qué disponibilidad le exigirías a tu banco y cuál a un videojuego?", "**Diseña en papel** un mini centro de datos para una escuela: dibuja dos racks, su energía (con UPS y generador), el enfriamiento y dos conexiones a internet de proveedores distintos. Marca qué pasa si falla cada pieza.", "En la simulación [S15](#/simulacion/S15), provoca un corte de luz y una falla del aire acondicionado: ¿qué te salva en cada caso?"],
  sims: ["S15"], herr: ["H7"], gen: ["disponibilidad"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con preguntas numéricas de disponibilidad. Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué mide el PUE de un centro de datos?", o: ["Cuánta energía total usa por cada unidad que consumen los equipos de cómputo", "El número de servidores", "La velocidad de internet", "La temperatura exterior"], c: 0, e: "PUE = energía total ÷ energía de los equipos; 1,0 sería perfecto.", lec: "11-3" },
    { t: "om", p: "¿Qué aparato mantiene los servidores encendidos los primeros segundos o minutos de un corte de luz, mientras arranca el generador?", o: ["El UPS (baterías)", "El router", "El aire acondicionado", "El DNS"], c: 0, e: "Las baterías del UPS cubren el hueco.", lec: "11-3" },
    { t: "vf", p: "En un centro de datos Tier IV, cada sistema crítico está duplicado y se puede dar mantenimiento sin apagar nada.", c: true, e: "Es el nivel más alto de redundancia.", lec: "11-5" },
    { t: "om", p: "¿Qué factores pesan al elegir dónde construir un centro de datos?", o: ["Energía barata y confiable, clima, fibra, agua, riesgos naturales y leyes", "Solo el paisaje", "Que esté cerca de un aeropuerto", "Ninguno"], c: 0, e: "La ubicación es una decisión técnica y económica.", lec: "11-7" }
  ],
  lecciones: [
    {
      id: "11-1", e: true, t: "Qué es un centro de datos", d: "De un cuarto de servidores a los centros de hiperescala.", min: 35,
      preg: "Tus fotos «en la nube», tus correos y tus series están guardados en algún edificio. ¿Cómo te imaginas ese edificio?",
      obj: ["Definir qué es un centro de datos.", "Distinguir los tipos de centros de datos según su tamaño y dueño.", "Dimensionar su importancia y su crecimiento."],
      txt: `Un **centro de datos** (en inglés, *data center*) es un **edificio diseñado para alojar servidores**, equipos de red y almacenamiento, con todo lo necesario para que funcionen **sin parar**: energía de respaldo, enfriamiento, conexiones de red redundantes y seguridad.

Es el lugar físico donde vive «la nube».

## Tipos
| Tipo | Qué es | Tamaño típico |
|---|---|---|
| **Cuarto de servidores** | Un cuarto dentro de una oficina, escuela o empresa | 1 a 10 racks |
| **Centro de datos empresarial** | Edificio propio de un banco, gobierno o gran empresa | cientos de racks |
| **Centro de colocación** (*colocation*) | Una empresa renta espacio, energía y red; los clientes llevan sus servidores | cientos a miles de racks, muchos clientes |
| **Hiperescala** | Centros enormes de los grandes proveedores de nube y plataformas | decenas de miles de servidores; consumo de decenas o cientos de megawatts |
| **Borde** (*edge*) | Centros pequeños cerca de los usuarios (en ciudades, junto a antenas) | pocos racks |

## Lo que todos necesitan
1. **Espacio** para racks y cableado.
2. **Energía** abundante y de respaldo.
3. **Enfriamiento:** los servidores convierten casi toda la electricidad que consumen en calor.
4. **Conectividad:** fibra de varios proveedores.
5. **Seguridad física** y vigilancia.
6. **Personal** técnico (aunque cada vez más automatizado).

## Cuántos y cuánto consumen
Hay **miles** de centros de datos en el mundo. Según la **Agencia Internacional de Energía**, en 2024 consumieron alrededor de **1,5 % de la electricidad mundial**, y su consumo crece rápido, impulsado sobre todo por la **inteligencia artificial** {dato} (IEA, *Energy and AI*, 2025).

## Centros de datos en la región
Latinoamérica y España tienen polos importantes de centros de datos: **São Paulo** (Brasil), **Querétaro** (México), **Santiago** (Chile), **Bogotá**, **Buenos Aires** y **Madrid**, entre otros, donde los grandes proveedores de nube abrieron **regiones** en los últimos años (lección 13.8). Tener centros de datos cerca reduce la latencia y permite cumplir leyes que exigen guardar ciertos datos dentro del país.

> Detrás de cada «subir a la nube» hay un edificio que consume energía, agua y tierra, y que alguien cuida las 24 horas.`,
      ej: { tit: "Del cuarto a la hiperescala", txt: `- **Escuela:** un cuarto con un rack, un pequeño UPS y un aire acondicionado; 3 kW de consumo.
- **Banco:** un centro de datos propio con 300 racks y otro de respaldo en otra ciudad; unos 2 MW.
- **Proveedor de nube:** un campus con varios edificios y cientos de miles de servidores; más de 100 MW, como una ciudad mediana.` },
      vida: "Busca en internet si algún proveedor de nube tiene una «región» en tu país o cerca. Ahí probablemente están los servidores de muchos servicios que usas.",
      err: ["Pensar que la nube no tiene lugar físico.", "Creer que los centros de datos son pequeños: los de hiperescala consumen como ciudades.", "Pensar que todos los centros de datos son de grandes empresas tecnológicas: también hay de bancos, gobiernos y empresas de colocación."],
      ejer: [["¿Qué es un centro de colocación?", "Un centro de datos donde una empresa renta espacio, energía y red, y los clientes llevan sus propios servidores."], ["¿Qué porcentaje aproximado de la electricidad mundial consumieron los centros de datos en 2024 según la IEA?", "Alrededor del 1,5 %."], ["¿Por qué conviene tener centros de datos en el propio país?", "Menor latencia para los usuarios locales y cumplir leyes de datos."]],
      quiz: [
        { t: "om", p: "¿Qué es un centro de datos?", o: ["Un edificio diseñado para alojar servidores con energía, enfriamiento y red", "Una oficina de atención a clientes", "Un tipo de cable", "Una app"], c: 0, e: "Es donde vive la nube." },
        { t: "om", p: "¿Qué tipo de centro de datos pertenece a los grandes proveedores de nube?", o: ["Hiperescala", "Cuarto de servidores", "Ciber café", "Biblioteca"], c: 0, e: "Con decenas de miles de servidores." },
        { t: "vf", p: "Los servidores convierten casi toda la electricidad que consumen en calor.", c: true, e: "Por eso el enfriamiento es tan importante." },
        { t: "om", p: "¿Qué impulsa principalmente el crecimiento del consumo eléctrico de los centros de datos?", o: ["La inteligencia artificial", "El correo electrónico", "Los mensajes de texto", "La radio"], c: 0, e: "Según la IEA (2025)." },
        { t: "om", p: "¿Qué ciudad mexicana se ha convertido en un polo de centros de datos?", o: ["Querétaro", "Tulum", "Ensenada", "Zacatecas"], c: 0, e: "Varias empresas de nube abrieron ahí regiones." }
      ],
      res: ["Un centro de datos aloja servidores con energía, enfriamiento, red y seguridad.", "Tipos: cuarto, empresarial, colocación, hiperescala y borde.", "Consumen ~1,5 % de la electricidad mundial (IEA 2024) y crecen por la IA.", "Hay polos en São Paulo, Querétaro, Santiago, Madrid y otras ciudades.", "La nube vive en estos edificios."]
    },
    {
      id: "11-2", e: true, t: "Recorrido por dentro", d: "Racks, pasillos fríos y calientes, cableado y sala de red.", min: 40,
      preg: "Si te dieran un permiso especial para entrar a un centro de datos, ¿qué verías, oirías y sentirías?",
      obj: ["Describir los espacios de un centro de datos.", "Explicar el sistema de pasillos fríos y calientes.", "Reconocer la organización del cableado y de la red."],
      txt: `Hagamos un recorrido imaginario por un centro de datos mediano.

## 1. La entrada
Antes de ver un solo servidor, pasas varios **controles**: registro, identificación, tarjeta, a veces huella o reconocimiento facial, y una puerta tipo «esclusa» que solo deja pasar a una persona a la vez (lección 11.6).

## 2. La sala de servidores
Lo primero que notas: **ruido** constante (miles de ventiladores) y **filas y filas de racks** negros con luces parpadeantes, en un piso a veces **elevado** (con espacio debajo para cables y aire frío) o con bandejas de cables en el techo.

## 3. Pasillos fríos y calientes
Los racks se colocan en filas enfrentadas:
- Los **frentes** de dos filas miran hacia el mismo pasillo: el **pasillo frío**, por donde llega aire frío (alrededor de 18–27 °C).
- Los **traseros** miran hacia el **pasillo caliente**, donde sale el aire que ya pasó por los servidores, a 35–45 °C o más.

Así el aire frío y el caliente **no se mezclan**, y el enfriamiento es mucho más eficiente. Muchos centros **encierran** uno de los pasillos con puertas y techo (contención).

## 4. Dentro de cada rack
- Servidores de 1U y 2U apilados.
- Un **switch** arriba del rack (*top of rack*) al que se conectan todos sus servidores.
- **Dos regletas** de energía, cada una conectada a un circuito distinto (lección 11.3).
- Cables **ordenados y etiquetados**: en un centro de datos, el desorden causa errores y fallas.

## 5. La sala de red
Los switches de cada rack se conectan a **switches más grandes** y estos a los **routers de borde**, que se conectan con la fibra de **varios proveedores** que entran al edificio por **rutas físicas distintas** (para que una excavadora no corte todo a la vez).

## 6. Las salas de energía
Tableros eléctricos, **UPS** con filas de baterías y, afuera, **generadores** diésel o de gas del tamaño de un camión y tanques de combustible (lección 11.3).

## 7. El enfriamiento
Grandes unidades de aire acondicionado (o de agua fría) en la sala o en el techo, y **torres de enfriamiento** afuera (lección 11.4).

## 8. El centro de operaciones
Una sala con pantallas donde personal técnico vigila temperatura, consumo, alarmas y tráfico las 24 horas.

?> Muchos centros de datos casi no tienen personas dentro: se administran a distancia y solo entra personal para cambiar piezas o instalar equipos.`,
      ej: { tit: "El aire en números", txt: `Un rack consume 10 kW. Casi todo se vuelve calor: es como tener **10 calentadores eléctricos** encendidos en un armario. Si el aire entra a 24 °C por el pasillo frío, puede salir a unos 38 °C por el pasillo caliente. Sin enfriamiento, la sala superaría los 50 °C en pocos minutos y los servidores se apagarían para protegerse.` },
      sim: "S15",
      vida: "Algunas empresas de nube publican videos y recorridos virtuales de sus centros de datos. Si ves uno, identifica los pasillos fríos y calientes.",
      err: ["Imaginar los centros de datos llenos de gente trabajando frente a pantallas: casi todo es automático y remoto.", "Pensar que todo el edificio está frío: el pasillo caliente puede estar a más de 40 °C.", "Creer que el cableado desordenado no importa: causa errores y dificulta reparar fallas."],
      ejer: [["¿Para qué sirven los pasillos fríos y calientes?", "Para que el aire frío que entra a los servidores no se mezcle con el caliente que sale, y el enfriamiento sea eficiente."], ["¿Por qué la fibra de los proveedores entra por rutas físicas distintas?", "Para que una sola obra o accidente no corte todas las conexiones a la vez."], ["¿Qué es un switch «top of rack»?", "El switch en la parte superior de cada rack al que se conectan todos sus servidores."]],
      quiz: [
        { t: "om", p: "En un centro de datos, ¿por dónde entra el aire frío a los servidores?", o: ["Por el frente, desde el pasillo frío", "Por atrás, desde el pasillo caliente", "Por el techo del servidor", "No usan aire"], c: 0, e: "Y sale caliente por atrás." },
        { t: "vf", p: "En el pasillo caliente el aire puede superar los 40 °C.", c: true, e: "Es el aire que ya pasó por los servidores." },
        { t: "om", p: "¿Por qué cada rack tiene dos regletas de energía?", o: ["Cada una va a un circuito distinto, por si uno falla", "Por estética", "Para cargar celulares", "Para tener más luces"], c: 0, e: "Redundancia eléctrica." },
        { t: "om", p: "¿Qué hay en el centro de operaciones?", o: ["Personal que vigila alarmas, temperatura y tráfico las 24 horas", "Una cafetería", "Los cables submarinos", "Los clientes"], c: 0, e: "Monitoreo continuo." },
        { t: "om", p: "¿Qué es lo primero que encuentras al entrar a un centro de datos?", o: ["Varios controles de seguridad", "Los servidores directamente", "Una tienda", "Nada"], c: 0, e: "La seguridad física es estricta." }
      ],
      res: ["Al entrar hay varios controles de seguridad.", "La sala de servidores tiene filas de racks, mucho ruido y piso elevado o bandejas.", "Pasillos fríos (frentes) y calientes (traseros) separan el aire.", "La fibra de varios proveedores entra por rutas distintas.", "Hay salas de energía, enfriamiento y un centro de operaciones 24/7."]
    },
    {
      id: "11-3", t: "Energía y respaldo", d: "Subestación, UPS, generadores y PUE.", min: 35,
      preg: "Si se va la luz en toda la ciudad, ¿por qué tus apps siguen funcionando en tu celular con datos móviles?",
      obj: ["Describir la cadena de energía de un centro de datos.", "Explicar el papel del UPS y los generadores.", "Calcular e interpretar el PUE."],
      txt: `La energía es lo **más crítico** de un centro de datos: sin electricidad, todo se apaga en un instante. Por eso tiene **varias capas** de respaldo.

## La cadena de energía
1. **Red eléctrica:** muchos centros grandes se conectan a la red de **alta tensión** con su propia **subestación**, y a veces a **dos** subestaciones distintas.
2. **Tableros y transformadores** que reparten la energía.
3. **UPS** (sistema de alimentación ininterrumpida): **baterías** (o volantes de inercia) que mantienen la energía **sin cortes** desde el primer milisegundo de un apagón.
4. **Generadores** diésel o de gas que **arrancan en segundos** y toman el relevo antes de que se agoten las baterías. Tienen combustible para **días** y contratos de reabastecimiento.
5. **Dos caminos** (A y B) hasta cada rack: cada servidor tiene dos fuentes de poder, una en cada camino (lección 10.2).

## Qué pasa en un apagón
| Tiempo | Qué ocurre |
|---|---|
| 0 ms | Se va la luz de la red; el UPS ya está entregando energía de sus baterías: los servidores ni lo notan |
| 5–15 s | Arrancan los generadores |
| ≈ 30 s | Los generadores se estabilizan y alimentan todo; las baterías se recargan |
| horas o días | Los generadores funcionan mientras haya combustible |
| al volver la luz | Se regresa a la red de forma ordenada |

Por eso, si se va la luz en tu ciudad, los servicios en la nube siguen funcionando (y tu celular, con su batería y la antena con su propio respaldo, también).

## PUE: qué tan eficiente es
La electricidad no solo alimenta servidores: también el **enfriamiento**, la iluminación y las pérdidas del sistema eléctrico. El **PUE** (efectividad del uso de energía) lo mide:

> **PUE = energía total del centro ÷ energía de los equipos de cómputo**

- PUE **1,0** sería perfecto (toda la energía va a los servidores).
- El promedio de la industria anda alrededor de **1,5–1,6** {dato} (Uptime Institute, 2024).
- Los centros de hiperescala más eficientes logran **1,1–1,2**.

Un PUE de 1,5 significa que por cada 100 kW de servidores se consumen 150 kW en total: 50 kW se van en enfriamiento y otras cosas.

## Energía renovable
Los grandes operadores compran cada vez más energía **solar y eólica** y algunos firman contratos para construir nuevas plantas. Pero la red eléctrica no siempre tiene suficiente energía limpia, y el rápido crecimiento por la IA ha llevado a algunos a usar más gas o a buscar energía nuclear (lección 11.8).`,
      ej: { tit: "Calcular el PUE", txt: `Un centro de datos consume en total **6 MW**. Sus servidores, almacenamiento y red consumen **4 MW**.
- PUE = 6 ÷ 4 = **1,5**.
- Si mejora su enfriamiento y baja el consumo total a 5 MW con los mismos equipos: PUE = 5 ÷ 4 = **1,25**, y ahorra 1 MW: la electricidad de unas mil casas.` },
      sim: "S15",
      vida: "Si tu casa tiene computadora de escritorio o NAS, un pequeño UPS evita que se apaguen de golpe en un apagón (y que se dañen archivos).",
      err: ["Pensar que los generadores arrancan al instante: hay unos segundos que cubren las baterías del UPS.", "Creer que toda la electricidad de un centro de datos la usan los servidores.", "Pensar que un PUE bajo significa que el centro consume poco: solo indica eficiencia, no cantidad."],
      ejer: [["¿Para qué sirve el UPS en un centro de datos?", "Para dar energía sin cortes desde el primer instante del apagón hasta que arrancan los generadores."], ["Un centro consume 9 MW en total y sus equipos 6 MW. ¿Cuál es su PUE?", "9 ÷ 6 = 1,5."], ["¿Qué son los caminos A y B?", "Dos circuitos eléctricos independientes hasta cada rack; cada servidor se conecta a ambos."]],
      quiz: [
        { t: "om", p: "¿Qué da energía en los primeros segundos de un apagón?", o: ["El UPS (baterías)", "Los paneles solares", "El router", "Nada"], c: 0, e: "Mientras arrancan los generadores." },
        { t: "num", p: "Un centro de datos consume 12 MW en total y sus equipos de cómputo 8 MW. ¿Cuál es su PUE?", r: 1.5, e: "12 ÷ 8 = 1,5." },
        { t: "om", p: "¿Qué valor de PUE sería perfecto?", o: ["0", "1,0", "2,0", "10"], c: 1, e: "Toda la energía iría a los equipos." },
        { t: "vf", p: "Los generadores de un centro de datos suelen tener combustible para días.", c: true, e: "Y contratos de reabastecimiento." },
        { t: "om", p: "¿En qué se va la energía que no usan los servidores?", o: ["Sobre todo en enfriamiento y pérdidas eléctricas", "En internet", "En los usuarios", "En nada"], c: 0, e: "Eso es lo que mide el PUE." }
      ],
      res: ["La energía tiene capas: red, UPS, generadores y caminos A y B.", "El UPS cubre los primeros segundos; los generadores, horas o días.", "PUE = energía total ÷ energía de cómputo.", "Promedio ~1,5; los mejores ~1,1.", "Se busca más energía renovable, aunque la IA dispara la demanda."]
    },
    {
      id: "11-4", t: "Enfriamiento", d: "Aire, agua, enfriamiento líquido y clima frío.", min: 30,
      preg: "Tu laptop se calienta con un videojuego. ¿Cómo enfrías un edificio con cien mil computadoras encendidas al mismo tiempo?",
      obj: ["Explicar por qué los servidores necesitan enfriamiento.", "Comparar las técnicas de enfriamiento por aire, agua y líquido.", "Relacionar el clima con el diseño del enfriamiento."],
      txt: `Casi toda la electricidad que usa un servidor se convierte en **calor**. Si no se retira, los chips se sobrecalientan, se vuelven lentos para protegerse o se apagan, y su vida útil se acorta.

## Enfriamiento por aire
Es el método más común:
- Equipos de aire acondicionado de precisión enfrían el aire y lo envían al **pasillo frío** (lección 11.2).
- Los ventiladores de los servidores lo hacen pasar por los chips.
- El aire caliente se recoge del **pasillo caliente** y vuelve a enfriarse.

## Enfriamiento con agua
En centros grandes, el calor del aire se pasa a **agua fría** que circula por tuberías hasta **enfriadoras** o **torres de enfriamiento** en el exterior. Muchas torres funcionan **evaporando agua**, como el sudor que enfría tu piel: muy eficiente en energía, pero **consume mucha agua** (lección 11.8).

## Enfriamiento libre (*free cooling*)
Donde el clima lo permite, se usa directamente el **aire o el agua fría del exterior** gran parte del año, sin compresores. Por eso hay centros de datos en lugares fríos como los países nórdicos. Un centro de Google en Hamina (Finlandia) usa agua de mar del golfo de Finlandia para enfriar.

## Enfriamiento líquido
Los chips para **inteligencia artificial** generan tanto calor en tan poco espacio (racks de 50 a más de 100 kW) que el aire ya no alcanza. Se usan:
- **Placas frías:** pequeñas placas metálicas sobre los chips por las que circula líquido.
- **Inmersión:** servidores **sumergidos** en tanques de un líquido especial que **no conduce electricidad**.

El líquido retira el calor mucho mejor que el aire y permite, además, **reutilizarlo**: algunas ciudades de Europa calientan casas y piscinas con el calor de centros de datos.

## Temperaturas más altas
Antes las salas se mantenían muy frías (unos 18 °C). Hoy se sabe que los servidores funcionan bien con aire de entrada de **hasta unos 27 °C**, y subir la temperatura ahorra mucha energía de enfriamiento.

## Un experimento bajo el mar
Entre 2018 y 2020, Microsoft hundió un pequeño centro de datos sellado en el mar frente a Escocia (**Proyecto Natick**) para probar el enfriamiento con agua de mar. Funcionó bien, con menos fallas que en tierra, aunque no se volvió una práctica común.`,
      ej: { tit: "Elegir el enfriamiento", txt: `| Lugar y uso | Opción razonable |
|---|---|
| Cuarto de servidores de una escuela | Aire acondicionado de precisión |
| Centro de datos en un clima frío | Enfriamiento libre con aire exterior la mayor parte del año |
| Sala de entrenamiento de IA con racks de 100 kW | Enfriamiento líquido (placas frías o inmersión) |
| Zona con escasez de agua | Evitar torres evaporativas; usar sistemas en circuito cerrado |` },
      sim: "S15",
      vida: "No tapes las rejillas de ventilación de tu laptop o consola: igual que en un centro de datos, el aire debe entrar frío y salir caliente sin obstáculos.",
      err: ["Pensar que más frío siempre es mejor: subir un poco la temperatura ahorra mucha energía sin dañar los equipos.", "Creer que el agua y la electricidad nunca se mezclan en un centro de datos: el enfriamiento líquido usa líquidos especiales o circuitos cerrados.", "Ignorar el consumo de agua de las torres evaporativas."],
      ejer: [["¿Por qué se usa enfriamiento líquido para la IA?", "Porque sus chips generan tanto calor concentrado que el aire no alcanza a retirarlo."], ["¿Qué es el enfriamiento libre?", "Aprovechar el aire o el agua fría del exterior para enfriar sin compresores."], ["¿Qué desventaja tienen las torres de enfriamiento evaporativo?", "Consumen mucha agua."]],
      quiz: [
        { t: "om", p: "¿En qué se convierte casi toda la electricidad que usa un servidor?", o: ["En calor", "En luz", "En sonido", "En datos"], c: 0, e: "Por eso hay que enfriar." },
        { t: "om", p: "¿Qué técnica sumerge los servidores en un líquido que no conduce electricidad?", o: ["Inmersión", "Pasillo frío", "Free cooling", "RAID"], c: 0, e: "Retira el calor muy eficientemente." },
        { t: "vf", p: "Algunas ciudades usan el calor de los centros de datos para calentar casas.", c: true, e: "Se reutiliza el calor, sobre todo con enfriamiento líquido." },
        { t: "om", p: "¿Por qué hay centros de datos en países fríos?", o: ["Para aprovechar el clima en el enfriamiento", "Porque hay menos internet", "Por moda", "Porque los servidores prefieren la nieve"], c: 0, e: "Enfriamiento libre." },
        { t: "om", p: "¿Hasta qué temperatura aproximada de entrada de aire pueden trabajar bien los servidores modernos?", o: ["10 °C", "27 °C", "60 °C", "100 °C"], c: 1, e: "Según las recomendaciones de la industria." }
      ],
      res: ["Casi toda la electricidad se vuelve calor.", "El método más común es aire con pasillos fríos y calientes.", "Las torres evaporativas ahorran energía pero consumen agua.", "El enfriamiento libre aprovecha climas fríos.", "La IA exige enfriamiento líquido (placas frías o inmersión)."]
    },
    {
      id: "11-5", e: true, t: "Redundancia y niveles Tier I–IV", d: "N+1, 2N; disponibilidad «99,99 %» en minutos al año.", min: 35,
      preg: "Un servicio promete «99,9 % de disponibilidad». Suena casi perfecto… ¿cuántas horas al año podría estar caído?",
      obj: ["Explicar los esquemas de redundancia N, N+1 y 2N.", "Describir los niveles Tier de los centros de datos.", "Convertir porcentajes de disponibilidad en tiempo de caída."],
      txt: `La **disponibilidad** es el porcentaje del tiempo que un servicio funciona. Lograr una disponibilidad alta exige **redundancia**: tener piezas de sobra para que, si una falla, otra tome su lugar.

## N, N+1 y 2N
- **N:** exactamente lo necesario. Si se necesitan 4 equipos de aire acondicionado, hay 4. Si uno falla, no alcanza.
- **N+1:** uno de sobra: 5 equipos donde se necesitan 4.
- **2N:** todo **duplicado**: 8 equipos en dos sistemas independientes. Puede fallar un sistema completo.

## Los niveles Tier
El **Uptime Institute** clasifica los centros de datos en cuatro niveles:
| Nivel | Redundancia | Disponibilidad de diseño | Caída máxima al año |
|---|---|---|---|
| **Tier I** | básica, sin redundancia | 99,671 % | ≈ 28,8 h |
| **Tier II** | componentes redundantes (N+1) | 99,741 % | ≈ 22 h |
| **Tier III** | mantenimiento sin apagar: cada componente se puede reparar sin detener los servidores | 99,982 % | ≈ 1,6 h |
| **Tier IV** | tolerante a fallas: todo duplicado (2N), aguanta cualquier falla individual | 99,995 % | ≈ 26 min |

Los bancos, hospitales y proveedores de nube buscan **Tier III o IV**.

## Los «nueves»
Se habla de la disponibilidad por su número de nueves:
| Disponibilidad | Caída máxima al año |
|---|---|
| 99 % («dos nueves») | ≈ 3,65 días |
| 99,9 % («tres nueves») | ≈ 8 h 46 min |
| 99,99 % («cuatro nueves») | ≈ 52 min |
| 99,999 % («cinco nueves») | ≈ 5 min |

Cada nueve extra reduce la caída permitida **diez veces**… y aumenta muchísimo el costo.

## Más allá del edificio
Ni el mejor centro de datos resiste un terremoto o un incendio que lo destruya. Por eso los servicios importantes se reparten en **varios centros de datos** separados (en la nube, en distintas **zonas de disponibilidad** y **regiones**, lección 13.8). Si uno se cae entero, otro continúa.

## Los contratos de servicio (SLA)
Los proveedores de nube publican **acuerdos de nivel de servicio** (SLA) que prometen cierta disponibilidad (por ejemplo, 99,99 %) y, si no la cumplen, devuelven parte del pago.`,
      ej: { tit: "Calcular la caída permitida", txt: `Un año tiene 365 × 24 = **8 760 horas**.
- Con 99,9 %: falla permitida = 0,1 % de 8 760 = **8,76 h** ≈ 8 h 46 min.
- Con 99,99 %: 0,01 % de 8 760 = **0,876 h** ≈ 52 min 34 s.

Compruébalo con la herramienta de abajo.` },
      herr: "H7",
      vida: "Cuando una app tiene una caída de varias horas, recuerda que incluso con 99,9 % de disponibilidad eso cabe dentro de lo «prometido» en un año.",
      err: ["Pensar que 99 % de disponibilidad es casi perfecto: son más de 3 días de caída al año.", "Creer que un centro Tier IV nunca falla: aguanta fallas individuales, no desastres que destruyan el edificio.", "Pensar que basta un buen centro de datos: los servicios críticos usan varios."],
      ejer: [["¿Qué significa N+1?", "Tener un equipo de sobra además de los necesarios."], ["¿Qué permite un centro Tier III que no permite uno Tier II?", "Dar mantenimiento a cualquier componente sin apagar los servidores."], ["¿Cuántas horas al año puede fallar un servicio con 99,5 %?", "0,5 % de 8 760 = 43,8 horas."]],
      quiz: [
        { t: "om", p: "¿Qué significa 2N?", o: ["Todo duplicado en dos sistemas independientes", "Dos servidores", "La mitad de lo necesario", "Dos nueves de disponibilidad"], c: 0, e: "Aguanta la falla de un sistema completo." },
        { t: "num", p: "¿Cuántas horas al año puede fallar un servicio con 99 % de disponibilidad? (usa 8 760 horas)", r: 87.6, e: "1 % de 8 760 = 87,6 h (unos 3,65 días)." },
        { t: "om", p: "¿Qué nivel Tier es tolerante a fallas?", o: ["Tier I", "Tier II", "Tier III", "Tier IV"], c: 3, e: "Tier IV duplica todo." },
        { t: "vf", p: "Cada «nueve» extra de disponibilidad reduce diez veces el tiempo de caída permitido.", c: true, e: "Y aumenta mucho el costo." },
        { t: "om", p: "¿Cómo protegen los servicios críticos contra la destrucción de un centro de datos completo?", o: ["Repartiéndose en varios centros de datos separados", "Con más ventiladores", "Con un solo generador grande", "No se puede"], c: 0, e: "Zonas de disponibilidad y regiones." }
      ],
      res: ["Disponibilidad = porcentaje del tiempo que funciona un servicio.", "Redundancia N, N+1 y 2N.", "Tier I a IV: de básico a tolerante a fallas.", "99,9 % ≈ 8 h 46 min de caída al año; 99,99 % ≈ 52 min.", "Los servicios críticos usan varios centros de datos."]
    },
    {
      id: "11-6", t: "Seguridad física", d: "Accesos, biometría, vigilancia y destrucción de discos.", min: 30,
      preg: "De nada sirve una contraseña perfecta si alguien puede entrar al edificio y llevarse el disco. ¿Cómo se protege físicamente un centro de datos?",
      obj: ["Describir las capas de seguridad física de un centro de datos.", "Explicar por qué se destruyen los discos al final de su vida.", "Relacionar la seguridad física con la ciberseguridad."],
      txt: `La **seguridad física** protege el edificio, los equipos y los discos contra robos, sabotajes, accidentes y desastres. Se organiza en **capas**, como una cebolla: para llegar a un servidor hay que pasar varias.

## Las capas
1. **Perímetro:** bardas, rejas, cámaras, iluminación, bolardos contra vehículos, guardias las 24 horas. Muchos centros ni siquiera tienen un letrero con el nombre de la empresa.
2. **Entrada al edificio:** registro previo de visitas, identificación oficial, tarjeta de acceso.
3. **Esclusas** (*mantraps*): dos puertas que no se abren al mismo tiempo, para que pase **una sola persona** por vez y no se pueda «colar» nadie.
4. **Biometría:** huella, palma, iris o reconocimiento facial para las zonas críticas.
5. **Sala de servidores:** acceso solo para personal autorizado, a veces solo a ciertas **jaulas** o racks cerrados con llave.
6. **Cámaras** en todos los pasillos y **registro** de cada entrada y salida.

## Contra accidentes y desastres
- **Detección de humo** muy sensible y **extinción de incendios** con gases especiales o agua nebulizada que no dañan los equipos como el agua normal.
- Sensores de **agua** bajo el piso.
- Diseño contra **sismos** (racks anclados, edificios reforzados) e inundaciones.

## El final de la vida de un disco
Un disco viejo puede guardar datos aunque se haya «borrado». Por eso, al retirarlo:
- Se **borra de forma segura** (sobrescribiendo o con borrado criptográfico).
- O se **destruye físicamente**: trituradoras que lo convierten en pedacitos.
- Los discos defectuosos **no salen** del edificio sin destruirse.

## Personas y procesos
La mayoría de los incidentes graves tienen que ver con **errores humanos** o con personas con acceso que abusan de él. Por eso:
- Se da el **mínimo acceso necesario** a cada persona.
- Se revisan los registros y se hacen auditorías.
- Se capacita al personal contra la **ingeniería social** (alguien que se hace pasar por técnico para entrar, lección 21.1).

> En ciberseguridad, si alguien tiene acceso físico al equipo, casi todo lo demás se puede saltar. Por eso la puerta importa tanto como el cortafuegos.`,
      ej: { tit: "Un intento de entrar «con prisa»", txt: `Una persona con chaleco de técnico y una caja llega diciendo: «Vengo a cambiar un disco urgente, ya me autorizaron por teléfono». No está en la lista de visitas. El guardia no lo deja pasar y llama al centro de operaciones por un **número conocido**, no el que le da la persona. Resultado: nadie lo había enviado. Es un caso típico de ingeniería social contra la seguridad física.` },
      vida: "Antes de vender o regalar tu celular o tu computadora, haz un restablecimiento de fábrica (con el cifrado activado): así nadie podrá recuperar tus datos del almacenamiento.",
      err: ["Pensar que la ciberseguridad es solo software: el acceso físico es igual de importante.", "Creer que borrar archivos elimina los datos para siempre: pueden recuperarse si no se borran de forma segura.", "Dejar pasar a alguien porque «parece técnico» o «tiene prisa»."],
      ejer: [["¿Qué es una esclusa de seguridad?", "Un espacio con dos puertas que no se abren al mismo tiempo, para que pase una sola persona."], ["¿Por qué se destruyen los discos viejos?", "Porque pueden conservar datos recuperables aunque se hayan borrado."], ["¿Por qué el error humano es un riesgo central?", "Porque muchas fallas y accesos indebidos vienen de errores, abusos de acceso o engaños a las personas."]],
      quiz: [
        { t: "om", p: "¿Para qué sirve una esclusa (mantrap) en la entrada?", o: ["Para que pase una sola persona por vez", "Para enfriar el aire", "Para guardar llaves", "Para medir la velocidad"], c: 0, e: "Evita que alguien se cuele detrás de otra persona." },
        { t: "vf", p: "Un archivo borrado de un disco siempre es imposible de recuperar.", c: false, e: "Puede recuperarse si no se borra de forma segura." },
        { t: "om", p: "¿Qué se usa para apagar incendios en salas de servidores?", o: ["Gases especiales o agua nebulizada", "Arena", "Mangueras de bomberos normales siempre", "Nada"], c: 0, e: "Para no dañar los equipos." },
        { t: "om", p: "Alguien con uniforme de técnico pide entrar con prisa sin estar en la lista. ¿Qué hacer?", o: ["Dejarlo pasar", "Verificar llamando a un número conocido y no dejarlo pasar sin autorización", "Darle una tarjeta", "Prestarle la llave"], c: 1, e: "Es un caso clásico de ingeniería social." },
        { t: "om", p: "¿Qué principio limita lo que cada persona puede hacer?", o: ["Mínimo acceso necesario", "Acceso total para todos", "Acceso por antigüedad", "Ninguno"], c: 0, e: "Reduce el daño de errores y abusos." }
      ],
      res: ["La seguridad física se organiza en capas, del perímetro a la jaula.", "Esclusas, tarjetas, biometría, cámaras y registros controlan el acceso.", "Hay protección contra incendios, agua y sismos.", "Los discos se borran de forma segura o se destruyen.", "El factor humano y la ingeniería social son riesgos centrales."]
    },
    {
      id: "11-7", t: "Dónde se construyen y por qué", d: "Energía, clima, fibra y leyes; regiones en Latinoamérica y España.", min: 30,
      preg: "Si fueras a construir un centro de datos gigante, ¿lo pondrías en el centro de la ciudad, junto al mar, en el desierto o en la montaña?",
      obj: ["Identificar los factores que deciden la ubicación de un centro de datos.", "Analizar las ventajas y desventajas de distintas ubicaciones.", "Explicar la soberanía de datos y su efecto en la ubicación."],
      txt: `Elegir dónde construir un centro de datos es una decisión que combina **técnica, economía y leyes**. Los factores principales:

## 1. Energía
Se necesita **mucha** electricidad, **barata** y **confiable**, idealmente **renovable**. Un centro de hiperescala puede necesitar tanta energía como una ciudad mediana, y la red eléctrica local debe poder suministrarla. En muchos lugares, la falta de capacidad eléctrica se ha vuelto el principal límite.

## 2. Conectividad
Cerca de **rutas de fibra** importantes, de **puntos de intercambio** y, para algunos, de **estaciones de aterrizaje** de cables submarinos (lecciones 7.3 y 7.6).

## 3. Cercanía a los usuarios
Para servicios sensibles a la **latencia** (videojuegos, finanzas, videollamadas), conviene estar cerca de las grandes ciudades.

## 4. Clima
Un clima **fresco** permite usar enfriamiento libre (lección 11.4). Un clima muy caluroso y seco exige más energía o más agua.

## 5. Agua
Si el enfriamiento es evaporativo, se necesita **agua**. En zonas con escasez, esto genera **conflictos** con comunidades y agricultores (lección 11.8).

## 6. Riesgos naturales
Se evitan zonas propensas a **inundaciones**, **huracanes**, **volcanes** o con mucha actividad **sísmica** (o se construye con diseños especiales).

## 7. Leyes, impuestos y estabilidad
Incentivos fiscales, permisos, estabilidad política y, cada vez más, la **soberanía de datos**: leyes que exigen que ciertos datos (de gobierno, salud, bancos) se guarden **dentro del país**.

## 8. Terreno, personal y costo
Terreno amplio y barato, personal técnico disponible y buenas vías de acceso.

## La región
- **Querétaro** (México) se convirtió en un polo por su cercanía a la Ciudad de México, energía, terreno y baja actividad sísmica comparada con la capital; varios grandes proveedores de nube tienen regiones allí.
- **São Paulo** es el mayor polo de Latinoamérica.
- **Santiago de Chile** atrae centros por su estabilidad y conectividad con el Pacífico; también hay debates sobre el uso del agua en zonas con sequía.
- **Madrid** y otras zonas de España crecen como polo del sur de Europa, conectado con cables submarinos hacia América y África.

Estos polos cambian rápido {dato}: cada año se anuncian nuevas inversiones en la región.`,
      ej: { tit: "Comparar dos terrenos", txt: `| Factor | Terreno A: zona industrial cerca de la capital | Terreno B: zona rural lejana |
|---|---|---|
| Energía | red saturada | línea de alta tensión con capacidad |
| Fibra | varias rutas | una sola ruta |
| Latencia a usuarios | 2 ms | 15 ms |
| Agua | escasa | abundante |
| Riesgo sísmico | medio | bajo |

No hay respuesta perfecta: un servicio de videojuegos quizá prefiera A; un centro para entrenar IA (que no necesita estar cerca de los usuarios), B.` },
      vida: "Cuando leas una noticia sobre un nuevo centro de datos en tu país, revisa qué dicen sobre su consumo de energía y agua y cómo afectará a la comunidad cercana.",
      err: ["Pensar que los centros de datos pueden ponerse en cualquier lugar.", "Ignorar el impacto en el agua y la energía de la comunidad local.", "Creer que la ubicación no importa para el usuario: afecta la latencia y qué leyes se aplican a tus datos."],
      ejer: [["Menciona cinco factores para ubicar un centro de datos.", "Energía, conectividad, cercanía a usuarios, clima, agua, riesgos naturales, leyes y costos."], ["¿Qué es la soberanía de datos?", "Leyes que exigen guardar ciertos datos dentro del país."], ["¿Por qué un centro para entrenar IA puede estar lejos de las ciudades?", "Porque el entrenamiento no necesita baja latencia con los usuarios; importan más la energía y el enfriamiento."]],
      quiz: [
        { t: "om", p: "¿Cuál se ha vuelto uno de los principales límites para construir centros de datos?", o: ["La capacidad eléctrica disponible", "El número de sillas", "El color del edificio", "La cantidad de ventanas"], c: 0, e: "Necesitan muchísima energía." },
        { t: "om", p: "¿Qué es la soberanía de datos?", o: ["Leyes que exigen guardar ciertos datos dentro del país", "Un tipo de cifrado", "Un proveedor de nube", "Una red social"], c: 0, e: "Influye en dónde se construyen centros." },
        { t: "vf", p: "Un clima fresco ayuda a ahorrar energía en el enfriamiento.", c: true, e: "Permite usar enfriamiento libre." },
        { t: "om", p: "¿Qué ciudad es el mayor polo de centros de datos de Latinoamérica?", o: ["São Paulo", "La Paz", "Asunción", "Managua"], c: 0, e: "Brasil concentra la mayor capacidad de la región." },
        { t: "om", p: "¿Por qué el agua puede ser un factor de conflicto?", o: ["Porque el enfriamiento evaporativo consume mucha agua", "Porque los servidores se bañan", "Porque el agua conduce internet", "No es un factor"], c: 0, e: "Sobre todo en zonas con sequía." }
      ],
      res: ["Energía, fibra, cercanía, clima, agua, riesgos y leyes deciden la ubicación.", "La capacidad eléctrica es hoy un límite clave.", "La soberanía de datos obliga a guardar ciertos datos en el país.", "Querétaro, São Paulo, Santiago y Madrid son polos de la región.", "Cada ubicación es un equilibrio; no hay opción perfecta."]
    },
    {
      id: "11-8", t: "Impacto ambiental", d: "Consumo eléctrico y de agua, renovables y reciclaje.", min: 35,
      preg: "Una búsqueda, un video o una pregunta a una inteligencia artificial parecen no costar nada. ¿Tienen algún impacto en el planeta?",
      obj: ["Describir los impactos ambientales de los centros de datos.", "Distinguir las medidas que reducen ese impacto.", "Evaluar de forma crítica las afirmaciones de «nube verde»."],
      txt: `El internet no flota en el aire: sus centros de datos consumen **energía**, **agua**, **materiales** y **terreno**. Su impacto es pequeño comparado con el transporte o la industria, pero **crece rápido**.

## Energía y emisiones
- Los centros de datos usaron alrededor del **1,5 % de la electricidad mundial** en 2024, y la Agencia Internacional de Energía estima que su consumo podría **duplicarse** hacia 2030, impulsado por la IA {dato} (IEA, 2025).
- Si esa electricidad viene de **carbón o gas**, genera emisiones de CO₂; si viene de **solar, eólica o hidráulica**, muchas menos.
- Los grandes operadores compran mucha energía renovable, pero no siempre está disponible **en el mismo lugar y a la misma hora** que se consume.

## Agua
- Directa: el **enfriamiento evaporativo** puede consumir millones de litros al día en un centro grande.
- Indirecta: el agua que se usa para **producir** la electricidad (en centrales térmicas o hidroeléctricas).
- En zonas con **sequía**, los proyectos de centros de datos han generado protestas y cambios de diseño (en algunos casos en Chile, Uruguay, España o Estados Unidos).

## Materiales y basura electrónica
Los servidores se renuevan cada pocos años. Fabricar chips requiere mucha energía, agua ultrapura y minerales. Los equipos viejos deben **reutilizarse o reciclarse**; la basura electrónica mal manejada contamina.

## Qué se hace para reducir el impacto
1. **Eficiencia:** mejor PUE, servidores más eficientes, temperaturas de operación más altas (lecciones 11.3 y 11.4).
2. **Energía limpia:** contratos de largo plazo con plantas solares y eólicas, almacenamiento en baterías.
3. **Ahorro de agua:** enfriamiento en circuito cerrado, agua reciclada o no potable, ubicación en climas frescos.
4. **Reutilizar el calor** para calefacción urbana.
5. **Economía circular:** reparar, reutilizar piezas, reciclar.

## Mirar con ojo crítico
Frases como «nube 100 % verde» o «neutral en carbono» a veces se basan en **compensaciones** (pagar por plantar árboles o comprar certificados) más que en reducir el consumo real. Vale la pena preguntar: ¿cuánta energía y agua usa realmente?, ¿de dónde viene?, ¿qué se hace en las horas en que no hay sol ni viento?

## ¿Y tú?
Tu huella digital personal es pequeña, pero sumada a la de miles de millones de personas, cuenta. La mayor parte de la huella de un aparato está en **fabricarlo**: usarlo más años es lo que más ayuda (lección 26.8).`,
      ej: { tit: "Estimar el agua de un centro de datos", txt: `Un centro de datos de 30 MW con enfriamiento evaporativo puede consumir del orden de **1 a 2 litros de agua por kWh** de cómputo, según el clima {dato} (estimaciones del sector).
- 30 MW × 24 h = 720 000 kWh al día.
- Con 1,5 L/kWh: ≈ **1 millón de litros al día**: el consumo de unas 5 000 a 7 000 personas.
Con enfriamiento en circuito cerrado o en clima frío, esa cifra puede bajar mucho.` },
      herr: "H13",
      vida: "Calcula tu huella digital aproximada con la herramienta de abajo y elige una acción: usar tu celular un año más, ver video en menor calidad en el celular o borrar archivos inútiles de la nube.",
      err: ["Pensar que lo digital no tiene impacto ambiental.", "Creer cualquier etiqueta de «nube verde» sin revisar los datos.", "Pensar que la huella principal de un aparato está en usarlo: está en fabricarlo."],
      ejer: [["Menciona tres impactos ambientales de los centros de datos.", "Consumo de electricidad (y emisiones), consumo de agua y basura electrónica (además de terreno y minerales)."], ["Da dos medidas para reducir el consumo de agua.", "Enfriamiento en circuito cerrado, usar agua reciclada o no potable, ubicarse en climas frescos."], ["¿Por qué hay que leer con ojo crítico la «neutralidad en carbono»?", "Porque puede basarse en compensaciones y no en reducir el consumo real."]],
      quiz: [
        { t: "om", p: "¿Qué está impulsando el aumento del consumo eléctrico de los centros de datos?", o: ["La inteligencia artificial", "Los mensajes de texto", "Las cartas", "La radio"], c: 0, e: "Según la IEA." },
        { t: "vf", p: "El enfriamiento evaporativo puede consumir millones de litros de agua al día en un centro grande.", c: true, e: "Por eso importa en zonas con sequía." },
        { t: "om", p: "¿Dónde está la mayor parte de la huella ambiental de un celular?", o: ["En su fabricación", "En cargarlo", "En el wifi", "En la funda"], c: 0, e: "Usarlo más años es lo que más ayuda." },
        { t: "om", p: "¿Qué práctica reduce el impacto de los equipos viejos?", o: ["Reutilizar y reciclar", "Tirarlos al río", "Quemarlos", "Guardarlos sin hacer nada"], c: 0, e: "Economía circular." },
        { t: "om", p: "¿Qué pregunta ayuda a evaluar una afirmación de «nube 100 % verde»?", o: ["¿De dónde viene la energía en las horas sin sol ni viento?", "¿De qué color es el logo?", "¿Cuántos empleados tiene?", "¿Tiene app?"], c: 0, e: "La disponibilidad real de energía limpia importa." }
      ],
      res: ["Los centros de datos consumen energía, agua, materiales y terreno.", "Usaron ~1,5 % de la electricidad mundial en 2024 y podría duplicarse para 2030.", "El agua es un problema en zonas con sequía.", "Eficiencia, renovables, circuito cerrado y reciclaje reducen el impacto.", "Lee con ojo crítico las promesas «verdes»; usa tus aparatos más años."]
    }
  ]
});
