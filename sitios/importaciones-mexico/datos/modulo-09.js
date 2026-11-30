// Módulo 9. Incoterms 2020.
C("9.1", `
@sit El proveedor de Marisol le cotiza «18 USD FOB Shenzhen» y otro «19.50 USD CIF Manzanillo». ¿Cuál es más barato? Sin entender los Incoterms, no puede comparar.
@obj
- Explicar qué son los Incoterms y quién los publica.
- Enumerar los 11 Incoterms 2020 y sus dos grupos.
- Saber qué regulan y qué no regulan.
@exp
## Qué son
Los **Incoterms** son reglas de la **Cámara de Comercio Internacional (ICC)** que definen, en una compraventa, **quién paga qué tramo** del transporte y los trámites, y **en qué momento pasa el riesgo** del vendedor al comprador. La versión vigente es **Incoterms 2020**. Se usan con siglas de tres letras seguidas de un **lugar**: «FOB Shenzhen, Incoterms 2020».

## Los 11 términos
| Grupo | Sigla | Nombre en español |
|---|---|---|
| **Para cualquier modo de transporte** | EXW | En fábrica |
| | FCA | Franco transportista |
| | CPT | Transporte pagado hasta |
| | CIP | Transporte y seguro pagados hasta |
| | DAP | Entregado en lugar |
| | DPU | Entregado en lugar descargado |
| | DDP | Entregado con derechos pagados |
| **Solo marítimo y vías navegables** | FAS | Franco al costado del buque |
| | FOB | Franco a bordo |
| | CFR | Costo y flete |
| | CIF | Costo, seguro y flete |

## Qué regulan
- **Entrega:** dónde y cómo el vendedor cumple.
- **Riesgo:** desde cuándo una pérdida o daño corre por cuenta del comprador.
- **Costos:** quién paga cada tramo.
- **Trámites:** quién hace el despacho de exportación y el de importación.
- **Documentos e información** que debe dar cada parte.

## Qué NO regulan
- La **transmisión de la propiedad**.
- El **precio** y la **forma de pago**.
- Las consecuencias de un **incumplimiento** (eso lo dice el contrato y la ley aplicable).
- El cumplimiento de **impuestos y permisos** más allá de quién los tramita.

## Cómo comparar cotizaciones
Para comparar «18 USD FOB» con «19.50 USD CIF», suma a la cotización FOB el flete y el seguro que tú pagarías hasta Manzanillo. Si el flete y seguro cuestan más de 1.50 USD por pieza, la oferta CIF es más barata; si cuestan menos, la FOB.
> Un precio sin Incoterm y sin lugar no se puede comparar ni declarar bien.
@legal
Incoterms 2020, publicación de la Cámara de Comercio Internacional. En México se usan en contratos y facturas; la Ley Aduanera (art. 65) determina qué costos de transporte y seguro se suman al valor en aduana.
@ej
**Marisol compara (estimado).**
1. FOB: 18 USD. Su agente de carga cotiza flete y seguro hasta Manzanillo en 2,615.50 USD para 2,000 piezas: 1.31 USD por pieza.
2. FOB + flete y seguro: 19.31 USD por pieza.
3. CIF: 19.50 USD por pieza, más los gastos de destino que cobre la naviera elegida por el proveedor.
4. La opción FOB es más barata y le da control sobre la naviera.
@prac
Exige que toda cotización indique el Incoterm 2020 y el lugar exacto. Si dice solo «FOB», pregunta: «¿FOB en qué puerto?».
@err
- Comparar precios con Incoterms distintos sin ajustarlos.
- Escribir el Incoterm sin lugar.
- Creer que el Incoterm define cuándo se paga.
@act
Calcula si conviene: oferta A, 10 USD FOB Ningbo; oferta B, 11 USD CIF Manzanillo; tu flete y seguro desde Ningbo cuestan 0.80 USD por pieza.
@sol
A: 10 + 0.80 = 10.80 USD por pieza. B: 11 USD. Conviene A (y revisa los gastos de destino en ambas).
@quiz
? ¿Quién publica los Incoterms?
* La Cámara de Comercio Internacional (ICC)
- La ANAM
- La OMC
> La versión vigente es la de 2020.
? ¿Cuántos Incoterms hay en la versión 2020?
- 7
* 11
- 15
> 7 para cualquier modo y 4 marítimos.
?v Los Incoterms no regulan la transmisión de la propiedad ni la forma de pago.
> Eso lo define el contrato.
? ¿Qué Incoterm es solo marítimo?
- FCA
* FOB
- DAP
> FAS, FOB, CFR y CIF son marítimos.
?f Un precio «FOB» sin indicar el puerto es suficiente para comparar cotizaciones.
> El lugar es parte esencial del término.
@res
- Los Incoterms 2020 de la ICC definen entrega, riesgo, costos y trámites.
- Hay 11: 7 para cualquier modo y 4 marítimos.
- No regulan propiedad, precio, pago ni incumplimientos.
- Siempre se escriben con el lugar y la versión.
- Para comparar cotizaciones, ajusta por los tramos que pagarías tú.
@glos Incoterms; Cámara de Comercio Internacional; entrega; transmisión del riesgo
`);

