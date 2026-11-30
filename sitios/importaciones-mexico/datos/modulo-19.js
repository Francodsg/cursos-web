// Módulo 19. Qué importar y qué conviene.
C("19.1", `
@sit Un amigo le dice a Sofía: «Importa lo que más se importa, así seguro se vende». Ella revisa los datos y descubre que lo que más importa México son chips y gasolina. No es tan simple.
@obj
- Interpretar las estadísticas de importación de México para buscar oportunidades.
- Distinguir lo que importa la industria de lo que importa el comercio.
- Usar Data México para analizar un producto concreto.
@exp
## Lo que dicen las cifras
La mayor parte del valor importado son **insumos industriales** (circuitos, autopartes, plásticos, acero) y **combustibles**, que compran grandes empresas. No son oportunidades típicas para un importador pequeño.

## Dónde suelen estar las oportunidades de pequeña escala
| Categoría | Ejemplos | Comentario |
|---|---|---|
| Bienes de consumo no regulados o poco regulados | Artículos para el hogar, organización, accesorios, herramientas manuales, artículos para mascotas | Menos requisitos, mucha competencia |
| Nichos especializados | Refacciones de marcas específicas, equipo para un oficio, insumos para talleres | Menos competencia, clientes recurrentes |
| Productos de origen con tratado | Alimentos gourmet europeos, maquinaria japonesa, insumos de EE. UU. | Aranceles bajos, regulaciones según el producto |
| Insumos para pequeños productores | Materias primas para panaderías, talleres, salones | Venta recurrente a negocios |

## Cómo analizar un producto con datos
En **Data México** puedes ver, por producto:
1. **Valor importado** por año y su tendencia.
2. **Países de origen** y su participación.
3. **Estados y aduanas** de entrada.
4. **Precio promedio** aproximado (valor entre cantidad), que te ayuda a comparar tu cotización.

## Cómo leer las señales
- Mucho valor importado y muchos países: mercado grande pero competido.
- Concentración en un país sin tratado: los aranceles de 2026 pueden haber cambiado el mercado (oportunidad para proveedores con tratado).
- Tendencia creciente: demanda en aumento.
!! Las estadísticas se publican con rezago y cambian. Úsalas como orientación, no como garantía de ventas.
> Las estadísticas te dicen dónde hay movimiento; tu ventaja está en encontrar un nicho que puedas atender mejor.
@legal
Fuentes estadísticas oficiales: Data México (Secretaría de Economía), INEGI y Banco de México.
@ej
**Sofía analiza «aceite de oliva».**
1. Valor importado en crecimiento en los últimos años (dato orientativo).
2. Origen concentrado en España e Italia (con tratado: preferencia arancelaria).
3. Precio promedio por litro: le sirve para saber si su cotización es competitiva.
4. Conclusión: mercado en crecimiento con preferencias; competirá por calidad y nicho (aceites de origen específico).
@prac
Para cada idea de producto, saca de Data México tres datos: valor importado, países de origen y precio promedio. Compáralos con tu cotización.
@err
- Confundir el valor importado total con tu mercado accesible.
- Ignorar quién compite y de dónde viene.
- Usar datos viejos.
@act
Analiza en Data México un producto de consumo y anota valor importado, tres países de origen y si tienen tratado con México.
@sol
Depende del producto. Lo importante es que relaciones el origen con el arancel: si el principal origen no tiene tratado, revisa cómo te afectan los aranceles de 2026.
@quiz
? ¿Qué representan la mayor parte de las importaciones de México?
* Insumos industriales y combustibles
- Juguetes
- Ropa
> Las compran grandes empresas.
?v El precio promedio de las estadísticas sirve para comparar tu cotización.
> Valor entre cantidad, como referencia.
? ¿Qué señal indica un mercado competido?
* Mucho valor importado desde muchos países
- Poco valor importado
- Ningún país de origen
> Hay muchos importadores.
? ¿Dónde suelen estar las oportunidades de pequeña escala?
* En nichos especializados y bienes de consumo poco regulados
- En combustibles
- En circuitos para la industria automotriz
> Con menor inversión.
?f Si un producto se importa mucho, cualquier importador nuevo vende fácilmente.
> Hay más competencia.
@res
- La mayor parte de lo importado son insumos industriales.
- Las oportunidades pequeñas están en nichos y bienes de consumo.
- Data México da valor, origen, aduanas y precio promedio.
- Relaciona origen y aranceles.
- Usa las estadísticas como orientación.
@glos Data México; nicho de mercado; precio promedio
`);

