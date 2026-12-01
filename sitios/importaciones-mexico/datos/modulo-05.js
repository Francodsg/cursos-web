// Módulo 5. Clasificación arancelaria.
C("5.1", `
@sit Marisol encontró dos fracciones posibles para sus licuadoras: una con arancel de 15 % y otra con 20 %. Un conocido le dice: «Pon la de 15 %, nadie se fija». Su agente aduanal le responde: «La fracción no se elige, se determina».
@obj
- Explicar qué es la clasificación arancelaria y por qué es el primer paso técnico.
- Enumerar todo lo que depende de la fracción arancelaria.
- Comprender por qué la clasificación no es una elección libre.
@exp
## Qué es clasificar
Clasificar es asignar a una mercancía **una sola** fracción arancelaria de la tarifa (y su NICO), aplicando las reglas de interpretación. Toda mercancía tiene una clasificación correcta, aunque a veces cueste encontrarla. No es una decisión comercial: es una determinación técnica y legal.

## Qué depende de la fracción
| Depende de la fracción | Por qué importa |
|---|---|
| **Arancel (IGI)** | La tasa general o preferencial se lee en la fracción |
| **Arancel 2026 para países sin tratado** | El decreto de diciembre de 2025 subió fracciones concretas |
| **IEPS** | Algunas fracciones causan IEPS |
| **Regulaciones no arancelarias** | Permisos, avisos, cupos |
| **NOM en el punto de entrada** | El Anexo 2.4.1 se organiza por fracción |
| **Padrón sectorial** | El Anexo 10 se organiza por fracción |
| **Cuotas compensatorias y precios estimados** | Se fijan por fracción y país |
| **Regla de origen** | Cada tratado fija reglas específicas por clasificación |
| **Estadística y control** | El NICO identifica la mercancía con detalle |
Por eso, si la fracción está mal, casi todo lo demás también: pagas de menos (y te multan) o de más, omites una NOM o un permiso, o pides una preferencia que no corresponde.

## Quién clasifica
El agente aduanal clasifica y, desde 2026, responde por la clasificación y el NICO, pero el importador también es responsable y es quien mejor conoce su producto. La mejor clasificación sale de un trabajo conjunto: tú das la información técnica completa; el agente aplica las reglas.

## Qué información necesita la clasificación
- **Qué es** y **para qué sirve** (función principal).
- **De qué está hecho** (materiales y proporciones).
- **Cómo funciona** (eléctrico, mecánico, manual).
- **Presentación** (a granel, en juego o surtido, para venta al por menor).
- **Características técnicas** (potencia, capacidad, dimensiones).
- Fotografías, catálogo y ficha técnica.
> La fracción no se escoge por conveniencia: se determina con reglas. Elegirla por el arancel más bajo es declarar un dato falso.
@legal
LIGIE, art. 2 (Reglas Generales y Reglas Complementarias). Ley Aduanera, arts. 36-A, 47, 54 y 176 a 178 (infracciones por clasificación incorrecta).
@verif aranceles2026 anexoNom sectores
@ej
**Las dos fracciones de Marisol.**
1. Las dos opciones aparecen en la misma subpartida, pero se distinguen por una característica técnica (por ejemplo, capacidad o tipo de uso).
2. Marisol envía al agente la ficha técnica: licuadora de uso doméstico, 600 W, vaso de vidrio de 1.5 litros.
3. El agente lee los textos de las fracciones y las notas: solo una describe exactamente el producto.
4. Esa es la fracción correcta, aunque tenga el arancel más alto. Usar la otra sería un dato inexacto con multa y diferencias de impuestos.
@prac
Prepara una ficha técnica de una página para cada producto: descripción, función, materiales, especificaciones, fotografías y modelo. Es el documento que más acelera la clasificación.
@err
- Elegir la fracción con el arancel más bajo.
- Clasificar con la descripción comercial del proveedor («gadget», «accesorio»).
- Copiar la fracción que usa un competidor sin revisar si el producto es idéntico.
- Olvidar el NICO.
@act
Escribe todo lo que depende de la fracción arancelaria de tu producto (o de una licuadora) y marca cuál te preocupa más y por qué.
@sol
Arancel, arancel 2026, IEPS, regulaciones, NOM, padrón sectorial, cuotas compensatorias, regla de origen y NICO. Para una licuadora, suelen preocupar más el arancel (si viene de China) y la NOM de seguridad eléctrica.
@quiz
? ¿Qué es clasificar una mercancía?
* Asignarle una sola fracción y su NICO aplicando reglas de interpretación
- Escoger la fracción con el arancel más bajo
- Ponerle un precio
> La clasificación es técnica y legal, no comercial.
?v De la fracción dependen el arancel, las NOM, los permisos y el padrón sectorial.
> Casi toda la operación depende de la fracción.
? ¿Quién conoce mejor las características técnicas del producto?
* El importador
- La naviera
- El banco
> El importador debe dar la información técnica al agente.
?f Si el agente aduanal clasifica mal, el importador nunca responde.
> Ambos tienen responsabilidad.
? ¿Qué documento acelera más la clasificación?
- La lista de empaque
* La ficha técnica del producto
- El conocimiento de embarque
> Describe función, materiales y especificaciones.
@res
- Clasificar es determinar la única fracción correcta con reglas.
- De la fracción dependen arancel, IEPS, NOM, permisos, padrón sectorial, cuotas y origen.
- El agente clasifica y responde, pero el importador también.
- La ficha técnica es la base de una buena clasificación.
- Elegir por el arancel más bajo es declarar un dato falso.
@glos clasificación arancelaria; fracción arancelaria; NICO; ficha técnica
`);

