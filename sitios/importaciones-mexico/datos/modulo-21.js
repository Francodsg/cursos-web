// Módulo 21. Negociar, contratar y pagar.
C("21.1", `
@sit Ramiro va a su primera negociación con un fabricante de Ohio. Piensa «ir a regatear el precio». Su mentor le dice: «Prepárate primero; el precio es solo una de diez variables».
@obj
- Preparar una negociación de compra internacional.
- Identificar las variables negociables además del precio.
- Definir tu posición, tu límite y tus alternativas.
@exp
## Antes de negociar
1. **Conoce tu costo máximo** (lección 19.5): el precio por arriba del cual no te conviene.
2. **Conoce el mercado:** precios de otros proveedores y estadísticas.
3. **Define tu alternativa:** ¿qué harás si no hay acuerdo? (otro proveedor, otro producto).
4. **Ordena tus prioridades:** ¿qué te importa más: precio, plazo, calidad, pago?
5. **Prepara información:** volumen anual estimado, especificaciones, calendario.

## Variables negociables
| Variable | Ejemplo |
|---|---|
| Precio unitario | Por escalones de volumen |
| Pedido mínimo | Menor para el primer pedido |
| Incoterm | FOB en lugar de EXW |
| Forma de pago | 30/70 con saldo contra inspección |
| Plazo de producción | Fechas comprometidas con penalización |
| Calidad | Niveles de defectos aceptables |
| Empaque y etiquetado | Etiqueta en español en origen |
| Garantía | Reposición de defectuosos |
| Exclusividad | En México o en una región |
| Muestras y moldes | Costo y propiedad |

## Estilo
Negocia con **información** y **respeto**: la relación continuará. Busca acuerdos en los que ambos ganen (por ejemplo, más volumen a cambio de mejor precio).
> Entra a negociar sabiendo tu costo máximo, tus prioridades y tu alternativa.
@legal
Los acuerdos se formalizan en la orden de compra o contrato (lección 21.4).
@ej
**La preparación de Ramiro.**
1. Costo máximo por filtro: $97 puesto en bodega → precio máximo de compra de 4.60 USD FCA.
2. Alternativa: otro fabricante en Texas a 4.80 USD.
3. Prioridades: calidad, plazo, precio.
4. Negocia: 4.35 USD a partir de 2,000 piezas, saldo contra inspección y etiqueta en español en origen.
@prac
Escribe en una hoja tu precio objetivo, tu precio máximo y tu alternativa antes de cada negociación.
@err
- Negociar solo el precio.
- No tener alternativa.
- Revelar tu precio máximo.
@act
Lista cinco variables, además del precio, que negociarías con tu proveedor.
@sol
Por ejemplo: pedido mínimo, forma de pago, plazo de producción, etiquetado en origen y garantía de reposición.
@quiz
? ¿Qué debes conocer antes de negociar el precio?
* Tu costo máximo puesto en bodega
- El color favorito del proveedor
- El nombre del buque
> Define tu límite.
?v Además del precio, se pueden negociar pago, plazos, calidad, empaque y garantía.
> Son variables valiosas.
? ¿Qué es tu alternativa en una negociación?
* Lo que harás si no hay acuerdo
- El Incoterm
- La factura
> Te da poder de negociación.
? ¿Qué estilo de negociación conviene con proveedores de largo plazo?
* Con información y respeto, buscando que ambos ganen
- Agresivo y sin información
- Sin preparación
> La relación continuará.
?f Conviene revelar tu precio máximo al inicio.
> Debilita tu posición.
@res
- Prepárate con costo máximo, mercado, alternativa y prioridades.
- Negocia más que el precio.
- Ordena tus prioridades.
- Busca acuerdos de beneficio mutuo.
- No reveles tu precio máximo.
@glos negociación; precio objetivo; alternativa
`);