C("19.2", `
@sit Ramiro tiene tres ideas: lámparas decorativas, filtros de aceite y ropa deportiva. ¿Cómo sabe cuál es «buen producto» para importar?
@obj
- Aplicar criterios para evaluar un producto a importar.
- Usar una matriz de puntuación.
- Detectar productos de alto riesgo desde el inicio.
@exp
## Criterios
| Criterio | Pregunta | Mejor si… |
|---|---|---|
| **Margen** | ¿Cuánto queda después del costo puesto en bodega? | Margen de 35 % o más sobre el precio |
| **Valor por volumen** | ¿Cuánto vale por metro cúbico o kilo? | Alto valor y bajo volumen |
| **Regulaciones** | ¿NOM, permisos, sanitarios? | Pocas o fáciles de cumplir |
| **Arancel** | ¿Qué arancel paga según el origen? | Bajo o con tratado |
| **Rotación** | ¿Qué tan rápido se vende? | Venta constante, no estacional |
| **Fragilidad y garantía** | ¿Se rompe? ¿Requiere servicio? | Resistente y simple |
| **Competencia** | ¿Hay muchos vendiendo igual? | Diferenciación posible |
| **Propiedad intelectual** | ¿Marca registrada? ¿Diseño protegido? | Libre o con licencia |
| **Proveedor** | ¿Hay proveedores confiables? | Varios proveedores verificables |
| **Capital** | ¿Cuánto dinero inmoviliza el pedido mínimo? | Pedido mínimo razonable |

## Matriz de puntuación
Califica cada criterio de 1 a 5 y multiplica por un peso según tu prioridad. Los productos con calificaciones bajas en **regulaciones**, **propiedad intelectual** o **margen** suelen descartarse aunque brillen en lo demás.

## Productos de alto riesgo para empezar
Electrónicos con conectividad (NOM y homologación), alimentos y cosméticos (COFEPRIS), juguetes (seguridad), productos de marca (piratería), productos muy voluminosos y baratos (el flete se come el margen).
> Un buen producto para importar tiene margen, poco volumen, pocas regulaciones, arancel razonable y proveedores confiables.
@legal
Considera las regulaciones (Ley de Comercio Exterior, NOM, COFEPRIS), aranceles (LIGIE) y propiedad industrial (Ley Federal de Protección a la Propiedad Industrial).
@verif aranceles2026
@ej
**Matriz de Ramiro (1 a 5, simplificada).**
| Criterio | Lámparas | Filtros | Ropa deportiva |
|---|---|---|---|
| Margen | 4 | 3 | 3 |
| Valor por volumen | 2 | 4 | 3 |
| Regulaciones | 2 (NOM eléctrica) | 4 | 2 (NOM-004, padrón textil) |
| Arancel | 2 (China) | 5 (T-MEC) | 1 (aranceles 2026) |
| Rotación | 2 | 5 | 3 |
| Total | 12 | 21 | 12 |
Los filtros ganan: se alinean con su negocio y su proveedor T-MEC.
@prac
Haz la matriz con tus números reales (costo con el simulador, arancel en SNICE, regulaciones en SNICE) y no solo con intuición.
@err
- Elegir por gusto personal.
- Ignorar el volumen y el flete.
- Elegir productos de marca sin licencia.
@act
Califica dos ideas de producto propias con la matriz y explica cuál elegirías.
@sol
La respuesta es personal. Debe basarse en datos: margen calculado, arancel consultado, regulaciones identificadas y competencia observada.
@quiz
? ¿Qué criterio suele descartar un producto aunque el resto sea bueno?
* Regulaciones difíciles, problemas de propiedad intelectual o margen bajo
- El color
- El nombre del proveedor
> Son riesgos de fondo.
?v Un producto voluminoso y barato puede perder su margen por el flete.
> El valor por volumen importa.
? ¿Qué producto suele ser de alto riesgo para empezar?
* Electrónicos con conectividad
- Herramientas manuales simples
- Organizadores de plástico sin regulaciones especiales
> Requieren NOM y homologación.
? ¿Qué margen suele recomendarse como mínimo sobre el precio?
* Alrededor de 35 % o más
- 2 %
- 0 %
> Para cubrir imprevistos.
?f La propiedad intelectual no importa si el producto es barato.
> Las imitaciones de marcas son ilegales.
@res
- Evalúa margen, volumen, regulaciones, arancel, rotación, fragilidad, competencia, propiedad intelectual, proveedor y capital.
- Usa una matriz de puntuación con datos reales.
- Regulaciones, propiedad intelectual y margen pueden descartar un producto.
- Ciertas categorías son de alto riesgo para empezar.
- Decide con números, no con intuición.
@glos matriz de producto; valor por volumen; rotación
`);

