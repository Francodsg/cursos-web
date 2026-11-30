// Módulo 13. Regímenes aduaneros.
C("13.1", `
@sit Una empresa vecina de Ramiro importa piezas «temporales» y no paga impuestos al traerlas. Otra las guarda en un «depósito fiscal». Ramiro siempre importa «definitivo». ¿Qué es un régimen?
@obj
- Definir qué es un régimen aduanero.
- Enumerar los regímenes de la Ley Aduanera.
- Saber por qué la elección del régimen cambia impuestos y obligaciones.
@exp
## Qué es
El **régimen aduanero** es el **destino legal** que se da a la mercancía al introducirla o extraerla del país: cuánto tiempo puede quedarse, para qué se puede usar y qué contribuciones y regulaciones aplican. Se declara en el pedimento.

## Los regímenes (art. 90 de la Ley Aduanera)
| Régimen | Para qué |
|---|---|
| **Definitivos** (importación y exportación) | Permanencia ilimitada; uso libre (por ejemplo, vender) |
| **Temporales** | Importación para retornar al extranjero en el mismo estado, o para elaboración, transformación o reparación en programas de maquila o exportación (IMMEX); exportación temporal |
| **Depósito fiscal** | Almacenar mercancía en almacenes autorizados antes de decidir su destino |
| **Tránsito** | Trasladar mercancía bajo control aduanero de una aduana a otra (interno) o a través del país (internacional) |
| **Elaboración, transformación o reparación en recinto fiscalizado** | Procesos dentro de recintos autorizados |
| **Recinto fiscalizado estratégico** | Zonas autorizadas para almacenar, manejar y procesar mercancías con beneficios |

## Por qué importa elegir bien
- **Impuestos:** en la definitiva se pagan al importar; en algunos regímenes se difieren o no se causan si la mercancía se retorna.
- **Obligaciones:** los regímenes especiales exigen controles de inventario, plazos y, a veces, autorizaciones y garantías.
- **Uso:** una mercancía importada temporalmente **no puede venderse** en México como si fuera definitiva.
> La definitiva es para quien vende en México. Los demás regímenes sirven para fines específicos y tienen reglas propias.
@legal
Ley Aduanera, art. 90 (regímenes aduaneros) y arts. 95 a 135-D (regulación de cada régimen).
@ej
**Los vecinos de Ramiro.**
1. La empresa con importaciones temporales tiene un programa IMMEX: transforma las piezas y exporta el producto.
2. La empresa con depósito fiscal guarda la mercancía y paga impuestos cuando la retira para venderla.
3. Ramiro vende refacciones en México: su régimen correcto es la importación definitiva.
@prac
Si tu modelo de negocio incluye exportar, reparar o exhibir mercancía, consulta con tu agente si otro régimen te conviene más que la definitiva.
@err
- Importar temporalmente y vender en México.
- No conocer los plazos de un régimen temporal.
- Elegir un régimen especial sin capacidad de llevar sus controles.
@act
Elige el régimen: (a) vender ropa importada en tiendas; (b) traer una máquina para una feria de 5 días y regresarla; (c) cruzar mercancía de Guatemala a EE. UU. por México.
@sol
(a) Importación definitiva. (b) Importación temporal para retornar en el mismo estado. (c) Tránsito internacional.
@quiz
? ¿Qué es un régimen aduanero?
* El destino legal que se da a la mercancía al introducirla o extraerla
- Un impuesto
- Un tipo de contenedor
> Define permanencia, uso y contribuciones.
? ¿Qué régimen permite vender libremente la mercancía en México?
- Tránsito
* Importación definitiva
- Importación temporal
> Tiene permanencia ilimitada.
?v Una mercancía importada temporalmente no puede venderse en México como si fuera definitiva.
> Debe retornarse o cambiar de régimen conforme a la ley.
? ¿Qué artículo de la Ley Aduanera enumera los regímenes?
- Artículo 1
* Artículo 90
- Artículo 176
> Definitivos, temporales, depósito fiscal, tránsito y otros.
?f Todos los regímenes pagan los impuestos de la misma forma.
> Unos difieren o no causan ciertos impuestos.
@res
- El régimen es el destino legal de la mercancía.
- Hay regímenes definitivos, temporales, depósito fiscal, tránsito y otros.
- Cambian impuestos, obligaciones y usos permitidos.
- Para vender en México, importación definitiva.
- Los regímenes especiales exigen controles.
@glos régimen aduanero; importación temporal; depósito fiscal; tránsito
`);