C("5.2", `
@sit Sofía abre la tarifa y ve «Sección VI», «Capítulo 33», «partida 33.04». Parece un libro enorme. Aprenderá a moverse en él como en un índice.
@obj
- Describir la estructura del Sistema Armonizado: secciones, capítulos, partidas y subpartidas.
- Entender la lógica de su orden: de lo natural a lo elaborado.
- Saber qué organismo lo mantiene y cada cuánto se enmienda.
@exp
## Qué es el Sistema Armonizado
El **Sistema Armonizado de Designación y Codificación de Mercancías (SA)** es una nomenclatura internacional que mantiene la **Organización Mundial de Aduanas (OMA)**. La usan más de 200 países y economías, de modo que los primeros **6 dígitos** de una mercancía son iguales en México, en China o en Alemania. Cada país agrega dígitos propios.

## Estructura
| Nivel | Cantidad aproximada | Ejemplo |
|---|---|---|
| Secciones | 21 | VI: productos de las industrias químicas |
| Capítulos | 97 (el 77 está reservado) | 33: aceites esenciales, perfumería, preparaciones de tocador |
| Partidas (4 dígitos) | Alrededor de 1,200 | 33.04: preparaciones de belleza, de maquillaje y para el cuidado de la piel |
| Subpartidas (6 dígitos) | Alrededor de 5,600 | 3304.99: las demás |

## La lógica del orden
En general, el SA va de lo **natural** a lo **elaborado** y agrupa por **materia** y luego por **función**:
| Secciones | Contenido |
|---|---|
| I a IV | Animales, vegetales, grasas, alimentos y bebidas, tabaco |
| V a VII | Minerales, químicos, plásticos y caucho |
| VIII a XIV | Pieles, madera, papel, textiles, calzado, piedra, vidrio, metales preciosos |
| XV | Metales comunes y sus manufacturas |
| XVI | Máquinas y aparatos, material eléctrico |
| XVII | Material de transporte |
| XVIII a XXI | Instrumentos, armas, mercancías diversas (muebles, juguetes), objetos de arte |

## Notas
Al inicio de las secciones y capítulos hay **notas legales** que dicen qué incluye y qué excluye cada uno. Son parte de la tarifa y tienen tanta fuerza como los textos de las partidas. Muchas clasificaciones se resuelven con una nota.

## Enmiendas
La OMA actualiza el SA aproximadamente cada cinco años. La versión vigente es la de **2022** (séptima enmienda); la siguiente está prevista para **2028**. Cada enmienda obliga a México a modificar la tarifa y puede cambiar fracciones que ya usabas.
> Primero ubica la sección por la materia o la función; luego el capítulo; luego la partida. Y siempre lee las notas.
@legal
Convenio Internacional del Sistema Armonizado (OMA). LIGIE (DOF 07/06/2022), que incorpora la séptima enmienda. Notas legales de sección y capítulo de la tarifa.
@ej
**Sofía ubica su crema facial.**
1. Es un producto químico de tocador → Sección VI.
2. Capítulo 33: aceites esenciales, perfumería, cosmética.
3. Partida 33.04: preparaciones de belleza y para el cuidado de la piel.
4. Subpartida: entre «para los labios», «para los ojos», «para manicura», «polvos» y «las demás» → 3304.99.
5. Después, el agente determina la fracción y el NICO mexicanos.
@prac
Lee las notas legales del capítulo de tu producto completas al menos una vez. Te ahorran errores con excepciones que no imaginas.
@err
- Saltarse las notas legales.
- Pensar que los títulos de sección o capítulo deciden la clasificación (solo orientan).
- Usar códigos de 6 dígitos de otro país como si fueran fracciones mexicanas.
@act
Indica la sección probable: (a) carne de res; (b) tornillos de acero; (c) un taladro eléctrico; (d) una bicicleta; (e) un juguete de plástico.
@sol
(a) I. (b) XV. (c) XVI. (d) XVII. (e) XX (mercancías diversas, capítulo 95).
@quiz
? ¿Qué organismo mantiene el Sistema Armonizado?
* La Organización Mundial de Aduanas
- La ANAM
- El Banco de México
> La OMA administra el Convenio del Sistema Armonizado.
? ¿Cuántos dígitos del código son iguales internacionalmente?
- 2
* 6
- 10
> Los primeros 6 dígitos (subpartida) son internacionales.
?v Las notas legales de sección y capítulo forman parte de la tarifa.
> Tienen fuerza legal y deciden muchas clasificaciones.
? ¿Qué versión del Sistema Armonizado está vigente?
- 1988
* 2022
- 2010
> La siguiente enmienda está prevista para 2028.
?f Los títulos de las secciones bastan para clasificar.
> Los títulos solo orientan; mandan los textos de partidas y notas.
@res
- El SA es una nomenclatura internacional de la OMA.
- Tiene 21 secciones, 97 capítulos, unas 1,200 partidas y unas 5,600 subpartidas.
- Va de lo natural a lo elaborado, por materia y por función.
- Las notas legales son obligatorias.
- La versión vigente es la de 2022; la siguiente, 2028.
@glos Sistema Armonizado; Organización Mundial de Aduanas; notas legales; sección; capítulo
`);