C("19.3", `
@sit Sofía, para su primer pedido, quiere un producto «sencillo» que le permita aprender sin arriesgar demasiado. ¿Qué tipo de productos suelen cumplirlo?
@obj
- Identificar categorías que suelen ser adecuadas para importadores principiantes.
- Reconocer sus requisitos mínimos.
- Validar que realmente sean «sencillos».
@exp
## Características de un producto para empezar
- **Sin regulaciones complejas**: sin permisos de COFEPRIS, SENASICA, SEDENA ni homologación.
- **Solo NOM de etiquetado general** (o ninguna en la aduana).
- **No eléctrico** o de muy baja complejidad.
- **Resistente**, fácil de transportar y almacenar.
- **Valor medio por kilo** y margen claro.
- **Sin marca de terceros**.
- **Pedido mínimo** pequeño.

## Ejemplos de categorías que suelen encajar (revisa siempre tu fracción)
- Artículos de organización y almacenamiento del hogar (no alimentarios).
- Herramientas manuales simples.
- Accesorios de oficina y papelería no regulada.
- Artículos de jardinería no vivos (macetas, herramientas).
- Accesorios para mascotas no alimentarios.
- Artículos deportivos simples (no eléctricos, no textiles regulados).
- Refacciones mecánicas simples para un nicho que conoces.

## Advertencias
- «Sencillo» no significa «sin requisitos»: casi todo lleva **etiqueta en español** al venderse.
- Algunas categorías parecen sencillas y no lo son: utensilios de cocina que tocan alimentos, juguetes, productos textiles, artículos con baterías.
- Revisa el **arancel 2026** si viene de un país sin tratado.
> Empieza con productos simples, no regulados y sin marca de terceros; aprende el proceso antes de subir de complejidad.
@legal
Verifica cada fracción en SNICE (aranceles y regulaciones) y el Anexo 2.4.1 (NOM en el punto de entrada).
@verif anexoNom aranceles2026
@ej
**El primer producto de Sofía.**
1. Descarta cosméticos (COFEPRIS) para el primer pedido.
2. Elige organizadores de bambú para baño: no eléctricos, sin marca, sin COFEPRIS.
3. Revisa la fracción: etiquetado general; el bambú puede requerir revisar requisitos de SENASICA por ser vegetal procesado (consulta la hoja de requisitos).
4. Pedido piloto de 300 piezas.
@prac
Haz una lista de 10 productos «sencillos» y descarta los que, al revisar la fracción, tengan regulaciones complejas.
@err
- Suponer que un producto es sencillo sin revisar su fracción.
- Elegir productos que tocan alimentos sin revisar requisitos.
- Ignorar el arancel 2026.
@act
De estos, ¿cuál es más sencillo para empezar? (a) termos con sensor de temperatura y batería; (b) ganchos metálicos para colgar; (c) suplementos vitamínicos.
@sol
(b) Ganchos metálicos: no eléctricos, poco regulados. (a) tiene batería y electrónica; (c) requiere COFEPRIS.
@quiz
? ¿Qué característica suele tener un buen producto para empezar?
* Sin regulaciones complejas y sin marca de terceros
- Ser un medicamento
- Tener conectividad Bluetooth
> Para aprender con menos riesgo.
?v Casi todo producto necesita etiqueta en español al venderse.
> Aunque no se exija NOM en la aduana.
? ¿Cuál parece sencillo pero puede no serlo?
* Utensilios de cocina que tocan alimentos
- Ganchos metálicos
- Macetas de barro
> Pueden tener requisitos sanitarios.
? ¿Qué debes revisar siempre, aunque el producto sea sencillo?
* La fracción, sus regulaciones y el arancel vigente
- El horóscopo
- El color de moda
> En SNICE.
?f Un producto sencillo no necesita ninguna revisión.
> Siempre se revisa la fracción.
@res
- Para empezar, busca productos no regulados, simples y sin marca de terceros.
- Ejemplos: organización, herramientas manuales, papelería no regulada.
- Algunos productos parecen sencillos y no lo son.
- Revisa siempre la fracción y el arancel.
- Sube de complejidad cuando domines el proceso.
@glos producto sencillo; pedido piloto
`);