C("13.2", `
@sit Marisol siempre usa la importación definitiva, pero nunca se preguntó qué la caracteriza ni qué obligaciones adicionales tiene una vez que paga.
@obj
- Describir la importación definitiva y sus efectos.
- Enumerar lo que se paga y lo que se cumple.
- Entender la diferencia con la importación de mercancía usada o regulada.
@exp
## Qué es
La **importación definitiva** es la entrada de mercancía extranjera para **permanecer en el país por tiempo ilimitado** (art. 96 de la Ley Aduanera). Es la base de la mayoría de los negocios que compran en el extranjero para vender en México.

## Qué se paga y cumple
- **Contribuciones:** IGI (o preferencia arancelaria), DTA, IVA, IEPS si aplica, cuotas compensatorias si aplican y prevalidación.
- **Regulaciones y restricciones no arancelarias:** permisos, NOM, avisos.
- **Padrón** de importadores (y sectorial, si aplica).
- **Documentación** del valor y del origen.

## Efectos
- La mercancía se vuelve **nacional**: puedes venderla, transformarla o usarla.
- El **pedimento** ampara su legal estancia.
- Puedes **acreditar el IVA** y deducir el costo.

## Clave de pedimento
En general, la importación definitiva se declara con la clave **A1** (Anexo 22), salvo supuestos con claves específicas.

## Casos especiales dentro de la definitiva
- **Mercancía usada:** puede requerir permisos o estar restringida.
- **Vehículos:** tienen reglas específicas, incluido el impuesto sobre automóviles nuevos en ciertos casos.
- **Muestras:** pueden tener tratamiento simplificado.
- **Región fronteriza:** existen programas y tratamientos específicos.
> Definitiva = mercancía nacionalizada, impuestos pagados y regulaciones cumplidas.
@legal
Ley Aduanera, arts. 90, 95 y 96 (importación definitiva) y 52 (obligados). Anexo 22 de las RGCE (clave A1).
@verif iva dtaMillar prevalidacion
@ej
**La definitiva de Marisol.** Clave A1, régimen IMD; paga IGI, DTA, IVA y prevalidación ($287,019.11 en el caso 26.1); cumple la NOM de seguridad y la de información comercial; conserva el pedimento como prueba de legal estancia; acredita el IVA en su declaración mensual.
@prac
Si dudas entre definitiva y otro régimen, pregúntate: «¿Esta mercancía se quedará en México y se venderá aquí?». Si sí, es definitiva.
@err
- Olvidar regulaciones por pensar que basta con pagar.
- Importar usado sin verificar restricciones.
- Perder el pedimento que ampara la legal estancia.
@act
Menciona tres efectos de la importación definitiva para el importador.
@sol
La mercancía se vuelve nacional y puede venderse; el pedimento ampara su legal estancia; el IVA pagado es acreditable y el costo deducible.
@quiz
? ¿Qué permite la importación definitiva?
* Que la mercancía permanezca en el país por tiempo ilimitado
- Que la mercancía se quede solo 6 meses
- Importar sin pagar impuestos
> Art. 96 de la Ley Aduanera.
?v La clave general de pedimento de la importación definitiva es A1.
> Salvo supuestos con claves específicas.
? Además de pagar contribuciones, en la definitiva hay que…
* Cumplir las regulaciones y restricciones no arancelarias
- Exportar la mercancía después
- Registrar la mercancía en el extranjero
> Permisos, NOM y avisos.
? ¿Qué documento ampara la legal estancia de una mercancía importada en definitiva?
- La factura del proveedor extranjero
* El pedimento
- La lista de empaque
> Por eso hay que conservarlo.
?f La mercancía usada se importa en definitiva sin ninguna restricción.
> Puede requerir permisos o estar restringida.
@res
- La definitiva permite la permanencia ilimitada.
- Se pagan contribuciones y se cumplen regulaciones.
- La mercancía se vuelve nacional y el pedimento ampara su legal estancia.
- La clave general es A1.
- Usados y vehículos tienen reglas especiales.
@glos importación definitiva; A1; mercancía nacional
`);

C("13.3", `
@sit Sofía exhibirá productos en una feria de belleza en Ciudad de México y luego los devolverá a Corea. No quiere pagar todos los impuestos por algo que no venderá.
@obj
- Explicar la importación temporal para retornar en el mismo estado.
- Conocer sus supuestos, plazos y obligaciones.
- Evitar el riesgo de no retornar a tiempo.
@exp
## Qué es
La **importación temporal** permite que mercancía extranjera entre al país **por tiempo limitado** y con una **finalidad específica**, con la obligación de **retornarla** al extranjero (art. 104 de la Ley Aduanera). Hay dos grandes tipos:
1. **Para retornar en el mismo estado** (art. 106): ferias y exposiciones, eventos, muestras, equipos de trabajo de investigadores o periodistas, envases, contenedores, vehículos de turistas, entre otros.
2. **Para elaboración, transformación o reparación** en programas de maquila o exportación (IMMEX, lección 13.4).

## Impuestos y regulaciones
En la temporal para retornar en el mismo estado, en general **no se pagan** los impuestos al comercio exterior al entrar, aunque puede haber obligaciones de **garantía**, de cumplir ciertas regulaciones y de pagar derechos según el supuesto. Revisa cada caso con tu agente.

## Plazos
Cada supuesto tiene un **plazo máximo** de permanencia (desde días hasta años, según el art. 106 y las reglas). Al vencer, la mercancía debe **retornarse** o cambiarse de régimen conforme a la ley.

## El riesgo
Si la mercancía no se retorna a tiempo, se considera **ilegal** en el país: puede haber **multas**, **embargo** y la obligación de pagar contribuciones. Vender mercancía importada temporalmente como si fuera definitiva es una infracción grave.
> Temporal significa temporal: plazo, finalidad y retorno.
@legal
Ley Aduanera, arts. 104 (importación temporal), 105 y 106 (retorno en el mismo estado y plazos). RGCE 2026, reglas de importaciones temporales.
@ej
**La feria de Sofía.**
1. Su agente tramita la importación temporal para exposición, con el plazo que corresponde a ferias.
2. Declara las piezas con su descripción y número de serie o lote.
3. Durante la feria regala algunas muestras: debe regularizarlas (importarlas en definitiva o justificar su destino conforme a las reglas).
4. Al terminar, retorna el resto a Corea con el pedimento de retorno dentro del plazo.
@prac
Lleva un control por pieza de la mercancía temporal: entrada, ubicación y salida. El faltante al retornar se considera importado sin pagar.
@err
- Vender o regalar mercancía temporal sin regularizarla.
- Dejar vencer el plazo de retorno.
- No llevar control de piezas.
@act
¿Procede la temporal para retornar en el mismo estado? (a) Equipo de filmación para una producción de 2 meses; (b) productos que quieres probar vender en una tienda; (c) envases retornables del proveedor.
@sol
(a) Sí (equipo de trabajo, con su plazo). (b) No: si se venden, es definitiva. (c) Sí (envases y contenedores, según las reglas).
@quiz
? ¿Qué exige la importación temporal para retornar en el mismo estado?
* Retornar la mercancía al extranjero dentro del plazo y para la finalidad autorizada
- Venderla en México
- Pagar el doble de IVA
> Art. 106 de la Ley Aduanera.
?v Vender mercancía importada temporalmente como si fuera definitiva es una infracción grave.
> Hay que cambiar de régimen conforme a la ley.
? ¿Qué es un supuesto típico de importación temporal en el mismo estado?
- Mercancía para venta en tiendas
* Mercancía para una feria o exposición
- Materias primas para una fábrica nacional que no exporta
> También envases y equipos de trabajo.
? ¿Qué ocurre si no se retorna a tiempo?
* La mercancía se considera ilegal y puede haber multas y embargo
- Nada
- Se vuelve definitiva automáticamente sin pagar
> Debe regularizarse.
?f Todos los supuestos de importación temporal tienen el mismo plazo.
> Cada supuesto tiene su plazo.
@res
- La importación temporal es por tiempo limitado y fin específico.
- Puede ser para retornar en el mismo estado o para transformación (IMMEX).
- Puede no causar impuestos al entrar, con garantías o requisitos.
- Cada supuesto tiene su plazo.
- Vender o no retornar a tiempo genera sanciones.
@glos importación temporal; retorno; plazo de permanencia
`);

