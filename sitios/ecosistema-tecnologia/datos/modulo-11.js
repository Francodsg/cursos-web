registrarModulo({
  id: 11, nivel: 3, quizMin: 25,
  titulo: "Litografía",
  desc: "La litografía es la «imprenta» de los chips: usa luz para dibujar circuitos más finos que un virus. Veremos cómo funciona, por qué la luz ultravioleta extrema (EUV) fue una hazaña de décadas, por qué solo ASML sabe hacer esas máquinas y cómo cambian los transistores para seguir encogiéndose.",
  objetivos: ["Explicar la fotolitografía y la fórmula de resolución.", "Comparar DUV con multipatrón y EUV.", "Describir cómo genera luz EUV una máquina de ASML y quiénes son sus proveedores.", "Diferenciar los transistores planos, FinFET y GAA, y la alimentación trasera."],
  actividad: { min: 40, titulo: "Animación paso a paso de una exposición", herramienta: "litografia",
    texto: "Recorre la herramienta «Litografía animada» paso por paso y luego con «Reproducir todo». Después, sin mirar, dibuja en una hoja el corte de la oblea en cada uno de los 7 pasos y escribe qué cambió.",
    pasos: ["Recorre los 7 pasos leyendo la explicación.", "Dibuja de memoria el corte en cada paso.", "Explica qué pasaría si la máscara tuviera una mota de polvo.", "Explica por qué este ciclo se repite más de 80 veces en un chip moderno."],
    solucion: "1 oblea limpia; 2 capa depositada encima; 3 fotorresina cubriendo todo; 4 luz que pasa por los huecos de la máscara y cambia la resina expuesta; 5 la resina expuesta se disuelve y quedan huecos; 6 el plasma graba la capa en los huecos; 7 se retira la resina y la capa queda con el dibujo. Una mota en la máscara se imprimiría en todos los chips expuestos con ella (por eso las máscaras se protegen con una película transparente y se inspeccionan con frecuencia). El ciclo se repite porque cada capa del chip (transistores, contactos, más de 15 niveles de cobre) necesita su propio dibujo." },
  lecciones: [
["11.1", "Fotolitografía: luz, máscara y fotorresina", 45, true, `
? ¿Cómo se «dibuja» un circuito con millones de líneas más finas que un virus?
> Describir el proceso de fotolitografía.
> Explicar la función de la máscara, la óptica de reducción y la fotorresina.
> Usar la fórmula de resolución para entender por qué se busca luz de menor longitud de onda.
## Imprimir con luz
La **fotolitografía** (de *foto*, luz; *lito*, piedra; *grafía*, escritura) es la técnica para transferir el dibujo de un circuito a la oblea usando luz. Es parecida al revelado de fotografías antiguas:
- La oblea se cubre con una capa de **fotorresina**, un material que cambia químicamente cuando le da la luz.
- La luz atraviesa una **máscara** (o retícula): una placa de cuarzo con el dibujo de una capa del chip hecho en cromo (en la litografía EUV, en lugar de dejar pasar la luz, la máscara la refleja).
- Un sistema de **lentes** (o espejos, en EUV) **reduce** el dibujo, normalmente 4 veces, y lo proyecta sobre una pequeña zona de la oblea.
- Donde llega la luz, la resina cambia; luego un **revelador** la disuelve (resina positiva) y queda el dibujo, que protegerá la capa de abajo durante el grabado.
[[litografia]]
## El escáner
La máquina que hace esto se llama **escáner** (*scanner*). Expone la oblea por partes: ilumina una franja de la máscara mientras la máscara y la oblea se mueven sincronizadamente en direcciones opuestas, con una precisión de pocos nanómetros, a velocidades de varios metros por segundo. Luego salta a la siguiente zona. Un escáner moderno procesa más de 150 obleas por hora. Una de las tareas más difíciles es la **superposición** (*overlay*): cada capa debe quedar alineada con la anterior con un error de apenas un par de nanómetros.
## ¿Qué limita el tamaño del dibujo?
La luz se difracta (se «abre») al pasar por aberturas muy pequeñas, lo que difumina los bordes. La **resolución** mínima que se puede imprimir sigue aproximadamente el **criterio de Rayleigh**:
- **Resolución ≈ k₁ × λ ÷ NA**
donde **λ** (lambda) es la **longitud de onda** de la luz, **NA** es la **apertura numérica** (cuánta luz recoge la óptica; cuanto mayor, mejor) y **k₁** es un factor que depende de trucos de proceso (no puede bajar de unos 0,25). Para dibujar más fino hay tres caminos: **luz de menor longitud de onda**, **óptica con mayor NA** o **trucos que bajen k₁**. La historia de la litografía es la historia de esos tres caminos.
## De la luz visible al ultravioleta
- Años ochenta: lámparas de mercurio (436 y 365 nm).
- Años noventa: láseres de **KrF** (248 nm).
- Desde 2001: láseres de **ArF** (193 nm), la luz **DUV** (ultravioleta profunda).
- Desde 2019 en producción en volumen: **EUV** (ultravioleta extrema), de **13,5 nm**.
Cada salto exigió nuevas fuentes de luz, nuevas resinas, nuevas lentes y nuevas máscaras.
## Las máscaras
Un chip avanzado necesita **decenas de máscaras**, una por capa crítica. Cada máscara es perfecta a nivel nanométrico y se protege con una película transparente (llamada *película protectora*) para que el polvo no caiga sobre el dibujo. Un juego completo de máscaras para un nodo de punta cuesta **decenas de millones de dólares**: por eso solo se justifica para chips que se venden en grandes cantidades.
! Fotolitografía | Técnica que transfiere el dibujo de un circuito a la oblea: la luz pasa por (o se refleja en) una máscara, una óptica la reduce 4 veces y expone una fotorresina, que se revela y protege la capa durante el grabado. La resolución ≈ k₁ × λ ÷ NA: luz de menor longitud de onda y óptica de mayor NA permiten dibujar más fino.
@ El tape-out del EX104 de la «RTX Ejemplo» generó unas 70 máscaras. TSMC las fabricó en su taller de máscaras antes de empezar a exponer las obleas.
# El costo de las máscaras | Analistas de la industria, como la consultora IBS, han estimado que el juego de máscaras para un diseño en nodos de 5 o 3 nm cuesta del orden de 10 a 30 millones de dólares, una parte importante del costo de llevar un chip nuevo a producción. | Estimaciones de International Business Strategies (IBS) citadas por prensa especializada (2020–2024).
% Longitudes de onda de la litografía | 2025 | Historia de la litografía (ASML, SPIE)
| Fuente de luz | Longitud de onda | Época |
| Lámpara de mercurio (línea g) | 436 nm | Años ochenta |
| Lámpara de mercurio (línea i) | 365 nm | Finales de los ochenta |
| Láser KrF (DUV) | 248 nm | Años noventa |
| Láser ArF (DUV) | 193 nm | Desde 2001 |
| EUV (plasma de estaño) | 13,5 nm | Producción desde 2019 |
~ «La máscara es del mismo tamaño que el chip.» El dibujo de la máscara es 4 veces más grande y la óptica lo reduce.
~ «La litografía corta el silicio.» Solo dibuja el patrón en la resina; el grabado es otro paso.
~ «Basta con usar luz más fina.» También hacen falta resinas, máscaras, óptica y alineación nuevas.
* Con la fórmula Resolución ≈ k₁ × λ ÷ NA, calcula la resolución para: a) DUV de 193 nm con NA = 1,35 y k₁ = 0,28; b) EUV de 13,5 nm con NA = 0,33 y k₁ = 0,4. ¿Cuántas veces más fino puede dibujar la EUV? | a) 0,28 × 193 ÷ 1,35 ≈ 40 nm. b) 0,4 × 13,5 ÷ 0,33 ≈ 16 nm. La EUV dibuja unas 2,5 veces más fino en una sola exposición.
N: Calcula la resolución (en nm) con λ = 193 nm, NA = 1,35 y k₁ = 0,28 (k₁ × λ ÷ NA). | 40 | 3 | nm | 0,28 × 193 ÷ 1,35 ≈ 40 nm.
Q: ¿Qué hace la fotorresina? | Enfría la oblea | *Cambia químicamente con la luz para formar el dibujo tras el revelado | Conduce la electricidad | Corta la oblea | Protege la capa durante el grabado.
Q: ¿Cuántas veces suele reducir la óptica el dibujo de la máscara? | 1 | 2 | *4 | 100 | La reducción típica es de 4 veces.
VF: Para dibujar más fino se busca luz de menor longitud de onda y óptica de mayor apertura numérica. | V | Según el criterio de Rayleigh.
Z: En el diagrama, señala la máscara. | litografia | mascara | Contiene el dibujo de una capa del chip.
= La fotolitografía dibuja el circuito en la resina con luz y una máscara.
= Una óptica reduce el dibujo 4 veces; el escáner expone la oblea por partes.
= Resolución ≈ k₁ × λ ÷ NA.
= La luz pasó de 436 nm a 193 nm (DUV) y a 13,5 nm (EUV).
= Un juego de máscaras cuesta decenas de millones de dólares.
& fotolitografía, fotorresina, máscara, escáner, criterio de Rayleigh, longitud de onda, apertura numérica, superposición
`],
["11.2", "Litografía DUV y multipatrón", 40, false, `
? Si la luz DUV mide 193 nm, ¿cómo se fabricaron durante años chips con detalles de menos de 40 nm?
> Explicar la litografía de inmersión.
> Describir las técnicas de multipatrón y sus costos.
> Relacionar el multipatrón con los chips avanzados de China.
## La luz de 193 nm se quedó para siempre
La industria planeaba pasar de 193 nm a 157 nm (láser de flúor), pero hacia 2003 abandonó la idea por problemas de materiales. En su lugar, hizo un truco brillante: la **litografía de inmersión**.
## Inmersión: agua entre la lente y la oblea
Si entre la última lente y la oblea se pone una capa de **agua ultrapura** en lugar de aire, la luz se comporta como si tuviera una longitud de onda menor, porque el agua tiene un índice de refracción mayor. Esto permitió subir la **apertura numérica** de 0,93 a **1,35**. La primera máquina de inmersión de producción de ASML salió alrededor de 2006–2007, y la litografía de inmersión con ArF (llamada **ArFi**) se volvió el caballo de batalla de la industria. Todavía hoy, la mayoría de las capas de un chip de punta se exponen con DUV de inmersión; la EUV se reserva para las capas más finas.
## Multipatrón: dividir el dibujo
Aun con inmersión, DUV llega a unos 38–40 nm de separación entre líneas en una sola exposición. Para dibujar más fino, se usa el **multipatrón**:
- **LELE** (litografía-grabado-litografía-grabado): se divide el dibujo en dos máscaras con líneas alternas; se expone y graba una, luego la otra, intercalando las líneas. El resultado tiene la mitad de separación.
- **SADP** (doble patrón autoalineado): se dibujan líneas, se deposita un material a sus lados como «espaciadores», se quita la línea original y quedan dos líneas por cada una. **SAQP** repite el truco para cuadruplicar.
Gracias al multipatrón se fabricaron nodos de 16/14 nm, 10 nm y 7 nm sin EUV.
## El precio del multipatrón
Cada patrón extra significa más pasos de litografía, depósito y grabado, más máscaras, más tiempo en la fábrica y **más oportunidades de defectos**. Además, alinear las exposiciones entre sí es muy difícil. Por eso, para 5 nm y menos, la industria adoptó la EUV, que reemplaza tres o cuatro pasos de DUV por uno solo en las capas críticas.
## El caso de China
Los Países Bajos (con presión de EE. UU.) **prohibieron exportar máquinas EUV a China** desde 2019, y en 2023 también restringieron las DUV de inmersión más avanzadas (lección 14.2). Aun así, la fundición china **SMIC** produjo chips de clase 7 nm usando DUV con multipatrón: en 2023 apareció el chip **Kirin 9000S** de Huawei en el celular Mate 60 Pro. Es posible, pero más caro, más lento y con peor rendimiento que con EUV, y es muy difícil avanzar mucho más allá de esa forma.
! Multipatrón | Técnica que divide un dibujo demasiado fino en varias exposiciones o usa espaciadores autoalineados (SADP, SAQP) para multiplicar las líneas. Permite superar el límite de una sola exposición DUV, a cambio de más pasos, más costo y más defectos.
@ Aunque la «RTX Ejemplo» se fabrica en un nodo con EUV, la mayoría de sus capas (las menos finas) se exponen con escáneres DUV de inmersión, más baratos y rápidos.
# El Kirin 9000S | En septiembre de 2023, la firma de análisis TechInsights desarmó el celular Huawei Mate 60 Pro y encontró el procesador Kirin 9000S fabricado por SMIC en un proceso de clase 7 nm (N+2), producido sin litografía EUV, presumiblemente con DUV y multipatrón. | TechInsights, análisis del Kirin 9000S (septiembre de 2023).
% DUV y EUV para capas críticas | 2025 | Descripción general de ASML y la industria
| Técnica | Separación mínima aproximada entre líneas | Pasos por capa crítica |
| DUV de inmersión (una exposición) | unos 38–40 nm | 1 |
| DUV con SADP | unos 20 nm | varios |
| DUV con SAQP | unos 10–20 nm | muchos |
| EUV (una exposición) | unos 13–16 nm o menos | 1 |
~ «Sin EUV no se puede hacer un chip de 7 nm.» Se puede con DUV y multipatrón, pero es más caro y con menos rendimiento.
~ «La EUV reemplazó a la DUV.» La DUV sigue exponiendo la mayoría de las capas.
~ «La inmersión usa aceite.» Usa agua ultrapura.
* Explica con una analogía cómo funciona el doble patrón: si solo puedes pintar líneas separadas por 4 cm, ¿cómo lograrías líneas separadas por 2 cm? | Pintas primero líneas cada 4 cm; luego, con una segunda plantilla desplazada 2 cm, pintas otras líneas en medio. El resultado son líneas cada 2 cm. El problema es que la segunda plantilla debe quedar perfectamente alineada con la primera.
Q: ¿Qué se pone entre la lente y la oblea en la litografía de inmersión? | Aceite | Aire | *Agua ultrapura | Vacío | El agua permite subir la apertura numérica a 1,35.
Q: ¿Qué es el multipatrón? | Usar varias obleas | *Dividir un dibujo muy fino en varias exposiciones o usar espaciadores para multiplicar las líneas | Pintar el chip de colores | Probar los chips | Permite superar el límite de una exposición DUV.
VF: SMIC fabricó chips de clase 7 nm para Huawei sin usar litografía EUV. | V | El Kirin 9000S de 2023.
Q: ¿Cuál es una desventaja del multipatrón? | Es más rápido | *Más pasos, más costo y más oportunidades de defectos | No necesita máscaras | Usa menos agua | Por eso se adoptó la EUV.
Q: ¿Qué longitud de onda usa la DUV con láser ArF? | 13,5 nm | 157 nm | *193 nm | 365 nm | El láser de fluoruro de argón emite a 193 nm.
= La industria se quedó en 193 nm y añadió la inmersión en agua (NA 1,35).
= El multipatrón (LELE, SADP, SAQP) dibuja más fino que una exposición.
= Cuesta más pasos, más máscaras y más defectos.
= Desde 5 nm, la EUV reemplaza varios pasos de DUV en capas críticas.
= SMIC hizo chips de 7 nm sin EUV, con mayor costo.
& DUV, ArF, litografía de inmersión, multipatrón, SADP, SAQP, SMIC
`],
["11.3", "EUV: luz de 13,5 nm obtenida de gotas de estaño", 50, true, `
? ¿Cómo se produce una luz que el aire absorbe, que ninguna lente deja pasar y que solo existe en el espacio?
> Explicar cómo una máquina EUV genera luz de 13,5 nm.
> Describir por qué la EUV usa espejos, vacío y máscaras reflectantes.
> Valorar la complejidad y el costo de estas máquinas.
## Una luz casi imposible
La luz **EUV** (ultravioleta extrema), de **13,5 nm**, tiene propiedades difíciles: la absorben el aire, el vidrio y casi cualquier material. Por eso una máquina EUV:
- funciona en **vacío**,
- no usa lentes, sino **espejos**,
- y usa **máscaras reflectantes** en lugar de transparentes.
Conseguir que todo eso funcionara a escala industrial tomó más de **20 años** de investigación y miles de millones de dólares.
## Cómo se fabrica la luz
Dentro de la fuente de luz ocurre algo que parece ciencia ficción:
- Un generador dispara **gotas de estaño fundido** de unas 25–30 micras (más finas que un cabello), unas **50.000 por segundo**.
- Cada gota recibe primero un **pulso láser débil** que la aplana como una tortilla, y luego un **pulso láser potente** de un láser de CO₂ que la convierte en **plasma** a unos 220.000 °C, decenas de veces más caliente que la superficie del Sol.
- Ese plasma emite luz EUV de 13,5 nm, que un **espejo colector** reúne y envía al resto de la máquina.
## Los espejos más lisos del mundo
La luz rebota en unos 10 espejos antes de llegar a la oblea. Cada espejo está formado por unas **100 capas alternas de molibdeno y silicio**, cada una de pocos nanómetros, que reflejan la luz EUV por interferencia. Aun así, cada espejo refleja solo alrededor del **70 %**: tras 10 espejos, llega a la oblea apenas un pequeño porcentaje de la luz generada. Por eso la fuente debe ser potentísima (unos 250 W o más de luz EUV). Los espejos los fabrica **Zeiss** en Alemania y son tan lisos que, si uno tuviera el tamaño de Alemania, su mayor irregularidad sería de menos de un milímetro.
## La máquina
Una máquina EUV de ASML (serie **NXE**):
- pesa unas **180 toneladas** y tiene el tamaño de un autobús;
- se envía desarmada en unos **40 contenedores**, con varios aviones de carga, y se arma en la fábrica en varios meses;
- cuesta del orden de **150–200 millones de euros** (los modelos High-NA, más del doble);
- consume alrededor de un megawatt de electricidad;
- procesa del orden de 150–200 obleas por hora.
TSMC, Samsung e Intel tienen decenas de estas máquinas cada uno. TSMC es el mayor cliente.
## Por qué valió la pena
Con EUV, las capas más finas de un chip se dibujan en **una sola exposición**, en lugar de 3 o 4 pasos de DUV con multipatrón. Eso reduce pasos, defectos y tiempo en fábrica. La EUV se usa en producción en volumen desde **2019** (TSMC N7+ y Samsung 7LPP) y es indispensable para los nodos de 5, 3 y 2 nm.
! Litografía EUV | Litografía con luz de 13,5 nm generada al convertir gotas de estaño en plasma con láseres. Funciona en vacío, con espejos multicapa de molibdeno y silicio y máscaras reflectantes. Permite dibujar las capas más finas en una sola exposición; solo ASML fabrica estas máquinas.
@ Las capas más críticas del EX104 de la «RTX Ejemplo» (las compuertas y las primeras capas de metal) se exponen en máquinas EUV. Cada oblea pasa por ellas unas 10–20 veces.
# 30 años para la EUV | La investigación en litografía EUV empezó a finales de los años ochenta y noventa en laboratorios de EE. UU. y Japón, con un consorcio en el que participaron Intel y laboratorios nacionales estadounidenses. ASML entregó sus primeros prototipos en 2006 y en 2012 Intel, TSMC y Samsung invirtieron en ASML para acelerar su desarrollo. La producción en volumen llegó en 2019. | Historia de ASML (asml.com); comunicado del programa de coinversión de clientes de ASML (2012).
% Una máquina EUV en números | 2025 | ASML y Zeiss, documentación pública; cifras aproximadas
| Característica | Valor aproximado |
| Longitud de onda | 13,5 nm |
| Gotas de estaño por segundo | unas 50.000 |
| Temperatura del plasma | unos 220.000 °C |
| Espejos en el camino de la luz | unos 10 |
| Peso | unas 180 toneladas |
| Precio | 150–200 millones de euros (NA 0,33) |
~ «La EUV usa lentes especiales.» Usa espejos, porque las lentes absorberían la luz.
~ «Cualquier empresa grande podría fabricar una máquina EUV.» Solo ASML lo logró, con una red única de proveedores.
~ «La EUV es nueva y experimental.» Se usa en producción en volumen desde 2019.
* Si cada espejo refleja el 70 % de la luz y hay 10 espejos, ¿qué porcentaje de la luz llega a la oblea? (0,7¹⁰) | 0,7¹⁰ ≈ 0,028, es decir, cerca del 2,8 % de la luz que sale del colector. Por eso se necesita una fuente tan potente.
N: Si cada espejo refleja el 70 % y la luz rebota en 2 espejos, ¿qué porcentaje llega? | 49 | 1 | % | 0,7 × 0,7 = 0,49 → 49 %.
Q: ¿Cómo se genera la luz EUV en una máquina de ASML? | Con una lámpara de mercurio | *Disparando láseres contra gotas de estaño para convertirlas en plasma | Con un láser de 193 nm | Con luz solar | El plasma de estaño emite a 13,5 nm.
Q: ¿Por qué la máquina EUV funciona en vacío? | Para que sea silenciosa | *Porque el aire absorbe la luz EUV | Para ahorrar energía | Por seguridad contra incendios | La EUV es absorbida por casi todo.
VF: Los espejos de una máquina EUV tienen unas 100 capas alternas de molibdeno y silicio. | V | Reflejan la luz por interferencia.
Q: ¿Desde qué año se usa la EUV en producción en volumen? | 2006 | 2012 | *2019 | 2024 | TSMC N7+ y Samsung 7LPP.
= La luz EUV de 13,5 nm se absorbe en el aire y en el vidrio.
= Se genera con láseres que convierten gotas de estaño en plasma.
= Usa vacío, espejos multicapa y máscaras reflectantes.
= Una máquina pesa unas 180 toneladas y cuesta 150–200 millones de euros.
= Permite dibujar capas críticas en una sola exposición desde 2019.
& EUV, plasma de estaño, espejo multicapa, máscara reflectante, ASML, Zeiss, vacío
`],
["11.4", "ASML, la única que fabrica máquinas EUV; Zeiss y sus proveedores", 40, true, `
? ¿Cómo una empresa de un país de 18 millones de habitantes se volvió indispensable para toda la industria de chips?
> Describir la historia y el modelo de negocio de ASML.
> Identificar a sus proveedores clave (Zeiss, Cymer, Trumpf).
> Explicar por qué ASML es un punto estratégico de la cadena mundial.
## Una empresa de Veldhoven
**ASML** nació en **1984** como una empresa conjunta entre la neerlandesa **Philips** y **ASM International**, en Veldhoven, cerca de Eindhoven (Países Bajos). Empezó pequeña, compitiendo con los gigantes japoneses de la litografía, **Nikon** y **Canon**, que dominaban el mercado en los años ochenta. ASML ganó terreno con máquinas innovadoras (como la plataforma de doble mesa TWINSCAN, que mide una oblea mientras expone otra) y con la **litografía de inmersión**, donde superó a sus rivales. Su gran apuesta fue la **EUV**, en la que Nikon y Canon no lograron competir.
## El modelo: integrador de una red de proveedores
ASML no fabrica todo: es un **integrador**. Diseña la máquina, controla la integración y el software, y depende de una red de cientos de proveedores especializados, algunos con los que tiene relaciones de décadas:
- **Carl Zeiss SMT** (Oberkochen, Alemania): fabrica la óptica (los espejos EUV). ASML tiene una participación en esta división de Zeiss.
- **Cymer** (San Diego, EE. UU.): desarrolla la fuente de luz; ASML la compró en 2013.
- **Trumpf** (Alemania): fabrica los potentísimos láseres de CO₂ que disparan contra el estaño.
- Además, cientos de empresas de mecánica de precisión, sensores, vacío y electrónica, muchas en la región de Eindhoven.
## Los clientes invirtieron para que existiera
La EUV era tan cara y arriesgada que, en **2012**, **Intel, TSMC y Samsung** invirtieron juntos unos 4.000 millones de euros en ASML (en acciones y financiamiento de investigación) para acelerar su desarrollo. Fue un caso raro: tres competidores financiando a su proveedor común porque todos lo necesitaban.
## Un negocio enorme y concentrado
En 2024 ASML tuvo ventas de unos **28.300 millones de euros**. Vende máquinas EUV, DUV (que siguen siendo la mayoría de las unidades), sistemas de metrología e inspección, y servicios y actualizaciones para la base instalada. Sus clientes son pocos y gigantes: TSMC, Samsung, Intel, SK hynix, Micron y fabricantes chinos (en DUV). Es el único fabricante de máquinas EUV del mundo: un **monopolio** tecnológico, aunque no por prohibición legal, sino porque nadie más ha logrado hacerlo.
## Un punto estratégico
Como sin EUV no se pueden fabricar chips de punta, ASML es una pieza de la **geopolítica**. Desde 2019, el gobierno de los Países Bajos no concede licencias para vender EUV a China, y en 2023 restringió también las DUV de inmersión más avanzadas. Para ASML, China fue un mercado enorme en DUV durante 2023–2024, y esas restricciones afectan su negocio. Al mismo tiempo, China invierte para desarrollar su propia litografía, por ahora muy por detrás.
! ASML | Empresa neerlandesa (fundada en 1984) que es la única fabricante de máquinas de litografía EUV del mundo. Integra una red de proveedores clave, como Zeiss (óptica), Cymer (fuente de luz) y Trumpf (láseres). Sus clientes son las grandes fábricas de chips y su tecnología es estratégica para los gobiernos.
@ En nuestra historia, TSMC compró las máquinas EUV que fabricarán la «RTX Ejemplo» años antes de que el chip existiera: una máquina se pide con mucha anticipación y tarda meses en instalarse.
# Las ventas de ASML | ASML informó ventas netas de 28.300 millones de euros en 2024, con un margen bruto de alrededor del 51 %, y una cartera de pedidos de decenas de miles de millones. China representó una proporción inusualmente alta de sus ventas de sistemas en 2023 y 2024 por compras de máquinas DUV antes de nuevas restricciones. | ASML, informe anual 2024.
% La red de ASML | 2025 | ASML, Zeiss, Trumpf; informes anuales
| Proveedor | País | Aporta |
| Carl Zeiss SMT | Alemania | Espejos y óptica |
| Cymer (de ASML) | EE. UU. | Fuente de luz |
| Trumpf | Alemania | Láseres de CO₂ |
| Cientos de proveedores | Países Bajos, Europa, EE. UU., Asia | Mecánica, sensores, vacío, electrónica |
~ «ASML fabrica chips.» Fabrica máquinas para fabricar chips.
~ «ASML hace todo dentro de su fábrica.» Integra cientos de proveedores especializados.
~ «ASML es un monopolio porque una ley lo protege.» Lo es porque nadie más ha logrado la tecnología EUV.
* Dibuja un esquema de la red de ASML: en el centro, ASML; alrededor, sus proveedores clave y sus clientes. Marca con colores qué países aparecen. | Centro: ASML (Países Bajos). Proveedores: Zeiss y Trumpf (Alemania), Cymer (EE. UU.), cientos de proveedores europeos y asiáticos. Clientes: TSMC (Taiwán), Samsung y SK hynix (Corea del Sur), Intel y Micron (EE. UU.), fabricantes chinos (solo DUV). Aparecen al menos 6 países.
Q: ¿En qué país tiene su sede ASML? | Alemania | EE. UU. | *Países Bajos | Japón | Está en Veldhoven.
Q: ¿Qué empresa fabrica la óptica (los espejos) de las máquinas EUV? | Nikon | Canon | *Carl Zeiss SMT | TSMC | Zeiss está en Oberkochen, Alemania.
VF: En 2012 Intel, TSMC y Samsung invirtieron en ASML para acelerar el desarrollo de la EUV. | V | Fue un programa de coinversión de clientes.
Q: ¿Por qué ASML es estratégica para los gobiernos? | Porque fabrica armas | *Porque sin sus máquinas EUV no se pueden fabricar chips de punta | Porque es la más grande del mundo | Porque vende celulares | Su tecnología es un cuello de botella mundial.
Q: ¿Qué empresa de láseres alemana fabrica los láseres de CO₂ de las máquinas EUV? | Bosch | *Trumpf | Siemens | Infineon | Trumpf aporta los láseres que convierten el estaño en plasma.
= ASML nació en 1984 y superó a Nikon y Canon.
= Es la única que fabrica máquinas EUV.
= Integra proveedores clave: Zeiss, Cymer y Trumpf.
= Sus clientes financiaron la EUV en 2012.
= Es una pieza geopolítica: no puede vender EUV a China.
& ASML, Zeiss, Cymer, Trumpf, TWINSCAN, monopolio, control de exportaciones
`],
["11.5", "EUV High-NA y lo que viene", 35, false, `
? Si la EUV ya dibuja detalles de 13 nm, ¿qué sigue para dibujar todavía más fino?
> Explicar qué es la EUV High-NA y qué mejora.
> Describir sus ventajas, desventajas y adopción.
> Conocer otras técnicas futuras de litografía.
## Subir la apertura numérica
Recuerda la fórmula: resolución ≈ k₁ × λ ÷ NA. Con la luz EUV ya fija en 13,5 nm, el siguiente paso es aumentar la **apertura numérica**: de **0,33** en las máquinas EUV actuales a **0,55** en la nueva generación, llamada **High-NA EUV** (serie EXE de ASML). Eso permite imprimir detalles alrededor de **1,7 veces más finos**, del orden de 8 nm, en una sola exposición, y evitar el doble patrón con EUV en los nodos más avanzados.
## Una máquina todavía más grande
- Espejos más grandes y una óptica **anamórfica**: reduce la imagen 8 veces en una dirección y 4 en la otra. Por eso el área que se expone de una vez es la **mitad** que en EUV normal, lo que complica los chips muy grandes (que tendrían que «coserse» en dos exposiciones).
- Cuesta **más de 350 millones de euros** por unidad.
- Es aún más grande y pesada que una EUV normal.
## ¿Quién la usa?
**Intel** fue la primera en recibir una máquina High-NA (EXE:5000) en su planta de Oregón, a finales de 2023, y anunció que la usaría en el nodo **Intel 14A**. **TSMC** fue más cauta: consideró que para sus nodos A16 y A14 podía seguir con EUV normal y multipatrón a menor costo, aunque compró máquinas para investigación. **Samsung** y **SK hynix** también la adoptan para lógica y memoria. La pregunta para cada empresa es económica: ¿cuesta menos usar High-NA o hacer dos exposiciones con EUV normal?
## Más allá de High-NA
- **Hyper-NA**: ASML estudia aperturas aún mayores (alrededor de 0,75) para la década de 2030.
- **Autoensamblaje dirigido**: materiales que se organizan solos en patrones finísimos, guiados por la litografía.
- **Nanoimpresión**: estampar el dibujo con un molde, como un sello. **Canon** comercializa máquinas de este tipo, más baratas, aunque por ahora para aplicaciones limitadas (como memorias).
- **Litografía por haz de electrones**: muy precisa pero lentísima; se usa para fabricar las máscaras.
## El límite real
Cada nueva técnica es más cara. Por eso la industria combina litografía con otras formas de mejorar los chips: transistores 3D (lección 11.6), apilamiento de chips (chiplets, 3D) y mejor diseño. La litografía ya no es el único motor del progreso, pero sigue siendo el más caro.
! High-NA EUV | Generación de máquinas EUV con apertura numérica de 0,55 (frente a 0,33), que imprime detalles unas 1,7 veces más finos en una sola exposición. Cuesta más de 350 millones de euros y expone la mitad del área, por lo que su adopción depende del costo frente a usar doble patrón con EUV normal.
@ La «RTX Ejemplo» no necesita High-NA: usa un nodo maduro. Pero sus sucesoras de dentro de cinco o seis años probablemente pasen por estas máquinas.
# La primera High-NA | ASML entregó su primera máquina High-NA EUV (EXE:5000) a Intel en diciembre de 2023, en Hillsboro (Oregón), y en 2024 Intel anunció que había terminado de ensamblarla y que la usaría para su nodo 14A. | Comunicados de ASML e Intel (diciembre de 2023 y 2024).
% EUV normal frente a High-NA | 2025 | Especificaciones públicas de ASML; valores aproximados
| Característica | EUV (NXE) | High-NA EUV (EXE) |
| Apertura numérica | 0,33 | 0,55 |
| Resolución aproximada | unos 13 nm | unos 8 nm |
| Reducción de la óptica | 4 × 4 | 4 × 8 (anamórfica) |
| Área expuesta por vez | completa | la mitad |
| Precio aproximado | 150–200 millones de euros | más de 350 millones de euros |
~ «High-NA usa otra luz.» Usa la misma luz de 13,5 nm con óptica de mayor apertura.
~ «Todas las fábricas adoptarán High-NA de inmediato.» Depende del costo; TSMC esperó.
~ «La litografía es lo único que mejora los chips.» Los transistores 3D, el empaquetado y el diseño también importan.
* Con la fórmula de Rayleigh y k₁ = 0,3, calcula la resolución de EUV normal (NA 0,33) y de High-NA (NA 0,55) con λ = 13,5 nm. ¿Cuántas veces mejora? | EUV: 0,3 × 13,5 ÷ 0,33 ≈ 12,3 nm. High-NA: 0,3 × 13,5 ÷ 0,55 ≈ 7,4 nm. Mejora 0,55 ÷ 0,33 ≈ 1,67 veces.
N: ¿Cuántas veces mayor es una apertura numérica de 0,55 que una de 0,33? (redondea a dos decimales) | 1,67 | 2 | veces | 0,55 ÷ 0,33 ≈ 1,67.
Q: ¿Qué cambia en High-NA EUV frente a la EUV normal? | La longitud de onda | *La apertura numérica, de 0,33 a 0,55 | El tamaño de la oblea | El material del chip | Usa la misma luz de 13,5 nm.
VF: Intel fue la primera empresa en recibir una máquina High-NA EUV. | V | A finales de 2023, en Oregón.
Q: ¿Qué desventaja tiene la óptica anamórfica de High-NA? | Es más barata | *Expone solo la mitad del área por vez, lo que complica los chips muy grandes | No funciona en vacío | Usa lentes de vidrio | Los chips grandes deben «coserse».
Q: ¿Qué empresa comercializa máquinas de nanoimpresión como alternativa a la litografía? | ASML | *Canon | Nikon | Intel | La nanoimpresión estampa el dibujo con un molde.
= High-NA sube la apertura numérica de 0,33 a 0,55.
= Imprime unas 1,7 veces más fino en una sola exposición.
= Cuesta más de 350 millones de euros y expone la mitad del área.
= Intel la adoptó primero; TSMC fue más cauta.
= Hay técnicas futuras: Hyper-NA, autoensamblaje y nanoimpresión.
& High-NA EUV, apertura numérica, óptica anamórfica, nanoimpresión, Hyper-NA, Intel 14A
`],
["11.6", "Transistores FinFET, GAA (nanohojas) y alimentación trasera", 45, false, `
? Si ya no se puede encoger mucho el transistor a lo ancho, ¿se puede «construir hacia arriba»?
> Explicar por qué los transistores planos dejaron de funcionar bien.
> Describir los transistores FinFET y GAA (de nanohojas).
> Explicar qué es la alimentación trasera y por qué ayuda.
## El problema del transistor plano
En un transistor **plano**, la compuerta está **encima** del canal, como una tapa. Al hacerlo muy pequeño, la compuerta pierde control sobre el canal: la corriente se «escapa» aunque el transistor esté apagado (**fugas**) y el transistor se comporta mal. Hacia los 22–28 nm, los transistores planos llegaron a su límite práctico.
## FinFET: una aleta
La solución fue levantar el canal como una **aleta** (*fin*) vertical, y envolverla con la compuerta por **tres lados**. Así la compuerta controla mucho mejor el canal. Este transistor 3D se llama **FinFET**. Intel lo introdujo primero, en su nodo de 22 nm (2011, procesadores Ivy Bridge), con el nombre «Tri-Gate»; TSMC y Samsung lo adoptaron en 16/14 nm (2014–2015). Todos los chips avanzados de la década siguiente, incluidas las GPU de NVIDIA hasta Blackwell, usan FinFET.
## GAA: la compuerta lo rodea todo
Al seguir encogiendo, incluso la aleta pierde control. El siguiente paso es el transistor **GAA** (*gate-all-around*, compuerta que rodea todo): el canal se divide en **láminas horizontales apiladas** (nanohojas) y la compuerta las envuelve por **los cuatro lados**. Ventajas: mejor control, menos fugas y la posibilidad de ajustar el ancho de las láminas para cada tipo de circuito.
- **Samsung** fue la primera en producción, en 3 nm, en 2022 (lo llama MBCFET).
- **TSMC** lo usa en su nodo **N2**, en producción desde finales de 2025.
- **Intel** lo llama **RibbonFET** y lo introdujo en su nodo **18A** (2025).
Después vendrá el **CFET**: apilar un transistor tipo n encima de uno tipo p, para ahorrar aún más espacio.
## Alimentación trasera
En un chip tradicional, tanto las señales como la **energía** viajan por las capas de cobre que están **encima** de los transistores. Las pistas de energía ocupan espacio y, al ser largas y finas, pierden voltaje (caída de tensión). La **alimentación trasera** (*backside power delivery*) lleva la energía por **debajo** de los transistores, desde la parte trasera de la oblea (que se adelgaza), dejando las capas de arriba solo para señales. Resultado: menos pérdidas, más densidad y mejor rendimiento.
- **Intel** lo introdujo con **PowerVia** en su nodo 18A (2025).
- **TSMC** lo planea en su nodo **A16** (2026), con el nombre «Super Power Rail».
## Por qué importa para las GPU
Las GPU consumen cientos de amperes (lección 5.1). Cualquier pérdida de voltaje en el camino obliga a subir el voltaje de entrada, y eso aumenta el consumo con el cuadrado (lección 9.1). Transistores con menos fugas y una alimentación más directa significan GPU más eficientes. Por eso las próximas generaciones de GPU para centros de datos seguirán de cerca la adopción de GAA y de alimentación trasera.
! FinFET y GAA | El FinFET levanta el canal como una aleta envuelta por la compuerta en tres lados (desde 2011). El GAA divide el canal en nanohojas apiladas rodeadas por la compuerta en los cuatro lados (Samsung 2022, TSMC N2 y Intel 18A en 2025). La alimentación trasera lleva la energía por debajo de los transistores.
@ El chip EX104 de la «RTX Ejemplo», en un nodo de clase 4 nm, usa transistores FinFET. Su sucesor, dentro de unos años, probablemente use GAA y alimentación trasera.
# El FinFET de Intel | En mayo de 2011, Intel anunció su transistor «Tri-Gate» de 22 nm, el primer transistor 3D en producción en volumen, y lo usó en los procesadores Ivy Bridge lanzados en 2012. Intel indicó hasta un 37 % más de rendimiento a bajo voltaje o un 50 % menos de consumo frente a sus transistores planos de 32 nm. | Comunicado de Intel, 4 de mayo de 2011.
% Evolución del transistor | 2025 | Comunicados de Intel, TSMC y Samsung
| Tipo | Control de la compuerta | Primero en producción |
| Plano | 1 lado | Décadas anteriores a 2011 |
| FinFET | 3 lados | Intel 22 nm (2011) |
| GAA (nanohojas) | 4 lados | Samsung 3 nm (2022) |
| CFET (apilado n sobre p) | 4 lados, dos transistores apilados | En investigación |
~ «Los transistores siguen siendo planos.» Desde 2011 los avanzados son 3D (FinFET) y ahora GAA.
~ «La energía y las señales siempre viajan por arriba.» La alimentación trasera las separa.
~ «GAA es solo un cambio de nombre.» Cambia la forma del transistor y su control sobre el canal.
* Dibuja un transistor plano, un FinFET y un GAA visto de frente y marca dónde está la compuerta en cada uno. ¿Cuántos lados del canal toca la compuerta en cada caso? | Plano: compuerta encima, toca 1 lado. FinFET: compuerta en forma de U invertida sobre la aleta, toca 3 lados. GAA: varias láminas horizontales apiladas, cada una rodeada por la compuerta, toca 4 lados.
Q: ¿Por qué se abandonó el transistor plano en los nodos avanzados? | Porque era caro | *Porque la compuerta perdía control del canal y aumentaban las fugas | Porque era muy grande | Porque no se podía dopar | Hacia 22–28 nm llegó a su límite.
Q: ¿Cuántos lados del canal rodea la compuerta en un transistor GAA? | 1 | 2 | 3 | *4 | Por eso se llama gate-all-around.
VF: Intel fue la primera en producir transistores FinFET en volumen, en 2011. | V | Los llamó Tri-Gate.
Q: ¿Qué hace la alimentación trasera? | Enfría el chip por detrás | *Lleva la energía por debajo de los transistores y deja las capas de arriba para señales | Agrega memoria | Cambia el color de la oblea | Reduce pérdidas y aumenta la densidad.
Q: ¿Qué empresa fue la primera en producir transistores GAA, en 3 nm? | Intel | TSMC | *Samsung | SMIC | En 2022, con su tecnología MBCFET.
= El transistor plano perdía control y tenía fugas en nodos pequeños.
= El FinFET (2011) envuelve una aleta por tres lados.
= El GAA rodea nanohojas por los cuatro lados (2022–2025).
= La alimentación trasera separa energía y señales.
= Son claves para GPU más eficientes.
& FinFET, GAA, nanohoja, RibbonFET, alimentación trasera, PowerVia, CFET, fugas
`]
  ],
  extra: ``
});