C("19.4", `
@sit Un video en redes promete: «Importa perfumes de marca a precio de fábrica y hazte rico». Sofía duda. ¿Qué productos conviene evitar al empezar?
@obj
- Identificar productos de alto riesgo para principiantes.
- Explicar por qué cada uno es riesgoso.
- Saber cuándo podrían ser viables más adelante.
@exp
## Productos que no conviene importar al empezar
| Producto | Riesgo principal |
|---|---|
| **Réplicas o productos de marca sin autorización** | Piratería: retención, destrucción, multas y delitos |
| **Medicamentos y suplementos** | Registros sanitarios, responsable sanitario, alto riesgo legal |
| **Alimentos y bebidas** | COFEPRIS, SENASICA, NOM-051, caducidad, cadena de frío |
| **Cosméticos** | COFEPRIS, ingredientes permitidos, etiquetado sanitario |
| **Electrónicos con conectividad o baterías de litio** | NOM de seguridad, homologación, transporte de mercancías peligrosas |
| **Juguetes** | Seguridad, advertencias y responsabilidad con niños |
| **Textiles y calzado** | Padrón sectorial, precios estimados, aranceles 2026 altos, etiquetado estricto |
| **Productos usados** | Permisos previos o prohibiciones |
| **Mercancía prohibida** (vapeadores) | Prohibida desde 2026 |
| **Armas, pirotecnia, químicos** | Permisos estrictos y riesgos penales |
| **Productos muy voluminosos y baratos** | El flete y el almacenaje se comen el margen |
| **Productos de temporada muy corta** | Si llegan tarde, pierden valor |

## ¿Nunca?
No necesariamente: muchos de estos productos son grandes negocios para empresas con experiencia, capital y especialistas. La recomendación es **no empezar** con ellos.

## Las promesas de redes sociales
Desconfía de quien promete ganancias rápidas importando marcas, perfumes, celulares o suplementos «sin trámites». Detrás suele haber piratería, contrabando o estafas (módulo 25).
> Empieza lejos de la piratería, los productos de salud y los altamente regulados; llega a ellos cuando tengas experiencia y asesoría especializada.
@legal
Ley Federal de Protección a la Propiedad Industrial; Ley General de Salud; Ley Federal de Sanidad Animal y Vegetal; Ley de Comercio Exterior; Anexo 10 de las RGCE; prohibición de vapeadores (2026).
@verif vapeadores sectores aranceles2026
@ej
**El análisis de Sofía sobre los «perfumes de marca».**
1. Si son originales, el titular de la marca suele tener distribución exclusiva o controles; si son réplicas, es piratería.
2. Además, los perfumes son cosméticos (COFEPRIS) y mercancía peligrosa para el avión (inflamables).
3. Conclusión: no es un producto para empezar.
@prac
Si un producto aparece en esta lista, anota qué requisito te detiene y qué necesitarías para cumplirlo; así decides si vale la pena a futuro.
@err
- Creer en promesas de ganancias rápidas.
- Importar réplicas «porque todos lo hacen».
- Subestimar los requisitos sanitarios.
@act
Para cada producto, escribe el riesgo principal: (a) tenis de marca a muy bajo precio; (b) proteína en polvo; (c) cargadores con batería de litio.
@sol
(a) Piratería. (b) Regulación sanitaria (COFEPRIS). (c) NOM de seguridad y transporte de mercancías peligrosas.
@quiz
? ¿Cuál es el riesgo principal de importar réplicas de marca?
* Piratería: retención, destrucción, multas y delitos
- Un descuento
- Ninguno
> Viola derechos de propiedad industrial.
?v Los textiles y el calzado tienen padrón sectorial y posibles precios estimados.
> Son sectores sensibles.
? ¿Por qué los suplementos no conviene importarlos al empezar?
* Por los requisitos sanitarios y el alto riesgo legal
- Porque no se venden
- Porque son ligeros
> Requieren COFEPRIS.
? ¿Qué hacer ante una promesa de ganancias rápidas importando marcas sin trámites?
* Desconfiar: suele haber piratería, contrabando o estafa
- Invertir de inmediato
- Pedir más productos
> Es una señal de alerta.
?f Los productos regulados nunca pueden ser un buen negocio.
> Pueden serlo con experiencia, capital y especialistas.
@res
- Evita al empezar réplicas, productos de salud, alimentos, cosméticos y electrónicos con conectividad.
- También juguetes, textiles, calzado, usados y prohibidos.
- Pueden ser negocio más adelante con experiencia.
- Desconfía de promesas rápidas.
- Anota qué requisito te detiene.
@glos piratería; producto de alto riesgo
`);

