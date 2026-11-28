// Módulo 18. Permisos especiales y mercancías prohibidas.
C("18.1", `
@sit Sofía quiere ampliar su catálogo: cosméticos, té, semillas de chía, cremas con aceite de coco y unas figuras de madera tallada. Cada producto parece tener una autoridad distinta.
@obj
- Ubicar qué dependencia regula cada tipo de mercancía.
- Usar una ruta de consulta rápida por producto.
- Prever combinaciones de requisitos.
@exp
## Mapa rápido
| Si tu producto es… | Revisa… |
|---|---|
| Alimento, bebida, suplemento, cosmético, medicamento, dispositivo médico, plaguicida, sustancia tóxica, precursor químico | **COFEPRIS** (Secretaría de Salud) |
| Animal, producto de origen animal, planta, semilla, fruta, grano, madera, embalaje de madera | **SADER / SENASICA** |
| Especie silvestre o sus partes, producto forestal, residuo peligroso, sustancia que afecta la capa de ozono | **SEMARNAT** |
| Arma, munición, explosivo, ciertas sustancias químicas | **SEDENA** |
| Hidrocarburos, petrolíferos, petroquímicos | **Sector energía** (permisos de importación de la Secretaría de Energía y su comisión reguladora) |
| Equipo de telecomunicaciones | **Autoridad de telecomunicaciones** (homologación) |
| Bienes arqueológicos, históricos o artísticos | **Cultura (INAH, INBAL)** |
| Material radiactivo o nuclear | **Autoridad de seguridad nuclear** |
| Mercancía usada, sensible, sujeta a cupo | **Secretaría de Economía** |

## Combinaciones frecuentes
- Un **alimento de origen animal** puede requerir SENASICA (zoosanitario) y COFEPRIS (sanitario y etiquetado).
- Una **planta** viva puede requerir SENASICA (fitosanitario) y, si es especie protegida, SEMARNAT.
- Un **cosmético** con ingredientes vegetales: COFEPRIS y etiquetado; ingredientes de especies protegidas, además, SEMARNAT.

## Ruta de consulta
1. Fracción y NICO.
2. SNICE: regulaciones por fracción.
3. Portal o módulo de consulta de la dependencia (por ejemplo, el módulo de requisitos de SENASICA por producto y país).
4. Ventanilla única para trámites.
5. Confirmación con tu agente aduanal.
> Antes de comprar, identifica todas las autoridades que tocan tu producto; muchas veces son dos o tres.
@legal
Ley de Comercio Exterior; Ley General de Salud; Ley Federal de Sanidad Vegetal; Ley Federal de Sanidad Animal; Ley General de Desarrollo Forestal Sustentable; Ley General del Equilibrio Ecológico y la Protección al Ambiente; Ley Federal de Armas de Fuego y Explosivos; leyes del sector energía.
@ej
**El catálogo de Sofía.**
1. Cosméticos: COFEPRIS y etiquetado.
2. Té: COFEPRIS (alimento) y SENASICA (vegetal), según la presentación.
3. Semillas de chía: SENASICA (fitosanitario) y COFEPRIS si es alimento envasado.
4. Cremas con aceite de coco: COFEPRIS.
5. Figuras de madera: SENASICA (madera) y, si fueran de especie protegida, SEMARNAT.
@prac
Haz una matriz producto–autoridad–requisito–documento para todo tu catálogo y actualízala cada semestre.
@err
- Revisar solo una autoridad.
- No considerar el embalaje de madera.
- Suponer que productos «naturales» no tienen requisitos.
@act
Indica las autoridades: (a) queso de Francia; (b) bonsái de Japón; (c) aceite esencial en frasco; (d) pistola de aire de alta potencia.
@sol
(a) SENASICA y COFEPRIS. (b) SENASICA (y SEMARNAT si es especie protegida). (c) COFEPRIS. (d) SEDENA (según sus características) y lo que indiquen las regulaciones de la fracción.
@quiz
? ¿Qué autoridad regula los productos de origen animal en su sanidad?
* SADER / SENASICA
- SEDENA
- La Profeco
> Además, COFEPRIS si es alimento.
?v Un mismo producto puede requerir permisos de dos o más autoridades.
> Por ejemplo, alimento de origen animal.
? ¿Qué autoridad regula especies silvestres protegidas?
- COFEPRIS
* SEMARNAT
- La naviera
> Incluye el comercio internacional de especies.
? ¿Qué conviene revisar después de SNICE?
* El portal o módulo de consulta de la dependencia
- El precio en una tienda
- El clima del país de origen
> Por producto y país.
?f Los productos «naturales» nunca tienen requisitos de importación.
> Muchos tienen requisitos sanitarios o fitosanitarios.
@res
- Cada tipo de producto tiene una o varias autoridades.
- COFEPRIS, SENASICA, SEMARNAT, SEDENA, energía, telecomunicaciones, cultura y Economía.
- Las combinaciones son frecuentes.
- Usa SNICE, los portales de cada dependencia y la ventanilla única.
- Confirma con tu agente.
@glos mapa de autoridades; COFEPRIS; SENASICA; SEMARNAT; SEDENA
`);