C("9.2", `
@sit El contenedor de Ramiro se dañó en el patio del puerto de Houston antes de subir al buque. Compró FOB Houston. ¿Quién asume la pérdida?
@obj
- Distinguir el punto de transmisión del riesgo del punto de reparto de costos.
- Ubicar el punto de riesgo en cada Incoterm.
- Relacionar el riesgo con la necesidad de seguro.
@exp
## Dos líneas distintas
En cada Incoterm hay dos preguntas:
1. **¿Hasta dónde paga el vendedor?** (costos)
2. **¿Desde cuándo el riesgo es del comprador?** (riesgo)
En los términos **E**, **F** y **D**, ambos puntos coinciden más o menos. En los términos **C** (CFR, CIF, CPT, CIP) **no**: el vendedor paga el flete hasta el destino, pero el riesgo pasa al comprador **en origen**, al entregar la mercancía al transportista o a bordo del buque.

## El riesgo por grupo
| Grupo | Riesgo pasa al comprador… |
|---|---|
| **E** (EXW) | En la fábrica o almacén del vendedor, puesta a disposición |
| **F** (FCA, FAS, FOB) | Al entregarse al transportista designado por el comprador (FCA), junto al buque (FAS) o a bordo del buque (FOB) |
| **C** (CPT, CIP, CFR, CIF) | En origen: al entregar al primer transportista (CPT, CIP) o a bordo del buque (CFR, CIF) |
| **D** (DAP, DPU, DDP) | En el destino acordado: lista para descargar (DAP, DDP) o descargada (DPU) |

## La trampa de los términos C
Con CIF Manzanillo, si el buque sufre un accidente en altamar, el riesgo ya era **tuyo**, aunque el vendedor pagó el flete. Por eso CIF y CIP obligan al vendedor a contratar un **seguro** a favor del comprador, pero con coberturas mínimas: en CIF, cobertura mínima (cláusulas C); en CIP, cobertura amplia (cláusulas A), salvo que se pacte otra cosa.

## Qué hacer
- Si el riesgo es tuyo durante el transporte, **asegura** la carga o revisa que el seguro del vendedor te proteja de verdad.
- Revisa el estado de la mercancía al recibirla y deja constancia de daños.
> En los términos C, el vendedor paga el viaje, pero el riesgo del viaje es tuyo.
@legal
Incoterms 2020 (ICC), reglas A2/B2 (entrega), A3/B3 (transmisión de riesgos) y A5/B5 (seguro en CIF y CIP).
@diag D10
@ej
**El contenedor de Ramiro.**
1. Compró FOB Houston: el riesgo pasa cuando la mercancía está **a bordo** del buque.
2. El daño ocurrió en el patio, **antes** de subir: el riesgo era del vendedor.
3. El vendedor debe reponer o responder, según el contrato.
4. Si el daño hubiera ocurrido en el mar, el riesgo sería de Ramiro (por eso debió asegurar).
@prac
Al elegir un Incoterm, dibuja la ruta y marca con una línea roja dónde pasa el riesgo. Desde ese punto, tu mercancía necesita seguro.
@err
- Creer que con CIF el riesgo del transporte es del vendedor.
- Confiar en el seguro mínimo de CIF para mercancía frágil o valiosa.
- No revisar ni documentar daños al recibir.
@act
¿De quién es el riesgo? (a) CIF Veracruz, la carga se moja en altamar. (b) DAP Guadalajara, el camión choca antes de llegar. (c) EXW Shanghái, la carga se cae al subirla al camión del comprador.
@sol
(a) Del comprador (el riesgo pasó a bordo en origen). (b) Del vendedor (el riesgo pasa al llegar a destino). (c) Del comprador (en EXW el riesgo pasa al ponerla a disposición; la carga corre por cuenta del comprador).
@quiz
? En CIF, ¿dónde pasa el riesgo al comprador?
* A bordo del buque en el puerto de origen
- Al llegar a la bodega del comprador
- Al pagar los impuestos
> El vendedor paga el flete, pero el riesgo pasa en origen.
?v En los términos C, el punto de costos y el punto de riesgo no coinciden.
> El vendedor paga hasta destino; el riesgo pasa en origen.
? ¿Qué cobertura mínima de seguro exige CIP al vendedor, salvo pacto distinto?
- Ninguna
* Cobertura amplia (cláusulas A)
- Solo robo
> CIF exige cobertura mínima (cláusulas C).
? En DAP, ¿dónde pasa el riesgo?
- En la fábrica del vendedor
* En el destino acordado, lista para descargar
- A bordo en origen
> Los términos D transfieren el riesgo en destino.
?f Con FOB, el riesgo pasa al comprador cuando la mercancía sale de la fábrica.
> Pasa cuando está a bordo del buque.
@res
- Costos y riesgo son dos líneas distintas.
- En E, F y D coinciden aproximadamente; en C no.
- En CIF y CFR, el riesgo pasa a bordo en origen.
- CIF exige seguro mínimo; CIP, cobertura amplia.
- Asegura la carga desde el punto en que el riesgo es tuyo.
@glos transmisión del riesgo; cláusulas de seguro; términos C
`);