C("5.3", `
@sit El pedimento de Ramiro dice «8708.30.99» y en otra columna «NICO 99». Ramiro pregunta: «¿No es lo mismo dos veces?».
@obj
- Distinguir los niveles internacionales y nacionales del código.
- Explicar qué es el NICO, para qué sirve y cómo se declara.
- Leer correctamente una fracción en el pedimento.
@exp
## Del código internacional al mexicano
| Dígitos | Nivel | Quién lo define |
|---|---|---|
| 1-2 | Capítulo | OMA (internacional) |
| 3-4 | Partida | OMA |
| 5-6 | Subpartida | OMA |
| 7-8 | Fracción arancelaria | México |
| 9-10 | NICO | México |
La **fracción** (8 dígitos) es la que lleva el arancel y las regulaciones. El **NICO** (2 dígitos más) es el **número de identificación comercial**: subdivide la fracción con fines estadísticos y de control. Desde finales de 2020 se declara en el pedimento junto con la fracción.

## Cómo se escribe
- La fracción se escribe con puntos: **8708.30.99**.
- El NICO se declara en un campo propio del pedimento: **99** (u otro).
- En SNICE se muestran juntos: fracción y cada NICO con su descripción.

## Por qué importa el NICO
- Un mismo arancel puede tener varios NICO con descripciones distintas.
- La autoridad usa el NICO para analizar riesgos y estadísticas.
- Algunas medidas pueden distinguir por NICO.
- Desde la reforma de 2026, el agente aduanal responde expresamente por el NICO declarado.

## Fracciones «las demás»
Muchas fracciones terminan en **.99** y se describen como «las demás». Se usan solo si la mercancía no está en una fracción más específica de la misma subpartida. Si tu mercancía cae en «las demás», revisa con cuidado que no exista una descripción más precisa.
> Fracción = arancel y regulaciones. NICO = identificación comercial y estadística. Ambos son obligatorios.
@legal
LIGIE, art. 1 (tarifa) y art. 2 (reglas complementarias, que incluyen el NICO). Anexo 22 de las RGCE (campo del NICO en el pedimento).
@diag D6
@ej
**Ramiro lee su pedimento (ejemplo didáctico).** 8708.30.99 NICO 99:
1. 87: vehículos automóviles y sus partes.
2. 87.08: partes y accesorios de vehículos de las partidas 87.01 a 87.05.
3. 8708.30: frenos y servofrenos, y sus partes.
4. .99 (fracción): «los demás», a nivel nacional.
5. NICO 99: identificación comercial dentro de esa fracción.
Ramiro confirma en SNICE que no hay una fracción o NICO más específico para balatas montadas.
@prac
Cuando tu agente te dé la fracción, pídele también el NICO y la descripción de ambos tal como aparecen en la tarifa. Guárdalos en tu ficha de producto.
@err
- Declarar la fracción sin NICO.
- Usar «las demás» sin descartar fracciones más específicas.
- Pensar que el NICO cambia el arancel siempre (normalmente no, pero se revisa).
@act
Divide el código 3304.99.99 NICO 00 en capítulo, partida, subpartida, fracción y NICO.
@sol
Capítulo 33; partida 33.04; subpartida 3304.99; fracción 3304.99.99; NICO 00.
@quiz
? ¿Cuántos dígitos tiene el NICO?
* 2
- 4
- 8
> Se agrega a la fracción de 8 dígitos.
? ¿Qué dígitos define México?
- Del 1 al 6
* Del 7 al 10 (fracción y NICO)
- Ninguno
> Los primeros 6 son internacionales.
?v Desde la reforma de 2026 el agente aduanal responde por el NICO declarado.
> El NICO es parte de su responsabilidad.
? ¿Cuándo se usa una fracción descrita como «las demás»?
- Siempre que sea más barata
* Solo si no existe una fracción más específica que describa la mercancía
- Nunca
> «Las demás» es residual.
?f El NICO es opcional en el pedimento.
> Es obligatorio declararlo.
@res
- Los primeros 6 dígitos son internacionales; la fracción y el NICO, mexicanos.
- La fracción lleva arancel y regulaciones.
- El NICO identifica la mercancía con fines estadísticos y de control.
- «Las demás» es residual.
- Ambos se declaran en el pedimento.
@glos NICO; subpartida; fracción arancelaria
`);