C("21.2", `
@sit El proveedor de Sofía exige 5,000 piezas mínimo. Ella solo puede vender 2,000 en seis meses. ¿Cómo negociar pedido mínimo, precio por volumen y plazos?
@obj
- Negociar el pedido mínimo y los escalones de precio.
- Evaluar el efecto del volumen en el costo total.
- Acordar plazos de producción y entrega.
@exp
## El pedido mínimo
El **pedido mínimo** (MOQ, por sus siglas en inglés) es la cantidad mínima que el proveedor acepta producir o vender. Depende de su proceso (moldes, lotes de materia prima, preparación de máquinas).

## Cómo negociarlo
- **Pide escalones:** precio a 1,000, 2,000 y 5,000 piezas.
- Acepta un **precio un poco mayor** por un pedido menor en el primer pedido.
- Usa **productos de catálogo** (sin personalización) para pedidos chicos.
- **Combina modelos** que compartan materiales para llegar al mínimo.
- Ofrece un **compromiso** de volumen futuro (sin rigidez excesiva).

## El volumen y el costo total
Un volumen mayor baja el precio unitario y los costos fijos por pieza (flete, agente, prevalidación), pero:
- Inmoviliza más **dinero**.
- Aumenta el **almacenaje** y el riesgo de **obsolescencia**.
- Puede no venderse a tiempo.
Calcula el **punto de equilibrio** (calculadora C9) y la rotación.

## Plazos
- Acuerda **fecha de término de producción** y **fecha de embarque**.
- Pacta **penalizaciones** por retraso (descuento por semana) y revisa temporadas (Año Nuevo chino).
- Pide **reportes de avance**.
> El pedido mínimo se negocia con escalones, productos de catálogo y compromisos razonables; el volumen correcto es el que puedes vender a tiempo.
@legal
Las condiciones se formalizan en la orden de compra o contrato; las penalizaciones deben estar por escrito.
@herr C9
@ej
**La negociación de Sofía (estimada).**
| Cantidad | Precio unitario |
|---|---|
| 5,000 | 0.42 USD |
| 2,000 | 0.48 USD |
| 1,000 | 0.55 USD |
1. Con 2,000 piezas paga 0.06 USD más por pieza (120 USD en total), pero inmoviliza 1,140 USD menos y no se queda con inventario de un año.
2. Acuerda 2,000 piezas con la promesa de 5,000 en el segundo año si las ventas se confirman.
@prac
Calcula el costo total (no solo el unitario) para cada escalón, incluido el costo de tener inventario sin vender.
@err
- Aceptar el pedido mínimo sin negociar.
- Comprar de más para bajar el precio y quedarse con inventario muerto.
- No pactar fechas de producción.
@act
Precio a 1,000 piezas: 5.50 USD; a 3,000: 4.80 USD. Puedes vender 1,500 al año. ¿Qué considerarías?
@sol
A 3,000 ahorras 0.70 USD por pieza (2,100 USD), pero tendrías 1,500 piezas sin vender un año (dinero inmovilizado, almacenaje y riesgo). Compara ese costo con el ahorro; quizá convenga 1,500 piezas a un precio intermedio negociado.
@quiz
? ¿Qué es el pedido mínimo?
* La cantidad mínima que el proveedor acepta producir o vender
- El impuesto mínimo
- El peso mínimo del contenedor
> Depende del proceso del proveedor.
?v Un volumen mayor reduce costos fijos por pieza, pero inmoviliza más dinero.
> Hay que equilibrar.
? ¿Qué estrategia ayuda a reducir el pedido mínimo?
* Usar productos de catálogo o combinar modelos
- Pedir más personalización
- Cambiar el Incoterm a DDP
> Sin moldes nuevos.
? ¿Qué conviene pactar sobre los plazos?
* Fechas de producción y embarque con penalizaciones por retraso
- Nada
- Solo el día de pago
> Por escrito.
?f Siempre conviene comprar el volumen máximo para obtener el precio más bajo.
> Puede generar inventario muerto.
@res
- El pedido mínimo depende del proceso del proveedor.
- Negocia escalones, productos de catálogo y compromisos.
- El volumen óptimo equilibra precio y rotación.
- Pacta fechas y penalizaciones.
- Calcula el costo total, no solo el unitario.
@glos pedido mínimo; escalones de precio; inventario muerto
`);