C("9.3", `
@sit Un proveedor ofrece a Ramiro vender «EXW nuestra bodega en San Antonio». Otro, «FCA terminal de Laredo». ¿Qué implica cada uno para él?
@obj
- Explicar las obligaciones de comprador y vendedor en EXW y FCA.
- Identificar los problemas de EXW en exportaciones de otros países.
- Saber cuándo conviene FCA.
@exp
## EXW: en fábrica
El vendedor pone la mercancía **a disposición** del comprador en sus instalaciones, **sin cargarla** y **sin despacharla para exportación**. Todo lo demás lo hace y paga el comprador: carga, transporte, despacho de exportación en el país del vendedor, flete, seguro, importación.
- **Ventaja:** el precio más bajo y control total del comprador.
- **Problemas:** el comprador debe hacer trámites de exportación **en otro país**, donde a veces no puede figurar como exportador; el riesgo empieza desde la carga. Para muchos importadores pequeños, EXW es complicado.

## FCA: franco transportista
El vendedor **entrega** la mercancía al transportista designado por el comprador, en el lugar acordado, **despachada para exportación**:
- Si la entrega es en las instalaciones del vendedor, el vendedor **carga** la mercancía.
- Si es en otro lugar (una terminal), la entrega ocurre con la mercancía lista para descargarse del vehículo del vendedor.
- Desde ahí, costos y riesgos son del comprador.
- En Incoterms 2020, FCA permite pactar que el transportista emita al vendedor un **conocimiento de embarque «a bordo»**, útil para cartas de crédito.

## Para el valor en aduana
Con EXW y FCA, el precio **no incluye** el flete internacional ni el seguro: debes sumarlos al valor en aduana. Con EXW, además, suma los gastos de carga y transporte hasta el punto de salida y el despacho de exportación si los pagas tú.

## Cuándo conviene cada uno
| Situación | Recomendación |
|---|---|
| Compras en EE. UU. con tu propio transportista y quieres que el vendedor despache la exportación | FCA |
| Compras pequeñas en mostrador | EXW, si el vendedor no exporta, con un agente de carga que resuelva la exportación |
| Contenedor marítimo con tu agente de carga | FCA o FOB |
> FCA es casi siempre mejor que EXW para el comprador: el vendedor despacha la exportación y carga en su almacén.
@legal
Incoterms 2020 (ICC), reglas EXW y FCA. Ley Aduanera, art. 65 (incrementables).
@ej
**Ramiro elige (estimado).**
1. EXW San Antonio: 8,200 USD, pero él debe recoger, cargar, despachar la exportación en EE. UU. y cruzar: su agente de carga cobra 950 USD por todo.
2. FCA Laredo: 8,500 USD, con exportación despachada y entrega en la terminal; su transportista cobra 600 USD por cruzar y llegar a Monterrey.
3. EXW total: 9,150 USD. FCA total: 9,100 USD, con menos trámites. Elige FCA.
@prac
Si un proveedor solo vende EXW, pregúntale si puede encargarse del despacho de exportación por un costo adicional; equivale a acercarse a FCA.
@err
- Elegir EXW sin poder hacer la exportación en el país del vendedor.
- Olvidar sumar al valor en aduana la carga y el transporte en origen.
- No precisar el lugar exacto de entrega en FCA.
@act
En FCA «instalaciones del vendedor», ¿quién carga la mercancía en el camión del comprador? ¿Y en EXW?
@sol
En FCA en las instalaciones del vendedor, carga el vendedor. En EXW, el vendedor no está obligado a cargar: lo hace el comprador (salvo pacto distinto).
@quiz
? En EXW, ¿quién hace el despacho de exportación?
* El comprador
- El vendedor
- La aduana mexicana
> Es uno de los problemas de EXW.
? En FCA, ¿quién despacha la exportación?
- El comprador
* El vendedor
- Nadie
> FCA incluye el despacho de exportación.
?v En FCA en las instalaciones del vendedor, el vendedor carga la mercancía en el vehículo del comprador.
> Así lo establece la regla FCA.
? Con EXW, ¿qué hay que sumar al valor en aduana?
- Nada
* Carga, transporte hasta la salida, despacho de exportación (si lo pagas), flete y seguro internacionales
- Solo el IVA
> Todo lo que el precio no incluye hasta el lugar de entrada.
?f EXW es siempre la opción más sencilla para un importador pequeño.
> Implica trámites de exportación en otro país.
@res
- EXW: el vendedor solo pone la mercancía a disposición.
- FCA: el vendedor entrega al transportista del comprador, despachada para exportación.
- FCA suele ser mejor que EXW para el comprador.
- Con ambos, suma flete y seguro (y gastos de origen en EXW) al valor en aduana.
- Precisa el lugar exacto de entrega.
@glos EXW; FCA; despacho de exportación
`);