C("13.4", `
@sit Un cliente de Ramiro, una fábrica de arneses en Chihuahua, importa cables temporalmente, los ensambla y exporta los arneses a EE. UU. Tiene un «programa IMMEX». ¿Qué es?
@obj
- Explicar el programa IMMEX y sus modalidades.
- Conocer sus beneficios y obligaciones.
- Entender la certificación de IVA e IEPS asociada.
@exp
## Qué es
**IMMEX** (Industria Manufacturera, Maquiladora y de Servicios de Exportación) es un programa de la **Secretaría de Economía** que permite **importar temporalmente** insumos, partes, componentes, maquinaria y equipo para **elaborar, transformar o reparar** mercancías que se **exportarán**, sin pagar el IGI al importar (y con un tratamiento especial del IVA). Se rige por el Decreto IMMEX de 2006 y sus reformas.

## Modalidades
Controladora de empresas, industrial, servicios, albergue y tercerización, entre otras. La **albergue** permite a empresas extranjeras operar en México usando el programa de una empresa mexicana que las «alberga».

## Beneficios
- **Diferimiento** del IGI de los insumos que se exportan.
- Con la **certificación en materia de IVA e IEPS** del SAT, un **crédito fiscal** contra el IVA e IEPS de las importaciones temporales (en lugar de pagarlos o garantizarlos).
- Posibilidad de **cambiar de régimen** mercancía a definitiva pagando lo que corresponda.

## Obligaciones
- **Exportar** dentro de los **plazos** (en general, insumos hasta 18 meses; maquinaria mientras dure el programa, con excepciones).
- Llevar un **control de inventarios** automatizado conforme al Anexo 24 de las RGCE.
- Presentar el **reporte anual** de operaciones a la SE.
- Cumplir con la **regla de origen** y el tratamiento arancelario de los tratados cuando los productos se exportan a socios comerciales (por ejemplo, ciertas disposiciones del T-MEC sobre insumos no originarios).
- Mantener domicilios registrados y capacidad operativa.

## ¿Es para un importador pequeño?
No, en general: IMMEX es para **manufactura de exportación**. Si solo compras para vender en México, no te aplica. Si piensas exportar lo que produces, puede ser muy valioso.
> IMMEX es para importar insumos, transformarlos y exportar; no sirve para revender en México sin pagar impuestos.
@legal
Decreto para el Fomento de la Industria Manufacturera, Maquiladora y de Servicios de Exportación (DOF 01/11/2006 y reformas). Ley Aduanera, arts. 104, 108 y 108-A. RGCE 2026, Anexo 24 (control de inventarios) y reglas de certificación de IVA e IEPS.
@ej
**La fábrica de arneses (estimado).**
1. Importa temporalmente cables por 100,000 USD sin pagar IGI.
2. Con la certificación de IVA e IEPS, aplica un crédito fiscal por el IVA de esas importaciones temporales.
3. Ensambla los arneses y los exporta a EE. UU. dentro del plazo.
4. Registra todo en su control de inventarios del Anexo 24 y presenta su reporte anual.
@prac
Si tu empresa crecerá hacia la exportación, explora IMMEX con un especialista: sus controles requieren sistemas y personal desde el inicio.
@err
- Pensar que IMMEX sirve para importar y vender en México sin pagar.
- No llevar el control de inventarios.
- Dejar vencer los plazos de permanencia de insumos.
@act
¿Conviene IMMEX? (a) Tienda que revende celulares; (b) fábrica que importa telas y exporta ropa; (c) taller que repara motores extranjeros y los regresa.
@sol
(a) No. (b) Sí. (c) Sí, en la modalidad de servicios o reparación, según el caso.
@quiz
? ¿Qué dependencia autoriza los programas IMMEX?
* La Secretaría de Economía
- COFEPRIS
- La Profeco
> Con base en el Decreto IMMEX de 2006.
?v IMMEX permite importar temporalmente insumos para transformarlos y exportarlos.
> Sin pagar el IGI al importar.
? ¿Qué anexo de las RGCE regula el control de inventarios de IMMEX?
- Anexo 10
* Anexo 24
- Anexo 22
> Control automatizado de inventarios.
? ¿Qué certificación permite un crédito fiscal de IVA e IEPS en importaciones temporales?
* La certificación en materia de IVA e IEPS del SAT
- El certificado NOM
- La Carta Porte
> Evita pagar o garantizar esos impuestos.
?f Una tienda puede usar IMMEX para revender en México sin pagar impuestos.
> IMMEX es para manufactura de exportación.
@res
- IMMEX es un programa de la SE para manufactura de exportación.
- Permite importar temporalmente sin pagar IGI.
- La certificación IVA/IEPS da crédito fiscal.
- Exige plazos, control de inventarios y reporte anual.
- No sirve para revender en México.
@glos IMMEX; albergue; Anexo 24; certificación IVA e IEPS
`);