C("19.5", `
@sit Ramiro está seguro de que sus filtros se venderán porque «todos los talleres los usan». Pero no sabe cuántos venderá ni a qué precio compite. Necesita investigar.
@obj
- Estimar la demanda de un producto.
- Analizar a la competencia y sus precios.
- Validar la idea antes de comprar.
@exp
## Demanda
Fuentes para estimar cuánto podrías vender:
- **Tus clientes actuales:** pregúntales cuánto compran y a qué precio.
- **Pedidos anticipados:** cartas de intención o anticipos de clientes.
- **Búsquedas y ventas en línea:** cuántos vendedores hay, cuántas reseñas, qué tan seguido se vende.
- **Estadísticas** (Data México) para el tamaño del mercado.
- **Pruebas pequeñas:** importar un pedido piloto y medir.

## Competencia
Analiza:
| Pregunta | Para qué |
|---|---|
| ¿Quién vende lo mismo? | Conocer a los competidores |
| ¿A qué precio? | Saber si tu costo te permite competir |
| ¿Qué ofrecen además? | Garantía, entrega rápida, crédito |
| ¿De dónde importan? | Si su origen tiene ventaja arancelaria |
| ¿Qué dicen los clientes? | Encontrar quejas que puedas resolver |

## Precio objetivo
Parte del **precio de mercado** y resta: IVA, comisión del canal, tu margen deseado. Lo que queda es el **costo máximo** puesto en bodega que puedes pagar. Si tu costo con el simulador es mayor, el producto no funciona (o necesitas otro proveedor u otro canal).

## Diferenciación
Si compites solo por precio, ganará quien tenga más volumen. Busca diferenciarte: nicho, servicio, garantía, rapidez, marca propia, paquetes.
> Investiga la demanda y la competencia antes de comprar: el precio de mercado define cuánto puedes pagar.
@legal
Ley Federal de Competencia Económica y Ley Federal de Protección al Consumidor (información y publicidad al vender).
@verif iva
@ej
**Ramiro calcula su costo máximo (estimado).**
1. Precio de mercado de un filtro: $180 con IVA.
2. Sin IVA: $155.17.
3. Comisión de su canal (taller distribuidor): 10 % → $139.66 netos.
4. Margen deseado de 30 % sobre el precio: costo máximo = 139.66 × 0.70 = $97.76.
5. Su costo puesto en bodega con T-MEC: $82. Funciona.
@herr C8
@prac
Antes de comprar, consigue al menos tres compromisos de compra o pedidos anticipados de clientes reales.
@err
- Suponer la demanda sin preguntar a clientes.
- Ignorar la comisión del canal y el IVA al comparar precios.
- Competir solo por precio.
@act
Calcula el costo máximo: precio de mercado $500 con IVA, comisión del canal 15 %, margen deseado 35 % sobre el precio.
@sol
Sin IVA: $431.03. Neto de comisión: $366.38. Costo máximo: 366.38 × 0.65 = $238.15.
@quiz
? ¿Qué define cuánto puedes pagar por un producto puesto en bodega?
* El precio de mercado menos IVA, comisión del canal y tu margen
- Lo que te pida el proveedor
- El arancel
> Es el costo máximo.
?n Precio de mercado $500 con IVA, comisión 15 % y margen 35 %. ¿Costo máximo (redondeado)? | 238.15 | 1 | MXN
> 431.03 × 0.85 × 0.65.
?v Los pedidos anticipados de clientes reales validan la demanda.
> Mejor que suposiciones.
? ¿Qué conviene si solo compites por precio?
* Buscar diferenciación: nicho, servicio, garantía, rapidez
- Bajar el precio sin límite
- Ignorar a la competencia
> El volumen favorece a otros.
?f Si todos usan un producto, la demanda para un nuevo importador está garantizada.
> Hay que validarla.
@res
- Estima la demanda con clientes, pedidos, datos y pruebas.
- Analiza competidores, precios y ofertas.
- Calcula el costo máximo desde el precio de mercado.
- Busca diferenciarte.
- Valida antes de comprar.
@glos demanda; competencia; costo máximo; diferenciación
`);