C("9.4", `
@sit Sofía compra unos frascos a Alemania por avión. El proveedor cotiza «CPT Aeropuerto de Guadalajara» y otro «CIP Aeropuerto de Guadalajara». La diferencia es el seguro… pero también algo más.
@obj
- Explicar CPT y CIP.
- Entender el seguro obligatorio de CIP.
- Saber cuándo usarlos en lugar de CFR y CIF.
@exp
## CPT: transporte pagado hasta
El vendedor contrata y paga el transporte hasta el lugar de destino convenido (por ejemplo, el aeropuerto de Guadalajara). El **riesgo** pasa al comprador cuando el vendedor entrega la mercancía al **primer transportista** en origen.

## CIP: transporte y seguro pagados hasta
Igual que CPT, pero el vendedor además contrata un **seguro** a favor del comprador. En Incoterms 2020, CIP exige por defecto una cobertura **amplia** (cláusulas A del Instituto de Aseguradores de Londres o equivalentes), por al menos el 110 % del valor del contrato, salvo que las partes pacten otra cosa.

## CPT y CIP frente a CFR y CIF
- CFR y CIF solo sirven para transporte **marítimo** en el que la mercancía se entrega **a bordo** del buque.
- Para **aéreo**, **terrestre**, **multimodal** o **contenedores** entregados en una terminal antes de cargarse, la ICC recomienda **CPT** o **CIP**.
- En la práctica, muchos usan CIF para contenedores, aunque técnicamente CIP sea más adecuado.

## Para el valor en aduana
Con CPT, el precio incluye el flete hasta el destino; si el destino es el lugar de entrada a México, no hay que sumarlo, pero sí el **seguro** si lo contratas tú. Con CIP, el precio incluye flete y seguro.
> Para avión, camión o contenedores, CPT y CIP son los términos «C» correctos; CIP te da un seguro amplio.
@legal
Incoterms 2020 (ICC), reglas CPT y CIP (A3 y A5). Ley Aduanera, art. 65.
@ej
**Sofía compara (estimado).**
1. CPT Guadalajara: 3,000 euros. Ella contrata un seguro por 0.4 % del valor: 12 euros.
2. CIP Guadalajara: 3,020 euros, con seguro amplio incluido.
3. Son casi iguales; elige CIP por comodidad y porque el seguro ya cubre todo el trayecto.
4. Pide copia de la póliza para conocer la cobertura y cómo reclamar.
@prac
Con CIP, pide siempre la póliza o el certificado de seguro: verifica coberturas, deducibles y que el beneficiario seas tú.
@err
- Usar CIF para un envío aéreo.
- Pensar que con CPT el riesgo es del vendedor hasta el destino.
- No revisar la póliza del seguro de CIP.
@act
¿Qué término usarías? (a) Contenedor que el vendedor entrega en una terminal de Shanghái antes de cargarlo, con flete y seguro pagados. (b) Envío aéreo con flete pagado, sin seguro.
@sol
(a) CIP Manzanillo (más adecuado técnicamente que CIF). (b) CPT, por ejemplo, Aeropuerto de Guadalajara.
@quiz
? En CPT, ¿cuándo pasa el riesgo al comprador?
* Al entregar la mercancía al primer transportista en origen
- Al llegar al destino
- Al pagar
> Igual que en CIP.
?v CIP exige por defecto una cobertura de seguro amplia (cláusulas A).
> CIF exige la mínima.
? ¿Qué término «C» es el adecuado para transporte aéreo?
- CIF
* CIP o CPT
- CFR
> CFR y CIF son solo marítimos.
? Con CIP, ¿qué incluye el precio?
* Flete y seguro hasta el destino convenido
- Solo la mercancía
- Los impuestos de importación
> El vendedor paga flete y seguro.
?f Con CPT el vendedor asume el riesgo hasta el destino.
> El riesgo pasa en origen.
@res
- CPT: el vendedor paga el transporte hasta destino; el riesgo pasa en origen.
- CIP: además, el vendedor contrata un seguro amplio a favor del comprador.
- CPT y CIP sirven para cualquier modo, incluido el aéreo.
- CFR y CIF son solo para marítimo con entrega a bordo.
- Revisa la póliza del seguro de CIP.
@glos CPT; CIP; cláusulas A; primer transportista
`);