C("13.5", `
@sit Marisol compra un contenedor grande con descuento, pero no quiere pagar todos los impuestos de golpe. Su agente le sugiere un «depósito fiscal». ¿Cómo funciona?
@obj
- Explicar el régimen de depósito fiscal.
- Conocer sus ventajas para el flujo de efectivo.
- Saber qué operaciones se permiten en el almacén.
@exp
## Qué es
El **depósito fiscal** consiste en **almacenar** mercancía extranjera en un **almacén general de depósito** autorizado por la autoridad, **antes** de decidir su destino (importación, exportación o retorno) (art. 119 de la Ley Aduanera).

## Cómo funciona
1. La mercancía llega a México y se envía al almacén autorizado con el pedimento de depósito fiscal.
2. Se determinan las contribuciones, pero **no se pagan** todavía.
3. Cuando necesitas mercancía, la **extraes** por partes con un pedimento de importación definitiva y **pagas** las contribuciones de lo que retiras.
4. También puedes retornarla al extranjero o destinarla a otro régimen.

## Ventajas
- **Flujo de efectivo:** pagas impuestos conforme vendes.
- **Flexibilidad:** decides después si la mercancía se queda o se va.
- **Etiquetado:** en ciertos casos, las reglas permiten **cumplir NOM de etiquetado** en el almacén con unidades de verificación.
- **Exhibición** y otras operaciones permitidas.

## Costos y obligaciones
- **Almacenaje** del almacén general de depósito.
- Controles de inventario y documentación.
- La mercancía debe permanecer en el almacén autorizado hasta su extracción.
> El depósito fiscal te deja pagar los impuestos conforme sacas la mercancía, a cambio del costo de almacenaje.
@legal
Ley Aduanera, arts. 119 a 123 (depósito fiscal). RGCE 2026, reglas de depósito fiscal y almacenes generales de depósito.
@ej
**El contenedor de Marisol (estimado).**
1. 6,000 licuadoras ingresan al almacén con depósito fiscal; contribuciones determinadas totales ≈ $860,000.
2. Cada mes extrae 1,000 piezas y paga ≈ $143,000 de contribuciones.
3. Paga almacenaje de $15,000 al mes.
4. Compara: pagar todo al inicio la obligaba a pedir un crédito con intereses mayores al almacenaje.
@prac
Compara el costo del almacén general de depósito con el costo financiero de pagar todos los impuestos al inicio.
@err
- Retirar mercancía del almacén sin el pedimento correspondiente.
- Olvidar el costo de almacenaje en el cálculo.
- Usar el depósito para mercancía con regulaciones que no puedan cumplirse allí.
@act
Si tus contribuciones totales serían de $600,000 y el almacén cobra $12,000 al mes durante 6 meses, ¿cuánto pagas de almacenaje? ¿Qué compararías?
@sol
$72,000. Lo compararías con el costo financiero de pagar los $600,000 al inicio (intereses o costo de oportunidad).
@quiz
? ¿Qué permite el depósito fiscal?
* Almacenar mercancía extranjera en un almacén autorizado y pagar impuestos al extraerla
- Vender sin pagar impuestos
- Importar sin padrón
> Art. 119 de la Ley Aduanera.
?v En el depósito fiscal se pueden extraer mercancías por partes.
> Pagando las contribuciones de lo que se retira.
? ¿Quién opera los almacenes de depósito fiscal?
- La naviera
* Almacenes generales de depósito autorizados
- El banco del importador
> Con autorización de la autoridad.
? ¿Cuál es la principal ventaja financiera?
* Pagar impuestos conforme se extrae la mercancía
- No pagar nunca el IVA
- No pagar almacenaje
> Mejora el flujo de efectivo.
?f La mercancía en depósito fiscal puede salir del almacén sin pedimento.
> Requiere el pedimento de extracción.
@res
- El depósito fiscal almacena mercancía en almacenes autorizados.
- Los impuestos se pagan al extraer la mercancía.
- Mejora el flujo de efectivo y da flexibilidad.
- En ciertos casos permite etiquetar NOM en el almacén.
- Compara su costo con el costo financiero.
@glos depósito fiscal; almacén general de depósito; extracción
`);