C("5.4", `
@sit Sofía importa un estuche con una crema, un sérum y una brocha de maquillaje, todo para venta al por menor. ¿Se clasifica cada cosa por separado o el estuche completo? Las Reglas Generales de Interpretación lo responden.
@obj
- Enunciar y aplicar las seis Reglas Generales de Interpretación (RGI).
- Resolver casos de artículos incompletos, mezclas, surtidos y estuches.
- Saber el orden en que se aplican.
@exp
## Las seis reglas
Las RGI forman parte de la tarifa (LIGIE, art. 2) y se aplican **en orden**: solo pasas a la siguiente si la anterior no resuelve.

### Regla 1: textos y notas
Los títulos de secciones y capítulos solo orientan. La clasificación se determina por los **textos de las partidas** y las **notas** de sección y capítulo. La gran mayoría de las mercancías se clasifica con esta regla.

### Regla 2: incompletos y mezclas
- **2a)** Un artículo **incompleto o sin terminar** se clasifica como el artículo completo si ya tiene sus **características esenciales**. También el artículo **desmontado o sin montar**. Ejemplo: una bicicleta sin el asiento sigue siendo bicicleta.
- **2b)** Una mención a una materia incluye esa materia **mezclada** con otras. Las mezclas se resuelven con la Regla 3.

### Regla 3: cuando caben dos partidas
- **3a)** Prevalece la partida **más específica** sobre la más genérica.
- **3b)** Mezclas, productos compuestos y **surtidos acondicionados para la venta al por menor** se clasifican según la materia o el artículo que les dé su **carácter esencial**.
- **3c)** Si no se puede con 3a ni 3b, la **última partida** por orden de numeración entre las que pueden aplicarse.

### Regla 4: analogía
Si nada de lo anterior funciona, la mercancía va en la partida de los artículos con los que tenga **mayor analogía**. Se usa muy poco.

### Regla 5: estuches y envases
- **5a)** Los **estuches y continentes especiales** (para cámaras, instrumentos, joyas) presentados con sus artículos y de uso normal con ellos se clasifican con el artículo.
- **5b)** Los **envases** presentados con su contenido se clasifican con él, salvo que sean reutilizables de forma clara.

### Regla 6: subpartidas
Para elegir **subpartida** se aplican las mismas reglas, comparando solo subpartidas del **mismo nivel** y con sus notas de subpartida. México aplica el mismo principio a fracciones y NICO mediante sus reglas complementarias.
> Regla 1 siempre primero. Pasa a la siguiente solo si la anterior no basta.
@legal
LIGIE, art. 2, fracción I (Reglas Generales) y fracción II (Reglas Complementarias).
@ej
**El estuche de Sofía.**
1. Regla 1: no hay una partida que describa «estuche de crema, sérum y brocha».
2. Regla 3b: es un **surtido acondicionado para la venta al por menor** (productos para una misma necesidad, empacados para venderse juntos sin reempacar).
3. Carácter esencial: lo dan las preparaciones de cuidado de la piel (crema y sérum), por valor y función.
4. El estuche se clasifica en la partida 33.04, como las preparaciones de belleza.
5. Si la brocha fuera el artículo de más valor o función, el análisis cambiaría: por eso hay que documentarlo.
@prac
Cuando uses las reglas 2, 3 o 5, escribe en una nota interna el razonamiento (qué regla y por qué). Si la autoridad cuestiona la clasificación, ese razonamiento te ayuda.
@err
- Ir directo a la Regla 3 sin agotar la Regla 1.
- Clasificar un surtido separando cada artículo sin analizar el carácter esencial.
- Clasificar un artículo incompleto como «parte» cuando ya tiene las características esenciales.
@act
¿Qué regla aplicarías? (a) Un automóvil sin llantas. (b) Una cámara presentada con su funda a la medida. (c) Un juego de herramientas manuales de distintas partidas empacado para venta al por menor. (d) Una mercancía que encaja en una partida específica y en otra genérica.
@sol
(a) Regla 2a. (b) Regla 5a. (c) Regla 3b (carácter esencial; existen además partidas específicas para juegos de herramientas, que se revisan primero con la Regla 1). (d) Regla 3a.
@quiz
? ¿Con qué se determina la clasificación según la Regla 1?
* Con los textos de las partidas y las notas de sección y capítulo
- Con los títulos de las secciones
- Con el precio
> Los títulos solo orientan.
? Un artículo incompleto con las características esenciales del completo se clasifica…
- Como desperdicio
* Como el artículo completo (Regla 2a)
- Siempre como parte
> La Regla 2a lo resuelve.
?v La Regla 3b clasifica los surtidos para venta al por menor por la materia o artículo que les da su carácter esencial.
> El carácter esencial decide.
?o Ordena las reglas según su aplicación
~ Regla 1: textos y notas
~ Regla 2: incompletos y mezclas
~ Regla 3: partida específica, carácter esencial o última partida
~ Regla 4: analogía
> Se aplican en orden; la 5 y la 6 tratan estuches y subpartidas.
?f Los estuches presentados con su artículo se clasifican siempre por separado.
> La Regla 5a los clasifica con el artículo cuando son de uso normal con él.
@res
- Las RGI se aplican en orden.
- Regla 1: textos de partidas y notas (resuelve la mayoría).
- Regla 2: incompletos, desmontados y mezclas.
- Regla 3: más específica, carácter esencial o última partida.
- Reglas 4, 5 y 6: analogía, estuches y envases, subpartidas.
@glos Reglas Generales de Interpretación; carácter esencial; surtido para venta al por menor; reglas complementarias
`);

C("5.5", `
@sit Ramiro duda entre dos partidas para un kit de reparación de frenos. Su agente le dice: «Vamos a ver qué dicen las notas explicativas». Ramiro no sabía que existían.
@obj
- Distinguir notas legales, notas nacionales y notas explicativas.
- Saber dónde consultarlas y qué valor tienen.
- Usarlas para resolver casos dudosos.
@exp
## Tres tipos de notas
| Tipo | Qué son | Fuerza |
|---|---|---|
| **Notas legales** de sección, capítulo y subpartida | Parte del texto de la tarifa (del Sistema Armonizado) | Obligatorias: definen inclusiones y exclusiones |
| **Notas nacionales** | Notas que México agrega a su tarifa | Obligatorias, forman parte de la tarifa mexicana |
| **Notas explicativas** | Comentarios detallados de la OMA sobre cada partida, con ejemplos | En México se publican en el DOF y son de aplicación obligatoria para interpretar partidas y subpartidas |

## Qué aportan las notas explicativas
- Describen el **alcance** de cada partida: qué productos incluye, con ejemplos.
- Indican **exclusiones** y a qué partida van los productos excluidos.
- Explican cómo aplicar las reglas en casos típicos (por ejemplo, qué se considera una «parte»).
Son como el «manual del usuario» de la tarifa.

## Otros apoyos
- **Opiniones y decisiones de clasificación de la OMA:** criterios internacionales en casos concretos.
- **Criterios de clasificación** que publica la autoridad mexicana.
- **Resoluciones** a consultas de clasificación (lección 5.8).
- **Dictámenes de laboratorio** de la aduana sobre composición de muestras.

## Cómo usarlas en un caso dudoso
1. Lee el texto de las partidas candidatas y sus notas legales.
2. Lee las notas explicativas de cada partida: ¿mencionan tu producto o uno parecido?
3. Revisa si alguna nota excluye tu producto de una de las partidas.
4. Si sigue la duda, aplica la Regla 3 y documenta el razonamiento.
5. Si el impacto es alto, considera una consulta formal.
> Las notas legales deciden; las explicativas aclaran cómo aplicarlas. Ambas pesan en una revisión.
@legal
LIGIE, art. 2 (reglas complementarias). Acuerdo por el que se dan a conocer las Notas Explicativas de la Tarifa (DOF, versión vigente). Convenio del Sistema Armonizado.
@ej
**El kit de Ramiro.**
1. El kit contiene balatas, resortes y un lubricante, empacados juntos para un modelo de freno.
2. Las notas explicativas de la partida 87.08 describen las partes de frenos y aclaran qué se considera parte de vehículos.
3. Las notas de la sección XVII excluyen ciertas partes de uso general (como algunos resortes sueltos), pero aquí se presentan como juego para una función específica.
4. Con la Regla 3b, el carácter esencial lo dan las balatas: el kit se clasifica en 8708.30.
5. El agente documenta el razonamiento citando las notas.
@prac
Cuando tu agente te diga «según las notas explicativas», pídele la cita exacta y guárdala en tu ficha de producto.
@err
- Ignorar una nota de exclusión.
- Pensar que las notas explicativas son opiniones sin valor.
- Usar notas explicativas de una versión anterior del SA.
@act
Explica con tus palabras la diferencia entre una nota legal y una nota explicativa.
@sol
La nota legal es parte del texto de la tarifa y define qué entra o no en una sección, capítulo o subpartida. La nota explicativa comenta el alcance de cada partida con ejemplos y criterios; en México se publica oficialmente y sirve para interpretar la tarifa.
@quiz
? ¿Qué son las notas legales?
* Parte del texto de la tarifa que define inclusiones y exclusiones
- Opiniones de blogs
- Notas del proveedor
> Son obligatorias.
? ¿Quién elabora las notas explicativas del Sistema Armonizado?
- La Profeco
* La Organización Mundial de Aduanas
- El agente aduanal
> México las publica oficialmente.
?v Una nota legal puede excluir un producto de una partida aunque su texto parezca incluirlo.
> Por eso siempre se leen las notas.
? ¿Qué apoyo técnico da la aduana sobre la composición de una muestra?
- Un permiso previo
* Un dictamen de laboratorio
- Un certificado de origen
> El laboratorio analiza la composición.
?f Las notas explicativas no tienen relevancia en una revisión de la autoridad.
> En México se publican oficialmente y se usan para interpretar.
@res
- Hay notas legales, notas nacionales y notas explicativas.
- Las notas legales y nacionales forman parte de la tarifa.
- Las notas explicativas aclaran el alcance de cada partida.
- También ayudan criterios, resoluciones y dictámenes.
- Documenta las citas que justifican tu clasificación.
@glos notas explicativas; notas legales; dictamen de laboratorio
`);