C("18.2", `
@sit Sofía va a importar cremas de Corea. Su agente le pregunta: «¿Tienes aviso de funcionamiento? ¿Revisaste si tus productos necesitan permiso sanitario de importación o solo cumplir el etiquetado?». Ella no sabía nada de COFEPRIS.
@obj
- Conocer el papel de COFEPRIS en las importaciones.
- Distinguir aviso de funcionamiento, permiso sanitario previo de importación y registro sanitario.
- Planear la importación de alimentos, cosméticos y productos para la salud.
@exp
## Qué regula
La **Comisión Federal para la Protección contra Riesgos Sanitarios (COFEPRIS)** regula productos que pueden afectar la salud: alimentos, bebidas, suplementos, cosméticos, productos de aseo, medicamentos, dispositivos médicos, plaguicidas, sustancias tóxicas, precursores químicos, tabaco y otros.

## Figuras principales
| Figura | Qué es | Para quién |
|---|---|---|
| **Aviso de funcionamiento** | Aviso a la autoridad de que el establecimiento realiza actividades con productos regulados | Importadores y comercializadores de ciertos productos (alimentos, cosméticos, etc.) |
| **Permiso sanitario previo de importación** | Autorización por operación o por periodo para importar ciertos productos | Según la fracción y el producto (por ejemplo, ciertos medicamentos, materias primas, algunos alimentos, muestras) |
| **Registro sanitario** | Autorización para comercializar ciertos productos (por ejemplo, medicamentos y dispositivos médicos) | Productos de mayor riesgo |
| **Etiquetado sanitario** | Requisitos de información en la etiqueta | Alimentos, cosméticos, productos de aseo |

## Según el producto
- **Cosméticos:** en general, aviso de funcionamiento, etiquetado sanitario y cumplimiento de especificaciones (ingredientes permitidos); algunos casos requieren permisos.
- **Alimentos y bebidas:** aviso de funcionamiento, etiquetado (NOM-051), especificaciones sanitarias y, según el producto y origen, permisos o certificados.
- **Medicamentos y dispositivos médicos:** registro sanitario y permisos; requisitos estrictos y responsable sanitario.
- **Suplementos:** reglas propias; cuidado con productos que en otros países se venden libremente.

## Trámites
Se presentan ante COFEPRIS por sus medios electrónicos y la ventanilla única, conforme a las fichas de trámite vigentes. En 2026 COFEPRIS avanzó en la digitalización de avisos y registros. Los tiempos van de días a meses.
!! Los requisitos sanitarios dependen del producto exacto, su fracción y su uso. Consulta la ficha vigente y, para productos de salud, a un especialista regulatorio.
> Si tu producto se come, se bebe, se unta, cura o desinfecta, revisa COFEPRIS antes de comprarlo.
@legal
Ley General de Salud; Reglamento de Control Sanitario de Productos y Servicios; Reglamento de Insumos para la Salud; acuerdos de la Secretaría de Salud sobre fracciones sujetas a regulación sanitaria publicados en el DOF.
@ej
**Las cremas de Sofía.**
1. Presenta el aviso de funcionamiento de su establecimiento como importadora y comercializadora de cosméticos.
2. Verifica que los ingredientes estén permitidos en México.
3. Prepara la etiqueta sanitaria en español con los datos exigidos.
4. Su agente revisa en la fracción si se requiere algún permiso adicional para la importación.
5. Para unas cremas con «acción terapéutica», le advierten que podrían considerarse medicamento: decide no importarlas.
@prac
Pide al proveedor la fórmula completa (INCI para cosméticos) y fichas técnicas: COFEPRIS y tu agente las necesitarán.
@err
- Importar suplementos o productos «medicinales» como si fueran cosméticos.
- Olvidar el aviso de funcionamiento.
- Ingredientes prohibidos o restringidos en México.
@act
¿Qué figura de COFEPRIS es probable? (a) cremas humectantes; (b) un medicamento para la presión; (c) galletas.
@sol
(a) Aviso de funcionamiento y etiquetado sanitario (más revisión de ingredientes). (b) Registro sanitario y permisos estrictos. (c) Aviso de funcionamiento, NOM-051 y especificaciones sanitarias.
@quiz
? ¿Qué regula COFEPRIS?
* Productos que pueden afectar la salud: alimentos, cosméticos, medicamentos, entre otros
- Armas
- Especies silvestres
> Es parte de la Secretaría de Salud.
?v Los medicamentos requieren registro sanitario para comercializarse.
> Además de otros permisos.
? ¿Qué es el aviso de funcionamiento?
* El aviso a COFEPRIS de que el establecimiento realiza actividades con productos regulados
- Un tipo de pedimento
- Un permiso de SEDENA
> Para importadores y comercializadores de ciertos productos.
? ¿Qué riesgo hay con cremas que anuncian «acción terapéutica»?
* Que se consideren medicamento y requieran registro sanitario
- Ninguno
- Que paguen menos IVA
> El uso declarado cambia la regulación.
?f Todos los cosméticos importados requieren registro sanitario de medicamento.
> En general requieren aviso y etiquetado, no registro de medicamento.
@res
- COFEPRIS regula alimentos, cosméticos, medicamentos y otros productos de riesgo sanitario.
- Figuras: aviso de funcionamiento, permiso sanitario de importación, registro sanitario, etiquetado.
- Los requisitos dependen del producto y su uso.
- Medicamentos y dispositivos son los más estrictos.
- Pide fórmulas y fichas técnicas al proveedor.
@glos COFEPRIS; aviso de funcionamiento; permiso sanitario previo de importación; registro sanitario
`);