C("13.6", `
@sit El contenedor de Marisol llega a Manzanillo, pero ella prefiere despacharlo en la aduana interior de Guadalajara, cerca de su bodega. Su agente menciona un «tránsito interno».
@obj
- Distinguir tránsito interno y tránsito internacional.
- Conocer requisitos, plazos y responsables.
- Evaluar cuándo conviene el tránsito.
@exp
## Tránsito interno
Es el traslado de mercancía bajo control aduanero desde la **aduana de entrada** hasta una **aduana interior** donde se hará el despacho (o viceversa en exportaciones) (art. 124). La mercancía viaja **sin haberse importado**, con sellos, por rutas y en plazos autorizados.

## Tránsito internacional
Es el traslado de mercancía extranjera **a través del territorio nacional** de una aduana de entrada a una de salida, para otro país (art. 130). Por ejemplo, de Guatemala a EE. UU. pasando por México.

## Requisitos generales
- Pedimento de tránsito tramitado por agente aduanal.
- **Transportistas** que cumplan los requisitos de las reglas.
- **Sellos** o candados y, en ciertos casos, medios de rastreo.
- **Plazos** máximos de arribo a la aduana de destino.
- En algunos casos, **garantías** o el pago de contribuciones determinadas provisionalmente.
- Mercancías **restringidas**: algunas no pueden circular en tránsito.

## Ventajas y riesgos
| Ventajas | Riesgos |
|---|---|
| Despachar cerca de tu bodega | Si no llega a tiempo o se rompe el sello, hay infracciones |
| Agente aduanal local | Costos de custodia y garantías |
| Menos congestión en el puerto | Más trámites |
> El tránsito mueve la mercancía bajo control aduanero; el reloj y los sellos son lo más importante.
@legal
Ley Aduanera, arts. 124 a 129 (tránsito interno) y 130 a 135 (tránsito internacional). RGCE 2026, reglas de tránsito.
@ej
**El tránsito de Marisol.**
1. Pedimento de tránsito interno en Manzanillo.
2. El transportista sale con sellos y debe llegar a la aduana de Guadalajara en el plazo autorizado.
3. En Guadalajara, su agente local hace el pedimento de importación definitiva.
4. Ventaja: el despacho y el reconocimiento ocurren a 20 minutos de su bodega.
@prac
Antes de usar el tránsito, pregunta qué transportistas autorizados opera tu agente y cuánto cuestan las garantías.
@err
- Exceder el plazo de arribo.
- Romper los sellos durante el traslado.
- Usar tránsito para mercancías que no lo permiten.
@act
¿Interno o internacional? (a) De Manzanillo a la aduana de Querétaro para despachar ahí; (b) de Ciudad Hidalgo a Nuevo Laredo con mercancía de Guatemala para EE. UU.
@sol
(a) Tránsito interno. (b) Tránsito internacional.
@quiz
? ¿Qué es el tránsito interno?
* El traslado bajo control aduanero de la aduana de entrada a una aduana interior para despacharse ahí
- Una importación definitiva
- Un tipo de seguro
> Art. 124 de la Ley Aduanera.
? ¿Qué es el tránsito internacional?
- Importar y vender en México
* Cruzar el territorio nacional con mercancía extranjera destinada a otro país
- Exportar a EE. UU.
> Art. 130.
?v En el tránsito, la mercancía viaja con sellos y debe llegar en un plazo autorizado.
> Su incumplimiento genera infracciones.
? ¿Qué ventaja tiene el tránsito interno?
* Despachar cerca de tu bodega con un agente local
- No pagar impuestos nunca
- Evitar el padrón
> Se paga al despachar en destino.
?f Cualquier mercancía puede circular en tránsito sin restricciones.
> Algunas mercancías no pueden.
@res
- El tránsito interno lleva la mercancía a una aduana interior.
- El internacional cruza el país hacia otro.
- Requiere transportistas autorizados, sellos, plazos y a veces garantías.
- Algunas mercancías no pueden ir en tránsito.
- Romper sellos o exceder plazos causa infracciones.
@glos tránsito interno; tránsito internacional; aduana interior
`);

C("13.7", `
@sit Ramiro escucha que en algunos parques industriales hay un «recinto fiscalizado estratégico» donde las empresas pueden almacenar y transformar mercancía con beneficios. ¿Le sirve a él?
@obj
- Explicar el recinto fiscalizado estratégico y el régimen de elaboración en recinto fiscalizado.
- Conocer sus beneficios generales.
- Evaluar si aplican a un importador pequeño.
@exp
## Recinto fiscalizado estratégico
Es una zona autorizada, generalmente cerca de un puerto, aeropuerto o parque industrial, donde las mercancías introducidas bajo el **régimen de recinto fiscalizado estratégico** pueden almacenarse, manipularse, transformarse o repararse **sin pagar** el IGI ni el IVA mientras permanezcan allí, con controles específicos (arts. 135-A a 135-D). Ejemplos de este tipo de recintos se han autorizado en puertos y en zonas del Bajío.

## Elaboración, transformación o reparación en recinto fiscalizado
Permite introducir mercancía a recintos fiscalizados autorizados para esos procesos y luego exportarla o importarla en definitiva, con las reglas aplicables (art. 135).

## Beneficios generales
- **Diferimiento** de impuestos mientras la mercancía está en el recinto.
- Plazos amplios de permanencia.
- Operaciones logísticas y de valor agregado bajo control aduanero.

## Para quién es
Para empresas de **logística**, **manufactura** o **distribución regional** con volúmenes importantes y capacidad de llevar controles. Un importador pequeño puede **beneficiarse indirectamente** contratando servicios de un operador logístico que opere en un recinto estratégico.

## Otros programas
Existen también programas e instrumentos de promoción y desarrollo regional que cambian con las políticas públicas. Consulta los vigentes con la Secretaría de Economía y tu agente.
> Los recintos estratégicos son herramientas de grandes operaciones; para un importador pequeño, se aprovechan mediante operadores logísticos.
@legal
Ley Aduanera, art. 135 (elaboración en recinto fiscalizado) y arts. 135-A a 135-D (recinto fiscalizado estratégico). RGCE 2026, reglas correspondientes.
@ej
**La opción de Ramiro.**
1. No tiene volumen ni personal para operar en un recinto estratégico.
2. Contrata a un operador logístico con bodega en un recinto estratégico cerca de Nuevo Laredo.
3. El operador almacena las refacciones y solo se importan en definitiva las que Ramiro necesita cada semana.
4. Ramiro paga los servicios del operador y los impuestos conforme se importa.
@prac
Si tu volumen crece, pide propuestas a operadores logísticos que ofrezcan almacenaje en recintos estratégicos o depósito fiscal.
@err
- Pensar que un recinto estratégico es una zona «libre de impuestos» para vender.
- Ignorar los controles de inventario que exige.
- Operar sin autorización.
@act
Explica en dos líneas la diferencia entre un depósito fiscal y un recinto fiscalizado estratégico.
@sol
El depósito fiscal almacena mercancía en un almacén general de depósito y paga impuestos al extraerla. El recinto fiscalizado estratégico permite además manipular, transformar o reparar en una zona autorizada, con impuestos diferidos y controles específicos.
@quiz
? ¿Qué permite el recinto fiscalizado estratégico?
* Almacenar, manipular, transformar o reparar mercancía con impuestos diferidos bajo control aduanero
- Vender en México sin impuestos
- Importar sin padrón
> Arts. 135-A a 135-D.
?v Un importador pequeño puede aprovechar recintos estratégicos mediante un operador logístico.
> Sin operar directamente el régimen.
? ¿Qué artículo regula la elaboración en recinto fiscalizado?
- Artículo 10
* Artículo 135
- Artículo 89
> Para procesos dentro de recintos autorizados.
? ¿Para quién está pensado principalmente el recinto estratégico?
* Empresas de logística, manufactura o distribución con volumen y controles
- Personas que compran por paquetería
- Pasajeros
> Requiere capacidad de control.
?f Un recinto fiscalizado estratégico es una zona libre de impuestos para vender al público.
> Los impuestos se pagan al importar en definitiva.
@res
- El recinto fiscalizado estratégico permite procesos con impuestos diferidos.
- La elaboración en recinto fiscalizado permite transformar o reparar.
- Son para operaciones grandes con controles.
- Los pequeños los aprovechan con operadores logísticos.
- No son zonas libres para vender.
@glos recinto fiscalizado estratégico; operador logístico
`);