C("5.6", `
@sit Antes de su primer pedido, Marisol quiere practicar: clasificará seis productos típicos de importadores pequeños, paso a paso.
@obj
- Aplicar un método de clasificación de seis pasos.
- Resolver seis casos frecuentes hasta nivel de partida o subpartida.
- Reconocer cuándo hace falta información técnica adicional.
@exp
## Método de seis pasos
1. **Describe** el producto: qué es, para qué sirve, de qué está hecho, cómo funciona, cómo se presenta.
2. **Ubica** la sección y el capítulo probables por materia o función.
3. **Lee** las partidas del capítulo y sus **notas legales** (Regla 1).
4. **Revisa** las notas explicativas de las partidas candidatas.
5. **Aplica** las reglas 2, 3 y 5 si hay duda; luego la Regla 6 para subpartidas.
6. **Confirma** la fracción y el NICO en la tarifa vigente (SNICE) con tu agente aduanal y revisa sus regulaciones.

## Seis casos (clasificaciones didácticas)
| Producto | Razonamiento | Resultado probable |
|---|---|---|
| **Licuadora doméstica** | Aparato electromecánico con motor incorporado, de uso doméstico; partida específica para trituradoras y mezcladoras de alimentos | Partida 85.09, subpartida 8509.40 |
| **Playera de algodón tejida de punto** | Prenda de vestir; el capítulo depende de si es de punto (61) o no (62); las playeras («T-shirts») tienen partida propia | Capítulo 61, partida 61.09; subpartida por la materia (algodón) |
| **Muñeca de plástico** | Juguete; las notas del capítulo 95 delimitan qué es juguete | Partida 95.03 |
| **Crema humectante facial** | Preparación para el cuidado de la piel | Partida 33.04, subpartida 3304.99 |
| **Balatas montadas para auto** | Partes de frenos de vehículos; las notas de la sección XVII y del capítulo 87 delimitan las partes | Partida 87.08, subpartida 8708.30 |
| **Teléfono inteligente** | Aparato de telecomunicación; el SA 2022 tiene subpartida específica para teléfonos inteligentes | Partida 85.17, subpartida 8517.13 |

## Cuándo falta información
- **Ropa:** ¿de punto o tejido plano? ¿composición de fibras? ¿para hombre o mujer?
- **Electrónicos:** ¿funciones principales? ¿se conecta a redes?
- **Químicos y cosméticos:** ¿composición y uso?
- **Partes:** ¿para qué máquina o vehículo? ¿son de uso general?
Sin esos datos, ni el mejor agente puede clasificar bien.
!! Las clasificaciones de esta lección son ejemplos didácticos hasta partida o subpartida. La fracción de 8 dígitos y el NICO dependen de características concretas: confírmalos en la tarifa vigente.
> Describe bien, lee las notas, aplica las reglas en orden y confirma en la tarifa vigente.
@legal
LIGIE, art. 1 (tarifa) y art. 2 (reglas). Notas legales de las secciones XI, XVI, XVII y XX y de los capítulos 33, 61, 85, 87 y 95.
@ej
**Marisol clasifica una batidora de mano.**
1. Descripción: aparato eléctrico de uso doméstico, con motor incorporado, para batir alimentos.
2. Sección XVI, capítulo 85.
3. Partida 85.09: aparatos electromecánicos con motor eléctrico incorporado, de uso doméstico.
4. Subpartida 8509.40 (trituradoras y mezcladoras de alimentos), según su función.
5. Confirma con su agente la fracción, el NICO y la NOM de seguridad.
@herr C10
@prac
Usa el clasificador guiado C10 para practicar, pero recuerda que da resultados orientativos. La clasificación final se confirma con la tarifa y tu agente aduanal.
@err
- Clasificar ropa sin saber si es de punto.
- Clasificar un teléfono como «accesorio de computadora».
- Clasificar partes de uso general (tornillos, resortes) como partes de vehículos sin leer las notas.
@act
Con el método de seis pasos, clasifica hasta partida: (a) un cargador de celular; (b) una mochila de poliéster; (c) unos audífonos inalámbricos.
@sol
(a) Partida 85.04 (convertidores estáticos), en general. (b) Partida 42.02 (baúles, maletas, mochilas y continentes similares). (c) Partida 85.18 (auriculares y audífonos). Confirma subpartida, fracción y NICO en la tarifa.
@quiz
? ¿Qué partida corresponde a una licuadora de uso doméstico?
* 85.09
- 61.09
- 95.03
> Aparatos electromecánicos con motor de uso doméstico.
? ¿Qué dato es indispensable para clasificar una prenda de vestir?
- El color
* Si es de punto o de tejido plano, y su composición
- La talla
> El capítulo cambia entre 61 (punto) y 62 (no de punto).
?v En el Sistema Armonizado 2022 los teléfonos inteligentes tienen una subpartida específica.
> Subpartida 8517.13.
?o Ordena el método de clasificación
~ Describir el producto
~ Ubicar sección y capítulo
~ Leer partidas y notas legales
~ Aplicar las reglas siguientes si hay duda
~ Confirmar fracción y NICO en la tarifa vigente
> Así se reduce el riesgo de error.
?f Un resultado del clasificador guiado basta para declarar en el pedimento.
> Es orientativo; la fracción final se confirma en la tarifa.
@res
- Método: describir, ubicar, leer notas, revisar explicativas, aplicar reglas, confirmar.
- Licuadora 85.09; playera de punto 61.09; muñeca 95.03; crema 33.04; balatas 87.08; teléfono inteligente 85.17.
- Sin información técnica no hay buena clasificación.
- Las notas resuelven muchos casos.
- Confirma siempre fracción y NICO en la tarifa vigente.
@glos método de clasificación; partida; subpartida
`);