C("18.3", `
@sit Sofía quiere importar semillas de chía de Perú y miel de Canadá. Su agente le pide consultar «la hoja de requisitos de SENASICA» para cada producto y país.
@obj
- Conocer el papel de SENASICA en las importaciones.
- Consultar requisitos fitosanitarios y zoosanitarios por producto y país.
- Conocer la inspección en el punto de entrada y los embalajes de madera.
@exp
## Qué regula
El **Servicio Nacional de Sanidad, Inocuidad y Calidad Agroalimentaria (SENASICA)**, de la Secretaría de Agricultura y Desarrollo Rural (SADER), protege la **sanidad vegetal, animal, acuícola y pesquera** y la **inocuidad** agroalimentaria.

## Requisitos por producto y país
SENASICA publica **módulos de consulta** donde, con el producto y el país de origen, obtienes la **hoja de requisitos**: fitosanitarios (vegetales) o zoosanitarios (animales). Pueden incluir:
- **Certificado fitosanitario** o **zoosanitario** internacional del país de origen.
- Tratamientos (fumigación, temperatura) o condiciones de producción.
- Prohibiciones si el país tiene ciertas plagas o enfermedades.
- **Certificado de importación** expedido por SENASICA y **inspección** en el punto de entrada.
El mismo producto puede tener requisitos distintos según el país.

## Inspección en el punto de entrada
En puertos, aeropuertos y cruces hay oficinas de inspección de SENASICA. La mercancía regulada se revisa (documentos, muestreo, en algunos casos análisis) antes del despacho aduanero.

## Embalajes de madera
Las tarimas, cajas y calzas de madera de **cualquier** importación deben estar **tratadas** y **marcadas** conforme a la norma internacional (NIMF 15). Si no, pueden rechazarse o requerir tratamiento.
> Para productos agropecuarios, el requisito depende del producto y del país: consulta la hoja de requisitos antes de comprar.
@legal
Ley Federal de Sanidad Vegetal, Ley Federal de Sanidad Animal y sus reglamentos; acuerdos de la SADER sobre mercancías sujetas a regulación; normas sobre embalaje de madera (NIMF 15).
@ej
**Las importaciones de Sofía.**
1. Chía de Perú: la hoja de requisitos pide certificado fitosanitario del país de origen, libre de suelo y plagas, e inspección en el punto de entrada.
2. Miel de Canadá: hoja de requisitos zoosanitarios con certificado sanitario del país de origen.
3. Ambos productos, además, cumplen requisitos de COFEPRIS si son alimentos para venta.
4. Las tarimas vienen marcadas con el sello de tratamiento.
@prac
Consulta la hoja de requisitos de SENASICA antes de cerrar la compra y compártela con tu proveedor: él debe tramitar el certificado en su país.
@err
- Suponer que los requisitos son iguales para todos los países.
- Olvidar el certificado del país de origen.
- Usar tarimas sin tratamiento.
@act
¿Qué documento del país de origen suele exigir SENASICA para unas plantas ornamentales?
@sol
Un certificado fitosanitario internacional del país de origen, además de cumplir la hoja de requisitos y la inspección en el punto de entrada.
@quiz
? ¿Qué protege SENASICA?
* La sanidad vegetal, animal, acuícola y pesquera y la inocuidad agroalimentaria
- La seguridad eléctrica
- Las marcas registradas
> Depende de la SADER.
?v Un mismo producto agrícola puede tener requisitos distintos según el país de origen.
> Por la situación sanitaria de cada país.
? ¿Qué es la hoja de requisitos de SENASICA?
* El documento que indica los requisitos fito o zoosanitarios por producto y país
- Una factura
- Un BL
> Se obtiene en su módulo de consulta.
? ¿Qué norma deben cumplir los embalajes de madera?
* La NIMF 15
- La NOM-051
- La NOM-050
> Tratamiento y marca.
?f Las tarimas de madera sin tratamiento siempre se aceptan.
> Pueden rechazarse o requerir tratamiento.
@res
- SENASICA regula la sanidad agropecuaria y la inocuidad.
- Sus requisitos dependen del producto y del país.
- Suelen pedir certificado del país de origen e inspección en el punto de entrada.
- Los embalajes de madera deben cumplir la NIMF 15.
- Consulta la hoja de requisitos antes de comprar.
@glos SENASICA; hoja de requisitos; certificado fitosanitario; certificado zoosanitario; NIMF 15
`);