C("9.5", `
@sit Un proveedor de Estados Unidos le ofrece a Ramiro «DDP Monterrey, todo incluido, no te preocupes por la aduana». Suena cómodo. Su agente aduanal le advierte de un problema.
@obj
- Explicar DAP, DPU y DDP.
- Identificar los riesgos de DDP en importaciones a México.
- Saber qué pedir en la factura en términos D.
@exp
## DAP: entregado en lugar
El vendedor entrega la mercancía en el **lugar de destino convenido**, en el medio de transporte, **lista para descargar**. Paga y asume el riesgo hasta ese punto. El **despacho de importación** y los impuestos son del **comprador**.

## DPU: entregado en lugar descargado
Como DAP, pero el vendedor además **descarga** la mercancía en el lugar convenido. Es el único Incoterm en que el vendedor descarga en destino. Sustituyó a DAT en la versión 2020.

## DDP: entregado con derechos pagados
El vendedor entrega en destino, **despachada para importación** y con **impuestos pagados**. Es la máxima obligación del vendedor.

## El problema de DDP en México
Para importar a México con pedimento, el importador debe tener **RFC** y estar en el **padrón**. Un vendedor extranjero normalmente no los tiene. Entonces, en un «DDP»:
- O aparece **otra persona** como importador (un tercero mexicano): la mercancía queda amparada a nombre de otro, y tú no tienes pedimento a tu nombre ni puedes acreditar el IVA.
- O apareces **tú** como importador en el pedimento: en realidad es DAP, y el vendedor solo te reembolsa o adelanta impuestos.
- O la mercancía entra de forma **irregular** (subvaluada o sin pedimento correcto): el riesgo para ti es alto.
Por eso, en México se recomienda **DAP** (o FCA/FOB) con despacho de importación a tu nombre.

## Para el valor en aduana
En términos D, el precio incluye transporte hasta destino. Pide desglose de: mercancía, transporte hasta la frontera o el puerto, transporte posterior y, en DDP, impuestos. Solo se suma al valor en aduana lo que corresponde hasta el lugar de entrada.
> En México, prefiere DAP con el pedimento a tu nombre. Un «DDP todo incluido» sin pedimento a tu nombre es una señal de alerta.
@legal
Incoterms 2020 (ICC), reglas DAP, DPU y DDP. Ley Aduanera, arts. 59 (padrón) y 66 (conceptos que no forman parte del valor si se desglosan).
@ej
**Ramiro rechaza el DDP.**
1. Pregunta: «¿A nombre de quién saldrá el pedimento?». Respuesta: «De una empresa amiga».
2. Ramiro no tendría pedimento a su nombre: no podría demostrar la legal estancia ni acreditar el IVA.
3. Negocia DAP Nuevo Laredo, con el despacho a cargo de su agente aduanal.
4. Pide factura desglosada: mercancía 8,500 USD y flete hasta Nuevo Laredo 300 USD.
@prac
Si te ofrecen DDP, pregunta siempre quién será el importador en el pedimento y pide copia. Si no eres tú y vas a vender la mercancía, prefiere DAP.
@err
- Aceptar DDP sin saber quién es el importador.
- Pensar que DPU y DAP son lo mismo (cambia quién descarga).
- No pedir desglose en términos D.
@act
¿Qué Incoterm D elegirías? (a) Quieres que el vendedor entregue en tu bodega y que tu montacargas descargue. (b) Quieres que el vendedor descargue en tu bodega. (c) El vendedor ofrece pagar impuestos, pero tú quieres el pedimento a tu nombre.
@sol
(a) DAP tu bodega. (b) DPU tu bodega. (c) DAP con despacho de importación a tu cargo (o pactar un reembolso de gastos, pero el pedimento a tu nombre).
@quiz
? ¿En qué Incoterm el vendedor descarga la mercancía en destino?
* DPU
- DAP
- FOB
> DPU sustituyó a DAT en 2020.
? ¿Qué problema tiene DDP en importaciones a México?
- Ninguno
* El vendedor extranjero normalmente no tiene RFC ni padrón para figurar como importador
- Es más barato
> Puede terminar con el pedimento a nombre de un tercero o irregular.
?v En DAP, el despacho de importación y los impuestos corren por cuenta del comprador.
> El vendedor entrega lista para descargar.
? ¿Qué Incoterm sustituyó a DAT en la versión 2020?
- DDP
* DPU
- CPT
> Entregado en lugar descargado.
?f Con DDP siempre tendrás el pedimento a tu nombre.
> Puede quedar a nombre de un tercero.
@res
- DAP: entrega en destino lista para descargar; importación a cargo del comprador.
- DPU: como DAP, pero el vendedor descarga.
- DDP: el vendedor despacha e importa, lo que en México suele ser problemático.
- Prefiere DAP con el pedimento a tu nombre.
- Pide desglose de la factura en términos D.
@glos DAP; DPU; DDP; legal estancia
`);