C("13.8", `
@sit Sofía pide muestras de 20 productos a Corea por mensajería. El paquete llega con un cobro de impuestos de casi un tercio del valor. ¿Cómo se calculó?
@obj
- Explicar cómo funciona el despacho por empresas de mensajería y paquetería.
- Aplicar la tasa global y sus límites.
- Decidir cuándo conviene la paquetería frente a la importación formal.
@exp
## El despacho simplificado
Las empresas de **mensajería y paquetería** despachan los envíos de sus clientes con un **procedimiento simplificado**, por medio de pedimentos simplificados o globales, sin que el destinatario tenga que contratar a un agente aduanal ni estar en el padrón (en los supuestos de las reglas).

## La tasa global
En lugar de calcular por separado arancel e IVA, se aplica una **tasa global** sobre el valor:
| Origen | Tasa global (2026, según reglas y reportes) |
|---|---|
| Países **sin tratado** con México (como China o Corea del Sur) | {{tasa:tasaGlobalSinTratado}} |
| Supuestos con tasa reducida previstos en la regla | {{tasa:tasaGlobalConTratado}} |
Hay un **límite de valor por envío** ({{tasa:limitePaqueteria}}) y mercancías que **no** pueden usar esta vía (por ejemplo, ciertas reguladas o sujetas a requisitos específicos).

## Envíos desde EE. UU. y Canadá
El T-MEC prevé montos de **minimis** para envíos de mensajería (históricamente, un monto bajo libre de impuestos y otro libre de arancel). Verifica cómo los aplican las reglas vigentes, porque se han modificado.

## ¿Paquetería o formal?
| Paquetería conviene | Formal conviene |
|---|---|
| Muestras y compras pequeñas | Volúmenes comerciales |
| Mercancía con arancel alto en importación formal | Mercancía con arancel bajo o con tratado |
| No tienes padrón | Quieres acreditar el IVA y deducir |
| Necesitas rapidez sin trámites | Mercancía regulada (NOM, permisos) |

## Cuidado
- **Dividir** un pedido comercial en muchos envíos para quedar bajo el límite puede considerarse una práctica indebida.
- La mensajería **no** te exime de las **NOM** y regulaciones al vender.
> La paquetería es para muestras y compras pequeñas; para vender en volumen, compara con la calculadora C13 y normalmente gana la importación formal.
@legal
Ley Aduanera, art. 88 (pedimentos simplificados) y disposiciones de mensajería. RGCE 2026, regla 3.7.35 y relacionadas. T-MEC, capítulo 7 (envíos de entrega expresa).
@verif tasaGlobalSinTratado tasaGlobalConTratado limitePaqueteria
@ej
**Las muestras de Sofía (estimado).**
1. Valor de las muestras y el envío: 300 USD.
2. Tipo de cambio: 18.50 → $5,550.
3. Tasa global de 33.5 %: $1,859.25.
4. No necesita padrón ni agente aduanal; la empresa de mensajería cobra al entregar.
@herr C13
@prac
Usa la paquetería para muestras y pruebas de mercado; cuando confirmes ventas, pasa a importación formal con volumen.
@err
- Dividir pedidos para evitar el límite.
- Creer que la tasa global incluye el cumplimiento de NOM.
- Usar paquetería para mercancía de alto arancel formal sin comparar.
@act
Con la calculadora C13, compara 1,200 USD de mercancía con 150 USD de envío, tasa global de 33.5 %, frente a una importación formal con IGI de 15 % y gastos fijos de $7,500.
@sol
Paquetería: (1,350 × 18.50) × 33.5 % ≈ $8,366.63. Formal: IGI ≈ $3,746.25, DTA ≈ $199.80, IVA ≈ $4,627.37 y gastos de $7,500 ≈ $16,073. Para este monto conviene la paquetería, salvo que puedas acreditar el IVA y tengas otras razones para la formal.
@quiz
? ¿Qué sustituye la tasa global en la mensajería?
* Al arancel y al IVA, en un solo cobro sobre el valor
- Al padrón
- A la Carta Porte
> Simplifica el cálculo.
?n Valor 300 USD, tipo de cambio 18.50, tasa global 33.5 %. ¿Cuánto se paga? | 1859.25 | 0.5 | MXN
> 5,550 × 0.335.
?v Hay un límite de valor por envío en el despacho simplificado de mensajería.
> Y mercancías que no pueden usarlo.
? ¿Cuándo suele convenir la importación formal frente a la paquetería?
- Para una muestra de 50 USD
* Para volúmenes comerciales, con IVA acreditable y mercancía regulada
- Nunca
> Compara con la calculadora C13.
?f Enviar por mensajería exime de cumplir las NOM al vender.
> Las NOM aplican al comercializar.
@res
- La mensajería usa un despacho simplificado con tasa global.
- Para países sin tratado, la tasa global reportada es de 33.5 %.
- Hay límite de valor y mercancías excluidas.
- Conviene para muestras y compras pequeñas.
- Dividir envíos y olvidar las NOM son errores.
@glos mensajería y paquetería; tasa global; pedimento simplificado; de minimis
`);