C("18.4", `
@sit Un proveedor ofrece a Sofía cremas con extracto de una orquídea silvestre y bolsos con piel de pitón. Su agente le advierte: «Revisa CITES y SEMARNAT antes de nada».
@obj
- Conocer el papel de SEMARNAT en las importaciones.
- Explicar qué es la CITES y cómo afecta a especies y sus productos.
- Identificar otros productos ambientales regulados.
@exp
## Qué regula
La **Secretaría de Medio Ambiente y Recursos Naturales (SEMARNAT)** regula, entre otros:
- **Especies de flora y fauna silvestres**, vivas o sus partes y derivados (pieles, maderas preciosas, extractos).
- **Productos y subproductos forestales** (madera, carbón vegetal, ciertos productos de madera).
- **Residuos peligrosos** y su movimiento transfronterizo.
- **Sustancias que agotan la capa de ozono** y otros químicos regulados.

## La CITES
La **Convención sobre el Comercio Internacional de Especies Amenazadas de Fauna y Flora Silvestres (CITES)** clasifica especies en **apéndices**:
- **Apéndice I:** especies en peligro de extinción; su comercio está prácticamente prohibido salvo excepciones.
- **Apéndice II:** comercio permitido con **permisos** que demuestren que no perjudica a la especie.
- **Apéndice III:** especies protegidas por algún país que pide cooperación.
Importar productos de especies CITES requiere **permisos o certificados CITES** del país exportador y, en México, la autorización correspondiente de SEMARNAT. La inspección la realiza la autoridad ambiental competente (por ejemplo, la PROFEPA en puntos de entrada).

## Riesgos
Importar sin permiso productos de especies protegidas puede implicar **decomiso**, **multas** y **delitos ambientales**.
> Si tu producto contiene partes de animales o plantas silvestres, revisa la CITES antes de comprar.
@legal
Ley General del Equilibrio Ecológico y la Protección al Ambiente; Ley General de Vida Silvestre; Ley General de Desarrollo Forestal Sustentable; Ley General para la Prevención y Gestión Integral de los Residuos; Convención CITES; Código Penal Federal (delitos ambientales).
@ej
**La decisión de Sofía.**
1. Cremas con extracto de orquídea silvestre: verifica si la especie está en la CITES; si es Apéndice II, se necesitan permisos y trazabilidad del proveedor.
2. Bolsos de piel de pitón: especie en la CITES; requiere permisos del país exportador y autorización en México.
3. Decide no importar los bolsos y pedir al proveedor de cremas una alternativa con ingredientes cultivados y documentados.
@prac
Pide a tus proveedores declaración y evidencia del origen de ingredientes de especies vegetales o animales.
@err
- Pensar que «extracto» o «piel curtida» no están regulados.
- Comprar a proveedores sin permisos CITES.
- Ignorar productos forestales y residuos.
@act
¿Requiere revisar CITES y SEMARNAT? (a) Reloj con correa de piel de cocodrilo; (b) camiseta de algodón; (c) muebles de madera tropical.
@sol
(a) Sí. (b) No. (c) Sí: productos forestales y, si es especie protegida, CITES.
@quiz
? ¿Qué es la CITES?
* Una convención internacional que regula el comercio de especies amenazadas
- Un tipo de contenedor
- Una NOM de etiquetado
> Clasifica especies en apéndices.
?v Las especies del Apéndice II pueden comerciarse con permisos.
> El Apéndice I está prácticamente prohibido.
? ¿Qué dependencia regula los residuos peligrosos?
- COFEPRIS
* SEMARNAT
- La Profeco
> Incluido su movimiento transfronterizo.
? ¿Qué riesgo hay al importar sin permiso productos de especies protegidas?
* Decomiso, multas y delitos ambientales
- Ninguno
- Un descuento
> Además de la pérdida de la mercancía.
?f Un extracto vegetal nunca está regulado por la CITES.
> Puede estarlo si proviene de una especie listada.
@res
- SEMARNAT regula vida silvestre, productos forestales, residuos y ciertas sustancias.
- La CITES clasifica especies en tres apéndices.
- Productos de especies CITES requieren permisos.
- Sin permisos hay decomiso, multas y delitos.
- Pide evidencia del origen de ingredientes silvestres.
@glos SEMARNAT; CITES; apéndices CITES; PROFEPA
`);

C("18.5", `
@sit Un cliente pide a Ramiro importar miras telescópicas y unos rifles de aire. Su agente le dice: «Eso pasa por la SEDENA; no es como importar refacciones».
@obj
- Conocer el papel de la SEDENA en importaciones.
- Identificar mercancías bajo su control.
- Entender que los permisos son estrictos y no para cualquier importador.
@exp
## Qué controla
La **Secretaría de la Defensa Nacional (SEDENA)** controla, conforme a la Ley Federal de Armas de Fuego y Explosivos:
- **Armas de fuego**, sus partes, accesorios y **municiones**.
- **Explosivos** y artificios (incluidos ciertos fuegos artificiales).
- Ciertas **sustancias químicas** relacionadas con explosivos.
- Algunos **equipos** y accesorios relacionados (según las listas aplicables).

## Permisos
La importación requiere **permisos** expedidos por la SEDENA, que se otorgan a personas y empresas que cumplen requisitos estrictos (registro, uso legítimo, almacenamiento seguro). Además, estas mercancías suelen estar en el **padrón de sectores específicos**.

## Para un importador pequeño
En la práctica, **no** es un giro para principiantes. Muchos artículos que parecen inofensivos (algunas réplicas, ciertos accesorios, fuegos artificiales) pueden estar regulados. Consulta la fracción antes de cualquier oferta.

## Riesgos
Introducir estas mercancías sin permiso puede constituir **delitos graves** con penas de prisión.
> Armas, municiones y explosivos son un régimen aparte: permisos de la SEDENA, requisitos estrictos y riesgos penales.
@legal
Ley Federal de Armas de Fuego y Explosivos y su reglamento. Acuerdos sobre mercancías sujetas a regulación de la SEDENA. RGCE, Anexo 10 (sectores de armas y explosivos).
@verif sectores
@ej
**La respuesta de Ramiro.**
1. Consulta las fracciones: tanto las miras como algunos rifles de aire pueden estar regulados según sus características.
2. No tiene permisos ni infraestructura de almacenamiento seguro.
3. Declina el pedido y recomienda al cliente un importador autorizado.
@prac
Ante cualquier mercancía relacionada con armas, explosivos o pirotecnia, consulta primero la fracción y a tu agente; si requiere SEDENA, evalúa si realmente puedes cumplir.
@err
- Importar fuegos artificiales sin permiso.
- Pensar que las réplicas o accesorios nunca están regulados.
- Aceptar pedidos de clientes sin revisar la regulación.
@act
¿Probablemente regulado por la SEDENA? (a) cartuchos de escopeta; (b) fuegos artificiales; (c) una funda de tela para celular.
@sol
(a) Sí. (b) Sí. (c) No.
@quiz
? ¿Qué ley rige el control de armas y explosivos?
* La Ley Federal de Armas de Fuego y Explosivos
- La Ley del IVA
- La Ley de Infraestructura de la Calidad
> La aplica la SEDENA.
?v Los fuegos artificiales pueden requerir permiso de la SEDENA.
> Son artificios explosivos.
? ¿Qué riesgo hay al introducir armas sin permiso?
* Delitos graves con penas de prisión
- Solo una advertencia
- Ninguno
> Es un régimen estricto.
? ¿Es un giro recomendable para principiantes?
- Sí, es sencillo
* No, por los permisos estrictos y riesgos
- Solo si es barato
> Requiere infraestructura y registros.
?f Cualquier persona con padrón general puede importar municiones.
> Se requieren permisos de la SEDENA y padrón sectorial.
@res
- La SEDENA controla armas, municiones, explosivos y ciertas sustancias.
- Se requieren permisos estrictos y, a menudo, padrón sectorial.
- Muchos artículos aparentemente inofensivos están regulados.
- No es un giro para principiantes.
- Hay riesgos penales graves.
@glos SEDENA; armas y explosivos; pirotecnia
`);