C("9.6", `
@sit Marisol compra siempre FOB, pero un nuevo proveedor le ofrece FAS y otro CFR. Quiere dominar los cuatro términos marítimos.
@obj
- Explicar FAS, FOB, CFR y CIF.
- Ubicar en cada uno quién paga el flete, el seguro y quién asume el riesgo.
- Saber cuándo no conviene usar términos marítimos con contenedores.
@exp
## Los cuatro términos marítimos
| Término | Entrega | Vendedor paga | Riesgo pasa al comprador |
|---|---|---|---|
| **FAS** – Franco al costado del buque | Junto al buque en el puerto de embarque | Hasta dejarla junto al buque, despachada para exportación | Junto al buque |
| **FOB** – Franco a bordo | A bordo del buque en el puerto de embarque | Hasta cargarla a bordo, despachada | A bordo |
| **CFR** – Costo y flete | A bordo en origen | Hasta a bordo + flete hasta el puerto de destino | A bordo en origen |
| **CIF** – Costo, seguro y flete | A bordo en origen | Como CFR + seguro mínimo a favor del comprador | A bordo en origen |

## FOB, el más usado
FOB es muy común en compras de Asia: el proveedor entrega la mercancía cargada en el buque y el comprador contrata el flete con su agente de carga. Ventajas para el comprador: **control** de la naviera, el tiempo y los gastos de destino.

## CFR y CIF
El proveedor contrata el flete. Ventaja: comodidad. Desventajas: menos control, posibles **gastos de destino** elevados de la naviera elegida por el proveedor y, en CIF, un seguro solo **mínimo**. Recuerda: el riesgo es tuyo desde que la mercancía está a bordo.

## FAS
Se usa sobre todo para carga a granel o pesada que se entrega junto al buque. Poco común en contenedores.

## Contenedores
Con contenedores, la mercancía suele entregarse en una **terminal** días antes de cargarse. Técnicamente, la ICC recomienda **FCA**, **CPT** o **CIP** en lugar de FOB, CFR o CIF, porque el riesgo durante el tiempo en la terminal queda mejor definido. En la práctica comercial, FOB y CIF siguen siendo muy usados; si los usas, aclara en el contrato cómo se maneja el periodo en terminal.

## Valor en aduana
- **FAS y FOB:** suma flete y seguro hasta el lugar de entrada (y en FAS, la carga a bordo).
- **CFR:** suma el seguro.
- **CIF:** ya incluye flete y seguro hasta el puerto de destino (lugar de entrada).
> FOB = tú controlas el flete. CIF = el proveedor lo controla, pero el riesgo es tuyo desde origen.
@legal
Incoterms 2020 (ICC), reglas FAS, FOB, CFR y CIF. Ley Aduanera, art. 65.
@ej
**Valor en aduana con cada término (cifras ficticias para el mismo pedido).**
| Término | Factura | Se suma | Valor en aduana |
|---|---|---|---|
| FOB Shenzhen | 36,000 USD | Flete 2,500 + seguro 115.50 | 38,615.50 USD |
| CFR Manzanillo | 38,500 USD | Seguro 115.50 | 38,615.50 USD |
| CIF Manzanillo | 38,615.50 USD | Nada | 38,615.50 USD |
Si los costos reales son iguales, el valor en aduana debe ser el mismo, sin importar el Incoterm.
@herr C3
@prac
Si compras CFR o CIF, pide al proveedor el nombre de la naviera y consulta antes sus gastos de destino en Manzanillo o Lázaro Cárdenas.
@err
- Sumar dos veces el flete en una compra CIF.
- No asegurar la carga en CFR pensando que el vendedor la asegura.
- Ignorar los gastos de destino en CIF.
@act
Una factura CFR Manzanillo es de 20,000 USD y el seguro que contratas cuesta 60 USD. ¿Cuál es el valor en aduana en dólares?
@sol
20,000 + 60 = 20,060 USD (el flete ya está incluido en CFR).
@quiz
? ¿En qué Incoterm marítimo el comprador contrata el flete internacional?
* FOB
- CFR
- CIF
> En FOB el comprador contrata el flete.
?n Factura CFR de 20,000 USD y seguro de 60 USD contratado por el comprador. ¿Valor en aduana en USD? | 20060 | 0.1 | USD
> CFR incluye flete, no seguro.
?v Con el mismo costo real, el valor en aduana debe ser igual aunque cambie el Incoterm.
> Lo que cambia es qué se suma a la factura.
? ¿Qué término recomienda la ICC para contenedores entregados en terminal en lugar de FOB?
- EXW
* FCA
- DDP
> El riesgo en terminal queda mejor definido.
?f En CIF, el riesgo del viaje marítimo es del vendedor.
> Es del comprador desde que la mercancía está a bordo.
@res
- FAS, FOB, CFR y CIF son solo marítimos.
- FOB da control del flete al comprador.
- CFR y CIF: el vendedor paga el flete, el riesgo es del comprador a bordo.
- Para contenedores, la ICC recomienda FCA, CPT o CIP.
- El valor en aduana debe ser el mismo con cualquier término si los costos son iguales.
@glos FAS; FOB; CFR; CIF
`);