C("13.9", `
@sit Ramiro vuelve de un viaje a Houston con una laptop nueva, ropa y unas herramientas para su taller. En el aeropuerto ve el letrero de «Nada que declarar» y «Mercancía a declarar». ¿Qué le toca?
@obj
- Explicar la franquicia de pasajeros y sus montos.
- Distinguir equipaje personal, franquicia y excedentes.
- Saber cómo declarar y pagar el excedente.
@exp
## Qué puedes traer sin pagar
Al ingresar a México, los pasajeros pueden traer:
1. **Equipaje personal:** ropa, calzado, artículos de aseo y bienes de uso personal, en cantidades razonables (las reglas detallan qué incluye, por ejemplo, ciertos aparatos electrónicos de uso personal).
2. **Franquicia:** además del equipaje, mercancías por un valor de hasta {{tasa:franquicia}}, con comprobante de compra. Desde la reforma de 2025 a las RGCE, el monto es el mismo por cualquier vía de ingreso.
Los **residentes de la franja fronteriza** tienen límites propios ({{tasa:franquiciaFrontera}}).

## El excedente
Lo que exceda la franquicia puede pagarse con un procedimiento simplificado: se declara y se paga una tasa sobre el **excedente**, hasta los montos que fijen las reglas. Por encima de esos montos, o si es mercancía comercial, se requiere **agente aduanal** e importación formal.

## Lo que no entra en la franquicia
- Mercancía **comercial** o en cantidades que indiquen comercio.
- Mercancía **prohibida** (por ejemplo, vapeadores desde 2026) o **regulada** (ciertos alimentos, plantas, animales, armas, medicamentos sin receta).
- Bebidas alcohólicas y tabaco por encima de los límites permitidos.

## Cómo declarar
- Llena la **declaración de aduana** (en papel o electrónica) si traes mercancía a declarar.
- Usa el carril de **«Mercancía a declarar»** si excedes la franquicia o traes algo regulado.
- No declarar puede generar **multas** y la pérdida de la mercancía.
> La franquicia es para compras personales de viaje. Si es para tu negocio, es una importación.
@legal
Ley Aduanera, arts. 50 y 61, fracción VI (equipaje y franquicia). RGCE 2026, reglas 3.2.2 y 3.2.3 (equipaje y franquicia de pasajeros), modificadas en 2025.
@verif franquicia franquiciaFrontera vapeadores
@ej
**El regreso de Ramiro (estimado).**
1. Laptop de uso personal: equipaje (si cumple lo que permiten las reglas).
2. Ropa: equipaje personal.
3. Herramientas para el taller por 700 USD: excede la franquicia por 200 USD y son para su negocio.
4. Lo correcto: declararlas y pagar sobre el excedente si las reglas lo permiten para ese caso; si fueran una cantidad comercial, importación formal.
@prac
Guarda los comprobantes de compra en el extranjero y súmalos antes de llegar. Declara lo que exceda: es más barato que una multa.
@err
- Pasar por «Nada que declarar» con mercancía que excede la franquicia.
- Traer mercancía para vender como si fuera personal.
- Traer productos prohibidos o regulados sin permiso.
@act
¿Cabe en la franquicia? (a) Unos tenis de 120 USD y un perfume de 80 USD; (b) 30 celulares para vender; (c) un vapeador.
@sol
(a) Sí, suman 200 USD. (b) No: es mercancía comercial; requiere importación formal. (c) No: los vapeadores están prohibidos desde enero de 2026.
@quiz
? ¿Cuál es la franquicia de pasajeros reportada para 2026?
* 500 USD por persona, por cualquier vía
- 50 USD
- 10,000 USD
> Verifica la regla 3.2.3 vigente.
?v La franquicia es adicional al equipaje personal.
> El equipaje incluye bienes de uso personal.
? ¿Qué no puede traerse dentro de la franquicia?
- Ropa de uso personal
* Mercancía comercial o prohibida
- Artículos de aseo
> Por ejemplo, vapeadores desde 2026.
? ¿Qué debes hacer si excedes la franquicia?
* Declarar y pagar sobre el excedente o hacer importación formal si corresponde
- Esconder la mercancía
- Pasar por «Nada que declarar»
> No declarar genera multas.
?f Los residentes de la franja fronteriza tienen la misma franquicia que el resto en todos los casos.
> Tienen límites propios.
@res
- Puedes traer equipaje personal y una franquicia de 500 USD.
- El monto es el mismo por cualquier vía desde 2025.
- El excedente se declara y paga; lo comercial requiere importación formal.
- Mercancía prohibida o regulada no entra en la franquicia.
- Guarda comprobantes y declara.
@glos franquicia de pasajeros; equipaje personal; declaración de aduana
`);