C("18.6", `
@sit Un conocido le propone a Ramiro importar diésel de Texas «porque sale más barato». Su agente le advierte que es uno de los sectores más vigilados del país.
@obj
- Conocer los permisos de importación de hidrocarburos y petrolíferos.
- Entender por qué es un sector de alto control.
- Identificar los riesgos legales.
@exp
## Qué se regula
La importación de **hidrocarburos, petrolíferos y petroquímicos** (gasolina, diésel, turbosina, gas licuado, combustóleo, entre otros) requiere **permisos de importación** del sector energía y, para su comercialización, **permisos** de la autoridad reguladora. Estos productos también:
- Causan **IEPS** (cuotas por litro).
- Están en el **padrón de sectores específicos** (hidrocarburos y combustibles).
- Tienen controles de volumen, calidad y medición.

## Por qué tanto control
El contrabando de combustibles (conocido como «huachicol fiscal») ha sido un foco de evasión importante. La reforma a la Ley Aduanera de 2026 reforzó los controles, las sanciones y las facultades para revisar estas operaciones.

## Estructura institucional
En 2025 se transformaron órganos reguladores del sector energía. Verifica qué autoridad otorga hoy cada permiso (importación y comercialización) y sus requisitos.

## Para un importador pequeño
No es un giro para principiantes: requiere permisos, infraestructura de almacenamiento, medición y cumplimiento fiscal estricto. Importar combustibles sin permisos o declarar otra mercancía es un delito grave.
> Combustibles = permisos de energía, IEPS, padrón sectorial y vigilancia reforzada. No es un negocio informal.
@legal
Ley del Sector Hidrocarburos y leyes del sector energía (reformadas en 2025). Ley del IEPS (combustibles). Ley Aduanera (reforma 2026). RGCE, Anexo 10 (sector hidrocarburos y combustibles).
@verif sectores
@ej
**La respuesta de Ramiro.** Revisa con su agente: necesitaría permiso de importación del sector energía, permiso de comercialización, padrón sectorial, pago de IEPS e infraestructura de almacenamiento. Concluye que no puede ni debe hacerlo y rechaza la propuesta.
@prac
Desconfía de ofertas de «combustible barato importado»: con frecuencia esconden contrabando o declaraciones falsas.
@err
- Pensar que con pagar el IVA basta.
- Declarar combustibles como «aceites» u otra mercancía.
- Participar como prestanombres en importaciones de combustibles.
@act
Menciona cuatro requisitos o cargas que tiene la importación de diésel.
@sol
Permiso de importación del sector energía, permiso de comercialización, padrón de sectores específicos (hidrocarburos y combustibles) y pago de IEPS (además de IVA y controles de medición).
@quiz
? ¿Qué impuesto especial causa la importación de combustibles?
* IEPS
- ISAN
- Predial
> Con cuotas por litro.
?v Los hidrocarburos y combustibles son un sector específico del padrón.
> Requieren padrón sectorial.
? ¿Por qué el sector es de alto control?
* Por el contrabando y la evasión en combustibles
- Porque no pagan impuestos
- Porque nadie los importa
> La reforma de 2026 reforzó los controles.
? ¿Qué se necesita para importar combustibles?
* Permisos del sector energía, padrón sectorial y cumplimiento fiscal
- Solo el padrón general
- Una factura simple
> Además de infraestructura.
?f Declarar diésel como «aceite industrial» es una forma legal de importarlo.
> Es un dato falso y puede ser delito.
@res
- Los combustibles requieren permisos del sector energía.
- Causan IEPS y requieren padrón sectorial.
- Son uno de los sectores más vigilados.
- La reforma de 2026 reforzó controles y sanciones.
- No es un giro para principiantes.
@glos hidrocarburos; petrolíferos; permiso de importación de energía
`);