C("21.3", `
@sit El proveedor de Marisol le manda una «factura proforma» y le pide pagar el anticipo con ella. Marisol nota que no menciona la etiqueta en español ni la garantía.
@obj
- Distinguir cotización, factura proforma, orden de compra y factura comercial.
- Revisar una proforma antes de pagar.
- Corregir omisiones a tiempo.
@exp
## Documentos de la compra
| Documento | Quién lo emite | Para qué |
|---|---|---|
| **Cotización** | Proveedor | Oferta de precio y condiciones |
| **Factura proforma** | Proveedor | Documento preliminar con las condiciones acordadas; base para el anticipo |
| **Orden de compra** | Importador | Pedido formal con todas las condiciones |
| **Contrato** | Ambos | Acuerdo detallado (para relaciones importantes) |
| **Factura comercial** | Proveedor | Documento final del embarque; base del valor en aduana |

## Qué revisar en la proforma
- Datos completos de vendedor y comprador (con RFC).
- Descripción detallada, modelos, especificaciones.
- Cantidades y precios (unitarios y totales) y moneda.
- Incoterm 2020 y lugar.
- Forma de pago (anticipo, saldo, condiciones).
- Plazo de producción y fecha de embarque.
- Empaque, etiquetado en español y marcas.
- Inspección y criterios de aceptación.
- Datos bancarios **a nombre de la empresa**.
- Vigencia de la cotización.

## Lo que no dice la proforma, no existe
Si algo importante (etiqueta, garantía, inspección) no aparece en la proforma ni en la orden de compra, será difícil exigirlo después. Corrige **antes** de pagar.
> Paga el anticipo solo contra una proforma completa que coincida con tu orden de compra.
@legal
La proforma y la orden de compra prueban el acuerdo comercial. La factura comercial final es la que acompaña al pedimento (Ley Aduanera, art. 36-A).
@ej
**La proforma de Marisol.**
1. Faltaban: etiqueta en español, garantía de reposición de defectuosos y derecho a inspección.
2. Pide una proforma corregida y envía su orden de compra con esas condiciones.
3. Verifica por teléfono los datos bancarios.
4. Paga el anticipo con la proforma corregida.
@prac
Usa la plantilla de orden de compra del curso y compárala punto por punto con la proforma.
@err
- Pagar con una proforma incompleta.
- No revisar los datos bancarios.
- Confundir la proforma con la factura comercial del embarque.
@act
Haz una lista de 8 puntos para revisar una factura proforma.
@sol
Datos de las partes, descripción, cantidades y precios, moneda, Incoterm, forma de pago, plazos, empaque y etiquetado, inspección, datos bancarios a nombre de la empresa y vigencia.
@quiz
? ¿Qué es una factura proforma?
* Un documento preliminar con las condiciones acordadas, base del anticipo
- La factura final para la aduana
- Un permiso sanitario
> La factura comercial llega con el embarque.
?v Lo que no está en la proforma o la orden de compra es difícil de exigir después.
> Corrige antes de pagar.
? ¿Qué documento emite el importador para formalizar el pedido?
* La orden de compra
- La factura proforma
- El BL
> Con todas las condiciones.
? ¿Qué debe verificarse en los datos bancarios de la proforma?
* Que la cuenta esté a nombre de la empresa vendedora
- Que el banco sea grande
- Que la cuenta sea personal
> Confírmalo por teléfono.
?f La factura proforma sustituye a la factura comercial en el pedimento.
> El pedimento usa la factura comercial.
@res
- Cotización, proforma, orden de compra, contrato y factura comercial tienen funciones distintas.
- La proforma es la base del anticipo.
- Revísala completa antes de pagar.
- Lo que no está escrito es difícil de exigir.
- Usa la plantilla de orden de compra.
@glos factura proforma; orden de compra; cotización
`);

C("21.4", `
@sit Sofía va a comprar 30,000 USD al año a un fabricante coreano. Quiere un contrato, pero no sabe qué ley aplica ni qué cláusulas incluir.
@obj
- Conocer el marco legal de la compraventa internacional.
- Identificar las cláusulas esenciales de un contrato de compraventa internacional.
- Elegir ley aplicable y forma de resolver disputas.
@exp
## El marco: la Convención de Viena
México es parte de la **Convención de las Naciones Unidas sobre los Contratos de Compraventa Internacional de Mercaderías** (Convención de Viena de 1980). Se aplica, en general, a compraventas entre partes de países que también son parte (como Corea del Sur, China, EE. UU. y muchos otros), **salvo que el contrato la excluya**. Regula la formación del contrato, las obligaciones del vendedor y del comprador, la conformidad de la mercancía y los remedios por incumplimiento.

## Cláusulas esenciales
| Cláusula | Contenido |
|---|---|
| Partes | Razón social, domicilio, registros |
| Objeto | Producto, especificaciones, muestra dorada |
| Cantidad y precio | Escalones, moneda, revisión de precios |
| Incoterm 2020 | Término y lugar |
| Pago | Forma, plazos, cuentas a nombre de la empresa |
| Entrega | Fechas, penalizaciones por retraso |
| Calidad e inspección | Criterios, defectos aceptables, inspección |
| Documentos | Factura, lista de empaque, BL, prueba de origen, certificados |
| Etiquetado y normas | Cumplimiento de NOM mexicanas, etiqueta en español |
| Garantía y reclamaciones | Plazos, reposición, devoluciones |
| Propiedad intelectual | Marca, diseños, moldes, confidencialidad |
| Fuerza mayor | Eventos fuera de control |
| Ley aplicable | Convención de Viena y ley de un país (o exclusión) |
| Solución de controversias | Negociación, mediación, arbitraje o tribunales |
| Idioma | Versión que prevalece |

## Solución de controversias
El **arbitraje** internacional suele ser más práctico que los tribunales de otro país: el laudo puede ejecutarse en muchos países. Para montos pequeños, una buena cláusula de **mediación** y la retención del saldo pueden ser más útiles.
> Un buen contrato no evita todos los problemas, pero define cómo resolverlos.
@legal
Convención de las Naciones Unidas sobre los Contratos de Compraventa Internacional de Mercaderías (Viena, 1980), de la que México es parte. Código de Comercio (arbitraje comercial).
@ej
**El contrato de Sofía.**
1. Partes y producto con muestra dorada.
2. Precio en USD con revisión semestral por materias primas.
3. CIF Manzanillo, Incoterms 2020.
4. 30 % anticipo, 70 % contra inspección.
5. Etiqueta en español conforme a las normas mexicanas, a cargo del proveedor.
6. Ley aplicable: Convención de Viena; arbitraje en un centro internacional; idioma español e inglés con prevalencia del inglés.
@prac
Para montos importantes, pide a un abogado de comercio internacional que revise tu contrato una vez; luego úsalo como plantilla.
@err
- Comprar grandes volúmenes sin contrato.
- No definir ley aplicable ni solución de controversias.
- Omitir la propiedad de moldes y diseños.
@act
Elige 6 cláusulas que no podrían faltar en tu contrato y explica por qué.
@sol
Por ejemplo: objeto con muestra dorada (qué compras), precio y pago (cuánto y cómo), Incoterm (costos y riesgos), calidad e inspección (control), etiquetado y normas (cumplir en México) y solución de controversias (qué hacer si algo falla).
@quiz
? ¿Qué convención regula la compraventa internacional de mercaderías y de la que México es parte?
* La Convención de Viena de 1980
- La CITES
- El Convenio de Kioto
> Se aplica salvo que el contrato la excluya.
?v El arbitraje internacional puede ser más práctico que los tribunales de otro país.
> El laudo se ejecuta en muchos países.
? ¿Qué cláusula define qué hacer si hay un desacuerdo?
* Solución de controversias
- Incoterm
- Empaque
> Mediación, arbitraje o tribunales.
? ¿Qué cláusula protege tu marca y moldes?
* Propiedad intelectual y confidencialidad
- Fuerza mayor
- Idioma
> Indica quién es el dueño.
?f La Convención de Viena se aplica aunque el contrato la excluya expresamente.
> Las partes pueden excluirla.
@res
- La Convención de Viena regula la compraventa internacional, salvo exclusión.
- Un contrato incluye partes, objeto, precio, Incoterm, pago, entrega, calidad, documentos, normas, garantía, propiedad intelectual y disputas.
- Define ley aplicable y solución de controversias.
- El arbitraje suele ser práctico.
- Haz revisar tu plantilla una vez por un abogado.
@glos Convención de Viena; arbitraje; fuerza mayor; ley aplicable
`);