C("9.7", `
@sit Marisol compra en China y Ramiro en Texas. Cada uno quiere saber qué Incoterm le conviene más a su caso.
@obj
- Elegir el Incoterm adecuado según origen, modo, experiencia y control deseado.
- Aplicar recomendaciones para China y Estados Unidos.
- Incluir el Incoterm correcto en la orden de compra.
@exp
## Preguntas para elegir
1. ¿Qué modo de transporte? (marítimo, aéreo, terrestre)
2. ¿Quién puede hacer el despacho de exportación en origen? (casi siempre el vendedor)
3. ¿Quieres controlar el flete y la naviera?
4. ¿Tienes agente de carga confiable?
5. ¿Quién hará el despacho de importación en México? (debe ser a tu nombre)

## Recomendaciones para China y Asia (marítimo)
| Perfil | Recomendación |
|---|---|
| Primer pedido, sin agente de carga | CIF o CFR al puerto mexicano, revisando los gastos de destino y asegurando aparte si es CFR |
| Con agente de carga confiable | **FOB** (o FCA terminal) puerto chino: más control y gastos claros |
| Carga consolidada | FCA bodega del consolidador en origen o FOB |
| Nunca | DDP con el pedimento a nombre de un tercero |

## Recomendaciones para Estados Unidos (terrestre)
| Perfil | Recomendación |
|---|---|
| El vendedor tiene logística propia | **DAP** lugar en la frontera (por ejemplo, Laredo, Texas) o DAP tu bodega con despacho a tu cargo |
| Tienes transportista propio | **FCA** instalaciones del vendedor o terminal en Laredo |
| Compras en mostrador | EXW con agente de carga que resuelva la exportación |

## En la orden de compra
Escribe siempre: **término + lugar exacto + «Incoterms 2020»**. Ejemplos: «FOB Yantian, Shenzhen, Incoterms 2020»; «DAP Laredo, Texas, bodega del transportista X, Incoterms 2020». Añade en el contrato lo que el Incoterm no regula: forma de pago, propiedad, plazos e incumplimientos.
> Más control = más trabajo; más comodidad = menos control. Elige según tu experiencia y la confiabilidad de tus aliados logísticos.
@legal
Incoterms 2020 (ICC). Ley Aduanera, arts. 59 y 65.
@ej
**Las decisiones.**
1. Marisol (China, contenedor, con agente de carga): FOB Yantian. Controla naviera y fechas, y conoce sus gastos de destino.
2. Ramiro (Texas, camión, distribuidor con flotilla): DAP Laredo, Texas; su agente aduanal y su transportista hacen el cruce y el despacho a su nombre.
3. Sofía (Corea, cosméticos, primer pedido): CIF Manzanillo, pero pide el nombre de la naviera y contrata un seguro complementario.
@prac
Revisa con tu agente de carga y tu agente aduanal el Incoterm antes de firmar la orden de compra; ellos ven problemas prácticos que el proveedor no menciona.
@err
- Elegir el Incoterm que propone el proveedor sin evaluarlo.
- No escribir el lugar exacto.
- Usar términos marítimos para camión.
@act
Elige Incoterm y lugar: (a) zapatos de Vietnam por contenedor, tienes agente de carga; (b) herramientas de Ohio por camión, el vendedor tiene logística; (c) muestras de Italia por avión, primer pedido.
@sol
(a) FOB Haiphong (o FCA terminal) con tu agente de carga. (b) DAP Laredo, Texas, con despacho de importación a tu nombre. (c) CIP o CPT aeropuerto mexicano de destino, con el despacho a tu nombre.
@quiz
? Para comprar en China con un agente de carga confiable, ¿qué término suele convenir?
* FOB puerto chino (o FCA terminal)
- DDP
- EXW sin agente
> Da control de la naviera y los gastos.
? Para comprar en Texas a un vendedor con logística propia, ¿qué término suele convenir?
- CIF
* DAP en la frontera o en tu bodega, con despacho a tu nombre
- FAS
> Los términos marítimos no aplican al camión.
?v La orden de compra debe indicar el término, el lugar exacto y la versión de los Incoterms.
> Ejemplo: FOB Yantian, Shenzhen, Incoterms 2020.
? ¿Qué no debe aceptarse en importaciones a México?
- FOB
* DDP con el pedimento a nombre de un tercero
- DAP
> No tendrías pedimento a tu nombre.
?f Siempre conviene aceptar el Incoterm que propone el proveedor.
> Evalúalo según tu caso.
@res
- Elige según modo, despacho de exportación, control deseado y aliados logísticos.
- China con agente de carga: FOB o FCA.
- Estados Unidos por camión: DAP frontera o FCA.
- Evita DDP con pedimento de terceros.
- Escribe término, lugar y versión en la orden de compra.
@glos orden de compra; Incoterms 2020
`);