C("18.7", `
@sit Sofía encuentra en un viaje una figura precolombina «antigua» en venta y unas boquillas de riego de un proveedor de Israel. Le advierten que ambas cosas tienen reguladores que no conocía.
@obj
- Conocer otras autoridades que regulan importaciones: cultura, agua, telecomunicaciones, seguridad nuclear y salud (precursores).
- Identificar ejemplos de mercancías reguladas por ellas.
- Prever requisitos poco conocidos.
@exp
## Otras autoridades
| Autoridad | Ejemplos de lo que regula |
|---|---|
| **Cultura (INAH, INBAL)** | Bienes arqueológicos, históricos y artísticos; la importación y exportación de patrimonio cultural tiene reglas especiales |
| **CONAGUA** | Ciertos productos relacionados con el agua; en 2026 se agregaron al Anexo 2.4.1 fracciones de grifería y válvulas con la NOM-012-CONAGUA |
| **Telecomunicaciones** | Homologación de equipos |
| **Seguridad nuclear** | Fuentes radiactivas, equipos con material radiactivo |
| **Salud (precursores químicos)** | Sustancias que pueden usarse para fabricar drogas; registros y permisos estrictos |
| **Economía (metrología)** | Instrumentos de medición en ciertos casos |

## Bienes culturales
Las piezas arqueológicas de México son **propiedad de la Nación**; comprar piezas «antiguas» en el extranjero e importarlas puede tener consecuencias legales y la pieza puede ser reclamada. Además, la exportación de bienes culturales de otros países suele estar prohibida en sus leyes.

## Precursores químicos
Ciertas sustancias químicas (por ejemplo, algunos solventes y reactivos) están controladas por su posible uso en la fabricación de drogas. Requieren registro, permisos y reportes. En los últimos años se reforzaron los controles de precursores relacionados con drogas sintéticas.
> Si tu producto es antiguo, contiene químicos, mide algo, transmite señales o es radiactivo, busca la autoridad específica.
@legal
Ley Federal sobre Monumentos y Zonas Arqueológicos, Artísticos e Históricos; Ley de Aguas Nacionales y NOM de CONAGUA; Ley Federal de Telecomunicaciones y Radiodifusión (y su sustituta, según la reforma de 2025); Ley Reglamentaria del artículo 27 constitucional en materia nuclear; Ley General de Salud (precursores químicos).
@verif anexoNom
@ej
**Las decisiones de Sofía.**
1. Figura «precolombina»: podría ser patrimonio arqueológico; no la compra.
2. Boquillas de riego de Israel: revisa si su fracción está en el Anexo 2.4.1 con NOM de CONAGUA y pide al proveedor los reportes de prueba.
@prac
Si un producto te parece «fuera de lo común», consulta primero la fracción en SNICE: allí verás qué autoridad lo regula.
@err
- Comprar antigüedades sin documentación legal.
- Importar químicos sin revisar si son precursores.
- Ignorar normas de CONAGUA en grifería y válvulas.
@act
Indica la autoridad: (a) una válvula para agua potable; (b) un solvente químico de laboratorio; (c) un medidor de gas.
@sol
(a) CONAGUA (NOM aplicable) y SE. (b) Salud (si es precursor químico) y otras según la sustancia. (c) Economía (metrología) y NOM aplicables.
@quiz
? ¿Quién regula los bienes arqueológicos?
* Las autoridades de cultura, como el INAH
- La naviera
- La SEDENA
> Son propiedad de la Nación en México.
?v En 2026 se agregaron fracciones de grifería y válvulas con NOM de CONAGUA al Anexo 2.4.1.
> Verifica la versión vigente.
? ¿Por qué se controlan los precursores químicos?
* Porque pueden usarse para fabricar drogas
- Porque son baratos
- Porque son pesados
> Requieren registros y permisos.
? ¿Dónde ves qué autoridad regula una fracción?
* En SNICE
- En la Carta Porte
- En el BL
> Por fracción.
?f Las piezas antiguas compradas en el extranjero siempre pueden importarse libremente.
> Pueden ser patrimonio y estar prohibidas o reguladas.
@res
- Cultura, CONAGUA, telecomunicaciones, seguridad nuclear y salud también regulan importaciones.
- Los bienes arqueológicos tienen reglas especiales.
- Los precursores químicos están muy controlados.
- En 2026 se agregaron NOM de CONAGUA al Anexo 2.4.1.
- Consulta la fracción en SNICE.
@glos INAH; CONAGUA; precursores químicos; bienes culturales
`);

C("18.8", `
@sit Un proveedor le ofrece a Sofía vapeadores «a muy buen precio para revender». Ella recuerda haber leído algo sobre una prohibición en 2026.
@obj
- Distinguir mercancía prohibida de mercancía regulada.
- Conocer ejemplos de mercancías prohibidas en México.
- Entender las consecuencias de intentar importarlas.
@exp
## Prohibida o regulada
- **Regulada:** puede importarse cumpliendo requisitos (permisos, NOM, certificados).
- **Prohibida:** **no puede importarse**, aunque pagues impuestos o tengas documentos. La tarifa identifica muchas fracciones como prohibidas y otras leyes establecen prohibiciones específicas.

## Ejemplos
| Mercancía | Situación |
|---|---|
| **Vapeadores y cigarros electrónicos** | Prohibidos desde el **16 de enero de 2026**: producción, venta, importación y exportación ({{tasa:vapeadores}}) |
| **Drogas y estupefacientes** | Prohibidos, salvo usos autorizados por la ley |
| Ciertas **especies** en peligro (Apéndice I de la CITES) | Prohibidas salvo excepciones |
| **Mercancía pirata** o que infringe marcas | Puede retenerse y destruirse |
| Ciertas **armas** y equipos | Prohibidos o con permisos muy restringidos |
| Ciertos **residuos** y sustancias | Prohibidos o restringidos |
| **Mercancía usada** de ciertas fracciones | Puede estar prohibida o requerir permiso |
| Otras fracciones señaladas como prohibidas en la tarifa | Según la LIGIE |
!! Las prohibiciones cambian y algunas tienen excepciones. Verifica la fracción y las leyes vigentes.

## Consecuencias
- **Embargo y pérdida** de la mercancía (pasa a propiedad del fisco o se destruye).
- **Multas** y posible **delito** (contrabando, delitos contra la salud o ambientales, según el caso).
- **Suspensión del padrón**.
> Lo prohibido no se «arregla» con documentos: no se compra, no se importa.
@legal
LIGIE (fracciones prohibidas). Ley Aduanera, arts. 151 y 176. Reforma constitucional y leyes secundarias sobre vapeadores (vigentes desde el 16/01/2026). Ley General de Salud. Convención CITES. Código Fiscal de la Federación, arts. 102 a 105.
@verif vapeadores
@ej
**La respuesta de Sofía.**
1. Verifica: los vapeadores están prohibidos desde el 16 de enero de 2026, incluida su importación.
2. Rechaza la oferta.
3. Además, nota que el proveedor ofrece «enviarlos como cosméticos»: es una señal clara de fraude y contrabando.
4. Deja de trabajar con ese proveedor.
@prac
Mantén una lista de mercancías prohibidas relevantes para tu giro y revísala con tu agente cada año.
@err
- Pensar que pagando impuestos se puede importar algo prohibido.
- Aceptar propuestas de declarar mercancía prohibida como otra.
- Usar información vieja sobre prohibiciones.
@act
Clasifica como prohibida o regulada: (a) vapeador; (b) crema facial; (c) rifle de caza; (d) bolso de piel de una especie del Apéndice I de la CITES.
@sol
(a) Prohibida (desde 2026). (b) Regulada. (c) Regulada con permisos muy estrictos. (d) Prohibida salvo excepciones muy limitadas.
@quiz
? ¿Desde cuándo están prohibidos los vapeadores en México?
* Desde el 16 de enero de 2026
- Desde 1994
- No están prohibidos
> Incluida su importación.
?v La mercancía prohibida no puede importarse aunque se paguen impuestos.
> No se «arregla» con documentos.
? ¿Qué diferencia hay entre prohibida y regulada?
* La regulada puede importarse cumpliendo requisitos; la prohibida no
- Ninguna
- La prohibida paga más IVA
> Son categorías distintas.
? ¿Qué puede pasar al intentar importar mercancía prohibida?
* Embargo, pérdida de la mercancía, multas y posibles delitos
- Un descuento
- Nada si es poca
> También la suspensión del padrón.
?f Un proveedor que ofrece declarar vapeadores como cosméticos está proponiendo una práctica legal.
> Es contrabando y declaración falsa.
@res
- Prohibida no es lo mismo que regulada.
- Los vapeadores están prohibidos desde el 16 de enero de 2026.
- Drogas, ciertas especies, piratería y ciertas armas son ejemplos de prohibiciones.
- Intentarlo lleva a embargo, multas y delitos.
- Verifica prohibiciones vigentes por fracción.
@glos mercancía prohibida; mercancía regulada; vapeadores
`);