C("21.5", `
@sit El proveedor de Marisol pide 100 % por adelantado con transferencia. Otro acepta carta de crédito. Un tercero ofrece pagar por una plataforma con garantía. ¿Cuál es más seguro?
@obj
- Comparar las formas de pago internacionales.
- Elegir la forma adecuada según el riesgo y la relación.
- Prevenir fraudes en pagos.
@exp
## Formas de pago
| Forma | Cómo funciona | Riesgo para el comprador | Costo |
|---|---|---|---|
| **Transferencia anticipada (100 %)** | Pagas antes de producir | Alto | Bajo |
| **Anticipo y saldo (por ejemplo, 30/70)** | Anticipo al inicio; saldo antes del embarque o contra copia del BL | Medio | Bajo |
| **Saldo contra inspección** | Pagas el saldo tras una inspección aprobada | Medio-bajo | Bajo + inspección |
| **Cobranza documentaria** | Los bancos intercambian documentos contra pago o aceptación | Medio | Medio |
| **Carta de crédito** | Tu banco se compromete a pagar al vendedor si presenta los documentos pactados | Bajo (si está bien redactada) | Alto |
| **Plataforma con garantía** | La plataforma retiene el pago hasta que confirmas la recepción | Bajo-medio | Comisión |
| **Crédito comercial** | Pagas días después de recibir | Muy bajo | Requiere historial |

## La carta de crédito
El banco paga **contra documentos** (factura, BL, certificado de inspección, prueba de origen) que cumplan exactamente lo pactado. No verifica la mercancía física: por eso conviene exigir un **certificado de inspección** como documento. Es útil para montos grandes o proveedores nuevos.

## Reglas antifraude
- Paga solo a cuentas **a nombre de la empresa** del contrato.
- **Confirma por teléfono** (a un número conocido) cualquier dato bancario y todo cambio.
- Desconfía de cuentas en un país distinto al del proveedor sin explicación.
- No pagues por plataformas o métodos no rastreables.

## Costos bancarios
Las transferencias internacionales tienen comisiones de tu banco y de bancos intermediarios, más el diferencial del tipo de cambio. Inclúyelos en tu costeo.
> Equilibra seguridad y costo: con proveedores nuevos, paga el saldo contra inspección o usa instrumentos con garantía.
@legal
Los créditos documentarios se rigen comúnmente por las reglas uniformes de la Cámara de Comercio Internacional que pacten las partes. Los pagos internacionales están sujetos a las disposiciones de prevención de lavado de dinero de los bancos.
@ej
**La elección de Marisol (pedido de 36,000 USD, proveedor nuevo).**
1. Rechaza el 100 % anticipado.
2. Negocia 30 % de anticipo y 70 % contra inspección aprobada y copia del BL.
3. Para su siguiente pedido grande con otro proveedor nuevo, usará carta de crédito con certificado de inspección.
4. Antes de cada pago, confirma por teléfono la cuenta.
@prac
Guarda los datos bancarios verificados del proveedor y desconfía de cualquier «actualización» por correo (lección 25.8).
@err
- Pagar 100 % por adelantado a un proveedor nuevo.
- Pagar a cuentas personales o de terceros.
- Olvidar las comisiones bancarias en el costo.
@act
Ordena de mayor a menor riesgo para el comprador: crédito comercial, transferencia 100 % anticipada, carta de crédito, anticipo 30/70.
@sol
Transferencia 100 % anticipada → anticipo 30/70 → carta de crédito → crédito comercial.
@quiz
? ¿Qué forma de pago tiene mayor riesgo para el comprador?
* Transferencia 100 % anticipada
- Carta de crédito
- Crédito comercial
> Pagas antes de recibir nada.
?v En una carta de crédito el banco paga contra documentos, no contra la revisión física de la mercancía.
> Por eso conviene exigir certificado de inspección.
? ¿Qué es una buena práctica con proveedores nuevos?
* Pagar el saldo contra inspección aprobada
- Pagar todo por adelantado
- Pagar a cuentas personales
> Reduce el riesgo.
?o Ordena de mayor a menor riesgo para el comprador
~ Transferencia 100 % anticipada
~ Anticipo y saldo 30/70
~ Carta de crédito
~ Crédito comercial
> El crédito comercial requiere historial.
?f Un cambio de cuenta bancaria enviado por correo puede aceptarse sin confirmar.
> Siempre confirma por teléfono.
@res
- Hay transferencias, anticipo y saldo, cobranza, carta de crédito, plataformas y crédito.
- Con proveedores nuevos, saldo contra inspección o instrumentos con garantía.
- La carta de crédito paga contra documentos.
- Paga solo a cuentas de la empresa y confirma por teléfono.
- Incluye comisiones bancarias en el costo.
@glos carta de crédito; cobranza documentaria; anticipo; crédito comercial
`);

