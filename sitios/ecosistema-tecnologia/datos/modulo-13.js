registrarModulo({
  id: 13, nivel: 3, quizMin: 25,
  titulo: "Cadena de suministro global",
  desc: "Una tarjeta gráfica es el resultado de una cadena que cruza el planeta. Aquí vemos quién hace qué y dónde, de qué materias primas depende, cuánto tarda el viaje, por qué hubo escasez de chips entre 2020 y 2023, por qué la IA provocó otra escasez y cómo funcionan los ciclos de la industria.",
  objetivos: ["Trazar el mapa mundial de la cadena de semiconductores.", "Identificar materias primas críticas y su concentración geográfica.", "Estimar los tiempos de la cadena, de la oblea a la tienda.", "Explicar las causas de la escasez de 2020–2023 y la de la IA.", "Describir los ciclos de inventario de la industria."],
  actividad: { min: 45, titulo: "Mapa «Sigue el viaje de la RTX Ejemplo»", herramienta: "cadena",
    texto: "Recorre las 10 etapas de la herramienta «Mapa de la cadena de suministro». Para cada una anota el país, las empresas y el tiempo. Después contesta: ¿cuántos países participaron?, ¿cuánto tardó el viaje desde que se empezó a fabricar?, ¿en qué etapa un problema afectaría más?",
    pasos: ["Recorre y anota las 10 etapas.", "Cuenta los países distintos.", "Suma el tiempo acumulado.", "Elige la etapa más crítica y explica por qué."],
    solucion: "Participan al menos 10 países o regiones: EE. UU., Alemania, Noruega, China, Japón, Países Bajos, Taiwán, Corea del Sur, Vietnam, Malasia y el país de venta (por ejemplo, México o España). Desde que se empieza a fabricar, el viaje tarda unas 36 semanas (unos 8 meses), sin contar los años de diseño. Etapas críticas: la fabricación en Taiwán (no hay sustituto rápido para TSMC), las máquinas EUV (solo ASML) y la memoria (solo tres proveedores). Una buena respuesta justifica con la concentración y el tiempo que tomaría reemplazar esa etapa." },
  lecciones: [
["13.1", "El mapa mundial: quién hace qué y en qué país", 50, true, `
? Si pudieras ponerle una bandera a cada etapa de un chip, ¿cuántas banderas tendría?
> Describir qué aporta cada región a la cadena de semiconductores.
> Explicar por qué la cadena está tan especializada y concentrada.
> Identificar los principales puntos de concentración y riesgo.
## Especialización extrema
La industria de semiconductores es quizá la más **especializada** del mundo: cada etapa la dominan unas pocas empresas en unos pocos países, porque cada una exige inversiones gigantes y décadas de conocimiento. Un estudio de la SIA y BCG (2021) encontró que en la cadena hay **más de 50 puntos** donde una sola región tiene más del 65 % del mercado mundial.
[[cadena]]
## Qué hace cada región
- **Estados Unidos:** domina el **diseño** de chips (NVIDIA, AMD, Apple, Qualcomm, Broadcom, Intel), las **herramientas de diseño** (Synopsys, Cadence) y buena parte de las **máquinas** (Applied Materials, Lam Research, KLA). Tiene menos peso en fabricación avanzada, aunque lo está recuperando con fábricas de TSMC, Samsung e Intel.
- **Taiwán:** **fabricación** de chips lógicos avanzados (TSMC, más del 90 % de lo más avanzado), **encapsulado** (ASE) y diseño (MediaTek). Es el punto más concentrado de toda la cadena.
- **Corea del Sur:** **memoria** (Samsung, SK hynix) y fabricación (Samsung Foundry).
- **Japón:** **materiales** (obleas, fotorresinas, químicos y gases), **máquinas** (Tokyo Electron, Screen, Advantest, Lasertec) y algunos chips.
- **Países Bajos:** **litografía** (ASML). Alemania aporta **óptica** (Zeiss), láseres (Trumpf) y químicos.
- **China:** **ensamblaje** de productos electrónicos, encapsulado y prueba, chips de **nodos maduros** (SMIC, Hua Hong), y **materias primas** como galio, germanio y tierras raras. Es también el mayor **mercado** consumidor de chips.
- **Sudeste asiático** (Malasia, Vietnam, Filipinas, Tailandia, Singapur): **encapsulado y prueba**, y cada vez más ensamblaje.
- **Europa:** además de ASML y Zeiss, fabricantes de chips para autos e industria (Infineon, NXP, STMicroelectronics).
- **India, México y otros:** ingeniería de diseño, ensamblaje y nuevas plantas de encapsulado.
## Por qué se concentró
- **Economías de escala:** las fábricas y las máquinas son tan caras que solo vale la pena tener unas pocas muy grandes.
- **Conocimiento acumulado:** cada etapa necesita miles de expertos y décadas de práctica.
- **Políticas de gobiernos:** Taiwán, Corea, Japón y China impulsaron sus industrias con subsidios y planes de largo plazo.
- **Costos:** el ensamblaje se fue donde la mano de obra era más barata.
## El precio de la eficiencia
Esta especialización hizo los chips **baratos y avanzados**, pero también **frágiles**: un terremoto en Taiwán, un incendio en Japón, una sequía, una pandemia o un conflicto pueden frenar la producción mundial. Por eso, desde 2020, los gobiernos intentan **diversificar** la cadena (lecciones 14.3 y 14.4), aunque eso cuesta más.
! Cadena de suministro de semiconductores | Red mundial de etapas especializadas: diseño y herramientas (EE. UU.), máquinas (EE. UU., Países Bajos, Japón), materiales (Japón), fabricación (Taiwán, Corea del Sur), memoria (Corea del Sur, EE. UU.), encapsulado y ensamblaje (Asia). Es eficiente pero muy concentrada y frágil.
@ El viaje de la «RTX Ejemplo» cruza al menos diez países: diseño en EE. UU., cuarzo de EE. UU., obleas de Japón, máquinas de los Países Bajos, fabricación en Taiwán, memoria de Corea del Sur, ensamblaje en Vietnam y venta en México o España.
# Más de 50 puntos de concentración | El informe de la SIA y BCG de abril de 2021 identificó más de 50 puntos de la cadena de semiconductores donde una sola región tiene más del 65 % de la participación mundial, y estimó que alrededor del 75 % de la capacidad de fabricación estaba en Asia oriental y el 100 % de la capacidad de lógica por debajo de 10 nm, en Taiwán (92 %) y Corea del Sur (8 %), con datos de 2019. | SIA y BCG, «Strengthening the Global Semiconductor Supply Chain in an Uncertain Era» (abril de 2021).
% Quién domina cada etapa | 2025 | SIA y BCG (2021, 2024); estimaciones aproximadas
| Etapa | Región líder |
| Diseño de chips | EE. UU. |
| Herramientas EDA | EE. UU. |
| Máquinas de fabricación | EE. UU., Países Bajos, Japón |
| Materiales | Japón, Taiwán, Corea del Sur, China |
| Fabricación avanzada | Taiwán |
| Memoria | Corea del Sur |
| Encapsulado y prueba | China, Taiwán, sudeste asiático |
~ «Un país puede hacer chips sin depender de nadie.» Ninguno domina todas las etapas.
~ «Toda la cadena está en China.» China es fuerte en ensamblaje, materiales y nodos maduros, pero depende de otros para lo más avanzado.
~ «La concentración es mala y no tiene ventajas.» Hizo los chips baratos y avanzados; su problema es la fragilidad.
* Haz una tabla con 8 etapas de la cadena, el país líder y una empresa de cada una. Después marca cuáles te parecen más difíciles de reemplazar y por qué. | Ejemplo: diseño (EE. UU., NVIDIA), EDA (EE. UU., Cadence), litografía (Países Bajos, ASML), obleas (Japón, Shin-Etsu), fabricación (Taiwán, TSMC), memoria (Corea del Sur, SK hynix), encapsulado (Taiwán, ASE), ensamblaje (China/Vietnam, Foxconn). Más difíciles: litografía EUV y fabricación avanzada, por su complejidad y el tiempo para construir alternativas.
Q: ¿Qué país domina la fabricación de chips lógicos más avanzados? | EE. UU. | China | *Taiwán | Alemania | TSMC fabrica más del 90 % de lo más avanzado.
Q: ¿En qué etapa es fuerte Japón? | Diseño de GPU | *Materiales (obleas, fotorresinas, químicos) y máquinas | Ensamblaje de celulares | Venta en tiendas | Shin-Etsu, SUMCO, JSR, Tokyo Electron…
VF: Según la SIA y BCG, hay más de 50 puntos de la cadena donde una región tiene más del 65 % del mercado. | V | Informe de abril de 2021.
Q: ¿Por qué la cadena se concentró tanto? | Por casualidad | *Por economías de escala, conocimiento acumulado, políticas de gobiernos y costos | Porque lo ordenó la ONU | Porque es fácil | Varias razones combinadas.
Q: ¿Qué región es fuerte en diseño de chips y herramientas EDA? | Sudeste asiático | *EE. UU. | Japón | Corea del Sur | NVIDIA, Apple, Synopsys, Cadence…
= La cadena es muy especializada: pocas empresas y países dominan cada etapa.
= EE. UU. diseña; Taiwán fabrica; Corea hace memoria; Japón, materiales; Países Bajos, litografía.
= China es fuerte en ensamblaje, materiales y nodos maduros.
= La concentración hizo los chips baratos pero la cadena frágil.
= Los gobiernos buscan diversificar desde 2020.
& cadena de suministro, concentración, especialización, Taiwán, SIA, diversificación
`],
["13.2", "Materias primas: gases, galio, germanio y químicos", 40, false, `
? ¿Qué tiene que ver la guerra en Ucrania o una decisión de China con el precio de un chip?
> Identificar materias primas críticas de la industria de semiconductores.
> Explicar casos de interrupción de suministro (neón, galio, germanio, químicos japoneses).
> Analizar cómo los materiales se usan como herramienta geopolítica.
## No solo silicio
Para fabricar chips se usan cientos de materiales además del silicio: gases, metales, químicos, resinas y plásticos especiales. Algunos se usan en cantidades pequeñas, pero sin ellos no se puede producir. Varios dependen de muy pocos proveedores.
## Gases
- **Neón:** se usa en los láseres de las máquinas DUV. Antes de 2022, una gran parte del neón purificado para chips (se estimaba alrededor de la mitad) venía de **Ucrania**, de empresas como Ingas (Mariúpol) y Cryoin (Odesa), que lo obtenían como subproducto de la industria del acero. La guerra de 2022 detuvo esas plantas. La industria tenía reservas y otros proveedores aumentaron su producción, así que el impacto fue menor de lo temido, pero mostró el riesgo.
- **Helio**, **argón**, **nitrógeno** ultrapuros, **hidrógeno**, y gases especiales como el **trifluoruro de nitrógeno** o el **hexafluoruro de wolframio**.
## Metales y minerales críticos
- **Galio:** se usa en chips de radiofrecuencia y potencia (nitruro de galio, arseniuro de galio). **China** produce alrededor del **98 %** del galio primario del mundo.
- **Germanio:** se usa en fibra óptica, sensores infrarrojos y algunos chips. China produce la mayor parte.
- En **julio de 2023**, China empezó a exigir licencias para exportar galio y germanio; en **diciembre de 2024** prohibió su exportación a EE. UU., en respuesta a los controles estadounidenses sobre chips.
- **Tierras raras**, **cobalto**, **tantalio** (en condensadores), **tungsteno**, **cobre** y **estaño** (para soldaduras y la fuente EUV).
## Químicos y materiales japoneses
Japón domina varios materiales clave:
- **Fotorresinas:** JSR, Tokyo Ohka Kogyo (TOK), Shin-Etsu y Sumitomo producen la gran mayoría de las del mundo, sobre todo las de EUV.
- **Fluoruro de hidrógeno ultrapuro** y **poliimida fluorada**. En 2019, Japón restringió su exportación a Corea del Sur en una disputa política, lo que alarmó a Samsung y SK hynix y llevó a Corea a buscar proveedores locales.
- **Sustratos de encapsulado ABF**: la película aislante la fabrica casi en exclusiva **Ajinomoto**, la empresa japonesa conocida por el glutamato.
## Agua y electricidad
Las fábricas también necesitan **agua ultrapura** y **electricidad estable** en enormes cantidades, recursos que pueden faltar en sequías u olas de calor (lección 14.6).
## Una herramienta geopolítica
Igual que EE. UU. restringe chips y máquinas, otros países pueden restringir materiales. Por eso los gobiernos buscan **reservas estratégicas**, **reciclaje** y **nuevos proveedores**, por ejemplo minas de galio y germanio fuera de China o plantas de neón en EE. UU. y Europa.
! Materiales críticos | Insumos sin los cuales no se pueden fabricar chips y que dependen de pocos proveedores: gases como el neón, metales como el galio y el germanio (China), fotorresinas y químicos ultrapuros (Japón) y sustratos ABF (Ajinomoto). Pueden usarse como herramienta geopolítica.
@ Para fabricar la «RTX Ejemplo» se necesitan fotorresina japonesa, gases purificados en varios países, cobre, estaño para las soldaduras y un sustrato con película ABF de Ajinomoto. Si faltara cualquiera de ellos, el chip no podría terminarse.
# Controles chinos al galio y al germanio | El Ministerio de Comercio de China anunció en julio de 2023 que las exportaciones de galio y germanio requerirían licencia desde el 1 de agosto de 2023. En diciembre de 2024 prohibió su exportación a EE. UU., junto con la del antimonio, en respuesta a nuevos controles estadounidenses sobre chips. | Comunicados del Ministerio de Comercio de China (julio de 2023 y diciembre de 2024); Servicio Geológico de EE. UU. (USGS).
% Materiales y concentración | 2025 | USGS, SIA y reportes de la industria; estimaciones aproximadas
| Material | Uso | Concentración |
| Galio | Chips de potencia y radiofrecuencia | China, alrededor del 98 % del primario |
| Germanio | Fibra óptica, sensores | China, mayoría |
| Neón | Láseres DUV | Ucrania era clave antes de 2022 |
| Fotorresinas EUV | Litografía | Japón, gran mayoría |
| Película ABF | Sustratos de encapsulado | Ajinomoto (Japón) |
~ «Los chips solo necesitan silicio.» Necesitan cientos de materiales, algunos muy concentrados.
~ «La falta de neón detuvo la industria en 2022.» Hubo preocupación, pero las reservas y otros proveedores evitaron una crisis grave.
~ «Una empresa de alimentos no tiene nada que ver con los chips.» Ajinomoto es clave en los sustratos ABF.
* Elige un material de la lección y describe qué pasaría si su principal país productor dejara de venderlo, y qué podrían hacer las empresas a corto y largo plazo. | Ejemplo con el galio: a corto plazo, usar reservas, reciclar y pagar más a otros productores; a largo plazo, reabrir o crear refinerías en otros países (por ejemplo, Japón, Alemania, Canadá o EE. UU.), aunque tomaría años y sería más caro.
Q: ¿Qué país producía una gran parte del neón purificado para chips antes de 2022? | Japón | *Ucrania | Brasil | Canadá | Empresas en Mariúpol y Odesa.
Q: ¿Qué país produce alrededor del 98 % del galio primario del mundo? | EE. UU. | Japón | *China | Rusia | China restringió su exportación en 2023.
VF: La empresa japonesa Ajinomoto es clave en la producción de la película ABF para sustratos de chips. | V | Es más conocida por el glutamato.
Q: ¿Qué país domina la producción de fotorresinas? | Corea del Sur | *Japón | México | Australia | JSR, TOK, Shin-Etsu y Sumitomo.
Q: ¿Qué hizo Japón en 2019 que afectó a Samsung y SK hynix? | Les vendió máquinas EUV | *Restringió la exportación de fluoruro de hidrógeno y otros químicos a Corea del Sur | Compró sus fábricas | Prohibió los celulares | Fue una disputa política.
= Los chips necesitan cientos de materiales además del silicio.
= El neón, el galio, el germanio y las fotorresinas tienen proveedores concentrados.
= La guerra en Ucrania y los controles chinos mostraron el riesgo.
= Japón domina materiales clave como fotorresinas y ABF.
= Los materiales también son herramientas geopolíticas.
& neón, galio, germanio, fotorresina, ABF, Ajinomoto, materiales críticos, tierras raras
`],
["13.3", "De la oblea a la tienda: cuántos meses tarda", 40, false, `
? Si mañana NVIDIA decidiera fabricar el doble de tarjetas, ¿cuánto tardarían en llegar a las tiendas?
> Estimar el tiempo de cada etapa de la cadena.
> Explicar el concepto de tiempo de entrega (lead time).
> Relacionar los tiempos largos con la planeación y los inventarios.
## Una carrera larga
Desde que se decide fabricar un lote de chips hasta que una tarjeta llega a la tienda pasan **muchos meses**. Aproximadamente:
- **Pedido y planeación con la fundición:** las empresas reservan capacidad con TSMC con meses o trimestres de anticipación; en nodos avanzados, a veces con más de un año.
- **Fabricación de la oblea:** unos **3 meses** (12–16 semanas o más).
- **Prueba, corte y encapsulado:** **4–6 semanas** (más con empaquetado avanzado).
- **Ensamblaje de la tarjeta y pruebas:** **2–4 semanas**.
- **Transporte:** días en avión o **4–6 semanas** en barco, más aduanas.
- **Distribución y tienda:** días a semanas.
En total, de **6 a 9 meses** o más desde que empieza la fabricación. Y eso sin contar los **años** de diseño previos.
## El tiempo de entrega
El **tiempo de entrega** (*lead time*) es lo que tarda un cliente en recibir un chip desde que lo pide. En épocas normales, para muchos chips es de 10–14 semanas. Durante la escasez de 2021–2022 llegó a superar las **26 semanas** en promedio, según estimaciones de la firma Susquehanna, y para algunos chips más de un año. En 2023, el tiempo de entrega de las GPU H100 llegó a ser de 8 a 11 meses para algunos clientes.
## Por qué no se puede acelerar
- La fábrica ya está llena con pedidos de otros clientes.
- Cada oblea tiene que pasar por **cientos de pasos** en orden; no se pueden saltar.
- Si falta capacidad, construir más toma **años** (lección 12.3).
- Si falta un insumo (sustrato, memoria, un condensador), todo se detiene.
## Planear con mucho tiempo
Por eso empresas como NVIDIA hacen **pronósticos** de ventas muy adelantados y firman compromisos de compra con TSMC, con los fabricantes de memoria y con sus proveedores. NVIDIA informa en sus estados financieros **obligaciones de compra** por decenas de miles de millones de dólares. Si el pronóstico falla:
- **Si piden poco:** hay escasez, reventa y clientes molestos (2020–2021).
- **Si piden mucho:** sobra inventario, hay que bajar precios y registrar pérdidas (2022).
Es como un restaurante que debe comprar ingredientes que tardan meses en llegar sin saber exactamente cuántos clientes vendrán.
## Lanzamientos
Por los tiempos de la cadena, cuando se lanza una nueva generación de tarjetas, la producción empezó **meses antes** para acumular existencias. Aun así, en los primeros días suelen agotarse los modelos más buscados (lección 17.1).
! Tiempo de entrega (lead time) | Tiempo que tarda un cliente en recibir un chip desde que lo pide. Una oblea tarda unos 3 meses en fabricarse y toda la cadena, de 6 a 9 meses o más. Por eso las empresas deben planear con mucha anticipación y los errores de pronóstico causan escasez o exceso de inventario.
@ Las primeras «RTX Ejemplo» que llegan a una tienda de Guadalajara o de Madrid empezaron a fabricarse en Taiwán unos 8 meses antes, a partir de un pedido que NVIDIA (en nuestra historia) hizo casi un año antes del lanzamiento.
# Los tiempos de entrega de 2022 | La firma Susquehanna Financial Group, que da seguimiento mensual a los tiempos de entrega de chips, informó que el promedio superó las 26 semanas a mediados de 2022, un récord, frente a unas 12–14 semanas antes de la pandemia. | Informes de Susquehanna citados por Bloomberg (2022).
% Tiempos aproximados de la cadena | 2025 | Estimaciones de la industria (SIA, Susquehanna, reportes de fabricantes)
| Etapa | Tiempo aproximado |
| Reserva de capacidad | meses a más de un año antes |
| Fabricación de la oblea | 12–16 semanas |
| Prueba y encapsulado | 4–6 semanas |
| Ensamblaje de la tarjeta | 2–4 semanas |
| Transporte | días (avión) a 6 semanas (barco) |
| Total desde la fabricación | unos 6–9 meses |
~ «Si hay demanda, se fabrica más en unas semanas.» La cadena tarda meses y la capacidad, años.
~ «El tiempo de entrega es el de transporte.» Incluye fabricación, prueba, encapsulado y ensamblaje.
~ «Las empresas fabrican lo que venden cada mes.» Fabrican lo que pronosticaron hace meses.
* Suma los tiempos máximos de la tabla (16 semanas de fabricación, 6 de encapsulado, 4 de ensamblaje, 6 de transporte, 2 de distribución). ¿Cuántas semanas y meses son? ¿Qué etapa pesa más? | 16 + 6 + 4 + 6 + 2 = 34 semanas ≈ 7,9 meses. La fabricación de la oblea es la etapa más larga (casi la mitad).
N: Suma: 14 semanas de fabricación, 5 de encapsulado, 3 de ensamblaje, 5 de transporte y 2 de distribución. ¿Cuántas semanas son? | 29 | 0 | semanas | 14 + 5 + 3 + 5 + 2 = 29 semanas.
Q: ¿Cuánto tarda aproximadamente en fabricarse una oblea avanzada? | 1 semana | *12–16 semanas | 2 años | 1 día | Unos 3 meses.
VF: Durante la escasez de 2022, el tiempo de entrega promedio de los chips superó las 26 semanas. | V | Según Susquehanna.
Q: ¿Qué pasa si una empresa pronostica vender más de lo que realmente vende? | Nada | *Le sobra inventario y debe bajar precios o registrar pérdidas | Gana más dinero | Se acaban las tarjetas | Le ocurrió a la industria en 2022.
Q: ¿Por qué no se puede acelerar mucho la producción de chips? | Por pereza | *Porque las fábricas están llenas, las obleas necesitan cientos de pasos en orden y ampliar capacidad toma años | Porque está prohibido | Porque no hay demanda | La cadena es larga y rígida.
= Desde que empieza la fabricación, una tarjeta tarda de 6 a 9 meses en llegar a la tienda.
= La oblea tarda unos 3 meses; es la etapa más larga.
= El tiempo de entrega promedio superó las 26 semanas en 2022.
= Las empresas planean con pronósticos y compromisos de compra.
= Los errores de pronóstico causan escasez o exceso de inventario.
& tiempo de entrega, lead time, pronóstico, obligación de compra, inventario, capacidad
`],
["13.4", "La escasez de chips de 2020–2023: pandemia, cripto y autos", 45, true, `
? ¿Cómo es posible que en 2021 las armadoras de autos pararan sus fábricas por falta de chips que cuestan unos pocos dólares?
> Explicar las causas de la escasez mundial de chips de 2020–2023.
> Describir sus efectos en autos, consolas y tarjetas gráficas.
> Extraer lecciones para la cadena de suministro.
## Una tormenta perfecta
La escasez de chips que empezó a finales de 2020 no tuvo una sola causa, sino muchas que se juntaron:
- **Cambio de demanda por la pandemia.** Con el trabajo y la escuela en casa, se dispararon las ventas de laptops, monitores, consolas, tarjetas gráficas y servidores para la nube.
- **Errores de las armadoras de autos.** Al inicio de la pandemia, muchas armadoras **cancelaron pedidos** de chips esperando una larga caída de ventas. Las fundiciones dieron esa capacidad a otros clientes. Cuando la venta de autos se recuperó rápido, ya no había lugar.
- **Minería de criptomonedas.** El auge de 2020–2021 se llevó millones de tarjetas gráficas (lección 2.5).
- **Accidentes y clima:** una **tormenta invernal en Texas** (febrero de 2021) detuvo fábricas de Samsung, NXP e Infineon; un **incendio** en la fábrica de Renesas en Naka, Japón (marzo de 2021), afectó chips para autos; una **sequía** en Taiwán (2021) obligó a usar camiones cisterna.
- **Logística:** puertos saturados, contenedores escasos y cierres por COVID en plantas de encapsulado de Malasia.
- **Acaparamiento:** ante la escasez, muchas empresas pidieron más de lo que necesitaban para asegurarse, lo que empeoró el problema.
## Los chips «baratos» también importan
Un auto moderno tiene **cientos o miles de chips**, muchos de ellos sencillos y de nodos antiguos (40, 65, 90 nm o más). Las fundiciones casi no invertían en esas líneas porque daban poco margen. Bastó que faltara un microcontrolador de pocos dólares para que no se pudiera terminar un auto de 40.000 dólares. La consultora AlixPartners estimó que la escasez le costó a la industria automotriz unos **210.000 millones de dólares** de ingresos en 2021.
## Las tarjetas gráficas
Para los jugadores fue una época muy difícil. Las GeForce RTX 30 (septiembre de 2020) y las Radeon RX 6000 se agotaban en segundos. Los **revendedores** usaban programas automáticos (*bots*) para comprar en las tiendas y luego revendían a **el doble** del precio de lista o más. Las consolas PS5 y Xbox Series también escasearon durante más de un año. Los precios reales de las tarjetas no volvieron a la normalidad hasta mediados de 2022.
## El final y el rebote
En 2022–2023 la situación se invirtió: la demanda de PC y celulares cayó, terminó la minería de Ethereum y muchas empresas tenían **demasiado inventario**. Los precios de la memoria se desplomaron y hubo exceso de tarjetas gráficas. Solo la demanda de **IA** siguió creciendo y provocó su propia escasez (lección 13.5).
## Lecciones
- La cadena «justo a tiempo», con inventarios mínimos, es eficiente pero frágil.
- Las empresas aprendieron a tener **más inventario de seguridad** y contratos de largo plazo.
- Los gobiernos lanzaron políticas para traer fábricas (CHIPS Act y otras, lección 14.3).
! Escasez de chips de 2020–2023 | Crisis de suministro causada por la combinación de un cambio de demanda por la pandemia, cancelaciones de pedidos de las armadoras, la minería de criptomonedas, accidentes y desastres en fábricas, problemas logísticos y acaparamiento. Afectó a autos, consolas y tarjetas gráficas.
@ En nuestra historia, la empresa de la «RTX Ejemplo» aprendió de 2021: pide a TSMC un poco más de capacidad de la que pronostica, firma contratos de memoria a largo plazo y vende en tiendas con límites de compra para frenar a los revendedores.
# El incendio de Renesas | El 19 de marzo de 2021 se incendió la línea de obleas de 300 mm de la fábrica de Renesas Electronics en Naka (Japón), que producía microcontroladores para autos. Renesas tardó alrededor de tres meses en recuperar la producción completa, lo que agravó la escasez para las armadoras. | Comunicados de Renesas (marzo–junio de 2021).
% Algunos golpes a la cadena entre 2020 y 2022 | 2025 | Comunicados de las empresas y prensa económica
| Evento | Fecha | Efecto |
| Cancelaciones de pedidos de las armadoras | 2020 | Capacidad cedida a otros clientes |
| Tormenta invernal en Texas | febrero de 2021 | Paros en Samsung, NXP, Infineon |
| Incendio de Renesas en Naka | marzo de 2021 | Faltan chips para autos |
| Sequía en Taiwán | primavera de 2021 | Agua en camiones cisterna |
| Cierres por COVID en Malasia | mediados de 2021 | Retrasos en encapsulado y prueba |
~ «La escasez fue culpa de una sola empresa o país.» Fue la combinación de muchas causas.
~ «Solo faltaban chips avanzados.» Faltaron sobre todo chips sencillos de nodos antiguos.
~ «La escasez se resolvió construyendo fábricas rápido.» Se resolvió sobre todo porque bajó la demanda en 2022.
^ ¿Quién tuvo la culpa de la escasez? | Las armadoras, por cancelar pedidos y usar inventarios mínimos. ; Las fundiciones, por no invertir en nodos antiguos. ; Nadie en particular: fue un choque inesperado sobre una cadena diseñada para la eficiencia, no para las crisis.
* Escribe un resumen de 8 líneas de la escasez de chips para alguien que nunca oyó hablar de ella, con al menos cuatro causas y dos consecuencias. | Debe incluir: pandemia y cambio de demanda; cancelaciones de las armadoras; minería; desastres (Texas, Renesas, sequía); logística; acaparamiento. Consecuencias: autos sin terminar (pérdidas de unos 210.000 millones de dólares en 2021), consolas y tarjetas agotadas y revendidas al doble; políticas como la CHIPS Act.
Q: ¿Por qué las armadoras de autos se quedaron sin chips en 2021? | Porque no los necesitaban | *Porque cancelaron pedidos al inicio de la pandemia y la capacidad pasó a otros clientes | Porque los chips eran muy avanzados | Porque los fabricaban ellas | Cuando la venta se recuperó, ya no había lugar.
Q: ¿Qué evento de marzo de 2021 en Japón afectó los chips para autos? | Un terremoto en Tokio | *El incendio de la fábrica de Renesas en Naka | Una huelga | Un ciberataque | Tardó unos tres meses en recuperarse.
VF: Muchos de los chips que faltaron a las armadoras eran sencillos y de nodos antiguos. | V | Microcontroladores de pocos dólares.
Q: ¿Qué hicieron los revendedores con las tarjetas RTX 30? | Las donaron | *Las compraban con bots y las revendían al doble o más | Las usaban para jugar | Las devolvían | Fue una época muy difícil para los jugadores.
Q: ¿Qué cambió en 2022–2023? | La escasez empeoró | *La demanda de PC y celulares cayó y sobró inventario | Se prohibieron los chips | TSMC cerró | Solo la IA siguió creciendo.
= La escasez de 2020–2023 tuvo muchas causas combinadas.
= Pandemia, cancelaciones de las armadoras, minería, desastres, logística y acaparamiento.
= Faltaron sobre todo chips sencillos para autos.
= Las tarjetas gráficas se agotaron y se revendieron al doble.
= En 2022 la situación se invirtió y sobró inventario.
& escasez de chips, justo a tiempo, revendedor, bot, inventario de seguridad, Renesas, AlixPartners
`],
["13.5", "La escasez de la IA: CoWoS y HBM como cuellos de botella", 40, false, `
? Si TSMC podía fabricar los chips de GPU, ¿por qué en 2023 faltaban GPU para IA?
> Explicar por qué la escasez de GPU para IA no fue de obleas, sino de empaquetado y memoria.
> Describir cómo se repartieron las GPU escasas.
> Identificar los nuevos cuellos de botella (energía, transformadores, redes).
## Una demanda que nadie esperaba
Tras el lanzamiento de ChatGPT (noviembre de 2022), las grandes empresas de tecnología y cientos de *startups* quisieron comprar **decenas de miles de GPU H100** al mismo tiempo. NVIDIA había planeado su producción con meses de anticipación, antes de esa explosión. La demanda superó la oferta durante gran parte de 2023 y 2024.
## El cuello de botella no fue el chip
La parte de **silicio** de la H100 (el die GH100, en TSMC 4N) se podía fabricar en cantidades suficientes. Lo que faltaba era:
- **Empaquetado CoWoS:** cada H100 necesita unir la GPU con 5 o 6 pilas de HBM sobre un interposer. TSMC tenía una capacidad limitada de CoWoS, pensada para un mercado mucho más pequeño. Ampliarla requiere nuevas máquinas y salas, y meses de preparación.
- **Memoria HBM:** solo SK hynix podía entregar HBM3 en volumen al principio; Samsung y Micron tardaron en calificar sus productos. Además, la HBM necesita mucha capacidad de oblea (lección 7.6).
- **Sustratos** y otros componentes del servidor.
## Cómo se repartieron
Con poca oferta, NVIDIA decidió a quién entregar. Los grandes clientes (Microsoft, Meta, Google, Amazon, Oracle) recibieron grandes volúmenes; también los proveedores de nube especializados en GPU (como **CoreWeave**, **Lambda** o **Nebius**), gobiernos y empresas en muchos países. Las *startups* pequeñas tenían que esperar meses o rentar GPU por hora a precios altos. Aparecieron hasta mercados secundarios de GPU y créditos garantizados con GPU como colateral. Jensen Huang dijo que NVIDIA intentaba repartir «de forma justa».
## La respuesta
- **TSMC** duplicó su capacidad de CoWoS en 2024 y la volvió a aumentar en 2025, y desarrolló CoWoS-L para Blackwell.
- **SK hynix, Samsung y Micron** invirtieron miles de millones en líneas de HBM.
- NVIDIA reservó capacidad con años de anticipación y diversificó proveedores de memoria.
Hacia 2024–2025, los tiempos de entrega de las H100 bajaron, pero la llegada de **Blackwell** creó una nueva ola de demanda, con problemas iniciales de producción en sus sistemas de rack.
## Los nuevos cuellos de botella
Cuando hay suficientes GPU, aparece el siguiente límite:
- **Energía:** un gran centro de datos de IA necesita cientos de megawatts; conseguir conexión a la red eléctrica puede tardar años (lección 26.3).
- **Equipos eléctricos:** transformadores, interruptores y generadores tienen tiempos de entrega de muchos meses.
- **Refrigeración líquida** y **redes** de alta velocidad (cables ópticos, conmutadores).
- **Edificios:** construir un centro de datos toma de 1 a 3 años.
! Cuello de botella de la IA | Etapa que limita toda la producción. En 2023–2024 no fue la fabricación del chip, sino el empaquetado CoWoS y la memoria HBM; después, la energía, los equipos eléctricos y la construcción de centros de datos.
@ Mientras la «RTX Ejemplo» se fabrica sin problemas, a pocos kilómetros, en otra planta de TSMC, hay una fila de pedidos de GPU de centro de datos esperando su turno en las líneas de CoWoS.
# H100 y CoWoS en 2023 | En la conferencia de resultados de TSMC de julio de 2023, su director general indicó que la demanda de CoWoS para IA había aumentado de forma inesperada y que la empresa duplicaría su capacidad para finales de 2024. Varios analistas estimaron que los tiempos de entrega de la H100 llegaron a ser de 8 a 11 meses en 2023. | Conferencia de resultados de TSMC (julio de 2023); reportes de prensa financiera.
% Cuellos de botella de la IA | 2025 | Declaraciones de TSMC, NVIDIA y empresas de energía; resumen general
| Periodo | Cuello de botella principal |
| 2023 | Empaquetado CoWoS y HBM |
| 2024 | CoWoS y HBM (mejorando); arranque de Blackwell |
| 2025 en adelante | Energía, equipos eléctricos, centros de datos |
~ «Faltaban GPU porque TSMC no podía fabricar el chip.» El problema principal fue el empaquetado y la memoria.
~ «Con más dinero se resolvía en semanas.» Ampliar CoWoS y HBM tomó meses o años.
~ «Cuando sobren GPU no habrá límites.» Aparecen otros: energía, transformadores y edificios.
* Imagina una línea de producción: fabricar el chip (capacidad: 100 por día), encapsular con HBM (40 por día) y probar (80 por día). ¿Cuántas GPU salen por día? ¿Dónde conviene invertir? | Salen 40 por día, porque el encapsulado es el cuello de botella. Conviene invertir en encapsulado; ampliar la fabricación del chip o las pruebas no aumentaría la producción hasta resolver el encapsulado.
N: Una línea fabrica 100 chips por día, encapsula 40 y prueba 80. ¿Cuántas GPU terminadas salen por día? | 40 | 0 | GPU | La etapa más lenta (encapsulado) limita todo.
Q: ¿Cuál fue el principal cuello de botella para fabricar GPU H100 en 2023? | El silicio del chip | *El empaquetado CoWoS y la memoria HBM | Los ventiladores | Las cajas de cartón | TSMC tuvo que duplicar CoWoS.
VF: Tras resolver el suministro de GPU, la energía y los equipos eléctricos se volvieron nuevos límites para la IA. | V | Conectar un centro de datos a la red puede tardar años.
Q: ¿Qué empresa fue el principal proveedor de HBM3 al inicio del auge de la IA? | Micron | Samsung | *SK hynix | Kioxia | Samsung y Micron tardaron en calificar.
Q: ¿Qué hicieron las startups que no conseguían GPU? | Dejaron la IA | *Esperaron meses o rentaron GPU por hora en la nube a precios altos | Fabricaron sus propias GPU | Compraron consolas | Aparecieron nubes especializadas en GPU.
= La demanda de GPU para IA explotó tras ChatGPT.
= El cuello de botella fue el empaquetado CoWoS y la memoria HBM, no el chip.
= NVIDIA repartió las GPU entre grandes clientes, nubes especializadas y otros.
= TSMC y los fabricantes de memoria ampliaron capacidad en 2024–2025.
= Los nuevos límites son energía, equipos eléctricos y centros de datos.
& cuello de botella, CoWoS, HBM, H100, CoreWeave, centro de datos, energía
`],
["13.6", "Inventarios y ciclos de la industria", 40, false, `
? ¿Por qué la industria de chips pasa de la escasez al exceso cada pocos años?
> Explicar qué es el ciclo de los semiconductores.
> Describir el efecto látigo y su relación con los inventarios.
> Interpretar datos de ventas mundiales de chips.
## Una industria de altibajos
La industria de semiconductores es **cíclica**: alterna periodos de fuerte crecimiento, con escasez y precios altos, y periodos de caída, con exceso de inventario y precios bajos. Ejemplos: la burbuja de internet (2001), la crisis financiera (2009), la caída de la memoria (2019), el auge de la pandemia (2021) y la corrección de 2022–2023.
## Por qué hay ciclos
- **Inversión con retraso:** cuando hay escasez, todos invierten en fábricas; pero tardan dos o tres años en estar listas. Cuando llegan, muchas veces la demanda ya bajó, y sobra capacidad.
- **Productos básicos:** en memoria y chips sencillos, los precios se mueven mucho con la oferta y la demanda.
- **Tecnología que se renueva:** las ventas suben cuando hay un producto nuevo que todos quieren (una consola, un celular, la IA) y luego se estabilizan.
- **Economía general:** cuando hay recesión, la gente compra menos electrónica.
## El efecto látigo
Imagina que en una tienda la venta de tarjetas sube un poco. La tienda, para no quedarse sin existencias, pide un poco más de lo normal al distribuidor. El distribuidor, que ve subir los pedidos, pide todavía más a la marca. La marca pide aún más a NVIDIA, y NVIDIA a TSMC. Un pequeño cambio en la demanda final se convierte en un **cambio enorme** al inicio de la cadena: es el **efecto látigo** (*bullwhip effect*). Cuando la demanda baja, ocurre lo mismo al revés: todos cancelan y sobran chips en cada eslabón.
## Inventario: el amortiguador
El **inventario** son los productos almacenados en cada etapa. Se mide a menudo en **días de inventario**: cuántos días de ventas cubre lo almacenado. Tener poco inventario ahorra dinero, pero deja a la empresa expuesta a cualquier interrupción; tener mucho protege, pero inmoviliza dinero y, en tecnología, los productos pierden valor rápido (una tarjeta de la generación anterior se vende con descuento).
## El caso de 2022
En 2022, tras la escasez, los canales de venta estaban **llenos** de tarjetas RTX 30 justo cuando bajó la demanda y terminó la minería. NVIDIA tuvo que **ajustar** sus envíos, apoyar a las marcas y tiendas para bajar precios y registró en su segundo trimestre del año fiscal 2023 cargos de más de mil millones de dólares, principalmente por inventario. Sus ingresos de Gaming cayeron con fuerza durante varios trimestres. Mientras tanto, el negocio de centros de datos seguía creciendo, lo que preparó el gran salto de 2023.
## El mercado total
La Asociación de la Industria de Semiconductores (SIA) y la organización WSTS publican las ventas mundiales de chips. Fueron de unos **574 mil millones de dólares en 2022**, cayeron a unos **527 mil millones en 2023** y subieron a unos **627 mil millones en 2024** (un récord), impulsadas por la IA y la recuperación de la memoria. Se pronosticaba que en 2025 superarían los 700 mil millones.
! Ciclo de los semiconductores | Alternancia de periodos de escasez y crecimiento con periodos de exceso de inventario y caída, causada por la inversión con retraso, el efecto látigo en la cadena y los cambios de demanda. El inventario amortigua los golpes, pero cuesta dinero y pierde valor rápido.
@ Si la «RTX Ejemplo» se vende menos de lo esperado, las tiendas tendrán cajas sin vender, las marcas socias recibirán menos pedidos y NVIDIA (en nuestra historia) tendrá chips almacenados que valdrán menos cuando salga la siguiente generación.
# Las ventas mundiales de chips | Según la SIA con datos de WSTS, las ventas mundiales de semiconductores fueron de 526.800 millones de dólares en 2023 y de 627.600 millones en 2024, un aumento de alrededor del 19 %, el primer año por encima de los 600.000 millones. | SIA, comunicado de febrero de 2025 con datos de WSTS.
% Ventas mundiales de semiconductores | 2025 | SIA y WSTS (miles de millones de USD, aproximado)
| Año | Ventas | Cambio |
| 2021 | 556 | +26 % |
| 2022 | 574 | +3 % |
| 2023 | 527 | −8 % |
| 2024 | 628 | +19 % |
~ «La industria de chips siempre crece.» Crece a largo plazo, pero con caídas fuertes cada pocos años.
~ «Tener mucho inventario siempre es seguro.» Protege, pero cuesta y en tecnología pierde valor rápido.
~ «Un pequeño cambio en la demanda causa un pequeño cambio en la cadena.» El efecto látigo lo amplifica.
* Una tienda vende normalmente 100 tarjetas al mes y un mes vende 110. Pide 120 para estar segura. El distribuidor ve el pedido subir un 20 % y pide un 30 % más a la marca. La marca pide un 40 % más a NVIDIA. ¿Cuánto se amplificó el aumento original del 10 %? | La demanda final subió un 10 %; el pedido a NVIDIA subió un 40 %: el efecto látigo lo multiplicó por 4.
N: Las ventas mundiales de chips pasaron de 527 a 628 mil millones de dólares. ¿Cuál fue el crecimiento aproximado en %? (redondea a entero) | 19 | 5 | % | (628 − 527) ÷ 527 × 100 ≈ 19 %.
Q: ¿Qué es el efecto látigo? | Un golpe a la máquina | *La amplificación de los cambios de demanda a lo largo de la cadena | Un tipo de transistor | Una técnica de litografía | Pequeños cambios al final causan grandes cambios al inicio.
VF: En 2022 NVIDIA registró cargos de más de mil millones de dólares, principalmente por inventario, tras la caída de la demanda de tarjetas. | V | En el segundo trimestre de su año fiscal 2023.
Q: ¿Por qué la inversión con retraso causa ciclos? | Porque las fábricas son baratas | *Porque las fábricas nuevas llegan años después, a veces cuando la demanda ya bajó | Porque no hay demanda | Porque lo exige la ley | La capacidad llega tarde.
Q: ¿Qué mide la cifra de «días de inventario»? | Los días de vacaciones | *Cuántos días de ventas cubre lo almacenado | La edad de las máquinas | El tiempo de transporte | Ayuda a ver si sobra o falta inventario.
= La industria de chips es cíclica: escasez y exceso se alternan.
= Las causas: inversión con retraso, productos básicos, nuevos productos y economía.
= El efecto látigo amplifica los cambios de demanda en la cadena.
= El inventario amortigua, pero cuesta y pierde valor.
= Las ventas mundiales cayeron en 2023 y alcanzaron un récord en 2024.
& ciclo de los semiconductores, efecto látigo, inventario, días de inventario, WSTS, SIA
`]
  ],
  extra: ``
});