C("18.9", `
@sit Ramiro quiere importar una camioneta usada de Texas para su negocio y una máquina usada para su taller. Le dicen que «lo usado es otro mundo».
@obj
- Conocer las restricciones generales a la importación de mercancía usada.
- Entender las reglas especiales de vehículos.
- Evaluar riesgos y alternativas.
@exp
## Mercancía usada
Muchas fracciones de mercancía **usada** requieren **permiso previo** de la Secretaría de Economía, tienen **aranceles** distintos o están **prohibidas**. Ejemplos: maquinaria y equipo, llantas, ropa usada, ciertos electrónicos. La razón: evitar el ingreso de bienes obsoletos, contaminantes o que afecten a la industria.

## Vehículos
Los vehículos tienen un régimen propio:
- La importación **definitiva** de vehículos usados está sujeta a **decretos** específicos que fijan requisitos de **antigüedad**, **origen** (por ejemplo, fabricados en Norteamérica), **cumplimiento ambiental** y de **seguridad**, y aranceles.
- Puede causar el **impuesto sobre automóviles nuevos (ISAN)** en ciertos casos, además del IVA.
- Requiere verificar que el vehículo **no tenga reporte de robo** y que su número de identificación sea válido.
- Existen programas de **regularización** de vehículos usados en ciertos estados, con reglas temporales.
- Para vehículos **nuevos**, hay requisitos de NOM (seguridad, emisiones) y de padrón sectorial automotriz según el caso.
!! Los decretos de importación de vehículos usados y los programas de regularización cambian con frecuencia. Verifica los vigentes.

## Riesgos
- Comprar algo que luego no puede importarse.
- Pagar más por permisos, adaptaciones y certificaciones que el ahorro esperado.
- Vehículos con reporte de robo o documentación irregular.
> Antes de comprar algo usado en el extranjero, verifica si puede importarse y cuánto cuesta realmente cumplir.
@legal
Ley de Comercio Exterior y acuerdos de la SE sobre mercancía usada (permisos previos). Decretos de importación de vehículos usados vigentes. Ley Federal del Impuesto sobre Automóviles Nuevos. NOM de emisiones y seguridad vehicular.
@ej
**Las compras de Ramiro.**
1. Camioneta usada: revisa el decreto vigente; su modelo cumple la antigüedad y el origen, pero requiere verificación de emisiones y pagos. El costo total supera lo que ahorraba: decide comprar en México.
2. Máquina usada: tramita permiso previo con la SE (lección 16.2) antes de embarcar.
@prac
Haz el costeo completo de mercancía usada (permiso, arancel, adaptaciones, certificaciones, flete) antes de comprar; muchas veces no conviene.
@err
- Comprar primero y preguntar después.
- No verificar el reporte de robo de un vehículo.
- Declarar como nuevo algo usado.
@act
¿Qué revisarías antes de comprar una montacargas usada en Texas?
@sol
Si su fracción de usado requiere permiso previo, el arancel aplicable, NOM o requisitos técnicos, el costo de flete y despacho, y la documentación de propiedad del vendedor.
@quiz
? ¿Qué suele requerir la mercancía usada de ciertas fracciones?
* Permiso previo de la Secretaría de Economía
- Nada
- Solo una foto
> Algunas están prohibidas.
?v La importación de vehículos usados está sujeta a decretos con requisitos de antigüedad, origen y cumplimiento.
> Que cambian con frecuencia.
? ¿Qué impuesto puede causar la importación de ciertos vehículos?
* El ISAN
- El predial
- La tenencia de otro país
> Además del IVA.
? ¿Qué debes verificar en un vehículo usado?
* Que no tenga reporte de robo y que su número de identificación sea válido
- El color de los asientos
- El idioma del manual
> Para evitar problemas legales.
?f Declarar como nueva una máquina usada es aceptable si está en buen estado.
> Es un dato falso.
@res
- La mercancía usada suele requerir permiso previo o estar prohibida.
- Los vehículos usados siguen decretos específicos.
- Puede causarse ISAN además del IVA.
- Verifica reporte de robo y documentación.
- Haz el costeo completo antes de comprar.
@glos mercancía usada; ISAN; decreto de vehículos usados
`);