C("21.6", `
@sit Ramiro acordó comprar a 4.35 USD por filtro cuando el dólar estaba en 18.00. Cuando pagó, estaba en 19.40. Su margen se redujo casi 8 %. ¿Pudo evitarlo?
@obj
- Entender el riesgo cambiario en importaciones.
- Conocer herramientas para gestionarlo.
- Incorporar el tipo de cambio a la fijación de precios.
@exp
## El riesgo
Si compras en dólares (u otra moneda) y vendes en pesos, un **aumento del tipo de cambio** encarece tu mercancía en pesos. El riesgo existe entre el momento en que **fijas el precio** y el momento en que **pagas** (anticipo y saldo), y también afecta el **IVA** e impuestos calculados en pesos.

## Herramientas
| Herramienta | Cómo funciona |
|---|---|
| **Comprar dólares por adelantado** | Compras los dólares cuando fijas el precio y los guardas |
| **Contratos de cobertura (forwards)** | Acuerdas con el banco un tipo de cambio futuro |
| **Opciones** | Pagas una prima por el derecho a comprar dólares a un precio |
| **Ajuste en precios de venta** | Cláusulas o listas de precios que se actualizan con el tipo de cambio |
| **Colchón cambiario** | Calculas el costo con un tipo de cambio más alto que el actual |
| **Comprar en pesos** | A proveedores que acepten pesos (poco común en el extranjero) |

## Lo práctico para un importador pequeño
- Calcula siempre con un **colchón** (por ejemplo, +5 %).
- Compra los dólares del **anticipo y del saldo** cuando cierres el pedido si tienes liquidez.
- Revisa tus precios de venta cuando el tipo de cambio cambie de forma importante.
- Pregunta a tu banco por coberturas si tus montos son grandes.
> No puedes controlar el tipo de cambio, pero sí cuánto te afecta: colchón, compra anticipada o cobertura.
@legal
Las coberturas cambiarias son contratos financieros con instituciones autorizadas. El tipo de cambio del pedimento es el oficial (Banco de México); el de tu pago es el de tu banco.
@verif tcEjemplo
@ej
**El caso de Ramiro (estimado).**
1. Pedido: 2,000 filtros × 4.35 USD = 8,700 USD.
2. Al tipo de 18.00: $156,600. Al tipo de 19.40: $168,780.
3. Diferencia: $12,180 (7.8 %).
4. Si hubiera comprado los dólares al cerrar el pedido, el costo habría quedado en $156,600.
5. Ahora calcula sus cotizaciones con un colchón de 5 %.
@prac
Agrega una línea de «tipo de cambio de seguridad» a tu simulador y fija tus precios con ella.
@err
- Calcular con el tipo de cambio del día sin colchón.
- No revisar precios cuando el dólar sube.
- Especular con el tipo de cambio en lugar de cubrirse.
@act
Un pedido de 10,000 USD se cerró a 18.50 y se pagó a 19.60. ¿Cuánto más costó en pesos?
@sol
10,000 × (19.60 − 18.50) = $11,000.
@quiz
? ¿Cuándo existe el riesgo cambiario en una importación?
* Entre que fijas el precio y que pagas (y al calcular impuestos en pesos)
- Nunca
- Solo después de vender
> El tipo de cambio puede moverse.
?n Pedido de 10,000 USD cerrado a 18.50 y pagado a 19.60. ¿Cuánto más costó en pesos? | 11000 | 0.5 | MXN
> 10,000 × 1.10.
?v Comprar los dólares al cerrar el pedido reduce el riesgo cambiario.
> Fija tu costo.
? ¿Qué es un contrato de cobertura (forward)?
* Un acuerdo con el banco para un tipo de cambio futuro
- Un permiso de importación
- Un tipo de contenedor
> Fija el tipo de cambio.
?f El tipo de cambio no afecta el IVA de importación.
> El IVA se calcula en pesos sobre valores convertidos.
@res
- El riesgo cambiario afecta costo, impuestos y margen.
- Existe entre fijar precio y pagar.
- Herramientas: compra anticipada, coberturas, opciones, ajuste de precios, colchón.
- Calcula con colchón y revisa precios.
- Pregunta a tu banco por coberturas si los montos son grandes.
@glos riesgo cambiario; cobertura cambiaria; colchón cambiario
`);