C("13.10", `
@sit Una amiga de Sofía compra ropa en plataformas extranjeras de comercio electrónico y la revende en redes sociales. Le pregunta: «¿Esto es importar? ¿Estoy haciendo algo mal?».
@obj
- Explicar cómo tributan las compras en plataformas extranjeras de comercio electrónico.
- Distinguir compra personal de reventa.
- Conocer los riesgos de revender compras por paquetería.
@exp
## Cómo llegan
Las compras en plataformas extranjeras llegan normalmente por **mensajería y paquetería**, con el despacho simplificado y la **tasa global** (lección 13.8), o por esquemas en los que la plataforma o su operador logístico importan y entregan. En 2025 y 2026 la autoridad ajustó las tasas y controles de estos envíos, sobre todo para mercancía de países sin tratado.

## Qué pagas
- Muchas plataformas **incluyen** los impuestos en el precio o los cobran al pagar; otras los cobra la mensajería al entregar.
- Revisa el desglose: precio, envío, impuestos.

## Compra personal o reventa
| Compra personal | Reventa |
|---|---|
| Para uso propio o regalo, cantidades razonables | Varias piezas iguales, frecuencia, publicaciones de venta |
| La paquetería suele bastar | Es una actividad empresarial: requiere RFC, facturar, pagar impuestos por tus ventas y, si importas en volumen, padrón |

## Riesgos de revender compras por paquetería
- **Fiscales:** no tener comprobantes adecuados para deducir; obligaciones por los ingresos de tus ventas.
- **Aduaneros:** volúmenes o divisiones de pedidos que no correspondan al despacho simplificado.
- **Regulatorios:** vender productos sin cumplir NOM de etiquetado o seguridad.
- **Propiedad intelectual:** productos que imitan marcas registradas (piratería).
- **Consumidor:** garantías y devoluciones frente a tus clientes (Profeco).

## El camino ordenado
1. Regístrate en el RFC con la actividad correcta.
2. Empieza con compras pequeñas para probar el mercado.
3. Cuando el volumen crezca, pasa a importación formal con padrón y agente aduanal.
4. Cumple las NOM antes de vender.
> Comprar para ti por paquetería es sencillo. Revender es un negocio y tiene obligaciones fiscales, aduaneras y de consumidor.
@legal
Ley Aduanera y RGCE 2026 (mensajería y paquetería). Código Fiscal de la Federación y Ley del ISR (actividades empresariales). Ley Federal de Protección al Consumidor. Ley Federal de Protección a la Propiedad Industrial.
@verif tasaGlobalSinTratado limitePaqueteria
@ej
**La amiga de Sofía.**
1. Compra 40 prendas al mes en plataformas y las revende: es una actividad empresarial.
2. Se da de alta en el RFC y factura sus ventas.
3. Revisa que las etiquetas de la ropa cumplan la NOM-004 (información en español).
4. Cuando llega a 300 prendas al mes, compara con la calculadora C13 y pasa a importación formal desde un proveedor mayorista.
@prac
Si revendes, guarda los comprobantes de compra y de impuestos pagados en cada paquete; te ayudarán en tu contabilidad.
@err
- Pensar que revender compras por paquetería no tiene obligaciones.
- Vender productos sin etiquetas en español.
- Vender imitaciones de marcas.
@act
Indica si es compra personal o reventa: (a) unos audífonos para ti; (b) 15 relojes iguales cada mes que anuncias en redes; (c) un regalo de cumpleaños.
@sol
(a) Personal. (b) Reventa: actividad empresarial. (c) Personal.
@quiz
? ¿Cómo llegan normalmente las compras en plataformas extranjeras?
* Por mensajería y paquetería con despacho simplificado
- En contenedor completo con pedimento A1
- Por tránsito internacional
> Con tasa global o esquemas de la plataforma.
?v Revender compras por paquetería es una actividad empresarial con obligaciones fiscales.
> Requiere RFC y facturar.
? ¿Qué riesgo hay al revender productos sin etiqueta en español?
- Ninguno
* Incumplir las NOM de etiquetado
- Pagar menos IVA
> Profeco puede sancionar.
? Cuando el volumen de reventa crece, conviene…
* Pasar a importación formal con padrón y agente aduanal
- Dividir más los paquetes
- Dejar de facturar
> Compara con la calculadora C13.
?f Vender imitaciones de marcas compradas en línea es legal si son baratas.
> Puede violar derechos de propiedad industrial.
@res
- Las compras en plataformas llegan por mensajería con tasa global.
- Comprar para uso personal es distinto de revender.
- Revender implica RFC, facturación, NOM y responsabilidad ante el consumidor.
- Las imitaciones de marcas son ilegales.
- Al crecer, pasa a importación formal.
@glos comercio electrónico transfronterizo; reventa; actividad empresarial
`);

Q("M13", `
? ¿Qué régimen permite almacenar mercancía y pagar los impuestos al extraerla?
* Depósito fiscal
- Importación definitiva
- Franquicia
> En almacenes generales de depósito autorizados.
?v IMMEX es un programa para manufactura de exportación.
> No sirve para revender en México sin pagar.
? ¿Qué tasa global reportada se aplica en 2026 a envíos de paquetería de países sin tratado?
* 33.5 %
- 16 %
- 0 %
> Verifica la regla vigente.
? ¿Qué régimen permite cruzar México con mercancía hacia otro país?
- Depósito fiscal
* Tránsito internacional
- Importación definitiva
> Art. 130 de la Ley Aduanera.
?f La franquicia de pasajeros permite traer mercancía para vender.
> Es para compras personales.
`);