C("18.10", `
@sit Antes de un pedido grande, Sofía pide 15 muestras a cuatro proveedores. Algunas llegan con un cobro de impuestos y otras quedan retenidas por «requisitos sanitarios». ¿Cómo se tratan las muestras?
@obj
- Explicar el tratamiento de muestras y mercancía sin valor comercial.
- Saber cuándo una muestra paga impuestos y cuándo no.
- Evitar retenciones de muestras reguladas.
@exp
## Muestras y muestrarios
La ley y las reglas prevén tratamiento especial para **muestras** y **muestrarios** que se usan para **demostrar** o **tomar pedidos**, cuando cumplen condiciones como:
- Ser **inutilizadas** para su venta (marcadas, perforadas, cortadas) o
- Tener un **valor** y una **cantidad** mínimos que no indiquen un uso comercial.
Cumpliendo las condiciones de las reglas, pueden importarse **sin pagar** el impuesto general de importación (y, en ciertos supuestos, sin cumplir algunas regulaciones). Si no cumplen, se tratan como mercancía normal.

## Por mensajería
Las muestras pequeñas suelen llegar por **mensajería y paquetería**: se aplica el despacho simplificado y la tasa global, salvo que se acredite el tratamiento de muestras.

## Muestras reguladas
Las muestras de **alimentos, cosméticos, medicamentos, plantas o animales** pueden requerir **permisos sanitarios** o fito y zoosanitarios específicos para muestras. COFEPRIS, por ejemplo, tiene trámites para importar muestras o productos para uso personal. Sin ellos, pueden quedar retenidas.

## Buenas prácticas
- Pide al proveedor marcar las muestras como **«muestra sin valor comercial»** y declarar un valor realista.
- Envía pocas unidades.
- Para productos regulados, tramita antes el permiso de muestras.
- Guarda la factura proforma o la nota de muestra.
> Una muestra no es «gratis» para la aduana: si no cumple las condiciones de muestra, se trata como cualquier mercancía.
@legal
Ley Aduanera, art. 61 (mercancías exentas, incluidas ciertas muestras) y reglas de las RGCE sobre muestras y muestrarios. Trámites de COFEPRIS y SENASICA para muestras.
@verif tasaGlobalSinTratado
@ej
**Las muestras de Sofía.**
1. Muestras de envases vacíos marcados como muestra, de bajo valor: llegan sin problema.
2. Cremas en tamaño comercial: se tratan como mercancía normal; pagan la tasa global de la mensajería.
3. Muestras de galletas: quedan retenidas por falta del trámite sanitario de muestras.
4. Para la próxima: tramita antes el permiso de muestras y pide tamaños de muestra.
@prac
Antes de pedir muestras de productos regulados, pregunta a tu agente qué trámite de muestras corresponde y cuánto tarda.
@err
- Pedir muestras en tamaño comercial y cantidad grande.
- Declarar valor cero.
- Ignorar permisos sanitarios para muestras de alimentos o cosméticos.
@act
¿Tratamiento de muestra? (a) 1 zapato del pie izquierdo de cada modelo; (b) 50 cremas en tamaño comercial; (c) un catálogo de telas cortadas.
@sol
(a) Es un caso típico de muestra inutilizada para la venta (verifica las reglas). (b) No: cantidad y presentación comerciales. (c) Sí, como muestrario.
@quiz
? ¿Cuándo una muestra puede importarse sin pagar el IGI?
* Cuando cumple las condiciones de las reglas, como estar inutilizada para la venta o tener valor y cantidad mínimos
- Siempre
- Nunca
> Si no cumple, se trata como mercancía normal.
?v Las muestras de alimentos o cosméticos pueden requerir trámites sanitarios específicos.
> Sin ellos pueden quedar retenidas.
? ¿Qué es una forma de inutilizar una muestra?
* Marcarla, perforarla o cortarla
- Envolverla en papel de regalo
- Enviarla en caja grande
> Así no puede venderse.
? ¿Qué valor conviene declarar en una muestra?
* Un valor realista
- Cero
- El doble
> Declarar cero es un error.
?f Todas las muestras están exentas de cualquier requisito.
> Depende de las condiciones y del producto.
@res
- Las muestras y muestrarios tienen tratamiento especial con condiciones.
- Si no cumplen, son mercancía normal.
- Por mensajería se aplica la tasa global salvo que se acredite la muestra.
- Las muestras reguladas requieren trámites específicos.
- Marca, limita y declara un valor realista.
@glos muestra sin valor comercial; muestrario; inutilización
`);

Q("M18", `
? ¿Qué autoridad regula los cosméticos?
* COFEPRIS
- SEDENA
- SEMARNAT
> Aviso de funcionamiento y etiquetado, entre otros.
?v La CITES regula el comercio de especies amenazadas.
> Con permisos según el apéndice.
? ¿Qué norma deben cumplir los embalajes de madera?
* NIMF 15
- NOM-051
- NOM-208
> Tratamiento y marca.
? ¿Qué mercancía está prohibida desde el 16 de enero de 2026?
* Los vapeadores y cigarros electrónicos
- Las licuadoras
- Las playeras
> Incluida su importación.
?f La mercancía usada se importa siempre igual que la nueva.
> Puede requerir permisos o estar prohibida.
`);