C("19.6", `
@sit Marisol tiene una cotización atractiva de un nuevo producto. Antes de pagar el anticipo, quiere estar segura de que el margen aguanta cambios de tipo de cambio, flete y arancel.
@obj
- Calcular el margen real de un producto importado.
- Probar escenarios pesimistas.
- Decidir si el producto es viable.
@exp
## El cálculo
1. **Costo puesto en bodega por pieza** con el simulador S1 (mercancía, flete, seguro, contribuciones, gastos; menos IVA acreditable).
2. Agrega costos que el simulador no tiene: **certificaciones** prorrateadas, **etiquetado**, **mermas**, **almacenaje en tu bodega**, **comisiones** de venta, **envío al cliente**.
3. Compara con el **precio de venta sin IVA** neto de comisiones.
4. **Margen** = (precio neto − costo total) / precio neto.

## Escenarios
| Escenario | Supuestos |
|---|---|
| Base | Cotizaciones actuales |
| Pesimista | Tipo de cambio +8 %, flete +30 %, arancel al máximo posible, 5 % de merma |
| Optimista | Descuento por volumen, flete menor |
Si el escenario **pesimista** sigue dejando un margen positivo razonable, el producto es robusto.

## Señales para no comprar
- Margen base menor a 20 %.
- Margen pesimista negativo.
- Dependencia total de un tipo de cambio favorable.
- Costos de certificación que no se recuperan con el volumen esperado.
> Si el escenario pesimista no te deja margen, el producto no es viable todavía.
@legal
Las cifras dependen de tasas y cuotas vigentes: verifica IGI, DTA, IVA y prevalidación en las fuentes oficiales.
@verif iva dtaMillar prevalidacion tcEjemplo
@herr S1
@ej
**Escenarios de Marisol (estimados).**
1. Base: costo $453, precio neto $698 → margen 35 %.
2. Pesimista: tipo de cambio 20.00, flete 3,250 USD, arancel 35 % → costo ≈ $545 → margen 22 %.
3. Optimista: descuento de 5 % → costo ≈ $436 → margen 38 %.
4. Decide comprar: incluso en el pesimista conserva margen.
@prac
Guarda en el simulador tres escenarios (base, pesimista y optimista) y compáralos lado a lado antes de cada decisión de compra.
@err
- Calcular solo el escenario optimista.
- Olvidar costos posteriores a la importación.
- No considerar mermas.
@act
Con el simulador, crea el escenario pesimista de tu producto (tipo de cambio +8 %, flete +30 %) y calcula su margen.
@sol
Depende del producto. Si el margen pesimista es negativo o muy bajo, renegocia precio, flete o canal antes de comprar.
@quiz
? ¿Qué escenario determina si un producto es robusto?
* El pesimista
- Solo el optimista
- Ninguno
> Si aguanta lo malo, es viable.
?n Precio neto $698 y costo $545. ¿Margen sobre el precio (%)? | 21.92 | 1 | %
> (698 − 545) / 698 × 100.
?v Las certificaciones y el etiquetado deben prorratearse en el costo por pieza.
> No están en el simulador por defecto.
? ¿Qué señal indica no comprar?
* Margen pesimista negativo
- Margen base de 40 %
- Proveedor verificado
> El producto no aguanta riesgos.
?f El tipo de cambio no afecta el margen de un producto importado.
> Lo afecta directamente.
@res
- Calcula el costo total por pieza, no solo el del pedimento.
- Compara con el precio neto sin IVA ni comisiones.
- Prueba escenarios base, pesimista y optimista.
- No compres si el pesimista no deja margen.
- Usa el simulador para guardar escenarios.
@glos margen; escenario pesimista; merma
`);