C("21.7", `
@sit Ramiro escribe correos muy directos a su proveedor chino y no recibe respuesta. Con su proveedor de Texas, los correos largos y formales tampoco funcionan. ¿Cómo comunicarse mejor?
@obj
- Adaptar la comunicación a proveedores de distintas culturas.
- Evitar malentendidos por idioma y estilo.
- Documentar acuerdos con claridad.
@exp
## Principios universales
- **Claridad:** frases cortas, una idea por párrafo, números y fechas explícitos.
- **Por escrito:** confirma por correo todo lo acordado en llamadas.
- **Especificaciones visuales:** fotos, dibujos, medidas, muestras.
- **Confirmación:** pide que repitan lo entendido («Por favor confirma: 2,000 piezas, color blanco, etiqueta en español, entrega el 10 de julio»).

## Proveedores en China y Asia oriental (tendencias generales)
- La **relación** importa: cortesía, paciencia, saludos y seguimiento.
- Un «sí» puede significar «entiendo», no «acepto»: confirma con hechos y por escrito.
- Mucha comunicación es por **aplicaciones de mensajería**; respalda los acuerdos en correo o en la orden de compra.
- Considera **feriados** largos (Año Nuevo chino, semana dorada).
- Usa **inglés simple** o un traductor profesional para documentos importantes.

## Proveedores en Estados Unidos (tendencias generales)
- Comunicación **directa** y orientada a resultados.
- Respuestas rápidas; valoran la puntualidad.
- Los **términos y condiciones** de venta y las **políticas** de devolución suelen estar estandarizados: léelos.

## Siempre
Cada persona es distinta: estas son tendencias, no reglas. Lo que funciona es el **respeto**, la **claridad** y la **constancia**.
> Comunica claro, confirma por escrito y adapta el estilo: la mitad de los problemas de calidad son malentendidos.
@legal
Los acuerdos por correo o mensajería pueden servir como prueba, pero los términos importantes deben quedar en la orden de compra o contrato.
@ej
**El correo que funcionó (traducido).**
«Hola, señor Li. Gracias por las muestras, el equipo está contento. Confirmamos el pedido: 2,000 piezas, modelo LX-600, color blanco, etiqueta en español (archivo adjunto), entrega FOB Yantian el 10 de julio. Por favor confirma estos cinco puntos. Saludos cordiales, Marisol.»
@prac
Al final de cada llamada, envía un correo de resumen con los acuerdos numerados y pide confirmación.
@err
- Confiar en acuerdos verbales.
- Usar jerga o expresiones locales con proveedores extranjeros.
- No considerar los feriados del país de origen.
@act
Reescribe de forma clara este mensaje: «Oye, lo de los envases como lo platicamos, ya sabes, para la próxima semana más o menos».
@sol
Ejemplo: «Hola, confirmamos el pedido de envases: 2,000 piezas, modelo E-50, tapa blanca, etiqueta en español (archivo adjunto), embarque el 15 de agosto. Por favor confirma estos datos.»
@quiz
? ¿Qué principio es universal al comunicarse con proveedores?
* Confirmar por escrito todo lo acordado
- Usar jerga local
- Confiar en acuerdos verbales
> Evita malentendidos.
?v En algunas culturas, un «sí» puede significar «entiendo» y no «acepto».
> Confirma con hechos y por escrito.
? ¿Qué ayuda a evitar errores de especificación?
* Fotos, dibujos, medidas y muestras
- Descripciones vagas
- Mensajes de voz sin resumen
> La comunicación visual es clara.
? ¿Qué conviene considerar al planear pedidos a China?
* Los feriados largos, como el Año Nuevo chino
- El clima de tu ciudad
- Tu horóscopo
> Afectan la producción.
?f Las tendencias culturales aplican igual a todas las personas de un país.
> Son tendencias, no reglas.
@res
- Comunica claro, con números y fechas.
- Confirma por escrito.
- Usa especificaciones visuales.
- Adapta el estilo según la cultura, con respeto.
- Considera feriados y respalda en la orden de compra.
@glos comunicación intercultural; correo de resumen
`);