C("5.7", `
@sit Sofía tiene la subpartida 3304.99. Ahora necesita la fracción, el NICO, el arancel y saber qué regulaciones aplican. Va a SNICE.
@obj
- Consultar una fracción en la tarifa vigente.
- Leer el arancel general, los aranceles preferenciales y las regulaciones.
- Registrar la consulta como evidencia.
@exp
## Dónde consultar
La herramienta oficial más usada es **SNICE** (Sistema Nacional de Información de Comercio Exterior) de la Secretaría de Economía. También se puede consultar la tarifa publicada en el DOF y sus modificaciones. Algunas plataformas privadas ofrecen buscadores, pero siempre contrasta con la fuente oficial.

## Qué información muestra una fracción
| Dato | Para qué |
|---|---|
| **Descripción** de la fracción y de cada NICO | Confirmar que describe tu producto |
| **Unidad de medida de tarifa** | Se declara en el pedimento (piezas, kilos, litros, pares) |
| **Arancel general** de importación | El que pagas si no aplicas un tratado |
| **Aranceles preferenciales** por tratado y país | Lo que pagarías con prueba de origen válida |
| **Regulaciones y restricciones no arancelarias** | Permisos, avisos, cupos |
| **NOM** aplicables en el punto de entrada | Requisitos técnicos |
| **Cuotas compensatorias** | Por país de origen y empresa |
| **Otras medidas** | Padrón sectorial, precios estimados, IEPS |

## Paso a paso
1. Busca por la **subpartida** (por ejemplo, 3304.99) o por palabra clave.
2. Revisa todas las **fracciones** de la subpartida y elige la que describe tu producto.
3. Revisa los **NICO** y elige el adecuado.
4. Anota el **arancel general**, el **preferencial** del tratado que podrías usar y la **fecha** de la consulta.
5. Revisa las **regulaciones y NOM**.
6. Guarda una **captura o PDF** de la consulta.

## Ojo con los aranceles de 2026
Si tu mercancía viene de un país sin tratado (por ejemplo China, Corea del Sur, India, Taiwán, Tailandia o Indonesia), revisa si la fracción está entre las modificadas por el decreto de diciembre de 2025. La tasa puede ser muy distinta a la de años anteriores.
> Consulta, compara, anota y guarda. Una captura con fecha vale oro en una revisión.
@legal
LIGIE, art. 1 (tarifa). Decretos de modificación de la TIGIE publicados en el DOF. Acuerdos de la SE sobre regulaciones y NOM por fracción.
@verif aranceles2026 anexoNom
@ej
**La consulta de Sofía (ejemplo).**
1. En SNICE escribe 3304.99 y ve sus fracciones.
2. Elige la fracción de «las demás» preparaciones de belleza que corresponde a su crema y el NICO adecuado.
3. Anota: arancel general (el vigente), arancel preferencial con Corea: no aplica (México no tiene tratado con Corea del Sur).
4. Regulaciones: revisa requisitos sanitarios y de etiquetado.
5. Guarda el PDF con la fecha y lo comparte con su agente aduanal.
@prac
Lleva una «hoja maestra de productos» con fracción, NICO, arancel general, arancel preferencial, regulaciones, NOM y fecha de consulta. Actualízala cada vez que haya un decreto de aranceles.
@err
- Consultar una lista vieja o una plataforma privada sin contrastar.
- No revisar los NICO.
- Ignorar las cuotas compensatorias por país.
- No guardar evidencia.
@act
Elige un producto, consulta su fracción en SNICE y llena: fracción, NICO, unidad, arancel general, arancel preferencial de un tratado, regulaciones, NOM y fecha.
@sol
Depende del producto. Verifica que tengas los ocho datos y la fecha. Si no encontraste regulaciones, confirma con tu agente que efectivamente no haya NOM ni permisos.
@quiz
? ¿Qué sistema oficial muestra aranceles y regulaciones por fracción?
* SNICE
- El buzón tributario
- La Carta Porte
> SNICE es de la Secretaría de Economía.
? ¿Qué arancel pagas si no aplicas ningún tratado?
- El preferencial
* El general
- Ninguno
> El general aplica sin preferencia.
?v La unidad de medida de tarifa se declara en el pedimento.
> Por ejemplo, piezas, kilos o pares.
? ¿Qué conviene guardar después de consultar una fracción?
- Nada
* Una captura o PDF con la fecha
- Solo el número de fracción en la memoria
> Sirve como evidencia ante cambios posteriores.
?f México tiene un tratado de libre comercio con Corea del Sur.
> No hay tratado de libre comercio vigente con Corea del Sur.
@res
- SNICE muestra descripción, unidad, aranceles, regulaciones, NOM y cuotas por fracción.
- Elige fracción y NICO que describan tu producto.
- Anota arancel general y preferencial con fecha.
- Revisa los cambios de aranceles de 2026 para países sin tratado.
- Guarda evidencia de cada consulta.
@glos SNICE; arancel general; arancel preferencial; unidad de medida de tarifa
`);