C("19.7", `
@sit Sofía quiere vender las cremas con su propia marca, «Sofía Natural». El proveedor le dice que la marca ya está registrada en México por otra empresa. ¿Qué debe hacer?
@obj
- Entender la importancia de la propiedad intelectual al importar.
- Registrar tu marca y evitar infringir derechos de terceros.
- Conocer las medidas en frontera contra la piratería.
@exp
## Marcas
Una **marca** registrada da a su titular el derecho exclusivo de usarla para ciertos productos en México. El registro se hace ante el **Instituto Mexicano de la Propiedad Industrial (IMPI)**. Antes de usar una marca:
1. **Búsqueda** en las bases del IMPI.
2. **Solicitud** de registro en la clase de productos correspondiente.
3. Seguimiento hasta obtener el registro.

## Riesgos de infringir
- Importar productos con una marca registrada por otro **sin autorización** puede considerarse **piratería** o infracción.
- La autoridad aduanera, a solicitud del titular o por orden del IMPI, puede **retener** la mercancía en la aduana.
- Puede haber **multas**, **destrucción** de la mercancía y acciones penales.

## Productos originales de marca
Incluso productos originales pueden tener restricciones de distribución. Antes de importar productos de marca, confirma con el titular o su distribuidor autorizado.

## Diseños y patentes
Los **diseños industriales** y las **patentes** también se protegen. Copiar un diseño protegido puede ser una infracción.

## Tu marca propia
Si vendes con marca propia, regístrala **antes** de imprimir etiquetas y empaques. Así proteges tu inversión.
> Registra tu marca antes de producir y no importes marcas ajenas sin autorización.
@legal
Ley Federal de Protección a la Propiedad Industrial (2020). Ley Aduanera, art. 148 y disposiciones sobre suspensión de libre circulación de mercancías por infracción de derechos de propiedad industrial.
@ej
**La marca de Sofía.**
1. Busca en el IMPI: «Sofía Natural» ya existe en la clase de cosméticos.
2. Elige otra marca, verifica que esté libre y solicita el registro.
3. Espera a tener la solicitud presentada antes de imprimir los empaques.
4. Pide al proveedor que no venda productos con su marca a otros (cláusula en el contrato).
@prac
Incluye en tu contrato con el proveedor que tu marca y diseños son tuyos y que no puede producirlos para otros.
@err
- Imprimir empaques antes de verificar la marca.
- Importar productos de marca ajena sin autorización.
- Copiar diseños protegidos.
@act
Ordena los pasos para usar una marca propia: imprimir empaques, buscar en el IMPI, solicitar registro, pedir al proveedor confidencialidad.
@sol
Buscar en el IMPI → solicitar registro → pedir al proveedor confidencialidad (contrato) → imprimir empaques.
@quiz
? ¿Ante quién se registra una marca en México?
* Ante el IMPI
- Ante la ANAM
- Ante COFEPRIS
> Instituto Mexicano de la Propiedad Industrial.
?o Ordena los pasos para usar tu marca
~ Buscar disponibilidad en el IMPI
~ Solicitar el registro
~ Pactar confidencialidad con el proveedor
~ Imprimir empaques y etiquetas
> Así proteges tu inversión.
?v La aduana puede retener mercancía que infringe derechos de propiedad industrial.
> A solicitud del titular o por orden del IMPI.
? ¿Qué riesgo hay al copiar un diseño industrial protegido?
* Cometer una infracción con multas y retención
- Ninguno
- Un descuento
> Los diseños se protegen.
?f Si un producto es original, siempre puede importarse libremente sin preguntar al titular.
> Puede haber restricciones de distribución.
@res
- Las marcas se registran ante el IMPI.
- Importar marcas ajenas sin autorización puede ser piratería.
- La aduana puede retener mercancía infractora.
- Diseños y patentes también se protegen.
- Registra tu marca antes de producir.
@glos IMPI; marca registrada; diseño industrial; piratería
`);