C("21.8", `
@sit Al recibir su pedido, Sofía encuentra 300 envases con tapas que no cierran bien, aunque la inspección muestral no lo detectó. ¿Cómo reclamar al proveedor?
@obj
- Documentar un problema de calidad o cantidad.
- Presentar una reclamación eficaz al proveedor.
- Conocer las vías si la negociación falla.
@exp
## Documentar
1. **Revisa** la mercancía en cuanto llega y anota daños en la entrega.
2. **Fotografía y graba** los defectos, con referencias (número de caja, lote).
3. **Cuantifica:** cuántas piezas, qué porcentaje, qué defecto.
4. **Compara** con la muestra dorada y el contrato.
5. **Conserva** las piezas defectuosas.

## Reclamar
- **Por escrito**, con evidencia, en el plazo que fije el contrato (la Convención de Viena exige avisar al vendedor de la falta de conformidad en un plazo razonable).
- Propón una **solución concreta**: reposición en el siguiente pedido, nota de crédito, descuento o devolución.
- Mantén un tono **firme y profesional**.

## Si no hay acuerdo
| Vía | Comentario |
|---|---|
| Negociación directa | La más rápida |
| Retener pagos futuros | Si el contrato lo permite |
| Plataforma de pago con garantía | Si pagaste por ella, abre una disputa |
| Mediación | Un tercero ayuda a acordar |
| Arbitraje o tribunales | Según el contrato; útil en montos grandes |
| Seguro de carga | Si el daño ocurrió en el transporte |

## Aduana y reclamaciones
Si devuelves mercancía al extranjero o recibes reposiciones, hay implicaciones aduaneras (retornos, nuevas importaciones). Coordínalo con tu agente aduanal.
> Documenta, reclama por escrito con una propuesta concreta y usa la vía que tu contrato prevé.
@legal
Convención de Viena de 1980 (falta de conformidad y aviso al vendedor). Contrato de compraventa. Ley Aduanera (retornos e importaciones de reposición).
@ej
**La reclamación de Sofía.**
1. 300 de 2,000 envases defectuosos (15 %): fotos, video y lotes.
2. Correo al proveedor con evidencia y propuesta: reposición de 300 piezas sin costo en el siguiente embarque, o nota de crédito por 144 USD.
3. El proveedor acepta la nota de crédito.
4. Para el siguiente pedido, Sofía agrega una prueba funcional de tapas en la inspección.
@prac
Incluye en tu contrato el plazo de reclamación y las soluciones posibles (reposición, nota de crédito, devolución).
@err
- Reclamar sin evidencia.
- Reclamar fuera de plazo.
- Tirar las piezas defectuosas antes de resolver.
@act
Redacta los cuatro elementos de una reclamación al proveedor.
@sol
Descripción del problema con cantidades; evidencia (fotos, video, lotes); comparación con lo acordado (muestra dorada o contrato); propuesta concreta de solución con plazo.
@quiz
? ¿Qué es lo primero ante un defecto en la mercancía recibida?
* Documentarlo con fotos, video y cantidades
- Tirar las piezas
- Esperar un año
> La evidencia es clave.
?v La Convención de Viena exige avisar al vendedor de la falta de conformidad en un plazo razonable.
> Revisa también tu contrato.
? ¿Qué debe incluir una reclamación eficaz?
* Evidencia y una propuesta concreta de solución
- Solo insultos
- Nada por escrito
> Firme y profesional.
? Si el daño ocurrió en el transporte, ¿qué puedes usar?
* El seguro de carga
- El padrón
- El IMPI
> Si lo contrataste.
?f Devolver mercancía al extranjero no tiene implicaciones aduaneras.
> Requiere trámites de retorno.
@res
- Documenta defectos con evidencia y cantidades.
- Reclama por escrito y a tiempo, con propuesta concreta.
- Usa negociación, retención, plataformas, mediación o arbitraje.
- Si el daño fue en el transporte, el seguro.
- Coordina devoluciones con tu agente aduanal.
@glos reclamación; falta de conformidad; nota de crédito
`);