C("5.8", `
@sit Ramiro va a importar un aparato nuevo para diagnosticar motores y nadie está seguro de su fracción: dos agentes le dan respuestas distintas. Como piensa importar muchos, quiere certeza.
@obj
- Conocer la consulta de clasificación arancelaria ante la autoridad.
- Saber qué información presentar y qué efectos tiene la resolución.
- Decidir cuándo vale la pena hacerla.
@exp
## La consulta de clasificación
La Ley Aduanera permite a los importadores (y a otras personas con interés) **consultar a la autoridad** la clasificación arancelaria de una mercancía antes de importarla (art. 47). La autoridad emite una **resolución** que le da certeza al solicitante sobre la clasificación de esa mercancía.

## Qué presentar
- Descripción detallada, función, materiales, proceso de fabricación.
- Ficha técnica, catálogos, fotografías, planos o diagramas.
- **Muestras**, si se requieren, para análisis de laboratorio.
- La clasificación que tú propones y tu razonamiento (reglas, notas).
- El trámite se presenta conforme a la ficha vigente del Anexo 1-A y en el medio que señalan las reglas.

## Efectos
- La resolución se aplica a la mercancía consultada y a quien la solicitó.
- Mientras la autoridad resuelve, las reglas prevén la posibilidad de importar declarando la clasificación propuesta, con las condiciones que establezcan (por ejemplo, pagando conforme a la tasa más alta en disputa o garantizando). Revisa las condiciones vigentes.
- Si después cambia el producto o la tarifa, la resolución puede dejar de servir.

## Cuándo conviene
| Conviene | Probablemente no hace falta |
|---|---|
| Producto nuevo o tecnológico sin fracción evidente | Producto común con fracción clara |
| Diferencia de arancel importante entre las fracciones posibles | Fracciones posibles con el mismo arancel y regulaciones |
| Importaciones frecuentes o de alto valor | Una importación única de bajo valor |
| Regulaciones distintas según la fracción | Sin regulaciones en juego |
!! Los plazos de respuesta, requisitos y formas de presentación están en la Ley Aduanera, las RGCE y el Anexo 1-A vigentes.
> Una consulta formal cuesta tiempo, pero puede ahorrarte años de riesgo en un producto que importarás muchas veces.
@legal
Ley Aduanera, arts. 47 y 48 (consultas y resoluciones de clasificación). Código Fiscal de la Federación, art. 34 (consultas). RGCE 2026 y Anexo 1-A (fichas de trámite).
@ej
**La decisión de Ramiro.**
1. Las fracciones candidatas tienen aranceles distintos y una de ellas exige una NOM.
2. Planea importar 500 equipos al año.
3. Prepara la ficha técnica, el manual, fotos y su propuesta razonada.
4. Presenta la consulta y, mientras se resuelve, importa con la clasificación más conservadora para no arriesgar.
5. Con la resolución, ajusta su hoja maestra de productos.
@prac
Si dudas entre dos fracciones, declara la más conservadora mientras confirmas. Pagar de más se puede recuperar con trámites; pagar de menos genera multas.
@err
- Esperar a que la aduana «descubra» la clasificación en un reconocimiento.
- Presentar una consulta con información incompleta.
- Usar una resolución de otra empresa para tu producto.
@act
Decide si harías consulta formal: (a) camisetas de algodón comunes; (b) un dispositivo nuevo que combina bocina, lámpara y cargador; (c) una sola importación de muestras.
@sol
(a) No: la clasificación es clara. (b) Probablemente sí: función compuesta y posible diferencia de arancel y NOM. (c) No: bajo valor y una sola operación.
@quiz
? ¿Qué artículo de la Ley Aduanera prevé la consulta de clasificación?
* Artículo 47
- Artículo 10
- Artículo 176
> El art. 47 regula la consulta antes de importar.
?v La resolución de clasificación aplica a la mercancía consultada y a quien la solicitó.
> No se extiende automáticamente a otros.
? ¿Cuándo conviene más una consulta formal?
- Para una muestra única de bajo valor
* Para un producto nuevo, con diferencias de arancel o regulación y operaciones frecuentes
- Para cualquier producto común
> El costo-beneficio es mejor en esos casos.
? Mientras confirmas entre dos fracciones, es más prudente declarar…
* La más conservadora
- La más barata
- Ninguna
> Pagar de menos genera multas.
?f Puedes usar la resolución de clasificación de otra empresa para tu producto.
> La resolución es para el solicitante y la mercancía consultada.
@res
- Se puede consultar la clasificación a la autoridad (art. 47).
- Se presenta con información técnica completa y, a veces, muestras.
- La resolución da certeza a quien la solicita.
- Conviene en productos nuevos, de alto valor o frecuentes.
- Mientras tanto, declara la clasificación más conservadora.
@glos consulta de clasificación; resolución de clasificación
`);