C("9.8", `
@sit En una revisión, la autoridad le pregunta a Sofía por qué su valor en aduana no incluye el flete, si compró FOB. Su agente olvidó sumarlo. ¿Qué pasa y cómo se evita?
@obj
- Relacionar cada Incoterm con los incrementables del valor en aduana.
- Detectar errores frecuentes entre Incoterm y pedimento.
- Revisar la congruencia de factura, Incoterm y pedimento.
@exp
## Qué sumar según el Incoterm
| Incoterm | Sumar al valor en aduana (hasta el lugar de entrada a México) |
|---|---|
| EXW | Carga, transporte en origen, despacho de exportación (si lo pagas), flete y seguro internacionales |
| FCA | Flete y seguro internacionales (y transporte desde el punto de entrega si lo pagas) |
| FAS | Carga a bordo, flete y seguro |
| FOB | Flete y seguro |
| CFR, CPT | Seguro |
| CIF, CIP | Nada (si el destino es el lugar de entrada) |
| DAP, DPU, DDP | Nada hasta la entrada; **restar** lo posterior a la entrada si está desglosado |
Además, en todos los casos suma los demás incrementables que correspondan: comisiones de venta, regalías, bienes del comprador.

## Si el destino está más allá de la entrada
Con CIF Guadalajara (destino interior), el precio incluye flete hasta Guadalajara: la parte posterior a la entrada (Manzanillo–Guadalajara) **no** forma parte del valor en aduana si está desglosada.

## Errores frecuentes
- No sumar el flete en compras FOB o FCA.
- Sumar dos veces el flete en compras CIF.
- No restar (o no desglosar) el flete nacional en términos D.
- Factura con un Incoterm distinto al del contrato.
- Declarar el Incoterm equivocado en el pedimento (es un dato que se declara).

## Consecuencias
Omitir el flete reduce el valor en aduana: hay **omisión de contribuciones** (IGI, DTA, IVA), multa y posibles actualizaciones. Sumarlo dos veces hace pagar de más.
> Factura, contrato y pedimento deben decir el mismo Incoterm, y el valor en aduana debe ser congruente con él.
@legal
Ley Aduanera, arts. 64, 65 y 66. Anexo 22 de las RGCE (clave del término de facturación en el pedimento).
@ej
**El error de Sofía (cifras estimadas).**
1. Factura FOB Busan: 6,000 USD. Flete y seguro: 945 USD. Se declaró 6,000 USD.
2. Valor omitido: 945 × 18.50 = $17,482.50.
3. Con IGI de 10 %: IGI omitido $1,748.25; DTA omitido $139.86; IVA omitido 16 % × (17,482.50 + 1,748.25 + 139.86) ≈ $3,099.30.
4. Más actualización, recargos y multa. Rectifica el pedimento antes de que la autoridad determine el crédito.
@verif dtaMillar iva
@prac
Pide a tu agente que en cada pedimento te muestre el desglose del valor en aduana: precio, flete, seguro y otros. Revísalo contra el Incoterm.
@err
- Olvidar el flete en FOB.
- Duplicarlo en CIF.
- No desglosar el flete nacional en términos D.
@act
Calcula el valor en aduana: factura DAP Guadalajara de 50,000 USD, desglosada así: mercancía 46,000, flete hasta Manzanillo 3,000, seguro 150, flete Manzanillo–Guadalajara 850.
@sol
46,000 + 3,000 + 150 = 49,150 USD. Los 850 USD posteriores a la entrada no se suman.
@quiz
? Con FOB, ¿qué hay que sumar al valor en aduana?
* El flete y el seguro hasta el lugar de entrada
- Nada
- El IVA
> El precio FOB no los incluye.
?n Factura DAP de 50,000 USD: mercancía 46,000, flete hasta el puerto 3,000, seguro 150 y flete nacional 850. ¿Valor en aduana en USD? | 49150 | 0.1 | USD
> Se excluye el flete nacional desglosado.
?v El Incoterm se declara en el pedimento.
> Es un dato del pedimento.
? Con CIF puerto mexicano, ¿qué hay que sumar por flete?
- El flete otra vez
* Nada por flete ni seguro
- El doble del seguro
> Ya están incluidos.
?f Omitir el flete en una compra FOB no tiene consecuencias.
> Genera omisión de contribuciones y multa.
@res
- Cada Incoterm determina qué sumar o restar para el valor en aduana.
- FOB y FCA: sumar flete y seguro. CFR y CPT: sumar seguro. CIF y CIP: nada.
- En términos D, restar lo posterior a la entrada si está desglosado.
- Factura, contrato y pedimento deben coincidir.
- Errores de Incoterm generan omisión de contribuciones o pagos de más.
@glos término de facturación; incrementables; desglose
`);

Q("M9", `
? ¿Qué Incoterm deja casi todo a cargo del comprador, incluso la exportación?
* EXW
- DDP
- CIF
> En fábrica: el vendedor solo pone a disposición.
?v FAS, FOB, CFR y CIF solo se usan para transporte marítimo y vías navegables.
> Los otros siete sirven para cualquier modo.
? ¿Qué Incoterm se recomienda en México en lugar de DDP?
* DAP con el despacho de importación a nombre del comprador
- EXW sin agente
- FAS
> Así el pedimento queda a tu nombre.
? En CFR, ¿qué falta para el valor en aduana?
- El flete
* El seguro
- La mercancía
> CFR incluye el flete, no el seguro.
?f Los Incoterms definen cuándo se transfiere la propiedad.
> Eso lo define el contrato.
`);