C("21.9", `
@sit Marisol quiere dejar de improvisar. Arma un juego de plantillas para cada pedido: correo de solicitud, orden de compra, lista de control de calidad y lista antes del embarque.
@obj
- Usar plantillas para estandarizar compras internacionales.
- Adaptarlas a cada producto y proveedor.
- Integrarlas con el expediente de importación.
@exp
## Plantillas recomendadas
| Plantilla | Para qué |
|---|---|
| **Correo de solicitud de cotización** | Pedir la misma información a todos los proveedores |
| **Hoja comparativa de proveedores** | Comparar precio, pedido mínimo, plazos y verificación |
| **Orden de compra internacional** | Formalizar el pedido con todas las condiciones |
| **Lista de control de calidad** | Criterios para muestras e inspección |
| **Lista de control antes del embarque** | Verificar documentos, NOM, pagos y logística |
| **Lista de verificación del proveedor** | Registro de la verificación |
| **Correo de resumen** | Confirmar acuerdos tras cada llamada |
En la sección [Plantillas](#/plantillas) del curso tienes la orden de compra y dos listas de control que puedes imprimir; las listas se guardan en tu navegador.

## Correo de solicitud de cotización (modelo)
«Hola. Somos (empresa), importador en México. Solicitamos cotización para: (producto y especificaciones). Cantidades: 1,000, 2,000 y 5,000 piezas. Por favor indiquen: precio por escalón, pedido mínimo, Incoterm 2020 y puerto, tiempo de producción, certificaciones y reportes de pruebas, capacidad de etiquetar en español conforme a normas mexicanas y forma de pago. Gracias.»

## Mantenerlas vivas
Actualiza las plantillas después de cada pedido con lo que aprendiste (por ejemplo, agregar una prueba de tapas tras un problema).
> Las plantillas convierten la experiencia en un proceso: cada pedido sale mejor que el anterior.
@legal
Las plantillas no sustituyen la revisión legal de contratos importantes ni las obligaciones aduaneras.
@ej
**El kit de Marisol.**
1. Envía el mismo correo de cotización a 6 proveedores.
2. Llena la hoja comparativa y elige 3.
3. Usa la orden de compra del curso adaptada a su producto.
4. Antes del embarque, marca la lista de control: todo en verde.
5. Archiva todo en la carpeta del pedido.
@prac
Guarda tus plantillas en una carpeta compartida con tu equipo y tu agente aduanal.
@err
- Pedir información distinta a cada proveedor y no poder compararlos.
- No actualizar las plantillas tras errores.
- Usar plantillas sin adaptarlas al producto.
@act
Abre la sección [Plantillas](#/plantillas), revisa la orden de compra y agrega dos campos específicos de tu producto.
@sol
Depende del producto. Ejemplos: «voltaje 127 V y clavija mexicana» para electrodomésticos; «composición de fibras y etiqueta cosida» para textiles; «fecha de caducidad mínima al embarque» para alimentos.
@quiz
? ¿Para qué sirve una plantilla de solicitud de cotización?
* Pedir la misma información a todos los proveedores para compararlos
- Sustituir el pedimento
- Calcular el IVA
> Estandariza la comparación.
?v Conviene actualizar las plantillas después de cada pedido con lo aprendido.
> Así mejora el proceso.
? ¿Dónde están las plantillas imprimibles del curso?
* En la sección Plantillas
- En el BL
- En el buzón tributario
> Incluyen orden de compra y listas.
? ¿Qué campo agregarías a una orden de compra de electrodomésticos?
* Voltaje 127 V y clavija mexicana
- Color favorito del proveedor
- Nombre del buque
> Especificación crítica para México.
?f Las plantillas sustituyen la revisión legal de contratos importantes.
> No la sustituyen.
@res
- Usa plantillas de cotización, comparación, orden de compra y listas de control.
- Están disponibles en la sección Plantillas.
- Adáptalas a cada producto.
- Actualízalas con cada aprendizaje.
- Compártelas con tu equipo y agente.
@glos plantilla; lista de control; solicitud de cotización
`);

Q("M21", `
? ¿Qué forma de pago da más seguridad al comprador frente a un proveedor nuevo, entre estas?
* Saldo contra inspección aprobada
- 100 % por adelantado
- Pago en efectivo a un intermediario
> Reduce el riesgo.
?v La Convención de Viena se aplica a compraventas internacionales salvo que el contrato la excluya.
> México es parte.
? ¿Qué herramienta reduce el riesgo cambiario?
* Comprar los dólares al cerrar el pedido o contratar una cobertura
- Ignorar el tipo de cambio
- Pagar en otra moneda sin calcular
> Fija tu costo.
? ¿Qué documento es la base del anticipo?
* La factura proforma completa
- El pedimento
- La Carta Porte
> Debe coincidir con tu orden de compra.
?f Los acuerdos verbales bastan con proveedores internacionales.
> Confirma todo por escrito.
`);