C("19.8", `
@sit Marisol, antes de un contenedor completo de un producto nuevo, decide hacer un «pedido piloto». ¿Cómo diseñarlo para aprender sin arriesgar demasiado?
@obj
- Diseñar una importación piloto.
- Definir qué medir y cuándo escalar.
- Evitar errores de un piloto mal planteado.
@exp
## Para qué sirve
Un **pedido piloto** es una importación pequeña para probar: el **proveedor** (calidad, cumplimiento), el **proceso** (documentos, despacho, tiempos), el **mercado** (ventas, precio, reacción) y los **costos reales**.

## Cómo diseñarlo
1. **Cantidad:** la mínima que te dé información útil y que el proveedor acepte (a veces se negocia por encima del pedido mínimo en precio).
2. **Modo de envío:** consolidado o aéreo, según el producto.
3. **Régimen:** importación formal si planeas escalar (para probar el proceso completo); paquetería solo si es una prueba muy pequeña.
4. **Cumplimiento completo:** NOM, etiquetado y requisitos como si fuera un pedido grande.
5. **Medición:** define indicadores antes de vender.

## Qué medir
| Indicador | Meta ejemplo |
|---|---|
| Defectos o devoluciones | Menos de 2 % |
| Cumplimiento de fechas del proveedor | ± 5 días |
| Costo real por pieza frente al estimado | Diferencia menor al 10 % |
| Velocidad de venta | 70 % vendido en 60 días |
| Margen real | Igual o mayor al planeado |

## Cuándo escalar
Si los indicadores se cumplen, escala gradualmente (por ejemplo, de consolidado a contenedor de 20 pies). Si no, corrige o descarta.
> El piloto cuesta un poco más por pieza, pero te ahorra perder mucho en un contenedor equivocado.
@legal
Aplica el mismo marco legal que cualquier importación: padrón, regulaciones, NOM y contribuciones.
@ej
**El piloto de Marisol (estimado).**
1. 300 organizadores en carga consolidada.
2. Costo por pieza 18 % más alto que en contenedor, por los gastos fijos.
3. Resultados: 1 % de defectos, llegó 3 días tarde, costo real 6 % arriba del estimado, 80 % vendido en 45 días.
4. Decide escalar a un contenedor de 20 pies con el mismo proveedor.
@prac
Escribe tus indicadores y metas antes de que llegue el piloto; así decides con datos y no con entusiasmo.
@err
- Hacer el piloto por paquetería y luego descubrir problemas en la importación formal.
- No definir qué medir.
- Escalar demasiado rápido.
@act
Define tres indicadores y sus metas para el piloto de tu producto.
@sol
Por ejemplo: defectos menores a 2 %, costo real dentro de ±10 % del estimado y 70 % vendido en 60 días.
@quiz
? ¿Para qué sirve un pedido piloto?
* Para probar proveedor, proceso, mercado y costos con poco riesgo
- Para evitar pagar impuestos
- Para no cumplir NOM
> Se cumple todo como en un pedido grande.
?v Un pedido piloto suele costar más por pieza por los gastos fijos.
> Pero reduce el riesgo.
? ¿Qué conviene definir antes del piloto?
* Los indicadores y sus metas
- El color del almacén
- Nada
> Para decidir con datos.
? Si el piloto cumple los indicadores, ¿qué conviene?
* Escalar gradualmente
- Comprar diez contenedores de inmediato
- Cambiar de producto
> Paso a paso.
?f El pedido piloto puede omitir la NOM porque es pequeño.
> Debe cumplir todo.
@res
- El piloto prueba proveedor, proceso, mercado y costos.
- Cumple todos los requisitos como en un pedido grande.
- Define indicadores y metas antes.
- Escala gradualmente si los cumples.
- Cuesta más por pieza pero reduce el riesgo.
@glos pedido piloto; indicadores
`);

Q("M19", `
? ¿Qué categoría suele ser de alto riesgo para empezar?
* Alimentos y cosméticos
- Herramientas manuales simples
- Ganchos metálicos
> Por los requisitos sanitarios.
?v El costo máximo que puedes pagar se calcula desde el precio de mercado.
> Restando IVA, comisiones y margen.
? ¿Ante quién registras tu marca?
* El IMPI
- La ANAM
- La naviera
> Antes de imprimir empaques.
? ¿Qué escenario debe dejar margen para comprar?
* El pesimista
- Solo el optimista
- Ninguno
> Así el producto es robusto.
?f Las estadísticas de importación garantizan tus ventas.
> Solo orientan.
`);