C("5.9", `
@sit Un año después de varias importaciones, la autoridad revisa a Marisol y determina que unas ollas eléctricas se clasificaron en una fracción incorrecta con menor arancel. Le calculan diferencias, actualizaciones, recargos y multa.
@obj
- Identificar las consecuencias de una clasificación incorrecta.
- Distinguir los errores que generan omisión de contribuciones de los que omiten regulaciones.
- Conocer las medidas para corregir y prevenir.
@exp
## Qué puede pasar
| Consecuencia | Cuándo |
|---|---|
| **Diferencias de contribuciones** (IGI, IVA, DTA, IEPS) | Si la fracción correcta tiene mayor tasa |
| **Actualización y recargos** | Por el tiempo transcurrido desde que debiste pagar |
| **Multa por omisión de contribuciones** | Un porcentaje de lo omitido (Ley Aduanera, arts. 176 y 178) |
| **Multa por datos inexactos** | Aunque no haya omisión, por declarar una fracción o NICO incorrectos (arts. 184 y 185) |
| **Incumplimiento de regulaciones** | Si la fracción correcta exigía NOM, permiso o padrón sectorial que no tenías; puede haber embargo de mercancía |
| **Pérdida de preferencias** | Si la regla de origen se analizó con una fracción equivocada |
| **Suspensión del padrón** | En casos graves o reiterados |
| **Responsabilidad del agente aduanal** | Desde 2026 responde por clasificación y NICO |

## Cuándo se detecta
- En el **reconocimiento aduanero** (semáforo rojo).
- En una **revisión posterior**: de gabinete o visita domiciliaria, incluso años después.
- Por cruces de información (por ejemplo, el mismo producto declarado distinto por otros importadores).

## Cómo corregir
- **Antes de que la autoridad actúe:** se puede **rectificar** el pedimento (lección 11.9) y pagar las diferencias con sus accesorios. La autocorrección espontánea suele reducir las consecuencias.
- **Si la autoridad ya actuó:** se atiende el procedimiento, se aportan pruebas técnicas o se paga; existen medios de defensa y la opción de acuerdos conclusivos ante PRODECON (lección 24.5).

## Prevención
- Ficha técnica completa por producto.
- Clasificación documentada (reglas, notas) y revisada por el agente.
- Revisión anual de la hoja maestra cuando cambia la tarifa.
- Consulta formal en casos dudosos importantes.
> Un error de clasificación no solo cuesta la diferencia de impuestos: suma actualizaciones, recargos, multas y, a veces, la mercancía.
@legal
Ley Aduanera, arts. 54, 89 (rectificación), 176, 178, 184 y 185. Código Fiscal de la Federación, arts. 17-A y 21 (actualización y recargos) y 73 (cumplimiento espontáneo).
@ej
**La revisión de Marisol (cifras estimadas).** Importó ollas por un valor en aduana total de $500,000 declarando un IGI de 10 % cuando correspondía 15 %.
1. IGI omitido: 5 % × $500,000 = $25,000.
2. IVA omitido por la base mayor: 16 % × $25,000 = $4,000.
3. Total omitido: $29,000, más actualización y recargos.
4. Multa por omisión: un porcentaje alto de lo omitido (consulta el art. 178 vigente); si fuera, por ejemplo, 130 %, serían $37,700.
5. Total aproximado: más de $66,700 por un error de clasificación.
@verif iva
@prac
Si descubres tú mismo un error de clasificación, habla de inmediato con tu agente aduanal y tu contador para evaluar la rectificación y el pago espontáneo.
@err
- Esperar a que la autoridad lo detecte.
- Corregir solo los pedimentos futuros y no los pasados.
- No revisar si la fracción correcta exigía una NOM o un permiso.
@act
Calcula el IGI y el IVA omitidos si se clasificó con 5 % una mercancía que pagaba 20 %, con valor en aduana de $300,000.
@sol
IGI omitido: 15 % × $300,000 = $45,000. IVA omitido: 16 % × $45,000 = $7,200. Total omitido: $52,200, más accesorios y multa.
@quiz
? ¿Qué puede generar una clasificación incorrecta que reduce el arancel?
* Diferencias de contribuciones, actualización, recargos y multa
- Un descuento
- Nada si ya se liberó la mercancía
> La autoridad puede revisar años después.
?n Valor en aduana $300,000; se declaró IGI de 5 % y correspondía 20 %. ¿Cuánto IGI se omitió? | 45000 | 0.5 | MXN
> 15 % de 300,000 = 45,000.
?v Una clasificación incorrecta puede hacer que no se cumpla una NOM o un permiso exigido por la fracción correcta.
> Las regulaciones dependen de la fracción.
? ¿Qué conviene hacer si descubres tú mismo el error?
- Esperar
* Evaluar con tu agente y contador la rectificación y el pago espontáneo
- Destruir los documentos
> La autocorrección espontánea suele reducir las consecuencias.
?f Una vez liberada la mercancía, la autoridad ya no puede revisar la clasificación.
> Puede hacerlo en revisiones posteriores.
@res
- Una mala clasificación genera diferencias, actualización, recargos y multas.
- También puede implicar regulaciones incumplidas y pérdida de preferencias.
- Se detecta en el reconocimiento o en revisiones posteriores.
- Se corrige con rectificación y pago espontáneo, o se atiende el procedimiento.
- La prevención es la ficha técnica y la clasificación documentada.
@glos datos inexactos; actualización y recargos; omisión de contribuciones; cumplimiento espontáneo
`);

Q("M5", `
? ¿Qué regla se aplica primero para clasificar?
* La Regla 1: textos de partidas y notas
- La Regla 3c
- La Regla 4
> Las reglas se aplican en orden.
?v La fracción arancelaria determina, entre otras cosas, qué NOM se exigen al importar.
> El Anexo 2.4.1 se organiza por fracción.
? Una camiseta de algodón tejida de punto suele clasificarse en el capítulo…
- 62
* 61
- 85
> El capítulo 61 es de prendas de punto.
? ¿Qué es una fracción descrita como «las demás»?
* Una fracción residual para lo no descrito en fracciones más específicas
- La fracción más barata
- Una fracción de exportación
> Se usa solo si no hay una más específica.
?f Para clasificar basta la descripción comercial del proveedor.
> Se necesita información técnica completa.
`);
